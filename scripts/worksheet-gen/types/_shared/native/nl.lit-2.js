/** nl.lit-2.js: the Dutch pages of 43 groep 4 types that exist in other languages (Batch nl-lit-2, Daily Teaching System, 2026-12-22).
 *  Only the task and the drawing idea are shared; words, texts and rules are Dutch. Pages: _nl-lit-2-pages-a.js, _nl-lit-2-pages-b.js. */
'use strict';
const X = require('../nl-lit-1-kit.js');
const A = require('./_nl-lit-2-pages-a.js');
const B = require('./_nl-lit-2-pages-b.js');
// skill sentences: [full, short]
const SKILL = {
  'G2-655': ["Niet gehoord, een onbekend woord of een stap gemist? Het kind kiest de vraag die helpt en leert zo dat vragen stellen heel gewoon is.", "Een vraag stellen die helpt als je iets niet snapt."],
  'G2-656': ["Eerst de vraag lezen, dan pas luisteren: het kind luistert twee keer naar een korte tekst en zoekt daarin precies wat het wil weten.", "Gericht luisteren naar een korte tekst."],
  'G2-657': ["Voorzitter, tijdbewaker, materiaalbaas of verslaggever: met een eigen rol doet elk kind mee. Het kind leert wat bij welke rol hoort en probeert er een uit.", "Een rol in een groepje kennen en uitvoeren."],
  'G2-659': ["“Geef die schaar!” of “Mag ik de schaar, alsjeblieft?” Het kind hoort het verschil, kiest de vriendelijke zin en maakt er zelf een.", "Iets vriendelijk vragen met alsjeblieft of alstublieft."],
  'G2-927': ["Hoe maak je een tosti en hoe plak je een band? Het kind zet de stappen op volgorde en legt ze uit met eerst, dan, daarna en tot slot.", "Stap voor stap iets uitleggen."],
  'G2-642': ["Lezen, onthouden, afdekken, schrijven en nakijken: met vijf vaste stappen schrijft het kind woorden en zinnen zonder fouten over.", "Woorden en zinnen goed overschrijven."],
  'G2-638': ["Vertelt de zin iets, vraagt hij iets of roept hij iets uit? Het kind leest hardop, hoort het verschil en zet een punt, vraagteken of uitroepteken.", "Het goede teken aan het eind van een zin zetten."],
  'G1-594': ["En, maar, want en dus plakken twee zinnen aan elkaar. Het kind kiest het woord dat past en maakt daarna zelf zinnen af met een goede reden of gevolg.", "Zinnen verbinden met en, maar, want en dus."],
  'G2-639': ["De fiets, het boek, een boek: het kind kiest het goede lidwoord, merkt dat kleine woorden altijd het krijgen en gebruikt ze in korte zinnen.", "De, het en een goed gebruiken."],
  'G2-922': ["Een verhaal, een tekst met weetjes of een stappenplan? Het kind kijkt eerst naar titel en plaatje, voorspelt de inhoud en gaat daarna lezen.", "Voor het lezen zien wat voor tekst het is."],
  'G2-713': ["Wie leest, ziet een film in zijn hoofd. Het kind zoekt de woorden voor kleur, grootte en plek in de tekst en tekent precies wat er staat.", "Bij het lezen een beeld maken en dat tekenen."],
  'G2-674': ["Wat is een strofe, wat is een regel en welke woorden rijmen? Het kind onderzoekt een gedicht en schrijft er daarna zelf regels bij.", "Strofe, regel en rijm in een gedicht vinden."],
  'G2-675': ["Lezen, zeggen met gebaren, zeggen met de eerste woorden en dan helemaal uit je hoofd: zo leert het kind stap voor stap een gedicht.", "Een gedicht stap voor stap uit het hoofd leren."],
  'G2-653': ["Een zin stopt niet altijd aan het eind van de regel. Het kind zet boogjes, leest woordgroepjes in één keer en rust pas bij de punt.", "Doorlezen over het eind van de regel."],
  'G2-654': ["Twee kinderen lezen samen een korte tekst: de een leest, de ander wijst mee en helpt. Zonder haast en zonder klok, tot het steeds makkelijker gaat.", "Samen lezen en elkaar helpen."],
  'G2-930': ["Plons, krak, tiktak: het kind zoekt geluidswoorden in korte zinnen, kiest hoe hard of zacht je ze leest en zet strepen voor een pauze.", "Een tekst voorbereiden om voor te lezen."],
  'G2-640': ["De kleine letters in het verbonden schrift, per familie geoefend: het kind trekt ze over, schrijft ze zelf en maakt er woorden mee.", "De kleine schrijfletters aan elkaar schrijven."],
  'G2-929': ["Het kind probeert potlood, balpen, vulpen en stift en kijkt daarna naar grootte, helling, ruimte en lijn. Zo wordt het handschrift goed leesbaar.", "Een pen kiezen en je handschrift nakijken."],
  'G2-643': ["Je hoort een t in hond, maar honden heeft een d. Het kind maakt een woord langer, hoort de goede letter en schrijft beide woorden op.", "Een woord langer maken om d of t te horen."],
  'G2-920': ["Trein, blauw, altijd: zulke woorden moet je onthouden. Het kind sorteert, schrijft over in vaste stappen en oefent met een maatje.", "Weetwoorden onthouden en oefenen met een maatje."],
  'G2-650': ["Luisteren, klankgroep, langer maken of onthouden? Het kind kiest bij elk woord wat helpt en vertelt aan een maatje hoe het heeft nagedacht.", "Uitleggen waarom je een woord zo schrijft."],
  'G2-891': ["Sleutel, ladder, molen: de laatste e klinkt als een u, en de n hoor je vaak niet. Het kind verdeelt het woord en schrijft het eind goed op.", "Woorden op el, er en en schrijven."],
  'G2-660': ["Kopjes vertellen waar iets staat. Het kind leest een tekst met weetjes over een dier, zoekt het goede stuk op en vindt daar het antwoord.", "Met kopjes het antwoord in een tekst vinden."],
  'G2-923': ["De zin erna, het plaatje of het woord in stukjes: het kind ontdekt wat een moeilijk woord betekent zonder het op te zoeken.", "De betekenis van een moeilijk woord vinden."],
  'G2-925': ["Een encyclopedie, een boek over één dier, een website of een poster: het kind kiest waar het een antwoord zoekt en vindt het daar ook echt.", "Kiezen waar je een antwoord opzoekt."],
  'G2-741': ["Titel, spullen, stappen: het kind schrijft een stappenplan dat een ander kind echt kan volgen, met zinnen als knip, plak en laat drogen.", "Een stappenplan schrijven met een titel, spullen en stappen."],
  'G2-662': ["Op een spiekkaartje staan geen hele zinnen, maar steekwoorden. Het kind maakt kaartjes over een dier en vertelt daarmee zonder voor te lezen.", "Met steekwoorden over een dier vertellen."],
  'G2-651': ["Hamer, zaag en tang zijn gereedschap. Het kind ziet wat bij elkaar hoort, streept weg wat niet past en geeft de groep een naam.", "Woorden groeperen met een verzamelwoord."],
  'G2-652': ["Een kraan geeft water, maar tilt ook balken. Het kind ontdekt woorden met twee betekenissen en laat in een zin zien welke bedoeld wordt.", "Woorden met twee betekenissen herkennen."],
  'G2-663': ["Prentenboeken, eerste lezers, leesboeken, informatieboeken en strips: het kind leest wat iemand zoekt en vindt de goede kast in de bieb.", "De weg vinden in de bibliotheek."],
  'G2-664': ["Wie schreef het boek, wie maakte de tekeningen en over wie gaat het? Het kind bekijkt een voorbeeld en vult daarna een kaart in over een eigen boek.", "Titel, schrijver, tekenaar en hoofdpersoon noemen."],
  'G2-665': ["Datum, titel, bladzijden en een duim: in een leeslogboek houdt het kind bij wat het leest en wat het ervan vindt, zonder wedstrijd.", "Bijhouden wat je leest en wat je ervan vindt."],
  'G2-666': ["Er was eens en zij leefden nog lang en gelukkig: het kind leest korte sprookjes en ontdekt toverdingen, pratende dieren en het getal drie.", "Kenmerken van een sprookje herkennen."],
  'G2-889': ["Hetzelfde sprookje, twee keer anders verteld. Het kind leest beide verhalen en zoekt uit wat in allebei staat en wat maar in één van de twee.", "Twee versies van een sprookje vergelijken."],
  'G2-668': ["Leuk, saai of spannend? Het kind geeft sterren aan een verhaal, schrijft een mening met omdat en kijkt of het zichzelf in de hoofdpersoon herkent.", "Een mening over een verhaal geven met een reden."],
  'G2-412': ["Krullen en een bril kun je zien, maar koppig of behulpzaam merk je aan wat iemand doet. Het kind leest een verhaal en zoekt het bewijs.", "Uiterlijk en karakter van een hoofdpersoon beschrijven."],
  'G2-714': ["Sommige antwoorden staan in de tekst, andere moet je zelf bedenken met een aanwijzing. Het kind leest een verhaal en leert het verschil zien.", "Zoekvragen en denkvragen beantwoorden."],
  'G2-715': ["Een heel verhaal in drie zinnen: het kind zoekt wie erin voorkomt, waar het is, wat er gebeurt en hoe het afloopt, en laat de rest weg.", "Een verhaal kort navertellen."],
  'G2-669': ["Eerst een plan met steekwoorden voor begin, midden en slot, dan pas schrijven. Zo vertelt het kind helder over iets wat echt gebeurd is.", "Een eigen verhaal plannen en schrijven."],
  'G2-888': ["Het midden van het verhaal is er al. Het kind zoekt het begin en het slot die daarbij passen en schrijft daarna zelf hoe het afloopt.", "Een begin en een slot bij een verhaal kiezen."],
  'G2-670': ["En toen, en toen, en toen: wie zijn tekst hardop leest, hoort wat beter kan. Het kind vult een vergeten woord in en kiest een nieuw begin van de zin.", "Een tekst hardop lezen en verbeteren."],
  'G2-672': ["Wat, wanneer, hoe laat, waar en van wie: het kind leest een uitnodiging, ziet wat er niet mag ontbreken en schrijft er zelf een.", "Een uitnodiging schrijven waar alles in staat."],
  'G2-673': ["Plaats en datum, aanhef, bericht, groet en naam: het kind ontdekt de delen van een brief, schrijft er zelf een en zet het adres op de envelop.", "Een brief schrijven met alle delen erin."],
};
const REPLACES = new Set(['G1-594']);
const entry = (id, build) => [id, { build, ...(REPLACES.has(id) ? { replaces: true } : {}), verify: X.verifyAll, levelSetWords: X.levelSetWords, chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), nl: '7-9' }, skillSentence: { ...(spec.skillSentence || {}), nl: { full: SKILL[id][0], short: SKILL[id][1] } } }) }];
module.exports = Object.fromEntries([...Object.keys(A.PAGES).map((id) => entry(id, (args, ctx) => A.build(id, args, ctx))), ...Object.keys(B.PAGES).map((id) => entry(id, (args, ctx) => B.build(id, args, ctx)))]);
