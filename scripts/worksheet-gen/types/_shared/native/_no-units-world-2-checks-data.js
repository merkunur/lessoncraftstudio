/**
 * _no-units-world-2-checks-data.js: the questions of the kartlegginger of the 2. trinn units of naturfag, mat og helse, samfunnsfag, KRLE and
 * trafikk (batch no-units-world-2, 2026-12-23), read by no.units-world-2-checks.js. Written for these checks; none stands on a
 * worksheet. The teacher reads the question and the answers aloud.
 *   V(true|false, 'Setning.', fig?)        sant / usant
 *   P('Spørsmål?', 'right | wrong …', fig?) pictures, the right one first
 *   Q('Spørsmål?', 'right | wrong | …', fig?) a few words, the right ones first
 * 'figure=ord' prints the word under the picture, '=(ord)' keeps it for the key.
 */
'use strict';
const T = {};
const V = (yn, q, f) => ({ q, yn, f });
const P = (q, s, f, o) => ({ q, pics: s.split('|').map((x) => x.trim()), f, ...o });
const Q = (q, s, f, o) => { const [right, ...wrong] = s.split('|').map((x) => x.trim()); return { q, right, wrong, f, ...o }; };
const add = (id, ...items) => { T[id] = items; };

/* ================================================================ naturfag, mat og helse */
/* 1 Skogen */
add('G3-712',
  Q('Hva vokser i det nederste laget i skogen?', 'mose | lyng | busker'),
  Q('Hvilket lag kommer rett under trærne?', 'buskene | mosen | lyng og blomster'),
  P('Hvilken plante hører til det øverste laget?', 'su/tall=(furua) | su/blabarsris=(blåbærlyngen) | su/mossa=(mosen)'),
  Q('Hva hjelper ugla å jakte om natta?', 'store øyne | en lang hale | et langt nebb'),
  V(true, 'Blåbærlyngen er lavere enn buskene.'), V(true, 'Spetten bruker nebbet når den lager hull i stammen.'), V(false, 'Mosen vokser høyere enn lyngen.'), V(false, 'Meitemarken har harde føtter som graver i jorda.'));
add('G1-951',
  P('Hvilken kongle kommer fra furua?', 'w:tallkotte=(den korte kongla) | su/grankotte=(den lange kongla)'),
  Q('Hvordan sitter nålene på grana?', 'en og en | to og to | tre og tre'),
  Q('Hvilket tre har blå «bær» og nåler som stikker?', 'eineren | furua | grana'),
  Q('Du finner en kvist fra en furu. Hvordan er nålene?', 'lange, to og to | korte, tre og tre | brede og flate'),
  V(true, 'Grana er grønn også om vinteren.'), V(true, 'Frøene til furua ligger inne i kongla.'), V(false, 'Eineren har de lengste nålene av de tre.'), V(false, 'Grana kaster nålene om høsten og står uten til våren.'));
add('G1-406',
  Q('Hva trenger alle dyr for å leve?', 'mat og vann | snø og is | trær og busker'),
  Q('Hvor legger frosken eggene sine?', 'i en dam | i et tre | under tørre blader'),
  V(true, 'Et rådyr finner maten sin selv.'), V(true, 'Dyr kan flytte når maten blir borte.'), V(false, 'Abboren kan bo i enga om sommeren.'), V(false, 'Ugla og elgen spiser den samme maten.'));
add('G2-380',
  Q('Hva er et kort og kraftig nebb godt til?', 'å knekke harde frø | å suge nektar | å grave i dyp gjørme'),
  Q('Beveren har store fortenner. Hva bruker den dem til?', 'å felle trær | å fange fisk | å grave i snø'),
  V(true, 'Halen hjelper ekornet å holde balansen.'), V(true, 'I pukkelen har kamelen fett.'), V(false, 'Pingvinen flyr langt med vingene sine.'), V(false, 'Hakkespetten har et mykt nebb.'));
add('G2-698',
  Q('Hva starter en næringskjede nesten alltid med?', 'en plante | et rovdyr | en mus'),
  Q('Hva kaller vi et dyr som jakter på andre dyr?', 'rovdyr | planteeter | husdyr'),
  Q('Reven spiser musa. Musa spiser korn. Hvem er planteeteren?', 'musa | reven | kornet'),
  Q('Bjørka mister alle bladene. Hvem får ikke mat da?', 'larva | gaupa | ugla'),
  V(true, 'Kjøttmeisa spiser larver.'), V(true, 'Elgen er en planteeter.'), V(false, 'Gaupa spiser mest gress.'), V(false, 'En næringskjede slutter med en plante.'));

/* 2 Fra råvare til måltid */
add('G3-718',
  P('Hva plukker vi i Norge om sommeren?', 'fruits/strawberry=(jordbær) | vegetables/pumpkin=(gresskar) | fruits/orange=(appelsiner)'),
  P('Hva kan ikke vokse ute i Norge?', 'fruits/banana=(bananer) | vegetables/carrot=(gulrøtter) | fruits/pear=(pærer)'),
  V(true, 'Kålrot blir høstet om høsten.'), V(true, 'På merkelappen kan vi lese hvor maten kommer fra.'), V(false, 'Norske moreller er modne til jul.'), V(false, 'Poteten vokser på en busk over jorda.'));
add('G2-363',
  P('Hvilken grønnsak er en rot?', 'vegetables/carrot=(gulrot) | vegetables/tomato=(tomat) | vegetables/broccoli=(brokkoli)'),
  Q('Hvilken del spiser vi når vi spiser salat?', 'bladene | rota | frøene'),
  P('Når vi spiser denne, spiser vi blomsten. Hvilken er det?', 'vegetables/broccoli=(brokkoli) | vegetables/carrot=(gulrot) | fruits/apple=(eple)'),
  Q('Hva er en ert?', 'et frø | en rot | et blad'),
  V(true, 'Tomaten er en frukt med frø inni.'), V(true, 'En hodekål er mange blader tett i tett.'), V(false, 'Eplet er rota til epletreet.'), V(false, 'En ert er en rot.'));
add('G3-716',
  Q('Hva lager mølla av kornet?', 'mel | gjær | smør'),
  Q('Hvem sår kornet om våren?', 'bonden | bakeren | mølleren'),
  P('Hva er laget av korn?', 'su/spaghetti=(spagetti) | su/mjolkpaket=(melk) | o:torsk=(torsk)'),
  Q('Hvor blir deigen til brød?', 'i bakeriet | på mølla | på åkeren'),
  V(true, 'Bakeren elter deigen.'), V(true, 'Kornet er gult når det er modent.'), V(false, 'Brødet blir stekt før kornet blir malt.'), V(false, 'Kornet blir høstet midt på vinteren.'));
add('G2-123',
  Q('Hva gjør meieriet med melka før vi drikker den?', 'varmer den opp | fryser den | har vann i den'),
  Q('Hva blir brunost laget av?', 'myse og fløte | mel og vann | egg og sukker'),
  V(true, 'Tankbilen kjører melka til meieriet.'), V(true, 'Gulost er laget av melk.'), V(false, 'Smør er laget av korn.'), V(false, 'Det tar bare noen minutter å koke brunost.'));
add('G2-693',
  P('Hvilken kan vi vaske og bruke mange ganger?', 'su/brotdose=(matboksen) | w:chips=(potetgullposen) | beach/juice_box=(juicekartongen)'),
  Q('Du blir mett før du har spist opp. Hva er lurest?', 'spare resten til senere | kaste resten med en gang | ta med mer mat i morgen'),
  V(true, 'En tøyserviett kan vaskes.'), V(true, 'Mat som blir kastet, har noen brukt tid på å lage.'), V(false, 'Et eple med en brun flekk er farlig å spise.'), V(false, 'Det blir mindre søppel når hver ting har sin egen pose.'));
add('G2-348',
  Q('Hva kan gamle aviser bli til?', 'nytt papir | nye flasker | nye spikre'),
  Q('Brusboksen er tom. Hva er lurt å gjøre med den?', 'pante den | legge den i matavfallet | legge den sammen med papir'),
  P('Hva hører til i matavfallet?', '!epleskrott=(epleskrotten) | !avis=(avisen) | P:burk1=(brusboksen)'),
  P('Hva er laget av plast?', 'P:pet1=(flaska) | !avis=(avisen) | !eggeskall=(eggeskallet)'),
  V(true, 'Et tomt syltetøyglass kan bli til nytt glass.'), V(true, 'Ting av samme materiale sorterer vi sammen.'), V(false, 'Eggeskall hører til sammen med plast.'), V(false, 'En plastpose i skogen er borte etter en uke.'));

/* 3 Kroppen, helse og sykdom */
add('G2-133',
  Q('Per har feber. Hva hjelper kroppen hans?', 'å hvile og drikke | å spille kamp | å bade i svømmehallen'),
  Q('Hva får du når du har vannkopper?', 'prikker som klør | røde øyne som klistrer | rennende nese'),
  V(true, 'Omgangssyke smitter lett.'), V(true, 'Det er ingens skyld at noen blir syke.'), V(false, 'Den som er litt tett i nesa, må være hjemme i to uker.'), V(false, 'Den som kaster opp, bør ikke få noe å drikke.'));
add('G2-800',
  P('Hva stopper dråpene når du må nyse?', 'k:nysarm=(nyse i albuen) | k:nysut=(nyse rett ut) | k:nashand=(tørke nesa med hånda)'),
  Q('Hva gjør en vaksine?', 'gjør kroppen klar | tar bort feberen | gjør deg mett'),
  Q('Hva tar best bort bakterier på hendene?', 'såpe og vann | et tørt papir | en varm vott'),
  Q('To barn drikker av samme glass. Hva kan skje?', 'Den ene kan smitte den andre. | Smitten blir borte i vannet. | Begge blir friskere.'),
  V(true, 'Bakterier og virus er for små til at vi ser dem.'), V(true, 'Vi får vaksinen før vi blir syke.'), V(false, 'En vaksine vasker bakterier av hendene.'), V(false, 'Et dørhåndtak er for hardt til at smitte kan sitte på det.'));
add('G2-379',
  Q('Hva får kroppen når vi sover nok?', 'hvile og krefter | brun hud | rene tenner'),
  Q('Hvorfor tar vi på solkrem?', 'for ikke å bli brent | for å holde varmen | for å få rene hender'),
  Q('Hva skjer når du beveger deg hver dag?', 'Du blir sterkere. | Du trenger ikke mat. | Du trenger ikke søvn.'),
  Q('Hva får vi bort når vi pusser tennene?', 'matrester og bakterier | tenner som er løse | solbrenthet'),
  V(true, 'Vi pusser tennene både morgen og kveld.'), V(true, 'Musklene hviler mens du sover.'), V(false, 'Hender som ser rene ut, er fri for bakterier.'), V(false, 'Huden kan ikke bli brent når det er snø ute.'));
add('G2-884',
  P('Hva verner ørene når det bråker?', 'w:horselkapor=(hørselvern) | accessories/sunglasses=(solbriller) | winter/mittens=(votter)'),
  P('Hva verner øynene når du hamrer?', '2:skyddsglas=(vernebriller) | w:horselkapor=(hørselvern) | winter/mittens=(votter)'),
  Q('Hvorfor har vi solbriller på når sola er sterk?', 'for å verne øynene | for å holde varmen | for å høre bedre'),
  Q('Hva verner huden på hendene når det er kaldt?', 'votter | vernebriller | hørselvern'),
  V(true, 'Vi ser aldri rett på sola.'), V(true, 'Musikk med veldig høy lyd kan skade ørene.'), V(false, 'Vi renser øret med en spiss pinne.'), V(false, 'Kokende varm suppe er godt for tunga.'));
add('G2-904',
  Q('Det er lørdag kveld, og lillebror er veldig syk. Hvem ringer de voksne?', 'legevakta | tannlegen | helsesykepleieren'),
  Q('Du er på skolen og er lei deg for noe. Hvem kan du snakke med?', 'helsesykepleieren | tannlegen | legevakta'),
  V(true, 'Tannlegen reparerer hull i tennene.'), V(true, 'Legen spør hvor det gjør vondt, for å kunne hjelpe.'), V(false, 'Legevakta hjelper oss når sykkelen er ødelagt.'), V(false, 'Fastlegen har åpent hele natta.'));
add('G2-809',
  Q('«Hurra! Jeg fikk være med på laget!» Hvordan har barnet det?', 'glad | redd | trist'),
  Q('Du er usikker på hvordan en venn har det. Hva er best?', 'å spørre | å gjette | å gå sin vei'),
  V(true, 'Det ene barnet kan være glad for snøen, og det andre trist.'), V(true, 'Det er lov å være sint.'), V(false, 'Den som smiler, kan ikke være lei seg.'), V(false, 'Når en venn er stille, vet vi at hun er sint.'));

/* 4 Himmelen og året */
add('G2-368',
  Q('Hva gjør jorda på ett døgn?', 'Den snurrer rundt én gang. | Den går rundt sola én gang. | Den står helt stille.'),
  Q('En side av jorda vender bort fra sola. Hva er det der?', 'natt | dag | sommer'),
  V(true, 'Når vi har dag, har noen andre natt.'), V(true, 'Sola lyser også når det er natt hos oss.'), V(false, 'Sola slukker om kvelden.'), V(false, 'Det er dag på hele jorda samtidig.'));
add('G3-026',
  Q('Hva er midnattssol?', 'Sola er oppe hele natta. | Månen er ekstra lys. | Sola er borte hele dagen.'),
  Q('Hvor i Norge er det mørketid?', 'lengst i nord | lengst i sør | i hele landet'),
  V(true, 'I mørketida kan det være litt blått lys midt på dagen.'), V(true, 'I Tromsø går ikke sola ned i juni.'), V(false, 'I Kristiansand er sola borte hele desember.'), V(false, 'I Tromsø er det mørketid om sommeren.'));
add('G2-367',
  P('Hvilket bilde viser fullmåne?', 'm:full=(fullmåne) | m:voks=(voksende halvmåne) | m:mink=(minkende halvmåne)'),
  Q('Hva kommer etter fullmånen?', 'minkende halvmåne | nymåne | voksende halvmåne'),
  P('Månen vokser. Hvilket bilde viser det?', 'm:voks=(voksende halvmåne) | m:mink=(minkende halvmåne)'),
  Q('Hvor kommer lyset på månen fra?', 'fra sola | fra stjernene | fra månen selv'),
  V(true, 'Ved nymåne kan vi ikke se månen.'), V(true, 'Månen kan være synlig om dagen.'), V(false, 'Halve månen er borte når vi ser halvmåne.'), V(false, 'Månen ser lik ut hver kveld.'));
add('G2-135',
  Q('Hva var primstaven?', 'en kalender | et våpen | et termometer'),
  Q('Hva betydde hvert hakk på primstaven?', 'én dag | én time | ett år'),
  V(true, 'Primstaven hadde en sommerside og en vinterside.'), V(true, 'Viktige dager hadde sitt eget tegn.'), V(false, 'Vintersiden begynte midt på sommeren.'), V(false, 'Primstaven viste hvor kaldt det var ute.'));
add('G2-902',
  P('Hvor er det 5 minusgrader?', '@t-5=(minus 5 grader) | @t5=(5 grader) | @t15=(15 grader)'),
  Q('Hva er kaldest?', 'minus 10 grader | null grader | minus 2 grader'),
  V(true, 'Ved null grader begynner vann å fryse.'), V(true, 'Minusgrader er under null.'), V(false, 'Fem varmegrader er kaldere enn fem kuldegrader.'), V(false, 'Når det blir varmere, synker streken i termometeret.'));
add('G2-136',
  Q('Før så folk etter svalene. De fløy lavt. Hvilket vær ventet folk?', 'regn | sol | snø'),
  Q('Hvordan finner vi ut om et værtegn stemmer?', 'Vi ser etter og teller. | Vi gjetter én gang. | Vi spør en venn.'),
  V(true, 'Folk sa at rød himmel om kvelden betyr fint vær.'), V(true, 'Et værtegn kan ta feil.'), V(false, 'Folk sa at røyk rett opp betyr regn.'), V(false, 'Har et værtegn stemt én gang, vet vi at det stemmer neste gang også.'));

/* 5 Vann, is og luft */
add('G3-719',
  Q('Hva heter vann når det er en gass?', 'vanndamp | is | snø'),
  Q('Vannpytten fryser. Hva blir vannet til?', 'is | damp | dugg'),
  Q('Hva får isen til å smelte?', 'varme | kulde | mørke'),
  Q('Hva er flytende vann?', 'regndråper | snøfnugg | rim på ruta'),
  V(true, 'Snø er frosset vann.'), V(true, 'Vi kan ikke se vanndampen i lufta.'), V(false, 'Vann fryser når det blir varmt.'), V(false, 'Det er vann i regnet, men ikke i isen.'));
add('G2-596',
  P('Alle tre ligger i sola. Hva smelter?', '2:chokladfast=(sjokoladen) | P:ensten=(steinen) | classroom/scissors=(saksa)'),
  Q('Hva kan ikke bli slik det var før?', 'et stekt egg | smeltet smør | smeltet is'),
  V(true, 'Smeltet sjokolade blir hard igjen i kulde.'), V(true, 'Flammen gjør stearinen flytende.'), V(false, 'Asken etter papir kan bli papir igjen når den blir kald.'), V(false, 'Smør blir mykere i kjøleskapet.'));
add('G2-744',
  Q('Hvor tørker våte sokker fortest?', 'ute i sol og vind | i en lukket pose | i en kald kjeller'),
  Q('Glasset med lokk mister ikke vann. Hvorfor?', 'Dampen kommer ikke ut. | Vannet er for tungt. | Vannet har frosset.'),
  V(true, 'Vann fordamper fortere når det er varmt.'), V(true, 'Vannet i lufta kan komme ned igjen som regn.'), V(false, 'Våte sokker må koke for å tørke.'), V(false, 'En vannpytt tørker fortest i skyggen.'));
add('G2-745',
  Q('Hva blir stoppet av grusen i filteret?', 'blader og store biter | bakterier | saltet i vannet'),
  Q('Hvorfor drikker vi ikke vannet fra filteret vårt?', 'Det kan være bakterier i det. | Det er blitt for varmt. | Det er blitt til saltvann.'),
  Q('Hvor blir drikkevannet vårt renset?', 'på vannverket | på meieriet | på kraftverket'),
  Q('Hva setter vi nederst i flaskehalsen?', 'bomull | grus | blader'),
  V(true, 'Sanden stopper små korn.'), V(true, 'Vann kan se klart ut og likevel ha bakterier i seg.'), V(false, 'Filteret vårt gjør vannet helt rent.'), V(false, 'Vannet i filteret renner fra bunnen og opp.'));
add('G1-899',
  Q('Hva er en fjord?', 'en arm av havet | en stor innsjø | en liten bekk'),
  Q('Hva er minst?', 'en bekk | en elv | et hav'),
  V(true, 'Elva renner mot havet.'), V(true, 'En innsjø har land rundt seg.'), V(false, 'Vannet i havet er ferskt.'), V(false, 'Bekken renner fra havet og opp til fjellet.'));
add('G2-682',
  Q('Du presser et tomt glass rett ned i vannet. Hvorfor blir papiret i glasset tørt?', 'Lufta tar plass. | Glasset er kaldt. | Papiret er lett.'),
  Q('Du vipper glasset under vannet. Hva er det i boblene?', 'luft | såpe | røyk'),
  V(true, 'Vi kan kjenne lufta når den blåser.'), V(true, 'Et sykkeldekk er fylt med luft.'), V(false, 'Et tomt glass har ingenting inni seg.'), V(false, 'Klasserommet er tomt for luft.'));

/* 6 Teknologi og bygging */
add('G2-584',
  Q('Hvilket ord passer til glasset i et vindu?', 'gjennomsiktig | mykt | ru'),
  Q('Hvordan er sandpapir å ta på?', 'ru | glatt | bløtt'),
  P('Hva er laget av ull?', 'w:stickad=(genseren) | tools/hammer=(hammeren) | o:pinne=(pinnen)'),
  Q('Hva er en spiker laget av?', 'metall | ull | papir'),
  V(true, 'En stol kan være laget av tre eller av plast.'), V(true, 'Metall kan være blankt.'), V(false, 'Glass kan bøyes som et skjerf.'), V(false, 'Papir er hardere enn stein.'));
add('G2-585',
  P('Hva holder deg tørr i regnet?', 'accessories/umbrella=(paraplyen) | accessories/scarf=(skjerfet) | clothing/t-shirt=(T-skjorta)'),
  Q('Hva betyr det at en jakke er vanntett?', 'Den slipper ikke inn vann. | Den kan vaskes i vann. | Den flyter på vann.'),
  V(true, 'Bomull suger opp vann.'), V(true, 'I en rettferdig test får alle stoffene like mye vann.'), V(false, 'En ullgenser er vanntett.'), V(false, 'En regnjakke bør ha mange små hull.'));
add('G2-699',
  P('Hva trenger du for å skru fast en skrue?', 'tools/screwdriver=(skrutrekkeren) | tools/hammer=(hammeren) | tools/handsaw=(saga)'),
  Q('Hvordan gir du en kniv til en venn?', 'med skaftet mot vennen | med bladet mot vennen | med spissen mot vennen'),
  V(true, 'Vi sitter i ro når vi spikker.'), V(true, 'Vi skjærer bort fra kroppen når vi spikker.'), V(false, 'Vi spikker mot hånda som holder.'), V(false, 'Det er trygt å ha spikre i munnen.'));
add('G2-746',
  P('Hvilken er en vektstang?', '5:cassenoix=(nøtteknekkeren) | toys/slide=(sklia) | toys/skateboard=(rullebrettet)'),
  P('Hvilken er et skråplan?', 'su/ramp=(rampen) | 5:cassenoix=(nøtteknekkeren) | toys/skateboard=(rullebrettet)'),
  Q('Hva blir lettere med en rampe?', 'å få noe tungt opp | å måle hvor langt noe er | å holde noe fast'),
  Q('Hvorfor har en stor koffert hjul?', 'Da er den lettere å flytte. | Da får den plass til mer. | Da står den stille.'),
  V(true, 'Dumphuska vipper rundt et punkt.'), V(true, 'Hjul gjør det lettere å dra en tung vogn.'), V(false, 'En enkel maskin går på strøm.'), V(false, 'Ei saks er et skråplan med hjul.'));
add('G2-701',
  Q('Hva er en aksel?', 'pinnen mellom to hjul | taket på bilen | en bratt rampe'),
  Q('Bilen svinger når den skal kjøre rett fram. Hva kan være galt?', 'Et hjul er skjevt. | Fargen er feil. | Golvet er rent.'),
  V(true, 'Akselen må kunne snurre fritt.'), V(true, 'Vi tester på nytt når vi har forandret bilen.'), V(false, 'Testen er rettferdig når bare én bil får en dytt.'), V(false, 'Firkantede hjul ruller like lett som runde.'));
add('G2-586',
  Q('Hva gjør hengslene på en dør?', 'De lar døra åpnes. | De låser døra. | De gjør døra varm.'),
  Q('Leken er ødelagt, men hjulene er hele. Hva er lurt?', 'bruke hjulene på nytt | kaste leken i søpla | kaste hjulene'),
  V(true, 'En kulepenn er satt sammen av flere deler.'), V(true, 'En skrutrekker hjelper når vi skal ta noe fra hverandre.'), V(false, 'En spiker kan tas fra hverandre i mange deler.'), V(false, 'En sykkel uten pedaler er like lett å bruke som før.'));
add('G2-694',
  Q('Vannet i kraftverket får noe til å snurre. Hva er det?', 'turbinen | lampa | vannkranen'),
  Q('Hva bruker minst varmt vann?', 'en kort dusj | en lang dusj | et fullt badekar'),
  V(true, 'I Norge lager vi mye strøm av vann som renner.'), V(true, 'Det går med strøm til å varme opp vann.'), V(false, 'En TV som står på, bruker ikke strøm når ingen ser på.'), V(false, 'To halvfulle vaskemaskiner sparer mer strøm enn én full.'));

/* 7 Spirer, insekter og fjæra */
add('G2-364',
  Q('Hva er jobben til bladene?', 'å lage næring med sollys | å lokke til seg insekter | å bli til nye planter'),
  Q('Hvorfor har mange blomster sterke farger?', 'for å lokke til seg bier | for å holde varmen | for å skremme bort bier'),
  Q('Hva gjør stengelen?', 'holder planten oppe | suger vann fra jorda | blir til en ny plante'),
  Q('Hvilken del kan spire og bli en ny plante?', 'frøet | bladet | stengelen'),
  V(true, 'Røttene holder planten fast i jorda.'), V(true, 'Planten får vann gjennom røttene.'), V(false, 'Bladene arbeider best når det er mørkt.'), V(false, 'Røttene lokker til seg bier.'));
add('G2-903',
  Q('Karsen sto i et mørkt skap og ble gul og lang. Hva manglet den?', 'lys | vann | jord'),
  Q('Vi vil vite om karse trenger vann. Hva skal være likt i de to skålene?', 'lyset | vannet | ingenting'),
  V(true, 'Karsefrø kan spire uten jord.'), V(true, 'I forsøket forandrer vi bare én ting om gangen.'), V(false, 'Karse som ikke får vann, blir grønn og kort.'), V(false, 'Karsefrø spirer bare når det er lyst.'));
add('G2-365',
  Q('Hva kommer ut av egget til sommerfuglen?', 'en larve | en puppe | en voksen sommerfugl'),
  Q('Hva skjer mens dyret er en puppe?', 'Larva blir til sommerfugl. | Egget blir til larve. | Sommerfuglen legger egg.'),
  V(true, 'Larva spiser mye og vokser.'), V(true, 'Sommerfuglen legger egg.'), V(false, 'Rumpetrollet blir til en sommerfugl.'), V(false, 'Larva kan fly.'));
add('G2-601',
  Q('Hva leter humla etter i blomsten?', 'nektar | vann | frø'),
  Q('Hva flytter humla fra blomst til blomst?', 'pollen | blader | jord'),
  V(true, 'Pollen henger fast i pelsen til humla.'), V(true, 'Vi får færre epler når det er få humler.'), V(false, 'Snegler flytter mest pollen i enga.'), V(false, 'Eplet kommer før blomsten på treet.'));
add('G2-600',
  P('Hvilket frø svever med en liten fallskjerm?', 'su/pusteblume=(løvetannfrø) | 1:gland=(eikenøtt) | fruits/coconut=(kokosnøtt)'),
  Q('Hvordan reiser en borre?', 'Den henger fast i pels. | Den flyter på havet. | Den svever i lufta.'),
  Q('Fuglen spiser rognebær. Hva skjer med frøene?', 'De kommer ut et annet sted. | De blir borte for alltid. | De spirer inne i fuglen.'),
  Q('Hvilket frø snurrer ned fra treet?', 'lønnefrøet | eikenøtta | kokosnøtta'),
  V(true, 'Ekornet kan hjelpe eika å komme til et nytt sted.'), V(true, 'Noen frø kan flyte på vann.'), V(false, 'Eikenøtta svever langt med vinden.'), V(false, 'En løvetann kan gå til et sted med mer lys.'));
add('G2-382',
  Q('Leirkula synker. Hvordan kan vi få leira til å flyte?', 'Vi former en båt av den. | Vi lager to små kuler. | Vi trykker kula hardere.'),
  Q('Hvorfor kan et stort skip av stål flyte?', 'Det er hult som en skål. | Stål er lettere enn tre. | Det kjører fort.'),
  V(true, 'En vedkubbe flyter.'), V(true, 'Noen tunge ting kan flyte.'), V(false, 'Alt som er lett, flyter.'), V(false, 'Formen har ingenting å si når noe skal flyte.'));

/* the parts the teacher watches: rubrics/no.json */
const WRITE = {
  'G2-742': [{ id: 'mose', prompt: 'Finn noe som vokser lavt på bakken. Se nøye på det, og fortell hva det er og hvordan du ser det.' }, { id: 'tre', prompt: 'Finn noe som har falt ned fra et tre. Se nøye på det, og fortell hvilket tre det kommer fra og hvordan du ser det.' }],
  'G2-134': [{ id: 'gulrot', prompt: 'Gjør en gulrot klar til gryta. Fortell hva du gjør, og hvorfor.' }, { id: 'potet', prompt: 'Gjør en potet klar til gryta. Fortell hva du gjør, og hvorfor.' }],
  'G2-691': [{ id: 'sukker', prompt: 'Løser sukker seg i vann? Gjett, prøv, og fortell hva du så.' }, { id: 'sand', prompt: 'Løser sand seg i vann? Gjett, prøv, og fortell hva du så.' }],
  'G2-700': [{ id: 'papir', prompt: 'Bygg et tårn av fem ark papir og teip. Det skal stå i ti sekunder. Fortell hva som gjør det stødig.' }, { id: 'klosser', prompt: 'Bygg et tårn av ti klosser. Det skal stå i ti sekunder. Fortell hva som gjør det stødig.' }],
  'G2-979': [{ id: 'dyr', prompt: 'Bør klassen ha en plante som alle passer på? Si hva du mener, og hør på den andre.' }, { id: 'ute', prompt: 'Bør klassen ha en time ute hver dag? Si hva du mener, og hør på den andre.' }],
  'G2-833': [{ id: 'vindu', prompt: 'Her er et rutenett på golvet. Gå to ruter mot øst og én mot nord. Fortell så hvordan en venn kommer tilbake.' }, { id: 'dor', prompt: 'Her er et rutenett på golvet. Gå én rute mot vest og to mot sør. Fortell så hvordan en venn kommer tilbake.' }],
};
Object.assign(T, require('./_no-units-world-2-checks-data-sam.js')({ V, P, Q }));
/** new questions on 1. trinn for the beginning of 2. trinn */
const START = require('./_no-units-world-2-checks-data-start.js')({ V, P, Q });
module.exports = { T, START, WRITE };
