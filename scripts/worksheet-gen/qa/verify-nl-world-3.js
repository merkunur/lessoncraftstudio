#!/usr/bin/env node
/**
 * verify-nl-world-3.js: the gate of batch nl-world-3 (Dutch groep 5: natuur, techniek, gezondheid, aardrijkskunde,
 * geschiedenis, samenleving; Daily Teaching System, 2026-12-23): the 103 native pages of types/_shared/native/nl.world-3.js
 * and the new types G3-065 to G3-081.
 *
 *   node qa/verify-nl-world-3.js [--seeds=400] [--sweep=5] [--no-render] [--no-poison] [--only=G3-065,...] [--part=1/4]
 *
 *   1  registry  every type loads and prints Dutch; the new ones refuse other languages; title at most 70 characters and used
 *                once in the Dutch strings; three different level instructions; the skill sentence 40-95 characters
 *   2  pages     SEEDS seeds a level, read back from the finished page and its page for the teacher (_nl-world-3-read.js). What a
 *                drawing, a table, a graph, a map or a time line decides is worked out here again from what is printed; every
 *                other answer is compared with qa/_nl-world-3-facts.js (each row read by the author). A row that is in neither
 *                fails. A page that does not fit its 656 px throws while it is built, so every seed measures the height too
 *   3  batch     (part 1 only, over all types and their five copies) the right option of the choice questions is the longest in
 *                28-38 % of them and in at most half of any type; of the closed items of level 3 at least half are not on
 *                level 1 or 2; no task prints the answer of another task on its sheet
 *                Every page: no true statement, heading or caption answers another task of the sheet; a sentence out of a bank
 *                belongs to the story above it; no word and no verb form gives a partner away in a matching; a graph, a time
 *                line, a map and a legend are printed when they are named, and used when they are printed (review of 23 December)
 *   4  tells     over the seeds every place holds the right answer in its share; yes and no are even
 *   5  render    SWEEP copies of every level through the type's own print check (behind the render slot)
 *   6  poison    each check must fail on a page made wrong for it, and be quiet on the same page untouched
 */
'use strict';
const path = require('path'), WG = path.join(__dirname, '..');
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const { NATIVE, NEW } = require(path.join(WG, 'types/_shared/native/_nl-world-3-pages.js')), K = require(path.join(WG, 'types/_shared/native/_nl-world-3-kit.js'));
const { read, norm, low } = require('./_nl-world-3-read.js'), FACTS = require('./_nl-world-3-facts.js'), VF = require('./_vf-words.js');
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), SWEEP = Number(opt('sweep', 5)), ONLY = opt('only', '').split(',').filter(Boolean), [PA, PN] = opt('part', '1/1').split('/').map(Number);
const REG = { ...NATIVE, ...NEW }, IDS = Object.keys(REG).filter((x, i) => (!ONLY.length || ONLY.includes(x)) && i % PN === PA - 1);
let pass = 0; const fails = []; const ok = (c, m) => { if (c) pass++; else fails.push(m); return c; };
const build = (t, lv, s, variant = s) => t.build({ theme: null, difficulty: lv, locale: 'nl' }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant, seedVariant: s });

/* ---------------------------------------------------------------- what is true, a second time, apart from the banks */
/** where the letter of a part stands in the drawing (read from the printed sheets) */
const PLACE = {
  'G2-592': { 'het zandstrandje': [40, 155], 'de buitenbocht': [232, 101], 'de binnenbocht': [116, 183] },
  'G3-068': { 'de ingang': [174, 217], 'een draagsteen': [28, 215], 'een deksteen': [84, 45] },
  'G3-070': { 'een hoektoren': [26, 143], 'de ophaalbrug': [288, 277], 'de kantelen': [200, 45], 'de poort': [262, 183], 'de gracht': [58, 267] },
  'G3-074': { 'de molen': [186, 33], 'de ringvaart': [64, 165], 'de sloot': [277, 237], 'de dijk': [212, 137], 'het lage land': [316, 221] },
  'G3-215': { 'het ellebooggewricht': [121, 206], 'de buigspier': [182, 36], 'het bot van de bovenarm': [34, 94], 'de strekspier': [30, 154] },
  'G3-217': { 'de mond': [212, 61], 'de dikke darm': [26, 267], 'de slokdarm': [36, 125], 'de maag': [244, 181], 'de dunne darm': [246, 257] },
  'G3-420': { 'de boogbrug': [228, 24], 'de hangbrug': [18, 194], 'de balkbrug': [18, 24], 'de ophaalbrug': [228, 194] },
  'G3-423': { brandstof: [214, 236], zuurstof: [74, 152], warmte: [256, 152] },
  'G3-712': { 'de kruidlaag': [386, 201], 'de moslaag': [190, 289], 'de boomlaag': [372, 45], 'de struiklaag': [16, 177] },
  'G3-720': { 'Water zakt in de grond.': [368, 251], 'Water verdampt uit zee.': [122, 165], 'Het regent of sneeuwt.': [372, 65], 'Er ontstaan wolken.': [134, 31], 'De rivier stroomt naar zee.': [198, 175] },
  'G3-428': { 'de tandwielen': [278, 121, 'fietsbel'], 'de hefboom': [24, 75, 'fietsbel'], 'het hamertje': [266, 45, 'fietsbel'], 'de bel zelf': [70, 31, 'fietsbel'], 'de schakelaar': [300, 27, 'zaklamp'], 'de batterijen': [180, 151, 'zaklamp'], 'het lampje': [416, 155, 'zaklamp'], 'de veer': [44, 29, 'zaklamp'] },
  'G3-726': { 'de iris': [292, 252], 'de wimpers': [358, 46], 'de pupil': [198, 256], 'het oogwit': [34, 238], 'het ooglid': [30, 68] },
  'G3-731': { 'het achterlicht': [130, 72], 'de bel': [322, 30], 'de achterreflector': [76, 136], 'het voorlicht': [530, 66], 'de wielreflectoren': [96, 220], 'de remmen': [474, 128] },
  'G3-732': { 'vlak voor de vrachtwagen': [120, 31], 'ver achter de vrachtwagen': [362, 255], 'rechts naast de cabine': [362, 87] },
  'G3-929': { 'de waterlelie': [196, 87], 'de waterpest': [336, 215], 'het kroos': [280, 101], 'de lisdodde': [60, 51] },
};
/** degrees east and north; the maps are read with their own two fixed places */
const NLKAART = (l, b) => [106.2 + (l - 4.76) * 63.76, 63.4 - (b - 52.96) * 103.74];
const GEO = {
  provincies: { Groningen: [6.75, 53.25], Friesland: [5.8, 53.1], Drenthe: [6.6, 52.85], Overijssel: [6.45, 52.42], Flevoland: [5.5, 52.45], Gelderland: [5.9, 52.05], Utrecht: [5.17, 52.08], 'Noord-Holland': [4.8, 52.6], 'Zuid-Holland': [4.45, 51.98], Zeeland: [3.8, 51.45], 'Noord-Brabant': [5.2, 51.55], Limburg: [5.95, 51.25] },
  water: { 'het IJsselmeer': [5.3, 52.8], 'de Rijn': [6.6, 51.66], 'de Waddenzee': [5.15, 53.25], 'de Noordzee': [3.6, 52.3], 'de IJssel': [6.15, 52.25], 'de Maas': [6.15, 51.4], Utrecht: [5.12, 52.09], Rotterdam: [4.48, 51.92], 'Den Haag': [4.3, 52.08], Amsterdam: [4.9, 52.37], Eindhoven: [5.48, 51.44] },
  nlweer: { 'De Bilt': [5.18, 52.1], Maastricht: [5.77, 50.91], 'Den Helder': [4.76, 52.96], Eelde: [6.59, 53.12] },
};
const HOOFD = { Duitsland: 'Berlijn', Frankrijk: 'Parijs', 'het Verenigd Koninkrijk': 'Londen', België: 'Brussel', Zweden: 'Stockholm', Italië: 'Rome', Spanje: 'Madrid', Polen: 'Warschau' };
/** the middle of each country, degrees east and north */
const EUROPA = { Duitsland: [10.2, 51.2], Frankrijk: [2.5, 46.8], 'het Verenigd Koninkrijk': [-1.5, 53], België: [4.6, 50.6], Zweden: [15, 61], Italië: [12.5, 43], Spanje: [-3.7, 40.2], Polen: [19.3, 52.1] };
const PLEKID = new Set([...Object.keys(PLACE), 'G3-071', 'G3-072', 'G3-073', 'G3-081', 'G3-903', 'G3-729', 'G3-432']);
/** the right side of these rows is a drawing without a word: the stamp is only the name of the thing */
const BEELD = new Set([]);
/** the picture is named by the stamp, the card on the right says it in a sentence */
const RECHTS = {};
const KETENS = [['eikenblad', 'rups', 'roodborst'], ['beukennoot', 'muis', 'buizerd'], ['gras', 'haas', 'vos'], ['hazelnoten', 'muis', 'uil'], ['ei', 'larve (meelworm)', 'pop', 'kever (meeltor)']];
/** the steps of the pages with "Nummer van 1 tot 4", in their order */
const STAPPEN = {
  'G3-074': ['Mensen graven een vaart en leggen een dijk om het meer.', 'Molens malen het water in de vaart.', 'De bodem van het meer valt droog.', 'Mensen graven sloten en leggen wegen aan.', 'Boeren gaan het nieuwe land gebruiken.'],
  'G3-079': ['Veel kinderen werken in fabrieken.', 'Kinderen onder de twaalf mogen niet meer in een fabriek werken.', 'Kinderen van zes tot twaalf jaar moeten naar school.', 'Kinderen gaan tot hun zestiende of langer naar school.'],
  'G3-594': ['Uit een ei kruipt een kleine larve.', 'De larve eet, groeit en vervelt.', 'De larve wordt een pop.', 'Uit de pop komt een lichte kever.', 'De kever wordt donker en legt eitjes.'],
  'G3-610': ['Word allebei rustig voordat jullie praten.', 'Vertel eerst om de beurt wat er is gebeurd.', 'Zeg daarna hoe je je voelt en wat je wilt.', 'Bedenk samen een oplossing.', 'Kijk later of het werkt.'],
  'G3-720': ['De zon verwarmt het zeewater.', 'Waterdamp stijgt op.', 'Hoog in de lucht ontstaan druppeltjes: een wolk.', 'De druppels worden zwaar en vallen als regen.', 'De regen stroomt door een rivier naar zee.'],
  'G3-716': ['de tarwe groeit', 'De boer zaait tarwekorrels.', 'de combine oogst', 'De combine oogst het rijpe graan.', 'de korrels worden meel', 'De molen maalt de korrels tot meel.', 'De bakker mengt meel, water, gist en zout.', 'de machine kneedt deeg', 'Het deeg rijst op een warme plek.', 'het brood bakt in de oven', 'Het brood gaat de oven in.'],
};
/** the story on the sheet decides: [words of the story, the answer] */
const VERHAAL = {
  'G3-609': [[/Alles valt om/, 'boos'], [/nieuwe club/, 'zenuwachtig'], [/uitverkocht/, 'teleurgesteld'], [/pretpark/, 'jaloers'], [/brandweer rijdt met sirene/, 'bang']],
  'G3-596': [[/bij het raam in een donkere kast|onder een doos/, 'licht'], [/geen water/, 'water'], [/koelkast met een lampje/, 'warmte'], [/tweehonderd zaadjes/, 'ruimte']],
  'G3-600': [[/haaientanden/, 'zee'], [/mammoetkies/, 'koude vlakte met gras'], [/varen .*boomstam/, 'nat bos'], [/zoetwatermossel/, 'rivier of meer'], [/zoutkristallen/, 'droge, warme vlakte']],
  'G3-075': [[/zware storm|noordwesterstorm/, 'dicht'], [/waait zacht|zwemmen mensen|niet hoog/, 'open']],
};
const SAMENVATTING = [[/schaken/, 'Je leert schaken en won gisteren voor het eerst.'], [/verhuizen naar Zwolle/, 'Je verhuist en vindt dat leuk én jammer.'], [/konijn is gisteren ontsnapt/, 'Je konijn was weg, maar jullie hebben hem gevonden.'], [/op de bank/, 'Je speelde niet, maar volgende week wel.'], [/zwemdiploma/, 'Je was zenuwachtig en hebt toch je diploma gehaald.']];
/** the news items and the old sources: each sheet by a word of its text */
const BERICHT = [[/boompjes geplant/, { 'Wie?': 'groep 5', 'Wat?': 'zestig boompjes geplant', 'Waar?': 'in Hoorn, naast de school', 'Wanneer?': 'zaterdag', 'Waarom?': 'voor meer schaduw' }], [/kat uit een dakgoot/, { 'Wie?': 'de brandweer', 'Wat?': 'een kat gered', 'Waar?': 'in Meppel, aan de Kerkstraat', 'Wanneer?': 'dinsdag', 'Waarom?': 'de kat durfde niet naar beneden' }], [/honderd kinderboeken/, { 'Wie?': 'meneer Visser', 'Wat?': 'honderd boeken weggegeven', 'Waar?': 'in Goes, de bibliotheek', 'Wanneer?': 'vrijdag', 'Waarom?': 'zijn kinderen zijn groot' }], [/De Otter/, { 'Wie?': 'zwemclub De Otter', 'Wat?': 'drie uur gezwommen', 'Waar?': 'in Weert', 'Wanneer?': 'zondag', 'Waarom?': 'het dak lekt' }], [/fietswerkplaats/, { 'Wie?': 'mevrouw El Amrani', 'Wat?': 'een fietswerkplaats geopend', 'Waar?': 'in Dokkum', 'Wanneer?': 'woensdag', 'Waarom?': 'iedereen kan leren plakken' }]];
const BRONNEN = [[/stoomboot/, ['Trui', 'de stoombootmaatschappij', 'haar zus Koosje', 'reizigers', 'vertellen hoe de reis was', 'kaartjes verkopen']], [/strafregels/, ['Piet', 'meester Vos', 'zichzelf', 'de ouders van Piet', 'zijn gevoel opschrijven', 'vertellen hoe het op school gaat']], [/sterke jongens/, ['Kees', 'de fabriek', 'zijn vriend Jan', 'jongens die werk zoeken', 'vertellen hoe zijn werk is', 'arbeiders vinden']], [/elektrische tram/, ['Anna', 'het trambedrijf', 'zichzelf', 'mensen in de stad', 'haar gevoel opschrijven', 'reizigers lokken']], [/badhotel/, ['Mies', 'het badhotel', 'haar oma', 'mensen die op reis gaan', 'vertellen over haar vakantie', 'gasten lokken']]];
const ALLEBEI = [[/dansten op straat/, 'Op straat waren mensen blij.'], [/tanks reden/, 'Er reden tanks door de straat.'], [/klokken luidden/, 'De klokken luidden.'], [/vliegtuigen over/, 'Er vlogen vliegtuigen over.'], [/gordijnen/, 'Er was licht in de huizen.']];
/** who goes first at each crossing (Dutch rules: from the right goes first, trams before all, the white teeth and an exit give way, straight on before turning) */
const VOORRANG = { rechts: 'B', rechts2: 'A', tanden: 'B', tanden2: 'A', tram: 'B', afslaan: 'A', afslaan2: 'B', uitrit: 'A' };
/** what stands in the food of the label pages: the thing a child may not eat and the word on the label */
const ALLERGEEN = { melk: /melk|boter|yoghurt|cacaoboter/, noten: /hazelno|noot|noten|amandel/, 'pinda’s': /pinda/, tarwe: /tarwe/, haver: /haver/, ei: /\bei\b|eipoeder/ };
const DAG = { ma: 'maandag', di: 'dinsdag', wo: 'woensdag', do: 'donderdag', vr: 'vrijdag' };
/** no right answer on the page itself */
const VRIJ = /^(eigen antwoord|)$/;

/* ---------------------------------------------------------------- the answer that a drawing, a table or a map gives */
const kaal = (s) => low(s).replace(/^(de|het|een) /, ''), num = (s) => { const m = String(s).replace(/(\d)\.(\d{3})\b/, '$1$2').match(/\d+/); return m ? Number(m[0]) : NaN; };
const uiterste = (T, max) => { const e = Object.entries(T).sort((a, b) => (max ? b[1] - a[1] : a[1] - b[1])); return e.length > 1 && e[0][1] !== e[1][1] ? e[0][0] : 'twee tegelijk'; };
const big = (p, n) => (p.bigs.find((x) => x.name === n) || { svg: '', texts: [] });
const rij = (p, t = 0) => Object.fromEntries((p.tables[t] || { rows: [] }).rows.map((r) => [kaal(r[0]), r.slice(1)]));
const attr = (s, n) => Number((s.match(new RegExp(' ' + n + '="(-?[\\d.]+)"')) || [])[1]);
const vormen = (svg, tag, test) => [...svg.matchAll(new RegExp(`<${tag} [^>]*>`, 'g'))].map((m) => m[0]).filter(test);
const kies = (L, tekst) => { const r = L.filter(([re]) => re.test(tekst)); return r.length === 1 ? r[0][1] : `${r.length} verhalen`; };
/** a bar graph: the height of every bar against the lines of its scale; a printed number above a bar must say the same */
const staaf = (p) => { const b = big(p, 'staaf'), S = b.texts.filter((t) => t[1] < 60 && /^\d+$/.test(t[0])).map((t) => [Number(t[0]), t[2]]), L = S.length ? b.texts.filter((t) => t[2] > Math.max(...S.map((x) => x[1])) + 8) : []; if (S.length < 2 || !L.length) return {}; const per = (S[0][1] - S[S.length - 1][1]) / (S[S.length - 1][0] - S[0][0]), T = {}; const B = vormen(b.svg, 'rect', (r) => /fill="#/.test(r) && attr(r, 'width') < 200 && attr(r, 'height') > 0 && Math.abs(attr(r, 'y') + attr(r, 'height') - (S[0][1] - 5)) < 3);
  for (const [n, x] of L) { const r = B.find((q) => Math.abs(attr(q, 'x') + attr(q, 'width') / 2 - x) < 6), g = b.texts.find((t) => /^\d+$/.test(t[0]) && Math.abs(t[1] - x) < 2 && t[2] < 188); const v = r ? attr(r, 'height') / per : NaN; T[n] = g ? (Math.abs(v - num(g[0])) < 0.02 * S[S.length - 1][0] + 0.2 ? num(g[0]) : `de staaf ${n} is ${v.toFixed(1)}, het getal ${g[0]}`) : Math.round(v); } return T; };
/** the time line: the year of every letter, measured between two marks of the scale */
const jaar = (s) => { const m = String(s).match(/^(\d+)( v\. Chr\.)?/) || String(s).match(/jaar (1)/); return m ? (m[2] ? -m[1] : Number(m[1])) : NaN; };
const tijdlijn = (p) => { const b = big(p, 'tijdlijn'), S = b.texts.filter((t) => t[2] === 98).map((t) => [jaar(t[0]), t[1]]).filter((t) => !Number.isNaN(t[0])); if (S.length < 2) return null; const [a, z] = [S[0], S[S.length - 1]]; return { per: Math.abs((z[0] - a[0]) / (z[1] - a[1])), T: Object.fromEntries(b.texts.filter((t) => /^[A-H]$/.test(t[0])).map((t) => [t[0], a[0] + (t[1] - a[1]) * (z[0] - a[0]) / (z[1] - a[1])])) }; };
const vakken = (p) => { const b = big(p, 'vakken'), near = (re, v, i) => b.texts.filter((t) => re.test(t[0])).sort((x, y) => Math.abs(x[i] - v) - Math.abs(y[i] - v))[0][0], O = {}; b.texts.filter((t) => t[0].length > 2).forEach((t) => { O[t[0]] = [near(/^[A-F]$/, t[1], 1), +near(/^[1-4]$/, t[2] - 24, 2)]; }); return O; };
/** a thermometer: the top of the red against the scale beside it */
const graden = (p, it) => { let e = p.$(it.el); for (let i = 0; i < 5 && !/<text/.test(p.$.html(e)); i++) e = e.parent(); const v = p.$.html(e.find('svg').filter((j, x) => /<text/.test(p.$.html(x))).first()), y = {}; [...v.matchAll(/<text[^>]*y="([\d.]+)"[^>]*>([−\d]+)</g)].forEach((m) => { y[m[2]] = Number(m[1]); }); const r = vormen(v, 'rect', (x) => /#D3222A|#D9353F|#D9483F|#E4483B/i.test(x) && attr(x, 'width') < 14)[0]; if (!r || y[20] === undefined || y[0] === undefined) return NaN; const t = (y[0] - 4.4 - attr(r, 'y')) / ((y[0] - y[20]) / 20); return Math.abs(t - Math.round(t)) < 0.3 ? Math.round(t) : NaN; };
const klok = (s) => { const m = String(s).match(/(\d+)\.(\d\d)/); return m ? +m[1] * 60 + +m[2] : NaN; }, uur = (n) => `${Math.floor(n / 60) % 24}.${String(n % 60).padStart(2, '0')} uur`;
/** the strip of the day: how many squares of one hour every colour covers, named by the small key below it */
const strook = (p) => { const b = big(p, 'dagstrook'), T = {}, K = vormen(b.svg, 'rect', (r) => attr(r, 'width') === 15).map((r) => [r.match(/fill="([^"]+)"/)[1], (b.texts.find((t) => t[2] > 80 && Math.abs(t[1] - attr(r, 'x') - 21) < 3) || [])[0]]); vormen(b.svg, 'rect', (r) => attr(r, 'y') === 6).forEach((r) => { const k = K.find((x) => x[0] === r.match(/fill="([^"]+)"/)[1]); if (k) T[k[1]] = (T[k[1]] || 0) + Math.round(attr(r, 'width') / 27.1); }); return T; };
const wip = (svg) => { const s = [0, 0]; vormen(svg, 'rect', (r) => attr(r, 'width') === 26 && attr(r, 'height') === 24).forEach((r) => { const x = attr(r, 'x') + 13; s[x < 0 ? 0 : 1] += Math.abs(x) / 62; }); return s[0] === s[1] ? 'in evenwicht' : s[0] > s[1] ? 'links' : 'rechts'; };

/** a box that has to be ticked: ja or nee, or undefined when the facts decide */
function kruis(p, it, o, i) {
  if (p.id === 'G3-419') { const e = ALLERGEEN[(o.q.match(/geen ([\wé’]+)/) || [])[1]]; return e ? (e.test(low(p.tables[0].rows[0][0])) ? 'ja' : 'nee') : '?'; }
  if (p.id === 'G3-422') { const w = p.bigs.filter((b) => b.name === 'wip'), k = num((it.h.match(/wip (\d)/) || [])[1]); return w[k - 1] ? (wip(w[k - 1].svg) === norm(o.w) ? 'ja' : 'nee') : '?'; }
  if (p.id === 'G3-902') { const s = big(p, 'reclame').svg, c = s.indexOf('translate(504'), A = s.slice(s.indexOf('translate(168'), c), B = s.slice(c), n = (h, re) => (h.match(re) || []).length; const T = [[/groter/, n(B, /scale\(1\.32\)/g) > 0 && !n(A, /scale\(1\.32\)/g)], [/bord/, n(B, /#8CC7E8/g) > n(A, /#8CC7E8/g)], [/slagroom/, n(B, /rx="9" ry="7"/g) > n(A, /rx="9" ry="7"/g)], [/aardbeien/, n(B, /scale\(0\.95\)/g) > n(A, /scale\(0\.95\)/g)], [/munt/, n(B, /M62,52/g) > 0], [/glimt/, n(B, /#F2A33A/g) > n(A, /#F2A33A/g)]].find(([re]) => re.test(o.w)); return T ? (T[1] ? 'ja' : 'nee') : '?'; }
  if (p.id === 'G3-904') { const [w, t] = p.tables[0].rows[0], g = num(t), v = low(o.w).replace(/^een /, ''); return { regenjas: /regen|bui/.test(w), paraplu: /regen|bui/.test(w), zonnebril: /zon/.test(w), pet: /zon/.test(w), laarzen: /regen|bui|sneeuw/.test(w), wanten: g < 5, sjaal: g < 5, 'korte broek': g > 20 }[v] ? 'ja' : 'nee'; }
  void i; return undefined;
}

/** undefined = nothing to work out: the facts decide (a sheet without the table or the drawing of a rule is no matter for that rule) */
const reken = (p, it) => { try { return reken1(p, it); } catch (e) { return undefined; } };
function reken1(p, it) {
  const { id } = p, q = (it.t || '').replace(/ – antwoord$/, ''), T0 = p.tables[0], laatste = p.tables[p.tables.length - 1]; let m; void laatste;
  const cel = (t, r, c) => { const R = (p.tables[t] || { rows: [] }).rows.find((x) => kaal(x[0]) === kaal(r)); return R ? R[c] : undefined; };
  if (it.kind === 'letters' && /^Nummer|nummer|volgorde/i.test(it.h) && STAPPEN[id]) { const L = p.items.filter((x) => x.pi === it.pi && x.kind === 'letters').map((x) => STAPPEN[id].indexOf(x.t)), me = STAPPEN[id].indexOf(q); return me < 0 || L.includes(-1) ? 'een onbekende stap' : String(L.filter((x) => x < me).length + 1); }
  if (id === 'G3-220' && /^Welke letter/.test(it.q)) { const t = tijdlijn(p); return t ? (Object.entries(t.T).find(([, y]) => Math.abs(y - 1969) < 1.5) || ['?'])[0] : '?'; }
  if (id === 'G3-220' && it.kind === 'letters') { const j = (s) => num((s.match(/\((\d{4})\)/) || [])[1]), L = p.items.filter((x) => x.pi === it.pi).map((x) => j(x.t)); return String(L.filter((x) => x < j(q)).length + 1); }
  if (it.kind === 'letters' && /tijdlijn/.test(it.h)) { const t = tijdlijn(p); if (!t) return 'geen tijdlijn'; const y = jaar(q), e = Object.entries(t.T).sort((a, b) => Math.abs(a[1] - y) - Math.abs(b[1] - y))[0]; return e && Math.abs(e[1] - y) < t.per * 9 ? e[0] : `${y} staat niet op de lijn`; }
  if (id === 'G3-733' && it.kind === 'cell' && (m = q.match(/^(\d+) (eeuw|decenni)/))) return `${m[1] * (m[2] === 'eeuw' ? 100 : 10)} jaar`;
  if (id === 'G3-736' && it.kind === 'cell') { const r = T0.rows[p.items.filter((x) => x.pi === it.pi).indexOf(it)]; return q.startsWith(r[0]) ? `${r[1] - r[0]} jaar` : '?'; }
  if (id === 'G3-596' && p.lv === 2 && it.kind === 'fill') { const g = [...p.child.matchAll(/wordt (\d+) cm/g)].map((x) => +x[1]); return g.length === 2 ? `${g[0] - g[1]} cm` : '?'; }
  if (VERHAAL[id] && it.kind === 'fill') return kies(VERHAAL[id], p.child);
  if (id === 'G3-713' && it.kind === 'art') { const t = p.child.split('Schrijf het woord dat mist.')[1].split(/ 2 Wat /)[0].trim(); const n = KETENS.filter((k) => k.join(' ').replace(new RegExp(' ?' + it.key + ' ?'), ' ').trim() === t); return n.length === 1 ? it.key : 'dit is geen keten'; }
  if (id === 'G3-594' && it.kind === 'art') { const k = KETENS[4]; const t = p.child.split('Schrijf het op.')[1].split('Het logboek')[0]; const r = k.filter((w) => !t.includes(` ${w} `)); return r.length === 1 ? r[0] : r.length + ' woorden missen'; }
  if (id === 'G3-594' && it.kind === 'cell') { const r = T0.rows.map((x) => x.map(Number)); return /eerst poppen/.test(q) ? `week ${r.find((x) => x[2] > 0)[0]}` : (m = q.match(/week (\d) samen/)) ? String(r.find((x) => x[0] === +m[1]).slice(1).reduce((a, b) => a + b)) : (m = q.match(/tussen week (\d) en week (\d) pop/)) ? String(r.find((x) => x[0] === +m[1])[1] - r.find((x) => x[0] === +m[2])[1]) : '?'; }
  if (id === 'G3-813' && it.kind === 'ask' && /samenvatting/.test(it.h)) { const d = p.child.split('Een andere klasgenoot'); return kies(SAMENVATTING, /hier/.test(it.h) ? d[1].split('“')[1].split('”')[0] : d[0].split('“')[1].split('”')[0]); }
  if (id === 'G3-241' && ['cell', 'match'].includes(it.kind)) return kies(BERICHT, p.child)[q];
  if (id === 'G3-861' && it.kind === 'cell') { const r = kies(BRONNEN, p.child), k = ['wie', 'voor wie', 'waarom'].findIndex((w) => it.t.startsWith(w + ' –')); return r[2 * k + (/bron 2$/.test(it.t) ? 1 : 0)]; }
  if (id === 'G3-798' && it.kind === 'cell') return /allebei/.test(q) ? kies(ALLEBEI, p.child) : undefined;
  if (id === 'G3-798' && it.kind === 'ask' && /^Welke bron/.test(q)) { const [a, b] = p.tables[0].heads.map((x) => x.split(',')); const w = /mei 1945/.test(a.join()) ? a[0] : b[0], l = /verteld in/.test(a.join()) ? a[0] : b[0]; return `die van ${/op de dag zelf/.test(q) ? w : l}`; }
  if (id === 'G3-201' && it.kind === 'cell') { m = p.child.match(/Hier woonde ([^,]+), geboren (\d{4}), weggevoerd in \d{4}, vermoord in (\d{4})/); return m ? (/Wie/.test(q) ? m[1] : /geboren/.test(q) ? m[2] : `${m[3] - m[2]} jaar`) : '?'; }
  if (id === 'G3-924' && it.kind === 'cell') { const v = Object.values(staaf(p)); return /verschil/.test(q) ? String(v[0] - v[1]) : /tien minuten/.test(q) ? String(10 * v[1]) : '?'; }
  if (id === 'G3-723' && it.kind === 'fill' && /doorlaat|laat branden/.test(q)) { const r = T0.rows.filter((x) => x[1] === 'ja'); return r.length === 1 ? r[0][0].split(' ')[0] : r.length + ' geleiders'; }
  if (id === 'G3-904' && it.kind === 'cell') { const k = (re) => T0.heads.findIndex((h) => re.test(h)), T = (c) => Object.fromEntries(T0.rows.map((r) => [r[0], num(r[c])])); if (/strand/.test(q)) return (T0.rows.filter((r) => /zon/.test(r[1])).sort((a, b) => num(b[2]) - num(a[2]))[0] || [])[0]; if (/binnen/.test(q)) return (T0.rows.find((r) => r.some((x) => /^(heel )?groot$/.test(x))) || [])[0]; if (/regen/.test(q)) { const o = ['heel klein', 'klein', 'groot', 'heel groot'], c = k(/regen/); return uiterste(Object.fromEntries(T0.rows.map((r) => [r[0], o.indexOf(r[c])])), /grootst/.test(q)); } if (/waait/.test(q)) return uiterste(T(k(/wind/)), true); return '?'; }
  if (id === 'G3-216' && it.kind === 'cell') { if ((m = q.match(/telt (\d+) slagen in een halve/))) return String(2 * m[1]); if (p.lv === 2) { const t = p.tables[1].rows; return String(num(t[1][1]) - num(t[0][1])); } const S = staaf(p), h = uiterste(S, true); return /snelst/.test(q) ? h : String(S[h] - S.begin); }
  if (id === 'G3-419' && it.kind === 'ask' && /het (minste|meeste) van/.test(q)) { const w = T0.rows[0][0].split(', '); return /minste/.test(q) ? w[w.length - 1] : w[0]; }
  if (id === 'G3-219') { if (it.kind === 'fill') return uiterste(staaf(p), /verst/.test(q)); if (it.kind !== 'cell') return undefined; const v = T0.rows.map((r) => r.slice(1).map(num).sort((a, b) => a - b)); if (it.kind === 'cell') return /verst/.test(q) ? T0.rows[v.map((x) => x[1]).indexOf(Math.max(...v.map((x) => x[1])))][0] : /bij 2 boeken/.test(q) ? `${v[1][1]} cm` : `${v[1][1] - v[0][1]} cm`; }
  if (id === 'G3-420' && it.kind === 'fill') return String(num(T0.rows[0][2]) - num(T0.rows[0][0]));
  if (id === 'G3-223' && it.kind === 'art') { const s = ['groen', 'geel', 'rood'], a = (p.child.match(/begint met (\w+)/) || [])[1]; return s.includes(a) ? s[(s.indexOf(a) + num(it.t) - 1) % 3] : '?'; }
  if (id === 'G3-223' && it.kind === 'cell') { const v = T0.rows.slice(0, 3).map((r) => num(r[1])); if (/ronde/.test(q)) return `${v[0] + v[1] + v[2]} seconden`; if ((m = q.match(/(\d+) seconden na de start/))) return +m[1] < v[0] ? 'groen' : +m[1] < v[0] + v[1] ? 'geel' : 'rood'; return `${v[2] - v[0]} seconden`; }
  if (id === 'G3-430' && it.kind === 'cell') { const v = (r, c) => num(cel(0, r, c)); return /fietsen met lopen/.test(q) ? `${v('lopen', 1) - v('fiets', 1)} minuten` : /heen en terug/.test(q) ? `${2 * v('auto', 2)} euro` : `de ${(T0.rows.find((r) => r[3] === 'veel') || [])[0]}`; }
  if (id === 'G3-066') { const t = T0.rows.map((r) => klok(r[1])); if (it.kind === 'ask' && /Hoe laat is het laagwater/.test(q)) return `om ${uur(t[1])}`; if (it.kind === 'cell') return uur(t[1] - 90 + (/twee uur/.test(q) ? 120 : /50 minuten later/.test(q) ? 140 : 0)); }
  if (id === 'G3-722' && it.kind === 'fill') { const n = /wordt aangetrokken/.test(p.child) === /bij de noordpool/.test(p.child) ? 'zuidpool' : 'noordpool'; return /^Kant A/.test(q) ? n : n === 'zuidpool' ? 'noordpool' : 'zuidpool'; }
  if (id === 'G3-432' && it.kind === 'fill' && /uitkomt/.test(q)) { const b = big(p, 'route'), P = [86, 122]; for (const r of p.child.matchAll(/Ga (\d) vakjes? naar het (noorden|oosten|zuiden|westen)/g)) { const d = { noorden: [0, -1], oosten: [1, 0], zuiden: [0, 1], westen: [-1, 0] }[r[2]]; P[0] += 40 * r[1] * d[0]; P[1] += 40 * r[1] * d[1]; } const e = b.texts.find((t) => /^[A-G]$/.test(t[0]) && Math.hypot(t[1] - P[0], t[2] - 5.5 - P[1]) < 9); return e ? e[0] : 'geen punt'; }
  if (id === 'G3-604' && it.kind === 'cell') { if (p.lv === 1) return `${strook(p)[it.t.split(' – ')[0]]} uur`; if (p.lv === 2) { const S = strook(p); return /samen/.test(q) ? `${S.bewegen + S.scherm} uur` : (m = q.match(/om (\d+) uur ’s avonds/)) ? `${(+m[1] + 12 + S.slapen) % 24} uur` : '?'; } const S = Object.fromEntries(T0.rows.map((r) => [r[0], num(r[1])])), k = uiterste(S, false); return /kortst/.test(q) ? k : /scheelt/.test(q) ? `${Math.max(...Object.values(S)) - S[k]} uur` : `${7 * S[k]} uur`; }
  if (id === 'G3-709' && it.kind === 'cell') { const V = Object.fromEntries(p.items.filter((x) => /– stemmen$/.test(x.t || '')).map((x) => [x.t.split(' – ')[0], (p.$.html(p.$(x.el).parent()).match(/<path d="M[\d.]+,30 V70"|<path d="M4,66|<path d="M54?,66|<path d="M50,66/g) || []).length])); if (/– stemmen$/.test(it.t)) return String(V[it.t.split(' – ')[0]]); const e = Object.entries(V).sort((a, b) => b[1] - a[1]); if (new Set(Object.values(V)).size !== e.length) return 'gelijke stand'; return /meeste/.test(q) ? e[0][0] : /nummer twee/.test(q) ? e[1][0] : String(e.reduce((a, b) => a + b[1], 0)); }
  if (id === 'G3-898' && it.kind === 'cell') { const v = (re) => num(T0.rows.find((r) => re.test(r[0]))[1]); return (m = q.match(/betaalt (\d+) euro/)) ? `${m[1] * v(/jeugd/)} euro` : `${4 * v(/training/)} uur`; }
  if (id === 'G3-867' && it.kind === 'fill') return String(num(cel(0, 'biologisch', 1)) - num(cel(0, 'scharrel', 1)));
  if (id === 'G3-867' && it.kind === 'cell') { const c = it.t.match(/^([0-3])-(NL|BE|DE)-/); return c ? (/land$/.test(it.t) ? { NL: 'Nederland', BE: 'België', DE: 'Duitsland' }[c[2]] : ['biologisch', 'vrije uitloop', 'scharrel', 'kooi'][c[1]]) : '?'; }
  if (id === 'G3-079' && it.kind === 'cell') { if (p.lv === 2) { const b = num((p.child.match(/(\d+) uur ’s ochtends/) || [])[1]), e = num((p.child.match(/(\d+) uur ’s avonds/) || [])[1]) + 12; return `${/zes dagen/.test(q) ? 6 * (e - b) : e - b} uur`; } const r = (w) => num(cel(0, w, 1)); return `${6 * (r('zo laat ben ik klaar') + 12 - r('zo laat begin ik'))} uur`; }
  if (id === 'G3-714' && it.kind === 'cell') { const r = T0.rows.find((x) => it.t.startsWith('plek ' + x[0])); return r[3] === 'nat' ? 'vijver' : r[2] === 'weinig' ? 'bos' : 'weiland'; }
  if (id === 'G3-863') { const M = [...p.html.matchAll(/<rect x="([\d.]+)" y="12" width="32" height="22"[^>]*#D9483F/g)].map((x) => (x[1] - 50) / 68), T = { A: M[0], B: M[1], C: M[2] }; if (it.kind === 'art' && / cm$/.test(q)) return String(T[q[0]]); if (it.kind === 'cell') return /verst/.test(q) ? uiterste(T, true) : /zwakst/.test(q) ? uiterste(T, false) : (m = q.match(/tussen (\w) en (\w)/)) ? `${Math.abs(T[m[1]] - T[m[2]])} cm` : '?'; }
  if (id === 'G3-725' && it.kind === 'cell') { const S = staaf(p); return /meer dan in de winter/.test(q) ? `${S.zomer - S.winter} kWh` : (m = q.match(/gebruikt (\d+) kWh/)) ? `${m[1] - S.winter} kWh` : '?'; }
  if (id === 'G3-864' && it.kind === 'art') return String(graden(p, it));
  if (id === 'G3-864' && it.kind === 'cell') { const T = (r) => Object.fromEntries(T0.heads.slice(1).map((h, i) => [DAG[h], num(T0.rows[r][i + 1])])), g = T(0); if (/warmst|koudst/.test(q)) return uiterste(g, /warmst/.test(q)); if (/verschil/.test(q)) return `${Math.max(...Object.values(g)) - Math.min(...Object.values(g))} graden`; const r = Object.values(T(1)), d = r.filter((x) => !x).length; return /millimeter/.test(q) ? `${r.reduce((a, b) => a + b, 0)} mm` : `${d} ${d === 1 ? 'dag' : 'dagen'}`; }
  if (id === 'G3-721' && it.kind === 'cell') { const l = num(cel(0, 'één minuut douchen', 1)); const M = [...p.child.matchAll(/Hoeveel liter kost (\d+) minuten douchen/g)].map((x) => +x[1]); if ((m = q.match(/kost (\d+) minuten douchen/))) return `${l * m[1]} liter`; if (/spaar/.test(q)) return `${l * (M[0] - M[1])} liter`; return undefined; }
  if (id === 'G3-583' && it.kind === 'cell') { const T = rij(p); return /grootst/.test(q) ? `op ${uiterste(Object.fromEntries(Object.entries(T).map(([k, r]) => [k, num(r[0])])), true)}` : `${num(T.tapijt[0]) - num(T['natte tegels'][0])} cm`; }
  if (id === 'G3-203' && /– richting$/.test(it.t || '')) { const n = 'ABCDE'.indexOf(it.t[5]), a = /Wiel A draait rechtsom/.test(p.child), W = big(p, 'wielen').texts.length; return n < W ? ((n % 2 === 0) === a ? 'rechtsom' : 'linksom') : '?'; }
  if (id === 'G3-423' && it.kind === 'fill') { const S = staaf(p); return String(S['grote pot'] - S['klein glas']); }
  if (id === 'G3-616' && it.kind === 'cell') { const O = vakken(p); if (p.lv === 1) return (O[it.t.split(' – ')[0].replace(/^(de|het) /, '')] || []).join(''); if (p.lv === 2) { const n = Object.keys(O).find((k) => O[k].join('') === it.t.slice(0, 2)); return n ? `${/station|zwembad/.test(n) ? 'het' : 'de'} ${n}` : '?'; } m = it.t.match(/^van (?:de|het) (\w+) naar (?:de|het) (\w+)/); const [a, b] = [O[m[1]], O[m[2]]], dx = b[0].charCodeAt(0) - a[0].charCodeAt(0), dy = b[1] - a[1]; return dx && dy ? 'schuin' : dx ? (dx > 0 ? 'oosten' : 'westen') : dy > 0 ? 'zuiden' : 'noorden'; }
  if (id === 'G3-427' && it.kind === 'cell') { const [w, f] = T0.rows.map((r) => num(r[1])); return /zes dagen/.test(q) ? `${6 * w} meter` : `${f / w} keer`; }
  if (id === 'G3-868' && it.kind === 'cell' && /^samen/.test(it.t)) return String(T0.rows.slice(0, -1).reduce((a, r) => a + num(r[1]), 0));
  if (id === 'G3-889' && it.kind === 'cell') { const T = Object.fromEntries(T0.rows.map((r) => [r[0], num(r[1])])); return /samen/.test(q) ? `${Object.values(T).reduce((a, b) => a + b, 0)} minuten` : uiterste(T, true); }
  if (id === 'G3-901' && it.kind === 'cell') { const v = T0.rows.map((r) => num(r[1])); return `${/dan nieuw/.test(q) ? v[0] - v[1] : v[1] - v[2]} euro`; }
  if (id === 'G3-076' && VOORRANG[it.id]) return VOORRANG[it.id];
  if (id === 'G3-080' && it.kind === 'fill') { const S = staaf(p); return String(/meer/.test(q) ? S.vrachtwagen - S.binnenschip : S.binnenschip + S.trein); }
  if (id === 'G3-598' && it.kind === 'cell') { const S = staaf(p), k = uiterste(S, false); return /minst/.test(q) ? k : /blijven liggen/.test(q) ? String(num((p.child.match(/liggen er (\d+) snippers/) || [])[1]) - S[k]) : String(S[(q.match(/Hoeveel (\w+?)e? snippers/) || [])[1] === 'rod' ? 'rood' : '?']); }
  if (id === 'G3-226' && it.kind === 'cell') { const S = staaf(p), k = uiterste(S, true), M = { stekelbaarsjes: 'stekelbaars', waterslakken: 'waterslak', libellenlarven: 'libellenlarve', salamanders: 'salamander' }; if (/meest/.test(q)) return Object.keys(M).find((x) => M[x] === k) || '?'; if (/samen/.test(q)) return String(Object.values(S).reduce((a, b) => a + b, 0)); m = q.match(/meer (\w+) dan (\w+)/); return String(S[M[m[1]]] - S[M[m[2]]]); }
  if (id === 'G3-065' && it.kind === 'cell') { const r = T0.rows.find((x) => /leerden vliegen/.test(x[0])).slice(1).map(num), k = r[0] > r[1] ? 0 : 1; return /Bij wie/.test(q) ? T0.heads[k + 1] : String(r[k] - r[1 - k]); }
  if (id === 'G3-729' && it.kind === 'cell') { const s = big(p, 'klas').svg, r = vormen(s, 'rect', (x) => /fill="#FFFFFF"/i.test(x))[0], w = attr(r, 'width'), h = attr(r, 'height'), v = new Set([...s.matchAll(/<path d="M([\d.]+),[\d.]+ V[\d.]+" fill="none" stroke="#D3CBB8"/g)].map((x) => x[1])).size + 1, st = w / v, b = vormen(s, 'rect', (x) => Math.abs(attr(x, 'y') - attr(r, 'y')) < 14 && attr(x, 'height') < 16)[0]; return `${/hoog|breed/.test(q) ? Math.round(h / st) : /digibord/.test(q) ? Math.round(attr(b, 'width') / st) : Math.round(w / st)} meter`; }
  if (id === 'G3-866' && it.kind === 'cell') { m = q.match(/in ([\w-]+) dan in ([\w-]+)\?/); return m ? String(num(cel(0, m[1], 1)) - num(cel(0, m[2], 1))) : undefined; }
  if (id === 'G3-621' && it.kind === 'cell' && /Hoeveel betaal je in totaal|Hoeveel gaat er naar/.test(it.t)) { const v = T0.rows.map((r) => num(r[1])); return `${/totaal/.test(it.t) ? v[0] + v[1] : v[1]} euro`; }
  if (id === 'G3-071' && it.kind === 'cell') { const n = it.t.split(' – ')[0]; const R = p.items.filter((x) => x.kind === 'cell' && x.pi === it.pi && x.t === it.t), k = R.indexOf(it); void n; const row = (p.tables.find((t) => t.heads.includes('provincie')) || { rows: [] }).rows.find((r) => r[0] === n), nr = row && row[k * 2]; return naamBij(p, 'provincies', nr); }
  if (id === 'G3-072' && it.kind === 'cell' && /– stad$/.test(it.t)) return naamBij(p, 'water', it.t.split(' – ')[0]);
  if (id === 'G3-073' && it.kind === 'cell') { const n = naamBij(p, 'europa', it.t[0]); return /hoofdstad$/.test(it.t) ? HOOFD[n] : n; }
  return undefined;
}
/** the name of the place at a letter or number of a map */
const EUR = (n) => (n === 'België' ? [110, 208.8] /* a line leads from the letter to the small country */ : [104.5 + EUROPA[n][0] * 7.43, 295 - (EUROPA[n][1] - 40) * 10.8]);
function naamBij(p, kaart, letter) {
  const e = p.bigs.filter((b) => b.name === kaart).flatMap((b) => b.texts).filter((t) => t[0] === String(letter)); if (e.length !== 1) return `${letter} staat ${e.length} keer op de kaart`; const [, x, y] = e[0];
  if (kaart === 'europa') return Object.keys(EUROPA).map((n) => { const [a, c] = EUR(n); return [n, Math.hypot(a - x, c - y)]; }).sort((a, b) => a[1] - b[1])[0][0];
  const S = Object.entries(GEO[kaart]).filter(([n]) => kaart !== 'water' || (/^\d$/.test(letter) ? /^[A-Z]/.test(n) : /^(de|het) /.test(n))).map(([n, [l, b]]) => { const [a, c] = NLKAART(l, b); return [n, Math.hypot(a - x, c - y)]; }).sort((a, b) => a[1] - b[1]); return S[0][1] < 30 ? S[0][0] : `niets bij ${letter}`;
}
/** a letter or a number that stands in a drawing: the thing at that place */
function plek(p, letter, naam) {
  const { id } = p, eigen = ((PLACE[id] || {})[naam] || [])[2], all = p.bigs.filter((b) => !eigen || b.name === eigen).flatMap((b) => b.texts.map((t) => [...t, b.name])).filter((x) => x[0] === letter); if (all.length !== 1) return `${letter} staat ${all.length} keer in de tekening`; const [, x, y, kaart] = all[0];
  if (['provincies', 'water', 'nlweer', 'europa'].includes(kaart)) { const n = naamBij(p, kaart, letter); return n === naam ? '' : `${naam} ligt niet bij ${letter} (daar ligt ${n})`; }
  if (id === 'G3-081') { const X = Object.fromEntries(p.items.filter((i) => i.kind === it0(p, naam).kind && i.pi === it0(p, naam).pi).map((i) => { const t = p.bigs[0].texts.find((q) => q[0] === i.key) || [0, 0, 0]; return [i.t, [t[1], t[2]]]; })), g = (a, b, i) => !X[a] || !X[b] || X[a][i] < X[b][i]; return g('Aruba', 'Curaçao', 0) && g('Curaçao', 'Bonaire', 0) && g('Saba', 'Sint Eustatius', 0) && g('Sint Maarten', 'Saba', 1) && g('Saba', 'Sint Eustatius', 1) && ['Sint Maarten', 'Saba', 'Sint Eustatius'].every((n) => ['Aruba', 'Curaçao', 'Bonaire'].every((m) => g(n, m, 1) && g(m, n, 0))) ? '' : `${naam} ligt niet bij ${letter}`; }
  if (id === 'G3-432') { const T = big(p, 'windroos').texts.filter((t) => /^[A-D]$/.test(t[0])), w = { 'het noorden': (t) => T.every((o) => o === t || o[2] > t[2]), 'het zuiden': (t) => T.every((o) => o === t || o[2] < t[2]), 'het westen': (t) => T.every((o) => o === t || o[1] > t[1]), 'het oosten': (t) => T.every((o) => o === t || o[1] < t[1]) }[naam], t = T.find((o) => o[0] === letter); return w && t && w(t) ? '' : `${naam} is niet ${letter}`; }
  if (id === 'G3-729') { const s = big(p, 'klas').svg, r = vormen(s, 'rect', (q) => /fill="#FFFFFF"/i.test(q))[0], L = attr(r, 'x'), R = L + attr(r, 'width'), B = attr(r, 'y') + attr(r, 'height'), T = attr(r, 'y'); const w = { 'het digibord': y < T + 30 && x > L + 40, 'de deur': y > B - 26 && (x < L + 60 || x > R - 60), 'de kast': (x < L + 40 || x > R - 40) && y > T + 60 && y < B - 40, 'de leestafel': x > L && x < R && y > T + 20 && y < T + 90 }[naam]; return w ? '' : `${naam} is niet ${letter}`; }
  const P = (PLACE[id] || {})[naam]; return P && Math.hypot(P[0] - x, P[1] - y) < 9 ? '' : `${naam} is niet ${letter}`;
}
const it0 = (p, naam) => p.items.find((i) => i.t === naam) || {};

/* ---------------------------------------------------------------- the rules of the review round */
const LEEG = new Set('een het de van en in op is dat die met voor aan niet wat waar welke wie hoe ik je jij wij we zij hij ze naar bij te om uit er of als dan maar ook nog meer wordt zijn heeft hebben moet mag kan kun wil doe doet doen gaat zie hier daar deze dit dag jouw mijn onze over geen veel twee drie vier eerst later water iemand haar hun door staat ligt trekken meest kleine grote komt komen blijft weer'.split(' '));
const stam = (s) => low(s).split(/[^a-zà-ÿ]+/).filter((w) => w.length > 3 && !LEEG.has(w)).map((w) => w.replace(/(tje|jes|je|en|er|st|t|s|e|n)$/, '').replace(/(.)\1$/, '$1')).filter((w) => w.length > 2);
/** read and found fair: the word is in the question because the question is about it */
const MAG = new Set(['G3-735|mol', 'G3-735|molen']);
/** also true, though the page wants another partner: [what stands left, what stands right]. A page where two rows can change places falls */
const OOK = [[/kan naar buiten|vrije uitloop|^1$/i, /kip kan .*naar buiten/i], [/^0$/, /kip kan .*naar buiten/i]].slice(0, 0).concat([[/ribben|schedel/, /beschermt je lijf/], [/ooglid|wimpers|tranen/, /beschermt je oog/], [/^de (bel|remmen)/, /houdt je veilig/], [/wasmachine|elektrisch licht|koelkast/, /leven werd makkelijker/], [/^Een (appel|burger)/, /ziet er mooier uit/], [/trainer|voorlezer|natuurgids/, /helpt kinderen/]]);
/** a word beside a picture of something else (looked at by the author, one by one) */
const FOUTPLAAT = [[/buizerd/, /su\/(adler|orn)|animals\/eagle/], [/stekelbaars/, /goldfish|fish$/], [/\beik\b/, /buchenblatt|bok/], [/kever|meelworm/, /nyckelpiga|ladybug/], [/zeehond/, /sea ?lion|walrus/], [/veerboot/, /sailboat|segelboot/], [/grutto/, /stork|storch|heron/]];
/** numbers above 1000 that belong to the page: hours of sun and millimetres of rain in a year, people on a square kilometre, codes, years long ago */
const BIGOK = { 'G3-232': [3500, 3000, 2000], 'G3-734': [7300, 5300], 'G3-865': [2400], 'G3-866': [1100, 1200], 'G3-867': [40318, 41237, 42650, 30427, 24653, 35184, 61240], 'G3-882': [123456] };
/** a statement that denies is only printed when the word "niet" is the point of it (each one read) */
const DENY = /\b(niet|geen|nooit)\b/i, DENYOK = new Set(['Zand op een vuurtje helpt, omdat er dan geen lucht bij komt.', 'Een kampvuur dooft als het hout op is, want dan is er geen brandstof.', 'Een straat kan naar iemand genoemd zijn die daar nooit woonde.', 'Rond 1900 bleef eten korter goed, want bijna niemand had een koelkast.', 'Nieuws reisde langzamer, want de meeste huizen hadden geen telefoon.', 'Mensen van toen waren minder slim, want ze hadden geen computer.', 'Ook wat je nog nooit hebt gezien, kan bestaan: een vrouw als loodgieter.']);

/* ---------------------------------------------------------------- the four rules of the review of 23 December 2026 */
const LEEG4 = new Set('een het de van en in op is dat die met voor aan niet wat waar welke wie hoe ik je jij wij we zij hij ze naar bij te om uit er of als dan maar ook nog meer wordt worden zijn heeft hebben moet moeten mag mogen kan kun kunnen wil doe doet doen gaat gaan zie hier daar deze dit jouw mijn over geen veel twee drie vier eerst waarom want omdat altijd nooit goed beter juist alleen soms vaak heel antwoord komt staat hoort noemt'.split(' '));
const stam4 = (s) => [...new Set(low(s).split(/[^a-zà-ÿ0-9]+/).filter((w) => (w.length > 2 || /\d/.test(w)) && !LEEG4.has(w)).map((w) => w.replace(/(tjes|tje|jes|je|en|er|st|t|s|e|n)$/, '').replace(/(.)\1$/, '$1')).filter((w) => w.length > 1 || /\d/.test(w)))];
/** pairs that share a word on purpose (a Roman word and ours) */
const WOORDOK = new Set(['G3-069|straat']);
/** what a good listener says about each story of G3-813, and the one sentence that fits them all */
const NA_VERHAAL = [[/konijn/, /bang dat hij weg was/], [/zwemdiploma/, /zenuwachtig, maar onder water/], [/verhuizen/, /blij met je kamer/], [/op de bank/, /niet gespeeld/], [/schaken/, /lang geoefend/]], ALTIJD = /^vertel eens verder/i;
const PLAAT4 = { grafiek: /^(staaf|grafiek)$/, tijdlijn: /^tijdlijn$/, kaart: /./, plattegrond: /./, legenda: /./ };
/** a given that stands above the task: the first wheel turns this way, so many blocks lie on the left */
const GEGEVEN4 = new Set(['G3-203|cell', 'G3-422|cell', 'G3-075|fill']);
function vier(p, id, bad) {
  const { $ } = p, S = [];
  /* a line that names every choice of the task gives nothing away */
  const ALLES = (it, w) => { const K = [...new Set([...(it.opts || []).map((o) => o.w), ...p.items.filter((x) => x.pi === it.pi && x.kind === it.kind).map((x) => x.key)].filter((k) => k && k !== it.key))].map((k) => stam4(k)).filter((k) => k.length); return K.length > 0 && K.every((k) => k.every((x) => w.includes(x))); };
  /* 1  a true statement, a caption or the question of an open task answers another task of the sheet */
  for (const it of p.items) if (it.kind === 'tf' && it.key === 'waar') S.push([it.pi, it.t, 'a true statement']);
  $('#c [data-w1-part]').each((k, e) => { if (!/data-c3-item/.test($.html(e))) { const h = $(e).find('.l2-head').first().text(); if (h) S.push([k, h, 'a heading']); } $(e).find('.w1-cap').each((q, x) => S.push([k, $(x).text(), 'a caption'])); });
  for (const it of p.items) if (['match', 'ask', 'cell', 'fill', 'sort'].includes(it.kind) && it.key) {
    const Q = stam4((it.t || it.h).replace(/ – (antwoord|woord|feest|jaar)$/, '')), A = stam4(it.key).filter((x) => it.kind === 'sort' || !Q.includes(x)); if (!A.length || !Q.length) continue;
    for (const [pi, s, wat] of S) if (pi !== it.pi) { const w = stam4(s), u = Q.filter((x) => w.includes(x)).length; if (A.every((x) => w.includes(x)) && u && u * 2 >= Q.length && !ALLES(it, w) && !(wat === 'a heading' && GEGEVEN4.has(`${id}|${it.kind}`))) bad(`${wat} answers another task: ${s} (${it.t || it.h} = ${it.key})`); }
  }
  /* 2  a sentence drawn out of a bank belongs to the story that stands above it */
  for (const it of p.items) if (it.kind === 'sort' && /na het verhaal/.test(it.h) && /^(wel|ja)$/.test(it.key) && !ALTIJD.test(it.t)) { const m = NA_VERHAAL.find(([v]) => v.test(low($('#c [data-w1-part="read"],#c [data-w1-part="text"]').text()))); if (!m || !m[1].test(it.t)) bad('a sentence that does not belong to the story: ' + it.t); }
  /* 3  a matching that can be done by a word or by the form of the verb */
  const M = {}; for (const it of p.items) if (it.kind === 'match' && it.t) (M[it.pi] = M[it.pi] || []).push(it);
  for (const L of Object.values(M)) {
    const zelfd = (a, b) => a === b || (Math.min(a.length, b.length) > 3 && (a.startsWith(b) || b.startsWith(a))) || (b.length > 4 && a.includes(b)) || (a.length > 4 && b.includes(a)), X = L.map((x) => [stam4(x.t), stam4(x.key)]);
    L.forEach((x, j) => { if (!WOORDOK.has(`${id}|${x.t}`) && X[j][1].some((w) => X[j][0].some((y) => zelfd(y, w)) && X.every(([o], k) => k === j || !o.some((y) => zelfd(y, w))))) bad(`a word gives the partner away: ${x.t} – ${x.key}`); });
    const f = L.map((x) => String(x.key).split(/[ ,]/)[0]), meer = f.filter((w) => /^[a-z].*en$/.test(w) && !/^(een|geen|tegen|tussen|boven|buiten|binnen|samen|alleen|iedereen|midden|beneden)$/.test(w)).length, een = f.filter((w) => /^(is|heeft|kan|gaat|staat|doet)$|^[a-z]{2,}t$/.test(w) && !/^(met|het|dat|wat|niet|uit|water|licht|nat|zout)$/.test(w)).length;
    if (meer && een) bad('the form of the verb gives a partner away: ' + L.map((x) => x.key).join(' / '));
  }
  /* 4  a graph, a time line, a map or a legend: named and printed, printed and used */
  const kop = low($('#c .l2-head').text() + ' ' + p.items.filter((x) => x.kind !== 'tf').map((x) => x.t || '').join(' ') + ' ' + (REG[id] ? REG[id].ins[p.lv - 1] : '')), big = p.bigs.map((b) => b.name);
  if (/grafiek/.test(kop) && !big.some((b) => PLAAT4.grafiek.test(b))) bad('a graph is named that is not printed');
  if (/(lees|bekijk) de tijdlijn/.test(kop) && !big.includes('tijdlijn')) bad('a time line is named that is not printed');
  if (/(bekijk|lees) de (kaart|plattegrond)|op de kaart staat/.test(kop) && !big.length) bad('a map is named that is not printed');
  if (/legenda/.test(kop) && !/mijn legenda/.test(kop) && !p.bigs.some((b) => b.texts.some((t) => /vierkante kilometer|legenda/.test(t.join(' '))))) bad('a legend is named that is not printed');
  if (big.some((b) => PLAAT4.grafiek.test(b)) && !/grafiek/.test(kop)) bad('a graph is printed and not used');
  if (big.includes('tijdlijn') && !/tijdlijn/.test(kop) && !p.items.some((x) => /^[A-H]$/.test(x.key))) bad('a time line is printed and not used');
}

/** five copies of a level: the same sheet twice? los = the same words in another order count as the same (level 3) */
const druk = (b, los) => { const p = read(b.bodyHtml, b.extraPages[0].bodyHtml), L = b.bodyHtml.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, '|').split(/\|+/).map((x) => x.trim()).filter(Boolean).concat((b.bodyHtml.match(/(?:data-[a-z0-9]+-pic|data-lcs-img|src)="[^"]{0,160}/g) || []), p.bigs.map((x) => x.svg), (b.bodyHtml.match(/<svg[\s\S]*?<\/svg>/g) || []), p.items.map((i) => (i.multi ? i.opts.map((o) => o.q + o.right).sort().join() : i.q + '=' + i.key))); return (los ? L.sort() : L).join('|'); };
const zelfde = (list, los) => { const S = list.map((b) => druk(b, los)); for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) if (S[i] === S[j]) return `${i + 1} = ${j + 1}`; return ''; };

/* ---------------------------------------------------------------- one page */
/** the feasts, the days to remember and the pages about living together: nobody is shown as the example of a faith */
const FEEST = new Set(['G3-710', 'G3-207', 'G3-078', 'G3-201', 'G3-798', 'G3-239', 'G3-077', 'G3-429', 'G3-708']);
const GEHEIM = [/hoofddoek/, /Zwarte Piet/i, /\bbij ons\b.*\b(geloof|moskee|kerk)\b/, /\ballochto/i, /\b(slaafjes|negers?|zigeuner|indianen|eskimo)/i, /\bgroot mens|\bgrote mensen\b|\bdeze mens\b/i, /\b(ongezond|gezond) eten is (goed|slecht)|\b(je bent te dik|afvallen|calorie)/i];
const nietNl = /\b(och|inte|hur|und|avec|une|the|and|with|Sachen|Coche)\b/;
const vol = (s) => new RegExp('(^|[^a-zà-ÿ])' + low(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-zà-ÿ])');
function faults(html, extra) {
  const p = read(html, extra); p.html = html; const f = new Set(), bad = (m) => f.add(m), { id, $ } = p, all = p.child + ' ¶ ' + p.teacher, key = p.parts.Antwoorden || '', flat = low(key), F = FACTS[id] || {};
  if (!REG[id] || !p.lv) { bad('no page'); return { f: [...f], p }; }
  const gat = /undefined|NaN|\[object|\bnull\b|\s,|\.\.(?!\.)|\$\{|\s\.(?!\.)|\|/; if (gat.test(all)) bad('the text has a hole: ' + (all.match(new RegExp('.{0,20}(' + gat.source + ').{0,20}')) || [''])[0]);
  if (/[\u{1F000}-\u{1FFFF}\u2705\u274C]/u.test(all)) bad('an emoji'); if (/www\.|https?:|\.nl\b|\.com\b/.test(all)) bad('a web address');
  const kaalAll = all.replace(/Curaçao/g, 'Curacao').replace(/Fryslân/g, 'Fryslan'); if (/[åäøæÅÄÀÊÎÔÛçêîôûàâ]/.test(kaalAll) || nietNl.test(all)) bad('a foreign word: ' + (all.match(nietNl) || all.match(/.{0,8}[åäøæÅÄÀÊÎÔÛçêîôûàâ].{0,8}/) || [''])[0]);
  for (const re of GEHEIM) if (re.test(all)) bad('a wording we do not print: ' + all.match(re)[0]);
  if (FEEST.has(id) && /#4E7F9E/i.test(html)) bad('the figure with the headscarf'); if (/recht-gesundheit|croix-?rouge|red-?cross/i.test(html)) bad('the red cross, a protected emblem');
  if (/'/.test(all)) bad('a straight quote: ' + all.match(/.{0,12}'.{0,12}/)[0]);
  if (!(p.parts['Zo doe je het'] || '').trim() || Object.values(p.parts).some((x) => !x.trim())) bad('the page for the teacher is not whole');
  if (p.items.length && !key) bad('no key'); if (/[.!?][:,;](?!\))|[.] –/.test(key.replace(/v\.Chr\.:/g, 'v.Chr:'))) bad('two marks beside each other in the key: ' + key.match(/.{0,20}([.!?][:,;]|[.] –)/)[0]);
  { const N = $('#c .c3-num').get().map((e) => Number(p.tx(e))); if (N.some((x, i) => x !== i + 1)) bad('the parts are numbered ' + N.join(', ')); if (N.length === 1) bad('one part with a number'); }
  const lees = p.parts['Lees voor'] || ''; if (/Antwoord:|kruis .* aan: /i.test(lees)) bad('the text read aloud holds the answer');
  const steps = {}, inKey = (w0) => { const w = String(w0).replace(/^(\d+) onder nul$/, (z, n) => n + (n === '1' ? ' graad' : ' graden') + ' onder nul'); const x = low(w).replace(/[.]$/, ''); if (x && !flat.includes(x)) bad('the key does not name ' + w); };
  const L = {}; for (const it of p.items) {
    const R = it.opts.filter((o) => o.right).map((o) => o.w), T = F[it.kind + '|' + it.h] || {};
    if (new Set(it.opts.map((o) => o.w)).size !== it.opts.length) bad('an answer twice: ' + (it.q || it.h));
    if (it.multi) { it.opts.forEach((o, i) => { if ((it.key[i] === '1') !== o.right) bad('the marks and the boxes differ: ' + o.w); let t = kruis(p, it, o, i); if (t === undefined) t = T[o.q]; if (t === undefined) bad(`no fact for: ${it.h} ${o.q}`); else if ((t === 'ja') !== o.right) bad(`wrong: ${o.w} is ${t}`); if (o.right) inKey(o.w); });
      const n = { twee: 2, drie: 3, vier: 4, vijf: 5 }[(it.h.match(/\b(twee|drie|vier|vijf)\b(?: dingen| woorden)?(?: aan|$)/) || [])[1]]; if (n && n !== R.length) bad(`${R.length} right, the heading says ${n}`); if (!R.length) bad('nothing is right'); continue; }
    if (it.opts.length) { if (R.length !== 1) bad(`${R.length} right answers: ${it.q}`); else if (it.key !== R[0]) bad(`the stamp says ${it.key}, the box ${R[0]}: ${it.q}`); }
    if (it.kind === 'tf' && DENY.test(it.t || '') && !DENYOK.has(it.t)) bad('a statement that denies: ' + it.t);
    if (it.kind === 'match' && /^(hij|zij|ze) /i.test(it.key) && !p.items.filter((x) => x.kind === 'match' && x.pi === it.pi).every((x) => /^(hij|zij|ze) /i.test(x.key))) bad('the right side starts with a tell: ' + it.key);
    if (['order', 'steps'].includes(it.kind)) (steps[it.pi] = steps[it.pi] || []).push(Number(it.key));
    if (VRIJ.test(it.key) && it.kind === 'fill') continue;
    if (PLEKID.has(id) && (it.kind === 'art' || (id === 'G3-428' && p.lv === 1)) && it.kind !== 'tf' && /^([A-H]|\d+)$/.test(it.key) && it.t) { const w = plek(p, it.key, it.t); if (w) bad(w); (L[it.pi] = L[it.pi] || []).push(it.key); if (!vol(it.key).test(flat)) bad('the key does not give the letter of ' + it.t); continue; }
    const c = reken(p, it);
    if (c !== undefined) { if (c !== it.key) bad(`the drawing says ${c}: ${it.h} ${it.q} ${it.key}`); if (it.kind !== 'tf' && !['order', 'steps'].includes(it.kind)) inKey(it.key); }
    if (it.kind === 'match' && !it.key) { if (!/plaatje \d/.test(key)) bad('the key names no picture'); continue; }
    const fact = T[it.q]; if (fact === undefined) { if (c === undefined) bad(`no fact for: ${it.kind} ${it.h} ${it.q}`); continue; }
    const [a, W] = [fact.a, fact.w || []]; if (c === undefined && a !== it.key) bad(`wrong: ${it.q} is ${a}, not ${it.key}`);
    if (it.kind === 'ask' && c === undefined) { it.opts.forEach((o) => { if (o.w !== a && !W.includes(o.w)) bad(`an answer nobody has read: ${it.q} ${o.w}`); }); inKey(a); } if (it.kind === 'fill' && c === undefined) inKey(a);
    if (it.kind === 'match') { if (!flat.includes(low(a).replace(/[.,]$/, '').slice(0, 30)) && !/plaatje \d/.test(key)) bad('the key does not name ' + a); const r = $(it.el).closest('.w1-body').find('.l2-card').not('[data-c3-item]').get().map((x) => { const c = $(x).clone(); c.find('svg').remove(); return norm(c.text()); }).filter(Boolean), los = (x) => low(x).replace(/[\s\u00AD]/g, ''), n = r.filter((x) => los(x) === los(a) || ((RECHTS[id] || {})[a] || /^$/).test(x)).length; if (r.length && n !== 1) bad(`the partner of ${it.q} stands ${n} times on the right`); }
  }
  for (const [pi, n] of Object.entries(p.items.filter((x) => x.kind === 'letters' && /^\d$/.test(x.key) && /ummer/.test(x.h)).reduce((a, x) => ((a[x.pi] = a[x.pi] || []).push(+x.key), a), {}))) { const s = n.slice().sort((a, b) => a - b); if (s.some((x, i) => x !== i + 1)) bad('the numbers are not 1 to ' + s.length); if (n.every((x, i) => x === i + 1)) bad('the steps already stand in the right order'); void pi; }
  for (const n of Object.values(steps)) { const s = n.slice().sort((a, b) => a - b); if (s.some((x, i) => x !== i + 1)) bad('the numbers are not 1 to ' + s.length); if (n.every((x, i) => x === i + 1)) bad('the steps already stand in the right order'); }
  for (const l of Object.values(L)) if (new Set(l).size !== l.length) bad('a letter twice');
  /* the answer of a question is not printed in the heading, the level line or the label of the same row */
  for (const it of p.items) if (it.kind === 'match' && it.t && it.key && it.key.length > 3 && !(BEELD.has(id) && !p.$(it.el).closest('.w1-body').find('.l2-card').not('[data-c3-item]').get().some((x) => p.tx(x)))) { const w = low(it.t).split(' ').pop(); if (w.length > 4 && low(it.key).split(/[^a-zà-ÿ]+/).includes(w)) bad(`the label holds the answer: ${it.t} – ${it.key}`); }
  /* the round of the review (2026-12-22): the answer inside the item, two answers that can change places, a picture that shows another thing, big numbers, room to write */
  for (const it of p.items) if (it.kind === 'match' && it.t && it.key && !BEELD.has(id)) { const w = stam(it.t), fout = stam(it.opts.filter((o) => !o.right).map((o) => o.w).join(' ')); for (const k of stam(it.key)) if (w.includes(k) && !fout.includes(k) && !MAG.has(id + '|' + k)) bad(`the item holds a word of its answer (${k}): ${it.t} – ${it.key}`); }
  for (const g of Object.values(p.items.filter((x) => x.kind === 'match').reduce((a, x) => ((a[x.pi] = a[x.pi] || []).push(x), a), {}))) for (const a of g) for (const b of g) if (a !== b && OOK.some(([l, r]) => l.test(a.t) && r.test(b.key)) && OOK.some(([l, r]) => l.test(b.t) && r.test(a.key))) bad(`two answers can change places: ${a.t} / ${b.t}`);
  for (const it of p.items) { const s = `${it.t || it.w || ''} #${it.pic || ''}`; for (const [w, re] of FOUTPLAAT) if (w.test(low(it.t || '')) && re.test(it.pic || '')) bad(`the picture shows another thing: ${s}`); }
  
  { const N = (p.child.match(/\d+/g) || []).filter((x) => !/^0\d/.test(x)).map(Number).filter((n) => n > 1000 && !(n >= 1200 && n <= 2130) && !(BIGOK[id] || []).includes(n)); if (N.length) bad('a number above 1000: ' + N[0]); }
  if (p.lv === 3) $('#c [data-w1-part="write"]').each((i, e) => { const n = $(e).find('[data-dk-writerow]').length; if (n < 3 && !$(e).find('[data-nl2-kort]').length) bad(`${n} lines to write on at level 3`); });
  for (const it of p.items) if (it.kind === 'letters' && it.key === '0') bad('counting to nothing');
  { const N = $('#c .c3-num').length, K1 = (key.match(/(?:^|\n|\s)(\d)\. (?:t\/m|en) (\d)\. eigen/g) || []).flatMap((x) => { const m = x.match(/(\d)\. (?:t\/m|en) (\d)/); return Array.from({ length: m[2] - m[1] + 1 }, (_, i) => +m[1] + i); }); $('#c [data-w1-part]').each((i, e) => { const n = Number(p.tx($(e).find('.c3-num').get(0) || '') || 0); if (N && n && /^(write|draw)$/.test($(e).attr('data-w1-part')) && !K1.includes(n) && !new RegExp(`(^|\\s)${n}\\. `).test(key)) bad('no line in the key for task ' + n); }); }
  { const kaal = (x) => low(x).replace(/[\s\u00a0]+/g, ' ').replace(/[.…]/g, '').trim(), S = kaal(key); for (const it of p.items) if (it.kind === 'match' && it.t && it.key && !S.includes(kaal(it.t) + ' – ' + kaal(it.key))) bad(`the key names the row by other words than the page: ${it.t}`); }

  vier(p, id, bad);
  /* a letter that has to be written stands in a drawing or a text of the sheet; the child page never shows an answer */
  for (const it of p.items) if (['art', 'letters'].includes(it.kind) && /^[A-H]$/.test(it.key) && !p.bigs.some((b) => b.texts.some((t) => t[0] === it.key)) && !new RegExp('(^|\\s)' + it.key + '(\\s|$)').test(p.child)) bad(`the letter ${it.key} of ${it.t} is not on the sheet`);
  if (/c3-ans/.test(html)) bad('an answer stands on the page of the child'); if (id === 'G3-223' && p.lv === 1 && /#E4483B|#F2A33A|#4CAF50/i.test(html)) bad('the lamps are already coloured');
  /* the whole answer is printed in its own question */
  for (const it of p.items) if (it.kind === 'ask' && it.t && it.key) { const w = stam(it.t), k = stam(it.key); if (k.length && k.every((x) => w.includes(x)) && !stam(it.opts.filter((o) => !o.right).map((o) => o.w).join(' ')).some((x) => w.includes(x))) bad(`the question prints its answer: ${it.t} – ${it.key}`); }
  if (/data-dk-pic="[^"]*sinterklaas[^"]*piet/i.test(html)) bad('a picture we do not print');
  return { f: [...f], p };
}
/* ---------------------------------------------------------------- the whole batch: over all types and their five copies */
const zin = (x) => low(x).replace(/[^a-zà-ÿ0-9]+/g, ' ').trim();
/** the choice questions of a type: { question|answer: [right, wrong…] }, the closed items per level, and what the tasks tell each other */
function meet(id, list) {
  const Q = {}, L = { 1: new Set(), 2: new Set(), 3: new Set() }, lek = new Set();
  for (const [lv, b, v] of list) {
    const p = read(b.bodyHtml, b.extraPages[0].bodyHtml), { $ } = p; const deel = $('#c [data-w1-part]').get().map((e) => { const c = $(e).clone(); c.find('style').remove(); return [/data-c3-item/.test($.html(e)) && !/^(read|lees|text|art|zie)$/.test($(e).attr('data-w1-part')) ? low(norm(c.find('*').contents().filter((i, n) => n.type === 'text').map((i, n) => $(n).text()).get().join(' '))) : '', $(e).attr('data-w1-part')]; });
    for (const it of p.items) {
      if (it.kind === 'ask' && it.opts.length > 2) { const r = it.opts.find((o) => o.right).w; Q[zin(it.t || it.h) + '|' + zin(r)] = [r, ...it.opts.filter((o) => !o.right).map((o) => o.w)]; }
      if (['ask', 'tf', 'sort'].includes(it.kind)) L[lv].add(zin(it.t || it.h) + (it.kind === 'ask' ? '' : ''));
      /* an answer of two words or more, letter for letter in another task of the same sheet that asks something too */
      if (['ask', 'fill', 'cell'].includes(it.kind) && it.key && zin(it.key).split(' ').length > 2) deel.forEach(([t, k], i) => { if (i !== it.pi && t && vol(zin(it.key)).test(zin(t)) && !(it.opts || []).some((o) => !o.right && vol(zin(o.w)).test(zin(t)))) lek.add(`${id} level ${lv} copy ${v}: task ${i + 1} prints the answer of another task: ${it.key}`); });
    }
  }
  return { Q, L, lek: [...lek] };
}
function oordeel(M) {
  const out = []; let r = 0, n = 0; const lang = (a) => a.slice(1).every((w) => w.length < a[0].length);
  for (const [id, m] of Object.entries(M)) {
    const V = Object.values(m.Q), k = V.filter(lang).length; r += k; n += V.length; if (V.length > 1 && k / V.length > 0.5) out.push(`${id}: the right option is the longest in ${k} of ${V.length} questions`);
    const d = [...m.L[3]], nw = d.filter((x) => !m.L[1].has(x) && !m.L[2].has(x)).length; if (d.length > 1 && nw * 2 < d.length) out.push(`${id}: only ${nw} of ${d.length} closed items of level 3 are new`); out.push(...m.lek);
  }
  if (n > 100 && (r / n > 0.38 || r / n < 0.28)) out.push(`the batch: the right option is the longest in ${Math.round((100 * r) / n)} % of ${n} questions`);
  return { out, r, n };
}
const batch = (ids) => { const M = {}; for (const id of ids) { const t = loadType(id), l = []; for (const lv of [1, 2, 3]) for (let v = 1; v < 6; v++) l.push([lv, build(t, lv, v), v]); M[id] = meet(id, l); } const o = oordeel(M); if (o.n) console.log(`batch: the right option is the longest in ${o.r} of ${o.n} choice questions (${Math.round((1000 * o.r) / o.n) / 10} %)`); batch.M = M; return o.out; };
/** a title is cut into lines between its parts (printTitle, hard spaces); a part wider than the place beside the name is broken in the middle of a word. Widths of Baloo 2 700, in hundredths of the letter size */
const BREED = {"20":" ’","22":",.","24":":","27":"iìíîï","28":"jl","29":"!","30":"IÌÍÎÏ","36":"-","38":"1","39":"t","40":"r","41":"J","42":"f","48":"7sz","49":"?cç","50":"×","51":"Lx","52":"23÷","53":"5Favàáâãäå","54":"ESekyèéêëýÿ–","55":"TÈÉÊË","56":"689Zg","57":"YuÝðùúûü","58":"CPbdhnopqÇÞñòóôõöøþ","59":"4","60":"0KRX","61":"Bß","62":"AVÀÁÂÃÄÅ","66":"DGUÙÚÛÜ","67":"HNÑ","70":"OQÐÒÓÔÕÖØ","78":"w","79":"M","83":"æ","84":"m","85":"W","87":"Æ"}, LETTER = Object.fromEntries(Object.entries(BREED).flatMap(([w, l]) => [...l].map((x) => [x, +w])));
const K3 = require(path.join(WG, 'types/_shared/native/_nl-world-3-kit.js')), ALL3 = require(path.join(WG, 'types/_shared/native/_nl-world-3-pages.js')).ALL;
const tebreed = (title) => K3.brk(title).split(' ').filter((d) => [...d.replace(/\u00a0/g, ' ')].reduce((a, x) => a + (LETTER[x] || 60), 0) > 1255);
const titels = () => Object.entries(ALL3).flatMap(([id, p]) => tebreed(p.title).map((d) => id + ': the title breaks inside a word: ' + d));
const places = (p) => p.items.map((it) => (it.multi ? it.key : it.opts.length ? it.opts.findIndex((o) => o.right) : ['order', 'steps', 'letters'].includes(it.kind) ? it.key : ['cell', 'fill', 'art'].includes(it.kind) ? it.q + '=' + it.key : it.q)).join('|');
module.exports = { faults, build };
if (require.main !== module) return;

(async () => {
  const t0 = Date.now(), types = {}, nl = require(path.join(WG, 'i18n/strings.nl.json')), titles = {};
  for (const x of Object.values(nl.types || nl)) if (x && x.title) titles[x.title] = (titles[x.title] || 0) + 1;
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); continue; } types[id] = t;
    const S = resolveStrings(id, 'nl', t), ins = [1, 2, 3].map((l) => withLevelInstruction(S, id, l, 'nl').instruction), sk = t.skillSentence && t.skillSentence.nl;
    ok(norm(S.title) === norm(K.ty(REG[id].title)) && S.title.length <= 70, `${id} title: ${S.title}`); ok(titles[S.title] === 1, `${id} title used ${titles[S.title]} times`);
    ok(new Set(ins).size === 3 && ins.map(norm).join() === REG[id].ins.map((x) => norm(K.ty(x))).join(), `${id} level instructions`); ok(sk && sk.full.length >= 40 && sk.full.length <= 95, `${id} skill sentence ${sk && sk.full.length}`);
    ok((t.ageRangeByLocale || {}).nl === '8-10', `${id} is not marked for groep 5`);
    if (NEW[id]) { let threw = false; try { t.build({ difficulty: 1, locale: 'de' }, { rng: makeRng('1') }); } catch (e) { threw = true; } ok(threw && t.onlyLocales.includes('nl'), `${id} prints another language`); }
  }
  let pages = 0; const clean = {};
  for (const id of IDS) for (const lv of [1, 2, 3]) {
    if (!types[id]) continue; const seen = {}, pos = {}, sigs = [], at = [], one = {}; let yes = 0, tfs = 0, lang = 0, langN = 0; const qs = new Set(), vijf = [];
    for (let s = 1; s <= SEEDS; s++) {
      let b; try { b = build(types[id], lv, s); } catch (e) { seen['throws: ' + e.message] = s; continue; }
      if (s < 6) { const w = build(types[id], lv, s, s + 5 * lv); if (w.bodyHtml !== b.bodyHtml || w.extraPages[0].bodyHtml !== b.extraPages[0].bodyHtml) seen['the wave numbers its copies through the levels and gets another page'] = s; }
      pages++; const { f, p } = faults(b.bodyHtml, b.extraPages[0].bodyHtml); f.forEach((x) => { seen[x] = seen[x] || s; }); if (s === 1) clean[id + '|' + lv] = b;
      if (s < 6) { vijf.push(b); sigs.push(b.bodyHtml + b.extraPages[0].bodyHtml); at.push(places(p)); }
      p.items.forEach((it) => { if (it.multi || !it.opts.length || ['sort', 'tableau'].includes(it.kind)) return; const k = it.opts.length, i = it.opts.findIndex((o) => o.right); if (it.kind === 'tf') { tfs++; if (i === 0) yes++; } else { (pos[k] = pos[k] || Array(k).fill(0))[i]++; const r = it.opts[i].w.length; if (!qs.has(it.q)) { qs.add(it.q); langN++; if (it.opts.every((o, j) => j === i || o.w.length < r - 3)) lang++; } } });
    }
    ok(!Object.keys(seen).length, `${id} level ${lv}: ` + Object.entries(seen).slice(0, 4).map(([k, s]) => `${k} (seed ${s})`).join('; '));
    ok(new Set(sigs).size === sigs.length, `${id} level ${lv}: copies 1 to 5 repeat a page`);
    { const z = zelfde(vijf, lv === 3); ok(!z, `${id} level ${lv}: copies ${z} are the same sheet`); }
    if (at[0] && at[0].includes('|')) ok(at[0] !== at[1], `${id} level ${lv}: copies 1 and 2 have the same answer places ${at[0]}`);
    if (langN >= 4) ok(lang / langN <= 0.76, `${id} level ${lv}: the longest answer is right in ${lang} of ${langN} questions`);
    if (SEEDS >= 200) { for (const [k, a] of Object.entries(pos)) { const n = a.reduce((x, y) => x + y, 0); if (n >= 200) ok(a.every((x) => Math.abs(x / n - 1 / k) < (n <= SEEDS ? 0.14 : 0.11)) /* one question a page and five copies: 2, 2 and 1 is the most even */, `${id} level ${lv}: the right answer sits ${a.map((x) => Math.round(100 * x / n)).join('/')} %`); } if (tfs >= 200) ok(Math.abs(yes / tfs - 0.5) < 0.12, `${id} level ${lv}: ${Math.round(100 * yes / tfs)} % are true`); }
  }
  if (PA === 1) batch(Object.keys(REG).filter((x) => !ONLY.length || ONLY.includes(x))).concat(titels()).forEach((x) => ok(!x, x));
  let shots = 0; if (!args.includes('--no-render')) {
    const puppeteer = require('puppeteer'), fs = require('fs'), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), OUT = fs.mkdtempSync(path.join(require('os').tmpdir(), 'nlw3-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage();
    try { for (const id of IDS) for (const lv of [1, 2, 3]) for (let s = 1; s <= SWEEP; s++) { const S = resolveStrings(id, 'nl', types[id]), w = withLevelInstruction(S, id, lv, 'nl'); try { const r = await renderInstance({ type: types[id], theme: null, difficulty: lv, locale: 'nl', strings: { title: w.title, instruction: w.instruction, ...(w.printTitle ? { printTitle: w.printTitle } : {}), source: 'locale' }, variant: s, page, outDir: OUT, baseName: 'x' }); shots++; const bad = [].concat(r.qa.lints || [], r.qa.verify || []); ok(!bad.length, `${id} level ${lv} copy ${s}: ${JSON.stringify(bad).slice(0, 240)}`); } catch (e) { ok(false, `${id} level ${lv} copy ${s}: ${String(e.message).slice(0, 200)}`); } } } finally { await browser.close(); fs.rmSync(OUT, { recursive: true, force: true }); }
  }
  /* poison */
  // waar / niet waar: no signal word, no careful word and no rhythm tells the answer (_vf-words.js), over the copies the wave prints
  let poisons = 0; if (PA === 1) { const G = VF.gate('wave-yqh-nl', { only: ONLY, poison: !args.includes('--no-poison') }); ok(true); G.faults.forEach((x) => ok(false, 'waar / niet waar: ' + x)); G.poisons.forEach(([n, found]) => { poisons++; ok(found, 'poison waar / niet waar: ' + n + ' is not found'); }); }
  if (!args.includes('--no-poison')) {
    const first = (id, lv, fn, want, extraFn) => { if (!IDS.includes(id)) return; const b = clean[id + '|' + lv]; if (!b) return ok(false, `poison ${id}: no page`); const e = b.extraPages[0].bodyHtml, c = faults(b.bodyHtml, e).f, h = fn ? fn(b.bodyHtml) : b.bodyHtml, x = extraFn ? extraFn(e) : e, d = faults(h, x).f; poisons++; ok(!c.length, `poison ${id}: the clean page fails: ${c[0]}`); ok((h !== b.bodyHtml || x !== e) && d.some((q) => want.test(q)), `poison ${id} level ${lv} ${want}: not found (${d.slice(0, 2).join('; ')}${h === b.bodyHtml && x === e ? 'nothing changed' : ''})`); };
    const setKey = (id, v) => (h) => h.replace(new RegExp(`(data-c3-item="${id}" data-c3-key=")([^"]*)`), (z, a, o) => a + (typeof v === 'function' ? v(o) : v)), swapKeys = (re) => (h) => { const k = [...h.matchAll(re)]; const set = (x, w) => x.replace(/data-c3-key="[^"]*"/, `data-c3-key="${w}"`); return k.length > 1 ? h.replace(k[0][0], '\u0001').replace(k[1][0], set(k[1][0], k[0][1])).replace('\u0001', set(k[0][0], k[1][1])) : h; };
    const LET = swapKeys(/data-c3-item="b\d+" data-c3-key="([A-H1-5])"/g), NUM = swapKeys(/data-c3-item="n\d" data-c3-key="(\d)"/g), FIL = swapKeys(/data-c3-item="w\d" data-c3-key="([^"]+)"/g), VAL = swapKeys(/data-c3-item="v\d+" data-c3-key="([^"]+)"/g);
    const flip = (id) => (h) => h.replace(new RegExp(`data-c3-item="${id}"[\\s\\S]*?(?=data-c3-item=|$)`), (z) => { const o = [...z.matchAll(/data-c3-opt="([^"]+)" data-c3-right="(\d)"/g)], g = o.findIndex((x) => x[2] === '1'), n = (g + 1) % o.length; let i = -1; return z.replace(/data-c3-right="\d"/g, () => { i++; return `data-c3-right="${i === n ? 1 : 0}"`; }).replace(/data-c3-key="[^"]*"/, `data-c3-key="${o[n][1]}"`); });
    const GAP = swapKeys(/data-c3-item="t\d" data-c3-key="([^"]+)"/g), TH = swapKeys(/data-c3-item="g\d" data-c3-key="([^"]+)"/g);
    const ART = swapKeys(/data-c3-item="b\d+" data-c3-key="([A-H]|\d+)"/g), LX = swapKeys(/data-c3-item="b\d+" data-c3-key="([^"]+)"/g), CEL = swapKeys(/data-c3-item="c\d+" data-c3-key="([^"]+)"/g), cel = (n, v) => setKey('c' + n, v);
    void GAP; void TH; void FIL;
    for (const id of ['G3-068', 'G3-070', 'G3-074', 'G3-217', 'G3-420', 'G3-423', 'G3-712', 'G3-720', 'G3-726', 'G3-731', 'G3-732', 'G3-929', 'G3-432', 'G3-729']) first(id, 1, ART, /is niet/); first('G3-215', 3, ART, /is niet/); first('G2-592', 2, ART, /is niet/);
    for (const [id, lv] of [['G3-071', 1], ['G3-072', 2], ['G3-073', 1], ['G3-081', 1], ['G3-903', 1]]) first(id, lv, ART, /ligt niet bij/);
    for (const id of ['G3-220', 'G3-232', 'G3-733', 'G3-736', 'G3-610', 'G3-594']) first(id, 1, LX, /the drawing says/);
    for (const [id, lv] of [['G3-071', 2], ['G3-072', 3], ['G3-073', 3], ['G3-241', 2], ['G3-861', 2], ['G3-616', 1], ['G3-616', 2], ['G3-616', 3], ['G3-604', 1], ['G3-864', 2], ['G3-714', 3], ['G3-733', 1], ['G3-736', 2], ['G3-066', 3], ['G3-201', 2], ['G3-598', 3], ['G3-226', 3], ['G3-709', 2], ['G3-725', 3], ['G3-863', 2], ['G3-904', 3], ['G3-430', 2], ['G3-721', 2], ['G3-889', 3], ['G3-065', 3], ['G3-219', 2], ['G3-223', 2]]) first(id, lv, CEL, /the drawing says|wrong:/);
    first('G3-924', 3, cel(1, '1'), /the drawing says/); first('G3-216', 2, cel(1, '1'), /the drawing says/); first('G3-427', 3, cel(1, '1 meter'), /the drawing says/); first('G3-898', 2, cel(1, '1 euro'), /the drawing says/); first('G3-901', 2, cel(1, '1 euro'), /the drawing says/); first('G3-867', 2, cel(1, 'kooi'), /the drawing says/); first('G3-868', 3, cel(1, '1'), /the drawing says/); first('G3-866', 2, cel(1, '1'), /the drawing says/); first('G3-203', 2, cel(1, 'geen kant'), /the drawing says/); first('G3-079', 3, cel(1, '1 uur'), /the drawing says/); first('G3-621', 2, cel(1, '1 euro'), /the drawing says/);
    for (const id of ['G3-609', 'G3-596', 'G3-600', 'G3-075', 'G3-722', 'G3-723', 'G3-080', 'G3-423', 'G3-219', 'G3-867', 'G3-420']) first(id, 3, (h) => h.replace(/(data-c3-item="w\d" data-c3-key=")([^"]*)/g, (z, a, o) => (/stroom$|door/.test(o) ? z : a + 'iets anders')), /the drawing says/); first('G3-432', 2, setKey('w1', 'Z'), /the drawing says/); first('G3-713', 1, setKey('h1', 'koe'), /the drawing says/); first('G3-594', 2, setKey('h1', 'koe'), /the drawing says/); first('G3-223', 1, setKey('l2', 'paars'), /the drawing says/);
    first('G3-076', 1, (h) => { const m = h.match(/data-c3-item="(rechts2?|tanden2?|tram|afslaan2?|uitrit)"/); return m ? flip(m[1])(h) : h; }, /the drawing says/); for (const [id, lv] of [['G3-419', 1], ['G3-813', 2], ['G3-066', 2], ['G3-798', 2]]) first(id, lv, flip('q1'), /the drawing says|wrong:/);
    for (const [id, lv] of [['G3-419', 2], ['G3-422', 1], ['G3-902', 2], ['G3-904', 1]]) first(id, lv, (h) => h.replace(/data-c3-right="(\d)"([\s\S]*?)data-c3-right="(\d)"/g, (z, a, m, b) => `data-c3-right="${1 - a}"${m}data-c3-right="${1 - b}"`), /wrong:|stamp|marks/);
    for (const [id, lv] of [['G3-928', 1], ['G3-069', 1], ['G3-078', 1], ['G3-429', 1], ['G3-708', 1], ['G3-882', 1], ['G3-077', 1], ['G3-876', 1], ['G3-202', 1], ['G3-067', 1], ['G3-916', 1], ['G3-584', 1]]) first(id, lv, (h) => { const m = h.match(/data-c3-item="([rsq]\d)"/); return m ? flip(m[1])(h) : h; }, /wrong:/);
    for (const [id, lv] of [['G3-724', 1], ['G3-415', 1], ['G3-707', 1], ['G3-076', 1], ['G3-239', 1]]) first(id, lv, VAL, /wrong:/); first('G3-074', 2, LX, /the drawing says|wrong:/);
    /* the drawing, the table or the text changes, the answers stay */
    first('G3-616', 1, (h) => h.replace(/(<text x=")([\d.]+)("[^>]*>)(kerk|station|molen)</, (z, a, x, m, n) => a + (Number(x) > 300 ? Number(x) - 186 : Number(x) + 186) + m + n + '<'), /the drawing says/); first('G3-080', 3, (h) => h.replace(/(<text[^>]*>)(\d\d)(<\/text>)(?=[\s\S]{0,400}binnenschip|)/g, (z, a, n, b) => (n === '20' || n === '40' || n === '60' ? z : a + '99' + b)), /the drawing says/); first('G3-863', 1, (h) => h.replace(/<rect x="([\d.]+)"( y="12" width="32" height="22"[^>]*#D9483F)/, (z, x, r) => `<rect x="${Number(x) + 68}"${r}`), /the drawing says/);
    first('G3-422', 1, (h) => h.replace(/(<rect x=")(-?[\d.]+)(" y="-[\d.]+" width="26")/g, (z, a, x, b) => a + (Number(x) < 0 ? -75 : 235) + b), /wrong:|marks/); first('G3-604', 1, (h) => h.replace(/(<rect x="12" y="6" width=")([\d.]+)/, (z, a, w) => a + (Number(w) - 54.2)), /the drawing says/); first('G3-432', 2, (h) => h.replace(/Ga (\d) vakjes? naar het (oosten|westen)/, (z, n, r) => `Ga ${n} vakjes naar het ${r === 'oosten' ? 'westen' : 'oosten'}`), /the drawing says/);
    first('G3-722', 3, (h) => h.replace(/wordt (aangetrokken|afgestoten)/, (z, w) => 'wordt ' + (w === 'aangetrokken' ? 'afgestoten' : 'aangetrokken')), /the drawing says/); first('G3-232', 1, (h) => h.replace(/(<text x=")([\d.]+)("[^>]*>D<)/, (z, a, x, b) => a + (Number(x) + 60) + b), /the drawing says/); first('G3-071', 1, (h) => h.replace(/<text x="[\d.]+"( y="[\d.]+"[^>]*>1<)/, '<text x="20"$1'), /ligt niet bij/); first('G3-864', 1, (h) => h.replace(/(<rect x="[\d.]+" y=")([\d.]+)("[^>]*fill="#(?:D3222A|D9353F|D9483F|E4483B))/, (z, a, y, b) => a + (Number(y) + 14) + b), /the drawing says/);
    const plus = (s) => (h) => h.replace(/<\/div>/, ' ' + s + '</div>');
    first('G3-223', 1, (h) => h.replace('fill="#FFFFFF"', 'fill="#E4483B"'), /already coloured/); first('G3-223', 1, (h) => h.replace('data-c3-item="l1"', 'data-c3-item="l1" class="c3-ans"'), /an answer stands/);
    first('G3-428', 1, (h) => h.replace(/>C<\/text>/g, '></text>'), /not on the sheet|0 keer/); first('G3-068', 1, (h) => h.replace(/(data-c3-item="b\d+" data-c3-key=")[A-H]"/, '$1H"'), /not on the sheet/);
    const V = ['G3-928', 1];
    first(...V, plus('undefined'), /hole/); first(...V, plus('een|twee'), /hole/); first(...V, plus('\u{1F600}'), /emoji/); first(...V, plus('www.school.nl'), /web address/); first(...V, plus('och inte'), /foreign/); first(...V, plus('Zwarte Piet'), /do not print/); first(...V, plus('een groot mens'), /do not print/); first(...V, plus('de slaafjes'), /do not print/); first(...V, plus("'s morgens"), /straight quote/); first('G3-710', 1, (h) => h.replace('fill="', 'fill="#4E7F9E" data-x="'), /headscarf/); first(...V, plus('<i data-c3-pic="recht-gesundheit"></i>'), /red cross/); first(...V, plus('1100 gram'), /above 1000/);
    first('G3-712', 1, (h) => { const i = h.indexOf('data-c3-item="s1"'), m = [...h.slice(0, i).matchAll(/>([A-Z][^<>]{10,90}\.)</g)].pop(); return m ? h.slice(0, m.index + 1) + m[1].replace(' ', ' niet ') + h.slice(m.index + 1 + m[1].length) : h; }, /denies|no fact/); first('G3-070', 1, (h) => h.replace(/(data-c3-item="v1" data-c3-key=")/, '$1Hij '), /tell/);
    first('G3-074', 1, (h) => h.replace(/(class="c3-num"[^>]*>)1</, '$10<'), /numbered/); first('G3-074', 1, null, /not whole/, (e) => e.replace(/(data-c3-teacher="1"[^>]*>)[^<]*</, '$1<')); first('G3-070', 1, null, /does not name|no key|does not give/, (e) => e.replace(/stalknecht|verzorgt/g, 'x')); first('G3-074', 1, null, /two marks/, (e) => e.replace(/ · /, '., '));
    first('G3-610', 1, (h) => { let i = 0; return h.replace(/(data-c3-item="b\d" data-c3-key=")\d/g, (z, a) => a + ++i); }, /right order/); first('G3-070', 1, (h) => h.replace(/(data-c3-item="b\d" data-c3-key=")[A-E]/g, '$1A'), /letter twice/);
    first('G3-708', 1, (h) => h.replace(/(data-c3-item="v1" data-c3-key=")[^"]*/, '$1De dokter, school, slaan, vrienden, zeggen en geboortekaartje'), /holds a word/);
    const brok = (h, k) => h.replace(new RegExp(`data-w1-part="${k}"[\\s\\S]*?(?=data-w1-part=|$)`), (z) => { let i = 0; return z.replace(/ data-dk-writerow="1"/g, (y) => (i++ < 2 ? y : '')).replace(/ data-nl2-kort="1"/g, ''); });
    for (const id of ['G3-223', 'G3-722', 'G3-609']) first(id, 3, (h) => brok(h, 'write'), /lines to write/); first('G3-616', 3, null, /no line in the key/, (e) => e.replace(/\b[23]\. /g, ''));
    { const id = 'G3-609', lv = 3; if (IDS.includes(id)) { const b = clean[id + '|' + lv]; poisons++; ok(zelfde([b, b, build(types[id], lv, 2)]) === '1 = 2', 'poison: a copy that is the same as another is not found'); } }
    /* the four kinds of the review of 23 December, each made on a clean page (first() asks that the page is quiet before) */
    { const lees4 = (h) => read(h, '').items, kopje = (t) => (h) => h.replace(/<\/div>\s*$/, `<div data-w1-part="zie"><div class="l2-head">${t}</div></div></div>`), taak = (h, k) => lees4(h).find((x) => x.kind === k && x.t && x.key), zet = (it, v) => (h) => h.replace(new RegExp(`(data-c3-item="${it.id}" data-c3-key=")[^"]*`), (z, a) => a + v);
      for (const [id, lv, k] of [['G3-215', 1, 'match'], ['G3-924', 1, 'sort'], ['G3-721', 2, 'cell']]) first(id, lv, (h) => { const it = taak(h, k); return it ? kopje(`${it.t} ${it.key}.`)(h) : h; }, /a heading answers another task/);
      for (const [id, k] of [['G3-215', 'match'], ['G3-924', 'sort']]) first(id, 1, (h) => { const it = taak(h, k), w = lees4(h).find((x) => x.kind === 'tf' && x.key === 'waar' && h.includes(x.t)); return it && w ? h.replace(w.t, `${it.t} ${it.key}.`) : h; }, /a true statement answers another task/);
      first('G3-813', 3, (h) => { const p = read(h, ''), it = p.items.find((x) => x.kind === 'sort' && x.key === 'wel' && h.includes(x.t)), t = low(p.$('#c [data-w1-part="read"],#c [data-w1-part="text"]').text()); return it ? h.replace(it.t, /konijn/.test(t) ? 'Dus je hebt lang geoefend, en nu heb je gewonnen?' : 'Dus jullie waren bang dat hij weg was?') : h; }, /does not belong to the story/);
      first('G3-215', 1, (h) => { const it = taak(h, 'match'); return zet(it, `${stam4(it.t)[0]} bewegen`)(h); }, /a word gives the partner away/);
      first('G3-215', 1, (h) => { const [a, b] = lees4(h).filter((x) => x.kind === 'match'); return zet(b, 'helpt je bij het lopen')(zet(a, 'helpen je bij het zitten')(h)); }, /the form of the verb gives a partner away/);
      first('G3-215', 1, kopje('Lees de grafiek.'), /a graph is named that is not printed/); first('G3-215', 1, kopje('Lees de tijdlijn.'), /a time line is named that is not printed/); first('G3-215', 1, kopje('Bekijk de kaart.'), /a map is named that is not printed/); first('G3-215', 1, kopje('Lees de legenda.'), /a legend is named that is not printed/);
      first('G3-226', 3, (h) => h.replace(/ grafiek/g, ' zin'), /a graph is printed and not used/); first('G3-078', 1, (h) => h.replace(/ tijdlijn/g, ' zin'), /a time line is printed and not used/); }
    /* the rules of the whole batch, each with its own fault */
    if (PA === 1 && batch.M) {
      const vraag = (r, w) => [r, ...w], leeg = { 1: new Set(), 2: new Set(), 3: new Set() }, wil = (M, re, naam) => { poisons++; ok(oordeel(M).out.some((x) => re.test(x)), `poison batch: ${naam} is not found`); };
      wil({ X: { Q: { a: vraag('het langste antwoord', ['kort', 'ook']), b: vraag('nog een lang antwoord', ['kort', 'ook']), c: vraag('kort', ['veel langer', 'ook']) }, L: leeg, lek: [] } }, /X: the right option is the longest in 2 of 3/, 'the longest right option of a type');
      { const Q = {}; for (let i = 0; i < 120; i++) Q[i] = i % 2 ? ['het langste antwoord', 'kort', 'ook'] : ['kort', 'een lang antwoord', 'ook']; wil({ X: { Q, L: leeg, lek: [] } }, /the batch: the right option is the longest in 50 %/, 'the share of the batch'); const Z = {}; for (let i = 0; i < 120; i++) Z[i] = i % 10 ? ['kort', 'een lang antwoord', 'ook'] : ['het langste antwoord', 'kort', 'ook']; wil({ X: { Q: Z, L: leeg, lek: [] } }, /the batch: the right option is the longest in 10 %/, 'a right option that is hardly ever the longest'); }
      poisons++; ok(tebreed('Echt luisteren: samenvatten en doorvragen').length === 1 && !tebreed('Echt luisteren: samenvatten en vragen').length, 'poison titles: a word that breaks is not found');
      wil({ X: { Q: {}, L: { 1: new Set(['a', 'b', 'c']), 2: new Set(), 3: new Set(['a', 'b', 'd']) }, lek: [] } }, /only 1 of 3 closed items of level 3 are new/, 'a level 3 that repeats level 1');
      const id = Object.keys(batch.M).find((x) => Object.values(batch.M[x].Q).some((a) => a[0].split(' ').length > 3)); if (id) { let gevonden = false; for (const lv of [1, 2, 3]) for (let v = 1; v < 6 && !gevonden; v++) { const b = build(loadType(id), lv, v), p = read(b.bodyHtml, b.extraPages[0].bodyHtml), it = p.items.find((x) => x.kind === 'ask' && zin(x.key).split(' ').length > 2); if (!it || p.$('#c [data-w1-part]').length < 2) continue; const h = b.bodyHtml.replace(/<\/div>\s*$/, '') + `<div data-w1-part="tf"><div data-c3-item="zz">${it.key}</div></div></div>`; if (meet(id, [[lv, { bodyHtml: h, extraPages: b.extraPages }, v]]).lek.length) gevonden = true; } poisons++; ok(gevonden, 'poison batch: an answer printed by another task is not found'); }
    }
  }
  console.log(`verify-nl-world-3: ${pass} passed, ${fails.length} failed | ${IDS.length} types, ${pages} pages read, ${shots} rendered, ${poisons} poisons | ${Math.round((Date.now() - t0) / 1000)} s`);
  fails.slice(0, Number(opt('show', 60))).forEach((x) => console.log('  FAIL ' + x.slice(0, 420))); process.exit(fails.length ? 1 : 0);
})();
