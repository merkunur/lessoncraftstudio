'use strict';
/** Lærernoter, matematik i 3. klasse, forløb 11-15 (Daily Teaching System, 2026-12-29). Skrevet på dansk. */
module.exports = {
  loc: 'da',
  points: {
    // ---------- 11. Længde og areal ----------
    '2:measure-with-ruler#millimeter-maal-og-tegn-praecist': {
      title: 'Millimeter: mål og tegn præcist',
      objective: 'Eleven måler og tegner linjestykker i centimeter og millimeter.',
      routine: 'Find noget, der er tyndere end en centimeter: en mønt, et tændstikhoved, en negl. Eleverne gætter først i hånden, og så bliver linealen lagt helt tæt på. Vis de ti små mellemrum mellem to tal, og sæt ord på dem. Til sidst måler alle den samme viskelæderkant, og de forskellige svar kommer op på tavlen. Et par millimeter fra eller til er helt almindeligt, og det er værd at tale om.',
      note: {
        mistake: 'Der bliver målt fra linealens kant i stedet for fra stregen ved nul. Alle mål bliver det samme lille stykke forkerte.',
        words: '»Hvor står nullet på din lineal? Er det helt ude i kanten?« »Tæl de hele centimeter først og så de små streger.«',
        watch: 'Spids blyanterne, inden der bliver tegnet. En tyk streg er næsten en millimeter i sig selv. Skriv 6 cm 4 mm og 64 mm ved siden af hinanden, så det bliver tydeligt, at det er den samme længde sagt på to måder. Arket skal være printet i fuld størrelse, ellers passer målene ikke.',
      },
    },
    '3:convert-and-order-quantities': {
      title: 'Meter, centimeter og millimeter',
      objective: 'Eleven laver længder om mellem meter, centimeter og millimeter og sammenligner dem.',
      routine: 'Et bord er 1 m 20 cm. »Så det er lige så langt som 12 cm?« spørger du og holder en blyant op. Klassen protesterer, og nu skal der regnes: En meter er hundrede centimeter, og så er der tyve til. Lad hvert par finde tre ting i lokalet, gætte længden, måle dem og skrive længden på to måder. Sedlerne bliver byttet, og en anden gruppe kontrollerer.',
      note: {
        mistake: 'Tallene bliver sat efter hinanden uden at se på enheden, så 2 m 5 cm bliver til 25 cm.',
        words: '»Hvor mange centimeter er de to meter alene?« »Læg så resten oven i.«',
        watch: 'Bed eleverne om at vise længden med hænderne, inden de regner. Hvis svaret bliver mindre end en hånd, og de lige har vist en hel arm, opdager de det selv. Når enheden er lille, skal der mange af dem til.',
      },
    },
    '3:kilometres-and-metres': {
      title: 'Hvor langt er en kilometer?',
      objective: 'Eleven laver om mellem meter og kilometer og ved, hvor langt en kilometer er.',
      routine: 'Gæt, hvor I når hen, hvis I går en kilometer fra skoleporten. Skriv gættene op: Kirken, Brugsen, søen. Kig efter på et kort, og gå så turen en dag, hvor det passer. Det tager omkring et kvarter. Undervejs siger du til, hver gang I har gået hundrede meter, og klassen tæller dem. Ti af dem er en kilometer.',
      note: {
        mistake: '3 km 10 m bliver til 310 m eller 3.100 m. Pladserne i midten bliver ikke fyldt ud.',
        words: '»Tre kilometer, hvor mange meter er det?« »Læg nu ti til.« »Er det blevet mere end tre kilometer?«',
        watch: 'Turene på kortet er en god måde at regne på: Læg stykkerne sammen i meter, og lav dem om til sidst. Lad eleverne vise med fingeren, hvor de går hen, for nogle tager hele vejen, selv om der kun er spurgt om en del af den.',
      },
    },
    '3:perimeter': {
      title: 'Omkreds: gå langs kanten',
      objective: 'Eleven finder omkredsen af et rektangel ved at tælle eller lægge siderne sammen.',
      routine: 'En myre går hele vejen rundt om kanten af en bog og ender dér, hvor den begyndte. Kør med fingeren, mens klassen summer, og stop, når den er hjemme igen. Så langt har den gået, og det hedder omkredsen. Udenfor kan eleverne selv være myrer rundt om en sandkasse eller en blomsterkasse. De tæller skridt og sammenligner.',
      note: {
        mistake: 'Felterne langs kanten bliver talt i stedet for selve kanten. Så kommer hjørnerne til at gælde en gang for lidt.',
        words: '»Sæt en prik, hvor du begynder.« »Myren går på stregen, ikke inde i felterne.« »Er du tilbage ved prikken?«',
        watch: 'To sider er kendt, når man kender de to andre. Den, der siger det, slipper for at tælle så meget. Nogle lægger alle fire sammen, andre tager det dobbelte af de to; skriv begge måder op.',
      },
    },
    '3:same-perimeter': {
      title: 'Samme omkreds, ny form',
      objective: 'Eleven finder rektangler, der har samme omkreds, men ikke samme form.',
      routine: 'Hver gruppe får 12 lige lange pinde og skal bygge en indhegning til en kanin. Alle pinde skal bruges, og den skal have fire hjørner. Der kommer lange, smalle løsninger og en, der er et kvadrat. Stil dem op ved siden af hinanden på gulvet. Hegnet er lige langt hver gang, men kaninen har noget at sige til, hvor den helst vil bo.',
      note: {
        mistake: 'Eleven vælger det, der ligner mest. To figurer, der er lige brede, behøver ikke at have lige meget hegn.',
        words: '»Gå rundt om den første, og skriv tallet. Gå så rundt om den næste.« »Fik du lige mange?«',
        watch: 'Skriv omkredsen ved hver figur, også ved dem, der er forkerte. Det tager lidt længere tid, men så er svaret noget, man ved, og ikke noget, man synes. Kvadratet giver mest plads indenfor. Det skal ikke bevises, bare bemærkes.',
      },
    },
    '3:area-model': {
      title: 'Areal: tæl kvadraterne',
      objective: 'Eleven finder arealet af et rektangel ved at gange antallet af rækker med antallet i hver række.',
      routine: 'Dæk et bord med kvadratiske sedler, kant mod kant. Eleverne gætter antallet, når den øverste række er lagt. Læg nu kun en række ned langs siden, så der ligger et vinkelhak af sedler. »Nu behøver vi ikke at lægge flere«, siger du og venter på, at nogen kan forklare hvorfor. Så meget plads fylder bordet, og det hedder areal.',
      note: {
        mistake: 'Der bliver talt et felt ad gangen, og et par stykker bliver sprunget over. Eller hjørnefeltet bliver talt med i begge retninger og lagt til en ekstra gang.',
        words: '»Hvor mange er der i en række?« »Hvor mange rækker er der?« »Så gang.«',
        watch: 'Omkreds og areal bliver let blandet sammen. Sig, at omkreds er hegnet, og areal er græsset. Bed eleverne om at stryge hen over figuren med hele hånden, når det er arealet, de taler om.',
      },
    },
    '3:area-model#rektanglets-areal-laengde-gange-bredde': {
      title: 'Rektanglets areal: længde gange bredde',
      objective: 'Eleven regner arealet af et rektangel ud og skriver det i cm² eller m².',
      routine: 'Lav en kvadratmeter på gulvet af tape, en meter på hver led. Se, hvor mange elever der kan stå i den. Skriv m² på en seddel, og læg den midt i. Mål så lokalet i hele meter, og regn ud, hvor mange af den slags der er plads til. Til sidst klipper alle en kvadratcentimeter ud af papir og lægger den ved siden af. Så stor er forskellen!',
      note: {
        mistake: 'Siderne bliver lagt sammen i stedet for ganget. Eller der bliver skrevet cm, selv om det er felter og ikke en længde.',
        words: '»Er det langs kanten eller hele fladen?« »Hvad er det for nogle små felter, vi dækker med?«',
        watch: 'Nogle af rektanglerne er tegnet i centimeter og andre i meter, men de er næsten lige store på papiret. Tegningen er altså kun en skitse. Lad eleverne forestille sig den ene som et postkort og den anden som en have, inden de regner. Totallet oppe i luften læses som »kvadrat«.',
      },
    },
    '3:same-area': {
      title: 'Samme areal, ny form',
      objective: 'Eleven finder rektangler med samme areal og bruger gangestykker til at forklare det.',
      routine: '24 fliser skal lægges til en terrasse, og alle skal bruges. Parrene lægger klodser eller tegner på kvadreret papir. Skriv hver løsning på tavlen som et gangestykke: 3 · 8, 4 · 6, 2 · 12. Når ingen kan finde flere, kigger I listen igennem. Fem fliser i en række går ikke, for så er der nogle til overs.',
      note: {
        mistake: 'Den lange, tynde figur bliver kaldt den største, for øjet lader sig snyde af længden.',
        words: '»Hvor mange tern er der i den?« »Kunne du klippe den over og flytte om på den, så den lignede?«',
        watch: 'Her er det omvendt af dengang med hegnet: Nu er det pladsen, der er den samme, mens hegnet bliver længere eller kortere. Lad en elev sige det til klassen. Den, der er i tvivl, tæller ternene og skriver tallet på.',
      },
    },

    // ---------- 12. Vægt og rumfang ----------
    '3:weights-benchmarks-weighing': {
      title: 'Gram og kilogram: gæt, og vej',
      objective: 'Eleven vejer ting, laver om mellem gram og kilogram og regner med vægt.',
      routine: 'Stil et kilo sukker på bordet, og lad det gå rundt, så alle har mærket det. Find derefter noget, der vejer lige så meget: et penalhus, tre bøger, en sko. Eleverne lægger deres gæt frem, og først til sidst kommer vægten i brug. Det sjoveste er næsten altid det store, lette, for eksempel en badebold, som ingen troede på.',
      note: {
        mistake: '2 kg 50 g bliver til 250 g eller 2.500 g. De halvtreds gram får en forkert plads.',
        words: '»To kilo er to tusind gram. Og så halvtreds til.« »Et halvt kilo, er det mere eller mindre end det her?«',
        watch: 'Loddernes tal skal lægges sammen, før man kan svare. Det er let nok, men nogle læser kun det største. Tag også ordene et halvt kilo og halvandet kilo med; dem hører man i butikken.',
      },
    },
    '2:mass-grams#aflaes-vaegt-og-maalebaeger': {
      title: 'Aflæs vægt og målebæger',
      objective: 'Eleven aflæser et målebæger i milliliter og en vægt i gram.',
      routine: 'Hæld vand med rød frugtfarve i et målebæger, til det står midt imellem to tal. Sæt det i vinduet, og lad eleverne komme forbi en ad gangen og skrive det, de ser, på en lap papir. Læs dem alle sammen op. Bagefter undersøger I sammen, hvad de små streger er værd, og finder frem til det rigtige tal.',
      note: {
        mistake: 'Det nærmeste tal bliver skrevet, selv om vandet står lidt over. Stregen midt imellem har jo ikke noget tal på.',
        words: '»Hvor meget er der fra dette tal til det næste?« »Og hvad er så halvvejs?«',
        watch: 'De to ark har hver sin skala, så det, der gjaldt på det første, gælder ikke nødvendigvis på det andet. Øjnene skal ned i højde med vandet. På vægtene er det lodderne, der bestemmer: Læg dem sammen, når der er flere. At en bold og en bil kan veje det, der står, er kun noget, vi leger.',
      },
    },
    '3:litre-decilitre-centilitre': {
      title: 'Liter, deciliter og centiliter',
      objective: 'Eleven laver om mellem liter, deciliter og centiliter og regner med dem.',
      routine: 'En tom mælkekarton, et decilitermål og en balje vand. Før I hælder, siger alle, hvor mange deciliter kartonen kan rumme. Tæl højt, mens den bliver fyldt. Skær så toppen af en lille yoghurt, og mål den. Hæng en liste op med det, I ved nu: En liter er ti deciliter, og en deciliter er ti centiliter. Resten kan I regne jer til.',
      note: {
        mistake: '72 dl bliver til 72 liter eller 7 liter, og resten forsvinder. Eleven stopper ved det første tal, der ser rigtigt ud.',
        words: '»Hvor mange deciliter er en liter?« »Hvor mange hele liter kan du hælde op?« »Og hvad er der så tilbage?«',
        watch: 'Opskriften er det sted, hvor de fleste bliver glade for at regne. Er der tid, kan I lave den rigtigt. Så skal der spørges til allergi først, og det samme gælder, når nogen skal smage. Når svaret kan skrives på to måder, er begge gode, bare enheden er med.',
      },
    },
    '3:volume-cubes': {
      title: 'Klodstårne: hvor mange klodser?',
      objective: 'Eleven tæller klodserne i en bygning lag for lag, også dem man ikke kan se.',
      routine: 'Byg et tårn med tre gange to klodser i bunden og fire lag op. Stil det midt i rundkredsen. Dem, der sidder på den ene side, ser noget andet end dem på den anden. Eleverne skriver antallet uden at rejse sig, og så piller I tårnet ned et lag ad gangen. Seks, tolv, atten: Klassen hører selv tabellen komme.',
      note: {
        mistake: 'De felter, man kan se, bliver talt, så klodserne på hjørnet er med to gange. En klods viser jo flere sider.',
        words: '»Tag laget øverst. Hvor mange er der?« »Er det næste lag magen til?« »Hvor mange lag er der i alt?«',
        watch: 'Giv eleverne rigtige klodser at bygge efter tegningen, så bliver det hurtigt klart, hvad der er en klods, og hvad der er en side. Pladsen inden i en bygning hedder rumfang.',
      },
    },

    // ---------- 13. Geometri ----------
    '2:lines-parallel-perpendicular': {
      title: 'Punkt, linjestykke og linje',
      objective: 'Eleven tegner og navngiver punkter, linjestykker og linjer.',
      routine: 'To elever strammer en snor ud mellem sig. Hver ende er et punkt, og snoren er et linjestykke. Forestil jer så, at den fortsætter: ud gennem væggen, over skolegården, forbi månen, og det samme den modsatte vej. Det kalder man en linje, og den holder aldrig op. På tavlen viser vi den ved at tegne lidt forbi punkterne.',
      note: {
        mistake: 'Stregen stopper ved punkterne, også når der står linje. I daglig tale kalder vi jo alt for en streg.',
        words: '»Har den to ender?« »Eller bliver den ved?« »Så tegn lidt længere, så den kan komme videre.«',
        watch: 'Linealen skal ligge stille. Hold den med to fingre langt fra hinanden, og træk blyanten i ét træk. Linjestykket AE kan lige så godt hedde EA. Skriv det op, inden nogen bliver uenige om det.',
      },
    },
    '3:right-angles': {
      title: 'På jagt efter rette vinkler',
      objective: 'Eleven kender en ret vinkel og bruger et papirhjørne til at afgøre, om en vinkel er ret.',
      routine: 'Fold et stykke papir, lige som du vil. Fold det igen, så foldekanten lægger sig oven på sig selv. Nu har alle et hjørne, der er helt ret, og det er lige så godt som det dyreste værktøj. Send eleverne på jagt med det: døre, bøger, bladene på en plante. De tegner et fund, der passer, og et, der ikke gør.',
      note: {
        mistake: 'Kun de vinkler, der står lige op, bliver godkendt. Ligger den samme vinkel på skrå, ser den forkert ud.',
        words: '»Drej papiret, til dit hjørne passer ind.« »Ligger begge streger lige langs kanten?«',
        watch: 'Der kan være flere rette vinkler i den samme række, og måske ligner to af dem slet ikke hinanden. Længden af stregerne betyder ikke noget. Vis en vinkel med korte ben og en med lange, og læg papirhjørnet i dem begge.',
      },
    },
    '3:classify-quadrilaterals': {
      title: 'Firkanter: hvornår er det et rektangel?',
      objective: 'Eleven afgør, om en firkant er et rektangel, og begrunder det med vinklerne.',
      routine: 'Fire pinde og fire kugler af modellervoks giver en firkant, man kan skubbe til. Så længe hjørnerne er rette, er det et rektangel. Læn den til siden, og så er den noget andet, selv om pindene er de samme. Lad den gå rundt, og lad alle prøve at gøre den til et rektangel og tilbage igen. Skriv en regel, som klassen er enig om.',
      note: {
        mistake: 'Kvadratet bliver sat i den forkerte kasse, fordi det har sit eget navn. Det er et rektangel, som også har lige lange sider.',
        words: '»Har det fire rette vinkler? Så er det nok.« »En puddel er også en hund.«',
        watch: 'Brug papirhjørnet fra sidste gang i stedet for øjemål. De figurer, der er drejet lidt, narrer flest. Lad to, der er uenige, vise det for hinanden, før du siger noget.',
      },
    },
    '3:symmetry': {
      title: 'Hvor mange symmetriakser?',
      objective: 'Eleven finder alle symmetriakser i en figur.',
      routine: 'Klip en ligesidet trekant ud. Fold den, så de to halvdele dækker hinanden, og tegn folden op med farve. Drej trekanten, og prøv igen fra et andet hjørne. Tre folder bliver det til. Lad så eleverne folde et almindeligt ark A4 på samme måde. De fleste tror, at folden fra hjørne til hjørne virker, og papiret viser dem, at det gør den ikke.',
      note: {
        mistake: 'Den lodrette akse bliver fundet, og så er eleven færdig. De vandrette og de skrå er ikke undersøgt.',
        words: '»Prøv at dreje papiret lidt.« »Er der en ny?« »Fold den i tankerne. Rammer hjørnerne hinanden?«',
        watch: 'Lad dem tegne akserne ind på figuren med lineal, før de skriver tallet. Så kan man se, hvad der er talt. En udklippet figur til at folde er den bedste hjælp og også den bedste dommer.',
      },
    },
    '2:symmetry-complete#spejling-tegn-den-anden-halvdel': {
      title: 'Spejling: tegn den anden halvdel',
      objective: 'Eleven gør en figur på kvadreret papir færdig, så den bliver symmetrisk om en linje.',
      routine: 'Tegn en lodret linje midt på et stort net, og farv tre felter på den ene side. En elev kommer op og farver spejlbilledet på den anden side, et felt ad gangen. Klassen siger afstanden højt: »To felter fra linjen, altså også to på den her side.« Læg linjen ned, og tag et par stykker mere, så spejlbilledet kommer til at ligge nedenunder.',
      note: {
        mistake: 'Figuren bliver tegnet magen til i stedet for spejlvendt. Den flytter sig bare, som om den var kopieret.',
        words: '»Hvor mange felter er der til linjen? Tæl det samme på den anden side.« »Det, der ligger tættest på, skal også være tættest på her.«',
        watch: 'På det ene ark er billederne lagt ned, og linjen ligger vandret. Det er uvant, så gør det første billede færdigt sammen. Begynd ved linjen, og arbejd jer udad, række for række. Når det er farvet, kan man dreje papiret og se, hvad det forestiller.',
      },
    },
    '2:3d-faces-edges-vertices#klip-og-fold-fra-udfoldning-til': {
      title: 'Klip og fold: fra udfoldning til rumfigur',
      objective: 'Eleven siger, hvilken rumfigur en udfoldning bliver til, og folder den.',
      routine: 'Klip en tom morgenmadsæske op langs kanterne, mens klassen ser på, og bred den ud på gulvet. Hvor var bunden? Hvor var forsiden? En elev lægger hånden på en flade, og en anden peger på den, der kommer til at ligge overfor. Fold æsken sammen igen, og se efter.',
      note: {
        mistake: 'Fligene bliver klippet af, fordi de ligner noget, der er til overs. Så er der ikke noget at lime på.',
        words: '»Hvilke to kanter skal mødes?« »Fold først, og lim bagefter.«',
        watch: 'Print på karton, så holder figuren bedre. Eleven skal gætte, før saksen kommer frem, og tælle flader, kanter og hjørner igen på den færdige figur. Passer det ikke med gættet, er det bare spændende. Fold linjerne skarpt langs en lineal, og hold på fligene, mens limen tørrer.',
      },
    },
    '2:grid-coordinates#koordinater-skriv-dem-selv': {
      title: 'Koordinater: skriv dem selv',
      objective: 'Eleven finder felter ud fra koordinater og skriver selv koordinaterne til en tegning.',
      routine: 'To makkere sidder ryg mod ryg med hvert sit tomme net. Den ene farver fem felter i hemmelighed og læser dem op: C4, D4 og så videre. Den anden farver det, der bliver sagt. Vend jer om, og sammenlign. Er der et felt, der er røget forkert, går I tilbage og finder ud af, om det var læseren eller lytteren, der byttede om.',
      note: {
        mistake: 'Et felt bliver glemt, fordi eleven springer rundt i billedet. Den slags opdages først til sidst, når der er en tom plads.',
        words: '»Tag en række ad gangen, og sæt en lille prik i de felter, du har skrevet.« »Bogstavet først, så tallet.«',
        watch: 'Det første ark er et stort net med mange felter, og det tager tid. Del det, så to makkere tager hver sin farve. På det næste er det omvendt: Billedet er der, og det er koordinaterne, der mangler. Regneark på en computer bruger de samme navne til felterne, hvis nogen vil vide, hvad det kan bruges til.',
      },
    },

    // ---------- 14. Mønstre ----------
    '3:arithmetic-patterns': {
      title: 'Knæk mønstret: find reglen',
      objective: 'Eleven finder reglen i en talrække og skriver de tal, der mangler.',
      routine: 'Et skab har fået ny kode: 30, 55, 80, 105 og så et tal, som er visket ud. For at finde det må man først opdage, hvad der sker fra tal til tal. Eleverne skriver springet oven over mellemrummet, og når tre af dem er ens, har de reglen. Så får de lov til at lave en kode til sidemanden med et hul i midten i stedet for i enden.',
      note: {
        mistake: 'Der bliver kun kigget på de to første tal. Mangler et af dem, gætter eleven i stedet for at finde to naboer et andet sted.',
        words: '»Hvor står der to tal lige ved siden af hinanden? Begynd dér.« »Passer springet også længere henne?«',
        watch: 'Når der er et hul mellem to kendte tal, er der to spring på en gang. Det kræver, at man deler forskellen i to, og det er den svære del. Lad gerne eleverne bruge en tallinje. Rækkerne på det ene ark er tal fra 6-tabellen, og den, der ser det, bliver hurtigt færdig.',
      },
    },
    '3:figure-sequences': {
      title: 'Figurfølger: hvordan ser den næste figur ud?',
      objective: 'Eleven beskriver, hvordan en figur vokser, og finder antallet i de næste figurer.',
      routine: 'Læg en trekant af tre ispinde. Byg en til på siden af den, så de deles om en pind, og en til. Klassen tæller: tre, fem, syv. Giv tre elever hver deres farve til de nye pinde, så man kan se, hvad der kommer til hver gang. Skriv det i en tabel. Når der er fire tal i den, kan alle sige det femte uden at bygge.',
      note: {
        mistake: 'Antallet i den næste figur bliver fundet ved at tælle forfra hver gang. Eller eleven fordobler antallet af pinde og tror, at figur 6 er to gange figur 3. Med fliserne i opgave 4 passer det, og det er værd at tale om hvorfor.',
        words: '»Hvor sidder de nye? Farv kun dem.« »Hvor mange er der altså kommet til?«',
        watch: 'Tegningen kommer før tallene. Den, der har set, hvor figuren vokser, kan forklare tabellen; den, der kun har talt, kan ikke. Spørg også baglæns: Hvordan så den ud, lige før den blev til figur 2?',
      },
    },
    '3:input-output': {
      title: 'Talmaskiner: hvad gør maskinen?',
      objective: 'Eleven bruger en maskines regel frem og tilbage.',
      routine: 'En papkasse med en sprække i hver side bliver til en maskine. En elev sidder bagved med et hemmeligt kort: plus 6. Klassen stikker sedler ind, 4, 10, 15, og får svar ud på den anden side. Når tre har gættet reglen, tænder I for bakgear. Nu kommer 20 ud, og klassen skal sige, hvad der blev puttet ind.',
      note: {
        mistake: 'Reglen bliver brugt forlæns, også når det er det første tal, der mangler. Så bliver tallet for stort.',
        words: '»Hvilken vej peger pilen?« »Går vi med den eller imod den?« »Hvad gør vi for at komme tilbage?«',
        watch: 'Det er det samme som regnefamilierne fra tidligere i året: Plus og minus ophæver hinanden. Lad eleven kontrollere ved at sende sit svar gennem maskinen den rigtige vej. Det kan de gøre uden hjælp, og det er halvdelen af gevinsten.',
      },
    },
    '3:balance-equations': {
      title: 'Få begge sider til at passe',
      objective: 'Eleven finder det tal, der mangler, så begge sider af lighedstegnet er lige meget værd.',
      routine: 'En bøjle i en snor kan være en vægt, når der hænger en pose i hver ende. Kom fem klodser og fire til i den venstre og seks i den højre. Den hænger skævt. Eleverne siger, hvor mange der mangler, og bøjlen retter sig op, når de har ret. Skriv bagefter 5 + 4 = 6 + 3, og læs lighedstegnet som »er lige så meget som«.',
      note: {
        mistake: 'Summen af den venstre side bliver skrevet i det tomme felt. Eleven tror, at der altid står et facit efter lighedstegnet.',
        words: '»Hvad vejer den her side i alt?« »Og hvor meget ligger der allerede på den anden?«',
        watch: 'Nogle opdager en genvej: Når det ene tal bliver to større, skal det andet være to mindre. Så behøver man slet ikke at lægge sammen. Ros det, og lad dem vise det med klodser. Regn til sidst begge sider ud, og sammenlign.',
      },
    },
    '3:parity-of-sums': {
      title: 'Lige eller ulige sum?',
      objective: 'Eleven afgør, om en sum er lige eller ulige, uden at regne den ud.',
      routine: 'Stil fem elever op to og to: En står alene. Stil syv op ved siden af, og der er også en alene. Når de to grupper går sammen, får de to enlige hinanden i hånden, og alle har en makker. Prøv med andre antal, og skriv det op i et lille skema. Til sidst tør klassen love, hvordan det går, uden at nogen rejser sig.',
      note: {
        mistake: 'Hele stykket bliver regnet ud, selv om det ikke er nødvendigt. Det tager lang tid, og en regnefejl giver et forkert kryds.',
        words: '»Kig på det sidste ciffer. Hvem mangler en makker?« »To, der mangler, finder sammen.«',
        watch: 'Kun enerne tæller med, for tiere og hundreder går altid op i par. Få en elev til at vise det med ti centicubes. Reglerne står på arket, men de skal ikke læres udenad. Når man har stået i rækken og manglet en makker, kan man huske dem.',
      },
    },

    // ---------- 15. Store gangestykker ----------
    '3:times-tables#gang-med-tiere-4-30': {
      title: 'Gang med hele tiere',
      objective: 'Eleven ganger med hele tiere ved at bruge tabellen og tænke i tiere.',
      routine: 'Læg tre bunker på bordet med to tikroner i hver. Klassen siger: tre gange to tiere er seks tiere, altså 60 kroner. Skift mønterne ud med klodser: tre gange to er seks. Det er det samme regnestykke, bare med noget andet i bunkerne. Skriv dem under hinanden, og lad eleverne finde på det næste, som er lige så let.',
      note: {
        mistake: 'Der bliver sat et nul på uden at tænke over hvorfor. Så går det galt, når tabellen selv ender på nul, som i 5 · 60.',
        words: '»Hvor mange tiere er det? Sig det med ord.« »Tredive tiere, hvor meget er det?«',
        watch: 'Vi siger ikke bare »sæt et nul bagpå«. Når man siger »syv tiere«, ved man, hvad nullet betyder, og så holder reglen også senere. Stykkerne kommer i par på arket: først det lille, så det store.',
      },
    },
    '3:multiply-in-steps': {
      title: 'Del det op: 4 · 37',
      objective: 'Eleven ganger et etcifret tal med et tocifret ved at dele det op i tiere og enere.',
      routine: 'Tre klasser på 26 elever skal i biffen. Først tæller I tyverne: 60. Så resten: tre gange seks. Læg dem sammen, og bestil 78 billetter. En elev tegner det som en lang firkant på tavlen med en streg imellem de to dele. En anden siger: »Jeg tog 75 og lagde tre til.« Det er også rigtigt, og det kommer op ved siden af.',
      note: {
        mistake: 'Kun tierne bliver ganget, og enerne bliver lagt til, som de er. 6 · 23 bliver til 120 og 3.',
        words: '»Fem gange fire enere, er de med?« »Regn dem ud for sig.« »Peg på dem i firkanten.«',
        watch: 'Lad eleverne gætte først: Er det nærmest 100, 200 eller 300? Det fanger de værste fejl. Der er ikke en bestemt måde, det skal gøres på, og i de næste år lærer de flere. Den, der kan forklare sin egen, har nået det, vi vil. Det er i orden at bruge tabelkortet undervejs.',
      },
    },
    '3:four-representations': {
      title: 'Vis det samme på fire måder',
      objective: 'Eleven viser et gangestykke med ting, en tegning, ord og tal.',
      routine: 'Fire borde, fire opgaver: klodser, papir og farver, en historie, et regnestykke. Alle arbejder med 4 · 5, men de må ikke tale med de andre borde. Efter fem minutter går klassen rundt og kigger. Viser alle det samme, eller har et bord fået fem grupper med fire? Det giver en god snak, for svaret er 20 i begge tilfælde.',
      note: {
        mistake: 'Historien kommer til at handle om noget andet, for eksempel at lægge to tal sammen. Den lyder rigtig, men passer ikke til tegningen.',
        words: '»Vis mig de tre grupper i din historie.« »Hvad er otterne i din tegning?« »Hvilket regnestykke siger det samme?«',
        watch: 'Begynd med det felt, som virker lettest, og lad resten vokse ud af det. Historierne er det sværeste og det sjoveste. Læs et par op, og lad klassen pege på det sted i tegningen, som de handler om. En sød fejl i en historie må gerne blive til grin, når det er ens egen.',
      },
    },
    '3:two-step-word-problems#regnehistorier-i-to-trin-gange-og': {
      title: 'Regnehistorier i to trin: gange og dele',
      objective: 'Eleven løser en regnehistorie i to trin, hvor der også skal ganges eller deles.',
      routine: 'Læs op: »Vi har 5 bakker med 6 æg og taber 4 på vejen hjem.« Stop dér. Det er ikke et spørgsmål endnu, men eleverne kan allerede regne noget ud. De skriver det første, de kan finde, og bytter papir med sidemanden, som tager næste skridt. Bagefter fortæller parrene, hvad det første tal egentlig var: alle æggene, før de faldt.',
      note: {
        mistake: 'Kun det første trin bliver regnet, og det tal bliver skrevet som svar. Historien er ikke læst til ende.',
        words: '»Hvad ved vi nu? Sig det med ord.« »Er det svaret på spørgsmålet?«',
        watch: 'Felterne på arket viser vejen: Først a, så b. Sæt en blyantstreg i teksten, dér hvor første trin er slut. Når eleven kan sige, hvad tallet i a betyder, er det svære overstået. De, der gerne vil mere, kan lave en historie med to trin til en anden.',
      },
    },
  },
};
