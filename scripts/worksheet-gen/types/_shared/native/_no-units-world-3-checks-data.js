/**
 * _no-units-world-3-checks-data.js: the questions of the kartlegginger of the 3. trinn units of naturfag, mat og helse, samfunnsfag, KRLE and
 * trafikk (batch no-units-world-3, 2026-12-23), read by no.units-world-3-checks.js. Written for these checks; none stands on a worksheet.
 *   V(true|false, 'Setning.', fig?)        sant / usant
 *   P('Spørsmål?', 'right | wrong …', fig?) pictures, the right one first
 *   Q('Spørsmål?', 'right | wrong | …', fig?) a few words, the right ones first
 * The first question goes to form A of the unit check, the second to form B, the third and fourth to the checks of the year.
 */
'use strict';
const T = {};
const V = (yn, q, f) => ({ q, yn, f });
const P = (q, s, f, o) => ({ q, pics: s.split('|').map((x) => x.trim()), f, ...o });
const Q = (q, s, f, o) => { const [right, ...wrong] = s.split('|').map((x) => x.trim()); return { q, right, wrong, f, ...o }; };
const add = (id, ...items) => { T[id] = items; };

/* ================================================================ naturfag, mat og helse */
/* 1 Høsting og friluftsliv */
add('G3-083',
  Q('Hva må du spørre grunneieren om først?', 'å telte fem netter på samme sted | å plukke blåbær i skogen til syltetøy | å gå på tur over fjellet'),
  Q('Hvilket sted er innmark?', 'en åker | en strand | en myr'),
  Q('Hvor langt fra et hus der folk bor, må teltet stå?', 'minst 150 meter | minst 15 meter | minst 1500 meter'),
  Q('Når er det bålforbud i skogen?', 'fra april til september | fra november til mars | bare i påsken'),
  V(true, 'Du kan bade fra en strand i utmark.'), V(true, 'Søppelet fra turen skal med hjem.'), V(false, 'En hage er utmark når porten er åpen.'), V(false, 'Allemannsretten gir oss lov til å ta epler i en hage.'));
add('G3-084',
  Q('Hva betyr det at vi høster bærekraftig?', 'at det blir nok neste år | at vi tar alt vi finner | at vi lar alt stå'),
  Q('Du får en veldig liten fisk på kroken. Hva gjør du?', 'slipper den ut | tar den med hjem | gir den til måkene'),
  Q('Hvem må være med når klassen plukker sopp?', 'en voksen som kjenner soppen | en voksen med en skarp kniv | en voksen som er god til å gå'),
  Q('Kantareller vokser fra juli til oktober. Når kan vi plukke dem?', 'i september | i desember | i mai'),
  V(true, 'Vi spør før vi plukker bær i en hage.'), V(true, 'Vi lar noen bær stå igjen til dyra.'), V(false, 'Vi høster bærekraftig når vi brekker av hele busken.'), V(false, 'Sopp som ser fin ut, er trygg å spise.'));
add('G3-598',
  Q('Hvor er det lettest å få øye på ei hvit rype?', 'på bar jord | i snøen | bak en stor stein'),
  Q('Hvorfor er marihøna så rød?', 'for å advare | for å gjemme seg | for å holde varmen'),
  Q('Hva gjør det enda vanskeligere å se en hare?', 'at den sitter stille | at den hopper | at den er stor'),
  Q('En grønn larve vil gjemme seg. Hvor er den best skjult?', 'på et grønt blad | på en grå stein | på en rød blomst'),
  V(true, 'Et rovdyr kan også ha nytte av kamuflasje.'), V(true, 'Haren får hvit pels om vinteren.'), V(false, 'Et dyr med kamuflasje er like godt skjult overalt.'), V(false, 'Ei kråke er vanskelig å se i snøen.'));
add('G3-924',
  Q('Hva gjør pinnsvinet om vinteren?', 'går i dvale | flyr sørover | jakter i snøen'),
  Q('Hvorfor reiser låvesvala til Afrika?', 'Der er det insekter. | Der er det kaldere. | Der er det ingen dyr.'),
  V(true, 'I dvale slår hjertet noen få ganger i minuttet.'), V(true, 'Ekornet har et lager av mat til vinteren.'), V(false, 'Rypa flyr til varmere land om høsten.'), V(false, 'Bjørnen er på jakt gjennom hele vinteren.'));
add('G3-022',
  Q('Hva betyr det at en art er utdødd?', 'Den finnes ikke. | Det er få igjen av den. | Den har flyttet til et annet land.'),
  Q('Hva hjelper fjellreven?', 'mat fra automater | mer jakt på fjellet | flere rødrever i nærheten'),
  V(true, 'Fjellreven er fredet i Norge.'), V(true, 'Rødreven kan ta hiet til fjellreven.'), V(false, 'Når fjellet blir varmere, får fjellreven det lettere.'), V(false, 'Geirfuglen er en truet art.'));

/* 2 Vi forsker */
add('G3-345',
  Q('Hva måler vi med et termometer?', 'temperatur | lengde | vekt'),
  Q('Ved hvilken temperatur fryser vann til is?', 'null grader | ti grader | tjue grader'),
  Q('Hvor varmt er det omtrent i et klasserom?', '20 grader | 2 grader | 60 grader'),
  Q('Søylen står én strek over 10. Hver strek er én grad. Hva er temperaturen?', '11 grader | 10 grader | 20 grader'),
  V(true, 'Vi venter litt før vi leser av termometeret.'), V(true, 'Søylen stiger når det blir varmere.'), V(false, 'To grader er varmere enn tjue grader.'), V(false, 'Vi leser av etter at termometeret er tatt opp av vannet.'));
add('G3-208',
  Q('Hva er en modell av jorda?', 'en globus | en bok om jorda | et bilde av en by'),
  Q('Hvorfor bygger vi en modell av klasserommet?', 'for å se hvor alt står | for å få større plass | for å slippe å måle'),
  V(true, 'En modell kan være mye mindre enn det den viser.'), V(true, 'Vi kan la noe være når vi lager en modell.'), V(false, 'En modell er like stor som det den viser.'), V(false, 'En modell virker best når ingenting mangler.'));
add('G3-916',
  Q('Hva gjør jorda på ett døgn?', 'snurrer rundt | går hele veien rundt sola | går rundt månen'),
  Q('Hvor lang tid bruker månen rundt jorda?', 'omtrent fire uker | omtrent ett døgn | omtrent et år'),
  Q('Hvor er det natt?', 'på siden bort fra sola | på siden mot sola | på den siden månen er'),
  Q('Hva bruker jorda et helt år på?', 'å gå rundt sola | å snurre rundt seg selv | å gå rundt månen'),
  V(true, 'Sola er mye større enn jorda.'), V(true, 'I klassens modell er sola en lampe.'), V(false, 'Sola går rundt jorda hver dag.'), V(false, 'Det er dag overalt på jorda samtidig.'));
add('G3-394',
  Q('Hvilken planet er nærmest sola?', 'Merkur | Jorda | Saturn'),
  Q('Hvilken planet er en kjempeplanet?', 'Jupiter | Mars | Venus'),
  V(true, 'Jorda er en steinplanet.'), V(true, 'Neptun er langt fra sola.'), V(false, 'Månen er en planet.'), V(false, 'Mars er større enn Jupiter.'));

/* 3 Dyrevelferd og dyreliv */
add('G3-085',
  Q('Hvorfor trenger høna sand eller strø?', 'for å bade i det | for å spise det | for å legge egg fortere'),
  Q('Hva betyr det at et dyr har egenverdi?', 'Det er verdt noe i seg selv. | Det er dyrt å kjøpe i butikken. | Det gir oss mye god mat.'),
  Q('Hva skal kyr i Norge få om sommeren?', 'gå ute på beite | stå inne i et stort fjøs | få ekstra mye mat'),
  Q('Hva hjelper laksen i merden?', 'rent vann og god plass | varmt vann og sterkt lys | mange flere fisker i merden'),
  V(true, 'Et sykt dyr skal få hjelp.'), V(true, 'Loven gjelder for alle som har dyr.'), V(false, 'En hund har det bra så lenge den har en myk seng.'), V(false, 'En kanin trenger ikke plass til å snu seg.'));
add('G3-928',
  Q('Hva er likt hos ulv og hund?', 'De bruker nesa mye. | De bor sammen med folk. | De får maten sin i skål.'),
  Q('Du vil hilse på en hund du ikke kjenner. Hva gjør du?', 'spør eieren | stryker den på hodet | løper bort og roper på den'),
  V(true, 'Alle hunder stammer fra ulven.'), V(true, 'De fleste ulvene i Norge lever øst i landet.'), V(false, 'En hund som logrer, er trygg å klappe.'), V(false, 'Ulven jakter mest alene.'));
add('G3-597',
  Q('Hvilket dyr lever mest alene?', 'gaupa | ulven | reinen'),
  Q('Hvorfor står moskuskalvene midt i ringen?', 'Der er de trygge. | Der finner de mest mat. | Der kan de se lengst.'),
  V(true, 'Tranene bytter på å fly først.'), V(true, 'Dyr i flokk deler på maten.'), V(false, 'En fisk er lettest å fange når den svømmer i stim.'), V(false, 'Maurene i en tue greier seg best hver for seg.'));
add('G3-713',
  Q('Hva betyr pila fra musa til ugla?', 'Ugla spiser musa. | Musa spiser ugla. | Musa jager ugla.'),
  Q('Hva spiser hjorten?', 'blader og knopper | mus og fugler | biller i treet'),
  Q('Hva er et næringsnett?', 'mange kjeder sammen | et nett av edderkopptråd | en liste over fugler i skogen'),
  Q('Alle larvene blir borte. Hvem mister mat først?', 'meisa | hjorten | reven'),
  V(true, 'Både ugla og reven spiser mus.'), V(true, 'Mennesker påvirker også skogen.'), V(false, 'Reven lar bær og frukt være i fred.'), V(false, 'Når musene blir borte, får reven mer mat.'));

/* 4 Kroppen i arbeid */
add('G3-215',
  Q('Hvor er det et ledd?', 'i kneet | i leggen | i ribbeinet'),
  Q('Hva kan en muskel gjøre?', 'trekke | dytte | knekke'),
  Q('Du bøyer armen. Hvilken muskel trekker?', 'den foran på overarmen | den bak på overarmen | den lange nederst i leggen'),
  Q('Hvilken del beskytter hjernen?', 'hodeskallen | ryggraden | lårbeinet'),
  V(true, 'Et brukket bein kan gro sammen.'), V(true, 'Biceps er en muskel.'), V(false, 'Beina i kroppen er like døde som en stein.'), V(false, 'Beina i kroppen slutter å vokse når du begynner på skolen.'));
add('G3-216',
  Q('Hva skjer med pulsen når du hopper?', 'Den går opp. | Den går ned. | Den stopper.'),
  Q('Hvorfor slår hjertet fortere når du løper?', 'Musklene trenger oksygen. | Lungene blir trøtte og små. | Beina i kroppen blir tyngre.'),
  Q('Du teller 40 slag på et halvt minutt. Hvor mange slag er det i minuttet?', '80 slag | 40 slag | 20 slag'),
  Q('Hvor kan du kjenne pulsen din?', 'på håndleddet | på kneet | på neglen'),
  V(true, 'Pulsen er ulik fra barn til barn.'), V(true, 'Hjertet slår hele tida, det tar aldri pause.'), V(false, 'Vi måler pulsen med tommelen.'), V(false, 'Pulsen er lavest rett etter en løpetur.'));
add('G3-086',
  Q('Hva gjør slimet i nesa?', 'fanger støv | holder nesa varm | gjør lufta vi puster, tørr'),
  Q('Hva stenger bakterier ute fra hele kroppen?', 'huden | håret | musklene'),
  Q('Hva gjør tårene?', 'skyller øyet | gjør synet skarpere | varmer opp huden'),
  Q('Hvilken del av forsvaret ligger i magen?', 'magesyra | spyttet | slimet'),
  V(true, 'De fleste bakterier er ufarlige.'), V(true, 'Såpe hjelper mot smitte.'), V(false, 'Vi kan se bakterier uten mikroskop.'), V(false, 'Vi blir syke av hver bakterie vi møter.'));
add('G3-803',
  Q('Hva handler psykisk helse om?', 'tanker og følelser | bein og muskler | hud og hår'),
  Q('Du har grudd deg i mange dager. Hva er lurt?', 'å si det til en voksen | å holde det for deg selv | å være oppe lenger om kvelden'),
  V(true, 'Lite søvn kan gjøre oss lettere lei oss.'), V(true, 'En tur ute er bra for både kropp og tanker.'), V(false, 'Den som er trist en dag, er syk.'), V(false, 'Psykisk helse er noe vi først får som voksne.'));
add('G3-604',
  Q('Hvor mye søvn trenger et barn på åtte år?', 'mellom ni og elleve timer | mellom fem og sju timer | mellom tretten og femten timer'),
  Q('Hva gjør det lettere å sovne?', 'å lese en rolig bok | å se en skummel film | å høre høy musikk'),
  V(true, 'Alle døgn har 24 timer.'), V(true, 'Kroppen har godt av bevegelse hver dag.'), V(false, 'Sterkt lys gjør det lettere å sovne.'), V(false, 'Fra klokka ni til klokka sju er det åtte timer.'));
add('G3-087',
  Q('Hvordan får fosteret mat?', 'gjennom navlestrengen | gjennom munnen | gjennom huden'),
  Q('Hvor lenge vokser fosteret før det blir født?', 'omtrent førti uker | omtrent fire uker | omtrent to år'),
  V(true, 'En befruktet eggcelle deler seg i flere celler.'), V(true, 'Alle mennesker har vært et foster.'), V(false, 'Fosteret puster luft gjennom nesa.'), V(false, 'En eggcelle er like stor som et hønseegg.'));

/* 5 Energi og strøm */
add('G3-920',
  Q('Hva gir en lyktestolpe mest av?', 'lys | bevegelse | lyd'),
  Q('Hvor får kroppen energien sin fra?', 'maten | klærne | lufta rundt oss'),
  V(true, 'Et batteri har energi lagret i seg.'), V(true, 'Når vi gnir hendene, blir de varme.'), V(false, 'Et bål gir lys, men ikke varme.'), V(false, 'Plantene får energien sin fra månen.'));
add('G3-915',
  Q('Hvordan får akebrettet mer fart?', 'Vi starter høyere oppe. | Vi starter lenger nede. | Vi har føttene nede i snøen.'),
  Q('Hvor har akebrettet mest energi lagret?', 'øverst i bakken | midt i bakken | nede på flata'),
  V(true, 'Snøen bremser akebrettet nede på flata.'), V(true, 'Et tomt akebrett kan også gli nedover.'), V(false, 'Farten er størst før vi har begynt å gli.'), V(false, 'Vi får rettferdige målinger når vi dytter litt.'));
add('G3-089',
  Q('Hva får turbinen til å snurre?', 'vannet | lampa | ledningen'),
  Q('Hva lager generatoren?', 'strøm | vann | snø'),
  Q('Hva heter det store vannet der vannkraftverket samler vann?', 'et magasin | en turbin | en generator'),
  Q('Hva er først i kjeden når du drikker melk?', 'sola | kua | melka'),
  V(true, 'Vannet renner videre etter at det har vært i turbinen.'), V(true, 'Det meste av strømmen som blir laget i Norge, kommer fra vannkraft.'), V(false, 'Generatoren driver turbinen.'), V(false, 'Når det regner lite, blir det mer vann til kraftverket.'));
add('G3-725',
  Q('Hvilken energikilde tar slutt en gang?', 'olje | vind | sol'),
  Q('Hva betyr det at en energikilde er fornybar?', 'Den tar ikke slutt. | Den er billig. | Den er ny.'),
  V(true, 'Når olje brenner, blir klimaet varmere.'), V(true, 'Kull, olje og gass tar slutt når vi bruker mye av dem.'), V(false, 'Vi sparer energi når vinduet står åpent over en varm ovn.'), V(false, 'Kull blir laget på nytt hver vinter.'));
add('G3-584',
  Q('Hva gjør vi for å lade ballongen?', 'gnir den mot hår | legger den i vann | henger den i en snor'),
  Q('Hva trenger ballongforsøket?', 'tørr luft | sterkt lys | en magnet'),
  V(true, 'En ladet ballong kan trekke til seg papirbiter.'), V(true, 'Et lyn er en kjempestor gnist.'), V(false, 'Ballongen henger på veggen fordi den er magnetisk.'), V(false, 'Forsøket virker best når ballongen er våt.'));
add('G3-724',
  Q('Dragen din henger i en høyspentledning. Hva gjør du?', 'går unna og sier fra | drar rolig i snora | tar den ned med en lang pinne'),
  Q('Ledningen til lampa er ødelagt. Hva gjør du?', 'henter en voksen | teiper rundt den | skrur av pæra'),
  V(true, 'Vann kan lede strøm.'), V(true, 'Plasten rundt ledningen holder strømmen inne.'), V(false, 'Vi kan bruke en pinne av tre for å flytte en ledning som ligger på bakken.'), V(false, 'Mobilen lades best under puta.'));

/* 6 Magneter, krefter og teknologiske systemer */
add('G3-585',
  Q('Hvilken ting trekker magneten til seg?', 'en spiker av jern | en bit folie | et viskelær'),
  Q('Magneten fester seg ikke på en boks. Hva kan den være laget av?', 'aluminium | jern | stål'),
  Q('Hvorfor henger tegningen fast på kjøleskapet?', 'Magneten virker gjennom papir. | Papiret har litt jern i seg. | Papiret kleber til den kalde døra.'),
  Q('Hvilken av disse tingene trekker en magnet til seg?', 'en binders av stål | en ring av gull | en blyant av tre'),
  V(true, 'Kobber er et metall, men magneten slipper det.'), V(true, 'En magnet virker også i vann.'), V(false, 'Magneten trekker til seg alt av metall.'), V(false, 'En magnet trenger batteri.'));
add('G3-722',
  Q('Hva skjer når to nordpoler møtes?', 'De dytter hverandre bort. | De trekker hverandre til seg. | De slutter å være magneter.'),
  Q('To togvogner klikker sammen. Hvilke poler møtes?', 'nord og sør | nord og nord | sør og sør'),
  V(true, 'Kompassnåla er en liten magnet.'), V(true, 'Magneter kan virke på avstand.'), V(false, 'En magnet som blir delt i to, mister den ene polen.'), V(false, 'Røde magneter er sterkere enn grå.'));
add('G3-583',
  Q('Hvor er friksjonen liten?', 'under skøyter på is | under støvler på asfalt | under en sko på teppe'),
  Q('Hvorfor strør vi sand på isen?', 'for å få mer friksjon | for å få varmere is | for å få renere is'),
  V(true, 'Sykkelbremsen bruker friksjon.'), V(true, 'Olje gjør friksjonen mindre.'), V(false, 'Hendene blir kaldere når vi gnir dem mot hverandre.'), V(false, 'Vi går best på et gulv uten friksjon.'));
add('G3-422',
  Q('Det er én kloss på hver side av vippa. Når er den i balanse?', 'når de står like langt ute | når den ene klossen står lenger ute | når den ene er dobbelt så tung'),
  Q('Tre klosser står på plass 2. Hvor må to klosser stå for å få balanse?', 'på plass 3 | på plass 1 | på plass 4'),
  V(true, 'En skålvekt virker på samme måte som en vippehuske.'), V(true, 'Én kloss langt ute kan løfte to klosser langt inne.'), V(false, 'Siden med flest klosser går ned, samme hvor de står.'), V(false, 'Vippa hviler på et punkt i den ene enden.'));
add('G3-428',
  Q('Hva gjør bryteren på lykta?', 'slår lyset av og på | lager strøm til pæra | beskytter det tynne glasset'),
  Q('Hva skjer først når sykkelklokka ringer?', 'Tommelen trykker på armen. | Kula treffer skåla. | Tannhjulene stopper.'),
  V(true, 'Delene i en gjenstand virker sammen.'), V(true, 'Skåla på sykkelklokka lager lyden.'), V(false, 'Lykta lyser sterkest når batteriet er tomt.'), V(false, 'Tannhjul begynner å snurre av seg selv.'));
add('G3-222',
  Q('Hva er et program?', 'trinn som en maskin følger | en maskin som tenker selv | en ledning med mye strøm i'),
  Q('Gatelykta tenner seg selv. Hva har sensoren merket?', 'at det er mørkt | at det er mandag | at noen snakker'),
  V(true, 'Det er mennesker som lager programmene.'), V(true, 'En sensor kan måle varme.'), V(false, 'En robotstøvsuger velger selv hva den liker.'), V(false, 'En saks er styrt av et program.'));
add('G3-209',
  Q('Du panter ei flaske. Hva kommer ut av automaten?', 'en lapp med beløpet | ei ny og full flaske | en pose til resten av flaskene'),
  Q('Tenk på brødristeren. Hva er behandlingen?', 'at brødet blir stekt | at vi legger brødet i | at det ristede brødet spretter opp'),
  Q('Du vasker klær i maskinen. Hva går inn?', 'skitne klær og såpe | rene klær som lukter godt | tørre klær uten flekker'),
  Q('Hva gjør panteautomaten med flaska?', 'leser strekkoden | fyller den opp igjen | vasker av etiketten'),
  V(true, 'En boks av aluminium kan pantes.'), V(true, 'Pantede flasker blir til nye ting.'), V(false, 'Automaten gir det samme beløpet for store og små flasker.'), V(false, 'Panteautomaten gjetter hvilken flaske den har fått.'));

/* 7 Vannets kretsløp og været */
add('G3-385',
  Q('Hva heter det når vann blir til damp?', 'fordamping | nedbør | oppsamling'),
  Q('Hva heter det når dampen blir til små dråper igjen?', 'kondensasjon | fordamping | nedbør'),
  Q('Hva er nedbør?', 'regn og snø | vind og sol | damp og tåke'),
  Q('Hva får vannet i sjøen til å stige opp i lufta?', 'varmen fra sola | lyset fra månen | bølgene fra båtene'),
  V(true, 'Vannet går i ring i naturen.'), V(true, 'Alle dyr og planter trenger vann.'), V(false, 'Når en sølepytt tørker, er vannet brukt opp.'), V(false, 'Regnskyene lager nytt vann.'));
add('G3-864',
  Q('Hvor skal termometeret henge?', 'i skyggen | i sola | over en ovn'),
  Q('Hva viser den høyeste stolpen i diagrammet over grader?', 'den varmeste dagen | den kaldeste dagen | den lengste dagen'),
  V(true, 'Regn blir målt i millimeter.'), V(true, 'Minus fem grader er kaldere enn null grader.'), V(false, 'Vi får rettferdige målinger når vi måler til ulik tid hver dag.'), V(false, 'En lav stolpe viser et stort tall.'));
add('G3-904',
  Q('Hvem lager værmeldingen?', 'meteorologer | fiskere | piloter'),
  Q('Hva betyr det at regn er sannsynlig?', 'at det nok blir regn | at det regner akkurat nå | at det regnet hele dagen i går'),
  V(true, 'Bønder planlegger arbeidet etter værmeldingen.'), V(true, 'En værmelding kan ta feil.'), V(false, 'En dag med sterk vind er fin for robåten.'), V(false, 'Et rødt farevarsel betyr at det blir fint vær.'));
add('G3-721',
  Q('Dusjen bruker 10 liter i minuttet. Hvor mye blir det på 5 minutter?', '50 liter | 15 liter | 5 liter'),
  Q('Hva sparer vann?', 'en kort dusj | en lang dusj | en kran som drypper'),
  V(true, 'Det koster energi å rense og pumpe vann.'), V(true, 'Det lille spylet på do sparer vann.'), V(false, 'Et fullt badekar bruker mindre vann enn en kort dusj.'), V(false, 'Vi sparer vann når kranen står på mens vi pusser tennene.'));
add('G3-886',
  Q('Hva kan du skylle ned i do?', 'dopapir | våtservietter | plaster'),
  Q('Hvor skal gamle medisiner?', 'på apoteket | i do når de er oppløst | i papirsøpla'),
  V(true, 'Fett kan tette rørene under gata.'), V(true, 'Vannet fra do blir renset før det renner ut i fjorden.'), V(false, 'Rester av maling skal i vasken.'), V(false, 'En våtserviett løser seg opp like fort som dopapir.'));

/* 8 Vi blander og lager mat */
add('G3-919',
  Q('Hva er en væske?', 'saft | is | vanndamp'),
  Q('Hva gjør en gass?', 'sprer seg i rommet | tar form etter glasset | beholder den formen den har'),
  V(true, 'En gass kan forsvinne ut av et glass uten lokk.'), V(true, 'Boblene i brus er gass.'), V(false, 'Et fast stoff tar form etter glasset det ligger i.'), V(false, 'Lufta i en ballong er en væske.'));
add('G3-024',
  Q('Hva skjer når vi heller olje i vann?', 'Det blir to lag. | Oljen løser seg opp. | Blandingen begynner å bruse.'),
  Q('Natron og eddik bruser. Hva blir det laget?', 'en gass | en olje | en is'),
  Q('Hvordan får vi sand ut av vann?', 'med et filter | med en magnet | med en skje sukker'),
  Q('Vi rører salt i vann. Hvor er saltet nå?', 'Det er løst i vannet. | Det er borte for godt. | Det er blitt til små bobler.'),
  V(true, 'Saft og vann er en blanding.'), V(true, 'Vi får tilbake saltet når vannet fordamper.'), V(false, 'Alt vi blander, blir til et nytt stoff.'), V(false, 'Vi smaker på blandingen for å finne ut hva det er.'));
add('G3-869',
  Q('Hvilken del av potetplanten spiser vi?', 'knollene | bærene | bladene'),
  Q('Når legger bonden settepotetene i jorda?', 'om våren | om høsten | midt på vinteren'),
  V(true, 'Poteten kom til Europa fra Sør-Amerika.'), V(true, 'Én settepotet kan gi mange nye poteter.'), V(false, 'Vi kan spise de grønne bærene på potetplanten.'), V(false, 'Potetene henger på greinene som epler.'));
add('G3-090',
  Q('Hvor kommer sushi fra?', 'Japan | Mexico | Norge'),
  Q('Hva er injera?', 'et mykt flatbrød | en gryte med ost og løk | en søt kake med frukt'),
  V(true, 'Folk i det samme landet spiser ulik mat.'), V(true, 'En gjest kan spørre hvordan maten skal spises.'), V(false, 'Vi kan se på en person hva hen liker å spise.'), V(false, 'Folk i Norge har spist sushi i tusen år.'));

/* 9 Planter og liv i vann */
add('G3-392',
  Q('Hvilken del av blomsten har ofte sterke farger?', 'kronbladene | begerbladene | røttene'),
  Q('Hvor i blomsten finner vi pollen?', 'på støvbærerne | på begerbladene | på stilken'),
  Q('Hvilken del er ikke en del av selve blomsten?', 'rota | støvveien | kronbladet'),
  Q('Hva heter de grønne bladene like under blomsten?', 'begerblad | kronblad | støvbærere'),
  V(true, 'Støvveien er en del av blomsten.'), V(true, 'Kronbladene kan ha sterke farger.'), V(false, 'Røttene sitter inni blomsten.'), V(false, 'Støvbærerne suger opp vann fra jorda.'));
add('G3-213',
  Q('Hva gjør vi med en bestemmelsesnøkkel?', 'finner navnet på en plante | låser opp døra til drivhuset | måler hvor høy en plante er'),
  Q('Hvilken plante har hvite kronblad rundt en gul midte?', 'prestekrage | løvetann | rødkløver'),
  V(true, 'Formen på bladene kan hjelpe oss å finne navnet.'), V(true, 'En nøkkel har ett spørsmål om gangen.'), V(false, 'Løvetann har blå blomster.'), V(false, 'Vi smaker på planten for å finne navnet.'));
add('G3-393',
  Q('Hvilket dyr er en puppe en stund?', 'sommerfuglen | frosken | hunden'),
  Q('Hva er likt for sommerfuglen og frosken?', 'Begge begynner som egg. | Begge får vinger som voksne. | Begge drikker nektar i blomster.'),
  V(true, 'Froskens unge svømmer med halen.'), V(true, 'Den voksne sommerfuglen har seks bein.'), V(false, 'Sommerfuglens unge lever i vann.'), V(false, 'Rumpetrollet har fire bein når det klekker.'));
add('G3-224',
  Q('Hvilket dyr lever i tjernet?', 'gjedde | krabbe | makrell'),
  Q('Hvem står på overflata av vannet med lange, tynne bein?', 'vannløperen | abboren | frosken'),
  V(true, 'Vannet i et tjern er ferskvann.'), V(true, 'Larva til øyenstikkeren lever i vann.'), V(false, 'Abboren puster med finnene.'), V(false, 'Nøkkerosen flyter rundt uten rot.'));
add('G3-225',
  Q('Hvem lever i fjæra?', 'strandsneglen | makrellen | gjedda'),
  Q('Hva spiser silda?', 'raudåte | torsk | tang'),
  V(true, 'Krabben skifter skall når den vokser.'), V(true, 'Bittesmå alger er mat for små dyr i havet.'), V(false, 'Krabben er en fisk.'), V(false, 'Fjæra er like tørr hele døgnet.'));

/* the parts the teacher watches: rubrics/no.json */
const WRITE = {
  'G3-219': [{ id: 'teppe', prompt: 'Ruller bilen lengst på gulvet eller på teppet? Lag et rettferdig forsøk, prøv, og fortell hva du fant ut.' }, { id: 'last', prompt: 'Ruller bilen lengst med eller uten last? Lag et rettferdig forsøk, prøv, og fortell hva du fant ut.' }],
  'G3-887': [{ id: 'brann', prompt: 'Bamsen har brent seg på en varm kopp. Vis hva du gjør, og fortell hvorfor.' }, { id: 'blod', prompt: 'Bamsen har skrubbet kneet og har grus i såret. Vis hva du gjør, og fortell hvorfor.' }],
  'G3-723': [{ id: 'metall', prompt: 'Lag en krets så pæra lyser. Finn så ut om bindersen leder strøm, og fortell hvordan du vet det.' }, { id: 'gummi', prompt: 'Lag en krets så pæra lyser. Finn så ut om viskelæret leder strøm, og fortell hvordan du vet det.' }],
  'G3-227': [{ id: 'suppe', prompt: 'Her er det som er igjen etter at vi har laget suppe. Sorter det, og fortell hva som kunne ha vært spist.' }, { id: 'frukt', prompt: 'Her er det som er igjen etter at vi har laget fruktsalat. Sorter det, og fortell hva som kunne ha vært spist.' }],
  'G3-610': [{ id: 'huske', prompt: 'To vil ha den samme huska. Spill det med en medelev, og finn en løsning dere begge kan leve med.' }, { id: 'lag', prompt: 'To vil spille ulike spill i friminuttet. Spill det med en medelev, og finn en løsning dere begge kan leve med.' }],
  'G3-432': [{ id: 'port', prompt: 'Finn nord med kompasset. Gå så ti skritt mot øst og fem mot nord, og fortell hvor du er kommet.' }, { id: 'tre', prompt: 'Finn nord med kompasset. Gå så ti skritt mot vest og fem mot sør, og fortell hvor du er kommet.' }],
  'G3-044': [{ id: 'spill', prompt: 'Du har lovet å spille med en venn. Så blir du bedt med på noe du har gledet deg til lenge. Hva gjør du? Finn en grunn for begge valgene først.' }, { id: 'gave', prompt: 'Du får en genser av en du er glad i, men du liker den ikke. Hva sier du når hen spør om du er glad for den? Finn en grunn for begge valgene først.' }],
  'G3-731': [{ id: 'bremser', prompt: 'Sjekk bremsene og ringeklokka på sykkelen. Fortell hva du gjør, og om sykkelen er klar.' }, { id: 'lys', prompt: 'Sjekk lysene, refleksene og dekkene på sykkelen. Fortell hva du gjør, og om sykkelen er klar.' }],
};
Object.assign(T, require('./_no-units-world-3-checks-data-sam.js')({ V, P, Q }));
/** new questions on 2. trinn for the beginning of 3. trinn */
const START = require('./_no-units-world-3-checks-data-start.js')({ V, P, Q });
/** a picture of the library beside a question: type, number of the question (0 first). It shows what is talked about, never the answer. */
const PIC = { 'G3-598': [, 'forest creatures/ladybug'], 'G3-924': ['forest creatures/hedgehog', 'birds 2/swallow'], 'G3-345': ['weather/thermometer'], 'G3-916': ['space/earth', 'space/moon'],
  'G3-085': ['farm animals/hen', , 'farm animals/cow'], 'G3-928': [, 'pets/dog'], 'G3-713': ['birds 2/owl', 'forest creatures/deer'], 'G3-216': [, 'body parts/heart'], 'G3-086': ['body parts/nose'], 'G3-584': ['toys/balloon'],
  'G3-724': ['toys/kite', 'furniture/lamp'], 'G3-428': ['camping/flashlight'], 'G3-209': ['kitchen tools/bottle', 'kitchen tools/toaster'], 'G3-864': ['weather/thermometer'], 'G3-886': ['around the house/toilet'],
  'G3-393': [, 'insects and bugs/butterfly'], 'G3-708': [, 'classroom/book'], 'G3-729': ['classroom/map'], 'G3-612': [, 'accessories/wallet'], 'G3-882': ['classroom/tablet'], 'G3-902': ['4th of July/hamburger'],
  'G3-732': ['vehicles/truck'], 'G3-202': ['clothing/t-shirt'] };
for (const [t, l] of Object.entries(PIC)) l.forEach((p, i) => { const q = T[t].filter((x) => x.yn === undefined)[i]; if (!p || !q || q.f) throw new Error('PIC ' + t + ' ' + i); q.f = p; });
module.exports = { T, START, WRITE };
