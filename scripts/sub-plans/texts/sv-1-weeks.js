'use strict';
/**
 * Vikarielektioner (guest teacher scripts), language sv, teaching points of åk 1 (Stage F, the Swedish week lessons
 * and the lessons of the times of year). Every point gets its whole script, true of EVERY page of its types (a week
 * lesson hands out another page of the type than the next week does: no answers and no pictures of one page). Written
 * from the printed text of the pages (out/sub-plans/thumbs/text), du-form to the vikarie, ”…” for what to say to the
 * class. Where a page has a page "Till läraren", the script sends the vikarie there for the picture names or the
 * answers. Merged into frontend/content/sub-plans/scripts/sv.json by scripts/sub-plans/apply-texts.js.
 */
const maze = (say, first, stuck) => ({
  say,
  first: first || 'Läs uppgiften överst på bladet högt. Visa var man börjar och var målet är. Säg: ”Titta först hela vägen med fingret. Kör ni fast, går ni tillbaka till det senaste vägskälet.” Börja den första biten av vägen tillsammans.',
  stuck: stuck || 'Barnet följer vägen med fingret, utan penna, och provar baklänges från målet om det kör fast. Det är bra att sudda och försöka igen.',
});
const spot = (say, first) => ({
  say,
  first: first || 'Visa hur man letar: ”Jag tittar på en liten bit av den ena bilden och sedan på samma bit av den andra. Sedan nästa bit.” Börja i ett hörn och gå runt bilden tillsammans tills ni har hittat det första felet.',
  stuck: 'Barnet lägger ett papper över halva bilden och letar i en halva i taget. Räkna tillsammans hur många fel barnet har hittat och hur många som fattas.',
});
const mental = (say, first, stuck) => ({
  say,
  first,
  stuck: stuck || 'Barnet tar en uppgift i taget och säger den högt. Det kan räkna på fingrarna eller på en tallinje som du skriver på tavlan. Hoppar det över en uppgift, kommer det tillbaka till den sist.',
});

module.exports = {
  loc: 'sv',
  points: {
    '1:add-three-addends': {
      say: '”Här ska ni addera tre tal. Leta först efter två tal som blir 10 tillsammans och lägg ihop dem först. Lägg sedan till det tredje talet.”',
      first: 'Skriv 7 + 5 + 3 på tavlan. Fråga: ”Vilka två tal blir 10?” Ringa in 7 och 3 och skriv 10 + 5 = 15. Visa att man får lägga ihop talen i vilken ordning man vill. Finns det inga tiokompisar, börjar man med det största talet.',
      stuck: 'Barnet säger tiokompisarna högt: 1 och 9, 2 och 8 … och letar efter ett sådant par i uppgiften. Sedan räknar det vidare från 10. Skriv gärna tiokompisarna på tavlan.',
      byType: {
        'G1-112': {
          say: '”I varje uppgift finns tre grupper med bilder. Räkna varje grupp och skriv talet. Skriv sedan hur många det blir tillsammans.”',
          first: 'Rita tre grupper med prickar på tavlan, till exempel 4, 2 och 3. Räkna varje grupp tillsammans och skriv 4 + 2 + 3. Räkna sedan vidare: ”Fyra … fem, sex … sju, åtta, nio.”',
          stuck: 'Barnet räknar en grupp i taget och skriver talet direkt. Sedan börjar det på det första talet och räknar vidare, med fingret på varje bild.',
        },
        'G1-570': {
          say: '”Läs varje räknehändelse. Rita den i rutan och skriv de tre talen. Leta efter två tal som blir 10 och räkna dem först.”',
          first: 'Läs den första räknehändelsen högt tillsammans. Fråga: ”Vilka tre tal finns i berättelsen? Vilka två blir 10?” Rita den enkelt på tavlan med streck eller prickar och skriv uträkningen.',
          stuck: 'Läs räknehändelsen tillsammans med barnet och ringa in talen. Barnet ritar streck för varje sak och räknar dem, eller letar efter tiokompisarna först.',
        },
      },
    },
    '1:add-within-10-models': {
      say: '”Räkna prickarna på båda sidorna av dominobrickan och skriv hur många det blir tillsammans.”',
      first: 'Rita en dominobricka på tavlan med 4 prickar och 3 prickar. Skriv 4 + 3 = 7. Visa att man kan börja på det större talet och räkna vidare: ”Fyra … fem, sex, sju.”',
      stuck: 'Barnet säger hur många prickar det är på den första sidan och räknar vidare på den andra sidan, med fingret på varje prick.',
    },
    '1:bar-graphs': {
      say: '”Titta på stapeldiagrammet. Se hur högt varje stapel når och skriv talet.”',
      first: 'Rita ett litet stapeldiagram på tavlan med talen 0 till 9 längs sidan. Visa hur man följer stapelns topp rakt åt sidan till talet. Gör den första stapeln på bladet tillsammans.',
      stuck: 'Barnet lägger en pappersremsa vågrätt från stapelns topp till talen vid sidan och läser av talet där.',
    },
    '1:blends-start': {
      say: '”Säg vad bilden heter och lyssna på de två första ljuden. Skriv de två bokstäverna som ordet börjar med. Säg sedan hela ordet.”',
      first: 'Sidan Till läraren är bara för dig: där står vad bilderna heter. Gå igenom bilderna tillsammans med de orden, så att alla säger samma ord. Säg orden i rubriken långsamt och dra ut de två första ljuden tillsammans.',
      stuck: 'Säg ordet långsamt och dra ut de två första ljuden. Barnet säger efter och skriver ett ljud i taget.',
    },
    '1:cloze': {
      say: '”I varje mening fattas ett ord. Bilden visar vilket. Hitta ordet i ordlistan och skriv det i rutan.”',
      first: 'Läs orden i ordlistan högt tillsammans. Läs den första meningen och säg ”hmm” vid luckan. Fråga: ”Vad visar bilden? Vilket ord passar?” Skriv ordet på tavlan. Barnen kan stryka de ord de har använt.',
      stuck: 'Barnet säger vad bilden visar och letar upp ordet i ordlistan. Sedan läser det hela meningen med ordet och hör om den låter rätt.',
    },
    '1:compare-order-two-digit': {
      say: '”Jämför talen. Är det första talet större, mindre eller lika stort som det andra? Ringa in rätt tecken.”',
      first: 'Skriv 43 och 57 på tavlan. Jämför tiotalen först: 4 tiotal och 5 tiotal, alltså är 57 större. Visa tecknen: den öppna sidan vänder sig mot det större talet. Gör också ett par med samma tiotal, som 33 och 38: då jämför man entalen.',
      stuck: 'Barnet tittar på tiotalssiffran först. Är den lika, tittar det på entalssiffran. Ritar barnet tecknet som en mun, ska munnen äta det större talet.',
    },
    '1:count-on-back-hops': {
      say: '”Börja vid den orangea pricken på 20. Räkna baklänges: 20, 19, 18 … och dra streck från prick till prick ända ner till 1.”',
      first: 'Räkna baklänges från 20 tillsammans, som en nedräkning. Visa talraden längst ner på bladet: den visar ordningen. Leta upp 20 och 19 på bladet och dra det första strecket tillsammans.',
      stuck: 'Barnet sätter fingret på talraden längst ner, säger nästa tal högt och letar upp den pricken innan det drar strecket.',
      byType: {
        'G1-116': {
          say: '”Börja vid pricken på tallinjen. Följ hoppen framåt och skriv talet där ni landar.”',
          first: 'Rita en tallinje på tavlan och sätt en prick på ett tal. Rita några hopp framåt och räkna stegen tillsammans. Skriv talet där ni landar. Titta på hur stort varje hopp är på bladet.',
          stuck: 'Barnet sätter fingret på pricken och flyttar det hopp för hopp, och räknar högt för varje streck på tallinjen.',
        },
      },
    },
    '1:days-months-seasons': {
      say: '”I mitten står en månad. Skriv månaden som kommer före och månaden som kommer efter.”',
      first: 'Säg årets tolv månader tillsammans och skriv dem under varandra på tavlan. Lös den första uppgiften tillsammans: fingret på månaden, ett steg upp är före, ett steg ner är efter. Visa att före januari kommer december. Listan får stå kvar så att barnen kan skriva av.',
      stuck: 'Barnet säger månaderna från januari tills det kommer till månaden i mitten. Då vet det vilken som kom före och vilken som kommer efter. Stavningen skriver det av från tavlan.',
      byType: {
        'G1-320': {
          say: '”Januari har redan siffran 1. Skriv 2 vid februari, 3 vid mars och så vidare, ända till 12.”',
          first: 'Säg årets tolv månader tillsammans och skriv dem i ordning på tavlan. Leta upp februari på bladet tillsammans och skriv 2.',
          stuck: 'Barnet säger månaderna i ordning, letar upp en i taget på bladet och stryker den på tavlan när den har fått sin siffra.',
        },
      },
    },
    '1:doubles-halves': {
      say: '”Räkna ut dubbelt och hälften. Dubbelt är samma tal två gånger. Hälften är när man delar i två lika stora delar.”',
      first: 'Skriv 6 + 6 = 12 på tavlan: dubbelt så mycket som 6 är 12. Skriv sedan: hälften av 12 är 6. Visa att dubbelt och hälften hör ihop. Gör den första uppgiften på bladet tillsammans.',
      stuck: 'För dubbelt: barnet säger talet två gånger och lägger ihop. För hälften: barnet ritar lika många prickar som talet och delar dem i två lika stora grupper.',
      byType: {
        'G1-288': {
          say: '”Varje kort delar en grupp bilder i två lika stora delar. Skriv hur många det blir i varje del.”',
          first: 'Rita 8 prickar på tavlan och dra ett streck så att det blir två lika stora grupper. Räkna en grupp: 4. Skriv: hälften av 8 är 4, och 4 + 4 = 8.',
          stuck: 'Barnet räknar alla bilderna och delar dem sedan en och en i två högar, en till varje sida, tills alla är fördelade.',
        },
      },
    },
    '1:find-the-differences': {
      ...spot('”Bilderna är nästan likadana. Ringa in varje sak som är annorlunda i den nedre bilden; något kan också ha försvunnit. Skriv sedan hur många fel ni hittade.”'),
      byType: {
        'G1-415': spot('”Bild 2 är spegelvänd, som i en spegel. Det som bara är vänt räknas inte. Ringa in de fyra saker eller tomma ställen som ändå är annorlunda, och kryssa i en ruta för varje. Vik längs linjen för att kontrollera.”', 'Förklara spegelvänd: lyft höger hand, i en spegel ser den ut som vänster. Visa linjen på bladet och att man kan vika pappret där för att jämföra. Leta efter det första felet tillsammans.'),
        'G1-412': spot('”Det finns sju fel: fyra i det vänstra bildparet och tre i det högra. Ringa in felen och kryssa i en ruta under paret för varje fel.”'),
        'G1-414': spot('”Ringa in de tre felen i den nedre bilden. Kryssa sedan i orden för de saker som har ändrats.”', 'Läs orden på bladet högt tillsammans. Visa hur man letar: en liten bit av den övre bilden, sedan samma bit av den nedre. Hitta det första felet tillsammans och leta upp dess ord.'),
      },
    },
    '1:fluency-within-20': {
      ...mental('”Räkna ut uppgifterna i huvudet och skriv svaret i rutan. Ta det i lugn takt.”', 'Skriv 8 + 2, 13 + 4 och 15 − 3 på tavlan. Visa hur man kan tänka: tiokompisar, räkna vidare från det större talet, räkna bakåt. Låt några barn berätta hur de tänkte.'),
      byType: {
        'G1-214': mental('”Räkna ut uppgifterna i huvudet och skriv svaret i rutan. Alla svar är 10 eller mindre.”', 'Skriv 7 + 3 och 9 − 4 på tavlan. Visa hur man kan tänka: räkna vidare från det större talet, eller räkna bakåt. Säg tiokompisarna tillsammans: 1 och 9, 2 och 8 och så vidare.'),
        'G1-217': mental('”Räkna ut subtraktionerna i huvudet och skriv svaret i rutan.”', 'Skriv 13 − 4 på tavlan. Visa två sätt: räkna bakåt fyra steg från 13, eller tänk addition: ”4 plus vad blir 13?” Låt några barn berätta hur de tänkte på en uppgift till.', 'Barnet räknar bakåt på en tallinje som du skriver på tavlan, eller räknar uppåt från det mindre talet till det större och räknar stegen.'),
      },
    },
    '1:hundreds-chart': {
      say: '”Varje pusselbit är en bit av hundrarutan. Ett tal står redan där. Skriv talen som fattas: ett mer åt höger, ett mindre åt vänster, tio mer nedanför och tio mindre ovanför.”',
      first: 'Rita en liten bit av hundrarutan på tavlan med 34 i mitten. Fyll i tillsammans: 35 till höger, 33 till vänster, 44 under och 24 över. Skriv pilarna med +1, −1, +10 och −10 bredvid.',
      stuck: 'Barnet tittar på pilarna på tavlan: åt höger lägger man till 1, nedåt lägger man till 10. Det skriver ett tal i taget från talet som står där.',
      byType: {
        'G1-129': {
          say: '”Några tal i hundrarutan gömmer sig. Skriv varje tal som saknas i sin ruta.”',
          first: 'Visa hundrarutan på bladet: varje rad är tio tal, och nedåt blir talen tio mer. Leta upp den första tomma rutan tillsammans och räkna ut talet från grannen till vänster.',
          stuck: 'Barnet tittar på talet före den tomma rutan och lägger till ett, eller på talet ovanför och lägger till tio.',
        },
      },
    },
    '1:letter-sound-intro': {
      say: '”Spåra och skriv bokstäverna, stora och små. Ringa in bilderna som börjar på bokstaven. Skriv sedan orden i rutorna, ett ljud i varje ruta.”',
      first: 'Sidan Till läraren är bara för dig: där står vad bilderna heter. Gå igenom bilderna tillsammans med de orden innan barnen ringar in, så att alla säger samma ord. Skriv bokstäverna stort på tavlan och säg deras ljud tillsammans.',
      stuck: 'Säg ordet långsamt med barnet och dra ut det första ljudet. Fråga: ”Låter det som bokstaven?” När barnet skriver orden i rutorna, säger det ett ljud i taget och skriver en bokstav per ruta.',
      byType: {
        'G1-727': {
          say: '”Spåra och skriv bokstaven, stor och liten. Läs orden. Hur låter bokstaven som är understruken, som s eller som ks? Ringa in.”',
          first: 'Läs rutan på bladet med bokstävernas ljud högt tillsammans: c låter s före e, i och y, x låter ks, z låter s. Skriv bokstäverna på tavlan och säg ljuden tillsammans.',
          stuck: 'Läs ordet tillsammans med barnet och lyssna på den understrukna bokstaven. Barnet tittar på rutan med ljuden och väljer s eller ks.',
        },
      },
    },
    '1:long-or-short-vowel': {
      say: '”Säg vad bilden heter. Lyssna på vokalen: är den lång eller kort? Färglägg den långa pilen om vokalen är lång och den korta pilen om den är kort.”',
      first: 'Sidan Till läraren säger vad bilderna heter. Visa skillnaden på tavlan med ett ordpar: vit och vitt. Dra ut den långa vokalen, viiit, och klipp av den korta, vitt. Gör sedan den första bilden tillsammans.',
      stuck: 'Säg ordet tillsammans med barnet två gånger: en gång med utdragen vokal och en gång kort. Fråga: ”Vilket låter som ordet?”',
    },
    '1:make-10': {
      ...maze('”Hitta vägen från start till mål. Ni får bara gå på stenar där summan blir 10. Räkna ut varje sten innan ni går på den.”', 'Säg tiokompisarna tillsammans: 1 och 9, 2 och 8, ända till 10 och 0, och skriv dem på tavlan. Visa var labyrinten börjar. Räkna ut de första stenarna tillsammans: blir det 10?', 'Barnet räknar ut stenen och jämför med tiokompisarna på tavlan. Blir det inte 10, får barnet inte gå där och prövar en annan sten.'),
      byType: {
        'K-457': {
          say: '”Cirkeln visar hur många det är tillsammans. Några kan ni se, resten gömmer sig under bägaren. Skriv hur många som gömmer sig.”',
          first: 'Lägg 10 pennor på din bänk och göm några under en bok. Säg: ”Jag har 10. Ni ser 6. Hur många gömmer sig?” Låt barnen räkna vidare från 6 till 10 på fingrarna. Gör den första uppgiften på bladet tillsammans.',
          stuck: 'Barnet räknar dem som syns och räknar sedan vidare på fingrarna upp till talet i cirkeln. Antalet fingrar är de som gömmer sig.',
        },
      },
    },
    '1:mazes': {
      ...maze('”Läs uppgiften överst på bladet. Titta först på hela labyrinten med fingret, och rita sedan vägen.”'),
      byType: {
        'G1-424': maze('”Rita vägen till målet och plocka upp varje sak på vägen, utan att gå samma väg två gånger. Kryssa i en cirkel för varje sak ni plockar.”', 'Läs uppgiften högt. Räkna först tillsammans hur många saker som ska plockas: lika många som cirklarna. Visa att man inte får gå samma väg två gånger, och planera vägen med fingret innan ni ritar.'),
        'G1-421': maze('”Hjälp figuren ner och upp genom gångarna fram till målet. Rita en linje längs vägen.”'),
        'G1-422': maze('”Många vägar leder till målet. Rita den kortaste vägen och skriv hur många gatubitar den är.”', 'Läs uppgiften högt. Visa att en gatubit är biten mellan två korsningar. Pröva två vägar med fingret tillsammans och räkna bitarna: vilken är kortast?', 'Barnet prövar två vägar med fingret och sätter ett litet streck på varje gatubit. Den väg som har minst streck är kortast.'),
        'G1-423': maze('”Följ varje snöre från ett djur till dess drake eller ballong. Skriv djurets nummer i rutan ovanför.”', 'Visa på bladet var snörena börjar. Följ det första snöret med fingret tillsammans, hela vägen, och skriv numret i rutan.', 'Barnet följer snöret med fingret och släpper det inte där snörena korsar varandra. Det kan sätta små prickar längs snöret medan det följer det.'),
        'G1-425': maze('”Hjälp figuren fram till målet. Läs uppgiften: den säger vilka vägar ni inte får ta. Ta ingen väg där det finns något farligt.”'),
      },
      // children and toys hold the strings here, no animals (sub-directions 2026-12-22)
      byPage: { 'labyrintpyssel-g1423-7': { say: '”Följ varje snöre från ett barn eller en leksak till dess drake eller ballong. Skriv numret i rutan ovanför.”' } },
    },
    '1:measure-length-units': {
      say: '”Varje sak ligger på en rad rutor. Räkna hur många rutor lång den är och skriv talet.”',
      first: 'Rita en rad rutor på tavlan och ett streck ovanpå som börjar i första rutan. Räkna rutorna tillsammans från början till slut av strecket. Visa att man inte räknar rutor som strecket inte når.',
      stuck: 'Barnet sätter en liten prick i varje ruta under saken och räknar sedan prickarna.',
    },
    '1:mental-math-to-100': {
      ...mental('”Räkna ut uppgifterna i huvudet. Tänk på tiotalen och entalen var för sig. Skriv svaret i rutan.”', 'Skriv 36 + 6 på tavlan: 36 + 4 = 40, och 2 till blir 42. Skriv 46 − 30: man tar bort 3 tiotal, 4 − 3 = 1 tiotal, alltså 16. Låt några barn berätta hur de tänker på en uppgift till.'),
      byType: {
        'G1-557': mental('”Hoppa först till nästa hela tiotal på tallinjen, och sedan resten. Fyll i rutorna.”', 'Skriv 26 + 5 på tavlan och rita en tallinje. Hoppa först från 26 till 30: det är 4. Sedan återstår 1, och man landar på 31. Skriv 26 + 4 + 1 = 31.', 'Barnet frågar sig: ”Hur mycket fattas till nästa tiotal?” och tar det hoppet först. Sedan räknar det ut hur mycket som är kvar av talet.'),
        'G1-558': mental('”Räkna med hela tiotal i huvudet. Bara tiotalssiffran ändras. Skriv svaret i rutan.”', 'Skriv 57 − 20 på tavlan. Fråga: ”Vilken siffra ändras?” Bara tiotalen: 5 − 2 = 3, alltså 37. Entalssiffran 7 står kvar.'),
        'G1-559': mental('”Räkna med ental i huvudet. Bara entalssiffran ändras. Skriv svaret i rutan.”', 'Skriv 58 − 6 på tavlan. Fråga: ”Vilken siffra ändras?” Bara entalen: 8 − 6 = 2, alltså 52. Tiotalssiffran 5 står kvar.'),
      },
    },
    '1:near-doubles': {
      say: '”Använd en dubbel ni kan. Skriv dubbeln och lägg sedan till ett för att få summan.”',
      first: 'Skriv 6 + 7 på tavlan. Fråga: ”Vilken dubbel ligger nära?” 6 + 6 = 12, och 7 är ett mer än 6, alltså 12 + 1 = 13. Gör den första uppgiften på bladet tillsammans.',
      stuck: 'Barnet tar det mindre talet och dubblar det. Sedan lägger det till ett.',
    },
    '1:number-line-placement': {
      say: '”Varje pil pekar på ett streck på tallinjen. Skriv talet som pilen pekar på.”',
      first: 'Rita en tallinje på tavlan med 0, 5 och 10 utskrivna och tomma streck emellan. Sätt en pil på ett streck och räkna strecken tillsammans från närmaste tal som står där.',
      stuck: 'Barnet sätter fingret på talet närmast före pilen och räknar strecken fram till pilen, ett tal för varje streck.',
    },
    '1:number-walls': {
      say: '”Varje sten är summan av de två stenarna under den. Börja längst ner och bygg pyramiden ända upp till toppen.”',
      first: 'Rita en liten pyramid på tavlan med 2, 3 och 1 längst ner. Räkna tillsammans: 2 + 3 = 5 och 3 + 1 = 4 i raden ovanför, och 5 + 4 = 9 i toppen.',
      stuck: 'Barnet sätter två fingrar på två stenar som ligger bredvid varandra, lägger ihop dem och skriver svaret i stenen ovanför.',
    },
    '1:odd-even-pairs': {
      say: '”Ringa in bilderna två och två. Skriv hur många par det blev. Blir en bild över är antalet udda; går alla upp i par är det jämnt. Ringa in rätt ord.”',
      first: 'Rita 7 prickar på tavlan. Ringa in två och två tillsammans: tre par och en blir över, alltså är 7 udda. Rita sedan 6 prickar: tre par och ingen över, alltså jämnt.',
      stuck: 'Barnet ringar in två bilder i taget och kryssar över dem. Till sist tittar det: finns det en ensam bild kvar?',
    },
    '1:patterns-missing': {
      say: '”I mönstret fattas två bilder. Säg mönstret högt och dra ett streck från rätt bild till varje tom ruta.”',
      first: 'Gör ett mönster på tavlan med två luckor: cirkel, kryss, triangel, cirkel, lucka, triangel, lucka. Säg det högt tillsammans och stanna vid luckorna: ”Vad ska stå här?”',
      stuck: 'Barnet säger mönstret högt och säger ”hmm” vid luckan. Fråga: ”Vilken del upprepas?” Det som fattas är det som brukar komma där.',
    },
    '1:phoneme-boxes': {
      say: '”Läs ljuden i rutorna, ett i taget. Ljuda ihop dem till ett ord och ringa in bilden som passar.”',
      first: 'Skriv ett namn i rutor på tavlan, en bokstav i varje: E – v – a. Säg ljuden ett i taget, sedan snabbare och snabbare tills det blir ett ord. Gör det första ordet på bladet tillsammans.',
      stuck: 'Barnet säger ljuden långsamt och sedan snabbare, tills det hör ordet. Hjälp till genom att säga de två första ljuden ihop.',
    },
    '1:picture-graphs-sort-count': {
      say: '”Räkna bilderna i varje rad i bilddiagrammet och skriv talen.”',
      first: 'Visa bilddiagrammet på bladet: varje rad är en sort. Räkna den första raden tillsammans och skriv talet.',
      stuck: 'Barnet sätter ett litet streck på varje bild det räknar i raden och skriver talet direkt när raden är klar.',
    },
    '1:picture-sudoku': {
      say: '”Varje rad, varje kolumn och varje ruta med fyra rutor ska ha alla fyra bilderna, men bara en gång. Rita eller skriv det som saknas.”',
      first: 'Rita ett rutnät med fyra gånger fyra rutor på tavlan och använd bokstäverna A, B, C och D. Fyll i en rad där bara en bokstav saknas och fråga: ”Vilken fattas?” Kolla sedan kolumnen också.',
      stuck: 'Barnet tar en rad i taget: vilka bilder finns redan? Den som saknas skriver det in. Kontrollera sedan kolumnen. Barnet kan skriva första bokstaven i stället för att rita.',
    },
    '1:read-and-follow': {
      say: '”Läs varje mening och måla precis det som står: rätt sak, rätt antal och rätt färg.”',
      first: 'Läs den första meningen högt tillsammans och peka på varje ord. Fråga: ”Vilken sak? Hur många? Vilken färg?” Gör den första meningen tillsammans.',
      stuck: 'Läs meningen tillsammans med barnet. Barnet ringar in talet och färgordet i meningen och gör sedan en sak i taget.',
      byType: {
        'G1-339': {
          say: '”Varje mening säger två saker som ni ska göra. Läs hela meningen innan ni börjar, och gör sedan båda sakerna i bildraden.”',
          first: 'Visa på tavlan vad orden betyder: ringa in, sätta ett kryss, stryka under, stryka över. Läs den första meningen högt tillsammans och gör båda stegen.',
          stuck: 'Läs meningen tillsammans med barnet och fråga: ”Vad är det första du ska göra? Vad är det andra?” Barnet gör ett steg i taget.',
        },
        'G1-342': {
          say: '”Läs varje mening noga. Rita sedan i rutan precis det som står.”',
          first: 'Läs den första meningen högt tillsammans. Fråga: ”Vad ska ni rita? Hur många? Var?” Rita en enkel version på tavlan; det behöver inte vara fint, bara rätt.',
          stuck: 'Läs meningen tillsammans med barnet och ringa in talet. Barnet ritar enkelt och räknar det som är ritat.',
        },
      },
    },
    '1:rhyming': {
      say: '”Säg vad den första bilden heter. Ringa in bilden som rimmar på den och skriv ordet på raden.”',
      first: 'Säg några rimpar på tavlan: hej och nej, dag och jag. Rimord låter lika i slutet. Gå igenom bilderna i den första raden tillsammans och bestäm vad de heter.',
      stuck: 'Barnet säger den första bilden och en bild till högt efter varandra och lyssnar på slutet: låter de lika?',
      byType: {
        'G1-346': {
          say: '”Läs ordet bredvid varje bild. Kom på två riktiga ord som rimmar på det och skriv ett på varje rad.”',
          first: 'Säg ett ord och låt klassen komma på rimord, till exempel dag: jag, lag, slag. Skriv dem på tavlan och visa att slutet är lika. Läs det första ordet på bladet tillsammans.',
          stuck: 'Barnet säger ordet och byter ut det första ljudet mot andra ljud: b, d, f, h, l, m … Lyssna tillsammans: blir det ett riktigt ord?',
        },
      },
    },
    '1:shape-attributes': {
      say: '”Läs varje gåta och ringa in namnet på formen.”',
      first: 'Rita en triangel, en kvadrat, en rektangel, en cirkel och en sexhörning på tavlan. Räkna sidor och hörn tillsammans. Läs den första gåtan högt och låt barnen peka på formen på tavlan.',
      stuck: 'Läs gåtan tillsammans med barnet och rita formen som gåtan beskriver. Räkna sedan sidorna och hörnen.',
      byType: {
        'G1-381': {
          say: '”Läs namnet i varje rad och ringa in alla former som verkligen är en sådan form, också de som är vridna eller smala.”',
          first: 'Rita en kvadrat på tavlan och samma kvadrat vriden på hörnet. Fråga: ”Är det fortfarande en kvadrat?” Ja, sidorna är lika långa och hörnen är raka. Rita en smal triangel: den har också tre sidor.',
          stuck: 'Barnet räknar sidorna och hörnen på varje form. Läs namnet för barnet och fråga: ”Har den lika många sidor som en sådan form ska ha?”',
        },
      },
    },
    '1:show-and-tell': {
      say: '”Tänk på en sak som betyder något för er. Rita den. Skriv ett stödord vid varje fråga: Vad är det? Var kommer den ifrån? Varför tycker jag om den? Sedan berättar ni.”',
      first: 'Visa själv något du har med dig i dag och svara på de tre frågorna högt. Skriv ett stödord för varje fråga på tavlan. Låt barnen arbeta, och låt sedan några berätta för klassen med kortet som stöd; de andra berättar för en kompis.',
      stuck: 'Ställ frågorna en i taget och låt barnet säga svaret högt först. Sedan skriver barnet ett ord för varje svar; det får stava som det låter.',
    },
    '1:spell-picture-words': {
      say: '”Säg vad bilden heter. Leta upp ordet i ordbanken och skriv det på raden.”',
      first: 'Läs orden i ordbanken högt tillsammans. Gå igenom bilderna och bestäm vad de heter. Gör den första bilden tillsammans: säg ordet, leta efter ett ord som börjar på samma ljud och skriv av det.',
      stuck: 'Barnet säger det första ljudet i ordet och letar efter ord i ordbanken som börjar på den bokstaven. Sedan läser det dem för att se vilket som passar.',
      byType: {
        'G1-260': {
          say: '”Nu finns ingen ordbank. Säg ordet, lyssna på ljuden och skriv ordet på raden.”',
          first: 'Gå igenom bilderna tillsammans och bestäm vad de heter. Skriv ett ord på tavlan medan ni ljudar det tillsammans, ett ljud i taget.',
          stuck: 'Säg ordet långsamt med barnet, ljud för ljud, och låt det skriva en bokstav för varje ljud. Stavningen behöver inte bli helt rätt; det viktiga är att barnet ljudar sig fram.',
        },
      },
    },
    '1:story-sequencing': {
      say: '”Varje berättelse har tre bilder och en ram med ett frågetecken. Titta på vad som händer och ringa in den bild nedanför som hör hemma i ramen.”',
      first: 'Berätta något i tre steg: ”Först … sedan … och sist …” och låt barnen fylla i slutet. Titta sedan på den första berättelsen på bladet tillsammans och berätta vad som händer i varje bild.',
      stuck: 'Barnet berättar vad som händer i varje bild. Fråga: ”Var står frågetecknet: före, i mitten eller sist? Vad måste hända där?”',
    },
    '1:subtract-cross-out': {
      say: '”Några bilder är överstrukna. De är borta. Räkna de bilder som är kvar och skriv svaret.”',
      first: 'Rita fem cirklar på tavlan och stryk över två. Säg: ”Fem, två går bort, hur många är kvar?” Räkna dem som inte är överstrukna och skriv 5 − 2 = 3.',
      stuck: 'Barnet sätter fingret bara på de bilder som inte är överstrukna och räknar dem högt.',
    },
    '1:syllable-vowel': {
      say: '”Bågarna under ordet visar stavelserna. Sätt en prick på vokalen i varje båge. Varje stavelse har en vokal: vokalen är kungen.”',
      first: 'Skriv vokalerna på tavlan: a, o, u, å, e, i, y, ä, ö. Titta på exemplet överst på bladet tillsammans och visa att det finns en vokal i varje båge. Gör det första ordet tillsammans.',
      stuck: 'Barnet säger stavelsen i bågen högt och letar efter en bokstav som finns i vokalraden på tavlan.',
    },
    '1:syllables-split': {
      say: '”Säg vad bilden heter och klappa ordet. En stavelse fattas. Skriv stavelsen som saknas i rutan.”',
      first: 'Gå igenom bilderna på bladet tillsammans och bestäm vad de heter. Klappa det första ordet tillsammans och titta på vilka stavelser som redan står där. Skriv den som fattas på tavlan.',
      stuck: 'Klappa ordet tillsammans med barnet och säg stavelserna en i taget. Peka på de stavelser som står där: vilken sa vi som inte står där?',
      byType: {
        'G1-327': {
          say: '”Stavelserna har hamnat i fel ordning. Säg vad bilden heter, lägg stavelserna i rätt ordning och skriv hela ordet på raden.”',
          first: 'Skriv ett namn med stavelserna i fel ordning på tavlan, till exempel ja – Ma. Läs dem och lägg dem rätt tillsammans: Ma – ja. Gör den första bilden på bladet tillsammans.',
          stuck: 'Barnet säger vad bilden heter och klappar ordet. Sedan letar det upp den stavelse som kommer först, och sedan nästa.',
        },
      },
    },
    '1:tens-and-ones': {
      say: '”Räkna tiostavarna. Skriv hur många tiotal det är och sedan vilket tal det blir.”',
      first: 'Rita tre tiostavar på tavlan. Räkna tillsammans i tiotal: tio, tjugo, trettio. Skriv 3 tiotal = 30. Gör den första uppgiften på bladet tillsammans.',
      stuck: 'Barnet pekar på en stav i taget och räknar i tiotal: tio, tjugo, trettio. Antalet stavar är tiotalssiffran.',
    },
    '1:time-read': {
      say: '”Titta på varje klocka och ringa in tiden som passar.”',
      first: 'Rita en urtavla på tavlan. Visa: den korta visaren visar timmen; när den långa visaren pekar rakt upp på 12 är det hel timme. Ställ visarna på 3 och fråga vad klockan är: tre, 3:00. Ställ dem på några fler hela timmar tillsammans.',
      stuck: 'Barnet tittar först på den långa visaren: pekar den rakt upp är det hel timme. Sedan läser det av vilket tal den korta visaren pekar på.',
    },
    '1:time-set-hands': {
      say: '”Läs tiden på lappen. Rita timvisaren och minutvisaren på klockan. Timvisaren är kort, minutvisaren är lång.”',
      first: 'Rita en urtavla på tavlan och skriv 4:00 bredvid. Rita tillsammans: den långa visaren rakt upp mot 12, den korta mot 4. Gör den första klockan på bladet tillsammans.',
      stuck: 'Barnet ritar den långa visaren först, rakt upp mot 12. Sedan letar det upp timmens tal och ritar en kort visare dit.',
    },
    '1:true-false-equations': {
      say: '”Räkna ut båda sidorna av likhetstecknet. Är det lika mycket på båda sidor? Ringa in bocken om det stämmer och krysset om det inte stämmer.”',
      first: 'Skriv 8 + 2 = 10 och 12 = 5 + 6 på tavlan. Räkna ut båda sidorna tillsammans: den första stämmer, den andra inte. Visa att svaret kan stå på vänster sida: likhetstecknet betyder att det är lika mycket på båda sidor.',
      stuck: 'Barnet räknar ut den sida som har ett räknetecken och jämför med talet på andra sidan: är de lika?',
    },
    '1:units-give-different-numbers': {
      say: '”Varje sak är mätt med två olika saker. Räkna hur många det gick åt av varje och skriv talen. Ringa sedan in den sort det gick åt flest av.”',
      first: 'Rita ett streck på tavlan och mät det med stora rutor och sedan med små rutor. Räkna tillsammans: av de små går det åt fler. Fråga: ”Varför?” Små enheter, fler av dem.',
      stuck: 'Barnet räknar en sort i taget och sätter ett litet streck på varje det har räknat. Sedan jämför det de två talen.',
    },
    '1:unscramble-sentence': {
      say: '”Orden har hamnat huller om buller. Ordet med stor bokstav kommer först, och punkten eller frågetecknet visar slutet. Skriv meningen rätt på raden.”',
      first: 'Skriv ”skolan. i Vi är” på tavlan. Fråga: ”Vilket ord kommer först? Vilket kommer sist?” Lägg orden rätt tillsammans och skriv: Vi är i skolan. Gör sedan den första meningen på bladet tillsammans.',
      stuck: 'Barnet läser orden högt, letar upp ordet med stor bokstav och prövar sedan att säga meningen högt med olika ordning tills den låter rätt.',
      byType: {
        'G1-283': {
          say: '”Nu finns ingen stor bokstav och ingen punkt som ledtråd. Hitta den enda ordning som blir en riktig mening, och skriv den på raden med stor bokstav och punkt eller frågetecken.”',
          first: 'Skriv ”är i vi skolan” på tavlan och pröva olika ordningar högt tillsammans. Vilken låter som en riktig mening? Skriv den med stor bokstav och punkt.',
          stuck: 'Barnet säger orden högt i olika ordning tills det låter som något man säger. Börjar meningen med ett frågeord eller ett verb, kan det vara en fråga.',
        },
      },
    },
    '1:word-families-syllable-reading': {
      say: '”Läs orden på läsmattan högt. Säg sedan vad varje bild heter och ringa in ordet under bilden som passar.”',
      first: 'Läs läsmattan tillsammans, ord för ord. Visa hur man ljudar ett ord: första ljudet, nästa ljud, sedan hela ordet. Gör den första bilden tillsammans.',
      stuck: 'Barnet säger vad bilden heter och lyssnar på det första ljudet. Sedan läser det orden under bilden och jämför.',
    },
    '1:word-problems': {
      say: '”Läs räknehändelsen. Ta hjälp av bilderna och skriv svaret i rutan.”',
      first: 'Läs den första räknehändelsen högt tillsammans. Fråga: ”Vad vet vi? Vad frågar de efter?” Skriv uträkningen på tavlan tillsammans.',
      stuck: 'Läs räknehändelsen tillsammans med barnet och ringa in talen. Barnet ritar streck eller prickar för sakerna och räknar.',
      byType: {
        'G1-567': {
          say: '”Läs varje räknehändelse. Skriv de två tal ni vet i blockmodellen och ett frågetecken där delen fattas. Skriv en uträkning och sedan svaret.”',
          first: 'Rita en blockmodell på tavlan: ett långt block för det hela, 12, och under det två delar, 5 och ett frågetecken. Visa att man tar det hela minus den del man vet: 12 − 5 = 7.',
          stuck: 'Läs räknehändelsen tillsammans med barnet och fråga: ”Hur många är det tillsammans? Hur många vet vi om?” Barnet skriver talen i blocken och räknar det hela minus delen.',
        },
      },
    },
    '1:write-about-myself': {
      say: '”Rita dig själv i ramen. Läs början på varje mening och skriv klart den om dig själv. Ljuda dig fram när du stavar.”',
      first: 'Läs meningsstarterna på bladet högt tillsammans och läs ordet ”att” med klassen. Skriv en egen mening på tavlan, till exempel ”Jag är bra på att …”, och visa ordbanken på bladet.',
      stuck: 'Barnet säger meningen högt först och skriver sedan ett ord i taget, ljud för ljud. Ljudenlig stavning är bra.',
    },
  },
};
