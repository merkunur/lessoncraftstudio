'use strict';
/**
 * Danish substitute lessons (vikartimer), dansk, 3. klasse: the texts by worksheet type (da-units-lit-3, 2026-12-28). Every text is true of ALL pages
 * of its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as du; » … « is what is said to the class.
 * Nobody is asked about home, family or feelings. A type whose text another Danish file of the school years owns keeps that text there.
 * Merged by apply-texts.js.
 */
const fs = require('fs'), path = require('path');
const T = {}, add = (point, type, say, first, stuck) => { T[type] = [point, { say, first, stuck }]; };

// --- læse
add('3:story-evidence', 'G3-738', '»I dag er det ikke nok at have ret. I skal også kunne pege på det sted, der viser det.«',
  'Læs historien højt, mens eleverne følger med. Lad dem læse den igen for sig selv. Tag det første spørgsmål sammen, og bed alle lægge en finger på den linje, der hjælper, før nogen svarer.',
  'Læs spørgsmålet højt, og dæk halvdelen af teksten til. »Er det her eller i den anden halvdel?« Så er der kun lidt at lede i.');
add('3:characters-actions', 'G3-739', '»En forfatter skriver sjældent: Han var glad. I stedet viser forfatteren det med det, personen gør.«',
  'Vis uden ord, at du er genert: Se ned, og træk ærmerne ud over hænderne. Hvad så eleverne, og hvad tænkte de? Læs så historien højt, og find det første sted, hvor en person gør noget, der viser en følelse.',
  'Lad eleven stille sig, som personen står i historien. »Hvordan har man det, når man står sådan?«');
add('3:central-message', 'G3-740', '»En historie handler om det, der sker. Men tit handler den også om noget større. Det kalder vi temaet.«',
  'Fortæl »Skildpadden og haren« på fire sætninger. Hvad sker der? Og hvad kan man lære? Skriv de to svar i hver sin kolonne på tavlen. Læs så den første historie på arket sammen.',
  'Spørg: »Hvad ved personen til sidst, som personen ikke vidste i begyndelsen?« Svaret er tit tæt på temaet.');
add('3:context-clues', 'G3-973', '»Ukendte ord er ikke farlige. Resten af teksten har spor, og dem skal I finde i dag.«',
  'Skriv på tavlen: »Muren var så skrøbelig, at den faldt, da katten sprang op på den.« Hvad betyder »skrøbelig«? Sæt streg under det, der hjælper. Gør så det samme med det første ord på arket.',
  'Lad eleven læse sætningen med »noget« i stedet for ordet. Hvad kunne der stå? Prøv svaret i sætningen bagefter.');
add('3:events-cause-effect', 'G3-501', '»Hvorfor skete det, og hvad skete der så? De to spørgsmål går vi på jagt med i dag.«',
  'Slip en blyant. »Den faldt, fordi jeg gav slip.« Skriv årsag og virkning på tavlen, og sæt de to dele på plads. Læs teksten på arket højt, og find den første årsag sammen.',
  'Prøv at sætte »fordi« mellem de to dele. Giver det mening? Så står årsagen lige efter »fordi«.');
add('3:opinion-and-reasons', 'G3-548', '»Et faktum kan man tjekke. En mening kan man være uenig i. Vi øver os i at høre forskellen.«',
  'Sig to sætninger: »Bordet har fire ben.« »Bordet er grimt.« Hvilken kan vi måle eller tælle os frem til? Læs så den første opgave på arket sammen, og bliv enige om, hvordan man kan tjekke den.',
  'Spørg: »Kunne to mennesker sige hver sit og begge have ret?« Hvis ja, er det en mening.');
add('3:mark-key-words', 'G3-671', '»Hvis I sætter streg under alt, har I ikke valgt noget. I dag skal hver streg være et valg.«',
  'Skriv en sætning fra en fagbog på tavlen. Eleverne siger, hvilke to ord man skal huske, og I sætter streg under dem. Læs så det første afsnit på arket højt, og vælg nøgleordene i fællesskab.',
  'Læs afsnittet, og læg papiret væk. Det ord, eleven husker, er ofte et nøgleord.');
add('3:main-idea-key-details', 'G3-672', '»Et afsnit handler om én ting. Finder I den, har I også overskriften.«',
  'Sig: »gynge, rutsjebane, sandkasse«. Hvad er overskriften? Læs så det første afsnit på arket højt. Hvad handler alle sætningerne om? Bliv enige om et svar, før eleverne arbejder videre.',
  'Læs én sætning ad gangen, og spørg: »Hvad handler den om?« Det, der bliver nævnt igen og igen, er hovedsagen.');
add('3:folk-tale-features', 'G3-751', '»Eventyr ligner hinanden, og det er der en grund til. I dag leder vi efter det, der går igen.«',
  'Lad klassen nævne eventyr, og spørg: »Hvem er ond? Hvad er der tre af? Er der noget magisk?« Læs så eventyret på arket højt, og find det første kendetegn sammen.',
  'Stil ét spørgsmål ad gangen: »Hvem hjælper?« Lad eleven finde personen i teksten, før svaret skrives.');
add('3:kinds-of-traditional-tales', 'G3-979', '»En fabel, et sagn og et eventyr er alle sammen gamle fortællinger. Men de vil ikke det samme.«',
  'Skriv på tavlen: fabel = dyr og noget at lære, sagn = hører til et bestemt sted. Læs den første tekst på arket. Hvem er med? Er der et stednavn? Så ved I, hvad det er.',
  'Led efter to ting: et dyr, der taler eller tænker, og et navn på et sted. Det ene er spor efter en fabel, det andet efter et sagn.');
add('3:tales-from-around-the-world', 'G3-752', '»Mennesker fortæller eventyr i alle lande, og tit handler de om det samme.«',
  'Find de lande, der er nævnt på arket, på et kort eller en globus. Læs det første eventyr højt, og lad en elev genfortælle det på tre sætninger. Så svarer eleverne på spørgsmålene.',
  'Læs slutningen en gang til. »Hvem klarede sig bedst, og hvorfor?« Det fører tit til svaret.');
add('3:norse-myths', 'G3-754', '»Vikingerne fortalte om guder, der både var stærke, kloge og ret så dumme. Her er en af historierne.«',
  'Skriv de navne op, der er på arket, og sig dem sammen. Læs myten højt som en spændende historie. Tal om, hvem der gør hvad, før eleverne går i gang med opgaverne.',
  'Lad eleven tegne en lille figur for hver person og skrive navnet ved. Så er det lettere at holde styr på dem.');
add('3:story-endings', 'G3-837', '»En slutning skal svare på det, læseren går og venter på. Den må gerne overraske.«',
  'Læs historien på arket højt. Spørg: »Hvad vil I gerne vide nu?« Skriv spørgsmålet på tavlen. Hør tre idéer, der svarer på det. Så skriver hver elev sin egen.',
  'Lad eleven fortælle slutningen højt først. Skriv det første ord for eleven, og lad resten komme.');
add('3:answer-with-evidence', 'G3-760', '»Læs det hele, også de små tekster ved siden af. Svaret kan gemme sig alle steder.«',
  'Lad eleverne pege: Hvor er teksten? Hvor er faktaboksen? Hvor er billedteksten? Læs overskrifterne i kor. Tag det første spørgsmål sammen, og sig, hvor på siden beviset står.',
  'Find det vigtigste ord i spørgsmålet, og led efter netop det ord eller noget, der ligner, på siden.');
add('3:text-features-search-tools', 'G3-761', '»Ingen læser en fagbog fra ende til anden for at finde ét svar. Man slår op.«',
  'Tag en fagbog fra klassen, og vis indholdet forrest og stikordsregisteret bagest. Slå ét ord op sammen. Se så på arket: Hvilken slags liste er det? Tag det første spørgsmål i fællesskab.',
  'Lad eleven køre fingeren ned ad listen, til ordet er der, og så læse tallet ud for det.');
add('3:who-wrote-it-and-why', 'G3-763', '»Alle tekster vil noget. Nogle vil fortælle, nogle vil more os, og nogle vil have os til at gøre noget.«',
  'Skriv informere, underholde og overtale på tavlen, og giv et eksempel på hver: en køreplan, en vits og en reklame. Læs den første tekst på arket. »Hvad vil den med os?«',
  'Spørg: »Hvad gør du, når du har læst den? Griner du, ved du noget nyt, eller får du lyst til noget?«');
add('3:maps-diagrams-photos', 'G3-765', '»Tal kan fortælle en historie, når man ved, hvordan man læser dem.«',
  'Læs overskriften sammen, og find ud af, hvad tallene måler: grader, timer eller noget helt andet. Peg på én række eller én søjle, og sig den som en hel sætning. Tag så det første spørgsmål.',
  'Lad eleven lægge en lineal under rækken eller ved toppen af søjlen, så blikket ikke hopper.');
add('3:chapters-scenes-stanzas', 'G3-684', '»Man kan se, hvad en tekst er, før man har læst et eneste ord. Se på formen!«',
  'Hold arket op på afstand. Er der korte linjer? Står der navne med store bogstaver? Læs teksterne højt, og lad to elever, der har lyst, læse replikkerne. Tag så den første opgave sammen.',
  'Led efter tre spor: korte linjer, navne foran det, der bliver sagt, eller sætninger, der fylder hele linjen.');
add('3:poem-rhyme-simile-repetition', 'G3-755', '»Et digt skal høres. Vi læser det højt først og undersøger det bagefter.«',
  'Læs digtet to gange: først du, så hele klassen. Hvilke billeder kom der i hovedet? Find et sted, hvor noget bliver sammenlignet med noget andet. Så arbejder eleverne videre selv.',
  'Læs to linjer højt, og hold lidt på det sidste ord. Lyder de ens? Er der noget, der »er« noget, det ikke kan være, så er det et sprogligt billede.');
add('3:song-lyrics', 'G3-158', '»En sangtekst er næsten et digt. I dag læser vi den uden musik.«',
  'Læs verset højt i kor. Er der ord, ingen bruger mere? Gæt på dem sammen. Kender klassen sangen, så syng den en enkelt gang. Bagefter arbejder eleverne med arket.',
  'Forklar det svære ord med et nyt. Lad så eleven læse linjen igen med det nye ord i.');
add('3:wordplay', 'G3-157', '»Den bedste vits er den, hvor et ord snyder én. Hvilket ord er det?«',
  'Fortæl: »Hvilket horn kan ingen spille på? Et næsehorns.« Hvad kan »horn« betyde? Tegn begge dele på tavlen. Læs så den første tekst på arket. Hvilket ord snyder os der?',
  'Lad eleven tegne begge betydninger som små streger. Så kan man se, hvad der er sjovt.');
add('3:who-is-it-chain', 'G3-053', '»Han, hun, den og det er små ord, der peger tilbage. I dag følger vi dem.«',
  'Skriv: »Ida fandt en krabbe. Hun kildede den.« Træk en pil fra »hun« til Ida og fra »den« til krabben. Læs så teksten på arket højt, og tag det første ord sammen.',
  'Sæt navnet ind i stedet for det lille ord, og læs sætningen. Lyder den rigtig, er det den rigtige.');
add('3:comics-and-picture-books', 'G3-758', '»I en tegneserie må man læse to ting på én gang: ordene og det, man ser.«',
  'Læs ruderne i rækkefølge. Forskellige elever læser boblerne, og alle laver lydordene. »Hvad skete der mellem to af ruderne?« Tag så den første opgave sammen.',
  'Lad eleven pege på formen af boblen. Er der små cirkler, eller er der en spids? Det fortæller, om nogen tænker eller taler.');
add('3:check-a-claim', 'G3-047', '»At noget står skrevet, gør det ikke sandt. Hvordan finder man ud af det?«',
  'Sig: »En struds stikker hovedet i sandet.« Mange tror det. Hvem kunne man spørge? Skriv forslagene op, og sæt et plus ved dem, man kan stole på. Læs så den første opgave på arket sammen.',
  'Stil tre spørgsmål om hver kilde: »Hvem siger det? Hvornår? Vil de sælge noget?«');
add('3:ask-permission-and-name-the-maker', 'G3-020', '»Den, der har lavet et billede eller en tekst, bestemmer over det. Derfor spørger vi, og vi skriver navnet.«',
  'Tegn en hurtig figur på tavlen. »Må I sætte jeres navn på den?« Hvad ville være i orden? Læs så den første opgave på arket, og hør, hvad to forskellige elever svarer.',
  'Spørg: »Hvem har lavet det? Ved den person, at du bruger det?« Er svaret nej, skal man spørge først.');
add('3:give-and-follow-directions', 'G3-775', '»Kunne en, der aldrig har været her, finde vej med jeres ord? Det er prøven.«',
  'Lad en elev guide dig fra tavlen til døren med »lige ud«, »højre« og »venstre«. Gå præcis, som der bliver sagt. Se så på opgaven på arket, og sig de to første skridt i fællesskab.',
  'Lad eleven dreje papiret, så næsen peger den vej, man går. Så er højre på kortet også højre hånd.');

// --- stave og undersøge ord
add('3:e-or-ae', 'G3-153', '»Skal der stå e eller æ? Ordets familie kan røbe det.«',
  'Skriv »t_nder« på tavlen. Hvad hedder én? En tand, med a. Så er det æ. Skriv også »v_nte«: Der er intet ord med a i familien, så det er e. Tag det første på arket på samme måde.',
  'Spørg: »Kender du et ord i familien med a eller å?« Find det, og skriv det ved siden af.');
add('3:double-consonant-before-ending', 'G3-154', '»Nogle ord har to ens bogstaver, som bliver til ét, når ordet får en ny slutning.«',
  'Skriv »gammel« på tavlen og under det »gamle«. Hvad forsvandt? Når der kommer en konsonant mere lige efter, ryger den ene. Prøv også »skummel – skumle«. Tag så den første opgave sammen.',
  'Lad eleven tælle konsonanterne i midten af ordet. Er der tre i træk, og er to af dem ens, skal den ene væk.');
add('3:words-that-sound-alike', 'G3-771', '»Ørerne kan ikke hjælpe jer i dag. I må tænke på, hvad ordet betyder.«',
  'Sig »ville« og »vilde«, og lad eleverne skrive begge. Hvordan ved man, hvilket der er hvilket? Man skal høre hele sætningen. Læs så den første opgave på arket, og vælg sammen.',
  'Lad eleven sige, hvad sætningen handler om, og tegne tingen. Så hører den rigtige stavemåde til tegningen.');
add('3:och-or-att', 'G3-759', '»To små ord lyder ens, når vi taler hurtigt. På papiret skal de ikke byttes om.«',
  'Skriv »Jeg sidder og læser« og »Jeg prøver at læse« på tavlen. Hvor gør jeg to ting? Der skal stå »og«. Læs den første opgave på arket højt, og find ud af det sammen.',
  'Prøv at skifte »og« ud med »og så« eller »og også«. Går det, er »og« rigtigt. Ellers er det »at«.');
add('3:spell-common-words', 'G3-770', '»Der er ord, vi skriver hver dag, som ikke staves, som de lyder. Dem lærer vi med øjnene.«',
  'Skriv »tusind« på tavlen. Se på det, luk øjnene, stav det, og se efter. Hvilken del er svær? Læs så ordene på arket i kor, og tag den første opgave sammen.',
  'Lad eleven sætte en prik over det bogstav, der driller, og skrive hele ordet uden at kigge.');
add('3:nogen-or-nogle', 'G3-247', '»Nogen og nogle lyder ens, men de betyder ikke det samme. I dag finder vi forskellen.«',
  'Skriv »Der ligger nogle sko i gangen« og »Er der nogen, der har en lineal?« på tavlen. »Nogle« er flere, man kunne tælle. »Nogen« bruger vi i spørgsmål og sammen med »ikke«. Tag så den første sætning på arket.',
  'Skift ordet ud med »et par«. Lyder sætningen rigtig, skal der stå »nogle«.');
add('3:ligge-or-laegge', 'G3-248', '»Ligger bogen, eller lægger bogen? Det kommer an på, om nogen gør noget ved den.«',
  'Læg en bog på bordet, og sig: »Jeg lægger bogen. Nu ligger den.« Sæt så en stol frem: »Jeg sætter stolen.« Sæt dig: »Jeg sidder.« Eleverne siger efter. Tag den første opgave sammen.',
  'Spørg: »Flytter nogen på noget?« Så er det »lægger« eller »sætter«. Er alt i ro, er det »ligger« eller »sidder«.');
add('3:ending-ende-or-ene', 'G3-249', '»To slutninger lyder næsten ens. Den ene fortæller om flere ting, den anden om noget, der er i gang.«',
  'Skriv »telte« og »brum« på tavlen. »Alle de telte: teltene.« »En bi, der brummer: en brummende bi.« Prøv med »alle de« foran ordet. Tag så det første ord på arket sammen.',
  'Sig »alle de …« foran. Kan man det, er slutningen -ene. Er det noget, nogen gør, er den -ende.');
add('3:adjective-suffixes-ig-lich', 'G3-984', '»Det sidste g i mange ord kan ingen høre. Det skal med alligevel.«',
  'Skriv »gift« på tavlen, og sæt »ig« på: »giftig«. Lad alle sige det. Hvor blev g af? Gør det samme med »ven« og »lig«. Tag så det første ord på arket.',
  'Find det korte ord inde i det lange. Så er det kun slutningen, der skal på plads.');
add('3:word-fluency', 'G3-064', '»Når øjnene kender et ord, går læsningen af sig selv. Vi træner øjnene i dag.«',
  'Skriv »syn«, »synlig«, »frisk« og »friskhed« på tavlen, og læs dem i kor, først langsomt og så hurtigt. Hvad kom der på? Tag så den første opgave på arket sammen.',
  'Dæk den sidste del af ordet til, og læs begyndelsen. Tag papiret væk, og læs det hele.');
add('3:compound-nouns-and-linking-letters', 'G3-441', '»To ord kan blive til ét langt. Somme tider skal der lidt lim imellem.«',
  'Skriv »land« og »vej« på tavlen. Hvad hedder en vej ude på landet? »Landevej«: Der kom et e ind. En eller et? Det sidste ord bestemmer: »en vej«, altså »en landevej«. Tag så det første på arket sammen.',
  'Dæk den ene del af det lange ord til og så den anden. Hvilke to ord er det, og hvad fortæller det sidste?');
add('3:superordinate-words', 'G3-442', '»Nogle ord er som kasser, og andre ord kan ligge ned i dem. Hvilken kasse passer?«',
  'Tegn en kasse på tavlen, og skriv »instrumenter« på den. Eleverne fylder den med fire ord. Tegn så en mindre kasse inden i den til »strengeinstrumenter«. Tag den første opgave på arket sammen.',
  'Spørg: »Er en … en slags …?« Går sætningen op, er det sidste ord det store.');
add('3:word-fields', 'G3-397', '»Man kan gå på tyve måder og se på tyve måder. Der er et ord til dem alle.«',
  'Lad fem elever, der har lyst, gå hen over gulvet på hver sin måde. Klassen finder ord: humper, løber, slentrer. Skriv dem op. Læs så ordene på arket i kor, og sæt det første på plads.',
  'Vis ordet med kroppen eller med øjnene. Hvad brugte du? Det fortæller, hvor ordet hører til.');
add('3:root-words-in-context', 'G3-399', '»Ord med den samme rod er i familie. Men kun ét af dem passer i sætningen.«',
  'Skriv »lys, lyser, lysende, belysning« på tavlen, og sæt streg under »lys« i dem alle. Hvilket passer her: »Månen … over søen«? Læs så ordene på arket, og tag den første sætning sammen.',
  'Læs sætningen med hvert af ordene. Det rigtige kan man høre, og man streger det ud, når det er brugt.');

// --- bøje ord, bygge sætninger og sætte tegn
add('3:noun-four-forms', 'G3-151', '»Et navneord har fire slags tøj. I dag skifter vi på dem.«',
  'Skriv »en bil, bilen, biler, bilerne« på tavlen. Hvor mange er der hver gang, og er det nogle bestemte? Tag så »kat« på samme måde, og hør, hvad der sker med t. Find den første form på arket sammen.',
  'Lad eleven sige: »Der er én … Den der … Der er to … Alle de …« Så kommer formerne i rækkefølge.');
add('3:plural-nouns', 'G3-532', '»Flertal er ikke altid bare at sætte noget på. Nogle ord snyder.«',
  'Kast en bold til en elev, og sig »én hest«. Eleven siger »to heste«. Tag også »ét lam« og »én ko«. Skriv de tre på tavlen: en endelse, det samme ord, en ny vokal. Tag så den første opgave.',
  'Sæt »to« foran ordet, og sig det højt. Hvad skete der med det: i midten, til sidst eller slet ingenting?');
add('3:plural-nouns', 'G3-533', '»Nogle ord skifter en vokal, når der bliver flere. Dem skal vi kende.«',
  'Skriv »en bonde, to bønder« på tavlen. Hvilket bogstav skiftede? Saml to mere, som klassen kender. Læs så den første opgave på arket sammen, og sig svaret højt, før nogen skriver det.',
  'Sig »mange …«, og lyt. Lad eleven skrive ordet i ental lige over og sætte ring om den vokal, der blev ny.');
add('3:endings-that-agree', 'G3-452', '»Tillægsordet retter sig efter det, det handler om. Hør forskellen!«',
  'Skriv »en tung taske, et tungt bord, to tunge tasker« på tavlen. Hvad kom der på? Peg så på ting i lokalet, og lad eleverne sige dem med en farve. Tag den første opgave på arket sammen.',
  'Find først ud af, om det er en, et eller flere. Sig så ordene sammen, uden resten af sætningen.');
add('3:parts-of-speech', 'G3-743', '»Navneord, udsagnsord, tillægsord: Hvert ord i sætningen har et arbejde.«',
  'Skriv »Den gamle hund snorker.« på tavlen. Hvad er tingen? Hvad gør den? Hvordan er den? Læs så teksten på arket højt, og find ét ord af hver slags, før eleverne arbejder videre.',
  'Prøv med »en« eller »et« foran, med »jeg« foran og med »meget« foran. Det, der lyder rigtigt, viser ordklassen.');
add('3:infinitive-or-present', 'G3-246', '»Man kan ikke høre, om der er et r til sidst. Men der er et trick.«',
  'Skriv »Han kører« og »Han vil køre« på tavlen. Sig sætningerne med »hoppe« i stedet: »Han hopper. Han vil hoppe.« Nu kan man høre r’et! Brug tricket på den første opgave sammen.',
  'Skift ordet ud med »hoppe« eller »hopper«, og læs sætningen højt. Hører man et r, skal det skrives.');
add('3:past-tense-endings', 'G3-152', '»Det er sket. Hvordan kan man se det på udsagnsordet?«',
  'Skriv »I går …« på tavlen, og lad eleverne sige noget, de lavede i skolen. Skriv ordene op: Nogle ender på -ede, andre på -te, og nogle bliver helt nye. Tag den første opgave på arket sammen.',
  'Sig »I går …« foran, og lyt. Er eleven i tvivl mellem -ede og -te, så slå ordet op sammen.');
add('3:perfect-tense', 'G3-656', '»Har eller er? Det kommer an på, hvad der er sket.«',
  'Skriv »Jeg har læst« og »Skibet er sejlet« på tavlen. Hvor har noget flyttet sig? Der bruger vi »er«. Hør, om klassen kan finde et eksempel mere til hver. Tag så den første opgave.',
  'Spørg: »Er noget kommet et andet sted hen eller blevet anderledes?« Så prøv med »er«, og hør, hvordan det lyder.');
add('3:transform-a-text', 'G3-060', '»I dag laver vi en historie om. Alt skal følge med, ellers bliver læseren forvirret.«',
  'Læs historien på arket højt. Læs så opgaven: Hvad skal skiftes ud? Skriv den første sætning om på tavlen sammen, og sæt ring om de ord, der blev nye. Derfra arbejder eleverne selv.',
  'Tag én sætning ad gangen. Lad eleven sætte streg under de ord, der skal laves om, før den nye sætning skrives.');
add('3:time-words-in-stories', 'G3-746', '»Pludselig, til sidst, næste morgen … Små ord holder styr på tiden i en historie.«',
  'Skriv »Alarmen hylede.« på tavlen. Sæt »Pludselig« foran: »Pludselig hylede alarmen.« To ord byttede plads! Prøv med »Klokken tre«. Tag så den første opgave på arket sammen.',
  'Lad eleven sige sætningen højt. Efter tidsordet kommer det, nogen gør. Klip eventuelt ordene ud, og flyt dem.');
add('3:paragraphs', 'G3-004', '»Når teksten skifter emne, får læseren en pause. Det kalder vi et nyt afsnit.«',
  'Vis en side i en bog, og tæl afsnittene sammen. Læs begyndelsen af to af dem: Hvad er nyt? Læs så opgaven på arket højt, og find det første skift i fællesskab.',
  'Skriv ét ord ved siden af hver sætning: Hvad handler den om? Der, hvor ordet skifter, begynder et afsnit.');
add('3:story-opening', 'G3-744', '»De første tre linjer afgør, om nogen læser videre. Hvordan fanger man en læser?«',
  'Læs begyndelsen af to bøger fra klassens hylde. Hvilken gør mest nysgerrig, og hvorfor? Læs så opgaven på arket, og find sammen på én begyndelse, hvor nogen siger noget. Skriv den på tavlen.',
  'Lad eleven tænke på det mest spændende øjeblik i historien og begynde lige før det.');
add('3:sin-or-hans', 'G3-001', '»Karl tager sin hat. Eller tager han hans hat? Hvis er den så?«',
  'Spil det: Tag din egen blyant, og sig: »Læreren tager sin blyant.« Tag en elevs, hvis du må: »Læreren tager hans« eller »hendes blyant«. Hvad er forskellen? Tag så den første opgave sammen.',
  'Find den, der gør noget i sætningen, og spørg: »Er det den samme, der ejer tingen?« Ja betyder sin, sit eller sine.');
add('3:de-or-dem', 'G3-002', '»De eller dem? Ørerne snyder, men der er en prøve, der altid hjælper.«',
  'Skriv »De griner« og »Jeg griner ad dem« på tavlen. Byt ud med »vi« og »os«: »Vi griner. Jeg griner ad os.« Hvor man kan sige »vi«, skal der stå »de«. Brug prøven på den første sætning.',
  'Lad eleven læse sætningen med »vi« og så med »os«. Den, der lyder rigtig, viser svaret.');
add('3:da-or-naar', 'G3-155', '»Da skete det. Når sker det? To små ord, og kun det ene passer.«',
  'Skriv »Da jeg kom i dag, var døren låst« og »Når det ringer, går vi ud« på tavlen. Hvilken skete én gang? Hvilken sker hver gang? Tag så den første opgave på arket sammen.',
  'Spørg: »Skete det kun én gang?« Så er det »da«. Sker det igen og igen eller først senere, er det »når«.');
add('3:end-marks-own-texts', 'G3-767', '»En tekst uden tegn er som en gade uden lys. I dag tænder vi det.«',
  'Læs teksten på arket højt uden at trække vejret. Læs den igen, og lad eleverne klappe, hver gang en sætning er slut. Er det et spørgsmål? Sæt det første tegn sammen.',
  'Læs én sætning højt for eleven, og stop, når stemmen falder. Der skal tegnet stå, og det næste ord får stort bogstav.');
add('3:capital-or-small-letter', 'G3-769', '»Hvem fortjener et stort bogstav midt i en sætning? Ikke alle!«',
  'Skriv »anna, tirsdag, norge, dansk, maj« på tavlen. Hvilke skal have stort bogstav? Navne på personer, byer og lande; ikke dage, måneder og sprog. Læs så den første opgave på arket sammen.',
  'Spørg: »Er det navnet på en person eller et sted?« Hvis nej, er det lille, når det ikke står først i sætningen.');
add('3:commas-in-lists', 'G3-768', '»Når vi nævner flere ting, skal de holdes adskilt. Det sørger kommaet for.«',
  'Skriv »Jeg har en saks en lineal og en blyant« på tavlen, og læs det i ét stræk. Hvor mangler der noget? Der er komma mellem tingene, men ikke foran det sidste »og«. Tag den første på arket.',
  'Lad eleven tælle tingene på fingrene og sætte et komma i hvert mellemrum, hvor der ikke står »og« eller »eller«.');
add('3:predicate', 'G3-660', '»I hver sætning er der noget, der sker. Det led finder vi i dag.«',
  'Skriv »Katten drikker mælk« på tavlen. Sig sætningen i går: »Katten drak mælk.« Hvilket ord skiftede? Det er udsagnsleddet, og det får en bolle. Find det i den første sætning på arket sammen.',
  'Lad eleven flytte sætningen fra nu til i går. Det ord, der bliver anderledes, er det, eleven leder efter.');
add('3:subject', 'G3-661', '»Hvem gør det? Når I kan svare på det, har I fundet grundleddet.«',
  'Skriv »Under bordet sover en kat« på tavlen. Spørg: »Hvem eller hvad sover?« En kat! Den står ikke først, men den er grundled alligevel. Tag så den første sætning på arket.',
  'Find udsagnsleddet først. Sæt »hvem« eller »hvad« foran det, og lad eleven svare med ord fra sætningen.');
add('3:comma-before-men', 'G3-156', '»Men, for og så binder to sætninger sammen, og de har et komma med.«',
  'Skriv »Solen skinnede« og »Vi frøs« på tavlen. Hvilket lille ord passer imellem? Skriv det med komma foran. Prøv også med »for« og »så«. Tag så den første opgave på arket sammen.',
  'Læs begge sætninger højt med »men«, »for« og »så« imellem. Kun ét af dem giver god mening.');
add('3:dialogue-and-description', 'G3-747', '»Hvem taler? Anførselstegnene viser, præcis hvad der blev sagt.«',
  'Bed en elev sige noget, og skriv det på tavlen med tegn: »Jeg er klar,« sagde … Hvad blev sagt højt? Kun det står mellem tegnene. Tag så den første opgave på arket sammen.',
  'Lad eleven tegne en taleboble om det, der bliver sagt. Boblens to ender er der, hvor tegnene skal stå.');
add('3:joining-words', 'G3-971', '»Fordi, derfor, men: Små ord fortæller, hvordan to ting hænger sammen.«',
  'Skriv »Det regnede« og »Vi blev inde« på tavlen. Bind dem sammen med »fordi« og så med »derfor«. Hvad sker der med rækkefølgen? Tag den første opgave på arket i fællesskab.',
  'Lad eleven sige begge sætninger højt og finde ud af, hvilken der er grunden. Den står efter »fordi«.');
add('3:write-a-report', 'G3-703', '»En journalist har fem spørgsmål i lommen: hvem, hvad, hvor, hvornår og hvorfor.«',
  'Skriv spørgsmålene på tavlen. Fortæl en lille nyhed: »I morges sad der en due i gangen på skolen.« Hvilke spørgsmål fik vi svar på? Læs så den første opgave på arket sammen.',
  'Tag ét spørgsmål ad gangen, og svar med få ord. Bagefter bliver svarene til sætninger.');
add('3:write-for-a-reader', 'G3-704', '»Man skriver ikke til skolelederen, som man skriver til sin bedste ven.«',
  'Sig »Hej, kommer du?« med to stemmer: til en ven og til en, du ikke kender. Hvad ville du ændre? Læs så den første besked på arket. Hvem er den til, og hvordan kan man se det?',
  'Lad eleven forestille sig, at modtageren sidder på den anden side af bordet, og sige sætningen højt først.');
add('3:describe-an-object', 'G3-705', '»Kan I beskrive en ting så godt, at andre kan finde den mellem hundrede?«',
  'Hold en blyant op. Eleverne beskriver den: farve, form, størrelse, materiale. Ville man kunne kende den fra en anden blyant? Find et særligt kendetegn. Læs så den første opgave sammen.',
  'Stil spørgsmålene ét for ét: »Hvilken farve? Hvor stor? Hvad er den lavet af? Er der et mærke på den?«');

// --- de rolige ark i kredsen og til sidst
add('1:alphabetical-order', 'G1-264', '»Alfabetet har en fast rækkefølge. Kan I få ordene til at følge den?«',
  'Sig alfabetet i kor, og stop ved ø: Hvad kommer efter? Læs så ordene på arket, og find det første sammen.', 'Lad eleven finde det første bogstav i hvert ord på alfabetet på væggen eller på arket og se, hvad der kommer først.');
add('1:alphabetical-order', 'G1-263', '»Hvilket ord kommer først i en ordbog? Bogstaverne bestemmer.«',
  'Skriv »myre« og »bi« på tavlen. Hvilket kommer først? Se på det første bogstav. Tag så den første opgave på arket sammen.', 'Sig alfabetet stille sammen, og løft en finger ved det første af de to bogstaver.');
add('2:describe-a-picture', 'G2-278', '»Et billede kan fortælle en hel historie. I bestemmer hvilken.«',
  'Lad eleverne se stille på billedet i et halvt minut. Hvad er der på det, og hvad er der lige sket? Læs ordene i ordbanken i kor, og sig den første sætning sammen, før de skriver.',
  'Peg på én ting på billedet, og spørg: »Hvad laver den?« Skriv det første ord, og lad eleven gøre sætningen færdig.');
add('2:pronouns', 'G2-353', '»Jeg, du, han, hun, vi, I, de: Små ord, der står i stedet for navne.«',
  'Peg på dig selv, på en elev og på hele klassen, og sig »jeg«, »du« og »vi«. Eleverne gør det efter. Læs så opgaven på arket, og tag den første sammen.', 'Læs sætningen med et navn i stedet. Hvilket lille ord kunne man sige i stedet for navnet?');

const { T: WEEKS, SPARE, LESSONS } = require('../lists/sub-pool.da-lit-3.js');
const packs = (type) => WEEKS.filter(([, a, b], i) => [a, b, ...SPARE[i]].includes(type)).map(([w]) => 'dadan3-skoleuge-' + w).concat(Object.entries(LESSONS).filter(([, v]) => v.some((x) => x[3] === type)).map(([k]) => 'dadan3-' + k));
/** the other Danish text files of the school years: a type one of them owns stays there, and here only the packs of this subject get this text. The files of 0. klasse give way to every
 *  file that names a type, so that a sheet of the school years never speaks of »barnet«. */
const KLASSE0 = /^da-(lit|math|world)k-weeks/, MINE = path.basename(__filename);
const school = fs.readdirSync(__dirname).filter((f) => /^da-.*-weeks\.js$/.test(f) && f !== MINE && !KLASSE0.test(f)).map((f) => fs.readFileSync(path.join(__dirname, f), 'utf8'));
const points = {};
for (const [type, [point, text]] of Object.entries(T)) { const P = (points[point] = points[point] || {}), mine = packs(type), owned = school.some((s) => s.includes("'" + type + "'"));
  if (!mine.length) continue;
  if (!owned) (P.byType = P.byType || {})[type] = text; else for (const p of mine) (P.byPack = P.byPack || {})[p] = text; }
for (const p of Object.keys(points)) if (!Object.keys(points[p]).length) delete points[p];
module.exports = { loc: 'da', points };
