'use strict';
/** Noter til den voksne, dansk (sprog), børnehaveklassen, forløb 15-19 (Daily Teaching System, 2026-12-28). Skrevet på dansk. */
const UNDER = 'Fortæller et barn om vold eller andre overgreb, så lyt roligt, spørg ikke ud, og lov ikke at holde det hemmeligt. Skriv barnets egne ord ned, og underret straks kommunen. Pligten er din egen, også når du har talt med din leder. Peger mistanken på en forælder, er det kommunen, der taler med hjemmet, ikke dig. Er barnet i fare nu, så ring 112.';
module.exports = {
  loc: 'da',
  points: {
    // ---------- 15. Vi skriver på vores egen måde ----------
    'K:write-for-a-reason': {
      title: 'Jeg skriver på min egen måde: en seddel og en liste',
      objective: 'Barnet skriver en liste eller en seddel med sine egne tegn og kan fortælle, hvad der står.',
      routine: 'Lav legekrogen om til et bamsehospital. Hvad mangler der? Plaster, et tæppe, en recept, et skilt med åbningstider. Alle får en blok i lommen og skriver, som de kan, mens de leger: streger, tegninger, bogstaver fra deres navn. Du spiller patientens far og beder om at få læst op, hvad lægen har skrevet. Efter legen samles sedlerne på en snor.',
      note: {
        mistake: '»Jeg kan ikke skrive« kommer tit fra dem, der ved mest om bogstaver, for de kan se, at det ikke ligner. Tegningen kan også blive så omhyggelig, at listen aldrig får mere end én linje.',
        words: 'Bed om at få det læst: »Hvad står der her?« Så er det skrift. Fortæl, hvad du ser: »Du har brugt et m, fordi du kunne høre det.«',
        watch: 'Vil barnet have voksenskrift, så skriv den på en lille seddel ved siden af og ikke oven i barnets egen.',
      },
    },
    'K:label-first-sounds': {
      title: 'Navnesedler: skriv den første lyd',
      objective: 'Barnet laver navnesedler til ting i klassen med en tegning og den første lyd.',
      routine: 'Om natten har en drillepind taget alle klassens skilte. Nu kan vikaren ikke finde noget! Børnene går rundt i små hold og bestemmer, hvad der er vigtigst at mærke: gulvtæppet, kurven med handsker, uret. De siger ordet højt, mærker på munden, hvad der kommer først, og skriver det bogstav, de tror. Hæng sedlerne op, så de sidder i børnenes højde.',
      note: {
        mistake: 'Hele sedlen bliver tegning, og bogstavet glemt, eller der står det bogstav, barnet kan bedst. T kommer på uret, for det siger tik.',
        words: '»Sig ur. Mærk efter: Hvad gør læberne lige i starten?« Skriver barnet noget andet, end du ville, så sig: »Du kunne høre et g i kurv. K og g er næsten ens i munden.«',
        watch: 'Du kan læse ganske meget ud af sedlerne om, hvem der er på vej med lydene, så gem et billede af dem. Det er til dig selv og til samtalen med hjemmet, ikke til at hænge op i rækkefølge.',
      },
    },
    '1:secret-code': {
      title: 'Hemmelig kode med billeder',
      objective: 'Barnet bruger en nøgle, hvor hvert billede står for et bogstav, og finder ud af, hvad der står.',
      routine: 'En flaskepost er skyllet ind i vandkassen. På papiret er der kun tegninger! Bagved ligger nøglen: under hvert lille billede et bogstav. Børnene får hver en del af posten, løber hen til nøglen på væggen, kigger, løber tilbage og sætter bogstavet ind. Når alle dele er på plads, står der et af klassens egne navne. Nu vil de lave deres egen kode. Vis dem nøglen på arket, og sig først navnene på billederne.',
      note: {
        mistake: 'Tegnene bliver oversat på kryds og tværs, og så giver ordet ingen mening. Et billede kan også få et andet navn, end nøglen mener, og så hjælper den første lyd ikke.',
        words: '»Hvor er du nået til? Læg en finger her, og kig så i nøglen.« Når bogstaverne er på plads, lyder du dem langsomt, og barnet trækker sammen.',
        watch: 'Det er en opgave for to: Én finder, én skriver. Er ordet for langt, tager I den ene halvdel og gemmer resten til efter spisning.',
      },
    },
    'K:word-sentence-tracing#mine-foerste-ord': {
      title: 'Mine første ord: skriv efter, og skriv selv',
      objective: 'Barnet skriver et par ord, det selv har valgt, først oven i skriften og så uden hjælp.',
      routine: 'Lad hvert barn vælge et yndlingsord, som du skriver på et kort med hul i: panda, mudder, raket. Kortene kommer på en nøglering. Først går fingeren hen over bogstaverne, så en våd pensel på tavlen, til sidst en blyant på papir. To børn bytter ringe og ser, om de kan kende hinandens ord. Der er to slags ark til at gå videre med: små bogstaver at følge og de samme slags ord med store.',
      note: {
        mistake: 'Ordet bliver tegnet, et stykke her og et stykke der, og bogstaverne bliver til i tilfældig orden.',
        words: 'Spørg til valget: »Hvorfor skulle det lige være mudder?« Så er det et ord og ikke en streg.',
        watch: 'Tre ord med lyst er bedre end otte med ondt i hånden. Når barnet har fulgt et ord, dækker du det til og lader det prøve selv; det må gerne blive anderledes. Lad gerne barnet sige ordet på det sprog, det taler derhjemme, hvis det har lyst.',
      },
    },
    'K:my-own-message': {
      title: 'Min egen besked til en, jeg kender',
      objective: 'Barnet laver en besked til en bestemt person og læser den selv højt.',
      routine: 'Sæt en stol foran klassen med en hat på: Den er modtageren. I dag er det skolens kok, i morgen en, som er syg. Hvad vil vi sige til modtageren? Børnene siger forslag, og I afprøver dem på stolen, så de kan høre, om beskeden er til at forstå. Så går alle i gang, hver med sin egen modtager i tankerne. Der er tre slags ark: et at tegne på, et med de første ord og et, hvor vennen skriver tilbage.',
      note: {
        mistake: 'Der står en masse, men ikke til nogen. Når beskeden så skal læses op, er den glemt, og det kan give tårer.',
        words: 'Læs den med det samme: »Læs den for mig, inden den bliver kold.« Er den glemt: »Hvad ville du gerne have, at han skulle vide?« Så kan den læses igen.',
        watch: 'Alle beskeder skal frem, ellers virker det ikke. Er modtageren langt væk eller død, kan beskeden få en god plads i en æske. Spørg ikke hele klassen, hvem de vil skrive til derhjemme; lad hvert barn bestemme i stilhed.',
      },
    },
    'K:class-thank-you-note': {
      title: 'Takkekort til en, der har hjulpet os',
      objective: 'Barnet laver et takkekort, hvor man kan se, hvem det er til, hvad der takkes for, og hvem det er fra.',
      routine: 'Gå på takkejagt i ugen: Hvem har gjort noget for os, som vi næsten ikke lagde mærke til? Måske skolepatruljen eller den, der gør rent. Vælg én, og tal om, hvad han eller hun gjorde. Skriv et stort kort sammen på gulvet, hvor nogle tegner, og andre finder på ord. Læg tre strimler: hvem, tak for hvad, fra os. Mangler der én, falder kortet fra hinanden.',
      note: {
        mistake: '»Tak for alt« er pænt, men modtageren ved ikke, hvad det er for.',
        words: '»Hvad var det bedste, han gjorde? Det skal han da vide.« Og så: »Når han åbner kortet i aften, hvordan kan han så se, at det er fra dig?«',
        watch: 'Aflever kortet sammen, hvis det kan lade sig gøre, og fortæl klassen om svaret. Ingen skal takke for noget, der ikke var rart.',
      },
    },

    // ---------- 16. Vi læser de første ord ----------
    'K:cvc-build#byg-ord-med-bogstavbrikker': {
      title: 'Byg ord med bogstavbrikker',
      objective: 'Barnet siger et kort ord langsomt og lægger en brik for hver lyd i rækkefølge.',
      routine: 'Tre børn står på række med hver sit store bogstav: p, i, l. De siger deres lyd, når du klapper dem på skulderen, langsomt og så hurtigere, til klassen råber ordet. Skift det første barn ud med f, og lyt igen. Byg videre med Magnetbogstaver på tavlen, og lad de næste være med. Brikkerne på arket skal klippes; læg dem i et låg, så de ikke flyver. Saksen bliver ved bordet, og den rækkes videre med håndtaget først.',
      note: {
        mistake: 'De rigtige brikker ligger der, men i den orden, barnet fandt dem. Vokalen i midten bliver tit glemt, for konsonanterne er lettere at mærke i munden. Led efter den sammen.',
        words: 'Skub fingeren hen under brikkerne: »Lad os høre, om det står der. P – l. Åh, hvem gemmer sig i midten?« Byg igen, indtil det lyder rigtigt.',
        watch: 'Det her er for dem, der er klar; de andre bygger deres navn eller siger lydene for holdet. Ingen skal nå alle tre ark i børnehaveklassen. Ord, der snyder øret, venter til 1. klasse.',
      },
    },
    'K:word-picture-match#find-ordet-til-billedet': {
      title: 'Find ordet til billedet',
      objective: 'Barnet lyder et kort ord og tegner en streg til det billede, der passer.',
      routine: 'Skriv korte ord på sedler, sæt et lille billede ved ordet, og hæng dem på ryggen af børnene. Alle går rundt og giver hinanden lydene: »sss – æ – l«. Når man ved, hvem man er, viser man det med kroppen. På tavlen er der Billedordvæg til endnu et par. Vælg så otte af ordene på arket, og dæk de andre med et stykke papir, så det bliver til at overskue.',
      note: {
        mistake: 'Barnet kender to af ordene, og resten bliver fordelt på held.',
        words: 'Lad det læse, før det leder: »Sig ordet først. Hvilket billede skal du så finde?« Når det passer: »Hvordan kunne du se, at det ikke var det andet?«',
        watch: 'Læs gerne ordet for dem, der ikke er begyndt at læse; at finde billedet og lytte efter er arbejde nok. Uenighed om et billede afgøres ved at sige navnet højt. Når øjnene bliver trætte, er siden færdig.',
      },
    },
    'K:sight-words-reading#de-smaa-ord-jeg-er-en': {
      title: 'De små ord: jeg, er og en',
      objective: 'Barnet kender nogle få små ord på synet, når de står i en tekst.',
      routine: 'Vælg ugens lille ord, og giv det en krone på. Hver gang nogen finder det i en bog, på mælken eller på en seddel, kommer der en magnet på tavlen. Skjul det så i en sætning, som I læser i kor, og lad børnene rejse sig, når det kommer. Skriv det med store bevægelser på ryggen af naboen. Tæl til sidst, hvor tit det kom i dag.',
      note: {
        mistake: 'Jeg bliver til »ja«, for de begynder ens, og er og en ligner hinanden så meget, at det er nok at se et e.',
        words: '»Hvad slutter det med, r eller n?« Lad barnet bruge ordet med det samme: »Jeg er … Find på resten.« Så får det lille ord noget at lave.',
        watch: 'Ét ord ad gangen, og først det næste, når det forrige sidder. Ordene ser anderledes ud, end de lyder, og det er i orden at sige: »Det her skal man bare kende.« De børn, der ikke er her endnu, leder efter det første bogstav i deres navn.',
      },
    },
    'K:word-picture-match#billedbanko': {
      title: 'Billedbanko: hør ordet, og find det',
      objective: 'Barnet hører et ord, finder billedet på sin plade og kan efterhånden kende det skrevne ord.',
      routine: 'Bank på gulvet: Nu er der banko! Print pladerne én gang, og lad dem ligge i en mappe til hele året; opråberens kort klippes ud og kommer i en hat. Første spil råber du ordet. I andet spil siger du kun en ledetråd: »Den er gul, og man skal pille den.« Til sidst holder et barn kortet op uden at sige noget, så ordet må læses. Knapper bruges som brikker og tælles op, før de lægges væk.',
      note: {
        mistake: 'Brikken bliver lagt på det, der ligner: citron på plads af melon, blomme på plads af kirsebær. Når der mangler én til banko, bliver ørerne lidt for hurtige.',
        words: 'Lad vinderen læse sin række højt: »Hvad har du?« Det er her, ordene bliver sagt en gang til. Skift opråber hver gang.',
        watch: 'Spil, til alle har mindst en række, så ingen sidder tilbage med en tom plade. Et barn, der er nyt i dansk, kan spille på makkerplade. Præmien er at være opråber; slik og ting er der ikke brug for.',
      },
    },
    'K:read-picture-book#vi-laeser-en-lille-bog-sammen': {
      title: 'Vi læser en lille bog sammen',
      objective: 'Barnet læser en lille bog med støtte af billederne og peger på ét ord ad gangen.',
      routine: 'Hold et rigtigt frugtfad frem, og leg bogen, før den bliver åbnet: »Her er …« Et barn lægger noget på fadet, de andre siger resten. Fold bogen Frugt i skålen, og gå på billedtur uden at læse. Så læser du første side, og de overtager, for sætningen begynder ens hver gang. På sidste side sker der noget andet; stop, og gæt. Bagefter læser børnene for hinanden og kan farve bogen, og den kommer med hjem.',
      note: {
        mistake: 'Barnet siger bogen udenad og ser ud i luften. Det passer næsten altid, bortset fra den side, hvor sætningen er en anden.',
        words: '»Vis mig med fingeren, hvor der står »skålen«.« Bliver der sagt noget andet, end der står, så peg på det første bogstav: »Kan det passe? Prøv igen.«',
        watch: 'At kunne den udenad er en god begyndelse og ikke snyd. De bøger, der hører til nu, har én kort sætning på hver side og et tydeligt billede. De lydrette bøger er til de få, der selv trækker lydene sammen.',
      },
    },

    // ---------- 17. Fagbøger, plakater og medier ----------
    'K:fact-book-or-story-book': {
      title: 'Historie eller fagbog? Hvad er fundet på?',
      objective: 'Barnet hører, om noget er fra en historie eller fra en fagbog, og siger, hvordan det kan vide det.',
      routine: 'Hæld bøgerne fra kassen ud, og lad børnene lægge dem i to bunker uden at læse en linje. Hvad røbede dem? Fotografier, tegninger, en trold på forsiden? Læs så en side fra hver, og leg stå-eller-sid: Storken bringer små børn ned gennem skorstenen. Storken flyver til Afrika om efteråret. Gem den sværeste til sidst: bogen, der er lidt af begge dele.',
      note: {
        mistake: 'Alt, der er tegnet, er fundet på, og alt, der er sjovt, må være en historie.',
        words: 'Spørg efter beviset: »Hvordan kan du vide det? Hvor kunne vi se efter?« Når du selv er i tvivl, så sig det højt, og slå det op, mens de ser på.',
        watch: 'Historier er ikke løgn. Sig hellere: »Det har nogen fundet på, og det må man gerne i en historie.« Tro og fortællinger fra hjemmene skal ikke sorteres i en bunke; hold jer til dyr og ting.',
      },
    },
    'K:fact-text-key-details': {
      title: 'Hvad lærer vi af fagbogen?',
      objective: 'Barnet lytter til en kort fagtekst og fortæller noget, det ikke vidste i forvejen.',
      routine: 'Kravl på jagt under bladene ved hegnet, eller hent en skål jord ind. Hvad bor der? Kig på en bænkebider, og lad børnene sige alt det, de tror, de ved. Du skriver det op uden at rette. Læs så højt om den: Den er ikke et insekt, men i familie med krabben. Så streger I noget og skriver noget nyt til. Sæt en stjerne ved det, der overraskede mest.',
      note: {
        mistake: 'Svaret er det, barnet vidste i forvejen, og ikke det, der blev læst.',
        words: 'Skil de to ad: »Vidste du det i forvejen, eller sagde bogen det lige?« Læs stedet igen, og lad barnet sige stop, når svaret kommer.',
        watch: 'Læs hellere fire linjer to gange end en hel side én gang. Bænkebideren skal ud igen, før den bliver tør, og hænderne vaskes.',
      },
    },
    'K:pictures-and-text': {
      title: 'Billeder, der forklarer: følg linjen',
      objective: 'Barnet følger linjen fra et tal til den del, den viser, og laver selv et billede med tre linjer.',
      routine: 'Stil en kaffekande på bordet, og bind snore i hanken, tuden og låget. Snorene fører ud til hver sit kort på gulvet, 1, 2 og 3. Find den snor, der går til det sted, hvor kaffen løber ud. Prøv igen med lukkede øjne og en finger på snoren. Flyt snorene over på et barn med en paraply. Derefter ved alle, hvad en streg på et billede vil fortælle.',
      note: {
        mistake: 'Barnet sætter ring om det tal, der står tættest på delen, og følger slet ikke linjen.',
        words: 'Sæt fingeren på: »Kør langs vejen, og stop ikke, før du er fremme.«',
        watch: 'Kanden er tom og kold. Når barnet laver sit eget billede, er tre linjer nok, og det bestemmer selv, hvad der er vigtigst. Vis billeder af den slags i en rigtig bog og i en samlevejledning; de er overalt, når man først leder.',
      },
    },
    'K:numbered-steps-how-to': {
      title: 'Trin for trin: en opskrift i billeder',
      objective: 'Barnet sætter trinene i rækkefølge og forklarer, hvordan man gør noget.',
      routine: 'Fold en papirflyver, men gør kun, hvad børnene siger, og helt bogstaveligt. »Fold den!« Så folder du et hjørne. De må sige det bedre og bedre, til den kan flyve. Skriv trinene som små tegninger på tavlen, og byt om på to. Virker den stadig? Så folder alle deres egen efter tegningerne, og I prøver dem i salen. Senere er det arkets opskrifter, og en af dem kan I gøre i virkeligheden.',
      note: {
        mistake: 'Første trin er for stort: »Så laver man flyveren.« Et trin, der er selvfølgeligt for barnet, bliver sprunget over, og det sidste billede kommer først, fordi det er det flotteste.',
        words: '»Fold den!« »Hvilken kant?« »Den lange.« Vær en, der intet ved, også når du godt kan se, hvad barnet mener.',
        watch: 'Flyverne kastes væk fra ansigter, alle samme vej. Laver I mad, så tjek allergier med hjemmene i forvejen, vælg noget, alle kan spise, og vask hænder. Du skærer og står ved komfuret; børnene måler, rører og smører.',
      },
    },
    'K:posters-persuade': {
      title: 'Hvad vil plakaten have os til?',
      objective: 'Barnet siger, hvad en plakat vil have os til, og laver en om noget, det synes er vigtigt.',
      routine: 'Hæng en tavs plakat op ved indgangen uden at sige noget: en dør med et stort kryds og en pil. Se, hvad folk gør. Fortæl, at nogen har lavet den, fordi de ville have noget til at ske. Gå gennem skolen, og find to, der vil os noget. Hvad fanger øjet, farven eller ordene? Lad gruppen løse et rigtigt problem med en plakat: Lyset brænder på toilettet, og døren står åben.',
      note: {
        mistake: 'Plakaten bliver til en tegning af alt muligt, og ingen kan se, hvad man skal gøre. Barnet fortæller, hvad der er på billedet, og ikke, hvad det vil have os til.',
        words: '»Hvis jeg kom gående forbi og havde travlt, hvad ville jeg så nå at se?«',
        watch: 'Vælg selv de plakater, I ser på i byen; alkohol, spil og uhyggelige film springer I over. Plakaten skal bede om noget venligt og må ikke pege på et bestemt barn. Tjek efter en uge, om den virkede.',
      },
    },
    'K:books-screens-sounds': {
      title: 'Bog, film eller lydbog?',
      objective: 'Barnet fortæller, hvad der er ens og forskelligt, når den samme historie bliver læst, vist eller hørt.',
      routine: 'Lyt til begyndelsen af et eventyr, I kender godt, med lukkede øjne og hovedet på bordet. Så ser I et par minutter af det på skærm, og til sidst læser du den samme side fra bogen. Hvordan så ulven ud, da ingen viste jer den? Mal med luftpensel, og sammenlign. Børnene går hen til den ende af lokalet, de synes bedst om: bogen, skærmen eller højttaleren. Et par stykker fortæller hvorfor.',
      note: {
        mistake: 'Filmen er den rigtige, mener mange, og bogen har husket forkert.',
        words: '»Hvad kunne du se, som bogen ikke viste?« og bagefter det modsatte: »Hvad stod der i bogen, som filmen sprang over?«',
        watch: 'Brug kun film og lydbøger, som skolen har adgang til at vise. Vælg noget uden uhygge, og spørg ikke, hvor meget der bliver set hjemme; det kommer ikke lektionen ved.',
      },
    },
    'K:is-it-true-in-media': {
      title: 'Passer det? Billede, video og reklame',
      objective: 'Barnet undrer sig over noget på en skærm og ved, at man kan spørge, om det passer.',
      routine: 'Vis en skotøjsæske med hul i som en skærm. Bag den siger en dukke: »Jeg kan løfte en kran! Køb mine strømper, så kan du også!« Børnene er dommere og løfter et rødt eller grønt låg. Hold så et billede op af en hund, der styrer en bus. Kan man lave sådan et billede? Ja, og så ligner det en rigtig hund. Hvem kan vi spørge, når vi ikke ved det?',
      note: {
        mistake: '»Jeg har set det på en skærm, så det er rigtigt.« Eller det modsatte: Nu er alting snyd. Reklamen bliver tit til en lille film om noget dejligt.',
        words: '»Hvem har lavet det her? Hvad vil de gerne have, at vi gør?« Og for det umulige: »Hvordan kan vi finde ud af det?« Svar nogle gange: »Det ved jeg heller ikke.«',
        watch: 'Også voksne bliver snydt, så det er ikke barnets skyld. Vis kun billeder, du har valgt på forhånd. Kommer der noget voldsomt op fra en skærm derhjemme, så hør på det, tag en snak på tomandshånd, og tal med hjemmet, når der ikke er mistanke om overgreb. ' + UNDER,
      },
    },
    'K:what-to-share-online': {
      title: 'Hvad må vi vise frem? Spørg først!',
      objective: 'Barnet spørger om lov, før det viser noget, der er en andens, eller tager et billede af en anden.',
      routine: 'Leg fotograf med et kamera af pap. Reglen er enkel: Man banker på luften og spørger »Må jeg?«, før man trykker af. Svaret kan være ja, nej eller »ikke mens jeg spiser«. Øv alle tre, og øv at sige »helt i orden« til et nej. Prøv det samme med en hue, der hænger på en andens knage. Saml så op: Hvad er mit eget at vise? Hvad skal jeg spørge om? Det lette ark har de samme to spørgsmål; på hovedarket vælger I, hvad der er godt at sige.',
      note: {
        mistake: 'Barnet spørger, men venter ikke på svaret. Et ja til at kigge bliver opfattet som et ja til at sende, og en vens nej lyder, som om man er blevet uvenner.',
        words: 'Øv begge sider: »Jeg vil ikke, og det er ikke, fordi du er dum.« Et barn, som stopper ved et nej, har gjort det helt rigtigt.',
        watch: 'Gå selv foran: Spørg barnet, før du fotograferer dets tårn, og brug kun billeder af børn, som forældrene har givet lov til. ' + UNDER,
      },
    },

    // ---------- 18. Fortæl med billeder, lyd og leg ----------
    'K:picture-talk': {
      title: 'Billedsamtale: hvad fortæller billedet?',
      objective: 'Barnet finder spor i et billede og siger, hvor på billedet det kan se det.',
      routine: 'Hæng et stort billede op bag et klæde, og løft kun ét hjørne. Hvad kan vi vide nu? Lidt mere, og nogle må skifte mening. Når hele billedet er fremme, er der et helt minut uden ord. Så stiller nogle børn sig som personerne på det og siger, hvad de mon hører og lugter. Hvad skete der lige før? Og lige efter? Lad klassen finde på det.',
      note: {
        mistake: 'Der bliver remset op, hvad der er, »en bold, et træ, en hund«, uden at noget hænger sammen.',
        words: 'Sig kun: »Hvad ser du, der får dig til at sige det?« Den ene sætning kan bæres med til alle billeder, også dem i avisen.',
        watch: 'Spørg det stille barn til sidst, så det har haft god tid til at se. Er billedet for fyldt, så brug et paprør som kikkert. Vælg kunst fra flere steder i verden, og spar jer for at spørge, hvad kunstneren mente.',
      },
    },
    'K:sound-story': {
      title: 'Vi spiller en lydfortælling',
      objective: 'Barnet hører, hvor lydene hører til i en historie, og laver dem på det rigtige sted.',
      routine: 'Sluk lyset. »Det er morgen på byggepladsen.« Hvad hører vi først? Et par børn finder på gravemaskinen med munden, andre et bræt, der falder, nogle fløjter. Du fortæller, og din arm er volumen: op og ned. Når den lander, er der helt stille. Spil det igen uden ord, og bed en gruppe ude på gangen gætte, hvor vi var. På arket lytter I til en ny historie og skriver tal ved lydene i den rækkefølge, de kommer.',
      note: {
        mistake: 'Alle laver alle lyde hele tiden, for det er skønt, og så kan man ikke høre, hvad der sker.',
        words: '»Din lyd kommer kun én gang. Den skal være klar.« Spørg efter forslag: »Hvad kan vi bruge til vind? Noget andet end munden?«',
        watch: 'Aftal stoptegnet, og brug det, før det bliver for højt. Et barn, der ikke bryder sig om larm, kan være dirigent eller sidde nær døren. Optager I, så er det på skolens udstyr, og filen bliver i klassen.',
      },
    },
    'K:pictures-and-words': {
      title: 'Billedbogsbiograf: billede, tekst og lyd',
      objective: 'Barnet sætter billede, ord og lyd sammen og fortæller, hvad billedet siger, som ordene ikke gør.',
      routine: 'Læs en side af en billedbog uden at vise billedet. »Hun smilede.« Hvem? Hvor? Vis det så. Vi vidste jo næsten ingenting! Prøv omvendt: Vis et opslag, og lad fire børn finde på hver sin sætning til. Se, hvilken der ændrer billedet mest. Gør rummet mørkt, brug en lampe og børnenes egne tegninger på væggen, og lad et hold stå for lyden. Popcorn er der ikke, men billetter kan I selv lave.',
      note: {
        mistake: 'Sætningen siger det, enhver kan se: »Der er en båd.« Så er billedet og ordene det samme to gange, og ingen bliver nysgerrig.',
        words: '»Hvad kan jeg ikke se på billedet? Hvad tænker hun på?« Læs den samme sætning glad, hemmelig og bange, og spørg, hvad der skete med billedet.',
        watch: 'Lampen er varm, og det er dig, der rører ved den; ledningen ligger langs væggen. Vis bøger, som skolen har, og børnenes egne ting. Nogle vil hellere være bag tegningen end foran publikum, og det er lige så vigtigt et job.',
      },
    },
    'K:film-storyboard': {
      title: 'Vores egen film, billede for billede',
      objective: 'Barnet sætter filmens billeder i rækkefølge og planlægger en lille film.',
      routine: 'Lad børnene fryse i en lang række, hver en smule længere fremme end den før: den første sidder, den sidste har sprunget. Gå langs rækken i rask gang, og kig til siden. Det ligner én, der rejser sig! Flyt så en klods hen over bordet, en tommelfingers bredde ad gangen, og sig klik ved hver. Tegn planen sammen på fire lapper papir, før nogen går i gang.',
      note: {
        mistake: 'Klodsen springer fra start til slut på to billeder, og filmen er forbi, før nogen ser den.',
        words: '»Hvor meget har den flyttet sig siden sidst? Vis mig det med to fingre.« Til planen: »Hvad er forskellen på den her og den næste?«',
        watch: 'Tabletten er skolens, står i et stativ og rører sig ikke; lav tre hold til tre opgaver: flyt, tryk, tæl. Filmer I legetøj frem for børn, er der ingen, der skal give lov. En film på fem sekunder er en stor ting.',
      },
    },
    'K:teach-a-game': {
      title: 'Lær os en leg',
      objective: 'Barnet forklarer en leg i den rigtige rækkefølge, så de andre kan være med.',
      routine: 'Gå ud, og bed et barn lære jer Bro, bro, brille eller en anden leg fra en fritidsklub eller et andet land. I gør præcis, som der bliver sagt, og går i stå, når noget mangler: »Hvor skal vi stå?« Så fortæller I legen igen, fra start, nu bedre. To hold lærer hver en leg og bytter medlemmer, der skal undervise. På arket hører I tre regler og finder den, der passer til legen. På det sværeste ark tegner barnet sit eget legekort; saml kortene i en kasse, og tag den med ud i frikvarteret.',
      note: {
        mistake: 'Forklaringen begynder med den sjove regel midt i legen, så ingen ved, hvor de skal stå.',
        words: '»Hvad er det allerførste, vi skal gøre?« og »Hvornår er legen slut?« Giver to børn hver sin regel, så sig: »Vi prøver begge måder.«',
        watch: 'Regler er forskellige fra by til by, og ingen har den ægte. Vælg lege, hvor ingen ryger ud for længe, og find sammen på en måde, så også børn med gips eller kørestol er med fra start.',
      },
    },

    // ---------- 19. Bogen om mig ----------
    'K:all-about-me-personal#det-kan-jeg': {
      title: 'Det kan jeg: mit eget ark til bogen',
      objective: 'Barnet fortæller og tegner, hvad det er blevet god til, og hvad det gerne vil lære.',
      routine: 'Stil jer i en ring. Et barn går ind i midten og viser noget, det kan nu, men ikke kunne, da I begyndte: slå kolbøtte, lukke en lynlås, fløjte. De andre klapper i samme takt hver gang, uanset om det er stort eller småt. Tag de gamle navneskilte og tegninger frem fra august, og læg dem ved siden af de nye. Hvad er der sket?',
      note: {
        mistake: '»Jeg kan ikke noget« betyder tit, at barnet leder efter det, de andre er gode til.',
        words: 'Kom med det, du har set: »I august ville du have hjælp med jakken. Og nu?« Spørg så: »Hvem kunne have glæde af, at du viste det?«',
        watch: 'Cykling, svømning og sang er noget, nogle har haft mulighed for, og andre ikke, så lad de tomme linjer være de vigtigste. Sammenlign kun barnet med sig selv. Arket er barnets og bliver ikke brugt som en vurdering.',
      },
    },
    'K:all-about-me-personal#min-ven-og-mig': {
      title: 'Min ven og mig: ens og forskellige',
      objective: 'Barnet spørger en anden, lytter til svaret og finder noget, de har til fælles.',
      routine: 'Læg to hulahopringe på gulvet, så de overlapper. To børn står i hver sin ring og svarer på små spørgsmål: Kan du lide regnvejr? Tager du sko på før jakken? Er svaret det samme, træder de ind i midten. Lav parrene ved at dele papirstrømper ud: De to, der får ens strømper, hører sammen, så det ikke er de sædvanlige makkere. Giv dem tre minutter til at finde noget, ingen af de andre ved. Tegn det så ind i arkets ringe.',
      note: {
        mistake: 'Den ene bestemmer, hvad begge kan lide, og den anden nikker.',
        words: '»Spørg først, og tegn så.« Nikker den ene hele tiden: »Er det også dig, eller er det mest ham?«',
        watch: 'Du laver parrene, så ingen skal vælges. Spørgsmålene handler om smag og leg, ikke om penge, rejser eller familie. Det er en god dag at lægge mærke til, hvem der blev overrasket over hvem, og sætte dem sammen igen.',
      },
    },
    'K:dictate-a-story': {
      title: 'Jeg fortæller, du skriver',
      objective: 'Barnet fortæller en historie, en voksen skriver den ned ord for ord, og barnet kan kende sine ord igen.',
      routine: 'Sæt en fortællestol i et roligt hjørne med en god lampe. Ét barn ad gangen fortæller, mens resten leger, og du skriver hvert ord, også »øh, og så«. Læs op, mens fingeren følger linjen, så barnet kan sige stop, hvis noget skal være anderledes. Senere på dagen spiller nogle af de andre historien, og fortælleren bestemmer, hvem der er hvem. Øv lytningen først med arket: Hvilken tekst er helt som det, der blev sagt?',
      note: {
        mistake: 'Barnet taler hurtigere, end du kan skrive, eller stopper ved hvert ord for at vente på dig.',
        words: '»Vent, din historie er så god, at jeg vil have det hele med.« Går den i stå, så læs det sidste højt, og ti stille. Det er bedre end et spørgsmål.',
        watch: 'Teksten er barnets: Lad dialekt og ord fra andre sprog stå, og spørg, før den bliver læst for nogen. ' + UNDER,
      },
    },
    'K:share-and-celebrate': {
      title: 'Vi viser vores bog frem',
      objective: 'Barnet viser noget frem, det har lavet, og siger noget venligt om en andens.',
      routine: 'Hold bogcafé med duge og blomster i syltetøjsglas. Halvdelen sidder ved bordene med deres bog om sig selv, den anden halvdel går rundt som gæster. Efter ti minutter bytter I. Øv i forvejen to ting: at bladre, så gæsten kan se, og at sige én bestemt ting, man kunne lide. Et par af børnene skriver menukort over dagens bøger. Forberedelsen klares med arket dagen før, så ingen skal finde på det hele midt i det.',
      note: {
        mistake: 'Alle siger »den er flot« uden at se efter. Værten læser ned i bordet eller bladrer så hurtigt, at gæsten kun når forsiden.',
        words: 'Hjælp gæsten: »Find én ting, du vil huske.« Hjælp værten: »Hvilken side er du gladest for? Så begynd dér.«',
        watch: 'Ingen skal stå foran hele klassen. Kommer der gæster hjemmefra, så sørg for, at hvert barn har en voksen at vise sin bog til, også når ens egne ikke kan komme. Sidder nogen alene, er du den næste gæst.',
      },
    },
  },
};
