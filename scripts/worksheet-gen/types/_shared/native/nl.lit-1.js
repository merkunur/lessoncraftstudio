/**
 * nl.lit-1.js: the Dutch groep 3 pages of worksheet types that exist in another language (Batch nl-lit-1, Daily Teaching
 * System, 2026-12-22). Letter lessons: _nl-lit-1-letters.js. SKILL: the description of the Dutch page and its short clause.
 */
'use strict';
const X = require('../nl-lit-1-kit.js');
const L = require('./_nl-lit-1-letters.js');
const A = require('./_nl-lit-1-pages-a.js');
const B = require('./_nl-lit-1-pages-b.js');
const SKILL = {
  'G1-681': ["Het kind hoort i en k in een woord, leert de letters lezen en schrijven en leest er woorden mee met alleen letters die al geleerd zijn.","i, k: horen, lezen en schrijven."],
  'G1-682': ["Het kind hoort m en aa in een woord, leert de letters lezen en schrijven en leest er woorden mee met alleen letters die al geleerd zijn.","m, aa: horen, lezen en schrijven."],
  'G1-684': ["Het kind hoort s en v in een woord, leert de letters lezen en schrijven en leest er woorden mee met alleen letters die al geleerd zijn.","s, v: horen, lezen en schrijven."],
  'G1-686': ["Het kind hoort e en r in een woord, leert de letters lezen en schrijven en leest er woorden mee met alleen letters die al geleerd zijn.","e, r: horen, lezen en schrijven."],
  'G1-688': ["Het kind hoort oo en n in een woord, leert de letters lezen en schrijven en leest er woorden mee met alleen letters die al geleerd zijn.","oo, n: horen, lezen en schrijven."],
  'G1-690': ["Het kind hoort p en t in een woord, leert de letters lezen en schrijven en leest er woorden mee met alleen letters die al geleerd zijn.","p, t: horen, lezen en schrijven."],
  'G1-691': ["Het kind hoort ee en b in een woord, leert de letters lezen en schrijven en leest er woorden mee met alleen letters die al geleerd zijn.","ee, b: horen, lezen en schrijven."],
  'G1-693': ["Het kind hoort oe en a in een woord, leert de letters lezen en schrijven en leest er woorden mee met alleen letters die al geleerd zijn.","oe, a: horen, lezen en schrijven."],
  'G1-694': ["Het kind hoort d en z in een woord, leert de letters lezen en schrijven en leest er woorden mee met alleen letters die al geleerd zijn.","d, z: horen, lezen en schrijven."],
  'G1-695': ["Het kind hoort ie en h in een woord, leert de letters lezen en schrijven en leest er woorden mee met alleen letters die al geleerd zijn.","ie, h: horen, lezen en schrijven."],
  'G1-697': ["Het kind hoort o en l in een woord, leert de letters lezen en schrijven en leest er woorden mee met alleen letters die al geleerd zijn.","o, l: horen, lezen en schrijven."],
  'G1-698': ["Het kind hoort w en ij in een woord, leert de letters lezen en schrijven en leest er woorden mee met alleen letters die al geleerd zijn.","w, ij: horen, lezen en schrijven."],
  'G1-701': ["Het kind hoort u en j in een woord, leert de letters lezen en schrijven en leest er woorden mee met alleen letters die al geleerd zijn.","u, j: horen, lezen en schrijven."],
  'G1-702': ["Het kind hoort g en ui in een woord, leert de letters lezen en schrijven en leest er woorden mee met alleen letters die al geleerd zijn.","g, ui: horen, lezen en schrijven."],
  'G1-703': ["Het kind hoort uu, f en ou in een woord, leert de letters lezen en schrijven en leest er woorden mee met alleen letters die al geleerd zijn.","uu, f, ou: horen, lezen en schrijven."],
  'G1-705': ["Het kind hoort eu, ei en au in een woord, leert de letters lezen en schrijven en leest er woorden mee met alleen letters die al geleerd zijn.","eu, ei, au: horen, lezen en schrijven."],
  'G1-679': ["Vinger opsteken, luisteren, laten uitpraten en zacht praten: het kind herkent de afspraken op een plaatje en oefent ze in de kring.","Afspraken voor een gesprek kennen en oefenen."],
  'G1-964': ["Rechtop zitten, drie vingers om het potlood en het blad schuin: het kind ziet hoe het goed gaat en oefent met lijnen voor het schrijven.","Goed zitten, het potlood vasthouden en lijnen volgen."],
  'G1-624': ["Welke klank hoor je vooraan, in het midden en achteraan? Het kind zegt de woorden bij de plaatjes en kiest het woord met dezelfde klank.","De eerste, middelste en laatste klank horen."],
  'G1-685': ["Het kind ziet het verschil tussen een letter, een woord en een zin, telt de woorden in een zin en maakt van losse woorden zelf een zin.","Letter, woord en zin uit elkaar houden."],
  'G1-731': ["Sommige letters hebben alleen een romp, andere een stok of een staart. Het kind zet de letters goed op de schrijflijnen en schrijft woorden over.","Letters met romp, stok en staart goed op de lijn zetten."],
  'G1-903': ["Een zin leest pas fijn als er ruimte tussen de woorden zit. Het kind verdeelt een plakzin in woorden en schrijft hem daarna goed op.","Een zin schrijven met ruimte tussen de woorden."],
  'K-664': ["Zak of zaak, pan of pen: één andere letter maakt een ander woord. Het kind leest precies, kiest het woord bij het plaatje en schrijft het.","Woorden met één andere letter precies lezen."],
  'G1-692': ["Een kort winterversje om uit het hoofd te leren: het kind zegt het na met bewegingen, zoekt rijmwoorden en zegt het daarna voor de klas.","Een versje leren en rijmwoorden horen."],
  'G1-738': ["Het kind luistert naar een opdracht met twee stappen en voert die in de goede volgorde uit met potlood: omcirkelen, onderstrepen en tekenen.","Een opdracht met twee stappen onthouden en doen."],
  'G1-737': ["Het kind neemt iets mee, maakt een spreekkaart met vier vragen en vertelt daarmee aan de klas wat het is, van wie het is en waarom het bijzonder is.","Iets laten zien en erover vertellen met een spreekkaart."],
  'G1-795': ["Wat doe je als je iets niet begrijpt? Het kind kiest een vraag die helpt en oefent met een maatje: wat betekent dat, bedoel je dit, kun je het voordoen?","Een vraag stellen als je iets niet begrijpt."],
  'G1-680': ["Nederlands, Fries, Turks, een streektaal of een gebarentaal: het kind kleurt in een lijf welke talen bij hem of haar horen en vertelt erover.","Laten zien welke talen je hoort, praat en leert."],
  'G1-495': ["Man of maan? Het kind hoort of een klank kort of lang is, kiest het goede woord bij het plaatje en schrijft één of twee letters voor de klank.","Korte en lange klanken horen en schrijven."],
  'G1-699': ["Sommige klanken lijken op elkaar: ui, eu en oe, b en p, d en t. Het kind luistert goed, kiest de klank die het hoort en schrijft het woord.","Klanken die op elkaar lijken uit elkaar houden."],
  'G1-882': ["Van kat naar kar en van kar naar kas: het kind verandert steeds één klank, hoort waar die in het woord staat en schrijft het nieuwe woord.","Een nieuw woord maken door één klank te veranderen."],
  'G1-718': ["Het kind ziet waar een zin begint en eindigt, zet de hoofdletter en de punt op de goede plaats en schrijft daarna zelf een hele zin.","Een zin met een hoofdletter en een punt schrijven."],
  'G1-591': ["Kast, tent en lamp hebben achteraan twee medeklinkers naast elkaar. Het kind hakt het woord in klanken, schrijft ze allebei op en leest het woord.","Woorden met twee medeklinkers achteraan lezen en schrijven."],
  'G1-967': ["De, het, van, niet: zulke woorden staan in elke tekst. Het kind zoekt ze terug, leest ze steeds vlotter en schrijft ze uit het hoofd.","Veelgebruikte woorden in één keer herkennen."],
  'G1-579': ["Het kind leest een kort verhaal met genummerde regels, beantwoordt vragen en wijst precies aan in welke zin het antwoord staat.","Een verhaal lezen en het antwoord terugvinden."],
  'G1-580': ["Het kind leest een kort verhaal, vertelt wie erin voorkomt, waar het is en wat er gebeurt, en zet de gebeurtenissen op volgorde.","Vertellen wie, waar en wat er gebeurt."],
  'G1-786': ["Eerst precies, dan vlot, dan met de goede toon: het kind leest dezelfde korte tekst drie keer en merkt zelf dat het steeds beter gaat.","Een korte tekst drie keer lezen, steeds vlotter."],
  'G1-602': ["Voetbal is voet en bal. Het kind ziet twee kleine woorden in een lang woord, leest het zo makkelijker en maakt zelf nieuwe samenstellingen.","Lange woorden lezen als twee kleine woorden."],
  'G1-608': ["Het kind zegt bij welke groep iets hoort en wat het bijzonder maakt: een uil is een vogel die in de nacht jaagt. Zo leg je een woord goed uit.","Zeggen bij welke groep iets hoort en hoe je het herkent."],
  'G1-792': ["Een verhaal over een pratende egel en een tekst met weetjes over egels: het kind leest allebei en zegt hoe het het verschil ziet.","Verhaal en weetjestekst uit elkaar houden."],
  'G1-575': ["Het kind leest een korte tekst met weetjes over een dier of een plant, zoekt het antwoord op en wijst de zin aan die dat vertelt.","Antwoorden vinden in een tekst met weetjes."],
  'G1-749': ["Wat heb je nodig en wat doe je eerst? Het kind leest een stappenplan met vijf stappen, zet ze op volgorde en schrijft er zelf een.","Een stappenplan lezen en op volgorde zetten."],
  'G1-801': ["Wat eet een uil en waar slaapt een vleermuis? Het kind leest een vraag, kiest de goede dierenkaart en zoekt het antwoord op.","Een vraag beantwoorden door het op te zoeken."],
  'G1-708': ["Het kind kijkt goed naar de plaatjes, zegt eerst een hele zin en schrijft die op: met een hoofdletter, een punt en ruimte tussen de woorden.","Een hele zin bij een plaatje schrijven."],
  'G1-741': ["Schrijven met een doel: het kind maakt een lijstje om niets te vergeten en schrijft een kort briefje met voor wie het is en van wie het komt.","Een lijstje en een briefje schrijven."],
  'G1-616': ["Het kind vertelt en schrijft over iets wat het zelf echt heeft meegemaakt, in de goede volgorde: eerst, toen en tot slot.","Schrijven over iets wat echt gebeurd is."],
  'G1-618': ["Het kind geeft een mening en zegt waarom: ik vind dansen leuk, omdat ik dan warm word. Het verschil tussen mening en reden wordt geoefend.","Een mening geven met een reden."],
  'G1-742': ["Een schrijver leest zijn tekst altijd na. Het kind zoekt wat er vergeten is, zet hoofdletters en punten en kiest daarna een beter woord.","Een eigen tekst nalezen en verbeteren."],
};
const LETTERS = ['G1-681', 'G1-682', 'G1-684', 'G1-686', 'G1-688', 'G1-690', 'G1-691', 'G1-693', 'G1-694', 'G1-695', 'G1-697', 'G1-698', 'G1-701', 'G1-702', 'G1-703', 'G1-705'];
// These types name no onlyLocales, so the loader counts Dutch as printed, but their build refuses nl ("no nl bank"): no Dutch
// page of them was ever built or published. replaces: true only says that this page is the Dutch one.
const REPLACES = new Set(['G1-624', 'K-664', 'G1-591', 'G1-579', 'G1-580', 'G1-602', 'G1-608', 'G1-575', 'G1-616', 'G1-618']);
const entry = (id, build) => [id, { build, ...(REPLACES.has(id) ? { replaces: true } : {}), verify: X.verifyAll, levelSetWords: X.levelSetWords, chain: (spec) => ({ skillSentence: { ...(spec.skillSentence || {}), ...(SKILL[id] ? { nl: { full: SKILL[id][0], short: SKILL[id][1] } } : {}) } }) }];
// G1-495 prints levels 1 and 2 in Dutch already (they stay as they are); level 3 is new
const long = entry('G1-495', (args, ctx, base) => (Number(args.difficulty) < 3 ? base(args, ctx) : A.build495(args, ctx)));
long[1].replaces = true; delete long[1].verify; delete long[1].levelSetWords;
const skill495 = long[1].chain;
long[1].chain = (spec) => { const own = spec.verify, words = spec.levelSetWords; return { ...skill495(spec),
  verify: async function (page, ...r) { return (await page.$('[data-dk^="c3-nl1-"]')) ? X.verifyAll(page) : own ? own.call(this, page, ...r) : []; },
  ...(words ? { levelSetWords: function (m, ...r) { return m && /^nl-/.test(m.mode || '') ? X.levelSetWords(m) : words.call(this, m, ...r); } } : {}) }; };
module.exports = Object.fromEntries([...LETTERS.map((id, i) => entry(id, (args, ctx) => L.build(i + 1, args, ctx))), ...Object.keys(A.PAGES).map((id) => entry(id, (args, ctx) => A.build(id, args, ctx))), ...Object.keys(B.PAGES).map((id) => entry(id, (args, ctx) => B.build(id, args, ctx))), long]);
