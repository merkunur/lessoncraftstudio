/**
 * _nl-world-3-checks-data.js: the questions of the checks of the Dutch groep 5 world units (batch nl-units-world-3, 2026-12-23),
 * read by nl.world-3-checks.js. Written for these checks; none stands on a worksheet. The child reads the question itself or
 * listens while the teacher reads it aloud. The units « Natuur en techniek » stand here, « Mens en maatschappij » in _nl-world-3-checks-data-soc.js.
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
/* zon, aarde en ruimte */
add('G3-432',
  Q('Het is ochtend en de zon komt net op. Naar welke kant kijk je als je haar ziet?', 'het oosten | het westen | het noorden'),
  Q('Je staat met je gezicht naar het noorden. Waar is het zuiden?', 'achter je | voor je | links van je'),
  Q('Je loopt naar het oosten en draait je een halve slag om. Welke kant loop je nu op?', 'het westen | het zuiden | het oosten'),
  Q('Waarvoor is een kompas handig?', 'om een richting te vinden | om de tijd af te lezen | om de temperatuur te meten'),
  V(true, 'Midden op de dag wijst een schaduw ongeveer naar het noorden.'), V(false, 'In de avond zie je de zon in het oosten ondergaan.'), V(true, 'Op de meeste kaarten ligt het noorden bovenaan.'), V(false, 'De zon staat midden op de dag in het noorden.'));
add('G3-916',
  Q('Bij ons is het nacht. Hoe komt dat?', 'Onze kant is van de zon af gedraaid. | De maan staat voor de zon. | De zon schijnt dan even niet.'),
  Q('Wat doet de aarde in één jaar?', 'Ze draait één keer om de zon. | Ze draait één keer om haar as. | Ze draait één keer om de maan.'),
  Q('Het is volle maan. Wanneer is het weer volle maan?', 'na vier weken | na één week | na een jaar'),
  Q('In een model is de lamp de zon. Wat is dan de grote bal die ronddraait?', 'de aarde | de maan | een ster'),
  V(false, 'Als het bij ons dag is, is het overal op aarde dag.'), V(true, 'Zolang de aarde draait, wisselen dag en nacht elkaar af.'), V(false, 'De zon draait in een dag om de aarde.'), V(true, 'De maan draait altijd om de aarde.'));
add('G3-395',
  Q('Welke planeet staat het dichtst bij de zon?', 'Mercurius | Venus | Mars'),
  Q('Welke planeet is de grootste?', 'Jupiter | de aarde | Neptunus'),
  Q('Welke van deze planeten is van steen?', 'Mars | Saturnus | Jupiter'),
  Q('Wat is de zon?', 'een ster | een planeet | een maan'),
  V(true, 'De aarde is een kleine planeet van steen.'), V(false, 'De maan is een van de acht planeten.'), V(false, 'Neptunus staat dichter bij de zon dan de aarde.'), V(true, 'Alle acht planeten draaien om de zon.'));
add('G3-220',
  Q('Wie was de eerste mens in de ruimte?', 'Joeri Gagarin | Neil Armstrong | André Kuipers'),
  Q('Wat deed Neil Armstrong in 1969?', 'Hij stapte op de maan. | Hij vloog als eerste mens in de ruimte. | Hij landde op de planeet Mars.'),
  Q('Welke Nederlander ging het eerst de ruimte in?', 'Wubbo Ockels | André Kuipers | Joeri Gagarin'),
  Q('Op een tijdlijn staat een punt verder naar rechts. Wat weet je dan?', 'Het is later gebeurd. | Het is belangrijker. | Het duurde langer.'),
  V(true, 'Valentina Teresjkova was de eerste vrouw in de ruimte.'), V(true, 'De maanlanding was later dan de vlucht van Gagarin.'), V(false, 'Wubbo Ockels liep op de maan.'), V(false, 'André Kuipers ging eerder de ruimte in dan Wubbo Ockels.'));

/* het bos */
add('G3-712',
  Q('In welke laag vind je de kruin van een oude beuk?', 'in de boomlaag | in de struiklaag | in de kruidlaag'),
  Q('Je loopt door het bos en een plant komt tot je knie. In welke laag hoort hij?', 'in de kruidlaag | in de moslaag | in de boomlaag'),
  Q('Waarom is het in de zomer donker op de bosgrond?', 'De bladeren houden licht tegen. | De grond is er altijd nat. | Het mos neemt al het licht weg.'),
  Q('Welke laag ligt het dichtst bij de grond?', 'de moslaag | de struiklaag | de kruidlaag'),
  V(true, 'Een hazelaar hoort bij de struiklaag.'), V(false, 'Mossen worden ongeveer net zo hoog als een struik.'), V(false, 'Een eik groeit zijn hele leven in de kruidlaag.'), V(true, 'De struiklaag is hoger dan de kruidlaag.'));
add('G3-713',
  Q('In een voedselweb wijst een pijl van de eikel naar de muis. Wat betekent dat?', 'De muis eet de eikel. | De eikel valt op de muis. | De muis woont in de eik.'),
  Q('Lees de keten: eikenblad, rups, mees. Wat eet de mees?', 'de rups | het eikenblad | de rups en het eikenblad'),
  Q('In het bos zijn geen rupsen meer. Wat gebeurt er?', 'De mees vindt minder eten. | De uil gaat gras eten. | De eik krijgt geen bladeren.'),
  Q('Waarom heet het een web en geen keten?', 'Veel ketens zitten aan elkaar vast. | Er wonen spinnen in. | Het begint en eindigt bij de mens.'),
  V(true, 'Een uil en een vos kunnen allebei een muis eten.'), V(false, 'Een ree eet muizen en rupsen.'), V(true, 'Als er weinig muizen zijn, moet de uil langer zoeken.'), V(false, 'Een plant in een voedselweb eet de dieren eromheen op.'));
add('G3-714',
  Q('Je meet weinig zon bij de grond en het is er koel. Waar ben je waarschijnlijk?', 'in het bos | in het weiland | midden op de vijver'),
  Q('Welk dier heeft de vijver echt nodig?', 'de karper | de haas | de specht'),
  Q('Twee groepjes vergelijken plekken. Wat doen ze op beide plekken hetzelfde?', 'Ze meten op dezelfde manier. | Ze vinden dezelfde dieren. | Ze zoeken tot ze iets moois zien.'),
  Q('Waar broedt een kievit?', 'op de grond in het weiland | hoog in een boom | in het riet onder water'),
  V(false, 'Een waterlelie kan goed groeien in droog gras.'), V(true, 'In een vijver leven ook insecten.'), V(true, 'Een weiland krijgt meer zon op de grond dan een bos.'), V(false, 'Een bos en een weiland zijn een goede plek voor dezelfde dieren.'));
add('G3-598',
  P('Welk dier waarschuwt met zijn felle kleur dat het vies smaakt?', 'su/nyckelpiga-ovan=(het lieveheersbeestje) | su/hare=(de haas) | su/mol=(de mol)'),
  Q('Een schol ligt plat op de zandbodem. Waarom zie je hem bijna niet?', 'Hij heeft de kleur van het zand. | Hij is zo klein als een korrel. | Hij is doorzichtig.'),
  Q('Een haas met een schutkleur hoort iets. Wat kan hij het best doen om niet op te vallen?', 'stil blijven zitten | een rondje rennen | rechtop gaan staan'),
  Q('Waarvoor gebruikt een roofdier een schutkleur?', 'om dichterbij te komen | om warm te blijven | om sneller te rennen'),
  V(false, 'Een bruin dier is op sneeuw moeilijk te zien.'), V(true, 'Een schutkleur werkt op de ene plek beter dan op de andere.'), V(false, 'Alle dieren hebben een schutkleur.'), V(true, 'De felle kleuren van een wesp waarschuwen andere dieren.'));
add('G2-380',
  P('Welk dier heeft de juiste poten om te zwemmen?', 'farm animals/duck=(de eend) | forest creatures/woodpecker=(de specht) | farm animals/chicken=(de kip)'),
  Q('Een dier is grijs, heeft een dikke vetlaag en vinnen. Waar leeft het?', 'in zee | in een boom | in het weiland'),
  Q('Een dier heeft grote ogen en jaagt in het donker. Wie past daarbij?', 'de uil | de koe | de vlinder'),
  Q('Waarom past een kameel goed bij de woestijn?', 'Hij kan lang zonder drinken. | Hij graaft diepe gangen. | Hij eet zand en stenen.'),
  V(true, 'Een mol heeft sterke voorpoten om te graven.'), V(false, 'Een vis kan een tijdje op het land leven met zijn kieuwen.'), V(true, 'Aan het lijf van een dier zie je vaak waar het leeft.'), V(false, 'Een ijsbeer heeft een dunne vacht tegen de kou.'));
add('G3-924',
  Q('Waarom gaat een zwaluw in de herfst weg?', 'Er zijn hier dan te weinig insecten. | Hij zoekt een ander nest. | Hij kan niet tegen regen.'),
  Q('Hoe komt de egel de winter door?', 'Hij slaapt maanden onder bladeren. | Hij vliegt naar Afrika. | Hij eet elke dag noten.'),
  Q('Welk dier houdt geen winterslaap?', 'de haas | de vleermuis | de egel'),
  Q('Wat doet een haas als het koud wordt?', 'Hij krijgt een dikkere vacht. | Hij kruipt weg in de modder van een sloot. | Hij vliegt naar Afrika.'),
  V(false, 'Een kikker krijgt in de winter een dikke vacht.'), V(true, 'Een eekhoorn eet in de winter van zijn voorraad.'), V(true, 'In de winter vindt een vogel minder insecten.'), V(false, 'Een koolmees vliegt in de herfst naar Afrika.'));
add('G3-928',
  Q('Hoe zijn er weer wolven in Nederland gekomen?', 'Ze liepen vanuit Duitsland hierheen. | Ze zijn uit de dierentuin ontsnapt. | Mensen hebben ze gebracht.'),
  Q('Wat is een roedel?', 'een familie wolven | een groep schapen | een hondenhok'),
  Q('Je ziet een hond die je niet kent. Wat doe je eerst?', 'aan het baasje vragen of het mag | de hond over zijn kop aaien | hem iets te eten geven'),
  Q('Waarom zetten boeren een hek met stroom om hun schapen?', 'tegen de wolf | tegen de kou | tegen wandelaars'),
  V(true, 'De hond stamt af van de wolf.'), V(false, 'Een wolf eet het liefst gras.'), V(false, 'Als je een wolf ziet, ren je het hardst weg.'), V(true, 'Een wolf leeft meestal met zijn familie.'));

/* weer en klimaat */
add('G3-864',
  Q('Maandag was het 9 graden, dinsdag 13. Hoeveel graden warmer was het dinsdag?', '4 graden | 22 graden | 3 graden'),
  Q('Waarmee vang je op hoeveel regen er valt?', 'met een regenmeter | met een thermometer | met een windvaan'),
  Q('Waarom hangt een thermometer in de schaduw?', 'Zonlicht maakt hem te warm. | Dan kan hij niet nat worden. | Dan kun je hem beter lezen.'),
  Q('In een grafiek van de temperatuur is de staaf van woensdag het hoogst. Wat betekent dat?', 'Woensdag was het warmst. | Woensdag duurde het langst. | Woensdag is het laatst gemeten.'),
  V(true, 'Je meet het weer het best elke dag op dezelfde tijd.'), V(false, 'Een windvaan laat zien hoe hard het regent.'), V(true, 'In een tabel kun je de metingen van een week vergelijken.'), V(false, 'Je mag gemeten getallen veranderen als ze raar lijken.'));
add('G3-904',
  Q('Er staat: windkracht 7. Wat betekent dat?', 'Het waait hard. | Het wordt 7 graden. | Het regent 7 uur.'),
  Q('De kans op regen is heel klein. Wat neem je mee naar het park?', 'een pet | een paraplu | laarzen'),
  Q('Je gaat fietsen. Er komt onweer. Wat doe je?', 'een andere dag kiezen | een snellere route kiezen | onder een boom schuilen'),
  Q('Een weerbericht geldt voor zaterdag. Wat weet je over zondag?', 'nog niets | dat het warmer wordt | dat het hetzelfde wordt'),
  V(true, 'Een weerbericht vertelt wat er waarschijnlijk komt.'), V(false, 'Een kleine kans op regen betekent dat het zeker droog blijft.'), V(false, 'Bij windkracht 2 kun je je bijna niet staande houden.'), V(true, 'Een oud weerbericht helpt je niet voor morgen.'));
add('G3-903',
  Q('Waarom is het in Den Helder in de zomer meestal koeler dan in Maastricht?', 'Den Helder ligt aan zee. | Den Helder ligt hoger. | Maastricht heeft minder regen.'),
  Q('In een tabel staat bij een stad 800 mm. Wat is daar gemeten?', 'de regen in een jaar | de hoogte van de stad | de uren zon in een maand'),
  Q('Stad A krijgt 820 mm regen per jaar, stad B 750 mm. Hoeveel krijgt A meer?', '70 mm | 80 mm | 170 mm'),
  Q('Wat betekent een gemiddelde temperatuur?', 'hoe warm het meestal is | de hoogste ooit gemeten | de temperatuur van vandaag'),
  V(true, 'In heel Nederland kan het op dezelfde dag verschillend weer zijn.'), V(false, 'Hoe meer zon, hoe meer regen er valt.'), V(true, 'Aan zee waait het vaak meer dan ver van de zee.'), V(false, 'De Bilt is een dorp in Zuid-Limburg.'));
add('G3-927',
  Q('Welk seizoen hoort bij een gemiddelde van 4 graden?', 'de winter | de zomer | de lente'),
  Q('In de grafiek gaat de lijn van maart naar mei omhoog. Wat gebeurt er dan?', 'Het wordt warmer. | De dagen worden korter. | Het regent meer.'),
  Q('In de zomer is het gemiddeld 17 graden, in de winter 4. Hoeveel verschil is dat?', '13 graden | 21 graden | 14 graden'),
  Q('In welk seizoen vallen de bladeren van de bomen?', 'in de herfst | in de lente | in de winter'),
  V(true, 'In een klimaatgrafiek staan gemiddelden van veel jaren.'), V(false, 'De herfst begint warm en eindigt nog warmer.'), V(true, 'Elke maand heeft een eigen gemiddelde temperatuur.'), V(false, 'In een lijngrafiek kun je geen temperaturen aflezen.'));
add('G3-865',
  Q('Welk klimaat past bij veel regen en veel warmte?', 'het regenwoud | de woestijn | het poolgebied'),
  Q('Een plek heeft bijna geen regen en is overdag heel heet. Hoe heet dat klimaat?', 'woestijn | gematigd | poolgebied'),
  Q('Hoe is het klimaat in Nederland?', 'gematigd | tropisch | poolklimaat'),
  Q('Een plant kan lang zonder water. Waar past hij het best?', 'in de woestijn | in het regenwoud | in een sloot'),
  V(false, 'Weer en klimaat betekenen hetzelfde.'), V(true, 'Het klimaat vertelt hoe het weer in veel jaren is.'), V(true, 'In het poolgebied is het lang koud.'), V(false, 'In een woestijn valt meer regen dan in Nederland.'));

/* magneten en elektriciteit */
add('G3-722',
  Q('Twee magneten duwen elkaar weg. Welke polen liggen tegenover elkaar?', 'noord en noord | noord en zuid | dat kan niet'),
  Q('Waar is een staafmagneet het sterkst?', 'aan de uiteinden | in het midden | op elke plek even sterk'),
  Q('Je breekt een magneet doormidden. Wat heb je nu?', 'twee magneten met elk twee polen | twee helften zonder polen | één noordpool en één zuidpool'),
  Q('Welk ding trekt een magneet aan?', 'een stalen schroef | een gum | een houten knijper'),
  V(true, 'Een noordpool en een zuidpool trekken elkaar aan.'), V(false, 'Een magneet trekt een gouden ring aan.'), V(true, 'Een magneet kan door papier heen werken.'), V(false, 'Een magneet heeft maar één pool.'));
add('G3-863',
  Q('Magneet A pakt een paperclip op 2 cm, magneet B op 6 cm. Welke werkt verder?', 'magneet B | magneet A | allebei even ver'),
  Q('Waarom meet je elke magneet drie keer?', 'dan is de uitkomst betrouwbaarder | dan wordt de magneet sterker | dan is de proef sneller klaar'),
  Q('Wat moet hetzelfde blijven als je magneten vergelijkt?', 'de paperclip | de magneet | de uitkomst'),
  Q('Je meet 4, 5 en 9 cm. Welke meting doe je over?', 'de meting van 9 cm | de meting van 4 cm | geen enkele meting'),
  V(false, 'Aan de grootte zie je hoe sterk een magneet is.'), V(true, 'De ene magneet trekt van verder weg dan de andere.'), V(false, 'Elke magneet is even sterk.'), V(true, 'Je schrijft je metingen op voordat je vergelijkt.'));
add('G3-584',
  Q('Je trekt een trui uit en je haren staan overeind. Wat is er gebeurd?', 'Je haren zijn opgeladen. | Je haren zijn nat geworden. | Er is een zuchtje wind.'),
  Q('Je wrijft een ballon op je haar. Wat blijft er even aan de ballon hangen?', 'papiersnippers | een gum | een knikker'),
  Q('Waarom moet het droog zijn voor deze proef?', 'De lading verdwijnt anders. | Water maakt de ballon te zwaar. | Natte snippers worden kleiner.'),
  Q('Je voelt een prikje als je de deurklink pakt. Wat is dat?', 'een klein vonkje | een scherpe rand | een druppel water'),
  V(true, 'Twee ballonnen met dezelfde lading duwen elkaar weg.'), V(false, 'De ballon plakt door lijm aan de muur.'), V(true, 'Door wrijven kan iets een lading krijgen.'), V(false, 'Statische elektriciteit komt uit het stopcontact.'));
add('G3-723',
  P('Bij welke kring brandt het lampje?', '3:kretsok=(de draad is rond) | 3:kretsglapp=(de draad is los) | 3:kretsoppen=(de schakelaar staat open)', undefined, { px: 58 }),
  Q('Waarvan maak je een schakelaar in je eigen stroomkring het best?', 'van een paperclip | van een lucifer | van een stukje papier'),
  P('Wat laat stroom door?', '3:kretsgem=(de paperclip) | 3:kretssudd=(de gum) | 3:kretsglapp=(de losse draad)', undefined, { px: 58 }),
  Q('Je zet de schakelaar open. Wat gebeurt er met het lampje?', 'Het gaat uit. | Het gaat harder branden. | Het wordt heel warm.'),
  V(false, 'Hout laat stroom goed door.'), V(true, 'Een batterij heeft een plus en een min.'), V(false, 'Een schakelaar laadt de batterij weer op.'), V(true, 'Een munt van koper is een geleider.'));
add('G3-724',
  Q('Je ziet een snoer waar koper uit komt. Wat doe je?', 'niet aanraken en iemand halen | er plakband omheen doen | het snoer verplaatsen'),
  Q('Wie haal je bij een kapot stopcontact?', 'een volwassene | een vriendje | je kleine zusje'),
  Q('Je vlieger hangt in een kabel met stroom. Wat doe je met het touw?', 'loslaten | hard trekken | eromheen draaien'),
  Q('Waarom raak je met natte handen geen stekker aan?', 'Water kan stroom doorlaten. | De stekker wordt vies. | Je handen worden koud.'),
  V(true, 'Je trekt aan de stekker en niet aan het snoer.'), V(false, 'Een telefoon die oplaadt, mag je gerust onder je kussen leggen.'), V(true, 'Een gele driehoek met een bliksem waarschuwt voor stroom.'), V(false, 'Je mag wel even kijken wat er in een stroomkast zit.'));
add('G3-725',
  P('Wat maakt stroom van zonlicht?', 'su/solaranlage=(zonnepanelen) | su/windrad=(een windmolen) | su/wasserkraftwerk=(een waterkrachtcentrale)', undefined, { px: 58 }),
  Q('Welke bron raakt op?', 'aardgas | wind | zonlicht'),
  Q('Hoe bespaar je thuis energie?', 'de verwarming een graad lager | de lampen de hele nacht aan | een raam open bij de verwarming'),
  Q('Waarom staan er veel windmolens op zee?', 'Daar waait het hard. | Daar is het water dieper. | Daar kun je ze niet zien.'),
  V(false, 'Zonlicht raakt op, net als steenkool.'), V(true, 'Een windmolen maakt stroom zonder iets te verbranden.'), V(false, 'Aardgas maken we van zonlicht.'), V(true, 'Korter douchen bespaart energie.'));

/* het menselijk lichaam */
add('G3-215',
  Q('Je buigt je arm. Wat doet de spier aan de voorkant?', 'Hij wordt korter en dikker. | Hij wordt langer en dunner. | Hij doet niets.'),
  Q('Waarvoor heeft je lichaam botten?', 'Ze maken je stevig. | Ze trekken aan je spieren. | Ze geven je warmte.'),
  Q('Hoe heet de plek waar twee botten samenkomen?', 'een gewricht | een spier | een pees'),
  Q('Het hart pompt je bloed rond. Wat is het hart?', 'een spier | een bot | een gewricht'),
  V(true, 'Je knie is een gewricht.'), V(false, 'Een spier kan een bot wegduwen.'), V(false, 'Zonder spieren kan je skelet gewoon bewegen.'), V(true, 'Je hoofd wordt beschermd door de schedel.'));
add('G3-216',
  Q('Je springt een minuut op en neer. Wat doet je hart?', 'Het klopt sneller. | Het klopt langzamer. | Het staat even stil.'),
  Q('Waarom tel je je hartslag eerst in rust?', 'dan kun je vergelijken | dan word je rustig | dan is je duim warm'),
  Q('Je telt 40 slagen in een halve minuut. Hoeveel zijn het in één minuut?', '80 slagen | 20 slagen | 60 slagen'),
  Q('Waarmee tel je je hartslag het best?', 'met twee vingers | met je duim, want die is sterk | met je hele hand'),
  V(true, 'Je kunt je hartslag voelen aan je pols.'), V(false, 'Je hart klopt alleen als je beweegt.'), V(false, 'Na het sporten klopt je hart direct weer in rust.'), V(true, 'Je hart pompt bloed door je hele lichaam.'));
add('G3-217',
  Q('Waar komen de voedingsstoffen in je bloed?', 'in de dunne darm | in je mond | in de slokdarm'),
  Q('Wat doet de maag met je eten?', 'Ze kneedt het tot een papje. | Ze maakt er poep van. | Ze stuurt het naar je hart.'),
  Q('Welke stap komt het eerst?', 'kauwen | het water uit de rest halen | de maag kneedt'),
  Q('Hoelang duurt de reis van een boterham door je lijf?', 'één tot drie dagen | één uur | een hele maand'),
  V(false, 'In je maag zitten tanden die het eten fijnmaken.'), V(true, 'Spuug maakt een hap eten glad.'), V(true, 'Goed kauwen maakt het werk van je maag lichter.'), V(false, 'Vanuit je maag gaat het eten meteen naar buiten.'));
add('G3-419',
  Q('Op een pak staat “bevat melk” in vette letters. Voor wie is dat belangrijk?', 'voor wie geen melk mag | voor wie dorst heeft | voor wie van melk houdt'),
  Q('Waar zoek je hoeveel suiker ergens in zit?', 'in het vakje met voedingswaarde | bij de prijs | op de voorkant bij de foto'),
  Q('Op het pak staat groot: “Met fruit!” Wat weet je dan nog niet?', 'hoeveel suiker erin zit | wat er op de voorkant staat | welk woord groot gedrukt is'),
  Q('Een klasgenoot mag geen noten. Wat doe je met een traktatie?', 'eerst het etiket lezen | een klein stukje laten proeven | noten eraf halen en geven'),
  V(true, 'Een allergeen kan iemand echt ziek maken.'), V(false, 'Op het etiket staan de allergenen zo klein, dat je ze moet raden.'), V(true, 'Suiker staat soms onder een andere naam op het etiket.'), V(false, 'Als er een foto van een appel op staat, is het gezond.'));
add('G3-726',
  Q('Je loopt een donkere kelder in. Wat doen je pupillen?', 'Ze worden groter. | Ze worden kleiner. | Ze verdwijnen.'),
  Q('Een vlieg komt op je gezicht af. Wat gaat er dicht?', 'je ooglid | je iris | je pupil'),
  Q('Er zit een korreltje zand in je oog en je oog gaat tranen. Waar is dat goed voor?', 'Het zand spoelt weg. | Je oog krijgt meer kleur. | Je kunt dan beter in het donker zien.'),
  Q('Wat is de iris?', 'de gekleurde ring | het gat in het midden | het vel dat dichtgaat'),
  V(true, 'Door de pupil komt licht in je oog.'), V(false, 'Wimpers zorgen voor de kleur van je oog.'), V(true, 'Je knippert vaak zonder eraan te denken.'), V(false, 'In fel licht worden je pupillen groter.'));
add('G3-212',
  Q('Wat voelt iemand die braille leest?', 'puntjes op papier | een trilling in de stok | warme lucht'),
  Q('Hoe helpt een hoortoestel?', 'Het maakt geluid harder. | Het schrijft op wat er gezegd wordt. | Het laat handen praten.'),
  Q('Een meisje praat met haar handen. Wat gebruikt ze?', 'gebarentaal | braille | een hoortoestel'),
  Q('Er loopt een geleidehond aan het werk. Wat doe je?', 'hem met rust laten | hem even aaien | hem iets lekkers geven'),
  V(false, 'Iemand die niet kan zien, kan ook niet horen.'), V(true, 'Een witte stok voelt de weg af.'), V(true, 'Je vraagt eerst of iemand hulp wil.'), V(false, 'Een bril is voor mensen die niets horen.'));
add('G3-604',
  Q('Wat helpt om goed te slapen?', 'elke avond ongeveer dezelfde bedtijd | een spannend filmpje kijken | cola bij het avondeten'),
  Q('Waarom gaat de telefoon ’s nachts de slaapkamer uit?', 'Je ligt dan rustiger. | De batterij gaat dan leeg. | Je wordt er sterker van.'),
  Q('Je gaat om half acht slapen en slaapt elf uur. Hoe laat word je wakker?', 'half zeven | half acht | zeven uur'),
  Q('Welke activiteit is bewegen?', 'buitenspelen | een filmpje kijken | een puzzel maken'),
  V(true, 'In je slaap herstelt je lichaam.'), V(false, 'Kinderen hebben minder slaap nodig dan volwassenen.'), V(true, 'Tussendoor even bewegen is goed voor je lijf.'), V(false, 'Een druk spel voor bed maakt je lekker moe.'));
add('G3-887',
  Q('Je hebt een brandwond op je hand. Wat doe je eerst?', 'lauw water erover | er tandpasta op smeren | er een pleister op plakken'),
  Q('Je hebt een bloedneus. Hoe houd je je hoofd?', 'een beetje naar voren | ver naar achteren | op je schouder'),
  Q('Iemand is gevallen en antwoordt niet. Er is geen volwassene. Wat doe je?', '112 bellen en erbij blijven | wachten tot het overgaat | rechtop zetten en laten lopen'),
  Q('Wat doe je met een schaafwond?', 'schoonspoelen met water | er met je vingers aan zitten | er een oude zakdoek op doen'),
  V(true, 'Bij een bloedneus knijp je je neus een tijdje dicht.'), V(false, 'Een brandwond koel je met ijs uit de vriezer.'), V(true, 'Aan een korstje kun je beter niet krabben.'), V(false, 'Een blaar prik je het best meteen open.'));

/* water */
add('G3-919',
  Q('Je giet honing van een pot in een bord. Wat is honing?', 'vloeibaar | vast | een gas'),
  Q('Wat past bij een gas?', 'Het vult de hele ruimte. | Het houdt zijn eigen vorm. | Het ligt onderin een glas.'),
  Q('Je ruikt soep in de gang. Hoe komt dat?', 'De geur verspreidt zich door de lucht. | De soep kookt over de rand van de pan heen. | De gang is kouder dan de keuken.'),
  Q('Welk ding is vast?', 'een lepel | limonade | stoom'),
  V(true, 'Een ijsblokje is water in vaste vorm.'), V(false, 'Lucht is niets.'), V(true, 'Vloeibare stof neemt de vorm van de beker aan.'), V(false, 'Een gas kun je altijd zien.'));
add('G3-719',
  Q('Aan het deksel van een pan met heet water hangen druppels. Wat is er gebeurd?', 'damp werd water | water werd damp | ijs werd water'),
  Q('Een plas droogt op in de zon. Waar is het water nu?', 'in de lucht | in de zon | nergens meer'),
  Q('Boter wordt in de koelkast weer hard. Hoe heet dat?', 'stollen | smelten | verdampen'),
  Q('Waar droogt je natte jas het snelst?', 'bij een warme verwarming | in een koude schuur | in een plastic tas'),
  V(true, 'IJs smelt sneller op een warme plek.'), V(false, 'Als water verdampt, wordt het ijs.'), V(false, 'Als waterdamp afkoelt, gaat ze smelten.'), V(true, 'Smelten kun je weer terugdraaien door iets af te koelen.'));
add('G3-385',
  Q('Waardoor verdampt zeewater?', 'de warmte van de zon | het zout in de zee | de wind van een schip'),
  Q('Waaruit bestaat een wolk?', 'heel kleine druppels water | rook uit fabrieken en schoorstenen | warme lucht'),
  Q('Waar stroomt een rivier naartoe?', 'naar zee | naar de bergen | naar een wolk'),
  Q('Hoe komt het water weer op de aarde?', 'als regen of sneeuw | als wind | als zonlicht'),
  V(true, 'Regenwater kan in de grond zakken.'), V(false, 'Regen smaakt zout, want het water komt uit zee.'), V(true, 'Het water op aarde gaat steeds rond.'), V(false, 'Water uit de grond komt nooit meer in zee.'));
add('G3-067',
  Q('Wat was ons drinkwater eerst?', 'grondwater | zeewater | slootwater'),
  Q('Waarvoor dient het zand in het drinkwaterbedrijf?', 'Het houdt vuil tegen. | Het maakt water zoet. | Het verwarmt het water.'),
  Q('Je drinkt niet uit de sloot. Waarom niet?', 'Er kan vuil in zitten dat je niet ziet. | Slootwater is altijd te koud om te drinken. | Slootwater smaakt naar zout.'),
  Q('Wat gebeurt er voordat het water door de leiding gaat?', 'een laborant test het | het wordt gekookt | er gaat zout bij'),
  V(false, 'Kraanwater komt rechtstreeks uit de rivier.'), V(true, 'Een waterdruppel legt een lange weg af naar je kraan.'), V(true, 'Drinkwater wordt getest voordat het naar de kraan gaat.'), V(false, 'Water uit een regenton is goed drinkwater.'));
add('G3-721',
  Q('Welke wasbeurt is het zuinigst?', 'een volle machine | een halfvolle machine | een machine met één trui'),
  Q('Hoe spoel je de wc zuinig door na een plas?', 'met de kleine knop | met de grote knop | twee keer kort achter elkaar'),
  Q('Waarmee geef je planten zuinig water?', 'met regenwater | met een tuinslang | met warm water'),
  Q('Wat doe je met een kraan die druppelt?', 'het tegen een volwassene zeggen | er een emmer onder zetten en wachten | hem harder dichtdraaien'),
  V(true, 'Een volle vaatwasser is zuiniger dan twee halfvolle.'), V(false, 'Een kraan die druppelt, kost bijna geen water.'), V(true, 'Kort douchen bespaart water en gas.'), V(false, 'Een bad kost minder water dan vijf minuten douchen.'));
add('G3-886',
  Q('Waar breng je oude medicijnen naartoe?', 'naar de apotheek | naar de prullenbak | naar de wc'),
  Q('Waarom mag een vochtig doekje niet in de wc?', 'Het verstopt het riool. | Het lost te snel op. | Het maakt water warm.'),
  Q('Waar gaat het water uit de gootsteen heen?', 'naar het riool | naar de sloot | naar de tuin'),
  Q('Je hebt nog een restje verf. Waar laat je dat?', 'bij het inleverpunt | in de gootsteen | achter in de tuin'),
  V(true, 'Een lege batterij hoort bij het klein chemisch afval.'), V(false, 'Bakvet mag je gerust door de gootsteen spoelen.'), V(true, 'Alleen papier, plas en poep horen in de wc.'), V(false, 'Een vochtig doekje lost in het riool vanzelf op.'));

/* levenscyclus en kenmerken */
add('G3-594',
  Q('Wat komt er na de larve van de meeltor?', 'de pop | het ei | de kever'),
  Q('Een groep heeft 8 meelwormen, 3 poppen en 1 kever. Hoeveel dieren zijn dat samen?', '12 dieren | 11 dieren | 8 dieren'),
  Q('Waarom houd je bij de meelwormen een logboek bij?', 'dan zie je de verandering | dan groeien de meelwormen sneller | dan hoef je niet meer te tellen'),
  Q('Wat is een meelworm eigenlijk?', 'de larve van een kever | een klein wormpje | een soort rups'),
  V(false, 'Een pop eet veel om groot te worden.'), V(true, 'Een meelworm wordt een kever.'), V(true, 'Als je dieren in de klas houdt, zorg je goed voor ze.'), V(false, 'Uit een pop komt weer een ei.'));
add('G3-393',
  P('Welk dier heeft als jong een staart die later verdwijnt?', 'spring/frog=(de kikker) | insects and bugs/butterfly=(de vlinder) | pets/goldfish=(de goudvis)'),
  Q('Wat hebben de vlinder en de kikker allebei?', 'Ze beginnen als een ei. | Ze worden een pop. | Ze krijgen vleugels.'),
  Q('Welke stap heeft de vlinder wel en de kikker niet?', 'de pop | het ei | het volwassen dier'),
  Q('Waar begint het leven van een kikker?', 'als ei in het water | als ei op een blad | in een pop'),
  V(true, 'Een rups wordt een vlinder.'), V(false, 'Een kikkervisje heeft al vanaf de eerste dag poten.'), V(true, 'De vlinder en de kikker veranderen allebei van vorm.'), V(false, 'Een vlinder groeit door na de pop.'));
add('G3-595',
  Q('Welk kenmerk erft een puppy van zijn ouders?', 'de vorm van zijn oren | dat hij een bal terugbrengt | een litteken'),
  Q('Een veulen heeft net zo’n witte vlek als zijn moeder. Hoe komt dat?', 'Het heeft de vlek geërfd. | Het heeft de vlek van haar geleerd. | Het heeft te weinig gegeten.'),
  Q('Wat heeft een kitten niet geërfd?', 'dat hij op zijn naam komt | de kleur van zijn vacht | zijn scherpe nageltjes'),
  Q('Wat leert een hond van mensen?', 'een poot geven | een vacht krijgen | vier poten hebben'),
  V(true, 'Jonge dieren lijken vaak op hun ouders.'), V(false, 'Als een hond leert zitten, kunnen zijn puppy’s het ook meteen.'), V(false, 'Een kat erft een litteken van haar moeder.'), V(true, 'Een lam krijgt kenmerken van zijn moeder en van zijn vader.'));
add('G3-596',
  Q('Twee gelijke planten: één krijgt maar een beetje aarde. Hoe groeit die waarschijnlijk?', 'Hij blijft kleiner. | Hij wordt groter. | Hij krijgt andere bladeren.'),
  Q('Wat komt door de omgeving?', 'een boom die scheef groeit in de wind | de vorm van een eikenblad | de gele kleur van een paardenbloem'),
  Q('Wat moet hetzelfde zijn als je twee planten vergelijkt?', 'de zaadjes | de hoogte | de kleur van de pot'),
  Q('Een plant wordt 160 cm en een andere 70 cm. Hoeveel verschil is dat?', '90 cm | 80 cm | 230 cm'),
  V(true, 'Elke plant heeft water nodig om te groeien.'), V(false, 'Als een plant geel blad heeft, is dat geërfd.'), V(true, 'De vorm van een blad zit al in het zaad.'), V(false, 'Uit een pit van een zonnebloem kan ook een roos komen.'));
add('G3-600',
  Q('Een schelp zit vast in een steen boven op een berg. Wat vertelt dat?', 'Hier was vroeger water. | Iemand heeft hem hier gebracht. | Een vogel heeft hem laten vallen.'),
  Q('Welk deel van een dier vind je het vaakst terug als fossiel?', 'de botten | de huid | de vacht'),
  Q('Hoe heet iemand die naar fossielen zoekt?', 'een onderzoeker | een timmerman | een molenaar'),
  Q('Wat komt eerst?', 'Een dier sterft. | Er komt modder overheen. | Iemand vindt het fossiel.'),
  V(true, 'De mosasaurus is een dier dat er nu niet meer is.'), V(false, 'Een fossiel ontstaat in één week.'), V(true, 'Ook een afdruk van een blad kan een fossiel zijn.'), V(false, 'De mosasaurus zwom rond toen er al steden waren.'));

/* krachten en bruggen */
add('G3-218',
  Q('Je laat een zware en een lichte bal van dezelfde grootte tegelijk vallen. Wat gebeurt er?', 'ze zijn bijna tegelijk beneden | de zware is veel eerder | de lichte blijft hangen'),
  Q('Waardoor valt een appel naar beneden?', 'De aarde trekt eraan. | De wind duwt hem omlaag. | De appel is rond.'),
  Q('Een vel papier dwarrelt. Wat doe je om het sneller te laten vallen?', 'er een propje van maken | het groter maken | het nat blazen'),
  Q('Waar valt een steen naartoe, overal op aarde?', 'naar de aarde toe | naar het noorden | van de aarde af'),
  V(true, 'Lucht houdt een groot, licht vel een beetje tegen.'), V(false, 'Zware dingen vallen, lichte dingen blijven hangen.'), V(false, 'Op de maan is er geen zwaartekracht.'), V(true, 'Een veer valt langzamer dan een steen.'));
add('G3-219',
  Q('Je maakt de helling hoger. Wat doet het autootje?', 'Het rolt verder. | Het rolt minder ver. | Het rolt naar boven.'),
  Q('Waarom laat je het autootje los en geef je geen duw?', 'dan is de start elke keer gelijk | dan gaat het harder | dan valt het niet om'),
  Q('Je meet 60, 62 en 95 cm. Wat doe je met de laatste meting?', 'opnieuw meten | alles opnieuw bouwen | de eerste twee weggooien'),
  Q('Een autootje rolt van een helling. Welke vraag kan zo’n proef beantwoorden?', 'Hoe ver rolt het bij twee boeken? | Welke auto is de mooiste? | Hoeveel weegt een boek?'),
  V(true, 'Je meet elke keer vanaf dezelfde plek.'), V(false, 'Je mag halverwege de proef een andere auto nemen.'), V(true, 'Meer metingen maken een proef betrouwbaarder.'), V(false, 'Als de uitkomst anders is dan je dacht, was je proef slecht.'));
add('G3-583',
  Q('Waar rolt een knikker het verst?', 'op een gladde vloer | op een grof kleed | in het zand'),
  Q('Waarom doet een voetballer schoenen met noppen aan?', 'voor meer grip | voor minder wrijving | voor meer snelheid in de lucht'),
  Q('Hoe maak je de wrijving kleiner?', 'met olie | met zand | met schuurpapier'),
  Q('Waarom strooit de gemeente zout op een gladde weg?', 'dan slip je minder | dan wordt de weg gladder en zachter | dan droogt de regen op'),
  V(true, 'Op een natte vloer glijd je sneller uit.'), V(false, 'Zonder wrijving kun je beter remmen.'), V(true, 'Wrijving kan iets warm maken.'), V(false, 'Wielen maken de wrijving groter.'));
add('G3-422',
  Q('Links en rechts ligt 1 blok op plaats 3. Wat doet de wip?', 'Hij blijft recht. | Links gaat omlaag. | Rechts gaat omlaag.'),
  Q('Links ligt 1 blok op plaats 4, rechts liggen 3 blokken op plaats 1. Wat doet de wip?', 'Links gaat omlaag. | Rechts gaat omlaag. | Hij blijft recht.'),
  Q('Een zwaar en een licht kind willen samen wippen. Wat doen ze?', 'de zwaarste gaat dichter bij het midden | de lichtste gaat naar het midden | ze gaan aan één kant zitten'),
  Q('Welk ding werkt als een wip?', 'een weegschaal met twee schalen | een thermometer bij het raam | een pomp voor je fiets'),
  V(true, 'Hoe verder je van het midden zit, hoe meer je meetelt.'), V(false, 'Op een wip telt alleen je gewicht, niet je plek.'), V(false, 'Bij evenwicht gaat de zwaarste kant omlaag.'), V(true, 'Een wip met links en rechts hetzelfde blijft recht.'));
add('G3-420',
  Q('Welke brug past bij een smalle beek?', 'een balkbrug | een hangbrug | een ophaalbrug'),
  Q('Waarvoor gaat een ophaalbrug open?', 'voor een schip | voor een fietser | voor een vrachtwagen'),
  Q('Wat draagt de weg bij een hangbrug?', 'kabels aan hoge torens | een boog van steen | één dikke balk'),
  Q('Waarom bouwt men soms een boog?', 'Een boog duwt het gewicht opzij. | Een boog is altijd langer. | Een boog is van hout.'),
  V(true, 'Een balkbrug rust op pijlers.'), V(false, 'Een hangbrug heeft een dikke pijler in het midden nodig.'), V(true, 'Niet onder elke brug past een zeilboot.'), V(false, 'Een boogbrug hangt aan kabels.'));

/* sloot, weiland en wad */
add('G3-929',
  Q('Waar groeit riet het liefst?', 'aan de waterkant | op een droge dijk | midden in het bos'),
  Q('Een plant zweeft met zijn kleine blaadjes op het water. Hoe heet hij?', 'kroos | de lisdodde | de dotterbloem'),
  Q('Van welke plant drijft het blad op het water?', 'de gele plomp | de lisdodde | de gele lis'),
  Q('Waarom is een dik dek van kroos niet goed voor de sloot?', 'Er komt minder licht in het water. | Er groeien te veel vissen. | Het water wordt zoet.'),
  V(true, 'De bladeren van de waterlelie drijven op het water.'), V(false, 'Hoornblad groeit boven op het land.'), V(true, 'Tussen waterplanten kunnen kleine dieren zich verstoppen.'), V(false, 'De gele lis drijft los op het water.'));
add('G3-226',
  Q('Je vangt een diertje dat over het water loopt. Welk dier is dat?', 'de schaatsenrijder | de salamander | de karper'),
  Q('Je hebt het diertje bekeken. Wat doe je ermee?', 'voorzichtig terugzetten | mee naar de klas nemen | op het gras laten drogen'),
  Q('Waarom schep je met een volwassene erbij?', 'Je kunt in het water vallen. | Dan vang je meer dieren. | Dan mag het langer duren.'),
  Q('Wat schrijf je op als je een diertje niet kent?', 'hoe het eruitziet | een verzonnen naam | niets'),
  V(true, 'Je zet de waterdiertjes na het bekijken terug in de sloot.'), V(false, 'Een salamander heeft geen poten.'), V(true, 'Je bekijkt de dieren in een bak met slootwater.'), V(false, 'Je gooit de dieren terug vanaf de hoge kant.'));
add('G3-412',
  Q('Waarmee haalt een vis adem?', 'met kieuwen | met longen | met zijn staart'),
  Q('Een jonge libel klimt langs een stengel omhoog. Wat gebeurt er dan?', 'Ze kruipt uit haar oude huid. | Ze krijgt vier poten en een staart. | Ze wordt een pop.'),
  Q('Welk dier haalt als volwassene adem met longen?', 'de kikker | de goudvis | het kikkervisje'),
  Q('Wat verliest een kikkervisje als het groeit?', 'zijn staart | zijn huid | zijn ogen'),
  V(false, 'Een vis kan de hele dag op het gras blijven liggen.'), V(true, 'Een kikkervisje heeft kieuwen.'), V(true, 'Een jonge libel leeft in het water.'), V(false, 'Een libel krijgt eerst een staart en dan poten.'));
add('G3-065',
  Q('Waarvoor heeft een grutto een lange snavel?', 'om wormen te pakken | om een nest in een boom te hakken | om harder te zingen'),
  Q('Waar legt een grutto haar eieren?', 'in het gras | in een boom | in het riet boven water'),
  Q('In welke maand komt de grutto terug?', 'in maart | in september | in december'),
  Q('Hoe help je de grutto in het weiland?', 'er later maaien | er meer koeien zetten | er bomen planten'),
  V(true, 'Jonge grutto’s zoeken zelf insecten.'), V(false, 'Een grutto blijft in de winter in Nederland.'), V(false, 'Jonge grutto’s kunnen op de eerste dag al vliegen.'), V(true, 'In het nest van een grutto liggen meestal vier eieren.'));
add('G3-066',
  Q('Het water in de Waddenzee zakt. Hoe heet dat?', 'eb | vloed | storm'),
  Q('Hoeveel keer per dag wordt het vloed?', 'twee keer | één keer | vier keer'),
  Q('Waarom komen er bij laagwater zoveel vogels?', 'Er ligt dan eten op de bodem. | Het water is dan warmer. | Ze kunnen dan slapen op het natte zand.'),
  Q('Waardoor beweegt het water van de zee vooral?', 'door de maan | door een boot | door de regen'),
  V(true, 'Eb en vloed wisselen elkaar elke dag af.'), V(false, 'Bij vloed daalt het water in de Waddenzee.'), V(true, 'Tussen hoogwater en laagwater zit ongeveer zes uur.'), V(false, 'In de bodem van de Waddenzee leeft niets.'));

/* apparaten en vuur */
add('G3-203',
  Q('Twee tandwielen raken elkaar. Het ene draait rechtsom. En het andere?', 'linksom | ook rechtsom | niet'),
  Q('Drie tandwielen staan op een rij. Het eerste draait rechtsom. Hoe draait het derde?', 'rechtsom | linksom | niet'),
  Q('Welk ding is een hefboom?', 'een deurklink | een touw | een spons'),
  Q('Waarvoor heeft een fiets tandwielen?', 'om je kracht door te geven | om licht te maken | om sneller te remmen'),
  V(false, 'Een groot tandwiel draait sneller dan het kleine ernaast.'), V(true, 'Hoe langer de hefboom, hoe lichter het werk gaat.'), V(false, 'Zonder ketting gaat een fiets ook vooruit als je trapt.'), V(true, 'Een wip is ook een hefboom.'));
add('G3-428',
  Q('Wat gebeurt het eerst in een fietsbel?', 'je duim duwt tegen de hefboom | de bel trilt | het hamertje slaat'),
  Q('Waarom maakt een bel van metaal meer geluid dan een van rubber?', 'metaal trilt lang na | metaal is zwaarder | metaal glimt'),
  Q('Wat heeft een zaklamp nodig om te branden?', 'een batterij | een snoer | een lucifer'),
  Q('De bel klinkt opeens dof. Wat kun je het best doen?', 'kijken of er vuil tussen zit | harder duwen | er water in gieten'),
  V(true, 'Een apparaat bestaat uit delen die samenwerken.'), V(false, 'Als één deel ontbreekt, werkt een apparaat gewoon door.'), V(true, 'Geluid kun je horen zonder de bel te zien.'), V(false, 'In een fietsbel zit een klein batterijtje.'));
add('G3-222',
  Q('Een lamp gaat aan als het donker wordt. Hoe weet hij dat?', 'Een sensor meet het licht. | Iemand kijkt naar buiten. | De lamp telt de uren.'),
  Q('Wat doet een programma?', 'Het geeft opdrachten in een volgorde. | Het bedenkt zelf iets. | Het vraagt telkens om hulp.'),
  Q('Waarop reageert een schuifdeur?', 'op beweging | op geluid | op de tijd'),
  Q('Welk ding heeft geen programma?', 'een bezem | een wasmachine | een verkeerslicht'),
  V(true, 'De rookmelder piept als hij rook meet.'), V(false, 'Een robot voelt verdriet als hij stuk is.'), V(true, 'Mensen maken het programma van een apparaat.'), V(false, 'Een wasmachine spoelt voordat ze gaat wassen.'));
add('G3-223',
  Q('Een verkeerslicht is 25 seconden groen, 5 geel en 30 rood. Hoelang duurt één ronde?', '60 seconden | 30 seconden | 55 seconden'),
  Q('Wat betekent geel bij een verkeerslicht?', 'Je moet stoppen als dat kan. | Je mag harder fietsen. | Het licht is kapot.'),
  Q('Een verkeerslicht werkt met een programma. Wat gebeurt er na de laatste opdracht?', 'het programma begint opnieuw | het licht blijft uit | iemand drukt op een knop'),
  Q('Je wilt rood langer laten branden. Wat verander je?', 'de tijd bij rood | de kleur van de lamp | de volgorde van alles'),
  V(true, 'Een programma doet precies wat er staat.'), V(false, 'Een verkeerslicht kiest zelf wanneer het groen wordt.'), V(true, 'Als je een stap vergeet, gaat het licht verkeerd.'), V(false, 'De opdrachten van een programma mogen door elkaar staan.'));
add('G3-423',
  Q('Een kaars onder een glas gaat uit. Wat is er op?', 'zuurstof | brandstof | warmte'),
  Q('Wat haalt een gieter water van een kampvuur weg?', 'de warmte | de brandstof | de rook'),
  Q('Wat is bij een houtvuur de brandstof?', 'het hout | de lucht | de lucifer'),
  Q('Iemand draait de gaskraan dicht en de vlam gaat uit. Wat is er weg?', 'de brandstof | de zuurstof | de warmte'),
  V(true, 'Vuur heeft altijd drie dingen nodig om te branden.'), V(false, 'Zonder zuurstof brandt een vuur nog langer.'), V(true, 'Zuurstof zit in de lucht.'), V(false, 'Zand is een goede brandstof.'));
add('G3-424',
  Q('In de pan brandt vet. Wat doet de volwassene?', 'een deksel erop | een glas water erop | de pan naar buiten dragen'),
  Q('Er hangt rook in de gang. Hoe kom je naar buiten?', 'laag over de grond | rechtop en zo snel mogelijk | op een stoel klimmen'),
  Q('Je kleren staan in brand. Wat doe je?', 'laten vallen en rollen | hard gaan rennen | je trui uittrekken'),
  Q('Er is brand en jij bent al buiten. Wat doe je?', 'buiten blijven | nog even je jas halen | binnen kijken of alles uit is'),
  V(true, 'Een blusdeken haalt de lucht bij het vuur weg.'), V(false, 'Bij een brandend apparaat gooi je er direct water op.'), V(false, 'Als de brandweer komt, mag je weer naar binnen.'), V(true, 'Je oefent de vluchtroute van de school vaker dan één keer.'));

const WRITE = require('./_nl-world-3-checks-data-soc.js')(add, { V, P, Q });
module.exports = { T, WRITE };
