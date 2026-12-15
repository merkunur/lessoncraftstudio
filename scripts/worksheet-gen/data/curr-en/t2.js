/**
 * data/curr-en/t2.js — every text, word and fact of the English C3 batch T2 (Daily Teaching System, 2026-12-14): the
 * literacy pages Common Core K-1 still needed (types/_shared/curr-en-t2*.js; gate qa/verify-curr-en-t2.js).
 * American English, original texts. Pictures are library pictures 'theme/noun' (colour only). Kindergarten texts are
 * READ ALOUD by the teacher; Grade 1 texts the child reads are short and decodable for the second half of Grade 1
 * (short and long vowels, digraphs, blends, -ed/-ing, the common heart words).
 */
'use strict';

/* ================================================================ K-753 word parts (L.K.4.b) */
// a row: the word the teacher reads, the part, and the two pictures (right first). 'many:' = the picture three times.
const KPARTS = [
  // -s: one or more than one (both directions, so that the child listens for the ending)
  { id: 'cats', word: 'cats', part: 's', kind: 's', right: 'many:animals/cat', wrong: 'one:animals/cat' },
  { id: 'cat', word: 'cat', part: '', kind: 's', right: 'one:animals/cat', wrong: 'many:animals/cat' },
  { id: 'dogs', word: 'dogs', part: 's', kind: 's', right: 'many:animals/dog', wrong: 'one:animals/dog' },
  { id: 'dog', word: 'dog', part: '', kind: 's', right: 'one:animals/dog', wrong: 'many:animals/dog' },
  { id: 'pigs', word: 'pigs', part: 's', kind: 's', right: 'many:farm animals/pig', wrong: 'one:farm animals/pig' },
  { id: 'pig', word: 'pig', part: '', kind: 's', right: 'one:farm animals/pig', wrong: 'many:farm animals/pig' },
  { id: 'balls', word: 'balls', part: 's', kind: 's', right: 'many:toys/ball', wrong: 'one:toys/ball' },
  { id: 'ball', word: 'ball', part: '', kind: 's', right: 'one:toys/ball', wrong: 'many:toys/ball' },
  { id: 'kites', word: 'kites', part: 's', kind: 's', right: 'many:toys/kite', wrong: 'one:toys/kite' },
  { id: 'kite', word: 'kite', part: '', kind: 's', right: 'one:toys/kite', wrong: 'many:toys/kite' },
  { id: 'bees', word: 'bees', part: 's', kind: 's', right: 'many:insects and bugs/bee', wrong: 'one:insects and bugs/bee' },
  { id: 'bee', word: 'bee', part: '', kind: 's', right: 'one:insects and bugs/bee', wrong: 'many:insects and bugs/bee' },
  { id: 'socks', word: 'socks', part: 's', kind: 's', right: 'many:accessories/sock', wrong: 'one:accessories/sock' },
  { id: 'hats', word: 'hats', part: 's', kind: 's', right: 'many:clothing/hat', wrong: 'one:clothing/hat' },
  { id: 'hat', word: 'hat', part: '', kind: 's', right: 'one:clothing/hat', wrong: 'many:clothing/hat' },
  { id: 'frogs', word: 'frogs', part: 's', kind: 's', right: 'many:pets/frog', wrong: 'one:pets/frog' },
  { id: 'frog', word: 'frog', part: '', kind: 's', right: 'one:pets/frog', wrong: 'many:pets/frog' },
  // un- (not) and -less (without), each with the word without the part, so that the part is what decides
  { id: 'unhappy', word: 'unhappy', part: 'un', kind: 'un', right: 'one:emotions/sad', wrong: 'one:emotions/happy', means: 'not happy' },
  { id: 'happy', word: 'happy', part: '', kind: 'un', right: 'one:emotions/happy', wrong: 'one:emotions/sad' },
  { id: 'cloudless', word: 'a cloudless sky', part: 'less', kind: 'less', right: 'one:weather/sunny', wrong: 'one:weather/cloudy', means: 'without clouds' },
  { id: 'cloudy', word: 'a cloudy sky', part: '', kind: 'less', right: 'one:weather/cloudy', wrong: 'one:weather/sunny' },
  { id: 'sleeveless', word: 'a sleeveless shirt', part: 'less', kind: 'less', right: 'one:clothing/tank_top', wrong: 'one:clothing/t-shirt', means: 'without sleeves' },
];

/* ================================================================ K-754 / G1-785 real-life word connections (L.K.5.c, L.1.5.c) */
// a row: the word, the pictures it fits and the pictures it does not fit (no picture fits both ways)
const REAL = {
  k: {
    place: 'school',
    rows: {
      soft: { yes: ['toys/teddy_bear', 'clothing/sweater', 'accessories/mitten', 'accessories/scarf'], no: ['classroom/scissors', 'classroom/ruler', 'classroom/stapler', 'classroom/chair', 'classroom/globe', 'classroom/calculator', 'classroom/clock'] },
      noisy: { yes: ['music/drum', 'accessories/whistle', 'music/trumpet', 'christmas/bell', 'music/xylophone', 'music/cymbals'], no: ['classroom/book', 'classroom/glue', 'classroom/notebook', 'classroom/crayon', 'classroom/eraser', 'toys/teddy_bear'] },
    },
    draw: ['Draw a place in our classroom that is colorful.', 'Draw something soft or noisy in our classroom.'],
    drawBoth: 'Draw a colorful place and something soft or noisy in our classroom.',
  },
  g1: {
    place: 'home',
    rows: {
      cozy: { yes: ['around the house/bed', 'around the house/armchair', 'around the house/couch', 'around the house/fireplace', 'clothing/slippers', 'clothing/sweater'], no: ['around the house/broom', 'around the house/trash_can', 'around the house/dustpan', 'around the house/toolbox', 'around the house/faucet', 'around the house/hammer'] },
      noisy: { yes: ['around the house/vacuum_cleaner', 'around the house/blender', 'around the house/washing_machine', 'around the house/alarm_clock', 'around the house/lawn_mower', 'around the house/telephone'], no: ['around the house/pillow', 'around the house/mirror', 'around the house/vase', 'around the house/picture_frame', 'around the house/curtains', 'around the house/bookshelf'] },
      hot: { yes: ['around the house/oven', 'around the house/stove', 'around the house/toaster', 'around the house/iron', 'around the house/heater', 'around the house/fireplace'], no: ['around the house/pillow', 'around the house/mirror', 'around the house/vase', 'around the house/curtains', 'around the house/bookshelf', 'around the house/broom'] },
    },
    // the writing part asks for a place for each word the page circled (curr-en-t2-k.js): "A cozy place in my home:"
  },
};

/* ================================================================ K-755 / K-756 / G1-788 a new word in a text (RL.K.4, RI.K.4, RI.1.4) */
// K: the teacher reads the text; the new word is underlined; the child circles the picture that shows it.
const NEWWORD_STORY = [
  { id: 'drowsy', text: 'Max ran and ran at the park. Then he sat down on the grass. He was so drowsy that he fell asleep.', word: 'drowsy', right: 'emotions/tired', wrong: ['emotions/angry', 'emotions/surprised'] },
  { id: 'terrified', text: 'Lily saw a big spider on her bed. She was terrified! She hid under her blanket.', word: 'terrified', right: 'emotions/scared', wrong: ['emotions/happy', 'emotions/tired'] },
  { id: 'delighted', text: 'It was Ana’s birthday. She got a puppy! Ana was delighted. She hugged the puppy and smiled.', word: 'delighted', right: 'emotions/happy', wrong: ['emotions/sad', 'emotions/angry'] },
  { id: 'furious', text: 'Ben built a tall tower. His little brother knocked it down. Ben was furious! He stomped his feet.', word: 'furious', right: 'emotions/angry', wrong: ['emotions/happy', 'emotions/tired'] },
  { id: 'glum', text: 'Jake’s best friend moved away. Jake was glum. He sat by the window and did not want to play.', word: 'glum', right: 'emotions/sad', wrong: ['emotions/excited', 'emotions/surprised'] },
  { id: 'startled', text: 'Nina was reading. Bang! A door slammed. Nina was startled. She jumped and said, “Oh!”', word: 'startled', right: 'emotions/surprised', wrong: ['emotions/tired', 'emotions/sad'] },
  { id: 'lantern', text: 'Dad and Sam camped in the woods. When it got dark, Dad lit the lantern. Now they could see inside the tent.', word: 'lantern', right: 'camping/lantern', wrong: ['camping/kettle', 'camping/boots'] },
  { id: 'ladle', text: 'Grandpa made a big pot of soup. He used a ladle to scoop the soup into our bowls.', word: 'ladle', right: 'kitchen tools/ladle', wrong: ['kitchen tools/whisk', 'kitchen tools/rolling_pin'] },
  { id: 'binoculars', text: 'Mia saw birds far away. Grandma gave her the binoculars. Mia looked through them. Now the birds looked big!', word: 'binoculars', right: 'camping/binoculars', wrong: ['camping/compass', 'camping/map'] },
  { id: 'icicle', text: 'It was very cold. Tom saw ice hanging down from the roof. He pointed at a long icicle.', word: 'icicle', right: 'winter/icicle', wrong: ['winter/snowman', 'winter/sled'], close: ['winter/snowflake', 'winter/snowman'] },
  { id: 'cocoa', text: 'Lee played in the snow. Then he came inside. Mom gave him a cup of hot cocoa. Lee sipped it slowly.', word: 'cocoa', right: 'winter/cocoa', wrong: ['winter/mittens', 'winter/sled'], close: ['breakfast/milk', 'winter/mittens'] },
  { id: 'hammock', text: 'Kim and her dog lay in the hammock. It hung between two trees. It swung back and forth.', word: 'hammock', right: 'camping/hammock', wrong: ['camping/tent', 'vehicles/canoe'], close: ['camping/sleeping_bag', 'camping/camping_chair'] },
  { id: 'whisk', text: 'Pam and Mom made a cake. Pam used a whisk to mix the eggs fast, fast, fast!', word: 'whisk', right: 'kitchen tools/whisk', wrong: ['kitchen tools/ladle', 'kitchen tools/colander'] },
];
const NEWWORD_FACT = [
  { id: 'stethoscope', text: 'A doctor listens to your heart. The doctor uses a stethoscope. It helps the doctor hear your heart beat.', word: 'stethoscope', right: 'hospital/stethoscope', wrong: ['hospital/bandage', 'weather/thermometer'] },
  { id: 'thermometer', text: 'A thermometer tells how hot or cold it is. On a hot day, the red line goes up.', word: 'thermometer', right: 'weather/thermometer', wrong: ['weather/umbrella', 'hospital/bandage'] },
  { id: 'telescope', text: 'People look at stars and planets with a telescope. It makes things that are far away look big.', word: 'telescope', right: 'space/telescope', wrong: ['space/rocket', 'space/satellite'] },
  { id: 'acorn', text: 'Squirrels gather nuts in the fall. An acorn is a nut that grows on an oak tree.', word: 'acorn', right: 'miscellaneous/acorn', wrong: ['camping/pinecone', 'miscellaneous/leaf'] },
  { id: 'igloo', text: 'An igloo is a house made of blocks of snow. Some people of the far north built igloos to stay out of the cold wind.', word: 'igloo', right: 'winter/igloo', wrong: ['camping/cabin', 'camping/tent'] },
  { id: 'canoe', text: 'A canoe is a long, thin boat. People sit in it and move it with paddles.', word: 'canoe', right: 'vehicles/canoe', wrong: ['vehicles/bus', 'vehicles/scooter'], close: ['vehicles/sailboat', 'vehicles/ship'] },
  { id: 'crane', text: 'A crane is a big machine. It lifts heavy things up high at a building site.', word: 'crane', right: 'vehicles/crane', wrong: ['vehicles/tractor', 'vehicles/ambulance'], close: ['vehicles/bulldozer', 'vehicles/cement_mixer'] },
  { id: 'bud', text: 'In spring, a tiny bud grows on a plant. Later the bud opens up into a flower.', word: 'bud', right: 'spring/bud', wrong: ['spring/nest', 'spring/worm'], close: ['spring/flower', 'miscellaneous/leaf'] },
  { id: 'compass', text: 'A compass shows which way is north. Hikers use it so they do not get lost.', word: 'compass', right: 'camping/compass', wrong: ['camping/lantern', 'camping/kettle'] },
];
// G1 (RI.1.4): the child reads; the meanings are words, the picture is the text's photo
const WORDMEANING = [
  { id: 'hatch', title: 'Chicks', pic: 'farm animals/chick', text: ['A hen sits on her eggs to keep them warm.', 'One day, the eggs crack open.', 'Little chicks hatch!'], word: 'hatch', right: 'come out of an egg', wrong: ['go to sleep in a warm nest', 'eat seeds'] },
  { id: 'nectar', title: 'Bees', pic: 'insects and bugs/bee', text: ['Bees fly from flower to flower.', 'They drink nectar.', 'Nectar is a sweet juice inside flowers.'], word: 'nectar', right: 'a sweet drink made by flowers', wrong: ['a little house where bees live', 'a kind of leaf'] },
  { id: 'herd', title: 'Cows', pic: 'farm animals/cow', text: ['A herd of cows eats grass in the field.', 'There are many cows in the herd.', 'They stay close together.'], word: 'herd', right: 'a big group of animals', wrong: ['a baby cow', 'a tool that farmers use in the field'] },
  { id: 'gills', title: 'Fish', pic: 'animals/fish', text: ['A fish lives in the water.', 'It breathes with its gills.', 'The gills are on the sides of its head.'], word: 'gills', right: 'the parts a fish breathes with', wrong: ['the food a fish eats', 'the plants a fish hides behind'] },
  { id: 'nocturnal', title: 'Owls', pic: 'animals/owl', text: ['Most owls are nocturnal.', 'They sleep in the day.', 'At night, they wake up and hunt.'], word: 'nocturnal', right: 'awake at night', wrong: ['very big', 'able to swim in deep water'] },
  { id: 'migrate', title: 'Geese', pic: 'birds 2/goose', text: ['In the fall, geese migrate.', 'They fly far south, where it is warm.', 'In the spring, they fly back.'], word: 'migrate', right: 'travel far when the season changes', wrong: ['build a nest in a tall tree', 'stay in the same place all year long'] },
  { id: 'shelter', title: 'Tents', pic: 'camping/tent', text: ['A tent is a shelter.', 'It keeps campers safe from the rain and the wind.', 'At night, they sleep in it.'], word: 'shelter', right: 'a place that keeps you safe', wrong: ['a kind of food', 'a long walk in the woods'] },
  { id: 'harvest', title: 'Corn', pic: 'vegetables/corn', text: ['Corn grows tall in the summer.', 'In the fall, farmers harvest the corn.', 'They pick it and take it to the barn.'], word: 'harvest', right: 'pick the crops when they are ready', wrong: ['plant the seeds in the spring', 'cut the grass and water the flowers'] },
  { id: 'den', title: 'Bears', pic: 'forest creatures/bear', text: ['A bear sleeps in a den all winter.', 'A den can be a cave or a big hole.', 'It keeps the bear safe and dry.'], word: 'den', right: 'an animal’s home in a cave or a hole', wrong: ['a kind of fish', 'a warm coat that a bear wears in winter'] },
];

/* ================================================================ K-757 / K-758 covers (RL.K.6, RI.K.6) */
// books children made in a class: one child wrote the words, a friend made the pictures. 'same' covers: a book whose
// author is also its illustrator (one invented grown-up name: the brand is never an author).
const COVERS = {
  story: [
    { title: 'The Lost Mitten', pic: 'accessories/mitten', author: 'Rosa', illustrator: 'Tom' },
    { title: 'Pig in the Mud', pic: 'farm animals/pig', author: 'Ben', illustrator: 'Ava' },
    { title: 'A Kite for Kim', pic: 'toys/kite', author: 'Leo', illustrator: 'Mia' },
    { title: 'The Snowman Who Smiled', pic: 'winter/snowman', author: 'Zoe', illustrator: 'Sam' },
    { title: 'Bear Wants Honey', pic: 'forest creatures/bear', author: 'Nora', illustrator: 'Eli' },
  ],
  fact: [
    { title: 'All About Owls', pic: 'animals/owl', author: 'Lucy', illustrator: 'Max' },
    { title: 'How Bees Help', pic: 'insects and bugs/bee', author: 'Omar', illustrator: 'Lily' },
    { title: 'Big Trucks Dig', pic: 'vehicles/excavator', author: 'Jack', illustrator: 'Emma' },
    { title: 'Frogs Can Jump', pic: 'pets/frog', author: 'Ivy', illustrator: 'Noah' },
    { title: 'Snow and Ice', pic: 'winter/snowflake', author: 'Ada', illustrator: 'Luis' },
  ],
  same: {
    story: [{ title: 'Mom Hen', pic: 'farm animals/hen', by: 'Lena Brooks' }, { title: 'The Turtle', pic: 'pets/turtle', by: 'Carlos Diaz' }],
    fact: [{ title: 'Penguins', pic: 'animals/penguin', by: 'Nora Bell' }, { title: 'Bats', pic: 'animals/bat', by: 'Sam Ortiz' }],
  },
};

/* ================================================================ K-759 / G1-791 the author's point and its reasons (RI.K.8, RI.1.8) */
// reasons: true sentences that tell WHY the point is so; others: true sentences about the topic that are no reason
const POINTS = [
  { id: 'bees', point: 'Bees are helpful.', pic: 'insects and bugs/bee',
    reasons: [['Bees make honey for us to eat.', 'breakfast/honey'], ['Bees help flowers make seeds.', 'spring/flower']],
    others: [['Bees and ladybugs are both bugs.', 'insects and bugs/ladybug'], ['Bees can be black and yellow.', 'insects and bugs/bee']] },
  { id: 'milk', point: 'Milk is good for you.', pic: 'breakfast/milk',
    reasons: [['Milk helps your bones grow strong.', 'body parts/skeleton'], ['Milk helps keep your teeth strong.', 'body parts/tooth']],
    others: [['Milk comes from cows.', 'farm animals/cow'], ['Milk is white.', 'breakfast/milk']] },
  { id: 'teeth', point: 'We should brush our teeth.', pic: 'around the house/toothbrush',
    reasons: [['Brushing gets food off your teeth.', 'body parts/tooth'], ['Brushing keeps your mouth fresh and clean.', 'body parts/mouth']],
    others: [['Toothpaste comes in a tube.', 'around the house/toothpaste'], ['A toothbrush has a long handle.', 'around the house/toothbrush']] },
  { id: 'trees', point: 'Trees help us.', pic: 'tree/oak',
    reasons: [['Trees give us fruit to eat.', 'tree/apple'], ['We use wood from trees to build houses.', 'camping/log']],
    others: [['Some trees have red leaves in the fall.', 'miscellaneous/leaf'], ['A squirrel can run up a tree.', 'forest creatures/squirrel']] },
  { id: 'sleep', point: 'Sleep is good for you.', pic: 'around the house/bed',
    reasons: [['Sleep helps you learn at school.', 'classroom/student'], ['Sleep gives you energy to run and play.', 'activities/running']],
    others: [['Some children sleep with a teddy bear.', 'toys/teddy_bear'], ['An alarm clock can ring in the morning.', 'around the house/alarm_clock']] },
  { id: 'exercise', point: 'Moving your body is good for you.', pic: 'activities/running',
    reasons: [['Running makes your heart strong.', 'body parts/heart'], ['Playing outside makes your muscles strong.', 'body parts/muscles']],
    others: [['A ball is round.', 'toys/ball'], ['A bike can be red or blue.', 'vehicles/bicycle']] },
];

/* ================================================================ K-760 / G1-792 kinds of texts (RL.K.5, RL.1.5) */
// K: storybook, poem, fact book pages, four topics each in all three kinds (level 3 takes one topic) and extras.
const KINDS_K = [
  { id: 'bee-story', topic: 'bee', kind: 'story', title: 'Bea the Bee', pic: 'insects and bugs/bee', lines: ['Bea the bee was lost.', 'She flew past a big rock.', 'At last, she found her hive!'] },
  { id: 'bee-poem', topic: 'bee', kind: 'poem', title: 'Buzz', pic: 'insects and bugs/bee', lines: ['A busy bee', 'flew by me.', 'It went buzz, buzz,', 'up to the tree.'] },
  { id: 'bee-fact', topic: 'bee', kind: 'fact', title: 'Bees', pic: 'insects and bugs/bee', lines: ['Bees make honey.', 'They live in a hive.', 'A bee has six legs.'] },
  { id: 'rain-story', topic: 'rain', kind: 'story', title: 'Sam and the Puddles', pic: 'weather/rainy', lines: ['Sam put on his boots.', 'He jumped in every puddle. Splash!', 'Mom laughed and jumped too.'] },
  { id: 'rain-poem', topic: 'rain', kind: 'poem', title: 'Rain', pic: 'weather/rainy', lines: ['The rain goes drip,', 'the rain goes drop.', 'It taps all day', 'and will not stop.'] },
  { id: 'rain-fact', topic: 'rain', kind: 'fact', title: 'Rain', pic: 'weather/rainy', lines: ['Rain falls from clouds.', 'Plants need rain to grow.', 'Rain makes puddles.'] },
  { id: 'snow-story', topic: 'snow', kind: 'story', title: 'Ana’s Snowman', pic: 'winter/snowman', lines: ['Ana made a snowman.', 'She gave it her red hat.', 'Then the snowman’s hat blew away!'] },
  { id: 'snow-poem', topic: 'snow', kind: 'poem', title: 'Snow', pic: 'winter/snowflake', lines: ['Snow on my hat,', 'snow on my nose,', 'snow on my mittens', 'and down to my toes!'] },
  { id: 'snow-fact', topic: 'snow', kind: 'fact', title: 'Snow', pic: 'winter/snowflake', lines: ['Snow is made of tiny bits of ice.', 'It falls when it is very cold.', 'A snowflake has six sides.'] },
  { id: 'cat-story', topic: 'cat', kind: 'story', title: 'Kit and the Yarn', pic: 'animals/cat', lines: ['Kit the cat saw a ball of yarn.', 'She batted it under the bed.', 'Oh no! Now Kit could not get it.'] },
  { id: 'cat-poem', topic: 'cat', kind: 'poem', title: 'My Cat', pic: 'animals/cat', lines: ['My cat is soft,', 'my cat can play.', 'She naps in the sun', 'for most of the day.'] },
  { id: 'cat-fact', topic: 'cat', kind: 'fact', title: 'Cats', pic: 'animals/cat', lines: ['Cats have soft fur.', 'They have sharp claws.', 'A cat cleans its fur with its tongue.'] },
  { id: 'fox-story', topic: 'fox', kind: 'story', title: 'Fox and the Hat', pic: 'animals/fox', lines: ['Fox lost his red hat.', 'He looked under a log.', '“There it is!” said Fox.'] },
  { id: 'owl-fact', topic: 'owl', kind: 'fact', title: 'Owls', pic: 'animals/owl', lines: ['Owls hunt at night.', 'They have big eyes.', 'Owls can turn their heads almost all the way around.'] },
  { id: 'sun-poem', topic: 'sun', kind: 'poem', title: 'The Sun', pic: 'weather/sunny', lines: ['The sun is up,', 'the sky is blue.', 'The birds all sing', 'a song for you.'] },
  { id: 'frog-fact', topic: 'frog', kind: 'fact', title: 'Frogs', pic: 'pets/frog', lines: ['Frogs live near ponds.', 'They catch bugs with long tongues.', 'Frogs can jump far.'] },
];
// G1: short texts the child reads: a story (characters, something happens) or a text that gives information
const KINDS_G1 = [
  { id: 'pup-story', kind: 'story', title: 'Jen and the Pup', pic: 'animals/dog', lines: ['Jen found a lost pup in the rain.', 'She took it home and dried it off.', 'The next day, she found its owner.'] },
  { id: 'pup-info', kind: 'info', title: 'Pups', pic: 'animals/dog', lines: ['A pup is a baby dog.', 'Pups drink milk from their mom.', 'Pups sleep a lot as they grow.'] },
  { id: 'frog-story', kind: 'story', title: 'Tad Wants to Sing', pic: 'pets/frog', lines: ['Tad the frog wanted to sing.', 'But his voice was too soft.', 'His friends helped him, and at last he sang out loud!'] },
  { id: 'frog-info', kind: 'info', title: 'Frogs', pic: 'pets/frog', lines: ['A frog starts life as an egg.', 'Then it is a tadpole that swims.', 'The tadpole grows legs and turns into a frog.'] },
  { id: 'snow-story', kind: 'story', title: 'Max and the Snowman', pic: 'winter/snowman', lines: ['When Max woke up, the yard was white.', 'He ran out in his boots.', 'He and his sister made a big snowman.'] },
  { id: 'snow-info', kind: 'info', title: 'Snow', pic: 'winter/snowflake', lines: ['Snow falls when it is very cold.', 'Each snowflake has six sides.', 'Snow melts when it gets warm.'] },
  { id: 'seed-story', kind: 'story', title: 'Lin’s Seed', pic: 'spring/bud', lines: ['Lin planted a seed in a cup.', 'Each day, she gave it water.', 'Then a little plant came up. It had a red bud!'] },
  { id: 'seed-info', kind: 'info', title: 'How Plants Grow', pic: 'spring/bud', lines: ['Plants need sun and water.', 'Roots grow down into the soil.', 'Leaves grow up toward the light.'] },
];

/* ================================================================ K-761 talk rules (SL.K.1.a) */
const TALKRULES = {
  rules: [['Look at the one who is talking.', 'body parts/eye'], ['Listen with your ears.', 'body parts/ear'], ['Raise your hand and wait for your turn.', 'body parts/hand'], ['One person talks at a time.', 'body parts/mouth']],
  // the rule the title promises: on every page
  topic: ['Talk about the story (stay on the topic).', 'classroom/book'],
  // situations the teacher reads: true = the child keeps the talk rules
  acts: [['Mia looks at Ben when he talks.', true], ['Sam talks while Lily is talking.', false], ['Ava raises her hand and waits.', true], ['Leo yells out the answer.', false],
    ['Zoe listens to her friend.', true], ['Max plays with his shoes while his friend talks.', false], ['Kim waits for her turn to talk.', true], ['Tom turns away when his friend talks.', false]],
};

/* ================================================================ K-762 partner talk (SL.K.1.b) */
const TALKTOPICS = [['Pets', 'animals/dog'], ['Birthdays', 'bakery/cake'], ['Snow days', 'winter/snowman'], ['The playground', 'activities/playground'], ['The beach', 'summer/beach'], ['Pizza', 'At the Supermarket/pizza'], ['Kites', 'toys/kite']];

/* ================================================================ K-763 asking for help (SL.K.3) */
// who helps (an occupation picture) and the question that asks for that help; wrong people never could help here
const ASKHELP = [
  { id: 'hear', text: 'You did not hear what your teacher said.', who: 'classroom/teacher', whoWrong: ['occupations/farmer', 'occupations/tailor'], q: 'Can you say that again, please?', qWrong: ['Can I have a cookie for my snack today?', 'Where is my hat?'] },
  { id: 'knee', text: 'You fell at school and hurt your knee.', who: 'occupations/nurse', whoWrong: ['occupations/mechanic', 'occupations/barber'], q: 'Can you help me? My knee hurts.', qWrong: ['Can I read a book?', 'Do you have a cat at your house?'] },
  { id: 'shark', text: 'You want a book about sharks at the library.', who: 'occupations/librarian', whoWrong: ['occupations/farmer', 'occupations/mechanic'], q: 'Where are the books about sharks?', qWrong: ['Can I go outside and play on the slide?', 'Is it lunchtime?'] },
  { id: 'lost', text: 'You are lost at the park and cannot find your grown-up.', who: 'occupations/police_officer', whoWrong: ['occupations/mechanic', 'occupations/farmer'], q: 'Can you help me find my grown-up?', qWrong: ['Do you like apples?', 'Can I have a balloon?'] },
  { id: 'vet', text: 'Your dog is sick.', who: 'occupations/veterinarian', whoWrong: ['occupations/chef', 'occupations/tailor'], q: 'Can you help my sick dog?', qWrong: ['What is your favorite color?', 'Can I pet your cat?'] },
  { id: 'spill', text: 'You spilled water on the floor at school.', who: 'occupations/janitor', whoWrong: ['occupations/tailor', 'occupations/barber'], q: 'Can you help me clean it up, please?', qWrong: ['Can I have a new pencil?', 'Do you like the rain?'] },
];

/* ================================================================ K-767 / G1-801 find the answer in a source (W.K.8, W.1.8) */
const RESEARCH = [
  { id: 'frogs', q: 'What do frogs eat?', title: 'Frogs', facts: [['Frogs eat bugs, like crickets.', 'insects and bugs/cricket'], ['Frogs can jump far.', 'pets/frog'], ['Frogs live near ponds.', 'camping/lake']], answer: 0, word: 'bugs' },
  { id: 'cows', q: 'What do cows give us?', title: 'Cows', facts: [['Cows eat grass.', 'spring/grass'], ['Cows give us milk.', 'breakfast/milk'], ['Cows say “moo.”', 'farm animals/cow']], answer: 1, word: 'milk' },
  { id: 'bees', q: 'What do bees make?', title: 'Bees', facts: [['Bees fly from flower to flower.', 'spring/flower'], ['Bees have stripes.', 'insects and bugs/bee'], ['Bees make honey.', 'breakfast/honey']], answer: 2, word: 'honey' },
  { id: 'caterpillar', q: 'What does a caterpillar turn into?', title: 'Caterpillars', facts: [['A caterpillar eats leaves.', 'miscellaneous/leaf'], ['A caterpillar turns into a butterfly.', 'insects and bugs/butterfly'], ['A caterpillar is long and soft.', 'insects and bugs/caterpillar']], answer: 1, word: 'butterfly' },
  { id: 'squirrels', q: 'What do squirrels eat?', title: 'Squirrels', facts: [['Squirrels have bushy tails.', 'forest creatures/squirrel'], ['Squirrels eat nuts, like acorns.', 'miscellaneous/acorn'], ['Squirrels sleep in nests in trees.', 'tree/oak']], answer: 1, word: 'nuts' },
  { id: 'birds', q: 'Where do birds keep their eggs?', title: 'Birds', facts: [['Birds lay their eggs in a nest.', 'spring/nest'], ['Birds fly with their wings.', 'birds 2/robin'], ['Some birds eat worms.', 'spring/worm']], answer: 0, word: 'nest' },
];
// G1: a fact page of four sentences; the child reads it, finds the sentence that answers, writes the answer
const RESEARCH_G1 = [
  { id: 'owls', q: 'What do owls eat?', qL3: 'What food do owls hunt for?', title: 'Owls', pic: 'animals/owl', facts: ['Owls hunt at night.', 'Owls eat mice and bugs.', 'Owls have big eyes.', 'A baby owl is an owlet.'], answer: 1, sample: 'Owls eat mice and bugs.' },
  { id: 'turtles', q: 'Where do turtles lay their eggs?', qL3: 'Where do mother turtles put their eggs?', title: 'Turtles', pic: 'pets/turtle', facts: ['Turtles have hard shells.', 'Some turtles live in the sea.', 'Turtles lay their eggs on land, in holes they dig.', 'Turtles can live a long time.'], answer: 2, sample: 'Turtles lay their eggs on land, in holes they dig.' },
  { id: 'cows', q: 'What do cows eat?', qL3: 'What food do cows need?', title: 'Cows', pic: 'farm animals/cow', facts: ['Cows give us milk.', 'A baby cow is a calf.', 'Cows moo to call each other.', 'Cows eat grass and hay.'], answer: 3, sample: 'Cows eat grass and hay.' },
  { id: 'bees', q: 'What do bees make honey from?', qL3: 'What do bees turn into honey?', title: 'Bees', pic: 'insects and bugs/bee', facts: ['Bees make honey from nectar.', 'Bees live in a hive.', 'A bee has four wings.', 'Bees can sting.'], answer: 0, sample: 'Bees make honey from nectar.' },
  { id: 'caterpillars', q: 'What do caterpillars eat?', qL3: 'What food does a caterpillar need?', title: 'Caterpillars', pic: 'insects and bugs/caterpillar', facts: ['A caterpillar hatches from an egg.', 'Caterpillars eat leaves.', 'A caterpillar grows fast.', 'It turns into a butterfly.'], answer: 1, sample: 'Caterpillars eat leaves.' },
];
const RESEARCH_OWN = ['What did we see on our walk around the school?', 'What was the story we read today about?', 'What was the weather like at recess?', 'What did we make in art today?'];

/* ================================================================ G1-779 print every letter (L.1.1.a) */
// [family, its letters, how the teacher shows one letter of it]
const LETTER_FAMILIES = {
  lower: [['Magic c letters', 'c a d g o q', 'c: start just below the dotted middle line, go up and around'], ['Diver letters', 'p r n m h b', 'n: start at the dotted middle line, pull down, go back up and over, and pull down'],
    ['Tall letters', 'l t f k', 'l: start at the top line and pull straight down'], ['Slanted letters', 'v w x y z', 'v: start at the dotted middle line, slant down, then slant up'], ['More letters', 'i j u e s', 'i: start at the dotted middle line, pull down, then add the dot']],
  upper: [['Straight-line capitals', 'E F H I L T', 'E: start at the top, pull down, then the three lines across'], ['Curve-and-line capitals', 'B D P R J U', 'B: start at the top and pull down, then go back to the top for the two bumps'],
    ['Round capitals', 'C G O Q S', 'C: start just below the top line, go up and around'], ['Slanted capitals', 'A K M N V W X Y Z', 'A: start at the top, slant down to the left, go back to the top, slant down to the right, then the line across']],
};

/* ================================================================ G1-780 nouns (L.1.1.b) */
const NOUNS = {
  // words a Grade 1 child can read alone (decodable or common); levels 2-3 print them all in lowercase, so the capital is no tell
  pairs: [['girl', 'Maya'], ['boy', 'Ben'], ['city', 'Boston'], ['dog', 'Rex'], ['day', 'Monday'], ['month', 'July'], ['state', 'Texas'], ['teacher', 'Ms. Lee'], ['street', 'Main Street'], ['cat', 'Tab'], ['park', 'Elm Park'], ['pond', 'Mill Pond']],
  // an owner and what is theirs
  owners: [['Sam', 'hat'], ['the dog', 'bone'], ['Mom', 'car'], ['the cat', 'ball'], ['Mia', 'kite'], ['the bird', 'nest'], ['Dad', 'cup'], ['the frog', 'log']],
};

/* ================================================================ G1-781 verbs that match (L.1.1.c) */
const AGREE = {
  // noun subjects: the animal (picture), the verb (the -s form for one)
  nouns: [['frog', 'pets/frog', 'hop', 'hops'], ['dog', 'animals/dog', 'run', 'runs'], ['duck', 'animals/duck', 'swim', 'swims'], ['cat', 'animals/cat', 'nap', 'naps'], ['bird', 'spring/bird', 'sing', 'sings'], ['pig', 'farm animals/pig', 'dig', 'digs'], ['bee', 'insects and bugs/bee', 'buzz', 'buzzes'], ['rabbit', 'animals/rabbit', 'jump', 'jumps']],
  pronouns: [['He', 1], ['She', 1], ['We', 0], ['They', 0], ['I', 0], ['You', 0]], // no "It": without a picture it names nothing
  verbs: [['hop', 'hops'], ['run', 'runs'], ['sit', 'sits'], ['play', 'plays'], ['sing', 'sings'], ['jump', 'jumps'], ['read', 'reads'], ['swim', 'swims'], ['clap', 'claps'], ['skip', 'skips']],
};

/* ================================================================ G1-782 prepositions (L.1.1.i) */
// a scene: the mover, the thing, how the path goes (the art draws it), the sentence with a gap, the right word and two
// words the picture shows are not so
const PREPS = [
  { id: 'toward', mover: 'animals/dog', thing: 'toys/ball', path: 'toward', s: ['The dog runs', 'the ball.'], right: 'toward', wrong: ['away from', 'under'] },
  { id: 'awayfrom', mover: 'animals/cat', thing: 'animals/dog', path: 'away', s: ['The cat runs', 'the dog.'], right: 'away from', wrong: ['toward', 'over'] },
  { id: 'over', mover: 'spring/bird', thing: 'tree/oak', path: 'over', s: ['The bird flies', 'the tree.'], right: 'over', wrong: ['under', 'through'] },
  { id: 'under', mover: 'vehicles/boat', thing: 'miscellaneous/bridge', path: 'under', s: ['The boat goes', 'the bridge.'], right: 'under', wrong: ['over', 'around'] },
  { id: 'across', mover: 'animals/duck', thing: 'pond', path: 'across', s: ['The duck swims', 'the pond.'], right: 'across', wrong: ['under', 'out of'] },
  { id: 'through', mover: 'vehicles/train', thing: 'tunnel', path: 'through', s: ['The train goes', 'the tunnel.'], right: 'through', wrong: ['over', 'around'] },
  { id: 'around', mover: 'animals/dog', thing: 'tree/oak', path: 'around', s: ['The dog runs', 'the tree.'], right: 'around', wrong: ['through', 'over'] },
  { id: 'into', mover: 'pets/frog', thing: 'pond', path: 'into', s: ['The frog jumps', 'the pond.'], right: 'into', wrong: ['out of', 'across'] },
  { id: 'outof', mover: 'pets/frog', thing: 'pond', path: 'outof', s: ['The frog jumps', 'the pond.'], right: 'out of', wrong: ['into', 'across'] },
  { id: 'beyond', mover: 'animals/dog', thing: 'miscellaneous/house', path: 'beyond', s: ['The dog runs far', 'the house.'], right: 'beyond', wrong: ['under', 'into'] },
];
// time: "during" (no picture can show it), each with two words that cannot fit
const PREPS_TIME = [
  { id: 'story', s: ['We sit still', 'the story.'], right: 'during', wrong: ['across', 'under'] },
  { id: 'nap', s: ['The baby slept', 'the long car ride.'], right: 'during', wrong: ['toward', 'over'] },
  { id: 'recess', s: ['It rained', 'recess.'], right: 'during', wrong: ['across', 'under'] },
  { id: 'show', s: ['Nobody talked', 'the puppet show.'], right: 'during', wrong: ['under', 'around'] },
];

/* ================================================================ G1-783 commas (L.1.2.c) */
const COMMAS = {
  // dates: month, day, year
  dates: [['May', 4, 2026], ['June', 12, 2025], ['October', 31, 2024], ['January', 1, 2027], ['March', 17, 2026], ['July', 4, 2025], ['September', 8, 2026], ['November', 22, 2024]],
  // lists: the frame before the list, three single words, the end
  lists: [['I see', ['red', 'blue', 'green'], 'kites.'], ['We have', ['cats', 'dogs', 'fish'], 'at home.'], ['Mom got', ['eggs', 'milk', 'bread'], 'at the store.'], ['I like to', ['run', 'jump', 'swim'], 'in the summer.'],
    ['We packed', ['hats', 'socks', 'shirts'], 'for the trip.'], ['My dad saw', ['pigs', 'cows', 'hens'], 'on the big farm.'], ['Dad can', ['sing', 'dance', 'cook'], 'very well.'], ['I ate', ['grapes', 'plums', 'pears'], 'for a snack.']],
};

/* ================================================================ G1-784 word parts (L.1.4.b) */
// a word, its base, its part and what it means; the sentence uses it (a gap where it goes); foils: two wrong meanings
// with the SAME base (level 1), so the child must read the part, not match the base word
const AFFIXES = [
  { word: 'unhappy', base: 'happy', part: 'un-', means: 'not happy', foils: ['happy again', 'full of happy'], s: ['Sam lost his kite. He was', '.'] },
  { word: 'unlock', base: 'lock', part: 'un-', means: 'open the lock', foils: ['lock again', 'more than one lock'], s: ['Dad will', 'the door with his key.'] },
  { word: 'unkind', base: 'kind', part: 'un-', means: 'not kind', foils: ['kind again', 'full of kind'], s: ['It is', 'to push a friend.'] },
  { word: 'replay', base: 'play', part: 're-', means: 'play again', foils: ['not play', 'full of play'], s: ['We liked the song, so we will', 'it.'] },
  { word: 'reread', base: 'read', part: 're-', means: 'read again', foils: ['not read', 'more than one read'], s: ['I love this book. I will', 'it.'] },
  { word: 'refill', base: 'fill', part: 're-', means: 'fill again', foils: ['not fill', 'full of fill'], s: ['My cup is empty. Can you', 'it?'] },
  { word: 'helpful', base: 'help', part: '-ful', means: 'full of help', foils: ['help again', 'not help'], s: ['Ben picked up the toys. He was', '.'] },
  { word: 'careful', base: 'care', part: '-ful', means: 'full of care', foils: ['care again', 'not care'], s: ['Be', 'when you carry the eggs.'] },
  { word: 'playful', base: 'play', part: '-ful', means: 'full of play', foils: ['play again', 'not play'], s: ['The', 'pup ran after its tail.'] },
  { word: 'jumped', base: 'jump', part: '-ed', means: 'jump in the past', foils: ['jump again', 'not jump'], s: ['Yesterday, the frog', 'into the pond.'] },
  { word: 'cups', base: 'cup', part: '-s', means: 'more than one cup', foils: ['one cup', 'cup again'], s: ['Mom put three', 'on the table.'] },
];

/* ================================================================ G1-786 read it three times (RF.1.4.b) */
const REREAD = {
  1: [
    { id: 'hill', title: 'The Big Hill', text: ['Ben and his dog Rex went up the big hill.', 'Rex ran fast. Ben ran fast too.', 'At the top, they sat on a log.', 'They could see the pond and the red barn.', 'Then they ran back down!'] },
    { id: 'fish', title: 'Pam’s Fish', text: ['Pam has a fish. Its name is Flip.', 'Flip swims in a big tank.', 'Pam feeds Flip each day.', 'Flip swims up to get the food.', 'Pam likes to sit and watch Flip swim.'] },
  ],
  2: [
    { id: 'mitten', title: 'The Lost Mitten', text: ['It was a cold day. Jess and Sam went out to play.', 'They made a snowman with a hat.', 'Then Jess said, “My mitten is gone!”', 'They looked under the snow. They looked by the gate.', 'Sam found it on the snowman’s nose.', '“That is a funny place for a mitten!” said Jess.'] },
    { id: 'lunch', title: 'Lunch at the Park', text: ['Dad and Kim went to the park for lunch.', 'Kim had a ham sandwich and a red apple.', 'Dad had a cup of hot soup.', 'A duck came up to the bench. “Quack!”', '“Bread is not good for ducks,” said Dad.', 'So Kim did not share, and the duck went back to the pond.'] },
  ],
  3: [
    { id: 'storm', title: 'The Storm', text: ['Rain hit the window. Then a loud boom shook the house.', '“What was that?” asked Max.', '“That was thunder,” said Mom. “It comes after the lightning.”', 'Max hid under his quilt. Mom sat with him on the bed.', 'They counted, “One, two, three, four.” Boom!', '“The storm is moving away,” said Mom.', 'Soon the rain stopped, and Max ran to the window.', '“Look! A rainbow!” he said.'] },
    { id: 'kite', title: 'Nell and the Kite', text: ['Nell had a new green kite.', 'She ran to the top of the hill with Grandpa.', 'The wind was strong. “Hold the string tight!” said Grandpa.', 'Nell let the kite go up, up, up.', 'Then the string slipped out of her hand!', '“Oh no!” said Nell. The kite landed in a tree.', 'Grandpa got a long stick and pulled it down.', '“Let’s try that again,” he said with a grin.'] },
  ],
};

/* ================================================================ G1-787 connections in a text (RI.1.3) */
// each connection: the frame (with "because" or "so"), the right ending and two endings the text shows are not the link
const CONNECT = [
  { id: 'bees', title: 'Bees and Flowers', pic: 'insects and bugs/bee', text: ['Bees fly from flower to flower.', 'They drink a sweet juice called nectar.', 'Yellow pollen sticks to their legs.', 'The bees carry the pollen to the next flower.', 'The pollen helps that flower make seeds.'],
    links: [{ a: 'The flower can make seeds because', right: 'a bee brought pollen to it.', wrong: ['a bee drank a sweet juice.', 'the bee has yellow and black stripes.'], word: 'because' },
      { a: 'Pollen sticks to the bees’ legs, so', right: 'the bees carry it to the next flower.', wrong: ['the bees drink nectar.', 'the flower is yellow.'], word: 'so' }] },
  { id: 'rain', title: 'Rain and Puddles', pic: 'spring/puddle', text: ['Dark clouds fill the sky.', 'Rain falls all day long.', 'The rain fills low spots in the ground.', 'Puddles form.', 'When the sun comes out, the puddles dry up.'],
    links: [{ a: 'Puddles form because', right: 'rain fills low spots in the ground.', wrong: ['the sun comes out.', 'the puddles dry up.'], word: 'because' },
      { a: 'The sun comes out, so', right: 'the puddles dry up.', wrong: ['more rain falls.', 'the puddles get bigger.'], word: 'so' }] },
  { id: 'snow', title: 'When Snow Melts', pic: 'winter/snowflake', text: ['Snow falls when the air is cold.', 'Snow melts when the air gets warm.', 'The sun warms the snow, so it turns to water.', 'The water runs into the ground.'],
    links: [{ a: 'The snow melts because', right: 'the air gets warm.', wrong: ['the snow falls from the sky.', 'the water runs into the ground.'], word: 'because', accept: 'the sun warms it' },
      { a: 'The sun warms the snow, so', right: 'the snow turns to water.', wrong: ['the snow gets colder.', 'more snow falls from the sky.'], word: 'so', accept: 'it melts' }] },
  { id: 'caterpillar', title: 'From Caterpillar to Butterfly', pic: 'insects and bugs/caterpillar', text: ['A caterpillar eats leaves all day.', 'It grows bigger and bigger.', 'Then it makes a hard case called a chrysalis.', 'Inside the case, it changes.', 'At last, a butterfly comes out.'],
    links: [{ a: 'The caterpillar grows bigger because', right: 'it eats leaves all day.', wrong: ['a butterfly comes out.', 'it hangs from a branch in a hard case.'], word: 'because' },
      { a: 'The caterpillar changes inside the case, so', right: 'a butterfly comes out.', wrong: ['it eats more leaves.', 'it gets smaller and smaller each day.'], word: 'so' }] },
];

/* ================================================================ G1-789 picture or words (RI.1.6) */
// facts: 'pic' = only the picture shows it, 'words' = only the words tell it, 'both' = the words tell it and the picture shows it
const PICWORDS = [
  { id: 'giraffe', title: 'Giraffes', pic: 'zoo animals/giraffe', text: ['Giraffes live in Africa.', 'A giraffe has a very long neck.', 'It eats leaves from tall trees.', 'A baby giraffe is called a calf.'],
    facts: [['A giraffe has a long neck.', 'both'], ['A giraffe has spots.', 'pic'], ['Giraffes live in Africa.', 'words'], ['A baby giraffe is called a calf.', 'words'], ['Giraffes eat leaves from tall trees.', 'words']] },
  { id: 'zebra', title: 'Zebras', pic: 'zoo animals/zebra', text: ['Zebras live in big groups called herds.', 'They eat grass all day.', 'A zebra can run very fast.', 'Every zebra has black and white stripes.'],
    facts: [['A zebra has black and white stripes.', 'both'], ['A zebra has four legs.', 'pic'], ['Zebras eat grass.', 'words'], ['Zebras live in herds.', 'words'], ['A zebra can run very fast.', 'words']] },
  { id: 'penguin', title: 'Penguins', pic: 'animals/penguin', text: ['Most penguins live where it is cold.', 'A penguin has a black back and a white belly.', 'Penguins swim fast and catch fish.', 'Penguins cannot fly.'],
    facts: [['A penguin has a white belly.', 'both'], ['A penguin has orange feet.', 'pic'], ['Penguins catch fish.', 'words'], ['Penguins cannot fly.', 'words'], ['Most penguins live where it is cold.', 'words']] },
  { id: 'turtle', title: 'Turtles', pic: 'pets/turtle', text: ['A turtle has a hard shell.', 'It can pull its head into the shell to stay safe.', 'Turtles lay their eggs on land, in holes they dig.', 'Turtles can live for a very long time.'],
    facts: [['A turtle has a hard shell.', 'both'], ['This turtle is green.', 'pic'], ['Turtles lay their eggs on land, in holes they dig.', 'words'], ['A turtle can pull its head into its shell.', 'words'], ['Turtles can live a long time.', 'words']] },
  { id: 'flamingo', title: 'Flamingos', pic: 'birds/flamingo', text: ['A flamingo has long, thin legs.', 'Flamingos stand in shallow water.', 'They eat tiny shrimp.', 'Baby flamingos are gray, not pink.'],
    facts: [['A flamingo has long, thin legs.', 'both'], ['A flamingo is pink.', 'pic'], ['Flamingos eat tiny shrimp.', 'words'], ['Flamingos stand in shallow water.', 'words'], ['Baby flamingos are gray.', 'words']] },
  { id: 'hedgehog', title: 'Hedgehogs', pic: 'forest creatures/hedgehog', text: ['Sharp spines cover a hedgehog’s back.', 'A hedgehog sleeps in the day.', 'At night, it looks for bugs and worms.', 'When it is scared, it rolls into a ball.'],
    facts: [['A hedgehog has spines on its back.', 'both'], ['A hedgehog has a little black nose.', 'pic'], ['A hedgehog eats bugs and worms.', 'words'], ['A hedgehog rolls into a ball when it is scared.', 'words'], ['A hedgehog sleeps in the day.', 'words']] },
];

/* ================================================================ G1-790 the key idea of each page (RI.1.7) */
// cap2: the caption at levels 2-3, worded so that the right key idea never repeats its words
const KEYIDEA = [
  { id: 'apples', title: 'All About Apples', pages: [
    { pic: 'tree/apple', caption: 'Apples grow on trees.', cap2: 'From flower to apple', text: ['In spring, apple trees have flowers.', 'Later, the flowers turn into little apples.'], key: 'how apples grow on trees' },
    { pic: 'fruits/apple', caption: 'Apples can be red, green, or yellow.', text: ['Some apples taste sweet.', 'Some apples taste sour.'], key: 'the colors and tastes of apples' },
    { pic: 'desserts and sweets/apple_pie', caption: 'We can bake an apple pie.', text: ['People eat apples in many ways.', 'We make juice, pie, and applesauce.'], key: 'ways people eat apples' }] },
  { id: 'bees', title: 'Busy Bees', pages: [
    { pic: 'spring/flower', caption: 'A bee visits a flower.', cap2: 'Looking for nectar', text: ['Bees fly from flower to flower.', 'They drink nectar from each one.'], key: 'bees visit flowers' },
    { pic: 'breakfast/honey', caption: 'Bees make honey.', cap2: 'Sweet and sticky', text: ['Bees turn nectar into honey.', 'They keep the honey in their hive.'], key: 'how bees make honey' },
    { pic: 'insects and bugs/bee', caption: 'A bee has four wings.', text: ['Bees can fly far.', 'Their wings beat very fast.'], key: 'how bees fly' }] },
  { id: 'penguins', title: 'Penguins', pages: [
    { pic: 'animals/penguin', caption: 'Penguins are birds.', cap2: 'Wings for swimming', text: ['Penguins have wings.', 'But penguins cannot fly.'], key: 'penguins are birds that cannot fly' },
    { pic: 'animals/fish', caption: 'Penguins eat fish.', cap2: 'Time to dive', text: ['Penguins dive into the sea.', 'They catch fish with their beaks.'], key: 'what penguins eat' },
    { pic: 'winter/ice', caption: 'Many penguins live on the ice.', cap2: 'A cold, icy home', text: ['The ice is very cold.', 'Thick feathers keep penguins warm.'], key: 'where penguins live' }] },
];

/* ================================================================ G1-793 two stories / G1-794 two texts (RL.1.9, RI.1.9) */
// a statement and where it is true: 'a' (only the first), 'b' (only the second) or 'both'
const TWOSTORIES = [
  { id: 'park', a: { name: 'Pip', title: 'Pip the Pup', pic: 'animals/dog', text: ['Pip the pup went to the park.', 'He ran after a red ball.', 'The ball fell in the pond!', 'Pip swam out and got it.', 'Pip was wet, but he was glad.'] },
    b: { name: 'Kit', title: 'Kit the Cat', pic: 'animals/cat', text: ['Kit the cat went to the park.', 'She ran after a bug.', 'The bug flew up a tree, and Kit went up too.', 'Then Kit was stuck! Dad got her down.', 'Kit was glad.'] },
    s: [['went to the park.', 'both'], ['ran after a ball.', 'a'], ['ran after a bug.', 'b'], ['swam in the pond.', 'a'], ['got stuck in a tree.', 'b'], ['was glad at the end.', 'both'], ['got help from Dad.', 'b']] },
  { id: 'weather', a: { name: 'Ana', title: 'Ana’s Snow Day', pic: 'winter/snowman', text: ['Ana woke up and saw snow.', 'She put on her boots and her hat.', 'She made a big snowman with her brother.', 'Then they went inside for hot cocoa.'] },
    b: { name: 'Ben', title: 'Ben’s Rain Day', pic: 'weather/rainy', text: ['Ben woke up and saw rain.', 'He put on his boots and his raincoat.', 'He jumped in puddles with his sister.', 'Then they went inside for hot soup.'] },
    s: [['put on boots.', 'both'], ['made a snowman.', 'a'], ['jumped in puddles.', 'b'], ['played with a brother.', 'a'], ['played with a sister.', 'b'], ['went inside at the end.', 'both'], ['had hot soup.', 'b']] },
  { id: 'farm', a: { name: 'Gus', title: 'Gus Gets Out', pic: 'farm animals/goat', text: ['Gus the goat got out of his pen.', 'He walked to the farm pond and ate grass.', 'When it got dark, Gus was scared.', 'Farmer Jo found him and took him home.'] },
    b: { name: 'Meg', title: 'Meg Gets Out', pic: 'farm animals/hen', text: ['Meg the hen got out of her pen.', 'She walked into the barn.', 'She found some soft hay and took a nap.', 'When Meg woke up, she went back home.'] },
    s: [['got out of a pen.', 'both'], ['ate grass.', 'a'], ['took a nap.', 'b'], ['was scared in the dark.', 'a'], ['went into the barn.', 'b'], ['got back home.', 'both'], ['was found by Farmer Jo.', 'a']] },
];
// two texts about one animal: the first with a labeled picture, the second with a picture and a caption
const TWOTEXTS = [
  { id: 'frogs', topic: 'frogs', a: { title: 'Frogs', pic: 'pets/frog', labels: [['big eyes', 0.40, 0.14], ['long back legs', 0.80, 0.76]], text: ['A frog has big eyes.', 'It has long back legs for jumping.', 'Its skin is wet and smooth.'] },
    b: { title: 'Life at the Pond', pic: 'reptiles and Amphibians/frog', caption: 'A frog sits still and waits for a bug.', text: ['Frogs live near ponds.', 'They catch bugs to eat.', 'A frog uses its long back legs to jump far.'] },
    s: [['A frog has long back legs.', 'both'], ['A frog has smooth, wet skin.', 'a'], ['Frogs live near ponds.', 'b'], ['Frogs catch bugs to eat.', 'b'], ['A frog has big eyes.', 'a']] },
  { id: 'penguins', topic: 'penguins', a: { title: 'Penguins', pic: 'animals/penguin', labels: [['beak', 0.40, 0.31], ['wing', 0.77, 0.62]], text: ['A penguin is a bird, but it cannot fly.', 'It swims with its wings.', 'It catches fish with its beak.'] },
    b: { title: 'Penguins on the Ice', pic: 'winter/penguin', caption: 'Penguins slide on the ice.', text: ['Penguins live where it is cold and icy.', 'They slide on their bellies on the ice.', 'Penguins swim very well.'] },
    s: [['Penguins can swim.', 'both'], ['A penguin cannot fly.', 'a'], ['Penguins slide on their bellies.', 'b'], ['Penguins live where it is icy.', 'b'], ['A penguin catches fish with its beak.', 'a']] },
  { id: 'bees', topic: 'bees', a: { title: 'Bees', pic: 'insects and bugs/bee', labels: [['wings', 0.28, 0.20], ['stripes', 0.70, 0.62]], text: ['A bee has four wings.', 'It has black and yellow stripes.', 'A bee can sting.'] },
    b: { title: 'Bees at Work', pic: 'spring/bee', caption: 'A bee looks for flowers.', text: ['Bees fly from flower to flower.', 'They make honey in a hive.', 'A bee has black and yellow stripes.'] },
    s: [['A bee has black and yellow stripes.', 'both'], ['A bee has four wings.', 'a'], ['A bee can sting.', 'a'], ['Bees make honey.', 'b'], ['Bees fly from flower to flower.', 'b']] },
];

// level 3: two new, longer pairs (one shared event, two different endings), never on a level 1 or 2 page
const TWOSTORIES_L3 = [
  { id: 'garden', a: { name: 'Bun', title: 'Bun and the Carrot', pic: 'animals/rabbit', text: ['Bun the rabbit lived next to a big garden.', 'One day, he saw a fat carrot in it.', 'Bun dug a hole under the fence.', 'Then a dog came and barked at him!', 'Bun ran home fast, with no carrot.'] },
    b: { name: 'Sid', title: 'Sid and the Nut', pic: 'forest creatures/squirrel', text: ['Sid the squirrel lived in a tree by the garden.', 'One day, she saw a big nut by the fence.', 'Then a dog came and barked at her!', 'Sid ran up her tree with the nut.', 'She hid it in her nest for winter.'] },
    s: [['lived by a garden.', 'both'], ['ran from a barking dog.', 'both'], ['dug under the fence.', 'a'], ['wanted a carrot.', 'a'], ['went home with no food.', 'a'], ['found a nut.', 'b'], ['ran up a tree.', 'b'], ['hid food in a nest.', 'b']] },
  { id: 'pond', a: { name: 'Dot', title: 'Dot Looks for Her Friends', pic: 'animals/duck', text: ['Dot the duck swam in the pond.', 'She was looking for her friends.', 'She looked by the rocks. No friends!', 'Then she heard a quack by the big log.', 'Her friends were there! They all swam home.'] },
    b: { name: 'Hop', title: 'Hop Wants a Bug', pic: 'pets/frog', text: ['Hop the frog sat by the pond.', 'He was looking for a bug to eat.', 'He looked by the rocks. No bugs!', 'Then a fly landed on the big log.', 'Hop jumped at it, but the fly got away!'] },
    s: [['was at the pond.', 'both'], ['looked by the rocks.', 'both'], ['was looking for friends.', 'a'], ['heard a quack.', 'a'], ['swam home with friends.', 'a'], ['wanted a bug to eat.', 'b'], ['jumped at a fly.', 'b'], ['did not get what he wanted.', 'b']] },
];
const TWOTEXTS_L3 = [
  { id: 'owls', topic: 'owls', a: { title: 'Owls', pic: 'forest creatures/owl', labels: [['big eyes', 0.37, 0.25], ['wing', 0.80, 0.62]], text: ['An owl is a bird with big eyes.', 'It has wide wings and soft feathers.', 'An owl can turn its head to look behind it.', 'It has sharp claws for catching food.'] },
    b: { title: 'Owls at Night', pic: 'camping/owl', caption: 'An owl looks out with its big eyes.', text: ['Most owls sleep in the day.', 'At night, they wake up and hunt.', 'They catch mice and bugs to eat.', 'Owls can fly without a sound.'] },
    s: [['Owls catch food to eat.', 'both'], ['An owl has soft feathers.', 'a'], ['An owl can turn its head to look behind it.', 'a'], ['Most owls sleep in the day.', 'b'], ['Owls can fly without a sound.', 'b']] },
  { id: 'turtles', topic: 'turtles', a: { title: 'Turtles', pic: 'pets/turtle', labels: [['head', 0.15, 0.36], ['shell', 0.74, 0.40]], text: ['A turtle has a hard shell.', 'It can pull its head and legs inside.', 'The shell keeps it safe.', 'Turtles move very slowly on land.'] },
    b: { title: 'Sea Turtles', pic: 'ocean life/sea_turtle', caption: 'A sea turtle swims with its flippers.', text: ['Some turtles live in the sea.', 'They swim far in the warm water.', 'A sea turtle lays its eggs in the sand.', 'Like all turtles, it has a hard shell.'] },
    s: [['A turtle has a hard shell.', 'both'], ['A turtle can pull its head inside.', 'a'], ['Turtles move slowly on land.', 'a'], ['Some turtles live in the sea.', 'b'], ['A sea turtle lays its eggs in the sand.', 'b']] },
];

/* ================================================================ G1-795 clarifying questions (SL.1.1.c) */
// near: wrong questions on the same topic that do not clear up the trouble (levels 2-3)
const CLARIFY = [
  { id: 'drenched', heard: 'The pup was drenched after the rain.', trouble: 'You do not know what “drenched” means.', right: 'What does “drenched” mean?', wrong: ['Do you have a pup?', 'Can we go out to play?'], near: ['Did the pup go out in the rain?', 'Is the pup a boy or a girl?'] },
  { id: 'fast', heard: 'Hang your coat on the third hook by the door.', said: 'said very fast', trouble: 'Your teacher talked too fast. You did not hear where to put your coat.', right: 'Can you say that again, please?', wrong: ['Can we eat our lunch outside on the grass?', 'Can I sit by Sam?'], near: ['Can I take my coat out to recess?', 'Can I put my coat on the floor?'] },
  { id: 'she', heard: 'Lin and Rosa were at the pond. Then she ran to get help.', trouble: 'There are two girls. You do not know who ran.', right: 'Who ran to get help?', wrong: ['What color is the pond?', 'Can I get a drink?'], near: ['Why did they go to the pond?', 'Is the pond big?'] },
  { id: 'why', heard: 'The bear did not come out of its den all winter.', trouble: 'You do not know why the bear stayed in.', right: 'Why did the bear stay in its den?', wrong: ['Do you like bears?', 'Can I go to the library after lunch today?'], near: ['Where is the den of the bear?', 'What does the bear eat in the fall?'] },
  { id: 'gazebo', heard: 'The kids ate lunch in the gazebo.', trouble: 'You do not know what a gazebo is.', right: 'What is a gazebo?', wrong: ['What did the kids eat?', 'Is it my turn?'], near: ['What did the kids eat?', 'Who ate lunch with the kids?'] },
  { id: 'when', heard: 'Our class will go to the zoo soon.', trouble: 'You want to know what day the trip is.', right: 'What day will we go to the zoo?', wrong: ['Do zebras have stripes?', 'Can I have a snack?'], near: ['What animals will we see at the zoo?', 'How will we get to the zoo?'] },
];
// [what happens, the trouble, an example of a question that clears it up (the teacher's key)]
const CLARIFY_OWN = [['The story says, “The hen was frantic.”', 'You do not know what “frantic” means.', 'What does “frantic” mean?'], ['Your friend tells you very fast where to meet at recess.', 'You did not hear the place.', 'Where do we meet? Can you say that again, please?'],
  ['The teacher says, “He put it in the basket.”', 'You do not know what “it” is.', 'What did he put in the basket?']];

/* ================================================================ G1-796 listen for key details (SL.1.2) */
// the text the teacher reads (the child does not see it), the questions with three pictures (right first) and, where the
// picture's name is not the text's word, the word for the key; shown: the neutral title printed on the child's page (the
// real title can give an answer away)
const LISTEN = [
  { id: 'fire', title: 'At the Fire Station', shown: 'A Visit in Town', text: ['Firefighters work at the fire station.', 'When the bell rings, they put on their boots and coats.', 'They jump on the fire truck.', 'The truck has a long ladder.', 'At the fire, they spray water with a hose.', 'Then they go back to the station and wash the truck.'],
    qs: [['What do they put on their feet?', 'clothing/boots', ['beach/sandals', 'clothing/slippers']], ['What do they ride?', 'vehicles/fire_truck', ['vehicles/school_bus', 'vehicles/tractor']], ['What does the truck have?', 'tools/ladder', ['toys/slide', 'toys/swing']], ['What do they spray water with?', 'around the house/hose', ['around the house/broom', 'around the house/rake']]] },
  { id: 'apples', title: 'Apple Picking', shown: 'Our Class Trip', text: ['In the fall, our class went to an orchard.', 'We rode in a wagon to the apple trees.', 'We picked red apples and put them in a bag.', 'Then we each ate a donut.', 'We rode the school bus back to school.'],
    qs: [['Where did the class go?', 'miscellaneous/orchard', ['summer/beach', 'winter/igloo']], ['What did the class pick?', 'fruits/apple', ['fruits/strawberry', 'vegetables/carrot']], ['What did the class eat?', 'bakery/doughnut', ['At the Supermarket/pizza', 'summer/hot_dog'], 'donut'], ['How did the class get back to school?', 'vehicles/school_bus', ['vehicles/airplane', 'vehicles/boat']]] },
  { id: 'beach', title: 'A Day at the Beach', shown: 'A Hot Summer Day', text: ['We went to the beach on a hot day.', 'I built a sandcastle by the water.', 'My sister found a starfish.', 'We sat under a big umbrella and ate watermelon.', 'Then we jumped in the waves.'],
    qs: [['What did the child build by the water?', 'beach/sandcastle', ['winter/snowman', 'winter/igloo']], ['What did the sister find?', 'beach/starfish', ['beach/crab', 'beach/seashell']], ['What did the family eat?', 'fruits/watermelon', ['At the Supermarket/pizza', 'beach/ice_cream']], ['What did the family sit under?', 'beach/beach_umbrella', ['camping/tent', 'tree/oak']]] },
  { id: 'garden', title: 'Our Class Garden', shown: 'Our Class Project', text: ['Our class has a garden.', 'First, we dug the soil with a shovel.', 'Then we planted seeds in rows.', 'We gave the seeds water with a watering can.', 'A robin sat on the fence and watched us.', 'In June, we picked carrots!'],
    qs: [['What did the class dig with?', 'spring/shovel', ['around the house/spoon', 'around the house/fork']], ['What did the class water the seeds with?', 'spring/watering_can', ['around the house/broom', 'around the house/hammer']], ['Who watched the class?', 'birds 2/robin', ['animals/cat', 'farm animals/cow']], ['What did the class pick in June?', 'vegetables/carrot', ['fruits/apple', 'fruits/banana']]] },
];

/* ================================================================ G1-799 complete sentences (SL.1.6) */
const SENTENCES = {
  complete: ['The dog runs.', 'Mom made soup.', 'We play tag.', 'The bird sings.', 'Sam has a red hat.', 'The sun is hot.', 'My cat naps.', 'Dad reads to me.'],
  notComplete: ['The big red ball.', 'Ran to the park.', 'My mom and dad.', 'Jumps over the log.', 'In the box.', 'A little gray cat.', 'Under the bed.', 'Swims in the pond.'],
  // a fragment and the part that makes it a sentence (two parts that do not)
  fix: [{ s: ['', 'jumps over the log.'], right: 'The frog', wrong: ['Under the log', 'Very high'] }, { s: ['The big red ball', ''], right: 'rolls away.', wrong: ['and the bat.', 'in the box.'] },
    { s: ['My mom and dad', ''], right: 'went to the store.', wrong: ['and my sister.', 'at home.'] }, { s: ['', 'ran to the park.'], right: 'Ben', wrong: ['Fast and far', 'To the park'] },
    { s: ['A little gray cat', ''], right: 'sat on the mat.', wrong: ['and a dog.', 'on the mat.'] }, { s: ['', 'swims in the pond.'], right: 'The duck', wrong: ['In the pond', 'Wet and cold'] }],
  // level 3: longer subjects and predicates, none of them on a level 2 page
  fixL3: [{ s: ['My little brother', ''], right: 'ate his lunch.', wrong: ['and my sister.', 'at the park.'] }, { s: ['', 'played in the snow all day.'], right: 'The kids next door', wrong: ['In the cold snow', 'Very happy and wet'] },
    { s: ['The big brown dog', ''], right: 'dug a hole in the yard.', wrong: ['with a long tail.', 'in the back yard.'] }, { s: ['', 'flew over the tall trees.'], right: 'A red kite', wrong: ['Up and over', 'Over the hill'] }],
  pics: ['animals/dog', 'toys/kite', 'winter/snowman', 'beach/sandcastle', 'animals/cat', 'vehicles/fire_truck'],
};

/* ================================================================ G1-800 how-to (W.1.7) */
// page A: four numbered steps in the only order that works; page B: the same task told another way
const HOWTO = [
  { id: 'hands', title: 'How to Wash Your Hands', pic: 'around the house/faucet', a: ['Wet your hands with water.', 'Rub your hands with soap.', 'Rinse off the soap.', 'Dry your hands with a towel.'],
    b: ['First, turn on the water and wet your hands.', 'Next, rub soap on your hands while you sing a short song.', 'Then rinse your hands.', 'Last, dry them.'],
    d: [['Use soap.', 'both'], ['Sing a song while you rub.', 'b'], ['Use a towel.', 'a']] },
  { id: 'seed', title: 'How to Plant a Seed', pic: 'spring/watering_can', a: ['Fill a cup with soil.', 'Poke a hole with your finger.', 'Drop in a seed and cover it.', 'Give it a little water.'],
    b: ['First, put soil in a pot.', 'Next, push a seed into the soil.', 'Then water it.', 'Last, set the pot in a sunny window.'],
    d: [['Water the seed.', 'both'], ['Poke a hole with your finger.', 'a'], ['Set it in a sunny window.', 'b']] },
  { id: 'sandwich', title: 'How to Make a Cheese Sandwich', pic: 'At the Supermarket/cheese', a: ['Get two slices of bread.', 'Put a slice of cheese on one slice.', 'Put the other slice on top.', 'Cut it in half.'],
    b: ['First, get some bread.', 'Next, lay cheese on the bread.', 'Then add a lettuce leaf.', 'Last, put the top on and eat!'],
    d: [['Put cheese on the bread.', 'both'], ['Add lettuce.', 'b'], ['Cut it in half.', 'a']] },
];

module.exports = { KPARTS, REAL, NEWWORD_STORY, NEWWORD_FACT, WORDMEANING, COVERS, POINTS, KINDS_K, KINDS_G1, TALKRULES, TALKTOPICS, ASKHELP, RESEARCH, RESEARCH_G1, RESEARCH_OWN,
  LETTER_FAMILIES, NOUNS, AGREE, PREPS, PREPS_TIME, COMMAS, AFFIXES, REREAD, CONNECT, PICWORDS, KEYIDEA, TWOSTORIES, TWOTEXTS, TWOSTORIES_L3, TWOTEXTS_L3, CLARIFY, CLARIFY_OWN, LISTEN, SENTENCES, HOWTO };
