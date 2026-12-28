'use strict';
/** Noter til den voksne, dansk (sprog), børnehaveklassen, forløb 1-3 (Daily Teaching System, 2026-12-28). Skrevet på dansk. */
const UNDER = 'Fortæller et barn om vold eller andre overgreb, så lyt roligt, spørg ikke ud, og lov ikke at holde det hemmeligt. Skriv barnets egne ord ned, og underret straks kommunen. Pligten er din egen, også når du har talt med din leder. Peger mistanken på en forælder, er det kommunen, der taler med hjemmet, ikke dig. Er barnet i fare nu, så ring 112.';
module.exports = {
  loc: 'da',
  points: {
    // ---------- 1. Lyttelege i samling ----------
    'K:listening-to-noises': {
      title: 'Hvad er det, der larmer?',
      objective: 'Barnet genkender en lyd uden at kunne se, hvor den kommer fra, og finder billedet af det, der laver den.',
      routine: 'Hæng et tæppe over to stole, og sæt dig bag det med et nøglebundt, en lynlås, en avis og en dåse med småsten. Lav én lyd ad gangen. Børnene peger på en tilsvarende ting på gulvet, før nogen siger et ord. Efter fire lyde overtager et barn pladsen bag tæppet. Gå så udenfor, luk øjnene i et minut, og sammenlign, hvad I hørte.',
      note: {
        mistake: 'Et barn råber sit bud, før lyden er slut, og de andre retter sig efter det.',
        words: 'Spørg til lyden, før tingen får navn: »Var den blød eller skarp? Blev den ved, eller stoppede den?« Barnet, der er nyt i dansk, svarer ved at pege og får ordet af dig bagefter.',
        watch: 'Læg mærke til, hvem der ser på de andre, før det peger. Det kan være hørelsen. Sæt barnet tæt på dig næste gang, og fortæl hjemmet, hvad du har set, så de kan tale med lægen eller sundhedsplejersken.',
      },
    },
    'K:greet-ask-and-tell': {
      title: 'Hej, jeg hedder …: hils, spørg og fortæl',
      objective: 'Barnet hilser på sin egen måde, siger sit navn og har en sætning klar, når det vil spørge, takke eller gøre noget godt igen.',
      routine: 'To tøjdyr mødes i garderoben og aner ikke, hvad de skal sige. Børnene hjælper dem i gang. Derefter er der musik i klassen: Alle går rundt, og når musikken stopper, hilser man på den nærmeste med et vink, en albue eller et ord. Spil så små optrin fra skolegården på hold. Den ene har brug for en hoppebold, den anden har den.',
      note: {
        mistake: 'Ordene er der i samlingen, men ikke midt i legen: Barnet stiller sig bare ved siden af og venter. Eller undskyldningen bliver sagt til dig og ikke til den, det gik ud over.',
        words: 'Giv en hel sætning med ud i frikvarteret: »Kan jeg være hunden?« Den er lettere at bruge end et åbent spørgsmål, for den giver barnet en rolle med det samme. En hilsen på et andet sprog er også en hilsen.',
        watch: 'De første uger er der børn, som ikke siger noget foran alle. Et nik eller et tegn bliver hilst igen med samme glæde som et ord, og ingen skal op at stå og præsentere sig, før de selv har lyst.',
      },
    },
    'K:whole-body-listening': {
      title: 'Øjne, ører og krop: sådan lytter vi',
      objective: 'Barnet prøver flere måder at lytte på, finder en, der hjælper det, og husker det vigtigste fra en lille historie.',
      routine: 'Fortæl den samme lille hændelse fra i morges tre gange: mens børnene ligger på ryggen, mens de går stille rundt, og mens de sidder med noget blødt i hænderne. Hvad kunne I huske hver gang? Leg derefter »gør det kun, når jeg siger dit navn først«. Når kroppene er varme, sætter I jer på gulvet med arket, og hver vælger den stilling, der virkede.',
      note: {
        mistake: 'Et barn sidder helt stille med foldede hænder og kan bagefter ikke fortælle noget. Et andet rullede rundt på tæppet og husker det hele.',
        words: 'Fortæl om dig selv: »Jeg hører bedst efter, når jeg tegner imens.« Spørg så: »Hvad hjælper dig? Ro, en pude eller at bevæge fødderne?« Alle svar duer.',
        watch: 'Bed ikke om øjenkontakt, og skriv den ikke ned som et mål. Et barn med høreapparat skal kunne se din mund. Aftal, hvad der er lagt frem til hvem, så hjælpen også er der til matematik.',
      },
    },
    'K:talk-rules': {
      title: 'Vores regler for samtale: én taler ad gangen',
      objective: 'Barnet venter på sin tur, lytter den anden færdig og er med til at aftale, hvordan klassen taler sammen.',
      routine: 'Begynd med at gøre det forkert: Du og en hånddukke (eller en kollega) taler på samme tid og ser hver sin vej. Hvad gik galt? Børnene spiller scenen om, så den bliver god. Gå ud og find en sten, der ligger rart i hånden; den bliver klassens talesten. På hold foreslår børnene så, hvad der skal gælde, og du skriver med deres egne ord. I samlingen vælger I tre forslag til væggen.',
      note: {
        mistake: 'Turen bliver husket, men ventetiden bliver brugt på ens egen historie: Den næste fortsætter, som om der ikke var sagt noget.',
        words: 'Et venligt »Hvad var det, Asger lige fortalte?« holder tråden, når det ikke lyder som en overhøring. Kommer der kun forbud på listen, så vend dem til noget, man kan gøre: »Løb ikke« bliver til »Gå, når du er inde«.',
        watch: 'Ti minutter i rundkreds er nok i august, og halvdelen af klassen er bedre end hele. Stenen må gives videre uden forklaring. Tag de tre aftaler frem igen efter fjorten dage, og byt den ud, der ikke virker.',
      },
    },
    'K:voice-that-fits': {
      title: 'Indestemme og udestemme',
      objective: 'Barnet vælger, hvor kraftigt det taler, efter stedet og efter, hvem der skal kunne høre det.',
      routine: 'Gå ud med det samme. To børn står over for hinanden og siger den samme sætning, mens de går et skridt længere væk for hver gang. Hvornår er almindelig stemme for lidt? Prøv det samme på gangen og i et stille hjørne. Find sammen et tegn med hånden, der betyder »skru ned«.',
      note: {
        mistake: 'Udestemmen bliver til noget forbudt, og så hvisker barnet også på boldbanen.',
        words: 'Spørg efter lytteren: »Hvem skal kunne høre det?« I stedet for »tys« kan du sige: »Kom tættere på, så er en lille stemme nok.«',
        watch: 'En meget kraftig stemme hver dag kan være et tegn på, at barnet ikke hører sig selv; sig det til hjemmet. Før en tur øver I også det store råb, for har man mistet de andre af syne, bliver man stående og råber.',
      },
    },
    'K:listen-and-follow-directions': {
      title: 'Lyt, og farvelæg: tøj til efteråret',
      objective: 'Barnet hører en besked til ende, holder den fast og gør det, den siger.',
      routine: 'Brug garderoben: »Sæt først madkassen på hylden, og hent så din drikkedunk.« Se, hvem der stadig har begge dele i hovedet på vej tilbage. I klassen styrer børnene et tøjdyr med beskeder i to led, og det gør altid nøjagtig, hvad der bliver sagt. Når det kører, lægger I farverne frem. Læs hele beskeden på arket op, før nogen rører en blyant.',
      note: {
        mistake: 'Hånden går i gang ved det første ord, og resten når aldrig ind. Når beskeden har to led, er det tit kun det sidste, der bliver til noget.',
        words: 'Hold tøjet op, og sig navnene sammen, før farverne kommer i spil: »hue, vanter, trøje, regnjakke, halstørklæde«. Bagefter siger barnet beskeden til en bamse: »Først vanterne, så huen.«',
        watch: 'Prøv at skille tingene ad: Hørte barnet det ikke, glemte det halvdelen, eller er ordet halstørklæde bare nyt?',
      },
    },

    // ---------- 2. Mit navn ----------
    'K:write-my-name': {
      title: 'Mit navn: bogstaver og prikker',
      objective: 'Barnet klapper stavelserne i sit navn, finder navnet blandt de andres og kender det første bogstav.',
      routine: 'Syng godmorgen til ét navn ad gangen, og klap det. Barnet hopper sit navn på fliserne i skolegården, et hop for hvert klap. Læg så alle navnekort på gulvet, og lad børnene finde deres eget. Se også efter kort, der næsten ligner. På mindre hold kører fingeren hen over navnet, og barnet fortæller, hvilke bogstaver det allerede kender.',
      note: {
        mistake: 'Navnet bliver til ét langt klap, fordi slutningen glider med, for eksempel i Mikkel. Kortet kan også være kendt på et klistermærke eller en krøllet kant og ikke på bogstaverne.',
        words: 'Sig begge dele om det første bogstav: »Det hedder æm« og bagefter »Det siger mmm«. Går det for hurtigt, så læg en hånd under hagen: »Hvor mange gange går hagen ned?«',
        watch: 'Spørg hjemmet, hvordan navnet udtales og staves, før det kommer på væggen. Bogstaver fra andre skriftsprog er lige så rigtige som vores. Navne er lange og korte, og det bliver ikke til en konkurrence.',
      },
    },
    'K:all-about-me-personal': {
      title: 'Jeg farvelægger mit navn og laver min navneplakat',
      objective: 'Barnet pynter bogstaverne i sit navn, tegner sig selv og fortæller det om plakaten, som det har lyst til.',
      routine: 'Læg løse bogstaver frem, og lad barnet bygge sit navn under navnekortet. Imens tegner du navnet med hule bogstaver øverst på arket. Så er der værksted med akvarel, farvekridt og stofrester. Plakaterne hænges op ved knagerne i børnehøjde. Gå på udstilling to og to, og sig én ting, I har fået øje på hos den anden. Færdige børn bygger navnet i pinde og kogler ude.',
      note: {
        mistake: 'Et bogstav bliver lagt med bunden i vejret, eller navnet bygges fra højre. Det sker også, at mellemrummene bliver malet, og selve bogstaverne står hvide.',
        words: 'Sæt en lille prik under det første bogstav: »Herfra kører dit navn.« Spørg åbent til tegningen, så bestemmer barnet selv, hvad de andre får at vide.',
        watch: 'Nogle bliver færdige på ti minutter, andre skal bruge to dage; begge dele er i orden. Der skal ikke foto på. Skriver familien også navnet med et andet alfabet, så gør plads til begge.',
      },
    },
    'K:letter-formation#jeg-skriver-mit-navn': {
      title: 'Jeg skriver mit navn',
      objective: 'Barnet følger bogstaverne i sit navn fra det rigtige sted og prøver derefter at skrive navnet selv.',
      routine: 'Først stort: Skriv navnet på muren i skolegården med en våd pensel, eller med en pind i sandet. Når du viser et bogstav i luften, står du med ryggen til børnene, så retningen er den samme for alle. Inde skriver du modellen på arket, mens barnet ser på, og fortæller, hvor blyanten begynder. Tag fire eller fem børn ad gangen; resten leger skole eller posthus imens.',
      note: {
        mistake: 'Streger bliver trukket nedefra og op, og det runde a kører den forkerte vej rundt. Den øverste linje er skrevet med omhu, den nederste er klaret i en fart.',
        words: 'Sæt ord på bevægelsen: »Ned til gulvet, op igen, og over bakken.«',
        watch: 'Et kort, tykt farvekridt giver tit et bedre greb end en påmindelse. Den venstrehåndede skal have modellen til højre for sig. Kan et barn kun skrive forbogstavet, så er det dér, I begynder; arket gemmes til at se tilbage på.',
      },
    },
    'K:type-my-name': {
      title: 'Mit navn på tastaturet',
      objective: 'Barnet finder bogstaverne i sit navn på et tastatur og skriver navnet på en skærm.',
      routine: 'Et gammelt, løst tastatur på gulvet er det bedste sted at begynde: Find bogstaver, I kender, og led sammen efter Å. To og to får derefter en computer eller tablet. Navnekortet står op ved siden af, og makkeren peger på det næste bogstav. Gør skriften så stor, at navnet fylder skærmen, og print det til kassen eller skuffen. De andre laver tastaturer af karton til kontorlegen.',
      note: {
        mistake: 'Fingeren bliver liggende, og skærmen fyldes med den samme bogstavrække. Tasten viser et stort bogstav, men der kommer et lille frem, og så tror barnet, at det har trykket forkert.',
        words: 'Lær dem et let tryk: »Bank på, og slip.« Om det lille bogstav: »Det er det samme, bare i andet tøj.« Prøv sletteknappen sammen én gang, så er den ikke farlig.',
        watch: 'Kun fornavnet bliver skrevet, ingen andre oplysninger. Skolens egne maskiner er logget på i forvejen, så ingen skal huske en kode.',
      },
    },
    'K:all-about-me-personal#det-her-er-mig': {
      title: 'Det her er mig',
      objective: 'Barnet fortæller med tegning og ord, hvem det er, og hvad det godt kan lide.',
      routine: 'Stil spejle frem: Hvordan sidder øjenbrynene, hvor mange fregner er der, hvilken vej vender håret? Barnet tegner det, det ser. Så stemmer I med fødderne om jeres yndlingsting: I det ene hjørne ligger en bog, i det andet en bold, i det tredje en grydeske. Hvem står du sammen med? Skriv det, barnet fortæller, ved siden af tegningen. Ordlinjerne på arkene er til dig og til de børn, der har lyst.',
      note: {
        mistake: 'Tegningen bliver magen til sidemandens, eller alle spørgsmål får svaret »ved ikke«, fordi barnet leder efter det, du gerne vil høre.',
        words: 'Giv to muligheder: »Vil du helst lege inde eller ude?« Om tegningen siger du det, du ser, og ikke det, du gætter.',
        watch: 'I feltet med familien tegner barnet dem, det selv vil have med: én voksen, to hjem, en bedstemor eller en hund. Feltet må stå tomt, og der bliver ikke spurgt til det, mens andre hører på. ' + UNDER,
      },
    },

    // ---------- 3. Rim, remser og sange ----------
    'K:rhyme-and-beat-in-poems': {
      title: 'Remser: klap rytmen, og find rimet',
      objective: 'Barnet siger en remse sammen med de andre, holder rytmen og hører to ord, der rimer.',
      routine: 'Syng og ro »Ro, ro til fiskeskær« to og to på gulvet med hinanden i hænderne. Anden gang flytter rytmen ned i lårene, tredje gang ud på en tromme. Tag den samme remse på det samme tidspunkt hver dag, for eksempel når I stiller op til frugt, til den kommer af sig selv. På arket er det en broremse; leg den i skolegården, før I tager fat på rimordene.',
      note: {
        mistake: 'Barnet svarer med et ord fra samme verden: Til fisk siger det vand.',
        words: 'Sig to rimord lige efter hinanden, »hat, kat«, og træk slutningen ud. Til vand kan du svare: »De hører sammen, fisk og vand. Lyder de også ens?«',
        watch: 'Mange gamle remser har ord, som ingen bruger mere, og kirker og kejsere; de er med for rytmens skyld. Spørg hjemmene efter en remse på deres sprog.',
      },
    },
    'K:rhyme': {
      title: 'Find to billeder, der rimer',
      objective: 'Barnet siger, hvad billederne forestiller, og finder ved at lytte de to, der rimer.',
      routine: 'Læg hulahopringe på gulvet, én til hvert par. Sig to ord. Rimer de, så hop ind i ringen; ellers bliver I siddende på hug. Begynd med tydelige par som bål og ål. Så kommer fælden: bål og båd begynder ens, men er det et rim? Ved bordet siger alle billedernes navne højt i kor, før den første streg bliver tegnet, for et rim kan høres og ikke ses.',
      note: {
        mistake: 'To ord, der begynder med samme lyd, bliver taget for et rim. Kalder barnet musen for en rotte, forsvinder et rigtigt par.',
        words: 'Skær begyndelsen af: »Sig bål uden b. Sig ål. Det samme!« Når navnet er et andet: »Det kan man godt sige. På arket her er det en mus.«',
        watch: 'Læs selv ordene op, så tit der bliver spurgt. Taler et barn utydeligt, hører det tit rim bedre, end det kan sige dem; lad det pege.',
      },
    },
    'K:finger-rhymes': {
      title: 'Fingerremser: ti små fingre',
      objective: 'Barnet siger en fingerremse, bevæger fingrene efter tur og kender deres gamle navne.',
      routine: 'Hænderne sover som to knytnæver. Fingrene vågner, én for én, og strækker sig. Læs remsen langsomt, og lav bevægelserne spejlvendt, så børnene kan gøre det samme som dig. Tag den igen i køen, i garderoben og før madpakkerne, til et barn begynder at føre an. Tryk fem fingerspidser i vandfarve, giv hver af dem et ansigt, og leg remsen med dem.',
      note: {
        mistake: 'Guldbrand vil ikke op alene og tager Langemand med, og det kan godt ærgre.',
        words: 'Trøst med viden: »Den finger er sløv på os alle sammen. Hjælp den lidt med den anden hånd.«',
        watch: 'Hænder er forskellige. Remsen kan leges med tæerne, med én hånd eller i makkerens håndflade, og har I et barn, der mangler en finger, så aftal med det og hjemmet, hvordan I gør. Farven bliver vasket af bagefter.',
      },
    },
    'K:same-or-different-words': {
      title: 'Ens eller forskellige? Lyt helt til ende',
      objective: 'Barnet hører to ord helt til ende og siger, om de er ens, eller om de kun begynder ens.',
      routine: 'Børnene sidder ryg mod ryg. Du siger to ord. Er de ens, læner parret sig mod hinanden; er de forskellige, slipper de. Begynd med ord, der ligger langt fra hinanden, som sko og traktor. Så kommer de lumske, der begynder ens: skål og skab, tand og tang. Lad et par børn stå for ordene i de sidste runder. Når du læser arkets ord op, lukker børnene øjnene.',
      note: {
        mistake: 'Den første lyd er den samme, og så er svaret givet, før ordet er sagt færdigt.',
        words: 'Træk slutningen ud: »Skå-l. Ska-b. Hvad hørte du allersidst?« Hold en hånd op for hvert ord, så der er to ting at sammenligne, og fortæl kort, hvad ordet betyder, hvis det er nyt.',
        watch: 'Sig ordene i samme toneleje; en stemme, der går op, røber svaret. Tager det samme barn fejl uge efter uge, eller hører det dårligt efter en forkølelse, så foreslå hjemmet at få hørelsen undersøgt.',
      },
    },
    'K:finish-the-rhyme': {
      title: 'Gør rimet færdigt',
      objective: 'Barnet finder det sidste ord i et lille vers, så det både rimer og passer.',
      routine: 'Læs et kendt rimeeventyr eller en børnebog på vers, og ti stille lige før linjens sidste ord. Klassen gør den færdig. Digt så videre på jeres egne: »Inde i vores gamle skur bor en trold, der er så …« Alle bud bliver sagt højt, og I lytter efter, hvilke der rimer: sulten eller sur? Lad børnene digte i små grupper, mens de går en runde i skolegården.',
      note: {
        mistake: 'Svaret passer til historien, men rimer ikke: Trolden er jo sulten.',
        words: 'Giv plads til begge: »Sulten er den helt sikkert. Hvad lyder ligesom skur?« Et opdigtet ord kan få et spørgsmål med på vejen: »Hvordan ser sådan en ud?«',
        watch: 'Læs hvert vers to gange, før nogen svarer, og lad en af dem, der tænker længe, komme til først.',
      },
    },
    'K:rhyme#rimevendespil-og-rimdomino': {
      title: 'Rimevendespil og rimedomino',
      objective: 'Barnet siger ordene på kort og brikker højt og finder dem, der rimer, sammen med andre.',
      routine: 'Hver får et billede på ryggen og skal finde sin rimmakker ved at spørge sig for i klassen. Bagefter sætter I jer ved bordene. Vendespillet spilles første gang med alle kort synlige, to eller tre børn og otte kort. Dominoen lægges i en ring på gulvet; mangler den sidste brik, går I ringen rundt og siger parrene højt. Klip et sæt i forvejen til dem, som saksen tager al kraften fra.',
      note: {
        mistake: 'Parrene bliver valgt efter, hvad der hører sammen på billedet: to dyr eller to ting at have på. I vendespillet kører farten nogle gange fra ordene, så ingen siger dem mere.',
        words: 'Lav en regel for bordet: »Kortene er dine, når begge ord er sagt højt.« Et andet navn for tingen er ikke forkert; spørg bare, hvad der rimer i vores spil.',
        watch: 'For nogle er det sværere at vente end at rime; de spiller to og to. Spil imod uret som hold, så er der ingen, der taber. Brug kun ét af spillene pr. gang, og gem det andet i en kuvert til en regnvejrsdag.',
      },
    },
    'K:rhyme#hvilket-ord-rimer-ikke': {
      title: 'Hvilket ord rimer ikke?',
      objective: 'Barnet hører tre ord og finder det, der ikke rimer på de to andre.',
      routine: 'Tre børn får hvert et ord og siger det efter tur: hytte, bytte, kasse. De andre lytter sig frem til ordet i det forkerte selskab og finder et bedre til det. Skift, til alle har båret et ord. Tag klodser med til bordet: én for hvert ord, så der er noget at pege på. På arket siger I de tre billeder fra venstre mod højre, og så en gang til i en anden rækkefølge.',
      note: {
        mistake: 'Det første ord er glemt, når det tredje er sagt, og så bliver der peget på det sidste.',
        words: 'Del opgaven: »Hytte og bytte. Rimer de? Hytte og kasse. Hvad med dem?«',
        watch: 'At holde tre ord i hovedet er en kunst for sig, og klodserne tager noget af arbejdet. Del niveauerne ud fra den samme bunke, så ingen ark ser ud til at være for de mindste.',
      },
    },
  },
};
