'use strict';
/**
 * Lärarkommentarer, svenska, ämnet svenska i åk 2: de 42 lektionerna i Stage F-4 (Daily Teaching System) som fyller
 * läsåret: långa och korta vokaler och dubbelteckning, läsfixarna, ng-, sj-, tj- och j-ljudet, samtal och presentation,
 * berättande text, faktatexter och instruktioner, och de lektioner som läggs sist i de tre arbetsområden som redan
 * fanns (skiljetecken och namn, bestämd form och jämförande adjektiv, ord med två betydelser). Skrivna utifrån vad de
 * svenska bladen på varje nivå TRYCKER (batch SV-2a G2-703 till G2-724, batch SV-2b G2-725 till G2-741, och de äldre
 * typerna G1-311, G2-342 och G2-343, renderade och lästa) och utifrån vad verktygen verkligen gör (mini tools/<key>.js,
 * bara det som alla lärare kan använda). Tilltal: du. Ingen översättning av de engelska eller tyska kommentarerna.
 * Lättare blad, Grundblad och Svårare blad är bladets nivå 1, 2 och 3.
 * `node scripts/units/notes/apply.js` för in filen i frontend/content/units/points/sv.json.
 */
module.exports = {
  loc: 'sv',
  points: {
    // ── Långa och korta vokaler och dubbelteckning ────────────────────────────────────────────────────────────────
    '2:short-or-long-vowel': {
      title: 'Lång eller kort vokal? Lyssna och markera',
      objective: 'Eleverna säger orden högt, lyssnar på den första vokalen och sätter ett streck under den om den är lång och en prick under den om den är kort. Sedan skriver de ordet i rutan Lång vokal eller Kort vokal.',
      routine: 'Dag 1: Gummibandet: säg tåg och dra isär ett gummiband medan vokalen låter, säg hatt och knäpp bandet kort. Barnen gör samma rörelse i luften till ord du säger: sol, buss, lök, säck, ros, kopp. Skriv två ord på tavlan, säl och säck, och visa streck och prick under vokalen. Dag 2: bladet, där ni säger orden högt tillsammans innan någon markerar.',
      note: {
        mistake: 'Eleverna tittar på bokstaven i stället för att lyssna: ä är för dem alltid kort eller alltid lång, och sedan blir säl och säck likadana. Andra markerar alla vokaler i ett tvåstavigt ord, fast bladet frågar efter den första. Många sätter strecket och pricken över vokalen, som de har sett med prickar över ä och ö.',
        words: 'Säg: ”Säg ordet långsamt. Kan du dra ut vokalen, tååååg? Då är den lång.” ”Hör du att vokalen tar slut fort, hatt? Då är den kort och får en prick.” Vid tvåstaviga ord: ”Vi lyssnar bara på den första vokalen: vaaante eller vante?”',
        watch: 'Lättare blad har åtta enstaviga bildord, till exempel hatt, kopp, tåg, lök, säck och säl. Grundblad har tio bildord med en och två stavelser, till exempel vante, buss, räv, pumpa och duva. Svårare blad har ord utan bild som eleven läser själv, till exempel åka, läsa, vit, ramla, nalle och hoppa. Markeringen görs under vokalen; titta på den innan ordet skrivs i rutan.',
      },
    },
    '2:spelling-rules#dubbelteckning': {
      title: 'Dubbelteckning: kort vokal och dubbel konsonant',
      objective: 'Eleverna lär sig att en kort vokal ofta följs av samma konsonant två gånger, som i glass, matta och kotte. De skriver en eller två konsonanter i ord till bilder och ringar in rätt ord i ordpar som väg och vägg.',
      routine: 'Dag 1: Hoppa eller kliva: säg ett ord, och barnen tar ett långt kliv om vokalen är lång och ett litet hopp om den är kort. Skriv ordet på tavlan och fråga hur många t eller s det ska vara: hus, glass, raket, matta. Ringa in vokalen och konsonanterna efter den. Dag 2: ordparen väg och vägg, dam och damm läses högt, sedan bladet.',
      note: {
        mistake: 'Eleverna dubblar för säkerhets skull, så att det blir huss och rakett. Andra hör den korta vokalen men skriver bara en konsonant, som i glas för glass och mata för matta. I ordparen väljer en del det ord de känner igen bäst i stället för att titta på strecket eller pricken.',
        words: 'Säg: ”Lyssna på vokalen före. Är den kort? Då skriver vi konsonanten två gånger.” ”Glas och glass: vilket ord har kort a? Vilket har dubbelt s?” När ett ord blir fel: ”Läs ditt ord högt så som det är stavat. Låter det som ordet på bilden?”',
        watch: 'Lättare blad: t eller tt och s eller ss i bildord som staket, hus, kotte, glass och matta, och sedan ordpar som väg och vägg, dam och damm och vit och vitt. Grundblad blandar nn, pp, tt och ss med ord som har en konsonant, till exempel stekpanna, svan, mopp och penna. Svårare blad är diktamen: läs de tolv orden tydligt två gånger.',
      },
    },
    '2:spelling-rules#kort-vokal-fore-tva-olika-konsonanter': {
      title: 'Kort vokal före två olika konsonanter',
      objective: 'Eleverna upptäcker att en kort vokal också kan följas av två olika konsonanter, som i hand och lampa, och att ingen av dem dubbleras då. De ringar in vokalen och konsonanterna efter den och sorterar orden.',
      routine: 'Dag 1: Två ord på tavlan, uggla och hand. Barnen säger dem och hör att vokalen är kort i båda. Ringa in konsonanterna efter vokalen: två likadana i uggla, två olika i hand. Säg fler ord (fisk, mössa, hund, katt, lampa) och låt barnen visa med fingrarna, två lika eller två olika. Dag 2: bladet, och den som är klar skriver fler ord i lådorna.',
      note: {
        mistake: 'Den som just har lärt sig dubbelteckning dubblar överallt och skriver hunnd, fissk och lamppa. Andra tror att regeln bara gäller ord med två likadana konsonanter och missar att hund också har kort vokal. När orden sorteras ringar en del bara in vokalen och glömmer konsonanterna efter.',
        words: 'Säg: ”Efter en kort vokal kommer oftast två konsonanter. Ibland är det samma konsonant två gånger, ibland två olika.” ”Hund: hör du n och d efter u? Då behöver vi inget dubbelt n.” Vid ett fel: ”Hur många konsonanter har du skrivit efter vokalen? Hör du två n i hund? Skriv bara de konsonanter du hör.”',
        watch: 'Lättare blad har sex ord och två exempelord, till exempel uggla i lådan Dubbel konsonant och hand i lådan Två olika konsonanter. Grundblad har tio ord utan exempel. På Svårare blad ringar eleven in rätt stavning i sex meningar, till exempel fisk eller fissk och lampa eller lamppa, och skriver sedan två egna ord.',
      },
    },
    '2:vowel-length-word-pairs': {
      title: 'Ordpar: glas och glass, tak och tack',
      objective: 'Eleverna läser ordpar där vokalens längd ändrar ordet, som glas och glass, tak och tack och hatt och hat, och väljer det ord som passar i en mening.',
      routine: 'Dag 1: Visa ett glas och berätta om en glass. Skriv båda orden och läs dem högt: glaas med lång vokal, glass med kort. Säg fler par (tak och tack, ful och full, bok och bock) och låt barnen säga vad orden betyder. Dag 2: barnen läser bladets ord och meningar högt för en kompis med båda orden i paret, och kompisen säger vilken mening som låter rätt.',
      note: {
        mistake: 'Eleverna läser båda orden i paret på samma sätt och märker därför ingen skillnad i meningen. Andra väljer ordet efter bilden eller efter det första de ser. När de själva ska skriva meningar använder många bara det ord de känner bäst, som mat och väg, och hoppar över matt och vägg.',
        words: 'Säg: ”Läs meningen med båda orden. Jag dricker vatten ur ett glas. Jag dricker vatten ur en glass. Vilket låter rätt?” ”Tak med lång vokal sitter på huset. Tack med kort vokal säger vi när vi får något.”',
        watch: 'Lättare blad har fyra bilder där eleven ringar in rätt ord, till exempel räka eller räcka och bok eller bock, och fyra ordpar, till exempel tak och tack, där eleven sätter streck och prick. Grundblad har sex meningar med två ord att välja mellan. På Svårare blad skriver eleven också egna meningar med varje ord i två par: läs dem för att höra att båda betydelserna finns med.',
      },
    },
    '2:spelling-rules#ck-i-stallet-for-kk': {
      title: 'Ck i stället för kk',
      objective: 'Eleverna lär sig att dubbelt k skrivs ck, som i säck, jacka och klocka. De lyssnar på vokalen, skriver k eller ck i ord till bilder och sorterar orden i två lådor.',
      routine: 'Dag 1: Skriv kk på tavlan och stryk över det: på svenska skriver vi ck i stället. Säg ord och låt barnen säga k eller ck efter att ha lyssnat på vokalen: kaka, jacka, lök, säck, bok, klocka. Skriv dem i två spalter. Dag 2: bladet. Den som är klar letar ord med ck i en läsebok.',
      note: {
        mistake: 'Eleverna skriver kk (säkk, jakka) eller ck efter lång vokal, som i kacka för kaka och löck för lök. Ett vanligt fel är ett ord med två k-ljud, kock: barnen skriver ck även i början eller bara k i slutet.',
        words: 'Säg: ”Kort vokal och k-ljud: då skriver vi ck. Lång vokal: då räcker ett k.” ”Säg säck. Är ä kort? Vilka bokstäver skriver vi efter?” ”Kock har två k-ljud. Vilket kommer efter en kort vokal?”',
        watch: 'Bilderna är till exempel säck, spik, snäcka, kock, räka, nyckel, kaka, lök, jacka och klocka. Grundblad: eleven skriver också ett eget ord i varje låda. Svårare blad har ordpar som baka och backa eller räka och räcka, och eleven skriver en mening till vartdera ordet. Kontrollera att meningen visar att eleven vet vad ordet betyder.',
      },
    },
    '2:m-or-mm': {
      title: 'Inget mm i slutet: hem, rum och kam',
      objective: 'Eleverna lär sig att m inte dubbleras i slutet av ord som rum, hem och kam, men att det blir mm när en vokal kommer efter, som i rummet, hemma och kammen. De skriver formerna och fyller i m eller mm i meningar.',
      routine: 'Dag 1: Skriv rum på tavlan och lägg till ändelsen -et. Barnen läser rummet och ser att m blev två. Gör samma sak med hem och -a, kam och -en, dröm och -ar. Läs regeln i rutan högt och skriv lamm och damm för sig: de är undantagen. Dag 2: bladet, och läs de färdiga orden högt två och två.',
      note: {
        mistake: 'Eleverna hör den korta vokalen och skriver rumm, hemm och tomm, eller tvärtom ett m när ordet får ändelse: rumet, drömer och limet. Undantagen lamm och damm blandas ihop med lam och dam. Många glömmer att titta i regelrutan.',
        words: 'Säg: ”Står m sist i ordet? Då räcker ett m: rum, hem, kam.” ”Kommer en vokal efter m? Då blir det två: rummet, hemma, kammen.” När ett ord blir fel: ”Titta i rutan överst. Står m sist, eller kommer det något efter?”',
        watch: 'Lättare blad: ord och ändelse, till exempel rum och -et, dröm och -ar, tom och -a, och eleven skriver formen. Grundblad: sex meningar med m eller mm. På Svårare blad finns tre felstavade ord i en kort text, till exempel rumm, tomm och limet, som eleven hittar och rättar. Läs texten högt innan eleven börjar leta.',
      },
    },
    '2:dictation-vowel-length': {
      title: 'Diktamen med långa och korta vokaler',
      objective: 'Eleverna skriver ord och meningar efter diktamen. Innan de skriver ordet sätter de ett streck för lång vokal eller en prick för kort vokal i en liten ruta, och efteråt rättar de med en färgpenna.',
      routine: 'Dag 1: Gör en provdiktamen på tavlan: säg tak, låt barnen visa med handen om vokalen är lång eller kort och skriv ordet tillsammans. Gör sedan samma sak med tall. Visa hur man rättar: stryk under det som blev fel med färgpenna och skriv ordet rätt bredvid. Dag 2: diktamen på bladet. Läs orden och meningarna från sidan Till läraren, varje ord två gånger.',
      note: {
        mistake: 'Eleverna skriver ordet först och sätter strecket eller pricken efteråt, efter hur ordet ser ut. I meningarna glömmer många stor bokstav och punkt eftersom de tänker på stavningen. När de rättar suddar en del ut felet i stället för att rätta med färg, och då syns inte vad de har lärt sig.',
        words: 'Säg: ”Lyssna, säg ordet tyst för dig själv och sätt strecket eller pricken först. Sedan skriver du.” ”Kort vokal: hur många konsonanter efter?” Vid rättningen: ”Rätta med färgpennan. Felet får synas, för det visar vad du har lärt dig.”',
        watch: 'Lättare blad: tio enstaviga ord, till exempel tak, tall, ros och hus, och tre meningar som Vi åker buss. Grundblad: tvåstaviga ord som lampa, kaka, flicka och matta. Svårare blad: sex ord och fyra meningar. Orden och meningarna står på sidan Till läraren. Eleven bockar i ringen när ordet är rätt.',
      },
    },

    // ── Läsa, förstå och skriva texter (läggs sist) ─────────────────────────────────────────────────────────────
    '2:sentence-types': {
      title: 'Punkt, frågetecken och utropstecken',
      objective: 'Eleverna avgör om en mening berättar något, frågar något eller ropar något och skriver punkt, frågetecken eller utropstecken i rutan. De läser meningarna högt med rätt röst: lugnt, frågande eller starkt.',
      routine: 'Dag 1: Säg samma ord på tre sätt, Katten sover, Katten sover? och Katten sover!, och låt barnen gissa vilket tecken du har tänkt på. Visa de tre tecknen på tavlan med varsin gest: en stopphand, en fråga med axlarna, armarna i luften. Säg meningar och låt barnen svara med gesten. Dag 2: bladet, och läs meningarna högt två och två med rätt röst.',
      note: {
        mistake: 'Eleverna sätter frågetecken efter allt som börjar med ett frågeord, så att Oj, vilken fin krona får ett frågetecken. Andra sätter utropstecken bara för att meningen är spännande. Frågor som börjar med verbet, som Kan sälen simma fort, får ofta en punkt, eftersom inget frågeord finns.',
        words: 'Säg: ”Läs meningen högt. Berättar den, frågar den eller ropar den?” ”En fråga kan börja med vem, var, vad, när eller varför, eller med verbet: Kan du, Får jag, Är det.” ”Oj, aj, akta och hurra visar ofta att någon ropar.”',
        watch: 'Lättare blad har tio meningar med bild och bara punkt och frågetecken. Grundblad har tolv meningar med alla tre tecknen, till exempel Aj, min tand värker och Akta, kniven är vass. Svårare blad har sex meningar och sedan tre egna meningar till en bild, till exempel en snögubbe eller en raket: en som berättar, en som frågar och en som ropar.',
      },
    },
    '2:capitals-special-names': {
      title: 'Stor bokstav i namn',
      objective: 'Eleverna lär sig att namn på personer, djur, städer och länder skrivs med stor bokstav. De ringar in namnen bland vanliga ord, skriver dem rätt och rättar namnen i meningar.',
      routine: 'Dag 1: Skriv barnens namn och ordet katt på tavlan. Fråga vilket som är ett namn. Visa att katt blir ett namn när katten heter Missan, och att stad blir ett namn när staden heter Kalmar. Samla namn i en tabell: personer, djur, städer, länder. Dag 2: bladet. I meningarna stryker eleven den lilla bokstaven och skriver den stora ovanför.',
      note: {
        mistake: 'Eleverna skriver stor bokstav på vanliga ord som katt, stad och land, eller på allt som är viktigt för dem. Djurnamn som Bamse och Tussan blir ofta små, eftersom djur inte är personer. En del skriver om hela meningen i stället för att rätta bokstaven, och då kommer nya fel.',
        words: 'Säg: ”Är det ett namn på en särskild person, ett djur, en stad eller ett land? Då börjar det med stor bokstav.” ”Katt är inget namn, men Missan är det.” Tillägg: ”Veckodagar och månader, som måndag och juli, skriver vi med liten bokstav på svenska.”',
        watch: 'Lättare blad har bara personnamn, till exempel hugo, isak och elsa bland penna, katt och bok, och meningar som Pappa hämtar adam på skolan. Grundblad har också djur och städer, som bamse, luleå och kalmar. Svårare blad har två namn i varje mening och ett tecken som fattas, till exempel Vet du om ali har varit i kanada.',
      },
    },

    // ── Lässtrategier med läsfixarna ─────────────────────────────────────────────────────────────────────────────
    '2:reading-in-phrases': {
      title: 'Läsa med flyt: läsa om och läsa i bågar',
      objective: 'Eleverna läser en kort text flera gånger och läser meningarna i läsbågar, ett par ord i taget, i stället för ord för ord. De märker att läsningen går lättare och låter mer som när man pratar.',
      note: {
        mistake: 'Eleverna läser fortare men inte i bågar: de rusar förbi punkterna och tar ingen paus. Andra ritar bågar under varje ord eller delar mitt i en ordgrupp, till exempel mellan en och yvig. När de läser för en kompis kryssar många i alla rutorna direkt, utan att ha läst texten tre gånger.',
        words: 'Skriv in en mening ur bladets text i Läsbågar och tryck mellan orden så att bågarna hamnar under ord som hör ihop. Tryck på Som en robot och sedan på Med bågar. Har datorn ingen svensk röst läser du raden själv på båda sätten. Säg: ”Hörde ni skillnaden? Nu läser vi i bågar tillsammans.” ”Ta ett andetag vid punkten.” ”Vilka ord hör ihop? Rita din båge under dem.”',
        watch: 'Texten är cirka 80 ord, till exempel Ekorren eller Bussen. På Lättare blad finns bågar under hela texten, på Grundblad under första halvan, och på Svårare blad ritar eleven bågarna själv innan hen läser. Eleven kryssar i Läst själv, Läst för en kompis och Läst med inlevelse. Lyssna på någon som läser för en kompis: hör du pauserna?',
      },
    },
    '2:predict-and-check': {
      title: 'Spågumman: gissa vad som ska hända',
      objective: 'Eleverna gör förutsägelser om en berättelse utifrån rubriken, bilden och det de redan har läst. De ritar eller skriver sin gissning i en spåkula och kontrollerar efter nästa del om den stämde.',
      routine: 'Dag 1: Visa en bilderbok och läs bara rubriken. Spå högt: ”Jag tror att … för att jag ser …” Låt barnen spå med en kompis och läs sedan några sidor. Stämde det? Prata om att en gissning som inte stämde också är en bra gissning, om den bygger på texten. Dag 2: bladets berättelse. Dela ut delarna en i taget och låt barnen spå innan nästa del.',
      note: {
        mistake: 'Eleverna läser vidare innan de har spått, eller ändrar sin gissning i efterhand så att den stämmer. Andra gissar sådant som inte har med texten att göra, till exempel att katten blir en drake. Många tycker att det är fel när gissningen inte stämde och kryssar Det stämde ändå.',
        words: 'Säg: ”Spågumman tittar på rubriken och bilden och säger: Jag tror att … för att …” ”Vad i texten fick dig att tro så?” Efter läsningen: ”Kryssa i ärligt. Det är lika bra att gissa fel som rätt, om du kan säga varför du gissade.”',
        watch: 'Berättelsen är till exempel Vart tog Misse vägen? eller Lådan med hålen, i tre delar. Det finns tre spåkulor: före läsningen, efter del 1 och efter del 2. På Lättare blad ritar eleven sin gissning, på Grundblad skriver hen en mening, och på Svårare blad skriver hen också Det här fick mig att gissa så.',
      },
    },
    '2:hard-words-detective': {
      title: 'Detektiven: svåra ord och oklarheter',
      objective: 'Eleverna stannar vid ord de inte förstår, letar efter ledtrådar i meningen och på bilden och väljer den förklaring som passar. De samlar de nya orden i en egen ordlista.',
      routine: 'Dag 1: Läs en mening med ett ord som klassen inte kan, till exempel Ekorren satt på en knotig gren. Var detektiv högt: ”En gren … knotig, kanske är den full av knölar och krokar.” Pröva förklaringen i meningen. Låt barnen leta ledtrådar i fler meningar. Dag 2: bladet, och läs texten högt först så att alla hör orden.',
      note: {
        mistake: 'Eleverna hoppar över det svåra ordet utan att stanna, eller gissar efter hur ordet låter, så att darrar blir något med dörrar. Andra väljer förklaring utan att läsa meningen igen. I ordlistan skriver många bara ordet och inte vad det betyder.',
        words: 'Säg: ”Detektiven stannar när ett ord är oklart och letar ledtrådar.” ”Läs meningen före och meningen efter. Titta på bilden. Vad kan ordet betyda?” ”Sätt in din förklaring i stället för ordet. Låter meningen fortfarande rätt?”',
        watch: 'Texten är till exempel I skogen, med orden glänta, darrar, nyfiken och prasslar, eller På stranden, med manet, snäcka och brusar. Lättare blad har tre ord, de flesta med bildstöd, Grundblad fem ord, och på Svårare blad förklarar eleven ett ord med egna ord och skriver en mening med det. Se efter vilka ledtrådar eleven har ringat in.',
      },
    },
    '2:pictures-in-the-head': {
      title: 'Konstnären: bilder i huvudet',
      objective: 'Eleverna läser en beskrivande text och skapar inre bilder. De stryker under ord för färg, storlek och plats med tre färger och ritar det texten beskriver, med de detaljer som står i texten.',
      routine: 'Dag 1: Läs en kort beskrivning högt medan barnen blundar, till exempel om ditt skrivbord. Fråga vad de såg: vilken färg, hur stort, var? Rita på tavlan bara det som stod i texten, och låt barnen påpeka när du lägger till något. Dag 2: bladet. Visa färgerna först: rött för färg, blått för storlek och grönt för plats.',
      note: {
        mistake: 'Eleverna ritar sitt eget rum eller en uggla de har sett i stället för den i texten, och missar detaljer som var saker står. Ord som rund stryks under som storlek. Många ritar först och läser sedan, så att understrykningen inte hjälper teckningen.',
        words: 'Säg: ”Konstnären gör en film i huvudet medan hen läser.” ”Läs en mening i taget. Vilket ord säger färgen? Vilket säger var?” Innan eleven ritar: ”Titta på dina streck. Har du med allt som texten säger?” ”Rund är en form, inte en storlek.”',
        watch: 'Texten beskriver till exempel ett rum med en blå soffa, en röd matta och en svart katt, eller en uggla. Lättare blad har fyra meningar, Grundblad sex. På Svårare blad skriver eleven också två egna beskrivande meningar som en kompis ska rita. Jämför teckningen med texten och fråga efter en detalj som fattas.',
      },
    },
    '2:questions-on-and-between-lines': {
      title: 'Reportern: frågor på och mellan raderna',
      objective: 'Eleverna besvarar frågor om en berättelse och avgör först om svaret står i texten eller om de måste tänka själva utifrån ledtrådar i texten.',
      routine: 'Dag 1: Läs en kort text högt och ställ två frågor: en där svaret står i texten och en där man måste tänka själv. Visa förstoringsglaset och tankebubblan på tavlan och tänk högt om var svaret finns. Låt barnen sortera fler frågor med en kompis; dra namnpinnar när de berättar. Dag 2: bladet, där eleverna läser berättelsen själva.',
      note: {
        mistake: 'Eleverna svarar på tankebubbelfrågor med något som står i texten men inte svarar på frågan, eller hittar på något utan stöd i texten. Andra kryssar i förstoringsglaset för allt, eftersom alla svar på något sätt handlar om texten. Svaren blir ofta ett ord utan mening.',
        words: 'Säg: ”Förstoringsglaset: svaret står i texten. Peka på det.” ”Tankebubblan: svaret står inte, men texten ger ledtrådar. Vilka ledtrådar använde du?” ”Svara med en hel mening: Ella blev glad för att …”',
        watch: 'Berättelsen är till exempel Ellas första fisk eller Mössan som flög. Lättare blad har fyra frågor, Grundblad sex, och på Svårare blad skriver eleven också en egen fråga av varje slag till en kompis. Kontrollera krysset före svaret: det visar om eleven vet var svaret finns.',
      },
    },
    '2:tell-the-most-important': {
      title: 'Cowboyen: berätta det viktigaste',
      objective: 'Eleverna fångar det viktigaste i en berättelse med fyra frågor, vem, var, vad som hände och hur det slutade, och skriver sedan en kort sammanfattning.',
      routine: 'Dag 1: Återberätta Bockarna Bruse två gånger: först med alla detaljer, sedan med en enda mening. Vilken hjälper mest den som inte har hört sagan? Skriv lassons fyra frågor på tavlan och fyll i dem tillsammans. Dag 2: bladet, med berättelsen som klassen läste med Reportern, så att alla kan den.',
      note: {
        mistake: 'Eleverna tar med allt, också trollsländan och matsäcken, eller bara början av berättelsen. I Vad hände? skriver många det första som hände i stället för huvudhändelsen. Sammanfattningen på Svårare blad blir ofta längre än trettio ord, eftersom eleven skriver av meningar ur texten.',
        words: 'Säg: ”Cowboyen fångar bara det viktigaste med sin lasso.” ”Om du bara fick säga en sak om vad som hände, vad skulle du säga?” Vid sammanfattningen: ”Skriv med egna ord. Räkna orden: fyll i en ring för varje ord.”',
        watch: 'Berättelsen är samma som på Reporterns blad, till exempel Ellas första fisk eller Mössan som flög. På Lättare blad ringar eleven in rätt svar i varje lasso, till exempel Ella och morfar och vid ån. På Grundblad skriver eleven stödord och en sammanfattning på tre meningar, på Svårare blad högst trettio ord.',
      },
    },
    '2:book-profile': {
      title: 'Författare och illustratör: vem gjorde boken?',
      objective: 'Eleverna lär känna en svensk barnboksförfattare eller illustratör, avgör om personen skriver, ritar eller gör både och. De samtalar också om vad som gör böckerna lätta att känna igen.',
      routine: 'Dag 1: Lägg fram flera böcker av samma person, till exempel Gunilla Bergströms böcker om Alfons Åberg. Läs framsidan: vem har skrivit, vem har ritat? Läs högt ur en bok och prata om bilderna och personerna. Ta fram en bok av Astrid Lindgren och leta efter vem som har ritat den. Dag 2: författarkortet på bladet, gärna med böckerna kvar på bänken.',
      note: {
        mistake: 'Eleverna tror att den som har skrivit en bok alltid också har ritat den, och kryssar i Både och för Astrid Lindgren. Andra blandar ihop författarens namn med huvudpersonens. Påståendena om böckerna kryssas ofta efter känsla, också de tre som går att kontrollera i böckerna.',
        words: 'Säg: ”Författaren skriver texten. Illustratören ritar bilderna. Ibland gör samma person både och.” ”Titta på framsidan: står det text och bild av, eller två namn?” Vid påståendena: ”Kan vi kontrollera det i boken? Leta upp en sida som visar det.”',
        watch: 'På Lättare blad läser du högt ur en bok av till exempel Gunilla Bergström, som gör både och, eller Astrid Lindgren, som är författare. På Grundblad väljer eleven själv, till exempel Sven Nordqvist eller Ilon Wikland. På Svårare blad fyller eleven i två kort och skriver något som är lika och något som är olika. Att böckerna är roliga är elevens egen åsikt.',
      },
    },

    // ── Substantiv, verb och adjektiv (läggs sist) ──────────────────────────────────────────────────────────────
    '2:articles-definite-indefinite': {
      title: 'Obestämd och bestämd form: en katt och katten',
      objective: 'Eleverna lär sig att ett substantiv står i obestämd form, en hund och ett barn, eller bestämd form, hunden och barnet, och att ändelsen hänger ihop med en och ett. De skriver den bestämda formen till bilder och i meningar.',
      note: {
        mistake: 'Eleverna lägger till -en eller -et även när ordet slutar på vokal, så att det blir apaen, pennaen, äppleet och öraet. Ord som slutar på vokal får -n eller -t, inte -en eller -et. I meningarna skriver många med liten bokstav, kon i stället för Kon, eftersom ordet står först i meningen men fylls i en lucka.',
        words: 'Tryck på ett kort i Bildordvägg, till exempel i temat Djur: kortet säger ordet med en eller ett. Säg: ”Kortet säger en katt. Vad säger vi när vi vet vilken katt? Katten.” ”En-ord får -en eller -n: en apa, apan. Ett-ord får -et eller -t: ett äpple, äpplet.” ”Står ordet först i meningen? Då börjar det med stor bokstav.”',
        watch: 'Lättare blad har bara en-ord, till exempel en penna, en säl och en banan, och två meningar som Där går en ko. ___ äter gräs. Grundblad blandar en-ord och ett-ord, som ett paket och ett öra. På Svårare blad står en form, till exempel en kopp, och eleven skriver de tre andra: koppen, flera koppar och alla kopparna. Den första raden är ett exempel. Facit finns på sidan Till läraren.',
      },
    },
    '2:compare-with-adjectives': {
      title: 'Kort, kortare, kortast: adjektiv som jämför',
      objective: 'Eleverna jämför med adjektiv i tre former, som kort, kortare, kortast och stor, större, störst. De skriver de två formerna som saknas under bilder i tre storlekar.',
      routine: 'Dag 1: Ställ tre gosedjur i rad efter storlek. Säg: Nallen är stor, hunden är större, elefanten är störst. Gör samma sak med tre pennor och ordet kort. Skriv formerna på tavlan i tre kolumner: Ordet, Ännu mer, Allra mest. Låt barnen hitta fler adjektiv att jämföra. Dag 2: bladet, och läs de färdiga raderna högt.',
      note: {
        mistake: 'Eleverna sätter -are och -ast på alla ord, så att det blir storare, långare och braare. Andra glömmer dubbelteckningen och skriver tunare och tunast. När bilderna står i tre storlekar skriver en del ordet bara en gång och lämnar de andra rutorna tomma.',
        words: 'Säg: ”Titta på tre saker: den första är kort, den andra ännu kortare, den tredje allra kortast.” ”Låter storare rätt? Hur säger vi?” ”Några ord byter helt: liten, mindre, minst. Bra, bättre, bäst.”',
        watch: 'Lättare blad har ord som får -are och -ast, till exempel kort, tunn, bred, varm, mörk och glad. Grundblad har också ord som får -re och -st, som stor, hög och låg. Svårare blad har liten och bra, som ändrar sig helt. Facit står på sidan Till läraren.',
      },
    },

    // ── Ljud som stavas på flera sätt: ng, sj, tj och j ─────────────────────────────────────────────────────────
    '1:digraphs': {
      title: 'Ng-ljudet: ng, n före k och g före n',
      objective: 'Eleverna lär sig att ng-ljudet skrivs ng som i ring och säng, men också n före k som i bank och g före n som i regn. De lyssnar efter ljudet i ord och skriver ng.',
      routine: 'Dag 1: Säg ring och håll kvar ljudet i slutet så länge du kan. Barnen känner att tungan ligger långt bak i munnen. Skriv ng på tavlan: två bokstäver, ett ljud. Säg bank och tänka och visa att samma ljud skrivs med n före k, och regn och vagn, där det skrivs med g före n. Dag 2: bladet. Säg alla bildorden högt tillsammans innan någon ringar in.',
      note: {
        mistake: 'Eleverna ringar in alla bilder med n eller g i ordet, som gardiner, grind och flygplan, eftersom de tittar på bokstäverna i stället för att lyssna. Andra hör ljudet bara sist i ordet och missar det i mitten av kringla och finger. När de skriver blir det ofta bara n, som i rin och krinla.',
        words: 'Säg: ”Ng är två bokstäver men ett ljud. Säg ring och håll kvar slutet.” ”Hör du ljudet i kringla? Var i ordet?” ”Gardin har både g och n, men hör du ng-ljudet? Lyssna, titta inte.”',
        watch: 'Bladet har en spårrad med Ng och ng och åtta bildkort, till exempel gardiner, kringla, pudding, grind, geting, flygplan, solglasögon och finger. Eleven ringar in de fyra där ng-ljudet hörs, kringla, pudding, geting och finger, och skriver två rader. Bladet tar bara upp stavningen ng: n före k och g före n övar ni på tavlan.',
      },
    },
    '2:hard-and-soft-vowels': {
      title: 'Mjuka och hårda vokaler',
      objective: 'Eleverna sorterar vokalerna i hårda, a, o, u och å, och mjuka, e, i, y, ä och ö. De upptäcker att k, g och sk låter olika framför dem, som i katt och kyrka, gata och get och skola och sked.',
      routine: 'Dag 1: Gör två ringar på golvet med tejp eller rep. Barnen får en vokal var och ställer sig i ringen för hårda eller mjuka vokaler. Säg katt och kyrka och låt barnen höra att k låter olika. Vilken vokal kommer efter k? Gör samma sak med gata och get. Dag 2: bladet, och säg orden högt innan någon kryssar.',
      note: {
        mistake: 'Eleverna kryssar efter vad ordet betyder, till exempel mjukt för kudde, i stället för efter ljudet. Andra kryssar hårt för alla ord med k, för att de vet att k heter k. Ord som kyckling och känguru kryssas ibland efter bilden i stället för efter ljudet.',
        words: 'Säg: ”Titta på vokalen som kommer direkt efter k. Är den hård eller mjuk?” ”Hård vokal: k låter som i katt. Mjuk vokal: k låter som i kyrka.” ”Säg ordet högt. Låter det som du trodde?”',
        watch: 'Lättare blad har bara ord på k, till exempel känguru, kök, kam, kaka och kudde, och vokalerna står redan i ringarna. På Grundblad skriver eleven in vokalerna själv, och orden börjar på k eller g, som get, gata och göra. På Svårare blad kommer också sk, som skepp, skola och sked. Facit står på sidan Till läraren. Barnen hittar snart ord som kille, keps och kex. Säg att det finns undantag och att regeln gäller de flesta ord.',
      },
    },
    '2:sj-sound': {
      title: 'Sj-ljudet: sj, sk, skj och stj',
      objective: 'Eleverna lär sig de vanligaste stavningarna av sj-ljudet, som i sjö, sked, skjorta och stjärna. De skriver stavningen som saknas och sorterar orden efter hur ljudet stavas.',
      routine: 'Dag 1: Låt barnen säga sj-ljudet och känna luften mot handen. Skriv fyra rubriker på tavlan: sj, sk, skj och stj. Säg sju, skepp, skjorta och stjärna och skriv dem under rätt rubrik. Påminn om de mjuka vokalerna: sk låter sj bara framför mjuk vokal, som i sked och skidor. Dag 2: bladet. Säg orden till bilderna tillsammans först.',
      note: {
        mistake: 'Eleverna skriver sj i alla ord eftersom det är så ljudet heter, så att det blir sjepp och sjorta. Andra skriver sk även framför hård vokal och tror att skola har sj-ljud. Skjorta och stjärna blir ofta sjorta och sjärna, eftersom skj och stj inte hörs som tre bokstäver.',
        words: 'Säg: ”Sj-ljudet kan stavas på flera sätt. Vi lär oss vilka ord som har vilken stavning.” ”Sk före mjuk vokal låter sj: sked, skepp. Före hård vokal: skola, skål.” ”Det här ordet har en stavning med tre bokstäver. Vilken?”',
        watch: 'Lättare blad: sj eller sk i ord som sjöstjärna, sju, sjö, skepp och skidor, och sedan skriver eleven ordet i rätt ruta. Grundblad har alla fyra stavningarna, till exempel sked, stjärna och skjorta. Svårare blad är diktamen: läs orden på sidan Till läraren, till exempel sked, stjärna, stjäla, sjunga och skjuta.',
      },
    },
    '2:tj-sound': {
      title: 'Tj-ljudet: tj, k och kj',
      objective: 'Eleverna lär sig att tj-ljudet skrivs tj som i tjur och tjugo, k framför mjuk vokal som i kyrka och kälke och kj som i kjol. De skiljer tj-ljudet från sj-ljudet i ordpar som kära och skära.',
      routine: 'Dag 1: Säg tjugo och sju efter varandra och låt barnen känna skillnaden: tj-ljudet är kort och sitter fram i munnen. Skriv tj, k och kj på tavlan och samla ord: tjur, kyrka, kök, kjol. Säg ordpar, kind och skinn, kära och skära, och låt barnen räcka upp handen vid ordet med tj-ljud. Dag 2: bladet, med orden sagda högt först.',
      note: {
        mistake: 'Eleverna skriver tj i alla ord med ljudet, så att det blir tjyrka och tjök. Andra blandar ihop tj-ljudet och sj-ljudet, särskilt i ordparen, och ringar in skära. Kjol blir ofta tjol eller sjol, eftersom kj är ovanligt.',
        words: 'Säg: ”Tj-ljudet kan stavas tj, k eller kj.” ”K framför mjuk vokal låter tj: kyrka, kök, kälke.” Vid ordparen: ”Säg kära och skära. Vilket ord börjar med det korta ljudet fram i munnen?”',
        watch: 'Lättare blad: tj eller k i ord som tjur, kök, kyckling, tjugo, kylskåp och kälke, och tre ordpar, till exempel kikare och skida, kind och skinn, kära och skära. Grundblad har också kj, som i kjol. På Svårare blad läser eleven ord högt och sorterar dem i rutorna för sj-ljud och tj-ljud. Facit står på sidan Till läraren.',
      },
    },
    '2:j-sound': {
      title: 'J-ljudet: j, g, gj, hj, dj och lj',
      objective: 'Eleverna lär sig att j-ljudet kan stavas på sex sätt, som i jacka, get, gjorde, hjärta, djur och ljus. De skriver stavningen som saknas och läser ordpar som låter lika, jul och hjul, jord och gjord.',
      routine: 'Dag 1: Skriv de sex stavningarna som rubriker och samla ord tillsammans: jacka, get, gjorde, hjälpa, djur, ljus. Visa jul och hjul och jord och gjord: orden låter likadant, och det är stavningen som visar vilket ord det är. Låt barnen hitta på meningar med paren. Dag 2: bladet. Säg orden högt innan eleverna skriver.',
      note: {
        mistake: 'Eleverna skriver j i alla ord, så att det blir jälpa, jur och jus. G framför mjuk vokal, som i get och gillar, blir ofta j. I ordparen väljer en del ord efter vilket de känner igen, och skriver gjord om jorden som blomman växer i.',
        words: 'Säg: ”J-ljudet har många stavningar. När vi inte vet, tittar vi efter ordet i en bok eller frågar.” ”G framför mjuk vokal låter j: get, gilla, göra.” Vid ordparen: ”Jul och hjul låter lika. Vilket ord har du på cykeln?”',
        watch: 'Lättare blad har j, g och hj, till exempel get, jordglob, hjärta och jacka, och sedan streck från jul och hjul till rätt bild. Grundblad har alla sex stavningarna, med ljus, djup och gjorde, och jord och gjord i meningar. Svårare blad är diktamen med tio ord och två meningar, till exempel Kan du hjälpa mig med jackan? Orden står på sidan Till läraren.',
      },
    },
    '2:sj-or-tj': {
      title: 'Sj eller tj? Sortera efter ljudet',
      objective: 'Eleverna lyssnar efter om ett ord har sj-ljud eller tj-ljud, skriver ordet i rätt ruta och ringar in bokstäverna som gör ljudet. På den svåraste nivån skriver de orden efter diktamen.',
      routine: 'Dag 1: Två hörn i klassrummet, ett för sj-ljud och ett för tj-ljud. Säg ett ord, och barnen går till rätt hörn: sju, kyrka, stjärna, tjugo, sked, kök. Den som står rätt säger hur ordet stavas. Skriv orden i två spalter på tavlan och ringa in bokstäverna. Dag 2: bladet. Säg orden till bilderna högt först.',
      note: {
        mistake: 'Eleverna sorterar efter bokstaven i stället för ljudet, så att sköldpadda hamnar hos tj eftersom den har k. Andra ringar in bara en bokstav, till exempel s i skidor, när ljudet görs av sk. I diktamen blir tj-orden ofta stavade med sj.',
        words: 'Säg: ”Säg ordet och känn efter i munnen: sj-ljudet är långt och luftigt, tj-ljudet kort och fram i munnen.” ”Ringa in alla bokstäverna som gör ljudet. Är det två eller tre?” ”Vilka stavningar har sj-ljudet? Vilka har tj-ljudet?”',
        watch: 'Lättare blad har bildord som kyckling, kikare, kylskåp, skidor, sköldpadda och stjärna. På Grundblad stryker eleven också under orden där ljudet stavas med tre bokstäver, som sjöstjärna och stjärna. Svårare blad är diktamen med åtta ord och två meningar, till exempel Det står sju koppar i köket. Orden står på sidan Till läraren.',
      },
    },

    // ── Samtala, berätta och presentera ─────────────────────────────────────────────────────────────────────────
    '2:build-on-others-talk': {
      title: 'Samtal i grupp: bygga vidare och fråga',
      objective: 'Eleverna samtalar i grupper om fyra om frågan Vad är en bra kompis? De använder samtalsfraser för att hålla med, tänka annorlunda och fråga vidare, turas om att leda samtalet och ser till att alla får komma till tals.',
      routine: 'Dag 1: Visa ett samtal med två elever framför klassen. Använd en samtalsfras i taget högt: Jag håller med, för att … Kan du berätta mer? Låt klassen säga när en fras användes. Gå igenom samtalsreglerna: en i taget, titta på den som pratar, bygg vidare. Dag 2: grupperna samtalar med bladet. Dra namnpinnar för att bestämma vem som leder samtalet.',
      note: {
        mistake: 'Eleverna säger sin egen åsikt efter varandra utan att lyssna, så att samtalet blir fyra korta tal. Frasen Jag håller med används utan för att. Den som pratar mest kryssar flest ringar och tror att det är bäst; andra säger inget alls. Jag tänker annorlunda kan låta som ett gräl om ingen har övat på det.',
        words: 'Säg: ”Börja med det kompisen sa: Jag håller med Ali, för att …” ”Om du tycker något annat: Jag tänker annorlunda, för att … Det är bra att tycka olika.” Till samtalsledaren: ”Vem har inte sagt något än? Fråga: Vad tycker du?”',
        watch: 'Fyra elever delar ett ark med frågan i mitten. Lättare blad har två pratbubblor, Jag håller med, för att … och Kan du berätta mer?, Grundblad fyra, med Jag tänker annorlunda, för att … och Vad tycker du? Eleverna kryssar i en ring varje gång de pratar. På Svårare blad skriver gruppen sin viktigaste tanke.',
      },
    },
    '2:tell-an-event-orally': {
      title: 'Berätta om en händelse så att andra förstår',
      objective: 'Eleverna berättar om något de har varit med om, med när, var, vem och vad som hände först, sedan och till sist. Kompisen lyssnar, kryssar i det hen hör och återberättar kort.',
      routine: 'Dag 1: Berätta själv om en händelse, till exempel när du tältade, med orden först, sedan och till sist tydligt. Låt klassen säga när, var och vem. Berätta sedan samma sak i fel ordning och låt barnen rätta dig. Dag 2: barnen planerar på bladet, berättar för en kompis och byter roll.',
      note: {
        mistake: 'Eleverna berättar om allt de gjorde den dagen, utan att något särskilt händer. Andra hoppar över när och var, eftersom de själva vet det. Den som lyssnar kryssar ofta i allt eller börjar berätta om något eget i stället för att återberätta.',
        words: 'Säg: ”Berätta så att någon som inte var med förstår.” ”Först … Sedan … Till sist. Orden hjälper den som lyssnar.” Till lyssnaren: ”Berätta kort vad du hörde: Du var … Först … Saknades något? Fråga: När hände det?”',
        watch: 'På Lättare blad ritar eleven i rutorna När?, Var?, Vem? och Först, Sedan och Till sist. Grundblad har skrivrader för stödord. Svårare blad har också Så kändes det. Längst ner kryssar kompisen i det hen hörde. Lyssna efter ordningsorden: där hänger berättelsen ihop.',
      },
    },
    '2:spoken-and-written-language': {
      title: 'Så säger vi, så skriver vi',
      objective: 'Eleverna jämför talspråk och skriftspråk, som dom och de, mej och mig, nån och någon, sen och sedan och va och vad, och skriver talade meningar så som de skrivs.',
      routine: 'Dag 1: Säg meningar som Dom ska åka hem och Ge mej boken, och skriv dem sedan på tavlan med skriftspråk. Prata om varför vi skriver de och mig fast vi säger dom och mej. Skriv ordparen i två kolumner, Så säger vi och Så skriver vi. Dag 2: bladet. Läs pratbubblorna högt först.',
      note: {
        mistake: 'Eleverna byter fel ord, eller rättar bara det första i meningen när det finns två. Dom blir ofta dem överallt, också när det är de som gör något. Andra tror att talspråket är fel och slutar säga mej, fast det är rätt att säga så.',
        words: 'Säg: ”Vi säger mej, men vi skriver mig. Båda är rätt, på var sitt ställe.” ”Pröva att byta ut ordet: går det att säga vi, skriver vi de (Vad sa vi? Vad sa de?). Går det att säga oss, skriver vi dem (Hon mötte oss. Hon mötte dem.).” ”I ett sms till en kompis går det bra att skriva som man säger.” ”Sen går också att skriva, men i skoltexter skriver vi gärna sedan.”',
        watch: 'På Lättare blad finns ett ord att byta i varje mening och ordparen överst, till exempel dom och de, mej och mig, nån och någon. På Grundblad finns två ord i varje mening och regeln om de och dem. På Svårare blad stryker eleven under talspråksorden i ett brev, till exempel Ett brev till mormor, och skriver dem i tabellen.',
      },
    },
    '2:present-with-cue-cards': {
      title: 'Min första presentation: mitt favoritdjur',
      objective: 'Eleverna förbereder en kort muntlig presentation om ett djur med en bild och stödord om var det bor, vad det äter och hur det ser ut. De övar med en kompis, talar tydligt till klassen och svarar på en fråga.',
      routine: 'Dag 1: Håll en egen kort presentation om ett djur med bara tre stödord på en lapp. Fråga klassen vad som gjorde den lätt att lyssna på. Gå igenom checklistan: tittar på klassen, pratar tydligt, visar bilden. Barnen väljer djur och skriver stödord. Dag 2: barnen övar med en kompis och presenterar sedan för klassen, några i taget.',
      note: {
        mistake: 'Eleverna skriver hela meningar i stället för stödord och läser sedan upp lappen utan att titta på klassen. Andra väljer ett djur de inte vet något om. Många pratar fort och tyst eller håller bilden mot sig själva.',
        words: 'Säg: ”Stödord är korta ord som hjälper dig att minnas, inte hela meningar: skogen, möss och bär, röd päls.” ”Titta på klassen när du berättar. Titta på lappen bara när du behöver.” Efteråt: ”Vem vill ställa en fråga om djuret?”',
        watch: 'På Lättare blad väljer eleven stödord ur en ordbank, till exempel i skogen, fisk och fjädrar. Grundblad har bara raderna Var det bor, Vad det äter och Hur det ser ut. På Svårare blad skriver eleven också hur hen börjar, Jag ska berätta om …, och hur hen slutar. Kompisen kan kryssa i checklistan efter övningen.',
      },
    },
    '2:listen-and-comment': {
      title: 'Lyssna och ge en kommentar',
      objective: 'Eleverna lyssnar på kompisarnas presentationer, ger en kommentar om något som var bra och ställer en fråga som visar att de har lyssnat.',
      routine: 'Dag 1: Håll en kort presentation och ge sedan själv två kommentarer: Det var bra och Jag tyckte om att du berättade vad räven äter. Vilken säger mest? Samla frågeord på tavlan, varför, hur och vad, och öva frågor till din presentation. Dag 2: under presentationerna fyller eleverna i lyssnarkortet, och efteråt ställer några sin fråga.',
      note: {
        mistake: 'Kommentarerna blir allmänna, som bra eller snyggt, eller handlar om något annat än innehållet. Frågorna handlar ofta om sådant som presentatören redan har sagt. En del skriver under presentationen och slutar lyssna.',
        words: 'Säg: ”Säg vad som var bra: Jag tyckte om att du visade bilden av sälen.” ”Fråga om något du vill veta mer om. Börja med varför, hur eller vad.” ”Lyssna först, skriv sedan.”',
        watch: 'På Lättare blad finns tre platser: eleven skriver namnet, ritar något bra vid stjärnan och skriver en fråga som börjar med till exempel Varför eller Hur, med din hjälp. Grundblad har fyra platser och startord som Jag tyckte om och Varför eller Det bästa var och Hur. Svårare blad har också Jag lärde mig. Låt eleven ställa frågan till den som presenterade.',
      },
    },
    '2:give-oral-instructions': {
      title: 'Muntliga instruktioner: rita det jag säger',
      objective: 'Eleverna ger och tar emot muntliga instruktioner med lägesord och ordningsord. Den ena beskriver en hemlig bild av former, den andra ritar utan att titta, och sedan jämför de bilderna.',
      routine: 'Dag 1: Beskriv en bild av former för klassen, en form i taget, medan alla ritar. Visa bilden efteråt. Vilka ord hjälpte? Skriv lägesorden på tavlan: ovanför, under, bredvid, till vänster om, till höger om. Dag 2: klipp isär bladet. Eleverna sitter rygg mot rygg, den ena med det hemliga kortet, och byter roll.',
      note: {
        mistake: 'Den som berättar säger vad bilden föreställer, en båt, i stället för formerna. Andra visar med händerna eller säger här och där. Vänster och höger blandas ihop när eleverna sitter rygg mot rygg. Den som ritar frågar sällan när något är oklart.',
        words: 'Säg: ”Säg en form i taget: vilken form, hur stor och var den är.” ”Rita en stor rektangel i mitten. Rita en triangel ovanpå rektangeln.” Till den som ritar: ”Fråga om du inte förstår: Ska triangeln vara stor eller liten?”',
        watch: 'Det hemliga kortet visar till exempel en båt eller ett hus: tre former på Lättare blad, fyra på Grundblad och fem färgade former på Svårare blad, där färgerna står i ordbanken. Ordbanken har lägesord, storleksord, först och sedan och namnen på formerna. Lägg bilderna bredvid varandra efteråt och fråga vilka ord som hjälpte mest.',
      },
    },

    // ── Ordkunskap och alfabetisk ordning (läggs sist) ──────────────────────────────────────────────────────────
    '2:two-meanings-in-sentences': {
      title: 'Ord med två betydelser',
      objective: 'Eleverna upptäcker att ett ord kan betyda två olika saker, som kran, krona, ben, mask, klocka och våg, och använder meningen för att förstå vilken betydelse som menas.',
      routine: 'Dag 1: Visa en krona, ett mynt, och berätta om en kungakrona. Säg två meningar med ordet och låt barnen peka på rätt sak. Samla fler ord som betyder två saker: ben, mask, våg. Låt barnen rita båda betydelserna av ett ord. Dag 2: bladet. Läs meningarna högt med eleverna och fråga vilket ord i meningen som gav ledtråden.',
      note: {
        mistake: 'Eleverna väljer den betydelse de känner bäst, oftast den första, och läser inte resten av meningen. Ben blir alltid ett ben att stå på, också när hunden gnager på det. På Svårare blad skriver många två meningar med samma betydelse.',
        words: 'Säg: ”Samma ord kan betyda två saker. Meningen visar vilken.” ”Läs hela meningen. Vilket ord berättar vilken krona det är?” ”Hunden gnager på ett ben. Är det ett ben att stå på eller ett ben som i ett skelett?”',
        watch: 'Lättare blad har fyra meningar, till exempel med kran, krona, ben och mask, och eleven kryssar i den bild som passar. Grundblad har åtta meningar. På Svårare blad väljer eleven ett ord och skriver två meningar där det betyder två olika saker. Facit står på sidan Till läraren.',
      },
    },

    // ── Berättande text: inledning, händelse och avslutning ─────────────────────────────────────────────────────
    '2:story-beginning-ending': {
      title: 'Berättelsens tre delar',
      objective: 'Eleverna lägger styckena i en kort berättelse i rätt ordning, inledning, händelse och avslutning, och samtalar om vad varje del gör för läsaren.',
      routine: 'Dag 1: Läs en kort saga högt. Fråga: vem var med, var och när? Det står i inledningen. Vad hände? Det är händelsen. Hur slutade det? Det är avslutningen. Läs sedan avslutningen först och låt barnen säga varför det blir konstigt. Dag 2: skriv ut sidan med styckena. Eleverna klipper ut dem, lägger dem i ordning och skriver en rubrik.',
      note: {
        mistake: 'Eleverna lägger styckena efter bilderna och läser inte texten. Händelsen blir ofta inledningen, eftersom den är spännande. På Svårare blad blandar många ihop problemet och lösningen. Rubriken blir ofta Berättelsen i stället för något som säger vad den handlar om.',
        words: 'Säg: ”Inledningen berättar vem, var och när. Händelsen berättar vad som händer. Avslutningen berättar hur det slutar.” ”Vilka ord visar att en ny del börjar? En dag, plötsligt, till slut.” ”Vad är problemet, och hur löses det?”',
        watch: 'Berättelsen är till exempel Snödagen, om Ella och Omar. Lättare blad har tre stycken med bild, Grundblad tre stycken utan bild, och Svårare blad fyra stycken, där händelsen har både ett problem och en lösning. Läs styckena högt för den som behöver. Facit står på sidan Till läraren.',
      },
    },
    '2:describe-a-character': {
      title: 'Personbeskrivning: hur ser hen ut och hur är hen?',
      objective: 'Eleverna beskriver en person, både hur hen ser ut och hur hen är, och visar en egenskap med något som personen gör i texten.',
      routine: 'Dag 1: Beskriv en person ur en bok klassen känner, till exempel Pippi. Rita två kolumner på tavlan: Så ser hen ut och Så är hen. Vad gör Pippi som visar att hon är stark eller modig? Låt barnen hitta ett exempel i boken för varje egenskap. Dag 2: läs texten på bladet högt och arbeta med bladet.',
      note: {
        mistake: 'Eleverna skriver bara utseende, glasögon och lockigt hår, och inga egenskaper. Andra skriver en egenskap utan att visa den i texten: hon är snäll, för att hon är snäll. Ord som inte stämmer med bilden, till exempel kjol, väljs utan att eleven har tittat.',
        words: 'Säg: ”Hur någon ser ut ser vi på bilden. Hur någon är ser vi på vad personen gör.” ”Selma är modig. Vad gör hon som visar det?” ”Hen kan vi säga om en person när vi inte vet eller inte behöver säga om det är en flicka eller en pojke.”',
        watch: 'Bladet visar till exempel Selma, med fyra meningar om vad hon gör. På Lättare blad väljer eleven ord ur rutorna, där några inte stämmer, och skriver Selma är nyfiken, för hon … På Grundblad skriver eleven egna ord. På Svårare blad skriver eleven en beskrivning med tre meningar. Facit står på sidan Till läraren.',
      },
    },
    '2:plan-story-map': {
      title: 'Planera berättelsen med en berättelsekarta',
      objective: 'Eleverna planerar en egen berättelse med en berättelsekarta: vem, var, vilket problem, hur det löses och hur det slutar.',
      routine: 'Dag 1: Planera en berättelse högt tillsammans på tavlan. En räv i skogen tappar bort sin unge: vad är problemet, och hur kan det lösas? Visa att en berättelse blir spännande när någon har ett problem. Låt barnen föreslå två olika slut. Dag 2: eleverna fyller i sin egen karta. Planen används sedan till bladet Skriva en berättelse.',
      note: {
        mistake: 'Berättelsen saknar problem: räven går till skogen, äter och går hem. Andra hittar på ett problem men ingen lösning, eller låter någon annan lösa allt på en gång. Bilderna överst kopieras rakt av fast de bara är idéer.',
        words: 'Säg: ”Vad är problemet? Utan problem händer inget spännande.” ”Hur löses det? Vem gör något?” ”Bilderna är bara idéer. Du får hitta på något helt eget.”',
        watch: 'Kartan har fem rutor: Vem?, Var?, Vad är problemet?, Hur löses det? och Hur slutar det? På Lättare blad ritar eleven, på Grundblad ritar och skriver eleven stödord, och på Svårare blad skriver eleven stödord och två olika slut, och väljer ett. Spara kartan till nästa lektion.',
      },
    },
    '2:write-story-three-parts': {
      title: 'Skriva en berättelse med inledning, händelse och avslutning',
      objective: 'Eleverna skriver en egen berättelse utifrån sin berättelsekarta, med en inledning som berättar vem och var, en händelse med ett problem och en avslutning, och använder ord som en dag, plötsligt och till slut.',
      routine: 'Dag 1: Skriv inledningen till klassens gemensamma berättelse på tavlan, med barnens förslag. Visa hur en dag och plötsligt för texten vidare. Eleverna tar fram sin berättelsekarta och berättar sin berättelse muntligt för en kompis. Dag 2: eleverna skriver. Den som är klar läser sin text högt för sig själv.',
      note: {
        mistake: 'Inledningen blir hela berättelsen, och händelsen och avslutningen får en mening var. Andra börjar alla meningar med och sedan. Avslutningen blir ofta Sedan vaknade jag, och det var en dröm, eller saknas helt.',
        words: 'Säg: ”Titta på din karta. Vad skriver du i inledningen?” ”Byt ut och sedan ibland: en dag, plötsligt, efter det, till slut.” ”Hur slutar det för personen i din berättelse? Har problemet löst sig?”',
        watch: 'På Lättare blad finns en meningsstart i varje del, till exempel Det var en gång, En dag och Till slut. Grundblad har bara rubrikerna Inledning, Händelse och Avslutning. På Svårare blad finns bara rader, och eleven markerar själv de tre delarna med varsin färg efteråt. Är det svårt att markera en del, kanske den saknas.',
      },
    },
    '2:revise-edit-story': {
      title: 'Läsa för en kompis och förbättra texten',
      objective: 'Eleverna läser sin berättelse för en kompis, får respons med två stjärnor och en önskan och förbättrar texten. De kryssar i en checklista före och efter ändringen.',
      routine: 'Dag 1: Visa en kort berättelse du har skrivit, med en inledning där det inte står var berättelsen händer. Klassen ger två stjärnor och en önskan. Ändra texten inför klassen och läs den igen: blev den bättre? Prata om att en önskan ska gälla något som går att ändra. Dag 2: eleverna arbetar två och två med sina egna berättelser.',
      note: {
        mistake: 'Eleverna kryssar i alla rutor före ändringen, så att inget kan bli bättre. Stjärnorna blir allmänna, bra och fin. Önskan handlar om handstilen eller teckningen. Andra skriver om hela texten när de bara behöver lägga till en mening.',
        words: 'Säg: ”Jag gillar … eller Det var bra att … säger vad som var bra. Säg vad: Jag gillar att du berättar var det händer.” ”Jag önskar att … eller Nästa gång kan du … gäller en sak som går att ändra.” ”Du behöver inte ändra allt. Något ska bli bättre.”',
        watch: 'Checklistan frågar om inledning, händelse och avslutning och till exempel stor bokstav och punkt eller vem berättelsen handlar om, med en kolumn före och en efter. På Lättare blad ritar kompisen det bästa i berättelsen. Grundblad har två stjärnor och en önskan. På Svårare blad skriver eleven av ett stycke och skriver det nya med en annan färg.',
      },
    },

    // ── Faktatexter och instruktioner ───────────────────────────────────────────────────────────────────────────
    '2:mystery-animal': {
      title: 'Vem är jag? Gåtor om djur',
      objective: 'Eleverna läser ledtrådar om ett djur och hittar det enda djur i bildbanken som alla ledtrådar stämmer på. De skriver djurets namn och ritar det.',
      routine: 'Dag 1: Läs en gåta högt, en ledtråd i taget: Jag bor på land. Jag har päls. Jag kan simma. Barnen gissar efter varje ledtråd och säger vilka djur som inte längre går. Visa att en enda ledtråd kan skilja två djur åt. Barnen hittar på egna ledtrådar om ett djur i par. Dag 2: bladet, och den som är klar skriver en egen gåta.',
      note: {
        mistake: 'Eleverna läser den första ledtråden och skriver det första djur som passar, utan att läsa resten. Den sista gåtan löses genom att ta det djur som blir över, fast banken har fler djur än gåtor. Namnen stavas fel trots att de står under bilderna.',
        words: 'Säg: ”Läs alla fem ledtrådarna. Stämmer alla på ditt djur?” ”Vilken ledtråd skiljer älgen från kaninen?” ”Namnet står under bilden. Skriv av det.”',
        watch: 'Bildbanken har sex djur med namn, till exempel kanin, myra, älg, örn, varg och björn. Det finns tre gåtkort med fem ledtrådar var, så tre djur blir över. Bladet finns i en version, utan nivåer; den som behöver får läsa ledtrådarna med dig. Fråga efter den ledtråd som avgjorde.',
      },
    },
    '2:compare-two-animals': {
      title: 'Jämför två djur',
      objective: 'Eleverna läser två faktablad om djur, ringar in om varje uppgift är lika eller olika och skriver två likheter och två skillnader.',
      routine: 'Dag 1: Jämför två saker i klassrummet, till exempel en penna och en krita, i en tabell på tavlan: vad är lika, vad är olika? Gör sedan samma sak med två djur som barnen känner, en katt och en hund. Skriv en likhet och en skillnad som hela meningar. Dag 2: bladet. Läs faktabladen högt med de elever som behöver.',
      note: {
        mistake: 'Eleverna ringar in efter bilderna och inte efter vad som står i faktabladen, så att de får kroppen rätt men maten fel. Andra skriver bara ett ord, fjädrar, i stället för en mening. Skillnaderna skrivs ofta som en sak om ett djur: Örnen har fjädrar.',
        words: 'Säg: ”Läs raden i båda faktabladen. Står samma sak? Då är det lika.” ”Skriv om båda djuren i meningen: Båda äter … Nyckelpigan har skal, men örnen har fjädrar.”',
        watch: 'Bladet visar två djur, till exempel en nyckelpiga och en örn, med fyra rader: Djurklass, Var det bor, Vad det äter och Kroppen har. Två uppgifter är lika och två olika. Skrivraderna börjar med Lika, Lika, Olika och Olika. Bladet finns i en version, utan nivåer.',
      },
    },
    '2:text-features': {
      title: 'Hitta fakta i en faktabok',
      objective: 'Eleverna använder innehållsförteckningen i en liten faktabok för att hitta rätt sida, skriver sidnumret och svaret på frågan.',
      routine: 'Dag 1: Visa en riktig faktabok och läs innehållsförteckningen tillsammans. Ställ en fråga: var ska vi leta? Visa att man inte behöver läsa hela boken. Leta efter ett viktigt ord i frågan och slå upp rätt sida. Klipp sedan isär faktaboken Djuren i skogen och häfta ihop den i sidordning. Dag 2: bladet, med den egna faktaboken bredvid.',
      note: {
        mistake: 'Eleverna bläddrar från början i stället för att titta i innehållet. Sidnumret skrivs, men svaret skrivs av som en hel mening ur boken, eller bara ett ord som inte svarar på frågan. En fråga om skogsmyrorna letar många efter ordet skogsmyror i innehållet, fast sidan heter Myran.',
        words: 'Säg: ”Vilket är det viktiga ordet i frågan? Ugglan. Leta efter det i innehållet.” ”Vilken sida står det på? Slå upp den och läs bara den sidan.” ”Svara på frågan, inte mer.”',
        watch: 'Faktaboken har sex sidor: räven, älgen, ekorren, igelkotten, ugglan och myran. Lättare blad har tre frågor med bild, Grundblad fem frågor, och på Svårare blad skriver eleven två egna frågor och på vilken sida svaret står. Facit står på sidan Till läraren.',
      },
    },
    '2:draft-facts-closing': {
      title: 'Faktatext i stycken',
      objective: 'Eleverna skriver en faktatext om ett djur, till exempel räven eller igelkotten, i tre stycken, ett om utseendet, ett om maten och ett om var det lever, med en rubrik, en bild och en bildtext.',
      routine: 'Dag 1: Läs om räven i faktaboken Djuren i skogen. Samla fakta på tavlan under tre rubriker: Utseende, Mat och Var den lever. Visa att en faktatext berättar hur det är, inte om något som hände en gång. Skriv en bildtext tillsammans. Dag 2: eleverna skriver sin faktatext och kryssar i kom ihåg-listan.',
      note: {
        mistake: 'Eleverna skriver en berättelse om en räv som gick till skogen i stället för fakta. Andra blandar allt i samma stycke, så att maten står under Utseende. Bildtexten blir ofta bara räv. Faktaord som gryt och valpar byts mot vardagsord.',
        words: 'Säg: ”Varje stycke handlar om en sak. Står allt om maten i stycket Mat?” ”En faktatext berättar hur det är: Räven äter möss.” ”Bildtexten säger vad bilden visar: Räven har en lång, yvig svans.”',
        watch: 'På Lättare blad börjar varje stycke med en meningsstart, till exempel Räven har, Räven äter och Räven bor. Grundblad har bara rubrikerna. På Svårare blad väljer eleven egna underrubriker och skriver också Något spännande. Alla har en kom ihåg-lista: rubrik, stor bokstav, punkt och faktaord.',
      },
    },
    '2:steps-in-order': {
      title: 'Läsa och följa en instruktion',
      objective: 'Eleverna läser en instruktion med en lista på vad de behöver och numrerade steg med bilder, viker till exempel en pappershatt eller en hund efter stegen och samtalar om hur en instruktion är uppbyggd.',
      routine: 'Dag 1: Läs en instruktion högt och gör exakt det som står, också när den saknar ett steg. Barnen märker vad som går fel. Prata om rubrik, Du behöver och numrerade steg, och om att verbet står först: vik, vänd, rita. Dag 2: dela ut papper, stora till hatten och kvadratiska till hunden. Eleverna viker medan de läser bladet.',
      note: {
        mistake: 'Eleverna tittar bara på bilderna och läser inte texten, och viker då fel kant i steg 3, där texten säger den nedre kanten på framsidan. Andra viker före de har läst klart steget. När bilderna ska numreras på Grundblad tittar många på vilken bild som ser enklast ut i stället för att läsa texten.',
        words: 'Säg: ”Läs ett steg, gör det, och läs sedan nästa.” ”Vilket ord säger vad du ska göra? Vik, vänd.” ”Titta på bilden: ser ditt papper ut så nu?”',
        watch: 'Instruktionen är till exempel Vik en pappershatt, med ett stort papper, eller Vik en hund, med ett kvadratiskt papper. Lättare blad har fyra steg med bild, och sedan ritar eleven det hen har vikt. Grundblad har fem steg, och bilderna står i fel ordning och ska numreras. På Svårare blad saknas steg 5, och eleven skriver det. Facit står på sidan Till läraren.',
      },
    },
    '2:write-an-instruction': {
      title: 'Skriva en instruktion: så gör du',
      objective: 'Eleverna skriver en egen instruktion med rubrik, en lista på vad man behöver och numrerade steg som börjar med ett verb. En kompis prövar om det går att följa den.',
      routine: 'Dag 1: Gör en smörgås framför klassen och låt barnen berätta vad du gör. Skriv stegen på tavlan och stryk under verben: ta, lägg, bred. Barnen väljer något de själva kan göra, till exempel en smörgås eller en pappershatt, och berättar stegen för en kompis. Dag 2: eleverna skriver instruktionen, och en kompis följer den.',
      note: {
        mistake: 'Stegen blir för stora, till exempel Gör en smörgås, eller hoppar över något som eleven tycker är självklart. Andra skriver Jag tog i stället för Ta. Listan Du behöver saknar ofta en sak som stegen använder, till exempel kniven.',
        words: 'Säg: ”Börja varje steg med ett verb: ta, lägg, vik.” ”Läs din instruktion som om du aldrig hade gjort det. Fattas ett steg?” Till kompisen: ”Gör precis det som står. Blev det rätt?”',
        watch: 'Bladet börjar med Så gör du och en rad för rubriken. Idébilderna är till exempel bröd, smör och ost. Lättare blad har tre steg och en verbbank, Grundblad fem steg. På Svårare blad lägger eleven till ett tips och en bild av hur det ser ut när det är klart.',
      },
    },
  },
};
