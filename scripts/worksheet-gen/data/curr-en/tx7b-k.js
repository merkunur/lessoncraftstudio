/**
 * tx7b-k.js — Kindergarten of the English Texas batch TX7b (K-897 … K-902; factory types/_shared/curr-en-tx7b.js):
 * magnets push and pull (SCI.K.7), seeing in bright, dim and dark light (SCI.K.8.A), landforms, water, resources and
 * weather of a place (SS.K.4.A), the six problem-solving steps (SS.K.15.B, with SS.1.18.B at level 2 and SS.2.17.B at
 * level 3), germs and vaccines (HE.K.2.C with HE.1.2.C) and sharp and dangerous things (HE.K.10.B). The teacher reads
 * every box, card, question and answer aloud; the child circles a picture, a face or the word the teacher names,
 * numbers, draws, or (K-900 level 3, a grade 2 lesson) writes.
 */
'use strict';

/* the magnet's things: a magnet pulls iron and steel (the steel nail, clip, pins and screw); nothing else on the page */
const MAGNET = [
  ['a nail', 0, 'tools/nail'], ['a paper clip', 0, 'tx7b:paper-clip=a paper clip'], ['a safety pin', 0, 'tx7b:safety-pin=a safety pin'],
  ['a bobby pin', 0, 'tx7b:bobby-pin=a bobby pin'], ['a screw', 0, 'tx7b:screw=a screw'],
  ['a crayon', 1, 'classroom/crayon'], ['an eraser', 1, 'classroom/eraser'], ['a ball', 1, 'toys/ball'], ['a teddy bear', 1, 'toys/teddy_bear'],
  ['a feather', 1, 'easter/feather'], ['a leaf', 1, 'miscellaneous/leaf'], ['blocks', 1, 'toys/blocks'], ['an apple', 1, 'fruits/apple'],
  ['a book', 1, 'classroom/book'], ['a pillow', 1, 'around the house/pillow'],
];
const BRIGHT = 'tx7b:light-bright=the sunny room', DIM = 'tx7b:light-dim=the dim room', DARK = 'tx7b:light-dark=the dark closet';

module.exports = {
  /* ---------------------------------------------------------------- k-pushes-and-pulls */
  'K-897': {
    lines: 'SCI.K.7 describe and predict how a magnet interacts with various materials and how magnets can be used to push or pull.',
    teach: 'Bring a magnet and a tray of real things: a steel nail, steel paper clips, a safety pin, a bobby pin, a screw, a crayon, an eraser, a ball, a wooden block and a feather. Read the box aloud and let the children try the magnet. Level 1: the child guesses whether the magnet will pull each thing and circles yes or no; then test the guesses together. Level 2: the child circles a guess first, then you test each thing with the magnet and the child circles what happened. Level 3: show two bar magnets; let the children feel the same ends push apart and different ends pull together, then read each row.',
    note: 'Use steel nails, paper clips and pins. Coins, keys and spoons are metal, but most are not iron or steel, so a magnet does not pull them; they are not on the page. On the bar magnets the N end is red and the S end is blue, as on most classroom magnets.',
    plan: { 1: ['learn', 'sort:6'], 2: ['x7bgt:8'], 3: ['learn2', 'x7bpoles:4', 'draw'] },
    learn: { title: 'What does a magnet pull?', pic: 'tx7b:magnet=a magnet', lines: ['A magnet pulls things made of iron or steel, like a nail or a paper clip.', 'A magnet does not pull wood, plastic, paper, cloth or rubber.', 'Guess first. Then test with a real magnet!'] },
    sort: { lead: 'Will the magnet pull it? Circle “yes” or “no.”', cols: ['yes', 'no'], chips: true, cards: MAGNET },
    x7bgt: { lead: 'Will the magnet pull it? First circle your guess. Then test it with a magnet and circle what happened.', cards: 'sort' },
    learn2: { title: 'Two magnets', lines: ['A bar magnet has two ends: N and S.', 'Two ends that are the same push apart: N and N, or S and S.', 'Two ends that are different pull together: N and S.'] },
    x7bpoles: { lead: 'Look at the two ends that face each other. Will the magnets push apart or pull together? Circle.' },
    draw: { frames: [
      { h: 170, prompt: 'Some paper clips fell into the sand. Draw how a magnet can get them out. Tell your teacher.', accept: 'a magnet held over or in the sand with the paper clips stuck to it (the magnet pulls the steel clips; the sand stays behind)' },
      { h: 170, prompt: 'A nail fell into the tall grass. Draw how a magnet can pick it up. Tell your teacher.', accept: 'a magnet held near the grass with the nail stuck to it (the magnet pulls the steel nail; the grass is not pulled)' },
    ] },
  },

  /* ---------------------------------------------------------------- k-senses-and-body */
  'K-898': {
    lines: 'SCI.K.8.A communicate the idea that objects can only be seen when a light source is present and compare the effects of different amounts of light on the appearance of objects.',
    teach: 'Show a teddy bear by a sunny window, then in a dim corner, then inside a closet with the door shut: “What do you see? What happened to its colors?” Read the box and every question aloud. Level 1: the child circles the picture you name. Level 2: the child looks at the bear in each room and circles how it looks, then circles whether each thing gives light. Level 3: more things that do and do not give light, then a drawing of what a flashlight lets us see in a dark tent.',
    note: 'The three rooms show the same bear: in bright light, in a little light, and in no light at all. The last picture is meant to look black: with no light we cannot see the bear.',
    plan: { 1: ['learn', 'pick:3'], 2: ['x7bpicrow:3', 'sort:4'], 3: ['sort:5', 'draw'] },
    learn: { title: 'Light helps us see', pic: BRIGHT, lines: ['We can see things only when there is light.', 'In bright light, colors look bright.', 'In dim light, things look gray and hard to see.', 'In the dark, we cannot see things at all.'] },
    pick: {
      say: true, size: 92, lead: 'Listen to your teacher. Circle the right picture.',
      items: [
        { q: 'In which picture can you see the bear best?', right: BRIGHT, wrong: [DIM, DARK], g: 'best' },
        { q: 'In which picture can you not see the bear at all?', right: DARK, wrong: [BRIGHT, DIM], g: 'none' },
        { q: 'In which picture does the bear look gray and hard to see?', right: DIM, wrong: [BRIGHT, DARK], g: 'gray' },
        { q: 'Which room has the most light?', right: BRIGHT, wrong: [DIM, DARK], g: 'most' },
        { q: 'Which room has no light at all?', right: DARK, wrong: [BRIGHT, DIM], g: 'nolight' },
        { q: 'Which room has just a little light?', right: DIM, wrong: [BRIGHT, DARK], g: 'little' },
      ],
    },
    x7bpicrow: { lead: 'Look at the bear in each room. Listen to the three answers. Circle how the bear looks.', size: 120, across: true, opts: ['bright colors', 'gray and dim', 'I cannot see it'],
      items: [{ pic: BRIGHT, right: 'bright colors' }, { pic: DIM, right: 'gray and dim' }, { pic: DARK, right: 'I cannot see it' }] },
    sort: {
      lead: 'Does it give light? Circle “gives light” or “no light.”', cols: ['gives light', 'no light'], chips: true,
      cards: [['the sun', 0, 'weather/sun'], ['a lamp', 0, 'around the house/lamp'], ['a flashlight', 0, 'camping/flashlight'], ['a candle', 0, 'christmas/candle'], ['a lantern', 0, 'camping/lantern'],
        ['a ball', 1, 'toys/ball'], ['a book', 1, 'classroom/book'], ['an apple', 1, 'fruits/apple'], ['blocks', 1, 'toys/blocks'], ['a pillow', 1, 'around the house/pillow'], ['a shoe', 1, 'clothing/shoe']],
    },
    draw: { frames: [
      { h: 150, prompt: 'It is night in a dark tent. Draw what you see when you turn on a flashlight. Tell your teacher why you can see it.', accept: 'the flashlight’s light and what it shows (a sleeping bag, a teddy bear, a friend); the child says we see them because the flashlight gives light' },
      { h: 150, prompt: 'The lights go out in a dark room. Draw what helps you see again. Tell your teacher why.', accept: 'a light source (a flashlight, a lamp, a lantern, the sun through a window); the child says we can see only when there is light' },
    ] },
  },

  /* ---------------------------------------------------------------- k-maps-places-getting-around */
  'K-899': {
    lines: 'SS.K.4.A identify the physical characteristics of place such as landforms, bodies of water, Earth’s resources, and weather.',
    teach: 'Show photos of a mountain, a hill, a river, a lake, an island and the ocean, and talk about what each one is like. Read the box aloud. Level 1: read each question on the teacher page; the child circles the picture you name. Level 2: read each card; the child circles land or water, then weather or something we use. Level 3: talk about the two towns (a desert town in West Texas, a beach town on the Gulf Coast), then read each question; the child circles the town, and draws something about the place where you live.',
    note: 'Trees, rocks, soil and water are things from the earth that people use (Earth’s resources). An island is land with water all around it, so it is not on the land-or-water cards.',
    plan: { 1: ['learn', 'pick:4'], 2: ['sort:4', 'sort2:4'], 3: ['x7btwo', 'choose:3', 'draw'] },
    learn: { title: 'Land and water', lines: ['A mountain is very tall land. A hill is low, round land.', 'A river is water that flows. A lake has land all around it.', 'An island is land with water all around it.', 'The ocean is a very big body of salt water.'] },
    pick: {
      say: true, size: 76, lead: 'Listen to your teacher. Circle the picture.',
      items: [
        { q: 'Circle the mountain.', right: 'camping/mountain', wrong: ['tx7b:hill=a hill', 'camping/lake', 'beach/island'], g: 'mountain' },
        { q: 'Circle the hill.', right: 'tx7b:hill=a hill', wrong: ['camping/river', 'tx7b:ocean=the ocean', 'camping/lake'], g: 'hill' },
        { q: 'Circle the river.', right: 'camping/river', wrong: ['camping/mountain', 'tx7b:hill=a hill', 'beach/island'], g: 'river' },
        { q: 'Circle the lake.', right: 'camping/lake', wrong: ['camping/mountain', 'tx7b:hill=a hill', 'tx7b:plain=a plain'], g: 'lake' },
        { q: 'Circle the island.', right: 'beach/island', wrong: ['camping/mountain', 'camping/river', 'tx7b:plain=a plain'], g: 'island' },
        { q: 'Circle the ocean.', right: 'tx7b:ocean=the ocean', wrong: ['camping/mountain', 'tx7b:hill=a hill', 'tx7b:plain=a plain'], g: 'ocean' },
      ],
    },
    sort: { lead: 'Is it land or water? Circle “land” or “water.”', cols: ['land', 'water'], chips: true,
      cards: [['a mountain', 0, 'camping/mountain'], ['a hill', 0, 'tx7b:hill=a hill'], ['a plain', 0, 'tx7b:plain=a plain'], ['a lake', 1, 'camping/lake'], ['a river', 1, 'camping/river'], ['the ocean', 1, 'tx7b:ocean=the ocean'], ['a pond', 1, 'tx7b:pond=a pond']] },
    sort2: { lead: 'Is it weather, or a thing from the earth that people use? Circle.', cols: ['weather', 'we use it'], chips: true,
      cards: [['sunny', 0, 'weather/sunny'], ['windy', 0, 'tx7b:windy=a windy day'], ['snow', 0, 'weather/snowflake'], ['a storm', 0, 'weather/stormy'], ['cloudy', 0, 'weather/cloudy'],
        ['trees', 1, 'tree/oak'], ['rocks', 1, 'camping/rock'], ['soil', 1, 'tx7b:soil=soil'], ['water to drink', 1, 'camping/water']] },
    x7btwo: { title: 'Two towns in Texas', size: 152, pics: ['tx7b:desert-town=a desert town', 'tx7b:beach-town=a beach town'], names: ['desert town', 'beach town'] },
    choose: {
      lead: 'Listen to each question. Circle the town.',
      items: [
        { s: 'Which town is next to the ocean?', right: 'beach town', wrong: ['desert town'], g: 'ocean' },
        { s: 'Which town has cactus plants?', right: 'desert town', wrong: ['beach town'], g: 'cactus' },
        { s: 'Which town has waves?', right: 'beach town', wrong: ['desert town'], g: 'waves' },
        { s: 'Which town has dry, brown mountains?', right: 'desert town', wrong: ['beach town'], g: 'mountains' },
        { s: 'Which town has a palm tree?', right: 'beach town', wrong: ['desert town'], g: 'palm' },
        { s: 'Which town has a house with a flat roof?', right: 'desert town', wrong: ['beach town'], g: 'roof' },
      ],
    },
    draw: { frames: [
      { h: 100, prompt: 'Draw one thing your town has: land, water, or weather. Tell a partner about it.', accept: 'a true land, water or weather feature of the child’s own town (a hill, a river, a lake, the beach, rain, sun); the child names it' },
      { h: 100, prompt: 'Draw the weather in your town today. Tell a partner about it.', accept: 'the day’s weather (sun, clouds, rain, wind, snow), named by the child' },
    ] },
  },

  /* ---------------------------------------------------------------- k-our-country-being-fair (level 2: g1-rules-and-good-citizens; level 3: g2-our-class-and-community) */
  'K-900': {
    lines: 'SS.K.15.B use problem-solving and decision-making processes to identify a problem, gather information, list and consider options, consider advantages and disadvantages, choose and implement a solution, and evaluate the effectiveness of the solution. SS.1.18.B (the same steps, level 2). SS.2.17.B (the same steps, level 3).',
    teach: 'Teach the six steps with a real class problem: 1. Name the problem. 2. Find out more. 3. List ideas. 4. Think: what is good and bad about each idea? 5. Choose an idea and try it. 6. Check: did it work? Level 1 (Kindergarten): read the story and the question aloud; the child circles the problem, then numbers the six steps. Level 2 (grade 1): read the story and its three ideas; for each card the child circles the idea it is about, then draws the class trying one idea and checking it. Level 3 (grade 2): read the story together; the child writes all six steps for it.',
    plan: { 1: ['text:1', 'order'], 2: ['x7bopt:4', 'draw'], 3: ['text:0', 'frame'] },
    text: {
      texts: [
        { title: 'One Ball at Recess', lines: ['Twenty children in Room 4 want to play at recess.', 'But the class has only one ball.', 'Everyone wants it, and some children feel sad.'],
          qs: [{ s: 'What is the problem?', right: 'only one ball', wrong: ['a rainy day at recess', 'a lost shoe'], ev: 'only one ball' }] },
        { title: 'The Dirty Fish Tank', lines: ['The water in the class fish tank is green and cloudy.', 'The fish hide, and the children cannot see them.'],
          qs: [{ s: 'What is the problem?', right: 'a dirty tank', wrong: ['big fish', 'no food for the fish'], ev: 'green and cloudy' }] },
        { title: 'The Long Line', lines: ['After recess, everyone is thirsty.', 'Twenty children wait in one long line at the water fountain.', 'Some children are late for story time.'],
          qs: [{ s: 'What is the problem?', right: 'a long line', wrong: ['cold water', 'a short story'], ev: 'one long line' }] },
      ],
    },
    order: { lists: [{ head: 'Put the six problem-solving steps in order.', what: 'steps',
      steps: ['Name the problem.', 'Find out more.', 'List ideas.', 'Think: what is good and what is bad about each idea?', 'Choose an idea and try it.', 'Check: did it work?'],
      pics: ['tx7b:step-problem=a question mark', 'tx7b:step-find=a magnifying glass', 'tx7b:step-ideas=a light bulb', 'tx7b:step-weigh=a balance', 'tx7b:step-try=one idea picked', 'tx7b:step-check=a checklist'] }] },
    x7bopt: {
      lead: 'Your teacher reads the story and the three ideas. Listen to each card. Which idea is it about? Circle.',
      stories: [
        { title: 'One Ball at Recess', lines: ['Room 4 has twenty children and only one ball.', 'The class lists three ideas.'], opts: ['take turns', 'a team game', 'bring balls from home'],
          rows: [
            { s: 'Good: each child gets the ball for a while.', right: 0 }, { s: 'Bad: most children wait a long time.', right: 0 },
            { s: 'Good: twenty children play one game together.', right: 1 }, { s: 'Bad: some children do not like that game.', right: 1 },
            { s: 'Good: there are many balls to play with.', right: 2 }, { s: 'Bad: a ball from home can get lost.', right: 2 },
          ] },
        { title: 'The Dirty Fish Tank', lines: ['The water in the class fish tank is green and cloudy.', 'The class lists three ideas.'], opts: ['clean it weekly', 'feed the fish less', 'ask a fish expert'],
          rows: [
            { s: 'Good: the dirty water is taken out.', right: 0 }, { s: 'Bad: it takes time every week.', right: 0 },
            { s: 'Good: less old food sinks to the bottom.', right: 1 }, { s: 'Bad: the fish may get hungry.', right: 1 },
            { s: 'Good: an expert knows a lot about fish.', right: 2 }, { s: 'Bad: we must wait days for the expert to come.', right: 2 },
          ] },
        { title: 'The Long Line', lines: ['After recess, twenty children wait in one long line at the water fountain.', 'The class lists three ideas.'], opts: ['bring bottles', 'line up by table', 'add a fountain'],
          rows: [
            { s: 'Good: no one waits in line at all.', right: 0 }, { s: 'Bad: some children forget their bottles.', right: 0 },
            { s: 'Good: each table knows when it is its turn.', right: 1 }, { s: 'Bad: the last table still waits.', right: 1 },
            { s: 'Good: two children can drink at the same time.', right: 2 }, { s: 'Bad: a new fountain costs a lot of money.', right: 2 },
          ] },
      ],
    },
    draw: { frames: [
      { h: 100, prompt: 'Which idea would you choose? Draw the class trying it. Then draw how they check that it worked.', accept: 'any one of the three ideas, shown being tried, with a check that fits it (everyone got to play; the water stayed clear; no one was late for story time)' },
    ] },
    frame: { frames: [
      { title: 'Solve the problem in six steps', fields: ['1. The problem:', '2. What we found out:', { label: '3 and 4. Three ideas, each with a good thing and a bad thing:', rows: 3 }, '5. We chose:', '6. We will know it worked if:'],
        accept: 'the problem of the story; one fact the class could find out (how many children, how often, what the tank needs); three ideas, each with a good and a bad point; one idea chosen; a check that shows whether it worked' },
    ] },
  },

  /* ---------------------------------------------------------------- k-healthy-and-safe (levels 2 and 3: g1-healthy-habits-food) */
  'K-901': {
    lines: 'HE.K.2.C discuss ways in which germs are transmitted, methods of preventing the spread of germs, and the importance of immunization. HE.1.2.C describe ways in which germs are transmitted, methods of preventing the spread of germs, and the importance of immunization (levels 2 and 3).',
    teach: 'Put a little glitter on your hand and shake hands with a child: the glitter spreads like germs. Then wash it off with soap and water. Read the box and every card aloud. Level 1: the child circles “stops germs” or “spreads germs” for each card (one card on every copy is getting vaccines). Level 2: read how the germs spread; the child circles the habit that stops them, then draws one. Level 3: talk about vaccines (a vaccine helps the body learn to fight some germs before we get sick; a doctor or a nurse gives it), then read each sentence; the child circles true or not true.',
    note: 'Some children cannot have some vaccines for health reasons. Never ask a child which vaccines they have had; talk about why vaccines help everyone.',
    sensitive: true,
    plan: { 1: ['learn', 'sort:6'], 2: ['match:3', 'draw'], 3: ['learn3', 'choose:6'] },
    learn: { title: 'Germs spread, germs stop', lines: ['Germs are too small to see. Some germs make us sick.', 'Germs spread on hands, in sneezes and coughs, and on shared cups.', 'Washing hands, covering a cough and using our own things stop them. Vaccines help too.'] },
    sort: {
      lead: 'Does it stop germs or spread germs? Circle.', cols: ['stops germs', 'spreads germs'], chips: true,
      // every copy shows the vaccine card (HE.K.2.C: the importance of immunization), beside two other cards of its column
      pin: 'Getting my vaccines at the doctor’s office',
      cards: [
        ['Washing hands with soap and water before snack', 0, 'around the house/faucet'], ['Skipping hand washing after using the bathroom', 1, 'around the house/faucet'],
        ['Drinking from my own cup', 0, 'kitchen tools/cup'], ['Sharing a cup with a friend', 1, 'kitchen tools/cup'],
        ['Using my own toothbrush', 0, 'around the house/toothbrush'], ['Sharing a toothbrush with my brother', 1, 'around the house/toothbrush'],
        ['Blowing my nose and throwing the tissue away', 0, 'hospital/tissue'], ['Leaving a used tissue on the table', 1, 'hospital/tissue'],
        ['Washing my hands, then eating an apple', 0, 'fruits/apple'], ['Eating an apple with dirty hands', 1, 'fruits/apple'],
        ['Getting my vaccines at the doctor’s office', 0, 'tx7b:vaccine-arm=an arm with a bandage after a vaccine'],
      ],
    },
    match: {
      lead: 'Listen to how the germs spread. Circle the habit that stops them.',
      items: [
        { a: 'Germs from the bathroom stay on your hands.', b: 'wash your hands', also: [] },
        { a: 'Germs pass from one mouth to another on a shared cup.', b: 'use your own cup', also: [] },
        { a: 'A cough sprays germs on the people near you.', b: 'cough into your elbow', also: ['stay home if you’re sick'] },
        { a: 'A used tissue on the desk is full of germs.', b: 'throw tissues away', also: ['wash your hands'] },
        { a: 'Germs on a toothbrush go from one mouth to another.', b: 'use your own toothbrush', also: [] },
      ],
      extra: ['stay home if you’re sick'],
    },
    draw: { frames: [
      { h: 130, prompt: 'Draw yourself doing one thing that stops germs. Tell a partner how it helps.', accept: 'a habit that stops germs (washing hands with soap, coughing or sneezing into an elbow or a tissue, throwing tissues away, using one’s own cup or toothbrush, staying home when sick)' },
    ] },
    learn3: { title: 'Vaccines help', lines: ['A vaccine helps your body learn to fight some germs before you get sick.', 'A doctor or a nurse gives vaccines.', 'When many people get vaccines, those germs spread less, so friends and family stay well too.'] },
    choose: {
      lead: 'Is it true? Listen and circle “true” or “not true.”',
      items: [
        { s: 'A vaccine helps your body fight some germs.', right: 'true', wrong: ['not true'] },
        { s: 'A doctor or a nurse gives vaccines.', right: 'true', wrong: ['not true'] },
        { s: 'Vaccines help keep friends and family well too.', right: 'true', wrong: ['not true'] },
        { s: 'Some vaccines are given to babies, and some to bigger children.', right: 'true', wrong: ['not true'] },
        { s: 'A vaccine is a kind of candy.', right: 'not true', wrong: ['true'] },
        { s: 'After a vaccine, you never need to wash your hands.', right: 'not true', wrong: ['true'] },
        { s: 'You can get a vaccine from a friend at recess.', right: 'not true', wrong: ['true'] },
        { s: 'Vaccines are only for grown-ups.', right: 'not true', wrong: ['true'] },
      ],
    },
  },

  /* ---------------------------------------------------------------- k-keeping-safe */
  'K-902': {
    lines: 'HE.K.10.B name objects that may be dangerous such as knives, scissors, and screwdrivers and explain how they can be harmful.',
    teach: 'Show (from a safe distance, in your own hands) a knife, a pair of school scissors and a screwdriver. Talk about why only a grown-up uses knives, saws and other sharp and pointed tools, and how we use school scissors: only when the teacher says so, and carried closed, with the points down. Read the box and every card aloud. Level 1: the child circles “can hurt” or “safe” for each picture. Level 2: the child circles how each thing can hurt. Level 3: the child circles the happy face for the safe thing to do and the sad face for the unsafe one, then draws a dangerous thing and tells how it can hurt.',
    plan: { 1: ['learn', 'sort:6'], 2: ['choose:6'], 3: ['sort2:6', 'draw'] },
    learn: { title: 'Some things can hurt', lines: ['Knives and saws are sharp: they can cut.', 'A screwdriver and a nail are pointed: they can poke.', 'If you find a knife or a saw, do not touch it: tell a grown-up.', 'Use school scissors only when your teacher says so, and carry them closed, with the points down.'] },
    sort: {
      lead: 'Can it hurt you? Circle “can hurt” or “safe.”', cols: ['can hurt', 'safe'], chips: true,
      cards: [['a knife', 0, 'kitchen tools/knife'], ['scissors', 0, 'classroom/scissors'], ['a screwdriver', 0, 'tools/screwdriver'], ['a saw', 0, 'tools/handsaw'], ['broken glass', 0, 'tx7b:broken-glass=broken glass'], ['a nail', 0, 'tools/nail'],
        ['a teddy bear', 1, 'toys/teddy_bear'], ['a book', 1, 'classroom/book'], ['a ball', 1, 'toys/ball'], ['a pillow', 1, 'around the house/pillow'], ['a crayon', 1, 'classroom/crayon'], ['a feather', 1, 'easter/feather']],
    },
    choose: {
      lead: 'Listen. How can it hurt you? Circle.',
      items: [
        { s: 'a knife', pic: 'kitchen tools/knife', right: 'cut', wrong: ['burn', 'hit'], g: 'knife' },
        { s: 'scissors', pic: 'classroom/scissors', right: 'cut', wrong: ['burn', 'hit'], g: 'scissors' },
        { s: 'a saw', pic: 'tools/handsaw', right: 'cut', wrong: ['burn', 'hit'], g: 'saw' },
        { s: 'broken glass', pic: 'tx7b:broken-glass=broken glass', right: 'cut', wrong: ['burn', 'hit'], g: 'glass' },
        { s: 'a screwdriver', pic: 'tools/screwdriver', right: 'poke', wrong: ['burn', 'hit'], g: 'screwdriver' },
        { s: 'a nail', pic: 'tools/nail', right: 'poke', wrong: ['burn', 'hit'], g: 'nail' },
        { s: 'a hammer', pic: 'tools/hammer', right: 'hit', wrong: ['burn', 'cut'], g: 'hammer' },
        { s: 'a hot iron', pic: 'around the house/iron', right: 'burn', wrong: ['cut', 'poke'], g: 'iron' },
        { s: 'a candle flame', pic: 'christmas/candle', right: 'burn', wrong: ['cut', 'hit'], g: 'candle' },
      ],
    },
    sort2: {
      lead: 'Is it the safe thing to do? Circle the happy face or the sad face.', cols: ['safe', 'not safe'],
      cards: [
        ['Carry scissors closed, with the points down.', 0, 'classroom/scissors'], ['Run with open scissors.', 1, 'classroom/scissors'],
        ['Leave the knife for a grown-up to use.', 0, 'kitchen tools/knife'], ['Play with a sharp knife.', 1, 'kitchen tools/knife'],
        ['Tell a grown-up about broken glass.', 0, 'tx7b:broken-glass=broken glass'], ['Pick up broken glass with your hands.', 1, 'tx7b:broken-glass=broken glass'],
        ['Leave the screwdriver in the toolbox for a grown-up.', 0, 'tools/screwdriver'], ['Use a screwdriver as a toy.', 1, 'tools/screwdriver'],
        ['Stay away from a hot iron.', 0, 'around the house/iron'], ['Touch the iron to see if it is hot.', 1, 'around the house/iron'],
      ],
    },
    draw: { frames: [
      { h: 145, prompt: 'Draw something that only a grown-up should use. Tell your teacher how it can hurt.', accept: 'a dangerous object only a grown-up uses (a knife, a screwdriver, a saw, a hammer, a hot iron; broken glass, which only a grown-up picks up) and a true way it can hurt (cut, poke, hit, burn)' },
    ] },
  },
};
