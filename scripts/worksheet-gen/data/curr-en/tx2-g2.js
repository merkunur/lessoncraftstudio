/**
 * tx2-g2.js — the Grade 2 bank of the English Texas batch TX2 (social studies; types/_shared/curr-en-tx2.js;
 * 2026-12-15). Forms as in tx2-k.js and tx2-g1.js; timelines { title, events: [[year, 'label|second line']] }; grid
 * maps; usmap / globe marks; vote polls; budget names and things. American English.
 */
'use strict';
const { PLEDGE_US, PLEDGE_TX, PLEDGE_NOTE } = require('./tx2-common.js');

const ROUTE_KEY = [
  { sym: '<line x1="3" y1="7" x2="31" y2="7" stroke="#E4574B" stroke-width="4" stroke-dasharray="7 5" stroke-linecap="round"/>', t: 'route' },
  { sym: '<circle cx="17" cy="7" r="6" fill="#E4574B" stroke="#3A3026" stroke-width="1.4"/>', t: 'start' },
  { sym: '<path d="M8,1 L28,7 L8,13 Z" fill="#E4574B" stroke="#3A3026" stroke-width="1.4"/>', t: 'end' },
  { sym: '<rect x="1" y="1" width="32" height="12" fill="#D3D6DA" stroke="#3A3026" stroke-width="1"/>', t: 'street' },
];

module.exports = {
  /* ---------------------------------------------------------------- G2-820 why we celebrate (SS.2.1.A) */
  'G2-820': {
    lines: 'SS.2.1.A: explain the significance of various community, state, and national celebrations such as Veterans Day, Memorial Day, Independence Day, and Thanksgiving.',
    teach: 'Each celebration remembers something important. Veterans Day (November 11) thanks everyone who served in the armed forces. Memorial Day (the last Monday in May) remembers those who died serving our country. Independence Day (July 4) celebrates the Declaration of Independence of 1776. Labor Day (the first Monday in September) honors working people. Thanksgiving (the fourth Thursday in November) is a day to give thanks. Texas Independence Day (March 2) remembers the Texas Declaration of Independence of 1836, and Juneteenth (June 19) remembers the day in 1865 when the news reached Galveston that all enslaved people in Texas were free. Ask which celebrations our own community has (a fair, a rodeo, a festival) and why.',
    note: 'Juneteenth remembers the end of slavery in Texas: tell it as a day of freedom, with care, since some children’s ancestors were enslaved. Memorial Day and Veterans Day are often mixed up: Memorial Day remembers those who died in service; Veterans Day thanks all who served.',
    sensitive: true,
    learn: { title: 'Why we celebrate', lines: ['Veterans Day thanks everyone who served in our armed forces. Memorial Day remembers those who died serving our country.', 'Independence Day is our country’s birthday. Labor Day (September) honors working people. Thanksgiving is a day to give thanks.', 'Texans also celebrate Texas Independence Day (March 2) and Juneteenth (June 19), the day in 1865 when enslaved people in Texas learned they were free.'], pic: 'art:us-flag' },
    match: { lead: 'Why do we celebrate each day? Check.', items: [
      ['Veterans Day', 'to thank everyone who served in the armed forces'],
      ['Memorial Day', 'to remember the people who died serving our country'],
      ['Independence Day', 'to celebrate the day in 1776 when America declared its freedom'],
      ['Thanksgiving', 'to give thanks for what we have'],
      ['Texas Independence Day', 'to remember the day in 1836 when Texas declared its independence'],
      ['Juneteenth', 'to remember the day in 1865 when enslaved people in Texas learned they were free'],
      ['Labor Day', 'to honor working people and what they do'],
    ] },
    choose: { lead: 'Read each question. Check the best answer.', items: [
      ['Families watch fireworks and parades on our country’s birthday. Which day is it?', 'Independence Day', 'Thanksgiving', 'Labor Day'],
      ['People place flags on the graves of soldiers who died serving our country. Which day is it?', 'Memorial Day', 'Thanksgiving', 'Labor Day'],
      ['Children write thank-you cards to people who served in the Army, Navy, Air Force or Marines. Which day is it?', 'Veterans Day', 'Labor Day', 'Texas Independence Day'],
      ['Families share a big meal and say what they are thankful for. Which day is it?', 'Thanksgiving', 'Veterans Day', 'Texas Independence Day'],
      ['Texans remember the day in 1836 when Texas declared its independence. Which day is it?', 'Texas Independence Day', 'Juneteenth', 'Thanksgiving'],
      ['People in Galveston celebrate the news of freedom that came in 1865. Which day is it?', 'Juneteenth', 'Thanksgiving', 'Labor Day'],
      ['Why is Memorial Day important?', 'We remember people who gave their lives for our country.', 'It is the first day of summer vacation for all the schools.', 'It is our country’s birthday.'],
      ['Why do we celebrate Independence Day?', 'In 1776, America declared its freedom from Great Britain.', 'It is the day of the first Thanksgiving meal.', 'It is the day Texas became a state.'],
    ] },
    write: { frames: [
      { prompt: 'Pick one celebration. Why is it important to our state or our country?', rows: 3, accept: 'a true reason for the celebration chosen (thanking veterans, remembering the fallen, the country’s or Texas’s independence, freedom on Juneteenth, giving thanks)' },
      { prompt: 'What celebration does our community have? Why is it important to the people here?', rows: 3, accept: 'any celebration of the community (a fair, a rodeo, a parade, a festival) and a reason it matters to the people' },
    ] },
    plan: { 1: ['learn', 'match:3'], 2: ['learn', 'choose:3'], 3: ['choose:3', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-821 landmarks (SS.2.1.B) */
  'G2-821': {
    lines: 'SS.2.1.B: identify and explain the significance of various community, state, and national landmarks such as monuments and government buildings.',
    teach: 'A landmark is a place people know that is important to them. Monuments honor people or remember events (the Lincoln Memorial, the Washington Monument, the San Jacinto Monument). Government buildings are where leaders work and laws are made (our city hall, the Texas State Capitol in Austin, the U.S. Capitol and the White House in Washington, D.C.). Ask which landmarks stand in our own community.',
    learn: { title: 'Landmarks', lines: ['A landmark is a place that is important to people. Monuments are built to honor people or remember events, like the Lincoln Memorial.', 'Government buildings are where leaders work, like the Texas State Capitol in Austin and the White House in Washington, D.C.'], pic: 'art:lincoln-memorial' },
    match: { lead: 'What is each landmark? Check.', items: [
      ['the Statue of Liberty', 'a gift from France that welcomes people to a free land', '4th of July/liberty'],
      ['the Liberty Bell', 'a bell in Philadelphia that is a symbol of freedom', 'art:liberty-bell'],
      ['the Lincoln Memorial', 'a monument that honors President Abraham Lincoln', 'art:lincoln-memorial'],
      ['the Texas State Capitol', 'the building in Austin where Texas lawmakers meet'],
      ['the White House', 'the home and office of the president'],
      ['the U.S. Capitol', 'the building in Washington, D.C., where Congress makes laws'],
      ['the Alamo', 'a mission in San Antonio where Texans fought for independence in 1836', null, ['a tall monument near Houston where Texas won its independence']],
      ['the San Jacinto Monument', 'a tall monument near Houston where Texas won its independence', null, ['a mission in San Antonio where Texans fought for independence in 1836']],
    ] },
    sort: { cols: ['a monument', 'a government building'], lead: 'Is it a monument or a government building? Circle.', cards: [
      ['the Lincoln Memorial', 0], ['the Washington Monument', 0], ['the San Jacinto Monument', 0], ['Mount Rushmore', 0], ['the Martin Luther King, Jr. Memorial', 0], ['the Statue of Liberty', 0],
      ['the Texas State Capitol', 1], ['the White House', 1], ['the U.S. Capitol', 1], ['our city hall', 1], ['our county courthouse', 1], ['the Supreme Court Building', 1],
    ] },
    choose: { lead: 'Read each question. Check the best answer.', items: [
      ['Why do people build monuments?', 'to honor people and remember important events', 'to store food for winter', 'to sell toys'],
      ['Where do the leaders of our city meet?', 'at city hall', 'at the Lincoln Memorial', 'at the Statue of Liberty'],
      ['Where does the governor of Texas work?', 'at the Texas State Capitol in Austin', 'at the Alamo in San Antonio', 'at the White House in Washington, D.C.'],
      ['Which landmark is in San Antonio?', 'the Alamo', 'the Lincoln Memorial', 'the Statue of Liberty'],
      ['Which landmark is in New York Harbor?', 'the Statue of Liberty', 'the Alamo', 'the Texas State Capitol'],
      ['Why is the Texas State Capitol important?', 'Texas leaders meet there to make laws for our state.', 'Texas soldiers fought a battle there in 1836.', 'The president of the United States lives there.'],
    ] },
    write: { frames: [
      { prompt: 'Name a landmark in our community or in Texas. Why is it important?', rows: 3, accept: 'any true landmark of the community or Texas and a reason it matters' },
      { prompt: 'If you could build a monument in our town, whom or what would it honor? Why?', rows: 3, accept: 'any person, group or event worth honoring and a reason' },
    ] },
    plan: { 1: ['learn', 'match:4'], 2: ['learn', 'sort:4', 'choose:2'], 3: ['choose:3', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-822 public officials (SS.2.9.A, SS.2.9.C) */
  'G2-822': {
    lines: 'SS.2.9.A: name current public officials, including mayor, governor, and president. SS.2.9.C: identify ways that public officials are selected, including election and appointment to office.',
    teach: 'The mayor leads our city, the governor leads Texas and the president leads the United States; voters elect all three. Some officials are appointed: a leader chooses them. The president chooses the justices of the U.S. Supreme Court (the Senate agrees); the governor chooses the Texas Secretary of State; a city chooses its police chief. Look up the names of today’s mayor, governor and president with the class and write them on the board.',
    note: 'Names change after elections: check the names on the day. In Texas, county sheriffs and most judges are elected.',
    learn: { title: 'Our leaders', lines: ['The mayor leads our city. The governor leads Texas. The president leads the United States.', 'Voters elect the mayor, the governor and the president. Some officials are appointed: a leader chooses them. The president chooses the justices of the U.S. Supreme Court.'], pic: 'art:ballot-box' },
    match: { lead: 'What does each leader or group do? Circle.', items: [
      ['the mayor', 'leads our city'], ['the governor', 'leads Texas'], ['the president', 'leads the country'],
      ['the city council', 'makes city laws'], ['the Texas Legislature', 'makes Texas laws'], ['Congress', 'makes the nation’s laws'],
    ] },
    sort: { cols: ['elected', 'appointed'], lead: 'How does each official get the job? Circle “elected” or “appointed.”', cards: [
      ['the president of the United States', 0], ['the governor of Texas', 0], ['our mayor', 0], ['a member of our city council', 0], ['a member of Congress', 0], ['the county sheriff', 0],
      ['a justice of the U.S. Supreme Court (the president chooses)', 1], ['the Texas Secretary of State (the governor chooses)', 1], ['the city police chief (the city chooses)', 1], ['the city manager (the city council chooses)', 1], ['a member of the president’s cabinet (the president chooses)', 1],
    ] },
    choose: { lead: 'Read each question. Check the best answer.', items: [
      ['How does Texas choose its governor?', 'Voters elect the governor.', 'The president appoints the governor.', 'The mayor picks the governor.'],
      ['How does a justice get on the U.S. Supreme Court?', 'The president chooses, and the Senate agrees.', 'Voters elect the justice.', 'The governor picks the justice.'],
      ['What does “appointed” mean?', 'chosen by a leader', 'chosen by voters', 'chosen by a game'],
      ['What does “elected” mean?', 'chosen by voters', 'chosen by a leader', 'chosen by a coin toss'],
      ['Who leads the state of Texas?', 'the governor', 'the mayor', 'the sheriff'],
      ['Who leads our city?', 'the mayor', 'the governor', 'the president'],
    ] },
    card: { title: 'Our leaders today', look: true, fields: ['The mayor of our city:', 'The governor of Texas:', 'The president of the United States:'], accept: 'the names of today’s officials: look them up on the day (in December 2026, Governor Greg Abbott and President Donald J. Trump; your mayor on the city’s website)' },
    plan: { 1: ['learn', 'match:3', 'card'], 2: ['learn', 'sort:4', 'card'], 3: ['choose:3', 'card'] },
  },

  /* ---------------------------------------------------------------- G2-823 community service (SS.2.10.C) */
  'G2-823': {
    lines: 'SS.2.10.C: identify ways to actively practice good citizenship, including involvement in community service.',
    teach: 'Good citizens follow rules, tell the truth, take care of shared places and help others. Community service is work people do without pay to help others: picking up trash in a park, collecting food for a food bank, making cards for people in a nursing home, planting trees. Plan a small class project together.',
    learn: { title: 'Good citizens help their community', lines: ['Good citizens follow rules, tell the truth and help others.', 'Community service is work people do without pay to help others, like collecting food for a food bank or picking up trash in a park.'], pic: 'At the Supermarket/can' },
    sort: { cols: ['good citizenship', 'not good citizenship'], lead: 'Is it good citizenship? Circle.', cards: [
      ['Pick up trash at the park.', 0], ['Collect canned food for the food bank.', 0], ['Make cards for people in a nursing home.', 0], ['Plant trees at school.', 0], ['Help a new student find the library.', 0], ['Recycle cans and paper.', 0],
      ['Leave trash on the playground.', 1], ['Write on the walls of the library.', 1], ['Break a rule when no one is looking.', 1], ['Take toys from the donation box for yourself.', 1], ['Make fun of a new student.', 1],
    ] },
    order: { what: 'steps', lists: [
      { head: 'How does a class hold a food drive?', steps: ['The class decides to help the food bank.', 'The class makes posters asking for canned food.', 'Families bring cans to school.', 'The class counts and packs the cans.', 'A volunteer takes the boxes to the food bank.'] },
      { head: 'How does a class clean up a park?', steps: ['The class chooses a park that needs help.', 'The teacher asks the city for permission.', 'Everyone brings gloves and trash bags.', 'The class picks up trash and recycles the cans.', 'The class shares photos of the clean park.'] },
    ] },
    write: { frames: [
      { prompt: 'Plan a service project for our school. What will you do? Whom will it help?', rows: 3, accept: 'any project that helps the school without pay and the people it helps' },
      { prompt: 'Plan a service project for our community. What will you do? Whom will it help?', rows: 3, accept: 'any project that helps the community without pay and the people it helps' },
    ] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'order'], 3: ['order', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-824 the two pledges and their meaning (SS.2.11.A) */
  'G2-824': {
    lines: 'SS.2.11.A: recite the Pledge of Allegiance to the United States Flag and the Pledge to the Texas Flag.',
    teach: 'Say the two pledges together, then read them line by line and talk about what each line means: “allegiance” is loyalty; a “Republic” is a country where people choose their leaders; “indivisible” means it cannot be split apart; “liberty” is freedom; “justice” is fairness; “honor” means show respect; “thee” is an old word for “you.”',
    note: PLEDGE_NOTE,
    sensitive: true,
    text: { id: 'pledge-us', title: 'The Pledge of Allegiance', lines: PLEDGE_US, picSize: 40 },
    text2: { id: 'pledge-tx', title: 'The Pledge to the Texas Flag', lines: PLEDGE_TX, picSize: 40 },
    match: { lead: 'What does each word of the pledges mean? Circle.', items: [
      { a: 'allegiance', b: 'loyalty', also: ['a promise'], g: 'pledge-allegiance' }, ['indivisible', 'cannot be split apart'], ['liberty', 'freedom'], ['justice', 'fairness'],
      ['Republic', 'people choose leaders'], ['honor', 'show respect for'], ['thee', 'you'], { a: 'pledge', b: 'a promise', also: ['loyalty'], g: 'pledge-allegiance' },
    ] },
    choose: { lead: 'Read each question. Check the best answer.', items: [
      ['Why do people say the Pledge of Allegiance?', 'to promise to be loyal to the United States', 'to start a game', 'to choose a new leader for the whole school this year'],
      ['Why do Texans say the Pledge to the Texas Flag?', 'to promise to honor Texas and be loyal to it', 'to sing a birthday song to a friend in their class', 'to say goodbye'],
      ['Which words come from the Pledge of Allegiance?', 'with liberty and justice for all', 'one state under God, one and indivisible', 'Honor the Texas flag'],
      ['Which words come from the Pledge to the Texas Flag?', 'one state under God, one and indivisible', 'I pledge allegiance to the Flag of the United States of America', 'with liberty and justice for all'],
      ['What does “one and indivisible” say about Texas?', 'Texas is one state that stays together.', 'Texas has only one city.', 'Texas is the smallest state in the whole country.'],
      ['“Liberty and justice for all” means …', 'freedom and fairness for every person', 'freedom for only some people', 'a prize for every person'],
    ] },
    write: { frames: [
      { prompt: 'What does “with liberty and justice for all” mean? Write it in your own words.', rows: 1, accept: 'the idea of freedom and fairness for every person' },
      { prompt: 'What does “Honor the Texas flag” mean? Write it in your own words.', rows: 1, accept: 'the idea of showing respect for the Texas flag (stand, face it, hand over the heart)' },
    ] },
    plan: { 1: ['text', 'text2', 'choose:2'], 2: ['text', 'text2', 'match:3'], 3: ['text', 'text2', 'choose:1', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-825 patriotic songs (SS.2.11.B) */
  'G2-825': {
    lines: 'SS.2.11.B: sing, recite, or identify selected patriotic songs, including "The Star-Spangled Banner" and "America the Beautiful".',
    teach: 'Sing or say the first verse together. “The Star-Spangled Banner,” our national anthem, was written by Francis Scott Key in 1814, when he saw the American flag still flying over Fort McHenry after a night of battle. “America the Beautiful” was written by Katharine Lee Bates after a trip to the top of Pikes Peak in Colorado; it praises the beauty of the land “from sea to shining sea.” When the national anthem is played, people stand, face the flag and put the right hand over the heart.',
    text: { id: 'star-spangled-banner', title: '“The Star-Spangled Banner” (first verse)', picSize: 40, lines: [
      { t: 'O say can you see, by the dawn’s early light,', pic: null },
      { t: 'What so proudly we hailed at the twilight’s last gleaming,', pic: null },
      { t: 'Whose broad stripes and bright stars through the perilous fight,', pic: 'art:us-flag' },
      { t: 'O’er the ramparts we watched, were so gallantly streaming?', pic: null },
      { t: 'And the rocket’s red glare, the bombs bursting in air,', pic: 'art:fireworks' },
      { t: 'Gave proof through the night that our flag was still there;', pic: null },
      { t: 'O say does that star-spangled banner yet wave', pic: null },
      { t: 'O’er the land of the free and the home of the brave?', pic: '4th of July/eagle' },
    ] },
    text2: { id: 'america-the-beautiful', title: '“America the Beautiful” (first verse)', picSize: 40, lines: [
      { t: 'O beautiful for spacious skies,', pic: null },
      { t: 'For amber waves of grain,', pic: null },
      { t: 'For purple mountain majesties', pic: 'camping/mountain' },
      { t: 'Above the fruited plain!', pic: null },
      { t: 'America! America!', pic: 'art:us-flag' },
      { t: 'God shed His grace on thee,', pic: null },
      { t: 'And crown thy good with brotherhood', pic: null },
      { t: 'From sea to shining sea!', pic: null },
    ] },
    choose: { lead: 'Read each question. Check the best answer.', items: [
      ['In the song, what was “still there” after the night?', 'the flag', 'the ship', 'the moon'],
      ['What did Francis Scott Key see that made him write the song?', 'the flag still flying after a battle in 1814', 'fireworks over a parade on the Fourth of July', 'a new school'],
      ['“By the dawn’s early light” means …', 'by the first light of morning', 'by a lamp at night', 'by the light of a campfire late at night'],
      ['“The land of the free and the home of the brave” is …', 'the United States', 'a ship at sea', 'a city in England'],
      ['What do people do when the national anthem is played?', 'Stand, face the flag and put the right hand over the heart.', 'Keep on talking and laughing with all their friends until it ends.', 'Sit down and eat.'],
      ['Which song is the national anthem of the United States?', '“The Star-Spangled Banner”', '“America the Beautiful”', '“Texas, Our Texas”'],
    ] },
    choose2: { lead: 'Read each question. Check the best answer.', items: [
      ['“Amber waves of grain” are …', 'fields of wheat moving in the wind', 'big waves rolling in the ocean near the beach', 'tall mountains'],
      ['“Purple mountain majesties” are …', 'tall mountains that look purple from far away', 'purple flowers in a garden', 'kings and queens in long purple robes and crowns'],
      ['“From sea to shining sea” means …', 'from the Atlantic Ocean to the Pacific Ocean', 'from Texas to Mexico', 'from one small lake to the next lake in the same town'],
      ['“Spacious skies” are …', 'big, wide skies', 'small, dark clouds', 'rainy days'],
      ['“Brotherhood” means …', 'people treating each other like family', 'a big house where many brothers live together', 'a kind of grain'],
      ['What is the song mostly about?', 'the beauty of America’s land', 'a battle in 1814', 'a trip to the moon'],
    ] },
    match: { lead: 'Who or what is it? Check.', items: [
      ['“The Star-Spangled Banner”', 'the national anthem of the United States'],
      ['“America the Beautiful”', 'a song about the beauty of the land, from sea to sea'],
      ['Francis Scott Key', 'wrote “The Star-Spangled Banner” in 1814'],
      ['Katharine Lee Bates', 'wrote “America the Beautiful” after a trip to Pikes Peak'],
      ['“Texas, Our Texas”', 'the state song of Texas'],
    ] },
    plan: { 1: ['text2', 'choose2:3'], 2: ['text', 'choose:3'], 3: ['match:3', 'choose:2'] },
  },

  /* ---------------------------------------------------------------- G2-826 a class vote (SS.2.11.C) */
  'G2-826': {
    lines: 'SS.2.11.C: use voting as a method for group decision making.',
    teach: 'Hold a real class vote first: each child votes once, the votes are counted in tally marks, and the choice with the most votes wins. Then read the tally on the page. Talk about why voting is fair: everyone has a say, each vote counts the same, and the group accepts the result. Most votes wins. More than half is called a majority; a choice can win with the most votes without a majority.',
    vote: { polls: [
      { q: 'Which book should our class read next?', choices: ['dinosaurs', 'outer space', 'ocean animals'] },
      { q: 'Where should our class go on a field trip?', choices: ['the zoo', 'the science museum', 'the farm'] },
      { q: 'What should our class plant in the school garden?', choices: ['tomatoes', 'sunflowers', 'carrots'] },
    ], asks: { 1: ['most', 'fewest', 'count'], 2: ['most', 'more', 'total'], 3: ['most', 'more', 'total', 'half'] } },
    choose: { lead: 'Read each question. Check the best answer.', items: [
      ['Why does each child get only one vote?', 'so the vote is fair to everyone', 'so the vote takes a very long time to finish', 'so the teacher can choose'],
      ['How does a class know which choice wins?', 'The choice with the most votes wins.', 'The choice with the fewest votes wins.', 'The loudest child picks.'],
      ['What should you do if your choice does not win?', 'Accept the result and join in.', 'Refuse to join in.', 'Ask to vote again and again until you win.'],
      ['Why might a class vote on secret paper ballots?', 'so each child can choose freely', 'so the votes get lost', 'so that nobody is able to count the votes'],
      ['Who votes to choose the president of the United States?', 'citizens 18 years old and older', 'only children', 'only the president'],
    ] },
    write: { frames: [
      { prompt: 'Why is voting a fair way for a group to decide? Write two reasons.', rows: 3, accept: 'reasons such as: everyone has a say, each vote counts the same, the most votes win, the group accepts the result' },
      { prompt: 'What should our class vote on next? Write the question and three choices.', rows: 3, accept: 'any fair class question with three choices' },
    ] },
    plan: { 1: ['vote'], 2: ['vote', 'choose:2'], 3: ['vote', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-827 symbols of freedom, individualism, inventiveness (SS.2.11.E) */
  'G2-827': {
    lines: 'SS.2.11.E: identify how selected symbols, customs, and celebrations reflect an American love of individualism, inventiveness, and freedom.',
    teach: 'Three ideas Americans love: freedom (being free to speak, worship, vote and choose), individualism (each person can be themselves and follow their own dreams) and inventiveness (making new things and finding new ways). Many symbols, customs and celebrations show these ideas: the Statue of Liberty and the Liberty Bell stand for freedom; voting in private shows each person’s own choice; Space Center Houston shows a Saturn V rocket like the ones that took astronauts to the Moon.',
    learn: { title: 'What our symbols show', lines: ['Freedom: people are free to speak, worship, vote and choose.', 'Individualism: each person can be themselves and follow their own dreams.', 'Inventiveness: people make new things and find new ways to do them.'], pic: '4th of July/liberty' },
    match: { lead: 'What is each symbol or custom? Check.', items: [
      ['the bald eagle', 'a strong bird that stands for our free country', '4th of July/eagle'],
      ['the Statue of Liberty', 'a statue that welcomes people to a free land', '4th of July/liberty'],
      ['the Liberty Bell', 'a bell that is a symbol of freedom', 'art:liberty-bell'],
      ['the flag of the United States', '50 stars for the states and 13 stripes for the first colonies', 'art:us-flag'],
      ['Uncle Sam', 'a man in a starry hat who stands for the United States', '4th of July/uncle_sam'],
      ['fireworks on the Fourth of July', 'a celebration of our country’s birthday', 'art:fireworks'],
    ] },
    choose: { lead: 'Read each one. Circle the better answer.', items: [
      ['The Statue of Liberty holds up a torch to welcome people to a free country. Which idea does it show?', 'freedom', 'inventiveness'],
      ['The Liberty Bell says, “Proclaim liberty throughout all the land.” Which idea does it show?', 'freedom', 'inventiveness'],
      ['Space Center Houston shows a Saturn V rocket like the ones that took astronauts to the Moon. Which idea does it show?', 'inventiveness', 'freedom'],
      ['A museum shows the first airplane of the Wright brothers. Which idea does it show?', 'inventiveness', 'individualism'],
      ['At a science fair, each child shows a new invention. Which idea does it show?', 'inventiveness', 'freedom'],
      ['Each voter chooses in private, on his or her own. Which idea does it show?', 'individualism', 'inventiveness'],
      ['An American can choose any job and follow his or her own dream. Which idea does it show?', 'individualism', 'inventiveness'],
      ['On the Fourth of July, we celebrate the day America declared its independence. Which idea does it show?', 'freedom', 'inventiveness'],
    ] },
    write: { frames: [
      { prompt: 'Pick a symbol, a custom or a celebration. Which idea does it show: freedom, individualism or inventiveness? Why?', rows: 3, accept: 'any American symbol, custom or celebration with an idea it fits and a reason' },
      { prompt: 'Invent a new symbol for our class. Which idea does it show: freedom, individualism or inventiveness? Why?', rows: 3, accept: 'any symbol the child invents, one of the three ideas and a reason' },
    ] },
    plan: { 1: ['learn', 'match:3'], 2: ['learn', 'choose:4'], 3: ['learn', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-828 Marshall, Rangel, Roosevelt (SS.2.2.A) */
  'G2-828': {
    lines: 'SS.2.2.A: identify contributions of historical figures, including Thurgood Marshall, Irma Rangel, and Theodore Roosevelt, who have influenced the state and nation.',
    teach: 'Thurgood Marshall (1908-1993), a lawyer, fought unfair laws that kept Black and white students apart: he helped Heman Sweatt win the right to study at the University of Texas law school (1950), won Brown v. Board of Education (1954) and became the first African American justice of the U.S. Supreme Court (1967). Irma Rangel (1931-2003), born in Kingsville, was a teacher and a lawyer and in 1976 became the first Mexican American woman elected to the Texas House of Representatives; she wrote the law that lets the top students of every Texas high school go to a state university. Theodore Roosevelt (1858-1919), the 26th president, trained the Rough Riders in San Antonio (1898) and protected about 230 million acres of public land as forests, parks and wildlife refuges.',
    note: 'Marshall’s story is about segregation: say plainly that those laws were unfair and are gone, and that children of every background learn together today.',
    sensitive: true,
    learn: { title: 'Three people who changed Texas and the nation', lines: ['Thurgood Marshall fought unfair laws that kept students apart. He became the first African American justice of the U.S. Supreme Court.', 'Irma Rangel was the first Mexican American woman elected to the Texas House. She helped more Texas students go to college.', 'Theodore Roosevelt protected land for everyone as national forests and parks.'], pic: null },
    match: { lead: 'What did each person do? Check.', extra: ['was the first president of the United States', 'led the Texas army at the Battle of San Jacinto'], items: [
      ['Thurgood Marshall', 'became the first African American justice of the U.S. Supreme Court'],
      ['Irma Rangel', 'was the first Mexican American woman elected to the Texas House'],
      ['Theodore Roosevelt', 'protected millions of acres of land as forests and parks'],
    ] },
    story: { lead: 'Read the story. Check the best answer.', texts: [
      { title: 'Thurgood Marshall', sents: ['Thurgood Marshall was born in Baltimore, Maryland, in 1908.', 'Long ago, unfair laws kept Black and white students in separate schools.', 'Marshall became a lawyer and worked to change those laws.', 'In 1950, he helped Heman Sweatt win the right to study at the University of Texas law school.', 'In 1954, he won a case called Brown v. Board of Education, and the Supreme Court said separate schools were unfair.', 'In 1967, he became the first African American justice of the U.S. Supreme Court.'], qs: [
        ['What did Marshall work to change?', 'unfair laws that kept students apart', 'the rules of baseball and football games', 'the names of cities'],
        ['How did Marshall help Texas?', 'He helped a Black student enter the University of Texas law school.', 'He built the Texas State Capitol.', 'He was elected the governor of Texas and lived in Austin for many years.'],
        ['What job did Marshall have from 1967?', 'justice of the U.S. Supreme Court', 'the first president of the United States', 'mayor of Baltimore'],
        ['Which word best describes Marshall’s work?', 'fairness', 'farming', 'sports'],
      ] },
      { title: 'Irma Rangel', sents: ['Irma Rangel was born in Kingsville, Texas, in 1931.', 'She was a teacher and then a lawyer.', 'In 1976, she became the first Mexican American woman elected to the Texas House of Representatives.', 'She worked so that more Texas students could go to college.', 'She wrote a law that lets the top students of every Texas high school go to a state university.', 'A college of pharmacy in Kingsville is named for her.'], qs: [
        ['What was special about Irma Rangel’s election in 1976?', 'She was the first Mexican American woman elected to the Texas House.', 'She was the first president of the Republic of Texas and its army leader.', 'She was the first astronaut from Texas.'],
        ['What did Rangel work for?', 'more chances for Texas students to go to college', 'more roads for cars', 'bigger sports stadiums in every Texas city and town'],
        ['Which jobs did Rangel have?', 'teacher, lawyer and lawmaker', 'astronaut, doctor, pilot and farmer', 'baker, chef and coach'],
        ['Where was Rangel born?', 'Kingsville, Texas', 'Baltimore, Maryland', 'New York City'],
      ] },
      { title: 'Theodore Roosevelt', sents: ['Theodore Roosevelt was the 26th president of the United States.', 'He loved nature and spent time on ranches in the West.', 'Before he was president, he trained a group of soldiers called the Rough Riders in San Antonio, Texas.', 'As president, he protected about 230 million acres of land for the public.', 'He helped create national forests, parks and wildlife refuges.', 'The teddy bear was named after him.'], qs: [
        ['What did Roosevelt do for nature?', 'He protected land as forests and parks for everyone.', 'He cut down the forests to build many new factories and roads.', 'He moved to Texas and became its governor.'],
        ['What did Roosevelt do in San Antonio?', 'He trained the Rough Riders.', 'He built the Alamo.', 'He was the mayor of the city for ten years.'],
        ['Which toy was named after Roosevelt?', 'the teddy bear', 'the yo-yo', 'the kite'],
        ['Why can families visit national forests today?', 'Roosevelt protected the land for the public.', 'The land was sold to factories.', 'Roosevelt built big houses for himself on all the land.'],
      ] },
    ] },
    write: { frames: [
      { prompt: 'How did Thurgood Marshall help Texas and the nation? Write two things.', rows: 3, accept: 'two true contributions: fought unfair segregation laws, helped Heman Sweatt enter the UT law school, won Brown v. Board of Education, first African American Supreme Court justice' },
      { prompt: 'How did Irma Rangel help Texas? Write two things.', rows: 3, accept: 'two true contributions: first Mexican American woman in the Texas House, worked for more students to go to college, wrote the top-students law, a teacher and lawyer' },
      { prompt: 'How did Theodore Roosevelt help the nation? Write two things.', rows: 3, accept: 'two true contributions: protected land as forests, parks and refuges, trained the Rough Riders in San Antonio, was the 26th president' },
    ] },
    plan: { 1: ['learn', 'match:3'], 2: ['story:3'], 3: ['story:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-829 good citizens in history (SS.2.10.B) */
  'G2-829': {
    lines: 'SS.2.10.B: identify historical figures and other individuals who have exemplified good citizenship such as Paul Revere, Abigail Adams, World War II Women Airforce Service Pilots (WASPs), Navajo Code Talkers, and Sojourner Truth.',
    teach: 'Good citizens are brave, honest and fair, and they help their community. Paul Revere rode at night in 1775 to warn that British soldiers were coming. Abigail Adams wrote to her husband John Adams to “remember the ladies” when making new laws. In World War II, the WASPs, women pilots who trained at Avenger Field in Sweetwater, Texas, flew military planes in the United States, and the Navajo Code Talkers sent secret messages for the Marines in the Navajo language. Sojourner Truth freed herself from slavery and spoke out for the freedom and rights of all people. Ask the class who in our community is a good citizen today.',
    note: 'Sojourner Truth’s story includes slavery, and the WASPs’ and Code Talkers’ stories include war: tell them plainly and calmly.',
    sensitive: true,
    learn: { title: 'Good citizens in history', lines: ['Paul Revere rode at night to warn that British soldiers were coming. Abigail Adams asked leaders to make fair laws for women.', 'In World War II, the WASPs, women pilots who trained in Sweetwater, Texas, flew military planes. The Navajo Code Talkers sent secret messages in their own language.', 'Sojourner Truth freed herself from slavery and spoke out for the rights of all people.'], pic: null },
    match: { lead: 'What did each person or group do? Check.', items: [
      ['Paul Revere', 'rode at night in 1775 to warn that British soldiers were coming'],
      ['Abigail Adams', 'asked leaders to “remember the ladies” and make fair laws for women'],
      ['the WASPs', 'were women pilots who flew military planes in World War II'],
      ['the Navajo Code Talkers', 'sent secret messages in the Navajo language in World War II'],
      ['Sojourner Truth', 'freed herself from slavery and spoke out for the rights of all people'],
    ] },
    choose: { lead: 'Read each question. Check the best answer.', items: [
      ['How did Paul Revere show good citizenship?', 'He warned his neighbors of danger.', 'He stayed home and slept through the whole night.', 'He hid from his neighbors.'],
      ['“Remember the ladies,” Abigail Adams wrote. What did she want?', 'fair laws for women', 'more parties', 'a bigger new house in the city'],
      ['Why could the enemy not understand the Navajo Code Talkers’ messages?', 'They used the Navajo language in a secret code.', 'They whispered very quietly.', 'They wrote in invisible ink.'],
      ['Where in Texas did the WASPs learn to fly military planes?', 'Avenger Field in Sweetwater', 'the Alamo in San Antonio', 'the State Capitol in Austin'],
      ['How did Sojourner Truth show good citizenship?', 'She spoke out for the rights of others.', 'She kept quiet about all the unfair laws she saw.', 'She stayed away from people.'],
      ['Which trait did all of these people show?', 'courage to help others', 'wanting to be rich', 'staying out of the way'],
    ] },
    write: { frames: [
      { prompt: 'Pick one person or group from the page. How did they show good citizenship?', rows: 3, accept: 'a true deed of Paul Revere, Abigail Adams, the WASPs, the Navajo Code Talkers or Sojourner Truth and the citizenship it shows (courage, fairness, service)' },
      { prompt: 'Who in our community is a good citizen today? What does that person do?', rows: 3, accept: 'any real person of the community and a true way they help others' },
    ] },
    plan: { 1: ['learn', 'match:3'], 2: ['learn', 'choose:3'], 3: ['choose:3', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-830 technology then and now (SS.2.13.A, SS.2.13.B) */
  'G2-830': {
    lines: 'SS.2.13.A: describe how science and technology have affected communication, transportation, and recreation. SS.2.13.B: explain how science and technology have affected the ways in which people meet basic needs.',
    teach: 'Communication is how people share news (letters, telephones, e-mail, video calls). Transportation is how people and goods move (wagons, trains, cars, airplanes). Recreation is what people do for fun (games, movies, sports). Technology changed all three, and it changed how people meet their needs: the refrigerator keeps food fresh, the tractor helps farmers grow more food, air conditioning keeps homes cool, vaccines keep people healthy.',
    learn: { title: 'Technology changes how we live', lines: ['Communication is how people share news. Transportation is how people and things move. Recreation is what people do for fun.', 'New technology changed all three, and it changed how people meet their needs for food, clothing and shelter.'], pic: 'around the house/telephone' },
    sort: { cols: ['communication', 'transportation', 'recreation'], lead: 'What is it used for? Circle.', cards: [
      ['a telephone', 0, 'around the house/telephone'], ['a letter', 0, 'post office/letter'], ['a video call', 0], ['an e-mail', 0], ['a newspaper', 0],
      ['an airplane', 1, 'vehicles/airplane'], ['a car', 1, 'vehicles/car'], ['a train', 1], ['a school bus', 1], ['a covered wagon', 1],
      ['a video game', 2, 'toys/video_game'], ['a movie theater', 2], ['a playground', 2, 'activities/playground'], ['a basketball game', 2, 'activities/basketball'], ['a board game', 2],
    ] },
    match: { lead: 'How did it help people meet their needs? Check.', items: [
      ['the refrigerator', 'keeps food fresh longer', 'around the house/refrigerator'],
      ['the washing machine', 'cleans clothes with less work', 'around the house/washing_machine'],
      ['the tractor', 'helps farmers grow more food'],
      ['air conditioning', 'keeps homes cool in hot summers'],
      ['a vaccine', 'protects people from sickness'],
      ['the stove', 'cooks food without a wood fire', 'around the house/stove'],
    ] },
    choose: { lead: 'Read each question. Check the best answer.', items: [
      ['Long ago, a letter took weeks to arrive. How do people send messages quickly today?', 'by e-mail or text message', 'by covered wagon', 'by riding a horse across the whole country'],
      ['How did the airplane change travel?', 'People can cross the country in hours instead of weeks.', 'People stopped traveling.', 'Trips across the country became much longer than before.'],
      ['How did electric lights change recreation?', 'People can play ball games and read at night.', 'People must sleep at sunset.', 'Games can be played only at noon, when the sun is high.'],
      ['How did the refrigerator help families meet their need for food?', 'Food stays fresh longer.', 'Food costs nothing.', 'Families never need food.'],
      ['How did the tractor help farmers?', 'Farmers can plant and harvest more food.', 'Farmers stopped growing any food on their farms.', 'Farms got smaller.'],
      ['Before cars, how did most people travel over land?', 'on foot, on horses and in wagons', 'in airplanes', 'in rockets'],
    ] },
    write: { frames: [
      { prompt: 'Pick one invention. How did it change communication, transportation or recreation?', rows: 3, accept: 'any invention and a true change it made to communication, transportation or recreation' },
      { prompt: 'Pick one invention. How did it change the way families meet their needs?', rows: 3, accept: 'any invention and a true change it made to meeting a need (food, clothing, shelter, health)' },
    ] },
    plan: { 1: ['learn', 'sort:6'], 2: ['learn', 'sort:3', 'match:2'], 3: ['choose:3', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-831 past, present, future (SS.2.16.A, SS.2.16.B) */
  'G2-831': {
    lines: 'SS.2.16.A: describe the order of events by using designations of time periods such as historical and present times. SS.2.16.B: apply vocabulary related to chronology, including past, present, and future.',
    teach: 'The past is what already happened; the present is now; the future has not happened yet. Historical times are long ago, before we were born; present times are the times we live in now. Listen for the words: yesterday, long ago, last year (past); today, now, this year (present); tomorrow, next year, someday (future).',
    learn: { title: 'Past, present and future', lines: ['The past is what already happened. The present is now. The future is what has not happened yet.', 'Historical times are long ago, before we were born. Present times are the times we live in now.'], pic: null },
    sort: { cols: ['past', 'present', 'future'], lead: 'When is it? Circle “past,” “present” or “future.”', cards: [
      ['Yesterday I ate pancakes.', 0], ['Long ago, children wrote on slates.', 0], ['In 1836, Texas won its independence.', 0], ['Last summer we went to the beach.', 0],
      ['Today it is sunny.', 1], ['Right now I am reading.', 1], ['This year I am in second grade.', 1], ['Now many families have cell phones.', 1],
      ['Tomorrow we will have art.', 2], ['Next year I will be in third grade.', 2], ['Someday people may live on Mars.', 2], ['Next week we will visit the zoo.', 2],
    ] },
    choose: { lead: 'Read each one. Circle the better answer.', ask: 'Is it historical times or present times?', items: [
      ['Children walk to a one-room schoolhouse and write on slates.', 'historical times', 'present times'],
      ['Pioneers travel west in covered wagons.', 'historical times', 'present times'],
      ['Cowboys drive cattle north on the Chisholm Trail.', 'historical times', 'present times'],
      ['Riders carry letters west on the Pony Express.', 'historical times', 'present times'],
      ['A girl reads a book on a tablet.', 'present times', 'historical times'],
      ['Families talk with grandparents on a video call.', 'present times', 'historical times'],
      ['People send e-mails and text messages.', 'present times', 'historical times'],
      ['Astronauts live on the International Space Station.', 'present times', 'historical times'],
    ] },
    order: { what: 'events', lists: [
      { head: 'How did travel change over time?', steps: ['In 1836, the Texas army marched to San Jacinto.', 'In the 1870s, cowboys drove cattle on the Chisholm Trail.', 'In 1903, the Wright brothers flew the first airplane.', 'In 1969, astronauts landed on the Moon.'] },
      { head: 'How did sending news change over time?', steps: ['In 1775, Paul Revere rode a horse to carry the news.', 'In 1860, the Pony Express carried letters west.', 'In 1876, Alexander Graham Bell invented the telephone.', 'Today, people send messages on cell phones.'] },
    ] },
    write: { frames: [
      { prompt: 'Write about our school: one sentence about the past, one about the present and one about the future.', rows: 3, accept: 'three sentences with the right time words (past: long ago, last year; present: now, today; future: next year, someday)' },
      { prompt: 'Write about yourself: one sentence about the past, one about the present and one about the future.', rows: 3, accept: 'three sentences with the right time words (past: when I was little; present: now; future: when I grow up)' },
    ] },
    plan: { 1: ['learn', 'sort:6'], 2: ['sort:3', 'choose:4'], 3: ['order', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-832 timelines (SS.2.16.C) */
  'G2-832': {
    lines: 'SS.2.16.C: create and interpret timelines for events in the past and present.',
    teach: 'A timeline shows events in the order they happened, from left (earlier) to right (later). Read the years along the line, find each event, and count the years between two events. Then each child makes a timeline of their own life.',
    timeline: { lists: [
      { title: 'A Texas timeline', from: 1830, to: 1980, step: 10, events: [[1836, 'Texas wins|independence'], [1845, 'Texas joins|the United States'], [1865, 'Juneteenth|in Galveston'], [1888, 'The State Capitol|opens in Austin'], [1969, 'Houston guides the|Moon landing']] },
      { title: 'A timeline of travel', from: 1860, to: 1990, step: 10, events: [[1869, 'A railroad crosses|the country'], [1903, 'The first|airplane flight'], [1908, 'The Model T|car goes on sale'], [1969, 'People walk|on the Moon'], [1981, 'The first space|shuttle flight']] },
      { title: 'Sam’s timeline', from: 2018, to: 2026, step: 1, events: [[2018, 'Sam is|born'], [2020, 'Sam’s sister|is born'], [2023, 'Sam starts|kindergarten'], [2025, 'Sam starts|second grade']] },
    ], asks: { 1: ['first', 'year', 'last'], 2: ['year', 'apart', 'first'], 3: ['apart', 'year'] } },
    timeline2: null,
    draw: { frames: [
      { prompt: 'Make a timeline of your life. Draw a line, write three years on it and what happened in each year.', accept: 'a line with three of the child’s own years in order and an event for each' },
      { prompt: 'Make a timeline of our school year. Draw a line, write three months on it and what happened in each month.', accept: 'a line with three months in order and an event of the class for each' },
    ] },
    plan: { 1: ['timeline'], 2: ['timeline2'], 3: ['timeline', 'draw'] },
  },

  /* ---------------------------------------------------------------- G2-833 maps with a key and a route (SS.2.3.B) */
  'G2-833': {
    lines: 'SS.2.3.B: create maps to show places and routes within the home, school, and community.',
    teach: 'A map shows places from above. A map key tells what the symbols mean. A route is the way from one place to another: on this map it is a red dashed line that starts at the dot and ends at the arrow. Read the map together, then each child makes a map of their own with a key and a route.',
    grid: { lead: 'Use the map. Circle the right answer.', cell: 88, places: {
      home: { label: 'home', pic: 'miscellaneous/house' }, school: { label: 'school', pic: 'art:school' }, park: { label: 'park', pic: 'activities/playground' },
      store: { label: 'store', pic: 'At the Supermarket/cart' }, library: { label: 'library', pic: 'classroom/book' }, fire: { label: 'fire station', pic: 'vehicles/fire_truck' },
    }, maps: [
      { title: 'Map of our town', cols: 5, rows: 3, streets: [[1, 0, 1, 4]], key: ROUTE_KEY, places: [['home', 0, 0], ['school', 0, 2], ['store', 0, 4], ['park', 2, 1], ['fire', 2, 3], ['library', 2, 4]], route: [[0, 0], [1, 0], [1, 1], [1, 2], [0, 2]], passes: 'park' },
      { title: 'Map of our town', cols: 5, rows: 3, streets: [[1, 0, 1, 4]], key: ROUTE_KEY, places: [['store', 0, 0], ['school', 0, 2], ['home', 0, 4], ['library', 2, 0], ['fire', 2, 1], ['park', 2, 3]], route: [[0, 4], [1, 4], [1, 3], [1, 2], [0, 2]], passes: 'park' },
      { title: 'Map of our town', cols: 5, rows: 3, streets: [[1, 0, 1, 4]], key: ROUTE_KEY, places: [['library', 0, 1], ['park', 0, 4], ['home', 2, 0], ['school', 2, 3], ['fire', 2, 4]], route: [[2, 0], [1, 0], [1, 1], [1, 2], [1, 3], [2, 3]], passes: 'library' },
    ], asks: { 1: ['start', 'end'], 2: ['start', 'end', 'pass'], 3: ['start', 'pass'] } },
    draw: { frames: [
      { prompt: 'Make a map of your home. Show the route from your bed to the front door. Add a map key.', accept: 'a map of the home seen from above with a route from the bed to the door and a key for its symbols' },
      { prompt: 'Make a map of our school. Show the route from our classroom to the cafeteria. Add a map key.', accept: 'a map of the school seen from above with a route from the classroom to the cafeteria and a key for its symbols' },
    ] },
    plan: { 1: ['grid'], 2: ['grid2'], 3: ['grid', 'draw'] },
  },

  /* ---------------------------------------------------------------- G2-834 Texas, Austin, Washington D.C., Canada, Mexico (SS.2.4.B) */
  'G2-834': {
    lines: 'SS.2.4.B: locate places, including the local community, Texas, the United States, the state capital, the U.S. capital, and the bordering countries of Canada and Mexico on maps and globes.',
    teach: 'On the map: Texas is orange; Austin, the capital of Texas, and Washington, D.C., the capital of the United States, are black dots; Canada borders the United States to the north and Mexico to the south. On the globe: find the United States, Canada and Mexico. Then find our own community on a Texas map with the class.',
    learn: { title: 'Our state and our country', lines: ['Austin is the capital of Texas. Washington, D.C., is the capital of the United States.', 'Canada borders the United States to the north. Mexico borders it to the south.'], pic: 'art:texas-austin' },
    usmap: { lead: 'Look at the map. Circle the letter.', mapW: 340, marks: { 1: ['texas', 'canada', 'mexico'], 2: ['austin', 'dc', 'canada', 'mexico'], 3: ['austin', 'dc', 'canada', 'mexico'] }, asks: { 1: 3, 2: 3, 3: 4 } },
    globe: { lead: 'Look at the globe. Circle the letter.', px: 184, names: { us: 'the United States', canada: 'Canada', mexico: 'Mexico', southamerica: 'South America' }, marks: { 1: ['us', 'canada', 'mexico'], 2: ['us', 'canada', 'mexico'], 3: ['us', 'canada', 'mexico', 'southamerica'] }, asks: { 1: 2, 2: 2, 3: 3 } },
    card: { title: 'Where we live', fields: ['Our community:', 'Our state and its capital:', 'Our country and its capital:'], accept: 'the name of our community; Texas, Austin; the United States of America, Washington, D.C. (the teacher helps with the community’s name)' },
    write: { frames: [
      { prompt: 'Where is our community? Use Texas, the United States and a neighbor country.', rows: 2, accept: 'our community is in Texas, in the United States, which borders Mexico (south) or Canada (north)' },
    ] },
    plan: { 1: ['learn', 'usmap', 'card'], 2: ['usmap', 'globe'], 3: ['usmap', 'globe', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-835 producers and consumers (SS.2.7.A, SS.2.7.B) */
  'G2-835': {
    lines: 'SS.2.7.A: distinguish between producing and consuming. SS.2.7.B: identify ways in which people are both producers and consumers.',
    teach: 'A producer makes goods or provides services; a consumer buys or uses goods and services. Everyone is a consumer, and most grown-ups are producers too: a baker produces bread at work and consumes when she buys shoes.',
    learn: { title: 'Producers and consumers', lines: ['A producer makes goods or gives services. A consumer buys or uses goods and services.', 'Most people are both: a baker produces bread at work, and she is a consumer when she buys shoes.'], pic: 'occupations/baker' },
    sort: { cols: ['producing', 'consuming'], lead: 'Is the person producing or consuming? Circle.', cards: [
      ['A baker bakes cookies to sell.', 0], ['A farmer grows peaches.', 0], ['A dentist cleans a patient’s teeth.', 0], ['Ms. Lee sews dresses for her shop.', 0], ['A carpenter builds a table.', 0], ['Ben sells lemonade he made.', 0],
      ['Mia buys a bag of peaches.', 1], ['Dad gets a haircut.', 1], ['A family eats at a restaurant.', 1], ['Tom buys a toy truck.', 1], ['Grandma rides the city bus.', 1], ['Ana borrows a library book.', 1],
    ] },
    choose: { lead: 'Read each question. Check the best answer.', items: [
      ['Ms. Diaz bakes bread at her bakery. Then she buys flour at the store. What is she?', 'both a producer and a consumer', 'only a producer, never a consumer', 'only a consumer'],
      ['A farmer grows corn. Then he buys a new tractor. When he buys the tractor, what is he?', 'a consumer', 'a producer'],
      ['A bus driver drives riders to work. When she drives the bus, what is she?', 'a producer', 'a consumer'],
      ['The bus driver eats lunch at a café. Now what is she?', 'a consumer', 'a producer'],
      ['Why are most grown-ups both producers and consumers?', 'They work to make goods or give services, and they buy what they need.', 'They only buy things and never work at a job.', 'They only make things and never buy what they need.'],
      ['Our class sells cookies at a bake sale. What is the class?', 'a producer', 'a consumer'],
      ['You buy a book at the book fair. What are you?', 'a consumer', 'a producer'],
    ] },
    write: { frames: [
      { prompt: 'Think of a grown-up you know. How is that person a producer? How is that person a consumer?', rows: 3, accept: 'a job or work that makes goods or gives services, and something the person buys or uses' },
      { prompt: 'How are you a consumer? How could you be a producer?', rows: 3, accept: 'something the child buys or uses, and something the child could make or do for others' },
    ] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:2', 'choose:3'], 3: ['choose:3', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-836 earning, spending, saving (SS.2.6.B) */
  'G2-836': {
    lines: 'SS.2.6.B: explain the choices people can make about earning, spending, and saving money.',
    teach: 'People earn money by working. They choose what to do with it: spend it on needs and wants, or save it for later (for something that costs more, or for an emergency). Every choice to spend means some money is not saved. Solve the money problems together, then talk about the choices.',
    learn: { title: 'Earn, spend, save', lines: ['People earn money by working. They can spend it on things they need or want.', 'They can also save it for later, to buy something that costs more or to be ready when a need comes.'], pic: null },
    sort: { cols: ['earning', 'spending', 'saving'], lead: 'What is the person doing with money? Circle.', cards: [
      ['Dad gets paid for his work.', 0], ['Lily is paid for walking the neighbor’s dog.', 0], ['Sam sells the lemonade he made.', 0], ['Grandma is paid for teaching piano.', 0],
      ['Mom buys groceries.', 1], ['Leo buys a comic book.', 1], ['The family pays the rent.', 1], ['Ana pays for a movie ticket.', 1],
      ['Ben puts $2 in his piggy bank.', 2], ['Mom puts money in the bank for later.', 2], ['Zoe keeps her birthday money for a bike.', 2], ['The family puts money away for a trip.', 2],
    ] },
    budget: { names: ['Ana', 'Ben', 'Lucas', 'Mia', 'Zoe', 'Jamal'], things: ['a soccer ball', 'a book', 'a kite', 'a puzzle'], causes: [], asks: { 1: ['spend'], 2: ['spend', 'weeks'], 3: ['spend', 'weeks', 'spend'] } },
    choose: { lead: 'Read each question. Check the best answer.', items: [
      ['Why do people save money?', 'to buy something that costs more later', 'to throw it away', 'so it can disappear'],
      ['Mia has $5. She can buy a book or a toy, not both. What must she do?', 'choose one', 'buy both', 'pay nothing'],
      ['How do most grown-ups earn money?', 'by working at a job', 'by finding it on the street', 'by asking the bank for it'],
      ['Leo is saving for a bike. He spends all his money on candy. What can he not do now?', 'buy the bike soon', 'eat the candy', 'go to school'],
      ['Jake wants a $20 game. He has $8. What is a good choice?', 'Save until he has $20.', 'Spend his $8 on candy.', 'Take the game without paying.'],
    ] },
    plan: { 1: ['learn', 'sort:6'], 2: ['learn', 'sort:3', 'budget'], 3: ['budget', 'choose:2'] },
  },

  /* ---------------------------------------------------------------- G2-837 from natural resource to product (SS.2.7.C) */
  'G2-837': {
    lines: 'SS.2.7.C: trace the development of a product from a natural resource to a finished product.',
    teach: 'A natural resource is something from nature that people use (cotton, trees, oil, water). Workers change it step by step into a finished product: Texas cotton becomes a T-shirt, wood becomes paper, oil becomes the wax of crayons. Trace each product from the start to the store.',
    learn: { title: 'From resource to product', lines: ['A natural resource is something from nature that people use, like cotton, trees, oil or water.', 'Workers change natural resources into finished products step by step: cotton becomes a T-shirt, and wood becomes paper.'], pic: 'clothing/t-shirt' },
    match: { lead: 'Which product comes from each natural resource? Circle.', items: [
      ['cotton', 'a T-shirt'], ['wood from trees', 'paper'], ['oil', 'crayon wax'], ['milk', 'cheese'], ['wheat', 'bread'], ['sand', 'glass'],
    ] },
    order: { what: 'steps', lists: [
      { head: 'How does cotton become a T-shirt?', steps: ['A farmer grows cotton in a field.', 'A machine called a cotton gin takes out the seeds.', 'A factory spins the cotton into thread and weaves cloth.', 'Workers cut and sew the cloth into T-shirts.', 'A store sells the T-shirts.'] },
      { head: 'How does a tree become paper?', steps: ['Workers cut down trees in a forest.', 'Trucks carry the logs to a paper mill.', 'The mill grinds the wood into a wet mush called pulp.', 'Machines press and dry the pulp into paper.', 'A store sells notebooks made of the paper.'] },
      { head: 'How does oil become crayons?', steps: ['Workers pump oil out of the ground.', 'A refinery turns some of the oil into wax.', 'A crayon factory melts the wax and adds color.', 'Workers pour the colored wax into crayon molds.', 'A store sells boxes of crayons.'] },
    ] },
    write: { frames: [
      { prompt: 'Pick something you use, like a pencil or a juice box. Which natural resource does it come from? Write two steps that make it.', rows: 3, accept: 'a real product, its natural resource (wood, fruit, oil, cotton, sand) and two steps in a sensible order' },
      { prompt: 'Pick a food you eat. Which natural resource does it come from? Write two steps that bring it to you.', rows: 3, accept: 'a real food, the plant or animal it comes from and two steps in a sensible order (grow, harvest, cook, pack, truck, sell)' },
    ] },
    plan: { 1: ['learn', 'match:4'], 2: ['learn', 'order'], 3: ['order', 'write'] },
  },
};
// level 2 of the timeline asks its own questions of the same timelines; level 2 of the town map of the same maps
module.exports['G2-833'].grid2 = module.exports['G2-833'].grid;
module.exports['G2-832'].timeline2 = module.exports['G2-832'].timeline;
