'use strict';
/**
 * Teacher notes, English: the lessons of the Texas batch TX7 (English E5, 2026-12-16; placed by
 * scripts/units/year/place-ready-e5.en.curriculum-tx7.js). One note per new lesson: the 32 page types K-892 to K-902,
 * G1-898 to G1-902, G2-885, G2-886 and G3-956 to G3-969 (Level Set yck; points by scripts/units/year/add-points-tx7.en.js),
 * the further lessons of K-900, K-901, G1-902, G2-885 and G2-886 at their higher levels, and the two TEACH.tsv lessons
 * (K-669 task 1, K-644 level 1). Every note was written from what the handed-out pages print (lcs-stage-d/stage-f/
 * curr-en/tx7, a/ and b/ TEXT-DUMP.md). A note fits its sheet of the teacher guide: at most 1,900 letters, the routine
 * included. Pre-K notes: the teacher reads everything aloud; the routines are circle time, centers and real things.
 * Safety notes stay calm and factual; the child always gets a trusted adult. Vaccines are never a family's medical
 * decision to discuss in class; on bullying the teacher names the school's own way to report and never asks a child
 * to name another child in front of the class.
 */
module.exports = {
  loc: 'en',
  points: {
    // ================================================================ Kindergarten
    'K:spell-blend-words': {
      title: `Spell Words That Start With a Blend`,
      objective: `Children spell short-vowel words that begin with two consonant sounds (crab, drum, flag, sled, plum, crib), writing one letter for each sound they hear, and learn to hear whether a word starts with one sound (sun, bus) or two.`,
      routine: `Stretch a word with your arms: "c-r-a-b". Children stand up for each sound and count: four sounds, four letters. Give two letter cards, c and r, and push them together: "cr, cr, crab". Repeat with fl (flag) and dr (drum). Then say sun: children hear one sound before the vowel and sit down for the second card.`,
      note: {
        mistake: `Children hear the blend as one sound and write only the first letter (cab for crab, fag for flag), or add a vowel between the two (cerab). On the top page many put a second letter in a word like sun or bus that starts with one sound.`,
        words: `Say: "Say the word slowly. How many sounds before the vowel?" Ask: "Do you hear c and r, or only c?" Read every picture name aloud. Praise: "You wrote a letter for every sound."`,
        watch: `Level 1 shows the blend in gray to trace (c r for crib, f l for flag); the child writes the vowel and the last letter. Level 2 gives the first letter only, so the child writes the second sound of the blend too. Level 3 has empty boxes and mixes in sun and bus: the child leaves a box empty when a word starts with one sound. Note who writes four letters for a four-sound word.`,
      },
    },
    'K:problem-and-solution': {
      title: `A Story's Problem and How It Was Solved`,
      objective: `Children listen to a short story and tell its problem (what went wrong) and its solution (how it was fixed), then put the main events in order: first, next, then.`,
      routine: `Act out a tiny story with a toy: the teddy bear's kite gets stuck in a tree. Stop and ask, "What went wrong?" (the problem). Then a grown-up brings a ladder: "How was it fixed?" (the solution). Children show a sad face for the problem and a happy face for the solution. Retell with three fingers: first, next, then.`,
      note: {
        mistake: `Children name a character or the first thing that happened instead of the problem. Some call the happy ending the problem. Others retell every detail and lose the order of the main events.`,
        words: `Say: "The problem is what went wrong. The solution is how it was fixed." Ask: "What went wrong for Kit?" and "What happened first? Next? Then?" Read each story and each picture choice aloud twice.`,
        watch: `Level 1 reads Kit's Kite: the child circles the kite stuck in the tree (the problem) and Dad with the ladder (the solution). Level 2 reads Max and the Mud: the child numbers three events 1, 2, 3 and circles the problem and the solution. Level 3 reads Ana and the Rain: the child orders four events and draws the problem and the solution. Note who can say both in one sentence.`,
      },
    },
    'K:choose-a-book-and-read': {
      title: `I Choose a Book and Read on My Own`,
      objective: `Children choose a book for themselves (by the cover, a topic they like, an author they know, or with a librarian's help) and read or look at it on their own for a little longer each week, from 3 minutes a day up to 10.`,
      routine: `Set out a basket of picture books. Show how you choose: "I like this cover", "I like trucks", "I know this author." Each child chooses one book and finds a reading spot. Start a sand timer or a timer for 3 minutes; children look at their book alone, quietly. Afterward, two children show the page they liked best. Add a minute when the class is ready.`,
      note: {
        mistake: `Children take the first book they touch and swap it many times, or flip the pages fast and say they are done. Some think "reading" means only saying the words, so children who read the pictures feel they cannot read yet.`,
        words: `Say: "Why did you choose this book?" "Reading the pictures is reading too." "Keep looking until the timer ends." Read the four ways to choose aloud; the child circles one. Read each day's minutes aloud.`,
        watch: `The page is a reading record with no right or wrong answer. Level 1: circle how the book was chosen, read 3 minutes a day for one week, color the minutes, draw the cover. Level 2: two weeks, 3 then 5 minutes, and copy one word of the title. Level 3: two weeks, 6 then 10 minutes, then draw the favorite book or tell one sentence you write down. A child who stops early colors only the minutes read: praise the minutes, not the goal.`,
      },
    },
    'K:magnets-push-and-pull': {
      title: `What Does a Magnet Pull?`,
      objective: `Children guess, then test, which things a magnet pulls: things made of iron or steel (a nail, a safety pin, a paper clip), not wood, plastic, rubber or cloth. They see that two magnets can push apart or pull together.`,
      routine: `Give each table a magnet and a tray: a nail, a paper clip, a safety pin, a feather, an eraser, a wooden block, a plastic button. Children guess "yes" or "no" for each, then test and sort into two piles. Then two bar magnets: N and N push apart, N and S pull together. Children feel the push. Keep coins, keys and spoons out of the tray. Use big classroom magnets only: small loose magnets can be swallowed.`,
      note: {
        mistake: `Children think a magnet pulls everything shiny, or everything made of metal. Many think a big thing is pulled more than a small one. Some think the magnet is broken when two ends push apart.`,
        words: `Say: "Guess first. Then test." Ask: "Did the magnet pull it? What is it made of?" Read each picture name and "yes" or "no" aloud. Use "push apart" and "pull together" for two magnets.`,
        watch: `Level 1: the child circles yes or no for a ball, a safety pin, a bobby pin, a nail, a feather and an eraser. Level 2: a guess and test chart for eight things. Level 3: two magnets with N (red) and S (blue): push apart or pull together, then a drawing of how to get paper clips out of sand. Coins, keys and spoons are left out on purpose: some are pulled and some are not.`,
      },
    },
    'K:light-helps-us-see': {
      title: `Light Helps Us See`,
      objective: `Children tell that we see things only when there is light: in bright light we see colors well, in dim light things look gray and hard to see, and in the dark we cannot see them. They name things that give light: the sun, a lamp, a flashlight, a candle.`,
      routine: `Put a colorful toy in a shoebox with a lid and a small hole. Children peek in with the lid on: "What color is it?" Then open the lid a little (dim) and all the way (bright). Turn off the classroom lights for a moment, then on. Sort picture cards: gives light (sun, lamp, flashlight) or does not (apple, shoe, ball).`,
      note: {
        mistake: `Children think eyes can see in the dark if they try hard, or that a shiny thing like a mirror or a ball gives its own light. Some think a thing changes color in the dark.`,
        words: `Say: "We need light to see." Ask: "Is the room bright, dim, or dark? How does the bear look?" and "Does it give light, or does light shine on it?" Read every card aloud.`,
        watch: `Level 1 shows a teddy bear in a sunny room, a dim room and a dark closet; the child circles how the bear looks. Level 2 adds things that give light (a ball, the sun, a flashlight, a shoe). Level 3 sorts the sun, a lamp, an apple, a shoe and a candle, then the child draws a flashlight in a dark tent. Keep the dark moment short and calm for children who fear the dark.`,
      },
    },
    'K:what-is-this-place-like': {
      title: `What Is This Place Like?`,
      objective: `Children describe a place by its land (a mountain, a hill, an island, a plain), its water (a river, a lake, the ocean), its weather, and the things from the earth people use there (soil, water, trees, rocks).`,
      routine: `Build two places in the sand table: a hill and a lake on one side, a flat beach and "ocean" water on the other. Children touch and name: "This is land. This is water." Show weather cards (sunny, rainy, snowy). Then ask: "What do people use here?" Children point to soil for plants, water to drink, trees for wood.`,
      note: {
        mistake: `Children call every hill a mountain and every water a lake. Some mix up weather with land ("the sun is a place"). Others name a building as what the place is like.`,
        words: `Say: "Is it land or water? What is the weather like?" Ask: "What do people use here?" Read each word and picture aloud: mountain, hill, island, lake, river, ocean.`,
        watch: `Level 1: the child circles the lake, the island, the mountain and the hill the teacher names. Level 2 sorts cards into land, water, weather and things we use. Level 3 compares a desert town with a beach town, then the child draws one thing their own town has (land, water, or weather) and tells a partner. Note who names land, water and weather for one place.`,
      },
    },
    'K:solve-it-in-six-steps': {
      title: `Solve a Class Problem in Six Steps`,
      objective: `Children follow six steps to solve a class problem: name the problem, find out more, list ideas, think what is good and bad about each idea, choose one and try it, then check whether it worked.`,
      routine: `Hold up one ball: "We have one ball and many players." Walk the six steps on six hand-drawn cards on the floor: name it, find out more, list ideas (take turns, a timer, a game for all), think good and bad, choose and try, check. Children step from card to card with you. Try the chosen idea at recess, then check together.`,
      note: {
        mistake: `Children jump from the problem straight to a solution, or pick the idea that helps only them. Many skip the last step and never check whether the idea worked.`,
        words: `Say: "What is the problem? What else do we need to know?" Ask: "What is good about this idea? What is not so good?" and "Did it work?" Read each step card and each picture aloud.`,
        watch: `The level 1 page reads One Ball at Recess: the child circles the problem (only one ball) and numbers the six steps in order. Listen for children who want to skip "find out more" and "check": these are the new steps for Kindergarten.`,
      },
    },
    'K:germs-spread-vaccines-help': {
      title: `How Germs Spread, How We Stop Them`,
      objective: `Children tell how germs spread (dirty hands, coughs and sneezes, sharing a cup) and the habit that stops each one, and that vaccines from the doctor help the body fight some germs, so friends and family stay well too.`,
      routine: `Put a little glitter on one child's hands ("pretend germs") and shake hands down the line: the glitter spreads. Wash with soap and watch it go. Practice a cough into the elbow and each child's own cup at snack. Say simply: "Doctors give vaccines. A vaccine helps the body fight some germs." Sing the handwashing song for 20 seconds.`,
      note: {
        mistake: `Children think germs are only on things that look dirty, or that water alone washes them away. Some think a vaccine is medicine for when you are already sick.`,
        words: `Say: "Does this stop germs or spread germs?" "A vaccine helps your body fight some germs." Read each card aloud. Never ask which vaccines a child has had: that belongs to the family and the doctor.`,
        watch: `The level 1 page sorts six pictures: washing hands before snack, drinking from your own cup and getting a vaccine at the doctor's office stop germs; sharing a cup spreads them. Answer worries calmly: a shot can sting a little, and doctors and nurses keep children safe. Children from every family belong in this lesson.`,
      },
    },
    'K:sharp-and-dangerous-things': {
      title: `Things That Can Hurt: Leave It, Tell a Grown-Up`,
      objective: `Children name things that can hurt (a knife, a saw, a nail, scissors used the wrong way, a screwdriver, a hot iron), how they hurt (cut, poke, hit, burn), and the safe thing to do: leave it for a grown-up and tell a grown-up.`,
      routine: `Show picture cards, never the real things. Children sort them into two baskets: "can hurt" and "safe to play with" (a teddy bear, a crayon, a pillow). For each card that can hurt, children say "Stop! Leave it! Tell a grown-up!" with a hand up. Then practice carrying safety scissors the safe way: closed, points down, walking.`,
      note: {
        mistake: `Children think a small sharp thing (a pin, a nail) cannot hurt, or that a thing is safe when a grown-up uses it at home. Some want to pick up broken glass to help clean up.`,
        words: `Say: "Can it hurt? How: cut, poke, hit, or burn?" "Leave it for a grown-up and tell." Read each card aloud. Keep the talk calm: these things are fine for grown-ups to use with care.`,
        watch: `Level 1: can hurt or safe for a teddy bear, a saw, a knife, a nail, a crayon and a pillow. Level 2: how each thing hurts (a screwdriver pokes, scissors cut, a candle flame and a hot iron burn, a hammer hits). Level 3: a happy or sad face for safe actions, then the child draws a thing for grown-ups only. If a child tells of an injury at home, listen calmly and follow your school's way.`,
      },
    },
    'K:letter-or-word': {
      title: `Letter or Word?`,
      objective: `Children tell a printed word from a single letter and from a scribble: a word is a group of letters with no spaces inside it. (A and I are one letter and a word too; keep them for another day.)`,
      routine: `Lay out big cards: cat, s, mop, b, sun, and one scribble. Put two hoops on the floor: "letters" and "words". Children take a card, count the letters with a finger, and put it in a hoop: "One letter: a letter. Three letters together: a word." The scribble goes back in the bag: "Not a letter, not a word." Then find a word and a letter on the class name chart.`,
      note: {
        mistake: `Children call a single letter a word, or call a long word "many letters" and not a word. Some think a scribble is writing because it looks like it.`,
        words: `Say: "Point to each letter. How many?" "One letter alone is a letter. Letters together make a word." Ask: "Is it a word, a letter, or a scribble?"`,
        watch: `The page (level 1) has four rows; each row shows a word, one letter and a scribble, and the child circles the word. Its second task is the dot game of the lesson One Written Word for Each Spoken Word: the teacher reads three-word sentences and the child puts one dot under each word. Note who counts letters before choosing.`,
      },
    },
    // ================================================================ Grade 1
    '1:sort-by-property': {
      title: `Sort by Shape, Color, Texture, Size, and Weight`,
      objective: `Children sort objects by one property at a time: shape (round or not), color, texture (rough, smooth, soft), size compared with a crayon, and weight compared with a block on a balance. They tell the rule of a finished sort.`,
      routine: `Give each table a tray: a marble, a rock, a cotton ball, a block, a crayon, a leaf, a pinecone, a toy car. One rule at a time: "Round or not round." Then mix and sort again: "Rough, smooth or soft." Then hold each thing beside a crayon: longer or shorter. Put each on a pan balance against a block: heavier or lighter. A partner sorts in secret; the class guesses the rule.`,
      note: {
        mistake: `Children change the rule in the middle of a sort (two red things, then two round things). Many think a big thing is always heavier. Some sort by what a thing is for, not by a property they can observe.`,
        words: `Say: "Our rule is ___. Does it fit?" Ask: "Which property did you use?" and "Is it heavier or lighter than the block?" Use: round, rough, smooth, soft, larger, smaller, heavier, lighter.`,
        watch: `Level 1: round or not round, then red or yellow. Level 2: rough, smooth or soft for a rock, a pillow and a marble, then larger or smaller than a crayon. Level 3: heavier or lighter than a block on a balance, then the child names the rule Sam used for a sort. Note who checks weight on the balance before answering.`,
      },
    },
    '1:puddle-to-ocean': {
      title: `From a Puddle to the Ocean`,
      objective: `Children compare puddles, ponds, streams, rivers, lakes and the ocean by size, shape, color, how clear the water is, and whether it is fresh or salty.`,
      routine: `Line up four pictures on the board from smallest to biggest: a puddle, a pond, a lake, the ocean. Put a stream and a river beside them: "Their water flows." Children stand by the one the teacher describes ("It is huge and salty"). Make a mini puddle on a tray and watch it dry in the sun over the day. Stir salt into one cup of water and not the other: the ocean is salty water, a lake is fresh.`,
      note: {
        mistake: `Children think every big water is salty, or that a lake and the ocean are the same. Many think a river is just a long lake and do not see that it flows. Some think a puddle stays forever.`,
        words: `Say: "Which is bigger? Is it fresh or salty? Does it flow?" Ask: "Can you see the bottom?" Use: puddle, pond, stream, river, lake, ocean, fresh, salty.`,
        watch: `Level 1: order a puddle, a pond, a lake and the ocean by size, circle the salty one and the one that dries up. Level 2: a chart of size, shape and fresh or salt water for six bodies of water. Level 3: the color of the water and whether one can see the bottom, then the child writes how the ocean and a lake differ. Note who gives two differences.`,
      },
    },
    '1:life-cycles-bird-mammal-fish': {
      title: `Life Cycles: A Bird, a Mammal, and a Fish`,
      objective: `Children put the life cycles of a chicken (a bird), a horse (a mammal) and a fish in order and compare them: hatched from an egg or born alive, the baby's name (chick, foal, fry), and whether the baby drinks its mother's milk.`,
      routine: `Give each group three sets of picture cards: egg, chick, young chicken, hen; foal, young horse, horse; egg, fry, young fish, fish. Groups lay each cycle in a circle and walk a finger around it. Then compare: "Which ones start as an egg? Which baby drinks milk?" Show a real egg and a photo of a foal with its mother.`,
      note: {
        mistake: `Children think every baby animal hatches from an egg, or that a fish baby is a tadpole. Many call every baby a "baby" without its name. Some think a mammal is any big animal.`,
        words: `Say: "First, next, then, last." Ask: "Did it hatch or was it born alive? What is the baby called? Does it drink milk?" Use: hatch, born alive, chick, foal, fry, mammal, bird, fish.`,
        watch: `Level 1: number the stages of a fish and of a chicken. Level 2: number a horse's stages and fill in the chart (hatches or born alive, the baby's name, milk). Level 3: which animal answers each question, then the child writes one way a horse and a fish differ. The mammal on the page is a horse: keep to it.`,
      },
    },
    '1:choices-when-we-buy': {
      title: `Choices When We Buy`,
      objective: `Children tell the choices families make when they buy goods and services: a need comes before a want, the money they have sets what they can buy, the cheaper of two things that do the same job, and saving now to buy later.`,
      routine: `Set up a class store with price tags ($1 to $9) on real things: milk carton, shoes, a toy car, a kite. Give each pair $8 in play bills. Pairs choose what to buy and say why: "We need milk first." Then add a service card (a bus ride, fixing a bike). Pairs that cannot afford the kite decide: buy something now, or save.`,
      note: {
        mistake: `Children choose the toy over the need, or try to buy two things that cost more than they have. Many think a service is not something you pay for. Some think the costlier thing is always better.`,
        words: `Say: "Is it a need or a want? Is it a good or a service?" Ask: "Do you have enough money? Which costs less and does the same job?" and "Buy now or save?" Read the prices aloud. Keep talk about family money general: never ask what a family can afford.`,
        watch: `Level 1: circle the need (new shoes over a video game, milk over a toy car) and sort a good from a service. Level 2: choose two things that fit $5 and $8. Level 3: choose the best choice (the cheaper bus, fixing the car, saving for a kite, the $9 backpack), then write a choice a family makes. Note who checks the sum against the money.`,
      },
    },
    '1:symbols-of-texas-and-the-us': {
      title: `Symbols of Texas and the United States`,
      objective: `Children tell the symbols of Texas (the Texas flag, the Alamo, the mockingbird, the bluebonnet) from the symbols of the United States (its flag, the Liberty Bell, the Statue of Liberty, the bald eagle, the rose, Uncle Sam) and say what some of them stand for.`,
      routine: `Make two posters: "Texas" and "The United States". Pass out symbol cards; children tape each card on its poster and say its name. Sing a line of a patriotic song; children may sing along or listen. Then pick three cards and ask: "What does it stand for?" The Liberty Bell: freedom. The Statue of Liberty: a welcome. The Alamo: the 1836 fight for Texas independence.`,
      note: {
        mistake: `Children put every flag and every star on the Texas poster, or think the Statue of Liberty is in Texas. Many know a symbol's name but not what it stands for.`,
        words: `Say: "Is it a symbol of Texas or of our nation?" Ask: "What does it stand for?" Use: symbol, state, nation, freedom, independence. Outside Texas, put your own state's flag, bird and flower beside the national symbols.`,
        watch: `Level 1: Texas or the United States for the rose, the Alamo, the mockingbird, the Texas flag and the U.S. flag (the rose is the national flower). Level 2: what the Texas flag, the Liberty Bell, the Statue of Liberty and the Alamo stand for. Note who can say one meaning, not only one name.`,
      },
    },
    'K:solve-it-in-six-steps#g1-solve-it-in-six-steps': {
      title: `Solve It in Six Steps: Good and Bad Ideas`,
      objective: `Children use the six problem-solving steps on a class problem and weigh each idea: they find one good thing and one bad thing about each of three ideas before they choose and try one, then check whether it worked.`,
      routine: `Name a real class problem (the line to the sink is long). Write three ideas on chart paper. For each, children give a thumbs up for a good thing and a thumbs down for a bad thing; write them in two columns. Vote, try the idea for two days, then check: "Did it work? What would we change?"`,
      note: {
        mistake: `Children list only good things about the idea they like and only bad things about the others. Many forget that a choice must be tried and checked before it is called a solution.`,
        words: `Say: "Every idea has something good and something not so good." Ask: "What is good about this idea? What is a problem with it?" and "How will we know it worked?"`,
        watch: `The level 2 page matches good and bad cards to three ideas for one class problem, then the child draws the class trying the idea and checking it. Note who gives a fair good and bad point for an idea they did not choose.`,
      },
    },
    'K:germs-spread-vaccines-help#g1-germs-and-vaccines': {
      title: `How Germs Spread, and How Vaccines Help`,
      objective: `Children match each way germs spread (coughs and sneezes, hands not washed after the bathroom, shared cups) to the habit that stops it, and tell what is true about vaccines: a vaccine helps the body learn to fight some germs, and it protects other people too.`,
      routine: `Spray a little water from a spray bottle toward a paper towel to show how far a sneeze travels; then sneeze into the elbow and see the difference. Make a class chart: "Germs spread by ___. We stop them by ___." Read a short true or not true game about vaccines; children stand for true and sit for not true.`,
      note: {
        mistake: `Children think a vaccine cures a sickness you already have, or that one handwash keeps germs away all day. Many think germs spread only when someone looks sick.`,
        words: `Say: "How did the germ get there? Which habit stops it?" "A vaccine helps the body learn to fight some germs." Never ask which vaccines a child has had or talk about a family's choice: that belongs to the family and the doctor.`,
        watch: `Level 2: match each way germs spread to a habit, then draw a habit. Level 3: true or not true statements about vaccines and germs. Answer worries calmly and send medical questions home to the family's doctor.`,
      },
    },
    // ================================================================ Grade 2
    '2:reduce-reuse-recycle-replant': {
      title: `Reduce, Reuse, Recycle`,
      objective: `Children tell reduce (use less), reuse (use again) and recycle (made into something new) for paper, plastic and metal, and choose the better choice in everyday cases.`,
      routine: `Bring a bag of clean "trash": a cereal box, a plastic bottle, a can, a used sheet of paper, a cookie tin. Groups decide for each: can we use less of it, use it again, or recycle it? Make a class sort on three hoops. Then plan one class habit for a week: print on both sides, or reuse jars for markers.`,
      note: {
        mistake: `Children call every good choice "recycling". Many think putting a thing in the bin is better than using less in the first place. Some do not know what a thing is made of.`,
        words: `Say: "Use less, use again, or make it into something new?" Ask: "Is it paper, plastic, or metal?" and "Which choice makes less trash?"`,
        watch: `Level 1: reduce, reuse or recycle for six actions (printing on both sides is reduce, buttons in an old cookie tin are reuse, cans melted into new cans are recycle). Level 2: paper, plastic or metal for each thing, and the better choice (a cloth bag, the recycling bin). Note who explains why reducing comes first.`,
      },
    },
    '2:people-change-the-land': {
      title: `People Change the Land`,
      objective: `Children tell how people change the land (clear it, build homes and roads, farm it, drill for oil, build a dam) and why (for food, fuel, homes, and travel).`,
      routine: `Build a "before" landscape in a tub: soil, grass clippings, a stream of water. Children make changes one at a time: a road of sticks, a block dam, a "farm" of rows, houses of blocks. After each change ask: "What changed? Why did people do it?" Take before and after photos and compare.`,
      note: {
        mistake: `Children think the land always looked as it does now. Many name the change but not why people made it. Some think every change is bad.`,
        words: `Say: "What did the land look like before? After?" Ask: "Why did people make the change: food, fuel, homes, or travel?" Use: clear, farm, dam, drill, modify.`,
        watch: `Level 1 reads four before-and-after sentences (new homes, farming, clearing land, a dam); the child circles the change. Level 2: the change and why people made it. Note who links a change to a need.`,
      },
    },
    '2:reduce-reuse-recycle-replant#g2-conserve-and-replenish': {
      title: `Conserve and Replenish Earth's Resources`,
      objective: `Children tell conserving a resource (using less of it, like a short shower) from replenishing it (putting it back, like planting trees and grass seed or adding compost) and make a family plan for both.`,
      routine: `Plant grass seed in cups of soil with compost: "We are putting back." Then time a pretend shower with a sand timer: "We are using less." Sort action cards into two piles, conserve and replenish. Each child writes one way to conserve and one way to replenish at home.`,
      note: {
        mistake: `Children think conserve and replenish mean the same thing. Many think a resource like water is endless. Some think only grown-ups can replenish a resource.`,
        words: `Say: "Conserve: use less. Replenish: put back." Ask: "Does this action use less, or put something back?"`,
        watch: `The level 3 page sorts actions as conserve or replenish (planting grass seed and adding compost replenish; a short shower conserves), then the child writes a family plan. Note who gives a fitting example of each.`,
      },
    },
    'K:solve-it-in-six-steps#g2-solve-it-in-six-steps': {
      title: `Solve It in Six Steps: Write the Plan`,
      objective: `Children write all six problem-solving steps for a problem in their school or community: name the problem, gather information, list and weigh options, choose and carry out a solution, and evaluate whether it worked.`,
      routine: `Read a real school problem (a long lunch line, a messy library corner). Small groups take one step each and report: what is the problem, what do we need to find out, what could we do, what is good and bad about each, what will we try, how will we check. Put the six steps on one chart and carry out the plan for a week.`,
      note: {
        mistake: `Children write a solution as the problem ("we need more lunch helpers"). Many skip gathering information and the last step, evaluating.`,
        words: `Say: "First name the problem without a solution in it." Ask: "What do we need to find out? How will we know it worked?" Use: gather information, options, advantages, disadvantages, evaluate.`,
        watch: `The level 3 page reads The Long Line; the child writes all six steps for it. Note who writes a check that can really be measured (the line is shorter, it takes fewer minutes).`,
      },
    },
    '1:symbols-of-texas-and-the-us#g2-state-and-national-symbols': {
      title: `State and National Symbols, Birds, and Flowers`,
      objective: `Children name state and national symbols and what they stand for, the state bird and flower of Texas (the mockingbird and the bluebonnet), the national bird and flower (the bald eagle and the rose), and Uncle Sam, and explain why the Alamo matters.`,
      routine: `Hold a symbol riddle game: "I am a big bird. I stand for our nation. Who am I?" (the bald eagle). Children answer with the symbol card. Then partners pick one symbol and explain it to the class in one sentence. Outside Texas, add your own state's bird and flower.`,
      note: {
        mistake: `Children mix up the state bird and the national bird, or the state flower and the national flower. Many think Uncle Sam was a real president.`,
        words: `Say: "Is it a state symbol or a national symbol? What does it stand for?" Use: symbol, patriotic, state, national, independence.`,
        watch: `The level 3 page asks about the Statue of Liberty, Uncle Sam, the bald eagle, the bluebonnet, the mockingbird and the rose, then the child writes why the Alamo is a symbol of Texas. Note who explains a meaning in their own words.`,
      },
    },
    // ================================================================ Grade 3
    '3:word-partners-in-a-text': {
      title: `Synonyms, Antonyms, Homophones, Homographs, and Idioms`,
      objective: `Students find antonyms, synonyms, homophones, homographs and idioms in a text, tell what each pair means there, use a homograph both ways in sentences, and say an idiom in plain words.`,
      routine: `Post five word-kind cards on the wall. Read sentences aloud ("We won and they lost", "I ate eight grapes", "She has a tear in her coat and a tear on her cheek", "I feel under the weather"). Students walk to the card that fits and explain. Then pairs write a sentence for each meaning of row and act out one idiom.`,
      note: {
        mistake: `Students mix up homophones (sound alike, spelled differently) and homographs (spelled alike, sound or mean differently). Many read an idiom word for word.`,
        words: `Say: "Same meaning, opposite meaning, same sound, same spelling, or a saying?" Ask: "What does it mean in this sentence?" Use: synonym, antonym, homophone, homograph, idiom.`,
        watch: `Level 1 labels five sentences with one kind each. Level 2 marks numbered pairs in The Class Play with the kind and the meaning. Level 3 uses A Day at the Lake, two sentences for row, and "Hold your horses" in plain words. Note who explains the meaning, not only the label.`,
      },
    },
    '3:read-mark-and-fix': {
      title: `Read, Mark, and Fix What I Do Not Understand`,
      objective: `Students notice when they stop understanding and fix it: they reread, read on, use what they know, or ask a question. They mark a text as they read and correct a wrong idea with words from the text.`,
      routine: `Think aloud as you read a short article to the class; stop at a hard spot: "Wait, I lost it. I'll reread." Show the margin marks on a chart (I knew this, I wonder, surprising, I reread this). Students read a copy of a short text and mark it with sticky notes, then share one fix they used.`,
      note: {
        mistake: `Students read to the end even when nothing makes sense. Many think good readers never reread. Some mark every sentence, so the marks show nothing.`,
        words: `Say: "Stop when it stops making sense." Ask: "Which fix will you try: reread, read on, or ask a question?" and "Which words in the text show the right idea?"`,
        watch: `Level 1 reads Night Flyers and asks which fix fits each stop. Level 2 marks Maya and Pepper, answers two questions and asks one more. Level 3 reads Ship of the Desert and fixes a wrong idea about a camel's hump with words from the text. Note who quotes the text in the fix.`,
      },
    },
    '3:rhyme-scheme-and-sound-devices': {
      title: `Rhyme Scheme and Sound Devices`,
      objective: `Students name the rhyme scheme of a poem (AABB, ABAB, ABCB), count its stanzas and lines, and find sound devices: onomatopoeia, alliteration and a repeated line.`,
      routine: `Read a short poem aloud twice. Students clap at each rhyme. Write A beside the first line ending and B for a new sound; label the poem together. Then read a line with a sound word (tap, buzz) and a line where words start with the same sound. Groups write a two-line AABB rhyme and read it with a sound word.`,
      note: {
        mistake: `Students give each line a new letter even when it rhymes, or count stanzas as lines. Many think any repeated sound is a rhyme. Some call any loud word onomatopoeia.`,
        words: `Say: "Same ending sound, same letter." Ask: "How many stanzas? How many lines?" Use: stanza, line, rhyme scheme, onomatopoeia, alliteration, repetition.`,
        watch: `Level 1: Rainy Day, AABB, two stanzas, eight lines. Level 2 adds Saturday Breakfast (ABAB) and asks for the onomatopoeia and the repeated line in Rainy Day and the alliteration in Saturday Breakfast. Level 3 compares three poems (AABB, ABAB, ABCB) and asks the student to explain the sound word crunch. Note who reads the line endings aloud before labeling.`,
      },
    },
    '3:first-or-third-person': {
      title: `First Person or Third Person?`,
      objective: `Students tell first-person point of view (I, me, my, we: the narrator is in the story) from third person (he, she, they and names: the narrator is outside), look outside quotation marks for the clue, and rewrite a sentence in the third person.`,
      routine: `Tell the same small event twice: "I dropped my lunch" and "Sam dropped his lunch." Students point to themselves for first person and point away for third person. Then show a sentence where a character says "I" inside quotation marks: the narrator is still outside. Pairs rewrite one I-sentence about a classmate's made-up character.`,
      note: {
        mistake: `Students call a passage first person when a character says "I" in dialogue. Many look only at the first word. Some think third person must use "he".`,
        words: `Say: "Who is telling the story? Is the narrator in it?" Ask: "Which clue words show it? Are they inside or outside the quotation marks?" Use: narrator, first person, third person.`,
        watch: `Level 1 labels six passages first or third person. Level 2 circles the clue words and who tells each passage. Level 3 adds the quotation-mark trap and a rewrite of "I lost my mitten at recess" about Sam. Note who checks the words outside the quotes.`,
      },
    },
    '3:authors-tools': {
      title: `An Author's Tools: Imagery, Similes, Sound Words`,
      objective: `Students name the tool an author used (imagery, a simile, onomatopoeia), tell why the author used it (to help us see, hear or feel something, to show how quiet or how fast), and write a simile of their own.`,
      routine: `Read three sentences aloud: "My legs felt like wet noodles", "Buzz went the bee", "the hot, golden sand". Students act out what each makes them feel or hear. Name each tool. Then give a plain sentence ("The dog was fast.") and groups make it better with a simile; read them aloud.`,
      note: {
        mistake: `Students call any describing word a simile, or any word in a poem imagery. Many name the tool but cannot say why the author used it.`,
        words: `Say: "What did the author want you to see, hear, or feel?" Ask: "Which tool is it, and why is it there?" Use: imagery, simile, like, as, onomatopoeia, purpose.`,
        watch: `Level 1 names the tool in five passages. Level 2 adds why the author used it. Level 3 reads Pancake Morning, explains one tool and rewrites "The baby was small." with a simile. Note who explains the purpose.`,
      },
    },
    '3:write-poems-with-craft': {
      title: `Write a Poem With Craft`,
      objective: `Students plan a poem with sense words and a rhyme pattern, then write two or three stanzas, rhyming or not, with a title, a simile and a sound word, and check them against a craft list.`,
      routine: `Take a short sense walk around the school yard: students jot what they see, hear, smell and feel. Read the model poem aloud. Students pick a topic, list sense words, and write a first stanza. Partners read it aloud and check the craft list: a title, a simile, a sound word. Share in a poetry circle at the end of the week.`,
      note: {
        mistake: `Students force a rhyme that makes no sense, or write a story with line breaks. Many forget the title or use no sense words at all.`,
        words: `Say: "Does the rhyme make sense? Can we see, hear, or feel it?" Ask: "Where is your simile? Your sound word?" Use: stanza, rhyme, unrhymed poem, simile, onomatopoeia.`,
        watch: `Level 1: a plan with sense words, then three couplets finished with the bank word that rhymes and makes sense (plate, hot, asleep). Level 2: two AABB stanzas with a simile and a sound word, after the model Recess. Level 3: two or three stanzas, rhymed or unrhymed, after the model My Dog Rufus. Note who chooses words for effect.`,
      },
    },
    '3:pronoun-cases': {
      title: `Pronoun Cases: She or Her, They or Them`,
      objective: `Students choose the pronoun case that fits by its job in the sentence: doing the action (she, they, we), receiving it (her, them, us), or showing who owns something (his, theirs), and fix wrong pronouns in a draft.`,
      routine: `Write "___ ran to the store" and "The dog chased ___" on the board. Students hold up a card: She or her, They or them. Play the cover-up trick: cover "Jake and" in "Jake and me ran" and read it again: "me ran" sounds wrong, so "Jake and I ran." Pairs fix three sentences on sticky notes.`,
      note: {
        mistake: `Students write "Jake and me ran" or "for Jake and I". Many choose by what sounds polite, not by the pronoun's job. Some confuse their and theirs.`,
        words: `Say: "Is the pronoun doing the action, receiving it, or owning something?" "Cover the other name and read it again." Use: subject, object, possessive.`,
        watch: `Level 1: choose from two pronouns in The Lemonade Stand and Grandpa's Photos. Level 2: choose from three and sort pronouns by their job. Level 3: fix four mistakes in a Field Day draft (Jake and me ran, Him fell, for Jake and I, them gave). Note who uses the cover-up trick.`,
      },
    },
    '3:drought-and-flood': {
      title: `Drought and Flood: Thrive, Perish, or Move`,
      objective: `Students tell which living things thrive, perish or move to a new place when a drought or a flood changes their home, and explain why with "because".`,
      routine: `Set up two trays: one with dry soil and no water, one flooded. Put picture cards of living things beside each: a fish, ducks, mesquite, prickly pear, young corn, crawfish, an armadillo, frogs. Groups decide what each does: thrives, perishes or moves, and say "because". Keep talk calm and factual: people get help and warnings in floods and droughts.`,
      note: {
        mistake: `Students think every living thing dies in a drought or a flood. Many forget that some animals move away. Some give a result without a reason.`,
        words: `Say: "Does it thrive, perish, or move? Because ___." Ask: "What does it need that changed?" Use: drought, flood, thrive, perish, move to a new place.`,
        watch: `Level 1 reads The Pond in the Drought (San Angelo): the fish perish, the ducks move, the mesquite and the prickly pear thrive. Level 2 reads Flood on the Bayou (Houston): young corn perishes, crawfish and frogs thrive, armadillos move. Level 3 asks for "because" answers. If a student has lived through a flood, listen calmly and offer a trusted adult.`,
      },
    },
    '3:texas-fossils': {
      title: `Fossils of Texas`,
      objective: `Students tell what common Texas fossils came from (dinosaur tracks at Glen Rose, the devil's toenail oyster, petrified palmwood, mammoth bones near Waco) and what each shows Texas was like long ago: a muddy shore, a warm wet forest, a grassland, a shallow sea.`,
      routine: `Press a toy animal's feet and a shell into play dough to make "fossils"; trade and guess what made them. Show photos of the Glen Rose tracks, a devil's toenail and palmwood. On a Texas map, mark where each was found. Ask: "If a sea shell is found on dry land, what was there long ago?"`,
      note: {
        mistake: `Students think a fossil is the animal itself, or that the land always looked as it does now. Many cannot link a fossil to the environment it shows.`,
        words: `Say: "What living thing made it? What was the place like then?" Use: fossil, track, imprint, environment, long ago, petrified.`,
        watch: `Level 1 matches each fossil to its living thing. Level 2 matches each to its environment (a muddy shore, a warm wet forest, a grassland near Waco, a shallow sea near Fort Worth). Level 3 reads a map of Glen Rose, Waco, Austin and Livingston and asks for writing about one site. Outside Texas, add a fossil from your state.`,
      },
    },
    '3:people-goods-ideas-move': {
      title: `How People, Goods, and Ideas Move`,
      objective: `Students tell whether people, goods or ideas move in an example, what helps movement (rivers, coasts, flat land, a shared language) or makes it harder (mountains, deserts, a new language), and how a good and an idea came to their community.`,
      routine: `Lay a big map on the floor with a river, mountains, a coast and a desert drawn on paper. Students carry cards (a person, a box of goods, a recipe card for an idea) across the map and say what helps or blocks them. Then talk: where did a food we eat or a game we play come from?`,
      note: {
        mistake: `Students think only people move. Many think ideas need a vehicle. Some think mountains and deserts never stop movement.`,
        words: `Say: "Is it people, goods, or an idea? What helps it move? What makes it harder?" Use: movement, goods, ideas, culture, port, barrier.`,
        watch: `Level 1: people, goods or ideas for the Port of Houston, a family moving from Mexico to San Antonio, retirees moving to the Rio Grande Valley, and kolaches from Czech settlers. Level 2: helps or makes harder for seven features. Level 3 asks students to write how a good and an idea came to their community. Students from every background belong in this talk.`,
      },
    },
    '3:adapt-or-modify': {
      title: `People Adapt to or Modify the Land`,
      objective: `Students tell how people adapt to deserts, mountains, wetlands and plains (thick adobe walls, houses on stilts, storm shelters) or modify them (canals, tunnels, levees, rows of trees against the wind), and compare two communities.`,
      routine: `Show four landform photos. Groups get a problem card for each (hot sun, floods, strong wind, steep rock) and design a fix with blocks or drawings. Then sort the fixes: "We changed ourselves" (adapt) or "We changed the land" (modify). Compare El Paso with a Gulf Coast town on a T-chart.`,
      note: {
        mistake: `Students mix up adapt and modify. Many think only modern machines change land. Some think people in one place live the same way everywhere.`,
        words: `Say: "Did people change how they live, or did they change the land?" Use: adapt, modify, desert, wetland, plains, levee, canal.`,
        watch: `Level 1 matches each way to its place (a tunnel through mountains, tree rows on the plains, canals in the desert, stilts in a wetland). Level 2 sorts adapt or modify. Level 3 compares El Paso and a Gulf Coast town. Note who gives a reason tied to the land.`,
      },
    },
    '2:people-change-the-land#g3-people-change-the-land': {
      title: `How Changing the Land Shapes a Place`,
      objective: `Students sort changes people make to the land into building new homes, conservation and pollution, and explain the effects of one change on the landscape and the people and animals who live there.`,
      routine: `Show two aerial photos of the same place years apart. Students list what changed. On a T-chart write the change and its effect. Then sort action cards into three groups: building new homes, conservation, pollution. Each student writes the effect of new homes on a field and its animals.`,
      note: {
        mistake: `Students think every change is pollution, or that conservation is not a change. Many name a change but not its effect.`,
        words: `Say: "What changed? What effect did it have?" Use: modify, effect, conservation, pollution, landscape.`,
        watch: `The level 3 page sorts changes into building new homes, conservation and pollution, then asks for writing about the effect of new homes. Note who names an effect on people and one on animals or plants.`,
      },
    },
    '3:why-communities-formed': {
      title: `Why People Formed Communities`,
      objective: `Students tell three reasons people formed communities: security and laws, religious freedom, or material well-being (land, food, jobs), using true stories from Texas and the United States.`,
      routine: `Read three short true stories aloud. After each, students hold up a card: a shield (security and laws), a heart (freedom to worship), or a basket (land, food, jobs). Then groups research when and why their own town or city began, and share one reason with the class.`,
      note: {
        mistake: `Students think people moved only for jobs. Many think a community began with one person. Some confuse why people came with what they built.`,
        words: `Say: "Why did they come together here?" Use: community, colony, security, laws, religious freedom, material well-being.`,
        watch: `Level 1: families on the rich soil of the Brazos River (material well-being), Stephen F. Austin's rules for his colony (security and laws), the Pilgrims in 1620 (religious freedom). Level 2 sorts six examples. Level 3 adds Penn in 1681, Mormon pioneers in 1847, Fort Parker and railroad towns, then the student writes about their own community. Say that Native nations already lived on these lands (the Wampanoag at Plymouth; the Caddo, Tonkawa, Karankawa and Comanche in Texas).`,
      },
    },
    '3:say-no-to-unhealthy-eating': {
      title: `Say No to an Unhealthy Eating Choice`,
      objective: `Students refuse an unhealthy eating choice in three steps (say no, give a reason, suggest something else) and tell which body system a habit affects most: milk and yogurt build bones, too many salty chips strain the heart, a skipped breakfast leaves the brain without fuel.`,
      routine: `Model a refusal with a puppet: "Want a third cupcake?" "No, thanks. Two is plenty. Want to dance?" Students practice in pairs with situation cards, each time using all three steps. Then match habit cards to body pictures: bones, muscles, brain, heart.`,
      note: {
        mistake: `Students say no but give no reason, or a reason that shames the other person. Many think one treat is harmful. Some think a body system is only one organ.`,
        words: `Say: "No, plus a reason, plus something else to do." Ask: "Which part of the body does this habit help or hurt?" Never talk about any child's weight or size, and never call a food bad: talk about everyday foods and sometimes foods. Some children cannot choose to eat breakfast: never ask who ate, and name the school breakfast.`,
        watch: `Level 1: the best refusal in four situations (no, reason, other choice). Level 2: the body part each habit affects most, plus two refusals. Level 3: two refusals and the student's own script. Note who includes all three steps.`,
      },
    },
    '3:respond-to-bullying': {
      title: `Respond to Bullying, in Person and Online`,
      objective: `Students respond to bullying of themselves or others, in person and online: say stop, walk away, do not answer back online, save the message, block, stand by the person who was bullied, and tell a trusted adult. They tell bullying (on purpose, again and again) from an accident.`,
      routine: `Name your school's way to report bullying and show where it is. Act out scenes with puppets: name-calling on the bus, a mean group chat. Students choose helpful responses and practice: "Stop. That's not okay." Then "Come sit with us." Make a class chart: in person, online, and the trusted adults who help.`,
      note: {
        mistake: `Students think hitting back or posting back is brave. Many think telling an adult is tattling. Some call any accident bullying.`,
        words: `Say: "Is it on purpose, again and again? Then it is bullying." "Telling a trusted adult is getting help." Keep the talk about actions, never about real classmates: never ask a child to name another child in front of the class.`,
        watch: `Level 1: helpful or not helpful responses (telling a teacher, standing by the child; not hitting back or sending a mean message). Level 2: the best response for a snack, a group chat, recess and the bus. Level 3: bullying or not, then a plan for online and in person with a trusted adult. If a student shares a real case, follow your school's way.`,
      },
    },
    // ================================================================ Pre-K theme weeks
    'K:my-new-words#p-zoo': {
      title: `Zoo: My New Words From a Story`,
      objective: `Children learn new words from the week's read-aloud (enormous, striped, prickly, spotted, frightened) by finding their pictures, and use them in a sentence and in play.`,
      routine: `Read the page's story aloud and act out each new word: stretch tall for enormous, trace stripes on your arm for striped. Put the words on picture cards at the zoo center. When a child uses a word in play, say it back: "Yes, the elephant is enormous!" Add a word card to the word wall each day.`,
      week: [
        `Read the zoo story; act out enormous and striped with arms and fingers.`,
        `Level 1 page: listen to the story; circle the picture for each new word.`,
        `Zoo center: find something enormous and something striped; say the word.`,
        `Level 2 page: circle the picture; tell a sentence with the word; teacher writes it.`,
        `Word wall: each child uses one new word in a sentence at circle time.`,
      ],
      check: `Uses a new word from the read-aloud in a sentence or in play`,
      note: {
        mistake: `Children point to any big animal for enormous, or say "striped" for spotted. Many understand a word but do not use it on their own.`,
        words: `Say: "Our new word is enormous. Enormous means very, very big." Ask: "Can you show me something enormous?" Read every word and the story aloud; the child does not read.`,
        watch: `Level 1 reads a short zoo story and asks the child to circle the picture for each new word, then draw one. Level 2 asks for a sentence with each word, which the teacher writes. Any sentence that uses the word with its meaning is a success.`,
      },
    },
    'K:scientist-tools#p-bugs': {
      title: `Bugs: Scientist Tools`,
      objective: `Children use simple science tools to learn about things: a hand lens to look closer, a balance to find which is heavier, a ruler to see how long, a measuring cup to see how much.`,
      routine: `Set out a hand lens, a pan balance, a ruler and a measuring cup at the science table with leaves, rocks, plastic bugs and water. Show each tool: "A hand lens makes things look bigger." Children try each tool and say what they found: "This rock is heavier." Wash hands after handling leaves and rocks.`,
      week: [
        `Meet the tools: hand lens, balance, ruler, measuring cup. Say each name.`,
        `Level 1 page: circle the tool for each question; the teacher reads them.`,
        `Science table: look at a leaf through a hand lens; draw what you see.`,
        `Level 2 page: draw with the hand lens; weigh two things on a real balance.`,
        `Bug walk with a hand lens: look, never touch (fire ants sting); tell a friend one thing you saw.`,
      ],
      check: `Chooses and uses a hand lens or a balance to answer a question`,
      note: {
        mistake: `Children use the ruler for weight or look through the hand lens from too far away. Many think the bigger thing is always heavier before they try the balance.`,
        words: `Say: "Which tool helps us find out?" Ask: "Which side went down? That one is heavier." Read every question aloud.`,
        watch: `Level 1 asks four questions (which rock is heavier, a tiny bug, how much water, how long is a worm); the child circles the tool. Level 2 asks the child to draw what a real hand lens shows and what a real balance shows. Watch who holds the hand lens close to the object.`,
      },
    },
    'K:name-solid-shapes#p-construction': {
      title: `Construction: Name a Solid Shape`,
      objective: `Children name the solid shapes sphere, cube, cylinder and cone, and find each one in a thing of the same shape: a ball, a number cube, a can, a party hat.`,
      routine: `Put a ball, a block, a can and a party hat in a feely bag. A child feels one and guesses: "It rolls and has no corners: a sphere." Then build at the block center with solids: "Hand me a cylinder for a post. A cone for the roof." Name each shape as children build.`,
      week: [
        `Feely bag: feel a ball, a block, a can and a party hat; name each solid.`,
        `Shape hunt: find a sphere, a cube, a cylinder and a cone in the room.`,
        `Name a Solid Shape page: match each solid to its thing; say its name.`,
        `Block center: build a tower; name each solid you use.`,
        `Show and tell: each child finds a solid shape in the room, or brings one from home, and names it.`,
      ],
      check: `Names at least one solid shape: sphere, cube, cylinder or cone`,
      note: {
        mistake: `Children call a sphere a circle and a cube a square: they use flat-shape names for solids. Some call every solid "a block".`,
        words: `Say: "This is a sphere. It rolls everywhere." "This is a cube. It has flat sides and corners." Read every name aloud as the child colors.`,
        watch: `The page (level 1) shows four solids to match to a ball, a number cube, a soup can and a party hat, then eight upright solids to color by the color code while saying their names. Note who uses the solid name, not the flat-shape name.`,
      },
    },
  },
};
