/**
 * tx2-g1.js — the Grade 1 bank of the English Texas batch TX2 (social studies; types/_shared/curr-en-tx2.js;
 * 2026-12-15). One entry per type: its TEKS lines, the teacher's text, its parts and its plan. The child reads; the
 * teacher reads the instructions. Facts are the ones a Texas first-grade teacher can check in the school's social
 * studies book. American English.
 *
 * Forms: as in tx2-k.js; choose items [problem, right, wrong…]; match items [left, right answer, picture?, also (answers
 * it could also defend, never offered beside it)]; story texts { title, sents, qs }; write / venn frames, one per copy,
 * each with its own key (accept).
 */
'use strict';
const { PLEDGE_US, PLEDGE_TX, PLEDGE_NOTE } = require('./tx2-common.js');

module.exports = {
  /* ---------------------------------------------------------------- G1-845 celebrations and traditions (SS.1.1.B, SS.1.14.A) */
  'G1-845': {
    lines: 'SS.1.1.B: compare the observance of holidays and celebrations. SS.1.14.A: describe and explain the importance of beliefs, language, and traditions of families and communities.',
    teach: 'Read the two families together. Compare: what do both families do, and what does only one family do? Then talk about traditions (what a family does again and again: a food, a song, a story, a language) and why they matter: they help children know who they are, stay close to grandparents and remember where the family comes from. Every family’s way of celebrating is a good way.',
    note: 'Some families do not celebrate Thanksgiving or other holidays: let a child talk about any family day or tradition. Never ask a child to share a tradition they do not want to share.',
    sensitive: true,
    learn: { title: 'Two families celebrate Thanksgiving', lines: ['The Garcia family comes together at Grandma’s house. They eat turkey and tamales, watch a parade on TV, and say what they are thankful for in Spanish and English.', 'The Lee family comes together at home. They eat turkey and rice, play football in the park, and say what they are thankful for at the table.'], pic: 'thanksgivinng/roasted_turkey' },
    sort: { cols: ['the Garcias', 'both', 'the Lees'], lead: 'Who does it? Circle “the Garcias,” “both” or “the Lees.”', cards: [
      ['eat turkey', 1], ['say what they are thankful for', 1], ['come together as a family', 1],
      ['eat tamales', 0], ['watch a parade on TV', 0], ['speak Spanish and English', 0], ['go to Grandma’s house', 0],
      ['eat rice', 2], ['play football in the park', 2], ['celebrate in their own house', 2],
    ] },
    choose: { lead: 'Read each question. Check the best answer.', items: [
      ['Why do families keep traditions?', 'They help families remember who they are and where they come from.', 'They make every family the same as all the other families.', 'They help families forget the past and start all over again.'],
      ['Ana’s grandma teaches her songs in Spanish. Why does that matter?', 'Ana can talk with her grandma and keep her family’s language.', 'Ana must stop speaking English with her friends at school.', 'Ana will forget all about her grandma and her family.'],
      ['The Lee family makes dumplings together every New Year. What is this?', 'a family tradition', 'a rule for the whole school', 'a game for recess time'],
      ['Sam’s family tells a story about his great-grandpa every year. What does this help Sam do?', 'remember his family’s history', 'learn to tie his own shoes', 'learn to ride a bike with no help'],
      ['Two families celebrate the same holiday in different ways. What is true?', 'Both ways are good ways.', 'Only one way is right.', 'Neither family celebrates.'],
      ['Why might a family speak two languages at home?', 'to keep the language of their family and learn English too', 'because one language is better than the other', 'because the school tells every family to speak two languages'],
    ] },
    venn: { frames: [
      { prompt: 'How does your family celebrate a holiday? Compare it with the Garcias. Write or draw.', a: 'my family', b: 'the Garcias', accept: 'any true detail of the child’s own celebration; “both” holds what the child’s family and the Garcias both do (for example eating together, saying thanks)' },
      { prompt: 'How does your family celebrate a holiday? Compare it with the Lees. Write or draw.', a: 'my family', b: 'the Lees', accept: 'any true detail of the child’s own celebration; “both” holds what the child’s family and the Lees both do (for example eating together, saying thanks)' },
    ] },
    write: { frames: [
      { prompt: 'Write one tradition your family has. Why does it matter to you?', rows: 2, accept: 'any family tradition (a food, a song, a story, a language, a day) and a reason it matters' },
      { prompt: 'What language or song does your family share? Why is it important?', rows: 2, accept: 'any language, song or saying of the family and a reason it is important' },
    ] },
    plan: { 1: ['learn', 'sort:5'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['learn', 'choose:1', 'venn'] },
  },

  /* ---------------------------------------------------------------- G1-846 how families meet their needs (SS.1.6.A, SS.1.6.B) */
  'G1-846': {
    lines: 'SS.1.6.A: describe ways that families meet basic human needs. SS.1.6.B: describe similarities and differences in ways families meet basic human needs.',
    teach: 'Every family needs food, clothing and shelter. Families meet these needs in different ways: they buy food or grow it, buy clothes or sew them, rent a home, buy one or build one. Compare two families: the need is the same; the way can be different.',
    note: 'Some families get food or clothes from a food bank, a place of worship or relatives: every way of meeting a need is a good way. Never ask a child what their family cannot buy.',
    learn: { title: 'How families meet their needs', lines: ['Every family needs food, clothing and shelter (a home).', 'Families meet these needs in different ways. They buy food or grow it. They buy clothes or sew them. They rent a home, buy one or build one.'], pic: 'miscellaneous/house' },
    sort: { cols: ['food', 'clothing', 'shelter'], lead: 'Which need does it meet? Circle “food,” “clothing” or “shelter.”', cards: [
      ['The Ortiz family grows beans in their garden.', 0], ['Dad buys rice at the store.', 0], ['Grandpa catches fish in the lake.', 0], ['Mom bakes bread at home.', 0],
      ['Mom sews a dress for Lily.', 1], ['The family buys winter coats.', 1], ['Aunt Rosa knits warm socks.', 1], ['Jamal gets new shoes at the store.', 1],
      ['The Smiths rent an apartment.', 2], ['Workers build a new house for the Jones family.', 2], ['The family fixes the roof of their home.', 2], ['The Parks buy a house.', 2],
    ] },
    choose: { lead: 'Read each question. Check the best answer.', items: [
      ['The Ortiz family grows tomatoes. The Kim family buys tomatoes at the store. How are the two families alike?', 'Both families get food.', 'Both families grow a garden.', 'Both families buy clothes.'],
      ['The Ortiz family grows tomatoes. The Kim family buys tomatoes at the store. How are they different?', 'One family grows food, and the other buys it.', 'One family needs food, and the other does not.', 'Both families buy food at the store.'],
      ['The Brown family lives in an apartment in the city. The Hill family lives in a farmhouse. Which need do both homes meet?', 'shelter', 'food', 'clothing'],
      ['Mia’s mom sews Mia’s dress. Leo’s dad buys Leo’s shirt. What is the same?', 'Both meet the need for clothing.', 'Both meet the need for shelter.', 'Both children made their own clothes.'],
      ['One family cooks rice and beans. Another family cooks pasta. What is alike?', 'Both families meet the need for food.', 'Both families eat the same food.', 'Neither family needs food.'],
      ['Why do families meet the same needs in different ways?', 'They live in different places and have different jobs and traditions.', 'Some families have no needs.', 'There is only one right way.'],
    ] },
    write: { frames: [
      { prompt: 'Name one need. How does your family meet it?', rows: 2, accept: 'any need (food, clothing, shelter) and a true way the family meets it' },
      { prompt: 'Name one need. How could another family meet it in a different way?', rows: 2, accept: 'any need and a different way (grow instead of buy, sew instead of buy, rent instead of build)' },
    ] },
    plan: { 1: ['learn', 'sort:5'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['learn', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G1-847 inventions that changed family life (SS.1.15.C, SS.1.15.A) */
  'G1-847': {
    lines: 'SS.1.15.C: identify the contributions of scientists and inventors such as Alexander Graham Bell, Thomas Edison, and Garrett Morgan. SS.1.15.A: describe how technology has affected the ways families live.',
    teach: 'Alexander Graham Bell invented the telephone (1876): families could talk to people far away. Thomas Edison made a light bulb that burned for a long time (1879): homes could have safe electric light at night instead of candles and lamps with a flame. Garrett Morgan invented a traffic signal with a warning position (1923), like today’s yellow light, so streets became safer. Then talk about how other inventions changed family life: washing, cooking, keeping food cold, travel.',
    learn: { title: 'Inventions that changed family life', lines: ['Alexander Graham Bell invented the telephone. Families could talk to people far away.', 'Thomas Edison made a light bulb that lasted a long time. Homes had light at night without a flame.', 'Garrett Morgan invented a traffic signal with a warning light. Streets became safer.', 'The Wright brothers flew the first airplane with a motor. George Washington Carver found new uses for peanuts.'], pic: 'art:light-bulb' },
    match: { lead: 'What is each person known for? Circle.', items: [
      { a: 'Alexander Graham Bell', b: 'the telephone', always: true }, ['Thomas Edison', 'a better light bulb'], ['Garrett Morgan', 'a traffic signal'],
      ['the Wright brothers', 'an airplane with a motor'], ['George Washington Carver', 'new uses for peanuts'],
    ] },
    match2: { lead: 'How did it change family life? Check.', items: [
      ['the telephone', 'Families could talk to people far away.', 'around the house/telephone'], ['the light bulb', 'Homes had light at night without a flame.', 'art:light-bulb'],
      ['the traffic signal', 'Crossing the street became safer.', 'art:traffic-signal'], ['the washing machine', 'Washing clothes took less time and work.', 'around the house/washing_machine'],
      ['the refrigerator', 'Food stayed fresh and cold longer.', 'around the house/refrigerator'], ['the airplane', 'Families could travel far in a few hours.', 'vehicles/airplane'],
    ] },
    sort: { cols: ['long ago', 'today'], lead: 'Long ago or today? Circle “long ago” or “today.”', cards: [
      ['washing clothes by hand on a washboard', 0], ['a lantern with a flame for light at home', 0, 'camping/lantern'], ['cooking over a fire in the fireplace', 0], ['keeping food cold with a block of ice', 0],
      ['a horse and wagon to go to town', 0], ['sending news in a letter carried on horseback', 0],
      ['a washing machine', 1, 'around the house/washing_machine'], ['an electric lamp', 1, 'around the house/lamp'], ['a stove in the kitchen', 1, 'around the house/stove'],
      ['a refrigerator', 1, 'around the house/refrigerator'], ['a video call on a computer', 1, 'around the house/computer'], ['a car to go to town', 1, 'vehicles/car'],
    ] },
    write: { frames: [
      { prompt: 'Which invention would your family miss the most? Why?', rows: 2, accept: 'any invention named with a reason about how it helps family life' },
      { prompt: 'Pick one invention. How did families do that job before it?', rows: 2, accept: 'a true way from long ago (wrote letters, used candles or lanterns, washed by hand, used an icebox, rode horses)' },
    ] },
    plan: { 1: ['learn', 'match:3'], 2: ['learn', 'match:2', 'sort:3'], 3: ['learn', 'match2:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G1-848 Sam Houston and George Washington (SS.1.2.B) */
  'G1-848': {
    lines: 'SS.1.2.B: compare the lives of historical figures who have influenced the state and nation.',
    teach: 'George Washington (1732-1799) was born in Virginia, led the Continental Army in the American Revolution and was the first president of the United States; Washington, D.C., is named for him. Sam Houston (1793-1863) was also born in Virginia, lived with the Cherokee people as a young man, led the Texas army to victory at the Battle of San Jacinto in 1836, was elected the first president of the Republic of Texas, and later was governor of Texas; the city of Houston is named for him. Both led armies in a fight for independence and both were the first elected president of a new country.',
    note: 'Like many leaders of their time, both men enslaved people; a lesson that goes further can address this as the district’s curriculum directs.',
    sensitive: true,
    learn: { title: 'Two leaders', lines: ['George Washington led the army in the American Revolution. He was the first president of the United States.', 'Sam Houston led the Texas army at the Battle of San Jacinto in 1836. He was the first elected president of the Republic of Texas.'], pic: 'art:quarter-penny' },
    sort: { cols: ['Sam Houston', 'both', 'George Washington'], lead: 'Who was it? Circle “Sam Houston,” “both” or “George Washington.”', cards: [
      ['led the Texas army at San Jacinto', 0], ['lived with the Cherokee people as a young man', 0], ['was the governor of Texas', 0], ['was the president of the Republic of Texas two times', 0],
      ['was born in Virginia', 1], ['led an army in a fight for independence', 1], ['was elected the first president of a new country', 1], ['A big city is named for him.', 1],
      ['led the army in the American Revolution', 2], ['was the first president of the United States', 2], ['lived at Mount Vernon in Virginia', 2], ['His face is on the quarter.', 2],
    ] },
    choose: { lead: 'Read each question. Check the best answer.', items: [
      ['Who was the first president of the United States?', 'George Washington', 'Sam Houston'],
      { s: 'Who led the Texas army at the Battle of San Jacinto?', right: 'Sam Houston', wrong: ['George Washington'], g: 'san-jacinto' },
      ['How were the two men alike?', 'Both were born in Virginia.', 'Both lived at Mount Vernon.', 'Both led the Texas army.'],
      ['How were the two men different?', 'One led the United States, and the other led Texas.', 'Only one of the two men was ever a leader of any group.', 'Only one was born long ago.'],
      { s: 'Where did Sam Houston win Texas’s independence?', right: 'San Jacinto', wrong: ['Bunker Hill', 'the Alamo'], g: 'san-jacinto' },
      ['Whose face is on the quarter?', 'George Washington', 'Sam Houston', 'Abraham Lincoln'],
    ] },
    write: { frames: [
      { prompt: 'Write one way Sam Houston and George Washington were alike.', rows: 2, accept: 'a true likeness: both born in Virginia, both led an army in a fight for independence, both were the first elected president of a new country, a city is named for each' },
      { prompt: 'Write one way Sam Houston and George Washington were different.', rows: 2, accept: 'a true difference: Washington led the United States and the American Revolution; Houston led Texas, San Jacinto, the Republic of Texas, lived with the Cherokee' },
    ] },
    plan: { 1: ['learn', 'sort:5'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['learn', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G1-849 the two pledges and their meaning (SS.1.13.B) */
  'G1-849': {
    lines: 'SS.1.13.B: recite the Pledge of Allegiance to the United States Flag and the Pledge to the Texas Flag.',
    teach: 'Say each pledge line by line with the class, then read it together. Talk about the hard words: “pledge allegiance” means “promise to be loyal”; “Republic” is our kind of government, where people choose their leaders; “indivisible” means “cannot be split apart”; “liberty” means “freedom”; “justice” means “fairness”; “thee” is an old word for “you.” We stand, face the flag and put the right hand over the heart.',
    note: PLEDGE_NOTE,
    sensitive: true,
    text: { id: 'pledge-us', title: 'The Pledge of Allegiance', lines: PLEDGE_US, picSize: 40 },
    text2: { id: 'pledge-tx', title: 'The Pledge to the Texas Flag', lines: PLEDGE_TX, picSize: 40 },
    choose: { lead: 'Read each question. Check the best answer.', items: [
      ['“I pledge allegiance” means …', 'I promise to be loyal.', 'I want to go outside and play now.', 'I will sing a song.'],
      ['In the Pledge of Allegiance, “indivisible” means the country …', 'cannot be split apart', 'is very small', 'is very far away from here'],
      ['“Liberty” means …', 'freedom', 'a flag', 'a holiday'],
      ['“Justice for all” means …', 'fair treatment for every person', 'fair treatment for some people', 'a prize for every person'],
      ['What do you do with your right hand when you say a pledge?', 'Put it over your heart.', 'Wave it in the air.', 'Put it in your pocket.'],
    ] },
    choose2: { lead: 'Read each question. Check the best answer.', items: [
      ['In the Texas pledge, “thee” means …', 'you, Texas', 'the teacher', 'the United States'],
      ['“Honor the Texas flag” means …', 'Show respect for the Texas flag.', 'Paint a new picture of the Texas flag.', 'Put the flag away.'],
      ['Which pledge says “one state under God”?', 'the Pledge to the Texas Flag', 'the Pledge of Allegiance'],
      ['Which pledge says “with liberty and justice for all”?', 'the Pledge of Allegiance', 'the Pledge to the Texas Flag'],
      ['How do you stand when you say a pledge?', 'Stand straight and face the flag.', 'Sit on the floor.', 'Turn away from the flag.'],
    ] },
    write: { frames: [
      { prompt: 'What do we promise in the Pledge of Allegiance? Write it your way.', rows: 1, accept: 'the idea of being loyal to the United States and its flag (liberty and justice, fairness for all), in the child’s words' },
      { prompt: 'What do we promise in the Pledge to the Texas Flag? Write it your way.', rows: 1, accept: 'the idea of honoring the Texas flag and being loyal to Texas, one state that stays together, in the child’s words' },
    ] },
    plan: { 1: ['text', 'choose:2'], 2: ['text', 'text2', 'choose2:2'], 3: ['text', 'text2', 'choose:1', 'write'] },
  },

  /* ---------------------------------------------------------------- G1-850 anthems, mottoes, customs (SS.1.13.C, SS.1.13.E) */
  'G1-850': {
    lines: 'SS.1.13.C: identify anthems and mottoes of Texas and the United States. SS.1.13.E: explain how patriotic customs and celebrations reflect American individualism and freedom.',
    teach: 'The national anthem of the United States is “The Star-Spangled Banner”; the state song of Texas is “Texas, Our Texas.” The national motto is “In God We Trust”; the state motto of Texas is “Friendship” (the name Texas comes from a Caddo word for friends). Patriotic customs celebrate freedom: on the Fourth of July we celebrate the day our country declared its freedom; with the Pledge we say “liberty and justice for all”; people vote to choose their leaders, say what they think and follow their own dreams (individualism: each person can make their own choices).',
    learn: { title: 'Songs, mottoes and customs', lines: ['The national anthem of the United States is “The Star-Spangled Banner.” The state song of Texas is “Texas, Our Texas.”', 'The motto of the United States is “In God We Trust.” The motto of Texas is “Friendship.”', 'Our customs celebrate freedom: grown-up citizens vote, and each person can speak and choose their own dreams.'], pic: 'art:us-flag' },
    sort: { cols: ['the United States', 'Texas'], lead: 'Is it for the United States or for Texas? Circle.', cards: [
      ['the song “The Star-Spangled Banner”', 0], ['the motto “In God We Trust”', 0], ['the Pledge of Allegiance', 0], ['the flag with 50 stars', 0, 'art:us-flag'], ['the capital city of Washington, D.C.', 0],
      ['the song “Texas, Our Texas”', 1], ['the motto “Friendship”', 1], ['the pledge that begins “Honor the Texas flag”', 1], ['the flag with one star', 1, 'art:texas-flag'], ['the capital city of Austin', 1],
    ] },
    match: { lead: 'What is it? Check.', extra: ['the name of a Texas city', 'a rule for the school bus'], items: [
      ['“The Star-Spangled Banner”', 'the national anthem of the United States'], ['“Texas, Our Texas”', 'the state song of Texas'],
      ['“In God We Trust”', 'the motto of the United States'], ['“Friendship”', 'the motto of Texas'],
    ] },
    choose: { lead: 'Read each question. Check the best answer.', items: [
      ['Why do Americans celebrate the Fourth of July?', 'to celebrate the day our country declared its freedom', 'to celebrate the very first day of the new school year', 'to celebrate the end of winter'],
      ['Why do people fly the flag on patriotic holidays?', 'to show they are proud of our free country', 'to tell everyone what the weather will be today', 'to start a race'],
      ['The Pledge says “liberty and justice for all.” What do we celebrate when we say it?', 'freedom and fairness for every person', 'a sports team', 'a birthday party'],
      ['Grown-ups vote to choose their leaders. What does voting show?', 'People are free to choose.', 'Only kings can choose.', 'Leaders choose for everyone.'],
      ['In America, you can dream of any job when you grow up. What does this show?', 'Each person can make their own choices.', 'Everyone must have the same job.', 'Children must do their parents’ jobs.'],
      ['People in America may say what they think about their leaders. What does this show?', 'the freedom to speak', 'a rule against talking', 'a holiday'],
    ] },
    write: { frames: [
      { prompt: 'Write one thing you are free to do in our country.', rows: 1, accept: 'any freedom the child names: to speak, to pray or not, to choose friends, to read any book, to play, or to vote when grown up' },
      { prompt: 'Write one way people show they love our country.', rows: 1, accept: 'saying the pledge, flying the flag, singing the anthem, celebrating the Fourth of July, voting, or helping others' },
    ] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:2', 'match:2'], 3: ['match:2', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G1-851 folktales and legends (SS.1.14.B) */
  'G1-851': {
    lines: 'SS.1.14.B: explain the way folktales and legends reflect beliefs, language, and traditions of communities.',
    teach: 'A folktale or legend is a story people told again and again, long before it was written down. It shows what the people who told it believed, cared about and did. Read the story with the class, then ask: “Who told this story? What did they care about? Which tradition does it explain or remember?”',
    note: 'The bluebonnet story is a legend told in Texas and said to come from the Comanche people; tell it with respect as a story of their values, and say that the Comanche Nation lives on today. The tall tale of John Henry ends sadly in some versions (he dies after the race); first graders hear the version on the page.',
    sensitive: true,
    story: { lead: 'Read the story. Check the best answer.', texts: [
      { title: 'Johnny Appleseed', pic: 'tree/apple', sents: ['Long ago, a man named John Chapman walked across the new American frontier.', 'People called him Johnny Appleseed.', 'He carried a bag of apple seeds and planted them everywhere he went.', 'He gave young apple trees to families who were building new homes.', 'Soon there were apple trees in many towns.', 'People still tell his story when they plant trees.'], qs: [
        ['What did the people who told this story care about?', 'sharing and helping new families', 'winning races and becoming very rich', 'staying away from others'],
        ['What did Johnny give to families?', 'young apple trees', 'new houses', 'horses'],
        ['Why do people still tell this story?', 'to remember kindness and hard work', 'to learn how to swim', 'to scare children so they stay inside at night'],
        ['Which tradition does the story go with?', 'planting trees', 'building snowmen', 'flying kites'],
      ] },
      { title: 'The Legend of the Bluebonnet', pic: 'art:bluebonnet', sents: ['Long ago, the Comanche people of Texas had no rain for a very long time.', 'The land was dry, and the people were hungry.', 'A girl had a doll with blue feathers that she loved very much.', 'She gave her doll to the fire as a gift, to help her people.', 'The next morning, blue flowers covered the hills, and the rain came.', 'Today the bluebonnet is the state flower of Texas.'], qs: [
        ['What did the people who told this legend believe?', 'Giving something you love can help your people.', 'Dolls can make it rain on any day that children want.', 'Flowers are not important.'],
        ['What does the legend explain?', 'where the bluebonnets came from', 'how to make a doll', 'why it snows'],
        ['What lesson does the legend teach?', 'Think of others, not only yourself.', 'Keep everything you have just for yourself.', 'Never share toys.'],
        ['Whose legend is it said to be?', 'the Comanche people', 'the girl’s doll', 'a city newspaper'],
      ] },
      { title: 'John Henry', sents: ['John Henry was a strong African American man who worked on the railroad.', 'He hammered steel to make tunnels through mountains.', 'One day, a man brought a steam drill to do the work.', 'John Henry said a person could work faster than a machine.', 'He raced the steam drill, and he won.', 'African American railroad workers sang songs about John Henry to remember his strength.'], qs: [
        ['What did the railroad workers who told this story care about?', 'hard work and strength', 'sleeping late every single morning', 'staying home'],
        ['How did the workers remember John Henry?', 'They sang songs about him.', 'They built a statue of the drill.', 'They forgot him.'],
        ['What did John Henry race?', 'a steam drill', 'a horse', 'a train'],
        ['What does the story show about the workers?', 'They were proud of their work.', 'They did not like to work.', 'They wanted the machine to win.'],
      ] },
    ] },
    write: { frames: [
      { prompt: 'What does the story of Johnny Appleseed tell you about the people who told it?', rows: 2, accept: 'the idea that they cared about sharing, planting, kindness or hard work' },
      { prompt: 'What does the bluebonnet legend tell you about the people who told it?', rows: 2, accept: 'the idea that the Comanche people valued thinking of others, giving, and the land and rain' },
      { prompt: 'What does the story of John Henry tell you about the people who told it?', rows: 2, accept: 'the idea that the railroad workers valued hard work, strength and pride in their work' },
    ] },
    plan: { 1: ['story:2'], 2: ['story:3'], 3: ['story:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G1-852 where is it? spatial words (SS.1.3.A) */
  'G1-852': {
    lines: 'SS.1.3.A: describe the location of self and objects relative to other locations in the classroom and school using spatial terms.',
    teach: 'The map shows a classroom from above. Left and right mean left and right as you look at the map. “Just left of” means the very next place on the left; “between” means in the middle of two places. Then the child writes where their own seat is, with spatial words (next to, near, left of, right of, between, behind, in front of).',
    grid: { lead: 'Look at the map. Circle the right answer.', cell: 104, places: {
      door: { label: 'door', pic: 'around the house/door' }, window: { label: 'window', pic: 'around the house/window' }, desk: { label: 'teacher’s desk', pic: 'classroom/desk' },
      books: { label: 'bookshelf', pic: 'around the house/bookshelf' }, rug: { label: 'reading rug', pic: 'around the house/rug' }, sink: { label: 'sink', pic: 'around the house/sink' },
      computer: { label: 'computer', pic: 'classroom/computer' }, board: { label: 'whiteboard', pic: 'classroom/whiteboard' },
    }, maps: [
      { title: 'Our classroom', cols: 4, rows: 2, places: [['door', 0, 0], ['board', 0, 1], ['desk', 0, 2], ['window', 0, 3], ['sink', 1, 0], ['rug', 1, 1], ['books', 1, 2], ['computer', 1, 3]] },
      { title: 'Our classroom', cols: 4, rows: 2, places: [['window', 0, 0], ['computer', 0, 1], ['board', 0, 2], ['door', 0, 3], ['books', 1, 0], ['desk', 1, 1], ['rug', 1, 2], ['sink', 1, 3]] },
      { title: 'Our classroom', cols: 4, rows: 2, places: [['sink', 0, 0], ['door', 0, 1], ['window', 0, 2], ['books', 0, 3], ['desk', 1, 0], ['computer', 1, 1], ['board', 1, 2], ['rug', 1, 3]] },
    ], asks: { 1: ['left', 'right', 'next'], 2: ['left', 'right', 'between', 'next'], 3: ['between', 'left', 'right'] } },
    write: { frames: [
      { prompt: 'Where is your seat in our classroom? Use two place words, like next to, near, left of or behind.', rows: 2, accept: 'a true place for the child’s seat described with spatial words (next to, near, left of, right of, between, behind, in front of)' },
      { prompt: 'Where is the door of our classroom? Use two place words, like next to, near, left of or behind.', rows: 2, accept: 'a true place for the door described with spatial words (next to, near, left of, right of, between, behind, in front of)' },
    ] },
    plan: { 1: ['grid'], 2: ['grid2'], 3: ['grid', 'write'] },
  },

  /* ---------------------------------------------------------------- G1-853 Texas and the United States on a map and a globe (SS.1.4.B) */
  'G1-853': {
    lines: 'SS.1.4.B: locate and explore the community, Texas, and the United States on maps and globes.',
    teach: 'On the map: the United States is the green country; Texas is the orange state; Canada is north of the United States and Mexico is south of Texas. On the globe: find North America, the United States, South America and the oceans. Then find our own town on a Texas map with the class and write its name.',
    learn: { title: 'Where we live', lines: ['Our town is in the state of Texas. Texas is one of the 50 states of the United States of America.', 'On the map, Texas is orange. Canada is north of the United States. Mexico is south of Texas.'], pic: 'art:texas-shape' },
    usmap: { lead: 'Look at the map. Circle the letter.', mapW: 380, marks: { 1: ['texas', 'canada', 'mexico'], 2: ['texas', 'canada', 'mexico'], 3: ['texas', 'canada', 'mexico'] }, asks: { 1: 2, 2: 3, 3: 3 } },
    globe: { lead: 'Look at the globe. Circle the letter.', px: 250, names: { us: 'the United States', southamerica: 'South America', pacific: 'the Pacific Ocean', atlantic: 'the Atlantic Ocean' }, marks: { 1: ['us', 'southamerica', 'pacific'], 2: ['us', 'southamerica', 'pacific'], 3: ['us', 'southamerica', 'pacific', 'atlantic'] }, asks: { 1: 1, 2: 2, 3: 2 } },
    card: { title: 'Where I live', fields: ['My town:', 'My state:', 'My country:'], accept: 'the name of our town or city; Texas; the United States of America (the teacher helps with the town’s name)' },
    plan: { 1: ['learn', 'usmap', 'card'], 2: ['usmap', 'globe'], 3: ['usmap', 'globe2'] },
  },

  /* ---------------------------------------------------------------- G1-854 describe our place (SS.1.5.A) */
  'G1-854': {
    lines: 'SS.1.5.A: identify and describe the physical characteristics of place such as landforms, bodies of water, Earth’s resources, and weather.',
    teach: 'Landforms are shapes of the land: mountains, hills, valleys, plains, canyons and islands. Bodies of water are rivers, lakes, ponds, bays and oceans. Earth’s resources are things from nature people use: soil, trees, water, oil, wind. Weather is what the air outside is like today. Talk about our own place: Which landforms and water are near us? What resources do people here use? What is the weather today?',
    learn: { title: 'What a place is like', lines: ['Landforms are shapes of the land, like mountains, hills, valleys and plains. Bodies of water are rivers, lakes, ponds and oceans.', 'Earth’s resources are things from nature that people use, like soil, trees, water and oil. Weather is what the air is like today.'], pic: 'camping/mountain' },
    sort: { cols: ['landform', 'water', 'weather'], lead: 'Is it a landform, a body of water or weather? Circle.', cards: [
      ['a mountain', 0, 'camping/mountain'], ['a hill', 0], ['a valley', 0], ['a plain (flat land)', 0], ['an island', 0], ['a canyon', 0],
      ['a river', 1, 'camping/river'], ['a lake', 1, 'camping/lake'], ['an ocean', 1], ['a pond', 1], ['a bay', 1],
      ['a rainy day', 2], ['a windy day', 2], ['a sunny, hot day', 2], ['a snowstorm', 2], ['a thunderstorm', 2],
    ] },
    choose: { lead: 'Read each question. Check the best answer.', items: [
      ['People cut trees to build houses. What are the trees?', 'a resource', 'a landform', 'weather'],
      ['Farmers grow cotton and corn in rich soil. What is the soil?', 'a resource', 'weather', 'a body of water'],
      ['The Rio Grande flows between Texas and Mexico. What is the Rio Grande?', 'a river', 'a mountain', 'a storm'],
      ['The Guadalupe Mountains are in West Texas. What are they?', 'landforms', 'bodies of water', 'weather'],
      ['It rained all morning, and then the wind blew hard. What is this?', 'weather', 'a landform', 'a resource'],
      ['Padre Island has water all around it. What is it?', 'an island', 'a lake', 'a valley'],
      ['Wind turbines in West Texas turn wind into electricity. Here, the wind is …', 'a resource', 'a landform', 'a body of water'],
    ] },
    write: { frames: [
      { prompt: 'Describe our place. Name one landform or body of water near us and the weather today.', rows: 2, accept: 'any true landform or body of water near the school and today’s weather' },
      { prompt: 'What is one resource people near us use? How do they use it?', rows: 2, accept: 'any true local resource (water, soil, trees, oil, wind, sunlight) and its use' },
    ] },
    plan: { 1: ['learn', 'sort:5'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['learn', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G1-855 who helps make bread (SS.1.9.B) */
  'G1-855': {
    lines: 'SS.1.9.B: describe how various jobs contribute to the production of goods and services.',
    teach: 'Goods are things people make or grow (bread, shoes, crayons). Services are work people do for others (teaching, delivering mail, a haircut). It takes many jobs to make one good: the farmer grows the wheat, the miller grinds it into flour, the baker bakes the bread, the truck driver brings it to the store and the cashier sells it.',
    learn: { title: 'Many jobs make one good', lines: ['Goods are things people make or grow, like bread. Services are jobs people do for others, like teaching.', 'It takes many workers to bring bread to your table: a farmer, a miller, a baker, a truck driver and a cashier.'], pic: 'occupations/baker' },
    match: { lead: 'What does each worker do? Circle.', items: [
      ['the farmer', 'grows the wheat', 'occupations/farmer'], ['the baker', 'bakes the bread', 'occupations/baker'], ['the truck driver', 'brings bread to the store', 'occupations/truck_driver'],
      ['the cashier', 'sells the bread', 'occupations/cashier'], ['the mail carrier', 'brings letters', 'occupations/mail_carrier'], ['the teacher', 'helps children learn', 'occupations/teacher'],
    ] },
    order: { lists: [
      { head: 'How does bread get from the farm to your table?', steps: ['A farmer grows wheat.', 'A miller grinds the wheat into flour.', 'A baker bakes the bread.', 'A truck driver takes the bread to the store.', 'A cashier sells the bread to your family.'], pics: ['occupations/farmer', null, 'occupations/baker', 'occupations/truck_driver', 'occupations/cashier'] },
      { head: 'How does milk get from the farm to your table?', steps: ['A dairy farmer milks the cows.', 'A truck takes the milk to a milk plant.', 'Workers at the milk plant fill cartons with milk.', 'A truck driver takes the milk to the store.', 'A cashier sells the milk to your family.'], pics: ['occupations/farmer', null, null, 'occupations/truck_driver', 'occupations/cashier'] },
    ] },
    sort: { cols: ['a good', 'a service'], lead: 'Is it a good or a service? Circle.', cards: [
      ['a loaf of bread', 0, 'At the Supermarket/bread'], ['a pair of shoes', 0, 'clothing/shoe'], ['a box of crayons', 0, 'classroom/crayon'], ['a toy truck', 0], ['an apple', 0, 'fruits/apple'],
      ['a haircut', 1], ['a checkup at the doctor', 1], ['a lesson from a teacher', 1], ['a bus ride to school', 1], ['delivering the mail', 1],
    ] },
    plan: { 1: ['learn', 'match:4'], 2: ['learn', 'order'], 3: ['order', 'sort:4'] },
  },
};
// level 2 asks its own questions of the same maps; level 3 of the same globe
module.exports['G1-852'].grid2 = module.exports['G1-852'].grid;
module.exports['G1-853'].globe2 = module.exports['G1-853'].globe;
