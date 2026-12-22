/**
 * no.lit-2.js: the Norwegian (bokmål) pages of 58 worksheet types for 2. trinn (Batch no-lit-2, Daily Teaching System, 2026-12-22):
 *   _no-lit-2-sider-a.js  reading strategies, understanding, the library
 *   _no-lit-2-sider-b.js  long and short vowels, double consonants, sentences
 *   _no-lit-2-sider-c.js  writing stories, silent letters
 *   _no-lit-2-sider-d.js  talking and listening, word forms, words
 *   _no-lit-2-sider-e.js  the sj and the kj sound, poems, speech and writing
 *   _no-lit-2-sider-f.js  facts, instructions, letters, posters, copying
 * The words, texts and poems stand in data/literacy/no-lit-2-*.js. The gate is qa/verify-no-lit-2.js.
 */
'use strict';
const X = require('../no-lit-1-kit.js');
const SIDER = ['a', 'b', 'c', 'd', 'e', 'f'].map((k) => require('./_no-lit-2-sider-' + k + '.js'));
/** the description of the page (120 to 170 characters) and its short clause */
const SKILL = {
  'G2-710': ["Eleven leser ord som hører sammen, i én bue, leser teksten flere ganger og hører hvordan lesingen flyter bedre for hver gang.", "Lese ordgrupper sammen med god flyt."],
  'G2-711': ["Eleven leser begynnelsen av en fortelling, bruker spor i teksten til å tenke ut hva som skal skje, og sammenligner med slutten.", "Bruke spor i teksten og tenke ut hva som skjer."],
  'G2-712': ["Eleven møter ukjente ord i en tekst og finner ut hva hvert av dem betyr, ved å lese setningene rundt og se etter en forklaring.", "Finne ut hva et ukjent ord betyr."],
  'G2-713': ["Eleven leser en beskrivelse, legger merke til ord for farge, størrelse og sted og tegner det bildet teksten lager i hodet.", "Lage bilder i hodet av det du leser."],
  'G2-714': ["Eleven svarer på spørsmål der svaret står i teksten, og på spørsmål der leseren må tenke seg til svaret ut fra det som står.", "Finne svar på linja og mellom linjene."],
  'G2-715': ["Eleven leser en kort fortelling, finner ut hva som skjer først, så og til slutt, og gjenforteller det viktigste med få setninger.", "Gjenfortelle det viktigste i en fortelling."],
  'G2-654': ["To elever leser en tekst for hverandre, bytter roller, lytter mens den andre leser, og snakker sammen om det de har lest.", "Lese sammen med en venn og lytte til hverandre."],
  'G2-703': ["Eleven sier ord som tak og takk, hører om vokalen er lang eller kort, og merker den med strek for lang og prikk for kort.", "Høre forskjell på lang og kort vokal."],
  'G2-704': ["Eleven bruker regelen om at det ofte kommer to like konsonanter etter en kort vokal, og velger mellom én og to når den skriver.", "Skrive dobbel konsonant etter kort vokal."],
  'G2-705': ["Eleven leser og skriver ord som hest, melk og vind, der den korte vokalen står foran to ulike konsonanter og ingen dobles.", "Skrive ord med to ulike konsonanter."],
  'G2-706': ["Eleven leser ordpar der bare lengden på vokalen skiller dem, som tak og takk, og velger det ordet som passer i setningen.", "Skille ordpar som tak og takk."],
  'G2-707': ["Eleven hører om vokalen foran k-lyden er lang eller kort, og skriver k i ord som kake og tak, men kk i ord som takk og sekk.", "Velge mellom k og kk."],
  'G2-708': ["Eleven lærer at m ikke dobles sist i et ord selv om vokalen er kort, men at vi skriver mm når ordet blir lengre: rom, rommet.", "Skrive m og mm: rom, rommet."],
  'G2-709': ["Læreren leser ord og setninger høyt. Eleven hører om vokalen er lang eller kort, skriver det den hører, og retter med fasiten etterpå.", "Skrive ord med lang og kort vokal etter diktat."],
  'G2-725': ["Eleven leser setninger, hører hva stemmen gjør, og setter punktum, spørsmålstegn eller utropstegn der setningen slutter.", "Sette riktig tegn til slutt i setningen."],
  'G2-726': ["Eleven bruker stor bokstav i navn på personer og steder, og liten bokstav i ukedager, måneder og språk slik vi gjør på norsk.", "Bruke stor bokstav i navn."],
  'G1-594': ["Eleven binder sammen to korte setninger med og, men, for eller så, og ser at bindeordet viser hvordan setningene hører sammen.", "Binde setninger sammen med og, men, for og så."],
  'G2-892': ["Eleven gjør en kort setning lengre ved å fortelle hvor, når eller hvordan, og flytter på ordene så setningen begynner på en ny måte.", "Gjøre en setning lengre."],
  'G2-719': ["Eleven oppdager at k, g og sk får en ny lyd foran i og y, som i kino, gi og ski, og sorterer ord etter hvordan de høres ut.", "Lese og skrive k, g og sk foran i og y."],
  'G2-720': ["Eleven skriver ord der sj-lyden staves på tre måter: sj som i sjokolade, skj som i skje og sk foran i og y som i ski og sky.", "Skrive ord med sj, skj og sk."],
  'G2-721': ["Eleven skriver ord der kj-lyden staves på tre måter: kj som i kjole, k foran i og y som i kylling og tj som i tjue og tjern.", "Skrive ord med kj, k og tj."],
  'G2-723': ["Eleven ser på bokstavene først i ordet, sorterer kj-ord og sj-ord og velger riktig i par som kinn og skinn eller kyss og skyss.", "Skille mellom kj-ord og sj-ord i skrift."],
  'G2-889': ["Eleven leser to korte utgaver av det samme eventyret og finner hva som er likt og hva som er fortalt på en helt annen måte.", "Sammenligne to utgaver av et eventyr."],
  'G2-982': ["Eleven leser replikker fra kjente eventyr, finner ut hvem som snakker, og viser hvem det er, med stemme, kropp og bevegelse.", "Spille en figur med stemme og kropp."],
  'G2-663': ["Eleven finner fram blant bøkene på biblioteket, vet at fortellinger står etter forfatterens etternavn, og velger selv en bok å låne.", "Finne fram og velge bok på biblioteket."],
  'G2-665': ["Eleven fører en leselogg, en liten dagbok om lesingen: hvilken bok det er, hva som hendte i den, og hva eleven synes om det.", "Skrive litt om bøkene du leser."],
  'G2-733': ["Eleven kjenner igjen de tre delene i en fortelling, velger en slutt som passer, og planlegger og skriver en egen fortelling.", "Bruke begynnelse, hendelse og slutt."],
  'G2-734': ["Eleven finner ut hva en setning sier om hvordan noen ser ut og hvordan de er, og beskriver en figur så andre ser den for seg.", "Beskrive en person i en fortelling."],
  'G2-735': ["Eleven planlegger en fortelling med fire spørsmål: hvem er med, hvor er de, hva er problemet, og hvordan løser de det til slutt?", "Planlegge en fortelling med stikkord."],
  'G2-736': ["Eleven skriver en fortelling til et bilde og bruker ord som først, så, plutselig og til slutt for å vise i hvilken rekkefølge ting skjer.", "Skrive en fortelling i riktig rekkefølge."],
  'G2-737': ["Eleven leser en tekst på nytt, retter store bokstaver, punktum og ord som mangler, og hører hva en venn forstår og lurer på.", "Lese over og forbedre en tekst."],
  'G2-722': ["Eleven hører j-lyden først i ord som jakke, gjøre, hjul og geit, og skriver den på riktig måte: med j, gj, hj eller bare g.", "Skrive ord med j, gj, hj og g."],
  'G2-872': ["Eleven leser og skriver ord der vi ikke hører d-en, som land, hånd og rød, og finner det korte ordet igjen i lengre ord.", "Lese og skrive ord med stum d."],
  'G2-921': ["Eleven øver på småord vi skriver ofte. Noen skrives ikke slik de høres ut, som hvorfor og også, og andre er lette å blande, som noe og noen.", "Skrive vanlige småord riktig."],
  'G2-727': ["Eleven øver på å si hva den mener og hvorfor, å bygge videre på det andre sier, og å spørre når det er noe den ikke forstår.", "Snakke sammen og bygge videre på andre."],
  'G2-728': ["Eleven finner hvem, hvor, når, hva som skjedde, og hvordan det gikk i en liten nyhet, og forteller en egen med stikkord.", "Fortelle en nyhet så andre forstår den."],
  'G2-730': ["Eleven ordner fakta om et dyr på fire kort, skriver korte stikkord og øver på å fortelle for andre uten å lese opp alt som står der.", "Fortelle om et dyr med stikkord."],
  'G2-731': ["Eleven lytter til en som forteller, og gir en kommentar som hjelper: noe den likte, noe den lærte, eller noe den lurer på.", "Lytte og gi en vennlig kommentar."],
  'G2-732': ["Eleven lytter til en beskrivelse og tegner det den hører, og forklarer et bilde så tydelig at en annen kan tegne det samme.", "Lytte nøye og forklare tydelig."],
  'G2-659': ["Eleven øver på å be om hjelp, låne noe og si takk med ord som er både vennlige og tydelige, og spiller små samtaler med en venn.", "Spørre vennlig og tydelig."],
  'G2-717': ["Eleven velger mellom en og et foran ordet og gir det riktig slutt når det peker på akkurat den ene, som i katten, boka og huset.", "Bøye ord som katt, bok og hus."],
  'G2-718': ["Eleven sammenligner ting med ord som rask, raskere og raskest, og lærer ordene som forandrer seg mer, som liten, mindre og minst.", "Sammenligne med ord som stor, større og størst."],
  'G2-001': ["Eleven setter to ord sammen til ett, som husbåt, og oppdager at lekebil og leke bil betyr to helt forskjellige ting på norsk.", "Skrive sammensatte ord i ett."],
  'G2-724': ["Eleven leser ord som ser like ut, men betyr to ting, som tre og vår, og bruker setningen til å finne ut hvilken betydning som er riktig.", "Finne riktig betydning av ord som tre og vår."],
  'G2-768': ["Eleven leser et dikt høyt, klapper takten, finner ord som rimer, og legger merke til en linje som kommer igjen i hvert vers.", "Høre rim, takt og gjentakelse i et dikt."],
  'G2-674': ["Eleven bruker ordene vers, linje og rim om et dikt på to vers, finner rimordene og svarer på spørsmål om det som skjer i diktet.", "Bruke ordene vers, linje og rim."],
  'G2-675': ["Eleven lærer et kort dikt utenat steg for steg: leser det flere ganger, dekker det til, bruker bilder og sier det for andre.", "Lære et kort dikt utenat."],
  'G2-729': ["Eleven oppdager at mange ord høres ut på en måte og skrives på en annen, som jæi og jeg, og skriver setninger med vanlig skrift.", "Se forskjell på tale og skrift."],
  'G2-738': ["Eleven finner fram i en faktabok med innhold, overskrift, bildetekst og register, og leser en side om dyr og planter i fjæra.", "Finne fram i en faktabok."],
  'G1-890': ["Eleven kjenner igjen overskrift, lenke, bildetekst, film og søkefelt på en nettside, og vet hva den kan trykke på for å finne mer.", "Kjenne delene på en nettside."],
  'G2-739': ["Eleven ordner fakta om et dyr i avsnitt, gir hvert avsnitt en overskrift og skriver en egen faktatekst med tittel og bildetekst.", "Skrive en faktatekst i avsnitt."],
  'G2-740': ["Eleven leser en oppskrift med fire steg, setter bilder og setninger i riktig rekkefølge og gjør det som står: et papirfly eller karse.", "Lese og følge en oppskrift."],
  'G2-741': ["Eleven skriver en oppskrift med korte steg, bruker verb som rør, klipp og brett og viser rekkefølgen med først, så og til slutt.", "Skrive en oppskrift steg for steg."],
  'G2-672': ["Eleven leser og skriver en invitasjon som alle i klassen får, og passer på at den sier hva, hvem, når, hvor og når de må svare.", "Skrive en invitasjon der alt viktig er med."],
  'G2-673': ["Eleven leser et brev, svarer på det og skriver et eget med hilsen først og navn sist, og skriver navn og adresse på en norsk konvolutt.", "Skrive et brev og fylle ut konvolutten."],
  'G2-661': ["Eleven planlegger en plakat om et dyr som lever i Norge, med kort overskrift, bilde med navnelapp og stikkord i fire felt.", "Planlegge en plakat om et dyr."],
  'G2-716': ["Eleven finner tittel, forfatter og illustratør på forsiden, vet hva de to gjør, og fyller ut et kort om en bok den har lånt.", "Finne hvem som har skrevet og tegnet boka."],
  'G2-642': ["Eleven skriver av i fem steg: les, husk, dekk til, skriv og sammenlign, og øver på ord med dobbel konsonant og stumme bokstaver.", "Skrive av ord og setninger uten feil."],
};
// G1-594 names no onlyLocales, so the loader counts Norwegian as printed, but it has no Norwegian words and its build refuses it:
// no Norwegian page of it was ever built or published. replaces: true only says that this page is the Norwegian one.
const REPLACES = new Set(['G1-594']);
// the types whose own Norwegian page stands in types/g2 (G2-176 to G2-183) are not listed here
const OWN = new Set(require('../no-lit-2-new.js').IDS);
// every page of the batch is a 2. trinn page, also where the type carries another grade's number
const skill = (id, full, short) => (spec) => ({ skillSentence: { ...(spec.skillSentence || {}), no: { full, short } }, ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), no: '7-9' } });
const entry = (id, build) => [id, { build, ...(REPLACES.has(id) ? { replaces: true } : {}), verify: X.verifyAll, levelSetWords: X.levelSetWords, chain: skill(id, ...SKILL[id]) }];
const desc = (id, full, short) => [id, { chain: (spec) => ({ skillSentence: { ...(spec.skillSentence || {}), no: { full, short } } }) }];
module.exports = {
  // these two print their Norwegian page themselves; only the Norwegian description was missing
  ...Object.fromEntries([desc('G1-522', "Eleven sier navnet på bildet, velger en eller et og hører at ordet får en ny slutt når vi peker på det: en bil, bilen; et hus, huset.", "Velge en eller et foran ordet.")]),
  ...Object.fromEntries([desc('G2-486', "Eleven bruker stor og stort riktig foran et substantiv, en stor bil og et stort hus, og hører at adjektivet følger ordet det beskriver.", "Bruke stor og stort riktig.")]),
  ...Object.fromEntries(SIDER.flatMap((M) => Object.keys(M.PAGES).filter((id) => !OWN.has(id)).map((id) => entry(id, (args, ctx) => M.build(id, args, ctx))))),
};
