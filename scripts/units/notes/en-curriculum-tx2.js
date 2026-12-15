'use strict';
/**
 * Teacher notes, English: the lessons of the Texas social studies batch TX2 (English E5 Texas C2, 2026-12-15; placed by
 * scripts/units/year/place-ready-e5.en.curriculum-tx2.js). One note per lesson: the 45 new page types K-810 to K-814,
 * G1-845 to G1-855, G2-820 to G2-837 and G3-890 to G3-900 (Level Set ycf; points added by
 * scripts/units/year/add-points-tx2.en.js; G3-893 joins 3:timeline-decades). Every note was written from what the pages
 * print (lcs-stage-d/stage-f/curr-en/tx-c2/tx2/TEXT-DUMP.md, the fixed version). A note fits its sheet of the teacher
 * guide: at most 1,900 letters, the routine included. History, heroes, celebrations and pledges are told true,
 * respectful and balanced, never partisan; the teacher reads; no reenactment of a war or of harm. The Texas-only lessons
 * (the pledges, Houston, the state song and motto, Texas on the map, Marshall and Rangel, the Texas capitals, the heroes)
 * are taught to every English class and say how a class outside Texas uses them; a child whose family asks may stand
 * quietly instead of saying a pledge.
 */
module.exports = {
  loc: 'en',
  points: {
    // ================================================================ Kindergarten
    'K:patriotic-holidays': {
      title: 'Patriotic Holidays and Their Customs',
      objective: 'Children name four national patriotic holidays and what each one remembers (Independence Day our country\'s birthday, Presidents\' Day Washington and Lincoln, Veterans Day the people who served, Constitution Day our plan for government) and the customs of the Fourth of July: parades, flags, picnics and fireworks.',
      routine: 'Hang four large cards around the room: a flag with fireworks, a quarter and a penny, a medal, a scroll and a feather pen. Name a holiday or a custom ("We watch fireworks." "We thank people who served.") and children walk to its card. Then hold a short classroom parade with paper flags and say together: "Happy birthday, United States!"',
      note: {
        mistake: 'Children mix up the holidays they hear little about: Presidents\' Day and Constitution Day sound alike to them, and many think Veterans Day is about any helper. Some think every holiday has fireworks.',
        words: 'Say: "A patriotic holiday is a day our whole country remembers something together." Ask: "Which holiday is our country\'s birthday? Whom do we thank on Veterans Day? What do people do on the Fourth of July?" On Patriotic Holidays and Their Customs, read the box and each question aloud; children circle a picture or a face.',
        watch: 'Level 1 asks for the holiday by its picture: the flag for the Fourth of July, the medal for Veterans Day, the quarter and the penny for Presidents\' Day (Washington and Lincoln are on the coins), the scroll and the quill for Constitution Day. Level 2 adds faces: a picnic, waving the flag and fireworks are yes; mittens in the snow and building a snowman are no (July is summer). Level 3 adds marching in a parade (yes), raking leaves and sledding (no), and a drawing of the Fourth of July or of thanking a veteran. Some families have a veteran or someone serving now: let a child share if they wish, never ask them to.',
      },
    },
    'K:the-two-pledges': {
      title: 'The Two Pledges With Picture Cues',
      objective: 'Children say the Pledge of Allegiance line by line with picture cues and show how we say a pledge: stand up, face the flag, put the right hand over the heart. They hear the Pledge to the Texas Flag, the pledge of the state of Texas, and tell the two flags apart.',
      routine: 'Make a picture strip for the Pledge of Allegiance: a flag, a map of our country, children holding hands, the Statue of Liberty, a balance scale for justice. Say one line at a time; children echo it and point to its picture. Then practice the steps with the class flag: stand up, face the flag, right hand over the heart, say the pledge together.',
      note: {
        mistake: 'Children run words together and say "invisible" for indivisible; some think a pledge is a song. Many put the left hand on the heart or turn to face the class instead of the flag.',
        words: 'Say: "A pledge is a promise. We promise to be loyal to our country." Explain "liberty" (freedom) and "indivisible" (cannot be split apart). Ask: "Which flag do we face for the Pledge of Allegiance? Which hand goes over the heart?" On The Two Pledges With Picture Cues, read each question aloud; children circle a picture or write 1, 2 and 3.',
        watch: 'Level 1 prints the Pledge of Allegiance and asks for the United States flag, the Statue of Liberty for "liberty" and the shape of Texas. Level 2 adds the Pledge to the Texas Flag ("Honor the Texas flag; I pledge allegiance to thee, Texas, one state under God, one and indivisible") and asks which flag we face for it. Level 3 numbers the steps: stand up and face the flag, right hand over the heart, say the pledge (the two copies print them in different orders). The second pledge is the Texas state pledge, said in Texas schools: classes outside Texas may use it to learn that a state can have a pledge of its own, or skip it. A child whose family asks may stand quietly instead of saying a pledge; respect that choice.',
      },
    },
    'K:places-on-the-school-map': {
      title: 'Places on Our School Campus',
      objective: 'Children find places on a map of a school (the office, the library, the nurse, the cafeteria, the gym, the art room, the music room, the playground) and tell where one place is from another with the words next to, across the hall from and between.',
      routine: 'Walk the campus with a simple map and stop at four places; at each one, children find it on the map and say what is next to it and what is across the hall. Back in class, put three toys on a table and give directions with place words: "Put the bear next to the block. Put the car between the bear and the cup." Children take turns giving one.',
      note: {
        mistake: 'Children read the map as a picture of one room, or turn it and lose their place. "Across the hall" is new: many point to the room next door instead of the one on the other side of the hallway.',
        words: 'Say: "A map shows our school from above, like a bird sees it." Ask: "What is next to the playground? What is across the hall from the office? What is between the library and the art room?" On Places on Our School Campus, read each question aloud and point to each room word as you read it; children circle the place.',
        watch: 'The two copies have different maps, so the keys differ: on one, the music room is next to the playground and the cafeteria is across the hall from the office; on the other, the office is next to the library and the gym is across the hall from the playground. Level 2 adds "between" (the nurse is between the library and the art room on one copy). Level 3 asks for a drawing of the way from our classroom to the playground, or of a favorite place and what is next to it: any true drawing is right. The page shows a model school; compare it with the walk through ours.',
      },
    },
    'K:helpers-who-keep-rules': {
      title: 'Helpers Who Keep the Rules',
      objective: 'Children name grown-ups who make sure rules are kept (a teacher, a crossing guard, a police officer, a bus driver, a librarian, a coach, a park ranger) and tell what each one does so that everyone is safe and treated fairly.',
      routine: 'Put role cards on the rug: a whistle (coach), a STOP sign (crossing guard), a book (librarian), a steering wheel (bus driver), a badge (police officer). One child acts out breaking a small rule (running in the hall, a loud voice in the library); a partner picks the right card and acts out keeping the rule kindly: "Please walk." Then the first child walks.',
      note: {
        mistake: 'Children think rule keepers are there to punish, or that the grown-up makes up the rule. Some think a police officer is only for people who do bad things.',
        words: 'Say: "Some grown-ups help us keep the rules, so everyone is safe and fair." Ask: "Who holds up a STOP sign? Who asks for a quiet voice in the library? What happens next when a child runs in the hallway?" On Helpers Who Keep the Rules, read the box and each question aloud; children circle the helper or write 1, 2 and 3.',
        watch: 'Level 1 asks for the teacher (walk, not run), the coach (a whistle at PE), the librarian (a quiet voice), the police officer (a car going too fast) and the crossing guard (the STOP sign). Level 2 adds the bus driver and the park ranger (campfires) and orders a story: a child runs in the hallway, the teacher says "Please walk," the child walks; or a car goes too fast by the school, a police officer stops it, the officer tells the driver to slow down. Level 3 numbers a story and draws a helper keeping a rule; at home, a parent or caregiver counts. A child who is afraid of police officers may say so: listen calmly and do not press.',
      },
    },
    'K:how-needs-and-wants-are-met': {
      title: 'How Needs and Wants Are Met',
      objective: 'Children tell needs (food, water, clothes, a home) from wants (toys) and say how a family can meet them: buy at a store, grow in a garden, make by sewing, build, or save money for later.',
      routine: 'Set up four corners, each with a sign and an object: a shopping bag (buy), a pot with a seedling (grow), cloth and yarn (make), blocks (build). Show a picture (bread, a carrot, a dress, a house, a toy) and children walk to a way a family could get it. Some pictures have two right corners: bread can be bought or baked at home.',
      note: {
        mistake: 'Children call anything they want very much a need ("I need a video game"). Some think a family can only buy things, or that a family that grows food or sews clothes is doing it wrong.',
        words: 'Say: "A need is what we must have to live. A want is nice to have." Ask: "Is water a need or a want? How can a family get carrots? Who builds a home?" On How Needs and Wants Are Met, read the box and each question aloud; children circle a picture, or "a need" or "a want."',
        watch: 'Level 1 asks for water as a need, a carrot grown in a garden, bread bought at the store, the teddy bear as a want, the faucet for water at home and the house that workers build. Level 2 adds the dress a grown-up makes by sewing and sorts water and food (needs) from a video game, a balloon and a kite (wants). Level 3 sorts shoes and food (needs) from a toy robot and a doll (wants), then draws one need and how the family gets it, or one want and how to get it (saving money, a gift, making it). Every family\'s way is fine: keep the talk on the ways, never on what a family has.',
      },
    },
    // ================================================================ Grade 1
    '1:family-celebrations-traditions': {
      title: 'How Families Celebrate and Keep Traditions',
      objective: 'Children compare how two families celebrate Thanksgiving (what both do, what only one does), tell what a tradition is, and say why traditions and a family language matter: they help us remember our family\'s history and stay close to the people we love.',
      routine: 'Tape two big overlapping circles on the floor, one labeled "the Garcias," one "the Lees." Read a card for each thing a family does (eat tamales, play football in the park, say what they are thankful for); a child stands in the right circle, or in the middle for both. Then children who wish tell one thing their family does again and again.',
      note: {
        mistake: 'Children think "both" means one of the two, or put a thing in "both" because they like it. Some think there is one right way to celebrate, or that speaking two languages at home is unusual.',
        words: 'Say: "A tradition is something a family does again and again, like a food, a song, a story or a language." Ask: "What do both families do? What does only the Garcia family do? Why does Ana\'s grandma teach her songs in Spanish?" On How Families Celebrate and Keep Traditions, children read the box with you, then circle or check.',
        watch: 'In the box, the Garcias meet at Grandma\'s house, eat turkey and tamales, watch a parade on TV and say thanks in Spanish and English; the Lees stay home, eat turkey and rice and play football in the park. Both come together, eat turkey and say thanks. Level 2 asks why traditions matter (a story about great-grandpa, songs in a family language) and names making dumplings every New Year as a family tradition. Level 3 compares the child\'s own celebration with one family: any true detail is right. Not every family celebrates Thanksgiving: a child may choose any celebration, a birthday or a weekly family meal, and no child has to share.',
      },
    },
    '1:how-families-meet-needs': {
      title: 'How Families Meet Their Needs',
      objective: 'Children sort how families meet the needs for food, clothing and shelter (grow or buy food, sew or buy clothes, rent, buy or build a home) and tell that families meet the same need in different ways because they live in different places and have different jobs and traditions.',
      routine: 'Lay out three hoops labeled food, clothing and shelter. Hand out picture cards (a garden, a fishing pole, a sewing machine, coats on a store rack, an apartment building, a hammer and a roof). Children put each card in its hoop and say the way: "This family grows food." Then hold up two cards from one hoop and ask: "What is the same? What is different?"',
      note: {
        mistake: 'Children sort by the action, not the need: fixing the roof is shelter, and renting an apartment is shelter even though nobody builds anything. Some think the family that buys everything has the right way.',
        words: 'Say: "Every family needs food, clothing and shelter. The need is the same; the way can be different." Ask: "Which need do knitted socks meet? Mia\'s mom sews a dress and Leo\'s dad buys a shirt: what is the same?" On How Families Meet Their Needs, children read the box with you, then circle or check.',
        watch: 'Level 1 sorts sentences: building a house, fixing the roof and buying a house are shelter; knitting socks and sewing a dress are clothing; baking bread, growing beans and catching fish are food. Level 2 adds renting an apartment and buying winter coats, and checks what is alike (both meet the need for clothing; both cook food) and why ways differ (different places, jobs and traditions). Level 3 writes how the child\'s family meets one need, or how another family could meet it in a different way. Homes are of many kinds (an apartment, a house, a home shared with relatives): keep every answer about ways, never about which way is better.',
      },
    },
    '1:inventions-changed-family-life': {
      title: 'Inventions That Changed Family Life: Bell, Edison and Morgan',
      objective: 'Children tell what Alexander Graham Bell (the telephone), Thomas Edison (a light bulb that lasted a long time) and Garrett Morgan (a traffic signal with a warning light) are known for, sort long ago from today, and say how each invention changed family life.',
      routine: 'Set out three stations, each with a long-ago and a today object: a candle and a flashlight, a letter and a toy phone, a picture of a block of ice and a picture of a refrigerator. Small groups visit each station, hold the two objects and say: "Long ago, families used ... Today we use ..." Then the class plays traffic signal: green go, yellow slow down, red stop.',
      note: {
        mistake: 'Children think one inventor made every invention, or that Edison invented electricity. Some think "long ago" means when their parents were small.',
        words: 'Say: "An inventor makes something new that helps people." Ask: "What did Alexander Graham Bell invent? How did homes have light before the light bulb? How did Garrett Morgan\'s signal make streets safer?" On Inventions That Changed Family Life, children read the box with you, then circle or check.',
        watch: 'The box also names the Wright brothers (an airplane with a motor) and George Washington Carver (new uses for peanuts); Level 1 asks for them too. Level 2 sorts long ago (a lantern with a flame, cooking over a fire in the fireplace, keeping food cold with a block of ice) from today (a car, a video call, a refrigerator). Level 3 checks how the light bulb, the telephone, the traffic signal and the airplane changed family life, then writes which invention the family would miss most, or how families did that job before it (letters, candles, an icebox, horses): any true answer with a reason is right.',
      },
    },
    '1:houston-and-washington': {
      title: 'Sam Houston and George Washington',
      objective: 'Children compare two leaders: George Washington led the army in the American Revolution and was the first president of the United States; Sam Houston led the Texas army at the Battle of San Jacinto in 1836, was the first elected president of the Republic of Texas and later governor of Texas.',
      routine: 'Tape two name cards on the wall, "George Washington" and "Sam Houston," with a space between them for "both." Read fact cards aloud (led the army in the American Revolution, was governor of Texas, was born in Virginia); a child sticks each card under one name or in the middle. The class reads the middle cards together: "Both led an army. Both were the first elected president of a new country."',
      note: {
        mistake: 'Children think Texas was always part of the United States, or that Sam Houston was a president of the United States. Some put every fact under the leader they know better.',
        words: 'Say: "For a few years Texas was its own country, the Republic of Texas, before it joined the United States." Ask: "Who led the Texas army at San Jacinto? Whose face is on the quarter? How were the two men alike?" On Sam Houston and George Washington, children read the box with you, then circle or check.',
        watch: 'Both were born in Virginia, both led an army in a fight for independence, both were the first elected president of a new country, and a big city is named for each. Only Washington lived at Mount Vernon and is on the quarter; only Houston was governor of Texas. Level 3 writes one way the two were alike or different: any true one is right, such as that Houston lived with the Cherokee people as a young man. This is a Texas lesson taught to every class: outside Texas, it shows how a state has leaders of its own; compare Washington with a leader of your state, or skip it.',
      },
    },
    '1:the-two-pledges': {
      title: 'The Two Pledges and What They Mean',
      objective: 'Children read the Pledge of Allegiance and the Pledge to the Texas Flag together and tell what the hard words mean (pledge allegiance: promise to be loyal; indivisible: cannot be split apart; liberty: freedom; justice for all: fair treatment for every person; thee: you) and how we stand for a pledge.',
      routine: 'Write the Pledge of Allegiance on a chart in short phrases. Children read each phrase with you; pairs hold up a word card (loyal, cannot be split apart, freedom, fair for every person) when they hear its word. End by practicing: stand straight, face the flag, right hand over the heart, and say the pledge together.',
      note: {
        mistake: 'Children say the pledge from memory without the meaning and hear "invisible" for indivisible. Some think "Republic" is a person and "thee" is a name.',
        words: 'Say: "To pledge allegiance means to promise to be loyal. Indivisible means our country cannot be split apart." Ask: "What does justice for all mean? Which pledge says one state under God? What does thee mean in the Texas pledge?" On The Two Pledges and What They Mean, children read with you, then check the best answer.',
        watch: 'Level 1 prints only the Pledge of Allegiance and asks what indivisible, pledge allegiance and justice for all mean and where the right hand goes. Level 2 adds the Texas pledge: thee means you, Texas, and it is the Texas pledge that says "one state under God." Level 3 writes what we promise in one pledge, in the child\'s words: being loyal, liberty and justice, fairness for all. The Texas pledge is said in Texas schools; classes outside Texas may use it to learn that a state can have a pledge of its own, or skip it. A child whose family asks may stand quietly instead of saying a pledge; respect that choice.',
      },
    },
    '1:anthems-mottoes-customs': {
      title: 'Anthems, Mottoes and Patriotic Customs',
      objective: 'Children sort what belongs to the United States (the Pledge of Allegiance, "The Star-Spangled Banner," the motto "In God We Trust," Washington, D.C.) and to Texas (the flag with one star, "Texas, Our Texas," the motto "Friendship," Austin), and tell how patriotic customs show freedom: voting, speaking up, choosing one\'s own dreams.',
      routine: 'Write two headings on the board: "the United States" and "Texas." Hand out small cards (the Texas flag, the word "Friendship," the title "The Star-Spangled Banner," the name Austin, a coin showing "In God We Trust"). Each child reads a card aloud and tapes it under its heading. Then play a few lines of each song; children hold up the heading it belongs to.',
      note: {
        mistake: 'Children think the national anthem and a state song are the same thing, or that "Friendship" is a song. Some think Texas is a country of its own, as it was for a few years long ago.',
        words: 'Say: "An anthem is a song for a country. A motto is a few words that a place lives by." Ask: "Which song is the national anthem of the United States? What is the motto of Texas? What does voting show about our country?" On Anthems, Mottoes and Patriotic Customs, children read the box with you, then circle or check.',
        watch: 'Level 1 sorts the Pledge of Allegiance, "The Star-Spangled Banner" and Washington, D.C. (the United States) from the flag with one star and Austin (Texas). Level 2 checks each song and motto: "Friendship" is the motto of Texas (the name Texas comes from a Caddo word for friends), "In God We Trust" the motto of the United States. Level 3 checks what customs show: "liberty and justice for all" celebrates freedom and fairness for every person, voting shows people choose for themselves, and speaking about leaders is the freedom to speak. The child writes a freedom or a way people show love for our country: accept any true one. Outside Texas, put your own state song and motto beside the national ones.',
      },
    },
    '1:folktales-and-legends': {
      title: 'What Folktales and Legends Tell Us',
      objective: 'Children read a folktale or legend (Johnny Appleseed on one copy, the Comanche legend of the bluebonnet on the other) and tell what it explains or remembers and what it shows about the beliefs and traditions of the people who told it.',
      routine: 'Read the story aloud twice. Give small groups six picture cards, one for each sentence (a man walking, a bag of seeds, a young tree, apple trees in a town; or dry land, a doll with blue feathers, blue flowers on the hills, rain) and they put them in order and retell it. Then ask: "Who told this story? What did they care about?" Each group answers with one word: sharing, kindness, giving, rain.',
      note: {
        mistake: 'Children think a legend is a lie or, the other way, that every part happened just as told. Many answer what happens in the story when the question asks what the people who told it cared about.',
        words: 'Say: "A legend is a story people told again and again, long before it was written down. It shows what they believed and cared about." Ask: "What does the bluebonnet legend explain? Why do people still tell the story of Johnny Appleseed?" On What Folktales and Legends Tell Us, children read the story with you (on their own at Level 2), then check.',
        watch: 'Johnny Appleseed: John Chapman was a real man who planted apple trees across the frontier; the story goes with planting trees, its tellers cared about sharing and helping new families, and people tell it to remember kindness and hard work. The bluebonnet: a girl gives the doll she loves to help her people, the rain comes and bluebonnets cover the hills; the legend explains where the bluebonnets came from, teaches "think of others, not only yourself," and is said to be a legend of the Comanche people. Level 3 writes what the story tells about its people: accept sharing, kindness, giving, hard work, the land and the rain. Speak of the Comanche people in the present too: the Comanche Nation lives on today.',
      },
    },
    '1:where-in-the-classroom': {
      title: 'Where Is It in Our Classroom?',
      objective: 'Children read a map of a classroom seen from above and tell where things are with spatial words (just left of, just right of, next to, between), then describe where their own seat or the door is with two place words.',
      routine: 'Play "Where is it?" in the real room: hide a small toy, then give two place words ("next to the bookshelf, left of the window") and a child finds it. Partners take turns hiding and telling. Finish by holding the page map so that it faces the same way as the room: left on the map is then left in the room.',
      note: {
        mistake: 'Children turn the map or their body and flip left and right. "Just left of" means the very next place, but many pick any place on the left; some read "between" as next to one of the two.',
        words: 'Say: "Left and right mean left and right as you look at the map." Ask: "What is just left of the whiteboard? What is between the bookshelf and the reading rug? Where is your seat?" On Where Is It in Our Classroom?, children put a finger on the place the question names, then move one place left or right.',
        watch: 'The two copies have different classroom maps, so the keys differ: on one, the door is just left of the whiteboard and the reading rug is next to the sink; on the other, the whiteboard is just left of the door and the computer is next to the window. Level 2 adds "between" (the teacher\'s desk on both copies, between different pairs). Level 3 writes where the child\'s seat, or the door of our classroom, is with two place words: accept any true description with next to, near, left of, right of, between, behind or in front of. A child who mixes up left and right can hold up the left hand with the thumb out to make an L.',
      },
    },
    '1:texas-us-map-globe': {
      title: 'Texas and the United States on a Map and a Globe',
      objective: 'Children find Texas, the United States, Canada (to the north) and Mexico (south of Texas) on a map, find the United States, South America and the Atlantic and Pacific Oceans on a globe, and write their town, state and country.',
      routine: 'Lay a globe and a large map of North America on the floor. Children take turns placing sticky notes: a star on our town, a T on Texas, a C on Canada, an M on Mexico. Then turn the globe: one child finds the United States, a partner finds an ocean, and both say "north" or "south" for Canada and Mexico. Write the name of our town on the board together.',
      note: {
        mistake: 'Children mix up the town, the state and the country, or think Texas is a country. On the globe, many point to South America for the United States because it is big.',
        words: 'Say: "Our town is in the state of Texas. Texas is one of the 50 states of the United States." Ask: "Which letter marks Mexico? Is Canada north or south of us? Which ocean is on the east side of our country?" On Texas and the United States on a Map and a Globe, read the box with the children, then they circle a letter.',
        watch: 'The letters change from copy to copy and level to level, so mark each page from its own key: on the first Level 1 copy, Texas is B and Mexico C; on the second, Canada is A. On the map the United States is green and Texas orange. Level 2 adds the globe (South America and the United States) and Level 3 the Atlantic and Pacific Oceans. Level 1 asks for My town, My state and My country: help with the town\'s name. This is a Texas page taught to every class: outside Texas, children find a state on the map, then find their own state and write its name; Canada, Mexico and the globe work everywhere.',
      },
    },
    '1:landforms-water-weather': {
      title: 'Landforms, Water, Resources and Weather',
      objective: 'Children sort landforms (a mountain, a hill, a plain, an island), bodies of water (a river, a lake, a bay, an ocean) and weather (a snowstorm, a rainy, windy or sunny day), name resources people use (soil, wind), and describe our own place.',
      routine: 'Give small groups a tray of sand or play dough. They build a mountain, a hill and a flat plain, press a river and a lake into it with a spoon, and pour in a little blue water. They label each part with a card. Then look out of the window: one child tells the weather today and another names a resource people use near the school.',
      note: {
        mistake: 'Children call a sunny day a place, or think a resource is something you buy. Many think an island is a body of water because water is all around it.',
        words: 'Say: "Landforms are shapes of the land. Bodies of water are rivers, lakes and oceans. Weather is what the air is like today. A resource is something from nature that people use." Ask: "What is the Rio Grande? What is the soil where farmers grow cotton?" On Landforms, Water, Resources and Weather, children read the box with you, then circle.',
        watch: 'Level 1 sorts mountains and plains (landforms), oceans and lakes (water) and snowstorms and rainy, windy or sunny days (weather). Level 2 adds Texas questions: the Rio Grande between Texas and Mexico is a river; the soil for cotton and corn and the wind that wind turbines in West Texas turn into electricity are resources. Level 3 adds the Guadalupe Mountains (landforms) and Padre Island (an island, with water all around it), then the child describes our place or names a resource people near us use: accept any true answer. Outside Texas, the questions still teach the words; then name the landforms, water and resources near your school.',
      },
    },
    '1:many-jobs-one-good': {
      title: 'Many Jobs Make One Good',
      objective: 'Children tell what each worker does to bring bread or milk to our table (the farmer, the miller, the baker or the milk plant workers, the truck driver, the cashier), put the steps in order, and tell goods (things people make or grow) from services (work people do for others).',
      routine: 'Give five children a role card and a prop: farmer (a picture of wheat), miller (a bag of flour), baker (a loaf), truck driver (a toy truck), cashier (a toy cash register). They stand in order and pass the loaf down the line, each saying their job: "I grow the wheat." Then mix up the line; the class puts it back in order.',
      note: {
        mistake: 'Children think the store makes the bread, or that the farmer does every step. Some call anything they can touch a good and any worker a service, so a haircut and a toy truck confuse them.',
        words: 'Say: "Goods are things people make or grow. Services are jobs people do for others. It takes many workers to make one good." Ask: "Who grinds the wheat into flour? Who brings the bread to the store? Is a haircut a good or a service?" On Many Jobs Make One Good, children read the box with you, then check, number or circle.',
        watch: 'Level 1 matches the farmer (grows the wheat), the baker (bakes the bread), the truck driver (brings bread to the store), the teacher (helps children learn) and the mail carrier (brings letters). Level 2 numbers the steps from farm to table: wheat, flour, baking, the truck, the cashier; the second copy follows milk: the dairy farmer milks the cows, a truck takes it to the milk plant, workers fill cartons, a truck driver takes it to the store, a cashier sells it. The steps are printed mixed up, so check the numbers against the key. Level 3 adds goods (crayons, a toy truck, an apple) and services (delivering the mail, a haircut, a checkup at the doctor, a bus ride to school).',
      },
    },
    // ================================================================ Grade 2
    '2:why-we-celebrate': {
      title: 'Why We Celebrate: Veterans Day, Memorial Day, Independence Day',
      objective: 'Children tell why we celebrate Veterans Day (to thank everyone who served), Memorial Day (to remember those who died serving our country), Independence Day (America declared its freedom in 1776), Labor Day, Thanksgiving, Texas Independence Day (1836) and Juneteenth (1865), and why a celebration matters to a community.',
      routine: 'Make a strip of the twelve months on the wall. Small groups get a card for one day (a flag on a grave for Memorial Day, a thank-you card for Veterans Day, fireworks for Independence Day, a hard hat for Labor Day, a family meal for Thanksgiving), tape it on its month, and tell the class in one sentence why we celebrate it.',
      note: {
        mistake: 'Children mix up Veterans Day (thanks to everyone who served) and Memorial Day (remembering those who died serving). Some think a celebration is only a day off school or a party.',
        words: 'Say: "Each celebration remembers something important." Ask: "Whom do we thank on Veterans Day? Whom do people remember on Memorial Day? What news reached Galveston on June 19, 1865?" On Why We Celebrate, children read the box with you, then check the best answer.',
        watch: 'Level 1 checks the reason for each day: Labor Day honors working people, Memorial Day remembers the people who died serving our country, Texas Independence Day remembers 1836, Independence Day 1776, and Veterans Day thanks everyone who served. Level 2 names the day from a story: a big meal and thanks (Thanksgiving), cards to people who served (Veterans Day), flags on the graves of soldiers (Memorial Day), the news of freedom in Galveston (Juneteenth). Level 3 writes why one celebration matters, or about a celebration of our community (a fair, a rodeo, a festival). Juneteenth: say plainly that people were enslaved, which was wrong, and that the day celebrates their freedom; it is now a national holiday too. Keep Memorial Day calm and respectful, without war stories. Outside Texas, add your state\'s own days.',
      },
    },
    '2:landmarks': {
      title: 'Landmarks: Monuments and Government Buildings',
      objective: 'Children tell monuments, built to honor people or remember events (the Lincoln Memorial, the San Jacinto Monument, Mount Rushmore, the Martin Luther King, Jr. Memorial), from government buildings, where leaders work (our city hall and county courthouse, the Texas State Capitol, the U.S. Capitol, the White House, the Supreme Court Building), and say why a landmark is important.',
      routine: 'Show photos of six landmarks on the board. Children sort them into two groups with a pointer: "honors someone or remembers an event" and "leaders work here." Then pairs build a landmark of our town from blocks or paper (city hall, a statue, the courthouse) and tell the class what it is and why it matters.',
      note: {
        mistake: 'Children think any big building is a monument, or that Congress makes laws in the White House. Some mix up the Liberty Bell and the Statue of Liberty.',
        words: 'Say: "A monument honors people or remembers events. A government building is where leaders work." Ask: "Where do Texas lawmakers meet? Where do the leaders of our city meet? Why do people build monuments?" On Landmarks, children read the box with you, then check or circle.',
        watch: 'Level 1 checks what each landmark is: the U.S. Capitol (where Congress makes laws), the White House (the home and office of the president), the Texas State Capitol in Austin (where Texas lawmakers meet), the Liberty Bell (a symbol of freedom in Philadelphia), the San Jacinto Monument near Houston (where Texas won its independence). Level 2 sorts monuments from government buildings and asks for the Alamo in San Antonio. Level 3 asks for the Statue of Liberty in New York Harbor and where the governor works (the Texas State Capitol), then the child writes about a landmark of our community or a monument they would build: accept any person or event worth honoring and a reason. Outside Texas, add your state capitol and a local landmark.',
      },
    },
    '2:mayor-governor-president': {
      title: 'Mayor, Governor and President: Elected or Appointed',
      objective: 'Children tell what the mayor (leads our city), the governor (leads Texas) and the president (leads the United States) do and which groups make laws, tell elected officials (chosen by voters) from appointed ones (chosen by a leader), and write the names of our mayor, governor and president today.',
      routine: 'Find today\'s mayor, governor and president with the class on the city, state and White House websites, and write the three names on a chart. Then try both ways of choosing: the class votes between two names for the class plant (elected), and the teacher chooses a helper for the day (appointed). Children say "elected" or "appointed" for each.',
      note: {
        mistake: 'Children think the president leads our city too, or that every official is elected. Some think the governor chooses the mayor.',
        words: 'Say: "Elected means chosen by voters. Appointed means a leader chooses the person." Ask: "Who leads Texas? How does Texas choose its governor? How does a justice get on the U.S. Supreme Court?" On Mayor, Governor and President, children read the box with you, then circle or check, and write the three names.',
        watch: 'Level 1 matches the governor (leads Texas), the city council (makes city laws), the mayor (leads our city), the president (leads the country), Congress (makes the nation\'s laws) and the Texas Legislature (makes Texas laws). Level 2 sorts elected (the mayor, the governor) from appointed (a member of the president\'s cabinet, the city police chief, a Supreme Court justice). Level 3 asks what elected means and how a justice is chosen: the president chooses, and the Senate agrees. Every level asks for the names of today\'s leaders: write them on the board. Say every name with respect and keep the talk on the job, never on whether a leader is liked. Outside Texas, the line asks for the governor of Texas: write that name and your own governor\'s beside it.',
      },
    },
    '2:service-to-community': {
      title: 'Good Citizens Serve the Community',
      objective: 'Children tell good citizenship (helping a new student, planting trees, picking up trash, recycling) from acts that are not (taking from a donation box, making fun of someone), put the steps of a service project in order, and plan one: community service is work done without pay to help others.',
      routine: 'Do a small service project in class time: the class chooses a need (cards for a nursing home, a tidy reading corner for the kindergarten), lists what it needs, does the job and takes a photo. Then children retell the steps in order on five sticky notes: choose, plan, gather, do, share.',
      note: {
        mistake: 'Children think good citizenship means only obeying rules, or that a job counts as service only if someone pays or thanks you. In the steps, many put the doing first and forget the planning and asking for permission.',
        words: 'Say: "Community service is work people do without pay to help others." Ask: "Is taking toys from the donation box good citizenship? What does a class do first in a food drive? What does the teacher ask the city before a park cleanup?" On Good Citizens Serve the Community, children read the box with you, then circle, number or write.',
        watch: 'Level 1 circles good citizenship (helping a new student find the library, planting trees, picking up trash, recycling) or not (taking toys from the donation box, leaving trash, making fun of a new student). Level 2 numbers a food drive (decide to help the food bank, make posters, families bring cans, count and pack, a volunteer takes the boxes) or a park cleanup (choose a park, ask the city for permission, bring gloves and bags, pick up and recycle, share photos). The steps are printed mixed up, and in a new order at Level 3, so check each page against its key. Level 3 plans a service project for our school or community: accept any helping job done without pay and the people it helps.',
      },
    },
    '2:the-two-pledges': {
      title: 'The Two Pledges Line by Line',
      objective: 'Children say the Pledge of Allegiance and the Pledge to the Texas Flag together and tell what each word means (pledge: a promise; allegiance: loyalty; Republic: a country where people choose their leaders; indivisible: cannot be split apart; liberty: freedom; justice: fairness; honor: show respect; thee: you), then explain a line in their own words.',
      routine: 'Cut the two pledges into phrase strips. Each group of four gets two strips; the groups lay all the strips in order on the floor and read each pledge aloud. Then each group explains its strip to the class with a word card ("liberty means freedom") or an action (hand over the heart for "honor").',
      note: {
        mistake: 'Children think "Republic" is a place or a person and "indivisible" means invisible. Some think "one and indivisible" means Texas has only one city.',
        words: 'Say: "A pledge is a promise. Allegiance is loyalty. In a Republic, people choose their leaders." Ask: "What does liberty and justice for all mean? What does one and indivisible say about Texas? What does Honor the Texas flag mean?" On The Two Pledges Line by Line, children say the pledges with you, then check or circle.',
        watch: 'Level 1 asks which words come from the Pledge of Allegiance ("with liberty and justice for all"), what they mean (freedom and fairness for every person) and what "one and indivisible" says about Texas: it is one state that stays together. Level 2 circles the meaning of liberty, allegiance, Republic, indivisible and pledge. Level 3 writes what "with liberty and justice for all" or "Honor the Texas flag" means: accept freedom and fairness for every person, or showing respect (stand, face the flag, hand over the heart). The Texas pledge is said in Texas schools; classes outside Texas may use it to learn about a state pledge, or skip it. A child whose family asks may stand quietly instead of saying a pledge; respect that choice.',
      },
    },
    '2:patriotic-songs': {
      title: '"The Star-Spangled Banner" and "America the Beautiful"',
      objective: 'Children sing or read the first verse of "America the Beautiful" and of "The Star-Spangled Banner," tell what their hard words mean and what each song is about, who wrote them (Katharine Lee Bates; Francis Scott Key in 1814), which one is the national anthem, and how people stand when it is played.',
      routine: 'Sing "America the Beautiful" while children hold up drawings for its lines: a big sky, a wheat field, purple mountains, a flat plain with fruit trees, two seas. Then play the national anthem: children stand, face the flag, put the right hand over the heart, and afterward say what was "still there" after the night: the flag.',
      note: {
        mistake: 'Children think "America the Beautiful" is the national anthem, or that "amber waves of grain" are ocean waves. Many cannot picture the old words of the anthem ("ramparts," "perilous") and stop listening.',
        words: 'Say: "The Star-Spangled Banner is our national anthem. Francis Scott Key wrote it in 1814, when he saw our flag still flying after a night of battle." Ask: "What does from sea to shining sea mean? What are amber waves of grain? What was still there after the night?" Children read or sing the verse with you, then check.',
        watch: 'Level 1 asks about "America the Beautiful": from sea to shining sea is from the Atlantic Ocean to the Pacific, amber waves of grain are fields of wheat moving in the wind, spacious skies are big, wide skies, brotherhood is people treating each other like family, and the song is mostly about the beauty of the land. Level 2 asks about the anthem: by the dawn\'s early light (the first light of morning), the flag still flying after a battle in 1814, how people stand for it, and whom the last line names (the United States). Level 3 adds Katharine Lee Bates (Pikes Peak) and "Texas, Our Texas," the state song of Texas; outside Texas, name your state song too. Talk about the flag that stayed up, not the fighting. A child whose family asks may stand quietly instead of singing or putting a hand over the heart; respect that choice.',
      },
    },
    '2:class-vote-tally': {
      title: 'A Class Vote in Tally Marks',
      objective: 'Children read a class vote in tally marks (the most and the fewest votes, how many more, how many in all, whether a choice got more than half) and tell why voting is a fair way for a group to decide: everyone has a say, each vote counts the same, and the group accepts the result.',
      routine: 'Hold a real class vote on a small question with three choices (the next read-aloud, a game for recess). Each child votes once on a slip of paper in a box; two children read the slips aloud while the class makes tally marks on the board in bundles of five. Count together, name the winner, and ask: "Did it get more than half of the votes?"',
      note: {
        mistake: 'Children count a bundle of five as one vote, or miss the fifth mark that crosses the four. Many think the winner always has more than half; a choice can win with the most votes and still have less than half.',
        words: 'Say: "Each child votes once, and each vote counts the same. The choice with the most votes wins." Ask: "Which choice got the fewest votes? How many children voted in all? Why might a class vote on secret paper ballots?" On A Class Vote in Tally Marks, children count the marks in fives, then circle or check.',
        watch: 'Copy 1 votes on a book (dinosaurs, outer space, ocean animals), copy 2 on a field trip (the zoo, the science museum, the farm), and the tallies change from level to level, so use each page\'s own key. Level 2 adds why ballots are secret (so each child can choose freely), how a class knows the winner, who votes for president (citizens 18 years old and older) and why each child gets one vote (so the vote is fair to everyone). Level 3 asks whether the winner got more than half of all the votes (no, on both copies), then the child writes two reasons voting is fair, or a new class question with three choices. After a real vote, talk with the children whose choice lost: they still had a say, and the group accepts the result.',
      },
    },
    '2:symbols-of-freedom': {
      title: 'Symbols of Freedom, Individualism and Inventiveness',
      objective: 'Children tell what American symbols, customs and celebrations are (the flag, the Liberty Bell, the Statue of Liberty, Uncle Sam, Fourth of July fireworks) and which idea each shows: freedom (to speak, worship, vote and choose), individualism (each person can be themselves and follow their own dreams) or inventiveness (making new things and finding new ways).',
      routine: 'Put three posters on the wall: a torch (freedom), footprints going different ways (individualism), a light bulb (inventiveness). Read picture cards aloud (a science fair, the Statue of Liberty, the Liberty Bell, a rocket at Space Center Houston, a child who dreams of being a vet) and children walk to the poster the card fits, then say why in one sentence.',
      note: {
        mistake: 'Children think individualism means being alone or selfish, and inventiveness means only famous inventors. Some think a symbol has to be a picture, not a custom or a celebration.',
        words: 'Say: "Freedom means people may speak, worship, vote and choose. Individualism means each person can be themselves. Inventiveness means making new things." Ask: "Which idea does the Statue of Liberty show? Which idea does a science fair show? Why does a voter choose in private?" On the page, children read the box with you, then check or circle.',
        watch: 'Level 1 checks what each one is: fireworks celebrate our country\'s birthday, Uncle Sam stands for the United States, the Liberty Bell is a symbol of freedom, and the flag has 50 stars for the states and 13 stripes for the first colonies. Level 2 circles the idea: a science fair, the Saturn V rocket at Space Center Houston and the Wright brothers\' first airplane show inventiveness; the Statue of Liberty, the Liberty Bell and the Fourth of July show freedom; choosing any job shows individualism. At Level 3, a voter choosing in private, on his or her own, is keyed individualism (the choices are individualism and inventiveness); if a child says freedom, agree that voting is a freedom too. The child then writes about a symbol or invents one: accept any idea that fits, with a reason.',
      },
    },
    '2:marshall-rangel-roosevelt': {
      title: 'Thurgood Marshall, Irma Rangel and Theodore Roosevelt',
      objective: 'Children tell what three people did for Texas and the nation: Thurgood Marshall fought unfair laws that kept students apart and became the first African American justice of the U.S. Supreme Court; Irma Rangel was the first Mexican American woman elected to the Texas House and helped more students go to college; Theodore Roosevelt protected land as national forests and parks.',
      routine: 'Make three stations with an object each: a toy gavel (Marshall), a college pennant and a rolled-up diploma (Rangel), a pine cone and a park map (Roosevelt). Groups visit each station, read the person\'s card together and add one sticky note: "This person helped by ..." Then the class reads the notes aloud.',
      note: {
        mistake: 'Children think Marshall was a president, or that Roosevelt planted the forests himself. Many do not know that laws once kept Black and white students apart and think it was a school rule.',
        words: 'Say: "Long ago, unfair laws kept Black and white students in separate schools. Thurgood Marshall, a lawyer, worked to change those laws." Ask: "How did Marshall help Texas? What did Irma Rangel work for? What land did Theodore Roosevelt protect?" On the page, children read the box or the story with you, then check.',
        watch: 'Level 2 reads a story: on copy 1, Marshall helped Heman Sweatt win the right to study at the University of Texas law school (1950), won Brown v. Board of Education (1954) and became a Supreme Court justice (1967), and the word for his work is fairness; on copy 2, Rangel, born in Kingsville, was a teacher, a lawyer and a lawmaker, the first Mexican American woman in the Texas House (1976), and wrote the law that lets the top students of every Texas high school go to a state university. Level 3 writes two true things the person did. Say plainly that separate schools were unfair and that Marshall changed the laws in court. Outside Texas, Rangel shows how a state lawmaker can help students.',
      },
    },
    '2:good-citizens-in-history': {
      title: 'Good Citizens: Revere, Adams, the WASPs, the Code Talkers, Truth',
      objective: 'Children tell how people in history showed good citizenship: Paul Revere warned his neighbors in 1775, Abigail Adams asked leaders to make fair laws for women, the WASPs flew military planes in World War II, the Navajo Code Talkers sent secret messages in their own language, and Sojourner Truth freed herself from slavery and spoke out for the rights of all people.',
      routine: 'Make five cards, one for each person or group, with a picture clue: a lantern, a letter and a quill, a pilot\'s wings, a radio, a speaker\'s stand. Pairs draw a card and tell the class what that person or group did and which trait it shows (courage, fairness, service). Then the class names one good citizen of our school or community and what that person does.',
      note: {
        mistake: 'Children think good citizens must be famous or soldiers. Some think the Code Talkers used a secret alphabet rather than their own Navajo language, or that someone else freed Sojourner Truth.',
        words: 'Say: "Good citizens are brave, honest and fair, and they help their community." Ask: "Why could the enemy not understand the Code Talkers\' messages? What did Abigail Adams want? Where in Texas did the WASPs learn to fly?" On Good Citizens, children read the box with you, then check.',
        watch: 'Level 1 matches each person or group to what they did. Level 2 checks that the Code Talkers used the Navajo language in a secret code, that the WASPs trained at Avenger Field in Sweetwater, Texas, that Abigail Adams wanted fair laws for women ("Remember the ladies") and that all of them showed courage to help others. Level 3 writes how one of them showed good citizenship, or about a good citizen of our community today: accept any true deed and the trait it shows. Keep the war in the background: the page is about service, not fighting. Say that slavery was wrong and that Sojourner Truth spoke for the rights of all people. The Navajo Nation lives on today; speak of it in the present too.',
      },
    },
    '2:technology-then-now': {
      title: 'Technology Then and Now',
      objective: 'Children sort what technology is used for (communication: a letter, a telephone, e-mail, a video call; transportation: a train, a car, a school bus; recreation: a video game, a playground, a movie theater) and tell how inventions changed the way people meet their needs (the washing machine, the stove, the tractor, the refrigerator, vaccines).',
      routine: 'Put three baskets on the floor labeled communication, transportation and recreation. Hand out objects and pictures (an envelope, a toy phone, a toy train, a toy car, a ball, a game controller). Children drop each one in its basket and say what it is for. Then pairs take a then-and-now pair (a wagon and a car, a washboard and a washing machine) and tell how life changed.',
      note: {
        mistake: 'Children think recreation means only sports, or that a school bus is communication because children talk on it. Many think technology means only computers and screens.',
        words: 'Say: "Communication is how people share news. Transportation is how people and things move. Recreation is what people do for fun." Ask: "What is a video call for? How did the tractor help farmers? How did people travel over land before cars?" On Technology Then and Now, children read the box with you, then circle or check.',
        watch: 'Level 1 sorts six things into communication, transportation and recreation. Level 2 adds a newspaper and a basketball game, and checks how inventions help meet needs: the washing machine cleans clothes with less work, a vaccine protects people from sickness, the tractor helps farmers grow more food, the stove cooks food without a wood fire. Level 3 checks that people send quick messages by e-mail or text, that electric lights let people play ball games and read at night, that the refrigerator keeps food fresh longer, and that before cars most people traveled on foot, on horses and in wagons; then the child writes how one invention changed life: accept any true change.',
      },
    },
    '2:past-present-future': {
      title: 'Past, Present and Future',
      objective: 'Children sort sentences into past, present and future by their time words (long ago, last summer, yesterday; now, this year; next year, someday), tell historical times (long ago, before we were born) from present times, and put events in order by their years.',
      routine: 'Lay three hoops on the floor labeled past, present and future. Read a sentence card ("Yesterday I ate pancakes." "Someday people may live on Mars.") and a child places it in a hoop, pointing to the time word. Then four children each hold a card with a year (1775, 1860, 1876, today) and line up from the oldest to the newest.',
      note: {
        mistake: 'Children decide by the picture in their head, not the time word, so "This year I am in second grade" lands in the past. Many think historical times means anything before today, even last summer.',
        words: 'Say: "The past already happened. The present is now. The future has not happened yet. Historical times are long ago, before we were born." Ask: "Which word tells you it is the future? Is a video call with Grandpa historical or present times? Which came first, 1836 or 1903?" On Past, Present and Future, children read the box with you, then circle or number.',
        watch: 'Level 1 sorts six sentences: 1836, last summer, yesterday and long ago are past; right now and this year are present; next week, next year and someday are future. Level 2 adds historical times (cowboys on the Chisholm Trail, pioneers in covered wagons, a one-room schoolhouse with slates) and present times (a tablet, e-mail, a video call, the International Space Station). Level 3 numbers four events by their years: travel from San Jacinto (1836) to the Chisholm Trail (1870s), the first airplane (1903) and the Moon landing (1969); or news from Paul Revere (1775) to the Pony Express (1860), the telephone (1876) and cell phones today. The child writes three sentences, past, present and future: accept any with the right time words.',
      },
    },
    '2:make-a-timeline': {
      title: 'Read and Make a Timeline',
      objective: 'Children read a timeline from left (earlier) to right (later): which event came first or later, the year of an event, and how many years apart two events are; then they make a timeline of their own life or of our school year.',
      routine: 'Stretch a rope across the room as a timeline and clip on five year cards in order. Children take an event card ("Texas joins the United States, 1845") and clip it at its year. Then two children stand at two events and the class counts on from the earlier year to the later one, by hundreds, then tens, then ones (1865 to 1965 is 100 years; 4 more to 1969 makes 104). Last, each child puts three drawings of their own life in order on a paper strip.',
      note: {
        mistake: 'Children think the event named first in the question happened first, or read the line from right to left. To find the years between two events, many count the marks on the line instead of counting on from one year to the other.',
        words: 'Say: "A timeline shows events in the order they happened, from earlier on the left to later on the right." Ask: "Which came first? In what year did Texas join the United States? How many years after Juneteenth did Houston guide the Moon landing?" On Read and Make a Timeline, children put a finger on each event, then check or circle.',
        watch: 'Copy 1 is a Texas timeline: Texas wins independence (1836), joins the United States (1845), Juneteenth in Galveston (1865), the State Capitol opens in Austin, and Houston guides the Moon landing (1969, 104 years after Juneteenth). Copy 2 is a travel timeline: a railroad crosses the country (1869), the first airplane flight (1903), the Model T goes on sale (61 years before the Moon walk), people walk on the Moon (1969) and the first space shuttle flight (112 years after the railroad). Level 3 makes a timeline of the child\'s own life (three years) or of our school year (three months): accept any three in order with an event for each. A child who does not know the years of their own life can make the school-year timeline.',
      },
    },
    '2:map-key-route': {
      title: 'A Map With a Key and a Route',
      objective: 'Children read a town map and its key (home, school, store, park, fire station, library, street, route), tell where a route starts, where it ends and which place it passes, and make a map of their own with a key and a route.',
      routine: 'Build a town on the floor with blocks and paper signs (home, school, store, park, fire station, library) and streets of masking tape. A child walks a route from home to school while the class names each place passed. Then pairs draw the route on paper with a dashed line, a dot for the start and an arrow for the end, and add a key.',
      note: {
        mistake: 'Children think the key is part of the town, or let the route cut through buildings. Some mix up the start (the dot) and the end (the arrow).',
        words: 'Say: "A map key tells what each symbol means. A route is the way from one place to another." Ask: "Where does the route start? Where does it end? Which place does it go past on the way?" On A Map With a Key and a Route, children find each symbol in the key, then trace the red dashed line with a finger before they circle.',
        watch: 'On both copies the route starts at home (the dot), ends at school (the arrow) and passes the park; the two maps place the buildings differently. Level 3 asks the child to make a map of their home with the route from the bed to the front door, or of our school with the route from our classroom to the cafeteria, each with a key: accept any map seen from above with a route and a key. Homes are of many kinds: an apartment, or a bedroom shared with others, is drawn the same way. A child who would rather not draw their home may draw the school.',
      },
    },
    '2:capitals-and-neighbors': {
      title: 'Find Texas, Austin, Washington, D.C., Canada and Mexico',
      objective: 'Children find Texas, Austin (the capital of Texas), the United States, Washington, D.C. (the capital of the United States), Canada (to the north) and Mexico (to the south) on a map and a globe, write our community, our state and its capital, our country and its capital, and describe where we live.',
      routine: 'Make a giant floor map with tape: the outline of the United States, Texas inside it, Canada above and Mexico below. Children stand where you name ("Stand in the state whose capital is Austin." "Stand in our neighbor to the north.") and put a star sticker on Austin and on Washington, D.C. Then they find the same places on the globe.',
      note: {
        mistake: 'Children think Austin is the capital of the United States, or that Washington, D.C., is in the state of Washington. Many mix up north (Canada) and south (Mexico) on the globe.',
        words: 'Say: "Austin is the capital of Texas. Washington, D.C., is the capital of the United States. Canada is our neighbor to the north and Mexico our neighbor to the south." Ask: "Which letter marks Austin? Which country borders the United States to the north? Where is our community?" Read the box with the children, then they circle a letter and write.',
        watch: 'The letters change from copy to copy and level to level, so mark each page from its own key. On the map, Texas is orange and the two capitals are black dots. Level 1 asks the child to write our community, our state and its capital (Texas, Austin) and our country and its capital (the United States, Washington, D.C.): help with the community\'s name. Level 2 adds the capitals and the globe; Level 3 adds South America and the United States on the globe and a sentence: our community is in Texas, in the United States, which borders Mexico to the south and Canada to the north. This is a Texas page taught to every class: outside Texas, children also write their own state and its capital; the rest works everywhere.',
      },
    },
    '2:producers-consumers': {
      title: 'Producers and Consumers',
      objective: 'Children tell producing (making goods or giving services: a farmer grows peaches, a dentist cleans teeth, a bus driver drives riders) from consuming (buying or using goods and services: buying peaches, riding the bus, borrowing a library book) and explain how most people are both.',
      routine: 'Give each child a job card (baker, bus driver, farmer, dentist) and a shopping card (shoes, bread, a bus ride, a toothbrush). When you call "Work!" children act out their job and say "I am a producer"; when you call "Shop!" they act out buying and say "I am a consumer." Then each child finds a partner whose job made what they bought.',
      note: {
        mistake: 'Children think a person is either a producer or a consumer, never both, or that only factories produce. Many think borrowing a library book is not consuming because no money is paid.',
        words: 'Say: "A producer makes goods or gives services. A consumer buys or uses goods and services. Most people are both." Ask: "When the bus driver drives the bus, what is she? When she eats lunch at a cafe, what is she now? How are you a consumer?" On Producers and Consumers, children read the box with you, then circle or check.',
        watch: 'Level 1 sorts producing (a farmer grows peaches, a dentist cleans teeth, Ben sells lemonade he made) from consuming (buying peaches or a toy truck, riding the city bus, borrowing a library book). Level 2 asks what the bus driver is when she drives (a producer) and when she eats lunch (a consumer), and what Ms. Diaz is when she bakes bread and then buys flour (both). Level 3 adds a class bake sale (a producer) and why most grown-ups are both, then the child writes how a grown-up they know, or they themselves, can be a producer and a consumer. Not every grown-up has a paid job: accept caring for others or volunteering as giving services.',
      },
    },
    '2:earn-spend-save': {
      title: 'Earn, Spend or Save',
      objective: 'Children tell earning (being paid for work, selling lemonade), spending (paying the rent, buying groceries or a comic book) and saving (a piggy bank, the bank, birthday money kept for a bike), solve money problems about saving and spending, and choose wisely when there is not enough money for everything.',
      routine: 'Give each child ten paper dollars for a class job. Set up a small store table and a savings jar with a picture of a $20 kite on it. Children decide how much to spend now and how much to put in the jar, and say their choice: "I spend $3 on a pencil and save $7 for the kite." Then count together how many weeks of saving the kite would take.',
      note: {
        mistake: 'Children think saving means never buying, or that putting money in the bank is spending. In the problems, many add the savings to the money instead of taking them away.',
        words: 'Say: "People earn money by working. They can spend it or save it for later." Ask: "Ana gets $10 and saves $5. How much is left to spend? Lucas saves $3 a week for a $12 kite. How many weeks? Jake has $8 and wants a $20 game: what is a good choice?" On Earn, Spend or Save, children read the box with you, then circle or check.',
        watch: 'Level 1 sorts earning (selling lemonade, being paid for walking a dog, Dad paid for his work), spending (the rent, groceries, a comic book) and saving (a piggy bank, the bank, birthday money kept for a bike). Level 2 solves two problems: what is left after saving, and how many weeks of saving buy a kite. Level 3 solves three problems and checks the best choices: Jake saves until he has $20; most grown-ups earn money by working at a job; with $5 for a book or a toy, Mia must choose one; spending everything on candy means Leo cannot buy the bike soon. Keep the talk on choices, never on how much money a family has; the paper money of the routine keeps it fair.',
      },
    },
    '2:resource-to-product': {
      title: 'From Natural Resource to Product',
      objective: 'Children match natural resources to products (sand to glass, wood to paper, oil to crayon wax, wheat to bread, milk to cheese, cotton to a T-shirt), put in order the steps that turn cotton into a T-shirt or a tree into paper, and trace a product or a food they use.',
      routine: 'Pass around a cotton ball, a piece of cotton cloth and a T-shirt, then a twig, a lump of soaked, mashed paper and a clean sheet of paper. Small groups lay five step cards for one product in order and act them out (grow the cotton, the gin takes out the seeds, spin and weave, cut and sew, sell). Then each group traces a pencil or a juice box back to its resource.',
      note: {
        mistake: 'Children think products start at the store or the factory, or that cotton grows as cloth. Some think crayon wax comes from bees or glass from ice.',
        words: 'Say: "A natural resource is something from nature that people use. Workers change it into a product step by step." Ask: "Which product comes from sand? What does a cotton gin do? What happens at the paper mill?" On From Natural Resource to Product, children read the box with you, then circle or number.',
        watch: 'Level 1 matches sand to glass, wood to paper, oil to crayon wax, wheat to bread, milk to cheese and cotton to a T-shirt. Level 2 numbers the steps: a farmer grows cotton, a cotton gin takes out the seeds, a factory spins thread and weaves cloth, workers cut and sew T-shirts, a store sells them; or workers cut down trees, trucks carry the logs to a paper mill, the mill grinds the wood into pulp, machines press and dry it into paper, a store sells notebooks. The steps are printed mixed up, in a new order at Level 3, so check each page against its key. Level 3 traces a thing or a food the child uses: accept a real product, its resource and two steps in a sensible order.',
      },
    },
    // ================================================================ Grade 3
    '3:community-builders': {
      title: 'Community Builders: L\'Enfant, Banneker, Franklin and Boone',
      objective: 'Children tell how people shaped communities: Pierre-Charles L\'Enfant drew the plan of Washington, D.C., Benjamin Banneker helped survey its boundary, Benjamin Franklin started a library, a fire company and a hospital in Philadelphia, Daniel Boone opened a trail for new towns in Kentucky, the Founding Fathers created a new nation, and Stephen F. Austin led settlers to Texas.',
      routine: 'Give small groups a large sheet of paper, a ruler and a string. They plan a new town for our class: wide streets, a square, and places for a library, a fire station and a city hall, then measure and mark the town\'s edge with the string. Each group then says which builder on the page did a job like theirs: planning (L\'Enfant), measuring (Banneker) or starting services (Franklin).',
      note: {
        mistake: 'Children think one person built a whole city with their own hands, or that the Founding Fathers founded towns. Many mix up L\'Enfant, who drew the plan, and Banneker, who measured and marked the land.',
        words: 'Say: "A community needs a plan, services and people who start new places." Ask: "Why did the new capital need a plan? What did Benjamin Banneker help do? How did Franklin help people get books?" On Community Builders, children read the box or the story with you, then check.',
        watch: 'Level 1 matches each one: Austin led settlers to Texas in the 1820s, Boone opened the Wilderness Road and helped found Boonesborough, the Founding Fathers created a new nation with the Declaration of Independence and the Constitution. Level 2 reads a story: planning the capital (1790), or Franklin\'s Philadelphia (a library in 1731, a volunteer fire company in 1736, a hospital, a school that became a university, faster mail). Level 3 writes two true things one of them did. Banneker was an African American scientist. If children ask, say plainly that new towns grew on land where American Indian nations already lived.',
      },
    },
    '3:cultural-celebrations': {
      title: 'Cultural Celebrations Compared',
      objective: 'Children tell why cultural celebrations of Texas communities are important (Diez y Seis de Septiembre, Cinco de Mayo, Lunar New Year, Juneteenth, Wurstfest), read a table to compare two celebrations (when, what it marks, customs, colors, where it began), and compare one with a celebration of our own community.',
      routine: 'Draw a table on the board: rows "when," "what it marks" and "customs," a column for each of two celebrations. Small groups place picture cards (a red envelope, a lion mask, a mariachi hat, a polka dancer, a picnic basket) in the right box. Then the class compares a celebration of ours with one from the table in two circles.',
      note: {
        mistake: 'Children think Cinco de Mayo is Mexico\'s independence day (that is Diez y Seis, September 16), or that a celebration belongs only to the families it comes from. Some read along the wrong row.',
        words: 'Say: "Communities hold cultural celebrations to remember their history and share their traditions." Ask: "Why do families give red envelopes at Lunar New Year? Which celebration remembers 1810? Why is Juneteenth important to Texas?" Children read the box or the table with you, then check or circle.',
        watch: 'Level 1 checks why each is important: red envelopes wish good luck for the new year, Cinco de Mayo remembers a Mexican army\'s victory at the Battle of Puebla in 1862, Diez y Seis remembers Mexico\'s call for independence in 1810, and Juneteenth the day in 1865 when enslaved people in Texas learned of their freedom. Level 2 reads a table: Lunar New Year (red and gold, lion dances) and Diez y Seis (mariachi music, the shout of independence); or Juneteenth (began in Galveston, readings of the freedom order) and Wurstfest (New Braunfels, ten days, polka music). Level 3 compares a celebration of our community with one of them: accept any true details. Children share their family\'s celebrations only if they wish; every celebration is welcome.',
      },
    },
    '3:breakthroughs': {
      title: 'Breakthroughs: Computers, Pasteurization and Vaccines',
      objective: 'Children tell what scientists and inventors created or discovered (Jonas Salk the first safe polio vaccine, Louis Pasteur that heating kills germs in drinks, Cyrus McCormick the reaper, Bill Gates helping bring computers into homes, Jack Kilby the microchip in Dallas) and how computers, pasteurization and vaccines changed communities.',
      routine: 'Set up three stations, each with a card and an object: a milk carton that says "pasteurized," an old computer keyboard, a picture of a school nurse\'s office. Groups visit each station and write on a sticky note one way that breakthrough changed life in a community. Read the notes aloud and sort them under computers, pasteurization and vaccines.',
      note: {
        mistake: 'Children think one person invented the computer, or that pasteurized milk has something added to it instead of being heated. Some think a vaccine cures a sick person rather than protecting a healthy one.',
        words: 'Say: "A breakthrough is a discovery or an invention that changes how people live." Ask: "Why do dairies heat milk? How did the polio vaccine change communities? What did Jack Kilby invent in Dallas?" On Breakthroughs, children read the box with you, then check or circle.',
        watch: 'Level 1 checks what each person created or discovered (Carver and Bell are there too). Level 2 circles the breakthrough behind each change: safe milk for whole cities and juice that travels far (pasteurization); stores ordering in seconds, research online and video calls (computers); a disease that stops spreading, shots before school and polio almost gone (vaccines). Level 3 checks that the polio vaccine meant far fewer children got sick or lost the use of their legs, that dairies heat milk to kill germs, that the reaper let farmers harvest more grain with fewer workers, and that Kilby invented the microchip; then the child writes two ways a breakthrough changed communities. Never ask whether a child has had a shot.',
      },
    },
    '3:timeline-decades': {
      title: 'Year, Decade and Century',
      objective: 'Children read a timeline to find the year, the decade and the century of an event, tell which came first, count the years between two events, and know that a decade is 10 years and a century 100 years, and that the 1840s are the years 1840 to 1849.',
      routine: 'Make a floor timeline of masking tape from 1700 to 2000, with a small mark every ten years and a big one at each hundred. A child stands on the year of an event card (Texas wins independence, 1836; Bell\'s telephone, 1876), then steps back to the start of its decade and says "the 1830s." Two children stand on two events and the class subtracts to find the years between them.',
      note: {
        mistake: 'Children say a year in the 1800s is in the eighteenth century, or call 1836 "the 1830" without the s. Many count the marks on the line to find the years between two events instead of subtracting the years.',
        words: 'Say: "A decade is 10 years. A century is 100 years. The years 1800 to 1899 are the 1800s." Ask: "In which decade did Texas become a state? In which century did oil gush at Spindletop? How many years after Bell\'s telephone was the first airplane flight?" On Year, Decade and Century, children find each event on the timeline with a finger, then circle or check.',
        watch: 'Copy 1 is "Texas through time": San Antonio is founded (the 1710s), Texas wins independence (1836), Texas becomes a state (the 1840s, 9 years later, in the 1800s), oil gushes at Spindletop (the 1900s). Copy 2 is "Inventions through time": McCormick\'s reaper (the 1830s), Bell\'s telephone (1876, the 1870s), the first airplane flight (the 1900s, 27 years after the telephone), the polio vaccine declared safe (1955). Level 2 adds the years in a century and a decade and the century of 1886 (the 1800s); Level 3 the decades in a century (10) and the years of the 1840s. The page names centuries as "the 1800s" and "the 1900s"; say "the nineteenth century" too, so children meet both names. Careful with 1901 and 1903: "the 1900s" names both the decade 1900 to 1909 and the century 1900 to 1999, so read whether the question asks for the decade or the century.',
      },
    },
    '3:budget': {
      title: 'Earn, Spend, Save, Donate and Make a Budget',
      objective: 'Children tell earning, spending, saving and donating money, solve problems about what is left to spend after saving and donating and how many weeks of saving a goal takes, and make a simple budget whose parts add up to the whole amount.',
      routine: 'Give each group $20 in paper money and three envelopes labeled spend, save and donate. Groups agree how to split the money, write the amount and a purpose on each envelope, and check that the three amounts add up to $20. Then each group shows its plan, and the class finds two different budgets that both add up.',
      note: {
        mistake: 'Children take away the savings but forget the donation, or make a budget whose parts add up to more than the whole. Some think donating can only mean giving things, never money.',
        words: 'Say: "A budget is a plan for money: how much to spend, how much to save and how much to give. The parts add up to the whole amount." Ask: "Ben earns $20, donates $1 and saves $4. How much is left to spend? Sofia saves $5 a week for a $20 book set. How many weeks?" On the page, children read the box with you, then circle and write.',
        watch: 'Level 1 sorts earning (paid for driving a truck or mowing a lawn), spending (a haircut, a backpack), saving (the bank each month, money put aside for an emergency) and donating (to the food bank, to families after a flood). Level 2 adds selling bracelets (earning) and solves three problems: what is left after saving, what is left after donating and saving, and how many weeks of saving reach a goal. Level 3 solves two and makes a budget for $20 of birthday money or $30 earned walking dogs: accept three amounts that add up to the total, with some money saved and a purpose for each. Not every child gets birthday money or an allowance: the budget is a pretend one, so keep the talk on the plan.',
      },
    },
    '3:supply-demand-scarcity': {
      title: 'Supply, Demand and Scarcity',
      objective: 'Children tell scarcity (not enough for everyone who wants it: bottled water after a storm, too little water in a drought, cookies sold out) from enough for everyone, and explain how supply and demand change a price: high demand and low supply push it up, plenty and low demand push it down.',
      routine: 'Run a two-round market with paper money and stickers. In round one, put out twenty stickers for ten buyers; in round two, only three stickers for the same ten buyers. Buyers raise their hands with a price, and the highest offer gets each sticker. Afterward ask: "When were the stickers scarce? What happened to the price? What choices did people have to make?"',
      note: {
        mistake: 'Children think a price goes up only because a store is greedy, or that scarcity means there is none at all. Many think that a lot of something always makes the price go up.',
        words: 'Say: "Supply is how much there is. Demand is how much people want it. Scarcity means there is not enough for everyone who wants it." Ask: "After a storm, the store runs out of bottled water: is it scarcity? What happens to the price when a freeze ruins the orange trees? Why?" On Supply, Demand and Scarcity, children read the box with you, then circle.',
        watch: 'Level 1 sorts scarcity (bottled water after a storm, a drought, cookies sold out by noon) from enough for everyone (a pencil for every child, a computer for each student). Levels 2 and 3 ask what will most likely happen to the price: up when many want something and there is little of it (a new holiday toy, oranges after a freeze, concert tickets, bread when a storm closes the roads), down when there is plenty and few want it (leftover decorations, ice cream in winter, a huge peach harvest). Level 3 writes an example of scarcity and the choice it forces, or what happens to the price of a toy many children want. "Most likely" matters: prices usually move this way, not always.',
      },
    },
    '3:business-founders': {
      title: 'People Who Started Businesses: Ford, Walton and Texas Entrepreneurs',
      objective: 'Children tell what entrepreneurs started (Henry Ford a car company, Sam Walton the first Walmart, Madam C. J. Walker a hair-care company, Mary Kay Ash a beauty company in Dallas, Michael Dell a computer company in Austin, Herb Kelleher Southwest Airlines) and how new businesses help a community: they make goods and services and give people jobs.',
      routine: 'Hold a class business fair: small groups invent a business that meets a need at school (a pencil-sharpening service, a lost-and-found map), give it a name, and tell what it sells, who will buy it and what jobs it makes. The class asks each group one question. Then each group finds the person on the page whose business met a need most like theirs.',
      note: {
        mistake: 'Children think an entrepreneur must be rich before starting, or that a business helps only its owner. Some mix up the person and the company name (Walton and Walmart, Ash and Mary Kay).',
        words: 'Say: "An entrepreneur starts a new business and takes a risk." Ask: "Where did Michael Dell start his company? What did Henry Ford use to make cars faster and cheaper? How do new businesses help a community?" On People Who Started Businesses, children read the box with you, then check.',
        watch: 'Level 1 checks what each person started: Ford a car company whose cars many families could buy, Walton the first Walmart (Rogers, Arkansas, 1962), Walker a hair-care company, Ash a beauty company in Dallas (1963), Dell a computer company in his college dorm room in Austin, Kelleher Southwest Airlines with a partner. Level 2 asks where Dell started (his dorm room at the University of Texas), why families shopped at Walton\'s stores (low prices) and how new businesses help a community (they make goods and services and give people jobs). Level 3 adds Ford\'s moving assembly line, then the child plans a business or tells how one person\'s business changed the way people live. Speak of the companies as history, never as advertising.',
      },
    },
    '3:consent-of-the-governed': {
      title: 'Consent of the Governed',
      objective: 'Children tell what "consent of the governed" means (a government gets its power from the people it governs, as the Declaration of Independence says), sort examples of consent from no consent, and explain why it is fair that people choose their own leaders.',
      routine: 'Try two ways of making a recess rule. First the teacher announces a rule without asking anyone. Then the class proposes two rules and votes. Ask: "Which way gave you a say? Which rule will you follow more gladly? What can we do next week if the rule does not work?" Children answer: vote again.',
      note: {
        mistake: 'Children think consent means everyone must agree, or that any leader who is in charge has the people\'s consent. Many think a vote happens once and leaders stay forever.',
        words: 'Say: "Consent of the governed means a government gets its power from the people. People give their consent by voting, and they can vote for someone else next time." Ask: "Which document says this? What can voters do if a leader does a poor job? How is our class vote like consent of the governed?" On Consent of the Governed, children read the box with you, then circle or check.',
        watch: 'Level 1 sorts consent of the governed (voters choose a governor, voters approve a new library, the class votes on its recess rules) from no consent (a ruler forever, a ruler who takes power by force, a king who makes laws without asking, a leader who stops all elections). Level 2 checks the document (the Declaration of Independence), the meaning (the people agree to the government and choose its leaders), how citizens give consent (by voting in elections) and how a class vote is like it (the people who follow the rules choose them). Level 3 asks what voters can do about a poor leader (vote for someone else in the next election), then the child writes two reasons choosing leaders is fair, or an example from our class or school. Never use a party or a leader of today as an example.',
      },
    },
    '3:nonprofits-civic-groups': {
      title: 'Nonprofits and Civic Groups Serve the Common Good',
      objective: 'Children tell how nonprofit and civic groups serve the common good (the American Red Cross after disasters, a food bank, an animal shelter, Habitat for Humanity, the Lions Club, the PTA), tell a nonprofit from a business for profit, and plan how our class could help one.',
      routine: 'Sort name cards (the Red Cross, a food bank, an animal shelter, a grocery store, a toy store, a movie theater) into two boxes: "uses its money to help people" and "sells to make a profit." Then the class chooses one nonprofit near us and plans a small helping act: a canned-food collection that any family may join and none is asked to, making cards, or drawing posters for an animal shelter.',
      note: {
        mistake: 'Children think a nonprofit takes in no money at all, or that a business never helps anyone. Some think the common good means what is good for one group only.',
        words: 'Say: "A nonprofit uses its money to help people, not to make a profit. A civic group is citizens working for their community. The common good is what is good for everyone." Ask: "How does the Red Cross serve the common good? Is a grocery store a nonprofit or a business? How can children help a food bank?" On Nonprofits and Civic Groups, children read the box with you, then check or circle.',
        watch: 'Level 1 checks how each group helps: an animal shelter finds lost pets homes, Habitat for Humanity builds homes with families, a food bank gives food, the PTA helps parents and teachers support the school, the Lions Club raises money for eyeglasses and other help. Level 2 sorts nonprofits and civic groups (Habitat, the Lions Club, a food bank) from businesses for profit (a grocery store, a movie theater, a toy store) and asks who sets up shelters after a hurricane (the Red Cross). Level 3 writes how a group in our community serves the common good, or a class plan to help one. Some families get help from a food bank: speak of it as neighbors helping neighbors.',
      },
    },
    '3:heroes': {
      title: 'Heroes: Garcia, Lovell, the Four Chaplains, Tubman and Beamer',
      objective: 'Children tell the heroic deeds of state and national heroes (Dr. Hector P. Garcia fought for fair treatment of Mexican American veterans; James A. Lovell brought Apollo 13 home safely; the Four Chaplains gave their life jackets to save soldiers; Harriet Tubman led enslaved people to freedom; Todd Beamer and the passengers of Flight 93 fought back to save others) and name a hero of our community today.',
      routine: 'Make a hero wall with two columns, "brave" and "caring." Read each hero card aloud; children decide where the deed belongs and why (some belong in both). Then children write one question to a community helper (a firefighter, a nurse, a crossing guard) about what makes the work brave or caring.',
      note: {
        mistake: 'Children think a hero must have superpowers or be famous, or that a hero is never afraid. Some think Lovell brought the ship home alone.',
        words: 'Say: "A hero does something brave or caring to help others, often at a risk to themselves." Ask: "Why did Dr. Garcia start the American GI Forum? What went wrong on Apollo 13? Who is a hero in our community today?" On Heroes, children read the box or the story with you, then check.',
        watch: 'Level 1 matches each hero to the deed. Level 2 reads a story: Dr. Garcia, an Army doctor in World War II, cared for poor families in Corpus Christi, started the American GI Forum in 1948 and received the Presidential Medal of Freedom (fair and caring); or Lovell commanded Apollo 13, an oxygen tank exploded, and he stayed calm and led his crew home with Mission Control in Houston. Level 3 writes what makes Garcia or Lovell a hero and names a real hero of our community: accept any brave or caring deed. Flight 93, the sinking ship of the Four Chaplains and slavery are hard topics: tell them only as the box does, dwell on the courage to help, give no details of the harm, and let a worried child talk with you afterward. Outside Texas, add a hero of your own state.',
      },
    },
    '3:communities-meet-needs': {
      title: 'How Communities Meet Their Needs',
      objective: 'Children read a table that compares how two communities meet their needs for government, education, communication, transportation and recreation (Houston and Alpine, or Austin and Juneau), tell why the ways differ (size, land, distance), and compare our community with one of them.',
      routine: 'Tape a big table on the floor: five rows (government, education, communication, transportation, recreation) and three columns (one community from the page, our community, the other). Small groups write one fact about our community for each row on a card and place it. Then the class finds one need met the same way and one met in a different way.',
      note: {
        mistake: 'Children read the table down instead of across and mix up the two communities. Some think a small town meets fewer needs, rather than meeting the same needs in a different way.',
        words: 'Say: "Every community meets the same needs: government, education, communication, transportation and recreation. The ways can be different." Ask: "Where can people go stargazing? Why might a small town have fewer schools? Why does Juneau use ferry boats?" On How Communities Meet Their Needs, children read the table across, one need at a time, then circle or check.',
        watch: 'Copy 1 compares Houston (hundreds of schools, freeways, light rail, airports, pro sports teams) with Alpine (Sul Ross State University, a weekly newspaper, an Amtrak station, mountain hiking, stargazing); both have a mayor and a city council. Copy 2 compares Austin (the capital of Texas, Barton Springs, live music) with Juneau (the capital of Alaska, ferry boats and airplanes because no road links it to other cities, whale watching). Level 2 asks why: a small town has fewer schools because fewer children live there, and big cities have buses and trains because many people need to get around. Level 3 compares our community with one of them: accept one need met the same way and one met differently, with true details.',
      },
    },
  },
};
