'use strict';
/**
 * Danish substitute lessons (vikartimer), matematik, 1. klasse: the texts by worksheet type (da-units-math-k1, 2026-12-29). Every text is true of ALL pages
 * of its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as du; » … « is what is said to the class.
 * Nobody is asked about home, family or feelings. Several ways to calculate are right. The sheets a class of 0. klasse also gets keep the text of
 * da-mathk-weeks.js, said to eleverne; a type that a file of dansk owns keeps its text there. Merged by apply-texts.js.
 */
const fs = require('fs'), path = require('path');
const T = {}, add = (point, type, say, first, stuck) => { T[type] = [point, { say, first, stuck }]; };

// --- tal, talrække og sammenligning
add('K:ordinal-position', 'K-336',
  '»Find først flaget. Dér begynder rækken. Tæl hen til den plads, brikken viser, og lav det samme mærke.«',
  'Lad seks elever stille sig på række. Sæt en stol ved den ene ende: »Her begynder vi. Hvem er nummer tre?« Flyt stolen til den anden ende, og spørg igen. Nu er det en anden. Find så flaget i den første række på arket.',
  'Læg en finger på flaget, og sig »den første, den anden, den tredje«, mens I går hen ad rækken.');
add('1:number-words', 'G1-223',
  '»Her står et tal og nogle ord. Hvilket ord passer til tallet? Læs dem alle, før du sætter ring.«',
  'Skriv 2, 6 og 14 på tavlen og ordene ved siden af i en anden rækkefølge. Læs ordene sammen, og tegn stregerne i fællesskab. Vis, at man kan nøjes med at kigge efter den første lyd, når man er i tvivl.',
  'Sig tallet højt og langsomt. Hvilken lyd begynder det med? Find det ord, der begynder med den lyd, og læs resten.');
add('1:number-line-placement', 'G1-275',
  '»På tallinjen er der kun få tal. Pilen peger på et af de tal, der mangler. Hvilket er det?«',
  'Tegn en tallinje på tavlen med en streg for hvert tal, og skriv kun 0, 10 og 20. Sæt en finger på den fjerde streg efter 10: »Hvor er vi her?« Lad eleverne vælge en ny streg og forklare, hvor de begyndte at tælle.',
  'Begynd ved det nærmeste tal, der er skrevet, og tæl én streg ad gangen hen til pilen. Man må gerne tælle baglæns fra 10 eller 20.');
add('1:number-line-placement', 'G1-276',
  '»Tallinjen går helt til 30. Find det tal, pilen peger på, og skriv det.«',
  'Tegn en tallinje på tavlen, hvor hver femte streg har et tal. Tæl sammen i femmere, mens du peger. Vælg så en streg uden tal, og spørg: »Hvilket tal er tættest på? Skal vi frem eller tilbage?«',
  'Læs det nærmeste tal, der er skrevet, og hop én streg ad gangen hen til pilen.');
add('1:ordinal-numbers', 'G1-315',
  '»Rækken begynder ved flaget. Nogle pladser har allerede fået deres ordenstal. Skriv dem, der mangler.«',
  'Skriv »1.« på tavlen: »Punktummet betyder den første.« Skriv så 2., og lad eleverne læse det. Lad fem elever stå på række og sige deres egen plads. Find flaget på arket, og læs den første række sammen.',
  'Tæl hen til den tomme plads fra flaget, og husk punktummet efter tallet.');
add('1:ordinal-numbers', 'G1-316',
  '»Ordene fortæller en plads i rækken: første, anden, tredje. Find den, og tegn en streg til billedet.«',
  'Læs ordene på arket højt sammen, og klap stavelserne. Hvilke af dem ligner tallet, de kommer af? Find så flaget, hvor rækken begynder, og tag den første streg i fællesskab.',
  'Skriv tallet over ordet, for eksempel 5 over »femte«. Tæl så hen til pladsen.');
add('1:odd-even-pairs', 'G1-351',
  '»Et lige tal kan deles op i par, og et ulige tal har altid én til overs. Skriv hvert tal i det rigtige hus.«',
  'Lad hele klassen finde sammen to og to. Går det op, er antallet lige. Er der én til overs, er det ulige. Lad så én sætte sig. »Og nu?« Vælg så et af tallene på arket, og bliv enige om, hvilket hus det skal bo i.',
  'Tegn lige så mange prikker, som tallet siger, og sæt ring om dem to og to. Er der én til overs?');
add('1:hundreds-chart', 'G1-129',
  '»På tavlen her gemmer nogle af tallene sig. Se på naboerne, og skriv det tal, der mangler.«',
  'Læs en hel række højt sammen, og så en kolonne oppefra og ned. »Hvad sker der med tallet, når vi går én rude ned?« Der kommer ti til. Find det første hul, og brug både rækken og kolonnen.',
  'Læs ruden før, og sig det næste tal. Tjek med ruden ovenover: Der er tallet ti mindre.');
add('1:one-ten-more-less', 'G1-131',
  '»I midten står et tal. Skriv det, der er 1 mindre, og det, der er 1 mere.«',
  'Skriv et tal på tavlen, og stil dig midt i det på en tænkt tallinje: et skridt til højre er 1 mere, et skridt til venstre er 1 mindre. Prøv med 12 og med 60. Tag det første tal på arket sammen.',
  'Tæl fra et tal lidt før, og hør efter, hvad der kommer lige før og lige efter. En hundredtavle på væggen må gerne bruges.');
add('1:skip-counting', 'G1-123',
  '»I dag tæller vi med ti ad gangen. Nogle af tallene mangler. Hvad skal der stå?«',
  'Tæl sammen fra nul med ti ad gangen, og vis alle ti fingre hver gang. Skriv tallene på tavlen, efterhånden som de bliver sagt. Hvad er ens ved dem alle? Læs så den første række på arket.',
  'Se på tierne: Hvor mange tiere var der i det sidste tal? Nu er der én mere.');
add('1:mental-math-to-100', 'G1-565',
  '»Tiere tages fra tiere. Når man kan 5 minus 2, kan man også 50 minus 20.«',
  'Tegn fem lange stænger på tavlen: »Fem tiere. Hvilket tal er det?« Streg to af dem over. »Hvor mange tiere er der tilbage? Hvad hedder tallet nu?« Skriv 50 − 20 = 30. Tag så den første opgave på arket på samme måde.',
  'Lad eleven tælle stængerne med ti ad gangen, strege over og tælle resten på samme måde.');

// --- regning op til 10
add('1:number-walls', 'G1-266',
  '»Hver sten er lige så stor som de to under den tilsammen. Begynd forneden, og byg op til toppen.«',
  'Tegn tre felter på tavlen, to nederst og ét ovenpå. Skriv 3 og 5 forneden. »Hvad skal der stå øverst?« Skriv så 3 og 5 i omvendt orden. Bliver toppen en anden? Tag så den første pyramide sammen.',
  'Dæk alt til undtagen to sten, der ligger ved siden af hinanden, og den ovenover. Læg klodser for de to tal, og tæl dem.');
add('1:write-the-equation', 'G1-444',
  '»Billedet fortæller en lille historie. Hvor mange var der først, hvor mange er streget over, og hvor mange er der tilbage? Skriv det med tal.«',
  'Tegn fire bolde på tavlen, og streg én over. »Hvad fortæller billedet?« Skriv det sammen: 4 − 1 = 3, og sig, hvad hvert tal betyder. Se så på det første billede på arket: Hvor mange var der fra begyndelsen?',
  'Lad eleven fortælle billedet med sine egne ord først. Skriv så et tal for hver ting, der blev sagt.');
add('1:add-within-10-models', 'G1-673',
  '»I dag er nul med. Hvad sker der, når man lægger nul til, og hvad sker der, når man tager nul væk?«',
  'Læg tre blyanter i hånden. »Jeg lægger ingen til. Hvor mange har jeg?« Tag så alle tre væk. »Hvor mange nu?« Skriv de to regnestykker på tavlen, og læs dem højt.',
  'Læg det første tal med klodser, og gør det, som regnestykket siger. Står der 0, gør man ingenting.');
add('1:fact-families', 'G1-219',
  '»Tre tal bor i samme hus. Med dem kan man lave både plusstykker og minusstykker. Skriv det, der mangler.«',
  'Skriv 2, 5 og 7 i et hus på tavlen. Hvor mange regnestykker kan klassen finde med kun de tre tal? Skriv dem op, og se, at det største tal står forrest i minusstykkerne. Tag så det første hus på arket.',
  'Læg det største tal i klodser, og del dem i de to andre tal. Flyt dem sammen, og tag dem fra hinanden igen.');
add('1:fluency-within-20', 'G1-214',
  '»Små stykker i hovedet. Man må tælle videre, bruge en tierven eller tænke på noget, man kan i forvejen.«',
  'Skriv 3 + 4 på tavlen. Lad tre elever fortælle, hvordan de regnede. En begyndte måske ved 4, og en anden brugte fingrene. Alle måder er gode. Peg på tegnene på arket: Der er både plus og minus.',
  'Begynd ved det største tal, og tæl videre på fingrene. Ved minus tæller man tilbage.');
add('1:missing-number-equations', 'G1-218',
  '»Et af tallene er væk, og det står ikke altid til sidst. Hvilket tal skal der stå i kassen?«',
  'Læg otte klodser frem, dæk seks af dem, og skriv 2 + __ = 8 på tavlen. »Hvor mange er der under hånden?« Løft hånden, og se efter. Læs det første regnestykke på arket højt, og sig »noget« ved kassen.',
  'Læs regnestykket som en historie: »Jeg har to, og jeg får noget. Nu har jeg otte.« Læg det med klodser.');
add('1:word-problems', 'G1-240',
  '»Her er små historier om ting, der kommer til eller går væk. Læs eller lyt, og brug billederne.«',
  'Læs den første historie højt to gange. »Hvem handler den om? Hvad sker der?« Lad eleverne vise med hænderne, om der kommer flere eller færre. Først så finder I tallene.',
  'Læs historien højt for eleven, og stop efter hver sætning. Lad eleven lægge klodser undervejs.');

// --- regning op til 20
add('K:teen-numbers', 'K-634',
  '»Tallet deles i en tier og nogle enere. Den ene del kan vi se. Hvad skal der stå i den anden?«',
  'Vis ti fingre, og lad en elev vise seks ved siden af. »Ti og seks er seksten.« Prøv med et par andre tal. Vis så på arket, hvor det store tal står, og hvor de to dele skal stå.',
  'Læg ti klodser på række. Tæl videre, til I når tallet, og se, hvor mange der kom til.');
add('1:count-on-back-hops', 'G1-118',
  '»Vi hopper på tallinjen. Begynd ved prikken, tæl hoppene, og skriv, hvor du lander.«',
  'Tegn en tallinje på gulvet eller tavlen. En elev stiller sig på 4 og hopper tre frem. »Hvor landede du?« Skriv det som et regnestykke. Vis, at det første hop er 1, og at man ikke tæller det tal, man står på.',
  'Sæt blyanten på prikken, og sig »en«, først når den lander på det næste tal.');
add('1:doubles-halves', 'G1-287',
  '»Det dobbelte er lige så mange en gang til. Se på gruppen, og regn ud, hvad der bliver.«',
  'Vis én finger på den ene hånd og én på den anden: »Det dobbelte af en er to.« Lad så eleverne vise det dobbelte af 10 to og to med alle deres fingre. Tag så den første opgave på arket.',
  'Tegn gruppen en gang til ved siden af, og tæl dem alle.');
add('1:doubles-halves', 'G1-247',
  '»Læs godt efter: Nogle gange skal du finde det dobbelte og andre gange det halve.«',
  'Læg en klods frem. Læg en til: »Det dobbelte.« Læg så to klodser frem, og del dem i to lige store dele: »Det halve.« Find de to ord på arket sammen, før eleverne går i gang.',
  'Spørg: »Bliver der flere eller færre?« Læg klodserne, og gør det, ordet siger.');
add('1:fluency-within-20', 'G1-674',
  '»Der er flere gode måder at regne på. I dag prøver vi to og ser, hvad de kan.«',
  'Skriv 7 + 6 på tavlen. Vis to måder ved siden af hinanden: først op til ti, 7 + 3 + 3, og så med det dobbelte, 6 + 6 + 1. Bliver svaret det samme? Lad eleverne sige, hvilken de bedst kan lide.',
  'Læg det første tal i en tierramme. Fyld rammen op, og se, hvad der er til overs.');
add('1:add-three-addends', 'G1-445',
  '»Tre tal på én gang! Kig efter to, der bliver ti sammen, og tag dem først.«',
  'Skriv 4 + 9 + 6 på tavlen. »Hvem er tiervenner?« Tegn en bue mellem 4 og 6, og skriv 10. Så er der kun 10 + 9 tilbage. Find to tiervenner i det første stykke på arket sammen.',
  'Skriv tiervennerne øverst på arket: 1 og 9, 2 og 8, 3 og 7, 4 og 6, 5 og 5. Sæt ring om to af dem i stykket.');
add('1:fluency-within-20', 'G1-561',
  '»Den lille opgave hjælper med den store. Regn den lille først, og se så godt på den, der står under.«',
  'Skriv 6 − 2 og lige under 16 − 2. »Hvad er ens, og hvad er forskelligt?« Tieren er bare med hele vejen. Lad eleverne finde på et par mere, og tag så det første par på arket.',
  'Dæk tieren til med en finger. Regn det, der er tilbage, og tag tieren med igen.');
add('1:fact-families', 'G1-222',
  '»Tre tal hører sammen. I hvert regnestykke mangler der et tal. Brug kun de tre tal på taget.«',
  'Skriv 6, 8 og 14 på et tag på tavlen. Skriv 6 + __ = 14 og 14 − __ = 6. Lad eleverne finde tallet i begge. Hvad opdagede de? Tag det første hus på arket på samme måde.',
  'Sæt en finger på de to tal, der allerede står i regnestykket. Hvem af de tre er ikke brugt endnu?');
add('1:fact-families', 'G1-566',
  '»Et minusstykke kan regnes med plus. Hvad skal der lægges til, for at vi når det store tal?«',
  'Skriv 11 − 8 på tavlen. I stedet for at tage væk spørger du: »Otte og hvor mange er elleve?« Tæl op på fingrene: ni, ti, elleve. Det blev tre. Skriv begge regnestykker under hinanden.',
  'Begynd ved det tal, der tages væk, og tæl op til det store. Hvert skridt er en finger.');
add('1:true-false-equations', 'G1-443',
  '»Er der lige meget på begge sider? Så passer regnestykket. Er der ikke, passer det ikke.«',
  'Tegn en vægt på tavlen. Skriv 5 + 1 på den ene side og 6 på den anden. »Står den lige?« Skriv så 5 + 1 og 7. Bliv enige om, hvad fluebenet og krydset betyder på arket.',
  'Regn den ene side ud, og skriv tallet over den. Gør det samme med den anden side. Er de to tal ens?');
add('1:missing-number-equations', 'G1-215',
  '»Et tal er gået i skjul i hvert regnestykke. Find ud af, hvad der skal stå i kassen.«',
  'Skriv 7 + __ = 12 på tavlen. Lad to elever fortælle, hvordan de ville finde tallet. Man kan tælle op fra 7, eller man kan gå til 10 først. Sæt tallet ind, og kontroller, at det passer.',
  'Læs regnestykket højt, og sig »noget« ved kassen. Prøv et tal. Blev det for stort eller for lille?');
add('1:word-problems', 'G1-567',
  '»Vi ved, hvor mange der er i alt, og vi kender den ene del. Hvor stor er den anden?«',
  'Tegn en lang bjælke på tavlen, og del den i to. Skriv 9 over den hele og 4 i den ene del. »Hvad skal der stå i den anden?« Læs så den første historie på arket højt, og find de to tal, I kender.',
  'Spørg: »Handler det her tal om alle eller kun om nogle af dem?« Skriv det så det rigtige sted i modellen.');
add('1:add-three-addends', 'G1-570',
  '»I de her historier er der tre tal. Tegn det, der sker. To af tallene giver ti sammen.«',
  'Læs den første historie højt. Lad tre elever være et tal hver og stille sig op. Hvem af dem skal stå ved siden af hinanden, så det bliver nemt at regne? Tegn det enkelt på tavlen med streger.',
  'Tegn en lille cirkel for hver ting, og sæt ring om ti af dem. Tæl så resten.');
add('1:word-problems', 'G1-571',
  '»Nogle af historierne mangler et spørgsmål. Hvad kunne man have lyst til at vide? Find på det, og regn.«',
  'Fortæl: »Der er 5 bolde i skabet og 3 på gulvet.« Saml forslag til et spørgsmål: »Hvor mange er der i alt?« »Hvor mange flere er der i skabet?« Begge er gode. Læs så den første historie på arket.',
  'Læs historien uden spørgsmål, og lad eleven tegne den. Spørg: »Hvad vil du spørge mig om?«');

// --- former, diagrammer, tid og penge
add('1:shape-attributes', 'G1-383',
  '»Figurerne fortæller om sig selv. Hør efter, hvor mange sider og hjørner de har, og find ud af, hvem det er.«',
  'Lav din egen gåde: »Jeg har fem sider og fem hjørner. Hvem er jeg?« Lad en elev tegne svaret på tavlen. Læs så den første gåde på arket højt, og tegn, hvad den siger.',
  'Læs én oplysning ad gangen, og streg de figurer ud, der ikke passer. Den sidste er svaret.');
add('1:picture-graphs-sort-count', 'G1-146',
  '»Tingene står blandet. Tæl én slags ad gangen, og skriv, hvor mange der er.«',
  'Læg en håndfuld blyanter, farver og klodser på bordet. Hvordan kan man tælle dem uden at miste overblikket? Læg dem i rækker, eller streg dem over. Vælg den første slags på arket, og tæl sammen.',
  'Sæt en streg ved hvert billede af den slags, I tæller, og tæl så stregerne.');
add('1:picture-graphs-sort-count', 'G1-142',
  '»Diagrammet fortæller, hvor mange der er af hver slags. Læs det, og svar på spørgsmålene.«',
  'Spørg klassen: »Hvem kom til skole på cykel i dag, hvem gik, og hvem kørte?« Tegn et kryds for hver, og se på det sammen: Hvad er der flest af? Læs så diagrammet på arket på samme måde.',
  'Læg en lineal under den række, spørgsmålet handler om, og tæl kun den.');
add('1:bar-graphs', 'G1-143',
  '»Jo højere søjlen er, jo flere er der. Find toppen, og læs tallet ude til siden.«',
  'Byg tre tårne af klodser ved siden af hinanden: et lavt, et højt og et midt imellem. »Hvad kan man se med det samme?« Gå så til arket. Læg en finger på den første søjles top, og kør den vandret hen til tallet.',
  'Læg et stykke papir vandret ved søjlens top. Hvor rammer kanten tallene?');
add('1:bar-graphs', 'G1-147',
  '»Nu tegner I selv et diagram. Farv én rude for hver, der er talt, og begynd forneden.«',
  'Læs det første tal på arket. Tegn en søjle på tavlen, og lad klassen tælle med, mens du farver ruderne nedefra: »en, to, tre«. Spørg: »Hvorfor skal alle søjler begynde samme sted?«',
  'Sæt en lille streg dér, hvor søjlen skal slutte, og farv så op til stregen.');
add('1:days-months-seasons', 'G1-321',
  '»Hver måned har en nabo på hver side. Skriv den, der kommer før, og den, der kommer efter.«',
  'Sig årets måneder sammen, og klap ved hver. Skriv dem på tavlen imens, så alle kan se ordene. Peg på en af dem: »Hvem kommer lige før? Hvem kommer lige efter?« Efter december begynder det forfra.',
  'Begynd et par måneder tidligere, og sig dem højt. Stop ved måneden på arket, og husk, hvem du lige sagde.');
add('1:time-read', 'G1-148',
  '»Se først på den korte viser. Den fortæller, hvilken time det er. Hvad er klokken?«',
  'Tegn et ur på tavlen med den lange viser lige op. Sæt den korte på 5: »Klokken er fem.« Flyt den, og lad eleverne sige det nye klokkeslæt. På arket står det med tal: 5:00 er klokken fem.',
  'Dæk den lange viser med en finger, og læs det tal, den korte peger på. Se så på den lange: Peger den lige op, er klokken hel.');
add('1:measure-length-units', 'G1-910',
  '»Vi måler og tegner linjer med lineal. Linealen begynder ved 0, ikke altid ved kanten.«',
  'Tegn en streg på tavlen, og vis med linealen, at 0 skal stå præcis, hvor stregen begynder. Læs tallet ved den anden ende sammen: »Så mange centimeter er den.« Mål så den første linje på arket i fællesskab.',
  'Hold linealen fast for eleven, og spørg: »Står 0 ved begyndelsen?« Læs så kun det tal, linjen slutter ved.');
add('1:compare-weights', 'G1-911',
  '»Vægten fortæller, hvad der er tungest: Den skål går ned. Læs begge vægte, før I bestemmer rækkefølgen.«',
  'Lad en elev være vægt med armene ud. Læg en bog i den ene hånd og en blyant i den anden: »Hvilken arm går ned?« Byt blyanten ud med en taske. Hvad ved vi nu om alle tre ting? Læs så de første to vægte på arket.',
  'Find den ting, der er på begge vægte. Er de to andre tungere eller lettere end den? Skriv det ved hver af dem, før I sætter tal på.');
add('1:coins', 'G1-228',
  '»I hver pung ligger der mønter. Begynd med den største, og læg dem sammen én ad gangen.«',
  'Skriv 10, 5 og 1 på tavlen, og tegn en cirkel om hvert tal. Tæl højt, mens du peger: »ti … femten … seksten kroner«. Lad eleverne prøve med 10, 2 og 2. Tag så den første pung på arket sammen.',
  'Skriv det, I er nået til, under hver mønt. En toer er to skridt videre.');
add('1:map-key', 'G1-528',
  '»Stil fingeren på flaget. Følg trinnene ét ad gangen. Hvor ender du?«',
  'Gør det først på gulvet: En elev stiller sig et sted, og du siger: »To skridt frem, ét skridt til højre.« Hvor endte vi? Find så flaget på arket, og tag det første trin i fællesskab.',
  'Læs kun ét trin, flyt fingeren, og sæt en lille prik, hvor den stopper. Så tager I det næste.');

// --- opmærksomhed og tanke (reserveark)
add('1:mazes', 'G1-423',
  '»Snorene er filtret ind i hinanden. Følg hver af dem fra den ene ende til den anden, og skriv tallet.«',
  'Tegn to snore, der krydser hinanden, på tavlen. »Hvor ender den her?« En elev følger den med fingeren. På arket gør man det samme. Vis, at man går lige videre, når to snore krydser hinanden.',
  'Tegn snoren over med en farve. Så forsvinder den ikke, når de krydser hinanden.');
add('1:picture-sudoku', 'G1-158',
  '»I hver række, i hver kolonne og i hver kasse skal hvert billede være med én gang. Hvem mangler?«',
  'Skriv de fire billeder på tavlen med hver sin lille tegning. Find den række på arket, hvor der er flest i forvejen. »Hvem er der ikke?« Skriv eller tegn det sammen.',
  'Peg på de fire billeder ét ad gangen: »Er du i rækken? Er du i kolonnen?« Den, der ikke er der, skal ind.');
add('1:picture-analogies', 'G1-157',
  '»Se på de to første. Hvad er der sket fra det ene til det andet? Det samme skal ske med det næste.«',
  'Tegn en stor bold og en lille bold på tavlen. Tegn så en stor stjerne. »Hvad skal der stå ved siden af?« Lad eleverne sige reglen: »Den bliver lille.« Sæt så ord på det første par på arket.',
  'Spørg: »Er det blevet større eller mindre? Er det drejet? Har det fået en anden farve?« Sig det i én sætning, før I vælger.');
add('1:make-10', 'G1-427',
  '»Vi må kun træde på de sten, hvor de to tal bliver ti. Find vejen fra start til mål.«',
  'Råb et tal fra nul til ti, og lad klassen svare med det, der mangler op til ti, på fingrene. Gør det fem gange. Find så begyndelsen på arket: »Hvilken sten lige ved siden af giver ti?«',
  'Skriv tiervennerne i hjørnet af arket. Regn kun de sten, der rører den, I står på.');
add('1:logic-picture-clues', 'G1-349',
  '»Billederne giver spor. Er et billede streget over, har barnet det ikke. Er der ring om, har barnet det.«',
  'Leg det med tre elever og tre ting: »Aya har ikke bogen. Omar har kuglen.« Hvem har så hvad? Læs så det første spor på arket, og sæt krydset i skemaet sammen.',
  'Tag ét spor ad gangen, og sæt krydset med det samme. Er der kun ét felt tilbage i en række, er det svaret.');
add('1:count-on-back-hops', 'G1-294',
  '»I dag tæller vi ned fra tyve. Begynd ved den orange prik, og tegn hen til det tal, der kommer lige før.«',
  'Stå op, og tæl ned fra tyve sammen, mens I langsomt sætter jer. Find så tyve på arket, og tegn den første streg i fællesskab. Se på talrækken på arket, hvis I går i stå.',
  'Streg tallet ud i talrækken, når det er brugt. Det næste i rækken er det, du leder efter.');
add('1:secret-code', 'G1-539',
  '»Hvert billede står for et bogstav. Find bogstavet i nøglen, og skriv det. Hvad står der?«',
  'Skriv en lille kode på tavlen: en fisk er F, en abe er A, og en ring er R. Tegn fisk, abe, ring, og læs ordet: »far«. Find så nøglen på arket, og læs det første bogstav sammen.',
  'Sæt en finger på billedet og en finger på det samme billede i nøglen. Skriv bogstavet med det samme.');
add('K:dot-to-dot-sequence', 'K-295',
  '»Vi begynder ved elleve og tæller videre. Tegn en streg til det næste tal, og se, hvad det bliver.«',
  'Tæl højt sammen fra elleve til tyve, og klap ved hvert tal. Find den orange prik på arket, og tegn den første streg i fællesskab. Lad eleverne gætte på billedet halvvejs.',
  'Se på talrækken på arket, og sæt en streg over de tal, der er brugt.');

// ---------- sheets of 0. klasse in these lessons: the text of da-mathk-weeks.js, said to eleverne (this file owns them: a sheet of the school years never speaks of »barnet«)
// one of the five things of K-398 only has another colour; in a copy without colours it is lighter or darker, and this text says so
add('K:spot-the-difference', 'K-398',
  '»I det nederste billede er fem ting anderledes. Noget er væk, nyt, større eller mindre, og noget har fået en ny farve. Sæt kryds i en boks for hver, du finder.«',
  'Eleverne lukker øjnene, og du ændrer noget ved dig selv, for eksempel smøger du et ærme op. »Hvad er anderledes?« På samme måde ser I på billederne. Er arket kopieret uden farver, er den nye farve lysere eller mørkere.',
  'Eleven dækker den ene halvdel af begge billeder til og sammenligner resten. Man må også være to om det.');
const FROM_K = ['K-641', 'K-075', 'K-443', 'K-019', 'K-635', 'K-372', 'K-451', 'K-606', 'K-023', 'K-294', 'K-308', 'K-502', 'K-395', 'K-068', 'K-242'];
const elev = (s) => s.replace(/\bEt barn\b/g, 'En elev').replace(/\bet barn\b/g, 'en elev').replace(/\bBarnet\b/g, 'Eleven').replace(/\bbarnet\b/g, 'eleven').replace(/\bBørnene\b/g, 'Eleverne').replace(/\bbørnene\b/g, 'eleverne').replace(/\b(to|tre|fire|fem|seks|syv|par) børn\b/g, '$1 elever').replace(/\bEt femte\b/g, 'En femte');
{ const K = require('./da-mathk-weeks.js').T; for (const t of FROM_K) if (!T[t]) { if (!K[t]) throw new Error('da-math1-weeks: no text for ' + t); const [p, x] = K[t]; T[t] = [p, Object.fromEntries(Object.entries(x).map(([k, v]) => [k, elev(v)]))]; } }

const DEFS = () => { for (const f of [path.join(__dirname, '../../../frontend/content/sub-plans/defs/da.json')]) if (fs.existsSync(f)) return JSON.parse(fs.readFileSync(f, 'utf8')).packs; return []; };
/** my packs that hand out a type: read from the plan of the weeks (defs/da.json), which build-da-weeks.js writes first */
const packs = (type) => DEFS().filter((p) => p.grade === '1' && p.subject === 'math' && p.blocks.some((b) => b.type === type)).map((p) => p.id);
/** a type another file of the school years owns stays there; the files of 0. klasse give way to every file that names a type */
const KLASSE0 = /^da-(lit|math|world)k-weeks/, MINE = path.basename(__filename);
const school = fs.readdirSync(__dirname).filter((f) => /^da-.*-weeks\.js$/.test(f) && f !== MINE && !KLASSE0.test(f)).map((f) => fs.readFileSync(path.join(__dirname, f), 'utf8'));
const points = {};
for (const [type, [point, text]] of Object.entries(T)) { const P = (points[point] = points[point] || {}), mine = packs(type), owned = school.some((s) => s.includes("'" + type + "'"));
  if (!mine.length) continue;
  if (!owned) (P.byType = P.byType || {})[type] = text; else for (const p of mine) (P.byPack = P.byPack || {})[p] = text; }
for (const p of Object.keys(points)) if (!Object.keys(points[p]).length) delete points[p];
module.exports = { loc: 'da', points };
Object.defineProperty(module.exports, 'T', { value: T, enumerable: false });
