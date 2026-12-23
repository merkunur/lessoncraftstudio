/** _nl-world-2-checks-data-soc.js: the questions of « Mens en maatschappij » of groep 4 (batch nl-units-world-2), read by _nl-world-2-checks-data.js */
'use strict';
module.exports = ({ V, P, Q }) => {
const T = {}, add = (id, ...items) => { T[id] = items; };

/* samen afspreken */
add('G2-747',
  Q('De klas heeft gestemd. Welk boek leest de juf het eerst voor?', 'het boek over de zee | het boek over de ruimte | het boek over ridders', 'tu:zee=9,ruimte=6,ridders=5'),
  Q('Hoeveel kinderen kozen voor de speurtocht?', '7 kinderen | 5 kinderen | 12 kinderen', 'tu:speurtocht=7,picknick=5,zwemmen=11'),
  Q('Er zijn 24 kinderen en 23 briefjes. Wat is er aan de hand?', 'Eén kind heeft nog niet gestemd. | Eén kind heeft twee keer gestemd. | Alle kinderen hebben gestemd.'),
  Q('Twee ideeën krijgen evenveel stemmen. Wat is eerlijk?', 'nog een keer stemmen | het luidste groepje laten kiezen | de stemmen weggooien'),
  V(true, 'Bij het turven zet je het vijfde streepje dwars.'), V(false, 'Wie verliest bij het stemmen, had ongelijk.'), V(false, 'Een volwassene telt voor twee stemmen.'), V(true, 'Op een briefje kun je stemmen zonder dat iemand het ziet.'));
add('G2-811',
  Q('Een klasgenoot leest een woord verkeerd. Wat helpt?', '“Probeer het nog eens rustig.” | “Dat is toch een makkelijk woord.” | “Laat mij het maar lezen.”'),
  Q('Jouw toren valt om. Wat kun je tegen jezelf zeggen?', '“Ik probeer het anders.” | “Ik kan ook nooit iets.” | “Het is de schuld van de blokken.”'),
  Q('Iemand pakt steeds je potlood. Wat is duidelijk en vriendelijk?', '“Stop, ik heb het zelf nodig.” | “Jij bent altijd vervelend.” | “Nou ja, houd het dan maar.”'),
  Q('Wat past bij: ik kan het nog niet?', 'Ik blijf oefenen. | Ik ben er slecht in. | Ik hoef het niet te leren.'),
  V(true, 'Je mag op een vriendelijke manier nee zeggen.'), V(false, 'Fouten maken hoort niet bij leren.'), V(true, 'Vriendelijk praten kun je ook tegen jezelf.'), V(false, 'Als iets niet lukt, betekent dat dat je dom bent.'));
add('G2-812',
  Q('Het is druk in de klas en je wilt lezen. Wat kan helpen?', 'een stille plek zoeken | harder gaan lezen dan de rest | je boek dichtdoen'),
  Q('Je moet drie dingen onthouden. Wat kan helpen?', 'een lijstje maken | snel aan iets anders denken | het maar één keer horen'),
  Q('Je snapt een som niet. Wat doe je?', 'Ik vraag om uitleg. | Ik schrijf zomaar iets op. | Ik sla het hele blad over.'),
  Q('Je oefent tien woorden. Wanneer onthoud je ze het best?', 'elke dag een paar keer kort | één keer heel lang | alleen vlak voor het slapen'),
  V(true, 'Wat de een helpt bij het leren, helpt een ander soms niet.'), V(false, 'Wie hulp vraagt, is niet slim.'), V(true, 'Na even bewegen kun je vaak weer beter opletten.'), V(false, 'Wie een fout maakt, kan het niet leren.'));

/* gevoelens en vriendschap */
add('G2-809',
  P('Hoe voelt dit kind zich? “Mijn ballon is geknapt.”', '1:tristesse=(verdrietig) | 1:joie=(blij) | 1:degout=(vies)'),
  P('Welk gezicht hoort bij: ik krijg een cadeau dat ik niet had verwacht?', '1:surprise=(verrast) | 1:colere=(boos) | 1:peur=(bang)'),
  Q('Je vriend zit stil in een hoek. Hoe weet je wat er is?', 'het aan hem vragen | het zelf bedenken | aan een ander kind vragen'),
  Q('Waaraan zie je op een tekening dat iemand boos is?', 'de wenkbrauwen staan schuin omlaag | de mondhoeken gaan omhoog | de ogen zijn dicht'),
  V(true, 'Twee kinderen kunnen bij hetzelfde iets anders voelen.'), V(false, 'Van blijdschap kun je niet huilen.'), V(true, 'Je kunt blij en zenuwachtig tegelijk zijn.'), V(false, 'Als iemand lacht, weet je zeker dat hij blij is.'));
add('G2-810',
  Q('Je hebt de tekening van je vriend per ongeluk gescheurd. Wat maakt het goed?', 'sorry zeggen en helpen plakken | doen alsof je het niet zag | zeggen dat hij lelijk was'),
  Q('Jullie hebben ruzie. Wat komt het eerst?', 'allebei rustig worden | samen een oplossing kiezen | weer verder spelen'),
  Q('Wat doet een goede vriend?', 'Hij luistert naar jou. | Hij beslist altijd voor jou. | Hij speelt alleen als hij wint.'),
  Q('Je vriend wil na de ruzie nog even alleen zijn. Wat doe je?', 'Ik geef hem tijd. | Ik blijf hem roepen. | Ik zeg dat hij moet meedoen.'),
  V(true, 'Vrienden mogen het oneens zijn.'), V(false, 'Een goede vriend mag maar met één kind spelen.'), V(false, 'Als je sorry zegt, moet de ander meteen weer spelen.'), V(true, 'Na een ruzie kun je iets doen om het goed te maken.'));
add('G2-817',
  Q('Wat los je zelf op?', 'Iemand staat op jouw plek in de rij. | Iemand wordt elke dag geschopt. | Iemand is van het klimrek gevallen.'),
  Q('Waarvoor haal je meteen een volwassene?', 'Een kind klimt over het hek naar de weg. | Een kind heeft een andere kleur stift gepakt. | Een kind zingt een liedje te hard.'),
  Q('Je zegt twee keer stop, maar iemand blijft duwen. Wat doe je?', 'Ik haal hulp. | Ik duw harder terug. | Ik zeg er niets meer over.'),
  Q('Iemand vertelt iets alleen om een ander straf te geven. Hoe heet dat?', 'klikken | hulp halen | goedmaken'),
  V(true, 'Bij pesten haal je altijd hulp.'), V(false, 'Wie hulp haalt, is een klikspaan.'), V(true, 'Als je twijfelt, mag je het aan de juf of meester vertellen.'), V(false, 'Als iemand zegt dat je het niet mag vertellen, moet je zwijgen.'));
add('G2-815',
  Q('Welk geheim is een fijn geheim?', 'We maken een kaart voor opa’s verjaardag. | Iemand doet je pijn en je mag het niet zeggen. | Je krijgt snoep als je iets niet vertelt.'),
  Q('Je krijgt buikpijn van een geheim. Wat doe je?', 'het vertellen aan een volwassene die je vertrouwt | het goed bewaren omdat je het beloofd hebt | wachten tot de buikpijn weg is'),
  Q('De eerste volwassene heeft geen tijd om te luisteren. Wat doe je?', 'Ik ga naar een ander. | Ik zeg het nooit meer. | Ik wacht tot hij het zelf vraagt.'),
  Q('Wie kan iemand zijn om te vertrouwen?', 'een volwassene die naar je luistert | iedereen die aardig praat | iemand die zegt dat je niets mag vertellen'),
  V(true, 'Een naar geheim mag je altijd vertellen.'), V(false, 'Beloofd is beloofd, ook als iemand je pijn doet.'), V(true, 'Ook iemand buiten je familie kun je vertrouwen.'), V(false, 'Als je iets naars vertelt, is het jouw schuld.'));
add('G2-813',
  Q('Je trainer wil je onverwacht naar huis brengen. Wat doe je?', 'Ik bel eerst naar huis. | Ik stap in, want ik ken hem. | Ik ga mee als hij haast heeft.'),
  Q('Iemand vraagt of je zijn kwijtgeraakte kat mee wilt zoeken. Wat zeg je?', '“Nee, ik vraag het eerst.” | “Ja, maar heel even.” | “Ja, als u de weg weet.”'),
  Q('Je zei nee tegen iemand die wilde dat je meeliep. Wat doe je daarna?', 'Ik vertel het aan een volwassene. | Ik houd het voor mezelf. | Ik wacht of hij terugkomt.'),
  Q('Een auto stopt naast je en iemand roept je. Waar ga je staan?', 'een paar stappen bij de auto vandaan | vlak bij het raam van de auto | achter de auto'),
  V(true, 'Ook bij een buurvrouw vraag je eerst of het mag.'), V(false, 'Wie er aardig uitziet, kun je vertrouwen.'), V(false, 'Als iemand haast heeft, mag je zomaar met hem meegaan.'), V(true, 'Je mag hard nee zeggen tegen een volwassene.'));
add('G2-816',
  Q('Iemand vraagt in een spel hoe jouw school heet. Wat doe je?', 'Ik antwoord niet en vertel het. | Ik schrijf alleen de naam. | Ik vraag eerst hoe zijn school heet.'),
  Q('Welk bericht laat je meteen aan een volwassene zien?', '“Dit blijft ons geheim.” | “Morgen is er gym.” | “Je boek ligt klaar in de bieb.”'),
  Q('Waarom bewaar je een raar bericht?', 'Dan kan een volwassene het lezen. | Dan kun je er later op antwoorden. | Dan verdwijnt het bericht vanzelf.'),
  Q('Iemand in een spel zegt dat hij acht jaar is. Weet je dat dan zeker?', 'Nee, ik kan niet zien wie er typt. | Ja, want hij schrijft het zelf. | Ja, want het is een kinderspel.'),
  V(true, 'Het is nooit jouw schuld als iemand een rare vraag stuurt.'), V(false, 'Als iemand op internet zegt dat hij acht is, klopt dat.'), V(true, 'Een volwassene kan iemand voor je blokkeren.'), V(false, 'Je wachtwoord mag je aan een vriend in een spel geven.'));

/* kaart en landschap */
add('G2-678',
  Q('In welk vak staat de tafel?', 'B2 | C2 | B3', 'krt:A1.kast,B2.tafel,D1.deur,C3.bord'),
  Q('Wat staat er in vak A3?', 'de kast | de deur | de tafel', 'krt:A3.kast,C1.tafel,D3.deur,B1.bord'),
  Q('Je tekent een tafel van boven. Wat zie je vooral?', 'het blad | de vier poten | de la aan de voorkant'),
  Q('Je tekent een plattegrond van de klas. Waarmee begin je?', 'met de muren en de deur | met de stoelen | met de spullen op de tafels'),
  V(true, 'Een plattegrond laat een kamer van boven zien.'), V(false, 'Op een plattegrond teken je een kast net zo groot als in het echt.'), V(false, 'Een plattegrond laat zien hoe hoog het plafond is.'), V(true, 'De kast kan op de plattegrond een rechthoek zijn.'));
add('G2-833',
  Q('In welk vak staat de molen?', 'D2 | B2 | D3', 'krt:A3.kerk,D2.molen,B1.huis,C3.boom'),
  Q('Je staat bij het huis en gaat twee vakken naar rechts. Waar kom je?', 'bij de boom | bij de kerk | bij de molen', 'krt:A2.huis,C2.boom,B1.kerk,D3.molen'),
  Q('Waarvoor kijk je naar de legenda?', 'om te weten wat een teken betekent | om te weten wie de kaart maakte | om te weten hoe laat het is'),
  Q('Je loopt van A1 drie vakken naar rechts. In welk vak kom je?', 'D1 | C1 | A3', 'krt:A1.huis,B3.boom,C2.kerk'),
  V(true, 'Op een kaart staat een klein teken voor een heel gebouw.'), V(false, 'Het vak waar je staat, tel je mee als eerste stap.'), V(true, 'Er kunnen twee goede routes naar dezelfde plek zijn.'), V(false, 'Een kaart van de stad is even groot als de stad.'));
add('G2-369',
  Q('De oranje punt wijst naar het noorden. Aan welke kant zit de gele stip?', 'in het oosten | in het westen | in het zuiden', 'fl:0.e'),
  Q('De oranje punt wijst naar het noorden. Aan welke kant zit de gele stip?', 'in het zuiden | in het oosten | in het westen', 'fl:90.s'),
  Q('Je kijkt naar het zuiden en draait je een halve slag om. Waar kijk je nu heen?', 'naar het noorden | naar het westen | naar het zuiden'),
  Q('Het noorden is boven op de kaart. Welke richting is links?', 'west | oost | zuid'),
  V(true, 'Oost ligt recht tegenover west.'), V(false, 'Als jij je omdraait, draait het noorden mee.'), V(true, 'In de ochtend staat de zon in het oosten.'), V(false, 'Zuid en west liggen tegenover elkaar.'));
add('G2-120',
  P('Welk landschap is een polder?', '!l-polder=(vlak land met sloten) | !l-duin=(zand met helmgras) | !l-heuvel=(heuvels)'),
  P('Welk landschap vind je vlak bij het strand?', '!l-duin=(zand met helmgras) | !l-polder=(vlak land met sloten) | !l-heuvel=(heuvels)'),
  Q('Waar groeien in augustus paarse struikjes?', 'op de heide | in de polder | op het strand'),
  Q('In welk deel van Nederland liggen de hoogste heuvels?', 'in het zuiden | in het noorden | in het westen'),
  V(true, 'Een polder is land dat met dijken en gemalen droog blijft.'), V(false, 'Heel Nederland is zo vlak als een tafel.'), V(false, 'Helmgras groeit vooral in het weiland.'), V(true, 'Duinen helpen om het land tegen de zee te beschermen.'));
add('G2-753',
  Q('Wat is er door mensen gemaakt?', 'een kanaal | een onweersbui | een wilde bij'),
  Q('Wat is er zonder mensen gekomen?', 'een schelp op het strand | een brug over de rivier | een rij tulpen op het land'),
  Q('Waarvoor hebben mensen dijken gemaakt?', 'om droog te blijven | om vissen te vangen | om de zon tegen te houden'),
  Q('De bomen staan in een rechte rij langs de weg. Wat denk je?', 'Mensen hebben ze geplant. | Ze zijn door de wind zo gezaaid. | Ze zijn zo uit zee gekomen.'),
  V(true, 'Een sloot in de polder is door mensen gegraven.'), V(false, 'Een rij bomen langs de weg is vanzelf zo gegroeid.'), V(true, 'In een gegraven sloot kunnen kikkers gaan wonen.'), V(false, 'De zee is door mensen gemaakt.'));
add('G2-679',
  Q('Wat hoor je vaker in een grote stad?', 'een tram | een trekker | een haan'),
  Q('Waar is meestal meer land rond de huizen?', 'in een dorp | midden in de stad | naast een station'),
  Q('Wat kun je in een stad én in een dorp vinden?', 'een school | een metro | een warenhuis'),
  Q('Waarom rijden er in een stad veel bussen?', 'Er wonen veel mensen. | Er zijn nergens fietspaden. | Er mag in de stad niemand lopen.'),
  V(true, 'Er zijn ook dorpen zonder boerderij.'), V(false, 'In een stad staan geen huizen met een tuin.'), V(false, 'In een dorp zijn meer winkels dan in een stad.'), V(true, 'Een plaats kan groter worden doordat er huizen bij komen.'));
add('G2-618',
  Q('Een plein met tegels wordt te heet in de zomer. Wat kan helpen?', 'bomen planten | meer tegels leggen | een hoger hek zetten'),
  Q('Er komen veel gezinnen bij in een dorp. Wat is er dan nodig?', 'meer huizen | minder scholen | smallere straten'),
  Q('Eerst was er een weiland. Er komt een wijk. Wat gebeurt er het laatst?', 'Er komen mensen in de huizen wonen. | De grond wordt vlak gemaakt. | De muren worden gemetseld.'),
  Q('Hoe zie je dat een straat veranderd is?', 'met een oude en een nieuwe foto | met één heel nieuwe foto | met een foto van een andere straat'),
  V(true, 'Een oude fabriek kan een plek worden om te wonen.'), V(false, 'Als er iets verandert, is de hele buurt daar blij mee.'), V(true, 'Mensen kunnen meepraten over een plan voor hun buurt.'), V(false, 'Een nieuwe wijk is in één dag klaar.'));

/* feesten en verhalen */
add('G2-121',
  Q('Welke dag is op 27 april?', 'Koningsdag | Bevrijdingsdag | Nieuwjaarsdag'),
  Q('Welk feest valt elk jaar op een andere datum?', 'het Suikerfeest | sinterklaasavond | Kerst'),
  Q('Waarom vieren mensen op 1 juli Keti Koti?', 'De slavernij werd afgeschaft. | Het nieuwe jaar begint. | De koning is jarig.'),
  Q('Wat komt in het jaar het eerst?', 'Nieuwjaarsdag | Bevrijdingsdag | Koningsdag'),
  V(true, 'Op sommige dagen denken we aan iets verdrietigs.'), V(false, 'Nieuwjaarsdag is op 31 december.'), V(true, 'De datum van Pasen verandert elk jaar.'), V(false, 'Bevrijdingsdag is op 4 mei.'));
add('G2-751',
  P('Waar komen moslims samen om te bidden?', 'su/moske=(in de moskee) | su/kirche=(in de kerk) | su/synagoge=(in de synagoge)'),
  P('Waar komen joden samen?', 'su/synagoge=(in de synagoge) | su/moske=(in de moskee) | su/kirche=(in de kerk)'),
  Q('Welk gebouw hoort bij hindoes?', 'de tempel | de kerk | de moskee'),
  Q('Welk boek hoort bij christenen?', 'de Bijbel | de Koran | de Thorarol'),
  V(true, 'Veel mensen in Nederland horen bij geen geloof.'), V(false, 'Een gebouw zonder toren kan geen kerk zijn.'), V(false, 'Voor een moskee moet je naar een ander land.'), V(true, 'In een gebedshuis komen mensen ook om elkaar te ontmoeten.'));
add('G2-620',
  P('Welk licht hoort bij Chanoeka?', 'su/chanukkia=(de kandelaar met negen armen) | su/diya=(het schaaltje met olie) | su/lampion-kind=(de lampion)'),
  P('Welk licht hoort bij Divali?', 'su/diya=(het schaaltje met olie) | @lichtboom=(de boom met lichtjes) | su/chanukkia=(de kandelaar met negen armen)'),
  Q('Op welke dag lopen kinderen met een lampion langs de deuren?', 'Sint-Maarten | Pasen | Koningsdag'),
  Q('Hoe lang duurt Chanoeka?', 'acht dagen | één avond | een maand'),
  V(true, 'Divali is een feest van hindoes.'), V(false, 'Kerst valt elk jaar op een andere datum.'), V(false, 'Divali en Kerst gaan over hetzelfde verhaal.'), V(true, 'Bij veel feesten in de donkere tijd is licht belangrijk.'));
add('G2-750',
  P('Welke plaat komt het eerst in het verhaal van Noach?', 'su/bibel-noa-1=(de ark wordt gebouwd) | su/bibel-noa-2=(de dieren gaan aan boord) | su/bibel-noa-4=(de regenboog)'),
  P('Welke plaat komt het laatst in het verhaal van Noach?', 'su/bibel-noa-4=(de regenboog) | su/bibel-noa-1=(de ark wordt gebouwd) | su/bibel-noa-2=(de dieren gaan aan boord)'),
  Q('Wat is de ark van Noach?', 'een grote boot | een hoge toren | een hoge berg'),
  Q('In welk boek staat het verhaal van Noach?', 'in de Bijbel | in een atlas | in een kookboek'),
  V(true, 'In het verhaal van Noach regent het heel lang.'), V(false, 'In het verhaal van Noach gaan de dieren pas na de regen aan boord.'), V(true, 'Joden, christenen en moslims kennen een verhaal over Noach.'), V(false, 'Noach bouwt de ark als het water al hoog staat.'));

/* vroeger, nu en later */
add('G2-911',
  Q('Welk woord hoort bij de toekomst?', 'overmorgen | eergisteren | vandaag'),
  Q('“Oma leerde schrijven met een kroontjespen.” Wanneer was dat?', 'in het verleden | in het heden | in de toekomst'),
  Q('Hoe heet de tijd van nu?', 'het heden | het verleden | de toekomst'),
  Q('Welke zin gaat over vroeger?', 'Ik speelde met de step. | Ik speel met de step. | Ik ga met de step spelen.'),
  V(true, 'Wat gisteren gebeurde, hoort bij het verleden.'), V(false, 'De toekomst is al voorbij.'), V(true, 'Een woord als “straks” gaat over later.'), V(false, '“Vorig jaar” betekent hetzelfde als “volgend jaar”.'));
add('G2-912',
  Q('Hoe oud was Mila toen ze leerde fietsen?', '5 jaar | 4 jaar | 7 jaar', 'tl:1=lopen,5=fietsen,7=zwemmen'),
  Q('Hoeveel jaar zit er tussen lopen en school?', '3 jaar | 4 jaar | 5 jaar', 'tl:1=lopen,4=school,6=tand eruit'),
  Q('Wat gebeurde er het laatst?', 'de verhuizing | de eerste schooldag | leren lopen', 'tl:1=lopen,4=school,8=verhuizing'),
  Q('Waar staat vroeger op een tijdlijn?', 'links | rechts | in het midden'),
  V(true, 'Een tijdlijn zet dingen in de volgorde van de tijd.'), V(false, 'Van 3 naar 6 jaar is vier jaar later.'), V(false, 'Op een tijdlijn staan alleen koningen.'), V(true, 'Even grote stukken op de lijn betekenen evenveel tijd.'));
add('G2-362',
  Q('Wie is de broer van je moeder?', 'je oom | je opa | je neef'),
  Q('Wie is de moeder van je vader?', 'je oma | je tante | je zus'),
  Q('Wie is de dochter van je tante?', 'je nicht | je zus | je oma'),
  Q('Wie is de zoon van je oom?', 'je neef | je broer | je opa'),
  V(true, 'Je opa is de vader van een van je ouders.'), V(false, 'Je oma is het kind van je tante.'), V(true, 'Het kind van je zus is ook jouw neef of nicht.'), V(false, 'Je oom is een kind van jouw ouders.'));
add('G2-119',
  Q('Jan en Neeltje hebben in 1900 geen kraan in huis. Waar halen ze water?', 'bij de pomp | uit een fles | uit zee'),
  Q('Wat is een bedstee?', 'een bed in een kast | een stoel bij de kachel | een bak om in te wassen'),
  Q('Welk ding gaf rond 1900 licht in huis?', 'de olielamp | de zaklamp | de tv'),
  Q('Veel huizen hadden in 1900 geen douche. Waarin wasten de kinderen zich?', 'in een teil | in de bedstee | in het zwembad'),
  V(true, 'Rijke mensen hadden rond 1900 een veel groter huis dan arbeiders.'), V(false, 'In 1900 kwam er op een boerderij warm water uit de kraan.'), V(false, 'In 1900 had een arbeiderskind een eigen slaapkamer.'), V(true, 'Met een kachel maakten mensen het huis warm.'));
add('G2-830',
  P('Welke fiets is het oudst?', 'su/hochrad=(de hoge bi) | vehicles/bicycle=(de gewone fiets) | su/e-bike=(de fiets met een accu)'),
  Q('Waarop reed een stoomtrein?', 'op steenkool | op stroom | op benzine'),
  Q('Een brief naar een ver land was vroeger weken onderweg. Wat gaat nu sneller?', 'een bericht op de telefoon | een brief met paard en wagen | een schip met zeilen'),
  Q('Wat hebben veel mensen nu in plaats van een kolenkachel?', 'een verwarming | een wasmachine | een olielamp'),
  V(true, 'De eerste trein in Nederland reed meer dan honderd jaar geleden.'), V(false, 'Kinderen hadden vroeger geen speelgoed.'), V(false, 'Met een oude telefoon kon je berichtjes typen.'), V(true, 'Nieuwe techniek is vaak sneller, maar niet altijd leuker.'));
add('G2-754',
  Q('Wat deden mensen voordat er geld was?', 'spullen ruilen | pinnen | sparen op de bank'),
  Q('Waarmee betaalden mensen in Nederland vlak voor de euro?', 'met de gulden | met Romeinse munten | met schelpen'),
  Q('Jij hebt brood en wilt schoenen. De schoenmaker wil geen brood. Wat helpt?', 'geld gebruiken | nog meer brood bakken | de schoenen meenemen'),
  Q('Je betaalt met een pas. Waar gaat het geld van af?', 'van de bankrekening | van de portemonnee | van de kassa'),
  V(true, 'De Romeinen hadden al munten.'), V(false, 'De gulden is nieuwer dan de euro.'), V(true, 'Ruilen lukt alleen als allebei iets willen hebben van de ander.'), V(false, 'In 1900 betaalden mensen in Nederland met de euro.'));
add('G2-624',
  Q('Tim vertelt anders over de dag dan Sara. Hoe kan dat?', 'Ze beleefden de dag anders. | Een van de twee liegt altijd. | Ze waren op een andere dag.'),
  Q('Je wilt weten hoe een feest vroeger was. Wat doe je?', 'meer dan één persoon vragen | alleen aan jezelf vragen | één verhaal geloven'),
  Q('Bo zegt: het was een saaie dag. Wat vertelt Bo?', 'wat Bo ervan vond | wat iedereen ervan vond | hoe laat het was'),
  Q('Twee verhalen noemen allebei regen. Wat denk je?', 'Het heeft vast geregend. | Het was vast droog. | Een van de twee sliep.'),
  V(true, 'Twee verschillende verhalen kunnen allebei waar zijn.'), V(false, 'Op een foto kun je zien wat iemand dacht.'), V(true, 'Een oude brief kan iets vertellen over vroeger.'), V(false, 'Als twee verhalen verschillen, heeft één kind gelogen.'));

/* werk, geld en reclame */
add('G2-687',
  Q('Wie teelt iets op het land?', 'de bollenkweker | de buschauffeur | de tandarts'),
  Q('Een oude man kan zich niet zelf wassen. Wie helpt hem?', 'de verzorger | de bakker | de timmerman'),
  Q('Een timmervrouw maakt een kast. Waar hoort dat bij?', 'bij maken | bij telen | bij helpen'),
  Q('Wat heeft een kapper nodig?', 'een schaar en een kam | een spade en laarzen | een zaag en spijkers'),
  V(true, 'Een man kan ook in de kraamzorg werken.'), V(false, 'Vrijwilligers krijgen loon voor hun werk.'), V(true, 'Voor je werk moet je vaak iets leren.'), V(false, 'Een bakker begint pas als de winkel opengaat.'));
add('G2-627',
  Q('Wat is een vaardigheid?', 'goed luisteren | een hamer | een schort'),
  Q('Wat is gereedschap?', 'een garde | piano spelen | snel rekenen'),
  Q('Wat moet een tandarts goed kunnen?', 'heel precies werken | een taart versieren | een vrachtwagen besturen'),
  Q('Hoe krijg je een vaardigheid?', 'door te oefenen | door hem te kopen | door hem te lenen'),
  V(true, 'Gereedschap kun je vastpakken.'), V(false, 'Wie een gitaar koopt, kan meteen spelen.'), V(false, 'Zorgvuldig werken is een stuk gereedschap.'), V(true, 'Een kok heeft gereedschap én vaardigheden nodig.'));
add('G2-835',
  Q('De bakker koopt een nieuwe jas. Wat is hij op dat moment?', 'een gebruiker | een maker van jassen | een verkoper van jassen'),
  Q('Wie maakt een boek?', 'de schrijver | de lezer | de klant'),
  Q('Er komt een week lang niemand in de winkel. Wat gebeurt er?', 'De winkel verdient niets. | De winkel verdient meer. | De winkel krijgt nieuwe klanten.'),
  Q('Waar begint de weg van een houten potlood?', 'bij een boom | bij de winkel | bij de vrachtauto'),
  V(true, 'Eén persoon kan maker en gebruiker zijn.'), V(false, 'De melk in de supermarkt is in de winkel gemaakt.'), V(true, 'Aan één potlood werken veel mensen mee.'), V(false, 'Je bent pas een maker als je volwassen bent.'));
add('G2-123',
  Q('Wat doet stremsel met de melk?', 'Het maakt de melk dik. | Het maakt de melk koud. | Het maakt de melk zoet.'),
  Q('Hoe heet het vocht dat overblijft als je kaas maakt?', 'wei | wrongel | stremsel'),
  Q('Wat gebeurt er met een kaas die lang ligt?', 'Hij wordt harder. | Hij wordt groter. | Hij wordt weer melk.'),
  Q('Wat komt het eerst bij kaas maken?', 'De melk gaat in een ketel. | De kaas ligt op de plank. | De kaas wordt geperst.'),
  V(true, 'De kaas krijgt zijn vorm onder de pers.'), V(false, 'Jonge kaas heeft langer gelegen dan oude kaas.'), V(true, 'Een kaas ligt ook een tijd in zout water.'), V(false, 'Wrongel is een ander woord voor kaaskorst.'));
add('G2-836',
  Q('Jip heeft 5 euro. Hij verdient er 3 bij. Hoeveel heeft hij?', '8 euro | 2 euro | 3 euro'),
  Q('Jip heeft 9 euro en koopt een boek van 4 euro. Hoeveel houdt hij over?', '5 euro | 13 euro | 4 euro'),
  Q('Lina bewaart haar geld voor een skateboard. Wat doet ze?', 'sparen | uitgeven | verdienen'),
  Q('Een kok krijgt loon voor zijn werk. Wat doet hij?', 'verdienen | sparen | uitgeven'),
  V(true, 'Als je iets koopt, geef je geld uit.'), V(false, 'Sparen betekent dat je je geld meteen uitgeeft.'), V(false, 'Geld dat je spaart, ben je kwijt.'), V(true, 'In een kasboek schrijf je op wat erbij komt en wat eraf gaat.'));
add('G2-676',
  Q('Stel, je hebt 6 euro. Een puzzel kost 8 euro. Hoeveel kom je tekort?', '2 euro | 6 euro | 14 euro'),
  Q('Stel, je hebt 10 euro. Een bal kost 7 euro. Hoeveel houd je over?', '3 euro | 7 euro | 17 euro'),
  Q('Je hebt te weinig geld voor een spel. Wat kun je doen?', 'wachten en sparen | het zonder betalen meenemen | het meteen kopen'),
  Q('Jip spaart 2 euro per week. Na hoeveel weken heeft hij 8 euro?', 'na 4 weken | na 2 weken | na 8 weken'),
  V(true, 'Iets lenen kan ook een oplossing zijn.'), V(false, 'Je hebt 3 euro en iets kost 5 euro. Dan houd je 2 euro over.'), V(true, 'Een nacht wachten helpt soms om goed te kiezen.'), V(false, 'Het duurste is het beste.'));
add('G2-677',
  Q('Wat is reclame?', 'een folder met aanbiedingen | het weerbericht | een brief van school'),
  Q('In een reclame staat “alleen vandaag”. Wat wil de winkel?', 'dat je snel beslist | dat je morgen terugkomt | dat je niets koopt'),
  Q('Welke zin uit een reclame kun je nakijken?', 'Er zitten tien stiften in. | De leukste stiften van het land! | Hiermee teken je als een kunstenaar!'),
  Q('Een vlogger krijgt geld om een spel te laten zien. Wat is dat?', 'reclame | nieuws | een spelregel'),
  V(true, 'Een bedrijf betaalt voor een reclame.'), V(false, 'Een reclame vertelt ook wat er niet goed is aan een product.'), V(false, 'Wat je in een reclame ziet, heb je nodig.'), V(true, 'Een liedje in een reclame helpt je de naam te onthouden.'));

/* de wereld */
add('G2-370',
  P('Welke kaart laat Afrika zien?', '1:gAfrique=(Afrika) | 1:gAmS=(Zuid-Amerika) | 1:gAustr=(Australië)'),
  P('Welke kaart laat Europa zien?', '1:gEurope=(Europa) | 1:gAfrique=(Afrika) | 1:gAmS=(Zuid-Amerika)'),
  Q('In welk werelddeel wonen wij?', 'in Europa | in Azië | in Afrika'),
  Q('Op welk werelddeel ligt bijna overal ijs?', 'op Antarctica | in Azië | in Oceanië'),
  V(true, 'Er zijn zeven werelddelen.'), V(false, 'Afrika is een land.'), V(true, 'In een werelddeel kunnen veel landen liggen.'), V(false, 'Amsterdam is een werelddeel.'));
add('G2-590',
  Q('Wat is er meer op aarde?', 'water | land | allebei evenveel'),
  Q('Van tien worpen waren er drie op land. Hoeveel waren er op water?', '7 worpen | 3 worpen | 13 worpen'),
  Q('Wat is een land?', 'België | Europa | de Stille Oceaan'),
  Q('Hoe wordt de uitslag van het vangspel betrouwbaarder?', 'door vaker te gooien | door één keer goed te gooien | door harder te gooien'),
  V(true, 'Een wereldbol is rond, net als de aarde.'), V(false, 'Als je twee keer land vangt, is er meer land dan water.'), V(true, 'Een oceaan is een heel grote zee.'), V(false, 'Nederland is een werelddeel.'));
add('G2-621',
  Q('Waarom groeien er buiten in Nederland geen bananen?', 'Het is hier te koud. | Het regent hier te veel. | Er is hier te weinig zon in de zomer.'),
  Q('Hoe komen de meeste bananen naar Nederland?', 'met een schip | met een vliegtuig | met de trein'),
  P('Wat groeit er op het land in Nederland?', 'fruits/pear=(de peer) | fruits/pineapple=(de ananas) | fruits/mango=(de mango)'),
  Q('Hoe weet je uit welk land een sinaasappel komt?', 'door het etiket te lezen | door de kleur te bekijken | door hem te wegen'),
  V(true, 'Goudse kaas wordt in Nederland gemaakt.'), V(false, 'Al ons eten komt uit Nederland.'), V(false, 'Bananen groeien in Nederland op een akker.'), V(true, 'Van chocola groeit de cacao in een warm land.'));

/* vrij en gelijk */
add('G2-615',
  Q('Welke regel is een wet?', 'In de auto draag je een gordel. | In onze klas steek je je vinger op. | Bij ons gaan de schoenen uit.'),
  Q('Voor wie geldt een wet?', 'voor iedereen in het land | alleen voor kinderen | alleen voor de politie'),
  Q('Waarom moeten auto’s langzaam rijden bij een school?', 'Er lopen veel kinderen. | Er is te weinig benzine. | Er staan mooie huizen.'),
  Q('Wie beslist waar een hond los mag lopen?', 'de gemeente | de dierenarts | de dierenwinkel'),
  V(true, 'Een schoolregel kan op een andere school anders zijn.'), V(false, 'De koning hoeft zich niet aan de wet te houden.'), V(true, 'Een wet kan veranderen.'), V(false, 'Een regel thuis geldt in heel Nederland.'));
add('G2-906',
  Q('Een auto kost 3 euro en een boek 4 euro. Hoeveel is dat samen?', '7 euro | 1 euro | 12 euro'),
  Q('Iets kost 6 euro. Je betaalt met 10 euro. Hoeveel krijg je terug?', '4 euro | 6 euro | 16 euro'),
  Q('Niemand koopt jouw puzzel van 9 euro. Wat kun je doen?', 'de prijs lager maken | de prijs hoger maken | de puzzel verstoppen'),
  Q('Wat zegt een verkoper?', '“Dat is dan twee euro.” | “Ik wil graag deze pop.” | “Mag het voor één euro?”'),
  V(true, 'Op de vrijmarkt mag je over de prijs praten.'), V(false, 'Wie koopt, krijgt het geld.'), V(false, 'Je geeft 5 euro voor iets van 3 euro. Dan krijg je 3 euro terug.'), V(true, 'Een verkoper kiest een prijs voor zijn spullen.'));
add('G2-122',
  Q('Waarom zijn we op 4 mei stil?', 'We denken aan mensen die in de oorlog omkwamen. | We wachten op het vuurwerk. | We vieren de verjaardag van de koning.'),
  Q('Wat vieren we op 5 mei?', 'dat we vrij zijn | dat de lente begint | dat de koning jarig is'),
  Q('Hoe laat is de stilte op 4 mei?', 'om acht uur ’s avonds | om twaalf uur ’s middags | om acht uur ’s ochtends'),
  Q('Hoe hangt de vlag op de avond van 4 mei?', 'halfstok | in top | binnen'),
  V(true, 'In een vrij land mag je zeggen wat je vindt.'), V(false, 'De stilte op 4 mei duurt een uur.'), V(true, 'Bij een monument leggen mensen bloemen neer.'), V(false, 'In de oorlog mocht je zeggen wat je dacht.'));
add('G2-748',
  Q('Een meisje spreekt nog weinig Nederlands. Hoe kan ze meedoen?', 'We wijzen aan en leren haar de woorden. | Ze kijkt tot ze alles kent. | We praten heel hard tegen haar.'),
  Q('Een jongen in een rolstoel kan de trap niet op. Wat is de oplossing?', 'een ingang zonder trap | buiten op de anderen wachten | een andere dag komen'),
  Q('Wat betekent: iedereen is evenveel waard?', 'Niemand is belangrijker dan een ander. | Iedereen is precies hetzelfde. | Iedereen heeft evenveel geld.'),
  Q('Kinderen lachen om iemands naam. Wat kun je zeggen?', '“Stop, dat is niet oké.” | “Het is ook een rare naam.” | “Neem dan een andere naam.”'),
  V(true, 'Voor iemand die slecht ziet, kun je de letters groter maken.'), V(false, 'Het is eerlijk als een kleuter net zo veel moet tillen als een volwassene.'), V(false, 'Meisjes mogen niet op de goal staan.'), V(true, 'In de wet staat dat je niet mag discrimineren.'));

/* verkeer en water */
add('G2-360',
  P('Welk bord waarschuwt voor iets?', 'sg:kinderen=(het bord met de driehoek) | sg:fiets=(het ronde blauwe bord) | sg:nietfietsen=(het ronde bord met de rode rand)'),
  P('Welk bord verbiedt iets?', 'sg:nietfietsen=(verboden te fietsen) | sg:voetpad=(voetpad) | sg:licht=(verkeerslicht)'),
  P('Welk bord zegt wat je moet doen?', 'sg:fiets=(fietspad) | sg:nietlopen=(verboden te lopen) | sg:kinderen=(let op, kinderen)'),
  Q('Een bord is rond en heeft een rode rand. Wat betekent dat?', 'Hier mag iets niet. | Let op, gevaar. | Hier moet je iets doen.'),
  V(true, 'Een driehoek met de punt omhoog waarschuwt.'), V(false, 'Een rond blauw bord betekent: verboden.'), V(true, 'Aan vorm en kleur herken je de soort van een bord.'), V(false, 'Verkeersborden zijn alleen voor auto’s, een fietser mag doorrijden.'));
add('G2-361',
  P('Je mag hier niet fietsen. Welk bord staat er?', 'sg:nietfietsen=(verboden te fietsen) | sg:fiets=(fietspad) | sg:nietlopen=(verboden te lopen)'),
  P('Straks komt er een stoplicht. Welk bord staat er?', 'sg:licht=(verkeerslicht) | sg:stop=(stop) | sg:kinderen=(let op, kinderen)'),
  P('Dit pad is om te lopen. Welk bord staat er?', 'sg:voetpad=(voetpad) | sg:nietlopen=(verboden te lopen) | sg:zebra=(zebrapad)'),
  P('Er is een school in de buurt. Welk bord staat er?', 'sg:kinderen=(let op, kinderen) | sg:voetpad=(voetpad) | sg:voorrang=(voorrang geven)'),
  V(true, 'Bij een stopbord stop je, ook als er niets aankomt.'), V(false, 'Een leeg rond bord met een rode rand betekent dat je er mag rijden.'), V(true, 'Bij een zebrapad moeten auto’s je laten oversteken.'), V(false, 'Waar een bord staat, hoef je niet meer te kijken.'));
add('G2-680',
  Q('Waar wacht je op de bus?', 'een stap van de stoeprand af | vlak op de rand van de stoep | op de weg, bij de streep'),
  Q('Je moet bij de volgende halte eruit. Wat doe je?', 'op de stopknop drukken | naar de chauffeur rennen | vast bij de deur gaan springen'),
  Q('Je bent uitgestapt en moet naar de overkant. Wat doe je?', 'wachten tot de bus weg is | voor de bus langs lopen | achter de bus langs rennen'),
  Q('Je staat in een rijdende bus. Wat doe je?', 'Ik houd me goed vast. | Ik loop heen en weer. | Ik ga op één been staan.'),
  V(true, 'Eerst stappen mensen uit, dan stap jij in.'), V(false, 'Bij het uitstappen checkt de chauffeur jou uit.'), V(false, 'Achter de bus kan de chauffeur je goed zien.'), V(true, 'Je blijft zitten tot de bus stilstaat.'));
add('G2-611',
  Q('Een vriend roept: durf jij van de muur te springen? Wat zeg je?', '“Nee, dat is gevaarlijk.” | “Ja, als jij eerst gaat.” | “Ja, maar niemand mag het zien.”'),
  Q('Je gaat skeeleren. Wat bescherm je met een helm?', 'je hoofd | je knieën | je handen'),
  Q('Je zwemvest zit los. Wat doe je voordat je de boot in gaat?', 'het laten vastmaken | het uitdoen | het met één hand vasthouden'),
  Q('Je weet niet of iets veilig is. Wat doe je het eerst?', 'stoppen en nadenken | snel proberen | wegkijken'),
  V(true, 'Een helm helpt alleen als hij vastzit.'), V(false, 'Met een zwemvest hoeft er geen volwassene bij te zijn.'), V(true, 'In het donker hoort er licht op je fiets.'), V(false, 'Als je vriend het ook doet, is het veilig.'));
add('G2-118',
  Q('Er valt een kind in de sloot. Wat doe je het eerst?', 'hard om hulp roepen | er zelf in springen | naar huis lopen'),
  Q('Je wilt iemand in het water helpen. Hoe doe je dat?', 'op mijn buik een stok aanreiken | staand mijn hand geven | hem achterna zwemmen'),
  Q('Er hangt een rode vlag op het strand. Wat betekent dat?', 'Je mag niet zwemmen. | Hier is het ondiep. | De reddingsbrigade is er.'),
  Q('Je bal drijft weg in zee. Wat doe je?', 'Ik laat hem gaan en vertel het. | Ik zwem erachteraan. | Ik loop tot mijn nek het water in.'),
  V(true, 'Ook met een zwemdiploma zwem je samen met iemand.'), V(false, 'Op nat ijs van één nacht kun je veilig schaatsen.'), V(true, 'Bij onweer ga je het water uit.'), V(false, 'Op de rand van het zwembad mag je rennen.'));

/* hulp en gemeente */
add('G2-684',
  Q('Je vindt een aansteker. Wat doe je?', 'Ik geef hem aan een volwassene. | Ik kijk of hij werkt. | Ik gooi hem in de struiken.'),
  Q('De rookmelder gaat af en je ruikt rook. Wat doe je?', 'meteen naar buiten gaan | mijn spullen inpakken | onder mijn bed kruipen'),
  Q('Waarom blijf je laag als er rook is?', 'Bij de grond is minder rook. | Bij de grond is het donker. | Bij de grond is meer rook.'),
  Q('Waarom staat een kaars niet bij het gordijn?', 'Het gordijn kan snel in brand vliegen. | Het gordijn wordt er vies van. | De kaars geeft dan minder licht.'),
  V(true, 'Vuur gebruiken mensen om te koken en warm te blijven.'), V(false, 'Voor je knuffel mag je nog even terug naar binnen.'), V(true, 'Een vuur gaat uit als er geen lucht bij kan.'), V(false, 'Als de rookmelder piept, wacht je tot het ophoudt.'));
add('G2-685',
  Q('Het alarm gaat. Wat doe je met je tas?', 'laten liggen | meenemen | in de gang zetten'),
  Q('Wat betekent een groen bord met een rennend mannetje?', 'de uitgang | de brandblusser | de gymzaal'),
  Q('Waarom leest de juf of meester buiten de namen op?', 'om te weten of iedereen er is | om een spelletje te doen | om te zien wie het snelst was'),
  Q('Je bent op de wc als het alarm gaat. Wat doe je?', 'Ik ga met de dichtstbijzijnde groep mee. | Ik doe de deur op slot. | Ik loop terug naar mijn lokaal.'),
  V(true, 'Bij een ontruiming lopen we rustig door.'), V(false, 'Buiten mag je meteen naar huis lopen.'), V(false, 'Een oefening telt niet, dan mag je blijven zitten.'), V(true, 'Op de verzamelplaats wacht je bij je eigen groep.'));
add('G2-617',
  Q('De lamp in jullie straat is stuk. Waar meld je dat?', 'bij de gemeente | bij de bibliotheek | bij de supermarkt'),
  Q('Waar vraag je een nieuw paspoort aan?', 'bij de gemeente | bij de politie | bij de huisarts'),
  Q('Wie kiest de gemeenteraad?', 'de mensen die er wonen | de koning en de koningin | de burgemeester alleen'),
  Q('Waar komt een deel van het geld van de gemeente vandaan?', 'van belasting | van zakgeld | van de kerk'),
  V(true, 'De gemeente laat het afval ophalen.'), V(false, 'De gemeente regelt wat jij vanavond eet.'), V(false, 'De burgemeester beslist zonder de gemeenteraad.'), V(true, 'Ook kinderen kunnen de gemeente een brief schrijven.'));
add('G2-757',
  Q('Jullie willen een feest in de straat. Wat moet je het eerst doen?', 'de gemeente vragen of het mag | de tafels klaarzetten | het afval opruimen'),
  Q('Niemand weet van het feest. Welke taak is vergeten?', 'uitnodigen | opruimen | muziek maken'),
  Q('Iemand helpt mee en krijgt er geen geld voor. Hoe heet zo iemand?', 'een vrijwilliger | een verkoper | een burgemeester'),
  Q('Hoe kun je taken goed verdelen?', 'vragen wie wat wil en kan doen | alles door één kind laten doen | wachten tot iemand begint'),
  V(true, 'Een kleine taak kan ook belangrijk zijn.'), V(false, 'Als het feest voorbij is, is het werk ook klaar.'), V(true, 'Als twee kinderen dezelfde taak willen, kunnen ze het samen doen.'), V(false, 'Voor een feest hoef je van tevoren geen afspraken te maken.'));
add('G2-413',
  Q('Wat doet Noor op de dag na dinsdag?', 'naar de bso | naar zwemles | buiten spelen', 'wk:zwemles.buiten spelen.bso.bij oma.vrij'),
  Q('Op welke dag heeft Noor zwemles?', 'maandag | woensdag | donderdag', 'wk:zwemles.vrij.bso.naar de bieb.vrij'),
  Q('Hoeveel dagen gaat Sem naar de bso?', 'twee dagen | één dag | drie dagen', 'wk:bso.buiten spelen.bij opa.bso.vrij'),
  Q('Op welke dag is Sem bij opa?', 'woensdag | dinsdag | vrijdag', 'wk:buiten spelen.bso.bij opa.zwemles.vrij'),
  V(true, 'Een schema helpt om te weten wat er komt.'), V(false, 'Donderdag is de dag na vrijdag.'), V(true, 'In een weekplanning kan ook een vrije middag staan.'), V(false, 'Ieder kind doet na school hetzelfde.'));

return T;
};
