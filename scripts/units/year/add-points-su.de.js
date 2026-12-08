#!/usr/bin/env node
/**
 * Daily Teaching System, German Sachunterricht (2026-12-08): the teaching points of the German Sachunterricht pages of
 * batches SU-1 (G1-751 … G1-768, Level Sets yfi and yfk), SU-2 (G2-676 … G2-702, yfj and yfl) and SU-3 (G3-708 …
 * G3-736, yfm). Same shape as add-points-f3f.literacy.js. Every page goes to ONE point:
 *
 *   MAP   onto the point of the graph that already teaches its skill (the lesson of the year design that hands the page
 *         out stands on that point, beside the older pages of the point);
 *   NEW   a point of its own, where no point of the graph teaches the skill (most Sachunterricht pages: the German
 *         school's own topics, e.g. the Ernährungskreis, KAI, Notruf 112, the Stockwerke des Waldes).
 *
 * The curriculum line of a NEW point is the Länder cite of its lesson in the year design
 * (scripts/units/year/design.de.sachunterricht.json `cites`: NRW, Bayern, Sachsen), written into the crosswalks of the
 * three Länder registries; the KMK registry `de` has no Bildungsstandards for Sachunterricht, and the curricula of the
 * other languages have not been read for these points yet. A mapped point keeps its rows: a Sachunterricht lesson shows
 * the cites of its own design row on the page (scripts/units/assemble.js, option (a) of the year design's record).
 *
 *   node scripts/units/year/add-points-su.de.js      (refuses to run twice)
 * Then: node scripts/teaching-graph/build-points.js · scripts/curricula/build-de-nw.js, build-de-by.js, build-de-sn.js
 * (and every other build-<x>.js) · scripts/teaching-graph/gates.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const file = (f) => path.join(REPO, f);
const read = (f) => fs.readFileSync(file(f), 'utf8');
const jsonLike = (raw, obj) => {   // keeps the file's indent and line ends
  const indent = (/^\{\r?\n(\s+)"/.exec(raw) || [, ' '])[1];
  let out = JSON.stringify(obj, null, indent); if (raw.includes('\r\n')) out = out.replace(/\n/g, '\r\n');
  return out + (/\r?\n$/.test(raw) ? (raw.includes('\r\n') ? '\r\n' : '\n') : '');
};
// strands of strand-map.json
const PL = 'Science — Plants', AN = 'Science — Animals', AH = 'Science — Animals & Habitats', LS = 'Life Science', PS = 'Physical Science',
  SC = 'Science', MR = 'Science — Materials & Recycling', HB = 'Science — Human Body', SS = 'Social Studies', SAFE = 'Social Studies / Safety',
  RS = 'Road Safety', NU = 'Health — Nutrition';
// NEW points: tp, strand, the page, the design lesson (grade + its exact title), the skill
const P = (tp, strand, type, lesson, skill) => ({ tp, grade: tp.split(':')[0], strand, types: [type], lesson, skill });
const POINTS = [
  // ── Klasse 1 (SU-1) ────────────────────────────────────────────────────────────────────────────────────────────────
  P('1:be-seen-in-the-dark', RS, 'G1-758', 'Sehen und gesehen werden', 'Tell why a driver sees a child in light clothes, with reflectors and a light sooner in the dark, and choose what helps one to be seen'),
  P('1:tree-parts', PL, 'G1-754', 'Der Baum: Wurzel, Stamm und Krone', 'Name the parts of a tree (root, trunk, branch, twig, crown, leaf) and tell a broadleaf tree from a conifer'),
  P('1:tree-leaves-fruits', PL, 'G1-764', 'Laubbäume an ihren Blättern erkennen', 'Identify common broadleaf trees (oak, chestnut, maple, beech, lime) by their leaves and fruits, after collecting leaves outside'),
  P('1:my-day', SS, 'G1-755', 'Mein Tag: morgens, mittags, abends', 'Put the parts of one\'s own day in order and tell what belongs to the morning, the midday and the evening'),
  P('1:festivals-of-the-year', SS, 'G1-766', 'Feste im Jahreslauf', 'Put the festivals of the school year in their order through the year and tell how a family celebrates one'),
  P('1:my-timeline', SS, 'G1-756', 'Meine Zeitleiste: von der Geburt bis heute', 'Put pictures of one\'s own life from baby to school child in order on a timeline'),
  P('1:fact-or-fiction', SS, 'G1-757', 'Wahr oder erfunden? Sachbuch und Märchen', 'Tell a sentence about something real from one that is made up, as in a non-fiction book and a fairy tale'),
  P('1:spring-flowers', PL, 'G1-765', 'Frühblüher erkennen', 'Name early spring flowers (snowdrop, crocus, daffodil, tulip …) and tell that they grow from a bulb or tuber'),
  P('1:pet-care', AN, 'G1-761', 'Haustiere richtig pflegen', 'Tell what a pet needs and how often (feeding, water, cleaning, exercise) and keep a care plan for a week'),
  P('1:dog-cat-body-language', AN, 'G1-768', 'Hund und Katze verstehen', 'Read what a dog or a cat shows with its body (friendly, afraid, angry) and how to behave safely with it'),
  P('1:animal-products', AN, 'G1-751', 'Was uns die Tiere geben', 'Tell which farm animal gives us milk, eggs, wool, honey and other products'),
  P('1:nutrition-circle', NU, 'G1-762', 'Der Ernährungskreis', 'Place foods in the fields of the German food circle and tell which fields we should eat a lot of and which only a little'),
  // ── Klasse 2 (SU-2) ────────────────────────────────────────────────────────────────────────────────────────────────
  P('2:pocket-money', SS, 'G2-676', 'Einkaufen mit Taschengeld', 'Plan a purchase with pocket money: is the money enough, how much is left, and what one saves for'),
  P('2:safe-by-bus', RS, 'G2-680', 'Unterwegs zu Fuß, mit Bus und Bahn', 'Take the bus safely: wait at the stop, get on and off in the right order, and cross the road only after the bus has gone'),
  P('2:scooter-course', RS, 'G2-681', 'Mit dem Roller durch den Parcours', 'Ride a scooter safely through a course (braking, curves, looking back) with a helmet'),
  P('2:air-takes-space', PS, 'G2-682', 'Luft ist nicht nichts', 'Show in experiments that air takes up space and can push (a glass under water, a balloon in a bottle)'),
  P('2:fire-useful-dangerous', SAFE, 'G2-684', 'Feuer: nützlich und gefährlich', 'Tell where fire helps us and where it is dangerous, and the rules for matches, candles and a fire'),
  P('2:fire-protection-school', SAFE, 'G2-685', 'Brandschutz in unserer Schule', 'Find the fire protection of the school (fire extinguisher, escape route sign, alarm, assembly point) and the steps of a fire drill'),
  P('2:emergency-call', SAFE, 'G2-686', 'Notruf 112 und erste Hilfe', 'Make an emergency call to 112 with the W-questions and help an injured person until help comes'),
  P('2:water-is-liquid', PS, 'G2-690', 'Wasser ist flüssig', 'Explore water: it flows, takes the shape of its vessel, forms drops, and some materials soak it up'),
  P('2:dissolving', PS, 'G2-691', 'Was löst sich in Wasser?', 'Test which materials dissolve in water (salt, sugar) and which do not (sand, oil)'),
  P('2:avoid-waste', MR, 'G2-693', 'Müll vermeiden und wiederverwenden', 'Choose what avoids waste (lunch box, refill bottle, reuse) and put the rest in the right bin'),
  P('2:save-water-energy', SC, 'G2-694', 'Wasser und Strom sparen', 'Tell which things in the home need electricity or water and how to save both'),
  P('2:meadow-plants', PL, 'G2-696', 'Pflanzen der Wiese bestimmen', 'Name common meadow plants (dandelion, daisy, clover …) and know the poisonous plants one must not touch or eat'),
  P('2:food-chains', AH, 'G2-698', 'Wer frisst wen? Nahrungsketten', 'Put food chains of the meadow and the hedge in order, starting with the plant'),
  P('2:tool-safety', SAFE, 'G2-699', 'Werkzeuge sicher benutzen', 'Tell what a tool is for (hammer, saw, screwdriver, pliers, drill) and the rules for using it safely'),
  P('2:stable-tower', PS, 'G2-700', 'Ein Turm, der stehen bleibt', 'Build a tower that stays standing and find what helps (a wide base, heavy parts below), testing it with a wobble test'),
  P('2:rolling-vehicles', PS, 'G2-701', 'Fahrzeuge bauen, die rollen', 'Build a vehicle that rolls, test it on a ramp and change only one thing at a time'),
  P('2:build-to-plan', PS, 'G2-702', 'Nach Plan bauen: Modellzeichnung und Bauwerke', 'Follow and draw a building plan step by step, and tell what buildings and bridges are built from'),
  // ── Klasse 3 (SU-3) ────────────────────────────────────────────────────────────────────────────────────────────────
  P('3:childrens-rights', SS, 'G3-708', 'Kinder haben Rechte', 'Match examples to the children\'s rights of the UN convention and tell a right from a wish'),
  P('3:festivals-religions', SS, 'G3-710', 'Feste und Bräuche verschiedener Kulturen', 'Match customs to the festivals of different religions and cultures (Christmas, Easter, Ramadan and Eid, Hanukkah, Diwali …)'),
  P('3:media-safety', SAFE, 'G3-711', 'Medien klug nutzen', 'Use media wisely: what one may not give away on the internet, and what to do when something online feels wrong'),
  P('3:forest-food-web', AH, 'G3-713', 'Nahrungsnetz im Wald und der Mensch', 'Put a forest food chain in order, tell what happens when one link is missing, and judge what protects or harms the forest'),
  P('3:compare-habitats', LS, 'G3-714', 'Lebensräume vergleichen: Wald, Wiese und Teich', 'Compare habitats (forest, meadow, pond) by measured temperature, light and wetness, and the plants and animals that live there'),
  P('3:grain-types', PL, 'G3-715', 'Getreidearten erkennen', 'Name the parts of a cereal plant and tell the cereals (wheat, rye, barley, oats) by their ears'),
  P('3:grain-to-bread', SS, 'G3-716', 'Vom Korn zum Brot', 'Put the steps from grain to bread in order and compare baking in a bakery and in a bread factory'),
  P('3:changes-of-state', PS, 'G3-719', 'Eis, Wasser, Wasserdampf', 'Observe water freeze, melt, evaporate and condense, and use these words in an experiment record'),
  P('3:save-water', SC, 'G3-721', 'Wasser ist kostbar: schützen und sparen', 'Tell what saves and what wastes water, calculate with litres, and why clean water is precious'),
  P('3:magnet-poles', PS, 'G3-722', 'Magnete: Pole und Kraft', 'Find that like poles push apart and unlike poles pull together, and compare the strength of magnets by a measurement'),
  P('3:electric-circuit', PS, 'G3-723', 'Ein Stromkreis: Leiter und Nichtleiter', 'Build a simple circuit with a battery, a bulb and wires, test conductors and insulators, and know the circuit symbols'),
  P('3:electricity-safety', SAFE, 'G3-724', 'Sicher mit Strom umgehen', 'Find the dangers of electricity at home and the rule against each one'),
  P('3:energy-sources', PS, 'G3-725', 'Strom erzeugen und Energie sparen', 'Tell renewable energy sources from those that run out, and how to save energy'),
  P('3:the-eye', HB, 'G3-726', 'Das Auge', 'Name the parts of the eye, how the pupil changes in light and dark, and how to protect the eyes'),
  P('3:good-and-bad-secrets', SAFE, 'G3-728', 'Mein Körper gehört mir: Gefühle und Grenzen', 'Tell a good secret from a bad one, know that one may tell a bad secret, and where children get help (a trusted person, the Nummer gegen Kummer)'),
  P('3:safe-bicycle', RS, 'G3-731', 'Das verkehrssichere Fahrrad', 'Name the parts that make a bicycle roadworthy (brakes, lights, reflectors, bell) and wear a helmet'),
  P('3:anticipate-traffic-dangers', RS, 'G3-732', 'Gefahren im Verkehr vorausdenken', 'Think ahead in traffic: the blind spot of a lorry, where to wait, and what could happen next in a situation'),
  P('3:timeline-decades', SS, 'G3-733', 'Zeitleiste: Jahr, Jahrzehnt, Jahrhundert', 'Read a timeline in years, decades and centuries and calculate with them'),
  P('3:stone-age', SS, 'G3-734', 'Leben in der Steinzeit', 'Compare life in the Stone Age with life today and tell how people became settled'),
  P('3:inventions', SS, 'G3-736', 'Erfindungen verändern den Alltag', 'Put the development of an invention in order (the bicycle) and tell how inventions made work easier'),
];
// MAP: the page → the point that already teaches its skill (the lesson that hands it out stands there)
const MAP = {
  'G1-752': '1:healthy-habits',        // Zähneputzen nach KAI: brushing teeth, what is good for the teeth
  'G1-753': 'K:seasons',               // Tiere im Winter: what the season does to animals (migration, hibernation)
  'G1-759': '1:road-signs',            // Mein Schulweg: signs on the way to school and where to cross
  'G1-760': 'K:plant-needs',           // Versuch: Was braucht die Kresse? light and water
  'G1-763': 'K:fruit-vegetable',       // Erntekalender: fruits and vegetables and when they are ripe
  'G1-767': 'K:road-safety',           // safe and dangerous places to cross, the steps of crossing
  'G2-677': '2:ad-detective',          // Werbedetektiv: can the promise of the ad be true?
  'G2-678': 'K:birds-eye-view',        // a plan of the classroom seen from above
  'G2-679': '1:city-suburb-town',      // village or town: where there is what, how people live
  'G2-683': 'K:weather-ready',         // the safe thing to do in a thunderstorm, heat and black ice
  'G2-687': 'K:community-helpers',     // jobs of our town and what they are for
  'G2-688': '2:day-and-night',         // the sun gives light and warmth; day and night come from the Earth turning
  'G2-689': '1:shadows-near-far',      // how a shadow forms, near and far from the light
  'G2-692': '1:ask-a-grown-up',        // dangerous liquids: only a grown-up uses them; hazard symbols
  'G2-695': '1:caring-for-places',     // our schoolyard: use it and protect it
  'G2-697': '1:habitats-needs',        // animals of the meadow and the hedge: who lives where
  'G3-709': '3:ways-to-decide',        // an election in the class and in the town: steps, counting, who decides
  'G3-712': '2:habitats-adaptations',  // the storeys of the forest and what lives in each
  'G3-717': '2:plant-parts',           // the parts of the potato plant and which part we eat
  'G3-718': '2:where-it-comes-from',   // where our food comes from: grown here or brought from far away
  'G3-720': '3:water-cycle',           // the water cycle and the weather
  'G3-727': '2:healthy-habits-why',    // protect the body (noise, sun, drugs) and why
  'G3-729': '3:map-scale',             // from a model to a map: key, scale and distances
  'G3-730': '3:continents-oceans',     // our place in the district, the Land, Germany and Europe
  'G3-735': '3:primary-secondary',     // sources of the past in our town: what kind of source is it?
};
const UNREAD = 'not yet read against this curriculum';
const REVIEW = 'German Sachunterricht, 2026-12-08: the Länder lines the German designer of the year gave the lesson (design.de.sachunterricht.json `cites`); read again by the German note writer with the unit';
const LAND = { 'de-nw': 'nw', 'de-by': 'by', 'de-sn': 'sn' };
const code = (tp) => 'READINESS:' + tp.split(':')[1];

// the design rows by grade and title (the single source of the cites)
const design = JSON.parse(read('scripts/units/year/design.de.sachunterricht.json'));
const rowOf = (p) => {
  const rows = design[p.grade].units.flatMap((u) => u.lessons).filter((l) => l.title === p.lesson);
  if (rows.length !== 1) throw new Error(p.tp + ': ' + rows.length + ' design rows of Klasse ' + p.grade + ' carry the title "' + p.lesson + '"');
  return rows[0];
};
const out = [];
const pts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const existing = new Set(pts.map((p) => p.id));
for (const [t, tp] of Object.entries(MAP)) if (!existing.has(tp)) throw new Error(t + ': no point ' + tp);
const strands = JSON.parse(read('frontend/content/teaching-graph/strand-map.json')).strands;
for (const p of POINTS) { if (!strands[p.strand]) throw new Error(p.tp + ': strand "' + p.strand + '" is not in strand-map.json'); rowOf(p); }
{
  const f = 'frontend/content/teaching-graph/extra-points.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) { if (existing.has(p.tp) || j.points.some((x) => x.tp === p.tp)) throw new Error(p.tp + ' exists: this script ran before'); j.points.push({ tp: p.tp, grade: p.grade, strand: p.strand, code: code(p.tp), skill: p.skill }); }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/teaching-graph/type-additions.json', raw = read(f), j = JSON.parse(raw);
  const all = Object.assign({}, MAP); for (const p of POINTS) for (const t of p.types) { if (all[t]) throw new Error(t + ' twice'); all[t] = p.tp; }
  for (const [t, tp] of Object.entries(all)) { if (j.types[t]) throw new Error(t + ' is listed already'); j.types[t] = tp; }
  const want = [];
  for (let n = 751; n <= 768; n++) want.push('G1-' + n);
  for (let n = 676; n <= 702; n++) want.push('G2-' + n);
  for (let n = 708; n <= 736; n++) want.push('G3-' + n);
  const missing = want.filter((t) => !all[t]); if (missing.length || Object.keys(all).length !== want.length) throw new Error('types not covered exactly: ' + missing.join(' '));
  out.push([f, jsonLike(raw, j)]);
}
const curricula = fs.readdirSync(file('frontend/content/curricula')).filter((d) => fs.existsSync(file(`frontend/content/curricula/${d}/crosswalk-authored.json`)));
let rowsWritten = 0;
for (const c of curricula) {
  const f = `frontend/content/curricula/${c}/crosswalk-authored.json`, raw = read(f), j = JSON.parse(raw);
  const holder = j.points || j;
  const fw = JSON.parse(read(`frontend/content/curricula/${c}/framework.json`));
  const ids = new Set(fw.nodes.map((n) => n.id));
  for (const p of POINTS) {
    if (holder[p.tp]) throw new Error(c + ': ' + p.tp + ' is authored already');
    if (LAND[c]) {
      const cites = rowOf(p).cites[LAND[c]] || [];
      for (const id of cites) if (!ids.has(id)) throw new Error(c + ' ' + p.tp + ': ' + id + ' is not in framework.json');
      holder[p.tp] = cites.length
        ? { rows: cites.map((id) => ({ id, rel: 'teaches' })), why: 'The German year design of Sachunterricht teaches this point with the lesson "' + p.lesson + '" on ' + cites.join(' and ') + '.', review: REVIEW }
        : { none: 'the year design names no line of this Land for the lesson', why: 'The German year design of Sachunterricht teaches this point with the lesson "' + p.lesson + '" and cites the curricula of the other Länder for it; read this Land\'s Lehrplan again with the unit.', review: REVIEW };
      rowsWritten += cites.length;
    } else if (c === 'de') {
      holder[p.tp] = { none: 'the KMK has no Bildungsstandards for Sachunterricht', why: 'The point is Sachunterricht content (the lesson "' + p.lesson + '" of the German year design).', review: REVIEW };
    } else {
      holder[p.tp] = { none: UNREAD, why: 'The point was added on 2026-12-08 for the German Sachunterricht year design; no unit of this language teaches it yet. Read it again when one does.', review: REVIEW };
    }
  }
  out.push([f, jsonLike(raw, j)]);
}
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log('points added: ' + POINTS.length + '; types mapped: ' + (Object.keys(MAP).length + POINTS.length) + ' (' + Object.keys(MAP).length + ' onto existing points); Länder rows written: ' + rowsWritten + '; curricula: ' + curricula.length);
