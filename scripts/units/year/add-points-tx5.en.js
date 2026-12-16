#!/usr/bin/env node
/**
 * English Texas batch TX5 (2026-12-16): the teaching points of the 20 new Texas page types K-849 to K-854, G1-895 to
 * G1-897, G2-881 to G2-884 and G3-949 to G3-955 (lcs-stage-d/stage-f/curr-en/tx5: LINES-TX5.md, the last 20 TEKS lines
 * nothing taught, found when the statements without lettered parts began to count; math, ELAR, science, social
 * studies, health; the pages are Level Set yci, noindex). One point per new type, except where an existing point
 * teaches the same skill (each already carries the Texas `teaches` row of the type's line; checked below):
 *   G2-881 → 2:reading-journal   (choose a just-right book and keep a reading log: TEKS ELAR.2.5)
 *   G3-950 → 3:chapter-book-log  (choose a chapter book and keep a log over weeks: TEKS ELAR.3.5)
 *   G3-951 → 3:cursive-sentences (sentences in cursive, now one's own answers: TEKS ELAR.3.2.D)
 * Not joined, because the skill is another one: K-854 (get help when a screen makes you feel bad) and
 * K:what-to-share-online (what one may share on a screen); G3-952 (writers and artists who keep a community's heritage)
 * and 3:know-an-author (an author study); K-850 and 1:rocks-soil-water-uses (the same skill, another grade).
 *
 *   Every new point carries the national code that fits it honestly (CCSS, NGSS, C3, NHES; a grade up or down is said
 *   in the why); its row is authored into curricula/en/crosswalk-overrides.json. Where no national standard describes
 *   the page (naming coins in Kindergarten, the uses of rocks, soil and water, writers and artists of a heritage) the
 *   override says so (`none`). The two joined points that had no en override (taught in Swedish only) get one. Each
 *   new point gets a `teaches` row to its TEKS line in curricula/en-tx/crosswalk-authored.json; every other curriculum
 *   is marked "not yet read" for the new points (English-only pages). The teaching order (order.json): each new point
 *   goes right after the point it builds on, in the order of its subject.
 *
 *   node scripts/units/year/add-points-tx5.en.js        (refuses to run twice)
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
const REVIEW = 'curr-en TX5 2026-12-16';
const MD = 'Measurement & Data', SCI = 'Science', SS = 'Social Studies', HE = 'Health';
const SUBJECT = { [MD]: 'math', [SCI]: 'science', [SS]: 'social', [HE]: 'health' };
const TYPES = require('C:/Users/rkgen/lcs-stage-d/stage-f/curr-en/tx5/work/types-table.js');
const linesOf = (t) => TYPES.find((x) => x.id === t).line.split(/,\s*/);
// P(point, type, strand, national codes, skill, why, after, none): `after` = the point it builds on in the teaching
// order of its subject. No code: `none` says why no national standard describes the page.
const P = (tp, type, strand, codes, skill, why, after, none) => ({ tp, grade: tp.split(':')[0], type, strand, subject: SUBJECT[strand], codes, skill, why, after, none: none || null });
const POINTS = [
  // ---------------------------------------------------------------- Kindergarten
  P('K:name-the-coins', 'K-849', MD, [], 'Name the U.S. coins (penny, nickel, dime, quarter) by their look, size and edge, and find the coin the teacher names',
    'Circling quarter, nickel and dime under coins drawn at their real size, circling the penny the teacher names and counting the dimes in a tray identifies U.S. coins by name, including pennies, nickels, dimes and quarters (TEKS K.4).', 'K:income-or-gift',
    'The Common Core names no Kindergarten standard on coins; coins come first in grade 2 (2.MD.C.8, word problems with money).'),
  P('K:uses-of-rocks-soil-water', 'K-850', SCI, [], 'Tell what people use rocks (walls, paths, a fire ring), soil (to grow food and flowers) and water (to drink, wash and water plants) for, and draw one use',
    'Circling soil for planting carrot seeds, rocks for a paperweight and a ring around a campfire and water for the watering can, then drawing one way we use water, observes and generates examples of practical uses for rocks, soil and water (TEKS SCI.K.11).', 'K:observe-rocks',
    'NGSS sets no K-2 performance expectation on the everyday uses of rocks, soil and water; K-ESS3-1 models where living things find what they need.'),
  P('K:helped-shape-texas', 'K-851', SS, ['D2.His.3.K-2'], 'Tell what Stephen F. Austin, George Washington, Christopher Columbus and José Antonio Navarro did that helped shape Texas and the United States',
    'Circling Austin for the Father of Texas, Columbus for the ships that reached the Americas in 1492, Washington for the army that fought for freedom and Navarro for signing the paper that said Texas was free identifies the contributions of historical figures who helped shape the state and nation (TEKS SS.K.2; C3 D2.His.3.K-2, individuals who shaped historical change).', 'K:patriotic-holidays'),
  P('K:everyone-learns-their-way', 'K-852', HE, ['NHES.4.2.5'], 'Treat classmates who learn in their own way (more time, a wheelchair or a hearing aid, learning English) with dignity: wait, include, help, never laugh',
    'Circling the happy face for waiting while Leo finishes and pointing to the pictures for Ana, who is learning English, the sad face for copying how Mia talks, and saying it again for Omar, who wears a hearing aid, discusses how to treat peers with different learning needs with dignity (TEKS HE.K.5; NHES 4.2.5, show kindness and compassion).', 'K:kind-words'),
  P('K:foods-that-help-me-grow', 'K-853', HE, ['NHES.1.2.4'], 'Name the kinds of food that help the body grow (fruits and vegetables, dairy, protein foods) and choose them over chips, candy and soda',
    'Circling broccoli as the vegetable, turkey as the protein food and cheese as the dairy food, then the apple over chips and milk over soda, identifies types of foods that help the body grow, including fruits and vegetables, dairy and protein (TEKS HE.K.6.C; NHES 1.2.4, describe health-promoting behaviors).', 'K:healthy-food'),
  P('K:screen-feels-bad-get-help', 'K-854', HE, ['NHES.4.2.3'], 'Tell when something on a screen is time to stop and get a trusted adult (mean words, a scary video, a secret message) and what to do: stop, do not answer, show the adult',
    'Circling the sad face for a player who types mean words and a message that says "Do not tell anyone," the happy face for a drawing app and a video call with Grandma, and putting stop, get a trusted adult and show the screen in order identifies situations when one should get help from a trusted adult when made to feel bullied, uncomfortable or unsafe online (TEKS HE.K.11; NHES 4.2.3, strategies to use if uncomfortable or unsafe).', 'K:bullying-say-stop-help-tell'),
  // ---------------------------------------------------------------- Grade 1
  P('1:health-messages-in-media', 'G1-895', HE, ['NHES.2.2.1'], 'Tell a health message that helps us eat well and move more from one that only wants us to buy something, and what a message could make people do',
    'Circling "helps me be healthy" for a school video on a healthy snack and "only wants me to buy" for a cartoon bear eating candy, and checking "ask for sugary cereal" for a "Super sweet!" cereal box, identifies examples of health information in the media and how they affect eating and activity habits (TEKS HE.1.7; NHES 2.2.1, influences on health).', '1:find-the-added-sugar'),
  P('1:online-feels-wrong-get-help', 'G1-896', HE, ['NHES.3.2.2'], 'Show how to get help when something online feels wrong: stop, do not answer, go to a trusted adult, show the screen and tell what happened',
    'Putting the four steps in order for a scary message in a game, checking "show it to your mom" for "Do not tell your mom about our chat" and acting out the talk with a trusted adult demonstrates how to get help from a trusted adult when made to feel bullied, uncomfortable or unsafe online (TEKS HE.1.12; NHES 3.2.2, when and how to seek help).', '1:say-no-go-tell'),
  P('1:poisoning-look-get-help', 'G1-897', HE, ['NHES.1.2.3', 'NHES.3.2.2'], 'Tell what poisoning could look like (an open bottle, spilled pills, a person throwing up or not waking up) and respond: do not touch, get a trusted adult, Poison Help or 911',
    'Circling "could be poisoning" for a friend who drank from a bottle under the sink and "safe" for Grandma\'s locked pills, then choosing Poison Help and 911 and getting a trusted adult first, describes what poisoning or overdose could look like and how to respond, including whom to contact (TEKS HE.1.15; NHES 1.2.3, reduce risks of injury, and 3.2.2, seek help).', '1:ask-a-grown-up'),
  // ---------------------------------------------------------------- Grade 2
  P('2:individualism-and-inventiveness', 'G2-882', SS, ['D2.His.3.K-2'], 'Tell how Amelia Earhart showed individualism (she flew when few women did) and George Washington Carver inventiveness (new ways to use peanuts and sweet potatoes, a school on wheels)',
    'Circling Amelia Earhart for the first woman to fly alone across the Atlantic and George Washington Carver for the scientist born enslaved, and checking "inventiveness" for new uses of peanuts, identifies individuals who exhibited individualism and inventiveness (TEKS SS.2.14; C3 D2.His.3.K-2, individuals who shaped historical change).', '2:symbols-of-freedom'),
  P('2:poisoning-what-to-do', 'G2-883', HE, ['NHES.3.2.2'], 'Tell what poisoning or an overdose could look like and whom to contact: a trusted adult first, Poison Help (1-800-222-1222) for advice, 911 when a person will not wake up or no adult is there',
    'Circling "could be poisoning" for a man who will not wake up beside spilled pills, ordering the steps for a baby brother with an open bottle of cleaner and choosing 911 when no adult is home describes what poisoning or overdose could look like and how to respond, including whom to contact (TEKS HE.2.15; NHES 3.2.2, when and how to seek help).', '2:medicines-and-saying-no'),
  P('2:protect-five-senses', 'G2-884', HE, ['NHES.1.2.3'], 'Tell ways to protect each of the five senses: sunglasses and goggles for sight, a low volume and covered ears for hearing, no sniffing cleaners, safe food, sunscreen and an oven mitt for touch',
    'Circling sunglasses, a sun hat and sunscreen, checking "turn the volume down" for loud headphones and "cover your ears" for fireworks, and naming the sense each safety step protects describes ways to protect the five senses (TEKS HE.2.1; NHES 1.2.3, reduce risks of injury).', '2:germs-and-vaccines'),
  // ---------------------------------------------------------------- Grade 3
  P('3:liquid-volume-or-weight', 'G3-949', MD, ['3.MD.A.2'], 'Decide whether a question needs liquid volume (how much a container holds: cups, quarts, liters) or weight (how heavy: ounces, pounds, kilograms), and choose the unit and tool',
    'Circling liquid volume for how much water a fish tank holds and weight for how heavy a pumpkin is, then choosing pounds for a pumpkin and liters for a bucket, determines when it is appropriate to use measurements of liquid volume (capacity) or weight (TEKS 3.7.D; CCSS 3.MD.A.2, measure liquid volumes and masses).', '3:thermometer'),
  P('3:writers-artists-heritage', 'G3-952', SS, [], 'Tell what Kadir Nelson, Tomie dePaola, Carmen Lomas Garza and Laura Ingalls Wilder made, and what their stories and paintings pass on about a community',
    'Circling Tomie dePaola for The Legend of the Bluebonnet, Carmen Lomas Garza for Family Pictures and Kadir Nelson for We Are the Ship, and checking "a family tradition" for a painting of a family making tamales, identifies how writers and artists contribute to the cultural heritage of communities (TEKS SS.3.12).', '3:cultural-celebrations',
    'C3 names no 3-5 standard on writers and artists who keep a community\'s heritage; D2.Geo.6.3-5 asks how culture shapes a place.'),
  P('3:signs-of-poisoning', 'G3-953', HE, ['NHES.3.5.1'], 'Name signs of poisoning or an overdose (throwing up, trouble breathing, very sleepy, burns around the mouth, a strange smell) and respond: get an adult, keep the container, Poison Help or 911',
    'Checking "a strange smell on the breath" as a sign, "only if the expert says to" for giving milk and "keep it to show the helper" for the bottle, and ordering the steps for a grown-up who will not wake up, describes the signs of poisoning or overdose and how to respond, including whom to contact (TEKS HE.3.16; NHES 3.5.1, which trusted adults and resources fit a situation).', '3:when-to-get-care'),
  P('3:four-body-systems', 'G3-954', HE, ['4-LS1-1'], 'Name the main parts of the skeletal, muscular, circulatory and respiratory systems, say where they are, and tell each system\'s main job',
    'Circling the muscles as the parts that pull on bones and the heart as the main part of the circulatory system, sorting the ribs, the heart, the windpipe and the leg muscles into their systems and placing the lungs inside the ribs names, locates and describes the functions and major components of body systems (TEKS HE.3.1; NGSS 4-LS1-1, internal structures that support survival, a grade up).', '3:your-growing-brain'),
  P('3:harm-to-mental-social-health', 'G3-955', HE, ['NHES.1.5.3'], 'Tell how alcohol, tobacco and vaping, drugs, someone else\'s medicine and inhalants harm mental health (thinking, learning, feeling) and social health (trust, friends, family)',
    'Circling social health for broken promises that hurt a family\'s trust and mental health for drugs that make it hard to pay attention, and checking "trouble remembering things" as a mental harm, describes the harmful effects of alcohol, tobacco, other drugs and dangerous substances on mental and social health (TEKS HE.3.15; NHES 1.5.3, ways to reduce risks).', '3:body-systems-and-saying-no'),
];
const JOIN = { 'G2-881': '2:reading-journal', 'G3-950': '3:chapter-book-log', 'G3-951': '3:cursive-sentences' };
// the joined points without an en override (taught in Swedish only): each gets one now that an English page teaches it
const JOIN_EN = {
  '2:reading-journal': { none: 'The Common Core names no standard for choosing one\'s own book and keeping a reading log; RL.2.10 asks for reading grade-level texts proficiently.',
    why: 'Choosing a just-right book with the five-finger test and filling in one row of a reading log each time one reads alone is TEKS ELAR.2.5 (English page G2-881, 2026-12-16).' },
  '3:chapter-book-log': { none: 'The Common Core names no standard for choosing one\'s own chapter book and keeping a reading log; RL.3.10 asks for reading grade-level texts proficiently.',
    why: 'Choosing a chapter book by its back cover, the five-finger test and what one likes, and logging the chapters and minutes read alone, is TEKS ELAR.3.5 (English page G3-950, 2026-12-16).' },
};

// ---- everything is read and checked first
const out = [];
const allPts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const strandMap = JSON.parse(read('frontend/content/teaching-graph/strand-map.json')).strands;
const enNodes = new Set(JSON.parse(read('frontend/content/curricula/en/framework.json')).nodes.map((n) => n.id));
const txNodes = new Set(JSON.parse(read('frontend/content/curricula/en-tx/framework.json')).nodes.map((n) => n.id));
for (const p of POINTS) for (const c of p.codes) if (!enNodes.has(c)) throw new Error(c + ' is not a node of the en registry');
for (const p of POINTS) if (!p.codes.length && !p.none) throw new Error(p.tp + ': no national code and no reason');
for (const p of POINTS) if (!strandMap[p.strand] || strandMap[p.strand][1] !== p.subject) throw new Error(p.tp + ': strand ' + p.strand);
for (const t of TYPES) for (const l of linesOf(t.id)) if (!txNodes.has(l)) throw new Error(l + ' is not a node of the en-tx registry');
{ // the 20 lines of LINES-TX5.md are each met by a type of the batch
  const want = new Set([...fs.readFileSync('C:/Users/rkgen/lcs-stage-d/stage-f/curr-en/tx5/LINES-TX5.md', 'utf8').matchAll(/^\d+\. \*\*([^*]+)\*\*/gm)].map((m) => m[1]));
  const got = new Set(TYPES.flatMap((t) => linesOf(t.id)));
  const miss = [...want].filter((x) => !got.has(x)), extra = [...got].filter((x) => !want.has(x));
  if (want.size !== 20 || miss.length || extra.length) throw new Error('lines: ' + want.size + ' wanted, missing ' + miss.join(' ') + ', extra ' + extra.join(' '));
}
const typeDir = (t) => `scripts/worksheet-gen/types/${t[0] === 'K' ? 'k' : 'g' + t[1]}`;
for (const t of TYPES.map((x) => x.id)) if (!fs.readdirSync(file(typeDir(t))).some((x) => x.startsWith(t + '-'))) throw new Error('no type file ' + t);
if (new Set(POINTS.map((p) => p.tp)).size !== POINTS.length || new Set(POINTS.map((p) => p.type).concat(Object.keys(JOIN))).size !== POINTS.length + Object.keys(JOIN).length) throw new Error('a point or a type twice');
if (POINTS.length + Object.keys(JOIN).length !== TYPES.length) throw new Error(POINTS.length + Object.keys(JOIN).length + ' types placed; the table has ' + TYPES.length);
const txAuthored = JSON.parse(read('frontend/content/curricula/en-tx/crosswalk-authored.json')).points;
for (const [t, tp] of Object.entries(JOIN)) {
  const p = allPts.find((x) => x.id === tp); if (!p) throw new Error('no point ' + tp + ' to join');
  if (p.grade !== (t[0] === 'K' ? 'K' : t[1])) throw new Error(t + ' joins ' + tp + ' of another grade');
  if (p.subject !== 'literacy') throw new Error(tp + ' is no literacy point');
  const q = txAuthored[tp]; for (const l of linesOf(t)) if (!q || !(q.rows || []).some((r) => r.id === l && r.rel === 'teaches')) throw new Error('en-tx: ' + tp + ' does not teach ' + l);
}
for (const p of POINTS) if (p.grade !== (p.type[0] === 'K' ? 'K' : p.type[1])) throw new Error(p.tp + ' is not of the grade of ' + p.type);
for (const p of POINTS) for (const l of linesOf(p.type)) if (!new RegExp('TEKS ' + l.replace(/\./g, '\\.') + '(?![.0-9A-Za-z])').test(p.why)) throw new Error(p.tp + ': the why does not name TEKS ' + l);
for (const p of POINTS) if (/[‘’“”]/.test(p.skill + p.why + (p.none || ''))) throw new Error(p.tp + ': curly quotation marks');
{
  const f = 'frontend/content/teaching-graph/extra-points.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {
    if (j.points.some((x) => x.tp === p.tp) || allPts.some((x) => x.id === p.tp)) throw new Error(p.tp + ' exists: this script ran before');
    j.points.push({ tp: p.tp, grade: p.grade, strand: p.strand, code: p.codes.length ? p.codes.join(' / ') : 'TEKS ' + linesOf(p.type).join(' / '), skill: p.skill });
  }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/teaching-graph/type-additions.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) { if (j.types[p.type]) throw new Error(p.type + ' is listed already'); j.types[p.type] = p.tp; }
  for (const [t, tp] of Object.entries(JOIN)) { if (j.types[t]) throw new Error(t + ' is listed already'); j.types[t] = tp; }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/curricula/en/crosswalk-overrides.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {
    if (j.points[p.tp]) throw new Error('en override ' + p.tp + ' exists');
    j.points[p.tp] = p.codes.length ? { rows: p.codes.map((id) => ({ id, rel: 'teaches' })), why: p.why, review: REVIEW } : { none: p.none, why: p.why, review: REVIEW };
  }
  for (const [tp, x] of Object.entries(JOIN_EN)) {
    if (j.points[tp]) throw new Error('en override ' + tp + ' exists: this script ran before');
    j.points[tp] = { none: x.none, why: x.why, review: REVIEW };
  }
  if (!j.points['3:cursive-sentences']) throw new Error('3:cursive-sentences has no en override (add one here)');
  out.push([f, jsonLike(raw, j)]);
}
{ // Texas: a `teaches` row from each point to its TEKS line (the merge rule of apply-teach-tx.js)
  const f = 'frontend/content/curricula/en-tx/crosswalk-authored.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {
    if (j.points[p.tp]) throw new Error('en-tx: ' + p.tp + ' is authored already');
    j.points[p.tp] = { rows: linesOf(p.type).map((id) => ({ id, rel: 'teaches' })), why: p.why, review: REVIEW };
  }
  out.push([f, jsonLike(raw, j)]);
}
for (const loc of fs.readdirSync(file('frontend/content/curricula')).filter((d) => d !== 'en-tx' && fs.existsSync(file(`frontend/content/curricula/${d}/crosswalk-authored.json`)))) {
  const f = `frontend/content/curricula/${loc}/crosswalk-authored.json`, raw = read(f), j = JSON.parse(raw);
  const holder = j.points || j;
  for (const p of POINTS) {
    if (holder[p.tp]) throw new Error(loc + ': ' + p.tp + ' is authored already');
    holder[p.tp] = { none: 'not yet read against this curriculum', why: 'The point was added on 2026-12-16 for a new English-only page (Texas batch TX5); read it against this curriculum when its language gets the page.' };
  }
  out.push([f, jsonLike(raw, j)]);
}
{ // the teaching order: each new point right after the point it builds on, in the order of its subject
  const f = 'frontend/content/teaching-graph/order.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {
    const list = (j.subjects[p.subject] || {})[p.grade]; if (!list) throw new Error('order.json lists no ' + p.subject + ' ' + p.grade);
    if (list.includes(p.tp)) throw new Error('order.json lists ' + p.tp + ' already');
  }
  let pending = POINTS.slice();
  while (pending.length) {
    const next = pending.filter((p) => j.subjects[p.subject][p.grade].includes(p.after));
    if (!next.length) throw new Error('order: ' + pending.map((p) => p.tp + ' after ' + p.after).join(', ') + ' cannot be placed');
    for (const p of next) { const list = j.subjects[p.subject][p.grade]; list.splice(list.indexOf(p.after) + 1, 0, p.tp); }
    pending = pending.filter((p) => !next.includes(p));
  }
  for (const tp of Object.values(JOIN)) { const g = tp.split(':')[0]; if (!j.subjects.literacy[g].includes(tp)) throw new Error('order: the joined point ' + tp + ' is not in the literacy order'); }
  out.push([f, jsonLike(raw, j)]);
}
// ---- then everything is written
for (const [f, text] of out) fs.writeFileSync(file(f), text);
const by = (s) => POINTS.filter((p) => p.subject === s).length;
console.log('added ' + POINTS.length + ' teaching points (' + ['math', 'science', 'social', 'health'].map((s) => by(s) + ' ' + s).join(', ') + '; ' + POINTS.filter((p) => !p.codes.length).length + ' with no national standard), ' + Object.keys(JOIN).length + ' types joined (' + Object.entries(JOIN).map(([t, p]) => t + ' -> ' + p).join(', ') + '); Texas rows for ' + POINTS.length + ' points; en overrides for ' + Object.keys(JOIN_EN).length + ' joined points; files: ' + out.length);
