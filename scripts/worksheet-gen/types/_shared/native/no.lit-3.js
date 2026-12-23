/**
 * no.lit-3.js: the Norwegian (bokmål) pages of 83 worksheet types for 3. trinn (Batch no-lit-3, Daily Teaching System, 2026-12-22):
 *   _no-lit-3-sider-a.js  books, understanding, facts, handwriting
 *   _no-lit-3-sider-b.js  nouns, adjectives, verbs, pronouns
 *   _no-lit-3-sider-c.js  spelling, punctuation, sentences
 *   _no-lit-3-sider-d.js  sources, interview, talking and listening, presentations
 *   _no-lit-3-sider-e.js  writing stories, folktales, myths, poems, authors, sayings
 *   _no-lit-3-sider-f.js  comics, theatre, song, writing for a reader, languages in Norway
 * The words, texts and poems stand in data/literacy/no-lit-3-*.js. The gate is qa/verify-no-lit-3.js.
 */
'use strict';
const X = require('../no-lit-1-kit.js');
const SIDER = ['a', 'b', 'c', 'd', 'e', 'f'].map((k) => require('./_no-lit-3-sider-' + k + '.js'));
/** the description of the page (120 to 170 characters) and its short clause */
const SKILL = {
  'G3-676': ["Eleven bruker tittel og baksidetekst til å finne ut hva slags bok det er, og velger ei bok som passer til leseren, og forteller hvorfor.","Bruke baksideteksten når du skal velge ei bok."],
  'G3-269': ["Eleven finner fram i biblioteket ved hjelp av etiketten på bokryggen: etternavn på romaner og tall på faktabøker, og velger noe å låne.","Finne riktig hylle med etternavn og tall."],
  'G3-737': ["Eleven øver på å lese en kort tekst høyt med pauser på riktig sted og med en stemme som passer til den som snakker i teksten.","Ta pauser og bruke stemmen når du leser høyt."],
  'G3-738': ["Eleven leser en fortelling og svarer på spørsmål der svaret enten står rett ut eller må forstås av ledetråder i teksten.","Svare og peke på en ledetråd i fortellingen."],
  'G3-739': ["Eleven følger følelsene til hovedpersonen gjennom en fortelling og finner setningene som viser hva personen føler i hver del.","Finne setninger som viser en følelse."],
  'G3-740': ["Eleven leser en gammel fabel, finner ut hva den vil lære oss, og viser hvilken setning i teksten budskapet bygger på og hvem den passer til.","Finne budskapet i en fabel."],
  'G3-678': ["Eleven forbereder en boksamtale ved å skrive ned noe å like, noe å lure på og noe teksten minner om, og lytter til de andre.","Dele tanker og spørsmål om en fortelling."],
  'G3-741': ["Eleven leser ei bok med kapitler og skriver en kort logg med det viktigste som hendte, en tanke og et spørsmål til boka.","Skrive kort etter hvert kapittel i ei bok."],
  'G3-670': ["Eleven tenker gjennom hva han eller hun vet om et emne, leser en faktatekst og sjekker etterpå hva som var riktig og hva som var nytt.","Tenke over emnet og sjekke etter lesingen."],
  'G3-671': ["Eleven leser en faktatekst med et mål, plukker ut nøkkelordene i hvert avsnitt og bruker dem til å svare på et spørsmål.","Plukke ut de viktigste ordene i en faktatekst."],
  'G3-672': ["Eleven leser en faktatekst med tre avsnitt, finner hovedtanken i hvert av dem og skiller den fra detaljene og fra det som bare er eksempler.","Skille hovedtanken fra detaljene."],
  'G3-003': ["Eleven samler stikkord fra en faktatekst på greinene i et tankekart og bruker kartet til å fortelle om emnet etterpå med egne ord.","Sortere stikkord på greiner og fortelle med dem."],
  'G3-973': ["Eleven møter vanskelige ord i en faktatekst og bruker setningene rundt til å finne ut hva hvert av ordene betyr, før ordboka tas fram.","Finne betydningen av et ord i sammenhengen."],
  'G3-501': ["Eleven leser en faktatekst, finner ut hva som er årsak og hva som er virkning, og binder dem sammen med fordi og derfor.","Forklare hvorfor noe skjer med fordi og derfor."],
  'G3-548': ["Eleven skiller fakta som kan sjekkes, fra meninger som noen har, og finner ut hvilken begrunnelse en mening bygger på, i korte tekster.","Kjenne igjen meninger og sjekke fakta."],
  'G3-782': ["Eleven skriver tekster for hånd med tydelige bokstaver, jevn størrelse og mellomrom mellom ordene, slik at andre kan lese dem.","Skrive tydelig for hånd, med plass mellom ordene."],
  'G3-533': ["Eleven lærer flertall av vanlige substantiv som bytter vokal eller har en egen form, og bruker dem i setninger om det vi ser og eier.","Skrive ord som føtter, hender og bønder."],
  'G3-532': ["Eleven sorterer substantiv etter endingen de får i flertall, og skriver dem riktig med -er, -r, -e eller uten ending i setninger.","Velge riktig ending når det er mer enn én."],
  'G3-452': ["Eleven bøyer adjektiv slik at de passer til substantivet i kjønn og tall, og beskriver ting med flere adjektiv på riktig plass foran substantivet.","Bøye adjektivet etter substantivet."],
  'G3-657': ["Eleven sammenligner med -ere og -est, med mer og mest og med egne former som eldre, bedre og minst, og skriver setninger om dyr, mennesker og ting.","Sammenligne to og tre ting med riktig form."],
  'G3-984': ["Eleven lager adjektiv på -ig og -lig av substantiv, husker den stumme g-en og bruker ordene i setninger om vær, folk og dyr.","Lage ord som modig og fredelig av andre ord."],
  'G3-743': ["Eleven leter etter substantiv, verb, adjektiv og pronomen i en kort tekst og prøver ordene med faste spørsmål som hvem, hva og hvordan.","Kjenne igjen ordklassene i en liten tekst."],
  'G3-742': ["Eleven skriver om det som ikke har hendt ennå, med skal, vil og kommer til å, og skiller mellom en plan og noe vi tror vil skje.","Skrive om planer og om det du tror vil skje."],
  'G3-001': ["Eleven finner ut hvem som eier en ting i setningen, og velger mellom sin, si, sitt, sine, hans og hennes når noen gjør noe med tingen.","Vise i setningen hvem som eier tingen."],
  'G3-002': ["Eleven velger mellom de og dem i setninger ved å bytte ut ordet med vi eller oss og lytte etter hva som passer, og retter en tekst.","Bruke prøven med vi og oss."],
  'G3-759': ["Eleven velger mellom og og å i setninger ved å prøve om neste ord er et verb i grunnform, og retter feil i en tekst med begge ordene.","Finne verbet som skal ha å foran seg."],
  'G3-771': ["Eleven velger mellom ord som høres like ut, men skrives ulikt, ved å tenke på betydningen og finne ord i samme familie av ord.","Skrive ord som godt og gått riktig."],
  'G3-770': ["Eleven øver på vanlige småord som ikke skrives slik de høres ut, med metoden se, dekk til, skriv og sjekk til de sitter godt.","Skrive ord som hvorfor, også og noen riktig."],
  'G3-441': ["Eleven setter sammen to ord til ett, med eller uten e eller s imellom, og ser hva som skjer når et ord deles feil i to når vi skriver.","Skrive sammensatte ord i ett."],
  'G3-772': ["Eleven setter ord i alfabetisk rekkefølge, finner riktig side i ordboka og leser hva ordboka forteller om et ord vi er usikre på.","Finne fram i alfabetet helt til æ, ø og å."],
  'G3-767': ["Eleven deler en tekst i setninger og setter stor forbokstav og punktum, spørsmålstegn eller utropstegn på riktig plass i teksten.","Høre hvor setningen slutter."],
  'G3-768': ["Eleven setter komma mellom ting i en oppramsing, lar være å sette komma foran og, og skriver egne setninger med tre eller flere ting.","Ramse opp flere ting i én setning."],
  'G3-747': ["Eleven gjør en samtale om til replikker med anførselstegn, riktige skilletegn og ulike ord for å si, og leser samtalen høyt med ulike stemmer.","Skrive samtaler med riktige tegn."],
  'G3-769': ["Eleven bruker stor forbokstav i navn på personer og steder og liten forbokstav i dager, måneder, språk og folk slik vi gjør på norsk.","Velge forbokstav i navn, dager og språk."],
  'G3-971': ["Eleven binder setninger sammen med fordi, men og derfor, velger ordet etter meningen og passer på rekkefølgen av ordene.","Vise årsak, følge og motsetning i en setning."],
  'G3-760': ["Eleven leser en faktatekst med tre avsnitt, svarer på spørsmål og viser i hvilket avsnitt svaret står, og bruker svarene i egne setninger.","Finne svar i en tekst og vise hvor de står."],
  'G3-761': ["Eleven finner fram i ei faktabok med innholdsfortegnelsen foran og registeret bak og velger det som passer best til spørsmålet.","Slå opp på riktig side i ei faktabok."],
  'G3-762': ["Eleven lager gode søkeord til et spørsmål, leser en treffliste og velger treffet som faktisk svarer på spørsmålet og er til å stole på.","Velge ut de viktigste ordene i et spørsmål."],
  'G3-763': ["Eleven leser fire korte tekster og finner ut hvem som kan ha skrevet dem, og om de vil selge, fortelle, mene eller more.","Se forskjell på reklame, fakta og meninger."],
  'G3-764': ["Eleven plukker ut stikkord fra hvert avsnitt i en faktatekst og bruker dem til å fortelle eller skrive det viktigste for andre.","Skrive korte notater i stedet for hele setninger."],
  'G3-765': ["Eleven leser av tabeller og søylediagrammer, sammenligner tall og finner ut om svaret står i teksten eller i diagrammet.","Lese av tall i en tabell og et søylediagram."],
  'G3-683': ["Eleven skiller mellom åpne og lukkede spørsmål, gjør lukkede spørsmål åpne og planlegger et intervju med noen eleven er nysgjerrig på.","Lage spørsmål som får andre til å fortelle."],
  'G3-766': ["Eleven gjør stikkord om til en faktatekst med tittel, innledning og avsnitt og bruker egne ord, slik at andre lærer noe nytt.","Bygge opp en faktatekst i avsnitt."],
  'G3-773': ["Eleven sorterer grunner for og mot en påstand, skriver sin egen mening og bruker den i en samtale der andre kan være uenige.","Si hva du mener, og hvorfor."],
  'G3-005': ["Eleven lærer setninger som holder en samtale i gang, forbereder noe å si og deltar i en gruppesamtale der alle slipper til.","Delta i en samtale så alle blir hørt."],
  'G3-774': ["Eleven lytter til en kort fortelling som læreren leser, noterer stikkord og gjenforteller den i riktig rekkefølge for andre.","Huske en fortelling ved hjelp av stikkord."],
  'G3-976': ["Eleven lytter til en faktatekst som læreren leser, og skiller det viktigste fra de små detaljene ved hjelp av korte notater.","Høre hva en tekst mest handler om."],
  'G3-775': ["Eleven følger en veibeskrivelse på et kart med kryss, svinger til høyre og venstre og beskriver selv en vei så andre finner fram.","Forklare en vei trinn for trinn."],
  'G3-776': ["Eleven velger en god åpning, skriver stikkord på kort og finner et bilde eller en ting å vise i presentasjonen for klassen.","Planlegge en kort presentasjon."],
  'G3-777': ["Eleven lærer hva som er en nyttig tilbakemelding, fyller ut et kort for andre og vurderer sin egen presentasjon og velger noe å øve mer på.","Gi en venn ros og råd som hjelper."],
  'G3-778': ["Eleven sier den samme setningen på ulike måter og ser hvordan tonefall og kroppsspråk forandrer meningen av det som blir sagt.","Forstå hva stemmen og kroppen forteller."],
  'G3-744': ["Eleven kjenner igjen fire måter å begynne en fortelling på og skriver egne begynnelser med lyd, replikk, spenning eller sted.","Skrive en første setning som lokker leseren."],
  'G3-745': ["Eleven samler ord for det vi ser, hører, lukter og kjenner, og bruker dem til å beskrive et sted så leseren nesten kan være der selv.","Velge ord som gjør et sted levende."],
  'G3-748': ["Eleven bruker en plan med person, sted, problem og løsning og skriver en fortelling med begynnelse og slutt som henger sammen.","Bygge en fortelling etter en plan."],
  'G3-746': ["Eleven velger tidsord som passer, og skriver om en tekst der nesten alle setninger begynner med så, så leseren kan følge med i det som skjer.","Variere starten på setningene."],
  'G3-004': ["Eleven finner ut hvor en tekst går over til noe nytt, velger overskrift til hvert avsnitt og skriver egne avsnitt med luft imellom.","Vite når det trengs ny linje."],
  'G3-837': ["Eleven leser en fortelling uten slutt, finner problemet og velger eller skriver en slutt som forteller hvordan det gikk.","Avslutte en fortelling på en god måte."],
  'G3-749': ["Eleven bearbeider en tekst med tre verktøy: legge til, stryke og bytte ord, og skriver den på nytt så den blir morsommere å lese.","Se hva som kan bli bedre i en tekst."],
  'G3-750': ["Eleven leser en tekst av en annen elev, sjekker hva den har, og skriver to ting som er bra, og ett ønske på en vennlig og nyttig måte.","Gi en venn gode råd om en tekst."],
  'G3-751': ["Eleven leser et norsk folkeeventyr og finner kjennetegn som tallet tre, trylleri og faste ord i begynnelse og slutt av eventyret.","Kjenne igjen et folkeeventyr."],
  'G3-979': ["Eleven leser korte tekster og skiller mellom eventyr, fabel og sagn ved å se etter snakkende dyr, kjente steder, trylleri og lærdom.","Vite forskjellen på tre slags fortellinger."],
  'G3-752': ["Eleven leser et norsk eventyr og et eventyr fra et annet land og finner ut hva som er likt og hva som er forskjellig i dem.","Se at eventyr reiser fra land til land."],
  'G3-753': ["Eleven velger helt, motstander, sted og tryllegjenstand, planlegger tre prøver og skriver et eget eventyr med en god slutt.","Bruke «tre ganger» i en egen fortelling."],
  'G3-754': ["Eleven leser en gjenfortalt norrøn myte om Tor, Odin eller Loke og finner ut hva myten forklarer om verden slik folk så den før.","Kjenne de viktigste norrøne gudene."],
  'G3-755': ["Eleven leser to korte dikt høyt, finner ord som rimer, og finner ut hva noe blir sammenlignet med så leseren ser det for seg.","Lese dikt og finne bildene i dem."],
  'G3-756': ["Eleven skriver et eget dikt med rimord, som ellevedikt eller med et språklig bilde og et ord som blir gjentatt flere ganger.","Leke med ord i et kort dikt."],
  'G3-757': ["Eleven leser om to kjente norske barnebokforfattere, fyller ut et kort og sammenligner dem ved å finne opplysninger i en tekst.","Bli kjent med to norske forfattere."],
  'G3-970': ["Eleven finner ut hva faste uttrykk som å ha is i magen betyr, og bruker dem der de passer, og oppdager at ordene ikke skal tas bokstavelig.","Forstå uttrykk som ikke betyr det ordene sier."],
  'G3-758': ["Eleven leser en tegneserie, skiller mellom snakkeboble, tankeboble og lydord og tegner egne ruter som passer til teksten.","Lese ord og bilde i sammenheng."],
  'G3-266': ["Eleven leser en fabel, planlegger rutene og gjør fortellingen om til en tegneserie med bobler som viser hva figurene sier og tenker.","Fortelle en fabel med bilder og bobler."],
  'G3-783': ["Eleven velger ut korte fakta, planlegger hvor overskrift, bilde og tekst skal stå, og lager en plakat som kan leses på avstand.","Få fram det viktigste med få ord."],
  'G3-688': ["Eleven leser en fortelling og viser den i frosne bilder der kroppen og ansiktet forteller hva personene føler uten å si et ord.","Vise følelser uten å snakke."],
  'G3-689': ["Eleven leser et lite skuespill sammen med andre, planlegger rollen sin og spiller med stemme og kropp for andre i klassen.","Lese en rolle så andre tror på den."],
  'G3-687': ["Eleven øver på å lese et kort stykke høyt med pauser og innlevelse, velger et eget stykke og leser det for andre med glede.","Lese høyt så andre får lyst til å lytte."],
  'G3-779': ["Eleven leser en invitasjon, finner ut hva den må ha med, og skriver et eget brev eller en egen invitasjon til noen eleven kjenner.","Skrive hilsen, innhold og avslutning."],
  'G3-704': ["Eleven sorterer setninger etter mottaker og skriver om den samme saken til en venn og til en voksen, med ord som passer til hver av dem.","Velge ord etter hvem som skal lese."],
  'G3-780': ["Eleven skiller mellom handling og mening i en anmeldelse og skriver om ei bok han eller hun har lest, slik at andre får lyst til å lese den.","Fortelle andre om ei bok uten å røpe slutten."],
  'G3-694': ["Eleven finner mening, grunner og forslag i et kort leserinnlegg og skriver et eget innlegg om noe som kan bli bedre på skolen.","Begrunne en mening skriftlig."],
  'G3-781': ["Eleven lærer hvilke taster som trengs, retter mellomrom og tegn og redigerer en tekst på datamaskin før den lagres og leses av andre.","Skrive, rette og lagre en tekst digitalt."],
  'G3-784': ["Eleven vurderer om korte meldinger er tydelige, kan misforstås eller sårer, og skriver dem om så de som leser, blir glade og forstår.","Skrive vennlig og tydelig til andre."],
  'G3-816': ["Eleven finner ut hvordan en kort melding kan forstås på to måter, og skriver den så den ikke kan misforstås av den som får den.","Tenke seg hvordan leseren forstår en melding."],
  'G3-262': ["Eleven møter dialektord fra ulike deler av Norge, skriver dem på bokmål og samler ord fra sin egen familie eller fra hjemstedet.","Vite at alle dialekter er like gode."],
  'G3-986': ["Eleven sammenligner ord på norsk, engelsk, tysk, spansk, polsk, tyrkisk og somali og ser hvilke som ligner på hverandre.","Oppdage at noen språk er i slekt."],
};
// these four name no onlyLocales, so the loader counts Norwegian as printed; the lesson of 3. trinn needs a page with Norwegian rules and texts
const REPLACES = new Set(['G3-501', 'G3-548', 'G3-533', 'G3-532']);
// the types whose own Norwegian page stands in types/g3 (G3-151 to G3-163) are not listed here
const OWN = new Set(require('../no-lit-3-new.js').IDS);
const skill = (full, short) => (spec) => ({ skillSentence: { ...(spec.skillSentence || {}), no: { full, short } }, ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), no: '8-10' } });
const entry = (id, build) => [id, { build, ...(REPLACES.has(id) ? { replaces: true } : {}), verify: X.verifyAll, levelSetWords: X.levelSetWords, chain: skill(...SKILL[id]) }];
module.exports = Object.fromEntries(SIDER.flatMap((M) => Object.keys(M.PAGES).filter((id) => !OWN.has(id)).map((id) => entry(id, (args, ctx) => M.build(id, args, ctx)))));
