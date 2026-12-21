/**
 * data/noso/noso-sv-2.js — the Swedish banks of Batch NOSO-2 (NO and SO, åk 2, 2026-12-10).
 * Read only by a Swedish build of a NOSO-2 mode (types/_shared/noso-sv-2-modes.js). Every fact a page prints is in this
 * file, written as a Swedish lågstadielärare writes it (Livsmedelsverket, Naturvårdsverket, Riksbanken, Swedish nature);
 * the gate (qa/verify-noso-sv-2.js) checks the facts against its OWN table, never against this file.
 * A figure: { pic } a library picture, { art } a page drawing, { sym } drawn in code, { slot, sv } a drawing to make.
 */
'use strict';
const P = (pic) => ({ pic });
const A = (art) => ({ art });
const Y = (sym) => ({ sym });
const D = (slot, sv) => ({ slot, sv });

module.exports = {
  /* ---------------------------------------------------------------- G2-742 Artjakt i skogen (sv-no-2-039) */
  // k: 0 träd, 1 annan växt, 2 djur, 3 svamp
  SKOG_ARTER: [
    { text: 'gran', f: P('tree/spruce'), k: 0 },
    { text: 'tall', f: A('tall'), k: 0 },
    { text: 'björk', f: A('bjork'), k: 0 },
    { text: 'blåbärsris', f: A('blabarsris'), k: 1 },
    { text: 'mossa', f: A('mossa'), k: 1 },
    { text: 'myra', f: P('insects and bugs/ant'), k: 2 },
    { text: 'nyckelpiga', f: P('insects and bugs/ladybug'), k: 2 },
    { text: 'koltrast', f: A('amsel'), k: 2 },
    { text: 'ekorre', f: A('ekorre'), k: 2 },
    { text: 'hare', f: A('hare'), k: 2 },
    { text: 'hackspett', f: P('forest creatures/woodpecker'), k: 2 },
    { text: 'rådjur', f: A('radjur'), k: 2 },
    { text: 'kantarell', f: A('kantarell'), k: 3 },
  ],
  SKOG_COLS: ['träd', 'annan växt', 'djur', 'svamp'],
  SKOG_SANT: [
    ['En svamp är en växt.', false], ['Granen har barr.', true], ['Blåbärsriset är ett träd.', false], ['Mossa växer på marken i skogen.', true], ['Haren är ett däggdjur.', true], ['Tallen är en svamp.', false],
    ['Ekorren bor i träden.', true], ['Kantarellen är en svamp.', true], ['Björken har barr.', false], ['Rådjuret är en fågel.', false],
  ],

  /* ---------------------------------------------------------------- G2-743 Smådjur i gräset (sv-no-2-054) */
  // ben: how many legs; ins: an insect (six legs)
  SMADJUR: [
    { text: 'myra', f: A('myra-ovan'), ben: 6, ins: true },
    { text: 'nyckelpiga', f: A('nyckelpiga-ovan'), ben: 6, ins: true },
    { text: 'fjäril', f: A('fjaril-ovan'), ben: 6, ins: true },
    { text: 'humla', f: A('humla-ovan'), ben: 6, ins: true },
    { text: 'trollslända', f: A('trollslanda-ovan'), ben: 6, ins: true },
    { text: 'spindel', f: A('spindel-ovan'), ben: 8, ins: false },
    { text: 'daggmask', f: P('forest creatures/earthworm'), ben: 0, ins: false },
    { text: 'snigel', f: A('snigel'), ben: 0, ins: false },
    { text: 'snäcka (snigel med skal)', f: P('forest creatures/snail'), ben: 0, ins: false },
  ],
  // the sorting shows the picture without its word (the column «spindel» would name the spider)
  SMADJUR_COLS: ['insekt', 'spindel', 'annat smådjur'],
  SMADJUR_SANT: [
    ['Spindeln har fler ben än humlan.', true], ['En daggmask är en insekt.', false], ['En spindel är en insekt.', false], ['Humlan är en insekt.', true],
    ['Myran har åtta ben.', false], ['Snigeln är en insekt.', false], ['Fjärilen är en insekt.', true],
  ],

  /* ---------------------------------------------------------------- G2-744 Mätdagbok: avdunstning (sv-no-2-042) */
  FAT_ORDNING: [
    { text: 'fullt fat', f: Y('n2-fat-full') }, { text: 'halvfullt fat', f: Y('n2-fat-halv') }, { text: 'nästan tomt fat', f: Y('n2-fat-lite') }, { text: 'tomt fat', f: Y('n2-fat-tom') },
  ],
  AVDUNST_FRAGOR: [
    { q: 'Vad finns kvar i fatet med saltvatten när vattnet är borta?', opts: ['salt', 'ingenting', 'sand'], right: 0 },
    { q: 'Vart tar vattnet vägen?', opts: ['Det blir vattenånga i luften.', 'Det sjunker ner genom fatet.', 'Det blir till salt.'], right: 0 },
  ],
  AVDUNST_SANT: [
    ['Vattnet avdunstar snabbare i solen än i skuggan.', true], ['Vatten kan avdunsta utan att koka.', true], ['Saltet avdunstar också.', false],
    ['Vattenånga kan man inte se.', true], ['Vattnet i fatet blir mer och mer.', false],
  ],

  /* ---------------------------------------------------------------- G2-745 Vi filtrerar vatten (sv-no-2-043) */
  FILTER_STEG: ['En vuxen klipper av en petflaska och vänder toppen nedåt.', 'Lägg ett kaffefilter i flaskhalsen.', 'Häll i ett lager sand.', 'Häll i ett lager grus överst.', 'Häll det smutsiga vattnet genom filtret.'],
  FILTER_DELAR: ['grus', 'sand', 'kaffefilter'],
  FILTER_SANT: [
    ['Gruset tar bort de stora bitarna.', true], ['Sanden fångar små smutsbitar som gruset släpper igenom.', true], ['Filtret tar bort allt som är farligt i vattnet.', false],
    ['Vattnet blir klarare efter filtret.', true], ['Gruset fångar de allra minsta smutsbitarna.', false],
  ],
  FILTER_FRAGA: { q: 'Varför får du inte dricka vattnet efter filtret?', opts: ['Det kan finnas bakterier kvar.', 'Det är för kallt.'], right: 0 },

  /* ---------------------------------------------------------------- G2-746 Enkla mekanismer (sv-no-2-051) */
  // k: 0 hävstång, 1 hjul och axel, 2 lutande plan
  MEKANISMER: [
    { text: 'gungbräda', f: { art: 'gungbrada' }, k: 0 },
    { text: 'kapsylöppnare', f: { art: 'kapsylopnare' }, k: 0 },
    { text: 'sax', f: P('classroom/scissors'), k: 0 },
    { text: 'cykel', f: P('vehicles/bicycle'), k: 1 },
    { text: 'leksaksbil', f: P('toys/car'), k: 1 },
    { text: 'rutschkana', f: P('toys/slide'), k: 2 },
    { text: 'ramp', f: { art: 'ramp' }, k: 2 },
  ],
  MEK_COLS: ['hävstång', 'hjul och axel', 'lutande plan'],
  MEK_SANT: [
    ['En hävstång hjälper dig att lyfta något tungt.', true], ['Ett hjul snurrar runt en axel.', true],
    ['Hjul gör det svårare att flytta saker.', false], ['Skottkärran har både en hävstång och ett hjul med en axel.', true], ['En rutschkana är en hävstång.', false],
  ],

  /* ---------------------------------------------------------------- G2-747 Majoriteten bestämmer (sv-so-2-036) */
  OMROSTNING: [
    { fraga: 'Vad ska klassen göra på fredag?', val: ['fotboll', 'brännboll', 'kurragömma'] },
    { fraga: 'Vad ska klassens fisk heta?', val: ['Bubbla', 'Simon', 'Glitter'] },
    { fraga: 'Vilken bok ska vi läsa högt?', val: ['spökboken', 'djurboken', 'rymdboken'] },
    { fraga: 'Vad ska vi plantera i lådan?', val: ['solrosor', 'morötter', 'jordgubbar'] },
  ],
  MAJORITET_SANT: [
    ['Majoriteten är de flesta.', true], ['Den som röstar först får två röster.', false], ['Varje elev har en röst.', true],
    ['Det som får flest röster vinner.', true], ['Minoriteten är de flesta.', false],
  ],

  /* ---------------------------------------------------------------- G2-748 Lika värde (sv-so-2-038) */
  LIKA_SANT: [
    ['Alla människor är lika mycket värda.', true], ['Den som ser annorlunda ut är mindre värd.', false], ['Man får behandla någon sämre för vad den tror på.', false],
    ['Du kan säga ifrån när någon blir illa behandlad.', true], ['Den som pratar ett annat språk är lika mycket värd.', true], ['Flickor och pojkar är lika mycket värda.', true], ['Bara den som pratar svenska får vara med i leken.', false],
  ],
  LIKA_SITUATIONER: [
    { q: 'Några säger att Ali inte får vara med i leken för att han pratar ett annat språk. Vad gör du?', opts: ['Jag säger ifrån och berättar för en vuxen.', 'Jag skrattar tillsammans med de andra barnen.', 'Jag säger att Ali får leka någon annanstans.'], right: 0 },
    { q: 'Någon retar Ella för hennes kläder. Vad gör du?', opts: ['Jag säger stopp och hjälper Ella.', 'Jag retar också Ella för kläderna.', 'Jag tar Ellas mössa och springer.'], right: 0 },
    { q: 'En ny elev sitter ensam på rasten. Vad gör du?', opts: ['Jag frågar om hen vill vara med.', 'Jag pekar på eleven och skrattar.', 'Jag säger att hen ska gå därifrån.'], right: 0 },
    { q: 'Någon säger att Noor inte får spela fotboll för att hon är flicka. Vad gör du?', opts: ['Jag säger att alla får vara med.', 'Jag säger att hon får gå hem.', 'Jag tar bollen och springer iväg.'], right: 0 },
  ],

  /* ---------------------------------------------------------------- G2-749 Sverige och Norden på kartan (sv-so-2-041) */
  NORDEN: ['Sverige', 'Norge', 'Finland', 'Danmark', 'Island'],
  NORDEN_FRAGOR: [
    { q: 'Vilket land ligger väster om Sverige?', opts: ['Norge', 'Finland'], right: 0 },   // not Danmark: Själland lies west of Skåne, a second right answer
    { q: 'Vilket land ligger öster om Sverige?', opts: ['Finland', 'Norge', 'Island'], right: 0 },
    { q: 'Vilket land ligger söder om Sverige?', opts: ['Danmark', 'Finland', 'Norge'], right: 0 },
    { q: 'Vilket land i Norden är en ö långt ute i havet?', opts: ['Island', 'Danmark', 'Norge'], right: 0 },
    { q: 'Vad heter Sveriges huvudstad?', opts: ['Stockholm', 'Göteborg', 'Malmö'], right: 0 },
    { q: 'Vad heter Sveriges största sjö?', opts: ['Vänern', 'Vättern', 'Mälaren'], right: 0 },
  ],

  /* ---------------------------------------------------------------- G2-750 Berättelser ur Bibeln (sv-so-2-043) */
  BIBEL: [
    { namn: 'Skapelsen', art: 'bibel-skapelsen', bilder: ['ljus och mörker', 'hav och land', 'djuren', 'människorna'],
      fraga: { q: 'Vad skapas sist i berättelsen?', opts: ['människorna', 'ljuset', 'havet'], right: 0 } },
    { namn: 'Noas ark', art: 'bibel-noa', bilder: ['Noa bygger arken', 'djuren går in två och två', 'det regnar länge', 'duvan och regnbågen'],
      fraga: { q: 'Vad kommer duvan tillbaka med?', opts: ['ett olivblad', 'en fisk', 'en sten'], right: 0 } },
    { namn: 'Den förlorade sonen', art: 'bibel-sonen', bilder: ['sonen ger sig av', 'han slösar bort pengarna', 'han vaktar grisar', 'pappan springer emot honom'],
      fraga: { q: 'Varför blir pappan glad?', opts: ['Sonen har kommit hem igen.', 'Sonen har blivit rik.', 'Sonen har köpt grisar.'], right: 0 } },
  ],

  /* ---------------------------------------------------------------- G2-751 Religionernas symboler och platser (sv-so-2-044, 045) */
  // k: 0 kristendom, 1 islam, 2 judendom
  REL_COLS: ['kristendom', 'islam', 'judendom'],
  REL_SAKER: [
    { text: 'kyrka', f: A('kirche'), k: 0 },
    { text: 'kors', f: Y('n2-kors'), k: 0 },
    { text: 'moské', f: A('moske'), k: 1 },
    { text: 'minaret', f: A('minarett'), k: 1 },
    { text: 'Koranen', f: A('koranen'), k: 1 },
    { text: 'bönematta', f: A('bonematta'), k: 1 },
    { text: 'månskära och stjärna', f: Y('n2-manskara'), k: 1 },
    { text: 'synagoga', f: A('synagoge'), k: 2 },
    { text: 'Toran', f: A('torarulle'), k: 2 },
    { text: 'kippa', f: A('kippa'), k: 2 },
    { text: 'davidsstjärna', f: Y('n2-davidsstjarna'), k: 2 },
    { text: 'chanukkaljusstake', f: A('chanukkia'), k: 2 },
  ],
  REL_FRAGOR: [
    { q: 'Vad heter islams heliga bok?', opts: ['Koranen', 'Toran', 'Bibeln'], right: 0 },
    { q: 'Vad heter judendomens heliga skrift?', opts: ['Toran', 'Koranen', 'Bibeln'], right: 0 },
    { q: 'Var ber muslimer tillsammans?', opts: ['i moskén', 'i synagogan', 'i kyrkan'], right: 0 },
    { q: 'När firas sabbaten?', opts: ['från fredag kväll till lördag kväll', 'från måndag morgon till tisdag morgon', 'en enda kväll varje år, på vintern'], right: 0 },
  ],
  REL_SANT: [
    ['Under ramadan fastar många muslimer när det är ljust ute.', true], ['Id al-fitr firas när ramadan är slut.', true],
    ['Pesach påminner om när Mose ledde israeliterna ut ur slaveriet i Egypten.', true], ['Synagogan är judendomens heliga bok.', false],
    ['Koranen är islams heliga bok.', true], ['Judar firar sabbat varje vecka.', true], ['Kyrkan är muslimernas bönehus.', false], ['Alla religioner har samma högtider.', false], ['Många kristna firar jul och påsk.', true],
  ],
  REL_HOGTID: [
    { text: 'id al-fitr', f: A('eidkort'), k: 1 },
    { text: 'pesach', f: A('pessach'), k: 2 },
  ],

  /* ---------------------------------------------------------------- G2-752 Kyrkan på hemorten (sv-so-2-046) */
  KYRKAN_SE: [
    { text: 'altare', f: A('altare') },
    { text: 'dopfunt', f: A('dopfunt') },
    { text: 'predikstol', f: A('predikstol') },
    { text: 'kyrkklocka', f: A('kyrkklocka') },
    { text: 'gammal gravsten', f: A('gravsten') },
  ],
  // forr: true = förr, false = i dag; every sentence in the present, so its tense never gives the answer away
  KYRKAN_FORR: [
    ['Prästen bestämmer över skolan.', true], ['Alla måste gå i kyrkan på söndagar.', true], ['Prästen kollar att alla kan läsa.', true],
    ['Man väljer själv om man vill gå i kyrkan.', false], ['Många affärer är öppna på söndagar.', false], ['Rektorn bestämmer över skolan.', false],
  ],
  KYRKAN_COLS: ['förr', 'i dag'],

  /* ---------------------------------------------------------------- G2-753 Natur- och kulturlandskapet (sv-so-2-056) */
  // k: 0 naturlandskap, 1 kulturlandskap
  LANDSKAP: [
    { text: 'berg', f: P('camping/mountain'), k: 0 },
    { text: 'sjö', f: P('camping/lake'), k: 0 },
    { text: 'å', f: P('camping/river'), k: 0 },
    { text: 'hav', f: A('hav'), k: 0 },
    { text: 'åker', f: A('getreide-waechst'), k: 1 },
    { text: 'hus', f: P('miscellaneous/house'), k: 1 },
    { text: 'bro', f: A('holzbruecke'), k: 1 },
    { text: 'kyrka', f: A('kirche'), k: 1 },
    { text: 'väderkvarn', f: A('muehle'), k: 1 },
  ],
  LANDSKAP_COLS: ['natur', 'kultur'],
  LANDSKAP_SANT: [
    ['En åker är en del av kulturlandskapet.', true], ['Människor har byggt vägen.', true], ['Människor har byggt berget.', false],
    ['En sjö är en del av naturlandskapet.', true], ['Ett hus är en del av naturlandskapet.', false],
    ['Människor har gjort havet.', false], ['En stenmur är en del av kulturlandskapet.', true], ['Kulturlandskapet har människor format.', true],
    ['Naturlandskapet har naturen själv gjort.', true], ['En motorväg är en del av naturlandskapet.', false], ['En parkering är en del av naturlandskapet.', false],
  ],
  LANDSKAP_KOLLA: ['skog', 'berg', 'sjö eller å', 'åker', 'väg', 'hus', 'stenmur', 'bro'],

  /* ---------------------------------------------------------------- G2-754 Pengar förr och nu (sv-so-2-051) */
  PENGAR_ORDNING: [
    { text: 'byteshandel', f: A('byteshandel') },
    { text: 'silvermynt', f: A('silvermynt') },
    { text: 'sedlar', f: Y('n2-sedel100') },
    { text: 'bankkort', f: Y('n2-kort') },
    { text: 'betala med mobilen', f: Y('n2-mobil') },
  ],
  PENGAR_SANT: [
    ['När man byter varor med varandra behövs inga pengar.', true], ['Sveriges pengar heter kronor.', true], ['I dag kan man betala med mobilen.', true],
    ['Med ett bankkort betalar man med pengar som finns på banken.', true], ['Förr betalade alla med mobilen.', false], ['De första pengarna var sedlar av papper.', false],
  ],

  /* ---------------------------------------------------------------- G2-755 Spår av istiden (sv-so-2-057) */
  ISTID_ORDNING: ['isen täcker Sverige', 'isen smälter', 'stenar och sand blir kvar', 'så ser det ut i dag'],
  ISTID_SPAR: [
    { text: 'flyttblock', f: A('flyttblock') },
    { text: 'ås', f: A('rullstensas') },
    { text: 'isräfflad häll', f: A('israfflad-hall') },
  ],
  ISTID_SANT: [
    ['För länge sedan var Sverige täckt av is.', true], ['Isen tog med sig stora stenar.', true], ['Ett flyttblock är en sten som isen har flyttat.', true],
    ['Isen smälte för hundra år sedan.', false], ['Isen var tjockare än ett hus.', true], ['En rullstensås är en lång rygg av sand och sten som isen lämnade.', true], ['I dag är hela Sverige täckt av is.', false],
  ],

  /* ---------------------------------------------------------------- M G3-712 Skogens våningar (sv-no-2-035) */
  // k: 0 markskiktet, 1 fältskiktet, 2 buskskiktet, 3 trädskiktet
  SKIKT_COLS: ['mark', 'fält', 'buskar', 'träd'],
  SKIKT_NAMN: ['markskiktet', 'fältskiktet', 'buskskiktet', 'trädskiktet'],
  SKIKT: [
    { text: 'mossa', f: A('mossa'), k: 0 },
    { text: 'kantarell', f: A('kantarell'), k: 0 },
    { text: 'blåbärsris', f: A('blabarsris'), k: 1 },
    { text: 'vitsippa', f: A('vitsippa'), k: 1 },
    { text: 'en', f: A('en'), k: 2 },
    { text: 'hassel', f: A('hassel'), k: 2 },
    { text: 'gran', f: P('tree/spruce'), k: 3 },
    { text: 'tall', f: A('tall'), k: 3 },
    { text: 'björk', f: A('bjork'), k: 3 },
  ],
  SKIKT_SANT: [
    ['Mossan växer i markskiktet.', true], ['Granen hör till trädskiktet.', true], ['Blåbärsriset växer i trädskiktet.', false],
    ['I buskskiktet växer buskar och unga träd.', true], ['Trädskiktet är det lägsta skiktet.', false], ['Markskiktet är det lägsta skiktet.', true], ['Buskskiktet är högre än trädskiktet.', false],
  ],
  SKOG_GENOM: A('skog-genom'),

  /* ---------------------------------------------------------------- M G2-698 Näringskedjor (sv-no-2-038) */
  KEDJOR: [
    [{ text: 'gräs', f: P('spring/grass') }, { text: 'hare', f: A('hare') }, { text: 'räv', f: P('forest creatures/fox') }],
    [{ text: 'blåbär', f: A('blabarsris') }, { text: 'mus', f: P('forest creatures/mouse') }, { text: 'uggla', f: P('forest creatures/owl') }],
    [{ text: 'vissna löv', f: P('miscellaneous/leaf') }, { text: 'daggmask', f: P('forest creatures/earthworm') }, { text: 'koltrast', f: A('amsel') }],
  ],
  KEDJA_PIL: { q: 'Vad visar pilen i en näringskedja?', opts: ['Pilen pekar mot den som äter.', 'Pilen pekar mot den som blir uppäten.'], right: 0 },
  KEDJA_SANT: [
    ['Haren äter gräs.', true], ['Räven äter gräs.', false], ['Ugglan äter möss.', true], ['Daggmasken äter vissna löv.', true],
    ['Koltrasten äter daggmaskar.', true], ['Musen äter ugglor.', false], ['Pilen i en näringskedja pekar mot den som äter.', true], ['Växter äter djur i en näringskedja.', false], ['Djuren behöver växterna för att få mat.', true],
  ],

  /* ---------------------------------------------------------------- M G2-682 Luft (sv-no-2-040) */
  LUFT_BILDER: [
    { kind: 'glas', q: 'Glaset trycks ner i vattnet. Varför blir pappret längst upp inte blött?', opts: ['Luften i glaset tar plats.', 'Glaset är för litet.', 'Vattnet är för kallt.'], right: 0 },
    { kind: 'blasen', q: 'En tom flaska trycks ner i vattnet. Vad är bubblorna som kommer upp?', opts: ['luft', 'vatten', 'sand'], right: 0 },
    { kind: 'ballon', q: 'Ballongen i flaskan går inte att blåsa upp. Varför?', opts: ['Luften i flaskan tar plats.', 'Ballongen är trasig.', 'Flaskan är tom.'], right: 0 },
  ],
  LUFT_SANT: [
    ['Luft tar plats.', true], ['En tom flaska är full av luft.', true], ['Vind är luft som rör sig.', true], ['Luft är ingenting.', false],
    ['Vi behöver luft för att andas.', true], ['Man kan se luften.', false], ['Vind är vatten som rör sig.', false],
  ],

  /* ---------------------------------------------------------------- M G2-691 Vad löser sig i vatten? (sv-no-2-044) */
  LOSER: [
    { text: 'socker', def: 'sockret', f: A('zucker'), los: true },
    { text: 'salt', def: 'saltet', f: P('kitchen tools/salt_shaker'), los: true },
    { text: 'sand', def: 'sanden', f: P('summer/sand'), los: false },
    { text: 'småsten', def: 'småstenen', f: A('smasten'), los: false },
    { text: 'olja', def: 'oljan', f: P('At the Supermarket/oil'), los: false },
  ],
  LOSER_COLS: ['löser sig', 'löser sig inte'],
  LOSER_SANT: [
    ['Vissa ämnen syns inte längre när de har löst sig.', true], ['Sanden sjunker till botten.', true], ['Oljan lägger sig överst på vattnet.', true],
    ['Saltet försvinner för alltid när det löser sig.', false], ['Det som löser sig i vatten löser sig snabbare om du rör om.', true], ['Olja löser sig i vatten.', false], ['Alla ämnen löser sig i vatten.', false], ['Det som löser sig i vatten löser sig fortare om vattnet är varmt.', true],
  ],

  /* ---------------------------------------------------------------- M G2-689 Ljus och skugga (sv-no-2-045) */
  SKUGGA_SANT: [
    ['Skuggan blir där ljuset inte kommer fram.', true], ['Skuggan hamnar alltid på samma sida som lampan.', false], ['Nära lampan blir skuggan stor.', true],
    ['Långt från lampan blir skuggan liten.', true], ['Ljus kan gå igenom en träkloss.', false], ['När solen står lågt blir skuggorna långa.', true], ['Det blir skugga även när det är helt mörkt.', false],
  ],

  /* ---------------------------------------------------------------- M G3-726 Ögat och örat (sv-no-2-048) */
  // the eye drawing's parts (su-de-3-art.js AUGE_PARTS) and their Swedish names
  OGA_DELAR: { Augenbraue: 'ögonbryn', Wimpern: 'ögonfransar', Lid: 'ögonlock', Iris: 'iris', Pupille: 'pupill' },
  // the parts of the ear drawing (art «ora»): where the number badge sits and the point its line ends on, in % of the drawing
  ORA_DELAR: { öronmusslan: [91, 12, 74, 25], hörselgången: [15, 55, 44, 55], örsnibben: [15, 87, 43, 84] },
  OGA_ORA_SANT: [
    ['Ljuset kommer in i ögat genom pupillen.', true], ['I mörker blir pupillen större.', true], ['Ögonfransarna skyddar ögat mot damm.', true],
    ['Öronmusslan fångar upp ljudet.', true], ['Ljudet går in i örat genom hörselgången.', true], ['Det är bra att titta rakt in i solen.', false],
    // no sentence about loud music or poking in the ear: level 3 asks how to protect the ears
    ['Solglasögon skyddar ögonen.', true], ['Man hör med näsan.', false],
  ],

  /* ---------------------------------------------------------------- M G3-722 Magnetens poler (sv-no-2-050) */
  MAGNET_SANT: [
    ['En nordpol och en sydpol drar till sig varandra.', true], ['Två sydpoler drar till sig varandra.', false],
    ['Magneten drar starkast vid polerna.', true], ['En magnet kan dra till sig ett gem genom ett papper.', true], ['Magneten är starkast på mitten.', false], ['Magneten drar till sig en träbit.', false],
  ],
  MAGNETER: ['den röda', 'den blå', 'den gröna'],

  /* ---------------------------------------------------------------- M G2-701 Vi bygger ett fordon (sv-no-2-052) */
  FORDON_SANT: [
    ['Runda hjul rullar lätt.', true], ['Fyrkantiga hjul rullar lätt.', false], ['Hjulen måste kunna snurra.', true],
    ['Hjulen sitter på en axel.', true], ['En bil utan hjul rullar längst.', false], ['Bilen rullar längre på ett slätt golv än på en tjock matta.', true], ['Bilen rullar bäst i tjock sand.', false],
  ],

  /* ---------------------------------------------------------------- M G1-670 Vad kostar det? (sv-so-2-052) */
  // priser i klassens affär (låtsaspriser, hela kronor)
  VAROR: [
    { text: 'mjölk', obj: 'en flaska mjölk', f: P('At the Supermarket/milk'), pris: 16 },
    { text: 'bröd', obj: 'ett bröd', f: P('At the Supermarket/bread'), pris: 30 },
    { text: 'äpple', obj: 'ett äpple', f: P('fruits/apple'), pris: 5 },
    { text: 'banan', obj: 'en banan', f: P('fruits/banana'), pris: 4 },
    { text: 'morot', obj: 'en morot', f: P('vegetables/carrot'), pris: 2 },
    { text: 'boll', obj: 'en boll', f: P('toys/ball'), pris: 45 },
    { text: 'bok', obj: 'en bok', f: P('classroom/book'), pris: 59 },
    { text: 'drake', obj: 'en drake', f: P('toys/kite'), pris: 70 },
  ],
  MYNT: [1, 2, 5, 10],
  SEDLAR: [20, 50, 100],

  /* ---------------------------------------------------------------- M G1-668 Spara till något (sv-so-2-054) */
  SPARMAL: [
    { text: 'boll', obj: 'en boll', f: P('toys/ball'), pris: 40 },
    { text: 'drake', obj: 'en drake', f: P('toys/kite'), pris: 60 },
    { text: 'bok', obj: 'en bok', f: P('classroom/book'), pris: 50 },
  ],
  SPARA_SANT: [
    ['Att spara är att lägga undan pengar till senare.', true], ['Om du sparar varje vecka får du mer pengar i burken.', true],
    ['När du har handlat för pengarna finns de kvar i burken.', false], ['Man kan spara pengar på banken.', true],
  ],

  /* ---------------------------------------------------------------- M G3-718 Varifrån kommer maten? (sv-so-2-058) */
  // sv: can be grown outdoors in Sweden
  MAT_URSPRUNG: [
    { text: 'potatis', f: P('vegetables/potato'), sv: true },
    { text: 'morot', f: P('vegetables/carrot'), sv: true },
    { text: 'äpple', f: P('fruits/apple'), sv: true },
    { text: 'havre', f: A('hafer'), sv: true },
    { text: 'banan', f: P('fruits/banana'), sv: false },
    { text: 'apelsin', f: P('fruits/orange'), sv: false },
    { text: 'ananas', f: P('fruits/pineapple'), sv: false },
  ],
  MAT_COLS: ['växer i Sverige', 'måste fraktas hit'],
  MAT_SANT: [
    ['Bananer kan inte växa utomhus i Sverige.', true], ['Potatis odlas i Sverige.', true], ['Mat som fraktas långt åker med båt, lastbil eller flyg.', true],
    ['Apelsiner växer på svenska åkrar.', false], ['Äpplen kan växa i Sverige.', true], ['Ananas växer i svenska skogar.', false], ['All mat i affären kommer från Sverige.', false], ['Maten vi äter kan komma från hela världen.', true],
  ],
  // månader: the clearly-in and clearly-out months of a Swedish harvest
  SKORD: [
    { q: 'Kan du plocka äpplen i Sverige i september?', opts: ['ja', 'nej'], right: 0 },
    { q: 'Kan du plocka äpplen i Sverige i januari?', opts: ['ja', 'nej'], right: 1 },
    { q: 'Kan du ta upp potatis i Sverige i augusti?', opts: ['ja', 'nej'], right: 0 },
    { q: 'Kan du plocka jordgubbar utomhus i Sverige i februari?', opts: ['ja', 'nej'], right: 1 },
  ],

  /* ---------------------------------------------------------------- G3-585 Vad drar magneten till sig? (sv-no-2-049) */
  DRAR: [
    { text: 'gem', f: A('bueroklammer'), drar: true },
    { text: 'bult', f: A('bult'), drar: true },
    { text: 'aluminiumfolie', f: A('aluminiumrulle'), drar: false },
    { text: 'suddgummi', f: A('radiergummi'), drar: false },
    { text: 'plastlinjal', f: A('plastiklineal'), drar: false },
    { text: 'blyertspenna', f: P('classroom/pencil'), drar: false },
  ],
  DRAR_COLS: ['dras till magneten', 'dras inte till magneten'],
  DRAR_SANT: [
    ['Magneten drar till sig saker av järn.', true], ['Magneten drar till sig alla metaller.', false], ['En magnet kan dra till sig en annan magnet.', true],
    ['Magneten drar till sig plast.', false], ['Ett gem av järn dras till magneten.', true], ['Magneten drar till sig trä.', false], ['En spik av järn dras till magneten.', true],
  ],
};
