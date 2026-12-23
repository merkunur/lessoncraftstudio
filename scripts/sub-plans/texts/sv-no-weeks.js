'use strict';
/**
 * Vikarielektioner (guest teacher scripts), language sv: the NO week lessons of förskoleklass and årskurs 1-3
 * (2026-12-21, lists/build-sv-weeks.js, pools `science`), with the drawing pages and the puzzles that NO and SO lessons
 * share. One script per worksheet type ('<type>@w'), true of EVERY page of the type: a script never gives the answers or
 * the pictures of one page. Written from the printed pages (fetch-pages.js --loc=sv --text), du-form to the vikarie, ”…”
 * for what to say to the class. A NO script starts with a short talk about what the class already knows; nothing is
 * tasted, heated, plugged in or taken outdoors. Merged into frontend/content/sub-plans/scripts/sv.json by
 * scripts/sub-plans/apply-texts.js. SO: sv-so-weeks.js.
 */
const points = {};
const put = (point, type, say, first, stuck, facit) => {
  // the page of these types has a second sheet for the teacher
  const f = facit === 'facit' ? ' Det andra bladet är till dig: där finns facit och korta fakta. Dela bara ut det första.'
    // förskoleklass (sv-world-k): the teacher's page holds the questions to read aloud and the answers
    : facit === 'läsa' ? ' Det andra bladet är till dig: där står det du läser högt, och facit. Dela bara ut det första.' : '';
  (points[point] = points[point] || { byType: {} }).byType[type + '@w'] = { say, first: first + f, stuck };
};

// ---- förskoleklass ----
put('K:natural-made', 'K-214',
  '”Titta på bilderna. En del saker finns i naturen av sig själva. Andra har människor gjort. Dra ett streck från varje bild till rätt grupp: naturligt eller tillverkat.”',
  'Håll upp en penna och fråga: ”Växer det pennor i skogen? Vem har gjort pennan?” Fråga sedan om en sten. Skriv Naturligt och Tillverkat på tavlan och låt klassen säga två saker till varje grupp. Gör den första bilden på bladet tillsammans.',
  'Barnet säger vad bilden föreställer. Fråga: ”Kan du hitta en sådan i skogen, eller har någon gjort den?”');
put('K:fruit-vegetable', 'K-202',
  '”På bladet finns frukt och grönsaker. Säg vad varje bild är. Dra ett streck från bilden till rätt grupp.”',
  'Låt några barn säga en frukt och en grönsak som de tycker om. Skriv Frukt och Grönsaker på tavlan. Säg vad alla bilderna på bladet heter tillsammans, så att alla använder samma ord. Gör den första bilden ihop.',
  'Säg vad bilden är tillsammans med barnet. Fråga: ”Äter du den oftast som något sött, eller till maten?” Sorteringen gäller hur vi använder maten i köket. Tomat och gurka räknas som grönsaker här.');
put('K:animal-groups-homes', 'K-204',
  '”Vissa djur bor hemma hos människor. Andra lever vilt och klarar sig själva. Dra ett streck från varje djur till rätt grupp: husdjur eller vilda djur.”',
  'Fråga: ”Vilka djur kan man ha hemma?” Låt några barn svara. Fråga sedan efter djur som ingen har hemma. Säg djurens namn på bladet tillsammans och gör det första djuret ihop.',
  'Barnet säger vad djuret heter. Fråga: ”Kan det djuret bo hemma hos en familj?”');
put('K:animal-groups-homes', 'K-209',
  '”Vissa djur bor på en bondgård, där människor sköter om dem. Andra djur lever vilt. Dra ett streck från varje djur till rätt grupp.”',
  'Fråga: ”Vilka djur bor på en bondgård? Vad får vi av dem?” Säg sedan namnen på djuren på bladet tillsammans. Gör det första djuret ihop på tavlan.',
  'Fråga: ”Bor det i ladan eller i hagen, så att bonden ger det mat? Eller letar det efter sin mat själv?”');
put('K:animal-groups-homes', 'K-383',
  '”Alla djur behöver någonstans att bo. Titta på djuren och på hemmen. Dra ett streck från varje djur till dess hem.”',
  'Fråga: ”Var bor en fågel? Var bor en myra?” Låt barnen berätta om djurhem de har sett. Titta på alla hemmen på bladet tillsammans innan barnen börjar.',
  'Barnet pekar på ett hem i taget. Fråga: ”Vem kan ha byggt det här? Vem får plats där?” Börja med det djur som barnet är säkrast på.');
put('K:living-nonliving', 'K-201',
  '”Det som lever växer, andas och behöver mat eller vatten. En sten gör inget av det. Dra ett streck från varje bild till rätt grupp: levande eller icke levande.”',
  'Peka på en stol och fråga: ”Växer den? Behöver den mat?” Fråga sedan samma sak om en hund och om en blomma. Blommor och träd lever också, även om de inte går. Gör den första bilden på bladet tillsammans.',
  'Ställ samma tre frågor om bilden: ”Växer det? Behöver det mat eller vatten? Kan det få ungar eller frön?” En bil rör sig men äter inte och växer inte.');
put('K:day-night', 'K-208',
  '”Titta på bilderna. Vad hör till dagen, när det är ljust? Vad hör till natten, när det är mörkt? Dra ett streck till rätt grupp.”',
  'Fråga: ”Vad ser du på himlen på dagen? Vad ser du på natten?” Berätta att några djur sover på dagen och letar mat på natten, till exempel ugglan och fladdermusen. Gör den första bilden tillsammans.',
  'Fråga: ”Skulle du se den här ute när solen skiner, eller när det är mörkt?”');
put('K:human-body', 'K-363',
  '”Titta på barnet på bilden. Vad har barnet två av? Ringa in det på bladet.”',
  'Peka på barnet på bilden och säg en kroppsdel i taget, till exempel öron, haka och ben. Fråga: ”Ser ni en eller två?” Kroppar kan se olika ut, så räkna på bilden och inte på varandra. Säg sedan vad bilderna på bladet föreställer.',
  'Barnet letar upp kroppsdelen på bilden, pekar och räknar: en, två.');
put('K:human-body', 'K-360',
  '”Hur många ser du på bilden? Räkna och skriv talet i rutan.”',
  'Räkna något tillsammans som inte står på bladet, till exempel öron. Skriv talet på tavlan. Läs sedan den första frågan på bladet högt och låt alla räkna innan de skriver.',
  'Läs frågan för barnet. Barnet pekar på varje del på bilden och räknar högt. Fingrarna räknas på båda händerna.');
put('K:human-body', 'K-354',
  '”Titta på bilden av kroppen. Läs ett ord i ordlistan. Hitta linjen som pekar på den delen och skriv ordet där.”',
  'Läs alla orden i ordlistan högt tillsammans och låt barnen peka på sin egen kropp för varje ord. Gör det första ordet ihop: hitta strecket som pekar på rätt ställe och skriv av ordet.',
  'Läs ordet för barnet och låt det peka på sig själv. Leta sedan upp samma ställe på bilden. Barnet stryker det ordet i ordlistan när det är klart.');
put('K:human-body', 'K-344',
  '”Bilden visar ett ansikte. Skriv av ordet från ordbanken på linjen som pekar på rätt del. Rita sedan ditt eget ansikte i rutan.”',
  'Läs orden i ordbanken tillsammans och låt barnen peka på sitt eget ansikte. Skriv det första ordet ihop. Säg att det egna ansiktet får se ut precis hur barnet vill.',
  'Läs ordet för barnet och be det peka i sitt eget ansikte. Leta sedan efter samma del på bilden.');
put('K:human-body', 'K-361',
  '”Jag läser en färg i taget och vilken del av kroppen som hör till. Måla den delen i just den färgen.”',
  'Läs färgrutorna högt tillsammans, en i taget: färgen och ordet bredvid. Låt barnen peka på delen på bilden innan de målar. Kontrollera att alla har färgerna som behövs; annars byter ni färg på tavlan.',
  'Läs en färgruta i taget för barnet. Barnet plockar fram färgen, pekar på kroppsdelen och målar den innan ni läser nästa.');
put('K:human-body', 'K-362',
  '”Något fattas på varje bild. Vad är det? Ringa in delen som saknas och rita sedan dit den.”',
  'Rita en gubbe utan ena armen på tavlan. Fråga: ”Vad har jag glömt?” Rita dit den. Titta sedan på den första bilden på bladet tillsammans och börja uppifrån: huvud, armar, händer, ben, fötter.',
  'Kroppar kan se olika ut. Här jämför vi bara bilderna: titta på de fyra figurerna uppifrån och ner. Fråga: ”Vad har de andra som den här inte har?”');
put('K:healthy-food', 'K-203',
  '”En del mat mår kroppen bra av varje dag. Annat äter vi bara ibland. Dra ett streck från varje bild till rätt grupp på bladet.”',
  'Fråga: ”Vad behöver kroppen för att orka leka hela dagen?” Säg att mjölk, grönsaker och bröd är sådant vi äter ofta, och att godis och munkar är sådant vi äter ibland, till exempel på kalas. Ingen mat är förbjuden, och ingen behöver berätta vad de äter hemma. Gör den första bilden ihop.',
  'Fråga: ”Är det här något man kan äta varje dag, eller något man äter ibland?”');
put('K:five-senses', 'K-355',
  '”Vi har fem sinnen: vi ser, hör, luktar, smakar och känner. Titta på bilden. Vilken del av kroppen använder du? Dra ett streck dit.”',
  'Låt barnen peka på ögon, öron, näsa, mun och händer när du säger se, höra, lukta, smaka och känna. Säg vad bilderna på bladet föreställer och gör den första tillsammans.',
  'Fråga: ”Vad gör du oftast med den här: tittar, lyssnar, luktar, smakar eller känner?” Peka sedan på den delen av kroppen.');
put('K:weather-temperature', 'K-211',
  '”Tänk dig att du rör vid sakerna på bilderna. Är de varma eller kalla? Dra ett streck till rätt grupp.”',
  'Fråga: ”Vad är kallt på vintern? Vad blir så varmt att man måste vara försiktig?” Säg vad bilderna föreställer och gör den första tillsammans.',
  'Fråga: ”Skulle du frysa om fingrarna eller bli varm av den här?”');
put('K:weather-temperature', 'K-356',
  '”Titta på varje symbol. Säg vilket väder den visar. Jag läser orden ett i taget, och ni drar ett streck när ni hör rätt ord.”',
  'Titta ut genom fönstret: ”Vilket väder är det i dag?” Läs alla väderorden på bladet högt, ett i taget, och låt barnen visa med händerna hur det regnar, snöar och blåser. Gör den första symbolen ihop.',
  'Peka på en symbol och låt barnet säga vad den visar. Läs sedan orden ett i taget och peka på dem, tills barnet säger stopp vid det rätta.');
put('K:weather-temperature', 'K-365',
  '”Titta på termometern. Är det kallt, varmt eller hett? Ringa in bilden som passar till den temperaturen.”',
  'Rita en termometer på tavlan. Fyll den lite, till hälften och nästan ända upp: kallt, varmt, hett. Titta på nyckeln på bladet tillsammans och gör den första termometern ihop.',
  'Barnet sätter fingret där det röda slutar och jämför med nyckeln. Fråga sedan: ”Vad är bra att ha på sig när det är så?”');
put('K:hygiene-habits', 'K-380',
  '”Barnen på bilderna håller sig rena och friska. Vad behöver varje barn? Dra ett streck till rätt sak.”',
  'Fråga: ”Vad kan man göra på morgonen för att bli ren och pigg?” Säg vad varje barn gör på bladet och vad sakerna heter. Gör det första barnet tillsammans.',
  'Barnet visar med kroppen vad barnet på bilden gör. Fråga: ”Vad har du i handen när du gör så?”');
put('K:hygiene-habits', 'K-382',
  '”Bilderna visar hur vi tvättar händerna, men de står i fel ordning. Skriv 1 vid det första, sedan 2, 3, 4 och 5.”',
  'Låtsas tvätta händerna tillsammans, steg för steg, utan vatten. Fråga efter varje steg: ”Vad gör vi sedan?” Titta sedan på bilderna och hitta den första tillsammans.',
  'Barnet låtsas tvätta händerna själv och stannar efter varje steg för att hitta bilden. Skriv siffrorna svagt med blyerts först.');
put('K:sink-float', 'K-384',
  '”En del saker flyter på vattnet och andra sjunker till botten. Rita två saker som flyter och två saker som sjunker.”',
  'Fråga: ”Vad har ni sett flyta i vatten? Vad har ni sett sjunka?” Skriv några förslag på tavlan i två spalter. Visa på bladet var ytan är och var botten är. Ni prövar inget i vatten i dag.',
  'Fråga: ”Vad händer om du släpper en sten i vattnet? Och en pinne?” Barnet får rita något från listan på tavlan.');
put('K:what-things-are-for', 'K-748',
  '”Vad använder vi sakerna till? Dra ett streck från varje sak till det den gör. Titta sedan på sakerna i nästa uppgift och ringa in den del som rör sig.”',
  'Håll upp en sax och fråga: ”Vad är den till för? Vilken del rör sig?” Läs orden på bladet högt. Gör den första saken ihop. Den sista uppgiften, att rita något man vill göra bättre, har inget rätt svar.',
  'Barnet låtsas använda saken. Fråga: ”Vad händer när du gör så?” Till uppfinningen: ”Vad är krångligt med den här saken? Vad skulle hjälpa?”', 'facit');
put('K:plant-needs', 'K-376',
  '”En växt behöver ljus och vatten för att växa. I varje rad finns två växter. Titta på vad de får. Ringa in den växt som får båda sakerna den behöver.”',
  'Peka på en växt i rummet eller genom fönstret. Fråga: ”Vad händer om den aldrig får vatten? Eller om den står i en mörk garderob?” Läs uppgiften högt och gör den första bilden tillsammans.',
  'Peka på de två bilderna vid en kruka. Fråga: ”Får den här växten ljus? Får den vatten?” Saknas något av dem vissnar växten.');

// ---- återvinning, årstider (förskoleklass-blad i åk 1-3) ----
put('K:recycling', 'K-366',
  '”Sakerna på bladet är tomma eller slut. I vilken tunna ska de ligga? Ringa in rätt tunna i varje ruta.”',
  'Läs tunnornas namn högt tillsammans: papper, plast, metall, glas och matavfall. Känn på något i klassrummet och fråga vad det är gjort av. Gör den första rutan ihop.',
  'Fråga: ”Vad är saken gjord av?” Läs sedan tunnornas namn igen, ett i taget, tills barnet säger stopp.');
put('K:recycling', 'K-357',
  '”Allt på bladet är tomt eller slut. Vi slänger det i rätt tunna, så att det kan bli något nytt. Dra ett streck från varje sak till rätt tunna.”',
  'Läs tunnornas namn högt: papper, plast, metall, glas och matavfall. Fråga: ”Vad brukar ni sortera i skolan?” Gör den första saken på bladet tillsammans.',
  'Fråga: ”Vad är saken gjord av?” och ”Är det rester av mat?” Barnet säger ordet och letar efter samma tunna.');
put('K:seasons', 'G1-753',
  '”När det blir vinter gör djuren olika. Titta på varje djur och tänk: vad gör det på vintern? Läs uppgiften och markera svaret.”',
  'Fråga: ”Vad gör igelkotten när det blir kallt? Vad gör svalan?” Skriv orden på tavlan: sover, flyttar, är vaken. Läs uppgifterna på bladet högt och gör det första djuret tillsammans.',
  'Läs ett djur i taget för barnet. Fråga: ”Brukar man se det på vintern? Finns dess mat kvar när det är snö?”', 'facit');
put('K:seasons', 'K-338',
  '”På varje kort finns tre bilder som hör till samma årstid. Vilken? Ringa in rätt årstid.”',
  'Säg årstiderna i ordning tillsammans: vinter, vår, sommar, höst. Fråga: ”Vilken årstid är det nu? Hur märks det ute?” Titta på det första kortet och låt klassen säga vad de ser.',
  'Barnet säger vad de tre bilderna är. Fråga: ”När på året är det så ute? Vad behöver man ha på sig då?”');
put('K:seasons', 'K-207',
  '”Titta på kläderna. Har man dem på sommaren när det är varmt, eller på vintern när det är kallt? Dra ett streck till rätt grupp.”',
  'Fråga: ”Vad behöver man ha på sig ute i dag? Varför?” Säg vad plaggen på bladet heter och gör det första ihop.',
  'Fråga: ”Skulle du frysa eller svettas i det här när det är snö ute?”');
put('K:seasons', 'K-340',
  '”I varje rad hör alla bilder utom en till samma årstid. Hitta den som inte passar och stryk över den.”',
  'Säg årstiderna tillsammans. Säg tre ord som hör till sommaren och ett som hör till vintern, och låt klassen ropa vilket som är fel. Gör sedan den första raden på bladet ihop.',
  'Barnet säger vad varje bild är och vilken årstid den hör till. Den som får en annan årstid stryks.');
put('K:seasons', 'K-341',
  '”Trädet ser olika ut under året. Rita hur det ser ut på vintern, på våren, på sommaren och på hösten.”',
  'Fråga: ”Hur ser ett lövträd ut på vintern? Vad händer på våren? Vad händer med löven på hösten?” Skriv några ord vid varje årstid på tavlan. Det finns inte bara ett sätt att rita.',
  'Ta en årstid i taget. Fråga: ”Har trädet löv då? Vilken färg har de?”');

// ---- åk 1 ----
put('1:tree-parts', 'G1-754',
  '”Först skriver ni vad trädets delar heter. Använd orden på bladet. Sedan kryssar ni: är det ett lövträd eller ett barrträd?”',
  'Rita ett träd på tavlan och låt klassen säga vad delarna heter. Fråga: ”Vad är skillnaden mellan löv och barr?” Läs orden på bladet högt. Gör den första delen ihop.',
  'Barnet följer strecket från siffran till trädet och säger vad det ser. Till andra uppgiften: ”Har trädet platta blad eller smala, vassa barr?”', 'facit');
put('1:tree-leaves-fruits', 'G1-764',
  '”Varje träd har sina egna blad och frukter. Titta noga på bilderna och hitta trädet som de kommer från. Läs uppgiften och dra streck.”',
  'Fråga: ”Vad faller ner från en ek? Och från en gran?” Säg namnen på träden på bladet tillsammans. Gör den första ihop och låt någon förklara hur man ser det.',
  'Barnet börjar med den bild det känner igen bäst. Titta på bladets form och på frukten och jämför med bilderna av träden.', 'facit');
put('1:mushrooms-look-never-taste', 'G1-769',
  '”I skogen tittar vi på svampar, men vi smakar aldrig. Skriv först svampens tre delar: hatt, skivor och fot. Kryssa sedan om varje bild är en svamp eller en växt.”',
  'Börja med regeln: ”Titta gärna. Plocka och ät bara det som en vuxen som kan svamp säger ja till.” Låt klassen upprepa den. Läs uppgifterna på bladet högt och gör den första tillsammans.',
  'Läs frågan för barnet igen och titta på bilden: hattens färg, foten, prickar eller skivor. Är barnet osäkert gäller samma sak som i skogen: rör inte, fråga en vuxen.', 'facit');
put('1:body-parts', 'G1-356',
  '”På figuren finns siffror. Vad heter kroppsdelen vid varje siffra? Skriv ordet med en bokstav i varje ruta.”',
  'Peka på din egen kropp, en del i taget, och låt klassen säga vad den heter. Skriv orden på bladet på tavlan i blandad ordning; de står i facit. Gör nummer 1 ihop: räkna rutorna och bokstäverna i ordet.',
  'Barnet hittar siffran på figuren och samma ställe på sig själv. Sedan räknar det rutorna och letar efter ett lika långt ord på tavlan. Stryk orden som är använda.');
put('1:food-groups', 'G1-207',
  '”Maten på bladet hör till olika grupper. Läs gruppernas namn. Dra ett streck från varje mat till rätt grupp.”',
  'Läs gruppernas namn högt. Spannmål är sådant som växer på åkern som korn, till exempel vete och havre, och det vi bakar av det. Låt klassen säga en mat till varje grupp. Gör den första bilden ihop.',
  'Fråga: ”Växer det på ett träd, i jorden eller på åkern? Eller kommer det från ett djur?”');
put('1:plate-model-lunch', 'G1-771',
  '”Tallriksmodellen visar hur man lägger upp en lunch som kroppen mår bra av. Titta på tallrikens tre delar och läs vad som ska ligga på varje del. Gör sedan uppgifterna.”',
  'Rita tallriken på tavlan med tre delar: grönsaker, potatis eller pasta, och fisk, kött, ägg eller bönor. Låt klassen säga en mat till varje del. Säg att alla äter olika hemma, och att det finns mat från alla länder som passar på tallriken.',
  'Ta en del av tallriken i taget. Läs vad som står vid delen och fråga: ”Vilken mat i ordlistan hör dit?”', 'facit');
put('1:healthy-habits', 'G1-403',
  '”Titta på varje bild. Händer det före, under eller efter tandborstningen? Ringa in rätt ord.”',
  'Läs orden före, under och efter. Låt barnen låtsas borsta tänderna och fråga: ”Vad gjorde du innan du började? Vad gör du när du är klar?” Gör den första bilden ihop.',
  'Barnet berättar vad som händer på bilden. Fråga: ”Är tandborsten i munnen nu? Har man redan borstat?”');
put('1:healthy-habits', 'G1-404',
  '”Bakterier är så små att de inte syns, men de kan göra oss sjuka. Titta på bilderna i varje rad och ringa in den som stoppar bakterierna.”',
  'Fråga: ”När tvättar vi händerna? Var ska man hosta?” Visa hur man hostar i armvecket. Titta på den första raden tillsammans och låt någon förklara sitt val.',
  'Fråga om varje bild i raden: ”Kommer bakterierna vidare till någon annan om man gör så här?”');
put('1:five-senses', 'G1-357',
  '”Vi har fem sinnen: syn, hörsel, lukt, smak och känsel. Läs uppgiften, titta på bilderna och välj det sinne som passar.”',
  'Säg ett sinne och låt barnen peka på rätt ställe på kroppen. Säg sedan en sak, till exempel en visselpipa, och fråga vilket sinne man använder. Gör den första uppgiften på bladet ihop.',
  'Fråga: ”Hur märker du att den finns? Tittar du, lyssnar, luktar, smakar eller känner du?”');
put('1:five-senses', 'G1-358',
  '”Titta på bilden i varje rad. Vilket sinne använder du mest till det? Ringa in ögat, örat, näsan, munnen eller handen.”',
  'Låt klassen blunda och lyssna i tio sekunder. ”Vad hörde ni? Vilket sinne använde ni?” Läs uppgiften på bladet högt och gör den första raden tillsammans.',
  'Säg vad bilden är. Fråga: ”Vad gör man med den: tittar, lyssnar, luktar, smakar eller känner?” Till mat passar flera sinnen; godta det svar som barnet kan förklara.');
put('1:five-senses', 'G1-359',
  '”I varje rad passar tre bilder till samma sinne. En passar inte. Stryk över den.”',
  'Säg fyra saker, till exempel trumma, klocka, tvål och visselpipa. ”Vilken hör inte dit? Varför?” Gör sedan den första raden på bladet tillsammans och låt någon säga vilket sinne den handlar om.',
  'Barnet säger först vad varje bild är. Fråga: ”Vilka av dem hör man? Vilka luktar man på?” tills tre hör ihop.');
put('1:five-senses', 'G1-360',
  '”Ögon, öron, näsa, tunga och händer hjälper oss att veta vad som finns runt oss. Vad gör vi med varje del? Skriv rätt ord på linjen.”',
  'Läs orden i ordlistan högt: höra, känna, se, lukta, smaka. Låt barnen peka på rätt ställe på kroppen till varje ord. Gör den första linjen ihop.',
  'Peka på bilden och fråga: ”Vad kan du göra med den?” Leta sedan upp ordet och skriv av det.');
put('1:five-senses', 'G1-361',
  '”Skriv klart meningarna. Vad kan du höra? Vad kan du se? Skriv det du kommer på själv.”',
  'Läs början på varje mening högt. Var tyst i tio sekunder och låt klassen berätta vad de hörde. Skriv några ord på tavlan som hjälp. Barnen smakar inte på något i dag; de skriver om sådant de redan har smakat på.',
  'Fråga: ”Vad hörde du nyss? Vad ser du när du tittar ut?” Barnet säger hela meningen högt innan det skriver. Ett ord räcker.');
put('1:sun-earth-moon', 'G1-391',
  '”Månen ser olika ut under månaden. Ibland växer den, ibland krymper den. Titta på tecknet i början av raden och skriv 1 till 5 under månarna i rätt ordning.”',
  'Rita en smal måne, en halvmåne och en fullmåne på tavlan. Titta på kilen i den första raden. Blir kilen tjockare växer månen; blir den smalare krymper den. Fråga: ”Vilken måne kommer då först?” Gör den raden ihop.',
  'Barnet hittar först den smalaste och den rundaste månen. Fråga: ”Ska raden börja med den smala eller den runda?”');
put('1:sun-earth-moon', 'G1-378',
  '”Läs varje mening. Handlar den om solen, jorden eller månen? Sätt ett kryss i rätt kolumn.”',
  'Fråga: ”Var bor vi? Vad lyser på dagen? Vad kan man se på natten?” Säg att solen är en stjärna, jorden vår planet och att månen går runt jorden. Läs den första meningen högt och kryssa tillsammans.',
  'Läs meningen för barnet och pröva alla tre: ”Stämmer det om solen? Om jorden? Om månen?”');
put('3:changes-of-state', 'G3-719',
  '”Vatten kan vara is, flytande vatten eller ånga. Titta på varje bild och kryssa vad det är.”',
  'Fråga: ”Vad blir isen när den smälter? Vad händer med en vattenpöl när solen skiner?” Skriv orden på tavlan: fast, flytande, gas. Läs uppgiften och gör den första bilden ihop. Ni kokar och smälter ingenting i dag.',
  'Fråga: ”Är det hårt och kallt? Kan man hälla det? Eller svävar det bort i luften?”', 'facit');
put('1:weather', 'G1-363',
  '”Bladet visar vädret för en vecka. Läs frågan, leta upp vädret och ringa in rätt dag.”',
  'Säg veckans skoldagar tillsammans. Titta på väderraden och låt klassen säga vad det är för väder varje dag. Läs den första frågan högt och svara ihop.',
  'Läs frågan för barnet. Barnet letar upp vädersymbolen med fingret, går upp till dagens namn och ringar in samma ord.');
put('1:weather', 'G1-362',
  '”Vilket väder visar symbolen? Leta upp ordet i ordlistan och skriv det med en bokstav i varje ruta.”',
  'Läs väderorden i ordlistan högt. Titta ut: ”Vilket ord passar i dag?” Gör den första symbolen tillsammans och visa att det ska stå en bokstav i varje ruta.',
  'Barnet säger vad symbolen visar och räknar rutorna. Ett ord med lika många bokstäver är rätt längd.');
put('1:animal-tracks', 'G1-772',
  '”Någon har gått i snön. Titta noga på spåren: hur ser de ut och hur står de? Dra ett streck från varje spår till djuret.”',
  'Fråga: ”Har ni sett spår i snö eller sand?” Titta på det första spåret tillsammans: är det tassar, klövar eller fötter med långa tår? Låt några barn gissa och förklara.',
  'Barnet jämför foten på djuret med spåret. Fråga: ”Har djuret klövar eller tassar? Hoppar det eller går det?”', 'facit');
put('1:sink-float', 'G1-204',
  '”Titta på sakerna. Vad händer om man lägger dem i vatten? Flyter de eller sjunker de? Dra ett streck till rätt grupp.”',
  'Fråga: ”Vad vet ni redan om vad som flyter?” Påminn om att det inte räcker att något är litet eller lätt; det beror på vad det är gjort av. Gör den första saken ihop. Ni prövar inget i vatten i dag.',
  'Fråga: ”Är den gjord av trä, metall, sten eller plast? Har du sett något av samma sort i vatten?”');
put('1:sink-float', 'G1-408',
  '”Titta på vågen. Den visar vilken sak som är tyngst. Ringa in den sak som flyter i vatten.”',
  'Visa med händerna hur en våg fungerar: den tunga sidan går ner. Titta på det första paret tillsammans och fråga: ”Vilken är tyngst? Och vilken av dem flyter?”',
  'Fråga: ”Vilken sida har gått ner?” och sedan: ”Vad är sakerna gjorda av? Vilken av dem har du sett flyta?”');
put('1:materials-recycling', 'G1-364',
  '”Allt runt oss är gjort av något: papper, plast, metall, glas eller trä. Titta på varje sak och skriv vad den är gjord av. Orden finns i listan.”',
  'Låt barnen känna på bänken, en bok och ett sudd: ”Vad är det gjort av?” Läs orden i listan på bladet högt. Gör den första saken ihop.',
  'Fråga: ”Är saken hård eller mjuk? Kan man se igenom den? Kan den gå sönder?” Leta efter något i klassrummet som är gjort av samma sak.');
put('1:materials-recycling', 'G1-365',
  '”Rita tre saker som man kan lämna till återvinning. Skriv vad varje sak är.”',
  'Fråga: ”Vad kan man lämna till återvinning?” Skriv förslagen på tavlan: tidningar, burkar, flaskor, kartonger. Säg att barnen gärna får rita något från skolan om de inte vet hur det är hemma.',
  'Barnet väljer något från tavlan. Hjälp till att ljuda ordet som ska stå vid bilden.');
put('1:plant-parts', 'G1-376',
  '”Siffrorna pekar på växtens delar. Skriv vad varje del heter på raden med samma siffra.”',
  'Rita en blomma på tavlan med rot, stjälk och blad. Fråga: ”Vilken del sitter i jorden? Vilken del lockar till sig bin?” Gör siffra 1 på bladet tillsammans.',
  'Barnet följer linjen från siffran till växten och säger vad det ser. Börja nerifrån: rot, stjälk, blad, blomma.');
put('1:life-cycles', 'G1-377',
  '”En fjäril ser inte ut som en fjäril när den kläcks. Bilderna visar hur den förändras. Skriv siffrorna i rätt ordning.”',
  'Fråga: ”Vad kommer ut ur fjärilens ägg?” Låt klassen berätta vad de minns. Titta på bilderna tillsammans och hitta den som är nummer 1. Läs uppgiften på bladet högt.',
  'Fråga: ”Vad äter blad och växer? Vad hänger stilla? Vad har vingar?” Orden kommer i den ordningen: ägg, larv, puppa, fjäril.');
put('1:life-cycles', 'G1-203',
  '”Bilderna visar hur en höna blir till. Skriv 1 vid det som kommer först, sedan 2 och 3.”',
  'Fråga: ”Vad kläcks ur ett hönsägg? Vad blir kycklingen när den växer upp?” Titta på bilderna och låt barnen säga vad de ser innan de skriver.',
  'Fråga: ”Vilken är yngst? Vad blir den sedan?” Skriv svagt med blyerts först.');
put('1:life-cycles', 'G1-390',
  '”Titta på den första bilden i raden. Vad blir den sedan? Ringa in bilden som kommer direkt efter.”',
  'Säg fjärilens ordning tillsammans: ägg, larv, puppa, fjäril. Säg att grodan och nyckelpigan också förändras när de växer. Gör den första raden ihop. När djuret är vuxet börjar det om med ägg.',
  'Barnet säger vad den första bilden är. Fråga: ”Är det i början, i mitten eller vuxet? Vad är nästa steg?”');
put('K:animal-babies', 'K-205',
  '”Alla djur har varit små. Titta på de vuxna djuren och på ungarna. Dra ett streck från varje djur till dess unge.”',
  'Fråga: ”Vad heter hästens unge? Och kons?” Säg namnen på alla djur och ungar på bladet. Gör det första paret ihop. Några ungar ser inte alls ut som sina föräldrar.',
  'Fråga: ”Vilka liknar varandra? Titta på benen, öronen och färgen.” Spara den svåraste till sist.');

// ---- åk 2 ----
put('2:materials', 'G2-348',
  '”I varje rad är tre saker gjorda av samma material. En är gjord av något annat. Ringa in den.”',
  'Säg fyra saker, till exempel sax, spik, skruv och tidning. ”Vilken är gjord av något annat?” Repetera materialen: papper, plast, metall, glas, trä. Gör den första raden ihop.',
  'Barnet säger materialet för varje sak högt, en i taget. Den som får ett annat ord ringas in.');
put('1:habitats-needs', 'G1-206',
  '”Vissa djur äter växter. Andra äter kött. Dra ett streck från varje djur till rätt grupp: växtätare eller köttätare.”',
  'Fråga: ”Vad äter en ko? Vad äter en varg?” Säg att tänderna och näbben ofta visar vad djuret äter. Säg namnen på djuren på bladet och gör det första ihop.',
  'Fråga: ”Jagar det andra djur, eller går det och betar?”');
put('1:habitats-needs', 'G1-202',
  '”Var lever djuren? Titta på platserna på bladet och dra ett streck från varje djur till rätt plats.”',
  'Läs platserna på bladet högt. Fråga: ”Vilka djur har fenor? Vilka har ben?” Kroppen visar ofta var djuret lever. Gör det första djuret tillsammans.',
  'Fråga: ”Har det ben eller fenor? Var får det sin mat?”');
put('1:habitats-needs', 'G1-407',
  '”Alla djur behöver mat och ett hem. Titta på varje djur. Ringa in maten det äter och hemmet det bor i.”',
  'Fråga: ”Vad behöver ett djur för att leva?” Samla svaren på tavlan. Gör det första djuret på bladet ihop: först maten, sedan hemmet.',
  'Ta maten först och täck hemmen med handen. Fråga: ”Vad äter det?” Gör sedan likadant med hemmen.');
put('1:habitats-needs', 'G1-406',
  '”Titta på platsen. Ett av djuren bor inte där. Hitta det och kryssa över det.”',
  'Läs platserna högt: äng, sjö, hav och skog. Fråga vilka djur man kan möta på varje plats. Gör den första platsen på bladet tillsammans och låt någon förklara.',
  'Fråga om ett djur i taget: ”Kan det leva där? Får det mat och skydd där?”');
put('1:animal-classes-coverings', 'G1-205',
  '”Djur har olika saker som skyddar kroppen: päls, fjädrar eller fjäll. Dra ett streck från varje djur till rätt sort.”',
  'Fråga: ”Hur känns en katt? En fågel? En fisk?” Skriv päls, fjädrar och fjäll på tavlan och låt klassen säga ett djur till varje. Gör det första djuret ihop.',
  'Fråga: ”Skulle den vara mjuk, ha fjädrar eller kännas glatt eller skrovlig?”');
put('1:animal-classes-coverings', 'G1-201',
  '”Djuren på bladet hör till olika djurgrupper. Läs gruppernas namn och dra ett streck från varje djur till rätt grupp.”',
  'Repetera: däggdjur har päls eller hår och dricker mjölk när de är små. Fåglar har fjädrar och näbb. Reptiler har fjäll. Låt klassen säga ett djur till varje grupp innan de börjar. Säger någon en fisk eller en groda: det är rätt att fiskar har fjäll, men fiskar och groddjur är egna grupper och finns inte på det här bladet.',
  'Ställ samma frågor varje gång: ”Har det fjädrar? Har det päls? Har det fjäll?”');
put('2:food-chains', 'G2-698',
  '”En näringskedja visar vem som äter vem. Den börjar med en växt. Skriv 1 vid växten, 2 vid den som äter växten och 3 vid den som äter djuret.”',
  'Skriv lingon → sork → ormvråk på tavlan. Fråga: ”Vem äter lingonen? Vem äter sorken?” Pilen pekar mot den som äter. Läs uppgifterna på bladet och gör den första kedjan ihop.',
  'Barnet letar först upp växten eller löven och skriver 1. Fråga sedan: ”Vem äter det här?”', 'facit');
put('2:habitats-adaptations', 'G2-380',
  '”Varje mening berättar om ett djur som passar bra där det bor. Läs meningen och skriv bokstaven för rätt djur. Ett djur blir över.”',
  'Fråga: ”Varför har en ekorre lång svans? Varför har en anka simhud?” Säg namnen på djuren på bladet. Läs den första meningen högt och hitta djuret tillsammans.',
  'Barnet stryker under det viktigaste ordet i meningen, till exempel näbb eller snabel, och letar efter det på bilderna.');
put('2:habitats-adaptations', 'G3-712',
  '”Skogen har våningar som ett hus. Längst ner är markskiktet, sedan fältskiktet, buskskiktet och trädskiktet. Kryssa i vilken våning varje växt växer.”',
  'Rita fyra våningar på tavlan och skriv namnen nerifrån och upp. Fråga: ”Var växer mossa? Var växer blåbärsris?” Läs växternas namn på bladet och gör den första raden ihop.',
  'Fråga: ”Når växten till tån, till knät, till huvudet eller högt över oss?” Svampar och mossa står längst ner, höga träd längst upp.', 'facit');
put('2:plant-parts', 'G2-364',
  '”Växtens delar har olika jobb. Läs vad delen gör, hitta delen på bilden och skriv dess nummer i rutan.”',
  'Rita en växt på tavlan och låt klassen säga delarna. Fråga: ”Vilken del dricker vatten? Vilken del håller växten uppe?” Läs den första raden på bladet och gör den tillsammans.',
  'Läs meningen för barnet och stanna vid det viktigaste ordet: vatten, solljus, bin, rak. Peka sedan på växten: ”Vilken del kan göra det?”');
put('2:plant-parts', 'G2-363',
  '”När vi äter grönsaker och frukt äter vi olika delar av växten. Titta på varje matvara och ringa in vilken del det är.”',
  'Fråga: ”En palsternacka växer i jorden. Vilken del av växten är den?” Repetera orden rot, stjälk, blad, blomma, frukt och frö. Gör den första matvaran på bladet ihop.',
  'Fråga: ”Var på växten sitter den? Under jorden, längst upp, eller inuti något?” Finns det små frön inuti är det en frukt.');
put('2:air-takes-space', 'G2-682',
  '”Luft syns inte, men den finns överallt och tar plats. Titta på bilderna, läs frågorna och kryssa rätt svar.”',
  'Låt klassen vifta med handen framför ansiktet: ”Vad känner ni?” Andas in djupt och känn hur bröstet blir större. Läs den första frågan på bladet högt och svara tillsammans. Försöket finns på bilden; ni behöver inte göra det.',
  'Läs frågan och svaren för barnet, ett i taget. Fråga: ”Vad fanns i flaskan innan? Är den verkligen tom?”', 'facit');
put('1:shadows-near-far', 'G2-689',
  '”En skugga blir till när något står i vägen för ljuset. Titta på lampan och på saken. Var hamnar skuggan? Kryssa och rita.”',
  'Fråga: ”Var har ni sett er egen skugga?” Rita en lampa och en boll på tavlan och låt någon peka ut var skuggan hamnar. Läs sedan uppgifterna på bladet högt.',
  'Barnet lägger pennan från lampan, genom saken och vidare: där pennan slutar hamnar skuggan.', 'facit');
put('3:the-eye', 'G3-726',
  '”Titta på bilden av ögat. Läs orden och skriv rätt nummer vid varje del. Läs sedan nästa uppgift och svara.”',
  'Låt barnen titta på en kompis öga på lagom avstånd. ”Vad är det svarta i mitten?” Det heter pupill och släpper in ljuset. Läs orden på bladet högt och gör det första ihop.',
  'Barnet följer linjen från siffran till bilden och jämför med ett riktigt öga. Ta de ord som är lättast först.', 'facit');
put('3:magnet-poles', 'G3-722',
  '”En magnet har två poler, N och S. Titta på hur magneterna ligger. Drar de till sig varandra eller stöter de bort varandra? Kryssa.”',
  'Skriv på tavlan: olika poler drar till sig varandra, lika poler stöter bort varandra. Rita två magneter och låt klassen svara. Gör den första raden på bladet ihop. Ni behöver inga magneter.',
  'Barnet ringar in de två bokstäver som är närmast varandra. Fråga: ”Är de lika eller olika?”', 'facit');
put('2:simple-machines', 'G2-746',
  '”En hävstång, ett hjul och ett lutande plan gör det lättare att lyfta och flytta saker. Titta på varje sak och kryssa vilken mekanism den har.”',
  'Rita en gungbräda, ett hjul och en ramp på tavlan och skriv orden under. Fråga: ”Var har ni sett sådana?” Läs uppgiften på bladet och gör den första saken tillsammans.',
  'Fråga: ”Är det något som rullar? Är det en backe? Eller trycker man ner i ena änden så att den andra går upp?”', 'facit');
put('2:sink-float', 'G2-383',
  '”Läs varje mening om vad som flyter och vad som sjunker. Ringa in sant eller falskt.”',
  'Fråga: ”En träbit är tung. Kan den ändå flyta?” Låt klassen räcka upp handen och förklara. Läs den första meningen på bladet och svara ihop. Bilderna på bladet hjälper till.',
  'Läs meningen för barnet. Be barnet hitta en bild på bladet som visar att meningen stämmer eller inte stämmer.');
put('2:life-cycles', 'G2-365',
  '”Fjärilen har fyra stadier i sitt liv. Skriv namnet på varje stadium. Ett ord i rutan hör inte dit: stryk det.”',
  'Läs orden i rutan högt. Fråga: ”Vilket av orden hör till ett annat djur?” Låt klassen fundera utan att du säger svaret. Titta på den första bilden tillsammans.',
  'Barnet säger vad varje bild visar: ett litet ägg, en larv som äter, en stilla puppa, en fjäril. Leta sedan upp orden.');
put('2:life-cycles', 'G2-366',
  '”Titta på varje stadium. Vilket djur blir det till slut? Skriv bokstaven under rätt djur. Några rutor blir tomma.”',
  'Säg vad de vuxna djuren på bladet heter. Fråga: ”Hur ser en groda ut när den är liten?” Gör bokstaven A tillsammans.',
  'Fråga: ”Lever den i vatten eller på blad? Har den svans, ben eller skal?” Barnet tar de lättaste bokstäverna först.');
put('2:healthy-habits-why', 'G2-379',
  '”Vi har vanor som är bra för kroppen. Men varför gör vi så? Dra ett streck från varje vana till meningen som förklarar varför.”',
  'Fråga: ”Varför sover vi? Varför borstar vi tänderna?” Låt några svara. Läs meningarna på bladet högt och gör den första vanan ihop.',
  'Läs meningen för barnet och fråga: ”Handlar det om tänder, om sömn, om solen eller om att röra på sig?”');

// ---- åk 3 ----
put('3:skeleton-muscles', 'G3-215',
  '”Skelettet håller oss uppe och skyddar det som är mjukt. Titta på bilden och skriv vad benen heter. Gör sedan nästa uppgift.”',
  'Låt alla känna på sina egna revben, på sin egen skalle och på sin egen ryggrad; den som inte vill behöver inte. Läs orden på bladet högt. Be alla böja sin egen arm och känna hur muskeln på överarmen blir hård. Gör det första ordet ihop.',
  'Barnet känner på sin egen kropp och letar upp samma ställe på bilden. Ta skallen och revbenen först.', 'facit');
put('3:way-of-the-food', 'G3-217',
  '”Maten går en lång väg genom kroppen. Följ vägen på bilden från munnen och neråt. Läs uppgifterna och skriv.”',
  'Fråga: ”Vad händer med smörgåsen när du har svalt den?” Skriv orden på tavlan i blandad ordning: magsäcken, munnen, tjocktarmen, matstrupen, tunntarmen. Låt klassen säga vad som kommer först. Läs den första uppgiften på bladet.',
  'Barnet följer vägen på bilden med fingret, uppifrån och ner, och säger varje del högt. Tunntarmen kommer före tjocktarmen.', 'facit');
put('3:balance-devices', 'G3-422',
  '”En gungbräda väger jämnt när båda sidorna drar lika mycket. Titta på hur många klossar det är och hur långt ut de står. Läs uppgiften och svara.”',
  'Rita en gungbräda på tavlan. Fråga: ”Vad händer om en vuxen och ett barn gungar? Var ska den vuxna sitta?” En kloss långt ut kan väga lika mycket som två nära mitten. Gör den första brädan ihop.',
  'Barnet räknar varje sida för sig: antal klossar gånger platsens nummer. Den sida som får störst tal går ner. Är talen lika väger brädan jämnt.', 'facit');
put('2:day-and-night', 'G2-368',
  '”Solen lyser bara på ena halvan av jorden åt gången. Titta var solen är på bilden. Är det dag eller natt vid varje nål? Ringa in.”',
  'Låt en lampa eller din hand vara solen och en boll jorden, eller rita det på tavlan. Fråga: ”Vilken sida är ljus? Vad händer när jorden snurrar?” Gör nål 1 på bladet tillsammans.',
  'Barnet ritar ett streck rakt över jorden på bilden: på sidan mot solen är det dag, på den andra är det natt.');
put('2:moon-phases', 'G2-367',
  '”Månen ser olika ut under en månad. Titta på varje bild och skriv vad den fasen heter. Orden finns i rutan, och varje ord används två gånger.”',
  'Rita en fullmåne och en halvmåne på tavlan. Läs orden i rutan: nymåne, växande halvmåne, fullmåne, avtagande halvmåne. Växande betyder att den blir större. Gör den första månen ihop.',
  'Barnet letar först upp fullmånen och nymånen. För halvmånarna i Sverige gäller: är den högra sidan ljus växer månen.');
put('3:people-in-space-timeline', 'G3-220',
  '”Människor har alltid undrat över rymden. Läs korten och meningarna om vad som har hänt. Läs uppgiften på ert blad och svara.”',
  'Fråga: ”Känner ni till någon som har varit i rymden?” Berätta att Christer Fuglesang blev den första svensken i rymden 2006. Läs den första uppgiften högt. Rita en tidslinje på tavlan och sätt ut i dag längst till höger.',
  'Barnet ringar in årtalen och jämför dem: det minsta talet hände först.', 'facit');
put('3:planets', 'G3-394',
  '”Åtta planeter går runt solen. Skriv planeternas namn i ordning och börja med den som är närmast solen. Varje namn i rutan används en gång.”',
  'Säg planeterna i ordning tillsammans, två gånger: Merkurius, Venus, jorden, Mars, Jupiter, Saturnus, Uranus, Neptunus. Skriv dem inte på tavlan. Visa var rad 1 är på bladet.',
  'Säg de första tre med barnet. Stryk varje namn i rutan när det är använt.');
put('3:planets', 'G3-395',
  '”Några planeter är enorma och består mest av gas. Andra är små och har fast mark. Två namn i rutan är inte planeter alls. Sortera namnen.”',
  'Läs rubrikerna på bladet högt. Fråga: ”Är solen en planet? Är månen det?” Låt klassen fundera. Gör ett namn ihop, till exempel Mars.',
  'De fyra planeterna närmast solen är små stenplaneter. De fyra längst bort är jätteplaneter. Barnet säger planeterna i ordning och delar på mitten.');
put('3:controlled-by-a-program', 'G3-222',
  '”I många saker finns ett program som talar om vad saken ska göra. Läs uppgifterna. Styrs saken av ett program? I vilken ordning kommer stegen?”',
  'Fråga: ”Hur vet tvättmaskinen när den ska börja centrifugera?” Ett program är steg som en människa har skrivit. Gör den första saken på bladet ihop.',
  'Fråga: ”Har saken knappar eller en skärm, och gör den något själv efter att man har tryckt? Eller gör människan allt arbete?”', 'facit');
put('3:computer-in-out-store', 'G3-221',
  '”En dators delar har olika uppgifter. Några matar in, några matar ut och några lagrar. Läs uppgifterna på bladet och svara.”',
  'Skriv på tavlan: matar in, matar ut, lagrar. Fråga: ”Vad gör tangentbordet? Vad gör skärmen? Var sparas bilden?” Gör den första delen på bladet ihop.',
  'Fråga: ”Går det något in i datorn här, kommer det något ut till oss, eller sparas det?”', 'facit');
put('3:program-a-traffic-light', 'G3-223',
  '”Ett trafikljus följer ett program, steg för steg, om och om igen. Läs uppgifterna på bladet och hitta rätt ordning.”',
  'Fråga: ”Vilken färg kommer efter grönt?” Skriv ordningen på tavlan när klassen är överens: rött, rött och gult, grönt, gult. Läs den första uppgiften högt. Ett fel i ett program kallas en bugg.',
  'Barnet pekar på färgerna på tavlan i tur och ordning och letar upp varje steg på bladet. Efter gult börjar allt om med rött.', 'facit');
put('3:electricity-safety', 'G3-724',
  '”El hjälper oss varje dag, men den kan vara farlig. Reglerna gäller också på nätet. Läs varje rad på bladet och tänk: är det säkert?”',
  'Repetera reglerna: ”El och vatten hör aldrig ihop. En trasig sladd använder vi inte; vi säger till en vuxen. Vid fara ringer vi 112.” Läs den första uppgiften och gör den ihop. Barnen rör inga uttag eller sladdar i dag.',
  'Läs raden för barnet. Fråga: ”Kan någon skada sig om man gör så? Vad är säkrare?”', 'facit');
put('3:water-cycle', 'G3-385',
  '”Vattnet på jorden går runt, runt. Läs orden i rutan och skriv dem på raden med rätt siffra.”',
  'Fråga: ”Vart tar vattenpölen vägen? Vad händer när molnen blir tunga?” Läs orden: avdunstning, kondensation, nederbörd, vattnet samlas. Låt klassen förklara nederbörd med egna ord.',
  'Barnet följer pilarna på bilden. Uppåt från vattnet: avdunstning. Moln bildas: kondensation. Regn eller snö: nederbörd.');
put('3:life-in-a-lake', 'G3-224',
  '”I en sjö lever djur och växter på olika ställen: vid stranden, på ytan, i vattnet och på botten. Läs uppgifterna och svara.”',
  'Rita en sjö på tavlan med strand, yta och botten. Fråga: ”Vem kan gå på vattnet? Var gömmer sig gäddan?” Läs namnen på bladet högt och gör det första ihop.',
  'Fråga: ”Kan det simma? Behöver det sol och luft ovanför ytan?” I en näringskedja börjar man med växtplankton och frågar vem som äter det.', 'facit');
put('3:life-cycles-compare', 'G3-393',
  '”Fjärilen och grodan förändras mycket när de växer upp. Läs varje mening. Stämmer den för fjärilen, för grodan eller för båda? Kryssa.”',
  'Låt klassen berätta stadierna: ägg, larv, puppa, fjäril och ägg, grodyngel, groda. Läs den första meningen på bladet och pröva den för båda djuren tillsammans.',
  'Läs meningen två gånger: en gång om fjärilen och en gång om grodan. Stämmer den båda gångerna är det båda.');
put('3:life-by-the-sea', 'G3-225',
  '”Vid västkusten är havet salt och fullt av liv. Läs uppgifterna. Är det ett djur eller en alg? Vem äter vem?”',
  'Fråga: ”Vad har ni sett på en strand?” Tång är en alg: den ser ut som en växt och lever av solljus. Läs namnen på bladet högt och gör det första ihop.',
  'Fråga: ”Äter den något, eller lever den av solljus?” Även det som sitter fast kan vara ett djur, till exempel en mussla.', 'facit');
put('3:flower-parts', 'G3-392',
  '”En blomma har flera delar som hjälper den att få frön. Skriv vad delarna heter. Ett ord i rutan är inte en del av blomman: stryk det.”',
  'Rita en stor blomma på tavlan. Repetera: kronbladen lockar till sig insekter, ståndarna har pollen, i pistillen bildas frön och foderbladen skyddar knoppen. Gör siffra 1 på bladet ihop.',
  'Barnet börjar med kronbladen, som är störst och har färg. Pistillen sitter i mitten och ståndarna runt om.');

// ---- teckna, klura och leta: gemensamt för NO och SO ----
put('K:how-to-draw', 'K-396',
  '”I dag ritar vi steg för steg. Titta på steg 1 och rita bara det. Gå sedan vidare till nästa steg och lägg till de nya linjerna.”',
  'Visa på tavlan hur man gör: rita bara det som finns i steg 1, låt klassen göra likadant, och lägg sedan till det nya från steg 2. Rita svagt med blyerts, så går det att sudda.',
  'Täck över de senare stegen med ett papper, så att barnet bara ser ett steg i taget. Fråga: ”Vad är nytt här?”');
put('K:how-to-draw', 'K-401',
  '”Bilden är byggd av enkla former. Följ de prickade formerna med pennan. Rita sedan dit de nya linjerna i varje steg.”',
  'Fråga: ”Vilka former ser ni? Cirklar, ovaler, trianglar?” Visa på tavlan hur två enkla former kan bli ett djur eller en sak. Alla följer de prickade linjerna först.',
  'Barnet följer formerna med fingret innan det använder pennan. Ta en form i taget.');
put('K:how-to-draw', 'K-402',
  '”Rita först över den grå bilden. Försök sedan rita samma bild själv i den tomma rutan bredvid.”',
  'Visa hur pennan följer den grå linjen långsamt. Säg att bilden i den tomma rutan inte behöver bli likadan; det är en övning, inget prov.',
  'Till den egna bilden: börja med den största formen. Barnet får titta på stegen en i taget.');
put('K:how-to-draw', 'K-403',
  '”Den ena bilden är hel. På den andra saknas något. Titta noga och rita dit det som fattas. Rita sedan en egen bild nedanför.”',
  'Titta på den hela bilden tillsammans och säg vad ni ser. Låt någon peka ut en sak som saknas på den andra bilden. Fortsätt sedan var för sig.',
  'Barnet pekar på samma ställe på båda bilderna, uppifrån och ner, och jämför: ”Finns den här linjen på båda?”');
put('K:how-to-draw', 'K-404',
  '”Följ stegen och rita bilden i rutan. Skriv sedan ordet på raden under.”',
  'Säg vad bilden föreställer och ljuda ordet tillsammans. Rita steg 1 på tavlan och låt klassen göra likadant. Fortsätt ett steg i taget.',
  'Täck över de senare stegen. Till ordet: barnet säger ordet långsamt och tittar på bokstäverna som finns på bladet.');
put('1:how-to-draw', 'G1-417',
  '”Följ stegen och öva på bilden. Rita sedan in den i den stora bilden, där det finns en tom plats.”',
  'Titta på den stora bilden tillsammans: ”Vad finns redan där? Var finns det plats?” Rita steg 1 på tavlan. Bilden ska bli lagom stor jämfört med det som redan finns.',
  'Barnet övar bilden en gång på baksidan. I den stora bilden börjar det med den största formen.');
put('1:how-to-draw', 'G1-418',
  '”Stegen har kommit i fel ordning. Vad ritar man först? Skriv siffror i rutorna och rita sedan bilden.”',
  'Fråga: ”Vilket steg har minst linjer?” Det är det första. Hitta steg 1 tillsammans och låt barnen fortsätta själva: varje nytt steg har något mer än det förra.',
  'Barnet jämför två steg i taget: ”Vilket har fler linjer?” Skriv siffrorna svagt först.');
put('1:how-to-draw', 'G1-419',
  '”Rita det du ser i varje steg i rutan under steget. Rita sedan hela bilden större i den stora rutan.”',
  'Gör steg 1 tillsammans på tavlan och visa att nästa ruta börjar om med samma linjer plus de nya. Den stora bilden kommer sist.',
  'Täck över stegen som kommer. Blir det för mycket att rita om allt, får barnet gå direkt till den stora rutan och följa stegen där.');
put('2:drawing', 'G2-390',
  '”Rita bilden med hjälp av stegen. Skriv sedan om det du har ritat på raderna. Var noga med stor bokstav och punkt.”',
  'Rita steg 1 på tavlan. Fråga sedan: ”Vad kan man berätta om en sådan här? Hur ser den ut? Vad gör den?” Skriv några ord som hjälp på tavlan.',
  'Barnet säger meningen högt innan det skriver. En mening räcker för den som tycker att det är svårt.');
put('2:drawing', 'G2-391',
  '”Titta noga på bilden i en minut. Vik sedan bort den så att du inte ser den, och rita det du minns.”',
  'Titta tillsammans och säg vad ni ser: former, streck, prickar, vad som är störst. Visa hur man viker pappret bakåt längs den streckade linjen. Vänta tills alla har vikt.',
  'Barnet får vika fram bilden och titta en gång till, vika bort den och rita vidare. Fråga: ”Vilken form var störst?”');
put('K:colour-by-number', 'K-393',
  '”Varje siffra har en färg. Titta i rutan med färgerna och måla delarna, en siffra i taget. Då kommer bilden fram.”',
  'Titta på färgrutan tillsammans och lägg fram färgerna. Alla börjar med siffra 1 och målar alla ettor innan ni går vidare. Saknar någon en färg får den välja en annan till den siffran. Bilden behöver inte bli färdig i dag.',
  'Barnet målar en siffra i taget och stryker den i färgrutan när alla delar är klara.');
put('K:colour-by-number', 'K-394',
  '”Varje siffra har en färg. Titta i rutan med färgerna och måla delarna, en siffra i taget. Vad blir det?”',
  'Titta på färgrutan tillsammans. Alla börjar med samma siffra och letar upp varje del med den siffran. Bilden behöver inte bli färdig i dag.',
  'Barnet letar efter en siffra i taget med fingret innan det målar. De stora delarna först.');
put('K:colour-by-number', 'K-266',
  '”Varje siffra har en färg. Titta i rutan med färgerna och måla varje del i rätt färg.”',
  'Titta på färgrutan tillsammans och lägg fram färgerna. Börja med siffra 1 och måla alla ettor innan ni går vidare till nästa siffra.',
  'Barnet målar en siffra i taget och säger siffran högt varje gång den kommer.');
put('K:shape-naming', 'K-265',
  '”Varje form har en färg. Titta i rutan högst upp. Måla alla cirklar i en färg, alla trianglar i en annan, precis som det står där.”',
  'Säg vad formerna i rutan heter och lägg fram färgerna. Börja med en form och måla alla av den sorten innan ni fortsätter.',
  'Barnet letar efter en form i taget och räknar hörnen: triangeln har tre, kvadraten fyra och cirkeln inga.');
put('K:shape-naming', 'K-241',
  '”I rutan står vilken färg varje sak ska ha. Leta upp dem en i taget och måla.”',
  'Läs rutan med färgerna tillsammans och lägg fram pennorna. Gör den första sorten ihop.',
  'Barnet tar en rad i rutan i taget och bockar av den när alla är målade.');
put('K:scene-search', 'K-371',
  '”Runt omkring oss finns många former. Titta på varje sak. Vilken form har den? Färglägg den formen bredvid.”',
  'Peka på klockan, dörren och ett fönster: ”Vilken form är det?” Läs formernas namn på bladet och gör den första saken ihop.',
  'Barnet följer sakens kant i luften med fingret: ”Går det runt, eller finns det hörn?”');
put('K:conservation', 'K-445',
  '”Titta på de två grupperna. Är det lika många, även om de ser olika ut? Räkna och markera ditt svar.”',
  'Lägg fem pennor tätt på bordet och fem pennor glest. Fråga: ”Var finns det flest?” Räkna båda. Det blir inte fler för att de ligger glest. Gör den första uppgiften ihop.',
  'Barnet räknar grupperna var för sig och sätter ett streck på varje sak det har räknat.');
put('K:order-by-size', 'K-033',
  '”I varje rad finns en liten, en mellanstor och en stor. Skriv 1 vid den minsta, 2 vid den mellersta och 3 vid den största.”',
  'Lägg fram tre böcker i olika storlek. Fråga: ”Vilken är minst? Vilken är störst?” Gör den första raden ihop.',
  'Barnet hittar först den minsta och sedan den största. Den som är kvar är mellanstor.');
put('K:order-by-size', 'K-034',
  '”Vilken är minst? Skriv 1 där. Fortsätt med den näst minsta, tills den största har fått 5.”',
  'Rita fem cirklar i olika storlek på tavlan, i blandad ordning. Numrera dem tillsammans. Gör sedan den första raden på bladet.',
  'Barnet sätter 1 på den minsta och 5 på den största först. Sedan är det bara tre kvar att jämföra.');
put('K:order-by-size', 'K-036',
  '”Vilken är lägst? Skriv 1 där. Fortsätt uppåt tills den högsta har fått 4.”',
  'Rita fyra torn i olika höjd på tavlan. ”Vilket är lägst? Vilket är högst?” Numrera dem tillsammans. Alla ska mätas från marken.',
  'Barnet lägger en penna längs marken i raden och jämför hur högt varje bild når. Lägst och högst först.');
put('K:compare-size-extremes', 'K-032',
  '”Jag läser vad ni ska leta efter. Titta på bilderna i varje rad och ringa in rätt bild.”',
  'Läs uppgiften högt och se efter vilket ord som står med stora bokstäver: STÖRSTA eller MINSTA. Visa med händerna vad det betyder. Gör den första raden ihop.',
  'Barnet jämför två bilder i taget och håller kvar fingret på den som passar bäst.');
put('K:compare-size-extremes', 'K-035',
  '”Jag läser vad ni ska leta efter. Titta på bilderna i varje rad och ringa in rätt bild.”',
  'Läs uppgiften högt och se efter vilket ord som står med stora bokstäver: HÖGSTA eller LÄGSTA. Visa högt och lågt med handen. Gör den första raden ihop.',
  'Barnet lägger en penna vågrätt ovanför bilderna: vilken når längst upp?');
put('K:same-different-visual', 'K-078',
  '”Varje figur på bladet har en tvilling som är precis likadan. Hitta tvillingen och dra ett streck mellan dem.”',
  'Rita en cirkel, en triangel och en fyrkant på tavlan, och samma tre figurer en gång till i en annan ordning. Låt ett barn i taget säga vilka två som hör ihop, och dra strecken. Hitta sedan det första paret på bladet tillsammans.',
  'Lägg fingret på en figur. Fråga: ”Vilken form har den? Vilken färg? Var finns en till som är precis likadan?” Dra strecket innan ni letar efter nästa par.');
put('2:find-differences', 'G2-388',
  '”Bilderna i varje par är nästan likadana. Leta upp det som är annorlunda och ringa in det. Kryssa i en ruta för varje fel du hittar.”',
  'Visa hur man delar bilden i fyra rutor i tanken och letar i en i taget. Hitta det första felet tillsammans i det övre bildparet.',
  'Barnet täcker halva bilden med ett papper och jämför en liten bit i taget. Räkna rutorna som är kvar.');
put('2:find-differences', 'G2-389',
  '”Tre saker skiljer bilderna åt. Ringa in dem. Skriv sedan en mening om varje sak. Orden på bladet hjälper dig.”',
  'Läs orden i de två remsorna högt och visa hur de blir en mening: en sak från den ena, en förändring från den andra, till exempel ”Bollen saknas.” Hitta det första felet tillsammans.',
  'Barnet säger meningen högt innan det skriver. Fråga: ”Vad har hänt med den på bild 2?”');
put('1:picture-analogies', 'G1-157',
  '”Titta på det första paret. Hur hör de ihop? Titta på det andra paret och ringa in bilden som gör det klart på samma sätt.”',
  'Säg ett exempel: ”Fågel hör ihop med bo. Hund hör ihop med …?” Låt klassen förklara varför. Gör den första gåtan på bladet tillsammans.',
  'Barnet säger en hel mening om det första paret och säger sedan samma mening om det andra. Vilken bild passar i meningen?');
put('3:latin-square-sudoku', 'G3-348',
  '”Sex olika bilder ska finnas i varje rad, varje kolumn och varje ruta. Ingen får komma två gånger. Rita eller skriv det som saknas.”',
  'Visa på bladet vad som är en rad, en kolumn och en ruta. Leta upp den rad som har minst antal tomma platser och lös en plats tillsammans. Det går bra att skriva bildens första bokstav i stället för att rita.',
  'Barnet väljer en rad med bara en eller två tomma platser och räknar upp de sex bilderna: vilken saknas?');

// The scripts file wants one script per point (say, first, stuck). A point whose script stands in another file keeps it;
// for every other point the FIRST type above gives it. A new type of such a point always gets its own put().
const ELSEWHERE = new Set(['K:shape-naming', 'K:scene-search', 'K:compare-size-extremes', 'K:same-different-visual']);

// ---- förskoleklass, the pages of 2026-12-22 (sv-world-k), and the logic pages of årskurs 3 ----
put('K:autumn-finds-sort', 'K-745',
  '”Ni har varit på höstpromenad. Kommer ni ihåg vad ni hittade? Pricka av det på bladet. Kryssa sedan: är det ett löv, eller är det ett frö eller en kotte?”',
  'Fråga: ”Vad låg på marken under träden?” Låt fyra barn svara. Rita ett löv, ett frö och en kotte på tavlan och säg vad de heter. Säg vad bilderna på bladet föreställer och gör den första raden tillsammans. Den som inte var med på promenaden prickar av något den har sett någon annan gång.',
  'Barnet säger vad bilden föreställer. Fråga: ”Är det platt och tunt som ett blad, litet som ett frö, eller har det fjäll som en kotte?”');
put('K:our-tree-through-the-year', 'K-962',
  '”Ett träd ser olika ut på hösten, vintern, våren och sommaren. Lyssna på årstiden. Ringa in trädet som passar. Till sist ritar du ett träd som vi ser i dag.”',
  'Titta ut tillsammans på ett träd. Fråga: ”Har det löv? Vilken färg har de?” Säg de fyra årstiderna. Läs den första raden högt och gör den ihop. Det sista ritar barnen genom fönstret; ni behöver inte gå ut.',
  'Säg årstiden igen. Fråga: ”Är det varmt eller kallt då? Har trädet löv då?”', 'läsa');
put('K:animal-food', 'K-691',
  '”Djur äter olika saker. Några äter växter, några äter andra djur och några äter både och. Lyssna på frågan och ringa in det som djuret äter.”',
  'Fråga: ”Vad äter en ko? Vad äter en uggla?” Låt barnen gissa. Säg vad alla bilderna i den första raden heter, läs frågan högt och gör raden ihop. Läs sedan en rad i taget och vänta tills alla har ringat in.',
  'Säg vad bilderna i raden heter en gång till. Fråga: ”Skulle djuret kunna äta det här? Och det här?” Ta bort en bild i taget.', 'läsa');
put('K:animals-prepare-for-winter', 'K-963',
  '”På vintern är det kallt och svårt att hitta mat. Några djur sover, några flyger bort och några är ute. Lyssna på djurets namn och färglägg ringen under rätt bild.”',
  'Titta på bilderna överst på bladet och gör en rörelse till varje: sova, flaxa och stampa. Läs den första frågan högt och bestäm svaret tillsammans. Läs sedan en rad i taget.',
  'Fråga: ”Kan det här djuret flyga långt? Har det tjock päls, så att det klarar sig ute?” Berätta svaret på lärarbladet om barnet inte vet; det är inget prov.', 'läsa');
put('K:harvest-festival', 'K-964',
  '”Maten vi äter har växt någonstans. Var växte den här: nere i jorden, på ett träd eller som säd på åkern? Lyssna och färglägg ringen under rätt bild.”',
  'Rita en morot i jorden, ett äpple i ett träd och ett ax på tavlan. Fråga: ”Vad äter vi som växer nere i jorden?” Titta på bilderna överst på bladet, läs den första frågan högt och gör raden ihop.',
  'Säg vad maten heter. Är det bröd, bulle eller pasta: berätta att det är gjort av mjöl, och att mjöl är malda sädeskorn från åkern.', 'läsa');
put('K:shared-meal', 'K-969',
  '”I matsalen gör vi saker i en ordning. Lyssna och skriv 1 till 4 under bilderna. Titta sedan på platserna: vilken är rätt dukad? Ringa in den.”',
  'Fråga: ”Vad gör vi allra först i matsalen?” Säg vad bilderna visar. Läs meningarna högt i ordning medan barnen pekar, och skriv 1 tillsammans. Visa sedan med en penna och en linjal: gaffeln till vänster, kniven till höger och glaset ovanför kniven.',
  'Fråga: ”Vad behöver man ha i handen innan man kan ta maten?” Till den dukade platsen: barnet lägger händerna på bordet som gaffel och kniv och jämför med bilden.', 'läsa');
put('K:food-allergies-keep-friends-safe', 'K-802',
  '”En del barn blir sjuka av viss mat. Det kallas allergi, och det är ingens fel. Lyssna på vad barnet inte tål och ringa in de två sakerna som det inte får äta.”',
  'Förklara det röda strecket på bladet: den maten tål barnet inte. Säg vad bilderna i den första raden heter. Läs raden högt och fråga: ”I vilka två finns det som barnet inte tål?” Gör den ihop. Fråga aldrig vem i klassen som har en allergi. Berättar ett barn själv är det bra.',
  'Säg vad maten är gjord av; det står på lärarbladet. Fråga sedan: ”Finns det i den här?”', 'läsa');
put('K:germs-spread-vaccines-help', 'K-901',
  '”När man är förkyld kan kompisarna bli förkylda också. Titta på bilden och lyssna. Skyddar det kompisarna? Ringa in tummen upp eller tummen ner.”',
  'Visa hur man nyser i armvecket och låt alla göra likadant. Fråga: ”Varför är det bra?” Läs den första raden högt och bestäm tillsammans. Säg att det aldrig är någons fel att den är sjuk.',
  'Fråga: ”Vart tar snoret vägen på bilden? Hamnar det hos kompisen?” Kommer det till kompisen är svaret tummen ner.', 'läsa');
put('K:light-helps-us-see', 'K-898',
  '”Vi behöver ljus för att se. Titta på de tre bilderna. Skriv 1 där det är ljusast och 3 där det är mörkast. Ringa sedan in de fyra sakerna som lyser själva.”',
  'Säg först: ”Nu släcker jag en liten stund, bara tills vi har räknat till tio.” Låt den som vill sitta bredvid dig. Räkna, tänd igen och fråga: ”När såg ni bäst?” Gör siffrorna tillsammans. Säg vad de små bilderna heter och bestäm om den första lyser själv. I rutan ritar barnen något som lyser; det behöver inte vara något hemifrån.',
  'Fråga om en bild i taget: ”Om rummet är helt mörkt, skulle den här lysa då?” En jacka eller en sten lyser inte själv.', 'läsa');
put('K:flashlight-shadows', 'K-967',
  '”En skugga har samma form som saken. Titta på bilden och på de tre skuggorna. Vilken skugga hör till? Ringa in den.”',
  'Håll upp handen framför lampan eller fönstret, så att det blir en skugga på bordet. Fråga: ”Hur ser man att det är en hand?” Säg vad den första bilden heter, titta på de tre skuggorna och välj tillsammans.',
  'Barnet följer kanten på skuggan med fingret. Fråga: ”Har den en lång svans? Har den spetsiga öron?” Jämför med bilden, en del i taget.', 'läsa');
put('K:sky-objects', 'K-097',
  '”Ovanför oss finns solen, månen och stjärnorna. Och vi bor på jorden. Lyssna på gåtorna och skriv 1 till 4 under rätt bild.”',
  'Fråga: ”Vad kan man se på himlen på dagen? Och på natten?” Säg vad de fyra bilderna heter. Läs den första gåtan högt två gånger och skriv 1 tillsammans. Säg att man aldrig tittar rakt mot solen.',
  'Läs gåtan en gång till, långsamt. Fråga: ”Är det något som lyser på dagen, eller på natten? Är det här vi bor?”', 'läsa');
put('K:scientist-tools', 'K-896',
  '”Forskare använder verktyg för att ta reda på saker. Lyssna på frågan. Vilket verktyg hjälper: luppen, vågen, linjalen eller måttet? Färglägg ringen under det.”',
  'Säg vad de fyra verktygen heter och gör en rörelse till varje: titta nära genom luppen, väg i händerna, mät med fingrarna och häll i måttet. Läs den första frågan högt och bestäm tillsammans.',
  'Säg frågan med andra ord: ”Vill vi veta hur tung den är, hur lång den är, hur mycket som får plats, eller vill vi se något litet?”', 'läsa');
put('K:push-pull', 'K-694',
  '”När man puttar går saken bort ifrån en. När man drar kommer saken efter en. Titta på bilden. Puttar de eller drar de? Ringa in rätt pil.”',
  'Putta en stol framför dig och dra den sedan efter dig. Klassen säger ”putta” eller ”dra”. Visa den röda pricken på bladet: den visar vem som puttar eller drar. Visa också vilken pil som betyder putta och vilken som betyder dra. Läs den första raden högt och gör den ihop.',
  'Barnet låtsas göra som på bilden. Fråga: ”Går saken före dig eller efter dig?”', 'läsa');
put('K:electricity-detectives', 'K-975',
  '”En del saker behöver el för att fungera. El kan komma ur väggen eller från ett batteri. Titta på saken. Färglägg ringen under rätt bild.”',
  'Titta runt i klassrummet från era platser och hitta tre saker med sladd. Säg tillsammans: ”Vi petar aldrig i ett uttag, och vi rör inte en trasig sladd.” Titta på bilderna överst på bladet, läs den första frågan högt och bestäm ihop.',
  'Fråga: ”Har den en sladd? Kan den röra sig eller låta av sig själv?” Har barnet sett en annan sort, låt det berätta och godta svaret.', 'läsa');
put('K:repair-not-throw-away', 'K-976',
  '”När något går sönder kan man ofta laga det. Titta på saken. Vad behövs för att laga den? Ringa in en av de tre bilderna.”',
  'Säg vad verktygen på bladet heter och visa i luften hur man använder dem: sy, tejpa, pumpa och skruva. Läs den första raden högt och bestäm tillsammans.',
  'Fråga: ”Vad är det som är fel på saken?” Låt barnet sedan låtsas laga den med ett verktyg i taget. Vilket hjälper?', 'läsa');
put('K:garden-minibeasts', 'K-973',
  '”Småkryp har olika många ben. Räkna benen på krypet: inga, 6 eller 8? Färglägg ringen under rätt tal.”',
  'Rita ett kryp med sex ben på tavlan och räkna benen högt tillsammans, tre på varje sida. Fråga: ”Vilket kryp har inga ben?” Läs den första raden högt och gör den ihop. I rutan ritar barnen ett kryp som de har sett eller ett från bladet.',
  'Barnet räknar benen på ena sidan först och sedan på den andra, med fingret på varje ben. Snigeln och daggmasken har inga ben.', 'läsa');
put('K:lost-in-the-forest', 'K-102',
  '”Noor tappar bort sin grupp i skogen. Lyssna på berättelsen och skriv 1 till 4 under bilderna. Ringa sedan in tre saker som är bra att ha med i skogen.”',
  'Säg: ”Den som går vilse stannar vid ett träd, så att de andra hittar en.” Säg det tillsammans en gång till. Läs berättelsen högt medan barnen tittar på bilderna. Läs den igen, en mening i taget, och skriv 1 ihop.',
  'Läs meningen en gång till. Fråga: ”Vad gör Noor nu? Vilken bild visar det?” Säg att ingen blir arg på den som har gått vilse.', 'läsa');
put('K:safe-places-to-play', 'K-804',
  '”Är det tryggt att leka så här? Titta på bilden, lyssna och ringa in tummen upp eller tummen ner.”',
  'Fråga: ”Var får vi vara på rasten? Vem säger vi till innan vi går iväg?” Säg tydligt: ”Vi går aldrig ut på isen eller ner till vattnet utan en vuxen.” Läs den första raden högt och bestäm tillsammans.',
  'Fråga: ”Finns det en vuxen i närheten? Finns det bilar, is eller vatten?” Låt barnet svara på en fråga i taget.', 'läsa');
put('K:caring-for-animals', 'K-971',
  '”Djur vill ofta vara i fred. Lyssna på de tre svaren. Vilket är snällt mot djuret? Ringa in siffran.”',
  'Fråga: ”Hur märker man att ett djur är oroligt?” Läs den första raden högt med alla tre svaren. Läs den en gång till och låt barnen sätta fingret på siffran innan de ringar in.',
  'Läs ett svar i taget och fråga: ”Vad händer med djuret då? Blir det skrämt eller lugnt?”', 'läsa');
put('K:good-for-tomorrow', 'K-778',
  '”Vi kan vara rädda om naturen med små saker. Titta på bilden och lyssna. Är det bra för naturen? Ringa in tummen upp eller tummen ner.”',
  'Fråga: ”Vad händer med skräp som ligger kvar i skogen?” Läs den första raden högt och bestäm tillsammans. Säg att vuxna bestämmer det mesta, och jämför inte vad familjer gör.',
  'Fråga: ”Blir det mer skräp eller mindre av det här? Går det åt vatten i onödan?”', 'läsa');
put('K:invent-a-game', 'K-100',
  '”I dag hittar du på en egen lek. Välj en bild i varje rad: var, med vad och hur. Rita sedan leken, och hitta på en regel.”',
  'Säg vad bilderna i varje rad visar. Hitta på en lek tillsammans på tavlan, en bild från varje rad. Här arbetar var och en med sitt blad. Regeln får barnet rita eller säga till dig; på rasten kan leken provas.',
  'Fråga: ”Var skulle du helst leka?” Ringa in den bilden först. Fråga sedan: ”Vad gör man i leken så att alla får vara med?”', 'läsa');
put('3:two-attribute-sort~logic-cabinet', 'G3-351',
  '”I varje rad är det samma sak. I varje kolumn är det samma storlek. En ruta är tom. Vilken av bilderna längst ner passar där? Ringa in den.”',
  'Lägg fingret på den tomma rutan tillsammans. Fråga: ”Vilken sak finns i den raden? Vilken storlek har bilderna i den kolumnen?” Säg de två svaren högt efter varandra och låt eleverna leta själva efter bilden.',
  'Eleven stryker först de bilder som visar fel sak. Av dem som är kvar har bara en rätt storlek.');
put('3:two-attribute-sort', 'G3-353',
  '”Titta på varje bild med nummer. Hör den till den vänstra cirkeln, till den högra, till båda eller till ingen? Skriv numret på rätt plats.”',
  'Läs vad som står över cirklarna. Ta bild 1 tillsammans och ställ två frågor: ”Är det en sådan som står över den vänstra cirkeln? Är bilden stor?” Två ja: numret skrivs i mitten. Två nej: numret skrivs utanför cirklarna men i rutan.',
  'Ställ samma två frågor för varje bild och låt eleven svara ja eller nej. Svaren visar platsen. Stryk numret när det är skrivet.');
put('2:logic-grid', 'G2-319',
  '”Tre barn har var sitt djur eller var sin sak. Läs ledtrådarna. Sätt kryss där det inte kan stämma och bock där det måste stämma. Ringa sedan in vad varje barn har.”',
  'Läs den första ledtråden högt och sätt krysset tillsammans. Visa att det bara kan bli en bock i varje rad och en i varje kolumn. När två rutor i en rad är kryssade är den tredje svaret.',
  'Eleven läser en ledtråd i taget och sätter krysset direkt. Leta sedan efter en rad där bara en ruta är tom.');
put('3:logic-grids', 'G3-378',
  '”Fyra barn har var sin bild. Läs de sex ledtrådarna. Sätt kryss där det inte kan stämma och bock där det måste stämma, tills varje barn har en bild.”',
  'Läs den första ledtråden högt och sätt krysset tillsammans. Säg att det bara blir en bock i varje rad och en i varje kolumn. När en bock sitter kan resten av raden och kolumnen kryssas.',
  'Eleven prickar av ledtråden när den är använd. Leta efter en rad eller en kolumn med tre kryss: där är svaret i den tomma rutan.');

for (const [id, t] of Object.entries(points)) {
  if (ELSEWHERE.has(id)) continue;
  const first = Object.keys(t.byType)[0];
  Object.assign(t, t.byType[first]);
  delete t.byType[first];
  if (!Object.keys(t.byType).length) delete t.byType;
}

module.exports = { loc: 'sv', points };
