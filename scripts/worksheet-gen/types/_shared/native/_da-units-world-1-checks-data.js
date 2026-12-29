/**
 * _da-units-world-1-checks-data.js: the questions of the evalueringer of the 1. klasse units of natur/teknologi, sundhed, fællesskab, færdsel and
 * kristendomskundskab (batch da-units-world-1, 2026-12-29), read by da.units-world-1-checks.js. Written for these checks. The teacher reads the
 * question and the answers aloud; the pupil looks at pictures or rings the tick or the cross.
 *   V(true|false, 'Sætning.', fig?)          rigtigt / forkert
 *   P('Spørgsmål?', 'right | wrong …', fig?)  pictures, the right one first
 *   Q('Spørgsmål?', 'right | wrong | …')      a few words, the right ones first (from January on)
 * 'figure=ord' prints the word under the picture, '=(ord)' keeps it for the key. In a type the first questions belong to form A and B of the unit
 * check, the last two of a type of the year (year.da-1-world.js) to the check of the year.
 */
'use strict';
const T = {};
const V = (yn, q, f) => ({ q, yn, f });
const P = (q, s, f, o) => ({ q, pics: s.split('|').map((x) => x.trim()), f, ...o });
const Q = (q, s, f, o) => { const [right, ...wrong] = s.split('|').map((x) => x.trim()); return { q, right, wrong, f, ...o }; };
const add = (id, ...items) => { T[id] = items; };

/* 1 Efterår */
add('G1-754',
  P('Hvilken del af træet drikker vand fra jorden?', '!tre:rot=(roden) | !tre:krone=(kronen) | !tre:stamme=(stammen)'),
  P('Hvilken del af træet bærer alle grenene?', '!tre:stamme=(stammen) | su/buchenblatt=(bladet) | !tre:krone=(kronen)'),
  P('Hvilket billede viser et nåletræ?', 'su/tanne=(rødgranen) | su/ek=(egen)'),
  P('Hvilket billede viser et løvtræ?', 'su/bjork=(birken) | su/tanne=(rødgranen)'),
  V(true, 'Rødgranen er grøn hele vinteren.'), V(true, 'Barken passer på træet.'), V(false, 'Træet drikker regnen med bladene.'), V(false, 'Rødgranen taber sine nåle om efteråret.'));
add('G1-764',
  P('Hvilket blad kommer fra birken?', 'su/bjorklov=(birkebladet) | su/eichenblatt=(egebladet) | 1:feuilleErable=(ahornbladet)'),
  P('Hvilket blad kommer fra egen?', 'su/eichenblatt=(egebladet) | 1:feuilleErable=(ahornbladet) | su/buchenblatt=(bøgebladet)'),
  V(true, 'Ahornens frø snurrer, når de falder.'), V(true, 'Agern vokser på egen.'), V(false, 'Rødgranen har brede, flade blade.'), V(false, 'Koglerne falder ned fra ahornen.'));
add('G1-769',
  P('Du har rørt ved en svamp. Hvad gør du bagefter?', 'k:tvatta=(jeg vasker hænder) | P:lunch=(jeg spiser) | k:sover=(jeg sover)'),
  P('Et barn har smagt på en svamp. Hvad gør du med det samme?', 'k:berattar=(jeg siger det til en voksen) | c:hoppa=(jeg leger videre) | k:sover=(jeg sover)'),
  Q('Hvad hedder den øverste del af svampen?', 'hatten | stokken | trådene'),
  Q('Hvilken del af svampen er nede i jorden?', 'trådene | prikkerne | stokken'),
  V(true, 'En brun svamp kan være giftig.'), V(true, 'Man må gerne tegne en svamp i skoven.'), V(false, 'Man kan smage lidt for at finde ud af, om svampen er giftig.'), V(false, 'Når en snegl har spist af svampen, kan mennesker også spise den.'));
add('G1-952',
  P('Hvilken fugl rejser sydpå om efteråret?', 'P:svala=(svalen) | P:skata=(skaden) | w:talgoxe=(musvitten)'),
  P('Hvilken fugl bliver her hele vinteren?', 'P:blames=(blåmejsen) | P:gok=(gøgen) | birds 2/stork=(storken)'),
  P('Hvilken fugl kommer tilbage til foråret?', 'w:sadesarla=(vipstjerten) | w:talgoxe=(musvitten) | P:skata=(skaden)'),
  P('Hvad finder musvitten på foderbrættet?', 'su/sonnenblumenkerne=(frø) | 2:isbit=(is) | w:sten=(en sten)'),
  V(true, 'Svalen finder for lidt mad her om vinteren.'), V(true, 'Storken er en trækfugl.'), V(false, 'Musvitten rejser til Afrika om vinteren.'), V(false, 'Trækfuglene kommer tilbage til jul.'));
add('K-338',
  P('Hvornår falder bladene af træerne?', '6:automne=(om efteråret) | 6:printemps=(om foråret) | 6:ete=(om sommeren)'),
  P('Hvornår får træerne nye blade?', '6:printemps=(om foråret) | 6:hiver=(om vinteren) | 6:ete=(om sommeren)'),
  P('Hvornår kan der ligge is på søen?', '6:hiver=(om vinteren) | 6:ete=(om sommeren) | 6:automne=(om efteråret)'),
  P('Hvilken årstid kommer lige efter foråret?', '6:ete=(sommer) | 6:automne=(efterår) | 6:hiver=(vinter)'),
  V(true, 'Efter efteråret kommer vinteren.'), V(true, 'Der er fire årstider.'), V(false, 'Lige efter vinteren kommer sommeren.'), V(false, 'Efteråret er den varmeste årstid.'));

/* 2 Kroppen og sanserne */
add('G1-356',
  P('Sæt ring om knæet.', 'body parts/knee=(knæet) | body parts/elbow=(albuen) | body parts/foot=(foden)'),
  P('Sæt ring om albuen.', 'body parts/elbow=(albuen) | body parts/ear=(øret) | body parts/shoulder=(skulderen)'),
  P('Sæt ring om skulderen.', 'body parts/shoulder=(skulderen) | body parts/hand=(hånden) | body parts/knee=(knæet)'),
  P('Sæt ring om foden.', 'body parts/foot=(foden) | body parts/hand=(hånden) | body parts/ear=(øret)'),
  V(true, 'Hagen sidder under munden.'), V(true, 'Halsen er mellem hovedet og skuldrene.'), V(false, 'Hælen sidder på hånden.'), V(false, 'Panden sidder under næsen.'));
add('G1-065',
  P('Hvilket led bruger du mest, når du sætter dig på hug?', 'body parts/knee=(knæet) | body parts/elbow=(albuen) | body parts/shoulder=(skulderen)'),
  P('Hvilket led bruger du mest, når du løfter en kop til munden?', 'body parts/elbow=(albuen) | body parts/ankle=(anklen) | body parts/neck=(halsen)'),
  V(true, 'Et led er et sted, hvor du kan bøje kroppen.'), V(true, 'Der er knogler inde i armen.'), V(false, 'Skinnebenet kan bøjes på midten.'), V(false, 'Ribbenene sidder nede i benet.'),
  P('Hvilket led sidder midt på benet?', 'body parts/knee=(knæet) | body parts/elbow=(albuen) | body parts/shoulder=(skulderen)'),
  P('Hvilket led bruger du mest, når du løfter hele armen op over hovedet?', 'body parts/shoulder=(skulderen) | body parts/ankle=(anklen) | body parts/finger=(fingeren)'),
  V(true, 'Knoglerne holder kroppen oppe.'), V(false, 'Albuen er et led i benet.'));
add('G1-357',
  P('Hvad bruger du, når du hører en klokke?', 'body parts/ear=(øret) | body parts/nose=(næsen) | body parts/eye=(øjet)'),
  P('Hvad bruger du, når du lugter til en blomst?', 'body parts/nose=(næsen) | body parts/tongue=(tungen) | body parts/hand=(hånden)'),
  P('Hvad bruger du, når du smager på et æble?', 'body parts/tongue=(tungen) | body parts/eye=(øjet) | body parts/ear=(øret)'),
  P('Hvad bruger du, når du mærker, om en pels er blød?', 'body parts/hand=(hånden) | body parts/ear=(øret) | body parts/nose=(næsen)'),
  V(true, 'Vi har fem sanser.'), V(true, 'Man kan høre noget, man ikke kan se.'), V(false, 'Man lugter med tungen.'), V(false, 'Når man lukker øjnene, kan man ikke høre.'));

/* 3 Vejret, dagen og himlen */
add('G1-362',
  P('Det buldrer og lyner. Hvilket billede passer?', 'weather/thunderstorm=(torden) | weather/rainbow=(regnbue) | weather/snowflake=(sne)'),
  P('Det regner, og solen skinner imens. Hvad kan man så se?', 'weather/rainbow=(en regnbue) | winter/icicle=(en istap) | weather/snowflake=(et snefnug)'),
  V(true, 'En vejrudsigt fortæller om de næste dage.'), V(true, 'Regnen kommer fra skyerne.'), V(false, 'En vejrudsigt fortæller, hvordan vejret var i går.'), V(false, 'Når der er skyer på himlen, regner det hver gang.'),
  P('Det har lige regnet. Hvad ligger der på jorden?', 'weather/puddle=(en vandpyt) | weather/snowflake=(et snefnug) | weather/rainbow=(en regnbue)'),
  P('Hvad viser, hvor varmt det er?', 'weather/thermometer=(termometeret) | weather/umbrella=(paraplyen) | weather/raindrop=(regndråben)'),
  V(true, 'Torden kan man både se og høre.'), V(false, 'Sne falder, når det er sommer og varmt.'));
add('G1-162',
  P('Hvornår er der varmest i Danmark?', '6:ete=(om sommeren) | 6:hiver=(om vinteren) | 6:automne=(om efteråret)'),
  P('Hvornår er der koldest i Danmark?', '6:hiver=(om vinteren) | 6:printemps=(om foråret) | 6:automne=(om efteråret)'),
  V(true, 'Det kan regne i Danmark om sommeren.'), V(true, 'En dansk vinter kan være uden sne.'), V(false, 'Om vinteren er der varmere end om foråret.'), V(false, 'Om efteråret bliver det varmere og varmere.'));
add('G1-637',
  P('Hvornår er solen oppe i flest timer?', '6:ete=(om sommeren) | 6:hiver=(om vinteren) | 6:automne=(om efteråret)'),
  P('Hvornår er solen oppe i færrest timer?', '6:hiver=(om vinteren) | 6:automne=(om efteråret) | 6:printemps=(om foråret)'),
  Q('I hvilken måned er dagen længst?', 'juni | december | marts'),
  Q('I hvilken måned er dagen kortest?', 'december | maj | september'),
  V(true, 'Et døgn har lige mange timer sommer og vinter.'), V(true, 'I juni er det lyst længe om aftenen.'), V(false, 'Timerne går hurtigere om vinteren.'), V(false, 'I december står solen tidligt op.'));
add('G1-378',
  P('Hvad er mindst?', 'o:manen=(Månen) | o:jorden=(Jorden) | o:sol=(Solen)'),
  P('Hvad er størst?', 'o:sol=(Solen) | o:jorden=(Jorden) | camping/mountain=(et bjerg)'),
  P('Hvad laver sit eget lys?', 'o:sol=(Solen) | o:manen=(Månen) | o:jorden=(Jorden)'),
  P('Hvor bor vi?', 'o:jorden=(på Jorden) | o:stjarnor=(på en stjerne) | o:manen=(på Månen)'),
  V(true, 'Månen kredser om Jorden.'), V(true, 'Solen er en stjerne.'), V(false, 'Månen er lige så stor som Solen.'), V(false, 'Jorden står helt stille.'));

/* 4 Dyr om vinteren */
add('G1-753',
  P('Hvem sover hele vinteren?', 'forest creatures/hedgehog=(pindsvinet) | animals/fox=(ræven) | su/hare=(haren)'),
  P('Hvem er vågen hele vinteren?', 'animals/fox=(ræven) | animals/bat=(flagermusen) | P:groda=(tudsen)'),
  P('Hvem har gemt nødder til vinteren?', 'su/ekorre=(egernet) | forest creatures/hedgehog=(pindsvinet) | animals/bat=(flagermusen)'),
  P('Hvem kan du møde ude i sneen?', 'su/hare=(haren) | animals/bat=(flagermusen) | forest creatures/hedgehog=(pindsvinet)'),
  V(true, 'Flagermusen er i dvale om vinteren.'), V(true, 'Muldvarpen er vågen om vinteren.'), V(false, 'Pindsvinet jager mus i sneen.'), V(false, 'Ræven sover hele vinteren.'));
add('G1-957',
  P('Hvilken fugl er en musvit?', 'w:talgoxe=(musvitten) | P:skata=(skaden) | P:blames=(blåmejsen)'),
  P('Hvilken fugl er en skade?', 'P:skata=(skaden) | P:blames=(blåmejsen) | w:domherre=(dompappen)'),
  V(true, 'Fuglene har svært ved at finde mad, når jorden er frossen.'), V(true, 'En fedtkugle er god mad til fugle om vinteren.'), V(false, 'Salte chips er god mad til fugle.'), V(false, 'Når den samme musvit kommer igen, tæller den for to.'));
add('G1-772',
  P('Hvilket spor er fra en hund?', 'j:jalki-koira=(hundens spor) | j:jalki-varis=(kragens spor) | s:sorkanjaljet=(rådyrets spor)'),
  P('Hvilket spor er fra en krage?', 'j:jalki-varis=(kragens spor) | s:sorkanjaljet=(rådyrets spor) | j:jalki-hare=(harens spor)'),
  P('Hvilket spor er fra et rådyr?', 's:sorkanjaljet=(rådyrets spor) | j:jalki-hare=(harens spor) | j:jalki-varis=(kragens spor)'),
  P('Hvilket spor er fra en hare?', 'j:jalki-hare=(harens spor) | j:jalki-koira=(hundens spor) | j:jalki-varis=(kragens spor)'),
  V(true, 'Man kan se spor i mudder.'), V(true, 'Kragen har en tå, der peger bagud.'), V(false, 'Et spor bliver mindre, når sneen smelter.'), V(false, 'Hunden og rådyret laver ens spor.'));
add('G1-042',
  P('Hvad skal inderst på en kold dag?', '!kerrasto=(uldundertøj) | clothing/coat=(vinterjakken) | g:flyverdragt=(flyverdragten)'),
  P('Hvad skal yderst på en kold dag?', 'clothing/coat=(vinterjakken) | clothing/t-shirt=(t-shirten) | clothing/hoodie=(hættetrøjen)'),
  V(true, 'Luften mellem lagene holder på varmen.'), V(true, 'Man bliver hurtigt kold i våde vanter.'), V(false, 'Regnjakken skal sidde inderst.'), V(false, 'Tynde lag hjælper ikke mod kulde.'));

/* 5 Sunde vaner og madpakken (from here on a few words too) */
add('G1-404',
  P('Hvad gør du, lige før du spiser?', 'k:tvatta=(jeg vasker hænder) | c:springa=(jeg løber) | k:sover=(jeg sover)'),
  P('Hvad bruger du, når tænderne skal være rene?', 'k:smorjtandkram=(tandbørste og tandpasta) | around the house/comb=(en kam) | k:nysduk=(et lommetørklæde)'),
  P('Du skal nyse. Hvad gør du?', 'k:nysarm=(jeg nyser i ærmet) | k:nysut=(jeg nyser lige ud)'),
  P('Hvad skal hvert barn have for sig selv?', 'k:borsta=(tandbørsten) | k:b5=(gyngen) | k:saga=(bogen)'),
  V(true, 'Der kan være bakterier på hænder, der ser rene ud.'), V(true, 'Vi vasker hænder, når vi har været på toilettet.'), V(false, 'Vand uden sæbe er nok, når hænderne er fedtede.'), V(false, 'Det er nok at børste fortænderne.'));
add('G1-207',
  P('Hvilken mad er en grøntsag?', 'vegetables/carrot=(guleroden) | fruits/banana=(bananen) | bakery/bread=(brødet)'),
  P('Hvilken mad er en frugt?', 'fruits/pear=(pæren) | vegetables/cabbage=(kålen) | breakfast/boiled_egg=(ægget)'),
  P('Hvilken mad er lavet af korn?', 'bakery/bread=(brødet) | breakfast/boiled_egg=(ægget) | vegetables/tomato=(tomaten)'),
  P('Hvilken mad hører sammen med kød og æg?', 'o:torsk=(fisken) | fruits/banana=(bananen) | vegetables/broccoli=(broccolien)'),
  V(true, 'Mel er lavet af korn.'), V(true, 'Brød er lavet af korn.'), V(false, 'Broccoli er lavet af korn.'), V(false, 'Et æble er en grøntsag.'));
add('G1-771',
  P('Hvad hører til i samme del af tallerkenen som ris?', 'vegetables/potato=(kartoflen) | vegetables/cabbage=(kålen) | o:torsk=(fisken)'),
  P('Hvad hører til i samme del af tallerkenen som gulerødder?', 'vegetables/cabbage=(kålen) | su/schale-reis=(risene) | o:torsk=(fisken)'),
  V(true, 'Bønner og linser kan ligge dér, hvor andre har kød.'), V(true, 'De grønne ting skal have en stor del af tallerkenen.'), V(false, 'Kødet skal fylde mest på tallerkenen.'), V(false, 'Grøntsagerne er til pynt i kanten.'));
add('G1-834',
  P('Asta er allergisk over for mælk. Hvad må hun ikke få?', 'breakfast/cheese=(osten) | fruits/apple=(æblet) | vegetables/carrot=(guleroden)'),
  P('Viggo er allergisk over for æg. Hvad må han ikke få?', 'breakfast/pancake=(pandekagen) | fruits/banana=(bananen) | vegetables/potato=(kartoflen)'),
  V(true, 'Man vælger ikke selv, om man har allergi.'), V(true, 'En lille bid kan være farlig for den, der er allergisk.'), V(false, 'Allergi er, når man ikke kan lide maden.'), V(false, 'Den, der er allergisk, må gerne få lidt, når det er fest.'));

/* 6 Lys, skygge og lyd */
add('G1-629',
  P('Hvad laver selv lys?', 'w:taklampa=(lampen) | around the house/mirror=(spejlet) | classroom/book=(bogen)'),
  P('Der er helt mørkt. Hvad hjælper dig med at se?', 'o:ficklampa=(lygten) | o:lupp=(luppen) | around the house/mirror=(spejlet)'),
  V(true, 'Vi kan se en ting, når der falder lys på den.'), V(true, 'En kat kan heller ikke se, når der er helt mørkt.'), V(false, 'Der kommer lys ud af øjnene.'), V(false, 'I en helt mørk kasse kan man se, når man har ventet lidt.'));
add('G1-630',
  P('Hvad lader mest lys komme igennem?', 'su/glas=(glasset) | classroom/book=(bogen) | 2:planka=(brættet)'),
  P('Hvad stopper lyset fra lygten?', 'P:lada=(pappet) | around the house/window=(vinduet) | accessories/goggles=(svømmebrillerne)'),
  P('Hvad kan lyset komme igennem?', 'su/glas=(glasset) | 2:planka=(brættet) | P:lada=(kassen)'),
  P('Vi lyser på tre ting. Hvilken ting giver en mørk skygge?', 'classroom/book=(bogen) | su/glas=(glasset) | accessories/goggles=(svømmebrillerne)'),
  V(true, 'Madpapir lader lidt af lyset komme igennem.'), V(true, 'Et tykt gardin kan gøre et værelse mørkt.'), V(false, 'Sølvpapir lader meget lys komme igennem.'), V(false, 'En trædør lader lige så meget lys igennem som et vindue.'));
add('G2-689',
  P('Se på solen. På hvilket billede er træets skygge rigtig?', '!sk_tre_v=(skyggen er på den anden side af træet) | !skf_tre_v=(skyggen er på solens side)'),
  P('Se på solen. På hvilket billede er barnets skygge rigtig?', '!sk_barn_h=(skyggen er på den anden side af barnet) | !skf_barn_h=(skyggen er på solens side)'),
  V(true, 'Når bamsen kommer tættere på lampen, bliver skyggen større.'), V(true, 'En skygge er et sted, hvor lyset ikke når hen.'), V(false, 'I et helt mørkt rum er der store skygger.'), V(false, 'En lampe kan ikke lave skygger.'));
add('G1-626',
  Q('En klokke klinger. Hvordan stopper du lyden?', 'Jeg holder på den. | Jeg slår på den. | Jeg kigger på den.'),
  Q('En elastik er spændt ud. Hvordan laver du en lyd med den?', 'Jeg knipser på den. | Jeg holder den fast. | Jeg kigger på den.'),
  V(true, 'Når noget dirrer, kan det give en lyd.'), V(true, 'Det dirrer i halsen, når man nynner.'), V(false, 'Lyden ligger inde i trommen og venter.'), V(false, 'En triangel, der hænger stille, giver en lyd.'));

/* 7 Forår */
add('G1-765',
  P('Hvilken blomst er en erantis?', '!erantis=(erantis) | su/schneegloeckchen=(vintergæk) | su/vitsippa=(anemone)'),
  P('Hvilken blomst er en vintergæk?', 'su/schneegloeckchen=(vintergæk) | su/krokus=(krokus) | su/vitsippa=(anemone)'),
  V(true, 'Vintergækken er giftig.'), V(true, 'Om foråret springer knopperne på træerne ud.'), V(false, 'Erantis blomstrer om efteråret.'), V(false, 'Når der står marts i kalenderen, er alle træer grønne.'));
add('G1-376',
  P('Hvilken del af planten suger vand op af jorden?', '!plante:rot=(roden) | !plante:blomst=(blomsten) | !plante:blad=(bladet)'),
  P('Hvilken del af planten fører vandet op til blomsten?', '!plante:stengel=(stænglen) | !plante:blad=(bladet) | !plante:fro=(frøet)'),
  P('Hvilken del af planten fanger lyset?', '!plante:blad=(bladet) | !plante:rot=(roden) | !plante:fro=(frøet)'),
  P('Hvad lægger vi i jorden, når der skal komme en ny plante?', '!plante:fro=(frøet) | !plante:stengel=(stænglen) | !plante:blomst=(blomsten)'),
  V(true, 'Guleroden er roden på en plante.'), V(true, 'Ærterne er frø.'), V(false, 'Planten drikker med blomsten.'), V(false, 'Stænglen er en slags blad.'));
add('G1-388',
  P('Hvad kommer lige efter frøet?', '1:pousse=(spiren) | flowers/sunflower=(blomsten)'),
  P('Hvad kommer efter blomsten?', 'su/sonnenblumenkerne=(nye frø) | su/buchenblatt=(det første blad)'),
  V(true, 'Af et frø fra planten kan der komme en ny plante.'), V(true, 'Planten får blade, før den blomstrer.'), V(false, 'En bønne kan ikke spire i et mørkt skab.'), V(false, 'Der kommer ikke flere planter, når blomsten er visnet.'));
add('G1-203',
  P('Hvad kommer der ud af sommerfuglens æg?', 'P:larv=(larven) | P:puppa=(puppen) | P:fjaril=(sommerfuglen)'),
  P('Hvad kommer lige efter larven?', 'P:puppa=(puppen) | P:fjaril=(sommerfuglen) | P:agg=(ægget)'),
  V(true, 'En haletudse bliver til en frø.'), V(true, 'Kyllingen vokser inde i ægget.'), V(false, 'Der sker ikke noget inde i puppen.'), V(false, 'Kyllingen kommer ud af ægget som en stor høne.'));

/* 8 Ting, materialer og opfindelser */
add('G1-364',
  P('Hvad er lavet af metal?', 'w:konserv=(dåsen) | !avis=(avisen) | P:lada=(papkassen)'),
  P('Hvad er lavet af papir?', '!avis=(avisen) | tools/hammer=(hammeren) | su/glas=(glasset)'),
  P('Hvad er lavet af pap?', 'P:lada=(kassen) | su/glas=(glasset) | w:konserv=(dåsen)'),
  P('Hvad er lavet af glas?', 'P:syltburk=(syltetøjsglasset) | tools/hammer=(hammeren) | !avis=(avisen)'),
  V(true, 'Pap er tykkere end papir.'), V(true, 'Gammelt glas kan blive til nyt glas.'), V(false, 'Metal kan ikke bruges igen.'), V(false, 'En avis er lavet af plast.'));
add('G1-012',
  P('Hvad kan der være pant på?', 'w:laskburk=(dåsen med sodavand) | w:tub=(tuben) | P:syltburk=(syltetøjsglasset)'),
  P('Hvad kan pantautomaten tage imod?', 'w:petliten=(flasken) | w:konserv=(dåsen med mad) | P:lada=(papkassen)'),
  V(true, 'En gammel dåse kan blive til en ny dåse.'), V(true, 'Pant er penge, man får tilbage.'), V(false, 'Dåserne bliver liggende inde i automaten.'), V(false, 'Man får mere i pant for en dåse end for en stor flaske.'));
add('G1-898',
  P('Hvad er blødt?', '!bomull=(vattet) | w:sten=(stenen) | tools/hammer=(hammeren)'),
  P('Hvad er ru?', '!sandpapir=(sandpapiret) | around the house/mirror=(spejlet) | su/glas=(glasset)'),
  V(true, 'En sten kan være både hård og glat.'), V(true, 'Man trykker for at mærke, om noget er blødt.'), V(false, 'Hård og ru betyder det samme.'), V(false, 'En pude er hård.'));
add('G1-399',
  P('Hvad flyder i vandet?', 'w:korkar=(propperne) | w:sten=(stenen) | tools/hammer=(hammeren)'),
  P('Hvad synker i vandet?', 'w:sten=(stenen) | toys/ball=(bolden) | 2:planka=(brættet)'),
  V(true, 'Et gæt må gerne vise sig at være forkert.'), V(true, 'En stor træstamme kan flyde.'), V(false, 'Når forsøget er slut, skal man rette sit gæt.'), V(false, 'Små ting flyder, og store ting synker.'));

/* 9 Dyr */
add('G1-201',
  P('Hvem er en fugl?', 'birds/penguin=(pingvinen) | animals/bat=(flagermusen) | insects and bugs/butterfly=(sommerfuglen)'),
  P('Hvem er et pattedyr?', 'animals/bat=(flagermusen) | farm animals/hen=(hønen) | reptiles and Amphibians/cobra=(slangen)'),
  P('Hvem har skæl?', 'reptiles and Amphibians/cobra=(slangen) | animals/dog=(hunden) | animals/rabbit=(kaninen)'),
  P('Hvem har fjer?', 'farm animals/duck=(anden) | animals/horse=(hesten) | animals/bat=(flagermusen)'),
  V(true, 'Hundehvalpen drikker mælk hos sin mor.'), V(true, 'Skildpadden er et krybdyr.'), V(false, 'Alt, der har vinger, er en fugl.'), V(false, 'Slangen har pels.'));
add('G1-202',
  P('Hvem lever i vand?', 'o:torsk=(torsken) | su/ekorre=(egernet) | farm animals/hen=(hønen)'),
  P('Hvem lever af planter?', 'farm animals/cow=(koen) | animals/wolf=(ulven) | animals/fox=(ræven)'),
  V(true, 'Et dyr skal bruge mad, vand og et sted at være i fred.'), V(true, 'En stor tyr lever af planter.'), V(false, 'Ulven lever af græs.'), V(false, 'Hvalen kan blive under vandet hele livet uden luft.'));
add('G1-751',
  P('Hvad får vi fra hønen?', 'breakfast/boiled_egg=(æg) | P:mjolk=(mælk) | !ull=(uld)'),
  P('Hvad får vi fra fåret?', '!ull=(uld) | breakfast/honey=(honning) | bakery/bread=(brød)'),
  V(true, 'Ost er lavet af mælk.'), V(true, 'Bierne laver honning.'), V(false, 'Smør kommer fra hønen.'), V(false, 'Uld vokser på en mark.'));
add('G1-768',
  P('Hvilken hund vil have ro?', 'su/hund-knurrt=(den, der knurrer) | su/hund-freut-sich=(den, der er glad)'),
  P('Hvilken kat vil have ro?', 'su/katze-faucht=(den, der hvæser) | su/katze-schnurrt=(den, der spinder)'),
  V(true, 'Man spørger ejeren, før man klapper en hund.'), V(true, 'En hund kan være bange, selv om den logrer lidt.'), V(false, 'En hund vil gerne klappes, mens den spiser.'), V(false, 'Man skal løbe, når en fremmed hund kommer.'));

/* the parts the teacher watches (rubrics/da.json) */
const WRITE = {
  'G1-403': [{ id: 'mad', prompt: 'Nu skal vi spise. Vask dine hænder, og fortæl, hvad du gør.' }, { id: 'ude', prompt: 'Du har gravet i jorden. Vask dine hænder, og fortæl, hvad du gør.' }],
  'G1-955': [{ id: 'boenne', prompt: 'Læg en bønne i jord, og fortæl, hvad du gør først, og hvad du gør bagefter.' }, { id: 'karse', prompt: 'Strø karsefrø på jord, og fortæl, hvad du gør først, og hvad du gør bagefter.' }],
  'G1-642': [{ id: 'pinde', prompt: 'Byg en lille flåde af pinde. Prøv den i vandet, og fortæl.' }, { id: 'propper', prompt: 'Byg en lille flåde af propper. Prøv den i vandet, og fortæl.' }],
  'G1-777': [{ id: 'felt', prompt: 'Gå efter kortet hen til »skolen«. På vejen er der et fodgængerfelt. Vis og fortæl, hvad du gør dér.' }, { id: 'lys', prompt: 'Gå efter kortet hen til »skolen«. På vejen er der et lyskryds. Vis og fortæl, hvad du gør dér.' }],
  'G1-657': [{ id: 'skole', prompt: 'Stil to spørgsmål om skolen i gamle dage. Fortæl så, hvad du fik at vide.' }, { id: 'leg', prompt: 'Stil to spørgsmål om leg i gamle dage. Fortæl så, hvad du fik at vide.' }],
  'G1-978': [{ id: 'dyr', prompt: 'Vi sidder i kreds. Spørgsmålet er: Kan et dyr være glad? Sig, hvad du tænker, og hvorfor.' }, { id: 'vinde', prompt: 'Vi sidder i kreds. Spørgsmålet er: Er det vigtigt at vinde? Sig, hvad du tænker, og hvorfor.' }],
  'G1-981': [{ id: 'noa', prompt: 'Læg de fire billeder i rækkefølge, og fortæl historien om Noas ark.' }, { id: 'faar', prompt: 'Læg de fire billeder i rækkefølge, og fortæl historien om det mistede får.' }],
};
Object.assign(T, require('./_da-units-world-1-checks-data-sam.js')({ V, P, Q }));
module.exports = { T, WRITE };
