# Year design: Swedish NO and SO, förskoleklass to åk 3

Daily Teaching System, step 1 of Swedish NO and SO (2026-12-09). The designs are `scripts/units/year/design.sv.no.json` and `scripts/units/year/design.sv.so.json`; both pass `node scripts/units/year/check-design.js --loc=sv --subject=no` / `--subject=so` and all 18 poisons each. The matchings are `scripts/units/year/match.sv.no.json` and `scripts/units/year/match.sv.so.json`. Nothing is built or published yet.

## Rulings

- **Two subjects, `no` and `so`** (labels «NO» and «SO»), as Swedish schools timetable them in åk 1–3. NO is biologi, fysik och kemi (registry `lgr22-no`) **with teknik** (`lgr22-teknik`): most schools schedule NO and teknik as one block on the lågstadiet, so the teknik lessons stand inside NO. SO is geografi, historia, religionskunskap och samhällskunskap (`lgr22-so`). Rebuilt for Swedish schools, not translated from the English science, social studies and health designs: no 911, MyPlate, US government, dollars or US holidays; the four US food groups give way to Livsmedelsverkets tallriksmodell.
- **Health content** goes where Lgr22 puts it: kroppen, sinnena, kost, sömn, hygien, motion and relationer in NO (NO.1-3.2.1–2.3, F.5.4); trygghet, normer, kroppslig integritet, barnets rättigheter, trafik and 112 in SO (SO.1-3.1.3–1.5, 2.4, 3.8). Idrott och hälsa is out of scope.
- **Förskoleklassen is included.** Lgr22 del 3 gives the förskoleklass its own centralt innehåll «Natur, teknik och samhälle» (F.4.1–F.4.11, eleven lines) plus «Kost, sömn och fysisk aktivitet» and «Säkerhet och hänsyn … i olika naturmiljöer» (F.5.4, F.5.3). That is enough for a NO theme and a SO theme through the year, and the Swedish mathematics and literacy designs already run förskoleklass to åk 3, so NO and SO do the same. The förskoleklass cites only F lines, åk 1–3 only lines of the 1–3 band (gate D3). NO owns F.4.1, F.4.7–F.4.11, F.5.3 and F.5.4; SO owns F.4.2–F.4.6 and may also cite F.4.1 and F.4.11.
- **Standards: the Lgr22 registry already holds everything the design cites** (measured in `frontend/content/curricula/sv/framework.json`: `lgr22-no` 13 content lines for åk 1–3, `lgr22-teknik` 9, `lgr22-so` 25, `lgr22-forskoleklass` F.4.1–F.4.11 and F.5.1–F.5.4, all read from api.skolverket.se and checked against the PDF). Nothing was added to the registry. The crosswalk of the teaching points is thin for these subjects (NO 23 rows, SO 8, teknik 2), so, like German Sachunterricht, every lesson names its own lines: `cites: { lgr22: [...] }`, and its `standard` is the first of them. Lgr22 states the centralt innehåll once for åk 1–3, so the year a line is taught is a planning decision, argued below from Swedish planning practice.
- **Timplan: two pass a week in each subject in åk 1–3; one NO pass and one SO pass a week in förskoleklass.** The timplan from läsåret 2024/2025 gives the lågstadiet 145 hours NO and 47 hours teknik (192 hours, 64 a year) and 200 hours SO (about 67 a year). With lessons of 50–60 minutes that is about two pass a week in each subject. The förskoleklass has no timplan; one theme pass a week each is the common weekly rhythm next to the daily mathematics and language work.
- **Same school year as the Swedish mathematics design**: 36 skolveckor; uppstart, lucia/jul week, utspridda temadagar and the last week taken off; in åk 3 two weeks in which NO and SO give way to the nationella proven in svenska and matematik. Seasons follow the real months: week 1 is mid-August, week 17 mid-December, week 18 January, week 36 mid-June.
- **Safety in every experiment and field study** is written into the page of the lesson: no tasting of berries, mushrooms or solutions, allergies checked before tasting, release every small animal, fästingkoll after the forest, flytväst and one adult per group at the water, scissors at the table, an adult handles hot water and glass.

## The year

| Subject | Grade | Teaching weeks | Pass a week | Class days | Units | Lessons | Days used |
|---|---|---|---|---|---|---|---|
| NO | Förskoleklass | 30 | 1 | 30 | 2 | 12 | 30 |
| NO | Åk 1 | 32 | 2 | 64 | 5 | 22 | 64 |
| NO | Åk 2 | 33 | 2 | 66 | 5 | 22 | 66 |
| NO | Åk 3 | 31 | 2 | 62 | 5 | 21 | 61 |
| SO | Förskoleklass | 30 | 1 | 30 | 2 | 12 | 30 |
| SO | Åk 1 | 32 | 2 | 64 | 5 | 22 | 63 |
| SO | Åk 2 | 33 | 2 | 66 | 6 | 24 | 66 |
| SO | Åk 3 | 31 | 2 | 62 | 5 | 22 | 59 |

A unit counts its lessons plus three pass for the end of the unit (review, check, project). A lesson is two pass; a field study, an experiment or an interview that needs a third pass is marked three (åk 1–3 only).

## NO

### NO förskoleklass

**1. Naturen runt oss** (6 lessons, 15 pass). Förskoleklassen börjar ute: hösten ger löv, kottar, frukter och djur att titta på och sortera, barnen lär sig tidigt att vara rädda om naturen, och när mörkret kommer samtalar gruppen om dag och natt.

- Höstpromenad: vi samlar och sorterar — Eleverna samlar löv, kottar och frön på en höstpromenad och sorterar fynden i grupper efter färg, form och vilket träd de kommer från. *[F.4.7, F.4.1; source: teacher-led; tool: Sorteringsringar]*
- Frukt och grönsaker från hösten — Eleverna känner igen frukt och grönsaker som skördas på hösten, som äpplen, päron, potatis och morötter, och sorterar dem i frukt och grönsaker. *[F.4.7; source: point:K:fruit-vegetable]*
- Djur i skogen och på bondgården — Eleverna sorterar djur i husdjur, djur på bondgården och vilda djur i skogen och berättar var djuren bor. *[F.4.7; source: point:K:animal-groups-homes]*
- Levande eller inte levande? — Eleverna sorterar saker i naturen och i klassrummet i levande och inte levande och berättar hur man kan se att något lever. *[F.4.1, F.4.7; source: point:K:living-nonliving]*
- Vi är rädda om naturen — Eleverna berättar hur man är rädd om naturen: inte bryta grenar, inte skräpa ner och inte störa djuren, och sorterar skräp i rätt kärl efter promenaden. *[F.5.3, F.4.11; source: point:K:recycling]*
- Dag och natt — Eleverna sorterar det som hör till dagen och natten, som solen, månen och stjärnorna, och berättar varför det är mörkt på morgonen i december. *[F.4.8; source: point:K:day-night]*

**2. Vi undersöker och bygger** (6 lessons, 15 pass). Efter jul undersöker förskoleklassen kroppen, snön och isen och sakerna runt omkring sig och bygger själv; på våren sår barnen frön.

- Min kropp och mina sinnen — Eleverna benämner kroppens delar, visar vilka delar som finns två av och kopplar ögon, öron, näsa, tunga och hud till vad de gör. *[F.4.1; source: point:K:human-body]*
- Mat, sömn och rörelse — Eleverna berättar vad kroppen behöver för att orka, sorterar mat vi äter varje dag och mat vi äter ibland och samtalar om sömn och lek. *[F.5.4; source: point:K:healthy-food]*
- Snö och is smälter — Eleverna gissar var snön i en burk smälter fortast, ställer burkar inne, ute och vid fönstret och berättar vad som hände med snön. *[F.4.8, F.4.1; source: teacher-led]*
- Hur fungerar det? Saker vi använder — Eleverna berättar vad saxen, dragkedjan, kranen och klädnypan är till för och visar vilken del av saken som rör sig när den används. *[F.4.9; source: new]*
- Vi bygger torn och broar — Eleverna bygger torn och broar av klossar, mjölkpaket eller papper och tejp, ritar det de byggt och berättar vad som gjorde bygget stadigt. *[F.4.10; source: teacher-led]*
- Frön gror på våren — Eleverna sår frön, vattnar och ställer dem i ljuset och berättar vad ett frö behöver för att gro och växa. *[F.4.7, F.4.1; source: point:K:plant-needs]*

### NO åk 1

**1. Hösten i naturen** (5 lessons, 14 pass). Ettan börjar med hösten utanför fönstret: årstiderna, träden, svamparna och djuren som gör sig redo för vintern.

- Årstiderna växlar — Eleverna ordnar årstiderna i ett år, beskriver vad som händer i naturen på hösten och jämför samma träd på hösten, vintern, våren och sommaren. *[NO.1-3.1.1; source: point:K:seasons]*
- Trädets delar: lövträd och barrträd — Eleverna benämner rot, stam, gren, krona och blad eller barr på ett träd och skiljer lövträd som björk och ek från barrträd som gran och tall. *[NO.1-3.1.2; source: new]*
- Vilket träd är det? Löv, frukter och kottar — Eleverna samlar löv, frukter och kottar på en höstpromenad och artbestämmer fem vanliga svenska träd med hjälp av en bildnyckel. *[NO.1-3.1.2, NO.1-3.5.1; source: teacher-led; 3 pass]*
- Svampar i skogen: titta men smaka inte — Eleverna benämner svampens hatt, skivor eller rör och fot, berättar att svampar varken är växter eller djur och vet att man aldrig smakar på en svamp man hittar. *[NO.1-3.1.2; source: new]*
- Djuren gör sig redo för vintern — Eleverna berättar hur flyttfåglar, ekorrar, igelkottar och björnar klarar vintern och sorterar djur efter om de flyttar, går i ide eller är vakna hela vintern. *[NO.1-3.1.1, NO.1-3.1.2; source: new]*

**2. Min kropp och mina sinnen** (5 lessons, 14 pass). I oktober och november vänder ettan blicken mot sig själv: kroppens delar, sinnena och vad kroppen behöver för att må bra.

- Kroppens delar — Eleverna benämner kroppens delar från huvud till fot med rätt ord och skriver orden vid en bild av en kropp. *[NO.1-3.2.1; source: point:1:body-parts]*
- Våra fem sinnen — Eleverna kopplar syn, hörsel, lukt, smak och känsel till sitt sinnesorgan och sorterar upplevelser efter vilket sinne de använder. *[NO.1-3.2.2; source: point:1:five-senses]*
- Sinnesstationer: lukta, smaka, känna och lyssna — Eleverna undersöker vid stationer vad de kan känna igen med bara ett sinne och dokumenterar på ett protokoll vilket sinne som hjälpte dem. *[NO.1-3.2.2, NO.1-3.5.1; source: teacher-led; 3 pass]*
- Rena händer och friska tänder — Eleverna tvättar händerna i rätt ordning, berättar när man ska tvätta dem och ordnar tandborstningen i före, under och efter. *[NO.1-3.2.3; source: point:1:healthy-habits]*
- Mat, sömn och rörelse — Eleverna lägger upp en lunch efter tallriksmodellen, berättar varför kroppen behöver sömn och rörelse och planerar en dag med både lek och vila. *[NO.1-3.2.3; source: new]*

**3. Vinter: is, snö och vatten** (4 lessons, 12 pass). När snön kommer undersöker ettan vattnets former: is som smälter, vatten som fryser, spår i snön och saker som flyter.

- Vatten som is, vatten och ånga — Eleverna känner igen vatten som fast is, flytande vatten och ånga och berättar vad som händer när is smälter och vatten fryser. *[NO.1-3.4.3; source: new]*
- Var smälter isbiten fortast? — Eleverna gissar var en isbit smälter fortast, lägger isbitar på olika platser i klassrummet och jämför efter en stund vilken som smält mest. *[NO.1-3.4.3, NO.1-3.5.1; source: teacher-led; 3 pass]*
- Spår i snön: vem har gått här? — Eleverna känner igen spåren efter räv, hare, rådjur, ekorre och fågel och kopplar spåret till djuret som har gått i snön. *[NO.1-3.1.2; source: new]*
- Flyter eller sjunker? — Eleverna gissar om saker flyter eller sjunker, testar i en balja och upptäcker att tunga saker inte alltid sjunker. *[NO.1-3.4.1, NO.1-3.5.1; source: point:1:sink-float]*

**4. Teknik i vardagen** (4 lessons, 12 pass). Under senvintern tittar ettan på sakerna omkring sig: vad de är till för, vad de är gjorda av och hur de har förändrats, och bygger sedan själv.

- Saker runt oss: vad är de till för? — Eleverna beskriver vad vardagsföremål som saxen, ryggsäcken och pennvässaren är till för, hur de passar människans hand och kropp och hur en sak kunde bli bättre. *[TK.1-3.1.1, TK.1-3.3.1; source: new]*
- Trä, metall, plast eller glas? — Eleverna avgör vilket material vardagsföremål är gjorda av och sorterar dem som trä, metall, plast, glas eller papper inför återvinningen. *[TK.1-3.2.3, NO.1-3.4.1; source: point:1:materials-recycling]*
- Telefonen förr och nu — Eleverna ordnar bilder av telefoner, lampor och cyklar från förr till nu och berättar hur sakerna har förändrats och varför. *[TK.1-3.1.1; source: new]*
- Vi bygger ett torn som står — Eleverna bygger ett så högt torn som möjligt av papper och tejp, ritar en skiss före och efter och berättar vad som gjorde tornet stadigt. *[TK.1-3.2.3, TK.1-3.3.4; source: teacher-led; 3 pass]*

**5. Våren: frön, blommor och djurungar** (4 lessons, 12 pass). När snön har smält följer ettan våren: de första blommorna, frön som gror och djurungar.

- Vårtecken: tussilago, blåsippa och vitsippa — Eleverna känner igen tussilago, blåsippa, vitsippa och sälgens videkissar, letar vårtecken på skolgården och vet att vissa vilda blommor är fridlysta och inte får plockas. *[NO.1-3.1.2, NO.1-3.1.1; source: new]*
- Växtens delar — Eleverna benämner rot, stjälk, blad, blomma och frö på en riktig växt och berättar vad varje del gör för växten. *[NO.1-3.1.2; source: point:1:plant-parts]*
- Vi sår och följer fröet — Eleverna sår bönor eller solrosfrön, följer i en dagbok hur rot, stjälk och blad växer fram och ordnar växtens livscykel från frö till planta. *[NO.1-3.1.1, NO.1-3.5.1; source: point:1:life-cycles; 3 pass]*
- Djurungar på våren — Eleverna parar ihop djurungar som kalv, lamm, föl och grodyngel med sina föräldrar och beskriver hur ungen liknar och skiljer sig från föräldern. *[NO.1-3.1.1; source: point:K:animal-babies]*

### NO åk 2

**1. Skogen** (5 lessons, 14 pass). Tvåan börjar i skogen medan hösten är som vackrast: skogens våningar, djuren, vem som äter vem och en fältstudie.

- Skogens våningar — Eleverna beskriver skogens våningar från marken med mossa och svamp upp till trädkronorna och placerar växter och djur på rätt våning. *[NO.1-3.1.2; source: new]*
- Djur i skogen och var de bor — Eleverna känner igen vanliga skogsdjur som älg, rådjur, räv, grävling och ekorre och berättar var de bor och vad de äter. *[NO.1-3.1.2; source: point:1:habitats-needs]*
- Däggdjur, fåglar, fiskar, groddjur och insekter — Eleverna grupperar djur i däggdjur, fåglar, fiskar, groddjur, kräldjur och insekter efter hur kroppen är täckt och hur ungarna föds. *[NO.1-3.1.2; source: point:1:animal-classes-coverings]*
- Vem äter vem? Näringskedjor i skogen — Eleverna bygger näringskedjor i skogen från växt till rovdjur, till exempel blåbär, sork och uggla, och förklarar vad pilarna betyder. *[NO.1-3.1.3; source: new]*
- Fältstudie i skogen — Eleverna genomför en fältstudie i skogen, letar efter arter med en bildnyckel och dokumenterar fynden med ord, bilder och foton. *[NO.1-3.5.1, NO.1-3.1.2; source: teacher-led; 3 pass]*

**2. Vatten och luft** (5 lessons, 15 pass). Under den regniga senhösten undersöker tvåan luft och vatten: vattnets former, avdunstning, blandningar och filtrering.

- Luft är inte ingenting — Eleverna visar med en påse, en ballong och ett glas i vatten att luft tar plats och kan kännas fast den inte syns. *[NO.1-3.4.3, NO.1-3.5.1; source: teacher-led]*
- Vattnet byter form — Eleverna beskriver smältning, stelning, avdunstning och kondensering och ordnar bilder i rätt följd från is till vatten till ånga och tillbaka. *[NO.1-3.4.3; source: new]*
- Vart tar vattnet vägen? Avdunstning — Eleverna låter saltvatten och kranvatten stå i två fat i flera dagar, mäter hur vattnet minskar och upptäcker att saltet blir kvar när vattnet avdunstar. *[NO.1-3.4.2, NO.1-3.4.3, NO.1-3.5.1; source: teacher-led; 3 pass]*
- Rent vatten: vi filtrerar — Eleverna filtrerar smutsigt vatten genom kaffefilter, sand och grus, jämför vattnet före och efter och samtalar om varför filtrerat vatten ändå inte är drickbart. *[NO.1-3.4.2, NO.1-3.5.1; source: teacher-led; 3 pass]*
- Vad löser sig i vatten? — Eleverna testar om socker, salt, sand, ris och kakao löser sig i vatten och sorterar ämnena efter vad som hände. *[NO.1-3.4.2; source: new]*

**3. Ljus och ljud** (4 lessons, 12 pass). Mitt i vintermörkret, i januari och februari, undersöker tvåan ljuset och ljudet: skuggor, speglar och reflexer, hur vi ser och hur vi hör.

- Ljus och skugga — Eleverna visar att en skugga bildas när något stoppar ljuset och undersöker hur skuggan blir större när saken kommer närmare lampan. *[NO.1-3.2.2; source: new]*
- Speglar och ljus som studsar — Eleverna låter ljus studsa i en spegel, prövar vilka material som släpper igenom ljus och förklarar varför en reflex syns i billyset. *[NO.1-3.2.2; source: new]*
- Ljudstationer: så låter det — Eleverna undersöker vid stationer att ljud uppstår när något vibrerar, bygger en burktelefon och jämför starka och svaga, höga och låga ljud. *[NO.1-3.2.2, NO.1-3.5.1; source: teacher-led; 3 pass]*
- Ögat och örat: så ser och hör vi — Eleverna benämner ögats och örats yttre delar, berättar hur ljus och ljud når in i kroppen och hur man skyddar ögon och öron. *[NO.1-3.2.1, NO.1-3.2.2; source: new]*

**4. Magneter och enkla mekanismer** (4 lessons, 13 pass). I mars och april undersöker tvåan krafter man kan känna: magneter som drar och stöter bort och mekanismer som gör arbetet lättare, och bygger ett fordon.

- Vad drar magneten till sig? — Eleverna gissar och testar vilka föremål en magnet drar till sig och sorterar dem som magnetiska eller inte magnetiska. *[NO.1-3.4.1; source: new]*
- Magnetens poler — Eleverna upptäcker att lika poler stöter bort varandra och olika poler drar till sig varandra och testar genom vilka material en magnet verkar. *[NO.1-3.4.1, NO.1-3.5.1; source: teacher-led; 3 pass]*
- Enkla mekanismer: hävstång, hjul och lutande plan — Eleverna känner igen hävstången, hjulet och axeln och det lutande planet i verktyg och leksaker och förklarar hur mekanismen gör arbetet lättare. *[TK.1-3.2.1; source: new]*
- Vi bygger ett fordon som rullar — Eleverna skissar, bygger och provkör ett fordon med hjul och axlar av återvinningsmaterial och förbättrar det efter testet. *[TK.1-3.3.2, TK.1-3.3.4, TK.1-3.2.3; source: teacher-led; 3 pass]*

**5. Smådjur och blommor på våren** (4 lessons, 12 pass). I maj och juni är tvåan ute igen: insekternas livscykler, smådjur i gräset, pollineringen och frön som sprids.

- Fjärilens livscykel — Eleverna ordnar fjärilens livscykel från ägg via larv och puppa till fjäril och berättar vilka andra djur som byter form på vägen. *[NO.1-3.1.1; source: point:2:life-cycles]*
- Smådjur i gräset: håv och lupp — Eleverna fångar smådjur i gräset med håv och burkar, tittar på dem med lupp, räknar benen och sorterar dem i insekter, spindlar och andra smådjur. *[NO.1-3.5.1, NO.1-3.1.2; source: teacher-led; 3 pass]*
- Blommor och bin: pollinering — Eleverna förklarar hur bin och humlor flyttar pollen mellan blommor och varför blommor och pollinerare behöver varandra. *[NO.1-3.1.3, NO.1-3.1.1; source: new]*
- Frön på resa — Eleverna beskriver hur frön sprids med vinden, med djur och med vatten och sorterar maskrosens frön, lönnens vingar, kardborrar och bär efter hur de sprids. *[NO.1-3.1.1; source: new]*

### NO åk 3

**1. Kroppen: organ och hälsa** (4 lessons, 12 pass). Trean börjar med människokroppen på djupet: skelettet, musklerna och organen, och vad kroppen behöver för att må bra.

- Skelettet och musklerna — Eleverna benämner några ben i skelettet som skallen, revbenen och ryggraden, berättar vad skelettet skyddar och känner hur musklerna drar när armen böjs. *[NO.1-3.2.1; source: new]*
- Hjärtat och lungorna: vi känner pulsen — Eleverna räknar sin puls i vila och efter hopp, ritar hur blodet går från hjärtat ut i kroppen och förklarar varför vi andas snabbare när vi springer. *[NO.1-3.2.1, NO.1-3.2.3, NO.1-3.5.1; source: teacher-led; 3 pass]*
- Från mun till mage: maten i kroppen — Eleverna följer maten från munnen via matstrupen och magsäcken till tarmarna och benämner organen på vägen. *[NO.1-3.2.1; source: new]*
- Må bra: mat, sömn, rörelse och vänner — Eleverna förklarar varför kost, sömn, hygien, motion och goda relationer får oss att må bra och gör en veckoplan för sin egen hälsa. *[NO.1-3.2.3; source: point:2:healthy-habits-why]*

**2. Kraft och rörelse** (4 lessons, 12 pass). Under hösten undersöker trean krafterna i lek och rörelse: tyngdkraften, balansen och friktionen när det blir halt ute.

- Tyngdkraften drar allt mot marken — Eleverna förklarar att tyngdkraften drar allt mot jordens mitt och testar att två lika stora bollar, en tung och en lätt (en golfboll och en pingisboll), som släpps samtidigt från samma höjd landar nästan samtidigt. *[NO.1-3.3.1, NO.1-3.5.1; source: teacher-led]*
- Balans och tyngdpunkt — Eleverna balanserar en linjal, en gungbräda och en balansfigur, hittar tyngdpunkten och förklarar varför en lindansare håller ut armarna. *[NO.1-3.3.1, NO.1-3.5.1; source: teacher-led; 3 pass]*
- Friktion: halt eller strävt? — Eleverna låter en kloss glida över bänkskivan, papper, sandpapper och en matta, jämför hur långt den kommer och förklarar varför man sandar när det är halt. *[NO.1-3.3.1; source: new]*
- Rampen: vad rullar längst? — Eleverna rullar en bil nerför en ramp med olika lutning, mäter hur långt den rullar och drar en slutsats av ett rättvist test. *[NO.1-3.5.1, NO.1-3.3.1; source: teacher-led]*

**3. Rymden** (4 lessons, 11 pass). De mörka vintermånaderna är rätt tid för himlen: dag och natt, månens faser, planeterna och människan i rymden.

- Jorden snurrar: dag och natt — Eleverna visar med en jordglob och en lampa att jorden snurrar runt sin axel och att det är dag där solen lyser och natt på andra sidan. *[NO.1-3.3.2; source: point:2:day-and-night]*
- Månens faser — Eleverna benämner nymåne, växande måne, fullmåne och avtagande måne och följer månen i en månadskalender. *[NO.1-3.3.2; source: point:2:moon-phases]*
- Planeterna i solsystemet — Eleverna ordnar planeterna från solen och sorterar dem i stenplaneter och gasjättar. *[NO.1-3.3.2; source: point:3:planets]*
- Människan i rymden — Eleverna berättar hur människor genom tiderna har studerat himlen, från sjöfarare som navigerade efter stjärnorna och Galileis kikare till Christer Fuglesangs resa till rymdstationen, och vad astronauter gör där. *[NO.1-3.5.2, NO.1-3.3.2; source: new]*

**4. Programmering och teknik** (4 lessons, 12 pass). Under senvintern arbetar trean med datorer och styrning: datorns delar, saker som styrs av program, egen programmering och att vara säker med el och på nätet.

- Datorns delar: in, ut och spara — Eleverna sorterar datorns delar i sådant som matar in information (tangentbord, mus, mikrofon), matar ut den (skärm, högtalare, skrivare) och lagrar den. *[TK.1-3.2.2; source: new]*
- Saker som styrs av program — Eleverna känner igen vardagsföremål som styrs av program, till exempel tvättmaskinen, trafikljuset och mobilen, och beskriver vad programmet bestämmer. *[TK.1-3.2.2, TK.1-3.1.1; source: new]*
- Vi programmerar ett trafikljus — Eleverna skriver ett program med steg och upprepning som styr ett trafikljus eller en golvrobot, testar programmet och rättar felet när det inte fungerar. *[TK.1-3.3.3, TK.1-3.3.4; source: teacher-led; tool: Kommandorälsen; 3 pass]*
- Säker med el och på nätet — Eleverna berättar hur man använder el säkert hemma, att el och vatten aldrig ska blandas, och hur man skyddar sig på nätet med lösenord och genom att fråga en vuxen. *[TK.1-3.1.2; source: new]*

**5. Vid sjön och havet** (5 lessons, 14 pass). Vårens arbetsområde går till sjön eller havsstranden: vattnets kretslopp, livet i vattnet, livscykler och en fältstudie i maj eller juni.

- Vattnets kretslopp — Eleverna beskriver vattnets kretslopp med avdunstning, kondensering, nederbörd och vatten som rinner tillbaka till sjöar och hav. *[NO.1-3.4.3; source: point:3:water-cycle]*
- Livet i sjön och vid havet — Eleverna känner igen djur och växter i en svensk sjö, som abborre, gädda, groda, trollslända och näckros, eller vid havet, som blåmussla och strandkrabba, och bygger en näringskedja i vattnet. *[NO.1-3.1.2, NO.1-3.1.3; source: new]*
- Grodan och fjärilen: två livscykler — Eleverna jämför grodans och fjärilens livscykler och sorterar påståenden som stämmer för grodan, för fjärilen eller för båda. *[NO.1-3.1.1; source: point:3:life-cycles-compare]*
- Blommans delar — Eleverna benämner kronblad, foderblad, ståndare och pistill och berättar vad varje del gör när blomman blir frö. *[NO.1-3.1.1, NO.1-3.1.2; source: point:3:flower-parts]*
- Håvning vid stranden: en fältstudie — Eleverna håvar i strandkanten, artbestämmer djuren med en bildnyckel och dokumenterar fynden med ord, bilder och foton innan djuren släpps tillbaka. *[NO.1-3.5.1, NO.1-3.1.2; source: teacher-led; 3 pass]*

## SO

### SO förskoleklass

**1. Jag, du och vi** (6 lessons, 15 pass). Förskoleklassen börjar med gruppen: vem jag är, hur vi är mot varandra, vilka regler vi behöver och att alla barn har rättigheter.

- Det här är jag — Eleverna berättar om sig själva, vad de tycker om och vad de kan, och upptäcker att kompisarna i gruppen både liknar och skiljer sig från dem. *[F.4.5; source: new]*
- Känslor och kompisar — Eleverna sätter ord på glad, ledsen, arg och rädd, berättar vad som kan få dem att känna så och vad en kompis kan göra för att hjälpa. *[F.4.5; source: teacher-led; tool: Känslokoll]*
- Bra kompisar: turas om och dela — Eleverna övar på att turas om, dela och fråga om man får vara med och samtalar om hur en bra kompis är. *[F.4.5, F.4.2; source: new]*
- Regler i leken — Eleverna förklarar varför en lek behöver regler, spelar samma lek med och utan en regel och kommer överens om två regler för gruppen. *[F.4.2; source: new]*
- Alla barn har rättigheter — Eleverna känner till att alla barn i världen har rätt att leka, gå i skolan, få mat och känna sig trygga, och att barnkonventionen skyddar de rättigheterna. *[F.4.4; source: new]*
- Vi bestämmer tillsammans — Eleverna röstar om vilken lek gruppen ska leka, räknar rösterna och samtalar om hur man löser en konflikt så att alla får säga sin mening. *[F.4.3; source: teacher-led; tool: Klassens diagram]*

**2. Min familj och min hemort** (6 lessons, 15 pass). Efter jul går förskoleklassen från familjen ut i hemorten: hur familjer ser ut, hur det var förr, vem som arbetar i närheten och hur skolan ser ut från ovan.

- Min familj — Eleverna ritar och berättar om sin familj, benämner familjemedlemmar som mamma, pappa, syskon, mormor och farfar och upptäcker att familjer ser olika ut. *[F.4.6; source: point:K:family]*
- När mormor var liten — Eleverna jämför leksaker, kläder och skola förr och nu på bilder och med saker hemifrån och berättar vad som har förändrats. *[F.4.6, F.4.1; source: new]*
- Vem arbetar på hemorten? — Eleverna känner igen yrken i närheten, som busschaufför, sjuksköterska, brandman och kassörska, och vad de använder i sitt arbete. *[F.4.6; source: point:K:community-helpers]*
- Vi tar oss fram: buss, båt och flyg — Eleverna sorterar fordon efter om de färdas på land, på vatten eller i luften och berättar hur de själva tar sig till skolan. *[F.4.6, F.4.11; source: point:K:transport-flying]*
- Vår skola sedd ovanifrån — Eleverna jämför saker sedda från sidan och ovanifrån och lägger en enkel karta över klassrummet eller skolgården med klossar och bilder. *[F.4.6, F.4.1; source: point:K:birds-eye-view]*
- Behöver jag det eller vill jag ha det? — Eleverna skiljer på saker man behöver och saker man vill ha och samtalar om hur man kan laga, låna och byta i stället för att köpa nytt. *[F.4.11, F.4.5; source: point:K:wants-needs]*

### SO åk 1

**1. Vi i klassen** (5 lessons, 14 pass). Ettan börjar med klassen: vem vi är, hur vi vill ha det, hur vi bestämmer tillsammans och att min kropp är min.

- Det här är jag och min klass — Eleverna presenterar sig för klassen, berättar vad som är viktigt för dem och samtalar om vad som gör en god kamrat. *[SO.1-3.1.3; source: new]*
- Våra klassregler — Eleverna förklarar varför en klass behöver regler, föreslår regler för klassrummet, rasten och chatten och skriver klassens regler tillsammans. *[SO.1-3.1.4; source: teacher-led]*
- Klassråd: vi röstar — Eleverna håller ett klassråd med ordförande och sekreterare, säger sin åsikt, röstar om ett förslag och räknar ut vad majoriteten bestämde. *[SO.1-3.3.9; source: teacher-led; tool: Klassens diagram; 3 pass]*
- Bli sams igen — Eleverna övar i rollspel på att lösa en konflikt i tre steg: stanna, säg hur du känner, hitta en lösning som båda kan leva med. *[SO.1-3.1.3, SO.1-3.1.4; source: new]*
- Min kropp är min — Eleverna vet att deras kropp är deras egen, att de får säga nej till beröring de inte vill ha och att de ska berätta för en vuxen de litar på. *[SO.1-3.3.8, SO.1-3.1.3; source: new]*

**2. Högtider och traditioner** (4 lessons, 11 pass). Från oktober fram till jul lär sig ettan om högtider i klassens egna familjer och i kristendom, islam och judendom, och avslutar med advent, lucia och julen.

- Våra familjers högtider — Eleverna berättar om en högtid som deras familj firar, intervjuar en vuxen hemma och visar klassen en sak eller bild som hör till högtiden. *[SO.1-3.3.7, SO.1-3.4.1; source: teacher-led]*
- Id och chanukka — Eleverna berättar hur id al-fitr firas efter ramadan och hur chanukka firas med ljusstaken i åtta dagar och jämför ljuset och festen i de tre högtiderna. *[SO.1-3.3.7; source: new]*
- Advent och lucia — Eleverna berättar vad advent och lucia är, hur de firas i Sverige och vilka symboler som hör till, som adventsljusstaken, lussekatten och luciakronan. *[SO.1-3.3.7; source: new]*
- Julen: berättelsen om Jesus födelse — Eleverna återberättar julevangeliet i ordning, med Maria, Josef, stallet, herdarna och de vise männen, och förklarar varför julen är en kristen högtid. *[SO.1-3.3.7; source: new]*

**3. Trafiken och skolvägen** (4 lessons, 12 pass). Mitt i vintermörkret, i december och januari, lär sig ettan att ta sig säkert till skolan: trafikljuset, trafikmärkena, sin egen skolväg och reflexen.

- Trafikljuset och övergångsstället — Eleverna läser trafikljuset och gubben för gående och går över gatan i rätt ordning: stanna, titta åt båda hållen, lyssna och gå när det är fritt. *[SO.1-3.1.5; source: point:K:road-safety]*
- Trafikmärken på vägen — Eleverna känner igen vanliga trafikmärken som övergångsställe, cykelbana och gångbana och förklarar vad de betyder för den som går och cyklar. *[SO.1-3.1.5; source: point:1:road-signs]*
- Min skolväg: en karta i huvudet — Eleverna går skolvägen med klassen, ritar en karta över sin egen skolväg med farliga och trygga platser och berättar hur de tar sig till skolan. *[SO.1-3.4.3, SO.1-3.1.5; source: teacher-led; 3 pass]*
- Reflexen: syns du i mörkret? — Eleverna undersöker i ett mörkt rum med en ficklampa hur mycket tidigare en reflex syns än mörka kläder och förklarar varför man bär reflex när det är mörkt. *[SO.1-3.1.5; source: new]*

**4. Min familj förr och nu** (5 lessons, 14 pass). Under vintern vänder ettan blicken bakåt: familjens generationer, hur barn levde förr och tiden på en tidslinje.

- Mitt släktträd — Eleverna ordnar tre generationer från äldst till yngst, fyller i ett släktträd med sig själva, föräldrar och mor- och farföräldrar och använder orden mormor, farfar och syskon. *[SO.1-3.4.4, SO.1-3.1.2; source: point:1:family-generations]*
- Familjer ser olika ut — Eleverna samtalar om att familjer ser olika ut, med en eller två föräldrar, bonussyskon, två mammor eller två pappor, och att alla familjer är lika mycket värda. *[SO.1-3.1.3, SO.1-3.3.8; source: new]*
- Fråga någon som är äldre — Eleverna intervjuar en mor- eller farförälder eller en annan äldre person om hur det var att gå i skolan och leka förr och berättar för klassen vad de fick veta. *[SO.1-3.1.2, SO.1-3.4.1; source: teacher-led; 3 pass]*
- Barnen i Bullerbyn: livet förr — Eleverna lyssnar på kapitel ur Barnen i Bullerbyn och jämför barnens vardag förr med sin egen: skola, lek, mat, arbete och hur man tog sig fram. *[SO.1-3.1.2; source: new]*
- Min tidslinje — Eleverna gör en tidslinje över sitt eget liv från födseln till i dag och använder orden förr, nu och framtid. *[SO.1-3.4.4; source: new]*

**5. Närområdet och yrken** (4 lessons, 12 pass). På våren går ettan ut i närområdet: kartan, en upptäcktsfärd, yrkena i närheten och hur vi är rädda om platsen där vi bor.

- Kartan: skolan ovanifrån — Eleverna känner igen skolan och skolgården på en karta och ett flygfoto, hittar sin plats på kartan och förklarar varför en karta är ritad ovanifrån. *[SO.1-3.4.2, SO.1-3.4.3; source: new]*
- Upptäcktsfärd i närområdet — Eleverna går på en upptäcktsfärd i närområdet, prickar av natur och byggnader, fotograferar och berättar vad platserna används till. *[SO.1-3.2.1, SO.1-3.4.1, SO.1-3.2.2; source: teacher-led; 3 pass]*
- Yrken i närområdet — Eleverna intervjuar eller besöker någon som arbetar i närområdet och berättar vad yrket går ut på, vilka verktyg som behövs och varför arbetet är viktigt. *[SO.1-3.2.5; source: new]*
- Vi är rädda om närområdet — Eleverna plockar skräp på skolgården, sorterar det och samtalar om hur trafik, skräp och onödiga inköp påverkar miljön där de bor. *[SO.1-3.3.1; source: new]*

### SO åk 2

**1. Demokrati och barnkonventionen** (4 lessons, 11 pass). Tvåan börjar med att bestämma tillsammans: klassråd och elevråd, majoriteten och minoriteten, och barnets rättigheter.

- Klassråd och elevråd — Eleverna förbereder ett klassråd, väljer representanter till elevrådet och följer ett förslag från klassen hela vägen till ett beslut. *[SO.1-3.3.9; source: teacher-led]*
- Majoriteten bestämmer — och de andra då? — Eleverna förklarar vad majoritetsprincipen och yttrandefrihet betyder i klassen och samtalar om hur de som röstade annorlunda ska bli lyssnade på. *[SO.1-3.3.9, SO.1-3.1.3; source: new; tool: Klassens diagram]*
- Barnkonventionen — Eleverna känner till några av barnets rättigheter i barnkonventionen, att den är lag i Sverige och att vuxna har ansvar för att barnens rättigheter följs. *[SO.1-3.3.8; source: new]*
- Alla människors lika värde — Eleverna samtalar om att alla människor är lika mycket värda oavsett var de kommer ifrån, hur de ser ut eller vad de tror på, och hur man säger ifrån när någon blir illa behandlad. *[SO.1-3.3.8, SO.1-3.1.3; source: new]*

**2. Sverige på kartan** (4 lessons, 11 pass). På hösten lär sig tvåan att läsa kartor: väderstrecken, kartans tecken, Sverige med sina landskap och städer och hela jorden på globen.

- Väderstrecken — Eleverna benämner norr, söder, öster och väster, hittar väderstrecken på skolgården och använder dem för att beskriva vägen på en karta. *[SO.1-3.4.2; source: point:2:cardinal-directions]*
- Kartans tecken och skala — Eleverna läser kartans teckenförklaring, hittar platser med hjälp av tecknen och jämför hur stor en sak är på kartan och i verkligheten. *[SO.1-3.4.2; source: new]*
- Sverige på kartan — Eleverna hittar Sverige, grannländerna, de största sjöarna, fjällen och några städer på kartan, och sin egen hemort. *[SO.1-3.3.3, SO.1-3.4.2; source: new]*
- Jordgloben och världskartan — Eleverna jämför jordgloben med en världskarta, hittar land och hav och de sju världsdelarna och visar var Sverige ligger. *[SO.1-3.4.2, SO.1-3.3.3; source: point:2:continents]*

**3. Religionernas berättelser och högtider** (4 lessons, 11 pass). Under senhösten, fram till jul, lär sig tvåan berättelser och symboler i kristendom, islam och judendom och besöker kyrkan på hemorten.

- Berättelser ur Bibeln — Eleverna återberättar några berättelser ur Bibeln, som skapelsen, Noas ark och den förlorade sonen, och samtalar om vad berättelserna vill säga. *[SO.1-3.3.7; source: new]*
- Islam: moskén, ramadan och id — Eleverna berättar om några symboler och högtider i islam, som moskén, Koranen, ramadan och id al-fitr, och om berättelsen om profeten Muhammed. *[SO.1-3.3.7; source: new]*
- Judendomen: synagogan, sabbaten och pesach — Eleverna berättar om några symboler och högtider i judendomen, som synagogan, Toran, sabbaten och pesach, och berättelsen om Mose. *[SO.1-3.3.7; source: new]*
- Kyrkan på hemorten förr i tiden — Eleverna besöker kyrkan på hemorten, ser hur kyrkan och prästen en gång bestämde över skolan och söndagarna och jämför med hur det är i dag. *[SO.1-3.2.3, SO.1-3.2.2; source: teacher-led]*

**4. Hemortens historia** (4 lessons, 11 pass). Under vintern tar tvåan reda på hur det var på hemorten förr: gamla bilder och föremål, byggnader som berättar och den egna släkten.

- Hur såg det ut här förr? — Eleverna jämför gamla fotografier av hemorten med hur samma plats ser ut i dag och berättar vad som har förändrats och vad som är kvar. *[SO.1-3.2.2; source: teacher-led]*
- Gamla föremål berättar — Eleverna undersöker gamla vardagsföremål som en tvättbräda, en mjölkkanna och en griffeltavla, gissar vad de användes till och vad de berättar om livet förr. *[SO.1-3.2.2, SO.1-3.4.1; source: new]*
- Gamla bilder som källa — Eleverna ställer frågor till en gammal bild, skiljer det bilden visar från det de gissar och samtalar om vad man kan lita på i en källa. *[SO.1-3.4.1, SO.1-3.2.2; source: new]*
- Släktforskning i liten skala — Eleverna tar reda på hur de är släkt med kusiner, fastrar och morbröder, löser släktgåtor och ritar sin släkt så långt de kan med hjälp av en vuxen hemma. *[SO.1-3.1.2, SO.1-3.4.4; source: point:2:family-relationships]*

**5. Pengar och arbete** (4 lessons, 11 pass). Under våren undersöker tvåan pengar och arbete: hur man betalade förr och nu, vad saker kostar, varför vuxna arbetar och hur man sparar.

- Pengar förr och nu — Eleverna berättar hur människor bytte varor innan det fanns pengar och jämför mynt, sedlar, kort och betalning med mobilen. *[SO.1-3.3.10; source: new]*
- Vad kostar det? — Eleverna jämför priser på vanliga varor och tjänster, betalar med låtsaspengar i klassens affär och räknar ut om pengarna räcker. *[SO.1-3.3.10; source: new; tool: Pengamattan]*
- Arbete och lön — Eleverna berättar varför vuxna arbetar, att man får lön för sitt arbete och att en del av lönen går till skatt som betalar skola, sjukvård och vägar. *[SO.1-3.2.5, SO.1-3.3.10; source: new]*
- Spara till något — Eleverna gör en sparplan för något de vill ha, räknar hur många veckor det tar och samtalar om skillnaden mellan att spara och att handla direkt. *[SO.1-3.3.10; source: new]*

**6. Allemansrätten och landskapet** (4 lessons, 11 pass). Under våren och försommaren är tvåan ute: allemansrätten, natur- och kulturlandskapet runt skolan, spåren av istiden och var maten kommer ifrån.

- Allemansrätten: inte störa, inte förstöra — Eleverna förklarar vad allemansrätten tillåter och inte tillåter, till exempel att plocka blåbär men inte bryta levande grenar, och varför den gäller alla. *[SO.1-3.1.4, SO.1-3.2.1; source: new]*
- Natur- och kulturlandskapet runt skolan — Eleverna skiljer naturlandskap som skog, berg och sjö från kulturlandskap som åkrar, vägar och stenmurar och prickar av båda sorterna runt skolan. *[SO.1-3.2.1; source: teacher-led]*
- Spår av istiden — Eleverna berättar att Sverige var täckt av is för länge sedan och letar efter spår av isen, som flyttblock, rundade berghällar och åsar, i närområdet. *[SO.1-3.2.1; source: new]*
- Varifrån kommer maten? — Eleverna tar reda på var maten de äter kommer ifrån, vad som odlas i Sverige och vad som fraktas långt, och hur val av mat påverkar miljön. *[SO.1-3.3.1, SO.1-3.3.2; source: new]*

### SO åk 3

**1. Stenåldern** (4 lessons, 11 pass). Trean börjar med människans äldsta historia: de första människorna, istidens slut när Norden befolkas, jägare och samlare och de första bönderna.

- De första människorna — Eleverna berättar att människan uppstod i Afrika och vandrade ut över jorden och att de första människorna levde av jakt, fiske och samlande. *[SO.1-3.3.4; source: new]*
- Istiden tar slut och Norden befolkas — Eleverna förklarar hur isen smälte och hur de första människorna kom till Norden för ungefär 13 000 år sedan och följde renarna norrut. *[SO.1-3.3.5, SO.1-3.2.1; source: new]*
- Från jägare till bönder — Eleverna jämför livet som jägare och samlare med livet som bönder på stenåldern: boplatsen, maten, verktygen och djuren. *[SO.1-3.3.4, SO.1-3.3.5; source: new]*
- Tidslinjen: hundratals och tusentals år — Eleverna placerar händelser på en tidslinje med hundratals och tusentals år och använder orden dåtid, nutid och framtid och före och efter Kristus. *[SO.1-3.4.4; source: new]*

**2. Brons- och järnålder** (5 lessons, 13 pass). Under hösten fortsätter trean genom forntiden till bronsålderns hällristningar och järnålderns runor och vikingar, och läser berättelser ur nordisk och antik mytologi och samisk religion.

- Bronsåldern: brons och hällristningar — Eleverna berättar hur brons tillverkades och handlades, tolkar hällristningar av skepp, solhjul och människor och vad de kan berätta om livet då. *[SO.1-3.3.5; source: new]*
- Järnåldern: gårdar och runor — Eleverna beskriver livet på en järnåldersgård och skriver sitt namn med runor från den yngre futharken. *[SO.1-3.3.5; source: new]*
- Vikingarna — Eleverna berättar om vikingarnas resor, handel och vardag och skiljer det vi vet från fynd och runstenar från det som är myter om vikingarna. *[SO.1-3.3.5, SO.1-3.4.1; source: new]*
- Nordisk och antik mytologi — Eleverna lyssnar på berättelser om Tor, Oden och Frej och ur den grekiska mytologin och jämför hur gudarna förklarar naturen. *[SO.1-3.3.6; source: new]*
- Samiska berättelser och samisk religion — Eleverna lyssnar på samiska berättelser, känner till att samerna är ett urfolk i Sverige och berättar om trumman, de heliga platserna och respekten för naturen. *[SO.1-3.3.6, SO.1-3.1.3; source: new]*

**3. Trygghet i samhället** (5 lessons, 13 pass). I december och januari lär sig trean hur samhället skyddar oss: sjukvård, räddningstjänst och polis, att ringa 112, vad man gör om det brinner och hur man är trygg och kritisk på nätet.

- Samhällets viktiga funktioner — Eleverna berättar vad sjukvården, räddningstjänsten, polisen och skolan gör, vem som betalar för dem och vart man vänder sig när man behöver hjälp. *[SO.1-3.2.4; source: new]*
- Ring 112 — Eleverna vet när man ringer 112, övar på att säga vad som har hänt, var man är och hur många som behöver hjälp, och lär sig enkel första hjälp. *[SO.1-3.2.4; source: new]*
- Om det brinner — Eleverna tränar skolans utrymning, ritar sin egen utrymningsväg hemma och vet varför brandvarnaren är viktig och var man samlas. *[SO.1-3.2.4; source: teacher-led]*
- Trygg på nätet — Eleverna samtalar om regler i digitala miljöer, som att inte dela lösenord eller bilder på andra, att tänka på hur man skriver och att berätta för en vuxen när något känns fel. *[SO.1-3.1.4; source: new]*
- Kan man lita på det? — Eleverna jämför information om samma sak från en uppslagsbok, en reklam och ett inlägg på nätet och samtalar om vilken källa man kan lita på och varför. *[SO.1-3.4.1, SO.1-3.1.4; source: new]*

**4. Världen och människor som flyttar** (4 lessons, 11 pass). Under senvintern vidgar trean blicken mot världen: världsdelar och hav, platser som betyder något, människor som flyttar, var människor bor och nyheter.

- Världsdelar och världshav — Eleverna hittar de sju världsdelarna och de fem världshaven på en världskarta och på globen och placerar länder som betyder något för klassen. *[SO.1-3.3.3; source: point:3:continents-oceans]*
- Människor flyttar — Eleverna samtalar om varför människor flyttar inom ett land och mellan länder, till exempel för arbete, kärlek eller för att fly krig, och vad flytten kan betyda för dem. *[SO.1-3.1.1, SO.1-3.3.3; source: new]*
- Var bor människorna? — Eleverna förklarar med en befolkningskarta varför många bor vid kusten och i söder och få i fjällen, och hur mark, vatten och klimat påverkar var människor bygger. *[SO.1-3.3.2; source: new]*
- Nyheter för barn — Eleverna tittar på eller läser nyheter för barn, samtalar om en aktuell samhällsfråga och skriver en egen kort nyhet från skolan. *[SO.1-3.3.11, SO.1-3.4.1; source: teacher-led]*

**5. Hållbar framtid** (4 lessons, 11 pass). Läsårets sista arbetsområde knyter ihop: energi, mat, trafik och miljö, och klassen gör en plan för en hållbar skola.

- Energi hemma och i skolan — Eleverna tar reda på var energin kommer ifrån, som vattenkraft, vindkraft och sol, och hur man sparar el och varmvatten hemma och i skolan. *[SO.1-3.3.1; source: new]*
- Maten vi äter och miljön — Eleverna samtalar om hur mat som odlas nära, mat i säsong och mindre matsvinn kan vara bättre för miljön och mäter skolans matsvinn under en vecka. *[SO.1-3.3.1; source: teacher-led]*
- Cykla säkert — Eleverna går igenom en trafiksäker cykel, tränar att ge tecken med armen och att se sig om och samtalar om varför cykeln är bra för miljön. *[SO.1-3.1.5, SO.1-3.3.1; source: new]*
- Vi gör en miljöplan för klassen — Eleverna väljer tre saker klassen kan göra för miljön, gör en plan och följer upp efter två veckor vad som fungerade. *[SO.1-3.3.1, SO.1-3.3.9; source: teacher-led]*

## Why each unit stands where it stands

Lgr22 gives one list for åk 1–3, so the year of a line comes from Swedish planning practice, not from the syllabus. What I could verify, and what the design follows:

- **Forntiden in åk 3 (stenålder, bronsålder, järnålder, vikingatid).** Malmö stad, Pedagogisk Inspiration: «Pedagogisk Planering Forntiden åk 2–3» (history with the centralt innehåll människans uppkomst, jakt och samlande, jordbruket, sten-, brons- och järnålder, spår i naturen, tidslinjer). The design puts it at the start of åk 3, after hemortens historia and the timeline of åk 1–2, so the tidslinje with hundreds and thousands of years comes when the children count to 1000 in mathematics (åk 3).
- **Artkunskap, träd, svampar, fåglar in the autumn of åk 1.** Malmö stad: «PP Artkunskap – träd i närområdet» (biologi åk 1–3), «PP Fåglar åk 1», «PP Näringskedjor» (biologi åk 1–3); Bioresurs (Uppsala universitet), «Svampar i vår närmiljö»: hösten is the time to go out and look at fungi; Skogen i skolan, «Höstbingo» for förskola and åk 1–3. Hence trees, fungi and animals preparing for winter in the first autumn, the forest with food chains in the autumn of åk 2, the lake in the spring of åk 3.
- **Hösten first, the body before Christmas, snow and ice in January, the spring flowers in April–May** — the yearly order of Swedish lågstadium NO themes (Året runt i naturen): what is outside the window is taught when it is there. Sowing and djurungar in May; small animals with håv and lupp in May–June of åk 2; håvning at the shore last in åk 3, when the water is warm enough.
- **Traffic in the dark months** (åk 1 December–January): reflexen and the skolväg in mörkret is when it matters; road signs follow the traffic light the förskoleklass already knows. Cycling (åk 3) is in May, on the schoolyard.
- **Högtider from October to Christmas in åk 1, the religions with their stories in åk 2, Kyrkan på hemorten förr in åk 2**, Nordic and antique mythology and Samish religion with forntiden in åk 3: religion follows the calendar in åk 1 (advent, lucia, jul), then deepens to stories and symbols, then meets the history it belongs to.
- **Karta**: the förskoleklass looks from above (K-377), åk 1 draws its own skolväg as a mental map and reads the school from above, åk 2 learns väderstreck, kartans tecken and Sverige på kartan, åk 3 världsdelar och världshav — the usual widening from the classroom to the world.
- **Teknik**: åk 1 everyday objects, materials and a paper tower; åk 2 mechanisms and a rolling vehicle (TK.1-3.3.2 egna konstruktioner med enkla mekanismer); åk 3 the computer, things steered by programs and programming (TK.1-3.2.2, 3.3.3), when the children read and write well enough for step-by-step programs.
- What I could **not** verify: the chapter order of the 1–3 books of the big series (PULS NO/SO, Koll på, Upptäck); bookshop and publisher pages gave no tables of contents. The placements above rest on the municipal pedagogical plannings and the yearly rhythm, and a Swedish teacher reviewer should confirm them before the units are written (step 2).

## Curriculum coverage

| Curriculum | Lines | Cited | Lines left out |
|---|---|---|---|
| Lgr22 biologi, fysik och kemi åk 1–3 (`lgr22-no`) | 13 | 13 | 0 |
| Lgr22 teknik åk 1–3 (`lgr22-teknik`) | 9 | 9 | 0 |
| Lgr22 SO åk 1–3 (`lgr22-so`) | 25 | 25 | 0 |
| Lgr22 förskoleklass, del 3 (F.4 and F.5) | 15 | 13 | F.5.1, F.5.2 (lek and idrott: outside NO and SO) |

Every åk 1–3 line of the three subjects and every F.4 line is cited; no `notCovered` is needed. Gate D11 (new in this step) holds this: every line a subject owns is cited in its band or stands in `notCovered` with a reason. Where each line is taught:

- NO.1-3.1.1 (Årstidsväxlingar i naturen. Några djurs och växters livscykler och anpassningar till olika …): åk 1, åk 2, åk 3
- NO.1-3.1.2 (Djur, växter och svampar i närmiljön, hur de kan grupperas samt namn på några vanligt före …): åk 1, åk 2, åk 3
- NO.1-3.1.3 (Enkla näringskedjor som beskriver samband mellan organismer i ekosystem.): åk 2, åk 3
- NO.1-3.2.1 (Några av människans organ, deras namn och översiktliga funktion.): åk 1, åk 2, åk 3
- NO.1-3.2.2 (Människans upplevelser av ljus, ljud, värme, smak och doft med hjälp av olika sinnen.): åk 1, åk 2
- NO.1-3.2.3 (Betydelsen av kost, sömn, hygien, motion och sociala relationer för att må bra.): åk 1, åk 3
- NO.1-3.3.1 (Tyngdkraft, tyngdpunkt, jämvikt, balans och friktion som kan upplevas och observeras vid l …): åk 3
- NO.1-3.3.2 (Solsystemets himlakroppar och deras rörelser. Människan i rymden.): åk 3
- NO.1-3.4.1 (Hur material kan sorteras efter några egenskaper, till exempel utseende, om de är magnetis …): åk 1, åk 2
- NO.1-3.4.2 (Några blandningar och hur de kan delas upp i sina olika beståndsdelar, till exempel genom …): åk 2
- NO.1-3.4.3 (Vattnets olika former: fast, flytande och gas. Avdunstning, kokning, kondensering, smältni …): åk 1, åk 2, åk 3
- NO.1-3.5.1 (Enkla fältstudier, observationer och experiment. Utförande och dokumentation av undersökni …): åk 1, åk 2, åk 3
- NO.1-3.5.2 (Några berättelser om hur naturvetenskaplig kunskap vuxit fram.): åk 3
- TK.1-3.1.1 (Några föremål och något tekniskt system i elevernas vardag, hur de är anpassade efter männ …): åk 1, åk 3
- TK.1-3.1.2 (Säkerhet vid elevernas användning av teknik, till exempel elektricitet och olika tjänster …): åk 3
- TK.1-3.2.1 (Hur några föremål i elevernas vardag används och fungerar. Enkla mekanismer, till exempel …): åk 2
- TK.1-3.2.2 (Vad datorer används till och deras delar för inmatning, utmatning och lagring av informati …): åk 3
- TK.1-3.2.3 (Material för konstruktionsarbete. Materialens egenskaper och hur materialen benämns och ka …): åk 1, åk 2
- TK.1-3.3.1 (Undersökande av hur några föremål i elevernas vardag är utformade och hur deras funktion k …): åk 1
- TK.1-3.3.2 (Egna konstruktioner där man använder enkla mekanismer.): åk 2
- TK.1-3.3.3 (Styrning av föremål med programmering.): åk 3
- TK.1-3.3.4 (Dokumentation av tekniska lösningar: skisser, bilder, ord samt enkla fysiska och digitala …): åk 1, åk 2, åk 3
- SO.1-3.1.1 (Migration inom ett land och mellan länder. Vad detta kan ha för orsaker och få för konsekv …): åk 3
- SO.1-3.1.2 (Skildringar av människors levnadsvillkor förr i tiden, till exempel i barnlitteratur, sång …): åk 1, åk 2
- SO.1-3.1.3 (Samtal om och reflektion över moraliska frågor och livsfrågor med betydelse för eleven, ti …): åk 1, åk 2, åk 3
- SO.1-3.1.4 (Samtal om och reflektion över normer och regler i elevens livsmiljöer, däribland i skolan …): åk 1, åk 2, åk 3
- SO.1-3.1.5 (Trafikregler och hur man beter sig i trafiken på ett säkert sätt.): åk 1, åk 3
- SO.1-3.2.1 (Några utmärkande drag i närområdets natur- och kulturlandskap. Spår av den senaste istiden …): åk 1, åk 2, åk 3
- SO.1-3.2.2 (Hemortens historia och vad närområdets platser, byggnader och vardagliga föremål kan berät …): åk 1, åk 2
- SO.1-3.2.3 (Kristendomens roll i skolan och på hemorten förr i tiden.): åk 2
- SO.1-3.2.4 (Centrala samhällsfunktioner, till exempel sjukvård, räddningstjänst och skola.): åk 3
- SO.1-3.2.5 (Yrken och verksamheter i närområdet.): åk 1, åk 2
- SO.1-3.3.1 (Miljöfrågor utifrån elevens vardag, till exempel frågor om trafik, energi och livsmedel.): åk 1, åk 2, åk 3
- SO.1-3.3.2 (Rumsliga förutsättningar i natur och miljö för befolkning och bebyggelse, till exempel mar …): åk 2, åk 3
- SO.1-3.3.3 (Namn och läge på världsdelarna och världshaven samt på länder och platser som är betydelse …): åk 2, åk 3
- SO.1-3.3.4 (Människans uppkomst, vandringar, samlande och jakt samt förändrade levnadsvillkor i samban …): åk 3
- SO.1-3.3.5 (Norden befolkas. Människors levnadsvillkor under nordisk stenålder, bronsålder och järnåld …): åk 3
- SO.1-3.3.6 (Berättelser i antik och nordisk mytologi samt i samisk religion.): åk 3
- SO.1-3.3.7 (Några högtider, symboler och berättelser inom kristendom, islam och judendom. Några berätt …): åk 1, åk 2
- SO.1-3.3.8 (Mänskliga rättigheter inklusive alla människors lika värde och barnets rättigheter i enlig …): åk 1, åk 2
- SO.1-3.3.9 (Grundläggande demokratiska principer. Vad åsikts- och yttrandefrihet samt majoritetsprinci …): åk 1, åk 2, åk 3
- SO.1-3.3.10 (Pengars användning och värde. Olika exempel på betalningsformer och vad några vanliga varo …): åk 2
- SO.1-3.3.11 (Aktuella samhällsfrågor i olika medier.): åk 3
- SO.1-3.4.1 (Metoder för att söka information, till exempel textläsning, intervjuer och observationer. …): åk 1, åk 2, åk 3
- SO.1-3.4.2 (Jordgloben, analoga och digitala kartor samt storleksrelationer och väderstreck.): åk 1, åk 2
- SO.1-3.4.3 (Mentala kartor, till exempel över närområdet, skolvägar eller andra platser som är betydel …): åk 1
- SO.1-3.4.4 (Tidslinjer och tidsbegreppen dåtid, nutid och framtid.): åk 1, åk 2, åk 3
- F.4.1 (Olika sätt att utforska företeelser och samband i natur, teknik och samhälle, till exempel …): förskoleklass NO and SO
- F.4.2 (Normer och regler i elevernas vardag, till exempel i lekar och spel, och varför regler kan …): förskoleklass SO
- F.4.3 (Demokratiska värderingar och principer, i sammanhang som är bekanta för eleverna. Hur geme …): förskoleklass SO
- F.4.4 (Barnets rättigheter i enlighet med konventionen om barnets rättigheter (barnkonventionen). …): förskoleklass SO
- F.4.5 (Livsfrågor med betydelse för eleven, till exempel kamratskap, rättvisa och könsroller. …): förskoleklass SO
- F.4.6 (Naturen och människors levnadsvillkor på hemorten och andra platser under olika tider, uti …): förskoleklass SO
- F.4.7 (Sortering och gruppering av växter och djur samt namn på några vanligt förekommande arter. …): förskoleklass NO
- F.4.8 (Kemiska och fysikaliska fenomen som är bekanta för eleverna, till exempel övergång från is …): förskoleklass NO
- F.4.9 (Några vanliga tekniska lösningar i elevernas vardag, hur de är uppbyggda, fungerar och sku …): förskoleklass NO
- F.4.10 (Byggande och konstruktion med hjälp av olika material, redskap och tekniker. …): förskoleklass NO
- F.4.11 (Hur människors olika val i vardagen kan bidra till en hållbar utveckling. …): förskoleklass NO and SO
- F.5.3 (Säkerhet och hänsyn till miljö och andra människor vid vistelse i olika naturmiljöer. …): förskoleklass NO
- F.5.4 (Kost, sömn och fysisk aktivitet och hur de påverkar hälsa och välbefinnande. …): förskoleklass NO

The Swedish topics the brief names, all in the design: allemansrätten (F NO, åk 2 SO), årstider and fenologi (F NO, åk 1 NO: hösten, vårtecken), svenska växter och djur (åk 1 träd, svampar, vårblommor, spår i snön; åk 2 skogen, smådjur), skogen (åk 2 NO), sjön och havet (åk 3 NO), vatten och luft (åk 1 and åk 2 NO), ljus and ljud (åk 2 NO), magneter (åk 2 NO), enkla maskiner och konstruktioner (åk 1 torn, åk 2 mekanismer och fordon), material (åk 1 NO), kroppen och sinnena (F, åk 1, åk 3 NO), trafik och skolvägen (åk 1 SO, åk 3 cykeln), 112 (åk 3 SO), närområdet och kartor (F, åk 1, åk 2 SO), Sverige på kartan (åk 2 SO), förr och nu (F, åk 1, åk 2 SO), släktforskning i liten skala (åk 1 släktträd, åk 2 SO), högtider i olika religioner (åk 1 and åk 2 SO), demokrati i klassen (F, åk 1, åk 2 SO), barnkonventionen (F, åk 2 SO), pengar och arbete (åk 2 SO), hållbar utveckling (F NO, åk 1 and åk 3 SO).

## Worksheet types

NO has 77 lessons (27 on a teaching point with a published Swedish page, 29 `new`, 21 `teacher-led`); SO has 80 (12 on a point, 52 `new`, 16 `teacher-led`). 53 of the 157 lessons already have at least one published Swedish page. Every lesson of the German Sachunterricht types G1-751…768, G2-676…702 and G3-708…736 and of the English science, social studies and health types was checked against the Swedish lessons; the ones that fit are named per lesson in the match files.

### Reused as they are: 92 types published in Swedish

G1-201 Sortera djuren · G1-202 Var bor djuren? · G1-204 Sjunker eller flyter? · G1-205 Djurens kroppshölje · G1-206 Vad djuren äter · G1-356 Kroppens delar: skriv ordet · G1-357 Våra sinnen: sortera efter sinne · G1-358 Våra sinnen: vilket sinne använder du? · G1-359 Våra sinnen: vilken bild passar inte in? · G1-360 Sinnesorganen: skriv ordet för sinnet · G1-361 Våra sinnen: jag hör ... · G1-364 Källsortering: vad är det gjort av? · G1-365 Källsortering: tre saker jag lämnar till återvinning · G1-376 Växtens delar · G1-377 Fjärilens livscykel: från ägg till fjäril · G1-378 Solen, Jorden och Månen · G1-379 Kartkunskap: läs teckenförklaringen · G1-384 Trafikmärken för barn och vad de betyder · G1-385 Generationer i släkten: från äldst till yngst · G1-386 Släktträd: läs ledtrådarna · G1-387 Släktträd: mall att fylla i själv · G1-388 Från frö till växt · G1-389 Grodans livscykel: klipp och klistra · G1-390 Vad kommer sedan? Fjäril, groda och nyckelpiga · G1-391 Månens faser i rätt ordning · G1-398 Djurens livsmiljöer: skog, äng, sjö och hav · G1-399 Flyta eller sjunka? Gissa och testa i ett experiment · G1-403 Borsta tänderna: före, under och efter · G1-404 Stoppa bakterierna: vad hindrar dem från att spridas? · G1-405 Veckoschema för goda vanor · G1-406 Livsmiljöer: vilket djur bor inte här? · G1-407 Vad behöver djuren? Mat och ett hem · G1-408 Tungt eller lätt? Titta på vågen: flyter eller sjunker det? · G2-348 Källsortering: vilken sak är gjord av annat material? · G2-362 Släktgåtor: mormor, farfar, moster eller farbror? · G2-364 Växtens delar och vad de gör · G2-365 Fjärilens livscykel: skriv namnen på stadierna · G2-366 Metamorfos: vilket djur blir det till slut? · G2-367 Månens faser: skriv namnen · G2-368 Varför blir det dag och natt? · G2-369 Väderstreck: norr, öster, söder och väster · G2-370 Världsdelar: skriv namnen · G2-371 Väderstreck på kartan · G2-379 Goda vanor: varför gör vi så? · G2-381 Livsmiljörapport: djur och växter vid sjön · G2-505 Hitta felet i programmet · G3-385 Vattnets kretslopp: sätt ut namnen · G3-392 Blommans delar · G3-393 Fjärilens och grodans livscykel: jämför · G3-394 Planeterna i ordning från Solen · G3-395 Jätteplaneter och stenplaneter · G3-396 Världsdelar och världshav · G3-400 Min experimentrapport: flyta eller sjunka · K-201 Levande och icke levande · K-202 Frukt och grönsaker · K-203 Nyttig och onyttig mat · K-204 Husdjur och vilda djur · K-205 Djurens ungar · K-206 Saker som flyger · K-208 Dag och natt · K-209 Lantbruksdjur och vilda djur · K-210 Transport på land, vatten och i luften · K-211 Varmt och kallt · K-212 Behov och önskningar · K-213 Yrken och deras verktyg · K-214 Naturligt och tillverkat · K-319 Känslor: para ihop ansiktet med ordet · K-322 Sortera de fyra årstiderna · K-331 Hur känner du dig? Ringa in ansiktet · K-333 Känns bra eller känns dåligt? Sortera ansiktena · K-338 Vilken årstid är det? · K-339 Årstidshjulet: årstiderna i ordning · K-340 Årstider: vilken bild passar inte in? · K-341 Rita trädet under de fyra årstiderna · K-344 Mitt ansikte: skriv orden på rätt plats · K-354 Kroppens delar · K-355 Våra sinnen · K-357 Källsortering · K-360 Kroppens delar: hur många har du? · K-362 Kroppens delar: vad saknas? · K-363 Kroppens delar: vilka har du två av? · K-366 Källsortering: vilken tunna? · K-369 Trafikregler för barn: vad visar trafikljuset? · K-370 Familj och släkt: vem är vem? · K-373 Trafikregler för barn: färglägg trafikljusen · K-374 Gå säkert över gatan: steg för steg · K-375 Familjeord: spåra och skriv · K-376 Vad behöver en växt för att växa? · K-377 Fågelperspektiv: från sidan och uppifrån · K-382 Tvätta händerna med bildstöd · K-383 Djurens bon: fågelbo, spindelnät och myrstack · K-384 Rita vad som flyter och sjunker i vattnet

### Swedish strings exist, publish only: 1

K-563 Rummet uppifrån

### Unfit: 5

- G1-207 De fyra matgrupperna: the four US food groups; Swedish schools teach Livsmedelsverkets tallriksmodell. It is published in Swedish today; see the note at the end. Replaced by the new type «Tallriksmodellen: lägg upp en lunch».
- G1-645 MyPlate: Five Food Groups: MyPlate is the US food model; Swedish schools teach Livsmedelsverkets tallriksmodell. Replaced by the new type «Tallriksmodellen: lägg upp en lunch».
- G1-665 People Who Made Life Fairer: US civil-rights figures; SO åk 1-3 teaches lika värde through the children's own world. The lesson «Alla människors lika värde» uses the new type «Lika värde».
- G1-752 Brushing Teeth the KAI Way (German): KAI is the German tooth-brushing order; Swedish dental care teaches no such acronym. The lesson keeps the Swedish tooth-brushing pages G1-403 and K-382.
- G1-762 The German Food Circle (German): the German Ernährungskreis (DGE); Swedish schools teach tallriksmodellen. Replaced by the new type «Tallriksmodellen: lägg upp en lunch».

### To make Swedish: 132 types (67 S, 65 M, 0 L)

S = Swedish labels for the English build (a Swedish wrapper of the kind `su-de-1-german.js` is for German: every visible text mapped, the page refused when one is missing). M = a Swedish bank: the German Sachunterricht types keep every word and fact in `data/sach/su-de-N.js` and print in German only (`onlyLocales: ['de']`), so each needs a Swedish bank and the guard opened; English types whose bank is US-shaped (dollars, US services, Thanksgiving) need Swedish items. **Needed** marks the 50 types that are the only page of a lesson that has no Swedish page and no new type; the others are a second page for a lesson that already has one, worth making only after the needed ones.

| Type | Size | Needed | Swedish content | Lessons |
|---|---|---|---|---|
| G1-626 Sound Stations | S | yes |  | sv-no-2-047 |
| G1-630 Does Light Go Through? | S | yes |  | sv-no-2-046 |
| G1-658 School and Play Long Ago and Today | S | yes |  | sv-so-k-008, sv-so-1-029 |
| G1-667 Jobs and Earning Money | S | yes |  | sv-so-2-053 |
| G1-668 Saving for a Goal | M | yes | dollars and cents; kronor | sv-so-2-054 |
| G1-670 Prices at the Market | M | yes | dollar prices; kronor and Swedish goods | sv-so-2-052 |
| G1-753 Animals in Winter (German) | M | yes | German Sachunterricht type: a Swedish bank | sv-no-1-017 |
| G1-754 Parts of a Tree: Broadleaf or Conifer (German) | M | yes | German Sachunterricht type: a Swedish bank | sv-no-1-014 |
| G1-756 My Timeline: From Baby to Today (German) | M | yes | German Sachunterricht type: a Swedish bank | sv-so-1-030 |
| G1-758 Be Seen in the Dark (German) | M | yes | German Sachunterricht type: a Swedish bank | sv-no-2-046, sv-so-1-025 |
| G1-764 Which Tree Is It? Leaves and Fruits (German) | M | yes | Linde, Kastanie, Buche; björk, ek, lönn, rönn and gran | sv-no-1-015 |
| G1-765 Early Spring Flowers (German) | M | yes | Schneeglöckchen, Krokus; tussilago, blåsippa, vitsippa and videkissar | sv-no-1-031 |
| G2-595 Where Does Ice Melt Fastest? | S | yes |  | sv-no-1-024 |
| G2-600 Seeds on the Move | S | yes |  | sv-no-2-056 |
| G2-601 Be a Pollinator | S | yes |  | sv-no-2-055 |
| G2-617 Services Our Government Provides | M | yes | US government services; the kommun's services (skola, bibliotek, räddningstjänst) | sv-so-3-068 |
| G2-618 How Places Change | S | yes |  | sv-so-2-047 |
| G2-625 Questions About an Old Photograph | S | yes |  | sv-so-2-049 |
| G2-682 Air Is Not Nothing (German) | M | yes | German Sachunterricht type: a Swedish bank | sv-no-2-040 |
| G2-686 Emergency Number 112 and First Aid (German) | M | yes | the same number 112; a Swedish bank for the call and first aid | sv-so-3-069 |
| G2-687 Jobs in Our Town (German) | M | yes | German Sachunterricht type: a Swedish bank | sv-so-k-009, sv-so-1-033 |
| G2-689 How a Shadow Forms (German) | M | yes | German Sachunterricht type: a Swedish bank | sv-no-2-045 |
| G2-691 What Dissolves in Water? (German) | M | yes | German Sachunterricht type: a Swedish bank | sv-no-2-044 |
| G2-693 Avoiding Trash and Reusing Things (German) | M | yes | German Sachunterricht type: a Swedish bank | sv-so-1-034, sv-so-3-080 |
| G2-694 Saving Water and Electricity (German) | M | yes | German Sachunterricht type: a Swedish bank | sv-so-3-077 |
| G2-695 Our Schoolyard: Using It and Caring for It (German) | M | yes | German Sachunterricht type: a Swedish bank | sv-so-1-034 |
| G2-698 Who Eats Whom? Food Chains (German) | M | yes | German food chains; Swedish forest chains (blåbär, sork, uggla) | sv-no-2-038 |
| G2-700 A Tower That Stays Standing (German) | M | yes | German Sachunterricht type: a Swedish bank | sv-no-1-030 |
| G2-701 Building Vehicles That Roll (German) | M | yes | German Sachunterricht type: a Swedish bank | sv-no-2-052 |
| G3-583 Friction Slows It Down | S | yes |  | sv-no-3-063 |
| G3-585 What Do Magnets Pull? | S | yes |  | sv-no-2-049 |
| G3-607 Our Home Fire Escape Plan | S | yes |  | sv-so-3-070 |
| G3-610 Working It Out | S | yes |  | sv-so-1-016 |
| G3-617 Where People Live and Why | M | yes | a US map; a Swedish population map | sv-so-3-075 |
| G3-710 Festivals and Customs of Different Cultures (German) | M | yes | the German festival mix; Swedish teaching of jul, id, chanukka, påsk and pesach | sv-so-1-019, sv-so-2-044, sv-so-2-045 |
| G3-711 Using Media Wisely (German) | M | yes | German Sachunterricht type: a Swedish bank | sv-no-3-072, sv-so-3-071 |
| G3-712 The Layers of the Forest (German) | M | yes | German forest layers in German; Swedish names (fältskikt, buskskikt) | sv-no-2-035 |
| G3-718 Where Our Food Comes From (German) | M | yes | German Sachunterricht type: a Swedish bank | sv-so-2-058, sv-so-3-078 |
| G3-719 Ice, Water and Water Vapor (German) | M | yes | German Sachunterricht type: a Swedish bank | sv-no-1-023, sv-no-2-041 |
| G3-722 Magnets: Poles and Force (German) | M | yes | German Sachunterricht type: a Swedish bank | sv-no-2-050 |
| G3-724 Staying Safe with Electricity (German) | M | yes | German Sachunterricht type: a Swedish bank | sv-no-3-072 |
| G3-726 The Eye (German) | M | yes | German Sachunterricht type: a Swedish bank | sv-no-2-048 |
| G3-728 My Body Belongs to Me: Feelings and Boundaries (German) | M | yes | German Sachunterricht type: a Swedish bank | sv-so-1-017 |
| G3-731 The Roadworthy Bicycle (German) | M | yes | German StVZO bicycle; Swedish rules (lyse, reflexer, ringklocka, broms, hjälm under 15) | sv-so-3-079 |
| G3-733 Timeline: Year, Decade, Century (German) | M | yes | German Sachunterricht type: a Swedish bank | sv-so-3-062 |
| G3-736 Inventions Change Everyday Life (German) | M | yes | German Sachunterricht type: a Swedish bank | sv-no-1-029, sv-so-2-048 |
| K-712 Our Class Rules | S | yes |  | sv-so-k-004, sv-so-1-014 |
| K-713 Taking Turns and Sharing | S | yes |  | sv-so-k-003 |
| K-716 Long Ago and Today | S | yes |  | sv-so-k-008 |
| K-726 Our Class Vote | S | yes |  | sv-so-k-006, sv-so-1-015 |
| G1-627 Sound Makes Things Move | S |  |  | sv-no-2-047 |
| G1-628 Cup Telephone Tests | S |  |  | sv-no-2-047 |
| G1-631 Mirrors Bounce Light | S |  |  | sv-no-2-046 |
| G1-632 Shadows Near and Far | S |  |  | sv-no-2-045 |
| G1-634 My Shadow Through the Day | S |  |  | sv-no-2-045 |
| G1-635 My Moon Journal | S |  |  | sv-no-3-066 |
| G1-638 Animal Parents and Babies | S |  |  | sv-no-1-034 |
| G1-640 Like Parents, Not Exactly | S |  |  | sv-no-1-034 |
| G1-651 Say No, Go Away, Tell | S |  |  | sv-so-1-017 |
| G1-653 Rules in Different Places | S |  |  | sv-so-k-004, sv-so-1-014 |
| G1-656 Clues in an Old Postcard | M |  | the postcard is American; a Swedish vykort from förr | sv-so-2-048 |
| G1-657 Ask Someone Older | S |  |  | sv-so-1-028 |
| G1-659 City, Suburb and Small Town | S |  |  | sv-so-1-032 |
| G1-661 Caring for Our Park | S |  |  | sv-so-1-034 |
| G1-669 Our Class Meeting | S |  |  | sv-so-1-015 |
| G1-757 True or Made Up? (German) | M |  | German Sachunterricht type: a Swedish bank | sv-so-3-065, sv-so-3-072 |
| G1-759 My Way to School: Map and Signs (German) | M |  | German signs and Schulweg; Swedish signs | sv-so-1-023, sv-so-1-024 |
| G1-760 Experiment: What Cress Needs to Grow (German) | M |  | German Sachunterricht type: a Swedish bank | sv-no-k-012 |
| G1-763 Harvest Calendar: When Is It Picked? (German) | M |  | German harvest months; the Swedish skördekalender (potatis in augusti, äpplen in september) | sv-no-k-002 |
| G1-766 Festivals Through the Year (German) | M |  | the German Festkalender (Fasching, St. Martin); the Swedish year (lucia, påsk, midsommar) | sv-so-1-020 |
| G1-767 Safe and Dangerous Places to Cross (German) | M |  | German crossings; Swedish övergångsställe and cykelbana | sv-so-1-022 |
| G2-587 Land and Water Map | S |  |  | sv-so-2-056 |
| G2-589 Where Is Water on Earth? | S |  |  | sv-no-3-073 |
| G2-590 Globe Toss: Water or Land? | S |  |  | sv-so-2-042 |
| G2-591 Fast and Slow Earth Changes | S |  |  | sv-so-2-057 |
| G2-596 Melt It, Freeze It Back | S |  |  | sv-no-1-023, sv-no-2-041 |
| G2-607 Ad Detective | S |  |  | sv-so-3-072 |
| G2-609 Nurse, Doctor or Dentist? | S |  |  | sv-so-3-068 |
| G2-614 My View, Your View | S |  |  | sv-so-2-036 |
| G2-620 Winter Traditions Families May Keep | M |  | Kwanzaa and US winter traditions; lucia, jul, chanukka, id | sv-so-1-019 |
| G2-621 Where Does It Come From? | S |  |  | sv-so-2-058 |
| G2-626 Why Did the Town Change? | S |  |  | sv-so-2-047 |
| G2-627 Tools and Skills for the Job | S |  |  | sv-so-1-033 |
| G2-630 Class Market Day | M |  | dollars; kronor | sv-so-2-052 |
| G2-676 Shopping with Pocket Money (German) | M |  | Euro pocket money; kronor | sv-so-2-052 |
| G2-677 Ads and Media in My Everyday Life (German) | M |  | German Sachunterricht type: a Swedish bank | sv-so-3-072 |
| G2-678 Seen from Above: Reading and Drawing Plans (German) | M |  | German Sachunterricht type: a Swedish bank | sv-so-k-011, sv-so-1-031 |
| G2-679 Where We Live: Town or Country? (German) | M |  | German Sachunterricht type: a Swedish bank | sv-so-1-032 |
| G2-684 Fire: Useful and Dangerous (German) | M |  | German Sachunterricht type: a Swedish bank | sv-so-3-070 |
| G2-685 Fire Safety at Our School (German) | M |  | German Sachunterricht type: a Swedish bank | sv-so-3-070 |
| G2-688 The Sun: Light, Warmth, Day and Night (German) | M |  | German Sachunterricht type: a Swedish bank | sv-no-3-065 |
| G2-697 Animals in Meadows and Hedges (German) | M |  | German meadow species; Swedish forest species | sv-no-2-036 |
| G2-702 Building from a Plan: Model Drawings and Buildings (German) | M |  | German Sachunterricht type: a Swedish bank | sv-no-2-052 |
| G3-586 Magnet Force from a Distance | S |  |  | sv-no-2-050 |
| G3-604 Sleep, Screens and Play | S |  |  | sv-no-3-060 |
| G3-608 Who Can Help? | M |  | 911 and US helpers; 112, 1177, BRIS | sv-so-3-068 |
| G3-615 Using a Map Scale | S |  |  | sv-so-2-040 |
| G3-618 Towns Grow Near Resources | S |  |  | sv-so-3-075 |
| G3-621 Where Taxes Go | M |  | US taxes; Swedish skatt and what the kommun pays for | sv-so-2-053 |
| G3-622 Ways to Decide | S |  |  | sv-so-2-035 |
| G3-623 A Community Problem | S |  |  | sv-so-3-080 |
| G3-624 Primary or Secondary? | S |  |  | sv-so-2-049 |
| G3-625 A Double Timeline | S |  |  | sv-so-3-062 |
| G3-626 Life Then and Now | S |  |  | sv-so-1-029 |
| G3-629 Deciding Together | S |  |  | sv-so-2-036 |
| G3-708 Children Have Rights (German) | M |  | German Sachunterricht type: a Swedish bank | sv-so-k-005, sv-so-2-037 |
| G3-709 Voting and Having a Say: Class and Town (German) | M |  | Gemeinderat; elevråd and kommunfullmäktige | sv-so-2-035 |
| G3-716 From Grain to Bread (German) | M |  | German Sachunterricht type: a Swedish bank | sv-so-3-078 |
| G3-720 The Water Cycle and the Weather (German) | M |  | German Sachunterricht type: a Swedish bank | sv-no-3-073 |
| G3-725 Making Electricity and Saving Energy (German) | M |  | German Sachunterricht type: a Swedish bank | sv-so-3-077 |
| G3-727 Protecting the Body: Noise, Sun, Drugs (German) | M |  | German Sachunterricht type: a Swedish bank | sv-no-3-060 |
| G3-729 From Model to Map: Legend and Scale (German) | M |  | German Sachunterricht type: a Swedish bank | sv-so-2-040 |
| G3-730 Our Town in the County, State and Europe (German) | M |  | Gemeinde, Kreis, Land; kommun, län, Sverige, Norden | sv-so-2-041, sv-so-3-073 |
| G3-732 Thinking Ahead About Traffic Dangers (German) | M |  | German Sachunterricht type: a Swedish bank | sv-so-3-079 |
| G3-734 Life in the Stone Age (German) | M |  | German Steinzeit sites; Nordic stenålder (Ageröd, Alvastra) | sv-so-3-059, sv-so-3-061 |
| G3-735 Traces of the Past Where We Live (German) | M |  | German local history; Swedish hembygd sources | sv-so-2-046 |
| K-367 Recycling Sort: Color the Bins | S |  |  | sv-no-k-005 |
| K-698 Which Ramp Works Better? | S |  |  | sv-no-3-064 |
| K-702 My Bean Seed Journal | S |  |  | sv-no-k-012, sv-no-1-033 |
| K-703 Sun or Shade: Which Is Warmer? | S |  |  | sv-no-k-009 |
| K-705 I Can Do It! | S |  |  | sv-so-k-001, sv-so-1-013 |
| K-706 Sleep and Play Help Me Grow | S |  |  | sv-no-k-008, sv-no-1-022 |
| K-707 Trusted Grown-Ups | S |  |  | sv-so-1-017 |
| K-708 Calm-Down Tools | S |  |  | sv-so-k-002 |
| K-709 Kind Words and Kind Hands | S |  |  | sv-so-k-002, sv-so-k-003 |
| K-710 My Space Bubble: Ask First | S |  |  | sv-so-1-017 |
| K-714 Many Kinds of Families | S |  |  | sv-so-k-007, sv-so-1-027 |
| K-715 Family Traditions | M |  | Thanksgiving and US family traditions; Swedish and the class's own traditions | sv-so-1-018 |
| K-717 Choosing One Thing | S |  |  | sv-so-k-012 |
| K-721 Fair for Everyone | S |  |  | sv-so-k-006, sv-so-2-038 |
| K-722 Land and Water | S |  |  | sv-so-2-056 |
| K-725 Who Helps at Our School? | S |  |  | sv-so-k-009 |

### New types: 40

Each a Swedish page type with three levels (nivå 1–3) as the lesson's `page` describes it. Several serve more than one lesson (the shared recording sheets: Undersökningsprotokoll, Konstruktionsprotokoll, Fältblad, Mätdagbok, Intervjublad, Klassrådsprotokoll).

| New type | Lessons that use it |
|---|---|
| Allemansrätten: får eller får inte? | sv-no-k-005 Vi är rädda om naturen; sv-so-2-055 Allemansrätten: inte störa, inte förstöra |
| Balans: hitta tyngdpunkten | sv-no-3-062 Balans och tyngdpunkt |
| Barnkonventionen: rättigheter för alla barn | sv-so-k-005 Alla barn har rättigheter; sv-so-2-037 Barnkonventionen |
| Berättelser ur religionerna: ordna bilderna | sv-so-1-021 Julen: berättelsen om Jesus födelse; sv-so-2-043 Berättelser ur Bibeln; sv-so-3-066 Nordisk och antik mytologi |
| Datorns delar: in, ut och lagra | sv-no-3-069 Datorns delar: in, ut och spara |
| Det här är jag och min grupp | sv-so-k-001 Det här är jag; sv-so-1-013 Det här är jag och min klass |
| Djurspår i snön | sv-no-1-025 Spår i snön: vem har gått här? |
| Enkla mekanismer i vardagen | sv-no-2-051 Enkla mekanismer: hävstång, hjul och lutande plan |
| Forntiden i Norden: så levde de | sv-so-3-059 De första människorna; sv-so-3-060 Istiden tar slut och Norden befolkas; sv-so-3-061 Från jägare till bönder; sv-so-3-063 Bronsåldern: brons och hällristningar; sv-so-3-065 Vikingarna |
| Fältblad: artjakt med bildnyckel | sv-no-2-039 Fältstudie i skogen; sv-no-2-054 Smådjur i gräset: håv och lupp; sv-no-3-077 Håvning vid stranden: en fältstudie |
| Fältblad: upptäcktsfärd i närområdet | sv-so-1-032 Upptäcktsfärd i närområdet; sv-so-2-046 Kyrkan på hemorten förr i tiden; sv-so-2-056 Natur- och kulturlandskapet runt skolan |
| Föremål i vardagen: vad är de till för och hur kan de bli bättre? | sv-no-k-010 Hur fungerar det? Saker vi använder; sv-no-1-027 Saker runt oss: vad är de till för? |
| Högtider under året: symboler och berättelser | sv-so-1-020 Advent och lucia |
| Intervjublad: fråga en vuxen | sv-so-1-018 Våra familjers högtider; sv-so-1-028 Fråga någon som är äldre |
| Klassrådsprotokoll | sv-so-1-015 Klassråd: vi röstar; sv-so-2-035 Klassråd och elevråd |
| Konstruktionsprotokoll: skiss, bygg, testa, förbättra | sv-no-k-011 Vi bygger torn och broar |
| Källkritik: kan man lita på det? | sv-so-3-072 Kan man lita på det? |
| Lika värde: vad gör vi när någon blir illa behandlad? | sv-so-2-038 Alla människors lika värde |
| Livet i sjön och vid havet: arter och näringskedja | sv-no-3-074 Livet i sjön och vid havet |
| Majoriteten bestämmer: läs omröstningen | sv-so-2-036 Majoriteten bestämmer — och de andra då? |
| Matens väg genom kroppen | sv-no-3-059 Från mun till mage: maten i kroppen |
| Mental karta: min väg | sv-so-1-024 Min skolväg: en karta i huvudet |
| Människor flyttar: orsaker och följder | sv-so-3-074 Människor flyttar |
| Mätdagbok: något som förändras över flera dagar | sv-no-2-042 Vart tar vattnet vägen? Avdunstning; sv-so-3-078 Maten vi äter och miljön |
| Mätprotokoll: pulsen i vila och efter rörelse | sv-no-3-058 Hjärtat och lungorna: vi känner pulsen |
| Nyhetsblad: vad, var, när, vem och varför | sv-so-3-076 Nyheter för barn |
| Pengar förr och nu: byteshandel till mobilen | sv-so-2-051 Pengar förr och nu |
| Programmera ett föremål: steg och upprepning | sv-no-3-071 Vi programmerar ett trafikljus |
| Religionernas symboler och platser | sv-so-2-044 Islam: moskén, ramadan och id; sv-so-2-045 Judendomen: synagogan, sabbaten och pesach; sv-so-3-067 Samiska berättelser och samisk religion |
| Runor: skriv med futharken | sv-so-3-064 Järnåldern: gårdar och runor |
| Samlarblad: höstpromenad och sortering | sv-no-k-001 Höstpromenad: vi samlar och sorterar |
| Skelettet och musklerna | sv-no-3-057 Skelettet och musklerna |
| Spår av istiden | sv-so-2-057 Spår av istiden |
| Stationsprotokoll: sinnena | sv-no-1-020 Sinnesstationer: lukta, smaka, känna och lyssna |
| Styrs av ett program? Sortera och ordna stegen | sv-no-3-070 Saker som styrs av program |
| Svampens delar: titta men smaka aldrig | sv-no-1-016 Svampar i skogen: titta men smaka inte |
| Sverige och Norden på kartan | sv-so-2-041 Sverige på kartan |
| Tallriksmodellen: lägg upp en lunch | sv-no-1-022 Mat, sömn och rörelse |
| Tidslinje: människan och rymden | sv-no-3-068 Människan i rymden |
| Undersökningsprotokoll: gissa, testa, rita | sv-no-k-009 Snö och is smälter; sv-no-2-043 Rent vatten: vi filtrerar; sv-no-3-061 Tyngdkraften drar allt mot marken; sv-no-3-064 Rampen: vad rullar längst? |

## Size estimate

- New types: **40**.
- Existing types to make Swedish that the year needs: **50** (17 S, 33 M), plus **1** to publish only (Swedish strings exist).
- Together **91 types, which is 5 Level-Set batches of about 18 types** (the model of the German Sachunterricht batches SU-1 to SU-3: one batch a run). Suggested order: NO-SO-1 and NO-SO-2 the 40 new types, förskoleklass and åk 1 first and the shared recording sheets at the very start (13 new types serve more than one lesson), with K-563 published on the way; NO-SO-3 to NO-SO-5 the 50 needed make-Swedish types (the M ones are mostly German Sachunterricht pages with a Swedish bank: trees, spring flowers, skördekalender, forest food chains, Swedish signs and kronor).
- Optional: the other **82** existing types that fit a lesson as a second page (50 S, 32 M), about 5 more batches if the daily plans want two pages for those lessons.
- Pictures: the new types need roughly 120 to 160 new library drawings: Swedish trees and leaves (björk, rönn, lönn, gran, tall), svampar (kantarell, flugsvamp, karljohan), vårblommor (tussilago, blåsippa, vitsippa), djurspår i snö, forest and lake species (sork, mård, gädda, abborre, trollslända, skräddare), smådjur, enkla mekanismer, reflex and cykel parts, lucia, advent and other festivals with their symbols, religion symbols (no picture of the prophet Muhammad), hällristningar, runor, vikingar, a Swedish school and hemort map, kronor coins and notes.

## Can the site carry the Swedish subjects NO and SO? (measured, no code changed)

**Answer: yes, with two new subject keys and about ten small edits, the same size as German Sachunterricht; one of them (the pacing for a förskoleklass with one pass a week) is new.** The engine is subject-generic: units, plans and checks carry `subject` as a plain string, and every page takes its label from `ui[`subject_${subject}`]`.

| Where | What must change | Size |
|---|---|---|
| `frontend/lib/units.ts:125` `SUBJECT_ORDER` | add `'no'`, `'so'` after `'literacy'` | 1 line |
| `frontend/content/units/ui.sv.json` | add `"subject_no": "NO"`, `"subject_so": "SO"`; widen `hubMetaTitle` (today «Lektionsplanering F–3: matematik och svenska med arbetsblad») to name NO and SO. (The file already has `subject_science: "NO"` and `subject_social: "SO"`; reusing those keys would pull in the English science/social pacing and NGSS gates, so the ruled keys `no`/`so` are the clean way.) | 3 lines |
| `scripts/units/gates.js:53` `ONE_LANGUAGE_SUBJECT` | add `subject_no: 'sv', subject_so: 'sv'` so the other ten `ui.<loc>.json` need no key (gate P6) | 1 line |
| `frontend/content/units/defs/sv.json` `plans` | eight plans, e.g. `planering-no-forskoleklass`, `planering-no-ak-1` … `planering-so-ak-3`, titles «NO åk 1: planering för {weeks} veckor» (same shape as the math plans) | data, written with the units |
| `scripts/units/pacing.js:42` `SUBJECT_SESSIONS` | **the one change of shape.** The table is keyed by subject only; NO and SO have 2 pass a week in åk 1–3 and 1 in förskoleklass. Make `sessionsAWeek` read a grade map: `no: { K: 1, default: 2 }, so: { K: 1, default: 2 }` (or read `pacing.daysPerWeek` from `design.sv.<subject>.json`, which already holds it) | ~5 lines |
| `scripts/units/assemble.js:27` `CONTENT_AREAS` | add `'no'`, `'so'` so the three-pass field studies and experiments get their third pass (`investigateDays`) | 1 line |
| `scripts/units/assemble.js:31` `LAENDER_OF` | add `no: [['lgr22', 'sv']], so: [['lgr22', 'sv']]`: `citedStandards` then shows each lesson's own Lgr22 line from the registry `sv` (the design stores `cites: { lgr22: [...] }` for exactly this). Without it a lesson would show only the thin point crosswalk | 2 lines |
| `scripts/units/gates.js:118` (P9) and `:185`, `scripts/units/assemble.js:446` `sharedWeeks` | add `no`/`so` to the content-area list of P9; `sharedWeeks` (subjects whose units share weeks) should include `no` and `so`, whose units run at two pass a week | 3 lines |
| `scripts/units/year-map.js:79`, `scripts/units/seo-teaching-pages.js:306` | loop over `['math', 'literacy']` only; add `no` and `so` if the year map and the SEO teaching pages should show them | 2 lines, optional |
| `scripts/units/coverage.js` | works unchanged: for subjects other than math/literacy it reads `pacing.teachingWeeks` from `design.sv.<subject>.json` | none |
| `scripts/units/year/check-design.js` | **done in this step**: subjects `no` and `so` (loc sv) check every cite against Lgr22 (D3: the right subject, F lines only in förskoleklass, 1–3 lines only in åk 1–3, the standard among the cites) and full coverage of the owned lines (new gate D11); 18 poisons each, all caught; the other designs give the same result as before | done |
| Year checks (`scripts/assessments/`, `frontend/content/assessments/`) | not touched (another agent's area). `scripts/assessments/year/draft.js` has fixed `SUBJECTS`, and `ENTRY_BY_LOC` / `SLUGS` have no `sv` entry for content subjects, so Swedish NO/SO checks need entries there when that work starts | report only |

One risk to watch: the subject key `no` is spelled like the Norwegian locale code `no`. Every table measured keys subjects and locales apart (`ui.<loc>.json` + `subject_no`, `design.<loc>.<subject>.json`), so nothing collides today; a future table that mixes the two (a map from key to file, or a URL `/<loc>/…/<subject>`) must not assume a two-letter key is a locale. Not needed: a new route, a new component, a database change, or anything in the other ten languages.

## Notes outside this step

- **G1-207 «Sortera i de fyra livsmedelsgrupperna» is published in Swedish** and teaches the US four food groups, which Swedish schools do not use (they teach Livsmedelsverkets tallriksmodell, formerly kostcirkeln). It is not false, but it is not Swedish teaching content. Not changed here (the brief allows no change outside the design files); flagged for the defect queue.
- `check-design.js` gives the same result as before for every other design. Four designs already fail at HEAD, before this step and unchanged by it: `de literacy` (1 problem), `en health` (64), `en science` (171), `en social` (101), and `en theme` crashes in its poison run; all were measured against the HEAD version of the checker.
