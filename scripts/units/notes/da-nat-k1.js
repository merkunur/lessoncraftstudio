'use strict';
/** Noter til den voksne, natur i børnehaveklassen, forløb 1-3: mad, efterår og krop (Daily Teaching System, 2026-12-29). Skrevet på dansk med arkene ved siden af. */
const UNDER = 'Fortæller et barn om vold eller andre overgreb, så lyt roligt, spørg ikke ud, og lov ikke at holde det hemmeligt. Skriv barnets egne ord ned, og underret straks kommunen. Pligten er din egen, også når du har talt med din leder. Peger mistanken på en forælder, er det kommunen, der taler med hjemmet, ikke dig. Er barnet i fare nu, så ring 112.';
const GIFT = 'Har et barn smagt på en svamp, så ring straks til Giftlinjen 82 12 12 12, som er åben hele døgnet. Er barnet meget dårligt, så ring 112. Gem svampen eller resten af den.';
const KROP = 'Har et barn en krop, der bevæger sig anderledes, så tal om, hvad hvert led gør, og ikke om det, der mangler.';
module.exports = {
  loc: 'da',
  points: {
    // ---------- 1. Mad: høst, gård og fælles bord (skoleuge 1-5) ----------
    'K:harvest-festival': {
      title: 'Høst: hvor voksede maden?',
      objective: 'Barnet fortæller, om noget, vi spiser, voksede i jorden, lavt over jorden eller på et træ.',
      routine: 'Vær planter! Kryb sammen, og grav, når jeg siger jordskok; den vokser i jorden. Sæt jer på hug ved en squash, og ræk armene op i vejret ved en valnød. Når legen sidder, bytter I, så et barn finder på. Fyld derefter en kasse med muld, og gem en stor majroe med top på. Et barn trækker i toppen. Hvem ville have gættet, at der var sådan en stor en nedenunder?',
      note: {
        mistake: 'Maden kommer fra butikken, og der hænger den på et træ, også kartoflen.',
        words: '»Er der jord på den? Så ved du noget om, hvor den har boet.« »Hvem har plukket den, før den kom i kurven?«',
        watch: 'Holder skolen høstfest, så lad børnene pynte bordet med det, de har sorteret. Vask alt, før det bliver smagt på, og se på allergilisten. Ikke alle har en have, og ikke alle fejrer høst i kirken. Nogle tager måske noget med fra en altankasse.',
      },
    },
    'K:fruit-vegetable': {
      title: 'Frugt eller grøntsag?',
      objective: 'Barnet kender og nævner frugter og grøntsager og lægger dem i to grupper.',
      routine: 'Skjul en knoldselleri i et klæde, og lad den gå fra hånd til hånd. Hvordan føles den, og hvad lugter den af? Gør det samme med en kiwi. Så spørger du køkkenet, sådan som en kok ville gøre: »Kommer den i gryden til aftensmaden, eller spiser vi den, når vi vil have noget sødt?« Dæk to borde i legehjørnet, et til suppen og et til frugtsalaten, og lad kasserne med legemad finde på plads.',
      note: {
        mistake: 'Alt grønt er grøntsager. Et grønt æble eller en pære kommer så i den forkerte gruppe, og det gør guleroden også, for den er jo orange. Navnet snyder altså.',
        words: '»Skal den i suppen eller i frugtsalaten?« »Hvad siger kokken til det?« »Så er vi enige med kokken.«',
        watch: 'Tomat og agurk er frugter for en biolog og grøntsager for en kok. Ved dette bord er det kokken, der bestemmer. Minibogen »Frugt i skålen« på niveau A er nem at læse sammen. Ordene på bordene er kun til dig; børnene ser på gryden og skålen.',
      },
    },
    'K:animal-groups-homes': {
      title: 'Hvem giver dyret mad?',
      objective: 'Barnet fortæller, om et dyr bor hos mennesker eller klarer sig selv, og hvordan det kan vide det.',
      routine: 'Tag en tom foderskål med, og sæt den midt i kredsen. »Hvem får sin mad i sådan en, og hvem må finde den selv?« Nævn en papegøje i et bur, en ræv i skoven, en gås hos en landmand og et pindsvin bag garagen. Børnene lægger hånden på skålen eller peger ud ad vinduet. Kom så til det svære: Pindsvinet bor i haven, så er det vores? I legehjørnet kan bamserne flytte ind i en stald og en skov af klodser.',
      note: {
        mistake: 'Store dyr er vilde, og små og bløde er kæledyr. Så bliver en mus i skoven til et kæledyr.',
        words: '»Hvad sker der, hvis ingen giver det mad i en uge?« »Hvem lukker døren til dets hus om aftenen?«',
        watch: 'Et barn kan have mistet et kæledyr; giv plads til en sætning om det, og gå så videre. Der er børn, der er bange for hunde, og det er i orden. Kaninen kan være begge dele, så lad dem diskutere.',
      },
    },
    'K:from-the-farm-not-the-factory': {
      title: 'Fra koen til glasset',
      objective: 'Barnet fortæller i rækkefølge, hvordan mælken kommer fra koen til bordet, og nævner noget, der er lavet af mælk.',
      routine: 'Begynd med en skål havregryn. »Hvem havde den, før vi fik den?« Gå baglæns: butikken, lastbilen, møllen, marken. Et barn er marken, et andet møllen, og skålen vandrer fra barn til barn helt hjem til bordet. Prøv nu det samme med mælk, og lad børnene finde ud af, hvem der står først i rækken. Ryst til sidst lidt piskefløde i et lukket syltetøjsglas, til der ligger en klump smør.',
      note: {
        mistake: 'Kartonen er begyndelsen. Koen kommer kun med, fordi den er tegnet på siden. Der er børn, som tror, at brune køer giver kakaomælk.',
        words: '»Hvem havde den lige før?« Bliv ved, til der ikke er flere at spørge om. »Og hvem gav koen mad?« »Så er vi vist nået helt ud på marken.«',
        watch: 'Der findes drikke af havre og soja, og de er lige så rigtige i glasset. Smag kun på smørret efter et kig på allergilisten. Læs minibogen »Køer på græs« op, hvis klassen aldrig har stået ved et hegn med køer.',
      },
    },
    'K:fish-to-table': {
      title: 'Fra havnen til middagsbordet',
      objective: 'Barnet fortæller, hvem der arbejder, fra fisken er fanget, til den ligger på tallerkenen, og sætter billederne i rækkefølge.',
      routine: 'Fold en stor kutter af papir, og sæt sejl. Et lagen er havet, og sutskoene er fangsten. Derefter skal fangsten i land: En kører kassen, en lægger is på af hvide klodser, en sælger, og en steger. Lad alle bytte plads, så den, der var kok, nu trækker nettet. Hvad sker der, hvis manden med isen tager fri? Tal om det, mens sutskoene ligger der og bliver gamle.',
      note: {
        mistake: 'Fisken springer lige fra havet til panden, og alle dem, der arbejder ind imellem, bliver væk.',
        words: '»Hvem gav den til kokken?« »Og hvem gav den til fiskehandleren?«',
        watch: 'Ikke alle spiser fisk, og det skal ikke begrundes. Har I en fiskehandler i nærheden, så ring og hør, om I må komme en formiddag. Minibogen »Kutteren kommer hjem« viser det samme fra kajen. Vil I smage, så se på allergilisten først.',
      },
    },
    'K:healthy-food': {
      title: 'Mad til hver dag og mad til fest',
      objective: 'Barnet fortæller, hvilken mad kroppen har brug for hver dag, og hvilken mad man får en gang imellem.',
      routine: 'Tegn en krop i fuld størrelse på et stykke papir på gulvet. Hvad skal den bruge for at kunne løbe, vokse og tænke? Børnene klipper mad ud af tilbudsaviser og lægger det i maven. Hav en serpentin liggende. Den kommer om det, der hører til fødselsdag og fredag, og det må gerne ligge der, men der er ikke så meget af det. Tæl til sidst, hvor mange farver der er i maven.',
      note: {
        mistake: '»Du får slik, så du er usund.« Ordet hopper fra maden over på barnet. Det gør ondt på den, der fik det sagt, og lærer ingen noget om mad.',
        words: 'Sig »tit« og »en gang imellem« i stedet for godt og dårligt: »Hvad er dejligt at få tit?«',
        watch: 'Madpakkerne bliver ikke set efter og aldrig brugt som eksempel; det er de voksne, der har pakket dem. Tal ikke om at være tyk eller tynd. Mærker du, at et barn tit er sulten i skolen, så sig det til din leder, og tal med hjemmet uden andre omkring jer.',
      },
    },
    'K:shared-meal': {
      title: 'Vi dækker bord og smører rugbrød',
      objective: 'Barnet dækker en plads, smører sit eget rugbrød og beder høfligt om det, der står langt væk.',
      routine: 'Læg en dækkeserviet af papir foran hvert barn, hvor omridset af tallerken, glas, kniv og gaffel er tegnet op. Sæt tingene på deres streger. Hent brødet, og smør. »Kunne jeg få agurken?« er dagens adgangskode, og ingen rækker ind over bordet. Nogle er værter i dag, og de spørger rundt, om alle har det, de skal bruge. Bagefter vasker I op i to baljer.',
      note: {
        mistake: 'Smørret kommer i en stor klat midt på, og så går brødet i stykker. Barnet giver op og vil have hjælp. Den voksne tager så kniven, og næste gang er det lige så svært.',
        words: '»Læg kniven ned på siden, og træk.« Til den utålmodige: »Hvem sidder tættest på det, du gerne vil have?«',
        watch: 'Nogle familier spiser med hænderne eller med pinde. Lad det være med i samtalen som noget, man også kan. Spørg hjemmene i forvejen, hvad deres barn ikke må eller ikke skal have.',
      },
    },
    'K:food-allergies-keep-friends-safe': {
      title: 'Allergi: Vi passer på hinanden',
      objective: 'Barnet fortæller, at nogle bliver syge af mad, som andre godt kan tåle, og hvad man kan gøre for at passe på.',
      routine: 'Dyp hænderne i lidt mel, og giv hånd rundt i kredsen. Hvor er der mel nu? Så let kommer noget fra den enes mad over på den andens tallerken. Bamsen inviterer til fest, og hans gæst Kanin bliver syg af gulerod. Hvad skal der på bordet? Lad børnene planlægge hele festen, så ingen skal sidde og se på, mens de andre spiser. Vask hænder til sidst, og se melet forsvinde.',
      note: {
        mistake: 'Allergi betyder, at man ikke kan lide det. Så er det bare om at smage en lille bitte bid.',
        words: '»Han kan godt lide det, men hans krop kan ikke tåle det.« »Og hvor meget skal der til? En krumme.«',
        watch: 'Er der hvedeallergi i klassen, så brug kartoffelmel. Tal med barnet og hjemmet først, og nævn aldrig nogen ved navn. Du skal vide, hvor medicinen ligger, og hvem der ringer. Får et barn svært ved at trække vejret, så brug barnets medicin, og ring 112.',
      },
    },

    // ---------- 2. Efterår: skov, træ og dyr (skoleuge 6-10) ----------
    'K:autumn-finds-sort': {
      title: 'Skovtur: Vi samler, sorterer og fortæller',
      objective: 'Barnet samler ting i naturen, lægger dem i bunker, der hører sammen, og fortæller, hvad der er ens i bunken.',
      routine: 'Alle får en æggebakke med seks huller, og i hvert hul skal der ligge noget, der ikke ligner resten. Gå ud på skolens grønne område eller i den nærmeste skov. Tilbage på skolen hælder I det hele ud på et lagen. »Hvordan kan vi lægge det i to bunker?« Tag imod alt: hårdt og blødt, stort og småt, det man kan rasle med. Den anden dag bliver bunkerne til blad, kogle og frø, og de sidste ting får lov at hedde »noget andet«.',
      note: {
        mistake: 'Alt brunt og hårdt havner i samme bunke, for barnet ser på farven og ikke på, hvad tingen er.',
        words: '»Ryst den. Kig ind mellem skællene. Hvad gemmer der sig?« »Er du i tvivl? Så lægger vi den for sig selv.« »Hvad skal vi kalde bunken?«',
        watch: 'Vis med armen, hvor langt væk man må være, og tæl børnene, hver gang I går videre. Intet fra jorden kommer i munden, og alle vasker hænder bagefter. Skriv til hjemmene samme dag, at de skal lede efter flåter om aftenen. En brækket kogle er lige så god som en hel.',
      },
    },
    'K:our-tree-through-the-year': {
      title: 'Vores træ: fire besøg på et år',
      objective: 'Barnet kender klassens træ, tegner det, som det ser ud i dag, og fortæller, hvad der kommer efter efteråret.',
      routine: 'Find et løvtræ, I kan nå til fods, og giv det et navn. Hils på det: Læg kinden mod barken, og led efter en myre. Bind et rødt bånd om en gren i børnehøjde, for den gren vil I kende igen. Den anden dag laver fire børn træet om. Et har hænderne lukket som knopper, et breder grønne fingre ud, et drysser blade af papir, og et står helt bart. Klassen stiller dem på række, som året går, og begynder med i dag.',
      note: {
        mistake: 'Et træ uden blade er dødt, tror mange, så vinterbilledet bliver til det sidste i rækken.',
        words: 'Rør ved spidsen af en gren: »Mærk her. I den lille knop ligger næste års blade og venter.« »Hvad tror du, det gør, mens vi holder ferie?«',
        watch: 'Sæt de næste tre besøg i kalenderen nu, et i december, et i marts og et i maj. Tag et billede fra det samme sted hver gang, og tag det af træet, ikke af børnene.',
      },
    },
    'K:seasons': {
      title: 'De fire årstider',
      objective: 'Barnet siger de fire årstider i rækkefølge og fortæller noget, man gør eller ser i hver af dem.',
      routine: 'Lav fire hjørner i gymnastiksalen. Råb en ting, man gør: skovle sne, rive blade sammen, løbe gennem vandsprederen, lede efter de første grønne spirer. Børnene løber hen i det hjørne, hvor det hører til, og gør det med kroppen, til trommen stopper. Den anden dag gemmer du trommen og stiller dig bare midt på gulvet. »Jeg går fra hjørne til hjørne, som året går. Hvor skal jeg hen nu?« Når I når rundt, begynder I forfra, for det gør året også.',
      note: {
        mistake: 'Efter vinter kommer sommer, og foråret bliver sprunget over, fordi det er sværest at have et billede af.',
        words: 'Bind årstiden til noget, barnet har prøvet: »Da du fik nye gummistøvler på, var der så blade på træerne?«',
        watch: 'Børn, der har boet i et andet land, kan kende to årstider i stedet for fire; det er en god ting at høre om. Tal ikke om feriebilleder, men om det, I kan se fra vinduet.',
      },
    },
    'K:right-of-public-access': {
      title: 'Gæst i skoven: hvad må jeg?',
      objective: 'Barnet fortæller, hvad man må i skoven, og hvad der skal med hjem igen.',
      routine: 'Pak en rygsæk sammen med børnene, inden I går. Hvad skal med, og hvad skal med hjem igen? Tag en tom pose med, som to børn har ansvaret for. Ude i skoven får hver gruppe ti minutter til at bygge noget af pinde, der allerede ligger på jorden. Når tiden er gået, bliver det stående til de næste, og I ser jer omkring: Kan man se, at vi har spist frokost her?',
      note: {
        mistake: 'Nogle børn tror, at alt er forbudt, når der er regler, og står stille midt på stien. Andre river grene af, fordi der jo er så mange.',
        words: '»Lå den på jorden, da du kom?« er hele reglen, når det gælder pinde. »Kan du bære den ud igen, som du bar den ind?« er den anden.',
        watch: 'Find ud af, om jeres skov er statens eller privat, for i en privat skov går man kun på veje og stier. Bær en førstehjælpspakke og en liste med telefonnumre. En voksen går forrest, og en går bagest. Skår og kanyler er kun for voksne.',
      },
    },
    'P:mushroom-show-an-adult': {
      title: 'Svampe: Kig, og hent en voksen',
      objective: 'Barnet kigger på en svamp uden at røre og siger, at man henter en voksen, når man har fundet en.',
      routine: 'Tegn en svamp så stor som et barn på et stykke pap med en bred hat og en tyk stok. Stil den ude i gården, og lad to børn ad gangen finde den. De stopper, lægger hænderne på ryggen og råber: »Kig, en svamp!« Så kommer den voksne. Den anden dag er der en bamse med, der er sulten og ikke kender reglen. Hvad siger I til den? Lad alle prøve at sige det med store bogstaver i stemmen.',
      note: {
        mistake: 'Kun den røde regnes for farlig, for den lille brune ligner jo noget fra aftensmaden.',
        words: '»Kig med øjnene. Hent en voksen.« De to sætninger er nok, og de er ens hver eneste gang.',
        watch: 'Fortæl ikke, hvilke svampe man kan spise, heller ikke som en sjov oplysning. ' + GIFT,
      },
    },
    'K:animals-prepare-for-winter': {
      title: 'Hvor bliver dyrene af, når det er koldt?',
      objective: 'Barnet fortæller, at nogle dyr sover om vinteren, nogle rejser, og andre er ude og leder efter mad.',
      routine: 'Giv hvert barn ti bønner, som egernet skal gemme i gården. Vent til efter spisningen, og send dem ud for at finde dem igen. Hvor mange blev væk? Leg så vinter: Når du ryster tamburinen, er det koldt, og man vælger selv. Man kan rulle sig sammen under et tæppe, flyve en tur langs væggen eller liste rundt og lede efter en bønne. Stop op og spørg et par af dyrene, hvordan de har det.',
      note: {
        mistake: '»De fryser, så de tager en sweater på.« Barnet giver dyret de løsninger, mennesker har.',
        words: '»Du er en fugl. Du har fjer, men du har ingen madkasse. Hvad gør du?« »Og hvis der ikke er mere at spise?«',
        watch: 'En bunke blade i et hjørne af skolens område er nok til et pindsvin; lav den sammen, og lad den så være i fred. Minibogen »Pindsvinet i haven« er god at læse op, når bunken ligger der. Saml bønnerne sammen, så små søskende ikke finder dem.',
      },
    },

    // ---------- 3. Krop: sanser, vaner og bevægelse (skoleuge 11-15) ----------
    'K:human-body': {
      title: 'Min krop fra top til tå',
      objective: 'Barnet peger på kroppens dele, siger, hvad de hedder, og fortæller, hvad de kan.',
      routine: '»Kongen befaler: Sæt albuen mod knæet!« Leg det sådan, at alle kan være med hele vejen. Bagefter lægger et barn sig på en rulle papir, og en ven tegner rundt om det. Den anden dag får papirkroppen ansigt, hår og tøj, og I sætter mærker på med navne: Her sidder håndleddet, her er hælen. Prøv også at gå uden at bøje benene. Hvad er knæet egentlig godt for?',
      note: {
        mistake: 'Hånd og arm er det samme, og benet hedder fod hele vejen op. Det er ordene, der mangler, ikke synet.',
        words: '»Hvor holder hånden op, og hvor begynder armen? Tegn med fingeren.« »Hvad kan albuen, som skulderen ikke kan?«',
        watch: 'Spørg, om det er i orden at blive tegnet rundt om; det kan også være en bamse. Kommer talen på det, der er under badetøjet, så brug de rigtige ord uden at grine. Det er barnets eget, og ingen må røre ved det. ' + KROP + ' ' + UNDER,
      },
    },
    'K:five-senses': {
      title: 'De fem sanser',
      objective: 'Barnet fortæller, om det ser, hører, lugter, smager eller mærker noget, og peger på den del af kroppen, det bruger.',
      routine: 'Lav en gåtur i skolen, hvor I kun må bruge én sans ad gangen. På gangen holder I for øjnene og lytter. Hvad ringer, trasker og summer? Ved køkkenet snuser I. På toilettet mærker hånden på den kolde flise, og ude i gården må øjnene endelig komme med. Når I er tilbage, smager hver på et stykke agurk og tygger, så de andre kan høre det.',
      note: {
        mistake: 'En ting må kun høre til én sans. Barnet bliver i tvivl, når blomsten både kan ses og lugtes.',
        words: '»Luk øjnene. Hvad ved du stadig om den?« »Og hvad ved du ikke mere?«',
        watch: 'Bruger et barn briller, høreapparat eller hvid stok, er det en god ting at fortælle om, hvis barnet selv har lyst. Bind ikke for øjnene af nogen; en hånd foran er nok. Spørg til allergi, før der er noget, der skal smages på. Hvad der dufter godt, behøver I ikke blive enige om.',
      },
    },
    'K:hygiene-habits': {
      title: 'Rene hænder og gode vaner',
      objective: 'Barnet vasker hænder i den rigtige rækkefølge og fortæller, hvilke ting man bruger til at passe på sin krop.',
      routine: 'Kom lidt madolie og kanel på hænderne, og prøv at få det af med vand alene. Det går ikke! Så skal der sæbe til. Syng to vers af en sang, I kan, mens I gnider mellem fingrene og rundt om tommelen. Leg gættelegen bagefter: Et barn lader, som om det reder hår eller klipper negle, og de andre råber, hvad det mangler i hånden.',
      note: {
        mistake: 'Hænderne kommer under vandet og direkte ned i håndklædet, for sæben bliver sprunget over, når der er kø.',
        words: '»Hvor gemmer kanelen sig nu?« Kig sammen ved tommelen og neglene. »Og hvor glemte sæben at komme hen?« »Kom, vi tager den en gang til.«',
        watch: 'Tjek, at der er papir og sæbe ved vaskene, før I går i gang. Tal om, hvad man kan gøre, og ikke om, hvem der er ren. Ved du, at et barn mangler noget derhjemme, så hjælp i stilhed. Har nogen eksem, så lad barnet nøjes med vand og lede efter kanel på dine hænder.',
      },
    },
    'K:germs-spread-vaccines-help': {
      title: 'Hvordan smitter en forkølelse?',
      objective: 'Barnet fortæller, at noget, der er for småt til at se, kan flytte fra hånd til hånd, og hvad man gør for at passe på.',
      routine: 'Drys lidt glimmer på hånden af en dukke, og lad den gå på besøg. Den åbner døren, låner en blyant og klapper to børn på skulderen. Hvor er glimmeret havnet? Vi kan se glimmer, men det, der gør os forkølede, kan ingen se. Øv så tre bevægelser, til de sidder i kroppen: Host i ærmet. Smid papiret ud. Vask hænder.',
      note: {
        mistake: 'Man bliver forkølet, når man glemmer huen, eller når man har været uartig. Begge dele hører man også voksne sige.',
        words: '»Det er ingens skyld. Det var bare en virus, der flyttede.« »Hvor kan vi stoppe den?«',
        watch: 'Spørg ikke, hvem der har været syg, og spørg aldrig, hvem der er vaccineret. Vil børnene vide mere, er det nok at sige, at lægen kan give en vaccine, som lærer kroppen at kæmpe. Kommer klassen til at grine af en, der snotter, så hent to stykker papir, et til dig selv også.',
      },
    },
    'K:tooth-brushing': {
      title: 'Tandbørstning morgen og aften',
      objective: 'Barnet viser, hvordan man børster tænderne hele vejen rundt, og fortæller, at man gør det morgen og aften.',
      routine: 'Lav en kæmpemund af æggebakker, og mal den hvid. Sæt lidt grøn modellervoks fast mellem tænderne, og giv holdet en opvaskebørste. Hvor er det svært at komme til? Børst derefter på knoerne med en tør finger: ydersiden, indersiden og toppen. Sæt et minutur på to minutter, og mærk, hvor længe det er. Nogle tænder er på vej ud, og nye er på vej ind, så der er altid nogen med en historie.',
      note: {
        mistake: 'Fortænderne bliver børstet, for dem kan man se i spejlet. Resten er glemt. To minutter føles også som en hel time, når man er seks.',
        words: '»Har du været helt nede hos den bageste?« »Også bagved, hvor ingen kan se det?« »Vis mig det på dine knoer.«',
        watch: 'Børn betaler ikke noget i den kommunale tandpleje, og en derfra kommer måske gerne på besøg. En voksen skal børste efter, til barnet er omkring 10 år; skriv det til hjemmene. Spørg ikke, hvem der har huller. Minibogen »En ny tand« på niveau C passer, når den første falder ud.',
      },
    },
    'K:sleep-play': {
      title: 'Hvile og fart: kroppen skal have begge dele',
      objective: 'Barnet mærker forskel på, når kroppen arbejder, og når den hviler, og fortæller, hvad søvn er god til.',
      routine: 'Løb på stedet, så gulvet ryster, i et helt minut. Stå stille, og læg hånden på hjertet. Så lægger alle sig på ryggen med en bamse på maven og ser den gå op og ned. Hvad sker der med bamsen, når du trækker vejret langsomt? Byt tre gange mellem fart og ro. Den sidste ro bliver lang, og du læser en historie, mens de ligger der.',
      note: {
        mistake: 'At hvile er at kede sig, siger børnene, og kroppen er slukket, når den sover.',
        words: '»Din krop bygger, mens du sover. I morgen er du en lille smule større.« »Hvad har dine ben lyst til nu?«',
        watch: 'Spørg ikke, hvornår nogen kommer i seng, eller hvor de sover. Er et barn meget træt gennem flere dage, så tal med hjemmet. Minibogen »Sov godt!« er rar at slutte med. ' + UNDER,
      },
    },
    'K:sleep-and-move-week': {
      title: 'Min egen dagbog: søvn og leg i en uge',
      objective: 'Barnet lægger i fem dage mærke til, hvordan det har sovet og leget, og farver det i sin egen dagbog.',
      routine: 'Vis din egen dagbog i stort format på tavlen, en fra en travl uge. En dag sov du dårligt, og en anden dag nåede du kun en kort gåtur. Sådan er det. Aftal et fast tidspunkt om morgenen, hvor farverne kommer frem, og lad mapperne blive i skolen. Når ugen er gået, bladrer hvert barn sin egen igennem sammen med en voksen og finder den bedste dag.',
      note: {
        mistake: 'Alle måner skal være farvet, mener barnet, ellers har det tabt. Så farver det dem på forhånd eller bytter ansigtet ud, når naboen kigger. Dagbogen fortæller så ikke noget mere.',
        words: '»Den er tom, fordi natten var skidt? Så har du skrevet det, helt som det var.«',
        watch: 'Ingen sammenligner, ingen giver point, og dagbogen bliver aldrig hængt op. Et barn, som ikke har lyst til at vise den, viser den ikke. ' + UNDER,
      },
    },
    'K:choose-how-i-move': {
      title: 'Bevægelsesbånd: Jeg vælger selv',
      objective: 'Barnet prøver flere måder at bevæge sig på, mærker hjertet slå og vælger noget, det har lyst til at gøre igen.',
      routine: 'Kast en stor terning af pap med et dyr på hver side. Kommer krabben op, går alle sidelæns; ved bjørnen går man på hænder og fødder. Stop, og find hjertet med hånden: Slår det roligt, hurtigt eller meget hurtigt? Bagefter er der fire hjørner med hver sin slags bevægelse. Børnene vælger selv, skifter, når de vil, og viser til sidst en ven det, de holdt mest af.',
      note: {
        mistake: 'Når nogen løber, bliver det til et løb om at komme først. De langsomme holder op. Andre venter på at få at vide, hvad de skal.',
        words: '»Hvad siger dit hjerte?« spørger du dem alle, også den, der balancerer helt stille.',
        watch: 'Der er ingen tider og ingen vindere. Bruger et barn kørestol, så find bevægelsen sammen med barnet i forvejen, så det ikke skal opfindes, mens alle ser på. Sko på udenfor, bare fødder inde, for strømper glider.',
      },
    },
  },
};
