'use strict';
/**
 * Danish substitute lessons (vikartimer), matematik, 2. klasse: the texts by worksheet type (da-units-math-23, 2026-12-29). Every text is true of ALL pages
 * of its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as du; » … « is what is said to the class.
 * Nobody is asked about home, family or feelings. Several ways to calculate are right. 3. klasse hands out some of these sheets too and says the same.
 * A type that a file of dansk or of matematik in 1. klasse owns keeps its text there. Merged by apply-texts.js.
 */
const fs = require('fs'), path = require('path');
const T = {}, add = (point, type, say, first, stuck) => { T[type] = [point, { say, first, stuck }]; };

// --- regning i hovedet
add('1:fluency-within-20', 'G1-216',
  '»Vi varmer op med plusstykker. Regn dem i hovedet, og brug den måde, du er tryg ved.«',
  'Skriv 7 + 7 på tavlen. »Hvem gik først til 10? Hvem talte videre? Hvem vidste det bare?« Lad tre elever vise deres måde, og skriv dem op under hinanden. Bliv enige om at begynde med de stykker på arket, man kan i søvne.',
  'Begynd ved det største tal. Hvor meget mangler der op til 10, og hvad er der tilbage at lægge til?');
add('1:fluency-within-20', 'G1-217',
  '»I dag trækker vi fra. Er tallene tæt på hinanden, kan det være hurtigere at tælle op.«',
  'Skriv 13 − 11 og 13 − 2 på tavlen. Hvordan vil klassen regne det første? Tæl op fra 11, for der er kort vej. I det andet er det nemmere at gå to tilbage. Lad eleverne pege på et stykke på arket og sige, hvilken vej de vil gå.',
  'Tegn en kort tallinje, og sæt de to tal på. Hvor langt er der imellem dem?');
add('1:doubles-halves', 'G1-271',
  '»På den ene side finder du det dobbelte og på den anden det halve. Hold øje med, hvilken side du er på.«',
  'Lad to elever vise fire fingre hver. »Det dobbelte af 4 er 8.« Lad dem så begge gå hver til sit: »Det halve af 8 er 4.« Skriv det på tavlen som to regnestykker, og se, at det er de samme tal på en ny måde.',
  'Læg det store tal i blyanter, og del dem i to lige lange rækker. Den ene række er det halve.');
add('1:mental-math-to-100', 'G1-557',
  '»Vi hopper til den næste hele tier og hviler os der. Så hopper vi resten.«',
  'Tegn en tallinje fra 30 til 50 på tavlen, og sæt en prik ved 38. »Vi skal 7 frem. Hvor langt er der til 40?« Hop 2, og spørg, hvor meget der er tilbage af de 7. Så er det 5 mere. Skriv 38 + 2 + 5 under tegningen.',
  'Find først den næste hele tier på linjen, og tæl stregerne derhen. Resten af hoppet kommer bagefter.');
add('1:mental-math-to-100', 'G1-558',
  '»Når man regner med hele tiere, bliver enerne stående. Det er kun tierne, der ændrer sig.«',
  'Skriv 26 på tavlen, og tegn to stænger og seks prikker. Tegn tre stænger mere: »Hvad er der nu?« Prikkerne har ikke rørt sig. Gå så den anden vej med 86, og streg fire stænger over. Hvad er ens ved de to stykker?',
  'Dæk enerne til med en finger. Regn med tierne, og tag fingeren væk igen.');
add('1:open-number-line', 'G2-500',
  '»Linjen er tom, og det er dig, der bestemmer hoppene. Store hop er hurtige, små hop er sikre.«',
  'Skriv 37 + 25 på tavlen, og tegn en tom linje. Sæt 37 i begyndelsen. En elev hopper først 20 og så 5. En anden hopper 3, så 20 og så 2. De lander samme sted. Skriv hoppenes længde over buerne, og lad eleverne vælge deres egen vej på arket.',
  'Skriv det første tal på linjen. Hop tierne først, én ad gangen, hvis det er rarest.');
add('1:open-number-line', 'G2-501',
  '»Nu går det den anden vej. Begynd ude til højre, og hop tilbage.«',
  'Tegn en tom linje på tavlen, og skriv 82 helt ude til højre. Stykket hedder 82 − 35. »Hvad vil I tage først?« Prøv 30 og så 5, og prøv bagefter 2, 30 og 3. Skriv det tal, I lander på, hver gang. Hvorfor ender begge veje på 47?',
  'Tag én tier ad gangen, og skriv tallet hver gang. Enerne kommer til sidst.');
add('1:mental-math-to-100', 'G2-504',
  '»Tiere for sig og enere for sig. Til sidst lægger vi de to resultater sammen.«',
  'Skriv 34 + 28 på tavlen. »Hvor mange tiere er der i alt? 30 og 20.« Skriv 50. »Og enerne? 4 og 8.« Skriv 12 lige under. Nu er der kun 50 + 12 tilbage. Bed en elev forklare, hvorfor det ikke bliver 512.',
  'Tegn tallene som stænger og prikker. Tæl alle stængerne først og så prikkerne.');
add('1:mental-math-to-100', 'G1-446',
  '»Her er alt blandet. Se på tegnet, og spørg dig selv: Er det tierne eller enerne, der ændrer sig?«',
  'Skriv 45 + 30, 45 + 3 og 45 − 30 på tavlen. Lad eleverne sige, hvad der sker med tierne og enerne i hvert af dem, før de regner. Tag så et stykke som 45 + 8, hvor begge dele ændrer sig, og hør to måder.',
  'Sæt en streg under det ciffer, der bliver ændret. Går stykket over tieren, så hop først til den næste hele tier og så resten.');

// --- plus og minus med tegninger og opstilling
add('2:add-with-blocks', 'G1-573',
  '»En streg er en tier, og en prik er en ener. Når der er ti prikker, bliver de til en ny streg.«',
  'Tegn 26 og 17 på tavlen med streger og prikker. Tæl prikkerne: Der er mere end ti! Sæt ring om ti af dem, og tegn en ny streg. »Hvor mange streger er der nu, og hvor mange prikker er der til overs?« Skriv 26 + 17 = 43.',
  'Tæl prikkerne højt, og stop ved ti. Sæt ringen dér, og tegn stregen med det samme.');
add('2:subtract-with-blocks', 'G2-513',
  '»Er der ikke enere nok, veksler vi en tier. Så får vi ti enere at tage af.«',
  'Tegn 42 på tavlen med fire streger og to prikker. Nu skal der 15 væk. »Kan jeg tage fem prikker?« Nej. Sæt kryds over en streg, og tegn ti prikker for den. Tag de fem prikker og så en streg. Tilbage er 27. Svar sammen på spørgsmålet om ja eller nej i den første opgave.',
  'Tegn altid de ti nye prikker i en række for sig. Så er de lette at tælle og lette at strege ud.');
add('2:column-method', 'G2-502',
  '»Vi skriver tallene under hinanden og begynder med enerne. Kan man ikke trække fra, veksler man.«',
  'Skriv 352 − 128 på tavlen i en opstilling. »2 minus 8 går ikke. Hvad gør vi?« Veksl en af de fem tiere til ti enere: Der står 12 enere og 4 tiere. Regn færdig, og læs svaret højt. Er det omtrent det, man ville gætte på?',
  'Lad eleven sige hver kolonne højt for sig: »Kan jeg, eller skal jeg veksle?« Først så bliver der skrevet.');
add('1:number-walls', 'G1-268',
  '»En sten er væk i den nederste række. Brug den sten, der ligger ovenpå, til at finde den.«',
  'Tegn tre felter på tavlen: 13 øverst og 4 forneden til venstre. »4 og noget er 13. Hvad skal der stå?« Skriv 9. Byg så en række mere ovenpå sammen. Når bunden er hel, går det bare opad.',
  'Find det sted, hvor to af de tre sten har et tal. Dér kan den tredje regnes ud.');
add('2:add-sub-within-100-practice', 'G2-313',
  '»To naboer lægges sammen, og svaret skrives på stenen over dem. Tallene bliver store på vej op.«',
  'Tegn en pyramide med 6, 9 og 11 forneden. Regn 15 og 20 sammen, og spørg så: »Hvad bliver toppen?« Lad eleverne vise, hvordan de lagde 15 og 20 sammen. Find ud af på arket, hvor den største top mon er, før der bliver regnet.',
  'Skriv regnestykket ved siden af pyramiden. Tierne kan lægges sammen først og enerne bagefter.');
add('2:add-sub-within-100-practice', 'G2-393',
  '»Du tager et tal med på turen. Ved hver boks regner du og skriver det nye tal.«',
  'Skriv 20 på tavlen, og tegn tre bokse efter hinanden: +5, −1 og +10. Gå turen sammen, og skriv tallet i hver boks. Peg så på arket: »Her begynder du, og det tal skal du ende på.« Passer det ikke, går man tilbage til det sidste kryds og prøver den anden vej.',
  'Skriv tallet i boksen med blyant, før du går videre. Så er det let at finde tilbage.');

// --- regnehistorier
add('2:two-step-word-problems', 'G2-509',
  '»Læs historien, og find de to tal, vi kender. Spørgsmålstegnet står for det, vi vil vide.«',
  'Fortæl: »Der er 45 kugler i en skål. Selma lægger 20 til.« Tegn en blok med to dele på tavlen, og skriv 45 og 20. Hvor skal spørgsmålstegnet stå? I det store felt, for det er alle kuglerne. Læs så den første historie på arket højt.',
  'Læs en sætning ad gangen, og spørg: »Kommer der flere, eller bliver der færre?« Skriv tallet i blokken, før du læser videre.');
add('2:two-step-word-problems', 'G2-510',
  '»Vi kender slutningen, men ikke begyndelsen. Hvor mange var der fra start?«',
  'Fortæl historien baglæns: »Jeg havde nogle kridt. Jeg gav 12 væk, og nu har jeg 30.« Hvor mange havde jeg? Tegn blokken: 12 og 30 er de to dele. Lad eleverne prøve svaret ved at fortælle historien forfra med tallet i.',
  'Spil historien med et par blyanter og små tal. Så bliver det tydeligt, hvad der mangler.');
add('2:two-step-word-problems', 'G2-512',
  '»To mængder bliver sammenlignet. Den lange blok er den, der er flest af.«',
  'Tegn to blokke under hinanden på tavlen, en lang og en kort. Stil ti elever på én række og syv på en anden: »Hvor mange flere er der i den lange?« Det er stykket, der stikker ud. Læs den første historie, og bliv enige om, hvilken kasse der har flest.',
  'Læs kun den sætning, hvor der står flere eller færre. Hvem har flest? Den får den lange blok.');
add('2:two-step-word-problems', 'G2-511',
  '»Der sker to ting i historien. Regn den første, og brug svaret i den næste.«',
  'Fortæl: »Der er 30 i bussen. Ved skolen stiger 10 af. Ved svømmehallen stiger 5 på.« Skriv to stykker på tavlen: 30 − 10 = 20 og 20 + 5 = 25. Tegn en pil fra det første svar ned til det andet stykke. Sådan er arket også bygget op.',
  'Dæk den sidste del af historien til. Regn det, der står, og læs så videre.');

// --- gange og dele
add('2:equal-groups-times', 'G2-210',
  '»Er der lige mange i hver gruppe, kan man skrive det kort med gange.«',
  'Tegn fem ringe på tavlen med to prikker i hver. Skriv 2 + 2 + 2 + 2 + 2 og under det 5 · 2. »Fem gange to: fem grupper med to i hver.« Tag en prik ud af en af ringene. Kan man stadig skrive gange? Nej, for nu er de ikke lige store.',
  'Spørg først: »Hvor mange grupper?« og så: »Hvor mange i hver?« Læg så sammen, en gruppe ad gangen.');
add('2:arrays', 'G2-211',
  '»Tingene står på lige linjer. Tæl rækkerne, og tæl, hvor mange der er i hver række.«',
  'Tegn fire rækker med fem prikker på tavlen. »Fire rækker med fem. Hvordan skriver vi det?« Skriv 4 · 5. Tæl så nedad i stedet: Der er fem kolonner med fire. På arket hedder de søjler. Det giver lige mange. Lad en elev finde en række i det første billede med fingeren.',
  'Læg en lineal under den første række, og tæl den. Flyt linealen ned, og læg den næste række til.');
add('2:share-and-group', 'G2-216',
  '»Alle kasser skal have lige mange. Del ud, en til hver, til der ikke er flere.«',
  'Læg fjorten blyanter på bordet, og kald to elever frem: »Del dem, så I får lige mange.« Klassen tæller med, mens de tager en hver ad gangen. Skriv 14 : 2 = 7 på tavlen. Vis på arket, at man kan strege tingene ud, når de er delt.',
  'Sæt en prik i hver kasse på skift, og streg én ting ud for hver prik. Tæl prikkerne i den ene kasse til sidst.');
add('2:skip-count-3-4', 'G2-207',
  '»Vi tæller tre ad gangen. Se på tallene, der står, og skriv dem, der er blevet væk.«',
  'Tæl sammen: hvisk 1, hvisk 2, og sig 3 højt. Bliv ved til 30. Skriv kun de høje tal på tavlen. »Hvor langt er der fra det ene til det næste?« Rækkerne på arket begynder ikke altid ved 3, så se først på det tal, der står forrest.',
  'Hop tre frem på fingrene fra det tal, der står lige før hullet. Tjek med det næste tal, der er skrevet.');

// --- tal og talrække
add('1:number-words', 'G1-210',
  '»Tallet står med cifre, og ordene står nedenunder. Hvilket ord er det rigtige? På dansk siger vi enerne først.«',
  'Skriv 56 på tavlen. »Vi siger seks-og-halvtreds. Hvad hører I først?« Skriv også 65, og sig det. Cifrene er de samme, men ordene er ikke. Lad eleverne finde på to tal, der er lette at bytte om på, og læs så ordene ved det første tal på arket.',
  'Læs det første led i ordet, og sammenlign med enerne. Læs så slutningen, og sammenlign med tierne.');
add('2:hundreds-chart-moves', 'G2-321',
  '»Forestil dig hundredtavlen. En pil ned er ti mere, en pil op er ti mindre, og til siden er det én.«',
  'Tegn et lille stykke af hundredtavlen på tavlen med 34, 35, 36 og rækken under. Begynd ved 35, og følg to pile sammen: ned og til højre. Hvor er I nu? Skriv hvert tal undervejs. Prøv så at bytte om på pilene. Lander man samme sted?',
  'Regn en pil ad gangen, og skriv tallet over pilen. En hundredtavle på væggen må gerne bruges.');
add('2:odd-even', 'G2-218',
  '»Det sidste ciffer afgør det hele. Er det 1, 3, 5, 7 eller 9, så er tallet ulige.«',
  'Skriv 26 og 27 på tavlen. »Hvem af dem kan deles i par, uden at der bliver én til overs?« Prøv med 7 prikker og 6 prikker. Tierne går altid op, så man behøver kun se på enerne. Find det første ulige tal på arket sammen.',
  'Dæk alle cifre til undtagen det sidste. Tegn så mange prikker, og sæt ring om dem to og to.');
add('2:number-line-not-from-zero', 'G2-305',
  '»Tallinjen begynder ved 40. Find det nærmeste tal, der er skrevet, og tæl derfra hen til pilen.«',
  'Tegn en tallinje fra 20 til 40 med lange streger ved hver femmer. Sæt en finger midt imellem to af tallene: »Hvor er vi?« Lad en elev tælle fra venstre og en anden tælle baglæns fra højre. Kommer de frem til det samme?',
  'Sig tallet ved den nærmeste lange streg. Flyt fingeren en streg ad gangen, og sig tallene højt.');
add('2:expanded-form-digit-value', 'G2-401',
  '»Et tal kan skilles ad og samles igen. Hvert ciffer fortæller, hvor meget det er værd.«',
  'Skriv 364 på tavlen, og skil det ad: 300 + 60 + 4. Peg på 6: »Er det seks? Nej, det er seks tiere.« Skriv så 500 + 20 + 1, og saml det. Hvad ville der stå, hvis der slet ikke var nogen tiere?',
  'Brug tre lapper papir: en med hundrederne, en med tierne og en med enerne. Læg dem oven på hinanden, så tallet kan læses.');

// --- former, symmetri og brøker
add('2:2d-attributes', 'G2-241',
  '»Tæl siderne på hver figur, og tegn en streg til det rigtige tal. En figur må gerne stå skævt.«',
  'Tegn en trekant på tavlen, og tegn den igen på hovedet. Er det stadig en trekant? Tæl siderne sammen, og sæt et lille mærke på hver side, så ingen bliver talt to gange. Tegn så en figur med fire skæve sider, og lad eleverne sige tallet.',
  'Begynd i et hjørne, og sæt et lille mærke på hver side. Stop, når du er tilbage ved det første mærke.');
add('2:flat-or-solid', 'G2-244',
  '»Nogle figurer er flade som papir. Andre fylder noget, og dem kan man holde om. Hvor hører de til?«',
  'Hold et stykke papir op og bagefter en æske eller en bog. »Hvad er forskellen, når man rører ved dem?« Tegn en firkant og en kasse ved siden af hinanden på tavlen. Hvad er det på tegningen, der fortæller, at kassen er tyk? Vis på arket, hvor de flade figurer skal hen, og hvor rumfigurerne skal hen, før stregerne bliver tegnet.',
  'Spørg: »Kunne der være noget inde i den?« Er svaret ja, er det en rumfigur.');
add('2:symmetry-line', 'G2-247',
  '»Hvis man folder langs linjen, skal de to halvdele dække hinanden. Gør de det?«',
  'Fold et stykke papir, og klip en form i folden. Fold ud: Linjen er en symmetriakse. Fold så et rektangel fra hjørne til hjørne. Siderne passer ikke, selv om halvdelene er lige store. Bliv enige om, at fluebenet betyder ja, og krydset betyder nej.',
  'Vælg noget på den ene side, for eksempel et øje eller en spids. Er der noget magen til på den anden side og lige så langt fra linjen?');
add('2:symmetry-complete', 'G1-432',
  '»Den ene halvdel er tegnet færdig. Tegn den anden efter de stiplede streger, så siderne bliver ens.«',
  'Tegn en lodret linje på tavlen og et halvt hjerte til venstre for den. Lad en elev tegne den anden halvdel. Hvor begynder man? Øverst ved linjen. På arket er der stiplede streger at følge, så blyanten skal gå langsomt og ikke løftes for tit.',
  'Drej papiret, så hånden ikke dækker for stregerne. Tegn et lille stykke, og hvil hånden.');
add('2:equal-shares-shapes', 'G2-234',
  '»Tallet under stregen siger, hvor mange lige store dele der er. Tallet over siger, hvor mange der er farvet.«',
  'Tegn en cirkel på tavlen, del den i fire lige store dele, og farv én. Skriv brøken en fjerdedel ved siden af. Farv en del mere: »Hvad hedder det nu?« Tegn så en cirkel, der er delt skævt. Kan den vise en fjerdedel? Nej, delene skal være lige store.',
  'Tæl først alle delene i figuren. Passer det med tallet under stregen? Tæl så de farvede.');
add('2:fraction-of-a-set', 'G2-233',
  '»En brøk kan også være en del af en flok. Del flokken i lige store grupper, og sæt ring om den del, brøken viser.«',
  'Læg seksten blyanter på et bord. »Vi skal finde halvdelen.« Del dem i to lige store bunker, og tæl den ene. Prøv så en fjerdedel: Nu skal der være fire bunker. Skriv brøkerne på tavlen, og peg på det nederste tal, hver gang I laver bunkerne.',
  'Se på tallet under stregen, og tegn lige så mange ringe på en lap papir. Del billederne ud i ringene, en ad gangen.');

// --- statistik, klokken, måling, penge
add('2:bar-graphs', 'G2-237',
  '»Søjlerne fortæller, hvor mange der er. Læs dem først, og regn så med tallene.«',
  'Tegn tre søjler på tavlen med højderne 2, 5 og 4, og sæt et navn under hver. »Hvor høj er den midterste? Hvordan ved I det?« Følg med fingeren fra toppen og ud til tallene. Regn så forskellen på to af dem. Skriv på arket tallet ved hver søjle, før der bliver regnet.',
  'Læg en lineal vandret fra toppen af søjlen og ud til tallene. Skriv tallet oven på søjlen.');
add('2:scaled-pictograph', 'G2-238',
  '»Hvert billede tæller for to. Fire billeder er altså ikke fire, men otte.«',
  'Tegn tre bolde på tavlen, og skriv under dem: en bold er 10. »Hvor mange er det?« Tæl med ti ad gangen, og peg på en bold hver gang. Find så det sted på arket, hvor der står, hvad et billede er værd. Her er det 2. Det første billede i rækken er kun navnet på rækken og tæller ikke med.',
  'Sæt fingeren på hvert billede efter navnet, og tæl to ad gangen: to, fire, seks.');
add('2:time-5-min-quarter', 'G2-250',
  '»Den store viser peger på minutterne. Når den står på 3, er det kvart over, og på 9 er det kvart i.«',
  'Tegn et stort ur på tavlen, og del det i fire lige store stykker. Skriv hel, kvart over, halv og kvart i. Sæt viserne på kvart i otte. Den lille er næsten fremme ved 8, og derfor står der 7 som det første tal. Læs det første ur på arket sammen, og prøv de tre tider af.',
  'Se på den lille viser først: Hvilket tal er den kommet forbi? Så er der kun minutterne tilbage.');
add('2:time-5-min-quarter', 'G2-249',
  '»Den lille viser siger timen, og den store siger minutterne. Fra tal til tal er der fem minutter.«',
  'Tegn et ur på tavlen, og tæl rundt i kanten sammen: 5, 10, 15 og hele vejen til 60. Sæt den store viser på 4. »Hvor mange minutter er det over?« Sæt så den lille lidt efter 8. Klokken er tyve minutter over otte. Lad eleverne stryge de tider, der ikke kan passe.',
  'Tæl fem ad gangen fra 12-tallet hen til den store viser. Skriv minutterne, før du ser på timen.');
add('2:calendar', 'G2-312',
  '»En kalender er en slags tabel. Ugens dage står øverst, og tallene er datoerne.«',
  'Skriv ugedagene på tavlen med forkortelser, og læs dem sammen. Find den første dag i måneden på arket. »Hvilken ugedag er det?« Gå så lige ned: Hvad står der under? Det er en uge senere, altså syv dage. Læs det første spørgsmål højt, og find billedet i kalenderen.',
  'Sæt en finger på dagen i spørgsmålet, og hop et felt ad gangen. Dagen, man begynder på, tæller man ikke med.');
add('2:measure-with-ruler', 'G2-235',
  '»Tingen begynder ved 0. Find ud af, hvor den slutter, og læs tallet dér.«',
  'Hold en lineal op, og vis, hvor nullet er. Det er ikke altid helt ude på kanten. Læg en blyant langs den, og lad en elev læse tallet ved spidsen. Skub så blyanten to frem: Er den blevet længere? Lad eleverne gætte på længden i den første opgave, før de læser den.',
  'Tegn en lige streg ned fra enden af tingen til linealen. Læs tallet, hvor stregen rammer.');
add('2:shopping-money', 'G2-293',
  '»Hvad betaler man med, og hvad koster varen? Det, der er til overs, får man tilbage.«',
  'Leg købmand med en elev: Et viskelæder koster 7 kroner, og du betaler med en tier. Tæl op fra prisen, som man gør i en butik: »7 … 8, 9, 10.« Det er tre kroner tilbage. Find prisskiltene øverst på arket, og læs den første opgave sammen.',
  'Begynd ved prisen, og tæl op til det beløb, der bliver betalt med. Sæt en streg for hver krone.');

// --- logik og kloge hoveder
add('2:logic-grid', 'G2-345',
  '»Skemaet er løst. Nu skal vi læse det og afgøre, om sætningerne passer.«',
  'Tegn et lille skema på tavlen med to navne og to ting, og sæt et flueben og et kryds i hver række. Sig: »Oscar har bolden. Passer det?« Find rækken med navnet, og gå hen til tingen. Flueben betyder ja. Tag også en sætning med ordet »ikke«, for dem er der flere af på arket.',
  'Find navnet i skemaet, og læg en finger på rækken. Find fluebenet, og sig hele sætningen: »Hun har …«');
add('2:logic-grid', 'G2-344',
  '»Læs sporene, og sæt dem ind i skemaet. Et flueben for ja, et kryds for nej.«',
  'Leg det først: Tre elever og tre ting. »Den ene har enten bogen eller bolden.« Hvad ved vi så? At personen ikke har den tredje ting. Tegn skemaet på tavlen, og sæt krydset. Når der er et flueben, kan der sættes kryds i resten af rækken og resten af kolonnen.',
  'Begynd med det spor, der siger mest. Sæt mærket med det samme, og se efter rækker, hvor kun et felt er tomt.');
add('2:logic-grid', 'G2-319',
  '»Tre spor er nok til at finde ud af, hvem der har hvad. Streg det ud, der ikke kan passe.«',
  'Kald tre elever frem, og giv dem hver en ting, som klassen ikke må se. Giv spor: »Den første har ikke nøglen.« Hvad kan man slutte? Skriv krydser på tavlen, til der kun er en mulighed. Find så skemaet på arket, og sæt det første kryds sammen.',
  'Læs sporet, og peg på både navnet og billedet. Hvor de to mødes i skemaet, skal krydset stå.');
add('2:skip-count-5-10-100', 'G2-304',
  '»Prikkerne er femmere. Tegn fra 5 til 10 til 15, og se, hvad det bliver.«',
  'Tæl højt sammen fra 5 til 50, og klap ved hvert tal. Find den orange prik på arket, hvor turen begynder. Tegn den første streg i fællesskab, og lad eleverne gætte på billedet, når de er kommet halvvejs. Brug en lineal, hvis I har en ved hånden.',
  'Se på talrækken nederst på arket. Streg tallet ud, når du er nået frem til det.');
add('2:skip-count-5-10-100', 'G2-314',
  '»Vi hopper med tiere helt op til 100. Hvilket tal kommer efter 10?«',
  'Vis ti fingre for hver tier, og tæl sammen til 100. Find den orange prik på arket. Fortæl, at stregerne skal være lige og ikke behøver gå gennem tegningen. Hvor mange streger bliver det i alt? Lad eleverne gætte, og tæl dem bagefter.',
  'Sig rækken højt fra begyndelsen, og peg på hvert tal nederst på arket. Stop ved det tal, du mangler.');
add('2:choose-units', 'G2-477',
  '»Små ting måler man med en lille enhed og store ting med en stor. Hvilken af de to passer bedst til billedet?«',
  'Hold et viskelæder op, og peg på gulvet fra væg til væg. »Hvad ville I måle i centimeter, og hvad i meter?« Tænk så på tingene i virkelig størrelse, ikke som de er tegnet, for på arket er alle billeder lige store. Læs de to enheder ved det første billede højt, og lad en elev begrunde valget.',
  'Lad eleven vise med hænderne, hvor stor tingen er i virkeligheden, eller sige, om man kan løfte den.');
add('2:skip-count-5-10-100', 'G2-392',
  '»Find vejen ved at tælle fem ad gangen. Står der et forkert tal, er det ikke den vej.«',
  'Tæl fem ad gangen sammen: 5, 10, 15 og videre til 100. Skriv de første fire på tavlen. Find så begyndelsen på arket, og se på de steder, der ligger lige ved siden af. Hvor kan man gå hen? Kører man fast, går man tilbage til det sidste tal, der passede.',
  'Skriv femmerne op på en lap papir, og streg dem ud undervejs. Så er det klart, hvilket tal der er det næste.');
add('1:skip-counting', 'G1-285',
  '»Prikkerne går to op hver gang. Begynd ved 2, og tegn fra lige tal til lige tal.«',
  'Hvisk de ulige tal, og sig de lige højt: 2, 4, 6 og helt til 20. Find den orange prik på arket. Tegn de to første streger sammen, og stop så. »Hvad kan det blive til?« Lad eleverne gætte, før de tegner videre.',
  'Se på talrækken nederst på arket, og streg det tal ud, du er kommet til.');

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
