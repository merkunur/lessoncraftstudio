/**
 * data/curr-en/t3-g2.js — the bank of the English C3 batch T3, Grade 2 (Daily Teaching System, 2026-12-14; lines of
 * lcs-stage-d/stage-f/curr-en/t3/LINES-T3.md). Every text is original, in American English, at a grade-2 reading level.
 * Read by types/_shared/curr-en-t3-g2.js; the gate qa/verify-curr-en-t3.js holds its own answers apart from this file.
 */
'use strict';

/* ---------------------------------------------------------------- G2-760 group words (L.2.1.a) */
// right: the group word; wrong: words no grown-up would use for these things (the gate checks them against its own list)
const COLLECTIVE = [
  { noun: 'birds', right: 'flock', pic: 'many:birds 2/sparrow', s: ['A', 'of birds flew over the barn.'], wrong: ['herd', 'school', 'pack'] },
  { noun: 'cows', right: 'herd', pic: 'many:farm animals/cow', s: ['A', 'of cows ate grass in the field.'], wrong: ['flock', 'school', 'swarm'] },
  { noun: 'fish', right: 'school', pic: 'many:ocean life/fish', s: ['A', 'of fish swam past our boat.'], wrong: ['herd', 'flock', 'pack'] },
  { noun: 'bees', right: 'swarm', pic: 'many:insects and bugs/bee', s: ['A', 'of bees buzzed around the flowers.'], wrong: ['herd', 'school', 'flock'] },
  { noun: 'wolves', right: 'pack', pic: 'many:animals/wolf', s: ['A', 'of wolves howled at the moon.'], wrong: ['school', 'swarm', 'flock'] },
  { noun: 'elephants', right: 'herd', pic: 'many:zoo animals/elephant', s: ['A', 'of elephants walked to the river.'], wrong: ['school', 'swarm', 'flock'] },
  { noun: 'grapes', right: 'bunch', pic: 'At the Supermarket/grapes', s: ['Mom washed a', 'of grapes for lunch.'], wrong: ['herd', 'school', 'swarm'] },
  { noun: 'players', right: 'team', s: ['A', 'of players ran onto the field.'], wrong: ['herd', 'swarm', 'deck'] },
  // a non-animal item gets a non-animal distractor (else the one non-animal word stands out); never 'stack' for the cards
  // (a stack of cards is also right)
  { noun: 'cards', right: 'deck', s: ['Dad mixed up the', 'of cards.'], wrong: ['crowd', 'flock'] },
  { noun: 'books', right: 'stack', s: ['A tall', 'of books sat on the desk.'], wrong: ['deck', 'herd'] },
  { noun: 'flowers', right: 'bouquet', s: ['Grandma got a', 'of flowers for her birthday.'], wrong: ['herd', 'school', 'swarm'] },
  { noun: 'students', right: 'class', s: ['Ms. Park took her', 'of students to the zoo.'], wrong: ['herd', 'swarm', 'deck'] },
  { noun: 'ants', right: 'colony', lv3: true, s: ['A', 'of ants lives under the big rock.'], wrong: ['herd', 'flock', 'deck'] },
  { noun: 'lions', right: 'pride', lv3: true, s: ['A', 'of lions rested in the shade.'], wrong: ['flock', 'school', 'deck'] },
  { noun: 'musicians', right: 'band', lv3: true, s: ['A', 'of musicians played in the park.'], wrong: ['herd', 'flock', 'swarm'] },
  { noun: 'puppies', right: 'litter', lv3: true, s: ['Our dog had a', 'of five puppies.'], wrong: ['herd', 'school', 'flock'] },
];

/* ---------------------------------------------------------------- G2-761 reflexive pronouns (L.2.1.c) */
// subj: who the sentence is about (the gate decides the pronoun from it by its own table)
const REFLEXIVE = [
  { s: ['I made this card all by', '.'], subj: 'I' },
  { s: ['I can tie my shoes by', 'now.'], subj: 'I' },
  { s: ['We cleaned up the whole room by', '.'], subj: 'we' },
  { s: ['We wrote the class play', '.'], subj: 'we' },
  { s: ['Sam and I made', 'some lunch.'], subj: 'Sam and I', lv: 3 },
  { s: ['Ben looked at', 'in the mirror.'], subj: 'Ben' },
  { s: ['Tom hid', 'behind the big tree.'], subj: 'Tom' },
  { s: ['Grandpa fixed the fence by', '.'], subj: 'Grandpa' },
  { s: ['Mr. Brown cut', 'a slice of bread.'], subj: 'Mr. Brown' },
  { s: ['Maya taught', 'to ride a bike.'], subj: 'Maya' },
  { s: ['Lily dried', 'off with a towel.'], subj: 'Lily' },
  { s: ['Emma wrote a note to', 'so she would not forget.'], subj: 'Emma' },
  { s: ['The kids made', 'a snack after school.'], subj: 'the kids' },
  { s: ['My sisters dressed', 'for the party.'], subj: 'my sisters' },
  { s: ['Mom and Dad bought', 'new bikes.'], subj: 'Mom and Dad', lv: 3 },
  { s: ['Did you hurt', 'on the slide, Leo?'], subj: 'you' },
  { s: ['Leo, you can help', 'to a cup of water.'], subj: 'you' },
  { s: ['The cat licked', 'clean.'], subj: 'the cat' },
  { s: ['The puppy scratched', 'behind the ear.'], subj: 'the puppy' },
];
const REFLEXIVES = ['myself', 'yourself', 'himself', 'herself', 'itself', 'ourselves', 'themselves'];

/* ---------------------------------------------------------------- G2-762 formal and informal (L.2.3.a) */
// one message, said to a friend (two ways) and written to the principal (one way)
const REGISTER = [
  { id: 'thanks', formal: 'Thank you very much for the new books.', informal: ['Thanks a bunch for the new books!', 'Hey, the new books are super cool. Thanks a lot!'] },
  { id: 'hello', formal: 'Dear Mrs. Lopez,', informal: ['Hey, Mrs. Lopez!', 'Hi there, Mrs. Lopez!'] },
  { id: 'ball', formal: 'May we please have a new ball for recess?', informal: ['Can we get a new ball? Ours is busted.', 'We really need a new ball, like, right now, okay?'] },
  { id: 'invite', formal: 'Would you like to visit our class play on Friday?', informal: ['Wanna come see our play Friday?', 'Come check out our play on Friday. It’s gonna be awesome!'] },
  { id: 'garden', formal: 'Our class is going to plant a garden.', informal: ['Our class is gonna plant a garden.', 'Guess what? We’re doing a garden thing!'] },
  { id: 'lunch', formal: 'Thank you for the healthy lunches.', informal: ['Lunch is so yummy. Thanks!', 'The lunches are super good, no joke!'] },
  { id: 'sorry', formal: 'I am sorry that I cannot come to the meeting.', informal: ['Sorry, can’t make it!', 'Nope, I can’t come to the meeting, so sorry about that!'] },
  { id: 'trip', formal: 'The trip to the science museum was very interesting.', informal: ['The museum trip was awesome!', 'The museum trip was so cool, you know? We saw a giant T. rex!'] },
  { id: 'won', formal: 'I am happy to tell you that our team won the game.', informal: ['Guess what? We won!', 'Guess what? We totally won the big game on Saturday!'] },
  { id: 'bye', formal: 'Sincerely, Ava Brown', informal: ['See ya later, alligator! Ava', 'Bye for now! Ava'] },
];

/* ---------------------------------------------------------------- G2-763 read it three times (RF.2.4.b) */
// one passage a line: the word count is printed at the end of each line (counted by the page, never typed in)
const REREAD = {
  1: [
    { title: 'The Lost Mitten', lines: ['It was a cold day in the park.', 'Nell and her dog Pip ran in the snow.', 'Pip dug a hole and found a red mitten.', '“Is this your mitten?” Nell asked a boy.', 'The boy shook his head.', 'Nell asked a girl on a sled.', '“No, mine are blue,” said the girl.', 'Then Nell saw a small boy by the gate.', 'One of his hands was pink and cold.', '“Is this yours?” Nell asked.', 'The boy smiled a big smile.', '“Yes! Thank you!” he said.', 'He put the mitten on his cold hand.', 'Pip wagged his tail, and Nell gave him a pat.', '“Good dog,” she said. “You found it!”'] },
    { title: 'Our Class Fish', lines: ['Our class has a fish named Bubbles.', 'Bubbles is orange and white.', 'He lives in a tank by the window.', 'Every morning, one of us feeds him.', 'We drop in a pinch of food. Not too much!', 'Bubbles swims up fast to eat.', 'On Fridays, Mr. Ray checks the water.', 'He makes sure it is clean.', 'Last week, Bubbles hid behind a rock all day.', 'We were worried. “Is he sick?” asked Jen.', 'The next day, he swam out again.', 'He looked just fine.', '“Maybe he wanted a nap,” said Mr. Ray.', 'We all laughed.', 'We are glad that Bubbles is our fish.'] },
  ],
  2: [
    { title: 'The Big Storm', lines: ['Dark clouds rolled over the hill.', 'Grandma looked up at the sky.', '“A storm is coming,” she said. “Let’s go in.”', 'Max and Rosa ran to close the windows.', 'Grandma put the chickens in the barn.', 'Then the rain came down hard.', 'Boom! The thunder was so loud that Max jumped.', '“I don’t like storms,” he said in a small voice.', 'Rosa held his hand. “Let’s count,” she said.', '“When we see a flash, we count until the boom.”', 'Flash! “One, two, three, four, five!”', 'Boom! The sound was not so loud this time.', '“The storm is moving away,” said Grandma.', 'Soon the rain was soft and slow.', 'The sun peeked out from behind a cloud.', 'Max ran to the window. “Look!” he shouted.', '“A rainbow!”'] },
    { title: 'The Bake Sale', lines: ['Our class had a bake sale on Friday.', 'We wanted to buy new books for the library.', 'Lena made banana bread with her dad.', 'Omar and his mom made oatmeal cookies.', 'I helped my brother make lemon bars.', 'We set up two tables in the front hall.', 'At first, nobody came.', '“Will anyone buy something?” asked Lena.', 'Then the bell rang, and families came in.', '“Cookies, please!” said a little boy.', '“Two lemon bars for me,” said a dad.', 'We sold and sold and sold.', 'By three o’clock, every plate was empty.', 'We counted the money together.', 'We had sixty-two dollars!', '“Hooray!” we all shouted.', 'Next week, we will pick out the new books.'] },
  ],
  3: [
    { title: 'The Science Fair', lines: ['Ava had a big question.', 'Which paper towel holds the most water?', 'She got three kinds of paper towels at the store.', 'She cut each one into a square of the same size.', 'Then she dipped each square into a cup of water.', 'She let it drip for ten seconds.', 'Next, she squeezed the water into a measuring cup.', 'The blue towel held the most water.', 'The white towel held the least.', 'Ava made a chart and drew a picture of each test.', 'On the day of the fair, a judge stopped at her table.', '“Tell me about your test,” he said.', 'Ava took a deep breath.', '“I wanted to know which towel holds the most water.', 'So I tested each one three times.”', 'The judge nodded. “Why three times?” he asked.', '“So I could be sure,” said Ava.', '“That is just what scientists do,” he said.'] },
    { title: 'Night Sounds', lines: ['Our family went camping by the lake.', 'That night, I lay awake in the tent.', 'Hoo, hoo! “What was that?” I whispered.', '“Just an owl,” said Dad. “Go to sleep.”', 'Then I heard a splash.', '“What was that?” I asked again.', '“Maybe a fish jumped,” said Mom.', 'I pulled my sleeping bag up to my nose.', 'Crunch, crunch, crunch.', 'Something was walking outside the tent!', 'My heart beat fast.', 'Dad turned on his flashlight and looked out.', 'Then he started to laugh. “Come and see,” he said.', 'I peeked out of the tent.', 'A raccoon was eating our crackers!', 'It looked at us with its little black mask.', 'Then it ran off into the woods.', '“Next time,” said Dad, “we will put the food away.”', 'In the morning, we found tiny paw prints all around the tent.', '“Our raccoon visitor,” Mom said with a smile.'] },
  ],
};

/* ---------------------------------------------------------------- G2-764 who, what, where, when, why, how (RI.2.1) */
// q: [question word, question, right answer, [wrong, wrong], the number of the sentence that gives it]
const WH = {
  1: [
    { id: 'fire', title: 'A Visit from Firefighters', s: ['Two firefighters visited our school.', 'They came on Monday morning.', 'They parked their big red truck in the parking lot.', 'Firefighter Cruz showed us her helmet and her heavy boots.', 'She told us to stay low to the ground if there is smoke.', 'Then each of us got to sit in the truck.'],
      q: [['Who', 'Who visited our school?', 'two firefighters', ['two police officers', 'two nurses'], 1], ['When', 'When did they come?', 'on Monday morning', ['on Friday afternoon', 'on Monday night'], 2],
        ['Where', 'Where did they park the truck?', 'in the parking lot', ['on the playground', 'in front of the library'], 3], ['What', 'What did Firefighter Cruz show us?', 'her helmet and boots', ['her hose and ladder', 'her dog and badge'], 4]] },
    { id: 'garden', title: 'Our Class Garden', s: ['Our class planted a garden in the spring.', 'We planted it behind the gym.', 'Mr. Lee brought seeds for beans and carrots.', 'Every day, two children watered the plants.', 'In June, we picked the beans and ate them for lunch.'],
      q: [['Who', 'Who brought the seeds?', 'Mr. Lee', ['the principal', 'Ana’s grandma'], 3], ['Where', 'Where did we plant the garden?', 'behind the gym', ['next to the bus stop', 'inside the classroom'], 2],
        ['When', 'When did we plant it?', 'in the spring', ['in the winter', 'in the fall'], 1], ['What', 'What did we pick in June?', 'beans', ['tomatoes', 'apples'], 5]] },
  ],
  2: [
    { id: 'beaver', title: 'How Beavers Build a Home', s: ['Beavers live in ponds and streams.', 'A whole family of beavers works together to build a home.', 'Their home is called a lodge.', 'They build it in the fall, before the water freezes.', 'Beavers cut down small trees with their strong front teeth.', 'They pile up sticks and mud in the middle of the pond.', 'The lodge keeps them safe because its door is under the water.'],
      q: [['Who', 'Who builds the home?', 'a family of beavers', ['one old beaver', 'a family of otters'], 2], ['What', 'What is the home called?', 'a lodge', ['a nest', 'a den'], 3],
        ['When', 'When do they build it?', 'in the fall', ['in the spring', 'in the summer'], 4], ['How', 'How do they cut down trees?', 'with their strong front teeth', ['with their sharp claws', 'with their flat tails'], 5],
        ['Where', 'Where do they build the lodge?', 'in the middle of the pond', ['under a big rock', 'high up in a tree'], 6], ['Why', 'Why does the lodge keep them safe?', 'its door is under the water', ['it is made of stones', 'it is taller than a tree'], 7]] },
    { id: 'monarch', title: 'The Monarchs’ Long Trip', s: ['Every fall, millions of monarch butterflies fly south.', 'Many of them fly all the way to Mexico.', 'They go there because the winter up north is too cold for them.', 'A monarch flies far by flapping and then gliding on the wind.', 'In Mexico, the butterflies rest in tall fir trees.', 'Scientists put tiny tags on some wings to follow the trip.', 'In the spring, the monarchs start to fly north again.'],
      q: [['Who', 'Who follows the trip?', 'scientists', ['farmers', 'bus drivers'], 6], ['What', 'What do the monarchs do every fall?', 'fly south', ['lay eggs in the snow', 'sleep under the ground'], 1],
        ['Where', 'Where do many of them go?', 'to Mexico', ['to Canada', 'to the ocean'], 2], ['When', 'When do they fly north again?', 'in the spring', ['in the fall', 'in the winter'], 7],
        ['Why', 'Why do they fly south?', 'the winter up north is too cold', ['there are no trees up north', 'they want to see the ocean'], 3], ['How', 'How does a monarch fly so far?', 'by flapping and gliding on the wind', ['by riding on the backs of birds', 'by flying only at night'], 4]] },
  ],
  3: [
    { id: 'bus', title: 'The Library Bus', s: ['In our town, a library bus visits the Pine Street park.', 'It comes every Tuesday after school.', 'The bus is full of shelves with books for children.', 'Ms. Gray drives the bus and helps children find books.', 'Children use a library card to take books home.', 'The town started the bus because the library is far from Pine Street.', 'Now more children can borrow books each week.', 'Last year, the bus lent more than two thousand books.'],
      q: [['Who', 'Who drives the bus?', 'Ms. Gray', [], 4], ['What', 'What is on the bus?', 'shelves of books for children', [], 3], ['Where', 'Where does the bus go?', 'to the Pine Street park', [], 1],
        ['When', 'When does it come?', 'every Tuesday after school', [], 2], ['Why', 'Why did the town start the bus?', 'the library is far from Pine Street', [], 6], ['How', 'How do children take books home?', 'with a library card', [], 5]] },
    { id: 'syrup', title: 'From Tree to Syrup', s: ['Maple syrup comes from the sap of maple trees.', 'The sap is collected in late winter, when days are warm and nights are cold.', 'Farmers drill a small hole in each tree and put in a tap.', 'The sap drips out of the tap into a bucket.', 'Next, the sap is boiled in a big pan in a sugar house.', 'It is boiled for hours because the sap is mostly water.', 'As the water boils away, the sap turns into thick, sweet syrup.', 'It takes about forty buckets of sap to make one bucket of syrup.'],
      q: [['Who', 'Who drills the holes?', 'farmers', [], 3], ['What', 'What does maple syrup come from?', 'the sap of maple trees', [], 1], ['When', 'When is the sap collected?', 'in late winter', [], 2],
        ['Where', 'Where is the sap boiled?', 'in a sugar house', [], 5], ['Why', 'Why is it boiled for hours?', 'the sap is mostly water', [], 6], ['What', 'What happens to the water in the sap as it boils?', 'it boils away, and the sap turns into thick, sweet syrup', [], 7]] },
  ],
};

/* ---------------------------------------------------------------- G2-765 bold words (RI.2.4) */
// words: [word as printed in bold, right meaning, [wrong, wrong]]; gloss: the glossary's own wording (fold-under strip)
const BOLD = {
  1: [
    { id: 'pond', title: 'Life in a Pond', text: 'A pond is a **habitat** for many animals. Frogs, fish, and ducks all find food and a home there. A heron is a **predator**. It stands very still, then grabs a fish with its long beak. In winter, some frogs **hibernate**. They sleep in the mud at the bottom of the pond until spring.',
      words: [['habitat', 'a place where an animal lives and finds food', ['a kind of food that people feed to fish in a tank', 'a big storm']], ['predator', 'an animal that hunts other animals', ['an animal that eats only leaves, grass, and plants', 'a baby bird']], ['hibernate', 'sleep through the winter', ['swim very fast to get away from danger', 'build a nest']]],
      gloss: { habitat: 'the natural home of a plant or an animal', predator: 'an animal that catches and eats other animals', hibernate: 'to rest or sleep for the whole winter' } },
    { id: 'town', title: 'Our Town', text: 'Our town is a **community**. Many families live, work, and play here together. The leader of our town is the **mayor**. Every four years, grown-ups **vote** to choose the mayor. Each person marks one name on a paper, and the name with the most marks wins.',
      words: [['community', 'a group of people who live and work in one place', ['a big house where only one family lives all year long', 'a kind of park']], ['mayor', 'the leader of a town', ['a worker who fixes roads', 'a person who sells food']], ['vote', 'make a choice that gets counted', ['build a new road', 'move to a new town with your whole family']]],
      gloss: { community: 'the people who live in one place, and the place itself', mayor: 'the person chosen to lead a town or a city', vote: 'to show your choice so that it can be counted' } },
  ],
  2: [
    { id: 'seeds', title: 'Seeds on the Move', text: 'A seed needs space to grow, so many plants **scatter** their seeds. Some seeds have fluffy parts that float on the **breeze**. A dandelion seed can drift far away. Other seeds are inside berries. When a bird eats a berry, the seed lands somewhere new. Then the seed may **sprout** if it gets water and sun. A tiny **root** grows down into the soil to drink.',
      words: [['scatter', 'spread out in many places', ['keep all of them close together in one spot', 'eat up']], ['breeze', 'a soft wind', ['a heavy rain', 'a bright light']], ['sprout', 'begin to grow', ['dry up', 'fall off a tree']], ['root', 'the part of a plant under the ground', ['the top of a flower', 'the fluffy part of a seed that floats in the wind']]],
      gloss: { scatter: 'to throw or spread things all over', breeze: 'a light, gentle wind', sprout: 'to start to grow', root: 'the plant part that grows under the ground and takes in water' } },
    { id: 'school', title: 'People Who Help Our School', text: 'Many people help our school every day. The **custodian** cleans the halls and fixes anything that breaks. At noon, we eat in the **cafeteria**, where the cooks serve hot lunch on trays. Some parents **volunteer** in the library. They help without getting paid. Our class follows a **schedule** on the wall. It tells us when we have reading, math, art, and recess.',
      words: [['custodian', 'a worker who cleans and fixes things in a building', ['a person who teaches music', 'a person who drives the school bus every morning and afternoon']], ['cafeteria', 'a room where people get and eat meals', ['a room full of books that children can take home', 'a room with a stage']], ['volunteer', 'help without being paid', ['get paid a lot of money for the work you do', 'stay at home']], ['schedule', 'a plan that shows when things happen', ['a list of names', 'a map that shows where each room in the school is']]],
      gloss: { custodian: 'a person whose job is to clean and take care of a building', cafeteria: 'a place where people choose food and eat it', volunteer: 'to offer to do a job for no pay', schedule: 'a list of times when things will happen' } },
  ],
  3: [
    { id: 'water', title: 'Where Does a Puddle Go?', text: 'When the sun heats a puddle, the water **evaporates**. It turns into a gas called water **vapor** and rises into the air. High in the sky, the air is cool. The vapor cools and **condenses** into tiny drops of water. The drops gather and form clouds. When the drops get big and heavy, they fall as rain or snow. Water that falls from the sky is called **precipitation**.',
      words: [['evaporates', 'turns from water into a gas', []], ['vapor', 'water as a gas in the air', []], ['condenses', 'turns from a gas back into drops of water', []], ['precipitation', 'water that falls from the sky, like rain or snow', []]],
      gloss: { evaporates: 'changes from a liquid into a gas', vapor: 'a gas that was a liquid, like water in the air', condenses: 'changes from a gas into a liquid', precipitation: 'rain, snow, sleet, or hail that falls to the ground' } },
    { id: 'laws', title: 'Good Citizens', text: 'Our town has **laws** to keep people safe, and everyone in town must follow them. A **citizen** is a person who belongs to a town or a country. Good citizens help keep their town clean. They pick up **litter**, like old cans and candy wrappers, and put it in the trash. A **pedestrian** who walks to school crosses the street at the crosswalk.',
      words: [['laws', 'rules that everyone in a place must follow', []], ['citizen', 'a person who belongs to a town or a country', []], ['litter', 'trash left lying on the ground', []], ['pedestrian', 'a person who is walking', []]],
      gloss: { laws: 'rules made by a town, a state, or a country', citizen: 'a member of a town, a state, or a country', litter: 'trash that is thrown on the ground', pedestrian: 'a person who travels on foot' } },
  ],
};

/* ---------------------------------------------------------------- G2-766 the author's purpose (RI.2.6) */
// kind: answer (a question it answers), explain (how something happens or is done), describe (what something is like)
const PURPOSE = [
  { id: 'purr', kind: 'answer', title: 'Why Do Cats Purr?', s: ['Why do cats purr?', 'Cats often purr when they feel safe and happy.', 'A mother cat purrs to tell her kittens that she is near.', 'Some cats purr to calm down when they are hurt.'], aim: 'answer why cats purr', other: ['explain how to brush a cat that purrs', 'describe what a cat looks like when it purrs'] },
  { id: 'fishsleep', kind: 'answer', title: 'Do Fish Sleep?', s: ['Do fish ever sleep?', 'Yes, they do, but not the way we do.', 'Fish have no eyelids, so their eyes stay open.', 'They rest by floating still in a safe spot.'], aim: 'answer whether fish sleep', other: ['explain how to clean a fish tank', 'describe the colors of fish'] },
  { id: 'penguins', kind: 'answer', title: 'Where Do Penguins Live?', s: ['Where do penguins live?', 'Most penguins live in the southern half of the world.', 'Many live on the ice near the South Pole.', 'Some live on warm, rocky beaches in Africa.'], aim: 'answer where penguins live', other: ['explain how penguins catch fish', 'describe a penguin’s feathers'] },
  { id: 'pandas', kind: 'answer', title: 'What Do Pandas Eat?', s: ['What do giant pandas eat?', 'Giant pandas eat bamboo for most of the day.', 'A panda may chew bamboo for twelve hours.', 'Now and then, it eats a small animal or some fruit.'], aim: 'answer what pandas eat', other: ['explain how bamboo grows', 'describe a panda’s black and white fur'] },
  { id: 'pumpkin', kind: 'explain', title: 'From Seed to Pumpkin', s: ['First, a pumpkin seed is planted in warm soil.', 'Next, a little sprout pushes up.', 'Then long vines grow, and yellow flowers open.', 'Last, a small green pumpkin grows and turns orange.'], aim: 'explain how a pumpkin grows', other: ['answer which pumpkin is the biggest', 'describe the seeds inside a pumpkin'] },
  { id: 'snowflake', kind: 'explain', title: 'Make a Paper Snowflake', s: ['First, fold a square of paper to make a triangle.', 'Next, fold it in half two more times.', 'Then cut small shapes along the edges.', 'Last, open the paper to see your snowflake.'], aim: 'explain how to make a paper snowflake', other: ['answer why a snowflake has six sides', 'describe the paper snowflakes on our window'] },
  { id: 'butterfly', kind: 'explain', title: 'A Caterpillar Changes', s: ['First, a caterpillar hatches from a tiny egg.', 'It eats leaves and grows bigger and bigger.', 'Next, it makes a hard case called a chrysalis.', 'Last, a butterfly comes out and dries its wings.'], aim: 'explain how a caterpillar becomes a butterfly', other: ['answer how long a caterpillar lives', 'describe the colors on a butterfly'] },
  { id: 'rain', kind: 'explain', title: 'Making Rain', s: ['First, the sun warms water in lakes and oceans.', 'Next, the water rises into the air.', 'Then, high up, it cools and makes clouds.', 'Last, the drops get heavy and fall as rain.'], aim: 'explain how rain forms', other: ['answer which city gets the most rain', 'describe a rainy day at school'] },
  { id: 'sloth', kind: 'describe', title: 'The Sloth', s: ['A sloth has long arms and long, curved claws.', 'Its fur is shaggy and brown.', 'Sometimes tiny green algae grow in its fur!', 'Its round face looks like it is smiling.'], aim: 'describe what a sloth looks like', other: ['explain how a sloth climbs down a tree', 'answer how long sloths sleep'] },
  { id: 'classroom', kind: 'describe', title: 'Our Classroom', s: ['Our classroom has big windows that look out on the playground.', 'There are four round tables with blue chairs.', 'A reading rug with letters on it sits in one corner.', 'Our class hamster lives in a cage by the door.'], aim: 'describe our classroom', other: ['explain how to keep our classroom clean', 'answer which classroom has the most children'] },
  { id: 'desert', kind: 'describe', title: 'The Desert at Night', s: ['At night, the desert is cool and quiet.', 'The sky is dark and full of bright stars.', 'The sand feels soft and a little cold.', 'Crickets chirp, and an owl hoots far away.'], aim: 'describe the desert at night', other: ['explain how desert animals find water at night', 'answer why deserts are hot in the day'] },
  { id: 'eagle', kind: 'describe', title: 'The Bald Eagle', s: ['A bald eagle has a white head and a white tail.', 'Its body and wings are dark brown.', 'It has a big yellow beak with a hook at the end.', 'Its yellow feet have sharp black claws.'], aim: 'describe what a bald eagle looks like', other: ['explain how an eagle builds a nest', 'answer where bald eagles live'] },
];

/* ---------------------------------------------------------------- G2-767 the author's point and its reasons (RI.2.8) */
const REASONS = {
  1: [
    { id: 'helmet', title: 'Wear a Helmet', point: 'A helmet keeps bike riders safe.', reasons: ['A helmet protects your head if you fall.', 'A bright helmet helps drivers see you.', 'A helmet that fits well stays on in a crash.'], other: ['Helmets come in many colors.', 'Some bikes have a bell.'] },
    { id: 'hands', title: 'Wash Your Hands', point: 'Washing your hands keeps you healthy.', reasons: ['Soap washes away germs that can make you sick.', 'Clean hands keep germs off the food you eat.', 'You touch your mouth many times a day, so clean hands keep germs out.'], other: ['Some soap smells like lemons.', 'The sink in our room is white.'] },
  ],
  2: [
    { id: 'owls', title: 'Night Hunters', point: 'Owls are skilled night hunters.', reasons: ['Owls have big eyes that see well in the dark.', 'An owl can hear a mouse moving under the snow.', 'Owls fly without making a sound.'], other: ['Baby owls are called owlets.', 'Some owls have feathers on their heads that look like ears.'], pic: 'animals/owl' },
    { id: 'worms', title: 'Worms Help Gardens', point: 'Earthworms are good for gardens.', reasons: ['Earthworms dig tunnels that let air and water into the soil.', 'Earthworm droppings help plants grow.', 'Earthworms turn dead leaves into food for the soil.'], other: ['An earthworm has no legs.', 'Robins like to eat earthworms.'], pic: 'forest creatures/earthworm' },
  ],
  3: [
    { id: 'recycle', title: 'Why We Recycle', point: 'Recycling helps our Earth.', reasons: ['Recycling means less trash goes into the ground.', 'Old paper can be made into new paper, so fewer trees are cut down.', 'Plastic bottles can be turned into new things, like park benches.'], other: ['Our recycling bin is blue.', 'The recycling truck comes on Mondays.'] },
    { id: 'walk', title: 'Walk to School', point: 'Walking to school is good for you.', reasons: ['Walking makes your heart and legs strong.', 'You get fresh air when you walk.', 'A morning walk wakes up your brain for learning.'], other: ['Our school is on Elm Street.', 'Some children ride a yellow bus.'] },
  ],
};

/* ---------------------------------------------------------------- G2-768 rhythm and rhyme (RL.2.4) */
// rhymes: [[word, rhyme], ...]; norhyme: words of the poem that rhyme with none of the asked words; refrain: the line
// that comes back; once: lines that stand once; allit: the words that start with the same sound, and two groups that do
// not; adds: what the repeated line adds (right first)
const POEMS = {
  1: [
    { id: 'wind', title: 'The Wind', lines: ['Whoosh goes the wind, whoosh goes the wind!', 'It tugs at my hat and my kite.', 'It blows the brown leaves down the block,', 'And rattles my window at night.', 'Whoosh goes the wind, whoosh goes the wind!', 'It whistles and hums all day.', 'It plays with the puddles and plays with my hair,', 'Then hurries and huffs away.'],
      refrain: 'Whoosh goes the wind, whoosh goes the wind!', rhymes: [['kite', 'night'], ['day', 'away']], norhyme: ['hat', 'leaves', 'hair', 'block', 'hums'],
      allit: [['blows', 'brown', 'block'], ['tugs', 'leaves', 'night'], ['plays', 'hums', 'kite']], adds: ['It makes us hear the sound the wind makes, again and again.', 'It tells us the name of the girl in the poem.', 'It tells us that the wind stops.'] },
    { id: 'cat', title: 'Nap, Little Cat', lines: ['My cat curls up on the sunny mat.', 'Nap, little cat, nap.', 'She sleeps all day in my old red hat.', 'Nap, little cat, nap.', 'She purrs and dreams of a fishy dish,', 'And twitches her tail with a swish, swish, swish.', 'Nap, little cat, nap.'],
      refrain: 'Nap, little cat, nap.', rhymes: [['mat', 'hat'], ['dish', 'swish']], norhyme: ['sleeps', 'red', 'purrs', 'tail', 'day'],
      allit: [['twitches', 'tail'], ['cat', 'sleeps'], ['purrs', 'red']], adds: ['It sounds like a soft song that helps the cat sleep.', 'It tells us the cat is very hungry.', 'It tells us the cat runs outside.'] },
  ],
  2: [
    { id: 'frog', title: 'Five Green Frogs', lines: ['Five green frogs on a fat brown log,', 'Hop, hop, splash!', 'One jumps in to hide in the fog.', 'Hop, hop, splash!', 'Four green frogs sing a silly song,', 'Croak and croak the whole day long.', 'Hop, hop, splash!'],
      refrain: 'Hop, hop, splash!', rhymes: [['log', 'fog'], ['song', 'long']], norhyme: ['green', 'jumps', 'hide', 'croak', 'day'],
      allit: [['sing', 'silly', 'song'], ['green', 'log', 'jumps'], ['croak', 'day', 'hide']], adds: ['It tells what each frog does, so we can hear the frogs jump.', 'It tells us the frogs are sad.', 'It tells us how many frogs are left.'] },
    { id: 'snow', title: 'Snow Day', lines: ['The snow came down so soft and slow,', 'Down, down, down.', 'It made a white hill where the flowers grow,', 'Down, down, down.', 'We built a big, bumpy snowman named Bo,', 'With a carrot nose and a scarf for show.', 'Down, down, down.'],
      refrain: 'Down, down, down.', rhymes: [['slow', 'grow'], ['Bo', 'show']], norhyme: ['white', 'hill', 'built', 'carrot', 'scarf'],
      allit: [['big', 'bumpy', 'Bo'], ['white', 'carrot', 'scarf'], ['hill', 'nose', 'flowers']], adds: ['It shows how the snow keeps falling, slowly, from the sky.', 'It tells us that the snowman melts.', 'It tells us where the flowers are.'] },
  ],
  3: [
    { id: 'drum', title: 'The Big Bass Drum', lines: ['Boom, boom, boom goes the big bass drum,', 'Marching up the street.', 'The tuba toots, the trumpets hum,', 'And I can feel the beat.', 'Boom, boom, boom goes the big bass drum,', 'My feet go stamp, stamp, stamp.', 'Here comes the parade! Here it comes!', 'Past the corner lamp.'],
      refrain: 'Boom, boom, boom goes the big bass drum,', rhymes: [['street', 'beat'], ['stamp', 'lamp']], norhyme: ['tuba', 'parade', 'corner', 'feel', 'marching'],
      allit: [['tuba', 'toots', 'trumpets'], ['street', 'feel', 'corner'], ['marching', 'beat', 'parade']], adds: ['It makes the beat of the drum that the parade marches to.', 'It tells us the parade is over.', 'It tells us the name of the street.'] },
    { id: 'bees', title: 'The Busy Bee', lines: ['Buzz, buzz, buzz, says the busy bee,', 'Flying from flower to flower.', 'She sips the sweet nectar, one, two, three,', 'And works for hour after hour.', 'Buzz, buzz, buzz, says the busy bee,', 'Back to her hive in the tree.', 'She makes golden honey for you and for me.', 'Buzz, buzz, buzz, says the busy bee.'],
      refrain: 'Buzz, buzz, buzz, says the busy bee,', rhymes: [['flower', 'hour'], ['tree', 'me']], norhyme: ['nectar', 'hive', 'golden', 'works', 'flying'],
      allit: [['sips', 'sweet'], ['nectar', 'hive'], ['golden', 'back']], adds: ['It sounds like the bee buzzing as she works all day.', 'It tells us the bee is lost.', 'It tells us the bee is asleep.'] },
  ],
};

/* ---------------------------------------------------------------- G2-769 what the picture tells (RL.2.7) */
// a picture-book page: words that do not say what the picture shows. pic: the illustration; picOnly: what only the
// picture tells (right); saidByWords: true, but the words already say it; wrongFact: neither; where: [right, wrong, wrong]
const ILLUS2 = [
  { id: 'sled', name: 'Ben', words: ['Ben held on tight.', '“Here I go!” he shouted. Down, down, down he went.'], pic: 'winter/sledding', picOnly: 'Ben is riding a sled.', saidByWords: 'Ben held on tight.', picOnly2: 'Ben is riding a red sled.', picOnly3: 'Ben is wearing a yellow hat and riding a red sled.', half3: 'Ben is wearing a green hat and riding a red sled.', more: 'Ben is wearing red mittens.', wrongFact: 'Ben is riding a bike.', where: ['on a snowy hill', 'at the beach on a hot day', 'in his kitchen'] },
  { id: 'read', name: 'Nina', words: ['Nina sat very still.', 'She turned the page and smiled.'], pic: 'activities/reading', picOnly: 'Nina is sitting on a big pillow.', saidByWords: 'Nina turned the page.', picOnly3: 'Nina is sitting on a big pillow and reading a green book.', half3: 'Nina is sitting on a chair and reading a green book.', more: 'Nina is wearing a red shirt.', wrongFact: 'Nina is sitting in the back seat of a car.', where: null },
  { id: 'soccer', name: 'Rosa', words: ['After school, Rosa ran to the field.', 'She kicked as hard as she could.'], pic: 'activities/soccer', picOnly: 'Rosa is kicking a soccer ball at a goal.', saidByWords: 'Rosa kicked as hard as she could.', picOnly2: 'Rosa is kicking a ball.', picOnly3: 'Rosa is wearing a red shirt and kicking a ball at a goal.', half3: 'Rosa is wearing a blue shirt and kicking a ball at a goal.', more: 'Rosa has her hair in a ponytail.', wrongFact: 'Rosa is hitting a baseball with a wooden bat.', where: ['on a grassy field with a goal', 'in a swimming pool with a slide', 'on a snowy hill'] },
  { id: 'bike', name: 'Sam', words: ['Sam pushed hard with his feet.', 'The wind blew on his face.'], pic: 'activities/biking', picOnly: 'Sam is riding a red bike.', saidByWords: 'The wind blew on Sam’s face.', picOnly3: 'Sam is wearing a red shirt and riding a red bike.', half3: 'Sam is wearing a helmet and riding a red bike.', more: 'Sam is wearing blue shorts.', wrongFact: 'Sam is riding a horse.', where: null },
  { id: 'skate', name: 'Ella', words: ['Ella moved her feet slowly.', 'She held out her arms so she would not fall.'], pic: 'winter/skating', picOnly: 'Ella is wearing ice skates.', saidByWords: 'Ella held out her arms.', picOnly3: 'Ella is wearing ice skates and a red hat.', half3: 'Ella is wearing ice skates and a blue hat.', more: 'Ella is wearing a red coat.', wrongFact: 'Ella is jumping on a trampoline.', where: null },
  { id: 'camp', name: 'Max', words: ['Max sat down to warm his hands.', 'He was not cold anymore.'], pic: 'activities/camping', picOnly: 'Max is sitting by a campfire next to a tent.', saidByWords: 'Max warmed his hands.', picOnly2: 'Max is sitting on a log by a fire.', picOnly3: 'Max is sitting on a log next to a campfire and a tent.', half3: 'Max is sitting on a log next to a campfire and a lake.', more: 'There are tall pine trees behind Max’s tent.', wrongFact: 'Max is sitting in a warm bathtub full of bubbles.', where: ['at a campsite', 'in a library', 'on a bus'] },
  { id: 'swim', name: 'Tom', words: ['Tom took a deep breath.', 'He kicked his legs and moved his arms.'], pic: 'activities/swimming', picOnly: 'Tom is swimming in a pool.', saidByWords: 'Tom took a deep breath.', picOnly2: 'Tom is wearing a yellow swim cap.', picOnly3: 'Tom is wearing a yellow swim cap and swimming in a pool.', half3: 'Tom is wearing yellow goggles and swimming in a pool.', more: 'There are red and white ropes in the pool.', wrongFact: 'Tom is climbing a tall tree in the backyard.', where: ['in a swimming pool', 'in a forest full of tall trees', 'in his bed'] },
  { id: 'tennis', name: 'Zoe', words: ['Zoe swung as hard as she could.', 'Pop! The ball flew back over the net.'], pic: 'activities/tennis', picOnly: 'Zoe is playing tennis with a racket.', saidByWords: 'The ball flew over the net.', picOnly2: 'Zoe is hitting a ball with a racket.', picOnly3: 'Zoe is wearing a white headband and hitting a ball with a racket.', half3: 'Zoe is wearing a red cap and hitting a ball with a racket.', more: 'Zoe is wearing a green skirt.', wrongFact: 'Zoe is playing a big drum in the school band.', where: ['on a tennis court', 'in a kitchen at home', 'on a farm'] },
];

/* ---------------------------------------------------------------- G2-770 our discussion rules (SL.2.1.a) */
const RULES2 = {
  rules: ['Raise your hand or wait for a pause before you talk.', 'Look at the person who is talking and listen.', 'One person talks at a time.', 'Talk about the book or the topic.'],
  keeps: ['Ava raises her hand and waits for her turn.', 'Sam looks at Mia while she talks.', 'Ben waits for a pause, then says, “Can I add something?”', 'Nia listens, then asks Leo a question about what he said.', 'Owen talks about why the bear in the story was brave.', 'Kim waits until Jay is done before she talks.'],
  breaks: ['Leo talks while Mia is talking.', 'Max talks about his new shoes during the book talk.', 'Zoe plays with her pencil and does not listen.', 'Jay shouts his idea over everyone.', 'Two children talk at the same time.', 'Ella turns away while Ben is talking.'],
  roles: [['Leader', 'Reads the question. Makes sure everyone gets a turn.'], ['Rule Checker', 'Puts a tally mark each time a rule is kept.'], ['Reporter', 'Tells the class what the group said.'], ['Timekeeper', 'Watches the clock. Says when there is one minute left.']],
};

/* ---------------------------------------------------------------- G2-771 ask to understand (SL.2.1.c) */
const CLARIFY2 = [
  { id: 'fast', sit: 'Your friend tells you the plan for recess, but she talks very fast. You did not catch it.', right: 'Can you say that again more slowly, please?', wrong: ['I like recess.', 'Can I bring my soccer ball outside to recess today?'] },
  { id: 'word', sit: 'The speaker says that bats are nocturnal. You do not know that word.', right: 'What does “nocturnal” mean?', wrong: ['Can you say that louder, please?', 'Do you have a pet bat?'] },
  { id: 'where', sit: 'Your teacher says, “Put your finished work over there.” You do not know where she means.', sitHard: 'Your teacher says, “Put your finished work over there.” She points, but you cannot tell which spot she means.', right: 'Where should I put my work?', wrong: ['What does “finished” mean?', 'Can I go to lunch now with my friends?'] },
  { id: 'day', sit: 'A friend says, “Come to my party at my house!” He does not say what day it is.', sitHard: 'A friend says, ‘Come to my party at my house!’ You want to go, but you do not know when it is.', right: 'What day is your party?', wrong: ['Where is your party?', 'Can I bring my little sister to the party?'] },
  { id: 'soft', sit: 'Lena reads her story to the class, but her voice is very soft. You cannot hear her.', right: 'Can you read it a little louder, please?', wrong: ['What does that word mean?', 'Why did you write a story about a dragon and a king?'] },
  { id: 'why', sit: 'Omar says, “My bean plant died.” You want to know more about why.', sitHard: 'Omar says, “My bean plant died.” You wonder what made that happen.', right: 'Why do you think your plant died?', wrong: ['What color was the pot that you planted it in?', 'Can you say that louder, please?'] },
  { id: 'which', sit: 'Your teacher says, “Take the book to Mr. Diaz, our librarian.” There are three books on the table.', right: 'Which book should I take?', wrong: ['Who is Mr. Diaz?', 'Can I take it home and read it to my mom?'] },
  { id: 'how', sit: 'Your partner says, “Now fold it.” You do not know how to fold the paper.', sitHard: 'Your partner says, “Now fold it.” You try, but your paper does not look like your partner’s.', right: 'Can you show me how to fold it?', wrong: ['What color is the paper?', 'Can I use the blue scissors after you are done?'] },
];

/* ---------------------------------------------------------------- G2-772 listener card (SL.2.3) */
const LISTENER2 = [
  { id: 'owls', said: 'Owls hunt at night. They can turn their heads far around.', right: 'What do owls eat when they hunt?', wrong: ['I saw a big brown owl at the zoo last summer.', 'Can we go outside now?'] },
  { id: 'farm', said: 'My grandma has a farm with three cows.', right: 'What do you do when you visit the farm?', wrong: ['I like milk.', 'Is it time to go outside for lunch and recess?'] },
  { id: 'turtles', said: 'Sea turtles lay their eggs in the sand.', right: 'What happens when the eggs hatch?', wrong: ['Turtles are my very favorite animals in the whole world.', 'Where is my pencil?'] },
  { id: 'bike', said: 'I learned to ride a bike this summer.', right: 'Who helped you learn to ride?', wrong: ['My bike is red.', 'Can I get a drink of water from the hallway fountain?'] },
  { id: 'penguins', said: 'Penguins cannot fly, but they swim very fast.', right: 'How fast can penguins swim?', wrong: ['I have a soft penguin toy on my bed.', 'What day is it?'] },
  { id: 'pancakes', said: 'We made pancakes on Saturday morning.', right: 'What did you put on your pancakes?', wrong: ['I like waffles.', 'Can I sharpen my pencil?'] },
];

/* ---------------------------------------------------------------- G2-773 answer in a complete sentence (SL.2.6) */
const FULL2 = [
  { id: 'lake', q: 'Where did you go last weekend?', short: 'the lake, with my aunt', right: 'I went to the lake with my aunt.', wrong: ['To the lake.', 'The lake is big and blue, and it has lots of fish.'] },
  { id: 'lunch', q: 'What did you eat for lunch?', short: 'a turkey sandwich and an apple', right: 'I ate a turkey sandwich and an apple.', wrong: ['A turkey sandwich.', 'I like turkey sandwiches better than peanut butter ones.'] },
  { id: 'friend', q: 'Who is your best friend?', short: 'Ana', right: 'My best friend is Ana.', wrong: ['Ana.', 'Ana has a red bike with a bell and a basket.'] },
  { id: 'birthday', q: 'When is your birthday?', short: 'in May', right: 'My birthday is in May.', wrong: ['In May.', 'I will have a big party with a cake and balloons.'] },
  { id: 'coat', q: 'Why are you wearing a coat?', short: 'it is cold outside', right: 'I am wearing a coat because it is cold outside.', wrong: ['Because it is cold.', 'My coat is green.'] },
  { id: 'bus', q: 'How did you get to school today?', short: 'on the bus', right: 'I rode the bus to school today.', wrong: ['The bus.', 'The bus is yellow and has a big stop sign on the side.'] },
  { id: 'animal', q: 'What is your favorite animal?', short: 'the tiger', right: 'My favorite animal is the tiger.', wrong: ['Tigers.', 'Tigers have black stripes.'] },
  { id: 'book', q: 'Which book did you like best?', short: 'the one about sharks', right: 'I liked the book about sharks best.', wrong: ['The shark one.', 'Sharks have sharp teeth.'] },
];
// level 3: a question that asks for two details; the child writes one complete sentence with both
const FULL2_L3 = [
  { q: 'Where did you go, and who went with you?', sample: 'I went to the park with my cousin.' },
  { q: 'What did you build, and what did you use?', sample: 'I built a fort out of blankets and chairs.' },
  { q: 'What pet would you like to have, and what would you name it?', sample: 'I would like to have a puppy, and I would name it Max.' },
  { q: 'When do you have art, and what do you make there?', sample: 'We have art on Thursday, and we make clay pots.' },
  { q: 'What game did you play, and who won?', sample: 'We played tag, and my sister won.' },
  { q: 'Where do you read at home, and what do you like to read?', sample: 'I read on my bed, and I like books about space.' },
];

/* ---------------------------------------------------------------- G2-774 two texts, one topic (RI.2.9) */
// s: [statement, 'both' | 'one' | 'two']; main: [main point of Text 1, of Text 2, a detail that is no main point]
const TWOTEXTS = {
  1: [
    { id: 'sunflower', topic: 'Sunflowers', a: { title: 'Sunflowers Grow Tall', s: ['A sunflower starts as a small seed.', 'It needs sun and water to grow.', 'In a few months, it can grow taller than a grown-up.', 'A young sunflower turns its head to follow the sun.'] },
      b: { title: 'Sunflower Seeds', s: ['A sunflower head holds hundreds of seeds.', 'Birds love to eat the seeds.', 'People eat them too, as a snack.', 'Farmers plant some seeds to grow new sunflowers.'] },
      mainA: 'Sunflowers grow from small seeds into tall plants.', mainB: 'Sunflower seeds are food and grow new plants.', detailA: 'A young sunflower turns its head to follow the sun.', detailB: 'People eat sunflower seeds as a snack.',
      s: [['Sunflowers grow from seeds.', 'both'], ['A sunflower needs sun and water.', 'one'], ['A young sunflower follows the sun.', 'one'], ['People eat sunflower seeds.', 'two'], ['Birds eat sunflower seeds.', 'two'], ['A sunflower head holds many seeds.', 'two']] },
    { id: 'hummingbird', topic: 'Hummingbirds', a: { title: 'Tiny Birds', s: ['A hummingbird is one of the smallest birds.', 'It beats its wings very fast.', 'It can fly up, down, backward, and even stay still in one spot.', 'Its wings make a soft humming sound.'] },
      b: { title: 'Flower Drinkers', s: ['A hummingbird drinks nectar from flowers.', 'Its long, thin beak reaches deep inside.', 'It needs to eat many times a day.', 'It can hang still in the air while it drinks.'] },
      mainA: 'Hummingbirds are tiny birds with very fast wings.', mainB: 'Hummingbirds drink nectar from flowers.', detailA: 'A hummingbird’s wings make a soft humming sound.', detailB: 'Hummingbirds need to eat many times a day.',
      s: [['A hummingbird can stay in one place in the air.', 'both'], ['A hummingbird is one of the smallest birds.', 'one'], ['A hummingbird can fly backward.', 'one'], ['A hummingbird has a long, thin beak.', 'two'], ['A hummingbird eats many times a day.', 'two'], ['A hummingbird’s wings make a humming sound.', 'one']] },
  ],
  2: [
    { id: 'volcano', topic: 'Volcanoes', a: { title: 'Inside a Volcano', s: ['A volcano is an opening in the Earth.', 'Deep below it, rock is so hot that it melts.', 'This hot, melted rock is called magma.', 'When a volcano erupts, the magma pushes up and out.', 'Then the melted rock is called lava.'] },
      b: { title: 'Living Near a Volcano', s: ['Some towns are close to volcanoes.', 'Scientists watch these volcanoes every day.', 'They look for small shakes in the ground.', 'If a volcano might erupt, people are told to leave.', 'Later, the land near a volcano can be good for farming.'] },
      mainA: 'Melted rock pushes out of a volcano when it erupts.', mainB: 'Scientists help people who live near volcanoes stay safe.', detailA: 'Melted rock that comes out of a volcano is called lava.', detailB: 'Scientists look for small shakes in the ground.',
      s: [['A volcano can erupt.', 'both'], ['Melted rock inside the Earth is called magma.', 'one'], ['Scientists watch volcanoes.', 'two'], ['Lava is melted rock that comes out.', 'one'], ['People may have to leave their town.', 'two'], ['Land near a volcano can be good for farms.', 'two']] },
    { id: 'apples', topic: 'Apples', a: { title: 'An Apple Grows', s: ['In spring, an apple tree is covered with flowers.', 'Bees carry pollen from flower to flower.', 'Each flower that gets pollen can become an apple.', 'All summer, the apples grow bigger.', 'In the fall, the apples are ready to pick.'] },
      b: { title: 'Apple Orchards', s: ['An apple orchard is a farm with rows of apple trees.', 'In the fall, farmers pick the apples by hand from the low branches.', 'Some apples are pressed into cider.', 'Others are sold at farm stands or in stores.', 'Apples can also be made into pies and applesauce.'] },
      mainA: 'An apple grows from a flower on an apple tree.', mainB: 'Apples from an orchard are picked and used in many ways.', detailA: 'Bees carry pollen from flower to flower.', detailB: 'Some apples are pressed into cider.',
      s: [['Apples are ready to pick in the fall.', 'both'], ['Apple trees have flowers in spring.', 'one'], ['Bees carry pollen.', 'one'], ['Some apples are pressed into cider.', 'two'], ['Apples are sold at farm stands.', 'two'], ['The apples grow bigger all summer.', 'one']] },
  ],
  3: [
    { id: 'sharks', topic: 'Sharks', a: { title: 'Shark Teeth', s: ['Sharks have many rows of teeth.', 'When a front tooth falls out, a tooth from the row behind moves up.', 'A shark can lose thousands of teeth in its life.', 'Its teeth are shaped for the food it eats.', 'Some sharks have flat teeth for crushing shells.', 'Most sharks hunt fish and other sea animals.'] },
      b: { title: 'The Gentle Whale Shark', s: ['The whale shark is the biggest fish in the sea.', 'It can be as long as a school bus.', 'It has very tiny teeth, but it does not use them to eat.', 'It swims with its huge mouth open.', 'It catches tiny animals in the water as it swims.', 'Whale sharks are gentle and do not hurt people.'] },
      mainA: 'Sharks have many teeth that keep growing back.', mainB: 'The whale shark is a huge, gentle fish.', detailA: 'Some sharks have flat teeth for crushing shells.', detailB: 'It can be as long as a school bus.',
      s: [['Sharks have teeth.', 'both'], ['A lost shark tooth is replaced by a new one.', 'one'], ['Some sharks have flat teeth for crushing shells.', 'one'], ['The whale shark can be as long as a school bus.', 'two'], ['The whale shark swims with its mouth open.', 'two'], ['Most sharks hunt fish.', 'one']] },
    { id: 'snow', topic: 'Snow', a: { title: 'What Is Snow?', s: ['Snow forms high up in cold clouds.', 'Tiny drops of water freeze into ice crystals.', 'The crystals stick together and make snowflakes.', 'Most snowflakes have six sides.', 'When snowflakes get heavy, they fall to the ground.', 'No two snowflakes look just the same.'] },
      b: { title: 'Animals in the Snow', s: ['Snow can be hard for animals.', 'Some animals grow thick fur to stay warm.', 'A snowshoe hare turns white in winter.', 'Its white fur helps it hide in the snow.', 'Its big feet help it run on top of deep snow.', 'Snowflakes fall all winter where the hare lives.'] },
      mainA: 'Snowflakes form from frozen water in cold clouds.', mainB: 'Animals have ways to live in the snow.', detailA: 'Most snowflakes have six sides.', detailB: 'Its big feet help it run on top of deep snow.',
      s: [['Snowflakes fall to the ground.', 'both'], ['Snowflakes form in cold clouds.', 'one'], ['Most snowflakes have six sides.', 'one'], ['A snowshoe hare turns white in winter.', 'two'], ['Some animals grow thick fur.', 'two'], ['No two snowflakes look the same.', 'one']] },
  ],
};

/* ---------------------------------------------------------------- G2-775 check spelling in a dictionary (L.2.2.e) */
// draft: a child's sentences; [wrong spelling as written, right spelling]; dict: the words of the dictionary page
const DICTSPELL = {
  1: [
    { id: 'park', draft: ['My frend and I went to the park.', 'We played on the slide agen and agen.', 'It was a hapy day.'], fix: [['frend', 'friend'], ['agen', 'again'], ['hapy', 'happy']],
      dict: ['after', 'again', 'animal', 'friend', 'fries', 'frog', 'happy', 'hat', 'park', 'play'] },
    { id: 'pet', draft: ['I have a littel dog.', 'He sleeps on my bed evry night.', 'He is my favrit pet.'], fix: [['littel', 'little'], ['evry', 'every'], ['favrit', 'favorite']],
      dict: ['bed', 'dog', 'every', 'eye', 'favorite', 'feather', 'light', 'little', 'live', 'night'] },
  ],
  2: [
    { id: 'zoo', draft: ['Our class went to the zoo becuz we are learning about animuls.', 'We saw a tiger, and it was very hungree.', 'The zookeeper gave it some meat.', 'I want to go back tomorow.'], fix: [['becuz', 'because'], ['animuls', 'animals'], ['hungree', 'hungry'], ['tomorow', 'tomorrow']],
      dict: ['animals', 'answer', 'bear', 'because', 'before', 'hungry', 'hunt', 'tiger', 'today', 'tomorrow', 'zoo', 'zookeeper'] },
    { id: 'cake', draft: ['My famlee made a cake for Grandma.', 'We put candels on top.', 'Grandma was so suprised.', 'She said it was the best presant.'], fix: [['famlee', 'family'], ['candels', 'candles'], ['suprised', 'surprised'], ['presant', 'present']],
      dict: ['best', 'candles', 'candy', 'cake', 'family', 'farm', 'pretty', 'present', 'sun', 'surprised', 'top', 'turn'] },
  ],
  3: [
    { id: 'library', draft: ['On Friday, we went to the libary.', 'I found a book about plannets.', 'It has a picher of Saturn on the cover.', 'I want to be an astronot when I grow up.', 'I will show the book to my bruther.'], fix: [['libary', 'library'], ['plannets', 'planets'], ['picher', 'picture'], ['astronot', 'astronaut'], ['bruther', 'brother']],
      pages: [{ guide: ['ant', 'lion'], words: ['ant', 'apple', 'astronaut', 'brother', 'cover', 'friend', 'grow', 'library', 'light', 'lion'] }, { guide: ['pick', 'wing'], words: ['pick', 'picture', 'plan', 'planets', 'plant', 'show', 'space', 'wing'] }] },
    { id: 'beach', draft: ['Last sumer, we went to the beach.', 'The waves were reely big.', 'I dug a hole with my shuvel.', 'My dad found a pretty shel.', 'We stayed until the sun went down in the evning.'], fix: [['sumer', 'summer'], ['reely', 'really'], ['shuvel', 'shovel'], ['shel', 'shell'], ['evning', 'evening']],
      pages: [{ guide: ['beach', 'pretty'], words: ['beach', 'big', 'dad', 'dig', 'evening', 'every', 'hole', 'pretty'] }, { guide: ['real', 'wave'], words: ['real', 'really', 'sand', 'shell', 'shovel', 'summer', 'sun', 'wave'] }] },
  ],
};

/* ---------------------------------------------------------------- G2-776 look it up (L.2.4.e) */
// the dictionary: a word and its numbered meanings; texts: bold words and the number of the meaning that fits
const DICT = {
  bark: ['the sound a dog makes', 'the hard outside covering of a tree'],
  bat: ['a small animal with wings that flies at night', 'a stick used to hit a ball'],
  duck: ['a bird that swims and quacks', 'to bend down quickly so you do not get hit'],
  fall: ['to drop down to the ground', 'the season after summer'],
  light: ['not heavy', 'what lets us see, like the sun or a lamp', 'to make something start to burn'],
  match: ['a game between two players or teams', 'a small stick that makes a flame when you rub it'],
  park: ['a place with grass and trees where people play', 'to stop a car and leave it in a spot'],
  pitcher: ['a jug with a handle for pouring', 'the player who throws the ball to the batter'],
  plant: ['a living thing that grows in the soil', 'to put a seed in the ground to grow'],
  ring: ['a band you wear on your finger', 'to make the sound of a bell'],
  seal: ['a sea animal with flippers', 'to close something so it stays shut'],
  spring: ['the season after winter', 'a coil of metal that bounces back'],
  trunk: ['the main stem of a tree', 'the long nose of an elephant', 'a big box for carrying things'],
  wave: ['a move of your hand to say hello or goodbye', 'a moving bump of water in the ocean'],
};
const LOOKUP = {
  1: [
    { id: 'picnic', title: 'At the Park', s: ['We had a picnic in the **park**.', 'A dog began to **bark** at a squirrel.', 'After lunch, I hit the ball with my **bat**.'], keys: { park: 1, bark: 1, bat: 2 }, extra: ['fall', 'ring'] },
    { id: 'pond', title: 'A Fall Walk', s: ['In the **fall**, the leaves turn red and yellow.', 'A **duck** swam across the pond.', 'I gave Grandma a big **wave** from the path.'], keys: { fall: 2, duck: 1, wave: 1 }, extra: ['bark', 'park'] },
  ],
  2: [
    { id: 'beach', title: 'A Day at the Beach', s: ['A big **wave** splashed over my feet.', 'Then a **seal** popped its head out of the water.', 'Dad packed lunch in a **light** bag, so it was easy to carry.', 'When a ball flew at me, I had to **duck**!'], keys: { wave: 2, seal: 1, light: 1, duck: 2 }, extra: ['bat', 'fall'],
      gloss: { qs: { lifeguard: 'The lifeguard blew her whistle.', 'sand dollar': 'I found a sand dollar on the beach.', 'tide pool': 'We found crabs in a tide pool.' }, entries: [['lifeguard', 'a person whose job is to keep swimmers safe'], ['sand dollar', 'a flat, round sea animal with a hard shell'], ['tide pool', 'a small pool of sea water left on the rocks']] } },
    { id: 'game', title: 'Game Day', s: ['Our team played a soccer **match** on Saturday.', 'We heard the school bell **ring** at three.', 'In the **spring**, we play every week.', 'After the game, we helped Mr. Lee **plant** flowers.'], keys: { match: 1, ring: 2, spring: 1, plant: 2 }, extra: ['park', 'seal'],
      gloss: { qs: { goalie: 'Our goalie stopped the ball.', jersey: 'Sam wore his team jersey to school.', referee: 'The referee blew the whistle to start the game.' }, entries: [['goalie', 'the player who guards the goal'], ['jersey', 'the shirt that a player wears'], ['referee', 'the person who makes sure the players follow the rules']] } },
  ],
  3: [
    { id: 'camp', title: 'Camping by the Lake', s: ['We set up our tent next to a tree with rough **bark**.', 'Dad put our food in a metal **trunk** so bears could not get it.', 'At night, a **bat** swooped over the water.', 'In the morning, Dad helped me **light** the campfire.', 'Then a small **wave** rocked my tube.'], keys: { bark: 2, trunk: 3, bat: 1, light: 3, wave: 2 }, extra: ['match', 'spring'],
      gloss: { qs: { canoe: 'We paddled the canoe across the lake.', dock: 'We sat on the dock and fished.', paddle: 'Dad handed me a paddle.' }, entries: [['canoe', 'a long, narrow boat that you move with a paddle'], ['dock', 'a wooden walkway that goes out over the water'], ['paddle', 'a short pole with a flat end that moves a boat']] } },
    { id: 'farm', title: 'Grandpa’s Farm', s: ['Grandpa keeps his old tools in a big **trunk** in the barn.', 'He let me **plant** corn seeds in a long row.', 'A **match** is not a toy, so only Grandpa lit the lamp.', 'Grandma poured cold milk from a **pitcher**.', 'In the **fall**, the corn will be ready to pick.'], keys: { trunk: 3, plant: 2, match: 2, pitcher: 1, fall: 2 }, extra: ['seal', 'ring'],
      gloss: { qs: { hayloft: 'The kittens sleep in the hayloft.', pen: 'The pigs rolled in the mud in their pen.', silo: 'The corn goes into the silo.' }, entries: [['hayloft', 'the top floor of a barn, where hay is kept'], ['pen', 'a small place with a fence where animals are kept'], ['silo', 'a tall, round tower where a farm keeps food for animals']] } },
  ],
};

module.exports = { COLLECTIVE, REFLEXIVE, REFLEXIVES, REGISTER, REREAD, WH, BOLD, PURPOSE, REASONS, POEMS, ILLUS2, RULES2, CLARIFY2, LISTENER2, FULL2, FULL2_L3, TWOTEXTS, DICTSPELL, DICT, LOOKUP };
