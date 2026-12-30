'use strict';
/**
 * Danish substitute lessons (vikartimer), dansk, 1. klasse: the texts by worksheet type (da-units-lit-1, 2026-12-28). Every text is true of ALL pages
 * of its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as du; » … « is what is said to the class.
 * Nobody is asked about home, family or feelings. A type whose text another Danish file of the school years owns keeps that text there; here it stands
 * only for the packs of this subject (byPack). Merged by apply-texts.js.
 */
const fs = require('fs'), path = require('path');
const T = {}, add = (point, type, say, first, stuck) => { T[type] = [point, { say, first, stuck }]; };

// --- rim, stavelser og lyde
add('K:rhyme', 'K-352',
  '»Hus og mus rimer. De lyder ens til sidst. I dag er I dommere: Rimer de to ord, eller rimer de ikke?«',
  'Sig fire par højt, før arkene deles ud: »hue – due«, »bil – bog«. Eleverne viser med armene, om det rimer. Tag så det første felt sammen: Sig begge ord, og lyt efter slutningen.',
  'Sig de to ord langsomt lige efter hinanden, og hold på den sidste del. Lyder den ens? Kender eleven ikke et billede, siger du ordet.');
add('K:rhyme', 'K-232',
  '»Hvert billede har en makker, som rimer. Sig ordene højt, og find dem, der hører sammen.«',
  'Sæt ord på alle billederne sammen, for ét forkert navn ødelægger rimet. Find det første par i fællesskab, og træk stregen. Så arbejder eleverne to og to med resten.',
  'Lad eleven sige det første ord og så prøve det med hvert af de andre billeder: »Rimer de to?« Det ord, der klinger ens til sidst, er makkeren.');
add('K:count-syllables', 'K-233',
  '»Alle ord har stavelser. Klap dem: ka-nin. To klap, to stavelser.«',
  'Klap fem ting i lokalet sammen: stol, tav-le, vin-due, gar-din, vi-ske-læ-der. Sig så ordet til det første billede, klap det, og skriv tallet. Det er lydene i munden, der tæller, ikke bogstaverne.',
  'Læg en flad hånd under elevens hage, hvis det er i orden, eller lad eleven gøre det selv. Hagen falder én gang for hver stavelse.');
add('K:count-syllables', 'K-234',
  '»Nu skal billederne i kasse efter stavelser. Klap ordet først. Hvor mange blev det?«',
  'Klap tre ord med én, to og tre stavelser: »is«, »kage«, »fødselsdag«. Tag så det første billede på arket sammen, og træk stregen til tallet.',
  'Lad eleven gå ordet hen over gulvet, et skridt for hver stavelse, og tælle skridtene.');
add('1:rhyming', 'G1-343',
  '»De store billeder leder efter rim. Sig ordene i ordkassen, og find ud af, hvor de hører til.«',
  'Sæt ord på alle billederne højt, de store først. Find ét rim sammen, og skriv ordet på linjen under det store billede. På nogle ark er der billeder, som ikke rimer på noget; så står det i opgaven.',
  'Lad eleven sige det store ord og så ét ord fra ordkassen ad gangen. Skriver eleven ordet, som det lyder, er det fint.');
add('1:rhyming', 'G1-345',
  '»Hvert billede skal have to rimord. De står i ordkassen. Læs dem højt, og lyt.«',
  'Læs ordene i ordkassen i kor. Tag det første billede sammen: Sig ordet, og find de to, der rimer. Streg et ord ud, når det er brugt. På nogle ark er der ord, som ikke skal bruges.',
  'Læs to af ordene i ordkassen op sammen med billedets ord. Hvilket af dem lyder ens til sidst? Eleven behøver ikke at læse alle ordene alene.');
add('1:syllables-split', 'G1-326',
  '»Der er blevet en stavelse væk. Sig ordet, klap det, og hør, hvilken del der mangler.«',
  'Skriv »ka__« på tavlen, og tegn en kanin ved siden af. Klap: ka-nin. Hvad skal der stå? Tag så det første ord på arket på samme måde: Sig hele ordet, læs den del, der står, og skriv resten.',
  'Sig ordet, og sæt en finger på den stavelse, der står der. »Hvad sagde du bagefter?« eller »Hvad sagde du før?« Skriv én lyd ad gangen.');
add('1:syllables-split', 'G1-325',
  '»Læs ordet, klap det, og skriv det med en lille streg mellem stavelserne.«',
  'Skriv »ka-nin« og »vin-due« på tavlen, og lad eleverne klappe, mens de ser på stregen. Tag det første ord på arket sammen: klap, og skriv den ene stavelse, stregen og så den næste.',
  'Lad eleven klappe først og skrive bagefter. Er det svært at vide, hvor stregen skal stå, så lyt efter, hvad der kommer i det andet klap.');
add('1:syllable-vowel', 'G1-329',
  '»Der er en konge i hver stavelse: vokalen. Find den, og sæt en prik på den.«',
  'Skriv vokalerne på tavlen: a, e, i, o, u, y, æ, ø, å. Se på eksemplet øverst på arket. Klap ordet, og find vokalen i hvert klap. Tag det første ord sammen.',
  'Lad eleven synge stavelsen og holde på den lyd, der kan synges længe. Den lyd er vokalen.');
add('1:phoneme-boxes', 'G1-312',
  '»Sig ordet helt langsomt. Hver lyd får sin egen kasse. Hvor mange lyde er der?«',
  'Tag »sol« på tavlen med fire tomme kasser: s, o, l, og én kasse bliver tom. Gør det samme med det første ord på arket. Kasser, der ikke skal bruges, står bare tomme.',
  'Sig ordet sammen, og skub en lille ting frem for hver lyd: et viskelæder, en klods, en blyant. Skriv så lydene i samme rækkefølge.');
add('K:segment-phonemes', 'K-732',
  '»Sig lydene, og slip dem ikke. Træk dem sammen, til de bliver et ord.«',
  'Skriv »s o l« med luft imellem på tavlen. Kør fingeren under, mens alle siger sssooolll. Tag så det første ord på arket sammen, og lad eleverne fortsætte to og to, så den ene siger lydene og den anden ordet.',
  'Begynd med de to første lyde: »so«. Når de hænger sammen, kommer den sidste på. Sig lyden og ikke bogstavets navn.');
add('1:add-change-take-away-a-sound', 'G1-882',
  '»Ét bogstav bliver skiftet ud, og så er det et helt nyt ord. Hvad bliver det til?«',
  'Skriv »hat« på tavlen, visk h ud, og sæt k ind. Læs det nye ord sammen. Tag så den første opgave på arket: Læs ordet, find den lyd, der skal ud, og sig det nye ord, før nogen skriver.',
  'Skriv ordet på et stykke papir, og dæk den lyd, der skal væk, med en finger. Skriv den nye lyd ovenover, og læs igen.');
add('1:blends-start', 'G1-715',
  '»Nogle ord begynder med to konsonanter. Lyt: sss-mmm-ed. Hvilke to er det?«',
  'Sig »sko«, »tre« og »blå« langsomt, og lad eleverne løfte en finger for hver af de to første lyde. Sæt så ord på billederne på arket, og tag det første sammen. Skal klassen lytte efter ord, står de på siden »Til læreren«.',
  'Hører eleven kun den første lyd, så sig ordet uden den: »ko« i stedet for »sko«. »Hvad var der foran?«');
add('1:long-or-short-vowel', 'G1-729',
  '»Kan I strække lyden i midten, eller er den kort? Lyt til huuus og bus.«',
  'Sig »hus – bus« og »næse – nisse«, og lad eleverne strække armene ud, når vokalen er lang. Er der ord, som skal læses op, står de på siden »Til læreren«. Sig dem to gange i dit eget tempo.',
  'Sig ordet på begge måder, først med lang og så med kort vokal. Hvilken måde er rigtig? Ordene kan lyde lidt forskelligt, alt efter hvor man kommer fra.');
add('1:first-double-consonants', 'G1-806',
  '»I dag leder I efter to ens bogstaver ved siden af hinanden, som i kat-ten og ham-mer.«',
  'Skriv »kasse« og »hammer« på tavlen, og sæt streg under ss og mm. Læs dem sammen. Tag så den første opgave på arket i fællesskab, og læs ordet højt.',
  'Læs ordet for eleven, og lad fingeren følge med. Når du når de to ens bogstaver, siger I: »Der er to.«');
add('1:soft-d', 'G1-183',
  '»D har to lyde. Sig dør. Sig mad. Kan I mærke, hvor tungen er?«',
  'Sig »dag«, »due«, »rød« og »gade«, og lad eleverne holde en knyttet hånd op, når d er hårdt, og en åben hånd, når det er blødt. Tag så det første ord på arket sammen. Ord, der skal læses op, står på siden »Til læreren«.',
  'Lad eleven sige ordet langsomt og mærke efter: Rører tungen lige bag tænderne og slipper, er d hårdt. Bliver tungen liggende blødt, er d blødt.');
add('1:vowel-letter-two-sounds', 'G1-184',
  '»Hvad hedder bogstavet? I. Hvad siger det i is? Og hvad siger det i fisk?«',
  'Skriv »is« og »fisk« på tavlen, og sæt streg under i. Sig bogstavets navn og så ordene. I det ene ord siger det sit navn, i det andet noget andet. Tag det første ord på arket sammen.',
  'Lad eleven sige bogstavets navn lige før ordet: »o – sol«, »o – kop«. Er det den samme lyd?');
// --- bogstaver
const BOG = [['G1-710', 's, o, l og i', '»Kender I bogstaverne s, o, l og i? I dag lytter I efter dem, skriver dem og læser ord med dem.«',
  'Skriv de fire bogstaver på tavlen, og sig lydene sammen: sss, ooo, lll, iii. Tag den første opgave i fællesskab. Skal klassen lytte efter ord, står de på siden »Til læreren«; sig dem roligt to gange.',
  'Sig lyden længe, og lad eleven se på din mund. Sig så ordet igen: Kommer lyden først, sidst eller et sted midt i?'],
['G1-711', 'm, r, e og a', '»M, r, e og a: Hvem kan sige lyden til hvert af dem? Dem skal vi bruge nu.«',
  'Peg på bogstaverne i klassens alfabet, og lad eleverne sige lyden. Sæt ord på billederne på arket, og løs den første opgave sammen. De ord, du skal læse op, står på siden »Til læreren«.',
  'Lad eleven sige ordet, mens du holder på den lyd, I leder efter: »mmmus«. Skrivningen må gerne blive skæv; det er lyden, der tæller i dag.'],
['G1-714', 'n, t, å og b', '»Fire bogstaver venter på jer: n, t, å og b. Hør dem, skriv dem, og læs dem i ord.«',
  'Skriv »nål«, »tå« og »bi« på tavlen, og lad eleverne finde de fire bogstaver. Tag den første opgave på arket sammen. Er der ord, som skal læses op, finder du dem på siden »Til læreren«.',
  'T og b er korte lyde og kan ikke trækkes ud. Sig ordet flere gange i træk i stedet, og lad eleven sige det sammen med dig.'],
['G1-716', 'v, u, f og h', '»V og f ligner hinanden i munden. Læg hånden på halsen: Hvilken af dem brummer?«',
  'Prøv v og f sammen, og mærk forskellen. Sig så u og h. Gå i gang med den første opgave i fællesskab, og brug siden »Til læreren«, hvis der er ord, eleverne skal lytte efter.',
  'Lad eleven sige ordet med hånden på halsen. Brummer det, er det v. Bliver der kun pustet, er det f eller h.'],
['G1-719', 'k og d', '»Sig ko. Sig dør. Den første lyd er kort, som et lille smæld. I dag handler det om k og d.«',
  'Lad eleverne nævne ting, der begynder med k eller d, og skriv fire af ordene på tavlen. Tag den første opgave på arket sammen. Ord, der skal læses op, står på siden »Til læreren«.',
  'Sig de to første lyde i ordet sammen: »ko«, »dø«. Lad eleven pege på det bogstav, det begyndte med, i klassens alfabet.'],
['G1-720', 'j og ø', '»Hvad siger man, når man tænker sig om? Øøøh! Og hvad begynder jakke med?«',
  'Skriv j og ø på tavlen, stort og småt, og tegn dem i luften. Sig så lydene. Løs den første opgave sammen, og find ordene til at læse op på siden »Til læreren«.',
  'Forveksler eleven ø og o, så lad den se på din mund: Læberne er runde begge gange, men ø siges længere fremme. Sig »sø« og »so«.'],
['G1-725', 'y og æ', '»Y og æ er to vokaler. Sig by. Sig sæl. Hvilken lyd kunne I holde længst?«',
  'Syng y og æ sammen, og skriv dem på tavlen. Sæt ord på billederne på arket, og tag den første opgave i fællesskab. Skal der læses op, står ordene på siden »Til læreren«.',
  'Y og i lyder næsten ens. Lad eleven sige iii og så lave runde læber uden at flytte tungen: Nu er det y.']];
for (const [t, , say, first, stuck] of BOG) add('1:letter-sound-intro', t, say, first, stuck);
add('K:alphabet-order', 'K-223',
  '»Alfabetet har huller i dag. Sig det for jer selv, og fyld hullerne ud.«',
  'Sig alfabetet sammen, mens en elev peger på bogstaverne i klassen. Se så på arket: Hvilket bogstav står før det første hul, og hvad kommer efter det?',
  'Lad eleven begynde nogle bogstaver før hullet og sige dem højt. Vis æ, ø og å til sidst i alfabetet, hvis de driller.');
add('K:vowels-consonants', 'K-230',
  '»Nogle bogstaver kan synges. Det er vokalerne. Resten er konsonanter.«',
  'Syng vokalerne sammen, og prøv så at synge t. Det går ikke. Tag det første bogstav på arket: Kan det synges? Skriv det på den rigtige side.',
  'Der er kun ni vokaler: a, e, i, o, u, y, æ, ø og å. Skriv dem på tavlen, og lad eleven sammenligne.');
// --- læse ord
add('K:word-picture-match', 'G1-713',
  '»I kan læse rigtige ord nu. Tag én lyd ad gangen, og træk dem sammen.«',
  'Skriv »is« og »sol« på tavlen, og læs dem sammen med fingeren under. Læs så det første ord på arket i kor, før I ser på billederne. Er der ord til at skrive efter dig, står de på siden »Til læreren«.',
  'Dæk de sidste bogstaver til, og lad eleven begynde med to lyde. Tag så resten med. Gætter eleven ud fra billedet, så peg på det første bogstav.');
const HYP = [['G1-717', '»Der er ord, som står på næsten hver side i en bog: det, på, ikke, har, med og til. I dag øver I dem.«',
  'Skriv de seks ord på tavlen, og læs dem i kor to gange. Brug hvert af dem i en lille sætning. Tag så den første opgave på arket sammen. Skal du sige ord, står de på siden »Til læreren«.',
  'Læs ordet for eleven, og lad det blive sagt i en sætning: »Den er på bordet.« Det er ikke meningen, at ordet skal lydes ud.'],
['G1-721', '»De, den, her, hvad, hvor og siger: Kan I genkende dem med det samme?«',
  'Skriv ordene på tavlen. Peg på et af dem, og lad eleverne læse det uden at lyde det. Peg i en ny rækkefølge. Løs så den første opgave sammen; det, du skal læse op, finder du på siden »Til læreren«.',
  'Hvad og hvor begynder ens. Lad eleven se på det sidste bogstav: d eller r? H høres slet ikke.'],
['G1-728', '»Også, mig, dig, sig, hvem, af og at. De små ord er drilske, for man siger dem ikke, som de staves.«',
  'Skriv »mig« på tavlen. Hvordan siger I det? Find de ord på arket, der ligner det. Læs alle ordene i kor, og tag den første opgave sammen. Ord til at læse op står på siden »Til læreren«.',
  'Lad eleven sige ordet, som det staves, og bagefter, som vi siger det. Så husker øret og øjet det sammen.']];
for (const [t, say, first, stuck] of HYP) add('1:tricky-words-said-was-of-could', t, say, first, stuck);
add('1:word-families-syllable-reading', 'G1-330',
  '»Først læser vi hele tæppet af ord. Bagefter finder I det ord, der hører til hvert billede.«',
  'Læs ordene på tæppet i kor, række for række. Lad så eleverne læse dem for hinanden to og to. Sig ordet til det første billede, og sammenlign med ordene under det.',
  'Lad eleven sige billedets ord langsomt og se på det første bogstav i hvert af ordene under det. Det sidste bogstav afgør resten.');
add('1:word-families-syllable-reading', 'G1-306',
  '»Ordene til billederne står allerede på tæppet. Læs, find, og skriv dem af.«',
  'Læs tæppet højt sammen, først forfra og så bagfra. Find ordet til det første billede i fællesskab, og vis, hvordan man skriver det af: se hele ordet, sig det, og skriv det.',
  'Peg på den række, ordet står i, og lad eleven læse de ord, der er der. Skriv ét bogstav ad gangen, og sig lyden imens.');
add('1:word-families-syllable-reading', 'G1-332',
  '»Et læsetæppe i farver: Læs ordene, find dem, der har et billede, og giv dem billedets farve.«',
  'Læs tæppet i kor. Se så på det første billede: Hvad er det, og hvilken farve har det? Find ordet på tæppet, og farv det. Tag farverne frem, før eleverne arbejder videre.',
  'Lad eleven sige ordet og finde de ord på tæppet, der begynder med den lyd. Læs dem ét for ét.');
add('1:word-families-syllable-reading', 'G1-331',
  '»Lange ord bliver lette, når man tager dem i bidder. Læs den første bid, så den anden, og sæt dem sammen.«',
  'Skriv »so« og »fa« på tavlen, og læs dem hver for sig og så sammen: »sofa«. Gør det samme med det første kort på arket, og skriv hele ordet uden mellemrum.',
  'Dæk den anden stavelse til. Når den første er læst, flytter eleven fingeren. Sig så begge dele hurtigt efter hinanden, til de bliver et ord, I kender.');
add('1:word-families-syllable-reading', 'G1-334',
  '»De små streger viser, hvor stavelserne deler sig. Læs ordet bid for bid, og find så billedet.«',
  'Sæt ord på billederne i banken øverst. Læs så det første ord stavelse for stavelse i kor. Hvilket billede er det? Skriv dets nummer. Der kan være billeder, som ikke skal bruges.',
  'Lad eleven klappe, mens den læser. Er ordet læst, men ukendt, så sig det i en kort sætning.');
add('1:two-syllable-words-soft-e', 'G1-170',
  '»Sig pi-ge og ko-ne. Hør, hvor lille e er til sidst. Det kan næsten ikke høres, men det skal skrives.«',
  'Klap »rose« og »hane« sammen, og skriv dem på tavlen med en bue under hver stavelse. Tag den første opgave på arket sammen. Skal eleverne lytte efter ord, står de på siden »Til læreren«.',
  'Læs den første stavelse sammen, og hold på vokalen. Så kommer resten næsten af sig selv.');
// --- læse sætninger og tekster
add('1:read-and-follow', 'G1-338',
  '»Læs hele sætningen, og gør så præcis, hvad der står. Er det én eller alle?«',
  'Læs den første sætning i kor. Hvad skal der ring om? Find det i rækken, sæt ring, og sæt kryds i den lille kasse, når det er gjort. Se efter, om sætningen nævner én ting eller flere.',
  'Lad eleven læse sætningen, dække den til og sige, hvad der skulle gøres. Er et ord for langt, så del det i stavelser sammen.');
add('1:read-and-follow', 'G1-341',
  '»Passer det, eller passer det ikke? Læs sætningen, og se så efter på billederne.«',
  'Sig to sætninger om lokalet, en rigtig og en forkert, og lad eleverne svare. Læs den første sætning på arket sammen, og find svaret på billederne, før nogen sætter ring.',
  'Del det i to: Hvad siger sætningen? Hvad viser billedet? Ordene »flere end« og »færre end« kan du forklare med blyanter.');
add('1:question-words', 'G1-353',
  '»Hvem er en person. Hvad er en ting. Hvor er et sted. Hvilket ord spørger efter det, der er markeret?«',
  'Skriv »Bo leger i haven.« på tavlen. Sæt streg under »i haven«. Hvordan spørger man om det? »Hvor leger Bo?« Tag så den første sætning på arket på samme måde.',
  'Lad eleven stille spørgsmålet højt med hvert af hv-ordene. Hvilket spørgsmål får det fremhævede som svar?');
add('1:story-key-details', 'G1-739',
  '»Svaret står i historien. Man skal ikke gætte, man skal finde stedet.«',
  'Læs de svære ord øverst sammen. Læs så historien højt én gang, mens eleverne følger med, og lad dem læse den igen to og to. Tag det første spørgsmål, og sæt fingeren på det sted, hvor svaret står.',
  'Læs spørgsmålet højt, og find den sætning, der handler om det. Lad eleven læse netop den sætning igen.');
add('K:read-decodable-text', 'G1-722',
  '»I dag læser I den samme lille tekst tre gange. Hør, hvor meget lettere det går den tredje gang.«',
  'Læs ordene øverst sammen, og læs så hele teksten højt for klassen. Eleverne læser den bagefter to og to, skiftevis en sætning hver. Først så ser I på spørgsmålene.',
  'Læs en sætning, og lad eleven læse den samme lige efter. Så er den tredje gennemlæsning sjov og ikke tung.');
add('1:repeated-reading', 'G1-786',
  '»Hvordan lyder det, når nogen råber? Når nogen er glad? Det kan man høre, når man læser godt.«',
  'Læs teksten højt med stemme, så personerne lyder forskelligt. Læs den så i kor. Tredje gang læser eleverne to og to. Udråbstegn og spørgsmålstegn viser, hvad stemmen skal.',
  'Tag kun replikkerne, og lad eleven sige dem efter dig med den samme stemme. Opgaven nedenunder kan løses sammen.');
add('1:info-text-key-details', 'G1-745',
  '»Det her er en fagtekst. Alt, hvad der står, er sandt. Hvad kan vi lære om dyret?«',
  'Spørg først: »Hvad ved I i forvejen?« Læs ordene øverst, og læs så teksten højt. Eleverne læser den bagefter to og to. Find svaret på det første spørgsmål i teksten sammen.',
  'Læs spørgsmålet, og peg på den linje, svaret står i. Lad eleven læse den linje alene.');
add('1:text-features', 'G1-746',
  '»En side i en fagbog har en overskrift, et billede og en lille tekst til billedet. Hvad skal de hver især?«',
  'Tag en fagbog fra klassen, og find de tre ting på en side. Se så på arket: Hvor står overskriften, og hvor skal billedteksten være? Tag den første opgave sammen.',
  'Læs teksten sammen, og spørg: »Hvad handler det hele om?« Svaret er overskriften. »Hvad kan man se her?« Det er billedteksten.');
add('1:writing-tells-something', 'G1-970',
  '»Skilte taler til os uden stemme. Hvad siger de?«',
  'Find et skilt eller en seddel i klassen, og læs den. Hvem har skrevet den, og hvem skal læse den? Læs så det første skilt på arket sammen, og find ud af, hvad det betyder.',
  'Spørg: »Hvor ville du se det skilt?« Når eleven kan se stedet for sig, er betydningen lettere at finde.');
add('1:riddles', 'G1-003',
  '»En gåde siger ikke, hvad det er. Den giver spor. Hvor mange spor skal I bruge?«',
  'Sig en gåde om noget i lokalet: »Den har fire ben og kan ikke gå.« Eleverne gætter. Tag så den første gåde på arket sammen. Er der gåder, som skal læses op, står de på siden »Til læreren«.',
  'Tag ét spor ad gangen. Hvilke svar passer på det første? Hvilke af dem passer også på det næste?');
add('K:category-sort', 'K-235',
  '»Alle tingene hører til i en gruppe. Hvad har de til fælles?«',
  'Læs navnene på grupperne op, og lad eleverne nævne en ting til hver. Sæt ord på billederne på arket, og træk den første streg sammen.',
  'Lad eleven sige: »Det er en slags …« Det sidste ord er gruppen.');
add('K:story-sequencing', 'K-379',
  '»Billederne er blandet. Hvad skete først? Sæt historien i rækkefølge med tal.«',
  'Se på den første historie sammen. Lad to elever fortælle, hvad der har ændret sig fra billede til billede. Find begyndelsen, og skriv 1. Så kommer resten.',
  'Peg på to billeder: »Hvilket af dem kom først? Hvordan kan du se det?« Fortæl hele historien højt til sidst.');
add('1:story-sequencing', 'G1-401',
  '»Vi kender begyndelsen og slutningen. Midten er væk. Hvad kan der være sket?«',
  'Fortæl den første begyndelse og slutning sammen. Saml tre forslag til midten. Så tegner eleverne hver sin midte i den tomme ramme. Alle forslag, der får historien til at hænge sammen, er rigtige.',
  'Spørg: »Hvad er anderledes på det sidste billede?« Noget må have fået det til at ske. Det er det, der skal tegnes.');
add('1:story-sequencing', 'G1-402',
  '»Sætningerne er kommet i uorden, og billederne venter. Læs, sæt tal, og find billedet.«',
  'Læs sætningerne til den første historie i kor. Hvad må komme først? Skriv 1. Når rækkefølgen er fundet, trækker eleverne en streg fra hver sætning til dens billede.',
  'Begynd med billederne: Læg dem i rækkefølge med fingeren. Find så den sætning, der fortæller om det første.');
add('K:retell-beginning-middle-end', 'K-941',
  '»Jeg fortæller et eventyr. Bagefter skal I huske, hvad der skete først, og hvad der skete til sidst.«',
  'Læs eller fortæl eventyret roligt; det står på siden »Til den voksne«. Fortæl det igen sammen, hvor eleverne siger, hvad der kommer nu. Så skriver de tallene ved billederne.',
  'Find det første og det sidste billede først. Så er der kun midten tilbage.');
add('K:problem-and-solution', 'K-942',
  '»I hver historie er der noget, der driller. Hvad kan man gøre ved det?«',
  'Læs den første historie fra siden »Til den voksne«. Spørg: »Hvad er problemet?« Lad eleverne komme med løsninger, før de ser på svarene på arket.',
  'Tag ét svar ad gangen: »Ville det hjælpe?« Lad eleven sige hvorfor.');
add('K:new-word-in-a-story', 'K-926',
  '»Hvem elsker nye ord? Vi smager på et ord, finder ud af, hvad det betyder, og bruger det.«',
  'Læs den første række fra siden »Til den voksne«. Lad alle sige det nye ord højt, hviskende og langsomt. Vis med hænderne, hvad det betyder, og find så svaret på arket.',
  'Sig ordet i en sætning mere om noget i lokalet. Passer det dér, passer det nok også på arket.');
add('K:describe-and-say-more', 'K-928',
  '»Hør alle sporene, før I gætter. Det sidste spor kan ændre det hele.«',
  'Sæt ord på billederne i den første række. Læs så gåden fra siden »Til den voksne«, ét spor ad gangen, med en lille pause. Eleverne sætter først ring, når de har hørt det hele.',
  'Læs sporet igen, og lad eleven dække de billeder, der ikke kan være det.');
add('K:fairy-tale-fable-rhyme', 'K-939',
  '»Er det et eventyr med trylleri, eller er det en remse med rytme og rim? Lyt, og bestem.«',
  'Læs den første tekst fra siden »Til den voksne«, og spørg, hvad eleverne lagde mærke til. På nogle ark er der også fabler: Dér taler dyrene, og man lærer noget til sidst.',
  'Læs teksten igen. Rimer den, og kan man klappe til den? Så er det en remse. Sker der noget, der ikke kan ske i virkeligheden? Så er det et eventyr.');
add('K:predict-and-find-clues', 'K-940',
  '»Nu er I detektiver. Hvad sker der bagefter? Og hvad fik jer til at tro det?«',
  'Læs det første fra siden »Til den voksne«. Lad eleverne gætte frit, før de ser på mulighederne. Den, der gætter, siger også, hvilket spor der hjalp.',
  'Læs begyndelsen igen, og stop ved det ord, der er et spor. »Hvad plejer der at ske så?«');
// --- skrive
add('K:cvc-build', 'K-231',
  '»Bogstaverne er væltet rundt. Kan I sætte dem, så de bliver til ordet på billedet?«',
  'Skriv »l o s« på tavlen, og tegn en sol. Hvilken lyd kommer først? Skriv ordet rigtigt sammen. Tag så det første ord på arket.',
  'Lad eleven sige ordet og finde den første lyd blandt bogstaverne. Streg bogstavet ud, når det er brugt.');
add('K:cvc-build', 'K-224',
  '»Der mangler ét bogstav i hvert ord. Sig ordet langsomt, og hør, hvad der er blevet væk.«',
  'Skriv »s_l« på tavlen, og tegn en sol ved siden af. Sig ordet, og kør fingeren under. Hvad hører I, når fingeren er ved hullet? Tag så det første ord på arket.',
  'Er hullet i midten, så syng ordet, til vokalen er let at høre.');
add('K:word-sentence-tracing', 'K-311',
  '»I dag er I kopimaskiner. Se på ordet, sig det, og skriv det af, så det ligner.«',
  'Vis det med ét ord på tavlen: se på hele ordet, sig det højt, skriv det, og tjek bogstav for bogstav. Eleverne skriver hvert ord to gange. Den pæneste får en lille prik.',
  'Lad eleven skrive to bogstaver ad gangen og sige dem imens. Ét ord, der er skrevet med omhu, er bedre end fire hurtige.');
add('K:word-sentence-tracing', 'K-290',
  '»Første gang hjælper stregerne jer. Så skriver I selv to gange.«',
  'Læs det første ord sammen. Skriv det oven på de stiplede bogstaver, og sig lydene imens. Så skriver eleverne det to gange på linjen. Se på klassens alfabet, hvis nogen er i tvivl om en retning.',
  'Lad eleven følge bogstaverne med fingeren først. Skrivningen skal stå på linjen, men den behøver ikke at være perfekt.');
add('1:spell-picture-words', 'G1-301',
  '»Hvert bogstav har sin egen kasse. Tæl kasserne, så ved I, hvor langt ordet er.«',
  'Læs ordene i ordkassen i kor. Se på det første billede: Hvilket ord er det, og passer det med antallet af kasser? Skriv ét bogstav i hver kasse, og streg ordet ud i ordkassen.',
  'Tæl bogstaverne i to af ordene i ordkassen. Så er det let at se, hvilket der ikke passer.');
add('1:spell-picture-words', 'G1-258',
  '»Det første bogstav står der allerede. Resten finder I i ordkassen.«',
  'Læs ordene i ordkassen sammen. Sig så ordet til det første billede: Begynder det med det bogstav, der står på linjen? Find det i ordkassen, og skriv resten.',
  'Lad eleven lægge en finger på ordet i ordkassen og flytte den bogstav for bogstav, mens der bliver skrevet.');
add('1:spell-picture-words', 'G1-304',
  '»Her er der hjælp hele vejen: et billede, en ordkasse, kasser og det første bogstav. Brug det, I har brug for.«',
  'Læs ordkassen i kor. Tag det første billede sammen, og skriv ét bogstav i hver kasse. Den, der gerne vil prøve uden hjælp, folder ordkassen væk og tjekker bagefter.',
  'Sig ordet lyd for lyd sammen. Er en lyd svær at høre, så slå op i ordkassen.');
add('K:capital-letter', 'G1-718',
  '»En sætning begynder stort og slutter med en prik. Kan I finde begge dele?«',
  'Skriv »bo har en hue« på tavlen uden stort bogstav og punktum. Hvad mangler der? Ret det sammen, og tag så den første opgave på arket.',
  'Peg på begyndelsen: »Er det stort?« Peg på slutningen: »Er der en prik?« Det er de eneste to spørgsmål.');
add('1:unscramble-sentence', 'G1-282',
  '»Ordene er blandet, men der er hjælp: Det første ord har stort bogstav, og det sidste har et punktum.«',
  'Skriv »sover. Katten« på tavlen. Hvilket ord kommer først, og hvordan kan man se det? Tag den første sætning på arket sammen: Find begyndelsen, find slutningen, og prøv resten højt.',
  'Lad eleven sige ordene i to forskellige rækkefølger. Den, der lyder som rigtigt dansk, er den rigtige.');
add('1:unscramble-sentence', 'G1-249',
  '»Sæt ordene, så de bliver til en sætning. Husk stort bogstav og tegnet til sidst.«',
  'Skriv fire ord i uorden på tavlen: »en jeg har hue«. Lad fire elever være hver sit ord og stille sig rigtigt. Skriv sætningen. Er det et spørgsmål, slutter den med spørgsmålstegn.',
  'Spørg: »Hvem gør noget? Hvad gør de?« De to ord er næsten altid de første.');
add('1:cloze', 'G1-366',
  '»Læs sætningen, og se på billedet. Hvilket ord mangler? Der er en kasse til hvert bogstav.«',
  'Læs den første sætning i kor, og sig »hm« dér, hvor ordet mangler. Hvad er det? Sig det lyd for lyd, og skriv ét bogstav i hver kasse. Læs så hele sætningen igen.',
  'Læs sætningen højt for eleven. Når ordet er sagt, tæller I kasserne sammen, før det bliver skrevet.');
add('K:spaces-between-words', 'G1-730',
  '»Prøv at læse en sætning uden mellemrum. Det er næsten umuligt! Ordene skal have luft.«',
  'Skriv »Boharenbil.« på tavlen. Læs den langsomt, og sæt en streg, hver gang der kommer et nyt ord. Tag så den første opgave på arket på samme måde.',
  'Lad eleven sige sætningen og løfte en finger for hvert ord. Når der skrives, lægger den en finger mellem ordene.');
add('1:list-and-note', 'G1-741',
  '»En liste hjælper os med at huske, og en seddel siger noget til en, der ikke er her. Hvornår er det godt at have dem?«',
  'Lav en liste med tre ting på tavlen: »papir, saks, lim«, én ting på hver linje. Kig så på arket, og læs det, der står, sammen. Hvad skal der skrives?',
  'Lad eleven sige det højt først. Skriv så ét ord ad gangen; en liste behøver ikke hele sætninger.');
add('1:revise-and-edit-checklist', 'G1-742',
  '»Selv forfattere læser det, de har skrevet, igen og gør det bedre. Det øver I nu.«',
  'Læs eller skriv det første sammen, og læs det højt. Er der stort bogstav, mellemrum og punktum? Find så på en sætning mere: »Hvad ville du gerne vide?«',
  'Skriver eleven slet ikke, så lad den sige sætningen, og skriv det første ord sammen. Se kun efter én ting ad gangen, når der skal rettes.');
add('1:write-a-sentence', 'G1-708',
  '»Hvem er det, og hvad sker der? Sig det i en sætning, før I skriver den.«',
  'Se på det første billede, og saml tre sætninger mundtligt. Skriv den ene på tavlen med stort bogstav, mellemrum og punktum. Læs opgaven på arket sammen, og lad eleverne gå i gang.',
  'Lad eleven sige sætningen og tælle ordene på fingrene. Et ord, der er stavet, som det lyder, kan læses og er fint.');
// --- ordene
add('1:opposites', 'G1-307',
  '»Stor og lille, tør og våd. Hvilket ord betyder det modsatte?«',
  'Sig fem ord, og lad eleverne sige det modsatte i kor. Læs så ordene i ordkassen, hvis der er en på arket, og find makkeren til det første ord.',
  'Sæt ordet ind i en sætning: »Gulvet er ikke …, det er …« Så dukker det modsatte tit op af sig selv.');
add('K:singular-plural', 'K-302',
  '»En kat, to katte. Ordet får en hale på, når der er flere. Lyt, og se efter.«',
  'Sig »en stol – to …« og »en bog – to …«, og lad eleverne sige resten. Se på arket: Hvor er der én, og hvor er der flere? Skriv oven i det første ord sammen.',
  'Lad eleven tælle tingene på billedet og sige tallet sammen med ordet.');
add('1:words-by-category', 'G2-651',
  '»Æble, pære og banan. Hvad kan vi kalde dem alle sammen med ét ord? Det hedder et fællesord.«',
  'Sig tre ting fra lokalet, og lad eleverne finde fællesordet: »stol, bord, reol – det er møbler«. Læs ordene øverst på arket sammen, og tag så den første række.',
  'Lad eleven sige: »En … er en slags …« Passer det på alle ordene i rækken, er fællesordet fundet. Den, der ikke passer, er gøgeungen.');
add('K:articles', 'K-306',
  '»Hedder det en hus eller et hus? Øret ved det. Sig begge dele højt.«',
  'Tag fem ting i lokalet: en stol, et bord. Sig dem med det forkerte ord først, så alle kan høre, at det lyder skørt. Tag så det første billede på arket.',
  'Der er ingen regel, man kan regne ud. Sig ordet med en og med et, og lad eleven gentage det rigtige. Lærer eleven dansk som et nyt sprog, siger I alle ordene sammen.');
// --- streger for hånden
add('K:pre-writing-strokes', 'K-418',
  '»Billedet er kun halvt færdigt. Følg stregerne roligt, og se, hvad der kommer frem.«',
  'Følg den første streg med fingeren i luften sammen. Hvor begynder den, og hvor ender den? Sid godt, og hold løst på blyanten. Bagefter må billedet farvelægges.',
  'Lad eleven tage én streg ad gangen og holde en pause imellem. Det gør ikke noget, at stregen ryster.');
add('K:pre-writing-strokes', 'K-422',
  '»Tre slags streger: ned, hen og på skrå. Pilen viser, hvilken vej blyanten kører.«',
  'Tegn de tre streger i luften med hele armen. Se så på pilen over den første kolonne, og tag den sammen. Følg hele kolonnen, før I går til den næste.',
  'Sig retningen højt, mens stregen bliver tegnet: »neeed«. Lad papiret ligge stille med den anden hånd.');
add('K:pre-writing-strokes', 'K-421',
  '»Rundt, rundt, rundt. Den samme bevægelse skal vi bruge, når vi skriver o og a.«',
  'Tegn store cirkler i luften, den vej o bliver skrevet: øverst, til venstre og rundt. Find prikken på arket, og begynd dér.',
  'Er cirklen svær at lukke, så tegn langsommere, og se hen mod prikken, hvor den begyndte.');
add('K:pre-writing-strokes', 'K-424',
  '»Blyanten skal ud at danse i løkker og spiraler. Den må gerne køre langsomt.«',
  'Tegn én løkke og én spiral på tavlen, og lad eleverne tegne med i luften. Følg så den første linje på arket med fingeren, før blyanten kommer på.',
  'Lad eleven holde løsere og hvile hele underarmen på bordet.');
// --- til samlingen og til at slutte
add('1:find-the-differences', 'G1-412',
  '»To billeder ligner hinanden, men ikke helt. Hvor mange fejl skal I finde? Læs det i opgaven.«',
  'Læs opgaven sammen, og find den første fejl i fællesskab. Vis, hvordan man leder: øverst til venstre og så hen mod højre.',
  'Dæk halvdelen af begge billeder til. Så er der mindre at se på ad gangen.');
add('1:find-the-differences', 'G1-413',
  '»Denne gang siger arket ikke, hvor mange fejl der er. I må selv lede, til I er sikre.«',
  'Find én fejl sammen, og husk, at noget også kan være væk. Eleverne leder to og to og skriver til sidst, hvor mange de fandt.',
  'Tag én ting på billedet ad gangen: »Er den også her? Ser den ens ud?«');
add('1:find-the-differences', 'G1-414',
  '»Find det, der er ændret, og find så ordene til det.«',
  'Se på billedet, og find den første forskel sammen. Hvad hedder tingen? Læs ordene, og sæt kryds ved det rigtige.',
  'Læs ordlisten op, og lad eleven pege på hver ting på billedet.');
add('1:find-the-differences', 'G1-415',
  '»Det ene billede er vendt om som i et spejl. Noget er alligevel forkert. Hvad?«',
  'Vis med en bog, hvordan noget ser ud i et spejl: Det, der var til højre, er nu til venstre. Find den første fejl sammen.',
  'Fold arket langs linjen, og hold det op mod lyset. Så ligger de to billeder oven på hinanden.');
const DRAW = [['1:grid-copy', 'G1-416', '»Felt for felt kan man tegne næsten hvad som helst. Se kun på ét felt ad gangen.«',
  'Peg på det øverste felt til venstre, og tegn det, der er i det, på den samme plads i det tomme gitter. Gå videre til feltet ved siden af.', 'Dæk de andre felter til med to stykker papir, så eleven kun ser det ene.'],
['1:how-to-draw', 'G1-417', '»Der mangler noget på billedet. Lær at tegne det, og sæt det så ind.«',
  'Tag det første trin sammen med lette streger. Når eleverne har øvet sig, vælger de en tom plads på billedet og tegner dér.', 'Lad eleven tegne trinnene på et løst stykke papir først.'],
['1:how-to-draw', 'G1-418', '»Trinnene er kommet i uorden. Hvad skal man tegne først?«',
  'Find det trin, der har færrest streger. Det er begyndelsen. Skriv 1 dér. Når alle tallene er på plads, tegner eleverne.', 'Sammenlign to trin: Hvilket af dem har én streg mere? Det kommer bagefter.'],
['1:how-to-draw', 'G1-419', '»Et trin ad gangen. Se, hvad der er nyt, og tegn kun det.«',
  'Se på det første trin, og tegn det i boksen under det. Hvad er kommet til i det næste? Til sidst tegner eleverne hele billedet større.', 'Peg på den nye streg i hvert trin. Resten står der allerede.'],
['K:how-to-draw', 'K-401', '»Mange ting er lavet af cirkler og firkanter. Se, hvordan de bliver til et billede.«',
  'Tegn oven på de stiplede former først. Se så på det næste trin: Hvilke streger er nye?', 'Lad eleven sige, hvilken form der kommer nu: rund, lang eller spids.'],
['K:how-to-draw', 'K-402', '»Første gang hjælper det grå omrids. Anden gang tegner I selv.«',
  'Tegn oven på omridset sammen, og følg trinnene indeni. Så tegner eleverne billedet i den tomme boks.', 'Lad eleven bruge fingeren på omridset, før blyanten kommer på.'],
['K:how-to-draw', 'K-403', '»Omridset er her, men alt indeni mangler. Hvad skal der til?«',
  'Se på det hele billede, og nævn tre ting, der mangler i det andet. Tegn dem, og tegn så et helt billede nedenunder.', 'Tag én del ad gangen, og peg på den på det færdige billede.'],
['K:how-to-draw', 'K-404', '»Først tegner I det, og så skriver I, hvad det er.«',
  'Følg trinnene et ad gangen. Når billedet er færdigt, siger alle ordet langsomt sammen, og eleverne skriver det.', 'Er ordet svært at skrive, så sig det lyd for lyd sammen.']];
for (const d of DRAW) add(...d);
add('K:spot-the-difference', 'K-397', '»Der er lavet fejl i det nederste billede. De er store. Kan I finde dem?«',
  'Fortæl, hvad I ser på det øverste billede. Se så på det nederste, og find den første fejl sammen. Sæt kryds i en boks for hver.', 'Dæk den nederste halvdel af begge billeder til, og sammenlign resten.');
add('K:spot-the-difference', 'K-399', '»Noget er blevet væk! Se på det øverste billede, og find de tomme steder i det nederste.«',
  'Nævn fem ting på det øverste billede sammen. Er de der alle sammen nedenunder? Sæt ring om det første tomme sted.', 'Lad eleven pege på en ting øverst og så flytte fingeren lige ned til det samme sted.');
add('K:grid-copy', 'K-286', '»Lav en kopi af billedet. Tæl felterne, og farv de samme.«',
  'Begynd i øverste række. Hvor mange felter er tomme, før det første farvede kommer? Farv det samme sted i det andet net.', 'Læg en lineal eller en strimmel papir under den række, eleven arbejder med.');
add('K:dot-to-dot-sequence', 'K-285', '»Der gemmer sig et billede bag prikkerne. Tallene viser, hvilken vej blyanten skal.«',
  'Find den orange prik. Sig tallene højt sammen, og træk de første tre streger i fællesskab. Så arbejder eleverne videre i deres eget tempo.', 'Lad eleven sige tallet, finde det med fingeren og først så tegne stregen.');
add('K:shadow-closure', 'K-057', '»En skygge har ingen farver og intet ansigt. Man kan kun se kanten. Hvem hører den til?«',
  'Hold hånden op foran lyset eller tavlen, og se på skyggen. Tag så det første billede på arket: Hvad er særligt ved kanten? Find skyggen, og træk stregen.', 'Kør fingeren rundt langs kanten af billedet, og find den samme bule eller spids på skyggen.');
add('K:same-different-visual', 'K-044', '»De ligner hinanden, men én har en anden størrelse. Hvilken?«',
  'Hold to blyanter op, en lang og en kort. Se så på den første række, og find den, der skiller sig ud.', 'Sammenlign to ad gangen med fingrene: Er de lige store?');
add('K:same-different-visual', 'K-039', '»I hver række er der ét billede, der ikke er som de andre. Hvad er anderledes?«',
  'Tag den første række sammen. Den, der har fundet det, siger, hvad forskellen er, og ikke kun hvilket billede.', 'Lad eleven pege på det første billede og så spørge ved hvert af de andre: »Er du ens?«');
add('K:shadow-closure', 'K-069', '»Vi ser kun en lille del. Hvad er det en del af?«',
  'Dæk en ting i lokalet, så kun hjørnet kan ses, og lad eleverne gætte. Se så på den første del på arket: farve, form, kant.', 'Lad eleven sige, hvad den ser: »Den er rund og har striber.« Find så det hele billede, der har det samme.');
add('1:mazes', 'G1-420', '»Se på hele labyrinten, før I tegner. Hvor ender vejene blindt?«',
  'Følg vejen med fingeren først. Når den når frem, kommer blyanten på.', 'Begynd ved målet, og find vejen tilbage.');
add('1:mazes', 'G1-421', '»Op og ned gennem gangene. Find vejen helt hen til målet.«',
  'Find start og mål sammen. Følg gangene med fingeren, før der bliver tegnet.', 'Sæt en lille prik, hver gang vejen deler sig. Så er det let at gå tilbage dertil.');
add('1:mazes', 'G1-422', '»Der er mange veje, men én er kortest. Hvordan finder man ud af det?«',
  'Læs opgaven sammen. Prøv to veje med fingeren, og tæl stykkerne. Tegn først, når den korteste er fundet.', 'Lad eleven tegne et lille mærke for hvert stykke og tælle bagefter.');
add('1:mazes', 'G1-424', '»Alt skal samles op på vejen, og ingen vej må bruges to gange.«',
  'Find de ting, der skal samles. Følg en vej med fingeren, og se, om alle kom med. Sæt et kryds for hver.', 'Mangler der én, så gå tilbage til det sidste sted, hvor vejen delte sig.');
add('1:mazes', 'G1-425', '»Nogle veje er farlige. Læs, hvad I skal holde jer fra.«',
  'Læs opgaven sammen, og find de steder, der ikke må røres. Følg så en sikker vej med fingeren.', 'Lad eleven sætte et kryds over de veje, der er spærret. Så er der færre tilbage.');
add('K:mazes', 'K-413', '»Find vejen, og farv den. Bagefter må I farve resten af billedet.«',
  'Følg vejen med fingeren sammen. Farv den hele vejen, før nogen begynder på billedet.', 'Dæk en del af labyrinten til, og tag den bid for bid.');
add('K:mazes', 'K-405', '»Hvem skal hvorhen? Læs det, og tegn vejen.«',
  'Læs overskriften i kor. Find begyndelsen og målet, og følg vejen med fingeren.', 'Kommer eleven til en blind vej, så gå tilbage til det sidste kryds, og prøv den anden side.');
add('K:mazes', 'K-406', '»Hold jer på vejen, og rør ikke kanterne.«',
  'Kør langsomt med fingeren på den brede vej. Blyanten følger bagefter i samme tempo.', 'Stop ved hvert sving, flyt hånden, og kør videre.');
add('K:mazes', 'K-409', '»Alfabetet viser vej. Hvilket bogstav kommer nu?«',
  'Sig alfabetet sammen, og find A. Hver gang vejen deler sig, vælger eleverne det bogstav, der kommer bagefter.', 'Lad eleven se på klassens alfabet og sige bogstaverne højt.');
add('K:mazes', 'K-410', '»De små bogstaver viser vej fra a til å.«',
  'Find a sammen, og sig, hvad der kommer bagefter. Gå til den næste sten, og fortsæt på samme måde.', 'Sig de sidste tre bogstaver, I har været ved. Så kommer det næste af sig selv.');

const { T: WEEKS, SPARE, LESSONS } = require('../lists/sub-pool.da-lit-1.js');
const packs = (type) => WEEKS.filter(([, a, b], i) => [a, b, ...SPARE[i]].includes(type)).map(([w]) => 'dadan1-skoleuge-' + w).concat(Object.entries(LESSONS).filter(([, v]) => v.some((x) => x[3] === type)).map(([k]) => 'dadan1-' + k));
/** the other Danish text files of the school years: a type one of them owns stays there, and here only the packs of this subject get this text. The files of 0. klasse give way to every
 *  file that names a type, so that a sheet of 1. klasse never speaks of »barnet«. */
const KLASSE0 = /^da-(lit|math|world)k-weeks/, MINE = path.basename(__filename);
const school = fs.readdirSync(__dirname).filter((f) => /^da-.*-weeks\.js$/.test(f) && f !== MINE && !KLASSE0.test(f)).map((f) => fs.readFileSync(path.join(__dirname, f), 'utf8'));
const points = {};
for (const [type, [point, text]] of Object.entries(T)) { const P = (points[point] = points[point] || {}), mine = packs(type), owned = school.some((s) => s.includes("'" + type + "'"));
  if (!mine.length) continue;
  if (!owned) (P.byType = P.byType || {})[type] = text; else for (const p of mine) (P.byPack = P.byPack || {})[p] = text; }
for (const p of Object.keys(points)) if (!Object.keys(points[p]).length) delete points[p];
module.exports = { loc: 'da', points };
