#!/usr/bin/env node
/**
 * English Texas batch TX2 (2026-12-15): the teaching points of the 45 new Texas social studies page types K-810 to
 * K-814, G1-845 to G1-855, G2-820 to G2-837 and G3-890 to G3-900 (lcs-stage-d/stage-f/curr-en/tx-c2: LINES-TX2.md, 60
 * open Texas Social Studies TEKS lines; the pages are Level Set ycf, noindex). One point per new type, except where an
 * existing point teaches the same skill:
 *   G3-893 → 3:timeline-decades (read a timeline in years, decades and centuries and calculate with them: the same
 *            skill; the point already carries its Texas rows SS.3.15.C and SS.3.15.B and gains its first US row,
 *            D2.His.1.3-5, since an English lesson now teaches it)
 *
 *   Every point carries the national C3 code that fits it honestly (its row is authored into
 *   curricula/en/crosswalk-overrides.json). Where no C3 standard describes the page (reciting a pledge, patriotic
 *   songs, comparing two named leaders, producers and consumers, natural resource to product in K-2, cultural
 *   celebrations, supply and demand, entrepreneurs) the override says so (`none`) and the point's code names its TEKS
 *   line. Each point gets a `teaches` row to its TEKS line(s) in curricula/en-tx/crosswalk-authored.json. Every other
 *   curriculum is marked "not yet read" for the new points (English-only pages). Social studies had no authored order
 *   in order.json: the existing points keep the mechanical order they had (points.json `order`) and each new point
 *   goes right after the point it builds on.
 *
 *   node scripts/units/year/add-points-tx2.en.js        (refuses to run twice)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const file = (f) => path.join(REPO, f);
const read = (f) => fs.readFileSync(file(f), 'utf8');
const jsonLike = (raw, obj) => {   // keeps the file's indent and line ends
  const indent = (/^\{\r?\n(\s+)"/.exec(raw) || [, ' '])[1];
  let out = JSON.stringify(obj, null, indent); if (raw.includes('\r\n')) out = out.replace(/\n/g, '\r\n');
  return out + (/\r?\n$/.test(raw) ? (raw.includes('\r\n') ? '\r\n' : '\n') : '');
};
const REVIEW = 'curr-en TX2 2026-12-15';
const SS = 'Social Studies';
const TYPES = require('C:/Users/rkgen/lcs-stage-d/stage-f/curr-en/tx-c2/tx2/work/types-table.js');
const linesOf = (t) => TYPES.find((x) => x.id === t).line.split(/,\s*/);
// P(point, type, C3 codes, skill, why, after): `after` = the point it builds on in the teaching order of social studies.
// No code: `none` says why no C3 standard describes the page.
const P = (tp, type, codes, skill, why, after, none) => ({ tp, grade: tp.split(':')[0], type, codes, skill, why, after, none: none || null });
const POINTS = [
  // ---------------------------------------------------------------- Kindergarten
  P('K:the-two-pledges', 'K-811', [], 'Say the Pledge of Allegiance line by line with picture cues and stand for a pledge (stand up, face the flag, right hand over the heart); hear the Pledge to the Texas Flag and tell the two flags apart',
    'Saying each line of the pledges after the teacher, circling the flag we face and the Statue of Liberty for "liberty," and numbering the steps of saying a pledge recites the Pledge of Allegiance and the Pledge to the Texas Flag (TEKS SS.K.9.B).', 'K:our-flag',
    'C3 names no standard for reciting a pledge; D2.Civ.8.K-2 (democratic principles) is about describing principles, which the Grade 1 and 2 pledge pages do.'),
  P('K:patriotic-holidays', 'K-810', ['D2.Geo.6.K-2'], 'Name the national patriotic holidays (Independence Day, Presidents\' Day, Veterans Day, Constitution Day) and what each remembers, and the customs of the Fourth of July (parades, flags, picnics, fireworks)',
    'Circling the holiday by its picture (the flag, the medal, the quarter and the penny, the scroll and quill) and judging which acts people do on the Fourth of July identifies national patriotic holidays and their customs (TEKS SS.K.1.A and SS.K.1.B; C3 D2.Geo.6.K-2, cultural characteristics of a place).', 'K:the-two-pledges'),
  P('K:helpers-who-keep-rules', 'K-813', ['D2.Civ.1.K-2'], 'Name the grown-ups who make sure rules are kept (a teacher, a crossing guard, a police officer, a bus driver, a librarian, a coach) and tell what each does so everyone is safe and treated fairly',
    'Circling the helper for each rule and ordering what happens when a child runs in the hall or a car goes too fast by the school explains how authority figures enforce rules (TEKS SS.K.8.B; C3 D2.Civ.1.K-2, roles and responsibilities of people in authority).', 'K:school-helpers'),
  P('K:places-on-the-school-map', 'K-812', ['D2.Geo.2.K-2'], 'Find places on a map of a school (office, library, nurse, cafeteria, gym, playground) and tell where one is from another with next to, across the hall from and between',
    'Circling the place next to, across the hall from or between two places on a school map and drawing the way to the playground locates places on the school campus and describes their relative locations (TEKS SS.K.3.B; C3 D2.Geo.2.K-2).', 'K:birds-eye-view'),
  P('K:how-needs-and-wants-are-met', 'K-814', ['D2.Geo.8.K-2'], 'Tell needs (food, water, clothes, a home) from wants and how a family meets them: buy at a store, grow in a garden, make by sewing, build, or save money',
    'Circling what a family grows, buys, makes or builds to meet a need and sorting needs and wants explains how basic human needs and wants can be met (TEKS SS.K.5.C; C3 D2.Geo.8.K-2, how people use their surroundings to meet daily needs).', 'K:wants-needs'),
  // ---------------------------------------------------------------- Grade 1
  P('1:family-celebrations-traditions', 'G1-845', ['D2.Geo.6.K-2'], 'Compare how two families celebrate a holiday (what both do, what only one does), tell what a tradition is, and why traditions and a family language matter',
    'Circling what the Garcias, the Lees or both do at Thanksgiving and checking why a story about great-grandpa or songs in a family language matter compares the observance of holidays and explains the importance of the beliefs, language and traditions of families (TEKS SS.1.1.B and SS.1.14.A; C3 D2.Geo.6.K-2).', '1:family-generations'),
  P('1:how-families-meet-needs', 'G1-846', ['D2.Geo.8.K-2'], 'Sort how families meet the needs for food, clothing and shelter (grow or buy, sew or buy, rent, buy or build) and tell how families meet the same need in different ways',
    'Circling the need each family meets (knitting socks, growing beans, renting an apartment) and checking what is alike and why ways differ describes how families meet basic needs and the similarities and differences between them (TEKS SS.1.6.A and SS.1.6.B; C3 D2.Geo.8.K-2).', '1:family-celebrations-traditions'),
  P('1:inventions-changed-family-life', 'G1-847', ['D2.His.2.K-2'], 'Tell what Alexander Graham Bell, Thomas Edison and Garrett Morgan invented, sort long ago from today at home, and say how each invention changed family life',
    'Matching Bell, Edison and Morgan to the telephone, the light bulb and the traffic signal, sorting long ago and today, and checking how each changed family life identifies the contributions of inventors and how technology affected the ways families live (TEKS SS.1.15.C and SS.1.15.A; C3 D2.His.2.K-2).', '1:school-play-long-ago'),
  P('1:the-two-pledges', 'G1-849', ['D2.Civ.8.K-2'], 'Read the Pledge of Allegiance and the Pledge to the Texas Flag together and tell what their words mean (pledge allegiance, indivisible, liberty, justice for all, thee)',
    'Reading the two pledges together and checking what "indivisible," "pledge allegiance," "justice for all" and "thee" mean recites the pledges with understanding (TEKS SS.1.13.B; C3 D2.Civ.8.K-2, democratic principles such as fairness).', '1:us-symbols'),
  P('1:anthems-mottoes-customs', 'G1-850', ['D2.Civ.8.K-2'], 'Tell the anthem, song, motto and symbols of the United States from those of Texas and how patriotic customs show freedom and individualism',
    'Circling the United States or Texas for the anthem, the songs, the mottoes, the flags and the capitals, and checking what voting and "liberty and justice for all" show identifies anthems and mottoes and explains how customs reflect freedom (TEKS SS.1.13.C and SS.1.13.E; C3 D2.Civ.8.K-2).', '1:the-two-pledges'),
  P('1:houston-and-washington', 'G1-848', [], 'Compare the lives of Sam Houston and George Washington: what each did, what both did',
    'Circling Sam Houston, George Washington or both for each fact and writing one likeness or difference compares the lives of historical figures who influenced the state and nation (TEKS SS.1.2.B).', '1:washington-lincoln',
    'C3 K-2 history asks children to generate questions about people who shaped change (D2.His.3.K-2); comparing the lives of two named leaders has no C3 standard.'),
  P('1:folktales-and-legends', 'G1-851', ['D2.Geo.6.K-2'], 'Read a folktale or legend (Johnny Appleseed, the bluebonnet) and tell what it explains and what it shows about the beliefs and traditions of the people who told it',
    'Reading Johnny Appleseed or the Comanche legend of the bluebonnet and checking what it explains, what its tellers cared about and why it is still told explains how folktales and legends reflect the beliefs, language and traditions of communities (TEKS SS.1.14.B; C3 D2.Geo.6.K-2).', '1:people-made-fairer'),
  P('1:where-in-the-classroom', 'G1-852', ['D2.Geo.2.K-2'], 'Read a classroom map and tell where things are with spatial words (just left of, just right of, next to, between), and describe where one\'s seat is',
    'Circling what is just left of, just right of, next to or between places on a classroom map and writing where one\'s seat is with two place words describes the location of self and objects with spatial terms (TEKS SS.1.3.A; C3 D2.Geo.2.K-2).', '1:map-key'),
  P('1:texas-us-map-globe', 'G1-853', ['D2.Geo.3.K-2'], 'Find Texas, the United States, Canada and Mexico on a map and the United States, South America and the oceans on a globe, and write one\'s town, state and country',
    'Circling the letter for Texas, Canada and Mexico on the map and for the United States, South America and an ocean on the globe, and writing town, state and country, locates the community, Texas and the United States on maps and globes (TEKS SS.1.4.B; C3 D2.Geo.3.K-2).', '1:where-in-the-classroom'),
  P('1:landforms-water-weather', 'G1-854', ['D2.Geo.6.K-2'], 'Sort landforms, bodies of water and weather, name a resource people use (soil, wind), and describe one\'s own place',
    'Circling landform, water or weather, choosing what the Rio Grande, the Guadalupe Mountains, soil and wind are, and describing our place identifies the physical characteristics of place (TEKS SS.1.5.A; C3 D2.Geo.6.K-2, environmental characteristics of places).', '1:texas-us-map-globe'),
  P('1:many-jobs-one-good', 'G1-855', ['D2.Eco.3.K-2'], 'Tell what each worker does to bring bread or milk to the table, put the steps from farm to table in order, and tell goods from services',
    'Checking what the farmer, the miller, the baker, the truck driver and the cashier do and numbering the steps from wheat to bread or from cow to carton describes how various jobs contribute to the production of goods (TEKS SS.1.9.B; C3 D2.Eco.3.K-2).', '1:goods-services-near-far'),
  // ---------------------------------------------------------------- Grade 2
  P('2:class-vote-tally', 'G2-826', ['D2.Civ.11.K-2'], 'Read a class vote in tally marks (most, fewest, how many more, how many in all, more than half) and tell why voting is a fair way for a group to decide',
    'Reading the tally of a class vote, finding the winner and whether it has more than half, and checking why ballots are secret and each child votes once uses voting as a method for group decision making (TEKS SS.2.11.C; C3 D2.Civ.11.K-2).', '2:class-agreement'),
  P('2:mayor-governor-president', 'G2-822', ['D2.Civ.1.K-2'], 'Tell what the mayor, the governor and the president do, tell elected from appointed officials, and write the names of today\'s mayor, governor and president',
    'Circling what each leader or council does, sorting elected (mayor, governor) from appointed (a cabinet member, a justice, a police chief) and writing today\'s leaders names current public officials and how officials are selected (TEKS SS.2.9.A and SS.2.9.C; C3 D2.Civ.1.K-2).', '2:levels-of-government'),
  P('2:service-to-community', 'G2-823', ['D2.Civ.2.K-2'], 'Tell good citizenship from acts that are not, put the steps of a service project in order (a food drive, a park cleanup), and plan one',
    'Circling good citizenship or not, numbering the steps of a food drive or a park cleanup and planning a project identifies ways to practice good citizenship, including community service (TEKS SS.2.10.C; C3 D2.Civ.2.K-2, all people play important roles in a community).', '2:who-does-what-in-town'),
  P('2:why-we-celebrate', 'G2-820', ['D2.Geo.6.K-2'], 'Tell why we celebrate Veterans Day, Memorial Day, Independence Day, Labor Day, Thanksgiving, Texas Independence Day and Juneteenth, and why a celebration matters',
    'Checking the reason for each day, naming the day from a story (flags on the graves of soldiers, the news of freedom in Galveston) and writing why one celebration matters explains the significance of community, state and national celebrations (TEKS SS.2.1.A; C3 D2.Geo.6.K-2).', '2:winter-traditions'),
  P('2:landmarks', 'G2-821', ['D2.Civ.5.K-2', 'D2.Geo.6.K-2'], 'Tell monuments (built to honor people or remember events) from government buildings (where leaders work) and why a landmark is important',
    'Checking what the U.S. Capitol, the White House, the Texas State Capitol, the Liberty Bell and the San Jacinto Monument are and sorting monuments from government buildings identifies community, state and national landmarks and their significance (TEKS SS.2.1.B; C3 D2.Civ.5.K-2 and D2.Geo.6.K-2).', '2:why-we-celebrate'),
  P('2:the-two-pledges', 'G2-824', ['D2.Civ.8.K-2'], 'Say the two pledges together and tell what each word means (pledge, allegiance, Republic, indivisible, liberty, justice, honor), and explain a line in one\'s own words',
    'Saying the pledges together, circling what liberty, allegiance, Republic and indivisible mean and writing what "with liberty and justice for all" or "Honor the Texas flag" means recites the Pledge of Allegiance and the Pledge to the Texas Flag (TEKS SS.2.11.A; C3 D2.Civ.8.K-2).', '2:landmarks'),
  P('2:patriotic-songs', 'G2-825', [], 'Sing or read the first verse of "America the Beautiful" and "The Star-Spangled Banner," tell what their words mean and who wrote them, and which one is the national anthem',
    'Checking what "from sea to shining sea," "amber waves of grain" and "by the dawn\'s early light" mean, what was still there after the night and who wrote each song identifies the patriotic songs (TEKS SS.2.11.B).', '2:the-two-pledges',
    'C3 names no standard for patriotic songs.'),
  P('2:symbols-of-freedom', 'G2-827', ['D2.Civ.8.K-2'], 'Tell what American symbols and customs are and which idea each shows: freedom, individualism or inventiveness',
    'Checking what the flag, the Liberty Bell, the Statue of Liberty and Uncle Sam are and circling freedom, individualism or inventiveness for each symbol, custom and celebration identifies how they reflect an American love of individualism, inventiveness and freedom (TEKS SS.2.11.E; C3 D2.Civ.8.K-2).', '2:patriotic-songs'),
  P('2:past-present-future', 'G2-831', ['D2.His.1.K-2'], 'Sort sentences into past, present and future by their time words, tell historical times from present times, and order events by their years',
    'Circling past, present or future, sorting historical and present times and numbering four events by their years applies the vocabulary of chronology and describes the order of events with historical and present times (TEKS SS.2.16.A and SS.2.16.B; C3 D2.His.1.K-2).', '2:why-town-changed'),
  P('2:make-a-timeline', 'G2-832', ['D2.His.1.K-2'], 'Read a timeline (which came first, the year of an event, how many years apart) and make a timeline of one\'s own life or of the school year',
    'Reading a Texas or a travel timeline for order, years and years apart and drawing a timeline of one\'s own life or school year creates and interprets timelines (TEKS SS.2.16.C; C3 D2.His.1.K-2, a chronological sequence).', '2:past-present-future'),
  P('2:technology-then-now', 'G2-830', ['D2.His.2.K-2'], 'Sort technology into communication, transportation and recreation and tell how inventions changed the way people meet their needs',
    'Circling what a train, a video call or a playground is used for and checking how the washing machine, the tractor, the refrigerator and vaccines help meet needs describes how science and technology affected communication, transportation, recreation and basic needs (TEKS SS.2.13.A and SS.2.13.B; C3 D2.His.2.K-2).', '2:make-a-timeline'),
  P('2:marshall-rangel-roosevelt', 'G2-828', ['D2.Civ.14.K-2'], 'Tell what Thurgood Marshall, Irma Rangel and Theodore Roosevelt did for Texas and the nation',
    'Checking what each person did and reading the story of Marshall (Sweatt, Brown v. Board, the Supreme Court) or Rangel (the Texas House, the top-students law) identifies the contributions of historical figures who influenced the state and nation (TEKS SS.2.2.A; C3 D2.Civ.14.K-2, how people tried to improve their communities).', '2:technology-then-now'),
  P('2:good-citizens-in-history', 'G2-829', ['D2.Civ.14.K-2'], 'Tell how Paul Revere, Abigail Adams, the WASPs, the Navajo Code Talkers and Sojourner Truth showed good citizenship',
    'Checking what each person or group did and the trait they share (courage to help others) and writing about a good citizen identifies historical figures who exemplified good citizenship (TEKS SS.2.10.B; C3 D2.Civ.14.K-2).', '2:marshall-rangel-roosevelt'),
  P('2:map-key-route', 'G2-833', ['D2.Geo.1.K-2'], 'Read a town map with a key and a route (start, end, places passed) and make a map of one\'s home or school with a key and a route',
    'Circling where the route starts, ends and passes on a town map and drawing a map of the home or the school with a route and a key creates maps to show places and routes (TEKS SS.2.3.B; C3 D2.Geo.1.K-2).', '2:cardinal-directions'),
  P('2:capitals-and-neighbors', 'G2-834', ['D2.Geo.3.K-2'], 'Find Texas, Austin, the United States, Washington, D.C., Canada and Mexico on a map and a globe, and describe where we live',
    'Circling the letters for the two capitals, Texas and the neighbors on the map and the globe and writing community, state and capital, country and capital locates places on maps and globes (TEKS SS.2.4.B; C3 D2.Geo.3.K-2).', '2:map-key-route'),
  P('2:producers-consumers', 'G2-835', [], 'Tell producing (making goods or giving services) from consuming (buying or using them) and explain how most people are both',
    'Circling producing or consuming and checking what the bus driver is when she drives and when she eats lunch distinguishes producing from consuming and identifies ways people are both (TEKS SS.2.7.A and SS.2.7.B).', '2:tools-and-skills',
    'C3 K-2 economics names goods, services, income and prices but not producers and consumers.'),
  P('2:resource-to-product', 'G2-837', [], 'Match natural resources to products and put in order the steps that turn cotton into a T-shirt or a tree into paper',
    'Circling the product of each natural resource and numbering the steps from cotton field to T-shirt or from forest to notebook traces the development of a product from a natural resource (TEKS SS.2.7.C).', '2:producers-consumers',
    'C3 names natural resources only in grades 3-5 (D2.Eco.3.3-5); no K-2 standard traces a product from its resource.'),
  P('2:earn-spend-save', 'G2-836', ['D2.Eco.10.K-2', 'D2.Eco.2.K-2'], 'Tell earning, spending and saving, solve problems about saving toward a goal, and choose wisely when money is short',
    'Circling earning, spending or saving, finding what is left after saving and how many weeks of saving buy a kite, and checking the best choice explains the choices people make about earning, spending and saving (TEKS SS.2.6.B; C3 D2.Eco.10.K-2 and D2.Eco.2.K-2).', '2:what-banks-do'),
  // ---------------------------------------------------------------- Grade 3
  P('3:community-builders', 'G3-890', ['D2.His.3.3-5'], 'Tell how L\'Enfant, Banneker, Franklin, Boone, the Founding Fathers and Stephen F. Austin shaped, expanded or created communities',
    'Checking what each person did and reading how the capital city was planned or how Franklin shaped Philadelphia identifies individuals who helped shape communities and who expanded or created them (TEKS SS.3.1.B and SS.3.1.C; C3 D2.His.3.3-5, people who shaped historical change).', '3:then-and-now'),
  P('3:breakthroughs', 'G3-892', ['D2.His.14.3-5'], 'Tell what Salk, Pasteur, McCormick, Gates and Kilby created or discovered and how computers, pasteurization and vaccines changed communities',
    'Checking what each person created and circling the breakthrough (pasteurization, computers, vaccines) behind each change identifies individuals who made breakthroughs and describes their impact on communities (TEKS SS.3.13.A and SS.3.13.B; C3 D2.His.14.3-5, effects of developments).', '3:community-builders'),
  P('3:cultural-celebrations', 'G3-891', [], 'Tell why cultural celebrations of Texas communities are important, compare two celebrations in a table, and compare one with a celebration of one\'s own community',
    'Checking why Lunar New Year, Cinco de Mayo, Diez y Seis and Juneteenth matter, reading a table that compares two celebrations and comparing one with our own explains the significance of cultural celebrations and compares them (TEKS SS.3.10.A and SS.3.10.B).', '3:festivals-religions',
    'C3 3-5 names no standard for cultural or ethnic celebrations.'),
  P('3:supply-demand-scarcity', 'G3-895', [], 'Tell scarcity from enough for everyone and explain how supply and demand change a price',
    'Circling scarcity or enough for everyone and circling whether a price will most likely go up or down when supply or demand changes explains how supply and demand affect price and identifies scarcity (TEKS SS.3.6.A and SS.3.6.B).', '3:benefits-and-costs',
    'C3 3-5 names no standard for supply, demand and price; scarcity is D2.Eco.1.K-2, a band below.'),
  P('3:budget', 'G3-894', ['D2.Eco.1.3-5'], 'Tell earning, spending, saving and donating, solve problems about what is left and how long saving takes, and make a simple budget whose parts add up to the whole',
    'Circling earning, spending, saving or donating, solving what is left after donating and saving, and splitting $20 or $30 into spend, save and donate identifies ways of using money and creates a simple budget (TEKS SS.3.5.A and SS.3.5.B; C3 D2.Eco.1.3-5, benefits and costs of choices).', '3:barter-or-money'),
  P('3:business-founders', 'G3-896', [], 'Tell what Henry Ford, Sam Walton, Madam C. J. Walker and Texas entrepreneurs started and how new businesses help a community',
    'Checking what each entrepreneur started (Ford, Walton, Walker, Mary Kay Ash, Michael Dell, Herb Kelleher) and how new businesses help a community identifies individuals who started new businesses (TEKS SS.3.6.D).', '3:profit-at-the-fair',
    'C3 3-5 economics names no standard about people who started businesses.'),
  P('3:consent-of-the-governed', 'G3-897', ['D2.Civ.5.3-5'], 'Tell what consent of the governed means, sort examples of consent from no consent, and explain why choosing leaders is fair',
    'Circling consent of the governed or no consent (voters choose a governor, a king makes laws without asking) and checking the Declaration of Independence and how citizens give consent describes the concept of consent of the governed (TEKS SS.3.8.B; C3 D2.Civ.5.3-5, origins and systems of government).', '3:ways-to-decide'),
  P('3:nonprofits-civic-groups', 'G3-898', ['D2.Civ.6.3-5'], 'Tell how nonprofit and civic groups serve the common good, tell a nonprofit from a business, and plan how a class can help one',
    'Checking how the Red Cross, a food bank, Habitat for Humanity and the Lions Club help and sorting nonprofits from businesses identifies nonprofit and civic organizations and how they serve the common good (TEKS SS.3.9.D; C3 D2.Civ.6.3-5, voluntary organizations).', '3:working-together-benefits-challenges'),
  P('3:heroes', 'G3-899', ['D2.Civ.8.3-5'], 'Tell the heroic deeds of Hector P. Garcia, James A. Lovell, the Four Chaplains, Harriet Tubman and Todd Beamer, and name a hero of one\'s community',
    'Checking what each hero did and reading the story of Dr. Garcia or of Lovell and Apollo 13 identifies and describes the heroic deeds of state and national heroes and of other individuals (TEKS SS.3.11.A and SS.3.11.B; C3 D2.Civ.8.3-5, civic virtues).', '3:civic-virtues'),
  P('3:communities-meet-needs', 'G3-900', ['D2.Geo.4.3-5'], 'Read a table comparing how two communities meet their needs (government, education, communication, transportation, recreation) and compare one\'s own community with one of them',
    'Circling the community in a table of Houston and Alpine or Austin and Juneau, checking why the ways differ and comparing our community compares how communities meet their needs (TEKS SS.3.2.B; C3 D2.Geo.4.3-5, how people adapt to their environments).', '3:where-people-live'),
];
const JOIN = { 'G3-893': '3:timeline-decades' };
// a joined point gains its US school row (crosswalk-overrides.json); its Texas rows are there already
const EXISTING_ROWS = {
  '3:timeline-decades': { add: ['D2.His.1.3-5'], why: 'G3-893 reads a Texas and an inventions timeline for the year, the decade and the century of events and the years between them: a chronological sequence of related events (D2.His.1.3-5; Texas SS.3.15.C).',
    txHas: ['SS.3.15.C'] },
};

// ---- everything is read and checked first
const out = [];
const allPts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const enNodes = new Set(JSON.parse(read('frontend/content/curricula/en/framework.json')).nodes.map((n) => n.id));
const txNodes = new Set(JSON.parse(read('frontend/content/curricula/en-tx/framework.json')).nodes.map((n) => n.id));
for (const p of POINTS) for (const c of p.codes) if (!enNodes.has(c)) throw new Error(c + ' is not a node of the en registry');
for (const p of POINTS) if (!p.codes.length && !p.none) throw new Error(p.tp + ': no C3 code and no reason');
for (const p of POINTS) for (const l of linesOf(p.type)) if (!txNodes.has(l)) throw new Error(l + ' is not a node of the en-tx registry');
{ // the 60 lines of LINES-TX2.md are each met by a type
  const want = new Set([...fs.readFileSync('C:/Users/rkgen/lcs-stage-d/stage-f/curr-en/tx-c2/LINES-TX2.md', 'utf8').matchAll(/\*\*(SS\.[K0-9]\.\d+\.[A-Z])\*\*/g)].map((m) => m[1]));
  const got = new Set(TYPES.flatMap((t) => linesOf(t.id)));
  const miss = [...want].filter((x) => !got.has(x)), extra = [...got].filter((x) => !want.has(x));
  if (want.size !== 60 || miss.length || extra.length) throw new Error('lines: ' + want.size + ' wanted, missing ' + miss.join(' ') + ', extra ' + extra.join(' '));
}
const typeDir = (t) => `scripts/worksheet-gen/types/${t[0] === 'K' ? 'k' : 'g' + t[1]}`;
for (const t of POINTS.map((p) => p.type).concat(Object.keys(JOIN))) if (!fs.readdirSync(file(typeDir(t))).some((x) => x.startsWith(t + '-'))) throw new Error('no type file ' + t);
if (new Set(POINTS.map((p) => p.tp)).size !== POINTS.length || new Set(POINTS.map((p) => p.type).concat(Object.keys(JOIN))).size !== POINTS.length + Object.keys(JOIN).length) throw new Error('a point or a type twice');
if (POINTS.length + Object.keys(JOIN).length !== TYPES.length) throw new Error(POINTS.length + Object.keys(JOIN).length + ' types placed; the table has ' + TYPES.length);
for (const [t, tp] of Object.entries(JOIN)) { const p = allPts.find((x) => x.id === tp); if (!p) throw new Error('no point ' + tp + ' to join'); if (p.grade !== (t[0] === 'K' ? 'K' : t[1])) throw new Error(t + ' joins ' + tp + ' of another grade'); if (p.subject !== 'social') throw new Error(tp + ' is not social'); if (!EXISTING_ROWS[tp]) throw new Error('no new row for ' + tp); }
for (const p of POINTS) if (p.grade !== (p.type[0] === 'K' ? 'K' : p.type[1])) throw new Error(p.tp + ' is not of the grade of ' + p.type);
for (const p of POINTS) if (!/TEKS SS\./.test(p.why)) throw new Error(p.tp + ': the why names no TEKS line');
{
  const f = 'frontend/content/teaching-graph/extra-points.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {
    if (j.points.some((x) => x.tp === p.tp) || allPts.some((x) => x.id === p.tp)) throw new Error(p.tp + ' exists: this script ran before');
    j.points.push({ tp: p.tp, grade: p.grade, strand: SS, code: p.codes.length ? p.codes.join(' / ') : 'TEKS ' + linesOf(p.type).join(' / '), skill: p.skill });
  }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/teaching-graph/type-additions.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) { if (j.types[p.type]) throw new Error(p.type + ' is listed already'); j.types[p.type] = p.tp; }
  for (const [t, tp] of Object.entries(JOIN)) { if (j.types[t]) throw new Error(t + ' is listed already'); j.types[t] = tp; }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/curricula/en/crosswalk-overrides.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {
    if (j.points[p.tp]) throw new Error('en override ' + p.tp + ' exists');
    j.points[p.tp] = p.codes.length ? { rows: p.codes.map((id) => ({ id, rel: 'teaches' })), why: p.why, review: REVIEW } : { none: p.none, why: p.why, review: REVIEW };
  }
  for (const [tp, x] of Object.entries(EXISTING_ROWS)) {
    for (const c of x.add) if (!enNodes.has(c)) throw new Error(c + ' is not a node');
    if (j.points[tp]) throw new Error('en override ' + tp + ' exists');
    j.points[tp] = { rows: x.add.map((id) => ({ id, rel: 'teaches' })), why: x.why, review: REVIEW };
  }
  out.push([f, jsonLike(raw, j)]);
}
{ // Texas: a `teaches` row from each point to its TEKS line(s) (the merge rule of apply-teach-tx.js)
  const f = 'frontend/content/curricula/en-tx/crosswalk-authored.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {
    if (j.points[p.tp]) throw new Error('en-tx: ' + p.tp + ' is authored already');
    j.points[p.tp] = { rows: linesOf(p.type).map((id) => ({ id, rel: 'teaches' })), why: p.why, review: REVIEW };
  }
  for (const [tp, x] of Object.entries(EXISTING_ROWS)) {
    const q = j.points[tp]; if (!q || !q.rows) throw new Error('en-tx: ' + tp + ' has no rows');
    for (const id of x.txHas) if (!q.rows.some((r) => r.id === id && r.rel === 'teaches')) throw new Error('en-tx: ' + tp + ' does not teach ' + id);
  }
  out.push([f, jsonLike(raw, j)]);
}
for (const loc of fs.readdirSync(file('frontend/content/curricula')).filter((d) => d !== 'en-tx' && fs.existsSync(file(`frontend/content/curricula/${d}/crosswalk-authored.json`)))) {
  const f = `frontend/content/curricula/${loc}/crosswalk-authored.json`, raw = read(f), j = JSON.parse(raw);
  const holder = j.points || j;
  for (const p of POINTS) {
    if (holder[p.tp]) throw new Error(loc + ': ' + p.tp + ' is authored already');
    holder[p.tp] = { none: 'not yet read against this curriculum', why: 'The point was added on 2026-12-15 for a new English-only page (Texas social studies batch TX2); read it against this curriculum when its language gets the page.' };
  }
  out.push([f, jsonLike(raw, j)]);
}
{ // the teaching order of social studies: the existing points in the order they had, each new point right after the one it builds on
  const f = 'frontend/content/teaching-graph/order.json', raw = read(f), j = JSON.parse(raw);
  if (j.subjects.social) throw new Error('order.json lists social already: this script ran before, or someone authored it (insert the new points by hand)');
  const social = {};
  const grades = [...new Set(allPts.filter((p) => p.subject === 'social').map((p) => p.grade))];
  for (const g of ['P', 'K', '1', '2', '3'].filter((x) => grades.includes(x))) {
    const list = allPts.filter((p) => p.subject === 'social' && p.grade === g).sort((a, b) => a.order - b.order).map((p) => p.id);
    let pending = POINTS.filter((p) => p.grade === g);
    while (pending.length) {
      const next = pending.filter((p) => list.includes(p.after));
      if (!next.length) throw new Error('order: ' + pending.map((p) => p.tp + ' after ' + p.after).join(', ') + ' cannot be placed (no such point of grade ' + g + ')');
      for (const p of next) list.splice(list.indexOf(p.after) + 1, 0, p.tp);
      pending = pending.filter((p) => !next.includes(p));
    }
    social[g] = list;
  }
  j.subjects.social = social;
  out.push([f, jsonLike(raw, j)]);
}
// ---- then everything is written
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log('added ' + POINTS.length + ' teaching points (' + POINTS.filter((p) => !p.codes.length).length + ' with no C3 standard), ' + Object.keys(JOIN).length + ' type joined (' + Object.entries(JOIN).map(([t, p]) => t + ' -> ' + p).join(', ') + '); Texas rows for ' + POINTS.length + ' points; files: ' + out.length);
