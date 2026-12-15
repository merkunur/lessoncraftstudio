'use strict';
/**
 * Teacher notes, English: the lessons of the Texas math and science batch TX3 (English E5 Texas C2, 2026-12-15; placed
 * by scripts/units/year/place-ready-e5.en.curriculum-tx3.js). One note per lesson: the 71 new page types K-820 to K-829,
 * G1-860 to G1-877, G2-840 to G2-860 and G3-905 to G3-926 (Level Set ycg; points added by
 * scripts/units/year/add-points-tx3.en.js; G1-862 joins 1:units-give-different-numbers, G3-909 3:multiply-in-steps,
 * G2-856 2:food-chains), plus the lesson of the published point 3:planets (G3-394, G3-395) that opens g3-earth-and-space. Every note was written from what the pages print (lcs-stage-d/stage-f/curr-en/tx-c2/tx3/
 * TEXT-DUMP.md, the fixed version), every number worked out. A note fits its sheet of the teacher guide: at most 1,900
 * letters, the routine included. Math notes name the strategy as Texas teachers name it; science routines are safe
 * (goggles for liquids and powders, no flame, no glass in children's hands) and their facts are ones a teacher can check.
 */
module.exports = {
  loc: 'en',
  points: {
    // ================================================================ Kindergarten
    'K:compare-numbers-to-20': {
      title: `Greater Than, Less Than, Equal To`,
      objective: `Children compare two written numbers up to 20 and say the comparison as a whole sentence: "9 is greater than 6," "6 is less than 9," "7 is equal to 7." They check with cubes or with the counting order: the number we say later when we count is greater.`,
      routine: `Give each pair two number cards and a pile of cubes. Each child builds a tower for one card; they stand the towers side by side and say the sentence together: "14 is greater than 11." They swap and say it the other way: "11 is less than 14." When the towers are the same height, they say "equal to."`,
      note: {
        mistake: `Children say "greater" for the number printed bigger, or think 19 is less than 9 because they look at the 1. Some say the sentence backwards when the pair is read from the other side (9 is less than 6).`,
        words: `Say: "Greater than means more. Less than means fewer. Equal to means the same." Ask: "Which number comes later when we count? So which is greater? How do you know?" On Greater Than, Less Than, Equal To, read the box, each card and each question aloud; children circle a number or the words.`,
        watch: `Level 1 compares numbers to 10, and each card asks for the greater or the less number: read the question word slowly, since the copies mix them. Level 2 compares numbers to 20 and the child circles "greater than" or "less than" to finish "18 is ____ 19." Level 3 adds "equal to" for pairs such as 12 and 12. For teen pairs like 11 and 14, both have one ten, so compare the ones. A child who is unsure builds cube towers or finds both numbers on a number path: the one farther along is greater.`,
      },
    },
    'K:explain-how-i-solved': {
      title: `Show How You Solved It`,
      objective: `Children solve adding and taking-away stories within 10 with counters on a ten-frame, write the number sentence and tell how they solved it: counted all, counted on, took away, counted back or used fingers. Explaining is the goal: any way that gives the right answer is right.`,
      routine: `Tell a story with real objects: "6 balls are in the bin. I put in 2 more." Children show it on their ten-frames. Three children show different ways: one counts all 8, one starts at 6 and counts on "7, 8," one holds up fingers. Write 6 + 2 = 8 and name each way. Repeat with a take-away story: "7 kites fly. 4 come down."`,
      note: {
        mistake: `Children count the first group again instead of counting on, and lose track. In take-away stories some add (7 and 4 make 11) because they hear two numbers. Many circle the way they think is "best," not the way they used.`,
        words: `Say: "Show it, solve it, tell how." Ask: "Did you count them all, or start at 6 and count on? Did you take some away or count back?" On Show How You Solved It, read each story and each choice aloud; children fill the ten-frame or draw dots, write the answer and circle how they solved it.`,
        watch: `Level 1 is adding stories with the sentence printed (6 + 2 = 8 balls, 7 + 2 = 9 ladybugs, 6 + 3 = 9 chicks): the child writes the answer and circles "I counted all," "I counted on" or "I used my fingers." Level 2 mixes in take-away stories: the child circles + or − first (7 − 4 = 3 kites still up, 6 + 4 = 10 balls), and the choices become "I took away" or "I counted back." Level 3 asks for the whole number sentence (4 + 3 = 7 apples, 8 − 3 = 5 ducks). The "How did you solve it?" circle has no wrong answer: it starts the talk. Praise counting on as the faster way.`,
      },
    },
    'K:faces-of-solids': {
      title: `Flat Shapes on Solid Shapes`,
      objective: `Children find the flat shapes on solid shapes: the face of a can, a drum or a jar stamps a circle, a box or a book stamps a rectangle, a block stamps a square. They name the flat shape a solid makes when it is pressed into paint or play dough.`,
      routine: `Set out a can, a cereal box, a block, a cone-shaped cup and trays of play dough (or washable paint and paper). Children press each solid into the dough, lift it and say what flat shape they see: "The can made a circle." Then they run a finger around the face that made it. Wash hands after paint.`,
      note: {
        mistake: `Children name the solid instead of the flat shape ("a can"), or call a rectangle a square because both have four corners. Some do not see that a box can stamp two different rectangles, a long one and a short one.`,
        words: `Say: "A solid shape has flat faces. When we stamp a face, we see a flat shape." Ask: "What flat shape did the can make? Which face of the box made this rectangle?" On Flat Shapes on Solid Shapes, read each question aloud; children circle triangle, circle, square or rectangle.`,
        watch: `Level 1 asks what a book, a drum, a package and a jar stamp, with a picture of each: the book and the package stamp rectangles, the drum and the jar circles. Level 2 adds solids drawn as shapes ("Stamp a flat face of this solid"), so the child must look at the face, not at the object. Level 3 adds spoken questions to find the thing that has the face you name. Keep the real solids on the table while children work: a child who is unsure turns one over and checks the face.`,
      },
    },
    'K:make-a-picture-graph': {
      title: `Make a Picture Graph`,
      objective: `Children count each kind of picture and make a picture graph: one dot or one small picture in a box for each thing, in the row of its kind. They read their graph to tell which has the most and which has the fewest, and on the hardest level how many more.`,
      routine: `First make a real-object graph: lay a two-row mat on the floor and let children place toy apples and strawberries one in each box. Count each row together and ask which is longer. Then each child puts a counter in a box for each fruit on a picture card, so the row on paper grows like the row on the mat.`,
      note: {
        mistake: `Children count a picture twice or skip one, and leave gaps between boxes, so a shorter row looks longer. Some draw the whole fruit in every box and run out of time: a dot is enough.`,
        words: `Say: "One thing, one box. Start at the first box and do not skip." Ask: "Which row is longest? So which fruit has the most? How many more pears than bananas?" On Make a Picture Graph, read the title and each question aloud; children draw dots and circle the answers.`,
        watch: `Level 1 graphs two fruits (apples and strawberries) and asks which has the most and the fewest. Level 2 graphs three fruits. Level 3 adds "How many more pears than bananas?": the child counts the extra boxes in the longer row. Children can cross out each picture as they count it, so none is counted twice. Check that every row starts at the first box: a graph compares fairly only when all rows start at the same line.`,
      },
    },
    'K:income-or-gift': {
      title: `Money From Work or a Gift`,
      objective: `Children tell two ways of getting money apart: income is money earned by doing a job (washing the car, raking leaves, walking a dog), a gift is money someone gives with no job in return (birthday money from an aunt or a grandparent).`,
      routine: `Act out short scenes with play money: one child rakes "leaves" with a toy rake and a neighbor pays $3; another opens a birthday card with $2 inside. After each scene the class holds up a card with a rake (income: I worked for it) or a bow (a gift). Ask every time: "Did they do a job for it?"`,
      note: {
        mistake: `Children call all money from a family member a gift, even when the child did a job for it (watering plants for an aunt is income). Some think income is only money grown-ups earn at work.`,
        words: `Say: "Income is money you earn by doing a job. A gift is money someone gives you. You do not do a job for it." Ask: "Did Mia do a job? So is it income or a gift?" On Money From Work or a Gift, read the box and each card aloud; children circle "income" or "gift."`,
        watch: `Level 1 has four cards: birthday money from an aunt and from Grandma (gift), and jobs for pay such as washing the car, watering plants, walking a dog or raking leaves (income). Level 2 has six cards, adding feeding a neighbor's cat for pay (income) and $2 from Nana for a treat or $1 from Auntie (gift). Level 3 sorts five cards, then the child draws a job they could do to earn money or, on the other copy, a way to get money as a gift. The test question is always "Was there a job?" Families differ in how children get money, if at all: never ask who gets money at home.`,
      },
    },
    'K:safe-scientists': {
      title: `Safe Scientists`,
      objective: `Children tell safe from unsafe ways to work in science and act out the safe ones: wear goggles to keep eyes safe, never taste what we test, wear gloves to dig in soil, walk in the science room, tell the teacher about a spill and wash hands when done.`,
      routine: `Before the next investigation, show goggles and gloves and put them on together. Read a card: if it is safe, children act it out (goggles on, pretend to wash hands, walk slowly); if not, they cross their arms and say "Not safe!" End with the class safety words: "Goggles on, hands away from the mouth, wash when done."`,
      note: {
        mistake: `Children think anything from nature is safe to taste or touch (a mushroom, a berry, a rock). Some think goggles are only for grown-ups, or only when something might explode.`,
        words: `Say: "Scientists keep safe. We wear goggles, we never taste what we test, and we wash our hands." Ask: "Is it safe to put a rock in your mouth? Why not? What do we do when something spills?" On Safe Scientists, read each card aloud; children circle the happy face for safe and the sad face for not safe.`,
        watch: `Level 1 has four cards: goggles and gloves are safe; a rock in the mouth and touching the hot plate are not (the other copy adds washing hands and eating a mushroom found outside). Level 2 adds telling the teacher about a spill and walking in the science room (safe). Level 3 adds running in the science room (not safe), then two picture questions: a hand lens to look at a bug, the sink to wash hands, goggles to keep eyes safe. Hot plates and anything sharp stay with grown-ups: children never handle them. Texas asks for safety goggles, and chemical splash goggles when liquids or powders are used; let every child try a pair on.`,
      },
    },
    'K:what-a-model-shows': {
      title: `What a Model Can Show`,
      objective: `Children learn that a model shows what a real thing looks like (its shape, its color) but is smaller or bigger and made of other materials, so it cannot do everything the real thing does: a globe can be held but has no real water, a paper sun gives no heat, a toy airplane cannot carry people.`,
      routine: `Bring models with their real things: a toy car and a picture of a real car, a plastic apple and a real apple, a globe. For each pair, children take turns saying one thing the model shows ("its shape") and one thing it cannot do ("you cannot eat it"). Then each child makes a small play-dough animal and says one thing the model shows and one thing it cannot do.`,
      note: {
        mistake: `Children think a model is "wrong" because it is not real, or that it can do what the real thing does (a toy airplane carries people). Many answer the opposite when a question says NOT.`,
        words: `Say: "A model shows what a real thing looks like. It is not the real thing." Ask: "What does the toy dinosaur show us? What can the paper sun NOT do? Why is a globe good?" On What a Model Can Show, read each question and every answer aloud; children check one answer.`,
        watch: `Level 1 asks what is good about the globe (you can hold it), what the toy dinosaur shows (its shape) and what the paper sun cannot do (give us heat). Level 2 asks four questions, adding the plastic apple (you cannot eat it), why the toy car is smaller (so it fits in a room), what the toy airplane cannot do (carry people) and what is good about a big model of an ant (you can see its legs well). Level 3 ends with a drawing of a model: the child tells what it can NOT do or, on the other copy, what it shows about the real thing. Stress the word NOT each time you read it.`,
      },
    },
    'K:good-science-listeners': {
      title: `Good Science Listeners`,
      objective: `Children practice listening in a science talk: look at the person talking, wait for a turn, never talk over a friend, and ask "How do you know?" They tell what a friend noticed: what the friend saw or did, which is the evidence.`,
      routine: `After a test the class has just done (balls rolling down ramps, things that sink or float), sit in a circle. One child tells what they saw: "The ball went farther from the high ramp." The others look at the speaker and wait. Then a listener repeats what the friend noticed and asks, "How do you know?" Pass a soft ball: only the child holding it talks. Do three rounds with different speakers.`,
      note: {
        mistake: `Children repeat their own idea instead of the friend's, or think good listening means only sitting still. Asked what a friend noticed, many give an opinion ("it was fun") instead of what the friend saw.`,
        words: `Say: "A good science listener looks, waits and asks: How do you know?" Ask: "What did your friend notice? How did she find out?" On Good Science Listeners, read each card and each friend's words aloud; children circle a face or check what the friend noticed.`,
        watch: `Level 1 has five cards: talking while a friend talks and playing with a pencil get the sad face; asking "How do you know?", waiting for a turn and looking at the speaker get the happy face. The other copy adds saying "I think something different" (happy face: disagreeing kindly is good listening) and laughing at a friend's idea (sad face). Level 2 adds walking away when a friend shares, then friends who tell what they noticed: the child checks what each friend saw (the plant grew from 2 cubes tall to 4; the ice in the sun turned to water). Level 3 adds the sinking rock and a partner talk with sentence starters. Model the respectful question yourself: "I heard you say the rock sank. How do you know?"`,
      },
    },
    'K:observe-rocks': {
      title: `Look Closely at Rocks`,
      objective: `Children observe rocks and describe them with four kinds of words: size (big, small), shape (round, flat, pointy), color (black, gray, white, pink) and texture (smooth, rough). On the hardest level they find the rock that fits two clues at once.`,
      routine: `Put a tray of rocks and a hand lens on each table, or take a rock walk on the playground. Each child picks a rock and describes it to a partner with the four questions: "Is it big or small? Round, flat or pointy? What color? Smooth or rough?" The partner finds the rock. Wash hands after handling rocks.`,
      note: {
        mistake: `Children call a shiny rock smooth without feeling it, or call a gray rock black. With two clues, many stop at the first and circle the first big rock they see.`,
        words: `Say: "Scientists look closely and use describing words." Ask: "Is your rock smooth or rough? How do you know? Which rock is big AND flat?" On Look Closely at Rocks, read each question aloud; children circle rock A, B or C.`,
        watch: `Level 1 compares two rocks for each question (black, big, rough, pink, small). Level 2 has three rocks to choose from and adds round and pointy. Level 3 gives two clues at once ("big and flat," "pointy and white," "white and smooth"): the child checks both before circling. On the page rough rocks have bumps drawn as dots and smooth rocks a shiny line: say so before children start. Rocks stay on the table: never in a mouth, never thrown.`,
      },
    },
    'K:inventions-and-scientists': {
      title: `Inventions That Help and Three Scientists`,
      objective: `Children tell how inventions help people (a telephone lets people talk far apart, a wheelchair helps a person who cannot walk get around, a telescope shows stars far away, a refrigerator keeps food cold) and meet three scientists: Isaac Newton studied how things move and fall, Mae Jemison is a doctor who flew into space, Ynes Mexia collected new plants for others to study.`,
      routine: `Set out real or pictured inventions (a phone, a thermometer, a flashlight, a lunch cooler). Each child picks one and finishes: "This helps people ..." Then act out each scientist: drop a ball and watch it fall (Newton), float slowly in a pretend spaceship (Jemison), collect fallen leaves on the playground to study (Mexia).`,
      note: {
        mistake: `Children circle the object they like best instead of the one that solves the problem (a swing for "helps a person who cannot walk"). They mix up the three scientists, especially Newton and Jemison.`,
        words: `Say: "An invention is something people made to solve a problem. Scientists find out how the world works." Ask: "Which helps people see stars far away? Who flew into space? Who collected new plants?" On Inventions That Help and Three Scientists, read the box and each question aloud; children circle a picture or a name.`,
        watch: `Level 1 has four questions with pictures: the telephone, the wheelchair, the telescope and the refrigerator are the inventions that help; a clock, a broom, a swing and a toaster are there to look at and reject. Level 2 adds the thermometer for a fever, then the scientists. Level 3 asks for the scientist that fits each sentence. Mae Jemison flew in 1992, the first African American woman in space; Ynes Mexia, a Mexican American botanist, began collecting plants in her fifties.`,
      },
    },
    // ================================================================ Grade 1
    '1:fact-strategies-to-20': {
      title: `Strategies for Facts to 20`,
      objective: `Children solve addition and subtraction facts to 20 and name the strategy a picture shows: make a ten (8 + 5 = 8 + 2 + 3 = 13), use a double (6 + 7 = 6 + 6 + 1 = 13), count on or count back with hops. On the hardest level they solve a fact their own way and draw it.`,
      routine: `Show 8 + 5 with counters on a double ten-frame: move 2 counters to fill the ten and say "10 and 3 is 13." Show 6 + 7 as two rows of cubes: 6 and 6 is 12, one more is 13. Then partners take fact cards, choose a strategy, show it with counters, a drawing or hops on a number line, and explain it to another pair.`,
      note: {
        mistake: `Children name the strategy they like instead of the one the picture shows, or count all on every fact. With make a ten some split the wrong number (8 + 5 as 8 + 3 + 2) and stop at 11.`,
        words: `Say: "There is more than one way to solve a fact. A good way uses what you know: 10, or a double." Ask: "How does the picture help? How many more make 10? Which double is close?" On Strategies for Facts to 20, read the box; children solve each fact and circle make a ten, use a double, count on or count back.`,
        watch: `Level 1 is addition: 13 + 1 = 14 (count on), 8 + 6 = 14 (make a ten: 8 + 2 + 4) and 7 + 8 = 15 (use a double: 7 + 7 + 1). Level 2 adds subtraction: 14 + 1 = 15 (count on), 9 − 1 = 8 (count back), 3 + 4 = 7 (a double, 3 + 3 + 1) and 7 + 5 = 12 (make a ten, 7 + 3 + 2). Level 3 mixes 13 − 1 = 12 and 15 − 2 = 13 with two facts the child solves and draws their own way (9 + 5 = 14, 9 + 7 = 16): any correct way is right. Counting on or back works best when one number is 1, 2 or 3.`,
      },
    },
    '1:stories-for-number-sentences': {
      title: `Stories for Number Sentences`,
      objective: `Children choose the story that fits a number sentence and write their own story for one: the story must use the same numbers and the same action (putting together or adding to for +, taking away for −). On the hardest level the missing number is in the middle: 14 − □ = 9.`,
      routine: `Write 8 + 3 = □ on the board and tell two stories: "Ben has 8 shells and finds 3 more" and "Ben has 8 shells and gives away 3." Children show thumbs up for the story that fits. Then partners pick a number sentence card, act out a story with cubes or classroom things, and the class says the number sentence back.`,
      note: {
        mistake: `Children pick a story with the right numbers and the wrong action (8 blocks, 4 fall off, for 8 + 4), or one with a number changed. In their own stories many forget to ask a question at the end.`,
        words: `Say: "A story fits when it has the same numbers and the same action." Ask: "Does this story put together or take away? Which numbers does it use? What question does it ask?" On Stories for Number Sentences, read each story aloud; children check the story that fits and write their own.`,
        watch: `Level 1 asks for the story that fits 18 − 5, 8 + 6 and 12 − 7: one wrong story has the wrong action, one a wrong number (read 7 pages instead of 5). Level 2 has two stories to choose, then a story for 20 − 3 = 17 that the child writes and solves. Level 3 asks for stories for 6 + 3 = 9 and for 14 − □ = 9, where the missing number is 5 ("A bag had 14 apples. We ate some. 9 are left. How many did we eat?"). Accept any story with the right numbers, action and question.`,
      },
    },
    '1:units-give-different-numbers': {
      title: `Measure With Two Units`,
      objective: `Children measure the same object twice, with a short unit (cubes) and a long unit (paper clips or craft sticks), lay the units end to end with no gaps, and explain why the numbers differ: the shorter the unit, the more of it you need.`,
      routine: `Give each pair a pencil box, connecting cubes and craft sticks. They measure the box with cubes, then with sticks, and write both numbers on a sticky note ("12 cubes, 3 sticks") for the board. Ask: "Did the box get longer? Why did we need more cubes?" Hold a cube against a stick to show which unit is longer.`,
      note: {
        mistake: `Children think the bigger number means a longer object, or that one of the two measurements is wrong. Many leave gaps or overlaps between units, or start away from the end of the object.`,
        words: `Say: "Same object, two units, two numbers. The shorter unit needs more." Ask: "Which unit is shorter? Which number is bigger? Why?" On Measure With Two Units, read the box and each question aloud; children count the units, write both lengths and circle the unit it took more (or fewer) of.`,
        watch: `Level 1 measures a crayon with cubes and paper clips and a ribbon with cubes and craft sticks and asks which unit it took more of: the cubes, the shorter unit, each time. Level 2 asks which it took fewer of (the craft sticks, the paper clips: the longer unit) and adds a question to check. Level 3 asks the child to write why: "Sticks are longer, so I needed fewer of them." Count the first row with the child: the drawn units lie end to end with no gaps, as a model of good measuring.`,
      },
    },
    '1:shapes-on-dot-paper': {
      title: `Shapes on Dot Paper`,
      objective: `Children find shapes by their sides (straight lines) and vertices (corners) and draw triangles, rectangles, squares, rhombuses, hexagons and circles on dot paper. They learn that a square is a special rectangle (four square corners) and a special rhombus (four equal sides).`,
      routine: `Give each child a geoboard and rubber bands (bands stay low on the board) or dot paper. Call a clue: "Make a shape with 3 sides and 3 vertices." Children build it, hold it up and count the sides aloud. Then: "Make a rectangle that is not a square." "Make a rhombus." Count how many different triangles the class made.`,
      note: {
        mistake: `Children think a turned square is a "diamond" and not a square, or that a rectangle must be long and thin. Some draw shapes with gaps at the corners or curved sides, or call any four-sided shape a square.`,
        words: `Say: "A side is a straight line. A vertex is a corner. Count them." Ask: "How many sides? How many vertices? Is a square a rectangle? Why?" On Shapes on Dot Paper, read the box and each question aloud; children circle shape names and draw on the dots.`,
        watch: `Level 1 asks for the shape with 3 sides (triangle), 6 sides (hexagon) and 4 sides and 4 vertices (the rectangle or square among the choices), then a rectangle that is not a square and a rhombus, or a square and a hexagon, on dot paper. Level 2 asks again by sides and vertices (a rhombus for 4 sides), adds questions about a hexagon, a triangle or why a square is a special rectangle, and asks for drawings. Level 3 adds the octagon (8 sides, 8 vertices) and a circle drawn freehand around one dot. Any closed drawing with the right number of straight sides is right, in any size or turn. Use the Texas words "vertex" and "vertices" every time.`,
      },
    },
    '1:spend-save-give': {
      title: `Spend, Save, or Give`,
      objective: `Children tell three things people do with money: spend it (buy something now), save it (keep it for later) or give it to help others. Giving can be money, things or time: a coat for a coat drive, $1 for the animal shelter, help for a family after a flood.`,
      routine: `Set out three jars labeled Spend, Save and Give. Read a card ("Buy a ball at the toy store," "Keep $1 each week for a big toy," "Give your old coat to a coat drive") and a child drops a paper coin into the right jar. Then the class lists ways to give time instead of money: read to a younger child, help clean the park.`,
      note: {
        mistake: `Children think giving means only money, or that saving is the same as spending because both use money. Some call putting coins in a donation box spending because the money leaves.`,
        words: `Say: "Spend means buy now. Save means keep for later. Give means help others." Ask: "Who does this help? Is it for now or for later?" On Spend, Save, or Give, read the box and each card aloud with the class; children circle "spend," "save" or "give."`,
        watch: `Level 1 has six cards: a movie ticket and a ball are spend; birthday money kept and $1 a week for a big toy are save; the coat drive and $1 for the animal shelter are give. Level 2 has four cards (a snack at the fair, coins in a box to help a sick child), then a way to give when a family lost their home in a flood and a way to help a class food drive. Level 3 asks about the animal shelter and the flood, then plans $10 for spending, saving and giving: any plan whose parts add up to $10 is right. Giving is a family choice: never ask what a family gives or how much money a child has.`,
      },
    },
    '1:quick-looks': {
      title: `Quick Looks`,
      objective: `Children tell how many at a quick look, without counting one by one, by seeing the structure: a full row is 5, a full ten-frame is 10, so "5 and 3 is 8." On the hardest level they also tell how many more make 10 or 20.`,
      routine: `Make dot cards on ten-frames and dice. Show a card for two seconds, then cover it. Children write the number on a whiteboard and hold it up. Ask two children: "How did you see it?" ("A full row and 3 more.") Repeat with a double ten-frame: "10 and 6 is 16." Then partners play: one shows a card, the other says how many.`,
      note: {
        mistake: `Children try to count each dot in the two seconds and get lost, or see a full row and still count it by ones. On a double ten-frame some count the full frame instead of saying 10.`,
        words: `Say: "Look fast. Do not count one by one. Look for 5 and look for 10." Ask: "How many? How did you see it? How many more make 10?" On Quick Looks, cover the page and show one picture at a time; children write how many and circle how they saw it.`,
        watch: `Level 1 shows ten-frames and dot pictures: 10 seen as 5 and 5, 5 as 4 and 1, 7 as 5 and 2, 4 as 2 and 2. Level 2 adds dice and a double ten-frame: 18 as 10 and 8, 9 as 4 and 5. Level 3 asks how many more make 10 or 20 (15 needs 5 more to make 20, 12 needs 8, 6 needs 4 to make 10, 7 needs 3). Show each picture for about two seconds, then let the child write. A child who still counts by ones needs more quick looks at a full row of 5.`,
      },
    },
    '1:count-on-back-to-120': {
      title: `Count On and Count Back to 120`,
      objective: `Children count on and count back from any number up to 120 and fill the missing numbers of a counting strip, reading its arrow for the direction. They watch the new ten (29, 30, 31; 41, 40, 39) and keep going past 100: 99, 100, 101 ... 120.`,
      routine: `Stand in a circle with the 120 chart in view. Give a start and a direction: "Count on from 97." Each child says the next number in turn: 98, 99, 100, 101. Clap at each new ten. Then "Count back from 104" around the circle. End with two children pointing to the first and the last number on the chart.`,
      note: {
        mistake: `Children say "29, 20" at a new ten, or count back from 41 as "40, 49." After 100 many write 1001 for 101 or 10010 for 110.`,
        words: `Say: "Count on goes up. Count back goes down. Watch for the new ten." Ask: "What comes after 109? What comes before 100? Which way does the arrow point?" On Count On and Count Back to 120, read the arrows together; children fill in the missing numbers.`,
        watch: `Level 1 has five strips with missing numbers, counting on (9 to 15, 35 to 41, 58 to 64) and back (49 to 43, 8 to 2). Level 2 crosses new tens (65 back to 59, 84 back to 78) and goes past 110 (108 to 114). Level 3 works from 95 to 120 both ways, across 100 (97, 98, 99, 100, 101; 101, 100, 99, 98, 97, 96, 95). Check the arrow before each strip: a count-back strip runs from the greatest number down. Write 101, not 1001: show it on the 120 chart.`,
      },
    },
    '1:safe-sound-tests': {
      title: `Safe Sound Scientists`,
      objective: `Children tell safe from unsafe ways to test sound and act out the safe ones: wear goggles when stretching rubber bands, tap a drum gently, cover the ears when a sound is too loud, never put anything in an ear, walk slowly with jars and tell the teacher if a jar breaks.`,
      routine: `Before the sound stations, show each tool and practice its safe use: goggles on before a rubber band is stretched, gentle taps on the drum with the hand, hands over ears for a loud sound. Use plastic jars at the water-jar station; if you use glass jars, you carry and fill them, they stay on a tray, and children wear goggles and only tap them gently with a spoon. Then read a card; children show thumbs up for safe and thumbs down for not safe.`,
      note: {
        mistake: `Children think loud sounds are fun and so safe, or that a bead or a pencil tip can go in an ear to hear better. Some think goggles are for bright light, not for a snapping rubber band.`,
        words: `Say: "Sound tests are fun when they are safe: goggles, gentle hands, nothing in the ear." Ask: "Why do we wear goggles with rubber bands? What do we do if a jar breaks?" On Safe Sound Scientists, read each card with the class; children circle "safe" or "not safe."`,
        watch: `Level 1 has five cards: goggles with rubber bands, a gentle drum tap and covering loud sounds are safe; a whistle next to a friend's ear and a bead in the ear are not. Level 2 adds the jars: letting the teacher carry the glass jars and telling the teacher are safe, picking up broken glass and snapping a rubber band at a friend are not; then a picture question about goggles or earmuffs. Level 3 adds carrying a glass jar yourself (not safe) and numbers the steps of a rubber-band guitar test or a water-jar test. Say: "The teacher carries and fills the glass jars. You tap them where they stand." Broken glass is always for the teacher to clean up.`,
      },
    },
    '1:models-of-the-sky': {
      title: `Models of the Sky`,
      objective: `Children learn what models of the sky can and cannot show: a globe is small enough to hold and turn, a flashlight and a ball can stand for the Sun and the Moon, but a paper Moon cannot show how far away the Moon is, and no model is the real size or made of the real material.`,
      routine: `In a darkened room a child holds a flashlight (the Sun) and another walks a ball (the Moon) around a globe. Ask: "What does our model show well? What can it not show?" Write two columns: "shows" (the light falls on one side, the Moon goes around) and "cannot show" (real size, real distance, real heat). Never shine the light into eyes.`,
      note: {
        mistake: `Children think the model is the real size or that a globe "is" Earth. Many say the flashlight stands for the Moon because both shine at night.`,
        words: `Say: "A model shows a real thing in a smaller or simpler way. It cannot show everything." Ask: "What does the flashlight stand for? Why is a small globe good? What can a paper Moon NOT show?" On Models of the Sky, read each question aloud with the children; they check the best answer.`,
        watch: `Level 1 asks why a small globe is good (you can hold it and turn it to see every part of Earth), what a paper Moon cannot show (how far away the Moon is) and what the flashlight stands for (the Sun); the other copy asks for the limit of a cotton-ball cloud (real clouds are water, not cotton) and of three balls (not the real sizes). Teach "limit": something a model cannot show. Level 2 adds what a globe can show (where land and oceans are) and what a night-sky picture cannot show (the stars moving). Level 3 ends with a drawing of the Sun, Earth and Moon, or of the night sky, and one thing it cannot show. Stress NOT and read every answer: "It shows the real size of Earth" sounds true to children.`,
      },
    },
    '1:scientists-sky-and-life': {
      title: `Scientists Who Studied the Sky and Life`,
      objective: `Children meet three scientists and their work: Katherine Johnson, a NASA mathematician who checked the math for space flights; Sally Ride, the first American woman to fly into space; and Ernest Just, a biologist who studied cells and the eggs of sea animals.`,
      routine: `Make three stations, each with a picture and one prop: a page of math problems for Katherine Johnson, a paper rocket for Sally Ride, a hand lens and a picture of a sea urchin for Ernest Just. Groups visit each station, act out the work for a minute and finish the sentence "This scientist studied ..." Then each child says which scientist they would like to meet and one question to ask.`,
      note: {
        mistake: `Children think Katherine Johnson flew into space because she worked at NASA, or that every scientist is an astronaut. Some cannot say what a biologist studies.`,
        words: `Say: "Scientists ask questions and find answers about the sky, numbers and living things." Ask: "Who checked the math so astronauts could fly safely? Who was an astronaut? What did the biologist study?" On Scientists Who Studied the Sky and Life, read the box and each sentence aloud with the class; children circle the scientist.`,
        watch: `Level 1 has three sentences: the astronaut (Sally Ride), the biologist who studied cells (Ernest Just) and the NASA mathematician (Katherine Johnson). Level 2 says the same in new words (checked the math so astronauts could fly safely; studied how the eggs of sea animals grow). Level 3 ends with a question the child would ask the scientist they would like to meet. Sally Ride flew in 1983; Katherine Johnson's math helped John Glenn orbit Earth in 1962; Ernest Just studied the eggs of sea urchins and sea worms at Woods Hole.`,
      },
    },
    '1:predict-test-pushes-pulls': {
      title: `Predict and Test Pushes and Pulls`,
      objective: `Children predict what a push or pull will do, then test it: a push or pull can start an object moving, stop it, make it faster or slower, or change its direction. They test a gentle and a harder push on a toy car, mark where it stops and compare with their prediction.`,
      routine: `Put tape start lines on the floor. Pairs predict where a toy car will stop after a gentle push and put a sticky note there. They push gently and mark the stop with tape, then push harder and mark again. Then they push a rolling ball from the side and pull a box on a string. Each pair reports: "We predicted ... It ..."`,
      note: {
        mistake: `Children think a push only starts things moving, not that it can stop or turn them. Some change their prediction after the test and call it right, or aim the car differently instead of pushing harder.`,
        words: `Say: "A prediction is what you think will happen before you test. Then we test and compare." Ask: "What will the kick do to the rolling ball? What happened? Was your prediction right?" On Predict and Test Pushes and Pulls, read each question aloud with the class; children check what will happen and number the test steps.`,
        watch: `Level 1 has three predictions: kicking a rolling ball the way it is going speeds it up, pulling the wagon handle moves the wagon toward your friend, pushing a rolling ball from the side changes its direction. Level 2 adds pulling back on a rolling wagon (it slows down) and pushing a still car (it starts to move), then four test steps to number: predict how far the car will go, push gently and mark, push harder and mark, compare the marks with the prediction (the other copy tests gentle and harder pulls on a wagon). Level 3 adds writing what happened each time. A wrong prediction is not a mistake: testing is how we find out.`,
      },
    },
    '1:heat-in-everyday-life': {
      title: `Heat in Everyday Life`,
      objective: `Children tell which things use heat and how heat helps us every day: an oven or a toaster cooks food, a dryer dries clothes, a heater warms a room, a kettle boils water, an iron smooths clothes. Only grown-ups use things that get hot.`,
      routine: `Take a picture walk through a home: show a kitchen, a laundry room and a living room. Children stand up when they see something that uses heat and say what the heat does. Then they rub their hands together and feel the warmth, and touch a sunny windowsill and a shady one. No hot appliances in class.`,
      note: {
        mistake: `Children think everything that plugs in uses heat (a fan, a lamp), or that a fan warms a room because it is in the house. Some think children may use a toaster or a kettle by themselves.`,
        words: `Say: "Heat cooks our food, dries our clothes and warms our homes. Only grown-ups use hot things." Ask: "Does a fan use heat? What does the heat in a dryer do?" On Heat in Everyday Life, read each card and question aloud with the class; children circle "uses heat" or "does not use heat" and choose how heat helps.`,
        watch: `Level 1 has six cards: a heater, an oven and an iron use heat; a fan, a bicycle and a broom do not. Level 2 adds a toaster (uses heat), scissors and an umbrella (do not) and asks how heat helps. Level 3 adds a kettle and a clothes dryer, then two ways the child's family uses heat at home. A fan moves air to cool us; we do not use it for heat. Homes differ (a stove, a microwave, a grill): every true answer about one's own home is welcome.`,
      },
    },
    '1:soil-detectives': {
      title: `Soil Detectives`,
      objective: `Children tell three soils apart by what they see and feel: sand has big grains and feels gritty, clay has tiny particles and feels sticky when wet, topsoil is dark and has bits of leaves and roots. They use a hand lens and record a soil's color, its feel and what they find in it.`,
      routine: `Put three cups of bagged soil (sand, clay, topsoil) on white paper for each group, with hand lenses, gloves and a dropper of water. Children put on gloves and goggles, look, rub a pinch between their fingers, add a few drops of water and try to roll each into a snake. They record color, feel and finds in a table, then wash their hands.`,
      note: {
        mistake: `Children think all soil is the same "dirt," or call light clay sand. Some think the soil with the biggest grains is clay because it feels rough.`,
        words: `Say: "Soil detectives look, touch and test. Grain size, color and feel are the clues." Ask: "Which soil has the biggest grains? Which one rolls into a snake? Which one has bits of leaves?" On Soil Detectives, read the box and each clue aloud with the class; children circle the soil.`,
        watch: `Level 1 has four clues: plants grow well in soft, dark soil (topsoil), bits of leaves and roots (topsoil), the biggest grains (sand), rolls into a snake when wet (clay). Level 2 adds gritty with grains you can see (sand) and asks for the right tools: gloves to keep hands clean while digging and a hand lens to see the grains (or a measuring cup and a science notebook). Level 3 adds the tiniest particles (clay) and a written record of a soil sample (its color, its feel and what is in it) or one way sand and clay differ. Water runs through sand fastest: show it with two cups and a coffee filter if time allows.`,
      },
    },
    '1:rocks-soil-water-uses': {
      title: `Rocks, Soil, and Water Help Us`,
      objective: `Children tell how people, plants and animals use rocks, soil and water (a farmer grows corn in soil, people build walls with rock, a lizard warms itself on a rock, a fish lives in water) and sort actions that save water and keep it clean from actions that waste or dirty it.`,
      routine: `Lay three hoops on the floor labeled Rocks, Soil and Water. Children place picture cards in them: a stone wall, a garden, a fish, a glass of water, a lizard on a rock. Then run the classroom faucet for 10 seconds into a pitcher and look at the water: "This is what we save when we turn off the faucet while we brush."`,
      note: {
        mistake: `Children think water never runs out, or that pouring paint into a storm drain is fine because the water "goes away." Some say plants eat rocks.`,
        words: `Say: "All living things need water. We use rocks and soil every day. We save water and keep it clean." Ask: "What does the farmer use? Is this good or bad for water? Why?" On Rocks, Soil, and Water Help Us, read each card aloud with the class; children circle what it uses, or "good for water" or "bad for water."`,
        watch: `Level 1 has five cards: the farmer's corn and the tree's roots use soil, the wall of big blocks and the lizard use rocks, people drink water. Level 2 adds a fish (water), a rabbit digging its home (soil) and a stepping-stone path (rocks), then cards good or bad for water (letting the faucet run is bad). Level 3 adds picking up trash near the river (good), leaving the hose running and pouring paint into the storm drain (bad), and two reasons to save water. In most towns a storm drain carries water straight to a creek, a river or a lake.`,
      },
    },
    '1:evidence-about-materials': {
      title: `Listen for Evidence About Materials`,
      objective: `Children listen for a friend's evidence after a material test: evidence is what someone saw, felt or measured ("It went to the bottom," "It held 8 pennies"), not what they like or know from home. They ask "How do you know?" and disagree respectfully: "I think something different because ..."`,
      routine: `After the raft tests, each pair tells the class one result. The listeners hold up a green card when they hear evidence (sank, floated, held 8 pennies, got soggy) and a yellow card for an opinion ("it is pretty"). Then a listener asks "How do you know?" and another practices: "I think something different because our foil raft held 10 pennies."`,
      note: {
        mistake: `Children choose a true fact that is not evidence for the claim ("Clay is soft and brown"), or an opinion. Some think disagreeing is rude and only say "I agree."`,
        words: `Say: "Evidence is what you saw, felt or measured in the test." Ask: "What did Leo see? Is that evidence or something he likes? How can we disagree kindly?" On Listen for Evidence About Materials, read what each friend says aloud; children check the evidence and the respectful answer.`,
        watch: `Level 1 has three friends: the clay raft went to the bottom, the sponge got heavy and dripped, the cork raft held 8 pennies. The wrong answers are true or about the friend but are not evidence (Sam can count to 100, cork is brown). Level 2 adds the foil that stayed on top of the water and the respectful answer. Level 3 adds which question asks for evidence, a partner talk with sentence starters, and one piece of evidence the partner gave. Model a kind disagreement before partners talk.`,
      },
    },
    '1:light-inventions': {
      title: `Light Inventions That Help`,
      objective: `Children tell how light inventions help people see and stay safe: a reading lamp lets people read at night, a flashlight gives light without a plug when the power goes out, a lighthouse warns ships about rocks, a bike reflector helps drivers see a rider, a traffic light tells cars when to stop and go, a fire truck's flashing lights tell cars to move out of the way.`,
      routine: `Darken the room and test light inventions: a flashlight, a bike reflector, a battery lamp. Shine the flashlight on the reflector from across the room: what would a driver see? Then children walk a tape "road" while one holds up red, yellow and green cards as a traffic light. End with a list: who does each invention help?`,
      note: {
        mistake: `Children think a reflector makes its own light, or that a lighthouse lights the road for cars. Some choose an answer about how the invention looks ("makes the truck look new") instead of how it helps.`,
        words: `Say: "Long ago people used fire and candles for light. Now inventions help us see and stay safe." Ask: "Who does this help? How?" On Light Inventions That Help, read each question and answer aloud with the class; children check the best answer.`,
        watch: `Level 1 asks how a fire truck's flashing lights help (they tell cars to move out of the way), how a traffic light helps (it tells cars when to stop) and why a flashlight helps when the power goes out (it gives light without a plug). Level 2 matches a reading lamp, a lighthouse, a bike reflector, a traffic light and flashing lights to how each helps; a reflector shines back a car's headlights and makes no light of its own. Level 3 adds a sentence about how one light invention helps people. Keep flashlights away from eyes.`,
      },
    },
    '1:terrarium-living-nonliving': {
      title: `Living and Nonliving in a Terrarium`,
      objective: `Children sort the living and nonliving parts of a terrarium and tell how they depend on each other: living things need food, water and air and make young; nonliving things do not. A snail eats the plant's leaves, a frog hides under a rock, plants need soil, water and light.`,
      routine: `Build a class terrarium in a clear plastic bin: gravel, soil, small plants, a rock and a stick; add a few pill bugs from the schoolyard for a week, then put them back where they were found. Children draw it, label each part living or nonliving, and draw arrows: "The pill bug hides under the rock." Wash hands after handling soil and animals.`,
      note: {
        mistake: `Children call moving things living (a toy robot, running water) and still things nonliving (a seed, a plant). Some think the rock does nothing in the terrarium because it is not alive.`,
        words: `Say: "Living things need food, water and air, and they make young. Nonliving things do not." Ask: "Is the worm living? How do you know? What does the snail need from the plant? How does the frog use the rock?" On Living and Nonliving in a Terrarium, read each card and question aloud with the class; children circle "living" or "nonliving" and check the answers.`,
        watch: `Level 1 has six cards: a snail, a ladybug and a worm are living; a jar, a rock and a toy robot are nonliving. Level 2 adds a sunflower and a bucket and asks which part depends on which (the snail eats the plant's leaves). Level 3 adds how the frog uses the rock (to hide under it) and a sentence about how two parts depend on each other. A plant is living though it does not walk: it grows, needs water and light and makes seeds.`,
      },
    },
    '1:food-chains': {
      title: `Food Chains`,
      objective: `Children read and build food chains: every food chain starts with a plant, and the arrow points from the food to the one that eats it (grass → rabbit → fox). They put three living things in order from the plant and draw a food chain of their own.`,
      routine: `Act out a food chain: three children wear picture cards (grass, rabbit, fox) and stand in a line; hold up big paper arrows from the grass to the rabbit and from the rabbit to the fox. Ask: "Who eats whom? Which way does the arrow go?" Swap in new cards (leaf, caterpillar, bird; seaweed, fish, seal) and let the class put them in order.`,
      note: {
        mistake: `Children point the arrow from the eater to the food, or start the chain with the biggest animal. Some put the sun or the rain in the chain as something that is eaten.`,
        words: `Say: "A food chain shows who eats what. It starts with a plant. The arrow points to the one that eats." Ask: "What does the seal eat? What does this chain start with? Which way does the arrow go?" On Food Chains, read the box and each question aloud with the class; children circle answers and number the chain.`,
        watch: `Level 1 asks about four chains: the seal eats fish, the acorn chain starts with a plant part, the bird eats the caterpillar, the frog eats the grasshopper. Level 2 numbers the sentences of a chain from the plant: the grass grows in the sun (1), the rabbit eats the grass (2), the fox eats the rabbit (3), then a second chain. Level 3 numbers a chain and asks for a drawn chain with a plant, two animals and arrows from the food to the eater. The sun gives the plant energy; it is not eaten.`,
      },
    },
    // ================================================================ Grade 2
    '2:greater-less-open-number-line': {
      title: `Greater, Less, and the Open Number Line`,
      objective: `Students name a number greater or less than a given number up to 1,200, compare the two with < or >, and tell how they know by place value. Then they find numbers on an open number line, where only the ends are labeled: find the middle first, then decide which half the number is in.`,
      routine: `Put a long strip of tape on the floor and label only its ends, 0 and 100. Ask a student to stand where 50 goes, then where 90 and 10 go; the class gives a thumbs up or helps move them. Relabel the ends 300 and 500 and repeat for 450 and 350. Then partners write a secret number greater than 1,128 and show it with a > sign.`,
      note: {
        mistake: `Students compare the first digits they see without lining up places (they call 98 greater than 105 because 9 is greater than 1), or write the sign the wrong way. On the open number line many place a number by guessing instead of finding the middle first.`,
        words: `Say: "Compare from the greatest place. The sign opens toward the greater number." Ask: "Which place tells you which number is greater? Where is the middle of this number line? Is 350 closer to 300 or to 500?" On Greater, Less, and the Open Number Line, students circle or write a number, write < or >, and circle a letter.`,
        watch: `Level 1 asks for a number greater than 390 (399), greater than 791 (841) and less than 725 (705), then letters on an open number line (30, 90, 10). Level 2 has students write their own number greater than 1,128 or 155 or less than 777 and the sign; any correct number up to 1,200 is right. Its line asks for 450, 350 and 100. Level 3 adds a line with 1,050 and 650 and asks which number sits at letter C (900). The given number comes first, so a student who writes the sign backwards reads the sentence aloud: "1,128 is less than 1,150."`,
      },
    },
    '2:more-parts-smaller-parts': {
      title: `More Parts, Smaller Parts`,
      objective: `Students compare one part of the same whole cut into 2, 3, 4 or 8 equal parts and explain the rule: the more equal parts a whole is cut into, the smaller each part is; the fewer parts, the larger each part. One half is larger than one fourth, and one fourth is larger than one eighth.`,
      routine: `Give each student four paper strips of the same length. They fold one in half, one in fourths, one in eighths, and one in thirds, then shade one part of each and lay the strips one under the other. Ask: "Which shaded part is biggest? Which strip has the most parts?" Students order the shaded parts and say the rule to a partner.`,
      note: {
        mistake: `Students think one eighth is bigger than one fourth because 8 is bigger than 4. Some compare parts of wholes that are not the same size, so a part of a big pizza looks larger.`,
        words: `Say: "Same whole, more parts, smaller parts." Ask: "Which strip was cut into the most parts? So which part is smallest? Are the wholes the same size?" On More Parts, Smaller Parts, students circle the strip with the largest or smallest shaded part and finish the rule.`,
        watch: `Level 1 compares three strips and finishes "The fewer equal parts a whole is cut into, the ____ each part is" (larger). Level 2 compares four strips, orders them from the largest shaded part to the smallest, and finishes the rule with "more" (smaller). Level 3 adds two story questions: a pizza cut into 4 parts and one cut into 2 (one fourth is smaller), a granola bar cut into 2 and one cut into 8 (one eighth is smaller). Keep the folded strips on the desks: a student who is unsure lays them side by side.`,
      },
    },
    '2:story-problems-within-1000': {
      title: `Story Problems Within 1,000`,
      objective: `Students solve one-step and two-step addition and subtraction story problems within 1,000 and show their work with place value, an open number line or the standard algorithm. On the hardest level they also write a story problem for a number sentence.`,
      routine: `Read one problem from the page aloud. Ask three questions and write the answers on the board: "What do we know? What do we need to find? Is it one step or two?" Partners solve it two different ways (an open number line and the standard algorithm) and check that both give the same answer. Then they share which way they found easier and why.`,
      note: {
        mistake: `Students add every number in a story, even when part is taken away, or stop after the first step of a two-step problem. In subtraction many take the smaller digit from the larger in each column (827 − 670 = 257).`,
        words: `Say: "Read it, picture it, plan it, solve it, check it." Ask: "Do we join or take away? Is there a second step? Does the answer make sense?" On Story Problems Within 1,000, students show their work in the box and write the answer.`,
        watch: `Level 1 is one step: 446 + 367 = 813 people, 827 − 670 = 157 students not at recess, 400 − 107 = 293 inches taller. Level 2 adds two steps: 385 + 276 − 139 = 522 pencils, 185 + 255 + 223 = 663 cans, 585 − 156 − 322 = 107 cookies left. Level 3 solves 171 + 177 − 133 = 215 beads and 823 − 201 − 233 = 389 empty seats, then asks for a story for 497 + 460 = 957: any story that joins two amounts is right. Watch subtraction across zeros (400 − 107): regroup one hundred into ten tens and one ten into ten ones.`,
      },
    },
    '2:missing-number-anywhere': {
      title: `The Missing Number Can Be Anywhere`,
      objective: `Students solve story problems whose missing number is the start, the change or the result. They use a bar model, which Texas classrooms call a strip diagram (the whole bar is the total, the two pieces are the parts), choose the equation that fits the story, and solve it.`,
      routine: `Act out a story with a bag of real counters: "Mia has 43 beads. She gets some more. Now she has 71." Draw the bar together: 71 is the whole, 43 is one part, the other part is the question mark. Write 43 + □ = 71 and solve by counting up from 43. Then partners act out a story with the start missing and draw its bar.`,
      note: {
        mistake: `Students add or subtract the two numbers they see without asking what is missing (43 + 71 for the bead story). When the start is missing, many think the story has no answer.`,
        words: `Say: "Find the whole. Find the parts. The question mark is the missing number." Ask: "Is 71 a part or the whole? What does the question mark stand for? Which equation tells the story?" On The Missing Number Can Be Anywhere, students circle the equation and write the answer.`,
        watch: `Level 1: 43 + □ = 71 (28 beads), 48 − 33 = □ (15 shells), 51 − □ = 27 (24 stamps). Level 2 adds a missing start: 22 + □ = 40 (18), 34 − □ = 25 (9 shells), □ + 32 = 46 (Mia had 14 stamps at first). Level 3 has students draw the bar model themselves: 56 − □ = 18 (38 marbles), 45 + □ = 71 (26 stickers), 56 − 29 = □ (27 beads). Students can check by putting the answer in the box and reading the equation aloud.`,
      },
    },
    '2:shapes-from-clues': {
      title: `Shapes From Clues`,
      objective: `Students find the shape that fits a clue of sides and vertices (a vertex is a corner where two sides meet) and draw shapes on dot paper from a clue: a pentagon has 5 sides and 5 vertices, a hexagon 6, an octagon 8, and a rhombus has 4 equal sides.`,
      routine: `Play "Guess my shape": give a clue ("I have 5 sides and 5 vertices"), and students build it with straws and pipe-cleaner corners or draw it on whiteboards, then hold it up. Compare: are all the pentagons the same? Then a student gives a clue for the class. End with a hard one: "4 equal sides and no square corners."`,
      note: {
        mistake: `Students count a side twice or miss one where they started, or think a shape must look like the picture on the wall to count (a pentagon must look like a house). Some leave a gap so the shape is not closed.`,
        words: `Say: "Count the sides. Count the vertices. Any size and any turn is fine if the clue fits." Ask: "How many sides does your shape have? Is it closed? Does it have square corners?" On Shapes From Clues, students circle the shape for each clue and draw on the dots.`,
        watch: `Level 1 asks for the shape with 5 sides (pentagon), 4 sides (rectangle) and 8 sides (octagon), then a drawing with 6 vertices. Level 2 adds a rhombus for 4 sides and 4 vertices and asks for a drawing with 4 equal sides and no square corners (a rhombus) and one with 8 sides. Level 3 asks for drawings of a pentagon and of a 4-sided shape that is not a square, then clues to read (8 sides is an octagon; 4 square corners with two sides longer is a rectangle). Students mark the starting vertex with a dot so they do not count it twice.`,
      },
    },
    '2:compose-decompose-shapes': {
      title: `Put Shapes Together and Cut Them Apart`,
      objective: `Students name the big shape small shapes make when they are put together (six triangles, three rhombuses or two trapezoids make a hexagon; two squares make a rectangle), name the shapes a dashed line cuts a shape into, and name the solid that cubes stacked together make.`,
      routine: `Give each table pattern blocks. Ask students to cover a yellow hexagon three ways: with triangles, with rhombuses, with trapezoids, and count the pieces each time. Then cut a paper rectangle on its diagonal and name the two shapes. Stack six number cubes into a tower and ask what solid it looks like.`,
      note: {
        mistake: `Students name one of the small shapes instead of the big shape they make, or count the pieces wrong when they cut a shape. Some think a shape made of triangles cannot be a hexagon.`,
        words: `Say: "Small shapes can make a big shape. A line can cut a shape into smaller shapes." Ask: "What big shape do these make? How many new shapes did the line make? What are they?" On Put Shapes Together and Cut Them Apart, students circle the answer for each picture.`,
        watch: `Level 1 shows small shapes that make a hexagon three times and a square once. Level 2 adds dashed lines that cut shapes into 4 triangles, 4 squares or 2 triangles. Level 3 cuts shapes into 2 trapezoids and into 2 rectangles, then asks about solids: six number cubes stacked in a tower look like a rectangular prism. Have pattern blocks on the desk: a student who is unsure builds the picture and counts the pieces.`,
      },
    },
    '2:inches-feet-centimeters': {
      title: `Inches, Feet, and Centimeters`,
      objective: `Students measure lengths in inches and feet and in centimeters and 10-centimeter rods. They count on by 12s (12 inches make 1 foot) or by 10s (a rod is 10 centimeters) and explain that the smaller the unit, the more units are needed.`,
      routine: `Give pairs inch tiles, a foot ruler, centimeter cubes and base-ten rods. They measure a book with inch tiles, then with the foot ruler, and write both numbers; then a pencil box with centimeter cubes and with rods. Ask: "Why did we need more centimeters than rods?" Partners lay one rod beside ten cubes to show it.`,
      note: {
        mistake: `Students think the bigger number means the object is longer, or count each rod as 1 centimeter when counting on. Some start at the 1 on a ruler instead of at 0.`,
        words: `Say: "12 inches make 1 foot. 10 centimeters make one rod. The smaller the unit, the more of it we need." Ask: "Which unit is smaller? Which number is larger? Why?" On Inches, Feet, and Centimeters, students count the units, write the length and circle the unit it took more of or fewer of.`,
        watch: `Level 1 counts every unit and writes the length of a rope, a ribbon and a crayon. Level 2 shows the small units only started, so students count on by 12s or 10s, then circle the unit it took more of (centimeters, inches). Level 3 asks which unit it took fewer of (10-centimeter rods, feet) and why a rope 5 rods long is 50 centimeters long: a rod is longer, so fewer are needed. Count on together the first time: 10, 20, 30.`,
      },
    },
    '2:what-the-graph-tells': {
      title: `What the Graph Tells Us`,
      objective: `Students read a bar graph or pictograph, check the sentences the graph shows, find how many more, and make a prediction from the data: the choice far ahead is most likely to win again if the class is asked again.`,
      routine: `Take a quick class vote on a favorite fruit with sticky notes on a chart. Read the title and labels together. Students write one true sentence about the graph on a whiteboard ("More students chose apples than pears") and one prediction for another class. Ask: "How do you know? What does the graph show?"`,
      note: {
        mistake: `Students choose a sentence that is true in their own life but not shown by the graph, or read a pictograph picture as 1 when each picture stands for 2. Many find "how many more" by naming the bigger number.`,
        words: `Say: "Read the title and labels first. A prediction is a best guess from the data." Ask: "What does each picture stand for? How many more chose lions than monkeys? Which will most likely win again?" On What the Graph Tells Us, students check the sentence the graph shows and circle the answers.`,
        watch: `Level 1 reads a favorite season graph (summer 2, winter 7, fall 8, spring 3): more students chose winter than spring, and summer got the fewest votes. Level 2 reads a pictograph where each picture stands for 2 students, then asks how many more chose soccer than baseball (4). Level 3 reads a zoo animal graph (monkeys 6, lions 12, zebras 5, giraffes 8): 4 more chose lions than giraffes, 6 more chose lions than monkeys, and lions will most likely get the most votes again. Ask students to point to the bars they compare.`,
      },
    },
    '2:saving-deposits-withdrawals': {
      title: `Saving, Deposits, and Withdrawals`,
      objective: `Students fill in a savings table week by week to see that saving the same amount adds up, find the week a goal is reached, and tell deposits (money put into a bank account) from withdrawals (money taken out). On the hardest level they write the new balance after each one.`,
      routine: `Use a class jar and play money. Each "week" a student puts in $5 while the class counts by fives and records the total on a chart: $5, $10, $15, $20. Ask: "In which week will we have $35?" Then act out a bank: a student deposits $3 (the balance goes up) and withdraws $5 (the balance goes down), and the class says the new balance.`,
      note: {
        mistake: `Students write the amount saved each week ($5, $5, $5) instead of the total saved in all, or call taking money out a deposit because the money goes to a store. Some add a withdrawal to the balance.`,
        words: `Say: "A deposit puts money in. A withdrawal takes money out. The balance is how much is in the account now." Ask: "How much in all after week 4? Does this make the balance bigger or smaller?" On Saving, Deposits, and Withdrawals, students fill in the table and circle deposit or withdrawal.`,
        watch: `Level 1 fills tables for $3 a week ($3, $6, $9, $12, $15, $18) and $5 a week (up to $30), then sorts $11 put in as a deposit and $8 and $9 taken out as withdrawals. Level 2 saves $6 a week: the $18 puzzle is reached in week 3. Level 3 saves $5 a week, so the $35 truck takes 7 weeks; from a $25 balance, taking out $5 leaves $20, putting in $3 makes $23, putting in $11 makes $34. Students can skip count along the table to check.`,
      },
    },
    '2:spend-save-borrow': {
      title: `Spend or Save, Borrow With Care`,
      objective: `Students tell spending (using money to buy something now) from saving (keeping money to use later) and explain that saving is a choice instead of spending. They tell responsible borrowing (ask first, take care of it, give it back on time, pay back money as promised) from irresponsible borrowing.`,
      routine: `Act out short scenes: a student buys a snack after school with play money; another puts $5 in a piggy bank for a bike; one borrows a classmate's pencil and returns it after math; one borrows a library book and leaves it out in the rain. After each scene the class says "spending," "saving," "responsible" or "not responsible," and why.`,
      note: {
        mistake: `Students think saving means never spending, or that borrowing is the same as getting a gift. Many think it is fine to return a borrowed thing late or damaged as long as it comes back.`,
        words: `Say: "Spending is now. Saving is later. Borrowing means you give it back." Ask: "Is this for now or for later? What makes this borrowing responsible?" On Spend or Save, Borrow With Care, students circle spending or saving and check the best answer.`,
        watch: `Level 1 sorts four cards (waiting for a bigger toy and money in a bank account every week are saving; a snack and a game today are spending), then asks which is borrowing: using a friend's pencil and giving it back after math. Level 2 adds a question about saving $10 instead of buying a toy one does not need and returning a library book on time and in good shape. Level 3 asks for the irresponsible choice (leaving a borrowed thing out in the rain) and a written plan to pay back $3 borrowed from a friend. Never ask whether a family borrows money.`,
      },
    },
    '2:safe-material-tests': {
      title: `Safe Material Tests`,
      objective: `Students tell safe from unsafe ways to test materials and act out the safe ones: wear goggles, never taste materials, carry scissors pointing down, smell only by waving the air toward the nose, ask an adult before using warm water, wipe up spills and wash hands.`,
      routine: `Before the material tests, set out goggles, scissors, a dropper and a tray. Model each safe move and let the class copy it: goggles on, scissors carried pointing down, wave the air to smell a cotton ball with a drop of vanilla, wipe a spill with a paper towel. Then read a card; students show thumbs up for safe, thumbs down for not safe.`,
      note: {
        mistake: `Students think tasting is a fair test of a material, or sniff a material straight from the cup. Some think goggles are needed only when something might splash into the eyes from far away.`,
        words: `Say: "Goggles on. Nothing in the mouth. Wave the air to smell. Clean up and wash." Ask: "Is it safe to taste a material? How do we smell something safely? What do we do if water spills?" On Safe Material Tests, students circle safe or not safe and check the safe way.`,
        watch: `Level 1 has five cards: tasting materials and running with scissors are not safe; carrying scissors pointing down, washing hands and asking before warm water are safe. Level 2 adds goggles for a bending test and two questions: wash your hands after testing soil and sand; wave the air toward your nose to smell. Level 3 adds mixing materials without asking and pointing scissors at a friend (not safe), wiping up a spill, and the steps of a safe water test: goggles, materials on a tray, drip water with a dropper, wipe up and wash hands.`,
      },
    },
    '2:materials-solve-problems': {
      title: `Materials That Solve Problems`,
      objective: `Students explain how inventions solve problems because of the properties of their materials: a raincoat is waterproof, oven mitts are made of thick cloth that keeps heat from the hands, a life jacket floats, a refrigerator keeps food cold so it stays fresh longer.`,
      routine: `Set out real objects: a raincoat, oven mitts, rain boots, a thermometer, binoculars. Students take turns picking one and finishing two sentences: "It solves the problem of ..." and "Its material helps because ..." Test one property together: drip water on a piece of raincoat and on a paper towel and compare.`,
      note: {
        mistake: `Students choose an answer about how the invention looks or a property that does not help (a raincoat is yellow). Some mix up problems and inventions that seem close (a thermometer for hot hands).`,
        words: `Say: "People invent things to solve problems. They choose materials with the right properties." Ask: "What problem does it solve? Which property of its material helps?" On Materials That Solve Problems, students check the best answer or circle the invention that solves each problem.`,
        watch: `Level 1 asks how a refrigerator, a life jacket and oven mitts help (food stays fresh longer; it keeps people up in the water; they keep hands safe from heat). Level 2 matches five problems to inventions: an umbrella, oven mitts, a refrigerator, rain boots and binoculars (or goggles and a thermometer). Level 3 adds a thermometer for a fever and asks students to write about an invention they use every day, or one they would invent to help a friend: the problem it solves and how its material helps. Accept any honest invention with a matching property.`,
      },
    },
    '2:natural-or-human-made': {
      title: `Natural or Human-Made`,
      objective: `Students sort natural resources (water, wood, rock, wool, cotton, sand) from human-made, or manmade, resources (cardboard, plastic, glass, steel, bricks) and tell the natural resource each human-made one comes from: glass from sand, paper from trees, bricks from clay, a T-shirt from cotton.`,
      routine: `Put real things on a tray: a rock, a piece of wood, cotton balls, wool yarn, a plastic cup, a brick or a picture of one, paper. Students sort them onto two mats, "natural" and "human-made," then draw an arrow from each human-made thing to what it is made from. Ask every time: "Did it come from nature, or did people make it?"`,
      note: {
        mistake: `Students call wood or wool human-made because people cut or collect it, or call glass natural because it is clear like water. Some think a human-made thing is made from nothing natural at all.`,
        words: `Say: "Natural resources come from nature. Human-made things are made by people from natural resources." Ask: "Did people make it? What is it made from?" On Natural or Human-Made, students circle natural or human-made and the natural resource each thing is made from.`,
        watch: `Level 1 sorts water in a lake, wood from a tree and a rock (natural) from cardboard, plastic and glass (human-made). Level 2 adds wool from a sheep and steel, then asks what a T-shirt (cotton), paper (trees) and yarn (wool) are made from. Level 3 adds a brick and asks students to write one natural and one human-made resource they used today. Texas standards use the word "manmade"; the page says human-made and names both.`,
      },
    },
    '2:models-of-land-water': {
      title: `Models of Land and Water`,
      objective: `Students tell the strengths and limits of models of land and water: a sand river or a foam canyon lets us see the whole landform at once and study it up close in class, blue paint stands for water, but a model is not the real size and not made of real rock or water.`,
      routine: `Build a landform model in a tray of damp sand: two hills with a river between them, then pour a little water down the river. Ask: "What can our model show? What can it not show?" Make two lists on the board. Students then pick a landform card and say one strength and one limit of a clay model of it.`,
      note: {
        mistake: `Students choose a limit when the question asks for an advantage, or think a model river is a real river because it holds water. Some think blue on a model means sky.`,
        words: `Say: "A model is small, so we see all of it at once. It is not the real size or the real material." Ask: "What is one advantage? What is one limit? What does the blue stand for?" On Models of Land and Water, students check the best answer.`,
        watch: `Level 1 asks for an advantage of a sand river (you can see the whole river at once), what the blue around a model island stands for (water) and a limit of a clay volcano (it is not made of real rock). Level 2 adds a foam canyon that fits on a desk (you can study it up close in class) and what a clay mountain can show (its shape). Level 3 ends with a drawing of a model mountain, valley or river and one thing it cannot show. Read NOT and limit slowly.`,
      },
    },
    '2:claims-evidence-heating-cooling': {
      title: `Claims and Evidence About Heating and Cooling`,
      objective: `Students choose the best evidence for a claim about heating or cooling: evidence is what someone saw or measured in the test (the chocolate in a warm hand got soft and sticky; water in the freezer was solid the next day), not what someone likes. They listen to a friend and answer respectfully.`,
      routine: `Check your allergy list first. Put a piece of chocolate and a pat of butter, each in a sealed zip bag, on two plates, one in the sun and one in the shade, for 20 minutes. Students make a claim, then give evidence: "Heat makes butter melt. My evidence is the butter in the sun turned soft and runny." The listeners say "I agree because ..." or "I think something different because ..." No tasting; the bags stay closed.`,
      note: {
        mistake: `Students choose a true fact that is not evidence ("The butter came in a yellow box") or a liking ("Ana spreads butter on her toast"). In a talk, many repeat their own claim instead of listening to the friend's evidence.`,
        words: `Say: "A claim is what you think. Evidence is what you saw or measured." Ask: "What did you see happen? How do you know? What can you say if you agree?" On Claims and Evidence About Heating and Cooling, students check the best evidence for each claim and the respectful answer.`,
        watch: `Level 1 asks for evidence that chocolate melts in a warm hand (it got soft and sticky), that heat melts butter (the butter in the sun turned soft and runny) and that ice melts faster in the sun. Level 2 adds what to do when a friend shares a test result (look at your friend and listen) and what to say to agree. Level 3 adds "Cooling turns water into ice" (water in the freezer was solid the next day), a partner talk with sentence starters and the partner's claim and evidence in writing.`,
      },
    },
    '2:scientists-who-help': {
      title: `Scientists Who Help Us Understand`,
      objective: `Students meet four scientists and inventors and what they did: Alexander Graham Bell invented the telephone, Marie Daly was a chemist who studied how food affects the heart, Mario Molina was a chemist who showed that some gases harm the air around Earth, and Jane Goodall studied chimpanzees in the wild for many years.`,
      routine: `Make four stations with a picture and a prop: a toy telephone (Bell), a heart model or a picture of healthy food (Daly), a picture of Earth with its air (Molina), and a stuffed chimpanzee with a stick (Goodall). Groups visit each for two minutes and say one sentence about the work. Then each student names an animal they would like to study and why.`,
      note: {
        mistake: `Students mix up the two chemists, Marie Daly and Mario Molina, because their names sound alike. Some think every scientist works in a lab and that watching animals is not science.`,
        words: `Say: "Scientists ask questions and find answers. Inventors solve problems." Ask: "Who studied the heart? Who studied the air around Earth? Who watched chimpanzees use tools?" On Scientists Who Help Us Understand, students circle the scientist for each sentence.`,
        watch: `Level 1 asks for the chemist who showed that some gases harm the air around Earth (Mario Molina), the chemist who studied food and the heart (Marie Daly) and the inventor of the telephone (Bell). Level 2 adds Jane Goodall, who watched chimpanzees use sticks as tools to get food. Level 3 ends with an animal the student would study and why. Marie Daly was the first African American woman in the United States to earn a PhD in chemistry; Mario Molina, born in Mexico, shared the 1995 Nobel Prize in Chemistry for his work on the ozone layer.`,
      },
    },
    '2:food-chains': {
      title: `Build a Food Chain`,
      objective: `Students tell producers (plants, which make their own food from sunlight) from consumers (animals, which eat plants or other animals), put a food chain in order starting with the producer, and draw a food chain with a producer and two consumers.`,
      routine: `Give each group picture cards: grass, seaweed, an oak tree, a rabbit, a grasshopper, a frog, an owl. They sort the cards into producers and consumers, then build a chain on the table with yarn arrows from the food to the eater: grass → grasshopper → frog. Each group reads its chain aloud: "The grasshopper eats the grass."`,
      note: {
        mistake: `Students call seaweed a consumer because it lives in the sea with animals, or start the chain with the biggest animal. Many draw the arrow from the eater to the food.`,
        words: `Say: "Producers make their own food from sunlight. Consumers eat. A food chain starts with a producer." Ask: "Is seaweed a producer or a consumer? Which comes first? Which way does the arrow point?" On Build a Food Chain, students circle producer or consumer and number the chain.`,
        watch: `Level 1 sorts grass, seaweed and an oak tree (producers) from an owl, a rabbit and a frog (consumers). Level 2 sorts four cards and numbers the chain from the producer: the grass grows in the sun (1), the grasshopper eats the grass (2), the frog eats the grasshopper (3). Level 3 numbers the same chain, asks which is the producer in grass → grasshopper → bird, and asks for a drawn chain with a producer and two consumers, each labeled.`,
      },
    },
    '2:body-parts-food-water-air': {
      title: `Body Parts for Food, Water, and Air`,
      objective: `Students tell how an animal's body parts help it get food, water and air: a duck's flat bill strains small bits of food from water, a frog's sticky tongue catches flies, an eagle's talons grip its prey, a whale's blowhole lets it breathe air at the surface, a giraffe's long neck reaches leaves high in trees.`,
      routine: `Set up a tool station: tweezers, a small strainer, a clothespin, a straw and a dish of water with floating seeds. Students try each "beak" to pick up food and talk about which animal it is like: the strainer is like a duck's bill, the straw like a hummingbird's beak drinking nectar. Then compare two animals in pairs.`,
      note: {
        mistake: `Students think a whale breathes with gills like a fish, or that an animal changes its body because it wants to. Some choose what a body part looks like instead of what it helps the animal get.`,
        words: `Say: "Animals have body parts that help them get food, water and air." Ask: "What does this body part help the animal get? How is a duck's bill different from a hummingbird's beak?" On Body Parts for Food, Water, and Air, students check the best answer.`,
        watch: `Level 1 asks how going many days without drinking helps a camel (it can live where water is hard to find), why a spider builds a web (to catch insects to eat) and why a woodpecker pecks holes (to find insects to eat). Level 2 matches a duck, a frog, an eagle, a whale and a giraffe to what each body part helps them do. Level 3 adds a hummingbird's long thin beak (drink nectar from flowers) and a written comparison of how a duck's and a giraffe's bodies help them get food.`,
      },
    },
    '2:pushes-change-shape-motion': {
      title: `Pushes That Change Shape and Motion`,
      objective: `Students explain that when objects bump, they push on each other, that a push can change an object's shape (squeezed clay, a goal net that bends out) or its motion, and that a stronger push makes a toy car go faster and farther. They plan and run a fair push test.`,
      routine: `Pairs squeeze a ball of clay and describe the new shape, then roll two toy cars into each other and watch them change direction. Then they put a toy car at a tape start line, push it softly and measure how far it goes with a meter stick, push it harder and measure again, and compare the two distances. Keep the same car and floor.`,
      note: {
        mistake: `Students think only the object that was hit is pushed, not the one that hit it, or that a heavier car always goes farther whatever the push. In the test some change the car or the floor as well as the push.`,
        words: `Say: "When objects touch, they push on each other. A stronger push changes motion more." Ask: "What pushed on what? Did anything change shape? Which push made the car go farther?" On Pushes That Change Shape and Motion, students check the best answer and number the steps of the test.`,
        watch: `Level 1 asks what happens when a bowling ball rolls into the pins (they are pushed and fall), when you squeeze clay (it changes shape) and which push makes a car go farther (the hard push). Level 2 adds bumper cars that push each other and change direction, and the four steps of the test: car at the start line, push softly and measure, push harder and measure, compare the distances. Level 3 adds a soccer ball that pushes the net out, the steps, and a written report of the two pushes and why.`,
      },
    },
    '2:quiet-loud-sounds': {
      title: `Quiet and Loud Sounds`,
      objective: `Students sort quiet sounds from loud ones and explain why each level is used: quiet sounds keep things calm and do not bother others (a whisper in the library, a soft lullaby), and loud sounds get attention and warn of danger (a fire alarm, an ambulance siren, a coach's whistle).`,
      routine: `Play or make sounds at different levels: a whisper, a pencil writing, the tick-tock of a clock, a hand bell, a drum. Students stand tall for loud sounds and crouch for quiet ones. After each, ask: "Why would someone use a sound this loud, or this quiet?" Keep loud sounds short and at a safe distance from ears.`,
      note: {
        mistake: `Students think loud sounds are bad and quiet sounds good, instead of each level having a job. Some cannot say why a warning must be loud.`,
        words: `Say: "We use quiet sounds so we do not bother others. We use loud sounds to get attention and to warn people." Ask: "Why is a fire alarm loud? Why do we whisper in the library?" On Quiet and Loud Sounds, students circle quiet sound or loud sound and check why.`,
        watch: `Level 1 sorts a cat purring, a pencil writing and a whisper in class (quiet) from an ambulance siren, a fire alarm and a school bell (loud). Level 2 adds the tick-tock of a clock (quiet) and a drum in a parade (loud), then why a parent or caregiver sings a soft lullaby and why a coach blows a loud whistle (so players hear it across the field). Level 3 adds a car horn and asks why a fire alarm is loud (so everyone hears it and gets out safely) and why we whisper in the library, then a written answer about a loud sound that keeps people safe.`,
      },
    },
    '2:sun-moon-telescopes': {
      title: `The Sun, the Moon, and Telescopes`,
      objective: `Students learn that the Sun is a star that gives Earth light and heat, that the Moon makes no light but reflects the Sun's light, and that a telescope makes faraway things look bigger and closer, so we see the craters on the Moon and faint stars. Never look at the Sun, not even with a telescope.`,
      routine: `In a darkened room shine a flashlight (the Sun) on a white ball (the Moon): the ball looks bright only where the light falls. Then show two Moon pictures, one taken with eyes only and one through a telescope, and list what the telescope shows. Make a paper-tube "telescope" to practice looking at a poster: it shows how a telescope helps you focus on one thing.`,
      note: {
        mistake: `Students think the Moon makes its own light, or that the Sun is not a star because it looks bigger than the stars. Some think sunglasses or a telescope make it safe to look at the Sun.`,
        words: `Say: "The Sun is a star. The Moon reflects the Sun's light. A telescope makes faraway things look bigger. Never look at the Sun." Ask: "Why does the Moon look bright? What can a telescope help you see?" On The Sun, the Moon, and Telescopes, students check the best answer and sort what eyes can see from what needs a telescope.`,
        watch: `Level 1 asks what a telescope shows better on the Moon (the craters), what the Sun gives Earth (light and heat) and why the Moon looks bright (it reflects light from the Sun). Level 2 adds faint stars a telescope helps you see, then cards: a bright star and the full Moon need only eyes, the rings of Saturn and the small moons of Jupiter need a telescope. Level 3 asks what to do about looking at the Sun (never look at it, not even with a telescope), sorts tiny craters on the Moon (telescope) from a bright star and clouds (eyes), and asks how the Moon looks with eyes and with a telescope. The paper tube does not magnify; say so.`,
      },
    },
    // ================================================================ Grade 3
    '3:place-value-to-100000': {
      title: `Place Value to 100,000`,
      objective: `Students read, write and compare numbers to 100,000 in standard and expanded form (98,914 = 90,000 + 8,000 + 900 + 10 + 4) and tell that ten of one place make one of the next place to the left: 10 thousands make 1 ten thousand, 100 thousands make 1 hundred thousand.`,
      routine: `Draw a place-value chart from ten thousands to ones on the board. A student rolls five number cubes and writes the digits into the chart; the class reads the number aloud and writes it in expanded form on whiteboards. A second student changes one digit; the class compares the two numbers with < or > and names the place that decides.`,
      note: {
        mistake: `Students leave out a zero in expanded form or write a digit's face value (4 instead of 40,000), or skip a place when they read: 45,304 read as "forty-five thousand thirty-four." When comparing, many look at the last digits first.`,
        words: `Say: "Ten of one place make one of the next. Compare from the greatest place." Ask: "What is the value of the 8 in 98,914? Which place is different? So which number is greater?" On Place Value to 100,000, students check the expanded form, write numbers, circle signs and order numbers.`,
        watch: `Level 1 checks expanded forms (98,914; 97,662), finishes "1 ten thousand = 10 thousands = 100 hundreds" and compares 75,842 > 75,832 and 61,687 < 69,687. Level 2 writes 19,701 and 18,803 from expanded form and adds 1 thousand = 10 hundreds and 1 hundred thousand = 100 thousands. Level 3 writes 80,297 and 30,575 (watch the zeros), compares 45,200 > 45,100 and 40,265 < 40,565, and orders 83,440 < 83,940 < 85,940 and 13,049 < 13,059 < 13,079. This lesson opens the rounding unit: rounding needs the value of each place.`,
      },
    },
    '3:work-income-credit': {
      title: `Work, Skills, Income, and Credit`,
      objective: `Students explain that people earn income by working, that skills and training (human capital) can lead to jobs that pay more, and that credit is borrowed money the borrower must pay back to the lender, often with interest: extra money paid for using the lender's money.`,
      routine: `Make a class list of jobs in the school and the skills each needs: the nurse, the custodian, the cafeteria workers, the teacher. Ask: "How did they learn these skills? How can a new skill change what someone earns?" Then act out a loan with play money: a student borrows $40 from the "bank" and pays back $43; the class finds the interest.`,
      note: {
        mistake: `Students think credit is money the bank gives away, or that the lender pays the interest. Some think income depends only on how hard someone works, not on skills or how much work is done.`,
        words: `Say: "Human capital is the skills and knowledge a worker has. Credit is borrowed money. Interest is the extra money paid back." Ask: "Who must pay it back? How much of the payback is interest?" On Work, Skills, Income, and Credit, students check the best answer and solve the borrowing problems.`,
        watch: `Level 1 asks for the name of a worker's skills (human capital), who earns more for the same pay per lawn (Ben, who mows 6 lawns) and what truck-driving training can lead to (a job that pays more). Level 2 adds a skill that can lead to better pay (speaking two languages), what a credit card is, then borrowing: $30 plus $2 interest is $32; $54 paid back on $50 is $4 interest. Level 3 asks whose job it is to pay back (the borrower), $43 − $40 = $3 interest and $40 + $4 = $44, then a skill the student wants to learn. Never ask about family income or debt.`,
      },
    },
    '3:scarcity-price-spending': {
      title: `Scarcity, Price, and Planned Spending`,
      objective: `Students explain that when a good is scarce (not enough for everyone who wants it) its price usually goes up, and when it is plentiful its price usually goes down. They compare the costs and benefits of planned spending (a list, compared prices) and unplanned spending (a toy grabbed at the checkout).`,
      routine: `Run a short market: put 20 stickers on a table and let students "bid" with play money; then put out only 3 and bid again. Ask: "When was the price higher? Why?" Then show a shopping list and a checkout-lane toy. Students tell one cost and one benefit of each choice and agree on what a planned buyer does first.`,
      note: {
        mistake: `Students think a scarce good costs less because there are fewer of them, or that something left over costs more. Some think unplanned spending has no cost because the item was cheap.`,
        words: `Say: "Scarce means not enough for everyone who wants it. Planned spending leaves money for what we need and want." Ask: "What happens to the price after a freeze? What is one cost of buying without thinking? One benefit of comparing prices?" On Scarcity, Price, and Planned Spending, students circle what happens to the price and check the best answer.`,
        watch: `Level 1 asks about too many muffins and too many bikes (the price goes down) and a toy everyone wants and an orange crop ruined by a storm (the price goes up). Level 2 adds strawberries after a freeze (up), the cost of buying a checkout toy without thinking (less money for his plans) and the benefit of comparing prices at two stores (she can pay less for the same shoes). Level 3 adds a family car repair as unplanned spending and a written spending choice with one cost and one benefit. Never ask what a family spends.`,
      },
    },
    '3:savings-plans-decisions': {
      title: `Savings Plans and Money Decisions`,
      objective: `Students solve savings plan problems (how much after some weeks, how many weeks to a goal, who reaches a goal first), explain that a savings plan names a goal, an amount and a time, and sort money decisions into income, spending, saving, credit and giving.`,
      routine: `Plan a class goal together, such as $36 for a class game. Students suggest how much to save each week and make a table of the weeks: $4 a week takes 9 weeks, $6 a week takes 6. Then hand out decision cards ("earns $10 walking a dog," "gives old coats to a shelter") and the class sorts them into five labeled boxes.`,
      note: {
        mistake: `Students multiply when they should divide (how many weeks), or say the one who saves less each week reaches the goal first because they started first. Some call giving to a shelter spending.`,
        words: `Say: "A savings plan names the goal, how much each week and for how long." Ask: "How many weeks of $5 make $35? Who saves more each week? Is this income, spending, saving, credit or giving?" On Savings Plans and Money Decisions, students solve each problem and circle the kind of decision.`,
        watch: `Level 1: $12 a week for 4 weeks is $48; $35 at $5 a week takes 7 weeks; Maya, saving $10 a week, reaches $48 first (week 5, while Leo at $4 needs 12 weeks). Level 2: $12 at $3 a week takes 4 weeks; Eli earns $30, spends $15 and gives $3, so he saves $12; then decisions (walking a dog for pay is income, money into savings is saving, part of an allowance to a shelter is giving). Level 3: Sam at $6 a week reaches $70 before Rosa at $5; Rosa saves $25 − $9 − $5 = $11; then a savings plan of the student's own. A plan may be for anything; never ask about family money.`,
      },
    },
    '3:multiply-in-steps': {
      title: `Multiply With Partial Products`,
      objective: `Students multiply a two-digit number by a one-digit number with an area model and partial products: split the two-digit number into tens and ones, multiply each part, then add (88 × 4 = 320 + 32 = 352). On the hardest level they use the standard algorithm and check it with partial products.`,
      routine: `Draw a rectangle for 34 × 6 on grid paper or with base-ten blocks: 3 rods and 4 ones in each of 6 rows. Split it into a tens part and a ones part, write 30 × 6 = 180 and 4 × 6 = 24, and add to 204. Partners then draw an area model for 26 × 6 on whiteboards and explain each part to another pair.`,
      note: {
        mistake: `Students multiply only the tens or only the ones, or multiply 8 × 4 for the tens part instead of 80 × 4. When adding the partial products, some forget to regroup (58 × 7: 350 + 56 written as 306 instead of 406).`,
        words: `Say: "Break the number into tens and ones. Multiply each part. Add the partial products." Ask: "What is 80 × 4? What is 8 × 4? What do we add?" On Multiply With Partial Products, students fill in parts A and B and the product.`,
        watch: `Level 1 uses the area model: 88 × 4 = 320 + 32 = 352, 92 × 6 = 540 + 12 = 552, 86 × 8 = 640 + 48 = 688. Level 2 drops the picture: 54 × 9 = 450 + 36 = 486, 26 × 6 = 120 + 36 = 156, 31 × 9 = 270 + 9 = 279, 58 × 7 = 350 + 56 = 406. Level 3 multiplies with the standard algorithm and checks with partial products in the box: 86 × 6 = 516, 64 × 4 = 256, 13 × 7 = 91. To find 80 × 4, think 8 × 4 = 32, so 8 tens × 4 = 32 tens = 320.`,
      },
    },
    '3:times-as-many': {
      title: `Times as Many`,
      objective: `Students read a multiplication expression as a comparison: 4 × 6 means "4 times as many as 6." They match a story to its expression with a strip diagram, or bar model (one bar for the smaller amount, the other made of that many copies of it), and, on the hardest level, draw the bars and find the value.`,
      routine: `Make a tower of 6 cubes for Leo's shells. Build Rosa's tower 4 times as tall by joining 4 towers of 6. Lay both towers side by side and say: "4 × 6 means 4 times as many as 6." Draw the matching bars on the board. Partners then build "3 times as many as 8" and write the expression and its value.`,
      note: {
        mistake: `Students write 4 + 6 for "4 times as many as 6" or divide because "times as many" sounds like sharing. Some read 3 × 13 as "3 more than 13."`,
        words: `Say: "Times as many means that many copies of the smaller amount: 4 times as many as 6 is 4 copies of 6." Ask: "How many copies of Ben's bar does Eli's bar have? Which expression shows it? What is its value?" On Times as Many, students circle the expression, what it means, and write the value.`,
        watch: `Level 1 matches three stories: 4 × 6 (Rosa's shells), 5 × 10 (Sam's stamps), 3 × 11 (Maya's shells). Level 2 asks for the expression and its meaning: 3 × 13 is 3 times as many as 13, 4 × 17 is 4 times as many as 17. Level 3 asks students to draw the bars, choose the expression and find the value: Eli has 3 × 16 = 48 beads, Sam has 4 × 14 = 56 baseball cards. For 3 × 16, students can use partial products: 30 + 18 = 48.`,
      },
    },
    '3:faces-edges-vertices': {
      title: `Faces, Edges, and Vertices`,
      objective: `Students name solids (cube, rectangular prism, triangular prism, cone, cylinder, sphere), count their faces, edges and vertices, tell which have a curved surface, and find the solid that fits clues: a triangular prism has 5 faces, 9 edges and 6 vertices.`,
      routine: `Pass around real solids: a number cube, a cereal box, a paper triangular prism, a can, a party hat and a ball. Groups count faces, edges and vertices of each, marking counted faces with small sticky notes, and record them in a table. Then play "Which solid am I?" with clues.`,
      note: {
        mistake: `Students count only the faces they can see and miss the back ones, or count a curved surface as a face. Some count an edge twice where two faces meet.`,
        words: `Say: "A face is a flat surface. An edge is where two faces meet. A vertex is where edges meet." Ask: "How many faces did you count? Does it have a curved surface? How many flat faces does a cylinder have?" On Faces, Edges, and Vertices, students name each solid, fill in the table and circle answers.`,
        watch: `Level 1 names a cube and a rectangular prism (no curved surface) and a cone and a cylinder (a curved surface). Level 2 counts a triangular prism (5 faces, 9 edges, 6 vertices), a cube and a rectangular prism (6 faces, 12 edges, 8 vertices each); a cylinder has 2 flat faces and a sphere 0. Level 3 finds a sphere (a curved surface and no flat face) and the triangular prism twice (5 faces, 9 edges and 6 vertices; two triangle faces). Dashed lines on the page are edges at the back: count them too.`,
      },
    },
    '3:fractions-sums-of-unit-fractions': {
      title: `Fractions as Sums of Unit Fractions`,
      objective: `Students write a fraction as a sum of unit fractions (3/4 = 1/4 + 1/4 + 1/4) and add unit fractions to name a fraction (1/8 + 1/8 + 1/8 = 3/8). Only the numerator counts the parts; the denominator, the size of the parts, stays the same.`,
      routine: `Students fold a paper strip into fourths and shade three parts. Say together: "Three fourths is one fourth plus one fourth plus one fourth." Write it. Then use fraction tiles: partners lay unit tiles end to end (1/6 + 1/6 + 1/6 + 1/6 + 1/6) and name the fraction they built (5/6).`,
      note: {
        mistake: `Students add the denominators too (1/4 + 1/4 = 2/8), or write a sum with the wrong number of parts. Some think 4/4 is not a fraction because it is a whole.`,
        words: `Say: "The denominator names the size of the parts. The numerator counts them." Ask: "How many fourths are shaded? Does the size of the parts change when we add?" On Fractions as Sums of Unit Fractions, students check the sum, circle the fraction and write the shaded part both ways.`,
        watch: `Level 1 checks 3/3 = 1/3 + 1/3 + 1/3, 5/6 = five sixths added, 2/4 = 1/4 + 1/4 and 2/2 = 1/2 + 1/2. Level 2 also adds unit fractions: 1/2 + 1/2 = 2/2, four fourths = 4/4, three fourths = 3/4; the wrong choices 1/16 and 1/12 come from adding the denominators. Level 3 adds 1/4 + 1/4 = 2/4 and 1/8 + 1/8 + 1/8 = 3/8, then writes a shaded part as a fraction and as a sum. Accept 2/4 without simplifying: this lesson counts parts.`,
      },
    },
    '3:safety-equipment': {
      title: `Safety Equipment in Science`,
      objective: `Students choose the right safety equipment for each job and demonstrate safe practices: chemical splash goggles for liquids and powders, gloves for garden soil, an apron for stains, the first aid kit for a scrape, and the fire extinguisher, used only by an adult. They put the steps of a safe test in order.`,
      routine: `Show each piece of safety equipment in the room and where it is kept: goggles, gloves, heat-resistant gloves, an apron, the first aid kit, the fire extinguisher and the eyewash station. Say what each is for and who uses it. Then students put on goggles and aprons and practice the steps of the baking soda and vinegar test before doing it for real.`,
      note: {
        mistake: `Students think goggles are needed only for fire or explosions, or that they may use the fire extinguisher themselves. Some think a small spill or a scratch does not need to be reported.`,
        words: `Say: "Goggles protect eyes. Gloves protect hands. An apron keeps spills off clothes. Adults use the fire extinguisher." Ask: "Which equipment does this job need? Who uses the fire extinguisher? What do we do first?" On Safety Equipment in Science, students circle the equipment, circle safe or not safe, and number the steps.`,
        watch: `Level 1 matches the vinegar and baking soda test to goggles, a small trash-can fire to the fire extinguisher (an adult), garden soil to gloves and a scraped knee to the first aid kit. One copy asks what the teacher wears to lift a beaker of hot water (heat-resistant gloves): only the teacher handles hot water and glass. Level 2 adds the apron for food coloring and safe or not safe cards (goggles on until all are done, long hair tied back; wandering off or touching an unknown plant on a field trip). Level 3 adds eating a snack at the science table (not safe), then the steps: goggles and apron on, measure the baking soda, pour the vinegar slowly, clean up and wash hands.`,
      },
    },
    '3:plan-push-pull-test': {
      title: `Plan a Push and Pull Test`,
      objective: `Students plan a fair test of how a push or a pull changes an object's position and motion: change only one thing (how hard you push), keep the rest the same (the car, the floor), repeat each push three times to check that the results agree, and listen for a classmate's relevant evidence.`,
      routine: `Groups plan on a card before they test: "We change ... We keep the same ... We measure ..." Then they push a toy car softly three times and hard three times from a tape line, measure with a meter stick and record. Each group reports; listeners ask "How did you measure it?" and decide whether what they heard is evidence.`,
      note: {
        mistake: `Students change two things at once (a harder push and a different car), or push once and trust it. Many accept a reason that is not evidence: "It went farther because it is red."`,
        words: `Say: "In a fair test you change one thing and keep everything else the same. Evidence is what you measured or saw." Ask: "What did you change? What stayed the same? Why push three times? Is that evidence?" On Plan a Push and Pull Test, students check the best answer and plan the test.`,
        watch: `Level 1 asks what a kick changed (the direction the ball moves), why to push three times (to check that the results agree) and what stays the same in a soft-and-hard test. Level 2 adds a pushed swing (it moves away and swings back), what to change (how hard you push), the question that checks a classmate's evidence ("How did you measure it?") and a red car as no evidence. Level 3 adds a pulled wagon (it starts to move), a partner talk with sentence starters, and one thing the partner said that was evidence.`,
      },
    },
    '3:ramps-speed-energy': {
      title: `Ramps, Speed, and Energy`,
      objective: `Students read a table from a ramp test and explain that a higher ramp makes a marble or a car move faster at the bottom and roll farther: a moving object has mechanical energy, and the faster it moves, the more energy it has. They use the pattern to predict.`,
      routine: `Build a ramp from a board on 1, 2, 3 and 4 books. Groups let a toy car roll from the top without pushing, measure how far it rolls past the end with a meter stick, and record each height in a table. Ask: "When was the car fastest? How do you know it had the most energy?" Predict the distance for 5 books, then test.`,
      note: {
        mistake: `Students push the car at the top, which changes two things, or read the table across the wrong row. Some subtract the wrong pair when they find "how much farther."`,
        words: `Say: "A moving object has mechanical energy. The faster it moves, the more energy it has." Ask: "From which height did it roll farthest? How much farther? What will happen from 5 books?" On Ramps, Speed, and Energy, students read the table and circle the answers.`,
        watch: `Level 1 reads 50, 80, 125 and 150 cm: farthest from 4 books, shortest from 1 book, 150 − 50 = 100 cm farther. Level 2 reads a ball (40, 65, 100, 120 cm): fastest from 4 books, 120 − 40 = 80 cm farther, more than 120 cm from 5 books; a faster ball has more energy and rolls farther. Level 3 lists heights out of order (3, 2, 1 books: 130, 85, 50 cm): 85 − 50 = 35 cm, more than 130 cm from 4 books, then a written conclusion about height, speed, energy and distance. Point out the table's order before students start.`,
      },
    },
    '3:planets': {
      title: `Planets in Order from the Sun`,
      objective: `Students name the eight planets in order from the Sun (Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune) and sort them into the four small rocky planets closest to the Sun and the four giant planets farther out. The Sun is a star and the Moon is Earth's moon: neither is a planet.`,
      routine: `Make a human model of the solar system on the playground or in the hall. One student holds a "Sun" card; eight students with planet cards line up in order from it, the rocky planets close together and the giants spread farther out. The class reads the order aloud, then the four rocky planets step forward. Teach a memory sentence, such as "My Very Easy Method Just Speeds Up Naming."`,
      note: {
        mistake: `Students put Earth first because it is our planet, swap Uranus and Neptune, or call the Sun and the Moon planets. Some think the giant planets are closest because they look biggest in pictures.`,
        words: `Say: "Start next to the Sun. The four rocky planets come first; the four giant planets are farther away." Ask: "Which planet is closest to the Sun? Which is the largest? Is the Moon a planet? Why not?" On Planets in Order from the Sun, students write each name from the bank on its line; on Giant and Rocky Planets they write each name in the right box.`,
        watch: `Planets in Order from the Sun gives a bank of eight names and eight lines starting next to the Sun: each name is used once. Giant and Rocky Planets sorts ten names into three boxes: giant planet (Jupiter, Saturn, Uranus, Neptune), small rocky planet (Mercury, Venus, Earth, Mars) and not a planet (the Sun, the Moon). Each page has one level. Pluto is called a dwarf planet since 2006; if a student names it, say so. Teach this lesson before the orbit models: Earth is the third planet from the Sun.`,
      },
    },
    '3:models-sun-earth-moon': {
      title: `Models of the Sun, Earth, and Moon`,
      objective: `Students build and use models to explain orbits: Earth orbits the Sun in about a year, the Moon orbits Earth in about a month, and Earth spins once in about a day. They name a strength of a model (it fits in the room, it shows a month in one minute) and a limitation (sizes and distances are not to scale).`,
      routine: `Make a moving model: a lamp is the Sun, a student holding a large ball is Earth, and a second student with a small ball is the Moon. Earth walks slowly around the Sun while turning, and the Moon walks around Earth. Ask: "What does our model show well? What can it not show?" List strengths and limitations. Keep the lamp away from eyes.`,
      note: {
        mistake: `Students mix up spinning and orbiting, so they say one orbit of the Sun takes a day. Some think the Moon orbits the Sun on its own, or that a model is wrong because it is not to scale.`,
        words: `Say: "An orbit is a path around a bigger object. Earth orbits the Sun; the Moon orbits Earth. A model helps us see it but is not the real thing." Ask: "How long is one spin? One orbit? What is one limitation of this model?" On Models of the Sun, Earth, and Moon, students circle the best answer and check strengths and limitations.`,
        watch: `Level 1 asks how long one spin takes (about a day), one orbit of the Sun (about a year), what the Moon orbits (Earth) and what Earth orbits (the Sun). Level 2 adds models: a computer model can show a month in one minute; a drawing of the solar system on one page has distances that are not to scale. Level 3 adds a limitation of a globe and asks students to draw the Sun, Earth and Moon with arrows for their orbits and write one limitation. The Moon's orbit takes about 27 days; the phases repeat about every 29 and a half.`,
      },
    },
    '3:discoveries-changed-world': {
      title: `Discoveries That Changed the World`,
      objective: `Students explain how scientific discoveries and inventions help people and changed science and daily life: a vaccine protects people from diseases, the airplane carries people far in hours, the light bulb lights homes at night, eyeglasses help people see clearly, weather satellites warn people before storms.`,
      routine: `Make a "before and after" chart on the board. For each discovery or invention on the page, students tell what life was like before it and after it: before the refrigerator food spoiled fast; before weather satellites people had little warning of a hurricane. Each student then picks one and tells a partner how it changed science or people's lives.`,
      note: {
        mistake: `Students match an invention to a use that sounds close but is wrong (eyeglasses show tiny living things), or think a discovery only matters to scientists. Some think vaccines cure a disease after it starts.`,
        words: `Say: "Discoveries help us understand the world. Inventions solve problems with new ideas." Ask: "What problem did it solve? How did it change the way people live?" On Discoveries That Changed the World, students check how each one helps and the best answer.`,
        watch: `Level 1 matches a vaccine, the airplane, the light bulb and eyeglasses to how each helps. Level 2 adds the telephone (lets people talk from far away), weather satellites (people get warnings before a hurricane) and what the telescope helped scientists find (moons going around Jupiter). Level 3 adds the refrigerator and how the polio vaccine changed people's lives, then a written choice of a discovery and how it changed science or lives. Polio vaccines came into wide use in the United States from 1955; Galileo saw Jupiter's moons with a telescope in 1610.`,
      },
    },
    '3:where-scientists-learn': {
      title: `Where Scientists Learn and Work`,
      objective: `Students choose good places and people to learn about a science question (the public library, a natural history museum, a trusted website such as a weather service, a science group such as a bird-watching club, a scientist or engineer as a mentor) and match STEM careers to their work: a veterinarian, a biologist, a meteorologist.`,
      routine: `Write three questions on cards: "Which birds live near our school?" "How are bridges built?" "What is today's weather radar?" Groups choose the best place or person to ask for each and explain why it is trusted. Then play a quick career match: you say a job's work ("studies weather and storms"), students hold up the career card.`,
      note: {
        mistake: `Students pick a place because it is near or fun, not because it knows the answer (a pizza shop near school). Some trust any website or an old newspaper for today's weather.`,
        words: `Say: "A good source is trusted and fits the question." Ask: "Who would know this best? Is it up to date? What does a meteorologist study?" On Where Scientists Learn and Work, students check the best answer and circle the STEM career.`,
        watch: `Level 1 asks for the best place for a book about volcanoes (the public library), help with how a medicine is tested (a scientist at a medicine company) and birds near town (a local bird-watching club). Level 2 adds dinosaur bones (a natural history museum) and three careers: a veterinarian, a biologist, a meteorologist (studies weather and storms). Level 3 adds an engineer for bridges and a weather service website for today's radar, then the student's own research question and two places or people that could help.`,
      },
    },
    '3:states-of-matter-changes': {
      title: `Solids, Liquids, Gases, and Changes`,
      objective: `Students classify matter as solid (keeps its own shape), liquid (takes the shape of its container) or gas (spreads out to fill its container), and predict the changes heating and cooling cause: melted wax hardens as it cools, water freezes in a freezer, chocolate melts in a hot car, water vapor forms drops on a cold glass.`,
      routine: `Show a wooden block, water poured into two different cups and a blown-up balloon. Ask which keeps its shape, which takes the shape of the cup, which fills the balloon. Then put ice water in a plastic cup and watch drops form on the outside. Students predict, then check, what an ice cube on a plate does in 10 minutes. No flame.`,
      note: {
        mistake: `Students think a gas is not matter because they cannot see it, or that the drops on a cold cup leaked through it. Some think a liquid changes shape because it changes its amount.`,
        words: `Say: "A solid keeps its shape. A liquid takes the shape of its container. A gas fills its container. Heating and cooling can change the state." Ask: "Is it a solid, a liquid or a gas? What will heating do? What will cooling do?" On Solids, Liquids, Gases, and Changes, students circle the state and check what will most likely happen.`,
        watch: `Level 1 sorts a coin and a pencil (solid), rainwater and vinegar (liquid), helium and the air we breathe (gas). Level 2 adds a rock, then predictions: melted crayon wax that cools hardens into a solid, drops of water form on a glass of ice water from the air, chocolate in a hot car melts. Level 3 adds a wooden block, water vapor and orange juice, water in the freezer overnight, and a change of state the student has seen with its cause. Water vapor is a gas we cannot see; the drops on the glass come from it.`,
      },
    },
    '3:energy-all-around': {
      title: `Energy All Around Us`,
      objective: `Students name everyday examples of four kinds of energy: light (a flashlight beam, a lamp), sound (a whistle, a dog's bark, a guitar string), thermal or heat (a hot pan, a heater) and mechanical, the energy of moving things (a moving bicycle, a rolling ball, windmill blades).`,
      routine: `Take a short energy walk around the school with clipboards: the hall lights, the bell, a heater or a sunny window, a rolling ball on the playground. At each stop students write what they found and the kind of energy. Back in class, sort the finds into four columns and talk about things that give more than one kind (the Sun gives light and heat).`,
      note: {
        mistake: `Students call anything electric "light energy," or say a guitar gives mechanical energy because the string moves, when the question asks what you hear. Some think heat is not energy.`,
        words: `Say: "Light energy lets us see. Sound energy comes from things that vibrate. Thermal energy is heat. Mechanical energy is the energy of moving things." Ask: "Which kind of energy is it? Which kind do you hear? Which kind does a moving blade have?" On Energy All Around Us, students circle the kind of energy and check the best answer.`,
        watch: `Level 1 sorts a whistle (sound), a flashlight beam and a lamp (light), a hot pan and a heater (thermal) and a moving bicycle (mechanical). Level 2 adds a dog's bark and a rolling soccer ball, then a firefly blinking in the dark (light energy) and a toaster browning bread (thermal energy). Level 3 asks which energy you hear from a guitar string (sound) and which energy windmill blades have (mechanical), then two things at home and the energy each gives. Read the question word (see, hear, feel, move) aloud.`,
      },
    },
    '3:combine-materials': {
      title: `Combine Materials to Make Things`,
      objective: `Students choose materials for their physical properties and combine them to make something better: foam for a boat that floats, a zigzag fold that makes paper stiffer for a bridge, clay that binds sand into a stronger brick, straw that holds mud together in adobe. They plan a build and justify their choice.`,
      routine: `Give groups paper, tape, clay, sand, straws and blocks. Challenge: build the tallest tower that stands for 10 seconds. Before building, each group writes which materials they will combine and why (wide blocks for a steady base, tape to join). Then make two small sand bricks, one with clay mixed in, let them dry overnight and press on each.`,
      note: {
        mistake: `Students choose the material they like or the heaviest one for every job (iron for a toy boat), or think adding water alone makes sand stronger. Some cannot say why they chose a material.`,
        words: `Say: "We choose materials for their properties. Combining materials can make something stronger or better." Ask: "Which property do you need? Why does clay help the sand brick? Why does folding help the paper?" On Combine Materials to Make Things, students check the best answer and circle the best use for each material.`,
        watch: `Level 1 asks for the boat material (foam), what makes paper stronger (folding it into a zigzag) and what to mix into sand for a brick (clay). Level 2 adds why straw goes into adobe bricks (it holds the mud together) and best uses: rubber for the soles of shoes, steel for a bridge frame, plastic for a rain boot. Level 3 adds a toy raincoat (plastic wrap) and a plant pot that holds water (baked clay), then a plan of which materials the student will combine and why. Any reasoned plan is right.`,
      },
    },
    '3:slow-fast-earth-changes': {
      title: `Slow and Fast Changes to Earth`,
      objective: `Students sort slow changes to Earth's surface (weathering by rain, wind, ice and roots; dead plants and animals breaking down into soil) from fast ones (volcanoes, earthquakes, landslides) and explain how soil forms: rock breaks into sand and clay, and decomposed plants mix in.`,
      routine: `Put a few small rocks in a clear plastic jar with water, close it tightly and let groups shake it 100 times; pour off the water and look at the bits that came off. Then look at old leaves in a cup of soil with a hand lens. Ask: "Which changes take many years? Which happen in minutes?" Sort picture cards into slow and fast.`,
      note: {
        mistake: `Students think any change by water is fast, or that a volcano is slow because it builds a mountain over time; the page asks about the eruption itself. Some think soil was always there and does not form.`,
        words: `Say: "Weathering breaks rock very slowly. Volcanoes, earthquakes and landslides change the land fast. Soil forms from tiny bits of rock and dead plants." Ask: "Does this take minutes or many years? How did clay form?" On Slow and Fast Changes to Earth, students circle slow or fast, check the best answer and number the steps.`,
        watch: `Level 1 sorts six cards: rain wearing a mountain down, tree roots and ice in cracks are slow; lava, an earthquake and a hillside falling onto a road are fast. Level 2 adds wind wearing down a rock (slow) and volcanic ash burying a forest (fast), then what worms and fungi help an old log become (soil) and what ice widening a crack is called (weathering). Level 3 asks how clay formed and orders soil forming: a big rock sits on a hill, rain and ice crack it, the pieces break into sand and clay, dead plants mix in to make soil.`,
      },
    },
    '3:use-save-resources': {
      title: `Use and Save Natural Resources`,
      objective: `Students tell how people use natural resources (sand melted into glass, Texas cotton made into T-shirts, crushed rock mixed with cement for roads and sidewalks) and why and how to conserve them: reduce (use less), reuse (use again) and recycle (make into something new).`,
      routine: `Go on a classroom hunt for natural resources: wood in desks, sand in window glass, cotton in clothes, oil in plastic. Students label sticky notes and put them on the things. Then sort a bag of clean classroom items into reduce, reuse and recycle ideas: print fewer pages, use a jar for pencils, put a milk jug in the recycling bin.`,
      note: {
        mistake: `Students mix up reduce, reuse and recycle (a jar used for pencils called recycling), or think resources like water and trees never run out. Some think recycling makes more sand appear.`,
        words: `Say: "Reduce means use less. Reuse means use again. Recycle means make it into something new." Ask: "What is it made from? Which of the three is this? Why should we conserve?" On Use and Save Natural Resources, students check the best answer and circle reduce, reuse or recycle.`,
        watch: `Level 1 asks what is made from sand (glass), cotton (T-shirts) and crushed rock with cement (roads and sidewalks). Level 2 adds how recycling glass bottles helps (less new sand is needed), then sorts: printing only the pages you need is reduce, a jar for pencils is reuse, a milk jug in the bin and old newspapers to the center are recycle. Level 3 asks why to conserve water (fresh water can run short) and to plant new trees, sorts turning off the water while you brush (reduce), a milk jug (recycle) and a box as a toy chest (reuse), then two sentences on why to conserve.`,
      },
    },
    '3:migration-hibernation-dormancy': {
      title: `Migration, Hibernation, and Dormancy`,
      objective: `Students sort migration (animals travel to warmer places or to food: gray whales, hummingbirds, monarch butterflies, Canada geese), hibernation (a deep sleep through the cold: a groundhog, a bat) and dormancy (plants rest and stop growing: a pecan tree in winter, seeds in dry soil, tulip bulbs) and tell what about the weather causes each: cold, less rain, less food.`,
      routine: `Make three corners of the room: Migration, Hibernation, Dormancy. Read a card ("A pecan tree loses its leaves and rests in winter") and students walk to the corner, then say what about the weather caused it. Show the route monarch butterflies fly from Texas to Mexico on a map.`,
      note: {
        mistake: `Students call any winter change hibernation (a tree "hibernates"), or think migrating animals leave because they are bored. Some think dormant seeds are dead.`,
        words: `Say: "Migration is traveling. Hibernation is a deep winter sleep. Dormancy is a plant resting until it gets warm or rains." Ask: "Is it an animal or a plant? Does it travel or sleep? What about the weather causes it?" On Migration, Hibernation, and Dormancy, students circle the word and check the best answer.`,
        watch: `Level 1 sorts six cards: seeds in dry soil and a pecan tree (dormancy), a groundhog and a bat (hibernation), gray whales and hummingbirds (migration). Level 2 adds a bear in its den, tulip bulbs, an apple tree when cold weather comes (it drops its leaves and rests), Canada geese when food gets hard to find (fly to warmer places) and a groundhog in spring. Level 3 adds monarch butterflies, desert seeds in a dry spell (stay dormant until it rains) and a written example. Many scientists call a bear's winter rest a deep winter sleep, not true hibernation: accept "hibernation" as the page does.`,
      },
    },
    '3:energy-in-food-chains': {
      title: `Energy Flows in a Food Chain`,
      objective: `Students order a food chain starting with the Sun (the Sun, water plants, an insect, a frog, a heron), tell where the energy goes (arrows point from the food to the eater), and predict how removing one living thing changes the others: with no frogs, the herons have less food.`,
      routine: `Give five students picture cards (the Sun, water plants, an insect, a frog, a heron) and a ball of yarn. Starting with the Sun, pass the yarn to each in order to show energy moving along the chain. Then the "frog" lets go and sits down. Ask: "What happens to the herons now? To the insects?" Repeat with a forest chain.`,
      note: {
        mistake: `Students start the chain with the biggest animal, or think energy goes back up to the Sun. Many predict only one change when a living thing is removed, missing the animals above and below it.`,
        words: `Say: "Energy flows from the Sun to plants to the animals that eat them." Ask: "Where did the mouse's energy go? What will most likely happen to the herons if the frogs are removed? What about the insects?" On Energy Flows in a Food Chain, students number the chain and check the best answer.`,
        watch: `Level 1 numbers the pond chain (1 the Sun, 2 water plants, 3 an insect, 4 a frog, 5 a heron) and asks where a mouse's energy went when a snake ate it and a hawk ate the snake (to the snake, then the hawk). Level 2 lists the parts in another order and asks what happens to herons when frogs are removed (they will have less food). Level 3 lists them in a third order, then asks for a drawn chain with arrows starting with the Sun and what would happen without the frogs: herons have less food and insects may grow in number. The other copy uses a meadow chain (the Sun, grass, a grasshopper, a frog, a hawk) and bees: with no bees, fewer flowers make seeds.`,
      },
    },
    '3:weather-in-texas-cities': {
      title: `Weather in Four Texas Cities`,
      objective: `Students read a weather table of four Texas cities at the same time and compare air temperature, wind direction and precipitation (rain, sleet, hail or snow). Wind direction is named for where the wind comes from: a north wind blows from the north.`,
      routine: `Look at today's weather map of Texas on a weather service website. Students choose four cities and fill in a table on the board: temperature, wind from, precipitation. Ask: "Which city is warmest? Why might El Paso and Houston have different weather today?" Then partners write two comparison sentences.`,
      note: {
        mistake: `Students read "wind from the north" as the wind blowing toward the north, or subtract temperatures in the wrong order. Some think all of Texas has the same weather at the same time.`,
        words: `Say: "Wind direction tells where the wind comes from. Precipitation is water falling from clouds." Ask: "Which city is warmest? Where did the wind come from in Houston? How many degrees warmer?" On Weather in Four Texas Cities, students read the table and circle the answers.`,
        watch: `Level 1 reads an April afternoon: San Antonio was warmest (83°F), Lubbock coldest (63°F) and Dallas had thunderstorms. Level 2 reads an October morning: Brownsville warmest (80°F), the east wind in Amarillo, rain showers in Fort Worth and Brownsville 80 − 51 = 29 degrees warmer than Amarillo. Level 3 reads a January morning: Amarillo coldest (43°F), the west wind in Houston, Brownsville 62 − 43 = 19 degrees warmer than Amarillo, then two sentences comparing Brownsville and Austin. A child who is unsure points across one row with a finger.`,
      },
    },
  },
};
