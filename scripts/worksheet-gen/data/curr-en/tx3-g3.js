/**
 * tx3-g3.js — Grade 3 of the English Texas batch TX3 (G3-905 … G3-926): math TEKS 111.5 and science TEKS 112.5.
 * The child reads. Facts are teacher-confirmable; the numbers of the math parts come from the seed (curr-en-tx3.js
 * computes every key). A pool of a computed part named like the page plan carries a digit (plan1), so it never
 * shadows the plan.
 */
'use strict';
const PEOPLE = [{ n: 'Maya', p: 'She' }, { n: 'Leo', p: 'He' }, { n: 'Ana', p: 'She' }, { n: 'Ben', p: 'He' }, { n: 'Mia', p: 'She' }, { n: 'Sam', p: 'He' }, { n: 'Rosa', p: 'She' }, { n: 'Eli', p: 'He' }];
module.exports = {
  'G3-905': {
    subject: 'math',
    lines: '3.2.A compose and decompose numbers up to 100,000 as a sum of so many ten thousands, so many thousands, so many hundreds, so many tens, and so many ones using objects, pictorial models, and numbers, including expanded notation as appropriate. 3.2.B describe the mathematical relationships found in the base-10 place value system through the hundred thousands place. 3.2.D compare and order whole numbers up to 100,000 and represent comparisons using the symbols >, <, or =.',
    teach: 'Build a five-digit number in a place-value chart. Say it, write it in expanded form, and compare it with a number that differs in one place. Ask: “Which place tells you which number is greater?”',
    note: 'Ten of one place make one of the next place to the left. To compare, start at the greatest place and find the first place where the digits differ.',
    plan: { 1: ['pv'], 2: ['pv'], 3: ['pv'] },
    pv: {
      lead: 'Read each one. Answer the questions.',
      lv: {
        1: { expand: 2, chart: true, relate: 2, compare: 2, lead: 'Circle the missing word or number. Then circle the sign.' },
        2: { standard: 2, expand: 1, relate: 2, compare: 2, zeros: true, lead: 'Write each number. Then circle the missing words and the signs.' },
        3: { standard: 2, compare: 2, order: 2, zeros: true, lead: 'Write each number, circle the sign, then order the numbers.' },
      },
    },
  },

  'G3-906': {
    subject: 'math',
    lines: '3.9.A explain the connection between human capital/labor and income. 3.9.D explain that credit is used when wants or needs exceed the ability to pay and that it is the borrower’s responsibility to pay it back to the lender, usually with interest.',
    teach: 'Talk about jobs people in the family or school do and the skills each job needs. Ask: “How can learning a new skill change what someone earns?” Then talk about borrowing: “When do people borrow? Who must pay it back?”',
    note: 'Human capital is the skills and knowledge a worker has; more skills can lead to work that pays more. Credit is borrowed money: the borrower pays it back to the lender, often with interest.',
    plan: { 1: ['learn', 'choose:3'], 2: ['choose:1', 'choose2:1', 'plan1:2'], 3: ['choose2:1', 'plan1:2', 'write'] },
    learn: { title: 'Work, income, and credit', lines: ['People earn income by working.', 'More skills and training can lead to jobs that pay more.', 'Credit is borrowed money. The borrower must pay it back.'] },
    choose: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'Ana took classes to learn to fix computers.', q: 'How can her new skill change her income?', right: 'She can earn more money.', wrong: ['She will earn no money at all from now on.', 'Her pay must go down.'], g: 'skill' },
        { s: 'Leo mows 3 lawns. Ben mows 6 lawns for the same pay per lawn.', q: 'Who earns more income?', right: 'Ben, who mows more lawns', wrong: ['Leo, who mows fewer lawns', 'They earn the same amount.'], g: 'lawn' },
        { s: 'A nurse went to school for years to learn her job.', q: 'What are the skills and knowledge a worker has called?', right: 'human capital', wrong: ['credit', 'a savings account'], g: 'capital' },
        { s: 'Rosa learns to speak two languages well.', q: 'How can this skill help her at work?', right: 'It can help her get jobs that pay more.', wrong: ['It means she must work for free from now on.', 'It makes her pay go down.'], g: 'skill' },
        { s: 'Maya works 2 hours. Eli works 4 hours for the same pay per hour.', q: 'Who earns more income?', right: 'Eli, who works more hours', wrong: ['Maya, who works fewer hours', 'They earn the same amount.'], g: 'hours' },
        { s: 'A worker trains to drive a big truck safely.', q: 'What can this training lead to?', right: 'a job that pays more', wrong: ['a job that pays nothing at all', 'less income forever'], g: 'training' },
      ],
    },
    choose2: {
      lead: 'Read each question about credit. Check the best answer.',
      items: [
        { s: 'Mia wants a bike that costs more than the money she has.', q: 'How could credit help her?', right: 'She borrows now and pays it back later.', wrong: ['She gets the bike now and never pays for it.', 'The store gives her the bike free.'], g: 'credit' },
        { s: 'Sam borrowed $20 from the bank.', q: 'Whose job is it to pay the money back?', right: 'Sam’s, because he is the borrower', wrong: ['the bank’s, because it is the lender', 'nobody’s, because it was a gift'], g: 'payback' },
        { s: 'Mom pays for groceries with a credit card.', q: 'What is a credit card?', right: 'a way to borrow and pay back later', wrong: ['money that is free to spend', 'money she already earned and saved at work'], g: 'card' },
        { s: 'Eli wants a game, but he has only half the money.', q: 'When do people use credit?', right: 'when a want costs more than they have now', wrong: ['only when they already have lots of extra money', 'only when they do not want anything'], g: 'credit' },
      ],
    },
    plan1: {
      lead: 'Solve each borrowing problem. Circle the answer.',
      people: PEOPLE,
      goals: ['a bike'],
      buys: ['a used bike', 'a tent', 'a scooter', 'a skateboard'],
      lenders: ['aunt', 'uncle', 'grandma', 'grandpa', 'older cousin'],
      causes: ['a food bank'],
      lv: { 2: { forms: ['payback', 'interest'] }, 3: { forms: ['interest', 'payback'] } },
    },
    write: {
      frames: [
        { prompt: 'Write about a skill you want to learn. How could it help you earn income?', accept: 'any skill (reading, building, cooking, coding …) linked to a job or to earning money' },
        { prompt: 'Name a job you would like. What skills does it need, and how do they help you earn income?', accept: 'a job with skills it needs (for example a nurse: caring, science), and that these skills let the worker earn income' },
      ],
    },
  },

  'G3-907': {
    subject: 'math',
    lines: '3.9.B describe the relationship between the availability or scarcity of resources and how that impacts cost. 3.9.C identify the costs and benefits of planned and unplanned spending decisions.',
    teach: 'Ask: “What happens to the price of strawberries after a freeze? After a huge harvest?” Then compare a planned purchase (a shopping list) with an unplanned one (a toy at the checkout): what does each cost, and what does each give?',
    note: 'When a good is scarce, its price usually goes up; when it is plentiful, its price usually goes down. Planned spending leaves money for needs and goals; unplanned spending can leave too little for what was planned.',
    plan: { 1: ['learn', 'choose:4'], 2: ['choose:2', 'choose2:2'], 3: ['choose:2', 'choose2:1', 'write'] },
    learn: { title: 'Scarce and plentiful', lines: ['Scarce means there is not enough for everyone who wants it.', 'When something is scarce, its price usually goes up.', 'When there is plenty of it, its price usually goes down.'] },
    choose: {
      lead: 'Read each one. Circle what happens to the price.',
      ask: 'What happens to the price?',
      items: [
        ['A storm ruins most of the orange crop. Few oranges are left.', 'It goes up.', 'It goes down.'],
        ['Farmers grow a huge crop of watermelons this summer.', 'It goes down.', 'It goes up.'],
        ['Everyone wants the new toy, but the store has only a few.', 'It goes up.', 'It goes down.'],
        ['The bakery made far too many muffins. Lots are left over.', 'It goes down.', 'It goes up.'],
        ['A freeze kills many strawberry plants.', 'It goes up.', 'It goes down.'],
        ['The apple trees give so many apples that the market is full.', 'It goes down.', 'It goes up.'],
        ['Very few pumpkins grow this fall, and many families want one.', 'It goes up.', 'It goes down.'],
        ['A new factory makes many more bikes than people need.', 'It goes down.', 'It goes up.'],
      ],
    },
    choose2: {
      lead: 'Read about each spending choice. Check the best answer.',
      items: [
        { s: 'Maya makes a shopping list and buys only what is on it.', q: 'What is a benefit of this planned spending?', right: 'She has money left for her needs.', wrong: ['She buys everything she sees.', 'She runs out of money before the week is over.'], g: 'list' },
        { s: 'Leo sees a toy at the checkout and buys it without thinking.', q: 'What is a cost of this unplanned spending?', right: 'He has less money for his plans.', wrong: ['He saves more money than he planned to save.', 'He earns more income.'], g: 'toy' },
        { s: 'Ana compares prices at two stores before buying shoes.', q: 'What is a benefit of planning?', right: 'She can pay less for the same shoes.', wrong: ['She must pay more for the very same shoes.', 'She can never buy any shoes.'], g: 'shoes' },
        { s: 'Ben spends all his birthday money on snacks that day.', q: 'What is a cost of this choice?', right: 'No money is left for the bike he wants.', wrong: ['He has more money left over for a new bike.', 'The snacks last for a whole year.'], g: 'snacks' },
        { s: 'The family car breaks down, and Rosa’s family must pay to fix it.', q: 'Which kind of spending is this?', right: 'unplanned spending', wrong: ['planned spending', 'saving for a family trip'], g: 'car' },
        { s: 'Sam’s family saves a little each month for a trip next summer.', q: 'What is a benefit of this plan?', right: 'The money is ready when the trip comes.', wrong: ['They must borrow all of the money from the bank.', 'They spend the money right away.'], g: 'trip' },
      ],
    },
    write: {
      frames: [
        { prompt: 'Write about a planned or unplanned spending choice. Name one cost and one benefit.', accept: 'a choice named as planned or unplanned, with a cost (what was given up) and a benefit (what was gained)' },
        { prompt: 'You have $10. You can buy a toy now or save it for a bike. Write one cost and one benefit of saving it.', accept: 'cost: no toy now (giving up the toy); benefit: closer to buying the bike, a planned goal' },
      ],
    },
  },

  'G3-908': {
    subject: 'math',
    lines: '3.9.E list reasons to save and explain the benefit of a savings plan, including for college. 3.9.F identify decisions involving income, spending, saving, credit, and charitable giving.',
    teach: 'Talk about why people save: a bike, a trip, college. Make a class savings plan: how much each week, for how many weeks? Then sort everyday money decisions into income, spending, saving, credit and giving.',
    note: 'A savings plan names a goal, an amount and a time. Saving early, even small amounts, adds up (for example for college). Income is money earned; credit is money borrowed and paid back; charitable giving is money or goods given to help others.',
    plan: { 1: ['learn', 'plan1:3'], 2: ['plan1:2', 'sort:4'], 3: ['plan1:2', 'sort:3', 'write'] },
    learn: { title: 'A savings plan', lines: ['A savings plan tells how much to save and for how long.', 'People save for things they want later, like a bike or college.', 'Saving a little each week adds up.'] },
    plan1: {
      lead: 'Solve each savings problem. Circle the answer.',
      people: PEOPLE,
      goals: ['a board game', 'a soccer ball', 'a set of books', 'art supplies', 'a toy robot'],
      buys: ['a bike'],
      causes: ['a food bank', 'an animal shelter', 'a library book drive'],
      lv: { 1: { forms: ['total', 'weeks', 'first'] }, 2: { forms: ['weeks', 'left'] }, 3: { forms: ['first', 'left'] } },
    },
    sort: {
      cols: ['income', 'spending', 'saving', 'credit', 'giving'], chips: true,
      lead: 'Read each money decision. Circle the kind of decision.',
      cards: [
        ['Maya earns $10 for walking a neighbor’s dog.', 0, null],
        ['Leo gets paid for mowing lawns.', 0, null],
        ['Ana sells lemonade and keeps the money she makes.', 0, null],
        ['Ben buys a book at the store.', 1, null],
        ['Mia pays for a movie ticket.', 1, null],
        ['Sam pays for new shoes.', 1, null],
        ['Rosa puts $5 into her savings account.', 2, null],
        ['Eli puts part of his allowance in a jar for college.', 2, null],
        ['Maya keeps $20 in the bank for next year.', 2, null],
        ['Leo borrows money for a bike and pays it back later.', 3, null],
        ['Dad buys a TV with a card and pays the bill next month.', 3, null],
        ['Ana borrows $5 from her brother and repays him on Friday.', 3, null],
        ['Ben gives $3 to a food bank.', 4, null],
        ['Mia donates her old coats to a shelter.', 4, null],
        ['Sam gives part of his allowance to an animal shelter.', 4, null],
      ],
    },
    write: {
      frames: [
        { prompt: 'Make a savings plan. What will you save for? How much will you save each week, and for how many weeks?', accept: 'a goal (for example college or a bike) with an amount per week and a number of weeks whose product reaches the cost', rows: 3 },
        { prompt: 'Why do some families start saving for college when their children are young? Write two sentences.', accept: 'college costs a lot; small amounts saved over many years add up; there is less to borrow later', rows: 3 },
      ],
    },
  },

  'G3-909': {
    subject: 'math',
    lines: '3.4.G use strategies and algorithms, including the standard algorithm, to multiply a two-digit number by a one-digit number. Strategies may include mental math, partial products, and the commutative, associative, and distributive properties.',
    teach: 'Model 34 × 6 with an area model: split 34 into 30 and 4, find 30 × 6 and 4 × 6, then add. Move from the model to partial products without a picture, then to the standard algorithm checked with partial products.',
    note: 'Partial products: (tens × the one-digit number) + (ones × the one-digit number). The standard algorithm gives the same product; any correct strategy is fine.',
    plan: { 1: ['mult'], 2: ['mult'], 3: ['mult'] },
    mult: {
      lead: 'Find each product.',
      lv: {
        1: { n: 3, model: true, mmin: 2, lead: 'Use the area model. Find the two partial products, then add.' },
        2: { n: 4, mmin: 3, lead: 'Find the two partial products, then add.' },
        3: { n: 3, algo: true, mmin: 4, lead: 'Multiply. Then check with partial products in the box.' },
      },
    },
  },

  'G3-910': {
    subject: 'math',
    lines: '3.5.C describe a multiplication expression as a comparison such as 3 x 24 represents 3 times as much as 24.',
    teach: 'Draw a bar for 8 stickers and a bar three times as long. Say: “3 × 8 means 3 times as many as 8.” The child matches each story to the expression and, on the last level, draws the bars and finds the value.',
    note: '3 × 24 can be read as “3 times as many as 24.” A bar model shows the first amount once and the second amount as that many copies of it.',
    plan: { 1: ['times'], 2: ['times'], 3: ['times'] },
    times: {
      lead: 'Read each story. Answer the questions.',
      people: PEOPLE,
      things: ['stickers', 'marbles', 'shells', 'baseball cards', 'stamps', 'beads'],
      lv: {
        1: { n: 3, bar: true, nmin: 6, nmax: 12, lead: 'Look at the bar model. Circle the expression.' },
        2: { n: 2, bar: true, words: true, nmin: 12, nmax: 25, lead: 'Look at the bar model. Circle the expression and what it means.' },
        3: { n: 2, bar: false, value: true, nmin: 12, nmax: 30, lead: 'Draw the bars. Circle the expression, then write the value.' },
      },
    },
  },

  'G3-911': {
    subject: 'math',
    lines: '3.6.A classify and sort two- and three-dimensional solids, including cones, cylinders, spheres, triangular and rectangular prisms, and cubes, based on attributes using formal geometric language.',
    teach: 'Hold up real solids (a can, a cone, a ball, a box, a number cube). Count faces, edges and vertices together, and feel which have a curved surface. Then sort the solids by these attributes.',
    note: 'Cube and rectangular prism: 6 faces, 12 edges, 8 vertices. Triangular prism: 5 faces, 9 edges, 6 vertices. A cylinder has 2 flat faces and a cone 1; a sphere has none. Cones, cylinders and spheres have a curved surface.',
    plan: { 1: ['solids'], 2: ['solids'], 3: ['solids'] },
    solids: {
      lead: 'Look at each solid.',
      lv: {
        1: { name: 4, lead: 'Circle the name of each solid. Then circle yes or no.' },
        2: { table: 3, flat: 2, lead: 'Count and write. Then circle the number of flat faces.' },
        3: { table: 2, which: 3, lead: 'Count and write. Then circle the solid that fits each clue.' },
      },
    },
  },

  'G3-912': {
    subject: 'math',
    lines: '3.3.D compose and decompose a fraction a/b with a numerator greater than zero and less than or equal to b as a sum of parts 1/b.',
    teach: 'Fold a strip into fourths and shade three parts. Say: “Three fourths is one fourth plus one fourth plus one fourth.” Then go the other way: add unit fractions and name the fraction.',
    note: 'A fraction a/b is a sum of a parts of size 1/b: 3/4 = 1/4 + 1/4 + 1/4. Only the numerator counts the parts; the denominator stays the same.',
    plan: { 1: ['ufrac'], 2: ['ufrac', 'ufrac2'], 3: ['ufrac2', 'ufrac3'] },
    ufrac: {
      lead: 'Check the sum of unit fractions that equals each fraction.',
      lv: { 1: { decomp: 4, strip: true, maxDen: 8, maxNum: 5 }, 2: { decomp: 2, maxDen: 8, maxNum: 5 } },
    },
    ufrac2: {
      lead: 'Add the unit fractions. Circle the fraction.',
      lv: { 2: { comp: 3, maxDen: 8, maxNum: 5 }, 3: { comp: 2, maxDen: 8, maxNum: 6 } },
    },
    ufrac3: {
      lead: 'Write the shaded part as a fraction and as a sum of unit fractions.',
      lv: { 3: { write: 2, maxDen: 8, maxNum: 5 } },
    },
  },

  'G3-913': {
    subject: 'science',
    lines: 'SCI.3.1.C demonstrate safe practices and the use of safety equipment during classroom and field investigations as outlined in Texas Education Agency-approved safety standards.',
    teach: 'Show the class safety equipment: chemical splash goggles, gloves, heat-resistant gloves, an apron, the first aid kit, the fire extinguisher and the eyewash station. Say what each is for and who uses it. Then read the cards and act out the safe way.',
    note: 'Students wear goggles whenever liquids, powders or flying pieces are possible. Only adults use the fire extinguisher. Any injury, spill or broken glass is reported to the teacher at once.',
    plan: { 1: ['learn', 'match:4'], 2: ['match:3', 'sort:4'], 3: ['match:2', 'sort:3', 'order'] },
    learn: { title: 'Safety equipment', lines: ['Goggles protect your eyes. Gloves protect your hands.', 'An apron keeps spills off your clothes.', 'Adults use the fire extinguisher and the first aid kit.'], pic: 'accessories/goggles' },
    match: {
      lead: 'Circle the safety equipment for each job.',
      items: [
        ['You pour vinegar onto baking soda, and it bubbles up.', 'goggles', null, ['an apron', 'gloves']],
        ['Your teacher lifts a beaker of hot water.', 'heat-resistant gloves', null, ['gloves']],
        ['You dig in soil from the school garden.', 'gloves', null, ['heat-resistant gloves', 'an apron']],
        ['A small fire starts in a trash can. An adult puts it out.', 'a fire extinguisher', null],
        ['A classmate scrapes a knee on a nature walk.', 'a first aid kit', null],
        ['A drop of soapy water splashes into a student’s eye.', 'an eyewash station', null, ['goggles']],
        ['You mix food coloring and water, and it could stain your clothes.', 'an apron', null, ['gloves']],
      ],
    },
    sort: {
      cols: ['safe', 'not safe'], chips: true,
      lead: 'Read each card. Circle “safe” or “not safe.”',
      cards: [
        ['Keep your goggles on until everyone is done.', 0, null],
        ['Tell the teacher right away if glass breaks.', 0, null],
        ['Stay with your group on a field trip.', 0, null],
        ['Wash your hands after the investigation.', 0, null],
        ['Know where the eyewash station is.', 0, null],
        ['Tie back long hair before working with materials.', 0, null],
        ['Pick up broken glass with your hands.', 1, null],
        ['Smell a liquid by putting your nose right over it.', 1, null],
        ['Take off your goggles while others are still working.', 1, null],
        ['Touch a plant you do not know on a field trip.', 1, null],
        ['Eat your snack at the science table.', 1, null],
        ['Wander away from your group on a field trip.', 1, null],
      ],
    },
    order: {
      lists: [
        { head: 'How do you test what happens when baking soda and vinegar mix, safely?', steps: ['Put on your goggles and apron.', 'Measure the baking soda into a cup.', 'Pour in the vinegar slowly and watch.', 'Clean up and wash your hands.'] },
        { head: 'How do you collect leaves on a field trip, safely?', steps: ['Listen to the safety rules before you leave.', 'Put on your gloves at the start of the trail.', 'Pick up fallen leaves and put them in a bag.', 'Take off your gloves and wash your hands at school.'] },
      ],
    },
  },

  'G3-914': {
    subject: 'science',
    lines: 'SCI.3.7.B plan and conduct a descriptive investigation to demonstrate and explain how position and motion can be changed by pushing and pulling objects such as swings, balls, and wagons. SCI.3.3.C listen actively to others’ explanations to identify relevant evidence and engage respectfully in scientific discussion.',
    teach: 'Plan a push test together: push a toy car softly, then hard, and measure how far it rolls. Ask: “What do we change? What do we keep the same?” Then let partners share results and practice listening: look at the speaker, ask about the evidence, disagree politely.',
    note: 'A push or a pull can start, stop, speed up, slow down or turn an object. In a fair test only one thing changes. Relevant evidence is what was measured or observed in the test.',
    plan: { 1: ['learn', 'choose:2', 'choose3:1'], 2: ['choose:2', 'choose2:2'], 3: ['choose:2', 'talk'] },
    learn: { title: 'A fair push test', lines: ['A push or a pull can change where an object is and how it moves.', 'In a fair test, you change only one thing.', 'You keep everything else the same.'] },
    choose: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'You want to know if a harder push makes a toy car roll farther.', q: 'What should you change?', right: 'how hard you push', wrong: ['the toy car you use', 'the floor you test on'], g: 'change' },
        { s: 'A ball rolls toward you. You kick it back.', q: 'What did your kick change?', right: 'the direction the ball moves', wrong: ['the color and the pattern of the ball', 'the size of the ball'], g: 'dir' },
        { s: 'A wagon is standing still. You pull its handle.', q: 'What happens?', right: 'The wagon starts to move.', wrong: ['The wagon stays still.', 'The wagon gets lighter and smaller.'], g: 'start' },
        { s: 'A rolling ball hits a wall and bounces back.', q: 'What changes?', right: 'its direction and speed', wrong: ['its color and size', 'its shape, its color and its weight'], g: 'wall' },
        { s: 'You measure how far a block slides after each push.', q: 'Why do you push it three times for each test?', right: 'to check that the results agree', wrong: ['to make the block heavier each time', 'to make the floor smoother'], g: 'repeat' },
        { s: 'A swing hangs still. You give it a push.', q: 'What happens to the swing?', right: 'It moves away and swings back.', wrong: ['It stays still.', 'It gets heavier and stops moving.'], g: 'swing' },
      ],
    },
    // a fair test: what to keep the same (every level-1 copy has one, as its instruction says) — review TX3
    choose3: {
      lead: 'Plan a fair test. Check the best answer.',
      items: [
        { s: 'You push the car softly, then hard.', q: 'What should stay the same?', right: 'the car and the floor', wrong: ['how hard you push', 'how far the car rolls'], g: 'same' },
        { s: 'You want to know if a harder push makes a toy car roll farther.', q: 'What should you keep the same?', right: 'the toy car and the floor', wrong: ['how hard you push', 'how far the car rolls'], g: 'same2' },
        { s: 'You test if a harder pull moves a wagon farther.', q: 'What should you keep the same?', right: 'the wagon and the path', wrong: ['how hard you pull', 'how far the wagon goes'], g: 'same3' },
      ],
    },
    choose2: {
      lead: 'Read what each classmate says. Check the best answer.',
      items: [
        { s: 'Jada says: “The hard push sent the car 120 cm. The soft push sent it 40 cm.”', q: 'Which part is her evidence?', right: 'the two distances she measured', wrong: ['the bright red color of her toy car', 'how much she likes cars'], g: 'jada' },
        { s: 'Omar says the soft push made the car go farther. You saw it go less far.', q: 'What is a respectful thing to say?', right: '“Can we test it again together?”', wrong: ['“You are wrong, so please stop talking now.”', '“I am not listening to you.”'], g: 'omar' },
        { s: 'Lily says: “I think the car went farther because it is red.”', q: 'Is this relevant evidence?', right: 'No, the color did not change the push.', wrong: ['Yes, red cars always go farther than blue cars.', 'Yes, because she said it first.'], g: 'lily' },
        { s: 'Your partner is explaining her results.', q: 'How do you listen actively?', right: 'Look at her and ask a question.', wrong: ['Talk to someone else at the next table.', 'Start your own test.'], g: 'listen' },
        { s: 'Ben says: “In all three tries, the harder pull moved the wagon farther.”', q: 'Why is his evidence strong?', right: 'He got the same result three times.', wrong: ['He said it in a loud and very sure voice.', 'He used a red wagon.'], g: 'ben' },
        { s: 'Ava says: “The ball rolled 2 meters after my kick.”', q: 'Which question helps you check her evidence?', right: '“How did you measure it?”', wrong: ['“What is your favorite ball?”', '“Why are you talking?”'], g: 'ava' },
      ],
    },
    talk: {
      cards: [
        { title: 'Talk with a partner about your push test.', starters: ['I changed …', 'I kept … the same.', 'My evidence is …', 'I agree with you because …', 'Can you tell me more about …?'], note: 'Write one thing your partner said that was evidence.', rows: 2, accept: 'a measured or observed result the partner named (a distance, a direction, a change in motion)' },
        { title: 'Talk with a partner about a wagon pull test.', starters: ['When I pulled harder, the wagon …', 'I kept … the same.', 'I noticed …', 'I see it differently because …', 'Can you show me how you measured?'], note: 'Write one question you asked your partner.', rows: 2, accept: 'any question about the test or its evidence (how far, how it was measured, what changed)' },
      ],
    },
  },

  'G3-915': {
    subject: 'science',
    lines: 'SCI.3.8.B plan and conduct investigations that demonstrate how the speed of an object is related to its mechanical energy.',
    teach: 'Build a ramp from books and a board. Let a toy car roll from one, two, three and four books high, and measure how far it rolls each time. Ask: “When was the car fastest? How do you know it had the most energy?”',
    note: 'An object that moves has mechanical energy; the faster it moves, the more energy it has. From a higher start the car reaches the bottom faster, so it rolls farther.',
    plan: { 1: ['learn', 'ramp'], 2: ['ramp'], 3: ['ramp', 'write'] },
    learn: { title: 'Speed and energy', lines: ['A moving object has mechanical energy.', 'The faster it moves, the more energy it has.', 'A higher ramp makes it move faster at the bottom.'] },
    ramp: {
      lead: 'Read the table. Circle the answers.',
      sets: [
        { title: 'A toy car on a ramp', thing: 'toy car', intro: 'A class let a toy car roll down a ramp made higher with books. They measured how far it rolled.', lo: [6, 10], step: [4, 9],
          means: { q: 'What does the test show?', right: 'A faster car has more energy and rolls farther.', wrong: ['A faster car has less energy and stops sooner.', 'The height of the ramp does not change how far it rolls.'] } },
        { title: 'A marble on a ramp', thing: 'marble', intro: 'A class let a marble roll down a ramp made higher with books. They measured how far it rolled.', lo: [8, 12], step: [5, 10],
          means: { q: 'What does the test show?', right: 'A faster marble has more energy and rolls farther.', wrong: ['A faster marble has less energy and stops sooner.', 'The height of the ramp does not change how far it rolls.'] } },
        { title: 'A ball on a ramp', thing: 'ball', intro: 'A class let a small ball roll down a ramp made higher with books. They measured how far it rolled.', lo: [5, 9], step: [4, 8],
          means: { q: 'What does the test show?', right: 'A faster ball has more energy and rolls farther.', wrong: ['A faster ball has less energy and stops sooner.', 'The height of the ramp does not change how far it rolls.'] } },
      ],
      lv: {
        1: { rows: 4, asks: ['farthest', 'least', 'diff'] },
        2: { rows: 4, asks: ['fastest', 'diff', 'predict', 'means'] },
        3: { rows: 3, shuffle: true, asks: ['diff', 'predict', 'means'] },
      },
    },
    choose: {
      lead: 'Read the question. Check the best answer.',
      items: [
        { s: 'Two balls are the same. One rolls fast, and one rolls slowly.', q: 'Which has more mechanical energy?', right: 'the fast ball', wrong: ['the slow ball', 'They have the same.'], g: 'balls' },
        { s: 'A bowling ball rolls into the pins, first slowly, then fast.', q: 'When will more pins fall?', right: 'when it rolls fast', wrong: ['when it rolls slowly', 'the same both times'], g: 'bowl' },
        { s: 'A bike rolls faster and faster down a hill.', q: 'What happens to its energy of motion?', right: 'It gets more energy.', wrong: ['It loses its energy.', 'Its energy stays the same.'], g: 'bike' },
        { s: 'You want to test speed and energy fairly with a ramp.', q: 'What should you change?', right: 'only the height of the ramp', wrong: ['the ramp and the car each time', 'the car you use each time'], g: 'fair' },
      ],
    },
    write: {
      frames: [
        { prompt: 'Write a conclusion. How did the height of the ramp change the speed, the energy and the distance?', accept: 'the higher the ramp, the faster it moved at the bottom, the more mechanical energy it had and the farther it rolled; uses numbers from the table', rows: 2 },
        { prompt: 'Use the table. What would you tell a friend about ramp height and energy?', accept: 'a higher start gives more speed and more energy, so it rolls farther; names two heights and their distances', rows: 2 },
      ],
    },
  },

  'G3-916': {
    subject: 'science',
    lines: 'SCI.3.2.A identify advantages and limitations of models such as their size, scale, properties, and materials. SCI.3.9.A construct models and explain the orbits of the Sun, Earth, and Moon in relation to each other.',
    teach: 'Make a moving model: a lamp is the Sun, a large ball is Earth, a small ball is the Moon. Walk Earth around the Sun and the Moon around Earth. Ask: “What does our model show well? What can it not show?”',
    note: 'Earth orbits the Sun in about a year; the Moon orbits Earth in about a month; Earth spins once in about a day. Models help us see and test ideas but differ from the real thing in size, scale, materials and properties.',
    plan: { 1: ['learn', 'choose:4'], 2: ['choose:2', 'choose2:2'], 3: ['choose:2', 'choose2:1', 'draw'] },
    learn: { title: 'Orbits', lines: ['Earth orbits the Sun. One orbit takes about a year.', 'The Moon orbits Earth. One orbit takes about a month.', 'A model helps us see orbits, but it is not the real thing.'] },
    choose: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'Earth moves along a path around a bigger object.', q: 'What does Earth orbit?', right: 'the Sun', wrong: ['the Moon', 'Mars'], g: 'earth' },
        { s: 'The Moon moves along a path around a bigger object.', q: 'What does the Moon orbit?', right: 'Earth', wrong: ['Mars', 'Jupiter'], g: 'moon' },
        { s: 'Earth makes one full orbit around the Sun.', q: 'How long does it take?', right: 'about a year', wrong: ['about a day', 'about a week'], g: 'year' },
        { s: 'The Moon makes one full orbit around Earth.', q: 'How long does it take?', right: 'about a month', wrong: ['about a day', 'about a year'], g: 'month' },
        { s: 'Earth spins while it orbits the Sun.', q: 'How long does one spin take?', right: 'about a day', wrong: ['about a month', 'about a year'], g: 'spin' },
        { s: 'In a model, a lamp is the Sun, a big ball is Earth, and a small ball is the Moon.', q: 'What should the big ball move around?', right: 'the lamp', wrong: ['the small ball', 'nothing, it stays still'], g: 'model' },
      ],
    },
    choose2: {
      lead: 'Read about each model. Check the best answer.',
      items: [
        { s: 'A globe is a model of Earth.', q: 'What is one limitation of a globe?', right: 'It is much smaller than Earth.', wrong: ['It shows the shape of Earth.', 'It shows where oceans are.'], g: 'globe' },
        { s: 'A drawing of the solar system fits on one page.', q: 'What is one limitation of the drawing?', right: 'The distances are not to scale.', wrong: ['It shows the planets in order.', 'It is easy to share with others.'], g: 'draw' },
        { s: 'A class uses a lamp as the Sun and a foam ball as Earth.', q: 'What is one advantage of this model?', right: 'You can see Earth move around the Sun.', wrong: ['It is as hot as the real Sun.', 'It is the real size of Earth.'], g: 'lamp' },
        { s: 'A clay model of the Moon shows its craters.', q: 'What is one limitation of the clay model?', right: 'It is not made of real Moon rock.', wrong: ['It shows the Moon’s round shape.', 'It shows where craters are.'], g: 'clay' },
        { s: 'A computer model shows the Moon orbiting Earth.', q: 'What is one advantage of a computer model?', right: 'It can show a month in one minute.', wrong: ['It is made of real Moon rock.', 'It is bigger than the real Moon.'], g: 'computer' },
        { s: 'In a model, the Sun and Earth are balls of the same size.', q: 'What is wrong with this model?', right: 'The real Sun is much bigger than Earth.', wrong: ['The real Sun is smaller than Earth.', 'The real Sun is as big as Earth.'], g: 'size' },
      ],
    },
    draw: {
      frames: [
        { prompt: 'Draw a model of the Sun, Earth and Moon with arrows for their orbits. Write one limitation of your model.', accept: 'Earth on a path around the Sun and the Moon on a path around Earth; a limitation such as not to scale, not moving, not hot', h: 170 },
        { prompt: 'Draw a model of the Moon orbiting Earth. Write one thing your model shows well and one limitation.', accept: 'the Moon on a path around Earth; shows well: the path or which body moves around which; limitation: not to scale, not moving, not real materials', h: 170 },
      ],
    },
  },

  'G3-917': {
    subject: 'science',
    lines: 'SCI.3.4.A explain how scientific discoveries and innovative solutions to problems impact science and society.',
    teach: 'Talk about inventions and discoveries the children use every day. For each, ask: “What problem did it solve? How did it change science or the way people live?”',
    note: 'Examples: vaccines prevent diseases such as polio; the microscope showed that germs exist; the telescope showed moons around Jupiter; refrigerators keep food fresh; weather satellites warn people before storms.',
    plan: { 1: ['learn', 'match:4'], 2: ['match:2', 'choose:2'], 3: ['match:2', 'choose:1', 'write'] },
    learn: { title: 'Discoveries help us', lines: ['Scientists make discoveries about the world.', 'Inventors solve problems with new ideas.', 'Discoveries can change how people live and learn.'] },
    match: {
      lead: 'Circle how each discovery or invention helps people.',
      items: [
        // every given is singular and every answer has a singular verb (no grammar tell); no pictures: the library has
        // none for half of them, and a match part shows pictures on every row or on none
        ['A vaccine', 'protects people from diseases', null],
        ['The light bulb', 'lights homes at night', null],
        ['The telephone', 'lets people talk from far away', null],
        ['The airplane', 'carries people far in hours', null],
        ['The microscope', 'shows tiny living things', null],
        ['The refrigerator', 'keeps food fresh longer', null],
        ['A weather satellite', 'warns people about storms', null],
        ['A pair of eyeglasses', 'helps people see clearly', null],
      ],
    },
    choose: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'Before the microscope, no one could see germs.', q: 'How did the microscope change science?', right: 'Scientists found that germs cause some diseases.', wrong: ['Scientists found that germs are as big as ants.', 'Scientists stopped studying people who were sick.'], g: 'micro' },
        { s: 'Before the telescope, people saw only a few planets with their eyes.', q: 'What did the telescope help scientists find?', right: 'moons going around Jupiter', wrong: ['germs living in pond water', 'bones inside the human body'], g: 'tele' },
        { s: 'Before refrigerators, food spoiled quickly in summer.', q: 'How did refrigerators change daily life?', right: 'Families could keep food fresh for days.', wrong: ['Families had to shop every hour.', 'Food stayed warm all day long.'], g: 'fridge' },
        { s: 'Long ago, many children got very sick from polio.', q: 'How did the polio vaccine change people’s lives?', right: 'Far fewer children got polio.', wrong: ['More children got polio.', 'Children stopped going outside.'], g: 'vaccine' },
        { s: 'X-ray machines let doctors see inside the body.', q: 'How does this help people?', right: 'Doctors can find a broken bone quickly.', wrong: ['Doctors can see through walls.', 'Bones grow back in one day.'], g: 'xray' },
        { s: 'Weather satellites take pictures of storms from space.', q: 'How does this help people?', right: 'People get warnings before a hurricane.', wrong: ['Storms stop before they start.', 'Hurricanes move away into space.'], g: 'sat' },
      ],
    },
    write: {
      frames: [
        { prompt: 'Choose one discovery or invention. Write how it changed science or people’s lives.', accept: 'a named discovery or invention with a real effect on science or on daily life' },
        { prompt: 'What problem would you like an inventor to solve? Write how the solution would help people.', accept: 'any real problem with a possible solution and who it would help' },
      ],
    },
  },

  'G3-918': {
    subject: 'science',
    lines: 'SCI.3.4.B research and explore resources such as museums, libraries, professional organizations, private companies, online platforms, and mentors employed in a science, technology, engineering, and mathematics (STEM) field to investigate STEM careers.',
    teach: 'Brainstorm places and people that help us learn science: museums, libraries, trusted websites, science groups, companies, and mentors who work in science, technology, engineering and math. Match questions to the best resource.',
    note: 'Good sources are trusted and fit the question: a natural history museum for fossils, the library for books, a weather service website for radar, a mentor in the job for how the work is done.',
    plan: { 1: ['learn', 'choose:3'], 2: ['choose:2', 'match:3'], 3: ['choose:2', 'match:2', 'write'] },
    learn: { title: 'Where to learn about science', lines: ['Museums, libraries and trusted websites share science facts.', 'Scientists and engineers can be mentors.', 'Science groups and companies do research too.'] },
    choose: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'You want to see real dinosaur bones up close.', q: 'Where is the best place to go?', right: 'a natural history museum', wrong: ['a music store that sells guitars', 'a post office'], g: 'bones' },
        { s: 'You need a book about how volcanoes form.', q: 'Where is the best place to go?', right: 'the public library', wrong: ['a bakery', 'a shoe store at the mall'], g: 'book' },
        { s: 'You want to ask how bridges are built.', q: 'Who can help you best?', right: 'an engineer who builds bridges', wrong: ['a friend in second grade', 'a funny cartoon about talking bridges'], g: 'bridge' },
        { s: 'You want to see today’s weather radar for your city.', q: 'Where is the best place to look?', right: 'a weather service website', wrong: ['a newspaper from last year', 'a cookbook'], g: 'radar' },
        { s: 'You want to learn how a new medicine is tested.', q: 'Who can help you best?', right: 'a scientist at a medicine company', wrong: ['a worker who sells toys at a toy store', 'a player on a soccer team'], g: 'medicine' },
        { s: 'You want to know which birds live near your town.', q: 'Who can help you best?', right: 'a local bird-watching club', wrong: ['a pizza shop near your school', 'a car wash'], g: 'birds' },
      ],
    },
    match: {
      lead: 'Circle the STEM career for each job.',
      items: [
        ['studies rocks and volcanoes', 'geologist', null],
        ['studies stars and planets', 'astronomer', null],
        ['designs bridges and buildings', 'engineer', null],
        ['studies how plants and animals live', 'biologist', null, ['veterinarian']],
        ['studies weather and storms', 'meteorologist', null],
        ['writes code for computers', 'programmer', null],
        ['takes care of sick animals', 'veterinarian', null],
      ],
    },
    write: {
      frames: [
        { prompt: 'Plan your own research. Write a question. Then name two places or people that could help you answer it.', accept: 'a science question and two fitting resources (museum, library, trusted website, mentor, science group, company)', rows: 3 },
        { prompt: 'Which STEM career would you like to try? Write what you would study or build.', accept: 'any STEM career with a fitting task', rows: 3 },
      ],
    },
  },

  'G3-919': {
    subject: 'science',
    lines: 'SCI.3.6.B describe and classify samples of matter as solids, liquids, and gases and demonstrate that solids have a definite shape and that liquids and gases take the shape of their container. SCI.3.6.C predict, observe, and record changes in the state of matter caused by heating or cooling in a variety of substances such as ice becoming liquid water, condensation forming on the outside of a glass, or liquid water being heated to the point of becoming water vapor (gas).',
    teach: 'Show a block, water in two different cups and a blown-up balloon. Ask: “Which keeps its shape? Which takes the shape of the cup? Which fills the balloon?” Then melt an ice cube on a plate and predict what heating and cooling will do.',
    note: 'A solid keeps a definite shape; a liquid takes the shape of its container; a gas fills its container. Heating can melt a solid or turn a liquid into a gas; cooling can freeze a liquid or turn water vapor back into drops.',
    plan: { 1: ['learn', 'sort:6'], 2: ['sort:3', 'choose:3'], 3: ['sort:3', 'choose:2', 'write'] },
    learn: { title: 'Solids, liquids, and gases', lines: ['A solid keeps its own shape.', 'A liquid takes the shape of its container.', 'A gas spreads out to fill its container.'] },
    sort: {
      cols: ['solid', 'liquid', 'gas'], chips: true,
      lead: 'Read each card. Circle “solid,” “liquid” or “gas.”',
      cards: [
        ['a wooden block', 0, null], ['an ice cube', 0, null], ['a rock', 0, null], ['a pencil', 0, null], ['a coin', 0, null],
        ['milk in a glass', 1, null], ['orange juice', 1, null], ['rainwater in a puddle', 1, null], ['cooking oil', 1, null], ['vinegar', 1, null],
        ['the air in a balloon', 2, null], ['water vapor in the air', 2, null], ['the gas in soda bubbles', 2, null], ['the air we breathe', 2, null], ['helium in a party balloon', 2, null],
      ],
    },
    choose: {
      lead: 'Read each one. Check what will most likely happen.',
      ask: 'What will happen?',
      items: [
        { s: 'You leave an ice cube on a warm plate.', right: 'It melts into liquid water.', wrong: ['It turns into a rock.', 'It gets bigger and harder as it sits.'], g: 'melt' },
        { s: 'You put a cup of water in the freezer overnight.', right: 'It freezes into solid ice.', wrong: ['It turns into a gas.', 'It stays a liquid all night long.'], g: 'freeze' },
        { s: 'A pot of water boils on the stove for a long time.', right: 'Some water turns into water vapor.', wrong: ['The water turns into ice.', 'More water appears and fills up the pot.'], g: 'boil' },
        { s: 'A chocolate bar sits in a hot car.', right: 'It melts and gets soft.', wrong: ['It freezes into a hard, cold block.', 'It turns into a gas.'], g: 'melt' },
        { s: 'Melted crayon wax is poured into a mold and cools.', right: 'It hardens into a solid.', wrong: ['It boils away.', 'It stays a runny liquid.'], g: 'wax' },
        { s: 'A glass of ice water sits outside on a hot day.', q: 'What forms on the outside of the glass?', right: 'drops of water from the air', wrong: ['small pieces of ice', 'water leaking through the glass'], g: 'cond' },
      ],
    },
    write: {
      frames: [
        { prompt: 'Write about a change of state you have seen. What made it change: heating or cooling?', accept: 'a real example (ice melting, water freezing, a puddle drying, butter melting) with the right cause' },
        { prompt: 'Write about something you saw melt or freeze. What happened to it, and why?', accept: 'a real example (ice pop melting, water freezing in a tray, butter melting) with heating causing melting or cooling causing freezing' },
      ],
    },
  },

  'G3-920': {
    subject: 'science',
    lines: 'SCI.3.8.A identify everyday examples of energy, including light, sound, thermal, and mechanical.',
    teach: 'Go on an energy walk around the school: a light that lets us see, a bell we hear, a heater that warms a room, a ball that rolls. Name the kind of energy each time.',
    note: 'Light energy lets us see; sound energy comes from vibrations; thermal energy is heat; mechanical energy is the energy of moving objects. Some things give more than one kind (the Sun gives light and heat).',
    plan: { 1: ['learn', 'sort:6'], 2: ['sort:4', 'choose:2'], 3: ['sort:2', 'choose:2', 'write'] },
    learn: { title: 'Kinds of energy', lines: ['Light energy lets us see. Sound energy comes from things that vibrate.', 'Thermal energy is heat.', 'Mechanical energy is the energy of moving things.'] },
    sort: {
      cols: ['light', 'sound', 'thermal', 'mechanical'], chips: true,
      lead: 'Read each card. Circle the kind of energy.',
      cards: [
        ['a flashlight beam in a dark tent', 0, null], ['a lamp glowing by the bed at night', 0, null], ['a beam that guides ships at night', 0, null], ['a firefly glowing in the dark', 0, null],
        ['a dog’s loud bark', 1, null], ['a ringing school bell', 1, null], ['a song from a radio', 1, null], ['a whistle blowing at a game', 1, null],
        ['a warm cup of cocoa', 2, null], ['a heater in a cold room', 2, null], ['a hot pan on the stove', 2, null], ['the warmth of a campfire on your hands', 2, null],
        ['a rolling soccer ball', 3, null], ['a moving bicycle', 3, null], ['a swinging swing', 3, null], ['a spinning top', 3, null],
      ],
    },
    choose: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'You rub your hands together fast. They feel warm.', q: 'Which energy makes them warm?', right: 'thermal energy', wrong: ['light energy', 'sound energy'], g: 'rub' },
        { s: 'A guitar string moves back and forth very fast.', q: 'Which energy do you hear?', right: 'sound energy', wrong: ['light energy', 'thermal energy'], g: 'guitar' },
        { s: 'The Sun shines on a garden.', q: 'Which two kinds of energy does it give?', right: 'light and thermal', wrong: ['sound and mechanical', 'sound and light'], g: 'sun' },
        { s: 'The wind turns the blades of a windmill.', q: 'Which energy do the moving blades have?', right: 'mechanical energy', wrong: ['sound energy', 'light energy'], g: 'wind' },
        { s: 'A toaster makes bread brown and crispy.', q: 'Which energy does it use on the bread?', right: 'thermal energy', wrong: ['sound energy', 'mechanical energy'], g: 'toast' },
        { s: 'A firefly blinks in the dark.', q: 'Which energy lets you see it?', right: 'light energy', wrong: ['sound energy', 'thermal energy'], g: 'firefly' },
      ],
    },
    write: {
      frames: [
        { prompt: 'Write about energy at home. Name two things and the kind of energy each one gives.', accept: 'two home objects with a fitting kind of energy (lamp: light; radio: sound; oven: thermal; fan: mechanical)' },
        { prompt: 'Write about energy in your kitchen at home. Name two things and the kind of energy each one gives.', accept: 'two kitchen things with a fitting kind (oven or stove: thermal; ceiling light: light; timer beep: sound; mixer or fan: mechanical)' },
      ],
    },
  },

  'G3-921': {
    subject: 'science',
    lines: 'SCI.3.6.D demonstrate that materials can be combined based on their physical properties to create or modify objects such as building a tower or adding clay to sand to make a stronger brick and justify the selection of materials based on their physical properties.',
    teach: 'Give groups blocks, paper, tape, clay, sand and straws. Ask: “Which materials will you combine to build the tallest tower that stands? Why that material for the base?” Then make a sand brick with and without clay and compare.',
    note: 'Materials are combined because of their properties: heavy, wide blocks make a steady base; tape joins; clay binds sand grains so a dried brick is stronger; folded paper is stiffer than flat paper.',
    plan: { 1: ['learn', 'choose:2', 'choose3:1'], 2: ['choose:1', 'choose3:1', 'match:3'], 3: ['choose:2', 'match:2', 'write'] },
    learn: { title: 'Combining materials', lines: ['We choose materials for their properties.', 'Combining materials can make something stronger or better.', 'Clay mixed with sand makes a stronger brick.'] },
    choose: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'You build a tower that must not tip over.', q: 'Which material is best for the base?', right: 'heavy wooden blocks', wrong: ['cotton balls', 'paper tissues'], g: 'tower' },
        { s: 'You make a toy boat that must float.', q: 'Which material is best for the body of the boat?', right: 'foam', wrong: ['a rock', 'a block of iron'], g: 'boat' },
        { s: 'You build a bridge out of paper.', q: 'What makes the paper stronger?', right: 'folding it into a zigzag', wrong: ['getting it soaking wet', 'cutting holes all over it'], g: 'bridge' },
        { s: 'You make a raincoat for a toy.', q: 'Which material is best?', right: 'plastic wrap', wrong: ['a paper towel', 'tissue paper'], g: 'rain' },
        { s: 'You make a pot for a plant that must hold water.', q: 'Which material is best?', right: 'baked clay', wrong: ['paper', 'cloth'], g: 'pot' },
      ],
    },
    // combining materials (3.6.D): a closed item on levels 1 and 2 — review TX3
    choose3: {
      lead: 'Read about combining materials. Check the best answer.',
      items: [
        { s: 'Sand alone crumbles when it dries.', q: 'What can you mix in to make a stronger brick?', right: 'clay', wrong: ['more dry sand', 'water only'], g: 'brick' },
        { s: 'You join two cardboard walls of a tower.', q: 'Which material holds them together best?', right: 'strong tape', wrong: ['water', 'sand'], g: 'join' },
        { s: 'People mix straw into mud to make adobe bricks.', q: 'Why add the straw?', right: 'It holds the mud together.', wrong: ['It makes the mud wetter.', 'It makes the brick melt.'], g: 'adobe' },
      ],
    },
    match: {
      lead: 'Circle the best use for each material.',
      items: [
        ['Rubber bends and grips the ground.', 'the soles of shoes', null, ['a rain boot']],
        ['Glass is clear.', 'a window', null],
        ['Steel is strong and hard.', 'a bridge frame', null, ['a bookshelf']],
        ['Wool is soft and warm.', 'a winter hat', null, ['a bath towel']],
        ['Plastic is waterproof.', 'a rain boot', null, ['the soles of shoes', 'a window']],
        ['Cotton is soft and soaks up water.', 'a bath towel', null, ['a winter hat']],
        ['Wood is strong and easy to cut.', 'a bookshelf', null, ['a bridge frame']],
      ],
    },
    write: {
      frames: [
        { prompt: 'Plan a tower of your own. Which materials will you combine, and why?', accept: 'two or more materials with a reason from their properties (heavy blocks for a steady base, tape to join, light straws for the top)', rows: 3 },
        { prompt: 'Plan a tower that stays up in the wind. Which materials will you combine for the base, the walls and the top?', accept: 'a heavy, wide base (blocks, a clay or sand-and-clay brick), joined walls (tape, cardboard), a light top (straws, paper), each with a property reason', rows: 3 },
      ],
    },
  },

  'G3-922': {
    subject: 'science',
    lines: 'SCI.3.10.B investigate and explain how soils such as sand and clay are formed by weathering of rock and by decomposition of plant and animal remains. SCI.3.10.C model and describe rapid changes in Earth’s surface such as volcanic eruptions, earthquakes, and landslides.',
    teach: 'Shake rocks in a jar of water and look at the bits that come off. Look at old leaves turning dark in soil. Then compare: which changes to Earth take many years, and which happen in minutes or hours?',
    note: 'Sand and clay form when rock is weathered by water, ice, wind and roots; dead plants and animals decompose and add to soil. Volcanic eruptions, earthquakes and landslides change the surface quickly.',
    plan: { 1: ['learn', 'sort:6'], 2: ['sort:4', 'choose:2'], 3: ['sort:3', 'choose:1', 'order'] },
    learn: { title: 'Changes to Earth', lines: ['Weathering breaks rock into tiny pieces very slowly.', 'Dead plants and animals break down and add to the soil.', 'Volcanoes, earthquakes and landslides change the land fast.'] },
    sort: {
      cols: ['slow change', 'fast change'], chips: true,
      lead: 'Read each card. Circle “slow change” or “fast change.”',
      cards: [
        ['A river carves a canyon deeper.', 0, null], ['Tree roots crack a big rock.', 0, null], ['Dead leaves break down into soil.', 0, null],
        ['Ice in cracks breaks rock apart.', 0, null], ['Rain wears a mountain down.', 0, null], ['Wind blows sand against a rock and wears it down.', 0, null],
        ['A volcano erupts and covers the land with lava.', 1, null], ['An earthquake cracks the ground.', 1, null], ['A landslide carries rocks down a hill.', 1, null],
        ['Mud slides down a hillside after a heavy storm.', 1, null], ['Ash from a volcano buries a forest.', 1, null], ['A hillside falls onto a road.', 1, null],
      ],
    },
    choose: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'Sand is part of the soil on a beach.', q: 'Where did the sand come from?', right: 'rocks broken into tiny pieces', wrong: ['tiny seeds that grew', 'water that turned hard'], g: 'sand' },
        { s: 'Clay is a soil made of very tiny bits.', q: 'How did clay form?', right: 'Rock wore down into tiny bits.', wrong: ['Plants grew into clay.', 'Rain turned into clay.'], g: 'clay' },
        { s: 'Dark, rich soil has bits of old leaves in it.', q: 'What made these bits?', right: 'Dead plants broke down.', wrong: ['Rocks grew bigger.', 'The Sun made new leaves.'], g: 'humus' },
        { s: 'Worms and fungi live in an old log on the forest floor.', q: 'What do they help the log become?', right: 'soil', wrong: ['a new tree trunk', 'solid rock'], g: 'log' },
        { s: 'Water freezes in a crack in a rock and pushes the crack wider.', q: 'What is this called?', right: 'weathering', wrong: ['an earthquake', 'a landslide'], g: 'icecrack' },
      ],
    },
    order: {
      lists: [
        { head: 'How does a rock become soil?', steps: ['A big rock sits on a hill.', 'Rain and ice crack the rock.', 'The pieces break into sand and clay.', 'Dead plants mix with the bits to make soil.'] },
        { head: 'How does a fallen leaf become part of the soil?', steps: ['A leaf falls to the ground.', 'Worms and fungi break the leaf down.', 'The leaf turns into tiny dark bits.', 'The bits mix with sand and clay as soil.'] },
      ],
    },
  },

  'G3-923': {
    subject: 'science',
    lines: 'SCI.3.11.A explore and explain how humans use natural resources such as in construction, in agriculture, in transportation, and to make products. SCI.3.11.B explain why the conservation of natural resources is important. SCI.3.11.C identify ways to conserve natural resources through reducing, reusing, or recycling.',
    teach: 'List natural resources in the classroom: wood in desks, sand in the window glass, cotton in clothes, oil in plastic. Ask: “What would happen if we ran out?” Then plan ways the class can reduce, reuse and recycle.',
    note: 'Resources are used in building, farming, transportation and products. Conserving them keeps enough for the future and protects living things. Reduce = use less; reuse = use again; recycle = make into something new.',
    plan: { 1: ['learn', 'choose:3'], 2: ['choose:1', 'choose2:1', 'sort:4'], 3: ['choose2:2', 'sort:3', 'write'] },
    learn: { title: 'Natural resources', lines: ['People use water, soil, rocks, trees and oil.', 'We build with them, grow food, travel and make products.', 'We conserve them so there is enough later.'] },
    choose: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'Trees are cut and sawed into boards.', q: 'How do people use the boards?', right: 'to build houses', wrong: ['to make glass windows', 'to make fuel for cars'], g: 'wood' },
        { s: 'Farmers plant seeds in rich soil.', q: 'What is the soil used for?', right: 'to grow food', wrong: ['to make cars run', 'to make glass'], g: 'soil' },
        { s: 'Oil is pumped from deep underground.', q: 'What is one way people use it?', right: 'to make fuel for cars', wrong: ['to grow vegetables', 'to make wool sweaters'], g: 'oil' },
        { s: 'Sand is melted at a very high heat.', q: 'What do people make from it?', right: 'glass', wrong: ['paper', 'cotton'], g: 'sand' },
        { s: 'Rock is crushed and mixed with cement and water.', q: 'What do people build with it?', right: 'roads and sidewalks', wrong: ['clothes and blankets', 'books and paper'], g: 'rock' },
        { s: 'Cotton plants grow on farms in Texas.', q: 'What do people make from cotton?', right: 'T-shirts', wrong: ['bricks', 'windows'], g: 'cotton' },
      ],
    },
    choose2: {
      lead: 'Read each question about conserving. Check the best answer.',
      items: [
        { s: 'Many towns get their water from a river or a lake.', q: 'Why is it important to conserve water?', right: 'Fresh water can run short.', wrong: ['There is always too much.', 'People do not need it.'], g: 'why' },
        { s: 'People cut down many trees in a forest.', q: 'Why should they plant new trees?', right: 'so there are trees in the future', wrong: ['so the forest gets smaller', 'so animals lose their homes'], g: 'why2' },
        { s: 'Oil takes millions of years to form deep underground.', q: 'Why should people use less oil?', right: 'It cannot be replaced quickly.', wrong: ['It forms again in one day.', 'There is no oil left at all.'], g: 'oil2' },
        { s: 'A town recycles its glass bottles.', q: 'How does this help conserve resources?', right: 'Less new sand is needed for glass.', wrong: ['More sand must be dug up.', 'The bottles turn into water.'], g: 'glass2' },
      ],
    },
    sort: {
      cols: ['reduce', 'reuse', 'recycle'], chips: true,
      lead: 'Read each card. Circle “reduce,” “reuse” or “recycle.”',
      cards: [
        ['Turn off the water while you brush your teeth.', 0, null], ['Print only the pages you need.', 0, null], ['Turn off the lights when you leave a room.', 0, null], ['Take a shorter shower.', 0, null],
        ['Use an old glass jar to hold pencils.', 1, null], ['Give your old jacket to a younger cousin.', 1, null], ['Wash and refill your water bottle.', 1, null], ['Use an old box as a toy chest.', 1, null],
        ['Put soda cans in the recycling bin.', 2, null], ['Take old newspapers to the recycling center.', 2, null], ['Put a plastic milk jug in the recycling bin.', 2, null], ['Put glass bottles in the recycling bin.', 2, null],
      ],
    },
    write: {
      frames: [
        { prompt: 'Why should we conserve natural resources? Write two sentences.', accept: 'resources can run out or take a long time to replace; people, plants and animals need them later; less waste and pollution' },
        { prompt: 'Why should your school save paper and electricity? Write two sentences.', accept: 'paper comes from trees and electricity often from coal, oil or gas; using less saves resources for the future and makes less waste or pollution' },
      ],
    },
  },

  'G3-924': {
    subject: 'science',
    lines: 'SCI.3.12.A explain how temperature and precipitation affect animal growth and behavior through migration and hibernation and plant responses through dormancy.',
    teach: 'Talk about what happens in winter: some birds fly south, some animals sleep in dens, many trees drop their leaves. Ask: “What about the weather causes this? Cold? Less rain? Less food?”',
    note: 'Migration: animals travel to warmer places or to food (geese, monarch butterflies, gray whales). Hibernation: a deep sleep through cold months (bats, groundhogs; bears in a deep winter sleep). Dormancy: plants rest and stop growing until conditions improve (trees in winter, seeds in dry soil).',
    plan: { 1: ['learn', 'sort:6'], 2: ['sort:3', 'choose:3'], 3: ['sort:2', 'choose:2', 'write'] },
    learn: { title: 'Getting through hard seasons', lines: ['Migration: some animals travel to warmer places.', 'Hibernation: some animals sleep deeply through the cold.', 'Dormancy: some plants rest and stop growing until it gets warm or rains.'] },
    sort: {
      cols: ['migration', 'hibernation', 'dormancy'], chips: true,
      lead: 'Read each card. Circle “migration,” “hibernation” or “dormancy.”',
      cards: [
        ['Monarch butterflies fly to Mexico in the fall.', 0, null], ['Canada geese fly south when it gets cold.', 0, null], ['Gray whales swim to warm water in winter.', 0, null], ['Hummingbirds fly to Central America for the winter.', 0, null],
        ['A bat hangs in a cave and sleeps through the winter.', 1, null], ['A groundhog sleeps in its burrow all winter.', 1, null], ['A bear sleeps in its den for most of the winter.', 1, null], ['A chipmunk sleeps in its burrow through the cold months.', 1, null],
        ['A maple tree drops its leaves and stops growing in winter.', 2, null], ['Tulip bulbs rest under the ground until spring.', 2, null], ['A pecan tree loses its leaves and rests in winter.', 2, null], ['Seeds wait in dry soil until rain comes.', 2, null],
      ],
    },
    choose: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'The days get colder, and food gets hard to find.', q: 'What do many Canada geese do?', right: 'fly to warmer places', wrong: ['dig a burrow and sleep', 'drop their feathers and rest'], g: 'geese' },
        { s: 'Snow covers the ground, and there are no insects to eat.', q: 'What does a bat do?', right: 'hibernates in a cave', wrong: ['grows new leaves', 'lays eggs in the snow'], g: 'bat' },
        { s: 'Cold weather comes, and the days get shorter.', q: 'What does an apple tree do?', right: 'drops its leaves and rests', wrong: ['flies to a warm place', 'grows faster than ever'], g: 'tree' },
        { s: 'It does not rain for many months in the desert.', q: 'What do many desert seeds do?', right: 'stay dormant until it rains', wrong: ['grow very fast', 'blow away to the sea'], g: 'seed' },
        { s: 'Spring comes, and the weather warms up.', q: 'What does a groundhog do?', right: 'wakes up and leaves its burrow', wrong: ['starts to hibernate', 'flies south for the summer'], g: 'spring' },
        { s: 'The weather is warm, and there is plenty of food.', q: 'How does this help young animals?', right: 'They grow fast and strong.', wrong: ['They stop growing.', 'They hibernate right away.'], g: 'grow' },
      ],
    },
    write: {
      frames: [
        { prompt: 'Write about an animal in winter. Does it migrate or hibernate? What about the weather causes it?', accept: 'a named animal with the right behavior, linked to cold weather or little food' },
        { prompt: 'A bat or a Canada goose: what does it do in winter? What weather causes it?', accept: 'a bat hibernates (cold, no insects to eat); a goose migrates to warmer places (cold, little food)' },
      ],
    },
  },

  'G3-925': {
    subject: 'science',
    lines: 'SCI.3.12.B identify and describe the flow of energy in a food chain and predict how changes in a food chain such as removal of frogs from a pond or bees from a field affect the ecosystem.',
    teach: 'Draw a pond food chain on the board with arrows from the food to the eater, starting with the Sun. Ask: “Where does the energy go? What would happen to the insects if all the frogs were gone? What would happen to the herons?”',
    note: 'Energy flows from the Sun to plants (producers) to the animals that eat them (consumers); arrows point from the food to the eater. Removing one living thing changes the others: fewer frogs means more insects and less food for herons; fewer bees means fewer flowers make seeds.',
    plan: { 1: ['learn', 'order', 'choose:1'], 2: ['order', 'choose:2'], 3: ['order', 'draw'] },
    learn: { title: 'Energy in a food chain', lines: ['The Sun gives energy to plants.', 'Animals get energy by eating plants or other animals.', 'Arrows show where the energy goes.'] },
    order: {
      lists: [
        { head: 'Put the pond food chain in order. Start with the Sun.', steps: ['the Sun', 'water plants', 'an insect', 'a frog', 'a heron'], what: 'parts of the food chain' },
        { head: 'Put the meadow food chain in order. Start with the Sun.', steps: ['the Sun', 'grass', 'a grasshopper', 'a frog', 'a hawk'], what: 'parts of the food chain' },
        { head: 'Put the field food chain in order. Start with the Sun.', steps: ['the Sun', 'clover', 'a rabbit', 'a coyote'], what: 'parts of the food chain' },
      ],
    },
    choose: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'In a food chain, a rabbit eats clover.', q: 'Where does the clover get its energy?', right: 'from the Sun', wrong: ['from the rabbit', 'from the coyote'], g: 'clover' },
        { s: 'A snake eats a mouse. Then a hawk eats the snake.', q: 'Where did the mouse’s energy go?', right: 'to the snake, then the hawk', wrong: ['back up to the Sun', 'into the grass, then the hawk'], g: 'hawk' },
        { s: 'All the frogs are removed from a pond.', q: 'What will most likely happen to the insects?', right: 'There will be more insects.', wrong: ['There will be fewer insects.', 'The insects will eat the frogs.'], g: 'frog' },
        { s: 'The bees disappear from a field of flowers.', q: 'What will most likely happen?', right: 'Fewer flowers make seeds.', wrong: ['More flowers make seeds.', 'The flowers grow taller.'], g: 'bee' },
        { s: 'Herons eat frogs. All the frogs are removed from the pond.', q: 'What will most likely happen to the herons?', right: 'They will have less food.', wrong: ['They will have more food.', 'They will start to eat grass.'], g: 'frog' },
        { s: 'Hawks eat mice in a field. The hawks leave the field.', q: 'What will most likely happen?', right: 'There will be more mice.', wrong: ['There will be fewer mice.', 'The mice will eat the grass less.'], g: 'hawkgone' },
        { s: 'In a food chain, arrows point from the food to the eater.', q: 'What do the arrows show?', right: 'which way energy moves', wrong: ['which animal is the biggest', 'where the animals sleep'], g: 'arrow' },
      ],
    },
    draw: {
      frames: [
        { prompt: 'Draw a pond food chain with arrows. Start with the Sun. Then write what would happen if the frogs were removed.', accept: 'Sun → water plants or algae → insect → frog → heron (or similar), arrows from food to eater; more insects and less food for herons', h: 170 },
        { prompt: 'Draw a food chain with flowers and bees. Write what would happen if the bees were gone.', accept: 'Sun → flowers → bee (→ bird), arrows from food to eater; fewer flowers make seeds, less food for animals', h: 170 },
      ],
    },
  },

  'G3-926': {
    subject: 'science',
    lines: 'SCI.3.10.A compare and describe day-to-day weather in different locations at the same time, including air temperature, wind direction, and precipitation.',
    teach: 'Look at a weather map of Texas for today. Compare the temperature, wind direction and precipitation in four cities at the same time. Ask: “Why might El Paso and Houston have different weather today?”',
    note: 'Wind direction is named for where the wind comes from: a north wind blows from the north. Precipitation is water falling from clouds: rain, sleet, hail or snow. Different places can have different weather at the same time.',
    plan: { 1: ['learn', 'weather'], 2: ['weather'], 3: ['weather'] },
    learn: { title: 'Weather words', lines: ['Air temperature tells how hot or cold the air is.', 'Wind direction tells where the wind comes from.', 'Precipitation is rain, sleet, hail or snow.'] },
    weather: {
      lead: 'Read the weather table. Circle the answers.',
      days: [
        { title: 'One morning in January', wet: 'rain', cities: [{ n: 'Amarillo', t: [36, 44] }, { n: 'Dallas', t: [45, 53] }, { n: 'Houston', t: [54, 62] }, { n: 'El Paso', t: [42, 50] }, { n: 'Brownsville', t: [62, 70] }, { n: 'Austin', t: [48, 56] }] },
        { title: 'One afternoon in April', wet: 'thunderstorms', cities: [{ n: 'Lubbock', t: [62, 70] }, { n: 'Dallas', t: [70, 78] }, { n: 'Houston', t: [76, 84] }, { n: 'El Paso', t: [74, 82] }, { n: 'Corpus Christi', t: [78, 86] }, { n: 'San Antonio', t: [75, 83] }] },
        { title: 'One morning in October', wet: 'rain showers', cities: [{ n: 'Amarillo', t: [48, 56] }, { n: 'Fort Worth', t: [58, 66] }, { n: 'Houston', t: [66, 74] }, { n: 'El Paso', t: [55, 63] }, { n: 'Brownsville', t: [72, 80] }, { n: 'Waco', t: [60, 68] }] },
      ],
      lv: {
        1: { asks: ['warmest', 'coldest', 'wet'] },
        2: { asks: ['warmest', 'wind', 'sym', 'diff'] },
        3: { asks: ['coldest', 'wind', 'diff'], write: true },
      },
    },
  },
};

