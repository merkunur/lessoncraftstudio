/** _da-units-world-3-checks-data-sam.js: the questions of the evalueringer of historie, samfund, sundhed, færdsel, job and kristendomskundskab, 3. klasse
 *  (see _da-units-world-3-checks-data.js). No question asks what a child believes, how it feels or how its own family lives. */
'use strict';
module.exports = ({ V, P, Q }) => {
const T = {}, add = (id, ...items) => { T[id] = items; };

/* 1 Spor fra fortiden */
add('G3-735',
  Q('Hvad er et levn?', 'en økse fra stenalderen | en ny film om stenalderen | en sang om i morgen'),
  Q('Hvad er en beretning?', 'Olsens fortælling om krigen | en rusten hjelm fra krigen | en gammel mønt'),
  Q('Du vil vide, hvordan en skoletaske så ud i 1950. Hvad er bedst?', 'en taske fra 1950 | en ny tegneserie | en taske fra i går'),
  Q('To gamle mænd fortæller forskelligt om den samme brand. Hvad gør historikeren?', 'leder efter flere spor | tror på den højeste | smider begge historier ud'),
  V(true, 'En fortælling om fortiden kan have fejl.'), V(true, 'En gammel gryde kan fortælle om, hvordan folk lavede mad.'), V(false, 'Kun ting af guld kan bruges som spor fra fortiden.'), V(false, 'Når noget står i en gammel bog, er det altid sandt.'));
add('G3-417',
  Q('Hvor skal du hen for at læse gamle breve og lister?', 'til arkivet | til svømmehallen | til posthuset'),
  Q('Hvor skal du hen for at se et sværd fra vikingetiden?', 'til museet | til arkivet | til smeden'),
  V(true, 'Et museum har mange ting på lager, som gæsterne ikke ser.'), V(true, 'En montre er et skab af glas til at vise ting frem i.'), V(false, 'På et arkiv kan man købe gamle møbler.'), V(false, 'På et museum må man prøve alle ting i montrerne.'));
add('G3-733',
  Q('Hvor mange år er der i et århundrede?', '100 år | 10 år | 1.000 år'),
  Q('Hvad kalder man ti år?', 'et årti | et århundrede | et årstal'),
  Q('Hvilket år hører til 1800-tallet?', 'år 1843 | år 1743 | år 1943'),
  Q('Hvilket år hører til 1960’erne?', 'år 1964 | år 1954 | år 1690'),
  V(true, 'År 1905 er i 1900-tallet.'), V(true, 'Der er ti årtier i et århundrede.'), V(false, 'År 1799 er i 1800-tallet.'), V(false, 'Et årti er længere end et århundrede.'));
add('G3-232',
  Q('Hvad kom lige før jernalderen?', 'bronzealderen | vikingetiden | nutiden'),
  Q('Hvad kom lige før bronzealderen?', 'stenalderen | jernalderen | vikingetiden'),
  V(true, 'År 3000 f.Kr. er længere tilbage end år 1000 f.Kr.'), V(true, 'Stenalderen varede meget længere end vikingetiden.'), V(false, 'Når der står e.Kr., var det før Jesus blev født.'), V(false, 'Vikingerne levede før de første bønder.'));

/* 2 Trafik og førstehjælp */
add('G3-731',
  Q('Hvor mange bremser skal der mindst være på en cykel?', 'to bremser | én bremse | fire bremser'),
  Q('Hvilken farve har lygten bagpå?', 'rød | hvid | gul'),
  Q('Kæden på din cykel hænger løst. Hvad gør du?', 'får den ordnet først | kører lidt hurtigere | kører kun ned ad bakke'),
  Q('Hvad skal du have tændt, når du cykler i mørke?', 'en lygte foran og en bagpå | kun en lygte foran | en lommelygte i tasken'),
  V(true, 'En refleks skinner, når lys rammer den.'), V(true, 'Der skal sidde en ringeklokke på en cykel.'), V(false, 'Man kan nøjes med at tjekke sin cykel, når den er i stykker.'), V(false, 'En hjelm virker lige så godt, når remmen er åben.'));
add('G3-214',
  P('Hvilken tavle siger, at du har vigepligt?', 'S:~t-hajt=(trekant med spidsen nedad) | S:~t-cykelsti=(cykelsti) | S:~t-faelles=(fælles sti)'),
  P('Hvilken tavle siger, at stien kun er til cykler?', 'S:~t-cykelsti=(cykelsti) | S:~t-forbud=(cykling forbudt) | S:~t-indkoersel=(indkørsel forbudt)'),
  Q('Du vil svinge til højre. Hvornår rækker du armen ud?', 'lidt før du svinger | mens du svinger | når du er rundt om hjørnet'),
  Q('Du rækker en arm lige op i luften. Hvad fortæller du?', 'at du stopper | at du svinger til venstre | at du kører hurtigere'),
  V(true, 'En rund, blå tavle viser noget, man skal.'), V(true, 'Hvide trekanter på vejen betyder, at andre skal have lov til at køre først.'), V(false, 'En rund tavle med rød kant betyder: Velkommen, kør ind.'), V(false, 'Ved en stoptavle må man trille over, når der ikke kommer nogen.'));
add('G3-732',
  Q('En lastbil holder ved lyskrydset og blinker til højre. Hvor er det farligst at holde?', 'lige ved siden af førerhuset | langt bag lastbilen | på den anden side af vejen'),
  Q('Hvad er den blinde vinkel?', 'det, chaufføren ikke kan se | en lygte, der er gået ud | et hjørne uden huse'),
  V(true, 'En bold på vejen kan betyde, at der kommer et barn løbende.'), V(true, 'Er man i tvivl, venter man, til lastbilen er kørt.'), V(false, 'Når man har ret til at køre først, behøver man ikke se sig for.'), V(false, 'En stor lastbil har altid spejle, der viser det hele.'));
add('G3-887',
  Q('Du har brændt fingeren på en gryde. Hvad gør du?', 'køler den længe med tempereret vand | lægger isterninger på den med det samme | tager en vante på'),
  Q('En ven har næseblod. Hvordan skal han sidde?', 'med hovedet lidt fremad | med hovedet bagover | med hovedet nedad mellem benene'),
  V(true, 'Man spørger, om man må hjælpe, før man går i gang.'), V(true, 'Jord i et skrubsår skal skylles ud.'), V(false, 'Man klarer det selv, når det bløder meget.'), V(false, 'Når man har forstuvet foden, skal man løbe videre på den.'));
add('G3-031',
  Q('En dreng er faldet i havnen. Hvad kaster du ud til ham?', 'en redningskrans | en tung sten | din taske'),
  Q('En pige er i nød ude i vandet. Hvor skal du være?', 'på land | ude hos hende | på en tynd isflage'),
  Q('Du ringer 1-1-2 fra en strand. Hvad kan du læse op, så de finder jer?', 'nummeret på det grønne skilt | prisen på en stor is i kiosken | navnet på din skole'),
  Q('Du ser en, der råber om hjælp i søen. Hvad gør du først?', 'råber på hjælp og ringer 1-1-2 | tager tøjet af og hopper i | går hjem og fortæller det'),
  V(true, 'Mens én ringer 1-1-2, kan en anden kaste redningskransen.'), V(true, 'En redningskrans skal hænge på sin plads, når ingen er i nød.'), V(false, 'Man skal springe i, når man er god til at svømme.'), V(false, 'Man venter med at ringe 1-1-2, til man er helt sikker på, at det er alvorligt.'));
add('G3-607',
  Q('Det brænder i klassen ved siden af. Hvad gør du?', 'går ud med det samme | henter min jakke | gemmer mig under bordet'),
  Q('Du er kommet ud, men din bamse ligger derinde. Hvad gør du?', 'bliver ude | løber ind efter den | sender en ven ind'),
  V(true, 'En lukket dør holder røgen tilbage.'), V(true, 'Man aftaler et sted at mødes, før det brænder.'), V(false, 'Man ringer 1-1-2, før man går ud af det brændende hus.'), V(false, 'Når der er røg, er luften bedst oppe under loftet.'));

/* 3 Stenalder og bronzealder */
add('G3-231',
  Q('Hvad kom først tilbage, da isen var smeltet?', 'små planter | landsbyer | mennesker med køer'),
  Q('Hvilket dyr jagtede de første mennesker i Danmark?', 'rensdyret | løven | grisen'),
  V(true, 'Der har engang ligget tyk is over en stor del af Danmark.'), V(true, 'De første mennesker flyttede efter dyrene.'), V(false, 'De første mennesker i Danmark kørte i hestevogn.'), V(false, 'Der voksede tæt bøgeskov, mens isen lå her.'));
add('G3-734',
  Q('Hvad lavede jægerne i stenalderen skarpe knive af?', 'flint | jern | plast'),
  Q('Hvad var en stammebåd lavet af?', 'et udhulet træ | brædder med søm | en stor skal'),
  Q('Hvad brugte jægerne i stenalderen en fiskefælde til?', 'at fange fisk | at koge fisk | at tørre fisk'),
  Q('Hvad kunne en syl af ben bruges til i stenalderen?', 'at lave huller i skind | at koge suppe over ilden | at tænde lys'),
  V(true, 'Jægerne i stenalderen brugte både skind, ben og kød fra et dyr.'), V(true, 'Mange jægere i stenalderen boede ved kysten.'), V(false, 'Jægerne i stenalderen købte deres mad på markedet.'), V(false, 'Jægerne i stenalderen havde gryder af jern.'));
add('G3-229',
  Q('Hvad er en køkkenmødding?', 'en bunke affald fra stenalderen | et komfur af ler | en grav for en høvding'),
  Q('Hvad er der mest af i køkkenmøddingen ved Ertebølle?', 'skaller | mønter | glas'),
  V(true, 'Affald kan fortælle, hvad folk spiste for længe siden.'), V(true, 'I en bunke, der er vokset i lag, er det nederste ældst.'), V(false, 'Arkæologer graver så hurtigt, de kan.'), V(false, 'Folk ved Ertebølle spiste kartofler.'));
add('G3-131',
  Q('Hvad fulgte med de første bønder?', 'køer og får | rensdyr og mammutter | katte og høns'),
  Q('Hvad brugte de første bønder en kværnsten til?', 'at male korn | at slibe tænder | at holde døren lukket'),
  Q('Hvorfor blev de første bønder boende det samme sted?', 'De skulle passe marken. | De var trætte af havet. | De havde ingen sko.'),
  Q('Hvad skulle de første bønder gøre, før de kunne så korn i skoven?', 'fælde træer | bygge en mølle | købe en plov'),
  V(true, 'De første bønder gik også på jagt.'), V(true, 'En dårlig høst kunne betyde sult for bønderne.'), V(false, 'Alle blev bønder på en enkelt dag.'), V(false, 'De første bønder kørte i traktor.'));
add('G3-032',
  Q('Hvad blev en dysse brugt til?', 'at lægge døde i | at gemme korn i | at holde køer i'),
  Q('Hvordan kunne folk i stenalderen flytte en kæmpe sten?', 'på runde træstammer | med en lastbil | i en sæk'),
  V(true, 'Mange måtte hjælpe hinanden med at bygge en jættestue.'), V(true, 'En jættestue er ældre end vikingetiden.'), V(false, 'Kæmper byggede jættestuerne.'), V(false, 'Man må tage en sten med hjem fra en dysse.'));
add('G3-199',
  Q('Hvad trækker solen på Solvognen?', 'en hest | en okse | et skib'),
  Q('Hvad lå Egtvedpigen i, da hun blev fundet?', 'en kiste af egetræ | en båd af skind | en kasse af guld'),
  V(true, 'Solvognen blev fundet i en mose.'), V(true, 'Bronze bliver lavet af to metaller.'), V(false, 'Egtvedpigen levede for hundrede år siden.'), V(false, 'Solvognen er så stor, at man kan køre i den.'));

/* 4 Vikingetiden */
add('G3-198',
  Q('Hvad lavede en kammager i Ribe kamme af?', 'gevir | plast | sten'),
  Q('Hvordan kunne man betale på markedet i Ribe?', 'med sølv, der blev vejet | med penge af papir | med et kort fra banken'),
  V(true, 'Ribe er Danmarks ældste by.'), V(true, 'En træl i vikingetiden var ikke fri.'), V(false, 'Alle på markedet i Ribe var krigere.'), V(false, 'I vikingetiden boede de fleste danskere i store byer.'));
add('G3-234',
  Q('Hvor mange tegn var der i vikingernes runerække?', '16 tegn | 29 tegn | 100 tegn'),
  Q('Hvorfor er runer lavet af lige streger?', 'De er lette at skære i træ. | De skulle være hemmelige. | De blev skrevet på en maskine.'),
  V(true, 'Den samme rune kan bruges til flere lyde.'), V(true, 'Runer blev hugget i sten.'), V(false, 'Vikingerne skrev runer med blyant.'), V(false, 'Der var en rune for hvert eneste bogstav, vi har i dag.'));
add('G3-235',
  Q('Hvor kan man se de skibe, der blev fundet ved Skuldelev?', 'på museet i Roskilde | på bunden af Vesterhavet | i Ribe Domkirke'),
  Q('Hvad lavede de fleste mennesker i vikingetiden?', 'passede en gård | sejlede hele året | byggede slotte af sten'),
  V(true, 'Vikinger handlede med folk langt væk.'), V(true, 'Der er fundet kamme fra vikingetiden.'), V(false, 'Man har fundet mange vikingehjelme med horn.'), V(false, 'Kun mænd arbejdede i vikingetiden.'));
add('G3-236',
  Q('Hvem laver torden i de gamle fortællinger?', 'Thor | Odin | Freja'),
  Q('Hvilke fugle har Odin i de gamle fortællinger?', 'to ravne | to svaner | en høne'),
  V(true, 'I fortællingen er Thor klædt ud som brud.'), V(true, 'Nogle af ugens dage har navn efter nordiske guder.'), V(false, 'I fortællingerne har Odin tre øjne.'), V(false, 'Fortællingerne om Thor er skrevet i Bibelen.'));
add('G3-242',
  Q('Hvem lod den store sten i Jelling rejse?', 'Harald Blåtand | Gorm den Gamle | Odin'),
  Q('Hvem lod Gorm den lille sten i Jelling rejse for?', 'Thyra | Harald | Ansgar'),
  Q('Hvem nævner Harald på den store sten i Jelling?', 'sin far og mor | to romerske guder | sine to heste'),
  Q('Hvordan passer man i dag på stenene i Jelling?', 'De står bag glas. | De ligger under jorden. | De er malet over.'),
  V(true, 'Navnet Danmark står på en sten i Jelling.'), V(true, 'En konge kan vælge, hvad der skal stå på hans sten.'), V(false, 'Stenene i Jelling er fra stenalderen.'), V(false, 'Teksten på stenene i Jelling er skrevet med vores bogstaver.'));

/* 5 Danmark bliver kristent */
add('G3-046',
  Q('Hvem var Ansgar?', 'en munk, der fortalte om Jesus | en konge, der boede i Jelling | en smed i Ribe'),
  Q('Hvad skete der med Harald Blåtand omkring år 965?', 'Han blev døbt. | Han rejste til Amerika. | Han blev munk.'),
  Q('Hvad troede folk i Danmark på, før de blev kristne?', 'på Thor og Odin | på Luther | på Grundtvig'),
  Q('»Poppo bar gloende jern og blev ikke brændt.« Hvad er det?', 'noget, man fortalte | noget, vi ved | noget, man har målt'),
  V(true, 'Det tog lang tid, før alle i Danmark var kristne.'), V(true, 'Ansgar kom til Danmark, før Harald blev konge.'), V(false, 'Ansgar byggede jættestuerne.'), V(false, 'Alle i Danmark skiftede tro på den samme dag.'));
add('G3-167',
  Q('Hvilket sprog talte præsten ved gudstjenesten før 1536?', 'latin | dansk | engelsk'),
  Q('Hvem skrev 95 sætninger om det, han var uenig i?', 'Martin Luther | Harald Blåtand | H.C. Andersen'),
  Q('Hvad kunne folk høre i kirken efter 1536?', 'dansk | kun latin | ingenting'),
  Q('Hvad skete der med klostrene efter 1536?', 'De blev lukket. | De blev malet blå. | De blev til museer.'),
  V(true, 'Efter 1536 måtte præster i Danmark gifte sig.'), V(true, 'Der bor også katolikker i Danmark i dag.'), V(false, 'Luther var dansk konge.'), V(false, 'Reformationen skete i vikingetiden.'));
add('G2-040',
  P('Hvilket billede viser Jonas?', 'S:~kalk-jonas=(manden i fisken) | S:~kalk-traeet=(træet med slangen) | S:~kalk-konger=(tre mænd med kroner)'),
  P('Hvilket billede viser Adam og Eva?', 'S:~kalk-traeet=(træet med slangen) | S:~kalk-noa=(skibet med dyrene) | S:~kalk-rig=(den rige og den fattige)'),
  V(true, 'Kalkmalerier blev malet på kirkens vægge og lofter.'), V(true, 'Nogle kalkmalerier lå skjult under kalk i mange år.'), V(false, 'Kalkmalerier er fotografier.'), V(false, 'I middelalderen kunne næsten alle læse Bibelen selv.'));
add('G2-041',
  Q('Hvad skrev Grundtvig mange af?', 'salmer | opskrifter | breve til Thor'),
  Q('Hvad ville Grundtvig have mere af i skolen?', 'sang og samtale | prøver og karakterer | tavshed'),
  V(true, 'Vi synger stadig sange, som Grundtvig skrev.'), V(true, 'Nogle ord i gamle salmer bruger vi ikke mere.'), V(false, 'Grundtvig levede i stenalderen.'), V(false, 'Kun præster må synge en salme af Grundtvig.'));

/* 6 Børn før og nu */
add('G3-626',
  Q('Hvor fik mange familier vand fra i 1925?', 'fra en pumpe | fra en automat | fra en flaske i butikken'),
  Q('Hvordan fik mange familier varme i stuen i 1925?', 'De fyrede i en ovn. | De skruede op for radiatoren. | De tændte en elektrisk varmeblæser.'),
  V(true, 'Børn legede også i 1925.'), V(true, 'I 1925 var radioen noget nyt.'), V(false, 'I 1925 havde alle familier i Danmark bil.'), V(false, 'I 1925 så børn fjernsyn om aftenen.'));
add('G3-194',
  Q('Hvad skulle alle børn lære efter loven fra 1814?', 'at læse og skrive | at tale engelsk | at svømme'),
  Q('Hvem fik en bøde, når et barn på landet blev holdt væk fra undervisningen i 1814?', 'forældrene | læreren | kongen'),
  V(true, 'Børn på landet gik i skole hver anden dag efter 1814.'), V(true, 'Børn på landet i 1814 skulle også hjælpe til hjemme.'), V(false, 'Loven fra 1814 gjaldt kun for drenge.'), V(false, 'I 1814 havde børn på landet idræt på skemaet.'));
add('G3-079',
  Q('Hvor gammel skulle et barn mindst være for at arbejde i en fabrik efter 1873?', '10 år | 5 år | 18 år'),
  Q('Hvor længe måtte et barn på 12 år højst arbejde i en fabrik om dagen efter 1873?', '6½ time | 12 timer | 1 time'),
  Q('Hvilket arbejde sagde loven fra 1873 ikke noget om?', 'arbejde på en gård | arbejde i en tobaksfabrik | arbejde i en tændstikfabrik'),
  Q('Hvorfor ville ejeren af en fabrik i 1870 gerne ansætte børn?', 'De fik mindre i løn. | De var stærkere. | De var bedre til at regne.'),
  V(true, 'Mange børn i tobaksfabrikker trak vejret i luft med støv.'), V(true, 'Fra 1913 måtte skolebørn ikke arbejde i fabrikker.'), V(false, 'Børn i fabrikker i 1870 havde fri hver eftermiddag.'), V(false, 'I dag er der ingen børn i hele verden, der arbejder.'));
add('G3-426',
  Q('Hvad brugte man et vaskebræt til?', 'at gnubbe pletter væk | at stryge skjorter | at sidde på'),
  Q('Hvad gjorde man med tøjet natten før en vaskedag?', 'lagde det i blød | hængte det til tørre | rullede det glat'),
  V(true, 'En vaskedag før vaskemaskinen var hårdt arbejde.'), V(true, 'Vandet til en vaskedag blev varmet over ild.'), V(false, 'Vaskebrættet kørte på batterier.'), V(false, 'Alle danske familier havde en vaskemaskine i 1920.'));
add('G3-736',
  Q('Hvad brugte folk til at lyse med før den elektriske lampe?', 'en petroleumslampe | en skærm med billeder | en solcelle'),
  Q('Hvordan holdt folk maden kølig før køleskabet?', 'De satte den i en kold kælder. | De lagde den i ovnen. | De pakkede den i uld.'),
  V(true, 'Telefonen kom før mobiltelefonen.'), V(true, 'En opfindelse bliver ofte lavet bedre af andre.'), V(false, 'Computeren kom før cyklen.'), V(false, 'Der er ikke mere tilbage at opfinde.'));
add('G3-041',
  Q('Hvorfor rejste mange danskere til Amerika i 1800-tallet?', 'for at få jord og arbejde | for at se en film | for at holde sommerferie'),
  Q('Hvordan kom danskerne til Amerika i 1800-tallet?', 'med skib | med fly | i bil'),
  V(true, 'Et brev hjem fra Amerika var længe undervejs i 1880.'), V(true, 'Nogle af dem, der rejste til Amerika, kom hjem igen.'), V(false, 'Alle, der kom til Amerika, blev rige med det samme.'), V(false, 'Danskerne kunne tale engelsk, før de rejste til Amerika i 1880, for de havde lært det i skolen.'));

/* 7 Krop, grænser og nettet */
add('G3-087',
  Q('Hvor vokser et foster?', 'i livmoderen | i mavesækken | i lungerne'),
  Q('Hvordan får et foster næring?', 'gennem navlestrengen | gennem munden og næsen | gennem huden'),
  V(true, 'En graviditet varer omkring ni måneder.'), V(true, 'Et nyt liv begynder med en ægcelle og en sædcelle.'), V(false, 'Et foster er lige så stort som en baby fra første dag.'), V(false, 'Alle børn er født i den familie, de vokser op i.'));
add('G3-815',
  Q('Du spørger, om du må kramme din ven. Han siger: »Øh … måske.« Hvad gør du?', 'lader være | krammer ham hurtigt | spørger, til han siger ja'),
  Q('Du kilder din ven, og hun vender sig væk. Hvad gør du?', 'holder op | kilder lidt mere | griner højt'),
  V(true, 'Man må gerne sige nej til noget, man sagde ja til i går.'), V(true, 'To gode venner kan have forskellige grænser.'), V(false, 'Når nogen er stille, betyder det altid ja.'), V(false, 'Man skal have en god grund, før man må sige nej til et kram.'));
add('G3-728',
  Q('Hvilken hemmelighed må godt være hemmelig lidt endnu?', 'at vi har købt en gave til Ida | at nogen slår Ida | at en voksen gør noget grimt mod Ida'),
  Q('Hvilken hemmelighed skal siges til en voksen?', 'at en stor dreng truer Emil | at Emil får en cykel i morgen | at vi øver en sang til Emil'),
  V(true, 'Man må fortælle det, selv om man har lovet at tie stille.'), V(true, 'En god overraskelse gør nogen glad, når den kommer frem.'), V(false, 'Når en voksen siger »det er vores hemmelighed«, må man aldrig fortælle det.'), V(false, 'Det er barnets egen skyld, når en hemmelighed gør ondt.'));
add('G3-608',
  Q('Et barn bliver slået. Hvis ansvar er det?', 'den voksnes | barnets | ingens'),
  Q('Hvem kan et barn ringe til på 116\u00a0111?', 'BørneTelefonen | brandvæsenet | skolens kontor'),
  V(true, 'I Danmark er det forbudt at slå børn.'), V(true, 'Et barn må gerne fortælle det til en anden voksen, når den første ikke hjælper.'), V(false, 'Det er i orden at slå et barn, der har været uartigt.'), V(false, 'Det er kun vold, når man kan se et mærke.'));
add('G3-969',
  Q('Hvad er mobning?', 'De samme fire driller Nor hver dag. | Nor og Lea skændes om et spil. | Nor taber i kapløb.'),
  Q('Hvad er et skænderi og ikke mobning?', 'To venner er uenige om en bold. | En gruppe griner ad Lea hver dag. | Ingen må lege med Lea i flere uger.'),
  V(true, 'Mobning kan også ske i beskeder.'), V(true, 'En, der ser mobning, kan hjælpe ved at hente en voksen.'), V(false, 'Den bedste hjælp er at sende den grimme besked videre til alle.'), V(false, 'Den, der bliver mobbet, er selv ude om det.'));
add('G3-882',
  Q('En i et spil spørger, hvor du bor. Hvad skriver du?', '»Det siger jeg ikke.« | »Skolevej 8.« | »Kom forbi på fredag.«'),
  Q('En, du ikke kender, vil have et billede af dig. Hvad gør du?', 'siger det til en voksen | sender ét billede | sender et af min ven'),
  Q('Hvem må kende din adgangskode?', 'du selv og en voksen hjemme | alle børnene i klassen | din bedste ven'),
  Q('Du har taget et sjovt billede af Ali. Hvad gør du, før du deler det?', 'spørger Ali | spørger min bror | spørger ingen'),
  V(true, 'Nogle på nettet er ikke dem, de siger, de er.'), V(true, 'Man kan blokere en, der skriver grimme ting.'), V(false, 'Et billede er væk for altid, når man har slettet det.'), V(false, 'Man skal svare på alle beskeder, man får.'));

/* 8 Bibelen */
add('G2-042',
  Q('Hvem lokker i fortællingen om Adam og Eva?', 'slangen | fuglen | englen'),
  Q('Hvad gør Adam og Eva i fortællingen, da de hører Guds stemme i haven?', 'gemmer sig | fejrer det | sover'),
  V(true, 'Fortællingen om Adam og Eva står i Bibelen.'), V(true, 'I fortællingen spørger Gud: »Hvor er du?«'), V(false, 'I fortællingen må Adam og Eva blive boende i haven.'), V(false, 'I fortællingen er det kun Eva, der spiser af frugten.'));
add('G3-043',
  Q('Hvad gør den yngste søn i fortællingen med sine penge?', 'bruger dem alle | gemmer dem | giver dem til broren'),
  Q('Hvad gør faderen i fortællingen, da den yngste søn kommer hjem?', 'løber ham i møde | låser døren | sender ham væk'),
  V(true, 'I fortællingen bliver den ældste søn vred over festen.'), V(true, 'En lignelse er en kort fortælling, der vil sige noget mere.'), V(false, 'I fortællingen kommer den yngste søn hjem med mange penge.'), V(false, 'I fortællingen vil faderen kun kendes ved den ældste søn.'));
add('G2-043',
  Q('Hvad betyder »vort daglige brød«?', 'det, vi skal bruge for at leve | en kage til søndag | et brød, der er en dag gammelt'),
  Q('Hvad betyder »forlad os vor skyld«?', 'tilgiv os | gå din vej | giv os penge'),
  V(true, 'Mange kristne beder Fadervor, når de er i kirke.'), V(true, 'Bibelen fortæller, at Jesus lærte sine venner bønnen Fadervor.'), V(false, 'Fadervor er en sang om foråret.'), V(false, 'Alle i Danmark skal kunne Fadervor udenad.'));
add('G2-044',
  Q('Hvilken dag fortæller om, at Jesus døde?', 'langfredag | palmesøndag | påskedag'),
  Q('Hvad fortæller påskedag om?', 'at graven var tom | at Jesus blev født | at Jesus red ind i byen'),
  V(true, 'Palmesøndag ligger før langfredag.'), V(true, 'I fortællingen spiser Jesus med sine venner skærtorsdag.'), V(false, 'Påsken handler om, at Jesus blev født.'), V(false, 'Alle, der har påskeferie, er kristne.'));

/* 9 Store spørgsmål og tro */
add('G3-192',
  Q('»Vi skal lufte ud, fordi …« Hvad er en god grund?', 'fordi luften er tung | fordi jeg siger det | fordi det er bedst'),
  Q('»Vi skal have hjelm på, fordi …« Hvad er en god grund?', 'fordi den passer på hovedet | fordi jeg har bestemt det | fordi alle ved det'),
  V(true, 'En påstand kan være forkert.'), V(true, 'Man må gerne skifte mening, når man hører en god grund.'), V(false, 'Den, der råber højest, har de bedste grunde.'), V(false, '»Det er bare sådan« er en god grund.'));
add('G3-100',
  Q('Hvad betyder det, at alle er lige meget værd?', 'Ingen er vigtigere end andre. | Alle er ens. | Alle får lige mange penge.'),
  Q('En pige med krykker kan ikke komme op ad trappen til festen. Hvad viser, at hun er lige så vigtig?', 'Festen bliver flyttet ned. | Hun får et billede fra festen. | Hun får besked om at blive hjemme.'),
  V(true, 'Man er lige så meget værd, når man har lavet en fejl.'), V(true, 'En baby har de samme menneskerettigheder som en voksen.'), V(false, 'Man bliver mere værd af at få gode karakterer.'), V(false, 'Kun voksne har menneskerettigheder.'));
add('G3-708',
  Q('Hvad er en ret for alle børn?', 'at gå i skole | at få en hest | at spise slik hver dag'),
  Q('Hvad er et ønske og ikke en ret?', 'en ny telefon | hjælp hos lægen | tid til at lege'),
  V(true, 'Børn har ret til at blive hørt.'), V(true, 'Børns rettigheder gælder, til de er 18 år.'), V(false, 'Børn, der er uartige, mister deres rettigheder.'), V(false, 'Børns rettigheder gælder kun i skolen.'));
add('G3-191',
  Q('Hvad hedder den hellige bog i islam?', 'Koranen | Toraen | Fadervor'),
  Q('Hvad hedder det hus, hvor jøder samles?', 'en synagoge | en moské | et kloster'),
  Q('Hvem fortæller både jøder, kristne og muslimer om?', 'Abraham | Luther | Odin'),
  Q('Hvilken dag går mange muslimer i moské?', 'fredag | onsdag | mandag'),
  V(true, 'Jøder, kristne og muslimer tror på én Gud.'), V(true, 'Man kan bo i Danmark og have en anden tro end naboen.'), V(false, 'Alle mennesker i verden har den samme religion.'), V(false, 'Kristne samles i en synagoge om søndagen.'));
add('G3-710',
  Q('Hvilken højtid har et lys mere for hver aften i otte dage?', 'hanukka | eid al-fitr | påske'),
  Q('Hvad er lige slut, når muslimer fejrer eid al-fitr?', 'ramadanen | julen | påsken'),
  V(true, 'Eid al-fitr ligger på en ny dato hvert år.'), V(true, 'Mennesker i den samme religion kan fejre på forskellige måder.'), V(false, 'Divali er en fest, hvor alt skal være mørkt.'), V(false, 'Kun kristne har højtider.'));

/* 10 4. maj og mindesten */
add('G3-009',
  Q('Du vil vise bogstaverne på en gammel sten. Hvor tager du billedet?', 'tæt på | langt fra | fra den anden side af vejen'),
  Q('Du vil vise hele kirken og bakken, den står på. Hvad gør du?', 'går langt tilbage | går helt tæt på | peger ned mod jorden'),
  V(true, 'Man spørger, før man tager et billede af et menneske.'), V(true, 'Et billede kan vise en form tydeligt, når det er taget oppefra.'), V(false, 'Man skal kravle op på en mur for at tage et billede oppefra.'), V(false, 'Et billede viser altid alt, hvad der var på stedet.'));
add('G3-078',
  Q('Hvilket land besatte Danmark i 1940?', 'Tyskland | Sverige | England'),
  Q('Hvor flygtede mange jøder fra Danmark hen i 1943?', 'til Sverige | til Tyskland | til Spanien'),
  Q('Hvorfor hængte folk mørke gardiner op under besættelsen?', 'så flyene ikke så lyset | så børnene sov længe | fordi solen var for varm'),
  Q('Hvordan hørte mange den 4. maj 1945, at Danmark var frit?', 'i radioen | på nettet | i et brev'),
  V(true, 'Under besættelsen var der for lidt sukker og kaffe.'), V(true, 'Det var farligt at hjælpe folk på flugt i 1943.'), V(false, 'Besættelsen af Danmark begyndte i vikingetiden.'), V(false, 'Under besættelsen måtte alle skrive og sige, hvad de ville.'));
add('G3-201',
  Q('En gade hedder Møllevej. Hvad kan navnet fortælle?', 'at der har været en mølle | at vejen er lang | at der bor mange børn'),
  Q('En gade hedder Smedegade. Hvad kan navnet fortælle?', 'at der boede smede | at gaden er af jern | at der er langt til havet'),
  V(true, 'En mindesten er sat for at huske noget.'), V(true, 'En gade kan få et nyt navn.'), V(false, 'Der må kun stå mindesten på en kirkegård.'), V(false, 'Alle gader i Danmark har navn efter konger.'));
add('G2-015',
  Q('Hvorfor sætter mange lys i vinduet den 4. maj?', 'for at huske, at Danmark blev frit | for at spare på strømmen | fordi det er jul'),
  Q('En skole hedder Niels Bohrs Skole. Hvordan bruger man historien her?', 'Man giver et navn. | Man laver mad. | Man skriver en lov.'),
  V(true, 'Et museum viser historien frem.'), V(true, 'Man kan huske noget sammen i en klasse.'), V(false, 'En historie passer altid helt, når mange fortæller den.'), V(false, 'Kun konger har en historie, man kan fortælle.'));

/* 11 Job, penge og forbrug */
add('G3-429',
  Q('Hvem hjælper den syge på sygehuset om natten?', 'sygeplejersken | tømreren | bibliotekaren'),
  Q('Hvem bygger et tag på et hus?', 'tømreren | frisøren | pædagogen'),
  V(true, 'En kvinde kan være mekaniker.'), V(true, 'Mange voksne har haft flere forskellige job.'), V(false, 'Kun kvinder kan passe små børn i en børnehave.'), V(false, 'Man skal vælge job for hele livet, når man er ni år.'));
add('G3-427',
  Q('Hvad gør en skrædder?', 'syr tøj | klipper får | maler korn'),
  Q('Hvorfor kunne en fabrik lave mange trøjer på en dag?', 'Den havde maskiner. | Den havde flere får. | Den lå ved havet.'),
  V(true, 'Garn kan laves af uld.'), V(true, 'For 200 år siden blev meget tøj syet derhjemme.'), V(false, 'Det meste nye tøj i danske butikker er syet i Danmark.'), V(false, 'En maskine kan sy tøj, uden at et menneske har arbejdet med det.'));
add('G3-894',
  Q('Hvad er en indtægt?', 'penge, man får for at slå græs | penge, man bruger på en is | penge, man taber'),
  Q('Hvad er en udgift?', 'en billet, man køber | en gave, man får | løn for et arbejde'),
  Q('Du har 60 kr. og bruger 25 kr. Hvor meget er der tilbage?', '35 kr. | 45 kr. | 85 kr.'),
  Q('En bold koster 80 kr. Du sparer 20 kr. op om ugen. Hvor længe går der?', '4 uger | 2 uger | 8 uger'),
  V(true, 'Et budget er en plan, man laver, før pengene er brugt.'), V(true, 'Når man sparer op, venter man med at bruge pengene.'), V(false, 'Man kan bruge flere penge, end man har, uden at det betyder noget.'), V(false, 'Pant er en udgift, når man afleverer flasker.'));
add('G3-901',
  Q('Din ven skal bruge et telt i to dage. Hvad er bedst?', 'at låne et | at købe to | at købe det dyreste'),
  Q('Et par gode bukser har fået et hul. Hvad er bedst?', 'at lappe dem | at smide dem ud | at købe tre par nye'),
  V(true, 'Et tilbud kan få en til at købe noget, man ikke skal bruge.'), V(true, 'En brugt bog kan være lige så god som en ny.'), V(false, 'Den dyreste ting er altid den bedste.'), V(false, 'Ø-mærket betyder, at maden er billig.'));
add('G2-049',
  Q('Hvorfor har en tømrer hjelm på?', 'for at passe på hovedet | for at holde varmen | for at se høj ud'),
  Q('Hvorfor møder en bager på arbejde om natten?', 'så der er brød om morgenen | så han slipper for solen om dagen | så han kan være alene'),
  V(true, 'Nogle mennesker arbejder om søndagen.'), V(true, 'Pauser og gode kolleger er også en del af et godt arbejde.'), V(false, 'Regler for sikkerhed på arbejdet er kun for børn.'), V(false, 'Alle i Danmark holder fri om lørdagen.'));

/* 12 Folkestyret */
add('G3-243',
  Q('Hvem bestemte i Danmark før grundloven i 1849?', 'kongen alene | Folketinget | skolerne'),
  Q('Hvornår fik kvinder lov til at stemme til Folketinget?', 'i 1915 | i 1849 | i 2015'),
  V(true, 'Grundlovsdag er den 5. juni.'), V(true, 'Man skal være fyldt 18 år for at stemme til Folketinget i dag.'), V(false, 'I 1849 måtte alle voksne i Danmark stemme.'), V(false, 'Danmark har ikke brug for en grundlov mere.'));
add('G3-037',
  Q('Hvem vedtager lovene i Danmark?', 'Folketinget | kongen | politiet'),
  Q('Hvem leder regeringen i Danmark?', 'statsministeren | kongen | borgmesteren'),
  Q('Hvem skriver under på en ny lov i Danmark?', 'kongen | en dommer | en lærer'),
  Q('Hvordan bliver man medlem af Folketinget?', 'Man bliver valgt. | Man arver pladsen. | Man køber en stol.'),
  V(true, 'Der er valg til Folketinget mindst hvert fjerde år.'), V(true, 'Folketinget taler om en ny lov, før det stemmer.'), V(false, 'Kongen kan selv finde på en lov og bestemme, at den gælder.'), V(false, 'Statsministeren arver sin plads efter sin far.'));
add('G3-415',
  Q('Hvem bestemmer, om skolen skal have et nyt tag?', 'byrådet | kongen | eleverne alene'),
  Q('Hvem leder møderne i byrådet?', 'borgmesteren | statsministeren | politiet'),
  V(true, 'Børn må gerne skrive et brev til byrådet.'), V(true, 'Byrådet bliver valgt af dem, der bor i kommunen.'), V(false, 'Byrådet bestemmer, hvem der er konge.'), V(false, 'En kommune har penge nok til alt, folk ønsker sig.'));
add('G3-709',
  Q('To forslag får 11 og 13 stemmer. Hvor mange har stemt?', '24 børn | 13 børn | 2 børn'),
  Q('Skoven får 9 stemmer, og stranden får 15. Hvor mange flere fik stranden?', '6 stemmer | 15 stemmer | 24 stemmer'),
  V(true, 'Ved en hemmelig afstemning kan ingen se, hvad man har stemt.'), V(true, 'En stemmeseddel med to kryds tæller ikke med.'), V(false, 'Man må stemme to gange, når man er i tvivl.'), V(false, 'De, der tabte afstemningen, må aldrig sige deres mening igen.'));
add('G3-038',
  Q('Hvad betaler vi sammen gennem skatten?', 'veje | biografbilletter | is'),
  Q('Hvad betaler man selv?', 'et spil til computeren | politiets nye biler | brandvæsenet'),
  V(true, 'Skatten er med til at betale for sygehuse.'), V(true, 'Voksne, der arbejder, betaler skat af deres løn.'), V(false, 'Skat er en gave til kongen.'), V(false, 'Man skal betale brandvæsenet, før det slukker ilden.'));
add('G3-898',
  Q('Hvad får en frivillig for sit arbejde?', 'glæden ved at hjælpe | en høj løn hver måned | en ny bil'),
  Q('Hvad er en forening?', 'folk, der er gået sammen om noget | en butik, der sælger tøj til sport | en lov om sport'),
  V(true, 'En forening har en bestyrelse, som medlemmerne vælger.'), V(true, 'Børn kan være med til frivilligt arbejde.'), V(false, 'Alle i Danmark skal være med i en forening.'), V(false, 'En frivillig er en, der ikke kan få et arbejde.'));
return T;
};
