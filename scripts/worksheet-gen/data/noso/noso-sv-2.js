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
    { text: 'rådjur', f: P('forest creatures/deer'), k: 2 },
    { text: 'kantarell', f: A('kantarell'), k: 3 },
  ],
  SKOG_COLS: ['träd', 'annan växt', 'djur', 'svamp'],
  SKOG_SANT: [
    ['En svamp är en växt.', false], ['Granen har barr.', true], ['Blåbärsriset är ett träd.', false], ['Mossan växer på marken i skogen.', true],
    ['Ekorren bor i träden.', true], ['Kantarellen är en svamp.', true], ['Björken har barr.', false], ['Rådjuret är en fågel.', false],
  ],

  /* ---------------------------------------------------------------- G2-743 Smådjur i gräset (sv-no-2-054) */
  // ben: how many legs; ins: an insect (six legs)
  SMADJUR: [
    { text: 'myra', f: P('insects and bugs/ant'), ben: 6, ins: true },
    { text: 'nyckelpiga', f: P('insects and bugs/ladybug'), ben: 6, ins: true },
    { text: 'fjäril', f: P('insects and bugs/butterfly'), ben: 6, ins: true },
    { text: 'humla', f: P('insects and bugs/bee'), ben: 6, ins: true },
    { text: 'trollslända', f: P('insects and bugs/dragonfly'), ben: 6, ins: true },
    { text: 'spindel', f: P('insects and bugs/spider'), ben: 8, ins: false },
    { text: 'daggmask', f: P('forest creatures/earthworm'), ben: 0, ins: false },
    { text: 'snigel', f: P('insects and bugs/slug'), ben: 0, ins: false },
    { text: 'snäcka', f: P('insects and bugs/snail'), ben: 0, ins: false },
  ],
  SMADJUR_COLS: ['insekt', 'inte insekt'],
  SMADJUR_SANT: [
    ['En insekt har sex ben.', true], ['En spindel har åtta ben.', true], ['En spindel är en insekt.', false], ['Daggmasken har inga ben.', true],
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
    ['Vattnet avdunstar snabbare i solen än i skuggan.', true], ['När vattnet avdunstar blir det vattenånga.', true], ['Saltet avdunstar också.', false],
    ['Vattenånga kan man inte se.', true], ['Vattnet i fatet blir mer och mer.', false],
  ],

  /* ---------------------------------------------------------------- G2-745 Vi filtrerar vatten (sv-no-2-043) */
  FILTER_STEG: ['Klipp av en petflaska och vänd toppen nedåt.', 'Lägg ett kaffefilter i flaskhalsen.', 'Häll i ett lager sand.', 'Häll i ett lager grus överst.', 'Häll det smutsiga vattnet genom filtret.'],
  FILTER_DELAR: ['grus', 'sand', 'kaffefilter'],
  FILTER_SANT: [
    ['Gruset tar bort de stora bitarna.', true], ['Sanden tar bort mindre bitar.', true], ['Filtret tar bort allt som är farligt i vattnet.', false],
    ['Vattnet blir klarare efter filtret.', true], ['Det filtrerade vattnet kan man dricka.', false],
  ],
  FILTER_FRAGA: { q: 'Får du dricka vattnet efter filtret?', opts: ['Nej, det kan finnas bakterier kvar.', 'Ja, nu är det rent.'], right: 0 },

  /* ---------------------------------------------------------------- G2-746 Enkla mekanismer (sv-no-2-051) */
  // k: 0 hävstång, 1 hjul och axel, 2 lutande plan
  MEKANISMER: [
    { text: 'gungbräda', f: D('gungbrada', 'gungbräda'), k: 0 },
    { text: 'kapsylöppnare', f: D('kapsylopnare', 'kapsylöppnare'), k: 0 },
    { text: 'spett', f: D('spett', 'spett som lyfter en sten'), k: 0 },
    { text: 'cykel', f: P('vehicles/bicycle'), k: 1 },
    { text: 'leksaksbil', f: P('toys/car'), k: 1 },
    { text: 'rutschkana', f: P('toys/slide'), k: 2 },
    { text: 'ramp', f: D('ramp', 'ramp upp till en dörr'), k: 2 },
  ],
  MEK_COLS: ['hävstång', 'hjul och axel', 'lutande plan'],
  MEK_SANT: [
    ['En hävstång hjälper dig att lyfta något tungt.', true], ['Det är lättare att rulla upp något för en ramp än att lyfta det rakt upp.', true],
    ['Hjul gör det svårare att flytta saker.', false], ['Skottkärran har både en hävstång och ett hjul med en axel.', true], ['En rutschkana är en hävstång.', false],
  ],
  SKOTTKARRA: D('skottkarra', 'skottkärra'),

  /* ---------------------------------------------------------------- G2-747 Majoriteten bestämmer (sv-so-2-036) */
  OMROSTNING: [
    { fraga: 'Vad ska klassen göra på fredag?', val: ['fotboll', 'brännboll', 'kurragömma'] },
    { fraga: 'Vad ska klassens fiskar heta?', val: ['Bubbla', 'Simon', 'Glitter'] },
    { fraga: 'Vilken bok ska vi läsa högt?', val: ['spökboken', 'djurboken', 'rymdboken'] },
    { fraga: 'Vad ska vi plantera i lådan?', val: ['solrosor', 'morötter', 'jordgubbar'] },
  ],
  MAJORITET_SANT: [
    ['Majoriteten är de flesta.', true], ['De som röstade på något annat får inte säga vad de tycker.', false], ['Alla får säga vad de tycker.', true],
    ['Det som får flest röster vinner.', true], ['Minoriteten är de flesta.', false],
  ],

  /* ---------------------------------------------------------------- G2-748 Lika värde (sv-so-2-038) */
  LIKA_SANT: [
    ['Alla människor är lika mycket värda.', true], ['Den som ser annorlunda ut är mindre värd.', false], ['Man får behandla någon sämre för vad den tror på.', false],
    ['Du kan säga ifrån när någon blir illa behandlad.', true], ['Den som pratar ett annat språk är lika mycket värd.', true], ['Flickor och pojkar är lika mycket värda.', true], ['Bara den som pratar svenska får vara med i leken.', false],
  ],
  LIKA_SITUATIONER: [
    { q: 'Några säger att Ali inte får vara med i leken för att han pratar ett annat språk. Vad gör du?', opts: ['Jag säger ifrån och berättar för en vuxen.', 'Jag skrattar med de andra.', 'Jag säger att Ali får gå hem.'], right: 0 },
    { q: 'Någon retar Ella för hennes kläder. Vad gör du?', opts: ['Jag säger stopp och hjälper Ella.', 'Jag retar också.', 'Jag tar Ellas mössa.'], right: 0 },
    { q: 'En ny elev sitter ensam på rasten. Vad gör du?', opts: ['Jag frågar om hen vill vara med.', 'Jag pekar och skrattar.', 'Jag säger att hen ska gå.'], right: 0 },
    { q: 'Någon säger att Noor inte får spela fotboll för att hon är flicka. Vad gör du?', opts: ['Jag säger att alla får vara med.', 'Jag håller med.', 'Jag tar bollen och springer.'], right: 0 },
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
    { namn: 'Skapelsen', slot: 'bibel_skapelsen', bilder: ['ljus och mörker', 'hav och land', 'djuren', 'människorna'],
      fraga: { q: 'Vad skapas sist i berättelsen?', opts: ['människorna', 'ljuset', 'havet'], right: 0 } },
    { namn: 'Noas ark', slot: 'bibel_noa', bilder: ['Noa bygger arken', 'djuren går in två och två', 'det regnar länge', 'duvan och regnbågen'],
      fraga: { q: 'Vad kommer duvan tillbaka med?', opts: ['ett olivblad', 'en fisk', 'en sten'], right: 0 } },
    { namn: 'Den förlorade sonen', slot: 'bibel_sonen', bilder: ['sonen ger sig av', 'han slösar bort pengarna', 'han vaktar grisar', 'pappan springer emot honom'],
      fraga: { q: 'Vad gör pappan när sonen kommer hem?', opts: ['Han springer emot honom och blir glad.', 'Han stänger dörren.', 'Han skickar bort honom.'], right: 0 } },
  ],

  /* ---------------------------------------------------------------- G2-751 Religionernas symboler och platser (sv-so-2-044, 045) */
  // k: 0 kristendom, 1 islam, 2 judendom
  REL_COLS: ['kristendom', 'islam', 'judendom'],
  REL_SAKER: [
    { text: 'kyrka', f: A('kirche'), k: 0 },
    { text: 'kors', f: Y('n2-kors'), k: 0 },
    { text: 'moské', f: A('moske'), k: 1 },
    { text: 'minaret', f: D('minaret', 'minaret'), k: 1 },
    { text: 'Koranen', f: D('koranen', 'Koranen på ett ställ'), k: 1 },
    { text: 'bönematta', f: D('bonematta', 'bönematta'), k: 1 },
    { text: 'månskära och stjärna', f: Y('n2-manskara'), k: 1 },
    { text: 'synagoga', f: D('synagoga', 'synagoga'), k: 2 },
    { text: 'Toran', f: D('toran', 'Torarulle'), k: 2 },
    { text: 'kippa', f: D('kippa', 'kippa'), k: 2 },
    { text: 'davidsstjärna', f: Y('n2-davidsstjarna'), k: 2 },
    { text: 'chanukkaljusstake', f: A('chanukkia'), k: 2 },
  ],
  REL_FRAGOR: [
    { q: 'Vad heter islams heliga bok?', opts: ['Koranen', 'Toran', 'Bibeln'], right: 0 },
    { q: 'Vad heter judendomens heliga skrift?', opts: ['Toran', 'Koranen', 'Bibeln'], right: 0 },
    { q: 'Var ber muslimer tillsammans?', opts: ['i moskén', 'i synagogan', 'i kyrkan'], right: 0 },
    { q: 'När firas sabbaten?', opts: ['från fredag kväll till lördag kväll', 'på måndag morgon', 'en gång om året'], right: 0 },
  ],
  REL_SANT: [
    ['Under ramadan fastar många muslimer när det är ljust ute.', true], ['Id al-fitr firas när ramadan är slut.', true],
    ['Pesach påminner om när Mose ledde folket ut ur Egypten.', true], ['Synagogan är judendomens heliga bok.', false],
    ['Koranen är islams heliga bok.', true], ['Judar firar sabbat varje vecka.', true], ['Kyrkan är muslimernas bönehus.', false],
  ],
  REL_HOGTID: [
    { text: 'id al-fitr', f: A('eidkort'), k: 1 },
    { text: 'pesach', f: A('pessach'), k: 2 },
  ],

  /* ---------------------------------------------------------------- G2-752 Kyrkan på hemorten (sv-so-2-046) */
  KYRKAN_SE: [
    { text: 'kyrka', f: A('kirche') },
    { text: 'dopfunt', f: D('dopfunt', 'dopfunt av sten') },
    { text: 'predikstol', f: D('predikstol', 'predikstol') },
    { text: 'kyrkklocka', f: D('kyrkklocka', 'kyrkklocka i tornet') },
    { text: 'gammal gravsten', f: D('gravsten', 'gammal gravsten') },
  ],
  // forr: true = förr, false = i dag
  KYRKAN_FORR: [
    ['Prästen bestämde över skolan.', true], ['Alla var tvungna att gå i kyrkan på söndagar.', true], ['Prästen kollade att alla kunde läsa.', true],
    ['Man väljer själv om man vill gå i kyrkan.', false], ['Många affärer är öppna på söndagar.', false], ['Skolan har lärare som inte är präster.', false],
  ],
  KYRKAN_COLS: ['förr', 'i dag'],

  /* ---------------------------------------------------------------- G2-753 Natur- och kulturlandskapet (sv-so-2-056) */
  // k: 0 naturlandskap, 1 kulturlandskap
  LANDSKAP: [
    { text: 'berg', f: P('camping/mountain'), k: 0 },
    { text: 'sjö', f: P('camping/lake'), k: 0 },
    { text: 'å', f: P('camping/river'), k: 0 },
    { text: 'hav', f: P('beach/wave'), k: 0 },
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
  ],
  LANDSKAP_KOLLA: ['skog', 'berg', 'sjö eller å', 'åker', 'väg', 'hus', 'stenmur', 'bro'],

  /* ---------------------------------------------------------------- G2-754 Pengar förr och nu (sv-so-2-051) */
  PENGAR_ORDNING: [
    { text: 'byteshandel', f: D('byteshandel', 'byteshandel: fisk mot ägg') },
    { text: 'silvermynt', f: D('silvermynt', 'gamla silvermynt') },
    { text: 'sedlar', f: Y('n2-sedel100') },
    { text: 'bankkort', f: Y('n2-kort') },
    { text: 'betala med mobilen', f: Y('n2-mobil') },
  ],
  PENGAR_SANT: [
    ['Innan det fanns pengar bytte man varor med varandra.', true], ['Sveriges pengar heter kronor.', true], ['I dag kan man betala med mobilen.', true],
    ['Med ett bankkort betalar man med pengar som finns på banken.', true], ['Förr betalade alla med mobilen.', false], ['De första pengarna var sedlar av papper.', false],
  ],

  /* ---------------------------------------------------------------- G2-755 Spår av istiden (sv-so-2-057) */
  ISTID_ORDNING: ['isen täcker Sverige', 'isen smälter', 'stenar och sand blir kvar', 'så ser det ut i dag'],
  ISTID_SPAR: [
    { text: 'flyttblock', f: D('flyttblock', 'flyttblock på en åker') },
    { text: 'ås', f: D('as_rullstensas', 'rullstensås med tallar') },
    { text: 'isräfflad häll', f: D('israffla', 'isräfflad berghäll') },
  ],
  ISTID_SANT: [
    ['För länge sedan var Sverige täckt av is.', true], ['Isen tog med sig stora stenar.', true], ['Ett flyttblock är en sten som isen har flyttat.', true],
    ['Isen smälte för hundra år sedan.', false], ['Isen var tjockare än ett hus.', true], ['I dag är hela Sverige täckt av is.', false],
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
    { text: 'en', f: D('en', 'en'), k: 2 },
    { text: 'hassel', f: D('hassel', 'hassel'), k: 2 },
    { text: 'gran', f: P('tree/spruce'), k: 3 },
    { text: 'tall', f: A('tall'), k: 3 },
    { text: 'björk', f: A('bjork'), k: 3 },
  ],
  SKIKT_SANT: [
    ['Mossan växer i markskiktet.', true], ['Granen hör till trädskiktet.', true], ['Blåbärsriset växer i trädskiktet.', false],
    ['I buskskiktet växer buskar och unga träd.', true], ['Trädskiktet är det lägsta skiktet.', false],
  ],
  SKOG_GENOM: D('skog_genom', 'skog i genomskärning med fyra skikt'),

  /* ---------------------------------------------------------------- M G2-698 Näringskedjor (sv-no-2-038) */
  KEDJOR: [
    [{ text: 'gräs', f: P('spring/grass') }, { text: 'hare', f: A('hare') }, { text: 'räv', f: P('forest creatures/fox') }],
    [{ text: 'blåbär', f: P('fruits/blueberry') }, { text: 'mus', f: P('forest creatures/mouse') }, { text: 'uggla', f: P('forest creatures/owl') }],
    [{ text: 'löv', f: P('miscellaneous/leaf') }, { text: 'daggmask', f: P('forest creatures/earthworm') }, { text: 'koltrast', f: A('amsel') }],
  ],
  KEDJA_PIL: { q: 'Vad visar pilen i en näringskedja?', opts: ['Pilen pekar mot den som äter.', 'Pilen pekar mot den som blir uppäten.'], right: 0 },
  KEDJA_SANT: [
    ['Haren äter gräs.', true], ['Räven äter gräs.', false], ['Ugglan äter möss.', true], ['Daggmasken äter vissna löv.', true],
    ['Koltrasten äter daggmaskar.', true], ['Musen äter ugglor.', false], ['En näringskedja börjar med en växt.', true],
  ],

  /* ---------------------------------------------------------------- M G2-682 Luft (sv-no-2-040) */
  LUFT_BILDER: [
    { kind: 'glas', q: 'Glaset trycks ner i vattnet. Varför blir pappret längst upp inte blött?', opts: ['Luften i glaset tar plats.', 'Glaset är för litet.', 'Vattnet är för kallt.'], right: 0 },
    { kind: 'blasen', q: 'Flaskan läggs ner i vattnet. Vad är bubblorna?', opts: ['luft', 'vatten', 'sand'], right: 0 },
    { kind: 'ballon', q: 'Ballongen i flaskan går inte att blåsa upp. Varför?', opts: ['Luften i flaskan tar plats.', 'Ballongen är trasig.', 'Flaskan är tom.'], right: 0 },
  ],
  LUFT_SANT: [
    ['Luft tar plats.', true], ['En tom flaska är full av luft.', true], ['Vind är luft som rör sig.', true], ['Luft är ingenting.', false],
    ['Vi behöver luft för att andas.', true], ['Man kan se luften.', false], ['Vind är vatten som rör sig.', false],
  ],

  /* ---------------------------------------------------------------- M G2-691 Vad löser sig i vatten? (sv-no-2-044) */
  LOSER: [
    { text: 'socker', f: A('zucker'), los: true },
    { text: 'salt', f: P('kitchen tools/salt_shaker'), los: true },
    { text: 'sand', f: P('summer/sand'), los: false },
    { text: 'stenar', f: P('camping/rock'), los: false },
    { text: 'olja', f: P('At the Supermarket/oil'), los: false },
  ],
  LOSER_COLS: ['löser sig', 'löser sig inte'],
  LOSER_SANT: [
    ['Sockret syns inte längre när det har löst sig.', true], ['Sanden sjunker till botten.', true], ['Oljan lägger sig överst på vattnet.', true],
    ['Saltet försvinner för alltid när det löser sig.', false], ['Om du rör om löser sig sockret snabbare.', true], ['Olja löser sig i vatten.', false],
  ],

  /* ---------------------------------------------------------------- M G2-689 Ljus och skugga (sv-no-2-045) */
  SKUGGA_SANT: [
    ['Skuggan blir där ljuset inte kommer fram.', true], ['Skuggan hamnar alltid på samma sida som lampan.', false], ['Nära lampan blir skuggan stor.', true],
    ['Långt från lampan blir skuggan liten.', true], ['Ljus kan gå igenom en träkloss.', false], ['På kvällen blir skuggorna långa.', true],
  ],

  /* ---------------------------------------------------------------- M G3-726 Ögat och örat (sv-no-2-048) */
  // the eye drawing's parts (su-de-3-art.js AUGE_PARTS) and their Swedish names
  OGA_DELAR: { Augenbraue: 'ögonbryn', Wimpern: 'ögonfransar', Lid: 'ögonlock', Iris: 'iris', Pupille: 'pupill' },
  OGA_ORA_SANT: [
    ['Ljuset kommer in i ögat genom pupillen.', true], ['I mörker blir pupillen större.', true], ['Ögonfransarna skyddar ögat mot damm.', true],
    ['Ytterörat fångar upp ljudet.', true], ['Ljudet går in i örat genom hörselgången.', true], ['Det är bra att titta rakt in i solen.', false],
    ['Hög musik i hörlurarna kan skada hörseln.', true], ['Du ska peta i örat med en penna.', false], ['Solglasögon skyddar ögonen.', true], ['Man hör med näsan.', false],
  ],

  /* ---------------------------------------------------------------- M G3-722 Magnetens poler (sv-no-2-050) */
  MAGNET_SANT: [
    ['Två nordpoler stöter bort varandra.', true], ['En nordpol och en sydpol drar till sig varandra.', true], ['Två sydpoler drar till sig varandra.', false],
    ['Magneten drar starkast vid polerna.', true], ['Magnetkraften går igenom papper.', true], ['Magneten drar till sig en träbit.', false],
  ],
  MAGNETER: ['den röda', 'den blå', 'den gröna'],

  /* ---------------------------------------------------------------- M G2-701 Vi bygger ett fordon (sv-no-2-052) */
  FORDON_SANT: [
    ['Runda hjul rullar lätt.', true], ['Fyrkantiga hjul rullar lätt.', false], ['Från en hög ramp rullar bilen längre.', true],
    ['Hjulen sitter på en axel.', true], ['En bil utan hjul rullar längst.', false],
  ],

  /* ---------------------------------------------------------------- M G1-670 Vad kostar det? (sv-so-2-052) */
  // priser i klassens affär (låtsaspriser, hela kronor)
  VAROR: [
    { text: 'mjölk', obj: 'ett paket mjölk', f: P('At the Supermarket/milk'), pris: 16 },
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
    ['Pengar du har handlat för finns kvar i burken.', false], ['Man kan spara pengar på banken.', true],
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
  MAT_COLS: ['odlas i Sverige', 'fraktas hit'],
  MAT_SANT: [
    ['Bananer kan inte växa utomhus i Sverige.', true], ['Potatis odlas i Sverige.', true], ['Mat som fraktas långt åker med båt, lastbil eller flyg.', true],
    ['Apelsiner växer på svenska åkrar.', false], ['Äpplen kan växa i Sverige.', true], ['Ananas växer i svenska skogar.', false],
  ],
  // månader: the clearly-in and clearly-out months of a Swedish harvest
  SKORD: [
    { q: 'Kan du plocka äpplen i Sverige i september?', opts: ['ja', 'nej'], right: 0 },
    { q: 'Kan du plocka äpplen i Sverige i januari?', opts: ['ja', 'nej'], right: 1 },
    { q: 'Kan du ta upp potatis i Sverige i augusti?', opts: ['ja', 'nej'], right: 0 },
    { q: 'Kan du plocka jordgubbar på friland i Sverige i februari?', opts: ['ja', 'nej'], right: 1 },
  ],

  /* ---------------------------------------------------------------- G3-585 Vad drar magneten till sig? (sv-no-2-049) */
  DRAR: [
    { text: 'gem', f: A('bueroklammer'), drar: true },
    { text: 'bult', f: P('tools/bolt'), drar: true },
    { text: 'aluminiumfolie', f: A('alufolie'), drar: false },
    { text: 'suddgummi', f: A('radiergummi'), drar: false },
    { text: 'plastlinjal', f: A('plastiklineal'), drar: false },
    { text: 'penna', f: P('classroom/pencil'), drar: false },
  ],
  DRAR_COLS: ['dras till', 'dras inte till'],
  DRAR_SANT: [
    ['Magneten drar till sig saker av järn.', true], ['Magneten drar till sig alla metaller.', false], ['Aluminiumfolie är en metall som magneten inte drar till sig.', true],
    ['Magneten drar till sig plast.', false], ['Ett gem av järn dras till magneten.', true],
  ],
};
