/**
 * _nl-world-2-checks-data.js: the questions of the checks of the Dutch groep 4 world units (batch nl-units-world-2, 2026-12-23),
 * read by nl.world-2-checks.js. Written for these checks; none stands on a worksheet. The child reads the question itself or
 * listens while the teacher reads it aloud.
 *   V(true|false, 'Zin.', fig?)           waar / niet waar
 *   P('Vraag?', 'right wrong …', fig?)    pictures, the right one first, separated by ' | '
 *   Q('Vraag?', 'right | wrong | …', fig?) a few words, the right ones first
 * 'theme/noun=woord' prints the word under the picture, '=(woord)' keeps it for the key.
 */
'use strict';
const T = {};
const V = (yn, q, f) => ({ q, yn, f });
const P = (q, s, f, o) => ({ q, pics: s.split('|').map((x) => x.trim()), f, ...o });
const Q = (q, s, f, o) => { const [right, ...wrong] = s.split('|').map((x) => x.trim()); return { q, right, wrong, f, ...o }; };
const add = (id, ...items) => { T[id] = items; };

/* ================================================================ natuur en techniek */
/* berm, sloot en weiland */
add('G2-696',
  P('Welke plant heeft een lange steel met een bruine aar?', 'su/pflanze-spitzwegerich=(de weegbree) | su/pflanze-gaensebluemchen=(het madeliefje) | su/pflanze-rotklee=(de rode klaver)'),
  P('Welke plant heeft een roze bol als bloem?', 'su/pflanze-rotklee=(de rode klaver) | su/pflanze-hahnenfuss=(de boterbloem) | su/pflanze-schafgarbe=(het duizendblad)'),
  P('Welke plant verandert na de bloei in een pluizenbol?', 'su/pflanze-loewenzahn=(de paardenbloem) | su/pflanze-weissklee=(de witte klaver) | su/pflanze-spitzwegerich=(de weegbree)'),
  P('Welke plant heeft witte blaadjes en een geel hart?', 'su/pflanze-gaensebluemchen=(het madeliefje) | su/pflanze-weissklee=(de witte klaver) | su/wiesenschaumkraut=(de pinksterbloem)'),
  V(true, 'Ook aan het blad kun je een plant herkennen.'), V(false, 'Een paardenbloem en een boterbloem zijn dezelfde plant.'), V(true, 'De pinksterbloem bloeit in de lente.'), V(false, 'Om een plant te herkennen, moet je hem plukken.'));
add('G2-602',
  Q('Je ziet vier slakken en twee pissebedden. Hoeveel soorten zijn dat?', 'twee soorten | vier soorten | zes soorten'),
  Q('Je ziet drie paardenbloemen, een madeliefje en een klaver. Hoeveel soorten zijn dat?', 'drie soorten | twee soorten | vijf soorten'),
  Q('Waar vind je meestal de meeste soorten kleine dieren?', 'in hoog gras met bloemen | tussen de stoeptegels | op het zand in de zandbak'),
  Q('Twee groepjes tellen soorten, elk op een andere plek. Wat moet hetzelfde zijn?', 'hoe lang ze zoeken | wat ze vinden | hoeveel soorten ze tellen'),
  V(false, 'Tien mieren van dezelfde soort tel je als tien soorten.'), V(true, 'Tussen de tegels kan ook iets leven.'), V(false, 'Waar veel gemaaid wordt, groeien de meeste bloemen.'), V(true, 'Een soort die je niet kent, telt ook mee.'));
add('G2-743',
  P('Welk dier is een insect?', 'su/nyckelpiga-ovan=(het lieveheersbeestje) | su/spindel-ovan=(de spin) | 1:cloporteA=(de pissebed)'),
  P('Welk dier is geen insect?', 'su/spindel-ovan=(de spin) | su/myra-ovan=(de mier) | su/fjaril-ovan=(de vlinder)'),
  Q('Een dier heeft acht poten. Wat weet je dan zeker?', 'Het is geen insect. | Het is een insect. | Het kan vliegen.'),
  Q('Uit welke drie delen bestaat het lijf van een insect?', 'kop, borststuk, achterlijf | kop, buik, staart | kop, vleugels, poten'),
  V(true, 'Een vlinder heeft zes poten.'), V(false, 'Een spin is ook een insect.'), V(false, 'Een insect heeft acht poten.'), V(true, 'Een pissebed heeft meer poten dan een spin.'));
add('G2-697',
  Q('Ik ren hard en slaap in een kuiltje boven de grond. Wie ben ik?', 'de haas | de mol | de egel'),
  Q('Ik leg mijn eieren gewoon op de grond in het weiland. Wie ben ik?', 'de kievit | de specht | de koe'),
  P('Welk dier zoekt vooral in het donker naar eten?', 'forest creatures/hedgehog=(de egel) | farm animals/cow=(de koe) | farm animals/sheep=(het schaap)'),
  P('Welk dier graaft gangen onder het gras?', 'su/mol=(de mol) | farm animals/duck=(de eend) | forest creatures/hedgehog=(de egel)'),
  V(false, 'Een mol eet vooral gras.'), V(true, 'Een heg is een goede schuilplaats voor een egel.'), V(true, 'De boer kan om een nest in het weiland heen maaien.'), V(false, 'Een haas graaft een diep hol.'));
add('G2-698',
  Q('Welke voedselketen staat in de goede volgorde?', 'gras, haas, vos | vos, gras, haas | haas, gras, vos'),
  Q('Een rups eet van een blad. Wie kan er daarna in de voedselketen komen?', 'de koolmees | de klaver | de koe'),
  Q('Waarmee begint een voedselketen bijna altijd?', 'met een plant | met een klein dier | met een roofdier'),
  Q('Er zijn opeens veel minder muizen. Wie merkt dat het eerst?', 'de buizerd | de koe | de rups'),
  V(true, 'Een plant maakt zijn eigen voedsel met zonlicht.'), V(false, 'De reiger staat aan het begin van de keten.'), V(true, 'Een vos eet meer dan één soort dier.'), V(false, 'Als de planten verdwijnen, heeft de buizerd nog genoeg te eten.'));
add('G2-414',
  P('Wie kan met zijn snavel gaten in hout hakken?', 'forest creatures/woodpecker=(de specht) | farm animals/duck=(de eend) | birds 2/stork=(de ooievaar)'),
  Q('Waarvoor heeft een eend zwemvliezen?', 'om goed te peddelen | om warm te blijven | om vis te vangen'),
  Q('Waarvoor heeft een haas grote oren?', 'om gevaar te horen | om harder te lopen | om warm te slapen'),
  P('Wie beschermt zich met stekels?', 'forest creatures/hedgehog=(de egel) | su/mol=(de mol) | su/hare=(de haas)'),
  V(true, 'Een vacht houdt een dier warm.'), V(false, 'Een reiger heeft een korte, dikke snavel.'), V(false, 'Een mol heeft grote ogen om onder de grond goed te zien.'), V(true, 'Aan een snavel kun je vaak zien wat een vogel eet.'));
add('G2-600',
  P('Welk zaad zweeft weg met de wind?', 'su/pusteblume=(het pluis van de paardenbloem) | 1:gland=(de eikel) | 5:noisette=(de hazelnoot)'),
  P('Welk zaad draait als een propeller naar beneden?', 'su/ahornfrucht=(het zaad van de esdoorn) | 1:gland=(de eikel) | su/ronnbar=(de lijsterbes)'),
  Q('Een zaad heeft kleine haakjes. Hoe reist het?', 'in de vacht van een dier | op het water | met de wind'),
  Q('Een vogel eet een rode bes. Wat gebeurt er met het zaad?', 'Het komt met de poep weer op de grond. | Het groeit in de buik van de vogel. | Het gaat in de buik voor altijd kapot.'),
  V(true, 'Een klit kan in de vacht van een hond meereizen.'), V(false, 'Een zaad kan niet over water reizen.'), V(true, 'Uit een vergeten eikel kan een nieuwe boom groeien.'), V(false, 'Vlak onder de moederplant krijgt een zaad het meeste licht.'));
add('G2-742',
  Q('Je ziet een groot blad als een veer. Wat zegt de zoekkaart?', 'een varen | een den | mos'),
  Q('Je hoort geklop hoog in een stam. Wie is dat?', 'een specht | een eekhoorn | een hert'),
  Q('Je ziet een paddenstoel die niet op de kaart staat. Wat doe je?', 'Ik teken hem en vraag het na. | Ik pluk hem en neem hem mee. | Ik proef een heel klein stukje.'),
  P('Welk dier is rood, heeft een pluimstaart en klimt in bomen?', 'su/ekorre=(de eekhoorn) | forest creatures/fox=(de vos) | forest creatures/deer=(het hert)'),
  V(false, 'Een paddenstoel is een plant.'), V(true, 'Een zoekkaart gebruikt kenmerken, zoals kleur en vorm.'), V(false, 'Mos wordt zo hoog als een struik.'), V(true, 'Je kijkt naar meer dan één kenmerk voordat je kiest.'));

/* lucht, wind en weer */
add('G2-682',
  Q('Je duwt een leeg glas ondersteboven recht in het water. Wat zit er in het glas?', 'lucht | water | niets'),
  Q('Je knijpt in een open, lege fles naast je wang. Wat voel je?', 'lucht die eruit komt | een druppel water | helemaal niets'),
  Q('Je blaast een ballon op. Waarom wordt hij groter?', 'Lucht neemt ruimte in. | Lucht is heel zwaar. | Het rubber groeit.'),
  Q('Een glas staat scheef onder water. Er komen bellen uit. Wat komt er in het glas?', 'water | meer lucht | een nieuwe bel'),
  V(true, 'Lucht kan tegen iets aan duwen.'), V(false, 'In een lege doos zit geen lucht.'), V(false, 'Als het niet waait, is er geen lucht.'), V(true, 'Bellen in het water zijn gevuld met lucht.'));
add('G2-115',
  Q('Wat beweegt er het eerst als het gaat waaien?', 'de wieken | de tandwielen | de maalsteen'),
  Q('Wat komt er uit een korenmolen?', 'meel | planken | stroom'),
  Q('Waarvoor was een poldermolen nodig?', 'om water weg te pompen | om graan te malen | om hout te zagen'),
  Q('Waarom draait de molenaar de kap van de molen?', 'Dan staan de wieken in de wind. | Dan ziet hij verder over het land. | Dan blijft het binnen droog.'),
  V(true, 'Tandwielen geven de beweging in de molen door.'), V(false, 'Een windturbine maalt graan.'), V(true, 'Zonder wind staan de wieken van een molen stil.'), V(false, 'In een korenmolen draaien de twee stenen allebei.'));
add('G2-902',
  P('Welke thermometer wijst 15 graden aan?', 'th:15=(15 graden) | th:5=(5 graden) | th:25=(25 graden)'),
  P('Op welke thermometer is het het warmst?', 'th:35=(35 graden) | th:20=(20 graden) | th:10=(10 graden)'),
  P('Op welke thermometer is het het koudst?', 'th:5=(5 graden) | th:20=(20 graden) | th:10=(10 graden)'),
  Q('Vanmorgen was het 8 graden. Nu is het 13 graden. Hoeveel graden warmer is het?', '5 graden | 8 graden | 21 graden'),
  V(true, 'Bij 0 graden wordt water ijs.'), V(false, 'Bij 18 graden is het warmer dan bij 21 graden.'), V(true, 'Bij 30 graden is een korte broek een goede keuze.'), V(false, 'Een thermometer meet hoe hard het waait.'));
add('G2-683',
  Q('Het onweert en je loopt op een open veld. Waar ga je heen?', 'naar een gebouw | naar een hoge boom | naar de waterkant'),
  Q('Het stormt hard. Waar loop je liever niet?', 'onder grote bomen | in de gang van school | in de bibliotheek'),
  Q('Welke kleur gebruikt het KNMI voor het gevaarlijkste weer?', 'rood | geel | groen'),
  Q('Het is heel heet. Wat helpt?', 'in de schaduw zitten en drinken | een dikke trui aantrekken | in de zon hard rennen'),
  V(true, 'Bij ijzel is lopen op straat gevaarlijk.'), V(false, 'Zwemmen in een meer is veilig bij onweer.'), V(true, 'Code geel betekent dat je extra moet opletten.'), V(false, 'Als je de donder hoort, is het onweer al voorbij.'));
add('G2-900',
  Q('Wat maakt de lucht vies?', 'rook van een vuur | een boom in de straat | een fiets op het pad'),
  Q('Een auto staat lang stil met draaiende motor. Wat is beter voor de lucht?', 'de motor uitzetten | de ramen dichtdoen | harder gas geven'),
  Q('Hoe maak je de lucht in een vol lokaal weer fris?', 'Zet een raam open. | Zet de verwarming hoger. | Doe de deur en de ramen dicht.'),
  Q('Welke manier van reizen maakt de lucht niet vies?', 'fietsen | brommer rijden | vliegen'),
  V(true, 'Van rook kun je gaan hoesten.'), V(false, 'Schone lucht heeft een blauwe kleur.'), V(false, 'Een houtvuur maakt geen vieze lucht.'), V(true, 'Een blad van een boom kan stof uit de lucht vangen.'));

/* licht, maan en magneten */
add('G2-368',
  Q('Kijk naar de speld. Waarom is het daar dag?', 'De zon schijnt daar. | De maan schijnt daar. | De zon draait daar weg.', 'jn:jour.g'),
  Q('De speld staat aan de donkere kant. Welk deel van de dag is het daar?', 'nacht | middag | ochtend', 'jn:nuit.d'),
  Q('Waardoor wordt het bij ons avond?', 'De aarde draait. | De zon gaat uit. | De maan schijnt harder.'),
  Q('Hoelang doet de aarde erover om één keer om zichzelf te draaien?', '24 uur | 12 uur | een jaar'),
  V(true, 'Als het hier dag is, is het ergens anders nacht.'), V(false, 'De zon draait om de aarde.'), V(false, 'Het is op de hele aarde tegelijk licht.'), V(true, 'De zon schijnt ook als het bij ons nacht is.'));
add('G2-689',
  Q('Wat heb je nodig voor een schaduw?', 'licht en iets dat het tegenhoudt | water en een spiegel | een donkere kamer zonder lamp'),
  Q('Je schuift de pop dichter naar de lamp. Wat gebeurt er met de schaduw?', 'Hij wordt groter. | Hij wordt kleiner. | Hij verdwijnt.'),
  Q('De lamp staat links van een blok. Waar valt de schaduw?', 'rechts van het blok | links van het blok | boven op het blok'),
  Q('Welk ding maakt een donkere schaduw?', 'een houten plank | een glazen ruit | een doorzichtig zakje'),
  V(true, 'Licht gaat rechtdoor.'), V(false, 'Een schaduw heeft de kleuren van het ding zelf.'), V(true, 'In een pikdonkere kamer heb je geen schaduw.'), V(false, 'Door een raam gaat bijna geen licht.'));
add('G2-367',
  P('Welke maan heet volle maan?', 'mn:vol=(volle maan) | mn:eerste=(eerste kwartier) | mn:nieuw=(nieuwe maan)'),
  P('Welke maan heet nieuwe maan?', 'mn:nieuw=(nieuwe maan) | mn:vol=(volle maan) | mn:laatste=(laatste kwartier)'),
  P('Welke maan heet eerste kwartier?', 'mn:eerste=(eerste kwartier) | mn:laatste=(laatste kwartier) | mn:vol=(volle maan)'),
  Q('Na nieuwe maan komt eerste kwartier. Wat komt daarna?', 'volle maan | laatste kwartier | nieuwe maan'),
  V(false, 'De maan wordt echt kleiner en daarna weer groter.'), V(true, 'Bij nieuwe maan zien we de maan niet.'), V(true, 'Van volle maan tot volle maan duurt ongeveer een maand.'), V(false, 'Overdag kun je de maan niet zien.'));
add('G2-860',
  Q('Waar lijkt een krater op?', 'op een kuil | op een berg | op een rivier'),
  Q('Hoe ontstaat een krater op de maan?', 'Er valt een groot stuk steen op. | Er stroomt water doorheen. | De wind blaast het zand weg.'),
  Q('Waarmee zie je de bergen op de maan het best?', 'met een verrekijker | met een bril | met een spiegel'),
  Q('Waar komt het licht van de maan vandaan?', 'van de zon | van de maan zelf | van de aarde'),
  V(true, 'De zon is een hete bol die licht geeft.'), V(false, 'De donkere vlekken op de maan zijn zeeën met water.'), V(false, 'Door een verrekijker mag je even naar de zon kijken.'), V(true, 'Een verrekijker heeft lenzen.'));
add('G3-585',
  P('Wat blijft aan een magneet hangen?', '3:spik=(de spijker) | classroom/eraser=(de gum) | su/wollfaden=(de wollen draad)'),
  P('Wat blijft niet aan een magneet hangen?', 'kitchen tools/sponge=(de spons) | su/bueroklammer=(de paperclip) | 6:ecrou=(de stalen moer)'),
  Q('Je doet een blad papier tussen de magneet en de paperclip. Wat gebeurt er?', 'De magneet trekt nog steeds. | De magneet werkt niet meer. | Het papier wordt ook een magneet.'),
  Q('Welk materiaal trekt een magneet aan?', 'ijzer | hout | plastic'),
  V(false, 'Een magneet trekt alles van metaal aan.'), V(true, 'Een magneet kan ook trekken zonder iets aan te raken.'), V(false, 'Een munt van 10 cent is van metaal en blijft aan een magneet hangen.'), V(true, 'Een magneet trekt dingen van ijzer en staal aan.'));

/* materialen */
add('G2-348',
  P('Welk ding is van glas?', 'w:glasburk=(de pot) | furniture/chair=(de stoel) | clothing/sweater=(de trui)'),
  P('Welk ding is van metaal?', '6:clefer=(de sleutel) | 6:cubebois=(het blokje) | su/plastikbeutel=(het zakje)'),
  P('Welk ding is van hout?', '1:planche=(de plank) | tools/nail=(de spijker) | su/plastiklineal=(de liniaal)'),
  Q('Een glazen pot, een ruit en een houten lepel. Wat hoort er niet bij?', 'de houten lepel | de glazen pot | de ruit'),
  V(true, 'Papier wordt gemaakt van hout.'), V(false, 'Een blikje is van plastic.'), V(true, 'Eén ding kan van twee materialen gemaakt zijn.'), V(false, 'Een glazen pot gooi je bij het papier.'));
add('G2-584',
  P('Welk ding kun je buigen?', 'su/gummibaender=(de elastiekjes) | tools/hammer=(de hamer) | 1:caillou=(de steen)'),
  P('Welk ding is stijf?', '1:planche=(de plank) | su/wollfaden=(de wollen draad) | accessories/scarf=(de sjaal)'),
  Q('Waarom is een schroevendraaier van staal?', 'Staal is sterk en hard. | Staal is licht en zacht. | Staal kun je opvouwen.'),
  Q('Waarom is een springtouw buigzaam?', 'Dan kan het om je heen draaien. | Dan wordt het niet nat. | Dan blijft het rechtop staan.'),
  V(true, 'Een plastic liniaal kan hard zijn en toch buigen.'), V(false, 'Glas is zacht, want je kunt erdoorheen kijken.'), V(false, 'Stijf betekent hetzelfde als zacht.'), V(true, 'Met je nagel kun je voelen of iets zacht is.'));
add('G2-585',
  Q('Je test drie lappen met water. Wat moet steeds hetzelfde zijn?', 'hoeveel water je erop doet | welke lap je neemt | hoeveel er doorheen lekt'),
  Q('Katoen werd nat, folie bleef droog. Welk materiaal houdt water tegen?', 'folie | katoen | allebei evenveel'),
  Q('Waarom is een paraplu niet van karton?', 'Karton wordt slap als het nat is. | Karton is te licht voor de wind. | Karton kun je niet knippen.'),
  Q('Er komt geen druppel regen door deze jas. Hoe noem je dat?', 'waterdicht | doorzichtig | buigzaam'),
  V(true, 'Een paraplu moet licht zijn om te dragen.'), V(false, 'De mooiste stof houdt het meeste water tegen.'), V(true, 'Door te testen kom je erachter welk materiaal het best past.'), V(false, 'Keukenpapier is waterdicht.'));
add('G2-382',
  Q('Een bolletje klei zinkt. Hoe kun je dezelfde klei laten drijven?', 'er een bootje van maken | er een langere rol van maken | er twee bolletjes van maken'),
  Q('Je maakt van een bolletje klei een bootje. Wat verandert er?', 'de vorm | het gewicht | de hoeveelheid klei'),
  Q('Waardoor blijft een kleibootje drijven?', 'Het is hol en er zit lucht in. | Het is lichter dan het bolletje. | De klei is droog geworden.'),
  Q('Er komt water in het kleibootje. Wat gebeurt er dan?', 'Het bootje zinkt. | Het bootje gaat sneller varen. | Het bootje komt hoger te liggen.'),
  V(true, 'Een groot schip van staal kan drijven.'), V(false, 'Een pompoen zinkt, want hij is zwaar.'), V(false, 'Een spijker drijft, want hij is klein.'), V(true, 'Een bootje met hoge randen kan meer dragen.'));

/* warm en koud */
add('G2-595',
  Q('Waar smelt een ijsblokje het snelst?', 'in de zon op de vensterbank | op een tafel in de schaduw | in de koelkast'),
  Q('Waar blijft een ijsblokje het langst hard?', 'in de koelkast | op de kast in de klas | in je warme hand'),
  Q('Smelt ijs sneller in de zon? Je test het. Wat maak je anders?', 'waar de blokjes liggen | hoe groot de blokjes zijn | op welk schoteltje ze liggen'),
  Q('Op tafel duurt het 40 minuten, bij de verwarming 15. Hoeveel minuten scheelt dat?', '25 minuten | 15 minuten | 55 minuten'),
  V(true, 'Hoe warmer het is, hoe sneller ijs smelt.'), V(false, 'Een groot blok ijs smelt even snel als een klein blokje.'), V(true, 'In een andere klas kan de proef langer duren.'), V(false, 'Gesmolten ijs is geen water meer.'));
add('G2-596',
  Q('Chocola wordt vloeibaar in de zon. Hoe heet dat?', 'smelten | stollen | bevriezen'),
  Q('Kaarsvet wordt hard op een koud schoteltje. Hoe heet dat?', 'stollen | smelten | oplossen'),
  Q('Hoe maak je vloeibare boter weer hard?', 'in de koelkast zetten | er water bij doen | er goed in roeren'),
  Q('Je smelt een chocoladereep en laat hem hard worden in een vorm. Wat blijft steeds hetzelfde?', 'het materiaal | de vorm van de reep | hoe hard hij is'),
  V(true, 'Bevriezen gebeurt als water heel koud wordt.'), V(false, 'Kaarsvet stolt als je het warm maakt.'), V(false, 'Kaarsvet kan maar één keer smelten.'), V(true, 'Boter smelt sneller in een hete pan dan op het aanrecht.'));
add('G2-597',
  Q('Welke verandering kan terug?', 'water dat bevriest | een ei dat gebakken wordt | hout dat verbrandt'),
  Q('Welke verandering is voor altijd?', 'deeg dat brood wordt | een T-shirt dat nat wordt | papier dat je vouwt'),
  Q('Een trui is nat. Hoe krijg je de droge trui terug?', 'aan de lijn hangen | in de koelkast leggen | goed uitrekken'),
  Q('Waarom kan verbrand papier niet terug?', 'Het is as geworden. | Het is te klein gevouwen. | Het is te koud geworden.'),
  V(true, 'Een gesmolten ijsblokje kan weer ijs worden.'), V(false, 'Als toast afkoelt, wordt het weer gewoon brood.'), V(true, 'Een gebakken pannenkoek wordt geen beslag meer.'), V(false, 'Een gevouwen blad kun je niet meer openvouwen.'));
add('G2-612',
  Q('Je speelt in de zomer uren buiten. Wat doe je voordat je gaat?', 'mij insmeren | een sjaal omdoen | mijn haar nat maken'),
  Q('Wanneer schijnt de zon het felst?', 'midden op de dag | vroeg in de ochtend | aan het eind van de avond'),
  Q('Je hebt gezwommen op een zonnige dag. Wat doe je daarna?', 'mij opnieuw insmeren | nat in de zon liggen | mijn pet afzetten'),
  Q('Het vriest en je wacht op het plein. Hoe word je warmer?', 'door te bewegen | door stil te staan | door je jas open te doen'),
  V(true, 'Wind maakt dat je het kouder hebt.'), V(false, 'Door dunne wolken heen kun je niet verbranden.'), V(true, 'Bij hitte moet je meer drinken.'), V(false, 'Als iemand duizelig is van de hitte, laat je hem in de zon zitten.'));

/* water */
add('G2-690',
  P('Welk ding zuigt water op?', 'kitchen tools/sponge=(de spons) | 1:caillou=(de steen) | 6:clefer=(de sleutel)'),
  Q('Je giet water van een hoog glas in een brede bak. Wat verandert er?', 'de vorm van het water | hoeveel water het is | hoe zwaar het water is'),
  Q('Keukenpapier zoog 20 druppels op en karton 12. Hoeveel meer zoog het keukenpapier op?', '8 druppels | 12 druppels | 32 druppels'),
  Q('Waarom blijft een druppel op folie liggen?', 'Er zitten geen gaatjes in. | De folie is te koud. | Er zit te veel lucht in.'),
  V(true, 'Papier heeft heel kleine gaatjes waar water in kruipt.'), V(false, 'Water uit een rond glas blijft rond in een vierkante bak.'), V(false, 'Een vloeistof kun je op een stapel leggen.'), V(true, 'Een katoenen handdoek zuigt meer water op dan een plastic tas.'));
add('G2-691',
  Q('Je roert zout door water tot je het niet meer ziet. Waar is het zout?', 'in het water | in de lucht | nergens meer'),
  Q('Wat lost op in water?', 'suiker | zand | olie'),
  Q('Je doet zand in water en wacht even. Wat zie je?', 'Het ligt op de bodem. | Het drijft bovenop. | Het is helemaal weg.'),
  Q('Je giet olie bij water. Waar komt de olie?', 'boven op het water | onder in het glas | overal door het water'),
  V(true, 'Door te roeren lost suiker sneller op.'), V(false, 'Als zout is opgelost, proef je het niet meer.'), V(true, 'In de zee zit opgelost zout.'), V(false, 'Olie en water worden samen één vloeistof.'));
add('G2-744',
  Q('Een plas op het plein is ’s middags weg. Wat is er met het water gebeurd?', 'Het is verdampt. | Het is gestold. | Het is gesmolten.'),
  Q('Twee glazen staan naast elkaar, één met een deksel. Waarin blijft het meeste water?', 'in het glas met deksel | in het glas zonder deksel | in allebei evenveel'),
  Q('Op maandag staat er 20 mm water, op vrijdag 9 mm. Hoeveel is er weg?', '11 mm | 9 mm | 29 mm'),
  Q('Waar droogt de was het snelst?', 'buiten in zon en wind | in een koele kelder | opgevouwen in de mand'),
  V(true, 'Waterdamp in de lucht kun je niet zien.'), V(false, 'Water verdampt pas als het kookt.'), V(false, 'Verdampt water is weg van de aarde.'), V(true, 'Als het warm is, verdampt water sneller.'));
add('G2-745',
  Q('Wat doet een filter?', 'Het houdt vuil tegen. | Het maakt water warm. | Het laat water verdampen.'),
  Q('Welke laag vangt blaadjes en takjes op?', 'het grind | het koffiefilter | het fijne zand'),
  Q('Gefilterd slootwater is helder. Waarom drink je het toch niet?', 'Er kunnen bacteriën in zitten. | Het is te koud geworden. | Er zit te weinig lucht in.'),
  Q('Je wilt weten of je filter werkt. Wat vergelijk je?', 'het water ervoor en erna | het grind en het zand | twee glazen kraanwater'),
  V(true, 'Het water loopt langzaam door de lagen.'), V(false, 'Water uit een filter kun je meteen drinken.'), V(true, 'Een filter houdt blaadjes en modder tegen.'), V(false, 'Water blijft boven op een laag steentjes liggen.'));
add('G2-589',
  Q('Waar is het water zout?', 'in de Noordzee | in het IJsselmeer | in de Rijn'),
  Q('Waar eindigt een rivier meestal?', 'in zee | in de bergen | in een wolk'),
  Q('Wat is er op aarde het meest?', 'zout water | zoet water | ijs'),
  Q('Waar vind je ijs dat het hele jaar blijft?', 'bij de zuidpool | in de Waddenzee | in een sloot in Nederland'),
  V(true, 'Een deel van het zoete water is bevroren.'), V(false, 'Zeewater kun je gewoon drinken.'), V(true, 'Smeltend ijs in de bergen kan een beek worden.'), V(false, 'In het IJsselmeer is het water zout.'));
add('G2-692',
  P('Welk teken betekent: dit kan snel gaan branden?', '!g-vlam=(de vlam) | !g-doodshoofd=(het doodshoofd) | !g-bijtend=(de hand en de druppels)'),
  P('Welk teken waarschuwt voor gif?', '!g-doodshoofd=(het doodshoofd) | !g-bijtend=(de hand en de druppels) | !g-vlam=(de vlam)'),
  Q('Je vindt een fles met een rode ruit erop. Wat doe je?', 'Ik haal er een volwassene bij. | Ik maak hem voorzichtig open. | Ik zet hem ergens anders neer.'),
  Q('Waar horen schoonmaakmiddelen thuis?', 'hoog in een dichte kast | onder de gootsteen | naast de limonade'),
  V(true, 'Een vloeistof die op water lijkt, kan giftig zijn.'), V(false, 'Aan de geur kun je merken of iets giftig is.'), V(true, 'Een schoonmaakmiddel blijft in zijn eigen fles.'), V(false, 'Een klein slokje gif kan geen kwaad.'));

/* gezond blijven */
add('G2-605',
  Q('Je hebt ruzie gehad en slaapt slecht. Wat kan helpen?', 'erover praten met iemand | nog langer opblijven | niets zeggen'),
  Q('Je hebt lang stilgezeten. Wat heeft je lijf nodig?', 'bewegen | nog meer rust | een warm bad'),
  Q('Welke drie horen bij gezond zijn?', 'je lijf, je gevoel, je vrienden | je kleren, je kamer, je tas | je cijfers, je sport, je kracht'),
  Q('Je bent elke ochtend moe. Wat probeer je het eerst?', 'op tijd naar bed gaan | meer snoep eten | langer op een scherm kijken'),
  V(true, 'Samen spelen is goed voor je gevoel én je lijf.'), V(false, 'Iemand in een rolstoel kan niet gezond zijn.'), V(false, 'Praten over je gevoel hoort niet bij gezond leven.'), V(true, 'Ook uitrusten hoort bij gezond leven.'));
add('G2-379',
  Q('Waarom was je je handen voor het eten?', 'Dan spoel je bacteriën weg. | Dan worden je handen warm. | Dan eet je langzamer.'),
  Q('Waarom poets je twee keer per dag je tanden?', 'om gaatjes te voorkomen | om sneller te groeien | om beter te slapen'),
  Q('Waarom heb je slaap nodig?', 'Je lijf en je hoofd rusten uit. | Je krijgt er sterke tanden van. | Je hoeft dan minder te drinken.'),
  Q('Waarom is bewegen goed voor je?', 'Je wordt er sterker en fitter van. | Je hebt dan minder slaap nodig. | Je hoeft dan niet meer te eten.'),
  V(true, 'Na de wc was je je handen met zeep.'), V(false, 'Als je handen schoon lijken, zitten er geen bacteriën op.'), V(false, 'Na het tandenpoetsen mag je nog snoepen.'), V(true, 'Voordat je in de zon gaat, smeer je je in.'));
add('G2-803',
  Q('Wat geeft vooral energie om te rennen?', 'brood | water | een sinaasappel'),
  Q('Wat helpt om je botten sterk te maken?', 'melk | thee | olie'),
  Q('Waarin zitten veel vitamines?', 'in groente | in frisdrank | in chips'),
  Q('Waarom moet je drinken als je zweet?', 'Je lijf verliest vocht. | Je lijf verliest botten. | Je krijgt anders te veel energie.'),
  V(false, 'Van één soort eten krijg je alles wat je nodig hebt.'), V(false, 'Als je veel fruit eet, hoef je geen brood meer.'), V(true, 'Peulvruchten en ei zijn goed voor je spieren.'), V(true, 'De een heeft meer eten nodig dan de ander.'));
add('G2-800',
  Q('Waarom zie je bacteriën niet?', 'Ze zijn te klein. | Ze zijn doorzichtig water. | Ze komen alleen ’s nachts.'),
  Q('Wat gebeurt er in je lijf na een prik?', 'Het leert een virus kennen. | Het stopt met groeien. | Het krijgt nieuw bloed.'),
  Q('Je moet niezen. Wat is het best voor de anderen?', 'in je elleboog niezen | in je hand niezen | in de lucht niezen'),
  Q('Het echte virus komt later. Wat doet een lijf dat geoefend heeft?', 'Het ruimt het virus snel op. | Het wordt altijd erg ziek. | Het laat het virus met rust.'),
  V(true, 'Sommige bacteriën zijn nuttig voor je.'), V(false, 'Een virus is een klein insect.'), V(false, 'Na een prik hoef je je handen niet meer te wassen.'), V(true, 'Je arm kan na een prik een dag pijn doen.'));
add('G2-904',
  Q('Je hebt al weken pijn in je oor. Naar wie ga je?', 'naar de huisarts | naar de tandarts | naar de opticien'),
  Q('Je kies doet pijn als je iets kouds drinkt. Wie helpt?', 'de tandarts | de huisarts | de apotheker'),
  Q('Je hebt je knie een beetje geschaafd. Wat is genoeg?', 'schoonmaken en een pleister | naar het ziekenhuis | 112 bellen'),
  Q('Wat doe je het eerst als je naar de huisarts wilt?', 'bellen voor een afspraak | medicijnen halen | in de spreekkamer gaan zitten'),
  V(true, 'De huisarts kan je naar het ziekenhuis sturen.'), V(false, 'Voor een gewone verkoudheid ga je naar het ziekenhuis.'), V(true, 'Je vertelt de huisarts sinds wanneer iets pijn doet.'), V(false, 'Je krijgt pas een huisarts als je achttien bent.'));
add('G2-802',
  Q('Wanneer kijk je of er een teek op je zit?', 'na het spelen in hoog gras | na het zwemmen in het zwembad | voor het slapen in de winter'),
  Q('Je ziet een teek op je been. Wat doe je?', 'Ik roep meteen een volwassene. | Ik smeer er zeep op. | Ik wacht tot hij vanzelf loslaat.'),
  Q('Waarom schrijf je de datum van een tekenbeet op?', 'Dan weet je hoelang het geleden is. | Dan komt de teek niet meer terug. | Dan groeit het plekje sneller dicht.'),
  Q('De rode plek na een tekenbeet wordt steeds groter. Wat dan?', 'de huisarts bellen | een pleister erop doen | nog een maand wachten'),
  V(true, 'Een teek kan ook in je knieholte zitten.'), V(false, 'In een tuin kan geen teek zitten.'), V(true, 'Hoe eerder een teek eruit is, hoe beter.'), V(false, 'Een teek springt van een boom op je hoofd.'));

/* planten bloeien, dieren veranderen */
add('G2-364',
  Q('Welk deel haalt water uit de grond?', 'de wortel | het blad | de bloem'),
  Q('Welk deel houdt de plant rechtop?', 'de stengel | de bloem | het zaad'),
  Q('Welk deel maakt voedsel met zonlicht?', 'het blad | de wortel | het zaad'),
  Q('Welk deel lokt bijen?', 'de bloem | de stengel | de wortel'),
  V(true, 'Als je een wortel eet, eet je het deel dat onder de grond groeit.'), V(false, 'Een plant kan zonder bladeren goed groeien.'), V(true, 'Door de stengel gaat water naar de bladeren.'), V(false, 'De zaden van een plant zitten in de bladeren.'));
add('G2-903',
  Q('Groeit tuinkers anders in het donker? Je test het. Wat maak je anders?', 'waar de bakjes staan | hoeveel zaadjes erin gaan | hoeveel water je geeft'),
  Q('Hoe ziet tuinkers uit het donker eruit?', 'lang, geel en slap | kort, groen en stevig | lang, groen en stevig'),
  Q('Tuinkers op de vensterbank wordt groen, in de kast geel. Hoe komt dat?', 'door het licht | door de watten | door de zaadjes'),
  Q('Wat meet je om te zien wat het hoogst is geworden?', 'de lengte in centimeters | de kleur van de blaadjes | het aantal dagen'),
  V(true, 'Een zaadje kan in het donker beginnen te groeien.'), V(false, 'Bij een eerlijke proef verander je veel dingen tegelijk.'), V(false, 'De langste plant is de gezondste.'), V(true, 'Bij een eerlijke proef krijgen beide bakjes evenveel water.'));
add('G3-392',
  Q('Welk deel van de bloem heeft vaak een felle kleur?', 'het kroonblad | het kelkblad | de meeldraad'),
  Q('Op welk deel zit het stuifmeel?', 'op de meeldraad | op het kelkblad | op de wortel'),
  Q('Welk deel staat in het midden van de bloem?', 'de stamper | het kelkblad | het kroonblad'),
  Q('Wat doet het kelkblad als de bloem nog een knop is?', 'Het beschermt de knop. | Het lokt de bijen. | Het maakt stuifmeel.'),
  V(true, 'De kelkbladen zitten onder de kroonbladen.'), V(false, 'Het stuifmeel van een bloem zit in de wortel.'), V(true, 'Met een loep zie je het stuifmeel beter.'), V(false, 'De stamper zit aan de buitenkant van de bloem.'));
add('G2-601',
  Q('Wat blijft er aan de haartjes van een bij hangen?', 'stuifmeel | nectar | honing'),
  Q('Waar moet het stuifmeel terechtkomen om een vrucht te laten groeien?', 'op de stamper van een bloem | op de wortel van de plant | in het nest van de bij'),
  Q('Een bloem is bestoven. Wat kan er daarna uit groeien?', 'een vrucht | een bij | een wortel'),
  Q('Wat kun je doen voor de bijen in de buurt?', 'bloemen zaaien | alle bloemen plukken | het gras elke dag maaien'),
  V(true, 'Een hommel kan ook bloemen bestuiven.'), V(false, 'Een bij eet de bladeren van de bloem.'), V(false, 'Zonder bijen en andere insecten krijgen we evenveel fruit.'), V(true, 'Een bij gaat naar veel bloemen achter elkaar.'));
add('G2-365',
  P('Wat komt er uit het ei van een vlinder?', 'forest creatures/caterpillar=(de rups) | su/grodyngel=(het kikkervisje) | su/fjaril-ovan=(de vlinder)'),
  Q('Wat komt er na de rups?', 'de pop | het ei | het kikkervisje'),
  Q('Welk dier verandert ook helemaal van vorm, net als de vlinder?', 'de kikker | de eend | de hond'),
  Q('Wat doet een rups bijna de hele dag?', 'eten | vliegen | eieren leggen'),
  V(true, 'In de pop verandert de rups in een vlinder.'), V(false, 'Een jonge vlinder is een kleine vlinder die nog groeit.'), V(true, 'Een kikker legt eieren in het water.'), V(false, 'Een kikkervisje heeft meteen vier poten.'));
add('G2-857',
  P('Welk dier ademt met kieuwen?', 'su/gadda=(de snoek) | ocean life/seal=(de zeehond) | farm animals/duck=(de eend)'),
  P('Welk dier moet boven water komen om te ademen?', 'ocean life/dolphin=(de dolfijn) | su/gadda=(de snoek) | su/grodyngel=(het kikkervisje)'),
  Q('Waarvoor gebruikt een eend zijn snavel?', 'om eten uit het water te halen | om onder water te ademen | om harder te zwemmen'),
  Q('Een kikkervisje wordt een kikker. Wat krijgt het erbij?', 'poten en longen | vinnen en schubben | veren en een snavel'),
  V(true, 'Een vis haalt zuurstof uit het water.'), V(false, 'Een zeehond heeft kieuwen.'), V(false, 'Een volwassen kikker kan niet op het land leven.'), V(true, 'Zwemvliezen zitten tussen de tenen.'));

/* bouwen en techniek */
add('G2-699',
  P('Waarmee trek je een spijker uit het hout?', 'tools/pliers=(de tang) | tools/screwdriver=(de schroevendraaier) | tools/handsaw=(de zaag)'),
  P('Een plank is te lang. Wat pak je?', 'tools/handsaw=(de zaag) | tools/hammer=(de hamer) | tools/pliers=(de tang)'),
  Q('Wat doe je voordat je gaat zagen?', 'het hout goed vastzetten | het hout nat maken | met de zaag op tafel tikken'),
  Q('Hoe loop je met een schaar door de klas?', 'dicht, met de punten in mijn hand | met de schaar open | met de punt naar voren'),
  V(true, 'Als je timmert, kijk je naar wat je doet.'), V(false, 'Een botte zaag is veiliger dan een scherpe.'), V(true, 'Na het werk ligt het gereedschap weer op zijn plaats.'), V(false, 'Een losse schroef draai je vast met een tang.'));
add('G2-702',
  Q('Wat laat een plattegrond van een huis zien?', 'het huis van boven | het huis van voren | het huis van de zijkant'),
  Q('Op welke tekening zie je hoe hoog een toren is?', 'op de tekening van voren | op de tekening van boven | op de tekening van de bodem'),
  Q('Je bouwt iets na. Wat doe je het eerst?', 'de tekening goed bekijken | het dak erop zetten | de blokken opruimen'),
  Q('Voor één huisje heb je 6 blokken nodig. Hoeveel voor twee huisjes?', '12 blokken | 8 blokken | 6 blokken'),
  V(true, 'Een architect tekent eerst en laat dan bouwen.'), V(false, 'Van boven zie je hoeveel ramen er in de muur zitten.'), V(true, 'Met een goede tekening kan een ander jouw bouwwerk namaken.'), V(false, 'Op een plattegrond zie je hoe hoog een huis is.'));
add('G2-746',
  Q('Wat gebruik je om een zware kast te verplaatsen?', 'een plankje met wieltjes | een schroevendraaier | een langer touw'),
  Q('Je wilt een zware ton in een vrachtauto krijgen. Wat helpt?', 'een schuine plank | een hoge ladder | een lange spijker'),
  Q('Je tilt een steen op met een lange stok. Hoe gaat het lichter?', 'verder van de steen duwen | dichter bij de steen duwen | een kortere stok nemen'),
  Q('Wat is een wip op het speelplein?', 'een hefboom | een wiel | een tandwiel'),
  V(true, 'Een kruiwagen heeft een wiel.'), V(false, 'Een helling maakt de weg korter.'), V(true, 'Met een opener til je een dop makkelijker op.'), V(false, 'Op een wip gaat de zwaarste kant omhoog.'));
add('G2-701',
  Q('Op welke vloer rolt een wagentje het verst?', 'op een gladde vloer | op tapijt | op gras'),
  Q('Een wiel schuurt tegen de doos. Wat gebeurt er?', 'Het wagentje remt af. | Het wagentje rolt verder. | Het wiel wordt groter.'),
  Q('Je wilt weten welk wagentje het verst rolt. Hoe test je eerlijk?', 'allebei van dezelfde helling | het ene harder duwen | elk op een andere vloer'),
  Q('Waar zitten de wielen aan vast?', 'aan de as | aan het dak | aan het touw'),
  V(true, 'Na een test kun je je wagentje verbeteren.'), V(false, 'Een as die vastgeplakt is, draait beter.'), V(true, 'Als de assen scheef zitten, rijdt het wagentje een bocht.'), V(false, 'Een wagentje rolt op tapijt verder dan op een gladde vloer.'));
add('G2-116',
  Q('Waarvoor bouwen mensen in Nederland dijken?', 'om het water tegen te houden | om hoger te kunnen wonen | om de wind tegen te houden'),
  Q('Welk materiaal laat bijna geen water door?', 'klei | zand | grind'),
  Q('Waarom groeit er gras op een dijk?', 'De wortels houden de grond vast. | Het gras drinkt al het water op. | Het gras maakt de dijk hoger.'),
  Q('Wie controleert of de dijken sterk genoeg zijn?', 'het waterschap | de brandweer | de molenaar'),
  V(true, 'Een deel van Nederland ligt lager dan de zee.'), V(false, 'Een dijk van los zand houdt het water het best tegen.'), V(false, 'Een dijk hoeft na het bouwen niet meer nagekeken te worden.'), V(true, 'Als je het zand aandrukt, wordt je dijkje sterker.'));

/* zuinig op de aarde */
add('G2-885',
  Q('Je jas is te klein, maar nog heel. Wat is het best?', 'aan een ander kind geven | bij het restafval doen | in de kast laten hangen'),
  Q('Welke volgorde is het best voor de aarde?', 'minder, nog een keer, recyclen | recyclen, minder, nog een keer | nog een keer, recyclen, minder'),
  Q('Wat is recyclen?', 'van oud materiaal iets nieuws maken | iets bewaren voor later | iets lenen van een ander'),
  Q('De ketting van je fiets ligt eraf. Wat doe je?', 'hem maken | een nieuwe fiets vragen | de fiets wegdoen'),
  V(true, 'Een glazen pot kun je opnieuw gebruiken.'), V(false, 'Recyclen kost geen stroom en geen water.'), V(true, 'In de kringloopwinkel koop je spullen die al gebruikt zijn.'), V(false, 'Als iets gerecycled kan worden, mag je er zoveel van gebruiken als je wilt.'));
add('G2-693',
  Q('Je neemt water mee naar school. Wat geeft geen afval?', 'een fles die je weer vult | een pakje met een rietje | een bekertje van plastic'),
  Q('In welke bak hoort een bananenschil?', 'gft | papier | pmd'),
  Q('In welke bak hoort een leeg blikje zonder statiegeld?', 'pmd | gft | papier'),
  Q('Eén lunch geeft 3 stuks afval. Hoeveel is dat in vijf dagen?', '15 stuks | 8 stuks | 5 stuks'),
  V(true, 'Een broodtrommel gebruik je elke dag opnieuw.'), V(false, 'Een appel is al ingepakt en heeft een zakje nodig.'), V(true, 'Een fles met statiegeld breng je terug naar de winkel.'), V(false, 'In elke gemeente zijn de regels voor afval hetzelfde.'));
add('G2-694',
  Q('Je poetst je tanden. Wanneer is de kraan dicht?', 'tijdens het poetsen | alleen ’s nachts | alleen bij het spoelen'),
  Q('Je gaat als laatste uit het lokaal. Wat doe je?', 'het licht uitdoen | de kraan opendraaien | het raam op een kier zetten'),
  Q('Wat bespaart het meeste water?', 'korter douchen | warmer douchen | later douchen'),
  Q('Een douche gebruikt 8 liter per minuut. Hoeveel is dat in 2 minuten?', '16 liter | 10 liter | 8 liter'),
  V(true, 'Wie korter doucht, spaart water en warmte.'), V(false, 'Een druppelende kraan verspilt geen water.'), V(false, 'Een lamp in een lege kamer gebruikt geen stroom.'), V(true, 'Met een trui aan kan de verwarming een beetje lager.'));

Object.assign(T, require('./_nl-world-2-checks-data-soc.js')({ V, P, Q }));

/** the tasks of the parts the teacher watches (forms A and B) */
const WRITE = {
  'G2-381': [{ id: 'sloot', prompt: 'Vertel over de sloot op de foto. Zeg wat er leeft en wat het daar vindt.' }, { id: 'weiland', prompt: 'Vertel over het weiland op de foto. Zeg wat er leeft en wat het daar vindt.' }],
  'G2-700': [{ id: 'blokken', prompt: 'Bouw met tien blokken een toren die blijft staan als ik met een map wapper. Test hem en maak hem beter.' }, { id: 'muur', prompt: 'Bouw met tien blokken een muur die blijft staan als ik met een map wapper. Test hem en maak hem beter.' }],
  'G2-586': [{ id: 'blokken', prompt: 'Hier staat een bouwwerk van tien blokken. Maak er iets anders van en vertel wat hetzelfde is gebleven.' }, { id: 'doosjes', prompt: 'Hier staat een bouwwerk van tien lege doosjes. Maak er iets anders van en vertel wat hetzelfde is gebleven.' }],
  'G2-614': [{ id: 'bal', prompt: 'Praat samen: wat doen we op het plein met de bal? Luister naar elkaar en maak één afspraak.' }, { id: 'leesplek', prompt: 'Praat samen: wie mag er in de leeshoek zitten? Luister naar elkaar en maak één afspraak.' }],
  'G2-808': [{ id: 'stift', prompt: 'De ene pop pakt een stift af van de andere pop. Wat kan de andere pop zeggen? Maak een ik-zin.' }, { id: 'beurt', prompt: 'De ene pop laat de andere pop nooit aan de beurt. Wat kan de andere pop zeggen? Maak een ik-zin.' }],
  'G2-625': [{ id: 'straat', prompt: 'Kijk naar de oude foto van een straat. Vertel wat je ziet en wat je denkt. Stel een vraag.' }, { id: 'school', prompt: 'Kijk naar de oude foto van een klas. Vertel wat je ziet en wat je denkt. Stel een vraag.' }],
  'G2-777': [{ id: 'ravi-salma', prompt: 'Lees de tabel over de vier kinderen. Vergelijk Ravi en Salma: wat is hetzelfde en wat is anders?' }, { id: 'yuki-daan', prompt: 'Lees de tabel over de vier kinderen. Vergelijk Yuki en Daan: wat is hetzelfde en wat is anders?' }],
  'G2-117': [{ id: 'van-links', prompt: 'Je komt bij de haaientanden die op het plein zijn getekend. Er komt iemand van links. Sla daarna linksaf. Zeg hardop wat je doet.' }, { id: 'van-rechts', prompt: 'Je komt bij de haaientanden die op het plein zijn getekend. Er komt iemand van rechts. Sla daarna linksaf. Zeg hardop wat je doet.' }],
  'G2-686': [{ id: 'val', prompt: 'De buurvrouw is gevallen en antwoordt niet. Je bent alleen met haar. Bel met de telefoon van karton naar 112.' }, { id: 'rook', prompt: 'Er komt rook uit het raam van een schuur. Er is geen volwassene bij. Bel met de telefoon van karton naar 112.' }],
};
module.exports = { T, WRITE };
