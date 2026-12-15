/**
 * tx4-g1.js — Grade 1 of the English Texas batch TX4 (G1-880 … G1-894): reading, writing, speaking and listening
 * (ELAR TEKS 110.3). The child reads the short texts (or the teacher reads them aloud where the page says so). Every
 * text is original; every answer is in the text or taught in the box.
 */
'use strict';
const DIR_PICS = ['animals/cat', 'animals/dog', 'animals/duck', 'animals/fish', 'animals/rabbit', 'animals/horse', 'fruits/apple', 'fruits/banana', 'vehicles/bus', 'vehicles/car', 'vehicles/boat', 'toys/ball', 'toys/kite', 'toys/balloon', 'toys/train', 'toys/teddy_bear'];

module.exports = {
  /* ---------------------------------------------------------------- g1-comparing-stories-listening-asking */
  'G1-880': {
    lines: 'ELAR.1.1.B follow, restate, and give oral instructions that involve a short, related sequence of actions.',
    teach: 'Read the directions of one row aloud from this page, once (say “First … Next … Last …”). The children do each step. Before the next row, one child restates the steps. On level 3, partners take turns giving their own three-step directions.',
    note: 'Restating comes before doing: ask “What will you do first?” before the children start a row.',
    plan: { 1: ['dir:3'], 2: ['dir:4'], 3: ['dir:3', 'talk'] },
    dir: {
      pics: DIR_PICS,
      lead: 'Listen to your teacher. Do the steps on each row, in order.',
      lv: {
        1: { steps: 3, acts: ['circle', 'under', 'cross', 'color'], pics: 3 },
        2: { steps: 3, acts: ['circle', 'under', 'cross', 'color', 'num'], pics: 4 },
        3: { steps: 4, acts: ['circle', 'under', 'cross', 'color', 'num'], pics: 4 },
      },
    },
    talk: { cards: [
      { title: 'Give directions: tell a partner three steps for one row. Your partner does them and says them back.', starters: ['First, …', 'Next, …', 'Last, …'], accept: 'three clear steps in order (First, Next, Last) that a partner can follow; the partner restates them' },
      { title: 'Give directions: make up three steps for row 2. Your partner does them and says them back.', starters: ['First, …', 'Then, …', 'Last, …'], accept: 'three clear steps in order (First, Then, Last) that a partner can follow; the partner restates them' },
    ] },
  },

  'G1-881': {
    lines: 'ELAR.1.9.A demonstrate knowledge of distinguishing characteristics of well-known children’s literature such as folktales, fables, fairy tales, and nursery rhymes.',
    teach: 'Read the box together. For each beginning, ask: “What clue tells you the kind?” (magic and a castle; a lesson at the end; an old story told out loud for many years; short lines that rhyme). Let the children underline the clue.',
    plan: { 1: ['learn', 'choose:4'], 2: ['choose:4', 'choose2:2'], 3: ['choose:3', 'choose2:2', 'write'] },
    learn: { title: 'Four kinds of stories and rhymes', lines: ['**Fairy tale:** magic, a castle, a king, a queen or a fairy.', '**Fable:** a short story, often with animals, that ends with a lesson.', '**Folktale:** an old story people told out loud for many years. It often tells why something is so.', '**Nursery rhyme:** short lines that rhyme, with a beat we can clap.'] },
    choose: {
      lead: 'Read the beginning. What kind is it? Circle.',
      items: [
        ['Once upon a time, a princess kissed a frog, and he turned into a prince.', 'fairy tale', 'fable', 'nursery rhyme'],
        ['A poor shoemaker woke up and found that tiny elves had made his shoes by magic.', 'fairy tale', 'fable', 'nursery rhyme'],
        ['Once upon a time, a good fairy gave a baby princess a magic gift.', 'fairy tale', 'fable', 'nursery rhyme'],
        ['A boy climbed a magic beanstalk all the way up to a giant’s castle.', 'fairy tale', 'fable', 'nursery rhyme'],
        ['A slow turtle beat a fast rabbit in a race. The lesson: slow and steady wins.', 'fable', 'fairy tale', 'folktale'],
        ['A thirsty crow dropped stones into a jar until the water came up. The lesson: keep trying.', 'fable', 'fairy tale', 'folktale'],
        ['A lion let a little mouse go. Later, the mouse saved the lion. The lesson: little friends can be great friends.', 'fable', 'nursery rhyme', 'folktale'],
        ['A grasshopper played all summer while an ant worked. The lesson: get ready for hard times.', 'fable', 'nursery rhyme', 'folktale'],
        ['Grandmothers have told this story for many, many years: why the bear has a short tail.', 'folktale', 'fable', 'nursery rhyme'],
        ['People in West Africa have told this old story for a long time: how Anansi the spider got all the stories.', 'folktale', 'fable', 'nursery rhyme'],
        ['Long ago, people told this story around the fire: why the sun and the moon live in the sky.', 'folktale', 'fable', 'nursery rhyme'],
        ['This old story was told out loud for many years before anyone wrote it down: why the owl stays up at night.', 'folktale', 'fable', 'nursery rhyme'],
        ['Jack and Jill went up the hill to fetch a pail of water.', 'nursery rhyme', 'fable', 'fairy tale'],
        ['Hickory, dickory, dock, the mouse ran up the clock.', 'nursery rhyme', 'fable', 'folktale'],
        ['Twinkle, twinkle, little star, how I wonder what you are.', 'nursery rhyme', 'folktale', 'fairy tale'],
        ['Humpty Dumpty sat on a wall. Humpty Dumpty had a great fall.', 'nursery rhyme', 'fable', 'folktale'],
      ],
    },
    choose2: {
      lead: 'What do you know about each kind? Circle.',
      items: [
        ['Which kind ends with a lesson?', 'fable', 'fairy tale', 'nursery rhyme'],
        ['In which kind do animals often learn a lesson?', 'fable', 'nursery rhyme', 'fairy tale'],
        ['Which kind has short lines that rhyme and a beat?', 'nursery rhyme', 'fable', 'folktale'],
        ['Which kind do we often say or sing while we clap?', 'nursery rhyme', 'folktale', 'fairy tale'],
        ['Which kind often has magic, a castle, and a king or queen?', 'fairy tale', 'fable', 'nursery rhyme'],
        ['Which kind often starts with “Once upon a time” and has a fairy?', 'fairy tale', 'fable', 'nursery rhyme'],
        ['Which kind is an old story people told out loud for many years?', 'folktale', 'nursery rhyme', 'fable'],
        ['Which kind often tells why something in nature is the way it is?', 'folktale', 'nursery rhyme', 'fairy tale'],
      ],
    },
    write: { frames: [
      { prompt: 'Name a fairy tale you know. Write one clue that shows it is a fairy tale.', rows: 2, accept: 'any fairy tale (for example: Cinderella, Sleeping Beauty) with a true clue: magic, a castle, a prince or princess, a fairy, “Once upon a time”' },
      { prompt: 'Name a nursery rhyme you know. Write two words from it that rhyme.', rows: 2, accept: 'any nursery rhyme with two rhyming words from it (for example: Jack and Jill: hill, Jill; Hickory Dickory Dock: dock, clock)' },
    ] },
  },

  /* ---------------------------------------------------------------- g1-sounds-spelling-syllables */
  'G1-882': {
    lines: 'ELAR.1.2.A.iv recognizing the change in spoken word when a specified phoneme is added, changed, or removed; ELAR.1.2.A.vi manipulating phonemes within base words.',
    teach: 'Part 1: read each row aloud from this page (“Say log. Change /l/ to /d/. What word?”); the children say the word, make the change out loud, and circle the picture of the new word. Part 2: read each one aloud too; the children say the word, make the change, and circle the new word. Work with sounds, not letters: in “ship”, /sh/ is one sound. Long vowel sounds are written /ā/, /ē/, /ī/ and /ō/.',
    note: 'Say the sounds, never the letter names: “Change /t/ to /p/”, not “change T to P”. If a child is stuck, say the word slowly, sound by sound, and point to one finger for each sound.',
    plan: { 1: ['pick:3', 'choose:3'], 2: ['pick:2', 'choose2:5'], 3: ['pick:2', 'choose3:6'] },
    pick: {
      say: true, size: 60,
      lead: 'Listen. Make the change. Circle the picture of the new word.',
      items: [
        { q: 'Say log. Change /l/ to /d/. What word?', right: 'animals/dog', wrong: ['reptiles and Amphibians/frog', 'animals/duck'], g: 'dog' },
        { q: 'Say ship. Change /i/ to /ē/. What word?', right: 'farm animals/sheep', wrong: ['vehicles/ship', 'ocean life/shrimp'], g: 'sheep' },
        { q: 'Say cap. Change /p/ to /t/. What word?', right: 'animals/cat', wrong: ['kitchen tools/cup', 'vehicles/car'], g: 'cat' },
        { q: 'Say cub. Change /b/ to /p/. What word?', right: 'kitchen tools/cup', wrong: ['animals/cat', 'animals/duck'], g: 'cup' },
        { q: 'Say luck. Change /l/ to /d/. What word?', right: 'animals/duck', wrong: ['vehicles/truck', 'animals/dog'], g: 'duck' },
        { q: 'Say ten. Add /t/ at the end. What word?', right: 'camping/tent', wrong: ['spring/nest', 'toys/train'], g: 'tent' },
        { q: 'Say led. Add /s/ at the start. What word?', right: 'winter/sled', wrong: ['furniture/bed', 'insects and bugs/snail'], g: 'sled' },
        { q: 'Say rain. Add /t/ at the start. What word?', right: 'toys/train', wrong: ['camping/tent', 'insects and bugs/snail'], g: 'train' },
        { q: 'Say nail. Add /s/ at the start. What word?', right: 'insects and bugs/snail', wrong: ['zoo animals/snake', 'toys/train'], g: 'snail' },
        { q: 'Say mood. Change /d/ to /n/. What word?', right: 'space/moon', wrong: ['kitchen tools/spoon', 'vehicles/boat'], g: 'moon' },
        { q: 'Say coat. Change /k/ to /g/. What word?', right: 'farm animals/goat', wrong: ['vehicles/boat', 'space/moon'], g: 'goat' },
        { q: 'Say ramp. Change /r/ to /l/. What word?', right: 'furniture/lamp', wrong: ['post office/stamp', 'fruits/plum'], g: 'lamp' },
        { q: 'Say bread. Take away /r/. What word?', right: 'furniture/bed', wrong: ['bakery/bread', 'winter/sled'], g: 'bed' },
        { q: 'Say dish. Change /d/ to /f/. What word?', right: 'animals/fish', wrong: ['vehicles/ship', 'animals/duck'], g: 'fish' },
      ],
    },
    // level 1: add or take away a sound at the start or the end (1.2.A.iv)
    choose: {
      lead: 'Your teacher reads each one. Say the word. Add or take away the sound. Circle the new word.',
      items: [
        ['Say cat. Take away /k/. What is left?', 'at', 'hat', 'cat'],
        ['Say an. Add /p/ at the start. What word?', 'pan', 'can', 'an'],
        ['Say ox. Add /b/ at the start. What word?', 'box', 'fox', 'ox'],
        ['Say hand. Take away /h/. What is left?', 'and', 'had', 'hand'],
        ['Say pink. Take away /p/. What is left?', 'ink', 'pin', 'pink'],
        ['Say it. Add /s/ at the start. What word?', 'sit', 'hit', 'it'],
        ['Say seat. Take away /s/. What is left?', 'eat', 'sat', 'seat'],
      ],
    },
    // level 2: change one sound, first, middle or last (1.2.A.iv, vi)
    choose2: {
      lead: 'Your teacher reads each one. Say the word. Change one sound. Circle the new word.',
      items: [
        ['Say mat. Change /m/ to /s/. What word?', 'sat', 'set', 'mat'],
        ['Say pig. Change /p/ to /b/. What word?', 'big', 'bag', 'pig'],
        ['Say top. Change /o/ to /i/. What word?', 'tip', 'tap', 'top'],
        ['Say sun. Change /s/ to /r/. What word?', 'run', 'fun', 'sun'],
        ['Say pan. Change /a/ to /e/. What word?', 'pen', 'pin', 'pan'],
        ['Say bus. Change /s/ to /g/. What word?', 'bug', 'bag', 'bus'],
        ['Say hop. Change /h/ to /m/. What word?', 'mop', 'map', 'hop'],
        ['Say dig. Change /g/ to /sh/. What word?', 'dish', 'dog', 'dig'],
      ],
    },
    // level 3: sounds inside blends, sh and ch, long vowels (1.2.A.vi)
    choose3: {
      lead: 'Your teacher reads each one. Say the word. Make the change. Circle the new word.',
      items: [
        { s: 'Say ship. Change /i/ to /o/. What word?', right: 'shop', wrong: ['chip', 'ship'], g: 'sh' },
        { s: 'Say shop. Change /sh/ to /ch/. What word?', right: 'chop', wrong: ['chip', 'shop'], g: 'sh' },
        { s: 'Say stop. Take away /s/. What is left?', right: 'top', wrong: ['tap', 'stop'] },
        { s: 'Say lap. Add /k/ at the start. What word?', right: 'clap', wrong: ['cap', 'lap'] },
        { s: 'Say rip. Add /t/ at the start. What word?', right: 'trip', wrong: ['tip', 'rip'] },
        { s: 'Say game. Change /g/ to /n/. What word?', right: 'name', wrong: ['gate', 'game'] },
        { s: 'Say boat. Change /ō/ to /ī/. What word?', right: 'bite', wrong: ['bat', 'boat'] },
        { s: 'Say slip. Take away /l/. What is left?', right: 'sip', wrong: ['lip', 'slip'] },
        { s: 'Say snack. Take away /n/. What is left?', right: 'sack', wrong: ['snap', 'snack'] },
      ],
    },
  },

  'G1-883': {
    lines: 'ELAR.1.2.F develop handwriting by printing words, sentences, and answers legibly leaving appropriate spaces between words.',
    teach: 'Show a finger space: put one finger after a word, then start the next word. Read each choice aloud and ask: “Can you see where each word ends?” Then the children copy the sentences in their best printing, with a finger space between words.',
    plan: { 1: ['learn', 'choose:3', 'write'], 2: ['choose:3', 'write2'], 3: ['choose:3', 'write3'] },
    learn: { title: 'Finger spaces', lines: ['Put one finger after each word. Then write the next word.', 'Words that touch are hard to read: Icanrun.', 'A finger space makes it easy: I can run.'] },
    choose: {
      lead: 'Which sentence has a finger space between the words? Check it.', boxes: true,
      items: [
        { s: 'Which one has finger spaces?', right: 'The dog can run.', wrong: ['Thedog canrun.', 'The do gcan run.'] },
        { s: 'Which one is easy to read?', right: 'I see a red bus.', wrong: ['Isee a redbus.', 'I se ea red bus.'] },
        { s: 'Which one is printed well?', right: 'We like to play.', wrong: ['Welike to play.', 'We lik eto play.'] },
        { s: 'Which one has a space after each word?', right: 'My cat is big.', wrong: ['Mycat isbig.', 'My ca tis big.'] },
        { s: 'Which one shows where each word ends?', right: 'Can you hop?', wrong: ['Canyou hop?', 'Ca nyou hop?'] },
        { s: 'Which one can you read with no trouble?', right: 'Mom has a hat.', wrong: ['Momhas a hat.', 'Mo mhas a hat.'] },
      ],
    },
    write: { frames: [
      { prompt: 'Copy the sentence in your best printing: The sun is hot.', rows: 1, accept: 'The sun is hot. — copied with a finger space between words, a capital T and a period' },
      { prompt: 'Copy the sentence in your best printing: I can see a frog.', rows: 1, accept: 'I can see a frog. — copied with a finger space between words, a capital I and a period' },
    ] },
    write2: { frames: [
      { prompt: 'Copy the two sentences in your best printing: My dog is fast. He can jump.', rows: 2, accept: 'My dog is fast. He can jump. — copied with finger spaces, capitals at the start and periods' },
      { prompt: 'Copy the two sentences in your best printing: We went to the park. It was fun.', rows: 2, accept: 'We went to the park. It was fun. — copied with finger spaces, capitals at the start and periods' },
    ] },
    write3: { frames: [
      { prompt: 'Answer in two full sentences, with finger spaces: What do you like to eat? What do you like to drink?', rows: 3, accept: 'two full sentences the child chooses (for example: I like to eat apples. I like to drink milk.), with finger spaces, capitals and periods' },
      { prompt: 'Answer in two full sentences, with finger spaces: What do you like to play? Who do you play with?', rows: 3, accept: 'two full sentences the child chooses (for example: I like to play tag. I play with my sister.), with finger spaces, capitals and periods' },
    ] },
  },

  /* ---------------------------------------------------------------- g1-reading-sentences-and-stories */
  'G1-884': {
    lines: 'ELAR.1.6.A establish purpose for reading assigned and self-selected texts with adult assistance; ELAR.1.6.C make and correct or confirm predictions using text features, characteristics of genre, and structures with adult assistance.',
    teach: 'Before reading: look at the title and the picture together. Ask “Why will we read this? What do you think will happen?” The children write or draw a guess. Then they read the story (read it aloud with children who need it) and check: was the guess right, or do we fix it?',
    plan: { 1: ['pre', 'text:2'], 2: ['pre', 'text:3'], 3: ['pre', 'text:2', 'tw'] },
    text: {
      lead: 'Read the story. Then circle the answer.',
      texts: [
        { title: 'The Big Race', pic: 'animals/turtle', lines: ['Turtle and Rabbit had a race to the big tree.', 'Rabbit ran fast and then stopped to take a nap.', 'Turtle walked and walked. She did not stop.', 'Rabbit woke up and ran, but it was too late.', 'Turtle was at the tree first!'],
          pre: { draw: true, h: 90, prompt: 'Look at the title and the picture. What do you think will happen? Draw your guess.', accept: 'any guess from the title and the picture (for example: a turtle is in a race)' },
          qs: [
            { s: 'Why would you read this story?', right: 'to enjoy a story', wrong: ['to learn how to run', 'to find a word'], ev: '*', must: true },
            { s: 'Where did the race end?', right: 'at the big tree', wrong: ['at the pond', 'at Rabbit’s house'], ev: 'to the big tree' },
            { s: 'What did Rabbit do in the race?', right: 'took a nap', wrong: ['helped Turtle', 'went home'], ev: 'stopped to take a nap' },
            { s: 'Who won the race?', right: 'Turtle', wrong: ['Rabbit', 'no one'], ev: 'Turtle was at the tree first!' },
          ],
          w: { prompt: 'Was your guess right? Write what really happened.', rows: 2, accept: 'what really happened, in the child’s words: Rabbit stopped to take a nap and Turtle got to the tree first (for example: “Turtle won the race.”)' } },
        { title: 'A Surprise for Dad', pic: 'bakery/cake', lines: ['Kim and Mom got up early.', 'They made a cake with pink frosting.', 'Kim put strawberries on top.', 'When Dad came into the kitchen, they sang a song.', 'Dad smiled. “What a sweet surprise!” he said.'],
          pre: { draw: true, h: 90, prompt: 'Look at the title and the picture. What do you think will happen? Draw your guess.', accept: 'any guess from the title and the picture (for example: a family makes a cake for Dad)' },
          qs: [
            { s: 'Why would you read this story?', right: 'to enjoy a story', wrong: ['to learn to bake', 'to find a map'], ev: '*', must: true },
            { s: 'What did Kim and Mom make?', right: 'a cake', wrong: ['a card', 'pancakes'], ev: 'They made a cake' },
            { s: 'What color was the frosting?', right: 'pink', wrong: ['blue', 'white'], ev: 'pink frosting' },
            { s: 'Why did they sing a song?', right: 'to surprise Dad', wrong: ['to say sorry', 'to wake up Mom'], ev: 'What a sweet surprise!' },
          ],
          w: { prompt: 'Was your guess right? Write what really happened.', rows: 2, accept: 'what really happened, in the child’s words: Kim and Mom made a cake with pink frosting and sang to surprise Dad (for example: “They made Dad a cake.”)' } },
        { title: 'Ben and the Kite', pic: 'toys/kite', lines: ['Ben took his new kite to the park.', 'The wind was strong. Up went the kite!', 'Then the kite got stuck in a tall tree.', 'A girl named Rosa had a long stick.', 'She helped Ben get his kite down. Now they fly kites together.'],
          pre: { draw: true, h: 90, prompt: 'Look at the title and the picture. What do you think will happen? Draw your guess.', accept: 'any guess from the title and the picture (for example: a boy flies a kite)' },
          qs: [
            { s: 'Why would you read this story?', right: 'to enjoy a story', wrong: ['to learn facts', 'to make a kite'], ev: '*', must: true },
            { s: 'Where did Ben fly his kite?', right: 'at the park', wrong: ['at school', 'in his yard'], ev: 'to the park' },
            { s: 'What went wrong?', right: 'It got stuck.', wrong: ['It broke.', 'It rained.'], ev: 'got stuck in a tall tree' },
            { s: 'What did Rosa use to help?', right: 'a long stick', wrong: ['a tall ladder', 'a new kite'], ev: 'had a long stick' },
          ],
          w: { prompt: 'Was your guess right? Write what really happened.', rows: 2, accept: 'what really happened, in the child’s words: the kite got stuck in a tall tree and Rosa helped Ben get it down with a long stick (for example: “Rosa helped get the kite down.”)' } },
        { title: 'Lily’s Garden', pic: 'spring/watering_can', lines: ['Lily planted three seeds in a pot.', 'Every day, she gave them water.', 'After a week, she saw tiny green leaves.', 'After a month, big yellow flowers opened.', 'Lily gave one flower to her grandma.'],
          pre: { draw: true, h: 90, prompt: 'Look at the title and the picture. What do you think will happen? Draw your guess.', accept: 'any guess from the title and the picture (for example: a girl grows plants)' },
          qs: [
            { s: 'Why would you read this story?', right: 'to enjoy a story', wrong: ['to learn to count', 'to find a game'], ev: '*', must: true },
            { s: 'How many seeds did Lily plant?', right: 'three', wrong: ['one', 'nine'], ev: 'three seeds' },
            { s: 'What did Lily see after a week?', right: 'tiny green leaves', wrong: ['big flowers', 'a bug'], ev: 'tiny green leaves' },
            { s: 'Who got a flower?', right: 'her grandma', wrong: ['her teacher', 'her dog'], ev: 'to her grandma' },
          ],
          w: { prompt: 'Was your guess right? Write what really happened.', rows: 2, accept: 'what really happened, in the child’s words: Lily watered her seeds, they grew into big yellow flowers, and she gave one to her grandma (for example: “Lily grew flowers.”)' } },
      ],
    },
  },

  'G1-885': {
    lines: 'ELAR.1.6.D create mental images to deepen understanding with adult assistance; ELAR.1.6.I monitor comprehension and make adjustments such as re-reading, using background knowledge, checking for visual cues, and asking questions when understanding breaks down.',
    teach: 'Read the text slowly while the children close their eyes and make a picture in their minds. Ask: “Which words helped you see it?” Then they draw what they saw. For the fix-up part, ask: “What can a good reader do when it stops making sense?”',
    plan: { 1: ['text:2', 'draw'], 2: ['text:2', 'choose:2', 'draw'], 3: ['text:3', 'choose:3'] },
    text: {
      lead: 'Read. Make a picture in your mind. Then circle the answer.',
      texts: [
        { title: 'At the Pond', eg: 'frog, leaf', lines: ['A little green frog sat on a big round leaf.', 'The sun was hot and the water was still.', 'A blue dragonfly zoomed over the frog’s head.', 'Splash! The frog jumped into the cool water.'],
          qs: [
            { s: 'What did the frog sit on?', right: 'a big round leaf', wrong: ['a rock', 'a log'], ev: 'a big round leaf' },
            { s: 'Which words help you see the dragonfly?', right: 'blue, zoomed', wrong: ['hot, still', 'cool water'], ev: 'A blue dragonfly zoomed' },
            { s: 'Which word helps you hear the jump?', right: 'Splash!', wrong: ['little', 'round'], ev: 'Splash!' },
          ] },
        { title: 'Snow Day', eg: 'snowman, mittens', lines: ['Soft white snow covered the whole yard.', 'Maya wore a red hat and fuzzy mittens.', 'She rolled three snowballs, one big, one middle and one small.', 'Her snowman had a long orange carrot nose.'],
          qs: [
            { s: 'What color was Maya’s hat?', right: 'red', wrong: ['bright white', 'orange'], ev: 'a red hat' },
            { s: 'Which words help you see the snow?', right: 'soft white', wrong: ['long orange', 'one small'], ev: 'Soft white snow' },
            { s: 'How many snowballs did Maya roll?', right: 'three', wrong: ['two', 'one'], ev: 'three snowballs' },
          ] },
        { title: 'The Bakery', eg: 'cookies, oven', lines: ['Warm bread sat on the shelf.', 'The bakery smelled sweet, like cinnamon.', 'A tray of round cookies came out of the hot oven.', 'Grandpa bought six cookies, and we ate one each on the way home.'],
          qs: [
            { s: 'What did the bakery smell like?', right: 'cinnamon', wrong: ['flowers', 'rain'], ev: 'like cinnamon' },
            { s: 'Which words help you see the cookies?', right: 'a tray of round cookies', wrong: ['warm bread', 'on the shelf'], ev: 'A tray of round cookies' },
            { s: 'Where did the cookies come from?', right: 'the hot oven', wrong: ['a box from the store', 'the shelf'], ev: 'out of the hot oven' },
          ] },
        { title: 'The Storm', eg: 'clouds, blanket', lines: ['Dark gray clouds filled the sky.', 'Boom! Thunder shook the windows.', 'Big drops of rain tapped on the roof.', 'Sam and his dog sat close together under a soft blanket.'],
          qs: [
            { s: 'What color were the clouds?', right: 'dark gray', wrong: ['bright white', 'pink'], ev: 'Dark gray clouds' },
            { s: 'Which word helps you hear the thunder?', right: 'Boom!', wrong: ['soft', 'close'], ev: 'Boom!' },
            { s: 'Where did Sam and his dog sit?', right: 'under a blanket', wrong: ['on the roof', 'in the rain'], ev: 'under a soft blanket' },
          ] },
      ],
    },
    choose: {
      lead: 'The reading stopped making sense. What can you do? Circle.',
      items: [
        ['You read “The frog sat on a lily pad.” You do not know “lily pad.”', 'look at the picture', 'skip to the next page', 'stop reading'],
        ['You forgot what happened at the start.', 'read it again', 'close the book', 'guess the end'],
        ['You do not know why the girl is sad.', 'ask a question', 'read faster', 'skip to the end'],
        ['A word does not sound right when you read it.', 'go back and reread', 'read faster and faster', 'stop reading'],
        ['The story is about a farm. You do not know what a barn is for.', 'think of what you know', 'skip the page', 'close the book and stop'],
        ['You read the page, but you cannot say what it was about.', 'read it again', 'turn the page', 'read faster'],
      ],
    },
    draw: { frames: [
      { h: 120, prompt: 'Draw the picture you made in your mind. Label two things with words from the text.', accept: 'a drawing that matches the text read, with two labels taken from the text (for example: {eg})' },
      { h: 120, prompt: 'Draw what you saw in your mind. Write one word from the text that helped you see it.', accept: 'a drawing that matches the text read, with one helping word from the text' },
    ] },
  },

  /* ---------------------------------------------------------------- g1-reading-stories-characters-and-lessons */
  'G1-886': {
    lines: 'ELAR.1.6.E make connections to personal experiences, ideas in other texts, and society with adult assistance; ELAR.1.7.A describe personal connections to a variety of sources; ELAR.1.7.B write brief comments on literary or informational texts; ELAR.1.7.E interact with sources in meaningful ways such as illustrating or writing.',
    teach: 'Read the story together. Talk about connections first: “This reminds me of …” — a time in your life, another book, or something in our town. Then the children check the connection, write a short comment about the story and draw.',
    plan: { 1: ['text:1', 'draw'], 2: ['text:2', 'tw'], 3: ['text:2', 'tw', 'draw'] },
    text: {
      boxes: true,
      lead: 'Which one is a connection? Check it.',
      texts: [
        { title: 'The Lost Tooth', pic: 'body parts/tooth', lines: ['Mia’s tooth was loose. She wiggled it all day.', 'At lunch, she bit into an apple. Out came the tooth!', 'Mia put the tooth in a little box.', 'That night she smiled a big gap-tooth smile.'],
          qs: [
            { s: 'Which one is a connection to your own life?', right: 'I lost a tooth eating corn.', wrong: ['Mia bit an apple.', 'My book has 20 pages.'], ev: '*' },
            { s: 'Which one connects the story to another book?', right: 'In another book, a boy lost a tooth too.', wrong: ['Mia bit into an apple, and out came her tooth.', 'I read this book on Monday.'], ev: '*' },
          ],
          w: { prompt: 'Write a comment about the story. Start with: I liked the part when …', rows: 2, accept: 'a short comment about a real part of the story (for example: I liked the part when the tooth came out in the apple.)' } },
        { title: 'New Kid', pic: 'classroom/backpack', lines: ['Omar was new at school. He did not know anyone.', 'At recess, he sat on a bench alone.', 'A girl named June came over with a ball.', '“Do you want to play?” she asked. Omar smiled and said yes.'],
          qs: [
            { s: 'Which one is a connection to your own life?', right: 'I felt shy on my first day too.', wrong: ['Omar sat alone on a bench at recess.', 'My backpack is blue.'], ev: '*' },
            { s: 'Which one connects the story to our world?', right: 'Many kids move to new schools.', wrong: ['June asked Omar to play ball with her.', 'I like to eat grapes.'], ev: '*' },
          ],
          w: { prompt: 'Write a comment about the story. Start with: I think June was … because …', rows: 2, accept: 'a short comment with a reason from the story (for example: I think June was kind because she asked Omar to play.)' } },
        { title: 'Grandpa’s Garden', pic: 'vegetables/tomato', lines: ['Every summer, Lucy helps Grandpa in his garden.', 'They pull weeds and water the plants.', 'Lucy’s job is to pick the red tomatoes.', 'At dinner, they eat a salad from the garden.'],
          qs: [
            { s: 'Which one is a connection to your own life?', right: 'I help my aunt water her plants.', wrong: ['Lucy picks red tomatoes in her garden.', 'My shoes are new.'], ev: '*' },
            { s: 'Which one connects the story to our world?', right: 'Many families grow food in gardens.', wrong: ['They ate a salad.', 'I can ride a bike.'], ev: '*' },
          ],
          w: { prompt: 'Write a comment about the story. Start with: This story reminds me of …', rows: 2, accept: 'a short comment that links the story to the child’s life, another book or the world (for example: This story reminds me of my mom’s garden.)' } },
        { title: 'The Big Game', pic: 'toys/ball', lines: ['Leo’s team had a big soccer game on Saturday.', 'Leo kicked the ball, but it went too far.', 'His team lost the game.', 'Leo’s coach said, “You played hard. That is what counts.”'],
          qs: [
            { s: 'Which one is a connection to your own life?', right: 'My team lost a game once.', wrong: ['Leo kicked the ball.', 'I have a cat named Max.'], ev: '*' },
            { s: 'Which one connects the story to another book?', right: 'In another book, a girl lost a race but felt proud.', wrong: ['The coach talked to Leo.', 'I read this book after lunch.'], ev: '*' },
          ],
          w: { prompt: 'Write a comment about the story. Start with: My favorite part was … because …', rows: 2, accept: 'a short comment naming a real part of the story with a reason (for example: My favorite part was when the coach said he played hard because it was kind.)' } },
      ],
    },
    draw: { frames: [
      { h: 110, prompt: 'Draw your connection to the story. Write one word to label it.', accept: 'a drawing of a real connection (the child’s life, another book or the world) with one label' },
      { h: 110, prompt: 'Draw your favorite part of the story. Write one word to label it.', accept: 'a drawing of a real part of the story with one label' },
    ] },
  },

  'G1-887': {
    lines: 'ELAR.1.6.F make inferences and use evidence to support understanding with adult assistance.',
    teach: 'An inference is a smart guess from clues in the text plus what we know. Read each story together. For every answer, ask: “How do you know? Show me the clue.” The children underline the clue.',
    plan: { 1: ['learn', 'text:3'], 2: ['text:4'], 3: ['text:4', 'tw'] },
    learn: { title: 'Clues + what I know = a smart guess', lines: ['The text says: Dad put on his coat and took an umbrella.', 'I know: we use umbrellas when it rains.', 'My smart guess: it is raining outside.'] },
    text: {
      lead: 'Read. Use the clues. Circle the best answer.',
      texts: [
        { title: 'The Kitchen', pic: 'kitchen tools/pan', lines: ['Mom put on her apron.', 'She cracked two eggs into a bowl.', 'The pan was hot on the stove.', 'Soon, the kitchen smelled good.'],
          qs: [
            { s: 'What is Mom doing?', right: 'cooking', wrong: ['sleeping', 'reading'], ev: 'The pan was hot on the stove.' },
            { s: 'Which meal is it most likely?', right: 'breakfast', wrong: ['a picnic', 'a snack at the park'], ev: 'two eggs' },
            { s: 'Why did Mom put on her apron?', right: 'to keep clean', wrong: ['to go outside', 'to go to bed'], ev: 'Mom put on her apron.' },
            { s: 'How do you know the food is good?', right: 'It smelled good.', wrong: ['The bowl was big.', 'Mom was tired.'], ev: 'the kitchen smelled good' },
          ],
          w: { prompt: 'What will Mom do next? Write your guess and one clue.', rows: 2, accept: 'a guess that fits the clues (she will cook the eggs, eat breakfast) with a clue from the text' } },
        { title: 'Wet Paws', pic: 'animals/dog', lines: ['Rex ran in from the yard.', 'His paws left muddy prints on the floor.', 'Water dripped from his fur.', 'Dad got a big towel.'],
          qs: [
            { s: 'What is the weather like?', right: 'rainy', wrong: ['sunny and dry', 'windy'], ev: 'Water dripped from his fur.' },
            { s: 'Why did Dad get a towel?', right: 'to dry Rex', wrong: ['to take a bath', 'to clean a cup'], ev: 'Dad got a big towel.' },
            { s: 'Which clue tells you the yard is wet?', right: 'muddy prints', wrong: ['a big towel', 'ran in'], ev: 'muddy prints' },
            { s: 'How might Dad feel about the floor?', right: 'not happy', wrong: ['excited', 'sleepy'], ev: 'muddy prints on the floor' },
          ],
          w: { prompt: 'What will Dad do next? Write your guess and one clue.', rows: 2, accept: 'a guess that fits the clues (dry Rex, clean the floor) with a clue from the text' } },
        { title: 'The Bus Stop', pic: 'vehicles/school_bus', lines: ['Ana put on her backpack.', 'She held her lunch box.', 'She waited at the corner with other kids.', 'A big yellow bus came down the street.'],
          qs: [
            { s: 'Where is Ana going?', right: 'to school', wrong: ['to bed', 'to the beach'], ev: 'A big yellow bus' },
            { s: 'What time of day is it most likely?', right: 'morning', wrong: ['night', 'bedtime'], ev: 'She held her lunch box.' },
            { s: 'Which clue tells you Ana is going to school?', right: 'a big yellow bus', wrong: ['the corner', 'the street'], ev: 'A big yellow bus' },
            { s: 'Why did she hold a lunch box?', right: 'to eat lunch later', wrong: ['to play ball', 'to carry a pet'], ev: 'her lunch box' },
          ],
          w: { prompt: 'What will Ana do next? Write your guess and one clue.', rows: 2, accept: 'a guess that fits the clues (get on the bus, go to school) with a clue from the text' } },
        { title: 'Birthday Box', pic: 'christmas/present', lines: ['Sam got a box with a big red bow.', 'He shook it. Something inside went click, click.', 'He tore off the paper and smiled.', '“Thank you, Aunt Rosa!” he said.'],
          qs: [
            { s: 'What is the box?', right: 'a gift', wrong: ['a lunch box', 'a toy chest'], ev: 'a big red bow' },
            { s: 'How does Sam feel?', right: 'happy', wrong: ['angry', 'scared'], ev: 'smiled' },
            { s: 'Who gave Sam the box?', right: 'Aunt Rosa', wrong: ['his teacher', 'his dog'], ev: 'Thank you, Aunt Rosa!' },
            { s: 'Which clue tells you Sam likes it?', right: 'He smiled.', wrong: ['He shook it.', 'It went click.'], ev: 'smiled' },
          ],
          w: { prompt: 'What could be in the box? Write your guess and one clue.', rows: 2, accept: 'a guess that fits the clues (a toy with parts that click, like blocks or a game) with the clue “click, click”' } },
      ],
    },
  },

  'G1-888': {
    lines: 'ELAR.1.9.C discuss elements of drama such as characters and setting.',
    teach: 'A play is a story people act out. Show the parts: the list of characters, the setting line in parentheses, and each character’s name before the words they say. Read the play together with children taking the parts.',
    plan: { 1: ['text:3'], 2: ['text:4'], 3: ['text:4', 'tw'] },
    text: {
      aloud: false,
      lead: 'Read the play. Circle the answer.',
      texts: [
        { title: 'The Lost Mitten', kind: 'Characters: Fox, Owl, Bear', play: [[null, 'Setting: a snowy forest, in the morning.'], ['Fox', 'Brr! I lost my red mitten. My paw is cold.'], ['Owl', 'Whoo! I saw something red by the big rock.'], ['Bear', 'I will help you look, Fox.'], [null, 'Fox and Bear look by the rock.'], ['Fox', 'Here it is! Thank you, Owl and Bear!']],
          qs: [
            { s: 'Who are the characters?', right: 'Fox, Owl and Bear', wrong: ['Fox and a girl', 'Fox, Owl and a fish'], ev: 'Characters: Fox, Owl, Bear' },
            { s: 'What is the setting?', right: 'a snowy forest', wrong: ['a sunny sandy beach', 'a school'], ev: 'a snowy forest' },
            { s: 'Who saw something red?', right: 'Owl', wrong: ['Bear', 'Fox'], ev: 'I saw something red' },
            { s: 'What does (Fox and Bear look by the rock.) tell?', right: 'what the actors do', wrong: ['what Fox says to Owl', 'the title'], ev: 'Fox and Bear look by the rock.' },
            { s: 'When does the play happen?', right: 'in the morning', wrong: ['late at night', 'at lunch'], ev: 'in the morning' },
          ],
          w: { prompt: 'Write one more line for Bear. Start with Bear’s name.', rows: 2, accept: 'a line that starts with “Bear:” and fits the play (for example: Bear: Now let’s have a snack!)' } },
        { title: 'Lunch at the Park', kind: 'Characters: Mia, Dad, a Duck', play: [[null, 'Setting: a park by a pond, at noon.'], ['Mia', 'Dad, I am so hungry!'], ['Dad', 'Let’s sit on this bench and eat.'], ['Duck', 'Quack, quack!'], ['Mia', 'Look, Dad! The duck wants lunch too.'], ['Dad', 'We will feed the ducks bird seed, not bread.']],
          qs: [
            { s: 'Who are the characters?', right: 'Mia, Dad and a duck', wrong: ['Mia and Mom', 'Mia, Mom and a puppy'], ev: 'Characters: Mia, Dad, a Duck' },
            { s: 'What is the setting?', right: 'a park by a pond', wrong: ['a farm by a barn', 'a store'], ev: 'a park by a pond' },
            { s: 'Who says, “Quack, quack!”?', right: 'the duck', wrong: ['Mia', 'Dad'], ev: 'Quack, quack!' },
            { s: 'Where do Mia and Dad sit?', right: 'on a bench', wrong: ['on the grass', 'in the car'], ev: 'sit on this bench' },
            { s: 'When does the play happen?', right: 'at noon', wrong: ['late at night', 'in the morning'], ev: 'at noon' },
          ],
          w: { prompt: 'Write one more line for Mia. Start with Mia’s name.', rows: 2, accept: 'a line that starts with “Mia:” and fits the play (for example: Mia: Can I throw the seeds?)' } },
        { title: 'The Class Pet', kind: 'Characters: Ms. Ray, Jon, Ava', play: [[null, 'Setting: a classroom, on Friday afternoon.'], ['Ms. Ray', 'Who will take our hamster home this weekend?'], ['Jon', 'Me! Me! I will feed him every day.'], ['Ava', 'I took him home last week. Jon can have a turn.'], ['Ms. Ray', 'Thank you, Ava. Jon, here is his food.']],
          qs: [
            { s: 'Who are the characters?', right: 'Ms. Ray, Jon and Ava', wrong: ['Jon, Ava and their mom', 'Ava and a cat'], ev: 'Characters: Ms. Ray, Jon, Ava' },
            { s: 'What is the setting?', right: 'a classroom', wrong: ['a pet store', 'a park'], ev: 'a classroom' },
            { s: 'Who will take the hamster home?', right: 'Jon', wrong: ['Ava', 'Ms. Ray'], ev: 'Jon can have a turn.' },
            { s: 'Who took the hamster home last week?', right: 'Ava', wrong: ['Jon', 'Ms. Ray'], ev: 'I took him home last week.' },
            { s: 'When does the play happen?', right: 'on Friday afternoon', wrong: ['on Monday morning', 'late at night'], ev: 'on Friday afternoon' },
          ],
          w: { prompt: 'Write one more line for Ava. Start with Ava’s name.', rows: 2, accept: 'a line that starts with “Ava:” and fits the play (for example: Ava: Have fun with him, Jon!)' } },
        { title: 'The Rainy Day', kind: 'Characters: Grandma, Leo, Cat', play: [[null, 'Setting: a living room, on a rainy day.'], ['Leo', 'Grandma, it is raining. I cannot play outside.'], ['Grandma', 'Let’s build a fort with blankets!'], ['Cat', 'Meow!'], [null, 'Cat jumps into the fort.'], ['Leo', 'Ha! Cat likes our fort too!']],
          qs: [
            { s: 'Who are the characters?', right: 'Grandma, Leo and Cat', wrong: ['Leo and Dad', 'Grandma and a dog'], ev: 'Characters: Grandma, Leo, Cat' },
            { s: 'What is the setting?', right: 'a living room', wrong: ['a garden', 'a beach'], ev: 'a living room' },
            { s: 'Why can’t Leo play outside?', right: 'It is raining.', wrong: ['It is night.', 'He is sick.'], ev: 'it is raining' },
            { s: 'What does (Cat jumps into the fort.) tell?', right: 'what the actors do', wrong: ['what Leo says', 'the title'], ev: 'Cat jumps into the fort.' },
            { s: 'Who jumps into the fort?', right: 'Cat', wrong: ['Grandma', 'Leo'], ev: 'Cat jumps into the fort.' },
          ],
          w: { prompt: 'Write one more line for Grandma. Start with Grandma’s name.', rows: 2, accept: 'a line that starts with “Grandma:” and fits the play (for example: Grandma: Let’s read a book in our fort.)' } },
      ],
    },
  },

  /* ---------------------------------------------------------------- g1-reading-informational-texts-closely */
  'G1-889': {
    lines: 'ELAR.1.9.D.iii organizational patterns such as chronological order and description with adult assistance; ELAR.1.10.B discuss how the use of text structure contributes to the author’s purpose.',
    teach: 'Two ways authors organize facts: in time order (first, next, then, last) or by describing (what it looks like, what it has, what it does). Read each text and ask: “How did the author organize it? Why?”',
    plan: { 1: ['learn', 'text:2'], 2: ['text:3', 'order'], 3: ['text:3', 'tw'] },
    learn: { title: 'How is the text organized?', lines: ['**Time order:** first, next, then, last. It tells how something happens or grows.', '**Description:** it tells what something looks like, has and does.'] },
    text: {
      lead: 'Read. Circle the answer.',
      texts: [
        { title: 'How a Frog Grows', pic: 'reptiles and Amphibians/frog', lines: ['First, a frog lays eggs in the water.', 'Next, tadpoles come out of the eggs.', 'Then, the tadpoles grow legs.', 'Last, they become frogs and hop onto land.'],
          qs: [
            { s: 'How is this text organized?', right: 'in time order', wrong: ['by describing', 'by rhyming'], ev: 'First, a frog lays eggs' },
            { s: 'Which words show the order?', right: 'first, next, then, last', wrong: ['eggs, legs', 'water, land'], ev: 'Next, tadpoles' },
            { s: 'Why did the author use time order?', right: 'to show how it grows', wrong: ['to tell a joke', 'to name ponds'], ev: '*' },
          ],
          w: { prompt: 'Write what happens after the tadpoles grow legs. Use a time-order word.', rows: 2, accept: 'Then or Last, they become frogs and hop onto land (any sentence with a time-order word and the right step)' } },
        { title: 'Zebras', pic: 'animals/zebra', lines: ['A zebra looks like a horse with stripes.', 'It has black and white stripes all over its body.', 'It has a short mane on its neck.', 'A zebra eats grass and runs very fast.'],
          qs: [
            { s: 'How is this text organized?', right: 'by describing', wrong: ['in time order', 'by rhyming'], ev: 'looks like a horse with stripes' },
            { s: 'What does a zebra look like?', right: 'a horse with stripes', wrong: ['a big cat', 'a small dog'], ev: 'a horse with stripes' },
            { s: 'Why did the author write this text?', right: 'to describe zebras', wrong: ['to teach drawing', 'to tell a story'], ev: '*' },
          ],
          w: { prompt: 'Write one more describing sentence about zebras. Use a fact from the text.', rows: 2, accept: 'a describing fact from the text (for example: A zebra has black and white stripes. It eats grass.)' } },
        { title: 'Making a Sandwich', pic: 'At the Supermarket/bread', lines: ['First, take two slices of bread.', 'Next, spread jam on one slice.', 'Then, add sliced bananas.', 'Last, put the other slice on top. Time to eat!'],
          qs: [
            { s: 'How is this text organized?', right: 'in time order', wrong: ['by describing', 'by rhyming'], ev: 'First, take two slices' },
            { s: 'What do you do after the jam?', right: 'add bananas', wrong: ['take the bread', 'eat it'], ev: 'Then, add sliced bananas.' },
            { s: 'Why did the author use time order?', right: 'to show the steps', wrong: ['to sell bread', 'to make you laugh'], ev: '*' },
          ],
          w: { prompt: 'Write the first step again in your own words.', rows: 2, accept: 'First, take (get) two slices of bread.' } },
        { title: 'Owls', pic: 'forest creatures/owl', lines: ['An owl is a bird with big round eyes.', 'It has soft feathers and sharp claws.', 'Its head can turn far around.', 'Owls hunt for food at night.'],
          qs: [
            { s: 'How is this text organized?', right: 'by describing', wrong: ['in time order', 'by rhyming'], ev: 'a bird with big round eyes' },
            { s: 'What kind of eyes does an owl have?', right: 'big and round', wrong: ['small and blue', 'long and thin'], ev: 'big round eyes' },
            { s: 'Why did the author write this text?', right: 'to describe owls', wrong: ['to show steps', 'to tell a story'], ev: '*' },
          ],
          w: { prompt: 'Write one more describing sentence about owls. Use a fact from the text.', rows: 2, accept: 'a describing fact from the text (for example: An owl has soft feathers and sharp claws.)' } },
      ],
    },
    order: { lists: [
      { head: 'How does a seed grow?', steps: ['A seed is planted in soil.', 'A sprout comes up.', 'Leaves grow on the stem.', 'A flower opens.'] },
      { head: 'How do you wash a dog?', steps: ['Get the dog wet.', 'Rub on dog soap.', 'Rinse off the soap.', 'Dry the dog with a towel.'] },
    ] },
  },

  'G1-890': {
    lines: 'ELAR.1.9.F recognize characteristics of multimodal and digital texts.',
    teach: 'Look at a web page or an app together if you can. Name the parts: a heading, a picture with a caption, a link or button to click, a video with sound. Read each question together.',
    plan: { 1: ['learn', 'choose:3'], 2: ['choose:3', 'match:3'], 3: ['choose:3', 'match:4'] },
    learn: { title: 'Parts of a digital text', pic: 'classroom/computer', lines: ['**Heading:** big words that tell what the page is about.', '**Caption:** words under a picture that tell about it.', '**Link or button:** you click it to go to another page.', '**Video:** moving pictures with sound.', '**Multimodal:** a text that uses words, pictures and sound together.'] },
    choose: {
      lead: 'Read. Circle the answer.',
      items: [
        ['What do you do with a link?', 'click it', 'color it', 'eat it'],
        ['Where is a caption?', 'under a picture', 'on the cover', 'in a song'],
        ['What does a heading tell?', 'what a part is about', 'who made it', 'what time it is'],
        ['A multimodal text uses words, pictures and sound together. Which one is multimodal?', 'a video with words', 'a word list', 'a song'],
        ['Which one has moving pictures and sound?', 'a video', 'a poster', 'a letter'],
        ['What can a button on a screen do?', 'open a new page', 'make it heavy', 'turn it brown'],
        ['A web page about whales has a whale sound you can play. What does the sound do?', 'lets you hear it', 'numbers the page', 'shows a map'],
      ],
    },
    match: {
      lead: 'What is each part for? Circle.',
      items: [
        ['a heading', 'tells what the page is about'],
        ['a caption', 'tells about a picture'],
        ['a link', 'takes you to another page'],
        ['a video', 'shows moving pictures'],
        ['a map', 'shows where places are'],
        ['a search box', 'helps you find a topic'],
      ],
    },
  },

  /* ---------------------------------------------------------------- g1-writing-stories-opinions-and-facts */
  'G1-891': {
    lines: 'ELAR.1.11.D.x correct spelling of words with grade-appropriate orthographic patterns and rules and high-frequency words with adult assistance; ELAR.1.11.E publish and share writing.',
    teach: 'Read each sentence aloud. Which word does not look right? The children circle it and write it the right way. Then talk about publishing: make a clean copy and share it with someone who will enjoy it.',
    plan: { 1: ['fix:3', 'choose:2'], 2: ['fix:3', 'choose:3'], 3: ['fix:3', 'checklist'] },
    fix: {
      minLen: 1,
      items: [
        { s: 'I like to plai with my dog.', bad: 'plai', good: 'play' },
        { s: 'We went to the park yesterdey.', bad: 'yesterdey', good: 'yesterday' },
        { s: 'My cat is very fluffee.', bad: 'fluffee', good: 'fluffy' },
        { s: 'The frog can jumpp high.', bad: 'jumpp', good: 'jump' },
        { s: 'Thay ran to the bus.', bad: 'Thay', good: 'They' },
        { s: 'I sed hello to my friend.', bad: 'sed', good: 'said' },
        { s: 'We saw a big shipp.', bad: 'shipp', good: 'ship' },
        { s: 'Mom made a cak for me.', bad: 'cak', good: 'cake' },
        { s: 'The fish swims in the lak.', bad: 'lak', good: 'lake' },
        { s: 'Wen can we go home?', bad: 'Wen', good: 'When' },
        { s: 'I have tu books.', bad: 'tu', good: 'two' },
        { s: 'The bird sat in a tre.', bad: 'tre', good: 'tree' },
        { s: 'He has a new bik.', bad: 'bik', good: 'bike' },
        { s: 'We sing a song evry day.', bad: 'evry', good: 'every' },
      ],
    },
    choose: {
      lead: 'Who would enjoy reading your work? Circle the best one.',
      items: [
        ['You wrote a thank-you note for the bus driver.', 'the bus driver', 'a baby in a crib', 'a dog'],
        ['You wrote a story about your trip to see Grandma.', 'Grandma', 'the mail carrier', 'a baby'],
        ['You wrote facts about frogs for our class book.', 'your classmates', 'a frog in a pond', 'a baby'],
        ['You made a get-well card for a friend.', 'your sick friend', 'the principal’s cat', 'a baby'],
        ['You wrote a poem for Mother’s Day.', 'your mom or a caregiver', 'the bus driver', 'a frog'],
      ],
    },
    checklist: { lists: [
      { title: 'Before I publish my story', items: ['I fixed the spelling.', 'I have a capital at the start of each sentence.', 'I end each sentence with a period, a question mark, or an exclamation point.', 'I wrote neatly with finger spaces.', 'I added a title and a picture.', 'I know who I will share it with.'], accept: 'every box checked for the child’s own story; a clean, neat final copy shared with a real reader' },
      { title: 'Before I publish my book about animals', items: ['I fixed the spelling.', 'Each sentence starts with a capital.', 'Each sentence ends with a period.', 'I wrote neatly with finger spaces.', 'I added a cover with a title.', 'I know who will read it.'], accept: 'every box checked for the child’s own book; a clean, neat final copy shared with a real reader' },
    ] },
  },

  /* ---------------------------------------------------------------- g1-reading-to-learn-informational-texts */
  'G1-892': {
    lines: 'ELAR.1.13.A generate questions for formal and informal inquiry with adult assistance; ELAR.1.13.B develop and follow a research plan with adult assistance; ELAR.1.13.E use an appropriate mode of delivery, whether written, oral, or multimodal, to present results.',
    teach: 'Choose a class topic together (an animal, the weather, a job in our town). The children pick good research questions, then fill in a plan: what I wonder, where I will look, what I found, and how I will share it. Help them find one fact in a book or with an adult.',
    plan: { 1: ['choose:3', 'frame'], 2: ['choose:2', 'choose2:2', 'frame'], 3: ['choose2:2', 'frame'] },
    choose: {
      boxes: true,
      lead: 'Which one is a good research question? Check it.',
      items: [
        ['Our topic: bees', 'How do bees make honey?', 'Bees are small and yellow.', 'I like bees.'],
        ['Our topic: the moon', 'Why does the moon change shape?', 'The moon is bright and white tonight.', 'I saw the moon.'],
        ['Our topic: firefighters', 'What tools do firefighters use?', 'Firefighters are brave and strong.', 'I want a red hat.'],
        ['Our topic: penguins', 'How do penguins stay warm?', 'Penguins are black and white.', 'I like penguins.'],
        ['Our topic: rain', 'Where does rain come from?', 'Rain makes big puddles on the road.', 'I have boots.'],
        ['Our topic: trees', 'How long can a tree live?', 'Trees are tall and have green leaves.', 'I climbed a tree.'],
      ],
    },
    choose2: {
      boxes: true,
      lead: 'Where can you find the answer? Check the best place.',
      items: [
        ['What do sharks eat?', 'a book about sharks', 'a book about cars', 'a cookbook'],
        ['How do you care for a puppy?', 'ask a vet', 'ask a baker', 'ask a pilot'],
        ['What jobs do people do at a fire station?', 'ask a firefighter', 'ask a farmer', 'ask a dentist'],
        ['How tall is a giraffe?', 'a book about giraffes', 'a book about trains', 'a joke book'],
        ['What sound does a whale make?', 'a video of whales', 'a map of the town', 'a picture of a cat'],
        ['How do plants grow?', 'a book about plants', 'a book about trucks', 'a song about the moon'],
      ],
    },
    frame: { frames: [
      { title: 'My research plan', accept: 'the child’s own topic and question, a real place to look, one true fact found and a way to share it',
        fields: [{ label: 'My topic:', rows: 1 }, { label: 'My question:', rows: 1 }, { label: 'Where I will look:', choices: ['a book', 'an expert', 'a video or website'] }, { label: 'What I found:', rows: 1, lv: [2, 3] }, { label: 'How I will share:', choices: ['write it', 'tell it', 'make a poster'], lv: [3] }] },
      { title: 'Our class research plan', accept: 'the class’s topic and question, a real place to look, one true fact found and a way to share it',
        fields: [{ label: 'Our topic:', rows: 1 }, { label: 'Our question:', rows: 1 }, { label: 'Where we will look:', choices: ['a book', 'an expert', 'a video or website'] }, { label: 'What we found:', rows: 1, lv: [2, 3] }, { label: 'How we will share:', choices: ['write it', 'tell it', 'make a poster'], lv: [3] }] },
    ] },
  },

  /* ---------------------------------------------------------------- g1-feelings-and-friendships (new unit) */
  'G1-893': {
    lines: 'ELAR.1.1.E develop social communication such as introducing himself/herself and others, relating experiences to a classmate, and expressing needs and feelings.',
    teach: 'Act out each card with a child first. Read the choices together; the children check what a good speaker would say. Then partners practice the talk card: introduce a friend, tell about something that happened, and say a feeling or a need.',
    plan: { 1: ['choose:2', 'talk'], 2: ['choose:3', 'talk'], 3: ['choose:4', 'talk'] },
    choose: {
      boxes: true,
      lead: 'What could you say? Check the best answer.',
      items: [
        ['You want your friend Sam to meet your cousin Ella.', 'Sam, this is my cousin Ella.', 'Sam, go away.', 'Ella, I like pizza with lots of cheese.'],
        ['A new girl sits next to you.', 'Hi, I am Jo. What is your name?', 'That is my seat!', 'I have a red pencil and a blue one.'],
        ['You went to the zoo this weekend. Tell a friend.', 'I went to the zoo and saw a lion!', 'Zoos are big.', 'Do you like math class? I like to add.'],
        ['You feel sad because your dog is sick.', 'I feel sad. My dog is sick.', 'Dogs are pets.', 'Let’s play tag at recess today!'],
        ['You need help with a hard word.', 'Can you help me read this word, please?', 'This book is bad.', 'Words are long.'],
        ['You feel upset because a friend took your crayon.', 'I feel upset. Please give back my crayon.', 'You are mean!', 'I like crayons.'],
        ['You want your teacher to meet your dad.', 'Ms. Lee, this is my dad.', 'Dad, go home.', 'Ms. Lee, I am hungry for lunch.'],
        ['You lost your first tooth. Tell your class.', 'Guess what? I lost my first tooth!', 'Teeth are white.', 'Who has a pencil?'],
      ],
    },
    talk: { cards: [
      { title: 'Talk with a partner. Then switch.', starters: ['Hi, I am … This is my friend …', 'Last weekend, I …', 'I feel … because …', 'I need …, please.'], accept: 'the child introduces self and a friend, tells one real event in order, names a feeling with a reason and asks politely for a need' },
      { title: 'Talk with a partner. Then switch.', starters: ['This is … He or she likes …', 'Guess what happened to me? …', 'Today I feel … because …', 'Can you help me …?'], accept: 'the child introduces a classmate, tells one real event, names a feeling with a reason and asks politely for help' },
    ] },
  },

  /* ---------------------------------------------------------------- g1-words-and-how-they-work (new unit) */
  'G1-894': {
    lines: 'ELAR.1.11.D.v adverbs that convey time.',
    teach: 'Time words tell WHEN something happens: yesterday, today, tomorrow, now, soon, later, first, then. Read each sentence; the other words in it tell whether it happened in the past or will happen. Then the children write their own sentences with a time word.',
    plan: { 1: ['learn', 'choose:4'], 2: ['choose:4', 'sort:4'], 3: ['choose:3', 'sort:4', 'write'] },
    learn: { title: 'Time words tell when', lines: ['**Yesterday** we played. (It already happened.)', '**Today** we play. **Now** we read.', '**Tomorrow** we will play. **Soon** we will eat. (It has not happened yet.)'] },
    choose: {
      lead: 'Which time word fits? Circle.',
      items: [
        { s: 'We went to the zoo ____.', right: 'yesterday', wrong: ['tomorrow', 'next week'], g: 'past' },
        { s: 'I will see Grandma ____.', right: 'tomorrow', wrong: ['yesterday', 'last week'], g: 'future' },
        { s: '____ I had a bad cold, but today I feel fine.', right: 'Yesterday', wrong: ['Tomorrow', 'Soon'], g: 'past2' },
        { s: 'Wash your hands ____, before we eat.', right: 'now', wrong: ['yesterday', 'last night'], g: 'now' },
        { s: 'The bus will come ____.', right: 'soon', wrong: ['yesterday', 'last week'], g: 'future2' },
        { s: 'We played tag ____ after lunch.', right: 'yesterday', wrong: ['tomorrow', 'soon'], g: 'past3' },
        { s: 'I will clean my room ____.', right: 'later', wrong: ['yesterday', 'last night'], g: 'future3' },
        { s: 'Mom baked a pie ____.', right: 'last night', wrong: ['tomorrow night', 'soon'], g: 'past4' },
      ],
    },
    sort: {
      cols: ['already happened', 'has not happened yet'],
      cards: [
        ['yesterday', 0], ['last night', 0], ['last week', 0], ['this morning, before school', 0], ['last summer', 0],
        ['tomorrow', 1], ['soon', 1], ['next week', 1], ['later tonight', 1], ['next summer', 1],
      ],
    },
    write: { frames: [
      { prompt: 'Write a sentence about something you did yesterday. Use the word yesterday.', rows: 2, accept: 'a sentence with “yesterday” and a past-tense verb (for example: Yesterday I rode my bike.)' },
      { prompt: 'Write a sentence about something you will do tomorrow. Use the word tomorrow.', rows: 2, accept: 'a sentence with “tomorrow” and will (for example: Tomorrow I will play with my cousin.)' },
    ] },
  },
};
