/**
 * da.lit-1.js: the Danish pages of 68 worksheet types for dansk in 1. klasse (Batch da-lit-1, Daily Teaching System, 2026-12-28).
 * Written in Danish, no text is translated:
 *   _da-lit-1-bogstaver.js  the letters and their sounds, in the order of our Danish minibøger (scripts/readers/scope.da.js)
 *   _da-lit-1-sider-a.js    first words, handwriting, frequent words, dictation
 *   _da-lit-1-sider-b.js    talking, listening and books
 *   _da-lit-1-sider-c.js    sentences and small stories
 *   _da-lit-1-sider-d.js    writing, fact texts, signs, word groups
 *   _da-lit-1-sider-e.js    one sound changed, two syllables, long and short vowels, double consonants (and the new G1-183, G1-184)
 *   _da-lit-1-sider-f.js    rhymes, riddles, reading bingo, a poem, a card, the summer party
 * Every word a child reads or writes alone is readable at the trin of its lesson: qa/verify-da-lit-1.js proves it.
 */
'use strict';
const X = require('./_da-lit-1-kit.js');
const L = require('./_da-lit-1-bogstaver.js');
const SIDER = ['a', 'b', 'c', 'd', 'e', 'f'].map((f) => require('./_da-lit-1-sider-' + f + '.js'));
/** the description of the page (120 to 170 characters) and its short clause */
const SKILL = {
  'G1-710': ["Eleven hører lydene s, o, l og i i ord, øver sig i at skrive store og små bogstaver og læser ord med de bogstaver, klassen har lært.", "Høre, læse og skrive s, o, l og i."],
  'G1-711': ["Eleven hører lydene m, r, e og a i ord, øver sig i at skrive store og små bogstaver og læser ord med de bogstaver, klassen har lært.", "Høre, læse og skrive m, r, e og a."],
  'G1-714': ["Eleven hører lydene n, t, å og b i ord, øver sig i at skrive store og små bogstaver og læser ord med de bogstaver, klassen har lært.", "Høre, læse og skrive n, t, å og b."],
  'G1-716': ["Eleven hører lydene v, u, f og h i ord, øver sig i at skrive store og små bogstaver og læser ord med de bogstaver, klassen har lært.", "Høre, læse og skrive v, u, f og h."],
  'G1-719': ["Eleven hører lydene k og d i ord, øver sig i at skrive store og små bogstaver og læser ord med de bogstaver, klassen har lært.", "Høre, læse og skrive k og d."],
  'G1-724': ["Eleven hører lydene g og p i ord, øver sig i at skrive store og små bogstaver og læser ord med de bogstaver, klassen har lært.", "Høre, læse og skrive g og p."],
  'G1-720': ["Eleven hører lydene j og ø i ord, øver sig i at skrive store og små bogstaver og læser ord med de bogstaver, klassen har lært.", "Høre, læse og skrive j og ø."],
  'G1-725': ["Eleven hører lydene y og æ i ord, øver sig i at skrive store og små bogstaver og læser ord med de bogstaver, klassen har lært.", "Høre, læse og skrive y og æ."],
  'G1-727': ["Eleven genkender og skriver c, q, w, x og z, lærer bogstavernes navne og finder dem i navne og låneord som taxi, pizza og zebra.", "Genkende og skrive c, q, w, x og z."],
  'G1-706': ["Eleven hører forskel på ng som i seng og nk som i bænk, vælger den stavemåde, der passer til billedet, og læser og skriver ordene.", "Høre, læse og skrive ng og nk."],
  'G1-712': ["Eleven læser og skriver de hyppige ord og, er, en og jeg, finder dem i en række og bruger dem i små sætninger med et billede til hver.", "Læse og skrive og, er, en og jeg."],
  'G1-717': ["Eleven læser de hyppige ord det, på, ikke, har, med og til, ser, hvad der skal huskes i hvert ord, og bruger dem i små sætninger.", "Læse og skrive det, på, ikke, har, med og til."],
  'G1-721': ["Eleven læser de hyppige ord de, den, her, hvad, hvor og siger med det samme og vælger det ord, der passer i en lille sætning.", "Læse og skrive de, den, her, hvad, hvor og siger."],
  'G1-728': ["Eleven læser og skriver de hyppige ord også, mig, dig, sig, hvem, af og at, som vi siger på en anden måde, end vi skriver dem.", "Læse og skrive også, mig, dig og flere hyppige ord."],
  'G1-964': ["Eleven finder en god måde at sidde på og et let greb om blyanten, med højre eller venstre hånd, og øver rolige streger fra venstre mod højre.", "Sidde godt og holde let på blyanten."],
  'G1-731': ["Eleven begynder bogstaverne s, o, l og i det rigtige sted, følger pilen, holder bogstaverne på linjen og skriver små ord af.", "Begynde rigtigt og skrive på linjen."],
  'K-732': ["Eleven holder på hver lyd og glider over i den næste, så sss-ooo-lll bliver til sol, og finder det billede, der passer til ordet.", "Trække lyde sammen til ord."],
  'G1-713': ["Eleven læser sine første ord med bogstaverne s, o, l, i, m, r, e og a, finder det rigtige billede og læser nogle få små sætninger.", "Læse de første ord med otte bogstaver."],
  'G1-715': ["Eleven hører begge konsonanter forrest i ord som sko, bro og flag, vælger de rigtige to bogstaver til billedet og skriver ordene.", "Høre og skrive to konsonanter først i ord."],
  'G1-882': ["Eleven skifter én lyd i et ord, sætter en lyd til eller tager en lyd væk, læser det nye ord og laver små ordkæder: sol, sal, sæl.", "Skifte én lyd og læse det nye ord."],
  'G1-170': ["Eleven klapper og læser ord på to stavelser, der ender på et svagt e, som kane, næse og pose, og samler selv stavelserne til ord.", "Læse og skrive ord på to stavelser."],
  'G1-729': ["Eleven hører, om vokalen er lang som i sol eller kort som i kat, viser det med en streg eller en prik og læser og skriver ordene.", "Høre forskel på lang og kort vokal."],
  'G1-806': ["Eleven læser og skriver ord som hoppe, sokker og kasse, ser de to ens konsonanter i midten og hører, at vokalen foran er kort.", "Læse og skrive ord med to ens konsonanter."],
  'G1-726': ["Eleven skelner mellem b, d og p i ord og sætninger, ser, hvor stregen og maven sidder i bogstavet, og hører forskel på de tre lyde.", "Skelne mellem b, d og p."],
  'G1-967': ["Eleven læser de almindelige småord med det samme uden at lydere, finder dem i sætninger og skriver dem efter hukommelsen.", "Læse almindelige småord med det samme."],
  'G1-723': ["Eleven deler et ord i lyde, skriver et bogstav for hver lyd og læser bagefter ordet igen for at se, om det er skrevet, som det lyder.", "Skrive de ord, man hører."],
  'G1-722': ["Eleven læser den samme lille tekst tre gange, holder en pause ved punktum og mærker, at læsningen bliver lettere for hver gang.", "Læse en kort tekst flere gange med flyd."],
  'G1-732': ["Eleven øver sig i at se på den, der taler, vente på tur og sige noget, der passer til det, en anden lige har sagt, i par og i gruppe.", "Lytte og bygge videre i en samtale."],
  'G1-737': ["Eleven vælger en ting, lægger en plan og fortæller klassen, hvad det er, hvor det er fra, og hvorfor det blev netop den ting.", "Vise noget frem og fortælle om det."],
  'G1-738': ["Eleven lytter til en besked med to ting, husker den, gør det i den rigtige rækkefølge og giver til sidst selv en besked til en anden.", "Lytte til en besked og gøre, hvad der bliver sagt."],
  'G1-680': ["Eleven farver en figur med de sprog og dialekter, som hører til i familien og hverdagen, og prøver at hilse på flere sprog.", "Vise sine sprog i et portræt."],
  'G1-795': ["Eleven lægger mærke til, at noget er uklart, og vælger et spørgsmål, der hjælper: Kan du sige det en gang til? Hvad betyder det?", "Spørge, når noget er uklart."],
  'G2-668': ["Eleven siger sin mening om en bog, giver en grund med ordet fordi og lytter til en anden, der måske synes noget helt andet.", "Sige sin mening om en bog og give en grund."],
  'G1-736': ["Eleven siger remser og små digte sammen med andre, laver bevægelser til, klapper takten og finder de ord, der rimer på hinanden.", "Sige remser og finde rimord."],
  'G1-733': ["Eleven taler om en bog før, under og efter læsningen: gætter ud fra forsiden, stiller spørgsmål og ser, om det gik som ventet.", "Tale om en bog før, under og efter læsningen."],
  'G1-734': ["Eleven lytter til en kort historie, finder ud af, hvem der er med, hvad de siger og gør, og fortæller, hvordan personerne er.", "Fortælle, hvem der er med i en historie."],
  'G1-735': ["Eleven lytter til et gammelt eventyr, sætter billederne i rækkefølge og fortæller det igen med sine egne ord fra start til slut.", "Fortælle et eventyr igen i rigtig rækkefølge."],
  'G1-803': ["Eleven ved, hvordan man finder, låner og afleverer en bog på biblioteket, og kan spørge om hjælp, når en bog er svær at finde.", "Vælge, låne og aflevere en bog."],
  'G1-804': ["Eleven vælger det bedste sted i en historie og viser det for andre med en tegning, et lille skuespil, en sang eller noget, man kan bygge.", "Vise en historie på sin egen måde."],
  'G1-966': ["Eleven fortæller om historier fra billedbøger, lydbøger, tegneserier og film og finder ud af, hvordan det er bedst at møde en historie.", "Fortælle om historier, man har læst, hørt og set."],
  'G1-886': ["Eleven lytter til en kort historie, finder det sted, der minder om noget fra sit eget liv, og tegner og fortæller om det.", "Se, hvad i en historie der ligner ens eget liv."],
  'G1-718': ["Eleven læser korte sætninger, ser, hvor en sætning begynder, og hvor den slutter, og skriver sine egne med stort bogstav og punktum.", "Skrive en sætning med stort bogstav og punktum."],
  'G1-739': ["Eleven læser selv en kort historie, finder svaret på spørgsmål om hvem, hvad og hvor og fortæller, hvad der sker først og sidst.", "Læse en kort historie og finde svaret i den."],
  'G1-786': ["Eleven læser den samme tekst tre gange, bruger punktum og spørgsmålstegn i oplæsningen og viser med stemmen, hvordan personerne har det.", "Læse op med flyd og indlevelse."],
  'G1-581': ["Eleven lytter til en gammel fabel, fortæller den i den rigtige rækkefølge og finder den sætning, der siger, hvad vi kan lære af den.", "Fortælle en fabel igen og finde det, den lærer os."],
  'G1-582': ["Eleven læser i en kort historie, hvad personen gør og siger, finder ordet for følelsen og lærer flere ord end glad og ked af det.", "Finde ord for, hvordan personer i en historie har det."],
  'G1-888': ["Eleven læser en rolle i et lille skuespil, venter på sin tur, fortæller, hvem der er med, og hvor de er, og viser følelser med stemmen.", "Læse en rolle i et lille skuespil."],
  'G1-730': ["Eleven sætter mellemrum mellem ordene i en sætning, tæller ordene og opdager, at ord som fodbold og snemand skrives i ét ord.", "Skrive sætninger med mellemrum."],
  'G1-708': ["Eleven ser på et billede, siger, hvem det er, og hvad der sker, og skriver en hel sætning med stort bogstav, mellemrum og punktum.", "Skrive en hel sætning til et billede."],
  'G1-740': ["Eleven skriver nogle sætninger om sig selv, for eksempel om yndlingsting og nye mål, og vælger selv, hvad de andre må læse.", "Skrive nogle sætninger om sig selv."],
  'G1-741': ["Eleven skriver en pakkeliste med én ting på hver linje og læser og skriver en seddel med hilsen, besked og navn, så andre forstår den.", "Skrive en liste og en seddel, andre forstår."],
  'G1-750': ["Eleven fortæller og skriver en lille historie til tre billeder med først, så og til sidst og finder selv på, hvad der sker bagefter.", "Skrive en lille historie med først, så og til sidst."],
  'G1-742': ["Eleven læser en tekst højt for en anden, hører, hvad der mangler, skriver mere og ser efter stort bogstav, mellemrum og punktum.", "Læse sin tekst højt, rette den og skrive mere."],
  'G1-743': ["Eleven finder bogstaverne på et dansk tastatur, også æ, ø og å, og skriver ord og sætninger med store bogstaver og mellemrum.", "Skrive ord og sætninger på tastatur."],
  'G1-744': ["Eleven læser en historie og en fagtekst om det samme dyr og fortæller, hvad der er fundet på, og hvad vi kan lære om det rigtige dyr.", "Kende forskel på en historie og en fagtekst."],
  'G1-745': ["Eleven læser en kort fagtekst om et dyr i Danmark, finder svaret i teksten og viser ny viden med en tegning eller en sætning.", "Læse en fagtekst og finde svaret i den."],
  'G1-746': ["Eleven finder overskrift, billede og billedtekst på en side i en fagbog, ved, hvad de fortæller os, og bruger dem på sin egen side.", "Bruge overskrift, billede og billedtekst."],
  'G1-747': ["Eleven mærker, at et ord ikke passer, og bruger et læsetrick: læse lyd for lyd, prøve en anden vokallyd, læse igen eller spørge nogen.", "Vælge et læsetrick, når et ord er svært."],
  'G1-748': ["Eleven skriver sande sætninger om et dyr: hvordan det ser ud, hvor det bor, hvad det spiser, og hvad det kan. Ordene på siden hjælper.", "Skrive sande sætninger om et dyr."],
  'G1-749': ["Eleven læser en opskrift med billeder og korte sætninger, finder det, der skal bruges, og følger trinene i den rigtige rækkefølge.", "Læse en opskrift og følge den trin for trin."],
  'G1-970': ["Eleven læser skilte og sedler, som man møder i skolen, i byen og i butikken, fortæller, hvad de betyder, og skriver selv et skilt.", "Læse og skrive skilte."],
  'G2-651': ["Eleven samler ord i grupper, finder fællesordet, for eksempel frugt, tøj eller værktøj, og ser, hvilket ord der ikke hører til.", "Samle ord under et fællesord."],
  'G1-002': ["Eleven siger en tælleremse i en jævn takt, klapper på de tunge slag, tæller ud i en rundkreds og samler gamle remser fra andre.", "Sige en tælleremse i takt og tælle ud."],
  'G1-003': ["Eleven læser og lytter til gåder, bruger alle sporene til at gætte svaret og laver sin egen gåde, som andre i klassen kan gætte.", "Gætte gåder og lave en selv."],
  'G1-004': ["Eleven læser og lytter til bøger på nye steder og måder, for eksempel under dynen eller for en bamse, og farver en ring for hver gang.", "Læse lidt hver dag på nye måder."],
  'G1-692': ["Eleven lærer et lille digt udenad, linje for linje, bruger bevægelser og tegninger som hjælp og siger digtet højt for andre.", "Lære et kort digt udenad og sige det højt."],
  'G1-006': ["Eleven vælger en hilsen, der passer til fødselsdag, sygdom, tak eller ferie, og skriver et kort med hilsen, en sætning og sit navn.", "Skrive et kort med hilsen, besked og navn."],
  'G1-007': ["Eleven læser programmet til klassens sommerfest, finder svar i det, vælger en opgave og skriver en plakat, en replik eller en invitation.", "Læse og skrive et program til en fest."],
};
const LETTERS = ['G1-710', 'G1-711', 'G1-714', 'G1-716', 'G1-719', 'G1-724', 'G1-720', 'G1-725', 'G1-727', 'G1-706'];
// these name no onlyLocales, so the loader counts Danish as printed, but there was no Danish text
const REPLACES = new Set(['G1-581', 'G1-582']);
// every page of the batch is a 1. klasse page, also where the type carries another grade's number
const chain = (id) => (spec) => ({
  ...(spec.themeAxis && spec.themeAxis.applicable ? { levelSetThemeless: true } : {}),
  skillSentence: { ...(spec.skillSentence || {}), da: { full: SKILL[id][0], short: SKILL[id][1] } }, ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), da: '6-8' },
});
const entry = (id, build) => [id, { build, ...(REPLACES.has(id) ? { replaces: true } : {}), verify: X.verifyAll, levelSetWords: X.levelSetWords, chain: chain(id) }];
module.exports = Object.fromEntries([
  ...LETTERS.map((id, i) => entry(id, (args, ctx) => L.build(i + 1, args, ctx))),
  ...SIDER.flatMap((M) => Object.keys(M.PAGES).filter((id) => SKILL[id]).map((id) => entry(id, (args, ctx) => M.build(id, args, ctx)))),
]);
