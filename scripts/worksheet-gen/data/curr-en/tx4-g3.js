/**
 * tx4-g3.js — Grade 3 of the English Texas batch TX4 (G3-930 … G3-948): reading, writing, speaking and listening
 * (ELAR TEKS 110.5). Every text is original; every answer is in the text or taught in the box on the page.
 */
'use strict';

module.exports = {
  /* ---------------------------------------------------------------- g3-maps-world-and-state */
  'G3-930': {
    lines: 'ELAR.3.1.B follow, restate, and give oral instructions that involve a series of related sequences of action.',
    teach: 'Read each walk aloud from the teacher page, once. The children restate it to a partner (“Start at …, walk …, then …”) before they trace it on the map with a finger. On level 3 each child writes directions to a place, reads them to a partner, and checks that the partner ended in the right place.',
    note: 'Say each walk only once: holding a series of steps in mind is the skill.',
    plan: { 1: ['map:3'], 2: ['map:4'], 3: ['map:2'] },
    map: {
      lead: 'Listen to your teacher. Say the walk back to a partner. Then follow it on the map with your finger and circle the answer.',
      places: ['school', 'library', 'park', 'bank', 'post office', 'fire station', 'bakery', 'museum', 'zoo', 'pool', 'hospital', 'toy store', 'farm market', 'pet shop', 'police station', 'city hall', 'movie theater', 'grocery store', 'playground', 'bus stop', 'train station', 'bike shop'],
      lv: {
        1: { asks: ['end'], legs: 2 },
        2: { asks: ['end', 'pass', 'end', 'pass'], legs: 3 },
        3: { asks: ['end', 'pass'], legs: 3, give: true },
      },
    },
  },

  /* ---------------------------------------------------------------- g3-reading-long-words */
  'G3-931': {
    lines: 'ELAR.3.2.A.iii decoding compound words, contractions, and abbreviations; ELAR.3.2.B.iii spelling compound words, contractions, and abbreviations.',
    teach: 'A compound word is two words joined (sun + flower = sunflower). A contraction joins two words and an apostrophe takes the place of the missing letters (would not = wouldn’t). An abbreviation is a short way to write a word, often with a period (Doctor = Dr.). Read the sentence first: it tells which word the abbreviation stands for.',
    plan: { 1: ['learn', 'choose:3', 'choose2:3'], 2: ['choose:2', 'choose2:2', 'spell:3'], 3: ['choose2:2', 'spell:5'] },
    learn: { title: 'Compound words, contractions, and abbreviations', lines: ['**Compound word:** two words make one: sun + flower = sunflower.', '**Contraction:** two words, with an apostrophe for the missing letters: do not = don’t, I will = I’ll.', '**Abbreviation:** a short form, often with a period: Doctor = Dr., Street = St., January = Jan.'] },
    choose: {
      lead: 'Which two words make the contraction? Circle.',
      items: [
        ['wouldn’t', 'would not', 'will not', 'could not'], ['they’re', 'they are', 'they were', 'there are'], ['I’ve', 'I have', 'I was', 'I will'],
        ['she’ll', 'she will', 'she would', 'she is'], ['we’re', 'we are', 'we were', 'were not'], ['isn’t', 'is not', 'it is', 'it was'],
        ['you’d', 'you would', 'you did', 'you were'], ['let’s', 'let us', 'let is', 'let it'],
      ],
    },
    choose2: {
      lead: 'Read the sentence. What does the abbreviation stand for? Circle.',
      items: [
        ['**Dr.** Lee checked my ears.', 'Doctor', 'Drive', 'Door'], ['We live on Oak **St.**', 'Street', 'Saint', 'Stop'], ['My birthday is **Jan.** 9.', 'January', 'June', 'July'],
        ['**Mr.** Ruiz drives our bus.', 'Mister', 'Mayor', 'Master'], ['The store opens on **Mon.**', 'Monday', 'Month', 'Morning'], ['The park is on Pine **Ave.**', 'Avenue', 'Average', 'Away'],
        ['We hiked up **Mt.** Bonnell.', 'Mount', 'Main', 'Meet'], ['The fair is on **Sat.**', 'Saturday', 'Sunday', 'Saint'],
      ],
    },
    spell: {
      leads: { 2: 'Read the clue. Write the compound word, contraction, or abbreviation.', 3: 'Listen to your teacher. Write each word. Then check it.' },
      lv: { 2: { clue: true }, 3: { say: true } },
      items: [
        { w: 'sunflower', clue: 'sun + flower = ___', say: 'Write sunflower: sun and flower, one word.' }, { w: 'backpack', clue: 'back + pack = ___', say: 'Write backpack: back and pack, one word.' }, { w: 'rainbow', clue: 'rain + bow = ___', say: 'Write rainbow: rain and bow, one word.' },
        { w: 'don’t', clue: 'do not = ___', say: 'Write the short form of do not.' }, { w: 'can’t', clue: 'cannot = ___', say: 'Write the short form of cannot.' }, { w: 'I’m', clue: 'I am = ___', say: 'Write the short form of I am.' },
        { w: 'Dr.', clue: 'Doctor = ___', say: 'Write the short form of Doctor.' }, { w: 'St.', clue: 'Street = ___', say: 'Write the short form of Street.' }, { w: 'Feb.', clue: 'February = ___', say: 'Write the short form of February.' },
        { w: 'we’ll', clue: 'we will = ___', say: 'Write the short form of we will.' }, { w: 'football', clue: 'foot + ball = ___', say: 'Write football: foot and ball, one word.' }, { w: 'Mr.', clue: 'Mister = ___', say: 'Write the short form of Mister.' },
      ],
    },
  },

  'G3-932': {
    lines: 'ELAR.3.2.B.i spelling multisyllabic words with closed syllables; open syllables; VCe syllables; vowel teams, including digraphs and diphthongs; r-controlled syllables; and final stable syllables; ELAR.3.2.B.iv spelling multisyllabic words with multiple sound-spelling patterns; ELAR.3.2.B.v spelling words using knowledge of syllable division patterns such as VCCV, VCV, and VCCCV.',
    teach: 'Split a long word into syllables first, then spell each part by its syllable type. VCCV: split between the consonants (nap-kin). VCV: try after the vowel first (ro-bot, long vowel); if the word does not sound right, split after the consonant (cab-in, short vowel). VCCCV: keep a blend together (hun-dred, mon-ster).',
    plan: { 1: ['learn', 'choose:4'], 2: ['choose:2', 'choose2:3', 'spell:2'], 3: ['choose2:3', 'spell:4'] },
    learn: { title: 'Six kinds of syllables', lines: ['**closed:** nap, rab (short vowel)  **open:** ro, ti (long vowel)  **VCe:** cake, side', '**vowel team:** rain, boat, coin  **r-controlled:** gar, tur, fer  **consonant-le:** ble, tle, zle', 'Split it: nap-kin (VCCV), ro-bot and cab-in (VCV), hun-dred (VCCCV).'] },
    choose: {
      lead: 'Where does the word split into syllables? Circle.',
      items: [
        { s: 'napkin', right: 'nap-kin', wrong: ['na-pkin', 'napk-in'] }, { s: 'robot', right: 'ro-bot', wrong: ['rob-ot', 'r-obot'] },
        { s: 'hundred', right: 'hun-dred', wrong: ['hund-red', 'hu-ndred'] }, { s: 'tiger', right: 'ti-ger', wrong: ['tig-er', 't-iger'] },
        { s: 'cabin', right: 'cab-in', wrong: ['ca-bin', 'c-abin'] }, { s: 'monster', right: 'mon-ster', wrong: ['mons-ter', 'mo-nster'] },
        { s: 'basket', right: 'bas-ket', wrong: ['ba-sket', 'bask-et'] }, { s: 'music', right: 'mu-sic', wrong: ['mus-ic', 'm-usic'] },
        { s: 'lemon', right: 'lem-on', wrong: ['le-mon', 'l-emon'] }, { s: 'pilgrim', right: 'pil-grim', wrong: ['pi-lgrim', 'pilg-rim'] },
      ],
      ask: 'Where does it split?',
    },
    choose2: {
      lead: 'What kind of syllable is the part in dark letters? Circle.',
      items: [
        { s: '**hel**met', right: 'closed', wrong: ['open', 'vowel team'] }, { s: '**pa**per', right: 'open', wrong: ['closed', 'VCe'] },
        { s: 'cup**cake**', right: 'VCe', wrong: ['closed', 'vowel team'] }, { s: '**rain**coat', right: 'vowel team', wrong: ['VCe', 'open'] },
        { s: '**gar**den', right: 'r-controlled', wrong: ['closed', 'open'] }, { s: 'ta**ble**', right: 'consonant-le', wrong: ['VCe', 'closed'] },
        { s: '**tur**tle', right: 'r-controlled', wrong: ['vowel team', 'closed'] }, { s: 'in**side**', right: 'VCe', wrong: ['open', 'r-controlled'] },
        { s: '**ze**ro', right: 'open', wrong: ['closed', 'r-controlled'] }, { s: 'puz**zle**', right: 'consonant-le', wrong: ['open', 'vowel team'] },
        { s: '**sun**set', right: 'closed', wrong: ['VCe', 'consonant-le'] }, { s: 'tea**pot**', right: 'closed', wrong: ['open', 'r-controlled'] },
      ],
    },
    spell: {
      leads: { 2: 'Read the clue. Say the word in syllables. Write it one syllable at a time.', 3: 'Read the clue. Say the word in syllables. Write it one syllable at a time.' },
      lv: { 2: { clue: true }, 3: { clue: true } },
      items: [
        { w: 'garden', clue: 'We grow beans and corn in the ___.' }, { w: 'pancake', clue: 'I ate a ___ with syrup.' },
        { w: 'turtle', clue: 'A ___ hides in its shell.' }, { w: 'napkin', clue: 'Wipe your mouth with a ___.' },
        { w: 'candle', clue: 'Blow out the ___ on the cake.' }, { w: 'robot', clue: 'The toy ___ can walk and talk.' },
        { w: 'monster', clue: 'The ___ in the story was friendly.' }, { w: 'raincoat', clue: 'Wear a ___ when it pours.' },
        { w: 'sixteen', clue: 'Ten plus six is ___.' }, { w: 'market', clue: 'We buy peaches at the farm ___.' },
      ],
    },
  },

  /* ---------------------------------------------------------------- g3-sentences-and-conventions */
  'G3-933': {
    lines: 'ELAR.3.2.B.ii spelling homophones.',
    teach: 'Homophones sound the same but are spelled differently and mean different things. Read the whole sentence, then ask: “Which meaning fits?” their (belongs to them), there (a place), they’re (they are); to (toward), too (also, or more than enough), two (2).',
    plan: { 1: ['learn', 'choose:4'], 2: ['choose:3', 'spell:3'], 3: ['choose:2', 'spell:3', 'write'] },
    learn: { title: 'Sound the same, spelled differently', lines: ['**their** = belongs to them · **there** = in that place · **they’re** = they are', '**to** = toward · **too** = also, or more than enough · **two** = 2', '**hear** = with your ears · **here** = in this place'] },
    choose: {
      lead: 'Which word fits the sentence? Circle.',
      items: [
        ['The kids hung up ___ coats.', 'their', 'there', 'they’re'], ['Put the box over ___.', 'there', 'their', 'they’re'], ['___ going to the game.', 'They’re', 'There', 'Their'],
        ['We walked ___ the park.', 'to', 'too', 'two'], ['I have ___ sisters.', 'two', 'to', 'too'], ['This soup is ___ hot to eat.', 'too', 'to', 'two'],
        ['Can you ___ the birds sing?', 'hear', 'here', 'hair'], ['Come sit ___ by me.', 'here', 'hear', 'her'],
        ['Yesterday I ___ a whole apple.', 'ate', 'eight', 'eat'], ['The wind ___ my hat off.', 'blew', 'blue', 'blow'],
      ],
    },
    spell: {
      leads: { 2: 'Read the sentence. The word before the line sounds right but has the wrong spelling for this sentence. Write its homophone.', 3: 'Read the sentence. The word before the line sounds right but has the wrong spelling for this sentence. Write its homophone.' },
      lv: { 2: { clue: true, hint: true }, 3: { clue: true, hint: true } },
      groupBy: 'set',
      items: [
        { w: 'pair', hint: 'pear', clue: 'I got a new ___ of shoes.', set: 'pair' }, { w: 'pear', hint: 'pair', clue: 'I ate a juicy green ___.', set: 'pair' },
        { w: 'flour', hint: 'flower', clue: 'Mix ___ and eggs to make pancakes.', set: 'flour' }, { w: 'flower', hint: 'flour', clue: 'A red ___ grew in the pot.', set: 'flour' },
        { w: 'write', hint: 'right', clue: 'Please ___ your name at the top.', set: 'write' }, { w: 'right', hint: 'write', clue: 'Turn ___ at the corner.', set: 'write' },
        { w: 'knew', hint: 'new', clue: 'I ___ the answer!', set: 'knew' }, { w: 'new', hint: 'knew', clue: 'She has a shiny ___ bike.', set: 'knew' },
        { w: 'sea', hint: 'see', clue: 'Whales swim in the ___.', set: 'sea' }, { w: 'won', hint: 'one', clue: 'Our team ___ the game.', set: 'won' },
      ],
    },
    write: { frames: [
      { prompt: 'Write one sentence with “there” and one sentence with “their.”', rows: 4, accept: 'two sentences: “there” used for a place (Put it there.) and “their” for something that belongs to them (their dog)' },
      { prompt: 'Write one sentence with “to” and one sentence with “two.”', rows: 4, accept: 'two sentences: “to” used for toward (We went to school.) and “two” for the number 2 (I have two cats.)' },
    ] },
  },

  'G3-934': {
    lines: 'ELAR.3.11.D.vi prepositions and prepositional phrases.',
    teach: 'A prepositional phrase starts with a preposition (in, on, under, behind, after, during, with, by) and ends with a noun. It can tell where (behind the shed), when (after the storm) or how (with a smile). Writers add one to make a sentence more exact.',
    plan: { 1: ['learn', 'choose:4'], 2: ['choose:3', 'choose2:3'], 3: ['choose2:3', 'write'] },
    learn: { title: 'Prepositional phrases', lines: ['A phrase that starts with a preposition and ends with a noun: **behind the shed**.', '**Where:** under the bridge, across the street  **When:** after the storm, during recess', '**How:** with a smile, by bus, without a sound'] },
    choose: {
      boxes: true,
      lead: 'Which words are the prepositional phrase? Check.',
      items: [
        ['The puppy hid behind the couch.', 'behind the couch', 'The puppy hid behind', 'hid behind'], ['After the storm, we found a rainbow.', 'After the storm', 'we found a rainbow', 'a rainbow'],
        ['Mia came home by bus.', 'by bus', 'Mia came home', 'came home'], ['A frog jumped across the path.', 'across the path', 'A frog jumped across', 'frog jumped'],
        ['We whispered during the movie.', 'during the movie', 'We whispered', 'whispered during'], ['Dad fixed the bike with a wrench.', 'with a wrench', 'Dad fixed the bike', 'the bike'],
        ['The owl slept in the hollow tree.', 'in the hollow tree', 'The owl slept', 'owl slept'], ['Before breakfast, I fed the cat.', 'Before breakfast', 'I fed', 'the cat'],
      ],
    },
    choose2: {
      lead: 'Does the prepositional phrase tell where, when, or how? Circle.',
      items: [
        ['We ate lunch **under the oak tree**.', 'where', 'when', 'how'], ['The game starts **after school**.', 'when', 'where', 'how'], ['She opened the gift **with a big grin**.', 'how', 'where', 'when'],
        ['The cat slept **on the warm rug**.', 'where', 'how', 'when'], ['We sang songs **during the trip**.', 'when', 'how', 'where'], ['Grandpa traveled **by train**.', 'how', 'when', 'where'],
        ['The ball rolled **into the street**.', 'where', 'when', 'how'], ['I read **before bedtime**.', 'when', 'where', 'how'], ['He crossed the room **without a sound**.', 'how', 'where', 'when'],
      ],
    },
    write: { frames: [
      { prompt: 'Make the sentence more exact. Add a prepositional phrase that tells where: “The squirrel buried the nut.” Then add one that tells when: “We played tag.”', rows: 4, accept: 'The squirrel buried the nut + a where phrase (under the tree, in the yard); We played tag + a when phrase (after lunch, at recess)' },
      { prompt: 'Make the sentence more exact. Add a prepositional phrase that tells how: “The boy carried the box.” Then add one that tells where: “The kite flew.”', rows: 4, accept: 'The boy carried the box + a how phrase (with both hands, with care); The kite flew + a where phrase (over the park, above the trees)' },
    ] },
  },

  'G3-935': {
    lines: 'ELAR.3.11.D.xi correct spelling of words with grade-appropriate orthographic patterns and rules and high-frequency words; ELAR.3.11.E publish written work for appropriate audiences.',
    teach: 'Proofread with a pencil: read each sentence slowly and look at every word. Name the rule that fixes a misspelled word: double the last consonant (swim → swimming), drop the silent e (make → making), change y to i (baby → babies), or a high-frequency word to know by heart (because). Then publish the final copy for a real audience.',
    plan: { 1: ['fix:3', 'choose:2'], 2: ['fix:4', 'choose:1'], 3: ['fix:3', 'checklist'] },
    fix: {
      ruleFrom: 'choose', ruleNeed: { 1: 2, 2: 1 },
      items: [
        ['Yesterday my brothers went swiming together.', 'swiming', 'swimming'], ['She is makeing a birthday card for her teacher.', 'makeing', 'making'], ['The tiny babys were sleeping quietly.', 'babys', 'babies'],
        ['I missed recess becuz of the heavy rain.', 'becuz', 'because'], ['The yellow bus stoped at the corner.', 'stoped', 'stopped'], ['Everyone is hopeing for snow tomorrow.', 'hopeing', 'hoping'],
        ['Three brown ponys trotted across the field.', 'ponys', 'ponies'], ['My best frend always sits beside me.', 'frend', 'friend'], ['The puppy was runing around the garden.', 'runing', 'running'],
        ['Grandma and I were bakeing pumpkin bread.', 'bakeing', 'baking'], ['Ther are twelve markers in the basket.', 'Ther', 'There'], ['Both citys were crowded and noisy.', 'citys', 'cities'],
      ],
    },
    choose: {
      boxes: true,
      fromFix: true,
      lead: 'Look at the words you fixed. Which rule fixes each one? Check it.',
      items: [
        ['swiming', 'double the last consonant', 'drop the silent e at the end', 'change the y at the end to i'], ['makeing', 'drop the silent e at the end', 'double the last consonant', 'change the y at the end to i'],
        ['babys', 'change the y at the end to i', 'drop the silent e at the end', 'double the last consonant'], ['stoped', 'double the last consonant', 'change the y at the end to i', 'drop the silent e at the end'],
        ['hopeing', 'drop the silent e at the end', 'change the y at the end to i', 'double the last consonant'], ['ponys', 'change the y at the end to i', 'double the last consonant', 'drop the silent e at the end'],
        ['runing', 'double the last consonant', 'change the y at the end to i', 'drop the silent e at the end'], ['bakeing', 'drop the silent e at the end', 'double the last consonant', 'change the y at the end to i'],
        ['citys', 'change the y at the end to i', 'drop the silent e at the end', 'double the last consonant'],
      ],
    },
    checklist: { lists: [
      { title: 'My final copy is ready to publish', items: ['My title tells what the piece is about.', 'I left margins on both sides.', 'I started each new part as a paragraph.', 'I checked my spelling, with the rules I know.', 'I chose my audience: a class book, a display, or a letter.', 'My handwriting is neat and easy to read.'], accept: 'every box checked for the child’s own final copy, and a real audience named' },
      { title: 'Before I publish', items: ['I wrote a title.', 'I indented each paragraph.', 'I fixed words that break a spelling rule.', 'I checked the words I know by heart.', 'I know who will read it and where it will go.', 'I copied it neatly with margins.'], accept: 'every box checked for the child’s own final copy, and a real audience named' },
    ] },
  },

  'G3-936': {
    lines: 'ELAR.3.11.D.ix capitalization of official titles of people, holidays, and geographical names and places.',
    teach: 'Capitalize a title when it comes before a person’s name (Mayor Lopez, Dr. Kim, President Lincoln) — but not when it is used alone (the mayor). Capitalize holidays (Thanksgiving) and the names of places (Austin, Texas; the Rio Grande; the Gulf of Mexico).',
    plan: { 1: ['learn', 'choose:4'], 2: ['choose:2', 'fix:3'], 3: ['fix:5'] },
    learn: { title: 'Capital letters for names, titles, and holidays', lines: ['**Titles before a name:** Mayor Lopez, Dr. Kim, President Lincoln (but: the mayor spoke).', '**Holidays:** Thanksgiving, Labor Day, Independence Day', '**Places:** Austin, Texas · the Rio Grande · Big Bend National Park'] },
    choose: {
      boxes: true,
      lead: 'Which sentence uses capital letters correctly? Check it.',
      items: [
        ['A title before a name:', 'We met Mayor Lopez today.', 'We met mayor Lopez today.', 'We met Mayor lopez today.'],
        ['A city and a state:', 'My aunt lives in Austin, Texas.', 'My aunt lives in austin, Texas.', 'My aunt lives in Austin, texas.'],
        ['A holiday:', 'We eat turkey on Thanksgiving.', 'We eat turkey on thanksgiving.', 'We eat Turkey on thanksgiving.'],
        ['A title used alone:', 'The mayor cut the ribbon.', 'The Mayor cut the ribbon.', 'the mayor cut the Ribbon.'],
        ['A doctor’s name:', 'Dr. Patel fixed my tooth.', 'dr. Patel fixed my tooth.', 'Dr. patel fixed my tooth.'],
        ['A body of water:', 'We swam in the Gulf of Mexico.', 'We swam in the gulf of Mexico.', 'We swam in the Gulf of mexico.'],
      ],
    },
    fix: {
      lead: 'Circle the word that needs a capital letter. Then write it right.',
      leads: { 2: 'Circle the word that needs a capital letter. Then write it right.', 3: 'Circle the word that needs a capital letter. Then write it right.' },
      items: [
        ['We waved to governor Reyes.', 'governor', 'Governor'], ['Our class visited the alamo.', 'alamo', 'Alamo'], ['We have no school on labor Day.', 'labor', 'Labor'],
        ['The river is called the rio Grande.', 'rio', 'Rio'], ['My cousin lives in dallas.', 'dallas', 'Dallas'], ['We read about president Lincoln.', 'president', 'President'],
        ['Fireworks light the sky on independence Day.', 'independence', 'Independence'], ['We hiked in big Bend National Park.', 'big', 'Big'], ['Our nurse is named nurse Diaz.', 'nurse', 'Nurse'],
      ],
    },
  },

  /* ---------------------------------------------------------------- g3-words-and-their-meanings */
  'G3-937': {
    lines: 'ELAR.3.2.C alphabetize a series of words to the third letter.',
    teach: 'When two words start with the same two letters, look at the third letter to put them in ABC order: cab, can, cat. Say the alphabet softly to check. Dictionaries and glossaries use this order.',
    plan: { 1: ['learn', 'abc:5'], 2: ['abc:6'], 3: ['abc:5', 'write'] },
    learn: { title: 'ABC order to the third letter', lines: ['cab, can, cat: they all start with **ca**, so look at the third letter: **b**, **n**, **t**.', 'b comes before n, and n comes before t.'] },
    abc: {
      lead: 'Write 1, 2, 3 in the boxes to put the words in ABC order. Look at the third letter.',
      leadFirst: 'Look at the third letter. Circle the word that comes first in ABC order.',
      lv: { 1: { words: 3, first: true }, 2: { words: 3 }, 3: { words: 4 } },
      groups: [
        ['ca', 'cat', 'cap', 'can', 'cab', 'car', 'cave'], ['st', 'stop', 'star', 'step', 'stick', 'stuck', 'stay'], ['ba', 'bag', 'bat', 'ban', 'bake', 'barn', 'bad'],
        ['pl', 'plan', 'plum', 'plot', 'plenty', 'pliers', 'play'], ['sh', 'ship', 'shop', 'she', 'shut', 'shark', 'shy'], ['tr', 'tree', 'trip', 'truck', 'train', 'trot', 'try'],
        ['gr', 'grab', 'grin', 'grow', 'green', 'grub', 'gray'], ['ch', 'chin', 'chop', 'chug', 'chase', 'chew', 'chirp'], ['fl', 'flag', 'flip', 'flop', 'fly', 'flute', 'flew'],
      ],
    },
    write: { frames: [
      { prompt: 'Write four words that start with “sl.” Make each third letter different. Then write them in ABC order.', rows: 2, accept: 'four real words starting with sl, with different third letters, in ABC order (for example: slap, sled, slip, slow)' },
      { prompt: 'Write four words that start with “br.” Make each third letter different. Then write them in ABC order.', rows: 2, accept: 'four real words starting with br, with different third letters, in ABC order (for example: brag, bread, brick, brush)' },
    ] },
  },

  /* ---------------------------------------------------------------- g3-stories-evidence-lessons-characters */
  'G3-938': {
    lines: 'ELAR.3.6.A establish purpose for reading assigned and self-selected texts; ELAR.3.6.C make and correct or confirm predictions using text features, characteristics of genre, and structures.',
    teach: 'Before reading, look at the text features (title, headings, picture, caption) and the kind of text. Set a purpose: to enjoy, to learn, or to find out how to do something. Write a prediction. After reading, confirm or correct it with words quoted from the text.',
    plan: { 1: ['pre', 'text:2'], 2: ['pre', 'text:3'], 3: ['pre', 'text:2', 'tw'] },
    text: {
      boxes: true,
      lead: 'Read the text. Then circle the answer.',
      texts: [
        { title: 'Why the Owl Stays Up at Night', kind: 'A folktale', pic: 'forest creatures/owl', lines: ['Long ago, Owl slept at night like the other animals.', 'One night, the moon was lonely. “Will anyone keep me company?” it asked.', 'All the animals were asleep, except Owl, who had woken up early.', 'Owl sat with the moon until morning and told it stories.', 'The moon was so happy that it gave Owl big round eyes to see in the dark.', 'That is why owls stay up at night.'],
          pre: { rows: 2, prompt: 'Look at the title, picture, and kind of text. Write your purpose for reading and what you predict.', accept: 'a purpose (to enjoy a folktale) and a prediction from the title and genre (for example: the story will explain why owls are awake at night)' },
          qs: [
            { s: 'Which feature helped you predict the story explains something?', right: 'the title', wrong: ['the last line', 'the page number'], ev: '*' },
            { s: 'Who was lonely?', right: 'the moon', wrong: ['Owl', 'the sun'], ev: 'the moon was lonely' },
            { s: 'Why was Owl awake?', right: 'Owl woke up early.', wrong: ['Owl was scared.', 'The moon woke Owl.'], ev: 'who had woken up early' },
            { s: 'What did the moon give Owl?', right: 'big round eyes', wrong: ['soft gray wings', 'a loud hoot'], ev: 'big round eyes' },
            { s: 'What does this folktale explain?', right: 'why owls stay up at night', wrong: ['why the moon is round and bright', 'why the sun is warm'], ev: 'That is why owls stay up at night.' },
          ],
          w: { prompt: 'Was your prediction right? Write one sentence and quote words from the text.', rows: 2, accept: 'the child says whether the prediction matched and quotes the text (for example: “That is why owls stay up at night.”)' } },
        { title: 'Desert Survivors', kind: 'An article with headings', lines: ['**Storing Water** — A saguaro cactus can soak up hundreds of gallons of water after one rain. It stores the water in its thick stem.', '**Staying Cool** — Many desert animals, like the kangaroo rat, stay in cool burrows during the hot day.', '**Coming Out at Night** — When the sun goes down, the desert gets cooler, and many animals come out to find food.'],
          pre: { rows: 2, prompt: 'Look at the title, headings, and kind of text. Write your purpose for reading and what you will learn.', accept: 'a purpose (to learn facts) and a prediction from the headings (for example: how desert plants and animals get water and stay cool)' },
          qs: [
            { s: 'Which features helped you predict the topics?', right: 'the headings', wrong: ['the page numbers', 'the commas'], ev: 'Storing Water' },
            { s: 'Where does a saguaro store water?', right: 'in its thick stem', wrong: ['in its flowers', 'in its roots only'], ev: 'stores the water in its thick stem' },
            { s: 'Where does a kangaroo rat stay during the day?', right: 'in a cool burrow', wrong: ['on top of a cactus', 'in the hot sun'], ev: 'cool burrows during the hot day' },
            { s: 'Why do many animals come out at night?', right: 'The desert gets cooler.', wrong: ['They like to look at the moon.', 'They are scared.'], ev: 'the desert gets cooler' },
            { s: 'What is the purpose of this text?', right: 'to give facts', wrong: ['to tell a funny story', 'to teach a game'], ev: '*' },
          ],
          w: { prompt: 'Was your prediction right? Write one sentence and quote words from the text.', rows: 2, accept: 'the child says whether the prediction matched and quotes the text (for example: “stores the water in its thick stem”)' } },
        { title: 'The Science Fair Mystery', kind: 'A mystery story', lines: ['On the morning of the science fair, Jada’s volcano was missing!', 'She found a trail of red sand from her table to the door.', 'The trail led to the art room, where Mr. Cole was painting a sign.', '“I moved your volcano to keep it safe from the wet paint,” he said.', 'Jada laughed and carried it back just in time for the judges.'],
          pre: { rows: 2, prompt: 'Look at the title and kind of text. Write your purpose for reading and what you predict.', accept: 'a purpose (to enjoy a mystery and solve it) and a prediction from the title and genre (for example: something goes missing at the science fair)' },
          qs: [
            { s: 'Which clue led Jada to the art room?', right: 'a trail of red sand', wrong: ['a note on the door', 'a loud noise in the hall'], ev: 'a trail of red sand' },
            { s: 'What was missing?', right: 'Jada’s volcano', wrong: ['Jada’s paint', 'the sign'], ev: 'Jada’s volcano was missing' },
            { s: 'Why did Mr. Cole move the volcano?', right: 'to keep it safe from the wet paint', wrong: ['to take it home to show his family', 'to paint it red'], ev: 'to keep it safe from the wet paint' },
            { s: 'What kind of text is this?', right: 'a mystery', wrong: ['a how-to', 'a poem'], ev: '*' },
            { s: 'How did the mystery end?', right: 'Jada got her volcano back in time.', wrong: ['The volcano broke.', 'Jada missed the fair and went home.'], ev: 'just in time for the judges' },
          ],
          w: { prompt: 'Was your prediction right? Write one sentence and quote words from the text.', rows: 2, accept: 'the child says whether the prediction matched and quotes the text (for example: “I moved your volcano to keep it safe”)' } },
        { title: 'How to Make a Bird Feeder', kind: 'A how-to text', pic: 'winter/pinecone', lines: ['**You need:** a pinecone, peanut butter or sunflower butter, birdseed, and string.', '1. Tie the string to the top of the pinecone.', '2. Spread the butter all over the pinecone.', '3. Roll it in birdseed until it is covered.', '4. Hang it on a branch and watch for birds.'],
          pre: { rows: 2, prompt: 'Look at the title, numbers, and kind of text. Write your purpose for reading and what you will do.', accept: 'a purpose (to learn how to make something) and a prediction from the title and the numbered steps (for example: steps to make a bird feeder)' },
          qs: [
            { s: 'Which feature shows the order of the steps?', right: 'the numbers', wrong: ['the title', 'the commas'], ev: '1. Tie the string' },
            { s: 'What do you do right after you tie the string?', right: 'spread the butter on it', wrong: ['roll it in birdseed', 'hang it on a tree branch'], ev: 'Spread the butter' },
            { s: 'What covers the pinecone last?', right: 'birdseed', wrong: ['string', 'paint'], ev: 'Roll it in birdseed' },
            { s: 'What is the purpose of this text?', right: 'to teach how to make something', wrong: ['to tell a story', 'to describe the birds that visit'], ev: '*' },
            { s: 'Where do you hang the feeder?', right: 'on a branch', wrong: ['on a door', 'in a box'], ev: 'Hang it on a branch' },
          ],
          w: { prompt: 'Was your prediction right? Write one sentence and quote words from the text.', rows: 2, accept: 'the child says whether the prediction matched and quotes the text (for example: “Hang it on a branch and watch for birds.”)' } },
      ],
    },
  },

  'G3-939': {
    lines: 'ELAR.3.6.D create mental images to deepen understanding.',
    teach: 'Read slowly and build a picture in your mind. Find the words that tell how things look, sound, feel, smell and move. Sketch the picture, then label it with the words that helped you.',
    plan: { 1: ['text:3', 'draw'], 2: ['text:4', 'draw'], 3: ['text:4', 'tw'] },
    text: {
      lead: 'Read. Make a picture in your mind. Circle the answer.',
      texts: [
        { title: 'The Thunderstorm', lines: ['Gray clouds piled up like dirty cotton balls over the ranch.', 'Thunder rumbled, low and long, like a giant clearing his throat.', 'Fat raindrops smacked the tin roof, and the smell of wet dust filled the air.', 'In the corral, the horses pressed close together, their manes dripping.'],
          qs: [
            { s: 'Which words help you see the clouds?', right: 'like dirty cotton balls', wrong: ['low and long', 'the tin roof'], ev: 'like dirty cotton balls' },
            { s: 'Which words help you hear the thunder?', right: 'rumbled, low and long', wrong: ['piled up', 'pressed close'], ev: 'Thunder rumbled, low and long' },
            { s: 'What could you smell?', right: 'wet dust', wrong: ['fresh bread', 'smoke'], ev: 'the smell of wet dust' },
            { s: 'Where are the horses?', right: 'in the corral', wrong: ['in the house', 'on the road'], ev: 'In the corral' },
            { s: 'How do the horses look?', right: 'close and wet', wrong: ['running and dry', 'asleep in a barn'], ev: 'pressed close together, their manes dripping' },
          ],
          w: { prompt: 'Write two sentences about your mind picture. Use one word from the text for a sound and one for a smell.', rows: 4, accept: 'two sentences that describe the storm with a sound word (rumbled, smacked) and a smell word (wet dust) from the text' } },
        { title: 'Market Morning', lines: ['The farmers’ market buzzed with voices.', 'Baskets overflowed with shiny red tomatoes and bumpy green squash.', 'Warm tortillas puffed up on a hot griddle, and their smell made my stomach growl.', 'A fiddler played a fast, happy tune beside a table of yellow sunflowers.'],
          qs: [
            { s: 'Which words help you see the tomatoes?', right: 'shiny red', wrong: ['bumpy green', 'fast, happy'], ev: 'shiny red tomatoes' },
            { s: 'What puffed up on the griddle?', right: 'warm tortillas', wrong: ['tomatoes', 'sunflowers'], ev: 'Warm tortillas puffed up' },
            { s: 'Which word helps you hear the market?', right: 'buzzed', wrong: ['overflowed', 'puffed'], ev: 'buzzed with voices' },
            { s: 'What kind of tune did the fiddler play?', right: 'fast and happy', wrong: ['slow and sad', 'soft and quiet'], ev: 'a fast, happy tune' },
            { s: 'How does the squash feel?', right: 'bumpy', wrong: ['smooth', 'soft'], ev: 'bumpy green squash' },
          ],
          w: { prompt: 'Write two sentences about your mind picture. Use one word from the text for a sight and one for a sound.', rows: 4, accept: 'two sentences that describe the market with a sight word (shiny red, yellow) and a sound word (buzzed, fiddler’s tune) from the text' } },
        { title: 'The Cave', lines: ['Our flashlights made small circles of light on the damp walls.', 'Water dripped from pointed rocks that hung from the ceiling like icicles.', 'Our footsteps echoed as we walked deeper and deeper.', 'The air was cool and smelled like wet stone.'],
          qs: [
            { s: 'Which words help you see the rocks on the ceiling?', right: 'like icicles', wrong: ['small circles', 'deeper and deeper'], ev: 'like icicles' },
            { s: 'Which word helps you hear the footsteps?', right: 'echoed', wrong: ['dripped', 'damp'], ev: 'Our footsteps echoed' },
            { s: 'How do the walls feel?', right: 'damp', wrong: ['hot', 'dusty'], ev: 'the damp walls' },
            { s: 'What did the air smell like?', right: 'wet stone', wrong: ['smoke', 'flowers'], ev: 'smelled like wet stone' },
            { s: 'What made the circles of light?', right: 'flashlights', wrong: ['the sun', 'candles'], ev: 'Our flashlights' },
          ],
          w: { prompt: 'Write two sentences about your mind picture. Use one word from the text for a sound and one for how something feels to the touch.', rows: 4, accept: 'two sentences that describe the cave with a sound word (echoed, dripped) and a word for how something feels to the touch (damp, cool) from the text' } },
        { title: 'The Parade', lines: ['Drums boomed down Main Street, and the ground seemed to shake.', 'A marching band in shiny blue jackets stepped in perfect lines.', 'Confetti floated down like colorful snow and stuck in my hair.', 'Sweet kettle corn crackled in a big black pot at the corner.'],
          qs: [
            { s: 'Which word helps you hear the drums?', right: 'boomed', wrong: ['floated', 'stuck'], ev: 'Drums boomed' },
            { s: 'What color are the jackets?', right: 'shiny blue', wrong: ['bright red', 'black'], ev: 'shiny blue jackets' },
            { s: 'Which words help you see the confetti?', right: 'like colorful snow', wrong: ['in perfect lines', 'a big black pot'], ev: 'like colorful snow' },
            { s: 'What crackled in the pot?', right: 'kettle corn', wrong: ['confetti', 'tortillas'], ev: 'kettle corn crackled' },
            { s: 'Where is the parade?', right: 'on Main Street', wrong: ['in a park', 'at school'], ev: 'down Main Street' },
          ],
          w: { prompt: 'Write two sentences about your mind picture. Use one word from the text for a sight and one for a sound.', rows: 4, accept: 'two sentences that describe the parade with a sight word (shiny blue, confetti) and a sound word (boomed, crackled) from the text' } },
      ],
    },
    draw: { frames: [
      { h: 150, prompt: 'Sketch your mind picture. Label it with three words from the text.', accept: 'a sketch that matches the text read, with three labels taken from the text' },
      { h: 150, prompt: 'Sketch what you saw in your mind. Label four details with words from the text.', accept: 'a sketch that matches the text read, with four labels taken from the text' },
    ] },
  },

  'G3-940': {
    lines: 'ELAR.3.6.E make connections to personal experiences, ideas in other texts, and society; ELAR.3.7.A describe personal connections to a variety of sources, including self-selected texts.',
    teach: 'Read the text. Sort each connection: text-to-self (my life), text-to-text (another book or text) or text-to-world (our community or society). A good connection names the part of the text it connects to. Then the children fill in a connections chart, ending with a book they chose themselves.',
    plan: { 1: ['text:3', 'tw'], 2: ['text:2', 'frame'], 3: ['text:1', 'frame'] },
    text: {
      boxes: true,
      lead: 'Read. Check the answer.',
      texts: [
        { title: 'The Recycling Team', lines: ['Every Friday, Ana’s class collects paper from every room in the school.', 'At first, the bins were full of trash mixed with paper, so the team made posters to teach everyone what goes in.', 'After a month, the bins held only clean paper.', 'Ana felt proud that one small team could change a whole school.'],
          qs: [
            { s: '“I sort cans and bottles at home with my dad.”', right: 'text-to-self', wrong: ['text-to-text', 'text-to-world'], ev: '*' },
            { s: '“In another book I read, kids cleaned up a beach.”', right: 'text-to-text', wrong: ['text-to-self', 'text-to-world'], ev: '*' },
            { s: '“Many cities recycle to keep trash out of landfills.”', right: 'text-to-world', wrong: ['text-to-self', 'text-to-text'], ev: '*' },
            { s: 'Why did the team make posters?', right: 'to teach what goes in the bins', wrong: ['to sell paper', 'to decorate the halls'], ev: 'made posters to teach everyone what goes in' },
            { s: 'How did Ana feel at the end?', right: 'proud', wrong: ['bored', 'worried'], ev: 'Ana felt proud' },
          ],
          w: { prompt: 'Write your own text-to-self connection. Name the part of the text it connects to.', rows: 3, accept: 'a real connection to the child’s life that names a part of the text (for example: Like Ana’s team, I made a poster to help my school.)' } },
        { title: 'Grandpa’s Garden', lines: ['When Grandpa moved to the city, he missed his farm.', 'So he turned an empty lot into a garden for the whole block.', 'Neighbors who had never talked before now pulled weeds side by side.', 'By summer, they shared tomatoes, peppers, and stories.'],
          qs: [
            { s: '“My grandma grows peppers in pots on her porch.”', right: 'text-to-self', wrong: ['text-to-text', 'text-to-world'], ev: '*' },
            { s: '“This reminds me of a story where a town planted trees together.”', right: 'text-to-text', wrong: ['text-to-self', 'text-to-world'], ev: '*' },
            { s: '“Community gardens help neighbors get fresh food.”', right: 'text-to-world', wrong: ['text-to-self', 'text-to-text'], ev: '*' },
            { s: 'Why did Grandpa start the garden?', right: 'He missed his farm.', wrong: ['He wanted to sell food.', 'The city asked him.'], ev: 'he missed his farm' },
            { s: 'What changed for the neighbors?', right: 'They worked and talked together.', wrong: ['They moved away.', 'They stopped gardening.'], ev: 'pulled weeds side by side' },
          ],
          w: { prompt: 'Write your own text-to-world connection. Name the part of the text it connects to.', rows: 3, accept: 'a real connection to the community or the world that names a part of the text (for example: Like Grandpa’s garden, our town has a garden where people share food.)' } },
        { title: 'The New Student', lines: ['Kenji’s family had just moved from Japan, and he did not know anyone at school.', 'At lunch he sat alone until Lucia waved him over.', 'She showed him how to play four square, and he showed her how to fold a paper crane.', 'By Friday, half the class was folding cranes.'],
          qs: [
            { s: '“I was nervous on my first day at a new school too.”', right: 'text-to-self', wrong: ['text-to-text', 'text-to-world'], ev: '*' },
            { s: '“In another story, a girl made a friend by sharing a game.”', right: 'text-to-text', wrong: ['text-to-self', 'text-to-world'], ev: '*' },
            { s: '“Families move to new countries all around the world.”', right: 'text-to-world', wrong: ['text-to-self', 'text-to-text'], ev: '*' },
            { s: 'Who helped Kenji at lunch?', right: 'Lucia', wrong: ['his teacher', 'his brother'], ev: 'Lucia waved him over' },
            { s: 'What did Kenji teach the class?', right: 'how to fold a paper crane', wrong: ['how to play four square', 'how to speak Japanese'], ev: 'fold a paper crane' },
          ],
          w: { prompt: 'Write your own text-to-text connection. Name the other text and the part of this text it connects to.', rows: 3, accept: 'a real connection to another book or text, named, and a part of this text (for example: Like Kenji, the boy in “The Name Jar” is new to school.)' } },
        { title: 'Saving the Sea Turtles', lines: ['Each summer, volunteers walk the beaches of South Padre Island at sunrise.', 'They look for sea turtle nests and put up fences so no one steps on the eggs.', 'When the babies hatch, the volunteers make sure they reach the water safely.', 'Thanks to their work, more turtles survive every year.'],
          qs: [
            { s: '“I saw baby turtles on a trip to the beach.”', right: 'text-to-self', wrong: ['text-to-text', 'text-to-world'], ev: '*' },
            { s: '“I read a book about a girl who rescued a whale.”', right: 'text-to-text', wrong: ['text-to-self', 'text-to-world'], ev: '*' },
            { s: '“People around the world work to protect animals in danger.”', right: 'text-to-world', wrong: ['text-to-self', 'text-to-text'], ev: '*' },
            { s: 'Why do volunteers put up fences?', right: 'so no one steps on the eggs', wrong: ['to keep turtles in', 'to mark a race'], ev: 'so no one steps on the eggs' },
            { s: 'When do the volunteers walk the beach?', right: 'at sunrise', wrong: ['at midnight', 'at noon'], ev: 'at sunrise' },
          ],
          w: { prompt: 'Write your own text-to-world connection. Name the part of the text it connects to.', rows: 3, accept: 'a real connection to the community or the world that names a part of the text (for example: Like the volunteers, people in my town clean the river.)' } },
      ],
    },
    frame: { frames: [
      { title: 'My connections chart', accept: 'real connections of each kind, each one tied to a named part of the text; on level 3, a self-chosen book with its title and a personal connection to it',
        fields: [{ label: 'Text-to-self: This part, “…,” reminds me of …', rows: 2 }, { label: 'Text-to-text: This is like the book …', rows: 2 }, { label: 'Text-to-world: This connects to our community because …', rows: 2, lv: [2] }, { label: 'A book I chose myself:', rows: 1, lv: [3] }, { label: 'My connection to that book:', rows: 2, lv: [3] }] },
      { title: 'Connections chart', accept: 'real connections of each kind, each one tied to a named part of the text; on level 3, a self-chosen book with its title and a personal connection to it',
        fields: [{ label: 'Self: When I read “…,” I thought of …', rows: 2 }, { label: 'Text: Another text with this idea is …', rows: 2 }, { label: 'World: In our world, …', rows: 2, lv: [2] }, { label: 'A book I picked to read:', rows: 1, lv: [3] }, { label: 'How it connects to my life:', rows: 2, lv: [3] }] },
    ] },
  },

  'G3-941': {
    lines: 'ELAR.3.8.B explain the relationships among the major and minor characters.',
    teach: 'The major (main) character is the one the story is mostly about; minor characters help or trouble the main character. Read the story and ask: “How does each minor character change what happens to the main character?” Then fill in the character web.',
    plan: { 1: ['learn', 'text:3'], 2: ['text:2', 'frame'], 3: ['text:1', 'frame'] },
    learn: { title: 'Major and minor characters', lines: ['The **major character** is the one the story is mostly about.', '**Minor characters** appear less, but they help or trouble the major character.', 'Ask: “What does this character do to the major character?”'] },
    text: {
      boxes: true,
      lead: 'Read the story. Circle the answer.',
      texts: [
        { title: 'The Spelling Bee', lines: ['Marco had practiced for the spelling bee for weeks.', 'His older sister, Elena, quizzed him every night after dinner.', 'On the big day, a boy named Trent whispered, “You’ll never win.”', 'Marco felt his hands shake, but he remembered Elena’s words: “Take a breath and sound it out.”', 'He spelled “necessary” correctly and won second place.'],
          qs: [
            { s: 'Who is the major character?', right: 'Marco', wrong: ['Elena', 'Trent'], ev: 'Marco had practiced' },
            { s: 'How does Elena help Marco?', right: 'She quizzes him every night.', wrong: ['She spells the words for him.', 'She teases him.'], ev: 'quizzed him every night' },
            { s: 'How does Trent trouble Marco?', right: 'He tries to make him nervous.', wrong: ['He helps him study every day.', 'He takes his book.'], ev: 'You’ll never win.' },
            { s: 'Which minor character’s words helped Marco on stage?', right: 'Elena’s', wrong: ['Trent’s', 'the judge’s'], ev: 'he remembered Elena’s words' },
            { s: 'Why are Elena and Trent minor characters?', right: 'The story is mostly about Marco.', wrong: ['They are younger.', 'They do not talk in the story at all.'], ev: '*' },
          ] },
        { title: 'The Lost Calf', lines: ['Rosa lived on a ranch near San Angelo.', 'One windy evening, her favorite calf, Pepper, got out of the pen.', 'Rosa’s neighbor, Mr. Hill, saw tracks by his fence and called her right away.', 'Her dog, Scout, followed the scent through the tall grass.', 'Rosa and her mom found Pepper under a mesquite tree, safe and sound.'],
          qs: [
            { s: 'Who is the major character?', right: 'Rosa', wrong: ['Mr. Hill', 'Scout'], ev: 'Rosa lived on a ranch' },
            { s: 'How does Mr. Hill help Rosa?', right: 'He calls her about the tracks.', wrong: ['He finds Pepper.', 'He fixes the pen so Pepper stays in.'], ev: 'called her right away' },
            { s: 'How does Scout help Rosa?', right: 'He follows the scent.', wrong: ['He barks at Pepper all night.', 'He stays home.'], ev: 'followed the scent' },
            { s: 'What problem does the major character have?', right: 'Her calf is lost.', wrong: ['Her dog is sick.', 'Her fence is new.'], ev: 'got out of the pen' },
            { s: 'Without Mr. Hill and Scout, what might happen?', right: 'Rosa might not find Pepper.', wrong: ['The wind would stop much sooner.', 'Pepper would be warmer.'], ev: '*' },
          ] },
        { title: 'The Class Play', lines: ['Ms. Ortiz chose Liam to play the king in the class play.', 'Liam was excited, but he kept forgetting his lines.', 'His friend Noor made flash cards and practiced with him at recess.', 'Then Dev, who wanted to be king, said Liam should quit.', 'On opening night, Liam said every line, and Dev clapped the loudest.'],
          qs: [
            { s: 'Who is the major character?', right: 'Liam', wrong: ['Noor', 'Dev'], ev: 'Liam was excited' },
            { s: 'What problem does Liam have?', right: 'He forgets his lines.', wrong: ['He loses his crown.', 'He is sick.'], ev: 'kept forgetting his lines' },
            { s: 'How does Noor help Liam?', right: 'She practices with him.', wrong: ['She plays the king.', 'She tells him to quit.'], ev: 'practiced with him at recess' },
            { s: 'How does Dev trouble Liam at first?', right: 'He says Liam should quit.', wrong: ['He hides the cards.', 'He forgets his lines.'], ev: 'said Liam should quit' },
            { s: 'How does Dev change at the end?', right: 'He cheers for Liam.', wrong: ['He becomes king.', 'He leaves the play.'], ev: 'Dev clapped the loudest' },
          ] },
        { title: 'The Bake Sale', lines: ['Aisha wanted to raise money for the animal shelter.', 'Her grandmother taught her to make pan dulce, a sweet bread.', 'Her little brother, Omar, ate three pieces before the sale even started!', 'Mrs. Green from next door made a big sign for the table.', 'Aisha sold every piece and raised forty dollars for the shelter.'],
          qs: [
            { s: 'Who is the major character?', right: 'Aisha', wrong: ['Omar', 'Mrs. Green'], ev: 'Aisha wanted to raise money' },
            { s: 'How does her grandmother help Aisha?', right: 'She teaches her to bake.', wrong: ['She buys the bread.', 'She makes the sign.'], ev: 'taught her to make pan dulce' },
            { s: 'How does Omar cause trouble?', right: 'He eats some of the bread.', wrong: ['He breaks the table.', 'He loses the money.'], ev: 'ate three pieces' },
            { s: 'How does Mrs. Green help?', right: 'She makes a sign.', wrong: ['She bakes bread.', 'She counts the money.'], ev: 'made a big sign' },
            { s: 'What is Aisha’s goal?', right: 'to raise money for the shelter', wrong: ['to win a contest', 'to eat pan dulce'], ev: 'raise money for the animal shelter' },
          ] },
      ],
    },
    frame: { frames: [
      { title: 'Character web', accept: 'the major character named, and minor characters from the story with how each one helps or troubles the major character (from the text)',
        fields: [{ label: 'Major character:', rows: 1 }, { label: 'Minor character 1, and how they help or trouble the major character:', rows: 2 }, { label: 'Minor character 2, and how they help or trouble the major character:', rows: 2 }, { label: 'Which minor character mattered most? Why?', rows: 2, lv: [3] }] },
      { title: 'Character web', accept: 'the major character named, and minor characters from the story with how each one helps or troubles the major character (from the text)',
        fields: [{ label: 'In the middle (major character):', rows: 1 }, { label: 'A minor character who helps, and how:', rows: 2 }, { label: 'A minor character who troubles (or another helper), and how:', rows: 2 }, { label: 'How the story would change without one minor character:', rows: 2, lv: [3] }] },
    ] },
  },

  'G3-942': {
    lines: 'ELAR.3.8.D explain the influence of the setting on the plot.',
    teach: 'The setting is where and when the story happens. Ask: “What happens BECAUSE of the place or the time?” If the setting changed, the events (the plot) would change too.',
    plan: { 1: ['learn', 'text:3'], 2: ['text:4'], 3: ['text:2', 'tw'] },
    learn: { title: 'How the setting shapes the plot', lines: ['The **setting** is where and when a story happens.', 'The **plot** is what happens.', 'Ask: “What happens because of the place or the time?”'] },
    text: {
      boxes: true,
      lead: 'Read the story. Circle the answer.',
      texts: [
        { title: 'The Blue Norther', lines: ['Ana and her dad were having a picnic at the park on a warm afternoon.', 'Suddenly a cold wind blew in from the north.', 'The sky turned gray and the air felt icy.', 'Dad called it a blue norther.', 'They packed up fast and drank hot cocoa at home.'],
          qs: [
            { s: 'Where does the story begin?', right: 'at a park', wrong: ['at the beach', 'in a school gym'], ev: 'a picnic at the park' },
            { s: 'How does the setting change the plot?', right: 'The cold wind makes them leave the park.', wrong: ['The warm sun makes them stay all day.', 'A friend asks them to play ball.'], ev: 'They packed up fast', must: true },
            { s: 'What is a blue norther?', right: 'a cold wind from the north', wrong: ['a big bird with blue wings', 'a warm rain from the south'], ev: 'a cold wind blew in from the north' },
            { s: 'Why did they pack up fast?', right: 'The air turned icy.', wrong: ['They were done eating.', 'The park was closing.'], ev: 'the air felt icy' },
            { s: 'If the afternoon stayed warm, what would change?', right: 'They would stay at the park.', wrong: ['Ana would wear a red hat.', 'The picnic food would be different.'], ev: '*' },
          ],
          w: { prompt: 'Explain how the setting changes the plot. Write two sentences with words from the text.', rows: 4, accept: 'the warm park turns cold and gray when the blue norther blows in, so Ana and Dad pack up fast and go home (with words from the text)' } },
        { title: 'Snowed In', lines: ['Lena was visiting her aunt in a small mountain town in Colorado.', 'Overnight, three feet of snow buried the roads.', 'The plows could not reach the town for four days, so they made soup and played board games by the woodstove.', 'Lena stayed four extra days, and she learned to make snowshoes with her aunt.'],
          qs: [
            { s: 'Where does the story happen?', right: 'in a mountain town', wrong: ['in a hot sandy desert', 'on a beach'], ev: 'a small mountain town' },
            { s: 'Why did Lena stay four extra days?', right: 'Snow buried the roads.', wrong: ['She overslept.', 'Her aunt was sick in bed.'], ev: 'snow buried the roads' },
            { s: 'Why could they not drive out of town?', right: 'The plows could not reach it.', wrong: ['Their car was too small.', 'The soup was not ready.'], ev: 'The plows could not reach the town' },
            { s: 'What did Lena learn because of the snow?', right: 'to make snowshoes', wrong: ['to ski fast', 'to fly a plane'], ev: 'make snowshoes' },
            { s: 'How would the plot change in a warm city?', right: 'Lena would go home on time.', wrong: ['Lena would visit a new aunt.', 'The soup would taste better.'], ev: '*' },
          ],
          w: { prompt: 'Explain how the setting changes the plot. Write two sentences with words from the text.', rows: 4, accept: 'the snowy mountain town buries the roads, so Lena stays four extra days and learns to make snowshoes (with words from the text)' } },
        { title: 'Night at the Museum Sleepover', lines: ['Our scout troop slept over at the natural history museum.', 'After the lights went off, the dinosaur skeletons made huge shadows on the walls.', 'Diego thought one shadow moved, and he screamed.', 'It was only the guard’s flashlight, and everyone laughed until midnight.'],
          qs: [
            { s: 'Where does the story happen?', right: 'in a museum', wrong: ['in a tent', 'at a zoo'], ev: 'natural history museum' },
            { s: 'When does the main event happen?', right: 'after the lights go off', wrong: ['at lunch', 'before the museum opens'], ev: 'After the lights went off' },
            { s: 'Why did Diego scream?', right: 'He thought a shadow moved.', wrong: ['He saw a real dinosaur.', 'He fell down the museum stairs.'], ev: 'thought one shadow moved' },
            { s: 'What made the shadows?', right: 'the dinosaur skeletons', wrong: ['the scouts', 'the trees'], ev: 'the dinosaur skeletons made huge shadows' },
            { s: 'How does the setting cause the problem?', right: 'The dark museum makes scary shadows.', wrong: ['The museum has a gift shop near the door.', 'The troop is big.'], ev: '*' },
          ],
          w: { prompt: 'Explain how the setting changes the plot. Write two sentences with words from the text.', rows: 4, accept: 'the dark museum at night makes huge dinosaur shadows, which scare Diego and cause the funny event (with words from the text)' } },
        { title: 'Picnic in the Heat', lines: ['It was a hot July day on Papa’s farm.', 'Maya and Papa spread their picnic blanket in the sunny field, but the ground was too hot to sit on.', 'They carried the basket to the shade of a big pecan tree.', 'The cool shade made the picnic fun, and they ate watermelon until sunset.'],
          qs: [
            { s: 'When does the story happen?', right: 'on a hot July day', wrong: ['on a snowy night', 'on a cold spring morning'], ev: 'a hot July day' },
            { s: 'Why did they move the picnic?', right: 'The ground was too hot.', wrong: ['It started to snow.', 'The field was too far.'], ev: 'the ground was too hot to sit on' },
            { s: 'Where did they eat at last?', right: 'in the shade of a tree', wrong: ['in the sunny field', 'inside the house'], ev: 'the shade of a big pecan tree' },
            { s: 'What did they eat until sunset?', right: 'watermelon', wrong: ['hot soup', 'popcorn'], ev: 'ate watermelon' },
            { s: 'How does the setting shape the plot?', right: 'The heat makes them look for shade.', wrong: ['The farm has a big red barn next to the old house.', 'Maya likes to eat corn.'], ev: '*' },
          ],
          w: { prompt: 'Explain how the setting changes the plot. Write two sentences with words from the text.', rows: 4, accept: 'the hot July field is too hot to sit on, so Maya and Papa move the picnic to the shade of the pecan tree (with words from the text)' } },
      ],
    },
  },

  'G3-943': {
    lines: 'ELAR.3.9.A demonstrate knowledge of distinguishing characteristics of well-known children’s literature such as folktales, fables, fairy tales, legends, and myths.',
    teach: 'Read the box together. A fable is short, has animals that act like people, and ends with a lesson. A fairy tale has magic, and often kings, queens or giants. A folktale was told aloud for many years and often has a clever trickster. A legend is about a hero who may have been a real person, and the story grew bigger over time. A myth explains something in nature, often with gods or powerful beings.',
    plan: { 1: ['learn', 'choose:4'], 2: ['choose:3', 'choose2:3'], 3: ['choose:2', 'choose2:2', 'write'] },
    learn: { title: 'Five kinds of traditional tales', lines: ['**Fable:** animals act like people; ends with a lesson.  **Fairy tale:** magic, royalty, giants.', '**Folktale:** told aloud for years; often a clever trickster.  **Legend:** a hero who may have been real.', '**Myth:** explains something in nature, often with gods.'] },
    choose: {
      boxes: true,
      lead: 'Read the beginning. What kind of tale is it? Check.',
      items: [
        ['“A proud hare laughed at a slow tortoise and said, ‘I will win any race!’ … Lesson: Slow and steady wins.”', 'a fable', 'a myth', 'a legend'],
        ['“Once upon a time, a princess found a magic mirror that could talk.”', 'a fairy tale', 'a myth', 'a legend'],
        ['“Long ago, the sun god drove a golden chariot across the sky, and that is why the sun moves.”', 'a myth', 'a fable', 'a fairy tale'],
        ['“People still tell of a brave ranger from long ago who rode a thousand miles in one night to warn the town.”', 'a legend', 'a fable', 'a fairy tale'],
        ['“For hundreds of years, grandparents have told how clever Rabbit tricked Coyote out of his dinner.”', 'a folktale', 'a myth', 'a legend'],
        ['“A thirsty crow dropped pebbles into a jar until the water rose. … Lesson: Where there is a will, there is a way.”', 'a fable', 'a legend', 'a myth'],
        ['“A giant lived at the top of a beanstalk, and a magic hen laid golden eggs.”', 'a fairy tale', 'a legend', 'a myth'],
        ['“The goddess of the sea was angry, so she made the waves crash. That is why the ocean has waves.”', 'a myth', 'a fable', 'a legend'],
      ],
    },
    choose2: {
      boxes: true,
      lead: 'Which clue shows the kind of tale? Check.',
      items: [
        ['A clue that it is a fable:', 'It ends with a lesson.', 'It has a king.', 'It explains why the moon shines.'],
        ['A clue that it is a myth:', 'It explains something in nature.', 'It ends with a lesson.', 'It has a talking mirror and a queen.'],
        ['A clue that it is a legend:', 'The hero may have been a real person.', 'It has a magic bean that grows to the sky.', 'It ends with a lesson.'],
        ['A clue that it is a fairy tale:', 'It has magic and royalty.', 'It explains the seasons.', 'The hero was a real person.'],
        ['A clue that it is a folktale:', 'It was told aloud for many years.', 'It explains the stars.', 'It is about a real president.'],
      ],
    },
    write: { frames: [
      { prompt: 'Name a fable or a fairy tale you know. Write two clues that show what kind of tale it is.', rows: 4, accept: 'a real fable or fairy tale named, and two clues that fit its kind (for example: The Tortoise and the Hare is a fable: the animals talk, and it ends with a lesson)' },
      { prompt: 'Name a myth or a legend you know. Write two clues that show what kind of tale it is.', rows: 4, accept: 'a real myth or legend named, and two clues that fit its kind (for example: a myth explains why the sun moves, and it has gods)' },
    ] },
  },

  /* ---------------------------------------------------------------- g3-reading-to-learn-informational-texts */
  'G3-944': {
    lines: 'ELAR.3.9.F recognize characteristics of multimodal and digital texts.',
    teach: 'Compare a comic, a web page and an audiobook about the same story or topic. A comic tells with pictures, speech bubbles and captions. A web page has words, pictures, links and sometimes videos. An audiobook tells with a voice, sound effects and music. Talk about how the parts work together.',
    plan: { 1: ['learn', 'choose:4'], 2: ['choose:3', 'match:3'], 3: ['choose:2', 'match:3', 'write'] },
    learn: { title: 'Comic, web page, and audiobook', lines: ['**Comic:** panels of pictures, speech bubbles for talking, captions for the narrator.', '**Web page:** words, photos, links to click, and sometimes videos and sound.', '**Audiobook:** a reader’s voice, sound effects, and music, with no pictures.'] },
    choose: {
      boxes: true,
      lead: 'Read. Check the answer.',
      items: [
        ['In a comic, what shows the words a character says?', 'a speech bubble', 'a link', 'a narrator’s caption'],
        ['Which text lets you click to go to more information?', 'a web page', 'a comic book', 'an audiobook'],
        ['How does an audiobook show that a door slammed?', 'with a sound effect', 'with a picture of it', 'with a link'],
        ['What is a panel in a comic?', 'one box of the story', 'a button you can click', 'a song'],
        ['Which text tells a story with no pictures at all?', 'an audiobook', 'a comic', 'a picture book'],
        ['A web page has a video about volcanoes. What does the video add?', 'moving pictures', 'page numbers', 'speech bubbles'],
        ['Why might a comic use a caption box?', 'to tell what the narrator says', 'to play music', 'to open a new page'],
      ],
    },
    match: {
      lead: 'Match each part to the text it belongs to. Check.',
      items: [
        ['a speech bubble', 'a comic'], ['a link', 'a web page'], ['a narrator’s voice', 'an audiobook'], ['a panel', 'a comic'],
        ['a search bar', 'a web page'], ['background music', 'an audiobook'], ['a video clip', 'a web page'],
      ],
      extra: ['a comic', 'a web page', 'an audiobook'],
      wrongFrom: 'extra',
    },
    write: { frames: [
      { prompt: 'Which would you choose to learn about sharks: a comic, a web page, or an audiobook? Write two reasons.', rows: 4, accept: 'one choice with two reasons tied to its features (for example: a web page, because it has videos of sharks and links to more facts)' },
      { prompt: 'Which would you choose to enjoy a funny story: a comic, a web page, or an audiobook? Write two reasons.', rows: 4, accept: 'one choice with two reasons tied to its features (for example: a comic, because the pictures show the jokes and speech bubbles show what characters say)' },
    ] },
  },

  'G3-945': {
    lines: 'ELAR.3.10.B explain how the use of text structure contributes to the author’s purpose.',
    teach: 'Authors choose a structure to fit their purpose: sequence (first, next, last) to explain steps or events in order; compare and contrast (both, but, unlike) to show how things are alike and different; cause and effect (because, so, as a result) to explain why something happens; problem and solution to show how a problem was solved.',
    plan: { 1: ['learn', 'text:3'], 2: ['text:2', 'choose:2'], 3: ['text:3', 'tw'] },
    learn: { title: 'Four text structures', lines: ['**Sequence:** first, next, then, finally  **Compare and contrast:** both, but, unlike', '**Cause and effect:** because, so, as a result  **Problem and solution:** a problem, then how it was solved'] },
    text: {
      boxes: true,
      lead: 'Read the text. Circle the answer.',
      texts: [
        { title: 'Why Leaves Fall', lines: ['In fall, the days get shorter, so trees get less sunlight.', 'Because there is less light, the leaves stop making food for the tree.', 'As a result, the leaves change color and fall to the ground.', 'This helps the tree save water through the cold winter.'],
          qs: [
            { s: 'What is the structure of this text?', right: 'cause and effect', wrong: ['compare and contrast', 'sequence'], ev: 'As a result' },
            { s: 'Which words signal the structure?', right: 'so, because, as a result', wrong: ['both, but, unlike', 'first, next, last'], ev: 'Because there is less light' },
            { s: 'What causes the leaves to stop making food?', right: 'less light', wrong: ['more rain', 'hot weather'], ev: 'Because there is less light' },
            { s: 'Why did the author use this structure?', right: 'to explain why leaves fall', wrong: ['to teach how to rake', 'to compare two trees'], ev: '*' },
            { s: 'How does falling help the tree?', right: 'It saves water in winter.', wrong: ['It grows faster.', 'It gets more sun in the winter.'], ev: 'save water through the cold winter' },
          ],
          w: { prompt: 'How does the cause-and-effect structure help the author explain? Write two sentences.', rows: 4, accept: 'the structure shows why each thing happens (shorter days → less light → no food → leaves fall), which fits the purpose of explaining' } },
        { title: 'Alligators and Crocodiles', lines: ['Alligators and crocodiles are both large reptiles with strong jaws.', 'Both live near water and lay eggs in nests.', 'But an alligator has a wide, U-shaped snout, and a crocodile has a narrow, V-shaped snout.', 'Unlike crocodiles, alligators in the United States live mostly in fresh water.'],
          qs: [
            { s: 'What is the structure of this text?', right: 'compare and contrast', wrong: ['cause and effect', 'sequence'], ev: 'But an alligator' },
            { s: 'Which words signal the structure?', right: 'both, but, unlike', wrong: ['first, next, last', 'so, because'], ev: 'Unlike crocodiles' },
            { s: 'How are the snouts different?', right: 'U-shaped and V-shaped', wrong: ['long and short', 'green and brown in color'], ev: 'U-shaped snout' },
            { s: 'Why did the author use this structure?', right: 'to show how the two animals are alike and different', wrong: ['to explain how alligator eggs hatch in nests', 'to tell a story about a day in a swamp'], ev: '*' },
            { s: 'How are they alike?', right: 'Both lay eggs in nests.', wrong: ['Both have V-shaped snouts.', 'Both live only in salt water.'], ev: 'Both live near water and lay eggs in nests.' },
          ],
          w: { prompt: 'How does the compare-and-contrast structure help the author? Write two sentences.', rows: 4, accept: 'putting the two animals side by side with both / but / unlike shows the reader what is the same and what is different, which is the author’s purpose' } },
        { title: 'Making Tortillas', lines: ['First, mix flour, salt, oil, and warm water in a bowl.', 'Next, knead the dough until it is smooth, then roll it into small balls.', 'Then, flatten each ball with a rolling pin.', 'Finally, cook each tortilla on a hot pan until it puffs up.'],
          qs: [
            { s: 'What is the structure of this text?', right: 'sequence', wrong: ['compare and contrast', 'problem and solution'], ev: 'First, mix flour' },
            { s: 'Which words signal the structure?', right: 'first, next, then, finally', wrong: ['both, but, unlike', 'because, so'], ev: 'Finally, cook' },
            { s: 'What do you do right after you knead the dough?', right: 'roll it into balls', wrong: ['cook it on the griddle', 'mix the flour'], ev: 'then roll it into small balls' },
            { s: 'Why did the author use this structure?', right: 'to teach the steps in order', wrong: ['to compare two foods', 'to explain why bread rises'], ev: '*' },
            { s: 'What happens in the last step?', right: 'You cook each tortilla.', wrong: ['You add salt to the flour.', 'You roll the dough.'], ev: 'Finally, cook each tortilla' },
          ],
          w: { prompt: 'Why is a sequence the best structure for this text? Write two sentences.', rows: 4, accept: 'the reader has to do the steps in order to make tortillas, and the order words (first, next, finally) make the steps easy to follow' } },
        { title: 'The Noisy Cafeteria', lines: ['Our cafeteria was so loud that no one could hear the announcements.', 'The student council met to find a solution.', 'They hung soft felt panels on the walls and started a “quiet minute” after lunch.', 'Now the cafeteria is calmer, and everyone can hear.'],
          qs: [
            { s: 'What is the structure of this text?', right: 'problem and solution', wrong: ['sequence', 'compare and contrast'], ev: 'to find a solution' },
            { s: 'What was the problem?', right: 'It was too loud to hear.', wrong: ['There was no food.', 'The tables were broken and old.'], ev: 'so loud that no one could hear' },
            { s: 'What was one solution?', right: 'felt panels on the walls', wrong: ['a bigger cafeteria', 'no more lunch'], ev: 'soft felt panels' },
            { s: 'Why did the author use this structure?', right: 'to show how a problem was solved', wrong: ['to teach how to make lunch', 'to compare two schools'], ev: '*' },
            { s: 'What is the result now?', right: 'The cafeteria is calmer.', wrong: ['The cafeteria is louder.', 'The cafeteria closed.'], ev: 'the cafeteria is calmer' },
          ],
          w: { prompt: 'How does the problem-and-solution structure help the author? Write two sentences.', rows: 4, accept: 'it names the problem first and then the steps that fixed it, so the reader sees how the school solved the noise' } },
      ],
    },
    choose: {
      boxes: true,
      lead: 'Which structure fits the author’s purpose best? Check.',
      items: [
        ['An author wants to explain why volcanoes erupt.', 'cause and effect', 'sequence', 'compare and contrast'],
        ['An author wants to show how frogs and toads are alike and different.', 'compare and contrast', 'cause and effect', 'problem and solution'],
        ['An author wants to teach how to plant a tree.', 'sequence', 'problem and solution', 'compare and contrast'],
        ['An author wants to tell how a school stopped its playground from getting muddy.', 'problem and solution', 'compare and contrast', 'sequence'],
        ['An author wants to explain what happens when ice melts.', 'cause and effect', 'compare and contrast', 'problem and solution'],
        ['An author wants to compare life in a city and on a farm.', 'compare and contrast', 'sequence', 'cause and effect'],
      ],
    },
  },

  /* ---------------------------------------------------------------- g3-point-of-view-and-comparing-texts */
  'G3-946': {
    lines: 'ELAR.3.9.E.iii identifying the intended audience or reader; ELAR.3.10.A explain the author’s purpose and message within a text.',
    teach: 'For each text ask three questions: Who is it for (the audience)? Why did the author write it (to inform, to entertain, or to persuade)? What is the message (the big idea in one sentence)? Find the clue in the words.',
    plan: { 1: ['learn', 'text:3'], 2: ['text:4'], 3: ['text:3', 'tw'] },
    learn: { title: 'Audience, purpose, and message', lines: ['**Audience:** who the author wrote it for.', '**Purpose:** to inform (give facts), to entertain (amuse), or to persuade (get you to do or think something).', '**Message:** the big idea the author wants you to remember.'] },
    text: {
      boxes: true,
      lead: 'Read the text. Check the answer.',
      texts: [
        { title: 'Lemonade Stand Ad', kind: 'An ad', lines: ['Hot day? Thirsty? Come to Maya’s Lemonade Stand!', 'Fresh-squeezed lemonade, only 50 cents a cup.', 'Find us on Elm Street this Saturday from 10 to 2.', 'Every cup helps our class buy new library books!'],
          qs: [
            { s: 'Who is the audience?', right: 'thirsty neighbors', wrong: ['library books', 'Maya’s teacher only'], ev: 'Thirsty?' },
            { s: 'What is the author’s purpose?', right: 'to persuade', wrong: ['to entertain', 'to inform about lemons'], ev: 'Come to Maya’s Lemonade Stand!' },
            { s: 'Which clue shows the purpose?', right: 'Come to Maya’s Lemonade Stand!', wrong: ['Elm Street', 'from 10 to 2'], ev: 'Come to Maya’s Lemonade Stand!' },
            { s: 'What is the message?', right: 'Buy lemonade to help the class.', wrong: ['Lemons are sour, so add lots of sugar.', 'Saturday is hot.'], ev: 'Every cup helps our class' },
          ],
          w: { prompt: 'Write the audience, the purpose, and the message of the ad in your own words.', rows: 4, accept: 'audience: thirsty neighbors who walk by; purpose: to persuade them to buy lemonade; message: buying lemonade helps the class get library books' } },
        { title: 'A Letter to Grandma', kind: 'A letter', lines: ['Dear Grandma,', 'Thank you for the knitting needles! I already made a scarf for my teddy bear.', 'It is a little crooked, but he looks very warm.', 'I can’t wait to show you at Thanksgiving. Love, Ben'],
          qs: [
            { s: 'Who is the audience?', right: 'Grandma', wrong: ['Ben’s class', 'the teddy bear'], ev: 'Dear Grandma' },
            { s: 'What is the author’s purpose?', right: 'to thank Grandma', wrong: ['to sell scarves', 'to teach knitting'], ev: 'Thank you for the knitting needles!' },
            { s: 'Which clue shows who will read it?', right: 'Dear Grandma', wrong: ['Thanksgiving', 'a teddy bear'], ev: 'Dear Grandma' },
            { s: 'What is the message?', right: 'Ben loves the gift and is using it.', wrong: ['Scarves are very hard to knit by hand.', 'Teddy bears get cold.'], ev: 'I already made a scarf' },
          ],
          w: { prompt: 'Write the audience, the purpose, and the message of the letter in your own words.', rows: 4, accept: 'audience: Grandma; purpose: to thank her for the gift; message: Ben loves the knitting needles and is already using them' } },
        { title: 'Pool Rules Sign', kind: 'A sign', lines: ['WELCOME TO THE CITY POOL', 'Walk, do not run, on the wet deck.', 'Swim only when a lifeguard is on duty.', 'Children under 8 must stay with an adult. Have fun and stay safe!'],
          qs: [
            { s: 'Who is the audience?', right: 'people who swim at the pool', wrong: ['lifeguard trainers', 'people who sell pools and slides'], ev: 'WELCOME TO THE CITY POOL' },
            { s: 'What is the author’s purpose?', right: 'to inform people of the rules', wrong: ['to entertain swimmers at the pool', 'to sell swimsuits'], ev: 'Walk, do not run' },
            { s: 'Which rule is for young children?', right: 'Stay with an adult.', wrong: ['Walk on the deck.', 'Swim with a lifeguard.'], ev: 'Children under 8 must stay with an adult.' },
            { s: 'What is the message?', right: 'Follow the rules to stay safe.', wrong: ['The pool is new and very deep.', 'Running is fun.'], ev: 'Have fun and stay safe!' },
          ],
          w: { prompt: 'Write the audience, the purpose, and the message of the sign in your own words.', rows: 4, accept: 'audience: swimmers and families at the pool; purpose: to inform them of the rules; message: follow the rules so everyone stays safe' } },
        { title: 'My Dog, the Cat', kind: 'A poem', poem: ['My dog thinks he’s a cat,', 'he naps upon the mat,', 'he purrs (or tries to, anyway),', 'and chases yarn balls every day.'],
          qs: [
            { s: 'What is the author’s purpose?', right: 'to entertain', wrong: ['to persuade', 'to inform'], ev: 'My dog thinks he’s a cat' },
            { s: 'Who is the audience?', right: 'readers who enjoy funny poems', wrong: ['vets who treat cats', 'dog trainers'], ev: '*' },
            { s: 'Which clue shows the purpose?', right: 'a dog that tries to purr', wrong: ['the word “day”', 'the word “mat”'], ev: 'he purrs (or tries to, anyway)' },
            { s: 'What is the message?', right: 'Pets can act in funny ways.', wrong: ['Cats are better than dogs.', 'Dogs need yarn.'], ev: '*' },
          ],
          w: { prompt: 'Write the audience, the purpose, and the message of the poem in your own words.', rows: 4, accept: 'audience: readers who like funny poems; purpose: to entertain; message: pets can do funny, surprising things' } },
      ],
    },
  },

  'G3-947': {
    lines: 'ELAR.3.10.F discuss how the author’s use of language contributes to voice; ELAR.3.10.G identify and explain the use of hyperbole.',
    teach: 'Voice is how the narrator sounds: excited, grumpy, funny, worried. Authors build voice with word choice, punctuation and exaggeration. Hyperbole is a huge exaggeration that is not meant to be true: “I’m so hungry I could eat a horse” means “I am very hungry.” Ask: “What does it really mean? Why did the author use it?”',
    plan: { 1: ['learn', 'choose:2', 'choose2:2'], 2: ['text:3', 'choose2:2'], 3: ['text:3', 'write'] },
    learn: { title: 'Voice and hyperbole', lines: ['**Voice:** how the narrator sounds (excited, grumpy, funny) from the words the author chooses.', '**Hyperbole:** a big exaggeration that is not meant to be true.', '“This backpack weighs a ton!” really means: “This backpack is very heavy.”'] },
    choose: {
      boxes: true,
      lead: 'Which sentence uses hyperbole? Check it.',
      items: [
        ['About homework:', 'I have a million things to do today.', 'I have three hard things to do today.', 'I have homework to do today.'],
        ['About a dog:', 'That dog is as big as a house!', 'That dog is much bigger than mine.', 'That dog is very big.'],
        ['About a bus:', 'I waited forever for the bus.', 'I waited ten minutes for the bus.', 'I waited for the late bus.'],
        ['About sore feet:', 'My feet are going to fall off.', 'My feet hurt a little bit.', 'My feet are tired.'],
        ['About a book:', 'This book weighs a ton!', 'This book is heavy.', 'This book has many pages.'],
        ['About being tired:', 'I could sleep for a year.', 'I need a nap.', 'I went to bed late last night.'],
      ],
    },
    choose2: {
      boxes: true,
      lead: 'What does the hyperbole really mean? Check.',
      items: [
        ['“I’m so hungry I could eat a horse.”', 'I am very hungry.', 'I want to eat a horse.', 'I just ate lunch.'],
        ['“It’s so cold, my teeth turned to ice.”', 'It is very cold.', 'My teeth are made of ice.', 'I ate ice cream.'],
        ['“I told you a thousand times!”', 'I told you many times.', 'I counted to a thousand.', 'I told you once.'],
        ['“My little brother is as slow as a snail.”', 'He moves very slowly.', 'He is a snail.', 'He runs faster than everyone.'],
        ['“The line at the store was a mile long.”', 'The line was very long.', 'The store is a mile away.', 'The line was short.'],
        ['“I laughed my head off.”', 'I laughed very hard.', 'I lost my hat.', 'I did not laugh.'],
      ],
    },
    text: {
      boxes: true,
      lead: 'Read the narrator’s words. Check the answer.',
      texts: [
        { title: 'Field Trip Day', lines: ['Today is the BEST day of the whole year!', 'We are going to the aquarium, and I have been counting the minutes for a million years!', 'I packed my notebook, my camera, and three snacks — just in case!', 'I can’t sit still. Is it time yet? Is it?'],
          qs: [
            { s: 'How does the narrator sound?', right: 'excited', wrong: ['grumpy', 'bored'], ev: 'the BEST day' },
            { s: 'Which words show the voice?', right: 'the BEST day of the whole year', wrong: ['my notebook', 'the aquarium'], ev: 'the BEST day of the whole year' },
            { s: 'Which sentence has a hyperbole?', right: 'counting the minutes for a million years', wrong: ['I packed my notebook', 'We are going to the aquarium'], ev: 'for a million years' },
            { s: 'Why does the author repeat “Is it?”', right: 'to show the narrator can’t wait', wrong: ['to ask the teacher a fact', 'to show the narrator is sad'], ev: 'Is it time yet? Is it?' },
          ] },
        { title: 'Chore Day', lines: ['Ugh. Saturday means chores. Again.', 'My room has about ten thousand socks on the floor.', 'Mom says, “Just start.” Sure, Mom. I’ll be done next century.', 'Fine. I’m picking up one sock. One.'],
          qs: [
            { s: 'How does the narrator sound?', right: 'grumpy', wrong: ['excited', 'scared'], ev: 'Ugh.' },
            { s: 'Which word shows the voice?', right: 'Ugh', wrong: ['Saturday', 'room'], ev: 'Ugh.' },
            { s: 'Which phrase is a hyperbole?', right: 'ten thousand socks', wrong: ['on the floor', 'Saturday means chores'], ev: 'ten thousand socks' },
            { s: 'What does “I’ll be done next century” really mean?', right: 'It will take a very long time.', wrong: ['It will take one hour.', 'The narrator is a hundred years old.'], ev: 'next century' },
          ] },
        { title: 'The Science Test', lines: ['My stomach did flip-flops all morning.', 'What if I forget everything? What if my brain is completely empty?', 'I studied the water cycle until my eyes almost fell out.', 'Okay. Deep breath. I know this.'],
          qs: [
            { s: 'How does the narrator sound?', right: 'worried', wrong: ['grumpy', 'silly'], ev: 'What if I forget everything?' },
            { s: 'Which words show the voice?', right: 'What if I forget everything?', wrong: ['the water cycle', 'all morning'], ev: 'What if I forget everything?' },
            { s: 'Which phrase is a hyperbole?', right: 'until my eyes almost fell out', wrong: ['all morning', 'Deep breath.'], ev: 'until my eyes almost fell out' },
            { s: 'How does the narrator feel at the end?', right: 'calmer', wrong: ['angrier', 'sleepier'], ev: 'Deep breath. I know this.' },
          ] },
        { title: 'My Little Sister’s Joke', lines: ['My little sister told the funniest joke in the history of jokes.', '“Why did the cookie go to the doctor? It felt crummy!”', 'I laughed so hard that milk almost came out of my nose.', 'Now she tells it every single morning. Every. Single. Morning.'],
          qs: [
            { s: 'How does the narrator sound?', right: 'amused', wrong: ['angry', 'worried'], ev: 'I laughed so hard' },
            { s: 'Which phrase is a hyperbole?', right: 'the funniest joke in the history of jokes', wrong: ['My little sister', 'every morning'], ev: 'the funniest joke in the history of jokes' },
            { s: 'Why does the author write “Every. Single. Morning.”?', right: 'to show the narrator is a little tired of it', wrong: ['to count the days', 'to show it is morning'], ev: 'Every. Single. Morning.' },
            { s: 'What does the hyperbole really mean?', right: 'The joke was very funny.', wrong: ['The joke is very old.', 'The joke is in a history book.'], ev: '*' },
          ] },
      ],
    },
    write: { frames: [
      { prompt: 'Write a hyperbole about a hot day. Then write what it really means.', rows: 4, accept: 'a clear exaggeration about heat (It is so hot I could fry an egg on the sidewalk.) and its real meaning (It is very hot.)' },
      { prompt: 'Write a hyperbole about a long wait. Then write what it really means.', rows: 4, accept: 'a clear exaggeration about waiting (I waited a hundred years.) and its real meaning (I waited a long time.)' },
    ] },
  },

  /* ---------------------------------------------------------------- g3-informative-writing-and-research */
  'G3-948': {
    lines: 'ELAR.3.13.F recognize the difference between paraphrasing and plagiarism when using source materials; ELAR.3.13.G create a works cited page.',
    teach: 'Paraphrasing is telling a fact in your own words; plagiarism is copying an author’s words and calling them your own. Read the source sentence, cover it, and write the fact your own way. A works cited page lists every source: author (last name, first name), title, year — in ABC order by the author’s last name.',
    note: 'Book titles are printed in italics on this page (Desert Animals); article titles go in quotation marks (“Night Hunters”). In handwriting, children underline a book title.',
    plan: { 1: ['learn', 'choose:3'], 2: ['choose:2', 'text:2'], 3: ['text:2', 'frame'] },
    learn: { title: 'Paraphrase, not plagiarism', lines: ['**Paraphrase:** the fact in your own words (good).', '**Plagiarism:** the author’s words copied as if they were yours (not allowed).', '**Works cited entry:** Ruiz, Ana. _Desert Animals_. 2020.'] },
    choose: {
      boxes: true,
      lead: 'Read the source. Which note is a paraphrase? Check it.',
      items: [
        ['Source: “Hummingbirds beat their wings up to 80 times each second.”', 'Hummingbird wings move super fast, as many as 80 beats a second.', 'Hummingbirds beat their wings up to 80 times each second.', 'Hummingbirds are tiny birds that sip sweet nectar from bright flowers.'],
        ['Source: “Armadillos can hold their breath for about six minutes.”', 'An armadillo can stay without air for around six minutes.', 'Armadillos can hold their breath for about six minutes.', 'Armadillos have hard shells and dig burrows with their strong claws.'],
        ['Source: “The Rio Grande forms part of the border between Texas and Mexico.”', 'Part of the line between Texas and Mexico is the Rio Grande.', 'The Rio Grande forms part of the border between Texas and Mexico.', 'The Rio Grande is a river.'],
        ['Source: “Bats use sound to find insects in the dark.”', 'In the dark, bats find bugs by listening to sounds.', 'Bats use sound to find insects in the dark.', 'Bats sleep upside down in dark caves all through the day.'],
        ['Source: “A honeybee visits about 50 flowers on one trip.”', 'On a single trip, a honeybee may stop at around 50 flowers.', 'A honeybee visits about 50 flowers on one trip.', 'Honeybees make honey and keep it in wax combs inside the hive.'],
      ],
    },
    text: {
      lead: 'Read the sources our class used. Circle the answer.',
      texts: [
        { title: 'Sources for our report on desert animals', kind: 'Our class sources', list: true, lines: ['Book: _Desert Animals_, by Ana Ruiz, 2020', 'Book: _Life in the Sand_, by Tom Baker, 2018', 'Article: “Night Hunters,” by Kim Lee, 2022'],
          qs: [
            { s: 'Who wrote _Life in the Sand_?', right: 'Tom Baker', wrong: ['Ana Ruiz', 'Kim Lee'], ev: 'Life in the Sand, by Tom Baker' },
            { s: 'Which source is the newest?', right: 'Night Hunters', wrong: ['Desert Animals', 'Life in the Sand'], ev: '2022' },
            { s: 'Which goes first on a works cited page (ABC by last name)?', right: 'Baker, Tom', wrong: ['Ruiz, Ana', 'Lee, Kim'], ev: '*' },
            { s: 'What comes first in each works cited entry?', right: 'the author’s last name', wrong: ['the year the book came out', 'the title'], ev: '*' },
          ],
          w: { prompt: 'Write the works cited entry for “Desert Animals”: author (last name, first name), title, year.', rows: 2, accept: 'Ruiz, Ana. Desert Animals. 2020. (the title underlined in handwriting)' } },
        { title: 'Sources for our report on clouds', kind: 'Our class sources', list: true, lines: ['Book: _Cloud Watchers_, by Luis Ortega, 2019', 'Article: “Why Clouds Float,” by Grace Kim, 2021', 'Book: _Sky Pictures_, by Sam Adams, 2017'],
          qs: [
            { s: 'Who wrote _Cloud Watchers_?', right: 'Luis Ortega', wrong: ['Grace Kim', 'Sam Adams'], ev: 'Cloud Watchers, by Luis Ortega' },
            { s: 'Which source is the oldest?', right: 'Sky Pictures', wrong: ['Cloud Watchers', 'Why Clouds Float'], ev: '2017' },
            { s: 'Which goes first on a works cited page (ABC by last name)?', right: 'Adams, Sam', wrong: ['Kim, Grace', 'Ortega, Luis'], ev: '*' },
            { s: 'What comes first in each works cited entry?', right: 'the author’s last name', wrong: ['the year the book came out', 'the title'], ev: '*' },
          ],
          w: { prompt: 'Write the works cited entry for “Cloud Watchers”: author (last name, first name), title, year.', rows: 2, accept: 'Ortega, Luis. Cloud Watchers. 2019. (the title underlined in handwriting)' } },
        { title: 'Sources for our report on monarch butterflies', kind: 'Our class sources', list: true, lines: ['Book: _Wings Over Texas_, by Rita Gomez, 2020', 'Article: “Going South,” by Ben Carter, 2023', 'Book: _Milkweed Friends_, by Jo Nash, 2016'],
          qs: [
            { s: 'Who wrote _Milkweed Friends_?', right: 'Jo Nash', wrong: ['Rita Gomez', 'Ben Carter'], ev: 'Milkweed Friends, by Jo Nash' },
            { s: 'Which source is the newest?', right: 'Going South', wrong: ['Wings Over Texas', 'Milkweed Friends'], ev: '2023' },
            { s: 'Which goes first on a works cited page (ABC by last name)?', right: 'Carter, Ben', wrong: ['Gomez, Rita', 'Nash, Jo'], ev: '*' },
            { s: 'What comes first in each works cited entry?', right: 'the author’s last name', wrong: ['the year the book came out', 'the title'], ev: '*' },
          ],
          w: { prompt: 'Write the works cited entry for “Wings Over Texas”: author (last name, first name), title, year.', rows: 2, accept: 'Gomez, Rita. Wings Over Texas. 2020. (the title underlined in handwriting)' } },
        { title: 'Sources for our report on the moon', kind: 'Our class sources', list: true, lines: ['Book: _Moon Walkers_, by Dan Price, 2018', 'Article: “Why the Moon Changes,” by Amy Fox, 2022', 'Book: _Night Sky Guide_, by Omar Hassan, 2020'],
          qs: [
            { s: 'Who wrote _Night Sky Guide_?', right: 'Omar Hassan', wrong: ['Dan Price', 'Amy Fox'], ev: 'Night Sky Guide, by Omar Hassan' },
            { s: 'Which source is the oldest?', right: 'Moon Walkers', wrong: ['Why the Moon Changes', 'Night Sky Guide'], ev: '2018' },
            { s: 'Which goes first on a works cited page (ABC by last name)?', right: 'Fox, Amy', wrong: ['Hassan, Omar', 'Price, Dan'], ev: '*' },
            { s: 'What comes first in each works cited entry?', right: 'the author’s last name', wrong: ['the year the book came out', 'the title'], ev: '*' },
          ],
          w: { prompt: 'Write the works cited entry for “Moon Walkers”: author (last name, first name), title, year.', rows: 2, accept: 'Price, Dan. Moon Walkers. 2018. (the title underlined in handwriting)' } },
      ],
    },
    frame: { frames: [
      { title: 'Works Cited', accept: 'all three sources from the list on the page, each as Last name, First name. Title. Year. (a book title underlined, an article title in quotation marks), in ABC order by the author’s last name',
        model: 'Ruiz, Ana. _Desert Animals_. 2020.',
        fields: [{ label: 'Source 1 (first in ABC order):', rows: 1 }, { label: 'Source 2:', rows: 1 }, { label: 'Source 3:', rows: 1 }] },
      { title: 'Works Cited', accept: 'all three sources from the list on the page, each as Last name, First name. Title. Year. (a book title underlined, an article title in quotation marks), in ABC order by the author’s last name',
        model: 'Lee, Kim. “Night Hunters.” 2022.',
        fields: [{ label: 'First source (ABC by last name):', rows: 1 }, { label: 'Next source:', rows: 1 }, { label: 'Last source:', rows: 1 }] },
    ] },
  },
};
