'use strict';
/** Lærernoter, natur/teknologi i 3. klasse, forløb 1-3: vi undersøger, feltarbejde ved sø og skov, kroppen i arbejde (Daily Teaching System, 2026-12-30). Skrevet på dansk med arkene ved siden af. */
const VAND = 'Ved vandet er I mindst to voksne, og den ene holder øje med bredden hele tiden og laver ikke andet imens.';
module.exports = {
  loc: 'da',
  points: {
    // ---------- 1. Vi undersøger: forventning, forsøg og svar (skoleuge 1-3) ----------
    '3:investigation': {
      title: 'Flyder eller synker? Min forsøgsrapport',
      objective: 'Eleven stiller et spørgsmål, skriver sin forventning, prøver det af og fortæller med ord og tegning, hvad der skete.',
      routine: 'Fyld en balje, og læg en gulerod, et stearinlys og en nøgle ved siden af. Hver ting får en afstemning, før den bliver sluppet, og resultatet står på tavlen i to spalter: det troede vi, det skete. Grin gerne af de store overraskelser, for det er dem, vi lærer af. Så vælger hver gruppe et spørgsmål fra rapporten, appelsinen eller båden af modellervoks, og skriver forventningen ned med kuglepen. Først når den står der, må gruppen hente vand. Slut med to rapporter læst højt, helst én, hvor forventningen holdt, og én, hvor den ikke gjorde.',
      note: {
        mistake: 'Eleven visker forventningen ud og skriver resultatet i stedet, fordi en god rapport efter dens mening er en, hvor man havde ret.',
        words: '»Lad det stå.« Og lidt efter: »Det var dét, du troede, og nu ved du mere.«',
        watch: 'Skrællen på appelsinen gør hele forskellen, så skræl den hel, og gem stykkerne. Klodserne til båden skal være ens og lægges forsigtigt i én ad gangen. Tør gulvet undervejs. Rapporten er årets skabelon: Hæng et tomt eksemplar op, og brug de samme fire overskrifter hver gang, I undersøger noget.',
      },
    },
    '3:fair-test-ramp': {
      title: 'Et retfærdigt forsøg: Hvor langt ruller bilen?',
      objective: 'Eleven laver et forsøg med en rampe, hvor kun højden er ændret, måler tre gange og bruger tallet i midten.',
      routine: 'To elever løber om kap, og du snyder med vilje: Den ene starter ved døren, den anden midt i lokalet. Klassen protesterer, og så har I ordet retfærdig. Byg derefter ramper af brædder og bøger i grupper på tre med hver sin opgave: én slipper, én måler, én skriver. Bilen er den samme hele vejen, gulvet også, og ingen skubber. Når alle har tre målinger for hver højde, sætter I tallet i midten på en fælles række på tavlen. Er der en gruppe, hvis tal stikker ud, så gå hen og se, hvordan de slipper bilen.',
      note: {
        mistake: 'Eleven skifter både bil og højde for at gøre det mere spændende. Bagefter kan ingen sige, hvad der fik bilen til at køre længere.',
        words: '»Hvad har I ændret? Kun det?« Spørg hver gruppe, før bilen bliver sluppet, ikke bagefter.',
        watch: 'Jeres tal bliver andre end dem i tabellen, og det skal de også. Sæt et stykke tape dér, hvor bilens forhjul står ved start. En bil, der drejer ind i bordbenet, tæller ikke; aftal på forhånd, hvad I gør med sådan en tur. Er der for få målebånd, så klip snore på to meter, og sæt et mærke for hver ti centimeter.',
      },
    },
    '3:changes-of-state': {
      title: 'Is, vand og vanddamp',
      objective: 'Eleven bruger ordene smelter, fryser, fordamper og fortættes om det rigtige, når vand skifter form.',
      routine: 'Tegn en våd cirkel på tavlen med en svamp, og lad klassen tælle, til den er væk. Hvor blev vandet af? Skriv alle forslag op uden at dømme. Tag så et par gamle solbriller op af den frysepose, de har ligget i natten over, og læg dem på katederet: Efter et minut kan man skrive med fingeren på glassene. Så giver du de fire ord et tegn med hænderne: Smelte falder sammen, fryse bliver stift, fordampe flyver op, og fortættes samler sig til dråber i luften. Leg det hurtigt i et par minutter, hvor du siger et sted i hverdagen, og klassen svarer med tegnet.',
      note: {
        mistake: 'Vandet på brillerne må være kommet med op af fryseren, tænker mange. At det kommer fra luften, lyder forkert. Dampen kan man jo ikke se.',
        words: '»Var glassene våde, da jeg tog dem op af posen?« Vent på svaret. »Hvor kan vandet så komme fra?«',
        watch: 'Koger du vand for klassen, står kedlen hos dig, og eleverne sidder to meter væk. Det hvide over tuden er allerede små dråber; dampen er dét usynlige stykke lige ved tuden. Ordet fortættes er nyt for næsten alle, så lad det stå på væggen, til vandets kredsløb kommer i december.',
      },
    },
    '3:mixing-substances': {
      title: 'Natron og eddike: Hvad sker der i glasset?',
      objective: 'Eleven blander stoffer to og to, skriver, hvad der sker, og siger, om der er kommet noget nyt.',
      routine: 'Stil fire små glas med vand foran hvert hold og et ur, alle kan se. Der er to regler: Man siger først højt, hvad man venter, og man ser på glasset i et helt minut, før man rører igen. Gå gennem blandingerne i samme takt, så hele klassen ser på det samme på samme tid. Natron og eddike kommer til sidst, for bagefter er der ingen, der kan sidde stille. Stil så klassens store spørgsmål: Hvor kommer boblerne fra, når ingen har pustet? Tal om det, mens glassene stadig hvisler.',
      note: {
        mistake: '»Saltet er væk.« Det kan ikke ses, og så regner eleven det for borte. Ligesom med en, der har gemt sig.',
        words: '»Hvordan kunne vi bevise, at det er der endnu?« Foreslår nogen at smage, så sig nej og husk forslaget til næste gang, hvor I lader vandet tørre ind.',
        watch: 'Briller på hos alle, også hos dig. Kun almindelig husholdningseddike kommer på bordet, og du hælder den op på forhånd i små bægre mærket med tape. Ingen smager på noget. Olien bliver tørret op med papir og kommer i skraldespanden, ikke i vasken, og sandet må heller ikke derned.',
      },
    },
    '3:separate-a-mixture': {
      title: 'Skil blandingen ad: clips, sand og salt',
      objective: 'Eleven vælger en måde at skille en blanding ad på og forklarer valget med det, der er forskelligt ved stofferne.',
      routine: 'En fortælling at begynde på: Pedellen har tabt en æske tegnestifter i sandkassen, og børnehaven kommer om en time. Hvad gør vi? Hold magneten bag ryggen, til nogen spørger efter den. Bagefter får hver gruppe sit glas med sand, salt og clips og fem minutter, hvor de kun må tale. De lægger redskaberne i den rækkefølge, de vil bruge dem, og en fra nabogruppen skal kunne gentage planen. Så går de i gang. Tallerkenerne med saltvand står i vinduet til næste uge med navn på.',
      note: {
        mistake: 'Filteret skal nok tage saltet også, mener eleven, som ikke skelner mellem det, der ligger i vandet, og det, der er opløst.',
        words: '»Hvad er forskellen på de to ting?« »Kan den ene noget, som den anden ikke kan?« Svaret peger på redskabet.',
        watch: 'Prøv selv magneten på jeres clips aftenen før: Mange er af messing eller plast. Filtreret vand ser rent ud, men ingen drikker det. Når vandet er tørret ind, ligger der hvide korn på tallerkenen, og så har I svaret på sidste lektions spørgsmål. Fej sandet op, før det når hen til vasken. Clipsene kan bruges igen næste år.',
      },
    },

    // ---------- 2. Feltarbejde ved søen og i skoven (skoleuge 4-7) ----------
    '3:pond-dipping-field-sheet': {
      title: 'Feltark: Smådyr i vandhullet',
      objective: 'Eleven bruger et feltark ved vandhullet, tæller de dyr, gruppen finder, og sætter dem ud igen på samme sted.',
      routine: 'Generalprøven foregår i gården med tørt net, tom bakke og en håndfuld knapper: ned langs planterne, op, tøm, tæl, ud igen. Hver elev har én opgave, og I bytter, når du klapper. Ude ved vandhullet er det de samme bevægelser, bare våde. Sæt en snor to meter fra kanten, som ingen går over uden at være kaldt frem. Mens ét hold fanger, sidder de andre med bakken på en sten og tæller i ti minutter. Hele flokken går først hjem, når dyrene er ude, og feltarket har sted, dato og vejr.',
      note: {
        mistake: 'Kun det største dyr bliver skrevet på, for de små prikker, der hopper i vandet, regner eleven for snavs.',
        words: '»Hold bakken helt stille, og tæl til tyve.« Når der er ro på vandet: »Hvad er det, der bevæger sig nu?« Så begynder de at se.',
        watch: VAND + ' Har du ingen at tage med, så hent vandet op i en spand, og hold timen i gården. Haletudser er der ikke i september, så den rubrik bliver tom; de kommer til maj, og de må slet ikke fanges. Tag aldrig en rygsvømmer med fingrene. Dæk små sår til, og vask hænder, når I er færdige. Skriv vandhullets navn på arket. Så kan I gå derhen igen til foråret og sammenligne.',
      },
    },
    '3:life-in-a-lake': {
      title: 'Livet i søen og vandhullet',
      objective: 'Eleven fortæller, hvor i søen forskellige dyr og planter lever, og hvordan deres krop passer til stedet.',
      routine: 'Rul et stykke blåt papir ned ad væggen, fra loft til gulv: Øverst er luften, så kommer overfladen, det åbne vand og nederst mudderet. Nu er det en opgang med fire etager. Læs gåder op om beboerne, for eksempel en, der har skeformet næb og står på hovedet med halen i vejret, og lad to elever ad gangen sætte et kort på den rigtige etage. De, der bor flere steder i løbet af livet, får en pil. Til sidst får arket lov til at samle, hvem der bor hvor, og hvorfor de kan.',
      note: {
        mistake: 'Alt i vand hører sammen, mener eleven, og så ender krabber og vandmænd i skovsøen. Salt eller fersk har den ikke tænkt over.',
        words: '»Er vandet dér salt eller fersk?« »Kunne den leve i det?« Lad eleven flytte kortet selv.',
        watch: 'Brug jeres egne fund fra feltarket først; det er sjovere end et billede af en gedde. Guldsmeden bor i vandet som larve og i luften som voksen, og den pil overrasker de fleste. De hurtige kan læse minibogen »Natten er odderens« på niveau H, som foregår i den samme slags vand.',
      },
    },
    '3:living-thing-id-card': {
      title: 'Et dyrs identitetskort',
      objective: 'Eleven finder de vigtige oplysninger i en kort tekst og skriver dem som stikord på et kort om dyret.',
      routine: 'Læg et bibliotekskort og et tomt skilt til en skildpadde på bordet, og spørg, hvad der altid skal stå på et kort. Klassen finder hurtigt frem til, at rækkerne er de samme for alle. Læs så en kort tekst om skildpadden højt. Hver gang I rammer et svar, rejser en elev sig og siger kun de to eller tre ord, der er brug for; siger eleven hele sætningen, summer resten som bier. Den øvelse er hele hemmeligheden. Bagefter klarer de fleste kortet alene, og hvert par læser deres højt som en tale til dyret.',
      note: {
        mistake: 'Hele sætninger skrives af, til feltet er sprængt. Eleven er bange for at miste noget. Hvilke ord der bærer, kan den ikke se endnu.',
        words: '»Hvis du skulle betale en krone for hvert ord, hvad ville du så skrive?«',
        watch: 'Kortene er skabelonen til jeres egen artssamling: Hver elev kan lave ét om et dyr fra vandhullet eller skolegården, og kortene kommer i en kasse. Har du elever, der læser langsomt, så giv dem teksten dagen før. Hugormen er fredet og bider kun, når den føler sig truet, og det må gerne siges højt.',
      },
    },
    '3:life-in-the-soil': {
      title: 'Jorden lever: Hvem bor under bladene?',
      objective: 'Eleven finder smådyr i skovjord, finder gruppen ved at tælle ben og fortæller, hvad dyrene gør ved de visne blade.',
      routine: 'Hent en spand skovbund samme morgen, med bladene øverst. På hvert bord ligger et gammelt viskestykke og en lup, og gruppen får to håndfulde. De første minutter ser det ud, som om der ikke er noget; så begynder jorden at gå. Nu gælder det ben, ikke navne: Tæl, og stil jer i det hjørne af klassen, hvor tallet hænger. Er der dyr helt uden ben, må de have et hjørne for sig selv. Slut ude ved busken, hvor spanden bliver tømt under de samme blade, som I tog af.',
      note: {
        mistake: '»Der er jo kun jord.« For eleven er jord noget dødt, man får under neglene, og ikke et sted at bo.',
        words: '»Vend ét blad om. Er det helt?« »Hvem kan have lavet hullerne?« Et gnavet blad viser mere end en lang forklaring.',
        watch: 'Dyrene skal have det fugtigt og køligt, så lad ikke viskestykket stå i solen, og læg låg på spanden. Bliver nogen bange, er det nok at holde luppen for makkeren. Vask hænder bagefter. Klassen gravede måske ting ned i skolens bed i 2. klasse. Er pindene der endnu, så grav efter resterne nu.',
      },
    },
    '3:forest-food-web': {
      title: 'Fødenettet i skoven',
      objective: 'Eleven følger pilene i et fødenet og fortæller, hvad der sker med de andre, når én art mangler.',
      routine: 'Alle får et kort om halsen, en plante eller et dyr, og I sætter jer i en rundkreds på gulvet. Garnnøglet begynder hos en busk med hyldebær og går derfra til en, der spiser den, og videre til en, der spiser dén. Når ingen kan komme længere, begynder I ved en ny plante med samme nøgle. Efter ti minutter sidder klassen i et ægte net. Nu lader solsorten sin snor falde. Alle, som mærker det slappe garn, rækker hånden op og siger, hvad de så må gøre. Saml garnet, og find de samme pile på papiret.',
      note: {
        mistake: 'Ræven dør med det samme, fordi harerne er væk, siger eleven, som har lært kæden i 2. klasse og endnu ikke ser, at et net har flere veje.',
        words: '»Kan den finde noget andet på nettet?« Følg snoren med fingeren, før du svarer selv.',
        watch: 'Pilen peger på munden. Lad planterne være flest, så der er noget at begynde med. Minibogen »Skovens hemmelige net« på niveau I handler om et andet net, det mellem svampe og træer; den er god bagefter, når ordet net sidder fast.',
      },
    },
    '3:camouflage': {
      title: 'Camouflage: Gem dig, og overlev',
      objective: 'Eleven forklarer, hvorfor et dyr er svært at få øje på ét sted og let at se et andet.',
      routine: 'På græsset ligger garn, som du har strøet, før klassen kommer ud: samme antal stykker i fire farver. I er sultne fugle, og I har ét minut. Garnet bliver sorteret i bunker på en sten, og bunkerne er allerede et diagram. Klassen vælger, hvilken farve de helst ville have på, hvis de var ormen. Gentag det på asfalten, og se, om svaret holder. Inde igen finder hver elev et sted i klassen, hvor en papirsommerfugl kan sidde lige foran alles øjne, farver den til, og resten leder.',
      note: {
        mistake: '»Den skifter bare farve.« Eleven har set en kamæleon på film og tror, at alle dyr kan det trick.',
        words: '»Det er ikke farven alene. Det er farven og stedet.« Flyt sommerfuglen til en anden væg, og lad klassen se, hvad der sker.',
        watch: 'Tæl garnet, før du strør, og tæl det igen, når I går ind, så der ikke ligger noget til fuglene. Ser en elev dårligt forskel på rød og grøn, så giv den opgaven at tælle og føre regnskab.',
      },
    },
    '3:migration-hibernation-dormancy': {
      title: 'Træk, hi og vinterdvale',
      objective: 'Eleven forklarer med eksempler, hvordan dyr klarer den danske vinter: ved at rejse, sove eller blive og holde varmen.',
      routine: 'Tre skilte hænger hvert sit sted på gangen: rejser, sover, bliver. Du siger et dyr, og klassen går hen til det skilt, de tror på; begynd med storken, gråspurven og bien. Dér, hvor de er uenige, bliver der snakket, inden du svarer. Så prøver I at være i dvale: Ti stille, luk øjnene, og tæl jeres åndedrag i et minut. En hasselmus i dvale trækker vejret ganske få gange i minuttet. Sådan sparer man mad. Læs minibogen »Hvorfor flyver gæs på skrå?« på niveau I højt til sidst, og se efter gæs på vej mod syd.',
      note: {
        mistake: 'Fuglene flyver væk, fordi de fryser, tror eleven, og så giver det ingen mening, at gråspurven bliver her hele vinteren.',
        words: '»Hvad spiser den?« »Er der noget af det i januar?« Når maden er væk, forstår man rejsen.',
        watch: 'Finder børnene et pindsvin eller en flagermus i vinterens løb, skal den ligge i fred: At vågne koster kræfter, som den ikke har råd til. En bunke blade bag cykelskuret er en god gave til skolens pindsvin; spørg pedellen, om den må blive liggende. Kig efter viber og stære på markerne nu, for de samler sig i flokke.',
      },
    },

    // ---------- 3. Kroppen i arbejde: knogler, puls og lunger (skoleuge 8-11) ----------
    '3:skeleton-muscles': {
      title: 'Skelettet og musklerne',
      objective: 'Eleven nævner knogler, led og muskler på sin egen krop og forklarer, hvordan musklerne bøjer og strækker armen.',
      routine: 'Drik vand med stive arme! Alle prøver med et tomt krus, og det gør alle kun én gang. Så ved vi, hvad et led er godt for. Gå kroppen igennem fra tæerne og op: Find et sted, der kan bøjes, og sig stop. Til sidst lægger I hånden på maven, spænder den og slapper af igen, for muskler er der også dér. En lille gruppe tegner omridset af en frivillig på en rulle papir, og resten kommer op med knogler af hvidt papir og lægger dem, hvor de selv kan mærke dem.',
      note: {
        mistake: 'Knogler er tørre og døde som pinde i en skov, tror mange, for de har kun set dem på museum eller i hundens skål.',
        words: '»Hvordan kan et brækket ben blive helt, hvis det er dødt?«',
        watch: 'Alle mærker på sig selv, aldrig på hinanden, og ingen krop bliver målt eller sammenlignet. Har et barn en krop, der bevæger sig anderledes, så tal om, hvad hvert led gør, og ikke om det, der mangler. Modellen til omridset melder sig selv og har alt tøj på. Papirskelettet bliver hængende, til forløbet er slut.',
      },
    },
    '3:model-of-an-arm': {
      title: 'En arm af pap: Sådan trækker musklerne',
      objective: 'Eleven bygger en model af en arm og viser med snorene, hvilken muskel der trækker, når armen bliver bøjet og strakt.',
      routine: 'Vis din færdige paparm, og lad den vinke. Hvordan kan den det? Klassen må kun se, ikke røre, og hvert forslag bliver prøvet på jeres egne arme. Del så strimler, splitter og to farver snor ud. Byg i takt: Du holder et trin op, alle gør det, og ingen går videre, før naboen er med. Når armene virker, siger du en kommando, for eksempel »klø dig på skulderen«, og eleverne trækker i den snor, der skal bruges, og siger dens navn. Skriv til sidst en seddel med det, modellen ikke kan.',
      note: {
        mistake: '»Så skubber musklen armen tilbage.« Det ser sådan ud, og derfor er den blå snor vigtigere end den røde.',
        words: '»Prøv at skubbe med snoren.« Den bliver bare slap, og så er sagen klar uden flere ord.',
        watch: 'Hullerne laver du hjemmefra med en syl eller en hulmaskine. Sidder splitten for stramt, kan armen ikke røre sig. En model er enklere end virkeligheden, og det er dens styrke.',
      },
    },
    '3:measure-pulse': {
      title: 'Hjertet og pulsen',
      objective: 'Eleven måler sin egen puls i ro og efter bevægelse og forklarer, hvorfor den stiger og falder.',
      routine: 'Stilhed først: Alle finder pulsen med to fingre på halsen eller håndleddet og nikker, når den er der. Det tager tid, og nogle skal have hjælp af dig. Du tager uret og siger start og stop efter femten sekunder. Gangestykket med fire regner I sammen med et opdigtet tal, for eksempel 19. Så går hele klassen en rask tur rundt om skolen, måler igen, sidder tre minutter og måler sidste gang. Hver elev har tre tal på sit eget ark, og fortællingen om dem er vigtigere end tallene.',
      note: {
        mistake: 'En høj puls er dårlig. Det tror mange, og så begynder nogen at skjule deres tal eller at skrive et pænere.',
        words: '»Hjertet gør præcis det, musklerne har bedt om.« Og bagefter: »Hvad skete der med dine egne tal?«',
        watch: 'Ingen siger sit tal højt, og ingen kommer på tavlen; tal er forskellige fra krop til krop. Et barn med hjertesygdom eller astma bestemmer selv farten eller tager tid for os andre, og det aftaler I før timen, ikke foran klassen. Tryk kun let på halsen.',
      },
    },
    '3:lungs-and-breathing': {
      title: 'Lungerne: Sådan trækker vi vejret',
      objective: 'Eleven fortæller, hvilken vej luften går til lungerne, og bruger en flaske med balloner til at forklare, hvordan den bliver suget ind.',
      routine: 'Læg begge hænder på ribbenene, og tag en dyb indånding. Er det luften, der skubber ribbenene ud, eller er det ribbenene, der trækker luften ind? Lad klassen dele sig efter det, de tror. Nu kommer flasken på bordet. En elev trækker langsomt i ballonen forneden, og ballonen indeni fylder sig, uden at nogen puster. Lad den gå rundt i små grupper, mens de andre tæller deres åndedrag i et minut, i ro og efter hop. Gå så tilbage til spørgsmålet, og stem igen.',
      note: {
        mistake: '»Jeg fylder maven med luft.« Det er jo dér, man kan se det bule ud. Lungerne sidder højere oppe, end de fleste peger.',
        words: '»Peg på dine lunger.« »Peg på din mave.« »Hvad er der imellem?« Der sidder mellemgulvet.',
        watch: 'Flasken skærer du over hjemmefra, og kanten får tape. Et barn med astma følger sit eget tempo og springer hoppene over, hvis det vil. Spørg først til latexallergi. Det er frivilligt at puste en ballon op, og stumper kommer straks i skraldespanden, så ingen får dem i munden. Astma smitter ikke, og det kan være rart for nogen, at du siger det.',
      },
    },
    '3:way-of-the-food': {
      title: 'Madens vej: fra mund til mave og videre',
      objective: 'Eleven fortæller, hvilken vej maden går gennem kroppen, og hvad der sker med den undervejs.',
      routine: 'Rul en snor på fem meter ud på gangen. Så lang er tyndtarmen hos en voksen, og den ligger foldet sammen bag navlen. Lad to elever prøve at få snoren til at ligge i en skotøjsæske. Bagefter spiller klassen fordøjelse: Fem hold er munden, spiserøret, mavesækken, tyndtarmen og tyktarmen, hver med sin lyd og bevægelse, og en rød bold er maden. Maven ælter, tyndtarmen piller små klistermærker af bolden, og tyktarmen tørrer den. Kør turen to gange, og byt pladser. Så er rækkefølgen lært, før nogen skriver den.',
      note: {
        mistake: 'Maden falder ned i en sæk og bliver liggende dér, til den skal ud. Turen gennem tarmene har eleven sprunget over.',
        words: '»Hvordan når kræfterne i maden ned i dine ben?« Spørgsmålet fører ind i tyndtarmen og videre til blodet.',
        watch: 'Der bliver fniset, og det må der gerne; ordet er afføring, og det siger du selv helt roligt. Tal om mad i almindelighed og aldrig om, hvad den enkelte har i madkassen. Vil I tygge brød for at mærke det søde, så spørg først om cøliaki, og hav en glutenfri skive til den, det gælder.',
      },
    },
    '3:outer-defence': {
      title: 'Kroppens eget forsvar',
      objective: 'Eleven fortæller, hvordan hud, snot, tårer og mavesyre holder smitte ude, og hvad man selv kan gøre for at hjælpe.',
      routine: 'Kroppen er en borg i dag. Tegn muren, porten, vandet i voldgraven og vagterne på tavlen, og lad klassen finde ud af, hvad de svarer til hos os selv. Gør derefter smitten synlig: En dråbe olie med kanel kommer på din hånd, og du giver hånd til to frivillige, som giver hånd videre. Følg kanelen, så langt den når. Vask først kun med vand, så med vand og sæbe, og lugt til fingrene. Til sidst går I på jagt i klassen efter det, mange hænder rører ved.',
      note: {
        mistake: '»Bakterier er farlige, alle sammen.« Eleven vil helst have dem væk fra huden, tarmene og hele verden.',
        words: '»De fleste gør os ikke noget, og nogle af dem arbejder for os.« Fortæl om yoghurten, som bakterier har lavet, og spørg så: »Hvem vil du helst have boende på din hånd?«',
        watch: 'Hør, om nogen ikke tåler kanel, og lad det være frivilligt at give hånd. Små sår er dagens samtale: En ren skorpe er kroppens eget plaster, og den får lov til at sidde. Ingen viser sår eller ar frem. Synes et barn, at snot er ulækkert, så fortæl, at næsen lige har reddet det fra en dag fuld af støv. Hæng ikke elevernes navne op ved en liste over, hvem der har vasket hænder.',
      },
    },
    '3:sleep-screens-play': {
      title: 'Søvn, skærm og bevægelse',
      objective: 'Eleven læser en dag som en stribe med 24 felter, regner timerne ud og laver en plan for en eftermiddag, der er god at være i.',
      routine: 'Fireogtyve elever på en række er et døgn; er I færre, må nogle stå for to timer. Du fortæller om en opdigtet kanin, der hedder Fnug: Fnug sover tolv timer, graver i tre, spiser i fem og leger resten. For hver ting sætter det rigtige antal sig ned. Klassen ser med egne øjne, hvor meget søvnen fylder. Snak så om, hvad der gør det let at falde i søvn, og hvad der gør det svært, for kaniner. Farvestriben tager hver elev derefter i ro på sin egen plads.',
      note: {
        mistake: 'Søvn er spildtid, hvor der ikke sker noget. At kroppen vokser og hjernen rydder op imens, er nyt for de fleste.',
        words: '»Hvad vil du selv gerne have mere af?« Så er det barnets plan og ikke din.',
        watch: 'Arket er barnets eget: Det bliver ikke vist frem, læst op eller sammenlignet, og du spørger ikke til tallene. Ikke alle har eget værelse eller et stille hjem. Fortæller et barn om vold eller andre overgreb, så lyt roligt, spørg ikke ud, og lov ikke at holde det hemmeligt. Skriv barnets egne ord ned, og underret straks kommunen. Pligten er din egen, også når du har talt med din leder. Peger mistanken på en forælder, er det kommunen, der taler med hjemmet, ikke dig. Er barnet i fare nu, så ring 112.',
      },
    },
  },
};
