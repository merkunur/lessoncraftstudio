/**
 * tx2-g3.js — the Grade 3 bank of the English Texas batch TX2 (social studies; types/_shared/curr-en-tx2.js;
 * 2026-12-15). Forms as in tx2-k.js, tx2-g1.js and tx2-g2.js; tables { title, names: [A, B], rows: [[topic, a, b]],
 * qs: [[question, words that stand in one cell only]] }; budget plans { cols, rows }. American English.
 */
'use strict';

module.exports = {
  /* ---------------------------------------------------------------- G3-890 people who shaped communities (SS.3.1.B, SS.3.1.C) */
  'G3-890': {
    lines: 'SS.3.1.B: identify individuals, including Pierre-Charles L\'Enfant, Benjamin Banneker, and Benjamin Franklin, who have helped to shape communities. SS.3.1.C: describe how individuals, including Daniel Boone and the Founding Fathers have contributed to the expansion of existing communities or to the creation of new communities.',
    teach: 'Pierre-Charles L’Enfant, a French-born engineer, drew the plan of Washington, D.C. (1791) for President Washington. Benjamin Banneker, a free African American scientist, helped Andrew Ellicott survey the boundary of the new federal district (1791). Benjamin Franklin shaped Philadelphia: a lending library (1731), a volunteer fire company (1736), a hospital and an academy that became a university. Daniel Boone led the cutting of the Wilderness Road through the Cumberland Gap (1775) and helped found Boonesborough, Kentucky. The Founding Fathers created a new nation with the Declaration of Independence and the Constitution. In Texas, Stephen F. Austin led settlers from the United States to Texas in the 1820s.',
    note: 'The land Boone’s settlers entered was home to American Indian nations, among them the Shawnee and the Cherokee, and the settlement brought conflict and loss to them: say so plainly. Several Founding Fathers enslaved people; a lesson that goes further can address this as the district’s curriculum directs.',
    sensitive: true,
    learn: { title: 'People who shaped communities', lines: ['Pierre-Charles L’Enfant drew the plan of Washington, D.C. Benjamin Banneker helped survey its boundary lines.', 'Benjamin Franklin started a library, a fire company and a hospital in Philadelphia.', 'Daniel Boone opened a trail that settlers used to build new towns in Kentucky. The Founding Fathers created a new nation.', 'In Texas, Stephen F. Austin led settlers from the United States to Texas in the 1820s.'], pic: null },
    match: { lead: 'What did each person or group do? Check.', items: [
      ['Pierre-Charles L’Enfant', 'drew the plan of the streets and buildings of Washington, D.C.'],
      ['Benjamin Banneker', 'helped survey and mark the boundary lines of Washington, D.C.'],
      ['Benjamin Franklin', 'started a library and a fire company in Philadelphia'],
      ['Daniel Boone', 'opened the Wilderness Road and helped found Boonesborough'],
      ['the Founding Fathers', 'created a new nation with the Declaration of Independence and the Constitution'],
      ['Stephen F. Austin', 'led settlers from the United States to Texas in the 1820s'],
    ] },
    story: { lead: 'Read the story. Check the best answer.', texts: [
      { title: 'Planning a capital city', sents: ['In 1790, Congress decided to build a new capital city beside the Potomac River.', 'President George Washington asked Pierre-Charles L’Enfant, a French-born engineer, to plan it.', 'L’Enfant drew wide avenues, open squares and places for the Capitol and the President’s House.', 'Benjamin Banneker, a free African American scientist, helped Andrew Ellicott survey the land.', 'They measured and marked the boundary lines of the new district, ten miles on each side.', 'Today the city is called Washington, D.C.'], qs: [
        ['What did L’Enfant do for Washington, D.C.?', 'He drew the plan of its streets and buildings.', 'He was its first mayor.', 'He wrote the Constitution of the United States by himself.'],
        ['What did Benjamin Banneker help do?', 'survey the land and mark the boundary lines', 'paint the President’s House', 'build big ships on the Potomac River for the navy'],
        ['Who asked L’Enfant to plan the city?', 'President George Washington', 'Benjamin Franklin', 'Daniel Boone'],
        ['Why did the new city need a plan?', 'so its streets and buildings would fit together well', 'so no one could live there', 'so the whole city could be picked up and moved somewhere else later'],
      ] },
      { title: 'Benjamin Franklin’s Philadelphia', sents: ['Benjamin Franklin moved to Philadelphia as a young man.', 'In 1731, he helped start a library where members could borrow books.', 'In 1736, he started a volunteer fire company to fight fires.', 'He helped start a hospital and a school that later became a university.', 'As a postmaster, he also made mail delivery faster.', 'His ideas made Philadelphia a better place to live.'], qs: [
        ['How did Franklin help people get books?', 'He helped start a library.', 'He wrote every book in the city.', 'He closed the bookstores.'],
        ['What did Franklin’s fire company do?', 'Volunteers fought fires in the city.', 'It built fireplaces in every house in the city.', 'It sold firewood.'],
        ['How did Franklin shape Philadelphia?', 'He started a library, a fire company and a hospital.', 'He moved the whole city to a new place across the river.', 'He closed its schools.'],
        ['Which words best describe Franklin?', 'inventive and helpful', 'lazy and selfish', 'quiet and shy'],
      ] },
      { title: 'Daniel Boone and the Wilderness Road', sents: ['Daniel Boone was a hunter and explorer.', 'In 1775, he led workers who cut a trail through the Cumberland Gap in the mountains.', 'The trail became the Wilderness Road into Kentucky.', 'Boone helped build a fort and a settlement called Boonesborough.', 'Over the next years, many thousands of settlers traveled the road to start farms and towns.', 'The land was already home to American Indian nations, such as the Shawnee and the Cherokee, and the settlers’ arrival brought conflict.'], qs: [
        ['How did Boone help create new communities?', 'He opened a trail that settlers used to reach Kentucky.', 'He built the first airplane.', 'He drew the plan of the streets and squares of Washington, D.C.'],
        ['What was Boonesborough?', 'a settlement Boone helped build', 'a ship on the ocean', 'the capital city of the state of Texas'],
        ['Who already lived on the land?', 'American Indian nations such as the Shawnee and the Cherokee', 'nobody at all', 'settlers from Texas'],
        ['Through which mountain pass did the trail go?', 'the Cumberland Gap', 'Pikes Peak', 'the Rio Grande'],
      ] },
    ] },
    choose: { lead: 'Read each question. Check the best answer.', items: [
      ['How did the Founding Fathers create a new community?', 'They wrote the Declaration of Independence and the Constitution for a new nation.', 'They built the Wilderness Road.', 'They planned Boonesborough.'],
      ['Which person helped shape Philadelphia?', 'Benjamin Franklin', 'Daniel Boone', 'Stephen F. Austin'],
      ['Which two people helped create Washington, D.C.?', 'L’Enfant and Banneker', 'Franklin and Boone', 'Stephen F. Austin and Daniel Boone'],
      ['How did Stephen F. Austin help create new communities in Texas?', 'He led settlers from the United States to Texas.', 'He drew the plan of Washington, D.C.', 'He started a library and a fire company in Philadelphia.'],
      ['Why did settlers follow Boone’s trail?', 'to start new farms and towns in Kentucky', 'to reach the Pacific Ocean', 'to visit Washington, D.C.'],
    ] },
    write: { frames: [
      { prompt: 'How did L’Enfant and Banneker help create a new community? Write two things.', rows: 3, accept: 'two true things: L’Enfant planned the streets, squares and buildings of Washington, D.C.; Banneker helped survey and mark its boundary' },
      { prompt: 'How did Benjamin Franklin help shape Philadelphia? Write two things.', rows: 3, accept: 'two true things: a lending library, a volunteer fire company, a hospital, a school that became a university, faster mail' },
      { prompt: 'How did Daniel Boone help create new communities? Who already lived on the land?', rows: 3, accept: 'he opened the Wilderness Road and helped found Boonesborough, so settlers built farms and towns in Kentucky; the land was home to American Indian nations such as the Shawnee and the Cherokee' },
    ] },
    plan: { 1: ['learn', 'match:4'], 2: ['story:3'], 3: ['story:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G3-891 cultural celebrations (SS.3.10.A, SS.3.10.B) */
  'G3-891': {
    lines: 'SS.3.10.A: explain the significance of various ethnic and/or cultural celebrations in the local community and other communities. SS.3.10.B: compare ethnic and/or cultural celebrations in the local community with other communities.',
    teach: 'Texas communities hold many cultural celebrations. Diez y Seis de Septiembre (September 16) remembers Mexico’s call for independence in 1810. Cinco de Mayo (May 5) remembers the Mexican army’s victory at the Battle of Puebla in 1862, led by General Ignacio Zaragoza, who was born near Goliad, Texas (it is not Mexico’s independence day). Lunar New Year starts the year of the moon calendar with family dinners, lion dances and red envelopes. Juneteenth (June 19) remembers the day in 1865 when the news of freedom reached Galveston. Wurstfest in New Braunfels celebrates the German settlers who founded the town. Diwali, the festival of lights, and Kwanzaa, a celebration of African American culture, are celebrated in many Texas cities. Compare one of them with a celebration of our own community.',
    note: 'Some celebrations have a religious meaning for some families (Diwali, for example): describe them as the families who celebrate them do, and never ask a child to explain their family’s faith.',
    sensitive: true,
    learn: { title: 'Celebrations in Texas communities', lines: ['Diez y Seis de Septiembre remembers Mexico’s call for independence in 1810. Cinco de Mayo remembers a Mexican victory at the Battle of Puebla in 1862.', 'Lunar New Year starts a new year with family dinners and red envelopes. Juneteenth remembers the news of freedom in Galveston in 1865.', 'Wurstfest in New Braunfels celebrates the German settlers who founded the town.'], pic: null },
    choose: { lead: 'Read each question. Check the best answer.', items: [
      ['Why do people celebrate Diez y Seis de Septiembre?', 'to remember Mexico’s call for independence in 1810', 'to celebrate the new moon', 'to remember the first oil well that was found in Texas'],
      ['What does Cinco de Mayo remember?', 'a Mexican army’s victory at the Battle of Puebla in 1862', 'the day Mexico won its full independence from Spain in 1821', 'the first Thanksgiving'],
      ['Why is Juneteenth important to Texas?', 'It remembers the day in 1865 when enslaved people in Texas learned they were free.', 'It is the day Texas became a state.', 'It celebrates the first oil well.'],
      ['Why do the people of New Braunfels hold Wurstfest?', 'to celebrate the German settlers who founded their town', 'to remember the battle at the Alamo in San Antonio in 1836', 'to start the new school year'],
      ['Why do families give red envelopes at Lunar New Year?', 'to wish good luck for the new year', 'to pay all of the family’s bills for the month', 'to send letters far away'],
      ['Why do communities hold cultural celebrations?', 'to remember their history and share their traditions', 'to forget their families', 'because a law says they must'],
    ] },
    table: { lead: 'Use the table. Circle the celebration.', tables: [
      { title: 'Two celebrations', names: ['Lunar New Year', 'Diez y Seis'], rows: [
        ['When', 'late January or February', 'September 16'],
        ['What it marks', 'the start of a new year on the moon calendar', 'Mexico’s call for independence in 1810'],
        ['Customs', 'red envelopes, lion dances, family dinners', 'parades, mariachi music, the shout of independence'],
        ['Colors', 'red and gold', 'green, white and red'],
      ], qs: [['Which celebration has red envelopes?', 'red envelopes'], ['Which celebration remembers 1810?', '1810'], ['Which celebration has mariachi music?', 'mariachi'], ['Which celebration is on September 16?', 'September 16'], ['Which celebration has lion dances?', 'lion dances'], ['Which celebration uses gold as a color?', 'red and gold']] },
      { title: 'Two celebrations', names: ['Juneteenth', 'Wurstfest'], rows: [
        ['When', 'June 19', 'early November, for ten days'],
        ['What it marks', 'the news of freedom in Galveston in 1865', 'the German settlers of New Braunfels'],
        ['Customs', 'readings of the freedom order, parades, picnics', 'polka music, sausages, dancing'],
        ['Where it began', 'Galveston, Texas', 'New Braunfels, Texas'],
      ], qs: [['Which celebration remembers 1865?', '1865'], ['Which celebration has polka music?', 'polka'], ['Which celebration began in Galveston?', 'Galveston, Texas'], ['Which celebration honors German settlers?', 'German'], ['Which celebration lasts ten days?', 'ten days'], ['Which celebration has readings of the freedom order?', 'freedom order']] },
      { title: 'Two celebrations', names: ['Diwali', 'Kwanzaa'], rows: [
        ['When', 'October or November', 'December 26 to January 1'],
        ['What it marks', 'the victory of light over darkness', 'African American culture and its seven principles'],
        ['Customs', 'oil lamps, rangoli designs, sweets', 'seven candles in a kinara, a feast, gifts'],
        ['Who celebrates', 'many families with roots in India', 'many African American families'],
      ], qs: [['Which celebration lasts from December 26 to January 1?', 'December 26'], ['Which celebration has oil lamps?', 'oil lamps'], ['Which celebration has seven candles?', 'seven candles'], ['Which celebration marks light over darkness?', 'light over darkness'], ['Which celebration has rangoli designs?', 'rangoli'], ['Which celebration has a kinara?', 'kinara']] },
    ] },
    venn: { frames: [
      { prompt: 'Compare a celebration of our community with Lunar New Year or Diez y Seis. Write in the circles.', a: 'our celebration', b: 'the other one', accept: 'true details of a celebration of the child’s community and of the one chosen; “both” holds what they share (food, music, family, remembering history)' },
      { prompt: 'Compare a celebration of our community with Juneteenth or Wurstfest. Write in the circles.', a: 'our celebration', b: 'the other one', accept: 'true details of a celebration of the child’s community and of the one chosen; “both” holds what they share (parades, food, music, remembering history)' },
      { prompt: 'Compare a celebration of our community with Diwali or Kwanzaa. Write in the circles.', a: 'our celebration', b: 'the other one', accept: 'true details of a celebration of the child’s community and of the one chosen; “both” holds what they share (lights or candles, food, family, gifts)' },
    ] },
    plan: { 1: ['learn', 'choose:3'], 2: ['table:4'], 3: ['table:2', 'venn'] },
  },

  /* ---------------------------------------------------------------- G3-892 breakthroughs and inventions (SS.3.13.A, SS.3.13.B) */
  'G3-892': {
    lines: 'SS.3.13.A: identify individuals who have discovered scientific breakthroughs or created or invented new technology such as Jonas Salk, Cyrus McCormick, Bill Gates, Louis Pasteur, and others. SS.3.13.B: describe the impact of scientific breakthroughs and new technology in computers, pasteurization, and medical vaccines on various communities.',
    teach: 'Jonas Salk made the first safe polio vaccine (declared safe in 1955); polio, which once left thousands of children unable to walk each year, has almost disappeared from the United States. Louis Pasteur showed that germs spoil food and drink and that heating kills them; pasteurized milk keeps whole cities safe. Cyrus McCormick built a mechanical reaper (1831) so farmers could harvest far more grain. Bill Gates started Microsoft with Paul Allen (1975) and helped bring computers into homes and schools. Jack Kilby invented the microchip at Texas Instruments in Dallas (1958).',
    learn: { title: 'Breakthroughs that changed communities', lines: ['Jonas Salk made the first safe polio vaccine. Louis Pasteur found that heating kills germs in drinks. Today dairies heat milk this way to keep it safe.', 'Cyrus McCormick built a reaper that harvests grain fast. Bill Gates helped bring computers into homes. Jack Kilby invented the microchip in Dallas.'], pic: null },
    match: { lead: 'What did each person create or discover? Check.', items: [
      ['Jonas Salk', 'the first safe vaccine against polio'],
      ['Louis Pasteur', 'a way to kill germs in drinks by heating them'],
      ['Cyrus McCormick', 'a machine that harvests grain quickly'],
      { a: 'Bill Gates', b: 'Microsoft, a company that helped bring computers into homes', always: true },
      ['Jack Kilby', 'the microchip, invented in Dallas, Texas'],
      ['Alexander Graham Bell', 'the telephone'],
      ['George Washington Carver', 'hundreds of new uses for peanuts'],
    ] },
    sort: { cols: ['computers', 'pasteurization', 'vaccines'], lead: 'Which breakthrough made this possible? Circle.', cards: [
      ['Students do research online.', 0], ['Doctors keep patient records on screens.', 0], ['Families video-call relatives far away.', 0], ['Stores order goods in seconds.', 0],
      ['Milk stays safe to drink longer.', 1], ['Fewer children get sick from drinking milk.', 1], ['Dairies can sell safe milk to whole cities.', 1], ['Juice can travel safely to faraway stores.', 1],
      ['Polio almost disappeared in the United States.', 2], ['Children get shots before starting school.', 2], ['Far fewer people catch measles.', 2], ['A disease stops spreading through a town.', 2],
    ] },
    choose: { lead: 'Read each question. Check the best answer.', items: [
      ['How did the polio vaccine change communities?', 'Far fewer children got sick or lost the use of their legs.', 'Everyone got polio.', 'Every school in the country had to close its doors forever.'],
      ['Why do dairies heat milk?', 'to kill germs and keep milk safe', 'to make the milk taste sweet like candy', 'to turn milk into cheese'],
      ['How did McCormick’s reaper change farming?', 'Farmers could harvest much more grain with fewer workers.', 'Farmers stopped growing grain and planted only flowers instead.', 'Grain became harder to cut.'],
      ['How did computers change the way people work?', 'People can share information quickly around the world.', 'People stopped working.', 'Letters became faster than e-mail.'],
      ['What did Jack Kilby invent in Dallas?', 'the microchip', 'the telephone', 'the polio vaccine'],
      ['Why do communities hold vaccine days at clinics?', 'to keep diseases from spreading', 'to sell medicine', 'to close the schools'],
    ] },
    write: { frames: [
      { prompt: 'Pick one breakthrough: computers, pasteurization or vaccines. How did it change communities? Write two ways.', rows: 3, accept: 'two true changes the breakthrough chosen made (computers: information, work, school, contact; pasteurization: safe milk, less sickness; vaccines: polio and measles nearly gone, healthier towns)' },
      { prompt: 'Pick one inventor or scientist. What did that person create, and why does it matter today?', rows: 3, accept: 'a true invention or discovery of the person chosen and a reason it matters now' },
    ] },
    plan: { 1: ['learn', 'match:4'], 2: ['learn', 'sort:6'], 3: ['choose:3', 'write'] },
  },

  /* ---------------------------------------------------------------- G3-893 year, decade, century (SS.3.15.C) */
  'G3-893': {
    lines: 'SS.3.15.C: apply the terms year, decade, and century to describe historical times.',
    teach: 'A decade is 10 years; a century is 100 years. The years 1840 to 1849 are “the 1840s” (a decade); the years 1800 to 1899 are “the 1800s,” also called the nineteenth century. Find each event on the timeline, then name its year, its decade and its century, and count the years between two events.',
    note: 'On this page “the 1900s” always means the century, 1900-1999: a decade question never asks about an event of 1900-1909.',
    timeline: { lists: [
      { title: 'Texas through time', from: 1700, to: 2000, step: 50, events: [[1718, 'San Antonio|is founded'], [1836, 'Texas wins|independence'], [1845, 'Texas becomes|a state'], [1901, 'Oil gushes at|Spindletop'], [1969, 'Houston guides the|Moon landing']] },
      { title: 'Inventions through time', from: 1820, to: 2000, step: 20, events: [[1831, 'McCormick’s|reaper'], [1876, 'Bell’s|telephone'], [1903, 'The first|airplane flight'], [1955, 'The polio vaccine|is declared safe'], [1975, 'Microsoft|is started']] },
      { title: 'Our country through time', from: 1760, to: 2000, step: 20, events: [[1776, 'Declaration of|Independence'], [1787, 'The Constitution|is signed'], [1865, 'The Civil War|ends'], [1920, 'Women win the|right to vote'], [1969, 'People walk|on the Moon']] },
    ], asks: { 1: ['year', 'first', 'decade'], 2: ['decade', 'century', 'year'], 3: ['apart', 'century', 'decade'] } },
    timeline2: null,
    choose: { lead: 'Read each question. Check the best answer.', items: [
      ['How many years are in a decade?', '10', '100', '1'],
      ['How many years are in a century?', '100', '10', '1,000'],
      ['Which years are in the 1840s?', '1840 to 1849', '1800 to 1899', '1804 to 1848'],
      ['How many decades are in a century?', '10', '100', '5'],
      ['The first State Fair of Texas opened in 1886. In which century was that?', 'the 1800s', 'the 1900s', 'the 1700s'],
      ['A grandparent was born in 1962. In which decade was that?', 'the 1960s', 'the 1950s', 'the 1970s'],
    ] },
    plan: { 1: ['timeline'], 2: ['timeline', 'choose:2'], 3: ['timeline2', 'choose:2'] },
  },

  /* ---------------------------------------------------------------- G3-894 earning, spending, saving, donating; a budget (SS.3.5.A, SS.3.5.B) */
  'G3-894': {
    lines: 'SS.3.5.A: identify ways of earning, spending, saving, and donating money. SS.3.5.B: create a simple budget that allocates money for spending and saving.',
    teach: 'People earn money by working. They can spend it, save it (in a bank or a jar, for later) or donate it (give it to help others). A budget is a plan that splits money among these choices before it is spent: the parts must add up to the whole amount.',
    learn: { title: 'Four choices for money', lines: ['People earn money by working. They can spend it, save it for later, or donate it to help others.', 'A budget is a plan for money: how much to spend, how much to save and how much to give. The parts add up to the whole amount.'], pic: null },
    sort: { cols: ['earning', 'spending', 'saving', 'donating'], lead: 'What is the person doing with money? Circle.', cards: [
      ['Mom is paid for her work as a nurse.', 0], ['Kai is paid $10 to mow a lawn.', 0], ['Sofia sells bracelets she made.', 0], ['Uncle Joe is paid for driving a truck.', 0],
      ['Dad pays the electric bill.', 1], ['Mia buys a new backpack.', 1], ['The family buys groceries.', 1], ['Leo pays for a haircut.', 1],
      ['Ana puts $5 in the bank each month.', 2], ['Ben keeps his birthday money for a bike.', 2], ['The family puts money aside for an emergency.', 2],
      ['Grandpa gives $10 to the food bank.', 3], ['The class gives coins to the animal shelter.', 3], ['Mom gives money to help families after a flood.', 3],
    ] },
    budget: { names: ['Ana', 'Ben', 'Kai', 'Mia', 'Sofia', 'Leo'], things: ['a bike helmet', 'a board game', 'a book set', 'soccer shoes'], causes: ['the animal shelter', 'the food bank', 'the Red Cross'], asks: { 1: ['spend', 'give'], 2: ['spend', 'give', 'weeks'], 3: ['give', 'weeks'] } },
    budgetplan: { frames: [
      { prompt: 'Make a budget for $20 of birthday money. Write how much you will spend, save and donate, and what for. The amounts must add up to $20.', cols: ['', 'Spend', 'Save', 'Donate', 'Total'], rows: [['Amount', '$', '$', '$', '$20'], ['What for?', '', '', '', '']], accept: 'three amounts that add up to $20, with some money saved, and a purpose for each' },
      { prompt: 'Make a budget for $30 you earned walking dogs. Write how much you will spend, save and donate, and what for. The amounts must add up to $30.', cols: ['', 'Spend', 'Save', 'Donate', 'Total'], rows: [['Amount', '$', '$', '$', '$30'], ['What for?', '', '', '', '']], accept: 'three amounts that add up to $30, with some money saved, and a purpose for each' },
    ] },
    plan: { 1: ['learn', 'sort:4'], 2: ['sort:4', 'budget'], 3: ['budget', 'budgetplan'] },
  },
};

Object.assign(module.exports, {
  /* ---------------------------------------------------------------- G3-895 supply, demand, scarcity (SS.3.6.A, SS.3.6.B) */
  'G3-895': {
    lines: 'SS.3.6.A: explain how supply and demand affect the price of a good or service. SS.3.6.B: define and identify examples of scarcity.',
    teach: 'Supply is how much of a good or service there is; demand is how much people want it. When demand is high and supply is low, the price usually goes up; when supply is high and demand is low, the price usually goes down. Scarcity means there is not enough of something for everyone who wants it, so people must make choices (take turns, pay more, choose something else).',
    learn: { title: 'Supply, demand and scarcity', lines: ['Supply is how much there is. Demand is how much people want it.', 'When many people want something and there is little of it, the price goes up. When there is a lot and few want it, the price goes down.', 'Scarcity means there is not enough for everyone who wants it, so people must make choices.'], pic: null },
    sort: { cols: ['scarcity', 'enough for everyone'], lead: 'Is it scarcity? Circle.', cards: [
      ['There are 20 children and only 5 swings.', 0], ['The library has one copy of a book, and 12 children want it.', 0], ['A drought leaves too little water for every farm.', 0], ['The bakery sells out of cookies by noon.', 0], ['After a storm, the store runs out of bottled water.', 0],
      ['There are 20 children and 25 chairs.', 1], ['Every child gets a pencil, and some are left over.', 1], ['The store has more apples than people want.', 1], ['Every team has a ball to play with.', 1], ['The class has a computer for each student.', 1],
    ] },
    choose: { lead: 'Read each one. Circle the better answer.', ask: 'What will most likely happen to the price?', items: [
      ['A freeze ruins many orange trees, so there are few oranges.', 'The price goes up.', 'The price goes down.'],
      ['A huge peach harvest fills the farm stands with peaches.', 'The price goes down.', 'The price goes up.'],
      ['Everyone wants the new toy for the holidays, but stores have only a few.', 'The price goes up.', 'The price goes down.'],
      ['It is winter, few people want ice cream, and the store has plenty.', 'The price goes down.', 'The price goes up.'],
      ['A storm closes the roads, and few trucks bring bread to town.', 'The price goes up.', 'The price goes down.'],
      ['Many families grow tomatoes, and the market has more tomatoes than buyers.', 'The price goes down.', 'The price goes up.'],
      ['After the holidays, stores have many leftover decorations.', 'The price goes down.', 'The price goes up.'],
      ['A famous band plays one concert, and thousands of fans want tickets.', 'The price goes up.', 'The price goes down.'],
    ] },
    write: { frames: [
      { prompt: 'Give an example of scarcity at school or at home. What choice must people make?', rows: 3, accept: 'a true case of too little for everyone who wants it and a choice it forces (take turns, share, pay more, choose something else)' },
      { prompt: 'Think of a toy many children want. What might happen to its price if stores have only a few? Why?', rows: 3, accept: 'the price goes up, because demand is high and supply is low' },
    ] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'choose:4'], 3: ['choose:3', 'write'] },
  },

  /* ---------------------------------------------------------------- G3-896 people who started businesses (SS.3.6.D) */
  'G3-896': {
    lines: 'SS.3.6.D: identify individuals, past and present, such as Henry Ford and Sam Walton who have started new businesses.',
    teach: 'An entrepreneur starts a new business and takes a risk. Henry Ford started the Ford Motor Company (1903) and used a moving assembly line (1913) to make the Model T cheap enough for many families. Sam Walton opened the first Walmart in Rogers, Arkansas (1962), selling goods at low prices. Texans did too: Mary Kay Ash started her beauty company in Dallas (1963); Michael Dell started his computer company in his dorm room at the University of Texas at Austin (1984). Madam C. J. Walker built a hair-care company in the early 1900s.',
    learn: { title: 'People who started businesses', lines: ['An entrepreneur starts a new business. Henry Ford started Ford Motor Company.', 'Sam Walton started Walmart. Madam C. J. Walker started a hair-care company.', 'Texans started businesses too: Mary Kay Ash in Dallas and Michael Dell in Austin.', 'Herb Kelleher and a partner started Southwest Airlines in Texas.'], pic: null },
    match: { lead: 'What did each person start? Check.', items: [
      ['Henry Ford', 'a car company whose cars many families could buy'],
      ['Sam Walton', 'the first Walmart store, in Rogers, Arkansas, in 1962'],
      ['Mary Kay Ash', 'a beauty company in Dallas in 1963'],
      ['Michael Dell', 'a computer company, in his college dorm room in Austin'],
      ['Madam C. J. Walker', 'a company that made hair-care products'],
      ['Herb Kelleher', 'Southwest Airlines, with a partner, in Texas'],
    ] },
    choose: { lead: 'Read each question. Check the best answer.', items: [
      ['What did Henry Ford use to make cars faster and cheaper?', 'a moving assembly line', 'a team of horses and a wagon', 'a computer'],
      ['Why did many families shop at Sam Walton’s stores?', 'He sold goods at low prices.', 'He gave everything away.', 'His stores opened only at night.'],
      ['What does an entrepreneur do?', 'starts a new business and takes a risk', 'works only for the government, never for a business', 'never sells anything'],
      ['Where did Michael Dell start his company?', 'in his dorm room at the University of Texas', 'on a ship at sea', 'in the White House'],
      ['How do new businesses help a community?', 'They make goods and services and give people jobs.', 'They close the schools.', 'They take away all the jobs.'],
      ['In which Texas city did Mary Kay Ash start her company?', 'Dallas', 'El Paso', 'Amarillo'],
    ] },
    write: { frames: [
      { prompt: 'If you started a business, what would it sell? How would it help people in our community?', rows: 3, accept: 'any good or service the child could sell and a way it helps people (meets a need, gives jobs)' },
      { prompt: 'Pick one person from the page. What business did that person start, and how did it change the way people live?', rows: 3, accept: 'a true business of the person chosen and a change it made (affordable cars, low prices, computers at home, products and jobs)' },
    ] },
    plan: { 1: ['learn', 'match:4'], 2: ['learn', 'match:2', 'choose:2'], 3: ['choose:3', 'write'] },
  },

  /* ---------------------------------------------------------------- G3-897 consent of the governed (SS.3.8.B) */
  'G3-897': {
    lines: 'SS.3.8.B: describe the concept of "consent of the governed."',
    teach: '“Consent of the governed” means a government gets its power from the people it governs. The Declaration of Independence (1776) says governments derive “their just powers from the consent of the governed.” The colonists objected because the British king and Parliament made laws and taxes for them without asking them. Today citizens give their consent by voting for leaders, and they can vote leaders out at the next election.',
    learn: { title: 'Consent of the governed', lines: ['“Consent of the governed” means a government gets its power from the people. The Declaration of Independence says governments get “their just powers from the consent of the governed.”', 'People give their consent by voting for leaders. They can vote for someone else in the next election.'], pic: 'art:ballot-box' },
    sort: { cols: ['consent of the governed', 'no consent'], lead: 'Does it show consent of the governed? Circle.', cards: [
      ['Citizens vote to elect the mayor.', 0], ['Voters choose a governor every four years.', 0], ['The class votes on its rules for recess.', 0], ['Voters approve a plan to build a new library.', 0], ['Citizens vote out a leader they do not want.', 0],
      ['A king makes laws without asking the people.', 1], ['One person makes himself ruler forever.', 1], ['A leader stops all elections.', 1], ['One student makes the class rules without a vote.', 1], ['A ruler takes power by force.', 1],
    ] },
    choose: { lead: 'Read each question. Check the best answer.', items: [
      ['What does “consent of the governed” mean?', 'The people agree to the government and choose its leaders.', 'The leader does whatever he wants and never asks the people.', 'Only kings can make laws.'],
      ['How do citizens give their consent?', 'by voting in elections', 'by staying silent', 'by obeying whatever a king says'],
      ['Which document says governments get their power from “the consent of the governed”?', 'the Declaration of Independence', 'the Texas state song', 'a library card'],
      ['Why did the colonists want consent of the governed?', 'The king made laws and taxes for them without asking them.', 'They wanted a king.', 'They did not want to have any laws or any leaders at all, ever.'],
      ['What can voters do if a leader does a poor job?', 'vote for someone else in the next election', 'nothing at all', 'make the leader a king who rules for the rest of his life'],
      ['Our class votes on its rules. How is this like consent of the governed?', 'The people who follow the rules choose them.', 'The teacher decides every rule alone, without asking.', 'Nobody follows the rules.'],
    ] },
    write: { frames: [
      { prompt: 'Why is it fair that people choose their own leaders? Write two reasons.', rows: 3, accept: 'reasons such as: the people who follow the laws agree to them, leaders must listen to the people, poor leaders can be voted out' },
      { prompt: 'How does our class or our school show consent of the governed? Give an example.', rows: 3, accept: 'any real case of the group choosing its rules or leaders by a vote (class rules, student council)' },
    ] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'choose:3'], 3: ['choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G3-898 nonprofit and civic organizations (SS.3.9.D) */
  'G3-898': {
    lines: 'SS.3.9.D: identify examples of nonprofit and/or civic organizations such as the Red Cross and explain how they serve the common good.',
    teach: 'A nonprofit organization uses its money to help people or a cause, not to make a profit for owners. A civic organization is a group of citizens who work to improve their community. The common good is what is good for everyone. The American Red Cross helps after disasters such as hurricanes on the Texas coast, runs shelters and collects blood; food banks feed families; animal shelters care for pets; Habitat for Humanity builds homes with families; service clubs such as the Lions Club raise money for eyeglasses and more. Ask which ones work in our community.',
    learn: { title: 'Groups that serve the common good', lines: ['A nonprofit organization uses its money to help people, not to make a profit. A civic organization is a group of citizens who work for their community.', 'The American Red Cross helps people after disasters and collects blood. Food banks give food to families who need it.'], pic: null },
    match: { lead: 'How does each group serve the common good? Check.', items: [
      ['the American Red Cross', 'helps people after disasters and collects blood'],
      ['a food bank', 'gives food to families who need it'],
      ['an animal shelter', 'cares for lost pets and finds them homes'],
      ['Habitat for Humanity', 'builds homes with families who need them'],
      ['the Lions Club', 'raises money for eyeglasses and other help'],
      ['the parent-teacher association (PTA)', 'helps parents and teachers support the school'],
      ['a volunteer fire department', 'fights fires in a town with volunteers'],
    ] },
    sort: { cols: ['nonprofit or civic group', 'business for profit'], lead: 'What kind of organization is it? Circle.', cards: [
      ['the American Red Cross', 0], ['a food bank', 0], ['an animal shelter', 0], ['Habitat for Humanity', 0], ['the Lions Club', 0], ['the PTA', 0],
      ['a toy store', 1], ['a car factory', 1], ['a restaurant', 1], ['a movie theater', 1], ['a gas station', 1], ['a grocery store', 1],
    ] },
    choose: { lead: 'Read each question. Check the best answer.', items: [
      ['How does the Red Cross serve the common good?', 'It helps people after floods, fires and hurricanes.', 'It sells red paint.', 'It builds race cars and sells them to people who want them.'],
      ['What is the common good?', 'what is good for everyone in a community', 'what is good for one person, even if it hurts others', 'a kind of food'],
      ['How is a nonprofit different from a business?', 'It uses its money to help people, not to make a profit.', 'It never helps anyone.', 'It sells toys so that its owners can make a very big profit.'],
      ['A hurricane hits the Texas coast. Which group sets up shelters for families?', 'the American Red Cross', 'a toy store', 'a movie theater'],
      ['How can children help a food bank?', 'collect canned food', 'eat the food', 'close the food bank'],
      ['Why do people volunteer for civic groups?', 'to make their community better', 'to get rich', 'to stay away from others'],
    ] },
    write: { frames: [
      { prompt: 'Pick a nonprofit or civic group in our community. How does it serve the common good?', rows: 3, accept: 'any real nonprofit or civic group of the community and a true way it helps everyone' },
      { prompt: 'How could our class help a nonprofit group? Write a plan.', rows: 3, accept: 'any group and a sensible way the class can help (collect food, raise money, volunteer, make cards)' },
    ] },
    plan: { 1: ['learn', 'match:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['choose:3', 'write'] },
  },

  /* ---------------------------------------------------------------- G3-899 heroes (SS.3.11.A, SS.3.11.B) */
  'G3-899': {
    lines: 'SS.3.11.A: identify and describe the heroic deeds of state and national heroes and military and first responders such as Hector P. Garcia, James A. Lovell, and the Four Chaplains. SS.3.11.B: identify and describe the heroic deeds of individuals such as Harriet Tubman, Todd Beamer, and other contemporary heroes.',
    teach: 'Dr. Hector P. Garcia of Corpus Christi, a World War II Army officer and doctor, founded the American GI Forum (1948) for the rights of Mexican American veterans and received the Presidential Medal of Freedom (1984). James A. Lovell commanded Apollo 13 (1970): after an oxygen tank exploded, he and his crew worked with Mission Control in Houston to bring the damaged ship home safely. The Four Chaplains gave their life jackets to soldiers when the troop ship Dorchester sank (1943). Harriet Tubman freed herself from slavery and led about 70 people to freedom. Todd Beamer and other passengers of Flight 93 fought back against hijackers on September 11, 2001. Today’s heroes include firefighters, police officers, nurses and others who risk themselves for others.',
    note: 'Several stories involve death, war, slavery or the attacks of September 11, 2001: read them first and choose the copy for your class; a child may have a family connection to these events.',
    sensitive: true,
    learn: { title: 'Heroes', lines: ['Dr. Hector P. Garcia fought for fair treatment of Mexican American veterans. James A. Lovell brought Apollo 13 home safely. The Four Chaplains gave their life jackets to save soldiers.', 'Harriet Tubman led enslaved people to freedom. Todd Beamer and the passengers of Flight 93 fought back to save others.'], pic: 'accessories/medal' },
    match: { lead: 'What heroic deed did each person do? Check.', items: [
      ['Hector P. Garcia', 'fought for fair treatment of Mexican American veterans'],
      ['James A. Lovell', 'brought the damaged Apollo 13 and its crew home safely'],
      ['the Four Chaplains', 'gave their life jackets to soldiers on a sinking ship'],
      ['Harriet Tubman', 'led enslaved people to freedom on the Underground Railroad'],
      ['Todd Beamer', 'helped passengers fight back on Flight 93'],
    ] },
    story: { lead: 'Read the story. Check the best answer.', texts: [
      { title: 'Dr. Hector P. Garcia', sents: ['Hector P. Garcia was born in Mexico in 1914 and grew up in Mercedes, Texas.', 'He became a doctor and served as an Army officer in World War II.', 'After the war, he cared for poor families in Corpus Christi, often for free.', 'In 1948, he started the American GI Forum to fight for the rights of Mexican American veterans.', 'He worked so that all people would be treated fairly.', 'In 1984, he received the Presidential Medal of Freedom, one of the highest awards a citizen can get.'], qs: [
        ['Why did Garcia start the American GI Forum?', 'to fight for fair treatment of Mexican American veterans', 'to build airplanes', 'to start a football team for the veterans of Corpus Christi'],
        ['How did Garcia help families in Corpus Christi?', 'He cared for them as a doctor, often for free.', 'He sold them new houses and cars at high prices.', 'He taught them to fly.'],
        ['What award did Garcia receive in 1984?', 'the Presidential Medal of Freedom', 'an Olympic gold medal', 'a prize for writing the best song of the year'],
        ['Which words best describe Garcia?', 'fair and caring', 'selfish and unkind', 'lazy and careless'],
      ] },
      { title: 'James A. Lovell and Apollo 13', sents: ['James A. Lovell was a Navy pilot and an astronaut.', 'In 1968, he flew around the Moon on Apollo 8.', 'In 1970, he was the commander of Apollo 13.', 'On the way to the Moon, an oxygen tank exploded.', 'Lovell and his crew worked with Mission Control in Houston to bring the damaged spaceship home.', 'All three astronauts came home safely.'], qs: [
        ['What went wrong on Apollo 13?', 'An oxygen tank exploded.', 'The ship landed on Mars.', 'The crew forgot their food.'],
        ['Who helped the crew get home?', 'Mission Control in Houston', 'the mayor of Dallas and the city council', 'a ship from Canada'],
        ['Why is Lovell called a hero?', 'He stayed calm and led his crew home safely.', 'He was the first person ever to walk on the Moon.', 'He built the rocket alone.'],
        ['What was Lovell’s job on Apollo 13?', 'commander', 'doctor', 'cook'],
      ] },
      { title: 'The Four Chaplains', sents: ['In 1943, during World War II, the ship Dorchester carried hundreds of soldiers across the cold Atlantic Ocean.', 'Four Army chaplains of different faiths, a rabbi, a priest and two ministers, were on board.', 'An enemy torpedo hit the ship, and it began to sink.', 'The chaplains helped the soldiers find life jackets.', 'When there were no more life jackets, they gave away their own.', 'The four chaplains stayed on the ship, praying together, as it went down.'], qs: [
        ['What did the chaplains do when there were no more life jackets?', 'They gave away their own life jackets.', 'They took the life jackets away from the soldiers.', 'They hid below deck.'],
        ['Why are the Four Chaplains called heroes?', 'They gave their lives to save others.', 'They won a race.', 'They found a box of treasure at the bottom of the sea.'],
        ['Who were the chaplains?', 'Army chaplains of different faiths', 'the ship’s captains', 'pilots of airplanes'],
        ['When did this happen?', 'during World War II, in 1943', 'during the American Revolution', 'in 2001'],
      ] },
      { title: 'Harriet Tubman', sents: ['Harriet Tubman was born into slavery in Maryland around 1822.', 'In 1849, she escaped to freedom in Philadelphia.', 'She went back south again and again on the Underground Railroad, a secret network of people and hiding places.', 'She led about 70 enslaved people to freedom and never lost one.', 'During the Civil War, she worked as a scout and a nurse for the Union Army.', 'In her later years, she cared for older people in need.'], qs: [
        ['What was the Underground Railroad?', 'a secret network that helped enslaved people escape', 'a real train that ran in a long tunnel under the ground', 'a road in Texas'],
        ['How many people did Tubman lead to freedom?', 'about 70', 'about 7', 'about 7,000'],
        ['What did Tubman do in the Civil War?', 'She worked as a scout and a nurse.', 'She was elected the president of the United States.', 'She built ships.'],
        ['Why was Tubman brave?', 'She risked her own freedom again and again to free others.', 'She never left her home.', 'She stayed away from danger.'],
      ] },
      { title: 'Todd Beamer and Flight 93', sents: ['On September 11, 2001, terrorists took over four airplanes in the United States.', 'Todd Beamer was a passenger on United Airlines Flight 93.', 'By phone, the passengers learned that other planes had been crashed into buildings.', 'Beamer and other passengers decided to fight back.', 'Before they rushed toward the cockpit, Beamer said, “Let’s roll.”', 'The plane crashed in a field in Pennsylvania and never reached its target, and the passengers saved many lives.'], qs: [
        ['What did the passengers of Flight 93 decide to do?', 'fight back to stop the hijackers', 'sleep until the plane landed', 'fly the plane to Texas and land it at an airport'],
        ['What did Todd Beamer say before they acted?', '“Let’s roll.”', '“Good night.”', '“Remember the Alamo.”'],
        ['Why are the passengers of Flight 93 called heroes?', 'They acted to save the lives of others.', 'They won a prize.', 'They built the plane in a factory before the flight.'],
        ['Where did Flight 93 crash?', 'in a field in Pennsylvania', 'in a city in Texas', 'in New York Harbor'],
      ] },
    ] },
    write: { frames: [
      { prompt: 'What makes Dr. Hector P. Garcia a hero? Who is a hero in our community today, and what did that person do?', rows: 3, accept: 'Garcia fought for fair treatment of Mexican American veterans and cared for the poor; any real local hero (firefighter, nurse, police officer, neighbor) and a true brave or caring deed' },
      { prompt: 'What makes James A. Lovell a hero? Who is a hero in our community today, and what did that person do?', rows: 3, accept: 'Lovell stayed calm and brought Apollo 13 home safely; any real local hero and a true brave or caring deed' },
      { prompt: 'What makes the Four Chaplains heroes? Who is a hero in our community today, and what did that person do?', rows: 3, accept: 'they gave their life jackets and their lives to save soldiers; any real local hero and a true brave or caring deed' },
      { prompt: 'What makes Harriet Tubman a hero? Who is a hero in our community today, and what did that person do?', rows: 3, accept: 'she risked her freedom to lead about 70 people to freedom; any real local hero and a true brave or caring deed' },
      { prompt: 'What makes Todd Beamer a hero? Who is a hero in our community today, and what did that person do?', rows: 3, accept: 'he and the passengers fought back to save others; any real local hero and a true brave or caring deed' },
    ] },
    plan: { 1: ['learn', 'match:3'], 2: ['story:3'], 3: ['story:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G3-900 how communities meet their needs (SS.3.2.B) */
  'G3-900': {
    lines: 'SS.3.2.B: compare ways in which people in the local community and other communities meet their needs for government, education, communication, transportation, and recreation.',
    teach: 'Read the table across: each row is a need, each column a community. Compare how the two communities meet the same need (the same way or a different way) and think about why (size, land, distance). Then compare our own community with one of them.',
    table: { lead: 'Use the table. Circle the community.', tables: [
      { title: 'Two Texas communities', names: ['Houston', 'Alpine'], rows: [
        ['Government', 'a mayor and a city council', 'a mayor and a city council'],
        ['Education', 'hundreds of public schools and several universities', 'a few schools and Sul Ross State University'],
        ['Communication', 'many TV and radio stations and the internet', 'a weekly newspaper, a radio station and the internet'],
        ['Transportation', 'freeways, city buses, light rail and two big airports', 'cars, trucks and a train station on the Amtrak line'],
        ['Recreation', 'pro sports teams, museums and Space Center Houston', 'mountain hiking, a ranch rodeo and stargazing'],
      ], qs: [['Which community has light rail trains?', 'light rail'], ['Which community has Sul Ross State University?', 'Sul Ross'], ['Which community has pro sports teams?', 'pro sports'], ['Which community has a weekly newspaper?', 'weekly newspaper'], ['Where can people go stargazing?', 'stargazing']] },
      { title: 'Two state capitals', names: ['Austin', 'Juneau'], rows: [
        ['Government', 'the capital of Texas, with a mayor and a city council', 'the capital of Alaska, with a mayor and an assembly'],
        ['Education', 'many schools and the University of Texas', 'schools and the University of Alaska Southeast'],
        ['Communication', 'TV and radio stations, newspapers and the internet', 'radio stations, a local newspaper and the internet'],
        ['Transportation', 'highways, city buses, a train line and an airport', 'airplanes and ferry boats; no road links it to other cities'],
        ['Recreation', 'swimming at Barton Springs, live music and parks', 'whale watching, glaciers and hiking'],
      ], qs: [['Which community has no road to other cities?', 'no road'], ['Where can people swim at Barton Springs?', 'Barton Springs'], ['Where can people go whale watching?', 'whale'], ['Which community has live music and parks?', 'live music'], ['Which community uses ferry boats?', 'ferry']] },
    ] },
    choose: { lead: 'Read each question. Check the best answer.', items: [
      ['Why might a town far from other towns use airplanes or boats?', 'Roads may not reach it.', 'Airplanes are cheaper than cars.', 'Its people do not like roads.'],
      ['How do people in every community meet the need for communication?', 'They use phones, the internet, radio or newspapers.', 'They do not talk to anyone at all.', 'They only talk to people who live on their own street.'],
      ['How do most Texas towns and cities meet the need for government?', 'Voters elect a mayor and a city council.', 'A king makes every rule.', 'The children of the town vote on all of its laws.'],
      ['Why do big cities often have buses and trains?', 'Many people need to get around.', 'Big cities have no streets for cars.', 'Buses and trains are only for visitors.'],
      ['Why might a small town have fewer schools than a big city?', 'Fewer children live there.', 'Children there do not need to learn.', 'Small towns do not allow schools.'],
    ] },
    write: { frames: [
      { prompt: 'Compare our community with Houston or Alpine. Name one need people meet the same way and one need they meet in a different way.', rows: 3, accept: 'one need met alike (often government) and one met differently (education, communication, transportation, recreation), with true details of our community' },
      { prompt: 'Compare our community with Austin or Juneau. Name one need people meet the same way and one need they meet in a different way.', rows: 3, accept: 'one need met alike and one met differently, with true details of our community' },
    ] },
    plan: { 1: ['table:3'], 2: ['table:2', 'choose:1'], 3: ['table:2', 'write'] },
  },
});
module.exports['G3-893'].timeline2 = module.exports['G3-893'].timeline;
