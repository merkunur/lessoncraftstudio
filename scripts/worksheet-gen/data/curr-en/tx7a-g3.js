/**
 * tx7a-g3.js — grade 3 of the English Texas batch TX7a (G3-956 … G3-962): word partners in a text (ELAR.3.3.D), monitoring
 * comprehension and fixing it (ELAR.3.6.I), rhyme scheme, stanzas and sound devices in poems (ELAR.3.9.B), the author's
 * tools: imagery, simile, onomatopoeia (ELAR.3.10.D), first- or third-person point of view (ELAR.3.10.E), writing a poem
 * (ELAR.3.12.A) and pronoun cases in a draft (ELAR.3.11.D.vii). Every text and poem is original; every answer about a text
 * stands in that text. In a text, [[word|n]] marks word partner n (underlined, numbered) and {n} a stop sign; **bold**
 * marks the phrase a question is about.
 */
'use strict';

module.exports = {
  /* ---------------------------------------------------------------- g3-words-and-their-meanings */
  'G3-956': {
    lines: 'ELAR.3.3.D identify, use, and explain the meaning of antonyms, synonyms, idioms, homophones, and homographs in a text.',
    teach: 'Read the box with the class and act out one example of each kind: point up and down for antonyms, say “big” and “large” for synonyms, write “flower” and “flour” for homophones, show a picture of a bat and a baseball bat for homographs, and explain “raining cats and dogs” for an idiom. Level 1: the child circles the kind for each pair of bold words. Level 2: in the story, the child names each pair of underlined words and writes what the second word means there. Level 3: the child also writes a sentence for each meaning of the homograph and says the idiom in plain words.',
    note: 'Every pair is one kind only: a homograph on this page is spelled the same but is never a homophone pair, and a homophone pair is never spelled the same. If a child says a homograph pair is “the same word”, ask: “Does it mean the same thing both times?”',
    sensitive: false,
    plan: { 1: ['learn', 'x7kinds:5'], 2: ['x7wtext', 'x7pairs1'], 3: ['x7wtext', 'x7pairs2', 'x7hg'] },
    learn: { title: 'Five kinds of word partners', lines: [
      '**Antonyms** have opposite meanings: up and down.',
      '**Synonyms** have almost the same meaning: big and large.',
      '**Homophones** sound the same but are spelled differently and mean different things: flower and flour.',
      '**Homographs** are spelled the same but mean different things: a bat that flies and a baseball bat.',
      'An **idiom** is a group of words that means something different from what each word says: “raining cats and dogs” means raining very hard.',
    ] },
    x7kinds: { lead: 'Look at the bold words. What kind of word partners are they? Circle one.', items: [
      { s: 'The soup was **hot**, but the lemonade was **cold**.', k: 'antonyms' },
      { s: 'The puppy is **tiny** now, but it will be **huge** one day.', k: 'antonyms' },
      { s: 'Our team **won** the first game and **lost** the second one.', k: 'antonyms' },
      { s: 'The store **opens** at nine and **closes** at six.', k: 'antonyms' },
      { s: 'The maze was **hard**, and the last puzzle was even more **difficult**.', k: 'synonyms' },
      { s: 'Dad was **glad** to see us, and Grandma was **happy** too.', k: 'synonyms' },
      { s: 'The kitten is **little**, and its bed is **small** too.', k: 'synonyms' },
      { s: 'Jake **began** his homework when Mom **started** dinner.', k: 'synonyms' },
      { s: 'I can **hear** the birds from **here**.', k: 'homophones' },
      { s: 'The **knight** rode his horse all **night**.', k: 'homophones' },
      { s: 'We **ate** dinner at **eight** o’clock.', k: 'homophones' },
      { s: 'Can you **see** the **sea** from the top of the hill?', k: 'homophones' },
      { s: 'The **wind** was too strong, so we had to **wind** up the kite string.', k: 'homographs' },
      { s: 'She wore a red **bow** in her hair and took a **bow** after the play.', k: 'homographs' },
      { s: 'A **tear** rolled down his cheek when he saw the **tear** in his kite.', k: 'homographs' },
      { s: 'Please **close** the gate. The horses are **close** to the road.', k: 'homographs' },
      { s: 'Mia was **over the moon** when she got a puppy.', k: 'idiom' },
      { s: 'The spelling test was **a piece of cake**.', k: 'idiom' },
      { s: 'Grandpa is **under the weather**, so he is resting today.', k: 'idiom' },
      { s: '“**Hold your horses**!” said Mom. “We need to wait for the bus.”', k: 'idiom' },
    ] },
    x7pairs1: { lead: 'Find each numbered pair in the story. Write its kind. Then write what the second word means there.', means: true },
    x7pairs2: { lead: 'Find each numbered pair in the story. Write its kind.' },
    x7hg: { lead: 'Write a sentence for each meaning of {w}.', lead2: 'Write the sentence with the idiom again in plain words.' },
    stories: [
      { title: 'The Windy Picnic', lines: [
        'On Saturday, the [[wind|1]] blew hard across the park. Nora had to [[wind|1]] her kite string tight so the kite would not blow away. Her little brother was [[glad|2]] to come along, and Grandma was [[happy|2]] too.',
        '',
        'Nora could [[hear|3]] ducks quacking from [[here|3]]. The water in the pond was [[cold|4]], but the sand by the slide was [[hot|4]]. Then Nora let the kite go. It flew up on the first try! Flying a kite was [[a piece of cake|5]]. At the end of the day, everyone walked home tired and happy.',
      ], pairs: [
        { n: 1, words: ['wind', 'wind'], kind: 'homographs', ask: 'the second **wind**', means: 'to turn or wrap it around (to roll up the string)' },
        { n: 2, words: ['glad', 'happy'], kind: 'synonyms', ask: '**happy**', means: 'glad' },
        { n: 3, words: ['hear', 'here'], kind: 'homophones', ask: '**here**', means: 'in this place' },
        { n: 4, words: ['cold', 'hot'], kind: 'antonyms', ask: '**hot**', means: 'very warm (the opposite of cold)' },
        { n: 5, words: ['a piece of cake'], kind: 'idiom', ask: '**a piece of cake**', means: 'very easy' },
      ], hg: { word: 'wind', m1: 'moving air', m2: 'to turn or wrap something around' },
      idiom: { sentence: 'Flying a kite was **a piece of cake**.', plain: 'very easy', rewrite: 'Flying a kite was very easy.' } },
      { title: 'The Class Play', lines: [
        'Our class put on a play about a sleepy bear. In the play, the bear sails across the [[sea|1]] to [[see|1]] his cousin. My friend Sam [[began|2]] to giggle when the curtain opened, and soon the whole class [[started|2]] to laugh.',
        '',
        'In the middle of the play, I [[forgot|3]] my lines! Then my teacher whispered one word, and I [[remembered|3]] the rest. At the end, I wore a red [[bow|4]] on my costume and took a [[bow|4]] with my class. Everyone clapped and cheered. I was [[over the moon|5]].',
      ], pairs: [
        { n: 1, words: ['sea', 'see'], kind: 'homophones', ask: '**see**', means: 'visit (go and meet)' },
        { n: 2, words: ['began', 'started'], kind: 'synonyms', ask: '**started**', means: 'began' },
        { n: 3, words: ['forgot', 'remembered'], kind: 'antonyms', ask: '**remembered**', means: 'thought of it again (the opposite of forgot)' },
        { n: 4, words: ['bow', 'bow'], kind: 'homographs', ask: 'the second **bow**', means: 'bending forward to thank the people clapping' },
        { n: 5, words: ['over the moon'], kind: 'idiom', ask: '**over the moon**', means: 'very, very happy' },
      ], hg: { word: 'bow', m1: 'a knot of ribbon', m2: 'bending forward to say thank you' },
      idiom: { sentence: 'I was **over the moon**.', plain: 'very, very happy', rewrite: 'I was very, very happy.' } },
      { title: 'A Day at the Lake', lines: [
        'Every summer, Max’s family goes to the lake. Max wanted to swim right away, but Mom said, “[[Hold your horses|1]]! First we unpack the car.” After lunch, Max and his sister each got a turn to [[row|2]] the little boat past a [[row|2]] of tall trees.',
        '',
        'The water was [[calm|3]] and [[peaceful|3]]. Max’s fishing pole was [[long|4]], and his sister’s was [[short|4]]. Max caught one fish, and his sister caught [[two|5]]. Then Dad caught one [[too|5]]. They let all the fish swim back into the lake.',
      ], pairs: [
        { n: 1, words: ['Hold your horses'], kind: 'idiom', ask: '**Hold your horses**', means: 'wait; be patient' },
        { n: 2, words: ['row', 'row'], kind: 'homographs', ask: 'the second **row**', means: 'a line of things side by side' },
        { n: 3, words: ['calm', 'peaceful'], kind: 'synonyms', ask: '**peaceful**', means: 'calm and quiet' },
        { n: 4, words: ['long', 'short'], kind: 'antonyms', ask: '**short**', means: 'not long' },
        { n: 5, words: ['two', 'too'], kind: 'homophones', ask: '**too**', means: 'also' },
      ], hg: { word: 'row', m1: 'to move a boat with oars', m2: 'a line of things side by side' },
      idiom: { sentence: 'Mom said, “**Hold your horses**! First we unpack the car.”', plain: 'wait, be patient', rewrite: 'Mom said, “Wait a minute! First we unpack the car.”' } },
      { title: 'Lily’s Lost Tooth', lines: [
        'Lily had a loose tooth for a week. On Monday, she bit into a [[hard|1]] apple instead of her [[soft|1]] bread, and the tooth came out! The tooth was [[tiny|2]], and the gap it left was [[small|2]] too.',
        '',
        'A [[tear|3]] rolled down Lily’s cheek, but she was not sad. She was surprised! Then she saw a [[tear|3]] in the envelope for the tooth, so Dad gave her a [[new|4]] one. Lily [[knew|4]] just where to put it: under her pillow. When Grandma told the story of her own first lost tooth, Lily was [[all ears|5]].',
      ], pairs: [
        { n: 1, words: ['hard', 'soft'], kind: 'antonyms', ask: '**soft**', means: 'easy to press or bite (the opposite of hard)' },
        { n: 2, words: ['tiny', 'small'], kind: 'synonyms', ask: '**small**', means: 'little' },
        { n: 3, words: ['tear', 'tear'], kind: 'homographs', ask: 'the second **tear**', means: 'a rip' },
        { n: 4, words: ['new', 'knew'], kind: 'homophones', ask: '**knew**', means: 'was sure of; had in her mind' },
        { n: 5, words: ['all ears'], kind: 'idiom', ask: '**all ears**', means: 'listening very carefully' },
      ], hg: { word: 'tear', m1: 'a drop of water from the eye', m2: 'a rip' },
      idiom: { sentence: 'When Grandma told the story of her own first lost tooth, Lily was **all ears**.', plain: 'listening very carefully', rewrite: 'Lily listened very carefully.' } },
    ],
  },

  /* ---------------------------------------------------------------- g3-discussing-stories-and-reading-aloud */
  'G3-957': {
    lines: 'ELAR.3.6.I monitor comprehension and make adjustments such as re-reading, using background knowledge, asking questions, and annotating when understanding breaks down.',
    teach: 'Model it first: read a text aloud and stop where you get stuck. Think aloud: “Where is the answer? Did the text already tell me? Then I reread. Will it tell me soon? Then I read on. Do I know it from my own life? Then I use what I know. Does the text never tell me, and I do not know? Then I ask a question.” Level 1: at each stop sign the child circles the fix that works. Level 2: the child marks the text while reading, answers two questions, and writes and answers one question of their own. Level 3: before reading, the child writes what they know; after, a wrong idea the text fixed.',
    note: 'Each stop has one fix that works, because the answer is in one place only: earlier in the text (reread), a little later (read on), in the child’s own life (use what I know), or nowhere in the text (ask a question). If a child picks another fix, ask: “Where did you find the answer?”',
    sensitive: false,
    plan: { 1: ['learn', 'x7mtext', 'x7stops'], 2: ['x7mkey', 'x7mtext', 'x7mq:2', 'x7myq'], 3: ['x7before', 'x7mkey', 'x7mtext', 'x7after'] },
    learn: { title: 'When you get stuck, fix it', lines: [
      '**Reread**: the text already told you. Go back and read it again.',
      '**Read on**: the text tells you a little later. Keep reading.',
      '**Use what I know**: the text does not say it, but you know it from your own life.',
      '**Ask a question**: the text does not say it, and you do not know it. Ask someone or look it up.',
    ] },
    x7stops: { lead: 'At each stop sign, a reader gets stuck. Circle the fix that works.' },
    x7mkey: { lead: 'As you read, write a mark in the margin, next to the words it fits.', accept: 'marks the child wrote in the margin beside the lines as they read (✓ I knew this, ? I wonder, ! surprising, ↺ I reread this); any honest marks', marks: [['✓', 'I knew this'], ['?', 'I wonder'], ['!', 'surprising'], ['↺', 'I reread this']] },
    x7mq: { lead: 'Answer each question. Reread or read on to check. Check one.' },
    x7myq: { lead: 'Write one question you wondered about. Reread, then write the answer (or where you could find it).', labels: ['My question:', 'The answer:'], accept: 'a question the child really wondered about the text, and its answer from the text, or where to look if the text does not tell' },
    x7before: { lead: 'Before you read: what do you already know about {topic}?', labels: ['I know:', 'I think:'] },
    x7after: { lead: 'After you read: write a wrong idea you had, and the words in the text that fixed it.', labels: ['I thought:', 'The text says:'] },
    texts: [
      { title: 'Night Flyers', topic: 'bats', wrongIdea: 'bats were blind', fixWords: 'Many people think bats are blind, but that is not true. Bats can see.', lines: [
        'Many people think bats are blind, but that is not true. Bats can see. Most bats are nocturnal. {1} That means they sleep during the day and wake up at night. A little brown bat weighs about as much as a quarter, but it can catch hundreds of mosquitoes in one night. As it flies, the bat makes high squeaks. The squeaks bounce off a bug and come back to the bat’s ears. Then the bat knows just where the bug is. {2} Some bats do not eat bugs at all. Fruit bats eat fruit and drink nectar from flowers. In the morning, the bats fly back to their cave and hang upside down to sleep. {3}',
      ], stops: [
        { n: 1, say: 'You do not know the word **nocturnal**.', fix: 'read on' },
        { n: 2, say: 'You wonder which other animals find food with sounds like this.', fix: 'ask a question' },
        { n: 3, say: 'You forgot how much a little brown bat weighs.', fix: 'reread' },
      ], qs: [
        { s: 'What does **nocturnal** mean?', right: 'awake at night, asleep in the day', wrong: ['able to see well in the dark at night', 'living in a dark cave all year long', 'catching flying bugs in the dark'], ev: 'That means they sleep during the day and wake up at night.' },
        { s: 'How does a bat find a bug in the dark?', right: 'It listens for its squeaks.', wrong: ['It smells the bug.', 'It waits for the bug to land.', 'It feels the wind from the bug.'], ev: 'The squeaks bounce off a bug and come back to the bat’s ears.' },
        { s: 'About how much does a little brown bat weigh?', right: 'about as much as a quarter', wrong: ['about as much as a watermelon', 'about as much as a backpack', 'about as much as an apple'], ev: 'A little brown bat weighs about as much as a quarter' },
      ] },
      { title: 'Maya and Pepper', topic: 'dogs and rainy days', wrongIdea: 'soggy meant sleepy', fixWords: 'Soggy means very, very wet.', lines: [
        'Maya pulled on her yellow boots and zipped up her raincoat. “Don’t forget Pepper,” said Mom. Pepper, Maya’s little dog, needs a walk every morning. Maya clipped on his leash, and they stepped out into the rain. At the corner, they met Mr. Ortiz, the crossing guard. He stepped into the street and held up his big red sign. {1} Maya and Pepper crossed safely. They walked around the block two times. Pepper sniffed every bush and splashed in every puddle. Back home, Maya dried Pepper with an old towel. “You are one soggy dog,” she said. {2} Pepper’s fur was dripping. Soggy means very, very wet. “Mom, how many times did we walk around the block?” she asked. She could not remember. {3}',
      ], stops: [
        { n: 1, say: 'You wonder why the cars stop when Mr. Ortiz holds up his sign.', fix: 'use what I know' },
        { n: 2, say: 'You do not know the word **soggy**.', fix: 'read on' },
        { n: 3, say: 'Like Maya, you forgot how many times they walked around the block.', fix: 'reread' },
      ], qs: [
        { s: 'What does **soggy** mean?', right: 'very, very wet', wrong: ['very, very dirty', 'very, very tired', 'very, very cold'], ev: 'Soggy means very, very wet.' },
        { s: 'How many times did Maya and Pepper walk around the block?', right: 'two times', wrong: ['one time', 'three times', 'four times'], ev: 'They walked around the block two times.' },
        { s: 'What did Mr. Ortiz do at the corner?', right: 'He held up his big red sign.', wrong: ['He walked Pepper around the block.', 'He dried Pepper with a towel.', 'He splashed in a puddle.'], ev: 'held up his big red sign' },
      ] },
      { title: 'The Ship of the Desert', topic: 'camels', wrongIdea: 'a camel’s hump was full of water', fixWords: 'Many people think a camel’s hump is full of water. It is not. The hump is full of fat.', lines: [
        'Camels live in hot, dry deserts, where there is little food and water. Many people think a camel’s hump is full of water. It is not. The hump is full of fat. {1} When a camel cannot find food, its body uses the fat to keep going. A thirsty camel can drink about thirty gallons of water in a few minutes. Camels have two rows of long eyelashes. The eyelashes keep blowing sand out of their eyes. {2} Wide, flat feet help camels walk on soft sand without sinking. Camels can even close their noses during a sandstorm. For thousands of years, people have used camels to carry heavy loads across the desert. {3}',
      ], stops: [
        { n: 1, say: 'You wonder why a camel’s hump is full of fat.', fix: 'read on' },
        { n: 2, say: 'You wonder why blowing sand in a camel’s eyes would be a problem.', fix: 'use what I know' },
        { n: 3, say: 'You wonder how heavy a load one camel can carry.', fix: 'ask a question' },
      ], qs: [
        { s: 'What is inside a camel’s hump?', right: 'fat', wrong: ['water', 'sand', 'air'], ev: 'The hump is full of fat.' },
        { s: 'How does the fat in the hump help a camel?', right: 'It uses the fat when it has no food.', wrong: ['It keeps the camel cool in the sun.', 'It stores water for the camel to drink.', 'It helps the camel walk on soft sand.'], ev: 'When a camel cannot find food, its body uses the fat to keep going.' },
        { s: 'What do a camel’s long eyelashes do?', right: 'They keep sand out of its eyes.', wrong: ['They keep the hot sun off its back.', 'They help it find water at night.', 'They help it close its nose.'], ev: 'The eyelashes keep blowing sand out of their eyes.' },
      ] },
      { title: 'Spiders on the Move', topic: 'spiders', wrongIdea: 'spiders were insects', fixWords: 'Spiders are not insects. An insect has six legs, and a spider has eight.', lines: [
        'Lily found a small brown spider in her bathroom. She did not squish it. She put a cup over it, slid a card under the cup, and carried the spider outside. {1} Spiders are not insects. An insect has six legs, and a spider has eight. Insects have three body parts, and spiders have only two. Most spiders spin silk. {2} They use it to make webs, to wrap up food, and even to travel. A tiny spider climbs to the top of a blade of grass and lets out a long thread of silk. The wind lifts the thread, and the spider floats away! This is called ballooning. {3} Some spiders float for many miles this way.',
      ], stops: [
        { n: 1, say: 'You wonder why Lily used a cup and not her hand.', fix: 'use what I know' },
        { n: 2, say: 'You wonder what spiders use their silk for.', fix: 'read on' },
        { n: 3, say: 'You are not sure what **ballooning** means.', fix: 'reread' },
      ], qs: [
        { s: 'How many legs does a spider have?', right: 'eight', wrong: ['six', 'four', 'ten'], ev: 'a spider has eight' },
        { s: 'What is **ballooning**?', right: 'floating away on a silk thread', wrong: ['spinning a round web in the grass', 'wrapping up food in silk', 'climbing to the top of the grass'], ev: 'The wind lifts the thread, and the spider floats away!' },
        { s: 'How many body parts does a spider have?', right: 'two', wrong: ['three', 'six', 'eight'], ev: 'spiders have only two' },
      ] },
    ],
  },

  /* ---------------------------------------------------------------- g3-point-of-view-and-comparing-texts: poems */
  'G3-958': {
    lines: 'ELAR.3.9.B explain rhyme scheme, sound devices, and structural elements such as stanzas in a variety of poems;',
    teach: 'Read each poem aloud twice, the second time with the class. Find the rhyme scheme together: say the last word of each line, give the first end sound A, a line that rhymes with it A too, a new end sound B, then C, and start again at A in the next stanza. Count the stanzas (groups of lines) and the lines. Then hunt for sound devices: a word that sounds like what it names (onomatopoeia), the same first sound again and again (alliteration), and a line the poet repeats. Level 1: one poem, a letter after each line. Level 2: two poems. Level 3: three poems and a sentence about what a sound word makes the reader hear.',
    note: 'Every line ending rhymes exactly or not at all, so each stanza has one rhyme scheme. Short words such as the, a and and do not count for alliteration.',
    sensitive: false,
    plan: { 1: ['learn', 'x7poems:1', 'x7pq'], 2: ['x7poems:2', 'x7pq'], 3: ['x7poems:3', 'x7pq'] },
    learn: { title: 'How a poem is built', lines: [
      'A **stanza** is a group of lines in a poem, like a paragraph in a story.',
      'The **rhyme scheme** shows which lines rhyme. The first line’s end sound is **A**. A line that rhymes with it is **A** too. A new end sound is **B**, then **C**. Start again at **A** in each stanza.',
      'Sound devices: **onomatopoeia**, a word that sounds like what it names (woof, splash); **alliteration**, the same first sound again and again (big brown bears); a **repeated** line.',
    ] },
    x7poems: { lv: {
      1: { lead: 'Read the poem. Write A, B, or C in the box after each line. Then circle its rhyme scheme.', boxes: true, schemes: true },
      2: { lead: 'Read the poems. Circle the rhyme scheme of each poem’s stanzas.', schemes: true },
      3: { lead: 'Read the poems. Circle the rhyme scheme of each poem’s stanzas.', schemes: true },
    } },
    x7pq: { lv: {
      1: { lead: 'Answer about the poem. Circle.', asks: [{ k: 'stanzas' }, { k: 'lines' }] },
      2: { lead: 'Find the sound devices. Circle or check.', asks: [{ k: 'sound', poem: 0 }, { k: 'allit', poem: 1 }, { k: 'rep', poem: 0 }] },
      3: { lead: 'Find the sound devices. Circle or check. Then write.', asks: [{ k: 'sound', poem: 0 }, { k: 'allit', poem: 1 }], hear: true },
    } },
    poems: [
      { id: 'rain', title: 'Rainy Day', scheme: 'AABB', st: [
        ['Tap, tap, tap on the glass,', 'Rain falls on the grass.', 'Puddles grow by the door,', 'Bigger than before.'],
        ['Tap, tap, tap on the glass,', 'Six slow snails pass.', 'The sun comes out to play,', 'And the big clouds drift away.'],
      ], sound: 'tap', notSound: ['falls', 'grow'], allit: 'Six slow snails pass', notAllit: ['Rain falls on the grass', 'Puddles grow by the door'], rep: 'Tap, tap, tap on the glass,', notRep: ['Puddles grow by the door,', 'And the big clouds drift away.'], hear: 'the sound of raindrops hitting the window, one after another' },
      { id: 'pan', title: 'Saturday Breakfast', scheme: 'ABAB', st: [
        ['Sizzle in the pan,', 'The eggs are cooking fast.', 'I eat all I can,', 'This meal will not last!'],
        ['Sizzle in the pan,', 'Pancakes pile up high.', 'Then in comes Dan,', 'He gives a happy sigh.'],
      ], sound: 'sizzle', notSound: ['cooking', 'pile'], allit: 'Pancakes pile up high', notAllit: ['The eggs are cooking fast', 'Then in comes Dan'], rep: 'Sizzle in the pan,', notRep: ['I eat all I can,', 'The eggs are cooking fast.'], hear: 'the hissing sound of food cooking in a hot pan' },
      { id: 'cat', title: 'Lulu', scheme: 'ABCB', st: [
        ['My cat sleeps in the sun,', 'Curled up like a ball.', 'Lazy, lovely Lulu', 'Does not hear me call.'],
        ['Purr goes my sleepy cat,', 'Curled up like a ball.', 'She dreams of chasing mice,', 'Then yawns and stretches tall.'],
      ], sound: 'purr', notSound: ['sleeps', 'dreams'], allit: 'Lazy, lovely Lulu', notAllit: ['Does not hear me call', 'She dreams of chasing mice'], rep: 'Curled up like a ball.', notRep: ['Does not hear me call.', 'Then yawns and stretches tall.'], hear: 'the soft, rumbling sound a happy cat makes' },
      { id: 'bees', title: 'In the Garden', scheme: 'AABB', st: [
        ['Buzz, buzz, in the flowers,', 'Bees work for hours.', 'They visit every garden tree,', 'As busy as can be.'],
        ['Buzz, buzz, in the flowers,', 'In sun and summer showers.', 'Then home they go to rest,', 'Their hive is the best.'],
      ], sound: 'buzz', notSound: ['work', 'visit'], allit: 'In sun and summer showers', notAllit: ['Bees work for hours', 'They visit every garden tree'], rep: 'Buzz, buzz, in the flowers,', notRep: ['They visit every garden tree,', 'Then home they go to rest,'], hear: 'the humming sound bees make as they fly' },
      { id: 'train', title: 'The Train', scheme: 'ABAB', st: [
        ['Choo-choo! Here it comes,', 'Along the railroad track.', 'Wheels that roll like drums', 'Never once look back.'],
        ['Choo-choo! Here it comes,', 'Long and loud and black.', 'Kids hold up their thumbs', 'As it rolls down the track.'],
      ], sound: 'choo-choo', notSound: ['roll', 'hold'], allit: 'Long and loud and black', notAllit: ['Wheels that roll like drums', 'Kids hold up their thumbs'], rep: 'Choo-choo! Here it comes,', notRep: ['Wheels that roll like drums', 'Kids hold up their thumbs'], hear: 'the puffing, whistling sound of a train' },
      { id: 'snow', title: 'Snow Day', scheme: 'ABCB', st: [
        ['Crunch, crunch, in the snow,', 'I walk up the hill.', 'My sled is ready,', 'The air is cold and still.'],
        ['Crunch, crunch, in the snow,', 'Sam slides down so fast.', 'We laugh and giggle and shout,', 'And wish this day would last.'],
      ], sound: 'crunch', notSound: ['walk', 'laugh'], allit: 'Sam slides down so fast', notAllit: ['I walk up the hill', 'We laugh and giggle and shout'], rep: 'Crunch, crunch, in the snow,', notRep: ['My sled is ready,', 'We laugh and giggle and shout,'], hear: 'the sound of boots stepping into deep snow' },
      { id: 'pond', title: 'At the Pond', scheme: 'AABB', st: [
        ['Ribbit! says the frog,', 'Sitting on a log.', 'The water is so green,', 'The best pond I have seen.'],
        ['Ducks dive down deep,', 'Then take a little sleep.', 'Fish swim round and round', 'Without a single sound.'],
        ['Ribbit! says the frog,', 'Hopping off the log.', 'Into the pond he goes,', 'Right up to his nose.'],
      ], sound: 'ribbit', notSound: ['hopping', 'swim'], allit: 'Ducks dive down deep', notAllit: ['Sitting on a log', 'Into the pond he goes'], rep: 'Ribbit! says the frog,', notRep: ['Sitting on a log.', 'Fish swim round and round'], hear: 'the croaking call of a frog' },
      { id: 'bike', title: 'My Bike', scheme: 'ABCB', st: [
        ['I ride my bike to school,', 'The cool wind is in my face.', 'I ring my bell, ding-ding!', 'I win the morning race.'],
        ['Past the bakery and bank,', 'I pedal up the hill.', 'My legs are tired now,', 'But I keep going still.'],
        ['I ride my bike to school,', 'I lock it by the door.', 'I cannot wait to ride', 'Home again at four.'],
      ], sound: 'ding-ding', notSound: ['ride', 'pedal'], allit: 'Past the bakery and bank', notAllit: ['The cool wind is in my face', 'I lock it by the door'], rep: 'I ride my bike to school,', notRep: ['I pedal up the hill.', 'The cool wind is in my face.'], hear: 'the bright ringing of a bike bell' },
    ],
  },

  /* ---------------------------------------------------------------- g3-point-of-view-and-comparing-texts: author's tools */
  'G3-959': {
    lines: 'ELAR.3.10.D describe how the author’s use of imagery, literal and figurative language such as simile, and sound devices such as onomatopoeia achieves specific purposes;',
    teach: 'Read the box, then read a few passages aloud and ask: “What does this make you see, hear, smell, taste, or feel?” Imagery describes with the senses; a simile compares two things with like or as; onomatopoeia is a word that sounds like what it names. Level 1: the child names the tool in each bold phrase. Level 2: the child also chooses why the author used it. Level 3: the child finds all three tools in a paragraph, explains one in a sentence, and writes a plain sentence again with a simile.',
    note: 'On this page each bold phrase uses one tool only: a simile always compares with like or as, onomatopoeia is the sound word alone, and imagery describes with the senses without comparing.',
    sensitive: false,
    plan: { 1: ['learn', 'x7tool:5'], 2: ['x7tool:4'], 3: ['x7para', 'x7explain'] },
    learn: { title: 'Three tools authors use', lines: [
      '**Imagery**: words that help you see, hear, smell, taste, or feel something, without comparing it: the soft, warm blanket.',
      '**Simile**: words that compare two different things with like or as: as quiet as a mouse.',
      '**Onomatopoeia**: a word that sounds like what it names: crash!',
    ] },
    x7tool: { lv: {
      1: { lead: 'Read each passage. Circle the tool the author used in the bold words.' },
      2: { lead: 'Read each passage. Circle the tool in the bold words. Then check why the author used it.', why: true },
    }, items: [
      { s: 'Max ran in from the rain. Soon the room was full of **the sour smell of a wet dog**.', tool: 'imagery', why: 'to help us smell the room', whyNot: ['to help us hear the storm outside', 'to show how fast Max ran in', 'to tell us what time it was'] },
      { s: 'Grandma set down **a warm, sticky cinnamon roll with white icing** on my plate.', tool: 'imagery', why: 'to help us taste the roll', whyNot: ['to help us hear Grandma', 'to show how big the plate was', 'to tell us where Grandma lives'] },
      { s: 'We walked through the park on **bright orange leaves under a cold gray sky**.', tool: 'imagery', why: 'to help us see the fall day', whyNot: ['to help us hear the birds', 'to show how long the walk was', 'to tell us who went on the walk'] },
      { s: 'At the beach, I ran across **hot, golden sand that burned my bare feet**.', tool: 'imagery', why: 'to help us feel the hot sand', whyNot: ['to help us hear the waves crash', 'to show how far the beach was', 'to tell us what day it was'] },
      { s: 'The library was **as quiet as a mouse**. Nobody said a word.', tool: 'simile', why: 'to show how quiet it was', whyNot: ['to tell us a mouse lives there', 'to show how big the library was', 'to help us hear the people'] },
      { s: 'After the long race, my legs felt **like wet noodles**.', tool: 'simile', why: 'to show how weak the legs felt', whyNot: ['to tell us what we ate for lunch', 'to show how long the race was', 'to help us hear the crowd cheering'] },
      { s: 'The new puppy’s fur was **as soft as a cloud**.', tool: 'simile', why: 'to show how soft the fur was', whyNot: ['to tell us it was a cloudy day', 'to show how small the puppy was', 'to help us hear the puppy bark'] },
      { s: 'The frozen pond was **as smooth as glass**, so we skated all afternoon.', tool: 'simile', why: 'to show how smooth the ice was', whyNot: ['to tell us the pond was made of glass', 'to show how cold the day was', 'to help us hear the skates scrape'] },
      { s: '**Crash!** The tall tower of blocks fell to the floor.', tool: 'onomatopoeia', why: 'to help us hear the crash', whyNot: ['to show how tall the tower was', 'to help us see the blocks', 'to tell us who built the tower'] },
      { s: 'The bacon went **sizzle** in the hot pan.', tool: 'onomatopoeia', why: 'to help us hear the bacon', whyNot: ['to show how big the pan was', 'to help us taste the bacon', 'to tell us when we ate breakfast'] },
      { s: 'All night long, the rain went **drip, drop** on our tent.', tool: 'onomatopoeia', why: 'to help us hear the rain', whyNot: ['to show how big the tent was', 'to help us see the rain', 'to tell us where we camped'] },
      { s: 'The bees went **buzz** around the purple flowers.', tool: 'onomatopoeia', why: 'to help us hear the bees', whyNot: ['to show what color the flowers were', 'to tell us how many bees there were', 'to help us smell the flowers'] },
    ] },
    x7para: { lead: 'Find the author’s tools in the paragraph. Check one answer for each question.' },
    x7explain: { lead: 'Choose one tool from the paragraph. Why did the author use it? Write a sentence.', lead2: 'Write this plain sentence again with a simile: {plain}' },
    paras: [
      { title: 'A Big Wave', lines: ['On Saturday, we went to the beach. A huge wave rolled in, as tall as a house. Whoosh! It broke over the rocks. I felt the cold, salty spray on my face. My little brother ran back to our towel and hid under it.'],
        tools: { simile: 'as tall as a house', onomatopoeia: 'Whoosh', imagery: 'the cold, salty spray on my face' },
        why: '“as tall as a house” helps us picture how big the wave was', plain: 'The car was fast.', simileEg: 'The car was as fast as a cheetah.' },
      { title: 'The Storm', lines: ['The sky turned dark in the afternoon. Boom! Thunder shook the windows. The rain fell like tiny drums on the roof. Through the open door, I smelled the wet dirt and the green grass. Mom and I played cards by the window until the storm was over.'],
        tools: { simile: 'like tiny drums on the roof', onomatopoeia: 'Boom', imagery: 'the wet dirt and the green grass' },
        why: '“Boom!” helps us hear how loud the thunder was', plain: 'The night was dark.', simileEg: 'The night was as dark as a closet.' },
      { title: 'Pancake Morning', lines: ['Dad and I made pancakes for breakfast. The batter was as thick as glue. Plop! Dad dropped a big spoonful into the pan. Soon the kitchen smelled sweet and buttery. We ate the pancakes with fresh strawberries.'],
        tools: { simile: 'as thick as glue', onomatopoeia: 'Plop', imagery: 'smelled sweet and buttery' },
        why: '“smelled sweet and buttery” helps us smell the pancakes cooking', plain: 'The baby was small.', simileEg: 'The baby was as small as a doll.' },
      { title: 'The Big Game', lines: ['Our team played soccer at the park. The grass was wet, and my socks felt cold and soggy. Thump! I kicked the ball hard. It flew like a rocket into the net. Everyone cheered, and we hugged our coach.'],
        tools: { simile: 'like a rocket', onomatopoeia: 'Thump', imagery: 'my socks felt cold and soggy' },
        why: '“like a rocket” shows how fast the ball flew', plain: 'The box was heavy.', simileEg: 'The box was as heavy as a rock.' },
    ],
  },

  /* ---------------------------------------------------------------- g3-point-of-view-and-comparing-texts: point of view */
  'G3-960': {
    lines: 'ELAR.3.10.E identify the use of literary devices, including first- or third-person point of view;',
    teach: 'Read the box with the class. Read one passage aloud and ask: “Is the narrator in the story? Which words tell you?” In first person the narrator says I, me, my, we; in third person the narrator is outside and says he, she, they and the characters’ names. Level 1: the child circles first person or third person for each passage. Level 2: the child also circles the clue words in the passage and chooses who tells it. Level 3: some passages have a character saying “I” inside quotation marks, which does not make it first person; then the child writes two sentences again in the third person.',
    note: 'Only the words outside quotation marks show the narrator. In “‘I can do it!’ shouted Marco. He …” the narrator says he, so it is third person.',
    sensitive: false,
    plan: { 1: ['learn', 'x7pov1:6'], 2: ['learn', 'x7pov2:4'], 3: ['learn3', 'x7pov3:3', 'x7rewrite:2'] },
    learn: { title: 'Who tells the story?', lines: [
      'In **first person**, the narrator is in the story and tells it with I, me, my, we, and us.',
      'In **third person**, the narrator is outside the story and tells it with he, she, they, and the characters’ names.',
    ] },
    learn3: { title: 'Who tells the story?', lines: [
      'In **first person**, the narrator is in the story and tells it with I, me, my, we, and us.',
      'In **third person**, the narrator is outside the story and tells it with he, she, they, and the characters’ names.',
      'Careful: a character can say “I” inside quotation marks in a third-person story. Look at the words outside the quotation marks.',
    ] },
    x7pov1: { lead: 'Read each passage. Circle first person or third person.' },
    x7pov2: { lead: 'Read each passage. Circle the clue words in it. Circle first person or third person. Then circle who tells it.', who: true },
    x7pov3: { lead: 'Read each passage. Look outside the quotation marks. Circle first person or third person.', traps: 2 },
    x7rewrite: { lead: 'Write each sentence again in the third person. Use the name.', items: [
      { s: 'I fed my fish and cleaned its bowl.', name: 'Mia', key: 'Mia fed her fish and cleaned its bowl.' },
      { s: 'I lost my mitten at recess.', name: 'Sam', key: 'Sam lost his mitten at recess.' },
      { s: 'We packed our lunches for the field trip.', name: 'Ava and Noah', key: 'Ava and Noah packed their lunches for the field trip.' },
      { s: 'I helped my dad wash the car.', name: 'Rosa', key: 'Rosa helped her dad wash the car.' },
      { s: 'I read my library book before bed.', name: 'Kim', key: 'Kim read her library book before bed.', also: 'Kim reads her library book before bed.' },
    ] },
    pov: [
      { s: 'My name is Ava. Every Saturday, I help my grandpa feed his chickens. We fill a bucket with corn.', p: 1, who: 'Ava', clues: ['My', 'I', 'my', 'We'] },
      { s: 'I could not find my red sneaker anywhere. Then my dog, Biscuit, trotted in with it. I am Leo, and Biscuit is my best friend.', p: 1, who: 'Leo', clues: ['I', 'my', 'I am'] },
      { s: 'Mom said, “Sofia, it is your turn to pick the movie.” I picked one about penguins, and my brother groaned.', p: 1, who: 'Sofia', clues: ['I', 'my'] },
      { s: 'Our class planted beans in paper cups. My bean sprouted first! Ms. Green said, “Great job, Ethan.” I watered it every day.', p: 1, who: 'Ethan', clues: ['Our', 'My', 'I'] },
      { s: 'We went to the county fair last summer. My sister won a blue ribbon for her lemon pie, and I ate a corn dog.', p: 1, who: null, clues: ['We', 'My', 'I'], lv: [1, 3] },
      { s: 'When the power went out, I grabbed a flashlight. My little brother and I built a blanket fort and told stories.', p: 1, who: null, clues: ['I', 'My'], lv: [1, 3] },
      { s: 'Jamal tied his shoes and grabbed his backpack. He ran to the bus stop just as the bus pulled up.', p: 3, name: 'Jamal', clues: ['Jamal', 'his', 'He'] },
      { s: 'Lucy and her dad built a birdhouse. They painted it bright yellow and hung it in the oak tree.', p: 3, name: 'Lucy', clues: ['Lucy', 'her', 'They'] },
      { s: 'The twins, Ben and Ella, found a turtle by the creek. They watched it crawl slowly back into the water.', p: 3, name: 'Ben and Ella', clues: ['Ben and Ella', 'They'] },
      { s: 'Rosa practiced her spelling words every night. On Friday, she got every word right on her test.', p: 3, name: 'Rosa', clues: ['Rosa', 'her', 'she'] },
      { s: 'Grandma Rose baked bread every Sunday. She let Nora knead the dough, and Nora shaped it into a braid.', p: 3, name: 'Grandma Rose', clues: ['Grandma Rose', 'She', 'Nora'] },
      { s: '“I can climb to the top!” shouted Marco. He grabbed the rope and pulled himself up, one hand at a time.', p: 3, name: 'Marco', clues: ['Marco', 'He', 'himself'], trap: true, lv: [3] },
      { s: 'Anna looked at the empty cookie jar. “I did not eat them,” she said, but her face was covered in crumbs.', p: 3, name: 'Anna', clues: ['Anna', 'she', 'her'], trap: true, lv: [3] },
      { s: 'Leo held up his drawing. “I made this for you,” he told his mom. She hung it on the fridge.', p: 3, name: 'Leo', clues: ['Leo', 'his', 'he', 'She'], trap: true, lv: [3] },
      { s: '“I think it will rain,” said Dad. Kayla looked at the gray sky and packed her umbrella.', p: 3, name: 'Kayla', clues: ['Dad', 'Kayla', 'her'], trap: true, lv: [3] },
    ],
  },

  /* ---------------------------------------------------------------- g3-narrative-writing */
  'G3-961': {
    lines: 'ELAR.3.12.A compose literary texts, including personal narratives and poetry, using genre characteristics and craft;',
    teach: 'Read the model poem aloud and point out its tools: the rhyme at the line ends, a simile with like or as, a sound word. Then plan together: choose a topic, and fill the four sense boxes with words about it (what you see, hear, smell, feel). Level 1: the child finishes three short rhyming poems with a word from the bank. Level 2: the child plans, then writes two stanzas that rhyme AABB with a simile and a sound word on the writing page, and checks the checklist. Level 3: the child writes two or three stanzas, rhyming or free verse, and tells the feeling the poem should give the reader.',
    note: 'In the Level 1 word bank, one word in each poem fits both the rhyme and the meaning; the other words rhyme but make no sense, or make sense but do not rhyme. A Level 2 or 3 poem is the child’s own: accept any poem that follows the checklist.',
    sensitive: false,
    plan: { 1: ['x7plan', 'x7couplet:3'], 2: ['x7plan', 'x7model', 'x7write1'], 3: ['x7plan', 'x7model', 'x7write2'] },
    x7plan: { topics: ['a storm', 'my dog', 'recess'], senses: ['I see', 'I hear', 'I smell', 'I feel'], lv: {
      1: { lead: 'Plan a poem. Circle a topic. Write words for your senses.', senseRows: 2, accept: 'a topic circled or written, and at least one sense word in each box' },
      2: { lead: 'Plan your poem. Circle a topic. Write words for your senses. Then write two rhyming pairs.', senseRows: 2, pattern: ['AABB'], accept: 'a topic, sense words in the four boxes, and two pairs of rhyming words for the poem' },
      3: { lead: 'Plan your poem. Circle a topic. Write words for your senses. Choose rhyme or free verse.', senseRows: 2, pattern: ['AABB', 'ABAB', 'free verse'], accept: 'a topic, sense words in the four boxes, and the form chosen (with rhyming pairs if the poem rhymes)' },
    } },
    x7couplet: { lead: 'Finish each little poem with a word from the bank. The word must rhyme AND make sense.', items: [
      { l1: 'The storm clouds rumble in the sky,', l2: 'The thunder booms, and birds ___ by.', right: 'fly', rhymeOnly: 'pie', senseOnly: 'rush', fits: ['fly', 'rush', 'hurry', 'zoom'], rhymes: ['fly', 'pie', 'sky', 'high', 'dry', 'by', 'shy'] },
      { l1: 'My puppy likes to run and play,', l2: 'He chases balls in the yard all ___.', right: 'day', rhymeOnly: 'hay', senseOnly: 'morning', fits: ['day', 'morning', 'night', 'week', 'summer'], rhymes: ['day', 'hay', 'play', 'way', 'gray', 'say', 'may'] },
      { l1: 'At recess we race across the grass,', l2: 'Then line up fast and go back to ___.', right: 'class', rhymeOnly: 'glass', senseOnly: 'school', fits: ['class', 'school', 'lunch', 'work'], rhymes: ['class', 'glass', 'grass', 'pass', 'mass'] },
      { l1: 'The snow is soft and white and deep,', l2: 'Outside, the town is still ___.', right: 'asleep', rhymeOnly: 'sheep', senseOnly: 'quiet', fits: ['asleep', 'quiet', 'dark', 'cold', 'white'], rhymes: ['asleep', 'sheep', 'deep', 'keep', 'jeep', 'sleep'] },
      { l1: 'My cat curls up in a sunny spot,', l2: 'She naps all day when it is ___.', right: 'hot', rhymeOnly: 'pot', senseOnly: 'warm', fits: ['hot', 'warm', 'sunny', 'quiet'], rhymes: ['hot', 'pot', 'spot', 'not', 'lot', 'dot'] },
      { l1: 'I baked a cake for my friend Kate,', l2: 'I put it on a big round ___.', right: 'plate', rhymeOnly: 'gate', senseOnly: 'tray', fits: ['plate', 'tray', 'dish', 'table'], rhymes: ['plate', 'gate', 'Kate', 'late', 'great', 'eight'] },
    ] },
    x7model: { poems: [
      { title: 'My Dog Rufus', st: [
        ['My dog runs fast across the yard,', 'His paws go thump, he plays so hard.', 'His fur is soft as fluffy snow,', 'He wags his tail, and off we go!'],
        ['At night he sleeps beside my bed,', 'A pillow underneath his head.', 'He snores just like a bumblebee.', 'My dog is the best dog for me.'],
      ], note: 'The tools: a simile (soft as fluffy snow), a sound word (thump), and lines that rhyme AABB.' },
      { title: 'Recess', st: [
        ['The bell goes ring-ring, we run outside,', 'We climb the bars and take the slide.', 'The sun is hot, the sky is blue,', 'My friends and I have lots to do.'],
        ['We race as fast as rockets fly,', 'Our kickball sails up to the sky.', 'Too soon the bell rings, time to go,', 'We walk back in, all in a row.'],
      ], note: 'The tools: a simile (as fast as rockets fly), a sound word (ring-ring), and lines that rhyme AABB.' },
    ] },
    x7write1: { title: 'My Poem', lines: 4, stanzas: 2, rowH: 50, gap: 14, letters: ['A', 'A', 'B', 'B'], checkLead: 'Check each one when your poem has it.', checks: ['a title', 'two stanzas', 'lines that rhyme AABB', 'a simile (like or as)', 'a sound word', 'words from my sense boxes'], accept: 'the child’s own poem of two four-line stanzas that rhyme AABB, with a title, a simile and a sound word' },
    x7write2: { title: 'My Poem', lines: 4, stanzas: 3, rowH: 36, gap: 8, optional: true, form: ['rhyming', 'free verse'], checkLead: 'Check each one when your poem has it.', checks: ['a title', 'two or three stanzas', 'sense words from my plan', 'a simile (like or as)', 'a sound word', 'a strong last line'], feeling: true, accept: 'the child’s own poem of two or three stanzas, rhyming or free verse, with the craft on the checklist and a line on the feeling it should give the reader' },
  },

  /* ---------------------------------------------------------------- g3-sentences-and-conventions */
  'G3-962': {
    lines: 'ELAR.3.11.D.vii edit drafts using standard English conventions, including pronouns, including subjective, objective, and possessive cases;',
    teach: 'Read the box and act out the three jobs: one child does an action (“She waves.”), another receives it (“Sam waves to her.”), and one holds up something they own (“The hat is hers.”). Teach the trick for pairs: cover the other person’s name and listen. “Sam and me went” becomes “me went”, which sounds wrong, so write “Sam and I went”. Level 1: the child circles the pronoun that fits each blank (two choices). Level 2: three choices, then the child sorts pronouns by their job. Level 3: the child finds the pronoun mistakes in a draft and writes each one correctly.',
    note: 'Every blank has one right pronoun, and the Level 3 draft has exactly the mistakes listed in the key; every other pronoun in it is correct. In Level 3 the key names the other person first (“Sam and I”, “my dad and I”), as the tip on the page teaches.',
    sensitive: false,
    plan: { 1: ['learn1', 'x7blanks1', 'x7blanks2'], 2: ['x7blanks3', 'x7psort:5'], 3: ['learn', 'x7draft'] },
    learn1: { title: 'Three jobs of pronouns', lines: [
      'A pronoun that **does the action**: I, he, she, we, they. **She** runs.',
      'A pronoun that **receives the action**, after the verb or after words like to, for, and with: me, him, her, us, them. Dad helps **them**.',
      'A pronoun that **shows who owns something**: my, mine, his, her, hers, our, ours, their, theirs. The hat is **hers**.',
    ] },
    learn: { title: 'Three jobs of pronouns', lines: [
      'A pronoun that **does the action**: I, he, she, we, they. **She** runs.',
      'A pronoun that **receives the action**, after the verb or after words like to, for, and with: me, him, her, us, them. Dad helps **them**.',
      'A pronoun that **shows who owns something**: my, mine, his, her, hers, our, ours, their, theirs. The hat is **hers**.',
      'Tip: in “Sam and I”, cover “Sam and”. Would you say “I went” or “me went”?',
    ] },
    x7blanks1: { lead: 'Circle the pronoun that fits each blank.', k: 2, off: 0 },
    x7blanks2: { lead: '', k: 2, off: 3 },
    x7blanks3: { lead: 'Circle the pronoun that fits each blank.', k: 3, off: 0 },
    x7psort: { lead: 'What job does the bold pronoun do? Circle.', items: [
      { s: '**She** kicked the ball into the net.', c: 0 },
      { s: '**They** rode their bikes to the park.', c: 0 },
      { s: '**We** baked muffins for the bake sale.', c: 0 },
      { s: '**He** fed the goldfish before school.', c: 0 },
      { s: 'Mom hugged **him** at the door.', c: 1 },
      { s: 'The coach thanked **us** for helping.', c: 1 },
      { s: 'Grandma called **them** on the phone.', c: 1 },
      { s: 'The puppy licked **her** on the nose.', c: 1 },
      { s: 'The red backpack is **hers**.', c: 2 },
      { s: 'That kite is **theirs**.', c: 2 },
      { s: '**His** sandwich fell on the floor.', c: 2 },
      { s: 'The first prize is **ours**.', c: 2 },
    ] },
    x7draft: { lead: 'This draft has {n} pronoun mistakes. Find each one. Write the wrong words, then the right words.' },
    paragraphs: [
      { title: 'The Lemonade Stand', text: 'Ella and Ben set up a lemonade stand. {1} made a sign with big red letters. A man stopped and asked Ben for a cup, so Ben poured one for {2}. Ella smiled at {3} brother. At the end of the day, {4} counted the money together.', blanks: [
        { n: 1, right: 'They', wrong: ['Them', 'Their'] }, { n: 2, right: 'him', wrong: ['he', 'his'] }, { n: 3, right: 'her', wrong: ['she', 'hers'] }, { n: 4, right: 'they', wrong: ['them', 'their'] },
      ] },
      { title: 'The Class Garden', text: 'Our class planted a garden. Ms. Lopez gave {1} each a packet of seeds. {2} planted beans in a long row. Sam watered the beans every day, so that job was {3}. When the beans grew tall, Ms. Lopez took a picture of {4}.', blanks: [
        { n: 1, right: 'us', wrong: ['we', 'our'] }, { n: 2, right: 'We', wrong: ['Us', 'Our'] }, { n: 3, right: 'his', wrong: ['him', 'he'] }, { n: 4, right: 'them', wrong: ['they', 'their'] },
      ] },
      { title: 'The Lost Puppy', text: 'Maya found a puppy in the park. {1} looked around for its owner. A boy ran up and said, “That puppy is {2}!” Maya gave the puppy to {3}. The boy hugged {4} puppy and thanked Maya.', blanks: [
        { n: 1, right: 'She', wrong: ['Her', 'Hers'] }, { n: 2, right: 'mine', wrong: ['me', 'my'] }, { n: 3, right: 'him', wrong: ['he', 'his'] }, { n: 4, right: 'his', wrong: ['him', 'he'] },
      ] },
      { title: 'Grandpa’s Photos', text: 'Grandpa came to visit {1} on Sunday. {2} brought a big box of old photos. My sister and I looked at {3} with him. In one photo, Grandpa was a boy holding {4} first fishing pole.', blanks: [
        { n: 1, right: 'us', wrong: ['we', 'our'] }, { n: 2, right: 'He', wrong: ['Him', 'His'] }, { n: 3, right: 'them', wrong: ['they', 'their'] }, { n: 4, right: 'his', wrong: ['him', 'he'] },
      ] },
      { title: 'The Science Fair', text: 'Leo and I made a volcano for the science fair. {1} worked on it for a week. The judges gave {2} a blue ribbon. Leo said the volcano was {3} best project ever. I took the ribbon home and hung it in {4} room.', blanks: [
        { n: 1, right: 'We', wrong: ['Us', 'Our'] }, { n: 2, right: 'us', wrong: ['we', 'our'] }, { n: 3, right: 'our', wrong: ['us', 'we'] }, { n: 4, right: 'my', wrong: ['me', 'I'] },
      ] },
      { title: 'Soccer Practice', text: 'Nora and Jack play on the same soccer team. Coach Reed gives {1} a new drill every week. Nora is fast, so the coach lets {2} play forward. Jack is the goalie, and the big gloves are {3}. After practice, {4} both drink lots of water.', blanks: [
        { n: 1, right: 'them', wrong: ['they', 'their'] }, { n: 2, right: 'her', wrong: ['she', 'hers'] }, { n: 3, right: 'his', wrong: ['him', 'he'] }, { n: 4, right: 'they', wrong: ['them', 'their'] },
      ] },
    ],
    drafts: [
      { title: 'Our Camping Trip', lines: ['Last weekend, me and my dad went camping.', 'We set up our tent by the lake.', 'Dad handed the flashlight to I.', 'At night, him and I roasted marshmallows.', 'They were so good that I ate all of mines.'], errors: [
        { bad: 'me and my dad', good: 'my dad and I' }, { bad: 'to I', good: 'to me' }, { bad: 'him and I', good: 'he and I' }, { bad: 'mines', good: 'mine' },
      ] },
      { title: 'Our New Puppy', lines: ['My sister and me got a new puppy.', 'We named her Daisy.', 'Daisy sleeps in a basket by my bed, but the basket is really her’s.', 'Every morning, Daisy licks my sister and I on the cheek.', 'Dad says Daisy loves we.'], errors: [
        { bad: 'My sister and me', good: 'My sister and I' }, { bad: 'her’s', good: 'hers' }, { bad: 'my sister and I', good: 'my sister and me' }, { bad: 'loves we', good: 'loves us' },
      ] },
      { title: 'Field Day', lines: ['On Field Day, Jake and me ran in the sack race.', 'Him fell down at the start, but he got up fast.', 'Our teacher cheered for Jake and I.', 'We did not win, but the coaches clapped, and then them gave us ribbons.'], errors: [
        { bad: 'Jake and me', good: 'Jake and I' }, { bad: 'Him', good: 'He' }, { bad: 'Jake and I', good: 'Jake and me' }, { bad: 'them gave', good: 'they gave' },
      ] },
      { title: 'At the Library', lines: ['Ms. Park, our librarian, read a funny book to Ava and I.', 'Ava laughed so hard that her face turned red.', 'After that, Ava and me each picked a book to take home.', 'My book was about sharks, and her’s was about whales.', 'Ms. Park gave we stickers too.'], errors: [
        { bad: 'Ava and I', good: 'Ava and me' }, { bad: 'Ava and me', good: 'Ava and I' }, { bad: 'her’s', good: 'hers' }, { bad: 'gave we', good: 'gave us' },
      ] },
    ],
  },
};
