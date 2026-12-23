/**
 * _no-world-2-facts.js: the facts of batch no-world-2, apart from the banks. FACTS: [page]['kind|heading'][question] = 'right~wrong/wrong' ('a|b' = both right,
 * never together on a page), read one by one by the author on 2026-12-22 against SOURCES.md; SEQ: the order of things (one of the lists); PLACE: where the letter
 * of a thing stands in the big drawing (looked up on the finished picture). A question that is not here fails the gate: nobody has read it.
 */
'use strict';
const FACTS = {
 "G3-712": {
  "sort|Blir planten høyere enn en voksen, eller er den lav? Kryss av.": {
   "eik #ek": "høy~lav",
   "furu #tall": "høy~lav",
   "blåbærlyng #blabarsris": "lav~høy",
   "mose #mossa": "lav~høy",
   "gran #tanne": "høy~lav",
   "bjørk #bjork": "høy~lav",
   "hvitveis #vitsippa": "lav~høy",
   "blåveis #blasippa": "lav~høy"
  },
  "match|Hva hjelper dyret i skogen? Trekk strek.": {
   "ekornet #ekorre": "en lang hale til å holde balansen med",
   "ugla #forest creatures/owl": "store øyne som ser i mørket",
   "meitemarken #daggmask": "en myk kropp til å krype i jorda med",
   "spetten #forest creatures/woodpecker": "et hardt nebb til å hakke hull med",
   "haren #hare": "lange bakbein til å løpe fort med"
  },
  "ask|Hvilket lag er det? Kryss av.": {
   "Bregnen er grønn og vokser over mosen. Hvilket lag hører den til?": "feltsjiktet~tresjiktet/bunnsjiktet",
   "Mosen ligger som et teppe på bakken. Hvilket lag hører den til?": "bunnsjiktet~busksjiktet/feltsjiktet",
   "Hasselen er en stor busk. Hvilket lag hører den til?": "busksjiktet~feltsjiktet/bunnsjiktet",
   "Furua er 20 meter høy. Hvilket lag hører den til?": "tresjiktet~busksjiktet/bunnsjiktet",
   "Blåbærlyngen når deg til leggen. Hvilket lag hører den til?": "feltsjiktet~tresjiktet/busksjiktet"
  }
 },
 "G1-951": {
  "match|Hva hører til samme tre? Trekk strek.": {
   "furukongle #tallkotte": "furukvisten",
   "einebær #enbar": "einerkvisten",
   "grankongle #grankotte": "grankvisten"
  },
  "ask|Hvem er jeg? Kryss av.": {
   "Kongla mi er lang. Hvem er jeg?": "grana~furua/eineren",
   "Jeg har blå «bær». Hvem er jeg?": "eineren~grana/furua",
   "Nålene mine er lange og sitter to og to. Hvem er jeg?": "furua~grana/eineren",
   "Jeg står ofte i stua til jul. Hvem er jeg?": "grana~eineren/furua",
   "Jeg er oftest en busk. Hvem er jeg?": "eineren~furua/grana"
  },
  "sort|Hvilket tre er det? Kryss av.": {
   "Nålene sitter to og to sammen.": "furu~gran/einer",
   "Mange har det som juletre.": "gran~furu/einer",
   "Den er oftest en busk, ikke et høyt tre.": "einer~gran/furu",
   "Øverst på stammen er barken rødgul.": "furu~gran/einer",
   "Kongla er lang og henger ned.": "gran~furu/einer",
   "Kongla er hard, brun og kort.": "furu~gran/einer",
   "Nålene er de lengste av de tre.": "furu~gran/einer",
   "Nålene stikker mest av de tre.": "einer~gran/furu",
   "Det kan bli over 30 meter høyt og har korte nåler.": "gran~furu/einer",
   "Nålene sitter en og en på kvisten.": "gran~furu/einer",
   "Den har blå «bær».": "einer~gran/furu",
   "Nålene sitter tre og tre i en ring.": "einer~gran/furu"
  },
  "fill|Hvilket tre er det? Skriv.": {
   "Nålene sitter en og en. Kongla er lang.": "gran",
   "Nålene sitter to og to. Kongla er liten.": "furu",
   "Nålene stikker. «Bærene» er blå.": "einer"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Kongler har frø inni.": "sant~usant",
   "Eineren er et bartre.": "sant~usant",
   "Grana har blå «bær».": "usant~sant",
   "Furua har hvit bark, som kalles never.": "usant~sant",
   "Furunålene er lengre enn grannålene.": "sant~usant",
   "Einebær er røde og søte.": "usant~sant",
   "Eineren har store, runde blader.": "usant~sant",
   "Gran og furu er grønne hele vinteren.": "sant~usant"
  }
 },
 "G2-742": {
  "ask|Hva er det? Kryss av.": {
   "Den er grønn og myk og ligger på steiner og røtter.": "mose~maurtue/grankongle",
   "Den har åtte bein og spinner tråd.": "edderkopp~snegle/maur",
   "Den har hatt og stilk, men er ikke en plante.": "sopp~blåbærlyng/mose",
   "Mange små dyr har bygd den av barnåler.": "maurtue~mose/rognebær",
   "Den kryper sakte og lager slim.": "snegle~edderkopp/maur",
   "Bærene er røde og sitter i klaser på et tre.": "rognebær~blåbær/einebær"
  },
  "ask|Hva på bildene er det? Les og kryss av.": {
   "Mange små dyr har bygd den av barnåler.": "maurtue~sopp/furukongle/blåbærlyng/snegle/edderkopp/mose/grankongle/rognebær/bjørkeblad",
   "Den har hatt og stilk, men er ikke en plante.": "sopp~maurtue/furukongle/blåbærlyng/mose/bjørkeblad/rognebær/snegle/grankongle/edderkopp",
   "Den kryper sakte og lager slim.": "snegle~edderkopp/rognebær/blåbærlyng/maurtue/furukongle/bjørkeblad/sopp/grankongle/mose",
   "Den er grønn og myk og ligger på steiner og røtter.": "mose~grankongle/snegle/sopp/rognebær/maurtue/blåbærlyng/bjørkeblad/furukongle/edderkopp",
   "Det er grønt og har små tagger langs kanten.": "bjørkeblad~sopp/rognebær/blåbærlyng/edderkopp/grankongle/furukongle/snegle/maurtue/mose",
   "Bærene er røde og sitter i klaser på et tre.": "rognebær~sopp/edderkopp/grankongle/blåbærlyng/mose/bjørkeblad/furukongle/maurtue/snegle",
   "Den er en lav plante med blå bær om høsten.": "blåbærlyng~sopp/mose/grankongle/rognebær/furukongle/snegle/edderkopp/bjørkeblad/maurtue",
   "Den har åtte bein og spinner tråd.": "edderkopp~maurtue/snegle/bjørkeblad/furukongle/grankongle/sopp/mose/blåbærlyng/rognebær"
  },
  "ask|Tenk etter. Kryss av.": {
   "Hva er forskjellen på soppen og mosen?": "Soppen er ikke en plante.~Soppen vokser aldri i skogen./Mosen er høyere enn soppen.",
   "Dere så ingen maur i dag. Hva vet dere sikkert?": "Vi så ingen maur her i dag.~Det finnes ingen maur i skogen./Alle maurene har flyttet til en annen skog.",
   "Hva er likt hos edderkoppen og mauren?": "Begge har bein.~Begge har åtte bein./Begge spinner nett.",
   "Under et tre ligger tomme kongler med gnagde skjell. Hva forteller det?": "Et dyr har spist frøene.~Treet er sykt./En snegle sov der.",
   "Hvorfor ligger mange snegler under våte blader i sola?": "Der tørker de ikke ut.~Der er det varmest./Der bor maurene."
  }
 },
 "G2-698": {
  "sort|Hva spiser dyret mest? Kryss av.": {
   "rådyr #radjur": "planter~dyr",
   "larve #no2-op-larv": "planter~dyr",
   "ugle #forest creatures/owl": "dyr~planter",
   "elg #algko": "planter~dyr",
   "markmus #no2-on2-veldmuis": "planter~dyr",
   "hauk #birds 2/hawk": "dyr~planter",
   "hare #hare": "planter~dyr",
   "edderkopp #forest creatures/spider": "dyr~planter",
   "ulv #forest creatures/wolf": "dyr~planter",
   "gaupe #gaupe": "dyr~planter"
  },
  "ask|Tenk etter. Kryss av.": {
   "Hva trenger planten for å vokse?": "sollys og vann~kjøtt/mørke",
   "Det blir nesten ingen mus i skogen ett år. Hvem får lite mat?": "ugla~elgen/haren",
   "Hva kaller vi et dyr som spiser andre dyr?": "et rovdyr~en planteeter/en plante",
   "Pilen går fra bladet til larva. Hva betyr det?": "Larva spiser bladet.~Bladet spiser larva./Larva sover under bladet.",
   "Hva skjer hvis alle plantene blir borte?": "Både planteetere og rovdyr mister maten.~Rovdyrene klarer seg godt./Planteeterne begynner å spise rovdyr.",
   "Pilen går fra gresset til musa. Hva betyr det?": "Musa spiser gresset.~Gresset spiser musa./Musa sover i det høye gresset."
  }
 },
 "G2-602": {
  "ask|Hvorfor var det flere arter langs gjerdet? Kryss av.": {
   "Hva er den beste forklaringen?": "Gresset får vokse der.|Ingen klipper der.|Plantene får stå i fred der.|Det blir sjelden klippet der.|Der får plantene vokse seg høye.~Det var mer sol på plenen./Klassen telte to ganger på plenen."
  }
 },
 "G2-133": {
  "match|Hva har barnet? Trekk strek.": {
   "#no2-om-oyekatarr": "øyekatarr",
   "#no2-om-vannkopper": "vannkopper",
   "#no2-om-oppkast": "omgangssyke",
   "#no2-om-forkjolet": "forkjølelse"
  },
  "tf|Hjelper det når du er syk? Kryss av.": {
   "å drikke litt og ofte #glasvatten": "ja~nei",
   "å få trøst av en voksen #saga": "ja~nei",
   "å spille fotballkamp #activities/soccer": "nei~ja",
   "å hvile #sover": "ja~nei",
   "å bade i svømmehallen #activities/swimming": "nei~ja",
   "å klatre høyt i et tre #no2-sm-klatretre": "nei~ja",
   "å dele håndkle med alle #no2-om-haandkle": "nei~ja",
   "å vaske hendene #tvatta": "ja~nei"
  },
  "ask|Hvilken sykdom er det? Kryss av.": {
   "Oliver har fått kløende prikker som blir til blemmer.": "vannkopper~omgangssyke/øyekatarr",
   "Jonas må på do hele tida og klarer ikke å spise.": "omgangssyke~vannkopper/øyekatarr",
   "Ella kaster opp og har vondt i magen.": "omgangssyke~forkjølelse/vannkopper",
   "Øynene til Aksel er røde. De klistrer seg sammen.": "øyekatarr~forkjølelse/omgangssyke",
   "Sara har små blemmer på kroppen. De klør.": "vannkopper~forkjølelse/omgangssyke",
   "Det kommer gult puss i øyet til Leah.": "øyekatarr~omgangssyke/vannkopper",
   "Nora snyter seg hele dagen og er tett i nesa.": "forkjølelse~vannkopper/øyekatarr",
   "Nesa renner. Amir nyser og hoster litt.": "forkjølelse~omgangssyke/vannkopper"
  },
  "match|Hvorfor hjelper det? Trekk strek.": {
   "å drikke litt og ofte når du kaster opp": "Kroppen har mistet mye vann.",
   "å hvile når du har feber": "Kroppen trenger kreftene til å bli frisk.",
   "å åpne vinduet i soverommet": "Den syke får frisk luft.",
   "å klippe neglene når blemmene klør": "Da blir det ikke sår i huden."
  },
  "ask|Hva er riktig? Kryss av.": {
   "Amir er litt tett i nesa, men føler seg bra. Hva gjør han?": "Han går på skolen og snyter seg i papir.~Han ringer legevakta./Han er hjemme til nesa er tørr hele dagen.",
   "Omgangssyke smitter lett. Hva hjelper best?": "å vaske hendene godt med såpe~å åpne et vindu/å bruke samme håndkle",
   "Leah har øyekatarr. Hva hjelper de andre hjemme?": "at hun har sitt eget håndkle~at hun gnir seg i øyet/at alle deler håndkle",
   "Oliver har vannkopper. En venn vil komme på besøk. Hva sier dere?": "«Vent til han er frisk, for det smitter.»~«Kom, vannkopper smitter ikke til barn.»/«Kom, men sitt helt inntil ham.»",
   "Ella har vært omgangssyk. Når kan hun gå på skolen igjen?": "når hun føler seg helt frisk~mens hun fortsatt kaster opp/når hun har feber, men kjeder seg hjemme"
  }
 },
 "G2-800": {
  "sort|Stopper det smitten, eller sprer det smitten? Kryss av.": {
   "spise med skitne hender #no2-sn-skittenhand": "sprer~stopper",
   "drikke av samme glass #delaglas": "sprer~stopper",
   "nyse i albuen #nysarm": "stopper~sprer",
   "være hjemme når du er syk #hemmasjuk": "stopper~sprer",
   "tørke nesa med hånda #nashand": "sprer~stopper",
   "nyse i papir #nysduk": "stopper~sprer",
   "vaske hendene #tvatta": "stopper~sprer",
   "ha din egen tannbørste #borsta": "stopper~sprer",
   "nyse rett ut i lufta #nysut": "sprer~stopper"
  },
  "match|Hvordan smitter det? Trekk strek.": {
   "To drikker av samme glass. #delaglas": "Spyttet fra den ene kommer til den andre.",
   "Mange tar på samme dørhåndtak. #dorr": "Smitten sitter igjen på metallet.",
   "Hendene er skitne. #no2-sn-skittenhand": "Smitten blir med maten inn i munnen.",
   "Noen nyser. #nysut": "Små dråper flyr gjennom lufta."
  },
  "ask|Hva vet du om vaksiner? Kryss av.": {
   "Hvordan kan det kjennes når du får vaksine?": "som et lite stikk~som et hardt slag/som å brenne seg",
   "Når får vi en vaksine?": "før vi blir syke~når vi allerede er syke/når vi er blitt friske igjen",
   "Hva gjør en vaksine?": "Den lærer kroppen å kjenne igjen en sykdom.~Den tar bort smitten fra hendene./Den gjør deg frisk når du er syk.",
   "Du gruer deg til sprøyta. Hva kan du gjøre?": "holde en voksen i hånda~si at du er borte/gjemme deg",
   "Hvem setter vaksinen på skolen?": "helsesykepleieren~læreren/tannlegen"
  },
  "gap|Les og skriv ordene.": {
   "En vaksine er oftest et lite ___ i armen.": "stikk",
   "Vaksinen lærer ___ å kjenne igjen en sykdom.": "kroppen",
   "Møter du smitten senere, er kroppen ___.": "klar",
   "___ og bakterier er så små at vi ikke ser dem.": "Virus",
   "Noen gjør oss ___.": "syke",
   "En vaksine hjelper kroppen å ___ imot.": "kjempe",
   "På skolen gir ___ deg vaksine.": "helsesykepleieren",
   "Det tar bare et ___.": "øyeblikk",
   "Kroppen øver seg på å kjenne igjen en ___.": "sykdom",
   "Smitte kan fly i små ___ når noen nyser.": "dråper",
   "Såpe tar bort smitten fra ___.": "hendene",
   "En vaksine hjelper ___ å kjempe mot en sykdom.": "kroppen",
   "Før ble mange barn syke av ___.": "kikhoste",
   "Nå får barn en ___.": "vaksine",
   "Da er det mange ___ som blir syke.": "færre"
  },
  "ask|Hva er riktig? Kryss av.": {
   "Du har vasket hendene, men så nyser du i hånda. Hva gjør du?": "Jeg vasker hendene en gang til.~Jeg tørker hånda på buksa./Jeg venter, for jeg har alt vasket meg i dag.",
   "Du har fått vaksine. Kan du bli forkjølet likevel?": "Ja, vaksinen er mot andre sykdommer.~Nei, en vaksine virker mot alt./Nei, nå er det ingen smitte igjen.",
   "Hvorfor får vi vaksinen før vi møter smitten?": "Kroppen må få øve seg først.~Da gjør stikket mindre vondt enn ellers./Da slipper vi å vaske hendene.",
   "Mange får vaksine. Hvorfor er det bra også for de minste babyene?": "Færre kan smitte dem.~Babyene får vaksinen gjennom lufta./Babyene blir store fortere.",
   "Hvorfor nyser vi i albuen og ikke i hånda?": "Vi tar sjelden på ting med albuen.~Albuen er større og sterkere enn hånda./Albuen blir aldri skitten."
  }
 },
 "G2-884": {
  "match|Hva verner det? Trekk strek.": {
   "votter #winter/mittens": "huden på hendene",
   "solbriller #accessories/sunglasses": "øynene",
   "hørselvern #horselkapor": "ørene",
   "å la suppa bli lunken #suppe": "tunga"
  },
  "tf|Er det bra for sansene? Kryss av.": {
   "Du har vernebriller når du hamrer. #no2-ox2-skyddsglas": "ja~nei",
   "Du spiser suppa mens den er kokende varm. #suppe": "nei~ja",
   "Du ser rett på sola. #weather/sun": "nei~ja",
   "Du pirker i øret med noe spisst. #tools/nail": "nei~ja",
   "Du leser med lampa på. #lampa": "ja~nei",
   "Du hører musikk med veldig høy lyd. #kopfhoerer-laut": "nei~ja",
   "Du har solbriller på snøen i påsken. #accessories/sunglasses": "ja~nei",
   "Du hører musikk med lav lyd. #kopfhoerer-leise": "ja~nei"
  },
  "ask|Hva gjør du? Kryss av.": {
   "En maskin bråker mye. Hva gjør du?": "Jeg går lenger bort eller bruker hørselvern.~Jeg stiller meg nærmere og venner meg til lyden./Jeg roper høyere enn maskinen.",
   "Du hører på lydbok i en time. Hva er lurt?": "å ha lav lyd og ta en pause~å skru lyden helt opp/å høre med høy lyd til du sovner",
   "Du har fått sand i øyet. Hva gjør du?": "Jeg får hjelp til å skylle med vann.~Jeg gnir hardt i øyet til sanden er borte./Jeg later som ingenting.",
   "Du vil se en solformørkelse. Hva må du ha?": "spesielle briller som en voksen gir deg~vanlige solbriller/en kikkert",
   "Suppa damper. Hva gjør du?": "Jeg blåser og venter litt.~Jeg svelger fort./Jeg heller suppa rett i munnen.",
   "Sola skinner på snøen. Hva trenger øynene?": "solbriller~skjerf/lommelykt"
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hva sitter inne i øret?": "små hår~små negler/bare luft",
   "Hvor er lyset fra sola ekstra sterkt?": "på snø~i kjelleren/under et tre",
   "Hva kan ødelegge hårene i øret?": "sterk lyd~stille musikk/vann",
   "Hva bruker mange på konsert?": "hørselvern~votter/solkrem",
   "Hvorfor er sterk lyd farlig?": "Hårene i øret vokser ikke ut igjen.~Vi blir sultne av lyden./Håret på hodet faller av."
  }
 },
 "G2-904": {
  "match|Hvem hjelper? Trekk strek.": {
   "legevakta #no2-on-legekontor": "Det er lørdag kveld. Du kan ha brukket armen.",
   "tannlegen #no2-sn2-tandarts": "Du har hull i en tann.",
   "helsesykepleieren #skolskoterska": "Du er på skolen og vil snakke om noe trist.",
   "legen #hospital/doctor": "Øret har gjort vondt i to dager."
  },
  "tf|Gjør legen dette på jobben? Kryss av.": {
   "Legen legger på en bandasje. #hospital/bandage": "ja~nei",
   "Legen måler feberen. #hospital/thermometer": "ja~nei",
   "Legen reparerer sykkelen din. #tools/hammer": "nei~ja",
   "Legen leverer post. #post office/letter": "nei~ja",
   "Legen baker en kake til deg. #activities/baking": "nei~ja",
   "Legen hører på hjertet ditt. #hospital/stethoscope": "ja~nei",
   "Legen ser på et bilde av knoklene. #hospital/x-ray": "ja~nei",
   "Legen sager planker. #tools/handsaw": "nei~ja"
  },
  "ask|Hvem hjelper? Kryss av.": {
   "Det er natt. Lillesøster har høy feber og er veldig slapp.": "legevakta~tannlegen/helsesykepleieren på skolen",
   "En fylling har falt ut av tanna di.": "tannlegen~legevakta/helsesykepleieren på skolen",
   "Det er mandag. Du har hatt vondt i øret siden lørdag.": "fastlegen~tannlegen/helsesykepleieren på skolen",
   "Du kjenner deg ensom i friminuttene og vil snakke med noen.": "helsesykepleieren på skolen~tannlegen/legevakta",
   "Du har vondt i en tann når du tygger.": "tannlegen~fastlegen/helsesykepleieren på skolen",
   "Du har hatt utslett på magen i en uke.": "fastlegen~tannlegen/legevakta",
   "Klassen skal få vaksine.": "helsesykepleieren på skolen~tannlegen/legevakta",
   "Det er søndag kveld. Et dypt kutt slutter ikke å blø.": "legevakta~tannlegen/helsesykepleieren på skolen"
  },
  "ask|Hvorfor er det slik? Kryss av.": {
   "Det er tirsdag. Hvorfor ringer pappa fastlegen og ikke legevakta?": "Kontoret er åpent, og det haster ikke.~Legevakta er bare for voksne./Fastlegen kommer fortere.",
   "Legen spør når det begynte å gjøre vondt. Hvorfor?": "Svaret hjelper legen å finne ut hva det er.~Da vet legen når du vil hjem./Legen må snakke om noe.",
   "Ingen tann gjør vondt. Hvorfor går du til tannlegen likevel?": "Hun kan finne små hull tidlig.~Hun vil se hvor høy du er./Da slipper du tannpuss.",
   "Noen ringer 113. Hva er viktigst å si?": "hvor dere er, og hva som har skjedd~hva dere heter/at ambulansen må kjøre fort",
   "Thea er lei seg. Hvorfor kan hun gå til helsesykepleieren?": "Der får hun snakke med en som hører på.~Der får hun fri fra skolen resten av året./Der får hun plaster."
  }
 },
 "G2-809": {
  "match|Hvordan har barnet det? Trekk strek.": {
   "#no2-oy1-peur": "redd",
   "#no2-oy1-tristesse": "trist",
   "#no2-oy1-colere": "sint",
   "#no2-oy1-joie": "glad"
  },
  "ask|Hvordan har barnet det? Les og kryss av.": {
   "«Jeg savner bestefar.»": "trist~glad/redd",
   "Munnen smiler. Hun hopper litt.": "glad~sint/redd",
   "«Hva var den lyden?»": "redd~glad/sint",
   "«Å, så gøy! Jeg fikk være med!»": "glad~trist/redd",
   "Han tramper i golvet og roper.": "sint~redd/glad",
   "«Jeg tør ikke gå ned i kjelleren.»": "redd~trist/sint",
   "«Se! Jeg klarte det!»": "glad~sint/redd",
   "«Slutt! Det var min tur!»": "sint~redd/glad",
   "Hendene er knyttet. Øyenbrynene går ned i midten.": "sint~redd/glad",
   "«Nå blir jeg rasende!»": "sint~redd/glad",
   "Hun gråter og vil sitte alene.": "trist~glad/redd",
   "«Kaninen min er død.»": "trist~glad/redd",
   "Han skjelver og holder hardt i hånda til mamma.": "redd~glad/trist",
   "Han ler og klapper i hendene.": "glad~trist/sint",
   "Øynene er store. Hun gjemmer seg bak en voksen.": "redd~trist/sint",
   "Skuldrene henger. Øynene er blanke.": "trist~glad/redd"
  },
  "ask|Hva er snilt å gjøre? Kryss av.": {
   "Vennen din er glad for et mål. Hva kan du gjøre?": "si: «Så bra du spilte!»~snu ryggen til/si at målet var stygt",
   "Noen er redd for hunden. Hva kan du gjøre?": "holde hunden unna~slippe hunden løs/si at det er tull",
   "Vennen din er sint. Hva kan du gjøre?": "vente litt og høre på~rope tilbake/ta tingene hans",
   "En i klassen gråter. Hva kan du gjøre?": "spørre: «Vil du at jeg skal sitte her?»~le av det/si: «Slutt nå, det er ikke noe å gråte for!»"
  },
  "fill|Hvilken følelse er det? Skriv. Bruk hvert ord én gang.": {
   "Jonas sykler uten støttehjul for første gang.": "glad",
   "Hanna står høyt oppe på stupebrettet. Beina skjelver.": "redd",
   "De andre jukser i spillet. Markus slår i bordet.": "sint",
   "Filip fikk ikke komme i bursdagen. Han gråter stille.": "trist",
   "Det tordner så huset rister. Ella kryper inn til pappa.": "redd",
   "Noen erter Selma igjen. Hun roper: «Nå er det nok!»": "sint",
   "Mamma er borte i to uker. Lea savner henne.": "trist",
   "Emma får være med på laget. Hun danser rundt.": "glad",
   "Farfar kommer i dag. Iver løper ut for å møte ham.": "glad",
   "Ingen vil leke med Amir. Han ser ned i bakken.": "trist",
   "Lyset går i kjelleren. Noah holder pusten.": "redd",
   "Noen rev ned tårnet til Oda med vilje. Hun knytter nevene.": "sint",
   "En stor hund løper mot Sofie. Hjertet slår fort.": "redd",
   "Hunden til Aksel er død. Han vil ikke leke.": "trist",
   "Lillebror tok bilen igjen. Emil tramper i golvet.": "sint",
   "Sara finner katten igjen etter to dager.": "glad",
   "Mia har ventet lenge på vennen sin. Nå ringer det på!": "glad",
   "Noen sniker i køen for tredje gang. Ida roper: «Slutt!»": "sint",
   "Bestevennen til Nora har flyttet langt bort.": "trist",
   "Jakob hører en rar lyd om natta. Han drar dyna over hodet.": "redd"
  },
  "ask|Tenk etter. Kryss av.": {
   "To barn ser samme film. Den ene ler, den andre gjemmer seg. Hvorfor?": "Vi kan føle ulikt om det samme.~En av dem gjør feil./En av dem har ikke sett på filmen.",
   "Vennen din vil ikke snakke ennå. Hva er lurt?": "å si at du er der, og vente litt~å spørre om det samme hele tida/å gå og aldri spørre mer",
   "Du tror vennen din er sint. Hvordan finner du det ut?": "Jeg spør hvordan hun har det.~Jeg sier det til de andre./Jeg holder meg unna henne.",
   "Mina smiler, men øynene er våte. Hva kan du tenke?": "Hun kan være trist selv om hun smiler.~Hun er glad, for et smil betyr alltid glede./Hun er sint på deg.",
   "Hvorfor er det lurt å spørre og ikke bare gjette?": "Vi kan ta feil av andre.~De andre blir alltid glade når vi spør./Vi får ikke lov til å se på ansikter."
  }
 },
 "G3-718": {
  "sort|Når høster vi det? Kryss av.": {
   "kålrot #no2-om-kalrot": "høst~sommer",
   "rips #no2-om-rips": "sommer~høst",
   "jordbær #fruits/strawberry": "sommer~høst",
   "bringebær #fruits/raspberry": "sommer~høst",
   "moreller #fruits/cherry": "sommer~høst",
   "pærer #fruits/pear": "høst~sommer",
   "epler #fruits/apple": "høst~sommer",
   "gresskar #vegetables/pumpkin": "høst~sommer"
  },
  "match|Hvor kommer maten fra? Trekk strek.": {
   "eplet #fruits/apple": "et tre i en frukthage",
   "honningen #breakfast/honey": "bikuba",
   "poteten #At the Supermarket/potato": "jorda i åkeren",
   "blåbæret #blabarsris": "lyngen i skogen",
   "torsken #torsk": "havet"
  },
  "ask|Hva er riktig? Kryss av.": {
   "Du kjøper gulrøtter i februar. Hvordan kan de være norske?": "De har ligget på et kjølig lager.~De ble høstet i snøen samme dag./De vokser på trær om vinteren.",
   "Hvor finner du ut hvor maten kommer fra?": "på merkelappen~på døra/på golvet",
   "Hva vokser ikke ute i Norge?": "bananer~poteter/epler",
   "Når er norske jordbær som regel i sesong?": "om sommeren~midt på vinteren/tidlig på våren",
   "Det er januar. Hva er norsk og i sesong?": "skrei~jordbær/plommer"
  },
  "fill|Finn maten i kalenderen. Skriv.": {
   "rotgrønnsak om høsten:": "kålrot",
   "stilker til saft i mai:": "rabarbra",
   "bær i juli:": "jordbær",
   "fisk om vinteren:": "skrei",
   "blå frukt med stein inni, i september:": "plommer"
  }
 },
 "G3-716": {
  "sort|Er det laget av korn? Kryss av.": {
   "torsk #torsk": "nei~ja",
   "knekkebrød #no2-on-knekkebrod": "ja~nei",
   "pizzabunn #At the Supermarket/pizza": "ja~nei",
   "eple #fruits/apple": "nei~ja",
   "bolle #bakery/bun": "ja~nei",
   "spagetti #spaghetti": "ja~nei",
   "havregrøt #breakfast/oatmeal": "ja~nei",
   "melk #mjolkpaket": "nei~ja",
   "egg #At the Supermarket/egg": "nei~ja",
   "gulrot #vegetables/carrot": "nei~ja"
  },
  "match|Hvem gjør hva? Trekk strek.": {
   "bakeren #occupations/baker": "elter deigen og steker brødet",
   "butikkselgeren #occupations/cashier": "tar betalt for brødet",
   "bonden #occupations/farmer": "sår og høster kornet",
   "mølleren #no2-oy5-moulin3": "maler kornet til mel"
  },
  "gap|Skriv ordene.": {
   "Kornet er et ___.": "frø",
   "Når hele kornet er malt, heter melet ___.": "sammalt",
   "Det gir et ___ brød.": "grovt",
   "I ___ er det fiber.": "skallet",
   "Midten av kornet er ___.": "hvit",
   "Grovt brød ___ lenge.": "metter",
   "Hele kornet blir ___.": "malt",
   "Da er ___ med i melet.": "skallet",
   "Brødet blir ___.": "grovt",
   "Grovt brød har mye ___.": "fiber",
   "Det sitter i ___.": "skallet",
   "Sammalt mel er laget av ___ kornet.": "hele",
   "Et korn er et ___.": "frø",
   "Mølla gjør kornet til ___.": "mel"
  },
  "letters|Regn ut.": {
   "Klassen baker 4 brød. De bruker 2 dl mel i hvert brød. Hvor mange dl mel bruker de?": "8",
   "Klassen baker 3 brød. De bruker 4 dl mel i hvert brød. Hvor mange dl mel bruker de?": "12",
   "Klassen baker 5 brød. De bruker 2 dl mel i hvert brød. Hvor mange dl mel bruker de?": "10",
   "Klassen baker 2 brød. De bruker 6 dl mel i hvert brød. Hvor mange dl mel bruker de?": "12",
   "Klassen baker 5 brød. De bruker 3 dl mel i hvert brød. Hvor mange dl mel bruker de?": "15"
  }
 },
 "G2-123": {
  "sort|Er det laget av melk? Kryss av.": {
   "smør #At the Supermarket/butter": "ja~nei",
   "syltetøy #breakfast/jam": "nei~ja",
   "brunost #brunost": "ja~nei",
   "honning #breakfast/honey": "nei~ja",
   "milkshake #desserts and sweets/milkshake": "ja~nei",
   "juice #At the Supermarket/juice": "nei~ja",
   "skinke #no2-om-skinke": "nei~ja",
   "egg #At the Supermarket/egg": "nei~ja",
   "gulost #At the Supermarket/cheese": "ja~nei",
   "yoghurt #no2-oy1-yaourt": "ja~nei"
  },
  "ask|Hva er riktig? Kryss av.": {
   "Hvorfor tar det lang tid å lage brunost?": "Mysa må koke i mange timer.~Gulosten må bli ferdig lagret først./Kua gir lite melk.",
   "Hvorfor er brunosten brun?": "Sukkeret i mysa er kokt lenge.~Den er laget av melk fra ei brun ku./Den har ligget lenge på lager.",
   "Hva må en ku ha fått før den gir melk?": "en kalv~brunost/store horn",
   "Du vil lage ost. Hva må du dele melka i?": "ostemasse og myse~fløte og sukker/kaldt og varmt",
   "Hva er forskjellen på gulost og brunost?": "Gulost er laget av ostemasse, brunost av myse.~Gulost er laget av melk, brunost av sjokolade./Gulost er laget av myse, brunost av ostemasse.",
   "Hva skjer med det tykke i melka?": "Det blir presset og lagret.~Det blir kokt brunt./Det blir gitt til kalven."
  }
 },
 "G2-134": {
  "sort|Trenger vi det når vi lager suppe? Kryss av.": {
   "brødrister #kitchen tools/toaster": "nei~ja",
   "gryte #kitchen tools/pot": "ja~nei",
   "øse #kitchen tools/ladle": "ja~nei",
   "kniv #kitchen tools/knife": "ja~nei",
   "hammer #tools/hammer": "nei~ja",
   "visp #bakery/whisk": "nei~ja",
   "saks #classroom/scissors": "nei~ja",
   "skreller #kitchen tools/peeler": "ja~nei",
   "strykejern #around the house/iron": "nei~ja"
  }
 },
 "G2-693": {
  "sort|Kan vi bruke det igjen? Kryss av.": {
   "potetgullpose #chips": "nei~ja",
   "drikkeflaske #trinkflasche": "ja~nei",
   "brukt tørkepapir #no2-om-brukttork": "nei~ja",
   "tøyserviett #no2-ox2-tvatyg": "ja~nei",
   "juicekartong #beach/juice_box": "nei~ja",
   "matboks #brotdose": "ja~nei",
   "gaffel av metall #kitchen tools/fork": "ja~nei",
   "papirserviett #no2-om-papirserviett": "nei~ja"
  },
  "ask|Hva er lurest? Kryss av.": {
   "Hva er en god drikkeflaske?": "en som kan vaskes og fylles igjen~en som du kaster etterpå/en uten kork",
   "Du får alltid med mer mat enn du spiser. Hva gjør du?": "Jeg sier fra hjemme at det er litt mye.~Jeg kaster resten når ingen ser på meg./Jeg gjemmer maten i skapet.",
   "Du har lagt maten i plastfolie. Hva er bedre i morgen?": "matboks med lokk~to lag plastfolie/en ny plastpose",
   "Du blir ikke ferdig med brødskiva. Hva gjør du?": "Jeg spiser den etter skolen.~Jeg kaster den i søppelbøtta med en gang./Jeg legger den i pulten.",
   "Eplet har en brun flekk. Hva gjør du?": "Jeg skjærer den bort og spiser resten.~Jeg kaster eplet./Jeg legger eplet i restavfallet."
  },
  "ask|Tenk etter. Kryss av.": {
   "Hvorfor er det dumt å kaste mat?": "Noen har brukt jord, vann og arbeid på den.~Søppelbøtta blir tung å bære./Mat er ikke lov å kaste.",
   "Per kaster halve maten hver dag. Hva kan hjelpe?": "å ta med litt mindre mat~å kaste maten hjemme i stedet/å pakke maten inn i mer plast",
   "Mandag: 9 plastposer. Fredag: 4 plastposer. Hva kan være grunnen?": "Flere hadde med matboks.~Flere hadde med pose./Alle hadde pakket maten i to poser.",
   "Hvorfor teller klassen søppelet to ganger?": "Da ser vi om det er blitt mindre.~Da blir tallet dobbelt så stort./Da slipper vi å sortere det etterpå.",
   "Hvorfor er en matboks bedre enn en plastpose?": "Vi kan bruke den mange ganger.~Det er aldri plast i den./Maten blir større i den."
  }
 },
 "G3-719": {
  "sort|Er det is, eller er det flytende vann? Kryss av.": {
   "havet #hav": "vann~is",
   "bekken #no2-om-bekk": "vann~is",
   "regndråpe #weather/raindrop": "vann~is",
   "snøfnugg #winter/snowflake": "is~vann",
   "rim på ruta #no2-om-rimrute": "is~vann",
   "det du drikker fra springen #kran": "vann~is",
   "hagl #no2-om-hagl": "is~vann",
   "det du går på skøyter på #winter/skating": "is~vann"
  },
  "tf|Sant eller usant? Kryss av.": {
   "En isbit er hard.": "sant~usant",
   "Is er frosset vann.": "sant~usant",
   "Vann fryser når det koker.": "usant~sant",
   "Snø er laget av bomull.": "usant~sant",
   "Is er varm.": "usant~sant",
   "Vi kan drikke vann.": "sant~usant",
   "Is smelter når det blir varmt.": "sant~usant",
   "Regn er skyer som faller ned.": "usant~sant"
  },
  "sort|Is, vann eller vanndamp? Kryss av.": {
   "Den dekker bilruta om morgenen og må skrapes.": "is~vann/damp",
   "Den er i lufta, og du kan ikke se den.": "damp~is/vann",
   "Den ligger i fryseren og er kald og hard.": "is~vann/damp",
   "Det plasker når du hopper i det.": "vann~is/damp",
   "Det faller fra skyen som dråper.": "vann~is/damp",
   "Vannet på dammen er hardt, og du kan gå på det.": "is~vann/damp",
   "Den henger fra taket og drypper i sola.": "is~vann/damp",
   "Det renner ut av springen.": "vann~is/damp",
   "Du kan helle det i et glass.": "vann~is/damp",
   "Den er i pusten din.": "damp~is/vann",
   "Den blir til når en vannpytt tørker opp.": "damp~is/vann",
   "Den går opp i lufta fra vått tøy på snora.": "damp~is/vann"
  },
  "match|Hva skjer? Trekk strek.": {
   "Isbiten ligger i sola. #no2-ox2-isbit": "den smelter",
   "Den våte dressen henger ved ovnen. #overall": "den tørker",
   "Vannpytten er ute i minus 10 grader. #spring/puddle": "den fryser",
   "Du puster på et kaldt vindu. #around the house/window": "det blir dugg"
  },
  "gap|Les og skriv ordene.": {
   "Vann er ofte ___.": "flytende",
   "Når det blir kaldt nok, ___ det til is.": "fryser",
   "Når vannet tørker, blir det til ___.": "vanndamp",
   "Is er vann i ___ form.": "fast",
   "Når isen blir varm, ___ den.": "smelter",
   "Vanndamp er vann som ___.": "gass",
   "Ved 0 grader blir vann til ___.": "is",
   "Ved 100 grader ___ det.": "koker",
   "Vanndamp kan vi ikke ___.": "se",
   "En vannpytt ___ i sola.": "tørker",
   "Da blir vannet til ___ i lufta.": "vanndamp",
   "Når dampen blir kald, blir den til ___.": "dråper",
   "Snø og ___ er frosset vann.": "is",
   "Når våren kommer, ___ snøen.": "smelter",
   "Vannet ___ ned i bekken.": "renner"
  },
  "ask|Hva er riktig? Kryss av.": {
   "Hva har isbiten, regnet og dampen fra grøten til felles?": "Alt er vann.~Alt er is./Alt er snø.",
   "Hvor mange grader er det når vann begynner å fryse?": "0~20/100",
   "En vannpytt er borte på ettermiddagen. Hvor er vannet?": "i lufta~oppe i sola/det finnes ikke lenger",
   "Vanndampen treffer det kalde speilet. Hva blir den til?": "små dråper~røyk/tørr luft"
  }
 },
 "G2-596": {
  "sort|Smelter det i et varmt rom? Kryss av.": {
   "snømann #winter/snowman": "ja~nei",
   "kopp #kitchen tools/cup": "nei~ja",
   "smør #At the Supermarket/butter": "ja~nei",
   "sjokolade #no2-ox2-chokladfast": "ja~nei",
   "spiker #tools/nail": "nei~ja",
   "isbit #no2-ox2-isbit": "ja~nei",
   "saks #classroom/scissors": "nei~ja",
   "stein #no2-op-ensten": "nei~ja",
   "skje av metall #no2-om-skje": "nei~ja",
   "saftis #summer/popsicle": "ja~nei"
  },
  "ask|Tenk etter. Kryss av.": {
   "Du vil at sjokoladen skal bli hard igjen. Hvor legger du den?": "i kjøleskapet~i sola/på ovnen",
   "Isen din renner over hånden. Hvorfor?": "Hånden og lufta er varme.~Isen er blitt gammel./Det er for mye sukker i den.",
   "Hva får snømannen til å smelte fortest?": "mildvær og regn~frost og stjerneklar himmel/en kald natt",
   "Smøret er mykt og renner. Hva har skjedd?": "Det har fått varme.~Det er frosset./Det er gammelt.",
   "Lyset brenner. Hva renner nedover lyset?": "smeltet stearin~vann fra lufta/honning",
   "Du vil vite om en ting smelter i varmt vann. Hva gjør du?": "Jeg prøver og ser etter.~Jeg kjenner på den mens den er kald./Jeg spør hvor den er kjøpt.",
   "Vi varmer egg og smør. Så blir de kalde. Hva kan bli som før?": "bare smøret~bare egget/både egget og smøret",
   "Hvorfor skal fiskepinnene rett i fryseren etter butikken?": "så de ikke rekker å tine~så de blir større og metter mer/så de smaker søtere",
   "En stor og en liten isbit ligger i sola. Hva skjer?": "Den lille er borte først.~Den store er borte først./Begge er borte samtidig.",
   "Sjokoladen smeltet i lomma og ble hard igjen. Hva er den nå?": "Den er fortsatt sjokolade.~Den er blitt til et helt nytt stoff./Den er blitt til smør."
  },
  "tf|Kan det skje? Kryss av.": {
   "Papir som er brent, blir helt igjen. #no2-on2-verbrandpapier": "nei~ja",
   "Et brød kan bli til deig igjen. #bakery/bread": "nei~ja",
   "Smeltet is blir til is igjen i fryseren. #no2-ox2-vattenpol": "ja~nei",
   "Smeltet smør blir hardt igjen når det blir kaldt. #no2-ox2-smorsmalt": "ja~nei",
   "Flytende stearin kan bli hard igjen. #no2-ox2-stearinsmalt": "ja~nei",
   "En stekt pannekake kan bli til røre igjen. #desserts and sweets/pancake": "nei~ja",
   "Et stekt egg blir rått igjen. #no2-on2-gebakkenei": "nei~ja",
   "Smeltet sjokolade kan bli hard igjen. #no2-ox2-chokladsmalt": "ja~nei"
  }
 },
 "G2-744": {
  "ask|Tenk etter. Kryss av.": {
   "Hva gjør en hårføner?": "Den gjør at vannet i håret fordamper.~Den gjør vannet i håret til is./Den suger vannet inn i maskinen.",
   "Hvor blir vannet av når golvet tørker?": "opp i lufta~ned i kjelleren/inn i skoene",
   "Hvor tørker vannpytten fortest?": "i sola~i den kalde skyggen/under en bil",
   "Hvor tørker de våte sokkene fortest?": "på snora når det blåser~i en lukket pose/nederst i sekken",
   "Du vil at vannet i glasset ikke skal bli borte. Hva gjør du?": "legger på et lokk~setter glasset i sola/blåser på det",
   "Vannet fra pytten er i lufta. Hvordan kan det komme ned igjen?": "som regn eller snø~som sand og støv/det kommer aldri ned",
   "Golvet er vått. Du åpner vinduet, og det blåser inn. Hva skjer?": "Golvet tørker fortere.~Golvet tørker saktere enn før./Golvet blir aldri tørt.",
   "En bred skål og et smalt glass har like mye vann. Hvor tørker det fortest?": "i den brede skåla~i det smale glasset/like fort i begge",
   "Under lokket på glasset henger det dråper. Hvor kommer de fra?": "Vanndamp er blitt til vann igjen.~Lokket er laget av is./Lokket har drukket vannet i glasset.",
   "To like glass: ett i sola og ett i skyggen. Hvor er det minst vann etter en uke?": "i sola~i skyggen/det er like mye"
  }
 },
 "G2-745": {
  "tf|Sant eller usant? Kryss av.": {
   "Vannet bruker litt tid gjennom sanden.": "sant~usant",
   "Vannet er klarere etter filteret.": "sant~usant",
   "Filteret gjør vannet varmt.": "usant~sant",
   "Det ligger skitt igjen i filteret etterpå.": "sant~usant",
   "Vannet går opp gjennom sanden.": "usant~sant",
   "Alt vannet blir igjen i bomullen.": "usant~sant",
   "Vannet blir brunere av filteret.": "usant~sant",
   "Vannet drypper ned i den nederste delen.": "sant~usant"
  },
  "ask|Tenk etter. Kryss av.": {
   "Hva gjør et vannverk?": "Det renser vannet vi drikker.~Det fyller vann på flasker i butikken./Det måler snø.",
   "Hvorfor ligger grusen øverst?": "Den stopper de største bitene først.~Den holder sanden og bomullen varm./Den gjør vannet grått.",
   "Hva blir stoppet av sanden?": "små korn av jord~varmen i vannet/alt vannet",
   "Vannet er fortsatt brunt. Hva kan dere prøve?": "å sende det gjennom filteret en gang til~å ha mer jord i vannet/å ta bort sanden",
   "Vannet ser klart ut. Kan du drikke det?": "Nei, det kan være bakterier i det.~Ja, klart vann er trygt./Ja, filteret tar bort alt.",
   "Rødt lag har mer sand i filteret enn blått lag. Hva tror du?": "Vannet til rødt lag blir klarest.~Vannet til blått lag blir klarest./Rødt lag får ikke noe vann.",
   "Hva kan skje hvis sanden ligger øverst og grusen nederst?": "Blader og pinner tetter sanden.~Grusen løser seg opp i vannet./Vannet blir rent nok til å drikke.",
   "Lagene bruker like mye vann. Hvorfor?": "Da kan vi sammenligne.~Da blir vannet varmere./Da slipper vi å rydde etterpå.",
   "Dere heller nytt vann i et gammelt, skittent filter. Hva kan skje?": "Vannet blir ikke klart.~Vannet blir renere enn første gang./Filteret blir som nytt.",
   "Vannet er klart, men kan gjøre deg syk. Hvorfor?": "Bakteriene er for små til at vi ser dem.~Det er for lite salt i vannet./Klart vann har ingen smak."
  }
 },
 "G2-691": {
  "sort|Løser det seg i vann? Kryss av.": {
   "sukker #zucker": "ja~nei",
   "skje #no2-om-skje": "nei~ja",
   "salt #salz": "ja~nei",
   "småstein #smasten": "nei~ja",
   "olje #no2-on1-olie": "nei~ja",
   "sand #no2-om-sandhaug": "nei~ja",
   "honning #breakfast/honey": "ja~nei"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Sukker blir liggende på toppen av vannet.": "usant~sant",
   "Salt vann kan se klart ut.": "sant~usant",
   "Det er trygt å smake på alle glassene.": "usant~sant",
   "Vi rører for at sukkeret skal løse seg.": "sant~usant",
   "Salt gjør vannet rødt.": "usant~sant",
   "Olje flyter på vann.": "sant~usant",
   "En stein løser seg hvis du rører lenge.": "usant~sant",
   "Sand synker til bunnen.": "sant~usant"
  },
  "match|Hva så 2A i glasset da det sto stille? Trekk strek.": {
   "sand #no2-ox3-mix-sand": "Det ligger noe på bunnen.",
   "olje #no2-ox3-mix-olja": "Det flyter et lag på toppen.",
   "salt #no2-ox3-mix-salt": "Vannet er klart igjen.",
   "rød saft #no2-om-saft": "Hele glasset får farge."
  },
  "ask|Tenk etter. Kryss av.": {
   "Sjøvann smaker salt. Hvorfor?": "Det er løst salt i vannet.~Fiskene er salte./Sola varmer vannet.",
   "Det er sand i bøtta med vann. Hvordan får du sanden ut?": "Jeg heller vannet gjennom et filter.~Jeg rører til sanden er borte./Jeg har i mer vann.",
   "Du rører sukker i varm te. Hvor er sukkeret?": "i teen, i bitte små deler~Det er helt borte og finnes ikke mer./oppe i lufta",
   "Du har salt i lunkent vann. Hva gjør at det løser seg fortere?": "å røre med en skje~å la det stå/å legge på lokk",
   "Vi har like mye vann i alle glassene. Hvorfor?": "Da kan vi sammenligne.~Da blir vannet varmere./Da veier alle stoffene det samme.",
   "Hva løser seg fortest i like mye vann?": "strøsukker~en sukkerbit/en stein",
   "Du rører salt og sand i samme glass. Hva ser du etterpå?": "bare sanden på bunnen~bare saltet på bunnen/både salt og sand på bunnen",
   "I flaska er det olje og eddik. Hvorfor må vi riste den?": "Oljen blander seg ikke av seg selv.~Oljen er blitt gammel og hard./Flaska må bli varm før vi heller av den.",
   "Saltvann står i sola til alt vannet er borte. Hva ligger igjen?": "salt~sand/ingenting"
  }
 },
 "G2-682": {
  "sort|Er det fylt med luft, eller virker det med luft? Kryss av.": {
   "sykkeldekk #no2-ox3-cykeldack": "ja~nei",
   "linjal #classroom/ruler": "nei~ja",
   "skje #no2-om-skje": "nei~ja",
   "stein #no2-op-ensten": "nei~ja",
   "spiker #tools/nail": "nei~ja",
   "fløyte #visselpipa": "ja~nei",
   "ballong #no2-ox2-ballong": "ja~nei",
   "ball #toys/ball": "ja~nei"
  },
  "ask|Tenk etter. Kryss av.": {
   "Hva er inne i det «tomme» glasset?": "luft~ingenting/røyk",
   "Hva kommer opp når du vipper glasset under vann?": "bobler~sand/is",
   "Dekket på sykkelen er flatt. Hva mangler?": "luft~vann/olje",
   "Du blåser opp en ballong. Hvorfor blir den større?": "Lufta tar plass.~Gummien vokser som en plante./Ballongen blir varm.",
   "Hvorfor er papiret tørt?": "Lufta i glasset holder vannet ute.~Papiret har sugd opp alt vannet i bollen./Papiret er av plast.",
   "Hvorfor blir fotballen hardere når du pumper den?": "Det blir trangere om plassen inni.~Lufta fryser til is inne i ballen./Skinnet blir tykkere.",
   "Du syklet over en spiker, og nå er dekket flatt. Hva har skjedd?": "Lufta har gått ut av hullet.~Gummien har krympet i kulda./Spikeren har gjort dekket tungt.",
   "Vi ser ikke vind. Hvordan vet du at det blåser når du ser ut?": "Greinene beveger seg.~Himmelen er blå./Det er mørkt.",
   "Et flatt ark faller sakte, et krøllet ark faller fort. Hvorfor?": "Lufta bremser det flate arket mest.~Det flate arket er mye tyngre./Det krøllete arket er større.",
   "Hvorfor er en badering god å ha i vannet?": "Lufta inni gjør at den flyter.~Den er tung og går rett til bunns./Plasten varmer opp vannet rundt den."
  },
  "gap|Hvorfor blir det slik? Skriv ordene.": {
   "I glasset er det ___.": "luft",
   "Den tar ___.": "plass",
   "Derfor kommer ___ ikke inn.": "vannet",
   "Et tomt glass er ___ av luft.": "fullt",
   "Vannet kommer først inn når ___ kommer ut.": "lufta",
   "Da ser du ___.": "bobler",
   "Lufta er ___ glasset.": "inni",
   "Når glasset er rett, er papiret ___.": "tørt",
   "Vipper du glasset, blir det ___.": "vått",
   "Luft er ikke ___.": "ingenting",
   "Den tar ___, selv om vi ikke kan se den.": "plass",
   "Den tar plass, selv om vi ikke kan ___ den.": "se",
   "Når glasset går rett ned, blir lufta ___.": "inne",
   "Papiret er ___.": "tørt",
   "Når du vipper det, kommer det ___.": "bobler"
  }
 },
 "G1-899": {
  "sort|Renner vannet, eller står det stille? Kryss av.": {
   "bekk #no2-om-bekk": "renner~stille",
   "vann fra springen #kran": "renner~stille",
   "foss #no2-sy1-torrent": "renner~stille",
   "vannpytt #spring/puddle": "stille~renner",
   "elv #alv": "renner~stille",
   "vann i en bøtte #vattenhink": "stille~renner",
   "tjern #no2-om-tjern": "stille~renner",
   "vann i badekaret #around the house/bathtub": "stille~renner"
  },
  "ask|Hva er jeg? Kryss av.": {
   "Jeg er en arm av havet mellom fjell.": "en fjord~en bekk/en innsjø",
   "Jeg er stor, og det er land rundt hele meg.": "en innsjø~et hav/en bekk",
   "Jeg kommer etter regn og er borte når sola har skint.": "en vannpytt~et tjern/en elv",
   "Jeg er bred og renner mot havet.": "en elv~en innsjø/en vannpytt",
   "Jeg er liten og smal og renner nedover. Du kan hoppe over meg.": "en bekk~en fjord/et hav"
  },
  "sort|Er vannet salt eller ferskt? Kryss av.": {
   "vannet i Glomma": "ferskt~salt",
   "vannet i Nordsjøen": "salt~ferskt",
   "vannet på en strand ved havet": "salt~ferskt",
   "vannet i Mjøsa": "ferskt~salt",
   "vannet i en bekk på fjellet": "ferskt~salt",
   "vannet i Oslofjorden": "salt~ferskt",
   "vannet i en vannpytt i skogen": "ferskt~salt",
   "vannet i Sognefjorden": "salt~ferskt"
  }
 },
 "G3-026": {
  "sort|Midnattssol eller mørketid? Kryss av.": {
   "Det er lyst ute når jeg skal sove. #sang": "midnattssol~mørketid",
   "Vi fisker i sola midt på natta. #activities/fishing": "midnattssol~mørketid",
   "Lampene er på hele dagen. #lampa": "mørketid~midnattssol",
   "Vi trenger refleks midt på dagen. #refleks": "mørketid~midnattssol",
   "Sola står ikke opp. #weather/moon": "mørketid~midnattssol",
   "Sola går ikke ned. #weather/sun": "midnattssol~mørketid"
  },
  "tf|Les stripene. Sant eller usant? Kryss av.": {
   "I Kristiansand er sola oppe hele natta i juni.": "usant~sant",
   "I juni er sola oppe hele natta i Tromsø.": "sant~usant",
   "I Tromsø er sola borte i desember.": "sant~usant",
   "I Tromsø er sola borte i juli.": "usant~sant",
   "I Kristiansand er sola borte hele desember.": "usant~sant",
   "I Kristiansand går sola opp hver dag i desember.": "sant~usant",
   "I Tromsø går sola opp og ned i mars.": "sant~usant",
   "I Tromsø er sola oppe hele natta i oktober.": "usant~sant"
  },
  "ask|Hva er riktig? Kryss av.": {
   "Hvor i Norge kan du se midnattssol?": "nord i landet~bare i Oslo/helt sør i landet",
   "Når kommer sola tilbake i Tromsø?": "i januar~i mai/i september",
   "Hvordan er det midt på dagen i mørketida?": "litt blått lys~sterk sol/som i juni",
   "Hva heter det når sola skinner midt på natta?": "midnattssol~nordlys/mørketid",
   "Hva kaller vi tida når sola ikke står opp?": "mørketid~midnattssol/mellomtid"
  },
  "gap|Hvorfor er det slik? Skriv ordene.": {
   "Jorda står litt på ___.": "skrå",
   "Om sommeren heller nord mot ___.": "sola",
   "Da går ikke sola ___.": "ned",
   "Om vinteren heller nord ___ fra sola.": "bort",
   "Da kommer sola ikke ___.": "opp",
   "Vi kaller det ___.": "mørketid",
   "Jorda snurrer rundt på ett ___.": "døgn",
   "Om sommeren blir nord i ___ hele tida.": "lyset",
   "Det heter ___.": "midnattssol",
   "Om vinteren heller nord ___.": "bort",
   "Det er fordi jorda står på ___.": "skrå",
   "Når nord heller mot sola, er det ___ der.": "sommer",
   "Da går sola ikke ___.": "ned",
   "Når nord heller bort, er det ___.": "vinter"
  }
 },
 "G2-135": {
  "sort|Hvilken side står tegnet på? Kryss av.": {
   "14. oktober #no2-om-ps-vott": "vinter~sommer",
   "25. desember #no2-om-ps-horn": "vinter~sommer",
   "29. juli #no2-om-ps-oks": "sommer~vinter",
   "29. september #no2-om-ps-vekt": "sommer~vinter",
   "30. november #no2-om-ps-krok": "vinter~sommer",
   "24. juni #no2-om-ps-sol": "sommer~vinter",
   "14. april #no2-om-ps-tre": "sommer~vinter"
  },
  "match|Se på rekkefølgen på staven. Hvilken dag er det? Trekk strek.": {
   "#no2-om-ps-vott": "vinternatt",
   "#no2-om-ps-oks": "olsok",
   "#no2-om-ps-vekt": "mikkelsmess",
   "#no2-om-ps-sol": "jonsok",
   "#no2-om-ps-horn": "jul",
   "#no2-om-ps-tre": "sommermål"
  },
  "fill|Skriv ordene.": {
   "Tegnet for olsok var ei": "øks",
   "Det var et hakk for hver": "dag",
   "Tegnet for jul var et": "drikkehorn",
   "Primstaven var av": "tre",
   "Tegnet for 14. oktober var en": "vott"
  }
 },
 "G2-902": {
  "ask|Hvor mange grader er det? Kryss av.": {
   "Hvor mange grader er det? #no2-om-t25": "25~minus 15/minus 25",
   "Hvor mange grader er det? #no2-om-t0": "0~5/15",
   "Hvor mange grader er det? #no2-om-t15": "15~20/minus 15",
   "Hvor mange grader er det? #no2-om-t-15": "minus 15~minus 10/15",
   "Hvor mange grader er det? #no2-om-t-10": "minus 10~minus 5/10",
   "Hvor mange grader er det? #no2-om-t5": "5~10/minus 5",
   "Hvor mange grader er det? #no2-om-t-5": "minus 5~0/5",
   "Hvor mange grader er det? #no2-om-t10": "10~15/minus 10",
   "Hvor mange grader er det? #no2-om-t20": "20~25/minus 20"
  },
  "match|Hva passer det å ha på seg ute? Trekk strek.": {
   "#no2-om-t20": "sommerklær",
   "#no2-om-t-10": "vinterklær",
   "#no2-om-t10": "tynn jakke"
  },
  "fill|Hvor mange grader er det? Skriv.": {
   "#no2-om-t-5": "minus 5",
   "#no2-om-t10": "10",
   "#no2-om-t0": "0",
   "#no2-om-t15": "15",
   "#no2-om-t20": "20",
   "#no2-om-t-10": "minus 10",
   "#no2-om-t5": "5",
   "#no2-om-t25": "25",
   "#no2-om-t-15": "minus 15"
  },
  "sort|Er det plussgrader eller minusgrader? Kryss av.": {
   "Vi bader i sjøen.": "pluss~minus",
   "Blomstene vokser i enga.": "pluss~minus",
   "Vi går på skøyter på dammen.": "minus~pluss",
   "Det er rim på gresset hele dagen.": "minus~pluss",
   "Snøen knirker under skoene.": "minus~pluss",
   "Isen smelter og drypper.": "pluss~minus",
   "Vannpytten er hard og blank.": "minus~pluss",
   "Regnet faller som dråper.": "pluss~minus"
  }
 },
 "G2-136": {
  "sort|Hva sa folk om været? Kryss av.": {
   "Røyken slår ned mot bakken. #no2-om-v-roykned": "regn eller snø~fint vær",
   "Det er en ring rundt månen. #no2-om-v-ring": "regn eller snø~fint vær",
   "Røyken går rett opp. #no2-om-v-royk": "fint vær~regn eller snø",
   "Svalene flyr lavt. #no2-om-v-svale": "regn eller snø~fint vær",
   "Svalene flyr høyt oppe. #no2-om-v-sveve": "fint vær~regn eller snø",
   "Himmelen er rød om kvelden. #no2-om-v-kveld": "fint vær~regn eller snø"
  },
  "ask|Hva er riktig? Kryss av.": {
   "Svalene flyr lavt, og røyken slår ned. Hva sa folk da?": "Det blir regn.~Det blir fint vær./Det blir varmt.",
   "Svalene flyr høyt, men røyken slår ned. Hva gjør du?": "Jeg venter og ser hva som skjer.~Jeg velger det beste tegnet./Jeg sier at begge har rett.",
   "I går var det ring rundt månen. I dag er det sol. Hva betyr det?": "Tegnet stemte ikke denne gangen.~Tegnet stemte helt./Det var nok ikke noen måne på himmelen.",
   "Røyken går rett opp, og kvelden er rød. Hva sa folk da?": "Det blir fint vær.~Det blir regn./Det blir storm.",
   "Folk ville tørke høy i morgen. Hvilket tegn ville de helst se?": "røyk som går rett opp~svaler som flyr helt lavt/ring rundt månen"
  }
 },
 "G2-584": {
  "sort|Er det hardt eller mykt? Kryss av.": {
   "stein #no2-op-ensten": "hardt~mykt",
   "glass #kitchen tools/glass": "hardt~mykt",
   "pute #around the house/pillow": "mykt~hardt",
   "skje #no2-om-skje": "hardt~mykt",
   "svamp #kitchen tools/sponge": "mykt~hardt",
   "hammer #tools/hammer": "hardt~mykt",
   "ull #no2-on-ull": "mykt~hardt"
  },
  "match|Hva er det laget av? Trekk strek.": {
   "#pinne": "tre",
   "#post office/envelope": "papir",
   "#kitchen tools/glass": "glass",
   "#stickad": "ull",
   "#no2-op-hink": "plast",
   "#tools/nail": "metall"
  },
  "ask|Hvilket ord passer? Kryss av.": {
   "Skjeen blinker i lyset. Hvordan er metallet?": "blankt~gjennomsiktig/ru",
   "Fingrene glir lett på isen. Hvordan er den?": "glatt~ru som sandpapir/myk",
   "Du kan brette skjerfet. Hvordan er ulla?": "myk og bøyelig~hard og stiv/gjennomsiktig",
   "Sandpapiret skraper mot hånda. Hvordan er det?": "ru~glatt/vått",
   "Du ser trærne ute, enda vinduet er lukket. Hvordan er glasset?": "gjennomsiktig~mykt/ru",
   "Planken bøyer seg ikke når du går på den. Hvordan er den?": "stiv~myk/bøyelig"
  },
  "ask|Hvilket materiale er jeg? Kryss av.": {
   "Jeg flyter på vannet. Du kan sage og spikke i meg.": "tre~stein/glass",
   "Jeg er myk og varm. Jeg kommer fra sauen.": "ull~metall/plast",
   "Jeg var en gang et stort tre. Du kan rive meg i to.": "papir~glass/metall",
   "Jeg er hard og gjennomsiktig. Jeg knuser hvis du slipper meg.": "glass~papir/tre",
   "Jeg er hard og blank. En magnet kan trekke til seg noen av oss.": "metall~papir/ull"
  }
 },
 "G2-585": {
  "sort|Holder det deg tørr i regnet? Kryss av.": {
   "sydvest #sydvast": "ja~nei",
   "skjerf #accessories/scarf": "nei~ja",
   "joggesko av stoff #gympaskor": "nei~ja",
   "strikket genser #stickad": "nei~ja",
   "regnjakke #regnjacka": "ja~nei",
   "gummistøvler #stovlar": "ja~nei",
   "T-skjorte #clothing/t-shirt": "nei~ja",
   "sokker #strumpor": "nei~ja",
   "paraply #weather/umbrella": "ja~nei",
   "regnbukse #regnbyxor": "ja~nei"
  },
  "ask|Tenk etter. Kryss av.": {
   "Du får regn på ullgenseren. Hva skjer?": "Vannet trekker inn etter hvert.~Vannet preller av hele dagen./Genseren krymper mens du går.",
   "Hva må en regnjakke være?": "tett og bøyelig~stiv og tung/full av små hull",
   "Hvorfor bruker vi ikke papir til paraply?": "Papiret blir vått og ryker.~Papir er for varmt./Papir er for dyrt.",
   "Hva betyr «vanntett»?": "Vannet kommer ikke gjennom.~Stoffet suger opp vann./Stoffet er blått.",
   "2B drypper 10 dråper på hvert stoff. Hvorfor like mange?": "så testen er rettferdig~så glasset blir fullt/fordi 10 er lett å telle til",
   "Bomull: 9 dråper kom gjennom. Ull: 4 dråper. Hva er best i lett regn?": "ull~bomull/det er helt likt",
   "Hvorfor er det ikke små hull i en regnjakke?": "Da ville vannet kommet inn.~Da ville jakka blitt for tung./Da ville jakka blitt for varm.",
   "Rødt lag bruker 5 dråper, blått lag bruker 10. Hva er galt?": "Testen er ikke rettferdig.~Testen tar for lang tid for rødt lag./Vannet er for kaldt.",
   "Et stoff er tett, men stivt som en planke. Passer det til jakke?": "Nei, vi må kunne bøye armene.~Ja, den er tett, og det er nok./Ja, stive klær er gode å leke i.",
   "Glasset under stoffet er tomt etter testen. Hva betyr det?": "Ingen dråper kom gjennom.~Alle dråpene kom gjennom./Noen har drukket vannet."
  }
 },
 "G2-699": {
  "match|Hva brukes det til? Trekk strek.": {
   "sag #tools/handsaw": "dele en planke i to",
   "skrutrekker #tools/screwdriver": "skru fast en skrue",
   "linjal #classroom/ruler": "måle hvor lang planken er",
   "tollekniv #no2-ox2-kniv": "spikke en pinne",
   "hammer #tools/hammer": "slå inn en spiker",
   "tang #tools/pliers": "dra ut en spiker"
  },
  "tf|Er det trygt? Kryss av.": {
   "Du løper med kniven i hånda. #no2-ox2-kniv": "nei~ja",
   "Du gir verktøyet videre med skaftet først. #tools/screwdriver": "ja~nei",
   "Du holder spikrene i munnen. #tools/nail": "nei~ja",
   "Du legger kniven i slira når du går. #no2-ox2-knivslida": "ja~nei",
   "Du kaster hammeren til en venn. #tools/hammer": "nei~ja",
   "Du sager mens du ser på en annen. #tools/handsaw": "nei~ja",
   "Du setter opp langt hår. #langthar": "ja~nei",
   "Du har vernebriller når du sager. #no2-ox2-skyddsglas": "ja~nei"
  },
  "ask|Hvilket verktøy passer? Kryss av.": {
   "Du skal dele en planke i to. Hva trenger du?": "sag~tang/linjal",
   "Du skal måle hvor lang planken er. Hva trenger du?": "linjal~sag/tang",
   "Du skal skru fast en skrue. Hva trenger du?": "skrutrekker~tollekniv/hammer",
   "Du skal spikke en pinne. Hva trenger du?": "tollekniv~hammer/skrutrekker",
   "Du skal dra ut en skjev spiker. Hva trenger du?": "tang~sag/linjal",
   "Du skal slå inn en spiker. Hva trenger du?": "hammer~skrutrekker/tollekniv"
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hvem må være med?": "en voksen~en lillebror/ingen",
   "Hvor er kniven når du går?": "i slira~i hånda/i munnen",
   "Hvilken vei skjærer du?": "bort fra deg selv~mot magen/mot tommelen",
   "Hvor sitter du når du spikker?": "i ro, med god plass rundt~på fanget til en venn/på en huske"
  }
 },
 "G2-746": {
  "sort|Hjul eller skråplan? Kryss av.": {
   "sklie #toys/slide": "skråplan~hjul",
   "rampe #ramp": "skråplan~hjul",
   "lasterampe #no2-om-lasteplan": "skråplan~hjul",
   "sparkesykkel #no2-om-sparkesykkel": "hjul~skråplan",
   "vei i bakke #no2-om-bakke": "skråplan~hjul",
   "rullebrett #toys/skateboard": "hjul~skråplan",
   "vogn #no2-on-vogn": "hjul~skråplan",
   "sykkel #vehicles/bicycle": "hjul~skråplan"
  },
  "ask|Hva er lettest? Kryss av.": {
   "Hvorfor er det rampe ved døra på skolen?": "så alle kommer inn, også de som bruker rullestol~så døra holder seg åpen når det blåser kraftig ute/så regnet renner bort",
   "Du vil løfte en stor stein med en stang. Hva er lurt?": "å bruke en lang stang~å bruke en kort pinne/å sette seg på steinen",
   "Du skal flytte mange bøker. Hva er lettest?": "å kjøre dem på en vogn~å dra dem på golvet/å bære alle",
   "Kista er tung. Hvordan får du den lettest inn i bilen?": "dra den opp en planke~løfte den rett opp med armene/vente til den blir lettere"
  },
  "sort|Hvilken enkel maskin er det? Kryss av.": {
   "saks #classroom/scissors": "vektstang~hjul/skråplan",
   "sykkel #vehicles/bicycle": "hjul~vektstang/skråplan",
   "vogn #no2-on-vogn": "hjul~vektstang/skråplan",
   "lasterampe #no2-om-lasteplan": "skråplan~vektstang/hjul",
   "dumphuske #no2-om-vippe": "vektstang~hjul/skråplan",
   "rullebrett #toys/skateboard": "hjul~vektstang/skråplan",
   "vei i bakke #no2-om-bakke": "skråplan~vektstang/hjul",
   "sparkesykkel #no2-om-sparkesykkel": "hjul~vektstang/skråplan",
   "sklie #toys/slide": "skråplan~vektstang/hjul",
   "nøtteknekker #no2-oy5-cassenoix": "vektstang~hjul/skråplan",
   "kubein #no2-om-kubein": "vektstang~hjul/skråplan",
   "rampe #ramp": "skråplan~vektstang/hjul"
  },
  "ask|Tenk etter. Kryss av.": {
   "Kista er tung. Hvordan får du den lettest inn i bilen?": "dra den opp en planke~løfte den rett opp med armene/vente til den blir lettere",
   "Du skal flytte mange bøker. Hva er lettest?": "å kjøre dem på en vogn~å dra dem på golvet/å bære alle",
   "Du sitter på dumphuska med en voksen. Hvor må den voksne sitte for at det skal vippe?": "nærmere midten~helt ytterst/på bakken",
   "Du vil løfte en stor stein med en stang. Hva er lurt?": "å bruke en lang stang~å bruke en kort pinne/å sette seg på steinen",
   "Hvorfor er det rampe ved døra på skolen?": "så alle kommer inn, også de som bruker rullestol~så døra holder seg åpen når det blåser kraftig ute/så regnet renner bort"
  },
  "gap|Les og skriv ordene.": {
   "En dumphuske er en ___.": "vektstang",
   "Den ___ rundt et punkt.": "vipper",
   "En rampe er et ___.": "skråplan",
   "Et ___ ruller.": "hjul",
   "Da er det lettere å flytte noe ___.": "tungt",
   "En sklie er et ___.": "skråplan",
   "Med en lang ___ kan du løfte en stor stein.": "stang",
   "Det heter en ___.": "vektstang",
   "En vogn har ___.": "hjul",
   "En skrå planke er et ___.": "skråplan",
   "Den gjør løftet ___.": "lettere",
   "Men veien blir ___.": "lengre",
   "En sykkel har to ___.": "hjul",
   "En nøtteknekker er en ___.": "vektstang",
   "Begge gjør arbeidet ___.": "lettere"
  }
 },
 "G2-701": {
  "sort|Kan det brukes som hjul? Kryss av.": {
   "trådsneller #no2-ox3-garnrulle": "ja~nei",
   "runde lokk #no2-om-lokk": "ja~nei",
   "linjal #classroom/ruler": "nei~ja",
   "korker #no2-om-skrukork": "ja~nei",
   "kongle #camping/pinecone": "nei~ja",
   "spiker #tools/nail": "nei~ja",
   "terning #shapes/cube": "nei~ja",
   "store knapper #no2-op-knappar": "ja~nei",
   "konvolutt #post office/envelope": "nei~ja"
  },
  "ask|Tenk etter. Kryss av.": {
   "Hjulene snurrer ikke. Hva kan være galt?": "Akselen sitter fast.~Kartongen er blitt for lett./Golvet er glatt.",
   "Hvorfor starter alle bilene på samme rampe?": "så testen er rettferdig~så alle bilene ruller like langt/så ingen må vente",
   "Bilen svinger hele tida. Hva kan være galt?": "Hjulene står skjevt.~Bilen er malt blå./Rampen er av tre.",
   "Hvorfor forandrer du bare én ting om gangen?": "da vet du hva som hjalp~da blir du fortere ferdig med bilen/da slipper du å teste",
   "Du vil at bilen skal rulle lenger. Hva prøver du?": "en litt brattere rampe~firkantede hjul/mye lim på akselen",
   "Den ene bilen får en dytt på rampen. Hvorfor er det ikke rettferdig?": "Dytten gir ekstra fart.~Dytten gjør bilen tyngre./Da får den andre bilen for god plass.",
   "Bilen svinger alltid mot venstre. Hva ser du på først?": "om hjulene står rett~om bilen er tung/om rampen er bred",
   "Du bytter hjul og gjør rampen brattere samtidig. Bilen ruller lenger. Hva hjalp?": "Det vet vi ikke sikkert.~Det var de nye hjulene./Det var rampen.",
   "Akselen sitter fast i kartongen. Hva gjør du?": "lager hullene litt større~limer den fast/bytter farge på hjulene",
   "Bilen rullet 60 cm, så 85 cm og til slutt 70 cm. Hvilken test var best?": "den andre~den første/den tredje"
  }
 },
 "G2-700": {
  "ask|Se på tårnet. Kryss av.": {
   "Hvor er dette tårnet bredest? #no2-om-t-bred": "nederst~øverst",
   "Står dette tårnet støtt? #no2-om-t-smal": "nei~ja",
   "Hvor er dette tårnet bredest? #no2-om-t-smal": "øverst~nederst",
   "Står dette tårnet støtt? #no2-om-t-bred": "ja~nei"
  },
  "sort|Hjelper det tårnet å stå, eller gjør det tårnet ustødig? Kryss av.": {
   "Tårnet er bredt nederst.": "stødig~ustødig",
   "Bygget har trekanter.": "stødig~ustødig",
   "Tårnet står på ei pute.": "ustødig~stødig",
   "Klossene ligger rett oppå hverandre.": "stødig~ustødig",
   "Klossene ligger helt på kanten.": "ustødig~stødig",
   "Golvet er flatt.": "stødig~ustødig",
   "Det tyngste er nede.": "stødig~ustødig",
   "Tårnet er smalt nederst og bredt øverst.": "ustødig~stødig",
   "Den tyngste klossen er på toppen.": "ustødig~stødig",
   "Noen dytter borti bordet.": "ustødig~stødig"
  },
  "sort|Stødig eller ustødig? Kryss av.": {
   "Bygget har trekanter.": "stødig~ustødig",
   "Golvet er flatt.": "stødig~ustødig",
   "Klossene ligger helt på kanten.": "ustødig~stødig",
   "Tårnet er smalt nederst og bredt øverst.": "ustødig~stødig",
   "Klossene ligger rett oppå hverandre.": "stødig~ustødig",
   "Det tyngste er nede.": "stødig~ustødig",
   "Den tyngste klossen er på toppen.": "ustødig~stødig",
   "Tårnet er bredt nederst.": "stødig~ustødig",
   "Noen dytter borti bordet.": "ustødig~stødig",
   "Tårnet står på ei pute.": "ustødig~stødig"
  },
  "ask|Tenk etter. Kryss av.": {
   "Hvilken form gjør et bygg stivt?": "trekanten~bølgen/prikken",
   "Tårnet heller mot vinduet. Hva gjør du?": "retter på det nederste laget~legger en tung kloss på toppen/åpner vinduet",
   "Et flatt ark kan ikke stå. Hva kan du gjøre?": "rulle det til et rør~gjøre det vått/klippe det i to",
   "Hvor legger du den største klossen?": "nederst~øverst/på siden",
   "Hvorfor er Eiffeltårnet bredt nederst?": "så det står støtt~så det blir mørkt/så det ser lite ut"
  }
 },
 "G2-586": {
  "match|Hvilken del hører til? Trekk strek.": {
   "lekebil #toys/car": "hjulet",
   "kulepenn #no2-oy5-stylo": "fjæra",
   "skjorte #clothing/shirt": "knappen",
   "lommelykt #ficklampa": "pæra",
   "flaske #skruvflaska": "korken"
  },
  "tf|Kan det tas fra hverandre og settes sammen igjen? Kryss av.": {
   "en spiker #tools/nail": "nei~ja",
   "en kulepenn #no2-oy5-stylo": "ja~nei",
   "en eske som er brettet #no2-om-pappeske": "ja~nei",
   "et hus av klosser #toys/lego": "ja~nei",
   "en lekebil som er skrudd sammen #toys/car": "ja~nei",
   "en skje #no2-om-skje": "nei~ja",
   "en linjal #classroom/ruler": "nei~ja",
   "en stein #no2-op-ensten": "nei~ja"
  },
  "match|Hvilken jobb har delen? Trekk strek.": {
   "knappen i skjorta #knapp": "holder tøyet lukket",
   "lokket på glasset #no2-om-lokk": "holder maten inne",
   "fjæra i pennen #no2-oy5-styloressort": "skyver spissen ut og inn",
   "hengslene på døra #gangjarn": "gjør at den kan åpnes og lukkes",
   "hjulet på bilen #no2-om-hjul": "ruller på golvet"
  },
  "ask|Tenk etter. Kryss av.": {
   "Lekebilen er ødelagt. Hva kan du gjøre med hjulene?": "bruke dem på noe nytt~kaste dem i skogen/gjemme dem i matavfallet",
   "Skruen sitter hardt i lekebilen. Hva gjør du?": "bruker en skrutrekker~slår på bilen med en stein/drar med fingrene",
   "En ødelagt radio har ledning. Hvor skal den?": "til elektrisk avfall~i papiret/i matavfallet",
   "Du legger delene i rekkefølge. Hvorfor?": "da kan jeg sette tingen sammen igjen~da går det fortere å kaste delene etterpå/da blir delene større",
   "Du er ferdig med å skru. Hvor skal de små skruene?": "i en boks med lokk~på golvet/i lomma",
   "Det var sju skruer, men du satte bare inn fem. Hva kan skje?": "Tingen blir løs.~Tingen blir sterkere enn før./Tingen blir rund.",
   "Du har satt sammen pennen, men fjæra ligger igjen på bordet. Hva gjør du?": "Jeg åpner den og begynner på nytt.~Jeg trykker bare litt hardere på knappen./Jeg kaster fjæra.",
   "Hvorfor tegner du delene mens du tar dem ut?": "Tegningen viser hvor de skal.~Da blir delene lettere å selge etterpå./Da slipper jeg å skru.",
   "Den gamle TV-en er slått av. Hvorfor åpner vi den ikke?": "Den kan gi støt likevel.~Delene er for store til å bruke./Den er for tung.",
   "To like lekebiler er ødelagt på hver sin måte. Hva er lurt?": "å lage én hel bil av delene~å kaste begge med en gang/å gjemme dem"
  }
 },
 "G2-694": {
  "tf|Sparer det strøm eller vann? Kryss av.": {
   "Du skrur av vannet mens du pusser tennene. #wasserhahn-zudrehen": "ja~nei",
   "Du har vinduet åpent når ovnen er på. #no2-om-vinduapent": "nei~ja",
   "Du dusjer kort. #dusche": "ja~nei",
   "Du lar TV-en stå på uten å se på. #platt-tv": "nei~ja",
   "Du lar kjøleskapet stå åpent. #no2-om-kjolapent": "nei~ja",
   "Du slår av lyset når du går. #no2-oy1-eteint": "ja~nei",
   "Du lar springen dryppe. #kran": "nei~ja",
   "Du fyller vaskemaskinen før den går. #waschmaschine-voll": "ja~nei"
  },
  "sort|Trenger tingen strøm? Kryss av.": {
   "brødrister #around the house/toaster": "ja~nei",
   "stol #around the house/chair": "nei~ja",
   "sykkel uten motor #vehicles/bicycle": "nei~ja",
   "bok #classroom/book": "nei~ja",
   "kost #around the house/broom": "nei~ja",
   "lampe #around the house/lamp": "ja~nei",
   "kjøleskap #kyl": "ja~nei",
   "TV #platt-tv": "ja~nei"
  },
  "ask|Hva er riktig? Kryss av.": {
   "Hva bruker mye strøm i dusjen?": "å varme opp vannet~å få ut vannet/å tørke golvet",
   "Hvorfor ligger kraftverket lavere enn innsjøen?": "så vannet får stor fart nedover~så arbeiderne får kort vei/så vannet ikke fryser",
   "Hva lager mest strøm i Norge?": "vannkraft~vindmøller/solceller",
   "Du går ut av rommet sist. Hva gjør du?": "slår av lyset~skrur opp ovnen/åpner kjøleskapet",
   "Det er kaldt hjemme. Hva kan du gjøre uten å bruke strøm?": "ta på en genser~sette på alle lampene/åpne vinduet",
   "To halvfulle vaskemaskiner eller én full: Hva sparer mest?": "én full~to halvfulle/det er helt likt",
   "Per dusjer i 10 minutter, Lea i 5 minutter. Hva er riktig?": "Lea bruker minst vann.~Per bruker minst vann./De bruker akkurat like mye vann.",
   "Det regner lite et helt år. Hva skjer med strømmen fra vannkraft?": "Det blir mindre av den.~Det blir mye mer av den./Den blir kald.",
   "Hvorfor sparer du strøm når du dusjer kort?": "Mindre vann må varmes opp.~Lyset på badet slokner./Såpa varer lenger.",
   "Vannet i røret stopper. Hva skjer i kraftverket?": "Turbinen slutter å snurre.~Turbinen snurrer fort./Det blir laget mer strøm."
  },
  "letters|Regn ut.": {
   "En dusj bruker 10 liter vann i minuttet. Hvor mange liter bruker den på 5 minutter?": "50 liter",
   "En dusj bruker 10 liter vann i minuttet. Hvor mange liter bruker den på 6 minutter?": "60 liter",
   "En dusj bruker 10 liter vann i minuttet. Hvor mange liter bruker den på 4 minutter?": "40 liter",
   "En dusj bruker 10 liter vann i minuttet. Hvor mange liter bruker den på 8 minutter?": "80 liter",
   "En dusj bruker 10 liter vann i minuttet. Hvor mange liter bruker den på 3 minutter?": "30 liter"
  }
 },
 "G2-903": {
  "ask|Se på karsen. Kryss av.": {
   "Hva fikk denne karsen? #no2-om-karseY": "vann, men ikke lys~lys og vann",
   "Hva fikk denne karsen? #no2-om-karseB": "lys, men ikke vann~vann, men ikke lys",
   "Hva fikk denne karsen? #no2-om-karseG": "lys og vann~bare vann"
  },
  "match|Hva fikk karsen i skåla? Trekk strek.": {
   "gul og lang #no2-om-karseY": "vann, men ikke lys",
   "brun og tørr #no2-om-karseB": "lys, men ikke vann",
   "grønn og kort #no2-om-karseG": "lys og vann"
  },
  "ask|Tenk etter. Kryss av.": {
   "Hvorfor kan frøet spire uten jord?": "Det er mat i frøet til de første dagene.~Bomullen blir til jord./Frøet trenger ikke mat.",
   "Alle skålene får like mange frø. Hvorfor?": "så forsøket er rettferdig~så det blir nok karse/så skåla blir full",
   "Hva gjør plantene grønne?": "lyset~mørket/bomullen",
   "Du vil vite om karsen trenger lys. Hva skal være forskjellig?": "bare lyset~lyset, vannet og frøene/ingenting",
   "Skål 1 får lys og vann. Skål 2 får bare vann. Hva undersøker vi?": "om karsen trenger lys~om karsen trenger vann/om karsen smaker godt",
   "Den gule karsen får stå i vinduet i noen dager. Hva tror du skjer?": "Den blir grønnere.~Den blir enda gulere./Den blir til frø igjen.",
   "Karsen i skapet er 8 cm og gul, den i vinduet 5 cm og grønn. Hvem har det best?": "den i vinduet, for den er grønn~den i skapet/begge har det like bra",
   "Frøene spirte i det mørke skapet. Hva viser det?": "Frø kan spire uten lys.~Karse trenger aldri lys./Karse vokser best i mørket.",
   "Skål 2 fikk verken lys eller vann. Karsen døde. Hvorfor vet vi ikke grunnen?": "Vi forandret to ting.~Vi så på karsen for sjelden./Frøene var for små."
  }
 },
 "G2-600": {
  "sort|Hvem hjelper frøet å reise? Kryss av.": {
   "lindefrø #lindenfrucht": "vinden~dyr",
   "bjørkefrø #no2-om-bjorkefro": "vinden~dyr",
   "borre #no2-om-borre": "dyr~vinden",
   "løvetannfrø #pusteblume": "vinden~dyr",
   "lønnefrø #ahornfrucht": "vinden~dyr",
   "rognebær #ronnbar": "dyr~vinden",
   "blåbær #blabarsris": "dyr~vinden",
   "eikenøtt #no2-oy1-gland": "dyr~vinden"
  },
  "tf|Sant eller usant? Kryss av.": {
   "En plante kan flytte røttene til et nytt sted.": "usant~sant",
   "Fugler hjelper frø å reise.": "sant~usant",
   "Vinden kan flytte frø.": "sant~usant",
   "Alle frø kommer fra en plante.": "sant~usant",
   "Noen frø har vinger.": "sant~usant",
   "Et frø dør hvis det ligger i jorda om vinteren.": "usant~sant",
   "Frø vokser best i pelsen på et dyr.": "usant~sant",
   "Alle frø er like store.": "usant~sant"
  },
  "match|Hvordan reiser frøet? Trekk strek.": {
   "løvetannfrø #pusteblume": "svever med en liten fallskjerm",
   "kokosnøtt #fruits/coconut": "flyter på havet",
   "borre #no2-om-borre": "henger seg fast i pelsen",
   "lønnefrø #ahornfrucht": "snurrer ned med vinger",
   "rognebær #ronnbar": "blir spist av en fugl",
   "eikenøtt #no2-oy1-gland": "blir gjemt i jorda av en fugl eller et ekorn"
  },
  "ask|Tenk etter. Kryss av.": {
   "Hvorfor er det bra at frøene reiser langt?": "Den nye planten får egen plass og lys.~Frøene blir tørre av å ligge./Dyrene får lettere tak i dem.",
   "Ekornet glemmer et frø i jorda. Hva kan skje?": "Det vokser opp et tre.~Frøet blir hardt som en stein./Ekornet blir sykt.",
   "Hva hjelper et frø å fly?": "vinger eller lette hår~et tykt og veldig hardt skall/røtter",
   "Hvorfor har mange bær sterke farger?": "Da ser fuglene dem lett.~Da blir bærene lettere å flytte på./Da blir bærene varme."
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hva samler nøtteskrika?": "eikenøtter~rognebær/borrer",
   "Hvor gjemmer den nøttene?": "i jorda~i reiret/i elva",
   "Hva kan skje med en glemt nøtt?": "Den blir til en ny eik.~Den blir til en fugl./Den blir til en bjørk.",
   "Når samler fuglen nøttene?": "om høsten~om våren/midt på sommeren",
   "Når spirer en glemt nøtt?": "om våren~på julekvelden/samme dag"
  }
 },
 "G2-601": {
  "sort|Kan dyret flytte pollen fra blomst til blomst? Kryss av.": {
   "blomsterflue #no2-om-blomsterflue": "ja~nei",
   "humle #humla-ovan": "ja~nei",
   "meitemark #daggmask": "nei~ja",
   "snegle #snigel": "nei~ja",
   "edderkopp #forest creatures/spider": "nei~ja",
   "abbor #abborre": "nei~ja",
   "sommerfugl #insects and bugs/butterfly": "ja~nei",
   "bie #insects and bugs/bee": "ja~nei"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Humla drikker nektar i blomsten.": "sant~usant",
   "Humla spiser bladene på treet.": "usant~sant",
   "Pollen er et fint, gult støv.": "sant~usant",
   "Et eple kan vokse uten at det var en blomst først.": "usant~sant",
   "Blomster lokker med farge og lukt.": "sant~usant",
   "Humler trenger blomster hele sommeren.": "sant~usant",
   "Humla bærer eplene hjem.": "usant~sant",
   "Pollen er små dyr.": "usant~sant"
  },
  "gap|Les og skriv ordene.": {
   "Humla ___ på en blomst.": "lander",
   "Den drikker ___.": "nektar",
   "Gult ___ fester seg i pelsen.": "pollen",
   "Pollen er et gult ___.": "støv",
   "Humla ___ det til en ny blomst.": "flytter",
   "Da kan det bli ___.": "frukt",
   "Blomsten lokker med ___ og lukt.": "farge",
   "Humla kommer for å ___.": "drikke",
   "Den får ___ på seg.": "pollen",
   "Når humla ___ videre, blir pollenet med.": "flyr",
   "Den nye blomsten kan lage ___.": "frø",
   "Slik får vi ___.": "epler",
   "De ___ pollen.": "flytter",
   "Uten dem får vi færre ___.": "bær",
   "Derfor sår vi ___.": "blomster"
  },
  "ask|Tenk etter. Kryss av.": {
   "Hva kan vi gjøre for humla?": "så blomster~klippe alt gresset helt kort/fange den i et glass",
   "Det er få humler ett år. Hva blir det mindre av?": "epler og bær~stein og sand/snø og is",
   "Hva får humla i blomsten?": "nektar~brød/kjøtt",
   "Hva får blomsten av humla?": "pollen fra en annen blomst~vann fra bekken/ny farge"
  }
 },
 "G2-743": {
  "sort|Tell beina. Er det et insekt? Kryss av.": {
   "skrukketroll #no2-oy1-cloporteA": "nei~ja",
   "gresshoppe #forest creatures/grasshopper": "ja~nei",
   "snegle #snigel": "nei~ja",
   "maur #insects and bugs/ant": "ja~nei",
   "marihøne #nyckelpiga-ovan": "ja~nei",
   "bie #honungsbi": "ja~nei",
   "edderkopp #spindel-ovan": "nei~ja",
   "meitemark #daggmask": "nei~ja"
  },
  "ask|Tenk etter. Kryss av.": {
   "Hva bruker vi lupa til?": "å se små ting større~å fange dyr/å høre bedre",
   "Hvor mange bein har en edderkopp?": "8~6/4",
   "Hvorfor slipper vi dyrene ut igjen?": "De trenger maten og plassen sin ute.~De er for tunge å bære./De tåler ikke lys.",
   "Et dyr lever i jorda og har ingen bein. Hva er det?": "en meitemark~en maur/en gresshoppe",
   "Hva er likt hos meitemarken og sneglen?": "Ingen av dem har bein.~Begge har hus på ryggen./Begge har seks bein og vinger.",
   "Et dyr har seks bein, men ingen vinger. Kan det være et insekt?": "Ja, det er beina vi teller.~Nei, alle insekter kan fly./Nei, da er det en edderkopp.",
   "Hva er likt hos mauren og gresshoppa?": "Begge har seks bein.~Begge hopper veldig langt./Begge bor i en tue.",
   "Hvorfor teller vi bein og ikke prikker?": "Alle insekter har like mange bein.~Alle insekter har prikker./Prikker er for små til å se.",
   "Et dyr har åtte bein og spinner nett. Hvorfor er det ikke et insekt?": "Det har for mange bein.~Det har for få bein./Det er for lite til å være et insekt."
  },
  "match|Hvem er det? Trekk strek.": {
   "snegle #snigel": "kryper sakte og lager slim",
   "edderkopp #spindel-ovan": "spinner et nett og fanger fluer",
   "maur #insects and bugs/ant": "bor mange sammen i en tue",
   "marihøne #nyckelpiga-ovan": "er rød med prikker og spiser bladlus",
   "gresshoppe #forest creatures/grasshopper": "hopper langt med sterke bakbein"
  }
 },
 "G2-696": {
  "sort|Er blomsten gul, eller har den en annen farge? Kryss av.": {
   "blåklokke #pflanze-wiesenglockenblume": "annen~gul",
   "rødkløver #pflanze-rotklee": "annen~gul",
   "løvetann #pflanze-loewenzahn": "gul~annen",
   "engsoleie #pflanze-hahnenfuss": "gul~annen",
   "ryllik #pflanze-schafgarbe": "annen~gul"
  },
  "ask|Hvilken plante er det? Les og kryss av.": {
   "Blomsten er en rosa ball. Hvert blad har tre små deler.": "rødkløver~ryllik/løvetann",
   "Blomsten er blank og gul og har fem kronblader.": "engsoleie~løvetann/prestekrage",
   "Fargen er som himmelen. Blomsten henger ned på en tynn stilk.": "blåklokke~engsoleie/ryllik",
   "Den er gul i midten og har hvite kronblader rundt.": "prestekrage~rødkløver/engsoleie",
   "Mange bitte små, hvite blomster sitter tett sammen.": "ryllik~prestekrage/blåklokke",
   "Blomsten er gul. Etterpå blir den til en ball av fnugg.": "løvetann~blåklokke/rødkløver"
  },
  "fill|Hvilken plante er det? Skriv.": {
   "Jeg henger ned på en tynn stilk. Jeg er åpen nederst.": "blåklokke",
   "Jeg er blank og gul, men giftig. Kua lar meg stå.": "engsoleie",
   "Barna blåser på meg når jeg er hvit. Da flyr frøene.": "løvetann",
   "Bladene mine ligner fjær. Øverst har jeg mange små blomster.": "ryllik",
   "Jeg har en gul prikk i midten og mange hvite kronblader.": "prestekrage",
   "Humla besøker den rosa ballen min. Bladene sitter tre og tre.": "rødkløver"
  }
 },
 "G2-137": {
  "match|Hva heter det? Trekk strek.": {
   "#no2-om-rur": "rur",
   "#blastang": "blæretang",
   "#strandkrabba": "strandkrabbe",
   "#no2-om-strandsnegl": "strandsnegl",
   "#blamussla": "blåskjell",
   "#sjostjarna": "sjøstjerne"
  },
  "tf|Sant eller usant? Kryss av.": {
   "Tang er en fisk.": "usant~sant",
   "Strandsneglen har pels.": "usant~sant",
   "Krabben har det bra i en sekk.": "usant~sant",
   "Sjøstjernen har fem armer.": "sant~usant",
   "Blåskjell har to skall.": "sant~usant",
   "Rur kan løpe fort.": "usant~sant",
   "Dyrene i fjæra trenger sjøvann.": "sant~usant",
   "Krabben har klør.": "sant~usant",
   "Blåskjell har bein.": "usant~sant",
   "Tang vokser i sjøen.": "sant~usant"
  },
  "fill|Hva heter det? Skriv.": {
   "#no2-om-strandsnegl": "strandsnegl",
   "#sjostjarna": "sjøstjerne",
   "#blastang": "blæretang",
   "#strandkrabba": "strandkrabbe",
   "#blamussla": "blåskjell",
   "#no2-om-rur": "rur"
  },
  "ask|Hva er riktig? Kryss av.": {
   "Vannet går bort. Hva gjør ruren?": "Den lukker seg og venter.~Den svømmer etter vannet./Den klatrer opp på land.",
   "Hva spiser sjøstjernen?": "blåskjell~gress/måker",
   "Vannet går bort. Hva gjør strandkrabben?": "Den gjemmer seg under tangen.~Den klatrer opp i et tre./Den lukker to skall.",
   "Hva skal du gjøre med en stein du har løftet?": "legge den forsiktig tilbake~kaste den i sjøen/la den ligge opp ned",
   "Vannet går bort. Hva gjør blåskjellet?": "Det lukker skallet.~Det løper etter vannet./Det graver et hull med bein.",
   "Vannet går bort. Hvorfor lukker mange dyr i fjæra seg?": "så de ikke tørker ut~så de blir varme i sola/så ingen kan høre dem",
   "Ruren sitter fast på steinen. Hvordan får den mat?": "Den fanger mat i sjøvannet.~Krabben kommer med mat til den./Den går på jakt om natta.",
   "Du løfter en stein. Hvorfor legger du den tilbake slik den lå?": "Dyrene trenger skyggen under den.~Steinen blir ødelagt av å ligge opp ned./Vannet trenger den.",
   "Sola skinner, men det er vått under tangen. Hvem er det bra for?": "små dyr som gjemmer seg der~måkene som flyr høyt over/steinene som ligger i sola",
   "Nå er det fjære sjø. Hva skjer med vannet om noen timer?": "Det stiger igjen.~Det er like langt ute./Det blir borte for alltid."
  },
  "fill|Hvem er jeg? Skriv.": {
   "Jeg har to skall og sitter fast i tynne tråder.": "blåskjell",
   "Jeg er brun og ikke et dyr. Jeg flyter fordi jeg har luft i meg.": "blæretang",
   "Jeg er hvit og hard og sitter fast på steinen.": "rur",
   "Jeg har hus på ryggen og kryper sakte.": "strandsnegl",
   "Jeg har fem armer og mange små føtter under.": "sjøstjerne",
   "Jeg har klør og går sidelengs.": "strandkrabbe"
  }
 },
 "G2-614": {
  "tf|Er det en god regel for klassen? Kryss av.": {
   "Vi lar alle være med.": "ja~nei",
   "Vi rydder etter oss.": "ja~nei",
   "De sterkeste får alltid ballen.": "nei~ja",
   "Vi sier unnskyld når vi har såret noen.": "ja~nei",
   "To av barna bestemmer for de andre.": "nei~ja",
   "Vi hører på den som snakker.": "ja~nei",
   "Vi rekker opp hånden.": "ja~nei",
   "Vi ler når noen svarer feil.": "nei~ja",
   "Den som roper høyest, får rett.": "nei~ja",
   "Vi tar tingene til hverandre.": "nei~ja"
  },
  "sort|Er det en mening, eller kan vi sjekke det? Kryss av.": {
   "Klassen har 22 elever.": "kan sjekkes~mening",
   "Jeg vil ha lengre friminutt.": "mening~kan sjekkes",
   "Skolen starter klokka åtte.": "kan sjekkes~mening",
   "Det er fem vinduer i rommet.": "kan sjekkes~mening",
   "Jeg liker matte best.": "mening~kan sjekkes",
   "I dag er det tirsdag.": "kan sjekkes~mening",
   "Jeg synes vi skal leke ute.": "mening~kan sjekkes",
   "Jeg synes klasserommet er for varmt.": "mening~kan sjekkes"
  },
  "tf|Hører regelen hjemme i klasseavtalen? Kryss av.": {
   "Vi rydder etter oss.": "ja~nei",
   "Vi tar tingene til hverandre.": "nei~ja",
   "Vi rekker opp hånden.": "ja~nei",
   "To av barna bestemmer for de andre.": "nei~ja",
   "De sterkeste får alltid ballen.": "nei~ja",
   "Vi lar alle være med.": "ja~nei",
   "Vi hører på den som snakker.": "ja~nei",
   "Den som roper høyest, får rett.": "nei~ja",
   "Vi sier unnskyld når vi har såret noen.": "ja~nei",
   "Vi ler når noen svarer feil.": "nei~ja"
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hva vil Emil?": "spille fotball~tegne inne/gå hjem",
   "Hvordan løser de det?": "De bytter på.~De krangler hele dagen./Læreren bestemmer alt.",
   "Når skal de spille fotball?": "i dag~i morgen/neste uke",
   "Hva vil Sofie?": "bygge ei hytte i skogen~spille fotball/sove",
   "Når går de i skogen?": "i morgen~neste år/i dag",
   "Hva er 2A uenige om?": "hvor de skal leke~hva de skal spise/hvem som er læreren"
  }
 },
 "G2-747": {
  "tf|Er det rettferdig? Kryss av.": {
   "De minste får ikke stemme.": "nei~ja",
   "Vi teller stemmene sammen.": "ja~nei",
   "Hver elev har én stemme.": "ja~nei",
   "Læreren gjemmer noen lapper.": "nei~ja",
   "Vennene til Ola får to stemmer.": "nei~ja",
   "Noen truer deg til å stemme likt.": "nei~ja",
   "Alle får stemme.": "ja~nei",
   "Du kan stemme hemmelig.": "ja~nei"
  },
  "tf|Er avstemningen rettferdig? Kryss av.": {
   "Du kan stemme hemmelig.": "ja~nei",
   "Vennene til Ola får to stemmer.": "nei~ja",
   "Læreren gjemmer noen lapper.": "nei~ja",
   "Noen truer deg til å stemme likt.": "nei~ja",
   "Hver elev har én stemme.": "ja~nei",
   "Alle får stemme.": "ja~nei",
   "De minste får ikke stemme.": "nei~ja",
   "Vi teller stemmene sammen.": "ja~nei"
  },
  "ask|Hva er riktig å gjøre? Kryss av.": {
   "Klassen valgte skogen. Leo ville til stranda. Hva er lurt?": "Klassen drar til stranda en annen gang.~Leo må være hjemme./Klassen drar ikke på tur.",
   "De fleste vil at Sara aldri skal få være med. Kan de bestemme det?": "Nei, alle har rett til å være med.~Ja, de er flest./Ja, hvis de spør først.",
   "Din mening tapte. Hva gjør du?": "Jeg er med på det vi valgte.~Jeg stemmer en gang til i smug./Jeg blir sur og sitter alene i en krok hele dagen."
  },
  "ask|Tenk etter. Kryss av.": {
   "20 barn: 9 vil bade, 6 vil sykle, 5 vil spille ball. Vil mer enn halvparten bade?": "nei~ja/det går ikke an å vite",
   "Hvorfor er det bra å stemme hemmelig?": "Da tør alle å stemme som de vil.~Da går det fortere å telle lappene etterpå./Da vinner alltid de snille.",
   "Mia stemte to ganger. Hva gjør dere?": "stemmer på nytt~later som dere ikke så det/lar alle stemme så mange ganger de vil",
   "Hvorfor skal vi høre på dem som ikke fikk flest stemmer?": "De kan ha gode tanker.~De skal bestemme neste gang./Da blir de lettere å lure.",
   "Det ble likt: 8 stemte på sang og 8 på dans. Hva er lurt?": "å stemme en gang til~at den høyeste i klassen bestemmer/å gi opp alt sammen"
  }
 },
 "G2-138": {
  "match|Hvilken rettighet er det? Trekk strek.": {
   "#no2-sm-legebesok": "å få hjelp når du er syk",
   "#recht-bildung": "å gå på skole",
   "#recht-spiel": "å leke",
   "#no2-sm-mening": "å si hva du mener"
  },
  "tf|Kan de hjelpe når noe er galt? Kryss av.": {
   "helsesykepleieren #skolskoterska": "ja~nei",
   "en figur på TV #platt-tv": "nei~ja",
   "en voksen du stoler på #no2-sf-mormor": "ja~nei",
   "læreren din #occupations/teacher": "ja~nei",
   "Alarmtelefonen, 116 111 #no2-om-tlf116": "ja~nei",
   "puta di #around the house/pillow": "nei~ja",
   "dukka di #toys/doll": "nei~ja",
   "et ekorn #forest creatures/squirrel": "nei~ja"
  },
  "ask|Hvilken rettighet handler det om? Kryss av.": {
   "Foreldrene til Sara skal flytte fra hverandre. Ingen vil høre hva hun tenker.": "å si hva du mener~å gå på skole/å leke",
   "Ida er åtte år. Hun kan ikke lese, for ingen lar henne lære det.": "å gå på skole~å ha et privatliv/å få hjelp når du er syk",
   "Ballen til Sam ligger urørt. Han har plikter fra morgen til kveld.": "å leke~å ha et privatliv/å få hjelp når du er syk",
   "Jakob har svært vondt, men ingen tar ham med til legen.": "å få hjelp når du er syk~å si hva du mener/å ha et privatliv",
   "Noen leser meldingene til Nora uten å spørre.": "å ha et privatliv~å leke/å få hjelp når du er syk",
   "En voksen slår Adam når han søler.": "å være trygg~å gå på skole/å si hva du mener"
  },
  "ask|Hva er riktig? Kryss av.": {
   "Du sier fra til en voksen, men ingenting skjer. Hva gjør du?": "Jeg går til en annen voksen.~Jeg venter til jeg er stor med å si det igjen./Jeg gir opp.",
   "Hvem har skylda når en voksen slår et barn?": "den voksne~barnet som sølte/naboen som hørte det",
   "Hva koster det å ringe 116 111?": "ingenting~100 kroner/alle ukepengene dine",
   "En venn forteller at han blir slått hjemme. Hva gjør du?": "Jeg hjelper ham med å si fra.~Jeg lover å aldri fortelle det til noen./Jeg later som ingenting.",
   "Når er Alarmtelefonen 116 111 åpen?": "hele døgnet~bare når skolen er åpen/bare om natta"
  }
 },
 "G2-615": {
  "tf|Er det lov? Kryss av.": {
   "Noen går inn i et hus og tar ting. #no2-sn-innbrudd": "nei~ja",
   "Hunden går i bånd i mai. #no2-sm-hundbaand": "ja~nei",
   "Du sitter med bilbelte. #no2-sm-bilbelte": "ja~nei",
   "En bil kjører 80 forbi skolen. #no2-sm-fortbil": "nei~ja",
   "Dere går over når mannen er grønn. #no2-sy6-tv-passagevert": "ja~nei",
   "Noen maler på benken i parken. #no2-sn-tagging": "nei~ja",
   "Du betaler for varene i butikken. #occupations/cashier": "ja~nei"
  },
  "match|Hvorfor har vi loven? Trekk strek.": {
   "Hunder skal være i bånd om våren.": "Da får de små dyrene i naturen være i fred.",
   "Alle barn skal få gå på skole.": "Da lærer alle å lese og regne.",
   "Alle skal bruke bilbelte.": "Da slår vi oss mindre i en ulykke.",
   "Det er ikke lov å stjele.": "Da er tingene våre trygge.",
   "Bilene må kjøre sakte ved skolen.": "Da kan barna gå trygt over veien."
  },
  "sort|Er det en lov i Norge eller en regel i klassen? Kryss av.": {
   "Den som er ordenselev, tørker av tavla.": "regel i klassen~lov",
   "Hunder skal være i bånd i mai.": "lov~regel i klassen",
   "Alle barn skal få gå på skole.": "lov~regel i klassen",
   "Vi rekker opp hånda i samlingen.": "regel i klassen~lov",
   "Bøkene skal tilbake i bokhylla.": "regel i klassen~lov",
   "Alle i bilen skal bruke bilbelte.": "lov~regel i klassen",
   "Ingen får ta ting fra butikken uten å betale.": "lov~regel i klassen",
   "Skoene står på hylla.": "regel i klassen~lov"
  },
  "ask|Hva vet du om lover? Kryss av.": {
   "Du finner en lommebok med navn i. Hva gjør du?": "gir den til politiet~kjøper is for pengene og leverer resten/kaster den",
   "Hvem bestemmer lovene i Norge?": "Stortinget~kongen helt alene/klassen",
   "Noen er uenige i en lov. Hva kan de gjøre?": "si det de mener, og stemme ved valg~bryte loven når ingen ser det/flytte til en annen by",
   "Hvem gjelder loven for?": "alle som er i landet~bare voksne menn/bare dem i byen",
   "Hvem passer på at folk følger lovene?": "politiet~bakeren/alle som er over 18 år"
  },
  "sort|Lov i Norge eller regel i klassen? Kryss av.": {
   "Alle barn skal få gå på skole.": "lov~regel i klassen",
   "Hunder skal være i bånd i mai.": "lov~regel i klassen",
   "Bøkene skal tilbake i bokhylla.": "regel i klassen~lov",
   "Skoene står på hylla.": "regel i klassen~lov",
   "Vi rekker opp hånda i samlingen.": "regel i klassen~lov",
   "Ingen får ta ting fra butikken uten å betale.": "lov~regel i klassen",
   "Alle i bilen skal bruke bilbelte.": "lov~regel i klassen",
   "Den som er ordenselev, tørker av tavla.": "regel i klassen~lov"
  }
 },
 "G2-757": {
  "match|Hvem gjør hva? Trekk strek.": {
   "Maria #occupations/cashier": "tar imot penger",
   "Ingrid #no2-op-krita": "lager plakater",
   "speiderne #around the house/broom": "rydder etterpå",
   "Kari og Ali #no2-sm-vaffel": "steker vafler",
   "korpset #music/trumpet": "spiller",
   "Leif #vehicles/van": "henter møbler"
  },
  "ask|Les planen. Kryss av.": {
   "Hvor mange timer varer salget?": "4~2/11",
   "Når begynner salget?": "klokka 11~klokka 9/klokka 15",
   "Hva skjer klokka 15?": "De rydder.~De henger opp plakater./Korpset spiller.",
   "Hva skjer klokka 10?": "Korpset spiller.~Salget slutter./De setter fram bordene.",
   "Hva gjør de først på lørdag?": "setter fram bordene~rydder sammen/selger ting"
  },
  "ask|Tenk etter. Kryss av.": {
   "Ingen lager plakat. Hva kan skje?": "Få vet om markedet.~Korpset spiller feil./Vaflene blir brent.",
   "Hva skal korpset bruke pengene til?": "instrumenter og turer~nye møbler til Leif/politibiler",
   "Hvorfor er loppemarked bra for miljøet?": "Tingene blir brukt på nytt.~Vi kjøper kaffe og vafler./Tingene blir kjørt langt.",
   "Hva betyr «frivillig arbeid»?": "arbeid du gjør uten lønn~arbeid bare for barn/arbeid om natta"
  }
 },
 "G2-810": {
  "tf|Gjør en god venn dette? Kryss av.": {
   "ler når du gråter #skrattar": "nei~ja",
   "dytter deg i køen #knuffar": "nei~ja",
   "deler med deg #delar": "ja~nei",
   "stenger deg ute fra leken #stangerute": "nei~ja",
   "spør om du vil være med #bjuder": "ja~nei",
   "slår når dere er uenige #slar": "nei~ja",
   "hjelper deg når du faller #hjalpupp": "ja~nei",
   "trøster deg når du er lei deg #trostar": "ja~nei"
  },
  "ask|Hva hjelper dere å være venner? Kryss av.": {
   "Vennen din trenger litt tid etter krangelen. Hva gjør du?": "Jeg venter og spør igjen senere.~Jeg spør hvert minutt til hun svarer ja./Jeg finner meg en ny bestevenn.",
   "Vennen din vil leke med en annen i dag. Hva gjør du?": "Jeg spør om å få være med.~Jeg sier at vi ikke er venner mer./Jeg gjemmer jakka hennes.",
   "Du sa noe stygt. Hva gjør du?": "Jeg sier unnskyld og mener det.~Jeg sier at det var en vits./Jeg later som ingenting.",
   "Du glemte at du skulle leke med Ali. Hva sier du?": "«Unnskyld, jeg glemte det. Skal vi leke i morgen?»~«Det er ikke så farlig.»/«Det er din feil.»",
   "Hva er den beste unnskyldningen?": "«Det var dumt gjort av meg.»~«Unnskyld, men det var du som begynte.»/«Unnskyld, da!»",
   "Hvem bestemmer når det er greit igjen?": "den som ble lei seg~den som sa unnskyld først/den eldste av de to",
   "Per sier fort «unnskyld» og løper videre. Hva mangler?": "at han viser at han mener det~at han sier det enda høyere/at han roper det i skolegården",
   "Vennen din sier «det går fint», men hun gråter. Hva gjør du?": "spør en gang til~går, for hun sa jo at det gikk fint/ler litt",
   "To venner er uenige om hvilken lek de skal leke. Er de uvenner da?": "Nei, venner kan være uenige.~Ja, venner er alltid enige om alt./Ja, til den ene gir seg."
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hva gjør Jon når han ser at Mina er lei seg?": "Han går bort til henne.~Han går hjem./Han ler av henne.",
   "Hva lover Jon?": "å spørre først neste gang~å gi henne pengene han har spart/å aldri snakke mer",
   "Hvorfor er Mina lei seg?": "Jon fortalte noe hemmelig.~Hele klassen lo av den nye lua hennes./Mina mistet lua si."
  }
 },
 "G2-808": {
  "sort|Hva slags budskap er det? Kryss av.": {
   "«Du er dum!»": "du-budskap~jeg-budskap",
   "«Du er verst i klassen!»": "du-budskap~jeg-budskap",
   "«Du får aldri være med mer!»": "du-budskap~jeg-budskap",
   "«Jeg blir lei meg når jeg ikke får være med.»": "jeg-budskap~du-budskap",
   "«Jeg trenger litt ro nå.»": "jeg-budskap~du-budskap",
   "«Jeg blir redd når du roper.»": "jeg-budskap~du-budskap",
   "«Jeg vil gjerne ha en tur på huska.»": "jeg-budskap~du-budskap",
   "«Du er bare en baby!»": "du-budskap~jeg-budskap",
   "«Du ødelegger alltid alt!»": "du-budskap~jeg-budskap",
   "«Jeg blir sint når blyanten min blir borte.»": "jeg-budskap~du-budskap"
  },
  "match|Hvem sier det? Trekk strek.": {
   "#no2-oy1-colere": "tok plassen",
   "#no2-oy1-peur": "den mørke gangen",
   "#no2-oy1-tristesse": "savner bestemor",
   "#no2-oy1-joie": "takk for tegningen"
  },
  "ask|Hva er lurt å si? Kryss av.": {
   "Noen tok ballen din. Hva sier du?": "«Jeg var ikke ferdig med den.»~«Du er en tyv, og alle skal få vite det!»/«Du er slem!»",
   "Ole bråker mens du leser. Hva sier du?": "«Jeg klarer ikke å lese. Kan du hviske?»~«Du er den mest bråkete i hele verden!»/«Nå må du slutte å være så teit, Ole!»",
   "Storesøster ler av tegningen din. Hva sier du?": "«Jeg blir lei meg når du ler.»~«Du tegner mye styggere enn meg!»/«Jeg skal rive din i stykker!»",
   "Regnestykket er vanskelig. Hva sier du til vennen din?": "«Jeg får det ikke til. Kan du vise meg?»~«Du sitter bare der og gjør ingenting!»/«Du er en skrytepave!»"
  },
  "ask|Tenk etter. Kryss av.": {
   "Hvorfor hjelper et jeg-budskap?": "Den andre får vite hva du føler.~Den andre blir redd og gjør som du vil./Den andre får kjeft av læreren.",
   "«Jeg vil gjerne ha ro.» Hvordan sier du det?": "med rolig stemme~så høyt at alle i rommet hører det/med ryggen til",
   "«Du kommer alltid for sent!» Hva er bedre å si?": "«Jeg blir lei meg når jeg må vente.»~«Du kan bare gå hjem igjen med en gang!»/«Jeg vet at du er treg.»",
   "Hva mangler? «Jeg blir sint når du tar viskelæret mitt.»": "hva jeg vil at du skal gjøre~hva jeg føler/hvem som har gjort noe galt mot meg",
   "«Jeg synes du er dum!» Er det et jeg-budskap?": "Nei, det skylder på den andre.~Ja, det begynner med ordet «jeg»./Ja, for det er sant."
  }
 },
 "G2-817": {
  "tf|Trenger noen hjelp av en voksen? Kryss av.": {
   "Ei jente får stygge meldinger.": "ja~nei",
   "Per har satt lua på hodet bak fram.": "nei~ja",
   "Et barn leker med fyrstikker.": "ja~nei",
   "Mia glemte å skrive navnet på arket.": "nei~ja",
   "Noen tar matpakka til Lea hver dag.": "ja~nei",
   "Noen har falt og slått hodet.": "ja~nei",
   "Anna tegner en grønn hest.": "nei~ja",
   "En gutt blir ertet i hvert friminutt.": "ja~nei",
   "Isak spiser skorpa sist.": "nei~ja",
   "Lars nynner mens han går.": "nei~ja"
  },
  "ask|Hva kan du gjøre? Kryss av.": {
   "Noen sier: «Du må ikke si dette til en voksen!» En venn blir plaget. Hva gjør du?": "Jeg går til læreren og forteller det.~Jeg lover å ikke si det til noen./Jeg plager dem tilbake.",
   "Hvem har ansvaret for å stoppe mobbing?": "de voksne på skolen~den som blir mobbet/den eldste eleven",
   "Du ser at noen blir holdt utenfor. Hva kan du gjøre?": "spørre om hun vil være med deg~le sammen med de andre, så du ikke blir den neste/gå fort forbi",
   "Du har sagt fra, men plagingen fortsetter. Hva gjør du?": "Jeg sier fra en gang til.~Jeg slutter å si fra, for det hjalp ikke./Jeg begynner på en annen skole."
  },
  "sort|Er det viktig å si fra, eller er det å sladre? Kryss av.": {
   "En gutt blir ertet i hvert friminutt.": "si fra~sladre",
   "Ei jente får stygge meldinger.": "si fra~sladre",
   "Mia glemte å skrive navnet på arket.": "sladre~si fra",
   "Noen tar matpakka til Lea hver dag.": "si fra~sladre",
   "Per har satt lua på hodet bak fram.": "sladre~si fra",
   "Anna tegner en grønn hest.": "sladre~si fra",
   "Et barn leker med fyrstikker.": "si fra~sladre",
   "Lars nynner mens han går.": "sladre~si fra",
   "Isak spiser skorpa sist.": "sladre~si fra",
   "Noen har falt og slått hodet.": "si fra~sladre"
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hva skjer med Theo?": "Noen tar lua hans hver dag.~Han har mistet lua på vei hjem fra skolen./Han slår de andre.",
   "Hvorfor er dette ikke bare tull?": "Theo ler ikke.~Lua til Theo er helt ny./Det skjer bare om vinteren.",
   "Hvem går til læreren?": "Nora~Theo/en av guttene"
  },
  "ask|Tenk etter. Kryss av.": {
   "Hvem kan du si fra til når læreren er borte?": "en annen voksen på skolen~ingen, du må vente til læreren er frisk/den som plager",
   "Du er redd for at de andre blir sinte på deg. Hva kan du gjøre?": "si fra når dere er alene~vente til det går over av seg selv/rope det i skolegården",
   "Kari sier: «Per har feil sokker, lærer!» Trenger noen hjelp?": "Nei, dette er å sladre.~Ja, Per må få kjeft med en gang./Ja, det er farlig.",
   "Hva er ulikt når du sier fra og når du sladrer?": "Jeg sier fra for å hjelpe noen.~Jeg sier fra for at noen skal få kjeft./Det er ingen forskjell på de to tingene.",
   "Ola ble dyttet én gang og slo kneet. Skal du si fra?": "ja, han har fått vondt~nei, det må skje mange ganger først/nei, det er å sladre"
  }
 },
 "G2-611": {
  "match|Hva kan skje? Trekk strek.": {
   "Du sender et bilde uten å spørre.": "vennen kan bli lei seg",
   "Du går ut på tynn is.": "falle i vannet",
   "Du løper ut i veien etter ballen.": "en bil kan komme",
   "Du dytter i trappa.": "noen kan ramle",
   "Du sykler uten hjelm og faller.": "slå hodet"
  },
  "ask|Hva velger du? Kryss av.": {
   "Du ser fyrstikker på bordet. Hva velger du?": "Jeg lar dem ligge og sier fra.~Jeg tenner bare én./Jeg legger dem i lomma.",
   "Du er på skolen med sykkelen. Hjelmen ligger hjemme. Hva velger du?": "Jeg triller sykkelen hjem.~Jeg sykler fort, så er jeg hjemme før noen ser det./Jeg sykler med lue.",
   "Du er så sint at du vil slå. Hva velger du?": "Jeg puster tre ganger og går litt bort.~Jeg slår i bordet og roper./Jeg slår litt, men ikke hardt.",
   "Ballen triller ut i veien. Hva velger du?": "Jeg stopper ved fortauet.~Jeg løper etter den før det kommer en bil./Jeg sender en venn.",
   "En venn vil at du skal gå ut på isen. Hva velger du?": "Jeg blir på land.~Jeg går først og kjenner om den holder./Jeg går på tå."
  },
  "ask|Tenk etter. Kryss av.": {
   "Hvilket valg kan vente til i morgen?": "hvilken bok du skal låne~om du skal hjelpe en som har falt i vannet/om du skal bruke hjelm nå",
   "Du vet ikke hva du skal velge. Hva er lurt?": "å spørre en voksen~å gjøre det samme som alle de andre gjør/å trekke lodd",
   "Hvorfor puster vi rolig når vi er sinte?": "Da får hodet tid til å tenke.~Da blir den andre redd for oss./Da hører ingen at vi er sinte.",
   "Lea stoppet, og så valgte hun fort. Hvilket steg glemte hun?": "å tenke~å stoppe/å velge",
   "Sam sa ja før han tenkte, og nå angrer han. Hva kan han gjøre?": "si at han har ombestemt seg~gjøre det likevel, for et ja er alltid et ja/gjemme seg"
  }
 },
 "G2-816": {
  "tf|Kan du dele det med noen du ikke kjenner på nett? Kryss av.": {
   "når du er alene hjemme": "nei~ja",
   "yndlingsfargen din": "ja~nei",
   "et bilde av deg i badetøy": "nei~ja",
   "hvilket dyr du liker": "ja~nei",
   "at du liker fotball": "ja~nei",
   "hvilken is du liker": "ja~nei",
   "telefonnummeret ditt": "nei~ja",
   "adressen din": "nei~ja",
   "passordet ditt": "nei~ja"
  },
  "ask|Hva gjør du? Kryss av.": {
   "En du ikke kjenner, skriver: «Hvor bor du?»": "Jeg viser det til en voksen.~Jeg skriver bare gata, ikke nummeret på huset./Jeg skriver adressen.",
   "Du vil legge ut et bilde av en venn. Hva gjør du først?": "spør vennen~skriver navnet hennes på bildet/legger det ut fort",
   "Noen skriver: «Dette er en hemmelighet mellom oss to.»": "Jeg forteller det til pappa eller mamma.~Jeg holder det hemmelig./Jeg spør hvor gammel han er.",
   "Vennen din vil ha passordet ditt. Hva svarer du?": "«Nei, det er bare mitt.»~«Ja, men bare i dag, og du må ikke si det til noen.»/«Ja, hvis jeg får ditt.»",
   "En spiller skriver: «Du får gull hvis jeg får se deg på et bilde!»": "Jeg sier nei og sier fra.~Jeg sender bare ett bilde, og så sletter jeg det./Jeg sender bilde av lillebror."
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hva gjør Emma?": "Hun viser meldingen til pappa.~Hun sender et gammelt bilde./Hun gråter alene på rommet.",
   "Hva vil «Pus123» ha?": "et bilde av Emma~en ny venn/en ny katt",
   "Hva synes pappa?": "at Emma gjorde det rette~at Emma aldri får spille mer/at Emma må svare"
  },
  "ask|Tenk etter. Kryss av.": {
   "«Jeg heter Pia og er 8 år», skriver noen. Hva vet du sikkert?": "at noen har skrevet det~at det er ei jente på 8 år/at Pia bor i nærheten av deg",
   "Lukas ga bort passordet sitt. Hva er lurt nå?": "å lage et nytt passord~å skrive det gamle på en lapp/å håpe at ingen bruker det",
   "Hvilket navn er tryggest i et spill?": "Blåtiger~Nora fra Storgata 4/Nora Hansen 2B",
   "Emma føler seg dum fordi hun fikk en ekkel melding. Hva sier du?": "«Det var ikke din feil.»~«Du skulle aldri ha spilt det spillet.»/«Slett den og glem det.»",
   "Hvorfor tar vi bilde av skjermen før vi blokkerer noen?": "så en voksen kan se hva som sto der~så meldingen blir borte/så vi kan sende det til alle"
  }
 },
 "G2-815": {
  "tf|Må du snakke med en voksen om det? Kryss av.": {
   "Du er trist nesten hver dag.": "ja~nei",
   "Du skal velge en farge.": "nei~ja",
   "Du er litt sulten før middag.": "nei~ja",
   "Du er redd for å gå hjem.": "ja~nei",
   "Du lurer på hva hunden heter.": "nei~ja",
   "Noen gjør noe med kroppen din som du ikke liker.": "ja~nei",
   "Du vil ha en annen blyant.": "nei~ja",
   "Du har en hemmelighet som gjør vondt i magen.": "ja~nei",
   "Du mangler en brikke i puslespillet.": "nei~ja",
   "Noen truer deg.": "ja~nei"
  },
  "ask|Hva gjør du? Kryss av.": {
   "Den første voksne hjelper ikke. Hva gjør du?": "Jeg går til den andre voksne.~Jeg venter til neste år./Jeg later som alt er bra.",
   "Hva gjør en voksen du kan stole på?": "hører på og tror på deg~sier at du ikke må si det til noen/ler av deg",
   "En voksen sier: «Dette er vår hemmelighet.» Du får vondt i magen. Hva gjør du?": "Jeg sier det til en annen voksen.~Jeg lover å ikke si det til noen./Jeg skriver det på en lapp og gjemmer den.",
   "Du vil snakke med læreren. Hun har det travelt. Hva sier du?": "«Når har du tid? Det er viktig.»~«Glem det.»/«Du har aldri tid til meg.»"
  },
  "ask|Tenk etter. Kryss av.": {
   "Nora har ventet et helt år med å si det. Er det for sent?": "Nei, det er aldri for sent.~Ja, nå må hun glemme det./Ja, nå er hun for stor.",
   "Det er vanskelig å si det høyt. Hva kan du gjøre?": "skrive det på en lapp~vente til noen gjetter det av seg selv/si at alt er fint",
   "Hvorfor er det lurt å velge to voksne og ikke bare én?": "Den ene kan være syk.~Da går det dobbelt så fort å fortelle./Da slipper du å snakke selv.",
   "Hvilken hemmelighet kan du ha for deg selv?": "hva mamma får til bursdagen~at noen slår deg/at noen tar på deg når du ikke vil",
   "Hvem passer best som en trygg voksen?": "trener Ali, som alltid hører etter~storebror Leo på ni år, som er veldig snill/en fremmed på nett"
  }
 },
 "G2-680": {
  "tf|Er det trygt? Kryss av.": {
   "Du sitter med belte på. #no2-sm-bussbelte": "ja~nei",
   "Du ser på mobilen mens du går over veien. #no2-sy6-tv-telephone": "nei~ja",
   "Du dytter i køen ved veien. #haltestelle-draengeln": "nei~ja",
   "Du venter et stykke fra veien. #haltestelle-richtig": "ja~nei",
   "Du løper over veien foran bussen. #no2-sm-forbuss": "nei~ja",
   "Du holder deg fast når bussen kjører. #im-bus-festhalten": "ja~nei",
   "Du har refleks på jakka. #refleks": "ja~nei",
   "Du står på setet mens bussen kjører. #no2-sm-staarbuss": "nei~ja"
  },
  "ask|Hva gjør du? Kryss av.": {
   "Bussen kommer. Mange vil på. Hva gjør du?": "stiller meg i køen~dytter meg fram/går ut i veien",
   "Du går av bussen og skal over veien. Hva gjør du?": "venter til bussen har kjørt~går rett foran bussen, så sjåføren ser deg/går rett bak bussen",
   "Hvor legger du sekken i bussen?": "på fanget~midt i gangen, så den ikke velter/på setet, så ingen kan sitte",
   "Du rakk ikke å gå av på holdeplassen din. Hva gjør du?": "sier det til sjåføren~hopper av i fart/gjemmer deg bakerst"
  },
  "ask|Tenk etter. Kryss av.": {
   "Alle setene er opptatt. Hva gjør du?": "holder meg fast~setter meg i døra, så jeg er først ut/står på tærne",
   "Du er sein, og bussen kommer. Hva er tryggest?": "å ta neste buss~å løpe over veien før bussen stopper/å stå i veien så bussen må vente",
   "Beltet er for vanskelig å feste. Hva gjør du?": "ber om hjelp~sitter uten, det er jo bare en kort tur/knyter det",
   "Hvorfor venter du til bussen har kjørt før du går over veien?": "Da kan jeg se bilene.~Da slipper jeg å høre motoren./Da kjører bussen fortere.",
   "Det er mørkt når du venter. Hva er viktigst?": "refleks på jakka~en veldig varm genser under jakka/lys sekk"
  }
 },
 "G2-684": {
  "sort|Er ilden nyttig eller farlig her? Kryss av.": {
   "En voksen tenner oljelamper til divali. #no2-sm-divalilys": "nyttig~farlig",
   "Et barn leker med fyrstikker. #streichhoelzer": "farlig~nyttig",
   "Vi har et lys på bordet, og en voksen passer på. #christmas/candle": "nyttig~farlig",
   "Peisen varmer stua. #around the house/fireplace": "nyttig~farlig",
   "Vi griller pølser på bål med en voksen. #camping/campfire": "nyttig~farlig",
   "Et kjøkkenhåndkle ligger på den varme platen. #no2-sn2-pangordijn": "farlig~nyttig",
   "Noen tenner et lys inne i teltet. #camping/tent": "farlig~nyttig",
   "Et lys står rett ved gardinen. #kerze-am-vorhang": "farlig~nyttig"
  },
  "sort|Kan det lett ta fyr? Kryss av.": {
   "gardin #around the house/curtains": "ja~nei",
   "pappeske #no2-om-pappeske": "ja~nei",
   "stein #no2-op-ensten": "nei~ja",
   "halm #thanksgivinng/haystack": "ja~nei",
   "vann #no2-op-droppe": "nei~ja",
   "spiker #tools/nail": "nei~ja",
   "skje av metall #no2-om-skje": "nei~ja",
   "papir #classroom/paper": "ja~nei"
  },
  "ask|Hva er riktig? Kryss av.": {
   "Hvilket nummer har brannvesenet?": "110~112/113",
   "Røykvarsleren piper hjemme. Hva gjør du?": "går ut med en gang~gjemmer meg under senga til det slutter/leter etter leken min",
   "Hvor møtes familien når det brenner?": "på en fast plass ute~på badet/i garasjen",
   "Hva trenger ilden for å brenne?": "luft~vann/snø",
   "Du går ut av rommet, og et lys brenner. Hva gjør du?": "henter en voksen~lar det brenne, for jeg kommer jo tilbake/legger papir over det"
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hvor lager far bålet?": "på stein ved vannet~midt i lyngen, der det er mykt å sitte/under ei gran",
   "Hva har de stående klart?": "ei bøtte med vann~ei pose papir/en ball",
   "Hva gjør far til slutt?": "Han heller vann på bålet.~Han går fra bålet./Han legger på mer ved."
  },
  "ask|Tenk etter. Kryss av.": {
   "Hvorfor lager vi bål på stein og ikke i lyng?": "Stein kan ikke brenne.~Stein er finere./Lyng er for bløt.",
   "En voksen setter et glass over lyset. Hvorfor slokner det?": "Det blir ikke luft nok.~Glasset er for kaldt for flammen./Lyset blir vått.",
   "Hvorfor lager vi sjelden bål i skogen om sommeren?": "Alt er tørt og tar lett fyr.~Det er for lyst til at vi ser flammene./Røyken skremmer myggen.",
   "Bålet ser slokket ut, men det ryker litt. Hva er riktig?": "å helle på mer vann~å dekke det til med tørre blader/å gå hjem, for det er slokket",
   "Du har kommet deg ut. Nå husker du kaninen inne. Hva gjør du?": "sier det til brannfolkene~løper fort inn igjen og henter den/roper på den ved døra"
  }
 },
 "G2-685": {
  "tf|Er det riktig når alarmen går? Kryss av.": {
   "Du løper hjem alene.": "nei~ja",
   "Du hører på læreren.": "ja~nei",
   "Du tar heisen.": "nei~ja",
   "Du går rolig ut.": "ja~nei",
   "Du lar sekken stå.": "ja~nei",
   "Du går i trappa.": "ja~nei",
   "Du går inn igjen etter tegningen.": "nei~ja",
   "Du blir på møteplassen.": "ja~nei",
   "Du henter jakka i garderoben.": "nei~ja",
   "Du gjemmer deg på do.": "nei~ja"
  },
  "match|Hva betyr skiltet? Trekk strek.": {
   "#no2-om-s-mote": "her møtes alle",
   "#no2-om-s-alarm": "slå alarm",
   "#no2-om-s-nod": "veien ut",
   "#no2-om-s-slokk": "her henger den"
  },
  "ask|Hva gjør du? Kryss av.": {
   "Det er røyk i gangen. Hva gjør klassen?": "tar en annen vei ut~går fort gjennom røyken/tar heisen ned til første etasje",
   "Du er på do når alarmen går. Hva gjør du?": "går ut nærmeste utgang~venter der til alarmen stopper/går til klasserommet og leter",
   "Hvorfor øver vi når det ikke brenner?": "så vi vet hva vi skal gjøre~så vi slipper matte/så klokka blir testet",
   "Du ser at en venn mangler på møteplassen. Hva gjør du?": "sier fra til læreren~går inn igjen og leter etter vennen/venter litt til",
   "Hvorfor teller læreren alle?": "for å se om noen mangler~for å øve på å telle/for å se hvem som vant"
  }
 },
 "G2-686": {
  "match|Hvilket nummer hører til? Trekk strek.": {
   "#no2-on-politibil": "112",
   "#brannbil": "110",
   "#ambulans-norden": "113"
  },
  "tf|Må du ringe et nødnummer? Kryss av.": {
   "Du finner ikke leksene.": "nei~ja",
   "Du har fått et lite skrubbsår.": "nei~ja",
   "Du har mistet en vott.": "nei~ja",
   "En mann har veldig vondt i brystet.": "ja~nei",
   "Katten vil ikke komme inn.": "nei~ja",
   "Noen bryter seg inn hos naboen.": "ja~nei",
   "Det brenner i et hus.": "ja~nei",
   "En dame ligger på bakken og svarer ikke.": "ja~nei"
  },
  "ask|Hvilket nummer ringer du? Kryss av.": {
   "Du ser at en mann slår en annen på gata.": "112~113/110",
   "Noen prøver å bryte seg inn i huset.": "112~110/113",
   "Det brenner i skogen.": "110~113/112",
   "Det kommer røyk og flammer fra garasjen.": "110~112/113",
   "Bestefar har falt om og svarer ikke.": "113~110/112",
   "Lillebror har fått noe fast i halsen og får ikke puste.": "113~112/110"
  },
  "ask|Hva står det i samtalen? Kryss av.": {
   "Hva sier de på 113 at Ahmed skal gjøre?": "låse opp døra~legge på/løpe til naboen",
   "Hvor er Ahmed?": "i Skogveien 8~på skolen/i butikken",
   "Hva har skjedd?": "Mormor har falt og svarer ikke.~Det brenner i stua./Katten er borte."
  }
 },
 "G2-139": {
  "sort|Fantes det i 1965? Kryss av.": {
   "nettbrett #classroom/tablet": "nei~ja",
   "radio #radio": "ja~nei",
   "bok #classroom/book": "ja~nei",
   "dukke #toys/doll": "ja~nei",
   "mobil med skjerm #no2-oy1-smartphone": "nei~ja",
   "sykkel #vehicles/bicycle": "ja~nei",
   "bærbar PC #laptop": "nei~ja",
   "telefon med snor #around the house/telephone": "ja~nei",
   "flatskjerm #platt-tv": "nei~ja"
  },
  "match|Hva bruker de fleste i dag? Trekk strek.": {
   "vaskebrett #no2-om-vaskebrett": "vaskemaskin",
   "platespiller #no2-om-platespiller": "musikk på mobilen",
   "glassflaske til melk #no2-om-melkeflaske": "kartong",
   "TV i svart og hvitt #no2-om-tv60": "stor, flat skjerm",
   "telefon med snor #around the house/telephone": "mobil"
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hvor mange kanaler var det?": "én~tre/ti",
   "Hva skjedde med tomme melkeflasker?": "De ble vasket.~De ble kastet i søpla./De ble til lamper.",
   "Hvor så Turid på TV?": "hos naboen~på skolen/på kino",
   "Hvorfor gikk ikke Turid ut med telefonen?": "Den hadde snor.~Den var for tung for henne./Den var naboens."
  }
 },
 "G2-625": {
  "pick|Hva ser du på bildet? Kryss av tre ting.": {
   "et hus av tre": "ja",
   "en gatelykt": "nei",
   "ei bro": "nei",
   "ei kjerre": "ja",
   "en kvinne med skaut": "ja",
   "en hund": "nei",
   "en hest": "ja",
   "en sykkel": "nei",
   "ei høne": "ja",
   "en bil": "nei",
   "en traktor": "nei",
   "en gutt med skyggelue": "ja"
  },
  "sort|Kan alle se det, eller er det noe vi tror? Kryss av.": {
   "Kvinnen holder ei bøtte.": "vi ser det~vi tror det",
   "Gutten er sulten.": "vi tror det~vi ser det",
   "Kvinnen er glad i å synge.": "vi tror det~vi ser det",
   "De skal til byen i morgen.": "vi tror det~vi ser det",
   "Det er kaldt inne i huset.": "vi tror det~vi ser det",
   "Hesten er gammel.": "vi tror det~vi ser det",
   "Taket har pipe.": "vi ser det~vi tror det",
   "Hesten står foran kjerra.": "vi ser det~vi tror det",
   "Gutten har skyggelue.": "vi ser det~vi tror det",
   "Det er ei høne på tunet.": "vi ser det~vi tror det"
  },
  "ask|Tenk etter. Kryss av.": {
   "Hvorfor skriver vi navn på baksiden av bilder?": "så andre vet hvem det er~så bildet varer lenge/så fargene holder",
   "Hvem kan vite hvem som er på bildet?": "noen på museet~den som ser best/et barn som aldri har vært der",
   "Hvor kan du finne navn og år?": "på baksiden av bildet~på taket av huset/nederst på hesten",
   "Hva på bildet viser at det er gammelt?": "Hesten drar kjerra.~Huset har både dør og vinduer./Det er en gutt der.",
   "Hva kan et bilde ikke vise?": "hva folkene tenkte~hva slags klær de hadde på seg/hvordan huset så ut"
  }
 },
 "G2-911": {
  "sort|Er det før eller nå? Kryss av.": {
   "For hundre år siden gikk mange til skolen på ski.": "før~nå",
   "Du leser denne setningen.": "nå~før",
   "I fjor mistet jeg en tann.": "før~nå",
   "Mormor var ni år i 1965.": "før~nå",
   "I dette øyeblikket holder jeg en blyant.": "nå~før",
   "Jeg er elev på 2. trinn.": "nå~før",
   "Klassen min heter 2A.": "nå~før",
   "Forrige uke hadde Ali bursdag.": "før~nå",
   "I går var vi i svømmehallen.": "før~nå"
  },
  "sort|Fortid, nåtid eller framtid? Kryss av.": {
   "Når jeg blir voksen, vil jeg bli pilot.": "framtid~fortid/nåtid",
   "Mormor var ni år i 1965.": "fortid~nåtid/framtid",
   "I fjor mistet jeg en tann.": "fortid~nåtid/framtid",
   "Om hundre år bor det kanskje folk på månen.": "framtid~fortid/nåtid",
   "Jeg er elev på 2. trinn.": "nåtid~fortid/framtid",
   "I morgen skal vi på tur.": "framtid~fortid/nåtid",
   "I går var vi i svømmehallen.": "fortid~nåtid/framtid",
   "Klassen min heter 2A.": "nåtid~fortid/framtid",
   "Neste år begynner jeg på 3. trinn.": "framtid~fortid/nåtid",
   "Forrige uke hadde Ali bursdag.": "fortid~nåtid/framtid",
   "I dette øyeblikket holder jeg en blyant.": "nåtid~fortid/framtid",
   "Til sommeren skal vi bade.": "framtid~fortid/nåtid",
   "Du leser denne setningen.": "nåtid~fortid/framtid",
   "For hundre år siden gikk mange til skolen på ski.": "fortid~nåtid/framtid"
  },
  "fill|Hvilket ord mangler? Skriv.": {
   "Det som skjedde for lenge siden, er": "fortid",
   "Det som ikke har skjedd ennå, er": "framtid",
   "Det som skjer i dette øyeblikket, er": "nåtid"
  },
  "sort|Fortid, nåtid eller framtid for Olav? Kryss av.": {
   "å ro med barnebarna": "framtid~fortid/nåtid",
   "å vise fram øya": "framtid~fortid/nåtid",
   "å lese for barnebarna": "nåtid~fortid/framtid",
   "å ro til skolen": "fortid~nåtid/framtid",
   "å bo på ei øy": "fortid~nåtid/framtid",
   "å ta trikken": "nåtid~fortid/framtid",
   "å bo i byen": "nåtid~fortid/framtid"
  }
 },
 "G2-830": {
  "sort|Er tingen mest fra før eller nå? Kryss av.": {
   "vaskemaskin #tvattmaskin": "nå~før",
   "vaskebrett #no2-om-vaskebrett": "før~nå",
   "elsykkel #e-bike": "nå~før",
   "hest og slede #no2-om-hestslede": "før~nå",
   "telefon med skive #around the house/telephone": "før~nå",
   "oljelampe #no2-oy4-lampehuile": "før~nå",
   "skrivemaskin #no2-om-skrivemaskin": "før~nå",
   "mobil #no2-oy1-smartphone": "nå~før",
   "nettbrett #classroom/tablet": "nå~før",
   "elbil #no2-om-elbil": "nå~før"
  },
  "match|Hva brukes til det samme? Trekk strek.": {
   "oljelampe #no2-oy4-lampehuile": "lyspære",
   "hest og slede #no2-om-hestslede": "elbil",
   "skrivemaskin #no2-om-skrivemaskin": "bærbar PC",
   "vaskebrett #no2-om-vaskebrett": "vaskemaskin",
   "brev i posten #post office/letter": "melding på mobilen"
  },
  "ask|Tenk etter. Kryss av.": {
   "Hvorfor kunne ikke folk ta med telefonen ut på tur før?": "Den satt fast i en ledning.~Den virket bare inne./Den var laget av glass.",
   "Hva er likt med hest og slede og en bil?": "Begge tar oss dit vi skal.~Begge må ha høy./Begge trenger strøm.",
   "Et brev til Amerika tok flere uker med båt. Hvor lang tid tar en melding i dag?": "noen sekunder~nesten tre uker/et år",
   "Hva måtte oljelampa ha for å lyse?": "olje og ild~strøm fra veggen/et stort batteri"
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hvor er brevet i dag?": "på loftet~på et stort museum/på bunnen av havet",
   "Hvordan sendte Nils beskjed hjem?": "Han skrev brev.~Han ringte hjem om kvelden./Han sendte bilder på mobilen.",
   "Hvorfor vet vi hva Nils skrev?": "Noen tok vare på brevet.~Nils lever ennå og husker alt./Mor lærte det utenat.",
   "Mor sendte svar samme dag. Når kom svaret til Nils?": "etter to nye uker~samme kveld som hun skrev det/etter to år",
   "Hva var jobben til Nils?": "sjømann~postmann/lærer på en skole"
  }
 },
 "G2-754": {
  "tf|Sant eller usant? Kryss av.": {
   "Alt i butikken er gratis.": "usant~sant",
   "Vi kan betale med kort i dag.": "sant~usant",
   "Sedler er laget av stein.": "usant~sant",
   "Folk kan bytte ting uten penger.": "sant~usant",
   "Vikingene kunne betale med sølv.": "sant~usant",
   "Mynter vokser på trær.": "usant~sant",
   "Mynter er av metall.": "sant~usant",
   "Vikingene betalte med mobil.": "usant~sant"
  },
  "match|Hva passer sammen? Trekk strek.": {
   "mynter #no2-om-mynt": "runde, av metall",
   "sedler #no2-om-seddel": "kan brettes",
   "veiesølv #no2-om-veiesolv": "lagt på en vekt",
   "bytte #byteshandel": "fisk og korn",
   "bankkort #no2-om-kort": "taster en kode"
  },
  "ask|Tenk etter. Kryss av.": {
   "Hvor er pengene når du betaler med kort?": "på en konto i banken~inni kortet/i kassa på skolen",
   "Du har egg og trenger sko. Skomakeren vil ikke ha egg. Hva er vanskelig med bytte?": "Begge må ville ha det den andre har.~Egg er mindre enn sko./Sko er alltid gratis.",
   "Hva må vi ha for å betale med mobilen?": "penger på en konto~mynter under dekselet på mobilen/ei vekt",
   "Hvorfor er mynter lettere å bruke enn egg?": "De blir ikke ødelagt.~De er mye tyngre å bære på./De smaker bedre.",
   "Når er bytte lurt også i dag?": "når to barn bytter klistremerker~når du skal ta bussen til byen/når du skal betale strøm",
   "Hvorfor veide de sølvet i vikingtida?": "for å se hvor mye det var verdt~for å se om det var varmt eller kaldt/for å gjøre det blankt",
   "Hvorfor gikk ikke Tora rett til smeden med skinnene?": "Smeden ville ha noe annet.~Smeden bodde for langt borte fra markedet./Smeden var syk.",
   "Hva ville gått fortere hvis Tora hadde sølv?": "Hun kunne betalt smeden med en gang.~Hun kunne laget ei gryte./Bonden hadde fått to gryter.",
   "Hvem er fornøyd til slutt?": "alle tre~bare Tora, for hun fikk ei gryte/bare smeden"
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hvem har ei gryte å bytte bort?": "smeden~bonden/Tora",
   "Hva vil smeden ha for gryta?": "korn~fisk/sølv",
   "Hvem har korn?": "bonden~smeden/Tora"
  },
  "letters|Regn ut.": {
   "Tora får 2 sekker korn for 3 skinn. Hvor mange sekker får hun for 6 skinn?": "4",
   "Tora får 3 sekker korn for 4 skinn. Hvor mange sekker får hun for 8 skinn?": "6",
   "Tora får 5 sekker korn for 2 skinn. Hvor mange sekker får hun for 4 skinn?": "10",
   "Tora får 4 sekker korn for 3 skinn. Hvor mange sekker får hun for 6 skinn?": "8",
   "Tora får 2 sekker korn for 5 skinn. Hvor mange sekker får hun for 10 skinn?": "4"
  }
 },
 "G2-618": {
  "sort|Se på alle bildene. Fantes det på det eldste? Kryss av.": {
   "kirka": "ja~nei",
   "fotgjengerfeltet": "nei~ja",
   "blokka": "nei~ja",
   "bilen": "nei~ja",
   "fjorden": "ja~nei",
   "gatelykta": "nei~ja",
   "fjellet": "ja~nei"
  },
  "sort|Er det på begge bildene, eller er det nytt? Kryss av.": {
   "bilen": "nytt~begge",
   "fotgjengerfeltet": "nytt~begge",
   "kirka": "begge~nytt",
   "fjorden": "begge~nytt",
   "gatelykta": "nytt~begge",
   "blokka": "nytt~begge",
   "fjellet": "begge~nytt"
  },
  "ask|Tenk etter. Kryss av.": {
   "Hva forandrer seg saktest?": "fjell~butikker/veier",
   "Mange flytter til stedet. Hva trengs det mer av?": "boliger~fjell og fjord/gamle grusveier",
   "Hvorfor ble det bygd en vei?": "Da kom folk lettere til byen.~Da ble fjellet litt lavere og lettere å gå på./Da ble fjorden større.",
   "Hvordan kan du finne ut hvordan stedet så ut før?": "se på gamle bilder av stedet~se på værmeldingen/telle bilene på veien",
   "Kommunen vil bygge på lekeplassen. Du er uenig. Hva kan du gjøre?": "skrive et brev til kommunen~gjemme gravemaskinen/stå hjemme og være sint",
   "Blokka ga hjem til mange. Hva kan være dumt for naboen?": "Den skygger for sola.~Den er lagt på et sted med mange mennesker./Den har heis.",
   "Hvordan vet du at bildene viser samme sted?": "Fjellet er likt.~Det er like mange hus på dem./Begge har en bil.",
   "Hva vil du trolig finne igjen på et bilde om hundre år?": "fjorden~bilene som står parkert der/plakaten på butikken",
   "Du finner et bilde uten årstall. Hva hjelper deg mest?": "klær og biler på bildet~hvor stort bildet er/været på bildet",
   "Grusveien fikk asfalt. Hvem ble mest glad?": "de som syklet til skolen~de som likte stillheten og de gamle husene/hestene"
  }
 },
 "G3-736": {
  "match|Hva hjelper det oss med? Trekk strek.": {
   "ostehøvelen #no2-om-ostehovel": "skjære tynne skiver",
   "mobilen #no2-om-mobil1973": "ringe mens vi går tur",
   "flyet #no2-om-fly1903": "reise fort over havet",
   "lyspæra #no2-om-paere": "se når det er mørkt",
   "telefonen #no2-om-telefon1876": "snakke med noen langt unna"
  },
  "tf|Kunne folk gjøre dette for 200 år siden? Kryss av.": {
   "synge en sang #activities/singing": "ja~nei",
   "slå på en lyspære #no2-om-paere": "nei~ja",
   "fly til Spania #vehicles/airplane": "nei~ja",
   "ringe med mobil #no2-oy1-smartphone": "nei~ja",
   "se på TV #platt-tv": "nei~ja",
   "fiske #activities/fishing": "ja~nei",
   "lese en bok #activities/reading": "ja~nei",
   "skrive et brev #post office/letter": "ja~nei"
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hvor fikk han ideen fra?": "fra høvelen i verkstedet~fra en annen snekker/fra ei bok om ost",
   "Hva var problemet til Thor Bjørklund?": "Osten var vanskelig å skjære.~Osten var blitt borte fra matpakka hans./Brødet var for hardt.",
   "Hva var likt med høvelen og det han ville lage?": "Begge skjærer tynt.~Begge er laget for å spise med./Begge er av ost."
  },
  "letters|Regn ut.": {
   "Ostehøvelen kom i 1925, og mobilen kom i 1973. Hvor mange år er det mellom dem?": "48 år",
   "Flyet kom i 1903, og ostehøvelen kom i 1925. Hvor mange år er det mellom dem?": "22 år",
   "Telefonen kom i 1876, og lyspæra kom i 1879. Hvor mange år er det mellom dem?": "3 år",
   "Flyet kom i 1903, og mobilen kom i 1973. Hvor mange år er det mellom dem?": "70 år",
   "Ostehøvelen kom i 1925. Hvor gammel ble ostehøvelen i 2025?": "100 år"
  }
 },
 "G3-040": {
  "match|Hvem er det? Trekk strek.": {
   "De dyrket rug i skogene på Østlandet.": "skogfinner",
   "Mange bor i Troms og Finnmark.": "kvener og norskfinner",
   "Språket er romanes.": "romer",
   "Det er synagoger i Oslo og Trondheim.": "jøder",
   "Noen kaller seg tatere eller reisende.": "romanifolket"
  },
  "tf|Gjelder det alle fem? Kryss av.": {
   "Alle har bodd i Norge lenge.": "ja~nei",
   "De har rett til å ta vare på språket og kulturen sin.": "ja~nei",
   "Alle har egne rettigheter.": "ja~nei",
   "Alle ble født i Finland.": "nei~ja",
   "Alle snakker samme språk.": "nei~ja",
   "De er en del av Norge.": "ja~nei",
   "De har den samme historien.": "nei~ja",
   "De bor på samme sted.": "nei~ja"
  },
  "ask|Hvem er det? Kryss av.": {
   "Hvem dyrket rug i skogene?": "skogfinnene~jødene/kvenene",
   "Hvem har synagoger i Oslo og Trondheim?": "jødene~skogfinnene/romene",
   "Hvem bor det mange av i Troms og Finnmark?": "kvenene~romanifolket/skogfinnene",
   "Hvem har språket romanes?": "romene~romanifolket/jødene",
   "Hvem kaller seg av og til reisende?": "romanifolket~romene/kvenene"
  },
  "ask|Les og tenk etter. Kryss av.": {
   "Hvilke to folk har forfedre fra Finland?": "kvener og skogfinner~romer og romanifolket/jøder og romanifolket",
   "Er romer og romanifolket det samme folket?": "Nei, de har hvert sitt språk.~Ja, det er to navn på det samme folket./Ja, begge bor bare i Oslo.",
   "Hvem dyrket korn i skogen?": "skogfinner~kvener/jøder",
   "Hvem har bodd lengst i Norge, skogfinner eller romer?": "skogfinner~romer/de kom samtidig",
   "Det er fredag. Hvem begynner å feire sabbat i kveld?": "mange jøder~mange skogfinner/alle de fem folkene"
  }
 },
 "G2-777": {
  "match|Hvem er det? Trekk strek.": {
   "Wanjiru #no2-sm-barnnb": "lærer swahili og engelsk",
   "Lucía #no2-sm-barnlp": "tar taubane til skolen",
   "Mathis #no2-sm-barnvd": "ser ikke sola i desember",
   "Haruto #no2-sm-barntk": "deler ut skolemat til klassen"
  },
  "ask|Hvem er det? Kryss av.": {
   "Hvem bor i et land i Sør-Amerika?": "Lucía~Mathis/Wanjiru",
   "Hvem deler ut skolemat til klassen?": "Haruto~Wanjiru/Mathis",
   "Hvem tar taubane til skolen?": "Lucía~Haruto/Wanjiru",
   "Hvem bor i et land i Afrika?": "Wanjiru~Haruto/Lucía",
   "Hvem lærer swahili og engelsk?": "Wanjiru~Mathis/Lucía",
   "Hvem ser ikke sola i desember?": "Mathis~Lucía/Haruto",
   "Hvem hjelper til når klassen skal spise?": "Haruto~Wanjiru/Lucía",
   "Hvem har like klær som resten av skolen?": "Wanjiru~Haruto/Mathis",
   "Hvem kan fiske rett utenfor byen?": "Mathis~Lucía/Wanjiru",
   "Hvem ser byen ovenfra på vei til skolen?": "Lucía~Haruto/Mathis",
   "Klokka er tolv i desember, og ute er det nesten mørkt. Hvem bor her?": "Mathis~Lucía/Wanjiru"
  }
 },
 "G2-140": {
  "match|Hvem arbeider på veien? Trekk strek.": {
   "den som syr #no2-ox3-symaskin": "lager T-skjorta",
   "den i kassa #occupations/cashier": "tar betalt",
   "bonden #occupations/farmer": "dyrker",
   "sjåføren #vehicles/truck": "kjører",
   "mannskapet #vehicles/ship": "frakter over havet"
  },
  "ask|Tenk etter. Kryss av.": {
   "Hvorfor ligger laksen i is?": "så den holder seg fersk~så den ikke svømmer/så den blir rosa",
   "Hvem bør få god betaling?": "alle som har arbeidet~bare den som selger varen i butikken/ingen",
   "Du kjøper ei brukt T-skjorte. Hvorfor er det bra for miljøet?": "Da trenger ingen å lage ei ny.~Da vokser bomullen fortere på åkeren i India./Da blir den større.",
   "Hvorfor tar laksen fly og ikke skip til Japan?": "Den må komme fort fram.~Den er for tung til å ligge i et skip./Den liker ikke sjøen.",
   "Hvorfor blir bananene plukket grønne?": "Da tåler de en lang reise.~Da er de søtest./Da ser ingen dem."
  }
 },
 "G2-833": {
  "ask|Tenk etter. Kryss av.": {
   "Hvor ser vi stedet fra på et kart?": "rett ovenfra~fra sida/nedenfra",
   "Ola sier «rute 3». Hvorfor finner du ikke stedet?": "Han glemte bokstaven.~Han skulle ha sagt det mye høyere./Rute 3 finnes ikke.",
   "Hvorfor må du si både bokstav og tall?": "Bare én rute har begge.~Tallet sier hvor mange hus det er i ruta./Det høres finere ut.",
   "Hva står øverst på de fleste kart?": "nord~sør/vest",
   "Du går mot nord. Så snur du og går tilbake. Hvilken vei går du da?": "mot sør~mot øst/mot vest"
  }
 },
 "G2-588": {
  "sort|Er det mest vann eller land? Kryss av.": {
   "en dal": "land~vann",
   "en bekk": "vann~land",
   "en skog": "land~vann",
   "ei elv": "vann~land",
   "ei øy": "land~vann",
   "et fjell": "land~vann",
   "en innsjø": "vann~land",
   "en fjord": "vann~land"
  },
  "match|Hva kan du bygge det av? Trekk strek.": {
   "ei elv": "blå snor",
   "en skog": "kvister og mose",
   "et fjell": "sandhaug",
   "en vei": "stripe av grus",
   "en innsjø": "skål med vann"
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hvor mange hus er det?": "tre~to/fem"
  },
  "ask|Tenk etter. Kryss av.": {
   "Du ser på modellen rett ovenfra og tegner den. Hva har du laget?": "et kart~et portrett/en kalender",
   "Hvorfor bygger folk hus nær stranda?": "Der kan båten ligge.~Der er det høyest og mest utsikt på øya./Der er det alltid snø.",
   "Hva er en modell?": "en liten utgave av noe stort~et ekte fjell langt borte/en stor fjord",
   "Hva ligger mellom to fjell?": "en dal~ei øy/en strand",
   "Hvorfor er elva på modellen bare ei snor?": "Modellen er mye mindre.~Elva har aldri vann i seg om sommeren./Snora er våt."
  }
 },
 "G2-028": {
  "tf|Har landet grense mot Norge på land? Kryss av.": {
   "Sverige": "ja~nei",
   "Russland": "ja~nei",
   "Spania": "nei~ja",
   "Danmark": "nei~ja",
   "Finland": "ja~nei",
   "Island": "nei~ja"
  },
  "ask|Se på kartet. Kryss av.": {
   "Hvilket hav er vest for Norge?": "Norskehavet~Østersjøen/Middelhavet",
   "Hvilket land er ei øy langt ute i havet?": "Island~Sverige/Finland",
   "Hvilket land ligger sør for Norge, over havet?": "Danmark~Island/Finland",
   "Hvilket land har den lengste grensa mot Norge?": "Sverige~Finland/Russland",
   "Hvilken hovedstad ligger lengst sør?": "København~Stockholm/Oslo",
   "Hvilken hovedstad ligger lengst øst?": "Helsingfors~Oslo/Reykjavík",
   "Hvilken hovedstad ligger lengst nord?": "Reykjavík~Oslo/København",
   "Hvilken hovedstad ligger nærmest Oslo?": "Stockholm~Helsingfors/Reykjavík"
  },
  "match|Hva heter hovedstaden? Trekk strek.": {
   "Sverige": "Stockholm",
   "Norge": "Oslo",
   "Danmark": "København",
   "Island": "Reykjavík",
   "Finland": "Helsingfors"
  }
 },
 "G2-753": {
  "sort|Er det natur, eller har mennesker laget det? Kryss av.": {
   "hage #spring/garden": "mennesker~natur",
   "vei #no2-om-vei": "mennesker~natur",
   "brygge #brygga": "mennesker~natur",
   "skog #skog": "natur~mennesker",
   "åker #no2-om-aker": "mennesker~natur",
   "elv #alv": "natur~mennesker",
   "fjell #fjall": "natur~mennesker",
   "hav #hav": "natur~mennesker"
  },
  "sort|Hva var der før menneskene kom? Kryss av.": {
   "veien": "etter~før",
   "fjellet": "før~etter",
   "huset": "etter~før",
   "granskogen": "før~etter",
   "åkeren": "etter~før",
   "gjerdet": "etter~før",
   "elva": "før~etter"
  },
  "ask|Tenk etter. Kryss av.": {
   "Ingen slår enga lenger. Hva skjer?": "Det vokser busker og trær der.~Det blir en innsjø der./Enga blir til asfalt.",
   "Hva former et naturlandskap?": "vann, vind og is~folk med store gravemaskiner/bønder og fiskere",
   "Hvorfor er beite bra for noen blomster?": "De får mer lys.~Dyra vanner dem når det er tørt./Dyra spiser aldri gress.",
   "Hvorfor er en åker et kulturlandskap?": "Mennesker har gravd og sådd der.~Det er vakkert der./Det regner ofte der.",
   "Var blomsterenga naturlandskap eller kulturlandskap?": "kulturlandskap, for farfar slo den~naturlandskap, for det var gress/ingen av delene",
   "Hva er mest naturlandskap?": "ei stor myr~en park med benker/en potetåker",
   "Hvordan kan farfar få enga tilbake?": "fjerne bjørkene og slå gresset~la bjørkene vokse/kjøre asfalt utover",
   "Hvorfor forsvant prestekragene?": "Bjørka tok lyset.~Farfar tok dem med seg til byen./Sauene spiste alle røttene.",
   "Hva på et bilde viser at mennesker har vært der?": "et steingjerde~ei bratt fjellside med snø/en foss"
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hva vokser der nå?": "bjørk~prestekrager/poteter",
   "Hva brukte farfar?": "en ljå~en traktor/ei saks",
   "Hvem beitet på enga?": "sauene~hestene/geitene"
  }
 },
 "G2-695": {
  "sort|Tar vi vare på skolegården? Kryss av.": {
   "Vi knekker greiner på treet.": "nei~ja",
   "Vi drar opp blomstene i bedet.": "nei~ja",
   "Vi rydder inn ballene.": "ja~nei",
   "Vi sier fra når noe er ødelagt.": "ja~nei",
   "Vi legger søppel i dunken.": "ja~nei",
   "Vi kaster stein på vinduet.": "nei~ja",
   "Vi går på stien, ikke i bedet.": "ja~nei",
   "Vi deler på huskene.": "ja~nei",
   "Vi lar bananskallet ligge.": "nei~ja",
   "Vi skriver på veggen.": "nei~ja"
  },
  "match|Hva kan hjelpe? Trekk strek.": {
   "Det ligger papir på bakken.": "en dunk til",
   "Ballen havner i veien.": "gjerde",
   "Mange vil bruke huska samtidig.": "liste over tur",
   "Bedet er tomt og brunt.": "plant blomster",
   "Noen har ingen å leke med.": "vennebenk"
  },
  "ask|Tenk etter. Kryss av.": {
   "Hvem er skolegården for?": "alle på skolen~de eldste/bare lærerne",
   "Et vindu er knust. Hva gjør du?": "Jeg sier fra til en voksen.~Jeg plukker opp bitene./Jeg later som ingenting.",
   "Hvor kan du komme med et forslag?": "til elevrådet~til politiet i byen/til brannvesenet",
   "Hvorfor teller vi før vi skriver til rektor?": "Da kan vi vise hvordan det er.~Da slipper vi å skrive et langt brev./Da får vi lengre friminutt.",
   "Rektor sier nei. Hva kan klassen gjøre?": "spørre hvorfor~gjøre det likevel når ingen ser det/rive ned gjerdet",
   "2A telte ti bananskall og én søppeldunk. Hva er det beste forslaget?": "flere dunker~at ingen får spise banan/å telle bananskallene hver eneste dag",
   "Hva er den beste grunnen i et brev?": "«Mange små får ikke plass.»~«Vi vil ha det fordi vi vil ha det.»/«De andre er dumme.»",
   "Hvilket forslag kan elevene gjøre selv?": "rydde sammen hver fredag~bygge en ny svømmehall ved skolen/flytte veien"
  }
 },
 "G2-676": {
  "ask|Tenk etter. Kryss av.": {
   "Hva betyr å spare?": "å bruke pengene senere~å bruke alt nå/å låne penger",
   "Du har brukt opp ukepengene. Hva kan du gjøre?": "vente til neste uke~ta en vare og betale en annen gang/kjøpe likevel",
   "Hva er lurt å kjøpe først?": "det du trenger~det som er dyrest i butikken/det som er rødt",
   "Prisen på det du sparer til, går opp. Hva må du gjøre?": "spare litt lenger~begynne helt på nytt med å spare/kjøpe det med en gang",
   "Det du ønsker deg, finnes brukt. Hva kan det bety?": "Du når målet før.~Du må spare mye lenger enn før./Det er alltid ødelagt.",
   "Hvorfor ble det flere uker når noen kjøpte is?": "Én uke med penger var brukt.~Isen ble dyrere./Isen smeltet for fort.",
   "Per sier: «Jeg kan bruke de samme ti kronene to ganger.» Hva er riktig?": "Nei, da er de brukt.~Ja, hvis han går i to forskjellige butikker./Ja, i helga.",
   "Du fryser, og vottene er borte. Du har penger til votter eller godteri. Hva trenger du?": "votter~godteri/begge deler like mye"
  }
 },
 "G2-835": {
  "sort|Hva gjør de? Kryss av.": {
   "betaler for en billett": "kjøper~lager/selger",
   "syr ei veske": "lager~selger/kjøper",
   "står i kassa og tar betalt": "selger~lager/kjøper",
   "pakker inn varen til kunden": "selger~lager/kjøper",
   "handler brød på butikken": "kjøper~lager/selger",
   "snekrer en krakk": "lager~selger/kjøper",
   "setter prislapp på varene": "selger~lager/kjøper",
   "baker boller": "lager~selger/kjøper",
   "betaler for ei bok": "kjøper~lager/selger"
  },
  "ask|Tenk etter. Kryss av.": {
   "Hvem er kunder i teksten?": "foreldrene~de som baker/museet",
   "Hva skal pengene brukes til?": "en tur til museet~nye boller/en ball",
   "Hva skjer hvis bollene er altfor dyre?": "Få vil kjøpe.~Alle vil kjøpe enda flere./De blir større.",
   "Hva er en tjeneste?": "å klippe håret til noen~ei veske/en bolle"
  }
 },
 "G2-677": {
  "tf|Er det reklame? Kryss av.": {
   "et skilt med «Utgang»": "nei~ja",
   "et blad med tilbud fra butikken": "ja~nei",
   "et skilt: «Tre for to i dag!»": "ja~nei",
   "et kart over byen": "nei~ja",
   "en film om en lekebil før tegnefilmen": "ja~nei",
   "en plakat: «Kjøp den nye isen!»": "ja~nei",
   "et brev fra mormor": "nei~ja",
   "ei bok om dinosaurer": "nei~ja",
   "timeplanen i klasserommet": "nei~ja"
  },
  "ask|Du får lyst på noe du så i en reklame. Hva er lurt?": {
   "Kryss av.": "å vente til i morgen~å kjøpe det før andre gjør det/å kjøpe to"
  },
  "sort|Er det fakta, eller er det ord som lokker? Kryss av.": {
   "Skoene finnes i størrelse 32.": "fakta~lokker",
   "Det morsomste spillet noensinne!": "lokker~fakta",
   "Sykkelen er blå.": "fakta~lokker",
   "Skynd deg før det er for sent!": "lokker~fakta",
   "Verdens beste sykkel!": "lokker~fakta",
   "Alle de kule har disse skoene!": "lokker~fakta",
   "Butikken åpner klokka ni.": "fakta~lokker",
   "Spillet er for to til fire spillere.": "fakta~lokker",
   "Isen koster 25 kroner.": "fakta~lokker",
   "Du blir superglad av denne isen!": "lokker~fakta"
  },
  "match|Hva vil reklamen få deg til? Trekk strek.": {
   "«Bare i dag!»": "skynde seg",
   "«Få en gratis figur!»": "få noe ekstra",
   "En kjent fotballspiller holder brusen.": "ligne en du beundrer",
   "«Alle har den!»": "være som de andre"
  },
  "sort|Er det fakta, eller er det noe som lokker? Kryss av.": {
   "ordet «bare»": "lokker~fakta",
   "prisen: 40 kroner": "fakta~lokker",
   "Ballen er rød.": "fakta~lokker",
   "prisen: 300 kroner": "fakta~lokker",
   "Skoene finnes i størrelse 32.": "fakta~lokker",
   "Skynd deg!": "lokker~fakta",
   "Du blir glad med en gang!": "lokker~fakta",
   "prisen: 20 kroner": "fakta~lokker",
   "Bilen er 20 cm lang.": "fakta~lokker",
   "Verdens tøffeste bil!": "lokker~fakta",
   "prisen: 30 kroner": "fakta~lokker",
   "Alle vennene dine vil ha den!": "lokker~fakta",
   "Flaska rommer en halv liter.": "fakta~lokker",
   "Du skriver finest i klassen!": "lokker~fakta",
   "Du løper fortere enn alle!": "lokker~fakta",
   "prisen: 250 kroner": "fakta~lokker",
   "Pennen skriver blått.": "fakta~lokker"
  },
  "ask|Tenk etter. Kryss av.": {
   "Hva sier reklamen ingenting om?": "det som er dårlig~hva den koster/navnet på varen",
   "Hvorfor står det «til fredag» i reklamen?": "Vi skal få det travelt.~Butikken stenger./Varen er utsolgt.",
   "Hvem har laget reklamen?": "de som vil selge~de som har kjøpt varen før/kongen"
  }
 },
 "G2-906": {
  "tf|Kan du ta det med på byttedagen? Kryss av.": {
   "knust glass #no2-om-knustglass": "nei~ja",
   "puslespill med alle bitene #activities/puzzle": "ja~nei",
   "mobilen til mamma #no2-oy1-smartphone": "nei~ja",
   "genser som er for liten #clothing/sweater": "ja~nei",
   "bok du har lest ferdig #classroom/book": "ja~nei",
   "linjalen til skolen #classroom/ruler": "nei~ja",
   "lekebil du ikke bruker #toys/car": "ja~nei",
   "jakka til en i klassen #winter/coat": "nei~ja"
  },
  "tf|Er byttet greit for begge? Kryss av.": {
   "Jeg sier at det mangler en bit, og du vil ha det likevel.": "ja~nei",
   "Den store bestemmer over den lille.": "nei~ja",
   "Jeg sier at spillet er helt, men det mangler biter.": "nei~ja",
   "Vi ser på tingene først, så bestemmer vi.": "ja~nei",
   "Jeg tar tingen mens du ser en annen vei.": "nei~ja",
   "Begge smiler og sier ja.": "ja~nei",
   "Jeg maser til du gir deg.": "nei~ja",
   "Du ombestemmer deg før vi bytter, og det er greit.": "ja~nei"
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hvorfor sier Noor fra om biten?": "Hun vil være ærlig.~Hun vil erte Even./Hun angrer.",
   "Når angrer Even?": "neste dag~med en gang/etter et år",
   "Hva har Even med seg?": "ei tegneserie~et puslespill/en ball",
   "Hva er galt med puslespillet?": "Det mangler en bit.~Det er vått./Det er for lett.",
   "Hva gjør Noor riktig?": "Hun sier som det er.~Hun gjemmer puslespillet for Even./Hun tar begge tingene."
  }
 },
 "G2-141": {
  "sort|Hjelper eller skader det naturen? Kryss av.": {
   "henge opp en fuglekasse": "hjelper~skader",
   "la hermetikkboksen ligge": "skader~hjelper",
   "ta med posen hjem igjen": "hjelper~skader",
   "kaste plast i vannet": "skader~hjelper",
   "knekke unge trær": "skader~hjelper",
   "plukke opp søppel": "hjelper~skader",
   "plante et tre": "hjelper~skader",
   "helle maling i bekken": "skader~hjelper"
  },
  "match|Hva forteller sporet? Trekk strek.": {
   "ei fuglekasse": "hjelpe småfuglene",
   "ei brygge": "legge til med båt",
   "et bål som er slokket": "grillet mat",
   "en stubbe": "felt et tre",
   "en sti": "mange har gått"
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hvor ligger plastposen?": "under brygga~på stien/i fuglekassa",
   "Hva gjør gassen fra biler og fabrikker?": "Den gjør jorda varmere.~Den gjør vannet blått./Den lager stier.",
   "Hvilket spor hjelper dyr?": "fuglekassa~plastposen/brygga",
   "Hvem tar opp plastposen?": "læreren~barna/en fisker",
   "Hvilket spor kan skade dyra i vannet?": "plastposen~fuglekassa/stien"
  }
 },
 "G2-885": {
  "sort|Hvor skal det? Kryss av.": {
   "brusboks #no2-op-burk1": "pant~papir/matavfall",
   "konvolutt #post office/envelope": "papir~matavfall/pant",
   "brusflaske #no2-op-pet1": "pant~papir/matavfall",
   "epleskrott #no2-on-epleskrott": "matavfall~papir/pant",
   "eggeskall #no2-on-eggeskall": "matavfall~papir/pant",
   "avis #no2-on-avis": "papir~matavfall/pant",
   "gammel kladdebok #classroom/notebook": "papir~matavfall/pant"
  },
  "match|Hva kan det bli? Trekk strek.": {
   "et tomt syltetøyglass": "blyantholder",
   "en melkekartong": "potte til frø",
   "en gammel sokk": "hånddukke",
   "en skoeske": "dukkehus"
  },
  "sort|Hva gjør vi? Kryss av.": {
   "arve klær av storesøster": "bruke om igjen~bruke mindre/sortere",
   "gi bort leker du er ferdig med": "bruke om igjen~bruke mindre/sortere",
   "legge glass i glasscontaineren": "sortere~bruke mindre/bruke om igjen",
   "legge papir i papirdunken": "sortere~bruke mindre/bruke om igjen",
   "skru av vannet når du pusser tennene": "bruke mindre~bruke om igjen/sortere",
   "ta kort dusj": "bruke mindre~bruke om igjen/sortere",
   "legge matavfall for seg": "sortere~bruke mindre/bruke om igjen",
   "legge plast i plastposen": "sortere~bruke mindre/bruke om igjen",
   "slå av lyset når vi går ut": "bruke mindre~bruke om igjen/sortere",
   "kjøpe bare det du trenger": "bruke mindre~bruke om igjen/sortere",
   "låne bøker på biblioteket": "bruke om igjen~bruke mindre/sortere",
   "lage sokkedyr av en gammel sokk": "bruke om igjen~bruke mindre/sortere"
  },
  "ask|Tenk etter. Kryss av.": {
   "Hvorfor er matboks bedre enn plastpose?": "Den varer i mange år.~Den er tyngre å bære./Den smaker mer.",
   "Hva er aller best for naturen?": "å bruke færre ting~å kaste alt i samme dunk/å kjøpe alt nytt",
   "Hva gjør du med ei jakke som er for liten?": "gir den bort~legger den i papirdunken/gjemmer den",
   "Hvordan vet du hvilken dunk du skal bruke hjemme?": "Kommunen forteller det.~Jeg velger den nærmeste./Alle dunker er like.",
   "Hva skjer med papiret vi sorterer?": "Det blir til nytt papir.~Det blir gravd ned i skogen igjen./Det blir til plast."
  }
 },
 "G2-900": {
  "tf|Gjør det lufta skitten? Kryss av.": {
   "rullebrett #toys/skateboard": "nei~ja",
   "bil med eksos #no2-om-eksosbil": "ja~nei",
   "løpe #activities/running": "nei~ja",
   "ski #activities/skiing": "nei~ja",
   "røyk fra vedovnen #no2-om-vedrok": "ja~nei",
   "piggdekk på asfalt #no2-om-piggdekk": "ja~nei",
   "fabrikkpipe med røyk #no2-om-fabrikk": "ja~nei",
   "sykkel #vehicles/bicycle": "nei~ja"
  },
  "match|Hva kan vi gjøre? Trekk strek.": {
   "Veien er full av støv.": "bruke feiebil",
   "Det er tett luft i klasserommet.": "åpne vinduet",
   "Bilen står og går på tomgang.": "skru av motoren",
   "Mange kjører hver sin bil.": "ta bussen"
  },
  "match|Hva hjelper? Trekk strek.": {
   "Bilen står og går på tomgang.": "skru av motoren",
   "Veien er full av støv.": "bruke feiebil",
   "Det er tett luft i klasserommet.": "åpne vinduet",
   "Mange kjører hver sin bil.": "ta bussen"
  },
  "ask|Tenk etter. Kryss av.": {
   "Hvorfor blir lufta bedre når det blåser?": "Vinden blander og flytter støvet.~Vinden varmer lufta./Vinden stopper bilene.",
   "Når er lufta i byen ofte dårligst?": "en kald dag uten vind~en dag med mye vind fra havet/rett etter regn",
   "Hvem merker dårlig luft mest?": "folk med astma~folk som liker is/folk med briller",
   "Hva er svevestøv?": "bittesmå korn i lufta~store fnugg av snø som faller/tåke fra havet"
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hvor kommer røyken fra?": "fra vedovner~fra havet/fra skyene",
   "Hvorfor hoster Aksel?": "Han har astma.~Han har løpt for fort./Han har spist snø.",
   "Hvilken måned er det?": "januar~juli/september",
   "Når blir lufta bedre?": "dagen etter~med en gang/neste år",
   "Hva gjør lufta bedre?": "vinden fra havet~mer ved i ovnen/flere biler"
  }
 },
 "G2-751": {
  "sort|Hvilken religion hører det til? Kryss av.": {
   "halvmåne #no2-om-halvmaane": "islam~kristendom/jødedom",
   "kirke #christmas/church": "kristendom~jødedom/islam",
   "Bibelen #no2-om-bibelbok": "kristendom~jødedom/islam",
   "davidsstjerne #no2-om-davidstj": "jødedom~kristendom/islam",
   "kors #easter/cross": "kristendom~jødedom/islam",
   "Toraen #torarulle": "jødedom~kristendom/islam",
   "moské #moske": "islam~kristendom/jødedom",
   "Koranen #koranen": "islam~kristendom/jødedom",
   "synagoge #synagoge": "jødedom~kristendom/islam"
  },
  "match|Hvor møtes de? Trekk strek.": {
   "jøder": "synagoge",
   "muslimer": "moské",
   "kristne": "kirke"
  },
  "cell|Skriv ordene som mangler. Ett ord blir til overs.": {
   "kristendom – bok": "Bibelen",
   "jødedom – tegn": "davidsstjerne",
   "islam – bygg": "moské",
   "kristendom – tegn": "kors",
   "jødedom – bygg": "synagoge",
   "islam – bok": "Koranen",
   "kristendom – bygg": "kirke",
   "jødedom – bok": "Toraen",
   "islam – tegn": "halvmåne"
  },
  "tf|Er dette likt for kirka, synagogen og moskeen? Kryss av.": {
   "Folk leser i Koranen der.": "nei~ja",
   "Noen ber der.": "ja~nei",
   "Folk feirer høytider alle tre steder.": "ja~nei",
   "Alle leser i samme bok der.": "nei~ja",
   "Folk kan lære om religionen der.": "ja~nei",
   "Huset heter kirke.": "nei~ja",
   "Folk møtes der.": "ja~nei",
   "Det er kors på taket.": "nei~ja"
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Når er Miriam i synagogen?": "på lørdag~på mandag/hver kveld",
   "Hvem går i moskeen?": "Yusuf~Miriam/Johanne",
   "Hva gjør Yusuf og pappa i moskeen?": "De tar av seg skoene.~De leser i Bibelen./De tenner et lys.",
   "Hvem hører fra Toraen?": "Miriam~Yusuf/Johanne",
   "Hvem tenner lys i kirka?": "Johanne~Yusuf/Miriam"
  },
  "cell|Skriv i tabellen.": {
   "Johanne – bygg": "kirke",
   "Johanne – bok": "Bibelen",
   "Miriam – bygg": "synagoge",
   "Miriam – bok": "Toraen",
   "Yusuf – bygg": "moské",
   "Yusuf – bok": "Koranen"
  }
 },
 "G2-142": {
  "sort|Hvilket tempel er det? Se på bildene sammen. Kryss av.": {
   "bønneflagg #no2-om-bonneflagg": "buddhist~hindu",
   "tårn med mange figurer #no2-om-tempelh": "hindu~buddhist",
   "tak med svungne hjørner #no2-om-tempelb": "buddhist~hindu",
   "Ganesha #no2-om-ganesha": "hindu~buddhist",
   "en lærer som sitter stille #no2-om-buddha": "buddhist~hindu"
  },
  "match|Hva passer sammen? Trekk strek.": {
   "Ganesha #no2-om-ganesha": "elefanthode",
   "Buddha #no2-om-buddha": "sitter rolig",
   "sko #no2-om-skoav": "ved døra",
   "røkelse #no2-om-rokelse": "lukter godt"
  },
  "sort|Hvilket tempel er det? Kryss av.": {
   "Ganesha med elefanthode": "hindu~buddhist/begge",
   "en statue av en lærer": "buddhist~hindu/begge",
   "sko ved døra": "begge~hindu/buddhist",
   "folk som sitter stille og puster rolig": "buddhist~hindu/begge",
   "frukt og blomster til gudene": "hindu~buddhist/begge",
   "navnet «tempel»": "begge~hindu/buddhist",
   "bilder av flere guder": "hindu~buddhist/begge"
  },
  "fill|Hvilket ord mangler? Skriv.": {
   "Han har elefanthode: #no2-om-ganesha": "Ganesha",
   "Det lukter godt av #no2-om-rokelse": "røkelse",
   "Statuen viser #no2-om-buddha": "Buddha"
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hva har Anjali med?": "blomster og frukt~røkelse og ei gammel bok/ei klokke",
   "Hva gjør Minh etter at han har tent røkelsen?": "Han sitter stille.~Han ringer i ei stor klokke./Han går hjem alene.",
   "Hvem er Minh sammen med?": "mormor~Anjali/læreren",
   "Hvem ser Anjali på i templet?": "Ganesha~Buddha/mormor",
   "Hvor er hindutemplet?": "i Slemmestad~i Lørenskog/i Tromsø"
  }
 },
 "G2-752": {
  "tf|Skjer det i kirka? Kryss av.": {
   "folk hopper på trampoline": "nei~ja",
   "et barn blir døpt": "ja~nei",
   "noen kjøper melk": "nei~ja",
   "elever har svømmetime": "nei~ja",
   "noen kjøper sko": "nei~ja",
   "folk spiller fotball": "nei~ja",
   "noen tenner et lys": "ja~nei",
   "to blir gift": "ja~nei",
   "folk synger sammen": "ja~nei",
   "et kor holder konsert": "ja~nei"
  },
  "match|Hva brukes det til? Trekk strek.": {
   "prekestolen": "presten snakker",
   "kirkeklokka": "ringer",
   "orgelet": "spiller",
   "døpefonten": "døpe",
   "benkene": "sitte"
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hvordan er det inne i kirka?": "mørkt og stille~lyst og bråkete/vått og kaldt",
   "Hva får klassen høre til slutt?": "orgelet~kirkeklokka/en fiolin",
   "Hvem ble døpt der?": "oldefaren til Live~læreren/kateketen",
   "Hva er på døra?": "dyr og blad~røde striper/navnet til Live",
   "Hva er kirka bygd av?": "tre~murstein/glass"
  }
 },
 "G2-143": {
  "sort|Hvor hører mønsteret hjemme? Kryss av.": {
   "ruter og stjerner #no2-om-flis2": "moské~stavkirke",
   "stjerner med åtte spisser #no2-om-flis1": "moské~stavkirke",
   "bånd som er flettet #no2-om-flette": "stavkirke~moské",
   "dyr og ranker i tre #no2-om-ranke": "stavkirke~moské"
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hva gjentar seg i moskeen?": "formene~navnet på byen/lyden av ei klokke",
   "Hva er på veggene i moskeen?": "stjerner og ruter~ranker og dyr/bilder av store båter",
   "Hva brukte de på stavkirka?": "kniv~maling/saks",
   "Hva er likt?": "Begge tok lang tid.~Begge er av glass./Begge har dyr og ranker.",
   "Hvor er rankene og dyra?": "rundt døra~på golvet/på taket"
  }
 },
 "G2-620": {
  "match|Hvilken fest er det? Trekk strek.": {
   "divali #diya": "små lamper med olje",
   "solfest i nord #no2-sm-solfest": "sola kommer tilbake",
   "lucia #luciakid": "en krans med lys på hodet",
   "hanukka #chanukkia": "en stake med ni lys",
   "advent #no2-on-adventslys": "fire lys, ett nytt hver søndag"
  },
  "ask|Hva vet du? Kryss av.": {
   "Hvem feirer divali?": "hinduer~jøder/kristne",
   "Når er lucia?": "13. desember~17. mai/1. januar",
   "Hvem feirer hanukka?": "jøder~hinduer/muslimer",
   "Hvor lenge varer hanukka?": "åtte dager~én dag/fire uker",
   "Når tenner kristne adventslys?": "før jul~etter jul/i påsken"
  },
  "fill|Hvilken fest er det? Skriv.": {
   "Festen med små lamper med olje: #diya": "divali",
   "Festen med en krans med lys på hodet: #luciakid": "lucia",
   "Festen med fire lys, ett nytt hver søndag: #no2-on-adventslys": "advent",
   "Festen med ett nytt lys hver kveld: #chanukkia": "hanukka"
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hvorfor tenner så mange lys om vinteren?": "Det er mørkt.~Det er for varmt inne./Lys er gratis.",
   "Hva spiser folk i Tromsø når sola kommer?": "solboller~matza/lussekatter",
   "Når kommer sola tilbake?": "i januar~i juni/i oktober"
  }
 },
 "G2-144": {
  "match|Hvem er det? Trekk strek.": {
   "Rama": "prinsen",
   "Ravana": "ti hoder",
   "Sita": "tatt til øya",
   "Hanuman": "hjelperen"
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hvem hjalp Rama?": "Hanuman~Ravana/Sita",
   "Når kom Rama og Sita hjem?": "etter at Rama hadde vunnet~før kong Ravana tok Sita med til øya/mens Hanuman lette",
   "Hvem tok Sita med til øya?": "Ravana~Rama/Hanuman",
   "Hvor var Sita?": "på øya til Ravana~hjemme i huset hos Rama/hos Hanuman",
   "Hvorfor satte folk ut lamper?": "Det var mørkt.~Kong Ravana ville ha det slik./De skulle selge dem."
  }
 },
 "G1-025": {
  "match|Hva er på bordet til pesach? Trekk strek.": {
   "beger #no2-om-vinbeger": "druesaft",
   "matza #matza": "flatt brød",
   "bok #no2-om-bok4": "fortellingen",
   "bitre urter #no2-om-bitter": "smaker bittert"
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hvem gikk til farao?": "Moses~alle slavene/et barn",
   "Hva fikk ikke slavene?": "bestemme selv~arbeide for farao/snakke",
   "Hvorfor fikk ikke brødet heve?": "De måtte skynde seg.~Det var for kaldt i Egypt./De hadde ikke mel.",
   "Hvordan endte det?": "De ble fri.~De ble værende./Farao ble med dem.",
   "Hvem var farao?": "kongen i Egypt~broren til Moses/en slave"
  },
  "ask|Hva vet du? Kryss av.": {
   "Hvem stiller fire spørsmål ved bordet?": "et barn~farao/naboen",
   "Hvorfor har matza ikke gjær?": "De måtte dra fort.~Noen hadde glemt hele oppskriften./De likte ikke brød."
  }
 },
 "G1-024": {
  "sort|Hører det til den kristne høytida eller til ferien? Kryss av.": {
   "gå til gudstjeneste": "høytida~ferien",
   "løse påskekrim": "ferien~høytida",
   "minnes måltidet med vennene": "høytida~ferien",
   "fortelle om Jesus på korset": "høytida~ferien",
   "spise appelsin i sola": "ferien~høytida",
   "grille pølser i snøen": "ferien~høytida",
   "gå på ski": "ferien~høytida",
   "synge påskesalmer": "høytida~ferien",
   "ake i bakken": "ferien~høytida"
  },
  "match|Hva skjedde? Trekk strek. Spør læreren om navnene på dagene.": {
   "første påskedag #no2-sm-paske4": "graven er tom",
   "palmesøndag #no2-sm-paske1": "rir inn i byen",
   "skjærtorsdag #no2-sm-paske2": "spiser med vennene",
   "langfredag #no2-sm-paske3": "dør på korset"
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hva hilste folk Jesus med?": "palmegreiner~røde og hvite flagg/lamper",
   "Hva skjedde på langfredag?": "Jesus døde på korset.~Jesus red inn i byen./Jesus spiste sammen med vennene.",
   "Hva fant kvinnene ved graven?": "Den var tom.~Den var låst./Der sto vennene og ventet.",
   "Når spiste Jesus med vennene sine?": "på torsdag~på mandag/på søndag",
   "Hvem spiste Jesus sammen med?": "vennene sine~kongen i byen/soldatene"
  }
 },
 "G2-032": {
  "tf|Passer det med regelen? Kryss av.": {
   "Jeg tar den beste plassen uten å spørre.": "nei~ja",
   "Jeg later som jeg ikke hører den som spør om hjelp.": "nei~ja",
   "Jeg ler når noen faller.": "nei~ja",
   "Jeg spør den som står alene.": "ja~nei",
   "Jeg hvisker om en i klassen.": "nei~ja",
   "Jeg låner bort viskelæret mitt.": "ja~nei",
   "Jeg sier unnskyld når jeg har dultet borti noen.": "ja~nei",
   "Jeg venter på tur.": "ja~nei"
  },
  "match|Hva kan du gjøre? Trekk strek.": {
   "Noen har mistet matpakka.": "dele",
   "Noen får ikke være med i leken.": "spørre",
   "Noen slet hardt og klarte det.": "si noe fint",
   "Noen er ny i klassen.": "vise hvor ting er"
  },
  "ask|Tenk etter. Kryss av.": {
   "Du liker klemmer. En annen liker det ikke. Hva gjør du?": "Jeg spør først.~Jeg klemmer likevel, for klemmer er fint./Jeg blir sint.",
   "Hvorfor kalles regelen gylden?": "Den er verdifull for mange.~Den er skrevet med gull i alle bøker./Den er ny i år.",
   "Hva handler alle setningene om?": "hvordan andre har det~hvordan vi kan vinne over andre/å være alene"
  }
 },
 "G2-979": {
  "tf|Er det en grunn i setningen? Kryss av.": {
   "Sommeren er best.": "nei~ja",
   "Jeg liker vinteren, fordi jeg kan gå på ski.": "ja~nei",
   "Vi bør lese mer.": "nei~ja",
   "Vi bør dele, fordi da får alle litt.": "ja~nei",
   "Jeg vil ha hund!": "nei~ja",
   "Vi bør gå ut, fordi vi trenger frisk luft.": "ja~nei",
   "Det er bare sånn.": "nei~ja",
   "Jeg vil ha katt, fordi den er god å klappe.": "ja~nei"
  },
  "tf|Hører du på den andre? Kryss av.": {
   "Jeg er uenig, fordi jeg tenker noe annet.": "ja~nei",
   "Jeg gidder ikke å høre på deg.": "nei~ja",
   "Hva mener du med det?": "ja~nei",
   "Du er dum som mener det.": "nei~ja",
   "Hold munn!": "nei~ja",
   "Det hadde jeg ikke tenkt på.": "ja~nei",
   "Kan du si litt mer?": "ja~nei",
   "Ingen bryr seg om hva du synes.": "nei~ja"
  },
  "match|Hvilken grunn passer? Trekk strek.": {
   "Vi bør lese hver dag,": "bli flinkere",
   "Vi bør ha lengre friminutt,": "rekker lite lek",
   "Vi bør rydde etter oss,": "andre bruker rommet",
   "Vi bør ha hjelm på sykkel,": "beskytte hodet"
  },
  "tf|Hører de på hverandre? Kryss av.": {
   "Jeg gidder ikke å høre på deg.": "nei~ja",
   "Hva mener du med det?": "ja~nei",
   "Jeg er uenig, fordi jeg tenker noe annet.": "ja~nei",
   "Du er dum som mener det.": "nei~ja",
   "Kan du si litt mer?": "ja~nei",
   "Ingen bryr seg om hva du synes.": "nei~ja",
   "Det hadde jeg ikke tenkt på.": "ja~nei",
   "Hold munn!": "nei~ja"
  },
  "ask|Hva står det? Kryss av.": {
   "Hvordan viser Tiril at hun hører etter?": "Hun sier noe om det han sa.~Hun later som hun ikke hører det./Hun går sin vei.",
   "Er Tiril og Ismail enige?": "nei~ja/det står ikke",
   "Hvilket ord viser at det kommer en grunn?": "fordi~klassen/sier",
   "Hvem ga en grunn?": "begge to~bare Tiril/ingen av dem"
  }
 },
 "G2-748": {
  "tf|Er det sant? Kryss av.": {
   "Alle i klassen skal bli hørt.": "ja~nei",
   "En som bruker rullestol, er like mye verdt som en som går.": "ja~nei",
   "Den som løper fortest, er mest verdt.": "nei~ja",
   "Barn og voksne er like mye verdt.": "ja~nei",
   "Bare de som snakker norsk hjemme, skal bli hørt.": "nei~ja",
   "Bare noen skal få være med.": "nei~ja",
   "De med dyre klær er mer verdt.": "nei~ja",
   "Alle barn har rett til å leke.": "ja~nei"
  },
  "match|Hva kan klassen gjøre? Trekk strek.": {
   "Farah kan bare litt norsk ennå.": "vise og peke",
   "Leo bruker rullestol.": "lek for alle",
   "Emil trenger mer tid.": "vente",
   "Nora ser ikke tavla.": "sitte foran"
  },
  "tf|Er det rettferdig? Kryss av.": {
   "Alle får en tur på huska.": "ja~nei",
   "Bare guttene får spille ball.": "nei~ja",
   "Den som ser dårlig, får sitte foran.": "ja~nei",
   "Alle får stemme, og stemmene teller likt.": "ja~nei",
   "Vi trekker lodd om hvem som begynner.": "ja~nei",
   "Den som er ny, får ikke være med.": "nei~ja",
   "Den største får alltid mest kake.": "nei~ja",
   "Jentene må rydde alene.": "nei~ja"
  },
  "ask|Tenk etter. Kryss av.": {
   "Hva er likt for alle mennesker?": "Vi er like mye verdt.~Vi er like høye når vi blir voksne./Vi liker det samme.",
   "Når er noe rettferdig?": "når alle får det de trenger~når den sterkeste i klassen bestemmer/når jeg får mest",
   "En i klassen sier: «Du er for liten til å leke her.» Hva gjør du?": "Jeg sier: Alle får være med.~Jeg ler, for det er jo bare en spøk./Jeg går min vei.",
   "Emil bruker lengre tid enn deg på regnestykkene. Hva betyr det?": "bare at han trenger mer tid~at han er mindre verdt enn de som er raske/at han er lat",
   "Alle fikk sko i størrelse 30. Er det rettferdig?": "Nei, føttene er ulike.~Ja, for da fikk alle akkurat det samme./Ja, sko er sko.",
   "Farah kan tre språk, men bare litt norsk. Hva er sant?": "Hun kan mye.~Hun kan nesten ingenting ennå./Hun kan ikke være med.",
   "Ida mente noe da alle andre var stille. Hva viste hun?": "mot~at hun ville bestemme alt/at hun var trøtt",
   "Nora får sitte foran fordi hun ser dårlig. Er det urettferdig?": "Nei, hun trenger det.~Ja, alle må sitte like langt fra tavla./Ja, hun er heldig."
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hvorfor ser Mats ned i bakken?": "Han blir valgt sist.~Han har mistet en lapp./Han er på det raskeste laget.",
   "Hva er bra med lapper?": "Alle har like stor sjanse.~De raskeste kan velge sine venner./Ingen får spille.",
   "Hva gjør læreren når Ida spør?": "Læreren er enig.~Læreren går ut./Læreren sier nei.",
   "Hva foreslår Ida?": "å trekke lapper~å spille alene/å velge Mats sist"
  }
 },
 "G2-750": {
  "ask|Hva føler de? Kryss av.": {
   "Faren ser sønnen komme. Hva føler han?": "Han er glad.~Han er redd./Han er sjalu.",
   "Sønnen har brukt opp pengene. Hva føler han?": "Han angrer.~Han er stolt./Han kjeder seg.",
   "Sønnen er sulten og alene. Hva gjør han?": "Han går hjem.~Han drar lenger bort./Han gjemmer seg."
  },
  "ask|Hva vet du? Kryss av.": {
   "Hva vil fortellingen si?": "Hjelp den som trenger det.~Hjelp bare dem du kjenner fra før./Gå helst alene.",
   "Hvem hjalp mannen?": "samaritanen~røverne/de to som gikk forbi",
   "Hva gjorde de to første?": "De gikk forbi.~De stelte sårene./De ropte på hjelp."
  },
  "ask|Hva står det i teksten? Kryss av.": {
   "Hvorfor var det få som likte Sakkeus?": "Han tok for mye penger.~Han var for høy./Han var ny i byen.",
   "Hvorfor klatret Sakkeus opp i treet?": "Han ville se.~Han ville plukke frukt./Han gjemte seg for Jesus.",
   "Hva var jobben til Sakkeus?": "Han krevde inn skatt.~Han bygde hus./Han var fisker.",
   "Hva ville Jesus?": "besøke Sakkeus~ta pengene hans/sende ham bort",
   "Hva ville Sakkeus gjøre etterpå?": "betale tilbake~ta mer penger/flytte fra byen"
  }
 }
};
const SEQ = {
 "G2-698": [
  [
   "bjørkeblad #bjorklov",
   "larve #no2-op-larv",
   "kjøttmeis #talgoxe-holk"
  ],
  [
   "gress #no2-oy5-herbe",
   "markmus #no2-on2-veldmuis",
   "ugle #forest creatures/owl"
  ],
  [
   "urter #no2-op-planta",
   "hare #hare",
   "gaupe #gaupe"
  ],
  [
   "bjørk #bjork",
   "elg #algko",
   "ulv #forest creatures/wolf"
  ],
  [
   "granfrø #grankotte",
   "ekorn #ekorre",
   "hauk #birds 2/hawk"
  ]
 ],
 "G2-800": [
  [
   "Gjør hendene våte først.",
   "Så tar du såpe.",
   "Etterpå gnir du overalt, også mellom fingrene.",
   "Skyll av såpa.",
   "Til slutt tørker du hendene."
  ]
 ],
 "G3-716": [
  [
   "kornet vokser #getreide-waechst",
   "skurtreskeren høster #maehdrescher",
   "mølla lager mel #no2-om-mel",
   "brødet er stekt #bakery/bread"
  ],
  [
   "Bonden sår kornet om våren.",
   "Så vokser kornet hele sommeren.",
   "Når det er gult og modent, blir det høstet.",
   "Mølla maler kornet til mel.",
   "Bakeren blander melet til en deig.",
   "Til slutt blir brødet stekt i ovnen."
  ]
 ],
 "G2-123": [
  [
   "kua blir melket #no2-sm-melking",
   "tankbilen henter melka #no2-sm-melkebil",
   "meieriet varmer opp melka #no2-sm-meieri",
   "melka er i kartong #mjolkpaket"
  ],
  [
   "Først blir kua melket.",
   "Så kjører tankbilen melka til meieriet.",
   "Der har de løpe i melka, og den blir tykk.",
   "Etterpå skiller de ostemassen fra mysa.",
   "Mysa blir kokt med fløte til den er brun.",
   "Til slutt får vi brunost."
  ]
 ],
 "G2-134": [
  [
   "skrell #no2-om-gulrotskrell",
   "skjær i biter #no2-om-sskjaer",
   "la det koke #no2-om-skok",
   "spis #no2-om-sspis"
  ],
  [
   "Vask hendene først.",
   "Så skreller dere grønnsakene.",
   "Deretter skjærer dere dem i små biter.",
   "Nå kan bitene koke i vannet i 20 minutter.",
   "Til slutt smaker dere til med salt og øser opp."
  ]
 ],
 "G2-745": [
  [
   "Snu den øverste delen av flaska opp ned.",
   "Legg bomull i halsen på flaska.",
   "Ha sand oppå bomullen.",
   "Legg grusen øverst.",
   "Til slutt heller dere på det skitne vannet."
  ]
 ],
 "G2-682": [
  [
   "Legg et tørt papir i bunnen av glasset.",
   "Snu glasset opp ned.",
   "Så presser du glasset rett ned i vannet.",
   "Løft glasset rett opp igjen.",
   "Til slutt kjenner du på papiret."
  ]
 ],
 "G1-899": [
  [
   "vannpytt #spring/puddle",
   "tjern #no2-om-tjern",
   "innsjø #no2-om-innsjo",
   "hav #hav"
  ]
 ],
 "G2-701": [
  [
   "Tegn bilen først.",
   "Så finner du kartong, pinner og korker.",
   "Fest hjulene på pinnene etterpå.",
   "Fest pinnene med hjul under kartongen.",
   "Til slutt tester du bilen på rampen."
  ]
 ],
 "G2-694": [
  [
   "Vannet ligger i en innsjø i fjellet.",
   "Så renner det fort nedover i et rør.",
   "Vannet snurrer turbinen i kraftverket.",
   "Da blir det laget strøm.",
   "Strømmen går i ledninger til huset ditt.",
   "Til slutt lyser lampa."
  ]
 ],
 "G2-903": [
  [
   "Legg bomull i skåla.",
   "Hell litt vann på bomullen.",
   "Strø frøene oppå den våte bomullen.",
   "Sett skåla i vinduet.",
   "Etter en uke klipper du karsen."
  ]
 ],
 "G2-601": [
  [
   "humla lander på blomsten #no2-om-humle1",
   "pollenet fester seg i pelsen #no2-om-humle2",
   "humla flyr til en ny blomst #no2-om-humle3",
   "det blir et eple #fruits/apple"
  ],
  [
   "Humla lander på en epleblomst for å drikke nektar.",
   "Pollen fester seg i pelsen.",
   "Så flyr humla til en ny epleblomst.",
   "Litt av pollenet blir igjen i den nye blomsten.",
   "Da kan blomsten bli til et eple."
  ]
 ],
 "G2-757": [
  [
   "samle inn ting #no2-sm-lopp1",
   "selge tingene #no2-sm-lopp3",
   "telle pengene #no2-sm-lopp4"
  ]
 ],
 "G2-810": [
  [
   "Jon ødelegger tårnet til Mina.",
   "Mina blir lei seg og sier fra.",
   "Så sier Jon unnskyld.",
   "De bygger et nytt tårn sammen."
  ]
 ],
 "G2-816": [
  [
   "Først lar du være å svare.",
   "Så tar du et bilde av skjermen.",
   "Etterpå viser du bildet til en voksen.",
   "Til slutt blokkerer dere den som skrev."
  ]
 ],
 "G2-680": [
  [
   "Vent til bussen står helt stille.",
   "Gå på og vis kortet.",
   "Sett deg og ta på beltet.",
   "Trykk på stoppknappen før holdeplassen din.",
   "Gå av og vent til bussen har kjørt."
  ]
 ],
 "G2-685": [
  [
   "Alarmen går. Du slipper alt du har i hendene.",
   "Klassen stiller seg på rekke ved døra.",
   "Alle går rolig ut. Ingen løper.",
   "Dere stiller dere på møteplassen.",
   "Til slutt teller læreren alle."
  ]
 ],
 "G2-686": [
  [
   "Si hva som har skjedd.",
   "Så sier du hvor du er.",
   "Deretter sier du hva du heter.",
   "Til slutt venter du til de sier at du kan legge på."
  ]
 ],
 "G2-911": [
  [
   "i går",
   "i dag",
   "i morgen"
  ],
  [
   "i fjor",
   "i år",
   "neste år"
  ],
  [
   "forrige uke",
   "denne uka",
   "neste uke"
  ],
  [
   "da du var baby",
   "nå",
   "når du blir voksen"
  ],
  [
   "i går kveld",
   "i dag",
   "i morgen kveld"
  ]
 ],
 "G2-912": [
  [
   "1950: Marte blir født",
   "1957: begynner på skolen",
   "1970: får sin første jobb",
   "1980: får sønnen Per"
  ],
  [
   "1940: Knut blir født",
   "1947: begynner på skolen",
   "1958: blir fisker",
   "1970: kjøper en egen båt"
  ],
  [
   "1950: Astrid blir født",
   "1957: begynner på skolen",
   "1970: flytter til Bergen",
   "1982: blir lærer"
  ],
  [
   "1960: Hassan blir født",
   "1967: begynner på skolen",
   "1982: flytter til Norge",
   "1990: åpner en butikk"
  ],
  [
   "1960: Berit blir født",
   "1967: begynner på skolen",
   "1981: blir sykepleier",
   "1991: får datteren Eva"
  ]
 ],
 "G2-754": [
  [
   "bytte varer #byteshandel",
   "veie sølv #no2-om-veiesolv",
   "sedler og mynter #no2-om-seddel",
   "betale med mobilen #no2-om-mobilbetal"
  ]
 ],
 "G2-618": [
  [
   "#no2-om-sted1",
   "#no2-om-sted2",
   "#no2-om-sted3"
  ]
 ],
 "G3-736": [
  [
   "lyspæra, 1879 #no2-om-paere",
   "flyet, 1903 #no2-om-fly1903",
   "ostehøvelen, 1925 #no2-om-ostehovel",
   "mobilen, 1973 #no2-om-mobil1973"
  ],
  [
   "telefonen, 1876 #no2-om-telefon1876",
   "flyet, 1903 #no2-om-fly1903",
   "ostehøvelen, 1925 #no2-om-ostehovel",
   "mobilen, 1973 #no2-om-mobil1973"
  ],
  [
   "telefonen, 1876 #no2-om-telefon1876",
   "lyspæra, 1879 #no2-om-paere",
   "flyet, 1903 #no2-om-fly1903",
   "mobilen, 1973 #no2-om-mobil1973"
  ],
  [
   "telefonen, 1876 #no2-om-telefon1876",
   "lyspæra, 1879 #no2-om-paere",
   "flyet, 1903 #no2-om-fly1903",
   "ostehøvelen, 1925 #no2-om-ostehovel"
  ],
  [
   "telefonen, 1876 #no2-om-telefon1876",
   "lyspæra, 1879 #no2-om-paere",
   "ostehøvelen, 1925 #no2-om-ostehovel",
   "mobilen, 1973 #no2-om-mobil1973"
  ],
  [
   "telefonen, 1876 #no2-om-telefon1876",
   "lyspæra, 1879 #no2-om-paere",
   "flyet, 1903 #no2-om-fly1903",
   "ostehøvelen, 1925 #no2-om-ostehovel",
   "mobilen, 1973 #no2-om-mobil1973"
  ]
 ],
 "G2-140": [
  [
   "plukkes grønne #no2-sm-banan1",
   "reiser med skip #no2-sm-banan2",
   "blir gule på lager #no2-sm-banan3",
   "ligger i butikken #no2-sm-banan4"
  ],
  [
   "Bomullen blir plukket i India.",
   "Så blir den spunnet til tråd og vevd til stoff.",
   "I Bangladesh syr noen stoffet til ei T-skjorte.",
   "Skipet frakter skjorta over havet.",
   "Til slutt henger den i en butikk i Norge."
  ],
  [
   "Bananene vokser på en gård i Ecuador.",
   "De blir plukket mens de er grønne.",
   "Så går de med skip over havet.",
   "På et lager i Norge blir de gule.",
   "Til slutt ligger de i fruktdisken."
  ],
  [
   "Laksen vokser i en merd i fjorden.",
   "Så blir den slaktet og pakket i is.",
   "En lastebil kjører kassene til flyplassen.",
   "Flyet tar laksen til et annet land.",
   "Til slutt lager en kokk mat av den."
  ]
 ],
 "G2-676": [
  [
   "blyant, 8 kr #classroom/pencil",
   "lekebil, 35 kr #toys/car",
   "bok, 60 kr #classroom/book"
  ],
  [
   "viskelær, 12 kr #classroom/eraser",
   "kortstokk, 25 kr #toys/cards",
   "drage, 80 kr #toys/kite"
  ],
  [
   "viskelær, 12 kr #classroom/eraser",
   "kortstokk, 25 kr #toys/cards",
   "ball, 45 kr #toys/ball"
  ],
  [
   "blyant, 8 kr #classroom/pencil",
   "lekebil, 35 kr #toys/car",
   "drage, 80 kr #toys/kite"
  ],
  [
   "viskelær, 12 kr #classroom/eraser",
   "lekebil, 35 kr #toys/car",
   "drage, 80 kr #toys/kite"
  ],
  [
   "blyant, 8 kr #classroom/pencil",
   "kortstokk, 25 kr #toys/cards",
   "ball, 45 kr #toys/ball"
  ],
  [
   "viskelær, 12 kr #classroom/eraser",
   "kortstokk, 25 kr #toys/cards",
   "lekebil, 35 kr #toys/car"
  ],
  [
   "blyant, 8 kr #classroom/pencil",
   "bok, 60 kr #classroom/book",
   "drage, 80 kr #toys/kite"
  ],
  [
   "viskelær, 12 kr #classroom/eraser",
   "ball, 45 kr #toys/ball",
   "bok, 60 kr #classroom/book"
  ],
  [
   "kortstokk, 25 kr #toys/cards",
   "lekebil, 35 kr #toys/car",
   "drage, 80 kr #toys/kite"
  ]
 ],
 "G2-835": [
  [
   "Først bestemmer klassen hva de skal selge.",
   "Så kjøper de mel, melk og smør.",
   "Etterpå baker de bollene.",
   "Til slutt teller klassen pengene."
  ],
  [
   "Først bestemmer klassen hva de skal selge.",
   "Så kjøper de mel, melk og smør.",
   "Etterpå baker de bollene.",
   "Da bollene er ferdige, kommer kundene og kjøper.",
   "Til slutt teller klassen pengene."
  ]
 ],
 "G2-906": [
  [
   "Først spør du hjemme om det er greit.",
   "Så vasker du tingen og tar den med.",
   "På byttedagen legger alle tingene på bordene.",
   "Til slutt rydder dere bordene sammen."
  ],
  [
   "Først spør du hjemme om det er greit.",
   "Så vasker du tingen og tar den med.",
   "På byttedagen legger alle tingene på bordene.",
   "Dere blir enige og bytter.",
   "Til slutt rydder dere bordene sammen."
  ]
 ],
 "G2-620": [
  [
   "divali, oktober eller november",
   "første søndag i advent, omkring 1. desember",
   "lucia, 13. desember",
   "julaften, 24. desember"
  ],
  [
   "første søndag i advent, omkring 1. desember",
   "lucia, 13. desember",
   "julaften, 24. desember",
   "soldagen i Tromsø, 21. januar"
  ],
  [
   "divali, oktober eller november",
   "lucia, 13. desember",
   "julaften, 24. desember",
   "soldagen i Tromsø, 21. januar"
  ],
  [
   "divali, oktober eller november",
   "første søndag i advent, omkring 1. desember",
   "julaften, 24. desember",
   "soldagen i Tromsø, 21. januar"
  ],
  [
   "divali, oktober eller november",
   "første søndag i advent, omkring 1. desember",
   "lucia, 13. desember",
   "soldagen i Tromsø, 21. januar"
  ]
 ],
 "G2-144": [
  [
   "Rama og Sita bor i skogen. #no2-sm-rama1",
   "Kong Ravana tar Sita med seg. #no2-sm-rama2",
   "Hanuman finner Sita på øya. #no2-sm-rama3",
   "Folk tenner lamper. De er hjemme! #no2-sm-rama4"
  ],
  [
   "Først bor Rama og Sita i skogen.",
   "En dag tar kong Ravana Sita med til øya si.",
   "Så leter Hanuman og finner henne der.",
   "Da kommer Rama og vinner over Ravana.",
   "Til slutt går de hjem, og folk tenner lamper."
  ]
 ],
 "G1-025": [
  [
   "Babyen ligger i en kurv i sivet. #no2-sm-moses1",
   "Moses snakker med farao. #no2-sm-moses2",
   "Folket går gjennom havet. #no2-sm-moses3",
   "Jøder feirer pesach i dag. #no2-sm-moses4"
  ],
  [
   "Moren til Moses la ham i en kurv i sivet ved elva.",
   "Moses vokste opp hos datteren til farao.",
   "Da han var voksen, sa Moses til farao: La folket mitt gå!",
   "Folket gikk gjennom havet og ble fri.",
   "Nå feirer jøder pesach hvert år og husker det."
  ]
 ],
 "G1-024": [
  [
   "Folk hilser Jesus med palmegreiner. #no2-sm-paske1",
   "Jesus spiser med vennene sine. #no2-sm-paske2",
   "Jesus dør på korset. #no2-sm-paske3",
   "Graven er tom. #no2-sm-paske4"
  ]
 ],
 "G2-750": [
  [
   "#bibel-sonen-1",
   "#bibel-sonen-2",
   "#bibel-sonen-3",
   "#bibel-sonen-4"
  ],
  [
   "Først går en mann alene på veien.",
   "Så slår røvere ham og tar det han har.",
   "To menn ser ham, men går forbi.",
   "En samaritan stopper og steller sårene.",
   "Til slutt tar samaritanen ham med til et herberge."
  ]
 ]
};
const PLACE = {
 "G3-712": {
  "big": "skog4",
  "at": { "buskene": [ 152, 181.6 ], "trærne": [ 26, 65.6 ], "lyng og blomster": [ 314, 189.6 ], "mosen": [ 214, 261.6 ]
  }
 },
 "G2-745": {
  "big": "filter3",
  "at": { "bomullen": [ 310, 167.6 ], "grusen": [ 310, 89.6 ], "sanden": [ 310, 129.6 ]
  }
 },
 "G1-899": {
  "big": "vannvei",
  "at": { "innsjøen": [ 126, 205.6 ], "fjorden": [ 350, 141.6 ], "elva": [ 230, 219.6 ], "bekken": [ 124, 81.6 ], "bekk": [ 124, 81.6 ], "fjord": [ 350, 141.6 ], "innsjø": [ 126, 205.6 ], "elv": [ 230, 219.6 ]
  }
 },
 "G2-696": {
  "big": "engplante",
  "at": { "roten": [ 112, 191.6 ], "bladet": [ 364, 105.6 ], "blomsten": [ 330, 45.6 ], "stilken": [ 120, 83.6 ]
  }
 },
 "G2-139": {
  "big": "stue60",
  "at": { "radioen": [ 150, 47.6 ], "telefonen": [ 410, 71.6 ], "fjernsynet": [ 354, 75.6 ], "melkeflaska": [ 76, 201.6 ], "platespilleren": [ 232, 129.6 ], "vedovnen": [ 48, 35.6 ]
  }
 },
 "G2-588": {
  "big": "landskap",
  "at": { "elva": [ 232, 143.6 ], "fjellet": [ 118, 43.6 ], "øya": [ 410, 101.6 ], "fjorden": [ 300, 211.6 ], "dalen": [ 172, 97.6 ], "skogen": [ 150, 183.6 ]
  }
 },
 "G2-028": {
  "big": "norden1",
  "at": { "Danmark": [ 150, 273.6 ], "Sverige": [ 246, 175.6 ], "Island": [ 66, 123.6 ], "Norge": [ 203, 210.6 ], "Finland": [ 304, 175.6 ]
  }
 },
 "G2-141": {
  "big": "spor",
  "at": { "brygga": [ 346, 161.6 ], "fuglekassa": [ 96, 137.6 ], "søppelet": [ 206, 181.6 ], "stien": [ 140, 175.6 ], "stubbene": [ 212, 105.6 ], "veien": [ 396, 195.6 ]
  }
 },
 "G2-752": {
  "big": "kirkerom",
  "at": { "orgelet": [ 350, 33.6 ], "prekestolen": [ 58, 71.6 ], "alteret": [ 172, 103.6 ], "døpefonten": [ 314, 97.6 ], "benken": [ 220, 211.6 ]
  }
 }
};
module.exports = { FACTS, SEQ, PLACE };
