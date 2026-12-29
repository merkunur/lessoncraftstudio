'use strict';
/**
 * Danish substitute lessons (vikartimer), dansk, 2. klasse: the texts by worksheet type (da-units-lit-2, 2026-12-28). Every text is true of ALL pages
 * of its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as du; » … « is what is said to the class.
 * Nobody is asked about home, family or feelings. A type whose text another Danish file of the school years owns keeps that text there; here it stands
 * only for the packs of this subject (byPack). Merged by apply-texts.js.
 */
const fs = require('fs'), path = require('path');
const T = {}, add = (point, type, say, first, stuck) => { T[type] = [point, { say, first, stuck }]; };

// --- læse og forstå
add('1:read-and-follow', 'G1-342', '»I dag bestemmer sætningen, hvad I tegner. Læs hele sætningen, før blyanten rører papiret.«',
  'Skriv på tavlen: »Tegn to skeer og en kop.« Lad en elev læse, og spørg: »Hvor mange? Af hvad?« Tegn det. Så læser alle den første sætning på arket og tegner i kassen.',
  'Lad eleven sætte streg under tallet og under tingen. Tegningen behøver ikke at være flot; den skal bare vise det, der står.');
add('1:cloze', 'G1-350', '»Hver sætning mangler et ord. Billedet hjælper, og ordene står i kassen.«',
  'Læs ordene i kassen i kor. Tag den første sætning sammen: Læs den helt til ende, også hen over hullet. Hvilket ord passer? Skriv det, og streg det ud i kassen.',
  'Læs sætningen højt, og sig »hm« ved hullet. Prøv to af ordene. Kun det ene giver mening sammen med billedet.');
add('2:hard-words-detective', 'G2-712', '»Selv voksne møder ord, de ikke kender. Så leder de efter hjælp i teksten. Det gør I også i dag.«',
  'Skriv på tavlen: »Hun tændte sin lanterne, og nu kunne hun se stien i mørket.« Hvad er en lanterne? Find de ord, der hjælper. Læs så teksten på arket sammen, før eleverne arbejder.',
  'Læs sætningen med det svære ord og den næste sætning højt. »Hvad fik vi at vide?« Forklaringen står tit lige bagefter.');
add('2:pictures-in-the-head', 'G2-713', '»Når vi læser, kan vi se en lille film inde i hovedet. I dag skal den film ned på papiret.«',
  'Luk øjnene, alle sammen. Læs langsomt: »På bakken står en mølle med fire hvide vinger.« Hvad så I? Farven og stedet stod i ordene. Læs så arkets tekst på samme måde, to gange.',
  'Læs én sætning ad gangen, og lad eleven tegne lige netop den del. Tegningen skal vise ordene, den skal ikke være pæn.');
add('2:questions-on-and-between-lines', 'G2-714', '»Nogle svar står på linjen. Andre skal man tænke sig til, for de gemmer sig mellem linjerne.«',
  'Sig: »Oskar kommer ind med vådt hår og drypper på gulvet.« Hvem kommer ind? Det blev sagt. Hvordan er vejret? Det må vi tænke os til. Læs så teksten sammen, og tag det første spørgsmål i fællesskab.',
  'Lad eleven sætte fingeren på den linje, der hjælper, og spørge: »Står det her, eller tænker jeg det?«');
add('2:predict-and-check', 'G2-711', '»Et gæt er ikke bare et gæt. Vi leder efter spor og gætter klogt.«',
  'Alle dækker den del af teksten, der skal være skjult; der ligger et tomt ark til det. Læs begyndelsen højt sammen. Hvilke ord er spor? Først når alle har svaret, må papiret væk.',
  'Spørg: »Hvilket ord fik dig til at tro det?« Et gæt, der ikke passede, er ikke forkert, når der var et spor.');
add('2:tell-the-most-important', 'G2-715', '»Hvis I kun må sige tre ting om en historie, hvad er så med, og hvad kan vi undvære?«',
  'Læs historien højt, mens eleverne følger med. Spørg: »Hvem var med? Hvad skete der? Hvordan gik det?« Lad to og to svare hinanden, før de begynder på opgaven.',
  'Læs en sætning, og spørg: »Kan man forstå historien uden den?« Kan man det, er den ikke en af de vigtigste.');
const LAES = { 'G2-254': ['»Først læser vi for at nyde historien. Så læser vi igen for at finde svarene.«', 'Læs historien højt, mens eleverne følger med fingeren. Lad dem læse den igen for sig selv. Tag det første spørgsmål sammen, og find stedet i teksten, før nogen svarer.'],
  'G2-269': ['»I dag må ingen svare uden at pege. Svaret skal kunne findes i historien.«', 'Lad tre elever, der har lyst, læse hver sin del af historien højt. Læs så det første spørgsmål. Alle peger på det sted, der hjælper, og I svarer sammen.'],
  'G2-270': ['»Læs roligt. Det er den, der læser to gange, som finder flest ting.«', 'Læs overskriften, og gæt sammen, hvad historien handler om. Eleverne læser den to og to, en sætning hver. Tag det første spørgsmål i fællesskab.'],
  'G2-271': ['»Hvem er med? Hvor er de? Hvad sker der? De tre spørgsmål har vi med, når vi læser.«', 'Skriv hvem, hvor og hvad på tavlen. Læs historien højt, og find de tre ting. Så læser eleverne selv og svarer på arkets spørgsmål.'],
  'G2-272': ['»Historien er lidt længere i dag. Vi tager den i små bidder.«', 'Læs den første halvdel sammen, og stop: »Hvad ved vi nu?« Læs resten. Eleverne læser spørgsmålene og leder i den halvdel, hvor de tror, svaret er.'],
  'G2-273': ['»Læs spørgsmålene først. Så ved I, hvad I skal holde øje med.«', 'Læs spørgsmålene højt sammen, også svarene, hvis der er nogen at vælge mellem. Læs derefter historien. Eleverne løfter en finger, når de hører et svar.'],
  'G1-504': ['»Efter hvert spørgsmål går vi tilbage til teksten. Den er vores bevis.«', 'Læs de ord, der står for sig selv øverst, i kor. Læs så teksten sammen og derefter det første spørgsmål. Find sætningen med svaret.'] };
for (const [t, [say, first]] of Object.entries(LAES)) add('2:read-and-answer', t, say, first, { 'G2-254': 'Læs spørgsmålet højt for eleven, og find den del af historien, det handler om. Så er der kun et par linjer at lede i.', 'G2-269': 'Dæk alt til undtagen to sætninger. »Står det her?« Flyt papiret, til svaret dukker op.',
  'G2-270': 'Lad eleven fortælle historien med egne ord. Så kommer svaret ofte af sig selv.', 'G2-271': 'Er der flere svar at vælge mellem, så stryg først det, der helt sikkert ikke passer.', 'G2-272': 'Læs en bid højt for eleven, og lad eleven læse den næste. Stil spørgsmålet lige efter den rigtige bid.',
  'G2-273': 'Lad eleven lægge en finger på spørgsmålet og en på linjen i teksten og sige begge dele højt.', 'G1-504': 'Læs den sætning op, hvor svaret står, og stil spørgsmålet igen. Et kort svar er nok.' }[t]);
add('2:read-and-answer', 'G1-505', '»Står det i teksten, eller står det der ikke? I dag skal I være helt sikre.«',
  'Sig to sætninger om lokalet, en rigtig og en forkert, og lad eleverne sige, hvilken der er hvad. Læs så teksten højt. Tag den første sætning sammen, og find det sted, der viser det.',
  'Læs sætningen, og læs så den linje, der handler om det samme. Er de to enige? Står der noget andet, er sætningen forkert.');
add('2:fairy-tale-features', 'G2-666', '»Hvordan kan man vide, at noget er et eventyr? Der er spor at gå efter.«',
  'Lad eleverne nævne eventyr, de kender, og spørg, hvad der er i dem, som ikke findes i virkeligheden. Skriv tre ting op. Læs så teksten på arket højt, og find det første spor sammen.',
  'Spørg: »Kunne det ske her på skolen i morgen?« Hvis ikke, er det et godt spor.');
add('2:two-versions-of-a-tale', 'G2-889', '»Det samme eventyr kan fortælles på to måder. Er det så det samme?«',
  'Læs den ene udgave højt, og lad en elev, der har lyst, læse den anden. »Hvad lagde I mærke til?« Hør tre svar. Så arbejder eleverne to og to med opgaverne.',
  'Tag én ting ad gangen, for eksempel et dyr eller en ting, og find den i begge udgaver. Læs de to steder lige efter hinanden.');
add('2:describe-a-character', 'G2-734', '»Hvordan ser en person ud, og hvordan er personen? Det er to forskellige ting.«',
  'Skriv to sætninger: »Han har et langt skæg.« »Han glemmer altid sine nøgler.« Hvilken fortæller, hvordan han ser ud, og hvilken fortæller, hvordan han er? Tag så den første opgave sammen.',
  'Kan man se det på et foto? Så er det, hvordan personen ser ud. Hvis ikke, er det, hvordan personen er.');
add('2:words-do-something', 'G2-181', '»Ord kan gøre en dag bedre eller værre. I dag undersøger vi, hvad de gør.«',
  'Sig: »Luk døren!« og så: »Vil du lukke døren?« Hvad er forskellen? Beskeden er den samme. Læs så den første opgave sammen, og hør to forslag.',
  'Lad eleven sige sætningen højt, som om nogen sagde den til en figur i en bog. Bliver figuren glad eller ked af det?');
add('2:polite-requests', 'G2-659', '»Man kan spørge venligt og stadig være helt tydelig. Det øver vi i dag.«',
  'Spil to roller med dig selv: »Giv mig viskelæderet!« og »Må jeg låne dit viskelæder?« Eleverne siger, hvilken der virker bedst. Læs den første opgave sammen, og prøv svarene højt.',
  'Lad eleven sige sætningen med stemmen, sådan som sætningen nok skal lyde. Mangler der et venligt ord, så prøv »må jeg« eller »vil du«.');
add('2:synonyms', 'G2-358', '»Nogle ord betyder næsten det samme. Så kan man vælge det, man bedst kan lide.«',
  'Skriv »venlig« på tavlen, og find sammen et ord til: »flink«, »rar«. Læs så det første store ord på arket. Hvilket af ordene under det kunne man sige i stedet?',
  'Sæt det store ord ind i en sætning, og byt det ud med hvert af de andre. Kun ét af dem siger det samme.');
add('2:synonyms', 'G2-373', '»Hvert ord har en makker, der betyder det samme. Find makkeren på den anden side.«',
  'Læs begge rækker højt. Tag det første par sammen, og træk stregen. Så finder eleverne de par, de er sikre på, og gemmer de svære til sidst.',
  'Kender eleven ikke ordet, så brug det i en sætning. Når de lette par er fundet, er der færre at vælge mellem.');
add('2:synonyms~doing-stage', 'G2-374', '»Siger, siger, siger … Det bliver kedeligt i en historie. Der findes bedre ord.«',
  'Sig »Kom herhen« på tre måder: hviskende, råbende og syngende. Hvad gjorde stemmen? Skriv hvisker, råber og synger. Læs så ordene i taleboblen, og tag den første sætning sammen.',
  'Læs det, personen siger, højt med den stemme, det skal have. Hvad gjorde du med stemmen? Se, om ordet står i taleboblen.');
add('2:two-meanings-in-sentences', 'G2-724', '»Ét ord, to ting. Hvordan ved man, hvilken det er?«',
  'Skriv »Jeg syr med en nål.« og »Træet taber en nål.« Tegn begge slags nåle. Det er resten af sætningen, der hjælper. Læs så den første opgave sammen.',
  'Læs hele sætningen, og spørg: »Hvad handler den om?« Prøv så hver af betydningerne. Den ene bliver noget vrøvl.');
add('2:poem-parts', 'G2-674', '»Et digt har linjer og vers, og somme tider rimer det. Vi læser det først, bare fordi det lyder godt.«',
  'Læs digtet højt to gange, anden gang med hele klassen. Peg på en linje og på et vers, og vis luften imellem. Tag så den første opgave sammen.',
  'Læs to linjer højt, og hold lidt på det sidste ord i hver. Lyder de ens til sidst? Så rimer de.');
add('2:rhyme-repeat-and-beat', 'G2-768', '»Dette digt vil gerne høres. Klap med, mens vi læser det.«',
  'Læs digtet højt, og klap takten stille på lårene. Læs det igen, og lad alle være med. Find så sammen det sidste ord i de to første linjer, før eleverne går i gang.',
  'Sig ordet højt, og sig så det sidste ord i de andre linjer. Det, der klinger ens, er rimet.');
add('2:text-features', 'G2-738', '»En fagbog læser man ikke fra ende til anden. Man slår op.«',
  'Vis en fagbog fra klassen, hvis der er en: Hvor står indholdet, og hvor finder man sidetallene? Læs så listen på arket højt sammen, og find den første side.',
  'Læs spørgsmålet, og sæt streg under det vigtigste ord. Led efter det ord i listen, og følg linjen ud til tallet.');
add('2:steps-in-order', 'G2-740', '»En opskrift er kun god, når trinnene kommer i den rigtige orden.«',
  'Spørg: »Hvad gør man først, når man skal børste tænder?« Tag tre trin. Læs så opskriften på arket, og se på billederne sammen. Der er ikke tid til at lave den i timen; det kan klassen gøre en anden dag.',
  'Peg på et billede, og spørg: »Hvad er der sket her, som ikke var sket før?« Find sætningen, der siger det.');
add('2:short-message', 'G2-009', '»En god besked er kort, men den, der får den, skal vide alt, hvad der er vigtigt.«',
  'Skriv på tavlen: »Husk det til i morgen!« Hvad mangler? Hvem skriver, og hvad skal man huske? Læs så beskeden på arket sammen, og find ud af, hvem den er til.',
  'Spørg som den, der får beskeden: »Hvem? Hvad? Hvornår?« Det, der ikke er svar på, mangler.');

// --- lyde og stavning
add('2:short-or-long-vowel', 'G2-703', '»Nogle vokaler er lange, og nogle er korte. Man kan høre det, når man strækker ordet.«',
  'Sig »ske«, og stræk armene ud. Sig »hop«, og knyt hånden. Find de to tegn på arket, stregen og prikken, og tag det første ord sammen.',
  'Sig ordet på begge måder, først langt og så kort. Kun den ene måde bliver til et ord, man kender.');
add('2:spelling-rules', 'G2-704', '»Én eller to? Det kan øret fortælle, når I lytter efter vokalen.«',
  'Læs eller sig reglen: Er vokalen kort, og kommer der en vokal bagefter, skriver vi to ens. Skriv »rotte« og »pude«, og lyt til begge. Tag så den første opgave sammen.',
  'Lad eleven sige ordet, mens en finger følger vokalen. Stopper den hurtigt, er den kort. Så skal der tit to ens konsonanter.');
add('2:spelling-rules', 'G2-705', '»Efter en kort vokal kommer der ofte to konsonanter. Somme tider er de ens, somme tider er de forskellige.«',
  'Sig »bukke« og »folk« langsomt. I det ene ord hører man én lyd efter vokalen, i det andet hører man to. Tag den første opgave sammen.',
  'Sig ordet langsomt, og tæl lydene efter vokalen. To forskellige lyde giver to forskellige bogstaver, og så skal ingen af dem skrives dobbelt.');
add('2:vowel-length-word-pairs', 'G2-706', '»To ord ligner hinanden meget. Kun ét bogstav skiller dem, men de betyder noget helt andet.«',
  'Skriv »hvæse« og »hvæsse« på tavlen, og sig dem. Et vredt dyr hvæser. Skal noget være skarpt, hvæsser man det. Hvad er forskellen på lyden? Læs så det første par på arket i kor, og tag den første opgave sammen.',
  'Læs sætningen med begge ord. Det ene bliver mærkeligt. Se så godt på ordet, der passede: Er der én konsonant eller to?');
add('2:m-or-mm', 'G2-708', '»Et kort ord kan vokse. Så får det tit et bogstav mere, end man lige tror.«',
  'Skriv »hop« og så »hoppe«. Hvad skete der med p? Der kom en vokal efter, og så skriver vi to. Læs den første opgave sammen.',
  'Sig det lange ord. Er vokalen stadig kort, skal konsonanten skrives to gange. Sidst i ordet står der kun én.');
add('2:hv-words', 'G2-176', '»Et bogstav, man ikke hører, skal man huske med øjnene. Det gælder h foran v.«',
  'Skriv »hvis« på tavlen. Sig det. Hørte I et h? Alle skriver ordet i luften og siger det h, der er stumt, helt lydløst. Tag så den første opgave sammen.',
  'Mange af spørgeordene begynder med hv. Er ordet et spørgsmål, så prøv med h først. Ellers skriver eleven begge udgaver og ser efter.');
add('2:j-sound', 'G2-722', '»Den samme lyd, men nogle ord har et stumt h foran. Dem skal vi lære at genkende.«',
  'Skriv »hjælm«. Sig det. Hvad hører I først? Hvad ser I først? Det h kan kun øjet finde. Læs de første ord på arket i kor, og se godt på begyndelsen.',
  'Lad eleven skrive ordet med og uden h på et løst ark og vælge det, der ser rigtigt ud. De fleste ord har kun j.');
add('2:silent-letters', 'G2-872', '»Somme tider står der et d, som ingen kan høre. I dag leder vi efter det.«',
  'Skriv »mund« på tavlen. Sig det, og sæt streg under det bogstav, som ikke kunne høres. Sig så »dyne«; her høres det godt. Tag den første opgave sammen.',
  'Lad eleven sige ordet højt og pege på et bogstav for hver lyd. Bliver der et d tilovers, er det stumt.');
add('2:silent-t-and-g', 'G2-177', '»Bogstavet g er tit stille midt i et ord eller til sidst. Vi skriver det alligevel.«',
  'Skriv »syg« på tavlen, og læs det, som I siger det. Hvor blev g af? Læs så de første ord på arket sammen, og find det bogstav, der er stille.',
  'Lad eleven læse ordet højt, præcis som det står, med alle bogstaverne. Det lyder sjovt, og så er det lettere at huske.');
add('2:ei-sound-eg-egn', 'G2-178', '»Lyden i nej kan skrives på flere måder. Øret kan ikke vælge, så øjnene må hjælpe.«',
  'Skriv ej, eg og ig på tavlen. Sig nej, jeg og mig, og lad eleverne pege på den rigtige. Læs ordene i den første opgave sammen, og find lyden i hvert.',
  'Skriv ordet med de tre måder under hinanden, og lad eleven pege på den, der ser kendt ud. Eleven kan også lede efter ordet på arket.');
add('2:short-o-for-aa', 'G2-179', '»Vi hører å, men somme tider skriver vi o. Hvornår gør vi det?«',
  'Skriv »flot« og »kåbe«. Sig dem, og lyt: Er vokalen kort eller lang? Når den er kort, skriver vi tit o. Når den er lang, skriver vi tit å. Tag den første opgave sammen.',
  'Lad eleven strække vokalen. Kan den ikke strækkes, uden at ordet bliver mærkeligt, så prøv med o.');
add('2:sj-sound', 'G2-720', '»Den samme lyd kan skrives med sj og med ch. Der er ingen regel, så vi hjælper hinanden med at huske.«',
  'Skriv sj og ch på tavlen. Læs de ord, der står øverst på arket, i kor, og find de bogstaver, der giver lyden. Tag så den første opgave sammen. Beder arket om en diktat, står ordene på facitsiden.',
  'Skriv ordet på begge måder, og lad eleven vælge. De ord, der er forkerte første gang, skriver den på en lille seddel til at øve.');
add('2:one-sound-several-spellings', 'G2-051', '»Den korte vokal driller. Vi hører ét og skriver noget andet.«',
  'Skriv »vinter« på tavlen, og sig det. Det lyder næsten som e, men der står i. Læs den første opgave sammen, og sig ordet tydeligt. Beder arket om en diktat, står ordene på facitsiden.',
  'Lad eleven skrive ordet med to forskellige vokaler og se på dem. Hvilket har den set i en bog?');
add('2:spell-frequent-words', 'G2-921', '»Disse ord er med i næsten alle historier. Når de sidder fast, bliver det lettere at skrive.«',
  'Skriv »mange« på tavlen. Alle ser på det, lukker øjnene, staver det for sig selv og ser efter. Læs så ordene på arket i kor, og begynd på den første opgave.',
  'Læs, dæk til, skriv og se efter. Tag ét ord ad gangen, og vælg hellere tre ord, der bliver husket, end alle på én gang.');
add('2:compound-or-two-words', 'G2-001', '»Ét mellemrum kan ændre alt. Hør selv.«',
  'Skriv »en lang bold« og »langbold«, og læs dem højt. Det første er en bold, der er lang. Det andet er en leg, og det siges uden pause, så det er ét ord. Tag så den første opgave sammen.',
  'Lad eleven sige det højt. Er der en pause midt i? Så er det to ord. Er der ingen, skrives det sammen.');
add('1:root-words', 'G1-397', '»Lange ord har tit et lille ord indeni. Det er deres familie.«',
  'Skriv »havemand« på tavlen, og find det lille ord, der er i det. Se så på det første billede på arket. Sig ordet, og led efter det i de lange ord ovenover.',
  'Skriv det lille ord på et løst ark, og hold det op under hvert af de lange ord. Står bogstaverne der i samme orden?');

// --- skrive og sprog
const STAV6 = 'Kender eleven ikke billedet, siger du ordet. Sig det langsomt, så eleven kan skrive én lyd ad gangen.';
add('1:spell-picture-words', 'G1-303', '»Hvert felt venter på ét bogstav. Det første har I fået forærende.«',
  'Sæt ord på alle billederne sammen. Tag det første: Sig ordet, tæl felterne, og skriv ét bogstav i hvert. Så arbejder eleverne selv og tjekker med en makker.', STAV6);
add('1:unscramble-sentence', 'G1-302', '»Ordene er faldet ned ad en trappe og ligger hulter til bulter. Kan I rejse sætningen op igen?«',
  'Skriv tre ord i forkert orden: »nu. spiser Vi«. Hvor er begyndelsen? Tegnet viser slutningen. Tag så den første sætning på arket sammen, og skriv den.',
  'Lad eleven skrive ordene på små stykker papir og flytte rundt på dem. Punktummet eller spørgsmålstegnet står ved det sidste ord.');
add('1:unscramble-sentence', 'G1-502', '»Her er halve sætninger. De leder efter den anden halvdel.«',
  'Sig: »Når det regner …«, og lad tre elever gøre den færdig. Læs så den første begyndelse på arket, og prøv den med hver slutning. Kun én giver mening.',
  'Læs begyndelsen og én slutning i ét åndedrag. Lyder det rigtigt? Hvis ikke, så prøv den næste.');
add('2:sentence-boundaries', 'G2-274', '»En sætning har et stort bogstav først og et tegn til sidst. Her er begge dele blevet væk.«',
  'Skriv »vi går hjem nu« på tavlen, og lad eleverne sige, hvad der mangler. Ret det. Kig så på hjælpen øverst på arket, og tag den første sætning sammen.',
  'Lad eleven læse sætningen højt og pege på det første ord og det sidste ord. Det er der, der skal rettes noget. Er der et navn, skal det også have stort.');
add('2:sentence-boundaries', 'G2-307', '»To sætninger er løbet sammen. De vil gerne have luft.«',
  'Skriv »solen skinner vi går ud« på tavlen. Læs det i ét åndedrag. Hvor er der brug for en pause? Sæt tegnet og det store bogstav. Tag så den første opgave sammen.',
  'Lad eleven læse højt og stoppe, når noget nyt begynder. Dér sætter den en lille streg, før sætningerne bliver skrevet.');
add('2:sentence-boundaries', 'G2-281', '»Er det noget, vi fortæller, eller noget, vi spørger om? Tegnet til sidst skal passe.«',
  'Sig »Bussen kommer nu« og »Hvornår kommer bussen«. Eleverne tegner et punktum eller et spørgsmålstegn i luften. Tag så den første sætning på arket sammen.',
  'Lad eleven læse sætningen højt. Kan man svare på den? Så skal der et spørgsmålstegn.');
add('2:sentence-boundaries', 'G2-311', '»Her gemmer der sig to sætninger på én linje, og de skal have hvert sit tegn.«',
  'Skriv »hvad er klokken vi skal spise« på tavlen. Del den sammen, og find de to tegn. Tag så den første opgave på arket, og læs de to sætninger højt bagefter.',
  'Lad eleven finde den første sætning og sætte streg efter den. Så er der kun én tilbage at tænke på.');
add('2:sentence-types', 'G2-725', '»Punktum, spørgsmålstegn eller udråbstegn? Prøv med stemmen.«',
  'Sig »Det sner« på tre måder: som en, der fortæller, som en, der spørger, og som en, der jubler. Eleverne siger, hvilket tegn der passer. Læs så den første opgave sammen.',
  'Lad eleven sige sætningen højt med den stemme, den skal have. Råber man? Spørger man? Eller fortæller man bare?');
add('2:capitals-special-names', 'G2-726', '»Navne skal have stort bogstav. Men hvad er egentlig et navn?«',
  'Skriv »pige« og »Vera«. Det ene er alle piger, det andet er én bestemt. Tag så »Italien« og »italiensk«: Kun landet er et navn. Læs den første opgave sammen.',
  'Spørg: »Er det navnet på ét menneske, ét dyr eller ét sted?« Hvis ja, så stort bogstav. Dage og måneder skriver vi med lille.');
add('2:question-words', 'G2-356', '»Her står svarene, men nogen har glemt at spørge. Hvad var spørgsmålet?«',
  'Sig: »Bogen ligger på hylden.« Hvad kunne man have spurgt om? »Hvor ligger bogen?« Læs så det første svar på arket, og find de ord, der er fremhævet.',
  'Se på de fremhævede ord. Er det en person, en ting, et sted eller et klokkeslæt? Så ved man, om det er hvem, hvad, hvor eller hvornår.');
add('2:question-words', 'G2-357', '»Et billede kan gemme på mange spørgsmål. I dag er det jer, der spørger.«',
  'Se på billedet i et halvt minut uden at sige noget. Stil så ét spørgsmål selv, og lad tre elever stille hver sit. Læs det første ord på linjen, og gør spørgsmålet færdigt sammen.',
  'Lad eleven sige spørgsmålet højt, før det bliver skrevet. Svaret behøver ikke at stå nogen steder; det er spørgsmålet, der tæller.');
add('1:joining-words', 'G1-594', '»Små ord som og, men, for og så er lim. De holder to sætninger sammen.«',
  'Skriv »Suppen er varm, … vi venter lidt.« Prøv de fire ord i hullet, og lyt. Hvilket passer bedst? Tag så den første opgave sammen.',
  'Spørg: »Fortæller den næste del hvorfor, hvad der så sker, eller noget modsat?« Hvorfor er for, det næste er så, og det modsatte er men.');
add('2:expansion-test', 'G2-892', '»En kort sætning kan vokse, når man spørger den om noget.«',
  'Skriv »Fuglen sang.« Spørg: »Hvor?« og skriv sætningen igen med et svar. Spørg så: »Hvornår?« Tag den første opgave på arket sammen.',
  'Stil kun ét spørgsmål ad gangen. Lad eleven sige hele den nye sætning højt, før den bliver skrevet.');
add('2:describe-a-picture', 'G2-299', '»Billedet er fuldt af ting. Vælg det, I synes er mest spændende, og skriv om det.«',
  'Se på billedet sammen, og læs ordene i ordbanken. Lad to og to sige en sætning til hinanden med den første begyndelse. Så skriver alle.',
  'Lad eleven pege på én ting og sige: »Den er …« Det, eleven lige sagde, kan skrives ned. To gode sætninger er bedre end mange halve.');
add('2:describe-a-picture', 'G2-300', '»Bag hvert billede er der en historie. I dag er det jer, der finder den.«',
  'Se på billedet, og spørg: »Hvem kunne komme forbi her, og hvad sker der så?« Hør tre idéer. Læs ordbanken i kor, og lad eleverne skrive deres egen historie.',
  'Lad eleven fortælle dig den første sætning. Skriv det første ord, så er eleven i gang. Stavningen kan vente til bagefter.');
add('2:retell-with-starters', 'G2-378', '»Fire billeder, én historie. Hvad sker der først, og hvad sker der til sidst?«',
  'Lad fire elever sige hver sin sætning, én til hvert billede. Peg på begyndelserne på linjerne, hvis de står der. Så skriver eleverne selv til det første billede.',
  'Dæk de andre billeder til. »Hvad gør personen lige nu?« Lad eleven sige det og skrive det ned.');
add('2:articles-definite-indefinite', 'G2-717', '»En kop kan være hvilken som helst. Koppen er lige netop den dér.«',
  'Hold en taske op, og sig »en taske«. Peg på den, og sig »tasken«. Tag tre ting i lokalet på samme måde. Så er det den første opgave på arket.',
  'Lad eleven pege på billedet og sige: »Se, dér er …« Så kommer endelsen af sig selv. Er eleven i tvivl om en eller et, siger du det rigtige.');
add('2:plural-nouns', 'G2-349', '»Én kage, to kager. Men én sko, to sko. Ordene opfører sig ikke ens.«',
  'Sig »én lampe, to …«, og lad klassen svare. Tag også »én seng« og »én fisk«. Hvad kom der på til sidst? Læs så den første opgave sammen.',
  'Lad eleven sige »to« foran og høre, hvad der kommer. Er dansk ikke elevens første sprog, siger du ordet, og eleven skriver det.');
add('2:compare-with-adjectives', 'G2-718', '»Lang, længere, længst. Ordene vokser, når vi sammenligner.«',
  'Læg tre blyanter på bordet, og sig lang, længere og længst, mens du peger. Tag så »glad«. Læs den første opgave på arket sammen.',
  'Er der to, der sammenlignes, så prøv med -ere. Er det den, der har mest af alle, så prøv med -est.');
add('2:word-classes', 'G2-486', '»En rund bold, men et rundt bord. Hvor kom t’et fra?«',
  'Sig »en hård sten« og »et hårdt bord«, og lad eleverne høre forskellen. Tag to ting i lokalet på samme måde. Så er det den første opgave.',
  'Find først ud af, om det hedder en eller et. Hedder det et, får det andet ord som regel et t til sidst.');
add('2:verb-forms', 'G2-317', '»Udsagnsord skifter tøj, når tiden skifter. I dag danser jeg, i går dansede jeg.«',
  'Sig »nu« og »i går« med »lave«: »Nu laver jeg …«, »I går lavede jeg …« Se så på det første billede på arket, og skriv de former, der mangler, sammen.',
  'Lad eleven begynde med »I går …« og sige sætningen. Nogle ord laver om på hele sig selv, og dem siger du gerne højt.');
add('2:verb-forms', 'G2-334', '»Hvert ord skal finde sig selv i går.«',
  'Sig »Jeg vinker«. Hvad gjorde jeg i går? »Jeg vinkede.« Læs så ordene på arket højt, begge rækker. Tag det første sammen, og træk stregen.',
  'Lad eleven sige »I går …« og selv høre, hvilket ord der kommer. Så leder eleven efter det i højre række.');
add('1:pronouns', 'G1-352', '»I stedet for et navn kan vi sige han, hun eller de. Så slipper vi for at gentage os selv.«',
  'Se på det første billede, og læs navnet eller navnene. Er det én eller to? Hvad kan vi sige i stedet? Eleverne siger det i en hel sætning: »Hun smiler.«',
  'Er der to navne, er svaret de. Er der ét navn, læser du det højt og ser på billedet sammen med eleven.');
add('2:pronouns', 'G2-354', '»Hvis er det? Er det hans, hendes eller deres?«',
  'Læg en blyant på bordet, og sig: »Det er Karls blyant. Det er hans.« Så læser I den første opgave på arket sammen. Hvem ejer tingen, og er det én eller to?',
  'Spørg: »Er det én eller to, der ejer den?« Er det to, er svaret deres. Kender eleven ikke navnet, siger du, om det er en han eller en hun.');
add('1:alphabetical-order', 'G1-262', '»En ordbog er let at finde rundt i, fordi ordene følger alfabetet. Det gør jeres ord også om lidt.«',
  'Skriv »sofa«, »dyne« og »lås« på tavlen. Hvilket kommer først i alfabetet? Se på alfabetet på arket, og skriv 1, 2 og 3. Tag så de første kort sammen.',
  'Lad eleven sætte ring om det første bogstav i hvert ord og finde dem i alfabetet. Det, der står længst til venstre, får nummer 1.');
add('2:copy-correctly', 'G2-642', '»At skrive af lyder let. Det er det ikke, når man kun må kigge én gang.«',
  'Skriv »en varm kop te« på tavlen. Læs det, visk det ud, og lad alle skrive det. Vis det igen, og sammenlign. Så gør eleverne det samme med linjerne på arket.',
  'Lad eleven tage to ord ad gangen. Eleven må gerne kigge igen; det vigtige er at se efter bagefter.');
add('2:spoken-and-written-language', 'G2-729', '»Vi siger ikke altid ordene, som de staves. Hør godt efter, og ret det, så det kan stå i en bog.«',
  'Skriv »de« på tavlen, og sig det, som I siger det. Er der nogen, der siger det anderledes? Alle måder er rigtige at tale på, men vi skriver det ens. Tag så den første opgave sammen.',
  'Lad eleven læse sætningen højt, som den lyder. »Hvordan har du set det ord i en bog?« Skriv begge måder, og vælg.');
add('2:write-an-instruction', 'G2-741', '»Læs! Klip! Hæld! Det første ord siger, hvad man skal gøre.«',
  'Giv klassen en opskrift på at rejse sig: »Skub stolen ud. Rejs dig. Ret ryggen.« Hvilke ord siger, hvad man skal gøre? Læs så den første opgave sammen.',
  'Lad eleven vise med hænderne, hvad man gør. Det ord, der passer til bevægelsen, er det, eleven leder efter.');

// --- de rolige ark i kredsen og til sidst
add('1:opposites', 'G1-337', '»Pas på! Et af ordene betyder det modsatte, og et andet kan betyde det samme. Lad jer ikke narre.«',
  'Sig »ung«. Hvad er det modsatte? Hvad betyder næsten det samme? Tag så det første ord på arket sammen.', 'Sæt »ikke« foran ordet, og sig, hvad det så er. Det er ofte det modsatte.');
add('1:opposites', 'G1-336', '»Ordene leder efter deres modsætning. Find dem to og to.«',
  'Læs alle ordene højt i kor. Find et par sammen, og skriv det på den første linje.', 'Tag ét ord, og spørg: »Hvad er det modsatte?« Led så efter det ord. Streg parrene ud, når de er brugt.');
add('1:opposites', 'G1-335', '»Når noget ikke er det ene, er det tit det modsatte.«',
  'Sig: »Bolden er ikke firkantet. Den er …« Lad klassen svare. Læs så den første sætning på arket sammen.', 'Dæk alt til undtagen ordet efter »ikke«. »Hvad er det modsatte af det?«');
add('1:opposites', 'G1-307', '»Hvert ord har en modsætning. Hvem finder den?«',
  'Sig »ny« og »gammel«, og lad eleverne vise det med kroppen. Læs så opgaven på arket, og tag den første sammen.', 'Brug ordet i en lille sætning, og spørg: »Og hvis det var lige omvendt?«');
add('2:find-differences', 'G2-388', '»De to billeder i et par ligner hinanden, men der er noget galt. Hvem har skarpe øjne?«',
  'Læs på arket, hvor mange forskelle I skal finde. Find den første sammen, sæt ring om den, og sæt kryds i en boks.', 'Dæk til, så kun et hjørne kan ses på begge billeder. Flyt papiret lidt ad gangen.');
add('2:find-differences', 'G2-389', '»Se på det ene billede, så på det andet, og tilbage igen. Hvad har ændret sig?«',
  'Læs overskriften og opgaven sammen. Find den første forskel i fællesskab, og skriv sætningen på tavlen med ordene fra de to rammer. Så leder og skriver alle stille.', 'Vælg én ting ad gangen: først farverne, så det, der er blevet væk, og så det, der er vendt.');
add('1:shades-of-meaning', 'G1-396', '»Lunt, varmt, brændende. Det er næsten det samme, men ikke lige stærkt.«',
  'Sig de tre ord: »lunt, varmt, brændende«, og lad eleverne vise styrken med hænderne. Læs så den første række på arket, og sæt tal på sammen.', 'Find først det stærkeste ord. Så er der kun to tilbage.');
add('1:synonyms', 'G1-395', '»To af ordene under billedet betyder det samme. Find begge to.«',
  'Se på det første billede, og læs ordene under det i kor. Hvilke to passer til billedet? Sæt ring om dem sammen.', 'Læs ordene ét ad gangen, og spørg: »Passer det til billedet?« To af dem gør.');
add('K:pre-writing-strokes', 'G1-429', '»I dag får blyanten ro på. Følg stregerne langsomt, så kommer billedet frem.«',
  'Se på billedet, og læs overskriften. Tegn i luften først. Så tegner alle efter stregerne, også de små.', 'Lad eleven tegne et lille stykke ad gangen og løfte blyanten, når hånden bliver træt.');
add('K:pre-writing-strokes', 'G1-431', '»Først følger I stregerne. Bagefter bestemmer I selv, hvad der mangler på billedet.«',
  'Læs overskriften sammen: Den spørger om noget. Hør tre idéer. Så tegner alle efter stregerne og finder deres eget svar.', 'Lad eleven sige sin idé højt, før tegningen begynder. Alle svar er gode, når de kan ses på billedet.');
add('K:pre-writing-strokes', 'G1-433', '»Nogen gemmer sig på billedet. Når I har fundet dem, tegner I efter stregerne.«',
  'Læs på arket, hvor mange I skal finde. Peg på den første sammen, og tegn efter den.', 'Dæk halvdelen af billedet til, og led kun i den anden halvdel.');
add('1:syllables-split', 'G1-305', '»Klap ordene, og tegn en bue for hvert klap.«',
  'Klap »lærer«: to klap. Tegn to buer på tavlen under ordet. Så siger I det første ord på arket og gør det samme.', 'Lad eleven klappe ordet på bordet, mens du tegner en prik for hvert klap. Så skal buerne bare passe til prikkerne.');
add('1:syllables-split', 'G1-327', '»Stavelserne er blandet sammen. Læs dem højt, og byt om, til I hører et ord.«',
  'Skriv »ge« og »vin« på tavlen, og læs dem i den orden: »gevin«. Det er ikke et ord. Byt om, og læs igen: »vinge«. Tag så det første ord på arket.', 'Skriv stavelserne på små stykker papir, og flyt rundt på dem.');
add('2:drawing', 'G2-390', '»Først tegner I, trin for trin. Bagefter fortæller I om tegningen med ord.«',
  'Se på trinnene sammen. Tegn det første på tavlen, mens eleverne tegner med. Giv dem to minutter til sidst til at skrive.', 'Tegn kun det nye, der er kommet på i hvert trin. En tegning, der bliver anderledes, er også god.');
add('2:drawing', 'G2-391', '»I dag tegner I noget, I ikke må se på imens. Så husk godt!«',
  'Se på billedet i et halvt minut. Hvor mange dele er der? Fold papiret, som der står på arket, og tegn. Kig først, når I er færdige.', 'Lad eleven kigge én gang til og sige tre ting højt om billedet, før tegningen fortsætter.');
const FARV = [['G1-409', '»Der er to sætninger i hvert felt. Læs begge, før I tager en farve.«', 'Læs den første sætning sammen: Hvor mange, hvad og hvilken farve? Farv det, og læs så den næste.', 'Lad eleven sætte en lille prik ved de billeder, der skal farves, og tælle prikkerne.'],
  ['G1-410', '»Alt ligger hulter til bulter. Find det, sætningen beder om, og farv kun det.«', 'Læs den første sætning i kor, og peg på de rigtige billeder, før nogen farver.', 'Lad eleven lede efter én slags ting ad gangen og sætte en prik ved hver.'],
  ['G1-411', '»Pas på! Der er flere billeder, end I skal bruge. Tallet bestemmer.«', 'Læs den første sætning, og find tallet. Tæl højt sammen, mens I peger, og stop i tide.', 'Lad eleven skrive tallet ved siden af og sætte et lille mærke, hver gang et billede er farvet.'],
  ['G1-251', '»Fire sætninger og fire farver. Den, der læser godt, farver rigtigt.«', 'Find farverne øverst, og læs ordene. Læs så den første sætning sammen, og farv det, der står.', 'Læs sætningen højt, og lad eleven pege på tallet, på tingen og på farven.'],
  ['G1-252', '»Seks sætninger venter. Læs dem roligt, og farv kun det, de siger.«', 'Læs den første sætning sammen, og find farven øverst på arket. Så arbejder alle i ro.', 'Tag én sætning ad gangen, og dæk de andre til. Det er helt i orden ikke at nå dem alle.']];
for (const [t, a, b, c] of FARV) add('1:read-and-follow', t, a, b, c);

const { T: WEEKS, SPARE, LESSONS } = require('../lists/sub-pool.da-lit-2.js');
const packs = (type) => WEEKS.filter(([, a, b], i) => [a, b, ...SPARE[i]].includes(type)).map(([w]) => 'dadan2-skoleuge-' + w).concat(Object.entries(LESSONS).filter(([, v]) => v.some((x) => x[3] === type)).map(([k]) => 'dadan2-' + k));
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
