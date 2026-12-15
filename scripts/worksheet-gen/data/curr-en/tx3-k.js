/**
 * tx3-k.js — Kindergarten of the English Texas batch TX3 (K-820 … K-829): math TEKS 111.2 and science TEKS 112.2.
 * The teacher reads the box, every card, every question and every option aloud. Facts are teacher-confirmable; the
 * numbers of the math parts come from the seed (curr-en-tx3.js computes every key).
 */
'use strict';
module.exports = {
  'K-820': {
    subject: 'math',
    lines: 'K.2.H use comparative language to describe two numbers up to 20 presented as written numerals.',
    teach: 'Hold up two number cards and ask: “Which number is greater? How do you know?” Let the children say the whole sentence: “9 is greater than 6.”',
    note: 'A child who is not sure can count out cubes for each card and compare the two towers.',
    plan: { 1: ['learn', 'cmp'], 2: ['learn', 'cmp'], 3: ['cmp'] },
    learn: { title: 'Compare two numbers', lines: ['9 is greater than 6.', '6 is less than 9.', '7 is equal to 7.'] },
    cmp: {
      lead: 'Look at the two numbers. Circle the greater number.',
      lv: {
        1: { n: 5, ask: 'mix', max: 10, lead: 'Look at the two numbers. Circle the greater or the less number.' },
        2: { n: 5, ask: 'say', max: 20, min: 2, lead: 'Read the two numbers. Circle the words that make the sentence true.' },
        3: { n: 6, ask: 'say', eq: true, close: true, max: 20, min: 2, lead: 'Read the two numbers. Circle the words that make the sentence true.' },
      },
    },
  },

  'K-821': {
    subject: 'math',
    lines: 'K.3.C explain the strategies used to solve problems involving adding and subtracting within 10 using spoken words, concrete and pictorial models, and number sentences.',
    teach: 'Read each story aloud. The child shows it with counters in the ten-frame (or draws dots), writes the answer, and circles how they solved it. Ask: “Tell me how you solved it.”',
    note: 'The circle for “How did you solve it?” has no wrong answer: it starts the talk. Listen for counting all, counting on, counting back or taking away.',
    plan: { 1: ['learn', 'story'], 2: ['learn', 'story'], 3: ['story'] },
    learn: { title: 'Show how you solved it', lines: ['Put counters in the ten-frame.', 'Count them.', 'Tell a friend how you solved it.'] },
    story: {
      lead: 'Listen to each story. Show it in the ten-frame. Write the answer. Circle how you solved it.',
      ways: { add: ['I counted all.', 'I counted on.', 'I used my fingers.'], sub: ['I took away.', 'I counted back.', 'I used my fingers.'] },
      things: [
        { pic: 'farm animals/duck', add: '{a} ducks swim in the pond. {b} more ducks come.', qadd: 'How many ducks are there now?', sub: '{a} ducks swim in the pond. {b} ducks fly away.', qsub: 'How many ducks are left?' },
        { pic: 'fruits/apple', add: 'There are {a} apples in a bowl. Mom puts in {b} more.', qadd: 'How many apples are there now?', sub: 'There are {a} apples in a bowl. The children eat {b}.', qsub: 'How many apples are left?' },
        { pic: 'insects and bugs/ladybug', add: '{a} ladybugs sit on a leaf. {b} more ladybugs land.', qadd: 'How many ladybugs are there now?', sub: '{a} ladybugs sit on a leaf. {b} ladybugs fly away.', qsub: 'How many ladybugs are left?' },
        { pic: 'toys/ball', add: 'Ana has {a} balls. She gets {b} more.', qadd: 'How many balls does Ana have now?', sub: 'Ana has {a} balls. She gives {b} to her friends.', qsub: 'How many balls does Ana have left?' },
        { pic: 'farm animals/chick', add: '{a} chicks eat corn. {b} more chicks run over.', qadd: 'How many chicks are there now?', sub: '{a} chicks eat corn. {b} chicks run away.', qsub: 'How many chicks are left?' },
        { pic: 'spring/kite', add: 'The children fly {a} kites. {b} more kites go up.', qadd: 'How many kites are there now?', sub: 'The children fly {a} kites. {b} kites come down.', qsub: 'How many kites are still up?' },
      ],
      lv: {
        1: { n: 3, ops: ['+'], mode: 'sentence', lead: 'Listen to each story. Show it in the ten-frame. Write the answer. Circle how you solved it.' },
        2: { n: 3, ops: ['+', '−'], mode: 'sign', lead: 'Listen to each story. Show it in the ten-frame. Circle + or −. Write the answer.' },
        3: { n: 3, ops: ['+', '−'], mode: 'boxes', lead: 'Listen to each story. Show it in the ten-frame. Write the number sentence. Circle how you solved it.' },
      },
    },
  },

  'K-822': {
    subject: 'math',
    lines: 'K.6.C identify two-dimensional components of three-dimensional objects.',
    teach: 'Bring a can, a box and a block. Press each one into play dough or dip it in paint and stamp it. Ask: “What flat shape did it make?”',
    note: 'The flat face of a can or a cone stamps a circle; a box stamps rectangles; a cube stamps squares.',
    plan: { 1: ['learn', 'faces'], 2: ['faces'], 3: ['faces', 'faces2'] },
    learn: { title: 'Flat shapes on solid shapes', lines: ['A solid shape has flat faces.', 'Stamp a can: you see a circle.', 'Stamp a block: you see a square.'], pic: 'At the Supermarket/can' },
    faces: {
      lead: 'Look at each thing. Circle the flat shape it stamps.',
      objects: [
        { w: 'the can', pic: 'At the Supermarket/can', solid: 'cylinder' },
        { w: 'the jar', pic: 'kitchen tools/jar', solid: 'cylinder' },
        { w: 'the drum', pic: 'music/drum', solid: 'cylinder' },
        { w: 'the package', pic: 'post office/package', solid: 'rectangular_prism' },
        { w: 'the book', pic: 'classroom/book', solid: 'rectangular_prism' },
        { w: 'the cube', solid: 'cube' },
        { w: 'the cone', solid: 'cone' },
        { w: 'the box', solid: 'rectangular_prism' },
        { w: 'the cylinder', solid: 'cylinder' },
      ],
      lv: {
        1: { n: 4, from: ['pic'] },
        2: { n: 5, from: ['pic', 'solid'] },
        3: { n: 3, from: ['pic', 'solid'] },
      },
    },
    faces2: {
      lead: 'Listen to each question. Circle the right picture.',
      objects: [
        { w: 'the can', pic: 'At the Supermarket/can', solid: 'cylinder' },
        { w: 'the jar', pic: 'kitchen tools/jar', solid: 'cylinder' },
        { w: 'the drum', pic: 'music/drum', solid: 'cylinder' },
        { w: 'the package', pic: 'post office/package', solid: 'rectangular_prism' },
        { w: 'the book', pic: 'classroom/book', solid: 'rectangular_prism' },
      ],
      lv: { 1: { n: 2, reverse: true, from: ['pic'] }, 2: { n: 2, reverse: true, from: ['pic'] }, 3: { n: 2, reverse: true, from: ['pic'] } },
    },
  },

  'K-823': {
    subject: 'math',
    lines: 'K.8.B use data to create real-object and picture graphs.',
    teach: 'First make a real-object graph with the children: line up real toys or fruit in rows. Then the child counts each kind of picture on the page, draws a dot or a small picture in one box of the graph for each one, and answers the questions.',
    note: 'Children can cross out each picture as they count it, so no picture is counted twice.',
    plan: { 1: ['pgraph'], 2: ['pgraph'], 3: ['pgraph'] },
    pgraph: {
      lead: 'Count each kind of picture. Draw one dot or a small picture in a box for each one.',
      sets: [
        { title: 'Fruit in Our Basket', kinds: [{ pic: 'fruits/apple', w: 'apples' }, { pic: 'fruits/banana', w: 'bananas' }, { pic: 'fruits/pear', w: 'pears' }, { pic: 'fruits/strawberry', w: 'strawberries' }] },
        { title: 'Toys in Our Box', kinds: [{ pic: 'toys/ball', w: 'balls' }, { pic: 'toys/kite', w: 'kites' }, { pic: 'toys/teddy_bear', w: 'teddy bears' }, { pic: 'toys/robot', w: 'robots' }] },
        { title: 'Bugs in Our Garden', kinds: [{ pic: 'insects and bugs/ladybug', w: 'ladybugs' }, { pic: 'insects and bugs/bee', w: 'bees' }, { pic: 'insects and bugs/butterfly', w: 'butterflies' }, { pic: 'insects and bugs/snail', w: 'snails' }] },
      ],
      lv: {
        1: { k: 2, max: 5, min: 1, asks: ['most', 'fewest'] },
        2: { k: 3, max: 6, min: 1, asks: ['most', 'fewest'] },
        3: { k: 3, max: 6, min: 2, asks: ['most', 'fewest', 'more'] },
      },
    },
  },

  'K-824': {
    subject: 'math',
    lines: 'K.9.B differentiate between money received as income and money received as gifts.',
    teach: 'Talk about two ways children get money: they earn it by doing a job (income), or someone gives it to them and they did not do a job for it (a gift). Read each card; the child circles “income” or “gift”.',
    note: 'Income is money you earn by working. A gift is money someone gives you without a job in return, such as birthday money.',
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:6'], 3: ['sort:5', 'draw'] },
    learn: { title: 'Income or a gift?', lines: ['Income is money you earn by doing a job.', 'A gift is money someone gives you. You do not do a job for it.'], pic: 'accessories/wallet' },
    sort: {
      cols: ['income', 'gift'], chips: true,
      lead: 'Listen to each card. Circle “income” or “gift.”',
      cards: [
        ['Maya washes the car. Dad pays her $2.', 0, 'vehicles/car'],
        ['Leo rakes the leaves. His neighbor pays him $3.', 0, 'around the house/rake'],
        ['Ben walks the dog. Mrs. Lee pays him $2.', 0, 'pets/dog'],
        ['Ava sells lemonade and gets $4.', 0, 'summer/lemonade'],
        ['Sam feeds the cat for a neighbor and gets $1.', 0, 'pets/cat'],
        ['Mia waters the plants for her aunt and gets $1.', 0, 'around the house/watering_can'],
        ['Grandma sends Leo $5 for his birthday.', 1, 'desserts and sweets/cake'],
        ['Ben finds $2 in a birthday card from his aunt.', 1, 'post office/envelope'],
        ['Sam gets $3 from his godmother on a holiday.', 1, 'christmas/present'],
        ['Nana gives Maya $2 for a treat.', 1, 'desserts and sweets/ice_cream'],
        ['Auntie gives Ben $1 on the first day of school.', 1, 'classroom/backpack'],
      ],
    },
    draw: {
      frames: [
        { prompt: 'Draw a job you could do to earn money.', accept: 'any job a child could do to earn money (feeding a pet, watering plants, selling lemonade…)', h: 170 },
        { prompt: 'Draw a way to get money as a gift.', accept: 'any picture of someone giving the child money as a gift (a birthday card, a holiday gift…)', h: 170 },
      ],
    },
  },

  'K-825': {
    subject: 'science',
    lines: 'SCI.K.1.C identify, describe, and demonstrate safe practices during classroom and field investigations as outlined in Texas Education Agency-approved safety standards.',
    teach: 'Before the next investigation, read each card. The child circles the happy face for a safe thing to do and the sad face for an unsafe one. Act out the safe ones together.',
    note: 'Act out: put on goggles, wash hands, walk, keep hands away from the mouth, tell the teacher about a spill.',
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:5'], 3: ['sort:4', 'pick:2'] },
    learn: { title: 'Be safe in science', lines: ['Wear goggles.', 'Never taste what you test.', 'Wash your hands when you are done.'], pic: 'accessories/goggles' },
    sort: {
      cols: ['safe', 'not safe'],
      lead: 'Listen to each card. Circle the happy face if it is safe. Circle the sad face if it is not safe.',
      cards: [
        ['Wear goggles to keep your eyes safe.', 0, 'accessories/goggles'],
        ['Wash your hands when you are done.', 0, 'art:wash-hands'],
        ['Walk in the science room.', 0, null],
        ['Tell the teacher if something spills.', 0, null],
        ['Wear gloves to dig in the soil.', 0, 'hospital/gloves'],
        ['Taste the things you test.', 1, null],
        ['Run in the science room.', 1, null],
        ['Touch the hot plate.', 1, 'art:hot-plate'],
        ['Put a rock in your mouth.', 1, 'camping/rock'],
        ['Pick a mushroom you find outside and eat it.', 1, 'vegetables/mushroom'],
      ],
    },
    pick: {
      lead: 'Listen to each question. Circle the right picture.',
      size: 66,
      items: [
        { q: 'What keeps your eyes safe?', right: 'accessories/goggles', wrong: ['accessories/party_hat', 'accessories/mitten'], g: 'eyes' },
        { q: 'What keeps your hands clean in the soil?', right: 'hospital/gloves', wrong: ['accessories/watch', 'accessories/ring'], g: 'hands' },
        { q: 'What do you use to wash your hands?', right: 'around the house/sink', wrong: ['around the house/stove', 'around the house/lamp'], g: 'wash' },
        { q: 'What can you use to look at a bug safely?', right: 'art:hand-lens', wrong: ['toys/ball', 'kitchen tools/fork'], g: 'look' },
      ],
    },
  },

  'K-826': {
    subject: 'science',
    lines: 'SCI.K.2.A identify basic advantages and limitations of models such as their size, properties, and materials.',
    teach: 'Show a toy car and talk about a real car. Ask: “What can the model show us? What can it not do?” Read each question and its answers aloud; the child circles one.',
    note: 'A model is good because it is small, safe and easy to hold. A model has limits: it is not the real size and is not made of the real material, so it cannot do everything the real thing does.',
    plan: { 1: ['learn', 'choose:3'], 2: ['choose:4'], 3: ['choose:3', 'draw'] },
    learn: { title: 'A model', lines: ['A model shows what a real thing looks like.', 'A model is smaller (or bigger) than the real thing.', 'A model cannot do everything the real thing can.'], pic: 'toys/airplane' },
    choose: {
      lead: 'Listen to each question. Circle the best answer.',
      items: [
        { s: 'A toy airplane is a model of a real airplane.', q: 'What can the toy airplane NOT do?', right: 'carry people', wrong: ['show the wings', 'fit in your hand'], g: 'plane' },
        { s: 'A globe is a model of Earth.', q: 'What is good about the globe?', right: 'You can hold it.', wrong: ['It is as big as Earth.', 'It has real water.'], g: 'globe' },
        { s: 'A toy car is a model of a real car.', q: 'Why is the toy car smaller?', right: 'so it fits in a room', wrong: ['so people can ride in it', 'so it can drive on roads'], g: 'car' },
        { s: 'A toy dinosaur is a model of a real dinosaur.', q: 'What does the model show?', right: 'its shape', wrong: ['its real size', 'how loud it was'], g: 'dino' },
        { s: 'A paper sun is a model of the Sun.', q: 'What can the paper sun NOT do?', right: 'give us heat', wrong: ['show a round shape', 'be yellow'], g: 'sun' },
        { s: 'A plastic apple is a model of a real apple.', q: 'What can you NOT do with it?', right: 'eat it', wrong: ['see its color', 'see its shape'], g: 'apple' },
        { s: 'A map is a model of a place.', q: 'What is good about a map?', right: 'It shows the whole place on one page.', wrong: ['It is as big as the place.', 'It has real trees.'], g: 'map' },
        { s: 'A big model of an ant is bigger than a real ant.', q: 'What is good about it?', right: 'You can see its legs well.', wrong: ['It can walk away.', 'It is a real ant.'], g: 'ant' },
      ],
    },
    draw: {
      frames: [
        { prompt: 'Draw a model of a real thing. Tell what your model can NOT do.', accept: 'any model (a toy, a drawing, a clay shape) and one thing it cannot do that the real thing can', h: 170 },
        { prompt: 'Draw a toy that is a model. Tell what it shows about the real thing.', accept: 'any toy model and one true thing it shows (its shape, its color, its parts)', h: 170 },
      ],
    },
  },

  'K-827': {
    subject: 'science',
    lines: 'SCI.K.3.C listen actively to others’ explanations to identify important evidence and engage respectfully in scientific discussion.',
    teach: 'Practice a science talk: one child tells what they saw, the others listen and answer with a sentence starter. Read each card; the child circles the happy face for good listening and the sad face for not good listening.',
    note: 'Evidence is what someone saw, heard, felt or measured. Ask the children: “What did your friend notice?”',
    plan: { 1: ['learn', 'sort:5'], 2: ['sort:4', 'choose:2'], 3: ['sort:3', 'choose:1', 'talk'] },
    learn: { title: 'Good science listeners', lines: ['Look at the person who is talking.', 'Wait for your turn.', 'Ask: “How do you know?”'] },
    sort: {
      cols: ['good listening', 'not good listening'],
      lead: 'Listen to each card. Circle the happy face for good listening. Circle the sad face for not good listening.',
      cards: [
        ['Look at the person who is talking.', 0, null],
        ['Wait for your turn to talk.', 0, null],
        ['Say: “I agree with you because …”', 0, null],
        ['Ask: “How do you know?”', 0, null],
        ['Say: “I think something different.”', 0, null],
        ['Talk while a friend is talking.', 1, null],
        ['Laugh at a friend’s idea.', 1, null],
        ['Play with your pencil while a friend talks.', 1, null],
        ['Walk away when a friend shares.', 1, null],
      ],
    },
    choose: {
      lead: 'Listen to each friend. Circle what your friend noticed.',
      items: [
        { s: 'Sam says: “The plant grew. Last week it was 2 cubes tall. Now it is 4 cubes tall.”', q: 'What did Sam notice?', right: 'The plant is taller now.', wrong: ['The plant is in a red pot.', 'Sam likes to water plants.'], g: 'plant' },
        { s: 'Ana says: “The ice melted. It was in the sun, and now it is water.”', q: 'What did Ana notice?', right: 'The ice turned to water.', wrong: ['The ice cube got bigger.', 'Ana put on her coat.'], g: 'ice' },
        { s: 'Leo says: “The ball rolled far. It went down the big ramp.”', q: 'What did Leo notice?', right: 'The ball rolled far.', wrong: ['The ball is new and blue.', 'The ramp is made of wood.'], g: 'ball' },
        { s: 'Mia says: “The rock sank. I put it in water and it went to the bottom.”', q: 'What did Mia notice?', right: 'The rock went to the bottom.', wrong: ['The rock floated on top.', 'The rock is gray and pretty.'], g: 'rock' },
        { s: 'Ben says: “It is windy. The pinwheel is spinning fast.”', q: 'What did Ben notice?', right: 'The pinwheel is spinning.', wrong: ['The sun is out today.', 'Ben has a new red hat.'], g: 'wind' },
      ],
    },
    talk: {
      cards: [
        { title: 'Talk with a friend about what you saw outside today.', starters: ['I noticed …', 'I heard you say …', 'I agree because …', 'How do you know?'], accept: 'any respectful talk that uses a sentence starter and names something the child noticed' },
        { title: 'Talk with a friend about a plant or a bug you saw.', starters: ['I noticed …', 'I heard you say …', 'I think something different because …', 'How do you know?'], accept: 'any respectful talk that uses a sentence starter and names something the child noticed' },
      ],
    },
  },

  'K-828': {
    subject: 'science',
    lines: 'SCI.K.4.A explain how science or an innovation can help others. SCI.K.4.B identify scientists and engineers such as Isaac Newton, Mae Jemison, and Ynes Mexia and explore what different scientists and engineers do.',
    teach: 'Read the box about the three scientists. Then read each question; the child circles a picture or a name. Ask: “How does this help people?”',
    note: 'Isaac Newton studied how things move and why things fall. Mae Jemison is a doctor and engineer who flew into space in 1992. Ynes Mexia traveled to faraway places to find and collect plants.',
    plan: { 1: ['learn', 'pick:4'], 2: ['learn', 'pick:3', 'choose:2'], 3: ['learn', 'pick:2', 'choose:3'] },
    learn: { title: 'Three scientists', lines: ['Isaac Newton studied how things move and why they fall.', 'Mae Jemison is a doctor who flew into space.', 'Ynes Mexia found and collected new plants for others to study.'] },
    pick: {
      lead: 'Listen to each question. Circle the invention that helps.',
      size: 66,
      items: [
        { q: 'Which helps people see stars far away?', right: 'space/telescope', wrong: ['around the house/toaster', 'toys/ball'], g: 'see' },
        { q: 'Which helps check if a sick child has a fever?', right: 'hospital/thermometer', wrong: ['kitchen tools/spoon', 'toys/kite'], g: 'fever' },
        { q: 'Which helps a person who cannot walk get around?', right: 'hospital/wheelchair', wrong: ['around the house/armchair', 'toys/swing'], g: 'walk' },
        { q: 'Which keeps food cold so it stays good?', right: 'around the house/refrigerator', wrong: ['around the house/oven', 'around the house/lamp'], g: 'cold' },
        { q: 'Which helps people talk when they are far apart?', right: 'around the house/telephone', wrong: ['around the house/clock', 'around the house/broom'], g: 'talk' },
        { q: 'Which takes sick people to the hospital fast?', right: 'vehicles/ambulance', wrong: ['vehicles/bulldozer', 'toys/scooter'], g: 'fast' },
      ],
    },
    choose: {
      lead: 'Listen to each question. Circle the scientist.',
      items: [
        { s: 'This scientist flew into space.', q: 'Who is it?', right: 'Mae Jemison', wrong: ['Isaac Newton', 'Ynes Mexia'], g: 'space' },
        { s: 'This scientist studied why an apple falls down.', q: 'Who is it?', right: 'Isaac Newton', wrong: ['Mae Jemison', 'Ynes Mexia'], g: 'fall' },
        { s: 'This scientist traveled far to find new plants.', q: 'Who is it?', right: 'Ynes Mexia', wrong: ['Isaac Newton', 'Mae Jemison'], g: 'plants' },
        { s: 'This scientist is also a doctor.', q: 'Who is it?', right: 'Mae Jemison', wrong: ['Isaac Newton', 'Ynes Mexia'], g: 'doctor' },
        { s: 'This scientist studied how things move.', q: 'Who is it?', right: 'Isaac Newton', wrong: ['Ynes Mexia', 'Mae Jemison'], g: 'move' },
        { s: 'This scientist collected plants so others could study them.', q: 'Who is it?', right: 'Ynes Mexia', wrong: ['Mae Jemison', 'Isaac Newton'], g: 'collect' },
      ],
    },
  },

  'K-829': {
    subject: 'science',
    lines: 'SCI.K.10.A describe and classify rocks by the observable properties of size, shape, color, and texture.',
    teach: 'Take a rock walk, or put a tray of rocks on each table. Ask: “Is it big or small? Round, flat or pointy? What color? Smooth or rough?” Then read each question on the page; the child circles a rock.',
    note: 'Rough rocks have bumps you can feel; on the page the bumps are drawn as dots. Smooth rocks have a shiny line.',
    plan: { 1: ['learn', 'rocks'], 2: ['learn', 'rocks'], 3: ['rocks'] },
    learn: { title: 'Look at rocks', lines: ['Is it big or small?', 'Is it round, flat or pointy?', 'What color is it? Is it smooth or rough?'], pic: 'camping/rock' },
    rocks: {
      lead: 'Listen to each question. Circle the rock.',
      lv: {
        1: { n: 5, k: 2, asks: ['size', 'color', 'texture'] },
        2: { n: 5, k: 3, asks: ['shape', 'texture', 'color', 'size'] },
        3: { n: 6, k: 3, asks: ['color+texture', 'size+shape', 'shape+color'] },
      },
    },
  },
};
