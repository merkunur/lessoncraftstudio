/**
 * De twee momenten zonder blad van de invallessen rekenen, groep 2 tot en met 5 (nakijkronde 2026-12-22): vier bladen in 45 minuten krijgt
 * een vreemde invaller niet rond. De les begint met tien minuten samen (kring in groep 2 en 3) en eindigt met vijf minuten met de hele groep;
 * de twee onderdelen ertussen hebben elk een blad. Het blad van begin en eind blijft als reserveblad in het pakket (`spare`).
 *
 * [vanaf week, tekst, tot en met week]: een spel komt pas als de groep de stof heeft gehad (jaarplanning rekenen, units.nl.json). Niemand
 * is af, niemand wordt gemeten of met een klasgenoot vergeleken, niets komt van thuis, en alles staat binnen een minuut klaar. De
 * antwoorden staan erbij waar een invaller ze nodig heeft; proef() rekent ze na.
 *
 * oral(groep, vak, week of tijd van het jaar, soort) → de tekst van `together`; null bij een ander vak of een onderdeel met een blad.
 */
'use strict';
const START = {
  K: [
    [1, 'Kimspel: leg vijf dingen uit de klas op de grond, bijvoorbeeld een schaar, een boek, een blokje, een krijtje en een beker. Noem ze samen. Alle ogen dicht, jij haalt er één weg. “Wat is er weg?” Daarna mag een kind iets weghalen. Gaat het makkelijk, leg er dan een zesde ding bij.'],
    [1, 'Standbeelden: de kinderen lopen rustig door de kring terwijl jij op tafel tikt. Stop je met tikken, dan staat iedereen stil als een standbeeld. Tik langzaam, snel en heel zacht. Laat daarna een paar kinderen om de beurt tikken.'],
    [1, 'Welke hoort er niet bij? Leg drie dingen uit dezelfde hoek neer en één uit een andere hoek, bijvoorbeeld drie potloden en een blokje. De kinderen vertellen welk ding er niet bij hoort en waarom. Een ander antwoord met een goede reden is ook goed. Doe dit vier of vijf keer.'],
    [3, 'Doe wat ik zeg: “Leg je handen op je hoofd. Onder je kin. Achter je rug. Naast je voeten. Tussen je knieën.” Begin langzaam en ga steeds een beetje sneller. Laat daarna twee of drie kinderen zeggen waar de handen heen moeten.'],
    [3, 'De knuffel zoekt een plek: zet een knuffel of een blokje op een stoel. “Waar zit hij?” Zet hem daarna onder, achter, naast en voor de stoel. De kinderen zeggen telkens een hele zin: “De beer zit achter de stoel.” Laat een kind de volgende plek kiezen.'],
    [6, 'Tellen door de kring: tel van 1 tot 10, elk kind zegt één getal. Wie tien zegt, gaat op de grond zitten. Het volgende kind begint weer bij 1. Ga door tot iedereen zit. Weet een kind het getal niet, dan helpt de hele kring.'],
    [6, 'Zoveel keer springen: steek vingers op, hooguit tien. De kinderen tellen stil en springen dan net zo vaak op de plaats. Tel hardop mee. Laat daarna een kind de vingers opsteken. Kan een kind niet springen, dan klapt het.'],
    [9, 'Kort en lang: laat vijf kinderen elk iets pakken dat in een hand past. Leg twee dingen naast elkaar, met de onderkanten gelijk. “Welk is langer? Welk is korter?” Leg ze zo samen op een rij van kort naar lang. Doe het nog eens met vijf andere dingen.'],
    [11, 'Meer of minder: leg links vijf blokjes en rechts drie. “Waar liggen er meer?” Laat een kind paren maken, van elke kant één: wat overblijft, is meer. Ga door met 4 en 6, 5 en 5, en 7 en 6. Bij evenveel steekt iedereen twee duimen op.'],
    [15, 'Ik zie, ik zie een vorm: “Ik zie, ik zie iets wat rond is, een cirkel.” De kinderen kijken rond en raden. Ga door met een rechthoek, een vierkant en een driehoek. Wie het raadt, kiest de volgende vorm; fluister mee als het nodig is.'],
    [22, 'De raket: iedereen zit op de hurken. Tel samen terug van 10 naar 0 en kom bij elk getal een stukje omhoog. Bij nul spring je op. Doe het nog eens fluisterend. Laat daarna een kind aftellen; de anderen zijn de raket.'],
    [22, 'In de rij: laat vijf kinderen achter elkaar gaan staan. “Wie is de eerste? Wie is de derde? Wie is de laatste?” Laat de rij omdraaien en vraag het opnieuw. Doe het daarna met vijf andere kinderen. Wie liever zit, geeft antwoord.'],
    [24, 'Patroon met je lijf: klap, tik op je knieën, klap, tik op je knieën. Zodra de kinderen het horen, doen ze mee. Vraag: “Wat komt er nu?” Ga door met klap, klap, stamp. Laat een paar kinderen zelf een patroon bedenken dat iedereen nadoet.'],
    [29, 'De doos: tel hardop terwijl je vier blokjes in een doos of tas doet. Doe er twee bij, één voor één: “vijf, zes”. “Hoeveel zitten er nu in?” Haal ze eruit en tel na. Doe het ook met weghalen: zes erin, twee eruit.'],
    [33, 'Tellen tot 20 met je hele lijf: klap bij elk getal en spring bij 10 en bij 20. Doe het nog eens, maar laat de kinderen een ander getal kiezen waar iedereen stampt. Tel ten slotte fluisterend van 11 tot 20.'],
    [36, 'Vingers verstoppen: steek vijf vingers op en verstop er twee achter je rug. “Hoeveel zie je? Hoeveel zijn er verstopt?” De kinderen antwoorden met hun eigen vingers. Ga door met zes en zeven vingers. Daarna doen ze het in tweetallen.'],
  ],
  1: [
    [1, 'Namen en getallen: tel samen hoeveel kinderen er in de kring zitten: elk kind zegt zijn naam en het getal dat aan de beurt is. Tel daarna nog eens, maar begin bij een ander kind. Komt er weer hetzelfde uit? Vraag waarom.', 12],
    [1, 'Zoveel keer: steek vingers op, hooguit tien. De kinderen klappen net zo vaak. Doe het daarna met één erbij: jij steekt er vier op, zij klappen vijf keer. En dan met één eraf. Laat een paar kinderen de vingers opsteken.'],
    [1, 'Patroon met je lijf: klap, klap, stamp, klap, klap, stamp. Zodra de kinderen het horen, doen ze mee. Vraag: “Wat komt er hierna?” Laat daarna drie of vier kinderen zelf een patroon bedenken dat de groep nadoet.'],
    [2, 'Raad mijn getal tot 10: neem een getal in je hoofd, bijvoorbeeld 7. De kinderen noemen een getal, jij zegt “het is meer” of “het is minder”. Schrijf elk genoemd getal op het bord. Daarna neemt een kind een getal in zijn hoofd en fluistert het in jouw oor.', 10],
    [5, 'Spring naar het getal: tel samen van 1 tot 20 en spring bij 10 en bij 20. Tel daarna van 20 terug naar 1 en zak bij elk getal een stukje door je knieën. Stop halverwege en vraag: “Welk getal komt er nu? En welk getal kwam ervoor?”'],
    [5, 'Raad mijn getal tot 20: neem een getal in je hoofd, bijvoorbeeld 14. De kinderen noemen een getal, jij zegt “meer” of “minder”. Schrijf op het bord tussen welke twee getallen het nog kan zitten. Daarna denkt een kind aan een getal en fluistert het in jouw oor.'],
    [10, 'Wat gebeurt er met de blokjes? Doe zes blokjes in een doos en tel hardop. Doe er drie bij. “Hoeveel zitten erin?” (9) Laat een kind de som op het bord schrijven: 6 + 3 = 9. Haal er vier uit: 9 − 4 = 5. Doe nog drie rondes met andere getallen, nooit meer dan tien.'],
    [14, 'Verliefde harten: jij noemt een getal, de groep roept het getal dat er samen 10 mee maakt. 7? 3! 5? 5! 9? 1! 4? 6! Bij elk goed paar geven de kinderen zichzelf een hand boven hun hoofd. Daarna noemen ze in tweetallen om de beurt een getal.'],
    [14, 'Vingers verstoppen: steek acht vingers op en verstop er drie achter je rug. “Je ziet er vijf. Hoeveel zijn er verstopt?” Laat vertellen hoe ze het weten. Ga door met 9, waarvan je er zes laat zien, en 10, waarvan je er vier laat zien. Daarna in tweetallen.'],
    [17, 'Dubbel en half: noem een getal tot 10, de kinderen zeggen het dubbele. 3? 6! 6? 12! 8? 16! Draai het om: jij zegt 14, zij zeggen de helft: 7. Gaat een getal niet in twee gelijke delen, zoals 9, dan schudden ze hun hoofd.'],
    [20, 'Eén meer, één minder: noem een getal tot 100. De linkerkant van de kring zegt samen wat er één onder zit, de rechterkant wat er één boven zit. Neem ook getallen als 30, 59 en 80: daar moet je even nadenken. Wissel na een tijdje van kant.'],
    [23, 'Sprongen van tien: tel samen 10, 20, 30, tot 100, en klap bij elk getal. Tel dan terug. Doe daarna sprongen van vijf en van twee. Vraag tussendoor: “Welk getal komt er na 45? Kom je met sprongen van tien ook op 45?” (50; nee, als je bij 10 begint niet.)'],
    [28, 'Eerst naar de tien: schrijf 8 + 5 op het bord. “Hoeveel heeft 8 nodig om 10 te worden?” (2) “Hoeveel blijft er over van de 5?” (3) Dus 10 + 3 = 13. Doe samen 9 + 4 = 13, 7 + 6 = 13 en 8 + 7 = 15. Laat steeds een ander kind vertellen.'],
    [32, 'Verzin het verhaal: schrijf 12 − 5 op het bord. Een kind verzint er een verhaaltje bij: “Er zaten twaalf vogels op het dak, vijf vlogen weg.” De groep rekent het uit (7). Ga door met 8 + 6 (14) en 15 − 7 (8). Laat andere kinderen het verhaal verzinnen.'],
  ],
  2: [
    [1, 'Verliefde harten: jij noemt een getal onder de 10, de groep roept het getal dat er samen 10 mee maakt. 7? 3! 4? 6! Doe het daarna met 20: 13? 7! 18? 2! Laat de kinderen in tweetallen nog een minuut doorgaan.', 14],
    [1, 'Dubbel en half: noem een getal tot 10, de groep zegt het dubbele. 6? 12! 9? 18! Draai het om: jij zegt 16, zij zeggen de helft: 8. Vraag een paar kinderen hoe ze het weten. Wie het lastig vindt, gebruikt zijn vingers.'],
    [1, 'Raad mijn getal tot 50: neem een getal in je hoofd, bijvoorbeeld 34. De kinderen noemen een getal, jij zegt “meer” of “minder”. Schrijf op het bord tussen welke twee getallen het nog kan zitten. Daarna kiest een kind een getal en fluistert het in jouw oor.', 7],
    [3, 'De som van vandaag: schrijf 14 op het bord. “Welke sommen hebben 14 als antwoord?” Schrijf alles op wat klopt: 7 + 7, 10 + 4, 20 − 6. Vraag na een tijdje om een minsom of een som met drie getallen. Tel samen hoeveel verschillende sommen jullie hebben gevonden.'],
    [7, 'Wat is mijn getal? Geef aanwijzingen: “Mijn getal heeft 6 tientallen en 3 eenheden.” (63) “Mijn getal zit tussen 78 en 80.” (79) “Mijn getal is 10 meer dan 45.” (55) De kinderen schrijven het op een blaadje en houden het omhoog. Laat daarna kinderen aanwijzingen geven.'],
    [7, 'Raad mijn getal tot 100: neem een getal in je hoofd, bijvoorbeeld 67. Je zegt alleen “meer” of “minder”. Teken op het bord een lijn van 0 tot 100 en zet er een streepje bij elk getal dat is genoemd. Zo zien de kinderen hoe dichtbij ze zijn. Daarna kiest een kind een getal.'],
    [9, 'Tientallen erbij en eraf: schrijf 34 op het bord. “Tien erbij?” (44) “Nog twintig erbij?” (64) “Dertig eraf?” (34) Zijn we terug waar we begonnen? Doe het nog eens vanaf 27. Laat daarna een kind de sprongen noemen, zolang het tussen 0 en 100 blijft.'],
    [11, 'Hoe reken jij? Schrijf 38 + 25 op het bord en geef iedereen een halve minuut stilte. Laat drie kinderen vertellen hoe ze op 63 kwamen en teken hun stappen op het bord. Zeg niet welke manier de beste is. Doe hetzelfde met 52 − 17 (35).'],
    [14, 'De lijn op het bord: teken een lege getallenlijn. Som: 46 + 28. Een kind tekent de eerste sprong, een ander kind de volgende, tot jullie bij 74 zijn. Vraag: “Kan het ook in minder sprongen?” Doe daarna 71 − 26 (45), nu springen jullie terug.'],
    [18, 'Tafelritme: tik op je knieën, klap in je handen en zeg bij elke klap een getal uit de tafel van 5: 5, 10, 15, tot 50. Doe daarna de tafel van 2 en van 10. Stop onverwacht en vraag: “Welke keersom hoort bij 35?” (7 × 5)'],
    [20, 'Ik noem het antwoord: zeg “20”. De groep zoekt keersommen die erbij horen: 4 × 5, 5 × 4, 2 × 10, 10 × 2. Schrijf ze op het bord. Ga door met 12 (3 × 4, 4 × 3, 6 × 2, 2 × 6) en 30 (6 × 5, 5 × 6, 3 × 10, 10 × 3).'],
    [23, 'Verzin het verhaal: schrijf 4 × 5 op het bord. Een kind verzint er een verhaaltje bij: “Vier kinderen hebben elk vijf stickers.” De groep rekent uit hoeveel het er samen zijn (20). Ga door met 45 + 30 (75) en 60 − 25 (35), steeds met een ander kind.'],
    [30, 'De klok met je armen: jij noemt een tijd, de kinderen wijzen hem met hun armen aan: de korte wijzer met een gebogen arm, de lange met een gestrekte arm. Begin met 3 uur en 9 uur, dan half 4, kwart over 6 en kwart voor 12. Doe het zelf ook, met je rug naar de groep.'],
    [33, 'De winkel: schrijf drie prijzen op het bord: een appel € 1, een boek € 8, een bal € 5. “Ik heb € 10. Wat kan ik kopen? Hoeveel krijg ik terug?” (een boek: € 2, een bal: € 5, boek en appel: € 1) Laat kinderen zelf een boodschap verzinnen.'],
  ],
  3: [
    [1, 'De som van vandaag: schrijf 60 op het bord. “Welke sommen hebben 60 als antwoord?” Schrijf op wat klopt: 45 + 15, 100 − 40, 6 × 10. Vraag na een tijdje om een keersom of een som met drie getallen. Welke som vindt de groep het slimst bedacht?'],
    [1, 'Raad mijn getal tot 100: neem een getal in je hoofd, bijvoorbeeld 83. Je zegt alleen “meer” of “minder”. Kan de groep het in zeven beurten raden? Vraag daarna: “Met welk getal kun je het best beginnen?” (in het midden, bij 50) Laat een kind het volgende getal kiezen.', 4],
    [1, 'Hoe reken jij? Schrijf 47 + 38 op het bord en geef iedereen een halve minuut stilte. Laat drie kinderen vertellen hoe ze op 85 kwamen en teken hun stappen op het bord. Zeg niet welke manier de beste is. Doe hetzelfde met 82 − 35 (47).'],
    [1, 'Tafelritme: tik op tafel, klap, en zeg bij elke klap een getal uit de tafel van 5. Doe daarna de tafels van 2, 3 en 4. Stop onverwacht en vraag: “Welke keersom hoort bij 24 in de tafel van 4?” (6 × 4) Laat een kind de volgende tafel kiezen.', 9],
    [4, 'Bouw het grootste getal: schrijf de cijfers 3, 7 en 5 op het bord. “Wat is het grootste getal dat je ermee kunt maken? En het kleinste?” (753 en 357) Laat de zes mogelijke getallen op volgorde zetten: 357, 375, 537, 573, 735, 753. Doe het nog eens met drie cijfers van de kinderen.'],
    [4, 'Raad mijn getal tot 1000: neem een getal in je hoofd, bijvoorbeeld 460. Je zegt alleen “meer” of “minder”. Teken op het bord een lijn van 0 tot 1000 en zet er een streepje bij elk getal dat is genoemd. Daarna kiest een kind een getal en fluistert het in jouw oor.'],
    [9, 'Ik noem het antwoord: zeg “36”. De groep zoekt keersommen: 6 × 6, 4 × 9, 9 × 4. Schrijf ze op het bord. Ga door met 24 (3 × 8, 8 × 3, 4 × 6, 6 × 4) en 40 (5 × 8, 8 × 5, 4 × 10, 10 × 4).'],
    [9, 'Van makkelijk naar moeilijk: “Je weet 5 × 7 = 35. Hoe maak je daar 6 × 7 van?” (7 erbij: 42) “En 10 × 8 = 80, hoe weet je dan 9 × 8?” (8 eraf: 72) Laat de kinderen in tweetallen een moeilijke keersom kiezen en vertellen met welke makkelijke som ze beginnen.'],
    [11, 'Ongeveer hoeveel? Zeg een som en laat de groep eerst schatten: 48 + 31 is ongeveer 80, 198 + 304 is ongeveer 500, 612 − 197 is ongeveer 400. Vraag steeds: “Naar welk rond getal ging je?” Laat daarna drie kinderen zelf een som bedenken die je goed kunt schatten.'],
    [15, 'Gaat het op? Noem een deelsom, de kinderen steken hun duim omhoog als het precies past en omlaag als er iets overblijft. 20 : 5 (ja), 23 : 5 (nee, rest 3), 24 : 6 (ja), 30 : 4 (nee, rest 2), 28 : 7 (ja). Vraag bij elke rest hoeveel er overblijft.'],
    [17, 'Verzin het verhaal: schrijf 32 : 4 op het bord. Een kind verzint er een verhaaltje bij: “Juf verdeelt 32 potloden over 4 bakjes.” De groep rekent het uit (8). Ga door met 7 × 6 (42) en 45 : 9 (5), steeds met een ander kind.'],
    [20, 'Hoe laat is het dan? Zeg: “Het is 10:40, over een half uur begint het buitenspelen. Hoe laat is dat?” (11:10) “De film begint om 14:15 en duurt anderhalf uur.” (15:45) Teken bij elke vraag een tijdlijn op het bord en laat een kind de sprongen tekenen.'],
    [29, 'Zwaar of licht, gram of kilo? Noem een ding, de kinderen zeggen “gram” of “kilo”: een potlood (gram), een fiets (kilo), een ei (gram), een hond (kilo), een zak aardappels (kilo), een brief (gram). Vraag steeds: “Hoeveel ongeveer?” en laat ze samen een goede schatting kiezen.'],
    [35, 'Breuken met de groep: laat acht kinderen gaan staan. “Een kwart gaat zitten. Hoeveel zijn dat er?” (2) “De helft van de kinderen die nog staan, zwaait.” (3) Doe het nog eens met twaalf kinderen: een derde gaat zitten (4), en een vierde deel van twaalf zwaait (3).'],
  ],
};
const EIND = {
  K: [
    [1, 'Zing samen een liedje dat de groep goed kent. Vraag de kinderen welk liedje dat is; zij beginnen, jij doet mee. Zing het de tweede keer heel zacht, zodat het rustig wordt in de kring.'],
    [1, 'Fluister door de kring wat er nu komt: jij fluistert het in het oor van het eerste kind, bijvoorbeeld “jassen aan” of “we gaan eten”. Het laatste kind zegt het hardop. Klopt het nog?'],
    [2, 'Laat drie kinderen vertellen wat ze vandaag het leukst vonden van de les. De anderen steken hun duim op als zij dat ook vonden. Noem zelf één ding dat jij goed vond gaan.'],
    [3, 'Ruim samen op met plaatswoorden: “Leg de potloden in de bak. Schuif je stoel onder de tafel. Zet de bak op de kast.” Zeg na elke opdracht samen waar het ding nu is.'],
    [6, 'Tel samen langzaam van 1 tot 10 en laat bij elk getal je stem zachter worden. Tel daarna nog een keer zonder geluid, alleen met je lippen en je vingers. Wie klaar is, zit stil.'],
    [6, 'Hoeveel stappen? Kies iets in de klas, bijvoorbeeld de deur. De kinderen schatten hoeveel stappen het is. Loop erheen met gewone stappen terwijl iedereen hardop telt. Was het meer of minder dan jullie dachten?'],
    [11, 'Leg een handje blokjes neer en vraag: “Zijn dit er meer dan vijf of minder?” De kinderen kiezen met hun duim. Tel samen na. Doe het nog twee keer met een ander handje, steeds minder dan tien.'],
    [15, 'Teken met je vinger een vorm in de lucht: een cirkel, een vierkant of een driehoek. De kinderen raden welke het is. Laat daarna twee kinderen een vorm in de lucht tekenen.'],
    [22, 'Tel samen terug van 10 naar 0, bij elk getal iets zachter. Bij nul legt iedereen zijn hoofd op de armen en is het stil. Luister nog even wat je hoort: buiten, op de gang, in de klas.'],
    [24, 'Maak nog één patroon met je handen: tik, tik, klap. De kinderen doen mee tot iedereen gelijk is. Doe het daarna steeds zachter, tot je alleen nog de beweging ziet.'],
    [33, 'Tel samen door de kring tot 20, elk kind één getal, en begin met een zachte stem. Bij 20 staan alle kinderen die al een getal hebben gezegd rustig op en gaan naar hun plek. Ga door tot iedereen is geweest.'],
  ],
  1: [
    [1, 'Laat drie kinderen vertellen welk blad ze makkelijk vonden en welk blad lastig was. Vraag wie het ook zo vond: duim omhoog of duim omlaag. Noem zelf één ding dat jij goed vond gaan.'],
    [1, 'Hoeveel denk je? Houd een hand vol potloden omhoog. De kinderen schatten hoeveel het er zijn en schrijven het met hun vinger op tafel. Tel samen na. Doe het nog een keer met een ander handje.'],
    [1, 'Tel samen van 1 tot 10 en terug, bij elk getal een beetje zachter, tot je alleen nog lippen ziet bewegen. Wie klaar is, zit stil en luistert wat er buiten te horen is.', 9],
    [3, 'Ik zie, ik zie een getal: kies een getal dat ergens in de klas te zien is, op de klok, de kalender of een boek. “Het is meer dan 5 en minder dan 9.” Wie het ziet, wijst het aan. Laat daarna een kind kiezen.'],
    [5, 'Uitstappen op volgorde: tel samen tot 20, elk kind zegt één getal. Bij 20 beginnen jullie weer bij 1. Wie zijn getal heeft gezegd, ruimt zijn tafel op. Zo gaat het opruimen rustig en komt iedereen aan de beurt.'],
    [10, 'Nog één som: “Er zitten vijf kinderen in de bus en er komen er drie bij.” Alle kinderen laten het antwoord met hun vingers zien (8). Doe het nog drie keer, ook met uitstappen: 9 eruit 4 is 5, 6 erbij 4 is 10, 7 eruit 2 is 5.'],
    [14, 'Tien samen: noem een getal onder de 10, de kinderen laten met hun vingers zien hoeveel er nog bij moet. 6? Vier vingers. 8? Twee vingers. 3? Zeven vingers. Laat het laatste getal door een kind kiezen.'],
    [17, 'Dubbel klappen: jij klapt drie keer, de groep klapt het dubbele (6). Doe het met 2 (4), 4 (8) en 5 (10). Sluit af met één heel zachte klap voor iedereen.'],
    [23, 'Tel samen met sprongen van tien tot 100, en terug naar 0. Bij elke sprong gaat je stem omlaag. Vraag dan: “Hoeveel sprongen waren het?” (10) Laat iemand vertellen hoe hij dat weet.'],
    [28, 'Vraag voor de deur: stel elk rijtje of elke tafelgroep een som tot 20, bijvoorbeeld 8 + 6 (14), 13 − 5 (8), 9 + 9 (18). De kinderen overleggen fluisterend. Is er een antwoord, dan ruimt dat groepje op.'],
    [35, 'Kijk samen naar de klok in de klas. “Hoe laat is het ongeveer? Is het voor of na het halve uur?” Vraag daarna: “Wat doen we altijd om 12 uur? En om 3 uur?” Laat een paar kinderen vertellen.'],
  ],
  2: [
    [1, 'Laat drie kinderen vertellen welk blad ze makkelijk vonden en welke som lastig was. Doe die ene lastige som samen op het bord. Noem zelf één ding dat jij goed vond gaan.'],
    [1, 'Hoeveel denk je? Houd een bak met potloden of blokjes omhoog. De kinderen schatten hoeveel het er zijn. Tel samen met groepjes van tien. Wie zat er dichtbij? Bespreek hoe je zoiets slim kunt schatten.'],
    [1, 'Vraag voor de deur: stel elke tafelgroep een som tot 20, bijvoorbeeld 7 + 8 (15), 16 − 9 (7), 6 + 6 (12). De kinderen overleggen fluisterend. Is er een antwoord, dan ruimt dat groepje op.'],
    [5, 'Tel samen met sprongen van tien vanaf 4: 4, 14, 24, tot 94. Vraag: “Wat blijft hetzelfde? Wat verandert er?” (de eenheden blijven 4, de tientallen gaan omhoog) Doe het daarna terug, met een steeds zachtere stem.'],
    [7, 'Tussen welke tientallen? Noem een getal, de kinderen zeggen tussen welke twee tientallen het zit: 47 (40 en 50), 82 (80 en 90), 15 (10 en 20). Laat de laatste twee getallen door kinderen kiezen.'],
    [9, 'Samen 100: jij noemt een tiental, de groep zegt wat erbij moet om 100 te krijgen. 70? 30! 40? 60! 90? 10! Laat daarna kinderen een tiental noemen.'],
    [18, 'Tafel bij de deur: elke tafelgroep krijgt een keersom uit de tafel van 2, 5 of 10: 6 × 5 (30), 8 × 2 (16), 7 × 10 (70), 4 × 5 (20), 9 × 2 (18). Is er een antwoord, dan ruimt dat groepje op.'],
    [20, 'Waar of niet waar? De kinderen steken hun duim omhoog of omlaag. 3 × 4 = 12 (waar), 5 × 5 = 20 (niet waar, 25), 4 × 4 = 16 (waar), 6 × 3 = 19 (niet waar, 18). Laat bij elk fout antwoord iemand het goede zeggen.'],
    [27, 'De helft: noem een getal, de kinderen zeggen de helft: 12 (6), 20 (10), 18 (9), 40 (20). Vraag daarna een kwart van 8 (2) en van 20 (5). Laat iemand vertellen hoe hij van de helft naar een kwart komt.'],
    [30, 'Kijk samen naar de klok in de klas. “Hoe laat is het? Over hoeveel minuten is het het volgende hele uur?” Laat een paar kinderen vertellen hoe ze tellen: met sprongen van vijf.'],
  ],
  3: [
    [1, 'Laat drie kinderen vertellen welk blad ze makkelijk vonden en welke som lastig was. Doe die ene lastige som samen op het bord. Noem zelf één ding dat jij goed vond gaan.'],
    [1, 'Waar of niet waar? De kinderen steken hun duim omhoog of omlaag. 5 × 6 = 30 (waar), 4 × 7 = 27 (niet waar, 28), 3 × 9 = 27 (waar), 10 × 8 = 90 (niet waar, 80). Laat bij elk fout antwoord iemand het goede zeggen.'],
    [1, 'Vraag voor de deur: elke tafelgroep krijgt een som: 36 + 20 (56), 75 − 30 (45), 48 + 6 (54), 62 − 5 (57), 25 + 25 (50). De kinderen overleggen fluisterend. Is er een antwoord, dan ruimt dat groepje op.'],
    [1, 'Samen 100: jij noemt een getal, de groep zegt wat erbij moet om 100 te krijgen. 70? 30! 45? 55! 82? 18! Laat daarna kinderen een getal noemen. Vraag één keer hoe iemand het uitrekent.'],
    [4, 'Samen 1000: jij noemt een honderdtal, de groep zegt wat erbij moet om 1000 te krijgen. 600? 400! 200? 800! Maak het moeilijker met 750 (250) en 950 (50).'],
    [9, 'Tafel bij de deur: elke tafelgroep krijgt een keersom: 6 × 7 (42), 8 × 4 (32), 9 × 6 (54), 7 × 8 (56), 6 × 6 (36). Is er een antwoord, dan ruimt dat groepje op. Weet een groepje het niet, vraag dan welke makkelijke som kan helpen.'],
    [11, 'Dichtbij welk tiental? Noem een getal, de kinderen zeggen het tiental dat het dichtstbij is: 38 (40), 71 (70), 146 (150), 312 (310). Vraag bij 25: “En nu?” (precies ertussenin; we ronden af naar 30)'],
    [15, 'Rest of geen rest: hoeveel kinderen zijn er vandaag? Schrijf het op het bord. “Kunnen we groepjes van 4 maken zonder dat er iemand overblijft? En groepjes van 5?” Reken het samen uit en schrijf de deelsommen op.'],
    [20, 'Kijk samen naar de klok in de klas. “Hoe laat is het? Hoe schrijf je dat met cijfers? Hoeveel minuten duurt het nog tot het hele uur?” Laat twee kinderen vertellen hoe ze het uitrekenen.'],
    [35, 'Een deel van de groep: schrijf 12 op het bord. “Hoeveel is de helft? En een kwart? En een derde?” (6, 3, 4) Doe het nog eens met 24 (12, 6, 8). Laat iemand vertellen wat hem opvalt.'],
  ],
};
const BIJ = { early: 3, middle: 3, late: 1 };
const TIJD = { early: 6, middle: 21, late: 37 };
// per groep een vast rooster: elke week het spel dat het langst heeft gewacht (bij gelijke stand het nieuwste)
const rooster = (lijst) => { const laatst = new Map(), uit = []; for (let w = 1; w <= 40; w++) { let best = null; for (const [i, [van, , tot]] of lijst.entries()) { if (w < van || (tot && w > tot)) continue; const wacht = laatst.has(i) ? w - laatst.get(i) : 90 + van; if (!best || wacht > best.wacht || (wacht === best.wacht && van > best.van)) best = { i, wacht, van }; } laatst.set(best.i, w); uit[w] = best.i; } return uit; };
const ROOSTER = { morning: {}, closing: {} };
for (const g of Object.keys(START)) { ROOSTER.morning[g] = rooster(START[g]); ROOSTER.closing[g] = rooster(EIND[g]); }
const oral = (grade, subject, week, key) => {
  if (subject !== 'math' || !ROOSTER[key]) return null;
  const lijst = (key === 'morning' ? START : EIND)[grade], w = TIJD[week] ? TIJD[week] : Number(week);
  // de drie vaste lessen nemen een ander spel dan de les van die week
  const i = ROOSTER[key][grade][TIJD[week] ? w + BIJ[week] : w];
  return lijst[i][1];
};
// even bewegen tussen de twee bladen (alleen groep 2; er is niets voor nodig)
const PAUZE = [
  'Iedereen gaat staan. Reik zo hoog je kunt, raak je tenen aan en schud je armen en benen los. Doe dat drie keer, de laatste keer heel langzaam.',
  'Loop op je plek: eerst als een muis, dan als een olifant, dan als een kat die niemand mag horen.',
  'Klap in je handen, tik op je knieën, stamp met je voeten. Doe het samen, eerst langzaam en dan steeds sneller.',
  'Sta op één been en tel samen tot vijf. Wissel van been. Lukt het ook met je handen in de lucht?',
  'Doe alsof het gaat regenen: tik zachtjes met je vingers op je benen, dan harder, dan stampen met je voeten. Laat de bui daarna weer wegtrekken.',
  'Jij doet een beweging voor, de groep doet hem na: draaien met je schouders, wiebelen met je heupen, zwaaien met één arm. Laat daarna een kind iets voordoen.',
  'Word zo klein als een zaadje en groei langzaam tot een hoge boom. De wind waait: zwaai met je takken. Word daarna weer klein.',
  'Spring vijf keer op je plek en tel samen mee. Blaas daarna langzaam uit, alsof je een kaarsje uitblaast.',
];
const pause = (grade, subject, week, key) => (grade === 'K' && subject === 'math' && key === 'math' ? PAUZE[(TIJD[week] ? TIJD[week] + BIJ[week] : Number(week)) % PAUZE.length] : null);
/** elke som met een uitkomst in deze teksten klopt: “a + b (c)”, “a × b = c”, “a − b is c” */
const proef = () => {
  const fout = [];
  for (const [soort, L] of [['start', START], ['eind', EIND]]) for (const g of Object.keys(L)) for (const [, t] of L[g]) {
    for (const m of t.matchAll(/(\d+) ([+−×:]) (\d+)(?: \((?:ja|nee, rest (\d+)|(\d+)(?:\)|;))| = (\d+)( \(niet waar, (\d+)\))?)/g)) {
      const a = +m[1], b = +m[3], r = m[2] === '+' ? a + b : m[2] === '−' ? a - b : m[2] === '×' ? a * b : a / b;
      const c = m[8] ? +m[8] : m[5] ? +m[5] : m[6] ? +m[6] : m[4] ? null : /\(ja/.test(m[0]) ? Math.floor(r) : null;
      if (m[4] ? a % b !== +m[4] : c !== r || (m[8] && +m[6] === r)) fout.push(soort + ' ' + g + ': ' + m[0]);
    }
    if (t.length > 430) fout.push(soort + ' ' + g + ': te lang (' + t.length + '): ' + t.slice(0, 40));
  }
  return fout;
};
module.exports = { oral, pause, proef, START, EIND };
if (require.main === module) { const f = proef(); console.log(f.length ? f.join('\n') : 'alle sommen kloppen'); for (const g of Object.keys(START)) for (const k of ['morning', 'closing']) { const r = ROOSTER[k][g].slice(1); console.log(g, k, Math.min(...r.map((x, i) => { const p = r.lastIndexOf(x, i - 1); return i && p >= 0 ? i - p : 99; })), 'weken ertussen;', new Set(r).size, 'spellen'); } if (f.length) process.exit(1); }
