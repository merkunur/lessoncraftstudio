'use strict';
/** Noter til den voksne, fællesskab og hverdag i børnehaveklassen, forløb 4-5: fester og store spørgsmål, følelser og grænser (Daily Teaching System, 2026-12-29). Skrevet på dansk med arkene ved siden af. */
const UNDER = 'Fortæller et barn om vold eller andre overgreb, så lyt roligt, spørg ikke ud, og lov ikke at holde det hemmeligt. Skriv barnets egne ord ned, og underret straks kommunen. Pligten er din egen, også når du har talt med din leder. Peger mistanken på en forælder, er det kommunen, der taler med hjemmet, ikke dig. Er barnet i fare nu, så ring 112.';
const TELEFON = 'BørneTelefonen er 116 111 og har åbent hele døgnet. Det koster ikke noget at ringe, og man behøver ikke at sige sit navn.';
module.exports = {
  loc: 'da',
  points: {
    // ---------- 4. Fester, sange og store spørgsmål (skoleuge 19-23) ----------
    'K:festivals-of-the-world': {
      title: 'Fester i mange hjem',
      objective: 'Barnet kender navnet på nogle fester og siger, hvad der hører til dem.',
      routine: 'Tænd en lampe med batteri midt i kredsen. Mange fester har lys, mad og sang, og I skal finde ud af, hvad de hedder. Fortæl to korte historier, den ene om en pige, der hjælper med at pynte op til eid, og den anden om en dreng, der tænder lys til hanukka. Den anden dag holder klassen sin egen fest. Børnene bestemmer, hvad den skal hedde, hvad man synger, og hvad der skal på bordet, og de inviterer naboklassen.',
      note: {
        mistake: 'Den fest, jeg kender, er den rigtige, og de andre er noget, man klæder sig ud til.',
        words: '»Hvad gør man først den dag?« »Hvem er med?« Det kan man spørge om ved alle fester, også ens egen.',
        watch: 'Et barn er ikke ekspert i sin familie, så lad det selv komme med noget, hvis det vil. Slå årets datoer op i en kalender. Nogle familier holder ingen fester, og det siger du højt som noget helt almindeligt. Fortællingerne er om religion, så fortæl, hvad nogle tror, og ikke, hvad vi tror.',
      },
    },
    'K:big-questions': {
      title: 'Et stort spørgsmål',
      objective: 'Barnet tænker over et spørgsmål, som ingen kender svaret på, og fortæller eller tegner sin tanke.',
      routine: 'Fisk en gammel nøgle op af lommen, og læg den på en pude. »Når vi taler med den i midten, kigger vi ikke efter det rigtige svar.« Stil spørgsmålet: Hvornår begyndte det hele? Vent så længe, at det næsten er pinligt. Den første tanke kommer altid, og den trækker de andre med. Børnene lægger sig bagefter på gulvet med papir under et bord og tegner deres tanke, hvor ingen kan se den.',
      note: {
        mistake: 'Barnet kigger på dit ansigt for at se, om det var rigtigt. Et »ja, flot« til den ene tanke gør, at de næste fem kommer til at ligne den. Så er der pludselig kun én tanke i rummet.',
        words: '»Hvad får dig til at tænke det?« Gentag barnets egne ord i stedet for at rose dem.',
        watch: 'Døden, Gud og universet kan komme op. Du siger ikke, hvad du selv mener; du siger, at mennesker tænker forskelligt om det. At lytte er også at være med. ' + UNDER,
      },
    },
    'K:many-answers-to-big-questions': {
      title: 'Et spørgsmål og mange svar',
      objective: 'Barnet siger, hvad det selv tænker, og fortæller med egne ord, hvad en anden tænker.',
      routine: 'Sæt et ja i den ene ende af rummet, et nej i den anden og en tankesky i midten. Spørg: »Er månen ensom?« Børnene går hen og stiller sig, og et par af dem fortæller hvorfor. Hører man noget klogt, må man gerne flytte sig. Prøv derefter to og to: Den ene fortæller, og den anden begynder med »Du tænker, at …«, før det er dens egen tur. Det sidste er svært, også for voksne.',
      note: {
        mistake: 'Et svar er bedre, når mange har det. Så løber halvdelen af klassen med, når den første flytter sig, og ingen ved helt hvorfor.',
        words: '»Du skiftede plads. Hvilken tanke var det, der flyttede dig?«',
        watch: 'Hjemme hos nogle er svaret givet, og det skal der være ro om. »Hos jer tænker man sådan« er nok. Bliv ved med at spørge efter en, der tænker noget andet. ' + UNDER,
      },
    },
    'K:songs-from-around-the-world': {
      title: 'Sange fra hele verden',
      objective: 'Barnet synger eller spiller med på en sang fra et andet land og fortæller, hvad det hørte.',
      routine: 'Syng »Mester Jakob« på dansk, så alle er i gang. Syng den så på fransk, og se øjnene blive store: Det er jo den samme! Klap pulsen, mens I hører den på et tredje sprog. Den anden dag får sangen krop. Et hold laver regnen med fingrene, et andet tramper langsomt, og de bytter midt i det hele. Optag det, og send det hjem til familierne med et spørgsmål: Hvilken sang kan vi låne af jer?',
      note: {
        mistake: 'Ord, man ikke forstår, er sjove at gøre grin med. Barnet laver nonsenslyde og mener ikke noget ondt med det.',
        words: 'Fortæl, hvad sproget hedder, og lær dem ét ord rigtigt: »Bonjour. Nu kan I hilse på en hel masse mennesker.«',
        watch: 'Et barn, der taler flere sprog, skal ikke pludselig stå og oversætte. Spørg stille, om det har lyst, og tag imod et nej. Nogle familier synger kun bestemte sange, så hør dem først. Pas på ørerne, når trommerne kommer frem.',
      },
    },
    'P:our-flag': {
      title: 'Dannebrog',
      objective: 'Barnet genkender Dannebrog og fortæller, hvornår man bruger det.',
      routine: 'Hæng et rødt stykke stof op, og læg to hvide strimler ved siden af. Hvordan skal de ligge? Børnene prøver sig frem, til det ligner det, de kender. Læg så mærke til, at korset ikke sidder i midten. Når nogen har fødselsdag i denne uge, går I ud og hejser skolens flag sammen med pedellen. Alle er stille, mens det går op. Lad til sidst børnene tegne et flag til klassen, som ikke findes endnu.',
      note: {
        mistake: 'Dannebrog er et fødselsdagsflag, de andre landes flag er til fodbold, og korset bliver tegnet lige i midten som et plus.',
        words: '»Hvor sad det, sidst du så det?« »Hvad skete der den dag?«',
        watch: 'Sørg for, at et barn, der gerne vil tegne et andet flag end det danske, kan finde det i en bog. Der er regler for flaget: Det rører ikke jorden, og det er nede, før solen er væk. Børnene elsker regler af den slags. Minibogen »Flag på bordet« kan ligge fremme.',
      },
    },
    'K:fastelavn': {
      title: 'Fastelavn i klassen',
      objective: 'Barnet fortæller, hvad der sker til fastelavn, og venter på sin tur ved tønden.',
      routine: 'Lav tønden selv af en papkasse, og tegn katten på. Mal masker af æggebakker i god tid. Øv køen den første dag med en rulle avispapir som kølle: Kridtstregen er til dem, der venter, og de synger »Fastelavn er mit navn«. Den anden dag er det alvor. De yngste begynder, så alle når at ramme. Hvad der falder ud, bliver samlet i en stor skål og delt, og så er der boller med noget i, som alle kan spise.',
      note: {
        mistake: 'Den, der slår tønden ned, får det, der er i den. Når det går stærkt, er det svært at huske, at der var en aftale. Nogle tror også, at der er en rigtig kat derinde, og de skal have det at vide, før I går i gang.',
        words: '»Hvor står du, når det er en andens tur?« »Bag stregen!«',
        watch: 'Køllen er dit ansvar: ét slag ad gangen og god afstand. Skriv hjem, at en udklædning ikke skal koste noget, og hav en kasse med hatte og tørklæder stående. En maske, man ikke kan se ud af, sidder oppe i panden, når man går. Læs minibogen »Fastelavn« på niveau B dagen før.',
      },
    },
    // ---------- 5. Følelser og grænser (skoleuge 24-28) ----------
    'K:feelings': {
      title: 'Hvordan ser en følelse ud?',
      objective: 'Barnet genkender glad, ked af det, vred, bange, træt og overrasket og siger, hvad der kan give sådan en følelse.',
      routine: 'Gå rundt i salen, som om gulvet var klistret, varmt, blødt eller fuldt af gaver. Se på hinanden: Hvad gør ansigtet, når der er en gave? Hvad gør skuldrene? Den anden dag har bamsen haft en lang uge. Den har tabt sin sut i søen, den har fået en ny bold, og en stor hund gøede ad den. Efter hver historie finder alle bamsens ansigt frem med deres eget. Et spejl går rundt i kredsen, så man kan se sig selv.',
      note: {
        mistake: 'Vred og ked af det ser ens ud for mange, og bange bliver til »sur«. Der er også børn, der altid svarer glad, for det plejer at være det rigtige. Følelser, man ikke har ord for, sidder tit i maven og hedder ondt.',
        words: '»Hvor kan du mærke det?« Kommer der ikke noget svar, kan du låne et ord ud: »Er det sådan en trist en?«',
        watch: 'Alle følelser må være der, også dem, der ikke er rare. To børn kan have det forskelligt med den samme gave eller den samme tur til lægen, og begge har ret. ' + UNDER,
      },
    },
    'K:feelings#hvilket-ansigt-viser-foelelsen': {
      title: 'Læs et ansigt',
      objective: 'Barnet ser på mund, øjne og øjenbryn og fortæller, hvilken følelse ansigtet viser.',
      routine: 'Klip et stort, rundt ansigt uden noget i, og læg øjenbryn og munde af filt ved siden af. Skub et øjenbryn ned på midten. Nu er han vred! Vend munden om. Børnene bygger følelser for hinanden og gætter. Dæk så munden med et stykke papir, og se, hvor meget man kan læse i øjnene alene. Slut med, at to makkere laver spejl: Den ene bevæger ansigtet langsomt, og den anden følger efter.',
      note: {
        mistake: 'Barnet kigger kun på munden. En vred mund og en træt mund kan være den samme streg, så gættet bliver tilfældigt.',
        words: '»Se på øjenbrynene. Hvad laver de?« »Gør det samme selv. Hvad kan du mærke?«',
        watch: 'Nogle børn læser ikke ansigter så let, og et ansigt kan også snyde. Sig derfor: »Er du i tvivl, så spørg.« Der er børn, som ikke bryder sig om at blive kigget på; de kan nøjes med filtansigtet.',
      },
    },
    'K:calm-down': {
      title: 'Når det koger indeni',
      objective: 'Barnet kender noget, der kan hjælpe, når en følelse bliver for stor, og prøver det.',
      routine: 'Ryst et glas med vand og glimmer. Sådan ser der ud indeni, når man er rasende, og man kan ikke se igennem det. Sæt det ned, og vent sammen. Prøv, hvad kroppen kan gøre imens: dufte til en blomst, som ikke er der, og puste langsomt på fem fingre. Skubbe mod en mur. Gå en runde. Indret derefter et hjørne med tæppe, bog og glas, og lad børnene lægge det i, de selv tror på.',
      note: {
        mistake: 'At blive rolig er at holde op med at være vred på kommando, tror barnet, og når det ikke lykkes, bliver det også vredt på sig selv.',
        words: 'Sig næsten ingenting, mens det står på. »Jeg er her.« Resten kan I tale om, når glasset er klart.',
        watch: 'Øv det på gode dage. Hjørnet er aldrig en straf, og barnet går derhen, fordi det selv vil. Er der et barn, der tit eksploderer, så skriv ned, hvad der skete lige før. ' + TELEFON + ' ' + UNDER,
      },
    },
    'K:solve-a-toy-problem': {
      title: 'To vil have det samme',
      objective: 'Barnet foreslår en løsning, når to vil have det samme, og prøver den af.',
      routine: 'To hånddukker rykker i den samme bold, og den ene har allerede tårer i øjnene. Stop midt i det. Hvad kunne de gøre? Hver gang der kommer et forslag, spiller dukkerne det helt til ende, også når det ender skævt. Lad så børnene øve det rigtigt med en eftertragtet ting: To får én trillebør, og de har et timeglas, et tov og deres mund til rådighed. De andre ser på og lægger mærke til, hvad der hjalp.',
      note: {
        mistake: 'Løsningen er at gå til en voksen med det samme. Du må gerne sende barnet tilbage en enkelt gang.',
        words: '»Hvad vil du gerne? Hvad vil han gerne?« Når begge har sagt det højt, er de tit halvvejs.',
        watch: 'Lad være med at spørge, hvem der havde den først, for det får du aldrig svar på. Se efter, om det er den samme, der giver sig hver gang. Bliver nogen slået, går du ind. ' + UNDER,
      },
    },
    'K:by-accident-or-on-purpose': {
      title: 'Et uheld eller med vilje',
      objective: 'Barnet fortæller, om noget var et uheld eller med vilje, og viser, hvordan man kan gøre det godt igen.',
      routine: 'Gå baglæns, og vælt en stabel kopper af plast. Et uheld! Stil dem op igen, kig børnene i øjnene, og skub så til dem. Hvad var forskellen? De har set den, men den er svær at få sagt. Prøv nu slutningen: Hvad kan man gøre bagefter, i det ene og i det andet tilfælde? Byg op sammen, hent en klud, eller sæt dig ved siden af. Børnene spiller to og to, først vælter det, og så bliver det godt.',
      note: {
        mistake: 'Gjorde det ondt, så var det med vilje. For den, der blev ramt, ser det sådan ud. For den, der ramte, er et »det var ikke med vilje« nok til at gå videre, og der står den anden så alene med sin fod.',
        words: '»Hvad ville du gøre med hånden?« Bagefter: »Hvad kan du gøre for ham nu?«',
        watch: 'Kræv ikke undskyld med det samme, for så er det kun et ord. Hør begge, og begynd med den, der har ondt. Et barn er ikke ondt, fordi det gjorde noget dumt. ' + UNDER,
      },
    },
    'K:space-bubble': {
      title: 'Jeg bestemmer over min krop',
      objective: 'Barnet spørger, før det rører ved en anden, siger nej eller stop, når det ikke vil, og hører, når andre siger det.',
      routine: 'Tag en hulahopring om dig. »Det her er min boble. Hvem vil give hånd? Spørg først.« Alle får en ring eller et stykke snor og går rundt mellem hinanden uden at støde sammen. Vil man hilse, standser man og spørger, og svaret kan være ja, nej eller vink i stedet for. Øv så stopstemmen: ryggen rank, hånden frem, øjnene med. Lad til sidst børnene sige stop til dig, og stop på stedet.',
      note: {
        mistake: 'Man skal sige ja, når den anden bliver ked af det. Barnet tror også, at voksne og familie ikke behøver at spørge.',
        words: '»Det, der er under badetøjet, er dit eget. Der må ingen voksne og ingen større børn røre, heller ikke hvis du siger ja.« »Sker det alligevel, er det aldrig din skyld. Sig det til en voksen, også selv om du har lovet at tie stille.«',
        watch: 'Fortæl hjemmene i forvejen, hvilke ord I bruger for kroppen, og sig dem roligt. En læge må undersøge barnet, når der er en grund, og en voksen, barnet kender, er med. ' + TELEFON + ' ' + UNDER,
      },
    },
    'K:bullying-say-stop-help-tell': {
      title: 'Stop, hjælp, og sig det',
      objective: 'Barnet fortæller, hvad man kan gøre, når nogen bliver drillet igen og igen: sige stop, hjælpe og hente en voksen.',
      routine: 'Fortæl om den lille and, som de andre flytter sig fra hver eneste dag. Sæt figurer op på bordet. En er alene, to driller, og resten står og ser på. Dem, der ser på, kan gøre noget! Flyt en af dem hen ved siden af den lille and. Hvad sker der med billedet? Giv alle tre håndtegn: flad hånd for stop, arm om skulderen for hjælp og hænderne som en tragt for at sige det. Lav dem, mens du fortæller forfra.',
      note: {
        mistake: 'Et enkelt »du er dum« bliver kaldt mobning, og det, der sker stille hver dag, bliver kaldt »bare leg«. Så er ordet slidt op, når der er brug for det. Forskellen er, at det bliver ved, og at den ene ikke kan komme ud af det.',
        words: '»At sladre er for at få en anden i fedtefadet. At fortælle er for at få en anden op af det.«',
        watch: 'Børn løser ikke mobning; det gør voksne. Tag fat samme dag, tal med hjemmene, og brug skolens plan. Spil det kun med figurer, og lad aldrig et barn spille den, der bliver mobbet. ' + TELEFON + ' ' + UNDER,
      },
    },
    'K:trusted-adults': {
      title: 'Voksne, jeg kan gå til',
      objective: 'Barnet nævner voksne, det er tryg ved, og ved, at man altid må fortælle det, der gør ondt i maven.',
      routine: 'Vis din egen hånd, tegnet på et stort papir. I den ene finger bor din søster, i den anden din nabo. To fingre er tomme, og det er helt i orden. Tal så om hemmeligheder ved hjælp af to æsker. I den ene ligger en tegning til en fødselsdag; den er rar, og snart må alle vide det. Den anden er tung som en sten. Den slags skal man aldrig bære alene, og børnene åbner æsken og lægger stenen i din hånd.',
      note: {
        mistake: 'Et løfte er et løfte. Barnet tier for at være god mod den, der bad det om det. Det tror også tit, at det selv var skyld i det, der skete.',
        words: '»Gør den ondt i maven, skal den altid fortælles, også selv om du har lovet at tie stille.« »Det er aldrig din skyld.« »Hører den første voksne ikke efter, så gå til den næste.«',
        watch: 'Læs arket igennem, før I bruger det. Spørg ikke, hvorfor nogen er på hånden, eller hvorfor nogen mangler, og bed ikke børnene vise den frem. ' + TELEFON + ' ' + UNDER,
      },
    },
  },
};
