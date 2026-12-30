'use strict';
/**
 * Danish substitute lessons (vikartimer), natur/teknologi and historie, kristendom og samfund, 1. klasse: the texts by worksheet type (da-units-world-1, 2026-12-29). Every text is true of ALL pages of
 * its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as du; » … « is what is said to the class. Nobody is asked about home, family, faith or feelings;
 * nothing is tasted, nobody leaves the room. The calm drawing, maze and number sheets keep the texts of dansk and matematik. Merged by apply-texts.js.
 */
const T = {}, add = (point, type, say, first, stuck) => { T[type] = [point, { say, first, stuck }]; };

// --- natur/teknologi: known from børnehaveklassen
add('K:living-nonliving', 'K-201',
  '»Noget lever, og noget lever ikke. Se på hvert billede, og tegn en streg til den rigtige gruppe.«',
  'Peg på et vindue, en plante i vindueskarmen eller et træ udenfor og på en stol. »Hvad af det her kan vokse?« Skriv tre spørgsmål på tavlen med små tegninger: Vokser det? Skal det bruge vand? Kan det få unger eller frø? Prøv dem på stolen sammen.',
  'Stil de tre spørgsmål fra tavlen om billedet, ét ad gangen. En bil kan køre, men den vokser ikke.');
add('K:natural-made', 'K-214',
  '»Kommer tingen fra naturen, eller er den lavet af mennesker? Tegn en streg til den rigtige gruppe.«',
  'Læg en blyant frem, og peg på et træ udenfor: »Træet er vokset op af jorden. Hvad er der sket, før det blev til en blyant?« Sig så fem ting: vinden, en trappe, en myre, en vante, regnen. Er tingen fra naturen, bølger armene; er den lavet af mennesker, hamrer eleverne i luften.',
  'Spørg: »Kunne man finde den i en skov, hvor der aldrig har været et menneske?«');
add('K:seasons', 'K-322',
  '»Der er fire årstider. Se efter ledetråde i billedet: vejret, træet, tøjet. Hvilken årstid er det?«',
  'Sig årstiderne i kor, og lav en bevægelse til hver: ryst af kulde, åbn hænderne som en knop, tør panden, lad hænderne dale som blade. Sig så: »Jeg har stråhat på og bader.« Klassen viser bevægelsen. Læs de fire ord på arket.',
  'Dæk alle billeder undtagen ét. »Er træet bart, grønt eller farvet?« Sig så årstiderne i rækkefølge, og stop ved den, der passer.');
add('K:human-body', 'K-354',
  '»Læs et ord i ordkassen, og rør ved den del på dig selv. Find så den linje, der peger på den, og skriv ordet.«',
  'Alle rejser sig. Sig en del af kroppen, og lad klassen røre ved den på sig selv: øre, skulder, knæ. Bliv ved, til det går hurtigt. Læs så ordkassen højt sammen, før blyanterne kommer frem.',
  'Læs ét ord for eleven, og lad ham eller hende pege på sig selv og så på tegningen. Skriv ordet af bogstav for bogstav.');
add('K:five-senses', 'K-355',
  '»Hvad bruger du mest her: øjne, ører, næse, tunge eller hænder? Tegn en streg til den del af kroppen.«',
  'Lav en lyd bag ryggen, for eksempel med et nøglebundt. »Hvad brugte I nu?« Hold så noget op uden at sige et ord. »Og nu?« Mange ting kan man bruge flere sanser til. På arket vælger vi den, der passer bedst til billedet.',
  'Lad eleven lade, som om han eller hun gør det, der er på billedet. Hvor på kroppen mærkes det først?');
add('K:animal-babies', 'K-205',
  '»Hvert voksent dyr har mistet sin unge. Hvem hører sammen? Tegn stregerne.«',
  'Leg dyr: Du siger »hund«, og klassen siger, hvad ungen hedder. Tag kat, ræv og and bagefter. Nogle unger ligner den voksne, andre ser helt anderledes ud, til de er store. Se på det første dyr på arket, og find ungen sammen.',
  'Se på ét kendetegn ad gangen: ørerne, næbbet, benene. Tag de lette par først. Den unge, der er tilbage, hører til den voksne, der er tilbage.');
add('K:plant-needs', 'K-376',
  '»En plante skal bruge vand og lys for at vokse. Find den ene plante i hver række, der får begge dele.«',
  'Spil en plante: Sæt dig på hug som et frø. »Giv mig vand!« Klassen lader, som om den vander. »Giv mig lys!« Klassen viser solen med armene. Nu vokser du op. Hvad sker der, hvis den ene ting mangler? Synk sammen, og lad klassen svare.',
  'Læg to fingre på billedet: »Får den vand? Får den lys?« Er der nej til bare ét, er det ikke den.');
add('K:from-the-farm-not-the-factory', 'K-094',
  '»Mælken skal helt fra koen til køleskabet. Hvad sker først? Skriv tal under billederne. Bagefter finder du den mad, der er lavet af mælk.«',
  'Fortæl med hænderne, og lad klassen gøre det efter: Koen æder græs, den bliver malket, mælken kører til mejeriet i en tankbil, den kommer i kartoner, den står i butikken, og den bliver drukket. Fortæl det så forkert. Klassen siger stop, når noget er galt.',
  'Find det billede, der må være først, og det, der må være sidst. De to andre skal ind imellem.');
add('K:seasons', 'K-207',
  '»Hvornår har man det her på: om sommeren eller om vinteren? Tegn en streg til den rigtige gruppe.«',
  'Sig et stykke tøj, for eksempel vanter. Er det til vinter, ryster alle af kulde. Er det til sommer, vifter de sig. Hvad med en trøje? Den kan bruges næsten hele året, så dér må man give en grund.',
  'Spørg: »Hvilken del af kroppen er til at varme, når man har det på?« Er svaret »ingen«, er det nok til sommeren.');
add('K:weather-temperature', 'K-211',
  '»Er det varmt eller koldt? Tegn en streg fra billedet til den rigtige gruppe.«',
  'Sig en ting, og lad klassen vise den med kroppen: Ved en snebold ryster man, ved suppe puster man. Lad eleverne finde på tre ting mere. Læs de to ord på arket, før I begynder.',
  'Spørg: »Hvis du holdt hånden tæt på, hvad ville du så mærke?« Er eleven i tvivl, begynder I med det billede, han eller hun er helt sikker på.');

// --- natur/teknologi: 1. klasse
add('1:migrating-birds', 'G1-952',
  '»Nogle fugle flyver til varmere lande om efteråret. Andre bliver her. Hvad gør den her fugl?«',
  'Ved vinduet er det Danmark, ved døren er det varmere lande. Fortæl om svalen, der fanger insekter i luften: »Hvor skal den hen, når der ikke er flere insekter?« Alle peger. Fasanen finder frø hele vinteren og bliver. Prøv så den første fugl på arket sammen.',
  'Læs fuglens navn højt, og spørg: »Hvad lever den af? Kan den finde det i sneen?«');
add('1:tree-parts', 'G1-754',
  '»Et træ har dele, som hver har noget at lave. Se på træet på arket, og find delene.«',
  'Alle er træer: Fødderne er rødder, kroppen er stamme, armene er grene, og det hele deroppe hedder kronen. Sig: »Vis mig stammen!« Tegn så et enkelt træ på tavlen, og lad eleverne sætte navn på delene. Hvad er forskellen på en nål og et blad? Læs bogstaverne ved tegningen på arket sammen.',
  'Lad eleven stille sig som træet og pege på den samme del på sig selv. Så er det lettere at finde den på tegningen.');
add('1:body-parts', 'G1-356',
  '»Find det tal, der peger på kroppen. Hvad hedder den del? Skriv ét bogstav i hvert felt.«',
  'Leg »Kongen befaler« med kroppens dele: Klassen gør det kun, når du siger »Kongen befaler« først. Brug ord som tinding, hofte og hæl. Skriv så ét af ordene på tavlen med en firkant om hvert bogstav, og tæl firkanterne.',
  'Sig ordet langsomt, og tæl firkanterne. Hvilken lyd hører du først? Skriv den, og gå videre til næste firkant.');
add('1:joints-and-bones', 'G1-065',
  '»Et led er et sted, hvor du kan bøje kroppen. Rør ved dine egne, før du finder dem på tegningen.«',
  'Gå som en robot med stive arme og ben et par skridt. »Hvad er det, jeg ikke kan?« Lad så alle bøje albuer, knæ og fingre og sige ordet. Prøv at klø jer på næsen uden at bøje albuen. Så ved alle, hvad et led er til.',
  'Bøj leddet sammen med eleven, og sig navnet. Følg så linjen på tegningen med en finger fra bogstavet og ind til kroppen.');
add('1:five-senses', 'G1-358',
  '»Hvilken sans bruger du mest her? Sæt ring om den del af kroppen.«',
  'Tegn et øje, et øre, en næse, en tunge og en hånd på tavlen. Sig ting, man kan opleve: torden, røgen fra et bål, et skilt langt væk. Eleverne peger på den tegning, der passer. Er de uenige, må begge give en grund.',
  'Lad eleven lukke øjnene og tænke på billedet. »Hvordan ville du opdage, at det var der?«');
add('1:weather-through-the-seasons', 'G1-162',
  '»Vejret skifter hele året. Se på billederne og graderne. Hvilken årstid passer det til?«',
  'Skriv 0 grader på tavlen: »Når der er nul grader, bliver vand til is.« Skriv så 20 grader: »Så kan man have T-shirt på.« Sig et par tal imellem, og lad klassen vise med armene, hvor varmt de tror, det er. Se bagefter på arket sammen.',
  'Sig årstiderne i rækkefølge, og find den varmeste og den koldeste først. De to andre ligger midt imellem.');
add('1:daylight-hours', 'G1-637',
  '»Solen er oppe længe om sommeren og kort om vinteren. Hver række på arket er et helt døgn. Se på timerne, og sammenlign.«',
  'Lad hånden være solen: Den står op ved den ene væg og går ned ved den anden. Lav en høj, lang bue for sommer og en lav, kort bue for vinter. Døgnet er lige langt, men den lyse del skifter. Farv den første række på arket sammen: Tæl lige så mange felter, som der står timer, og farv dem gule i ét stykke.',
  'Tæl felterne sammen med en finger, og sæt en prik i det sidste. Så er det let at se, hvor farven skal stoppe.');
add('1:day-night-sky', 'G1-636',
  '»Hvad kan man se på himlen om dagen, og hvad kan man bedst se om natten?«',
  'Sluk lyset et øjeblik, og tænd en lille lampe eller en skærm. Kan man se den godt? Tænd så loftslyset igen. »Sådan er det med stjernerne: De er der hele tiden, men om dagen er det for lyst.« Læs den første linje på arket sammen.',
  'Månen kan man tit se om dagen også. Spørg: »Hvornår er den lettest at få øje på?«');
add('1:weather', 'G1-363',
  '»Her er vejret for en hel uge. Læs spørgsmålet, find dagen øverst på arket, og sæt ring om den.«',
  'Sig ugens dage i kor. Skriv så tre dage på tavlen, og tegn et lille vejr under hver: en sky, en sol, en paraply. »Hvilken dag skal man have paraply med?« En elev peger først på vejret og læser så dagen over det. Læs det første spørgsmål på arket sammen.',
  'Læs spørgsmålet højt, og find vejret i rækken øverst. Læg en finger på det, og gå lige op til dagen.');
add('1:sun-earth-moon', 'G1-378',
  '»Solen, Jorden og Månen taler til dig på arket. Læs sætningen, og gæt, hvem der siger det.«',
  'Tre elever er Solen, Jorden og Månen. Solen står stille, Jorden går en stor cirkel, og Månen går rundt om Jorden. Så skifter I. Sig bagefter: »Jeg er en stjerne. Hvem er jeg?« Læs den første sætning på arket sammen.',
  'Læs sætningen højt for eleven. Prøv den så på alle tre: »Passer det på Solen? Passer det på Jorden?«');
add('1:animal-tracks', 'G1-772',
  '»Et spor fortæller, hvem der har gået her. Se på tæerne og på formen, og find dyret.«',
  'Tegn to spor på tavlen: en rund hov og en fod med svømmehud mellem tæerne. »Hvem kan have gået her?« Klassen siger, hvad der er forskelligt. Hesten har én hov på hvert ben, og anden bruger sin fod til at padle med.',
  'Tæl tæerne, og se, om der er en pude under foden. Er sporet delt i to, er tæerne lange og tynde, eller er der to lange og to korte?');
add('1:dress-in-layers', 'G1-042',
  '»På en kold og våd dag har man tøj på i lag. Hvad er inderst, hvad er i midten, og hvad er yderst?«',
  'Tag tøj på uden at have noget i hænderne: først undertrøje, så en varm trøje og til sidst regnjakke. Tag det så på i den forkerte rækkefølge, og lad klassen råbe stop. Hvad sker der, hvis regnjakken er inderst?',
  'Spørg om hvert stykke tøj: »Skal det holde vandet ude, eller skal det holde på varmen?«');
add('1:healthy-habits', 'G1-404',
  '»Bakterier er så små, at man ikke kan se dem. Hvad stopper dem? Sæt ring om billedet.«',
  'Tag på dørhåndtaget, på en stol og på en blyant. »Hvad kan være flyttet med min hånd?« Lad klassen lade, som om de vasker hænder: vand, sæbe, gnide, også om tommelfingrene, skylle og tørre. Tag den første række på arket i fællesskab.',
  'Se på to billeder ad gangen: »Hvor kan bakterierne komme videre til en anden, og hvor bliver de stoppet?«');
add('1:food-groups', 'G1-207',
  '»Maden på arket hører til i fire grupper. Find gruppen, og tegn stregen.«',
  'Læs navnene på grupperne sammen, og tegn fire felter på tavlen. Sig »ærter«, »blomme« og »pasta«, og lad eleverne pege på et felt. Pasta er lavet af korn; det er den gruppe, de fleste glemmer. Der er ikke noget mad, der er forkert at spise.',
  'Spørg: »Hvor kommer det fra: en plante i jorden, et træ, en mark med korn eller et dyr?«');
add('1:plate-model-lunch', 'G1-771',
  '»Tallerkenen har to store dele og en lille. Hvor hører maden til?«',
  'Tegn en rund tallerken på tavlen med to store felter og et lille. I det ene store er der grønt, i det andet rugbrød, kartofler, ris og pasta, og i det lille kød, fisk, æg eller bønner. Sig tre slags mad, og lad klassen pege. Tal ikke om, hvad nogen har med hjemmefra.',
  'Tag én slags mad ad gangen: »Er det grønt? Mætter det som brød? Eller er det fra et dyr?«');
add('1:plant-parts', 'G1-376',
  '»Hver del af planten har et navn og noget at lave. Følg stregen, og skriv, hvad delen hedder.«',
  'Tegn en blomst på tavlen med rod, stængel, blad og blomst. Dæk en del med hånden: »Hvad mangler planten nu?« Uden rod kommer der ikke vand op, og uden blade får den ikke fat i lyset. Læg så en finger på tal 1 på arket, og følg stregen.',
  'Følg stregen med fingeren helt ind til planten, før der skrives. Er delen under jorden, eller er den oppe i lyset?');
add('1:life-cycles', 'G1-377',
  '»Sommerfuglen har været noget helt andet, før den fik vinger. Hvad kom først? Skriv tallene.«',
  'Lav livet med kroppen: Vær et lillebitte æg. Vær en larve, der gumler blade. Stå stille som en puppe. Fold så vingerne ud. Sig ordene højt: æg, larve, puppe, sommerfugl. Gør det igen uden at sige noget.',
  'Find ægget og sommerfuglen først. Hvem har travlt med at spise? Hvem står helt stille?');
add('1:like-parents', 'G1-640',
  '»En unge ligner den voksne, men ikke helt. Hvad er ens, og hvad er forskelligt?«',
  'Tegn en hund og en hvalp på tavlen, så enkelt du kan. Hvad har de begge to? Hvad har kun den ene? Skriv to ord op: ens, forskelligt. Se så på det første dyr på arket, og find ungen sammen. Tal om dyr, ikke om børn og forældre.',
  'Vælg ét sted på dyret, for eksempel ørerne. »Er de ens? Er farven den samme?« Tag så det næste sted.');
add('1:sort-by-property', 'G1-898',
  '»En ting kan være hård eller blød, glat eller ru. Tænk på, hvordan den føles, og sæt ring om ordet.«',
  'Send et stykke stof og en kop rundt. »Tryk på den: Er den blød eller hård?« Stryg så hen over bordet og hen under en sko: glat eller ru? Skriv de fire ord på tavlen med en lille tegning ved siden af.',
  'Find noget i klassen, der ligner tingen på billedet, og mærk på det. Om noget er hårdt, mærker man ved at trykke. Om det er ru, mærker man ved at stryge hen over det.');
add('1:deposit-return', 'G1-012',
  '»På nogle dåser og flasker er der pant. Hvad sker der med dem, når de er tomme?«',
  'Leg pantautomat: En elev er automaten og siger »bip«. Du kommer med en tom flaske og får en »mønt« af papir. Kommer du med en flaske shampoo, siger automaten nej: Der er ikke noget pantmærke. »Hvad bliver den gamle dåse til?« Læs så den første opgave på arket sammen.',
  'Læg en finger på hvert billede, og fortæl, hvad der sker. Er der tal på arket, må man bruge fingre eller klodser til at lægge sammen.');
add('1:hinge-lock-zipper', 'G1-013',
  '»En dør, en lynlås og et låg åbner på hver sin måde. Hvilken del gør det?«',
  'Åbn og luk en skabslåge langsomt, og lad alle se på hængslerne: »Hvad gør, at den kan svinge?« Lyn så et penalhus op og i. Lad eleverne lave bevægelserne med hænderne: dreje, trække, trykke.',
  'Lad eleven lade, som om han eller hun åbner tingen. Hvad gør hånden? Så er det lettere at vælge.');
add('1:sink-float', 'G1-204',
  '»Hvad sker der, hvis man lægger tingen i vand? Tegn en streg til det, du tror.«',
  'Alle er i vandet: Ved ordet »korkprop« lægger de sig med armene oppe, ved ordet »søm« synker de ned på hug. Prøv også med ordene »nøgle« og »træklods«. Det er et gæt, og et gæt må gerne være forkert. Der skal ikke bruges rigtigt vand i dag.',
  'Spørg: »Har du set sådan en i badekarret eller i svømmehallen? Hvad gjorde den?« En stor ting kan godt flyde.');
add('1:animal-classes-coverings', 'G1-201',
  '»Dyrene hører til i tre grupper: pattedyr, fugle og krybdyr. Hvad har dyret på kroppen?«',
  'Skriv de tre navne på tavlen, og tegn pels, en fjer og skæl ved siden af. Sig »hest«, »due« og »hugorm«, og lad klassen pege. Alle fugle har fjer, også dem, der ikke kan flyve. Et pattedyr giver sine unger mælk.',
  'Se på dyrets krop: pels, fjer eller skæl? Er du i tvivl, så spørg: »Drikker ungen mælk hos sin mor?«');
add('1:habitats-needs', 'G1-202',
  '»Bor dyret på land eller i vand? Tegn en streg til det rigtige sted.«',
  'Den ene halvdel af klassen er land, den anden er vand. Sig et dyr, og lad den rigtige halvdel vinke: ko, sild, hare. Et dyr kan bade og alligevel bo på land. Tag så det første dyr på arket.',
  'Spørg: »Hvor sover det? Hvor finder det sin mad?« Har dyret finner, er det en god ledetråd.');
add('1:farm-animal-families', 'G1-014',
  '»På en gård har hannen, hunnen og ungen hver sit navn. Hvem er hvem?«',
  'Tegn tre figurer på tavlen: to store og en lille. Skriv and, andrik og ælling under. Hvem er hvem? Gå så rundt på gården: Du siger en lyd, for eksempel »øf«, og klassen siger, hvilket dyr det er.',
  'Sig navnene højt to gange, og lad eleven gentage. Hvilket af dem er det lille dyr?');
add('1:animal-products', 'G1-751',
  '»Vi får mange ting fra dyr. Hvad kommer fra hvem?«',
  'Leg »Gården giver«: Du siger »gås«, og klassen siger, hvad vi får: dun til dynen. Hvad med geden? Dens mælk kan blive til ost. Tag den første streg på arket sammen.',
  'Begynd med det dyr, eleven kender bedst. Er tingen til at spise, til at drikke eller til at strikke med?');

// --- historie, kristendom og samfund: known from børnehaveklassen
add('K:transport-flying', 'K-210',
  '»Hvor kører, sejler eller flyver den? Tegn en streg til land, vand eller luft.«',
  'Alle rejser sig og er et transportmiddel: tramp for land, ro med armene for vand, bred armene ud for luft. Sig metro, færge og svævefly. Kan eleverne finde på et, som kan være to steder?',
  'Se efter hjul, sejl eller vinger. De fortæller, hvor den hører til.');
add('K:birds-eye-view', 'K-377',
  '»Her er tingene tegnet fra siden. Hvordan ser de ud, hvis du er en fugl og flyver hen over dem?«',
  'Hold en papirkurv eller en limstift frem i øjenhøjde. Vip den så, så klassen ser lige ned i den. »Hvad blev den til?« Tegn begge dele på tavlen: først fra siden, så oppefra. Lad eleverne gætte en ting, du kun tegner oppefra.',
  'Rejs jer, og se lige ned på et penalhus eller en stol. Hvilken form kan man se? Find den form på arket.');
add('K:road-safety', 'K-369',
  '»Se på lyset. Hvad skal man gøre? Sæt ring om det rigtige.«',
  'Leg lyskurv: Hold noget rødt op, og alle står stille. Hold noget grønt op, og alle går på stedet. »Hvad gør I, før I går, selv om der er grønt?« Man ser til begge sider. Læs ordene på arket sammen.',
  'Peg på den lampe, der lyser: Er den øverst eller nederst? Rødt er altid øverst.');
add('K:community-helpers', 'K-213',
  '»Alle har noget, de bruger på arbejdet. Hvem bruger hvad? Tegn stregerne.«',
  'Vis et arbejde uden ord: Klip hår, mal en væg, kør en taxa. Klassen gætter arbejdet og siger, hvad man skal have i hånden. Så prøver to elever. Et job kan være for alle, både mænd og kvinder.',
  'Tag én person ad gangen: »Hvad laver han eller hun hele dagen? Hvad mangler der i hånden?«');
add('K:our-place-long-ago', 'K-105',
  '»Til venstre er tingene, som de så ud, da bedsteforældre var børn. Find det, der bruges til det samme i dag, og tegn en streg.«',
  'Peg på noget i klassen, der er nyt, for eksempel en skærm, og noget, der har været her længe, for eksempel vinduet. Tegn en skrivemaskine på tavlen. »Hvad bruger vi i dag i stedet?« Sig så det samme om det første billede på arket: Hvad er det til?',
  'Spørg: »Hvad gør man med den?« Find så den ting til højre, man gør det samme med.');
add('K:town-and-country', 'K-777',
  '»Noget ser man mest i byen, noget mest på landet og noget begge steder. Se på billedet, og farv den rigtige ring.«',
  'Den ene side af klassen er byen, den anden er landet. Sig en ting, og lad eleverne pege: en metro, en svinestald, en grøft. Så siger du »en bænk«. Dem er der begge steder, og så peger man til begge sider. Det ene er ikke bedre end det andet.',
  'Spørg: »Er der mange huse tæt på hinanden, eller er der meget plads?« Har eleven en god grund, må svaret gerne være anderledes end naboens.');
add('K:long-ago-today', 'K-716',
  '»Hvad brugte man før i tiden, og hvad bruger man nu? Farv ringen under det rigtige billede.«',
  'Vis tre bevægelser: Drej en kaffekværn, pump vand op af en brønd, skriv med en fjerpen. »Hvad er det, jeg gør? Hvad gør man i dag?« Et stearinlys er gammelt og bruges alligevel endnu. Tag det første billede på arket i fællesskab.',
  'Spørg: »Skal den bruge strøm?« Det er en god ledetråd, men den passer ikke hver gang.');
add('K:fair-for-everyone', 'K-721',
  '»Del kiksene på arket, så alle får lige mange. Tegn dem på tallerkenerne.«',
  'Læg seks blyanter på bordet, og bed to elever dele dem. »Én til dig, én til dig …« Har de lige mange? Gem så én, og spørg igen. Det er ting på et bord, vi deler, og ikke noget, eleverne har med hjemmefra.',
  'Tegn én kiks på hver tallerken, og streg den ud på pladen. Bliv ved, til pladen er tom, og tæl så. Klodser må gerne være kiks.');
add('K:helping-others', 'K-786',
  '»Alle på billederne har brug for hjælp. Hvad vil hjælpe? Tegn en streg til det, der passer.«',
  'Spil, at du har så meget i armene, at du ikke kan åbne døren. Vent. Hvad siger en, der gerne vil hjælpe? Øv sætningen sammen: »Skal jeg hjælpe dig?« Man må også svare nej tak. Læs så den første opgave på arket.',
  'Fortæl, hvad der sker på billedet, med to sætninger. »Hvad mangler barnet lige nu?«');

// --- historie, kristendom og samfund: 1. klasse
add('1:rules-in-places', 'G1-653',
  '»På hvert sted er der regler, der gør, at alle kan være der. Hvilken regel passer hvorhen?«',
  'Sig et sted, og lad klassen vise, hvordan man er dér, uden at sige noget: på biblioteket, på fodboldbanen, i en bus. Hvorfor er det ikke ens? Læs den første regel på arket højt, og find stedet sammen.',
  'Spørg: »Hvad kunne gå galt på det sted, hvis der ikke var nogen regel?«');
add('1:everyone-can', 'G1-021',
  '»Lege, farver og job er for alle. Se på billedet, og læs, hvad der sker.«',
  'Vis en ting, man kan øve sig i, for eksempel at fløjte eller binde en sløjfe. »Hvem kan lære det?« Alle, der vil øve sig. Lad to elever vise noget uden ord, og lad klassen gætte det. Læs så den første sætning på arket sammen.',
  'Læs sætningen højt, og find det billede, hvor netop det sker. Hvem det er, har ikke noget at sige.');
add('1:be-seen-in-the-dark', 'G1-758',
  '»I mørke skal bilisten kunne se dig. Hvad gør, at man bliver set?«',
  'Mal et felt gråt på tavlen med kridt eller tusch, og tegn en lille hvid firkant i det. »Hvad ser I først?« En refleks lyser, fordi den kaster bilens lys tilbage. Derfor skal den hænge uden på tøjet. Tag den første opgave på arket sammen. Spørg ikke, hvem der har refleks på.',
  'Lad eleven være bilisten: »Du kører i mørke. Hvad kan lysene ramme, og hvad kan du slet ikke se?«');
add('1:school-play-long-ago', 'G1-658',
  '»For hundrede år siden så skolen anderledes ud. Hvad er fra dengang, og hvad bruger vi nu?«',
  'Leg skole for hundrede år siden i to minutter: Alle rejser sig, når du kommer ind ad døren, og siger godmorgen i kor. Skriv med en finger på en usynlig tavle. »Hvad gør vi på en anden måde nu?« Se så på det første billede.',
  'Find noget i klassen, der bliver brugt til det samme som tingen på billedet.');
add('1:home-hundred-years-ago', 'G1-022',
  '»Her er et køkken fra for hundrede år siden. Find tingene på billedet.«',
  'Leg, at I skal vaske op uden vandhane: Hent vand i en spand, varm det på komfuret, og hæld det i en balje. Hvor mange ture blev det til? Se så på køkkenet på arket, og lad eleverne sige, hvad de kan kende.',
  'Vælg én ting på billedet: »Hvad lavede man med den?« Når man ved det, er det lettere at finde den nye.');
add('1:festivals-of-the-year', 'G1-766',
  '»Året er som et hjul, der kører rundt. Festerne kommer igen hvert år. Hvilken er det?«',
  'Sig de tolv måneder i kor, mens klassen klapper én gang for hver. Stop ved en måned: »Er det koldt eller varmt nu?« Sig så »skolestart«, og find måneden på hjulet på arket. Ikke alle familier holder de samme fester, så spørg ikke, hvad de gør derhjemme.',
  'Følg hjulet rundt med en finger fra januar, og sig månederne. Stop dér, hvor festen er, og læs bogstavet.');
add('1:old-postcard-clues', 'G1-656',
  '»Et gammelt postkort gemmer på et sted, et år og nogle navne. Vær detektiv, og find dem.«',
  'Skriv et kort på tavlen: »Kære Bo! Her regner det. Hilsen Mille«, og en ring med »Korsør 1930«. Hvem har skrevet det? Hvem får det? Hvor og hvornår? Læs så kortet på arket højt sammen, for det er skrevet med skråskrift.',
  'Den, der har skrevet, står efter »Hilsen«. Stedet og året står i det runde stempel.');
add('1:good-citizen', 'G1-654',
  '»Ærlig, hjælpsom, retfærdig: Hvad betyder ordene? Se, hvad børnene på arket gør.«',
  'Spil tre små scener selv: Du finder en vante og giver den tilbage. Du holder døren for en, der bærer noget. Du deler ti kort, så to får lige mange. Klassen siger, hvilket ord der passer. Brug opdigtede børn og ikke nogen fra klassen.',
  'Fortæl situationen med egne ord. »Siger barnet sandheden, hjælper det nogen, eller deler det lige?«');
add('1:family-generations', 'G1-385',
  '»Hvem er ældst, og hvem er yngst? Skriv tal, så familieordene står i rækkefølge.«',
  'Tegn tre trin på tavlen, og skriv farfar, far og søn på dem. »Hvem blev født først?« Prøv så mormor, mor og datter. Læs den første række på arket højt sammen. Det handler om ordene og ikke om elevernes egne familier.',
  'Slå ordet i stykker: Morfar er mors far. Hvem må så være ældst af de to?');
add('1:our-town-places', 'G1-959',
  '»I en by er der steder, som alle kan bruge. Hvad gør man hvor?«',
  'Leg ordløst: Svøm, køb en billet, stå på en scene. Klassen siger, hvor du er. Vis så, at du skal sende en pakke. Læs navnene på stederne på arket sammen, før I trækker streger eller sætter kryds.',
  'Spørg: »Hvad mangler personen? Hvem kan hjælpe med det?«');
add('1:many-jobs-one-good', 'G1-855',
  '»Der er mange mennesker, der arbejder, før der ligger et rugbrød på bordet. Hvad sker først?«',
  'Leg brød sammen: Så korn, høst med en stor maskine, mal kornet til mel, ælt dejen, sæt den i ovnen. Sig hver gang, hvem der gør det: landmanden, mølleren, bageren. Gør det én gang til uden ord. Se så på billederne.',
  'Find det billede, hvor der ikke er noget korn endnu, og det, hvor brødet er færdigt. Læg resten imellem.');
add('1:caring-for-places', 'G1-661',
  '»Et sted bliver rarere, når vi passer på det. Find det, der ikke hører til.«',
  'Læg et sammenkrøllet papir på gulvet, og gå forbi det. Kom så tilbage, saml det op, og læg det i kurven. »Hvad skete der? Hvem havde lagt det?« Det kan man ikke vide, og man kan samle det op alligevel. Se så på det store billede på arket.',
  'Del billedet i fire med to blyanter, og led i én del ad gangen.');
add('1:map-key', 'G1-379',
  '»Et kort er set ovenfra. Tegnene er forklaret i en lille boks. Find dem, og tæl.«',
  'Tegn et kort over klassen på tavlen med en firkant for hvert bord og et kryds for døren. Skriv ved siden af: firkant = bord. »Sådan en boks hedder en signaturforklaring.« Hvor mange borde er der på kortet? Læs så boksen på arket sammen.',
  'Sæt en lille streg ved hvert tegn på kortet, når det er talt. Tegnet i boksen skal ikke tælles med.');
add('1:denmark-first-map', 'G1-177',
  '»Danmark er en halvø og mange øer. Se på kortet, og find delene.«',
  'Knyt højre hånd, og hold den ved siden af venstre arm: Armen er Jylland, og hånden er Fyn og Sjælland med vand omkring. Sig navnene i kor. Find så Jylland på arket med en finger, og sejl over til øerne. Hvor klassens by ligger, kan du slå op på forhånd.',
  'Læs navnene i ordkassen højt, og peg på kortet for hvert. Er stedet stort eller lille? Er der vand hele vejen rundt?');

// --- sheets of dansk and matematik that no other lesson had a text for
add('1:question-words', 'G1-373',
  '»Spørgsmålets første ord fortæller, hvad du skal svare på. Hvem? Så er det nogen. Hvor? Så er det et sted.«',
  'Skriv hvem, hvor, hvornår og hvad på tavlen. Sig et svar, og lad klassen vælge ordet: »I skoven.« »Klokken fire.« »Bedstemor.« Læs så det første spørgsmål på arket, og prøv det med to svar. Hvilket lyder rigtigt?',
  'Læs spørgsmålet og ét svar i sammenhæng. Lyder det mærkeligt, prøver I det næste.');
add('1:opposites', 'G1-307',
  '»Hvert ord har et ord, der betyder det modsatte. Læs ordet, og skriv det modsatte.«',
  'Gør det modsatte: Du siger »højt«, og klassen hvisker »lavt«. Du siger »ud«, og klassen siger »ind«. Tag fem i rask tempo. Læs så det første ord på arket, og find det modsatte sammen.',
  'Sæt ordet ind i en sætning, for eksempel: »Suppen er ikke varm, den er …«. Så kommer det andet ord ofte af sig selv.');
add('1:picture-graphs-sort-count', 'G1-141',
  '»Et billeddiagram viser, hvor mange der er af hver slags. Tæl rækkerne, og skriv tallene.«',
  'Tegn tre rækker på tavlen: tre cirkler, fem firkanter og to stjerner. »Hvilken række er længst? Hvor mange er der?« Skriv tallet for enden af rækken. Lad eleverne sige, hvor mange flere der er i den ene end i den anden. Tæl så den første række på arket.',
  'Sæt en prik ved hvert billede, når det er talt. Så bliver ingen talt to gange.');
add('1:read-and-follow', 'G1-242',
  '»Læs sætningen helt til ende, før du tager en farve. Hvor mange er der, og hvilken farve skal de have?«',
  'Skriv på tavlen: »Farv to blade røde.« Tegn fire blade. Læs sætningen sammen, og sæt en streg under tallet og en under farven. Lad en elev pege på, hvor mange der skal farves. Resten er hvide endnu.',
  'Læs sætningen sammen, og sæt en lille prik ved de billeder, der skal farves, før farven kommer på.');
add('1:cloze', 'G1-367',
  '»Der mangler et ord i sætningen, og der er to at vælge imellem. Se på billedet, læs, og vælg.«',
  'Skriv på tavlen: »En … siger vov.« Skriv ordene hund og hus under. Læs sætningen med det ene ord og så med det andet. Sæt ring om det rigtige, og skriv det i hullet.',
  'Læs sætningen højt med begge ord. Hvilket af dem passer til billedet?');
// --- quiet sheets for the last minutes
add('K:dot-to-dot-sequence', 'K-296',
  '»Billedet begynder ved elleve. Tæl videre, og tegn en streg fra prik til prik, til du når tredive.«',
  'Tæl højt i kor fra elleve til tredive, og gør stemmen dyb ved tyve. Find den orange prik på arket, og tegn den første streg sammen. Talrækken nederst på arket viser, hvad der kommer nu.',
  'Eleven sætter et kryds i talrækken nederst, hver gang en prik er nået. Så viser rækken det næste tal.');
add('K:draw-shapes', 'K-372',
  '»Læs figurens navn, og tegn den fra prik til prik. Er der allerede en tyk streg, så er den figurens første side.«',
  'Læs den første figurs navn i kor, og tegn den i luften med en finger. Hvor mange sider fik den? Tegn den så mellem prikker på tavlen. Gør stregerne lige, og slut dér, hvor du begyndte.',
  'Eleven sætter først en ring om de prikker, der skal være hjørner, og tegner så én side ad gangen.');
// sheets of 0. klasse whose text speaks of »barnet«: the same text, said to eleverne, for my lessons only (the ids stand in one string: a quoted id would take the sheet from its file)
const FROM_K = 'K-385 K-245 K-407 K-202 K-237 K-400 K-236 K-020 K-423 K-387 K-246'.split(' ');
const elev = (s) => s.replace(/før det tager blyanten/g, 'før blyanten kommer i brug').replace(/\bEt barn\b/g, 'En elev').replace(/\bet barn\b/g, 'en elev').replace(/\bBarnet\b/g, 'Eleven').replace(/\bbarnet\b/g, 'eleven').replace(/\bBørnene\b/g, 'Eleverne').replace(/\bbørnene\b/g, 'eleverne').replace(/\b(to|tre|fire|fem|seks|syv|par) børn\b/g, '$1 elever');
const textOfK = (t) => { for (const f of ['da-litk-weeks.js', 'da-mathk-weeks.js', 'da-worldk-weeks.js', 'da-lit1-weeks.js', 'da-math1-weeks.js']) { if (!require('fs').existsSync(require('path').join(__dirname, f))) continue; const m = require('./' + f); if (m.T && m.T[t]) return m.T[t];
  for (const [p, x] of Object.entries(m.points)) if (x.byType && x.byType[t]) return [p, x.byType[t]]; } return null; };
const ELEV = {};
for (const t of FROM_K) { const k = textOfK(t); if (!k) { console.log('da-world1-weeks: no text for ' + t); continue; } ELEV[t] = [k[0], Object.fromEntries(Object.entries(k[1]).map(([n, v]) => [n, elev(v)]))]; }
/** my packs that hand out a type: read from the plan of the weeks (defs/da.json), which build-da-weeks.js writes first */
const fs = require('fs'), path = require('path');
const DEFS = () => { const f = path.join(__dirname, '../../../frontend/content/sub-plans/defs/da.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')).packs : []; };
const packs = (type) => DEFS().filter((p) => String(p.grade) === '1' && (p.subject === 'science' || p.subject === 'social') && p.blocks.some((b) => b.type === type)).map((p) => p.id);
/** a type another file of the school years owns stays there; the files of 0. klasse give way to every file that names a type */
const KLASSE0 = /^da-(lit|math|world)k-weeks/, MINE = path.basename(__filename);
const school = fs.readdirSync(__dirname).filter((f) => /^da-.*-weeks\.js$/.test(f) && f !== MINE && !KLASSE0.test(f)).map((f) => fs.readFileSync(path.join(__dirname, f), 'utf8'));
const points = {};
for (const [type, [point, text]] of Object.entries(T)) { const P = (points[point] = points[point] || {}), mine = packs(type), owned = school.some((s) => s.includes("'" + type + "'"));
  if (!mine.length) continue;
  if (!owned) (P.byType = P.byType || {})[type] = text; else for (const p of mine) (P.byPack = P.byPack || {})[p] = text; }
for (const [type, [point, text]] of Object.entries(ELEV)) if (!T[type]) for (const p of packs(type)) ((points[point] = points[point] || {}).byPack = points[point].byPack || {})[p] = text;
for (const p of Object.keys(points)) if (!Object.keys(points[p]).length) delete points[p];
module.exports = { loc: 'da', points };
Object.defineProperty(module.exports, 'T', { value: T, enumerable: false });
