'use strict';
/**
 * Teacher notes, English: the lessons of the curriculum batch T1 (English E5, 2026-12-14; placed by
 * scripts/units/year/place-ready-e5.en.curriculum-t1.js). One note per lesson:
 *   - the 40 new page types of T1 (Level Set yca; points added by scripts/units/year/add-points-t1.en.js): Grade 3 area
 *     (unit squares, splitting a rectangle), the Kindergarten boat problem, Grade 2 and Grade 3 civics, economics,
 *     geography and history, Grade 2 and Grade 3 health (NHES);
 *   - Kindergarten: drawing shapes on dot paper (K.G.B.5) in Shapes All Around;
 *   - 13 preschool objectives (Head Start ELOF / the preschool band of the triage) as a SECOND lesson of a daily block
 *     of a preschool theme week: their `week` (five day lines) and `check` (the observation checklist line) as the
 *     theme blocks of scripts/units/notes/en-theme-p.js have them.
 * Every note was written from what the pages print (lcs-stage-d/stage-f/curr-en/t1/TEXT-DUMP.md, after the US review
 * REVIEW-T1.tsv was applied); the preschool notes from the page types the theme block hands out. Every lesson has its
 * hands-on routine. A note fits its sheet of the teacher guide: about 1,850 letters in all, the routine included.
 */
module.exports = {
  loc: 'en',
  points: {
    // ---------------------------------------------------------------- Grade 3 math: Area and Perimeter
    '3:unit-squares': {
      title: 'Measure Area With Unit Squares',
      objective: 'Children pick out the unit square, find an area by counting the unit squares that cover a rectangle, and tell a covering with no gaps and no overlaps from one that has them.',
      routine: 'Give each pair a bag of 1-inch square tiles and three paper rectangles: 2 by 3, 3 by 3, and 2 by 4 inches. Pairs cover each rectangle edge to edge, count the tiles, and record "Area = 6 square units." Then show one covering with a gap and one with a tile on top of another; pairs say why each count is wrong and fix it before the page.',
      note: {
        mistake: 'Children count the tiles of a covering that has a gap or an overlap and call that the area. Some pick a long tile or a small square as the unit square because it looks square enough, and some write a number with no unit.',
        words: 'Say: "A unit square is 1 unit long on every side." Ask: "Is every part covered? Is any tile on top of another?" Say: "Count the unit squares and name the unit: 6 square units." On Measure Area With Unit Squares, children circle the one tile that is 1 unit on every side, write the area of three tiled rectangles, and circle the rectangle covered with no gaps and no overlaps, crossing out the others.',
        watch: 'Right: the circled tile is the 1-by-1 one, each area is the number of unit squares with "square units," and only the covering with no gaps and no overlaps is circled. Level 3 adds a fifth tile and one more line: a figure covered by 12 unit squares has an area of 12 square units. A child who counts a covering with a gap tiles it again with real tiles.',
      },
    },
    '3:area-split-rectangle': {
      title: 'Split a Rectangle to Find Its Area',
      objective: 'Children split a rectangle into two smaller rectangles, find both areas and add them, and see that 6 × 5 = 6 × 2 + 6 × 3 (the distributive property in an area model).',
      routine: 'Give pairs 1-centimeter grid paper and two colored pencils. Each pair cuts out a 6-by-8 rectangle, draws one straight line across it along a grid line, and colors the two parts in two colors. They write the two facts (for example 6 × 3 and 6 × 5), add the two areas, and check the sum against 6 × 8 = 48. Pairs compare: different splits, the same area. Post the rectangles in a row.',
      note: {
        mistake: 'Children multiply the wrong lengths (2 × 3 instead of 6 × 2) or add the side lengths instead of the areas. On their own split, some draw a line that does not follow the grid, so a part is not a rectangle.',
        words: 'Say: "The line makes two smaller rectangles. Find each area, then add." Ask: "How long is each part? How wide? Is the width the same for both parts?" Say: "6 × 5 is the same as 6 × 2 plus 6 × 3." On Split a Rectangle to Find Its Area, Level 1 rectangles come split, with a check line; Level 2 says where to draw the line (6 × 2 and 6 × 3); on Level 3 children split 7 × 10, 5 × 8, and 4 × 9 their own way. Levels 2 and 3 end with "Splitting a rectangle helps because ___."',
        watch: 'Right: the two parts add up to the whole (12 + 18 = 30, 18 + 30 = 48). On Level 3 any split along a grid line is right when its two facts add to 70, 40, and 36. A strong "because": a hard fact becomes two easier facts, like 4 × 9 as 4 × 5 + 4 × 4.',
      },
    },
    // ---------------------------------------------------------------- Kindergarten science: Sink, Float, and Build a Boat
    'K:boat-problem': {
      title: 'A New Problem: What Must the Boat Do?',
      objective: 'Children listen to a problem (a toy bear, then ten pennies, must cross the water and stay dry), tell what the boat must do (float, keep water out, be big enough), and choose the question that helps solve it.',
      routine: 'Set a tub of water on a towel. Show the toy bear and ten pennies, and children tell what a boat for each must do. Pairs shape a 6-inch square of aluminum foil into a boat, then add pennies one at a time while the class counts. When water comes in or a penny falls, pairs say what the boat must do better. Wipe spills at once, and keep pennies away from mouths.',
      note: {
        mistake: 'Children jump to building and skip saying what the boat must do. On the page some circle the nicer-looking boat instead of the one that floats or stays dry, and some pick the question about the bow or the shiny pennies, which does not help solve the problem.',
        words: 'Say: "Engineers first ask: what must it do?" Ask: "Must the boat float? Must it keep water out? Is it big enough for the bear?" "Which question helps us build: what color the bow is, or how heavy the bear is?" On What Must the Boat Do?, read the problem and each line aloud; for each thing the boat must do, children circle the picture that shows it, then circle the question that helps.',
        watch: 'Right: the boat that floats, the boat with no water inside, the boat big enough for the bear, and "How heavy is the bear?" Level 1 has two pairs and no question. On Level 3 the problem is ten pennies; the child tells what the boat must do and the teacher writes it on the line.',
      },
    },
    // ---------------------------------------------------------------- Kindergarten math: Shapes All Around
    'K:draw-shapes': {
      title: 'Draw and Build Shapes',
      objective: 'Children build shapes from sides and corners with sticks and clay, then draw named shapes by joining the dots on dot paper.',
      routine: 'Give each child craft sticks (or straws) and small balls of clay or play dough for corners (check for wheat allergies first). Call a shape: children build a triangle (3 sticks, 3 corners), a square (4 sticks of the same length, with square corners), and a rectangle (2 long sticks, 2 short ones, with square corners). They count the sides and corners aloud, then trace the shape in the air with a finger before the page. Wash hands after the dough.',
      note: {
        mistake: 'Children draw a shape with a gap at a corner, so it is not closed, or draw a square with two long sides. Some count a corner twice and say a triangle has four.',
        words: 'Say: "A shape is closed: every side meets the next one at a corner." Ask: "How many sticks did you need for a triangle? How many corners?" "Are all four sides of the square the same length?" On Draw 2D Shapes on Dot Paper, read each shape name aloud; children join the dots to draw it, starting at the thick line where the page gives one.',
        watch: 'Right: closed shapes with straight sides from dot to dot, the right number of sides (3 for a triangle, 4 for a square or a rectangle), and a square with four sides of the same length and square corners. A child who leaves a gap builds that shape again with sticks and checks that every corner is joined.',
      },
    },
    // ---------------------------------------------------------------- Grade 2 social studies: Our Class and Our Community
    '2:who-does-what-in-town': {
      title: 'Who Does What? Working Together in Town',
      objective: 'Children read a short story about a town event, match each job to the people who do it, name the leader in charge, and tell how working together makes the community better.',
      routine: 'Plan a real class Book Swap. Write four jobs on cards (bring a book from home or pick one from the class give-away box, sort the books into boxes, make signs, put the books away after) and give each to a group. The teacher is the leader who plans the swap and picks the day. Children say who does each job and what would happen if one group did nothing. Hold the swap at the end of the week.',
      note: {
        mistake: 'Children think the leader does all the work, or match a job to whoever is named beside it on the page. Some call the volunteers the leader because they do the most work.',
        words: 'Say: "In a community, many people share the jobs, and a leader plans and decides." Ask: "Who gives the books? Who sorts them? Who picks the date?" "What would happen if no one sorted the books?" On Who Does What? Working Together in Town, children read The Book Sale at the Library (in a sample town) and draw a line from each job to the people who do it. Level 3 has a new story, Clean-Up Day at Pine Park, and a line about a class job.',
        watch: 'Right on the book sale: families give finished books, the head librarian plans the sale and picks the date, volunteers sort the books into boxes, our class makes the price signs, and the leader in charge is the head librarian. At Pine Park, the mayor picks the day and asks people to help, volunteers pick up the litter, and city workers haul the bags away. Any real class job with a reason is right.',
      },
    },
    // ---------------------------------------------------------------- Grade 3 social studies: How Our Government Works
    '3:citizens-take-part': {
      title: 'How Citizens Take Part in a Democracy',
      objective: 'Children match the ways citizens take part (vote, pay taxes, serve on juries, speak at meetings, volunteer, obey laws) to why a democracy needs each, and name a way a third grader can take part now.',
      routine: 'Hold a short class town meeting on a real question, such as how to use the last 15 minutes on Friday. Two children speak for each idea at a council table, everyone listens, then the class votes by secret ballot and counts aloud. Afterward, list on chart paper what the class did (spoke, listened, voted, accepted the result) beside what grown-up citizens do.',
      note: {
        mistake: 'Children think voting is the only way to take part, or that children cannot take part at all. Some mix up the reasons and match paying taxes to "Leaders hear what people need."',
        words: 'Say: "In a democracy, the people rule. It works only when citizens take part." Ask: "Who pays for schools, parks, and roads?" "How do leaders find out what people need?" "Who helps decide court cases?" On How Citizens Take Part in a Democracy, children draw a line from each way citizens take part to why a democracy needs it; Levels 2 and 3 add one way a third grader can take part now.',
        watch: 'Right: paying taxes, schools, parks, and roads get paid for; voting once they are 18, the people choose their leaders; speaking at a town council meeting, leaders hear what people need; serving on juries, ordinary citizens help decide court cases; volunteering at a food bank, people solve community problems together; obeying the laws, the community stays safe and orderly. Accept a real way to take part now: a class vote, a food drive, picking up litter.',
      },
    },
    // ---------------------------------------------------------------- Grade 3 social studies: Citizens, Rules and Laws
    '3:working-together-benefits-challenges': {
      title: 'Working Together: Benefits and Challenges',
      objective: 'Children sort short cards about families, workplaces, volunteers, and a town government into benefits and challenges of working together, name the group on each card, and tell how to solve one challenge.',
      routine: 'Run a two-round index-card tower challenge. Round 1: each child builds a tower alone for two minutes. Round 2: groups of four build one tower together, with one child as the planner. Measure every tower. Then list on a T-chart what helped (more hands, shared ideas, one job each) and what was hard (agreeing, waiting, someone left out).',
      note: {
        mistake: 'Children call any hard thing a challenge of working together, even when the group is not the cause, or call a card a benefit because it ends happily. Some circle volunteers for every group of neighbors.',
        words: 'Say: "A benefit is something good about working together. A challenge is something hard about it." Ask: "Who is working together on this card: a family, volunteers, a workplace, or a town government?" "Is it good or hard because they work together?" On Working Together: Benefits and Challenges, children circle benefit or challenge for each card; Levels 2 and 3 also circle the group, and Level 3 asks how to solve one challenge.',
        watch: 'Right on Level 2: the Garcias splitting the chores, benefit, a family; the bakery workers, benefit, a workplace; only three helpers at the food drive, challenge, volunteers; twenty neighbors cleaning the beach without pay, benefit, volunteers; the council arguing for months, challenge, a town government. A good fix says who does what ("Ask more neighbors to come," "Vote and go with the plan most people like").',
      },
    },
    '3:see-a-question-differently': {
      title: 'Why People See a Town Question Differently',
      objective: 'Children match each neighbor\'s view on a town question to what shapes it (needs, experiences, work, values) and write their own view with a reason.',
      routine: 'Act out a town meeting on the question: should the town build a skate park in a park? Four children read role cards aloud (a nurse, a neighbor with a baby, a skater, the person who plans the budget). The class stands beside the speaker they agree with, then each group tells one thing the other side cares about. End with a show of hands and no winner: the goal is understanding.',
      note: {
        mistake: 'Children decide one side is right and the other side is mean, or match by a word that sounds alike instead of by what the person cares about. Some write a view with no reason.',
        words: 'Say: "People see the same question differently because of where they live, what they need, and what they care about." Ask: "Why does Mr. Chen say no? What does he care about?" "Why does a nurse want a skate park?" On Why People See a Town Question Differently, children draw a line from each person to what shapes the view. Level 1 asks about a dog park; Levels 2 and 3 ask about a skate park in Elm Park and add the child\'s own view.',
        watch: 'Right on the skate park page: Mr. Olsen, who helps plan the town budget, spending tax money wisely; Ms. Rivera, a nurse, keeping people from getting hurt; Mr. Chen, next door to the park, a calm, quiet home; Jada, age 12, a favorite sport. Any view is right with a reason. On Level 3 a strong answer names what someone who disagrees cares about.',
      },
    },
    // ---------------------------------------------------------------- Grade 3 social studies: Money, Choices and Work (new unit)
    '3:benefits-and-costs': {
      title: 'Benefits and Costs of a Choice',
      objective: 'Children read a money choice (a $10 book or a $10 movie with friends), sort what happens with each choice into benefits and costs, and say what they would choose and give up.',
      routine: 'Give each child 3 paper tickets and a menu of three class choices that each cost 3 tickets (five minutes of drawing time, a sticker, lunch with the teacher). Each child can buy only one. Children tape their tickets under their choice and say what they get (the benefit) and the best thing they gave up (the cost). Tally the choices and talk about why people chose differently.',
      note: {
        mistake: 'Children think a cost is only money and miss what you give up, or call everything about the movie a benefit. Some circle the choice a card names instead of the choice Mia makes when it happens (missing the movie happens when she picks the book).',
        words: 'Say: "A benefit is something good you get. A cost is what you give up when you choose." Ask: "If Mia picks the book, what does she give up?" "When would she have no new story to read? When she picks the movie." On Benefits and Costs of a Choice, each card tells what happens; children circle the choice Mia makes when it happens (If she picks: the book or the movie), then benefit or cost. Level 2 ends with "I would choose ___ because ___. I would give up ___."',
        watch: 'Right: reading it again and again and lending it to her cousin come with the book (benefits); the giant screen and laughing with friends come with the movie (benefits); missing the movie is the cost of the book, and no new story to read is the cost of the movie. Any choice is right when the child names what is given up.',
      },
    },
    '3:incentives': {
      title: 'Positive and Negative Incentives',
      objective: 'Children sort rewards and penalties into positive and negative incentives and tell how each one changes what people choose to do.',
      routine: 'Run two quick clean-up rounds. Round 1: tidy the room in one minute, no incentive. Round 2: a clean room earns two extra minutes of recess. Compare how fast and how well the class worked. Then list incentives children know from home and town (a sticker chart, a parking ticket, a late fee, money back for cans) and sort them on chart paper: reward or penalty.',
      note: {
        mistake: 'Children read negative as bad and positive as good, so a fee that makes people stop littering becomes positive because the result is good. Others cannot say what the incentive makes people do.',
        words: 'Say: "A positive incentive is a reward that makes people want to do something. A negative incentive is a cost or a penalty that makes people want to stop." Ask: "Is the ticket a reward or a penalty? What does it make drivers do?" On Positive and Negative Incentives, children circle positive or negative for each card; Level 2 adds "Card ___ is a ___ incentive because ___," and Level 3 asks what each incentive makes people do.',
        watch: 'Right: the garden prize, five cents back for each can, and extra recess for a clean room are positive; ten cents for a plastic bag, points lost for a foul, the parking ticket, the late fee, and leaving the movie when a phone rings are negative. A good "because" says what people will do: "People bring cans back to get money."',
      },
    },
    '3:workers-specialize': {
      title: 'Why Workers Specialize',
      objective: 'Children compare how much a shop makes when each worker does every step with how much it makes when each worker does one step, and explain why specialized work produces more.',
      routine: 'Run a paper-airplane factory. Round 1: three workers each make whole airplanes alone for three minutes. Round 2: the same three line up and each does one step only (fold in half, fold the wings, add a sticker). Count the finished airplanes both times and record them in a table. Talk about why the line made more, and what happens if one worker is absent.',
      note: {
        mistake: 'Children add instead of multiply for Way 1 (3 + 4 instead of 3 × 4) or subtract the wrong way around. Some write "because they are faster" without saying why doing one step is faster.',
        words: 'Say: "To specialize means each worker does one job again and again." Ask: "Way 1: three workers each make 4 pizzas. How many in all?" "Why does doing one step get faster?" On Why Workers Specialize, Level 1 is a pizza shop where Way 1 makes 9 and Way 2 makes 13; Level 2 compares 3 × 4 = 12 with 18 and asks how many more; Level 3 is a bakery making loaves of bread and also asks why towns trade.',
        watch: 'Right on Level 2: Way 1 makes 12, Way 2 makes 6 more, and Way 2 makes more. On Level 3: 3 × 5 = 15 loaves, and Way 2 makes 4 more. A strong "because": a worker who does one step gets good at it and does not lose time switching jobs or tools.',
      },
    },
    '3:barter-or-money': {
      title: 'Barter or Money? Trading for What You Want',
      objective: 'Children follow a chain of trades in a market with no money to get Sam what he wants, and explain how money makes trading easier.',
      routine: 'Play a barter market. Each child gets a picture card of one thing they have and a sticky note naming one thing they want (a hat, corn, a basket, a goat, cheese). Children may only trade one card for another. After five minutes, count who got what they wanted. Round 2: everyone gets the same play coins to sell and buy. Compare the rounds: which was faster, and why?',
      note: {
        mistake: 'Children trade with the first person who has what Sam wants, even when that person does not want what Sam has. Some follow a trade that goes nowhere.',
        words: 'Say: "In barter, both people must want what the other one has." Ask: "Who wants a goat? What does that person give Sam?" "Now what does Sam have, and who wants it?" On Barter or Money? Trading for What You Want, children write each trade in order (Trade 1: Sam trades with ___ and gets ___), then finish "With money, Sam could sell ___ and buy ___ in ___ steps" and write why money makes trading easier.',
        watch: 'Right on Level 2: Ben gives a basket for the goat, Cora gives corn for the basket, Eli gives the hat for the corn; with money it takes 2 steps. On Level 1: Ana (cheese), then Ben (a hat); Eli\'s corn goes nowhere. On Level 3: Ana (a goat), Ben (a hat), Eli (a basket); Cora\'s cheese goes nowhere. A good reason: with money, Sam does not need someone who wants exactly what he has.',
      },
    },
    '3:profit-at-the-fair': {
      title: 'Profit at the School Fair',
      objective: 'Children find each stand\'s profit (money in minus costs), compare two stands, and explain why sellers care about profit.',
      routine: 'Run a pretend class store with play money. Two groups each sell one product (bookmarks or paper fortune tellers) for 10 minutes. Before they start, each group pays the teacher for its supplies ($3 for paper and stickers). Afterward, each group counts its money in, subtracts the supply cost on a whiteboard, and reports its profit. Ask: what would you change next time to make more profit?',
      note: {
        mistake: 'Children call the money in the profit and forget to subtract the costs, so the stand with more sales wins even when its costs are higher. On Level 3 some subtract one cost instead of the total.',
        words: 'Say: "Profit is the money left after you pay the costs. Profit = money in minus costs." Ask: "The cookie stand took in more money. Did it make more profit?" "Why do sellers want more profit?" On Profit at the School Fair, children find the profit of a lemonade stand and a cookie stand, circle the one that made more, and tell what a seller would make more of next time; Level 2 also asks how much more, and Level 3 adds three costs for each stand first.',
        watch: 'Right on Level 2: lemonade $28 - $3 = $25, cookies $31 - $13 = $18, so the lemonade stand made $7 more even though the cookie stand took in more. On Level 3: total costs $27 and $13, profits $33 and $40, so the cookie stand made more. A good reason: profit pays the seller for the work and buys supplies for next time.',
      },
    },
    // ---------------------------------------------------------------- Grade 3 social studies: Maps of Our World and Our State
    '3:living-with-the-land': {
      title: 'How People Live With the Land',
      objective: 'Children match ways of living (houses, clothes, farming) to a desert, the Arctic, or a rain forest, and explain how people\'s culture fits the land and sometimes changes it.',
      routine: 'Set out three bins labeled desert, Arctic, and rain forest, each with a photo of the place. Give groups picture cards of homes, clothes, foods, and tools (mud bricks, a fur parka, a palm-leaf roof, a canal, cassava). Groups put each card in a bin and say what about the land makes it useful there. Then find the cards that show people changing the land, like a canal or a cleared field.',
      note: {
        mistake: 'Children match by one word they know (hot means desert) and put the rain forest\'s heavy rain or the Arctic\'s frozen ground in the wrong place. Some think people only fit the land and never change it.',
        words: 'Say: "People\'s ways of living, their culture, fit the land." Ask: "Why would a house sit on posts in the Arctic?" "Why thick mud walls in a desert?" "Which card shows people changing the land?" On How People Live With the Land, each card tells a way of living; children circle a desert, the Arctic, or a rain forest. Level 2 asks how one way of life fits its land; Level 3 asks which card shows people changing the land.',
        watch: 'Right on Level 2: houses on posts and parkas lined with fur, the Arctic; mud-brick walls and loose robes and head scarves, a desert; a cleared patch for cassava and bananas and roofs of thick palm leaves, a rain forest. On Level 3 one card shows people changing the land (for example, farmers digging canals to bring river water to dry fields).',
      },
    },
    '3:why-climates-differ': {
      title: 'Why Climates Differ Around the World',
      objective: 'Children find places on a world map and explain why each has its climate: near the equator, near a pole, high in the mountains, or by the ocean.',
      routine: 'Darken the room and shine a flashlight straight down on a globe at the equator, then at a slant near the North Pole: the same light spreads out and is weaker near the pole. Then show the average January and July temperatures for a city near the equator, a city far north, a mountain town, and a city on the coast, and mark each on a wall map with a sticky note: warm all year, cold most of the year, or mild. Say: "Weather is one day. Climate is what a place is usually like."',
      note: {
        mistake: 'Children think places get colder the farther they are from home, or that a mountaintop is warm because it is closer to the sun. Some think every place by the ocean is hot.',
        words: 'Say: "Near the equator the sun is high all year. Near the poles sunlight is weak. Air is colder high up." Ask: "The top of Mount Everest is very high up. Is it hot or cold there? Why?" "Why are San Francisco\'s winters mild?" On Why Climates Differ Around the World, Level 1 asks what places A and B are like; Levels 2 and 3 give four places (the Amazon rain forest, the middle of Greenland, San Francisco, Mount Everest), and children write the letter of the place each reason explains.',
        watch: 'Right on Level 2: very high up, Mount Everest (D); by the ocean, San Francisco (C); near the equator, the Amazon (A); near the North Pole, Greenland (B). The letters move on Level 3, so check by place name. On Level 1, the place near the equator is warm all year and the place near the North Pole is cold most of the year.',
      },
    },
    // ---------------------------------------------------------------- Grade 3 social studies: Clues From the Past (new unit)
    '3:questions-about-change-makers': {
      title: 'Questions About People Who Made a Change',
      objective: 'Children read about people who made a change in history (Clara Barton, the Wright brothers, the railroad workers) and write what, how, and why questions about them and about what stayed the same.',
      routine: 'Show a photo of the Wright brothers\' first flight in 1903 (the Library of Congress has it). Pairs write as many questions as they can in three minutes, one per sticky note, then sort them on chart paper under What, How, Why, and What stayed the same? Circle the questions a book or a museum website could answer. Keep the chart up for the rest of the unit.',
      note: {
        mistake: 'Children write questions the card already answers ("When did they fly?") or a sentence with a question mark at the end. Some ask only about the person and not about what changed.',
        words: 'Say: "Historians ask questions before they look for answers." Ask: "What did Clara Barton change? How did she start it? Why?" "What stayed the same after the first flight?" On Questions About People Who Made a Change, Level 1 has Clara Barton and three questions to finish (What did ___ change? How did ___? Why did ___?); Levels 2 and 3 offer the Wright brothers or the railroad workers and ask for a question about what stayed the same; Level 3 adds where to look.',
        watch: 'Right: real questions that begin with What, How, or Why and end with a question mark, about the change ("Why did the workers build a railroad across the country?" "How did the Red Cross help after floods?"). A strong where-to-look answer circles a source the page offers (a library book, a museum, a museum website, an old newspaper) and says what it could tell.',
      },
    },
    '3:who-made-a-source': {
      title: 'Old Sources: Who Was It Made For, and Why?',
      objective: 'Children read short old sources (a letter, a poster, a sign, an ad) and tell who each was made for and why it was made, using clues in the source.',
      routine: 'Bring three real papers from today: a lunch menu, a field-trip permission slip, and a store flyer. Groups answer for each one: who made it, who is it for, and why was it made? They underline the clue words ("Parents, please sign"). Then show a victory garden poster from World War II (the Library of Congress has many) and ask the same three questions.',
      note: {
        mistake: 'Children answer with who made the source instead of who it was made for, or choose a reason about the topic but not the purpose (a train sign "tells how fast the trains go").',
        words: 'Say: "Every source was made by someone, for someone, for a reason." Ask: "Who would read a sign about train times?" "What does the poster want people to do?" "Which words tell you?" On Old Sources: Who Was It Made For, and Why?, children circle who each source was made for and why it was made; Level 3 adds "The clue:" for copying the words that tell.',
        watch: 'Right on Level 2: the 1890 train sign is for people riding the train, to tell when the trains leave; the 1925 library ad is for children, to get them to read books. On Level 1 the 1918 letter is for Tom\'s mother, to say he is well and ask for socks, and the 1943 poster is for families at home. On Level 3 the 1910 county fair poster is for families in the county, to get people to come to the fair; a good clue is "Bring the whole family."',
      },
    },
    '3:two-sources-one-event': {
      title: 'Two Sources, One Event: Compare What They Say',
      objective: 'Children compare a child\'s diary and a newspaper about the same event and sort each fact into what both sources tell and what only one tells.',
      routine: 'Write two short accounts of one class event, such as a fire drill: a diary entry ("I was nervous when the bell rang") and a school newsletter report (the time, how many classes, how long it took). Pairs color facts found in both accounts yellow, facts only in the diary blue, and facts only in the newsletter green, then tell which account gives feelings and which gives numbers.',
      note: {
        mistake: 'Children circle "both" whenever a fact sounds true, or choose the source they like better. Some think the newspaper is always right and the diary wrong when they differ.',
        words: 'Say: "Two sources can tell about one event in different ways." Ask: "Does the diary say who paid for the truck? Does the newspaper say who rang the bell?" "Which source tells feelings?" On Two Sources, One Event: Compare What They Say, children read both sources and circle both, only the diary, or only the newspaper for each fact. Level 2 is Riverton\'s first motor fire truck in 1912; Levels 1 and 3 are a new bridge in 1905, and Level 3 asks which source tells more about feelings.',
        watch: 'Right on Level 2: the town got a fire truck, both; taxes paid for it, only the newspaper; it is red, both; its bell is loud, only the diary; someone got to ring the bell, only the diary; it came on a train, only the newspaper. On the bridge pages, the diary tells the feelings (Lucy was scared when the bridge shook a little).',
      },
    },
    '3:three-sources-ask-answer': {
      title: 'Three Sources About a Flood: Ask and Answer',
      objective: 'Children use a photograph, a map, and a letter about a 1913 flood to choose the source that best answers each question, and write a new question the sources raise.',
      routine: 'Show a real flood photograph from 1913 (the Library of Congress has photos of the Dayton, Ohio, flood). Children list what they see, what they think, and what they wonder on a three-column chart. Then add a simple map and a short letter: groups decide which source would answer each wonder question, and which questions none of the sources can answer.',
      note: {
        mistake: 'Children choose the letter for every question because it has the most words, or the photograph because it is easiest to see. Some write a new question the page already answers.',
        words: 'Say: "Each source tells some things and not others." Ask: "Which source shows which streets were under water?" "Which one tells how a girl felt?" "What do you still wonder?" On Three Sources About a Flood: Ask and Answer, children look at a photograph of Main Street, a map of Riverton, and Hattie\'s letter, and circle the source that best answers each question. Level 2 adds a question the sources raise together; Level 3 adds one they cannot answer.',
        watch: 'Right on Level 2: how people got around on Main Street, the photograph; where a school stayed dry and which streets the water covered, the map (Main St. and River St. under water, the school on Hill St.); where a family slept for two nights, the letter. A good new question: "How long did the water stay?" or "Who helped the families?"',
      },
    },
    '3:claim-about-the-past': {
      title: 'Make a Claim About the Past With Evidence',
      objective: 'Children choose the claim the evidence supports (the railroad helped Riverton grow), sort maps, newspapers, and photos into evidence that does or does not support it, and write the claim with two pieces of evidence.',
      routine: 'Make a class claim about the school that you know the evidence supports, such as "Our school has changed since it opened." Children gather evidence: an old class photo or yearbook page, today\'s class lists, a map of the building, a long-time staff member\'s memory. Sort each piece onto a chart: supports the claim or does not. Then write the claim on a sentence strip with the two strongest pieces of evidence under it.',
      note: {
        mistake: 'Children say every old source supports the claim because it is from the past (the spelling bee photo, the pie recipe). Some write their own opinion as evidence instead of something from a source.',
        words: 'Say: "A claim is something we think is true. Evidence from sources shows it." Ask: "Does a pie recipe tell us whether the town grew?" "What changed between the 1860 map and the 1890 map?" On Make a Claim About the Past With Evidence, the railroad reached Riverton in 1870. Level 1 gives the claim, and children circle supports it or does not; Levels 2 and 3 first circle the claim the evidence supports, then write it with two pieces of evidence.',
        watch: 'Right: the claim is "The railroad helped Riverton grow." It is supported by the 1890 map (140 houses, a train station, two factories), the 1872 newspaper (thirty more families came on the train), the 1860 map with 12 houses (the 1890 map shows 140), and the 1885 photo of stores along the tracks. Not supported by: the spelling bee photo, the 1868 map of the old road over the hill, the pie recipe.',
      },
    },
    // ---------------------------------------------------------------- Grade 2 health: Healthy Choices and Goals
    '2:sway-health-choices': {
      title: 'Who Changes Our Health Choices?',
      objective: 'Children read short stories and tell who changes a health choice (family, friends, or TV and ads), whether the new choice is healthy, and how they can be a good example.',
      routine: 'Play Follow the Leader for health: one child shows a healthy act (drink water, wash hands, buckle a pretend seat belt) and the class copies. Then read two quick stories aloud, one where a friend makes a choice healthier and one where a TV hero makes it less safe. Children hold up a card: family, friends, or TV and ads. Ask how they can be a good example at home.',
      note: {
        mistake: 'Children think only grown-ups change their choices, or that a friend\'s idea is always fine. Some circle healthy because the person in the story is someone they like.',
        words: 'Say: "People around us change our choices: family, friends, and TV or ads." Ask: "Who changed Ava\'s choice? Is her new choice healthy?" "How can you be a good example for a younger child?" On How We Sway Each Other\'s Health Choices, children circle who changes the choice in each story; Levels 2 and 3 also circle healthy or not healthy, and Level 3 asks how to be a good example.',
        watch: 'Right: Grandma\'s morning walks, family, healthy; Dad\'s no-screens rule at dinner, family, healthy; Ava\'s pal riding with no helmet, friends, not healthy; Jack\'s buddies trading apples for chips, friends, not healthy; the cartoon hero jumping off a roof, TV or ads, not healthy. Say plainly: a cartoon is pretend, and real people get badly hurt jumping off roofs.',
      },
    },
    '2:steps-to-a-health-goal': {
      title: 'Steps to My Health Goal',
      objective: 'Children sort steps that help or do not help the goal of being active 60 minutes every day, and plan two steps, a helper, and a way to check.',
      routine: 'Make a Move 60 chart for one week that each child keeps in a folder. Each day children color one box for each 10 minutes they were active (recess, PE, walking, dancing at home); any movement counts. Start with a two-minute movement break together. On Friday, children look at their own chart with a partner or with you: which steps helped most, who helped, and what got in the way?',
      note: {
        mistake: 'Children pick steps that sound healthy but are not active (eat fruit), or count video games as moving. Some write a goal with no steps or no helper.',
        words: 'Say: "A goal is something you want to do. Steps are what you do to get there." Ask: "Does riding in the car to a friend\'s house across town help you move?" "Who can help you?" "How will you know how you are doing?" On Steps to My Health Goal, the goal is "I want to be active 60 minutes every day"; children circle helps or does not help for each step; Level 2 asks for two steps, and Level 3 for a plan with a helper and a way to check.',
        watch: 'Right: walking the dog, riding a bike after school, and playing tag at recess help; watching TV all afternoon, riding in the car across town, and sitting inside at every recess do not. A good way to check: a chart, a sticker for each day, or a grown-up who asks. Any movement counts for a child who cannot run or play every game.',
      },
    },
    // ---------------------------------------------------------------- Grade 3 health: Safe, Kind and Ready to Help
    '3:active-listening': {
      title: 'Active Listening',
      objective: 'Children tell listening actions (look at the speaker, nod, ask a question, say back what they heard, wait until the speaker finishes) from not-listening actions, and practice them with a partner.',
      routine: 'Model it twice: the teacher listens badly to a child (looks away, taps a pencil, starts a new story), then well (looks at the child, nods, asks a question, says back what was heard). Children name what changed. Then pairs take turns telling about a favorite game, book, or animal for one minute while the partner listens and checks off each step on the page\'s role-play list. Switch roles.',
      note: {
        mistake: 'Children think being quiet is enough, or that finishing a friend\'s sentence shows they are listening. When saying back, some repeat word for word or add their own story.',
        words: 'Say: "An active listener shows the speaker they care." Ask: "What did my eyes do? What did I ask?" "Say it back in your own words: you heard that ___." On Active Listening, children circle listening or not listening for each action; Level 2 adds a role-play where a partner checks each step (looks at me, nods or says "mm-hmm," says back what I said, asks me a question), and Level 3 adds saying back what they heard.',
        watch: 'Right: saying back in your own words, nodding, asking a question about what was said, waiting until they finish, and looking at the speaker\'s face are listening; finishing their sentences, tapping a pencil, starting your own story right away, and looking around the room are not. Some children listen better without looking at a face: accept a turned head with a good say-back.',
      },
    },
    '3:ask-and-offer-help': {
      title: 'Ask for Help, Offer Help',
      objective: 'Children choose the clear, kind thing to say when they need help or someone else does, and write how they would ask for help (who, what, and why).',
      routine: 'Role-play three situations in pairs: you feel sick in class, a classmate drops a stack of books, a new student sits alone. One partner asks for or offers help in words; the other answers. The class gives a thumbs-up when the words say who, what, and why ("Ms. Ruiz, my stomach hurts. I need to see the nurse."). Practice saying "Excuse me" and using a grown-up\'s name.',
      note: {
        mistake: 'Children wait and hope someone notices, or ask in words too vague to act on ("I feel weird"). When offering help, some boss or blame ("Get up, you are slowing us down").',
        words: 'Say: "A clear ask says who, what, and why." Ask: "Who would you tell? What would you say?" "How can you offer help so the other person feels respected?" On Ask for Help, Offer Help, children circle the clear, kind thing to say in each situation; Level 2 asks how they would ask for help with a cut, and Level 3 asks how they would ask for help and offer it.',
        watch: 'Right: "Ms. Ruiz, my stomach hurts. I need to see the nurse."; asking the museum worker with a name badge, "Excuse me, I\'m lost. Please help me find my teacher."; telling Mr. Lee about the pushing; "Are you okay? I\'ll walk with you to the nurse."; offering to carry the backpack; inviting the new student to sit with you. A good written ask names a grown-up and says what happened.',
      },
    },
    '3:boundaries': {
      title: 'Setting and Respecting Boundaries',
      objective: 'Children choose clear, kind words to set a boundary, choose how to respect someone else\'s, and write a boundary of their own.',
      routine: 'Teach a boundary sentence frame: "Please ___. I don\'t like ___." Pairs practice with prompt cards (someone takes your markers, kicks your seat, hugs you when you do not want a hug). The partner answers "Okay" and stops. Then switch: one partner says "Please stop," and the other practices stopping right away. End by naming the grown-ups to tell when a boundary is not respected.',
      note: {
        mistake: 'Children either say nothing and stay upset, or set the boundary with an insult ("You\'re so nosy! Go away!"). Some think a joke does not have to stop when a friend says stop.',
        words: 'Say: "A boundary tells others what is okay with you. Say it clearly and kindly." Ask: "What could you say when someone reads your notebook?" "Your friend says, Please stop tickling me. What do you do?" On Setting and Respecting Boundaries, children circle the clear, kind way to set each boundary and how to respect one; Level 2 adds a boundary of their own, and Level 3 adds what to do if it is not respected.',
        watch: 'Right: "My notebook is private. Please ask first."; "Ask me before you use my markers, okay?"; "Stop kicking my seat, please."; "No hugs for me. How about a high five?"; stopping right away when a friend says stop; saying "Okay" and asking someone else to play. If it is not respected: tell a trusted grown-up. Take every report of an unwanted touch seriously and follow your school\'s reporting steps.',
      },
    },
    '3:kind-words-online': {
      title: 'Kind Words, Said and Online',
      objective: 'Children tell kind from unkind words, said aloud and online, rewrite unkind messages kindly, and say what to tell a sad friend and what to ask before posting.',
      routine: 'Squeeze a little toothpaste onto a paper plate and ask a volunteer to put it back in the tube: it cannot be done, just as hurtful words, said or posted, cannot be taken back. Then pairs get cards with unkind messages and rewrite each as a kind one on a sentence strip. Make a class "Before I post" chart: Is it true? Is it kind? Would I say it face to face?',
      note: {
        mistake: 'Children think online words matter less because they are typed or meant as a joke ("LOL"). When rewriting, some only remove the mean word and leave the message hurtful.',
        words: 'Say: "Words can help or hurt, said out loud or online." Ask: "How would you feel reading this?" "How can you say it so it helps?" "Before you post, ask: Is it kind? Would I say it to their face?" On Kind Words, Said and Online, Level 1 asks kind or unkind for each message, said or online; Levels 2 and 3 ask children to rewrite unkind messages so they are kind and to write what to say to a sad friend; Level 3 adds what to ask before posting.',
        watch: 'Right: "Sorry I bumped you. Are you okay?" and "Nice try! You\'ll get it next time." are kind; "Nobody wants you on our team," "LOL, your drawing is so weird," and "Why would we ever play with you?" are unkind. A good rewrite keeps the topic and makes it kind ("Want to play with us?"). If a child tells you about mean messages, thank them and follow your school\'s bullying steps, which include the family.',
      },
    },
    // ---------------------------------------------------------------- Grade 3 health: Wellness and Health Care (new unit)
    '3:parts-of-wellness': {
      title: 'The Parts of Wellness',
      objective: 'Children sort healthy habits into the parts of wellness they help most: body, feelings, people, and surroundings.',
      routine: 'Tape four signs in the corners of the room: body, feelings, people, surroundings. Read a habit aloud (drink water, take three slow breaths, take turns, pick up litter); children walk to the corner it helps most, and one child tells why. Then do one habit from each corner together: three slow breaths, a stretch, a kind word to a neighbor, and a one-minute tidy-up.',
      note: {
        mistake: 'Children put every habit under body because health means the body to them. Some sort by where a habit happens (recess means body) instead of what it helps (taking turns helps people).',
        words: 'Say: "Wellness has four parts: your body, your feelings, the people in your life, and your surroundings." Ask: "Taking three slow breaths: does it help your body or your feelings most?" "Recycling helps which part?" On The Parts of Wellness, children circle body, feelings, people, or surroundings for each habit; Level 3 adds one thing they will do.',
        watch: 'Right on Level 2: washing hands with soap and sleeping 9 to 12 hours, body; three slow breaths and "I can try again," feelings; taking turns on the swings and calling Grandma, people; keeping the classroom floor clean and tidy and recycling cans and bottles, surroundings. A habit can help more than one part: ask which part it helps most.',
      },
    },
    '3:strengths-and-supports': {
      title: 'My Strengths and Supports',
      objective: 'Children name their own strengths and the people and places that support their health, and explain how a strength helps them stay healthy.',
      routine: 'Each child traces a hand on paper. On the fingers they write strengths (keeps trying, good listener, likes to move); on the palm, the people and places that help (the school nurse, a coach, the park, the library). In a circle, each child tells one strength and how it helps them stay healthy. Post the hands as a class Helping Hands wall.',
      note: {
        mistake: 'Children name only sports or grades as strengths, or say they have none. Some name a support that has nothing to do with health or a place that is not in their town.',
        words: 'Say: "A strength is something good about you. A support is a person or place that helps you." Ask: "How does keeping on trying help you stay healthy?" "Who at school helps you?" "Which place in our town helps people stay healthy?" On My Strengths and Supports, Level 1 lists strengths to circle and places to choose from (a park, the library, a pool, a clinic, a rec center, a playground); Levels 2 and 3 ask children to write their own, and Level 3 adds how to use a strength when something is hard.',
        watch: 'Right: any real strength tied to health ("I like to move and play, so I stay active"); any trusted grown-up at school; a real place in town. If a child writes that they have no strengths, give an example you have seen, in a private word, and tell the school counselor if it goes on.',
      },
    },
    '3:surroundings-and-health': {
      title: 'Our Surroundings and Our Health',
      objective: 'Children match things around us (noise, smoke, shade, a park, tap water, litter) to how they affect health, and tell what a community and they themselves can do.',
      routine: 'Take a short walk around the school grounds with clipboards. Children note one thing that helps health (shade trees, a water fountain, a trail) and one that could harm it (litter, broken glass, a loud road). Do not touch broken glass: tell a grown-up. Back in class, sort the notes on a chart (helps or harms) and write one thing the class can do and one thing the town can do.',
      note: {
        mistake: 'Children think surroundings only mean nature and miss noise or tap water. Some match smoke to hearing or loud noise to breathing because both sound bad.',
        words: 'Say: "Where we live, learn, and play affects our health." Ask: "How can very loud noise hurt us?" "What does clean tap water keep out?" "What can a town do about wildfire smoke?" On Our Surroundings and Our Health, children draw a line from each thing around us to how it affects health; Level 2 asks what a community can do; Level 3 adds broken glass and litter and asks what the child can do.',
        watch: 'Right: very loud noise can harm our hearing; smoke from a wildfire can make breathing hard; a park with trails gives people a place to be active; shade trees protect skin from sunburn; clean tap water keeps germs out of what we drink; broken glass and litter can cut people and spread germs. A good community answer: plant trees, put out more trash cans, warn people to stay inside on smoky days.',
      },
    },
    '3:health-conditions': {
      title: 'Staying Healthy With Asthma or a Food Allergy',
      objective: 'Children read about a classmate with a peanut allergy (Maya) or asthma (Leo), tell which actions keep them healthy and safe, and say how a friend can help.',
      routine: 'Invite the school nurse to show an (empty) inhaler, a food label, and where medicine is kept, and to explain the school\'s rule: never share food, and tell a grown-up right away when a classmate looks sick. Children find the word peanut on printed photos of snack labels (no real peanut foods in the room) and role-play getting a grown-up fast. Do not discuss any classmate\'s health by name.',
      note: {
        mistake: 'Children think one bite cannot hurt, or that asking for help is tattling. Some think a child with asthma cannot run or play.',
        words: 'Say: "Many people live healthy lives with asthma or a food allergy. They follow a plan, and friends can help." Ask: "Why does Maya not trade lunches?" "What should a friend do when Leo cannot catch his breath?" On Staying Healthy With Asthma or a Food Allergy, children circle helps or does not help for each action and write how a friend can help; Level 3 also asks why.',
        watch: 'Right for Maya: eating the lunch she brought, reading each label, and a classmate telling the teacher right away help; feeling itchy and telling no one, trading lunches, and "one bite is okay" do not. For Leo: moving away from grill smoke and a friend running for a grown-up help; shaking dusty rugs, leaving the inhaler at home on field day, and laughing and playing on do not. Follow each child\'s health plan and keep it private.',
      },
    },
    '3:when-to-get-care': {
      title: 'When to Get Health Care',
      objective: 'Children decide whether a problem needs care at home, a nurse, doctor, or dentist, or a 911 call, tell a trusted grown-up right away (or call 911 themselves in an emergency when no grown-up is near), and explain why checkups matter.',
      routine: 'Practice a 911 call with a toy phone: children say their name, what happened, and where they are (send home a note so families can help children learn their address or a landmark near home). Then sort picture cards into three hoops: care at home, nurse, doctor, or dentist, and call 911. Stress the rule: tell a trusted grown-up right away; if someone is in danger and no grown-up is near, or the grown-up is the one who is hurt, call 911 yourself. Call 911 only for a real emergency, never as a joke.',
      note: {
        mistake: 'Children think any blood or any pain means 911, or that a doctor is only for when you are very sick, so a checkup when you feel well makes no sense. In a fire, some want to call before they get out.',
        words: 'Say: "Always tell a trusted grown-up when you are hurt or sick. If someone is in danger and no grown-up is near, call 911 yourself." Ask: "Can this wait for a grown-up at home? Does a nurse or doctor need to see it? Is someone in danger right now?" On When to Get Health Care, children circle care at home, nurse, doctor, or dentist, or call 911 for each problem; Level 2 asks why checkups matter, and Level 3 adds what to tell 911.',
        watch: 'Right on Level 2: a small scrape, a mosquito bite, and a tiny splinter, care at home; a yearly checkup, a high fever for three days, and a bad stomachache during class, nurse, doctor, or dentist; someone who will not wake up, a classmate choking, and smoke and flames at home once you get outside, call 911. Checkups find problems early, even when you feel well.',
      },
    },
    '3:handle-health-influences': {
      title: 'Handling Health Influences',
      objective: 'Children recognize how ads, online stars, friends, and older kids try to influence their health choices and choose every good way to handle each influence.',
      routine: 'Bring two real cereal or drink ads and the matching nutrition labels. Groups find the claim on the ad ("super energy") and the sugar on the label, and ask: who made this ad and why? Then role-play a friend saying "Skip lunch so we can play longer": partners practice a good answer ("I need food for energy. Let\'s eat, then play.").',
      note: {
        mistake: 'Children believe what a favorite online star or an ad says, or think the only choices are to do what they say or to argue. Some circle only one good way when a card has two.',
        words: 'Say: "An influence tries to change what we do. We can stop and think." Ask: "Who made this ad, and what do they want you to do?" "What does your body need?" "Is there more than one good way to handle it?" On Handling Health Influences, children circle every good way to handle each influence; Level 2 asks about an influence they see a lot, and Level 3 asks what they would do.',
        watch: 'Right: reading the label, asking who made the ad and why, asking a grown-up for snack ideas, thinking about what your body needs, saying "I need food to have energy," eating lunch and then playing, going to bed on time anyway, saying no and walking the bike down the hill, telling a trusted grown-up about the dare, and talking to a trusted grown-up. Some cards have two right ways: both should be circled.',
      },
    },
    '3:trust-a-health-claim': {
      title: 'Can I Trust This Health Claim?',
      objective: 'Children check a health claim by asking who says it, whether they know about health, and whether they are selling something, then decide to trust it or check it with a trusted grown-up.',
      routine: 'Hold up real packages and ads one at a time (a cereal box, a sports drink, a toothpaste box, a health department flyer). Children ask the three questions aloud: Who says it? Do they know about health? Are they selling something? They vote trust it or check it, then the teacher shows where a trusted source (the school nurse, a doctor, a health department website) would check it.',
      note: {
        mistake: 'Children trust a claim because it is on TV, on a box, or said by someone famous. Others distrust everything, even the school nurse.',
        words: 'Say: "Ask: Who says it? Do they know about health? Are they selling something?" Ask: "Does the cereal company want you to buy the cereal?" "Is the doctor selling you anything?" On Can I Trust This Health Claim?, children circle trust it or check it for each claim; Levels 2 and 3 first circle whether the speaker is selling something, and Level 3 asks for a claim the child has heard.',
        watch: 'Right: trust it for the dentist (brush two times a day), the doctor (9 or more hours of sleep), the school nurse (wash hands for 20 seconds), and the health department poster (an hour of exercise daily); check it for the candy video, the vitamin website, the sneaker ad, and the cereal box. Checking is not the same as calling something false: it means asking a trusted grown-up.',
      },
    },
    // ---------------------------------------------------------------- Grade 3 health: Healthy Decisions, Goals and Speaking Up (new unit)
    '3:quick-or-careful-decision': {
      title: 'Quick Choice or Careful Decision?',
      objective: 'Children tell a quick choice (safe either way) from a decision that needs careful thought because health or safety is at stake.',
      routine: 'Play Quick or Careful with two signs on the board. Read situations aloud (pick a marker color, a dare to skip your helmet, a stranger online asks where you live, choose a library book). Children stand under the sign and one child says why. For each careful one, the class says the rule together: "Not sure? Don\'t touch it. Tell a trusted grown-up."',
      note: {
        mistake: 'Children think a choice is quick because it is fast to make, or careful only when it is big. Some think keeping a secret about someone getting hurt is a quick, kind choice.',
        words: 'Say: "A quick choice is safe either way: just pick. A careful decision is when health or safety is at stake: stop and think it through." Ask: "Could anyone get hurt? Then it needs careful steps." On Quick Choice or Careful Decision?, children circle quick choice or careful decision for each situation; Level 2 asks why one needs careful steps, and Level 3 adds the decision steps.',
        watch: 'Right: tag or hopscotch, a marker color, a book for quiet reading, and what to draw are quick choices; pills found on the playground, a stranger online asking where you live, a secret about a kid who got hurt, and a dare to ride without a helmet are careful decisions. Pills: do not touch them; tell a trusted grown-up right away.',
      },
    },
    '3:decide-alone-or-ask': {
      title: 'Decide Alone or Ask a Grown-Up?',
      objective: 'Children tell which health decisions they can make alone and which need a trusted grown-up, and name a trusted grown-up at school.',
      routine: 'Make a class chart with two columns: "I can decide" and "I ask a grown-up." Give pairs situation cards you wrote (choose a snack, feel sad for many days, find pills, a friend is bullied); pairs place each card, then the class checks it with the question: could this hurt me or someone else, or is it more than a kid can handle? Finish by listing the trusted grown-ups at school by name (teacher, nurse, counselor, principal), and tell children they can always bring a worry of their own to you in private.',
      note: {
        mistake: 'Children think asking for help means they are too young, or that taking medicine for a headache is their own choice. Some think feeling sad for many days is something to keep to themselves.',
        words: 'Say: "Some health decisions are yours. Others need a trusted grown-up." Ask: "Is it safe either way?" "Could it hurt you or someone else?" "Is it a feeling that will not go away?" On Decide Alone or Ask a Grown-Up?, children circle I can decide or ask a grown-up for each decision; Level 2 asks for a trusted grown-up at school, and Level 3 asks who they would ask and why.',
        watch: 'Right: choosing an apple or a pear, washing hands before lunch, drinking water after recess, and putting on a jacket are "I can decide"; feeling sad for many days, taking medicine for a headache, finding broken glass at the park, and a friend saying he is bullied every day are "ask a grown-up." A child who names no trusted grown-up needs a quiet check-in.',
      },
    },
    '3:options-and-outcomes': {
      title: 'Health Decisions: Options and Outcomes',
      objective: 'Children list the options of a health decision, match each to what will likely happen, and choose the option that is best for them and for others.',
      routine: 'Draw a decision tree on the board for a real situation: it is hot, recess is starting, and your water bottle is empty. Children suggest options (play without a drink, fill the bottle first, sit out) and the class adds what will likely happen after each. Then pairs make their own tree for "A friend offers to share a snack you are not sure about" and circle the best branch.',
      note: {
        mistake: 'Children pick the option that is most fun right now and ignore what happens next. Some think the polite choice is always best, even when it is not safe (eating a cookie that has peanuts).',
        words: 'Say: "First list the options. Then ask: what will likely happen?" Ask: "Which choice keeps you safe and is fair to others?" "Can you say no politely and stay safe?" On Health Decisions: Options and Outcomes, children draw a line from each choice to what will likely happen; Level 1 asks for the best choice, and Level 3 asks for their choice, why, and another choice they could add.',
        watch: 'Right: play without a drink, you might get dizzy and have to stop; fill the bottle first, you stay safe and play; sit out, you stay cool but miss the fun. Running down the hall, someone could slip and get hurt; walking to meet them, you get there safely, but alone; "Let\'s walk," your friends might slow down. With a peanut allergy: eating it, a reaction; "No thanks, I have an allergy," safe and understood; pushing it away, safe, but she does not know why.',
      },
    },
    '3:look-back-on-a-decision': {
      title: 'Looking Back on a Decision',
      objective: 'Children look back on a decision (Rosa\'s and one of their own): what happened to the decider and to others, whether it was a good choice, and what to do next time.',
      routine: 'Read Rosa\'s story aloud and act it out: Rosa forgets her helmet, walks to the park instead of riding, and gets there late. The class talks about what happened to Rosa and to Ella. Then each child thinks of a choice they made this week (at recess, at lunch, at home), tells a partner what happened, and says one thing they would keep or change.',
      note: {
        mistake: 'Children judge a decision only by whether it was fun, or think a good decision must have a happy ending (Rosa was late, but she stayed safe). Some write only about themselves and skip what happened to others.',
        words: 'Say: "Looking back helps us choose better next time." Ask: "What happened to Rosa? What happened to Ella?" "Was it a healthy choice, even though she was late?" "What could Rosa also do next time?" On Looking Back on a Decision, Level 1 asks about Rosa; Level 2 adds a decision of the child\'s own; Level 3 is the child\'s own decision, whether they would choose it again, and what they learned.',
        watch: 'Right: Rosa stayed safe and got there late; Ella offered to lend a helmet next time. A good next time: keep the helmet by the door, or borrow Ella\'s. On the child\'s own decision, any honest answer is right when it names what happened to them and to others. Keep the talk on everyday choices; a child who shares something worrying gets a private follow-up.',
      },
    },
    '3:supports-and-barriers': {
      title: 'Supports and Barriers to My Health Goal',
      objective: 'Children sort what helps (supports) and what gets in the way (barriers) of a health goal and plan a way around a barrier.',
      routine: 'Set up a simple obstacle course: a cone, a chair, a hoop. Name the finish line "My goal: a fruit or vegetable at every meal." Children name each obstacle as a barrier (chips in the snack machine, rushing through breakfast) and step around it while the class says a way around it (pack an apple, get up five minutes earlier). Then list supports on the board.',
      note: {
        mistake: 'Children think a barrier ends the goal ("I don\'t like peas, so I can\'t"). Some call anything unhealthy a barrier even when it does not touch the goal.',
        words: 'Say: "A support helps me reach my goal. A barrier gets in the way. A barrier is a problem to plan around." Ask: "You do not like peas. What other vegetable could you eat?" "The store is far from home: what could a family do?" On Supports and Barriers to My Health Goal, children circle support or barrier for each card; Level 2 plans a way around one barrier, and Level 3 has the goal of being active 60 minutes a day and two barriers.',
        watch: 'Right on Level 2: apples in the lunch line and a fun recipe card for smoothies are supports; chips in the snack machine, rushing through breakfast, not liking the taste of peas, and a grocery store far from home are barriers. On Level 3: a friend who likes to ride bikes, a park near school, and a jump rope are supports; screen time, homework, and a long bus ride are barriers.',
      },
    },
    '3:when-to-speak-up': {
      title: 'When Should I Speak Up for Health?',
      objective: 'Children recognize situations where speaking up helps someone\'s health or safety, and say who they would speak to and what they would say.',
      routine: 'Walk the school with the class and look for things to speak up about (a broken swing, an empty soap dispenser, a sink with no paper towels). Back in class, each group writes a short, polite message to the right person (the custodian, the principal, a teacher): what is wrong, why it matters, and what would help. Deliver one message for real. Say: "If you are worried about a classmate, tell a teacher quietly."',
      note: {
        mistake: 'Children think speaking up means tattling, or speak up about things that are already fine. Some know something is wrong but cannot say who could fix it.',
        words: 'Say: "Speaking up means telling someone who can help make things healthier or safer." Ask: "Is someone at risk of getting sick, hurt, or left out?" "Who can fix it?" "What would you say?" On When Should I Speak Up for Health?, children circle speak up or no need for each situation; Level 2 asks who they would speak to, and Level 3 adds what they would say.',
        watch: 'Right: speak up when kids tease a classmate about her lunch, the bathroom is out of soap, a swing hangs from a broken chain, or a friend eats alone and looks sad all week; no need when a friend picks an apple, the cafeteria offers milk and water, the class washes hands before lunch, or a classmate reads a book she loves. Right person: a teacher, the custodian, the principal, the nurse.',
      },
    },
    '3:team-up-for-health': {
      title: 'Teaming Up to Speak Up for Health',
      objective: 'Children match team jobs in a health campaign (writer, artist, fact checker, poster helper) to what each teammate does and explain why a team reaches more people than one voice.',
      routine: 'Start a real class campaign: "Drink more water." Form teams of four with one job card each: writer (puts the message into a few clear words), artist (draws a picture that catches the eye), fact checker (asks the school nurse, "Is this right?"), and poster helper (hangs the signs where many kids pass). Each team makes one sign and shares how it worked together.',
      note: {
        mistake: 'Children think one person should do all the work so it comes out right, or that a team does not need to agree on one message. Some mix up the writer and the artist.',
        words: 'Say: "Many voices saying one message reach a lot more people." Ask: "Who checks that our facts are true?" "What does each teammate bring?" "Do we need to agree on the message?" On Teaming Up to Speak Up for Health, children draw a line from each team job to what that teammate does; Levels 2 and 3 add true or not true about teams, and Level 3 asks which job they would do.',
        watch: 'Right: the writer puts the message into a few clear words; the artist draws pictures that catch people\'s eyes; the fact checker asks the nurse, "Is this right?"; the poster helper hangs the signs in the halls where many kids pass. True: many voices reach more people, and different people bring different ideas and talents. Not true: a team never needs to agree, and one person should do all the work.',
      },
    },
    '3:health-message': {
      title: 'Speak Up for Health: Make a Message',
      objective: 'Children match the parts of a health message (a clear message, a reason, a true fact, the right audience, a way to share it) to examples, then plan and make their own message.',
      routine: 'Show two real public health posters (for example, from the CDC). Children find the message, the reason, and the fact on each. Then each child picks a topic (drink water, wash hands, sleep, play outside), checks one fact with the school nurse or a health website a grown-up chooses, and makes a poster for a named audience. Hang the posters where that audience will see them.',
      note: {
        mistake: 'Children mix up a reason and a fact: a fact is something you can count or check; a reason tells why it matters. Some write a message for no one in particular, or a fact they cannot check.',
        words: 'Say: "A fact is something you can count or check. A reason tells why it matters." Ask: "Who do you want to reach? Where will they see it?" "How do you know your fact is true?" On Speak Up for Health: Make a Message, children match each part to its example about drinking water and plan their own message; Level 2 adds the audience and a way to share it, and Level 3 asks them to make the poster.',
        watch: 'Right: a clear message, "Choose water instead of soda"; a reason, "Because your body needs water to work well"; a true fact, "One can of soda has about 10 teaspoons of sugar"; the right audience, "the third graders at our school"; a way to share it, "a poster in the lunchroom." A good poster has one short message, a reason, a fact checked with a grown-up, and a named audience.',
      },
    },

    // ================================================================ PRESCHOOL: a second lesson of a theme block
    'K:space-bubble#p-all-about-me': {
      title: 'All About Me: My Space Bubble',
      objective: 'Children learn that their body belongs to them: they ask before they touch, accept a friend\'s no, and stop at once when someone says "Stop, please."',
      routine: 'Give each child a hula hoop to hold around the waist: that is my space bubble. Children walk around the room without bumping bubbles. Then practice in pairs: one asks, "Can I have a hug, a high five, or a wave?" and the friend picks one. Practice "Stop, please": the friend freezes at once. Praise every stop.',
      week: [
        'Space bubbles: walk with hoops, no bumping; talk about my body, my space.',
        'Ask first: practice "Can I have a hug, a high five, or a wave?" in pairs.',
        'Stop, please: play freeze; the friend stops the moment someone says stop.',
        'My Space Bubble page: circle the hello the friend picks and what you do at "Stop."',
        'Bubble check: tell when to ask first; act out one ask and one stop.',
      ],
      check: 'Asks before touching and stops at once when told "Stop, please"',
      note: {
        mistake: 'Children think a hug is always kind, so a friend who says no is being mean. Some keep chasing or tickling after a friend says stop because they are still having fun.',
        words: 'Say: "My body belongs to me. Your body belongs to you." Ask: "What do we say before we touch?" "What do you do when a friend says Stop, please?" Say: "A friend who picks a wave still likes you." On My Space Bubble: Ask First, read each row aloud: children circle the hello the friend picks, and when the friend says "Stop, please," what they do.',
        watch: 'Right: the hello the friend picks, and stepping back or standing still when the friend says stop; keeping on hugging or chasing is not. The first card of a row, in the green frame, shows what happened; children choose from the cards after it. Take every report of someone not stopping seriously.',
      },
    },
    'K:spot-the-difference#p-camping': {
      title: 'Camping: Look Closely, Find What Changed',
      objective: 'Children compare two pictures and keep looking, on their own, until they find every difference: careful looking and staying with a task.',
      routine: 'Set up a camping scene on a tray: a toy tent, a flashlight, a cup, a pine cone, a toy bear. Children look closely and close their eyes; the teacher changes one thing (removes the cup, turns the tent, adds a leaf). Children open their eyes and find what changed. Make it harder with two changes. Children take turns being the one who makes the change.',
      week: [
        'Camp tray: look at five camping things; close your eyes; find the one that changed.',
        'Two changes: find both on the camp tray; take turns making the change.',
        'Look like a scout: find three things that are different in two photos of a tent.',
        'Find 3 Differences page: circle what is different and check a box for each one.',
        'Partner game: hide one camping toy; your partner finds what is missing.',
      ],
      check: 'Keeps looking until all differences are found, with little help',
      note: {
        mistake: 'Children circle the first difference they see and stop, or circle a part that is the same in both pictures. Some look at the top picture only.',
        words: 'Say: "Look at the top picture, then the same place in the bottom picture." Ask: "Is it the same? Is something missing or new?" Say: "Count your circles. Are there 3? Keep looking." On Find 3 Differences, children find the 3 big things that are different in the bottom picture, circle them, and check a box for each.',
        watch: 'Right: three circles on the bottom picture and three boxes checked. A child who has found two keeps looking at the parts not checked yet: cover the found ones with a finger. Note on the checklist who keeps looking alone and who needs you to stay beside them.',
      },
    },
    'K:kind-words#p-friendship-valentines': {
      title: 'Friendship: Kind Words and Kind Hands',
      objective: 'Children tell kind words and kind hands from unkind ones and use them with classmates: helping, sharing, and saying kind things.',
      routine: 'Use two puppets. One puppet knocks down a block tower; the other says something unkind. Children show with a thumbs-down, then tell the puppets kind words and kind hands to use instead ("Can I help you build it again?"). Each day, children add a heart to a class kindness chart when they see a friend use kind words or kind hands.',
      week: [
        'Puppet show: the puppets act unkind; children tell them kind words to use.',
        'Kind hands: help a friend build, share a toy, help pick up crayons.',
        'Kind words: practice "Can I help?" "Want to play?" "Are you okay?"',
        'Kind Words page: circle what a kind friend does in each row.',
        'Kindness chart: add a heart for each kind act we saw this week.',
      ],
      check: 'Uses kind words or kind hands with a classmate without a reminder',
      note: {
        mistake: 'Children think being kind means doing what a friend wants, even when it is not safe. Some point to the unkind card because it has more happening in it.',
        words: 'Say: "Kind hands help. Kind words make a friend feel good." Ask: "What could a kind friend do here?" "How does the friend feel now?" On Kind Words and Kind Hands, read each row aloud: the first card, in its frame, shows what happened, and children circle what a kind friend does.',
        watch: 'Right: the friend who helps, shares, or helps pick up; the kicks and the pushes are unkind. Children circle a card after the arrow, never the framed first card. Act out only the kind part; the puppets show the unkind one.',
      },
    },
    'K:make-the-sentence-longer#p-weather': {
      title: 'Weather: Say More About It',
      objective: 'Children say a whole sentence about a weather picture and make it longer with where and when words: "The dog plays in the snow in the morning."',
      routine: 'Look out the window each morning. A child starts the weather sentence ("It is raining."); the class makes it longer, one part at a time, with where and when words ("It is raining on the playground this morning."). Stretch a toy slinky or a piece of elastic a little more with each added part. Write the longest sentence on the weather chart.',
      week: [
        'Window weather: say "It is ___." then add where: on the playground.',
        'Stretch it: add a when word to the weather sentence: this morning, today.',
        'Weather pictures: say a whole sentence about each card and make it longer.',
        'Say More page: circle the words that fit the picture; say the long sentence.',
        'Weather report: each child says one long weather sentence to the class.',
      ],
      check: 'Says a whole sentence and adds a where or when part',
      note: {
        mistake: 'Children say one word ("Rain.") or add words that do not fit the picture ("in the sun" for a snowy picture). Some add many "and"s instead of a where or when part.',
        words: 'Say: "Say the whole sentence. Now tell where. Now tell when." Ask: "Where is the dog? When is it?" "Does that fit the picture?" On Say More: Make the Sentence Longer, read each sentence aloud; children look at the picture and circle the words that fit it. The teacher writes the words on the line, or a 5-year-old copies them.',
        watch: 'The picture decides: a dog with snowflakes is in the snow, not in the sun. Listen for one whole sentence when the child says it back. Writing on the line is a stretch for the 5s; for the 3s and 4s, saying the long sentence is the goal.',
      },
    },
    'K:count-syllables#p-zoo': {
      title: 'Zoo Animals: Clap the Syllables',
      objective: 'Children hear that spoken words are made of parts: they clap and count the syllables of animal words (li-on, el-e-phant) and sort pictures by the number of claps.',
      routine: 'Hold up toy zoo animals one at a time. The class says the name and claps each part: lion (li-on, 2), bear (1), elephant (el-e-phant, 3), kangaroo (kan-ga-roo, 3). Children march the animals into a "1 clap," "2 claps," or "3 claps" cage made of blocks. Then clap each child\'s name the same way.',
      week: [
        'Clap the zoo: say and clap lion, bear, giraffe, elephant.',
        'Animal cages: sort toy animals into 1, 2, and 3 clap cages.',
        'Name claps: clap each child\'s name and find a friend with the same claps.',
        'Sort by Syllables page: say each picture, clap it, draw a line to the number.',
        'Robot talk: say zoo words in parts; the class puts the word back together.',
      ],
      check: 'Claps the syllables of a two- or three-part word',
      note: {
        mistake: 'Children clap for every sound they stretch, so "dog" gets three claps, or clap a steady beat that does not match the word. Some count claps but lose track past two.',
        words: 'Say: "Say it, then clap each part." Ask: "How many claps in lion? Put your hand under your chin: your chin drops once for each part." On Sort by Syllables, say each picture\'s name with the children; they clap it and draw a line from the picture to its number of syllables.',
        watch: 'One-beat words are the test: who claps "dog" once? Ask a child who stretches the word to say it at talking speed. Note who can clap a three-part word alone; counting to three with the claps is the 5s\' goal.',
      },
    },
    'K:left-to-right#p-post-office': {
      title: 'Post Office: Read Left to Right',
      objective: 'Children follow print the way we read it: left to right, then down to the next line, page by page, and know that print on a letter carries a message.',
      routine: 'Write a short letter to the class on chart paper ("Dear Class, Come to the post office. Love, Ms. Lee") with a big green dot at the start of each line. Read it with a pointer: left to right, then a sweep back to the next line. Children take turns being the pointer. Then each child "reads" a letter from the class mailbox to a friend, sweeping a finger along each line.',
      week: [
        'Class letter: read it with a pointer, left to right, then back to the next line.',
        'Green dot start: children point to where we start reading each line.',
        'Mailbox letters: sweep a finger under each line while a grown-up reads.',
        'Read Left to Right page: follow the lines with a finger, then trace them.',
        'Write back: dictate a letter; the child points to each line as it is read.',
      ],
      check: 'Points left to right and sweeps back to the next line',
      note: {
        mistake: 'Children start at the right side or at the bottom line, or jump to a picture. At the end of a line some go back up instead of down to the next line.',
        words: 'Say: "We read left to right, then go down to the next line." Ask: "Where do we start? Show me with your finger." "Where do we go next?" On Read Left to Right, Top to Bottom, children follow each line with a finger from left to right and then down, as the page shows.',
        watch: 'Watch the finger at the end of a line: a child who sweeps back and down has it. A child who goes up or right to left needs the green-dot start on every line again.',
      },
    },
    'K:beginning-sounds#p-space': {
      title: 'Space: R Is for Rocket',
      objective: 'Children hear that rocket starts with /r/, match the letter R to its sound, and find pictures whose names begin with /r/.',
      routine: 'Build a rocket from a cardboard tube marked with a big R. Children say "rrrocket" and blast off when they hear a word that starts with /r/ (rain, ring, moon, rabbit, star) and stay seated when it does not. Then hunt for /r/ things in a bag (a toy rabbit, a ribbon, a big plastic ring, a ruler; nothing small enough to fit in a mouth) and put each one in the rocket.',
      week: [
        'Rrrocket: say /r/ for rocket; blast off for /r/ words, sit for other words.',
        'R hunt: find /r/ things in the bag and load them into the rocket.',
        'Big and small R: trace R and r in sand or with a finger on the rug.',
        'Letter of the Week page: trace Rr and circle the pictures that start with /r/.',
        'Name game: who has an /r/ name? Make the class R list for the wall.',
      ],
      check: 'Tells whether a word starts with /r/ and names the letter R',
      note: {
        mistake: 'Children choose by the letter name ("are") instead of the sound /r/, or pick a picture that has /r/ inside its name but not at the start (star, car). Some say the picture with a different name than the page means.',
        words: 'Say: "Say it. What sound do you start with?" Ask: "Rocket: /r/. Rabbit: do you hear /r/ at the start?" On Letter of the Week: Rr, say each picture\'s name aloud with the children first; they trace R and r at the top, circle the three pictures whose names begin with /r/, and write on the lines below if they are ready.',
        watch: 'A child who can say the sound but not find the letter needs letter play, not more listening. Name every picture before the children circle, so a picture called by another name does not count against them. The writing rows are a stretch for the 5s.',
      },
    },
    'K:story-questions#p-school': {
      title: 'Back to School: Ask and Answer About a Story',
      objective: 'Children answer who, where, what, and how questions about a story read aloud, and ask a question of their own.',
      routine: 'Read a short picture book about the first day of school twice this week. Hold a question ball: whoever catches it answers a question (Who was nervous? Where did she hang her backpack?) or asks one of their own ("Why was he sad?"). Act out one part of the story at the rug, then point to the page that shows the answer.',
      week: [
        'Read aloud: a first-day-of-school story; who is in it, and where are they?',
        'Question ball: catch it and answer who, where, or what.',
        'My question: each child asks one question about the story.',
        'Ask and Answer page: listen to the story; circle the picture that answers.',
        'Act it out: play one part of the story and point to the page that shows it.',
      ],
      check: 'Answers a who or where question about a story and asks one',
      note: {
        mistake: 'Children answer from their own life instead of the story ("My mom walks me"), or tell a fact when asked for a question. Some guess from the pictures without listening.',
        words: 'Say: "The story tells us the answer." Ask: "Which picture shows that?" "Can you turn that into a question? Start with who or what." On Ask and Answer Questions About a Story, read the story and each question aloud; children circle the picture that answers it and tell how they know.',
        watch: 'An answer is right when the story says it. For a child\'s own question, accept any real question about the story, even one the story does not answer. Note on the checklist who answers who and where, and who can ask a question.',
      },
    },
    'K:subitize#p-bugs': {
      title: 'Bugs: How Many Dots? Look Fast!',
      objective: 'Children see small amounts (1 to 5) at a glance, without counting one by one: ladybug dots, dice, and frame patterns.',
      routine: 'Make paper ladybugs with 1 to 5 black dots. Flash a ladybug for two seconds, then hide it; children hold up fingers to show how many dots they saw. Then play Ladybug Match: find the dice, the dot card, and the ladybug that show the same number. Add bug counters on a five-frame: "Show me 3 bugs. How many empty spaces?"',
      week: [
        'Flash ladybugs: look fast, hide, show the number of dots with fingers.',
        'Ladybug Match: match a ladybug, a dice face, and a dot card with the same number.',
        'Bugs on a frame: put 1 to 5 bugs on a five-frame and say how many, fast.',
        'How Many? Quick! page: look fast and circle how many you see.',
        'Dice game: roll, say the number without counting, move a bug that many spaces.',
      ],
      check: 'Says how many (up to 4 or 5) at a glance without counting by ones',
      note: {
        mistake: 'Children count each dot by touching it, so the quick look turns into slow counting. Some guess a big number when the dots are spread out.',
        words: 'Say: "Look fast. Do not count. How many?" Ask: "How did you know so fast? Did you see 2 and 2?" On How Many? Quick!, children look quickly at each group of pictures and circle how many they see.',
        watch: 'Watch for moving lips and pointing fingers: those children are still counting by ones, which is fine at first. Stay with one to three for the 3s and with dice patterns, which look the same every time; the 5s work up to five.',
      },
    },
    'K:take-away#p-pond': {
      title: 'Pond: Frogs Jump Off the Log',
      objective: 'Children take away from a small group with objects and a ten-frame and tell how many are left: "5 frogs, 2 jump off, 3 are left."',
      routine: 'Put a paper log on the floor and five toy frogs (or green counters) on it. Sing "Five Little Speckled Frogs": each time a frog jumps into the pool (a blue mat), children count how many are left on the log. Then do it on a ten-frame: put the frogs on, slide off the ones that jump, and count the ones that stay.',
      week: [
        'Speckled frogs: sing; one frog jumps in; how many are left on the log?',
        'Two jump: take two frogs off the log and count who is left.',
        'Frog frame: frogs on a ten-frame; slide off the ones that jump; count the rest.',
        'Take Away page: count the dots; the crossed-out dots are gone; say how many are left.',
        'Pond story: children make up a take-away story with frogs and act it out.',
      ],
      check: 'Takes some away from a small group and tells how many are left',
      note: {
        mistake: 'Children count all the dots, including the crossed-out ones, or count the ones taken away instead of the ones left. Some start over from one each time.',
        words: 'Say: "The crossed-out ones are gone. Count the ones that are left." Ask: "How many frogs were on the log? How many jumped? How many are left?" On Take Away on the Ten-Frame, children count the dots; the crossed-out dots are taken away, and children say (or write) how many are left.',
        watch: 'Watch which dots a child touches while counting. With real counters, have the child slide the frogs that jump off the frame so only the ones left stay on it. Writing the number is a stretch for the 5s; saying it is enough for the 3s and 4s.',
      },
    },
    'K:patterns#p-fall-forest': {
      title: 'Fall: What Comes Next?',
      objective: 'Children copy, extend, and fill in simple patterns (AB, then ABC and AABB) with real fall things and with pictures.',
      routine: 'Bring a basket of fall things from the walk: leaves, pine cones, and big acorns (acorns can be choked on: keep them on the table and count them back into the basket). Make an AB pattern on a strip of paper (leaf, acorn, leaf, acorn) and chant it together. Children add the next one, then make their own pattern for a friend to continue. Hide one piece of a pattern under a cup: what is missing? Try AABB with the 5s.',
      week: [
        'Fall walk: collect leaves, acorns, and pine cones for patterns.',
        'Leaf, acorn: chant an AB pattern and add the next one.',
        'What is missing? Hide one piece under a cup; find what goes there.',
        'What Comes Next? page: say the pattern aloud and circle what comes next.',
        'My pattern: make a pattern with fall things; a friend continues it.',
      ],
      check: 'Continues an AB pattern and tells the part that repeats',
      note: {
        mistake: 'Children add any piece they like, or copy the last piece again ("acorn, acorn"). Some chant the pattern right but circle a picture without looking at the end of the row.',
        words: 'Say: "Say the pattern with me: apple, pear, apple, pear." Ask: "What part repeats?" "What comes next?" On What Comes Next?, children say each pattern aloud and circle the picture that comes next.',
        watch: 'Watch who can tell you the part that repeats, not only the next picture. A child who chants right and circles wrong stopped chanting before looking at the choices: have the child chant again, say the next word aloud, and then find it.',
      },
    },
    'K:shape-naming#p-construction': {
      title: 'Construction: Shapes in What We Build',
      objective: 'Children name circles, triangles, squares, and rectangles in any position and size, and count the triangles and squares in a built figure.',
      routine: 'Builders look for shapes: tape a big triangle, square, and rectangle on the floor with masking tape and have children walk the sides. Then they build walls and roofs with pattern blocks or wooden blocks and name each shape they use, turning a square on its corner: "Still a square." Count the triangles in a pattern-block house.',
      week: [
        'Tape shapes: walk the sides of a floor triangle, square, and rectangle.',
        'Shape hunt: find shapes on tools and machines in a construction picture book.',
        'Builder blocks: build a house; name each shape; turn a square: still a square!',
        'Shape pages: count the triangles and squares in each picture; circle shape names.',
        'Blueprint: copy a simple pattern-block house and count its shapes.',
      ],
      check: 'Names a turned square or a long triangle by its shape',
      note: {
        mistake: 'Children call a turned square a diamond and a long, thin triangle "not a triangle." Some count a big square made of small ones only once, or count the same triangle twice.',
        words: 'Say: "A triangle has 3 sides. A square has 4 sides that are the same length and 4 square corners." Ask: "I turned it. Is it still a square? How do you know?" On Tangram Puzzles: Count the Triangles and Squares, children count the triangles and squares in each picture (the teacher writes the numbers or the 5s write them); on 2D Shapes, read the names beside each shape, and children circle the right one.',
        watch: 'Listen to what children say about the long, thin triangle and the turned square. A child who counts the sides to decide is using the rule; a child who says "it does not look like one" is going by the picture and needs more turning and building.',
      },
    },
    'K:position-words#p-toys': {
      title: 'Toys: Inside, Outside, On, Under, Beside',
      objective: 'Children use position words (in, inside, outside, on, under, beside) to say and show where toys are.',
      routine: 'Bring the toy box to the rug. Give directions with real toys: "Put the ball inside the box. Put the doll on the box. Put the truck beside the box. Put the bear under the table." Then children give the directions to a friend. Play I Spy with position words ("I spy a car outside the box").',
      week: [
        'Toy box: put toys inside, outside, on, and beside the box as the teacher says.',
        'Simon says: put your hands on, under, and beside your knees.',
        'I Spy: "I spy a block inside the box." Find it and say where it is.',
        'Position pages: circle the toys inside the shape; circle on, under, and beside.',
        'Clean-up words: say where each toy goes while putting the room away.',
      ],
      check: 'Puts a toy in, on, under, or beside when asked, and says where it is',
      note: {
        mistake: 'Children mix up on and in, or say "there" instead of a position word. On the inside page some circle a toy touching the line or the toys around the shape.',
        words: 'Say: "Inside means in the shape. Outside means not in it." Ask: "Where is the bear? Use a position word." On Inside and Outside, children circle every toy inside the big shape; on On, Under, Beside, each card names a place (on, under, or beside the box), and children circle the picture that is there.',
        watch: 'Watch who can also SAY where a toy is, not only move or circle it. Note who uses on, under, and beside correctly in play; inside and outside come first for the 3s.',
      },
    },
  },
};
