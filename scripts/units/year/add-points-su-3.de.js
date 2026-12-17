#!/usr/bin/env node
/**
 * Daily Teaching System, German Sachunterricht Klasse 3 (Batch DE-SU-D, G5, 2026-12-17): the teaching points of the
 * German Klasse-3 Sachunterricht pages of the su-de-3d engine (types/_shared/su-de-3d.js; the grade-3 NEEDS rows
 * de-su-26 … de-su-31, de-su-43 … de-su-51 and de-su-53 … de-su-72 of frontend/content/units/lists/de-sachunterricht-add.json)
 * and of the seven German twins G3-860 … G3-866 (an English page whose content is US-shaped, made again for Germany:
 * German history on the double timeline, German old sources, German goods, centimetres, °C, mm, a map of Germany).
 * Same shape as add-points-su-2.de.js. Every page goes to ONE point:
 *
 *   NEW   the 33 points the German Klasse-3 year needed and the graph did not have; their ids are the ones the list rows
 *         already name (3:production-and-price, 3:food-waste, … 3:compass-and-sun);
 *   MAP   the two NEEDS rows whose point the graph already has (3:seasons-weather, 3:read-the-label), and each twin onto
 *         the point of the English page it stands in for (G3-863 under 3:magnet-distance, …).
 *
 * The made-German grade-2/3 pages (a German page added to an existing type) keep their points: nothing to write.
 * It writes extra-points.json, type-additions.json and order.json (each read and written in one pass, at the moment of
 * writing, so a builder working beside it keeps its own entries). The curriculum lines of the NEW points are not written
 * here (frontend/content/curricula/ is outside this batch): each list row carries its lines ("line"), and the crosswalks
 * get them with the next curriculum pass.
 *
 *   node scripts/units/year/add-points-su-3.de.js      (refuses to run twice)
 * Then: node scripts/teaching-graph/build-points.js · scripts/teaching-graph/gates.js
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
const SS = 'Social Studies', HE = 'Health', NU = 'Health — Nutrition', SAFE = 'Social Studies / Safety', ES = 'Earth Science',
  PS = 'Physical Science', PL = 'Science — Plants', AN = 'Science — Animals';
const P = (tp, strand, type, skill) => ({ tp, grade: '3', strand, types: [type], skill });
const POINTS = [
  P('3:production-and-price', NU, 'G3-867', 'Read the producer code on an egg (0 organic, 1 free-range, 2 barn, 3 cage), match each digit to how the hens live, compare the prices and give a reason for one\'s own choice'),
  P('3:food-waste', NU, 'G3-868', 'Tell food that can still be eaten (a wrinkly apple, stale bread, food past its best-before date that looks and smells fine) from food that must go (mould, a bulging tin, use-by date passed) and give tips against waste'),
  P('3:potato', PL, 'G3-869', 'Name the parts of the potato plant (tuber, seed potato, stem, leaves, flower, berry), put the year on the potato field in order and know that the green parts and berries are poisonous'),
  P('3:water-pollution', ES, 'G3-886', 'Sort what may go down the drain from what belongs in the bin or the hazardous-waste collection, and put the way of waste water through the sewage plant back to the river in order'),
  P('3:first-aid-small-injuries', HE, 'G3-887', 'Match small injuries (graze, nosebleed, bee sting, burn, splinter) to the first step, know the emergency number 112 and put the steps of the recovery position in order'),
  P('3:map-types', SS, 'G3-888', 'Match questions to the map that answers them (city map, hiking map, weather map, road map) and the map symbols to their map, and tell what a map shows that a photo does not'),
  P('3:media-functions', SS, 'G3-889', 'Sort media uses into entertainment, information, contact and learning, keep a three-day media diary and think about which use one could do without'),
  P('3:sustainable-shopping', SS, 'G3-901', 'Choose the better buy for the environment in pairs (returnable bottle, regional apples, cloth bag, loose vegetables, one big pot) and match the Blauer Engel, organic and Fairtrade labels to what they mean'),
  P('3:beauty-ideals', HE, 'G3-902', 'Compare a real photo with an edited advertising photo, find what was changed, tell a true statement from an advertising promise and say something one likes about oneself'),
  P('3:weather-in-german-cities', ES, 'G3-903', 'Read a weather table of German cities (temperature, rain, hours of sun), find the warmest, wettest and sunniest city, calculate differences and explain why the coast is milder in winter'),
  P('3:weather-forecast-online', ES, 'G3-904', 'Read a three-day forecast (weather, temperature, wind), match who needs which information (farmer, sailor, hikers), look up the forecast for one\'s own town and check it afterwards'),
  P('3:wolf-and-dog', AN, 'G3-928', 'Sort traits into wolf, dog or both, know that the dog descends from the wolf and that wolves live in Germany again, and choose the safe way to behave with a strange dog'),
  P('3:water-plants', PL, 'G3-929', 'Sort pond plants into the zones where they grow (reed bed, floating leaves, free-floating) and match each to how it stays up (air in leaf and stem, hollow stalks)'),
  P('3:animals-in-water', AN, 'G3-412', 'Sort water animals by how they breathe (gills, lungs, first gills then lungs) and by where they lay their eggs, and put the dragonfly\'s life in order'),
  P('3:our-district', SS, 'G3-413', 'Read a district map with its legend (district town, towns, river, lake, forest, hills, north arrow), answer where things are, and name one\'s own district, its district town and neighbours'),
  P('3:regional-traffic-routes', SS, 'G3-414', 'Read the traffic routes of a district from a map with its legend (motorway and junction, railway and station, river port, airfield) and weigh one benefit and one cost of a new road'),
  P('3:mayor-and-council', SS, 'G3-415', 'Sort what the town decides from what the Land or the federation decides, match the mayor, council, citizens and town hall to what they do, and put the way of a children\'s request in order'),
  P('3:local-history-timeline', SS, 'G3-416', 'Put events of a town\'s history in order by their years on a timeline, find the oldest year, and collect events of one\'s own town'),
  P('3:museum-and-archive', SS, 'G3-417', 'Sort what is kept in a museum (objects) and in an archive (documents), tell what a historical source is and why it is protected, and prepare questions for a museum visit'),
  P('3:history-in-media', SS, 'G3-418', 'Sort scenes of a knights film into real and made up, and name ways to check what is true (non-fiction book, museum, castle, an expert)'),
  P('3:bridge-types', PS, 'G3-420', 'Recognise beam, arch, truss and suspension bridges from drawings, tell how each carries its load (triangles, the arch, the cables) and draw a bridge from one\'s own area'),
  P('3:paper-profiles', PS, 'G3-421', 'Read and draw a bar chart of how many coins folded paper bridges carry (flat, fold, U, roll, zigzag), find the strongest form and explain why folding makes paper stiff'),
  P('3:balance-devices', PS, 'G3-422', 'Predict which side of a seesaw goes down from the number of blocks and their distance from the pivot, and find where one block must sit to balance two'),
  P('3:fire-triangle', PS, 'G3-423', 'Name the three things a fire needs (fuel, air, heat) and tell for each way a flame goes out which of the three was taken away'),
  P('3:extinguish', SAFE, 'G3-424', 'Match each kind of fire to the right way to put it out (lid on burning fat and never water, water on paper, a fire blanket on clothes), say what each takes away from the fire, and know that children fetch adults and call 112'),
  P('3:fire-brigade', SAFE, 'G3-425', 'Match the four tasks of the fire brigade (rescue, extinguish, recover, protect) to examples and its equipment to its use, and find out about the local volunteer fire brigade'),
  P('3:washboard-to-machine', SS, 'G3-426', 'Put the ways of washing clothes in order from the river and the washboard to the automatic washing machine, tell how long a washing day took and name one cost of the machine'),
  P('3:craft-to-factory', SS, 'G3-427', 'Put the steps from cotton to shirt in order, compare how many shirts a tailor and a factory worker make in a day, and name effects of mass production'),
  P('3:how-a-device-works', PS, 'G3-428', 'Match the parts of a bicycle bell (lever, gear, clappers, bell, spring) or a torch (battery, switch, bulb, mirror, spring) to their job and put what happens when it is used in order'),
  P('3:jobs-for-everyone', SS, 'G3-429', 'Match jobs to their work, tell that every job is open to girls and boys, and give a reason for a job one would like'),
  P('3:compare-transport', SS, 'G3-430', 'Compare ways to travel by time and exhaust in a table, choose the best way for a trip, and read a bus timetable to find the latest bus that arrives in time'),
  P('3:regional-food', NU, 'G3-431', 'Sort foods into from our region and from far away, put the way of the banana in order, know when strawberries, apples and asparagus are in season here, and explain why winter strawberries travel far'),
  P('3:compass-and-sun', SS, 'G3-432', 'Name the four directions on a compass rose (north up, east right), know that the sun stands in the east in the morning, south at noon and west in the evening and never in the north, and describe a way with directions'),
];
const MAP = {
  'G3-927': '3:seasons-weather',        // de-su-48: Welches Wetter bringt jede Jahreszeit?
  'G3-419': '3:read-the-label',         // de-su-59: Die Zutatenliste lesen
  'G3-860': '3:double-timeline',        // twin of G3-625
  'G3-861': '3:who-made-a-source',      // twin of G3-799
  'G3-862': '2:made-here-sold-there',   // twin of G2-622
  'G3-863': '3:magnet-distance',        // twin of G3-586 (centimetres)
  'G3-864': '3:weather-data',           // twin of G3-589 (°C)
  'G3-865': '3:climates-of-the-world',  // twin of G3-591 (°C, mm)
  'G3-866': '3:where-people-live',      // twin of G3-617 (a map of Germany)
};
// where each new point goes in the grade-3 teaching order: [subject, point, the point it follows]
const ORDER = [
  ['health', '3:production-and-price', '3:read-the-label'], ['health', '3:food-waste', '3:production-and-price'], ['health', '3:regional-food', '3:food-waste'],
  ['science', '3:potato', '3:grain-types'], ['science', '3:water-pollution', '3:save-water'],
  ['health', '3:first-aid-small-injuries', '3:when-to-get-care'], ['social', '3:map-types', '3:map-and-photos'],
  ['social', '3:media-functions', '3:benefits-and-costs'], ['social', '3:sustainable-shopping', '3:media-functions'],
  ['health', '3:beauty-ideals', '3:trust-a-health-claim'], ['science', '3:weather-in-german-cities', '3:weather-in-texas-cities'],
  ['science', '3:weather-forecast-online', '3:weather-in-german-cities'], ['science', '3:wolf-and-dog', '3:animals-in-groups'],
  ['science', '3:water-plants', '3:compare-habitats'], ['science', '3:animals-in-water', '3:water-plants'],
  ['social', '3:our-district', '3:grid-map'], ['social', '3:regional-traffic-routes', '3:our-district'],
  ['social', '3:mayor-and-council', '3:levels-of-government'], ['social', '3:local-history-timeline', '3:double-timeline'],
  ['social', '3:museum-and-archive', '3:who-made-a-source'], ['social', '3:history-in-media', '3:museum-and-archive'],
  ['science', '3:bridge-types', '3:fair-test-a-model'], ['science', '3:paper-profiles', '3:bridge-types'], ['science', '3:balance-devices', '3:balanced-forces'],
  ['science', '3:fire-triangle', '3:safety-equipment'], ['health', '3:extinguish', '3:fire-escape-plan'], ['health', '3:fire-brigade', '3:extinguish'],
  ['social', '3:washboard-to-machine', '3:inventions'], ['social', '3:craft-to-factory', '3:workers-specialize'], ['science', '3:how-a-device-works', '3:electric-circuit'],
  ['social', '3:jobs-for-everyone', '3:craft-to-factory'], ['social', '3:compare-transport', '3:regional-traffic-routes'], ['social', '3:compass-and-sun', '3:continents-oceans'],
];
if (ORDER.length !== POINTS.length || POINTS.some((p) => ORDER.filter((o) => o[1] === p.tp).length !== 1)) throw new Error('ORDER does not place every new point once');
const code = (tp) => 'DE:' + tp.split(':')[1];

const pts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const existing = new Set(pts.map((p) => p.id));
for (const [t, tp] of Object.entries(MAP)) if (!existing.has(tp)) throw new Error(t + ': no point ' + tp);
const strands = JSON.parse(read('frontend/content/teaching-graph/strand-map.json')).strands;
for (const p of POINTS) if (!strands[p.strand]) throw new Error(p.tp + ': strand "' + p.strand + '" is not in strand-map.json');
const all = Object.assign({}, MAP); for (const p of POINTS) for (const t of p.types) { if (all[t]) throw new Error(t + ' twice'); all[t] = p.tp; }
const want = ['G3-860', 'G3-861', 'G3-862', 'G3-863', 'G3-864', 'G3-865', 'G3-866', 'G3-867', 'G3-868', 'G3-869', 'G3-886', 'G3-887', 'G3-888', 'G3-889',
  'G3-901', 'G3-902', 'G3-903', 'G3-904', 'G3-927', 'G3-928', 'G3-929'];
for (let n = 412; n <= 432; n++) want.push('G3-' + n);
const missing = want.filter((t) => !all[t]); if (missing.length || Object.keys(all).length !== want.length) throw new Error('types not covered exactly: ' + missing.join(' '));
// read-modify-write, each file at once
{
  const f = 'frontend/content/teaching-graph/extra-points.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) { if (existing.has(p.tp) || j.points.some((x) => x.tp === p.tp)) throw new Error(p.tp + ' exists: this script ran before'); j.points.push({ tp: p.tp, grade: p.grade, strand: p.strand, code: code(p.tp), skill: p.skill }); }
  fs.writeFileSync(file(f), jsonLike(raw, j));
}
{
  const f = 'frontend/content/teaching-graph/type-additions.json', raw = read(f), j = JSON.parse(raw);
  for (const [t, tp] of Object.entries(all)) { if (j.types[t]) throw new Error(t + ' is listed already'); j.types[t] = tp; }
  fs.writeFileSync(file(f), jsonLike(raw, j));
}
{
  // the teaching order (order.json, grade 3 of the subject each strand belongs to): each new point after the point it follows
  const f = 'frontend/content/teaching-graph/order.json', raw = read(f), j = JSON.parse(raw);
  for (const [sub, tp, after] of ORDER) {
    const row = j.subjects[sub] && j.subjects[sub]['3']; if (!row) throw new Error('order.json: no ' + sub + ' grade 3');
    if (row.includes(tp)) throw new Error(tp + ' is in order.json already');
    const i = row.indexOf(after); if (i < 0) throw new Error('order.json ' + sub + '/3: no ' + after);
    row.splice(i + 1, 0, tp);
  }
  fs.writeFileSync(file(f), jsonLike(raw, j));
}
console.log('points added: ' + POINTS.length + '; types mapped: ' + Object.keys(all).length + ' (' + Object.keys(MAP).length + ' onto existing points)');
