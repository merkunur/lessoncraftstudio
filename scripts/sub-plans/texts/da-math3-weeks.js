'use strict';
/**
 * Danish substitute lessons (vikartimer), matematik, 3. klasse: the texts by worksheet type (da-units-math-23, 2026-12-29). Every text is true of ALL pages
 * of its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as du; » … « is what is said to the class.
 * Nobody is asked about home, family or feelings. Several ways to calculate are right. The sheets of a lower class keep the text of da-math2-weeks.js or da-math1-weeks.js.
 * A type that a file of dansk or of matematik in 1. klasse owns keeps its text there. Merged by apply-texts.js.
 */
const fs = require('fs'), path = require('path');
const T = {}, add = (point, type, say, first, stuck) => { T[type] = [point, { say, first, stuck }]; };

// --- tal til 1.000 og afrunding
add('3:represent-numbers-to-1000', 'G3-283',
  '»Et tal kan skrives med cifre, siges med ord og findes på tallinjen. I dag øver vi det hele med tal under tusind.«',
  'Skriv 408 på tavlen. »Hvordan siger man det?« Lad også en elev skrive fire hundrede og firs med cifre. Hvad er forskellen på de to tal? Tegn hundreder som kvadrater, tiere som streger og enere som prikker for hvert af dem. Kig så på den første opgave på arket.',
  'Tegn tre felter med overskrifterne hundreder, tiere og enere. Er der ingen af en slags, skal der stå 0.');
add('2:round-to-ten', 'G2-346',
  '»Vi runder af til den nærmeste tier. Er der 5 enere eller flere, går vi op, og er der færre, går vi ned.«',
  'Tegn en tallinje fra 50 til 60 på tavlen, og sæt en prik ved 53. »Er der kortest vej til 50 eller til 60?« Flyt prikken til 58 og bagefter til 55. Midt imellem runder man op. Læs reglen øverst på arket, og tag det første tal sammen.',
  'Sæt en streg under enerne. Skriv de to hele tiere, tallet ligger imellem, og vælg så.');
add('3:rounding', 'G3-391',
  '»Det samme tal rundes af to gange. Først kigger vi på enerne, og næste gang på tierne.«',
  'Skriv 638 på tavlen. »Hvilken tier er nærmest? 640.« Begynd så forfra med det samme tal: »Hvilket hundrede er nærmest? 600.« Hvorfor går det op den ene gang og ned den anden? Lad eleverne forklare det for hinanden, og se på overskrifterne over felterne på arket.',
  'Dæk det felt til, du ikke arbejder med. Sæt ring om det ciffer, der bestemmer.');
add('3:rounding', 'G3-387',
  '»Nogle tal rundes op, og andre rundes ned. Find ud af det, og skriv tallet i den kasse, det hører til.«',
  'Skriv 62 og 67 på tavlen, og tegn en pil ned og en pil op. Hvor skal de hen? Bed klassen vise det med hænderne: ned mod bordet eller op mod loftet. Tag også et tal, der ender på 5. Læs så pilene på kasserne på arket, før eleverne begynder.',
  'Kig kun på det sidste ciffer. Er det 0, 1, 2, 3 eller 4, går pilen ned.');

// --- plus og minus
add('3:mental-math-hundreds-tens', 'G3-633',
  '»Store runde tal kan regnes i hovedet, når man kan de små. 2 plus 7 hjælper med 200 plus 700.«',
  'Skriv 2 + 6, 20 + 60 og 200 + 600 under hinanden på tavlen. Hvad er ens? Skriv så 80 + 40, og gå til 100 først: 80 + 20 + 20. Lad en elev vise en anden vej. Tag den første opgave på arket sammen, og sig højt, om det er hundrederne eller tierne, der bliver ændret.',
  'Læg tallene som hundredkvadrater og stænger, eller tegn dem. Regn så med antallet af stænger.');
add('3:add-sub-by-place-value', 'G3-649',
  '»Skriv det, du tænker undervejs. Så kan man se, hvordan du er kommet frem til svaret.«',
  'Skriv 573 + 315 på tavlen. »Hvilke dele kan vi lægge sammen for sig?« Skriv 500 + 300, 70 + 10 og 3 + 5 under hinanden, og læg de tre svar sammen til sidst. Prøv at begynde med enerne i stedet. Er svaret det samme? Så er der frit valg på arket.',
  'Skriv det ene tal over det andet, og tegn streger ned mellem hundreder, tiere og enere. Regn et bånd ad gangen.');
add('3:column-regrouping', 'G3-361',
  '»Bliver der ti eller flere i en kolonne, veksler man og tager én med over til den næste.«',
  'Skriv 256 + 178 i en opstilling på tavlen. »6 og 8 er 14. Hvor skal tieren hen?« Skriv et lille 1 over tierne. Gør det samme med tierne, for der bliver også for mange. Læs svaret, og sammenlign det med et hurtigt overslag: 300 + 200.',
  'Skriv det lille tal over den næste kolonne med det samme, før du skriver enerne under stregen.');
add('3:estimate-by-rounding', 'G3-389',
  '»Et overslag er et hurtigt svar, der er tæt på. Rund tallene af først, og læg dem så sammen.«',
  'Skriv 58 + 21 på tavlen. »Hvem kan sige cirka, hvad det giver?« Rund af til 60 og 20, og skriv 80. Regn også det rigtige svar, og se, hvor tæt I kom på. Tegnet med de to bølger betyder cirka. Hvornår er det nok at vide det cirka? Når man skal se, om pengene rækker.',
  'Skriv den nærmeste tier over hvert tal. Regn kun med dem, og glem de gamle tal imens.');
add('3:check-results', 'G3-292',
  '»Plus kan kontrollere minus. Lægger man det, der blev trukket fra, til svaret, kommer man tilbage til begyndelsen.«',
  'Skriv 85 − 32 = 53 på tavlen. »Passer det? Læg 32 til 53, og se.« Skriv så med vilje et forkert svar: 74 − 28 = 54. Hvad sker der, når I lægger 28 til? Det bliver 82, og så ved man, at der er en fejl. Læs den første opgave på arket, og tjek den sammen med plus.',
  'Tegn en pil fra svaret tilbage til det tal, stykket begyndte med. Pilen siger plus.');
add('3:two-step-word-problems', 'G3-485',
  '»Historien har to trin. Det første svar skal bruges i det næste stykke.«',
  'Fortæl: »Et bibliotek har 300 bøger på en hylde. 120 bliver lånt, og 40 kommer tilbage.« Lad eleverne tegne hylden på en tallinje, før de regner. Skriv de to stykker op med en pil imellem. Læs så den første historie på arket højt, og find de tre tal.',
  'Skriv »først« og »bagefter« i margenen ud for de to trin. Regn det første færdigt, før du læser videre.');

// --- gange og division
add('3:mult-equal-groups', 'G3-301',
  '»Der er mange, men de står i rækker. Så behøver man ikke tælle dem en for en.«',
  'Tegn fire rækker med ni prikker på tavlen. »Hvor mange er der i en række, og hvor mange rækker er der?« Lad to elever fortælle, hvordan de fandt frem til svaret. En lagde måske 9 og 9 sammen to gange. En anden delte rækkerne midt over.',
  'Dæk alle rækker til undtagen den første. Tæl den, og skyd papiret en række ned ad gangen.');
add('3:mult-number-line', 'G3-308',
  '»Hoppene er lige lange. Følg dem fra nul, og skriv, hvor hvert hop lander.«',
  'Tegn en tallinje på tavlen, og hop 20 ad gangen fra nul. Skriv landingstallene: 20, 40, 60. »Tre hop på tyve. Hvordan skriver man det med gange?« Bed en elev hoppe lige så mange gange med 30. Find ud af på arket, hvor langt det første hop er.',
  'Tæl stregerne fra nul til den første landing. Læg det samme tal til hver gang.');
add('3:muldiv-word-problems', 'G3-371',
  '»Der er lige mange i hver gruppe. Find ud af, hvor mange grupper der er, og hvor mange der er i hver.«',
  'Fortæl: »Der er fem æsker med seks farver i hver.« Lad eleverne tegne det hurtigt med firkanter og tal i. Hvilket gangestykke passer? Skriv 5 · 6. Læs så den første historie på arket højt, og peg på det tal i teksten, der hører til hver gruppe. Tallet skrives i feltet.',
  'Lad eleven sige historien med egne ord og bruge billedet. Tæl grupperne, og læg sammen en gruppe ad gangen.');
add('3:muldiv-word-problems', 'G3-375',
  '»To historier, men ikke den samme slags. Bliver der samlet grupper, eller bliver noget delt ud i grupper?«',
  'Fortæl to korte historier: »Tre poser med fire boller« og »Tolv boller i poser med fire«. Tegn dem på tavlen ved siden af hinanden. Tallene er de samme, men det, man leder efter, er et andet. Lad eleverne sige »gange« eller »dele«, før de regner på arket.',
  'Spørg: »Kender vi det hele, eller er det netop det, vi skal finde?« Kender man det hele, skal der deles.');
add('3:times-tables', 'G3-482',
  '»En svær tabel kan bygges af en, man kan. Gange 6 er gange 5 og så én gang til.«',
  'Skriv 10 · 6 på tavlen. »10 gange 5 er 50. Så mangler der kun en tier.« Skriv 50 + 10 = 60. Prøv det samme med 10 · 7: gange 5 og gange 2. Tegn et felt med prikker, og del det med en streg, så alle kan se de to dele. Læs så den første linje på arket fra venstre mod højre.',
  'Dæk det sidste af linjen til. Udfyld et felt, og flyt papiret til det næste.');
add('3:commutative', 'G3-410',
  '»Hver linje viser et smart trick. Følg det, og udfyld felterne et for et.«',
  'Skriv 4 · 9 på tavlen. »4 gange 10 er 40. Det er en firer for meget.« Skriv 40 − 4 = 36. Tag også et trick med det dobbelte: 4 gange er det dobbelte af 2 gange. Bed eleverne sige, hvilket trick den første linje på arket bruger, før de skriver.',
  'Læs linjen højt, og sig »er det samme som«, hver gang der står et lighedstegn.');
add('3:times-tables', 'G3-358',
  '»Tabellerne er blandet. Tag først dem, du kan med det samme, og vend så tilbage til resten.«',
  'Sig fem gangestykker højt, og lad eleverne vise svaret på et stykke papir. Tag et af de svære frem, for eksempel 6 · 8, og saml to måder at finde det på. Der er ingen, der tager tid. Bliv enige om et lille mærke til de stykker, man vil øve mere.',
  'Vend stykket om, hvis det hjælper: 3 · 8 er det samme som 8 · 3. Eller begynd ved et, du kan, og læg til.');
add('3:times-tables', 'G3-407',
  '»Et tal i siden og et tal foroven mødes i et felt. Dér skriver man, hvad de giver, når de bliver ganget.«',
  'Tegn et lille skema på tavlen med 2 og 3 i siden og 20 og 30 foroven. Følg rækken og kolonnen med to fingre, til de mødes. Skriv de fire svar. Se så på arket efter rækker, der er næsten fulde, for dér kan man tælle sig frem til de tomme felter. På arket hedder kolonnerne søjler.',
  'Brug to lapper papir som linealer, en langs rækken og en langs kolonnen. Læg tallet i siden til det felt, der står til venstre.');
add('3:division-sharing', 'G3-309',
  '»Bunken skal deles, så der er lige mange i hver kasse. Hvor mange bliver det?«',
  'Læg enogtyve blyanter frem, og tegn tre ringe. Del dem ud på skift, og skriv 21 : 3 = 7. Spørg bagefter: »Hvilket gangestykke passer til?« 3 · 7. Med tabellen går det hurtigere end at dele ud en for en. Begge dele er i orden på arket.',
  'Sig tabellen for antallet af kasser, til du når det store tal. Hvor mange gange blev det?');
add('3:mult-div-relationship', 'G3-311',
  '»Den samme opstilling fortæller fire regnestykker: to med gange og to med division.«',
  'Tegn tre rækker med syv prikker på tavlen. Hvad kan man skrive om dem? Saml forslag, til alle fire er der: 3 · 7, 7 · 3, 21 : 3 og 21 : 7. Hvorfor begynder divisionen altid med 21? Find så rækkerne i det første billede på arket.',
  'Tæl rækkerne, og tæl, hvor mange der er i en række. Skriv de to tal ved siden af billedet, og brug dem i alle fire.');
add('3:division-remainder', 'G3-381',
  '»Tallene går ikke op. Noget bliver til overs, og det kalder vi resten.«',
  'Lad elleve elever stille sig i grupper på tre. Hvor mange grupper blev der, og hvor mange stod tilbage? Skriv 11 : 3 = 3 rest 2 på tavlen. Resten må aldrig være så stor, at den kan blive til en gruppe mere. Tag så det første stykke på arket sammen.',
  'Sig tabellen, og stop ved det sidste tal, der er mindre. Træk det fra: Det er resten.');

// --- tabeller, diagrammer og chance
add('3:scaled-graphs', 'G3-332',
  '»Tallene ved siden af diagrammet springer 5 ad gangen. Læs søjlens top, og skriv tallet.«',
  'Tegn en søjle på tavlen, der når til tredje streg, og skriv 2, 4 og 6 ved stregerne. »Er søjlen 3 eller 6 høj?« Lad eleverne forklare det. Sæt så en ny søjle ved siden af, og spørg, hvor meget højere den er. Læs så tallene op langs siden af diagrammet på arket: Dér er der 5 fra streg til streg.',
  'Læg en lineal vandret fra toppen af søjlen og ud til tallene.');
add('3:two-way-table', 'G3-183',
  '»I en tabel skal man læse på to leder: hen ad rækken og ned ad kolonnen. Hvor de mødes, står tallet.«',
  'Tegn en tabel på tavlen med to klasser og to dage, og sæt fire tal ind. Hvad skal der stå i kolonnen »i alt«? Regn det sammen, og regn også rækken forneden. Hjørnet til sidst bliver det samme, uanset hvilken vej man lægger sammen. Se det første tomme felt på arket.',
  'Find den række eller kolonne, hvor der kun mangler et tal. Begynd dér.');
add('3:chance-more-likely', 'G3-484',
  '»Man trækker uden at kigge. Fra hvilken pose er chancen størst for at få brikken til venstre?«',
  'Tegn to poser på tavlen: en med tre cirkler og en firkant, en anden med en cirkel og tre firkanter. »Jeg vil gerne have en cirkel. Hvilken pose vælger I?« Hør begrundelserne. Er man så sikker på at få den? Nej, chancen er bare større. Tæl brikkerne i de to første poser på arket.',
  'Tæl kun den slags brikker, det handler om, i begge poser. Tæl så dem, der ikke er den slags.');

// --- klokken, temperatur
add('3:elapsed-duration', 'G3-344',
  '»Det første ur viser, hvornår noget begynder. Det andet viser, hvornår det slutter. Hvor mange timer gik der?«',
  'Tegn to ure på tavlen: klokken 2 og klokken 5. Lad en elev flytte den lille viser på det første ur i luften, mens klassen tæller timerne. Tag så et eksempel med halve timer: fra halv to til halv fire. Minutterne er de samme, så det er kun timerne, man tæller.',
  'Skriv tiden under hvert ur. Hop en time ad gangen fra den første til den anden.');
add('3:time-to-minute', 'G3-354',
  '»I dag læser vi uret helt præcist. Hver lille streg er et minut.«',
  'Tegn et ur på tavlen med små streger mellem 12 og 3. Sæt den store viser to streger efter 2-tallet. »10 minutter og 2 til.« Se bagefter på den lille viser: Hvilken time er den i gang med? Læs den første tid på arket, og stryg de forslag, der ikke kan passe.',
  'Tæl fem ad gangen til det sidste tal, viseren er forbi. Tæl så de små streger én ad gangen.');
add('3:time-12-24', 'G3-355',
  '»Om eftermiddagen tæller det digitale ur videre fra 12. Så bliver klokken 1 til 13.«',
  'Skriv 12.00 på tavlen, og fortsæt sammen: 13, 14, 15 og helt til 24. »Hvad er klokken 10 om aftenen?« Læg 12 til. Gå så den anden vej: »Hvad er 17.00?« Træk 12 fra. Om morgenen er tallet det samme på begge ure, men tit med et 0 foran.',
  'Spørg først, om det er før eller efter middag. Først så ved man, om der skal lægges 12 til.');
add('3:timetables', 'G3-850',
  '»En køreplan er en tabel. Hver kolonne er en bus, og nedad kan man se, hvornår den holder ved stoppestederne.«',
  'Skriv en lille køreplan på tavlen: Skolen 10.05, Torvet 10.12, Søen 10.20. Hvor lang tid er bussen om at komme fra Skolen til Torvet? Tæl minutterne op. Find så det første stoppested på arket, og følg en bus ned gennem kolonnen med fingeren.',
  'Læg et stykke papir langs den kolonne, det handler om. Så er de andre busser ikke i vejen.');
add('3:thermometer', 'G3-345',
  '»Se, hvor højt den farvede søjle når op, og læs tallet ved siden af. Det er graderne.«',
  'Tegn et termometer på tavlen med tallene 0, 10 og 20 og fire små streger imellem. Farv op til 14: »Hvor varmt er der? Skal man have jakke på?« Farv lidt videre, og læs igen. Se så på termometrene på arket: Hvor meget er der fra det ene tal til det næste?',
  'Læg et papir vandret fra toppen af søjlen. Skriv tallet, og sæt et lille gradtegn efter det.');

// --- brøker, decimaltal, penge
add('2:equal-shares-shapes', 'G2-229',
  '»Brøken fortæller, hvor meget der skal farves. Tallet under stregen er alle delene, og tallet over er dine.«',
  'Fold et papir i otte lige store dele, og fold det ud. »Hvor mange dele? Så står der 8 under stregen.« Farv tre af dem, og skriv tre ottendedele. Hvor meget mangler for at få det hele? Bed en elev læse den første brøk på arket med ord.',
  'Sæt en prik i lige så mange dele, som det øverste tal siger. Farv dem bagefter.');
add('3:partition-equal-areas', 'G3-343',
  '»Se efter, om delene er lige store. Er bare en af dem større, passer det ikke.«',
  'Tegn to ens firkanter på tavlen. Del den ene i tre lige store dele og den anden i tre skæve. Begge har tre stykker, men er det tredjedele i dem begge? Tag så en, hvor delene er lige store, men har en anden form. Hvordan kan man være sikker?',
  'Forestil dig, at du klipper et stykke ud og lægger det oven på det næste. Ville det passe?');
add('3:fraction-unit-build', 'G3-316',
  '»Læs brøken, og farv lige så mange dele. Der må gerne være hvide dele tilbage.«',
  'Tegn en bjælke på tavlen, og del den i fem lige store dele. Skriv to femtedele, og lad en elev farve. Spil så den anden vej: Du farver, og klassen siger brøken. Kan man vælge, hvilke dele man vil farve? Ja, det er antallet, der tæller.',
  'Tæl delene i figuren, og se, om det er det samme tal, der står under stregen. Farv så en del ad gangen.');
add('3:fraction-number-line', 'G3-317',
  '»Mellem 0 og 1 er der også plads. Linjen er delt i lige store stykker, og prikken viser en brøk.«',
  'Tegn en linje fra 0 til 1 på tavlen, og del den i fire lige store stykker. Tæl stykkerne, ikke stregerne. Sæt en prik efter det tredje: »Tre af fire. Hvad hedder det?« Lad eleverne finde ud af, hvor mange stykker den første linje på arket er delt i.',
  'Tegn små buer fra streg til streg, og tæl dem alle. Tæl så dem, der fører hen til prikken.');
add('3:fraction-of-set', 'G3-320',
  '»Del flokken i lige store grupper, og sæt ring om den del, brøken siger.«',
  'Læg tolv blyanter på et bord. Find en tredjedel: Der skal være tre lige store bunker, og en af dem er svaret. »Hvor mange er to tredjedele?« Så tager man to af bunkerne. Skriv brøkerne på tavlen, og peg på, hvad hvert af de to tal fortæller.',
  'Del først med tallet under stregen. Sæt streger mellem grupperne, før du sætter ringen.');
add('3:comma-notation-money-length', 'G3-640',
  '»Kommaet skiller de hele fra resten. I priser er det kroner og øre, og i længder er det meter og centimeter.«',
  'Skriv 7,50 kr. på tavlen. »Hvor mange kroner, og hvor mange øre?« Skriv så 3 m 7 cm. Er det 3,7 m eller 3,07 m? Der er hundrede centimeter på en meter, så 7 cm skal stå på den anden plads efter kommaet. Læs den første opgave på arket sammen.',
  'Tegn en streg under det, der står før kommaet, og en under det, der står efter. Skriv kr. og øre eller m og cm under dem.');
add('3:add-subtract-prices', 'G3-181',
  '»Priserne skrives under hinanden med komma under komma. Så hører kroner til kroner og øre til øre.«',
  'Skriv 6,50 kr. og 3,50 kr. under hinanden på tavlen, men sæt først kommaerne skævt. Hvad er der galt? Ret det, og regn sammen: 50 øre og 50 øre er 1 krone. Lav et overslag, før I skriver svaret. Så ved man, om det er helt ved siden af. På det sværeste ark må man gerne tjekke med en lommeregner, hvis klassen har nogle.',
  'Sæt kommaet i svaret først, lige under de andre. Regn så ørerne, og tag en krone med over, hvis de bliver til 100.');

// --- areal, omkreds, mønstre og tænkning
add('3:same-area', 'G3-338',
  '»Find det rektangel, der fylder det samme antal tern. Det må gerne have en anden form.«',
  'Tegn et rektangel på 2 gange 8 tern på tavlen og et på 4 gange 4. Hvilket er størst? Tæl dem begge: De fylder lige meget, selv om det ene ser længere ud. Tæl ternene i den første figur på arket, og skriv tallet ved siden af, før I ser på de andre.',
  'Tæl ternene i en række, og gang med antallet af rækker. Skriv tallet i figuren.');
add('3:same-perimeter', 'G3-339',
  '»Et hegn går hele vejen rundt om haven. Find den have, der skal bruge lige så meget hegn.«',
  'Tegn et rektangel på tavlen med siderne 2 og 7. Gå rundt langs kanten med fingeren, og tæl højt til 18. Tegn så et med siderne 4 og 5. Det er også 18 rundt om. Hvad skal man passe på ved hjørnerne? Man tæller kanter, ikke tern.',
  'Tæl kanterne på ternene langs hver side. Skriv tallet ved alle fire sider, og læg dem sammen.');
add('3:arithmetic-patterns', 'G3-327',
  '»Tallene bliver mindre, og springet er lige stort hver gang. Hvor stort er det?«',
  'Skriv 60, 54, 48 på tavlen. »Hvad sker der hver gang?« Skriv −6 på buer mellem tallene, og find de to næste. Dæk så et tal i midten, og find det fra begge sider. På arket leder man efter to tal, der står lige ved siden af hinanden, for de afslører springet.',
  'Træk det mindste fra det største af de to naboer. Skriv springet forrest i rækken, og brug det hver gang.');
add('3:parity-of-sums', 'G3-386',
  '»Bliver svaret lige eller ulige? Det kan man vide uden at regne det ud.«',
  'Lad fire elever stå i par og tre andre stå i par, så langt det går. Når de går sammen, er der én, der stadig mangler en makker. Lige og ulige bliver ulige. Hvad med ulige og ulige? De to, der er til overs, finder hinanden. Brug kun det sidste ciffer i tallene på arket.',
  'Skriv et L eller et U over hvert tal. Se så på de to bogstaver, og tænk på makkerne.');
add('3:two-attribute-sort~logic-cabinet', 'G3-351',
  '»Et felt er tomt. Se både hen ad rækken og ned ad kolonnen: Hvad er det samme, og hvad skifter?«',
  'Tegn et lille skema på tavlen: en stor og en lille stjerne, og under dem en stor cirkel og et tomt felt. »Hvad skal der stå?« En lille cirkel. Lad en elev sige begge regler højt. Den ene handler om billedet, den anden om størrelsen. Læs dem så ud af arket. På arket hedder kolonnerne søjler.',
  'Beskriv det, der mangler, med to ord, før du ser på mulighederne. Stryg dem, der kun passer med det ene.');
add('3:latin-square-sudoku', 'G3-348',
  '»I hver række, hver kolonne og hver kasse skal alle seks billeder være der én gang.«',
  'Tegn de seks billeder nederst på arket op på tavlen med et bogstav hver, så man kan skrive i stedet for at tegne. Find den række, hvor der mangler færrest. Hvem er det? Tjek kolonnen og kassen, før bogstavet bliver skrevet. Brug blyant, for man må gerne ombestemme sig. På arket hedder kolonnerne søjler.',
  'Gå de seks bogstaver igennem for et enkelt tomt felt, og stryg dem, der allerede står i rækken, kolonnen eller kassen.');
add('3:two-attribute-sort', 'G3-353',
  '»To cirkler går ind over hinanden. I midten står det, der passer i dem begge, og udenfor det, der ikke passer nogen steder.«',
  'Tegn to cirkler over hinanden på tavlen. Den ene er til tal under 10, og den anden er til lige tal. Hvor skal 4 stå? Og 7? Og 15? Læs så overskrifterne over cirklerne på arket. Den ene handler om, hvad billedet viser, og den anden om, hvor stort det er.',
  'Stil to spørgsmål til hvert billede, og svar ja eller nej på dem. To gange ja er midten.');
add('3:logic-grids', 'G3-378',
  '»Fire børn og fire ting. Sporene fortæller, hvem der har hvad, hvis man skriver det ned undervejs.«',
  'Tegn skemaet på tavlen med fire rækker og fire kolonner. Læs et spor, hvor nogen har noget: Sæt et flueben, og sæt krydser i resten af rækken og kolonnen. Et spor med »ikke« giver kun et kryds. Læs sporene en gang til, når I er igennem dem alle, for nu siger de mere.',
  'Find en række med tre krydser. Det felt, der er tilbage, skal have fluebenet.');

const DEFS = () => { for (const f of [path.join(__dirname, '../../../frontend/content/sub-plans/defs/da.json')]) if (fs.existsSync(f)) return JSON.parse(fs.readFileSync(f, 'utf8')).packs; return []; };
/** my packs that hand out a type: read from the plan of the weeks (defs/da.json), which build-da-weeks.js writes first */
const packs = (type) => DEFS().filter((p) => /^[23]$/.test(p.grade) && p.subject === 'math' && p.blocks.some((b) => b.type === type)).map((p) => p.id);
/** a type another file of the school years owns stays there; the files of 0. klasse give way to every file that names a type */
const KLASSE0 = /^da-(lit|math|world)k-weeks/, MINE = path.basename(__filename);
const school = fs.readdirSync(__dirname).filter((f) => /^da-.*-weeks\.js$/.test(f) && f !== MINE && !KLASSE0.test(f)).map((f) => fs.readFileSync(path.join(__dirname, f), 'utf8'));
const PT = new Map(DEFS().filter((p) => /^[23]$/.test(p.grade) && p.subject === 'math').flatMap((p) => p.blocks.map((b) => [b.type, b.point])));   // the point under which my lessons hand it out
const points = {};
for (const [type, [point0, text]] of Object.entries(T)) { const point = PT.get(type) || point0, P = (points[point] = points[point] || {}), mine = packs(type), owned = school.some((s) => s.includes("'" + type + "'"));
  if (!mine.length) continue;
  if (!owned) (P.byType = P.byType || {})[type] = text; else for (const p of mine) (P.byPack = P.byPack || {})[p] = text; }
for (const p of Object.keys(points)) if (!Object.keys(points[p]).length) delete points[p];
module.exports = { loc: 'da', points };
Object.defineProperty(module.exports, 'T', { value: T, enumerable: false });
