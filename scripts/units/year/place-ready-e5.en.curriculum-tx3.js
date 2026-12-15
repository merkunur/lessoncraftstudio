#!/usr/bin/env node
/**
 * English E5, Texas math and science batch TX3 (2026-12-15): the 71 new page types K-820..829, G1-860..877,
 * G2-840..860 and G3-905..926 (Level Set ycg; points by scripts/units/year/add-points-tx3.en.js, 68 new points, G1-862
 * joined to 1:units-give-different-numbers, G3-909 to 3:multiply-in-steps, G2-856 to 2:food-chains) go into the English
 * units of the math and science year plans; the personal financial literacy pages (TEKS math 9 and 11) go into the money
 * units of the social studies plans, as their rows name. A type counts only once a lesson of a live unit hands it out.
 * Every lesson has its teacher note and its hands-on routine: scripts/units/notes/en-curriculum-tx3.js (notes/apply.js
 * merges it).
 *
 *   Each type is a NEW lesson right after the lesson it builds on, else at the end of its unit (G3-905, place value to
 *   100,000, opens its unit: the rounding lessons after it build on it).
 *   The six units the triage proposed: an existing unit already teaches four of the topics, or none has three lessons:
 *     g1-pushes-pulls-and-heat -> g1-sound-and-vibrations (the TEKS strand "force, motion, and energy": sound, pushes
 *       and pulls, heat), g1-rocks-soil-and-water -> g1-materials-and-rafts (soils and rocks are Earth materials, next to
 *       what things are made of), g2-forces-and-sound -> g2-heating-and-cooling (force, motion, and energy again), and
 *       g3-earth-sun-moon-and-planets + g3-earth-materials-and-resources -> ONE new unit g3-earth-and-space (the TEKS
 *       strand "Earth and space": orbits, changes to Earth's surface, natural resources), which also takes the published,
 *       not yet taught point 3:planets (G3-394, G3-395; TEKS SCI.3.9.B), so it has the 4 lessons a unit needs.
 *       g3-matter-and-energy is new: states of matter, combining materials, energy forms, and G3-915 (ramps and
 *       mechanical energy, SCI.3.8.B), moved there from g3-forces-and-motion to sit with the energy lessons (3.8.A).
 *   Four units would pass 9 lessons and are split: the lessons from a natural break to the end (old and new, in their
 *   order) form a second unit of the same plan right after the first; the first unit keeps its id and slug, and its
 *   title where the title stays true:
 *     g1-shapes-measuring-graphs  "Shapes and Measuring" (6) + g1-graphs-patterns-equal-shares (5)
 *     g2-measurement-time-money   "Measuring Length" (6) + g2-time-and-money (4)
 *     g3-fractions                "Fractions" (6) + g3-comparing-equivalent-fractions (4)
 *     g3-money-choices-and-work   "Money, Choices and Work" (6) + g3-saving-budgets-and-business (5)
 *
 *   Lesson numbers after an inserted lesson move up by one; every lesson keeps its key (point / id), its definition and
 *   its order among the old lessons, across a split too (proved below). Weeks: apply-pacing-to-defs sets every unit's
 *   weeks again.
 *
 *   node scripts/units/year/place-ready-e5.en.curriculum-tx3.js        (refuses to run twice; checks before it writes)
 * Then: notes/apply.js · assemble --loc=en · apply-pacing-to-defs · assemble --loc=en · gates · coverage --loc=en ·
 * curriculum-breadth · status.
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
const NOTES_FILE = 'scripts/units/notes/en-curriculum-tx3.js';
const TYPES_TABLE = 'C:/Users/rkgen/lcs-stage-d/stage-f/curr-en/tx-c2/tx3/work/types-table.js';
const L = (point, type) => ({ point, types: [type] });
const MAX_LESSONS = 9;
const MK = 'Kindergarten math unit: ', M1 = 'Grade 1 math unit: ', M2 = 'Grade 2 math unit: ', M3 = 'Grade 3 math unit: ';
const SK = 'A Kindergarten science unit: ', S1 = 'A Grade 1 science unit: ', S2 = 'A Grade 2 science unit: ', S3 = 'A Grade 3 science unit: ';
const SSK = 'A Kindergarten social studies unit: ', SS1 = 'A Grade 1 social studies unit: ', SS2 = 'A Grade 2 social studies unit: ', SS3 = 'A Grade 3 social studies unit: ';
// the units the triage proposed and where their types go (header)
const TYPE_MOVED = { 'G3-915': 'g3-matter-and-energy' };   // ramps, speed and mechanical energy (SCI.3.8.B) joins the energy lessons (3.8.A)
const DECIDED = { 'g1-pushes-pulls-and-heat': 'g1-sound-and-vibrations', 'g1-rocks-soil-and-water': 'g1-materials-and-rafts', 'g2-forces-and-sound': 'g2-heating-and-cooling',
  'g3-earth-sun-moon-and-planets': 'g3-earth-and-space', 'g3-earth-materials-and-resources': 'g3-earth-and-space' };

// ---- a new lesson after the lesson it builds on (`after`: its key, or the key of a lesson added just before), at the
//      end (`after: null`) or first (`after: '^'`), and the unit's description (was -> now; `now` counts the lessons the
//      unit holds at the end, after a split); `title`: [was, now] and `metaTitle`: [was, now] where a split changes them
const INSERT = {
  // ---------------------------------------------------------------- Kindergarten
  'k-teen-numbers-and-counting-to-100': { add: [{ after: 'K:teen-numbers#ten-and-how-many-more', lesson: L('K:compare-numbers-to-20', 'K-820') }],
    was: 'A four-week ' + MK + '8 lessons on teen numbers as ten and some more, counting to 100, counting on from any number, and counting by tens.',
    now: 'A four-week ' + MK + '9 lessons on teen numbers as ten and some more, comparing numbers to 20, counting to 100, counting on, and counting by tens.' },
  'k-adding-and-taking-away-within-10': { add: [{ after: null, lesson: L('K:explain-how-i-solved', 'K-821') }],
    was: 'A three-week ' + MK + '5 lessons on putting two groups together, taking away on a ten-frame, and adding, take-away, and put-together stories.',
    now: 'A three-week Kindergarten math unit: 6 lessons on joining groups, taking away on a ten-frame, adding and take-away stories, and telling how we solved it.' },
  'k-shapes': { add: [{ after: '2:solids-in-real-life#name-the-solid-shapes', lesson: L('K:faces-of-solids', 'K-822') }],
    was: 'A three-week ' + MK + '7 lessons on naming shapes, counting sides, flat and solid shapes, naming solids, tangrams, mirror pictures, and drawing.',
    now: 'A three-week Kindergarten math unit: 8 lessons on naming shapes, sides, flat and solid shapes, faces of solids, tangrams, mirror pictures, and drawing.' },
  'k-sorting-tallies-days': { add: [{ after: 'K:tally-marks', lesson: L('K:make-a-picture-graph', 'K-823') }],
    was: 'A three-week ' + MK + '5 lessons on counting each kind, tally marks, estimating, heavier and lighter, and the days of the week.',
    now: 'A three-week Kindergarten math unit: 6 lessons on counting each kind, tally marks, picture graphs, estimating, heavier and lighter, and the days of the week.' },
  'k-helpers-needs-wants': { add: [{ after: null, lesson: L('K:income-or-gift', 'K-824') }],
    was: SSK + '5 lessons on community helpers, needs and wants, how families meet them, making a choice, and goods and services.',
    now: 'A Kindergarten social studies unit: 6 lessons on community helpers, needs and wants, how families meet them, choices, goods and services, and income or gifts.' },
  'k-senses-and-body': { add: [{ after: 'K:five-senses', lesson: L('K:safe-scientists', 'K-825') }],
    was: SK + '4 lessons on the five senses, body parts, what a body needs to live, and living or not living, each with a hands-on routine.',
    now: SK + '5 lessons on the five senses, being a safe scientist, body parts, what a body needs to live, and living or not living.' },
  'k-animals-and-homes': { add: [{ after: 'K:animal-home', lesson: L('K:what-a-model-shows', 'K-826') }],
    was: SK + '4 lessons on where animals live, what animals eat, building a home for an animal, and how animals change the land around them.',
    now: 'A Kindergarten science unit: 5 lessons on where animals live, what they eat, building an animal home, what a model shows, and how animals change the land.' },
  'k-pushes-and-pulls': { add: [{ after: null, lesson: L('K:good-science-listeners', 'K-827') }],
    was: SK + '5 lessons on pushes and pulls, harder pushes, changing direction, and building and testing ramps, each with a hands-on test.',
    now: SK + '6 lessons on pushes and pulls, harder pushes, changing direction, building and testing ramps, and listening to what a friend found.' },
  'k-sunlight-and-earth-care': { add: [{ after: 'K:natural-made', lesson: L('K:observe-rocks', 'K-829') }, { after: 'K:observe-rocks', lesson: L('K:inventions-and-scientists', 'K-828') }],
    was: SK + '5 lessons on day and night, sun and shade, making shade for an ice cube, natural or made by people, and recycling and reusing.',
    now: 'A Kindergarten science unit: 7 lessons on day and night, sun and shade, natural or made by people, rocks up close, inventions, scientists, and recycling.' },
  // ---------------------------------------------------------------- Grade 1
  'g1-doubles-three-addends-number-walls': { add: [{ after: '1:fact-families#think-addition-to-subtract', lesson: L('1:fact-strategies-to-20', 'G1-860') }],
    was: 'A five-week ' + M1 + '8 lessons on doubles, near doubles, making ten, adding to subtract, true or false equations, odd and even, and three addends.',
    now: 'A five-week Grade 1 math unit: 9 lessons on doubles, making ten, adding to subtract, naming fact strategies, true or false, odd and even, and three addends.' },
  'g1-story-problems-within-20': { add: [{ after: null, lesson: L('1:stories-for-number-sentences', 'G1-861') }],
    was: 'A three-week ' + M1 + '5 lessons on story problems within 20: a missing part, a missing change, how many more or fewer, and three numbers to add.',
    now: 'A three-week ' + M1 + '6 lessons on story problems within 20: a missing part or change, more or fewer, three numbers, and stories for number sentences.' },
  'g1-shapes-measuring-graphs': { add: [{ after: '1:shape-attributes', lesson: L('1:shapes-on-dot-paper', 'G1-863') }, { after: '1:measure-length-units#no-gaps-no-overlaps', lesson: L('1:units-give-different-numbers', 'G1-862') }],
    was: 'A five-week ' + M1 + '9 lessons on shapes, tangram puzzles, measuring length, sorting, picture and bar graphs, patterns, and halves and fourths.',
    now: 'A three-week Grade 1 math unit: 6 lessons on shape sides and vertices, shapes on dot paper, tangrams, and measuring length with one and two units.',
    title: ['Shapes, Measuring, and Graphs', 'Shapes and Measuring'], metaTitle: ['Grade 1 Math Lesson Plans: Shapes, Measuring, and Graphs', 'Grade 1 Math Lesson Plans: Shapes and Measuring'] },
  'g1-goods-services-money': { add: [{ after: null, lesson: L('1:spend-save-give', 'G1-864') }],
    was: SS1 + '5 lessons on goods and services, the many jobs behind one good, earning money, prices at the market, and saving for a goal.',
    now: 'A Grade 1 social studies unit: 6 lessons on goods and services, jobs behind a good, earning money, prices, saving for a goal, and spend, save, or give.' },
  'g1-add-subtract-within-10': { add: [{ after: '1:add-within-10-models', lesson: L('1:quick-looks', 'G1-865') }],
    was: 'A four-week ' + M1 + '7 lessons on adding and subtracting within 10, each with a teacher note, practice pages, and on-screen practice.',
    now: 'A four-week Grade 1 math unit: 8 lessons on adding and subtracting within 10 and quick looks, each with a teacher note, practice pages, and screen practice.' },
  'g1-hundreds-chart-skip-counting': { add: [{ after: '1:hundreds-chart', lesson: L('1:count-on-back-to-120', 'G1-866') }],
    was: 'A three-week ' + M1 + '4 lessons on the number line, the hundreds chart, 10 more and 10 less, and skip counting, with practice pages at three levels.',
    now: 'A three-week ' + M1 + '5 lessons on the number line, the hundreds chart, counting on and back to 120, 10 more and 10 less, and skip counting.' },
  'g1-sound-and-vibrations': { add: [{ after: '1:five-senses', lesson: L('1:safe-sound-tests', 'G1-867') }, { after: '1:cup-telephone', lesson: L('1:predict-test-pushes-pulls', 'G1-872') }, { after: '1:predict-test-pushes-pulls', lesson: L('1:heat-in-everyday-life', 'G1-873') }],
    was: S1 + '4 lessons on the five senses, how vibrations make sound, how sound makes things move, and building and testing cup telephones.',
    now: 'A Grade 1 science unit: 7 lessons on the senses, safe sound tests, vibrations, cup telephones, testing pushes and pulls, and heat in everyday life.' },
  'g1-weather-and-sky': { add: [{ after: '1:sun-earth-moon', lesson: L('1:models-of-the-sky', 'G1-868') }, { after: null, lesson: L('1:scientists-sky-and-life', 'G1-871') }],
    was: S1 + '6 lessons on the forecast, the Sun, Earth, and Moon, a shadow through the day, a Moon journal, the night sky, and daylight hours.',
    now: 'A Grade 1 science unit: 8 lessons on the forecast, the Sun, Earth, and Moon, sky models, shadows, a Moon journal, the night sky, and three scientists.' },
  'g1-materials-and-rafts': { add: [{ after: '1:materials-recycling', lesson: L('1:soil-detectives', 'G1-874') }, { after: '1:soil-detectives', lesson: L('1:rocks-soil-water-uses', 'G1-875') }, { after: '1:test-two-rafts', lesson: L('1:evidence-about-materials', 'G1-869') }],
    was: 'A Grade 1 science and engineering unit: 5 lessons on what things are made of, testing what sinks or floats, designing and testing rafts, and heavy or light.',
    now: 'A Grade 1 science and engineering unit: 8 lessons on what things are made of, soil, rocks and water, sink or float, rafts, evidence, and heavy or light.' },
  'g1-light-shadows-signals': { add: [{ after: null, lesson: L('1:light-inventions', 'G1-870') }],
    was: S1 + '5 lessons on seeing only with light, what light passes through, mirrors, shadows near and far, and sending messages with light.',
    now: S1 + '6 lessons on seeing with light, what light passes through, mirrors, shadows near and far, messages with light, and light inventions.' },
  'g1-animal-bodies-homes-families': { add: [{ after: '1:habitats-needs', lesson: L('1:terrarium-living-nonliving', 'G1-876') }, { after: '1:terrarium-living-nonliving', lesson: L('1:food-chains', 'G1-877') }],
    was: S1 + '5 lessons on animal groups and coverings, body parts and their jobs, habitats, animal parents and young, and designs that copy animals.',
    now: S1 + '7 lessons on animal groups, body parts, habitats, a terrarium, food chains, animal parents and young, and designs that copy animals.' },
  // ---------------------------------------------------------------- Grade 2
  'g2-place-value-to-1000': { add: [{ after: '2:compare-order-3-digit', lesson: L('2:greater-less-open-number-line', 'G2-840') }],
    was: 'A four-week ' + M2 + '8 lessons that review tens and ones and skip counting, then teach hundreds, expanded form, comparing, and 100 more and 100 less.',
    now: 'A four-week ' + M2 + '9 lessons on tens and ones, skip counting, hundreds, expanded form, comparing, the open number line, and 100 more and 100 less.' },
  'g2-equal-groups-equal-shares': { add: [{ after: '2:equal-shares-shapes', lesson: L('2:more-parts-smaller-parts', 'G2-841') }],
    was: 'A five-week ' + M2 + '8 lessons on odd and even, equal groups, arrays, rows and columns of squares, sharing, and halves, thirds, and fourths.',
    now: 'A five-week ' + M2 + '9 lessons on odd and even, equal groups, arrays, sharing, halves, thirds, and fourths, and why more parts are smaller parts.' },
  'g2-add-subtract-within-1000': { add: [{ after: null, lesson: L('2:story-problems-within-1000', 'G2-842') }],
    was: 'A three-week ' + M2 + '5 lessons on adding and subtracting three-digit numbers with blocks and in columns, with a new ten or hundred and across zeros.',
    now: 'A three-week ' + M2 + '6 lessons on adding and subtracting three-digit numbers with blocks and in columns, across zeros, and in story problems.' },
  'g2-story-problems-within-100': { add: [{ after: '2:two-step-word-problems#what-was-there-at-the-start', lesson: L('2:missing-number-anywhere', 'G2-843') }],
    was: 'A two-week ' + M2 + '4 lessons on story problems within 100, with a bar model, an unknown start, comparing two amounts, and stories with two steps.',
    now: 'A two-week ' + M2 + '5 lessons on story problems within 100, with a bar model, an unknown start, a missing number anywhere, comparing, and two steps.' },
  'g2-shapes-solids-symmetry': { add: [{ after: '2:2d-attributes', lesson: L('2:shapes-from-clues', 'G2-844') }, { after: '2:shapes-from-clues', lesson: L('2:compose-decompose-shapes', 'G2-845') }],
    was: 'A three-week ' + M2 + '6 lessons on sorting shapes by sides; solid shapes and their faces, edges, and vertices; and a first look at symmetry.',
    now: 'A three-week Grade 2 math unit: 8 lessons on shapes by sides, shapes from clues, putting shapes together and apart, solids, and a first look at symmetry.' },
  'g2-measurement-time-money': { add: [{ after: '1:measure-length-units#same-length-two-units', lesson: L('2:inches-feet-centimeters', 'G2-846') }],
    was: 'A five-week ' + M2 + '9 lessons on measuring with a ruler and in two units, length story problems, time to five minutes, the calendar, and money.',
    now: 'A three-week Grade 2 math unit: 6 lessons on measuring with a ruler and in two units, inches, feet, and centimeters, estimating, and length stories.',
    title: ['Measurement, Time, and Money', 'Measuring Length'], metaTitle: ['Grade 2 Math Lesson Plans: Measurement, Time, and Money', 'Grade 2 Math Lesson Plans: Measuring Length'] },
  'g2-graphs-and-grids': { add: [{ after: null, lesson: L('2:what-the-graph-tells', 'G2-847') }],
    was: 'A three-week ' + M2 + '6 lessons on making a graph from counts, bar graphs, reading and making line plots, picture graphs with a key, and grids.',
    now: 'A three-week ' + M2 + '7 lessons on making a graph from counts, bar graphs, line plots, picture graphs with a key, grids, and what a graph tells us.' },
  'g2-producers-consumers-money': { add: [{ after: '2:earn-spend-save', lesson: L('2:saving-deposits-withdrawals', 'G2-848') }, { after: '2:saving-deposits-withdrawals', lesson: L('2:spend-save-borrow', 'G2-849') }],
    was: SS2 + '7 lessons on tools and skills, producers and consumers, resources to products, costs, banks, earning and saving, and a market.',
    now: 'A Grade 2 social studies unit: 9 lessons on tools and skills, producers and consumers, costs, banks, saving, deposits, borrowing, and a market.' },
  'g2-properties-of-materials': { add: [{ after: '2:materials', lesson: L('2:safe-material-tests', 'G2-850') }, { after: '2:best-material', lesson: L('2:materials-solve-problems', 'G2-851') }, { after: null, lesson: L('2:natural-or-human-made', 'G2-852') }],
    was: S2 + '5 lessons on sorting by material, testing properties, shaping clay to float, the best material for a job, and building something new.',
    now: 'A Grade 2 science unit: 8 lessons on materials, safe tests, properties, clay that floats, the best material, inventions, and natural or human-made.' },
  'g2-land-and-water': { add: [{ after: '2:landform-model', lesson: L('2:models-of-land-water', 'G2-853') }],
    was: S2 + '4 lessons on mapping land and water, a landform model, where water is found on Earth, and a globe toss to compare water and land.',
    now: S2 + '5 lessons on mapping land and water, a landform model, what models show, where water is found on Earth, and a globe toss.' },
  'g2-heating-and-cooling': { add: [{ after: '2:change-back-claim', lesson: L('2:claims-evidence-heating-cooling', 'G2-854') }, { after: '2:claims-evidence-heating-cooling', lesson: L('2:pushes-change-shape-motion', 'G2-858') }, { after: '2:pushes-change-shape-motion', lesson: L('2:quiet-loud-sounds', 'G2-859') }],
    was: S2 + '4 lessons on where ice melts fastest, melting and freezing, changes we cannot undo, and a claim with evidence about changing back.',
    now: 'A Grade 2 science unit: 7 lessons on melting ice, freezing, changes we cannot undo, claims and evidence, pushes and motion, and quiet and loud sounds.' },
  'g2-habitats': { add: [{ after: '2:habitats-adaptations', lesson: L('2:body-parts-food-water-air', 'G2-857') }, { after: '2:compare-habitats', lesson: L('2:food-chains', 'G2-856') }, { after: null, lesson: L('2:scientists-who-help', 'G2-855') }],
    was: S2 + '4 lessons on habitats and adaptations, a schoolyard survey, comparing desert, rain forest, and ocean, and plant habitats.',
    now: 'A Grade 2 science unit: 7 lessons on habitats, body parts for food and air, a schoolyard survey, comparing habitats, food chains, plants, and scientists.' },
  'g2-earth-changes': { add: [{ after: '2:moon-phases', lesson: L('2:sun-moon-telescopes', 'G2-860') }],
    was: S2 + '6 lessons on day and night, the Moon in a month, fast and slow Earth changes, water shaping land, and ways to stop sand washing away.',
    now: 'A Grade 2 science unit: 7 lessons on day and night, the Moon, the Sun and telescopes, fast and slow Earth changes, and water shaping the land.' },
  // ---------------------------------------------------------------- Grade 3
  'g3-rounding-adding-subtracting': { add: [{ after: '^', lesson: L('3:place-value-to-100000', 'G3-905') }],
    was: 'A four-week ' + M3 + '7 lessons on rounding to tens and hundreds, estimating sums, regrouping, the equal sign, odd and even sums, and patterns.',
    now: 'A four-week Grade 3 math unit: 8 lessons on place value to 100,000, rounding, estimating sums, regrouping, the equal sign, odd and even sums, and patterns.' },
  'g3-money-choices-and-work': { add: [{ after: '3:supply-demand-scarcity', lesson: L('3:scarcity-price-spending', 'G3-907') }, { after: '3:workers-specialize', lesson: L('3:work-income-credit', 'G3-906') }, { after: '3:budget', lesson: L('3:savings-plans-decisions', 'G3-908') }],
    was: SS3 + '8 lessons on costs and benefits, supply and demand, incentives, specializing, money, a budget, profit, and business founders.',
    now: 'A Grade 3 social studies unit: 6 lessons on costs and benefits, supply and demand, scarcity and spending, incentives, specializing, and income and credit.' },
  'g3-starting-multiplication': { add: [{ after: '3:commutative', lesson: L('3:times-as-many', 'G3-910') }, { after: '3:times-tables', lesson: L('3:multiply-in-steps', 'G3-909') }],
    was: 'A three-week ' + M3 + '5 lessons on equal groups and arrays, hops on a number line, turning an array, the 2 and 5 times tables, and number machines.',
    now: 'A three-week Grade 3 math unit: 7 lessons on equal groups, arrays, number line hops, times as many, times tables, partial products, and number machines.' },
  'g3-shapes-and-data': { add: [{ after: '3:symmetry', lesson: L('3:faces-edges-vertices', 'G3-911') }],
    was: 'A four-week ' + M3 + '6 lessons on right angles, rectangles and squares, symmetry, scaled graphs, line plots, and measuring to the quarter inch.',
    now: 'A four-week Grade 3 math unit: 7 lessons on right angles, rectangles and squares, symmetry, faces and edges, scaled graphs, line plots, and quarter inches.' },
  'g3-fractions': { add: [{ after: '3:fraction-unit-build', lesson: L('3:fractions-sums-of-unit-fractions', 'G3-912') }],
    was: 'A five-week ' + M3 + '9 lessons on equal parts, naming fractions, fractions on a number line, comparing, equivalent fractions, and whole numbers.',
    now: 'A three-week Grade 3 math unit: 6 lessons on equal parts, unit fractions, fractions as sums of unit fractions, rebuilding the whole, and the number line.' },
  'g3-forces-and-motion': { add: [{ after: '3:investigation', lesson: L('3:safety-equipment', 'G3-913') }, { after: '3:balanced-forces', lesson: L('3:plan-push-pull-test', 'G3-914') }],
    was: S3 + '4 lessons on running a fair test, balanced and unbalanced forces, predicting the swings of a pendulum, and how friction slows a car.',
    now: 'A Grade 3 science unit: 6 lessons on running a fair test, safety equipment, balanced forces, planning a push test, a pendulum, and friction.' },
  'g3-magnets-and-static-electricity': { add: [{ after: null, lesson: L('3:discoveries-changed-world', 'G3-917') }],
    was: S3 + '5 lessons on static electricity, what magnets pull, magnet force from a distance, and designing a magnet solution to a problem.',
    now: 'A Grade 3 science unit: 6 lessons on static electricity, what magnets pull, magnet force from a distance, a magnet design, and discoveries that help.' },
  'g3-life-cycles-and-traits': { add: [{ after: null, lesson: L('3:where-scientists-learn', 'G3-918') }],
    was: S3 + '6 lessons on butterfly and frog life cycles, flowers and seeds, raising mealworms, traits from parents and the environment, and variation.',
    now: 'A Grade 3 science unit: 7 lessons on life cycles, flowers and seeds, raising mealworms, traits from parents and the environment, variation, and research.' },
  'g3-surviving-in-a-changing-world': { add: [{ after: '3:survive-well-or-not', lesson: L('3:migration-hibernation-dormancy', 'G3-924') }, { after: null, lesson: L('3:energy-in-food-chains', 'G3-925') }],
    was: S3 + '5 lessons on animals that live in groups, camouflage, which living things survive in a habitat, fossils, and when a habitat changes.',
    now: 'A Grade 3 science unit: 7 lessons on groups, camouflage, surviving in a habitat, migration and dormancy, fossils, a changing habitat, and food chains.' },
  'g3-weather-and-climate': { add: [{ after: '3:weather-data', lesson: L('3:weather-in-texas-cities', 'G3-926') }],
    was: S3 + '7 lessons on weather data, seasonal weather, the water cycle, world climates, designs that reduce weather damage, and a fair test.',
    now: 'A Grade 3 science unit: 8 lessons on weather data, weather in four cities, seasons, the water cycle, climates, designs against weather damage, and a fair test.' },
};

// ---- a split: the lessons `from` (a key) to the end of `of`, after the inserts, form a new unit right after it in
//      defs.units and in its plan
const SPLIT = [
  { of: 'g1-shapes-measuring-graphs', from: '1:sort-three-groups', def: { id: 'g1-graphs-patterns-equal-shares', slug: 'graphs-patterns-and-equal-shares-grade-1-unit', title: 'Graphs, Patterns, and Equal Shares',
    metaTitle: 'Grade 1 Math Lesson Plans: Graphs, Patterns, Equal Shares',
    metaDescription: 'A three-week ' + M1 + '5 lessons on sorting into three groups, picture graphs, bar graphs, repeating patterns, and halves and fourths of a shape.' } },
  { of: 'g2-measurement-time-money', from: '2:time-5-min-quarter', def: { id: 'g2-time-and-money', slug: 'time-and-money-grade-2-unit', title: 'Time and Money',
    metaTitle: 'Grade 2 Math Lesson Plans: Time and Money',
    metaDescription: 'A three-week ' + M2 + '4 lessons on telling time to five minutes, reading a month calendar, counting mixed coins, and shopping and making change.' } },
  { of: 'g3-fractions', from: '3:compare-fractions', def: { id: 'g3-comparing-equivalent-fractions', slug: 'comparing-and-equivalent-fractions-grade-3-unit', title: 'Comparing and Equivalent Fractions',
    metaTitle: 'Comparing and Equivalent Fractions: Grade 3 Math',
    metaDescription: 'A three-week ' + M3 + '4 lessons on comparing fractions of the same whole, equivalent fractions, whole numbers as fractions, and a fraction of a set.' } },
  { of: 'g3-money-choices-and-work', from: '3:barter-or-money', def: { id: 'g3-saving-budgets-and-business', slug: 'saving-budgets-and-business-grade-3-social-studies-unit', title: 'Saving, Budgets and Business',
    metaTitle: 'Saving, Budgets and Business: Grade 3 Social Studies Unit',
    metaDescription: 'A Grade 3 social studies unit: 5 lessons on barter and money, a budget, savings plans and money decisions, profit at a fair, and business founders.' } },
];
// ---- new units: in `plan` right after `after`
const NEW = [
  { plan: 'plan-3-science', after: 'g3-magnets-and-static-electricity', def: { id: 'g3-matter-and-energy', slug: 'matter-and-energy-grade-3-unit', status: 'live', grade: '3', subject: 'science',
    title: 'Matter and Energy', metaTitle: 'Grade 3 Science Lesson Plans: Matter and Energy',
    metaDescription: S3 + '4 lessons on solids, liquids, and gases, heating and cooling, combining materials to build, energy around us, and ramps and speed.',
    lessons: [L('3:states-of-matter-changes', 'G3-919'), L('3:combine-materials', 'G3-921'), L('3:energy-all-around', 'G3-920'), L('3:ramps-speed-energy', 'G3-915')] } },
  { plan: 'plan-3-science', after: 'g3-weather-and-climate', def: { id: 'g3-earth-and-space', slug: 'earth-and-space-grade-3-unit', status: 'live', grade: '3', subject: 'science',
    title: 'Earth and Space', metaTitle: 'Grade 3 Science Lesson Plans: Earth and Space',
    metaDescription: S3 + '4 lessons on planets in order from the Sun, Earth and Moon orbits and models, slow and fast changes to the land, and saving resources.',
    lessons: [{ point: '3:planets', types: ['G3-394', 'G3-395'] }, L('3:models-sun-earth-moon', 'G3-916'), L('3:slow-fast-earth-changes', 'G3-922'), L('3:use-save-resources', 'G3-923')] } },
];
const PLANS = ['plan-k-math', 'plan-1-math', 'plan-2-math', 'plan-3-math', 'plan-k-science', 'plan-1-science', 'plan-2-science', 'plan-3-science', 'plan-k-social', 'plan-1-social', 'plan-2-social', 'plan-3-social'];

// ---- everything is read and checked first
const notes = require(file(NOTES_FILE)).points;
const keyOf = (l) => l.id || l.point;
const newLessons = [].concat(Object.values(INSERT).flatMap((a) => a.add.map((x) => x.lesson)), NEW.flatMap((n) => n.def.lessons));
const TYPES = require(TYPES_TABLE);
{ // every TX3 type is handed out exactly once, in the unit its row names (or where DECIDED sends it), or a split of it
  const given = new Map();
  for (const [id, a] of Object.entries(INSERT)) for (const x of a.add) { if (given.has(x.lesson.types[0])) throw new Error(x.lesson.types[0] + ' placed twice'); given.set(x.lesson.types[0], id); }
  for (const n of NEW) for (const l of n.def.lessons) { if (!TYPES.some((t) => t.id === l.types[0])) continue; if (given.has(l.types[0])) throw new Error(l.types[0] + ' placed twice'); given.set(l.types[0], n.def.id); }
  if (given.size !== TYPES.length) throw new Error(given.size + ' TX3 types placed; the table has ' + TYPES.length);
  for (const t of TYPES) { const g = given.get(t.id); if (!g) throw new Error(t.id + ' is not placed'); const want = TYPE_MOVED[t.id] || DECIDED[t.unit] || t.unit; if (g !== want) throw new Error(t.id + ' is placed in ' + g + ', its row names ' + t.unit + (DECIDED[t.unit] ? ' (decided: ' + want + ')' : '')); }
}
const TICK_AS_MARK = /\btick(ed|ing)?\b(?! (bite|check|hides|bit))(?=\s+(the|a|an|each|every|one|all|what|your|it|them|off|box|mark)\b)|\bticked\b|\bticking\b|\btick marks?\b/i;
for (const l of newLessons) {
  const k = keyOf(l), n = notes[k];
  if (!n || !n.title || !n.objective || !n.routine || !n.note || !n.note.mistake || !n.note.words || !n.note.watch) throw new Error('no whole teacher note of ' + k + ' in ' + NOTES_FILE);
  const all = [n.title, n.objective, n.routine, n.note.mistake, n.note.words, n.note.watch].join(' ');
  if (/[‘’“”]/.test(all)) throw new Error('the note of ' + k + ' has curly quotation marks');
  if (/\bfree\b|Premium/i.test(all) || TICK_AS_MARK.test(all)) throw new Error('the note of ' + k + ' says free, Premium or tick as a mark');
  if (n.routine.length < 120 || n.routine.length > 450) throw new Error('the routine of ' + k + ': ' + n.routine.length + ' characters (120 to 450)');
  const len = n.objective.length + n.note.mistake.length + n.note.words.length + n.note.watch.length + n.routine.length;
  if (len > 1900) throw new Error('the note of ' + k + ' has ' + len + ' letters');
  if (n.week || n.check) throw new Error(k + ': only a theme lesson has a week and a checklist line');
}
if (Object.keys(notes).length !== newLessons.length) throw new Error(NOTES_FILE + ' holds ' + Object.keys(notes).length + ' notes for ' + newLessons.length + ' lessons');
const descCheck = (where, d) => { if (d.length < 110 || d.length > 160) throw new Error('description of ' + where + ': ' + d.length + ' characters'); const m = /: (\d+) lessons/.exec(d); if (!m) throw new Error('the description of ' + where + ' counts no lessons'); return Number(m[1]); };
for (const [id, a] of Object.entries(INSERT)) { descCheck(id, a.now); if (!/: (\d+) lessons/.test(a.was)) throw new Error(id + ': was'); }
for (const s of SPLIT) { if (s.def.metaTitle.length > 60) throw new Error('meta title of ' + s.def.id + ': ' + s.def.metaTitle.length); descCheck(s.def.id, s.def.metaDescription); }
for (const n of NEW) { if (n.def.metaTitle.length > 60) throw new Error('meta title of ' + n.def.id + ': ' + n.def.metaTitle.length); if (descCheck(n.def.id, n.def.metaDescription) !== n.def.lessons.length) throw new Error(n.def.id + ': the description counts another number'); if (n.def.lessons.length < 3) throw new Error(n.def.id + ' has ' + n.def.lessons.length + ' lessons'); }
for (const [id, a] of Object.entries(INSERT)) if (a.metaTitle && a.metaTitle[1].length > 60) throw new Error('meta title of ' + id);
const allPts = new Map(JSON.parse(read('frontend/content/teaching-graph/points.json')).points.map((p) => [p.id, p]));
const assets = JSON.parse(read('frontend/content/teaching-graph/assets/en.json'));
for (const l of newLessons) {
  const p = allPts.get(l.point); if (!p) throw new Error('no teaching point ' + l.point);
  for (const t of l.types) { if (!p.types.includes(t)) throw new Error(t + ' is not a type of ' + l.point); const a = assets.types[t]; if (!a || !(a.p || []).reduce((x, y) => x + y, 0)) throw new Error(t + ' has no published English page'); }
}
const out = [];
{
  const f = 'frontend/content/units/defs/en.json', raw = read(f), defs = JSON.parse(raw);
  const unit = (id) => { const u = defs.units.find((x) => x.id === id); if (!u) throw new Error('no unit ' + id); return u; };
  const taught = new Set(defs.units.flatMap((u) => u.lessons.map(keyOf)));
  for (const l of newLessons) if (taught.has(keyOf(l))) throw new Error(keyOf(l) + ' is taught already: this script ran before');
  const plan = (id) => { const p = (defs.plans || []).find((x) => x.id === id); if (!p) throw new Error('no plan ' + id); return p; };
  const planWeeks = () => Object.fromEntries(PLANS.map((id) => [id, plan(id).units.reduce((s, u) => s + (unit(u).weeks || 0), 0)]));
  const weeksBefore = planWeeks();
  for (const id of Object.keys(INSERT)) if (!PLANS.some((p) => plan(p).units.includes(id))) throw new Error(id + ' is in no year plan of math, science or social studies');
  const before = new Map(defs.units.map((u) => [u.id, JSON.stringify(u.lessons)]));
  const beforeKeys = new Map(defs.units.map((u) => [u.id, u.lessons.map(keyOf)]));
  // lessons into existing units
  for (const [id, a] of Object.entries(INSERT)) {
    const u = unit(id);
    if (u.metaDescription !== a.was) throw new Error('the description of ' + id + ' is not the one this script replaces: ' + u.metaDescription);
    for (const k of ['title', 'metaTitle']) if (a[k]) { if (u[k] !== a[k][0]) throw new Error('the ' + k + ' of ' + id + ' is ' + u[k]); u[k] = a[k][1]; }
    for (const x of a.add) {
      const l = JSON.parse(JSON.stringify(x.lesson));
      if (x.after == null) u.lessons.push(l);
      else if (x.after === '^') u.lessons.unshift(l);
      else { const at = u.lessons.findIndex((y) => keyOf(y) === x.after); if (at < 0) throw new Error(id + ' has no lesson ' + x.after); u.lessons.splice(at + 1, 0, l); }
    }
    u.metaDescription = a.now;
  }
  // the splits: from `from` to the end into the new unit, right after its first unit in defs.units and in its plan
  const splitOf = new Map();
  for (const s of SPLIT) {
    const of = unit(s.of);
    if (of.lessons.length <= MAX_LESSONS) throw new Error(s.of + ' needs no split');
    if (defs.units.some((x) => x.id === s.def.id || x.slug === s.def.slug)) throw new Error('the unit ' + s.def.id + ' exists already');
    const at = of.lessons.findIndex((l) => keyOf(l) === s.from); if (at < 1) throw new Error(s.of + ' has no lesson ' + s.from + ' to split at');
    const d = { id: s.def.id, slug: s.def.slug, status: of.status, grade: of.grade, subject: of.subject, title: s.def.title, metaTitle: s.def.metaTitle, metaDescription: s.def.metaDescription, lessons: of.lessons.splice(at), weeks: 0 };
    d.weeks = of.weeks;
    if (d.lessons.length < 4) throw new Error(d.id + ' has ' + d.lessons.length + ' lessons');
    if (descCheck(d.id, d.metaDescription) !== d.lessons.length) throw new Error('the description of ' + d.id + ' counts another number');
    defs.units.splice(defs.units.indexOf(of) + 1, 0, d);
    const holders = (defs.plans || []).filter((p) => (p.units || []).includes(s.of));
    if (holders.length !== 1) throw new Error(s.of + ' is in ' + holders.length + ' plans');
    holders[0].units.splice(holders[0].units.indexOf(s.of) + 1, 0, d.id);
    splitOf.set(s.of, d);
    console.log(d.id + ' joins ' + holders[0].id + ' after ' + s.of);
  }
  // the new units
  for (const n of NEW) {
    if (defs.units.some((x) => x.id === n.def.id || x.slug === n.def.slug)) throw new Error('the unit ' + n.def.id + ' exists already');
    const p = plan(n.plan); if (!p.units.includes(n.after)) throw new Error(n.plan + ' has no unit ' + n.after);
    const d = JSON.parse(JSON.stringify(n.def)); d.weeks = Math.round((d.lessons.length * 2 + 3) / 3);
    defs.units.splice(defs.units.indexOf(unit(n.after)) + 1, 0, d);
    p.units.splice(p.units.indexOf(n.after) + 1, 0, d.id);
    console.log(d.id + ' joins ' + p.id + ' after ' + n.after);
  }
  // every unit of the inserts: no more than 9 lessons, and its description counts what it holds
  for (const id of Object.keys(INSERT)) { const u = unit(id); if (u.lessons.length > MAX_LESSONS) throw new Error(id + ' has ' + u.lessons.length + ' lessons'); if (descCheck(id, u.metaDescription) !== u.lessons.length) throw new Error('the description of ' + id + ' counts another number than its ' + u.lessons.length + ' lessons'); }
  // proof: every lesson that was there keeps its key, its definition and its order among the old lessons (a unit and
  // its split read together)
  const addedKeys = new Set(newLessons.map(keyOf));
  for (const u of defs.units) {
    if (!before.has(u.id)) { console.log(u.id + ' (new): ' + u.lessons.map((l, i) => (i + 1) + ' ' + keyOf(l) + (addedKeys.has(keyOf(l)) ? ' (new)' : '')).join(' · ')); continue; }
    const whole = u.lessons.concat(splitOf.has(u.id) ? splitOf.get(u.id).lessons : []);
    const old = whole.filter((l) => !addedKeys.has(keyOf(l)));
    if (JSON.stringify(old) !== before.get(u.id)) throw new Error('a lesson of ' + u.id + ' changed');
    if (u.lessons.length !== beforeKeys.get(u.id).length || splitOf.has(u.id)) {
      const moved = beforeKeys.get(u.id).map((k, i) => [i + 1, u.lessons.findIndex((l) => keyOf(l) === k) + 1]).filter(([a, b]) => a !== b);
      console.log(u.id + ': ' + u.lessons.map((l, i) => (i + 1) + ' ' + keyOf(l) + (addedKeys.has(keyOf(l)) ? ' (new)' : '')).join(' · ') + (moved.length ? '\n  lesson numbers: ' + moved.map(([a, b]) => a + '->' + (b || 'split')).join(' ') : ''));
    }
  }
  console.log('plan weeks before: ' + JSON.stringify(weeksBefore) + ' (after: run apply-pacing-to-defs, then read the plans)');
  out.push([f, jsonLike(raw, defs)]);
}
// ---- then everything is written
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log(newLessons.length + ' lessons placed (' + NEW.length + ' new units, ' + SPLIT.length + ' splits, ' + Object.keys(INSERT).length + ' units with new lessons)');
