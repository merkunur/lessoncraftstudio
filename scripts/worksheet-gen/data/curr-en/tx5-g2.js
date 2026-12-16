/**
 * tx5-g2.js — Grade 2 of the English Texas batch TX5 (G2-881 … G2-884): choosing a just-right book and keeping a reading
 * log over the year (ELAR.2.5), Amelia Earhart and George Washington Carver (SS.2.14), what poisoning or an overdose could
 * look like, how to respond and whom to call (HE.2.15) and ways to protect the five senses (HE.2.1). The child reads.
 */
'use strict';

module.exports = {
  /* ---------------------------------------------------------------- g2-stories-facts-and-writing */
  'G2-881': {
    lines: 'ELAR.2.5 self-select text and read independently for a sustained period of time.',
    teach: 'Teach the five-finger test with a real book: open to a page, read it, and hold up a finger for each word you cannot read or do not know. No fingers or one: maybe too easy or just right. Two or three: just right. Four or five: too hard for now. Level 1 is the choosing page: the child reads the box, solves the problems and fills in the card for the book they choose. Levels 2 and 3 are the reading log the child keeps in a folder: one row for each time they read on their own.',
    note: 'The reading log runs all year. Keep it in the child’s reading folder, give 15 to 20 minutes of quiet reading most days, and print a new log when one is full. Look at the log with the child every week or two: the books, the minutes, and what they noticed.',
    plan: { 1: ['learn', 'choose:2', 'frame'], 2: ['choose2:2', 'writelog'], 3: ['choose3:2', 'writelog2', 'checklist'] },
    learn: { title: 'Choose a just-right book', pic: 'classroom/book', lines: ['Pick a book about something you like.', 'Read one page. Hold up a finger for each word you do not know.', '0 or 1 finger: easy or just right. 2 or 3 fingers: just right. 4 or 5 fingers: too hard for now.', 'Read quietly the whole time. Then write in your reading log.'] },
    choose: {
      lead: 'Read each one. Check the best answer.',
      items: [
        { s: 'Ben reads one page and does not know five words. What is the book for Ben right now?', right: 'too hard for now', wrong: ['a just-right book', 'much too easy'] },
        { s: 'Ana reads one page and does not know two words. What is the book for Ana?', right: 'just right', wrong: ['too hard for now', 'a book to put back'] },
        { s: 'Leo loves dogs. Which book could Leo choose?', right: 'a book about a puppy', wrong: ['a book about rocks', 'a cookbook for adults'] },
        { s: 'It is quiet reading time. What does a good reader do?', right: 'reads the whole time', wrong: ['talks to a friend', 'looks for a new book to read'] },
        { s: 'Mia finished her book before reading time is over. What can she do?', right: 'start another book', wrong: ['walk around the room', 'put her head down'] },
        { s: 'Sam is not sure a book is just right. What can he do?', right: 'try the five-finger test', wrong: ['look only at the cover', 'pick the thickest book on the shelf'] },
        { s: 'Kim reads a page and knows every word. What is the book for Kim?', right: 'easy or just right', wrong: ['too hard for now', 'a book she must put back'] },
      ],
    },
    frame: { frames: [
      { title: 'My just-right book', model: 'Title: _Frog and Toad Together_. Author: Arnold Lobel. I chose it because I like funny friends.', fields: ['Title and author:', { label: 'I chose it because', rows: 2 }, { label: 'The five-finger test: how many fingers?', choices: ['0 or 1', '2 or 3', '4 or 5'] }], accept: 'the title and author of the book the child chose, a reason (an interest, a favorite author, a series) and the five-finger result' },
      { title: 'The book I chose to read on my own', model: 'Title: _Henry and Mudge_. Author: Cynthia Rylant. I chose it because I love big dogs.', fields: ['Title and author:', { label: 'I chose it because', rows: 2 }, { label: 'The five-finger test: how many fingers?', choices: ['0 or 1', '2 or 3', '4 or 5'] }], accept: 'the title and author of the book the child chose, a reason (an interest, a favorite author, a series) and the five-finger result' },
    ] },
    writelog: { lv: {
      2: { title: 'My reading log', rows: 4, lines: 2, model: ['Oct. 3', 'Frog and Toad Together', '12', '15', 'Toad’s list blew away.'], modelTag: 'The first row is a model. Fill in one row each time you read on your own.', cols: [{ label: 'Date', w: 86 }, { label: 'Book title', w: 190 }, { label: 'Pages I read', w: 92 }, { label: 'Minutes', w: 85 }, { label: 'Something I noticed', w: 190 }], accept: 'one row for each reading time: the date, the book, how many pages, how many minutes and one thing the child noticed (a part they liked, something that happened, a new word)' },
    } },
    writelog2: { lv: {
      3: { title: 'My reading log', rows: 3, lines: 2, cols: [{ label: 'Date', w: 80 }, { label: 'Book title', w: 176 }, { label: 'Minutes', w: 80 }, { label: 'Just right?', w: 97 }, { label: 'Something I noticed', w: 210 }], accept: 'one row for each reading time: the date, the book, the minutes, whether it was just right (yes, easy or too hard) and one thing the child noticed' },
    } },
    checklist: { lists: [
      { title: 'Check what you did today.', items: ['I chose a just-right book.', 'I read quietly the whole time.', 'I wrote a row in my reading log.', 'I can tell a friend one thing about my book.'], accept: 'the boxes the child honestly checks; talk about any box left empty' },
      { title: 'Check what you did this week.', items: ['I read on my own every reading time.', 'I used the five-finger test.', 'I filled in my reading log.', 'I can name my favorite part so far.'], accept: 'the boxes the child honestly checks; talk about any box left empty' },
    ] },
  },

  /* ---------------------------------------------------------------- g2-celebrations-landmarks-symbols */
  'G2-882': {
    lines: 'SS.2.14 identify individuals who have exhibited individualism and inventiveness such as Amelia Earhart and George Washington Carver.',
    teach: 'Read the box together. Individualism means doing what you believe in, even when few others do it. Inventiveness means finding new ideas and new ways to do things. Amelia Earhart flew planes when few women did. George Washington Carver found new ways to help farmers and new uses for crops. On the page the child sorts facts about the two people, then answers questions about the two big words.',
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'choose:3'], 3: ['learn', 'choose2:2', 'write'] },
    learn: { title: 'Two people with new ideas', lines: ['**Individualism**: doing what you believe in, even when few others do it. **Inventiveness**: finding new ideas and new ways to do things.', 'Amelia Earhart learned to fly when few women flew planes. In 1932 she was the first woman to fly a plane alone across the Atlantic Ocean.', 'George Washington Carver was born enslaved and worked hard to go to school. He became a scientist. He taught farmers to plant peanuts and sweet potatoes to make tired soil healthy again, and he found many new ways to use those crops. He took lessons to farmers in a wagon, a school on wheels.'] },
    sort: {
      cols: ['Amelia Earhart', 'George Washington Carver'],
      lead: 'Read each fact. Who is it about? Circle.',
      cards: [
        ['the first woman to fly a plane alone across the Atlantic Ocean', 0],
        ['learned to fly when few women flew planes', 0],
        ['helped start a club for women pilots', 0],
        ['wrote books about flying', 0],
        ['set records for flying high and far', 0],
        ['born enslaved; worked hard to go to school', 1],
        ['taught farmers to plant peanuts to make the soil healthy again', 1],
        ['found many new ways to use peanuts and sweet potatoes', 1],
        ['sent a wagon full of lessons out to farmers', 1],
        ['a scientist and a teacher in Alabama', 1],
      ],
    },
    choose: {
      lead: 'Read each one. Check the best answer.',
      items: [
        { s: 'Amelia Earhart flew a plane when few women did. This shows …', right: 'individualism', wrong: ['copying others', 'giving up'] },
        { s: 'Carver found new ways to use peanuts and sweet potatoes. This shows …', right: 'inventiveness', wrong: ['doing it the old way', 'giving up'] },
        { s: 'Which one shows inventiveness?', right: 'making a bird feeder from a jug', wrong: ['not feeding the birds at all', 'buying the same feeder as a friend'] },
        { s: 'Which one shows individualism?', right: 'joining chess club though your friends do not', wrong: ['picking the same games that everyone else picks', 'quitting chess club because your friend quit'] },
        { s: 'Why did Carver tell farmers to plant peanuts?', right: 'to make the soil healthy again', wrong: ['to sell peanuts at the circus fair', 'to feed only his own family'] },
        { s: 'What did Amelia Earhart do in 1932?', right: 'flew alone across the Atlantic', wrong: ['built the very first airplane ever', 'flew to the moon'] },
        { s: 'Carver sent lessons to farmers on a wagon. Why was this a new idea?', right: 'the farmers did not have to travel', wrong: ['the wagon was the first car ever made', 'the farmers did not want to learn'] },
      ],
    },
    write: { frames: [
      { rows: 3, prompt: 'How did Amelia Earhart show individualism? Use a fact from the box.', accept: 'she learned to fly and flew planes when few women did; she flew alone across the Atlantic in 1932' },
      { rows: 3, prompt: 'How did George Washington Carver show inventiveness? Use a fact from the box.', accept: 'he found new ways to use peanuts and sweet potatoes, or taught farmers a new way to make tired soil healthy (planting peanuts)' },
    ] },
  },

  /* ---------------------------------------------------------------- g2-staying-safe-and-telling */
  'G2-883': {
    lines: 'HE.2.15 describe what poisoning or overdose could look like and identify how to respond, including who to contact for help.',
    teach: 'Keep it calm and factual. Poisoning can happen when someone swallows, breathes in or touches something that is not safe for the body: medicine that is not theirs, too much medicine, cleaners or bug spray. It could look like an open bottle or spilled pills, a strange smell, a person throwing up, very sleepy, or not waking up. Do not touch it; get a trusted adult. The adult calls Poison Help (1-800-222-1222) for advice, or 911 if the person will not wake up or has trouble breathing. If no adult is there, the child calls 911. Practice what to say on the phone: your name, where you are, what you saw.',
    note: 'Some children have seen an overdose at home. Keep the talk on what to do and whom to call; if a child shares something worrying, listen calmly and follow your school’s steps for reporting.',
    sensitive: true,
    plan: { 1: ['learn', 'sort:2', 'order'], 2: ['learn', 'choose:2', 'order2'], 3: ['learn', 'choose2:3', 'write'] },
    learn: { title: 'Poisoning: what it could look like and whom to call', pic: 'hospital/medicine', lines: ['It could look like: an open bottle of medicine or cleaner, spilled pills, a strange smell, a person throwing up, very sleepy, or not waking up.', 'Do not touch it. Get a trusted adult right away.', '**Poison Help: 1-800-222-1222.** An adult calls for advice.', '**911**: call if a person will not wake up or cannot breathe well, or if no adult is there.'] },
    sort: {
      cols: ['could be poisoning', 'safe'],
      lead: 'Read each card. Could it be poisoning or an overdose, or is it safe? Circle.',
      cards: [
        ['Your little cousin is chewing on a dishwasher pod.', 0],
        ['A man at the park is lying on the grass and will not wake up. Pills are spilled next to him.', 0],
        ['Your brother drank something from a soda bottle in the garage and now he is coughing and throwing up.', 0],
        ['Your friend sniffed a spray can and now she is dizzy.', 0],
        ['The baby got into the cabinet and has a bottle of vitamins open.', 0],
        ['Your aunt took more of her medicine than the label says and now she is very sleepy and confused.', 0],
        ['Your mom keeps the cleaners in a locked cabinet.', 1],
        ['The school nurse gives you your medicine and writes it down.', 1],
        ['Your dad reads the label and gives you the right amount of cough medicine.', 1],
        ['Your grandpa keeps his pills in a box with a child lock.', 1],
        ['Your friend washes his hands after helping clean the bathroom.', 1],
      ],
    },
    order: { lists: [
      { head: 'Your baby brother has an open bottle of cleaner. What do you do?', steps: ['Call loudly for a trusted adult to come right away.', 'Tell the adult what the baby has.', 'The adult calls Poison Help: 1-800-222-1222.', 'Follow what the Poison Help expert says.'] },
      { head: 'A grown-up will not wake up, and no other adult is home. What do you do?', steps: ['Find a phone.', 'Call 911.', 'Say where you are and what you see.', 'Stay on the phone until the helper says you can hang up.'] },
    ] },
    choose: {
      lead: 'Read each one. Check the best answer.',
      items: [
        { s: 'A grown-up will not wake up, and you are the only one there. Whom do you call?', right: '911', wrong: ['a friend from school', 'Poison Help later'] },
        { s: 'Your sister swallowed some cough medicine. She is awake and talking. Your dad wants advice. Whom can he call?', right: 'Poison Help', wrong: ['the vet', 'the school library'] },
        { s: 'What is the Poison Help number?', right: '1-800-222-1222', wrong: ['1-800-555-0199', '1-800-222-2111'] },
        { s: 'You find pills spilled on the floor. What do you do first?', right: 'get a trusted adult', wrong: ['pick up the pills and put them away', 'taste one to see'] },
        { s: 'You call 911. What do you tell the helper?', right: 'your address and what you see', wrong: ['only your first name and your age', 'nothing, then hang up'] },
        { s: 'Your friend is dizzy after sniffing a spray can. What do you do?', right: 'get an adult right away', wrong: ['let her rest alone in her room', 'keep it a secret'] },
        { s: 'An adult is calling Poison Help. What can you point to?', right: 'the open bottle', wrong: ['your homework', 'a toy in your room'] },
        { s: 'Whom do you go to first when you see a poisoning at school?', right: 'your teacher', wrong: ['nobody', 'a friend in your class'] },
      ],
    },
    write: { frames: [
      { rows: 3, prompt: 'You call 911 because a grown-up will not wake up. Write what you would say.', accept: 'the child’s name, the address or where they are, and what they see, e.g. “My name is Ana. I am at 12 Oak Street. My uncle will not wake up and there are pills next to him.”' },
      { rows: 3, prompt: 'Your friend sniffed a spray can and feels dizzy. Write what you would do and whom you would tell.', accept: 'do not touch the can; get a trusted adult right away; the adult calls Poison Help (1-800-222-1222) or 911 if the friend cannot breathe well or will not wake up' },
    ] },
  },

  /* ---------------------------------------------------------------- g2-healthy-body-and-mind */
  'G2-884': {
    lines: 'HE.2.1 describe ways to protect the five senses such as wearing sunglasses or using a safe volume setting on audio devices.',
    teach: 'Name the five senses and the body part for each: sight (eyes), hearing (ears), smell (nose), taste (tongue) and touch (skin). Then talk about one way to protect each: sunglasses in bright sun, goggles in the pool, a low volume on headphones and covering your ears near very loud sounds, not sniffing cleaners, tasting only food a trusted adult says is safe, sunscreen and oven mitts. Read the box together; the child solves the page.',
    plan: { 1: ['learn', 'pick:3'], 2: ['learn', 'pick:2', 'choose:2'], 3: ['match:4', 'choose:2', 'write'] },
    learn: { title: 'Protect your five senses', pic: 'accessories/sunglasses', lines: ['Sight: wear sunglasses in bright sun and goggles in the pool. Never look right at the sun.', 'Hearing: keep the volume low on headphones. Cover your ears near very loud sounds.', 'Smell: do not sniff cleaners, sprays or glue.', 'Taste: eat only food a trusted adult says is safe.', 'Touch: put on sunscreen. Use an oven mitt for hot pans.'] },
    pick: {
      lead: 'Read each question. Circle the right picture.', size: 66,
      items: [
        { q: 'What protects your eyes from bright sun?', right: 'accessories/sunglasses', wrong: ['kitchen tools/oven_mitt', 'beach/sunscreen'], g: 'sun eyes' },
        { q: 'What keeps pool water out of your eyes?', right: 'accessories/goggles', wrong: ['accessories/sun_hat', 'kitchen tools/oven_mitt'], g: 'pool' },
        { q: 'What protects your hand from a hot pan?', right: 'kitchen tools/oven_mitt', wrong: ['accessories/sunglasses', 'accessories/goggles'], g: 'hot' },
        { q: 'What protects your skin from sunburn?', right: 'beach/sunscreen', wrong: ['accessories/goggles', 'kitchen tools/oven_mitt'], g: 'skin' },
        { q: 'What shades your face and neck from the sun?', right: 'accessories/sun_hat', wrong: ['accessories/goggles', 'kitchen tools/oven_mitt'], g: 'face' },
      ],
    },
    choose: {
      lead: 'Read each one. Check the best answer.',
      items: [
        { s: 'Your tablet game is very loud in your headphones. What do you do?', right: 'turn the volume down', wrong: ['turn the volume up', 'press them to your ears'] },
        { s: 'Fireworks are booming close by. How can you protect your hearing?', right: 'cover your ears', wrong: ['stand closer to see', 'shout over the noise'] },
        { s: 'You find a bottle with no label under the sink. How do you protect your nose?', right: 'do not sniff it', wrong: ['smell it to find out', 'open it to check'] },
        { s: 'A friend gives you berries from a bush. How do you protect your sense of taste?', right: 'ask a trusted adult first', wrong: ['eat one now to see how it tastes', 'lick one to check'] },
        { s: 'The sun is very bright at the beach. How do you protect your eyes?', right: 'wear sunglasses', wrong: ['look up at the sun', 'rub your eyes'] },
        { s: 'You want to take cookies out of the hot oven with an adult. How do you protect your skin?', right: 'use an oven mitt', wrong: ['use your bare hands', 'use a paper napkin'] },
        { s: 'A sound is so loud that it hurts. What should you do?', right: 'move away from it', wrong: ['move up closer to it', 'make it louder'] },
      ],
    },
    match: {
      lead: 'Read each way to stay safe. Circle the sense it protects.',
      items: [
        { a: 'Wear sunglasses in bright sun.', b: 'sight' },
        { a: 'Wear goggles when you swim.', b: 'sight' },
        { a: 'Keep the volume low on your headphones.', b: 'hearing' },
        { a: 'Cover your ears when fireworks boom.', b: 'hearing' },
        { a: 'Do not sniff cleaners or glue.', b: 'smell' },
        { a: 'Stay away from smoke.', b: 'smell' },
        { a: 'Eat only food a trusted adult says is safe.', b: 'taste' },
        { a: 'Let hot soup cool before you sip it.', b: 'taste' },
        { a: 'Put on sunscreen before you play outside.', b: 'touch' },
        { a: 'Use an oven mitt to hold a hot pan.', b: 'touch' },
      ],
    },
    write: { frames: [
      { rows: 3, prompt: 'Pick two senses. Write one way you protect each one.', accept: 'two senses, each with a true way to protect it, e.g. sight: sunglasses or goggles; hearing: low volume, covering ears; smell: not sniffing cleaners; taste: only safe food; touch: sunscreen, an oven mitt' },
      { rows: 3, prompt: 'Write how you can use headphones safely and how you can protect your eyes outside.', accept: 'a low or safe volume (and short listening times); sunglasses or a hat in bright sun, never looking at the sun' },
    ] },
  },
};

/* a later level asks other questions than an earlier one of the same copy: its pool is the same problems in another order
 * (the window of a copy starts at the top of its pool), its steps the other list first */
const rot = (a, k) => a.slice(k).concat(a.slice(0, k));
const M = module.exports;
M['G2-881'].choose2 = { ...M['G2-881'].choose, items: rot(M['G2-881'].choose.items, 4) };
M['G2-881'].choose3 = { ...M['G2-881'].choose, items: rot(M['G2-881'].choose.items, 2) };
M['G2-882'].choose2 = { ...M['G2-882'].choose, items: rot(M['G2-882'].choose.items, 5) };
M['G2-883'].order2 = { lists: M['G2-883'].order.lists.slice().reverse() };
M['G2-883'].choose2 = { ...M['G2-883'].choose, items: rot(M['G2-883'].choose.items, 4) };
