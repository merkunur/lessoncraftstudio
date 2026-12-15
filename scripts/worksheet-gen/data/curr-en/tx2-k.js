/**
 * tx2-k.js — the Kindergarten bank of the English Texas batch TX2 (social studies; types/_shared/curr-en-tx2.js;
 * 2026-12-15). One entry per type: its TEKS lines, the teacher's text, its parts and its plan (which part each level
 * shows). The teacher reads every card and question aloud; the pictures carry the options. Pictures are colour library
 * pictures a five-year-old names with the word the card means, or the batch's own drawings ('art:<name>',
 * curr-en-tx2-art.js). American English.
 *
 * Forms: sort cards [text, group (0 = happy face, or the first word chip), picture?]; pick items [question, right
 * picture, wrong pictures…] (g = a group: two questions of one group never share a page); order lists { head (a
 * question), steps (in order) }; text { title, lines: [{ t, pic }] } (word for word); grid maps (curr-en-tx2.js).
 */
'use strict';

const { PLEDGE_US, PLEDGE_TX, PLEDGE_NOTE } = require('./tx2-common.js');

module.exports = {
  /* ---------------------------------------------------------------- K-810 patriotic holidays (SS.K.1.A, SS.K.1.B) */
  'K-810': {
    lines: 'SS.K.1.A: identify national patriotic holidays such as Constitution Day, Presidents’ Day, Veterans Day, and Independence Day. SS.K.1.B: identify customs associated with national patriotic holidays such as parades and fireworks on Independence Day.',
    teach: 'Our country has patriotic holidays. Independence Day (July 4) is our country’s birthday: people have parades, wave the flag, have picnics and watch fireworks. Presidents’ Day (February) remembers presidents such as George Washington and Abraham Lincoln, whose faces are on the quarter and the penny. Veterans Day (November 11) thanks the people who served in our armed forces. Constitution Day (September 17) remembers the day in 1787 when the Constitution, our country’s plan for its government, was signed.',
    learn: { title: 'Our country’s holidays', lines: ['Independence Day, the Fourth of July, is our country’s birthday. People have parades, wave flags and watch fireworks.', 'Presidents’ Day remembers our presidents. Veterans Day thanks the people who served our country. Constitution Day remembers our country’s plan for its government.'], pic: 'art:fireworks' },
    // the child names the holiday from what people do on it (SS.K.1.A); each picture stands for the holiday printed under it.
    // A group (g) is one holiday: a page asks about a holiday once, here or in the customs below.
    pick2: { lead: 'Listen to each question. Circle the holiday.', size: 60, labels: { 'art:us-flag': 'the Fourth of July', 'thanksgivinng/roasted_turkey': 'Thanksgiving', 'miscellaneous/halloween': 'Halloween', 'accessories/medal': 'Veterans Day', 'art:quarter-penny': 'Presidents’ Day', 'art:scroll-quill': 'Constitution Day' }, items: [
      { q: 'Which holiday has fireworks at night for our country’s birthday?', right: 'art:us-flag', wrong: ['thanksgivinng/roasted_turkey', 'miscellaneous/halloween'], g: 'july4' },
      { q: 'Which holiday thanks the people who served in our armed forces?', right: 'accessories/medal', wrong: ['thanksgivinng/roasted_turkey', 'miscellaneous/halloween'], g: 'vet' },
      { q: 'Which holiday remembers George Washington and Abraham Lincoln?', right: 'art:quarter-penny', wrong: ['art:us-flag', 'miscellaneous/halloween'], g: 'pres' },
      { q: 'Which holiday remembers the plan for our government?', right: 'art:scroll-quill', wrong: ['accessories/medal', 'thanksgivinng/roasted_turkey'], g: 'const' },
    ] },
    pick: { lead: 'Listen to each question. Circle the right picture.', size: 64, items: [
      { q: 'Which picture goes with Independence Day, the Fourth of July?', right: 'art:fireworks', wrong: ['christmas/snowman', 'thanksgivinng/pumpkin'], g: 'july4' },
      { q: 'On Presidents’ Day, we remember George Washington and Abraham Lincoln. Their faces are on these coins. Which picture?', right: 'art:quarter-penny', wrong: ['toys/kite', 'fruits/apple'], g: 'pres' },
      { q: 'On Veterans Day, children can write to say thank you to people who served our country. Which picture shows what they send?', right: 'post office/letter', wrong: ['toys/ball', 'around the house/bed'], g: 'vet' },
      { q: 'On Constitution Day, we remember the plan for our government. It was written with a feather pen on big paper. Which picture?', right: 'art:scroll-quill', wrong: ['toys/ball', 'christmas/snowman'], g: 'const' },
      { q: 'Which flag do people wave in a Fourth of July parade?', right: 'art:us-flag', wrong: ['toys/kite', 'classroom/book'], g: 'july4' },
      { q: 'A band marches in a Fourth of July parade. What does a drummer play?', right: '4th of July/drum', wrong: ['around the house/vacuum_cleaner', 'around the house/bathtub'], g: 'july4' },
      { q: 'On the Fourth of July, many families cook outside. What do they cook on?', right: '4th of July/grill', wrong: ['around the house/bathtub', 'toys/kite'], g: 'july4' },
    ] },
    sort: { cols: ['yes', 'no'], lead: 'Do people do this on the Fourth of July? Circle the happy face for yes. Circle the sad face for no.', cards: [
      ['Watch fireworks at night.', 0, 'art:fireworks'], ['March in a parade.', 0, '4th of July/drum'], ['Wave the flag of the United States.', 0, 'art:us-flag'], ['Have a picnic with family and friends.', 0],
      ['Sing songs about our country.', 0], ['Wear red, white and blue.', 0],
      ['Build a snowman.', 1, 'christmas/snowman'], ['Carve a pumpkin.', 1, 'thanksgivinng/pumpkin'], ['Rake the fall leaves.', 1], ['Go sledding on a snowy hill.', 1], ['Wear mittens and a warm hat in the snow.', 1],
    ] },
    draw: { frames: [
      { prompt: 'Draw people celebrating the Fourth of July.', accept: 'any drawing of a Fourth of July custom (fireworks, a parade, flags, a picnic)' },
      { prompt: 'Draw a way to say thank you to a veteran on Veterans Day.', accept: 'any drawing of thanking a veteran (a card or letter, a flag, a handshake, a parade)' },
    ] },
    plan: { 1: ['learn', 'pick2:1', 'pick:2'], 2: ['learn', 'pick2:1', 'sort:3'], 3: ['pick2:1', 'sort:3', 'draw'] },
  },

  /* ---------------------------------------------------------------- K-811 the two pledges (SS.K.9.B) */
  'K-811': {
    lines: 'SS.K.9.B: recite the Pledge of Allegiance to the United States Flag and the Pledge to the Texas Flag.',
    teach: 'Say each line of the pledge and let the children say it back, pointing to its picture: stand, face the flag and put the right hand over the heart. The Pledge of Allegiance is said to the flag of the United States; the Pledge to the Texas Flag is said to the Texas flag. "Pledge allegiance" means "promise to be loyal"; "indivisible" means "cannot be split apart"; "liberty" means "freedom".',
    note: PLEDGE_NOTE,
    sensitive: true,
    text: { id: 'pledge-us', title: 'The Pledge of Allegiance', lines: PLEDGE_US, picSize: 46 },
    text2: { id: 'pledge-tx', title: 'The Pledge to the Texas Flag', lines: PLEDGE_TX, picSize: 46 },
    pick: { lead: 'Listen to each question. Circle the right picture.', size: 60, items: [
      { q: 'Which flag do we face when we say the Pledge of Allegiance?', right: 'art:us-flag', wrong: ['art:texas-flag', 'toys/kite'], g: 'flag' },
      { q: 'Which flag do we face when we say the Pledge to the Texas Flag?', right: 'art:texas-flag', wrong: ['art:us-flag', 'toys/kite'], g: 'flag' },
      { q: 'You put your right hand over your heart. Which picture shows the heart?', right: 'shapes/heart', wrong: ['body parts/foot', 'body parts/nose'] },
      { q: 'Texas is our state. Which picture shows the shape of Texas?', right: 'art:texas-shape', wrong: ['4th of July/us', 'shapes/circle'] },
      { q: 'The Pledge of Allegiance says “liberty,” which means freedom. Which statue stands for liberty?', right: '4th of July/liberty', wrong: ['toys/teddy_bear', 'christmas/snowman'] },
      { q: 'Which picture shows the United States of America?', right: '4th of July/us', wrong: ['art:texas-shape', 'shapes/circle'] },
    ] },
    order: { lists: [
      { head: 'What do we do when we say a pledge?', steps: ['Stand up and face the flag.', 'Put your right hand over your heart.', 'Say the pledge.'] },
    ] },
    plan: { 1: ['text', 'pick:2'], 2: ['text', 'text2', 'pick:2'], 3: ['text', 'text2', 'order'] },
  },

  /* ---------------------------------------------------------------- K-812 our school campus (SS.K.3.B) */
  'K-812': {
    lines: 'SS.K.3.B: locate places on the school campus and describe their relative locations.',
    teach: 'Walk the campus first, then look at the map together: it shows our school from above, like a bird sees it. Point to each room as you read its word. Use the words next to (side by side), across the hall from (on the other side of the hallway) and between (in the middle of two places). The child circles the picture of the place.',
    grid: { lead: 'Look at the map. Listen. Circle the right place.', cell: 85, places: {
      office: { label: 'office', pic: 'occupations/office_worker' }, library: { label: 'library', pic: 'classroom/book' }, cafeteria: { label: 'cafeteria', pic: 'classroom/lunchbox' },
      gym: { label: 'gym', pic: 'activities/basketball' }, nurse: { label: 'nurse', pic: 'occupations/nurse' }, art: { label: 'art room', pic: 'activities/painting' },
      music: { label: 'music room', pic: 'music/piano' }, playground: { label: 'playground', pic: 'activities/playground', outdoor: true },
    }, maps: [
      { title: 'Our school', cols: 4, rows: 3, hallRow: 1, places: [['office', 0, 0], ['library', 0, 1], ['nurse', 0, 2], ['art', 0, 3], ['cafeteria', 2, 0], ['gym', 2, 1], ['music', 2, 2], ['playground', 2, 3]] },
      { title: 'Our school', cols: 4, rows: 3, hallRow: 1, places: [['library', 0, 0], ['office', 0, 1], ['music', 0, 2], ['playground', 0, 3], ['nurse', 2, 0], ['cafeteria', 2, 1], ['art', 2, 2], ['gym', 2, 3]] },
      { title: 'Our school', cols: 4, rows: 3, hallRow: 1, places: [['gym', 0, 0], ['cafeteria', 0, 1], ['office', 0, 2], ['nurse', 0, 3], ['playground', 2, 0], ['art', 2, 1], ['library', 2, 2], ['music', 2, 3]] },
    ], asks: { 1: ['next', 'across'], 2: ['across', 'next', 'between'], 3: ['between', 'across'] } },
    draw: { frames: [
      { prompt: 'Draw the way from our classroom to the playground.', accept: 'any drawing of a way from the classroom to the playground' },
      { prompt: 'Draw your favorite place at school and what is next to it.', accept: 'any school place and a place beside it' },
    ] },
    plan: { 1: ['grid'], 2: ['grid2'], 3: ['grid', 'draw'] },
  },

  /* ---------------------------------------------------------------- K-813 who helps keep the rules (SS.K.8.B) */
  'K-813': {
    lines: 'SS.K.8.B: explain how authority figures enforce rules.',
    teach: 'Authority figures are grown-ups whose job is to make sure rules are kept, so everyone is safe and treated fairly. A teacher reminds us of the class rules; a crossing guard holds up a STOP sign so cars stop; a police officer stops a driver who goes too fast; a bus driver keeps everyone seated; a librarian asks for quiet voices; a coach blows a whistle when a player breaks a rule. Parents and other caregivers keep rules at home.',
    learn: { title: 'Helpers who keep the rules', lines: ['Some grown-ups make sure we keep the rules, so everyone is safe and fair.', 'A crossing guard holds up a STOP sign. A teacher says, “Please walk.” A police officer stops a car that goes too fast.'], pic: 'occupations/crossing_guard' },
    pick: { lead: 'Listen to each question. Circle the helper.', size: 64, items: [
      ['Who holds up a STOP sign so cars stop and children can cross the street?', 'occupations/crossing_guard', 'occupations/baker', 'occupations/florist'],
      ['Who reminds us to walk, not run, in our classroom?', 'occupations/teacher', 'occupations/pilot', 'occupations/chef'],
      ['Who stops a car that is going too fast?', 'occupations/police_officer', 'occupations/baker', 'occupations/musician'],
      ['Who asks you to use a quiet voice in the library?', 'occupations/librarian', 'occupations/farmer', 'occupations/pilot'],
      ['Who makes sure everyone stays in their seat on the school bus?', 'occupations/bus_driver_2', 'occupations/florist', 'occupations/chef'],
      ['Who blows a whistle when a player breaks a rule in a game at PE?', 'occupations/coach', 'occupations/baker', 'occupations/artist'],
      ['Who reminds visitors to put out their campfires in a park?', 'occupations/park_ranger', 'occupations/musician', 'occupations/chef'],
    ] },
    order: { lists: [
      { head: 'What happens when a child runs in the hallway?', steps: ['A child runs in the hallway.', 'The teacher says, “Please walk.”', 'The child walks.'] },
      { head: 'What happens when a car goes too fast by the school?', steps: ['A car goes too fast by the school.', 'A police officer stops the car.', 'The officer tells the driver to slow down.'] },
    ] },
    draw: { frames: [
      { prompt: 'Draw a helper who keeps a rule at our school.', accept: 'any authority figure at school (a teacher, the principal, a crossing guard, a bus driver, a librarian, a coach) keeping a rule' },
      { prompt: 'Draw a grown-up who keeps a rule at home or in our town.', accept: 'any grown-up keeping a rule (a parent or caregiver, a police officer, a crossing guard, a lifeguard)' },
    ] },
    plan: { 1: ['learn', 'pick:3'], 2: ['learn', 'pick:2', 'order'], 3: ['learn', 'order', 'draw'] },
  },

  /* ---------------------------------------------------------------- K-814 needs and wants (SS.K.5.C) */
  'K-814': {
    lines: 'SS.K.5.C: explain how basic human needs and wants can be met.',
    teach: 'Needs are what people must have to live: food, water, clothing and shelter (a home). Wants are things people would like to have, such as toys. Families meet needs and wants in many ways: they buy things at a store, grow food in a garden, make clothes, build homes, or save money for a want. Every family’s way is fine.',
    note: 'Some families get food or clothes from a food bank, a church or relatives: every way of meeting a need is a good way. Never ask a child what their family cannot buy.',
    learn: { title: 'Needs and wants', lines: ['Needs are what we must have to live: food, water, clothes and a home. Wants are things we would like to have, like toys.', 'Families meet needs and wants in many ways: they buy, grow, make or build things, or save money for later.'], pic: 'miscellaneous/house' },
    pick: { lead: 'Listen to each question. Circle the right picture.', size: 64, items: [
      { q: 'Which one can a family GROW in a garden to meet the need for food?', right: 'vegetables/carrot', wrong: ['clothing/coat', 'miscellaneous/house'] },
      { q: 'Which one do workers BUILD so a family has a home?', right: 'miscellaneous/house', wrong: ['vegetables/tomato', 'clothing/shirt'] },
      { q: 'Which one can a grown-up MAKE by sewing, to meet the need for clothes?', right: 'clothing/dress', wrong: ['miscellaneous/house', 'fruits/apple'] },
      { q: 'Which one does a family BUY at the store to meet the need for food?', right: 'At the Supermarket/bread', wrong: ['toys/teddy_bear', 'toys/ball'] },
      { q: 'Which one is a WANT, not a need?', right: 'toys/teddy_bear', wrong: ['At the Supermarket/water', 'clothing/coat'], g: 'nw' },
      { q: 'Which one is a NEED?', right: 'At the Supermarket/water', wrong: ['toys/video_game', 'toys/kite'], g: 'nw' },
      { q: 'A family needs water. Where at home can they get it?', right: 'around the house/faucet', wrong: ['toys/kite', 'classroom/crayon'] },
    ] },
    sort: { cols: ['a need', 'a want'], chips: true, lead: 'Is it a need or a want? Circle “a need” or “a want.”', cards: [
      ['food to eat', 0, 'At the Supermarket/bread'], ['water to drink', 0, 'At the Supermarket/water'], ['a warm coat', 0, 'clothing/coat'], ['a home', 0, 'miscellaneous/house'], ['shoes', 0, 'clothing/shoe'],
      ['a toy robot', 1, 'toys/robot'], ['a video game', 1, 'toys/video_game'], ['a kite', 1, 'toys/kite'], ['a balloon', 1, '4th of July/balloon'], ['candy', 1, 'At the Supermarket/candy'], ['a doll', 1, 'toys/doll'],
    ] },
    draw: { frames: [
      { prompt: 'Draw one need and how your family gets it.', accept: 'any need (food, water, clothes, a home) and a way to get it (buy, grow, make, build)' },
      { prompt: 'Draw one want and how you could get it.', accept: 'any want and a way to get it (save money, a gift, make it, share or borrow)' },
    ] },
    plan: { 1: ['learn', 'pick:3'], 2: ['learn', 'pick:2', 'sort:3'], 3: ['learn', 'sort:4', 'draw'] },
  },
};
// level 2 asks its own questions of the same maps
module.exports['K-812'].grid2 = module.exports['K-812'].grid;
