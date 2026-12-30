/**
 * _da-units-world-2-checks-data.js: the questions of the evalueringer of the 2. klasse units of natur/teknologi, sundhed, samfund, færdsel and
 * kristendomskundskab (batch da-units-world-2, 2026-12-30), read by da.units-world-2-checks.js. Written for these checks. The pupil reads, or the
 * teacher reads the question and the answers aloud; the pupil rings an answer, the tick or the cross.
 *   V(true|false, 'Sætning.', fig?)          rigtigt / forkert
 *   P('Spørgsmål?', 'right | wrong …', fig?)  pictures, the right one first
 *   Q('Spørgsmål?', 'right | wrong | …')      a few words, the right ones first
 * 'figure=ord' prints the word under the picture, '=(ord)' keeps it for the key. In a type the first questions belong to form A and B of the unit
 * check, the last two of a type of the year (year.build.js) to the check of the year.
 */
'use strict';
const T = {};
const V = (yn, q, f) => ({ q, yn, f });
const P = (q, s, f, o) => ({ q, pics: s.split('|').map((x) => x.trim()), f, ...o });
const Q = (q, s, f, o) => { const [right, ...wrong] = s.split('|').map((x) => x.trim()); return { q, right, wrong, f, ...o }; };
const add = (id, ...items) => { T[id] = items; };

/* 1 Skoven */
add('G2-017',
  Q('Hvilket dyr laver bunker af jord på plænen?', 'muldvarpen | ræven | egernet'),
  Q('Hvilket dyr hakker hul i en gammel stamme?', 'spætten | musen | rådyret'),
  V(true, 'Et dyr kan have været et sted, selv om man ikke ser det.'), V(true, 'En fjer på jorden er også et spor.'), V(false, 'Når en kogle er gnavet, er det kun ræven, der kan have gjort det.'), V(false, 'Rådyret graver sig ned i jorden, når det sover.'));
add('G2-698',
  Q('Haren spiser græs. Ræven spiser haren. Hvem er rovdyret?', 'ræven | haren | græsset'),
  Q('Larven spiser et blad. Musvitten spiser larven. Hvem er planteæderen?', 'larven | musvitten | bladet'),
  Q('Hvad står først i en fødekæde i skoven?', 'en plante | et rovdyr | en fugl'),
  Q('Et år er der næsten ingen mus i skoven. Hvem mangler mad?', 'uglen | egernet | rådyret'),
  V(true, 'Et rovdyr kan også selv blive spist.'), V(true, 'Rådyret er en planteæder.'), V(false, 'En planteæder fanger andre dyr.'), V(false, 'Fødekæden begynder med det største dyr.'));
add('G2-380',
  Q('Hvad bruger spætten sit hårde næb til?', 'at hakke i træ | at grave i havbunden | at samle nektar'),
  Q('Anden har hud mellem tæerne. Hvad er det godt til?', 'at svømme | at klatre | at gemme mad'),
  Q('Muldvarpen har brede forben. Hvad er de gode til?', 'at grave | at flyve | at klatre'),
  Q('Hvad hjælper egernet med at holde balancen?', 'halen | ørerne | tænderne'),
  V(true, 'Et dyr med tyk pels klarer sig bedre i kulde.'), V(true, 'Uglens store øjne er gode, når der kun er lidt lys.'), V(false, 'En fisk kan trække vejret på land hele dagen.'), V(false, 'Alle fugle har det samme slags næb.'));
add('G2-600',
  Q('Mælkebøttens frø har en lille faldskærm. Hvad flytter dem?', 'vinden | regnormen | et egern'),
  Q('Et frø med små kroge sidder på din strømpe. Hvem flytter det videre?', 'du selv | havet | en fugl'),
  V(true, 'En fugl kan flytte et frø ved at spise et bær.'), V(true, 'Et agern, egernet har glemt, kan blive til et træ.'), V(false, 'Et frø kan kun vokse lige under sin egen plante.'), V(false, 'Tunge nødder svæver længst med vinden.'));
add('G2-023',
  Q('Hvad bliver et visnet blad til, når det rådner?', 'jord | plast | en sten'),
  Q('Hvem spiser visne blade nede i jorden?', 'regnormen | ræven | spætten'),
  Q('Hvad ligger der stadig efter ti år i jorden?', 'en plastpose | et æbleskrog | et egeblad'),
  Q('Hvornår rådner et blad hurtigst?', 'når det er lunt og fugtigt | når det fryser | når det ligger helt tørt'),
  V(true, 'Der er små hjælpere i jorden, som man ikke kan se.'), V(true, 'En svamp kan vokse på dødt træ.'), V(false, 'Et æbleskrog rådner kun, hvis man putter det i en pose.'), V(false, 'En dåse rådner lige så hurtigt som et blad.'));

/* 2 Maden */
add('G2-363',
  P('Hvilken grøntsag er roden af planten?', 'vegetables/carrot=(guleroden) | vegetables/tomato=(tomaten) | vegetables/broccoli=(broccolien)'),
  P('Hvilken mad er blomsten af planten?', 'vegetables/broccoli=(broccolien) | vegetables/corn=(majsen) | vegetables/potato=(kartoflen)'),
  Q('Hvilken del af planten er salat?', 'bladene | roden | frøene'),
  Q('Hvilken del af planten er en ært?', 'frøet | roden | stænglen'),
  V(true, 'Der er frø inde i en agurk.'), V(true, 'Et kålhoved er mange blade tæt sammen.'), V(false, 'Bønner er rødder.'), V(false, 'Et æble er en slags blad.'));
add('G3-718',
  P('Hvad kan vi plukke på en dansk mark i juni?', 'fruits/strawberry=(jordbær) | fruits/banana=(bananer) | fruits/orange=(appelsiner)'),
  P('Hvad kan vi plukke fra et dansk træ i september?', 'fruits/apple=(æbler) | fruits/banana=(bananer) | fruits/orange=(appelsiner)'),
  V(true, 'Grønkål kan stå ude, selv om det fryser.'), V(true, 'Kartofler kan gemmes hele vinteren.'), V(false, 'Danske kirsebær er modne i januar.'), V(false, 'Bananer vokser i danske haver.'));
add('G2-123',
  Q('Hvor bliver mælken til ost?', 'på mejeriet | hos bageren | på marken'),
  Q('Hvad bliver smør lavet af?', 'fløde | mel | æg'),
  V(true, 'Mælken bliver varmet op, før vi køber den.'), V(true, 'En ost kan ligge længe på lager, før den bliver spist.'), V(false, 'Yoghurt bliver lavet af appelsiner.'), V(false, 'Kun kalve kan drikke mælk.'));
add('G2-803',
  Q('Hvilken mad giver mange byggesten til kroppen?', 'bønner | en blomme | et glas saft'),
  Q('Hvilken mad giver meget energi til en lang gåtur?', 'rugbrød | agurk | vand'),
  Q('Hvad er bedst, når du er tørstig?', 'vand | sodavand | kakao'),
  Q('Hvad giver mange vitaminer?', 'en peberfrugt | en skefuld olie | et glas vand'),
  V(true, 'Den samme mad kan give både energi og byggesten.'), V(true, 'Fisk er med til at bygge kroppen.'), V(false, 'Børn får nok af alt ved at spise én slags mad.'), V(false, 'Kroppen bruger ingen energi, når man sidder stille.'));
add('G2-693',
  Q('Hvilken spand skal et æbleskrog i?', 'madaffald | plast | papir'),
  Q('Du er mæt og har en halv bolle tilbage. Hvad er bedst?', 'at gemme den til senere | at smide den ud | at lægge den i skuffen i en uge'),
  V(true, 'En madkasse kan bruges igen og igen.'), V(true, 'En æblebåd, der er blevet brun, kan godt spises.'), V(false, 'Der bliver mindre affald, når hver ting i madpakken har sin egen pose.'), V(false, 'En brugt papirserviet skal i spanden til papir.'));

/* 3 Kroppen og sanserne */
add('G2-018',
  Q('Hvad sidder inde i hovedet?', 'hjernen | hjertet | lungerne'),
  Q('Hvad sidder i brystet?', 'hjertet | mavesækken | hjernen'),
  Q('Hvor kommer maden først hen, når du har sunket den?', 'ned i mavesækken | ind i lungerne | op i hjernen'),
  Q('Hvilken del styrer dine arme og ben?', 'hjernen | nyrerne | maven'),
  V(true, 'Hjertet slår også, når vi sover.'), V(true, 'Lungerne bliver større, når vi trækker vejret ind.'), V(false, 'Hjertet sidder nede i maven.'), V(false, 'Maden ligger i lungerne, til den er brugt.'));
add('G2-064',
  Q('Hvad kommer der, når en mælketand er faldet ud?', 'en ny og større tand | en mindre mælketand | et hul, der altid er der'),
  Q('Hvilke tænder bider du et stykke af æblet med?', 'fortænderne | kindtænderne | visdomstænderne'),
  Q('Hvilke tænder tygger maden helt fint?', 'kindtænderne | fortænderne | hjørnetænderne'),
  Q('Hvilken tand er spids?', 'hjørnetanden | kindtanden | fortanden'),
  V(true, 'En voksen har plads til flere tænder end et lille barn.'), V(true, 'Mælketænder skal også børstes.'), V(false, 'Alle børn taber den første tand på deres fødselsdag.'), V(false, 'De blivende tænder falder ud efter et år.'));
add('G2-065',
  Q('Hvad er yderst på den del af tanden, du kan se?', 'emaljen | nerven | blodet'),
  Q('Hvad inde i tanden kan gøre ondt?', 'nerven | emaljen | tandpastaen'),
  V(true, 'Der sidder en del af tanden nede i kæben.'), V(true, 'Et lille hul i en tand kan være der, uden at det gør ondt.'), V(false, 'Bakterierne i munden forsvinder, når man spiser sukker.'), V(false, 'Emaljen er blød som en svamp.'));
add('G2-067',
  P('Hvem finder vej i mørke ved at lytte til ekkoet?', 'animals/bat=(flagermusen) | farm animals/hen=(hønen) | insects and bugs/butterfly=(sommerfuglen)'),
  P('Hvem er bedst til at følge en lugt?', 'animals/dog=(hunden) | farm animals/hen=(hønen) | su/hare=(haren)'),
  V(true, 'Nogle dyr kan høre lyde, vi ikke kan høre.'), V(true, 'Kattens knurhår hjælper den, når der er mørkt.'), V(false, 'Alle dyr ser lige så godt som mennesker.'), V(false, 'Regnormen finder vej med sine store øjne.'));
add('G2-884',
  Q('Musikken er så høj, at det gør ondt i ørerne. Hvad gør du?', 'skruer ned eller går væk | skruer lidt op | lukker øjnene'),
  Q('Solen er skarp på stranden. Hvad passer på huden?', 'solcreme og tøj | koldt vand | en lygte'),
  V(true, 'Høj lyd i lang tid kan skade hørelsen.'), V(true, 'Et høreapparat hjælper et øre, der hører dårligt.'), V(false, 'Man bliver kun skoldet af solen om sommeren i andre lande.'), V(false, 'Med solbriller på må man gerne kigge på solen.'));

/* 4 Himlen og vejret */
add('G2-368',
  Q('Hvorfor bliver det nat?', 'Jorden drejer rundt. | Solen slukker. | Månen skubber Solen væk.'),
  Q('Det er dag i Danmark. Hvordan er det på den anden side af Jorden?', 'Der er nat. | Der er også dag. | Der er hverken dag eller nat.'),
  Q('Hvor lang tid bruger Jorden på at dreje én gang rundt?', 'et døgn | en time | en måned'),
  Q('Hvornår er det nat i Danmark?', 'når Danmark vender væk fra Solen | når Solen er slukket | når Månen dækker Solen'),
  V(true, 'Solen skinner et sted på Jorden, mens vi sover.'), V(true, 'Om sommeren er natten kortere end om vinteren.'), V(false, 'Solen flyver rundt om Jorden en gang om dagen.'), V(false, 'Om natten er det mørkt på hele Jorden.'));
add('G1-635',
  Q('Hvor kommer Månens lys fra?', 'Solen | stjernerne | Månen selv'),
  Q('Hvor længe går der fra fuldmåne til fuldmåne?', 'omkring en måned | en uge | et år'),
  V(true, 'Man kan nogle gange se Månen om dagen.'), V(true, 'Skyer kan skjule Månen en hel aften.'), V(false, 'Månen har den samme form hver aften.'), V(false, 'Månen er væk for altid, når vi ikke kan se den.'));
add('G2-367',
  Q('Hvad kalder vi det, når Månen er helt rund?', 'fuldmåne | nymåne | halvmåne'),
  Q('Hvad kalder vi det, når vi slet ikke kan se Månen?', 'nymåne | fuldmåne | halvmåne'),
  Q('Hvad sker der med Månen efter nymåne?', 'Den vokser lidt hver aften. | Den bliver rund med det samme. | Den bliver væk i et år.'),
  Q('Der var fuldmåne i går. Hvad sker der i de næste dage?', 'Vi ser mindre og mindre af den. | Vi ser mere og mere af den. | Den bliver ved med at være rund.'),
  V(true, 'Månen er lige stor, også når vi kun ser en smal bue.'), V(true, 'Mellem nymåne og fuldmåne er der en halvmåne.'), V(false, 'En sky har spist den del af Månen, vi ikke kan se.'), V(false, 'Der er fuldmåne hver aften i december.'));
add('G2-136',
  Q('Hvad er et varsel?', 'et tegn på, hvordan vejret bliver | en slags paraply | et apparat, der måler vind'),
  Q('Hvordan finder man ud af, om et varsel passer?', 'Man skriver ned og tæller. | Man spørger én ven. | Man ser efter én gang.'),
  V(true, 'Folk så på himlen og dyrene, før der var vejrudsigter.'), V(true, 'Et varsel kan tage fejl.'), V(false, 'Når et varsel passer én gang, passer det hver gang.'), V(false, 'Mørke skyer betyder, at det bliver tørt hele dagen.'));

/* 5 Rask og sund */
add('G2-133',
  Q('Hvilken sygdom giver små blærer, der klør?', 'skoldkopper | forkølelse | hovedpine'),
  Q('Hvilken sygdom giver løbende næse og hoste?', 'forkølelse | roskildesyge | skoldkopper'),
  V(true, 'Et barn med feber har brug for ro.'), V(true, 'Et barn med lus har ikke gjort noget forkert.'), V(false, 'Man bliver syg, fordi man har været uartig.'), V(false, 'Når man har kastet op om natten, skal man i skole næste morgen.'));
add('G2-800',
  Q('Hvad stopper mange bakterier, før vi spiser?', 'at vaske hænder med sæbe | at puste på maden | at tørre hænderne i trøjen'),
  Q('Du skal hoste. Hvor hoster du hen?', 'i ærmet | i hånden | ud i luften'),
  Q('Hvad er en vaccine til for?', 'at kroppen kan stå imod en sygdom | at man bliver højere | at man sover bedre'),
  Q('Hvem giver børn deres vacciner?', 'lægen | tandlægen | læreren'),
  V(true, 'Virus er så små, at man ikke kan se dem.'), V(true, 'Smitte kan sidde på et dørhåndtag.'), V(false, 'Alle bakterier er farlige.'), V(false, 'Man kan se på et glas, om der er virus på det.'));
add('G2-379',
  Q('Hvorfor er det godt at bevæge sig hver dag?', 'Hjertet og musklerne bliver stærke. | Man bliver aldrig forkølet. | Tænderne bliver hvide.'),
  Q('Hvorfor børster vi tænder om aftenen?', 'Så sidder der ikke mad på dem hele natten. | Så smager maden bedre. | Så vokser de hurtigere.'),
  V(true, 'En vane er noget, man gør tit.'), V(true, 'Man kan øve sig på en ny vane.'), V(false, 'Det er nok at vaske hænder én gang om dagen.'), V(false, 'Frisk luft er kun godt om sommeren.'));
add('G2-019',
  Q('Hvad gør kroppen, mens du sover?', 'Den hviler og vokser. | Den slukker helt. | Den bliver mindre.'),
  Q('Hvad hjælper dig med at falde i søvn?', 'ro og mørke | en spændende film | sodavand'),
  V(true, 'Et barn har brug for mere søvn end en voksen.'), V(true, 'Man kan blive hurtigere sur, når man har sovet for lidt.'), V(false, 'Hjernen laver ingenting om natten.'), V(false, 'Børn på otte år har kun brug for fem timers søvn.'));
add('G2-904',
  Q('Du har ondt i en tand. Hvem kan hjælpe?', 'tandlægen | frisøren | bibliotekaren'),
  Q('Hvem kommer på skolen og måler, hvor høj du er?', 'sundhedsplejersken | lægevagten | tandlægen'),
  V(true, 'Man må gerne tale med sundhedsplejersken om noget, man er ked af.'), V(true, 'Når det haster meget, og nogen er i livsfare, ringer man 112.'), V(false, 'Man ringer 112, når man har fået en splint i fingeren.'), V(false, 'Når man har ondt i en tand, skal man vente, til det gør rigtig ondt.'));

/* 6 Vand og luft */
add('G2-902',
  Q('Hvornår er det koldest?', 'ved 8 graders frost | ved 3 graders frost | ved 5 plusgrader'),
  Q('Hvornår er det varmest?', 'ved 9 plusgrader | ved 2 plusgrader | ved 9 graders frost'),
  Q('Hvad sker der med vand udenfor, når det er 6 graders frost?', 'Det bliver til is. | Det koger. | Det bliver ved med at være vand.'),
  Q('Termometeret viser 20 grader. Hvor hænger det?', 'inde i en stue | i en fryser | ude i sneen'),
  V(true, 'Fem graders frost skriver man med en streg foran tallet.'), V(true, 'Den røde streg stiger, når det bliver varmere.'), V(false, 'Ved 0 grader er der ingen temperatur.'), V(false, 'Det er varmere ved 10 graders frost end ved 1 grads frost.'));
add('G2-596',
  Q('Hvad kan smelte og blive hårdt igen?', 'smør | et stegt æg | brændt papir'),
  Q('Hvad kan ikke blive, som det var før?', 'en bagt kage | en isterning, der er smeltet | smeltet chokolade'),
  Q('Hvad sker der med en isterning på et varmt bord?', 'Den smelter. | Den fryser. | Den koger.'),
  Q('En vandpyt fryser om natten. Hvad kan den blive til, når solen kommer?', 'vand igen | sand | olie'),
  V(true, 'Smeltet stearin bliver hårdt, når det er koldt.'), V(true, 'Is er frossent vand.'), V(false, 'Et kogt æg bliver råt igen i køleskabet.'), V(false, 'Vand fryser hurtigst ved siden af en varm ovn.'));
add('G2-691',
  Q('Hvad bliver liggende på bunden, når man har rørt rundt i vandet?', 'sand | salt | sukker'),
  Q('Hvad lægger sig oven på vandet?', 'madolie | sand | saft'),
  V(true, 'Vand med salt i kan se helt klart ud.'), V(true, 'Sukker opløses hurtigere, når man rører rundt.'), V(false, 'Når sukkeret ikke kan ses, er det væk.'), V(false, 'Små sten opløses i vand, hvis man venter lidt.'));
add('G2-744',
  Q('Et fad med vand står i solen. Om aftenen er det tomt. Hvor er vandet?', 'i luften | inde i fadet | tilbage i hanen'),
  Q('Hvor tørrer et vådt håndklæde hurtigst?', 'ude i solen og vinden | nede i en taske | i en lukket skuffe'),
  V(true, 'Vand kan blive til damp, man ikke kan se.'), V(true, 'Med låg på glasset bliver der mere vand tilbage.'), V(false, 'Vand forsvinder kun, når nogen drikker det.'), V(false, 'Tøj kan ikke tørre, når der er vind.'));
add('G2-071',
  Q('Hvad er vind?', 'luft, der bevæger sig | kold røg | skyer, der drypper'),
  Q('Hvad fortæller ordet »østenvind«?', 'hvor vinden kommer fra | hvor hurtig vinden er | hvad klokken er'),
  V(true, 'Man kan se på et flag, hvor vinden blæser hen.'), V(true, 'Vinden kan komme fra flere retninger på én dag.'), V(false, 'En vindfløj laver vinden.'), V(false, 'Vestenvind blæser mod vest.'));

/* 7 Teknik */
add('G2-585',
  Q('Hvad er bedst til en regnjakke?', 'et stof med et lag gummi | tyndt papir | bomuld'),
  Q('Hvad suger mest vand, når man har spildt?', 'et håndklæde af bomuld | en plastpose | en gummistøvle'),
  V(true, 'Et vandtæt stof holder vandet ude.'), V(true, 'Man kan prøve et stof af med dråber.'), V(false, 'Et stof er vandtæt, når det har en mørk farve.'), V(false, 'En vandtæt pose suger vandet til sig.'));
add('G2-746',
  P('Hvilken ting er en vægtstang?', 'N:@kubein=(kobenet) | w:sten=(stenen) | w:kudde=(puden)'),
  Q('Hvad er lettest, når en tung kasse skal op i en bil?', 'at skubbe den op ad et bræt | at løfte den lige op | at kaste den op'),
  V(true, 'En rampe gør det lettere at få noget tungt op.'), V(true, 'En enkel maskine kan virke uden strøm.'), V(false, 'Et hjul virker kun, når det er lavet af gummi.'), V(false, 'Jo kortere stangen er, jo lettere er det at løfte en sten med den.'));
add('G2-115',
  Q('Hvad får møllens vinger til at dreje?', 'vinden | vandet | solen'),
  Q('Hvad laver en moderne vindmølle?', 'strøm | mel | vind'),
  V(true, 'Der kan stå vindmøller ude i havet.'), V(true, 'En møller fra gamle dage malede korn til mel.'), V(false, 'En vindmølle virker bedst, når det er helt stille.'), V(false, 'Strømmen fra møllen bliver kørt ud i lastbiler.'));
add('G2-073',
  Q('Hvad får strøm fra et batteri?', 'en lommelygte | en komfurplade | en opvaskemaskine'),
  Q('Hvad får strøm fra stikkontakten hele tiden?', 'et køleskab | en fjernbetjening | et armbåndsur'),
  Q('Batteriet er brugt op. Hvor skal det hen?', 'i kassen til gamle batterier | i skraldespanden | ud på jorden'),
  Q('En ledning er gået i stykker. Hvad gør du?', 'siger det til en voksen | prøver, om den virker | sætter tape på'),
  V(true, 'Nogle batterier kan lades op og bruges igen.'), V(true, 'Strøm fra en stikkontakt er farlig.'), V(false, 'Man må gerne stikke en gaffel i stikkontakten, når lampen er slukket.'), V(false, 'Et lille, rundt batteri er ufarligt at have i munden.'));
add('G2-694',
  Q('Hvad sparer mest vand?', 'et kort bad | at fylde badekarret | at lade hanen løbe'),
  Q('Hvad sparer strøm?', 'at slukke lyset, når vi går | at lade døren til køleskabet stå åben | at tænde alle lamper'),
  V(true, 'Det koster strøm at varme vand.'), V(true, 'En hane, der drypper, bruger vand hele dagen.'), V(false, 'Vandet i hanen kommer aldrig til at mangle, så man kan bare lade det løbe.'), V(false, 'En skærm bruger ingen strøm, når der ikke er nogen, der ser på den.'));

/* 8 Danmark og verden */
add('G2-369',
  Q('Nord er opad på kortet. Hvor er syd?', 'nedad | til højre | til venstre'),
  Q('Nord er opad på kortet. Hvor er vest?', 'til venstre | til højre | nedad'),
  V(true, 'Solen står op i øst.'), V(true, 'Nord og syd ligger over for hinanden.'), V(false, 'Når man vender sig om, flytter nord sig også.'), V(false, 'Øst og vest er det samme.'));
add('G2-199',
  Q('Hvilken by er Danmarks hovedstad?', 'København | Aarhus | Odense'),
  Q('Hvilken landsdel hænger sammen med Tyskland?', 'Jylland | Fyn | Sjælland'),
  Q('Hvad kører man over fra Fyn til Sjælland?', 'Storebæltsbroen | Øresundsbroen | en mark'),
  Q('Hvilken ø ligger længst mod øst?', 'Bornholm | Fyn | Sjælland'),
  V(true, 'Odense ligger på Fyn.'), V(true, 'Der går en bro fra Danmark til Sverige.'), V(false, 'Aarhus er en ø.'), V(false, 'København ligger i Jylland.'));
add('G2-028',
  Q('Hvilket land er med i Norden?', 'Finland | Tyskland | Italien'),
  Q('Hvad er ens i alle fem flag i Norden?', 'Der er et kors. | Der er en løve. | De er røde.'),
  V(true, 'Stockholm er hovedstaden i Sverige.'), V(true, 'Island er en ø.'), V(false, 'Der er ti lande i Norden.'), V(false, 'Norges hovedstad hedder Helsinki.'));
add('G2-370',
  Q('I hvilken verdensdel ligger Danmark?', 'Europa | Afrika | Asien'),
  Q('Hvilken verdensdel er dækket af is?', 'Antarktis | Europa | Afrika'),
  V(true, 'Der er mere hav end land på Jorden.'), V(true, 'Der er mange lande i Afrika.'), V(false, 'Danmark er en verdensdel.'), V(false, 'Kina ligger i Sydamerika.'));
add('G2-753',
  Q('Hvad har naturen selv lavet?', 'en klit | en havn | en jernbane'),
  Q('Hvad har mennesker lavet?', 'en kornmark | en å | en klint'),
  V(true, 'Nogle skove er plantet af mennesker.'), V(true, 'Havet kan ændre en kyst.'), V(false, 'Alt, hvad der er grønt, har naturen lavet helt alene.'), V(false, 'En vej vokser frem, når det regner.'));

/* 9 Foråret og sommeren */
add('G2-903',
  Q('Karsen er gul og meget lang. Hvad har den manglet?', 'lys | vand | en potte'),
  Q('Hvorfor kan et frø spire i mørke?', 'Der er mad inde i frøet. | Det kan se i mørke. | Det spiser jorden.'),
  V(true, 'I et godt forsøg ændrer man én ting ad gangen.'), V(true, 'En plante kan få for lidt vand.'), V(false, 'Planter vokser bedst i et mørkt skab.'), V(false, 'Når to bakker ikke får det samme vand, kan man se, hvad lyset gør.'));
add('G2-601',
  Q('Hvad henter humlebien i blomsten?', 'nektar | vand | æbler'),
  Q('Hvad sidder fast på humlebiens hår?', 'blomsterstøv | græs | sand'),
  Q('Hvad kan en æbleblomst blive til, når der har været en bi?', 'et æble | en ny bi | et blad'),
  Q('Hvad lokker insekterne til blomsten?', 'farve og duft | en høj lyd | kulde'),
  V(true, 'Uden insekter ville vi få færre bær.'), V(true, 'Bien bærer blomsterstøv fra blomst til blomst.'), V(false, 'Bien flytter blomsterstøvet, fordi blomsten har bedt om det.'), V(false, 'Blomster dufter for at jage insekterne væk.'));
add('G2-743',
  Q('Hvor mange ben har et insekt?', 'seks | otte | fire'),
  Q('Hvilket dyr er ikke et insekt?', 'edderkoppen | myren | mariehønen'),
  V(true, 'En lup får små dyr til at se større ud.'), V(true, 'Man sætter dyret tilbage, hvor man fandt det.'), V(false, 'Alle smådyr har ben.'), V(false, 'En snegl er et insekt med hus.'));
add('G2-066',
  Q('Hvor finder du nemmest en bænkebider?', 'under en gammel stamme | på en varm sten i solen | inde i en blomst'),
  Q('Hvad sker der med en bænkebider, der ligger længe i solen?', 'Den tørrer ud. | Den får vinger. | Den vokser.'),
  V(true, 'En bænkebider er ikke et insekt.'), V(true, 'I et forsøg med dyr skal dyrene have det godt.'), V(false, 'Bænkebidere bider mennesker.'), V(false, 'Når man har set på én bænkebider, ved man, hvad alle gør.'));
add('G2-365',
  P('Hvad kommer lige før sommerfuglen?', 'P:puppa=(puppen) | P:agg=(ægget) | P:larv=(larven)'),
  P('Hvad kommer lige efter ægget?', 'P:larv=(larven) | P:puppa=(puppen) | P:fjaril=(sommerfuglen)'),
  Q('Hvad får haletudsen, før den går på land?', 'ben | vinger | pels'),
  Q('Hvor lægger frøen sine æg?', 'i vandet | i et træ | i sandet'),
  V(true, 'Haletudsen lever i vand.'), V(true, 'Larven spiser meget, før den bliver til en puppe.'), V(false, 'Sommerfuglen dør, når puppen åbner sig.'), V(false, 'En haletudse har fire ben, når den kommer ud af ægget.'));

/* 10 Ved kysten */
add('G2-137',
  P('Hvilket dyr har to skaller?', 'su/blamussla=(blåmuslingen) | su/strandkrabba=(strandkrabben) | o:torsk=(torsken)'),
  P('Hvilket dyr har klosakse?', 'su/strandkrabba=(strandkrabben) | ocean life/seal=(sælen) | beach/seagull=(mågen)'),
  V(true, 'Når man har kigget under en sten, lægger man den tilbage.'), V(true, 'Rav kommer fra gamle træer.'), V(false, 'Tang er et dyr med mange arme.'), V(false, 'Vandet stiger og falder lige meget ved alle danske kyster.'));
add('G2-116',
  Q('Hvad skal et dige holde ude?', 'havet | vinden | køerne'),
  Q('Hvorfor er der græs på diget?', 'Rødderne holder på jorden. | Det er pynt til turister. | Det gør vandet varmt.'),
  V(true, 'Et bredt dige står bedre end et smalt.'), V(true, 'Bag diget kan der bo mennesker.'), V(false, 'Et dige af tørt sand holder længst.'), V(false, 'Når det er stille vejr, er der stormflod.'));
add('G2-118',
  Q('Du vil gerne bade. Hvem skal være med?', 'en voksen | en ven på din alder | ingen'),
  Q('Livredderens flag er rødt. Hvad betyder det?', 'Lad være med at bade. | Vandet er varmt. | Der er is i kiosken.'),
  Q('Nogen råber om hjælp ude i vandet. Hvad gør du?', 'henter en voksen med det samme | svømmer derud | venter lidt'),
  Q('Hvor bader man sikkert?', 'hvor man kan nå bunden | langt ude | hvor ingen kan se en'),
  V(true, 'Også den, der kan svømme, skal passe på.'), V(true, 'Vinden kan blæse et badedyr langt ud.'), V(false, 'Når man har badevinger på, behøver ingen voksen at se efter.'), V(false, 'Den, der er god til at svømme, kan godt bade alene.'));
add('G2-885',
  Q('Hvad er bedst, når trøjen har fået et hul?', 'at sy den | at købe en ny | at smide den ud'),
  Q('Hvad er genbrug?', 'Nogen bruger tingen en gang til. | Man smider tingen ud. | Man køber to af tingen.'),
  V(true, 'Man kan låne en ting, man kun skal bruge én gang.'), V(true, 'Man får penge tilbage, når man afleverer en flaske med pant.'), V(false, 'Det er lige meget, hvor meget vi køber, når bare vi sorterer.'), V(false, 'Alt affald skal i den samme spand.'));
add('G2-348',
  P('Hvilken ting er af metal?', 'P:burk1=(dåsen) | !avis=(avisen) | P:lada=(papkassen)'),
  P('Hvilken ting er af glas?', 'P:syltburk=(syltetøjsglasset) | P:lada=(papkassen) | P:burk1=(dåsen)'),
  V(true, 'Gamle aviser kan blive til nyt papir.'), V(true, 'To ting kan ligne hinanden og være af hver sit materiale.'), V(false, 'En plastflaske og en glasflaske skal i den samme spand.'), V(false, 'Pap er lavet af metal.'));

/* the parts the teacher watches (rubrics/da.json) */
const WRITE = {
  'G2-595': [{ id: 'is', prompt: 'Vi vil vide, hvor en isterning smelter langsomst: på bordet eller i en vante. Læg en plan for forsøget, og fortæl den.' }, { id: 'klud', prompt: 'Vi vil vide, hvor en våd klud tørrer hurtigst: på bordet eller på en snor. Læg en plan for forsøget, og fortæl den.' }],
  'G2-701': [{ id: 'langt', prompt: 'Byg en lille bil, der ruller langt. Prøv den, lav én ting om, og fortæl.' }, { id: 'lige', prompt: 'Byg en lille bil, der kører lige ud. Prøv den, lav én ting om, og fortæl.' }],
  'G2-833': [{ id: 'bibliotek', prompt: 'Find vej på kortet fra stationen til biblioteket. Vis med fingeren, og fortæl ruten til en, der ikke kan se kortet.' }, { id: 'butik', prompt: 'Find vej på kortet fra kirken til butikken. Vis med fingeren, og fortæl ruten til en, der ikke kan se kortet.' }],
  'G2-614': [{ id: 'frikvarter', prompt: 'Hvad skal klassen lave i det næste regnvejrsfrikvarter? Sig, hvad du mener, og hvorfor. Lyt til de andre, og find en aftale sammen.' }, { id: 'musik', prompt: 'Hvad skal klassen høre, mens I rydder op? Sig, hvad du mener, og hvorfor. Lyt til de andre, og find en aftale sammen.' }],
  'G2-686': [{ id: 'cykel', prompt: 'Vi leger, at du ringer 112. En pige er væltet på cykel foran skolen og kan ikke rejse sig. Hvad siger du?' }, { id: 'roeg', prompt: 'Vi leger, at du ringer 112. Der kommer røg ud af et skur ved skolen. Hvad siger du?' }],
  'G2-750': [{ id: 'jonas', prompt: 'Læg billederne i rækkefølge, og fortæl historien om Jonas.' }, { id: 'josef', prompt: 'Læg billederne i rækkefølge, og fortæl historien om Josef.' }],
  'G2-190': [{ id: 'arbejde', prompt: 'Interview en voksen på skolen om arbejdet. Stil tre spørgsmål, og fortæl så, hvad du fik at vide.' }, { id: 'fritid', prompt: 'Interview en voksen på skolen om noget, han eller hun godt kan lide at lave. Stil tre spørgsmål, og fortæl så, hvad du fik at vide.' }],
};
Object.assign(T, require('./_da-units-world-2-checks-data-sam.js')({ V, P, Q }));
/** new questions on 1. klasse for the beginning of 2. klasse */
const START = require('./_da-units-world-2-checks-data-start.js')({ V, P, Q });
module.exports = { T, START, WRITE };
