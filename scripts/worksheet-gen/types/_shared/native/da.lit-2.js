/**
 * da.lit-2.js: the Danish pages of 80 worksheet types for dansk in 2. klasse and the Danish catalogue pages of six workshop types
 * (Batch da-lit-2, Daily Teaching System, 2026-12-28). Written in Danish, no text is translated:
 *   _da-lit-2-sider-a.js    reading strategies, reading together, two versions of a tale, playing a part, the library, the reading log
 *   _da-lit-2-sider-b.js    long and short vowels, one or two consonants, sentence marks, capitals, joining and growing sentences
 *   _da-lit-2-sider-c.js    writing a story, hv, hj, silent d and g, one sound in several spellings, frequent words, sentence dictation
 *   _da-lit-2-sider-d.js    talking and listening, nouns and adjectives, compounds, two meanings
 *   _da-lit-2-sider-e.js    the sj sound, poems, talk and writing, dialects, Swedish words
 *   _da-lit-2-sider-f.js    fact books, a web page, recipes, invitation, letter, poster, who made the book, copying
 *   _da-lit-2-sider-g.js    fairy tales, tongue twisters, short message, keyboard, film, digital story, rules of a game
 *   _da-lit-2-sider-h.js    reading three times, reading marks, handwriting, practice words, fair copy, my goal, Norwegian, spelling, plurals
 *   _da-lit-2-sider-i.js    the workshop types (catalogue pages only; a maker keeps its own page)
 * Every word a child reads alone is readable at the trin of its lesson or stands in the frame »Læs disse sammen først«:
 * qa/verify-da-lit-2.js proves it.
 */
'use strict';
const X = require('./_da-lit-2-kit.js');
const SIDER = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map((f) => require('./_da-lit-2-sider-' + f + '.js'));
const HJEM = require('./_da-lit-2-sider-i.js');
/** the description of the page (120 to 170 characters) and its short clause */
const SKILL = {
  'G2-710': ["Eleven læser en kort tekst i små bidder af ord, der hører sammen, tegner buer under dem og læser den samme tekst flere gange.", "Læse en tekst i små bidder af ord, der hører sammen."],
  'G2-711': ["Eleven læser begyndelsen af en historie, bruger spor i teksten til at forudsige, hvad der sker, og læser videre for at se, om det passer.", "Forudsige, hvad der sker, og læse videre for at tjekke."],
  'G2-712': ["Eleven stopper op ved svære ord, leder efter en forklaring i den samme tekst og finder på den måde ud af, hvad ordene betyder.", "Finde ud af svære ord med hjælp fra teksten."],
  'G2-713': ["Eleven læser en beskrivelse, lægger mærke til ord for farve, størrelse og sted og tegner eller fortæller det billede, der kommer frem i hovedet.", "Se et billede i hovedet, mens man læser."],
  'G2-714': ["Eleven svarer på spørgsmål til en kort tekst og skelner mellem svar, der står direkte på en linje, og svar, man må tænke sig til.", "Finde svar på linjen og mellem linjerne."],
  'G2-715': ["Eleven læser en kort historie, finder det vigtigste i begyndelsen, midten og slutningen og fortæller historien igen med få sætninger.", "Finde det vigtigste og fortælle det med få sætninger."],
  'G2-654': ["Eleven læser en kort tekst sammen med en makker, skiftes til at læse og lytte og taler bagefter om, hvad teksten handler om.", "Læse på skift med en makker og tale om teksten."],
  'G2-703': ["Eleven hører, om den første vokal i et ord er lang eller kort, sætter det rigtige tegn og lægger mærke til konsonanterne bagefter.", "Høre og læse forskel på lang og kort vokal."],
  'G2-704': ["Eleven hører den korte vokal midt i ordet, skriver to ens konsonanter efter den og ser, at der kun er én, når vokalen er lang.", "Skrive to ens konsonanter efter en kort vokal."],
  'G2-705': ["Eleven staver ord, hvor der efter en kort vokal kommer to forskellige konsonanter, og skelner dem fra ord med to ens konsonanter.", "Skrive to forskellige konsonanter efter en kort vokal."],
  'G2-706': ["Eleven læser par af ord, der kun adskiller sig ved en lang eller kort vokal, hører forskellen og bruger det ord, der passer i sætningen.", "Læse og skrive ordpar med lang og kort vokal."],
  'G2-708': ["Eleven ser, at mange korte ord får to ens konsonanter, når de bliver længere, som bus og bussen, og skriver begge former i sætninger.", "Skrive ord, der får to konsonanter, når de vokser."],
  'G2-709': ["Eleven lytter til ord med lang og kort vokal, skriver dem med én eller to konsonanter, retter selv og vælger ord, der skal øves mere.", "Skrive ord med lang og kort vokal efter diktat."],
  'G2-725': ["Eleven læser sætninger, hører, om nogen fortæller, spørger eller råber, og sætter punktum, spørgsmålstegn eller udråbstegn.", "Sætte det rigtige tegn sidst i sætningen."],
  'G2-726': ["Eleven skriver stort begyndelsesbogstav i navne på mennesker, dyr, byer og lande og ser, at ugedage, måneder og sprog skrives med småt.", "Skrive stort begyndelsesbogstav i navne."],
  'G1-594': ["Eleven binder to korte sætninger sammen til én med og, men, for eller så, sætter komma foran og hører, hvordan ordet ændrer meningen.", "Binde to sætninger sammen med et bindeord."],
  'G2-892': ["Eleven gør en kort sætning længere ved at fortælle hvor, hvornår og hvordan og ser, hvad der sker med ordene, når tiden står først.", "Bygge en kort sætning ud og flytte om på ordene."],
  'G2-176': ["Eleven læser og skriver ord, der begynder med hv, husker det h, man ikke hører, og bruger spørgeordene i små spørgsmål og svar.", "Læse og skrive ord med hv og bruge spørgeord."],
  'G2-722': ["Eleven læser og skriver ord, der begynder med j eller hj, hører, at lyden er den samme, og husker, hvilke ord der har et stumt h.", "Læse og skrive ord, der begynder med j og hj."],
  'G2-872': ["Eleven læser og skriver ord med nd, ld og rd, hvor man ikke hører d, og finder de samme ord igen, når de er en del af et længere ord.", "Læse og skrive ord med et d, man ikke hører."],
  'G2-177': ["Eleven læser og skriver ord, hvor g ikke høres midt i ordet eller sidst, lærer endelsen -ig og husker det stumme t i det.", "Læse og skrive ord med et stumt g, også i -ig."],
  'G2-180': ["Eleven hører sætninger med stumme bogstaver, skriver dem, retter selv med facit og vælger de ord, der skal øves til næste gang.", "Skrive sætninger efter diktat og rette dem selv."],
  'G2-178': ["Eleven hører den samme lyd i ord, der staves med ej, eg og ig, sorterer ordene og øver sig i at huske, hvordan hvert ord skrives.", "Læse og skrive ord, hvor lyden »aj« staves på flere måder."],
  'G1-702': ["Eleven læser og skriver ord med øj, øg, av, ov og og, hvor stavemåden ikke kan høres, og bruger rim og sætninger til at huske dem.", "Læse og skrive ord med øj, øg, av, ov og og."],
  'G2-179': ["Eleven hører, at en kort å-lyd tit skrives med o og en lang tit med å, vælger mellem de to bogstaver og husker de ord, der driller.", "Vælge mellem o og å, når man skriver et ord."],
  'G2-051': ["Eleven staver ord, hvor en kort vokal lyder som et andet bogstav, vælger mellem i, y og u og øver ordene i små sætninger.", "Skrive i, y og u rigtigt i ord med kort vokal."],
  'G2-720': ["Eleven hører den samme lyd i ord med sj og ch, vælger den rigtige stavemåde og husker de låneord, der skal skrives med ch.", "Læse og skrive ord, der begynder med sj og med ch."],
  'G2-921': ["Eleven læser og skriver hyppige ord, der ikke staves, som de lyder, lægger mærke til det svære sted og bruger ordene i sætninger.", "Læse og skrive hyppige ord, der driller."],
  'G2-920': ["Eleven vælger de ord, der skal øves, ser på det svære sted, dækker til, skriver og tjekker, alene og sammen med en makker.", "Øve svære ord alene og sammen med en makker."],
  'G2-663': ["Eleven lærer, hvordan bøgerne står på biblioteket, finder den hylde, en bog hører til på, og vælger selv en bog at låne.", "Finde og vælge bøger på et bibliotek med hylder."],
  'G2-665': ["Eleven læser et eksempel på en læselog og skriver i sin egen: dato, titel, sider og nogle få tanker om bogen, også om det, der er sjovt.", "Skrive i en læselog om sin egen læsning."],
  'G2-666': ["Eleven læser et kort eventyr og finder det, der er typisk: begyndelsen, tallet tre, det magiske, det gode og det onde og slutningen.", "Finde det, der er typisk for et eventyr."],
  'G2-889': ["Eleven læser det samme eventyr fortalt på to måder, finder det, der er ens og forskelligt, og siger, hvilken udgave der er bedst og hvorfor.", "Sammenligne to udgaver af det samme eventyr."],
  'G2-982': ["Eleven læser replikker højt, finder en stemme og en bevægelse, der passer til figuren, og spiller en lille scene med en ven.", "Læse en replik og spille figuren med stemme og krop."],
  'G2-007': ["Eleven vælger en helt, et sted og et problem og skriver et kort eventyr med begyndelse, midte og slutning, først med hjælp og så alene.", "Skrive et kort eventyr med begyndelse, midte og slutning."],
  'G2-733': ["Eleven kender begyndelse, midte og slutning i en kort fortælling, vælger en slutning, der passer, og skriver selv en fortælling med tre dele.", "Kende og skrive begyndelse, midte og slutning."],
  'G2-734': ["Eleven beskriver en person i en fortælling, både hvordan personen ser ud, og hvordan den er, og viser det med noget, personen gør.", "Beskrive en person med ord og med det, hun gør."],
  'G2-735': ["Eleven planlægger en fortælling med hvem, hvor, problem og løsning og bruger planen til at fortælle og skrive de første sætninger.", "Planlægge en fortælling, før man skriver."],
  'G2-736': ["Eleven skriver en kort fortælling til et billede, begynder sætningerne på forskellige måder og finder en overskrift, der passer.", "Skrive en kort fortælling til et billede."],
  'G2-737': ["Eleven læser en tekst igennem, finder manglende store bogstaver, punktummer og ord og gør sin egen tekst bedre med hjælp fra en ven.", "Rette en kort tekst og gøre sin egen bedre."],
  'G2-727': ["Eleven deltager i en samtale, bygger videre på det, en anden har sagt, stiller spørgsmål og siger sin mening med en grund.", "Bygge videre på det, andre siger i en samtale."],
  'G2-728': ["Eleven fortæller om noget, der er sket, og får det vigtigste med: hvem, hvad, hvor, hvornår og hvorfor. Stikord hjælper undervejs.", "Fortælle om noget, der er sket, med stikord."],
  'G2-730': ["Eleven læser om et dansk dyr, samler fakta som stikord på kort og bruger kortene til at fortælle for andre med tydelig stemme.", "Fremlægge om et dyr med stikord på kort."],
  'G2-731': ["Eleven lytter til en anden, siger noget, der var godt, stiller et spørgsmål og giver en kommentar, som den anden kan bruge.", "Lytte og give en kommentar, der hjælper."],
  'G2-732': ["Eleven giver og følger mundtlige beskeder om, hvor tingene er på et billede, og finder ud af, hvad der gør en besked tydelig.", "Give og følge tydelige mundtlige beskeder."],
  'G2-659': ["Eleven vælger og skriver sætninger, der er både venlige og tydelige, når man beder om hjælp eller vil låne noget, og øver et godt svar.", "Spørge venligt og tydeligt, når man vil bede om noget."],
  'G2-181': ["Eleven opdager, at den samme besked kan gøre andre glade eller kede af det, og vælger ord, der siger det tydeligt uden at såre.", "Vælge ord, der gør noget godt for dem, der hører dem."],
  'G2-717': ["Eleven bruger en og et foran navneord, sætter -en eller -et bagpå, når man taler om en bestemt ting, og fordobler konsonanten, når det skal til.", "Skrive navneord i ubestemt og bestemt form."],
  'G2-349': ["Eleven skriver navneord i flertal, vælger mellem -er, -e og ingen endelse og siger ordet efter »to« for at høre, hvad der passer.", "Skrive navneord i flertal: -er, -e eller ens."],
  'G2-718': ["Eleven sammenligner ting på billeder og bøjer tillægsord i tre trin, først de regelmæssige og så dem, der bliver til helt andre ord.", "Bøje tillægsord i tre trin og sammenligne."],
  'G2-001': ["Eleven sætter to ord sammen til ét, hører forskel på ét ord og to og ser, hvor meget et forkert mellemrum kan ændre meningen.", "Sætte to ord sammen og skrive dem i ét ord."],
  'G2-724': ["Eleven opdager, at et ord kan betyde to ting, bruger resten af sætningen til at finde den rigtige betydning og laver en gåde.", "Finde den rigtige betydning af et ord i en sætning."],
  'G2-768': ["Eleven læser et kort digt højt, klapper takten, finder rim og den linje, der kommer igen, og prøver selv at skrive et vers.", "Finde rim, takt og gentagelse i et digt."],
  'G2-674': ["Eleven læser et kort digt, tæller linjer og vers, finder de ord, der rimer, og svarer på spørgsmål om det, digtet fortæller.", "Kende en linje, et vers og et rim i et digt."],
  'G2-675': ["Eleven lærer et kort digt udenad lidt ad gangen, bruger billeder og rim til at huske det og siger det tydeligt for andre.", "Lære et kort digt udenad og sige det højt."],
  'G2-008': ["Eleven siger tungebrækkere langsomt og hurtigt, finder det bogstav, ordene begynder med, og skriver sin egen til en ven.", "Sige tungebrækkere højt og skrive sin egen."],
  'G2-729': ["Eleven opdager, at talt og skrevet dansk ikke er ens, og skriver små sætninger om fra det, man hører, til det, der står i en bog.", "Høre forskel på det, man siger, og det, man skriver."],
  'G2-182': ["Eleven møder ord fra danske dialekter, finder ud af, hvad de betyder på rigsdansk, og undersøger, hvordan andre siger det samme.", "Forstå nogle ord fra dialekter i Danmark."],
  'G1-805': ["Eleven lytter til en kort historie på norsk, bruger billeder og kendte ord til at forstå den og finder ord, der ligner dansk.", "Lytte til norsk og forstå, hvad historien handler om."],
  'G2-183': ["Eleven læser en meget kort tekst på svensk, bruger ord, der ligner de danske, og svarer på dansk på, hvad teksten handler om.", "Læse små tekster på svensk og forstå dem."],
  'G2-763': ["Eleven læser den samme tekst tre gange, øver de svære ord og lægger mærke til, hvad der bliver lettere fra gang til gang.", "Læse den samme tekst tre gange og mærke forskellen."],
  'G2-930': ["Eleven læser højt med pauser, tryk og en stemme, der passer til teksten, først efter tegn og så med tegn, eleven selv sætter.", "Læse højt med pauser, tryk og passende stemme."],
  'G2-642': ["Eleven læser et ord eller en sætning, dækker det til, skriver det efter hukommelsen og tjekker bagefter bogstav for bogstav.", "Skrive af efter hukommelsen og tjekke bagefter."],
  'G2-929': ["Eleven prøver blyant, pen og tusch og tjekker tre ting i sin håndskrift: bogstavernes størrelse, om de står på linjen, og mellemrummet.", "Prøve blyant og pen og skrive tydeligt på linjen."],
  'G2-919': ["Eleven læser en kladde, finder og retter fejlene og skriver teksten pænt af med overskrift, margen og luft mellem ordene.", "Skrive en rettet kladde pænt af på nye linjer."],
  'G2-010': ["Eleven lærer, hvor bogstaverne sidder på et dansk tastatur, øver sig i at bruge begge hænder og taster ord og små sætninger.", "Finde bogstaverne på tastaturet med begge hænder."],
  'G2-738': ["Eleven bruger indhold, overskrifter, billedtekster og stikordsregister til at finde det rigtige sted i en fagbog og svarer på spørgsmål.", "Slå op i en fagbog med indhold og register."],
  'G1-890': ["Eleven kender de vigtigste dele af en hjemmeside, ved, hvad der sker, når man trykker på et link, og finder svar på små spørgsmål.", "Finde vej og finde svar på en hjemmeside."],
  'G2-739': ["Eleven skriver korte afsnit om et dyr under overskrifter, bruger fakta fra stikord og sætter en billedtekst til sin tegning.", "Skrive en kort fagtekst med små overskrifter."],
  'G2-740': ["Eleven læser en kort opskrift, finder ud af, hvad der skal bruges, sætter trinnene i rækkefølge og gør ét trin ad gangen.", "Læse og følge en opskrift trin for trin."],
  'G2-741': ["Eleven skriver en opskrift med titel, det, der skal bruges, og trin i rækkefølge og bruger bydeform som skær, rør og bland.", "Skrive en opskrift med trin og bydeform."],
  'G2-672': ["Eleven læser en invitation, finder ud af, hvad der skal ske, hvor og hvornår, og skriver sin egen, så intet vigtigt mangler.", "Læse og skrive en invitation med alt det vigtige."],
  'G2-673': ["Eleven læser et kort brev, ser, hvordan det begynder og slutter, skriver selv et brev og sætter navn og adresse på kuverten.", "Skrive et brev og en adresse på kuverten."],
  'G2-009': ["Eleven læser korte beskeder, finder ud af, om hvem, hvad og hvornår er med, og skriver selv en besked, som andre kan forstå.", "Læse korte beskeder og selv skrive en besked."],
  'G2-661': ["Eleven ser, hvad en god plakat består af, vælger få og vigtige fakta om et dyr og planlægger overskrift, billede og stikord.", "Lave en plakat med overskrift, billede og fakta."],
  'G2-716': ["Eleven finder forfatterens og illustratorens navn på en bog, ved, hvem der skriver, og hvem der tegner, og fortæller om en bog.", "Vide, hvem der skriver og tegner en bog."],
  'G2-013': ["Eleven taler og skriver om en film, klassen har set, lægger mærke til billeder, lyd og musik og siger sin mening med en grund.", "Tale og skrive om en film, klassen har set."],
  'G2-012': ["Eleven sætter ord og lyde til en billedhistorie, finder ud af, hvordan lydene kan laves, og optager eller læser den for andre.", "Lave en historie med billeder, tekst og lyd."],
  'G2-014': ["Eleven læser reglerne til et spil, ser, hvordan de er bygget op, og skriver tydelige regler, som andre kan spille efter.", "Læse og skrive tydelige regler til et spil."],
  'G2-917': ["Eleven vælger et mål for sin læsning eller skrivning, finder en god måde at øve sig på og ser efter en uge, om det virker.", "Sætte et mål for sin læsning og skrivning."],
};
// these name no onlyLocales, so the loader counts Danish as printed, but there was no Danish page
const REPLACES = new Set(['G1-594', 'G2-349']);
// every page of the batch is a 2. klasse page, also where the type carries another grade's number
const chain = (id) => (spec) => ({
  ...(spec.themeAxis && spec.themeAxis.applicable ? { levelSetThemeless: true } : {}),
  skillSentence: { ...(spec.skillSentence || {}), da: { full: SKILL[id][0], short: SKILL[id][1] } }, ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), da: '7-9' },
});
const entry = (id, build) => [id, { build, ...(REPLACES.has(id) ? { replaces: true } : {}), verify: X.verifyAll, levelSetWords: X.levelSetWords, chain: chain(id) }];
module.exports = Object.fromEntries([
  ...SIDER.flatMap((M) => Object.keys(M.PAGES).filter((id) => SKILL[id]).map((id) => entry(id, (args, ctx) => M.build(id, args, ctx)))),
  ...Object.keys(HJEM.PAGES).map((id) => [id, { chain: HJEM.chain(id, '7-9') }]),
]);
