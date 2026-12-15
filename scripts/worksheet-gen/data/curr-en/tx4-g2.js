/**
 * tx4-g2.js — Grade 2 of the English Texas batch TX4 (G2-865 … G2-880): reading, writing, speaking and listening
 * (ELAR TEKS 110.4). The child reads every text; every text is original and every answer is in it or taught in the box.
 */
'use strict';
const DIR_PICS = ['animals/cat', 'animals/dog', 'animals/duck', 'animals/fish', 'animals/rabbit', 'animals/horse', 'fruits/apple', 'fruits/banana', 'vehicles/bus', 'vehicles/car', 'vehicles/boat', 'toys/ball', 'toys/kite', 'toys/balloon', 'toys/train', 'toys/teddy_bear', 'space/rocket', 'fruits/lemon'];

module.exports = {
  /* ---------------------------------------------------------------- g2-stories-beginnings-endings-and-versions */
  'G2-865': {
    lines: 'ELAR.2.1.B follow, restate, and give oral instructions that involve a short, related sequence of actions.',
    teach: 'Read the directions of one row aloud from this page, once. The children restate them to a partner first, then do them. On level 3, each child writes three-step directions for a partner, who follows them and checks the result.',
    note: 'Say each row only once: listening for the whole sequence is the skill.',
    plan: { 1: ['dir:3'], 2: ['dir:4'], 3: ['dir:2', 'write'] },
    dir: {
      pics: DIR_PICS,
      lead: 'Listen to your teacher. Say the steps back to a partner. Then do them, in order.',
      lv: {
        1: { steps: 3, acts: ['circle', 'under', 'cross', 'color', 'num'], pics: 4 },
        2: { steps: 4, acts: ['circle', 'under', 'cross', 'color', 'num', 'line'], pics: 4 },
        3: { steps: 4, acts: ['circle', 'under', 'cross', 'color', 'num', 'line'], pics: 4, free: 1 },
      },
    },
    write: { frames: [
      { prompt: 'Write three steps for a partner to do on the partner row. Use First, Next and Last. Then check your partner’s work.', rows: 3, accept: 'three clear steps in order (First, Next, Last) that use the pictures of the partner row, and a partner who follows them on that row' },
      { prompt: 'Make up three steps for a partner to do on the partner row. Use First, Then and Last. Then check your partner’s work.', rows: 3, accept: 'three clear steps in order (First, Then, Last) that use the pictures of the partner row, and a partner who follows them on that row' },
    ] },
  },

  'G2-866': {
    lines: 'ELAR.2.9.B explain visual patterns and structures in a variety of poems.',
    teach: 'Read each poem aloud, then look at how it sits on the page. A stanza is a group of lines with space around it. In an acrostic, the first letters spell a word. In a shape poem, the lines make a picture of the topic. Ask: “Why did the poet put it on the page like this?”',
    plan: { 1: ['learn', 'text:3'], 2: ['text:4'], 3: ['text:3', 'tw'] },
    learn: { title: 'How poems look on the page', lines: ['**Line:** one row of words in a poem.', '**Stanza:** a group of lines, with a space before the next group.', '**Acrostic:** the first letters of the lines spell a word.', '**Shape poem:** the lines make the shape of the topic.'] },
    text: {
      lead: 'Read the poem. Look at its shape. Circle the answer.',
      texts: [
        { title: 'Snow Day', poem: ['Snow falls softly on the hill,', 'the yard is white, the air is still.', '', 'We pull our sleds up to the top,', 'then zoom back down and never stop!'],
          qs: [
            { s: 'How many stanzas does the poem have?', right: '2', wrong: ['4', '1'], ev: 'We pull our sleds' },
            { s: 'How many lines are in each stanza?', right: '2', wrong: ['4', '3'], ev: 'the yard is white' },
            { s: 'What sets the stanzas apart?', right: 'a space', wrong: ['a picture', 'a title'], ev: '*' },
            { s: 'Which word rhymes with “top”?', right: 'stop', wrong: ['zoom', 'hill'], ev: 'stop' },
            { s: 'What is the second stanza about?', right: 'sledding', wrong: ['falling snow', 'the still air'], ev: 'We pull our sleds' },
          ],
          w: { prompt: 'Why did the poet put a space between the stanzas? Write your answer.', rows: 2, accept: 'the first stanza tells about the snow and the second about sledding (each stanza has its own idea); the space shows a new part' } },
        { title: 'Frog', acro: true, poem: ['Fast feet that kick in the pond,', 'Round eyes up on top,', 'On a lily pad they sit,', 'Green and ready to hop!'],
          qs: [
            { s: 'What do the first letters spell?', right: 'FROG', wrong: ['FAST', 'POND'], ev: 'Fast feet' },
            { s: 'What kind of poem is it?', right: 'an acrostic', wrong: ['a shape poem', 'a poem in stanzas'], ev: 'Fast feet' },
            { s: 'How many lines does the poem have?', right: '4', wrong: ['2', '6'], ev: 'Green and ready to hop!' },
            { s: 'Why are the first letters dark?', right: 'They spell the topic.', wrong: ['They are names.', 'They rhyme.'], ev: '*' },
            { s: 'Which word rhymes with “top”?', right: 'hop', wrong: ['pond', 'sit'], ev: 'hop' },
          ],
          w: { prompt: 'Write an acrostic for SUN. Start each line with S, U and N.', rows: 3, accept: 'three lines that start with S, U and N and tell about the sun (for example: So bright and hot / Up in the sky / Never cold)' } },
        { title: 'The Tree', center: true, poem: ['Up', 'goes my tree,', 'branches reaching wide,', 'with birds and nests and green leaves inside,', 'a tall brown trunk', 'stands', 'strong'],
          qs: [
            { s: 'What shape do the lines make?', right: 'a tree', wrong: ['a sun', 'a house'], ev: 'goes my tree' },
            { s: 'What kind of poem is it?', right: 'a shape poem', wrong: ['an acrostic', 'a poem in stanzas'], ev: '*' },
            { s: 'Why is the longest line in the middle?', right: 'It shows branches.', wrong: ['It is the title.', 'It is the end.'], ev: 'branches reaching wide' },
            { s: 'Why are the last lines short?', right: 'to make the trunk', wrong: ['to make a nest', 'to make leaves'], ev: 'a tall brown trunk' },
            { s: 'How many lines does the poem have?', right: '7', wrong: ['5', '3'], ev: 'strong' },
          ],
          w: { prompt: 'Why did the poet make the poem look like a tree? Write your answer.', rows: 2, accept: 'the shape shows the topic, a tree: short top, wide branches in the middle, a thin trunk at the bottom' } },
        { title: 'My Cat', poem: ['My cat is soft,', 'my cat is gray,', 'she naps all night', 'and naps all day.', '', 'She wakes for fish,', 'she wakes to play,', 'then curls back up', 'and naps away.'],
          qs: [
            { s: 'How many stanzas does the poem have?', right: '2', wrong: ['1', '8'], ev: 'She wakes for fish' },
            { s: 'How many lines are in each stanza?', right: '4', wrong: ['2', '8'], ev: 'and naps all day' },
            { s: 'Which word rhymes with “gray”?', right: 'day', wrong: ['night', 'soft'], ev: 'day' },
            { s: 'What does the first stanza tell?', right: 'what she is like', wrong: ['what wakes her', 'where she eats'], ev: 'My cat is soft' },
            { s: 'What does the second stanza tell?', right: 'what wakes her', wrong: ['what color she is', 'how big she is'], ev: 'She wakes for fish' },
          ],
          w: { prompt: 'Write one more stanza of two lines about the cat. Make the lines rhyme.', rows: 3, accept: 'two lines about the cat that rhyme (for example: She likes my lap, / she takes a nap.)' } },
      ],
    },
  },

  'G2-867': {
    lines: 'ELAR.2.8.D describe the importance of the setting.',
    teach: 'The setting is where and when a story happens. Read each story and ask: “Could this story happen anywhere else? What would change?” The setting is important when the problem comes from the place or the time.',
    plan: { 1: ['learn', 'text:3'], 2: ['text:4'], 3: ['text:4', 'tw'] },
    learn: { title: 'Why the setting matters', lines: ['The **setting** is where and when a story happens.', 'In a story about a snowstorm, the cold and snow make the problem.', 'If the place or the time changed, the story would change too.'] },
    text: {
      boxes: true,
      lead: 'Read the story. Circle the answer.',
      texts: [
        { title: 'The Lamb in the Snow', pic: 'weather/snowflake', lines: ['It was a cold winter night on the farm.', 'Snow fell so fast that Ana could not see the barn.', 'Her lamb was still outside!', 'Ana and her dad held a lantern and followed the fence all the way to the barn.', 'There was her lamb, warm in the hay.'],
          qs: [
            { s: 'Where does the story happen?', right: 'on a farm', wrong: ['in a city', 'at a beach'], ev: 'on the farm' },
            { s: 'When does the story happen?', right: 'on a winter night', wrong: ['on a sunny summer day', 'in the morning'], ev: 'a cold winter night' },
            { s: 'Why could Ana not see the barn?', right: 'Snow fell so fast.', wrong: ['The barn was gone.', 'She was asleep.'], ev: 'Snow fell so fast' },
            { s: 'Why did Ana and Dad follow the fence?', right: 'They could not see in the snow.', wrong: ['They liked the fence.', 'They wanted to fix the fence.'], ev: 'followed the fence' },
            { s: 'Why is the setting important?', right: 'The snow and dark make the problem.', wrong: ['The farm has a red barn.', 'Ana likes to feed the little lambs hay.'], ev: '*' },
          ],
          w: { prompt: 'How would the story change if it happened on a sunny summer day? Write your answer.', rows: 2, accept: 'there would be no problem: Ana could see the barn and find her lamb easily (the snow and dark made the problem)' } },
        { title: 'The Sandcastle', pic: 'beach/sandcastle', lines: ['Leo and his sister built a huge sandcastle at the beach.', 'It had four towers and a moat.', 'Then the tide came in.', 'Big waves washed over the moat and knocked down a tower.', 'Leo laughed. “Let’s build it farther from the water!”'],
          qs: [
            { s: 'Where does the story happen?', right: 'at the beach', wrong: ['at a park', 'in a backyard'], ev: 'at the beach' },
            { s: 'What knocked down a tower?', right: 'big waves', wrong: ['a dog', 'the strong wind'], ev: 'Big waves' },
            { s: 'Why will they build farther from the water?', right: 'so the waves cannot reach it', wrong: ['so it is in the shade of a tree', 'so it is near the car'], ev: 'farther from the water' },
            { s: 'Why is the setting important?', right: 'The tide and waves make the problem.', wrong: ['The castle had four towers.', 'Leo has a big sister.'], ev: '*' },
            { s: 'What came in and caused the problem?', right: 'the tide', wrong: ['a crab', 'the rain'], ev: 'the tide came in' },
          ],
          w: { prompt: 'How would the story change if they built the sandcastle in a sandbox at the park? Write your answer.', rows: 2, accept: 'no waves or tide would knock it down, so there would be no problem (the beach and the tide made the problem)' } },
        { title: 'Night Hike', pic: 'camping/tent', lines: ['Our class went camping in the woods.', 'After dark, we went on a night hike with flashlights.', 'An owl hooted in a tall tree. Hoo, hoo!', 'We turned off our lights and looked up.', 'The sky was full of bright stars.'],
          qs: [
            { s: 'Where does the story happen?', right: 'in the woods', wrong: ['in a classroom', 'at the zoo'], ev: 'in the woods' },
            { s: 'When does the hike happen?', right: 'after dark', wrong: ['at lunch', 'in the morning'], ev: 'After dark' },
            { s: 'Why do they need flashlights?', right: 'It is dark.', wrong: ['It is raining.', 'It is very hot.'], ev: 'After dark' },
            { s: 'Why could they see the stars?', right: 'They turned off their lights at night.', wrong: ['They were in a bright city park.', 'The owl in the tall tree showed them.'], ev: 'We turned off our lights' },
            { s: 'Why is the setting important?', right: 'The dark lets them see the stars.', wrong: ['Hikes in the woods are long.', 'Owls sleep all day long.'], ev: '*' },
          ],
          w: { prompt: 'How would the story change if the hike happened at noon? Write your answer.', rows: 2, accept: 'they would not need flashlights and could not see the stars or hear the night owl (the night setting matters)' } },
        { title: 'The Big City Bus', pic: 'vehicles/bus', lines: ['Mia and Grandpa took the bus across the big city.', 'Tall buildings stood on every street.', 'The bus was so crowded that Mia had to stand.', 'Grandpa held her hand at every stop.', 'At last, they got off at the museum.'],
          qs: [
            { s: 'Where does the story happen?', right: 'in a big city', wrong: ['on a farm', 'in the woods'], ev: 'the big city' },
            { s: 'Why did Mia have to stand?', right: 'The bus was crowded.', wrong: ['She liked standing.', 'Her seat was wet.'], ev: 'so crowded' },
            { s: 'Where were they going?', right: 'to the museum', wrong: ['to the city park', 'to school'], ev: 'at the museum' },
            { s: 'Why did Grandpa hold her hand?', right: 'to keep her safe on the bus', wrong: ['to dance with her friends', 'to win a prize at school'], ev: 'held her hand at every stop' },
            { s: 'Why is the setting important?', right: 'A busy city bus makes the trip crowded.', wrong: ['Grandpa likes to go to museums.', 'Buses have big wheels and seats.'], ev: '*' },
          ],
          w: { prompt: 'How would the story change if Mia and Grandpa walked through a small, quiet town? Write your answer.', rows: 2, accept: 'no crowded bus or tall buildings: the trip would be quiet and Mia would not have to stand (the busy city shapes the story)' } },
      ],
    },
  },

  /* ---------------------------------------------------------------- g2-sentences-and-grammar */
  'G2-868': {
    lines: 'ELAR.2.1.E develop social communication such as distinguishing between asking and telling.',
    teach: 'Asking ends with a question mark and invites an answer: “May I use the glue?” Telling gives information or an order: “I need the glue.” Read the cards aloud with the class. Then the children turn a telling sentence into a polite asking sentence and practice with a partner.',
    plan: { 1: ['learn', 'sort:6'], 2: ['sort:6', 'choose:3'], 3: ['sort:4', 'choose:2', 'talk'] },
    learn: { title: 'Asking or telling?', lines: ['**Asking:** Can you help me find a pencil? (It waits for an answer.)', '**Telling:** I found a pencil. Please sit down. (It gives news or tells someone what to do.)'] },
    sort: {
      cols: ['asking', 'telling'],
      cards: [
        ['May I borrow your eraser?', 0], ['Where is the glue?', 0], ['Can you open this jar?', 0], ['Do you want to play?', 0], ['What time is lunch?', 0], ['Will you read with me?', 0],
        ['I like your drawing.', 1], ['Put the books away.', 1], ['My dog is named Pepper.', 1], ['It is raining outside.', 1], ['Line up at the door.', 1], ['I finished my work.', 1],
      ],
    },
    choose: {
      lead: 'Which one asks politely? Circle.',
      items: [
        ['Telling: “Give me the glue.”', 'May I have the glue, please?', 'Give me the glue right now, Sam!', 'The glue is mine.'],
        ['Telling: “Move your bag.”', 'Could you move your bag, please?', 'Your bag is too big for this spot.', 'Move it now!'],
        ['Telling: “Read me a story.”', 'Will you read me a story?', 'I read a story about a big bear.', 'Stories are fun.'],
        ['Telling: “I want a turn.”', 'May I have a turn next?', 'It is my turn now, not yours!', 'I had a turn.'],
        ['Telling: “Tell me the answer.”', 'Can you help me find the answer?', 'I know the answer.', 'Tell me now.'],
        ['Telling: “Share your crayons.”', 'Would you share your crayons?', 'I have crayons.', 'Share them now!'],
      ],
    },
    talk: { cards: [
      { title: 'With a partner: ask, then tell.', starters: ['Ask: May I … ?', 'Tell: I need …', 'Ask: Could you … ?', 'Tell: Today I …'], accept: 'two polite asking sentences with a question voice and two telling sentences; the partner names which is which' },
      { title: 'With a partner: turn each telling into asking.', starters: ['“Pass the paper.” → Could you … ?', '“Open the door.” → Will you … ?', '“Help me.” → Can you … ?'], accept: 'Could you pass the paper, please? Will you open the door, please? Can you help me, please? (or other polite questions)' },
    ] },
  },

  'G2-869': {
    lines: 'ELAR.2.11.D.v adverbs that convey time and adverbs that convey place; ELAR.2.11.D.vi prepositions and prepositional phrases.',
    teach: 'An adverb can tell WHEN (yesterday, soon, later) or WHERE (outside, here, upstairs). A prepositional phrase starts with a word like in, on, under, after or before and tells where or when (under the bed, after lunch). Read each sentence and ask: “Does it tell when or where?”',
    plan: { 1: ['learn', 'choose:4'], 2: ['choose:3', 'choose2:3'], 3: ['choose2:4', 'write'] },
    learn: { title: 'Words that tell when and where', lines: ['**When:** yesterday, today, soon, later, after lunch, before bed.', '**Where:** outside, here, there, upstairs, under the table, in the park.', 'A **prepositional phrase** starts with a word like in, on, under, near, after, or before: in the box, after school.'] },
    choose: {
      lead: 'Read the sentence. Does the word in dark letters tell when or where? Circle.',
      items: [
        ['We played **outside**.', 'where', 'when'], ['I will call you **later**.', 'when', 'where'], ['The cat is sleeping **upstairs**.', 'where', 'when'],
        ['We went to the zoo **yesterday**.', 'when', 'where'], ['Please put your bag **here**.', 'where', 'when'], ['The movie starts **soon**.', 'when', 'where'],
        ['My friend lives **nearby**.', 'where', 'when'], ['We will eat **now**.', 'when', 'where'],
      ],
    },
    choose2: {
      lead: 'Which words are the prepositional phrase? Circle.',
      items: [
        ['The ball rolled under the bed.', 'under the bed', 'The ball rolled', 'rolled under'],
        ['We ate cake after the game.', 'after the game', 'We ate cake', 'cake after the'],
        ['A bird sat on the fence.', 'on the fence', 'A bird sat on', 'sat on'],
        ['I read before bedtime.', 'before bedtime', 'I read', 'read before'],
        ['The fish swam in the pond.', 'in the pond', 'The fish swam', 'fish swam'],
        ['Dad parked near the store.', 'near the store', 'Dad parked near', 'parked near'],
        ['We sang during the party.', 'during the party', 'We sang', 'sang during'],
      ],
    },
    write: { frames: [
      { prompt: 'Add a prepositional phrase that tells where: “The dog sleeps ______.” Write the whole sentence.', rows: 2, accept: 'The dog sleeps + a phrase that tells where (for example: under the table, on my bed, in its house)' },
      { prompt: 'Add a prepositional phrase that tells when: “We play tag ______.” Write the whole sentence.', rows: 2, accept: 'We play tag + a phrase that tells when (for example: after lunch, before school, at recess)' },
    ] },
  },

  'G2-870': {
    lines: 'ELAR.2.11.D.viii coordinating conjunctions to form compound subjects and predicates.',
    teach: 'Two short sentences can become one with “and” or “or.” Same action, two doers: Sam ran. Kim ran. → Sam and Kim ran. (a compound subject). One doer, two actions: The dog barked. The dog jumped. → The dog barked and jumped. (a compound predicate).',
    plan: { 1: ['learn', 'choose:3'], 2: ['choose:4', 'write'], 3: ['choose:3', 'write2'] },
    learn: { title: 'Join with and or or', lines: ['Sam ran. Kim ran. → **Sam and Kim** ran.', 'The dog barked. The dog jumped. → The dog **barked and jumped**.', 'You can draw. You can paint. → You can **draw or paint**.'] },
    choose: {
      boxes: true,
      lead: 'Which sentence joins the two sentences best? Check it.',
      items: [
        ['Mom sang. Dad sang.', 'Mom and Dad sang.', 'Mom sang and Dad.', 'Mom and sang Dad.'],
        ['The cat ate. The cat slept.', 'The cat ate and slept.', 'The cat and slept ate.', 'The cat ate the cat slept.'],
        ['Ben swims. Ana swims.', 'Ben and Ana swim.', 'Ben swims and Ana.', 'Ben and swims Ana.'],
        ['We can read. We can draw.', 'We can read and draw.', 'We can read we draw.', 'We and can read draw.'],
        ['The baby laughed. The baby clapped.', 'The baby laughed and clapped.', 'The baby laughed the baby.', 'The baby and clapped laughed.'],
        ['Frogs hop. Rabbits hop.', 'Frogs and rabbits hop.', 'Frogs hop and rabbits.', 'Frogs and hop rabbits.'],
      ],
    },
    write: { frames: [
      { prompt: 'Join them with and: “Lily jumped. Lily ran.” Write one sentence.', rows: 2, accept: 'Lily jumped and ran.' },
      { prompt: 'Join them with and: “Tom ate lunch. Jo ate lunch.” Write one sentence.', rows: 2, accept: 'Tom and Jo ate lunch.' },
    ] },
    write2: { frames: [
      { prompt: 'Join them two times. “Max played. Pam played.” and “The bird sang. The bird flew.” Write two sentences.', rows: 3, accept: 'Max and Pam played. The bird sang and flew.' },
      { prompt: 'Join them two times. “Dad cooks. Grandma cooks.” and “You can walk. You can ride.” (use or) Write two sentences.', rows: 3, accept: 'Dad and Grandma cook. You can walk or ride.' },
    ] },
  },

  /* ---------------------------------------------------------------- g2-long-vowels-and-vowel-teams */
  'G2-871': {
    lines: 'ELAR.2.2.A.iii recognizing the change in spoken word when a specified phoneme is added, changed, or removed; ELAR.2.2.A.iv manipulating phonemes within base words.',
    teach: 'Say each word aloud together, then do the change out loud: take a sound away, add a sound, or change one sound. Say the new word before you circle it. Sounds, not letters: “ship” changed /i/ to /o/ is “shop.”',
    plan: { 1: ['choose:5'], 2: ['choose:3', 'choose2:3'], 3: ['choose:2', 'choose2:3', 'write'] },
    choose: {
      lead: 'Say the word. Add or take away the sound. Circle the new word.',
      ask: 'What is the new word?',
      items: [
        { s: 'Say “slip.” Take away /s/.', right: 'lip', wrong: ['sip', 'slit'], g: 'slip' },
        { s: 'Say “clap.” Take away /k/.', right: 'lap', wrong: ['cap', 'clip'], g: 'clap' },
        { s: 'Say “lap.” Add /f/ at the start.', right: 'flap', wrong: ['slap', 'clap'], g: 'lap' },
        { s: 'Say “rain.” Add /t/ at the start.', right: 'train', wrong: ['drain', 'brain'], g: 'rain' },
        { s: 'Say “frog.” Take away /r/.', right: 'fog', wrong: ['frog', 'dog'], g: 'frog' },
        { s: 'Say “trip.” Take away /r/.', right: 'tip', wrong: ['rip', 'trap'], g: 'trip' },
        { s: 'Say “ink.” Add /p/ at the start.', right: 'pink', wrong: ['sink', 'pin'], g: 'ink' },
        { s: 'Say “ice.” Add /m/ at the start.', right: 'mice', wrong: ['nice', 'mix'], g: 'ice' },
        { s: 'Say “cart.” Take away the last sound.', right: 'car', wrong: ['art', 'card'], g: 'cart' },
        { s: 'Say “seat.” Take away the last sound.', right: 'sea', wrong: ['eat', 'set'], g: 'seat' },
      ],
    },
    choose2: {
      lead: 'Say the word. Change one sound. Circle the new word.',
      ask: 'What is the new word?',
      items: [
        { s: 'Say “stop.” Change /o/ to /e/.', right: 'step', wrong: ['stem', 'stomp'], g: 'stop' },
        { s: 'Say “step.” Change /p/ to /m/.', right: 'stem', wrong: ['stop', 'steam'], g: 'step' },
        { s: 'Say “map.” Change /a/ to /o/.', right: 'mop', wrong: ['mat', 'mope'], g: 'map' },
        { s: 'Say “bake.” Change /b/ to /l/.', right: 'lake', wrong: ['bike', 'cake'], g: 'bake' },
        { s: 'Say “feet.” Change /f/ to /sh/.', right: 'sheet', wrong: ['feed', 'shot'], g: 'feet' },
        { s: 'Say “coat.” Change /k/ to /g/.', right: 'goat', wrong: ['cot', 'coal'], g: 'coat' },
        { s: 'Say “pin.” Change /i/ to /a/.', right: 'pan', wrong: ['pen', 'pine'], g: 'pin' },
        { s: 'Say “ship.” Change /i/ to /o/.', right: 'shop', wrong: ['chip', 'shape'], g: 'ship' },
        { s: 'Say “boat.” Change /ō/ to /ē/.', right: 'beat', wrong: ['bat', 'boot'], g: 'boat' },
        { s: 'Say “rain.” Change /n/ to /l/.', right: 'rail', wrong: ['ran', 'rain'], g: 'rain2' },
      ],
    },
    write: { frames: [
      { prompt: 'Start with “cat.” Change one sound at a time to make three new words. Write them.', rows: 2, accept: 'three real words, each one sound different from the word before (for example: cat → hat → hot → hop)' },
      { prompt: 'Start with “pig.” Change one sound at a time to make three new words. Write them.', rows: 2, accept: 'three real words, each one sound different from the word before (for example: pig → big → bag → bat)' },
    ] },
  },

  /* ---------------------------------------------------------------- g2-bossy-r-and-longer-words */
  'G2-872': {
    lines: 'ELAR.2.2.B.ii decoding words with silent letters such as knife and gnat; ELAR.2.2.C.ii spelling words with silent letters such as knife and gnat.',
    teach: 'Some words have a letter we write but do not say: kn (knife), gn (gnat), wr (write), mb (lamb). Read each word aloud and ask: “Which letter do you see but not hear?” Then spell the words from the pictures and clues.',
    plan: { 1: ['learn', 'choose:4'], 2: ['choose:3', 'spell:3'], 3: ['choose:2', 'spell:4'] },
    learn: { title: 'Silent letters', lines: ['**kn:** knife, knee, knock — the k is silent.', '**gn:** gnat, sign — the g is silent.', '**wr:** write, wrist — the w is silent.', '**mb:** lamb, comb, thumb — the b is silent.'] },
    choose: {
      lead: 'Read the word. Which letter is silent? Circle it.',
      items: [
        { s: 'knife', right: 'k', wrong: ['n', 'f'] }, { s: 'gnat', right: 'g', wrong: ['n', 't'] }, { s: 'lamb', right: 'b', wrong: ['l', 'm'] },
        { s: 'write', right: 'w', wrong: ['r', 't'] }, { s: 'comb', right: 'b', wrong: ['c', 'm'] }, { s: 'knot', right: 'k', wrong: ['n', 't'] },
        { s: 'wrong', right: 'w', wrong: ['r', 'g'] }, { s: 'climb', right: 'b', wrong: ['c', 'm'] }, { s: 'sign', right: 'g', wrong: ['s', 'n'] },
        { s: 'thumb', right: 'b', wrong: ['m', 'u'] }, { s: 'wrist', right: 'w', wrong: ['r', 's'] }, { s: 'knock', right: 'k', wrong: ['n', 'o'] },
      ],
      ask: 'Which letter do you not hear?',
    },
    spell: {
      leads: { 2: 'Look at the picture and read the clue. Write the word with its silent letter.', 3: 'Read the clue. Write the word with its silent letter.' },
      lv: { 2: { pic: true, clue: true, inline: true }, 3: { clue: true, inline: true } },
      items: [
        { w: 'knife', pic: 'kitchen tools/knife', clue: 'Cut the bread with a ___.' }, { w: 'lamb', pic: 'farm animals/lamb', clue: 'A baby sheep is a ___.' },
        { w: 'comb', pic: 'around the house/comb', clue: 'I ___ my hair.' }, { w: 'thumb', pic: 'body parts/thumb', clue: 'Give me a ___s up!' },
        { w: 'knee', pic: 'body parts/knee', clue: 'I fell and hurt my ___.' }, { w: 'wreath', pic: 'christmas/wreath', clue: 'We hung a ___ on the door.' },
        { w: 'wrist', pic: 'body parts/wrist', clue: 'My watch is on my ___.' }, { w: 'write', pic: 'classroom/pencil', clue: 'I ___ my name on my paper.' },
      ],
    },
  },

  'G2-873': {
    lines: 'ELAR.2.2.C.iv spelling multisyllabic words with multiple sound-spelling patterns; ELAR.2.2.C.v spelling words using knowledge of syllable division patterns, including words with double consonants in the middle of the word.',
    teach: 'Clap the word, then spell it one syllable at a time. Many words have a double consonant in the middle: rab-bit, mit-ten, lad-der — one letter ends the first syllable, one starts the next. Compound words split between the two small words: rain-bow, cup-cake.',
    plan: { 1: ['learn', 'choose:4'], 2: ['choose:3', 'spell:3'], 3: ['choose:2', 'spell:4'] },
    learn: { title: 'Spell it syllable by syllable', lines: ['Clap it: rab-bit has two parts.', '**Double consonant:** split between the two letters: rab-bit, mit-ten, hap-py.', '**Two small words:** split between them: rain-bow, cup-cake, pop-corn.'] },
    choose: {
      lead: 'Where does the word split into syllables? Circle.',
      items: [
        { s: 'rabbit', right: 'rab-bit', wrong: ['ra-bbit', 'rabb-it'] }, { s: 'mitten', right: 'mit-ten', wrong: ['mi-tten', 'mitt-en'] },
        { s: 'ladder', right: 'lad-der', wrong: ['la-dder', 'ladd-er'] }, { s: 'pillow', right: 'pil-low', wrong: ['pi-llow', 'pill-ow'] },
        { s: 'muffin', right: 'muf-fin', wrong: ['mu-ffin', 'muff-in'] }, { s: 'hammer', right: 'ham-mer', wrong: ['ha-mmer', 'hamm-er'] },
        { s: 'rainbow', right: 'rain-bow', wrong: ['ra-inbow', 'rainb-ow'] }, { s: 'cupcake', right: 'cup-cake', wrong: ['cu-pcake', 'cupc-ake'] },
        { s: 'popcorn', right: 'pop-corn', wrong: ['po-pcorn', 'popc-orn'] }, { s: 'basket', right: 'bas-ket', wrong: ['ba-sket', 'bask-et'] },
      ],
    },
    spell: {
      leads: { 2: 'Look at the picture and read the clue. Clap the word, then write it.', 3: 'Read the clue. Clap the word, then write it.' },
      lv: { 2: { pic: true, clue: true, inline: true }, 3: { clue: true, inline: true } },
      items: [
        { w: 'rabbit', pic: 'animals/rabbit', clue: 'A ___ has long ears.' }, { w: 'mitten', pic: 'accessories/mitten', clue: 'A ___ keeps my hand warm.' },
        { w: 'ladder', pic: 'tools/ladder', clue: 'Climb the ___ to the roof.' }, { w: 'pillow', pic: 'around the house/pillow', clue: 'I rest my head on a ___.' },
        { w: 'muffin', pic: 'bakery/muffin', clue: 'I ate a blueberry ___.' }, { w: 'hammer', pic: 'tools/hammer', clue: 'Hit the nail with a ___.' },
        { w: 'rainbow', pic: 'spring/rainbow', clue: 'A ___ comes after the rain.' }, { w: 'cupcake', pic: 'bakery/cupcake', clue: 'A ___ has frosting on top.' },
        { w: 'basket', pic: 'At the Supermarket/basket', clue: 'Put the apples in the ___.' }, { w: 'ribbon', pic: 'accessories/ribbon', clue: 'She tied a ___ in her hair.' },
      ],
    },
  },

  /* ---------------------------------------------------------------- g2-stories-facts-and-writing */
  'G2-874': {
    lines: 'ELAR.2.6.A establish purpose for reading assigned and self-selected texts; ELAR.2.6.B generate questions about text before, during, and after reading to deepen understanding and gain information; ELAR.2.6.C make and correct or confirm predictions using text features, characteristics of genre, and structures.',
    teach: 'Before reading: look at the title and the picture, decide why you will read and write a prediction. During and after reading: ask questions. After reading, check: was the prediction right? If not, fix it with what the text says.',
    plan: { 1: ['pre', 'text:2'], 2: ['frame', 'text:2'], 3: ['frame', 'text:1'] },
    text: {
      lead: 'Read the text. Then circle the answer.',
      texts: [
        { title: 'The Missing Cookies', pic: 'bakery/cookie', lines: ['Grandma baked twelve cookies and set them on the table.', 'When she came back, four cookies were gone!', 'She saw crumbs on the floor and tiny paw prints.', 'The prints led to the dog bed.', 'There was Biscuit, the puppy, with crumbs on his nose.'],
          pre: { rows: 2, prompt: 'Look at the title and the picture. Why will you read this? What do you think will happen? Write it.', accept: 'a purpose (to enjoy a mystery story) and a prediction from the title and picture (for example: someone ate the cookies)', fix: 'If it was not, fix it with what the story says.' },
          qs: [
            { s: 'What kind of text is this?', right: 'a story', wrong: ['a recipe', 'a poem'], ev: '*' },
            { s: 'How many cookies were gone?', right: 'four', wrong: ['twelve', 'two'], ev: 'four cookies were gone' },
            { s: 'Which clue helped Grandma?', right: 'paw prints', wrong: ['a note on the door', 'a noise'], ev: 'tiny paw prints' },
            { s: 'Who took the cookies?', right: 'Biscuit, the puppy', wrong: ['Grandma', 'a cat from next door'], ev: 'Biscuit, the puppy' },
          ] },
        { title: 'How Bees Make Honey', pic: 'insects and bugs/bee', lines: ['Bees fly from flower to flower.', 'They sip a sweet juice called nectar.', 'Back at the hive, they put the nectar in wax cells.', 'The bees fan it with their wings until it gets thick.', 'Then it is honey!'],
          pre: { rows: 2, prompt: 'Look at the title and the picture. Why will you read this? What do you think you will learn? Write it.', accept: 'a purpose (to learn facts about how bees make honey) and a prediction from the title (for example: bees use flowers)', fix: 'If it was not, fix it with what the text says.' },
          qs: [
            { s: 'What kind of text is this?', right: 'a fact text', wrong: ['a fairy tale', 'a poem'], ev: '*' },
            { s: 'What do bees sip from flowers?', right: 'nectar', wrong: ['water', 'honey'], ev: 'called nectar' },
            { s: 'Where do bees put the nectar?', right: 'in wax cells', wrong: ['in a cup', 'on green leaves'], ev: 'in wax cells' },
            { s: 'How do bees make the nectar thick?', right: 'They fan it.', wrong: ['They cook it.', 'They add sugar.'], ev: 'fan it with their wings' },
          ] },
        { title: 'The Kite Contest', pic: 'toys/kite', lines: ['Ella made a kite for the school kite contest.', 'On the big day, there was no wind at all.', 'The kites just lay on the grass.', 'After lunch, a strong breeze blew across the field.', 'Ella’s kite flew the highest, and she won a blue ribbon.'],
          pre: { rows: 2, prompt: 'Look at the title and the picture. Why will you read this? What do you think will happen? Write it.', accept: 'a purpose (to enjoy a story about a contest) and a prediction from the title and picture (for example: a girl wins a kite contest)', fix: 'If it was not, fix it with what the story says.' },
          qs: [
            { s: 'What kind of text is this?', right: 'a story', wrong: ['a how-to', 'a poem'], ev: '*' },
            { s: 'What was the problem?', right: 'There was no wind.', wrong: ['It rained.', 'The kite string broke.'], ev: 'no wind at all' },
            { s: 'When did the wind come?', right: 'after lunch', wrong: ['in the morning', 'at night'], ev: 'After lunch' },
            { s: 'What did Ella win?', right: 'a blue ribbon', wrong: ['a new kite', 'a big gold trophy'], ev: 'a blue ribbon' },
          ] },
        { title: 'Why Leaves Change Color', pic: 'tree/oak', lines: ['In summer, leaves are green.', 'In fall, the days get shorter and cooler.', 'The green color in the leaves fades away.', 'Then we can see yellow, orange and red.', 'Soon the leaves fall to the ground.'],
          pre: { rows: 2, prompt: 'Look at the title and the picture. Why will you read this? What do you think you will learn? Write it.', accept: 'a purpose (to learn why leaves change color) and a prediction from the title (for example: leaves change in fall)', fix: 'If it was not, fix it with what the text says.' },
          qs: [
            { s: 'What kind of text is this?', right: 'a fact text', wrong: ['a story', 'a poem'], ev: '*' },
            { s: 'What color are leaves in summer?', right: 'green', wrong: ['red', 'brown'], ev: 'leaves are green' },
            { s: 'What happens to the days in fall?', right: 'They get shorter.', wrong: ['They get longer.', 'They get hotter.'], ev: 'the days get shorter' },
            { s: 'What fades away?', right: 'the green color', wrong: ['the red color', 'the tree'], ev: 'The green color' },
          ] },
      ],
    },
    frame: { frames: [
      { title: 'My reading plan', accept: 'level 2: a prediction written before reading, a real question asked while reading and one asked after it; level 3: a purpose and a prediction written before reading, a question while reading, and a check of the prediction with words from the text',
        fields: [{ label: 'Before I read: I will read to …', rows: 1, lv: [3] }, { label: 'Before I read: I predict …', rows: 2 }, { label: 'While I read, I ask …', rows: 2 }, { label: 'After I read, I still want to know …', rows: 2, lv: [2] }, { label: 'After I read: was I right? The text says …', rows: 2, lv: [3] }] },
      { title: 'My question bookmark', accept: 'level 2: a prediction written before reading, a real question asked while reading and one asked after it; level 3: a purpose and a prediction written before reading, a question while reading, and a check of the prediction with words from the text',
        fields: [{ label: 'Before reading: my purpose is …', rows: 1, lv: [3] }, { label: 'Before reading: I predict …', rows: 2 }, { label: 'A question during reading:', rows: 2 }, { label: 'A question after reading:', rows: 2, lv: [2] }, { label: 'After reading: my prediction was …', rows: 2, lv: [3] }] },
    ] },
  },

  'G2-875': {
    lines: 'ELAR.2.6.D create mental images to deepen understanding; ELAR.2.6.I monitor comprehension and make adjustments such as re-reading, using background knowledge, checking for visual cues, and asking questions when understanding breaks down.',
    teach: 'Read slowly and make a movie in your mind. Which words tell color, size, shape, sound and place? When the movie stops (a word or a part does not make sense), choose a fix: reread, look at a picture, use what you know, or ask a question.',
    plan: { 1: ['text:3', 'draw'], 2: ['text:2', 'choose:2', 'draw'], 3: ['text:2', 'choose:1', 'tw'] },
    text: {
      lead: 'Read. Make a picture in your mind. Circle the answer.',
      texts: [
        { title: 'The Fair', lines: ['The fair was loud and bright.', 'A giant wheel with red and yellow lights turned slowly against the dark sky.', 'The smell of popcorn floated through the air.', 'Kids laughed and screamed on the spinning teacups.'],
          qs: [
            { s: 'Which words help you see the giant wheel?', right: 'red and yellow', wrong: ['loud and bright', 'through the air'], ev: 'red and yellow lights' },
            { s: 'Which word helps you smell the fair?', right: 'popcorn', wrong: ['teacups', 'wheel'], ev: 'The smell of popcorn' },
            { s: 'What time of day is it?', right: 'night', wrong: ['morning', 'noon'], ev: 'the dark sky' },
            { s: 'Which words help you hear the fair?', right: 'laughed and screamed', wrong: ['turned slowly', 'red and yellow'], ev: 'laughed and screamed' },
          ],
          w: { prompt: 'Write two words from the text that helped you make your mind picture. Tell what each one helped you see, hear or smell.', rows: 3, accept: 'two words or phrases from the text with what they show (for example: red and yellow lights — I saw the wheel; popcorn — I smelled it)' } },
        { title: 'The Old Barn', lines: ['The old red barn leaned to one side.', 'Its wooden doors creaked in the wind.', 'Inside, dusty sunbeams fell on a pile of golden hay.', 'A gray cat curled up on top, fast asleep.'],
          qs: [
            { s: 'Which word helps you see that the barn is not straight?', right: 'leaned', wrong: ['red', 'old'], ev: 'leaned to one side' },
            { s: 'Which word helps you hear the doors?', right: 'creaked', wrong: ['wooden', 'wind'], ev: 'creaked' },
            { s: 'What color is the hay?', right: 'golden', wrong: ['gray', 'red'], ev: 'golden hay' },
            { s: 'Where is the cat?', right: 'on top of the hay', wrong: ['by the door', 'on the roof of the barn'], ev: 'curled up on top' },
          ],
          w: { prompt: 'Write two words from the text that helped you make your mind picture. Tell what each one helped you see or hear.', rows: 3, accept: 'two words or phrases from the text with what they show (for example: creaked — I heard the doors; golden hay — I saw the hay)' } },
        { title: 'Under the Sea', lines: ['Bright orange fish darted between the rocks.', 'A huge sea turtle glided by, flapping its flippers slowly.', 'Long green seaweed swayed back and forth.', 'Tiny bubbles rose up to the shining water above.'],
          qs: [
            { s: 'Which words help you see the fish?', right: 'bright orange', wrong: ['long green', 'shining'], ev: 'Bright orange fish' },
            { s: 'How does the turtle move?', right: 'It glides slowly.', wrong: ['It darts fast and far.', 'It jumps.'], ev: 'glided by' },
            { s: 'Which words help you see the seaweed move?', right: 'swayed back and forth', wrong: ['rose up', 'darted between'], ev: 'swayed back and forth' },
            { s: 'What size are the bubbles?', right: 'tiny', wrong: ['huge', 'long'], ev: 'Tiny bubbles' },
          ],
          w: { prompt: 'Write two words from the text that helped you make your mind picture. Tell what each one helped you see.', rows: 3, accept: 'two words or phrases from the text with what they show (for example: bright orange — the fish; swayed — the seaweed moving)' } },
        { title: 'The Kitchen at Dinner Time', lines: ['Steam rose from a big pot of soup.', 'The bread was warm and crusty, and its smell filled the room.', 'Spoons clinked against bowls.', 'Everyone sat around the long wooden table, talking and smiling.'],
          qs: [
            { s: 'Which word helps you hear the spoons?', right: 'clinked', wrong: ['rose', 'warm'], ev: 'clinked' },
            { s: 'Which words help you feel the bread?', right: 'warm and crusty', wrong: ['long wooden', 'big pot'], ev: 'warm and crusty' },
            { s: 'What rose from the soup?', right: 'steam', wrong: ['bubbles', 'smoke'], ev: 'Steam rose' },
            { s: 'What kind of table is it?', right: 'long and wooden', wrong: ['small and round', 'glass'], ev: 'the long wooden table' },
          ],
          w: { prompt: 'Write two words from the text that helped you make your mind picture. Tell what each one helped you see, hear or feel.', rows: 3, accept: 'two words or phrases from the text with what they show (for example: clinked — I heard the spoons; warm and crusty — I felt the bread)' } },
      ],
    },
    choose: {
      boxes: true,
      lead: 'Reading stopped making sense. Which fix-up is the best? Circle.',
      items: [
        ['You read: “The tortoise lumbered across the sand.” You do not know “lumbered.”', 'Reread the sentence and use the clues.', 'Skip the whole page and read the next one.', 'Read faster.'],
        ['You lost track of who is talking.', 'Go back and reread.', 'Close the book.', 'Look out the window.'],
        ['The text tells about a beaver dam. You do not know what a dam looks like.', 'Look at the picture.', 'Turn to the very last page.', 'Stop reading.'],
        ['You read a fact about the moon that seems wrong.', 'Ask a question and check.', 'Skip it.', 'Read it faster and move on.'],
        ['The story is about a sleepover. You have been to one.', 'Use what you know.', 'Read the title again.', 'Skip the page.'],
        ['You do not know why the boy is upset.', 'Reread the part before.', 'Turn the page and keep going.', 'Stop reading.'],
      ],
    },
    draw: { frames: [
      { h: 100, prompt: 'Draw your mind picture of the text. Label three things with words from the text.', accept: 'a drawing that matches the text read, with three labels taken from the text' },
      { h: 100, prompt: 'Draw what you saw in your mind. Write two describing words from the text under it.', accept: 'a drawing that matches the text read, with two describing words from the text' },
    ] },
  },

  'G2-876': {
    lines: 'ELAR.2.6.E make connections to personal experiences, ideas in other texts, and society; ELAR.2.7.A describe personal connections to a variety of sources; ELAR.2.7.B write brief comments on literary or informational texts that demonstrate an understanding of the text.',
    teach: 'There are three kinds of connections: text-to-self (my life), text-to-text (another book) and text-to-world (our community or the world). Read the story, sort the connections, then write a short comment that shows you understood the text: what happened, and what you think.',
    plan: { 1: ['text:2', 'tw'], 2: ['text:3', 'tw'], 3: ['text:4', 'tw'] },
    text: {
      boxes: true,
      lead: 'Read. Check the answer.',
      texts: [
        { title: 'The Garden Club', pic: 'spring/watering_can', lines: ['Our school started a garden club.', 'Every Friday, we water the plants and pull weeds.', 'This spring, we grew carrots, beans and sunflowers.', 'We gave the vegetables to a food bank to help families in our town.'],
          qs: [
            { s: '“I help my grandma water her plants.”', right: 'text-to-self', wrong: ['text-to-text', 'text-to-world', 'not a connection'], ev: '*' },
            { s: '“I read another book where a class grew a pumpkin.”', right: 'text-to-text', wrong: ['text-to-self', 'text-to-world', 'not a connection'], ev: '*' },
            { s: '“I read this book on Monday.”', right: 'not a connection', wrong: ['text-to-self', 'text-to-text', 'text-to-world'], ev: '*' },
            { s: '“Food banks help many families get food.”', right: 'text-to-world', wrong: ['text-to-self', 'text-to-text', 'not a connection'], ev: '*' },
            { s: 'What did the club do with the vegetables?', right: 'gave them to a food bank', wrong: ['sold them', 'ate them at lunch'], ev: 'to a food bank' },
          ],
          w: { prompt: 'Write a comment about the text. Tell one thing the club did and what you think about it.', rows: 3, accept: 'a comment that shows understanding (for example: The club gave vegetables to a food bank. I think that was kind because families needed food.)' } },
        { title: 'Lost Tooth Trouble', pic: 'body parts/tooth', lines: ['Ravi’s tooth fell out at recess.', 'He put it in his pocket, but later the pocket was empty!', 'Ravi and his friend Sofia looked all over the playground.', 'Sofia found the tiny tooth by the slide.', 'Ravi wrapped it in a napkin and thanked her.'],
          qs: [
            { s: '“I lost a tooth at school too.”', right: 'text-to-self', wrong: ['text-to-text', 'text-to-world', 'not a connection'], ev: '*' },
            { s: '“I know a book where a boy loses his cap.”', right: 'text-to-text', wrong: ['text-to-self', 'text-to-world', 'not a connection'], ev: '*' },
            { s: '“I read this story after lunch.”', right: 'not a connection', wrong: ['text-to-self', 'text-to-text', 'text-to-world'], ev: '*' },
            { s: '“Kids all over the world lose teeth at about this age.”', right: 'text-to-world', wrong: ['text-to-self', 'text-to-text', 'not a connection'], ev: '*' },
            { s: 'Where did Sofia find the tooth?', right: 'by the slide', wrong: ['in his pocket', 'in a napkin'], ev: 'by the slide' },
          ],
          w: { prompt: 'Write a comment about the story. Tell what happened and what you think of Sofia.', rows: 3, accept: 'a comment that shows understanding (for example: Sofia found Ravi’s lost tooth by the slide. I think she was a good friend.)' } },
        { title: 'Clean-Up Day', pic: 'around the house/rake', lines: ['Saturday was Clean-Up Day on our street.', 'Our neighbors came out with gloves, bags and rakes.', 'We picked up trash and planted flowers by the sidewalk.', 'Mr. Diaz made lemonade for everyone.', 'By lunch, the street looked bright and clean.'],
          qs: [
            { s: '“I helped my family rake leaves last fall.”', right: 'text-to-self', wrong: ['text-to-text', 'text-to-world', 'not a connection'], ev: '*' },
            { s: '“I read a book where a class cleaned up a park.”', right: 'text-to-text', wrong: ['text-to-self', 'text-to-world', 'not a connection'], ev: '*' },
            { s: '“People in many towns work together to keep parks clean.”', right: 'text-to-world', wrong: ['text-to-self', 'text-to-text', 'not a connection'], ev: '*' },
            { s: '“I read this story on a Friday.”', right: 'not a connection', wrong: ['text-to-self', 'text-to-text', 'text-to-world'], ev: '*' },
            { s: 'How did the neighbors help?', right: 'They picked up trash and planted flowers.', wrong: ['They went to the beach for the day.', 'They stayed inside and watched a movie.'], ev: 'We picked up trash and planted flowers' },
          ],
          w: { prompt: 'Write a comment about the text. Tell what the neighbors did and what you think about it.', rows: 3, accept: 'a comment that shows understanding (for example: The neighbors picked up trash and planted flowers. I think working together made the street look nice.)' } },
        { title: 'Pen Pals', pic: 'post office/letter', lines: ['Mai lives in Texas. Her pen pal, Lukas, lives in Germany.', 'They write letters every month.', 'Mai told Lukas about rodeos and tacos.', 'Lukas told Mai about snowy mountains and pretzels.', 'One day they hope to visit each other.'],
          qs: [
            { s: '“I write letters to my cousin.”', right: 'text-to-self', wrong: ['text-to-text', 'text-to-world', 'not a connection'], ev: '*' },
            { s: '“I read a book where two friends sent each other postcards.”', right: 'text-to-text', wrong: ['text-to-self', 'text-to-world', 'not a connection'], ev: '*' },
            { s: '“I read this book in the library.”', right: 'not a connection', wrong: ['text-to-self', 'text-to-text', 'text-to-world'], ev: '*' },
            { s: '“Kids in different countries learn about each other.”', right: 'text-to-world', wrong: ['text-to-self', 'text-to-text', 'not a connection'], ev: '*' },
            { s: 'What did Lukas tell Mai about?', right: 'snowy mountains and pretzels', wrong: ['rodeos and tacos', 'beaches and shells'], ev: 'snowy mountains and pretzels' },
          ],
          w: { prompt: 'Write a comment about the text. Tell one thing Mai and Lukas share and what you think about pen pals.', rows: 3, accept: 'a comment that shows understanding (for example: Mai told Lukas about rodeos. I think having a pen pal is fun because you learn about another place.)' } },
      ],
    },
  },

  'G2-877': {
    lines: 'ELAR.2.9.F recognize characteristics of multimodal and digital texts.',
    teach: 'Compare a print article, a web page and an infographic about the same topic. Name what each one uses: words, photos, captions, links, videos, sound, icons and charts. Read each question together.',
    plan: { 1: ['learn', 'choose:4'], 2: ['choose:3', 'match:4'], 3: ['choose:3', 'match:5'] },
    learn: { title: 'One topic, three kinds of text', pic: 'classroom/computer', lines: ['**Print article:** words and photos on paper, with captions.', '**Web page:** words, photos, links to click, and sometimes a video.', '**Infographic:** a picture full of facts, with icons, numbers and short labels.', '**Multimodal:** a text that uses more than one way to tell, like words, pictures, sound and video.'] },
    choose: {
      lead: 'Read. Circle the answer.',
      items: [
        ['Which kind of text can have a link you click?', 'a web page', 'a print article', 'a paper poster'],
        ['Which kind of text shows facts with icons and numbers in one big picture?', 'an infographic', 'a thank-you letter', 'a storybook'],
        ['A web page about dolphins has a video. What does the video add?', 'moving pictures', 'a page number', 'a table of contents'],
        ['What does a caption under a photo do?', 'tells about the photo', 'opens a new page', 'plays a song when tapped'],
        ['A multimodal text uses words, pictures and sound. Which one is multimodal?', 'a web page with a video', 'a page with only words', 'a list of words'],
        ['Which one can you only read on paper, not click?', 'a print article', 'a web page', 'an app'],
        ['What does an icon of a speaker do on a web page?', 'plays sound', 'shows a map', 'prints the page'],
      ],
    },
    match: {
      lead: 'Match each part to what it does. Circle.',
      items: [
        ['a link', 'opens another page'], ['a caption', 'tells about a picture'], ['a video', 'shows moving pictures'],
        ['an icon', 'stands for something'], ['a heading', 'names a part'], ['a chart', 'shows numbers'], ['a search box', 'finds a topic'],
      ],
    },
  },

  /* ---------------------------------------------------------------- g2-informational-texts-questions-words-reasons */
  'G2-878': {
    lines: 'ELAR.2.10.B discuss how the use of text structure contributes to the author’s purpose.',
    teach: 'Authors choose a structure that fits their purpose: steps in order to teach how to do something, compare and contrast to show how two things are alike and different, problem and solution to explain how a problem was fixed. Read each text and talk about why the author chose that structure.',
    plan: { 1: ['learn', 'text:3'], 2: ['text:3', 'choose:2'], 3: ['text:3', 'tw'] },
    learn: { title: 'Text structures', lines: ['**Steps in order:** first, next, then, last — to teach how to do something.', '**Compare and contrast:** both, but, different — to show how things are alike and different.', '**Problem and solution:** a problem, then how it was fixed.'] },
    text: {
      boxes: true,
      lead: 'Read the text. Circle the answer.',
      texts: [
        { title: 'Frogs and Toads', pic: 'reptiles and Amphibians/frog', lines: ['Frogs and toads are both amphibians.', 'Both lay eggs in water.', 'But frogs have smooth, wet skin, and toads have bumpy, dry skin.', 'Frogs have long legs for jumping. Toads have short legs for hopping and walking.'],
          qs: [
            { s: 'What is the structure of this text?', right: 'compare and contrast', wrong: ['steps in order', 'problem and solution'], ev: 'Both lay eggs' },
            { s: 'Which word shows a difference?', right: 'But', wrong: ['Both', 'and'], ev: 'But frogs have smooth' },
            { s: 'Why did the author use this structure?', right: 'to show how frogs and toads are alike and different', wrong: ['to teach how to catch a frog', 'to tell a funny story'], ev: '*' },
            { s: 'How are frogs and toads alike?', right: 'Both lay eggs in water.', wrong: ['Both have bumpy skin.', 'Both have short legs.'], ev: 'Both lay eggs in water.' },
          ],
          w: { prompt: 'Write one more way frogs and toads are different. Use a fact from the text.', rows: 2, accept: 'a difference from the text (for example: Frogs have long legs for jumping, but toads have short legs for hopping and walking.)' } },
        { title: 'How to Plant a Bean', pic: 'spring/watering_can', lines: ['First, fill a cup with soil.', 'Next, push a bean seed into the soil.', 'Then, water it a little every day.', 'Last, put the cup in a sunny window and watch it grow.'],
          qs: [
            { s: 'What is the structure of this text?', right: 'steps in order', wrong: ['compare and contrast', 'problem and solution'], ev: 'First, fill a cup' },
            { s: 'Which words show the structure?', right: 'first, next, then, last', wrong: ['both, but', 'problem, fixed'], ev: 'Next, push' },
            { s: 'Why did the author use this structure?', right: 'to teach how to plant a bean', wrong: ['to compare two plants', 'to tell a story about a garden'], ev: '*' },
            { s: 'What do you do after you push in the seed?', right: 'water it', wrong: ['fill the cup', 'eat the bean'], ev: 'Then, water it' },
          ],
          w: { prompt: 'Why is it important to do the steps in order? Write your answer.', rows: 2, accept: 'the seed needs soil before you plant it and water after; doing steps out of order would not work' } },
        { title: 'The Crowded Bike Rack', pic: 'vehicles/bicycle', lines: ['Our school had a problem.', 'So many kids rode bikes that the bike rack was always full.', 'Bikes were left on the grass, and some got knocked over.', 'The students wrote a letter to the principal.', 'Now there is a second bike rack, and every bike has a spot.'],
          qs: [
            { s: 'What is the structure of this text?', right: 'problem and solution', wrong: ['steps in order', 'compare and contrast'], ev: 'Our school had a problem.' },
            { s: 'What was the problem?', right: 'The bike rack was always full.', wrong: ['Bikes were too fast.', 'No one rode bikes.'], ev: 'the bike rack was always full' },
            { s: 'What was the solution?', right: 'a second bike rack', wrong: ['no more bikes', 'a bigger school'], ev: 'a second bike rack' },
            { s: 'Why did the author use this structure?', right: 'to show how a problem was fixed', wrong: ['to teach how to ride a bike', 'to compare two bikes'], ev: '*' },
          ],
          w: { prompt: 'Write another way the students could have solved the problem.', rows: 2, accept: 'a sensible solution (for example: walk to school some days, park bikes in another place, take turns)' } },
        { title: 'Cats and Dogs', pic: 'animals/dog', lines: ['Cats and dogs are both popular pets.', 'Both need food, water and love.', 'But dogs need to go on walks, and cats use a litter box.', 'Dogs often bark, but cats meow and purr.'],
          qs: [
            { s: 'What is the structure of this text?', right: 'compare and contrast', wrong: ['steps in order', 'problem and solution'], ev: 'Both need food' },
            { s: 'How are cats and dogs alike?', right: 'Both need food, water and love.', wrong: ['Both use a litter box.', 'Both bark.'], ev: 'Both need food, water and love.' },
            { s: 'Which sound do cats make?', right: 'purr', wrong: ['bark', 'howl'], ev: 'cats meow and purr' },
            { s: 'Why did the author use this structure?', right: 'to show how cats and dogs are alike and different', wrong: ['to teach how to wash a dog', 'to tell about a lost cat'], ev: '*' },
          ],
          w: { prompt: 'Write one way cats and dogs are different. Use a fact from the text.', rows: 2, accept: 'a difference from the text (for example: Dogs need walks, but cats use a litter box.)' } },
      ],
    },
    choose: {
      boxes: true,
      lead: 'Which structure fits the author’s purpose best? Circle.',
      items: [
        ['An author wants to teach how to make a paper hat.', 'steps in order', 'compare and contrast', 'problem and solution'],
        ['An author wants to show how bees and wasps are alike and different.', 'compare and contrast', 'steps in order', 'problem and solution'],
        ['An author wants to tell how a town fixed its broken playground.', 'problem and solution', 'steps in order', 'compare and contrast'],
        ['An author wants to teach how to brush your teeth.', 'steps in order', 'problem and solution', 'compare and contrast'],
        ['An author wants to show how summer and winter are different.', 'compare and contrast', 'problem and solution', 'steps in order'],
        ['An author wants to tell how a class stopped wasting paper.', 'problem and solution', 'compare and contrast', 'steps in order'],
      ],
    },
  },

  /* ---------------------------------------------------------------- g2-writing-stories */
  'G2-879': {
    lines: 'ELAR.2.11.E publish and share writing.',
    teach: 'Publishing means making a clean final copy for a reader. Choose the audience first. Then the children check their final copy, share it, and write down what their readers said.',
    plan: { 1: ['choose:4', 'checklist'], 2: ['choose:3', 'checklist', 'frame'], 3: ['choose:2', 'checklist', 'frame'] },
    choose: {
      lead: 'Who is the best audience? Circle.',
      items: [
        ['A thank-you letter to the school nurse', 'the school nurse', 'the school cook', 'the bus driver'],
        ['A story about our class trip, for family night', 'our families', 'the zookeeper', 'kids at another school'],
        ['Bike safety facts for our school newsletter', 'kids and families', 'the bike shop owner', 'the mail carrier'],
        ['A poem for Grandpa’s birthday', 'Grandpa', 'the mail carrier', 'the principal'],
        ['A how-to for our class pet’s care', 'the next class helper', 'the vet', 'the pet store clerk'],
        ['A review of a favorite book, for our class book box', 'readers in our class', 'the book’s author', 'the bus driver'],
      ],
    },
    checklist: { lists: [
      { title: 'My final copy is ready to share', items: ['I wrote a title.', 'I fixed my spelling.', 'Every sentence has a capital and end mark.', 'My handwriting is neat, with spaces.', 'I added a picture that matches my words.', 'I know who my audience is.'], accept: 'every box checked for the child’s own final copy, and a real audience chosen' },
      { title: 'Before I publish', items: ['My title tells what it is about.', 'I read it aloud to check that it makes sense.', 'I fixed spelling and capitals.', 'I used my neatest handwriting.', 'I drew a picture or a cover.', 'I picked who will read it.'], accept: 'every box checked for the child’s own final copy, and a real audience chosen' },
    ] },
    frame: { frames: [
      { title: 'What my readers said', accept: 'the name of a real reader and what the reader said about the child’s published piece', acceptLv: { 3: 'the names of two real readers, a comment from each about the child’s published piece, and one thing the child will do next time' },
        fields: [{ label: 'I shared my writing with:', rows: 1 }, { label: 'One reader said:', rows: 1 }, { label: 'Another reader said:', rows: 1, lv: [3] }, { label: 'Next time I will:', rows: 1, lv: [3] }] },
      { title: 'Sharing my writing', accept: 'the child’s real audience and what they liked about the published piece', acceptLv: { 3: 'the child’s real audience, what they liked, a question they asked, and one thing the child will try next time' },
        fields: [{ label: 'My audience was:', rows: 1 }, { label: 'What they liked:', rows: 1 }, { label: 'A question they asked:', rows: 1, lv: [3] }, { label: 'What I will try next time:', rows: 1, lv: [3] }] },
    ] },
  },

  /* ---------------------------------------------------------------- g2-writing-to-inform */
  'G2-880': {
    lines: 'ELAR.2.13.A generate questions for formal and informal inquiry with adult assistance; ELAR.2.13.F cite sources appropriately.',
    teach: 'Good research questions cannot be answered with yes or no, and they ask about the topic. When we use a book, we write down where the facts came from: the title and the author. Read the book covers together and copy them onto the sources list.',
    plan: { 1: ['choose:3', 'text:2'], 2: ['choose:2', 'text:3'], 3: ['choose:2', 'text:2', 'tw'] },
    choose: {
      boxes: true,
      lead: 'Which is the best research question for the topic? Check it.',
      items: [
        ['Our topic: sea turtles.', 'What do sea turtles eat?', 'Why do you like sea turtles?', 'Is a sea turtle cute?'],
        ['Our topic: honeybees.', 'How do honeybees make wax?', 'What is your favorite bug?', 'Do you like honeybees?'],
        ['Our topic: the moon.', 'Why does the moon change shape?', 'What do you think of the moon?', 'Did you see the moon last night?'],
        ['Our topic: cactus plants.', 'How do cactus plants store water?', 'What color is your cactus pot?', 'Is a cactus plant pretty?'],
        ['Our topic: rainbows.', 'How do rainbows form?', 'Why do you like rainbows?', 'Did you ever see a rainbow?'],
      ],
    },
    text: {
      boxes: true,
      lead: 'Read the book cover. Circle the answer.',
      texts: [
        { title: 'Sea Turtles of the Gulf', kind: 'Book cover', by: 'by Maria Delgado', pic: 'ocean life/sea_turtle', lines: ['Published by Bluewater Books, 2021'],
          qs: [
            { s: 'What is the title of the book?', right: 'Sea Turtles of the Gulf', wrong: ['Maria Delgado', 'Bluewater Books'], ev: '*' },
            { s: 'Who is the author?', right: 'Maria Delgado', wrong: ['Bluewater Books', 'Sea Turtles'], ev: '*' },
            { s: 'Why do we write the author in our sources list?', right: 'to show who wrote the facts', wrong: ['to make the list look longer', 'to draw a picture'], ev: '*' },
          ],
          w: { prompt: 'Write this book in your sources list: the title, then the author.', rows: 2, accept: 'Sea Turtles of the Gulf, by Maria Delgado (title and author spelled as on the cover)' } },
        { title: 'Baby Turtles Hatch!', kind: 'Book cover', by: 'by Sam Okafor', pic: 'ocean life/sea_turtle', lines: ['Published by Little Fins Press, 2019'],
          qs: [
            { s: 'What is the title of the book?', right: 'Baby Turtles Hatch!', wrong: ['Sam Okafor', 'Little Fins Press'], ev: '*' },
            { s: 'Who is the author?', right: 'Sam Okafor', wrong: ['Little Fins Press', 'Baby Turtles'], ev: '*' },
            { s: 'Why do we write the author in our sources list?', right: 'to show who wrote the facts', wrong: ['to make the list look longer', 'to draw a picture'], ev: '*' },
          ],
          w: { prompt: 'Write this book in your sources list: the title, then the author.', rows: 2, accept: 'Baby Turtles Hatch!, by Sam Okafor (title and author spelled as on the cover)' } },
        { title: 'Ocean Animals A to Z', kind: 'Book cover', by: 'by Lily Chen', pic: 'ocean life/octopus', lines: ['Published by Seashell House, 2022'],
          qs: [
            { s: 'What is the title of the book?', right: 'Ocean Animals A to Z', wrong: ['Lily Chen', 'Seashell House'], ev: '*' },
            { s: 'Who is the author?', right: 'Lily Chen', wrong: ['Seashell House', 'Ocean Animals'], ev: '*' },
            { s: 'Why do we write the author in our sources list?', right: 'to show who wrote the facts', wrong: ['to make the list look longer', 'to draw a picture'], ev: '*' },
          ],
          w: { prompt: 'Write this book in your sources list: the title, then the author.', rows: 2, accept: 'Ocean Animals A to Z, by Lily Chen (title and author spelled as on the cover)' } },
        { title: 'Turtle Rescue Team', kind: 'Book cover', by: 'by Jamal Brooks', pic: 'ocean life/sea_turtle', lines: ['Published by Green Wave Books, 2020'],
          qs: [
            { s: 'What is the title of the book?', right: 'Turtle Rescue Team', wrong: ['Jamal Brooks', 'Green Wave Books'], ev: '*' },
            { s: 'Who is the author?', right: 'Jamal Brooks', wrong: ['Green Wave Books', 'Turtle Rescue'], ev: '*' },
            { s: 'Why do we write the author in our sources list?', right: 'to show who wrote the facts', wrong: ['to make the list look longer', 'to draw a picture'], ev: '*' },
          ],
          w: { prompt: 'Write this book in your sources list: the title, then the author.', rows: 2, accept: 'Turtle Rescue Team, by Jamal Brooks (title and author spelled as on the cover)' } },
      ],
    },
  },
};
