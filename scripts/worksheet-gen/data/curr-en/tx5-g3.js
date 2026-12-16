/**
 * tx5-g3.js — Grade 3 of the English Texas batch TX5 (G3-949 … G3-955): when to measure liquid volume and when weight
 * (3.7.D), choosing chapter books and keeping a reading log (ELAR.3.5), answering in cursive (ELAR.3.2.D), writers and
 * artists of our heritage (SS.3.12), the signs of poisoning or an overdose and how to respond (HE.3.16), four body
 * systems (HE.3.1) and how alcohol, tobacco, drugs, inhalants and household products harm mental and social health
 * (HE.3.15). The child reads.
 */
'use strict';

module.exports = {
  /* ---------------------------------------------------------------- g3-time-temperature-mass-volume */
  'G3-949': {
    lines: '3.7.D determine when it is appropriate to use measurements of liquid volume (capacity) or weight.',
    teach: 'Hold up a pitcher of water and a bag of apples. Ask: “What do we want to know about the water? How much it holds. About the apples? How heavy they are.” Liquid volume (capacity) tells how much liquid a container holds or how much liquid there is: we measure it in cups, quarts, gallons, milliliters and liters, with a measuring cup. Weight tells how heavy something is: we measure it in ounces, pounds, grams and kilograms, with a scale. The page asks the child to decide which one a question needs.',
    plan: { 1: ['learn', 'sort:6'], 2: ['learn', 'sort:4', 'choose:2'], 3: ['sort:4', 'choose2:2', 'write'] },
    learn: { title: 'Liquid volume or weight?', pic: 'kitchen tools/measuring_cup', lines: ['**Liquid volume** (capacity) tells how much liquid there is or how much a container holds. Units: cups, quarts, gallons, milliliters, liters. Tool: a measuring cup.', '**Weight** tells how heavy something is. Units: ounces, pounds, grams, kilograms. Tool: a scale.', 'Ask: “How much liquid, or how heavy?”'] },
    sort: {
      cols: ['liquid volume', 'weight'],
      lead: 'Read each question. Do you measure liquid volume or weight to answer it? Circle.',
      cards: [
        ['How much water does the fish tank hold?', 0],
        ['How much milk do we need for the pancakes?', 0],
        ['How much juice is left in the pitcher?', 0],
        ['How much water fills the bathtub?', 0],
        ['How much lemonade fits in the cooler?', 0],
        ['How much water does the dog drink in a day?', 0],
        ['How heavy is the pumpkin?', 1],
        ['How heavy is your backpack with all your books?', 1],
        ['Is the bag of apples lighter than the bag of potatoes?', 1],
        ['How heavy is the puppy at the vet?', 1],
        ['Which watermelon is heavier?', 1],
        ['Can the bridge hold a big truck, or is the truck too heavy?', 1],
      ],
    },
    choose: {
      lead: 'Read each one. Check the best answer.',
      items: [
        { s: 'Rosa wants to know how much water fits in a bucket. Which unit fits best?', right: 'liters', wrong: ['kilograms', 'meters'] },
        { s: 'A farmer wants to know how heavy a pumpkin is. Which unit fits best?', right: 'pounds', wrong: ['gallons', 'cups'] },
        { s: 'Dad measures the milk for the soup. Which unit fits best?', right: 'cups', wrong: ['pounds', 'inches'] },
        { s: 'Which tool tells how heavy a bag of rice is?', right: 'a scale', wrong: ['a measuring cup', 'a ruler'] },
        { s: 'Which tool tells how much water is in a glass?', right: 'a measuring cup', wrong: ['a bathroom scale', 'a tape measure'] },
        { s: 'Which question needs a measurement of weight?', right: 'How heavy is the suitcase?', wrong: ['How much soup is in the pot?', 'How much gas fits in the can?'] },
        { s: 'Which question needs a measurement of liquid volume?', right: 'How much soup is in the pot?', wrong: ['How heavy is the big suitcase?', 'How long is the hallway?'] },
        { s: 'A nurse weighs a baby. Which unit does she use?', right: 'pounds', wrong: ['liters', 'quarts'] },
        { s: 'Our class fills a jug with water for the plants. Which unit tells how much water it holds?', right: 'gallons', wrong: ['kilograms', 'feet'] },
      ],
    },
    write: { frames: [
      { rows: 3, prompt: 'Name one thing you would measure by liquid volume and one thing by weight. Write the unit you would use for each.', accept: 'a liquid or a container’s capacity with a volume unit (cups, quarts, gallons, milliliters, liters) and an object with a weight unit (ounces, pounds, grams, kilograms)' },
      { rows: 3, prompt: 'Maya says, “I will use a scale to find how much water the fish tank holds.” Is that the best way? Explain.', accept: 'no: how much water a tank holds is liquid volume, measured in gallons or liters with a measuring container; a scale measures weight' },
    ] },
  },

  /* ---------------------------------------------------------------- g3-discussing-stories-and-reading-aloud */
  'G3-950': {
    lines: 'ELAR.3.5 self-select text and read independently for a sustained period of time.',
    teach: 'Show how you choose a chapter book: read the title and the back cover, read the first page, use the five-finger test, and think about what you like (a series, an author, a topic). Level 1 is the choosing page: the child solves the problems and fills in the card for the chapter book they choose. Levels 2 and 3 are the reading log the child keeps in a folder: one row for each time they read on their own, about 20 minutes or more.',
    note: 'The reading log runs all year. Keep it in the child’s reading folder, give 20 to 30 minutes of quiet reading most days, and print a new log when one is full. Meet with the child every week or two to talk about the log: the books, the minutes, the chapters, and what they think.',
    plan: { 1: ['learn', 'choose:2', 'frame'], 2: ['choose2:2', 'writelog'], 3: ['choose3:2', 'writelog2', 'checklist'] },
    learn: { title: 'Choose a chapter book', pic: 'classroom/book', lines: ['Read the title and the back cover. Think about what you like: a series, an author, a topic.', 'Read the first page. Five-finger test: 2 or 3 words you do not know means just right.', 'Read on your own 20 minutes or more. Then fill in your log.'] },
    choose: {
      lead: 'Read each one. Check the best answer.',
      items: [
        { s: 'Nora loved the first book of a series. What could she read next?', right: 'the next book in the series', wrong: ['a book she already read twice', 'a series she did not like'] },
        { s: 'Jake reads the first page of a chapter book and does not know six words. What is the book for Jake right now?', right: 'too hard for now', wrong: ['a just-right book', 'much too easy'] },
        { s: 'What can you read to find out what a chapter book is about?', right: 'the back cover', wrong: ['the last page', 'the page numbers'] },
        { s: 'Eli forgets what happened in his chapter book after a break. What can he do?', right: 'reread what he read last', wrong: ['skip to the final chapter', 'pick a new book instead'] },
        { s: 'During independent reading, what does a strong reader do?', right: 'reads the whole time', wrong: ['changes books every few minutes', 'reads only the pictures'] },
        { s: 'Lily likes books about animals. Which chapter book fits her best?', right: 'a story about a girl and her horse', wrong: ['a book of math facts', 'a story about a robot city in space'] },
        { s: 'Why do readers keep a reading log?', right: 'to track their books, time and thinking', wrong: ['to copy every word of each book they read', 'to get out of reading time'] },
      ],
    },
    frame: { frames: [
      { title: 'My chapter book', model: 'Title: _Charlotte’s Web_. Author: E. B. White. I chose it because I like stories about animals and friends.', fields: ['Title and author:', 'I chose it because', { label: 'The five-finger test on the first page:', choices: ['0 or 1', '2 or 3', '4 or 5'] }, 'My goal, in minutes a day:'], accept: 'the title and author of the chapter book the child chose, a reason, the five-finger result and a daily reading goal (20 minutes or more)' },
      { title: 'The chapter book I chose to read on my own', model: 'Title: _Stink: The Incredible Shrinking Kid_. Author: Megan McDonald. I chose it because it looked funny.', fields: ['Title and author:', 'I chose it because', { label: 'The five-finger test on the first page:', choices: ['0 or 1', '2 or 3', '4 or 5'] }, 'My goal, in minutes a day:'], accept: 'the title and author of the chapter book the child chose, a reason, the five-finger result and a daily reading goal (20 minutes or more)' },
    ] },
    writelog: { lv: {
      2: { title: 'My reading log', rows: 4, lines: 2, model: ['Nov. 5', 'Charlotte’s Web, chapter 4', '20', 'Wilbur is lonely and wants a friend.'], modelTag: 'The first row is a model. Fill in one row each time you read on your own.', cols: [{ label: 'Date', w: 80 }, { label: 'Book and chapter', w: 200 }, { label: 'Minutes', w: 80 }, { label: 'What happened', w: 283 }], accept: 'one row for each reading time: the date, the book and chapter, the minutes (20 or more) and a sentence about what happened' },
    } },
    writelog2: { lv: {
      3: { title: 'My reading log', rows: 3, lines: 2, cols: [{ label: 'Date', w: 76 }, { label: 'Book and chapter', w: 170 }, { label: 'Minutes', w: 76 }, { label: 'What happened', w: 165 }, { label: 'What I think', w: 156 }], accept: 'one row for each reading time: the date, the book and chapter, the minutes (20 or more), what happened and the child’s own thinking (a prediction, a question, a feeling about a character)' },
    } },
    checklist: { lists: [
      { title: 'Check what you did this week.', items: ['I chose a chapter book I wanted to read.', 'I read for 20 minutes or more each time.', 'I wrote a row in my log each time I read.'], accept: 'the boxes the child honestly checks; talk about any box left empty' },
      { title: 'Check what you did today.', items: ['I read on my own the whole time.', 'I wrote what I think, not just what happened.', 'I know what I will read next time.'], accept: 'the boxes the child honestly checks; talk about any box left empty' },
    ] },
  },

  /* ---------------------------------------------------------------- g3-sentences-and-conventions */
  'G3-951': {
    lines: 'ELAR.3.2.D write complete words, thoughts, and answers legibly in cursive leaving appropriate spaces between words.',
    teach: 'Children who have learned all the cursive letters now use them to answer real questions. Model one answer on the board in cursive: join the letters of each word, lift the pencil between words, and leave a space about the size of a small o between words. Every answer is a complete sentence. Level 1 starts with a gray model answer to trace; levels 1 and 2 give a sentence starter; level 3 asks for full answers with no starters.',
    plan: { 1: ['cursive'], 2: ['cursive', 'checklist'], 3: ['cursive'] },
    cursive: {
      lead: 'Answer each question in cursive. Write a complete sentence and leave a space between words.',
      models: [
        { q: 'What is your favorite animal?', a: 'My favorite animal is a horse.' },
        { q: 'What do you like to eat for lunch?', a: 'I like to eat tacos for lunch.' },
      ],
      qs: [
        { q: 'What is your favorite season? Why?', start: 'My favorite season is' },
        { q: 'What do you like to do after school?', start: 'After school I like to' },
        { q: 'Who is someone you admire? Why?', start: 'I admire' },
        { q: 'What would you like to learn about?', start: 'I would like to learn about' },
        { q: 'What is the best book you have read? Why?', start: 'The best book I have read is' },
        { q: 'What is one thing that makes a good friend?', start: 'A good friend' },
        { q: 'Where would you like to visit in Texas? Why?', start: 'I would like to visit' },
        { q: 'What job would you like to have one day?', start: 'One day I would like to be' },
      ],
      lv: {
        1: { model: true, n: 2, rows: 2, starters: true, accept: 'the traced model and a written copy of it, then a complete sentence in joined cursive for each question, every word joined, a space between words, letters sitting on the base line' },
        2: { n: 3, rows: 2, starters: true, accept: 'a complete sentence in joined cursive for each question, starting from the starter, every word joined, a space between words, letters on the base line' },
        3: { n: 2, rows: 4, lead: 'Answer each question in cursive. Write two or three complete sentences and leave a space between words.', accept: 'a complete answer of two or three sentences in joined cursive for each question, with a capital letter and an end mark, every word joined, a space between words, letters on the base line' },
      },
    },
    checklist: { lists: [
      { title: 'Check your cursive.', items: ['I joined the letters in each word and left a space between words.', 'Each answer is a complete sentence.'], accept: 'the boxes the child honestly checks; look at the spacing and the joins together' },
      { title: 'Check your cursive.', items: ['My letters sit on the base line, with a space between words.', 'Each answer is a complete sentence.'], accept: 'the boxes the child honestly checks; look at the spacing and the joins together' },
    ] },
  },

  /* ---------------------------------------------------------------- g3-our-community-then-and-now */
  'G3-952': {
    lines: 'SS.3.12 identify how various writers and artists such as Kadir Nelson, Tomie dePaola, Carmen Lomas Garza, and Laura Ingalls Wilder and their stories, poems, statues, and paintings contribute to the cultural heritage of communities.',
    teach: 'Show a book or picture by each of the four (from the library or the school’s collection). Ask: “What does this tell us about the people and the time it shows?” Cultural heritage is what a community passes on: stories, traditions, art, history. Writers and artists keep it alive so the next children know it. Read the box together; the child matches and answers.',
    plan: { 1: ['learn', 'match:4'], 2: ['learn', 'match:2', 'choose:2'], 3: ['learn', 'choose2:2', 'write'] },
    learn: { title: 'Writers and artists keep our heritage alive', pic: 'activities/painting', lines: ['**Kadir Nelson** paints African American history, like the Negro Leagues baseball players in his book _We Are the Ship_.', '**Tomie dePaola** wrote and drew _Strega Nona_ and retold a Comanche legend of Texas in _The Legend of the Bluebonnet_.', '**Carmen Lomas Garza**, from Kingsville, Texas, paints Mexican American family life, like making tamales, in _Family Pictures_.', '**Laura Ingalls Wilder** wrote _Little House on the Prairie_ about her pioneer family moving west in a covered wagon.'] },
    match: {
      lead: 'Read each work. Circle the person who made it.',
      items: [
        { a: '_We Are the Ship_, a book about the Negro Leagues', b: 'Kadir Nelson' },
        { a: 'Paintings of people from African American history', b: 'Kadir Nelson' },
        { a: '_Strega Nona_, a picture book', b: 'Tomie dePaola' },
        { a: '_The Legend of the Bluebonnet_, a Comanche legend of Texas', b: 'Tomie dePaola' },
        { a: '_Family Pictures_, paintings of a Mexican American family', b: 'Carmen Lomas Garza' },
        { a: 'A painting of a family making tamales together', b: 'Carmen Lomas Garza' },
        { a: '_Little House on the Prairie_', b: 'Laura Ingalls Wilder' },
        { a: 'Books about a pioneer family moving west in a covered wagon', b: 'Laura Ingalls Wilder' },
      ],
    },
    choose: {
      lead: 'Read each one. Check the best answer.',
      items: [
        { s: 'Carmen Lomas Garza painted a family making tamales. What does the painting pass on?', right: 'a family tradition', wrong: ['a recipe for pepperoni pizza', 'a map of Texas'] },
        { s: 'How do Laura Ingalls Wilder’s books help readers today?', right: 'they show pioneer life long ago', wrong: ['they show life in a big city today', 'they teach how to drive a car'] },
        { s: 'Kadir Nelson painted Negro Leagues baseball players. What does this help people remember?', right: 'African American history', wrong: ['how to build a big ship', 'the rules of a soccer game'] },
        { s: 'Who retold a Comanche legend about the Texas state flower, the bluebonnet?', right: 'Tomie dePaola', wrong: ['Kadir Nelson', 'Laura Ingalls Wilder'] },
        { s: 'What is cultural heritage?', right: 'what a community passes on', wrong: ['what one person eats for lunch', 'the newest toy in a store'] },
        { s: 'Which artist is from Kingsville, Texas?', right: 'Carmen Lomas Garza', wrong: ['Laura Ingalls Wilder', 'Kadir Nelson'] },
        { s: 'Which writer wrote about her own family moving west?', right: 'Laura Ingalls Wilder', wrong: ['Tomie dePaola', 'Carmen Lomas Garza'] },
      ],
    },
    write: { frames: [
      { rows: 3, prompt: 'Pick one writer or artist from the box. What did this person make, and what does it teach people about a community?', accept: 'one of the four with a true work and what it passes on, e.g. Carmen Lomas Garza painted a family making tamales: it shows a Mexican American family tradition' },
      { rows: 3, prompt: 'Why is it important for writers and artists to tell the stories of a community? Use one person from the box.', accept: 'they keep traditions, history and stories alive for the next children; one true example, e.g. Kadir Nelson’s _We Are the Ship_ keeps the story of the Negro Leagues alive' },
    ] },
  },

  /* ---------------------------------------------------------------- g3-wellness-and-health-care */
  'G3-953': {
    lines: 'HE.3.16 describe the signs of poisoning or overdose and identify how to respond, including who to contact for help.',
    teach: 'Keep it calm and factual. Signs of poisoning or an overdose can be: throwing up, trouble breathing, being very sleepy or not waking up, being confused, burns or stains around the mouth, a strange smell on the breath, and an open container nearby. How to respond: do not touch the substance, get a trusted adult, call 911 if the person will not wake up, has trouble breathing or has a seizure, otherwise call Poison Help at 1-800-222-1222. Leave the container where the adult can show it to the helper. Do not give the person anything to eat or drink and do not try to make them throw up unless the expert says to.',
    note: 'Some children have seen an overdose at home. Keep the talk on the signs, what to do and whom to call; if a child shares something worrying, listen calmly and follow your school’s steps for reporting.',
    sensitive: true,
    plan: { 1: ['learn', 'choose:1', 'order'], 2: ['learn', 'choose2:2', 'write'], 3: ['choose3:2', 'order2', 'write2'] },
    learn: { title: 'Signs of poisoning and what to do', pic: 'hospital/medicine', lines: ['**Poisoning** or an **overdose** (too much medicine or a drug) can show these signs: throwing up, trouble breathing, very sleepy or not waking up, confused, burns around the mouth, a strange smell on the breath.', '**Do not** touch it. Get a trusted adult. **Leave the container** where the adult can show it to the helper.', '**Call 911** if the person will not wake up or has trouble breathing. For advice, call **Poison Help: 1-800-222-1222**.', 'Give nothing to eat or drink unless the expert says to.'] },
    choose: {
      lead: 'Read each one. Check the best answer.',
      items: [
        { s: 'Which of these could be a sign of poisoning?', right: 'a strange smell on the breath', wrong: ['a happy smile', 'a scraped knee from falling off a bike'] },
        { s: 'Your neighbor is breathing very slowly and will not wake up. A pill bottle is next to her. Whom do you call?', right: '911', wrong: ['a friend', 'Poison Help next week'] },
        { s: 'Your little brother licked some dish soap. He is awake and acting fine. Whom does your mom call for advice?', right: 'Poison Help', wrong: ['the pet store', 'the school bus driver'] },
        { s: 'A child swallowed something from a bottle. What do you do with the bottle?', right: 'keep it to show the helper', wrong: ['throw it in the trash', 'pour out what is left in the sink'] },
        { s: 'Your friend drank a cleaner by mistake. Should you give her milk to drink right away?', right: 'only if the expert says to', wrong: ['yes, lots of milk', 'yes, and give her some food to eat too'] },
        { s: 'Which is a sign of an overdose?', right: 'being very sleepy and hard to wake', wrong: ['being thirsty after a run', 'feeling hungry right before lunch time'] },
        { s: 'What do you tell the 911 helper?', right: 'where you are and what you see', wrong: ['nothing, then hang up', 'your name and your favorite color'] },
        { s: 'Your cousin has burns around his mouth and an open drain cleaner is beside him. What do you do first?', right: 'get a trusted adult or call 911', wrong: ['wipe his mouth with the cleaner cloth', 'wait to see if it gets better'] },
      ],
    },
    order: { lists: [
      { head: 'Your little sister swallowed some pills from an open bottle. She is awake. What happens?', steps: ['Get a trusted adult right away.', 'Tell the adult what she swallowed and where the bottle is.', 'The adult calls Poison Help: 1-800-222-1222.', 'Follow what the Poison Help expert says.'] },
      { head: 'You find a grown-up who will not wake up. Pills are spilled nearby. What do you do?', steps: ['Shout for a trusted adult.', 'Call 911, or get the adult to call.', 'Tell where you are and what you see.', 'Stay on the phone. Point to the bottle when the helpers come.'] },
    ] },
    write: { frames: [
      { rows: 3, prompt: 'Name two signs of poisoning and tell whom you would contact for help.', accept: 'two true signs (throwing up, trouble breathing, very sleepy or not waking up, confused, burns around the mouth, a strange smell, an open container) and a trusted adult, 911 or Poison Help (1-800-222-1222)' },
      { rows: 3, prompt: 'When do you call 911 and when do you call Poison Help? Explain.', accept: '911 when a person will not wake up, has trouble breathing or has a seizure; Poison Help (1-800-222-1222) for advice when the person is awake and the adult wants to know what to do' },
    ] },
    write2: { frames: [
      { rows: 2, prompt: 'You call 911. Write what you would say: your name, where you are, and what you see.', accept: 'the child’s name, the address or place, the signs they see and what the person may have taken, e.g. “My name is Leo. I am at 40 Pine Road. My uncle will not wake up and there are pills on the floor.”' },
      { rows: 2, prompt: 'Why do you leave the container for the helper? Write what you would tell the helper about it.', accept: 'the helper needs to know what the person swallowed or breathed in and how much; tell the name on the label and that the container was open' },
    ] },
  },

  /* ---------------------------------------------------------------- g3-healthy-body-and-brain */
  'G3-954': {
    lines: 'HE.3.1 name, locate, and describe the primary functions and major components of body systems, including the skeletal, muscular, circulatory, and respiratory systems.',
    teach: 'Point to each part on your own body as you read the box: the skull on your head, the ribs around your chest, the spine down your back; the muscles of your arms and legs; the heart in your chest a little to the left, the blood vessels under your skin; the nose, the windpipe in your neck and the lungs inside your ribs. Then name each system’s main job. The page has the child sort parts and jobs, pick pictures and explain.',
    plan: { 1: ['learn', 'pick:3'], 2: ['learn', 'sort:4'], 3: ['choose:4', 'write'] },
    learn: { title: 'Four body systems', pic: 'body parts/skeleton', lines: ['**Skeletal system**: bones like the skull, the ribs and the spine. It holds up the body and protects the brain, heart and lungs.', '**Muscular system**: the muscles all over the body. Muscles pull on bones to move the body.', '**Circulatory system**: the heart (in the chest), blood vessels and blood. The heart pumps blood all around the body.', '**Respiratory system**: the nose, the windpipe and the lungs (in the chest, inside the ribs). It brings air in and lets air out.'] },
    pick: {
      lead: 'Read each question. Circle the right picture.', size: 70,
      items: [
        { q: 'Which picture shows the main part of the skeletal system?', right: 'body parts/skeleton', wrong: ['body parts/heart', 'body parts/brain'], g: 'skeletal' },
        { q: 'Which picture shows the main part of the circulatory system?', right: 'body parts/heart', wrong: ['body parts/skeleton', 'body parts/brain'], g: 'circulatory' },
        { q: 'Which picture shows the parts that pull on bones to move the body?', right: 'body parts/muscles', wrong: ['body parts/brain', 'body parts/heart'], g: 'muscular' },
        { q: 'Which picture shows where air comes into the respiratory system?', right: 'tx5art:nose=nose', wrong: ['body parts/ear', 'body parts/eye'], g: 'respiratory' },
      ],
    },
    sort: {
      cols: ['skeletal', 'muscular', 'circulatory', 'respiratory'],
      lead: 'Read each card. Which system is it part of? Circle.',
      cards: [
        ['the skull', 0], ['the ribs', 0], ['the spine', 0], ['holds up the body', 0],
        ['the biceps in your upper arm', 1], ['pull on bones to move them', 1], ['the leg muscles you use to run', 1],
        ['the heart, which pumps blood', 2], ['blood vessels', 2], ['pumps blood all around the body', 2],
        ['the lungs', 3], ['the windpipe', 3], ['brings air in and lets it out', 3],
      ],
    },
    choose: {
      lead: 'Read each one. Check the best answer.',
      items: [
        { s: 'Where are your lungs?', right: 'in your chest, inside your ribs', wrong: ['in your belly, below your hips', 'in your head, just behind your eyes'] },
        { s: 'What is the main job of the skeletal system?', right: 'to hold up and protect the body', wrong: ['to pump blood all around the body', 'to bring air into the body'] },
        { s: 'Which part belongs to the circulatory system?', right: 'blood vessels', wrong: ['the windpipe in your neck', 'the skull'] },
        { s: 'What do muscles do to move your arm?', right: 'they pull on the bones', wrong: ['they pump blood through the bones', 'they take in air'] },
        { s: 'Which system has the windpipe?', right: 'respiratory', wrong: ['circulatory', 'muscular'] },
        { s: 'What protects your brain?', right: 'the skull', wrong: ['the lungs', 'the windpipe'] },
        { s: 'Where is your heart?', right: 'in your chest, a little to the left', wrong: ['in your neck, under your chin', 'in your belly, right next to your hip'] },
      ],
    },
    write: { frames: [
      { rows: 4, prompt: 'Pick one body system. Name two of its parts, tell where they are, and tell its main job.', accept: 'one of the four systems with two true parts, their places and its job, e.g. respiratory: the nose and the lungs in the chest; it brings air in and lets air out' },
      { rows: 4, prompt: 'How do the skeletal and muscular systems work together when you kick a ball?', accept: 'the muscles pull on the bones of the leg to move them; the bones hold the body up and give the muscles something to pull on' },
    ] },
  },

  /* ---------------------------------------------------------------- g3-friendships-and-staying-safe */
  'G3-955': {
    lines: 'HE.3.15 describe the harmful effects of alcohol, tobacco, other drugs, and dangerous substances such as inhalants and household products on mental and social health.',
    teach: 'Name the two kinds of health first. Mental health is how we think, learn and feel. Social health is how we get along with family and friends. Read the box together and keep it factual: alcohol, tobacco and vaping, drugs (including someone else’s medicine) and breathing in sprays, glue or cleaners (inhalants) can harm both. The page asks the child to sort effects and explain one.',
    note: 'Some children live with a family member who uses alcohol or drugs. Keep the talk on effects and on getting help from a trusted adult, never on any family; if a child shares something worrying, listen calmly and follow your school’s steps.',
    sensitive: true,
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['learn', 'choose2:2', 'write'] },
    learn: { title: 'Harmful to how we think, feel and get along', pic: 'body parts/brain', lines: ['**Mental health** is how we think, learn and feel. **Social health** is how we get along with family and friends.', 'Alcohol, tobacco and vaping, drugs, someone else’s medicine, and breathing in sprays, glue or cleaners (inhalants) can harm both.', 'Mental harm: it is hard to think, learn and remember; a person feels worried, sad or angry.', 'Social harm: fights, broken trust and lost friends.'] },
    sort: {
      cols: ['mental health', 'social health'],
      lead: 'Read each effect. Does it harm mental health or social health? Circle.',
      cards: [
        ['Alcohol makes it hard to think clearly.', 0],
        ['Breathing in glue or sprays can hurt the brain and memory.', 0],
        ['Without nicotine, a person who vapes feels worried and grumpy.', 0],
        ['Drugs can make it hard to pay attention and learn.', 0],
        ['Taking someone else’s medicine can make a person confused.', 0],
        ['Drinking alcohol can lead to angry fights with family.', 1],
        ['A person who uses drugs may stop spending time with friends.', 1],
        ['Breaking promises to get alcohol hurts a family’s trust.', 1],
        ['Friends may not want to be near someone who smokes.', 1],
        ['A teammate who vapes may miss practice and let the team down.', 1],
      ],
    },
    choose: {
      lead: 'Read each one. Check the best answer.',
      items: [
        { s: 'Which one is a harmful effect on mental health?', right: 'trouble remembering things', wrong: ['fights with a best friend', 'a team that stops trusting you'] },
        { s: 'Which one is a harmful effect on social health?', right: 'fights with family members', wrong: ['trouble paying attention in class', 'feeling worried all day'] },
        { s: 'What can breathing in sprays or glue do to the brain?', right: 'hurt the brain and memory', wrong: ['make the brain stronger', 'help a person learn faster'] },
        { s: 'Why might a person who vapes feel grumpy?', right: 'the body wants more nicotine', wrong: ['vaping makes people kind', 'they slept too long the night before'] },
        { s: 'How can alcohol harm a family?', right: 'it can lead to fights and broken trust', wrong: ['it helps families talk better', 'it makes every family meal more fun to share'] },
        { s: 'A friend offers you a vape. What is a healthy choice?', right: 'say no and tell a trusted adult', wrong: ['try it once just to see what it is like', 'keep it a secret from adults'] },
        { s: 'Which household products are dangerous to breathe in?', right: 'sprays, glue and cleaners', wrong: ['fresh air on the playground', 'the smell of fresh bread'] },
      ],
    },
    write: { frames: [
      { rows: 3, prompt: 'Pick alcohol, tobacco, drugs or inhalants. Explain one way it harms mental health and one way it harms social health.', accept: 'one substance with a true mental effect (hard to think, learn or remember, worried, sad, angry, confused) and a true social effect (fights, broken trust, lost friends, letting a team down)' },
      { rows: 3, prompt: 'Why is it a healthy choice to stay away from inhalants, alcohol and tobacco? Use the words mental health and social health.', accept: 'they can harm thinking, learning, memory and feelings (mental health) and family and friendships (social health)' },
    ] },
  },
};

/* a later level asks other questions than an earlier one of the same copy: its pool is the same problems in another order
 * (the window of a copy starts at the top of its pool), its steps the other list first */
const rot = (a, k) => a.slice(k).concat(a.slice(0, k));
const M = module.exports;
M['G3-949'].choose2 = { ...M['G3-949'].choose, items: rot(M['G3-949'].choose.items, 6) };
M['G3-950'].choose2 = { ...M['G3-950'].choose, items: rot(M['G3-950'].choose.items, 4) };
M['G3-950'].choose3 = { ...M['G3-950'].choose, items: rot(M['G3-950'].choose.items, 2) };
M['G3-952'].choose2 = { ...M['G3-952'].choose, items: rot(M['G3-952'].choose.items, 4) };
M['G3-953'].choose2 = { ...M['G3-953'].choose, items: rot(M['G3-953'].choose.items, 4) };
M['G3-953'].choose3 = { ...M['G3-953'].choose, items: rot(M['G3-953'].choose.items, 2) };
M['G3-953'].order2 = { lists: M['G3-953'].order.lists.slice().reverse() };
M['G3-955'].choose2 = { ...M['G3-955'].choose, items: rot(M['G3-955'].choose.items, 4) };
