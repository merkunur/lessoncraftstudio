#!/usr/bin/env node
/**
 * English Texas batch TX3 (2026-12-15): the teaching points of the 71 new Texas math and science page types K-820 to
 * K-829, G1-860 to G1-877, G2-840 to G2-860 and G3-905 to G3-926 (lcs-stage-d/stage-f/curr-en/tx-c2: LINES-TX3.md, 96
 * open TEKS math and science lines; the pages are Level Set ycg, noindex). One point per new type, except where an
 * existing point teaches the same skill (each already carries the Texas `teaches` row of the type's line):
 *   G1-862 → 1:units-give-different-numbers (measure one object with two units, the smaller unit gives the larger
 *            number: TEKS 1.7.C)
 *   G3-909 → 3:multiply-in-steps (a two-digit number times a one-digit number in partial products: TEKS 3.4.G)
 *   G2-856 → 2:food-chains (food chains in order from the plant, producers and consumers: TEKS SCI.2.12.B)
 * Two lines of LINES-TX3.md are met by existing types: 3.4.C by G3-474 (point 2:shopping-money) and 3.6.D by G3-489
 * (point 3:area-model, the L-shape split into rectangles); those points gain only their Texas `teaches` row.
 *
 *   Every point carries the national code (Common Core, NGSS, or for the personal financial literacy pages the C3
 *   economics line) that fits it honestly; its row is authored into curricula/en/crosswalk-overrides.json. Where no
 *   national standard describes the page (classroom safety, scientists and inventions, the limits of a model, soil,
 *   heat in everyday life, migration and dormancy) the override says so (`none`). Each point gets a `teaches` row to its
 *   TEKS line(s) in curricula/en-tx/crosswalk-authored.json; every other curriculum is marked "not yet read" for the new
 *   points (English-only pages). The financial literacy pages are math points (TEKS math strand 9 / 11), strand
 *   Measurement & Data, the Common Core home of money. The teaching order: math has an authored order in order.json,
 *   each new point goes right after the point it builds on; science had none, so its existing points keep the
 *   mechanical order they had (points.json `order`) and each new point goes right after the point it builds on.
 *
 *   node scripts/units/year/add-points-tx3.en.js        (refuses to run twice)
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
const REVIEW = 'curr-en TX3 2026-12-15';
const CC = 'Counting & Cardinality', OA = 'Operations & Algebraic Thinking', NBT = 'Number & Operations in Base Ten',
  NF = 'Fractions', MD = 'Measurement & Data', GEO = 'Geometry', SCI = 'Science';
const TYPES = require('C:/Users/rkgen/lcs-stage-d/stage-f/curr-en/tx-c2/tx3/work/types-table.js');
const linesOf = (t) => TYPES.find((x) => x.id === t).line.split(/,\s*/);
// P(point, type, strand, national codes, skill, why, after, none): `after` = the point it builds on in the teaching
// order of its subject. No code: `none` says why no national standard describes the page.
const P = (tp, type, strand, codes, skill, why, after, none) => ({ tp, grade: tp.split(':')[0], type, strand, subject: strand === SCI ? 'science' : 'math', codes, skill, why, after, none: none || null });
const NO_SAFETY = 'NGSS sets no performance expectation for classroom safety; safe practice is part of every investigation of its science practices.';
const NO_MODEL = 'NGSS names "distinguish between a model and the actual object it represents" as a K-2 practice, not as a performance expectation.';
const NO_SCIENTISTS = 'NGSS treats science as a human endeavor in its connections, with no performance expectation about named scientists or inventions.';
const POINTS = [
  // ---------------------------------------------------------------- Kindergarten
  P('K:compare-numbers-to-20', 'K-820', CC, ['K.CC.C.7'], 'Compare two written numbers to 20 and say the comparison in words: greater than, less than, equal to',
    'Circling the greater or the less number of each pair and completing "12 is ____ 12" with greater than, less than or equal to uses comparative language to describe two numbers up to 20 presented as written numerals (TEKS K.2.H; CCSS K.CC.C.7).', 'K:compare-groups'),
  P('K:explain-how-i-solved', 'K-821', OA, ['K.OA.A.2'], 'Solve an adding or taking-away story within 10 on a ten-frame, write the number sentence, and tell how: counted all, counted on, took away, counted back, used fingers',
    'Showing each story on a ten-frame, writing the number sentence and circling "I counted on" or "I took away" explains the strategies used to solve problems within 10 in words, models and number sentences (TEKS K.3.C; CCSS K.OA.A.2).', 'K:take-away'),
  P('K:faces-of-solids', 'K-822', GEO, ['K.G.B.4'], 'Tell the flat shape a face of a solid stamps: a can or a drum a circle, a box or a book a rectangle, a block a square',
    'Circling the flat shape a book, a drum, a package or a jar stamps in paint identifies two-dimensional components of three-dimensional objects (TEKS K.6.C; CCSS K.G.B.4, the parts of two- and three-dimensional shapes).', 'K:count-sides'),
  P('K:make-a-picture-graph', 'K-823', MD, ['K.MD.B.3'], 'Count each kind of picture, make a picture graph with one dot or picture in a box for each, and tell which has the most and the fewest',
    'Drawing one dot in a box of the graph for each fruit, then circling the kind with the most and the fewest uses data to create real-object and picture graphs (TEKS K.8.B; CCSS K.MD.B.3, classify objects and count each category).', 'K:classify-count-kinds'),
  P('K:income-or-gift', 'K-824', MD, ['D2.Eco.6.K-2'], 'Tell money earned by doing a job (income) from money someone gives (a gift)',
    'Circling "income" for money paid for washing the car or watering plants and "gift" for birthday money differentiates between money received as income and money received as gifts (TEKS K.9.B; C3 D2.Eco.6.K-2, how people earn income).', 'K:make-a-picture-graph'),
  P('K:safe-scientists', 'K-825', SCI, [], 'Tell safe from unsafe things to do in science: wear goggles, never taste what you test, wash your hands, walk, tell the teacher about a spill',
    'Circling the happy face for wearing goggles and washing hands and the sad face for putting a rock in the mouth or touching the hot plate identifies, describes and demonstrates safe practices during classroom and field investigations (TEKS SCI.K.1.C).', 'K:five-senses', NO_SAFETY),
  P('K:what-a-model-shows', 'K-826', SCI, [], 'Tell what a model shows (its shape, its color) and what it cannot do because it is not the real thing (a globe, a toy dinosaur, a paper sun)',
    'Choosing what is good about a globe, what a toy dinosaur shows and what a paper sun cannot do identifies basic advantages and limitations of models such as size, properties and materials (TEKS SCI.K.2.A).', 'K:animal-home', NO_MODEL),
  P('K:good-science-listeners', 'K-827', SCI, ['SL.K.1.a'], 'Listen like a scientist: look at the speaker, wait for a turn, ask "How do you know?" and tell what a friend noticed',
    'Circling good and not-good listening and choosing what a friend noticed (the rock sank) listens actively and respectfully to the ideas of others in a science talk (TEKS SCI.K.3.C; CCSS SL.K.1.a, agreed-upon rules for discussions).', 'K:compare-ramps'),
  P('K:inventions-and-scientists', 'K-828', SCI, [], 'Tell how inventions help people (a telephone, a wheelchair, a telescope, a refrigerator) and what Isaac Newton, Mae Jemison and Ynes Mexia did',
    'Circling the invention that helps people talk far apart or keeps food cold and the scientist for each sentence identifies how science and innovations help others and the work of scientists (TEKS SCI.K.4.A and SCI.K.4.B).', 'K:observe-rocks', NO_SCIENTISTS),
  P('K:observe-rocks', 'K-829', SCI, [], 'Observe rocks and describe them by size, shape, color and texture: big or small, round, flat or pointy, smooth or rough',
    'Circling the rock that is black, big, rough or round and pointy, one clue or two at a time, observes and describes the physical properties of natural sources of water and rocks (TEKS SCI.K.10.A).', 'K:natural-made',
    'NGSS sets no Kindergarten performance expectation about rocks; describing materials by observable properties is 2-PS1-1, two grades up.'),
  // ---------------------------------------------------------------- Grade 1
  P('1:fact-strategies-to-20', 'G1-860', OA, ['1.OA.C.6'], 'Solve facts to 20 and name the strategy a picture shows: make a ten, use a double, count on, count back',
    'Solving 8 + 6 from a ten-frame that makes a ten or 6 + 7 from two rows that show a double, naming the strategy and drawing one\'s own way explains strategies used to solve addition and subtraction problems up to 20 (TEKS 1.3.E; CCSS 1.OA.C.6).', '1:fluency-within-20'),
  P('1:stories-for-number-sentences', 'G1-861', OA, ['1.OA.A.1'], 'Choose the story that fits a number sentence and write a story for one, with the missing number at the end or in the middle',
    'Checking the story that fits 18 - 5 = □ and writing stories for 20 - 3 = □ and 14 - □ = 9 generates and solves problem situations when given a number sentence (TEKS 1.3.F; CCSS 1.OA.A.1).', '1:word-problems'),
  P('1:shapes-on-dot-paper', 'G1-863', GEO, ['1.G.A.1'], 'Find shapes by their sides and vertices and draw rectangles, squares, rhombuses, hexagons and circles on dot paper; a square is a special rectangle and a special rhombus',
    'Circling the shape with 6 sides and 6 vertices and drawing a rectangle that is not a square, a rhombus and a circle around a dot creates two-dimensional figures, including squares as special rectangles and rhombuses (TEKS 1.6.C; CCSS 1.G.A.1, build and draw shapes with defining attributes).', '1:shape-attributes'),
  P('1:spend-save-give', 'G1-864', MD, ['D2.Eco.2.K-2'], 'Tell spending, saving and giving, and choose ways to give money, things or time to help others',
    'Circling spend, save or give for each card and choosing a way to help the animal shelter or a family after a flood considers charitable giving (TEKS 1.9.D; C3 D2.Eco.2.K-2, the benefits and costs of personal decisions).', '1:coins'),
  P('1:quick-looks', 'G1-865', OA, ['1.OA.C.6'], 'Tell how many at a quick look on a ten-frame, dice or dots by seeing 5 and some more or 10 and some more, and how many more make 10 or 20',
    'Writing how many after a quick look and circling "5 and 3" or "10 and 8", then how many more make 10 or 20, recognizes instantly the quantity of structured arrangements (TEKS 1.2.A; CCSS 1.OA.C.6, decomposing a number leading to a ten).', '1:add-within-10-models'),
  P('1:count-on-back-to-120', 'G1-866', NBT, ['1.NBT.A.1'], 'Count on and count back from any number to 120, across a new ten and across 100',
    'Filling the missing numbers of strips that count on or back across a new ten and across 100 up to 120 recites numbers forward and backward from any given number between 1 and 120 (TEKS 1.5.A; CCSS 1.NBT.A.1).', '1:hundreds-chart'),
  P('1:safe-sound-tests', 'G1-867', SCI, [], 'Tell safe from unsafe ways to test sound: goggles for rubber bands, gentle taps, walk with jars, never put anything in an ear, tell the teacher if a jar breaks',
    'Circling safe or not safe for stretching rubber bands, tapping a drum or carrying jars and numbering the steps of a safe rubber-band guitar test identifies, describes and demonstrates safe practices during investigations (TEKS SCI.1.1.C).', '1:five-senses', NO_SAFETY),
  P('1:models-of-the-sky', 'G1-868', SCI, [], 'Tell what a model of the sky shows (a globe, a flashlight and a ball, a paper Moon) and what it cannot show: the real size, the real distance',
    'Choosing why a globe helps, what the flashlight stands for and what a paper Moon cannot show identifies basic advantages and limitations of models (TEKS SCI.1.2.A).', '1:sun-earth-moon', NO_MODEL),
  P('1:evidence-about-materials', 'G1-869', SCI, ['SL.1.1'], 'Listen for a friend\'s evidence about a material test (it sank, it held 8 pennies), ask "How do you know?" and answer respectfully',
    'Checking the evidence in what each friend says about a raft test and the respectful answer listens actively and asks questions to understand data, explanations and evidence (TEKS SCI.1.3.C; CCSS SL.1.1, collaborative conversations).', '1:test-two-rafts'),
  P('1:light-inventions', 'G1-870', SCI, [], 'Tell how light inventions help people: a lamp to read, a lighthouse, a bike reflector, a traffic light, a fire truck\'s flashing lights',
    'Checking how a lighthouse, a reflector, a traffic light and a flashlight help people and writing about one explains how science or an innovation can help others (TEKS SCI.1.4.A).', '1:light-messages',
    'NGSS 1-PS4-4 asks children to build a light or sound signal; telling how light inventions help people has no performance expectation.'),
  P('1:scientists-sky-and-life', 'G1-871', SCI, [], 'Tell what Katherine Johnson, Sally Ride and Ernest Just studied: the math of space flight, flying into space, cells and the eggs of sea animals',
    'Choosing the scientist for each sentence and writing a question for the one the child would like to meet identifies scientists and engineers such as Katherine Johnson, Sally Ride and Ernest Just and their work (TEKS SCI.1.4.B).', '1:models-of-the-sky', NO_SCIENTISTS),
  P('1:predict-test-pushes-pulls', 'G1-872', SCI, ['K-PS2-1'], 'Predict what a push or pull will do (start, stop, speed up, slow down, change direction), test it with a toy car, and compare the result with the prediction',
    'Checking what a kick, a pull on the wagon or a push from the side will do, numbering the steps of a push test and writing what happened plans and conducts a test to predict how pushes and pulls change an object\'s motion (TEKS SCI.1.7.B; NGSS K-PS2-1, taught in Kindergarten).', '1:cup-telephone'),
  P('1:heat-in-everyday-life', 'G1-873', SCI, [], 'Tell which things use heat (an oven, a heater, an iron, a kettle) and how heat helps: cooks food, dries clothes, warms a home; only grown-ups use hot things',
    'Circling uses heat or does not use heat and choosing how a dryer or a heater helps identifies and discusses how thermal energy is important to everyday life (TEKS SCI.1.8.A).', '1:predict-test-pushes-pulls',
    'NGSS K-2 names the Sun warming Earth (K-PS3-1) but no standard on heat in everyday life; energy forms are grade 4 (4-PS3-2).'),
  P('1:soil-detectives', 'G1-874', SCI, [], 'Tell sand, clay and topsoil apart by grain size, feel, color and what is in them, with a hand lens',
    'Circling sand for the biggest grains, clay for the soil that rolls into a snake and topsoil for the dark soil with bits of leaves and roots investigates and documents the particle size, texture and color of soils (TEKS SCI.1.10.A).', '1:materials-recycling',
    'NGSS has no K-2 standard on soil; describing materials by observable properties is 2-PS1-1, a grade up.'),
  P('1:rocks-soil-water-uses', 'G1-875', SCI, ['K-ESS3-3'], 'Tell how people, plants and animals use rocks, soil and water, and which actions save water and keep it clean',
    'Circling what the farmer, the lizard and the tree use and sorting "pick up trash near the river" from "leave the hose running" identifies how rocks, soil and water are used and ways to conserve and protect water (TEKS SCI.1.11.A, SCI.1.11.B and SCI.1.11.C; NGSS K-ESS3-3, reducing human impact on water).', '1:soil-detectives'),
  P('1:terrarium-living-nonliving', 'G1-876', SCI, ['K-ESS3-1'], 'Sort the living and nonliving parts of a terrarium and tell how they depend on each other (the snail eats the leaves, the frog hides under the rock)',
    'Circling living or nonliving for a snail, a jar or a worm and choosing how the frog uses the rock records the living and nonliving parts of a habitat and how they depend on each other (TEKS SCI.1.12.A and SCI.1.12.B; NGSS K-ESS3-1, a model of what living things need from the place they live).', '1:habitats-needs'),
  P('1:food-chains', 'G1-877', SCI, [], 'Read a food chain (grass → rabbit → fox): every chain starts with a plant and the arrow points to the one that eats; put chains in order and draw one',
    'Answering who eats what in seaweed → fish → seal, numbering grass, rabbit and fox from the plant and drawing a chain with arrows gathers evidence of interdependence through food chains (TEKS SCI.1.12.C).', '1:terrarium-living-nonliving',
    'NGSS sets food chains and food webs in grade 5 (5-LS2-1).'),
  // ---------------------------------------------------------------- Grade 2
  P('2:greater-less-open-number-line', 'G2-840', NBT, ['2.NBT.A.4', '2.MD.B.6'], 'Write a number greater or less than a given number up to 1,200 and compare with < or >, and find numbers on an open number line from its ends and middle',
    'Writing a number greater than 1,128 or less than 777, comparing with < or >, and finding the letter for 350 on an open number line generates a greater or lesser number and locates numbers on an open number line (TEKS 2.2.C and 2.2.E; CCSS 2.NBT.A.4 and 2.MD.B.6).', '2:compare-order-3-digit'),
  P('2:more-parts-smaller-parts', 'G2-841', GEO, ['2.G.A.3'], 'Compare one part of the same whole cut into 2, 3, 4 or 8 equal parts: the more equal parts, the smaller each part',
    'Circling the strip with the largest shaded part, ordering the parts and choosing which pizza piece is smaller explains that the more fractional parts a whole is partitioned into, the smaller the part (TEKS 2.3.B; CCSS 2.G.A.3).', '2:equal-shares-shapes'),
  P('2:story-problems-within-1000', 'G2-842', NBT, ['2.NBT.B.7', '2.OA.A.1'], 'Solve one-step and two-step addition and subtraction story problems within 1,000 and write a story problem for a number sentence',
    'Solving how many went to the fair in all, how many pencils the store has after it got more and sold some, and writing a story for 497 + 460 = □ solves one-step and multistep word problems within 1,000 and generates problems (TEKS 2.4.C and 2.4.D; CCSS 2.NBT.B.7 and 2.OA.A.1).', '2:column-method'),
  P('2:missing-number-anywhere', 'G2-843', OA, ['2.OA.A.1'], 'Solve story problems whose missing number is the start, the change or the result, with a bar model and the equation that fits',
    'Choosing 43 + □ = 71 or 51 - □ = 27 from the bar model of each story and solving it represents and solves addition and subtraction word problems where unknowns may be any one of the terms (TEKS 2.7.C; CCSS 2.OA.A.1, unknowns in all positions).', '2:two-step-word-problems'),
  P('2:shapes-from-clues', 'G2-844', GEO, ['2.G.A.1'], 'Find and draw the shape that fits a clue of sides and vertices (a pentagon, a hexagon, an octagon, a rhombus with no square corners)',
    'Circling the shape with 5 sides and 5 vertices and drawing a shape with 4 equal sides and no square corners on dot paper creates two-dimensional shapes based on given attributes (TEKS 2.8.A; CCSS 2.G.A.1).', '2:2d-attributes'),
  P('2:compose-decompose-shapes', 'G2-845', GEO, ['1.G.A.2'], 'Name the big shape small shapes make (six triangles make a hexagon) and the shapes a line cuts a shape into, and the solids one can build',
    'Naming the hexagon that triangles or trapezoids make, the two trapezoids a line cuts a hexagon into and the solids one can build from cubes composes and decomposes two-dimensional shapes and composes three-dimensional figures (TEKS 2.8.D and 2.8.E; CCSS 1.G.A.2, a grade below).', '2:shapes-from-clues'),
  P('2:inches-feet-centimeters', 'G2-846', MD, ['2.MD.A.2'], 'Measure a length in inches and feet, in centimeters and 10-centimeter rods, and tell why the smaller unit takes more',
    'Counting inch tiles and centimeter cubes, counting on by 12s or 10s and circling the unit it took more of finds lengths with standard units and describes the inverse relationship between the size of the unit and the number of units (TEKS 2.9.A and 2.9.B; CCSS 2.MD.A.2).', '2:measure-with-ruler'),
  P('2:what-the-graph-tells', 'G2-847', MD, ['2.MD.D.10'], 'Choose the sentences a bar graph or pictograph shows, find how many more, and make a prediction from the data',
    'Checking that more students chose winter than spring, finding how many more chose lions than monkeys and predicting the next vote draws conclusions and makes predictions from information in a graph (TEKS 2.10.D; CCSS 2.MD.D.10).', '2:scaled-pictograph'),
  P('2:saving-deposits-withdrawals', 'G2-848', MD, ['D2.Eco.10.K-2', 'D2.Eco.9.K-2'], 'Fill in a savings table week by week, find the week a goal is reached, and tell deposits from withdrawals and the new balance',
    'Filling in $5, $10, $15 for each week, finding the week the $35 truck is reached and circling deposit or withdrawal with the new balance calculates how money saved accumulates and distinguishes between deposits and withdrawals (TEKS 2.11.A and 2.11.C; C3 D2.Eco.10.K-2 and D2.Eco.9.K-2).', '2:shopping-money'),
  P('2:spend-save-borrow', 'G2-849', MD, ['D2.Eco.2.K-2'], 'Tell spending from saving and responsible borrowing from irresponsible borrowing (ask first, take care of it, give it back, pay back as promised)',
    'Circling spending or saving for each card and choosing the responsible way to borrow a pencil or money explains that saving is an alternative to spending and distinguishes responsible from irresponsible borrowing (TEKS 2.11.B and 2.11.D; C3 D2.Eco.2.K-2).', '2:saving-deposits-withdrawals'),
  P('2:safe-material-tests', 'G2-850', SCI, [], 'Tell safe from unsafe ways to test materials: goggles, never taste, scissors pointing down, wave the air to smell, wipe up spills, wash hands, ask before warm water',
    'Circling safe or not safe for tasting materials or carrying scissors and numbering the steps of a safe test identifies, describes and demonstrates safe practices during investigations (TEKS SCI.2.1.C).', '2:materials', NO_SAFETY),
  P('2:materials-solve-problems', 'G2-851', SCI, ['2-PS1-2'], 'Tell how inventions solve problems by the properties of their materials: a waterproof raincoat, thick oven mitts, a life jacket that floats',
    'Checking how a refrigerator, a life jacket and oven mitts help and matching each problem to the invention that solves it explains how materials and inventions help people (TEKS SCI.2.4.A; NGSS 2-PS1-2, which materials suit a purpose).', '2:best-material'),
  P('2:natural-or-human-made', 'G2-852', SCI, [], 'Sort natural resources (water, wood, rock, wool) from human-made (manmade) ones (cardboard, plastic, glass, steel) and tell what each human-made one is made from',
    'Circling natural or human-made for each card and the natural resource a T-shirt or paper is made from distinguishes between natural and manmade resources (TEKS SCI.2.11.A).', '2:take-apart-build',
    'NGSS K-2 names no standard on natural and human-made resources.'),
  P('2:models-of-land-water', 'G2-853', SCI, ['2-ESS2-2'], 'Tell what a model of land and water shows (a sand river, a clay volcano, a blue-painted island) and what it cannot show',
    'Choosing an advantage of a sand river model, what the blue stands for and the limit of a clay volcano identifies basic advantages and limitations of models (TEKS SCI.2.2.A; NGSS 2-ESS2-2, a model of land and bodies of water).', '2:landform-model'),
  P('2:claims-evidence-heating-cooling', 'G2-854', SCI, ['2-PS1-4'], 'Choose the best evidence for a claim about heating or cooling (the chocolate got soft and sticky) and answer a friend respectfully',
    'Checking the evidence for "heat makes butter melt" and "cooling turns water into ice" and the respectful answer listens actively and asks questions to understand evidence (TEKS SCI.2.3.C; NGSS 2-PS1-4, an argument with evidence about heating and cooling).', '2:change-back-claim'),
  P('2:scientists-who-help', 'G2-855', SCI, [], 'Tell what Alexander Graham Bell, Marie Daly, Mario Molina and Jane Goodall invented or studied',
    'Choosing the scientist for each sentence and writing what one would study identifies scientists and inventors and how their work helps us understand the world (TEKS SCI.2.4.B).', '2:plants-for-habitats', NO_SCIENTISTS),
  P('2:body-parts-food-water-air', 'G2-857', SCI, [], 'Tell how an animal\'s body parts help it get food, water and air (a duck\'s flat bill, a frog\'s sticky tongue, a whale\'s blowhole) and compare two animals',
    'Checking what a duck\'s bill, an eagle\'s talons and a whale\'s blowhole help the animal get and comparing two animals in writing identifies how the physical characteristics of animals help them meet their basic needs (TEKS SCI.2.13.B).', '2:habitats-adaptations',
    'NGSS ties external parts to survival in 1-LS1-1 as a design task and in 4-LS1-1 (grade 4); none fits this page.'),
  P('2:pushes-change-shape-motion', 'G2-858', SCI, ['K-PS2-1'], 'Tell how a push or a collision changes an object\'s shape or motion, and that a stronger push makes a toy car go faster and farther',
    'Checking what a bowling ball does to the pins and squeezing clay, numbering the steps of a push test and writing what a stronger push does explains how objects push on each other and how pushes change shape and motion (TEKS SCI.2.7.A and SCI.2.7.B; NGSS K-PS2-1, taught in Kindergarten).', '2:claims-evidence-heating-cooling'),
  P('2:quiet-loud-sounds', 'G2-859', SCI, [], 'Sort quiet sounds from loud ones and tell why each level is used: a whisper so we do not bother others, a fire alarm to warn people',
    'Circling quiet or loud for a whisper or a siren and choosing why a lullaby is soft and a fire alarm is loud explains how different levels of sound are used in everyday life (TEKS SCI.2.8.B).', '2:pushes-change-shape-motion',
    'NGSS sound is 1-PS4-1 (vibrations); no standard covers how levels of sound are used.'),
  P('2:sun-moon-telescopes', 'G2-860', SCI, [], 'Tell that the Sun is a star that gives Earth light and heat, the Moon reflects the Sun\'s light, and a telescope makes faraway things look bigger; never look at the Sun',
    'Choosing what the Sun gives Earth, why the Moon looks bright and what we see better with a telescope describes the Sun as a star and the Moon as reflecting light, and how tools help us observe (TEKS SCI.2.9.A and SCI.2.9.B).', '2:moon-phases',
    'NGSS sets the Sun as a star in grade 5 (5-ESS1-1); no K-2 standard on the telescope.'),
  // ---------------------------------------------------------------- Grade 3
  P('3:place-value-to-100000', 'G3-905', NBT, ['4.NBT.A.2'], 'Read, write and compare numbers to 100,000 in standard and expanded form, and tell that ten of one place make one of the next',
    'Checking the expanded form of 98,914, circling how many thousands make a ten thousand, comparing 75,842 and 75,832 and ordering three numbers composes and decomposes numbers to 100,000 and compares and orders them (TEKS 3.2.A, 3.2.B and 3.2.D; CCSS 4.NBT.A.2, a grade up).', '3:compare-4-digit'),
  P('3:work-income-credit', 'G3-906', MD, ['D2.Eco.6.3-5', 'D2.Eco.10.3-5'], 'Tell how skills and work connect to income, and that credit is borrowed money the borrower pays back, often with interest',
    'Checking that skills and training can lead to jobs that pay more and solving how much of a $43 payback is interest explains the connection between human capital and income and that credit is paid back to the lender, usually with interest (TEKS 3.9.A and 3.9.D; C3 D2.Eco.6.3-5 and D2.Eco.10.3-5).', '3:muldiv-word-problems'),
  P('3:scarcity-price-spending', 'G3-907', MD, ['D2.Eco.1.3-5'], 'Tell what happens to a price when a good is scarce or plentiful, and the costs and benefits of planned and unplanned spending',
    'Circling whether the price goes up after a freeze or down when the bakery made too many muffins, and choosing the cost and the benefit of a spending choice, describes how scarcity affects cost and the costs and benefits of planned and unplanned spending (TEKS 3.9.B and 3.9.C; C3 D2.Eco.1.3-5).', '3:work-income-credit'),
  P('3:savings-plans-decisions', 'G3-908', MD, ['D2.Eco.1.3-5'], 'Solve savings plan problems (how much after 4 weeks, how many weeks to a goal, who reaches it first) and sort money decisions into income, spending, saving, credit and giving',
    'Solving how many weeks $5 a week takes to reach $35, who reaches $48 first, and circling the kind of each money decision lists reasons to save, explains the benefit of a savings plan and identifies decisions about income, spending, saving, credit and giving (TEKS 3.9.E and 3.9.F; C3 D2.Eco.1.3-5).', '3:scarcity-price-spending'),
  P('3:times-as-many', 'G3-910', OA, ['4.OA.A.1'], 'Read a multiplication expression as a comparison: 4 × 6 means 4 times as many as 6, with a bar model, and find its value',
    'Circling 4 × 6 for "4 times as many shells as Leo\'s 6", choosing what 3 × 13 means and drawing the bars to find the value describes a multiplication expression as a comparison (TEKS 3.5.C; CCSS 4.OA.A.1, a grade up).', '3:commutative'),
  P('3:faces-edges-vertices', 'G3-911', GEO, ['2.G.A.1'], 'Name solids and count their faces, edges and vertices; tell which have a curved surface and find a solid from its attributes',
    'Naming each solid, circling whether it has a curved surface, counting the 5 faces, 9 edges and 6 vertices of a triangular prism and finding the solid that fits a clue classifies three-dimensional figures by formal geometric language (TEKS 3.6.A; CCSS 2.G.A.1, faces of solids a grade below).', '3:classify-quadrilaterals'),
  P('3:fractions-sums-of-unit-fractions', 'G3-912', NF, ['3.NF.A.1'], 'Write a fraction as a sum of unit fractions (3/4 = 1/4 + 1/4 + 1/4) and add unit fractions to name a fraction',
    'Checking that 5/6 = 1/6 + 1/6 + 1/6 + 1/6 + 1/6, adding 1/8 + 1/8 + 1/8 to 3/8 and writing a shaded part both ways composes and decomposes a fraction a/b as a sum of parts 1/b (TEKS 3.3.D; CCSS 3.NF.A.1).', '3:fraction-unit-build'),
  P('3:safety-equipment', 'G3-913', SCI, [], 'Choose the safety equipment for each job (goggles, gloves, an apron, a first aid kit, a fire extinguisher used by an adult) and tell safe from unsafe actions',
    'Circling goggles for the vinegar and baking soda test, gloves for garden soil and the first aid kit for a scraped knee, and numbering the steps of a safe test demonstrates safe practices and the use of safety equipment (TEKS SCI.3.1.C).', '3:investigation', NO_SAFETY),
  P('3:plan-push-pull-test', 'G3-914', SCI, ['3-PS2-1'], 'Plan a fair push test (change only how hard you push, keep the car and the floor the same), push three times, and listen for a classmate\'s evidence',
    'Checking what a kick changes, what stays the same in a fair push test and which classmate gives evidence plans a test of how a push or pull changes position and motion and listens actively to evidence (TEKS SCI.3.7.B and SCI.3.3.C; NGSS 3-PS2-1).', '3:balanced-forces'),
  P('3:ramps-speed-energy', 'G3-915', SCI, ['4-PS3-1'], 'Read a ramp table and tell that a higher ramp makes a marble move faster and roll farther: a faster object has more mechanical energy',
    'Reading how far a marble rolled from 1 to 4 books, finding how much farther it rolled and predicting the next height demonstrates that the faster a moving object goes the more mechanical energy it has (TEKS SCI.3.8.B; NGSS 4-PS3-1, a grade up).', '3:friction'),
  P('3:models-sun-earth-moon', 'G3-916', SCI, [], 'Tell what orbits what and how long it takes (Earth around the Sun in about a year, the Moon around Earth in about a month, one spin in a day) and the strengths and limits of an orbit model',
    'Choosing what the Moon orbits, how long one orbit of the Sun takes, and a strength or a limit of a globe or a computer model constructs models and explains the orbits of the Sun, Earth and Moon and the limits of models (TEKS SCI.3.9.A and SCI.3.2.A).', '3:planets',
    'NGSS sets the Earth-Sun-Moon orbit model in middle school (MS-ESS1-1).'),
  P('3:discoveries-changed-world', 'G3-917', SCI, [], 'Tell how discoveries and inventions help people and changed science and life (vaccines, the airplane, the light bulb, eyeglasses, weather satellites)',
    'Checking how a vaccine, eyeglasses or a weather satellite helps and how the polio vaccine changed people\'s lives explains how scientific discoveries and innovative solutions affect science and society (TEKS SCI.3.4.A).', '3:compare-magnet-solutions', NO_SCIENTISTS),
  P('3:where-scientists-learn', 'G3-918', SCI, [], 'Choose where to learn about a science question (a library, a museum, a trusted website, a science group, a mentor) and match STEM careers to their work',
    'Checking that the library has a book about volcanoes and a bird-watching club knows local birds, and matching STEM careers to their work, researches and explores resources such as museums, libraries, professional organizations and mentors (TEKS SCI.3.4.B).', '3:variation-in-a-group', NO_SCIENTISTS),
  P('3:states-of-matter-changes', 'G3-919', SCI, ['2-PS1-1', '2-PS1-4'], 'Sort solids, liquids and gases (a solid keeps its shape, a liquid takes the shape of its container, a gas fills it) and predict the change heating or cooling makes',
    'Circling solid, liquid or gas for a coin, vinegar or helium and predicting what happens to melted wax that cools or water in the freezer classifies matter by state and predicts changes caused by heating and cooling (TEKS SCI.3.6.B and SCI.3.6.C; NGSS 2-PS1-1 and 2-PS1-4, a grade below).', '3:changes-of-state'),
  P('3:energy-all-around', 'G3-920', SCI, ['4-PS3-2'], 'Name light, sound, thermal and mechanical energy in everyday scenes (a whistle, a flashlight, a hot pan, a moving bicycle)',
    'Circling the kind of energy of a whistle, a heater or a rolling ball and choosing the energy of a guitar string or windmill blades identifies everyday examples of energy such as light, sound, thermal and mechanical (TEKS SCI.3.8.A; NGSS 4-PS3-2, a grade up).', '3:combine-materials'),
  P('3:combine-materials', 'G3-921', SCI, ['2-PS1-2'], 'Choose and combine materials for their properties (foam that floats, folded paper that is stiffer, clay that makes a sand brick stronger) and plan a tower',
    'Choosing foam for a boat, folding paper for a bridge, clay for a stronger brick and straw for adobe, and planning a tower, demonstrates that materials can be combined based on their physical properties and justifies the choice (TEKS SCI.3.6.D; NGSS 2-PS1-2).', '3:states-of-matter-changes'),
  P('3:slow-fast-earth-changes', 'G3-922', SCI, ['2-ESS1-1', '4-ESS2-1'], 'Sort slow changes to Earth (weathering by rain, wind, ice and roots; soil forming) from fast ones (volcanoes, earthquakes, landslides) and tell how soil forms',
    'Circling slow or fast for lava, an earthquake, ice in cracks and tree roots, choosing how clay formed and ordering soil forming explains how soil is formed by weathering and decomposition and investigates rapid changes such as volcanoes, earthquakes and landslides (TEKS SCI.3.10.B and SCI.3.10.C; NGSS 2-ESS1-1 and 4-ESS2-1).', '3:models-sun-earth-moon'),
  P('3:use-save-resources', 'G3-923', SCI, ['5-ESS3-1'], 'Tell how people use natural resources (sand for glass, cotton for T-shirts, rock for roads) and why and how to conserve them: reduce, reuse, recycle',
    'Checking what is made from sand and cotton, how recycling glass saves sand, and sorting reduce, reuse and recycle explores the use of natural resources, the effects of conservation and ways to conserve (TEKS SCI.3.11.A, SCI.3.11.B and SCI.3.11.C; NGSS 5-ESS3-1, protecting Earth\'s resources).', '3:slow-fast-earth-changes'),
  P('3:migration-hibernation-dormancy', 'G3-924', SCI, [], 'Sort migration, hibernation and dormancy and tell what about the weather causes each (cold, less rain, less food)',
    'Circling migration for gray whales, hibernation for a groundhog and dormancy for a pecan tree, and choosing what the weather causes, explains how temperature and precipitation affect animal migration and hibernation and plant dormancy (TEKS SCI.3.12.A).', '3:habitat-change',
    'NGSS names no standard on migration, hibernation or dormancy; 3-LS4-3 is about which organisms survive in a habitat.'),
  P('3:energy-in-food-chains', 'G3-925', SCI, ['5-PS3-1', '5-LS2-1'], 'Order a food chain from the Sun and tell where the energy goes; predict what happens when one living thing is removed',
    'Numbering the Sun, water plants, an insect, a frog and a heron, telling where the mouse\'s energy went and what happens to the herons when the frogs are removed identifies and describes the flow of energy in a food chain and predicts how changes affect the ecosystem (TEKS SCI.3.12.B; NGSS 5-PS3-1 and 5-LS2-1, grade 5).', '3:migration-hibernation-dormancy'),
  P('3:weather-in-texas-cities', 'G3-926', SCI, ['3-ESS2-1'], 'Read a weather table of four cities and compare air temperature, wind direction and precipitation at the same time',
    'Finding the warmest and the coldest city, the city where the wind came from the east and how many degrees warmer Brownsville was than Amarillo compares and contrasts weather in different locations (TEKS SCI.3.10.A; NGSS 3-ESS2-1, data in tables to describe weather).', '3:weather-data'),
];
const JOIN = { 'G1-862': '1:units-give-different-numbers', 'G3-909': '3:multiply-in-steps', 'G2-856': '2:food-chains' };
// a joined point already teaches the type's Texas line (en-tx crosswalk-authored.json; checked below)
// an existing point gains the Texas row of a line an existing type of it meets
const EXISTING_TX = {
  '2:shopping-money': { id: '3.4.C', why: 'G3-474 counts collections of coins and bills to find their value: determine the value of a collection of coins and bills.' },
  '3:area-model': { id: '3.6.D', why: 'G3-489 splits an L-shape into two rectangles and adds their areas: decompose composite figures formed by rectangles into non-overlapping rectangles to determine the area.' },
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
for (const p of POINTS) for (const l of linesOf(p.type)) if (!txNodes.has(l)) throw new Error(l + ' is not a node of the en-tx registry');
for (const [, x] of Object.entries(EXISTING_TX)) if (!txNodes.has(x.id)) throw new Error(x.id + ' is not a node of the en-tx registry');
{ // the 96 lines of LINES-TX3.md are each met by a type of the batch, or by an existing type (EXISTING_TX)
  const want = new Set([...fs.readFileSync('C:/Users/rkgen/lcs-stage-d/stage-f/curr-en/tx-c2/LINES-TX3.md', 'utf8').matchAll(/\*\*((?:SCI\.)?[K0-9]\.\d+\.[A-Z])\*\*/g)].map((m) => m[1]));
  const got = new Set(TYPES.flatMap((t) => linesOf(t.id)).concat(Object.values(EXISTING_TX).map((x) => x.id)));
  const miss = [...want].filter((x) => !got.has(x)), extra = [...got].filter((x) => !want.has(x));
  if (want.size !== 96 || miss.length || extra.length) throw new Error('lines: ' + want.size + ' wanted, missing ' + miss.join(' ') + ', extra ' + extra.join(' '));
}
const typeDir = (t) => `scripts/worksheet-gen/types/${t[0] === 'K' ? 'k' : 'g' + t[1]}`;
for (const t of POINTS.map((p) => p.type).concat(Object.keys(JOIN))) if (!fs.readdirSync(file(typeDir(t))).some((x) => x.startsWith(t + '-'))) throw new Error('no type file ' + t);
if (new Set(POINTS.map((p) => p.tp)).size !== POINTS.length || new Set(POINTS.map((p) => p.type).concat(Object.keys(JOIN))).size !== POINTS.length + Object.keys(JOIN).length) throw new Error('a point or a type twice');
if (POINTS.length + Object.keys(JOIN).length !== TYPES.length) throw new Error(POINTS.length + Object.keys(JOIN).length + ' types placed; the table has ' + TYPES.length);
const txAuthored = JSON.parse(read('frontend/content/curricula/en-tx/crosswalk-authored.json')).points;
for (const [t, tp] of Object.entries(JOIN)) {
  const p = allPts.find((x) => x.id === tp); if (!p) throw new Error('no point ' + tp + ' to join');
  if (p.grade !== (t[0] === 'K' ? 'K' : t[1])) throw new Error(t + ' joins ' + tp + ' of another grade');
  const q = txAuthored[tp]; for (const l of linesOf(t)) if (!q || !(q.rows || []).some((r) => r.id === l && r.rel === 'teaches')) throw new Error('en-tx: ' + tp + ' does not teach ' + l);
}
for (const p of POINTS) if (p.grade !== (p.type[0] === 'K' ? 'K' : p.type[1])) throw new Error(p.tp + ' is not of the grade of ' + p.type);
for (const p of POINTS) if (!/TEKS (SCI\.)?[K1-3]\.\d+\.[A-Z]/.test(p.why)) throw new Error(p.tp + ': the why names no TEKS line');
for (const p of POINTS) for (const l of linesOf(p.type)) if (!p.why.includes(l)) throw new Error(p.tp + ': the why does not name ' + l);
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
  out.push([f, jsonLike(raw, j)]);
}
{ // Texas: a `teaches` row from each point to its TEKS line(s) (the merge rule of apply-teach-tx.js)
  const f = 'frontend/content/curricula/en-tx/crosswalk-authored.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {
    if (j.points[p.tp]) throw new Error('en-tx: ' + p.tp + ' is authored already');
    j.points[p.tp] = { rows: linesOf(p.type).map((id) => ({ id, rel: 'teaches' })), why: p.why, review: REVIEW };
  }
  for (const [tp, x] of Object.entries(EXISTING_TX)) {
    const q = j.points[tp]; if (!q || !q.rows) throw new Error('en-tx: ' + tp + ' has no rows');
    const r = q.rows.find((y) => y.id === x.id);
    if (r && r.rel === 'teaches') throw new Error('en-tx: ' + tp + ' teaches ' + x.id + ' already: this script ran before');
    if (r) r.rel = 'teaches'; else q.rows.push({ id: x.id, rel: 'teaches' });
    q.why = (q.why ? q.why + ' ' : '') + '(' + x.id + ') ' + x.why; q.review = REVIEW;
  }
  out.push([f, jsonLike(raw, j)]);
}
for (const loc of fs.readdirSync(file('frontend/content/curricula')).filter((d) => d !== 'en-tx' && fs.existsSync(file(`frontend/content/curricula/${d}/crosswalk-authored.json`)))) {
  const f = `frontend/content/curricula/${loc}/crosswalk-authored.json`, raw = read(f), j = JSON.parse(raw);
  const holder = j.points || j;
  for (const p of POINTS) {
    if (holder[p.tp]) throw new Error(loc + ': ' + p.tp + ' is authored already');
    holder[p.tp] = { none: 'not yet read against this curriculum', why: 'The point was added on 2026-12-15 for a new English-only page (Texas math and science batch TX3); read it against this curriculum when its language gets the page.' };
  }
  out.push([f, jsonLike(raw, j)]);
}
{ // the teaching order: math is authored (insert each new point after the one it builds on); science gets the
  // mechanical order it had, with each new point right after the one it builds on
  const f = 'frontend/content/teaching-graph/order.json', raw = read(f), j = JSON.parse(raw);
  if (!j.subjects.math) throw new Error('order.json lists no math');
  if (j.subjects.science) throw new Error('order.json lists science already: this script ran before, or someone authored it (insert the new points by hand)');
  const science = {};
  for (const g of ['P', 'K', '1', '2', '3'].filter((x) => allPts.some((p) => p.subject === 'science' && p.grade === x))) science[g] = allPts.filter((p) => p.subject === 'science' && p.grade === g).sort((a, b) => a.order - b.order).map((p) => p.id);
  j.subjects.science = science;
  for (const subject of ['math', 'science']) {
    for (const g of Object.keys(j.subjects[subject])) {
      const list = j.subjects[subject][g];
      if (POINTS.some((p) => list.includes(p.tp))) throw new Error('order.json ' + subject + ' ' + g + ' lists a new point already');
      let pending = POINTS.filter((p) => p.subject === subject && p.grade === g);
      while (pending.length) {
        const next = pending.filter((p) => list.includes(p.after));
        if (!next.length) throw new Error('order: ' + pending.map((p) => p.tp + ' after ' + p.after).join(', ') + ' cannot be placed (no such ' + subject + ' point of grade ' + g + ')');
        for (const p of next) list.splice(list.indexOf(p.after) + 1, 0, p.tp);
        pending = pending.filter((p) => !next.includes(p));
      }
    }
  }
  for (const p of POINTS) if (!j.subjects[p.subject][p.grade] || !j.subjects[p.subject][p.grade].includes(p.tp)) throw new Error('order: ' + p.tp + ' was not placed');
  out.push([f, jsonLike(raw, j)]);
}
// ---- then everything is written
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log('added ' + POINTS.length + ' teaching points (' + POINTS.filter((p) => p.subject === 'math').length + ' math, ' + POINTS.filter((p) => p.subject === 'science').length + ' science; ' + POINTS.filter((p) => !p.codes.length).length + ' with no national standard), ' + Object.keys(JOIN).length + ' types joined (' + Object.entries(JOIN).map(([t, p]) => t + ' -> ' + p).join(', ') + '); Texas rows for ' + POINTS.length + ' points and ' + Object.keys(EXISTING_TX).length + ' existing points; files: ' + out.length);
