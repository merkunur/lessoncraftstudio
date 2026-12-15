/**
 * data/curr-en/t1.js — the bank of the English C3 batch T1 (2026-12-14; factory types/_shared/curr-en-t1.js; gate
 * qa/verify-curr-en-t1.js). American English. Every closed item carries its one answer here; the gate holds its OWN copy
 * of every answer and never trusts this file's word. Sample towns, people and sources are invented and the pages say so;
 * real people of the past are named by what they did, never drawn. Facts: Common Core / NGSS / C3 / NHES as grade 3
 * teaches them, health facts as the CDC states them (hand washing 20 seconds, 60 minutes of activity a day, 9 to 12 hours
 * of sleep for ages 6 to 12, brushing two times a day for two minutes).
 *
 * Sentences a Grade 3 child reads: 15 words or fewer; Grade 2: 12 or fewer; Kindergarten: the teacher reads.
 */
'use strict';

/* ================================================================ K-752 what must the boat do? (K-2-ETS1-1) */
// each problem: what the scene shows, and the pairs "The boat must ..." (one right picture of two)
const K_PROBLEMS = [
  { id: 'bear', title: 'The toy bear must get across the water. It must stay dry.', who: 'bear',
    pairs: ['float', 'dry', 'big'] },
  { id: 'pennies', title: 'Ten pennies must get across the water. They must not fall in.', who: 'pennies',
    pairs: ['float', 'dry', 'big'] },
];
// the pairs: the right picture and the wrong one (drawn by the factory), and the words the teacher reads
const K_PAIRS = {
  float: { say: 'The boat must float.', right: 'floats', wrong: 'sinks' },
  dry: { say: 'The boat must keep water out.', right: 'dry inside', wrong: 'water inside' },
  big: { say: 'The boat must be big enough.', right: 'big enough', wrong: 'too small' },
};
// the questions the class could ask (circle the ones that help solve the problem)
const K_QUESTIONS = {
  bear: [
    { id: 'heavy', say: 'How heavy is the bear?', helps: true, draw: 'scale' },
    { id: 'color', say: 'What color is the bear’s bow?', helps: false, draw: 'bow' },
    { id: 'name', say: 'What is the bear’s name?', helps: false, draw: 'tag' },
  ],
  pennies: [
    { id: 'heavy', say: 'How heavy are ten pennies?', helps: true, draw: 'scale' },
    { id: 'year', say: 'What year is on each penny?', helps: false, draw: 'tag' },
    { id: 'shine', say: 'Are the pennies shiny?', helps: false, draw: 'shine' },
  ],
};

/* ================================================================ G2-757 clean-up day: who does what? (D2.Civ.6.K-2) */
const G2_EVENTS = [
  { id: 'park', head: 'Clean-Up Day at Pine Park (in a made-up town)',
    story: ['Pine Park is full of litter.', 'The mayor picks a Saturday for clean-up day.', 'The mayor asks people in town to come and help.',
      'Volunteers pick up the litter. They work without pay.', 'City workers haul the full bags away in a truck.', 'Our class makes posters about clean-up day.'],
    who: [
      { id: 'mayor', word: 'the mayor', task: 'picking the day and asking people to help' },
      { id: 'volunteers', word: 'volunteers', task: 'picking up the litter without pay' },
      { id: 'workers', word: 'city workers', task: 'hauling the full bags away in a truck' },
      { id: 'class', word: 'our class', task: 'making posters about clean-up day' },
    ], leader: 'mayor', leaderAsk: 'Who is the leader in charge of clean-up day?', leaderWrong: 'workers' },
  { id: 'books', head: 'The Book Sale at the Library (in a made-up town)',
    story: ['The library needs money for new books.', 'The head librarian plans a book sale.', 'The head librarian picks the date and the prices.',
      'Families give books they have finished for the sale.', 'Volunteers sort the books into boxes.', 'Our class makes signs that show the prices.'],
    who: [
      { id: 'librarian', word: 'the head librarian', task: 'planning the sale and picking the date' },
      { id: 'families', word: 'families', task: 'giving finished books for the sale' },
      { id: 'volunteers', word: 'volunteers', task: 'sorting the books into boxes' },
      { id: 'class', word: 'our class', task: 'making signs that show the prices' },
    ], leader: 'librarian', leaderAsk: 'Who is the leader in charge of the book sale?', leaderWrong: 'volunteers' },
];

/* ================================================================ G3-788 how citizens take part (D2.Civ.2.3-5) */
// way -> why a democracy needs it; also = the reasons a child could still defend for the way
const PARTICIPATE = [
  { id: 'vote', way: 'vote in elections once they are 18', why: 'The people choose their leaders.', also: ['speak'] },
  { id: 'jury', way: 'serve on juries', left: 'Grown-up citizens serve on juries.', why: 'Ordinary citizens help decide court cases.', also: [] },
  { id: 'speak', way: 'speak at a town council meeting', why: 'Leaders hear what people need.', also: ['volunteer'] },
  { id: 'obey', way: 'obey the laws', why: 'The community stays safe and orderly.', also: [] },
  { id: 'volunteer', way: 'volunteer at a food bank', why: 'People solve community problems together.', also: [] },
  { id: 'taxes', way: 'pay taxes', why: 'Schools, parks and roads get paid for.', also: [] },
];

/* ================================================================ G3-789 working together (D2.Civ.6.3-5) */
// group: family / volunteers / workplace / government; kind: benefit / challenge
const TOGETHER = [
  { id: 'chores', group: 'family', kind: 'benefit', text: 'The Garcias split the chores, so everything is done before dinner.' },
  { id: 'beach', group: 'volunteers', kind: 'benefit', text: 'Twenty neighbors give their Saturday, without pay, to clean the whole beach.' },
  { id: 'bakery', group: 'workplace', kind: 'benefit', text: 'At the bakery, one worker bakes while another sells, so lines move fast.' },
  { id: 'plan', group: 'government', kind: 'benefit', text: 'Council members share ideas and find a plan most people like.' },
  { id: 'cook', group: 'family', kind: 'benefit', text: 'Grandpa shows the kids how to cook dinner, and they learn a new skill.' },
  { id: 'mural', group: 'volunteers', kind: 'benefit', text: 'Neighbors who help for free each bring a different talent to the big mural.' },
  { id: 'trip', group: 'family', kind: 'challenge', text: 'The Lees want different things and cannot agree on a Saturday trip.' },
  { id: 'few', group: 'volunteers', kind: 'challenge', text: 'Only three helpers come to the food drive, so it takes all day.' },
  { id: 'oven', group: 'workplace', kind: 'challenge', text: 'Two cooks at a diner each think the other one should clean the oven.' },
  { id: 'argue', group: 'government', kind: 'challenge', text: 'The council argues for months, and the new park opens late.' },
  { id: 'store', group: 'workplace', kind: 'challenge', text: 'At the store, a sick worker leaves the others with extra work.' },
  { id: 'vote', group: 'government', kind: 'challenge', text: 'The town council is split: half want a pool and half want a library.' },
];
const TOGETHER_KINDS = { benefit: 'something good about working together', challenge: 'something hard about working together' };
const TOGETHER_GROUPS = { family: 'a family', volunteers: 'volunteers', workplace: 'a workplace', government: 'a town government' };

/* ================================================================ G3-790 why people see it differently (D2.Civ.10.3-5) */
const VIEWS = [
  { id: 'skate', question: 'Should our town build a skate park in Elm Park?', people: [
    { id: 'nurse', who: 'Ms. Rivera, a nurse', says: '“Yes. Kids skate in the street now, right next to the cars.”', value: 'keeping people from getting hurt', side: 'yes' },
    { id: 'baby', who: 'Mr. Chen, who lives next door to Elm Park', says: '“No. The noise would wake my baby.”', value: 'a calm, quiet home', side: 'no' },
    { id: 'skater', who: 'Jada, age 12', says: '“Yes! I ride my board every day, and I have nowhere to go.”', value: 'a favorite sport', side: 'yes' },
    { id: 'budget', who: 'Mr. Olsen, who helps plan the town budget', says: '“No. Fix the broken roads first.”', value: 'spending tax money wisely', side: 'no' },
  ] },
  { id: 'dog', question: 'Should our town add a dog park next to the soccer field?', people: [
    { id: 'owner', who: 'Mrs. Patel, who has a big dog', says: '“Yes. My dog needs a fenced place to run.”', value: 'caring for a pet', side: 'yes' },
    { id: 'coach', who: 'Mr. Brown, a soccer coach', says: '“No. It would take half of our field.”', value: 'room for team sports', side: 'no' },
    { id: 'bitten', who: 'Mr. Kim, who was bitten as a boy', says: '“No. Big dogs off a leash scare me.”', value: 'a bad thing from long ago', side: 'no' },
    { id: 'meet', who: 'Ana, age 10', says: '“Yes. Neighbors with dogs could meet each other.”', value: 'people getting to know one another', side: 'yes' },
  ] },
];

/* ================================================================ G3-791 benefits and costs of a choice (D2.Eco.1.3-5) */
// each scenario: two choices; each card belongs to ONE choice and is ONE kind (benefit / cost)
const CHOICES = [
  { id: 'money', who: 'Mia', pron: 'she', head: 'Mia has $10. She can buy a book or go to a movie with friends. Each costs $10.',
    a: 'the book', b: 'the movie', cards: [
      { id: 'reread', ch: 'a', kind: 'benefit', text: 'She can read it again and again.' },
      { id: 'keepit', ch: 'a', kind: 'benefit', text: 'She can lend it to her cousin later.' },
      { id: 'missfun', ch: 'a', kind: 'cost', text: 'She misses the movie with her friends.' },
      { id: 'laugh', ch: 'b', kind: 'benefit', text: 'She laughs with her friends at a funny movie.' },
      { id: 'popcorn', ch: 'b', kind: 'benefit', text: 'She sees the movie on a giant screen.' },
      { id: 'nobook', ch: 'b', kind: 'cost', text: 'She will have no new story to read at home.' },
    ] },
  { id: 'time', who: 'Leo', pron: 'he', head: 'Saturday morning, Leo can go to soccer practice or help at the community garden.',
    a: 'soccer practice', b: 'the garden', cards: [
      { id: 'kick', ch: 'a', kind: 'benefit', text: 'He gets better at passing the ball.' },
      { id: 'team', ch: 'a', kind: 'benefit', text: 'He gets ready for Sunday’s game with his team.' },
      { id: 'noveg', ch: 'a', kind: 'cost', text: 'He gives up planting beans with his neighbors.' },
      { id: 'beans', ch: 'b', kind: 'benefit', text: 'He helps grow food for the whole street.' },
      { id: 'learn', ch: 'b', kind: 'benefit', text: 'He learns how seeds sprout.' },
      { id: 'nopass', ch: 'b', kind: 'cost', text: 'He will not practice passing before the big game.' },
    ] },
];

/* ================================================================ G3-792 incentives (D2.Eco.2.3-5) */
const INCENTIVES = [
  { id: 'sale', kind: 'positive', text: 'Every toy at the store costs half price this week.', does: 'buy toys this week' },
  { id: 'sticker', kind: 'positive', text: 'You earn a sticker for every ten books you read.', does: 'read more books' },
  { id: 'prize', kind: 'positive', text: 'The best garden on the street wins a prize.', does: 'take care of their gardens' },
  { id: 'can', kind: 'positive', text: 'In some states, you get five cents back for each empty can you return.', does: 'return cans' },
  { id: 'recess', kind: 'positive', text: 'The class gets extra recess when the room is clean.', does: 'clean up the room' },
  { id: 'coupon', kind: 'positive', text: 'A coupon gives you a dollar off your next haircut.', does: 'come back to the barber' },
  { id: 'litter', kind: 'negative', text: 'Littering at the park can cost a $50 fine.', does: 'throw trash in the can' },
  { id: 'ticket', kind: 'negative', text: 'A car parked in the wrong spot gets a ticket.', does: 'park in the right spot' },
  { id: 'latefee', kind: 'negative', text: 'Paying a bill late adds a fee of ten dollars.', does: 'pay bills on time' },
  { id: 'bag', kind: 'negative', text: 'In some towns, each plastic bag at the store costs ten cents.', does: 'bring their own bags' },
  { id: 'points', kind: 'negative', text: 'In the game, a team loses points for each foul.', does: 'play by the rules' },
  { id: 'phone', kind: 'negative', text: 'A phone that rings during the movie means you must leave.', does: 'turn their phones off' },
];
const INCENTIVE_KINDS = { positive: 'a reward that makes people want to do something', negative: 'a cost or a penalty that makes people want to stop' };

/* ================================================================ G3-793 why workers specialize (D2.Eco.4.3-5) */
const SPECIALIZE = [
  { id: 'pizza', shop: 'a pizza shop', thing: 'pizzas', one: 'pizza', pic: { theme: 'At the Supermarket', noun: 'pizza' },
    steps: ['make the dough', 'add sauce and cheese', 'bake it'] },
  { id: 'bread', shop: 'a bakery', thing: 'loaves of bread', one: 'loaf', pic: { theme: 'At the Supermarket', noun: 'bread' },
    steps: ['mix the dough', 'shape the loaves', 'bake them'] },
];
const TRADE_TOWNS = [
  { a: 'Appleton', aMakes: 'grows apples', b: 'Millburg', bMakes: 'makes cheese' },
  { a: 'Bayport', aMakes: 'catches fish', b: 'Oakdale', bMakes: 'cuts wood for houses' },
];

/* ================================================================ G3-794 barter or money? (D2.Eco.5.3-5) */
// the goods (library pictures); a chain is built from them by the factory
const GOODS = [
  { id: 'goat', word: 'a goat', pic: { theme: 'farm animals', noun: 'goat' } },
  { id: 'boots', word: 'boots', pic: { theme: 'clothing', noun: 'boots' } },
  { id: 'basket', word: 'a basket', pic: { theme: 'At the Supermarket', noun: 'basket' } },
  { id: 'eggs', word: 'eggs', pic: { theme: 'At the Supermarket', noun: 'egg' } },
  { id: 'bread', word: 'bread', pic: { theme: 'At the Supermarket', noun: 'bread' } },
  { id: 'hat', word: 'a hat', pic: { theme: 'clothing', noun: 'hat' } },
  { id: 'cheese', word: 'cheese', pic: { theme: 'At the Supermarket', noun: 'cheese' } },
  { id: 'corn', word: 'corn', pic: { theme: 'At the Supermarket', noun: 'corn' } },
];
const TRADERS = ['Ana', 'Ben', 'Cora', 'Dev', 'Eli'];

/* ================================================================ G3-795 profit at the stands (D2.Eco.7.3-5) */
const STANDS = [
  { id: 'lemonade', word: 'the lemonade stand', pic: { theme: 'summer', noun: 'lemonade' }, costs: ['lemons', 'sugar', 'cups'] },
  { id: 'cookie', word: 'the cookie stand', pic: { theme: 'bakery', noun: 'cookie' }, costs: ['flour', 'butter', 'bags'] },
];

/* ================================================================ G3-796 how people live with the land (D2.Geo.4.3-5) */
// place: desert / arctic / rainforest; way: adapt (live with the land as it is) / change (change the land)
const LANDS = {
  desert: { word: 'a desert', means: 'very dry land, hot in summer' },
  arctic: { word: 'the Arctic', means: 'land near the North Pole, cold most of the year' },
  rainforest: { word: 'a rain forest', means: 'warm land with rain almost every day' },
};
const LAND_CARDS = [
  { id: 'adobe', place: 'desert', way: 'adapt', text: 'Thick walls of mud bricks keep homes cool during hot days.' },
  { id: 'canal', place: 'desert', way: 'change', text: 'Farmers dig canals to bring river water to dry fields.' },
  { id: 'robe', place: 'desert', way: 'adapt', text: 'Loose robes and head scarves shade people from strong sun and blowing sand.' },
  { id: 'posts', place: 'arctic', way: 'adapt', text: 'Houses sit on posts so their heat does not melt the frozen ground.' },
  { id: 'parka', place: 'arctic', way: 'adapt', text: 'Parkas and boots lined with fur keep people warm on icy days.' },
  { id: 'seal', place: 'arctic', way: 'adapt', text: 'Families hunt seals and fish through holes in the sea ice.' },
  { id: 'stilts', place: 'rainforest', way: 'adapt', text: 'Houses stand on stilts above the muddy ground when the river floods.' },
  { id: 'clear', place: 'rainforest', way: 'change', text: 'Families clear a small patch of trees to plant cassava and bananas.' },
  { id: 'leaf', place: 'rainforest', way: 'adapt', text: 'Roofs of thick palm leaves keep out the heavy daily showers.' },
];

/* ================================================================ G3-797 why climates differ (D2.Geo.10.3-5) */
// real places (lon, lat), the country they lie in (Natural Earth ISO_A3 of the world map) and the reason
const CLIMATES = [
  { id: 'equator', lon: -60.0, lat: -3.1, country: 'BRA', name: 'the Amazon rain forest, Brazil', climate: 'warm all year', reason: 'It is near the equator, where the sun is high all year.' },
  { id: 'pole', lon: -38.5, lat: 72.6, country: 'GRL', name: 'the middle of Greenland', climate: 'cold most of the year', reason: 'It is near the North Pole, where sunlight is weak.' },
  { id: 'mountain', lon: 86.9, lat: 28.0, country: 'NPL', name: 'Mount Everest in the Himalayas', climate: 'cold and snowy all year', reason: 'It is very high up, and air is colder high up.' },
  { id: 'sea', lon: -122.4, lat: 37.8, country: 'USA', name: 'San Francisco, by the Pacific Ocean', climate: 'mild all year', reason: 'It is by the ocean, which keeps winters mild and summers cool.' },
];

/* ================================================================ the historical sources set (Riverton, a sample town) */
// G3-798 people and groups who made a change (real; never drawn)
const CHANGEMAKERS = [
  { id: 'barton', name: 'Clara Barton', text: ['Clara Barton was a nurse.', 'In 1881 she started the American Red Cross.', 'It still helps people after fires, floods and storms.'] },
  { id: 'wright', name: 'the Wright brothers', text: ['Orville and Wilbur Wright fixed and built bicycles.', 'In 1903 they made the first successful flight in an airplane with an engine.', 'The flight lasted 12 seconds.'] },
  { id: 'railroad', name: 'the railroad workers', text: ['Thousands of workers, many from China and Ireland, built a railroad across the country.', 'They finished it in 1869.', 'A trip across the country now took days, not months.'] },
  { id: 'vote', name: 'the women who worked for the vote', text: ['For more than 70 years, women worked for the right to vote.', 'They marched, gave speeches and wrote letters.', 'In 1920 the 19th Amendment protected women’s right to vote.'] },
];
// G3-799 two sources about one event; each fact: both / diary / news
const TWO_SOURCES = [
  { id: 'bridge',
    diary: { head: 'Diary of Lucy, age 11', date: 'May 6, 1905', text: ['Today the new bridge opened!', 'A band played, and Papa bought me a lemon ice.', 'I was scared when the bridge shook a little.', 'Now we can walk to Grandma’s house across the river.'] },
    news: { head: 'The Riverton Times', date: 'May 7, 1905', text: ['NEW BRIDGE OPENS', 'The iron bridge over the Blue River opened on Saturday.', 'About 500 people came, and a band played.', 'The mayor cut a red ribbon.', 'Workers took two years to build the bridge.'] },
    facts: [
      { id: 'opened', in: 'both', text: 'A new bridge opened.' },
      { id: 'band', in: 'both', text: 'A band played music.' },
      { id: 'scared', in: 'diary', text: 'Someone felt scared on the bridge.' },
      { id: 'ice', in: 'diary', text: 'A girl got a lemon ice.' },
      { id: 'grandma', in: 'diary', text: 'A family can now visit Grandma more easily.' },
      { id: 'crowd', in: 'news', text: 'About 500 people came.' },
      { id: 'ribbon', in: 'news', text: 'The mayor cut a ribbon.' },
      { id: 'years', in: 'news', text: 'Building the bridge took two years.' },
    ] },
  { id: 'firetruck',
    diary: { head: 'Diary of Sam, age 10', date: 'October 12, 1912', text: ['Our town got its first fire truck today!', 'It is bright red, and it has a loud bell.', 'Fireman Joe let me ring the bell.', 'Now the old horses can rest.'] },
    news: { head: 'The Riverton Times', date: 'October 13, 1912', text: ['MOTOR FIRE TRUCK ARRIVES', 'Riverton’s first motor fire truck came by train on Saturday.', 'It is red, and it can carry ten firemen.', 'The town paid for it with taxes.', 'Children crowded around the station.'] },
    facts: [
      { id: 'first', in: 'both', text: 'The town got a fire truck.' },
      { id: 'red', in: 'both', text: 'The fire truck is red.' },
      { id: 'bell', in: 'diary', text: 'Someone got to ring the truck’s bell.' },
      { id: 'horses', in: 'diary', text: 'The old horses will get to rest.' },
      { id: 'loud', in: 'diary', text: 'The truck’s bell is loud.' },
      { id: 'train', in: 'news', text: 'The truck came on a train.' },
      { id: 'ten', in: 'news', text: 'The fire truck can carry ten firemen.' },
      { id: 'taxes', in: 'news', text: 'Taxes paid for the truck.' },
    ] },
];
// G3-800 sources and who they were made for, and why
const AUDIENCE_SOURCES = [
  { id: 'fair', kind: 'poster', year: 1910, lines: ['COUNTY FAIR!', 'September 14 to 16', 'Ribbons for the best pig, pie and quilt!', 'Bring the whole family.'],
    audience: 'families in the county', purpose: 'to get people to come to the fair',
    wrongAud: ['soldiers in the army', 'shop owners in a big city'], wrongPur: ['to tell the rules of the pie contest', 'to sell pigs at the market'] },
  { id: 'club', kind: 'newspaper ad', year: 1925, lines: ['BOYS AND GIRLS!', 'Join the library reading club this summer.', 'Read ten books and win a pin.'],
    audience: 'children', purpose: 'to get children to read books',
    wrongAud: ['teachers', 'librarians'], wrongPur: ['to sell books at the store', 'to tell when the library closes'] },
  { id: 'socks', kind: 'letter', year: 1918, lines: ['Dear Mother,', 'I am well, and the army food is good.', 'Please send warm socks. It is cold here.', 'Love, Tom'],
    audience: 'Tom’s mother', purpose: 'to say he is well and ask for socks',
    wrongAud: ['Tom’s teacher', 'the army cook'], wrongPur: ['to complain about the army food', 'to tell his mother about a new friend'] },
  { id: 'train', kind: 'sign', year: 1890, lines: ['TO ALL PASSENGERS', 'Trains to Chicago leave at 9 and at 4.', 'Buy your tickets at the window.'],
    audience: 'people riding the train', purpose: 'to tell when the trains leave',
    wrongAud: ['the train drivers', 'people who build trains'], wrongPur: ['to tell how fast the trains go', 'to sell tickets for a show'] },
  { id: 'garden', kind: 'poster', year: 1943, lines: ['GROW YOUR OWN VEGETABLES!', 'Plant a victory garden.', 'Food grown at home leaves more for our soldiers.'],
    audience: 'families at home', purpose: 'to get people to grow their own food',
    wrongAud: ['soldiers far away', 'store owners in town'], wrongPur: ['to sell seeds and tools at a store', 'to ask soldiers to plant gardens'] },
];
// G3-801 three sources about the 1913 flood: which source best answers each question
const FLOOD_LETTER = { head: 'A letter', date: 'March 28, 1913', text: ['Dear Aunt Rose,', 'The river came up to our porch.', 'We slept two nights at Uncle Will’s farm.', 'I was so cold and afraid.', 'Love, Hattie'] };
const FLOOD_QUESTIONS = [
  { id: 'streets', q: 'Which streets in town did the water cover?', best: 'map' },
  { id: 'hill', q: 'Where was a school that stayed dry?', best: 'map' },
  { id: 'boat', q: 'What carried people down Main Street?', best: 'photo' },
  { id: 'deep', q: 'How deep was the water by the stores?', best: 'photo' },
  { id: 'feel', q: 'How did a girl feel during the flood?', best: 'letter' },
  { id: 'sleep', q: 'Where was one family for two nights?', best: 'letter' },
];
// G3-802 a claim and the evidence that supports it (or does not)
const CLAIMS = [
  { id: 'rail', claim: 'The railroad helped Riverton grow.', other: 'Riverton grew because people found gold in the river.', evidence: [
    { id: 'map1860', supports: true, text: 'Map of 1860, before the railroad: 12 houses. By 1890 there were 140.' },
    { id: 'map1890', supports: true, text: 'Map of 1890: 140 houses, a train station and two factories.' },
    { id: 'news1872', supports: true, text: 'Newspaper, 1872: “Thirty more families came on the train this spring.”' },
    { id: 'photo1885', supports: true, text: 'Photo, 1885: stores built along the tracks, with crates of goods.' },
    { id: 'spelling', supports: false, text: 'Photo, 1885: children at a spelling bee, holding up their slates.' },
    { id: 'winter', supports: false, text: 'Letter, 1880: “The train was late because of the deep snow.”' },
    { id: 'pie', supports: false, text: 'Recipe card, 1875: apple pie with cinnamon and a thick crust.' },
    { id: 'quilt', supports: false, text: 'Map of 1868: the old road over the hill to the next town.' },
  ] },
];

/* ================================================================ G2 health */
// G2-758 how we sway each other: who influences the choice (family / friends / TV and ads), healthy or not
const INFLUENCE2 = [
  { id: 'helmet', who: 'family', good: true, text: 'Max wears a bike helmet. His little sister puts one on too.' },
  { id: 'rule', who: 'family', good: true, text: 'Dad says no screens at dinner. Now we all talk instead.' },
  { id: 'walk', who: 'family', good: true, text: 'Grandma walks every morning. Now Kai walks with her before school.' },
  { id: 'cereal', who: 'ads', good: false, text: 'Lily watches an ad for candy cereal and begs for some.' },
  { id: 'show', who: 'ads', good: false, text: 'A cartoon hero jumps off a roof. Ben wants to try it.' },
  { id: 'fruit', who: 'ads', good: true, text: 'On TV, a puppet says fruit is a great snack. Mia picks grapes.' },
  { id: 'water', who: 'friends', good: true, text: 'Omar’s classmate drinks a bottle of water at recess. Omar does too.' },
  { id: 'skip', who: 'friends', good: false, text: 'Ava’s pal rides with no helmet. Now Ava wants to skip hers.' },
  { id: 'chips', who: 'friends', good: false, text: 'Jack’s buddies trade their apples for chips. Jack trades too.' },
];
const INFLUENCE2_WHO = { family: 'family', friends: 'friends', ads: 'TV or ads' };
// G2-759 steps to my goal: does each action help reach the goal?
const GOALS2 = [
  { id: 'water', goal: 'I want to drink more water.', actions: [
    { id: 'fill', helps: true, text: 'Fill my water bottle before school.' },
    { id: 'lunch', helps: true, text: 'Pick water at lunch.' },
    { id: 'fountain', helps: true, text: 'Take a sip at the fountain after recess.' },
    { id: 'soda', helps: false, text: 'Drink a big soda after school.' },
    { id: 'leave', helps: false, text: 'Leave my bottle at home.' },
    { id: 'juice', helps: false, text: 'Ask for juice at every meal.' },
  ] },
  { id: 'sleep', goal: 'I want to get more sleep.', actions: [
    { id: 'same', helps: true, text: 'Go to bed at the same time each night.' },
    { id: 'screens', helps: true, text: 'Turn off screens an hour before bed.' },
    { id: 'read', helps: true, text: 'Read a calm book in bed.' },
    { id: 'games', helps: false, text: 'Play video games late at night.' },
    { id: 'late', helps: false, text: 'Stay up for a late show.' },
    { id: 'cola', helps: false, text: 'Drink cola with dinner.' },
  ] },
  { id: 'active', goal: 'I want to be active 60 minutes every day.', actions: [
    { id: 'bike', helps: true, text: 'Ride my bike after school.' },
    { id: 'tag', helps: true, text: 'Play tag at recess.' },
    { id: 'dog', helps: true, text: 'Walk the dog with my family.' },
    { id: 'tv', helps: false, text: 'Watch TV all afternoon.' },
    { id: 'inside', helps: false, text: 'Sit inside at every recess.' },
    { id: 'car', helps: false, text: 'Ride in the car to my friend’s house across town.' },
  ] },
];

/* ================================================================ G3 health: healthy body, healthy choices */
// G3-803 strengths (a record page: the child circles their own)
const STRENGTHS = ['I am kind.', 'I keep trying when it is hard.', 'I am a good listener.', 'I like to move and play.', 'I am creative.', 'I am brave about new things.', 'I am a good friend.', 'I like to learn.'];
const SUPPORT_PLACES = ['a park', 'the library', 'a pool', 'a clinic', 'a rec center', 'a playground'];
// G3-804 the parts of wellness
const WELLNESS = {
  body: { word: 'body', means: 'keeping your body strong and safe' },
  feelings: { word: 'feelings', means: 'taking care of your mind and your moods' },
  people: { word: 'people', means: 'getting along with the people in your life' },
  places: { word: 'surroundings', means: 'caring for the places around you' },
};
const WELLNESS_CARDS = [
  { id: 'sleep', part: 'body', text: 'Sleep 9 to 12 hours each night.' },
  { id: 'fruit', part: 'body', text: 'Eat a fruit or vegetable at every meal.' },
  { id: 'bike', part: 'body', text: 'Play outside and run around for an hour.' },
  { id: 'wash', part: 'body', text: 'Wash your hands with soap before you eat.' },
  { id: 'breaths', part: 'feelings', text: 'Take three slow breaths when you feel upset.' },
  { id: 'journal', part: 'feelings', text: 'Write in a journal about your whole day.' },
  { id: 'again', part: 'feelings', text: 'Tell yourself, “I can try again,” after a mistake.' },
  { id: 'count', part: 'feelings', text: 'Count slowly to ten if you get angry.' },
  { id: 'invite', part: 'people', text: 'Invite a classmate who is alone to play.' },
  { id: 'sorry', part: 'people', text: 'Say sorry after an argument with a friend.' },
  { id: 'grandma', part: 'people', text: 'Call Grandma and tell her about your week.' },
  { id: 'turns', part: 'people', text: 'Take turns on the swings at recess.' },
  { id: 'litter', part: 'places', text: 'Pick up litter you see at a park.' },
  { id: 'window', part: 'places', text: 'Help keep your classroom floor clean and tidy.' },
  { id: 'recycle', part: 'places', text: 'Put cans and bottles into a recycling bin.' },
  { id: 'plants', part: 'places', text: 'Water plants in your school garden.' },
];
// G3-805 staying healthy with asthma or a food allergy
const CONDITIONS = [
  { id: 'asthma', who: 'Leo', head: 'Leo has asthma.', text: ['Sometimes the airways in Leo’s lungs get tight, and breathing is hard.', 'Smoke, dust and cold air can set off a flare-up.', 'Leo follows his asthma plan and uses his inhaler when it says to.', 'With his plan, Leo can run and play like everyone else.'],
    cards: [
      { id: 'plan', helps: true, text: 'Leo follows each step of his asthma plan.' },
      { id: 'smoke', helps: true, text: 'Leo moves away from the smoke of a grill.' },
      { id: 'warm', helps: true, text: 'Leo warms up slowly before a race.' },
      { id: 'friend', helps: true, text: 'A friend runs to get a grown-up when Leo cannot catch his breath.' },
      { id: 'forget', helps: false, text: 'Leo leaves his inhaler at home on field day.' },
      { id: 'dust', helps: false, text: 'Leo shakes out the dusty rugs for his grandpa.' },
      { id: 'laugh', helps: false, text: 'A friend laughs and keeps playing when Leo starts to wheeze.' },
    ] },
  { id: 'allergy', who: 'Maya', head: 'Maya has a peanut allergy.', text: ['Eating even a little peanut can make Maya very sick.', 'She reads food labels and does not share food.', 'If she feels sick after eating, a grown-up helps right away.', 'The school nurse keeps her medicine ready.'],
    cards: [
      { id: 'label', helps: true, text: 'Maya reads each label before she eats a snack.' },
      { id: 'wash', helps: true, text: 'Maya’s friend washes peanut butter off his hands before they play.' },
      { id: 'tell', helps: true, text: 'A classmate tells the teacher right away when Maya looks sick.' },
      { id: 'ownlunch', helps: true, text: 'Maya eats the lunch she brought from home.' },
      { id: 'trade', helps: false, text: 'Maya trades lunches with a friend at the table.' },
      { id: 'onebite', helps: false, text: 'A friend says one bite of the peanut cookie is okay.' },
      { id: 'quiet', helps: false, text: 'Maya feels itchy after lunch but tells no one.' },
    ] },
];
// G3-806 our surroundings and our health (a match: the thing -> how it affects health; what a community does)
const SURROUNDINGS = [
  { id: 'smoke', thing: 'smoke from a wildfire', effect: 'can make breathing hard', does: 'warns people to stay inside on smoky days' },
  { id: 'water', thing: 'clean tap water', effect: 'keeps germs out of what we drink', does: 'tests and cleans the town’s water' },
  { id: 'noise', thing: 'very loud noise', effect: 'can harm our hearing', does: 'limits loud work near homes at night' },
  { id: 'park', thing: 'a park with trails', effect: 'gives people a place to be active', does: 'builds and fixes trails and playgrounds' },
  { id: 'litter', thing: 'broken glass and litter', effect: 'can cut people and spread germs', does: 'puts out trash cans and holds clean-up days' },
  { id: 'trees', thing: 'shade trees on a sunny day', effect: 'can protect skin from sunburn', does: 'plants trees along streets and in parks' },
];
// G3-807 when to get health care
const CARE = [
  { id: 'scrape', where: 'home', text: 'a small scrape on your knee' },
  { id: 'bite', where: 'home', text: 'a mosquito bite that itches' },
  { id: 'splinter', where: 'home', text: 'a tiny splinter in a finger' },
  { id: 'tooth', where: 'see', text: 'a toothache that lasts many days' },
  { id: 'fever', where: 'see', text: 'a high fever for three days' },
  { id: 'checkup', where: 'see', text: 'time for your yearly checkup' },
  { id: 'sickschool', where: 'see', text: 'a bad stomachache during class' },
  { id: 'wake', where: '911', text: 'someone who will not wake up' },
  { id: 'breathe', where: '911', text: 'a classmate choking, unable to breathe' },
  { id: 'fire', where: '911', text: 'smoke and flames at home, once you get outside' },
];
const CARE_WHERE = { home: 'care at home', see: 'nurse, doctor or dentist', '911': 'call 911' };
// G3-807 handling influences: circle every good strategy (three choices: two good and one bad, or one good and two bad)
const STRATEGIES = [
  { id: 'drink', influence: 'An ad says a sugary drink gives you super energy.', good: ['Ask who made the ad and why.', 'Read the label to see how much sugar it has.'], bad: 'Buy one right away for the energy.', bad2: 'Drink three so you have even more energy.' },
  { id: 'dare', influence: 'A friend dares you to ride down the steep hill with no helmet.', good: ['Say no and walk your bike down the hill.', 'Tell a trusted grown-up about the dare.'], bad: 'Ride fast so it is over quickly.', bad2: 'Ride down the hill to show you are brave.' },
  { id: 'chips', influence: 'Your favorite online star eats chips at every meal.', good: ['Think about what your body needs to grow.', 'Ask a grown-up for snack ideas.'], bad: 'Eat chips at every meal like the star.', bad2: 'Ask for chips instead of your lunch.' },
  { id: 'late', influence: 'Older kids say it is cool to stay up all night.', good: ['Go to bed on time anyway.', 'Talk to a trusted grown-up about it.'], bad: 'Stay up all night so they think you are cool.', bad2: 'Watch videos in bed until the sun comes up.' },
  { id: 'lunch', influence: 'Your friend says to skip lunch so you can play longer.', good: ['Eat lunch, then go play.', 'Say, “I need food to have energy.”'], bad: 'Throw your lunch away and run outside.', bad2: 'Skip lunch so you get more time to play.' },
];
// G3-809 can I trust this health claim?
const CLAIMS_H = [
  { id: 'nurse', trust: true, selling: false, text: 'The school nurse says to wash your hands for 20 seconds.' },
  { id: 'dentist', trust: true, selling: false, text: 'A dentist says you should brush two times a day.' },
  { id: 'poster', trust: true, selling: false, text: 'A health department poster says kids need an hour of exercise daily.' },
  { id: 'doctor', trust: true, selling: false, text: 'A doctor says kids need 9 or more hours of sleep.' },
  { id: 'cereal', trust: false, selling: true, text: 'A cereal box says eating its cereal makes kids smarter.' },
  { id: 'sneakers', trust: false, selling: true, text: 'An ad says these sneakers make you run twice as fast.' },
  { id: 'candy', trust: false, selling: true, text: 'A candy company video says candy is good for your breakfast.' },
  { id: 'vitamins', trust: false, selling: true, text: 'A website selling bottles of vitamins says kids do not need vegetables.' },
];
// G3-818 supports and barriers
const BARRIERS = [
  { id: 'active', goal: 'My goal: be active for 60 minutes every day.', cards: [
    { id: 'friendbike', kind: 'support', text: 'a friend who likes to ride bikes' },
    { id: 'park', kind: 'support', text: 'a park near school' },
    { id: 'recess', kind: 'support', text: 'recess every day' },
    { id: 'rope', kind: 'support', text: 'a jump rope I can use anywhere' },
    { id: 'rain', kind: 'barrier', text: 'rainy days with nowhere to run' },
    { id: 'screens', kind: 'barrier', text: 'hours of screen time' },
    { id: 'bus', kind: 'barrier', text: 'a long bus ride home' },
    { id: 'homework', kind: 'barrier', text: 'lots of homework after school' },
  ] },
  { id: 'veggies', goal: 'My goal: eat a fruit or vegetable at every meal.', cards: [
    { id: 'line', kind: 'support', text: 'apples in the lunch line' },
    { id: 'garden', kind: 'support', text: 'the school garden' },
    { id: 'carrots', kind: 'support', text: 'a friend who loves carrots' },
    { id: 'recipe', kind: 'support', text: 'a fun recipe card for smoothies' },
    { id: 'machine', kind: 'barrier', text: 'chips in the snack machine' },
    { id: 'taste', kind: 'barrier', text: 'not liking the taste of peas' },
    { id: 'hurry', kind: 'barrier', text: 'rushing through breakfast' },
    { id: 'store', kind: 'barrier', text: 'a grocery store far from home' },
  ] },
];
// G3-819 when should I speak up?
const SPEAKUP = [
  { id: 'tease', speak: true, text: 'Kids tease a classmate about the food in her lunch.' },
  { id: 'soap', speak: true, text: 'The school bathroom is out of soap again.' },
  { id: 'swing', speak: true, text: 'A playground swing hangs from a broken chain.' },
  { id: 'alone', speak: true, text: 'Your friend eats lunch alone and looks sad all week.' },
  { id: 'apple', speak: false, text: 'Your friend picks a crunchy apple for her snack today.' },
  { id: 'reads', speak: false, text: 'A classmate reads a book she loves at recess.' },
  { id: 'washes', speak: false, text: 'Your whole class washes their hands before lunch.' },
  { id: 'milk', speak: false, text: 'The cafeteria offers cold milk and water with every lunch.' },
];
// G3-820 teaming up for a health campaign: roles and their jobs; true / not true about teams
const ROLES = [
  { id: 'writer', role: 'the writer', job: 'puts the message into a few clear words' },
  { id: 'artist', role: 'the artist', job: 'draws pictures that catch people’s eyes' },
  { id: 'checker', role: 'the fact checker', job: 'asks the nurse, “Is this right?”' },
  { id: 'speaker', role: 'the speaker', job: 'reads the message on the morning announcements' },
  { id: 'helper', role: 'the poster helper', job: 'hangs the signs in the halls where many kids pass' },
];
const TEAM_TRUTHS = [
  { id: 'share', true: true, text: 'Sharing the work helps a team finish sooner.' },
  { id: 'ideas', true: true, text: 'Different people bring different ideas and talents to the team.' },
  { id: 'reach', true: true, text: 'Many voices saying one message reach a lot more people.' },
  { id: 'clear', true: true, text: 'A message everyone agrees on is clearer to others.' },
  { id: 'onedoes', true: false, text: 'On a team, one person should do all the work.' },
  { id: 'noagree', true: false, text: 'A team never needs to agree on its message.' },
  { id: 'louder', true: false, text: 'People listen to a message only if it is shouted.' },
  { id: 'nofacts', true: false, text: 'A health message does not need any true facts.' },
];
// G3-821 the advocacy toolkit: the skill -> an example of it (one topic per page)
const ADVOCACY = [
  { id: 'water', topic: 'drinking water', ex: {
    message: 'Choose water instead of soda!', reason: 'Because your body needs water to work well.', fact: 'One can of soda has about 10 teaspoons of sugar.',
    audience: 'the third graders at our school', share: 'a poster in the lunchroom' } },
  { id: 'hands', topic: 'washing hands', ex: {
    message: 'Wash your hands before you eat!', reason: 'Because clean hands keep germs out of your mouth.', fact: 'Scrubbing for 20 seconds removes many germs.',
    audience: 'the kindergarten classes', share: 'a song on the morning announcements' } },
];
const ADVOCACY_SKILLS = { message: 'a clear message', reason: 'a reason', fact: 'a true fact', audience: 'the right audience', share: 'a way to share it' };

/* ================================================================ G3 health: safe, kind and ready to help */
// G3-810 active listening
const LISTENING = [
  { id: 'look', listen: true, text: 'Look at the speaker’s face.' },
  { id: 'nod', listen: true, text: 'Nod or say, “Mm-hmm.”' },
  { id: 'sayback', listen: true, text: 'Say back what you heard in your own words.' },
  { id: 'ask', listen: true, text: 'Ask a question about what they said.' },
  { id: 'wait', listen: true, text: 'Wait until they finish talking.' },
  { id: 'around', listen: false, text: 'Look around the room at other things.' },
  { id: 'me', listen: false, text: 'Start telling your own story right away.' },
  { id: 'pencil', listen: false, text: 'Tap your pencil on the desk.' },
  { id: 'finish', listen: false, text: 'Finish their sentences for them.' },
  { id: 'recess', listen: false, text: 'Think about recess while they talk.' },
];
const LISTEN_STEPS = ['looks at me', 'nods or says “mm-hmm”', 'says back what I said', 'asks me a question'];
const SAY_BACK = ['I’m nervous about the class play.', 'My dog is sick, and I’m worried.', 'I finally learned to ride my bike!', 'I don’t understand the math homework.'];
// G3-814 asking for and offering help: the clear, kind way and an unclear or unkind way of about the same length
const HELP = [
  { id: 'sick', kind: 'ask', situation: 'You feel sick in class.', clear: 'Ms. Ruiz, my stomach hurts. I need to see the nurse.', unclear: 'Um, I feel weird, but I can wait. It’s nothing.' },
  { id: 'bully', kind: 'ask', situation: 'A big kid keeps pushing you in line.', clear: 'Mr. Lee, a kid keeps pushing me in line. Can you help?', unclear: 'I’ll just stay quiet and try to ignore the pushing.' },
  { id: 'lost', kind: 'ask', situation: 'You cannot find your class at a museum. A worker with a name badge is near.', clear: 'Excuse me, I’m lost. Please help me find my teacher.', unclear: 'Should I just keep walking to find someone I know?' },
  { id: 'knee', kind: 'offer', situation: 'A classmate falls and scrapes his knee.', clear: 'Are you okay? I’ll walk with you to the nurse.', unclear: 'Get up, you are slowing down the whole game for us.' },
  { id: 'alone', kind: 'offer', situation: 'A new student sits alone at lunch.', clear: 'Hi, I’m Sam. You can sit with us.', unclear: 'Sorry, you can’t sit here. It’s saved for someone.' },
  { id: 'carry', kind: 'offer', situation: 'A classmate on crutches has a heavy backpack.', clear: 'Can I carry your backpack to the bus?', unclear: 'Why is your bag so heavy? Pack less stuff.' },
];
// G3-812 boundaries: the clear and kind boundary, and two that are not
const BOUNDARY = [
  { id: 'markers', situation: 'A friend takes your markers without asking.', clear: 'Ask me before you use my markers, okay?', rude: 'Give my markers back, you thief!', silent: 'Say nothing and feel upset all day.' },
  { id: 'hug', situation: 'A classmate hugs you, and you do not want a hug.', clear: 'No hugs for me. How about a high five?', rude: 'Get away from me! Gross!', silent: 'Let it happen and feel bad.' },
  { id: 'seat', situation: 'Someone keeps kicking the back of your seat.', clear: 'Stop kicking my seat, please.', rude: 'Kick it again and you’ll be sorry!', silent: 'Change seats without saying a word.' },
  { id: 'secret', situation: 'A friend reads your notebook without asking.', clear: 'My notebook is private. Please ask first.', rude: 'You’re so nosy! Go away!', silent: 'Hide the notebook and never say why.' },
];
const RESPECT = [
  { id: 'tickle', situation: 'Your friend says, “Please stop tickling me.”', right: 'Stop right away.', wrong: 'Keep going. It’s just a joke.' },
  { id: 'ball', situation: 'A classmate says, “I don’t want to play right now.”', right: 'Say, “Okay,” and ask someone else.', wrong: 'Keep asking until he says yes.' },
  { id: 'phone', situation: 'Your friend says, “Please don’t post my picture.”', right: 'Don’t post it.', wrong: 'Post it, since it’s a nice picture.' },
];
// G3-813 kind words, said and online
const MESSAGES = [
  { id: 'try', kind: true, online: false, text: 'Nice try! You’ll get it next time.' },
  { id: 'sit', kind: true, online: false, text: 'Want to sit with us?' },
  { id: 'draw', kind: true, online: true, text: 'Cool drawing! How did you make the sky?' },
  { id: 'bump', kind: true, online: false, text: 'Sorry I bumped you. Are you okay?' },
  { id: 'cantplay', kind: false, online: false, text: 'Why would we ever play with you?' },
  { id: 'baby', kind: false, online: false, text: 'That’s a baby game. Who plays that?' },
  { id: 'weird', kind: false, online: true, text: 'LOL, your drawing is so weird.' },
  { id: 'team', kind: false, online: true, text: 'Nobody wants you on our team.' },
  // level 3 rewrites its own three messages (levels 1 and 2 never show these)
  { id: 'show', kind: false, online: true, l3: true, text: 'Only babies like that show.' },
  { id: 'slow', kind: false, online: false, l3: true, text: 'You run so slow. You always make us lose.' },
  { id: 'photo', kind: false, online: true, l3: true, text: 'Ha! Everyone saw your silly shirt in the photo.' },
];
const SAD_FRIENDS = ['Your friend is sad because their pet hamster died.', 'Your friend is sad about not making the soccer team.', 'Your friend is sad about moving to a new town.'];
// G3-814 quick choice or careful decision?
const DECIDE_KIND = [
  { id: 'marker', careful: false, text: 'You choose a marker color for your poster.' },
  { id: 'book', careful: false, text: 'You pick a book for quiet reading time.' },
  { id: 'game', careful: false, text: 'A friend asks if you want to play tag or hopscotch.' },
  { id: 'art', careful: false, text: 'You decide what to draw in art class.' },
  { id: 'helmet', careful: true, text: 'A friend dares you to ride your bike without a helmet.' },
  { id: 'pills', careful: true, text: 'You find some pills on the playground.' },
  { id: 'online', careful: true, text: 'Someone you met online asks where you live.' },
  { id: 'secret', careful: true, text: 'A classmate asks you to keep a secret about a kid who got hurt.' },
];
// G3-815 decide alone or get help?
const DECIDE_HELP = [
  { id: 'snack', help: false, text: 'choosing an apple or a pear for snack' },
  { id: 'jacket', help: false, text: 'putting on a jacket on a chilly day' },
  { id: 'wash', help: false, text: 'washing your hands before lunch' },
  { id: 'water', help: false, text: 'drinking water after recess' },
  { id: 'medicine', help: true, text: 'taking medicine for a headache' },
  { id: 'bullied', help: true, text: 'a friend saying he is bullied every day' },
  { id: 'glass', help: true, text: 'finding broken glass at the park' },
  { id: 'sad', help: true, text: 'feeling sad for many days in a row' },
];
// G3-816 options and outcomes: each option -> its likely outcome
const OUTCOMES = [
  { id: 'water', situation: 'It is a hot day. Your friends want to play soccer, but your water bottle is empty.', options: [
    { id: 'nodrink', option: 'Play the whole game without a drink.', outcome: 'You might get dizzy and have to stop.' },
    { id: 'fountain', option: 'Ask to fill your bottle at the fountain first.', outcome: 'You stay safe and play the whole game.' },
    { id: 'sitout', option: 'Sit out the whole game.', outcome: 'You stay cool but miss the fun.' },
  ] },
  { id: 'allergy', situation: 'You have a peanut allergy. A classmate offers you half of her cookie.', options: [
    { id: 'eat', option: 'Eat it to be polite.', outcome: 'You could have an allergic reaction.' },
    { id: 'nothanks', option: 'Say, “No thanks, I have an allergy.”', outcome: 'You stay safe, and she understands.' },
    { id: 'toss', option: 'Push it away and say nothing.', outcome: 'You stay safe, but she does not know why.' },
  ] },
  { id: 'hall', situation: 'Your friends run down the hall to get to lunch first.', options: [
    { id: 'run', option: 'Run with them.', outcome: 'Someone could slip and get hurt.' },
    { id: 'walk', option: 'Walk and meet them there.', outcome: 'You get there safely, but alone.' },
    { id: 'tell', option: 'Tell them, “Let’s walk.”', outcome: 'Your friends might slow down and walk with you.' },
  ] },
];
// G3-817 looking back on a decision (a sample story, then the child's own)
const LOOK_BACK = [
  { id: 'leftout', story: ['At recess, Jayden saw that Priya was left out of the game.', 'He decided to invite her to play.', 'Priya smiled and joined in.', 'Two other kids said, “Good idea, Jayden.”'],
    me: 'Jayden felt proud.', others: 'Priya felt welcome.', same: 'yes' },
  { id: 'helmet', story: ['Rosa forgot her helmet at home.', 'She decided not to ride her bike to the park.', 'She walked instead and got there late.', 'Her friend Ella said she would lend Rosa a helmet next time.'],
    me: 'Rosa got there late, but safe.', others: 'Ella offered to help next time.', same: 'yes' },
];

module.exports = {
  K_PROBLEMS, K_PAIRS, K_QUESTIONS, G2_EVENTS, PARTICIPATE, TOGETHER, TOGETHER_KINDS, TOGETHER_GROUPS, VIEWS, CHOICES, INCENTIVES, INCENTIVE_KINDS,
  SPECIALIZE, TRADE_TOWNS, GOODS, TRADERS, STANDS, LANDS, LAND_CARDS, CLIMATES, CHANGEMAKERS, TWO_SOURCES, AUDIENCE_SOURCES, FLOOD_LETTER,
  FLOOD_QUESTIONS, CLAIMS, INFLUENCE2, INFLUENCE2_WHO, GOALS2, STRENGTHS, SUPPORT_PLACES, WELLNESS, WELLNESS_CARDS, CONDITIONS, SURROUNDINGS, CARE,
  CARE_WHERE, STRATEGIES, CLAIMS_H, BARRIERS, SPEAKUP, ROLES, TEAM_TRUTHS, ADVOCACY, ADVOCACY_SKILLS, LISTENING, LISTEN_STEPS, SAY_BACK, HELP,
  BOUNDARY, RESPECT, MESSAGES, SAD_FRIENDS, DECIDE_KIND, DECIDE_HELP, OUTCOMES, LOOK_BACK,
};
