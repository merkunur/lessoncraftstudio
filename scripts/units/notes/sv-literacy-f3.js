'use strict';
/**
 * Lärarkommentarer, svenska, ämnet svenska i åk 3: de 48 lektionerna i Stage F-4 (Daily Teaching System) som fyller
 * läsåret: läsa och förstå berättelser, skriva en berättande text, sagor, myter och dikter, faktatexter och
 * informationssökning, skiljetecken och stavning, muntliga presentationer och samtal, texter för olika mottagare, och de
 * lektioner som läggs sist i de två arbetsområden som redan fanns (futurum och ordklassjakt, och eller att). Skrivna
 * utifrån vad de svenska bladen på varje nivå TRYCKER (batch SV-3a G3-737 till G3-758 och batch SV-3b G3-759 till
 * G3-784, renderade och lästa) och utifrån vad verktyget verkligen gör (mini tools/reading-easel.js, bara det som alla
 * lärare kan använda). Tilltal: du. Ingen översättning av de engelska eller tyska kommentarerna.
 * Lättare blad, Grundblad och Svårare blad är bladets nivå 1, 2 och 3. Där bladets kopior trycker olika texter står
 * «till exempel» framför det som nämns.
 * `node scripts/units/notes/apply.js` för in filen i frontend/content/units/points/sv.json.
 */
module.exports = {
  loc: 'sv',
  points: {
    // ── Läsa och förstå berättelser ─────────────────────────────────────────────────────────────────────────────
    '3:prepare-reading-aloud': {
      title: 'Läsa med flyt och inlevelse',
      objective: 'Eleverna läser en berättelse med repliker högt flera gånger, först själva och sedan för en kompis. De läser orden under en läsbåge i ett andetag, gör en liten paus vid punkt och läser replikerna så som personen säger dem.',
      routine: 'Dag 1: Skriv en mening ur berättelsen i Läsbågar och tryck mellan orden så att de samlas under bågar. Klassen läser meningen ord för ord och sedan båge för båge, och ni jämför hur det låter. Läs en replik platt och sedan som personen skulle säga den; barnen visar med handen när rösten går upp eller ner. Dag 2: bladet, där en kompis lyssnar och färglägger stjärnorna.',
      note: {
        mistake: 'Eleverna tror att snabbt är detsamma som flyt: de läser fort, hoppar över punkterna och meningarna flyter ihop. Andra stannar efter varje ord fast bågen visar att orden hör ihop. I replikerna läser många med samma röst som i resten av texten, så att lyssnaren inte hör vem som pratar.',
        words: 'Säg: ”Läs alla ord under bågen i ett andetag, som när du pratar.” ”Här står en punkt. Vila en kort stund innan du läser vidare.” Vid en replik: ”Vem säger det här? Hur låter hen när hen är rädd, glad eller arg? Säg det så.”',
        watch: 'Bladet har en berättelse med repliker, till exempel Nyckeln i snön, och frågor där eleven ringar in vem som säger repliken. Lättare blad har läsbågar under hela texten. Grundblad har bågar bara i första stycket; i andra stycket läser eleven själv i fraser. Svårare blad låter eleven rita egna bågar under andra stycket innan hen läser. Alla nivåer har två läsningar att kryssa i och tre stjärnor för kompisen: flyt, paus vid punkt och inlevelse.',
      },
    },
    '3:story-evidence': {
      title: 'Svaret står i texten eller mellan raderna',
      objective: 'Eleverna svarar på frågor om en berättelse och avgör för varje fråga om svaret står i texten eller om de måste tänka själva och läsa mellan raderna. De stryker under ledtråden i texten med samma färg som frågan.',
      routine: 'Dag 1: Läs högt en kort händelse ur klassens högläsningsbok och ställ två frågor: en där svaret står ordagrant i boken och en där barnen måste dra en slutsats, till exempel hur en person känner sig. Rita bladets två tecken på tavlan och låt barnen säga vilket tecken varje fråga ska ha. Visa i boken vilka ord som gav svaret. Dag 2: bladet, en fråga i taget med frågans färgpenna framme.',
      note: {
        mistake: 'Eleverna svarar ur minnet eller utifrån vad de själva tycker, utan att gå tillbaka till texten. Vid frågor mellan raderna letar de efter en mening som säger svaret rakt ut och ger upp när den inte finns. Andra stryker under ett helt stycke i stället för de ord som faktiskt visar svaret.',
        words: 'Säg: ”Var i texten står det? Visa mig med fingret.” ”Det står inte rakt ut. Vilka ord fick dig att tänka så?” ”Stryk bara under de ord som hjälper dig, inte hela stycket.”',
        watch: 'Bladet har en berättelse, till exempel Morfars båt, och frågor i olika färger märkta med ett av två tecken: svaret står i texten, eller tänk själv, svaret står mellan raderna. Lättare blad har flervalsfrågor där eleven kryssar i rätt svar. Grundblad har fyra frågor som eleven svarar på med egna ord. Svårare blad har fyra frågor och låter eleven skriva en egen fråga där svaret står mellan raderna.',
      },
    },
    '3:characters-actions': {
      title: 'Vad känner huvudpersonen?',
      objective: 'Eleverna följer hur huvudpersonen i en berättelse känner sig i början, i mitten och i slutet. De ritar ett ansikte för varje del, väljer ett känsloord och visar vilken mening i texten som berättar det.',
      routine: 'Dag 1: Visa en känsla utan ord, till exempel orolig, besviken, stolt eller lättad, och låt klassen gissa och säga vad de såg. Skriv de fyra orden på tavlan. Berätta en kort händelse där känslan ändras och rita tillsammans en kurva som går upp och ner, med ett ansikte vid början, mitten och slut. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna skriver glad eller ledsen och använder inte de mer exakta orden i ordbanken. Många väljer den känsla de själva skulle ha haft i stället för den som texten visar hos personen. Andra ritar samma ansikte tre gånger och märker inte att känslan ändras under berättelsen.',
        words: 'Säg: ”Hur vet du att hon är orolig? Vilken mening visar det?” ”Är besviken samma sak som ledsen? Vad är skillnaden?” ”Känner hen likadant i slutet som i början? Vad hände däremellan?”',
        watch: 'Ordbanken är densamma på alla nivåer: orolig, besviken, stolt och lättad; berättelsen är till exempel Sigge är borta. Lättare blad: eleven ringar in känslan och skriver numret på meningen som visar den. Grundblad: eleven skriver känslan själv och skriver av meningen. Svårare blad: eleven förklarar också varför känslan ändrades.',
      },
    },
    '3:central-message': {
      title: 'Budskapet i berättelsen',
      objective: 'Eleverna läser en fabel och tar ställning till vad den vill lära oss. De jämför budskapet med något de själva har varit med om och skriver och ritar det.',
      routine: 'Dag 1: Läs en kort fabel högt, till exempel den om sköldpaddan och haren. Fråga vad berättelsen vill lära oss och skriv barnens förslag på tavlan. Stryk tillsammans de förslag som bara berättar vad som hände. Låt barnen säga budskapet med en mening som gäller alla människor, inte bara djuren. Dag 2: bladet; rutan Det påminner mig om när jag … berättas för en kompis innan den skrivs.',
      note: {
        mistake: 'Eleverna återberättar handlingen när de ska säga budskapet: ”Räven och haren blev vänner.” Andra väljer ett budskap som är sant i allmänhet men inte passar just den här fabeln. I rutan om egna erfarenheter skriver många om något som inte har med budskapet att göra.',
        words: 'Säg: ”Det där är vad som hände. Vad vill berättelsen att vi ska lära oss?” ”Gäller det bara räven och haren, eller oss också?” ”När har du själv märkt att det är så?”',
        watch: 'Bladet har en fabel, till exempel Räven och haren eller Myrorna och bäcken. Lättare blad: eleven kryssar i ett av tre budskap. Grundblad: eleven kryssar i budskapet och skriver en mening ur texten som visar det. Svårare blad: eleven skriver budskapet med egna ord. På alla nivåer skriver och ritar eleven vad fabeln påminner om.',
      },
    },
    '3:chapter-book-log': {
      title: 'Kapitelbok och läslogg',
      objective: 'Eleverna läser en kapitelbok och skriver efter varje kapitel i en läslogg vad som hände och en tanke, en känsla eller en fråga. När boken är slut skriver de vad de tyckte och varför.',
      routine: 'Dag 1: Välj en kort kapitelbok med ungefär fyra kapitel. Läs första kapitlet högt och fyll i loggen på tavlan medan klassen ser på: en rad om vad som hände och en tanke som börjar Jag undrar … Dag 2 och 3: barnen läser ett kapitel om dagen i par och skriver sin rad; några läser upp sin fråga och klassen samtalar om den. Dag 4: sista kapitlet och omdömet om boken.',
      note: {
        mistake: 'Eleverna skriver av en mening ur boken i stället för att säga med egna ord vad som hände. Tankerutan blir ”det var bra” eller står tom, eftersom de inte vet att en fråga eller en känsla också räknas. Omdömet sist saknar ofta ett skäl efter för att.',
        words: 'Säg: ”Berätta för mig vad som hände i kapitlet, utan att titta i boken. Skriv det.” ”Vad undrade du när du läste? Det får du skriva.” ”Du tyckte att boken var spännande. Vad var det som gjorde den spännande?”',
        watch: 'Loggen har plats för kapitel 1 till 4 och passar till vilken kapitelbok som helst; tankerutorna har starter, till exempel Jag undrar, Jag tror att och Jag blev förvånad när. Lättare blad har också starter för vad som hände: I kapitlet, Först, Sedan och Till sist. Grundblad har tomma rader för vad som hände. Lättare och Grundblad frågar till sist vem eleven tycker mest om i boken; Svårare blad låter eleven jämföra hur boken började och hur den slutade.',
      },
    },
    // ── Ordklasser, tempus och pronomen (sist i arbetsområdet) ──────────────────────────────────────────────────
    '3:future-tense': {
      title: 'Verb i futurum: ska och kommer att',
      objective: 'Eleverna sorterar verbformer efter tid: i går, i dag och i morgon. Sedan skriver de om meningar så att de handlar om framtiden, med ska eller kommer att framför verbet.',
      routine: 'Dag 1: Gör en tidslinje på golvet med maskeringstejp: i går, i dag, i morgon. Säg en verbform, till exempel läste, läser eller ska läsa, och låt barnen kliva till rätt ställe. Säg en mening om i dag, Jag spelar fotboll, och låt klassen flytta den till i morgon på två sätt: Jag ska spela och Jag kommer att spela. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna sätter ska framför verbet men behåller nutidsformen, så att det blir ”jag ska spelar”. Andra skriver ”kommer spela” utan att, som många säger. Oregelbundna former som drack, tog och såg hamnar i i dag-rutan, eftersom de inte slutar på -de eller -te som eleverna känner igen som dåtid.',
        words: 'Säg: ”Efter ska kommer verbets grundform: ska spela, ska äta. Säg det högt.” ”Kommer att, glöm inte att.” ”Drack: kan du säga i går drack jag eller i dag drack jag? Vilket låter rätt?”',
        watch: 'Bladet har verbformer som eleven färglägger med färgen för i går, i dag eller i morgon. Lättare blad har regelbundna verb och tre meningar att skriva om till framtid. Grundblad blandar in oregelbundna verb, till exempel drack, tog, bar och såg. Svårare blad låter eleven skriva en egen mening om i går, en om i dag och en om i morgon.',
      },
    },
    '3:parts-of-speech': {
      title: 'Jaga ordklasser i en text',
      objective: 'Eleverna letar ordklasser i en sammanhängande text och färgar substantiv blå, verb röda, adjektiv gröna och pronomen gula. De använder ett test för varje ordklass och kan säga hur de vet.',
      routine: 'Dag 1: Håll upp ett föremål och säg ett ord om det, till exempel boll, studsar, röd eller den. Barnen visar med ett färgkort vilken ordklass ordet är och testar högt: en boll, att studsa, en röd boll, den i stället för bollen. Gör samma sak med tre föremål till. Dag 2: bladet med fyra färgpennor; jaga en ordklass i taget.',
      note: {
        mistake: 'Eleverna går på betydelsen: allt som låter som något man gör färgas rött, så att lek och simning blir verb. Andra missar pronomen helt eller färgar namn gula. Många försöker färga alla ord på en gång i stället för att jaga en ordklass i taget.',
        words: 'Säg: ”Kan du sätta en eller ett framför? Då är det ett substantiv.” ”Kan du sätta jag eller att framför? Då är det ett verb.” ”Vilket substantiv står ordet i stället för? Då är det ett pronomen.”',
        watch: 'Bladet har en kort text, till exempel Elsas katt eller Kojan i skogen, och testen står överst. Lättare blad söker bara substantiv och verb. Grundblad söker alla fyra ordklasserna. På båda skriver eleven tre ord av varje sort i tabellen. Svårare blad låter eleven också byta tre adjektiv mot ord som säger mer.',
      },
    },
    // ── Skriva en berättande text ───────────────────────────────────────────────────────────────────────────────
    '3:story-opening': {
      title: 'En inledning som väcker intresse',
      objective: 'Eleverna jämför fyra sätt att börja en berättelse: med platsen, med ett ljud, med en fråga eller med en person. De väljer den inledning som gör dem mest nyfikna och skriver sedan egna.',
      routine: 'Dag 1: Läs högt de första meningarna ur fyra böcker från klassens bokhylla. Efter varje inledning frågar du: Vill ni höra mer? Varför? Sortera inledningarna på tavlan under fyra rubriker: platsen, ett ljud, en fråga, en person. Hitta sedan gemensamt på fyra olika inledningar till samma berättelse. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna börjar nästan alltid med ”En dag …” och tror att det är det enda riktiga sättet. En inledning med ett ljud blir ofta bara ljudordet, utan någon mening som sätter igång berättelsen. Andra skriver en inledning som inte hänger ihop med rubriken.',
        words: 'Säg: ”Vilken av de fyra inledningarna gör dig mest nyfiken? Varför?” ”Börja med ett ljud: Krasch! Vad var det som lät?” ”Läsaren vet ingenting än. Vad behöver hen veta i första meningen?”',
        watch: 'Bladet har fyra inledningar till en berättelse, till exempel Spökhuset eller Under bryggan, och på alla nivåer drar eleven streck från varje inledning till rätt sort. Lättare blad: eleven ringar in den hen tycker bäst om och skriver varför. Grundblad: eleven skriver en egen inledning och kryssar i vilken sort den är. Svårare blad: eleven skriver två egna inledningar av olika sort.',
      },
    },
    '3:describe-the-setting': {
      title: 'Var är vi? Beskriva miljön med sinnena',
      objective: 'Eleverna beskriver en plats med sina sinnen: vad man ser, hör, känner och luktar där. Med tre meningar ska läsaren kunna se platsen framför sig.',
      routine: 'Dag 1: Gå ut på skolgården eller öppna ett fönster. Barnen står tysta en minut och samlar ord: vad ser ni, vad hör ni, vad känns mot huden, vad luktar det? Skriv orden i fyra spalter på tavlan och bygg tillsammans två meningar som börjar med plats och tid, till exempel I skogen en tidig morgon … Dag 2: bladet.',
      note: {
        mistake: 'Eleverna använder bara synen och skriver en lista: ”Det finns träd, sten och vatten.” Ljud, lukt och känsel glöms bort. Andra beskriver vad personerna gör i stället för hur platsen är.',
        words: 'Säg: ”Blunda och tänk dig att du står där. Vad hör du?” ”Hur känns det under fötterna?” ”Gör en mening av orden: inte bara träd, utan höga granar som luktar kåda.”',
        watch: 'Bladet visar en plats, till exempel en skog eller en strand, med fyra rutor: Jag ser, Jag hör, Det känns, Det luktar. Lättare blad har ordrutor att välja bland, till exempel höga granar och kåda. Grundblad: eleven hittar orden själv. Alla nivåer beskriver sedan platsen med tre meningar; Svårare blad beskriver också samma plats en annan årstid.',
      },
    },
    '3:time-words-in-stories': {
      title: 'Sambandsord som för berättelsen framåt',
      objective: 'Eleverna binder ihop meningar i en berättelse med sambandsord som först, sedan, plötsligt, efter en stund och till slut. De skriver om en text där alla meningar börjar med Sedan.',
      routine: 'Dag 1: Berätta en kort händelse där varje mening börjar med ”och sedan”, och låt barnen räkna hur många gånger du sa det. Skriv sambandsorden ur bladets ordbank på lappar. Varje barn drar en lapp, och klassen berättar en kedjeberättelse där varje ny mening börjar med ordet på lappen. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna byter Sedan mot Och eller mot Sedan igen, så att texten fortfarande låter som en lista. Plötsligt används om saker som inte alls är oväntade. Andra glömmer att verbet kommer direkt efter sambandsordet och skriver ”Plötsligt hunden skällde”.',
        words: 'Säg: ”Läs texten högt. Hur många gånger hörde du sedan?” ”Vilket ord passar när något händer snabbt och oväntat?” ”Efter plötsligt kommer verbet: Plötsligt skällde hunden.”',
        watch: 'Lättare blad har en ordbank med tio sambandsord; på Grundblad och Svårare blad väljer eleven orden själv. Bladet har en kort berättelse, till exempel På badet eller Snögubben, där eleven skriver ett sambandsord i varje ruta. Lättare och Grundblad: eleven skriver sedan om meningar som alla börjar med sedan. Svårare blad: eleven binder ihop fem korta meningar till ett stycke med sambandsord.',
      },
    },
    '3:dialogue-and-description': {
      title: 'Repliker: när personerna pratar',
      objective: 'Eleverna gör om pratbubblor i en serie till repliker i en berättelse. Varje replik börjar på en ny rad med ett pratminus och får ett passande ord som sa, frågade, ropade, viskade eller svarade.',
      routine: 'Dag 1: Två elever spelar upp en kort scen med tre repliker var. Skriv det de säger på tavlan som pratbubblor och gör sedan om dem till repliker: ny rad, pratminus, det som sägs, och vem som säger det och hur. Byt sa mot ropade eller viskade och låt de två säga repliken igen på det nya sättet. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna skriver alla repliker på samma rad, så att man inte ser när en ny person börjar prata. Pratminuset glöms bort eller sätts efter repliken. Nästan alla väljer sa varje gång, även när personen ropar eller frågar.',
        words: 'Säg: ”Ny person som pratar, ny rad.” ”Börja med pratminuset, sedan det personen säger.” ”Hur säger hen det? Ropar, viskar eller frågar hen? Välj ett ord som visar det.”',
        watch: 'Lättare blad och Grundblad har en serie, till exempel om en fågelunge eller om bullar, och alla nivåer har en ruta med orden sa, frågade, ropade, viskade och svarade. Lättare blad: eleven skriver pratbubblorna i bild 1 och 2 som repliker. Grundblad: alla fyra pratbubblorna, varje replik på en ny rad. Svårare blad: eleven skriver en egen dialog mellan två personer.',
      },
    },
    '3:write-story-from-plan': {
      title: 'Skriva en berättelse från plan till text',
      objective: 'Eleverna planerar en berättelse med personer, miljö, problem, lösning och slut och skriver den sedan med inledning, händelse och avslutning. De kryssar i när varje del är skriven.',
      routine: 'Dag 1: Fyll i planen tillsammans på tavlan för en berättelse som klassen hittar på: vilka är med, var är de, vad går fel, hur löser det sig? Berätta berättelsen muntligt i tre delar och låt barnen visa med fingrarna vilken del ni är i. Dag 2: barnen fyller i sin egen plan och börjar skriva. Dag 3: de skriver klart, läser sin text högt för sig själva och kryssar i delarna.',
      note: {
        mistake: 'Eleverna fyller i planen men skriver sedan en annan berättelse, eller skriver av planen ord för ord. Problemet löser sig ofta på en enda rad, och berättelsen slutar med ”sedan vaknade jag” eller ”slut”. Många kryssar i en del som inte finns i texten.',
        words: 'Säg: ”Titta på din plan. Var i texten står problemet?” ”Hur löste personerna det? Berätta mer, läsaren vill veta hur det gick till.” ”Läs ditt slut. Känns det som att berättelsen är klar?”',
        watch: 'Lättare blad har bilder som visar hur berättelsen börjar, till exempel en flicka, en nyckel och en dörr. Grundblad: eleven väljer en titel till bilden. Svårare blad: berättelsen heter Den hemliga dörren. På alla nivåer fyller eleven i planen och skriver berättelsen på nästa sida, och kryssar i rutan vid tecknet för inledning, händelse och avslutning.',
      },
    },
    '3:revise-a-story': {
      title: 'Bearbeta texten: lägga till, ta bort och byta ord',
      objective: 'Eleverna gör en text bättre med tre verktyg: de lägger till det läsaren behöver veta, tar bort det som upprepas och byter vanliga ord mot ord som säger mer. Till sist använder de verktygen på en egen text.',
      routine: 'Dag 1: Skriv en kort, tråkig text på tavlan med ”och sedan” tre gånger och ”bra” två gånger. Klassen läser den högt och hittar ställen för varje verktyg; du ritar verktygets tecken vid stället och skriver om meningen medan barnen föreslår. Dag 2: bladets text. Dag 3: barnen tar fram en egen berättelse och använder minst ett av verktygen.',
      note: {
        mistake: 'Eleverna tror att bearbeta är detsamma som att skriva rent: de skriver av texten med snyggare handstil och ändrar ingenting. Andra rättar bara stavningen. När de byter ord väljer många ett ord som betyder något annat, till exempel häftig i stället för god om en kaka.',
        words: 'Säg: ”Vad behöver läsaren veta som inte står här än?” ”Hör du att samma ord kommer igen och igen? Vad kan du ta bort?” ”Bra säger inte så mycket. Var det spännande, roligt eller gott?”',
        watch: 'Bladet har en text, till exempel I djurparken eller Bakdagen, och tre tecken: Lägg till, Ta bort och Byt ord. Lättare blad har ställena markerade med tecknen; eleven skriver texten bättre. Grundblad: eleven hittar ställena själv och ritar rätt tecken. Svårare blad: eleven använder också verktygen på en egen berättelse och skriver vad hen ändrade.',
      },
    },
    '3:revise-a-story#respons': {
      title: 'Respons: två stjärnor och en önskan',
      objective: 'Eleverna läser en berättelse och går igenom en checklista. De skriver två stjärnor, det som är bra, och en önskan, och skribenten bestämmer vad hen ska ändra. Sedan ger de respons på varandras egna berättelser.',
      routine: 'Dag 1: Läs en kort elevliknande text högt som du själv har skrivit. Gå igenom checklistan tillsammans och visa hur en stjärna låter (Det är bra att du …) och hur en önskan låter (Jag önskar att …). Låt barnen öva på att säga en önskan vänligt till dig. Dag 2: bladet i par: läs den tryckta kompistexten, gå igenom checklistan och skriv två stjärnor och en önskan; en i paret är skribenten och skriver sist vad hen skulle ändra. Dag 3: samma checklista på varandras egna berättelser.',
      note: {
        mistake: 'Eleverna skriver stjärnor som ”Den var bra” eller ”Snygg handstil”, som inte säger något om texten. Önskan blir antingen ingenting eller en dom, ”Den var tråkig”. Många kryssar ja på alla punkter utan att läsa, för att vara snälla mot kompisen.',
        words: 'Säg: ”Vad exakt var bra? Peka på stället i texten.” ”Börja med Jag önskar att … och säg vad kompisen kan göra.” ”Kryssa ja bara om du har hittat det i texten. Inte än är inget fel, det betyder att det kan bli bättre.”',
        watch: 'Bladet har en kompistext, till exempel Selma i rabatten eller Kalaset, och en checklista med ja eller inte än: tydlig inledning, handling, avslutning, stor bokstav och punkt, vanliga ord rätt stavade. Varje kompistext saknar en av punkterna, till exempel avslutningen. Lättare blad har meningsstarter: Det är bra att, Jag gillar och Jag önskar att. Grundblad: eleven skriver med egna ord. På båda skriver skribenten sist Det här ändrar jag. Svårare blad: eleven går igenom två texter och jämför dem.',
      },
    },
    // ── Sagor, myter och dikter ─────────────────────────────────────────────────────────────────────────────────
    '3:folk-tale-features': {
      title: 'Folksagans kännetecken',
      objective: 'Eleverna läser en folksaga och letar efter sagans kännetecken: en början som Det var en gång, trolldom, något som händer tre gånger, gott mot ont och ett lyckligt slut. De stryker under med färgen vid kännetecknets tecken.',
      routine: 'Dag 1: Berätta att folksagor berättades muntligt i hundratals år innan någon skrev ner dem. Berätta eller läs en känd saga, till exempel Bockarna Bruse, och låt barnen räcka upp handen varje gång de hör något som bara finns i sagor. Samla det på tavlan och ge det namn: tre av något, trolldom, gott mot ont. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna tror att allt som är påhittat är en saga och räknar talande djur i en vanlig barnbok som folksaga. Kännetecknet tre av något missas när det är tre försök i stället för tre saker. Andra stryker under hela sidor i stället för de ord som visar kännetecknet.',
        words: 'Säg: ”Hur börjar sagan? Och hur slutar den – är det ett typiskt sagoslut?” ”Hur många gånger försöker han? Är det ett kännetecken?” ”Vem är god och vem är ond här? Vem vinner till slut?”',
        watch: 'Bladet har en folksaga, till exempel Bordet duka dig eller De tre fjädrarna. Lättare blad: eleven letar efter tre kännetecken: början med Det var en gång, trolldom och lyckligt slut. Grundblad: också något det finns tre av och gott och ont. Svårare blad: eleven läser båda sagorna och skriver vad som är olika. Varje kännetecken har ett eget tecken och en egen färg.',
      },
    },
    '3:tales-from-around-the-world': {
      title: 'Sagor från olika delar av världen',
      objective: 'Eleverna jämför Askungen med sagan om Rodopis från Egypten, som är mycket äldre men har en liknande handling. I ett diagram visar de vad som bara finns i den ena sagan och vad som finns i båda.',
      routine: 'Dag 1: Fråga vad barnen redan vet om Askungen och skriv det på tavlan. Läs sagan om Rodopis högt och låt barnen räcka upp handen när de hör något som också finns i Askungen. Rita två cirklar som går in i varandra på tavlan och visa var det som är likt och olikt ska stå. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna skriver det som är likt i den ena cirkeln i stället för i mitten där cirklarna möts. Andra fastnar för småsaker, att skorna har olika färg, och missar det stora som är likt: en flicka som andra är elaka mot, en sko som bara passar henne och ett sökande i hela landet. Många tror att Askungen är den första sagan av det slaget.',
        words: 'Säg: ”Finns det här i båda sagorna? Då ska det stå i mitten.” ”Vad är det viktigaste som händer i båda?” ”Sagan om Rodopis berättades redan för ungefär 2 000 år sedan. Vad tror du det betyder att samma saga finns i olika länder?”',
        watch: 'Alla nivåer har sagan om Askungen och sagan om Rodopis från Egypten, med en falk som tar hennes sko och en farao som hon gifter sig med. Lättare blad: eleven klipper ut färdiga meningar och klistrar dem på rätt plats i diagrammet. Grundblad: eleven skriver med egna ord. Svårare blad: eleven skriver också vilken saga hen tycker bäst om och varför.',
      },
    },
    '3:write-a-fairy-tale': {
      title: 'Skriva en egen saga',
      objective: 'Eleverna planerar och skriver en egen saga med en hjälte, en motståndare, en plats, ett magiskt föremål och tre försök. Sagan börjar och slutar som en riktig saga.',
      routine: 'Dag 1: Lägg fram bildkort med figurer, platser och föremål, eller rita dem på tavlan. Klassen väljer en hjälte, en motståndare och ett magiskt föremål och hittar tillsammans på tre försök där det tredje lyckas. Säg sagan muntligt med ett riktigt sagoslut. Dag 2: barnen planerar sin egen saga. Dag 3: de skriver den och läser den för en kompis.',
      note: {
        mistake: 'Eleverna planerar tre försök men skriver bara ett, eller låter hjälten lyckas redan första gången. Det magiska föremålet nämns i början och används sedan aldrig. Många slutar mitt i, när motståndaren är besegrad, utan att berätta hur det gick för hjälten sedan.',
        words: 'Säg: ”Vad händer första gången hjälten försöker? Varför går det inte?” ”När använder hjälten det magiska föremålet?” ”Hur slutar en saga? Välj ett av sagosluten på bladet.”',
        watch: 'Bladet har sagostarter och sagoslut att välja bland, till exempel Det var en gång … och Snipp, snapp, snut, så var sagan slut. Lättare blad: eleven ringar in en hjälte, en motståndare, en plats och ett magiskt föremål bland bilder och skriver de tre försöken. Grundblad: eleven planerar allt själv. Svårare blad: eleven skriver också en replik och en beskrivning av platsen. Sagan skrivs på nästa sida.',
      },
    },
    '3:norse-myths': {
      title: 'Nordiska myter: Tor, Oden och Loke',
      objective: 'Eleverna läser en nordisk myt och berättar vad den förklarar, till exempel varför det åskar. De beskriver gudarna Tor, Oden och Loke: vad de kan, vilka föremål de har och hur de är.',
      routine: 'Dag 1: Fråga hur människor förr kunde förklara åska, regnbågar eller årstider innan de visste hur det fungerar. Berätta kort om Tor och hammaren Mjölner, Oden som ser hela världen och Loke som kan förvandla sig. Barnen gör en rörelse för varje gud när du säger namnet. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna blandar ihop myt och saga och säger att myten bara är påhittad för att vara spännande. De missar att myten förklarar något, till exempel varför det åskar. Andra blandar ihop gudarna, till exempel att Oden har hammaren.',
        words: 'Säg: ”Vad förklarar myten?” ”Hur förklarar vi åska i dag? Hur förklarade människorna det förr?” ”Vilket föremål hör till Tor? Och vad kan Loke som ingen annan kan?”',
        watch: 'Bladet har en myt, till exempel Varför det åskar, och kort om Tor, Oden och Loke. Lättare blad: eleven skriver T, O eller L vid varje kort och kryssar i vad myten förklarar. Grundblad: eleven fyller i vad guden kan, ett föremål och en egenskap. Svårare blad: eleven skriver också en egen myt som förklarar något i naturen.',
      },
    },
    '3:poem-rhyme-simile-repetition': {
      title: 'Dikter: rim, rytm och bilder',
      objective: 'Eleverna läser dikter som rimmar och dikter som inte rimmar. De ringar in rimord, klappar rytmen och samtalar om vilken bild dikten ger dem, till exempel med en liknelse som vit som socker eller ord som upprepas som sakta, sakta.',
      routine: 'Dag 1: Läs en rimmad barnvisa högt och klappa rytmen tillsammans. Läs sedan en kort dikt utan rim och fråga om det fortfarande är en dikt. Barnen blundar medan du läser den igen och berättar för en kompis vad de såg framför sig. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna tror att en dikt måste rimma och säger att dikten utan rim inte är någon riktig dikt. Rimord letas efter bokstäverna i stället för ljudet, så att ord som slutar likadant i skrift men inte låter lika ringas in. Klappningen blir ett klapp per ord i stället för per stavelse.',
        words: 'Säg: ”Lyssna på slutet av orden. Låter de lika?” ”Klappa en gång för varje stavelse: snö-gub-be.” ”Vad såg du framför dig när jag läste? Vilka ord gav dig den bilden?”',
        watch: 'Bladet har dikter som rimmar, till exempel Musen och Snögubben, och dikter som inte rimmar, till exempel Snöflingan. Lättare blad: en dikt; eleven ringar in rimorden, klappar rad 1 och sätter ett streck för varje klapp, och ritar bilden. Grundblad: två dikter; eleven kryssar i vilken som rimmar och skriver vad som är likt och olikt. Svårare blad: eleven skriver vilken dikt hen tycker bäst om och varför.',
      },
    },
    '3:write-a-poem': {
      title: 'Skriva en egen dikt',
      objective: 'Eleverna skriver en egen dikt efter en mall: ett akrostikon med sitt namn, en femradig dikt om vintern eller en rimmad dikt på fyra rader. De läser upp dikten för klassen.',
      routine: 'Dag 1: Skriv ett ord uppifrån och ner på tavlan, till exempel VÅR, och skriv tillsammans en rad för varje bokstav. Visa sedan mallen för femradiga dikten och fyll den med klassens ord om snö. Läs båda dikterna högt i kör. Dag 2: barnen skriver sin egen dikt och läser upp den för klassen.',
      note: {
        mistake: 'I akrostikonet skriver eleverna bara ett ord på varje rad, ofta ett namn eller en sak, utan att raden säger något. I den femradiga dikten följs inte mallen, så att alla rader blir lika långa. Den som skriver rim väljer ibland ett rimord som inte passar innehållet bara för att det rimmar.',
        words: 'Säg: ”Raden ska börja med bokstaven, men den får säga något om dig.” ”Titta på mallen: hur många ord ska rad två ha?” ”Det rimmar, men passar det i dikten? Finns det ett annat rimord som säger det du menar?”',
        watch: 'Lättare blad: eleven skriver sitt namn uppifrån och ner och en rad som börjar med varje bokstav; exemplen på bladet är till exempel VÅR och SNÖ. Grundblad: en femradig dikt om vintern efter mallen, med vinterord i rutan. Svårare blad: en dikt på fyra rader där rad 1 och 2 rimmar och rad 3 och 4 rimmar, med rimord till hjälp.',
      },
    },
    '3:know-an-author': {
      title: 'Barnboksförfattare: Astrid Lindgren och Elsa Beskow',
      objective: 'Eleverna lär känna Astrid Lindgren och Elsa Beskow och några av deras böcker. De fyller i ett författarporträtt och visar på en tidslinje när författaren levde.',
      routine: 'Dag 1: Ta med böcker av Astrid Lindgren och Elsa Beskow, till exempel Pippi Långstrump och Tomtebobarnen. Läs en kort bit ur var och en och visa bilderna. Fråga vad som är likt och olikt: vem ritade bilderna, hur gamla är böckerna? Rita en tidslinje på tavlan och sätt ut barnens eget födelseår. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna tror att författarna lever i dag och att de har skrivit allt de har sett på film. Det är svårt att förstå att Elsa Beskow både skrev och målade bilderna i sina böcker. På tidslinjen sätts ofta bara ett streck för födelseåret i stället för hela livet.',
        words: 'Säg: ”När levde hon? Rita ett streck från året hon föddes till året hon dog.” ”Vem gjorde bilderna i boken? Vad kallas den som ritar bilderna?” ”Vilken bok av henne skulle du vilja läsa? Varför?”',
        watch: 'Bladet handlar om Astrid Lindgren eller Elsa Beskow. Lättare blad: eleven läser en faktaruta och skriver av fakta till författarporträttet. Grundblad: eleven letar fakta i en faktatext. Svårare blad: eleven läser om båda och jämför dem i en tabell. På alla nivåer ritar eleven på tidslinjen när författaren levde.',
      },
    },
    '3:comics-and-picture-books': {
      title: 'Serier och bilderböcker: ord och bild tillsammans',
      objective: 'Eleverna undersöker hur ord och bild berättar tillsammans i en serie. De skiljer på pratbubblor, tankebubblor och ljudord och gör en egen serie.',
      routine: 'Dag 1: Visa en sida ur en seriebok eller en bilderbok på tavlan. Fråga vad bilden berättar som orden inte säger. Peka på en pratbubbla och en tankebubbla och låt barnen säga skillnaden. Samla ljudord på tavlan och låt barnen säga dem med rätt röst. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna ser inte skillnad på pratbubbla och tankebubbla och skriver tankar som om personen säger dem högt. I den egna serien skrivs hela berättelsen i rutor under bilderna, så att bilderna inte behövs. Ljudord skrivs som vanliga ord i stället för stora och tydliga i bilden.',
        words: 'Säg: ”Säger hon det högt eller tänker hon det? Vilken bubbla ska det vara?” ”Vad visar bilden som du inte behöver skriva?” ”Hur låter det när han hoppar i vattnet? Skriv ljudet stort.”',
        watch: 'Bladet har en serie, till exempel Sixten badar med ljudorden VOFF och PLASK, och färger för pratbubblor, tankebubblor och ljudord. Lättare blad: eleven ringar in med rätt färg och skriver i de tomma bubblorna. Grundblad: eleven planerar och ritar en egen serie. Svårare blad: den egna serien ska ha en tankebubbla och ett ljudord.',
      },
    },
    // ── Stavning, ordbildning och ordval (sist i arbetsområdet) ─────────────────────────────────────────────────
    '3:och-or-att': {
      title: 'Och eller att?',
      objective: 'Eleverna skiljer på och och att, som båda kan låta som å när vi pratar. De testar genom att säga ska framför ordet efter luckan: låter det rätt, som ska baka, är det att; annars är det och.',
      routine: 'Dag 1: Säg två meningar högt med samma uttal, ”Vi åt glass å drack saft” och ”Det är roligt å måla”, och fråga om å:et är samma ord. Skriv dem på tavlan och gör ska-testet tillsammans: ska drack låter fel, ska måla låter rätt. Barnen säger fler meningar och resten av klassen testar. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna testar ordet före luckan i stället för ordet efter. Att skrivs gärna mellan två verb i en uppräkning, som ”sjöng att dansade”, eftersom ett verb kommer efter. Andra skriver och överallt, eftersom det är det ord de skriver oftast.',
        words: 'Säg: ”Titta på ordet efter luckan. Säg ska framför det.” ”Ska dansade, låter det rätt? Nej, då är det och.” ”Ska spela låter rätt. Då skriver du att, och spela står i grundform.” ”Står det redan ska eller vill före, som i Vi ska bada och fiska? Då räknar du upp två saker, och då är det och.”',
        watch: 'Testet står överst på alla nivåer. Lättare blad: eleven ringar in och eller att i åtta meningar med bild. Grundblad: eleven skriver ordet i rutan och ringar in verbet efter att. Svårare blad: en text, till exempel Utflykten, där fem ord är fel och ska strykas och skrivas rätt, och två egna meningar, en med och och en med att.',
      },
    },
    // ── Faktatexter och informationssökning ─────────────────────────────────────────────────────────────────────
    '3:answer-with-evidence': {
      title: 'Läsa och förstå en faktatext',
      objective: 'Eleverna läser en faktatext med rubrik och mellanrubriker och letar svar på frågor. För varje svar kryssar de i under vilken mellanrubrik de hittade det.',
      routine: 'Dag 1: Visa en uppslagssida ur en faktabok om ett djur. Läs bara rubrikerna högt och låt barnen gissa vad som står under varje. Ställ en fråga, till exempel vad djuret äter, och låt barnen säga under vilken rubrik de ska leta innan ni läser. Dag 2: bladet; faktatexten står på nästa sida och läses först.',
      note: {
        mistake: 'Eleverna läser hela texten från början varje gång de söker ett svar i stället för att gå till rätt mellanrubrik. Andra svarar med det de redan vet om djuret, inte med det som står i texten. Ord i fetstil hoppas över, fast texten ofta förklarar dem i meningen efter.',
        words: 'Säg: ”Frågan handlar om mat. Under vilken rubrik letar du?” ”Står det så i texten, eller är det något du vet sedan förut?” ”Ordet står i fetstil. Läs meningen efter, där förklaras det.”',
        watch: 'Faktatexten handlar om till exempel igelkotten eller ekorren, med mellanrubriker som Utseende och Föda. Lättare blad: eleven kryssar i rätt svar bland tre. Grundblad: eleven skriver svaren själv. Svårare blad: eleven förklarar också två fetstilta ord med egna ord, till exempel vinterdvala och däggdjur. På alla nivåer kryssar eleven i mellanrubriken där svaret stod.',
      },
    },
    '3:text-features-search-tools': {
      title: 'Hitta i en faktabok: innehållsförteckning och register',
      objective: 'Eleverna letar i en faktabok med innehållsförteckning och register och skriver på vilken sida svaret finns. De lär sig att man söker ett helt kapitel i innehållsförteckningen och ett enskilt ord i registret.',
      routine: 'Dag 1: Ta fram riktiga faktaböcker ur klassens bibliotek, en per par. Visa var innehållsförteckningen och registret finns och hur de är ordnade: kapitlen i bokens ordning, registret i bokstavsordning. Ge en uppgift i taget, till exempel hitta sidan om fåglar och hitta sidan om blåmesen, och låt paren tävla mot klockan om ni vill. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna letar efter ett enskilt djur i innehållsförteckningen och tror att det saknas i boken när det inte står där. Andra bläddrar sida för sida i stället för att använda någon av listorna. I registret söks ordet utan att eleven använder bokstavsordningen.',
        words: 'Säg: ”Söker du ett helt kapitel eller ett enda ord?” ”Blåmesen är ett ord. Var hittar du ord i bokstavsordning?” ”Vilken bokstav börjar ordet på? Gå direkt dit i registret.”',
        watch: 'Bladet har en påhittad faktabok, till exempel Faktaboken Djur i Sverige med kapitlen Däggdjur, Fåglar och Fiskar. Lättare blad: eleven använder bara innehållsförteckningen och skriver sidan där kapitlet börjar. Grundblad: eleven väljer innehållsförteckningen eller registret och kryssar i var hen letade. Svårare blad: eleven skriver också tre egna frågor som en kompis letar svar på.',
      },
    },
    '3:search-words': {
      title: 'Söka på nätet med bra sökord',
      objective: 'Eleverna väljer sökord till en fråga och letar i en träfflista efter den träff som bäst svarar på frågan. De förklarar varför de valde just den träffen.',
      routine: 'Dag 1: Skriv en fråga på tavlan, till exempel Vad äter en älg? Låt barnen föreslå sökord och sök tillsammans på klassens skärm med en söktjänst för barn. Jämför vad som händer när ni söker på ”stora djur i skogen” och på ”älg mat”. Titta på träfflistan och fråga vilken träff som är en butik, vilken som är en saga och vilken som har fakta. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna skriver hela frågan som sökord eller väljer ett så brett ord att träffarna handlar om något annat. I träfflistan väljer många den första träffen eller den som har mest färg, och läser inte vem som har skrivit sidan. Reklam och sagor väljs som fakta.',
        words: 'Säg: ”Vilka ord i frågan är viktigast? Stryk de andra.” ”Läs adressen och texten under rubriken. Vem har gjort sidan?” ”Svarar träffen på frågan, eller vill den sälja något?”',
        watch: 'Bladet har tre frågor, till exempel om en ekorre, en älg och en blåsippa, och en träfflista med fem träffar, A till E, till varje fråga. Lättare blad: eleven ringar in de bästa sökorden bland tre förslag. Grundblad: eleven skriver egna sökord och skriver varför träffen är bäst. Svårare blad: eleven jämför också två träffar och kryssar i den hen kan lita mest på.',
      },
    },
    '3:who-wrote-it-and-why': {
      title: 'Vem har skrivit texten och varför?',
      objective: 'Eleverna läser korta texter om samma sak från olika avsändare: en fabrik, en butik, en faktabok, en barnbok och en kompis. De tar ställning till vem som har skrivit, varför och om man kan lita på allt som står.',
      routine: 'Dag 1: Ta med en reklambroschyr, en sida ur en faktabok och en sagobok. Läs en mening ur var och en och fråga: vem har skrivit det här, och vad vill de att du ska göra? Skriv fyra syften på tavlan: sälja, informera, underhålla och säga vad man tycker. Barnen placerar texterna under rätt syfte. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna litar på allt som står i skrift, också reklamens ”den godaste glassen i hela världen”. En kompis åsikt uppfattas som fakta. Andra tror att man inte kan lita på något, också när en butik bara berättar var varan finns.',
        words: 'Säg: ”Vem tjänar på att du tror på den här texten?” ”Är det här något man kan ta reda på, eller är det vad någon tycker?” ”Vad berättar inte reklamen? Vad skulle du vilja veta innan du köper?”',
        watch: 'Texterna handlar om till exempel glass eller en cykel. Lättare blad: fyra texter; eleven ringar in vem som har skrivit och om man kan lita på allt. Grundblad: tre texter och också varför texten är skriven. Svårare blad: eleven skriver dessutom två saker som reklamen inte berättar, till exempel vad varan kostar.',
      },
    },
    '3:take-notes-and-sort': {
      title: 'Stödord: anteckna det viktigaste',
      objective: 'Eleverna läser en faktatext stycke för stycke och skriver två eller tre stödord för varje stycke i en tankekarta. Med hjälp av stödorden berättar de innehållet för en kompis.',
      routine: 'Dag 1: Läs ett kort stycke ur en faktabok högt två gånger. Den andra gången får barnen säga stopp när de hör ett ord som är viktigt. Skriv bara de orden på tavlan och dölj texten. En elev berättar stycket med hjälp av orden, och klassen hör att det räcker. Dag 2: bladet, och berättandet för en kompis som kryssar i.',
      note: {
        mistake: 'Eleverna skriver av hela meningar i stället för enstaka ord, eller väljer ord som inte bär innehållet, som ”är” och ”kan”. När de berättar läser de högt från papperet i stället för att titta upp och säga det med egna ord. Ett stycke glöms ofta bort helt.',
        words: 'Säg: ”Om du bara fick behålla tre ord från stycket, vilka skulle det vara?” ”Ett stödord är ett ord, inte en mening.” ”Titta på ordet, titta upp och berätta. Säg det med dina egna ord.”',
        watch: 'Faktatexten har tre stycken, till exempel om myror eller om grodor. Lättare blad: stödorden är understrukna i texten och eleven skriver in dem i tankekartan. Grundblad: eleven väljer själv två eller tre stödord för varje stycke. Svårare blad: eleven läser två texter om samma djur och skriver stödord för båda. Kompisen som lyssnar kryssar i om alla stycken kom med.',
      },
    },
    '3:maps-diagrams-photos': {
      title: 'Tabeller och diagram i faktatexter',
      objective: 'Eleverna hämtar fakta ur en text, en tabell och ett diagram om samma ämne. För varje fråga avgör de var svaret står och skriver det.',
      routine: 'Dag 1: Gör en enkel tabell på tavlan över klassens husdjur och ett stapeldiagram över samma sak. Ställ frågor som bara går att svara på med tabellen och andra som bara går att svara på med diagrammet. Fråga vad man ser snabbast i diagrammet och vad man ser bäst i tabellen. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna letar svaret i texten fast det bara står i tabellen. I diagrammet läser många av stapelns höjd fel eller räknar rutorna i stället för att läsa skalan. Frågor som ”hur många fler” besvaras med det ena talet i stället för skillnaden.',
        words: 'Säg: ”Var står det här, i texten, i tabellen eller i diagrammet?” ”Följ stapelns topp till siffran vid sidan.” ”Hur många fler: hur stor är skillnaden mellan staplarna?”',
        watch: 'Bladet handlar om fåglar på vintern: en text, en tabell med vikt och antal ägg, och ett diagram över fåglarna en klass såg vid fågelbordet. Lättare blad: eleven läser bara tabellen. Grundblad: eleven använder alla tre och kryssar i var svaret står. Svårare blad: eleven skriver också en mening till texten om något som diagrammet visar.',
      },
    },
    '3:write-a-fact-text': {
      title: 'Skriva en faktatext med egna ord',
      objective: 'Eleverna skriver en faktatext om ett djur med rubrik, inledning, tre stycken under mellanrubriker och en bild med bildtext. De skriver med egna ord och använder ämnesord.',
      routine: 'Dag 1: Barnen väljer djur och samlar fakta i böcker eller på en sida du har valt, med stödord under tre rubriker. Dag 2: skriv tillsammans en inledning om ett annat djur på tavlan och visa hur ett stödord blir en hel mening med egna ord. Barnen börjar skriva sin text. Dag 3: de skriver klart, ritar bilden och skriver bildtexten.',
      note: {
        mistake: 'Eleverna skriver av meningar ordagrant ur boken, med ord de inte själva förstår. Under en mellanrubrik hamnar fakta som hör till en annan, till exempel mat under Utseende. Bildtexten blir bara djurets namn och säger inget om bilden.',
        words: 'Säg: ”Stäng boken. Säg vad du vet med dina egna ord, skriv sedan.” ”Handlar den här meningen om utseendet? Var hör den hemma?” ”Vad visar din bild? Skriv det i bildtexten.”',
        watch: 'Bladet har fyra djur att välja bland, till exempel igelkott, ekorre, räv och älg, och en Kom ihåg-ruta med egna ord, ämnesord och stor bokstav och punkt. Lättare blad har mellanrubrikerna färdiga: Utseende, Föda och Var den lever. Grundblad: eleven skriver egna mellanrubriker. Svårare blad: eleven skriver också var hen hittade fakta på raden Källa.',
      },
    },
    // ── Skiljetecken och stavning ───────────────────────────────────────────────────────────────────────────────
    '3:end-marks-own-texts': {
      title: 'Punkt, frågetecken och utropstecken i egna texter',
      objective: 'Eleverna avgör var meningarna slutar i en text utan skiljetecken. De sätter punkt, frågetecken eller utropstecken och stor bokstav och skriver egna meningar med varje tecken.',
      routine: 'Dag 1: Läs en text högt helt utan pauser, så att den blir svår att förstå. Läs den igen och låt barnen klappa när de hör att en mening tar slut. Visa ett tecken i taget och säg en mening på tre sätt: som ett påstående, en fråga och ett utrop. Barnen visar med handen vilket tecken det ska vara. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna sätter punkt i slutet av raden i stället för där meningen slutar. Frågetecken missas när frågan inte börjar med ett frågeord, som i ”Är vattnet kallt”. Andra sätter punkten men glömmer stor bokstav på nästa mening.',
        words: 'Säg: ”Läs högt. Var vilar rösten? Där slutar meningen.” ”Är det en fråga? Går rösten upp?” ”Efter punkten börjar en ny mening. Hur börjar en mening?”',
        watch: 'Bladet har en berättelse, till exempel Snödagen eller Stranden. Lättare blad: sex meningar; eleven ringar in bokstaven som ska bli stor och skriver tecknet i rutan. Grundblad: hela texten utan tecken; eleven sätter ut stor bokstav och tecken med färg. Svårare blad: också kommatecken i en uppräkning. Alla skriver tre egna meningar, en med varje tecken.',
      },
    },
    '3:commas-in-lists': {
      title: 'Kommatecken i uppräkningar',
      objective: 'Eleverna sätter kommatecken mellan sakerna i en uppräkning och lär sig att det inte står något kommatecken före och. De skriver en egen mening om vad de packar i ryggsäcken.',
      routine: 'Dag 1: Ta fram en ryggsäck och fyra saker. Barnen packar en sak i taget och säger meningen: I ryggsäcken har jag en bok, ett äpple, en mössa och en kopp. Skriv meningen på tavlan och låt en elev knacka i bänken där kommatecknen ska vara. Stanna vid och och fråga om det ska vara komma där. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna sätter kommatecken också före och, som man gör i engelska. Andra sätter komma efter varje ord, också inne i en sak som ”en gammal hatt”. I uppräkningar med namn eller verb glömmer många att det är en uppräkning.',
        words: 'Säg: ”Hur många saker räknar du upp? Sätt komma mellan dem.” ”Här står och. Behövs det något komma då?” ”En gammal hatt är en sak. Ska det vara komma mitt i den?”',
        watch: 'Regeln och exemplet står överst. Lättare blad: fem korta meningar med bilder. Grundblad: längre uppräkningar, till exempel ämnen, namn och städer. Svårare blad: en text, till exempel Utflykten, där två kommatecken fattas och ett står före och. Alla packar ryggsäcken i en mening med fyra saker från bilderna.',
      },
    },
    '3:capital-or-small-letter': {
      title: 'Stor eller liten bokstav? Namn, dagar och månader',
      objective: 'Eleverna lär sig att namn på personer, platser och gator skrivs med stor bokstav, men veckodagar, månader och högtider med liten. De sorterar ord och skriver meningar rätt.',
      routine: 'Dag 1: Skriv två rubriker på tavlan, Stor bokstav och Liten bokstav. Barnen säger sitt namn, sin gata och sin födelsedagsmånad, och du skriver dem under rätt rubrik. Fråga varför Saga och Storgatan får stor bokstav men maj och fredag inte får det. Avsluta med högtiderna jul, påsk och midsommar. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna skriver veckodagar och månader med stor bokstav, som i engelska. Namn på sjöar och länder, som Vänern och Norge, skrivs med liten bokstav eftersom de inte uppfattas som namn. Högtider som jul och midsommar får ofta stor bokstav.',
        words: 'Säg: ”Är det ett namn på en person, en plats eller en gata? Då stor bokstav.” ”Fredag är en dag som kommer varje vecka. Liten bokstav.” ”Vänern är namnet på en sjö. Vad betyder det för första bokstaven?”',
        watch: 'Regeln står överst med exempel. Lättare blad: åtta ord skrivna med versaler att sortera och tre meningar att skriva rätt. Grundblad: sexton ord och två meningar. Svårare blad: eleven skriver också en inbjudan rätt, till exempel med Storgatan, Lund och lördag. Orden står i versaler, så eleven måste själv bestämma storleken på varje bokstav.',
      },
    },
    '3:spell-common-words': {
      title: 'Stava vanliga ord rätt',
      objective: 'Eleverna övar stavningen av vanliga ord som de själva ofta skriver, till exempel någon, också, mycket, själv och därför, med stegen titta, säg, täck över, skriv och kontrollera.',
      routine: 'Dag 1: Visa de fem stegen på tavlan med ett ord, till exempel också: titta på ordet, säg det, täck över det, skriv det och jämför. Peka ut det svåra stället i ordet, att också stavas med ck fast man säger oxå. Barnen gör stegen i luften med fingret med tre ord till. Dag 2: bladet; du läser meningarna högt och eleverna skriver ordet som fattas.',
      note: {
        mistake: 'Eleverna skriver av ordet direkt utan att täcka över det, och då övar de ingenting. Många stavar som de säger: oxå, mycke, nogon, sjelv. Andra kontrollerar inte bokstav för bokstav utan bara att ordet ungefär liknar.',
        words: 'Säg: ”Täck över ordet innan du skriver. Kan du se det inuti huvudet?” ”Var är det svåra stället i ordet? Ringa in det.” ”Jämför bokstav för bokstav med ordet i listan.”',
        watch: 'Bladet har en ordlista och fem meningar som du läser upp; eleven vänder på första sidan och skriver ordet som fattas. Lättare blad har tio ord, Grundblad tjugo. Svårare blad: tio ord, meningarna och en text med sex felstavade ord, till exempel mycke och oxå, som eleven ringar in och skriver rätt.',
      },
    },
    '3:words-that-sound-alike': {
      title: 'Ord som låter lika: jul och hjul',
      objective: 'Eleverna skiljer på ord som låter lika men stavas olika och betyder olika saker: jul och hjul, kål och kol, jord och gjord, jag och ja. De väljer rätt ord efter vad meningen handlar om.',
      routine: 'Dag 1: Säg ett ord, till exempel jul, och låt barnen rita det de tänker på. Visa sedan att hjul låter likadant. Skriv orden parvis på tavlan och ringa in bokstaven som skiljer dem. Säg meningar högt, till exempel Bilen har fyra …, och låt barnen peka på rätt ord. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna väljer det ord de skriver oftast, så att jag står där det ska vara ja. Den stumma bokstaven glöms bort i gjord och hjul. Andra blandar ihop kål och kol, eftersom o i kol låter som å.',
        words: 'Säg: ”Vad handlar meningen om? En högtid eller något som snurrar?” ”Gjord: något som har gjorts. Vilken bokstav hörs inte?” ”Kan du byta ordet mot jag eller mot ja tack? Vilket passar?”',
        watch: 'Ordparen står överst på alla nivåer. Lättare blad: eleven ringar in ordet som passar till två bilder och rätt ord i sex meningar. Grundblad: tio meningar. Svårare blad: ett ord i varje mening är fel och ska strykas och skrivas rätt. Alla skriver en egen mening med gjord eller hjul.',
      },
    },
    '3:dictionary-glossary': {
      title: 'Slå upp ord i en ordlista',
      objective: 'Eleverna ordnar ord i bokstavsordning efter första, andra och tredje bokstaven och använder kolumnorden överst på sidan. De slår upp ord i en ordlista för att se hur de stavas.',
      routine: 'Dag 1: Fyra barn får var sitt ordkort och ställer sig i bokstavsordning framför klassen; ta sedan kort där första bokstaven är densamma, som stad, sten och stor, så att de måste titta på nästa bokstav. Visa en sida ur en riktig ordlista och peka på orden överst. Dag 2: bladet med bladets ordlista.',
      note: {
        mistake: 'Eleverna ordnar bara efter första bokstaven och lägger resten i slumpvis ordning. Å, ä och ö sätts först eller mitt i alfabetet i stället för sist. Kolumnorden överst används inte, så eleven bläddrar igenom hela listan.',
        words: 'Säg: ”Första bokstaven är densamma. Titta på nästa.” ”Var kommer å, ä och ö i alfabetet?” ”Kolumnorden är hamn och humla. Kommer hjälm mellan dem?”',
        watch: 'Ordlistan står på bladet, till exempel med kolumnorden hamn och humla. Lättare blad: ordning efter första och andra bokstaven, till exempel bil och båt, ord som skulle stå på sidan och fyra ord att slå upp. Grundblad: också ord som ordnas efter tredje bokstaven. Svårare blad: tredje bokstaven och en text med fem felstavade ord, till exempel jelm och homla, som eleven slår upp och rättar.',
      },
    },
    // ── Muntliga presentationer och samtal ──────────────────────────────────────────────────────────────────────
    '3:opinion-and-reason-in-talk': {
      title: 'Åsikt och skäl i samtal',
      objective: 'Eleverna samtalar i grupp om en elevnära fråga. De säger vad de tycker och varför, lyssnar på de andra och håller med, säger emot eller ber någon förklara.',
      routine: 'Dag 1: Ställ en fråga, till exempel Ska man få ha med sig leksaker till skolan? Barnen ställer sig vid ena väggen om de tycker ja och vid andra om de tycker nej. Två och två säger de sitt skäl med Jag tycker att … eftersom … Skriv samtalsfraserna från bladet på tavlan. Dag 2: samtal i grupper om fyra med bladet.',
      note: {
        mistake: 'Eleverna säger bara ”Jag tycker att det är bra” utan något skäl. Ett skäl för den andra sidan uppfattas som att byta åsikt. I samtalet väntar många bara på sin tur och svarar inte på det kompisen just sa.',
        words: 'Säg: ”Varför tycker du det? Börja med eftersom.” ”Håller du med Ella? Säg Jag håller med dig eftersom …” ”Vad skulle någon som tycker tvärtom säga? Du behöver inte hålla med för att förstå det.”',
        watch: 'Bladet har en fråga, till exempel om leksaker i skolan eller om längre rast, och fem samtalsfraser att kryssa i efter samtalet. Lättare blad: eleven ringar in om sex skäl är för eller emot och skriver sin åsikt med ett skäl. Grundblad: eleven skriver sin åsikt före samtalet och skäl som hen hör under samtalet. Svårare blad: eleven skriver också ett skäl för den andra sidan.',
      },
    },
    '3:ask-and-summarize': {
      title: 'Lyssna aktivt och återberätta',
      objective: 'Eleverna lyssnar på en text som läraren läser och skriver stödord medan de lyssnar. Med hjälp av stödorden återberättar de det viktigaste för en kompis.',
      routine: 'Dag 1: Läs en kort nyhet eller händelse högt utan att visa texten. Barnen får bara skriva ett ord på en lapp medan du läser. Efteråt berättar några vad texten handlade om med hjälp av sitt ord, och klassen hör vad som kom med och vad som saknades. Dag 2: bladet; texten står på bladets sista sida och läses av dig.',
      note: {
        mistake: 'Eleverna försöker skriva ner allt och missar resten av texten medan de skriver. Andra skriver ingenting och litar på minnet. När de återberättar börjar de med en detalj i slutet i stället för det viktigaste, eller berättar om något de själva tänkte på.',
        words: 'Säg: ”Skriv bara ett eller två ord, sedan lyssnar du igen.” ”Vem eller vad handlade det om? Var var det?” ”Vad är det allra viktigaste? Börja med det.”',
        watch: 'Du läser en berättelse, till exempel Måsen och våfflan, eller en faktatext, till exempel Pingvinen; texten står på bladet bara för dig. Rutorna heter Vem eller vad, Var, Vad hände eller vad fick jag veta och Det viktigaste. Lättare blad: eleven ringar också in rätt bild till tre frågor. Grundblad: bara stödorden. Svårare blad: eleven återberättar dessutom med tre meningar.',
      },
    },
    '3:give-and-follow-directions': {
      title: 'Vägbeskrivning: ge och ta emot instruktioner',
      objective: 'Eleverna följer muntliga och skrivna vägbeskrivningar på en karta med rakt fram, sväng till höger och vänster, vid korsningen och förbi. De ger själva en vägbeskrivning till en kompis.',
      routine: 'Dag 1: Gör en enkel stadskarta på golvet med stolar eller tejp: en skola, en park, ett bibliotek och en affär. En elev går och resten av klassen ger instruktioner, en i taget. Stanna efter varje sväng och fråga åt vilket håll eleven nu är vänd. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna tänker på höger och vänster på papperet i stället för åt det håll personen går, särskilt efter en sväng. Andra räknar inte korsningarna och svänger vid fel. I sina egna beskrivningar glömmer många att säga var man ska stanna.',
        words: 'Säg: ”Ställ dig i personens ställe. Vart pekar näsan nu?” ”Vid den andra korsningen: räkna dem med fingret.” ”Hur vet din kompis att hen är framme? Säg var hen ska stanna.”',
        watch: 'Kartan har start, en bro, en affär, en park, en skola och ett bibliotek, och man börjar uppåt på kartan. Lättare blad: tre korta vägbeskrivningar. Grundblad: längre beskrivningar med flera svängar. Svårare blad: två beskrivningar och en egen vägbeskrivning från start till skolan som eleven läser för en kompis.',
      },
    },
    '3:short-talk': {
      title: 'Förbereda en presentation med stödord och bild',
      objective: 'Eleverna väljer ett ämne, samlar fakta och skriver stödord på tre kort: inledning, innehåll och avslutning. De väljer en bild eller en sak att visa och övar presentationen högt.',
      routine: 'Dag 1: Håll själv en kort presentation om något du tycker om, med tre kort i handen och en sak att visa. Fråga barnen vad som stod på korten och visa dem: bara några ord på varje. Barnen väljer ämne och samlar fakta. Dag 2: bladet, korten klipps ut och eleven övar högt med en kompis.',
      note: {
        mistake: 'Eleverna skriver hela meningar på korten och läser sedan upp dem utan att titta på publiken. Avslutningen glöms bort, så att presentationen bara slutar. Andra väljer ett ämne som är för stort, som ”djur”, och hinner inte säga något om det.',
        words: 'Säg: ”Bara stödord på kortet, inga hela meningar.” ”Hur vet publiken att du är klar? Vad säger du sist?” ”Djur är ett stort ämne. Vilket djur?”',
        watch: 'Alla nivåer har tre kort att klippa ut, en ruta för bilden och en lista att kryssa i: övat högt, tittar på publiken, pratar högt och tydligt. Lättare blad har ämnet färdigt, till exempel Mitt favoritdjur, och frågor för innehållskortet. Grundblad: eleven väljer ämne själv. Svårare blad: eleven gör också en bild i ett bildspel på datorn.',
      },
    },
    '3:feedback-on-a-talk': {
      title: 'Hålla presentationen: röst, blick och kroppsspråk',
      objective: 'Eleverna håller sin presentation för klassen och tänker på röst, blick och kropp. De som lyssnar fyller i ett lyssnarkort, och den som presenterade bedömer sig själv.',
      routine: 'Dag 1: Visa en presentation två gånger, först med låg röst, blicken i papperet och vickande ben, sedan tvärtom. Barnen säger vad som var skillnaden, och ni går igenom lyssnarkortets fyra punkter. Dag 2 och 3: presentationerna, några varje dag. Dra namnlappar så att varje elev lyssnar extra på en kompis; efter den presentationen fyller lyssnaren i kortet, ställer en fråga och visar kortet för den som presenterade. Den som presenterade fyller i sin egen bedömning.',
      note: {
        mistake: 'Lyssnarna kryssar ja på allt för att vara snälla, eller fyller i kortet medan kompisen pratar och missar presentationen. Den som presenterar läser från korten och tittar inte upp. I självbedömningen sätter många samma kryss som kompisarna utan att tänka själva.',
        words: 'Säg: ”Lyssna först, kryssa efteråt.” ”Inte än är inget fel. Det säger vad hen kan öva på.” ”Hur tyckte du själv att det gick med blicken? Vad märkte du?”',
        watch: 'Lyssnarkortet har Röst, Blick, Kropp och Stödord och bild, med Ja, Nästan och Inte än; självbedömningen har samma fyra rader. Lättare blad: eleven ritar en stjärna om hen lärde sig något nytt. Grundblad: eleven skriver vad som var bra och en fråga. Svårare blad: eleven jämför med kompisarnas lyssnarkort och skriver vad hen tar med sig till nästa gång.',
      },
    },
    '3:tone-and-body-language': {
      title: 'Samma mening på olika sätt: tonfall och kroppsspråk',
      objective: 'Eleverna säger samma korta mening med olika känslor, som glad, arg, rädd och förvånad. De samtalar om hur meningen betyder olika saker beroende på tonfall och kroppsspråk.',
      routine: 'Dag 1: Säg ”Kom hit.” på fyra sätt: med glad, arg, trött och rädd röst, och låt barnen gissa känslan. Fråga vad du ville när du sa den på varje sätt. Barnen provar själva med ”Jaha.” två och två, en säger och en gissar. Dag 2: bladet med korten; klassen gissar känslan.',
      note: {
        mistake: 'Eleverna ändrar bara ljudstyrkan, så att arg blir högt och ledsen blir tyst, och använder varken ansiktet eller kroppen. Den som gissar tittar inte på den som pratar. När de skriver vad meningen betydde skriver många bara känslan i stället för vad personen ville säga.',
        words: 'Säg: ”Hur ser ditt ansikte ut när du är förvånad? Säg det med ansiktet också.” ”Titta på din kompis när hen säger det. Vad ser du?” ”Hen var arg. Men vad ville hen att den andra skulle förstå?”',
        watch: 'Bladet har meningskort, till exempel Kom hit., Vad gör du? och Det var ju bra., och känslokort, till exempel ledsen, trött och förvånad. Lättare blad: tre meningskort och tre känslokort. Grundblad: sex av varje. Svårare blad: eleven förklarar också hur samma mening kan betyda olika saker. Alla ritar ansiktet och skriver vad meningen betydde.',
      },
    },
    // ── Texter för olika mottagare ──────────────────────────────────────────────────────────────────────────────
    '3:write-a-letter-or-invitation': {
      title: 'Skriva ett brev eller en inbjudan',
      objective: 'Eleverna skriver ett brev eller en inbjudan med datum, hälsning, innehåll och avslutning. De väljer hälsning och ord efter vem som ska få texten: en kompis, mormor eller rektorn.',
      routine: 'Dag 1: Läs upp två korta inbjudningar till klassens vårfest, den ena till en kompis och den andra till rektorn. Fråga vad som är olika: hälsningen, orden, avslutningen. Gör en lista på tavlan med vad en inbjudan måste säga: vad, när och var. Dag 2: bladet.',
      note: {
        mistake: 'Inbjudan saknar något av vad, när eller var, ofta tiden. Eleverna skriver till rektorn på samma sätt som till en kompis, med ”Tja” eller många kramar. Datum, hälsning och namn glöms bort, så att texten inte ser ut som ett brev.',
        words: 'Säg: ”Kan gästen komma om hen bara läser din inbjudan? Vet hen när och var?” ”Vem skriver du till? Passar Många kramar till rektorn?” ”Vem är brevet från? Skriv ditt namn sist.”',
        watch: 'Bladet har hälsningar (Hej, Kära) och avslutningar (Hälsningar, Många kramar) att välja bland. Lättare blad: en inbjudan med vad, när och var, till exempel till eget kalas, och eleven väljer mottagare. Grundblad: ett brev med meningsstarter, till exempel till mormor. Svårare blad: samma inbjudan till klassens vårfest till två olika mottagare, med olika hälsning, ord och avslutning.',
      },
    },
    '3:book-review': {
      title: 'Tipsa om en bok: en bokrecension',
      objective: 'Eleverna skriver en kort recension av en bok de har läst: vad den handlar om utan att avslöja slutet, vad de tyckte och varför och vem de tipsar om boken. De sätter betyg med stjärnor och ritar framsidan.',
      routine: 'Dag 1: Tipsa själv om en bok på en minut och avslöja med flit slutet. Fråga barnen hur det kändes att få veta slutet. Tipsa sedan om en annan bok utan att avslöja det. Gör en lista på tavlan med vad ett boktips ska ha med. Dag 2: bladet, och några läser sitt tips för klassen.',
      note: {
        mistake: 'Eleverna återberättar hela boken, slutet också. Omdömet blir ”Den var bra” utan något skäl. Andra glömmer titeln och författaren, så att den som vill låna boken inte kan hitta den.',
        words: 'Säg: ”Berätta så att din kompis blir nyfiken, men avslöja inte slutet.” ”Vad var det som gjorde boken bra? Ge ett exempel.” ”Vem skulle tycka om boken? Någon som gillar spänning eller djur?”',
        watch: 'Bladet tipsar om en berättelse eller om en faktabok; för en faktabok skriver eleven vad man kan lära sig. Lättare blad har meningsstarter, till exempel Boken handlar om och Jag tipsar. Grundblad har rubriker i stället. Svårare blad: eleven jämför också med en annan bok, till exempel av samma författare eller om samma ämne, och skriver vad som är likt och olikt.',
      },
    },
    '3:write-on-a-computer': {
      title: 'Skriva och redigera på dator',
      objective: 'Eleverna skriver en text på dator eller surfplatta och använder skift, mellanslag, retur, backsteg och spara. De rättar fel och flyttar en mening så att texten blir bättre.',
      routine: 'Dag 1: Visa på klassens skärm hur du skriver en mening: skift för stor bokstav, mellanslag mellan orden, retur för ny rad. Gör med flit ett fel och sudda det. Markera en mening och flytta den. Barnen pekar på tangenterna på en utskriven tangentbordsbild. Dag 2: barnen skriver på datorn med bladet bredvid.',
      note: {
        mistake: 'Eleverna trycker caps lock i stället för skift och skriver sedan allt med versaler. De trycker retur i slutet av varje rad fast meningen fortsätter. Många glömmer att spara och förlorar texten.',
        words: 'Säg: ”Håll in skift och tryck på bokstaven, släpp sedan.” ”Retur gör en ny rad. Behövs det här, eller fortsätter meningen?” ”Har du sparat? Spara innan du stänger.”',
        watch: 'Alla nivåer har en ruta med tangenterna och en lista att bocka av. Lättare blad: eleven skriver av tre meningar, till exempel om ekorren. Grundblad: eleven skriver av en kort text och rättar fem fel. Svårare blad: eleven skriver en egen text, till exempel om något hen har gjort eller om ett djur, och flyttar sedan en mening.',
      },
    },
    '3:final-copy': {
      title: 'Handstil: läsligt och jämnt',
      objective: 'Eleverna skriver av en kort text som renskrift med läslig och jämn handstil: bokstäverna står på linjen, är lika stora och har mellanrum mellan orden. De bedömer själva hur det blev.',
      routine: 'Dag 1: Skriv samma mening två gånger på tavlan, en gång slarvigt och en gång jämnt. Barnen säger vad som skiljer dem och ni gör de tre punkterna från bladet till en lista. Barnen skriver meningen själva och ringar in sin bästa bokstav. Dag 2: bladet, i lugn och ro.',
      note: {
        mistake: 'Eleverna skriver fort för att bli klara och bokstäverna hoppar över och under linjen. Mellanrummen mellan orden blir olika stora eller försvinner. När de kryssar i bedömningen kryssar många ja på allt utan att titta på sin text.',
        words: 'Säg: ”Skriv långsamt. Det här är en renskrift, den ska vara fin.” ”Lägg ett finger efter varje ord innan du skriver nästa.” ”Titta på din text innan du kryssar. Står alla bokstäver på linjen?”',
        watch: 'Lättare blad: eleven skriver av en dikt, till exempel Höstvind, på stödlinjer. Grundblad: samma dikt på vanliga linjer. Svårare blad: eleven skriver av sin egen berättelse eller faktatext som renskrift; den ska vara färdig och rättad innan. Alla kryssar i tre punkter: på linjen, lika stora och mellanrum mellan orden.',
      },
    },
    '3:make-a-poster': {
      title: 'Göra en affisch med ord och bild',
      objective: 'Eleverna gör en informationsaffisch om ett ämne med rubrik, två bilder med bildtext, tre korta faktarutor och en fråga till läsaren. De kontrollerar att ord och bild hör ihop och syns på avstånd.',
      routine: 'Dag 1: Sätt upp två affischer från skolan och låt barnen titta på dem från andra sidan rummet. Vilken syns bäst? Varför? Gå igenom vad affischen har: rubrik, bilder, korta texter. Barnen väljer ämne och samlar tre fakta. Dag 2: bladet, och färdiga affischer sätts upp och läses på avstånd.',
      note: {
        mistake: 'Eleverna skriver långa meningar i faktarutorna, så att ingen orkar läsa. Rubriken blir liten och syns inte på avstånd. Bildtexten säger något annat än det som syns på bilden.',
        words: 'Säg: ”Ställ dig långt bort. Kan du läsa rubriken?” ”Kan du säga samma sak med färre ord?” ”Titta på bilden och bildtexten. Hör de ihop?”',
        watch: 'Bladet föreslår två ämnen, till exempel igelkotten eller skatan, eller ett eget ämne, och alla nivåer har samma fyra kontrollfrågor; Svårare blad har en femte: Har jag sparat affischen på datorn? Lättare blad: affischen är färdigritad med rutor för rubrik, bilder, fakta och fråga. Grundblad: eleven planerar och ritar rutorna själv. Svårare blad: eleven skissar affischen och gör den sedan på datorn.',
      },
    },
    '3:write-for-a-reader': {
      title: 'Tänk på mottagaren när du skriver på nätet',
      objective: 'Eleverna läser meddelanden från en klassblogg och en klasschatt och avgör om de är vänliga och tydliga, kan missförstås eller är sårande. De skriver om meddelanden så att de blir vänliga och tydliga.',
      routine: 'Dag 1: Säg ”Haha, din teckning!” på två sätt, med ett leende och med ett hånfullt tonfall. Skriv sedan meningen på tavlan och fråga hur den som läser den vet vilket du menade. Samtala om vad som försvinner när vi skriver: rösten och ansiktet. Skriv om meningen tillsammans så att den bara kan förstås på ett sätt. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna tycker att ett meddelande är okej om de själva menade väl, och ser inte hur det kan läsas. Korta svar som ”Jaha.” bedöms som vänliga. När de skriver om ett sårande meddelande tar många bort det elaka men skriver inget vänligt i stället.',
        words: 'Säg: ”Tänk dig att du får det här. Hur känns det?” ”Den som läser ser inte ditt ansikte. Hur kan hen veta att du skämtade?” ”Säg något som är sant och snällt, till exempel vad du gillade.”',
        watch: 'Alla nivåer har meddelanden att kryssa i under vänligt och tydligt, kan missförstås eller sårande, till exempel Haha, din teckning! och Tack för att du hjälpte mig med läxan i dag. Lättare blad: fyra meddelanden och två att skriva om. Grundblad: sex meddelanden och två att skriva om. Svårare blad: eleven skriver om ett meddelande och skriver en egen kommentar till en kompis text på klassbloggen.',
      },
    },
  },
};
