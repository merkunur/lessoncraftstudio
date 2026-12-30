'use strict';
/** Lærernoter, dansk i 1. klasse, forløb 13-16 (Daily Teaching System, 2026-12-28). Skrevet på dansk. */
const UNDER = 'Fortæller et barn om vold eller andre overgreb, så lyt roligt, spørg ikke ud, og lov ikke at holde det hemmeligt. Skriv barnets egne ord ned, og underret straks kommunen. Pligten er din egen, også når du har talt med din leder. Peger mistanken på en forælder, er det kommunen, der taler med hjemmet, ikke dig. Er barnet i fare nu, så ring 112.';
module.exports = {
  loc: 'da',
  points: {
    // ---------- 13. Skrive egne tekster ----------
    'K:spaces-between-words': {
      title: 'Mellemrum mellem ordene',
      objective: 'Eleven skriver en sætning med mellemrum mellem ordene og ved, at nogle lange ord er ét ord.',
      routine: 'Send en hemmelig besked rundt: »duskalkiggeunderdinstol«. Når koden er knækket, ligger der en lille seddel under hver stol med et enkelt ord på. Alle finder sammen i sætninger, og ispinde bliver til mellemrum. Så går I i detaljen med sammensatte ord: En elev er »hånd«, en anden er »klæde«, og de må tage hinanden i hånden, for nu er de blevet til én ting. Prøv også »regn« og »frakke«. Skriv derefter to sætninger, hvor en finger holder pladsen.',
      note: {
        mistake: 'Mellemrummet kommer efter hvert ord undtagen de helt små: »Jeger i skole«.',
        words: '»Læg ispinden der, hvor du begynder på et nyt ord.« Om de sammensatte: »Er det en ting eller to? Én ting, ét ord.« Og til sidst: »Læs det for en, der ikke har set det før.«',
        watch: '»En rød bil« er tre ord, og »en brandbil« er to. Den forskel er god at have på plads tidligt, for den driller langt op i skolen.',
      },
    },
    '1:write-a-sentence': {
      title: 'Skriv en sætning til billedet',
      objective: 'Eleven siger, hvem der er på billedet, og hvad der sker, og skriver det som en hel sætning.',
      routine: 'Vis et billede fra en billedbog, og skriv kun »pige« under det. Klassen protesterer: Hvad laver hun? Skriv det til, ét ord ad gangen, mens de dikterer. Alle vælger nu en genstand i lokalet, der kunne være med i et billede, og siger en sætning om den til to forskellige, før de rører en blyant. Den mundtlige sætning er næsten hele arbejdet; resten er at huske den længe nok. Tæl ordene på fingrene, og skriv én finger ad gangen. Tre spørgsmål bliver hængende på tavlen: hvem, hvad gør, hvor.',
      note: {
        mistake: 'Der kommer en liste over det, man kan se: »hund, bold, træ«. Andre glemmer slutningen af sætningen undervejs. Nogle skriver den samme begyndelse hver eneste gang.',
        words: '»Sig den. Sig den igen med fingrene. Skriv den nu.«',
        watch: 'Børnestavning er fin her; ret kun, hvis eleven selv spørger, eller hvis ordet hænger på væggen. To elever kan skrive hver sin sætning til samme billede og begge have ret. Er ordkassen brugt op, må eleven finde på flere. Læs sætningerne højt til sidst, og lad klassen pege på billedet.',
      },
    },
    '1:write-about-myself': {
      title: 'Skriv om dig selv',
      objective: 'Eleven skriver nogle sætninger om, hvad den kan lide, og hvad den er god til, og bestemmer selv, hvem der må læse dem.',
      routine: 'Tre påstande om dig, og den ene er løgn: »Jeg kan ride. Jeg elsker lakrids. Jeg har sunget på et tag.« Klassen gætter. Eleverne laver to om sig selv til en makker, men begge skal være sande og må gerne være små. Skriv begyndelser op, som man kan gribe: »Jeg kan lide at …«, »Jeg er god til at …«, »Jeg vil gerne lære at …«. Så er der ro i tyve minutter. Bagefter folder alle arket, og den, der vil, lægger det i kassen til oplæsning.',
      note: {
        mistake: '»Jeg er ikke god til noget«, siger en, og en anden skriver det samme som naboen.',
        words: '»Hvad gør du, når ingen har bestemt det?« Eller fortæl, hvad du har set: »Jeg har set dig hjælpe med at binde snørebånd. Kan du skrive det?«',
        watch: 'Familie, bopæl og ferier er ikke emnet, medmindre eleven selv vælger det. ' + UNDER,
      },
    },
    '1:list-and-note': {
      title: 'Skriv en liste og en seddel',
      objective: 'Eleven skriver en liste med én ting på hver linje og en seddel med hilsen, besked og navn.',
      routine: 'Hæng en seddel på døren, før klassen kommer: »Hej 1. klasse! Jeg er i skolegården. Tag en jakke på. Hilsen« … og så mangler navnet. Hvem har skrevet den? Tal ude i solen om, hvad der skal med på en seddel. Inde igen pakker I en rygsæk til en tur med klassen, men kun det, der står på listen, må komme i. Skriv den hurtigt og uden sætninger. Næste dag er postdag: Alle skriver en seddel til en i klassen, trukket ved lodtrækning, og lægger den på stolen.',
      note: {
        mistake: 'Sedlen fortæller alt undtagen det vigtige, og modtageren må spørge alligevel.',
        words: '»Hvem skal læse den? Hvad skal personen vide eller gøre?« Til listen: »Ét ord er nok. Ny linje til næste ting.«',
        watch: 'Sørg for, at alle får en seddel; læs dem igennem, før de bliver delt ud. Den, der ikke kan stave et ord, må tegne det på listen.',
      },
    },
    '1:story-writing': {
      title: 'Min historie i tre billeder',
      objective: 'Eleven skriver en lille historie til tre billeder med en begyndelse, en midte og en slutning.',
      routine: 'Tag tre billeder med skolens tablet af en bamse, der får problemer: på vej op ad en reol, hængende i et øre, i armene på en kollega. Vis dem på tavlen, og fortæl historien i kor med »først«, »så« og »til sidst«. Hver gang nogen siger »pludselig«, dunker I i bordet. Se nu på arkets billeder to og to, og fortæl dem for hinanden to gange, før der bliver skrevet. Den, der bliver tidligt færdig, giver sin historie en titel. Dagen efter læser I dem op i en halvcirkel med læselampe og stole til publikum.',
      note: {
        mistake: 'Hvert billede får sin egen lille verden: »En pige. Vand. Støvler.« Der mangler en, der går igennem dem alle sammen. Læs den op, så hører eleven det ofte selv.',
        words: '»Hvad vil personen gerne, og hvad går galt?«',
        watch: 'Tre sætninger er en historie. Skriver en elev kun ét ord til hvert billede, så skriv sætningen sammen, og lad eleven stå for hvert andet ord. Har nogen brug for at fortælle den på et andet sprog først, så er det en god genvej. Gem den i elevens mappe med dato på.',
      },
    },
    '1:revise-and-edit-checklist': {
      title: 'Læs højt, og skriv mere',
      objective: 'Eleven læser sin tekst højt, finder ud af, hvad der mangler, og skriver mindst én sætning mere.',
      routine: 'Læs en meget kort tekst om en kage: »Jeg bagte en kage. Den var god.« Sæt dig ned. Har nogen spørgsmål? De har de sikkert! Skriv to af dem op, og svar ved at skrive videre midt i teksten med en pil. Så er det elevernes tur med en tekst fra i sidste uge. Makkeren lytter og må kun stille ét spørgsmål, som begynder med »Hvordan« eller »Hvorfor«. Først når der er kommet en sætning til, går jagten ind på store bogstaver, mellemrum og punktum, én slags ad gangen med hver sin farve.',
      note: {
        mistake: 'Eleven tror, at rettelser betyder, at det var dårligt, og visker det hele ud.',
        words: '»Det her vil jeg gerne høre mere om.« »Hvor vil du sætte det ind?« »Læs den igen med det nye i.«',
        watch: 'Viskelæderet kan blive i penalhuset; en streg over ordet viser, at der er blevet tænkt. Vælg én ting at rette pr. tekst til de elever, hvor der er mange fejl. Skriv aldrig selv i elevens tekst uden at spørge. Nu kan I tage fat på en dagbog eller klassens egen bog, hvis lysten er der. ' + UNDER,
      },
    },
    '1:keyboard-writing': {
      title: 'Skriv på tastatur',
      objective: 'Eleven finder bogstaverne på et tastatur, også æ, ø og å, og skriver en sætning med stort bogstav og mellemrum.',
      routine: 'Tegn et kæmpetastatur på asfalten med kridt. Man staver sit navn ved at hoppe fra tast til tast, og mellem to navne skal man helt ned og lande på den lange. Hvorfor står bogstaverne mon ikke i alfabetisk orden? Gæt, og lad det stå åbent. Indenfor finder alle æ, ø og å til højre på deres eget tastatur og skriver så ord, de kender fra ugen. Vis, hvordan man holder shift nede med den ene hånd, mens den anden trykker. Del maskinerne, så en læser højt, og en skriver.',
      note: {
        mistake: 'Fingeren bliver hængende, og der står »sssssol«. Mellemrum bliver enten glemt eller sat mellem hvert bogstav. Et stort bogstav bliver til en hel linje med store, når caps lock er tændt.',
        words: '»Let som en regndråbe.« »Shift er en, man holder i hånden, ikke en, man slår på.«',
        watch: 'På en tablet ligner tastaturet ikke altid arket; vis forskellen. For elever, som blyanten er en kamp for, er det her en vej til at vise, hvad de har i hovedet, og de skal have den ofte.',
      },
    },
    // ---------- 14. Læse og skrive fakta ----------
    '1:story-or-fact-text': {
      title: 'Historie eller fagtekst?',
      objective: 'Eleven siger, om en tekst er en historie eller en fagtekst, og fortæller, hvordan man kan se det.',
      routine: 'Hent ti bøger fra skolebiblioteket, og læg dem i en bunke på gulvet. I skal ikke læse dem, bare bladre: Taler dyrene? Er der fotos? Står der noget, man kan slå op? Læg dem i to stakke, og lad to elever forsvare de bøger, der er tvivl om. Så læser I to korte tekster om det samme dyr. Den ene er til at grine af, den anden kan man blive klogere af, og de har hver sin opgave. Prøv at få en tekst til at skifte stak ved at skrive én sætning om.',
      note: {
        mistake: 'En tekst om et dyr må være en fagtekst, siger nogle. Andre går efter billederne alene. Og er noget i en historie rigtigt, bliver hele historien regnet for sand.',
        words: '»Kunne det ske i virkeligheden?«',
        watch: 'Nogle bøger er begge dele, for eksempel en historie, hvor man lærer noget undervejs. Det er en god opdagelse, og de får deres egen plads mellem stakkene.',
      },
    },
    '1:info-text-key-details': {
      title: 'Læs en fagtekst om et dyr',
      objective: 'Eleven læser en kort fagtekst, finder svaret på spørgsmål i den og viser det nye, den har lært.',
      routine: 'Skriv »Det tror vi« og »Det ved vi nu« på hver sin side af tavlen. Hvad tror klassen om ræven? Alt kommer op til venstre. Læs teksten to gange, og ryk så sætningerne: Hvilke passede, hvilke må streges ud, og hvad står der slet ikke noget om? Det sidste kan I slå op bagefter. Lad eleverne finde stederne, maden og navnene med en streg i margenen, og tegn til sidst ræven, hvor alt det nye kan ses med små pile og ord til.',
      note: {
        mistake: 'Det, man vidste i forvejen, vinder over det, der står. »Ræven spiser høns« kan være rigtigt, men det er ikke svaret i denne tekst.',
        words: '»Sæt fingeren på det i teksten.« Hvis det ikke står der: »Godt spørgsmål. Hvor kan vi finde ud af det?«',
        watch: 'Kender nogen dyret fra byen eller skoven, så hør på det, når teksten er læst, ellers bliver den overdøvet.',
      },
    },
    '1:text-features': {
      title: 'Overskrift, billede og billedtekst',
      objective: 'Eleven finder overskrift, billede og billedtekst på en side og bruger dem på sin egen side.',
      routine: 'Vis en side fra en fagbog, hvor du har sat gule lapper over overskriften og billedteksten. Hvad handler den om? Tag en lap af ad gangen, og mærk, hvor meget lettere det bliver. Bagefter løber klassen på jagt i en stak gamle blade med hver sin opgave: overskrifthold, billedhold og teksthold. Klip, og byg én ny side sammen på et stort stykke pap. Den må gerne blive forkert; en overskrift om fodbold over en ko får alle til at opdage, hvad en overskrift er til for.',
      note: {
        mistake: 'Billedteksten bliver til ét ord, eller den gentager bare overskriften.',
        words: '»Overskriften siger, hvad hele siden handler om.« »Billedteksten siger, hvad jeg ser lige her.« Og ved elevens egen side: »Hvad skal jeg vide, før jeg læser?«',
        watch: 'Læs altid overskriften først, også i matematik og på plakater på gangen; så bliver det en vane. Skriver eleven en god overskrift, der ikke er den på lærersiden, er den også rigtig, når den dækker teksten.',
      },
    },
    '1:fix-up-strategies': {
      title: 'Læsetricks: lyd for lyd, prøv en anden vokallyd, læs igen',
      objective: 'Eleven opdager, når et ord ikke passer, og bruger et læsetrick for at finde det rigtige.',
      routine: 'Læs højt, og læs forkert med vilje: »Pigen tog sin rygsæk på og cyklede i skolde.« Læs videre, som om intet er sket. Der går ikke længe. Hvad skulle jeg gøre, da det lød mærkeligt? Skriv de fire tricks på fire dørmåtter af pap: lyd for lyd, en anden vokallyd, læs igen, spørg nogen. Tag dem i den rækkefølge. Læs endnu et par fejl, og lad en elev stille sig på den måtte, der hjælper. Så læser alle i deres egen bog i ti minutter og farver en ring, hver gang et trick har virket.',
      note: {
        mistake: 'Ordet bliver sprunget over, eller eleven kigger på billedet og finder på et, der kunne passe. »Spørg nogen« bliver nemt det første og eneste trick.',
        words: '»Lød det rigtigt? Hvad er det første, du kan prøve?« Tæl til fem, før du hjælper. »Du fandt det selv. Hvilket trick var det?«',
        watch: 'At rette sig selv er et tegn på god læsning og skal bemærkes højere end det at læse uden fejl. Sker det aldrig, læser eleven måske uden at forstå. Bed den så fortælle hver side, før den vender den.',
      },
    },
    '1:all-about-a-topic': {
      title: 'Skriv fakta om et dyr',
      objective: 'Eleven skriver sande sætninger om, hvordan et dyr ser ud, hvor det bor, hvad det spiser, og hvad det kan.',
      routine: 'Lav et identitetskort for skolens egen solsort: Udseende, bolig, mad, evner. Gå ud, og se på den, hvis den er der. Kortets fire felter er de samme, som eleverne nu udfylder om et andet dyr. Arbejd to og to om dyret, men skriv hver for sig. Et par bøger fra biblioteket ligger åbne på et bord, for man må ikke finde på noget i dag, og det er mærkelig svært. Hæng kortene op i hovedhøjde, og hold dyrenes dag, hvor en anden klasse kommer og læser.',
      note: {
        mistake: '»Ræven er sød« sniger sig ind mellem de sande sætninger, men det er en mening og ikke noget, man kan slå op.',
        words: '»Hvor ved du det fra?« Når der kun står ét ord: »Begynd med dyrets navn.« Er det en mening: »Kan alle se, at det er sandt?«',
        watch: 'Ordene på siden er hjælp til stavning og ikke en facitliste, der skal skrives af i rækkefølge. En elev kan skrive om et helt andet dyr, når den kan finde det i en bog.',
      },
    },
    '1:writing-tells-something': {
      title: 'Skilte og sedler: skrift, der siger noget',
      objective: 'Eleven læser korte skilte, fortæller, hvad de betyder for den, der ser dem, og skriver et selv.',
      routine: 'Gå en tur gennem skolen, og læs alt, hvad der hænger: på døre, i kantinen, ved brandslukkeren. Skriv, eller fotografér med skolens tablet. Tilbage i klassen sorterer I dem: Hvem taler skiltet til, og hvad vil det have dig til? Et skilt med to ord kan betyde en hel sætning; prøv at sige den højt. Så mangler skolen helt sikkert noget. Hvert hold finder et sted, der har brug for et skilt, og skriver det så kort, at man kan nå at læse det i løb.',
      note: {
        mistake: 'Eleven læser ordet rigtigt, men ved ikke, hvad man skal gøre. »Lukket« bliver til »der er lukket«, uden at døren får lov at være i fred.',
        words: '»Hvad gør du, når du ser det her skilt?«',
        watch: 'Vis også skoleområdets sikkerhedsskilte, for eksempel det grønne ved flugtvejen, og sig, hvad I gør, når alarmen lyder. Børn, der er nye i Danmark, har særlig glæde af skiltene fra bus, butik og svømmehal, så tag et par med, næste gang du er ude.',
      },
    },
    // ---------- 15. Ordene betyder noget ----------
    '1:opposites': {
      title: 'Modsætninger',
      objective: 'Eleven finder det ord, der betyder det modsatte, og skelner det fra et ord, der betyder det samme.',
      routine: 'I dag gør klassen det modsatte af, hvad du siger: Gå ind! Sæt jer! Vær stille! Kaos i tre minutter, og så er alle klar. Hvilke ord har slet ikke en modsætning? »Bord« har ikke. Lav så en modsætningsgang: Eleverne står i to rækker over for hinanden med hver sit ord på ryggen, og de skal finde deres partner alene ved at spørge ja og nej. Skriv parrene på tavlen, og tegn en pil med to spidser mellem dem.',
      note: {
        mistake: 'Et ord, der betyder det samme, føles rigtigt, for det hører jo sammen med det første.',
        words: '»Sig: Hvis den ikke er …, så er den …« »Er de to uenige eller venner?«',
        watch: 'Tag et par ord med, der har to modsætninger: Det modsatte af »gammel« kan være »ny« eller »ung«. Sætningen afgør det. Til flersprogede elever er tegninger af begge ord det halve arbejde.',
      },
    },
    '1:synonyms': {
      title: 'To ord for det samme',
      objective: 'Eleven finder to ord, der betyder det samme eller næsten det samme.',
      routine: 'Sæt et forbud i kraft: I dag må ingen sige »pæn« eller »god«. Hver gang det sker, siger klassen »ding«, og så må man finde et andet ord. Skriv dem op, efterhånden som de kommer: flot, dejlig, smuk, skøn. Kan man bytte dem uden videre? En dejlig dag og en dejlig suppe, ja, men en smuk suppe? Eleverne arbejder med ordkort to og to og bygger par, og kan de forklare et par, får de lov til at beholde det. Ophæv forbuddet med et brag, når I er færdige.',
      note: {
        mistake: 'Der bliver sat ring om det første ord, der passer til billedet, og så om et tilfældigt mere. Ordene »paf« og »enorm« er ukendte for mange.',
        words: '»Kan jeg sige begge to om det samme billede?« Vis »paf« med ansigtet, og lad klassen gøre det efter.',
        watch: 'Læs alle fire ord op for dem, der bruger al deres kraft på at læse dem.',
      },
    },
    '1:shades-of-meaning': {
      title: 'Fra lidt til meget',
      objective: 'Eleven ordner ord efter styrke, fra det svageste til det stærkeste.',
      routine: 'Lad tre elever gå hen over gulvet: en lister, en går, en tramper. Hvem gjorde mest? Stil dem op i rækkefølge, og lav nu det samme med stemmen, først en mumlen og til sidst et brøl. Ordene får plads på en trappe af tre stole. Prøv dem i sætninger, for der mærker man forskellen: »Det er en god idé« og »Det er en fantastisk idé«. Når det bliver svært at blive enige, afgør I det med hop: Så højt hopper vi for det ord.',
      note: {
        mistake: 'Rækken begynder i den forkerte ende. Så er tanken i orden, og det er kun tallene, der skal vendes.',
        words: '»Hvilket er mindst? Det får et ettal.« »Og hvilket kan man næsten ikke komme højere op end?« »Hvad er der så tilbage?«',
        watch: 'De forreste dele af ordene er små forstærkere: hunde-, kæmpe-, skrald-, gennem-. Når nogen opdager det, kan klassen lave sine egne. Lad det blive ved legen; det er ikke en regel, der skal læres. Brug et af ordene i dagens skrivning.',
      },
    },
    '1:words-by-category': {
      title: 'Fællesord: hvad hører sammen?',
      objective: 'Eleven samler ord i grupper, sætter et fællesord på og finder det, der ikke hører til.',
      routine: 'Tøm en rodekasse ud på gulvet, og giv hvert hold en papkasse uden navn. De fylder den med det, de synes hører sammen, og de andre gætter navnet. Skriv det på siden. En gøgeunge er en, der ligger i den forkerte rede, så byt en ting om i smug, og lad naboholdet finde den. Kan en saks ligge i to kasser? Ja, både »til at klippe med« og »ting af metal«. Fællesordene er de store kasser i sproget, og man kan sætte en lille kasse ned i en stor.',
      note: {
        mistake: 'Gruppen bliver lavet efter farve eller efter, hvad man selv har. Fællesordet bliver til »ting«.',
        words: '»Hvad er de alle sammen? Og hvem er kun på besøg?«',
        watch: 'Ordene værktøj og møbler er nye for en del, og de er værd at hænge op med billeder. Har en elev lagt en anden gruppe og kan forklare den, så skriv også dens navn på tavlen. På arket er der ét svar, der passer til fællesordet. Øv det igen, når der skal ryddes op i boldrummet.',
      },
    },
    'K:singular-plural': {
      title: 'Én og flere',
      objective: 'Eleven siger og skriver, hvad det hedder, når der er én, og når der er flere.',
      routine: 'Kast en stor terning. Vend et billedkort, og sig det rigtige: én stol, fire stole; én bog, tre bøger; ét får, fem får. Hør, hvordan ordet laver sig om! Saml dem i tre stakke på tavlen: dem, der får -e, dem, der får -er, og dem, der er noget for sig selv. Den sidste stak bliver klassens museum, og her hører mus og gæs og fødder til. Skriv de ord, der står på arket, og læs dem op med tallet foran.',
      note: {
        mistake: 'Eleven siger »gåser« eller »bøgere«, fordi eleven har opdaget en regel og bruger den på alt. Det er et godt tegn. Reglen er på plads, den har bare huller.',
        words: '»Én … to …« Vent, og lad eleven sige resten. »Den har sin egen måde. Vi sætter den på museet.«',
        watch: 'Elever med et andet sprog skal høre formen, før de kan gætte den, så sig begge former hver gang.',
      },
    },
    'K:articles': {
      title: 'En eller et?',
      objective: 'Eleven sætter en eller et foran navnet på en ting og bruger det i en sætning.',
      routine: 'Del lokalet med et reb: en-land og et-land. Hver ting fra kassen skal have en borger, der siger dens fulde navn, »en ske«, »et vindue«, og går over i det rigtige land med den. Er I i tvivl, så hør på slutningen: skeen, vinduet. Så ved I det. Hjælper det ikke, er ordbogen dommer. Lav en sang af de sværeste. Hvem bor flest i? Tæl op: En-landet er langt det største.',
      note: {
        mistake: '»En bord« hos elever, der er nye i dansk. De har ikke glemt en regel, for der findes ingen, der altid virker.',
        words: 'Sig det rigtige i en sætning, og gå videre: »Jeg sidder ved et bord.«',
        watch: 'Børn, der altid har talt dansk, hører svaret i øret og kan være lytteposter for de andre. Et ord bliver lært sammen med sit en eller et, så skriv altid begge dele på plakater og ordkort. I dialekter kan det være anderledes, og så må klassen gerne høre begge udgaver. Et par ord i skriftsproget kan også have begge.',
      },
    },
    // ---------- 16. Leg med sproget: remser, gåder og sommerfest ----------
    '1:counting-out-rhymes': {
      title: 'Okker gokker: tælleremser i skolegården',
      objective: 'Eleven siger en tælleremse i jævn takt og tæller rundt i en kreds, så hvert klap rammer én.',
      routine: 'Tag klassen med ud, og stil jer i kredse på seks. Sig »Okker gokker«, mens du peger rundt med en finger for hvert tungt slag. Den, remsen slutter på, er fanger i den næste leg. Leg den, og kom tilbage. Er det tilfældigt, hvem der bliver ude? Prøv med samme kreds tre gange, og begynd ved den samme hver gang. Det er det ikke! Tag jeres egne remser med fra andre lande og fra storesøskende på skolen, og skriv dem på en plakat ved døren til gården.',
      note: {
        mistake: 'Fingeren peger for hver stavelse i stedet for hvert slag, eller den er bagud og springer en over til sidst.',
        words: '»Klap den først. Sæt så fingeren på klappet.« »Hvem står ved stjernen? Dér begynder vi.« »En gang til, langsomt.«',
        watch: 'Er der en, der altid bliver talt ud først, så lad den stå for tællingen. Gamle remser kan indeholde ord, I ikke bruger i dag; hør dem igennem, før de kommer på plakaten.',
      },
    },
    '1:riddles': {
      title: 'Gåder: læs, gæt, og skriv din egen',
      objective: 'Eleven bruger alle spor i en gåde til at finde svaret og skriver selv en gåde med mindst to spor.',
      routine: 'Stil en gåde med ét spor: »Den har fire ben.« Tyve bud flyver gennem luften. Giv nummer to: »Man kan sidde på den.« Nu er der færre. Nummer tre: »Den gynger ikke, og den har et ryglæn.« Sådan virker det: Hvert spor lukker nogle døre. Læs og løs arkets gåder i makkerpar, og læg mærke til, hvilket spor der afgjorde det. Når eleverne skriver selv, er kravet, at svaret er hemmeligt, og at ingen kan gætte det på første linje.',
      note: {
        mistake: 'Der bliver gættet efter det første spor, og resten bliver læst som pynt. I elevens egen gåde står svaret i første sætning.',
        words: '»Passer dit svar også med det sidste spor?« Til den, der skriver: »Læs kun første linje op. Kan jeg gætte den allerede?«',
        watch: 'Hold gådeshow i ti minutter hver dag resten af ugen. Skriver en elev kun et enkelt spor, så spørg, hvad tingen gør, og hvor den er. Vittigheder tæller også, når de er skrevet, så andre kan læse dem.',
      },
    },
    '1:reading-bingo': {
      title: 'Læsebingo: læs på nye måder',
      objective: 'Eleven læser eller lytter til bøger på mange måder og steder og husker titlen på nogle af dem.',
      routine: 'Byg tre mærkelige læsepladser: under et bord med et tæppe over, bag gardinet og ude under et træ. Læs i syv minutter hvert sted, og flyt. Hvor var der bedst at læse? Vis derefter bingopladen, og læs ruderne op. I skolen kan I farve de første ringe allerede i dag, for eksempel den med at hviske eller den med remsen. Resten følger eleverne med hjem over sommeren. Skriv titler af fra bøger, I har elsket i år, og stil dem frem til den næste 1. klasse.',
      note: {
        mistake: 'Det bliver et kapløb om at få farvet hele pladen, og bogen bliver lukket efter en side.',
        words: '»Fortæl mig én ting fra den bog, du lige lukkede.«',
        watch: 'Ikke alle hjem har mange bøger, en bil eller nogen, der har tid til at læse op. Alle ringene skal kunne farves i skolen, i SFO’en eller på biblioteket, og en lydbog tæller helt lige. Fortæl om bibliotekets sommertilbud, hvis I har et. Send et par bøger med hjem i tasken til dem, der gerne vil.',
      },
    },
    '1:recite-poem': {
      title: 'Lær et lille digt udenad',
      objective: 'Eleven lærer et kort digt udenad med bevægelser og siger det højt for andre.',
      routine: 'Skriv digtet om skyen på tavlen, og læs det sammen to gange med fagter. Visk ét ord ud i hver linje, og sig det igen. Visk et par til. Til sidst står der kun prikker tilbage, og klassen siger alligevel hele digtet. Magi! Tag det med ud på gangen i små grupper, hvor man siger en linje hver. Giv det så forskellige stemmer: som en kæmpe, som et regnvejr, som noget, man siger til en, der sover. Den stemme, man vælger, er også ens eget bidrag.',
      note: {
        mistake: 'Første og sidste linje sidder fast, men midten forsvinder, når nogen kigger på en.',
        words: '»Lav bevægelsen, så kommer ordene.« Begynder eleven ikke af sig selv: »En lille …« og så stopper du.',
        watch: 'Sig det sammen med eleven, hvis den hellere vil det. Det tæller lige så meget som at stå alene.',
      },
    },
    '1:greeting-card': {
      title: 'Skriv et kort til en, du holder af',
      objective: 'Eleven vælger en hilsen, der passer til anledningen, og skriver et kort med hilsen, en sætning og sit navn.',
      routine: 'Tag en stak gamle kort med, og læs dem op uden at vise forsiden. Hvad er anledningen? Den, der gætter, må se billedet. Find derefter på anledninger, der ikke findes kort til: »Tillykke med din løse tand«, »Tak, fordi du ventede på mig«. Hver elev vælger selv en modtager. Det kan være pedellen, en kammerat, en gammel nabo eller et kæledyr. Fold karton, tegn på forsiden, skriv indeni, og aflever det, hvis det kan lade sig gøre samme dag.',
      note: {
        mistake: 'Kortet bliver flot udenpå og tomt indeni. Eller der står kun »Tillykke«, og modtageren ved ikke, hvem det er fra.',
        words: '»Hvad vil personen blive glad for at læse?« »Skriv én ting, som kun gælder for den.«',
        watch: 'Sig ikke »skriv til mor« eller »til bedsteforældre«; valget er elevens. På det svære ark skal der stå en adresse på kuverten. Brug skolens, hvis en elev ikke kender sin egen eller ikke vil skrive den.',
      },
    },
    '1:spring-party-programme': {
      title: 'Program til klassens sommerfest',
      objective: 'Eleven læser et program, finder klokkeslæt og rækkefølge i det og skriver en del af klassens eget.',
      routine: 'Hold et møde med dagsorden på tavlen. Hvad vil I vise i år: digtet, en remse, skuespillet om suppen, gåder? Skriv forslagene på sedler, og flyt rundt på dem, til rækkefølgen er god. Programmet på arket er en model, hvor man øver sig i at finde ud af, hvad der sker hvornår. Fordel opgaverne, så ingen kun ser på. Skriv plakaten og invitationen i to hold, læs korrektur for hinanden, og tag en generalprøve foran 0. klasse, før den rigtige fest.',
      note: {
        mistake: 'Klokken 17.20 bliver læst som sytten tyve uden at sige eleven noget. Rækkefølgen er det, der skal forstås.',
        words: '»Hvad kommer lige efter? Hvad er vi i gang med nu?« Til værten: »Sig, hvad der kommer, og sæt dig. Ikke mere.«',
        watch: 'Ikke alle familier kan komme på samme tidspunkt, og nogle kommer slet ikke. Sørg for, at hver elev har en voksen fra skolen, der har set den. Invitationen skal være så enkel, at eleven selv kan læse den op derhjemme.',
      },
    },
  },
};
