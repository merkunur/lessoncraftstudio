/**
 * tx3-g2.js — Grade 2 of the English Texas batch TX3 (G2-840 … G2-860): math TEKS 111.4 and science TEKS 112.4.
 * The child reads. Facts are teacher-confirmable; the numbers of the math parts come from the seed (curr-en-tx3.js
 * computes every key).
 */
'use strict';
const PEOPLE = [{ n: 'Maya', p: 'She' }, { n: 'Leo', p: 'He' }, { n: 'Ana', p: 'She' }, { n: 'Ben', p: 'He' }, { n: 'Mia', p: 'She' }, { n: 'Sam', p: 'He' }, { n: 'Rosa', p: 'She' }, { n: 'Eli', p: 'He' }];
module.exports = {
  'G2-840': {
    subject: 'math',
    lines: '2.2.C generate a number that is greater than or less than a given whole number up to 1,200. 2.2.E locate the position of a given whole number on an open number line.',
    teach: 'Name a number greater and a number less than a given number, and tell how you know by place value. Then find numbers on an open number line: look at the two ends and the middle.',
    note: 'On an open number line only the ends are labeled. Find the middle first; a number near an end sits near that end. Any whole number greater (or less) than the given one is right for the child’s own numbers.',
    plan: { 1: ['glt', 'nline'], 2: ['glt', 'nline'], 3: ['glt', 'nline'] },
    glt: {
      lead: 'Read each question. Circle the number.',
      lv: {
        1: { n: 3, lead: 'Circle a number that is greater or less.' },
        2: { n: 3, own: true, lead: 'Write your own number. Then write < or > to compare.' },
        3: { n: 4, own: true, lead: 'Write your own number. Then write < or > to compare.' },
      },
    },
    nline: {
      lead: 'Look at the open number line. Circle the answers.',
      lv: {
        1: { n: 3, lines: [[0, 100, 10], [100, 200, 10], [0, 200, 10]] },
        2: { n: 3, lines: [[0, 1000, 100], [200, 700, 50], [0, 500, 50]] },
        3: { n: 3, value: true, lines: [[400, 1200, 100], [0, 1000, 50], [600, 1100, 50]] },
      },
    },
  },

  'G2-841': {
    subject: 'math',
    lines: '2.3.B explain that the more fractional parts used to make a whole, the smaller the part; and the fewer the fractional parts, the larger the part.',
    teach: 'Fold same-size paper strips into halves, fourths and eighths (and thirds). Ask: “Which strip has the biggest parts? Why?” The child compares one shaded part of strips of the same length.',
    note: 'The same whole cut into more equal parts has smaller parts: one half is larger than one fourth, one fourth is larger than one eighth.',
    plan: { 1: ['learn', 'parts'], 2: ['parts'], 3: ['parts'] },
    learn: { title: 'More parts, smaller parts', lines: ['The strips are the same length.', 'Cut into 2 equal parts: each part is one half.', 'Cut into 8 equal parts: each part is much smaller.'] },
    parts: {
      lead: 'Each strip is the same whole. One part of each strip is shaded. Circle the answers.',
      // Grade 2 Texas fractions are halves, fourths and eighths (2.3.A)
      dens: [2, 4, 8],
      wholes: ['pizza', 'sandwich', 'pie', 'paper strip', 'granola bar', 'cake'],
      lv: {
        1: { strips: 3 },
        2: { strips: 4, dens: [2, 3, 4, 8], order: true },
        3: { strips: 3, words: 2 },
      },
    },
  },

  'G2-842': {
    subject: 'math',
    lines: '2.4.C solve one-step and multi-step word problems involving addition and subtraction within 1,000 using a variety of strategies based on place value, including algorithms. 2.4.D generate and solve problem situations for a given mathematical number sentence involving addition and subtraction of whole numbers within 1,000.',
    teach: 'Read each problem. Ask: “What do we know? What do we need to find? Is it one step or two?” The child shows the work in the box and writes the answer.',
    note: 'Any correct strategy is fine: place value, an open number line, or the algorithm. For the child’s own story, check that it uses the numbers and the action of the number sentence.',
    plan: { 1: ['wp'], 2: ['wp'], 3: ['wp'] },
    wp: {
      lead: 'Solve each problem. Show your work.',
      templates: [
        { form: 'add', t: '{a} people went to the fair on Friday. {b} people went on Saturday. How many people went in all?', unit: 'people' },
        { form: 'add', t: 'The library has {a} picture books and {b} chapter books. How many books is that?', unit: 'books' },
        { form: 'add', t: 'A farm stand sold {a} peaches in June and {b} peaches in July. How many peaches did it sell?', unit: 'peaches' },
        { form: 'sub', t: 'A farmer picked {a} apples. She sold {b} of them. How many apples are left?', unit: 'apples' },
        { form: 'sub', t: 'The school has {a} students. {b} of them are at recess. How many are not at recess?', unit: 'students' },
        { form: 'sub', t: 'A tall tree is {a} inches tall. A small tree is {b} inches tall. How much taller is the tall tree?', unit: 'inches' },
        { form: 'sub2', t: 'A baker made {a} cookies. She sold {b} in the morning and {c} in the afternoon. How many cookies are left?', unit: 'cookies' },
        { form: 'sub2', t: 'A theater has {a} seats. Kids sit in {b} seats and grown-ups sit in {c} seats. How many seats are empty?', unit: 'seats' },
        { form: 'addsub', t: 'Ana had {a} beads. She bought {b} more. Then she used {c} to make bracelets. How many beads does she have now?', unit: 'beads' },
        { form: 'addsub', t: 'A store had {a} pencils. It got {b} more. Then it sold {c}. How many pencils does it have now?', unit: 'pencils' },
        { form: 'add3', t: 'Three classes collected cans: {a}, {b} and {c}. How many cans did they collect in all?', unit: 'cans' },
      ],
      lv: {
        1: { forms: ['add', 'sub', 'sub'] },
        2: { forms: ['add3', 'sub2', 'addsub'], lead: 'Solve each problem. Some take two steps. Show your work.' },
        3: { forms: ['sub2', 'addsub'], own: 1, lead: 'Solve the two-step problems. Then write your own story problem.' },
      },
    },
  },

  'G2-843': {
    subject: 'math',
    lines: '2.7.C represent and solve addition and subtraction word problems where unknowns may be any one of the terms in the problem.',
    teach: 'Read each story and find the part that is missing: the start, the change or the result. Use the bar model: the whole bar is the total, the two pieces are the parts. Then choose the equation and solve it.',
    note: 'The ? in the bar model is the missing number. Join stories: part + part = whole. Separate stories: whole − part = part.',
    plan: { 1: ['learn', 'unknown'], 2: ['unknown'], 3: ['unknown'] },
    learn: { title: 'The missing number', lines: ['The bar shows the whole and its two parts.'] },
    unknown: {
      lead: 'Read each story. Use the bar model. Circle the equation and solve.',
      people: PEOPLE,
      things: ['stickers', 'marbles', 'shells', 'cards', 'beads', 'stamps'],
      lv: {
        1: { n: 3, forms: ['join-result', 'join-change', 'sep-result', 'sep-change'], bar: true },
        2: { n: 3, forms: ['join-change', 'join-start', 'sep-change', 'sep-start'], bar: true },
        3: { n: 3, forms: ['join-result', 'join-change', 'join-start', 'sep-result', 'sep-change', 'sep-start'], bar: false, lead: 'Read each story. Draw a bar model. Circle the equation and solve.' },
      },
    },
  },

  'G2-844': {
    subject: 'math',
    lines: '2.8.A create two-dimensional shapes based on given attributes, including number of sides and vertices.',
    teach: 'Give clues: “I have 5 sides and 5 vertices.” The children find or draw the shape. On the page the child finds shapes from clues and draws shapes on dot paper.',
    note: 'Any closed shape with the right number of straight sides and vertices is right, in any size or turn.',
    plan: { 1: ['learn', 'shapes'], 2: ['shapes'], 3: ['shapes', 'choose:2'] },
    learn: { title: 'Sides and vertices', lines: ['A side is a straight line. A vertex is a corner where two sides meet.', 'A pentagon has 5 sides and 5 vertices.', 'An octagon has 8 sides and 8 vertices.'], pic: 'art:pentagon' },
    shapes: {
      lead: 'Find the shape for each clue and circle it. Then draw on the dot paper.',
      lv: {
        1: { clue: 3, set: ['triangle', 'rectangle', 'pentagon', 'hexagon', 'octagon'], draw: 1 },
        2: { clue: 3, set: ['triangle', 'rhombus', 'pentagon', 'hexagon', 'octagon'], draw: 2, dotH: 130 },
        3: { clue: 2, set: ['triangle', 'rectangle', 'pentagon', 'hexagon', 'octagon'], draw: 2, dotH: 110 },
      },
      draws: [
        [{ prompt: 'Draw a shape with 5 sides and 5 vertices.', accept: 'any closed shape with 5 straight sides (a pentagon)' }, { prompt: 'Draw a shape with 4 sides that is not a square.', accept: 'any closed 4-sided shape that is not a square (a rectangle, rhombus, trapezoid or other)' }],
        [{ prompt: 'Draw a shape with 6 vertices.', accept: 'any closed shape with 6 straight sides and 6 vertices (a hexagon)' }, { prompt: 'Draw a shape with 3 sides of different lengths.', accept: 'any triangle whose sides are not all the same length' }],
        [{ prompt: 'Draw a shape with 4 equal sides and no square corners.', accept: 'a rhombus that is not a square' }, { prompt: 'Draw a shape with 8 sides.', accept: 'any closed shape with 8 straight sides (an octagon)' }],
      ],
    },
    choose: {
      lead: 'Read each clue. Circle the answer.',
      items: [
        { s: 'A shape has 4 sides and 4 square corners. Two sides are longer than the others.', q: 'What is it?', right: 'a rectangle', wrong: ['a square', 'a rhombus'] },
        { s: 'A shape has 6 vertices.', q: 'How many sides does it have?', right: '6', wrong: ['5', '8'] },
        { s: 'A shape has 3 vertices.', q: 'What is it?', right: 'a triangle', wrong: ['a square', 'a pentagon'] },
        { s: 'A shape has 8 sides.', q: 'What is it?', right: 'an octagon', wrong: ['a hexagon', 'a pentagon'] },
        { s: 'A shape has 5 sides.', q: 'How many vertices does it have?', right: '5', wrong: ['4', '6'] },
        { s: 'A shape has 4 equal sides and 4 square corners.', q: 'What is it?', right: 'a square', wrong: ['a rectangle with 2 long sides', 'a triangle'] },
      ],
    },
  },

  'G2-845': {
    subject: 'math',
    lines: '2.8.D compose two-dimensional shapes and three-dimensional solids with given properties or attributes. 2.8.E decompose two-dimensional shapes such as cutting out a square from a rectangle, dividing a shape in half, or partitioning a rectangle into identical triangles and identify the resulting geometric parts.',
    teach: 'Use pattern blocks and paper shapes. Put shapes together to make new shapes, and cut shapes apart along a line. The child names the big shape that small shapes make, and the shapes a dashed line cuts a shape into.',
    note: 'Two squares side by side make a rectangle. Six triangles, three rhombuses or two trapezoids make a hexagon. A rectangle cut on a diagonal makes 2 triangles.',
    plan: { 1: ['learn', 'shapes'], 2: ['shapes'], 3: ['shapes', 'choose:2'] },
    learn: { title: 'Put together and cut apart', lines: ['Small shapes can be put together to make a bigger shape.', 'A shape can be cut into smaller shapes.', 'Count the new shapes and name them.'], pic: 'art:hexagon' },
    shapes: {
      lead: 'Look at each shape. Circle the answer.',
      lv: {
        1: { whole: 4 },
        2: { whole: 2, cut: 3 },
        3: { whole: 1, cut: 2 },
      },
    },
    choose: {
      lead: 'Read each question. Circle the solid.',
      items: [
        { s: 'You put two cubes side by side.', q: 'What solid do they make?', right: 'a rectangular prism', wrong: ['a cylinder', 'a cone'] },
        { s: 'You stack ten coins.', q: 'What solid does the stack look like?', right: 'a cylinder', wrong: ['a cube', 'a sphere'] },
        { s: 'You put 8 small cubes together in two layers of 4.', q: 'What solid do they make?', right: 'a bigger cube', wrong: ['a cone', 'a sphere'] },
        { s: 'You build a solid with 6 square faces.', q: 'What solid is it?', right: 'a cube', wrong: ['a cylinder', 'a cone'] },
        { s: 'You stack six number cubes in a tower.', q: 'What solid does it look like?', right: 'a rectangular prism', wrong: ['a cylinder', 'a sphere'] },
      ],
    },
  },

  'G2-846': {
    subject: 'math',
    lines: '2.9.A find the length of objects using concrete models for standard units of length. 2.9.B describe the inverse relationship between the size of the unit and the number of units needed to equal the length of an object.',
    teach: 'Measure real things with inch tiles and foot rulers, centimeter cubes and 10-centimeter rods. Ask: “Why do we need more centimeters than rods?” On the page the child counts the units, and counts on when a row is only started.',
    note: '12 inches = 1 foot; a base-ten rod is 10 centimeters long. When the small units cover only one big unit, the child counts on by 12s or 10s. The smaller the unit, the more of it is needed.',
    plan: { 1: ['learn', 'msr'], 2: ['msr'], 3: ['msr'] },
    learn: { title: 'Standard units', lines: ['12 inches make 1 foot.', 'A base-ten rod is 10 centimeters long.', 'The smaller the unit, the more units you need.'] },
    msr: {
      lead: 'Count the units. Write the length.',
      why: [
        { s: 'A table is 3 feet long. It is 36 inches long. Why is the number of inches greater?', right: 'An inch is shorter than a foot.', wrong: ['An inch is longer than a foot.', 'The table got longer after it was measured.'] },
        { s: 'Leo measured a rope. It was 5 rods long and 50 centimeters long. Why are the numbers different?', right: 'A rod is longer, so he needs fewer rods.', wrong: ['A rod is shorter, so he needs fewer rods.', 'He measured two different ropes that day.'] },
        { s: 'Rosa will measure her book. Which unit will she need the most of?', right: 'centimeters', wrong: ['inches', 'feet'] },
      ],
      lv: {
        1: { n: 3, pairs: ['inch', 'cm'], px: { inch: 34, cm: 13.4 }, maxW: 520, maxK: 9, lead: 'Count the units. Write the length.' },
        2: { n: 2, pairs: ['cm/rod', 'inch/foot'], start: true, ask: 'more', px: { 'cm/rod': 5.5, 'inch/foot': 14 }, maxW: 520, maxK: 5, lead: 'The small units are only started. Count on. Then circle the unit it took more of.' },
        3: { n: 2, pairs: ['cm/rod', 'inch/foot'], start: true, ask: 'fewer', why: true, px: { 'cm/rod': 5.5, 'inch/foot': 14 }, maxW: 520, maxK: 5, lead: 'Count on. Then circle the unit it took fewer of.' },
      },
    },
  },

  'G2-847': {
    subject: 'math',
    lines: '2.10.D draw conclusions and make predictions from information in a graph.',
    teach: 'Read the title and the labels of the graph first. Ask: “What does the graph tell us? What do you think would happen if we asked again?” The child chooses the true sentences and makes a prediction.',
    note: 'A prediction is a best guess from the data: the choice far ahead is most likely to win again.',
    plan: { 1: ['graph'], 2: ['graph'], 3: ['graph'] },
    graph: {
      lead: 'Read the graph. Check the best answer to each question.',
      sets: [
        { title: 'Our Favorite Fruit', unit: 'students', icon: 'classroom/student', again: 'The class will vote again next week.', cats: [{ w: 'apples' }, { w: 'bananas' }, { w: 'grapes' }, { w: 'oranges' }, { w: 'pears' }] },
        { title: 'Our Favorite Season', unit: 'students', icon: 'classroom/student', again: 'Another second-grade class will vote too.', cats: [{ w: 'fall' }, { w: 'winter' }, { w: 'spring' }, { w: 'summer' }] },
        { title: 'Our Favorite Sport', unit: 'students', icon: 'classroom/student', again: 'The class will vote again next month.', cats: [{ w: 'soccer' }, { w: 'baseball' }, { w: 'basketball' }, { w: 'football' }, { w: 'tennis' }] },
        { title: 'Our Favorite Zoo Animal', unit: 'students', icon: 'classroom/student', again: 'The class will vote again next week.', cats: [{ w: 'lions' }, { w: 'monkeys' }, { w: 'giraffes' }, { w: 'elephants' }, { w: 'zebras' }] },
      ],
      lv: {
        1: { concl: 2 },
        2: { picto: true, concl: 2, more: true },
        3: { concl: 1, more: true, predict: true },
      },
    },
  },

  'G2-848': {
    subject: 'math',
    lines: '2.11.A calculate how money saved can accumulate into a larger amount over time. 2.11.C distinguish between a deposit and a withdrawal.',
    teach: 'Talk about saving a little every week. Ask: “How much will you have after 4 weeks?” Then talk about a bank account: a deposit puts money in, a withdrawal takes money out.',
    note: 'Saving the same amount each week adds up: $5 a week is $5, $10, $15, $20. A deposit makes the balance bigger; a withdrawal makes it smaller.',
    plan: { 1: ['learn', 'savings'], 2: ['savings'], 3: ['savings'] },
    learn: { title: 'Saving adds up', lines: ['Save the same amount every week: it grows.', 'A deposit puts money into a bank account.', 'A withdrawal takes money out.'], pic: 'accessories/wallet' },
    savings: {
      lead: 'Read each question. Fill in the boxes and circle the answers.',
      people: PEOPLE,
      goals: ['a soccer ball', 'a book', 'a kite', 'a puzzle', 'a toy truck'],
      deposits: ['Put in {x} from a birthday card.', 'Put in {x} earned by walking a dog.', 'Put in {x} saved from an allowance.'],
      withdrawals: ['Take out {x} to buy a book.', 'Take out {x} for a movie ticket.', 'Take out {x} to buy a gift.'],
      lv: {
        1: { per: [2, 3, 5], weeks: 6, given: 2, tables: 2, acts: 3 },
        2: { per: [4, 5, 6], weeks: 6, given: 1, goal: true, acts: 3 },
        3: { per: [5, 10], weeks: 5, given: 1, goal: true, acts: 3, balance: true },
      },
    },
  },

  'G2-849': {
    subject: 'math',
    lines: '2.11.B explain that saving is an alternative to spending. 2.11.D identify examples of borrowing and distinguish between responsible and irresponsible borrowing.',
    teach: 'Talk about choices: spend money now or save it for later. Then talk about borrowing: using something that belongs to someone else and giving it back. Ask: “What makes borrowing responsible?”',
    note: 'Responsible borrowing: ask first, take care of it, give it back on time, pay back money as promised.',
    plan: { 1: ['learn', 'sort:4', 'choose2:1'], 2: ['sort:4', 'choose:1', 'choose2:1'], 3: ['sort:3', 'choose2:2', 'write'] },
    learn: { title: 'Spend, save, borrow', lines: ['Spending: use money to buy something now.', 'Saving: keep money to use later.', 'Borrowing: use something and give it back.'] },
    sort: {
      cols: ['spending', 'saving'], chips: true,
      lead: 'Read each card. Circle “spending” or “saving.”',
      cards: [
        ['Buy a snack after school.', 0, null],
        ['Buy a ticket for a ride at the fair.', 0, null],
        ['Pay for a new box of crayons.', 0, null],
        ['Buy a game at the store today.', 0, null],
        ['Buy stickers with your allowance.', 0, null],
        ['Put $5 in a piggy bank for a bike.', 1, null],
        ['Keep your birthday money for a trip.', 1, null],
        ['Put money in a bank account every week.', 1, null],
        ['Wait and keep your money for a bigger toy.', 1, null],
        ['Put coins in a jar for a gift next month.', 1, null],
      ],
    },
    choose2: {
      lead: 'Read each question about borrowing. Check the best answer.',
      items: [
        { s: 'Ava borrows a book from the library.', q: 'What is responsible?', right: 'Return it on time and in good shape.', wrong: ['Keep it and never bring it back.', 'Draw pictures in it with markers at home.'], g: 'book' },
        { s: 'Leo borrows $2 from his sister for lunch.', q: 'Which is responsible borrowing?', right: 'He pays her back on Friday as he promised.', wrong: ['He forgets about it and never pays her back.', 'He asks for $2 more and never pays.'], g: 'money' },
        { s: 'Mia borrows her friend’s bike.', q: 'Which choice is irresponsible?', right: 'She leaves it out in the rain.', wrong: ['She asks her friend first.', 'She brings it back on time and says thank you.'], g: 'bike' },
        { s: 'Ben needs a pencil in math. Sam has an extra one.', q: 'Which one is borrowing?', right: 'Ben uses Sam’s pencil and gives it back after math.', wrong: ['Ben buys a new pencil to keep.', 'Sam gives Ben a pencil as a birthday gift.'], g: 'pencil' },
      ],
    },
    choose: {
      lead: 'Read each question about saving. Check the best answer.',
      items: [
        { s: 'Sam has $10 and sees a toy he does not need.', q: 'What can he do instead of spending it?', right: 'Save the money for later.', wrong: ['Borrow more money to buy it.', 'Spend all of it right now.'], g: 'save' },
        { s: 'Rosa wants a $20 game. She has $5.', q: 'What is a saving plan?', right: 'Put away money each week until she has $20.', wrong: ['Spend all of her $5 on candy and toys today.', 'Take the game without paying.'], g: 'plan' },
        { s: 'Eli gets $5 every week. He spends all of it on snacks.', q: 'What could he do instead?', right: 'Save some of it each week.', wrong: ['Spend more than $5 each week.', 'Borrow money for more snacks.'], g: 'eli' },
      ],
    },
    write: {
      frames: [
        { prompt: 'You borrow $3 from a friend. Write how and when you will pay it back.', accept: 'a plan to pay back all $3 by a set time (from allowance, saving, chores)', rows: 2 },
        { prompt: 'Write one thing you would save for instead of spending your money now. Why?', accept: 'any goal to save for and a reason', rows: 2 },
      ],
    },
  },

  'G2-850': {
    subject: 'science',
    lines: 'SCI.2.1.C identify, describe, and demonstrate safe practices during classroom and field investigations as outlined in Texas Education Agency-approved safety standards.',
    teach: 'Before testing materials, read each card together and act out the safe ways: goggles on, scissors pointing down, wave the air to smell, wipe up spills, wash hands.',
    note: 'Never taste or put materials in the mouth. Smell only by waving the air toward the nose.',
    plan: { 1: ['learn', 'sort:5'], 2: ['sort:4', 'choose:2'], 3: ['sort:3', 'choose:1', 'order'] },
    learn: { title: 'Safe material tests', lines: ['Wear goggles and keep materials away from your mouth.', 'Hold scissors pointing down.', 'Wipe up spills and wash your hands.'], pic: 'accessories/goggles' },
    sort: {
      cols: ['safe', 'not safe'], chips: true,
      lead: 'Read each card. Circle “safe” or “not safe.”',
      cards: [
        ['Wear goggles when you test how a material bends.', 0, null],
        ['Ask an adult before you use warm water.', 0, null],
        ['Wave the air toward your nose to smell a material.', 0, null],
        ['Clean up spills right away.', 0, null],
        ['Carry scissors pointing down.', 0, null],
        ['Wash your hands after touching the materials.', 0, null],
        ['Taste the materials to test them.', 1, null],
        ['Run across the room with scissors.', 1, null],
        ['Mix materials without asking the teacher.', 1, null],
        ['Leave spilled water on the floor.', 1, null],
        ['Put a material in your mouth.', 1, null],
        ['Point the scissors at a friend.', 1, null],
      ],
    },
    choose: {
      lead: 'Read each question. Check the safe way.',
      items: [
        { s: 'You need to cut a piece of foil.', q: 'What is the safe way?', right: 'Cut away from your hand.', wrong: ['Cut toward the hand that holds the foil.', 'Run to the table first.'], g: 'cut' },
        { s: 'You want to know how a material smells.', q: 'What is the safe way?', right: 'Wave the air toward your nose.', wrong: ['Put your nose right on it and sniff hard.', 'Taste it to find out.'], g: 'smell' },
        { s: 'Water spills on the floor.', q: 'What is the safe way?', right: 'Tell the teacher and wipe it up.', wrong: ['Walk through it very fast to your seat.', 'Leave it there for later.'], g: 'spill' },
        { s: 'You test if a material breaks when you tap it.', q: 'What is the safe way?', right: 'Wear goggles in case pieces fly.', wrong: ['Hit it as hard as you can with a hammer.', 'Hold it close to your face.'], g: 'tap' },
        { s: 'You finish testing soil and sand.', q: 'What is the safe way?', right: 'Wash your hands.', wrong: ['Rub your eyes with your dusty hands.', 'Eat your snack.'], g: 'wash' },
      ],
    },
    order: {
      lists: [
        { head: 'How do you test which material soaks up water, safely?', steps: ['Put on your goggles before you start.', 'Put each material on a tray.', 'Drip water on each one with a dropper.', 'Wipe up spills and wash your hands.'] },
        { head: 'How do you test which material is the strongest, safely?', steps: ['Put on your goggles before you start.', 'Hang a cup from each material.', 'Add pennies to the cup one at a time.', 'Put the materials away and wash your hands.'] },
      ],
    },
  },

  'G2-851': {
    subject: 'science',
    lines: 'SCI.2.4.A explain how science or an innovation can help others.',
    teach: 'Look at everyday inventions and the materials they are made of. Ask: “What problem does it solve? Which property of the material helps?” The child chooses and matches how inventions help people.',
    note: 'Inventions use the properties of materials: waterproof rain boots, thick oven mitts that hold back heat, hard helmets that protect, life jackets that float.',
    plan: { 1: ['learn', 'choose:3'], 2: ['match:5'], 3: ['match:3', 'write'] },
    learn: { title: 'Inventions solve problems', lines: ['People invent things to solve problems.', 'They choose materials with the right properties.', 'A raincoat is waterproof, so it keeps us dry.'], pic: 'weather/raincoat' },
    choose: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'A raincoat is made of a waterproof material.', q: 'How does it help?', right: 'It keeps people dry in the rain.', wrong: ['It keeps people cool in the sun.', 'It helps people swim fast.'], g: 'raincoat' },
        { s: 'Oven mitts are made of thick cloth.', q: 'How do they help?', right: 'They keep hands safe from heat.', wrong: ['They make the pan heavier.', 'They help food cook faster.'], g: 'mitts' },
        { s: 'A bike helmet has hard plastic and soft foam.', q: 'How does it help?', right: 'It protects the head in a fall.', wrong: ['It makes the bike go faster.', 'It keeps the rider’s hair dry.'], g: 'helmet' },
        { s: 'A life jacket is made of a material that floats.', q: 'How does it help?', right: 'It keeps people up in the water.', wrong: ['It keeps people warm in snow.', 'It helps people run fast.'], g: 'life' },
        { s: 'Glasses have clear lenses.', q: 'How do they help?', right: 'They help people see clearly.', wrong: ['They help people hear better.', 'They keep the eyes closed.'], g: 'glasses' },
        { s: 'A refrigerator keeps food cold.', q: 'How does it help?', right: 'Food stays fresh longer.', wrong: ['Food cooks faster.', 'Food gets bigger.'], g: 'fridge' },
      ],
    },
    match: {
      // no pictures here: the picture would show the answer
      lead: 'Circle the invention that solves each problem.',
      items: [
        ['Hands get hot from a pan.', 'oven mitts', null],
        ['Feet get wet in puddles.', 'rain boots', null],
        ['It is hard to see birds far away.', 'binoculars', null],
        ['Food spoils when it is warm.', 'a refrigerator', null],
        ['People get wet in the rain.', 'an umbrella', null],
        ['Eyes need protection in a test.', 'goggles', null],
        ['A person with a fever needs to know how hot they are.', 'a thermometer', null],
      ],
    },
    write: {
      frames: [
        { prompt: 'Pick an invention you use every day. Write the problem it solves and how its material helps.', accept: 'any invention, a problem it solves, and a property of its material', rows: 2 },
        { prompt: 'Invent something to help a friend. Write what it does and what material you would use. Why?', accept: 'any invented object, what it does, and a material whose property fits the job', rows: 2 },
      ],
    },
  },

  'G2-852': {
    subject: 'science',
    lines: 'SCI.2.11.A distinguish between natural and manmade resources.',
    teach: 'Bring a rock, a piece of wood, cotton, a plastic cup, glass and paper. Ask: “Did this come from nature, or did people make it?” The child sorts natural and human-made (manmade) resources and names what human-made things are made from.',
    note: 'Natural resources come from nature (water, rocks, sand, wood, cotton, wool). Human-made (manmade, the TEKS word) resources are made by people from natural ones: glass from sand, paper from trees, plastic from oil, bricks from clay.',
    plan: { 1: ['learn', 'sort:6'], 2: ['sort:4', 'choose:3'], 3: ['sort:4', 'choose:2', 'write'] },
    learn: { title: 'Natural or human-made', lines: ['Natural resources come from nature.', 'Human-made (manmade) things are made by people from natural resources.', 'Ask: did it come from nature, or did people make it?'] },
    sort: {
      cols: ['natural', 'human-made'], chips: true,
      lead: 'Read each card. Circle “natural” or “human-made.”',
      cards: [
        ['water in a lake', 0, null],
        ['a rock', 0, null],
        ['wood from a tree', 0, null],
        ['cotton from a plant', 0, null],
        ['wool from a sheep', 0, null],
        ['sand on a beach', 0, null],
        ['plastic', 1, null],
        ['glass', 1, null],
        ['paper', 1, null],
        ['a brick', 1, null],
        ['steel', 1, null],
        ['cardboard', 1, null],
      ],
    },
    choose: {
      lead: 'Read each question. Circle the natural resource it is made from.',
      items: [
        { s: 'Paper is human-made.', q: 'What is it made from?', right: 'trees', wrong: ['rocks', 'sand'], g: 'paper' },
        { s: 'A glass jar is human-made.', q: 'What is it made from?', right: 'sand', wrong: ['trees', 'wool'], g: 'glass' },
        { s: 'Plastic is human-made.', q: 'What is it made from?', right: 'oil', wrong: ['wool', 'trees'], g: 'plastic' },
        { s: 'A brick is human-made.', q: 'What is it made from?', right: 'clay', wrong: ['wool', 'oil'], g: 'brick' },
        { s: 'Yarn for a warm sweater is human-made.', q: 'What can it be made from?', right: 'wool', wrong: ['sand', 'clay'], g: 'yarn' },
        { s: 'A T-shirt is human-made.', q: 'What can it be made from?', right: 'cotton', wrong: ['sand', 'clay'], g: 'shirt' },
      ],
    },
    write: {
      frames: [
        { prompt: 'Write one natural resource and one human-made resource you used today.', accept: 'one natural resource (water, wood, cotton) and one human-made resource (plastic, paper, glass)', rows: 2 },
        { prompt: 'Name a human-made thing in your classroom. Write what natural resource it is made from.', accept: 'a human-made object and a natural resource it comes from (paper from trees, glass from sand)', rows: 2 },
      ],
    },
  },

  'G2-853': {
    subject: 'science',
    lines: 'SCI.2.2.A identify basic advantages and limitations of models such as their size, properties, and materials.',
    teach: 'Build a landform in a tray of sand or clay: a mountain, a valley, a river. Ask: “What can this model show? What can it not show?” The child chooses the strengths and limits of land and water models.',
    note: 'Models of landforms are small, so we can see a whole mountain or river at once; their limits: not the real size, not real rock or water, and often flat (maps) or missing details.',
    plan: { 1: ['learn', 'choose:3'], 2: ['choose:4'], 3: ['choose:3', 'draw'] },
    learn: { title: 'Models of land and water', lines: ['A model shows the shape of a landform.', 'It is small, so you can see all of it at once.', 'It is not made of real rock and water.'], pic: 'art:landform-model' },
    choose: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'A clay model of a mountain sits on a table.', q: 'What can the model show?', right: 'the shape of the mountain', wrong: ['how cold the top is', 'the real height of the mountain'], g: 'mountain' },
        { s: 'A sand model has a river between two hills.', q: 'What is an advantage of the model?', right: 'You can see the whole river at once.', wrong: ['You can swim and fish in the model river.', 'It is as big as the real river.'], g: 'river' },
        { s: 'A map of Texas is a model.', q: 'What is a limit of the map?', right: 'It is flat and does not show how tall hills are.', wrong: ['It shows where Houston, Dallas and the other big cities are.', 'It fits on one page of paper.'], g: 'map' },
        { s: 'A model volcano is made of clay.', q: 'What is a limit of the model?', right: 'It is not made of real rock.', wrong: ['It shows the volcano’s shape.', 'It is easy to carry.'], g: 'volcano' },
        { s: 'A foam model of a canyon fits on a desk.', q: 'What is an advantage of the model?', right: 'You can study it up close in class.', wrong: ['It is as deep as the real canyon.', 'It has a real river with real water in it.'], g: 'canyon' },
        { s: 'A globe shows oceans and land.', q: 'What is a limit of a globe?', right: 'It does not show every hill and valley.', wrong: ['It is round like the real Earth.', 'It shows where all the oceans and continents are.'], g: 'globe' },
        { s: 'A model island is painted blue all around.', q: 'What does the blue stand for?', right: 'water', wrong: ['sky', 'grass'], g: 'island' },
      ],
    },
    draw: {
      frames: [
        { prompt: 'Draw a model of a mountain, a valley or a river. Write one thing your model cannot show.', accept: 'a landform model and one true limit (real size, real rock or water, real temperature)', h: 170 },
        { prompt: 'Draw a model of an island. Write one thing your model cannot show.', accept: 'an island (land with water all around) and one true limit (real size, real sand and water, real animals)', h: 170 },
      ],
    },
  },

  'G2-854': {
    subject: 'science',
    lines: 'SCI.2.3.C listen actively to others’ explanations to identify important evidence and engage respectfully in scientific discussion.',
    teach: 'After heating and cooling tests, each child makes a claim and gives evidence. The others listen for the evidence and answer respectfully. The child chooses the best evidence for each claim and the respectful answer.',
    note: 'Evidence is something observed or measured in the test: the butter got soft, the water froze, the thermometer went down.',
    plan: { 1: ['learn', 'choose:3'], 2: ['choose:2', 'choose2:2'], 3: ['choose:1', 'choose2:1', 'talk'] },
    learn: { title: 'Claims and evidence', lines: ['A claim is what you think is true.', 'Evidence is what you saw or measured.', 'Listen to a friend’s evidence before you answer.'] },
    choose: {
      lead: 'Read each claim. Check the best evidence.',
      items: [
        { s: 'Ana claims: “Heat makes butter melt.”', q: 'What is the best evidence?', right: 'The butter in the sun turned soft and runny.', wrong: ['Ana spreads butter on her toast every single morning.', 'The butter came in a yellow paper box.'], g: 'butter' },
        { s: 'Leo claims: “Cooling turns water into ice.”', q: 'What is the best evidence?', right: 'Water in the freezer was solid the next day.', wrong: ['Leo likes to put lots of ice cubes in his cold drink.', 'The ice cube tray is made of blue plastic.'], g: 'ice' },
        { s: 'Mia claims: “Chocolate melts in a warm hand.”', q: 'What is the best evidence?', right: 'The chocolate in her hand got soft and sticky.', wrong: ['Mia likes to eat a piece of chocolate after her lunch.', 'The chocolate bar came in a shiny wrapper.'], g: 'choc' },
        { s: 'Sam claims: “Ice melts faster in the sun than in the shade.”', q: 'What is the best evidence?', right: 'The ice in the sun melted first.', wrong: ['The sun was very bright that day.', 'Sam put both ice cubes on plates.'], g: 'sun' },
        { s: 'Ben claims: “Crayons melt when they get hot.”', q: 'What is the best evidence?', right: 'The crayons in a hot car got soft.', wrong: ['Ben has a big box of sixty-four new crayons.', 'The crayons come in many colors.'], g: 'crayon' },
        { s: 'Rosa claims: “Warm water cools down if you leave it out.”', q: 'What is the best evidence?', right: 'The thermometer showed it got cooler.', wrong: ['Rosa poured the warm water into a big blue cup.', 'Rosa drank some of the water.'], g: 'water' },
      ],
    },
    choose2: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'Your friend claims ice melts faster in a metal pan. You think a plastic one is faster.', q: 'What is a respectful thing to say?', right: '“I think something different because …”', wrong: ['“You are wrong, and my idea is better.”', '“That idea is silly. Let’s stop talking.”'], g: 'differ' },
        { s: 'A friend is sharing a test result.', q: 'What should you do?', right: 'Look at your friend and listen.', wrong: ['Talk to someone else at your table.', 'Start cleaning up your own test.'], g: 'listen' },
        { s: 'A friend says: “Heat makes chocolate melt.”', q: 'Which question asks for evidence?', right: '“What did you see in your test?”', wrong: ['“Do you like chocolate more than candy?”', '“Can I have some of your chocolate?”'], g: 'ask' },
        { s: 'You agree with a friend’s claim.', q: 'What can you say?', right: '“I agree because I saw …”', wrong: ['“Whatever. Can we be done now?”', '“I did not listen to your idea.”'], g: 'agree' },
      ],
    },
    talk: {
      cards: [
        { title: 'Talk with a partner: does heat change butter, ice or chocolate?', starters: ['My claim is …', 'My evidence is …', 'I agree because …', 'I think something different because …'], note: 'Write your partner’s claim and one piece of evidence.', rows: 2, accept: 'a claim about heating or cooling and one observation that supports it' },
        { title: 'Talk with a partner: what happens to water when it cools?', starters: ['My claim is …', 'I saw that …', 'How do you know?', 'Can you tell me more?'], note: 'Write your partner’s claim and one piece of evidence.', rows: 2, accept: 'a claim about cooling water (it gets colder, it can freeze) and one observation that supports it' },
      ],
    },
  },

  'G2-855': {
    subject: 'science',
    lines: 'SCI.2.4.B identify scientists and engineers such as Alexander Graham Bell, Marie Daly, Mario Molina, and Jane Goodall and explore what different scientists and engineers do.',
    teach: 'Read the box about four scientists. Talk about what each one studied or invented. The child chooses the scientist for each sentence.',
    note: 'Alexander Graham Bell invented the telephone. Marie Daly was a chemist who studied how food affects the heart. Mario Molina was a chemist who showed that some gases harm the air layer that protects Earth. Jane Goodall studied chimpanzees in their habitat for many years.',
    plan: { 1: ['learn', 'choose:3'], 2: ['learn', 'choose:4'], 3: ['learn', 'choose:2', 'write'] },
    learn: { title: 'Four scientists', lines: ['Alexander Graham Bell invented the telephone.', 'Marie Daly was a chemist. She studied how food affects the heart.', 'Mario Molina was a chemist. He showed that some gases harm the air around Earth.', 'Jane Goodall studied chimpanzees in the wild for many years.'] },
    choose: {
      lead: 'Read each sentence. Circle the scientist.',
      items: [
        { s: 'This scientist invented the telephone.', q: 'Who is it?', right: 'Alexander Graham Bell', wrong: ['Mario Molina', 'Jane Goodall'], g: 'bell' },
        { s: 'This scientist studied chimpanzees in the wild for many years.', q: 'Who is it?', right: 'Jane Goodall', wrong: ['Marie Daly', 'Mario Molina'], g: 'goodall' },
        { s: 'This chemist studied how food affects the heart.', q: 'Who is it?', right: 'Marie Daly', wrong: ['Jane Goodall', 'Alexander Graham Bell'], g: 'daly' },
        { s: 'This chemist showed that some gases harm the air around Earth.', q: 'Who is it?', right: 'Mario Molina', wrong: ['Alexander Graham Bell', 'Marie Daly'], g: 'molina' },
        { s: 'This scientist watched chimpanzees use sticks as tools to get food.', q: 'Who is it?', right: 'Jane Goodall', wrong: ['Mario Molina', 'Marie Daly'], g: 'goodall' },
        { s: 'This inventor made a way for people to talk from far away.', q: 'Who is it?', right: 'Alexander Graham Bell', wrong: ['Jane Goodall', 'Mario Molina'], g: 'bell' },
      ],
    },
    write: {
      frames: [
        { prompt: 'Jane Goodall studied animals in their habitat. Which animal would you study? Write why.', accept: 'any animal and a reason to study it in its habitat', rows: 2 },
        { prompt: 'Which of the four scientists would you like to meet? Write one question you would ask.', accept: 'one of the four scientists and any question about their work', rows: 2 },
      ],
    },
  },

  'G2-856': {
    subject: 'science',
    lines: 'SCI.2.12.B create and describe food chains identifying producers and consumers to demonstrate how animals depend on other living things.',
    teach: 'Sort pictures of plants and animals: plants make their own food from sunlight (producers); animals eat plants or other animals (consumers). Then build food chains that start with a producer.',
    note: 'Every food chain starts with a producer (a plant). Consumers depend on producers and on other consumers for food.',
    plan: { 1: ['learn', 'sort:6'], 2: ['sort:4', 'order'], 3: ['order', 'choose:1', 'draw'] },
    learn: { title: 'Producers and consumers', lines: ['A producer makes its own food from sunlight, like a plant.', 'A consumer eats plants or other animals.', 'A food chain starts with a producer.'] },
    sort: {
      cols: ['producer', 'consumer'], chips: true,
      lead: 'Read each card. Circle “producer” or “consumer.”',
      cards: [
        ['grass', 0, 'spring/grass'],
        ['an oak tree', 0, 'tree/oak'],
        ['a sunflower', 0, 'flowers/sunflower'],
        ['seaweed', 0, 'ocean life/seaweed'],
        ['corn', 0, 'vegetables/corn'],
        ['a rabbit', 1, 'animals/rabbit'],
        ['a fox', 1, 'animals/fox'],
        ['an owl', 1, 'forest creatures/owl'],
        ['a deer', 1, 'camping/deer'],
        ['a frog', 1, 'reptiles and Amphibians/frog'],
        ['a shark', 1, 'ocean life/shark'],
      ],
    },
    order: {
      lists: [
        { head: 'Start with the producer.', what: 'food chain', steps: ['The grass grows in the sun.', 'The grasshopper eats the grass.', 'The frog eats the grasshopper.'], pics: ['spring/grass', 'forest creatures/grasshopper', 'reptiles and Amphibians/frog'] },
        { head: 'Start with the producer.', what: 'food chain', steps: ['The seaweed grows in the ocean.', 'The fish eats the seaweed.', 'The seal eats the fish.'], pics: ['ocean life/seaweed', 'ocean life/fish', 'ocean life/seal'] },
      ],
    },
    choose: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'grass → grasshopper → bird', q: 'Which one is the producer?', right: 'the grass', wrong: ['the grasshopper', 'the bird'], g: 'prod' },
        { s: 'seaweed → fish → seal', q: 'Which ones are consumers?', right: 'the fish and the seal', wrong: ['the seaweed and the fish', 'only the seaweed'], g: 'cons' },
        { s: 'A plant uses sunlight to make its own food.', q: 'What is a plant called?', right: 'a producer', wrong: ['a consumer', 'a predator'], g: 'plant' },
        { s: 'A deer eats leaves.', q: 'What is the deer?', right: 'a consumer', wrong: ['a producer', 'a plant'], g: 'deer' },
        { s: 'acorn → squirrel → hawk', q: 'What would happen to the hawk if there were no squirrels?', right: 'It would have less food.', wrong: ['It would make its own food.', 'It would eat the acorns.'], g: 'hawk' },
      ],
    },
    draw: {
      frames: [
        { prompt: 'Draw a food chain with a producer and two consumers. Label each one.', accept: 'a plant labeled producer, then two animals labeled consumer, in eating order with arrows to the eater', h: 170 },
        { prompt: 'Draw an ocean food chain with a producer and two consumers. Label each one.', accept: 'an ocean plant (seaweed, algae) labeled producer, then two ocean animals labeled consumer, in eating order', h: 170 },
      ],
    },
  },

  'G2-857': {
    subject: 'science',
    lines: 'SCI.2.13.B record and compare how the structures and behaviors of animals help them find and take in food, water, and air.',
    teach: 'Look at pictures of animals. Ask: “Which body part helps it eat? Drink? Breathe?” Compare two animals. The child matches each body part to what it helps the animal get.',
    note: 'Structures: a duck’s flat bill, a giraffe’s long neck, fish gills, an elephant’s trunk, a frog’s sticky tongue, a whale’s blowhole. Behaviors: a squirrel stores nuts, a dolphin comes up to breathe.',
    plan: { 1: ['learn', 'choose:3'], 2: ['match:5'], 3: ['match:3', 'write'] },
    learn: { title: 'Body parts that help', lines: ['Animals have body parts that help them get food, water and air.', 'A giraffe’s long neck helps it reach leaves.', 'Fish breathe with gills.'], pic: 'animals/giraffe' },
    choose: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'A squirrel buries nuts in the fall.', q: 'How does this help it?', right: 'It has food to eat in winter.', wrong: ['It keeps its tail warm.', 'It makes the nuts grow bigger.'], g: 'squirrel' },
        { s: 'A camel can go many days without drinking.', q: 'How does this help it in the desert?', right: 'It can live where water is hard to find.', wrong: ['It can swim across rivers.', 'It can climb tall trees.'], g: 'camel' },
        { s: 'A woodpecker pecks holes in trees.', q: 'Why does it do this?', right: 'to find insects to eat', wrong: ['to drink rainwater', 'to keep warm at night'], g: 'wood' },
        { s: 'A dolphin swims up to the top of the water.', q: 'Why does it do this?', right: 'to breathe air', wrong: ['to find rocks', 'to dry off'], g: 'dolphin' },
        { s: 'A spider builds a web.', q: 'Why does it do this?', right: 'to catch insects to eat', wrong: ['to drink water', 'to breathe air'], g: 'spider' },
      ],
    },
    match: {
      lead: 'Check what each body part helps the animal do.',
      items: [
        ['A duck has a flat bill.', 'strain small bits of food from water', 'farm animals/duck'],
        ['A giraffe has a long neck.', 'reach leaves high in trees', 'animals/giraffe'],
        ['A fish has gills.', 'breathe under water', 'animals/fish'],
        ['A frog has a long, sticky tongue.', 'catch flies with its tongue', 'reptiles and Amphibians/frog'],
        ['A hummingbird has a long, thin beak.', 'drink nectar from flowers', 'birds 2/hummingbird'],
        ['A whale has a blowhole.', 'breathe air at the surface', 'animals/whale'],
        ['An eagle has sharp talons on its feet.', 'grip its prey with its feet', 'birds 2/eagle'],
      ],
    },
    write: {
      frames: [
        { prompt: 'Compare a duck and a giraffe. Write how each one’s body helps it get food.', accept: 'the duck’s flat bill gets food from the water; the giraffe’s long neck reaches high leaves', rows: 2 },
        { prompt: 'Compare a fish and a whale. Write how each one gets air.', accept: 'a fish breathes with gills under water; a whale comes up and breathes air through its blowhole', rows: 2 },
      ],
    },
  },

  'G2-858': {
    subject: 'science',
    lines: 'SCI.2.7.A explain how objects push on each other and may change shape when they touch or collide. SCI.2.7.B plan and conduct a descriptive investigation to demonstrate how the strength of a push and pull changes an object’s motion.',
    teach: 'Squeeze clay, bump toy cars, roll a ball into a wall. Ask: “What pushed on what? Did anything change shape?” Then test soft and hard pushes on a toy car and measure how far it goes.',
    note: 'When objects touch or collide, they push on each other; soft objects can change shape. A stronger push or pull changes an object’s motion more: it goes faster and farther.',
    plan: { 1: ['learn', 'choose:3'], 2: ['choose:2', 'order'], 3: ['choose:1', 'order', 'write'] },
    learn: { title: 'Pushes change things', lines: ['When objects bump, they push on each other.', 'A push can change an object’s shape.', 'A stronger push makes an object go faster and farther.'], pic: 'toys/ball' },
    choose: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'You squeeze a ball of clay.', q: 'What happens?', right: 'It changes shape.', wrong: ['It gets heavier.', 'It turns into water.'], g: 'clay' },
        { s: 'Two bumper cars bump into each other.', q: 'What happens?', right: 'They push each other and change direction.', wrong: ['They both get bigger.', 'They change color.'], g: 'bump' },
        { s: 'A soccer ball flies into the goal net.', q: 'What happens to the net?', right: 'It is pushed and bends out.', wrong: ['It pulls the ball back out.', 'It gets heavier.'], g: 'net' },
        { s: 'You push a toy car softly, then hard.', q: 'Which push makes it go farther?', right: 'the hard push', wrong: ['the soft push', 'both pushes the same'], g: 'car' },
        { s: 'You pull a wagon with a strong pull.', q: 'What happens?', right: 'It speeds up quickly.', wrong: ['It stops at once.', 'It goes backward.'], g: 'wagon' },
        { s: 'A bowling ball rolls into the pins.', q: 'What happens?', right: 'The pins are pushed and fall.', wrong: ['The pins push the ball back to you.', 'Nothing moves.'], g: 'pins' },
      ],
    },
    order: {
      lists: [
        { head: 'How do you test the strength of a push?', steps: ['Put the toy car at the start line.', 'Push it softly and measure how far it goes.', 'Push it harder and measure how far it goes.', 'Compare the two distances.'] },
        { head: 'How do you test how a push changes clay?', steps: ['Roll the clay into a ball.', 'Press it gently with one finger.', 'Press it harder with your whole hand.', 'Compare the two shapes.'] },
      ],
    },
    write: {
      frames: [
        { prompt: 'You pushed a toy car softly, then hard. Write what happened each time and why.', accept: 'the hard push made it go faster or farther than the soft push, because a stronger push changes motion more', rows: 2 },
        { prompt: 'You pulled a wagon gently, then strongly. Write what happened each time.', accept: 'the strong pull made it start faster or go farther than the gentle pull', rows: 2 },
      ],
    },
  },

  'G2-859': {
    subject: 'science',
    lines: 'SCI.2.8.B explain how different levels of sound are used in everyday life such as a whisper in a classroom or a fire alarm.',
    teach: 'Listen to sounds at different levels: a whisper, talking, a bell, a recorded siren. Ask: “Why is this sound quiet? Why is that one loud?” The child sorts the sounds and chooses why each level is used.',
    note: 'Quiet sounds are used when people need calm or should not be disturbed (a whisper, a lullaby). Loud sounds get attention and warn of danger (a fire alarm, a siren, a whistle).',
    plan: { 1: ['learn', 'sort:6'], 2: ['sort:4', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
    learn: { title: 'Quiet and loud', lines: ['We use quiet sounds so we do not bother others.', 'We use loud sounds to get attention.', 'A loud alarm warns people of danger.'] },
    sort: {
      cols: ['quiet sound', 'loud sound'], chips: true,
      lead: 'Read each card. Circle “quiet sound” or “loud sound.”',
      cards: [
        ['a whisper in class', 0, null],
        ['a cat purring', 0, null],
        ['leaves rustling', 0, null],
        ['a pencil writing', 0, null],
        ['a clock ticking', 0, null],
        ['a soft lullaby', 0, null],
        ['a fire alarm', 1, null],
        ['an ambulance siren', 1, null],
        ['a drum in a parade', 1, null],
        ['a car horn', 1, null],
        ['a clap of thunder', 1, null],
        ['a school bell', 1, null],
      ],
    },
    choose: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'A fire alarm is very loud.', q: 'Why?', right: 'so everyone hears it and gets out safely', wrong: ['so people can keep sleeping right through it', 'so it does not bother anyone'], g: 'fire' },
        { s: 'You whisper in the library.', q: 'Why?', right: 'so you do not bother others', wrong: ['so everyone can hear you', 'so the library books stay clean and dry'], g: 'library' },
        { s: 'An ambulance has a loud siren.', q: 'Why?', right: 'so cars move out of its way', wrong: ['so people inside the houses can fall asleep', 'so it can go slower'], g: 'siren' },
        { s: 'A parent or caregiver sings a soft lullaby.', q: 'Why?', right: 'to help a baby fall asleep', wrong: ['to wake the baby up', 'to call a dog from far away'], g: 'lullaby' },
        { s: 'A coach blows a loud whistle.', q: 'Why?', right: 'so players hear it across the field', wrong: ['so the players stay asleep', 'so nobody on the whole field can hear it'], g: 'whistle' },
      ],
    },
    write: {
      frames: [
        { prompt: 'Write about a loud sound that keeps people safe. Why does it need to be loud?', accept: 'any warning sound (fire alarm, siren, horn, tornado siren) and why loud helps (everyone hears it, gets attention)', rows: 2 },
        { prompt: 'Write about a time you use a quiet voice. Why do you use it?', accept: 'any quiet-voice situation (library, nap time, test) and why (not to bother others, to stay calm)', rows: 2 },
      ],
    },
  },

  'G2-860': {
    subject: 'science',
    lines: 'SCI.2.9.A describe the Sun as a star that provides light and heat and explain that the Moon reflects the Sun’s light. SCI.2.9.B observe objects in the sky using tools such as a telescope and compare how objects in the sky are more visible and can appear different with a tool than with an unaided eye.',
    teach: 'Talk about the Sun as our closest star. Shine a flashlight on a ball in a dark room to show how the Moon reflects light. Look at Moon pictures taken with and without a telescope. Never look at the Sun, with or without a tool.',
    note: 'The Sun is a star: it makes its own light and heat. The Moon makes no light; it reflects the Sun’s light. A telescope makes faraway things look bigger and shows faint stars and details we cannot see with our eyes.',
    plan: { 1: ['learn', 'choose:3'], 2: ['choose:2', 'sort:4'], 3: ['choose:2', 'sort:3', 'write'] },
    learn: { title: 'The Sun, the Moon, and telescopes', lines: ['The Sun is a star. It gives Earth light and heat.', 'The Moon does not make light. It reflects the Sun’s light.', 'A telescope makes faraway things look bigger.'], pic: 'space/telescope' },
    choose: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'The Sun is a star.', q: 'What does the Sun give Earth?', right: 'light and heat', wrong: ['rain and snow', 'wind and clouds'], g: 'sun' },
        { s: 'The Moon looks bright at night.', q: 'Why?', right: 'It reflects light from the Sun.', wrong: ['It makes its own light at night.', 'It is a small star on fire.'], g: 'moon' },
        { s: 'The Sun looks bigger than the other stars.', q: 'Why?', right: 'It is the closest star to Earth.', wrong: ['It is the only star in the sky.', 'It is closer to us than the Moon.'], g: 'close' },
        { s: 'You look at the Moon with a telescope.', q: 'What can you see better?', right: 'the craters on the Moon', wrong: ['people on the Moon', 'the Moon making light'], g: 'craters' },
        { s: 'A telescope makes faraway things look closer.', q: 'What does it help you see?', right: 'faint stars you cannot see with your eyes', wrong: ['the inside of a rock on the ground', 'sounds from planets in space'], g: 'faint' },
        { s: 'You want to look at the Sun.', q: 'What should you do?', right: 'Never look at it, not even with a telescope.', wrong: ['Look at it with a telescope.', 'Look at it with sunglasses for a long time.'], g: 'safe' },
      ],
    },
    sort: {
      cols: ['eyes are enough', 'need a telescope'], chips: true,
      lead: 'Read each card. Can you see it with just your eyes? Circle “eyes are enough” or “need a telescope.”',
      cards: [
        ['the full Moon', 0, null],
        ['a bright star', 0, null],
        ['clouds in the sky', 0, null],
        ['a rainbow', 0, null],
        ['the rings of Saturn', 1, null],
        ['the small moons of Jupiter', 1, null],
        ['tiny craters on the Moon', 1, null],
        ['very faint, faraway stars', 1, null],
      ],
    },
    write: {
      frames: [
        { prompt: 'Write how the Moon looks with your eyes and how it looks with a telescope.', accept: 'with eyes: a bright shape with gray patches; with a telescope: bigger, with craters and mountains', rows: 2 },
        { prompt: 'Write what a telescope helps people see and why that is useful.', accept: 'faraway or faint objects (stars, planets, craters) look bigger or brighter, so people can study them', rows: 2 },
      ],
    },
  },
};
