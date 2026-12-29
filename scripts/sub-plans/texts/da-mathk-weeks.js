'use strict';
/**
 * Danish substitute lessons (vikartimer), matematik, børnehaveklassen: the texts by worksheet type (da-units-math-k1, 2026-12-29). Every text is true of
 * ALL pages of its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as du; » … « is what is said to
 * the children. The children are six: the adult reads, they point, ring, colour and tell. Nobody is asked about home, family or feelings. A type
 * whose text another Danish file owns keeps that text there; here it stands only for the packs of this subject (byPack). Merged by apply-texts.js.
 */
const fs = require('fs'), path = require('path');
const T = {}, add = (point, type, say, first, stuck) => { T[type] = [point, { say, first, stuck }]; };

// --- sted, størrelse, sortering
add('K:position-words', 'K-066',
  '»Se på de tre hylder: øverst, midterst og nederst. Lyt efter, hvilken hylde det handler om, og sæt ring om det, der står dér.«',
  'Læg tre ting over hinanden på en reol eller på bordet: én øverst, én midterst og én nederst. Børnene rækker hænderne op i luften, holder dem ved maven eller rører gulvet, når du siger ordene. Sig dem hulter til bulter.',
  'Læg en finger på arket, og kør den op, i midten og ned, mens barnet siger ordene. Så finder I rækken sammen.');
add('K:position-words', 'K-067',
  '»Noget er inden i den store figur, og noget er uden for. Lyt efter, hvad vi skal finde, og sæt ring om det.«',
  'Læg en snor eller en hulahopring på gulvet. »Stil jer inden i. Stil jer uden for.« Læg så en bamse, og lad børnene råbe, hvor den ligger. Vis på arket, hvor den store figurs kant går.',
  'Lad barnet køre fingeren hele vejen rundt om den store figur. Peg så på ét billede ad gangen: »Er du inden i eller uden for?«');
add('K:compare-size-extremes', 'K-035',
  '»Hvem er højest, og hvem er lavest? Se fra gulvet og helt op til toppen. Lyt efter, hvem vi leder efter, og sæt ring.«',
  'Stil to ting ved siden af hinanden: en flaske og et krus. »Hvilken er højest?« Gør så det samme med tre klodstårne. Tag den første række på arket sammen, før børnene arbejder selv.',
  'Læg en lineal eller et stykke papir oven på det ene billede. Stikker det andet op over kanten? Så er det højere.');
add('K:compare-size-extremes', 'K-040',
  '»Her er der både store og små. Vi leder kun efter de store. Sæt ring om hver stor, og lad de små være.«',
  'Vis en stor og en lille udgave af den samme ting: to skeer eller to bøger. »Gå som en kæmpe, når jeg peger på den store, og som en mus, når jeg peger på den lille.« Find så den første store på arket sammen.',
  'Dæk alt til undtagen to billeder. Spørg: »Hvem af de to fylder mest?« Tag så de næste to.');
add('K:compare-size-extremes', 'K-079',
  '»I hver række er der figurer, der ligner hinanden, men de er ikke lige store. Find den, vi leder efter, og sæt ring.«',
  'Klip eller tegn tre cirkler: en lille, en mellemstor og en stor. Bland dem på gulvet. Hvem kan pege på den største? Og på den mindste? Læs så opgaven på arket højt, og tag den første række sammen.',
  'Lad barnet lægge en finger på hver figur og sige: »lille, større, størst«. Så er det nemt at vælge.');
add('K:order-by-size', 'K-034',
  '»Billederne står hulter til bulter. Den mindste får tallet 1. Hvem kommer så? Skriv tallene, til I når den største.«',
  'Stil fire ting efter størrelse sammen: en klods, et krus, en bog og en taske. Børnene siger »nummer et, nummer to« og så videre. Lad dem så pege på den mindste på arket, før de skriver noget.',
  'Find den mindste, skriv 1, og hold en finger over den. Hvem er nu mindst af dem, der er tilbage?');
add('K:same-different-visual', 'K-058',
  '»Hvert billede har en tvilling, der er helt magen til. Find tvillingerne, og tegn en streg mellem dem.«',
  'Læg fire ting på gulvet, for eksempel to ens klodser og to ens skeer. Hvem hører sammen? Et barn lægger en snor mellem de to. Tegn så den første streg på arket sammen.',
  'Sæt en finger på det ene billede, og før den anden finger langsomt forbi alle de andre: »Er det dig?« Farven og formen skal passe begge to.');
add('K:same-different-visual', 'K-078',
  '»Hver figur har en tvilling et andet sted på arket. Find den, og tegn en streg fra den ene til den anden.«',
  'Tegn en trekant og en cirkel i luften, og lad børnene sige, hvad det er. Bed dem så finde en trekant og en cirkel i lokalet. Tag det første par på arket sammen.',
  'Bed barnet tegne figuren efter med fingeren og sige, hvordan den er: rund eller med hjørner. Led så efter én, der føles ens.');
add('K:same-different-visual', 'K-062',
  '»Se godt på billederne. Nogle af dem er helt ens. Find dem, og sæt ring om dem begge.«',
  'Vis to ens blyanter og én, der er anderledes. »Hvilke to er tvillinger? Hvordan kan I se det?« Lad et par børn forklare. Se så på den første række på arket, og find tvillingerne sammen.',
  'Sammenlign kun to billeder ad gangen. Spørg: »Er farven ens? Er alle delene der?«');
add('K:scene-search', 'K-059',
  '»I ruden er der ét billede. Det gemmer sig flere gange blandt de andre. Find dem alle, og sæt ring om hver.«',
  'Leg først i lokalet: »Find noget, der er magen til den her blyant.« Se så sammen på billedet i ruden på arket. Hvad er det? Find det første sted i fællesskab, og vis, hvordan man leder række for række.',
  'Læg et stykke papir under den øverste række, så kun den kan ses. Led den igennem, og flyt papiret ned.');
add('K:classify-count-kinds', 'K-060',
  '»På billedet er der flere slags ting. Vi tæller én slags ad gangen og skriver tallet.«',
  'Læg seks til otte ting på gulvet, to slags mellem hinanden. »Hvor mange klodser er der? Hvor mange skeer?« Et barn flytter hver ting til side, når den er talt. Vælg så den første slags på arket sammen.',
  'Sæt en prik ved hvert billede, når det er talt. Så bliver ingen talt to gange.');
add('K:fruit-vegetable', 'K-202',
  '»Er det en frugt, eller er det en grøntsag? Tegn en streg fra hver madvare til den gruppe, den hører til.«',
  'Sig navnet på en madvare. Er det en frugt, klapper børnene. Er det en grøntsag, tramper de. Tag fire i alt. Læs så de to ord på arket højt, og tegn den første streg sammen.',
  'Sig ordet, og spørg: »Kommer den oftest i en frugtskål eller i en gryde eller en salat?« Er barnet i tvivl, så find svaret sammen.');
add('K:animal-groups-homes', 'K-204',
  '»Nogle dyr bor hos mennesker, og nogle passer sig selv. Tegn en streg fra hvert dyr til den gruppe, det hører til.«',
  'Peg på dyrene på arket, og lad børnene sige, hvad de hedder. Læs så navnet på de to grupper højt. Gå som det første dyr rundt på gulvet, og bliv enige om, hvor det hører hjemme.',
  'Spørg: »Hvem giver det dyr mad?« Er svaret et menneske, eller finder dyret selv sin mad?');

// --- flere, færre, lige mange
add('K:compare-groups', 'K-641',
  '»Hver ting skal have en makker i den anden række. Tegn en streg mellem dem. Så kan vi se, hvor der er flest.«',
  'Stil fem krus på række og fire skeer ud for dem, én til hver. Hvem fik ingen ske? »Så er der flest krus.« Læg en ske til, og se, at der nu er lige mange. Tegn den første streg på arket sammen.',
  'Begynd fra venstre, og tegn én streg ad gangen helt over til den anden række. Er der nogen til overs, er der flest i den række.');
add('K:compare-groups', 'K-009',
  '»Se på begge grupper. Hvor er der færrest? Sæt ring om den gruppe.«',
  'Læg to bunker: to klodser og otte klodser. »Hvor er der flest? Hvor er der færrest?« Byt om på bunkerne, og spørg igen. Sig sammen: »Færrest er det mindste antal.« Tag så den første opgave.',
  'Lad barnet tage én fra hver bunke på samme tid med to fingre. Den bunke, der løber tør først, har færrest.');
add('K:compare-groups', 'K-606',
  '»I hvert felt står der to tal. Find det største, og farv det.«',
  'Hold to talkort op, eller skriv to tal på tavlen. Vis dem så med klodser: »Hvor er tårnet højest?« Det tal er størst. Lad børnene pege, og tag det første felt på arket sammen.',
  'Tæl højt sammen fra en. Det tal, I når til sidst, er det største.');
add('K:one-more-one-less', 'K-443',
  '»Tæl billederne. Nu kommer der en mere! Tegn den i det tomme felt, og skriv, hvor mange der er nu.«',
  'Lad syv børn stille sig op, og tæl dem. Et barn mere kommer til: »En mere! Hvor mange er der nu?« Prøv igen med et andet antal. Vis så det tomme felt på arket, og tag den første opgave sammen.',
  'Læg en klods for hvert billede. Læg en til, og tæl igen.');
add('K:conservation', 'K-445',
  '»Her er to grupper. Den ene fylder måske mere end den anden. Er der lige mange? Tæl begge, før I svarer.«',
  'Læg fire klodser tæt sammen og fire klodser langt fra hinanden. »Hvor er der flest?« Lad børnene svare først, og tæl så begge rækker. Vis på arket, hvor man skriver tallene, og hvad fluebenet og krydset betyder.',
  'Tæl den ene gruppe, og skriv tallet. Tæl så den anden. Er tallene ens, er der lige mange, også når det ser anderledes ud.');
add('K:find-the-change', 'K-161',
  '»Først var der nogle, og så skete der noget. Er der kommet flere, eller er nogle forsvundet? Find ud af, hvor mange.«',
  'Stil fire bamser eller klodser frem. Børnene lukker øjnene, og du lægger to til. »Hvad er der sket?« Gør det igen, men tag en væk. Se så på den første opgave: Hvordan var det før, og hvordan er det nu?',
  'Tegn en streg mellem dem, der er på begge billeder. Tæl så kun dem, der er til overs.');

// --- mønstre, former, byggeri
add('K:patterns', 'K-047',
  '»Billederne står i et mønster, der kommer igen og igen. Sig rækken højt. Hvad kommer nu? Sæt ring om det.«',
  'Klap, tramp og knips tre gange efter hinanden, og lad børnene gå med. Stop midt i det: »Hvad kommer nu?« Peg så på den første række på arket, og sig billederne i takt sammen.',
  'Sig rækken fra begyndelsen, og klap ved hvert billede. Stemmen vil næsten selv sige det næste.');
add('K:patterns', 'K-049',
  '»Der er et hul i mønstret. Hvem mangler? Find det billede, der passer, og sæt ring om det.«',
  'Læg en række af klodser i to farver på skift: rød, blå, rød, blå. Børnene lukker øjnene, og du tager en af dem væk. »Hvilken mangler? Hvordan ved I det?« Læs så den første række på arket højt sammen.',
  'Sig rækken højt fra venstre, og sig »hov« ved hullet. Begynd forfra, og lyt efter, hvad der skal stå dér.');
add('K:draw-shapes', 'K-372',
  '»Nu tegner vi figurer fra prik til prik. Jeg siger, hvad figuren hedder. Begynd dér, hvor stregen er tykkest, hvis der er sådan en.«',
  'Læs navnet på den første figur højt. Børnene tegner den stort i luften. Tæl siderne sammen. Tegn den så på tavlen mellem prikker, og vis, at stregen går lige fra den ene prik til den næste.',
  'Lad barnet køre fingeren fra prik til prik først. Tegn så kun én side ad gangen, og stop ved hvert hjørne.');
add('K:count-sides', 'K-076',
  '»Hvor mange sider har figuren? Kør en finger rundt om den, og tæl. Tegn så en streg hen til tallet.«',
  'Tegn en stor, skæv figur med seks sider på gulvet eller tavlen. Et barn går langs kanten, og de andre tæller siderne: »en, to, tre …« Sæt en prik, hvor I begynder, så I ved, hvornår I er færdige. Tag så den første figur på arket.',
  'Sæt et lille mærke på hver side, når den er talt. Så bliver den samme side ikke talt to gange.');
add('K:count-sides', 'K-075',
  '»Tæl siderne på hver figur. Kør en finger rundt, tæl højt, og skriv tallet.«',
  'Tegn en stor, skæv figur med mange sider på tavlen, og sæt en prik ved det første hjørne. Alle tæller med, mens du kører rundt om den. »Hvornår skal vi stoppe?« Når fingeren er tilbage ved prikken. Tag så den første figur sammen.',
  'Farv hver side med sin egen farve, og tæl farverne.');
add('P:nature-pattern-mat', 'K-154',
  '»Her ligger der noget fra naturen i et mønster. Find det sted, hvor det begynder forfra. Hvordan går det videre?«',
  'Lav et mønster med ting fra lokalet: klods, blyant, klods, blyant. Børnene siger det højt. Lad et barn lægge det næste. Se så på det første mønster på arket, og sig, hvad billederne viser.',
  'Sig rækken højt, og stop, når det lyder, som om det begynder igen. Sæt en streg dér.');
add('K:pre-writing-strokes', 'K-432',
  '»I hver række bliver figurerne mindre og mindre. Tegn først den store, så den mellemstore og til sidst den lille.«',
  'Tegn en stor figur i luften med hele armen, en mellemstor med hånden og en lille med én finger. Se så på den første række på arket: Hvilken er størst? Følg den med fingeren, før blyanten kommer frem.',
  'Begynd med den store igen, og sig vejen højt: »ned, hen, op«. Når armen kender vejen, bliver den lille nemmere.');
add('K:pre-writing-strokes', 'K-236',
  '»Følg hver linje med blyanten. Begynd ved den orange prik, og gå den vej, pilen viser.«',
  'Alle strækker en arm og tegner en lang, rolig streg i luften. Find den første orange prik på arket sammen, og kør med fingeren hele vejen til enden.',
  'Hold en pause midtvejs, og find stregen igen med fingeren. Skriv gerne den første linje sammen med barnet.');
add('K:pre-writing-strokes', 'K-247',
  '»Nu skal blyanten på tur. Begynd ved den orange prik, og følg linjen, til den er slut.«',
  'Ryst hænderne, og tegn så store buer i luften, langsomt og hurtigt. Læg fingeren på den første prik på arket, og følg linjen, før nogen tager blyanten.',
  'Tag et kort stykke ad gangen, og stop, når linjen drejer. Vend så blyanten den nye vej.');
add('K:grid-copy', 'K-502',
  '»Til venstre er der et lille billede i tern. Farv de samme tern i det store kvadratnet, så billedet kommer frem.«',
  'Se på den øverste række sammen. Tæl: »Hvor mange tern er farvet? Hvor begynder de?« Find de samme tern i det store net med fingeren, og farv dem. Vis, at man tager én række ad gangen.',
  'Læg et stykke papir under den række, I er nået til, i begge net. Så er der kun én række at se på.');
for (const [t, hjaelp] of [['K-298', ''], ['K-299', ' Bogstaverne og tallene ved kanten hjælper jer med at finde vej.'], ['K-300', ' Bogstaverne og tallene ved kanten hjælper jer med at finde vej.']]) add('K:grid-copy', t,
  '»Se godt på billedet i det ene net. Farv de samme tern i det tomme net, så de to billeder bliver ens.' + hjaelp + '«',
  'Peg på det første tern i den øverste række, der er farvet. »Hvor er det i det tomme net?« Et barn viser det med fingeren. Farv det sammen, og tag så resten af rækken.',
  'Tæl ternene fra kanten: »et, to, tre«, og tæl lige så langt i det tomme net.');
add('K:arrow-code-paths', 'K-958',
  '»Det lille dyr følger pilene. En af pilene mangler. Hvilken vej skal dyret gå, for at det kommer frem?«',
  'Stil jer op, og vis med hele armen: op, ned, til højre, til venstre. Gå så et par skridt på gulvet efter dine pile. Se på den første opgave: Hvor er dyret, og hvor skal det hen? Følg vejen med fingeren.',
  'Sæt en finger på dyret, og ryk den ét felt for hver pil. Stop ved hullet: »Hvilken vej nu?«');

// --- tal og tælling
add('K:numbers-around-us', 'K-955',
  '»Der er tal mange steder, og de fortæller noget. Lyt efter, hvad jeg spørger om, og sæt ring om det rigtige billede.«',
  'Find to tal i lokalet sammen: på uret, på en bog eller på en dør. »Hvad fortæller det tal os?« Læs så det første spørgsmål fra siden til den voksne, og sæt ord på de tre billeder.',
  'Peg på ét billede ad gangen, og sig: »Her står der et tal. Hvad ville det være godt at vide?«');
add('K:count-forward-missing', 'K-019',
  '»Tallene går på række, men nogle af dem er væk. Tæl højt, og skriv det tal, der mangler.«',
  'Tæl sammen fra en til ti, og klap ved hvert tal. Tæl så alene, men glem ét af tallene med vilje. Hvem hørte, hvilket det var? Læs den første række på arket højt, og stop ved hullet.',
  'Begynd altid ved rækkens første tal, og peg på hvert tal, mens I siger det. Når fingeren når hullet, siger munden tallet.');
add('K:count-forward-missing', 'K-020',
  '»Rækken går videre end ti. Tæl højt med fingeren på tallene, og skriv dem, der mangler.«',
  'Tæl sammen til tyve, mens I går på stedet. Rør ved gulvet ved ti. Skriv så tre tal efter hinanden på tavlen med et hul i midten, og lad børnene sige, hvad der mangler.',
  'Tæl fra et tal, barnet er sikker på. Peg på hvert felt, også det tomme.');
add('K:before-after-back', 'K-023',
  '»Nu tæller vi ned som en raket: ti, ni, otte. Nogle af tallene mangler. Skriv dem i rækken.«',
  'Sæt jer på hug. Tæl ned fra ti, og hop op ved »start!«. Gør det to gange. Læs så den første række på arket sammen fra venstre, og stop ved det første hul.',
  'Skriv 1 til 10 på en strimmel papir. Barnet går baglæns hen ad den med fingeren og læser tallet.');
add('K:dot-to-dot-sequence', 'K-294',
  '»Tallene viser vejen. Begynd ved den orange prik, og tegn en streg til det næste tal. Hvad bliver det til?«',
  'Tæl højt sammen fra en til ti. Find den orange prik på arket, og tegn den første streg i fællesskab. Sig tallet højt, hver gang blyanten når en prik. Lad børnene gætte på billedet undervejs.',
  'Se på rækken af tal på arket. Hvad kommer efter det tal, du står ved? Led så kun efter det.');
add('K:before-after-back', 'K-308',
  '»I dag går vi baglæns. Begynd ved den orange prik, og tegn hen til det tal, der kommer lige før.«',
  'Tæl ned sammen, og bøj en finger for hvert tal. Find så prikken med det største tal på arket, og tegn den første streg i fællesskab. Se på talrækken på arket, hvis I bliver i tvivl.',
  'Sæt en streg over hvert tal i talrækken, når det er brugt. Så kan man altid se, hvor man er nået til.');
add('K:count-how-many', 'K-007',
  '»Tæl, hvor mange der er i hver gruppe. Find så tallet, og tegn en streg hen til det.«',
  'Klap et antal gange, og lad børnene vise tallet med fingrene. Tæl den første gruppe på arket højt sammen, mens du peger. »Hvor står det tal?« Tegn stregen sammen.',
  'Sæt en prik på hvert billede, mens I tæller. Det sidste tal, I siger, er svaret.');
add('K:count-how-many', 'K-006',
  '»Tæl billederne i hver rude, og skriv, hvor mange der er.«',
  'Læg nogle klodser frem, og tæl dem højt. Bland dem så, og spørg: »Hvor mange er der nu?« Lad børnene opdage, at det stadig er lige mange. Tag så den første rude sammen.',
  'Begynd øverst til venstre, og streg hvert billede let over, når det er talt.');
add('K:numeral-formation', 'K-237',
  '»Vi skriver tal. Begynd ved den orange prik, og følg pilene. Det går godt, når man tager sig tid.«',
  'Tegn det første tal stort i luften med hele armen. Så i håndfladen med én finger. Sig undervejs, hvilken vej I går: »ned, rundt, op«. Først da tager børnene blyanten.',
  'Lad barnet køre over det store tal med fingeren tre gange. Et spejlvendt tal er helt almindeligt i den alder.');
add('K:ordinal-position', 'K-320',
  '»De står i kø. Den første står nærmest flaget. Tæl hen til den plads, brikken viser, og lav det samme mærke.«',
  'Lad fem børn stille sig i kø ved døren. »Hvem er den første? Hvem er den tredje?« De, der bliver sagt, hopper én gang. Find så flaget på arket, og tag den første brik sammen.',
  'Begynd hver gang ved flaget, og sig »den første, den anden, den tredje«, mens fingeren går fra den ene til den næste.');
add('K:zero', 'K-129',
  '»Se på tallerkenen. Hvor mange er der? Måske er der slet ingen. Så hedder tallet nul.«',
  'Læg fem klodser på en bakke, og tag én ad gangen, mens I tæller ned. Hvad siger man, når bakken er tom? Lav et nul med tommel og pegefinger. Læs så det første spørgsmål højt.',
  'Spørg: »Kan du pege på en?« Kan barnet ikke det, er der nul.');
add('K:mazes', 'K-411',
  '»Vejen deler sig, og tallene viser, hvor vi skal gå hen. Tæl fra en, og gå altid videre til det næste tal.«',
  'Tæl højt sammen til tyve. Find begyndelsen på arket, og sæt alle en finger dér. »Vi står ved en. Hvor er to?« Tag de tre første tal i fællesskab.',
  'Dæk den del, I ikke er kommet til endnu. Sig det næste tal højt, og led kun lige rundt om fingeren.');

// --- talvenner, plus og minus
add('K:number-bonds-k', 'K-635',
  '»Tallet viser, hvor mange der er i alt. Nogle kan vi se, og resten gemmer sig. Hvor mange er der under bægeret?«',
  'Leg det først: Tag fem knapper eller klodser, og lad børnene tælle dem. Dæk to med et krus. »I kan se tre. Hvor mange er gemt?« Løft kruset, og se efter. Tag så den første opgave på arket.',
  'Læg lige så mange klodser, som tallet siger. Læg hånden over nogle af dem, så resten passer til billedet.');
add('K:number-bonds-k', 'K-243',
  '»Ti er delt i to. Den ene del kan vi se. Hvor meget er der i den anden? Sammen skal de blive ti.«',
  'Alle holder ti fingre op. Fold nogle af dem ned: »Hvor mange står op? Hvor mange er foldet ned? Sammen er de ti.« Tag et par stykker til. Vis så på arket, hvor det store tal står, og hvor de to dele står.',
  'Brug fingrene: Fold lige så mange ned, som der står i den ene del, og tæl dem, der står op.');
add('K:take-away', 'K-451',
  '»Tæl prikkerne i rammen. De prikker, der er streget over, er taget væk. Hvor mange er der tilbage?«',
  'Vis seks fingre. Fold to ned: »Seks, og to går væk. Hvor mange er der tilbage?« Gør det med et par andre tal. Tag den første ramme sammen: Hvor mange var der, og hvor mange er streget over?',
  'Læg en klods på hver prik. Tag klodserne væk fra dem, der er streget over, og tæl resten.');
add('K:whole-and-half', 'K-087',
  '»En ting er delt i to halve, når de to stykker er lige store. Hvilke er det? Farv den ene halvdel.«',
  'Fold et stykke papir, så kanterne mødes, og klip det over. Læg stykkerne oven på hinanden: De passer. Klip så et andet papir skævt over. »Er det to halve?« Se så på den første form på arket.',
  'Spørg: »Ville det være fair, hvis vi to skulle dele den?« Har de fået lige meget, er det halve.');
add('K:explain-how-i-solved', 'K-821',
  '»Jeg fortæller en lille historie. Læg den med klodser, eller tegn den. Hvor mange er der til sidst?«',
  'Læs den første historie fra siden til den voksne to gange. Anden gang lægger børnene en ting for hver, de hører om. Spørg et par stykker: »Hvordan fandt du ud af det?« Alle måder er gode.',
  'Læs kun én sætning ad gangen, og hold pause, så barnet kan nå at lægge eller tegne.');
add('K:count-on', 'K-444',
  '»Tallet på kassen fortæller, hvor mange der er i den. Tæl videre derfra. Så behøver vi ikke at begynde ved en.«',
  'Læg fire klodser i en æske, og skriv 4 på en seddel. Læg to ved siden af. »Fire er i kassen … fem, seks.« Peg på æsken, når I siger fire. Tag så den første opgave på arket sammen.',
  'Klap på kassen, og sig dens tal højt. Peg så på den første ved siden af, og sig det næste tal.');
add('K:teen-numbers', 'K-627',
  '»Sæt ring om ti. Hvor mange er der så til overs? Ti og nogle til giver et nyt tal.«',
  'Tag en bunke på tolv pinde eller farveblyanter, og tæl ti fra. Læg dem i et bundt. »Ti og to til, det er tolv.« Vis på arket, hvordan man tæller til ti, før man tegner ringen.',
  'Sæt en prik på hvert billede, mens I tæller til ti. Tegn ringen om dem med prikker. Tæl så resten.');

// --- vægt og rumfang
add('K:weigh-with-a-balance', 'K-135',
  '»Vi lægger noget i begge skåle. Den tungeste går ned. Hvordan kommer vægten til at stå?«',
  'Bed børnene være vægte: arme ud til siden. »Nu får du en taske i den ene hånd og et stykke papir i den anden.« Den ene arm går ned. Læs så den første opgave fra siden til den voksne.',
  'Find to rigtige ting, og lad barnet holde én i hver hånd med lukkede øjne. Hvilken arm vil ned?');
add('K:which-holds-more', 'K-885',
  '»Hvor er der plads til mest vand, og hvor er der plads til mindst? Lyt efter, hvad jeg spørger om, og sæt ring.«',
  'Vis et krus og en skål eller en spand, og lad børnene gætte, hvor der kan være mest. Er der en vask i nærheden, så prøv med vand. Læs så det første spørgsmål højt, og sæt ord på de tre billeder.',
  'Spørg: »Hvis du hældte kruset ned i den store, ville den så blive fuld?«');

// --- tid og diagram
add('K:how-long-does-it-take', 'K-138',
  '»Noget er hurtigt overstået, og noget tager lang tid. Lyt efter, om jeg spørger om længst eller kortest tid, og sæt ring.«',
  'Klap én gang, og syng så en hel sang sammen. »Hvad tog længst tid?« Lad børnene finde noget, der er endnu hurtigere end sangen, og noget, der varer længere. Læs så det første spørgsmål fra siden til den voksne, og sæt ord på de tre billeder.',
  'Lad barnet lade, som om det gør alle tre ting. Hvilken bliver det først færdig med?');
add('K:make-a-picture-graph', 'K-823',
  '»Vi tæller tingene og farver et felt for hver. Bagefter kan vi se, hvad der er flest af, uden at tælle igen.«',
  'Læg syv klodser og fire skeer hulter til bulter på gulvet. Stil dem op i to lige rækker, én til hver slags. »Hvad er der flest af? Hvordan kan vi se det?« Find så den første slags på arket, og tæl den sammen.',
  'Sæt en prik på hver ting, når den er talt, og farv ét felt med det samme. Så følges de to ad.');

// --- opmærksomhed (reserveark)
add('K:what-is-missing', 'K-768',
  '»Tingene har byttet plads, og én er væk. Se på den første gruppe og så på den anden. Hvem mangler?«',
  'Leg det først med fire ting på et bord. Børnene lukker øjnene, du flytter rundt og gemmer én. »Hvad er væk?« Se så på den første opgave på arket, og sæt ord på alle tingene, før I leder.',
  'Tag tingene én ad gangen fra den første gruppe: »Er båden her stadig? Er bogen?« Sæt en finger på hver, I finder.');
add('K:spot-the-difference', 'K-395',
  '»To billeder ligner hinanden, men ikke helt. Find det, der er lavet om, og sæt ring om det i det nederste billede.«',
  'Kig på det øverste billede i et halvt minut, og fortæl hinanden, hvad I ser. Find så den første forskel sammen, og vis, hvor man sætter et kryds i en boks, hver gang man har fundet en.',
  'Del billedet op: først himlen, så midten, så jorden. Se på det samme sted i begge billeder.');
add('K:spot-the-difference', 'K-061',
  '»De to billeder er næsten ens. Noget er lavet om i det højre. Kan I finde det?«',
  'Stil et barn op, der har lyst, og lad de andre se godt efter. Barnet går ud og laver én ting om: et ærme eller en hue. »Hvad er nyt?« Led så efter den første forskel på arket sammen.',
  'Peg på den samme ting i begge billeder på samme tid. »Er de ens? Så går vi videre.«');
add('K:how-to-draw', 'K-404',
  '»Vi tegner et billede trin for trin. Se på det første felt, og tegn kun det. Så kommer der lidt mere på.«',
  'Tegn de to første trin på tavlen, og lad børnene følge med på deres eget ark. Sig højt, hvilken streg der er ny: »en stor cirkel«, »to små streger«. Det må gerne se anderledes ud end forbilledet.',
  'Dæk de trin til, der ikke er nået endnu. Tegn den nye streg med fingeren først.');
add('K:dot-to-dot-sequence', 'K-285',
  '»Begynd ved den orange prik, og tegn fra tal til tal i den rigtige rækkefølge. Så kommer billedet frem.«',
  'Tæl højt sammen så langt, som rækken på arket går. Find den orange prik, og tegn de tre første streger i fællesskab. Er et tal svært at finde, så led efter det sammen.',
  'Peg på talrækken på arket: Hvor er du nu, og hvad står lige ved siden af? Det er det tal, du skal finde.');

// ---------- the sheets of dansk that also stand in these lessons: the text of the live file of børnehaveklassen, word for word
const litk = () => { for (const f of [path.join(__dirname, 'da-litk-weeks.js'), 'C:/Users/rkgen/lessoncraftstudio/scripts/sub-plans/texts/da-litk-weeks.js']) if (fs.existsSync(f)) return fs.readFileSync(f, 'utf8'); return ''; };
const REUSE = ['K-286', 'K-405', 'K-399', 'K-397', 'K-398', 'K-057', 'K-413', 'K-401', 'K-400', 'K-069', 'K-402', 'K-403', 'K-396', 'K-039', 'K-044', 'K-242', 'K-068', 'K-407', 'K-406'];
{ const src = litk(), LK = {}; new Function('add', (src.match(/^add\([\s\S]*?\);$/gm) || []).join('\n'))((point, type, say, first, stuck) => { LK[type] = [point, { say, first, stuck }]; }); for (const t of REUSE) if (LK[t] && !T[t]) T[t] = LK[t]; }

// ---------- who owns what (one owner per type)
const DEFS = () => { for (const f of [path.join(__dirname, '../../../frontend/content/sub-plans/defs/da.json')]) if (fs.existsSync(f)) return JSON.parse(fs.readFileSync(f, 'utf8')).packs; return []; };
/** my packs that hand out a type: read from the plan of the weeks (defs/da.json), which build-da-weeks.js writes first */
const packs = (type) => DEFS().filter((p) => p.grade === 'K' && p.subject === 'math' && p.blocks.some((b) => b.type === type)).map((p) => p.id);
const others = fs.readdirSync(__dirname).filter((f) => /^da-.*-weeks\.js$/.test(f) && f !== path.basename(__filename)).map((f) => fs.readFileSync(path.join(__dirname, f), 'utf8'));
const points = {};
for (const [type, [point, text]] of Object.entries(T)) { const P = (points[point] = points[point] || {}), mine = packs(type), owned = others.some((s) => s.includes("'" + type + "'"));
  if (!owned && mine.length) (P.byType = P.byType || {})[type] = text;
  if (owned) for (const p of mine) (P.byPack = P.byPack || {})[p] = text; }
for (const p of Object.keys(points)) if (!Object.keys(points[p]).length) delete points[p];   // a text no week uses today
module.exports = { loc: 'da', points };
Object.defineProperty(module.exports, 'T', { value: T, enumerable: false });
