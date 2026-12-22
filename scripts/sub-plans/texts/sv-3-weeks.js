'use strict';
/**
 * Vikarielektioner (guest teacher scripts), language sv, teaching points of åk 3: matematik (Stage F, the Swedish week
 * lessons and the lessons of the times of year) and svenska (added 2026-12-13 with plan-3-literacy, the pages of SV-3a
 * and SV-3b). Every point gets its whole script, true of EVERY page of its types (no answers and no pictures of one
 * page; a block hands out three levels, so a script names what every level shares and sends the vikarie to the
 * instruction on the page where the levels differ). Written from the printed text of the pages
 * (out/sub-plans/thumbs/text, and the text dumps of SV-3a/SV-3b), du-form to the vikarie, ”…” for what to say to the
 * class. Merged into frontend/content/sub-plans/scripts/sv.json by scripts/sub-plans/apply-texts.js.
 */
const FACIT = 'Facit står på sidan Till läraren, sist i utskriften; den sidan delar du inte ut.';
const table = (n) => ({
  say: '”Det här är ' + n + ':ans tabell. Multiplicera talen i varje uppgift och skriv produkten i rutan.”',
  first: 'Räkna ' + n + ':ans tabell högt tillsammans i hopp: ' + [1, 2, 3, 4, 5].map((k) => k * n).join(', ') + ' … ända till ' + 10 * n + '. Skriv hoppen på tavlan. Visa att ' + n + ' · 4 är fyra hopp. Uppgifterna på bladet kan också stå baklänges, från 10 ner till 1.',
  stuck: 'Barnet räknar hoppen på fingrarna: ett finger för varje hopp på ' + n + '. Det kan också börja från ett svar det kan, som ' + n + ' · 5 = ' + 5 * n + ', och räkna ett hopp till eller ett hopp tillbaka.',
});

module.exports = {
  loc: 'sv',
  points: {
    '3:area-model': {
      say: '”Räkna rutorna i rektangeln. Gör klart multiplikationen.”',
      first: 'Rita en rektangel med 3 rader och 5 rutor i varje rad på tavlan. Räkna raderna och rutorna i en rad: 3 · 5 = 15. Visa att man inte behöver räkna varje ruta en och en.',
      stuck: 'Barnet räknar rutorna i en rad och hur många rader det är. Sedan räknar det rad för rad i hopp: fem, tio, femton.',
    },
    '3:arithmetic-patterns': {
      say: '”Hitta regeln i varje rad: hur mycket ökar eller minskar talen? Skriv talen som saknas.”',
      first: 'Skriv 20, 25, 30, __, 40 på tavlan. Fråga: ”Hur mycket ökar det varje gång?” Skriv skillnaden mellan talen ovanför och fyll i luckan tillsammans. Gör den första raden på bladet tillsammans.',
      stuck: 'Barnet räknar ut skillnaden mellan två tal som står bredvid varandra och skriver den mellan dem. Sedan använder det samma skillnad i luckan. Två luckor i rad betyder två hopp.',
    },
    '3:column-regrouping': {
      say: '”Räkna ut varje uppgift med uppställning. Kom ihåg att växla när det behövs.”',
      first: 'Skriv 47 + 38 uppställt på tavlan. Räkna entalen först: 7 + 8 = 15. Skriv 5 och växla 1 tiotal, som du skriver ovanför tiotalen. Räkna sedan tiotalen: 1 + 4 + 3 = 8. Svaret är 85.',
      stuck: 'Barnet börjar alltid med entalen. Blir det 10 eller mer, skriver det entalet nederst och en liten etta ovanför tiotalen.',
    },
    '3:commutative': {
      say: '”Båda rutnäten visar lika många. Gör klart båda multiplikationerna.”',
      first: 'Rita 2 rader med 5 prickar på tavlan och vrid den sedan: 5 rader med 2 prickar. Visa att 2 · 5 och 5 · 2 är lika mycket, 10. Gör den första uppgiften på bladet tillsammans.',
      stuck: 'Barnet räknar ut den uppgift det tycker är lättast. Den andra får samma svar.',
    },
    '3:division-sharing': {
      say: '”Dela högen lika i lådorna. Skriv hur många varje låda får.”',
      first: 'Rita 12 prickar och 3 lådor på tavlan. Dela ut en prick i taget till varje låda, runt, tills alla är slut: 4 i varje. Skriv 12 / 3 = 4.',
      stuck: 'Barnet ritar en prick i taget i varje låda, runt och runt, och stryker samtidigt över en sak i högen. När högen är slut räknar det prickarna i en låda.',
    },
    '3:estimate-by-rounding': {
      say: '”Avrunda båda talen till närmaste tiotal och skriv dem i rutorna. Addera sedan de avrundade talen.”',
      first: 'Skriv regeln på tavlan: slutar talet på 0 till 4 avrundar man nedåt till tiotalet, på 5 till 9 uppåt. Visa pilarna på bladet: avrunda nedåt och avrunda uppåt. Gör den första uppgiften tillsammans.',
      stuck: 'Barnet tittar bara på entalssiffran och på regeln på tavlan: nedåt eller uppåt? Sedan skriver det tiotalet och adderar tiotalen.',
    },
    '3:fraction-unit-build': {
      say: '”Skriv bråket som de färgade delarna visar.”',
      first: 'Rita en cirkel delad i 4 lika delar på tavlan och färglägg 1. Visa: nämnaren nederst är hur många delar det finns, täljaren överst är hur många som är färgade, alltså 1/4. Färglägg en del till: 2/4.',
      stuck: 'Barnet räknar alla delarna först och skriver talet nederst. Sedan räknar det de färgade delarna och skriver talet överst.',
    },
    '3:input-output': {
      say: '”Varje maskin använder sin regel på varje tal som åker in. Fyll i talen som saknas.”',
      first: 'Rita en maskin på tavlan med regeln +7. Skriv 5 → 12 och 10 → 17. Visa sedan baklänges: kommer 20 ut, vad åkte in? 20 − 7 = 13.',
      stuck: 'Barnet läser regeln och använder den på talet som åker in. Saknas talet som åker in, använder det motsatt räknesätt på talet som kommer ut.',
    },
    '3:muldiv-word-problems': {
      say: '”Läs räknehändelsen. Fördela sakerna lika i lådorna och skriv sedan svaret.”',
      first: 'Läs den första räknehändelsen högt tillsammans. Fråga: ”Hur många saker? Hur många lådor eller kompisar?” Rita lådorna på tavlan och dela ut en i taget.',
      stuck: 'Barnet ritar en prick i taget i varje låda, runt och runt, tills alla sakerna är utdelade, och räknar sedan prickarna i en låda.',
      byType: {
        'G3-370': {
          say: '”Läs varje räknehändelse. Ta hjälp av bilden. Skriv svaret i rutan och skriv sedan klart svarsmeningen.”',
          first: 'Läs den första räknehändelsen högt tillsammans. Fråga: ”Är det lika stora grupper som ska läggas ihop, eller ska något delas lika?” Skriv uträkningen på tavlan och sedan svarsmeningen.',
          stuck: 'Läs räknehändelsen med barnet och ringa in talen. Barnet ritar lådor eller grupper och prickar för sakerna och räknar.',
        },
      },
    },
    '3:mult-div-relationship': {
      say: '”Använd rutnätet för att göra klart alla fyra uppgifterna: två multiplikationer och två divisioner.”',
      first: 'Rita 3 rader med 4 prickar på tavlan. Skriv tillsammans: 3 · 4 = 12, 4 · 3 = 12, 12 / 3 = 4 och 12 / 4 = 3. Visa att alla fyra handlar om samma tre tal.',
      stuck: 'Barnet räknar ut en multiplikation först. Divisionerna använder samma tre tal: det stora talet delat med ett av de små blir det andra.',
    },
    '3:mult-number-line': {
      say: '”Följ de lika stora hoppen från noll. Skriv varje tal ni landar på.”',
      first: 'Rita en tallinje från 0 på tavlan och gör hopp på 3: 3, 6, 9, 12. Skriv talen ovanför hoppen. Visa att fyra hopp på 3 är 4 · 3 = 12.',
      stuck: 'Barnet läser av hur stort det första hoppet är och lägger till lika mycket för varje nytt hopp.',
    },
    '3:parity-of-sums': {
      say: '”Räkna inte ut summan. Titta på det understrukna entalet i båda talen, använd tabellen och kryssa i om summan blir udda eller jämn.”',
      first: 'Läs tabellen överst på bladet högt: jämnt plus jämnt blir jämnt, udda plus udda blir jämnt, jämnt plus udda blir udda. Visa med ett exempel på tavlan: 3 + 5 = 8, udda plus udda är jämnt. Gör den första uppgiften tillsammans.',
      stuck: 'Barnet tittar bara på de två understrukna siffrorna och skriver u eller j över dem. Sedan letar det upp paret i tabellen.',
    },
    '3:partition-equal-areas': {
      say: '”Ringa in varje figur som är delad i lika stora delar.”',
      first: 'Rita två cirklar på tavlan: en delad rakt i mitten och en delad snett. Fråga: ”Är delarna lika stora?” Bara den första är delad i halvor.',
      stuck: 'Barnet jämför delarna med varandra: skulle de passa precis på varandra? Är en del större, är figuren inte delad lika.',
    },
    '3:perimeter': {
      say: '”Räkna enhetskanterna runt varje rektangel. Skriv omkretsen.”',
      first: 'Rita en rektangel på rutor på tavlan, 4 rutor lång och 2 rutor hög. Räkna kanterna runt hela figuren tillsammans: 4 + 2 + 4 + 2 = 12. Visa att man räknar kanterna, inte rutorna.',
      stuck: 'Barnet sätter en prick i ett hörn och räknar kanterna runt hela rektangeln, med ett litet streck på varje kant det räknat.',
    },
    '3:right-angles': {
      say: '”Ringa in varje rät vinkel, ett hörn som i en kvadrat.”',
      first: 'Visa ett hörn på ett papper: det är en rät vinkel. Rita några vinklar på tavlan, en rät, en spetsig och en trubbig, och prova med pappershörnet tillsammans.',
      stuck: 'Barnet lägger hörnet på ett papper mot vinkeln: passar det precis, är vinkeln rät.',
    },
    '3:rounding': {
      say: '”Titta på pricken på tallinjen. Ringa in det hundratal som pricken ligger närmast.”',
      first: 'Rita en tallinje från 400 till 500 på tavlan och markera 450 i mitten. Sätt en prick nära 400 och en nära 500 och fråga vilket hundratal som är närmast.',
      stuck: 'Barnet jämför avståndet från pricken till hundratalen på båda sidor. Ligger pricken före mitten, är det närmaste hundratalet det mindre.',
      byType: {
        'G3-390': {
          say: '”Ringa in varje tal som avrundas till talet högst upp. Titta på entalssiffran i varje tal.”',
          first: 'Skriv regeln på tavlan: slutar talet på 0 till 4 avrundar man nedåt, på 5 till 9 uppåt. Skriv talet högst upp på bladet på tavlan och pröva två tal tillsammans: avrundas de dit?',
          stuck: 'Barnet avrundar varje tal till närmaste tiotal med regeln och jämför med talet högst upp. Är det samma, ringar det in talet.',
        },
        'G3-387': {
          say: '”Avrundas varje tal uppåt eller nedåt till närmaste tiotal? Skriv det i rätt låda.”',
          first: 'Skriv regeln på tavlan: slutar talet på 0 till 4 avrundar man nedåt, på 5 till 9 uppåt. Gör två tal tillsammans och skriv dem i rätt låda. Det gäller också tresiffriga tal: bara entalssiffran avgör.',
          stuck: 'Barnet täcker alla siffror utom entalssiffran och tittar på regeln på tavlan: nedåt eller uppåt?',
        },
      },
    },
    '3:same-area': {
      say: '”Ringa in rektangeln som täcker lika många rutor som figuren.”',
      first: 'Rita en figur på rutor på tavlan och räkna rutorna tillsammans. Rita två rektanglar till, en med lika många rutor och en med fler. Räkna båda och jämför.',
      stuck: 'Barnet räknar rutorna i figuren och sedan i varje rektangel, och sätter en prick i varje ruta det har räknat.',
    },
    '3:thermometer': {
      say: '”Läs varje termometer och skriv temperaturen den visar.”',
      first: 'Rita en termometer på tavlan med 0, 5, 10, 15 och 20 och streck emellan. Visa: man läser av där den röda stapeln slutar. Räkna strecken från närmaste tal tillsammans.',
      stuck: 'Barnet sätter fingret där stapeln slutar, hittar närmaste tal under och räknar strecken uppåt.',
    },
    '3:time-12-24': {
      say: '”Titta på varje tid. Ringa in samma tid skriven på det andra sättet.”',
      first: 'Skriv på tavlan: på eftermiddagen och kvällen lägger man till 12. Klockan 4 på eftermiddagen är 16:00, och 20:30 är halv nio på kvällen. Gör den första uppgiften tillsammans.',
      stuck: 'Barnet frågar sig: ”Är det före eller efter tolv på dagen?” Efter tolv lägger det till eller drar ifrån 12.',
    },
    '3:time-to-minute': {
      say: '”Läs varje klocka på minuten och ringa in tiden som passar.”',
      first: 'Rita en urtavla på tavlan. Visa: den korta visaren ger timmen. Den långa visaren: räkna i femhopp fram till närmaste tal och sedan minutstrecken ett i taget. Läs den första klockan tillsammans.',
      stuck: 'Barnet läser timmen först, sedan räknar det fem, tio, femton fram till talet före den långa visaren och räknar till sist de små strecken.',
    },
    '3:times-tables': {
      ...table(2),
      byType: {
        'G3-367': table(3),
        'G3-365': table(5),
        'G3-405': {
          ...table(9),
          stuck: 'Barnet räknar hoppen på fingrarna. Det kan också använda tiotabellen: 9 · 4 är 10 · 4 minus 4, alltså 36.',
        },
        'G3-407': {
          say: '”Multiplicera talet först i raden med talet överst i kolumnen. Skriv produkten i varje tom ruta.”',
          first: 'Visa tabellen på bladet: talen överst och talen först i varje rad. Peka på en tom ruta och följ raden till vänster och kolumnen uppåt. Räkna ut den tillsammans.',
          stuck: 'Barnet använder rutorna som redan är ifyllda i samma rad: varje ruta till höger är ett hopp mer.',
        },
      },
    },

    // ——— svenska åk 3 (SV-3a, SV-3b) ———
    '3:prepare-reading-aloud': {
      say: '”Läs texten flera gånger, först tyst för dig själv och sedan högt för en kompis. Läs orden under en läsbåge i ett andetag och gör en liten paus vid punkt. Ringa in vem som säger repliken. Kompisen som lyssnar färglägger stjärnorna.”',
      first: 'Läs texten högt för klassen en gång, lugnt och med inlevelse, medan barnen följer med på bladet. Visa läsbågarna: orden under en båge läses i ett andetag. Visa att ett pratminus betyder att någon säger något, och läs en replik med personens röst. På det svåraste bladet ritar barnet först egna läsbågar under stycke 2. Dela sedan in klassen två och två vid bänkarna; de turas om att läsa och lyssna, med låg röst. ' + FACIT,
      stuck: 'Läs första stycket tillsammans med barnet, båge för båge, och låt barnet läsa samma rader efter dig. För replikerna letar barnet upp meningen i texten och läser orden efter den: där står vem som säger den.',
    },
    '3:story-evidence': {
      say: '”Läs texten. Svara på varje fråga med frågans färg och stryk under ledtråden i texten med samma färg. Ibland står svaret i texten. Ibland får du tänka själv, då står svaret mellan raderna.”',
      first: 'Skriv på tavlan: Svaret står i texten. Tänk själv, svaret står mellan raderna. Läs texten högt en gång medan barnen följer med. Gör den första frågan tillsammans: leta upp meningen som svarar och stryk under den. Ta sedan en fråga om hur någon känner sig eller varför något händer och fråga: ”Vad i texten får oss att tro det?” Barnen behöver färgpennor. ' + FACIT,
      stuck: 'Läs frågan med barnet och fråga: ”Var i texten handlar det om det här?” Barnet läser den delen högt och letar efter frågans ord. Står svaret inte där, frågar du: ”Hur vet du det? Vilken mening visar det?”',
    },
    '3:characters-actions': {
      say: '”Läs berättelsen. Rita huvudpersonens ansikte i början, i mitten och i slutet. Skriv eller ringa in känslan och visa vilken mening i texten som berättar det.”',
      first: 'Läs berättelsen högt medan barnen följer med. Stanna efter början och fråga: ”Hur känner sig huvudpersonen nu? Hur vet vi det?” Visa att texten sällan säger känslan rakt ut; vi förstår den av det personen gör. Läs orden i ordbanken tillsammans om bladet har en. ' + FACIT,
      stuck: 'Barnet läser en del av berättelsen i taget. Fråga: ”Vad gör personen här? Hur skulle du känna dig då?” Barnet väljer ett ord för känslan och letar sedan upp meningen som visar den.',
    },
    '3:central-message': {
      say: '”Läs fabeln. Vad vill berättelsen lära oss? Kryssa i eller skriv budskapet. Skriv och rita sedan vad berättelsen påminner dig om.”',
      first: 'Förklara: en fabel är en kort berättelse, ofta om djur, som vill lära oss något. Budskapet är det berättelsen vill säga. Läs fabeln högt medan barnen följer med. Fråga: ”Vad lärde sig djuren?” Låt några barn säga det med egna ord innan de börjar skriva. ' + FACIT,
      stuck: 'Fråga barnet: ”Hur var det i början, och hur blev det i slutet? Vad har ändrats?” Det som ändrades leder ofta till budskapet. Har bladet svar att kryssa i, prövar ni varje svar mot berättelsen.',
    },
    '3:future-tense': {
      say: '”Färglägg rutan vid varje verb med färgen för i går, i dag eller i morgon. Gör sedan skrivuppgiften längst ner på bladet.”',
      first: 'Rita tre kolumner på tavlan: i går (dåtid), i dag (nutid) och i morgon (framtid). Skriv: jag lekte, jag leker, jag ska leka eller jag kommer att leka. Visa att framtid har ett hjälpord, ska eller kommer att. Gör de första verben på bladet tillsammans och bestäm vilken färg som hör till vilken tid. ' + FACIT,
      stuck: 'Barnet sätter i går, i dag eller i morgon framför verbet och lyssnar: ”i går drack jag” låter rätt. Står det ska eller kommer att, är det framtid. Verb som drack och tog är dåtid fast de inte slutar på -de.',
    },
    '3:parts-of-speech': {
      say: '”Läs texten och färglägg orden efter ordklass med färgerna på bladet. Testa ordet först. Skriv sedan tre ord av varje sort i tabellen.”',
      first: 'Skriv testerna på tavlan. Substantiv: går det att säga en eller ett framför? Verb: går det att säga jag eller att framför? Adjektiv: säger hur något är. Pronomen: står i stället för ett substantiv, till exempel han, hon, den och de. Testa tre ord från bladets text tillsammans. På det lättaste bladet färglägger barnen bara substantiv och verb. ' + FACIT,
      stuck: 'Barnet tar ett ord i taget och prövar testerna högt: ”en katt” låter rätt, alltså substantiv. ”Jag sover” låter rätt, alltså verb. Säger ordet hur något är, som grå eller snabb, är det ett adjektiv. Namn som Elsa och Ali är också substantiv, fast man inte kan säga en framför.',
    },
    '3:story-opening': {
      say: '”Läs inledningarna. Dra ett streck från varje inledning till rätt sort: beskriver platsen, börjar med ett ljud, börjar med en fråga eller berättar om en person. Gör sedan skrivuppgiften på bladet.”',
      first: 'Skriv de fyra sorterna på tavlan och ge ett exempel på varje till samma berättelse, till exempel om en skattkista: ”Krasch!” (ett ljud), ”Har du någonsin hittat en skatt?” (en fråga), ”Stranden var tom och vinden ven.” (platsen), ”Max var alltid nyfiken.” (en person). Fråga: ”Vilken vill du läsa mer av?” ' + FACIT,
      stuck: 'Barnet tittar på första ordet och på tecknet: ett ljudord med utropstecken, ett frågetecken, en person eller en plats? Till sin egen inledning väljer det en sort och börjar som exemplet på tavlan.',
    },
    '3:describe-the-setting': {
      say: '”Titta på bilden av platsen och tänk dig att du är där. Skriv vad du ser, hör, känner och luktar. Beskriv sedan platsen med tre meningar.”',
      first: 'Skriv en plats på tavlan, till exempel stranden. Fråga efter varje sinne: ”Vad ser vi? Vad hör vi? Hur känns det? Hur luktar det?” Skriv några ord under varje rubrik. Gör sedan en mening av två eller tre av orden tillsammans. Det finns inget facit; allt som passar platsen är rätt.',
      stuck: 'Barnet blundar och tänker sig platsen. Fråga: ”Vad hör du där? Är det varmt eller kallt?” Barnet skriver ett ord i taget och gör sedan en mening av två av orden. Det lättaste bladet har ord att välja bland.',
    },
    '3:time-words-in-stories': {
      say: '”Skriv ett sambandsord i varje ruta så att berättelsen hänger ihop. Gör sedan uppgiften längst ner på bladet.”',
      first: 'Skriv sambandsord på tavlan: först, sedan, efter en stund, när, medan, plötsligt, då, till slut. Skriv fyra korta meningar som alla börjar med Sedan och läs dem högt: det låter tjatigt. Byt ut sedan mot andra sambandsord tillsammans. Andra ord som passar är också rätt. ' + FACIT,
      stuck: 'Barnet läser meningen före och meningen efter rutan och väljer ett ord från tavlan: händer det först, samtidigt, plötsligt eller sist?',
    },
    '3:dialogue-and-description': {
      say: '”Skriv det personerna säger som repliker: varje replik på en ny rad med ett pratminus först. Skriv också ett ord för hur personen säger det, till exempel ropade eller viskade.”',
      first: 'Skriv på tavlan: – Kom hit! ropade Ella. Visa pratminuset, att repliken står först och att ropade och namnet kommer efter. Skriv orden för att säga: sa, frågade, ropade, viskade, svarade. Gör den första repliken på bladet tillsammans. På det svåraste bladet skriver barnet en egen dialog. Andra ord för att säga som passar är också rätt. ' + FACIT,
      stuck: 'Barnet skriver av bubblans ord efter pratminuset och frågar sig: ”Säger hen det högt, tyst, eller är det en fråga?” Sedan väljer det ett ord från tavlan och skriver namnet.',
    },
    '3:revise-a-story': {
      say: '”Läs texten och gå igenom checklistan: kryssa i ja eller inte än. Skriv sedan två stjärnor, två saker som är bra, och en önskan, en sak som kan bli bättre.”',
      first: 'Förklara att texten på bladet är ett exempel som klassen ger respons på, som snälla läsare. Skriv på tavlan: Stjärna: Det här är bra … Önskan: Du kan … Läs texten högt och gå igenom den första punkten i checklistan tillsammans. Har bladet raden Skribenten skriver, fyller barnet i den som om det vore hens egen text. ' + FACIT,
      stuck: 'Barnet läser en punkt i checklistan i taget och letar i texten: finns det en inledning som säger vem, var och när? En önskan börjar med ”Du kan …” och handlar om en sak i texten.',
    },
    '3:folk-tale-features': {
      say: '”Läs sagan och leta efter folksagans kännetecken. Stryk under med färgen vid tecknet och skriv vad du hittade.”',
      first: 'Skriv kännetecknen på tavlan: börjar med Det var en gång, något finns det tre av, gott och ont, trolldom, lyckligt slut. Fråga efter en saga barnen kan, till exempel Guldlock och de tre björnarna: vad finns det tre av? Läs sedan sagan på bladet högt medan barnen följer med. Barnen behöver färgpennor. ' + FACIT,
      stuck: 'Ta ett kännetecken i taget. Barnet läser första meningen (Det var en gång?) och sista stycket (lyckligt slut?). För trolldom letar det efter något som inte kan hända på riktigt.',
    },
    '3:norse-myths': {
      say: '”Läs myten om de nordiska gudarna. Gör korten om Tor, Oden och Loke och visa vad myten förklarar.”',
      first: 'Berätta kort: förr i tiden trodde man i Norden på gudar som Tor, Oden och Loke, och myterna förklarade sådant man inte förstod, till exempel åskan. Läs myten högt medan barnen följer med. Fråga: ”Vad kan Tor? Vad har han för föremål? Hur är han?” ' + FACIT,
      stuck: 'Barnet letar upp gudens namn i texten och läser meningarna runt namnet. Där står vad guden kan, vad den har och hur den är.',
    },
    '3:poem-rhyme-simile-repetition': {
      say: '”Läs dikten eller dikterna på bladet. Ringa in orden som rimmar. Klappa rad 1 i den dikt som bladet säger och sätt ett streck för varje klapp. Gör sedan resten av uppgifterna på bladet.”',
      first: 'Läs en dikt på bladet högt två gånger. Fråga: ”Vilka ord låter lika i slutet?” Visa hur man klappar en rad: en klapp för varje stavelse och ett streck för varje klapp. Klappa rad 1 tillsammans, lugnt. ' + FACIT,
      stuck: 'Barnet läser de sista orden på raderna högt efter varandra: låter de lika i slutet? Vid klappandet säger det raden långsamt och klappar för varje stavelse.',
    },
    '3:write-a-poem': {
      say: '”Skriv en egen dikt. Följ mallen på bladet och ta hjälp av orden i rutan.”',
      first: 'Visa mallen: på det lättaste bladet skriver barnet sitt namn uppifrån och ner och en rad som börjar med varje bokstav, på mellannivån en dikt på fem rader och på det svåraste fyra rader där raderna rimmar två och två. Gör en femradig dikt tillsammans på tavlan om något klassen väljer: ett ord om vad dikten handlar om, två ord som beskriver, tre ord om vad som händer, en mening om en känsla och ett ord som avslutar. En dikt har inget rätt svar; sidan Till läraren visar bara mallen.',
      stuck: 'Barnet börjar med ett ord ur rutan på bladet och säger raden högt innan det skriver. Det får gärna stryka och pröva igen.',
    },
    '3:know-an-author': {
      say: '”Läs om författaren. Leta reda på fakta och fyll i författarporträttet. Rita på tidslinjen när författaren levde.”',
      first: 'Fråga vilka böcker av Astrid Lindgren eller Elsa Beskow barnen känner till. Läs texten på bladet högt. Visa tidslinjen: hitta året författaren föddes och året hon dog och dra ett streck mellan dem. ' + FACIT,
      stuck: 'Barnet läser en rad i porträttet, till exempel Född år, och letar efter ett årtal i texten. För kända böcker letar det efter boktitlar, som börjar med stor bokstav.',
    },
    '3:comics-and-picture-books': {
      say: '”Titta på serien. Ringa in pratbubblor, tankebubblor och ljudord med rätt färg. Gör sedan uppgiften på bladet: skriv i de tomma bubblorna eller planera och rita en egen serie.”',
      first: 'Rita en pratbubbla med en spets mot munnen och en tankebubbla med små ringar under på tavlan, och skriv ett ljudord, till exempel PANG! Fråga vad skillnaden är: det man säger hörs, det man tänker hörs inte. Bestäm färgerna efter färgerna på bladet. Ska barnen rita en egen serie, planerar de den i dag och ritar de första rutorna; resten får de göra klart en annan gång. ' + FACIT,
      stuck: 'Barnet tittar på bubblans form: en spets betyder att någon säger något, små ringar att någon tänker. Ljudord står ofta med stora bokstäver.',
    },
    '3:och-or-att': {
      say: '”Testa med ska framför ordet efter luckan. Låter det rätt, är det att. Annars är det och. Skriv eller ringa in rätt ord.”',
      first: 'Skriv på tavlan: Jag tycker om __ baka. Jag köper mjöl __ socker. Säg ”ska baka”: det låter rätt, alltså att. ”Ska socker” låter inte rätt, alltså och. Visa att båda orden ofta uttalas å; därför blir det lätt fel. ' + FACIT,
      stuck: 'Barnet läser ordet efter luckan och sätter ska framför högt: ”ska spela”. Låter det rätt, skriver det att.',
    },
    '3:answer-with-evidence': {
      say: '”Faktatexten står på nästa sida. Läs den först. Svara på frågorna och kryssa i under vilken mellanrubrik du hittade svaret.”',
      first: 'Visa faktatexten och mellanrubrikerna: de säger vad varje stycke handlar om. Läs texten högt medan barnen följer med. Gör den första frågan tillsammans: ”Vilken mellanrubrik passar frågan?” Leta där först. ' + FACIT,
      stuck: 'Barnet läser frågan och väljer den mellanrubrik som passar bäst. Sedan läser det bara det stycket och letar efter frågans ord.',
    },
    '3:text-features-search-tools': {
      say: '”Faktaboken står på nästa sida. Leta i innehållsförteckningen eller i registret och skriv sidnumret. Kryssa i var du letade när bladet ber om det.”',
      first: 'Förklara: innehållsförteckningen står först i en bok och visar kapitlen i ordning, med sidan där varje kapitel börjar. Registret står sist och visar enskilda ord i bokstavsordning. Fråga: ”Var letar du om du vill läsa ett helt kapitel? Om du söker ett enda ord?” ' + FACIT,
      stuck: 'Barnet frågar sig: är det ett stort ämne, ett helt kapitel, eller ett enda ord? Ett enda ord letar det upp i registret efter första bokstaven.',
    },
    '3:search-words': {
      say: '”Läs frågan. Skriv eller ringa in bra sökord. Titta sedan i träfflistan, ringa in den bästa träffen och skriv varför.”',
      first: 'Läs den första frågan på bladet högt och stryk under de viktiga orden tillsammans, de som säger vad frågan handlar om. Det är sökorden; små ord som hur, en och vad behövs inte. Visa träfflistan på bladet och fråga: ”Vilken träff svarar på frågan? Är det fakta, reklam eller en saga?” Allt görs på papperet. ' + FACIT,
      stuck: 'Barnet stryker under de ord i frågan som säger vad den handlar om. I träfflistan letar det efter träffen som handlar om samma sak och ger fakta, inte en butik, en blogg eller en saga.',
    },
    '3:who-wrote-it-and-why': {
      say: '”Läs texterna. Ringa in vem som har skrivit varje text, varför, och om man kan lita på allt i texten.”',
      first: 'Skriv på tavlan: sälja, informera, underhålla, säga vad man tycker. Ge exempel: reklam vill sälja, en faktabok vill informera, en saga vill underhålla och en kompis säger vad hen tycker. Läs den första texten högt och fråga: ”Vem har skrivit det här? Varför?” ' + FACIT,
      stuck: 'Barnet letar efter ledtrådar: står det köp, pris eller bäst i världen? Då vill någon sälja. Står det fakta och siffror? Då vill någon informera.',
    },
    '3:take-notes-and-sort': {
      say: '”Läs texten. Skriv två eller tre stödord för varje stycke i tankekartan. Berätta sedan för en kompis med hjälp av stödorden.”',
      first: 'Förklara: stödord är de viktigaste orden, de som hjälper dig att minnas. Läs det första stycket högt och fråga: ”Vilka ord är viktigast här?” Skriv två eller tre på tavlan och visa att man inte skriver hela meningar. Berättandet sker två och två vid bänkarna, med låg röst. ' + FACIT,
      stuck: 'Barnet läser ett stycke i taget och frågar sig: ”Vad handlar det här om?” Det skriver orden som svarar, oftast substantiv.',
    },
    '3:maps-diagrams-photos': {
      say: '”Läs det som står på bladet: texten, tabellen och diagrammet. Skriv svaret på varje fråga och kryssa i var det står.”',
      first: 'Visa skillnaden på bladet: texten berättar med meningar, tabellen har rader och kolumner och diagrammet visar antal med staplar. Gör den första frågan tillsammans och följ raden i tabellen med fingret. På det lättaste bladet finns bara en tabell. ' + FACIT,
      stuck: 'Barnet frågar sig: söker jag ett tal eller en förklaring? Ett tal står ofta i tabellen eller i diagrammet, en förklaring i texten. I tabellen följer det raden med fingret till rätt kolumn.',
    },
    '3:end-marks-own-texts': {
      say: '”Sätt ut stor bokstav och rätt tecken i texten: punkt, frågetecken eller utropstecken. Skriv sedan tre egna meningar.”',
      first: 'Skriv på tavlan: Det snöar. Snöar det? Det snöar! Läs dem högt med olika röst och visa tecknen. Skriv sedan en rad utan tecken, till exempel: i dag är det fredag vad ska vi göra hurra, och sätt ut tecken och stor bokstav tillsammans. Barnen behöver färgpennor: punkt med blått, frågetecken med rött och utropstecken med grönt. Där både punkt och utropstecken passar är båda rätt, om barnet kan säga varför. ' + FACIT,
      stuck: 'Barnet läser texten högt och lugnt och lyssnar var rösten stannar: där slutar meningen. Är det en fråga eller ett rop, väljer det frågetecken eller utropstecken. Ordet efter får stor bokstav.',
    },
    '3:commas-in-lists': {
      say: '”Skriv kommatecken mellan sakerna i uppräkningarna. Före och står inget kommatecken. Skriv sedan en egen mening om vad du packar i ryggsäcken.”',
      first: 'Skriv på tavlan: I dag kommer Ella Omar Leo och Saga. Läs meningen högt, fråga var man gör små pauser och sätt kommatecken där: Ella, Omar, Leo och Saga. Visa att det inte står något kommatecken före och. ' + FACIT,
      stuck: 'Barnet ringar in varje sak i uppräkningen och sätter ett kommatecken mellan två saker som står bredvid varandra, utom där det står och.',
    },
    '3:capital-or-small-letter': {
      say: '”Namn, platser och gator skrivs med stor bokstav. Dagar, månader och högtider skrivs med liten bokstav. Skriv orden rätt i rätt ruta och skriv sedan meningarna eller texten rätt.”',
      first: 'Skriv två rubriker på tavlan: Stor bokstav (namn, platser, gator) och Liten bokstav (dagar, månader, högtider). Sortera tillsammans: Omar, måndag, Malmö, juli. Visa att en mening alltid börjar med stor bokstav, också när första ordet är en dag. ' + FACIT,
      stuck: 'Barnet frågar sig: är det namnet på en person, en plats eller en gata? Då stor bokstav. Är det en dag, en månad eller en högtid? Då liten.',
    },
    '3:words-that-sound-alike': {
      say: '”Orden låter lika men stavas olika. Läs meningen och välj det ord som passar. På vissa blad stryker du över det felaktiga ordet och skriver rätt ord. Skriv till sist en egen mening med gjord eller hjul.”',
      first: 'Skriv ordparen från bladet på tavlan, till exempel jul och hjul. Säg dem högt: de låter lika. Prata om vad varje ord betyder och gör en mening till varje ord tillsammans. ' + FACIT,
      stuck: 'Barnet läser meningen med båda orden och frågar sig vilket som betyder det meningen handlar om: något som snurrar eller en högtid? Betydelsen avgör stavningen.',
    },
    '3:dictionary-glossary': {
      say: '”Numrera orden i bokstavsordning. Titta på kolumnorden och avgör om ordet skulle stå på sidan. Slå sedan upp stavningen i ordlistan på bladet.”',
      first: 'Skriv fyra namn på tavlan, till exempel Saga, Ella, Omar och Leo, och ordna dem efter första bokstaven. Skriv sedan stad, sten och stor och visa att man tittar på nästa bokstav när de första är lika. Visa kolumnorden högst upp i ordlistan: alla ord på sidan står mellan dem i bokstavsordning. ' + FACIT,
      stuck: 'Barnet skriver alfabetet på en rad överst på bladet och pekar. Är första bokstaven samma, jämför det andra bokstaven och sedan tredje.',
    },
    '3:write-a-letter-or-invitation': {
      say: '”Skriv brevet eller inbjudan på bladet. Börja med en hälsning, skriv det viktiga och avsluta med en hälsning och ditt namn.”',
      first: 'Skriv delarna på tavlan: datum, Hej eller Kära …, själva brevet, avslutning (Hälsningar, Många kramar) och namn. Visa att en inbjudan måste svara på vad, när och var. Barnen hittar på det de skriver, och ingen behöver skicka brevet. Den som inte har någon mormor, eller den som bladet nämner, skriver till någon annan vuxen. Det finns inget facit.',
      stuck: 'Barnet följer meningsstarterna på bladet och skriver en sak i taget. Fråga: ”Vad vill du att den som får brevet ska veta?”',
    },
    '3:book-review': {
      say: '”Tipsa om en bok du har läst. Skriv titeln och vad boken handlar om, men avslöja inte slutet. Skriv vad du tyckte och varför, rita framsidan och färglägg stjärnorna.”',
      first: 'Fråga några barn om en bok de tyckte om. Visa delarna på bladet: titel, författare, vad boken handlar om och vad du tyckte och varför. Säg en kort recension själv som exempel. Barnet får välja vilken bok som helst, också en bilderbok eller en bok som någon har läst högt. Det finns inget facit.',
      stuck: 'Barnet som inte kommer på en bok väljer en bok det minns, en saga det kan eller en bok ur klassrummets bokhylla. Vet det inte vem som har skrivit boken, får raden vara tom.',
    },
    '3:write-for-a-reader': {
      say: '”Läs meddelandena. Kryssa i om varje meddelande är vänligt och tydligt, kan missförstås eller är sårande. Skriv sedan om två av meddelandena som inte var vänliga och tydliga, så att de blir det. På det svåraste bladet skriver du om ett.”',
      first: 'Skriv Jaha. på tavlan och fråga: ”Hur låter det? Glad, sur eller uttråkad?” Visa att den som läser inte ser ditt ansikte eller hör din röst, så ett kort meddelande kan missförstås. Skriv om det tillsammans, till exempel: Vad roligt, berätta mer! ' + FACIT,
      stuck: 'Barnet läser meddelandet högt med olika röster. Kan det låta elakt med fel röst, kan det missförstås. Gör det någon ledsen hur man än läser det, är det sårande.',
    },
  },
};

// ——— the script of a point in ONE svenska åk 3 lesson (byPack, 2026-12-13, the native + pedagogical review) ———
// A point whose script the åk 1-2 lessons share keeps that script; what the review found for åk 3 goes to the lesson
// only, so the older lessons stay as they are. resolve() reads a point's script as assemble.js builds it for a week
// lesson (the point, its type, the type's week script, the page's own script) from the Swedish text files.
const path = require('path');
const FILES = [module.exports].concat(['sv-f-weeks.js', 'sv-1-weeks.js', 'sv-2-weeks.js', 'sv-last-weeks.js'].map((f) => require(path.join(__dirname, f))));
function resolve(point, type, core) {
  const out = {};
  const layers = [(s) => s, (s) => (s.byType || {})[type], (s) => (s.byType || {})[type + '@w'], (s) => (s.byPage || {})[core]];
  for (const layer of layers) for (const m of FILES) { const s = m.points[point]; const o = s && layer(s); if (o) for (const k of ['say', 'first', 'stuck']) if (o[k]) out[k] = o[k]; }
  if (!out.say || !out.first || !out.stuck) throw new Error('sv-3-weeks: no whole script for ' + point + ' ' + type);
  return out;
}
const swap = (text, from, to) => { if (!text.includes(from)) throw new Error('sv-3-weeks: "' + from + '" is not in the script'); return text.replace(from, to); };
const LEVELS = {
  one: 'Det här bladet finns bara i en nivå. Den som blir klar tidigt ritar till uppgiften eller läser tyst i sin bänkbok.',
  'no-easy': 'Det här bladet finns bara i två nivåer, inte i en lättare. Hjälp den som behöver det att komma igång med de första uppgifterna.',
  'no-hard': 'Det här bladet finns bara i två nivåer, inte i en svårare. Den som blir klar tidigt ritar till uppgiften eller läser tyst i sin bänkbok.',
};
// what the review changed in a lesson's block: [lesson, point, type, core page, change(script) → parts]
const NO_CUT = (s) => ({ first: s.first + ' Klipp inte isär sidorna i dag. Barnen läser faktaboken direkt på de två bladen.' });
const SOFT_G = (s) => ({ first: swap(s.first, 'Visa: före en hård vokal låter k som k, före en mjuk vokal låter k som tj.', 'Visa: före en hård vokal låter k som k och g som g. Före en mjuk vokal låter k som tj och g som j.') });
const CHANGES = [
  ['sv3-vecka-16', '2:text-features', 'G2-738', 'lasforstaelse-g2738', NO_CUT],
  ['sv3-vecka-29', '2:text-features', 'G2-738', 'lasforstaelse-g2738-2', NO_CUT],
  ['sv3-vecka-4', '2:hard-and-soft-vowels', 'G2-719', 'stavningsregler-g2719', SOFT_G],
  ['sv3-vecka-13', '2:hard-and-soft-vowels', 'G2-719', 'stavningsregler-g2719-2', SOFT_G],
  ['sv3-vecka-19', '2:hard-and-soft-vowels', 'G2-719', 'stavningsregler-g2719-3', SOFT_G],
  ['sv3-vecka-25', '2:hard-and-soft-vowels', 'G2-719', 'stavningsregler-g2719-4', SOFT_G],
  ['sv3-vecka-28', '2:hard-and-soft-vowels', 'G2-719', 'stavningsregler-g2719-5', SOFT_G],
  ['sv3-vecka-5', '2:plural-nouns', 'G2-349', 'fyll-i-ratt-ord-g2349-3', (s) => ({ first: swap(s.first, '-n eller ingen alls.', '-n eller ingen alls. Några ord byter vokal, till exempel en gås – två gäss.') })],
  ['sv3-vecka-15', '2:compare-two-animals', 'G2-342', 'faktablad-om-djur-skogsdjur-g2342', (s) => ({ say: swap(s.say, 'för varje fakta', 'för varje rad') })],
  ['sv3-late', '1:find-the-differences', 'G1-415', 'finn-fem-fel-g1415-12', () => ({ stuck: 'Barnet pekar på en sak i bild 1 och letar efter samma sak på motsatt sida i bild 2. Räkna tillsammans hur många rutor som fortfarande är tomma.' })],
  ['sv3-vecka-24', '3:story-evidence', 'G3-738', 'lasforstaelse-g3738-3', (s) => ({ first: s.first + ' Facit säger om frågan vad Lisa förstod på eftermiddagen bara ”Varför de inte åkte ut och fiskade”. Rätt svar är att morfar hade rätt: det blåste för mycket för att åka ut (ledtråd: På eftermiddagen blåste det så mycket att flaggan smällde mot stången. Nu förstår jag, sa Lisa.).' })],
];
// the blocks that hand out fewer than three levels (the published pages of the type ran short): [lesson, point, type, core page, which]
const FEWER = [
  ['sv3-vecka-2', '2:compound-words', 'G2-330', 'sammansatta-ord-g2330-2', 'no-easy'],
  ['sv3-vecka-4', '3:central-message', 'G3-740', 'lasforstaelse-g3740-2', 'no-hard'],
  ['sv3-vecka-9', '2:spelling-rules', 'G2-704', 'stavningsregler-g2704-2', 'no-hard'],
  ['sv3-vecka-9', '3:dialogue-and-description', 'G3-747', 'stor-bokstav-och-skiljetecken-g3747-2', 'no-hard'],
  ['sv3-vecka-10', '2:m-or-mm', 'G2-708', 'stavningsregler-g2708-2', 'no-easy'],
  ['sv3-vecka-10', '2:compound-words', 'G2-330', 'sammansatta-ord-g2330-4', 'no-easy'],
  ['sv3-vecka-13', '2:sj-sound', 'G2-720', 'bokstavskombinationer-g2720-2', 'one'],
  ['sv3-vecka-13', '2:mystery-animal', 'G2-343', 'faktablad-om-djur-skogsdjur-g2343', 'one'],
  ['sv3-vecka-14', '3:know-an-author', 'G3-757', 'lasforstaelse-g3757-2', 'no-hard'],
  ['sv3-vecka-15', '2:compare-two-animals', 'G2-342', 'faktablad-om-djur-skogsdjur-g2342', 'one'],
  ['sv3-vecka-16', '2:spelling-rules', 'G2-704', 'stavningsregler-g2704-3', 'no-hard'],
  ['sv3-vecka-17', '2:m-or-mm', 'G2-708', 'stavningsregler-g2708-3', 'no-easy'],
  ['sv3-vecka-18', '2:vowel-length-word-pairs', 'G2-706', 'stavningsregler-g2706-3', 'no-easy'],
  ['sv3-vecka-18', '2:compound-words', 'G2-330', 'sammansatta-ord-g2330-5', 'no-easy'],
  ['sv3-vecka-19', '3:och-or-att', 'G3-759', 'fyll-i-ratt-ord-g3759-2', 'no-hard'],
  ['sv3-vecka-20', '2:spoken-and-written-language', 'G2-729', 'meningsbyggnad-g2729-3', 'no-hard'],
  ['sv3-vecka-20', '2:synonyms', 'G2-358', 'synonymer-g2358-5', 'no-easy'],
  ['sv3-vecka-21', '2:articles-definite-indefinite', 'G2-717', 'ordklasser-g2717-3', 'no-easy'],
  ['sv3-vecka-23', '2:spoken-and-written-language', 'G2-729', 'meningsbyggnad-g2729-4', 'no-hard'],
  ['sv3-vecka-23', '2:m-or-mm', 'G2-708', 'stavningsregler-g2708-5', 'no-easy'],
  ['sv3-vecka-24', '3:story-evidence', 'G3-738', 'lasforstaelse-g3738-3', 'no-easy'],
  ['sv3-vecka-24', '2:vowel-length-word-pairs', 'G2-706', 'stavningsregler-g2706-4', 'no-easy'],
  ['sv3-vecka-25', '2:hard-and-soft-vowels', 'G2-719', 'stavningsregler-g2719-4', 'no-easy'],
  ['sv3-vecka-26', '2:vowel-length-word-pairs', 'G2-706', 'stavningsregler-g2706-5', 'no-easy'],
  ['sv3-vecka-27', '2:articles-definite-indefinite', 'G2-717', 'ordklasser-g2717-4', 'no-easy'],
  ['sv3-vecka-28', '2:spoken-and-written-language', 'G2-729', 'meningsbyggnad-g2729-5', 'no-hard'],
  ['sv3-vecka-28', '2:hard-and-soft-vowels', 'G2-719', 'stavningsregler-g2719-5', 'no-easy'],
  ['sv3-vecka-22', '2:spelling-rules', 'G2-704', 'stavningsregler-g2704-4', 'no-hard'],
  ['sv3-vecka-27', '3:commas-in-lists', 'G3-768', 'stor-bokstav-och-skiljetecken-g3768-2', 'no-hard'],
  ['sv3-vecka-30', '2:m-or-mm', 'G2-708', 'stavningsregler-g2708-5', 'no-easy'],
  ['sv3-vecka-30', '2:articles-definite-indefinite', 'G2-717', 'ordklasser-g2717-5', 'no-easy'],
  ['sv3-vecka-31', '3:story-evidence', 'G3-738', 'lasforstaelse-g3738-4', 'no-easy'],
  ['sv3-vecka-32', '2:compound-words', 'G2-332', 'sammansatta-ord-g2332', 'no-easy'],
];
const BY_PACK = {};
const put = (pack, point, parts) => { BY_PACK[point] = BY_PACK[point] || {}; BY_PACK[point][pack] = Object.assign(BY_PACK[point][pack] || {}, parts); };
for (const [pack, point, type, core, change] of CHANGES) put(pack, point, change(resolve(point, type, core)));
for (const [pack, point, type, core, which] of FEWER) { const was = (BY_PACK[point] || {})[pack] || {}; put(pack, point, { first: (was.first || resolve(point, type, core).first) + ' ' + LEVELS[which] }); }
for (const [point, byPack] of Object.entries(BY_PACK)) { module.exports.points[point] = module.exports.points[point] || {}; module.exports.points[point].byPack = byPack; }
