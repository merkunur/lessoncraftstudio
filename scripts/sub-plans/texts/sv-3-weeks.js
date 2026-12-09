'use strict';
/**
 * Vikarielektioner (guest teacher scripts), language sv, teaching points of åk 3: matematik (Stage F, the Swedish week
 * lessons and the lessons of the times of year). Svenska åk 3 has no plan yet; its points come with it. Every point
 * gets its whole script, true of EVERY page of its types (no answers and no pictures of one page). Written from the
 * printed text of the pages (out/sub-plans/thumbs/text), du-form to the vikarie, ”…” for what to say to the class.
 * Merged into frontend/content/sub-plans/scripts/sv.json by scripts/sub-plans/apply-texts.js.
 */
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
  },
};
