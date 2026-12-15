/**
 * data/curr-en/t3-g3.js — the bank of the English C3 batch T3, Grade 3 (Daily Teaching System, 2026-12-14; lines of
 * lcs-stage-d/stage-f/curr-en/t3/LINES-T3.md). Every text is original, in American English, at a grade-3 reading level.
 * Read by types/_shared/curr-en-t3-g3.js; the gate qa/verify-curr-en-t3.js holds its own answers apart from this file.
 */
'use strict';

/* ---------------------------------------------------------------- G3-821 abstract nouns (L.3.1.c) */
const ABSTRACT = {
  concrete: ['kitten', 'rock', 'apple', 'jacket', 'river', 'pencil', 'drum', 'cookie', 'blanket', 'ladder', 'shoe', 'bucket', 'candle', 'feather'],
  abstract: ['childhood', 'courage', 'friendship', 'kindness', 'happiness', 'honesty', 'fear', 'freedom', 'joy', 'patience', 'sadness', 'bravery', 'trust', 'peace'],
  // a sentence, the abstract noun that fits, and two wrong forms (the adjective, the adverb or the verb of the same word)
  fill: [
    { s: ['Ana showed great', 'when she jumped off the high diving board.'], right: 'courage', wrong: ['brave', 'bravely'] },
    { s: ['Our', 'grew stronger after we worked on the project together.'], right: 'friendship', wrong: ['friendly', 'friendlier'] },
    { s: ['Thank you for your', 'when you helped me carry my books.'], right: 'kindness', wrong: ['kind', 'kindly'] },
    { s: ['Grandpa told us stories about his', 'on a farm.'], right: 'childhood', wrong: ['childish', 'childlike'] },
    { s: ['Waiting for the cookies to bake takes a lot of', '.'], right: 'patience', wrong: ['patient', 'patiently'] },
    { s: ['Ben told the truth, and his', 'made his mom proud.'], right: 'honesty', wrong: ['honest', 'honestly'] },
    { s: ['The birds flew away, glad for their', '.'], right: 'freedom', wrong: ['free', 'freely'] },
    { s: ['We jumped and cheered with', 'when our team won.'], right: 'joy', wrong: ['joyful', 'enjoy'] },
  ],
  // level 3: an adjective or a noun of a person, and the abstract noun made from it
  make: [['kind', 'kindness'], ['brave', 'bravery'], ['child', 'childhood'], ['friend', 'friendship'], ['happy', 'happiness'], ['free', 'freedom'], ['honest', 'honesty'], ['sad', 'sadness'], ['dark', 'darkness'], ['weak', 'weakness'], ['leader', 'leadership']],
};

/* ---------------------------------------------------------------- G3-822 commas in addresses (L.3.2.b) */
// a person, a street line, a city and a state (no comma) and a ZIP code; the city line takes one comma
const ADDRESS = [
  { name: 'Ms. Ana Ruiz', street: '42 Oak Street', city: 'Dayton', state: 'Ohio', zip: '45402' },
  { name: 'Mr. Leo Park', street: '18 Maple Avenue', city: 'Austin', state: 'Texas', zip: '78701' },
  { name: 'Mrs. Rosa Gray', street: '7 Pine Road', city: 'Boise', state: 'Idaho', zip: '83702' },
  { name: 'Dr. Sam Lee', street: '305 Lake Drive', city: 'Tampa', state: 'Florida', zip: '33602' },
  { name: 'Mr. Omar Hill', street: '61 Elm Street', city: 'Salem', state: 'Oregon', zip: '97301' },
  { name: 'Ms. Jen Cole', street: '9 River Lane', city: 'Fargo', state: 'North Dakota', zip: '58102' },
  { name: 'Mrs. Kim Bell', street: '120 Hill Road', city: 'Reno', state: 'Nevada', zip: '89501' },
  { name: 'Mr. Ray Diaz', street: '44 Cedar Court', city: 'Tulsa', state: 'Oklahoma', zip: '74103' },
];
// sentences that end with an address (a comma between the street and the city, and between the city and the state)
const ADDRESS_SENT = ['Grandma lives at', 'Please send the letter to', 'Our class pen pal lives at', 'My cousin moved to'];

/* ---------------------------------------------------------------- G3-823 said aloud or written down (L.3.3.b) */
// phrases said aloud, each with the written standard form
const SPOKEN = [['gonna', 'going to'], ['wanna', 'want to'], ['gotta', 'have to'], ['kinda', 'kind of'], ['dunno', 'do not know'], ['’cause', 'because'], ['me and Ty went', 'Ty and I went'], ['real fast', 'very fast'], ['lots of stuff', 'many things']];
// a report sentence in written standard English, and two ways it is said aloud
const SPOKEN_SENT = [
  { id: 'turtles', written: 'Sea turtles lay their eggs on the beach.', said: ['Sea turtles are gonna lay their eggs on the beach.', 'So, um, sea turtles lay eggs on the beach, you know?'] },
  { id: 'beavers', written: 'Beavers have to chew trees to build their homes.', said: ['Beavers gotta chew trees to build their homes.', 'Beavers chew trees and stuff to build homes.'] },
  { id: 'owls', written: 'Owls hunt at night because they can see in the dark.', said: ['Owls hunt at night ’cause they can see in the dark.', 'Owls, like, hunt at night, you know?'] },
  { id: 'ants', written: 'Ty and I watched the ants carry leaves.', said: ['Me and Ty watched the ants carry leaves.', 'Me and Ty, we watched the ants and stuff.'] },
  { id: 'cheetah', written: 'The cheetah runs very fast.', said: ['The cheetah runs real fast.', 'The cheetah runs, like, super fast.'] },
  { id: 'volcano', written: 'The volcano was quiet for many years.', said: ['The volcano was kinda quiet for, like, many years.', 'So the volcano was quiet for years and years and stuff.'] },
  { id: 'dinos', written: 'Scientists do not know everything about dinosaurs.', said: ['Scientists dunno everything about dinosaurs.', 'Nobody really knows about dinosaurs, you know?'] },
  { id: 'bats', written: 'Bats eat many insects at night.', said: ['Bats eat lots of bugs and stuff at night.', 'Bats, um, eat a bunch of bugs at night, you know?'] },
];

/* ---------------------------------------------------------------- G3-824 real-life word connections (L.3.5.b) */
// a deed, the word that names it, and two words that do not (no word that fits as well)
const TRAITS = [
  { s: 'Mr. Diaz waited calmly while his little son tied his shoes for a long time.', right: 'patient', wrong: ['curious', 'brave'] },
  { s: 'Lena smiled and said hello to the new girl, then asked her to play.', right: 'friendly', wrong: ['careful', 'patient'] },
  { s: 'Omar carried the heavy box of books for the librarian.', right: 'helpful', wrong: ['curious', 'honest'] },
  { s: 'Kai found a wallet full of money on the bus and gave all of it back to its owner.', right: 'honest', wrong: ['friendly', 'patient'] },
  { s: 'Ella climbed back on her bike after she fell, even though she was scared.', right: 'brave', wrong: ['honest', 'polite'] },
  { s: 'Jay always says “please” and “thank you” to the lunch workers.', right: 'polite', wrong: ['brave', 'curious'] },
  { s: 'Mia asks a lot of questions about how plants grow and reads about them.', right: 'curious', wrong: ['polite', 'patient'] },
  { s: 'Grandma shared half of her garden tomatoes with the neighbors and asked for nothing back.', right: 'generous', wrong: ['curious', 'brave'] },
  { s: 'Luis looked both ways twice before he crossed the street.', right: 'careful', wrong: ['generous', 'friendly'] },
];
const TRAIT_WORDS = ['friendly', 'helpful', 'patient', 'honest', 'brave', 'polite', 'curious', 'generous', 'careful'];

/* ---------------------------------------------------------------- G3-825 how sure? (L.3.5.c) */
// most sure first; meanings for the order card
const CERTAIN = [['knew', 'was sure, and could show it was true'], ['believed', 'thought it was true'], ['suspected', 'thought it might be true, because of a clue'], ['guessed', 'picked an answer without much to go on'], ['wondered', 'asked himself or herself; had no answer yet']];
const CERTAIN_FILL = [
  { s: ['Ana', 'the answer was 12, because she checked it twice with her calculator.'], right: 'knew', wrong: ['wondered', 'guessed'] },
  { s: ['There were crumbs on Leo’s shirt. Mom', 'that Leo had eaten the last cookie, but she was not sure.'], right: 'suspected', wrong: ['knew', 'wondered'] },
  { s: ['Sam had no idea how many jelly beans were in the jar, so he just', 'fifty.'], right: 'guessed', wrong: ['knew', 'suspected'] },
  { s: ['Mia could not see into the closed box, so she', 'what was inside.'], right: 'wondered', also: 'guessed', wrong: ['knew', 'suspected'] },
  { s: ['Jay', 'the story his grandpa told, because Grandpa always tells the truth.'], right: 'believed', wrong: ['wondered', 'guessed'] },
  { s: ['Nora saw the date on the ticket, so she', 'the show was on Friday.'], right: 'knew', wrong: ['guessed', 'wondered'] },
  { s: ['Max heard a scratching sound in the wall. He', 'that a mouse lived there, but he never saw it.'], right: 'suspected', wrong: ['knew', 'wondered'] },
  { s: ['Ella', 'why the sky turns orange at sunset, so she asked her teacher.'], right: 'wondered', wrong: ['knew', 'believed'] },
];

/* ---------------------------------------------------------------- G3-826 does it make sense? (RF.3.4.c) */
// a sentence with one misread word; the word read; the word printed in the book; two other look-alikes that do not fit
const MISREAD = [
  { s: 'Dad parked the car in front of our horse.', bad: 'horse', right: 'house', alike: ['horn', 'hour'] },
  { s: 'The bird sat on a brunch high in the tree.', bad: 'brunch', right: 'branch', alike: ['brush', 'bunch'] },
  { s: 'Mia drank a glass of cold mile with her lunch.', bad: 'mile', right: 'milk', alike: ['mill', 'mild'] },
  { s: 'The baby fell asleep in her crab.', bad: 'crab', right: 'crib', alike: ['club', 'crow'] },
  { s: 'The dog wagged its trail when it saw me.', bad: 'trail', right: 'tail', alike: ['tall', 'trait'] },
  { s: 'Ella caught the ball with her glow.', bad: 'glow', right: 'glove', alike: ['grow', 'globe'] },
  { s: 'We watched a big shop sail across the ocean.', bad: 'shop', right: 'ship', alike: ['shape', 'chip'] },
  { s: 'Please put the milk back in the bridge.', bad: 'bridge', right: 'fridge', alike: ['bride', 'badge'] },
  { s: 'The snowman began to meet in the warm sun.', bad: 'meet', right: 'melt', alike: ['meat', 'mean'] },
  { s: 'Grandma backed a cake for my birthday.', bad: 'backed', right: 'baked', alike: ['barked', 'banked'] },
  { s: 'The frog jumped into the pound with a splash.', bad: 'pound', right: 'pond', alike: ['pony', 'bend'] },
  { s: 'My sister sings songs in the both.', bad: 'both', right: 'bath', alike: ['bait', 'bash'] },
  { s: 'We wore our coats because the wind was gold.', bad: 'gold', right: 'cold', alike: ['cord', 'hold'] },
  { s: 'Liam wore his new boats in the snow.', bad: 'boats', right: 'boots', alike: ['bolts', 'beats'] },
];
// level 3: a short paragraph with three misread words
const MISREAD_PARA = [
  { title: 'The Class Trip', text: 'Our class rode a bus to the farm. A farmer showed us the cows in the bran. We fed the goats some hay, and one goat tried to eat my hat! Then we picked apples from a tall tee. At the end of the day, we were tired but harpy.', bad: ['bran', 'tee', 'harpy'], right: ['barn', 'tree', 'happy'] },
  { title: 'Rainy Saturday', text: 'It rained all day on Saturday. I could not play outside, so I built a fort with blankets and chairs. My brother brought his flashlight, and we read comic books in the fork. Then Mom made hot soap for lunch. After lunch, the sun came out, and we jumped in every paddle.', bad: ['fork', 'soap', 'paddle'], right: ['fort', 'soup', 'puddle'] },
];

/* ---------------------------------------------------------------- G3-827 domain words and academic words (RI.3.4) */
// words: [word, kind ('science' = a word of this subject, 'any' = a word for any subject), meaning, [wrong, wrong]]
const BOLD3 = {
  1: [
    { id: 'frog', title: 'A Frog’s Life Cycle', text: 'A frog’s life cycle has four **stages**. It begins as an egg in a pond. The egg hatches into a **tadpole**, which breathes underwater with **gills**. Over many weeks, the tadpole grows legs, and its tail gets shorter. Next it becomes a young frog with a tail. At last it is an adult frog that breathes air.',
      diagram: ['egg', 'tadpole', 'young frog', 'adult frog'], words: [['stages', 'any', 'steps or parts of something that happen in order', ['kinds of ponds where frogs, fish, and turtles live', 'loud noises']], ['tadpole', 'science', 'a young frog that lives in water and has a tail', ['a frog’s egg', 'a green plant with a long stem that floats in a pond']], ['gills', 'science', 'body parts that let an animal breathe underwater', ['a frog’s back legs', 'a frog’s long tongue']]],
      gloss: { stages: 'steps in a process', tadpole: 'a baby frog or toad that lives in water', gills: 'the parts of a fish or tadpole used for breathing in water' } },
    { id: 'rocks', title: 'How Rocks Change', text: 'Rocks may look like they never change, but they do. Wind and water slowly wear rocks down into tiny bits called **sediment**. This wearing away is called **erosion**. A river can carry sediment far away and drop it at the bottom of a lake. Over a very long time, the sediment can press together and form new rock. Scientists **observe** rocks closely to learn about the past.',
      diagram: ['big rock', 'sediment', 'layers', 'new rock'], words: [['sediment', 'science', 'tiny bits of rock and sand', ['a big mountain made of hard rock', 'hot melted rock']], ['erosion', 'science', 'the wearing away of rock by wind and water', ['the building of a house', 'a kind of river fish']], ['observe', 'any', 'look at something carefully', ['break into pieces', 'forget about something right after you see it']]],
      gloss: { sediment: 'bits of rock, sand, or soil carried by water or wind', erosion: 'the slow wearing away of land by water, wind, or ice', observe: 'to watch carefully' } },
  ],
  2: [
    { id: 'plants', title: 'How Plants Make Food', text: 'Plants do not eat food the way animals do. Instead, they make their own food. A plant’s leaves take in sunlight. The roots take in water, and the leaves take in air. The plant uses these three things to make sugar. This **process** is called **photosynthesis**. A plant stores some of the sugar in its roots and fruit. If you **compare** a plant kept in a dark closet with one on a sunny windowsill, you will see that the plant in the dark grows weak and pale. Plants also give off **oxygen**, the gas we need to breathe.',
      diagram: ['sunlight', 'water', 'air', 'sugar'], words: [['process', 'any', 'a set of steps that makes something happen', ['a kind of leaf', 'a dark closet where you keep coats and boots']], ['photosynthesis', 'science', 'the way a plant makes food from sunlight, water, and air', ['the way a plant drinks rain', 'the way seeds travel']], ['compare', 'any', 'look at how things are alike and different', ['plant in the ground', 'keep in the dark']], ['oxygen', 'science', 'a gas in the air that people and animals need to breathe', ['a kind of plant food', 'a sugar in fruit']]],
      gloss: { process: 'a series of actions or steps', photosynthesis: 'how green plants use sunlight to make their food', compare: 'to tell how things are alike and different', oxygen: 'a gas in the air that living things need' } },
    { id: 'water', title: 'Where Our Water Comes From', text: 'The water in our town comes from a **reservoir**, a lake made by people to store water. Pipes carry the water to a **treatment plant**. There, the water is cleaned so that it is safe to drink. Next, big pumps push the clean water through pipes under the streets. The town must **supply** water to every home and school. To save water, many families **reduce** the time they spend in the shower.',
      diagram: ['reservoir', 'treatment plant', 'pipes', 'home'], words: [['reservoir', 'science', 'a lake made by people to store water', ['a big water pump', 'a long pipe under the street that carries water']], ['treatment plant', 'science', 'a place where water is cleaned', ['a garden of plants', 'a store that sells bottles of water and juice']], ['supply', 'any', 'give people what they need', ['take away', 'clean up']], ['reduce', 'any', 'make smaller or less', ['make bigger and bigger every day', 'make cleaner']]],
      gloss: { reservoir: 'a lake where water is stored for a town', 'treatment plant': 'a place where water is made clean and safe', supply: 'to give what is needed', reduce: 'to make less in amount or size' } },
  ],
  3: [
    { id: 'bees', title: 'How Bees Help Plants', text: 'Many plants need bees to make seeds. When a bee visits a flower, it drinks a sweet liquid called **nectar**. At the same time, yellow dust called **pollen** sticks to the bee’s hairy body. When the bee flies to the next flower, some pollen rubs off. This moving of pollen is called **pollination**. Without it, many plants could not make fruit. Farmers **depend** on bees to help their crops grow. Scientists **estimate** that bees and other pollinators help grow one out of every three bites of food we eat.',
      diagram: ['flower', 'bee', 'pollen', 'fruit'], words: [['nectar', 'science', 'a sweet liquid made by flowers'], ['pollen', 'science', 'a yellow dust made by flowers'], ['pollination', 'science', 'the moving of pollen from flower to flower'], ['depend', 'any', 'need someone or something to help'], ['estimate', 'any', 'make a careful guess about how many or how much']],
      gloss: { nectar: 'a sweet juice made by flowers', pollen: 'a fine yellow powder made by flowers', pollination: 'the carrying of pollen from one flower to another', depend: 'to need for help', estimate: 'to make a careful guess about an amount' } },
    { id: 'town', title: 'How Our Town Makes Decisions', text: 'Our town has a **council** of seven people. Council members meet once a month to make decisions for the town. Before they vote on a new idea, they **discuss** it. Citizens can come to the meeting and share their **opinion**. Last spring, the council decided to build a new playground. They used money from town **taxes**, which people pay to the town. The new playground will **benefit** every family in the neighborhood.',
      diagram: ['idea', 'discuss', 'vote', 'decision'], words: [['council', 'social', 'a group of people chosen to make decisions for a town'], ['discuss', 'any', 'talk about something to share ideas'], ['opinion', 'any', 'what a person thinks or feels about something'], ['taxes', 'social', 'money that people pay to a town or a country'], ['benefit', 'any', 'help or be good for']],
      gloss: { council: 'a group of people chosen to make rules for a town', discuss: 'to talk about something with others', opinion: 'what someone thinks about something', taxes: 'money people pay to help run a town, state, or country', benefit: 'to be helpful to' } },
  ],
};

/* ---------------------------------------------------------------- G3-828 the author's view and mine (RI.3.6) */
// view: what the author thinks; opposite; fact: a fact sentence of the text; s: the text, each sentence with 'view' or 'fact'
const POV = {
  1: [
    { id: 'zoo', title: 'Zoos Help Animals', s: [['Some people think zoos are bad for animals, but I think good zoos help them.', 'view'], ['Zoos take care of animals that are hurt or sick.', 'fact'], ['Many zoos raise baby red pandas, which are rare in the wild.', 'fact'], ['Zoo keepers feed the animals healthy food every day.', 'fact'], ['That is why I believe every city should have a good zoo.', 'view']],
      view: 'Good zoos help animals.', opposite: 'Zoos are bad for animals.', fact: 'Zoo keepers feed the animals.' },
    { id: 'garden', title: 'Every School Needs a Garden', s: [['I think every school should have a garden.', 'view'], ['In a garden, children can watch seeds turn into plants.', 'fact'], ['Vegetables from a school garden can be used in lunches.', 'fact'], ['Working outside gives children fresh air.', 'fact'], ['A garden is the best classroom there is.', 'view']],
      view: 'Every school should have a garden.', opposite: 'Schools do not need gardens.', fact: 'Seeds turn into plants.' },
  ],
  2: [
    { id: 'swim', title: 'Every Child Should Learn to Swim', s: [['In my view, every child should learn to swim.', 'view'], ['Many towns have lakes, rivers, or pools.', 'fact'], ['Swimming lessons teach children how to float and stay safe.', 'fact'], ['Swimming makes the heart and muscles stronger.', 'fact'], ['Learning to swim is the most important lesson a child can take.', 'view'], ['Most town pools offer lessons in the summer.', 'fact']],
      view: 'Every child should learn to swim.', opposite: 'Only some children need to learn to swim.', fact: 'Many towns have pools.' },
    { id: 'recess', title: 'Recess Should Be Longer', s: [['Our recess should be longer than twenty minutes.', 'view'], ['Children run, jump, and climb at recess.', 'fact'], ['Moving the body helps the brain get ready to learn.', 'fact'], ['At recess, children practice taking turns and sharing.', 'fact'], ['Twenty minutes is simply not enough time to play.', 'view'], ['Our recess starts at noon.', 'fact']],
      view: 'Recess should be longer.', opposite: 'Recess should be shorter.', fact: 'Recess starts at noon.' },
  ],
  3: [
    { id: 'summer', title: 'Summer Break Should Be Shorter', s: [['I think summer break is too long.', 'view'], ['Summer break in many schools lasts about ten weeks.', 'fact'], ['Over the summer, some children forget part of what they learned.', 'fact'], ['Many teachers spend the first weeks of school reviewing.', 'fact'], ['A shorter break with more short breaks during the year would be better.', 'view'], ['Some schools already have a break in the fall and one in the spring.', 'fact']],
      view: 'Summer break should be shorter.', opposite: 'Summer break should be longer.', fact: 'Summer break lasts about ten weeks.' },
    { id: 'pets', title: 'A Class Pet Is a Great Idea', s: [['Every classroom should have a class pet.', 'view'], ['A hamster needs fresh food and water every day.', 'fact'], ['Children can take turns feeding and cleaning up after the pet.', 'fact'], ['Some children are allergic to animals with fur.', 'fact'], ['Caring for a pet is the best way to learn to be responsible.', 'view'], ['A fish tank needs fresh water each week.', 'fact']],
      view: 'Every classroom should have a class pet.', opposite: 'Classrooms should not have pets.', fact: 'Some children are allergic to fur.' },
  ],
};

/* ---------------------------------------------------------------- G3-829 how do the sentences connect? (RI.3.8) */
// kind: compare | cause | sequence; signal: the signal word(s); for cause: [cause, effect]
const CONNECT3 = [
  { s: 'A frog has smooth, wet skin. A toad, however, has dry, bumpy skin.', kind: 'compare', signal: 'however' },
  { s: 'Both cats and lions have sharp claws they can pull in.', kind: 'compare', signal: 'Both' },
  { s: 'Like a bat, an owl hunts at night.', kind: 'compare', signal: 'Like' },
  { s: 'Alligators have wide, round snouts, but crocodiles have long, pointed snouts.', kind: 'compare', signal: 'but' },
  { s: 'Rabbits eat plants. Foxes, on the other hand, hunt small animals.', kind: 'compare', signal: 'on the other hand' },
  { s: 'The pond froze because the night was very cold.', kind: 'cause', signal: 'because', ce: ['the night was very cold', 'the pond froze'] },
  { s: 'It rained for three days, so the river rose over its banks.', kind: 'cause', signal: 'so', ce: ['it rained for three days', 'the river rose over its banks'] },
  { s: 'A storm knocked down the power lines. As a result, the town had no lights.', kind: 'cause', signal: 'As a result', ce: ['a storm knocked down the power lines', 'the town had no lights'] },
  { s: 'The plant got no water for two weeks, so its leaves dried up.', kind: 'cause', signal: 'so', ce: ['the plant got no water', 'its leaves dried up'] },
  { s: 'Because the road was icy, the buses came late.', kind: 'cause', signal: 'Because', ce: ['the road was icy', 'the buses came late'] },
  { s: 'First, the caterpillar hatches from an egg. Next, it eats leaves and grows.', kind: 'sequence', signal: 'First, Next' },
  { s: 'After the dough rises, the baker puts it in the oven.', kind: 'sequence', signal: 'After' },
  { s: 'The chick pecks a hole in its shell. Then it pushes its way out.', kind: 'sequence', signal: 'Then' },
  { s: 'The seed sprouts in the spring. Finally, in the fall, the plant makes new seeds.', kind: 'sequence', signal: 'Finally' },
  { s: 'Before the race begins, the runners stretch their legs.', kind: 'sequence', signal: 'Before' },
];
// level 3: two short paragraphs; the connection of the second to the first, and the organizer boxes
const CONNECT3_PARA = [
  { id: 'cactus', kind: 'compare', p: ['A cactus grows in the hot, dry desert. It has thick stems that store water and sharp spines instead of leaves.', 'A fern, on the other hand, grows in shady, wet forests. Its leaves are wide and soft, and it needs water often.'], boxes: ['cactus: hot, dry desert; stores water; spines', 'fern: shady, wet forest; soft leaves; needs water often'], labels: ['How the cactus is', 'How the fern is different'] },
  { id: 'flood', kind: 'cause', p: ['In April, heavy rain fell for a whole week. The ground could not soak up any more water.', 'As a result, the creek behind our school overflowed. The playground was under water for two days.'], boxes: ['heavy rain fell for a week', 'the creek overflowed and the playground was under water'], labels: ['Cause', 'Effect'] },
  { id: 'bread', kind: 'sequence', p: ['To make bread, a baker first mixes flour, water, salt, and yeast. Then the dough is pressed and folded for ten minutes.', 'Next, the dough rests in a warm place until it puffs up. Finally, the baker shapes it and bakes it in a hot oven.'], boxes: ['mix flour, water, salt, and yeast; press and fold', 'the dough rests and puffs up', 'shape it and bake it'], labels: ['First', 'Next', 'Last'] },
  { id: 'hare', kind: 'compare', p: ['A rabbit is born with no fur, and its eyes are closed. It stays in a nest for weeks.', 'A hare, however, is born with fur and open eyes. It can hop around only an hour after it is born.'], boxes: ['rabbit: no fur, eyes closed, stays in a nest', 'hare: fur, open eyes, hops after an hour'], labels: ['How the rabbit is', 'How the hare is different'] },
];

/* ---------------------------------------------------------------- G3-830 what the picture adds (RL.3.7) */
// the words of a story page and the illustration; adds: what only the picture tells (right) and two wrong (one the
// words already say, one the picture does not show); mood: [right, wrong, wrong] where the picture sets a clear mood
const ILLUS3 = [
  { id: 'storm', words: ['Nora walked up the path to Grandpa’s house.', 'She knocked twice and waited. Nobody came to the door.'], pic: 'weather/thunderstorm', adds: ['A storm with lightning and dark clouds is over the house.', 'Nora knocked on the door two times.', 'It is a calm and sunny morning in the city, and birds are singing in the trees.'], mood: ['scary', 'cozy', 'silly'] },
  { id: 'cabin', words: ['Kai pulled his hat down over his ears.', 'He stamped his boots on the step before he went inside.'], pic: 'winter/cabin', adds: ['It is winter, and there is snow on the log cabin.', 'Kai stamped his boots on the step.', 'Kai is at the beach in summer.'], mood: null },
  { id: 'fire', words: ['After dinner, the family sat together.', 'Nobody said a word. They just listened and smiled.'], pic: 'winter/fireplace', adds: ['A warm fire is burning in the fireplace.', 'The family sat together after dinner.', 'The family is sitting in a cold, dark tent outside, shivering in the snow.'], mood: ['cozy', 'scary', 'angry'] },
  { id: 'beach', words: ['Luis and his dad spread out their towels.', '“This is the perfect spot,” said Dad.'], pic: 'summer/beach', adds: ['It is a sunny day at the beach, with an umbrella by the ocean.', 'Luis and his dad spread out their towels.', 'They are in a snowy forest at night.'], mood: ['cheerful', 'scary', 'gloomy'] },
  { id: 'night', words: ['Everyone in the house was asleep.', 'Only Rosa lay awake, listening.'], pic: 'weather/moon', adds: ['It is late at night, and the moon and stars are out.', 'Rosa lay awake, listening.', 'It is noon, and the sun is high and bright in a clear blue sky.'], mood: ['quiet', 'noisy', 'silly'] },
  { id: 'jump', words: ['Jada heard her name on the list.', 'She was on the team!'], pic: 'activities/jumping', adds: ['Jada jumps high with her arms up, so we see how happy she is.', 'Jada was on the team.', 'Jada is sitting down with a sad face.'], mood: null },
  { id: 'autumn', words: ['Owen raked and raked all afternoon.', 'Then he took a running jump into the pile.'], pic: 'miscellaneous/autumn', adds: ['It is fall, and the tree is covered with red and orange leaves.', 'Owen jumped into the pile.', 'It is spring, and the tree is full of little white flowers and green buds.'], mood: null },
  { id: 'sled3', words: ['Ben looked down from the top.', 'He pushed off with both hands.'], pic: 'winter/sledding', adds: ['Ben is grinning as he rides a sled down a snowy hill.', 'Ben pushed off with both hands.', 'Ben is riding a bike down a dirt road.'], mood: ['excited', 'bored', 'sleepy'] },
];

/* ---------------------------------------------------------------- G3-831 discussion rules: check yourself (SL.3.1.b) */
const RULES3 = {
  rules: ['I wait for a pause or raise my hand before I speak (I gain the floor with respect).', 'I listen with care: I look at the speaker and think about what is said.', 'I speak one at a time and let others finish.', 'I talk about the story we are discussing.'],
  keeps: ['Lila waits until Sam finishes, then says, “I’d like to add something.”', 'Marco looks at Ana and nods while she shares her idea.', 'Jen raises her hand and waits to be called on.', 'Tariq says, “Can you say more about that?” after Mia speaks.', 'Grace explains why she thinks the fox in the story was clever.', 'Diego lets Nora finish her sentence before he answers.'],
  breaks: ['Ben starts talking while Ava is still speaking.', 'Owen tells the group about his new video game.', 'Kim looks out the window while Leo shares.', 'Two group members talk at the same time.', 'Ray rolls his eyes at Mia’s idea and keeps talking.', 'Zoe interrupts to say what she thinks before Jay is done.'],
};

/* ---------------------------------------------------------------- G3-832 talk moves (SL.3.1.c) */
// a group talks about the story "The Lost Kite": what each turn does
const TALKMOVES = {
  story: 'The Lost Kite',
  check: ['Do you mean that Ben was sad because the kite broke?', 'So are you saying the wind took the kite away?', 'Can you explain what you meant by “brave”?', 'Did you say that Ben’s sister found the kite?'],
  link: ['I agree with Lila, because Ben kept looking for the kite.', 'Building on what Sam said, Ben also asked his sister for help.', 'I see it differently than Max. I think Ben was not scared.', 'That connects to what Ava said about the windy day.'],
  off: ['Can we go to lunch soon?', 'I got new sneakers yesterday.', 'My dog can catch a ball.', 'What is the math homework?'],
};

/* ---------------------------------------------------------------- G3-833 listen for the main idea (SL.3.2) */
// read: the text the teacher reads aloud; main: [right, wrong, wrong]; said: details the text gives; notSaid: details it does not
const LISTEN3 = {
  1: [
    { id: 'leaves', title: 'Why Leaves Change Color', read: 'In summer, leaves are green. The green comes from something inside each leaf that helps the tree make food from sunlight. In fall, the days get shorter and cooler. The tree stops making its green color. As the green fades, yellow and orange colors that were hiding under the green begin to show. Some trees, like maples, also make new red colors in the fall. Soon the leaves dry up and drop to the ground.',
      main: ['Leaves change color in fall because the green fades away.', 'Maple trees are the best trees for climbing because their branches are low.', 'Trees need rain to grow tall.'], said: ['In fall, the days get shorter and cooler.', 'Yellow and orange colors were hiding under the green.', 'Maple trees can make new red colors.'], notSaid: ['Pine trees lose their needles in the fall.', 'Leaves turn blue in the winter.'] },
    { id: 'winter', title: 'Animals in Winter', read: 'Winter is a hard time for many animals. Food is hard to find, and the air is cold. Animals have different ways to get through it. Many birds fly south, where it is warmer and there is more food. Some animals, like woodchucks, sleep deeply for most of the winter. Squirrels hide nuts in the fall and dig them up in the winter. Other animals, like the snowshoe hare, grow thick white fur that keeps them warm and hidden in the snow.',
      main: ['Animals have different ways to get through the winter.', 'Squirrels are the smartest animals in the forest.', 'Winter is the longest and coldest season of the whole year in every place.'], said: ['Many birds fly south.', 'Squirrels hide nuts in the fall.', 'The snowshoe hare grows thick white fur.'], notSaid: ['Bears eat fish in the winter.', 'Frogs sing loudly all winter.'] },
  ],
  2: [
    { id: 'moon', title: 'Our Moon', read: 'The Moon is Earth’s closest neighbor in space. It does not make its own light. The light we see is sunlight bouncing off the Moon. As the Moon travels around Earth, we see different amounts of its sunny side. That is why the Moon seems to change shape from a thin sliver to a full circle. It takes about a month for the Moon to travel all the way around Earth.',
      main: ['The Moon seems to change shape because we see different parts of its sunny side.', 'The Moon makes its own bright light.', 'Astronauts like to visit the Moon.'], said: ['The Moon does not make its own light.', 'Sunlight bounces off the Moon.', 'The Moon takes about a month to go around Earth.'], notSaid: ['The Moon is covered with tall trees.', 'The Moon is bigger than the Sun.'] },
    { id: 'paper', title: 'A New Life for Old Paper', read: 'When you put paper in a recycling bin, it starts a long trip. A truck takes it to a recycling center. There, the paper is sorted and mixed with water until it turns into a soft, wet mush called pulp. The pulp is cleaned, pressed flat, and dried in big rolls. Then the rolls are made into new paper, such as cereal boxes and notebooks. Recycling paper means fewer trees have to be cut down.',
      main: ['Old paper can be recycled into new paper.', 'Cereal boxes are made of plastic.', 'Recycling trucks are very loud when they come down our street.'], said: ['The paper is mixed with water into pulp.', 'The pulp is pressed flat and dried.', 'Recycling paper saves trees.'], notSaid: ['Paper is made from rocks.', 'Recycled paper is only used for books.'] },
  ],
  3: [
    { id: 'travel', title: 'How Our Class Gets to School', chart: [['bus', 12], ['walk', 7], ['car', 5], ['bike', 2]], unit: 'children',
      main: ['More children ride the bus than travel any other way.', 'Every child in our class walks to school.', 'Bikes are faster than cars and buses on the way to school.'], said: ['Seven children walk to school.', 'Two children ride bikes.', 'More children walk than ride in a car.'], notSaid: ['More children ride in a car than ride the bus.', 'Nobody rides a bike.'] },
    { id: 'books', title: 'Books Our Class Read in March', chart: [['week 1', 20], ['week 2', 25], ['week 3', 35], ['week 4', 40]], unit: 'books',
      main: ['Our class read more books each week in March.', 'Our class read fewer and fewer books each week in March.', 'Week 2 was the best week.'], said: ['In week 4, the class read 40 books.', 'In week 1, the class read 20 books.', 'The class read 10 more books in week 3 than in week 2.'], notSaid: ['In week 2, the class read the most books.', 'The class read 50 books in week 4.'] },
  ],
};

/* ---------------------------------------------------------------- G3-834 interview a speaker (SL.3.3) */
const INTERVIEW = {
  open: ['What do you do at your job each day?', 'How did you learn to help sick animals?', 'Why did you want to become a vet?', 'What is the hardest part of your work?', 'What happened on your favorite day at work?', 'How do you take care of a sick puppy?'],
  yesno: ['Do you like your job?', 'Is it hard to be a vet?', 'Did you go to college?', 'Can you help a sick bird?', 'Are you busy every day?', 'Do you work on Saturdays?'],
  follow: [
    { said: 'I am a vet. I help sick animals.', right: 'What kinds of animals do you help most often?', wrong: ['Do you like working with animals at your job?', 'I have a hamster.'] },
    { said: 'I bake bread every morning at four o’clock.', right: 'Why do you start baking so early?', wrong: ['Is bread good?', 'I like toast with butter and jam for breakfast.'] },
    { said: 'I fly airplanes all over the country.', right: 'What is it like to fly at night?', wrong: ['Are airplanes big?', 'My uncle has a car.'] },
    { said: 'I take care of the plants in the city park.', right: 'Which plants need the most care?', wrong: ['Do you like the park?', 'The park has a pond with ducks and a little bridge.'] },
    { said: 'I drive a fire truck and help put out fires.', right: 'How do you get ready when the alarm rings?', wrong: ['Is the truck red?', 'I saw a fire truck drive by our school once.'] },
  ],
};

/* ---------------------------------------------------------------- G3-835 plan a short talk (SL.3.4) */
const TALKPLAN = [
  { id: 'turtles', topic: 'Sea Turtles', kind: 'report', on: ['Sea turtles lay their eggs on sandy beaches.', 'Baby sea turtles crawl to the ocean at night.', 'Some sea turtles swim thousands of miles.', 'Sea turtles eat jellyfish and sea grass.'], off: ['My uncle has a pet lizard.', 'Sharks have many rows of teeth.'] },
  { id: 'orchard', topic: 'Our Trip to the Apple Orchard', kind: 'recount', on: ['We rode a wagon pulled by a tractor.', 'We picked red apples from the low branches.', 'The farmer showed us how cider is made.', 'We ate warm apple donuts before we left.'], off: ['My sister has a loose tooth.', 'Next week we have a spelling test.'] },
  { id: 'hamster', topic: 'How to Care for a Hamster', kind: 'report', on: ['A hamster needs fresh water every day.', 'Hamsters like to run on a wheel at night.', 'Clean the cage once a week.', 'Give your hamster seeds and small pieces of vegetables.'], off: ['Goldfish live in a tank of water.', 'My favorite color is green.'] },
  { id: 'storm', topic: 'The Night of the Big Storm', kind: 'recount', on: ['The wind howled, and the lights went out.', 'We lit candles and played cards at the kitchen table.', 'A branch fell on our garage roof.', 'In the morning, the whole street was covered in leaves.'], off: ['I want a puppy for my birthday.', 'Our school has a new art teacher.'] },
];

/* ---------------------------------------------------------------- G3-837 end the story (W.3.3.d) */
// endings: [text, settles the problem, shows how the character feels]; exactly one is true for both
const CLOSURE = [
  {"id":"bee","title":"The Spelling Bee","story":["Maya was nervous about the spelling bee.","Every night, she practiced her words with her dad.","On the big day, her last word was “elephant.”"],"endings":[["Maya spelled “elephant” with no mistake. She smiled all the way to her seat, proud of her practice.",true,true],["Maya spelled “elephant” one letter at a time, sat down in her chair, and the next speller stepped up.",true,false],["Maya looked out at the crowd, and then the teacher said the spelling bee would wait until next week.",false,false]]},
  {"id":"dog","title":"Where Is Biscuit?","story":["When Leo got home, the gate was open.","His dog, Biscuit, was gone!","Leo looked in the yard, down the street, and at the park."],"endings":[["At last, Leo heard a bark under the porch. He hugged Biscuit and laughed, so glad to have him back.",true,true],["At last, Leo found Biscuit under the porch, walked him back inside, and closed the gate behind them.",true,false],["Leo kept looking until it started to rain, and he went home feeling more worried than ever.",false,true]]},
  {"id":"volcano","title":"The Volcano Project","story":["Sofia spent a week building a model volcano for the science fair.","The night before the fair, her little brother bumped the table.","The volcano cracked down the middle."],"endings":[["Sofia and her brother fixed the crack with clay. When the volcano bubbled at the fair, Sofia felt proud.",true,true],["Sofia fixed the crack with clay and paint, and the next day the volcano bubbled over at the science fair.",true,false],["Sofia felt so angry with her brother that she stomped off to her room and slammed the door.",false,true]]},
  {"id":"newkid","title":"The New Kid","story":["On her first day at a new school, Ana did not know anyone.","At recess, she stood alone by the fence.","She watched a group play jump rope."],"endings":[["Jo, a girl in the group, waved Ana over. By the end of recess, Ana was laughing with her new friends.",true,true],["A girl named Jo asked Ana to play, and Ana jumped rope with the whole group until the bell rang at last.",true,false],["The bell rang before anyone saw her, and Ana walked back inside alone, feeling lonely and sad.",false,true]]},
  {"id":"kite","title":"The Stuck Kite","story":["Eli’s new kite flew higher and higher.","Then a gust of wind pushed it into a tall tree.","The string was tangled in the branches."],"endings":[["Grandpa used a long pole to free the kite. Eli hugged him, so relieved that his kite was safe.",true,true],["Grandpa used a long pole to free the kite, and then Eli wound the string back onto the wooden spool.",true,false],["Eli pulled hard on the string, but the kite only got more tangled in the high branches.",false,false]]},
  {"id":"garden","title":"Who Ate the Lettuce?","story":["Grandma’s lettuce had holes in every leaf.","Each morning, more leaves were gone.","Nia hid behind the shed to watch."],"endings":[["At sunrise, Nia saw a rabbit hop in. She and Grandma built a fence, and Nia felt proud of her plan.",true,true],["At sunrise, Nia saw a rabbit hop in, so she and Grandma built a wire fence around the lettuce.",true,false],["Nia waited and waited behind the shed, but she got sleepy and went back inside before sunrise.",false,true]]},
];
// a story without an ending (the child writes it)
const CLOSURE_OPEN = [
  { title: 'The Missing Library Book', story: ['Tom could not find his library book anywhere.', 'It was due back today.', 'He looked under his bed, in his backpack, and on the kitchen table.'], sample: 'At last, Tom found the book in his little sister’s doll bed. He laughed, returned it to the library just in time, and promised to keep it on his shelf next time.' },
  { title: 'The First Swim Lesson', story: ['Lily was afraid to put her face in the water.', 'Her swim teacher, Mr. Ruiz, held a red ring.', '“Try to touch it,” he said.'], sample: 'Lily took a deep breath, put her face in, and touched the ring. When she came up, she was smiling so wide that her goggles fogged up.' },
];

/* ---------------------------------------------------------------- G3-838 one event, two readers (W.3.4) */
// for: 'friend' (a note to a friend) | 'news' (the school newsletter); order: the newsletter sentences in order
const TASK = [
  { id: 'aquarium', event: 'their class trip to the aquarium', yours: 'your class trip to the aquarium', sents: [['On May 3, Ms. Kim’s third grade visited the City Aquarium.', 'news'], ['You will not believe how huge the octopus was!', 'friend'], ['I sat with Jo on the bus, and we sang the whole way.', 'friend'], ['First, a guide showed the class the shark tank.', 'news'], ['Wish you could have come with us!', 'friend'], ['Third graders thank the parents who helped on the trip.', 'news']],
    order: ['On May 3, Ms. Kim’s third grade visited the City Aquarium.', 'First, a guide showed the class the shark tank.', 'After lunch, students touched sea stars in the touch pool.', 'Third graders thank the parents who helped on the trip.'] },
  { id: 'fieldday', event: 'Field Day', yours: 'Field Day', sents: [['Field Day was held on the school field on Friday, June 6.', 'news'], ['Guess what? I won the sack race!', 'friend'], ['My shoes got so muddy that Mom made me leave them outside.', 'friend'], ['The day began with a relay race for every class.', 'news'], ['You have to come next year. It was the best!', 'friend'], ['The school thanks the PTA for the ice pops.', 'news']],
    order: ['Field Day was held on the school field on Friday, June 6.', 'The day began with a relay race for every class.', 'In the afternoon, classes played tug-of-war.', 'The school thanks the PTA for the ice pops.'] },
  { id: 'play', event: 'their class play', yours: 'your class play', sents: [['On Thursday night, Room 12 put on a play called “The Three Wishes.”', 'news'], ['I was so nervous that my hands were shaking!', 'friend'], ['You should have seen my costume. It had real feathers!', 'friend'], ['The play began with a song by the whole class.', 'news'], ['Can you come over on Saturday?', 'friend'], ['Room 12 thanks the families who came to watch.', 'news']],
    order: ['On Thursday night, Room 12 put on a play called “The Three Wishes.”', 'The play began with a song by the whole class.', 'At the end, the actors took a bow to loud cheers.', 'Room 12 thanks the families who came to watch.'] },
  { id: 'food', event: 'the food drive', yours: 'the food drive', sents: [['In November, Pine Hill School collected food for the town food bank.', 'news'], ['Our class brought in the most cans, so we get a pizza party!', 'friend'], ['I carried a box so heavy I almost dropped it!', 'friend'], ['Every class set up a box by its door.', 'news'], ['Want to come over and see the pictures?', 'friend'], ['The food bank thanks every family who gave.', 'news']],
    order: ['In November, Pine Hill School collected food for the town food bank.', 'Every class set up a box by its door.', 'At the end of the month, students counted 800 cans.', 'The food bank thanks every family who gave.'] },
];

/* ---------------------------------------------------------------- G3-839 spell by the rule (L.3.2.f) */
// [base, suffix]; the right spelling is made by the rule (the gate makes it again by its own rule)
const SUFFIX = {
  double: [['hop', 'ed'], ['run', 'ing'], ['sit', 'ing'], ['stop', 'ed'], ['plan', 'ed'], ['shop', 'ing'], ['big', 'est'], ['hot', 'er'], ['sad', 'er'], ['wet', 'est'], ['swim', 'ing'], ['clap', 'ed']],
  dropE: [['bake', 'ed'], ['smile', 'ing'], ['hope', 'ed'], ['ride', 'ing'], ['make', 'ing'], ['nice', 'er'], ['large', 'est'], ['wide', 'er'], ['cute', 'est'], ['dance', 'ing'], ['skate', 'ed'], ['wave', 'ing']],
  yToI: [['cry', 'ed'], ['try', 'es'], ['carry', 'ed'], ['happy', 'er'], ['funny', 'est'], ['baby', 'es'], ['silly', 'er'], ['busy', 'est'], ['pony', 'es'], ['hurry', 'ed'], ['city', 'es'], ['easy', 'er']],
  justAdd: [['jump', 'ed'], ['help', 'ing'], ['fast', 'er'], ['tall', 'est'], ['cold', 'er'], ['box', 'es'], ['wish', 'es'], ['catch', 'es'], ['play', 'ed'], ['cry', 'ing'], ['lunch', 'es'], ['fix', 'ing']],
};
// level 3: a sentence with a gap for the new word
const SUFFIX_SENT = {
  'hop:ed': 'The rabbit ___ over the log.', 'run:ing': 'Ana is ___ to catch the bus.', 'stop:ed': 'The car ___ at the red light.', 'big:est': 'That is the ___ pumpkin in the patch.', 'swim:ing': 'We went ___ in the lake.',
  'bake:ed': 'Dad ___ bread for dinner.', 'smile:ing': 'The baby is ___ at me.', 'ride:ing': 'Leo is ___ his new bike.', 'nice:er': 'Today is ___ than yesterday.', 'large:est': 'The blue whale is the ___ animal on Earth.',
  'cry:ed': 'The baby ___ all night.', 'carry:ed': 'Mom ___ the bags inside.', 'happy:er': 'My dog is ___ when I come home.', 'funny:est': 'That was the ___ joke I ever heard.', 'baby:es': 'The two ___ took a nap.',
  'jump:ed': 'The frog ___ into the pond.', 'fast:er': 'A cheetah is ___ than a horse.', 'box:es': 'We packed the books in three ___.', 'play:ed': 'We ___ tag at recess.', 'wish:es': 'She blew out the candles and made three ___.',
};

/* ---------------------------------------------------------------- G3-840 root clues (L.3.4.c) */
// s: the sentence (the unknown word in it); word; root (a word the child knows); right meaning; wrong: one with the same
// root but the wrong part, one with a different root; known: a sentence with the known word (level 3)
const ROOTS = [
  { s: 'The magician pulled a coin out of my ear.', word: 'magician', root: 'magic', right: 'a person who does magic tricks', wrong: ['a trick that uses magic', 'a person who plays music'], known: 'I love a good magic trick.' },
  { s: 'The musician played the violin at the wedding.', word: 'musician', root: 'music', right: 'a person who plays music', wrong: ['a kind of song', 'a person who does magic tricks'], known: 'We listened to music in the car.' },
  { s: 'Leaving the door open was careless, so the cat got out.', word: 'careless', root: 'care', right: 'done without enough care', wrong: ['full of care', 'done in a car on the way to school'], known: 'Please take care of my fish.' },
  { s: 'Our new puppy is very playful and chases every ball.', word: 'playful', root: 'play', right: 'full of play; likes to play', wrong: ['does not like to play', 'full of sleep'], known: 'We play outside after lunch.' },
  { s: 'The broken chair was uncomfortable to sit on.', word: 'uncomfortable', root: 'comfort', right: 'not comfortable', wrong: ['very comfortable', 'easy to carry'], known: 'The soft blanket gave me comfort.' },
  { s: 'It is dishonest to copy a friend’s test.', word: 'dishonest', root: 'honest', right: 'not honest; not telling the truth', wrong: ['honest again', 'not hungry at all after a big lunch'], known: 'Tell me the truth and be honest.' },
  { s: 'Write your signature at the bottom of the card.', word: 'signature', root: 'sign', right: 'your name written by you', wrong: ['a sign on the road', 'a big picture that you hang on a wall'], known: 'I will sign my name on the card.' },
  { s: 'The bakery on Main Street sells warm bagels.', word: 'bakery', root: 'bake', right: 'a store where bread and cakes are baked and sold', wrong: ['a person who bakes', 'a store that sells books'], known: 'We bake cookies on Sundays.' },
  { s: 'The explorer sailed across the sea to find new lands.', word: 'explorer', root: 'explore', right: 'a person who explores new places', wrong: ['a place that is explored', 'a person who builds big ships at the dock'], known: 'Let’s explore the woods behind the house.' },
  { s: 'The painter used bright colors for the sunset in her picture.', word: 'painter', root: 'paint', right: 'a person who paints pictures', wrong: ['a can of paint for the walls', 'a big brush with a long handle'], known: 'We paint pictures in art class.' },
  { s: 'The tiny spider is harmless; it will not hurt you.', word: 'harmless', root: 'harm', right: 'not able to hurt anyone', wrong: ['able to hurt', 'very hungry and ready to eat lunch'], known: 'The storm did no harm to our house.' },
  { s: 'The inventor made a new kind of bike lock.', word: 'inventor', root: 'invent', right: 'a person who makes something new', wrong: ['a new thing that was made', 'a person who rides bikes all over town'], known: 'I want to invent a robot that cleans my room.' },
];

/* ---------------------------------------------------------------- G3-836 speak in complete sentences (SL.3.6) */
// a classmate asks for a detail or to clear something up; the short answer; the complete sentence that gives it; two
// wrong (the short answer alone, and a complete sentence that does not give what was asked)
const FULL3 = [
  { id: 'book', q: 'Which book do you mean?', short: 'the blue one about sharks', right: 'I mean the blue book about sharks.', wrong: ['The blue one.', 'Sharks are my favorite fish to read about at the library.'] },
  { id: 'fossil', q: 'Where did you find the fossil?', short: 'by the creek behind my house', right: 'I found the fossil by the creek behind my house.', wrong: ['By the creek.', 'The fossil is very old.'] },
  { id: 'bridge', q: 'What did you use to build your bridge?', short: 'straws and tape', right: 'I built my bridge out of straws and tape.', wrong: ['Straws and tape.', 'My bridge held ten pennies before it bent in the middle.'] },
  { id: 'plant', q: 'Why do you think the plant grew faster?', short: 'more sunlight', right: 'I think the plant grew faster because it got more sunlight.', wrong: ['More sunlight.', 'Plants need water too.'] },
  { id: 'club', q: 'When does the chess club meet?', short: 'Tuesdays after school', right: 'The chess club meets on Tuesdays after school.', wrong: ['Tuesdays.', 'Chess is a fun game that my grandpa taught me to play.'] },
  { id: 'poster', q: 'Who helped you make the poster?', short: 'my older sister', right: 'My older sister helped me make the poster.', wrong: ['My sister.', 'The poster is about bees and the flowers that they visit.'] },
  { id: 'pages', q: 'How many pages did you read last night?', short: 'twenty', right: 'I read twenty pages last night.', wrong: ['Twenty.', 'The book has many pages.'] },
  { id: 'meaning', q: 'What do you mean by a ‘huge’ whale?', short: 'as long as a school bus', right: 'I mean the whale was as long as a school bus.', wrong: ['As long as a bus.', 'Whales live in the ocean and come up to the top to breathe.'] },
];
// level 3: a classmate's question after a short talk; the child writes the complete answer
const FULL3_L3 = [
  { q: 'You said you went camping. Where did you camp, and who went with you?', sample: 'I camped at Pine Lake with my dad and my brother.' },
  { q: 'You said your project was about magnets. What did you find out?', sample: 'I found out that magnets pick up things made of iron, like paper clips.' },
  { q: 'You said the story had a surprise ending. What was the surprise?', sample: 'The surprise was that the lost dog had been home the whole time.' },
  { q: 'You said you helped at the food drive. What did you do there?', sample: 'I helped sort the cans and carry the boxes to the truck.' },
  { q: 'You said you want a different recess game. Which game, and why?', sample: 'I want to play kickball because everyone can play at once.' },
  { q: 'You said your plant died. What do you think went wrong?', sample: 'I think my plant died because I forgot to water it for a week.' },
];

module.exports = { FULL3, FULL3_L3, ABSTRACT, ADDRESS, ADDRESS_SENT, SPOKEN, SPOKEN_SENT, TRAITS, TRAIT_WORDS, CERTAIN, CERTAIN_FILL, MISREAD, MISREAD_PARA, BOLD3, POV, CONNECT3, CONNECT3_PARA, ILLUS3, RULES3, TALKMOVES, LISTEN3, INTERVIEW, TALKPLAN, CLOSURE, CLOSURE_OPEN, TASK, SUFFIX, SUFFIX_SENT, ROOTS };
