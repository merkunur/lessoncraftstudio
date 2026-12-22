'use strict';
/**
 * Vikarielektioner (guest teacher scripts), language sv, teaching points of förskoleklass (Stage F, the Swedish week
 * lessons and the lessons of the times of year, lists/build-sv-defs.js + lists/build-sv-weeks.js). Swedish has no
 * older pilot scripts, so every point gets its whole script here, written to be true of EVERY page of its types: a
 * week lesson hands out another page of the type than the next week does, so a script never gives the answers or the
 * pictures of one page. Written from the printed text of the pages (out/sub-plans/thumbs/text, fetch-pages.js
 * --loc=sv), du-form to the vikarie, ”…” for what to say to the class. Merged into
 * frontend/content/sub-plans/scripts/sv.json by scripts/sub-plans/apply-texts.js.
 */
const maze = (say, first) => ({
  say,
  first: first || 'Rita en enkel labyrint på tavlan med en start, ett mål och en återvändsgränd. Visa med fingret: ”Först tittar jag hela vägen fram till målet. Kör jag fast, går jag tillbaka till där vägen delade sig.” Visa sedan på bladet var man börjar och var målet är.',
  stuck: 'Barnet följer vägen med fingret, utan penna, och börjar om från målet och går baklänges om det kör fast. Det är bra att sudda och försöka igen; det viktiga är att linjen håller sig inne på vägen.',
});
const spot = (say, first) => ({
  say,
  first: first || 'Visa hur man letar: ”Jag tittar på en liten bit av den övre bilden och sedan på samma bit i den nedre. Sedan nästa bit.” Börja i ett hörn och gå runt bilden tillsammans tills ni har hittat det första felet.',
  stuck: 'Barnet lägger ett papper över halva bilden och letar i en halva i taget. Räkna tillsammans hur många rutor som fortfarande är tomma: så många fel finns kvar att hitta.',
});

module.exports = {
  loc: 'sv',
  points: {
    'K:alphabet-order': {
      say: '”Här står alfabetet, men några bokstäver har försvunnit. Säg alfabetet tyst för dig själv och skriv bokstäverna som fattas i luckorna.”',
      first: 'Säg alfabetet långsamt tillsammans med klassen och skriv det på tavlan medan ni säger det, ända till å, ä och ö. Gör den första luckan på bladet tillsammans: läs bokstäverna före luckan och fråga ”Vilken kommer sedan?” Låt alfabetet stå kvar på tavlan.',
      stuck: 'Barnet sätter fingret på alfabetet på tavlan och följer det bokstav för bokstav tills det kommer fram till luckan. Det säger bokstaven före och letar upp den som kommer efter.',
      byType: {
        'K-309': {
          say: '”Bakom prickarna gömmer sig en bild. Varje prick har en bokstav. Dra streck från a till b, sedan till c, i alfabetets ordning ända till t. Då kommer bilden fram.”',
          first: 'Säg alfabetet från a till t tillsammans. Visa raden med bokstäver längst ner på bladet: den visar ordningen. Leta upp a tillsammans och dra det första strecket till b.',
          stuck: 'Barnet sätter fingret på bokstavsraden längst ner, säger nästa bokstav högt och letar sedan upp den pricken innan det drar strecket. Tappar det bort sig, säger det bokstäverna från a igen.',
        },
      },
    },
    'K:before-after-back': {
      say: '”I varje rad står ett tal. Skriv talet som kommer precis före och talet som kommer precis efter i de tomma rutorna.”',
      first: 'Skriv talen 0 till 20 i en rad på tavlan. Peka på 7 och fråga: ”Vilket tal kommer före? Vilket kommer efter?” Räkna högt tillsammans: 6, 7, 8. Gör ett exempel till med ett tal över 10.',
      stuck: 'Barnet letar upp talet i raden på tavlan och tittar på grannarna till vänster och till höger. Det kan också räkna högt från 1 och stanna vid talet: det som kom precis innan är talet före.',
      byType: {
        // prick till prick baklänges: a sheet of its own kind
        'K-308': {
          say: '”Börja vid den orangea pricken, vid tian. Räkna baklänges, 10, 9, 8, och dra streck från prick till prick ända till 1.”',
          first: 'Räkna ner tillsammans från 10 till 1 och sträck upp händerna när ni är framme. Peka på talen på tavlan medan ni räknar.',
          stuck: 'Barnet följer talraden längst ner på bladet bakifrån och stryker ett tal i taget.',
        },
      },
    },
    'K:beginning-sounds': {
      say: '”Säg vad varje bild heter, långsamt. Lyssna på det första ljudet. Dra sedan ett streck från bilden till bokstaven som ordet börjar med.”',
      first: 'Skriv bokstäverna från bladet på tavlan och säg deras ljud tillsammans. Peka sedan på varje bild på bladet och låt klassen säga vad den heter, så att alla använder samma ord. Gör den första bilden tillsammans: säg ordet, dra ut det första ljudet och hitta bokstaven.',
      stuck: 'Säg ordet långsamt med barnet och dra ut det första ljudet. Fråga: ”Vilken bokstav låter så?” och låt barnet jämföra med bokstäverna på bladet. Hjälp gärna till med vad bilden heter, men låt barnet själv höra ljudet.',
    },
    'K:book-parts': {
      say: '”Det här är framsidan på en bok. Här står vad boken heter, vem som har skrivit den och vem som har ritat bilderna. Ringa in titeln med rött, författaren med blått och illustratören med grönt. Rita sist vad ni tror att boken handlar om.”',
      first: 'Ta en bok från klassens bokhylla och visa framsidan. Peka och berätta: ”Titeln är vad boken heter. Författaren har skrivit texten. Illustratören har ritat bilderna.” Läs sedan framsidan på bladet och lappen längst ner högt; lappen säger vem som skrev och vem som ritade.',
      stuck: 'Läs orden på framsidan för barnet. Titeln är ofta störst. Fråga ”Vem skrev texten?” och ”Vem ritade bilderna?” och läs lappen längst ner en gång till. Barnet behöver inte läsa namnen själv: det väljer rätt färg.',
    },
    'K:category-odd-one-out': {
      say: '”I varje rad finns en bild som inte hör hit. Titta på alla bilderna i raden och tänk: vilka hör ihop? Ringa in den som inte passar.”',
      first: 'Rita tre cirklar och en kvadrat på tavlan. Fråga: ”Vilken hör inte hit? Varför?” Låt några barn förklara. Gör sedan första raden på bladet tillsammans och låt barnen säga varför bilden inte passar.',
      stuck: 'Barnet säger vad varje bild i raden är. Fråga: ”Vilka är av samma sort?” Den som blir över ringar barnet in.',
    },
    'K:category-sort': {
      say: '”På bladet står några grupper. Titta på varje bild och tänk: vilken grupp hör den till? Dra ett streck från bilden till rätt grupp.”',
      first: 'Läs gruppernas namn på bladet högt tillsammans. Låt barnen själva säga något mer som hör till varje grupp. Gör sedan den första bilden tillsammans: vad är det, och vilken grupp passar?',
      stuck: 'Barnet säger vad bilden är. Läs gruppernas namn igen, ett i taget, och fråga: ”Hör den hit?” tills barnet hittar rätt grupp.',
    },
    'K:classify-count-kinds': {
      say: '”På bladet är flera sorters bilder blandade. Räkna en sort i taget och skriv hur många det är.”',
      first: 'Rita tre cirklar och fyra kryss huller om buller på tavlan. Räkna cirklarna tillsammans och sätt ett litet streck på varje cirkel ni har räknat. Räkna sedan kryssen. Visa på bladet var talet för varje sort ska stå.',
      stuck: 'Barnet tar en sort i taget och sätter ett litet streck på varje bild det räknar, så att ingen räknas två gånger. Peka och räkna högt tillsammans.',
    },
    'K:combine-groups': {
      say: '”I varje uppgift finns två grupper. Räkna den första gruppen, räkna den andra, och skriv hur många det blir tillsammans.”',
      first: 'Rita tre prickar och två prickar på tavlan. Räkna dem tillsammans och skriv 3 + 2 = 5. Visa att man kan räkna vidare: ”Tre … fyra, fem.” Gör den första uppgiften på bladet tillsammans.',
      stuck: 'Barnet räknar den första gruppen och skriver talet. Sedan säger det talet högt och räknar vidare på den andra gruppen, med fingret på varje bild.',
    },
    'K:compare-groups': {
      say: '”Varje uppgift har två rader med bilder. Dra ett streck från en bild i den ena raden till en kompis i den andra, en och en. Raden som har bilder över har fler: ringa in den. Får alla en kompis, är det lika många: då målar ni stjärnan.”',
      first: 'Rita fyra cirklar i en rad och tre i raden under på tavlan. Dra streck mellan dem, en och en, tillsammans med klassen. ”En cirkel blev utan kompis. Den raden har fler.” Rita sedan två rader med lika många och visa att alla får en kompis.',
      stuck: 'Barnet drar ett streck i taget och kryssar över de bilder som har fått en kompis. Fråga sedan: ”Finns det någon kvar utan kompis? I vilken rad?”',
      byType: {
        'K-606': {
          say: '”I varje ruta står två tal. Vilket är större? Måla det större talet.”',
          first: 'Skriv talen 0 till 20 i en rad på tavlan. Jämför två tal tillsammans: ”Vilket kommer senare när vi räknar? Det är större.” Gör den första rutan på bladet tillsammans.',
          stuck: 'Barnet letar upp båda talen i raden på tavlan, eller räknar högt från 1: det tal man kommer till sist är större. Det kan också rita lika många prickar som talen och jämföra.',
        },
      },
    },
    'K:compare-size-extremes': {
      say: '”Jag läser vad ni ska leta efter: den längsta. Ringa in den som är längst i varje rad.”',
      first: 'Rita tre streck av olika längd på tavlan och börja dem på samma ställe. Fråga vilket som är längst och varför. Visa att man jämför där sakerna slutar.',
      stuck: 'Barnet jämför två saker i taget och behåller den längsta, och jämför den med nästa. Det kan lägga fingrarna vid början och slutet av varje sak.',
      byType: {
        'K-040': {
          say: '”Här finns stora och små bilder. Ringa in varje stor bild och låt de små vara.”',
          first: 'Rita en stor och en liten cirkel på tavlan. Fråga vilken som är stor. Gå sedan igenom första raden på bladet tillsammans och peka på de stora.',
          stuck: 'Barnet jämför bilden med en likadan bild på bladet: är den större eller mindre? Bara de stora ringas in.',
        },
        'K-079': {
          say: '”Titta på varje rad. Ringa in den största figuren.”',
          first: 'Rita tre kvadrater i olika storlek på tavlan. Fråga vilken som är störst och låt ett barn visa. Gör sedan första raden på bladet tillsammans.',
          stuck: 'Barnet jämför två figurer i taget och behåller den största, och jämför den med nästa i raden.',
        },
      },
    },
    'K:count-forward-missing': {
      say: '”I varje rad står talen i ordning från 1 till 10, men några fattas. Räkna längs raden och skriv talen som saknas i de tomma rutorna.”',
      first: 'Skriv 1 2 _ 4 _ 6 på tavlan. Räkna högt tillsammans och stanna vid varje lucka: ”Vad kommer här?” Skriv in talet. Gör sedan den första raden på bladet tillsammans.',
      stuck: 'Barnet pekar på varje ruta och räknar högt från början av raden. När det kommer till en tom ruta skriver det talet det just sa. Skriv gärna talen 1 till 20 på tavlan som stöd.',
    },
    'K:count-how-many': {
      say: '”Räkna bilderna och skriv hur många det är.”',
      first: 'Rita en tioruta på tavlan: två rader med fem rutor. Sätt en prick i några rutor och räkna tillsammans, en prick för varje tal. Visa tricket: en full rad är fem, så man kan räkna vidare från fem.',
      stuck: 'Barnet pekar på varje bild och räknar högt, ett tal för varje bild. Det kan sätta ett litet streck på varje bild det har räknat.',
      byType: {
        'K-002': {
          say: '”Räkna bilderna i varje ruta. Ringa in rätt tal.”',
          first: 'Rita fem prickar på tavlan och skriv 4, 5 och 6 bredvid. Räkna prickarna tillsammans och ringa in 5. Gör den första rutan på bladet tillsammans.',
          stuck: 'Barnet pekar på varje bild och räknar högt, och sätter ett litet streck på varje bild det har räknat. Sedan letar det upp talet bland de tre talen.',
        },
        'K-007': {
          say: '”Räkna bilderna och dra ett streck till rätt tal.”',
          first: 'Rita några grupper med prickar på tavlan och skriv talen bredvid i en annan ordning. Räkna en grupp tillsammans och dra strecket till talet. Gör den första gruppen på bladet tillsammans.',
          stuck: 'Barnet räknar en grupp i taget och sätter ett streck på varje bild det har räknat. Talet skriver det med fingret i luften innan det letar upp det.',
        },
        'K-027': {
          say: '”Bilderna står i rader. Räkna alla bilderna och skriv hur många det är tillsammans.”',
          first: 'Rita två rader med tre kryss på tavlan. Räkna rad för rad tillsammans: ”Ett, två, tre … fyra, fem, sex.” Visa att man räknar vidare på nästa rad och inte börjar om.',
          stuck: 'Barnet räknar en rad i taget, med fingret på varje bild, och fortsätter räkna på nästa rad. Det kan sätta ett litet streck på varje bild som är räknad.',
        },
      },
    },
    'K:count-out-n': {
      say: '”Vid varje rad står ett tal. Måla precis så många bilder som talet säger, inte fler.”',
      first: 'Skriv 3 på tavlan och rita fem cirklar bredvid. Räkna högt och fyll i en cirkel i taget: ”Ett, två, tre – stopp!” De andra får vara tomma. Gör den första raden på bladet tillsammans.',
      stuck: 'Barnet säger talet först. Sedan räknar det högt medan det målar och slutar när det säger talet.',
      byType: {
        'K-005': {
          say: '”Läs talet. Rita lika många prickar i tiorutan, en prick i varje ruta.”',
          first: 'Rita en tioruta på tavlan och skriv 7. Rita prickar tillsammans: fyll den övre raden först, det är fem, och fortsätt sedan: sex, sju. Gör den första tiorutan på bladet tillsammans.',
          stuck: 'Barnet fyller den övre raden först, en prick i varje ruta, och räknar högt. Sedan räknar det vidare på den nedre raden tills det kommer till talet.',
        },
      },
    },
    'K:count-sides': {
      say: '”Räkna sidorna på varje figur och skriv talet.”',
      first: 'Rita en triangel och en kvadrat på tavlan. Räkna sidorna tillsammans och sätt ett litet streck på varje sida medan ni räknar. Gör den första figuren på bladet tillsammans.',
      stuck: 'Barnet sätter en prick på en sida och räknar sidorna runt hela figuren tills det kommer tillbaka till pricken.',
      byType: {
        'K-076': {
          say: '”Räkna sidorna på varje figur. Dra sedan ett streck från figuren till talet som visar hur många sidor den har.”',
          first: 'Rita en triangel och en rektangel på tavlan och räkna sidorna tillsammans: tre och fyra. Visa på bladet var talen står och dra det första strecket tillsammans.',
          stuck: 'Barnet sätter en prick på en sida och räknar runt hela figuren tills det kommer tillbaka till pricken. Sedan letar det upp talet.',
        },
      },
    },
    'K:count-syllables': {
      say: '”Säg vad bilden heter och klappa ordet, en klapp för varje stavelse. Skriv hur många stavelser ni hör.”',
      first: 'Klappa några av barnens namn tillsammans och räkna klapparna. Gå sedan igenom bilderna på bladet och bestäm tillsammans vad de heter. Klappa den första bilden och skriv talet.',
      stuck: 'Klappa ordet långsamt tillsammans med barnet och räkna klapparna. Eller: barnet lägger handen under hakan och säger ordet; varje gång hakan går ner är det en stavelse.',
    },
    'K:dot-to-dot-sequence': {
      say: '”Börja vid den orangea pricken. Dra streck från prick till prick i talens ordning, så kommer en bild fram.”',
      first: 'Läs i uppgiften vilket tal ni börjar på och vilket ni slutar på. Räkna högt tillsammans mellan de talen. Visa talraden längst ner på bladet: den visar ordningen. Leta upp den orangea pricken och dra det första strecket tillsammans.',
      stuck: 'Barnet sätter fingret på talraden längst ner på bladet, säger nästa tal högt och letar sedan upp den pricken innan det drar strecket.',
    },
    'K:draw-shapes': {
      say: '”Jag läser formens namn. Dra streck mellan prickarna så att formen blir ritad. Finns det ett tjockt streck, börjar ni där.”',
      first: 'Rita en triangel, en kvadrat och en rektangel på tavlan och säg namnen. Räkna sidorna och hörnen tillsammans. Visa skillnaden: kvadraten har fyra lika långa sidor, rektangeln har två långa och två korta.',
      stuck: 'Läs formens namn för barnet och fråga hur många hörn formen har. Barnet väljer så många prickar och drar streck mellan dem.',
    },
    'K:heavy-light': {
      say: '”Jag läser vad ni ska leta efter: den som är tyngre eller den som är lättare. Tänk på hur det är i verkligheten, inte på hur stor bilden är. Ringa in en sak i varje rad.”',
      first: 'Fråga klassen: ”Vad är tyngre, en stol eller en penna? Vad är lättare? Hur vet ni det?” Prata om att bilderna på bladet kan vara lika stora fast sakerna är olika tunga i verkligheten. I uppgiften överst på bladet står TYNGRE eller LÄTTARE: läs den högt.',
      stuck: 'Fråga barnet: ”Vilken skulle vara svårare att lyfta? Vilken skulle vara lättare att bära?” Läs ordet i uppgiften igen: tyngre eller lättare?',
    },
    'K:letter-case': {
      say: '”Dra ett streck från varje stor bokstav till samma lilla bokstav.”',
      first: 'Skriv några par på tavlan: A a, B b, D d, R r. Visa att vissa ser likadana ut, som O o, och att andra ser olika ut, som D d. Gör den första bokstaven på bladet tillsammans.',
      stuck: 'Barnet säger bokstavens namn och letar efter den lilla bokstaven som heter likadant. Finns det ett alfabet på väggen med stora och små bokstäver, kan barnet titta där.',
    },
    'K:letter-formation': {
      say: '”Spåra varje bokstav. Börja vid den orangea pricken och följ pilarna. Skriv sedan bokstaven själv i slutet av raden.”',
      first: 'Skriv bokstaven från bladet stort på tavlan och visa var du börjar och åt vilket håll du drar. Låt barnen skriva bokstaven i luften med fingret, stort, medan ni säger hur den går.',
      stuck: 'Barnet följer bokstaven med fingret först och sedan med pennan. Visa startpricken igen och dra en gång tillsammans med barnet.',
    },
    'K:letter-identification': {
      say: '”I rutan står en bokstav. Leta i raden och ringa in varje bokstav som är likadan som den i rutan.”',
      first: 'Skriv bokstaven från den första rutan stort på tavlan. Skriv en rad bokstäver bredvid, med några likadana och några som liknar, som b och d. Ringa in tillsammans och prata om skillnaden.',
      stuck: 'Barnet pekar på en bokstav i taget i raden och jämför med rutan: ”Är den likadan?” Se upp för bokstäver som liknar varandra, som b och d eller p och q.',
    },
    'K:matrix-logic': {
      say: '”Varje rad har en sorts bild. En ruta är tom. Titta på raden och ringa in den bit som passar i den tomma rutan.”',
      first: 'Rita en rad på tavlan: cirkel, cirkel, cirkel och en tom ruta. Rita tre bitar under: en cirkel, ett kryss och en triangel. Fråga: ”Vilken passar i den tomma rutan? Varför?” Gör sedan första raden på bladet tillsammans.',
      stuck: 'Barnet säger vad som finns i raden. Fråga: ”Vad är likadant i alla rutorna?” Sedan letar det efter den bit som också är så.',
    },
    'K:mazes': {
      ...maze('”Hjälp figuren på bladet fram till målet. Följ vägen med fingret först. Rita sedan en linje längs vägen.”'),
      byType: {
        'K-406': maze('”Hjälp figuren på bladet fram till målet. Rita en linje på den breda vägen och håll er innanför kanterna.”'),
        'K-407': maze('”Hjälp figuren på bladet genom vattnet fram till målet. Rita en linje genom vattnet, utan att komma upp på land.”'),
        'K-408': maze('”Varje djurunge ska hitta sin egen mamma. Följ vägen från ungen och rita en linje fram till dess mamma.”', 'Visa på bladet var ungarna börjar och var mammorna är. Följ den första vägen med fingret tillsammans innan ni ritar, så att alla ser att vägarna går om varandra.'),
        'K-413': maze('”Rita vägen fram till målet och färglägg hela vägen. Färglägg sedan bilden.”'),
        'K-412': {
          say: '”Säg namnet på varje bild. Ni får bara gå på bilder som börjar med samma ljud som ordet i rubriken.”',
          first: 'Läs rubriken. Säg ordet och dra ut det första ljudet tillsammans. Gå sedan igenom bilderna i labyrinten högt tillsammans, så att alla säger samma namn. Leta upp den första bilden som börjar med samma ljud.',
          stuck: 'Säg bildens namn tillsammans med barnet och jämför det första ljudet med ordet i rubriken: ”Låter de lika i början?” Bara då får barnet gå dit.',
        },
        'K-411': {
          say: '”Ni hjälper figuren fram till målet. Vid varje vägskäl går ni till nästa tal: 1, 2, 3 och vidare ända till 20.”',
          first: 'Räkna från 1 till 20 tillsammans och skriv talen på tavlan. Leta upp 1 i labyrinten och gå till 2 tillsammans. Visa att vid varje vägskäl finns ett tal som är rätt och andra som är fel.',
          stuck: 'Barnet säger talet det står på och nästa tal högt, och letar sedan upp nästa tal vid vägskälet. Talen på tavlan hjälper.',
        },
        'K-410': {
          say: '”Vid varje vägskäl går ni till nästa lilla bokstav i alfabetet: a, b, c och vidare.”',
          first: 'Säg alfabetet tillsammans och skriv det med små bokstäver på tavlan. Leta upp a i labyrinten och gå till b tillsammans. Visa att vid varje vägskäl finns en bokstav som är rätt.',
          stuck: 'Barnet säger bokstaven det står på och följer alfabetet på tavlan till nästa bokstav. Sedan letar det upp den vid vägskälet.',
        },
        'K-409': {
          say: '”Vid varje vägskäl går ni till stenen med nästa bokstav i alfabetet: A, B, C och vidare.”',
          first: 'Säg alfabetet tillsammans och skriv det med stora bokstäver på tavlan. Leta upp A i labyrinten och gå till B tillsammans. Visa att vid varje vägskäl finns en bokstav som är rätt.',
          stuck: 'Barnet säger bokstaven det står på och följer alfabetet på tavlan till nästa bokstav. Sedan letar det upp den vid vägskälet.',
        },
      },
    },
    'K:mirror-image': {
      say: '”Ringa in den bild som är spegelbilden: samma bild, men vänd åt andra hållet, som när ni tittar i en spegel.”',
      first: 'Rita en pil som pekar åt höger på tavlan. Rita samma pil bredvid, men pekande åt vänster: ”Det här är spegelbilden.” Lyft höger hand och berätta att i en spegel ser den ut att vara vänster hand. Gör den första raden på bladet tillsammans.',
      stuck: 'Barnet tittar på åt vilket håll bilden pekar eller tittar. Spegelbilden är likadan i allt utom att den är vänd åt andra hållet.',
    },
    'K:number-bonds-k': {
      say: '”Hela talet och en av delarna står redan där. Skriv delen som fattas i den streckade cirkeln. De två delarna ska bli hela talet tillsammans.”',
      first: 'Rita en talkamrat på tavlan: 7 som helhet, 3 som en del och en tom cirkel. Rita 7 prickar, ringa in 3 av dem och räkna de andra: 4. Skriv 4 i den tomma cirkeln. Säg: ”3 och 4 är talkamrater till 7.”',
      stuck: 'Barnet ritar lika många prickar som hela talet, ringar in den del som står där och räknar de prickar som är kvar. Eller håller upp delen på fingrarna och räknar vidare till hela talet.',
      byType: {
        'K-273': {
          say: '”Hela talet är 5. En del står redan där. Ta hjälp av prickarna och skriv femkompisen som fattas i den streckade cirkeln.”',
          first: 'Håll upp fem fingrar. Fäll ner två: ”Två och tre är femkompisar.” Visa några par till tillsammans med klassen. Gör sedan den första uppgiften på bladet tillsammans och titta på prickarna.',
          stuck: 'Barnet håller upp fem fingrar, fäller ner så många som den del som står där och räknar fingrarna som är kvar.',
        },
      },
    },
    'K:numeral-formation': {
      say: '”Spåra varje siffra. Börja vid den orangea pricken och följ pilarna. Skriv den sedan själv där det finns plats.”',
      first: 'Skriv siffran från bladet stort på tavlan och visa var du börjar och åt vilket håll du drar. Låt barnen skriva siffran i luften med fingret medan ni säger hur den går.',
      stuck: 'Barnet följer siffran med fingret först och sedan med pennan. Visa startpricken igen och dra en gång tillsammans med barnet.',
      byType: {
        'K-467': {
          say: '”Räkna först bilderna och säg talet. Spåra sedan siffran. Börja vid den orangea pricken och följ pilarna.”',
          first: 'Räkna bilderna i den första raden högt tillsammans och säg talet. Skriv siffran stort på tavlan och visa var du börjar och åt vilket håll du drar. Låt barnen skriva den i luften med fingret.',
          stuck: 'Barnet sätter fingret på en bild i taget och räknar högt. Sedan följer det siffran med fingret först och därefter med pennan.',
        },
      },
    },
    'K:one-to-one': {
      say: '”Varje bild ska få en kompis. Dra ett streck från en bild i den ena gruppen till en bild i den andra, en och en. Varje bild får bara ett streck.”',
      first: 'Rita tre cirklar och tre kryss på tavlan. Dra streck tillsammans: en cirkel till ett kryss, en och en. Visa att ingen får två streck.',
      stuck: 'Barnet drar ett streck i taget och sätter ett litet kryss på varje bild som har fått sin kompis.',
    },
    'K:onset-rime-blend': {
      say: '”Jag säger ett ord, ljud för ljud. Lyssna, säg ljuden ihop i huvudet och ringa in bilden som passar. Vi tar ett ord i taget. Sist ritar ni något eget i rutan och säger det ljud för ljud till en kompis.”',
      first: 'Orden du ska säga står på bladet. Öva först med ett namn i klassen: säg det ljud för ljud, med en liten paus mellan ljuden, och låt barnen säga hela namnet. Säg sedan ord 1 från bladet på samma sätt och vänta tills alla har ringat in innan du tar nästa ord.',
      stuck: 'Säg ljuden igen, lite snabbare för varje gång, tills barnet hör ordet. Låt barnet säga vad varje bild i raden heter och jämföra med ljuden.',
    },
    'K:opposites': {
      say: '”Varje bild har en motsats, något som är tvärtom. Dra ett streck från bilden till den bild och det ord som visar motsatsen.”',
      first: 'Visa motsatser med kroppen tillsammans: stor och liten, glad och ledsen. Läs sedan orden på bladet högt och gör den första bilden tillsammans: ”Vad är tvärtom?”',
      stuck: 'Läs ordet vid bilden för barnet och fråga: ”Vad är tvärtom?” Låt barnet visa ordet med kroppen eller händerna.',
    },
    'K:ordinal-position': {
      say: '”Börja vid pilen. Räkna bilderna: första, andra, tredje. Ringa in bilden på den plats som står i raden. 3:e läser vi tredje.”',
      first: 'Låt fem barn ställa sig på rad framme. Fråga: ”Vem står först? Vem är tredje?” Skriv 1:a, 2:a och 3:e på tavlan och läs dem tillsammans: första, andra, tredje. Gör sedan första raden på bladet tillsammans från pilen.',
      stuck: 'Barnet sätter fingret vid pilen och säger första, andra, tredje … med fingret på en bild i taget tills det kommer till talet.',
      byType: {
        'K-336': {
          say: '”Leta först upp flaggan. Den kan stå i vilken ände av raden som helst. Börja räkna där, räkna fram till talet på brickan och gör det märke som brickan visar.”',
          first: 'Låt fem barn ställa sig på rad och ställ dig själv vid ena änden: ”Här är flaggan, här börjar vi räkna.” Byt ände och räkna igen: nu är någon annan först. Gör sedan första raden på bladet tillsammans.',
          stuck: 'Barnet letar upp flaggan och sätter fingret där. Sedan räknar det första, andra, tredje bort från flaggan tills det kommer till talet.',
        },
      },
    },
    'K:patterns': {
      say: '”Titta på mönstret och säg det högt. Vad kommer sedan? Ringa in det.”',
      first: 'Gör ett mönster på tavlan: cirkel, kryss, cirkel, kryss. Säg det högt tillsammans i takt och fråga vad som kommer sedan. Klappa också ett mönster: klapp, klapp, stampa. Gör sedan den första raden på bladet tillsammans.',
      stuck: 'Barnet säger mönstret högt och pekar på en bild i taget. Fråga: ”Vilken del upprepas?” Den delen kommer igen.',
      byType: {
        'K-049': {
          say: '”En bild saknas i mönstret. Säg mönstret högt och ringa in det som hör hemma i den tomma rutan.”',
          first: 'Gör ett mönster på tavlan: cirkel, kryss, cirkel, tom ruta, cirkel, kryss. Säg det högt tillsammans och stanna vid luckan: ”Vad ska stå här?” Gör sedan den första raden på bladet tillsammans.',
          stuck: 'Barnet säger mönstret högt och säger ”hmm” vid luckan. Fråga: ”Vilken del upprepas?” Det som saknas är den del som borde komma där.',
        },
      },
    },
    'K:position-words': {
      say: '”Jag läser ett kort i taget: på lådan, under lådan eller bredvid lådan. Ringa in bilden som finns just där.”',
      first: 'Lägg en penna på, under och bredvid en bok på din bänk och låt klassen säga var den ligger. Gör sedan det första kortet på bladet tillsammans: på varje kort står PÅ, UNDER eller BREDVID, och det är du som läser.',
      stuck: 'Läs ordet på kortet för barnet och visa med händerna: på, under, bredvid. Fråga sedan: ”Vilken bild är där?”',
      byType: {
        'K-066': {
          say: '”Jag läser vilken rad ni ska titta på. Ringa in varje bild i den raden.”',
          first: 'Rita tre rader med kryss på tavlan och peka: översta raden, mittersta raden, nedersta raden. I uppgiften överst på bladet står raden med stora bokstäver: läs den högt och visa vilken rad det är.',
          stuck: 'Läs ordet för barnet. Barnet lägger fingret på raden och ringar in en bild i taget i just den raden.',
        },
        'K-067': {
          say: '”Jag säger var ni ska titta: inuti den stora figuren eller utanför. Ringa in varje bild som finns där.”',
          first: 'Rita en stor cirkel på tavlan med några kryss inuti och några utanför. Fråga vilka som är inuti och vilka som är utanför. I uppgiften överst på bladet står det med stora bokstäver var ni ska titta: läs det högt.',
          stuck: 'Barnet följer kanten på den stora figuren med fingret. Allt som är innanför kanten är inuti.',
        },
        'K-065': {
          say: '”Jag säger vänster eller höger. Ringa in varje bild på den sidan om linjen.”',
          first: 'Låt alla lyfta vänster hand. Visa tricket: tummen och pekfingret på vänster hand gör ett L. Rita en lodrät linje på tavlan och sätt kryss på båda sidor; fråga vilka som är till vänster. I uppgiften överst på bladet står sidan med stora bokstäver, VÄNSTER eller HÖGER: läs den högt.',
          stuck: 'Barnet lyfter vänster hand eller gör L med tummen och pekfingret. Sedan lägger det handen på den sidan om linjen på bladet.',
        },
      },
    },
    'K:listening-to-noises': {
      say: '”Blunda och lyssna. Jag härmar ett ljud. Titta sedan på de tre bilderna i raden: vilken av dem låter så? Ringa in den.”',
      first: 'Sidan Till läraren, sist i utskriften, är bara för dig: där står allt du läser högt, och facit. Säg tillsammans vad bilderna i den första raden heter. Barnen blundar, du härmar ljudet, barnen öppnar ögonen och pekar. Först därefter ringar alla in.',
      stuck: 'Gör ljudet en gång till. Peka på en bild i taget och fråga: ”Låter den så?” Låt barnet härma ljudet själv.',
    },
    'K:rhyme-and-beat-in-poems': {
      say: '”Först klappar vi en ramsa. Sedan läser jag en vers och stannar före det sista ordet. Vilken bild rimmar på den första bilden i raden? Ringa in den.”',
      first: 'Sidan Till läraren, sist i utskriften, är bara för dig: där står allt du läser högt, och facit. Säg ramsan långsamt och klappa tillsammans. Säg den en gång till medan barnen lägger fingret på en prick för varje klapp. Säg sedan vad bilderna i den första raden heter och gör den raden tillsammans.',
      stuck: 'Säg den första bildens namn och sedan de andra, ett i taget. Fråga: ”Låter de lika på slutet?” Låt barnet säga orden högt själv.',
    },
    'K:follow-steps-in-order': {
      say: '”Håll pennan i luften och lyssna på hela raden. När jag har läst klart gör du de tre sakerna i rätt ordning: först, sedan och sist.”',
      first: 'Sidan Till läraren, sist i utskriften, är bara för dig: där står allt du läser högt, och facit. Börja med kroppen: läs en av uppmaningarna överst på sidan. Alla väntar tills du har läst klart. Visa sedan på tavlan hur man drar ett streck, ritar en prick, sätter ett kryss och ringar in. Säg vad bilderna i den första raden heter innan du läser den.',
      stuck: 'Läs raden en gång till, en sak i taget. Låt barnet säga efter: ”Först … sedan … sist …” och göra en sak innan du läser nästa.',
    },
    'K:long-and-short-words': {
      say: '”Vi säger de tre orden i raden och klappar dem. Vilket ord är längst? Ringa in den bilden.”',
      first: 'Sidan Till läraren, sist i utskriften, är bara för dig: där står allt du läser högt, och facit. Skriv eller säg två ord som barnen kan: bi och tusenfoting. Klappa dem. ”Tusenfotingen är liten, men ordet är långt. Det är ordet vi mäter, inte saken.” Gör den första raden tillsammans.',
      stuck: 'Barnet klappar ett ord i taget och sätter ett streck på baksidan för varje klapp. Jämför strecken: vilket ord har flest?',
    },
    'K:two-words-make-one': {
      say: '”Jag säger två ord med en liten paus emellan. Säg dem fort efter varandra. Vilket nytt ord blir det? Ringa in bilden av det nya ordet.”',
      first: 'Sidan Till läraren, sist i utskriften, är bara för dig: där står allt du läser högt, och facit. Där står också vad bilderna till höger heter: gå igenom dem först. Prova utan papper: ”regn … rock, vad blir det?” Gör sedan den första raden tillsammans.',
      stuck: 'Säg de två orden en gång till och gör pausen kortare varje gång. Peka på en bild i taget och fråga: ”Är det den här?”',
    },
    'K:keep-a-conversation-going': {
      say: '”Jag läser vad en kompis berättar och sedan tre frågor. Vilken fråga handlar om det kompisen berättade? Ringa in siffran för den frågan.”',
      first: 'Sidan Till läraren, sist i utskriften, är bara för dig: där står allt du läser högt, och facit. Säg: ”Jag har fått en kattunge.” Fråga: ”Vad kan man fråga då?” Ta emot några förslag. Läs sedan den första raden: vad kompisen säger och alla tre frågorna med sina siffror. Läs dem en gång till innan barnen ringar in.',
      stuck: 'Fråga: ”Vad berättade kompisen om?” Läs sedan en fråga i taget och fråga: ”Handlar den om samma sak?”',
    },
    'K:fact-text-key-details': {
      say: '”Jag läser en text ur en faktabok två gånger. Sedan ställer jag frågor. Lyssna på texten. Ringa in rätt svar, det är en bild.”',
      first: 'Sidan Till läraren, sist i utskriften, är bara för dig: där står allt du läser högt, och facit. Säg vad texten handlar om och fråga: ”Vad vet ni redan?” Läs texten långsamt två gånger. Läs den första frågan och gör den raden tillsammans. Fråga: ”Hur vet vi det?” Vi hörde det i texten.',
      stuck: 'Läs den mening i texten där svaret finns en gång till och ställ frågan igen. Låt barnet peka innan det ringar in.',
    },
    'K:numbered-steps-how-to': {
      say: '”Bilderna i raden har hamnat i fel ordning. Lyssna på hur man gör, steg för steg. Skriv 1 under det som ska göras först, sedan 2, 3 och 4.”',
      first: 'Sidan Till läraren, sist i utskriften, är bara för dig: där står allt du läser högt, och facit. Fråga: ”Vad gör man först när man klär på sig för att gå ut? Och sedan?” Läs den första instruktionen hel. Läs den en gång till, ett steg i taget, och låt barnen peka på bilden innan de skriver siffran. Ni behöver inte göra någon av sakerna på riktigt i dag.',
      stuck: 'Läs ett steg i taget. Fråga: ”Vilken bild visar det?” och låt barnet skriva siffran genast.',
    },
    'K:posters-persuade': {
      say: '”En affisch vill att vi ska göra något. Jag läser vad som står på den. Vilken bild visar det affischen vill? Ringa in den.”',
      first: 'Sidan Till läraren, sist i utskriften, är bara för dig: där står allt du läser högt, och facit. Finns det en affisch i klassrummet eller korridoren, titta på den tillsammans: vad vill den att vi ska göra? Läs sedan den första affischen på bladet högt och bestäm tillsammans.',
      stuck: 'Läs affischens text en gång till och fråga: ”Vad ska vi göra då?” Låt barnet säga det med egna ord och sedan leta bilden.',
    },
    'K:count-on': {
      say: '”Talet på lådan säger hur många som ligger gömda i den. Börja på det talet och räkna vidare med bilderna bredvid. Skriv hur många det är tillsammans.”',
      first: 'Lägg fyra pennor i en låda eller en påse och skriv 4 på den. Lägg två pennor bredvid. Räkna tillsammans: ”Fyra i lådan … fem, sex.” Visa att ni inte behöver räkna dem i lådan en gång till. Gör sedan den första uppgiften på bladet tillsammans.',
      stuck: 'Barnet lägger handen på lådan och säger talet högt. Sedan pekar det på en bild i taget och säger nästa tal. Skriv gärna talraden på tavlan att följa med fingret.',
    },
    'K:teen-numbers': {
      say: '”Den första tiorutan är full, så där är det tio. Hur många finns det i den andra? Skriv hela talet och hur många fler än tio det är.”',
      first: 'Rita två tiorutor på tavlan. Fyll den första med tio prickar och sätt tre i den andra. Räkna: ”Tio … elva, tolv, tretton.” Skriv 13 = 10 + 3. Gör sedan den första uppgiften på bladet tillsammans.',
      stuck: 'Barnet lägger handen över den fulla tiorutan och säger ”tio”. Sedan räknar det vidare med prickarna i den andra rutan.',
    },
    'K:take-away': {
      say: '”Räkna prickarna i tiorutan. De som är överstrukna tar vi bort. Hur många är kvar? Skriv talet.”',
      first: 'Rita en tioruta med sex prickar på tavlan. Stryk över två. Säg: ”Vi hade sex. Två försvann. Hur många är kvar?” Räkna dem som är kvar tillsammans och skriv 6 − 2 = 4. Säg att det lilla strecket betyder ta bort.',
      stuck: 'Barnet lägger fingret eller en papperslapp över de överstrukna prickarna och räknar bara dem som syns.',
    },
    'K:pre-writing-strokes': {
      say: '”Följ varje linje med pennan. Börja vid den orangea pricken och följ pilen. Försök att hålla er på linjen.”',
      first: 'Rita vågor och bågar stort på tavlan. Låt barnen rita dem i luften med hela armen, långsamt. Visa den orangea pricken på bladet där man börjar.',
      stuck: 'Barnet följer linjen med fingret först och sedan sakta med pennan. Det gör inget om linjen blir lite sned; barnet fortsätter där det kom ifrån linjen.',
      byType: {
        'K-425': {
          say: '”Spåra alla streckade linjer i bilden, så blir den hel. Färglägg den sedan med vilka färger du vill.”',
          first: 'Visa bladet och fråga: ”Vad är det för en plats? Vad ser ni?” Visa var linjerna är streckade och spåra en av dem tillsammans i luften.',
          stuck: 'Barnet väljer en sak i bilden och spårar bara den färdigt, först med fingret och sedan med pennan. Sedan tar det nästa sak.',
        },
        'K-428': {
          say: '”På varje bild fattas en bit. Den är streckad. Spåra den, så blir bilden hel.”',
          first: 'Rita ett hus på tavlan där ena väggen är streckad. Fråga: ”Vad är det som inte är färdigt?” Fyll i linjen. Gå sedan igenom bilderna på bladet: vad är det, och vilken bit är streckad?',
          stuck: 'Peka på den streckade biten och fråga vad den hör till. Barnet följer den med fingret innan det tar pennan.',
        },
        'K-430': {
          say: '”Spåra alla former i bilden. Färglägg sedan alla cirklar.”',
          first: 'Rita en cirkel, en triangel och en kvadrat på tavlan och säg namnen tillsammans. Fråga: ”Vilken är en cirkel?” Visa på bladet var de streckade formerna finns.',
          stuck: 'Barnet spårar en form i taget med fingret först. När allt är spårat letar det upp formerna som är runda: de färgläggs.',
        },
        'K-427': {
          say: '”Spåra det som är streckat i bilden. Räkna sedan hur många det är och skriv talet i rutan.”',
          first: 'Visa bladet och peka på det som är streckat. Spåra en tillsammans i luften. Visa rutan där talet ska stå.',
          stuck: 'Barnet sätter ett litet streck på varje sak det har spårat och räknar dem sedan högt, en i taget.',
        },
      },
    },
    'K:same-different-visual': {
      say: '”Titta noga på varje rad. En bild är inte riktigt likadan som de andra. Ringa in den.”',
      first: 'Rita fyra likadana smilisar på tavlan, men en med ledsen mun. Fråga: ”Vilken är annorlunda? Vad är det som skiljer?” Gör sedan första raden på bladet tillsammans.',
      stuck: 'Barnet jämför två bilder i taget och tittar på en del i taget: formen, färgen och åt vilket håll bilden vänder.',
      byType: {
        'K-078': {
          say: '”Varje figur har en tvilling som ser precis likadan ut. Dra ett streck mellan dem som är tvillingar.”',
          first: 'Rita två cirklar, två trianglar och två kvadrater huller om buller på tavlan. Låt ett barn dra strecket mellan de två som är likadana. Säg att det gör ingenting om strecken korsar varandra.',
          stuck: 'Barnet lägger fingret på en figur, säger hur den ser ut och letar sedan i en rad i taget tills det hittar en likadan.',
        },
        'K-080': {
          say: '”Titta på varje rad. En figur hör inte hit. Ringa in den.”',
          first: 'Rita tre trianglar och en cirkel på tavlan. Fråga: ”Vilken hör inte hit?” Gör sedan första raden på bladet tillsammans.',
          stuck: 'Barnet säger vad varje figur heter eller räknar hörnen. Den som är annorlunda ringas in.',
        },
        'K-044': {
          say: '”Titta på varje rad. En är lika men har en annan storlek. Ringa in den.”',
          first: 'Rita tre lika stora cirklar och en mindre på tavlan. Fråga: ”Vilken har en annan storlek?” Gör sedan första raden på bladet tillsammans.',
          stuck: 'Barnet jämför två bilder i taget: är de lika stora? Den som inte är lika stor som de andra ringas in.',
        },
        'K-062': {
          say: '”Två bilder är precis likadana, som tvillingar. Hitta dem och ringa in båda.”',
          first: 'Rita fyra nästan likadana gubbar på tavlan, där bara två är precis lika. Leta tillsammans: ”Vad skiljer de andra?” Ringa in tvillingarna.',
          stuck: 'Barnet tar en bild och jämför den med var och en av de andra, del för del. Hittar det ingen tvilling, tar det nästa bild.',
        },
        'K-058': {
          say: '”Varje bild har en tvilling som är precis likadan. Dra ett streck mellan tvillingarna.”',
          first: 'Rita två cirklar, två kryss och två trianglar huller om buller på tavlan och dra streck mellan paren tillsammans. Visa sedan på bladet var bilderna finns.',
          stuck: 'Barnet börjar med en bild och letar efter dess tvilling. När ett par har fått ett streck, kryssar det över båda så att det ser vilka som är kvar.',
        },
      },
    },
    'K:scene-search': {
      say: '”I rutan ser ni en bild. Leta på hela bladet efter alla bilder som är likadana och ringa in dem.”',
      first: 'Visa hur man letar ordentligt: rad för rad, från vänster till höger, som när man läser. Leta tillsammans efter den första bilden på bladet.',
      stuck: 'Barnet lägger ett papper under raden det letar i och flyttar det nedåt en rad i taget. Titta tillsammans på bilden i rutan igen.',
    },
    'K:shadow-closure': {
      say: '”Bara en bit av bilden syns. Vad kan det vara? Ringa in hela bilden som biten hör till.”',
      first: 'Håll en bok bakom ett papper så att bara ett hörn syns, och fråga vad det kan vara. Gör sedan den första uppgiften på bladet tillsammans: titta på bitens form och färg.',
      stuck: 'Barnet tittar på biten: vilken form och färg har den? Sedan letar det efter den del på de hela bilderna som ser precis ut så.',
      byType: {
        'K-057': {
          say: '”Varje bild har en skugga. Skuggan är helt svart men har samma form. Dra ett streck från bilden till dess skugga.”',
          first: 'Håll upp handen och visa formen: en skugga av handen har samma form, men man ser bara kanten. Titta på den första bilden på bladet tillsammans och leta efter delar som sticker ut.',
          stuck: 'Barnet följer kanten på bilden med fingret och letar efter en skugga med samma kant. Delar som sticker ut hjälper mest.',
        },
      },
    },
    'K:shape-naming': {
      say: '”Titta på varje form, också de som är vridna eller smala. Jag läser namnen uppifrån och ner. Ringa in rätt namn när ni hör det.”',
      first: 'Rita en kvadrat på tavlan och samma kvadrat vriden så att den står på ett hörn. Fråga: ”Är det fortfarande en kvadrat?” Ja, sidorna är lika långa och hörnen är raka. Rita en smal triangel och en bred: båda har tre sidor. Läs namnen på bladet tillsammans.',
      stuck: 'Barnet räknar sidorna och hörnen. Läs namnen för barnet: tre sidor är en triangel, fyra lika långa sidor och raka hörn, som hörnet på ett papper, är en kvadrat, rund utan hörn är en cirkel.',
    },
    'K:spoken-written-words': {
      say: '”Jag läser en mening till varje bild. Lyssna och färglägg en ruta för varje ord ni hör. Glöm inte de korta orden, som i och på.”',
      first: 'Meningarna står på bladet. Öva först med en mening om klassen: ”Vi är i skolan.” Säg den långsamt och sätt upp ett finger för varje ord: fyra ord. Läs sedan mening 1 två gånger och peka på bilden.',
      stuck: 'Läs meningen igen, långsamt, och låt barnet sätta upp ett finger för varje ord eller knacka på bänken. Räkna fingrarna tillsammans.',
    },
    'K:spot-the-difference': {
      ...spot('”Bilderna är nästan likadana. Uppgiften säger hur många fel det finns. Ringa in sakerna som är annorlunda i den nedre bilden och kryssa i en ruta för varje sak ni hittar. Titta också på färgerna.”'),
      byType: {
        'K-399': spot('”Något saknas i den nedre bilden. Hitta de tomma ställena där något från den övre bilden har försvunnit. Ringa in dem och kryssa i en ruta för varje.”'),
        'K-061': spot('”Jämför de två bilderna. Ringa in det som har ändrats i bilden till höger.”', 'Visa hur man letar: ”Jag tittar på en sak i den vänstra bilden och letar upp samma sak i den högra. Är den likadan?” Gör den första saken tillsammans.'),
        'K-400': spot('”Varje rad visar samma bit av en bild två gånger. På ett ställe är den högra bilden annorlunda. Ringa in det stället och kryssa i rutan på raden.”', 'Gör den första raden tillsammans: titta på en liten bit av den vänstra bilden och sedan på samma bit av den högra, tills ni hittar det som skiljer.'),
      },
    },
    'K:story-sequencing': {
      say: '”Varje rad är en liten berättelse, men bilderna står i fel ordning. Titta på vad som ändras. Skriv siffrorna i rutorna så att bilderna kommer i rätt ordning: 1 för det som händer först.”',
      first: 'Berätta något kort i tre steg: ”Först vaknar jag. Sedan äter jag frukost. Sist går jag till skolan.” Låt barnen säga vad som kommer först, sedan och sist. Titta på den första berättelsen på bladet tillsammans och fråga: ”Vad händer först?”',
      stuck: 'Barnet berättar vad som händer i varje bild. Fråga: ”Hur såg det ut innan? Vad händer efteråt?” Det som inte har hänt än kommer först.',
    },
    'K:story-who-where': {
      say: '”Jag läser en berättelse. Lyssna noga. Sedan ringar ni in två bilder i varje rad som stämmer med berättelsen: vem som var med, var de var och vad som hände.”',
      first: 'Berättelsen står på bladet. Läs den högt två gånger, lugnt. Gå sedan igenom raderna en i taget: läs frågan högt och låt barnen ringa in innan ni går till nästa rad.',
      stuck: 'Läs den del av berättelsen som svarar på frågan en gång till och fråga: ”Vem var det? Var var de?”',
    },
    'K:subitize': {
      say: '”Titta snabbt. Räkna inte en och en. Hur många ser ni? Ringa in talet.”',
      first: 'Rita prickar som på en tärning på tavlan, tre och sedan fem, visa dem en kort stund och täck dem med handen. Fråga hur många. Prata om hur man såg det: ”Jag såg två och två och en till.”',
      stuck: 'Barnet letar efter mönster: ”Jag ser tre och två, det är fem.” Får barnet räkna ibland, är det okej; ringa in talet tillsammans.',
    },
    'K:talk-rules': {
      say: '”Jag läser våra samtalsregler. Dra ett streck från regeln till bilden som visar den. Rita sist dig själv när du lyssnar.”',
      first: 'Läs reglerna på bladet högt, en i taget, och låt barnen visa varje regel med kroppen: räcka upp handen, vänta, titta på den som pratar. Gör den första regeln tillsammans.',
      stuck: 'Läs regeln igen för barnet och visa den med kroppen. Fråga: ”Vilken bild ser ut så?”',
    },
    'K:tell-an-experience': {
      say: '”Tänk på något ni har varit med om. Rita en sak i varje finger: vem som var med, var ni var, när det hände, vad som hände och hur det kändes. Sedan berättar ni för en kompis.”',
      first: 'Berätta själv kort om något du har varit med om och räkna på fingrarna: vem, var, när, vad som hände och hur det kändes. Läs sedan frågorna vid fingrarna på bladet högt tillsammans.',
      stuck: 'Ställ frågorna en i taget: ”Vem var med? Var var ni?” Barnet ritar något enkelt, en gubbe eller ett hus räcker.',
    },
    'K:vowels-consonants': {
      say: '”Varje bokstav är en vokal eller en konsonant. Skriv bokstaven i rätt ruta: vokalerna för sig och konsonanterna för sig.”',
      first: 'Skriv de nio vokalerna på tavlan: a, o, u, å, e, i, y, ä, ö. Säg dem tillsammans och dra ut dem: vokaler kan man sjunga. Alla andra bokstäver är konsonanter.',
      stuck: 'Barnet letar efter bokstaven bland vokalerna på tavlan. Finns den där är den en vokal; annars är den en konsonant.',
    },
    'K:word-sentence-tracing': {
      say: '”Spåra det streckade ordet och skriv det sedan själv.”',
      first: 'Skriv det första ordet från bladet stort på tavlan och läs det tillsammans. Visa hur du spårar en bokstav i taget, från vänster till höger.',
      stuck: 'Barnet följer en bokstav i taget med fingret först och sedan med pennan. När det skriver själv, tittar det på det spårade ordet och skriver av en bokstav i taget.',
      byType: {
        'G1-430': {
          say: '”Spåra bilden och säg vad den heter. Spåra sedan ordet under bilden.”',
          first: 'Gå igenom bilderna på bladet och bestäm tillsammans vad de heter. Spåra den första bilden tillsammans i luften och läs ordet under den.',
          stuck: 'Barnet följer bildens streckade linje med fingret först. Läs ordet tillsammans med barnet och spåra en bokstav i taget.',
        },
        'K-284': {
          say: '”Säg ordet till bilden. Spåra de streckade bokstäverna och skriv sedan ordet själv på de tomma raderna.”',
          first: 'Gå igenom bilderna på bladet och läs orden tillsammans. Skriv det första ordet stort på tavlan och visa hur du spårar och sedan skriver av en bokstav i taget.',
          stuck: 'Barnet följer en bokstav i taget med fingret, sedan med pennan. När det skriver själv, tittar det på det spårade ordet och skriver av en bokstav i taget.',
        },
      },
    },
    'K:write-my-name': {
      say: '”Nu skriver ni ert namn. Skriv av ert namn på den tomma raden. Ringa sedan in bokstäverna i ert namn i alfabetet och rita en prick för varje bokstav. Hur många bokstäver har ert namn?”',
      first: 'Skriv varje barns namn med stor första bokstav på den översta raden innan lektionen börjar, efter klasslistan. Dela ut bladen genom att läsa upp namnen. Visa med ditt eget namn på tavlan: skriv det, ringa in bokstäverna i ett alfabet, rita en prick för varje bokstav och räkna prickarna.',
      stuck: 'Barnet skriver av en bokstav i taget och pekar på den. Har namnet samma bokstav två gånger, ritar barnet två prickar för den.',
    },
  },
};
