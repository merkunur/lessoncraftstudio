/**
 * tx4-k.js — Kindergarten of the English Texas batch TX4 (K-830 … K-848): reading, writing, speaking and listening
 * (ELAR TEKS 110.2). The teacher reads every text, card, question and option aloud; the child circles a picture, a face
 * or a word the teacher names, colors, draws or writes. Every text is original and written for the read-aloud.
 */
'use strict';
const DIR_PICS = ['animals/cat', 'animals/dog', 'animals/duck', 'animals/fish', 'animals/rabbit', 'animals/horse', 'fruits/apple', 'fruits/banana', 'vehicles/bus', 'vehicles/car', 'vehicles/boat', 'toys/ball', 'toys/kite', 'toys/balloon', 'toys/train', 'toys/teddy_bear'];

module.exports = {
  /* ---------------------------------------------------------------- k-talking-about-books */
  'K-830': {
    lines: 'ELAR.K.1.B restate and follow oral directions that involve a short, related sequence of actions.',
    teach: 'Read the directions of one row aloud from this page, slowly and once (say “First … Then …”). The children do each step on the row. Before the next row, ask one child to say the steps back. Do not show the script.',
    note: 'If a child is stuck, read the row again; the goal is to hold two or three steps in mind, not to race.',
    plan: { 1: ['dir:3'], 2: ['dir:4'], 3: ['dir:3', 'talk'] },
    dir: {
      pics: DIR_PICS,
      lead: 'Listen to your teacher. Do the steps on each row, in order.',
      lv: { 1: { steps: 2, acts: ['circle', 'under', 'cross', 'color'], pics: 3 }, 2: { steps: 3, acts: ['circle', 'under', 'cross', 'color'], pics: 3 }, 3: { steps: 3, acts: ['circle', 'under', 'cross', 'color'], pics: 3 } },
    },
    talk: { cards: [
      { title: 'Say it back: tell a partner the steps of row 1.', starters: ['First, I …', 'Next, I …', 'Last, I …'], accept: 'the three steps of row 1 said back in order, with First, Next and Last' },
      { title: 'Say it back: tell a partner the steps of row 2.', starters: ['First, I …', 'Next, I …', 'Last, I …'], accept: 'the three steps of row 2 said back in order, with First, Next and Last' },
    ] },
  },

  'K-831': {
    lines: 'ELAR.K.5.A establish purpose for reading assigned and self-selected texts with adult assistance; ELAR.K.9.A discuss with adult assistance the author’s purpose for writing text.',
    teach: 'Hold up a real book first: “Why will we read this book? To enjoy a story, to learn facts, or to find out how to do something?” Then read each book title on the page aloud and let the children circle the reason you name.',
    plan: { 1: ['learn', 'choose:4'], 2: ['choose:3', 'choose2:3'], 3: ['choose:2', 'choose2:3', 'draw'] },
    learn: { title: 'Why do we read a book?', pic: 'classroom/book', lines: ['A storybook: we read it for a story.', 'A fact book: we read it for facts.', 'A how-to book: we read it to learn how to do something.'] },
    choose: {
      lead: 'Listen to the title. Why do we read this book: for a story, for facts, or to learn how? Circle.',
      items: [
        { s: 'Max and the Big Red Kite', pic: 'toys/kite', right: 'for a story', wrong: ['for facts', 'to learn how'] },
        { s: 'The Duck Who Lost Her Hat', pic: 'animals/duck', right: 'for a story', wrong: ['for facts', 'to learn how'] },
        { s: 'Little Fox Finds a Friend', pic: 'animals/fox', right: 'for a story', wrong: ['for facts', 'to learn how'] },
        { s: 'All About Frogs', pic: 'reptiles and Amphibians/frog', right: 'for facts', wrong: ['for a story', 'to learn how'] },
        { s: 'Bees Make Honey', pic: 'insects and bugs/bee', right: 'for facts', wrong: ['for a story', 'to learn how'] },
        { s: 'Whales: The Biggest Animals', pic: 'animals/whale', right: 'for facts', wrong: ['for a story', 'to learn how'] },
        { s: 'How to Make a Paper Airplane', pic: 'Things That Fly/paper_airplane', right: 'to learn how', wrong: ['for a story', 'for facts'] },
        { s: 'How to Build a Sandcastle', pic: 'beach/sandcastle', right: 'to learn how', wrong: ['for a story', 'for facts'] },
        { s: 'How to Draw a Cat', pic: 'classroom/crayon', right: 'to learn how', wrong: ['for a story', 'for facts'] },
      ],
    },
    choose2: {
      lead: 'Why did the author write this book: to tell a story, to teach facts, or to make us laugh? Circle.',
      items: [
        { s: 'Pig Goes to the Beach', pic: 'farm animals/pig', right: 'tell a story', wrong: ['teach facts', 'make us laugh'] },
        { s: 'A Bus Ride with Grandpa', pic: 'vehicles/bus', right: 'tell a story', wrong: ['teach facts', 'make us laugh'] },
        { s: 'The Teddy Bear Who Could Not Sleep', pic: 'toys/teddy_bear', right: 'tell a story', wrong: ['teach facts', 'make us laugh'] },
        { s: 'Our Sun Is a Star', pic: 'space/sun', right: 'teach facts', wrong: ['tell a story', 'make us laugh'] },
        { s: 'Apples Grow on Trees', pic: 'fruits/apple', right: 'teach facts', wrong: ['tell a story', 'make us laugh'] },
        { s: 'What Penguins Eat', pic: 'animals/penguin', right: 'teach facts', wrong: ['tell a story', 'make us laugh'] },
        { s: '50 Silly Cat Jokes', pic: 'animals/cat', right: 'make us laugh', wrong: ['tell a story', 'teach facts'] },
        { s: 'Knock-Knock! Funny Animal Riddles', pic: 'zoo animals/monkey', right: 'make us laugh', wrong: ['tell a story', 'teach facts'] },
        { s: 'The Silliest Jokes About Dogs', pic: 'animals/dog', right: 'make us laugh', wrong: ['tell a story', 'teach facts'] },
      ],
    },
    draw: { frames: [
      { h: 110, prompt: 'Draw a book you want to read. Tell your teacher why you want to read it.', accept: 'any book the child chooses, with a reason: to enjoy a story, to learn facts, or to find out how' },
      { h: 110, prompt: 'Draw a book from our class library you would choose. Why would you read it? Tell a partner.', accept: 'any book the child chooses, with a reason: to enjoy a story, to learn facts, or to find out how' },
    ] },
  },

  'K-832': {
    lines: 'ELAR.K.6.A describe personal connections to a variety of sources.',
    teach: 'Read the story aloud. Say your own connection first: “This story reminds me of the day I …”. Then read each answer aloud; a connection links the story to the child’s OWN life. After the page, let partners tell their connection.',
    plan: { 1: ['text:1', 'draw'], 2: ['text:2', 'draw'], 3: ['text:2', 'tw'] },
    text: {
      boxes: true,
      lead: 'Listen. Which one is a connection to your own life? Your teacher reads each answer. Check the right one.',
      texts: [
        { title: 'Mia’s Kite', pic: 'toys/kite', lines: ['Mia took her red kite to the park.', 'The wind pulled the kite up, up, up!', 'Then the string slipped out of her hand.', 'The kite flew away over the trees.', 'Mia was sad. Dad gave her a big hug.'],
          qs: [
            { s: 'Which one is a connection?', right: 'I lost my ball at the park too.', wrong: ['Mia’s kite is red.', 'I like to eat green grapes for lunch.'], ev: '*' },
            { s: 'Which one tells how the story is like your life?', right: 'My dad hugs me when I am sad.', wrong: ['The kite flew over the trees.', 'I have a pet fish named Bubbles.'], ev: '*' },
          ],
          w: { draw: true, h: 120, prompt: 'Draw what this story reminds you of. Write a word for it. Tell: “This reminds me of … because …”', rows: 1, accept: 'a word (or its first sounds) and a drawing of something from the child’s own life that is like the story (losing a toy, a windy day, a hug), told with “This reminds me of … because …”' } },
        { title: 'The New Puppy', pic: 'animals/dog', lines: ['Sam got a new puppy.', 'The puppy chewed his shoe.', 'It licked his face and wagged its tail.', 'Sam named the puppy Bean.', 'At night, Bean slept next to Sam’s bed.'],
          qs: [
            { s: 'Which one is a connection?', right: 'My cat sleeps by my bed too.', wrong: ['The puppy’s name is Bean.', 'I like to paint with blue paint.'], ev: '*' },
            { s: 'Which one tells how the story is like your life?', right: 'My baby brother chews my things.', wrong: ['The puppy licked Sam’s face.', 'I can count all the way to twenty.'], ev: '*' },
          ],
          w: { draw: true, h: 120, prompt: 'Draw what this story reminds you of. Write a word for it. Tell: “This reminds me of … because …”', rows: 1, accept: 'a word (or its first sounds) and a drawing of something from the child’s own life that is like the story (a pet, a new animal, a thing that got chewed), told with “This reminds me of … because …”' } },
        { title: 'Rain Day', pic: 'weather/umbrella', lines: ['It rained and rained.', 'Leo could not play outside.', 'He made a fort with a blanket and two chairs.', 'He read books in his fort with a flashlight.', '“This is the best rain day!” said Leo.'],
          qs: [
            { s: 'Which one is a connection?', right: 'I made a fort with my sister.', wrong: ['Leo read books in his fort.', 'My favorite color is bright blue.'], ev: '*' },
            { s: 'Which one tells how the story is like your life?', right: 'I stay inside when it rains.', wrong: ['Leo used two chairs.', 'My favorite food is cheese pizza.'], ev: '*' },
          ],
          w: { draw: true, h: 120, prompt: 'Draw what this story reminds you of. Write a word for it. Tell: “This reminds me of … because …”', rows: 1, accept: 'a word (or its first sounds) and a drawing of something from the child’s own life that is like the story (a rainy day, a fort, reading with a light), told with “This reminds me of … because …”' } },
        { title: 'The Big Bus', pic: 'vehicles/bus', lines: ['Today was Ana’s first day on the school bus.', 'She held Mom’s hand at the bus stop.', 'The bus was big and yellow.', 'A girl named Rosa waved at Ana.', 'Ana sat next to Rosa, and they talked all the way to school.'],
          qs: [
            { s: 'Which one is a connection?', right: 'I was scared on my first day of school too.', wrong: ['The bus was big and yellow.', 'I have two red socks and a blue hat at home.'], ev: '*' },
            { s: 'Which one tells how the story is like your life?', right: 'I met a new friend at school.', wrong: ['Rosa waved at Ana.', 'I like to eat red apples for a snack.'], ev: '*' },
          ],
          w: { draw: true, h: 120, prompt: 'Draw what this story reminds you of. Write a word for it. Tell: “This reminds me of … because …”', rows: 1, accept: 'a word (or its first sounds) and a drawing of something from the child’s own life that is like the story (a first day, a bus ride, a new friend), told with “This reminds me of … because …”' } },
      ],
    },
    draw: { frames: [
      { prompt: 'Draw something in your life this story reminds you of. Tell a partner about it.', accept: 'a drawing of a real moment from the child’s own life that is like the story, told to a partner' },
      { prompt: 'Draw a time when you felt like the child in the story. Tell a partner.', accept: 'a drawing of a real moment when the child felt like the story’s character, told to a partner' },
    ] },
  },

  'K-833': {
    lines: 'ELAR.K.8.A demonstrate knowledge of distinguishing characteristics of well-known children’s literature such as folktales, fables, fairy tales, and nursery rhymes.',
    teach: 'Read the box. Then read each beginning aloud and ask: “Is it a fairy tale, a fable or a nursery rhyme? What clue tells you?” Point out the clue words: once upon a time, magic, a castle; talking animals and a lesson; short lines that rhyme.',
    plan: { 1: ['learn', 'choose:4'], 2: ['choose:3', 'choose2:3'], 3: ['choose:3', 'choose2:2', 'draw'] },
    learn: { title: 'Three kinds of stories', pic: 'accessories/crown', lines: ['A fairy tale: “Once upon a time,” magic, a castle, a king or a fairy.', 'A fable: animals that talk and a lesson at the end.', 'A nursery rhyme: short lines that rhyme. We can clap and sing it.'] },
    choose: {
      lead: 'Listen to the beginning. What kind is it? Circle.',
      items: [
        ['Once upon a time, a kind girl found a magic shoe that could fly.', 'fairy tale', 'fable', 'nursery rhyme'],
        ['Long ago, a sleepy king lived in a castle with a magic mirror.', 'fairy tale', 'fable', 'nursery rhyme'],
        ['Once upon a time, a fairy gave a poor boy three wishes.', 'fairy tale', 'fable', 'nursery rhyme'],
        ['A proud crow said, “I need no help!” She dropped her nut in the river. The lesson: it is good to ask for help.', 'fable', 'fairy tale', 'nursery rhyme'],
        ['A little ant shared her seeds with a hungry bird. Later, the bird helped the ant. The lesson: be kind to others.', 'fable', 'fairy tale', 'nursery rhyme'],
        ['A greedy goat ate all the grass and left none for his friends. The lesson: share what you have.', 'fable', 'fairy tale', 'nursery rhyme'],
        ['Hop, little bunny, hop to the tree, one for you and one for me!', 'nursery rhyme', 'fairy tale', 'fable'],
        ['Rain on the roof, rain on the street, rain on my boots and rain on my feet!', 'nursery rhyme', 'fairy tale', 'fable'],
        ['Little red hen, where have you been? Up on the hill and down again!', 'nursery rhyme', 'fairy tale', 'fable'],
      ],
    },
    choose2: {
      lead: 'What do you know about each kind? Circle.',
      items: [
        ['Which kind often starts with “Once upon a time” and has magic?', 'fairy tale', 'fable', 'nursery rhyme'],
        ['In which kind might you meet a king, a fairy or a dragon?', 'fairy tale', 'fable', 'nursery rhyme'],
        ['Which kind has animals that talk and ends with a lesson?', 'fable', 'fairy tale', 'nursery rhyme'],
        ['Which kind ends with “The lesson is …”?', 'fable', 'fairy tale', 'nursery rhyme'],
        ['Which kind is short, and we can clap and sing it?', 'nursery rhyme', 'fairy tale', 'fable'],
        ['Which kind has lines that rhyme, like “bee” and “tree”?', 'nursery rhyme', 'fairy tale', 'fable'],
      ],
    },
    draw: { frames: [
      { prompt: 'Draw something you might find in a fairy tale.', accept: 'a fairy-tale thing: a castle, a king or queen, a fairy, a dragon, a magic wand or something magic' },
      { prompt: 'Draw two animals from a fable. Tell the lesson they learn.', accept: 'two animals and a lesson told aloud (for example: be kind, share, ask for help)' },
    ] },
  },

  'K-834': {
    lines: 'ELAR.K.8.B discuss rhyme and rhythm in nursery rhymes and a variety of poems.',
    teach: 'Read the rhyme aloud twice. The second time, clap the beat with the children. Ask: “Which words sound the same at the end?” Then read each question and option aloud.',
    plan: { 1: ['text:2', 'pick:2'], 2: ['text:3', 'pick:2'], 3: ['text:3', 'talk'] },
    text: {
      lead: 'Listen. Which word rhymes? Your teacher reads each answer. Circle the right one.',
      texts: [
        { title: 'Little Frog', pic: 'reptiles and Amphibians/frog', poem: ['Little frog, little frog,', 'jump up on the log.', 'Hop in the pond,', 'then hop in the fog!'],
          qs: [
            { s: 'Which word rhymes with “frog”?', right: 'log', wrong: ['pond', 'jump'], ev: 'log' },
            { s: 'Which word rhymes with “log”?', right: 'fog', wrong: ['hop', 'little'], ev: 'fog' },
            { s: 'Listen: “The cat has a hat.” Which two words rhyme?', right: 'cat, hat', wrong: ['cat, has', 'has, hat'], ev: '*' },
          ] },
        { title: 'Rain', pic: 'weather/umbrella', poem: ['Rain on the roof,', 'rain on the street,', 'rain on my boots,', 'and rain on my feet!'],
          qs: [
            { s: 'Which word rhymes with “street”?', right: 'feet', wrong: ['roof', 'boots'], ev: 'feet' },
            { s: 'Which word rhymes with “feet”?', right: 'street', wrong: ['rain', 'my'], ev: 'street' },
            { s: 'Listen: “The frog sat on a log.” Which two words rhyme?', right: 'frog, log', wrong: ['frog, sat', 'sat, on'], ev: '*' },
          ] },
        { title: 'Bunny', pic: 'animals/rabbit', poem: ['Hop, little bunny,', 'hop to the tree.', 'One for you', 'and one for me!'],
          qs: [
            { s: 'Which word rhymes with “tree”?', right: 'me', wrong: ['you', 'hop'], ev: 'me' },
            { s: 'Which word rhymes with “me”?', right: 'tree', wrong: ['one', 'bunny'], ev: 'tree' },
            { s: 'Listen: “The bug is on the rug.” Which two words rhyme?', right: 'bug, rug', wrong: ['bug, on', 'is, rug'], ev: '*' },
          ] },
        { title: 'My Cat', pic: 'animals/cat', poem: ['My cat sat', 'on a big red hat.', 'She sat and sat', 'till the hat was flat!'],
          qs: [
            { s: 'Which word rhymes with “cat”?', right: 'hat', wrong: ['big', 'red'], ev: 'hat' },
            { s: 'Which word rhymes with “sat”?', right: 'flat', wrong: ['on', 'till'], ev: 'flat' },
            { s: 'Listen: “The bee is in the tree.” Which two words rhyme?', right: 'bee, tree', wrong: ['bee, is', 'in, tree'], ev: '*' },
          ] },
      ],
    },
    pick: {
      lead: 'Listen. Which picture rhymes? Circle it.',
      items: [
        { q: 'Which picture rhymes with “cat”?', right: 'accessories/hat', wrong: ['animals/dog', 'space/sun'], g: 'at' },
        { q: 'Which picture rhymes with “dog”?', right: 'pets/frog', wrong: ['animals/cat', 'toys/ball'], g: 'og' },
        { q: 'Which picture rhymes with “goat”?', right: 'vehicles/boat', wrong: ['animals/horse', 'fruits/apple'], g: 'oat' },
        { q: 'Which picture rhymes with “cake”?', right: 'zoo animals/snake', wrong: ['bakery/cupcake', 'animals/fish'], g: 'ake' },
        { q: 'Which picture rhymes with “moon”?', right: 'kitchen tools/spoon', wrong: ['shapes/star', 'kitchen tools/cup'], g: 'oon' },
        { q: 'Which picture rhymes with “star”?', right: 'vehicles/car', wrong: ['space/moon', 'vehicles/bus'], g: 'ar' },
        { q: 'Which picture rhymes with “bear”?', right: 'furniture/chair', wrong: ['furniture/bed', 'animals/fox'], g: 'air' },
        { q: 'Which picture rhymes with “mouse”?', right: 'miscellaneous/house', wrong: ['farm animals/hen', 'toys/train'], g: 'ouse' },
        { q: 'Which picture rhymes with “bed”?', right: 'winter/sled', wrong: ['furniture/chair', 'toys/kite'], g: 'ed' },
        { q: 'Which picture rhymes with “pen”?', right: 'farm animals/hen', wrong: ['classroom/pencil', 'animals/duck'], g: 'en' },
        { q: 'Which picture rhymes with “clock”?', right: 'accessories/sock', wrong: ['around the house/key', 'accessories/hat'], g: 'ock' },
        { q: 'Which picture rhymes with “pan”?', right: 'around the house/fan', wrong: ['kitchen tools/pot', 'kitchen tools/spoon'], g: 'an' },
      ],
    },
    talk: { cards: [
      { title: 'Clap and say it with a partner.', starters: ['Say the rhyme together and clap the beat.', 'Make a new line: “Hop, little ___, hop to the ___!”'], accept: 'the rhyme said with a steady clap; any two rhyming words in the new line (for example: cat, hat)' },
      { title: 'Clap and say it with a partner.', starters: ['Say the rhyme together and clap the beat.', 'Name two more words that rhyme with “cat.”'], accept: 'the rhyme said with a steady clap; any words that rhyme with cat (hat, bat, mat, sat, rat, fat, pat)' },
    ] },
  },

  /* ---------------------------------------------------------------- k-hearing-sounds-in-words */
  'K-835': {
    lines: 'ELAR.K.2.A.iii identifying the individual words in a spoken sentence.',
    teach: 'Read each sentence aloud slowly, then again with a clap for each word. The children color one box for each word and circle how many words. Then say the words one by one together.',
    plan: { 1: ['learn', 'count:4'], 2: ['count:5'], 3: ['count:6'] },
    learn: { title: 'A sentence is made of words', lines: ['We say a little space between words.', 'Clap once for each word: “I — like — cats.”', 'That sentence has 3 words.'] },
    count: {
      lv: { 1: [3, 4], 2: [4, 5], 3: [4, 6] },
      items: ['I see a bird.', 'We like to run.', 'The cat is big.', 'I can jump.', 'Look at me.', 'The sun is hot.', 'My dog can swim.', 'We play in the sand.', 'I have a red ball.', 'The fish can swim fast.', 'Mom reads me a book.', 'The duck is in the pond.', 'I like to eat apples.', 'We go to the park today.', 'My friend has a new kite.', 'The bus is big and yellow.', 'Dad and I made a cake.', 'It is cold.', 'Frogs can hop.', 'I can see the moon.', 'We sing a song.', 'The baby is asleep.'],
    },
  },

  'K-836': {
    lines: 'ELAR.K.2.A.v blending syllables to form multisyllabic words; ELAR.K.2.A.ix manipulating syllables within a multisyllabic word.',
    teach: 'Say each word in parts with a short pause (“pen … cil”), or say the word and the part to take away or swap. The children say the new word, then circle its picture. Clap the parts together.',
    plan: { 1: ['pick:4'], 2: ['pick:2', 'pick2:3'], 3: ['pick:1', 'pick2:2', 'pick3:2'] },
    pick: {
      lead: 'Listen to the parts. Put them together. Circle the picture.',
      items: [
        { q: 'Listen: “pen … cil.”', right: 'classroom/pencil', wrong: ['animals/penguin', 'fruits/lemon'], g: 'pen' },
        { q: 'Listen: “rab … bit.”', right: 'animals/rabbit', wrong: ['toys/robot', 'animals/turtle'] },
        { q: 'Listen: “ba … na … na.”', right: 'fruits/banana', wrong: ['animals/zebra', 'vegetables/pumpkin'] },
        { q: 'Listen: “tur … tle.”', right: 'animals/turtle', wrong: ['animals/tiger', 'toys/teddy_bear'] },
        { q: 'Listen: “ti … ger.”', right: 'animals/tiger', wrong: ['animals/turtle', 'zoo animals/monkey'] },
        { q: 'Listen: “pump … kin.”', right: 'vegetables/pumpkin', wrong: ['At the Supermarket/popcorn', 'classroom/pencil'] },
        { q: 'Listen: “mon … key.”', right: 'zoo animals/monkey', wrong: ['animals/elephant', 'fruits/lemon'] },
        { q: 'Listen: “el … e … phant.”', right: 'animals/elephant', wrong: ['vehicles/helicopter', 'zoo animals/kangaroo'] },
        { q: 'Listen: “but … ter … fly.”', right: 'insects and bugs/butterfly', wrong: ['insects and bugs/dragonfly', 'insects and bugs/spider'] },
        { q: 'Listen: “ro … bot.”', right: 'toys/robot', wrong: ['animals/rabbit', 'toys/dinosaur'] },
        { q: 'Listen: “car … rot.”', right: 'vegetables/carrot', wrong: ['vehicles/car', 'fruits/banana'] },
        { q: 'Listen: “pen … guin.”', right: 'animals/penguin', wrong: ['classroom/pencil', 'animals/elephant'], g: 'pen' },
        { q: 'Listen: “kan … ga … roo.”', right: 'zoo animals/kangaroo', wrong: ['animals/elephant', 'vehicles/helicopter'] },
        { q: 'Listen: “di … no … saur.”', right: 'toys/dinosaur', wrong: ['toys/robot', 'zoo animals/kangaroo'] },
      ],
    },
    pick2: {
      lead: 'Take one part away. What is left? Circle the picture.',
      items: [
        { q: 'Say “cupcake” without “cup.”', right: 'bakery/cake', wrong: ['kitchen tools/cup', 'toys/ball'], g: 'cake' },
        { q: 'Say “football” without “foot.”', right: 'toys/ball', wrong: ['toys/kite', 'animals/fish'] },
        { q: 'Say “starfish” without “star.”', right: 'animals/fish', wrong: ['shapes/star', 'animals/duck'], g: 'fish' },
        { q: 'Say “sunflower” without “sun.”', right: 'spring/flower', wrong: ['space/sun', 'vehicles/boat'] },
        { q: 'Say “popcorn” without “pop.”', right: 'vegetables/corn', wrong: ['At the Supermarket/popcorn', 'fruits/apple'] },
        { q: 'Say “doghouse” without “dog.”', right: 'miscellaneous/house', wrong: ['animals/dog', 'vehicles/car'] },
        { q: 'Say “toothbrush” without “tooth.”', right: 'around the house/brush', wrong: ['classroom/pencil', 'kitchen tools/spoon'] },
        { q: 'Say “firetruck” without “fire.”', right: 'vehicles/truck', wrong: ['vehicles/bus', 'toys/train'] },
        { q: 'Say “sailboat” without “sail.”', right: 'vehicles/boat', wrong: ['vehicles/car', 'toys/kite'] },
        { q: 'Say “raincoat” without “rain.”', right: 'clothing/coat', wrong: ['weather/umbrella', 'accessories/hat'] },
        { q: 'Say “teapot” without “tea.”', right: 'around the house/pot', wrong: ['kitchen tools/cup', 'kitchen tools/pan'] },
      ],
    },
    pick3: {
      lead: 'Swap one part for a new part. Circle the picture of the new word.',
      items: [
        { q: 'Say “cupcake.” Change “cup” to “pan.”', right: 'breakfast/pancake', wrong: ['bakery/cupcake', 'kitchen tools/pan'], g: 'cake' },
        { q: 'Say “starfish.” Change “star” to “jelly.”', right: 'beach/jellyfish', wrong: ['beach/starfish', 'animals/fish'], g: 'fish' },
        { q: 'Say “doghouse.” Change “dog” to “bird.”', right: 'spring/birdhouse', wrong: ['miscellaneous/house', 'animals/dog'] },
        { q: 'Say “firetruck.” Change “fire” to “dump.”', right: 'vehicles/dump_truck', wrong: ['vehicles/truck', 'vehicles/bus'] },
        { q: 'Say “cupcake.” Change “cup” to “cheese.”', right: 'bakery/cheesecake', wrong: ['bakery/cupcake', 'kitchen tools/cup'], g: 'cake' },
        { q: 'Say “butterfly.” Change “butter” to “dragon.”', right: 'insects and bugs/dragonfly', wrong: ['insects and bugs/butterfly', 'insects and bugs/ladybug'] },
        { q: 'Say “jellyfish.” Change “jelly” to “star.”', right: 'beach/starfish', wrong: ['beach/jellyfish', 'shapes/star'], g: 'fish' },
      ],
    },
  },

  /* ---------------------------------------------------------------- k-first-words-to-read */
  'K-837': {
    lines: 'ELAR.K.2.C.iii spelling high-frequency words from a research-based list.',
    teach: 'Read, cover, write, check: the child reads the word aloud, covers it with a hand or a strip of paper, writes it from memory, then uncovers it and checks each letter. On level 3 you say each word and a sentence with it; the children write it, then check with you.',
    plan: { 1: ['spell:4'], 2: ['spell:5'], 3: ['spell:6'] },
    spell: {
      leads: { 1: 'Read the word. Cover it. Write it. Check it.', 2: 'Read the word. Cover it. Write it. Check it.', 3: 'Listen to your teacher. Write each word. Then check it.' },
      lv: { 1: { rcwc: 1 }, 2: { rcwc: 1 }, 3: { say: 1 } },
      items: [
        { w: 'the', clue: 'I see ___ cat.' }, { w: 'and', clue: 'Mom ___ Dad like to cook.' }, { w: 'can', clue: 'I ___ jump.' }, { w: 'see', clue: 'I ___ a bird.' },
        { w: 'we', clue: '___ like to play.' }, { w: 'my', clue: 'This is ___ hat.' }, { w: 'like', clue: 'I ___ apples.' }, { w: 'go', clue: 'We ___ to school.' },
        { w: 'me', clue: 'Look at ___.' }, { w: 'he', clue: '___ is my friend.' }, { w: 'she', clue: '___ can run.' }, { w: 'look', clue: '___ at the dog.' },
        { w: 'up', clue: 'The kite went ___.' }, { w: 'is', clue: 'The sun ___ hot.' }, { w: 'in', clue: 'The fish is ___ the pond.' }, { w: 'it', clue: 'I like ___.' },
        { w: 'you', clue: 'I see ___.' }, { w: 'to', clue: 'We go ___ the park.' }, { w: 'at', clue: 'Look ___ me.' }, { w: 'on', clue: 'The cat is ___ the bed.' },
        { w: 'no', clue: 'I said ___.' }, { w: 'am', clue: 'I ___ five.' }, { w: 'here', clue: 'Come ___.' }, { w: 'said', clue: 'Mom ___ yes.' },
      ],
    },
  },

  'K-838': {
    lines: 'ELAR.K.3.A use a resource such as a picture dictionary or digital resource to find words.',
    teach: 'Show the class picture dictionary first: the words are in ABC order, and each letter has its own page. Say the name of each picture on the page. The child says the first sound, finds that letter page, and circles the letter or copies the word.',
    plan: { 1: ['learn', 'dict'], 2: ['dict'], 3: ['dict', 'draw'] },
    learn: { title: 'How to use a picture dictionary', pic: 'classroom/book', lines: ['Say the word. Listen to its first sound.', 'Find the page with that letter. The pages are in ABC order.', 'Look at the pictures and words on that page.'] },
    draw: { frames: [
      { h: 110, prompt: 'Make a page for our class dictionary. Write a letter. Draw two things that start with it.', accept: 'one letter and two drawings of things that start with its sound (for example: m, moon and mop)' },
      { h: 110, prompt: 'Make a page for your own dictionary. Write the first letter of your name. Draw two things that start with it.', accept: 'the first letter of the child’s name and two drawings of things that start with its sound' },
    ] },
    dict: {
      // no k page: “c” and “k” start with the same sound, so a picture could belong on either page
      lv: { 1: { letters: 4, ask: 3, copy: 0 }, 2: { letters: 4, ask: 2, copy: 2 }, 3: { letters: 5, ask: 1, copy: 2 } },
      pages: {
        b: [['ball', 'toys/ball'], ['bus', 'vehicles/bus'], ['bee', 'insects and bugs/bee'], ['bed', 'furniture/bed'], ['boat', 'vehicles/boat']],
        c: [['cat', 'animals/cat'], ['car', 'vehicles/car'], ['cake', 'bakery/cake'], ['cup', 'kitchen tools/cup'], ['coat', 'clothing/coat']],
        d: [['dog', 'animals/dog'], ['duck', 'animals/duck'], ['drum', 'music/drum'], ['desk', 'classroom/desk']],
        f: [['fish', 'animals/fish'], ['fox', 'animals/fox'], ['fan', 'around the house/fan'], ['frog', 'pets/frog']],
        h: [['hat', 'accessories/hat'], ['hen', 'farm animals/hen'], ['horse', 'animals/horse']],
        m: [['moon', 'space/moon'], ['mouse', 'farm animals/mouse'], ['map', 'classroom/map'], ['monkey', 'zoo animals/monkey']],
        p: [['pig', 'farm animals/pig'], ['pen', 'classroom/pen'], ['pan', 'kitchen tools/pan'], ['pot', 'around the house/pot']],
        s: [['sun', 'space/sun'], ['sock', 'accessories/sock'], ['star', 'shapes/star'], ['sled', 'winter/sled'], ['spoon', 'kitchen tools/spoon']],
        t: [['train', 'toys/train'], ['truck', 'vehicles/truck'], ['tiger', 'animals/tiger'], ['tent', 'camping/tent']],
      },
    },
  },

  /* ---------------------------------------------------------------- k-reading-stories */
  'K-839': {
    lines: 'ELAR.K.5.C make and confirm predictions using text features and structures with adult assistance; ELAR.K.5.F make inferences and use evidence to support understanding with adult assistance.',
    teach: 'Before you read: show the title and the picture and ask, “What do you think will happen?” The children draw a guess. Read the story aloud. Then ask: “Was your guess right?” and read each question. For “How do you know?” the child points to the clue in the story.',
    plan: { 1: ['pre', 'text:2'], 2: ['pre', 'text:2', 'talk'], 3: ['pre', 'text:3'] },
    text: {
      lead: 'Listen to each question. Your teacher reads each answer. Circle the right one.',
      texts: [
        { title: 'The Snow Day', pic: 'winter/snowman', lines: ['Mia looked out the window. The yard was all white!', 'She put on her coat, her hat and her mittens.', 'Mia rolled a big ball and then a small ball.', 'She put a hat on top and gave it a carrot nose.', 'Mia smiled and waved at her new friend.'],
          pre: { h: 80, prompt: 'Look at the title and the picture. What will happen? Draw your guess.', accept: 'any guess drawn from the title and the picture (for example: a child plays in the snow, makes a snowman)' },
          qs: [
            { s: 'How do you know Mia is happy?', right: 'She smiled.', wrong: ['The yard was white.', 'She made a ball.'], ev: 'Mia smiled', must: true, lv: [3] },
            { s: 'What did Mia make?', right: 'a snowman', wrong: ['a sandcastle', 'a kite'], ev: 'gave it a carrot nose' },
            { s: 'How does the yard look?', right: 'white with snow', wrong: ['green with grass', 'wet with rain'], ev: 'The yard was all white!' },
            { s: 'Who is Mia’s “new friend”?', right: 'the snowman', wrong: ['a dog', 'her mom'], ev: 'waved at her new friend' },
            { s: 'How does Mia feel at the end?', right: 'happy', wrong: ['sad', 'scared'], ev: 'Mia smiled', lv: [1, 2] },
          ] },
        { title: 'Where Is Max?', pic: 'animals/dog', lines: ['Ben could not find his dog, Max.', 'He looked under the bed. No Max.', 'He looked in the yard. No Max.', 'Then Ben heard a little “woof” in the kitchen.', 'Max was sitting by his bowl, wagging his tail.'],
          pre: { h: 80, prompt: 'Look at the title and the picture. What will happen? Draw your guess.', accept: 'any guess drawn from the title and the picture (for example: a boy looks for his dog and finds it)' },
          qs: [
            { s: 'Which clue tells you Max wanted food?', right: 'his bowl', wrong: ['his tail', 'the bed'], ev: 'by his bowl', must: true, lv: [3] },
            { s: 'Where was Max?', right: 'in the kitchen', wrong: ['under the bed', 'in the yard'], ev: 'in the kitchen' },
            { s: 'How did Ben find Max?', right: 'He heard a “woof.”', wrong: ['He saw his tail.', 'Mom told him.'], ev: 'heard a little “woof”' },
            { s: 'What did Max want?', right: 'food', wrong: ['a bath', 'a walk in the rain'], ev: 'sitting by his bowl', lv: [1, 2] },
            { s: 'How does Max feel at the end?', right: 'happy', wrong: ['angry', 'sleepy'], ev: 'wagging his tail' },
          ] },
        { title: 'The Lost Mitten', pic: 'winter/sled', lines: ['Tom went down the hill on his sled. Zoom!', 'At the bottom, he had only one mitten.', 'His hand was red and cold.', 'Tom walked back up the hill and looked in the snow.', 'There it was! Tom put on his mitten and rode down again.'],
          pre: { h: 80, prompt: 'Look at the title and the picture. What will happen? Draw your guess.', accept: 'any guess drawn from the title and the picture (for example: a child sleds and loses a mitten)' },
          qs: [
            { s: 'Which words tell you Tom’s hand was cold?', right: 'red and cold', wrong: ['on his sled', 'down the hill'], ev: 'red and cold', must: true, lv: [3] },
            { s: 'Where did Tom lose his mitten?', right: 'on the hill', wrong: ['at school', 'in his bed'], ev: 'looked in the snow' },
            { s: 'How did Tom’s hand feel?', right: 'cold', wrong: ['hot', 'wet with paint'], ev: 'red and cold', lv: [1, 2] },
            { s: 'What did Tom do after he found it?', right: 'rode down again', wrong: ['went to bed', 'ate lunch'], ev: 'rode down again' },
            { s: 'How does Tom feel at the end?', right: 'happy', wrong: ['sad', 'angry'], ev: 'There it was!' },
          ] },
        { title: 'A Picnic Surprise', pic: 'fruits/watermelon', lines: ['Rosa and Grandma sat on a blanket in the park.', 'They had sandwiches and a big watermelon.', 'Then dark clouds came, and the wind blew.', 'Plop, plop, plop! Rosa and Grandma ran to the car.', 'They ate the watermelon in the car and laughed.'],
          pre: { h: 80, prompt: 'Look at the title and the picture. What will happen? Draw your guess.', accept: 'any guess drawn from the title and the picture (for example: a family has a picnic with watermelon)' },
          qs: [
            { s: 'How do you know it rained?', right: 'Plop, plop, plop!', wrong: ['a big watermelon', 'a blanket'], ev: 'Plop, plop, plop!', must: true, lv: [3] },
            { s: 'What made the “plop, plop, plop”?', right: 'rain', wrong: ['a ball', 'a dog'], ev: 'dark clouds came', lv: [1, 2] },
            { s: 'What came before the rain?', right: 'dark clouds', wrong: ['a big dog', 'the hot sun'], ev: 'dark clouds came' },
            { s: 'Where did they eat the watermelon?', right: 'in the car', wrong: ['on the blanket', 'at school'], ev: 'in the car' },
            { s: 'How do Rosa and Grandma feel at the end?', right: 'happy', wrong: ['angry', 'scared'], ev: 'laughed' },
          ] },
      ],
    },
    talk: { cards: [
      { title: 'Tell a partner about your guess.', starters: ['I guessed that …', 'In the story, …'], accept: 'the child tells the guess, what really happened in the story, and whether the guess was right' },
      { title: 'Tell a partner: was your guess right?', starters: ['My picture shows …', 'The story says …'], accept: 'the child tells what the guess picture shows, what the story says, and whether the guess was right' },
    ] },
  },

  'K-840': {
    lines: 'ELAR.K.5.I monitor comprehension and make adjustments such as re-reading, using background knowledge, checking for visual cues, and asking questions when understanding breaks down with adult assistance.',
    teach: 'Read the box and act out each fixer (point to a picture, cup your ear, raise your hand). Then read each problem aloud. A good fixer helps the child understand; the other choices do not help.',
    plan: { 1: ['learn', 'choose:4'], 2: ['choose:3', 'sort:4'], 3: ['choose:2', 'sort:4', 'draw'] },
    learn: { title: 'When I do not understand, I can …', pic: 'classroom/book', lines: ['look at the picture,', 'listen again or read again,', 'ask a question,', 'use what I already know.'] },
    choose: {
      lead: 'Listen to the problem. Which fixer helps? Your teacher reads each answer. Circle the right one.',
      items: [
        ['I do not know what the word “burrow” means.', 'ask what it means', 'turn the page fast', 'stop listening'],
        ['I did not hear what the bear said.', 'listen again', 'look out the window', 'go to sleep'],
        ['I do not know where the story is.', 'use the picture', 'skip to the end', 'cover my ears'],
        ['I do not know why the fox ran away.', 'ask a question', 'start a new book', 'stop listening'],
        ['I forgot what happened first.', 'read it again', 'skip to the end', 'close my eyes'],
        ['The story says the dog is “soaked.” What is that?', 'use the picture', 'skip to the end', 'stop listening'],
        ['The story says the elephant is “enormous.” I do not know that word.', 'use the picture', 'close the book', 'shout very loud'],
      ],
    },
    sort: {
      cols: ['helps', 'does not help'],
      cards: [
        ['Look at the picture again.', 0], ['Ask the teacher a question.', 0], ['Listen to the page again.', 0], ['Use what I already know.', 0], ['Point to the word and ask.', 0],
        ['Stop listening.', 1], ['Close the book.', 1], ['Talk about my lunch.', 1], ['Skip all the pages.', 1], ['Look out the window.', 1],
      ],
    },
    draw: { frames: [
      { h: 120, prompt: 'Draw yourself using a fixer when you do not understand a story.', accept: 'a drawing of a fixer: looking at a picture, listening again, asking a question, or thinking' },
      { h: 120, prompt: 'Draw your favorite fixer. Tell a partner when you use it.', accept: 'a drawing of a fixer and when to use it (for example: I ask a question when I do not know a word)' },
    ] },
  },

  'K-841': {
    lines: 'ELAR.K.8.C discuss main characters in drama.',
    teach: 'A play is a story we act out. Read the play aloud with two or three children as the characters (puppets help). Then read each question; the child circles the character’s picture. On level 3 the children color each character’s lines in a different color.',
    plan: { 1: ['text:2'], 2: ['text:3'], 3: ['text:2', 'draw'] },
    text: {
      picOpts: true,
      lead: 'Listen to each question. Circle the right picture.',
      texts: [
        { title: 'A Play: Duck Finds Her Mom', kind: 'Characters: Duck, Frog, Cow', play: [[null, 'By the pond.'], ['Duck', 'Quack! I am lost. Where is my mom?'], ['Frog', 'I saw a big duck in the barn.'], ['Duck', 'Thank you, Frog!'], ['Cow', 'Moo! Your mom is right behind you, Duck!'], ['Duck', 'Mom! I am so glad I found you!']],
          qs: [
            { s: 'Who is the main character? (The play is about her.)', right: 'animals/duck', wrong: ['farm animals/cow', 'pets/frog'], ev: '*', must: true },
            { s: 'Who says, “I saw a big duck in the barn”?', right: 'pets/frog', wrong: ['animals/duck', 'farm animals/cow'], ev: 'I saw a big duck in the barn.' },
            { s: 'Who says, “Moo!”?', right: 'farm animals/cow', wrong: ['pets/frog', 'animals/cat'], ev: 'Moo!' },
            { s: 'Who is lost?', right: 'animals/duck', wrong: ['farm animals/cow', 'pets/frog'], ev: 'I am lost.' },
          ] },
        { title: 'A Play: Bear and the Big Apple', kind: 'Characters: Bear, Rabbit, Bird', play: [[null, 'Under an apple tree.'], ['Bear', 'I want that big apple. It is too high!'], ['Rabbit', 'I cannot reach it. I am too small.'], ['Bird', 'I can fly up and get it!'], ['Rabbit', 'Here it comes, Bear!'], ['Bear', 'Thank you, Bird! Let’s share it. One bite for each of us!']],
          qs: [
            { s: 'Who is the main character? (The play is about him.)', right: 'zoo animals/bear', wrong: ['animals/rabbit', 'animals/duck'], ev: '*', must: true },
            { s: 'Who says, “I am too small”?', right: 'animals/rabbit', wrong: ['zoo animals/bear', 'animals/duck'], ev: 'I am too small.' },
            { s: 'Who gets the apple?', right: 'Things That Fly/bird', wrong: ['animals/rabbit', 'zoo animals/bear'], ev: 'I can fly up and get it!' },
            { s: 'Who wants the big apple at the start?', right: 'zoo animals/bear', wrong: ['animals/rabbit', 'animals/fish'], ev: 'I want that big apple.' },
          ] },
        { title: 'A Play: Pig’s Muddy Day', kind: 'Characters: Pig, Hen, Horse', play: [[null, 'On the farm, after the rain.'], ['Pig', 'Oink! I love mud! I will roll and roll!'], ['Hen', 'Cluck! Pig, you are all brown now!'], ['Horse', 'Neigh! You need a bath, Pig.'], ['Pig', 'A bath? Oh no! I like being muddy!'], ['Hen', 'Then roll some more, Pig!']],
          qs: [
            { s: 'Who is the main character? (The play is about him.)', right: 'farm animals/pig', wrong: ['farm animals/hen', 'animals/horse'], ev: '*', must: true },
            { s: 'Who says, “You need a bath”?', right: 'animals/horse', wrong: ['farm animals/hen', 'farm animals/pig'], ev: 'You need a bath, Pig.' },
            { s: 'Who loves mud?', right: 'farm animals/pig', wrong: ['animals/horse', 'farm animals/hen'], ev: 'I love mud!' },
            { s: 'Who says, “Cluck!”?', right: 'farm animals/hen', wrong: ['farm animals/pig', 'animals/horse'], ev: 'Cluck!' },
          ] },
        { title: 'A Play: Cat Wants to Play', kind: 'Characters: Cat, Dog, Mouse', play: [[null, 'In the house, on a rainy day.'], ['Cat', 'Meow! I am bored. Who will play with me?'], ['Dog', 'Woof! I will! Let’s chase the ball.'], ['Mouse', 'Squeak! Can I play too?'], ['Cat', 'Yes! You can all play with me.'], ['Dog', 'This is fun!']],
          qs: [
            { s: 'Who is the main character? (The play is about her.)', right: 'animals/cat', wrong: ['animals/dog', 'farm animals/mouse'], ev: '*', must: true },
            { s: 'Who says, “Can I play too?”', right: 'farm animals/mouse', wrong: ['animals/cat', 'animals/dog'], ev: 'Can I play too?' },
            { s: 'Who wants to chase the ball?', right: 'animals/dog', wrong: ['farm animals/mouse', 'animals/cat'], ev: 'Let’s chase the ball.' },
            { s: 'Who is bored at the start?', right: 'animals/cat', wrong: ['animals/dog', 'farm animals/mouse'], ev: 'I am bored.' },
          ] },
      ],
    },
    draw: { frames: [
      { h: 130, prompt: 'Color each character’s lines in the play a different color. Then draw the main character.', accept: 'each speaker’s lines colored in one color; the main character drawn' },
      { h: 130, prompt: 'Color each character’s lines a different color. Draw the main character and tell what it wants.', accept: 'each speaker’s lines colored in one color; the main character drawn and what it wants told aloud' },
    ] },
  },

  /* ---------------------------------------------------------------- k-reading-to-learn-fact-texts */
  'K-842': {
    lines: 'ELAR.K.8.E recognize characteristics of persuasive text with adult assistance and state what the author is trying to persuade the reader to think or do.',
    teach: 'A poster that wants us to DO or THINK something is called persuasive. Read the poster aloud, then ask: “What does it want you to do? Which words try to make you want to do it?”',
    plan: { 1: ['text:2'], 2: ['text:3'], 3: ['text:2', 'draw'] },
    text: {
      lead: 'Listen to each question. Your teacher reads each answer. Circle the right one.',
      texts: [
        { title: 'Eat an Apple Every Day!', pic: 'fruits/apple', frame: true, lines: ['Apples are crunchy and sweet.', 'They are the best snack for strong, happy kids.', 'Grab an apple at lunch today!'],
          qs: [
            { s: 'What does the poster want you to do?', right: 'eat apples', wrong: ['plant a tree', 'buy candy'], ev: 'Grab an apple at lunch today!', must: true },
            { s: 'Which words try to make you want an apple?', right: 'crunchy and sweet', wrong: ['at lunch', 'every day'], ev: 'crunchy and sweet' },
            { s: 'Who is the poster for?', right: 'kids', wrong: ['dogs', 'trees'], ev: 'happy kids' },
          ] },
        { title: 'Come to the Book Fair!', pic: 'classroom/book', frame: true, lines: ['Hundreds of new books are waiting for you!', 'Funny books, animal books, and more!', 'You will love them. Come to the library on Friday!'],
          qs: [
            { s: 'What does the poster want you to do?', right: 'come to the book fair', wrong: ['swim', 'buy a pet at the store'], ev: 'Come to the library on Friday!', must: true },
            { s: 'Which words try to make you want to come?', right: 'You will love them.', wrong: ['on Friday', 'to the library'], ev: 'You will love them.' },
            { s: 'Where is the book fair?', right: 'in the library', wrong: ['at the city park', 'at the zoo'], ev: 'library' },
          ] },
        { title: 'Wear Your Helmet!', pic: 'vehicles/bicycle', frame: true, lines: ['Helmets keep your head safe.', 'Smart riders always wear one.', 'Put on your helmet before you ride!'],
          qs: [
            { s: 'What does the poster want you to do?', right: 'wear a helmet', wrong: ['ride very fast', 'buy a bike'], ev: 'Put on your helmet before you ride!', must: true },
            { s: 'Which words try to make you want to wear one?', right: 'Smart riders', wrong: ['before you ride', 'your head'], ev: 'Smart riders' },
            { s: 'When should you put it on?', right: 'before you ride', wrong: ['after you ride home', 'at bedtime'], ev: 'before you ride' },
          ] },
        { title: 'Drink Water!', pic: 'kitchen tools/glass', frame: true, lines: ['Water is the best drink for your body.', 'It helps you run and play all day!', 'Fill your cup with cool, fresh water.'],
          qs: [
            { s: 'What does the poster want you to do?', right: 'drink water', wrong: ['eat cake', 'go to sleep'], ev: 'Fill your cup', must: true },
            { s: 'Which words try to make you want water?', right: 'the best drink', wrong: ['your cup', 'all day'], ev: 'the best drink' },
            { s: 'What does water help you do?', right: 'run and play', wrong: ['sing loud songs', 'read books'], ev: 'run and play' },
          ] },
      ],
    },
    draw: { frames: [
      { prompt: 'Make your own poster. Draw it. Tell your teacher what it wants people to do.', accept: 'a poster that asks people to do or think one thing (for example: Read every day! Be kind!), told aloud' },
      { prompt: 'Make a poster that asks kids to help clean up. Draw it and tell what words you would use.', accept: 'a poster about cleaning up with words that try to make people want to help (for example: Be a helper! Keep our room clean!)' },
    ] },
  },

  'K-843': {
    lines: 'ELAR.K.9.B discuss with adult assistance how the use of text structure contributes to the author’s purpose.',
    teach: 'Read the how-to text aloud and point to the numbers. Ask: “Why did the author put numbers? What would happen if we did step 3 first?” Then read each beginning: a how-to has steps in order; a story tells what happens to a character.',
    plan: { 1: ['text:2', 'choose:2'], 2: ['text:2', 'choose:3'], 3: ['text:2', 'choose:1', 'talk'] },
    text: {
      lead: 'Listen to each question. Your teacher reads each answer. Circle the right one.',
      texts: [
        { title: 'How to Plant a Seed', eg: 'first fill the cup with dirt, next push in the seed, then water it; you cannot water a seed before it is in the dirt', list: true, pic: 'spring/watering_can', lines: ['1. Fill a cup with dirt.', '2. Push a seed into the dirt.', '3. Water the seed.', '4. Put the cup in the sun.'],
          qs: [
            { s: 'Why did the author put numbers on the steps?', right: 'to show the order', wrong: ['to make it longer', 'to tell a story'], ev: '*', must: true },
            { s: 'What do you do first?', right: 'fill a cup', wrong: ['water the seed', 'put it in the sun'], ev: '1. Fill a cup with dirt.' },
            { s: 'What do you do last?', right: 'put it in the sun', wrong: ['push a seed in', 'fill a cup'], ev: '4. Put the cup in the sun.' },
            { s: 'Why did the author write this?', right: 'to teach how', wrong: ['to make us laugh', 'to tell a story'], ev: '*' },
          ] },
        { title: 'How to Wash Your Hands', eg: 'first wet your hands, next rub on soap, then scrub; you cannot rinse the soap off before you rub it on', list: true, pic: 'around the house/faucet', lines: ['1. Wet your hands.', '2. Rub soap on them.', '3. Scrub while you sing a short song.', '4. Rinse and dry your hands.'],
          qs: [
            { s: 'Why did the author put numbers on the steps?', right: 'to show the order', wrong: ['to make it longer', 'to tell a story'], ev: '*', must: true },
            { s: 'What do you do first?', right: 'wet your hands', wrong: ['dry your hands', 'sing a song'], ev: '1. Wet your hands.' },
            { s: 'What do you do last?', right: 'rinse and dry', wrong: ['rub on soap', 'wet your hands'], ev: '4. Rinse and dry your hands.' },
            { s: 'Why did the author write this?', right: 'to teach how', wrong: ['to make us laugh', 'to tell a story'], ev: '*' },
          ] },
        { title: 'How to Make a Fruit Snack', eg: 'first wash the fruit, next cut it, last put it in a bowl; you cannot eat the fruit before it is washed and cut', list: true, pic: 'fruits/banana', lines: ['1. Wash an apple and a banana.', '2. Ask a grown-up to cut them.', '3. Put the fruit in a bowl.', '4. Eat and enjoy!'],
          qs: [
            { s: 'Why did the author put numbers on the steps?', right: 'to show the order', wrong: ['to make it longer', 'to tell a story'], ev: '*', must: true },
            { s: 'What do you do first?', right: 'wash the fruit', wrong: ['eat it', 'put it in a bowl'], ev: '1. Wash an apple and a banana.' },
            { s: 'Who cuts the fruit?', right: 'a grown-up', wrong: ['a dog', 'the child'], ev: 'Ask a grown-up to cut them.' },
            { s: 'Why did the author write this?', right: 'to teach how', wrong: ['to make us laugh', 'to tell a story'], ev: '*' },
          ] },
        { title: 'How to Feed a Fish', eg: 'first open the fish food, next take a tiny pinch, then drop it on the water; you cannot drop the food in before you open it', list: true, pic: 'animals/fish', lines: ['1. Open the fish food.', '2. Take a tiny pinch.', '3. Drop it on top of the water.', '4. Watch your fish eat!'],
          qs: [
            { s: 'Why did the author put numbers on the steps?', right: 'to show the order', wrong: ['to make it longer', 'to tell a story'], ev: '*', must: true },
            { s: 'How much food do you take?', right: 'a tiny pinch', wrong: ['the whole box', 'a big cup'], ev: 'a tiny pinch' },
            { s: 'What do you do last?', right: 'watch your fish eat', wrong: ['open the fish food', 'take a pinch'], ev: '4. Watch your fish eat!' },
            { s: 'Why did the author write this?', right: 'to teach how', wrong: ['to make us laugh', 'to tell a story'], ev: '*' },
          ] },
      ],
    },
    choose: {
      lead: 'Listen to the beginning. Is it a how-to or a story? Circle.',
      items: [
        ['First, get a cup. Next, pour the milk.', 'a how-to', 'a story'],
        ['1. Put on your boots. 2. Zip your coat.', 'a how-to', 'a story'],
        ['Step 1: Fold the paper in half.', 'a how-to', 'a story'],
        ['First, put the bread on a plate. Then, add jam.', 'a how-to', 'a story'],
        ['One day, a little dog found a big bone.', 'a story', 'a how-to'],
        ['Kim woke up and saw a rainbow.', 'a story', 'a how-to'],
        ['Long ago, a tiny bug lived in a shoe.', 'a story', 'a how-to'],
        ['The cat looked for her kittens all day.', 'a story', 'a how-to'],
      ],
    },
    talk: { cards: [
      { title: 'Talk with a partner: why does a how-to have numbers?', starters: ['The numbers tell us …', 'If we did the last step first, …'], accept: 'the child says the numbers show the order of the steps and that a step done out of order would not work (for the text on the page: {eg})' },
      { title: 'Talk with a partner: is it a how-to or a story?', starters: ['It is a how-to because …', 'A story would tell about …'], accept: 'the child says a how-to has numbered steps that teach you to do something, and a story tells what happens to a character' },
    ] },
  },

  'K-844': {
    lines: 'ELAR.K.12.A generate questions for formal and informal inquiry with adult assistance; ELAR.K.12.B develop and follow a research plan with adult assistance; ELAR.K.12.E use an appropriate mode of delivery, whether written, oral, or multimodal, to present results.',
    teach: 'Choose a class topic (an animal, the weather, plants). Read the choices aloud. Then fill in the research plan together over a few days: the question, where to look, what we found, and how we will share it. You write what the child says.',
    plan: { 1: ['choose:2', 'frame'], 2: ['choose2:2', 'frame'], 3: ['choose:2', 'frame', 'talk'] },
    choose: {
      boxes: true,
      lead: 'Which question can we find out about? Your teacher reads each. Check it.',
      items: [
        ['Pick the question about frogs.', 'Why do frogs jump?', 'Frogs are green and wet.', 'I like frogs.'],
        ['Pick the question about bees.', 'How do bees make honey?', 'Bees are little and fuzzy.', 'I saw a bee.'],
        ['Pick the question about the moon.', 'Why does the moon change shape?', 'The moon is bright and round at night.', 'I see the moon.'],
        ['Pick the question about dogs.', 'What do puppies eat?', 'My dog is brown and white.', 'Dogs are fun.'],
        ['Pick the question about rain.', 'Where does rain come from?', 'Rain makes big puddles outside.', 'I like rain.'],
        ['Pick the question about trees.', 'How tall can trees grow?', 'Trees are green in the summer.', 'I see a tree.'],
      ],
    },
    choose2: {
      boxes: true,
      lead: 'Where can we look to find out? Your teacher reads each answer. Check the right one.',
      items: [
        ['We want to know what penguins eat.', 'a book about penguins', 'a book about fire trucks', 'a cookbook'],
        ['We want to know how a fire truck works.', 'ask a firefighter', 'ask a baker at the store', 'ask a baby'],
        ['We want to know how to take care of teeth.', 'ask a dentist', 'ask a farmer', 'ask a pilot'],
        ['We want to know what a whale looks like.', 'look at pictures of whales', 'look at pictures of cars', 'look at a map of our town'],
        ['We want to know how plants grow.', 'a book about plants', 'a book about trains', 'a joke book'],
        ['We want to know how sick animals get better.', 'ask a vet', 'ask a bus driver', 'ask a mail carrier'],
      ],
    },
    frame: { frames: [
      { title: 'Our class research plan', accept: 'the class’s own question, places to look, findings and way to share, said by the child and written by the teacher',
        fields: [{ label: 'Our question (draw it, your teacher writes it):', draw: 80 }, { label: 'Where we will look:', choices: ['a book', 'a person who knows', 'pictures or a video'] }, { label: 'What we found (draw it):', draw: 90, lv: [2, 3] }, { label: 'How we will share:', choices: ['draw it', 'write it', 'tell it'], lv: [3] }] },
      { title: 'My research plan', accept: 'the child’s own question, places to look, findings and way to share, said by the child and written by the teacher',
        fields: [{ label: 'I wonder … (draw it, your teacher writes it):', draw: 80 }, { label: 'Where I will look:', choices: ['a book', 'a person who knows', 'pictures or a video'] }, { label: 'What I found (draw it):', draw: 90, lv: [2, 3] }, { label: 'How I will share:', choices: ['draw it', 'write it', 'tell it'], lv: [3] }] },
    ] },
    talk: { cards: [
      { title: 'Share what you found with a partner.', starters: ['I wanted to know …', 'I found out that …'], accept: 'the child tells the question and one thing found, in a drawing, writing or aloud' },
      { title: 'Share what you found with a partner.', starters: ['My question was …', 'Now I know …'], accept: 'the child tells the question and one thing found, in a drawing, writing or aloud' },
    ] },
  },

  'K-845': {
    lines: 'ELAR.K.8.F recognize characteristics of multimodal and digital texts.',
    teach: 'Show a real book, a video and a web page if you can. Ask: “What does it use? Words? Pictures? Sounds? Pictures that move?” Read each card and choice aloud.',
    plan: { 1: ['learn', 'choose:3'], 2: ['choose:3', 'pick:2'], 3: ['choose:2', 'pick:2', 'draw'] },
    learn: { title: 'Texts can use …', pic: 'classroom/tablet', lines: ['words we read,', 'pictures we look at,', 'sounds we hear,', 'and pictures that move, on a screen.'] },
    choose: {
      boxes: true,
      lead: 'What does it use? Your teacher reads each answer. Check the right one.',
      items: [
        { s: 'a picture book about cats', pic: 'classroom/book', right: 'words and pictures', wrong: ['moving pictures and sound', 'only sounds'] },
        { s: 'a video about whales on a tablet', pic: 'classroom/tablet', right: 'moving pictures and sound', wrong: ['words and pictures on paper', 'only a map'] },
        { s: 'music on the radio', pic: 'music/note', right: 'only sounds', wrong: ['words and pictures', 'moving pictures'] },
        { s: 'a web page about frogs on a computer', pic: 'classroom/computer', right: 'buttons to click', wrong: ['only sounds', 'paper pages to turn'] },
        { s: 'a letter from Grandma', pic: 'post office/letter', right: 'words on paper', wrong: ['moving pictures', 'sounds and music'] },
        { s: 'a map of our school', pic: 'classroom/map', right: 'a picture with labels', wrong: ['moving pictures and sound', 'only sounds'] },
      ],
    },
    pick: {
      lead: 'Listen. Circle the right picture.',
      items: [
        { q: 'Which one can show pictures that move?', right: 'classroom/tablet', wrong: ['classroom/book', 'post office/letter'] },
        { q: 'Which one is paper with words, no screen?', right: 'classroom/book', wrong: ['classroom/tablet', 'classroom/computer'] },
        { q: 'Which one can you click with a mouse?', right: 'classroom/computer', wrong: ['classroom/book', 'classroom/map'] },
        { q: 'Which one is a note on paper for one person?', right: 'post office/letter', wrong: ['classroom/tablet', 'classroom/computer'] },
      ],
    },
    draw: { frames: [
      { h: 110, prompt: 'Draw a screen page about your favorite animal: a picture, some words, and a button to click.', accept: 'a screen with a picture, words (or letters) and a button' },
      { h: 110, prompt: 'Draw a page of a picture book about your family: a picture and words.', accept: 'a page with a picture and words (or letters, or the teacher writes the child’s words)' },
    ] },
  },

  /* ---------------------------------------------------------------- k-draw-and-write / k-words-and-sentences */
  'K-846': {
    lines: 'ELAR.K.10.D.ix correct spelling of words with grade-appropriate orthographic patterns and rules and high-frequency words.',
    teach: 'Read each sentence aloud as it should sound. The children look at each word: which one does not look right? They circle it and write it the right way. Use the picture to help with the short words.',
    plan: { 1: ['fix:3'], 2: ['fix:4'], 3: ['fix:5'] },
    fix: {
      minLen: 1,
      lv: { 3: { nopic: true } },
      items: [
        { s: 'I see a kat.', bad: 'kat', good: 'cat', pic: 'animals/cat' },
        { s: 'The dg can run.', bad: 'dg', good: 'dog', pic: 'animals/dog' },
        { s: 'We sat on the bs.', bad: 'bs', good: 'bus', pic: 'vehicles/bus' },
        { s: 'My ht is red.', bad: 'ht', good: 'hat', pic: 'accessories/hat' },
        { s: 'The sn is hot.', bad: 'sn', good: 'sun', pic: 'space/sun' },
        { s: 'I can se a frog.', bad: 'se', good: 'see', pic: 'pets/frog' },
        { s: 'I lik my pig.', bad: 'lik', good: 'like', pic: 'farm animals/pig' },
        { s: 'Th dog sat on a rug.', bad: 'Th', good: 'The', pic: 'animals/dog' },
        { s: 'We go to the park and plai.', bad: 'plai', good: 'play', pic: 'toys/swing' },
        { s: 'Look at mi kite.', bad: 'mi', good: 'my', pic: 'toys/kite' },
        { s: 'Dad has a big pn.', bad: 'pn', good: 'pan', pic: 'kitchen tools/pan' },
        { s: 'The fis can swim.', bad: 'fis', good: 'fish', pic: 'animals/fish' },
        { s: 'Hop on my bak.', bad: 'bak', good: 'back' },
        { s: 'I hav a red ball.', bad: 'hav', good: 'have', pic: 'toys/ball' },
        { s: 'Mom sed yes.', bad: 'sed', good: 'said', pic: 'classroom/book' },
      ],
    },
  },

  'K-847': {
    lines: 'ELAR.K.10.D.vi pronouns, including subjective, objective, and possessive cases.',
    teach: 'Read the box and point to yourself (I, me, my), a boy (he, him, his), a girl (she, her) and a group (they, them, their). Read each sentence aloud with “blank,” then say each choice in the sentence. The one that sounds right goes in.',
    plan: { 1: ['learn', 'choose:4'], 2: ['choose:4', 'choose2:2'], 3: ['choose:5', 'choose2:2'] },
    learn: { title: 'Words for people', lines: ['I have a hat. Look at me. It is my hat.', 'Tom has a dog. He likes it. The dog likes him. It is his dog.', 'Jo and Lu play. They play well. I see them. It is their ball.'] },
    choose: {
      lead: 'Listen. Which word fits in the blank? Circle.',
      items: [
        { s: '____ have a red kite.', right: 'I', wrong: ['me', 'my'], g: 'i' },
        { s: 'Give the ball to ____.', right: 'me', wrong: ['I', 'my'], g: 'me' },
        { s: 'This is ____ cat.', right: 'my', wrong: ['I', 'me'], g: 'my' },
        { s: 'Tom is tall. ____ can reach the top.', right: 'He', wrong: ['Him', 'His'], g: 'he' },
        { s: 'Look at Tom! I see ____.', right: 'him', wrong: ['he', 'his'], g: 'him' },
        { s: 'Tom lost ____ hat.', right: 'his', wrong: ['he', 'him'], g: 'his' },
        { s: 'Mia is fast. ____ runs to the slide.', right: 'She', wrong: ['Her', 'Hers'], g: 'she' },
        { s: 'I play with Mia. I like ____.', right: 'her', wrong: ['she', 'he'], g: 'her' },
        { s: 'Mia and Kim sing. ____ sing well.', right: 'They', wrong: ['Them', 'Their'], g: 'they' },
        { s: 'I wave to Mia and Kim. I wave to ____.', right: 'them', wrong: ['they', 'their'], g: 'them' },
        { s: 'Mia and Kim have a dog. It is ____ dog.', right: 'their', wrong: ['they', 'them'], g: 'their' },
        { s: 'Ben has a bike. ____ bike is blue.', right: 'His', wrong: ['He', 'Him'], g: 'his' },
      ],
    },
    choose2: {
      lead: 'Which word can take the place of the name? Circle.',
      items: [
        ['Ben ran fast.', 'He', 'She', 'They'],
        ['Ana ate a pear.', 'She', 'He', 'They'],
        ['Sam and Lee play ball.', 'They', 'He', 'She'],
        ['Grandpa reads to me.', 'He', 'She', 'They'],
        ['My sister has a kite.', 'She', 'He', 'They'],
        ['The kids eat lunch.', 'They', 'He', 'She'],
      ],
    },
  },

  /* ---------------------------------------------------------------- k-feelings-and-friends */
  'K-848': {
    lines: 'ELAR.K.1.E develop social communication such as introducing himself/herself, using common greetings, and expressing needs and wants.',
    teach: 'Act out each card with a puppet first. Read each choice aloud; the child circles the words that greet, say a name, or ask for what is needed. Then partners practice the talk card aloud.',
    plan: { 1: ['choose:2', 'talk'], 2: ['choose:3', 'talk'], 3: ['choose:4', 'talk'] },
    choose: {
      boxes: true,
      lead: 'What can you say? Your teacher reads each answer. Check the right one.',
      items: [
        ['You meet a new friend.', 'Hi! My name is Ana.', 'Go away!', 'That is my toy, not yours!'],
        ['You see your teacher in the morning.', 'Good morning!', 'Move!', 'I want lunch now!'],
        ['You want to play with a new friend.', 'Do you want to play with me?', 'You cannot play with us today.', 'Give me that!'],
        ['You are thirsty.', 'May I have some water, please?', 'I like dogs.', 'My new shoes are red and very shiny.'],
        ['You need a pencil.', 'May I have a pencil, please?', 'Look at my big hat with a bow!', 'It is sunny.'],
        ['You need help with your coat.', 'Can you help me, please?', 'I am five.', 'Let’s go!'],
        ['A friend asks your name.', 'My name is Leo.', 'I do not like you.', 'Look over there!'],
        ['It is time to go home.', 'Goodbye! See you tomorrow!', 'Give me your snack!', 'Stop it!'],
      ],
    },
    talk: { cards: [
      { title: 'Talk with a partner.', starters: ['Hi! My name is …', 'What is your name?', 'Do you want to play …?', 'I would like …, please.'], accept: 'a greeting, the child’s name, an invitation to play and a polite request, said aloud' },
      { title: 'Talk with a partner.', starters: ['Good morning! I am …', 'Nice to meet you!', 'I need …, please.', 'Can you help me?'], accept: 'a greeting, the child’s name and a need said politely, aloud' },
    ] },
  },
};
