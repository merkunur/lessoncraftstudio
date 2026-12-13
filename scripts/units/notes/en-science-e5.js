'use strict';
/**
 * Teacher notes, English, science: the two lessons that fill the Grade 1 and Grade 3 science plans to their teaching
 * weeks (Stage E-5, 2026-12-13; placed by scripts/units/year/place-ready-e5.en.science.js). Each lesson is appended to
 * the end of a unit, so no existing lesson changes its number.
 *   Grade 1  Heavy or Light? Does Heavy Always Sink? (G1-408 and a balance-and-water test) in Materials and Rafts.
 *   Grade 3  Peas in a Pod: Not All the Same (led, the Class Graph) in Life Cycles and Traits: the unit's own data
 *            investigation of variation within a group (3-LS3-1), with real living things instead of photos.
 * The Grade 1 note was written from the live English page; every lesson has its hands-on routine.
 * A note has to fit its sheet of the teacher guide (build-guide.js): about 1,850 letters in all, the routine included.
 */
module.exports = {
  loc: 'en',
  points: {
    '1:sink-float#heavy-or-light': {
      title: 'Heavy or Light? Does Heavy Always Sink?',
      objective: 'Children compare two things on a balance scale, then test both in water, and find that being heavier does not decide whether something sinks or floats.',
      routine: 'Set a pan balance and a clear tub of water on towels; wipe up any spill at once so no one slips, and nothing from the test is eaten. Before class, check on the balance that the block is heavier than the rock. Test three pairs: a big wooden block and a small rock, an apple and a metal spoon, a pine cone and a small potato; then drop in a lemon, a leaf, and a nail. For each pair, children say which side of the balance goes down, predict with a thumbs-up (floats) or thumbs-down (sinks) what the heavier thing will do, and watch both go in the water. Record each pair on a chart: heavier, lighter, floats, sinks.',
      note: {
        mistake: 'Children decide by weight alone: the heavier thing must sink. When the heavy block or apple floats, they think the test went wrong. On the page, some circle the heavier thing on every scale.',
        words: 'Say: "The balance shows which one is heavier. It does not tell us what the water will do." Ask: "The block was heavier than the rock. Which one floated?" "The low side of the scale holds the heavier thing. Now think about what each thing is made of." On Heavy or Light? Sink or Float on a Balance Scale (one page), each card shows two things on a scale, and children circle the thing that floats. On two cards the heavier thing floats (for example a log beside a hammer); on the other two the lighter thing floats (a feather beside a rock).',
        watch: 'Right: on every card, the circled thing is the one that floats, whichever side is low (check it against the answer key of the page you printed). The page draws its pairs from these: a log, pumpkin, ball, apple, lemon, pencil, feather, leaf, and pine cone float; a hammer, pliers, nail, rock, and potato sink. A child who circles by weight tests that pair in the tub again.',
      },
    },
    '3:variation-in-a-group': {
      title: 'Peas in a Pod: Not All the Same',
      objective: 'Children collect data from a group of living things of one kind (fresh pea pods), graph it, and use it as evidence that traits vary within a group.',
      routine: 'Buy garden peas in the pod (shelling peas, not snow or sugar snap peas), one per child; check allergies first (peas are legumes), nobody eats them, and everyone washes hands afterward. Day 1: children open their pod, count the peas, and write the count on a record card with their name and on a sticky note; the notes go on a number line on the board. Then each child taps their answer on the Class Graph (5 or fewer, 6 or 7, 8 or more). Each pod and its peas go in a bag with the child\'s name in the refrigerator. Day 2: children measure their pod in centimeters, add it to the card, line the pods up from shortest to longest, and write a claim with evidence.',
      note: {
        mistake: 'Children expect every pod from one kind of plant to be the same, and call a pod with fewer peas "broken" or "wrong." Others think every difference comes from the parent plant and forget sun, water, and space.',
        words: 'Say: "These pods all come from the same kind of plant. Are they all the same?" "Scientists call these differences variation." Ask: "What do the number line and the graph show? Does every pod have the same number of peas?" Claim frame: "Pea pods of one kind are not all the same. My evidence is ..." Link back: "Some differences come from the parent plant and some from where it grew, like the two bean plants we watered differently."',
        watch: 'Right: a claim that the pods vary, with evidence from the class data (for example, "Our pods had from 4 to 9 peas" or "The longest pod was 3 centimeters longer than the shortest"). Any count is right if it is the pod in the child\'s hand. Keep the talk on the peas, never on children\'s bodies. This lesson has no worksheet.',
      },
    },
  },
};
