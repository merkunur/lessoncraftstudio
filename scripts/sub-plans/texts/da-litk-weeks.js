'use strict';
/**
 * Danish substitute lessons (vikartimer), sprog, børnehaveklassen: the texts by worksheet type (da-units-lit-k, 2026-12-28). Every text is true of
 * ALL pages of its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as du; » … « is what is said to
 * the children. The children are six: the adult reads, they point, ring, colour and tell. Nobody is asked about home, family or feelings. A type
 * whose text another Danish file owns (1. to 3. klasse) keeps that text there; here it stands only for the packs of this subject (byPack), so that
 * a sheet of børnehaveklassen speaks of children. One owner per type. Merged by apply-texts.js.
 */
const fs = require('fs'), path = require('path');
const T = {}, add = (point, type, say, first, stuck) => { T[type] = [point, { say, first, stuck }]; };

// --- at lytte og tale
add('K:listening-to-noises', 'K-903',
  '»Nu skal I bruge jeres ører. Lyt til lyden, og find så billedet af det, der larmer.«',
  'Lydene står på arkets side til den voksne. Sæt først ord på billederne. Børnene lukker øjnene, og du laver den første lyd to gange. Find billedet sammen, før nogen tager blyanten.',
  'Barnet laver selv lyden efter dig. Peg så på billederne ét ad gangen: »Siger den her sådan?«');
add('K:whole-body-listening', 'K-924',
  '»Lyt først helt til ende. Vis så med kroppen, hvad du hørte. Bagefter finder vi billedet.«',
  'Læs den første række fra siden til den voksne, og giv børnene tid til at vise det med kroppen. Man må lytte stående, siddende eller liggende, og ingen behøver at se på dig.',
  'Sig det igen, og gør det sammen med barnet. Er bevægelsen svær, kan den vises med hænderne, eller barnet kan pege på billedet.');
add('K:voice-that-fits', 'K-930',
  '»Hvor er vi henne på billedet? Hvor kraftig skal stemmen være, så de rigtige kan høre os?«',
  'Sig »Hej, her er vi« hviskende og så almindeligt. Prøv den store stemme én gang og kort. Læs så den første række fra siden til den voksne, og snak om stedet, før I farver ringen.',
  'Spørg: »Hvor langt væk er den, der skal høre det?« Barnet prøver stemmen og farver først bagefter.');
add('K:listen-and-follow-directions', 'K-933',
  '»Lad blyanten ligge lidt endnu. Hør hele beskeden, og farv bagefter.«',
  'Sæt ord på tøjet, og find de farver frem, I skal bruge. Læs den første besked fra siden til den voksne. Børnene siger den til dig, og så farver de.',
  'Læs beskeden igen i to bidder. Barnet tager den rigtige farve i hånden, før det hører, hvad der skal farves.');
add('K:talk-rules', 'K-735',
  '»Hvordan snakker vi, så alle kan høre det og komme til? Lyt til reglen, og se godt på billederne.«',
  'Spørg børnene: »Hvad plejer I at gøre, når en fortæller noget?« Så lærer de dig det. Læs derefter den første række fra siden til den voksne, og snak om den.',
  'Spil det med to bamser: Først taler de på én gang, så efter tur. Hvad var rarest at høre på?');
add('K:describe-and-say-more', 'K-928',
  '»Det her er en gåde. Hør alle tre spor, og gem svaret i munden, til jeg er færdig med at læse.«',
  'Tag først en gåde uden ark: »Den hænger på væggen. Den er stor. Man kan skrive på den.« Læs så den første gåde fra siden til den voksne, og sæt ord på billederne i rækken.',
  'Læs ét spor ad gangen. Efter hvert spor lægger barnet fingeren over et billede, der ikke passer mere.');
add('K:follow-steps-in-order', 'K-934',
  '»Der er flere ting i beskeden. Hør det hele, gør det i rækkefølge, og skriv så tallene.«',
  'Prøv uden ark: »Klap én gang. Bagefter rækker du armene op.« Læs så den første besked helt færdig, før nogen rører sig.',
  'Sig beskeden sammen med barnet, og sæt en finger i vejret for hver ting. Barnet gør det, ser på billedet og skriver tallet.');
// --- remser, rim, ord og stavelser
add('K:rhyme', 'K-232',
  '»Ord, der rimer, lyder ens til sidst: fløde, bløde. Sig, hvad billederne viser, og find to, der rimer.«',
  'Sig par højt, og lad børnene vifte med armene, når ordene rimer: »larve – farve«, »pind – pakke«. Sæt så ord på alle billederne på arket, før I trækker den første streg.',
  'Sig ét af ordene, og flyt fingeren fra billede til billede: »Rimer de to?« Barnet lytter efter slutningen af ordet.');
add('K:finish-the-rhyme', 'K-187',
  '»Jeg læser et vers, men det sidste ord mangler. Hvilket ord rimer og passer?«',
  'Prøv et uden ark: »Ude blæser en kold, kold vind, og jeg bliver rød på min …« Børnene foreslår rimord, også skøre. Læs så det første vers fra siden til den voksne, og stop før det sidste ord.',
  'Læs verset igen med hvert af billederne som det sidste ord. Barnet lytter efter, hvad der lyder rigtigt.');
add('K:rhyme-and-beat-in-poems', 'K-910',
  '»Vi siger remsen sammen. Så lytter vi efter rim og mærker rytmen i hænderne.«',
  'Remsen står på siden til den voksne. Sig den to gange, mens I vugger fra side til side. Tredje gang klapper børnene på lårene. Så ser I på det første på arket.',
  'Klap kun ét lille stykke sammen, og sig det langsomt. Rimet er lettest at høre med to ord ad gangen.');
add('K:same-or-different-words', 'K-914',
  '»Jeg siger to ord. Er de helt ens, eller er der noget, der er anderledes? Lyt til ende.«',
  'Prøv uden ark: »dør – dør«, »dug – dyr«. Er ordene ens, lægger børnene hænderne sammen. Er de forskellige, holder de dem langt fra hinanden. Læs så ordene fra siden til den voksne.',
  'Sig ordene igen, og lad barnet se din mund, hvis det har lyst. Barnet siger dem selv og lytter.');
add('K:how-many-words', 'K-911',
  '»Jeg siger en sætning. Hvor mange ord er der i den? Stik en finger i vejret for hvert ord.«',
  'Gå en sætning på gulvet: »Vi – sidder – her.« Hvor mange skridt blev det? Læs så den første sætning fra siden til den voksne, først almindeligt og så med små pauser.',
  'Læg en klods for hvert ord. Klapper barnet stavelserne, så sig: »Nu tæller vi hele ord.«');
add('K:spoken-written-words', 'K-738',
  '»Hvert ord får sin egen rude, også de små. Lyt til sætningen, sæt fingeren på ruderne, og farv dem.«',
  'Fire børn er en sætning: »Uret – hænger – på – væggen.« De siger ét ord hver. Også det lille »på« skulle bruge et barn. Tag så det første på arket sammen.',
  'Barnet skubber en klods hen på en rude for hvert ord. Når klodserne ligger rigtigt, farver det de samme ruder.');
add('K:count-syllables', 'K-233',
  '»Sig, hvad billedet viser, og klap ordet. Hvor mange klap blev det? Skriv tallet.«',
  'Klap først ord fra klassen: »dør«, »tav-le«, »ka-len-der«. Sæt så ord på billederne på arket. Skriv 1, 2, 3 og 4 stort på et papir, så børnene kan se, hvordan tallene ser ud.',
  'Barnet lægger hånden under hagen og siger ordet langsomt: Hagen går ned for hver stavelse. Prikker er lige så gode som et tal.');
add('K:long-and-short-words', 'K-904',
  '»Er ordet langt eller kort? Klap det, og lyt. Billedets størrelse kan ikke fortælle dig det.«',
  'Sig »hav« og »sandkorn«. »Havet er stort, og et sandkorn er småt. Men hvilket ord er længst?« Klap dem begge. Tag så den første række på arket sammen.',
  'Barnet lægger en klods for hvert klap. Den længste række klodser er det længste ord.');
add('K:two-words-make-one', 'K-915',
  '»To ord sætter sig fast på hinanden, og så er der et helt nyt ord. Hvad bliver det? Find billedet.«',
  'Vis to knyttede hænder: Den ene er »uld«, den anden er »sok«. Før dem sammen: »uldsok«. Tag så det første på arket sammen, og find billedet.',
  'Sig de to ord tættere og tættere på hinanden. Spørg så ved hvert billede: »Er det sådan en?«');
add('K:syllable-blend-take-away-swap', 'K-912',
  '»Ordet går i stykker, og en del af det forsvinder. Hvad er der tilbage? Lyt godt efter.«',
  'Tag to klodser: Den ene er »tog«, den anden er »tur«. Skub dem sammen: »togtur«. Fjern den første. Hvad er der tilbage? Læs så det første fra siden til den voksne, og gør det samme.',
  'Brug to klodser til hvert ord. Barnet siger delene, tager den ene klods væk og siger det, der ligger tilbage.');
// --- bogstaver og lyde
add('K:letter-identification', 'K-229',
  '»Se på bogstavet i kassen. Der gemmer sig flere af det på arket. Sæt ring om dem, du finder.«',
  'Tegn bogstavet stort i luften, og sig, hvad det hedder. Hvilke streger er det lavet af? Find så ét af dem på arket sammen.',
  'Læg et papir over resten, så der kun er én række ad gangen. Barnet følger bogstavet i kassen med fingeren og leder efter et, der er magen til.');
add('K:letter-case', 'K-222',
  '»Hvert stort bogstav har et lille, som det hører sammen med. Tegn en streg mellem de to.«',
  'Skriv et stort og et lille s på et papir. Hvad er ens, og hvad er anderledes? Tag så det første bogstav på arket, og find det lille sammen.',
  'Begynd med dem, der ligner hinanden. Er barnet i tvivl, så sig bogstavet, og lad det vælge mellem to.');
add('K:beginning-sounds', 'K-228',
  '»Hvad er på billedet? Sig ordet langsomt. Hvad begynder det med? Tegn en streg hen til bogstavet.«',
  'Sig bogstaverne på arket sammen, både navn og lyd. Tag så det første billede: Sig ordet langsomt, og hør, hvad munden gør allerførst.',
  'Sig ordet langsomt og den første lyd tydeligt to gange. Prøv den mod ét bogstav ad gangen: »Er det den, vi hører?«');
add('K:beginning-sounds', 'K-221',
  '»Sig, hvad billedet viser. Hvad begynder ordet med? Skriv det første bogstav.«',
  'Sæt ord på billederne sammen. Tag det første ord langsomt, og lyt efter begyndelsen. Børnene skriver bogstavet stort i luften, før de skriver det på arket.',
  'Hjælp barnet med at finde bogstavet på klassens alfabet, og lad det skrive af. Et bogstav, der vender forkert, er helt i orden i 0. klasse.');
add('K:onset-rime-blend', 'K-908',
  '»Robotten deler ordene i bidder. Hvad er det, den prøver at sige? Find billedet.«',
  'Vær robot: »Rør ved dit h – år. Sæt fingeren på din n – æse.« Læs så det første ord fra siden til den voksne med robotstemme. Sig lydene og ikke bogstavernes navne.',
  'Sig bidderne tættere på hinanden. Barnet siger dem efter dig hurtigere og hurtigere, til ordet dukker op.');
// --- historier og bøger
add('K:predict-and-find-clues', 'K-940',
  '»Historien stopper midt i det hele. Hvad tror du, der sker nu? Hvad fik dig til at tænke det?«',
  'Læs den første lille historie fra siden til den voksne, og vent. Lad to eller tre børn gætte og fortælle, hvilket spor de hørte. Find så billedet eller tallet sammen.',
  'Læs historien igen, og sig: »Stop mig, når du hører et spor.« Et gæt er godt, når barnet kan fortælle hvorfor.');
add('K:retell-beginning-middle-end', 'K-941',
  '»Hør eventyret om pandekagen, der ikke ville spises. Bagefter fortæller du det med dine egne ord.«',
  'Læs eller fortæl eventyret fra siden til den voksne, gerne to gange. Børnene er med, når pandekagen triller. Se så på arket, og snak om, hvad der skete først.',
  'Peg på ét billede: »Hvad sker der her?« Og så: »Hvad skete der lige før?« Fortæl den første sætning, og lad barnet fortsætte.');
add('K:fairy-tale-fable-rhyme', 'K-939',
  '»Lyt til, hvordan det lyder. Er det trylleri, er det en remse med rim, eller er det dyr, vi kan lære noget af?«',
  'Sig først en remse, I kan, og derefter: »Der var engang en ring, der kunne trylle.« Hvordan lød det forskelligt? Læs så den første tekst fra siden til den voksne.',
  'Læs teksten igen, og stil kun ét spørgsmål: »Rimede det?« Hvis ikke: »Skete der noget trylleri?«');
add('K:characters-in-a-play', 'K-944',
  '»Vi er i teatret. Lyt til stemmen, og find ud af, hvem der taler.«',
  'Fortæl først eventyret om de tre bukke Bruse fra siden til den voksne. Sig så den første replik, og lad børnene sige den efter med samme stemme. Skal der klippes, bliver saksen ved bordet.',
  'Sig replikken igen, og spørg: »Er det en stor eller en lille stemme? Hvem ville sige sådan?«');
add('K:story-who-where', 'K-742',
  '»Hvem er med i historien? Hvor er de? Hvad sker der? De tre spørgsmål hjælper os.«',
  'Læs historien fra siden til den voksne to gange. Stil ét spørgsmål ad gangen, og lad børnene pege på svaret, før de sætter ring.',
  'Læs kun det stykke, hvor svaret er, og lad barnet pege. Så tager I det næste spørgsmål.');
add('K:new-word-in-a-story', 'K-926',
  '»I dag er der et ord, som måske er helt nyt. Hør, hvad det betyder, og find billedet.«',
  'Læs den første forklaring fra siden til den voksne. Sig ordet sammen: højt, hviskende og meget langsomt. Find så billedet, eller find ud af, om sætningen passer.',
  'Sig forklaringen med dine egne ord, og vis det med hænderne. Barnet peger på det billede, der passer bedst.');
add('K:problem-and-solution', 'K-942',
  '»Der er noget, der driller i historien. Hvad er det? Og hvad kunne hjælpe?«',
  'Se på det første billede. Læs, hvad der er sket, fra siden til den voksne, og lad børnene sige det med egne ord. Først bagefter leder I efter det, der kan hjælpe.',
  'Spørg: »Hvad ville du selv gøre?« Prøv så et af forslagene på arket ad gangen: »Ville det hjælpe?«');
// --- ord
add('K:category-sort', 'K-235',
  '»Billederne hører til i hver sin gruppe. Sig, hvad du ser, og tegn en streg til den rigtige gruppe.«',
  'Sig grupperne på arket sammen, og sæt ord på billederne. Tag det første billede: »Hvor hører det til, og hvorfor?« Tegn stregen sammen.',
  'Tag kun ét billede ad gangen, og spørg: »Hvad gør man med den, eller hvor er den henne?« Barnet peger på gruppen, før det tegner.');
add('K:two-meanings', 'K-909',
  '»Nogle ord betyder to ting. Se på billedet, sig ordet, og find noget helt andet, der hedder det samme.«',
  'Peg på dit eget ben og så på bordets: »Det her er et ben. Det her er også et ben. Kan bordet løbe?« Læs så det første fra siden til den voksne.',
  'Sig ordet i to korte sætninger, der hører til hvert sit billede på arket. Barnet peger på det billede, som sætningen handler om.');
add('K:say-it-right', 'K-875',
  '»Én eller mange? Lyt til hele ordet, både begyndelsen og slutningen.«',
  'Hold én blyant op: »Én blyant.« Hold flere op: »Mange …« Børnene siger resten. Læs så det første fra siden til den voksne, og lad dem sige det efter dig.',
  'Sig ordene langsomt efter hinanden. Barnet siger dem selv og vælger det, der lyder, som når I taler sammen. Ret ikke, men sig den rigtige form i dit svar.');
add('K:real-life-word-connections', 'K-936',
  '»Hvordan er den? Hvordan lyder den? Find ud af, hvor billedet passer.«',
  'Tag to ting i klassen, for eksempel et tørklæde og en klods. Slip dem på gulvet: Hvilken larmer? Tag så den første række på arket, og lad børnene lave lyden.',
  'Barnet lukker øjnene og tænker på, at det har tingen i hånden. »Er den hård? Siger den noget?« Så ser det på billedet igen.');
add('K:act-out-verbs', 'K-935',
  '»Der er mange måder at komme frem på. Prøv ordet med kroppen, og find billedet eller tallet.«',
  'Læs den første sætning fra siden til den voksne. Alle prøver bevægelsen på gulvet, og så går I hen til arket. Man må også vise den med fingrene på bordet.',
  'Vis to bevægelser, den ene efter den anden, og sig ordene til. Barnet vælger den, der passer til sætningen.');
// --- skrift og fagtekst
add('K:print-around-us', 'K-905',
  '»Skilte kan tale uden stemme. Hvad fortæller det her? Hvilket et har vi brug for?«',
  'Peg på et skilt i klassen eller på gangen: »Hvad vil det sige til os?« Se så på arkets skilte, og læs den første række fra siden til den voksne.',
  'Dæk skiltene til undtagen ét. »Hvad kan du se på det?« Læs så situationen igen, og prøv det næste.');
add('K:ways-to-send-a-message', 'K-739',
  '»En besked kan komme frem på mange måder. Hør efter, hvordan den her gjorde det.«',
  'Giv et barn en besked ved kun at vinke det hen til dig. »Hvordan vidste du det?« Læs så den første lille historie fra siden til den voksne. Sig ikke måden højt.',
  'Læs historien igen, og stop ved det ord, der røber det: »Hører du nogen tale? Skriver nogen noget?«');
add('K:fact-text-key-details', 'K-945',
  '»Nu lytter vi til noget, der er sandt. Bagefter finder vi ud af, hvad vi lærte.«',
  'Spørg først: »Hvad ved I om det her dyr?« Læs så teksten fra siden til den voksne to gange, og tag det første spørgsmål sammen.',
  'Læs den sætning, hvor svaret er, og lad barnet stoppe dig, når det hører det.');
add('K:pictures-and-text', 'K-946',
  '»Billedet her forklarer noget. Hver streg peger på en del, og for enden er der et tal. Følg stregen med fingeren.«',
  'Snak om, hvad billedet viser. Følg så én streg sammen fra tallet og hen til delen. Læs det første spørgsmål fra siden til den voksne.',
  'Barnet begynder ved tallet og kører fingeren langsomt hen ad stregen: »Hvor ender den? Hvad er det?«');
add('K:teach-a-game', 'K-086',
  '»Hvordan forklarer man en leg, så de andre kan være med? Hvad skal man vide først?«',
  'Spørg: »Hvilken leg kan I lære mig?« Lad ét barn forklare. Læs så den første leg fra siden til den voksne, og snak om billederne.',
  'Lad barnet vise det med kroppen først: »Hvad gør du så?« Bagefter finder det billedet eller tallet til det.');
// --- streger
add('K:pre-writing-strokes', 'K-387',
  '»Vejen går fra det ene billede til det andet. Begynd ved den orange prik, og følg vejen hele vejen hen.«',
  'Snak om billederne: Hvem kunne være på vej hvorhen? Alle kører den første vej med fingeren og først derefter med blyanten.',
  'Barnet må holde pause, hvor vejen drejer, og så køre videre. Hold på papiret, hvis det glider.');
add('K:pre-writing-strokes', 'K-422',
  '»Se på pilen: Hvilken vej skal blyanten? Tegn én kolonne færdig, før du tager den næste.«',
  'Vis retningerne med hele armen: ned, hen og på skrå. Sig en retning, og lad børnene vise den. Tag så den første streg på arket sammen.',
  'Læg et papir over resten, så kun én kolonne kan ses. Barnet siger retningen højt ved hver streg.');
add('K:pre-writing-strokes', 'K-385',
  '»Blyanten skal på tur fra den orange prik. Følg pilen, og tag det roligt.«',
  'Tegn stregerne i luften med store bevægelser. Vis så én streg på arket: blyanten på prikken, hen ad pilen, løft. Alle må holde på blyanten på deres egen måde.',
  'Barnet kører stregen med fingeren to gange, før det tager blyanten. Hold på papiret, hvis det glider.');
add('K:pre-writing-strokes', 'K-423',
  '»Stregen går skarpt op og skarpt ned. Stop et øjeblik ved hver spids, og tegn så videre.«',
  'Lav zigzag i luften, og sig: »op, stop, ned, stop«. Fortæl, hvad I ser på billedet. Vis så én streg langsomt på arket.',
  'Barnet sætter en finger på den næste spids og tegner hen til den. Så flytter fingeren sig.');
add('K:pre-writing-strokes', 'K-245',
  '»Stregen gynger som en bølge. Begynd ved den orange prik, og lad blyanten gynge hele vejen.«',
  'Lav bølger med hele armen, først store og så små. Kør den første streg på arket med fingeren sammen.',
  'Barnet kører med fingeren og siger »op og ned«. Bliver hånden træt, så ryst den, og tegn videre.');
add('K:pre-writing-strokes', 'K-424',
  '»Her går stregen rundt og rundt. Følg den stille og roligt hele vejen.«',
  'Tegn en spiral i luften, først lille, så større og større. Hvad på billedet drejer rundt? Kør en af stregerne med fingeren sammen, før I tager blyanten.',
  'Barnet må løfte blyanten og begynde igen, hvor det slap. Tag kun én ting på billedet ad gangen.');
add('K:pre-writing-strokes', 'K-421',
  '»Blyanten kører i ring. Begynd ved prikken, og kør rundt, til du er tilbage igen.«',
  'Tegn store ringe i luften med hele armen, og bliv ved i samme retning. Find så prikken ved den første ring på arket.',
  'Barnet kører ringen med fingeren tre gange. Skæve ringe er også ringe. Tag en pause, og ryst hånden.');
add('K:pre-writing-strokes', 'K-246',
  '»Nu slår stregen sløjfer. Begynd ved den orange prik, og lad blyanten glide uden hast.«',
  'Kør en stor sløjfe på gulvet med foden og så i luften med armen. Kør den første streg på arket med fingeren sammen.',
  'Stop, hvor stregen krydser sig selv, og spørg: »Hvilken vej peger pilen?« Barnet kører et lille stykke ad gangen.');
add('K:pre-writing-strokes', 'K-431',
  '»Det bliver til et postkort. Tegn først de lange streger fra venstre mod højre og så resten af billedet.«',
  'Se på billedet: Hvad er der på det? Hvem kunne få sådan et kort? Lav én lang streg i luften fra venstre mod højre. Er stregerne færdige, må billedet farves.',
  'Kør den lange streg med fingeren først. Barnet må stoppe halvvejs og tegne videre bagefter.');
// --- se, tegne, finde vej
add('K:how-to-draw', 'K-396',
  '»Vi tegner ét trin ad gangen: først den store form og så det, der er nyt. Til sidst er tegningen færdig.«',
  'Se på alle trin, og spørg: »Hvad er der kommet til?« Tegn det første trin i luften sammen. Så tager alle blyanten.',
  'Barnet tegner kun den store form til at begynde med. Alt andet er ekstra, og en skæv tegning er en god tegning.');
add('K:how-to-draw', 'K-401',
  '»Dyr kan laves af runde og kantede former. Tegn oven på de stiplede former, og gør så tegningen færdig.«',
  'Find formerne sammen, og kør rundt om dem med fingeren. Tegn oven på den første form. Se så, hvilke streger der kommer til i det næste trin.',
  'Dæk de næste trin til, så barnet kun ser ét. Sæt fingeren der, hvor den næste streg begynder.');
add('K:how-to-draw', 'K-402',
  '»Først tegner du oven på den grå tegning. Så prøver du selv i den tomme boks.«',
  'Kør den grå streg med fingeren, og sig, hvilke dele I kommer forbi. Så tegner alle oven på den med blyant.',
  'Barnet tegner kun den store form i den tomme boks og kigger over på den grå, når det mangler noget.');
add('K:how-to-draw', 'K-403',
  '»Den ene tegning er færdig, men på den anden mangler der noget. Hvad er det? Tegn det.«',
  'Se på den færdige tegning, og sæt ord på delene. Find sammen den første ting, der mangler på den anden. Hvor skal den sidde?',
  'Barnet peger på én del ad gangen på den færdige tegning og leder efter den på den anden. Mangler den, tegner barnet den.');
add('K:spot-the-difference', 'K-397',
  '»De to billeder ligner hinanden, men i det nederste er der tre fejl. Kan du finde dem?«',
  'Snak først om det øverste billede: Hvad er der på det? Find så den første fejl sammen, sæt ring om den, og sæt kryds i en boks.',
  'Barnet peger på én ting i det øverste billede og finder den samme i det nederste. Er den magen til?');
add('K:spot-the-difference', 'K-398',
  '»I det nederste billede er fem ting anderledes. Se på former og farver, og sæt kryds i en boks for hver, du finder.«',
  'Børnene lukker øjnene, og du ændrer noget ved dig selv, for eksempel smøger du et ærme op. »Hvad er anderledes?« På samme måde ser I på billederne.',
  'Barnet dækker den ene halvdel af begge billeder til og sammenligner resten. Man må også være to om det.');
add('K:spot-the-difference', 'K-399',
  '»Der mangler noget i det nederste billede. Sæt ring om det tomme sted, og sæt kryds i en boks.«',
  'Læg fire ting på bordet. Børnene lukker øjnene, og du fjerner én. »Hvad mangler?« Se så på det øverste billede, og fortæl, hvad der er på det.',
  'Barnet peger på én ting ad gangen i det øverste billede og leder efter den i det nederste. Er den der ikke, er stedet fundet.');
add('K:spot-the-difference', 'K-400',
  '»I hver række er der to billeder af det samme, men ét sted er de forskellige. Hvor er det?«',
  'Stil to klodser op ved siden af hinanden og to mage til, men drej den ene. »Hvad har jeg gjort?« Se så på den første række på arket sammen, og sæt ring om det sted, I finder.',
  'Barnet lægger en finger på hvert billede og flytter dem på samme tid fra top til bund. Dæk de andre rækker til.');
add('K:same-different-visual', 'K-039',
  '»I hver række er der ét billede, der er anderledes end de andre. Find det, og sæt ring om det.«',
  'Læg tre ens klodser og én, der er anderledes. »Hvilken er ikke magen til?« Tag så den første række på arket sammen, og sæt ord på billederne.',
  'Læg et papir over de andre rækker. Barnet peger på billederne ét ad gangen og siger, hvad det ser.');
add('K:same-different-visual', 'K-044',
  '»Billederne er ens, men ét af dem har en anden størrelse. Kan du få øje på det?«',
  'Hold to klodser op: »Hvilken er størst?« Se så på den første række på arket sammen.',
  'Barnet måler billederne med to fingre: »Den her er så stor. Er den næste lige så stor?«');
add('K:shadow-closure', 'K-057',
  '»En skygge har ingen farver, kun en kant. Hvilket billede hører til hvilken skygge?«',
  'Hold hånden over bordet, og se på skyggen af den. Hvordan kan man se, at det er en hånd? Find så skyggen til det første billede sammen, og tegn stregen.',
  'Barnet kører fingeren langs kanten af billedet og leder efter det samme sted i skyggerne. Én streg ad gangen er nok.');
add('K:shadow-closure', 'K-069',
  '»Her ses kun en lille del. Hvilket helt billede kommer den fra?«',
  'Dæk en ting i klassen til, så kun en flig af den stikker frem. Børnene gætter og fortæller, hvad de kunne se det på. Tag så den første del på arket sammen.',
  'Spørg: »Hvilken farve har den? Er kanten rund eller lige?« Barnet sammenligner med ét billede ad gangen.');
add('K:matrix-logic', 'K-068',
  '»Der er et hul mellem billederne. Se på rækkerne, og find den brik, der passer.«',
  'Sig rækkerne højt: »Hvad er der i den her række? Hvad er ens?« Prøv så brikkerne i tankerne, én ad gangen.',
  'Dæk de andre rækker til, så kun den med hullet kan ses. Barnet siger rækken højt og fortsætter hen til hullet.');
add('K:grid-copy', 'K-286',
  '»Til venstre er der et billede lavet af felter. Farv de samme felter i det tomme, så bliver billedet magen til.«',
  'Find det øverste farvede felt, og tæl med fingeren, hvor det sidder. Farv to felter sammen.',
  'Barnet tager én række ad gangen. Læg et papir over de andre rækker. Et halvt billede er også fint.');
add('K:mazes', 'K-406',
  '»Hjælp den lille ven frem ad den brede vej. Bliv mellem kanterne, og tag den tid, du skal bruge.«',
  'Fortæl, hvem der skal af sted, og hvor vejen ender. Alle kører vejen med fingeren, før de tager blyanten.',
  'Barnet stopper, hvor vejen drejer, og kigger, før det kører videre. Rammer blyanten kanten, gør det ikke noget.');
add('K:mazes', 'K-407',
  '»Her er vejen lavet af vand. Find ud af, hvor man kan sejle, og tegn turen.«',
  'Sejl først turen med fingeren. Hvor deler vandet sig? Vend om, når det bliver en blindgyde. Tag så blyanten.',
  'Dæk den ene side til, så barnet kun ser det næste stykke. En forkert tur er også en tur: Sejl tilbage, og prøv igen.');
add('K:mazes', 'K-405',
  '»En skal frem gennem labyrinten. Kør først med fingeren, og tegn vejen, når du har fundet den.«',
  'Find begyndelsen og målet sammen, og fortæl, hvem der er på vej hvorhen. Kør et stykke med fingeren, og stop, hvor vejen deler sig.',
  'Barnet begynder ved målet og går baglæns med fingeren. Det er tilladt og smart.');
add('K:mazes', 'K-413',
  '»Find vejen, og farv den hele vejen. Så dukker den op i billedet.«',
  'Kør vejen med fingeren først. Vælg så én farve til vejen. Resten af billedet kan farves bagefter, så længe der er tid.',
  'Lad barnet sætte små prikker dér, hvor det vil gå, og farve bagefter. Billedet behøver ikke at blive færdigt.');
add('K:mazes', 'K-242',
  '»Begynd øverst, og find ned til målet. Kør med fingeren først.«',
  'Sæt fingeren på begyndelsen sammen. Hvor kan man komme videre? Kør til det første sted, hvor vejen deler sig, og bliv enige om, hvor I vil prøve.',
  'Barnet sætter et lille kryds der, hvor det ikke går. Så ved det, at den vej er prøvet.');

/** the packs of this subject in which a type stands: sub-pool.da-lit-k.js */
const { T: WEEKS, SPARE, LESSONS } = require(fs.existsSync(path.join(__dirname, 'sub-pool.da-lit-k.js')) ? './sub-pool.da-lit-k.js' : '../lists/sub-pool.da-lit-k.js');
const packs = (type) => WEEKS.filter(([, a, b], i) => [a, b, ...SPARE[i]].includes(type)).map(([w]) => 'dadan0-skoleuge-' + w).concat(Object.entries(LESSONS).filter(([, v]) => v.some((x) => x[3] === type)).map(([k]) => 'dadan0-' + k));
/** the other Danish text files. A type that a file of the school years owns stays there. A type that only the other files of børnehaveklassen (da-mathk-weeks, da-worldk-weeks) name is
 *  owned HERE: those files give way to any file that names it, and with nobody as the owner no lesson would have its text. */
const read = (ok) => fs.readdirSync(__dirname).filter((f) => /^da-.*-weeks\.js$/.test(f) && f !== path.basename(__filename) && ok(f)).map((f) => fs.readFileSync(path.join(__dirname, f), 'utf8'));
const KLASSE0 = /^da-(math|world)k-weeks/, school = read((f) => !KLASSE0.test(f)), zero = read((f) => KLASSE0.test(f)), names = (list, type) => list.some((s) => s.includes("'" + type + "'"));
const points = {};
for (const [type, [point, text]] of Object.entries(T)) { const P = (points[point] = points[point] || {}), mine = packs(type), owned = names(school, type);
  if (!owned && (mine.length || names(zero, type))) (P.byType = P.byType || {})[type] = text;
  if (owned || names(zero, type)) for (const p of mine) (P.byPack = P.byPack || {})[p] = text; }
for (const p of Object.keys(points)) if (!Object.keys(points[p]).length) delete points[p];   // a text no week uses today
module.exports = { loc: 'da', points };
