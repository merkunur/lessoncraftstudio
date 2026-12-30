'use strict';
/**
 * Danish substitute lessons (vikartimer), natur/teknologi and historie, kristendom og samfund, 2. klasse: the texts by worksheet type (da-units-world-2, 2026-12-30). Every text is true of ALL pages of
 * its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as du; » … « is what is said to the class. Nobody is asked about home, family, faith or feelings;
 * nothing is tasted, nobody leaves the room. The sheets of 1. klasse and the calm drawing, maze and word sheets keep the texts they have. Merged by apply-texts.js.
 */
const T = {}, add = (point, type, say, first, stuck) => { T[type] = [point, { say, first, stuck }]; };

// --- natur/teknologi
add('2:food-chains', 'G2-698',
  '»En fødekæde fortæller, hvem der spiser hvem. Find først planten, og byg så kæden færdig.«',
  'Tegn tre felter med pile imellem på tavlen. Pilen betyder »bliver spist af«. Lad tre elever stille sig foran felterne: Den første er et salatblad, den anden en snegl og den tredje en tudse. Hver af dem siger, hvem der spiser den. Skriv ordene i felterne, og læs kæden højt sammen.',
  'Spørg: »Hvem af dem kan ikke gå eller flyve?« Det er planten, og den står først. Spørg så, hvem der kunne finde på at spise den.');
add('2:seeds-on-the-move', 'G2-600',
  '»En plante kan ikke gå, men det kan dens frø på en måde. I dag finder du ud af, hvordan frø rejser.«',
  'Slip et lille, krøllet stykke papir og et fladt stykke papir fra samme højde. »Hvilket frø ville komme længst væk fra træet?« Lad klassen vise fire rejser med kroppen: svæve i vinden, hænge fast i en trøje, ligge i en fugls mave og blive gemt i jorden. Skal man bygge et frø på det svære ark, er almindeligt papir nok.',
  'Se på frøet: Har det hår, vinge, kroge eller en hård skal? Hver ting er god til én slags rejse.');
add('2:habitats-adaptations', 'G2-380',
  '»Et dyr har den krop, der passer til det sted, hvor det bor. Læs sætningen, og find det dyr, den handler om. Ét dyr bliver til overs.«',
  'Fortæl om sælen uden at sige navnet: »Mit dyr har et tykt lag spæk. Hvor mon det bor?« Når klassen har gættet det, spørger du, hvad spækket er godt for. Læs så alle dyrenes bogstaver på arket højt sammen, så alle ved, hvem der er hvem.',
  'Find det vigtigste ord i sætningen, for eksempel en del af kroppen. Gå så dyrene igennem ét for ét: »Har det her dyr sådan en?«');
add('2:plant-parts', 'G2-363',
  '»Vi spiser forskellige dele af planterne. Hvilken del er det, vi spiser her? Sæt ring om ordet.«',
  'Tegn en plante på tavlen med rod, stængel, blad, blomst, frugt og frø, og skriv ordene ved. Rejs dig, og lad klassen gøre det samme: Fødderne er rod, kroppen er stængel, armene er blade. Sig »peberrod« og »solsikkekerne«, og lad eleverne pege på den rigtige del.',
  'Spørg: »Vokser det nede i jorden, eller er det grønt og fladt? Er der frø indeni?« Er der frø indeni, er det en frugt.');
add('2:from-milk-to-cheese', 'G2-123',
  '»Mælken bliver lavet om på mejeriet. Hvad bliver den til, og hvad sker der først?«',
  'Fortæl vejen med hænderne, og lad klassen gøre det efter: Koen bliver malket, bilen kører, mælken bliver varmet op, nogen rører i en stor gryde. Stop midt i det hele, og spørg: »Hvad skal der ske nu?« Ordene mejeri, fløde og lager skriver du på tavlen.',
  'Læs sætningerne højt, og find den, der må være først. Uden den kan ingen af de andre ske. Tag så den sidste, og fyld ud imellem.');
add('2:nutrients-and-healthier-choices', 'G2-803',
  '»Mad giver kroppen energi, byggesten og vitaminer. Læs boksen først, og brug den hele vejen ned ad arket.«',
  'Skriv ordene energi og byggesten på tavlen. Løb på stedet, og spørg: »Hvad brugte jeg nu?« Spænd så musklen i overarmen: »Hvad er den bygget af?« Lad klassen vise den rigtige bevægelse, når du siger »havregryn« og »linser«. Tal kun om maden på arket, ikke om, hvad eleverne selv spiser.',
  'Gå tilbage til boksen, og læs den linje, der passer. Næsten al mad giver flere ting; her vælger vi det, den giver mest af.');
add('2:organs-in-my-body', 'G2-018',
  '»Se ind i kroppen på billedet. Hvad hedder organet, og hvad laver det?«',
  'Lad alle lægge en hånd på brystet og være helt stille. Løb så på stedet, mens du tæller til tyve, og mærk igen. Hvad slår hurtigere? Tag en dyb indånding, og læg mærke til, hvad der løfter sig. Barnet på arket vender ansigtet mod os, så dets højre side er til venstre på papiret.',
  'Lad eleven pege på sig selv først: Hvor er maven? Hvor er hovedet? Sæt så en finger på det samme sted på tegningen, og følg linjen ud til bogstavet.');
add('2:milk-teeth-and-adult-teeth', 'G2-064',
  '»Et barn har mælketænder, og de bliver skiftet ud med større tænder. Se godt på tænderne på arket, før du skriver.«',
  'Sig ordene fortand, hjørnetand og kindtand, og lad klassen vise med fingrene uden for munden, hvor de sidder. Lad, som om I bider af en gulerod, river i et stykke tørt brød og tygger det hele. Hvilke tænder arbejder nu? Ingen skal vise sine egne tænder frem eller fortælle, hvor mange de har tabt.',
  'Begynd ved de to tænder midt for, og gå bagud. Form og plads fortæller, hvad tanden hedder.');
add('2:inside-a-tooth', 'G2-065',
  '»Her er en tand, der er skåret midt over. Udenpå er den hård, og indeni er der noget, der kan mærke. Find delene.«',
  'Bank let på bordet med en negl: »Så hårdt er det yderste lag på en tand, og endda hårdere.« Tegn en stor tand på tavlen, og lad tre elever komme op og tegne en streg til kronen, roden og det bløde indeni. Skriv ordet emalje ved det yderste lag.',
  'Begynd udefra, og gå indad med en finger. Hvad kommer først, hvad kommer så, og hvad ligger helt inde?');
add('2:animal-senses', 'G2-067',
  '»Dyr bruger deres sanser til at finde mad og til at passe på sig selv. Hvilken sans bruger dyret her?«',
  'Luk øjnene alle sammen. Du går tre skridt og rasler svagt med noget. Klassen peger på lyden. »Sådan finder nogle dyr deres mad.« Skriv de fem sanser på tavlen, og sæt en lille tegning ved hver. Lad eleverne nævne et dyr, der er godt til at lugte, og et, der ser langt.',
  'Læs sætningen eller se på billedet: Hvad gør dyret? Peg så på dig selv: øje, øre, næse, tunge, hud. Hvor passer det?');
add('2:day-and-night', 'G2-368',
  '»Den halve jord har dag, mens den anden halve har nat. Se efter, hvor Solen er, før du sætter ring om noget.«',
  'Hold en bold op, eller knyt den ene hånd: Det er Jorden. Vinduet er Solen. Vis den side, der får lys, og den side, der ligger i skygge. Drej langsomt, mens klassen siger »dag« og »nat« om en plet, du har sat på bolden. Hvad er det, der flytter sig: Jorden eller Solen?',
  'Læg en blyant fra Solen og hen til punktet på Jorden. Kan lyset nå derhen uden at gå igennem Jorden? Så er det dag.');
add('2:germs-and-vaccines', 'G2-800',
  '»Smitte kan man ikke se, men man kan stoppe den. Find ud af hvordan på arket.«',
  'Giv en blyant til den forreste elev, og lad den gå gennem en række. »Hvor mange hænder har den været i nu?« Sådan kan smitte rejse. Øv så at hoste i ærmet, og vask hænder i luften, mens I synger et kort vers. Ordet vaccine siger du højt: Den lærer kroppen at stå imod en bestemt sygdom.',
  'Spørg: »Kommer smitten videre her, eller bliver den stoppet?« Tænk på hænder, luft og ting, som flere rører ved.');
add('2:thermometer-celsius', 'G2-902',
  '»Et termometer viser, hvor varmt eller koldt der er. Find nul først, og se så, om stregen er over eller under.«',
  'Tegn et højt termometer på tavlen med nul i midten. Dine hænder er stregen: Går de op, retter klassen sig op, og går de ned under nul, ryster alle. Skriv 12 over nul og −3 under. »Hvordan siger man det her?« Beder det svære ark om at måle i flere dage, springer eleven det over; det gør klassen med sin egen lærer.',
  'Sæt en finger på nul, og flyt den til dér, hvor den røde streg slutter. Hvor mange små streger er det, og gik du op eller ned?');
add('2:wind-is-moving-air', 'G2-071',
  '»En vindfløj viser, hvor vinden kommer fra. Læs pilen, og husk: Vinden har navn efter det sted, den kommer fra.«',
  'Giv de fire vægge navne: nord, øst, syd og vest. Stå ved den ene væg, og pust. »Hvor kommer vinden fra?« Klassen læner sig den modsatte vej som træer. Flyt dig, og gør det igen. Beder det svære ark om at skrive vinden op i flere dage, springer eleven det over; det gør klassen med sin egen lærer.',
  'Sæt en finger på pilens spids. Hvilket bogstav peger den på? Det er dér, vinden kommer fra.');
add('2:simple-machines', 'G2-746',
  '»En enkel maskine gør arbejdet lettere uden strøm. Se på de tre maskiner øverst, og brug dem på resten af arket.«',
  'Læg en bog på bordet, og løft den ene kant med en lineal, der hviler på et viskelæder. »Det her er en vægtstang.« Læn så en bog mod en anden, og lad en blyant trille ned: et skråplan. Tegn til sidst en cirkel med en prik i midten. Hvad er det?',
  'Spørg: »Er der noget, der ruller? Er der noget, der er skråt? Er der en stang, man trykker på?« Kun ét svar plejer at være ja.');
add('2:windmill-at-work', 'G2-115',
  '»Vinden drejer møllen, og møllen laver noget, vi kan bruge. Find delene, og find ud af, hvad de gør.«',
  'Stræk armene ud som to vinger, og drej dem langsomt. Klassen er vinden: Puster den kraftigt, drejer du hurtigt, og bliver den stille, står du stille. Tegn så et tårn med tre vinger på tavlen, og skriv ordene ved, mens eleverne siger dem. Hvad laver en vindmølle i dag?',
  'Begynd med det, der skal ske først: Det må blæse. Spørg så ved hver ting: »Hvad får den til at gå i gang?«');
add('2:save-water-energy', 'G2-694',
  '»Vand og strøm er noget, vi deler med mange. Hvad hjælper med at spare, og hvad gør ikke?«',
  'Se jer omkring i klassen: Hvad bruger strøm lige nu? Skriv tingene på tavlen. »Hvad kan være slukket, mens vi arbejder?« Sluk det, der ikke skal bruges. Lad så, som om du åbner for hanen og glemmer den. Klassen siger »luk«, når den opdager det.',
  'Spørg: »Bliver der brugt mindre bagefter end før?« Skal der regnes, så tegn et kryds for hvert minut, og skriv literne ved.');
add('2:denmark-cities-and-bridges', 'G2-199',
  '»Se på kortet over Danmark. Find landsdelene, byerne og broerne, og skriv navnene omhyggeligt af.«',
  'Tegn Danmark meget enkelt på tavlen: en lang form til venstre, en lille i midten og en større til højre. Sig »Jylland, Fyn, Sjælland«, mens klassen peger i luften. Lad en elev »rejse« med en finger over broerne. Skriv de tre navne ved.',
  'Find først det, eleven er sikker på, for eksempel den landsdel, I selv bor i. Gå derfra mod øst eller vest på kortet.');
add('2:be-a-pollinator', 'G2-601',
  '»Humlebien får mad, og blomsten får hjælp. Hvordan går det til? Læs eller se på billederne, og find rækkefølgen.«',
  'Tegn to store blomster på tavlen langt fra hinanden. En elev er humlebien og bærer lidt kridtstøv eller et lille stykke papir fra den ene til den anden. Hvad er kommet med? Ordet er blomsterstøv. Klassen summer, mens bien flyver.',
  'Spørg: »Hvor er bien lige nu, og hvad har den i pelsen?« Det første billede er dér, hvor den lander på den første blomst.');
add('2:nordic-neighbours', 'G2-028',
  '»Der er fem lande i Norden. Brug kortet på arket, og kig efter korset i flagene.«',
  'Sig de fem lande i kor: Danmark, Sverige, Norge, Finland, Island. Skriv dem på tavlen. Sig et af dem hviskende og et som et råb. Tegn et tomt flag, og lad en elev tegne korset. Det sidder lidt til venstre for midten i dem alle sammen.',
  'Find Danmark på kortet først. Hvilket land ligger lige over vandet mod øst, og hvilket ligger langt ude i havet?');
add('2:continents', 'G2-370',
  '»Kortet viser syv verdensdele. Skriv navnet ved det rigtige tal.«',
  'Tegn en stor cirkel på tavlen, og skriv Europa omtrent i midten: »Her bor vi.« Læs navnene i ordkassen højt sammen, og klap stavelserne i hvert navn. Hvilket navn er længst? Læg mærke til dem, der begynder med A; dem må man se ekstra godt på.',
  'Tag de to, der er lettest at kende, og kryds navnene af i ordkassen. Til sidst er der få tilbage at vælge mellem.');
add('2:natural-cultural-landscape', 'G2-753',
  '»Noget i et landskab har naturen formet. Andet har mennesker lavet. Hvem har lavet hvad her?«',
  'Kig ud ad vinduet i et minut. Skriv to ord på tavlen: natur og mennesker. Eleverne siger det, de ser, og hvor det skal stå. Et træ kan være svært: Er det groet af sig selv, eller har nogen plantet det? Hør en grund for begge dele.',
  'Spørg: »Ville det være her, hvis der aldrig havde været et menneske?«');
add('2:reduce-reuse-recycle-replant', 'G2-885',
  '»En ting kan bruges igen, laves om eller sorteres. Hvad er det bedste her?«',
  'Hold et stykke papir op, der er skrevet på den ene side. »Hvad kan det bruges til nu?« Få fem forslag, før det ender i spanden. Tegn så en flaske med bogstaverne A, B og C ved siden af: Pant A er 1 krone, pant B er 1,50 kroner, og pant C er 3 kroner.',
  'Spørg i denne orden: »Kan nogen bruge den, som den er? Kan den repareres? Hvad er den lavet af?«');
add('2:cardinal-directions', 'G2-369',
  '»Kompasrosen viser nord, øst, syd og vest. Den orange spids peger på nord. Skriv de bogstaver, der mangler.«',
  'Alle rejser sig. Den væg, tavlen hænger på, er nord i dag. Sig verdenshjørnerne, mens klassen drejer med uret: nord, øst, syd, vest. Drej så rosen: »Nu er døren nord!« Hvor er de andre? Det er det samme, der sker på arket, når rosen er drejet.',
  'Drej papiret, til den orange spids peger opad. Så er øst altid til højre og vest til venstre.');
add('2:map-key-route', 'G2-833',
  '»Et kort viser en by ovenfra. Find stederne først, og følg så vejen med en finger, før du skriver.«',
  'Tegn et lille kort på tavlen med to veje, en sø og et hus. En elev er gæst i byen, og klassen siger vejen: »Gå mod øst. Drej mod syd.« Eleven følger med en finger på tavlen. Gik det galt, var det måske ordene, der skulle være tydeligere.',
  'Læg en finger på det sted, ruten begynder. Læs kun til det første punktum, og flyt fingeren dertil.');

// --- historie og samfund
add('2:majority-decides-vote', 'G2-747',
  '»En klasse har stemt. Se på stemmerne, og find ud af, hvad de fleste ville, og hvem der blev de få.«',
  'Stem om noget helt småt: Skal klassen sige farvel med et klap eller et bump med foden i dag? Sæt en streg på tavlen for hver stemme. »Hvad blev flertallet? Hvad vil vi sige til dem, der tabte?« Gør det, der vandt, når timen er slut.',
  'Tæl stregerne i den ene række, og skriv tallet. Gør det samme med den anden. Det største tal er flertallet.');
add('2:equal-worth', 'G2-748',
  '»Vi er ikke ens, men vi er lige meget værd. Arket spørger, hvordan man kan se det i en klasse.«',
  'Tegn tre børn foran et højt plankeværk på tavlen: et lille, et mellemstort og et stort. »Skal de have den samme kasse at stå på?« Lad to elever give hver sin grund. Skal eleverne spørge hinanden om noget på arket, er det sidemanden, de spørger, og man må gerne svare: »Det vil jeg ikke sige.«',
  'Spørg: »Er der nogen, der ikke kan være med her? Hvad skal der til, før alle kan?«');
add('2:road-signs', 'G2-361',
  '»Læs sætningen, og find den ene tavle, der betyder det samme.«',
  'Tegn tre former på tavlen: en trekant, en rund med rød kant og en rund, der er blå. En elev viser hver form med armene. Trekanten advarer, den røde ring forbyder, og den blå fortæller, hvad man skal. Sig så: »Her må man ikke dreje til venstre.« Hvilken form passer?',
  'Find ud af, om sætningen advarer, forbyder eller fortæller, hvad man skal. Så er der kun få tavler tilbage at vælge mellem.');
add('2:cycling-first-rules', 'G2-117',
  '»På cykel viser man med armen, hvad man vil gøre. Se på billederne, og husk, at barnet kører væk fra dig.«',
  'Alle sidder på stolen, som om den er en cykel, med ansigtet mod tavlen. Sig »højre«, og alle ser sig tilbage og rækker højre arm ud. Sig »venstre« og »stop«. Ved stop løfter man en arm i vejret. Gør det langsomt fem gange. Ingen øver det i trafikken i dag.',
  'Rejs dig, og stil dig med ryggen til eleven som barnet på billedet. Ræk så den samme arm ud, og spørg: »Hvilken arm er det?«');
add('2:safe-by-bus', 'G2-680',
  '»Hvad er sikkert, når man skal med bussen? Tænk på chaufføren: Kan han eller hun se dig?«',
  'Stil fire stole i to rækker; det er bussen. Sæt et stykke tape på gulvet som fortovskant. Fire elever venter bag stregen, stiger ind én ad gangen og sætter sig. Resten ser efter, om det gik roligt til. Når de er stået af, spørger du: »Hvornår kan de gå over vejen?«',
  'Spørg: »Hvor er bussen, mens du gør det? Kan bilerne bag bussen se dig?«');
add('2:family-relationships', 'G2-362',
  '»Arket handler om et barn, der ikke findes. Læs gåden, og find ordet for den person i familien.«',
  'Tegn et lille stamtræ på tavlen med en opdigtet familie: Vera har en mor og en far, og moren har en søster. »Hvad kalder Vera hende?« Del ordet: mo-ster er mors søster. Prøv det samme med fars bror. Tal kun om Veras familie, ikke om elevernes egne.',
  'Tag gåden i to bidder: Hvem er det først, mor eller far? Hvem er det så til den person? Sæt de to dele sammen.');
add('2:home-in-the-1960s', 'G2-139',
  '»Sådan kunne en stue se ud, dengang mange bedsteforældre var børn. Se dig godt om på billedet, før du skriver.«',
  'Fortæl, at der kun var én kanal i fjernsynet, og at billedet var sort-hvidt. Lad en elev gå hen og tænde for et fjernsyn, der ikke findes: Man skulle rejse sig og trykke på en knap. Hvad gør man i dag? Tag en ting mere: Hvordan hørte man musik?',
  'Spørg: »Har du set sådan en i dag, eller kun på billeder?« Find så bogstavet ved tingen på tegningen.');
add('2:school-hundred-years-ago', 'G2-033',
  '»Vi går hundrede år tilbage og ser ind i en skolestue. Hvad er der på billedet, og hvordan var det dengang?«',
  'Leg en gammel skoletime i to minutter: Alle rejser sig, når du går ind, og siger godmorgen i kor. Læs en lille tabel op, og lad klassen gentage den. Sæt jer igen. »Hvad var anderledes end hos os?« Spørger nogen om at slå, så sig kort, at det er forbudt i dag.',
  'Find en ting på billedet, som I også har i klassen. Gå så videre til dem, eleven ikke kender, og læs navnene højt.');
add('2:technology-then-now', 'G2-830',
  '»Folk har altid lavet mad, vasket tøj og sendt beskeder. De gjorde det bare med andre ting. Hvad brugte man før, og hvad bruger vi nu?«',
  'Vis med hænderne, hvordan man pisker æg med et piskeris, og hvordan man gør med en maskine, der snurrer. »Hvad er lettest? Hvad larmer mest?« Lad to elever vise en ny ting: den ene på den gamle måde og den anden på den nye. Klassen gætter, hvad de laver.',
  'Spørg: »Hvad blev den brugt til?« To ting hører sammen, når de løser den samme opgave.');
add('2:money-then-now', 'G2-754',
  '»Folk har betalt på mange måder. Hvad kom først, og hvad er nyt?«',
  'Læg en blyant og et viskelæder på bordet. »Vil du bytte?« Lad to elever prøve at blive enige om en byttehandel, og lad en tredje komme med noget, ingen vil have. Hvorfor blev det lettere, da man fik mønter? Skriv ordene bytte, mønt og kort på tavlen.',
  'Spørg ved hver måde: »Skal der bruges strøm? Skal der bruges metal?« Det, der hverken bruger strøm eller metal, er ældst.');
add('2:old-photo-questions', 'G2-625',
  '»Se på billedet som en detektiv. Hvad kan man se, og hvad må man gætte sig til?«',
  'Dæk arket med en bog, og træk den langsomt ned, mens alle ser efter. Hvad opdagede I først? Lav to rækker på tavlen: »Det ser vi« og »Det tror vi«. Et barn, der smiler, kan man se. Om det er glad, må man gætte. Sig et par sætninger mere, og lad klassen vælge række.',
  'Bed eleven om at sætte en finger på det, der viser svaret. Er der ikke noget at pege på, kan man ikke se det på billedet.');
add('2:pocket-money', 'G2-676',
  '»Her skal du købe ind med penge, der ikke er rigtige. Har du nok, og hvor meget får du tilbage?«',
  'Leg butik ved tavlen: Du sælger en blyant for 8 kroner og en bog for 25 kroner. En elev har 20 kroner. Hvad kan han eller hun købe? Regn sammen med klassen, hvad der er tilbage. Spørg ikke, hvem der får lommepenge, eller hvor meget; det er forskelligt.',
  'Skriv de to tal under hinanden, og sæt ring om det største. Er prisen det største tal, er der ikke penge nok.');
add('2:ad-detective', 'G2-677',
  '»En reklame vil have dig til noget. Find ud af, hvad der kan undersøges, og hvad der bare skal lokke.«',
  'Hold en helt almindelig blyant op, og sælg den: »Verdens bedste blyant! Alle elsker den!« Sig så: »Den er af træ og måler 15 centimeter.« Hvad af det kunne vi undersøge? Lad en elev sælge et viskelæder med ét faktum og ét lokkeord.',
  'Spørg: »Hvordan ville du finde ud af, om det passer?« Kan man måle, tælle eller se det, er det et faktum.');
add('1:jobs-earning-money', 'G1-667',
  '»Noget arbejde får man løn for, og andet gør man uden løn. Begge dele er arbejde. Se på arket, og tænk over, hvem der betaler.«',
  'Skriv ordet løn på tavlen. Vis et arbejde uden ord: Du slår søm i, eller du rører i en gryde. Er det løn eller ikke løn? Det kan være begge dele, for man kan gøre det på et værksted eller for en nabo. Fortæl, at alle betaler lidt til fælles ting, for eksempel veje, og at det hedder skat.',
  'Spørg: »Gør personen det på sit arbejde, eller hjælper han eller hun til?«');
add('2:tools-and-skills', 'G2-627',
  '»Et redskab er noget, man arbejder med. En evne er noget, man har lært. Hvad er hvad her?«',
  'Hold en saks op: »Redskab eller evne?« Klip så en lige kant uden at sige noget. »Og hvad er det, jeg kan?« Lad eleverne sige ting på skift, og lad resten svare med hænderne: knyttet hånd for et redskab, en finger mod tindingen for en evne.',
  'Spørg: »Kan man røre ved det?« Kan man det, er det et redskab.');
add('2:who-does-what-in-town', 'G2-757',
  '»Der skal være fest, og der er mange opgaver. Hvem gør hvad, og hvad skal ske først?«',
  'Lad, som om klassen skal holde koncert om en time. Hvad skal gøres før, imens og bagefter? Skriv de tre ord på tavlen, og saml to opgaver under hvert. »Hvad sker der, hvis ingen rydder op?« Alle opgaverne er lige vigtige.',
  'Spørg: »Kan det gøres, før gæsterne kommer?« Begynd med det, og slut med det, der ligger efter festen.');

// --- the calm sheet of the morning, where no other year has a text for it
add('1:alphabetical-order', 'G1-245',
  '»Sæt ordene i alfabetisk orden. Giv dem numre først, og skriv dem så på linjerne.«',
  'Sig alfabetet højt sammen, og lad klassen klappe på æ, ø og å. Skriv tre ord på tavlen, for eksempel »sol«, »lampe« og »ø«. Hvilket kommer først? Sæt en finger på det første bogstav i hvert ord, og find det i alfabetet.',
  'Sæt en lille streg under det første bogstav i hvert ord. Gå så alfabetet igennem forfra, og stop, hver gang et af bogstaverne kommer.');
add('2:symmetry-line', 'G2-248',
  '»Ét billede i hver række er ens på begge sider af midten. Find det, og sæt ring om det.«',
  'Tegn et hjerte på tavlen, og træk en streg ned gennem midten. »Kunne man folde det her, så siderne passer?« Tegn så et hjerte, hvor den ene side er større end den anden. Klassen viser med to hænder, hvad der er ens, og hvad der ikke er.',
  'Dæk den ene halvdel af billedet med hånden, og se på resten. Hvad skal der være på den anden side? Tag hånden væk, og sammenlign.');

// sheets of 0. klasse whose text speaks of »barnet«: the same text, said to eleverne, for my lessons only (the ids stand in one string: a quoted id would take the sheet from its file)
const FROM_K = 'K-385 K-245 K-407 K-202 K-237 K-400 K-236 K-020 K-423 K-387 K-246 K-396'.split(' ');
const elev = (s) => s.replace(/før det tager blyanten/g, 'før blyanten kommer i brug').replace(/\bEt barn\b/g, 'En elev').replace(/\bet barn\b/g, 'en elev').replace(/\bBarnet\b/g, 'Eleven').replace(/\bbarnet\b/g, 'eleven').replace(/\bBørnene\b/g, 'Eleverne').replace(/\bbørnene\b/g, 'eleverne').replace(/\b(to|tre|fire|fem|seks|syv|par) børn\b/g, '$1 elever');
const textOfK = (t) => { for (const f of ['da-litk-weeks.js', 'da-mathk-weeks.js', 'da-worldk-weeks.js', 'da-lit1-weeks.js', 'da-math1-weeks.js', 'da-world1-weeks.js']) { if (!require('fs').existsSync(require('path').join(__dirname, f))) continue; const m = require('./' + f); if (m.T && m.T[t]) return m.T[t];
  for (const [p, x] of Object.entries(m.points)) if (x.byType && x.byType[t]) return [p, x.byType[t]]; } return null; };
const ELEV = {};
for (const t of FROM_K) { const k = textOfK(t); if (!k) { console.log('da-world2-weeks: no text for ' + t); continue; } ELEV[t] = [k[0], Object.fromEntries(Object.entries(k[1]).map(([n, v]) => [n, elev(v)]))]; }
/** my packs that hand out a type: read from the plan of the weeks (defs/da.json), which build-da-weeks.js writes first */
const fs = require('fs'), path = require('path');
const DEFS = () => { const f = path.join(__dirname, '../../../frontend/content/sub-plans/defs/da.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')).packs : []; };
const packs = (type) => DEFS().filter((p) => String(p.grade) === '2' && (p.subject === 'science' || p.subject === 'social') && p.blocks.some((b) => b.type === type)).map((p) => p.id);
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
