'use strict';
/**
 * Vikarielektioner (guest teacher scripts), language sv, teaching points of åk 2 (Stage F, the Swedish week lessons and
 * the lessons of the times of year). Every point gets its whole script, true of EVERY page of its types (a week lesson
 * hands out another page of the type than the next week does: no answers and no pictures of one page). Written from
 * the printed text of the pages (out/sub-plans/thumbs/text), du-form to the vikarie, ”…” for what to say to the class.
 * Many åk 2 svenska pages end with a page "Till läraren" with the answers (facit): the script sends the vikarie there.
 * Merged into frontend/content/sub-plans/scripts/sv.json by scripts/sub-plans/apply-texts.js.
 */
const FACIT = 'Facit står på sidan Till läraren, sist i utskriften; den sidan delar du inte ut.';
const money = (say, first) => ({
  say,
  first,
  stuck: 'Barnet skriver priserna som tal och räknar dem på papper, gärna med tiotalen för sig och entalen för sig. Det kan rita mynt: tior som stora ringar och kronor som små.',
});
const story = (say) => ({
  say,
  first: 'Läs rubriken och berättelsen högt en gång, lugnt, medan barnen följer med på bladet. Läs sedan den första frågan och alla svaren tillsammans. Fråga: ”Var i texten står det?” och låt ett barn peka innan ni ringar in.',
  stuck: 'Läs frågan med barnet och leta tillsammans upp meningen i texten som svarar på den. Barnet läser meningen högt och jämför med svaren.',
});

module.exports = {
  loc: 'sv',
  points: {
    '2:2d-attributes': {
      say: '”Räkna sidorna på varje figur och dra ett streck till talet som visar hur många sidor den har.”',
      first: 'Rita en triangel, en rektangel och en figur med fler sidor på tavlan och räkna sidorna tillsammans. Sätt ett litet streck på varje sida medan ni räknar. Gör den första figuren på bladet tillsammans.',
      stuck: 'Barnet sätter en prick på en sida och räknar runt hela figuren tills det kommer tillbaka till pricken.',
    },
    '2:add-sub-within-100-practice': {
      say: '”Börja med talet vid starten. Vid varje skylt räknar ni och skriver det nya talet i rutan. Hitta vägen som slutar på talet vid målet.”',
      first: 'Läs uppgiften på bladet högt och visa start och mål. Skriv starttalet på tavlan och räkna de första skyltarna tillsammans: +10, −2 och så vidare. Visa att man kan pröva en väg och gå tillbaka.',
      stuck: 'Barnet skriver ett tal i taget i rutan och kontrollerar det innan det går vidare. Kommer det fel till målet, går det tillbaka till en korsning och prövar den andra vägen.',
      byType: {
        'G2-313': {
          say: '”Bottenraden är given. Varje sten är summan av de två stenarna under den. Addera uppåt ända till toppen.”',
          first: 'Rita en liten pyramid på tavlan med 7, 9 och 6 längst ner. Räkna tillsammans: 7 + 9 = 16, 9 + 6 = 15, och 16 + 15 = 31 i toppen.',
          stuck: 'Barnet sätter två fingrar på två stenar bredvid varandra, adderar dem och skriver svaret i stenen ovanför. Tvåsiffriga tal adderar det med tiotalen för sig och entalen för sig.',
        },
      },
    },
    '2:arrays': {
      say: '”Räkna raderna och kolumnerna. Gör klart multiplikationen.”',
      first: 'Rita 3 rader med 4 prickar på tavlan. Räkna raderna och hur många det är i varje rad. Skriv 3 · 4 = 12 och visa att det är samma sak som 4 + 4 + 4.',
      stuck: 'Barnet räknar hur många det är i en rad och räknar sedan rad för rad: fyra, åtta, tolv.',
    },
    '2:articles-definite-indefinite': {
      say: '”Läs ordet under bilden. Skriv ordet i bestämd form på raden: en hund blir hunden, ett barn blir barnet. Fyll till sist i meningarna.”',
      first: 'Skriv på tavlan: en hund – hunden, ett barn – barnet. Visa regeln: en-ord får -en eller -n, ett-ord får -et eller -t. Gör det första ordet på bladet tillsammans. ' + FACIT,
      stuck: 'Barnet säger en eller ett före ordet. Sedan prövar det: en-ord får -en, ett-ord får -et. Slutar ordet på en vokal räcker -n eller -t.',
    },
    '2:bar-graphs': {
      say: '”Använd diagrammet för att lösa båda bildfrågorna.”',
      first: 'Läs av diagrammet tillsammans: hur högt når varje stapel? Skriv talen på tavlan. Visa sedan den första frågan: ska man lägga ihop eller ta skillnaden?',
      stuck: 'Barnet läser av staplarna i frågan med en pappersremsa vågrätt från toppen till talen och skriver talen i uppgiften. Sedan räknar det.',
    },
    '2:calendar': {
      say: '”Titta på månaden i kalendern och svara på frågorna.”',
      first: 'Visa kalendern på bladet: veckodagarna står överst, mån till sön, och varje rad är en vecka. Läs den första frågan tillsammans och svara.',
      stuck: 'Barnet sätter fingret på datumet och följer kolumnen rakt upp till veckodagen. För dagar emellan räknar det en dag i taget med fingret.',
      byType: {
        'G2-312': {
          say: '”Räkna ut datum och hur många dagar det är mellan två saker i kalendern.”',
          first: 'Visa kalendern på bladet: veckodagarna överst, en vecka per rad. Visa att en vecka senare är samma veckodag i raden under, alltså 7 dagar senare. Läs den första frågan tillsammans och svara.',
          stuck: 'Barnet sätter fingret på det första datumet och räknar en dag i taget framåt. För en vecka senare går det rakt ner en rad.',
        },
      },
    },
    '2:compare-two-animals': {
      say: '”Läs båda faktabladen. Ringa in lika eller olika för varje fakta. Skriv sedan två saker som är lika och två som är olika.”',
      first: 'Läs de två faktabladen högt tillsammans, rad för rad. Jämför den första raden: står det samma sak hos båda djuren? Ringa in lika eller olika tillsammans.',
      stuck: 'Barnet lägger fingrarna på samma rad i båda faktabladen och läser dem efter varandra: är det samma ord?',
    },
    '2:compound-words': {
      say: '”Läs hela ordet bredvid bilden. Dra ett streck där det andra ordet börjar.”',
      first: 'Skriv ”fotboll” på tavlan och läs det. Fråga: ”Vilka två ord är det?” Dra ett streck: fot | boll. Gör det första ordet på bladet tillsammans.',
      stuck: 'Barnet täcker en del av ordet med fingret och läser det som syns: är det ett riktigt ord? Flytta fingret tills båda delarna är ord.',
    },
    '2:describe-a-character': {
      say: '”Titta på bilden och läs texten. Skriv egna ord om hur personen ser ut och hur hen är. Skriv till sist vad personen gör som visar hur hen är.”',
      first: 'Läs texten på bladet högt. Prata om skillnaden: hur någon ser ut ser vi på bilden, hur någon är märker vi på vad hen gör. Skriv några ord på tavlan som barnen säger. Sidan Till läraren är bara för dig.',
      stuck: 'Fråga barnet: ”Vad ser du på bilden? Vad gör personen i texten? Vad säger det om hur hen är?” Barnet skriver ett ord i taget.',
    },
    '2:describe-a-picture': {
      say: '”Titta på bilden och skriv vad ni ser. Meningsstarterna hjälper er att komma igång, och ordbanken har ord för det som finns på bilden.”',
      first: 'Läs meningsstarterna och orden i ordbanken högt tillsammans. Säg en mening om bilden tillsammans och skriv den på tavlan, med stor bokstav och punkt.',
      stuck: 'Barnet väljer en meningsstart och säger meningen högt först. Sedan skriver det av ordet från ordbanken och sätter punkt.',
    },
    '2:equal-groups-times': {
      say: '”Räkna de lika stora grupperna. Gör klart multiplikationen.”',
      first: 'Rita 3 grupper med 4 prickar på tavlan. Fråga: ”Hur många grupper? Hur många i varje?” Skriv 4 + 4 + 4 = 12 och 3 · 4 = 12.',
      stuck: 'Barnet räknar hur många det är i en grupp och räknar sedan grupp för grupp: fyra, åtta, tolv.',
    },
    '2:flat-or-solid': {
      say: '”Dra ett streck från varje figur till rätt låda: plana figurer till vänster och kroppar till höger.”',
      first: 'Rita en kvadrat och en kub på tavlan. Visa: kvadraten är platt, den har bara längd och bredd. Kuben går att ta i, den har djup. Fråga vad en boll och en tärning är.',
      stuck: 'Fråga barnet: ”Kan man hålla den i handen och vända på den, eller är den platt som ett papper?”',
    },
    '2:grid-coordinates': {
      say: '”Hitta varje ruta med hjälp av bokstaven och siffran, till exempel B2. Måla rutan i rätt färg, så kommer bilden fram.”',
      first: 'Rita ett litet rutnät på tavlan med A, B, C överst och 1, 2, 3 vid sidan. Visa B2: först kolumnen B, sedan raden 2, där de möts. Måla den första rutan på bladet tillsammans.',
      stuck: 'Barnet sätter ett finger på bokstaven och ett på siffran och för dem mot varandra tills de möts. Det kan kryssa över koordinaterna det har målat.',
    },
    '2:hard-and-soft-vowels': {
      say: '”Skriv de hårda och de mjuka vokalerna i ringarna. Läs ordet och ringa in vokalen efter k eller g. Kryssa i om k eller g låter hårt eller mjukt.”',
      first: 'Skriv på tavlan: hårda vokaler a, o, u, å; mjuka vokaler e, i, y, ä, ö. Visa: före en hård vokal låter k som k, före en mjuk vokal låter k som tj. Gör det första ordet på bladet tillsammans. ' + FACIT,
      stuck: 'Barnet letar upp vokalen efter k eller g och tittar på listan på tavlan: hård eller mjuk? Säg sedan ordet högt tillsammans.',
    },
    '2:hard-words-detective': {
      say: '”Läs texten. Ringa in ledtrådar runt de markerade orden och kryssa i den förklaring som passar. Skriv ett nytt ord i din ordlista.”',
      first: 'Läs texten högt medan barnen följer med. Stanna vid det första markerade ordet: ”Vad står runt ordet som hjälper oss?” Ringa in ledtrådarna och välj förklaring tillsammans. ' + FACIT,
      stuck: 'Läs meningen med det svåra ordet och meningen före. Barnet prövar att sätta in varje förklaring i stället för ordet: låter det rätt?',
    },
    '2:hundreds-chart-moves': {
      say: '”Börja på talet och följ pilarna. Uppåt är 10 mindre, nedåt är 10 mer, åt vänster är 1 mindre och åt höger är 1 mer. Skriv talet ni landar på.”',
      first: 'Skriv pilarna på tavlan med −10 upp, +10 ner, −1 vänster och +1 höger. Börja på 34 och följ två pilar tillsammans: ner till 44, höger till 45.',
      stuck: 'Barnet tar en pil i taget och skriver det nya talet ovanför pilen innan det tar nästa.',
    },
    '2:j-sound': {
      say: '”Säg ordet. Skriv j, g, gj, hj, dj eller lj i luckan. Dra till sist ett streck från ordet till rätt bild och skriv ordet i rätt mening.”',
      first: 'Skriv på tavlan: j-ljudet kan stavas j, g, gj, hj, dj eller lj. Säg några ord tillsammans och lyssna efter j-ljudet. Gör det första ordet på bladet tillsammans. ' + FACIT,
      stuck: 'Barnet säger ordet högt och prövar att skriva det på ett sätt: ser det rätt ut? Det kan titta i en bok eller på tavlan om ordet finns där.',
    },
    '2:line-plots': {
      say: '”Räkna kryssen ovanför varje tal och skriv hur många det är.”',
      first: 'Rita en tallinje på tavlan med några kryss ovanför talen. Räkna kryssen ovanför ett tal tillsammans. Gör det första talet på bladet tillsammans.',
      stuck: 'Barnet sätter fingret på talet och räknar kryssen rakt ovanför det, inga andra.',
    },
    '2:m-or-mm': {
      say: '”Läs meningen. Skriv m eller mm i luckan.”',
      first: 'Läs rutan överst på bladet högt: ett m i slutet av ordet, rum, hem; två m när en vokal kommer efter, rummet, hemma. Gör den första meningen tillsammans. ' + FACIT,
      stuck: 'Barnet säger ordet högt. Kommer det en vokal efter m-ljudet, skriver det mm; slutar ordet på m, skriver det ett m. Läs rutan överst igen tillsammans.',
    },
    '2:measure-with-ruler': {
      say: '”Varje sak börjar vid 0. Läs linjalen och skriv hur många enheter lång den är.”',
      first: 'Rita en linjal på tavlan med 0 till 10. Rita ett streck som börjar vid 0 och visa var det slutar: där läser man av. Gör den första saken på bladet tillsammans.',
      stuck: 'Barnet sätter fingret där saken slutar och följer strecket ner till linjalen och läser talet där.',
    },
    '2:mystery-animal': {
      say: '”Läs de fem ledtrådarna på varje kort. Hitta djuret i bildbanken, skriv dess namn på raden och rita det i rutan.”',
      first: 'Läs djurens namn i bildbanken högt tillsammans. Läs sedan det första kortet, en ledtråd i taget, och stryk på tavlan de djur som inte passar.',
      stuck: 'Barnet läser en ledtråd i taget och stryker över de djur i bildbanken som inte passar. Det som blir kvar är svaret.',
    },
    '2:number-line-not-from-zero': {
      say: '”Tallinjen börjar inte på noll. Räkna vidare från närmaste tal och skriv talet som pilen pekar på.”',
      first: 'Rita en tallinje på tavlan med 40, 45 och 50 utskrivna och streck emellan. Sätt en pil på ett streck och räkna strecken från 45 tillsammans.',
      stuck: 'Barnet sätter fingret på det utskrivna talet närmast pilen och räknar strecken fram till pilen, ett tal för varje streck.',
    },
    '2:odd-even': {
      say: '”Ringa in varje udda tal. Titta på sista siffran, så vet ni.”',
      first: 'Skriv på tavlan: tal som slutar på 1, 3, 5, 7 och 9 är udda; tal som slutar på 0, 2, 4, 6 och 8 är jämna. Titta på några tal tillsammans: bara den sista siffran avgör.',
      stuck: 'Barnet täcker alla siffror utom den sista med fingret och tittar på listan på tavlan: udda eller jämn?',
      byType: {
        'G2-351': {
          say: '”Ringa in punkterna två och två. Skriv sedan talet som två lika stora delar, och skriv det som blir över i den lilla rutan.”',
          first: 'Rita 7 prickar på tavlan och ringa in dem två och två: tre par och en över. Skriv 7 = 3 + 3 + 1: två lika stora delar och en över, alltså är 7 udda.',
          stuck: 'Barnet ringar in två prickar i taget och räknar paren. Antalet par är en del; det som blir över skriver det i den lilla rutan.',
        },
      },
    },
    '2:plural-nouns': {
      say: '”Titta på bilderna. Det är fler än en. Skriv ordet för fler än en i rutan, så att meningen blir rätt.”',
      first: 'Skriv på tavlan: en stol – två stolar, en penna – två pennor, ett bord – två bord. Visa att ordet får olika ändelser: -ar, -or, -er, -n eller ingen alls. Läs den första meningen på bladet tillsammans och skriv ordet.',
      stuck: 'Barnet säger ”en …” och sedan ”två …” högt och lyssnar på hur ordet låter när det är flera. Sedan läser det hela meningen med ordet.',
    },
    '2:read-and-answer': {
      ...story('”Läs berättelsen noga. Ringa in det bästa svaret på varje fråga.”'),
    },
    '2:reading-in-phrases': {
      say: '”Läs texten. Bågarna visar vilka ord ni läser ihop. Läs texten flera gånger och kryssa i en ruta varje gång. Rita till sist egna bågar under de två sista meningarna.”',
      first: 'Läs början av texten högt och visa bågarna: orden under en båge läser man ihop, utan paus. Läs samma bit tillsammans i kör. Barnen läser först själva, sedan för en kompis.',
      stuck: 'Läs en båge i taget högt med barnet och låt det läsa efter. När det går bra, läser barnet två bågar i taget.',
    },
    '2:sentence-boundaries': {
      say: '”I varje mening saknas stor bokstav och skiljetecken. Skriv meningen rätt på raden.”',
      first: 'Skriv ”maja leker i parken” på tavlan. Fråga: ”Vad fattas?” Stor bokstav i början, stor bokstav i namnet Maja och punkt i slutet. Skriv meningen rätt tillsammans.',
      stuck: 'Barnet letar efter tre saker: första ordet, namn och slutet. Det ringar in dem innan det skriver meningen.',
    },
    '2:shopping-money': {
      ...money('”Varje kort frågar efter en summa. Lägg ihop priserna och skriv svaret i kronor.”', 'Skriv två priser på tavlan, till exempel 16 kr och 8 kr. Lägg ihop tillsammans: 16 + 4 = 20, och 4 till blir 24 kr. Läs det första kortet på bladet tillsammans.'),
      byType: {
        'G2-293': money('”Titta på mynten. Räkna ut hur mycket ni får tillbaka.”', 'Skriv på tavlan: priset är 14 kr, jag betalar med 20 kr. Räkna uppåt från 14 till 20: 6 kr tillbaka. Läs den första uppgiften på bladet tillsammans och räkna mynten.'),
        'G2-295': money('”Jämför två priser och räkna ut hur mycket dyrare det ena är.”', 'Skriv 18 kr och 12 kr på tavlan. Fråga: ”Hur mycket dyrare är 18 kr?” Räkna uppåt från 12 till 18: 6 kr. Läs den första uppgiften på bladet tillsammans.'),
        'G2-631': money('”Kunden betalar med en sedel. Räkna uppåt från priset till sedelns värde på tallinjen. Rita växeln och skriv hur många kronor kunden får tillbaka.”', 'Skriv på tavlan: priset är 24 kr, kunden betalar med 50 kr. Räkna uppåt på en tallinje: 24 till 30 är 6, 30 till 50 är 20, tillsammans 26 kr. Visa mynten och sedlarna som står på bladet.'),
      },
    },
    '2:sj-sound': {
      say: '”Säg vad bilden föreställer. Skriv sj, sk, skj eller stj i luckan. Skriv sedan hela ordet i rätt ruta.”',
      first: 'Skriv på tavlan: sj-ljudet kan stavas sj, sk, skj eller stj. Säg några ord tillsammans och lyssna efter sj-ljudet. Gå igenom bilderna på bladet och bestäm vad de heter. ' + FACIT,
      stuck: 'Barnet säger ordet högt och prövar att skriva det. Ser det bekant ut? Det kan leta i en bok i klassrummet efter ordet.',
    },
    '2:skip-count-5-10-100': {
      say: '”Följ hoppen från prick till prick tills bilden syns. Läs i uppgiften hur stora hoppen är.”',
      first: 'Räkna med femhopp tillsammans: 5, 10, 15, 20 … och sedan med tiohopp: 10, 20, 30 … Skriv dem på tavlan. Visa talraden längst ner på bladet: den visar ordningen.',
      stuck: 'Barnet sätter fingret på talraden längst ner och säger nästa tal högt innan det letar upp pricken.',
      byType: {
        'G2-392': {
          say: '”Hjälp figuren till målet. Räkna med femsteg, ända till 100: vid varje vägskäl går ni till nästa tal.”',
          first: 'Räkna med femsteg tillsammans från 5 till 100 och skriv talen på tavlan. Leta upp 5 i labyrinten och gå till 10 tillsammans. Visa att det vid varje vägskäl bara finns ett tal som är rätt.',
          stuck: 'Barnet säger talet det står på och nästa tal i femsteg högt, och tittar på listan på tavlan. Sedan letar det upp det talet vid vägskälet.',
        },
      },
    },
    '2:solids-in-real-life': {
      say: '”Dra ett streck från varje kropp till saken som har samma form.”',
      first: 'Säg namnen på kropparna på bladet tillsammans: klot, kub, cylinder. Fråga efter saker i klassrummet som har samma form. Gör den första kroppen på bladet tillsammans.',
      stuck: 'Fråga barnet: ”Är den rund överallt, har den kanter och hörn, eller är den rund med platta ändar?” Sedan letar det efter en sak som är likadan.',
    },
    '2:spelling-rules': {
      say: '”Säg vad bilden föreställer. Är vokalen före luckan kort, skriver ni två likadana konsonanter. Är den lång, skriver ni en. Ringa till sist in det ord i varje ordpar som tecknet visar.”',
      first: 'Skriv på tavlan: kort vokal, två konsonanter (glass); lång vokal, en konsonant (glas). Säg orden tillsammans och lyssna på vokalen. Gör den första bilden på bladet tillsammans.',
      stuck: 'Barnet säger ordet två gånger: en gång med utdragen vokal och en gång kort. Vilket låter rätt? Kort vokal, två konsonanter.',
    },
    '2:spoken-and-written-language': {
      say: '”Läs pratbubblan. Två ord säger vi på ett sätt och skriver på ett annat. Skriv meningen som den skrivs.”',
      first: 'Läs rutan på bladet högt: dom skrivs de eller dem. Visa tricket som står där: byter man ut ordet mot vi passar de, byter man mot oss passar dem. Gör den första meningen tillsammans. Sidan Till läraren är bara för dig.',
      stuck: 'Barnet prövar att byta ut dom mot vi och mot oss i meningen och säger den högt: vilket låter rätt?',
    },
    '2:symmetry-complete': {
      say: '”Varje bild är bara till hälften klar. Färglägg rutorna på andra sidan linjen så att bilden blir symmetrisk, likadan på båda sidor.”',
      first: 'Rita ett litet rutnät med en linje i mitten på tavlan. Färglägg några rutor på ena sidan och färglägg tillsammans spegelbilden på andra sidan: lika långt från linjen.',
      stuck: 'Barnet räknar hur många rutor från linjen en färgad ruta ligger och färglägger rutan lika långt bort på andra sidan.',
      byType: {
        'G1-432': {
          say: '”Spåra den streckade halvan så att båda sidorna av bilden blir likadana.”',
          first: 'Rita en halv bild vid en linje på tavlan och rita den andra halvan tillsammans, som i en spegel. Visa sedan den streckade halvan på bladet.',
          stuck: 'Barnet följer den streckade halvan med fingret först och sedan med pennan. Jämför sedan med den hela halvan.',
        },
        'G2-268': {
          say: '”Bilderna ligger på sidan. Varje bild är bara till hälften klar: färglägg rutorna under linjen så att bilden blir symmetrisk.”',
          first: 'Rita ett litet rutnät med en vågrät linje på tavlan. Färglägg några rutor ovanför linjen och färglägg tillsammans spegelbilden under: lika långt från linjen.',
          stuck: 'Barnet räknar hur många rutor ovanför linjen en färgad ruta ligger och färglägger rutan lika långt under linjen.',
        },
      },
    },
    '2:symmetry-line': {
      say: '”Är den streckade linjen en symmetrilinje? Ringa in ja eller nej.”',
      first: 'Rita ett hjärta på tavlan och dra en linje rakt ner i mitten: båda sidorna är likadana, alltså en symmetrilinje. Dra sedan en sned linje: nu är sidorna olika.',
      stuck: 'Barnet tänker sig att det viker bilden längs linjen: skulle båda halvorna passa precis på varandra?',
    },
    '2:synonyms': {
      say: '”Läs det stora ordet på varje kort och ringa in ordet under som betyder samma sak.”',
      first: 'Skriv ”glad” på tavlan och fråga efter ord som betyder samma sak: lycklig, nöjd. Förklara att de kallas synonymer. Läs det första kortet på bladet och alla orden under tillsammans.',
      stuck: 'Barnet sätter in varje ord i en mening i stället för det stora ordet: ”Hon var …” Vilket ord betyder samma sak?',
    },
    '2:tangram-orientation': {
      say: '”Titta på varje skuggbild. Ringa in den lösning som ligger precis likadant. Vridna eller spegelvända figurer passar inte.”',
      first: 'Visa den första skuggbilden på bladet. Jämför bitarna i lösningarna med skuggan tillsammans: pekar trianglarna åt samma håll? Visa att en lösning som är vriden inte räknas.',
      stuck: 'Barnet jämför en bit i taget: var ligger den stora triangeln i skuggan, och var ligger den i lösningen?',
    },
    '2:text-features': {
      say: '”Läs frågorna. Titta i innehållet och skriv på vilken sida ni ska leta. Läs sidan i faktaboken och skriv svaret.”',
      first: 'Faktabokens sidor kommer efter frågesidan i utskriften; dela ut dem tillsammans. Visa innehållsförteckningen och läs den högt. Läs den första frågan och leta upp sidan tillsammans. Den sista sidan, Till läraren, är bara för dig.',
      stuck: 'Läs frågan med barnet och fråga: ”Vilket ord i frågan finns också i innehållet?” Sedan bläddrar barnet till den sidan och läser.',
    },
    '2:time-5-min-quarter': {
      say: '”Läs varje klocka och ringa in tiden som passar.”',
      first: 'Rita en urtavla på tavlan. Räkna med femhopp runt urtavlan tillsammans: 5, 10, 15 … Visa kvart över (den långa visaren på 3), halv (på 6) och kvart i (på 9). Läs den första klockan på bladet tillsammans.',
      stuck: 'Barnet läser den korta visaren först. Sedan räknar det i femhopp från 12 fram till den långa visaren.',
    },
    '2:tj-sound': {
      say: '”Säg vad bilden föreställer. Skriv tj, k eller kj i luckan. Ringa sedan in ordet med tj-ljud i varje ordpar.”',
      first: 'Skriv på tavlan: tj-ljudet kan stavas tj, k eller kj. Säg några ord tillsammans och lyssna efter tj-ljudet. Gå igenom bilderna på bladet och bestäm vad de heter. ' + FACIT,
      stuck: 'Barnet säger ordet högt. Kommer en mjuk vokal efter k, låter k som tj. Det prövar också tj och kj och tittar vad som ser bekant ut.',
    },
    '2:two-meanings-in-sentences': {
      say: '”Läs meningen. Vilken betydelse har ordet här? Kryssa i den bild som passar.”',
      first: 'Säg ett ord med två betydelser och två meningar till: ”Jag har ont i benet” och ”Hunden gnager på ett ben.” Visa att meningen avgör betydelsen. Läs den första meningen på bladet tillsammans. ' + FACIT,
      stuck: 'Läs meningen med barnet och fråga: ”Vad handlar meningen om?” Sedan jämför barnet med de två bilderna.',
    },
    '2:two-step-word-problems': {
      say: '”Läs varje räknehändelse. Räkna först det första steget och sedan det andra. Skriv talen i rutorna.”',
      first: 'Läs den första räknehändelsen högt tillsammans. Fråga: ”Vad händer först? Vad händer sedan?” Skriv de två uträkningarna på tavlan, en i taget.',
      stuck: 'Läs räknehändelsen med barnet en mening i taget och skriv uträkningen för varje mening. Svaret på det första steget är starttalet för det andra.',
      byType: {
        'G2-506': {
          say: '”Läs varje räknehändelse. Om frågan saknas, skriver ni en egen fråga. Skriv sedan uträkningen och svaret.”',
          first: 'Läs den första räknehändelsen högt tillsammans. Fråga: ”Vad skulle man kunna fråga här?” Skriv en fråga på tavlan, och sedan uträkning och svar.',
          stuck: 'Fråga barnet: ”Vad händer i berättelsen? Blir det fler eller färre?” En fråga börjar ofta med ”Hur många …”.',
        },
        'G2-512': {
          say: '”Läs varje räknehändelse. Skriv de två tal ni vet i blocken och i den streckade delen, och ett frågetecken för talet ni söker. Skriv en uträkning och sedan svaret.”',
          first: 'Rita två block på tavlan, ett långt och ett kortare, och visa den streckade delen: skillnaden. Skriv 84 och 46 och räkna ut skillnaden tillsammans: 84 − 46 = 38. Läs den första räknehändelsen på bladet tillsammans.',
          stuck: 'Läs räknehändelsen med barnet och fråga: ”Vilket är det största talet? Söker vi skillnaden eller ett av talen?” Barnet skriver talen i blocken först.',
        },
      },
    },
    '2:vowel-length-word-pairs': {
      say: '”Läs meningen med båda orden. Ringa in ordet som passar. Läs sedan meningen högt.”',
      first: 'Skriv glas och glass på tavlan och läs dem: lång vokal och kort vokal. Säg en mening med vart och ett. Läs den första meningen på bladet tillsammans med båda orden. ' + FACIT,
      stuck: 'Barnet läser meningen två gånger, en gång med varje ord: vilken mening låter rätt? Kort vokal skrivs med två konsonanter.',
    },
  },
};
