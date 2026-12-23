/**
 * _no-units-world-1-checks-data.js: the questions of the kartlegginger of the 1. trinn units of naturfag, mat og helse, samfunnsfag, KRLE and
 * trafikk (batch no-units-world-1, 2026-12-23), read by no.units-world-1-checks.js. Written for these checks; none stands on a
 * worksheet. The teacher reads the question and the answers aloud.
 *   V(true|false, 'Setning.', fig?)        sant / usant
 *   P('Spørsmål?', 'right | wrong …', fig?) pictures, the right one first
 *   Q('Spørsmål?', 'right | wrong | …', fig?) a few words, the right ones first (from January on)
 * 'figure=ord' prints the word under the picture, '=(ord)' keeps it for the key.
 */
'use strict';
const T = {};
const V = (yn, q, f) => ({ q, yn, f });
const P = (q, s, f, o) => ({ q, pics: s.split('|').map((x) => x.trim()), f, ...o });
const Q = (q, s, f, o) => { const [right, ...wrong] = s.split('|').map((x) => x.trim()); return { q, right, wrong, f, ...o }; };
const add = (id, ...items) => { T[id] = items; };

/* ================================================================ naturfag, mat og helse */
/* 1 Høsten og naturen rundt skolen */
add('G1-754',
  P('Hvilket bilde viser et bartre?', 'su/tanne=(et bartre) | su/bjork=(et løvtre)'),
  P('Hva kommer fra et løvtre?', 'su/bjorklov=(et blad) | su/fichtenzweig=(en kvist med nåler) | su/grankotte=(en kongle)'),
  P('Hvilken del av treet suger opp vann fra jorda?', '!tre:rot=(røttene) | !tre:krone=(krona) | !tre:stamme=(stammen)'),
  P('Hvilken del holder treet oppe?', '!tre:stamme=(stammen) | !tre:krone=(krona) | !tre:grein=(en grein)'),
  V(true, 'Grana er grønn hele året.'), V(true, 'Barken verner treet.'), V(false, 'Grana har store, flate blader.'), V(false, 'Røttene vokser øverst på treet.'));
add('G1-764',
  P('Hvilket blad kommer fra bjørka?', 'su/bjorklov=(bjørkebladet) | su/eichenblatt=(eikebladet) | su/ronnlov=(rognebladet)'),
  P('Hvilken kongle kommer fra grana?', 'su/grankotte=(den lange kongla) | w:tallkotte=(den lille, runde kongla)'),
  V(true, 'Lønna har frø som snurrer når de faller.'), V(true, 'Eikenøtta har en liten hatt.'), V(false, 'Det vokser røde bær på grana.'), V(false, 'Bjørka og eika har like blader.'));
add('G1-769',
  P('Vi har tatt i sopp. Hva må vi gjøre etterpå?', 'k:tvatta=(vaske hendene) | c:springa=(løpe) | k:sover=(sove)'),
  P('Du finner en sopp du ikke kjenner. Hva kan du gjøre?', 'k:berattar=(spørre en voksen) | P:lunch=(ha den i maten)'),
  V(true, 'Soppen har tråder nede i jorda.'), V(true, 'Et barn har smakt på en ukjent sopp. Da sier vi fra til en voksen med en gang.'), V(false, 'Den røde soppen med hvite prikker er god å spise.'), V(false, 'En sopp er et lite tre.'),
  Q('Hva heter det øverste på soppen?', 'hatten | stilken | rota'), Q('Hvilken del av soppen er nede i jorda?', 'trådene | hatten | skivene'));
add('G1-952',
  P('Hvilken fugl flyr sørover om høsten?', 'P:svala=(låvesvala) | w:domherre=(dompapen) | !skjaere=(skjæra)'),
  P('Hvilken fugl blir her hele vinteren?', 'w:talgoxe=(kjøttmeisen) | P:gok=(gjøken) | su/kranich=(trana)'),
  P('Hvilken fugl kommer tilbake om våren?', 'w:sadesarla=(linerla) | !graspurv=(gråspurven) | w:domherre=(dompapen)'),
  P('Hva kan kjøttmeisen spise om vinteren?', 'su/sonnenblumenkerne=(frø) | w:chips=(potetchips) | 2:isbit=(is)'),
  V(true, 'Fugler som spiser insekter, finner lite mat her om vinteren.'), V(true, 'Trana er en trekkfugl.'), V(false, 'Kjøttmeisen flyr sørover om høsten.'), V(false, 'Trekkfuglene kommer tilbake til jul.'));
add('K-338',
  P('Når faller bladene av bjørka?', '6:automne=(høst) | 6:printemps=(vår) | 6:ete=(sommer)'),
  P('Når får trærne nye blader?', '6:printemps=(vår) | 6:hiver=(vinter) | 6:automne=(høst)'),
  P('Når kan vi gå på ski i skogen?', '6:hiver=(vinter) | 6:ete=(sommer) | 6:printemps=(vår)'),
  P('Hvilken årstid kommer rett etter våren?', '6:ete=(sommer) | 6:automne=(høst) | 6:hiver=(vinter)'),
  V(true, 'Etter høsten kommer vinteren.'), V(true, 'Det er fire årstider.'), V(false, 'Etter sommeren kommer våren.'), V(false, 'Årstidene kommer i ny rekkefølge hvert år.'));
add('G1-753',
  P('Hvem sover hele vinteren?', 'forest creatures/hedgehog=(piggsvinet) | animals/moose=(elgen) | animals/fox=(reven)'),
  P('Hvem spiser kvister og bark om vinteren?', 'animals/moose=(elgen) | animals/bat=(flaggermusa) | su/bjorn-sover=(bjørnen)'),
  P('Hvem har gjemt mat til vinteren?', 'su/ekorre=(ekornet) | forest creatures/hedgehog=(piggsvinet) | animals/bat=(flaggermusa)'),
  P('Hvem er våken og ute i snøen?', 'animals/fox=(reven) | su/bjorn-sover=(bjørnen) | forest creatures/hedgehog=(piggsvinet)'),
  V(true, 'Bjørnen ligger i hiet om vinteren.'), V(true, 'Mange harer får hvit pels om vinteren.'), V(false, 'Flaggermusa jakter på insekter i snøen.'), V(false, 'Elgen sover i et hi om vinteren.'));

/* 2 Kroppen og sansene */
add('G1-356',
  P('Sett ring rundt kneet.', 'body parts/knee=(kneet) | body parts/elbow=(albuen) | body parts/foot=(foten)'),
  P('Sett ring rundt skulderen.', 'body parts/shoulder=(skulderen) | body parts/hand=(hånda) | body parts/knee=(kneet)'),
  P('Sett ring rundt albuen.', 'body parts/elbow=(albuen) | body parts/knee=(kneet) | body parts/ear=(øret)'),
  P('Sett ring rundt foten.', 'body parts/foot=(foten) | body parts/hand=(hånda) | body parts/elbow=(albuen)'),
  V(true, 'Haka er under munnen.'), V(true, 'Halsen er mellom hodet og skuldrene.'), V(false, 'Tærne sitter på hånda.'), V(false, 'Kneet er midt på armen.'));
add('G1-404',
  P('Hva stopper bakteriene på hendene?', 'k:tvatta=(vaske hendene med såpe) | P:smutsiga=(ha skitne hender) | k:hostut=(hoste ut i lufta)'),
  P('Du må nyse. Hva gjør du?', 'k:nysarm=(nyser i ermet) | k:nysut=(nyser rett ut)'),
  P('Hva bruker du når du skal pusse tennene?', 'k:smorjtandkram=(tannbørste og tannkrem) | k:tvatta=(såpe og vann)'),
  P('Hva bør hvert barn ha for seg selv?', 'k:borsta=(tannbørsten) | k:b5=(huska) | k:saga=(boka vi leser sammen)'),
  V(true, 'Vi vasker hendene når vi har vært på do.'), V(true, 'Det kan være bakterier på hendene selv om vi ikke ser dem.'), V(false, 'Når vi er forkjølet, kan vi trygt drikke av samme glass.'), V(false, 'Det holder å pusse de fremste tennene.'));
add('G1-357',
  P('Hva bruker du når du hører en bjelle?', 'body parts/ear=(øret) | body parts/nose=(nesa) | body parts/eye=(øyet)'),
  P('Hva bruker du når du lukter på en blomst?', 'body parts/nose=(nesa) | body parts/tongue=(tunga) | body parts/ear=(øret)'),
  P('Hva bruker du når du smaker på et eple?', 'body parts/tongue=(tunga) | body parts/eye=(øyet) | body parts/ear=(øret)'),
  P('Hva bruker du når du kjenner om pelsen er myk?', 'body parts/hand=(hånda) | body parts/ear=(øret) | body parts/nose=(nesa)'),
  V(true, 'Vi har fem sanser.'), V(true, 'Vi kan høre noe uten å se det.'), V(false, 'Vi ser med ørene.'), V(false, 'Når vi holder for øynene, kan vi ikke lukte.'));
add('G1-770',
  P('Hva kjennes mykt ut?', '!ull=(ulla) | w:sten=(steinen) | w:tallkotte=(kongla)'),
  P('Hva smaker surt?', 'fruits/lemon=(sitronen) | fruits/banana=(bananen) | bakery/bread=(brødet)'),
  V(true, 'Tunga hjelper oss å kjenne hvordan maten smaker.'), V(true, 'Vi kan kjenne om noe er varmt eller kaldt med hånda.'), V(false, 'Vi hører lyder med tunga.'), V(false, 'Med lukkede øyne kan vi se fargen på en ball.'));

/* 3 Maten vår */
add('G1-207',
  P('Hvilken mat er en grønnsak?', 'vegetables/carrot=(gulrota) | fruits/banana=(bananen) | bakery/bread=(brødet)'),
  P('Hvilken mat er laget av korn?', 'bakery/bread=(brødet) | breakfast/boiled_egg=(egget) | vegetables/tomato=(tomaten)'),
  P('Hvilken mat er frukt?', 'fruits/pear=(pæra) | vegetables/carrot=(gulrota) | breakfast/boiled_egg=(egget)'),
  P('Hvilken mat er en slags fisk?', 'o:torsk=(torsken) | bakery/bread=(brødet) | vegetables/broccoli=(brokkolien)'),
  V(true, 'Havregrøt er laget av korn.'), V(true, 'Fisk er mat fra havet og fra innsjøer.'), V(false, 'Et eple er en grønnsak.'), V(false, 'Brokkoli er laget av korn.'));
add('G1-751',
  P('Hva får vi fra høna?', 'breakfast/boiled_egg=(egg) | P:mjolk=(melk) | !ull=(ull)'),
  P('Hva får vi fra sauen?', '!ull=(ull) | breakfast/honey=(honning) | breakfast/boiled_egg=(egg)'),
  V(true, 'Ost er laget av melk.'), V(true, 'Biene lager honning.'), V(false, 'Vi får honning fra kua.'), V(false, 'Vi får ull fra høna.'));
add('G1-954',
  P('Hva passer best å drikke til matpakka?', 'o:glasvatten=(vann) | w:pantburk=(brus)'),
  P('I matboksen er det brød og ost. Hvilken grønnsak kan vi legge oppi?', 'vegetables/cucumber=(agurk) | bakery/bun=(en bolle) | 2:brod=(mer brød)'),
  P('Vi har knekkebrød og agurk. Hvilket pålegg kan vi bruke?', '!leverpostei=(leverpostei) | fruits/apple=(eple) | vegetables/carrot=(gulrot)'),
  P('Hva er grovt?', '!grovrundstykke=(grovt rundstykke) | bakery/cake=(kake) | bakery/croissant=(croissant)'),
  V(true, 'Grovt brød gjør at vi er mette lenge.'), V(true, 'Makrell i tomat er pålegg.'), V(false, 'Grønnsaker passer ikke i matpakka.'), V(false, 'Eplet er pålegg.'));
add('G1-771',
  P('Hva kan det være mest av på middagstallerkenen?', 'vegetables/broccoli=(grønnsaker) | breakfast/fried_egg=(egg) | su/schale-reis=(ris)'),
  P('Tallerkenen har poteter og gulrøtter. Hva mangler, som bygger kroppen?', 'o:torsk=(fisk) | vegetables/tomato=(tomat) | su/schale-reis=(ris)'),
  P('Hva hører sammen med ris og pasta på tallerkenen?', 'vegetables/potato=(potet) | vegetables/cabbage=(kål) | o:torsk=(fisk)'),
  P('Hva passer best i glasset til middag?', 'o:glasvatten=(vann) | w:pantburk=(brus)'),
  V(true, 'Omtrent halve tallerkenen kan være grønnsaker.'), V(true, 'Bønner og linser kan stå der noen har kjøtt.'), V(false, 'På tallerkenen hører poteten til grønnsakene.'), V(false, 'Linser hører til samme del som ris.'));
add('G1-834',
  P('Noah er allergisk mot melk. Hva må han la være å spise?', '1:yaourt=(yoghurt) | fruits/apple=(eple) | vegetables/potato=(potet)'),
  P('Et barn blir rødt og hoster etter maten. Hva gjør du?', 'k:berattar=(sier fra til en voksen) | c:hoppa=(leker videre) | k:hostut=(hoster tilbake)'),
  V(true, 'Man velger ikke selv å ha allergi.'), V(true, 'En liten bit kan være nok til å bli syk.'), V(false, 'Allergi smitter fra barn til barn.'), V(false, 'Den som er allergisk mot nøtter, kan spise litt nøtter når det er fest.'));
add('G1-974',
  P('Hva gjør vi rett før vi tar i maten?', 'k:tvatta=(vasker hendene) | !kattbenk=(lar katta gå på benken) | clothing/jacket=(tar på jakka)'),
  P('Hva passer på kjøkkenet når vi lager mat?', 'clothing/apron=(et forkle) | w:stovlar=(støvler) | clothing/coat=(en kåpe)'),
  P('Hva gjør vi med eplene før vi skjærer dem opp?', 'P:m_skolj=(skyller dem) | !skittenhand=(tar på dem med skitne hender)'),
  P('Hva er rent nok til å lage salat med?', '!renkniv=(ren kniv og ren fjøl) | !kyllingkniv=(kniven vi brukte til rå kylling)'),
  V(true, 'Langt hår settes opp før vi lager mat.'), V(true, 'Kniven og fjøla skal være rene før vi begynner.'), V(false, 'Det holder å tørke av hendene på buksa.'), V(false, 'Det er greit å hoste over bollen med mat.'));

/* 4 Lys og lyd */
add('G1-630',
  P('Hva slipper mest lys gjennom?', 'su/glas=(et tomt glass) | classroom/book=(en tykk bok) | 2:planka=(en planke)'),
  P('Du vil stoppe lyset fra lommelykta. Hva bruker du?', 'P:lada=(papp) | su/glas=(et glass) | accessories/goggles=(svømmebriller)'),
  P('Hva kan vi bruke i vinduet når vi vil ha lys inn i rommet?', 'su/glas=(glass) | 2:planka=(planker) | P:lada=(papp)'),
  P('Vi lyser med lommelykt på tingen. Hvor blir det mørk skygge bak?', 'classroom/book=(bak den tykke boka) | su/glas=(bak det tomme glasset) | accessories/goggles=(bak svømmebrillene)'),
  V(true, 'Bak en ting som stopper lyset, blir det skygge.'), V(true, 'Matpapir slipper gjennom litt av lyset.'), V(false, 'En tredør slipper gjennom like mye lys som et vindu.'), V(false, 'Vi kan trygt lyse hverandre i øynene.'));
add('G2-689',
  P('Se hvor sola er. På hvilket bilde er skyggen på rett sted?', '!sk_tre_v=(skyggen er på den andre siden av treet) | !skf_tre_v=(skyggen er på samme side som sola)'),
  P('Se hvor sola er. På hvilket bilde er skyggen til barnet på rett sted?', '!sk_barn_h=(skyggen er på den andre siden av barnet) | !skf_barn_h=(skyggen er på samme side som sola)'),
  P('Hva kan lage en skygge på veggen?', 'toys/teddy_bear=(en bamse foran lampa) | su/glas=(et tomt, klart glass)'),
  P('Se hvor sola er. På hvilket bilde er skyggen til steinen på rett sted?', '!sk_stein_v=(skyggen er på den andre siden av steinen) | !skf_stein_v=(skyggen er på samme side som sola)'),
  V(true, 'Når bamsen kommer nærmere lampa, blir skyggen på veggen større.'), V(true, 'Når sola er bak deg, er skyggen din foran deg.'), V(false, 'I et rom uten lys er skyggene ekstra store.'), V(false, 'Når bamsen kommer lenger bort fra lampa, blir skyggen på veggen større.'));
add('G1-626',
  P('Vi har ris på tromma og slår på den. Hva ser vi?', '!ristromme=(risen hopper) | su/schale-reis=(risen ligger stille)'),
  P('Du nynner. Hvor kjenner du at det dirrer?', 'body parts/neck=(på halsen) | body parts/knee=(på kneet) | body parts/foot=(på foten)'),
  V(true, 'Når vi holder fast triangelet, stopper lyden.'), V(true, 'Lyd blir til når noe dirrer.'), V(false, 'En strikk som henger stille, lager lyd.'), V(false, 'Halsen står stille når vi nynner.'));
add('G1-161',
  P('Vi blåser over tuten. Hvilken flaske gir den mørkeste tonen?', '2:flaska1=(lite vann) | 2:flaska2=(litt mer vann) | 2:flaska3=(mest vann)'),
  P('Hvilken lyd lager vi med luft?', '!blokkfloyte=(blokkfløyta) | !ristromme=(tromma) | !triangel=(triangelet)'),
  V(true, 'En ballong kan pipe når lufta slipper sakte ut.'), V(true, 'Når vi heller mer vann i flaska og blåser, blir tonen lysere.'), V(false, 'En tom ballong lager en høy pipelyd.'), V(false, 'Vi lager tonene i blokkfløyta med en streng.'));
add('G1-628',
  P('Når hører vi best i boksetelefonen?', '2:burkspant=(når snora er stram) | 2:burkslak=(når snora er slakk) | 2:burkstol=(når snora ligger mot stolen)'),
  P('Hva binder sammen de to begrene i boksetelefonen?', 'w:snore=(snora) | w:tejp=(teipen) | w:pinnar=(pinnene)'),
  V(true, 'Dirringen går gjennom snora.'), V(true, 'I boksetelefonen lytter den ene mens den andre snakker.'), V(false, 'Boksetelefonen må ha strøm.'), V(false, 'Vi hører best når noen holder rundt snora.'));

/* 5 Vær, vinter og verdensrom (fra januar) */
add('G1-362',
  P('Hvilket tegn betyr regn?', 'weather/rainy=(regn) | weather/sunny=(sol) | weather/snowflake=(snø)'),
  P('Hvilket tegn betyr torden?', 'weather/thunderstorm=(torden) | weather/cloud=(sky) | weather/rainbow=(regnbue)'),
  V(true, 'Regnet kommer fra skyene.'), V(true, 'Værmeldingen forteller hvordan været kan bli i morgen.'), V(false, 'En sol på værkartet betyr at det skal regne.'), V(false, 'Snø er varmere enn regn.'));
add('G1-772',
  P('Hvem har laget dette sporet?', 'animals/moose=(elgen) | animals/fox=(reven) | su/ekorre=(ekornet)', '!spelg'),
  P('Hvem har laget dette sporet?', '!skjaere=(skjæra) | su/hare=(haren) | animals/fox=(reven)', '!spskjaere'),
  V(true, 'Haren hopper i snøen.'), V(true, 'Et spor kan vise hvilken vei dyret gikk.'), V(false, 'Reven har klauver.'), V(false, 'Haren og skjæra lager like spor.'));
add('G2-595',
  P('Hvor smelter ikke isbiten?', '6:g-congel=(i fryseren) | 6:g-main=(i hånda) | 6:g-radiateur=(ved ovnen)'),
  P('Hvilken isbit smelter raskest?', '6:g-radiateur=(den ved ovnen) | 6:g-frigo=(den i kjøleskapet) | 6:g-congel=(den i fryseren)'),
  V(true, 'Når is smelter, blir den til vann.'), V(true, 'Vi bruker like store isbiter når vi sammenligner.'), V(false, 'Is smelter raskest når det er ti kuldegrader ute.'), V(false, 'I kjøleskapet blir isbiten større.'));
add('G1-378',
  P('Hva går i bane rundt jorda?', 'space/moon=(månen) | space/sun=(sola)'),
  P('Hvor bor vi?', 'space/earth=(på jorda) | space/moon=(på månen) | space/sun=(på sola)'),
  P('Hvilken av de tre er størst?', 'space/sun=(sola) | space/earth=(jorda) | space/moon=(månen)', undefined),
  P('Hvilken av de tre er noen netter rund og andre netter smal?', 'space/moon=(månen) | space/sun=(sola) | space/earth=(jorda)'),
  V(true, 'Jorda snurrer rundt seg selv.'), V(true, 'Månen er mindre enn jorda.'), V(false, 'Sola er en kald planet.'), V(false, 'Det er store hav med vann på månen.'));
add('G1-637',
  Q('Når er dagen kortest?', 'i desember | i juni | i mars'),
  Q('Når er sola oppe lengst?', 'i juni | i desember | i september'),
  V(true, 'Et helt døgn har 24 timer.'), V(true, 'I Tromsø er sola nede hele døgnet i desember.'), V(false, 'Dagen er like lang hele året.'), V(false, 'Det er lysest om vinteren.'));
add('G1-162',
  P('Når trenger vi støvler, lue og votter?', '6:hiver=(vinter) | 6:ete=(sommer) | 6:printemps=(vår)'),
  P('Når er badevannet ute varmest?', '6:ete=(sommer) | 6:printemps=(vår) | 6:automne=(høst)'),
  P('Snøen smelter, og bekkene blir store. Hvilken årstid er det?', '6:printemps=(vår) | 6:automne=(høst) | 6:ete=(sommer)'),
  P('Bladene blir gule, og det blåser mye. Hvilken årstid er det?', '6:automne=(høst) | 6:printemps=(vår) | 6:ete=(sommer)'),
  V(true, 'Været kan skifte flere ganger på én dag.'), V(true, 'Det kan komme snø også om våren.'), V(false, 'Det snør mer om sommeren enn om vinteren.'), V(false, 'I januar er det varmere enn i juli.'));

/* 6 Ting og stoffer */
add('G1-898',
  P('Hva er mykt?', '!bomull=bomull | w:sten=stein | !nokkel=nøkkel'),
  P('Hva er ru?', '!sandpapir=sandpapir | su/glas=glass | 2:isbit=isbit'),
  V(true, 'Et glass er både hardt og glatt.'), V(true, 'Bark kjennes ru ut.'), V(false, 'En pute er hard som en stein.'), V(false, 'Et speil er ru.'));
add('G1-364',
  P('Hva er laget av metall?', '!nokkel=nøkkel | w:kasse=plastpose | !matpapir=matpapir'),
  P('Hva skal i glass og metall når vi sorterer?', 'w:glasburk=syltetøyglass | P:lada=pappeske | !avis=avis'),
  P('Hva kan vi legge i matavfallet?', '!epleskrott=epleskrott | w:pantburk=brusboks | w:kasse=plastpose'),
  P('Hva er laget av papp?', 'P:lada=eske | w:konserv=hermetikkboks | w:glasburk=glass'),
  V(true, 'Gamle aviser kan bli til nytt papir.'), V(true, 'Tomme flasker med pantemerke kan vi pante.'), V(false, 'Glass og matavfall skal i samme pose.'), V(false, 'En skje av metall kan rives i stykker som papir.'));
add('G1-399',
  P('Hva synker i vann?', 'w:sten=stein | w:korkar=korker | 2:planka=planke'),
  P('Hva flyter på vann?', 'toys/ball=ball | !nokkel=nøkkel | w:sten=stein'),
  P('Hva flyter på vann?', 'w:korkar=korker | 2:spikar=spiker | !mutter=mutter'),
  P('Hva synker i vann?', 'classroom/scissors=saks | toys/boat=lekebåt | w:pinnar=pinner'),
  V(true, 'Vi gjetter først, og så prøver vi.'), V(true, 'En ball full av luft flyter.'), V(false, 'Hvis vi gjettet feil, må vi begynne på nytt.'), V(false, 'En spiker flyter fordi den er liten.'));
add('G1-408',
  Q('En stor tømmerstokk ligger i vannet. Hva gjør den?', 'flyter | synker | smelter'),
  Q('Vi slipper en liten mynt i vannet. Hva gjør den?', 'synker | flyter | vokser'),
  V(true, 'Et tungt skip kan flyte.'), V(true, 'En vekt viser hva som er tyngst.'), V(false, 'Store ting synker, og små ting flyter.'), V(false, 'En liten stein flyter fordi den er lett.'));
add('G1-975',
  P('Melka velter hele tida. Hva hjelper?', '!kopplokk=(kopp med lokk) | su/refleks=(refleks) | !hjulsekk=(sekk med hjul)'),
  P('Sekken er tung. Hva hjelper?', '!hjulsekk=(sekk med hjul) | !kopplokk=(kopp med lokk) | w:snore=(snor)'),
  V(true, 'En oppfinnelse løser et problem.'), V(true, 'En oppfinnelse kan være en helt enkel ting.'), V(false, 'Barn er for små til å finne opp noe.'), V(false, 'En oppfinnelse må ha en motor.'));

/* 7 Våren, plantene og dyrene */
add('G1-765',
  P('Hvilken blomst er hestehoven?', 'su/tussilago=(den gule) | su/blasippa=(den blå) | su/vitsippa=(den hvite)'),
  P('Hva er et vårtegn?', 'w:knoppkvist=(knopper på greina) | su/kantarell=(sopp i skogen) | su/luciatag=(luciatog)'),
  V(true, 'Blåveisen er en vårblomst.'), V(true, 'Gåsunger på en kvist er myke.'), V(false, 'Blåveisen har gule blomster.'), V(false, 'Hestehoven blomstrer midt på vinteren.'));
add('G1-376',
  P('Hvilken del av planten suger opp vann?', '!plante:rot=rota | !plante:blomst=blomsten | !plante:blad=bladet'),
  P('Hvilken del fanger lyset?', '!plante:blad=bladet | !plante:rot=rota | !plante:fro=frøet'),
  P('Hvor går vannet opp gjennom planten?', '!plante:stengel=stengelen | !plante:blomst=blomsten | !plante:fro=frøet'),
  P('Hva kan bli til en ny plante?', '!plante:fro=frøet | !plante:blad=bladet | !plante:stengel=stengelen'),
  V(true, 'De fleste plantene har rota i jorda.'), V(true, 'Bier og humler kommer til blomstene.'), V(false, 'Rota er vanligvis øverst på planten.'), V(false, 'Planter vokser best i mørket.'));
add('G1-388',
  P('Hva var planten aller først?', '!plante:fro=et frø | !plante:blomst=en blomst | !plante:blad=et blad'),
  P('Vi har sådd et frø. Hva kommer sist?', '!plante:blomst=blomsten | !plante:rot=rota | 1:pousse=spiren'),
  V(true, 'Den lille planten strekker seg mot lyset.'), V(true, 'I en blomst kan det bli nye frø.'), V(false, 'Blomsten kommer før rota.'), V(false, 'Et frø spirer best helt uten vann.'));
add('G1-203',
  P('Hva kommer ut av egget til høna?', 'farm animals/chick=en kylling | farm animals/duckling=en andunge | insects and bugs/caterpillar=en larve'),
  P('Hva blir larven til slutt?', 'insects and bugs/butterfly=(en sommerfugl) | insects and bugs/bee=(en bie) | insects and bugs/spider=(en edderkopp)'),
  V(true, 'Larven spiser og vokser.'), V(true, 'Kyllingen blir en høne eller en hane.'), V(false, 'Sommerfuglen legger seg i egget igjen.'), V(false, 'Larven flyr fra blomst til blomst.'));
add('G1-201',
  P('Hvem er en fugl?', 'birds/penguin=(pingvinen) | animals/bat=(flaggermusa) | insects and bugs/butterfly=(sommerfuglen)'),
  P('Hvem har skjell?', 'reptiles and Amphibians/cobra=slangen | farm animals/hen=høna | animals/rabbit=kaninen'),
  P('Hvem har fjær?', 'farm animals/duck=anda | animals/horse=hesten | o:torsk=torsken'),
  P('Hvem har pels?', 'su/ekorre=ekornet | reptiles and Amphibians/turtle=skilpadda | birds/parrot=papegøyen'),
  V(true, 'Pattedyr drikker melk fra moren når de er små.'), V(true, 'Alle fugler har fjær.'), V(false, 'Slangen er et pattedyr.'), V(false, 'Sommerfuglen er en fugl.'));
add('G1-202',
  P('Hvem bor i havet?', 'o:torsk=torsken | animals/fox=reven | farm animals/cow=kua'),
  P('Hvem spiser bare planter?', 'farm animals/cow=kua | animals/wolf=ulven | animals/cat=katta'),
  V(true, 'Et dyr trenger mat, vann og et trygt sted.'), V(true, 'Frosken kan være både i vann og på land.'), V(false, 'Ulven lever av gress og høy.'), V(false, 'Elgen bor nede i havet.'));

/* the parts the teacher watches: rubrics/no.json */
const WRITE = {
  'G1-971': [{ id: 'kongle', prompt: 'Se på kongla. Hva lurer du på? Prøv, og fortell hva som skjedde.' }, { id: 'stein', prompt: 'Se på steinen. Hva lurer du på? Prøv, og fortell hva som skjedde.' }],
  'G1-403': [{ id: 'mat', prompt: 'Vi skal snart spise. Vask hendene, og fortell hva du gjør.' }, { id: 'ute', prompt: 'Vi har lekt ute i jorda. Vask hendene, og fortell hva du gjør.' }],
  'G1-642': [{ id: 'pinner', prompt: 'Bygg en liten flåte av pinner. Prøv den, og fortell.' }, { id: 'korker', prompt: 'Bygg en liten flåte av korker. Prøv den, og fortell.' }],
  'G1-777': [{ id: 'gangfelt', prompt: 'Følg veien på kartet til «skolen». Du krysser i et gangfelt. Fortell hva du gjør.' }, { id: 'lys', prompt: 'Følg veien på kartet til «skolen». Du krysser der det er rød og grønn mann. Fortell hva du gjør.' }],
  'G1-657': [{ id: 'skole', prompt: 'Still to spørsmål om skolen før i tida. Fortell etterpå hva du fikk vite.' }, { id: 'lek', prompt: 'Still to spørsmål om leken før i tida. Fortell etterpå hva du fikk vite.' }],
  'G1-981': [{ id: 'noa', prompt: 'Her er fire bilder fra fortellingen om Noa. Legg dem i rekkefølge, og fortell.' }, { id: 'sauen', prompt: 'Her er fire bilder fra fortellingen om sauen som ble borte. Legg dem i rekkefølge, og fortell.' }],
};
Object.assign(T, require('./_no-units-world-1-checks-data-sam.js')({ V, P, Q }));
module.exports = { T, WRITE };
