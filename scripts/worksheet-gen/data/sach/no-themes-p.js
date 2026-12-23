/**
 * no-themes-p.js: every Norwegian word of the pages for the youngest children of the barnehage (batch no-themes-p, Daily Teaching
 * System, 2026-12-23; 3 to 5 years). `ny` feeds the modes of _sv-p-themes-modes-b.js, the rest those of _no-themes-p-modes.js.
 * Written in bokmål for the barnehage; the child reads nothing, the adult reads aloud. Facts and their sources:
 * stage-p/no/units-p/SOURCES.md.
 */
'use strict';
const lbl = { adult: 'Til den voksne', how: 'Slik gjør dere', read: 'Les høyt', key: 'Svar', talk: 'Snakk sammen', think: 'Greit å vite' };
const lista = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' og ' + a[a.length - 1]);
module.exports = {
  lbl, lista,
  /* ---------------------------------------------------------------- _no-themes-p-modes.js */
  /* one whole thing in every picture: a picture with a cut half beside it (plum, cabbage) counts as two */
  host1: [{ w: 'eple', fler: 'epler', p: 'At the Supermarket/apple' }, { w: 'pære', fler: 'pærer', p: 'fruits/pear' }, { w: 'gulrot', fler: 'gulrøtter', p: 'vegetables/carrot' }, { w: 'gresskar', fler: 'gresskar', p: 'vegetables/pumpkin' }],
  host2: [{ w: 'potet', fler: 'poteter', p: 'At the Supermarket/potato' }, { w: 'gulrot', fler: 'gulrøtter', p: 'vegetables/carrot' }, { w: 'løk', fler: 'løker', p: 'vegetables/onion' }, { w: 'purre', fler: 'purrer', p: 'vegetables/leek' }],
  spor: [
    { id: 'hare', w: 'haren', p: 'su/hare', hvordan: 'to store og to små avtrykk', si: 'To store og to små avtrykk: Den hoppet.' }, { id: 'rav', w: 'reven', p: 'animals/fox', hvordan: 'små poter på rekke', si: 'Små poter på rekke: Den gikk stille.' },
    { id: 'skata', w: 'skjæra', p: 'birds 2/magpie', hvordan: 'tre tær fram og én bak', si: 'Tre tær fram og én bak: Den har bare to bein.' }, { id: 'alg', w: 'elgen', p: 'animals/moose', hvordan: 'store klover, delt i to', si: 'Store klover, delt i to: Den er tung.' }, { id: 'stovel', w: 'støvlene', p: 'clothing/rain_boots', hvordan: 'såler med striper', si: 'Såler med striper: Hvem har slike på beina?' },
  ],
  refleks: {
    ja: [{ w: 'refleksvesten', p: 'obj:reflexvast' }, { w: 'refleksen', p: 'su/refleks' }, { w: 'refleksbåndet', p: 'p:reflexband' }],
    /* plain things only: no light stripes, no glass, nothing that a lamp makes shine */
    nei: [{ w: 'den blå jakka', p: 'clothing/jacket' }, { w: 'T-skjorta', p: 'clothing/t-shirt' }, { w: 'genseren', p: 'p:troja' }, { w: 'buksa', p: 'clothing/pants' }, { w: 'vottene', p: 'p:nop_votter' }, { w: 'hatten', p: 'clothing/hat' }],
  },
  maal: {
    ause: { w: 'ausa', cm: 9, p: 'kitchen tools/ladle' }, bolle: { w: 'bollen', cm: 13, p: 'around the house/bowl' }, kopp: { w: 'koppen', cm: 9, p: 'kitchen tools/mug' }, gryte: { w: 'gryta', cm: 27, p: 'kitchen tools/pot' }, mugge: { w: 'mugga', cm: 24, p: 'kitchen tools/jug' },
    glass: { w: 'glasset', cm: 12, p: 'kitchen tools/glass' }, botte: { w: 'bøtta', cm: 32, p: 'p:hink' }, kanne: { w: 'vannkanna', cm: 34, p: 'around the house/watering_can' }, kasserolle: { w: 'kasserollen', cm: 15, p: 'kitchen tools/saucepan' }, skje: { w: 'spiseskjea', cm: 8, p: 'p:matsked' },
  },
  leker: [{ w: 'bilen', p: 'toys/car' }, { w: 'dukka', p: 'toys/doll' }, { w: 'ballen', p: 'toys/ball' }, { w: 'toget', p: 'toys/train' }, { w: 'båten', p: 'toys/boat' }, { w: 'bamsen', p: 'toys/teddy_bear' }, { w: 'spannet', p: 'toys/bucket' }, { w: 'raketten', p: 'toys/rocket' }, { w: 'roboten', p: 'toys/robot' }, { w: 'dinosauren', p: 'toys/dinosaur' }],
  fjos: [{ w: 'kua', p: 'farm animals/cow' }, { w: 'grisen', p: 'farm animals/pig' }, { w: 'hesten', p: 'farm animals/horse' }, { w: 'sauen', p: 'farm animals/sheep' }, { w: 'geita', p: 'farm animals/goat' }, { w: 'høna', p: 'farm animals/hen' }, { w: 'katten', p: 'farm animals/cat' }, { w: 'kaninen', p: 'farm animals/rabbit' }, { w: 'hunden', p: 'farm animals/dog' }],
  bevege: [{ id: 's:klappar', w: 'klappe i hendene' }, { id: 's:hopp', w: 'hoppe' }, { id: 's:kasta', w: 'kaste i kurven' }, { id: 's:stampar', w: 'trampe i gulvet' }, { id: 's:snurrar', w: 'snurre rundt' }],
  eplemos: [{ p: 'p:m_skolj', w: 'skylle eplene' }, { p: 'p:nop_eple', w: 'skjære eplene i biter (en voksen)' }, { p: 'p:m_koka', w: 'koke bitene (en voksen)' }, { p: 'p:m_mosa', w: 'mose' }],
  suppe: [{ p: 'p:nop_skyll', w: 'skylle grønnsakene' }, { p: 'p:nop_skjaer', w: 'skjære grønnsakene i biter (en voksen)' }, { p: 'p:nop_koke', w: 'koke suppa (en voksen)' }, { p: 'p:nop_bolle', w: 'øse suppa opp i ei skål' }],
  bingo: {
    host: [{ w: 'sopp', p: 'su/karljohan', alltid: true }, { w: 'kongle', p: 'camping/pinecone' }, { w: 'lønneblad', p: 'miscellaneous/leaf' }, { w: 'mose', p: 'su/mossa' }, { w: 'stein', p: 'obj:stenar' }, { w: 'furukvist', p: 'su/tallkvist' }, { w: 'pinne', p: 'obj:pinne' }, { w: 'maurtue', p: 'su/myrstack' }, { w: 'bjørkeblad', p: 'su/bjorklov' }, { w: 'rognebær', p: 'su/ronnbar' }],
    var: [{ w: 'hestehov', p: 'su/tussilago', alltid: true }, { w: 'blåveis', p: 'su/blasippa' }, { w: 'hvitveis', p: 'su/vitsippa' }, { w: 'knopp', p: 'p:lovknopp' }, { w: 'maur', p: 'insects and bugs/ant' }, { w: 'fuglekasse', p: 'su/talgoxe-holk' }, { w: 'krokus', p: 'su/krokus' }, { w: 'meitemark', p: 'su/daggmask' }, { w: 'snøklokke', p: 'su/schneegloeckchen' }, { w: 'marihøne', p: 'forest creatures/ladybug' }],
  },
  bak: {
    pepperkake: { w: 'pepperkaker', niva: [[0, 1, 3], [0, 1, 2, 3], [0, 1, 2, 3, 4]], prat: 'Hvordan lukter krydderet? Hvilken form liker du best?', tenk: 'Vask hendene først. En voksen tar seg av ovnen og det varme brettet, og barna holder avstand. Vi smaker når kakene er stekt og kalde, ikke på den rå deigen. Se på allergilista før dere begynner: I pepperkaker er det hvete, og ofte melk og egg.', steg: [{ p: 's:p1', w: 'kjevle ut deigen', si: 'Vi kjevler deigen flat.' }, { p: 's:p2', w: 'stikke ut kaker med form', si: 'Vi stikker ut kaker med en form.' }, { p: 's:p3', w: 'legge kakene på brettet', si: 'Vi legger kakene på brettet.' }, { p: 's:p4x', w: 'steke i ovnen (en voksen)', si: 'En voksen setter brettet i ovnen.' }, { p: 's:p5', w: 'pynte de kalde kakene', si: 'Kakene er blitt kalde, og vi pynter dem.' }] },
    bolle: { w: 'fastelavnsbolle', niva: [[0, 3, 4], [0, 1, 3, 4], [0, 1, 2, 3, 4]], prat: 'Hva vil du ha i bollen din?', tenk: 'En voksen skjærer av lokket. I bollen er det hvete, og ofte melk og egg; i kremen er det melk. Finn en bolle og et fyll som alle i gruppa tåler, så får alle det samme. Fastelavnssøndag kommer sju uker før påskedag, så datoen er ny hvert år.', steg: [{ p: 'p:s1', w: 'bollen er hel', si: 'Her er en hel bolle.' }, { p: 'p:s2', w: 'skjære av lokket (en voksen)', si: 'En voksen skjærer av lokket.' }, { p: 'p:nop_sylt', w: 'ha på syltetøy', si: 'Vi har på syltetøy.' }, { p: 'p:nop_krem', w: 'ha på krem', si: 'Vi har på krem.', begge: { w: 'ha på syltetøy og krem', si: 'Vi har på syltetøy og krem.' } }, { p: 'p:nop_lokk', w: 'legge på lokket', si: 'Til slutt kommer lokket på.' }] },
  },
  gangen: {
    klaer: [{ w: 'sokkene', p: 'accessories/sock' }, { w: 'vinterdressen', p: 'p:overall' }, { w: 'støvlene', p: 'clothing/snow_boots' }, { w: 'vottene', p: 'p:nop_votter' }, { w: 'genseren', p: 'p:troja' }, { w: 'jakka', p: 'clothing/jacket' }, { w: 'buksa', p: 'clothing/pants' }],
    /* [what goes on first, what goes on after]: only pairs that cannot be the other way round */
    par: [[0, 2], [1, 3], [4, 1], [6, 2], [4, 5]],
  },
  skilt: [{ lada: 'p:klosslada', w: 'klossene', p: 'toys/blocks' }, { lada: 'p:bokhylla', w: 'bøkene', p: 'classroom/book' }, { lada: 'p:skohylla', w: 'støvlene', p: 'p:stovelpar' }, { lada: 'p:kritburk', w: 'fargestiftene', p: 'p:kritor' }, { lada: 'p:billada', w: 'bilene', p: 'toys/car' }, { lada: 'p:bollkorg', w: 'ballene', p: 'toys/ball' }],
  sommerfugl: [{ p: 'p:agg', w: 'eggene', si: 'Eggene sitter på et blad.' }, { p: 'p:larv', w: 'larven', si: 'Larven spiser og vokser.' }, { p: 'p:puppa', w: 'puppa', si: 'Larven blir ei puppe og henger helt stille.' }, { p: 'p:fjaril', w: 'sommerfuglen', si: 'Ut kommer en sommerfugl.' }],
  frosk: {
    ja: [{ w: 'dunkjevler', p: 'p:kaveldun', si: 'Mellom dunkjevlene kan frosken gjemme seg.' }, { w: 'nøkkerose', p: 'p:nackros', si: 'Nøkkerosa vokser i vannet.' }, { w: 'flue', p: 'p:fluga', si: 'Flua er mat for frosken.' }, { w: 'steiner', p: 'p:smasten', si: 'Mellom steinene er det kjølig og fuktig.' }],
    nei: [{ w: 'bil', p: 'toys/car' }, { w: 'pute', p: 'around the house/pillow' }, { w: 'is', p: 'desserts and sweets/ice_cream' }, { w: 'sokk', p: 'accessories/sock' }, { w: 'gitar', p: 'music/guitar' }, { w: 'fargestift', p: 'classroom/crayon' }],
  },
  brann: {
    ja: [{ w: 'brannbilen', p: 'su/brannbil', sp: 'Hva er det inni brannbilen?' }, { w: 'brannslangen', p: 'su/brannslange', sp: 'Hva kommer ut av slangen?' }, { w: 'stigen', p: 'tools/ladder', sp: 'Hva bruker de stigen til?' }, { w: 'brannbuksa med støvlene', p: 'su/brannstovler', sp: 'Hvorfor er støvlene så store?' }, { w: 'brannslokkeren', p: 'around the house/fire_extinguisher', sp: 'Hvor henger brannslokkeren hos oss?' }],
    nei: [{ w: 'isen', p: 'desserts and sweets/ice_cream' }, { w: 'gitaren', p: 'music/guitar' }, { w: 'tulipanen', p: 'spring/tulip' }, { w: 'fargestiften', p: 'classroom/crayon' }, { w: 'bananen', p: 'At the Supermarket/banana' }, { w: 'puslespillet', p: 'activities/puzzle' }],
    ide: ['tools/ladder', 'su/brannslange', 'su/brandman-norden', 'su/brannstovler'],
  },
  natur: {
    host: [{ w: 'kongle', p: 'camping/pinecone' }, { w: 'blad', p: 'miscellaneous/leaf' }, { w: 'stein', p: 'p:ensten' }, { w: 'pinne', p: 'obj:pinne' }],
    vinter: [{ w: 'kongle', p: 'camping/pinecone' }, { w: 'kvist', p: 'su/tallkvist' }, { w: 'stein', p: 'p:ensten' }, { w: 'pinne', p: 'obj:pinne' }],
  },
  sanger: {
    ro: { t: 'Ro, ro til fiskeskjær', S: [{ p: 's:nop_ro', w: 'vi ror ut' }, { p: 's:nop_fisk', w: 'ved skjæret er det mange fisker' }, { p: 's:nop_del', w: 'hver får én fisk' }, { p: 's:nop_to', w: 'to fisker til den som dro dem opp' }], kort: [0, 1, 3],
      talk: 'Hvor mange fisker blir det til sammen? Hvem ville du gitt en fisk?', think: 'En gammel barnesang. Sitt på gulvet to og to, hold hverandre i hendene og ro fram og tilbake. I sangen får familien hver sin fisk: Bytt gjerne ut ordene med navn fra gruppa, så alle blir med. I båten på bildet sitter alle, og alle har redningsvest.' },
    busk: { t: 'Så går vi rundt om en enebærbusk', S: [{ p: 's:nop_vask', w: 'vi vasker tøyet' }, { p: 's:nop_skyll', w: 'vi skyller tøyet' }, { p: 's:nop_heng', w: 'vi henger opp tøyet' }, { p: 's:nop_stryk', w: 'en voksen stryker tøyet' }], kort: [0, 2, 3],
      talk: 'Hva mer kan vi vaske? Finn på et vers om det!', think: 'En gammel sangleik som mange går rundt juletreet til. Versene varierer: Syng dem dere kan, og gjør bevegelsene. Barna later som om de stryker; et ekte strykejern er det bare voksne som bruker. Ingen må gå i ringen. Den som vil, kan sitte og klappe takten.' },
  },

  /* ---------------------------------------------------------------- _sv-p-themes-modes-b.js */
  ny: {
    lbl, og: 'og', cut1: 'En voksen klipper ut bildene for de yngste. Barnet limer dem i rekkefølge, det første øverst.', cut2: 'Klipp sammen med en voksen, først langs den lange, stiplede streken og så mellom bildene. Barnet limer dem i rekkefølge, det første øverst.', efter: (s) => 'Fortell sammen når bildene er limt på: «' + s.join(' ') + '» ', kort: (l) => 'Dette er bildene: ' + l + '.',
    lista,
    ratt: {
      t: 'Dette har alle barn rett til', S: [{ w: 'å leke', p: 'sc:gras' }, { w: 'å hvile', p: 's:vilar' }, { w: 'å bli lyttet til', p: 'sc:berattar' }, { w: 'å få hjelp når man er syk', p: 'sc:hemmasjuk' }, { w: 'å lære nye ting', p: 's:forskola' }, { w: 'å være trygg', p: 'sc:saga' }],
      how: 'Se på ett bilde om gangen. Barnet fargelegger hjertet ved et bilde det har lyst til å snakke om. Alle svar er riktige.', how2: 'Se på ett bilde om gangen. Barnet fargelegger hjertet ved det som det synes er viktigst. Det kan gjerne være flere. Alle svar er riktige.', how3: 'Se på bildene øverst og velg ett. Barnet tegner noe som alle barn har rett til.', read: (l, lv) => ['Alle barn har rett til dette: ' + l + '.', 'Det gjelder alle barn, alltid.', lv === 1 ? 'Hvilket bilde vil du snakke om? Fargelegg hjertet.' : 'Hva synes du er viktigst? Fargelegg hjertene.'], read3: (l) => ['Alle barn har rett til dette: ' + l + '.', 'Tegn noe du synes alle barn skal få.'],
      key: 'Alle valg er riktige. Bildene viser barnekonvensjonen: å leke og hvile (artikkel 31), å si meningen sin og bli hørt (12), helsehjelp (24), å lære (28) og å være beskyttet (19).', key3: 'Barnet tegner noe som er viktig for det selv.', talk: 'Hvordan merker du at noen lytter til deg?', think: 'Spør aldri ut et barn foran de andre. Forteller et barn at det ikke har det trygt, så lytt rolig, og lov ikke noe du ikke kan holde. Har du grunn til å tro at et barn blir mishandlet eller utsatt for alvorlig omsorgssvikt, skal du melde fra til barnevernet uten å vente (barnehageloven § 46). Plikten gjelder deg selv, og du trenger ikke å være sikker.',
    },
    lucia: {
      t: 'Hvor mange lys er det i luciatoget?', ljus: 'lys', stjarna: 'stjerner', enstjarna: 'stjerne', how: 'Tell fra begynnelsen av rekka, og pek på hvert barn. Barnet fargelegger like mange ringer.', read: (k, i) => `${['Første', 'Andre', 'Tredje'][i]} tog: Hvor mange ${k === 'ljus' ? 'lys' : 'stjerner'} ser du? Fargelegg like mange ringer.`,
      talk: 'Hva har du lyst til å ha på deg eller holde i luciatoget?', think: 'Lucia er 13. desember. Bruk lys med batteri i toget deres, og sjekk at lokket til batteriene er skrudd igjen. Alle velger selv: noen går i toget, noen synger med, og noen ser på.',
    },
    svamp: {
      t: 'Sopp: se, og vis en voksen', regel: 'Vi sier regelen sammen: Se på soppen, vis en voksen, ikke smak.', bild: 's:svamphitta', hander: 's:smutsiga',
      vuxen: { w: 'den voksne', p: 'c:vuxen' }, djur: [{ w: 'ekornet', p: 'forest creatures/squirrel' }, { w: 'haren', p: 'su/hare' }], tval: { w: 'såpe og vann', p: 'p:tval' }, boll: { w: 'ballen', p: 'p:boll' },
      steg: [{ w: 'barnet finner en sopp', p: 's:svamphitta' }, { w: 'barnet viser soppen til en voksen', p: 's:svampvisa' }, { w: 'barnet vasker hendene', p: 'sc:tvatta' }],
      how: { 1: 'Se på det store bildet og fortell hva som skjer. Barnet setter ring rundt den vi viser soppen til.', 2: 'Se på én rad om gangen. Barnet setter ring rundt bildet som hører til.' },
      read: { 1: ['Se, en sopp!', 'Hvem viser vi den til? Sett ring rundt.'], 2: ['Se, en sopp! Hvem viser vi den til? Sett ring rundt.', 'Vi har vært i skogen, og hendene er skitne. Hva trenger vi? Sett ring rundt.'], 3: ['Vi er i skogen. Se, en sopp!', 'Vi ser på den og viser den til en voksen.', 'Til slutt vasker vi hendene.'] },
      talk: 'Hvor har du sett en sopp? Hvordan så den ut?', talk3: 'Hvorfor smaker vi ikke på soppen?', think: 'Barn skal aldri smake på sopp de finner. Har et barn smakt på en ukjent sopp, så ring Giftinformasjonen på 22 59 13 00 med en gang, også når barnet virker friskt: Plagene kan komme mange timer senere. Ta vare på soppen eller ta bilde av den. Er det akutt, ringer du 113.',
    },
    brasa: {
      t: 'Bålet: Vi står utenfor tauet', inne: [{ w: 'ballen', p: 'p:boll', en: 'En ball har trillet inn til bålet.' }, { w: 'votten', p: 'p:vante', en: 'En vott har havnet innenfor tauet.' }], ute: [{ w: 'sekken', p: 'camping/backpack' }, { w: 'koppen', p: 'kitchen tools/mug' }, { w: 'boka', p: 'classroom/book' }],
      how: { 1: 'Følg først tauet med fingeren sammen. Så følger barnet det med en fargestift, hele veien rundt. Det gjør ingenting om streken havner litt utenfor.', 2: 'Se på tauet først: Hva er innenfor, og hva er utenfor? Barnet setter ring rundt tingen som ligger innenfor.', 3: 'Barnet tegner seg selv og en voksen på gresset utenfor tauet. Snakk så om tingen som ligger innenfor.' },
      read: { 1: () => ['Bålet er varmt. Rundt bålet ligger det et tau.', 'Følg tauet hele veien rundt med fargestiften.', 'Vi står utenfor tauet og holder en voksen i hånda.'], 2: () => ['Se på tauet rundt bålet.', 'Én ting har havnet innenfor. Hvilken? Sett ring rundt den.', 'Hva gjør vi nå? Vi lar den ligge og sier fra til en voksen.'], 3: (x) => ['Bålet er varmt. Tauet viser hvor nær vi kan gå.', 'Tegn deg selv og en voksen utenfor tauet.', x.en + ' Hva gjør vi da?'] },
      key: { 1: () => 'Streken går rundt bålet. Alle på bildet står utenfor tauet.', 2: (x) => x.w, 3: (x) => 'Barnet og den voksne er tegnet utenfor tauet. ' + x.w.charAt(0).toUpperCase() + x.w.slice(1) + ' får ligge: Vi sier fra til en voksen.' },
      talk: { 1: 'Hvordan høres det ut når det brenner? Hvordan lukter det?', 2: 'Hvorfor henter vi den ikke selv?', 3: 'Hva mer kan vi gjøre ved bålet? Synge? Se på gnistene?' },
      think: 'Barn er ved et bål bare sammen med en voksen som følger med hele tiden. Øv ute først: Legg et tau i ring med rødt stoff i midten, og still dere utenfor. Tauet på bildet viser regelen, ikke hvor mange meter det skal være: Følg alltid den som har ansvaret for bålet. Mellom 15. april og 15. september er det forbudt å gjøre opp ild i eller nær skog uten tillatelse; spør brannvesenet hvordan det er hos dere.',
    },
    krans: {
      t: 'En krans av blomster', namn: { prastkrage: 'prestekrage', smorblomma: 'smørblomst', blaklint: 'kornblomst', klover: 'rødkløver', blad: 'blad' }, how: 'Følg kransen rundt med fingeren, og si høyt hva dere ser. Barnet tegner det som mangler, i de tomme ringene.', how1: ' For de yngste holder det med en prikk i riktig farge.', nr: ['Første', 'Andre'], read: (u, nr) => `${nr ? nr + ' krans: Vi begynner' : 'Vi begynner'} øverst og går mot høyre: ${u} …`, read2: 'Hva mangler i de tomme ringene? Tegn!', talk: 'Hvilke blomster vokser hos oss nå?', think: 'Plukk vanlige blomster på et sted der det er lov, og la det stå igjen nok til humlene. Vi har ikke blomster i munnen, og vi vasker hendene etterpå: Smørblomsten er giftig. Kransen kan like gjerne lages av papir.',
    },
    krok: {
      t: 'Plassen min og bildet mitt', M: [{ w: 'sola', p: 'weather/sun' }, { w: 'anda', p: 'animals/duck' }, { w: 'båten', p: 'toys/boat' }, { w: 'ballen', p: 'toys/ball' }, { w: 'marihøna', p: 'forest creatures/ladybug' }, { w: 'toget', p: 'toys/train' }, { w: 'snegla', p: 'forest creatures/snail' }, { w: 'eplet', p: 'At the Supermarket/apple' }], like: [[{ w: 'bilen', p: 'toys/car' }, { w: 'brannbilen', p: 'su/brannbil' }], [{ w: 'den røde tulipanen', p: 'spring/tulip' }, { w: 'den gule blomsten', p: 'flowers/buttercup' }]],
      how: 'Hvert barn har sitt eget bilde. Barnet trekker en strek fra bildet til knaggen med det samme bildet.', read: (l) => ['Jakkene skal henges opp. Hvor er den riktige knaggen?', 'Dette er bildene: ' + l + '.'], key: 'Streken går til det samme bildet.', talk: 'Hvilket bilde har du? Hvor henger jakka di?', think: 'La barnet velge bildet sitt selv, og heng det samme bildet på knaggen, hylla og kurven, med navnet ved siden av. Da vet barnet hvor det hører til allerede de første dagene.',
    },
    fagelbord: { t: 'Hvem kom til fuglebrettet?', namn: { talgoxe: 'kjøttmeis', blames: 'blåmeis', domherre: 'dompap' }, how: 'Tell fuglene på hvert brett sammen. Barnet setter ring rundt brettet med flest fugler.', read: (n) => ['Fuglene er sultne. De kommer for å spise frø.', `Her er ${n} fuglebrett. Hvor er det flest fugler? Sett ring rundt.`], tal: { 2: 'to', 3: 'tre' }, key: (n) => `brettet med ${n} fugler`, talk: 'Hvilke fugler har du sett i vinter?', think: 'På arket ser dere kjøttmeisa med gul mage og svart stripe, blåmeisa med blå lue og dompapen med rødt bryst. Alle tre er vanlige ved fuglebrettet om vinteren. Bruk usaltede frø, og velg solsikkefrø hvis noen i gruppa er allergisk mot nøtter. Hold brettet rent, og vask hendene etterpå.' },
    skal: {
      t: 'Hvor blir det av skrellet?', S: [{ p: 'p:skal', w: 'epleskrellet', sag: 'Vi har spist et eple, og skrellet er igjen.' }, { p: 'p:kompost', w: 'komposten med mark', sag: 'Skrellet ligger i komposten, og meitemarken spiser.' }, { p: 'p:jordhog', w: 'jorda', sag: 'Skrellet er blitt til jord.' }, { p: 'p:planta', w: 'planten', sag: 'I jorda vokser det en ny plante.' }], plast: { p: 'p:plastpase', w: 'plastposen' },
      how3: ' Ett bilde hører ikke til i fortellingen.', read: 'Hva skjer med skrellet?', read3: 'Én ting blir aldri til jord. Hvilket bilde er det? Det legger vi bort.', key3: 'Plastposen blir til overs.', talk: 'Hva mer kan bli til jord?', think: 'Grav ned et epleskrott og en plastbit, sett en pinne ved siden av, og grav dem opp igjen etter noen måneder. Plasten er fortsatt plast: Den hører hjemme i plastinnsamlingen. Hvordan dere sorterer matrester, står på nettsiden til kommunen. Vask hendene når dere har gravd.',
    },
    bana: {
      t: 'Hinderløypa vår', K: [{ w: 'krype under', p: 's:kryp' }, { w: 'balansere', p: 's:balans' }, { w: 'hoppe', p: 's:hopp' }, { w: 'rulle', p: 's:rulla' }, { w: 'svinge mellom kjeglene', p: 's:slalom' }, { w: 'krype gjennom tunnelen', p: 's:tunnel' }, { w: 'gå på streken', p: 's:ga' }, { w: 'kaste i kurven', p: 's:kasta' }],
      how: (n, lv) => `${lv === 1 ? 'En voksen klipper ut kortene for de yngste.' : 'Klipp sammen med en voksen, først langs den lange, stiplede streken og så mellom bildene.'} Barnet velger ${n} kort og limer dem i den rekkefølgen det selv vil. Bygg løypa på ordentlig etterpå, og prøv den.`, how3: ' På det tomme kortet kan barnet tegne et eget hinder.', tal: { 3: 'tre', 4: 'fire', 5: 'fem' }, read: (l) => ['Vi skal bygge ei hinderløype! Hva skal vi begynne med?', 'Du kan velge: ' + l + '.'], key: 'Alle rekkefølger er riktige.', talk: 'Hva var morsomst? Hva vil du forandre?', think: 'Finn alltid en måte til å komme forbi hvert hinder, slik at alle kan være med. Bruk matter inne. Ute bruker dere det dere har: en stokk, en snøhaug, to pinner å krype under. Ett barn om gangen på det som er høyt, og en voksen ved siden av.',
    },
    flytt: { t: 'Hvem flyr sørover, og hvem blir her?', bort: [{ w: 'låvesvala', p: 'p:svala' }, { w: 'trana', p: 'p:trana' }, { w: 'gjøken', p: 'p:gok' }], kvar: [{ w: 'kjøttmeisa', p: 'p:talgoxe' }, { w: 'skjæra', p: 'p:skata' }, { w: 'blåmeisa', p: 'p:blames' }], how: 'Barnet trekker en strek fra fuglen: til sola hvis den reiser til et varmere land om vinteren, til fuglebrettet hvis vi kan se den her om vinteren også.', how3: ' I den tomme ruta tegner barnet sin egen fugl.', read: (l) => ['Noen fugler reiser langt bort når det blir kaldt. Om våren kommer de tilbake. Andre fugler er her hele året.', 'Dette er ' + l + '. Hvor skal streken gå?'], keyb: 'til sola', keyk: 'til fuglebrettet', talk: 'Hvilke fugler har du sett eller hørt i dag?', think: 'Låvesvala og gjøken flyr helt til Afrika, trana til Sør-Europa. En fugl som reiser, heter trekkfugl. En fugl som er her hele året, heter standfugl. Tegn et kryss i kalenderen den dagen dere ser den første trekkfuglen.' },
    antal: { t: 'Hvor mange er vi i dag?', how: 'Tell barna i samlingsstunden. Barnet, eller hele gruppa sammen, fargelegger én figur for hvert barn som er her.', how1: ' Det holder med en strek eller en prikk på figuren.', read: ['Hvor mange er vi i dag? Vi teller sammen.', 'Fargelegg én figur for hvert barn som er her.'], key: 'Like mange fargelagte figurer som barn. Er dere flere enn figurene, tar dere et ark til.', talk: 'Hvem er ikke her i dag? Hvor mange mangler?', think: 'Si hvem som er borte, på en vennlig måte, men ikke hvorfor. Vil noen lære bort tallene på et språk til, teller dere på det språket også. Spør barnet eller familien i ro og mak på forhånd.' },
    vatten: {
      t: 'Alltid en voksen ved vannet', regel: 'Vi sier regelen sammen: Aldri ved vannet uten en voksen.',
      plats: {
        brygga: { p: 's:plbrygga', best: 'brygga', las: 'Dette er brygga. Hvem er klar til å gå ut på den?', ok: { w: 'barnet med redningsvest og en voksen', p: 'c:vu' }, kort: 'Dette er brygga. Hvem er klar?' },
        bat: { p: 's:plbat', best: 'båten', las: 'Dette er båten. Hvem er klar til å være med?', ok: { w: 'barnet og den voksne, begge med redningsvest', p: 'c:vv' }, kort: 'Dette er båten. Hvem er klar?' },
        is: { p: 's:plis', best: 'isen', las: 'Dette er isen. Hvem er klar til å gå dit?', ok: { w: 'barnet med en voksen', p: 'c:wv' }, kort: 'Dette er isen. Hvem er klar?' },
      },
      ensam: [{ w: 'barnet alene med en ball', p: 'c:boll' }, { w: 'barnet alene med ei bøtte', p: 'c:hink' }, { w: 'barnet alene med en bamse', p: 'c:nalle' }],
      vast: { w: 'barnet med redningsvest, men uten voksen', p: 'c:v' }, utan: { w: 'barnet med en voksen, men uten redningsvest', p: 'c:uv' }, vinter: { w: 'barnet alene', p: 'c:w' }, kompis: { w: 'to barn uten voksen', p: 'c:ww' },
      how: { 1: (b) => 'Se på ' + b + ' først. Barnet setter ring rundt den som er klar.', 2: () => 'Se på stedet til venstre. Barnet setter ring rundt den som er klar til å gå dit.', 3: () => 'Se på stedet til venstre og på alle tre bildene i raden. Barnet setter ring rundt den som er klar, og forteller hva de andre mangler.' },
      ringa: ' Sett ring rundt.', key1: { brygga: 'barnet med redningsvest og en voksen tett ved', bat: 'barnet og den voksne, begge med redningsvest' }, key3: 'på brygga og i båten: redningsvest og en voksen; på isen: sammen med en voksen',
      talk: 'Strekk ut armen. Når du meg? Så nær skal en voksen være.', talk3: 'Hva mangler de andre?', think: 'Barn er aldri alene ved vann. Avtal hvem av de voksne som passer på; den personen gjør ikke noe annet og er så nær at hun eller han når barnet med armen. Redningsvesten er på før dere går ut på brygga. På isen går barn bare sammen med en voksen som har sjekket at den er trygg.',
    },
  },
};
