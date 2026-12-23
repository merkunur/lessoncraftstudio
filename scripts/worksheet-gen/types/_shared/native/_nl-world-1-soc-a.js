/**
 * _nl-world-1-soc-a.js: groep 3, mens en maatschappij: samen in de klas (afspraken, kennismaken, stemmen, je plek), veilig op weg,
 * gevoelens en vrienden.
 */
'use strict';
const D = require('./_nl-world-1-art.js');
module.exports = (K) => {
  const P = [], JN = ['ja', 'nee'];

  /* ================= 1. samen in de klas */
  P.push({ id: 'K-712', per: 1, title: 'Onze klassenregels', but: 'De afspraken van de klas noemen en laten zien hoe je dat doet.',
    ins: ['Doet het kind het goed? Kruis aan. Teken een regel van onze klas.', 'Doet het kind het goed? Kruis aan. Kies de goede regel. Teken er een bij.', 'Lees en kruis aan: welke regel past erbij? Schrijf zelf een regel op.'],
    how: 'Maak de regels samen met de klas, met “wel”-woorden: we lopen, we luisteren. Laat elke regel naspelen, eerst hoe het moet.',
    know: 'Een regel werkt beter als kinderen weten waarom hij er is. Vraag steeds: wie heeft er last van als je dit niet doet?',
    lv: (lv, c) => {
      const G = [['c:handupp', 'Dit kind steekt een hand op.'], ['6:couloir', 'Ze lopen rustig op de gang.'], ['6:range-caisse', 'Dit kind ruimt op.'], ['6:doublefile', 'Ze staan netjes in de rij.'], ['k:delar', 'Ze delen de spullen.']], S = [['6:couloircourt', 'Dit kind rent op de gang.'], ['6:parlenttous', 'Ze praten door elkaar.'], ['k:knuffar', 'Dit kind duwt een ander.'], ['k:kastar', 'Dit kind gooit met een boek.'], ['6:feutresparterre', 'Dit kind laat de stiften liggen.']];
      const q = [['Twee kinderen willen tegelijk iets zeggen. Welke regel helpt?', 'We steken onze hand op.', ['We ruimen samen op.', 'We lopen op de gang.']], ['Er liggen potloden op de grond. Welke regel helpt?', 'We ruimen samen op.', ['We steken onze hand op.', 'We praten om de beurt.']], ['Je moet naar de wc, langs een andere klas. Welke regel helpt?', 'We lopen rustig op de gang.', ['We delen de lijm.', 'We ruimen de blokken op.']], ['Er is één schaar en jullie zijn met z’n tweeën. Welke regel helpt?', 'We doen het om de beurt.', ['We hangen onze jas op.', 'We zitten op onze stoel.']], ['Iemand vertelt in de kring. Welke regel helpt?', 'We luisteren naar elkaar.', ['We wassen onze handen.', 'We ruimen de verf op.']]];
      if (lv === 1) return [c.vf('Doet het kind het goed? Kruis aan.', G, S, 4, { labels: JN, min: 72, max: 92, figMax: 84 }), c.dessine('Teken een regel van onze klas.', '', { min: 170, max: 260 })];
      if (lv === 2) return [c.vf('Doet het kind het goed? Kruis aan.', G, S, 4, { labels: JN, min: 58, max: 72 }), c.q('Welke regel helpt? Kruis aan.', q, 1, { stack: true }), c.dessine('Teken een regel die jij belangrijk vindt.', '', { min: 110, max: 190 })];
      return [c.q('Welke regel helpt? Kruis aan.', q, 3, { stack: true }), c.ecris('Schrijf een regel voor onze klas. Begin met “we”.', 3, 'We')];
    } });

  P.push({ id: 'G1-969', per: 1, title: 'Dit ben ik, wie ben jij?', but: 'Kennismaken: elkaar vragen stellen en onthouden wat de ander vertelt.',
    ins: ['Teken jezelf en je maatje. Vraag wat je maatje leuk vindt en kruis aan.', 'Vraag het aan je maatje. Schrijf het antwoord op. Wat is een goede vraag?', 'Stel vier vragen aan je maatje en schrijf op. Vertel iets over je maatje.'],
    how: 'Zet de kinderen in tweetallen met de stoelen naar elkaar toe. De een vraagt, de ander vertelt, daarna wisselen. Aan het eind stelt ieder zijn maatje voor aan de klas.',
    know: 'Alles mag, niets moet: een kind mag een vraag overslaan. Vraag niet verplicht naar thuis, vakantie of cadeautjes.',
    lv: (lv, c) => {
      const L = c.un([[['6:toboggan', 'buiten spelen'], ['P:malar', 'schilderen'], ['P:sjunger', 'zingen'], ['classroom/book', 'boeken']], [['k:fotboll', 'voetballen'], ['toys/blocks', 'bouwen'], ['k:dansar', 'dansen'], ['animals/dog', 'dieren']], [['c:klattra', 'klimmen'], ['classroom/crayon', 'tekenen'], ['music/drum', 'muziek'], ['toys/dice', 'spelletjes']], [['camping/tent', 'kamperen'], ['P:malar', 'schilderen'], ['k:fotboll', 'voetballen'], ['classroom/book', 'boeken']], [['c:hoppa', 'springen'], ['kitchen tools/pan', 'koken'], ['!puzzel', 'puzzelen'], ['6:toboggan', 'buiten spelen']]]);
      const V = [['Wat eet je graag?', 'Waar speel je graag?', 'Wat kun je goed?'], ['Welk dier vind je lief?', 'Wat vind je lekker?', 'Wat speel je graag?'], ['Wat is je lievelingskleur?', 'Wat doe je graag buiten?', 'Welk liedje vind je mooi?']];
      const vr = c.un([V[0], V[1], V[2], [V[0][1], V[1][0], V[2][2]], [V[2][0], V[0][2], V[1][1]]]);
      const goed = c.q('Je maatje zegt: “Ik hou van tekenen.” Wat zeg je dan?', [['Kies een goede vraag over tekenen.', 'Wat teken je het liefst?', ['Heb je al gegeten?', 'Tekenen is stom.']], ['Wat past bij goed luisteren?', 'Ik wacht tot mijn maatje klaar is.', ['Ik loop weg.', 'Ik praat erdoorheen.']], ['Je hebt je maatje niet verstaan. Wat zeg je?', 'Wil je het nog een keer zeggen?', ['Dan maar niet.', 'Jij praat gek.']]], 1, { stack: true });
      goed.h = 'Wat is goed? Kruis aan.';
      if (lv === 1) return [c.dessine('Teken jezelf en je maatje.', ['ik', 'mijn maatje'], { min: 250, max: 430 }), c.choix('Wat vindt je maatje leuk? Vraag het en kruis aan.', L, { cols: 4, max: 150 })];
      if (lv === 2) return [c.dessine('Teken je maatje.', '', { min: 120, max: 190 }), ...vr.map((t) => c.ecris(t, 1, 'Mijn maatje zegt:')), goed];
      return [...vr.map((t) => c.ecris(t, 1, 'Mijn maatje zegt:')), c.ecris('Bedenk zelf een vraag en schrijf het antwoord op.', 2, 'Mijn vraag:'), goed, c.ecris('Vertel iets over je maatje aan de klas.', 1, 'Dit is')];
    } });

  P.push({ id: 'G1-773', per: 1, title: 'De klassenvergadering: om de beurt praten', but: 'In de klassenvergadering luisteren, een idee geven en iets afspreken.',
    ins: ['Is dat goed vergaderen? Kruis aan. Teken jouw idee voor de klas.', 'Schrijf 1, 2, 3, 4: hoe gaat een vergadering? Wat zeg je? Kruis aan.', 'Wat zeg je in de vergadering? Kruis aan. Schrijf je idee en waarom.'],
    how: 'Vergader elke week kort in de kring: een voorzitter geeft de beurt, een praatbal gaat rond en iemand tekent op wat jullie afspreken. Kijk de week erna of het gelukt is.',
    know: 'Praat over het probleem, niet over wie het deed. Namen noemen alleen als iemand een compliment krijgt.',
    lv: (lv, c) => {
      const G = [['c:handupp', 'Ik steek mijn hand op.'], ['P:samling', 'Ik zit in de kring en luister.'], ['k:b3', 'Ik vertel mijn idee.'], ['k:b6', 'Ik wacht op mijn beurt.']], S = [['6:parlenttous', 'We praten allemaal tegelijk.'], ['k:skrattar', 'Ik lach een ander uit.'], ['6:coupeparole', 'Ik praat door een ander heen.']];
      const ST = [['', 'Iemand vertelt wat het probleem is.', 'probleem'], ['', 'We bedenken samen ideeën.', 'ideeën'], ['', 'We kiezen een idee.', 'kiezen'], ['', 'We kijken een week later of het werkt.', 'kijken']];
      const q = [['Je bent het niet eens met Noor. Wat zeg je?', 'Ik denk er anders over, want ik vind rust fijn.', ['Jij snapt er niets van.', 'Hou je mond, Noor.']], ['Sem durft niets te zeggen. Wat doe je?', 'Ik vraag of hij ook een idee heeft.', ['Ik zeg dat hij saai is.', 'Ik praat voor hem.']], ['Er is ruzie over de voetbal. Wat zeg je in de kring?', 'Wat kunnen we afspreken over de bal?', ['Het is altijd de schuld van Bas.', 'Ik pak de bal gewoon.']], ['Twee kinderen praten tegelijk. Wat zegt de voorzitter?', 'Eerst jij, daarna jij.', ['Wie het hardst roept, mag.', 'Niemand mag meer praten.']]];
      const H = c.un(['Teken jouw idee voor een fijn plein.', 'Teken jouw idee voor een fijne leeshoek.', 'Teken jouw idee voor een feest in de klas.', 'Teken jouw idee voor een gezellige kring.', 'Teken jouw idee voor een opgeruimde klas.']);
      if (lv === 1) return [c.vf('Is dat goed vergaderen? Kruis aan.', G, S, 4, { labels: JN, min: 72, max: 92, figMax: 84 }), c.dessine(H, '', { min: 160, max: 250 })];
      if (lv === 2) return [c.etapes('Hoe gaat een vergadering? Schrijf 1, 2, 3, 4.', ST, { min: 42, max: 70 }), c.q('Wat zeg of doe je? Kruis aan.', q, 2, { stack: true })];
      return [c.q('Wat zeg of doe je? Kruis aan.', q, 2, { stack: true }), c.ecris(c.un(['Wat kan er beter op het plein?', 'Wat kan er beter in de rij?', 'Wat kan er beter bij het opruimen?', 'Wat kan er beter bij het eten in de klas?', 'Wat kan er beter in de kring?']), 2, 'Mijn idee is'), c.ecris('Waarom is dat een goed idee?', 3, 'Zo')];
    } });

  P.push({ id: 'G1-669', replaces: true, per: 1, title: 'Stemmen in de klas: tel de stemmen', but: 'Samen stemmen, de stemmen tellen en zeggen welk idee wint.',
    ins: ['Tel de streepjes. Schrijf het getal. Lees de vraag en kruis aan.', 'Tel de stemmen. Lees en kruis aan. Is het eerlijk? Kruis aan.', 'Tel, reken uit en kruis aan. Stem met je groepje en schrijf op.'],
    how: 'Laat de klas echt stemmen over iets kleins, bijvoorbeeld welk boek je voorleest. Ieder kind heeft één stem. Doe het ook een keer geheim, met briefjes: dan kiest niemand zijn vriend na.',
    know: 'De meeste stemmen winnen, maar wie verliest, hoort er nog steeds bij. Bij gelijk veel stemmen stem je opnieuw tussen die twee.',
    lv: (lv, c) => {
      const ON = c.un([[['P:sjunger', 'zingen'], ['classroom/book', 'voorlezen'], ['k:fotboll', 'voetballen']], [['toys/blocks', 'bouwen'], ['P:malar', 'schilderen'], ['k:dansar', 'dansen']], [['fruits/apple', 'appel'], ['fruits/banana', 'banaan'], ['fruits/pear', 'peer']], [['6:toboggan', 'speeltuin'], ['P:skogen', 'bos'], ['zoo animals/elephant', 'dierentuin']], [['P:bok', 'boek'], ['!puzzel', 'puzzel'], ['music/drum', 'muziek']]]);
      const NN = lv === 1 ? c.un([[7, 4], [5, 8], [9, 6], [4, 7], [8, 5]]) : lv === 2 ? c.un([[9, 6, 8], [5, 11, 7], [8, 4, 10], [12, 7, 5], [6, 9, 7]]) : c.un([[5, 2, 3], [3, 6, 2], [4, 1, 7], [6, 3, 1], [2, 4, 5]]), R = NN.map((n, i) => [ON[i][0], ON[i][1], n]);
      const tel = D.stemmen(K, 'Tel de streepjes. Schrijf het getal.', R, c.fig), hi = R.reduce((a, b) => (b[2] > a[2] ? b : a)), lo = R.reduce((a, b) => (b[2] < a[2] ? b : a)), som = NN.reduce((a, b) => a + b, 0);
      const E = [['Ieder kind heeft één stem.', 'We tellen alle stemmen.', 'Je mag kiezen wat jij wilt.', 'Ook wie verliest, doet weer mee.'], ['Juf telt alleen de stemmen van haar vrienden.', 'Bram mag drie keer stemmen.', 'Wie het hardst roept, wint.', 'Meisjes mogen niet stemmen.']];
      const Q1 = c.S.ask('Kruis aan.', c.S.Q([{ q: 'Welk idee wint?', a: hi[1], w: R.filter((x) => x !== hi).map((x) => x[1]) }, { q: 'Welk idee krijgt de minste stemmen?', a: lo[1], w: R.filter((x) => x !== lo).map((x) => x[1]) }], lv === 1 ? 1 : 2, c.ctx, c.key()));
      if (lv === 1) return [tel, Q1, c.dessine('Waar wil jij over stemmen? Teken twee ideeën.', ['idee 1', 'idee 2'], { min: 190, max: 320 })];
      if (lv === 2) return [tel, Q1, c.vf('Is dat eerlijk stemmen? Kruis aan.', E[0], E[1], 3, { labels: ['eerlijk', 'niet eerlijk'], min: 42, max: 56 })];
      return [tel, c.mots('Reken uit.', [['', 'Hoeveel kinderen stemden?', String(som)], ['', `Hoeveel stemmen heeft “${hi[1]}” meer dan “${lo[1]}”?`, String(hi[2] - lo[2])]], 2, { nobank: true, fixe: true, min: 48 }), c.vf('Is dat eerlijk stemmen? Kruis aan.', E[0], E[1], 2, { labels: ['eerlijk', 'niet eerlijk'], min: 42 }), c.ecris('Stem met je groepje. Waarover? Wat wint?', 1, 'Wij stemmen over')];
    } });

  P.push({ id: 'G1-653', replaces: true, per: 1, title: 'Regels in het zwembad, de bieb en de bus', but: 'Vertellen welke regel bij welke plek hoort en waarom.',
    ins: ['Bij welke plek hoort het? Trek een lijn. Is het goed? Kruis aan.', 'Bij welke plek hoort de regel? Kruis aan. Waarom? Trek een lijn.', 'Lees de regel. Waarom is hij er? Kruis aan. Schrijf een regel voor een plek.'],
    how: 'Speel een plek na in de klas: we zitten in de bus, we zijn in de bieb. De anderen raden waar je bent.',
    know: 'Regels verschillen per plek: in de gymzaal mag je rennen, langs het zwembad niet. Een regel is er om iedereen veilig en prettig te laten meedoen.',
    lv: (lv, c) => {
      const PL = [['!zwembad', 'het zwembad'], ['!bieb', 'de bieb'], ['c:buss', 'de bus'], ['!gymzaal', 'de gymzaal']];
      const R = { 0: ['Ik ga eerst onder de douche.', 'Ik ren niet langs het water.', 'Ik blijf bij een volwassene tot ik een diploma heb.'], 1: ['Ik praat zacht.', 'Ik breng het boek op tijd terug.', 'Ik ben zuinig op de boeken.'], 2: ['Ik check in met mijn kaart.', 'Ik stoor de chauffeur niet.', 'Ik blijf zitten tot we stilstaan.'] };
      const A = [['!zwembad', '', '', 'Ik neem een handdoek mee.', 'zwembad'], ['!bieb', '', '', 'Ik kies een boek om te lenen.', 'bieb'], ['c:buss', '', '', 'Ik check in met mijn kaart.', 'bus'], ['!gymzaal', '', '', 'Ik trek mijn gymschoenen aan.', 'gymzaal']];
      const W = [['', 'langs het zwembad lopen, niet rennen', '', 'want de vloer is glad'], ['', 'zacht praten in de bieb', '', 'want andere mensen lezen'], ['', 'je goed vasthouden in de bus', '', 'want de bus kan hard remmen'], ['', 'afval in de bak doen in het park', '', 'want dan blijft het gras schoon']];
      const q = [['Waarom ren je niet langs het zwembad?', 'Je kunt uitglijden.', ['Het water wordt koud.', 'Je wordt er moe van.']], ['Waarom breng je een boek terug naar de bieb?', 'Een ander wil het ook lezen.', ['Het boek wordt oud.', 'Je moet het boek nog betalen.']], ['Waarom stoor je de chauffeur niet?', 'Hij moet op de weg letten.', ['Hij kan niet praten.', 'De bus wordt dan vol.']], ['Waarom doe je je ringen en kettingen af bij gym?', 'Je kunt ermee blijven haken.', ['Ze worden nat.', 'Ze maken lawaai.']]];
      if (lv === 1) return [c.relie('Waar ben je dan? Trek een lijn.', A, 4, { min: 76, max: 98, lw: 220, rw: 340, figMax: 90 }), c.vf('Is dat goed? Kruis aan.', ['Ik praat zacht in de bieb.', 'Ik douche voor het zwemmen.', 'Ik zit stil in de bus.'], ['Ik ren langs het zwembad.', 'Ik gil in de bieb.', 'Ik loop heen en weer in de rijdende bus.'], 3, { labels: JN, min: 42 })];
      if (lv === 2) return [c.tri('Bij welke plek hoort de regel? Kruis aan.', PL.slice(0, 3).map(([f, t]) => [f, t]), [R[0], R[1], R[2]], 5, { colW: 106, min: 46, max: 58, sizes: c.un([[2, 2, 1], [1, 2, 2], [2, 1, 2]]) }), c.relie('Waarom is die regel er? Trek een lijn.', W, 3, { min: 54, max: 66, lw: 320, rw: 290 })];
      return [c.q('Waarom is de regel er? Kruis aan.', q, 3, { stack: true, max: 134 }), c.ecris(c.un(['Schrijf een regel voor de speeltuin.', 'Schrijf een regel voor de winkel.', 'Schrijf een regel voor de kinderboerderij.', 'Schrijf een regel voor het zwembad.', 'Schrijf een regel voor het bos.']), 3, 'We')];
    } });

  P.push({ id: 'G1-654', replaces: true, per: 2, title: 'Helpen, eerlijk zijn, je houden aan een afspraak', but: 'Voorbeelden noemen van helpen, eerlijk zijn en je afspraak nakomen.',
    ins: ['Is dat fijn voor de ander? Kruis aan. Teken hoe jij iemand helpt.', 'Wat laat het kind zien? Kruis aan. Wat doe jij? Kruis aan.', 'Lees het verhaal. Kruis aan wat eerlijk is. Schrijf over jezelf.'],
    how: 'Vertel zelf een keer dat je iets fout deed en het hebt goedgemaakt. Dat maakt het voor kinderen makkelijker om eerlijk te zijn.',
    know: 'Eerlijk zijn is soms moeilijk, vooral als je bang bent voor straf. Bedank een kind dat de waarheid zegt, ook als er iets kapot is.',
    lv: (lv, c) => {
      const G = [['k:hjalpupp', 'Ik help je overeind.'], ['k:delar', 'We delen de stiften.'], ['k:trostar', 'Ik troost je.'], ['k:b6', 'We doen het om de beurt, zoals beloofd.']], S = [['k:tarmossan', 'Ik pak je muts af.'], ['k:tarallt', 'Ik houd het zelf.'], ['k:river', 'Ik gooi je toren om.']];
      const H = ['Ik draag de tas van oma.', 'Ik doe de rits van mijn zusje dicht.', 'Ik raap het potlood van Mila op.'], E = ['Ik zeg dat ik het glas heb gebroken.', 'Ik geef het geld terug dat ik te veel kreeg.', 'Ik zeg dat ik heb afgekeken.'], A = ['Ik kom om drie uur thuis, zoals beloofd.', 'Ik geef het boek op vrijdag terug, zoals beloofd.', 'Ik voer de vissen op maandag, zoals beloofd.'];
      const q = [['Je vindt een want op het plein. Wat is eerlijk?', 'Ik breng hem naar de juf.', ['Ik stop hem in mijn tas.', 'Ik gooi hem over het hek.']], ['Je hebt verf omgestoten. Juf vraagt wie het was.', 'Ik zeg dat ik het heb gedaan en help opruimen.', ['Ik wijs naar Tim.', 'Ik zeg niets.']], ['Je hebt beloofd met Aya te spelen. Nu vraagt Daan je ook.', 'Ik zeg dat ik eerst met Aya speel.', ['Ik doe of ik Aya niet zie.', 'Ik zeg dat Aya niet mag meedoen.']], ['Je krijgt bij de bakker een euro te veel terug.', 'Ik geef de euro terug.', ['Ik koop er een koek van.', 'Ik ren naar buiten.']]];
      if (lv === 1) return [c.vf('Is dat fijn voor de ander? Kruis aan.', G, S, 5, { labels: JN, min: 66, max: 86, figMax: 80 }), c.dessine('Teken hoe jij iemand helpt.', '', { min: 140, max: 240 })];
      if (lv === 2) return [c.tri('Wat laat het kind zien? Kruis aan.', ['helpen', 'eerlijk zijn', 'afspraak'], [H, E, A], 5, { colW: 106, min: 46, max: 76, sizes: c.un([[2, 2, 1], [1, 2, 2], [2, 1, 2]]) }), c.q('Wat doe je? Kruis aan.', q, 1, { stack: true })];
      return [c.q('Wat is eerlijk? Kruis aan.', q, 3, { stack: true }), c.ecris('Welke afspraak heb jij thuis of op school? Lukt het?', 3, 'Mijn afspraak is')];
    } });

  P.push({ id: 'G1-837', per: 1, title: 'Van fouten kun je leren', but: 'Zeggen wat je kunt doen als iets nog niet lukt.',
    ins: ['Wat helpt als het niet lukt? Kruis aan. Teken iets wat je nog leert.', 'Wat zeg je tegen jezelf? Kruis aan. Wat doe je? Kruis aan.', 'Maak van “ik kan het niet” een zin die helpt. Lees en kruis aan. Schrijf.'],
    how: 'Vier een fout van de dag: wie wil, vertelt wat er misging en wat hij ervan leerde. Begin met een fout van jezelf.',
    know: '“Ik kan het nog niet” houdt de deur open. Geef een compliment voor wat het kind deed (“je probeerde een andere manier”), niet alleen voor de uitkomst.',
    lv: (lv, c) => {
      const G = [['k:bygga', 'Ik probeer het nog een keer.'], ['k:fraga', 'Ik vraag om hulp.'], ['k:andas', 'Ik adem rustig en ga verder.'], ['k:cyklar', 'Ik oefen elke dag een beetje.']], S = [['k:kastar', 'Ik gooi met mijn boek.'], ['k:knuffar', 'Ik duw een ander.'], ['k:river', 'Ik gum het blad stuk.']];
      const Z = [['Ik kan het nog niet, maar ik oefen.', 'Fouten maken mag. Ik kijk wat er misging.', 'Ik probeer het op een andere manier.', 'Ik vraag of iemand het voordoet.'], ['Ik kan nooit iets.', 'Ik stop ermee, ik leer het toch niet.', 'Iedereen is slimmer dan ik.', 'Als het fout is, verstop ik het.']];
      const q = [['Je som is fout. Wat doe je?', 'Ik kijk waar het misging.', ['Ik kras het blad vol.', 'Ik gooi mijn potlood weg.']], ['Je valt van je fiets. Wat helpt je om het te leren?', 'opstaan en weer oefenen', ['nooit meer fietsen', 'boos zijn op de fiets']], ['Je kunt een woord niet lezen. Wat doe je?', 'Ik lees de letters een voor een.', ['Ik sla het boek dicht.', 'Ik zeg zomaar iets.']], ['Je vriend maakt een fout bij het voorlezen. Wat zeg je?', 'Geeft niet, probeer het nog eens.', ['Haha, fout!', 'Ga maar weg.']]];
      const N = [['', 'Ik kan niet fietsen.', '', 'Ik kan nog niet fietsen. Ik oefen.'], ['', 'Mijn toren valt steeds om.', '', 'Ik maak de onderkant breder.'], ['', 'Ik snap de som niet.', '', 'Ik vraag of je het voordoet.'], ['', 'Mijn letter is scheef.', '', 'Ik schrijf hem nog een keer.']];
      if (lv === 1) return [c.vf('Het lukt nog niet. Helpt dit jou? Kruis aan.', G, S, 4, { labels: JN, min: 72, max: 92, figMax: 84 }), c.dessine('Teken iets wat jij nog aan het leren bent.', '', { min: 160, max: 260 })];
      if (lv === 2) return [c.vf('Helpt deze zin jou? Kruis aan.', Z[0], Z[1], 5, { labels: ['helpt', 'helpt niet'], min: 44, max: 60 }), c.q('Wat doe je? Kruis aan.', q, 2, { stack: true })];
      return [c.relie('Wat kun je ook zeggen? Trek een lijn.', N, 4, { min: 54, max: 66, lw: 250, rw: 350 }), c.q('Wat doe je? Kruis aan.', q, 1, { stack: true }), c.ecris('Wat kon je eerst niet en nu wel? Hoe heb je dat geleerd?', 3, 'Eerst kon ik niet')];
    } });

  P.push({ id: 'G1-852', per: 1, title: 'Waar staat het in ons lokaal?', but: 'Met links, rechts, naast, achter en tegenover zeggen waar iets staat.',
    ins: ['Kijk naar de plaat van de klas. Klopt het? Kruis aan. Teken in jouw lokaal.', 'Kijk naar de plaat. Links of rechts? Kruis aan. Klopt het? Kruis aan.', 'Kijk naar de klas. Lees en kruis aan. Schrijf en teken over jouw eigen lokaal.'],
    how: 'Geef eerst opdrachten in het echt: ga links van de deur staan, ga tegenover het bord zitten. Bij de plaat kijken we van voren: links op het blad is links.',
    know: 'Links en rechts hangen af van waar je staat. Spreek daarom steeds af: we kijken van hier. Veel kinderen verwisselen links en rechts nog; dat is in groep 3 gewoon.',
    lv: (lv, c) => {
      const o = c.un([['kast', 'bord', 'deur', 'plant'], ['deur', 'raam', 'bord', 'kast'], ['plant', 'bord', 'kast', 'deur'], ['kast', 'deur', 'raam', 'plant'], ['deur', 'bord', 'plant', 'kast']]), LW = { kast: 'de kast', bord: 'het digibord', deur: 'de deur', plant: 'de plant', raam: 'het raam' };
      const plaat = { ...c.grand('Kijk naar de klas.', 'lokaal', [640, 230], () => D.lokaal(o), { min: lv === 1 ? 225 : 200, max: 240, words: o }), plain: true };
      const L = o.map((x) => LW[x]), H = L.map((x) => x[0].toUpperCase() + x.slice(1)), waar = [], fout = [];
      const pre = ['staat', 'hangt', 'zit'], ww = (x) => ({ kast: 'staat', bord: 'hangt', deur: 'zit', plant: 'staat', raam: 'zit' }[x]);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (i !== j && Math.abs(i - j) <= (lv === 1 ? 1 : 2)) { const s = i < j ? 'links' : 'rechts', t = i < j ? 'rechts' : 'links'; waar.push(`${H[i]} ${ww(o[i])} ${s} van ${L[j]}.`); fout.push(`${H[i]} ${ww(o[i])} ${t} van ${L[j]}.`); }
      waar.push(`${H[1]} ${ww(o[1])} tussen ${L[0]} en ${L[2]}.`); fout.push(`${H[3]} ${ww(o[3])} tussen ${L[0]} en ${L[1]}.`);
      const Q = [0, 1, 2].map((i) => ({ q: `Wat zie je meteen rechts van ${L[i]}?`, a: L[i + 1], w: [L[i === 0 ? 2 : i - 1], L[(i + 3) % 4 === i ? 0 : (i === 2 ? 0 : 3)]] })).concat([1, 2, 3].map((i) => ({ q: `Wat zie je meteen links van ${L[i]}?`, a: L[i - 1], w: [L[i === 3 ? 0 : i + 1], L[i === 1 ? 3 : i === 2 ? 0 : 1]] })));
      const jw = c.un([['Teken wat er tegenover jouw tafel is.', 'Wie zit er naast jou? Wat staat er achter je?'], ['Teken wat er in jouw lokaal links van de deur is.', 'Wat staat er in jouw lokaal tegenover het bord?'], ['Teken wie of wat er naast jou is.', 'Wat zie je in jouw lokaal rechts van de deur?'], ['Teken wat er achter jouw stoel is.', 'Wat staat er in jouw lokaal links van het bord?'], ['Teken wat er in jouw lokaal rechts van het bord is.', 'Wie zit er tegenover jou?']]);
      if (lv === 1) return [plaat, c.vf('Klopt het? Kruis aan.', waar, fout, 3, { labels: ['klopt', 'klopt niet'], min: 42, max: 52 }), c.dessine(jw[0], '', { min: 110, max: 200 })];
      if (lv === 2) return [plaat, c.S.ask('Kruis aan.', c.S.Q(Q, 2, c.ctx, c.key())), c.vf('Klopt het? Kruis aan.', waar, fout, 3, { labels: ['klopt', 'klopt niet'], min: 42 })];
      return [plaat, c.S.ask('Kruis aan.', c.S.Q(Q, 1, c.ctx, c.key())), c.ecris(jw[1], 2, ''), c.dessine('Teken een stukje van jouw lokaal. Schrijf erbij wat waar staat.', '', { min: 90, max: 170 })];
    } });

  /* ================= 2. veilig op weg */
  P.push({ id: 'G1-767', per: 2, title: 'Waar steek je veilig over?', but: 'Een veilige plek kiezen om over te steken en goed uitkijken.',
    ins: ['Is dit een veilige plek? Kruis aan. Wat doe je eerst? Schrijf 1, 2, 3, 4.', 'Waar steek je over? Kruis aan. Zet het oversteken op volgorde.', 'Lees en kruis aan. Schrijf voor een kleuter op hoe je veilig oversteekt.'],
    how: 'Oefen op een rustige straat bij school, met een volwassene naast elk paar kinderen. Zeg hardop wat je doet: ik stop, ik kijk links, rechts en nog een keer links, ik luister.',
    know: 'Een kind van zes ziet nog slecht hoe hard een auto rijdt en kijkt niet over een geparkeerde auto heen. Een weg met verkeer steekt het nog niet alleen over. Kijk ook op het fietspad: fietsen hoor je niet.',
    safe: 'Oefen nooit alleen op straat. Ook bij groen licht en op het zebrapad kijk je eerst.',
    lv: (lv, c) => {
      const G = [['su/passage-pieton', 'op het zebrapad'], ['6:tv-passagevert', 'bij groen licht, met een volwassene'], ['!klaarover', 'bij de verkeersbrigadier']], S = [['su/zwischen-parkenden-autos', 'tussen geparkeerde auto’s'], ['su/kurve', 'in de bocht'], ['!roodlicht', 'door rood licht']];
      const ST = [['k:st1', 'Ik stop bij de stoeprand.', 'stoppen'], ['k:st2', 'Ik kijk links, rechts en weer links.', 'kijken'], ['k:st3', 'Er komt een auto aan. Ik wacht.', 'wachten'], ['k:st4', 'Er komt niets meer aan. Ik steek over.', 'oversteken']];
      const q = [['Er staan auto’s langs de stoep. Je kunt de weg niet zien. Wat doe je?', 'Ik loop door tot ik goed kan kijken.', ['Ik ren snel tussen de auto’s door.', 'Ik luister of ik een auto hoor en loop.']], ['Het licht is rood, maar er komt niets aan. Wat doe je?', 'Ik wacht op groen.', ['Ik ren naar de overkant.', 'Ik loop rustig door.']], ['Je bal rolt de straat op. Wat doe je?', 'Ik stop en vraag om hulp.', ['Ik ren er meteen achteraan.', 'Ik pak hem vlug zelf.']], ['Je moet over het fietspad. Wat doe je?', 'Ik stop en kijk goed.', ['Ik loop zo het fietspad op.', 'Ik blijf op het fietspad staan.']], ['Een auto stopt voor het zebrapad. Wat doe je?', 'Ik kijk of alle auto’s stilstaan en loop dan.', ['Ik ren zonder te kijken.', 'Ik zwaai en loop meteen.']]];
      if (lv === 1) return [c.vf('Is dit een veilige plek om over te steken? Kruis aan.', G, S, 4, { labels: JN, min: 72, max: 96, figMax: 88 }), c.ordre('Hoe steek je over? Schrijf 1, 2, 3, 4.', ST.map(([f, , s]) => [f, '', s]), { cols: 4, min: 136, max: 170, figMax: 104 })];
      if (lv === 2) return [c.vf('Is dit een veilige plek om over te steken? Kruis aan.', G, S, 3, { labels: JN, min: 66, max: 96 }), c.etapes('Hoe steek je over? Schrijf 1, 2, 3, 4.', ST, { min: 64, max: 90, figMax: 76 })];
      return [c.q('Wat doe je? Kruis aan.', q, 3, { stack: true, max: 140 }), c.ecris('Schrijf voor een kleuter op hoe je oversteekt.', 2, 'Eerst')];
    } });

  P.push({ id: 'G1-777', per: 2, title: 'Mijn route naar school', but: 'Vertellen hoe je naar school gaat en wat je onderweg ziet.',
    ins: ['Hoe ga jij naar school? Kruis aan. Kijk naar de route van Mats. Teken wat jij ziet.', 'Kijk naar de kaart. Volg de weg en kruis aan. Teken jouw route.', 'Lees de weg op de kaart. Schrijf 1 tot en met 4. Schrijf over jouw route.'],
    how: 'Vraag de kinderen om vandaag op weg naar huis op drie dingen te letten. Teken de volgende dag de route. Maak samen een staafdiagram: hoe komen we naar school?',
    know: 'Een route is een weg van hier naar daar. Een herkenningspunt (de kerk, de brug, de bakker) helpt je om de weg te vinden.',
    safe: 'Laat kinderen geen adressen op het blad zetten dat in de klas hangt.',
    lv: (lv, c) => {
      const V = [['!lopen', 'lopen'], ['vehicles/bicycle', 'op de fiets'], ['!achterop', 'achterop'], ['vehicles/car', 'met de auto'], ['!anders', 'anders']], X = c.un([0, 1, 2, 3, 4]), PT = D.ROUTE[X].map((k) => D.PUNT[k]);
      const kaart = { ...c.grand('Dit is de route van Mats: van huis naar school.', 'route', [640, 230], () => D.route(X), { min: lv === 1 ? 210 : lv === 2 ? 220 : 205, max: 240, words: ['r' + X] }), plain: true };
      const nooit = Object.keys(D.PUNT).filter((k) => !D.ROUTE[X].includes(k)).map((k) => D.PUNT[k]);
      const Q = [{ q: 'Wat ziet Mats het eerst?', a: PT[0], w: [PT[2], PT[1]] }, { q: 'Wat ziet Mats vlak voor de school?', a: PT[2], w: [PT[0], PT[1]] }, { q: 'Waar komt Mats niet langs?', a: nooit[0], w: [PT[1], PT[2]] }];
      if (lv === 1) return [c.choix('Hoe ga jij het vaakst naar school? Kruis aan.', V, { cols: 5, max: 140 }), kaart, c.dessine('Teken iets wat jij onderweg naar school ziet.', '', { min: 120, max: 210 })];
      if (lv === 2) return [kaart, c.S.ask('Volg de lijn. Kruis aan.', c.S.Q(Q, 2, c.ctx, c.key())), c.dessine('Teken jouw route. Begin bij je huis en eindig bij school.', '', { min: 170, max: 270 })];
      return [kaart, c.etapes('Volg de lijn. Schrijf 1, 2, 3, 4.', [['', 'Mats gaat de deur uit.', 'deur uit'], ['', `Hij komt langs ${PT[0]}.`, PT[0]], ['', `Hij komt langs ${PT[1]}.`, PT[1]], ['', `Hij komt langs ${PT[2]} en is bij school.`, PT[2]]], { min: 42, max: 48 }), c.ecris('Beschrijf jouw route. Wat zie je eerst, wat daarna?', 3, 'Eerst')];
    } });

  P.push({ id: 'G1-758', per: 2, title: 'Val op in het donker', but: 'Kiezen wat je in het donker zichtbaar maakt voor het verkeer.',
    ins: ['Zie je het goed in het donker? Kruis aan. Teken jezelf met licht.', 'Valt het op in het donker? Kruis aan. Kleur de lampen van de fiets.', 'Lees en kruis aan. Kleur de lampen. Schrijf een tip op.'],
    how: 'Doe de gordijnen dicht en schijn met een zaklamp op een donkere jas, een lichte jas en een reflecterend hesje. Ga op de plek van de chauffeur staan: wat zie je het eerst?',
    know: 'Een lichte jas alleen is in het donker niet genoeg: licht en reflectoren zie je van ver. Een reflector geeft zelf geen licht: hij kaatst het licht van de koplampen terug. Een fiets heeft in het donker voor een wit of geel licht en achter een rood licht, en reflectoren in de wielen, op de trappers en achterop.',
    safe: 'Ook met lampen en een hesje blijf je uitkijken. Loop in het donker samen met een volwassene.',
    lv: (lv, c) => {
      const G = [['su/barn-reflex', 'een kind met reflectoren'], ['su/barn-vast', 'een kind met een hesje aan'], ['P:reflexband', 'een reflecterende band'], ['5:giletjaune3', 'een geel hesje met strepen']], S = [['!donkerejas', 'een donkere jas'], ['su/barn-morkt', 'een kind met een donkere jas'], ['!donkeretas', 'een donkere tas']];
      const G2 = [['5:giletjaune3', 'een geel hesje met strepen'], ['P:reflexband', 'een reflecterende band'], ['w:ficklampa', 'een zaklamp die aan is'], ['!fietslamp', 'een fietslamp die brandt']], S2 = [['!zwarteschoen', 'zwarte schoenen'], ['!donkeretas', 'een donkere tas'], ['!donkerejas', 'een donkere jas']];
      const fiets = (h, mn) => ({ ...c.grand(h, 'fiets', [640, 230], () => D.fiets(), { min: mn, max: 260 }), key: 'voor: wit (of geel) · achter: rood' });
      const q = [['Wat doet een reflector?', 'Hij kaatst het licht terug.', ['Hij geeft zelf licht.', 'Hij houdt je warm.']], ['Welke kleur heeft het achterlicht van je fiets?', 'rood', ['groen', 'blauw']], ['Het wordt donker en je bent op de fiets. Wat doe je?', 'Ik doe mijn lampen aan.', ['Ik ga harder fietsen.', 'Ik fiets midden op de weg.']], ['Welke jas zie je in het donker het best?', 'een jas met reflecterende strepen', ['een zwarte jas', 'een donkerblauwe jas']]];
      if (lv === 1) return [c.vf('Zie je het goed in het donker? Kruis aan.', G, S, 4, { labels: ['goed', 'slecht'], min: 78, max: 104, figMax: 98 }), c.dessine('Teken jezelf in het donker, zo dat iedereen je ziet.', '', { min: 160, max: 260 })];
      if (lv === 2) return [c.vf('Valt het op in het donker? Kruis aan.', G2, S2, 5, { labels: JN, min: 58, max: 66 }), fiets('Kleur het licht: voor wit of geel, achter rood.', 190)];
      return [c.q('Lees en kruis aan.', q, 2), fiets('Welke kleur heeft het licht voor? En achter? Kleur.', 190), c.ecris('Geef een kind in een donkere jas een tip.', 2, 'Doe')];
    } });

  /* ================= 3. gevoelens en vrienden */
  P.push({ id: 'G1-835', per: 3, title: 'Boos of zenuwachtig: wat helpt mij?', but: 'Een gevoel een naam geven en iets kiezen dat je rustig maakt.',
    ins: ['Hoe voelt het kind zich? Trek een lijn. Wat helpt jou? Kruis aan.', 'Hoe voel je je dan? Kruis aan. Wat helpt jou? Waar voel je het?', 'Lees. Hoe voel je je dan? Kruis aan. Maak je eigen plan.'],
    how: 'Doe elke manier een keer samen op een rustig moment: langzaam uitademen, tot tien tellen, buiten rennen, tekenen, een plekje zoeken. Een kind dat al boos is, leert het niet meer.',
    know: 'Alle gevoelens mogen; niet alles wat je doet mag. Wat helpt, is voor ieder kind anders. Daarom is er bij “wat helpt jou” geen fout antwoord.',
    safe: 'Blijft een kind lang boos, bang of verdrietig, praat dan met de ouders en de intern begeleider. Kinderen vanaf acht jaar kunnen gratis bellen met de Kindertelefoon: 0800-0432.',
    lv: (lv, c) => {
      const F = [['1:colere', 'boos'], ['1:peur', 'bang'], ['1:tristesse', 'verdrietig'], ['1:joie', 'blij']], H = c.prends([['k:andas', 'rustig ademen'], ['k:rakna', 'tot tien tellen'], ['k:kram', 'een knuffel'], ['k:lashorna', 'een rustig plekje'], ['k:gaut', 'naar buiten gaan'], ['k:vatten', 'water drinken'], ['k:berattar', 'erover praten'], ['P:malar', 'tekenen of verven']], 4);
      const q = [['Je broer pakt je pop af. Je wordt rood en je wilt gillen.', 'boos', ['blij', 'slaperig']], ['Morgen moet je iets vertellen voor de hele klas. Je buik kriebelt.', 'zenuwachtig', ['boos', 'moe']], ['Je opa gaat weer naar huis. Je moet huilen.', 'verdrietig', ['blij', 'boos']], ['Je hoort een harde knal in het donker. Je hart bonst.', 'bang', ['trots', 'verdrietig']], ['Je hebt voor het eerst zonder hulp gezwommen. Je staat rechtop en lacht.', 'trots', ['bang', 'boos']]];
      if (lv === 1) return [c.relie('Hoe voelt het kind zich? Trek een lijn.', F.map(([f, t]) => [f, '', '', t, t]), 4, { min: 66, max: 88, lw: 200, rw: 240 }), c.choix('Wat helpt jou als je boos bent? Kruis aan. Alles mag.', H, { cols: 4, max: 160 })];
      if (lv === 2) return [c.q('Hoe voel je je dan? Kruis aan.', q, 3), c.choix('Wat helpt jou? Kruis aan. Alles mag.', H, { cols: 4, max: 140 }), c.dessine('Waar in je lijf voel je dat je boos bent? Teken.', '', { min: 100, max: 180 })];
      return [c.q('Hoe voel je je dan? Kruis aan.', q, 3), c.ecris('Hoe merk je dat je boos of zenuwachtig wordt?', 2, 'Ik voel'), c.ecris('Wat doe je dan? Maak je plan.', 2, 'Eerst')];
    } });

  P.push({ id: 'G1-836', per: 3, title: 'Vrienden maken en ruzie bijleggen', but: 'Vragen of je mee mag doen en een ruzie stap voor stap oplossen.',
    ins: ['Is dat vriendelijk? Kruis aan. Los de ruzie op: schrijf 1, 2, 3.', 'Hoe los je een ruzie op? Schrijf 1, 2, 3, 4. Wat zeg je? Kruis aan.', 'Wat zeg je? Kruis aan. Lees over de ruzie. Schrijf hoe het goedkomt.'],
    how: 'Speel de ruzie om de schommel met twee poppen. Stop bij elke stap en laat de kinderen zeggen wat de poppen nu kunnen doen. Laat ze daarna in tweetallen oefenen met een zin met “ik”.',
    know: 'Een zin met “ik” (“ik vind het niet leuk als je duwt”) werkt beter dan “jij bent stom”. Sorry zeggen helpt pas als een kind rustig is.',
    safe: 'Slaat of bedreigt een kind telkens hetzelfde kind? Dat is geen ruzie. Dan grijpt een volwassene in.',
    lv: (lv, c) => {
      const G = [['k:bjuder', 'Doe je mee?'], ['k:delar', 'Wil je ook een stift?'], ['k:trostar', 'Kan ik je helpen?'], ['k:hjalpupp', 'Kom, ik help je op.']], S = [['k:stangerute', 'Jij mag niet meedoen.'], ['k:slar', 'Ik sla je.'], ['k:tarallt', 'Alles is van mij.']];
      const ST = [['k:b2', 'Stop. We worden eerst rustig.', 'stoppen'], ['k:b3', 'We vertellen om de beurt wat er is.', 'vertellen'], ['k:b4', 'We bedenken een plan.', 'plan'], ['k:b6', 'We doen wat we hebben afgesproken.', 'doen']];
      const q = [['Kinderen spelen tikkertje. Jij wilt ook. Wat zeg je?', 'Mag ik ook meedoen?', ['Ik doe gewoon mee en ik ben de baas.', 'Jullie spel is stom.']], ['Er staat een nieuw kind alleen op het plein. Wat zeg je?', 'Hoi, zullen we samen spelen?', ['Ga maar ergens anders staan.', 'Wat heb jij een rare jas.']], ['Iemand duwt je in de rij. Wat zeg je?', 'Stop, ik vind duwen niet leuk.', ['Dan duw ik harder.', 'Jij bent dom.']], ['Je hebt je vriend pijn gedaan. Wat zeg je?', 'Sorry. Gaat het? Wat kan ik doen?', ['Stel je niet aan.', 'Het was jouw schuld.']], ['Jullie willen allebei een ander spel doen. Wat zeg je?', 'Eerst jouw spel, daarna het mijne?', ['Dan ben je mijn vriend niet meer.', 'We doen altijd wat ik zeg.']]];
      const R = c.un(['Finn en Lina willen allebei op de schommel. Finn trekt aan het touw. Lina roept: “Ik was eerst!”', 'Sara bouwt een toren. Yassin loopt ertegenaan. De toren valt om. Sara wordt boos.', 'Milan pakt de rode stift. Zoë had die net nodig. Ze trekt hem uit zijn hand.', 'Bo wil voetballen. Jip wil liever knikkeren. Ze lopen boos bij elkaar weg.', 'Noah noemt Fleur een baby. Fleur huilt en wil niet meer spelen.']);
      if (lv === 1) return [c.vf('Is dat vriendelijk? Kruis aan.', G, S, 4, { labels: JN, min: 70, max: 88, figMax: 80 }), c.ordre('Twee kinderen willen op de schommel. Schrijf 1, 2, 3.', [ST[0], ST[1], ST[3]].map(([f, , s]) => [f, '', s]), { cols: 3, min: 164, max: 210, figMax: 130 })];
      if (lv === 2) return [c.ordre('Hoe los je een ruzie op? Schrijf 1, 2, 3, 4.', ST, { cols: 4, min: 226, max: 306, figMax: 140 }), c.q('Wat zeg je? Kruis aan.', q, 2, { stack: true })];
      return [c.q('Wat zeg je? Kruis aan.', q, 2, { stack: true }), c.lis('Lees over de ruzie.', R), c.ecris('Hoe komt het weer goed? Schrijf op.', 4, 'Ze')];
    } });

  P.push({ id: 'G1-838', per: 3, title: 'Grapje, plagen of pesten?', but: 'Het verschil vertellen tussen plagen en pesten en weten wat je doet.',
    ins: ['Vindt iedereen het leuk? Kruis aan. Wat doe je? Kruis aan. Teken twee vrienden.', 'Lees. Is het plagen of pesten? Kruis aan. Wat doe je? Kruis aan.', 'Lees. Plagen of pesten? Hoe weet je dat? Wat doe je? Kruis aan en schrijf.'],
    how: 'Lees de verhaaltjes voor. Vraag bij elk: lachen ze allebei? Gebeurt het één keer of steeds weer? Kan het kind iets terugdoen? Noem geen namen van kinderen uit de klas.',
    know: 'Plagen gebeurt soms, tussen kinderen die gelijk zijn, en het stopt als iemand stop zegt. Pesten gaat steeds door, vaak met meer tegen één, en is bedoeld om pijn te doen.',
    safe: 'Hulp halen is geen klikken. Vertelt een kind dat het gepest wordt? Bedank het, schrijf het op en volg de afspraken van de school. Voor ouders en kinderen vanaf acht jaar: Kindertelefoon 0800-0432.',
    lv: (lv, c) => {
      const G = [['k:leker', 'Ze gooien de bal over en weer.'], ['k:high', 'Ze geven elkaar een high five.'], ['k:haret', 'Ze maken gekke haren en lachen.'], ['P:sjunger', 'Ze zingen samen een gek lied.']], S = [['k:skrattar', 'Twee lachen, één huilt.'], ['k:tarmossan', 'Een kind pakt een muts af.'], ['k:stangerute', 'Een kind mag weer niet meedoen.']];
      const PL = ['Tom zegt “hé, slak!” en Eva lacht. Als ze stop zegt, stopt hij.', 'Ravi verstopt één keer de pet van zijn vriend. Hij geeft hem meteen terug.', 'Liv maakt een grapje over Jans gekke sok. Ze lachen er allebei om.'], PE = ['Elke dag lachen drie kinderen om de jas van Dewi. Ze stoppen niet.', 'Al weken mag niemand met Koen spelen.', 'Sven pakt steeds het fruit van Amir af. Amir durft niets te zeggen.'];
      const q = [['Je ziet dat een kind steeds wordt uitgelachen. Wat doe je?', 'Ik ga naast het kind staan en haal hulp.', ['Ik lach mee.', 'Ik doe of ik niets zie.']], ['Iemand pest jou. Wat doe je?', 'Ik vertel het aan een volwassene.', ['Ik zeg er nooit iets over.', 'Ik ga een ander pesten.']], ['Je vriend zegt stop bij jouw grapje. Wat doe je?', 'Ik stop meteen.', ['Ik ga nog even door.', 'Ik zeg dat hij niet tegen een grapje kan.']]];
      const hoe = [['Hoe zie je dat het pesten is?', 'Het gaat steeds door.', ['Ze lachen allebei.', 'Het stopt na “stop”.']], ['Hoe zie je dat het een grapje is?', 'Ze vinden het allebei leuk.', ['Eén kind huilt elke dag.', 'Het is drie tegen één.']]];
      if (lv === 1) return [c.vf('Vindt iedereen dit leuk? Kruis aan.', G, S, 4, { labels: JN, min: 72, max: 92, figMax: 84 }), c.q('Wat doe je? Kruis aan.', q, 1, { stack: true }), c.dessine('Teken twee kinderen die samen lachen.', '', { min: 80, max: 150 })];
      if (lv === 2) return [c.tri('Is het plagen of pesten? Kruis aan.', ['plagen', 'pesten'], [PL, PE], 4, { colW: 92, min: 56, max: 70, sizes: [2, 2] }), c.q('Wat doe je? Kruis aan.', q, 2, { stack: true })];
      return [c.tri('Is het plagen of pesten? Kruis aan.', ['plagen', 'pesten'], [PL, PE], 3, { colW: 92, min: 56, max: 66 }), c.q('Kruis aan.', hoe, 1, { stack: true }), c.ecris('Je ziet dat iemand gepest wordt. Wat zeg of doe je?', 3, 'Ik')];
    } });

  P.push({ id: 'G1-652', replaces: true, per: 3, title: 'Een vriend helpen', but: 'Zien dat iemand hulp nodig heeft en vragen hoe je kunt helpen.',
    ins: ['Wat heeft het kind nodig? Trek een lijn. Teken hoe jij helpt.', 'Wat zeg je om te helpen? Kruis aan. Helpt dit echt? Kruis aan.', 'Wat heeft je vriend nodig? Kruis aan. Schrijf een briefje aan je vriend.'],
    how: 'Oefen de vraag “wil je dat ik help?”. Laat de ander ook een keer nee zeggen: hulp vragen en hulp weigeren mogen allebei.',
    know: 'Helpen is niet altijd overnemen. Soms helpt het al als je erbij blijft of een volwassene roept.',
    lv: (lv, c) => {
      const A = [['k:hungrig', '', 'fruits/apple', 'iets te eten', 'honger'], ['k:fryser', '', 'winter/coat', 'een warme jas', 'koud'], ['k:torstig', '', 'o:glasvatten', 'een glas water', 'dorst'], ['k:ensam', '', 'k:hej', 'iemand om mee te spelen', 'alleen']];
      const G = [['Ik vraag: “Wil je dat ik help?”', 'Ik blijf bij je als je verdrietig bent.', 'Ik haal een volwassene als je bloedt.', 'Ik help je zoeken naar je want.'], ['Ik zeg: “Stel je niet aan.”', 'Ik doe alles voor je, ook als jij dat niet wilt.', 'Ik lach omdat je bent gevallen.', 'Ik loop snel weg.']];
      const q = [['Lotte is gevallen. Haar knie bloedt. Wat doe je?', 'Ik haal een volwassene en blijf bij haar.', ['Ik zeg dat ze niet mag huilen.', 'Ik ga verder met spelen.']], ['Omar zit alleen op de bank. Wat zeg je?', 'Wil je met mij spelen?', ['Waarom zit je daar zo suf?', 'Dat is mijn bank.']], ['Pim krijgt zijn rits niet dicht. Wat zeg je?', 'Zal ik je helpen?', ['Dat kan zelfs een baby.', 'Dan ga je maar zonder jas.']], ['Eva mist haar poes, die is doodgegaan. Wat doe je?', 'Ik luister naar haar.', ['Ik zeg dat het maar een poes was.', 'Ik zing een vrolijk lied.']], ['Kaj zegt: “Nee, ik wil het zelf doen.” Wat doe je?', 'Dat is goed. Ik laat het hem zelf doen.', ['Ik pak het toch uit zijn hand.', 'Ik word boos op hem.']]];
      if (lv === 1) return [c.relie('Wat heeft het kind nodig? Trek een lijn.', A, 4, { min: 78, max: 100, lw: 220, rw: 340, figMax: 90 }), c.dessine('Teken hoe jij een vriend helpt.', '', { min: 160, max: 260 })];
      if (lv === 2) return [c.vf('Helpt dit echt? Kruis aan.', G[0], G[1], 4, { labels: JN, min: 44, max: 74 }), c.q('Wat zeg of doe je? Kruis aan.', q, 2, { stack: true })];
      return [c.q('Wat zeg of doe je? Kruis aan.', q, 3, { stack: true, max: 126 }), c.ecris('Schrijf een lief briefje aan een vriend.', 4, 'Lieve')];
    } });
  return P;
};
