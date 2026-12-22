'use strict';
/**
 * Vikarielektioner (guest teacher scripts), language sv: the SO week lessons of förskoleklass and årskurs 1-3
 * (2026-12-21, lists/build-sv-weeks.js, pools `social`), with the puzzles that NO and SO lessons share. One script per
 * worksheet type ('<type>@w'), true of EVERY page of the type: a script never gives the answers or the pictures of one
 * page. Written from the printed pages, du-form to the vikarie, ”…” for what to say to the class. A vikarie does not know
 * the class: nobody has to tell about home, feelings, faith, money or flight, and the script says so where it matters.
 * Merged into frontend/content/sub-plans/scripts/sv.json by scripts/sub-plans/apply-texts.js. NO: sv-no-weeks.js.
 */
const points = {};
const put = (point, type, say, first, stuck, facit) => {
  const f = facit === 'facit' ? ' Det andra bladet är till dig: där finns facit och korta fakta. Dela bara ut det första.'
    // förskoleklass (sv-world-k): the teacher's page holds the questions to read aloud and the answers
    : facit === 'läsa' ? ' Det andra bladet är till dig: där står det du läser högt, och facit. Dela bara ut det första.' : '';
  (points[point] = points[point] || { byType: {} }).byType[type + '@w'] = { say, first: first + f, stuck };
};

// ---- klura och leta: gemensamt för NO och SO ----
put('K:mazes', 'K-242',
  '”Här är en labyrint. Börja högst upp och hitta vägen till målet längst ner. Följ gångarna, inte över väggarna.”',
  'Låt alla sätta fingret högst upp och följa vägen en bit innan de tar pennan. Fråga: ”Vad gör du om det tar stopp?” Man går tillbaka till förra korsningen och prövar en annan väg.',
  'Barnet börjar vid målet i stället och följer vägen bakåt med fingret.');
put('K:mazes', 'K-270',
  '”Här är en labyrint med breda gångar. Börja högst upp och rita vägen till målet längst ner.”',
  'Låt alla följa vägen med fingret först. Rita sedan långsamt, mitt i gången, utan att röra väggarna.',
  'Barnet ritar en liten bit i taget och stannar vid varje korsning: ”Vilken väg är öppen?”');
put('K:mazes', 'K-271',
  '”Det här är en svår labyrint. Börja högst upp och leta efter vägen till målet längst ner. Ha tålamod: det är meningen att man går fel ibland.”',
  'Följ vägen med fingret en bit tillsammans. Visa hur man sätter en liten prick vid en återvändsgränd, så att man inte går dit igen.',
  'Barnet börjar vid målet och följer vägen bakåt. Det går också bra att lösa labyrinten två och två.');
put('K:mazes', 'K-272',
  '”Det här är en jättelabyrint. Börja högst upp och hitta vägen till målet längst ner. Det är okej att inte hinna klart.”',
  'Säg att alla ska följa en bit med fingret innan de ritar. Rita svagt, så går det att sudda när vägen tar slut.',
  'Barnet letar från målet och bakåt, eller sätter en prick där det redan har varit. Den som inte hinner skriver sitt namn på bladet och lämnar in det som det är.');
put('K:spot-the-difference', 'K-395',
  '”Bild 1 och bild 2 är nästan likadana. Fem saker är annorlunda. Ringa in dem och kryssa i en ruta för varje fel du hittar.”',
  'Titta på bilderna tillsammans och säg vad ni ser. Hitta det första felet ihop. Tips: börja i ett hörn och jämför en liten bit i taget. Titta också på färgerna.',
  'Lägg ett papper över halva bilden så att barnet bara jämför en del. Räkna hur många rutor som är kvar.');
put('K:spot-the-difference', 'K-397',
  '”Titta på de två bilderna. Tre saker är annorlunda i den nedre. Ringa in dem och kryssa i rutorna.”',
  'Säg vad ni ser på den övre bilden tillsammans. Felen är stora: något kan vara borta, ha bytt färg eller ha kommit till. Hitta det första ihop.',
  'Barnet pekar på en sak i den övre bilden och letar efter samma sak i den nedre: ”Finns den? Ser den likadan ut?”');
put('K:patterns', 'K-046',
  '”Bilderna kommer i ett mönster som börjar om och om igen. Säg det högt. Vad kommer sedan? Ringa in det.”',
  'Klappa ett mönster tillsammans: klapp, stamp, klapp, stamp. ”Vad kommer nu?” Säg sedan den första raden på bladet högt i kör.',
  'Barnet pekar och säger raden från början. Rytmen brukar avslöja vad som kommer.');
put('K:patterns', 'K-048',
  '”I det här mönstret kommer varje bild två gånger i rad. Säg mönstret högt och ringa in vad som kommer sedan.”',
  'Klappa mönstret tillsammans: klapp, klapp, stamp, stamp. Säg den första raden på bladet högt och bestäm ihop vad som kommer.',
  'Barnet säger raden från början och räknar: ”Har den bilden kommit en gång eller två?”');
put('K:patterns', 'K-053',
  '”Mönstret växer för varje steg. Räkna hur många det är i varje grupp. Hur många blir det sedan? Ringa in den gruppen.”',
  'Rita en, två och tre prickar i var sin ruta på tavlan. ”Hur många ska det vara i nästa?” Gör den första raden på bladet ihop.',
  'Barnet räknar varje grupp och skriver talet under. Hur mycket växer det från en grupp till nästa?');
put('K:patterns', 'K-077',
  '”Titta på figurerna i raden. De kommer i ett mönster. Ringa in den figur som kommer sedan.”',
  'Säg den första raden högt tillsammans. Beskriv figurerna med egna ord, till exempel form, färg eller åt vilket håll de pekar.',
  'Barnet pekar på figurerna i tur och ordning och säger vad som ändras. När börjar det om?');
put('K:dot-to-dot-sequence', 'K-285',
  '”Börja vid den orangea pricken. Dra streck från prick till prick i talens ordning. Vad blir det för bild?”',
  'Räkna högt tillsammans från 1 till 20. Låt alla sätta pennan på den orangea pricken och dra de första strecken i kör.',
  'Barnet räknar högt och letar efter nästa tal innan det drar strecket. Hjälp till med ”Vad kommer efter …?”');
put('K:ordinal-position', 'K-320',
  '”Börja vid flaggan och räkna: första, andra, tredje. Titta på varje bricka. Den visar vilken plats det är och vilket märke du ska göra där.”',
  'Låt fem barn ställa sig i en rad och peka ut den första, den tredje och den femte. Gör sedan den första brickan på bladet tillsammans: räkna från flaggan och gör märket.',
  'Barnet räknar högt från flaggan varje gång: första, andra, tredje. 3:e läser vi tredje.');

// ---- förskoleklass och åk 1 ----
put('K:me-and-a-friend', 'K-750',
  '”Du är du, och ingen annan är precis likadan. I dag ritar du dig själv. Sedan ritar du något som du och en kompis har gemensamt, till exempel något ni båda tycker om.”',
  'Berätta en sak om dig själv: ”Jag tycker om att …” Fråga: ”Är det någon mer som tycker om det?” Läs uppgifterna på bladet högt. Den som inte vill visa eller berätta behöver inte det. Det andra bladet är till dig.',
  'Fråga: ”Vad tycker du om att leka? Finns det någon här som också gillar det?” Vet barnet inte vad det ska rita, får det fråga någon i rummet.');
put('K:feelings', 'K-333',
  '”Titta på ansiktena. En del känslor känns bra i kroppen. Andra känns dåligt. Dra ett streck från varje ansikte till rätt ruta.”',
  'Gör ett glatt ansikte och ett ledset och låt klassen säga vad de ser. Säg att alla känslor är tillåtna, också de som känns dåligt. Gör det första ansiktet ihop. Ingen behöver berätta om sig själv.',
  'Barnet härmar ansiktet. Fråga: ”Hur är munnen? Hur är ögonen? Är det skönt att känna så?”');
put('K:feelings', 'K-331',
  '”Titta på bilden. Hur skulle du känna dig då? Ringa in ansiktet som passar.”',
  'Titta på den första bilden tillsammans och låt några barn säga hur de skulle känna sig. Säg att det kan vara olika för olika barn, och att det är rätt. Ingen behöver berätta om något som har hänt hemma.',
  'Fråga: ”Skulle du le eller gråta? Skulle du vilja springa dit eller gömma dig?”');
put('K:feelings', 'K-332',
  '”Jag läser en känsla i taget. Rita ett ansikte som visar den. Tänk på munnen, ögonen och ögonbrynen.”',
  'Rita en tom cirkel på tavlan. Fråga: ”Hur ser munnen ut när man är glad? Hur ser ögonbrynen ut när man är arg?” Rita det klassen säger. Läs sedan ett ord i taget på bladet och vänta tills alla har ritat innan du läser nästa.',
  'Läs ordet för barnet och be det göra miner. Barnet känner på sin egen mun och ritar den först.');
put('K:feelings', 'K-334',
  '”Jag läser ett känsloord. Titta på ansiktena i raden och ringa in det som visar den känslan.”',
  'Läs alla känsloorden på bladet högt och låt barnen visa varje känsla med ansiktet. Gör den första raden tillsammans och fråga: ”Hur ser ni det?”',
  'Läs ordet för barnet. Titta på munnen i varje ansikte först och sedan på ögonen.');
put('K:feelings', 'K-335',
  '”Hur känner du dig i dag? Ringa in ett ansikte. Rita sedan ditt eget ansikte. Det du väljer är alltid rätt.”',
  'Läs känsloorden på bladet högt. Säg att bladet är barnets eget: ingen måste visa det eller berätta varför. Samla in bladen utan att läsa upp dem.',
  'Säg: ”Det går bra att välja två, eller det som är nästan rätt.” Är ett barn mycket ledset: sätt dig nära, lyssna och säg till en kollega som känner barnet.');
put('K:feelings', 'K-319',
  '”Titta på varje ansikte. Vad känner det? Jag läser orden, och ni drar ett streck till rätt ord.”',
  'Läs känsloorden på bladet högt och låt barnen visa varje känsla med ansiktet. Gör det första ansiktet ihop. Säg att några ord kan bli över.',
  'Läs orden för barnet ett i taget. Fråga om ansiktet: ”Är munnen öppen eller stängd? Pekar mungiporna upp eller ner?”');
put('K:take-turns-share', 'K-713',
  '”Titta på bilderna. Vilka kompisar turas om, delar eller hjälper varandra? Ringa in dem. Kryssa över bilden om någon inte är snäll.”',
  'Fråga: ”Vad kan man göra om två vill ha samma gunga?” Låt klassen ge förslag. Titta på den första bilden och säg vad som händer innan ni bestämmer.',
  'Fråga: ”Hur känner sig barnen på bilden? Skulle du vilja vara med där?”');
put('K:class-rules', 'K-712',
  '”Titta på de två bilderna i varje par. På vilken bild följer barnen en klassregel? Ringa in den och kryssa över den andra.”',
  'Fråga: ”Vilka regler har ni i den här klassen?” Låt barnen lära dig dem. Skriv några på tavlan. Gör det första paret på bladet tillsammans och låt någon förklara varför regeln finns.',
  'Barnet säger vad som händer på varje bild. Fråga: ”På vilken bild kan alla arbeta i lugn och ro och känna sig trygga?”');
put('K:rights-of-every-child', 'K-751',
  '”Alla barn i hela världen har rättigheter. En rättighet är något varje barn ska ha. Annat är sådant man bara vill ha. Lyssna, titta på bilderna och kryssa.”',
  'Fråga: ”Vad behöver alla barn för att må bra?” Läs raderna på bladet högt, en i taget, och låt alla kryssa innan du läser nästa. Säg att det är roligt att vilja ha saker, men att det inte är en rättighet.',
  'Fråga: ”Kan ett barn växa upp och må bra utan det här?”', 'facit');
put('K:class-vote', 'K-726',
  '”I dag röstar vi om vilken bok klassen helst vill höra någon gång. Alla har en röst. Ringa in den bok du väljer. Den bok som får flest röster vinner.”',
  'Säg vad de tre böckerna på bladet handlar om. Ge alla tid att välja själva. Ropa sedan upp en bok i taget, räkna händerna högt och låt barnen färglägga en ruta för varje röst. Skriv på tavlan vilken bok som vann, och lämna en lapp till klassens lärare.',
  'Barnet pekar på rutorna medan du räknar. Fråga: ”Vilken rad blev längst?” Säg till den vars bok inte vann att den får vara med nästa gång ni röstar.');
put('K:fact-book-or-story-book', 'K-744',
  '”I en faktabok står det sådant som är på riktigt. I en sagobok kan allt hända. Lyssna när jag säger vad djuret gör. Dra ett streck till faktaboken eller sagoboken.”',
  'Meningarna du ska läsa står nederst på bladet. Läs en i taget och ge barnen tid att dra strecket. Gör den första tillsammans: ”Kan ett riktigt djur göra så?”',
  'Läs meningen igen. Fråga: ”Skulle du kunna se det här i skogen på riktigt?”');
put('K:family', 'K-370',
  '”Bilden är ett släktträd. Strecken visar vilka som hör ihop. Jag läser ett familjeord i taget. Hitta personen och skriv rätt siffra i rutan.”',
  'Läs familjeorden på bladet högt. Hitta barnet med namnet i trädet tillsammans: det är från det barnet vi räknar. Säg att familjer ser olika ut och att det här är en påhittad familj. Gör det första ordet ihop.',
  'Barnet sätter fingret på barnet med namnet och följer strecket uppåt till föräldrarna och ett steg till, till deras föräldrar.');
put('K:family', 'K-375',
  '”Varje person i trädet har en siffra. Leta upp samma siffra på raden. Jag säger ordet, och ni spårar det.”',
  'Läs familjeorden högt tillsammans. Hitta barnet med namnet i trädet och säg vem person 1 är i den här påhittade familjen. Spåra det första ordet ihop.',
  'Barnet säger ordet långsamt och följer bokstäverna med fingret innan det skriver.');
put('K:category-sort', 'K-042',
  '”Titta på lådorna och på bilderna. Var hör varje sak hemma? Dra ett streck från bilden till rätt låda.”',
  'Säg vad lådorna är till för och vad bilderna föreställer. Gör den första bilden ihop och låt någon förklara varför den hör dit.',
  'Fråga: ”Vad använder man den till? Vilka andra saker brukar ligga på samma ställe?”');
put('K:long-ago-today', 'K-716',
  '”Titta på sakerna från förr. Vad använder vi i dag i stället? Dra ett streck mellan de två sakerna.”',
  'Fråga: ”Hur skrev man brev innan det fanns datorer?” Säg vad sakerna på bladet är. Gör den första ihop: vad använde man den till, och vad gör vi nu?',
  'Fråga: ”Vad gjorde man med den här? Vad tar du fram när du ska göra samma sak?”');
put('K:community-helpers', 'K-213',
  '”Människor har olika yrken och behöver olika verktyg. Dra ett streck från varje person till verktyget hen använder på jobbet.”',
  'Fråga: ”Vilka yrken har ni sett någon arbeta med den här veckan?” Säg vad yrkena och verktygen på bladet heter. Alla yrken är till för alla. Gör det första ihop.',
  'Fråga: ”Vad gör den här personen hela dagen? Vad behöver hen i handen då?”');
put('K:community-helpers', 'G2-687',
  '”Många olika yrken gör att det fungerar där vi bor. Läs yrket och dra ett streck till platsen där personen arbetar, eller till det som hen använder.”',
  'Läs alla orden på bladet högt. Fråga: ”Vem hjälper oss om det brinner? Vem ser till att vi får mat?” Gör det första yrket ihop. Till sista uppgiften går det bra att tänka på någon som arbetar här i skolan.',
  'Läs yrket för barnet. Fråga: ”Var skulle du gå om du ville träffa den här personen?”', 'facit');
put('K:right-of-public-access', 'K-746',
  '”I Sverige får alla vara ute i naturen. Det kallas allemansrätten. Men vi får inte störa och inte förstöra. Lyssna på varje mening: får man göra så, eller får man inte?”',
  'Skriv ”Inte störa, inte förstöra” på tavlan och säg det i kör. Läs meningarna på bladet högt, en i taget. Låt alla kryssa innan ni pratar om svaret. Fridlysta blommor får man aldrig plocka.',
  'Fråga: ”Blir något djur stört? Blir något förstört?” Är svaret nej på båda får man oftast göra det.', 'facit');
put('K:transport-flying', 'K-210',
  '”Var färdas de olika färdmedlen: på land, på vatten eller i luften? Dra ett streck till rätt plats.”',
  'Fråga: ”Hur kan man ta sig till skolan?” Räkna upp färdmedel tillsammans. Säg vad bilderna på bladet heter och gör den första ihop.',
  'Fråga: ”Har den hjul, är den som en båt, eller har den vingar eller något annat som håller den uppe?”');
put('K:transport-flying', 'K-206',
  '”Vad kan flyga, och vad kan inte flyga? Titta på bilderna och dra ett streck till rätt grupp.”',
  'Fråga: ”Vilka djur kan flyga? Vilka saker kan flyga?” Säg vad bilderna på bladet föreställer och gör den första tillsammans.',
  'Fråga: ”Har den vingar? Skulle den kunna lyfta från marken?”');
put('K:birds-eye-view', 'K-377',
  '”En karta är ritad som om man svävade rakt ovanför, som en fågel. Titta på sakerna från sidan och hitta samma sak sedd uppifrån. Dra streck.”',
  'Ställ en mugg eller en bok på golvet och låt barnen titta rakt ner på den. ”Vad ser du? Vad ser du inte?” Gör det första paret på bladet ihop.',
  'Fråga: ”Vilken form blir det om du tittar rakt ovanifrån: rund, fyrkantig eller avlång?”');
put('K:wants-needs', 'K-212',
  '”Det finns saker vi måste ha för att leva och må bra. Det kallas behov. Annat är roligt att ha, men vi klarar oss utan. Det är önskningar. Dra streck till rätt grupp.”',
  'Fråga: ”Vad måste alla människor ha varje dag? Vad kan man önska sig men klara sig utan?” Prata bara om saker, inte om vad någon har hemma. Gör den första bilden ihop.',
  'Fråga: ”Vad händer om man inte har det här? Blir man hungrig eller sjuk, eller bara lite besviken?”');
put('K:seasons', 'K-322',
  '”Titta på bilderna. Vilken årstid hör de till? Dra ett streck till rätt ruta.”',
  'Säg årstiderna i ordning och fråga: ”Vad är typiskt för varje årstid här hos oss?” Skriv ett ord vid varje på tavlan. Gör den första bilden ihop.',
  'Fråga: ”Är det varmt eller kallt på bilden? Finns det löv, snö eller blommor?”');
put('3:festivals-religions', 'G3-710',
  '”Människor firar olika högtider. Jul är en kristen högtid, id en muslimsk och chanukka en judisk. Titta på varje rad och kryssa vilken högtid den hör till.”',
  'Fråga: ”Vad gör människor när de firar något viktigt?” Låt den som vill berätta. Fråga aldrig ett barn vilken religion det har. Läs raderna på bladet högt och gör den första ihop.',
  'Läs raden för barnet och pröva högtiderna en i taget. Ljus, mat och gäster finns i många högtider.', 'facit');
put('1:map-key', 'G1-379',
  '”Runt kartan finns en teckenförklaring. Den talar om vad varje tecken betyder. Leta upp tecknen på kartan och skriv hur många det är av varje.”',
  'Läs teckenförklaringen tillsammans. Låt alla sätta fingret på det första tecknet och räkna hur många av den sorten som finns på kartan. Skriv talet ihop.',
  'Barnet letar rad för rad och sätter ett litet streck på varje tecken det har räknat.');
put('1:map-key', 'G1-529',
  '”Följ vägen på bilden från början till slut. För varje del av vägen: åt vilket håll går den, och hur många rutor är det?”',
  'Låt klassen peka åt höger, vänster, uppåt och nedåt. Finns en kompassros på bladet är uppåt norr och nedåt söder. Följ den första delen av vägen ihop och räkna rutorna.',
  'Barnet flyttar fingret ruta för ruta och räknar högt. Rutan man står på räknas inte.');
put('1:map-key', 'G2-505',
  '”Pilarna är ett program: en pil är ett steg. Följ dem från flaggan. En pil är fel, så man kommer inte fram till stjärnan. Hitta den och rätta den.”',
  'Följ de första två pilarna tillsammans med fingret. Fråga: ”Är vi på väg mot stjärnan?” Säg att ett fel i ett program kallas en bugg.',
  'Barnet ritar vägen svagt i rutnätet, en pil i taget, och jämför med var stjärnan står. Vilket steg hamnade fel?');
put('1:map-key', 'G1-528',
  '”Det här är en skattjakt. Börja vid flaggan och följ stegen ett i taget. Var hamnar du? Ringa in den bilden.”',
  'Sätt alla fingrarna på flaggan. Läs steg 1 högt och gå det tillsammans, ruta för ruta. Finns en kompassros på bladet är uppåt norr, åt höger öster, nedåt söder och åt vänster väster.',
  'Läs ett steg i taget för barnet. Sätt en liten prick där det steget slutar innan ni läser nästa.');
put('K:road-safety', 'K-369',
  '”Titta på lampan som lyser i trafikljuset. Vad ska du göra: gå, vänta, köra eller stanna? Ringa in rätt.”',
  'Fråga: ”Vad betyder den röda gubben? Och den gröna?” Säg att man tittar åt båda hållen också när det är grönt. Titta på det första trafikljuset ihop: är det för gående eller för bilar?',
  'Fråga: ”Vilken färg lyser? Är det en gubbe eller runda lampor?” Rött betyder alltid stopp.');
put('K:road-safety', 'K-373',
  '”I varje trafikljus är det en lampa som lyser. Den har strålar runt sig. Hitta den och måla den i rätt färg.”',
  'Rita ett trafikljus med tre lampor på tavlan. Fråga: ”Vilken färg sitter högst upp? I mitten? Längst ner?” Alla tar fram rött, gult och grönt. Måla den första lampan ihop.',
  'Barnet jämför med tavlan: högst upp rött, i mitten gult, längst ner grönt.');
put('K:road-safety', 'K-374',
  '”Hur går man säkert över gatan? Titta på bilderna och skriv 1 till 4 i den ordning man gör det.”',
  'Låtsas gå över en gata tillsammans på golvet: stanna vid kanten, titta åt båda hållen och lyssna, gå när det är fritt. Titta sedan på bilderna och hitta den första ihop.',
  'Fråga: ”Vad gör du allra först när du kommer till gatan?” Barnet får låtsas gå över en gång till.');
put('1:road-signs', 'G1-384',
  '”Trafikmärken talar om vad som gäller på vägen. Titta på varje märke och dra ett streck till det som märket betyder.”',
  'Fråga: ”Vilka märken har ni sett på väg till skolan?” Berätta att en röd trekant varnar, en rund röd förbjuder och en blå visar vad som gäller. Läs meningarna på bladet högt och gör det första märket ihop.',
  'Läs meningen för barnet. Fråga: ”Varnar den, förbjuder den, eller visar den var man får vara?”');
put('1:my-way-to-school-map', 'G1-777',
  '”I dag ritar du en karta över din väg till skolan. Tänk dig att du flyger över den som en fågel. Vad går du förbi?”',
  'Rita ett exempel på tavlan: ett hem, en väg och skolan. Läs uppgiften på bladet. Den som åker bil eller buss ritar den vägen. Ingen behöver skriva sin adress eller berätta var den bor. Det andra bladet är till dig.',
  'Fråga: ”Vad ser du först när du kommer ut? Behöver du gå över en gata?” Har barnet nyss flyttat hit går det bra att rita vägen från skolporten till klassrummet.');
put('1:be-seen-in-the-dark', 'G1-758',
  '”När det är mörkt måste bilisten kunna se dig i tid. Titta på barnen på bilden. Vem syns först, och vem syns sist? Skriv 1, 2, 3 och 4.”',
  'Fråga: ”Vad är en reflex, och var på kroppen kan den hänga?” En reflex lyser inte själv. Den skickar tillbaka ljuset från bilens lampor. Läs uppgiften på bladet och bestäm tillsammans vem som syns allra först.',
  'Barnet letar först upp den som syns bäst och den som syns sämst. Då är det bara två kvar.', 'facit');
put('1:family-generations', 'G1-385',
  '”I en släkt finns flera generationer: barn, föräldrar och barnens mor- och farföräldrar. Skriv 1 vid den äldsta generationen, 2 vid den i mitten och 3 vid den yngsta.”',
  'Skriv på tavlan: farmor, mamma, lillasyster. Fråga: ”Vem är äldst? Vem är yngst?” Farbror, morbror, faster och moster hör till samma generation som föräldrarna. Gör den första raden ihop.',
  'Läs orden för barnet. Fråga: ”Är personen ett barn, är den mammas eller pappas ålder, eller är den mammas eller pappas förälder?”');
put('1:family-generations', 'G1-386',
  '”Några namn saknas i släktträdet. Läs ledtrådarna och skriv varje namn på rätt plats.”',
  'Läs den första ledtråden högt. Hitta namnet som redan står i trädet, sätt fingret där och gå vidare därifrån. Påminn: en kusin är barn till en farbror, morbror, faster eller moster. Familjen på bladet är påhittad.',
  'Barnet tar den ledtråd som är lättast först, till exempel mamma eller pappa. Stryk ledtråden när namnet är skrivet.');
put('3:inventions', 'G3-736',
  '”Saker vi använder har förändrats under lång tid. Titta på varje rad. Vilken är äldst och vilken är nyast? Skriv 1, 2 och 3.”',
  'Fråga: ”Hur såg en telefon ut förr, när de som är gamla i dag var barn?” Titta på den första raden och bestäm tillsammans vilken som är äldst. Fråga: ”Vad har blivit bättre med den nya?”',
  'Fråga: ”Behöver den el? Behöver den en sladd?” Det som fungerar utan el är oftast äldst.', 'facit');
put('1:school-play-long-ago', 'G1-658',
  '”Skolan och lekarna var annorlunda förr. Titta på varje bild och läs texten. Är det förr eller i dag? Ringa in.”',
  'Fråga: ”Vad fanns inte i skolan för hundra år sedan?” Skriv några förslag på tavlan. Läs den första raden högt och svara tillsammans. Finns det meningar som ett barn säger, läser du dem också högt.',
  'Läs raden för barnet. Fråga: ”Behöver man el till det här? Har du sett det i din skola?”');

// ---- åk 2 ----
put('2:majority-decides-vote', 'G2-747',
  '”En klass har röstat. Läs hur det gick. Kryssa vad som vann och räkna rösterna. Skriv till sist vad klassen kan göra för dem som röstade på något annat.”',
  'Fråga: ”När har ni röstat om något? Vad gör man om man inte fick som man ville?” Skriv orden majoritet, de flesta, och minoritet, de som är färre, på tavlan. Läs omröstningen på bladet tillsammans.',
  'Barnet räknar en rad i taget och skriver talet bredvid. Flest röster vinner.', 'facit');
put('2:equal-worth', 'G2-748',
  '”Alla människor är lika mycket värda. Läs uppgifterna på bladet. Vad kan man göra när någon blir illa behandlad?”',
  'Skriv ”Alla är lika mycket värda” på tavlan. Fråga: ”Hur märker man att alla får vara med?” Barnen på bladet är påhittade; prata inte om någon i klassen. Gör den första uppgiften ihop. Berättar ett barn om något som har hänt på riktigt, lyssna och säg till klassens lärare samma dag.',
  'Läs meningen för barnet. Fråga: ”Hur skulle det kännas om någon sa så till dig? Vad skulle du vilja att en kompis gjorde?”', 'facit');
put('2:cardinal-directions', 'G2-371',
  '”På kartan står norr uppåt. Hitta den första bilden på kartan, titta åt det håll som ordet säger och ringa in det som ligger där.”',
  'Rita en kompassros på tavlan: norr uppåt, söder nedåt, öster åt höger, väster åt vänster. Gör nummer 1 tillsammans: sätt fingret på bilden och gå åt rätt håll.',
  'Barnet lägger pennan som en pil på kartan, från bilden och åt det håll som står, och ser vad den pekar på.');
put('2:cardinal-directions', 'G2-369',
  '”Den orange spetsen på kompassrosen pekar alltid mot norr. Titta hur den är vriden och skriv bokstäverna som saknas: N, Ö, S eller V.”',
  'Rita en kompassros på tavlan. Läs den medurs tillsammans: norr, öster, söder, väster. Titta på den första rosen på bladet och hitta norr innan ni skriver.',
  'Barnet vrider på pappret tills den orange spetsen pekar uppåt. Då sitter öster till höger och väster till vänster.');
put('2:sweden-nordic-map', 'G2-749',
  '”Bladet visar en karta över Norden. Vilka länder känner du igen? Läs uppgifterna och svara.”',
  'Säg länderna i Norden tillsammans: Sverige, Norge, Danmark, Finland och Island. Fråga: ”Vilka länder är grannar till Sverige på land?” Hitta Sverige på kartan ihop. Norr är uppåt.',
  'Barnet hittar Sverige först. Sedan: ”Väster är åt vänster. Vilket land ligger där?” Island är en ö långt ute i havet.', 'facit');
put('2:continents', 'G2-370',
  '”Jorden har sju världsdelar. Titta på kartan och skriv vad varje världsdel heter på raden med samma siffra.”',
  'Säg världsdelarna tillsammans: Europa, Asien, Afrika, Nordamerika, Sydamerika, Oceanien och Antarktis. Fråga: ”I vilken världsdel ligger Sverige?” Hitta den på kartan och skriv den ihop.',
  'Barnet börjar med det som är lättast: Antarktis ligger längst ner och Afrika ligger söder om Europa. Stryk namn som är använda.');
put('2:bible-stories-order', 'G2-750',
  '”Bladet visar en berättelse ur Bibeln, i bilder. Bibeln är de kristnas heliga bok. Vad hände först? Skriv siffrorna i rätt ordning.”',
  'Läs uppgiften och bildernas texter högt. Säg: ”Så här berättas det i Bibeln.” Låt någon som minns berättelsen berätta den kort. Vi lär oss om berättelsen; ingen behöver säga vad den själv tror.',
  'Barnet letar efter början: vad måste ha hänt innan allt det andra? Sedan slutet. Då är det två kvar.', 'facit');
put('2:religions-symbols-places', 'G2-751',
  '”I kristendomen, islam och judendomen finns det symboler, böcker och platser som är viktiga. Vilken religion hör varje sak till? Kryssa.”',
  'Skriv på tavlan: kristendom – kyrka, islam – moské, judendom – synagoga. Läs bilderna på bladet högt och gör den första ihop. Fråga aldrig ett barn vilken religion det har; den som vill får berätta.',
  'Läs ordet för barnet och pröva religionerna en i taget. Titta på tavlan: hör den ihop med kyrkan, moskén eller synagogan?', 'facit');
put('2:places-change', 'G2-618',
  '”Platser förändras. Ibland är det naturen som gör det och ibland människor. Titta på före och efter. Vem har ändrat platsen? Ringa in svaret.”',
  'Fråga: ”Vad har förändrats här i närheten sedan ni var små?” Titta på det första bildparet: vad är nytt, vad är borta? Bestäm tillsammans vem som gjorde det.',
  'Fråga: ”Behövdes det någon som byggde eller odlade? Eller hände det av sig självt, med väder och årstid?”');
put('2:old-photo-questions', 'G2-625',
  '”En gammal bild kan berätta hur det var förr. Titta länge och noga. Vad ser du? Vad undrar du?”',
  'Titta tyst på bilden i en halv minut. Låt sedan några säga en sak de ser. Skilj på ”jag ser” och ”jag tror”. Läs uppgiften på bladet högt och börja tillsammans.',
  'Barnet väljer en liten del av bilden, till exempel gatan eller kläderna. Frågor kan börja med vem, vad, var, varför eller hur.');
put('2:family-relationships', 'G2-362',
  '”Det här är gåtor om släkten. Läs varje gåta och skriv rätt familjeord på raden.”',
  'Bygg orden tillsammans på tavlan: mormor är mammas mamma, morbror är mammas bror, faster är pappas syster. Läs den första gåtan högt och lös den ihop. Familjen på bladet är påhittad.',
  'Barnet stryker under de två viktiga orden i gåtan, till exempel mammas och bror. Mor- betyder mammas sida och far- pappas sida.');
put('2:money-then-now', 'G2-754',
  '”Hur betalade människor innan det fanns pengar? Titta på bilderna och skriv siffror så att det äldsta kommer först.”',
  'Lägg en penna och ett sudd på bordet: ”Kan man byta dem mot varandra?” Det kallas byteshandel. Läs bildernas ord på bladet högt och hitta det äldsta tillsammans.',
  'Fråga: ”Vad behöver el eller en telefon? Det är nytt. Vad fungerar helt utan pengar?”', 'facit');
put('1:prices-market', 'G1-670',
  '”I klassens affär har varje vara ett pris. Läs priserna och svara på frågorna. Vad kostar mest?”',
  'Läs priserna på bladet högt. Fråga: ”Vilken vara är billigast?” Gör den första frågan tillsammans. När man köper två saker lägger man ihop priserna.',
  'Barnet pekar på varorna som frågan handlar om och skriver deras priser bredvid varandra innan det räknar.', 'facit');
put('1:jobs-earning-money', 'G1-667',
  '”Den som arbetar får lön. Läs vad varje person säger och dra ett streck till rätt person.”',
  'Fråga: ”Vad kan man arbeta med?” Läs meningarna på bladet högt. Gör den första ihop. Prata om yrken i allmänhet, inte om vad någons föräldrar tjänar eller arbetar med.',
  'Läs meningen igen och stanna vid det viktigaste ordet: buss, bröd, tänder, odlar. Vem på bilderna gör det? Till sista uppgiften: ”Kan man köpa det i en affär eller betala en räkning för det?”');
put('1:saving-goal', 'G1-668',
  '”Att spara är att lägga undan pengar till senare. Läs vad saken kostar och hur mycket man sparar varje vecka. Hur många veckor tar det?”',
  'Räkna ett exempel på tavlan: något kostar 30 kronor och man sparar 10 kronor i veckan. Räkna tior tillsammans: 10, 20, 30. Tre hopp är tre veckor. Prata inte om hur mycket pengar någon får hemma.',
  'Barnet räknar tiohopp eller femhopp på fingrarna: ett finger för varje vecka, tills det räcker.', 'facit');
put('2:natural-cultural-landscape', 'G2-753',
  '”En del av det vi ser ute har naturen gjort. Det är naturlandskap. Annat har människor byggt eller odlat. Det är kulturlandskap. Kryssa vad det är.”',
  'Titta ut genom fönstret: ”Vad har människor gjort där ute? Vad har naturen gjort?” Skriv två spalter på tavlan. Gör den första bilden på bladet ihop. Ni stannar inne i dag, så barnen ritar det de minns eller ser från fönstret.',
  'Fråga: ”Skulle det finnas här om det aldrig hade bott några människor?”', 'facit');
put('2:ice-age-traces', 'G2-755',
  '”För länge sedan låg en tjock is över hela Sverige. När den smälte lämnade den spår. Läs uppgifterna och skriv siffrorna i rätt ordning.”',
  'Fråga: ”Har ni sett en jättestor sten mitt i skogen?” En sten som isen har flyttat heter flyttblock. Läs raderna i den första uppgiften och hitta början tillsammans. Barnen ritar ur minnet; ni går inte ut.',
  'Fråga: ”Vad fanns allra först: isen eller spåren?” Det som är i dag kommer sist.', 'facit');
put('2:where-it-comes-from', 'G3-718',
  '”Maten vi äter kommer från olika platser. Kan den växa i Sverige, eller måste den fraktas hit från ett varmare land? Kryssa.”',
  'Fråga: ”Vad växer på en åker eller i en trädgård här?” Skriv några förslag på tavlan. Läs matens namn på bladet högt och gör den första ihop.',
  'Fråga: ”Tål växten vår vinter, eller behöver den värme hela året?”', 'facit');

// ---- åk 3 ----
put('3:first-humans', 'G3-230',
  '”De första människorna levde i Afrika. Under många tusen år vandrade människor vidare till andra världsdelar. Titta på kartan och läs uppgifterna.”',
  'Följ den första pilen på kartan tillsammans, från Afrika. Fråga: ”Varför tror ni att människor gav sig av?” Läs verktygens namn på bladet. De var gjorda av sten, ben och trä.',
  'Barnet hittar Afrika först och följer pilen därifrån. Till verktygen: ”Är det spetsigt, vasst eller varmt? Vad kan man göra med det?”', 'facit');
put('3:ice-melts-first-people-north', 'G3-231',
  '”En gång låg det is över hela Norden. När den smälte kom växter, djur och till slut människor. Läs uppgifterna på bladet och svara.”',
  'Fråga: ”Vad måste finnas innan människor kan bo på en plats?” Låt klassen fundera: is, växter, djur, människor. Läs den första uppgiften och börja tillsammans.',
  'Fråga: ”Vad behöver renarna för att leva? Vad behöver människorna?” Då kommer ordningen av sig själv.', 'facit');
put('3:stone-age', 'G3-734',
  '”Under stenåldern var människor först jägare och samlare. Senare blev många bönder. Läs varje rad. Vilka lever så?”',
  'Gör två spalter på tavlan: jägare och samlare, bönder. Fråga: ”Vilka flyttade ofta? Vilka stannade på samma plats?” Gör den första raden på bladet ihop.',
  'Fråga: ”Hämtar de maten i naturen, eller odlar de den och har djur?”', 'facit');
put('3:timeline-thousands-of-years', 'G3-232',
  '”En tidslinje visar när saker hände. Till vänster är det längst sedan. Kristi födelse står i mitten: före heter f.Kr. och efter heter e.Kr. Läs uppgifterna och använd linjen.”',
  'Rita en tidslinje på tavlan och sätt ut Kristi födelse och i dag. Fråga: ”Vilket är längst sedan, 4000 f.Kr. eller 500 f.Kr.?” Före Kristus är det största talet äldst. Gör den första frågan ihop.',
  'Barnet sätter fingret på Kristi födelse och går åt vänster för f.Kr. och åt höger för e.Kr. Ska eleven räkna hur länge sedan något hände: från i dag till Kristi födelse är det ungefär 2 000 år. Hände det 500 f.Kr. lägger man till 500, alltså ungefär 2 500 år sedan.', 'facit');
put('3:bronze-age-rock-carvings', 'G3-233',
  '”På bronsåldern högg människor in bilder i berget. De kallas hällristningar. Titta på bilderna: vad kan de visa?”',
  'Fråga: ”Vad skulle ni rita om någon skulle hitta det om tre tusen år?” Titta på den första hällristningen tillsammans och beskriv den. Vi kan inte veta säkert vad allt betydde.',
  'Fråga: ”Är det en människa, ett djur eller en sak? Vad håller den i eller gör den?”', 'facit');
put('3:runes-younger-futhark', 'G3-234',
  '”Runor är gamla bokstäver som höggs i sten och trä. I tabellen ser du vilket ljud varje runa har. Använd den för att lösa uppgifterna.”',
  'Titta på tabellen tillsammans och läs ljuden högt. Runraden heter futhark efter de sex första runorna. Tyd den första runan i uppgiften ihop. En runa kan användas för flera ljud, så stavningen blir inte som i dag.',
  'Barnet tar en runa i taget, hittar den i tabellen och skriver bokstaven under. Läs ihop först när alla är klara.', 'facit');
put('3:vikings-journeys-and-myths', 'G3-235',
  '”Vikingarna reste långt, och de lämnade saker efter sig. Vad vet vi, och vad är bara en myt? Läs uppgifterna på bladet.”',
  'Fråga: ”Vad vet ni om vikingarna? Hur kan man veta det?” En myt är något många tror fast det inte stämmer, till exempel att de hade horn på hjälmarna. Gör den första uppgiften ihop.',
  'Läs meningen för barnet. Fråga: ”Har någon hittat en sak som visar det, eller har vi bara sett det på film?”', 'facit');
put('3:norse-and-greek-gods', 'G3-236',
  '”Förr förklarade människor åska, hav och skörd med berättelser om gudar. En del är nordiska, andra grekiska. Läs uppgifterna på bladet.”',
  'Skriv två rubriker på tavlan: nordiska gudar och grekiska gudar. Fråga vilka klassen minns. Står det en berättelse om Tors hammare på bladet, läs du raderna högt innan barnen ordnar dem.',
  'Oden, Tor, Frej och Freja är nordiska. Zeus, Poseidon, Athena, Demeter och Afrodite är grekiska. Fråga: ”Vad minns du om den här guden?”', 'facit');
put('3:sami-stories-and-beliefs', 'G3-237',
  '”Samerna är ett urfolk. Deras land heter Sápmi och ligger i flera länder. Läs uppgifterna på bladet och svara.”',
  'Säg ordet urfolk och förklara: ett folk som har bott på en plats sedan mycket lång tid tillbaka, innan dagens gränser fanns. Säg: ”Samer bor i dag på många platser i Sverige och har många olika yrken. En del arbetar med renar, de flesta gör det inte.” Titta på kartan tillsammans. (Till dig: be aldrig ett samiskt barn att svara för alla samer.)',
  'Läs meningen för barnet. Var försiktig med ord som alla och ingen: ”Kan det stämma för varenda en?”', 'facit');
put('3:who-helps-in-society', 'G3-238',
  '”I samhället finns det människor och platser som hjälper oss. Läs varje händelse. Vem hjälper till?”',
  'Fråga: ”Vem hjälper oss om det brinner? Om man är sjuk?” Läs orden på bladet högt. Påminn om att man ringer 112 när någon är i fara. Gör den första händelsen ihop.',
  'Fråga: ”Är det bråttom och farligt, eller kan det vänta?” Är det farligt: räddningstjänsten, ambulansen eller polisen.', 'facit');
put('3:fire-escape-plan', 'G3-607',
  '”Om det brinner ska man veta vad man gör. Ta dig ut, stäng dörren efter dig och ring 112 när du är ute. Läs uppgifterna på bladet.”',
  'Skriv på tavlan: ut, stäng dörren, 112. Säg det i kör. Rita sedan ett enkelt hem uppifrån med dörr och fönster. Den som inte vill rita sitt eget hem ritar ett påhittat. Säg lugnt att bränder är ovanliga och att det är bra att ha tänkt efter. I skolan gäller skolans egen utrymningsplan.',
  'Fråga: ”Var kan man ta sig ut? Finns det en väg till om den första är stängd? Var möts alla utanför?” Är det rök i trappan stannar man i lägenheten med dörren stängd och ringer 112.', 'facit');
put('3:media-safety', 'G3-882',
  '”På nätet gäller samma sak som på skolgården: var snäll, och berätta för en vuxen om något känns fel. Läs varje rad. Är det okej eller inte okej?”',
  'Fråga: ”Vad får man aldrig dela med någon man inte känner?” Lösenord, adress och bilder på andra stannar hos en själv. Läs den första raden ihop. Ingen behöver berätta om något som har hänt den själv. Berättar ett barn ändå om något allvarligt: lyssna och säg till klassens lärare samma dag. Skriv på tavlan: ”Bris 116 111. Dit får alla barn ringa, och det kostar inget.”',
  'Fråga: ”Skulle du göra så om en vuxen du litar på stod bredvid?”', 'facit');
put('2:emergency-call', 'G2-686',
  '”När någon är i fara ringer vi 112. Då svarar någon som hjälper oss. Läs uppgifterna. Vad gör du?”',
  'Fråga: ”Vad behöver den som svarar på 112 veta?” Vad har hänt, var är du, hur många behöver hjälp. Öva ett samtal tillsammans utan telefon. Ingen ringer på riktigt.',
  'Fråga: ”Är någon i fara just nu?” Då är det 112. Är man osäker ringer man ändå.', 'facit');
put('3:continents-oceans', 'G3-396',
  '”Kartan visar jordens världsdelar och världshav. Varje plats har ett nummer. Para ihop numren med namnen.”',
  'Säg de sju världsdelarna tillsammans och sedan haven: Stilla havet, Atlanten, Indiska oceanen, Norra ishavet och Södra ishavet. Hitta Europa på kartan ihop. Titta om bladet vill ha nummer eller namn.',
  'Barnet börjar med det säkra: Europa, Afrika och Antarktis. Atlanten ligger mellan Amerika och Europa. Stryk det som är klart.');
put('3:why-people-move', 'G3-239',
  '”Människor har alltid flyttat: för ett jobb, för kärleken, för att studera, eller för att de måste fly. Läs berättelserna. Varför flyttar de?”',
  'Läs orsakerna på bladet högt och förklara dem. Läs den första berättelsen tillsammans. I klassen kan det finnas barn som har flytt: ingen ska behöva berätta, och ingen ska pekas ut. Den som blir ledsen får göra något annat.',
  'Barnet stryker under orden som visar orsaken, till exempel jobb, kär, universitetet eller soldater.', 'facit');
put('3:where-people-live-sweden', 'G3-240',
  '”Det bor inte lika många människor överallt i Sverige. Prickarna på kartan visar det: ju större prick, desto fler bor där. Läs uppgifterna och använd kartan.”',
  'Titta på rutan som förklarar prickarna. Fråga: ”Var ligger de största prickarna?” Hitta Stockholm tillsammans. Ta fram en kartbok eller en karta över Sverige om det finns en i rummet.',
  'Fråga: ”Är det nära havet eller långt in i landet? Är det i söder eller i norr? Finns det en stor prick där?”', 'facit');
put('3:news-five-questions', 'G3-241',
  '”En nyhet berättar om något som har hänt. Den svarar på vem, vad, var, när och varför. En åsikt är vad någon tycker, och reklam vill att vi ska köpa något. Läs uppgifterna.”',
  'Skriv de fem frågorna på tavlan. Berätta något som har hänt i skolan i dag och låt klassen svara på dem. Läs sedan bladets första uppgift högt.',
  'Barnet letar efter ett svar i taget i texten och stryker under det. Ord som ”jag tycker” visar en åsikt, ”köp” visar reklam.', 'facit');
put('3:safe-bicycle', 'G3-731',
  '”En säker cykel har delar som måste fungera, och på huvudet ska hjälmen sitta. Läs uppgifterna på bladet och svara.”',
  'Fråga: ”Vad måste finnas på en cykel när det är mörkt?” Vitt ljus fram, rött ljus bak och reflexer. Rita en cykel på tavlan och peka ut bromsen och ringklockan. Ni cyklar inte i dag.',
  'Läs frågan för barnet. Fråga: ”Vad kan hända om man gör så? Ser bilisten dig?” Hjälmen ska sitta rakt på huvudet och långt fram i pannan.', 'facit');

// The scripts file wants one script per point (say, first, stuck). A point whose script stands in another file keeps it;
// for every other point the FIRST type above gives it. A new type of such a point always gets its own put().
const ELSEWHERE = new Set(['K:mazes', 'K:spot-the-difference', 'K:patterns', 'K:story-sequencing', 'K:dot-to-dot-sequence', 'K:ordinal-position', 'K:classify-count-kinds',
  'K:matrix-logic', 'K:category-sort', 'K:draw-shapes', 'K:seasons']);

// ---- åk 1-3, the pages of 2026-12-22 (sv-units-noso) ----
put('1:our-town-places', 'G1-959',
  '”På bladet finns platser som många orter har. Läs skylten vid varje hus. Vad gör man där? Dra ett streck till rätt mening.”',
  'Fråga: ”Vilka platser finns på vår ort? Vad gör man där?” Skriv några av orden på tavlan. Läs meningarna på bladet högt och dra det första strecket tillsammans. Barnen väljer själva vilken plats de vill rita eller skriva om; ingen behöver berätta var den bor.',
  'Läs meningen för barnet och peka på två av husen. Fråga: ”Var gör man det här? Vad är det som avslöjar det?”', 'facit');
put('2:road-signs', 'G2-361',
  '”Läs varje mening. Vilket trafikmärke passar? Ringa in bara ett på varje rad.”',
  'Säg vad formerna betyder: röd trekant varnar, rund med röd kant förbjuder, blå visar vad som gäller eller vart man får gå och cykla. Läs den första meningen högt och låt klassen peka på märket.',
  'Läs meningen för barnet. Fråga: ”Är det något man ska se upp för, något man inte får göra, eller något som gäller just här?” Stryk först det märke som säkert inte passar.');

// ---- förskoleklass, the pages of 2026-12-22 (sv-world-k) ----
put('K:making-a-new-friend', 'K-807',
  '”Noa vill vara med och leka. Lyssna och skriv 1 till 4 under bilderna. Sedan läser jag vad någon säger. Vad är vänligt? Ringa in siffran.”',
  'Fråga: ”Vad kan man säga när man vill vara med?” Öva i kör: ”Hej! Får jag vara med?” Läs de fyra meningarna högt medan barnen tittar på bilderna, och skriv 1 tillsammans.',
  'Läs meningen igen och fråga: ”Vilken bild visar det?” Till de två svaren: ”Hur skulle det kännas att få höra så?”', 'läsa');
put('K:calm-down', 'K-708',
  '”Alla får vara glada, arga, rädda och ledsna. Lyssna på vad som händer. Hur känner sig barnet? Ringa in ansiktet. Ringa sedan in det som kan hjälpa dig när en känsla blir stor.”',
  'Gör ansiktena på bladet tillsammans, ett i taget. Läs den första raden högt och bestäm ihop. Säg att det inte finns något fel svar på vad som hjälper. Ingen behöver berätta om något som har hänt den själv.',
  'Läs raden en gång till. Fråga: ”Hur ser man ut då? Visa mig med ditt ansikte.” Leta upp samma ansikte på bladet.', 'läsa');
put('K:kind-words', 'K-709',
  '”Titta på bilden och lyssna. Är det snällt? Ringa in tummen upp eller tummen ner. På de sista raderna väljer du vad man kan säga.”',
  'Säg något snällt till klassen, till exempel: ”Vad fint ni lyssnar.” Fråga: ”Hur kändes det?” Läs den första raden högt och bestäm tillsammans. Prata om barnen på bilderna och inte om någon i klassen.',
  'Fråga: ”Blir kompisen glad eller ledsen nu?” Glad är tummen upp och ledsen är tummen ner.', 'läsa');
put('K:solve-it-in-six-steps', 'K-900',
  '”Två barn bråkar om en gunga. Lyssna och skriv 1 till 4 under bilderna. Sedan läser jag två idéer. Är idén rättvis mot båda? Ringa in tummen.”',
  'Fråga: ”Vad kan man göra när två vill ha samma sak?” Låt tre barn svara. Läs de fyra meningarna högt i ordning medan barnen tittar på bilderna. Skriv 1 tillsammans vid bilden där bråket börjar.',
  'Fråga: ”Vad hände allra först? Hur slutade det?” Då är det bara två bilder kvar. Till idéerna: ”Skulle båda bli nöjda?”', 'läsa');
put('K:many-kinds-of-families', 'K-714',
  '”Familjer kan se ut på många sätt. Fyra barn berättar om sin familj. Lyssna. Vilken familj är det? Skriv 1 till 4.”',
  'Titta på bilderna och räkna hur många som är med på var och en. Läs den första berättelsen högt två gånger och skriv 1 tillsammans. Fråga aldrig ett barn varför det bor som det gör. Den som vill får berätta, ingen måste.',
  'Läs berättelsen igen. Fråga: ”Hur många är de? Finns det en mormor eller morfar med?” Leta efter en person i taget.', 'läsa');
put('K:big-questions', 'K-785',
  '”En del frågor har inget rätt svar. Jag läser tre frågor. Välj en som du vill tänka på och ringa in bilden. Rita sedan vad du tänker.”',
  'Läs de tre frågorna högt två gånger. Låt var och en vara tyst och tänka medan du räknar till tio. Säg: ”Alla får tänka olika, och ingen har fel.” I den andra rutan ritar barnet vad den som sitter bredvid tänker.',
  'Fråga: ”Vad tänkte du först?” Skriv ner det barnet säger om det vill. Den som inte vill svara får rita något vackert.', 'läsa');
put('K:many-answers-to-big-questions', 'K-790',
  '”Människor har alltid undrat hur världen blev till. Fyra barn berättar vad de tänker. Lyssna. Sedan frågar jag vem som sa vad, och du ringar in barnet.”',
  'Säg vad de fyra barnen på bladet heter och låt klassen säga namnen efter dig. Läs vad de berättar, ett barn i taget, och peka på bilden. Säg inte att någon har rätt eller fel. Läs den första frågan och svara tillsammans. Fråga inte vad barnen i klassen tror på.',
  'Läs barnets berättelse en gång till och peka på bilden. Fråga: ”Vem var det som sa så?”', 'läsa');
put('K:things-for-everyone', 'K-103',
  '”Någon säger något om leksaker, färger eller kläder. Lyssna. Är det rättvist att säga så? Ringa in tummen upp eller tummen ner.”',
  'Fråga: ”Finns det färger som bara vissa får tycka om?” Låt två barn svara, och säg: ”Nej, färger är för alla.” Läs den första raden högt och bestäm tillsammans. Säg inte vem i klassen som brukar leka med vad.',
  'Fråga: ”Får alla vara med då, eller blir någon utan?” Får alla är det tummen upp.', 'läsa');
put('K:helping-others', 'K-786',
  '”Någon på bilden behöver hjälp. Vad behövs? Titta på alla tre bilderna och ringa in det som hjälper.”',
  'Fråga: ”Hur ser man att någon behöver hjälp?” Öva i kör: ”Vill du ha hjälp?” Säg vad bilderna i den första raden heter, läs frågan högt och gör raden ihop.',
  'Fråga: ”Hur känns det för barnet på bilden: är det hungrigt, kallt eller ensamt? Vad skulle göra det bättre?”', 'läsa');
put('K:school-way-practice', 'K-977',
  '”När man går över en gata gör man saker i en ordning. Lyssna och skriv 1 till 4 under bilderna. Ringa sedan in barnet som syns bäst i mörkret.”',
  'Gör det på stället tillsammans: stanna, titta åt båda hållen, vänta och lyssna, gå rakt över. Läs meningarna högt och skriv 1 ihop. I rutan ritar barnen något man kan se på vägen till en skola; det behöver inte vara den egna vägen. Säg att sexåringar går över gatan med en vuxen.',
  'Fråga: ”Vad gör man allra först vid kanten? Vad gör man allra sist?” Då är det bara två bilder kvar.', 'läsa');
put('K:safety-gear', 'K-803',
  '”En del saker skyddar oss. Lyssna på vad vi ska göra. Vad skyddar dig då? Titta på alla tre bilderna och ringa in en.”',
  'Låt barnen låtsas ta på en cykelhjälm: rakt på huvudet och bandet spänt under hakan. Säg vad bilderna heter, läs den första raden högt och bestäm tillsammans. Säg till sist att hjälmen tas av när man klättrar och leker.',
  'Fråga: ”Vad kan hända när vi gör så här? Vilken del av kroppen behöver skyddas?”', 'läsa');
put('K:emergency-112', 'K-970',
  '”När någon är i fara ringer man 112. Ibland räcker det att en vuxen hjälper till. Titta på bilden och lyssna. Är någon i fara? Ringa in 112 eller den vuxna.”',
  'Skriv 112 på tavlan och säg det tillsammans: ett, ett, två. Säg att vi övar här på papper och aldrig ringer på låtsas. Läs den första raden högt och bestäm ihop. Berättar något barn om en olycka: lyssna lugnt, och säg till klassens lärare efteråt.',
  'Fråga: ”Är någon skadad eller i fara just nu?” Är svaret ja är det 112. Är svaret nej räcker det med en vuxen.', 'läsa');
put('K:bullying-say-stop-help-tell', 'K-808',
  '”Ibland blir någon retad om och om igen. Titta på bilden och lyssna. Hjälper det här den som blir retad? Ringa in tummen upp eller tummen ner.”',
  'Säg de tre sakerna tillsammans: säg stopp, hjälp till, berätta för en vuxen. Läs den första raden högt och bestäm ihop. Prata om barnen på bilderna och inte om någon i klassen. Berättar ett barn att det blir retat: lyssna, tacka det och säg till klassens lärare eller rektorn samma dag.',
  'Fråga: ”Hur känns det för den som blir retad nu: bättre eller sämre?” Bättre är tummen upp.', 'läsa');
put('K:screen-feels-bad-get-help', 'K-854',
  '”Ibland kommer det upp något otäckt på en skärm. Då finns det något man kan göra. Lyssna och skriv 1 till 4 under bilderna. Sedan bestämmer vi om ett sätt är bra eller inte.”',
  'Säg: ”Det är aldrig ditt fel, inte ens om du klickade själv. En vuxen hjälper.” Läs de fyra meningarna högt medan barnen tittar på bilderna och skriv 1 ihop. Fråga inte vad något barn har sett. Berättar ett barn ändå något allvarligt: lyssna, och säg till klassens lärare samma dag.',
  'Fråga: ”Vad hände allra först? Vem hjälpte till sist?” Då är det bara två bilder kvar.', 'läsa');
put('K:land-and-water', 'K-980',
  '”På jorden finns både land och hav. Titta på bilden. Finns den på land eller i havet? Färglägg ringen. Sedan målar du landet grönt och havet blått på jordgloben.”',
  'Finns det en jordglob i klassrummet, visa land och hav på den. Gör annars vågor med händerna för hav och trumma på bordet för land. Läs den första frågan högt och svara tillsammans.',
  'Fråga: ”Skulle den bli blöt hela tiden där den finns?” Då är det i havet.', 'läsa');
put('K:hot-cold-places', 'K-724',
  '”Samma dag kan det vara varmt på en plats och kallt på en annan. Lyssna på barnet. Vad passar att ha på sig där? Ringa in plagget.”',
  'Säg vad plaggen heter. Fråga: ”Vad passar när det snöar? Vad passar när det är mycket varmt?” Läs den första raden högt och välj tillsammans. I rutan ritar barnen vädret som de ser genom fönstret.',
  'Läs raden igen. Fråga: ”Är det varmt eller kallt där?” Då är det lättare att välja plagg.', 'läsa');
put('K:our-place-long-ago', 'K-105',
  '”Här är samma torg på två bilder. Den övre är från förr och den nedre är från i dag. Vad är nytt? Ringa in fyra saker. Sätt sedan ett kryss på något som finns kvar.”',
  'Titta på den övre bilden tillsammans en stund. Fråga: ”Vad gör folk där?” Titta sedan på den nedre och hitta en ny sak ihop. I rutan ritar barnen något man kan se i er ort i dag, till exempel skolan.',
  'Barnet pekar på en sak i den nedre bilden och letar efter den i den övre. Finns den inte där är den ny.', 'läsa');
put('K:pretend-bakery', 'K-888',
  '”Vi leker affär. Läs siffran på prislappen. Vilka mynt räcker precis? Ringa in dem.”',
  'Rita en bulle med prislappen 3 kr på tavlan, och tre mynt på en krona. Räkna dem högt tillsammans. Säg vad bilderna på bladet heter och gör den första raden ihop. I rutan ritar barnen vad de vill sälja i sin egen affär.',
  'Barnet pekar på ett mynt i taget och räknar. Jämför sedan med prislappen: är det för få, för många eller precis?', 'läsa');
put('K:town-and-country', 'K-777',
  '”En del saker finns i staden, andra finns på landsbygden, och en del finns på båda ställena. Titta på bilden och färglägg ringen under rätt bild.”',
  'Titta på bilderna överst på bladet: en stad med höga hus, och landsbygden med ängar och gårdar. Säg att landsbygden är det vi kallar på landet. Läs den första frågan högt och bestäm tillsammans.',
  'Fråga: ”Får den här plats mellan många höga hus? Behöver den stora fält?” Finns den på båda ställena är det den tredje ringen.', 'läsa');
put('K:neighborhood-map', 'K-723',
  '”Kartan visar ett kvarter uppifrån, som en fågel ser det. Lyssna. Vilket ställe är det? Skriv 1, 2 och 3 i rutorna.”',
  'Säg vad de sex ställena på kartan heter och låt barnen sätta fingret på vart och ett. Läs den första gåtan högt och skriv 1 tillsammans. I rutan ritar barnen något som finns nära skolan.',
  'Läs gåtan en gång till. Fråga: ”Vad brukar man göra där?” Peka på två ställen och låt barnet välja.', 'läsa');
put('K:places-on-the-school-map', 'K-981',
  '”Kartan visar en skola uppifrån, som om taket var borta. Lyssna. Vilket rum är det? Skriv 1, 2 och 3 i rutorna.”',
  'Säg vad rummen på kartan heter och låt barnen sätta fingret på vart och ett. Läs den första gåtan högt och skriv 1 tillsammans. I rutan ritar barnen ert klassrum uppifrån: börja med dörren och tavlan.',
  'Läs gåtan en gång till. Fråga: ”Vad gör man i det rummet?” Till teckningen: ”Var är dörren? Var sitter du?”', 'läsa');

for (const [id, t] of Object.entries(points)) {
  if (ELSEWHERE.has(id)) continue;
  const first = Object.keys(t.byType)[0];
  Object.assign(t, t.byType[first]);
  delete t.byType[first];
  if (!Object.keys(t.byType).length) delete t.byType;
}

module.exports = { loc: 'sv', points };
