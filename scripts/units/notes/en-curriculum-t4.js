'use strict';
/**
 * Teacher notes, English: the lessons of the curriculum batch T4 (English E5 step P4, 2026-12-15; placed by
 * scripts/units/year/place-ready-e5.en.curriculum-t4.js). One note per lesson: the 14 new page types of T4 (Level Set
 * ycd; points added by scripts/units/year/add-points-t4.en.js; G1-802 joins 1:my-timeline, K-776 joins
 * K:describe-and-say-more) and one preschool lesson of the existing K:talk-rules (K-761, ELOF P-LC 4).
 * Seven K-3 lessons, and eight lessons of preschool theme weeks: each the SECOND lesson of a daily block, with its
 * week (five day lines) and its checklist line; its page sits on a day when no other page of its block or its kind is
 * handed out. Every note was written from what the pages print (lcs-stage-d/stage-f/curr-en/t4/TEXT-DUMP.md, the fixed
 * version; for K-761 the generator's own text). A note fits its sheet of the teacher guide: at most 1,900 letters, the
 * routine included.
 */
module.exports = {
  loc: 'en',
  points: {
    // ================================================================ Kindergarten
    // ---------------------------------------------------------------- Counting in Order to 20 (lesson 2)
    'K:count-and-mark': {
      title: 'Count and Mark: One Number for Each',
      objective: 'Children count a group by touching each picture and writing its counting number in its box, one number for each, so that none is skipped or counted twice; the last number they say tells how many.',
      routine: 'Put 8 small toys on each table, some in a row and some scattered. Children touch each toy, say its number, and stick a dot on it as they count, so they can see which ones are done. Then mix the toys up and count again: the number stays the same. Partners watch each other and say "Stop!" when a toy gets two numbers or none.',
      note: {
        mistake: 'Children say the numbers faster than they touch, so one picture gets two numbers or none, and in a scattered group they count a picture again. Some write the numbers but forget that the last number tells how many, and write another number in "How many?".',
        words: 'Say: "Touch one, say one, write one. Every picture gets one number." Ask: "Which ones have you counted? How do you know? What was the last number you said? So how many are there?" On Count and Mark: One Number for Each, children write 1, 2, 3 ... in the box of each picture, circle the last number, and write how many.',
        watch: 'Level 1 has three groups of 3 to 5 pictures, Level 2 groups of 5 to 8, Level 3 two scattered groups of 7 to 9, where marking each picture is what keeps the count right. The numbers may go on the pictures in any order, as long as each picture has one number and the last one is the number of pictures. A child who gets a wrong total touches each box again and finds the picture with two numbers or none.',
      },
    },
    // ---------------------------------------------------------------- Healthy and Safe (lesson 6)
    'K:what-makes-a-grown-up-trusted': {
      title: 'What Makes a Grown-Up Trusted?',
      objective: 'Children tell what a trusted grown-up does (keeps them safe, helps when they are hurt, sad, or scared, tells the truth, checks with their family) and what a trusted grown-up never asks, and name one of their own trusted grown-ups.',
      routine: 'Put a smiling face sign on one wall and a frowning face sign on the other. Read short sentences about a grown-up: "helps you up when you fall," "uses kind words," "calls you mean names," "asks you to keep a secret that makes you worried." Children walk to the sign that fits. Then each child names one trusted grown-up at home or at school and draws that person for a class chart.',
      note: {
        mistake: 'Children think every grown-up they know is trusted, or that a grown-up who gives treats must be. Many think every secret has to be kept. A few think only a mom or a dad can be a trusted grown-up.',
        words: 'Say: "A trusted grown-up keeps you safe, helps you, and tells you the truth. A surprise is fun to keep for a little while; a secret that makes you worried is one you tell." Ask: "Does a trusted grown-up do this? Who are your trusted grown-ups?" On What Makes a Grown-Up Trusted?, read each line aloud; children circle the smiling face for yes or the frowning face for no, then draw one of their trusted grown-ups.',
        watch: 'Right on Level 2: keeps you safe, checks with your family before taking you somewhere new, helps you when you are hurt or feel sad or scared, uses kind words, tells you the truth (smile); calls you mean names, asks you to keep a worrying secret, tells you not to tell your family when you get hurt (frown). Level 1 has four lines. Level 3 has five, among them "Asks you to keep a secret about touching" (frown: no grown-up should ask that, and a child can always tell), and a question: on one copy a worrying secret ("Tell a trusted grown-up"), on the other Grandpa\'s birthday surprise ("Yes, a happy surprise is OK"). Any grown-up the child names is right: a parent, a grandparent, an aunt, a foster parent, a teacher. Keep the talk calm, and follow your school policy if a child tells you something that worries you.',
      },
    },

    // ================================================================ Grade 1: Families Long Ago and Today (lesson 2)
    '1:my-timeline': {
      title: 'My Timeline: From Baby to First Grade',
      objective: 'Children put five times of a child\'s life (a baby, first steps, a third birthday, preschool, first grade) in time order on a timeline from first to last, tell which came first, and make a timeline of their own life.',
      routine: 'Hang a clothesline across the room with a FIRST card at the left end and a NOW card at the right. Groups get five picture cards of a child growing up, peg them in order, and tell the story: "First this child was a baby, then ..." Then each child draws two times of their own life (something from when they were little, something they can do now) and pegs them on a class line.',
      note: {
        mistake: 'Children number the pictures in the order the page shows them, or put first grade first because it is now. Some swap the third birthday and preschool. On their own timeline some draw the times out of order or write the same age twice.',
        words: 'Say: "A timeline goes from first, on the left, to last, on the right. Write 1 for what happened first." Ask: "Which came first, a baby or first steps? What came next? What can you do now that you could not do as a baby?" On My Timeline: From Baby to First Grade, children write 1 to 5 under the pictures, circle which came first, and draw.',
        watch: 'Right: a baby 1, first steps 2, third birthday 3, preschool 4, first grade 5. Level 1 has three pictures and two drawings, a baby and today; Level 3 ends with a timeline of four times of the child\'s own life, with ages. The pictures tell one child\'s story: if a child says they started preschool before they turned three, agree, and say that this child had the birthday first. Be kind to every family: some children have no baby photos or do not know when they first walked; they draw or ask a grown-up, and are never asked to bring a photo. A child who does not walk, or did things in another order, may draw another first, such as a first word. Any true order of their own life is right.',
      },
    },

    // ================================================================ Grade 2: Communities Near and Far (lessons 2 and 6)
    '2:places-and-ways-of-life': {
      title: 'Places Around the World and How People Live There',
      objective: 'Children find three places on a world map (Utqiaġvik, Alaska; Hilo, Hawaii; Oaxaca, Mexico), read about their land and weather and about homes, food, and celebrations there, and match each fact to its place.',
      routine: 'Make three corners of the room the three places, each with the map, a photo of the land, and a card about a food and a celebration. Groups visit each corner and add a sticky note: "The land is ..." or "People ..." Back on the rug, sort the notes into two columns: what the land and the weather are like, and how people live. Then ask: what is our own place like?',
      note: {
        mistake: 'Children match by one word they see twice (fish, warm) and not by the meaning: the sentences say the card facts in new words. Some think everyone in a place lives one way, or call a far-away way of life strange; say "many families" and "some people."',
        words: 'Say: "Land and weather tell what a place is like. Homes, food, and celebrations tell how people live there." Ask: "Which card says that? Which words mean the same thing?" If a child says hunting whales is mean, say: "Families in Utqiaġvik have hunted whales for food for a very long time, and they share the meat with everyone." On Places Around the World and How People Live There, read the three cards together (Utqiaġvik: oot-KEE-ah-vik; Oaxaca: wah-HAH-kah; Hilo: HEE-low); children write the letter of the place each sentence tells about.',
        watch: 'Right on Level 2: whale meat shared after a hunt and two months without sunrise in winter, Utqiaġvik; corn tortillas and warm, sunny weather with rain in summer, Oaxaca; an island with volcanoes, poke made from fresh fish, and warm weather with rain on most days, Hilo. The letters change from copy to copy: check the place, not the letter. Level 1 circles A, B, or C for four sentences; Level 3 finishes a because sentence (houses on posts so a warm house does not melt the frozen ground; a green land because it is warm and rainy all year).',
      },
    },
    '2:how-things-move': {
      title: 'How and Why People, Goods, and Ideas Move',
      objective: 'Children tell whether people, goods, or ideas move in a short story (a family moving for a new job, orange juice from Florida, news in a letter, a song online), how each one travels, and why it moves.',
      routine: 'Lay three hoops on the floor labeled people, goods, and ideas. Hand out picture cards: a family in a car, bananas, a letter, a tablet playing a song, a grandma on an airplane. Each child puts a card in a hoop and says how it travels and why: "The bananas go by ship because bananas need warm weather." Last, children name something at home that came from far away and how it came.',
      note: {
        mistake: 'Children think only things you can touch can move, so they put the letter or the song with goods; the news inside the letter is the idea that moves. Some give a reason that is true but not in the story ("because trains are fast").',
        words: 'Say: "People move, goods (things to buy and use) move, and ideas (news, songs, stories) move." Ask: "What moves here? How does it travel? Why does it move? Why can\'t oranges grow in New Jersey?" On How and Why People, Goods, and Ideas Move, read each little story aloud; children circle what moves and how it travels, then check why it moves.',
        watch: 'Right: the family, people, by car, for Mom\'s new job; orange juice, goods, by train, because oranges grow in warm Florida; the news in a letter, ideas, by mail truck; a new song, ideas, on the internet; Grandma, people, by airplane, to see her family; bananas, goods, by ship, because they need warm weather. Level 1 circles how and checks why; Level 3 writes why and ends with something in the child\'s home that came from far away: any true answer is right.',
      },
    },

    // ================================================================ Grade 3
    // ---------------------------------------------------------------- Weather and Climate (lesson 7)
    '3:fair-test-a-model': {
      title: 'A Fair Test: Make Our Model House Stand Up to Wind',
      objective: 'Children test a model house in the wind of a fan in a fair test (the same fan, distance, and speed; only the house changes), record the part that fails first, choose the one change that fixes it, and test again.',
      routine: 'Groups build a small house from index cards, a paper cup, or straws and tape. Put a fan at a measured distance, such as 50 cm, on one speed, and run it for ten seconds; only the teacher turns the fan on and off, and fingers stay away from it. Record what fails first: the roof, the walls, the house slides, or it tips. Make one change that fixes that part and test again with the fan the same. After three tests, groups share which change worked.',
      note: {
        mistake: 'Children change two things at once (a new roof and the fan moved closer) and then cannot tell which one made the difference. Many move the fan or turn up the speed to "make it harder" between tests. Some write that the house "broke" instead of which part failed first, so they do not know what to fix.',
        words: 'Say: "In a fair test only one thing changes: the house. The fan, its distance, and its speed stay the same. The failure point is the part that fails first." Ask: "What changed between the two tests? Was it fair? What failed first? Which one change would fix it?" On A Fair Test: Make Our Model House Stand Up to Wind, children check whether each test is fair, read the class data, and plan their next change.',
        watch: 'Right: a test is fair when only the house changed; not fair when the speed changed (speed 1, then 3), the fan moved (50 cm, then 20 cm), or the roof and the fan distance both changed. In the class tables the fix for the first problem is the change made right after it (straws across the walls, or taping the roof to the walls). Level 1 records the group\'s own three tests; Level 3 finds the class test where the fan moved closer and says to test again the same way as Test 1. A group\'s own record has no wrong answer; its next change should fix the part that failed first.',
      },
    },
    // ---------------------------------------------------------------- Maps of the World and Our State (lesson 8)
    '3:map-and-photos': {
      title: 'Map and Photos: Why Each Place Looks That Way',
      objective: 'Children use a world map with a key (the equator, mountains, oceans) to find where photos of a desert, a rain forest, a snowy mountain, and a coast were taken, and explain from the map why each place looks that way.',
      routine: 'Show a world map and four photos: the Sahara, the Amazon rain forest, the Himalayas, and the California coast. Partners get the photos and a small map, put each photo on its spot, and give one clue from the map: "It is on the equator," "It is high up," "It is deep inside the land," "It is by the ocean." Then the class fills in a chart: where it is, so it looks like this.',
      note: {
        mistake: 'Children place the photos by guessing and do not use the map key. Many think every place near the equator is a desert, or that mountaintops are warm because they are closer to the sun. Some write what the photo shows (snow) when the sentence asks why (it is high up, where the air is cold).',
        words: 'Say: "A map tells where a place is. Where it is helps explain what it looks like." Ask: "Is it on the equator, high up, deep inside the land, or by the ocean? Why is there snow at the top of a mountain? Why is the rain forest hot and wet?" On Map and Photos: Why Each Place Looks That Way, children write the letter of each photo\'s spot on the map, then check or write why.',
        watch: 'Right: the Amazon rain forest, on the equator; the Himalayas, high up, where the air is cold; the Sahara, deep inside the land in a dry belt north of the equator, where little rain falls; the California coast, by the ocean. The letters of the spots change from copy to copy: check the place, not the letter. Level 1 reads a clue under each photo; Level 3 finishes two because sentences, and the child\'s own words with the same idea are right.',
      },
    },

    // ================================================================ PRESCHOOL: a second lesson of a theme block
    'K:what-is-missing#p-cooking-baking': {
      title: 'Cooking and Baking: What Is Missing?',
      objective: 'Children look at a row of baking and kitchen pictures, remember them, and, with the row folded away, tell which one is gone: holding the pictures in their mind to do a task.',
      routine: 'In a small group, put four real kitchen things on a tray (a whisk, a spoon, a cup, an oven mitt) and name them together. Say, "Take a picture with your eyes!" and count slowly to five. Cover the tray with a towel, take one thing away, and uncover it: "What is missing?" Children take turns hiding a thing. Start with three things; add a fourth when the group is ready.',
      week: [
        'Kitchen tray: name four kitchen things, close your eyes, and find the one that is gone.',
        'What Is Missing? page: name the three pictures, fold the top under, circle the one that is gone.',
        'Bakery shelf: one play food is gone from the shelf; children say which one.',
        'Switch places: two things on the tray trade places; children say which two moved.',
        'Partner game: one child hides a kitchen thing, and the partner says what is missing.',
      ],
      check: 'Remembers a row of three or four things and names the one that is gone',
      note: {
        mistake: 'Children look away before the count ends, or try to remember the pictures by color only. Some circle a picture that was never in the row (a muffin, a fork) because it is a kitchen thing too, and some peek under the fold.',
        words: 'Say: "Look and say each name. Take a picture with your eyes!" Ask: "What is missing? How do you know? Say the names you remember." On What Is Missing? Remember the Baking Pictures, name the three pictures together, count to five, fold the top part under, and children circle the picture that is gone. Unfold the page to check.',
        watch: 'The easy page shows three pictures in the top row and, below the fold, two of them beside an empty box; children circle the gone one among three choices. Saying the names aloud helps the children remember. Note on the checklist who remembers three, who needs the tray game first, and who is ready for four.',
      },
    },
    'K:plan-do-review#p-school': {
      title: 'Back to School: My Plan for Center Time',
      objective: 'Children choose a center before play and say what they will do there, play, and afterwards tell a friend what they did: starting and carrying out a plan of their own.',
      routine: 'On the rug before center time, hold up a picture card of each center (house corner, blocks, books, sand table, puzzles, music) and name it. Each child points to a card and says a plan: "I will go to the blocks and build a tall tower." After clean-up, sit in a small group: each child tells what they did and whether they kept the plan. Changing a plan is fine: ask, "What made you change your plan?"',
      week: [
        'Center tour: visit each center and name it; children say where they would like to play.',
        'My Plan for Center Time page: circle a center before play; after clean-up, draw what you did.',
        'Plan aloud: before centers, each child tells a friend, "I will go to ... and I will ..."',
        'Plan again on a new copy of the page; after play, tell a friend what you did and color the star.',
        'Review circle: show your plan pages and tell what you did; a changed plan is fine.',
      ],
      check: 'Chooses a center, says a plan, and tells afterwards what they did',
      note: {
        mistake: 'Children circle the center a friend picked, or circle several centers. After play some forget their plan, or think that changing it was wrong. Some say only "I played" when they review.',
        words: 'Say: "Plan: where will you play? Do: go and play! Review: what did you do?" Ask: "What will you do there? What did you make? Did you change your plan?" On My Plan for Center Time: Plan, Do, Review, children circle where they will play; after play they draw what they did, tell a friend, and color the star. Write each child\'s words on the page.',
        watch: 'The easy page shows six centers, each with a picture, such as the house corner, puzzles, the sand table, blocks, books, and music. The page records the child\'s own plan: every choice is right, and there is no wrong answer. Praise the child who starts on their own and keeps going when a task is hard. Note on the checklist who chooses without waiting for a friend and who can tell what they did.',
      },
    },
    'K:turn-a-shape-into-a-picture#p-all-about-me': {
      title: 'All About Me: What Could It Be?',
      objective: 'Children turn a starter shape (a circle, a wavy line, a spiral) into a picture of their own and tell what it is: new ideas of their own, in drawing and in words.',
      routine: 'In a small group, draw a big circle on the easel and ask, "What could it be?" Take every idea (a sun, a ball, a face, a cookie) and draw one of them. Then give each child a paper with a new shape, such as a wavy line, to make into something of their own. Hold the papers up side by side: "One shape, so many ideas!" Write each child\'s words under the picture.',
      week: [
        'What Could It Be? page: turn the two shapes into pictures; tell your teacher what each one is.',
        'Shape hunt: find a circle and a wavy line in the room; say what else they could be.',
        'Squiggle swap: draw a squiggle, give it to a friend, and the friend makes it a picture.',
        'Turn it around: hold a shape card another way up; what could it be now?',
        'Gallery walk: show your shape pictures and tell the group what you made.',
      ],
      check: 'Turns a shape into a picture of their own and tells what it is',
      note: {
        mistake: 'Children copy the idea of the child next to them, or wait for the teacher to say what to draw. Some trace the shape and stop, and some say, "I can\'t draw." A few think there is one right picture to make.',
        words: 'Say: "What could it be? Add to it and make it into something! Every idea is right." Ask: "What else could it be? Tell me about it." On What Could It Be? Turn a Shape Into a Picture, point to each shape; children draw on and around it, and you write their words on the line ("It is ...").',
        watch: 'The easy page has two starter shapes, such as a circle and a wavy line, or a half circle and a spiral. There is no wrong answer: praise new ideas, not neat drawing. If a child is stuck, turn the page around: "Does it look like something now?" Do not show other children\'s ideas first. Note on the checklist who finds an idea of their own.',
      },
    },
    'K:whole-body-listening#p-all-about-me': {
      title: 'All About Me: Whole-Body Listening',
      objective: 'Children listen with the whole body at story time (eyes look at the speaker, ears listen, mouth quiet, hands and feet still) and find the children in a picture who are listening.',
      routine: 'Before the read-aloud, sing and point: "Eyes are looking, ears are listening, mouth is quiet, hands are still, feet are still." A puppet listens badly (turns away, talks to a friend) and then well; children show a thumbs-up or a thumbs-down. During the story, stop once and say, "Show me whole-body listening." After the story, each child tells one thing they heard.',
      week: [
        'Listening song: point to eyes, ears, mouth, hands, and feet before the read-aloud.',
        'Puppet check: the puppet turns away or talks; children tell it what to do to listen.',
        'Whole-Body Listening page: look at story time and circle each child who is listening.',
        'Sound walk: sit still, close your eyes, and name three sounds you hear.',
        'After the story, each child tells a friend one thing they heard in it.',
      ],
      check: 'Listens at story time (body toward the speaker, quiet mouth) and tells what was heard',
      note: {
        mistake: 'Children think listening means only sitting still, so they circle a child who is quiet but turned away. Some circle every child. On Level 3 one child plays with a toy car: that child is playing, not listening, even though some children listen best holding a fidget; talk about the difference.',
        words: 'Say: "We listen with our whole body: eyes look, ears listen, mouth quiet, hands and feet still." Ask: "Who is listening? How do you know? What could this child do to listen?" On Whole-Body Listening at Story Time, name each part with the children, look at the story-time picture, and children circle each child who is listening.',
        watch: 'The easy page shows four children at story time: two listen, and two have turned away or talk to a friend. It is a guide, not a test of each child: some children listen best holding a fidget or looking away. Never use the page to single out a child. Note on the checklist who can tell what they heard.',
      },
    },
    'K:predict-and-observe#p-plants-gardens': {
      title: 'Plants and Gardens: My Bean Journal',
      objective: 'Children say what they think will happen to a planted bean (predict), look closely and draw what they see (observe), and tell what they found out, hearing the words predict and observe again and again.',
      routine: 'Soak dry beans overnight (for the Level 3 test, plant bean B dry, not soaked, and give it no water). With a small group, plant one bean in a clear cup of soil, pressed against the side so the root will show; water it and set it in the sun. Ask, "What do you think will happen? That is your prediction." Each day look closely with a magnifying glass: "Now we observe. What do you see?" Write the children\'s words on a chart beside the date.',
      week: [
        'My Bean Journal page: plant a bean by the side of a clear cup; circle what you think will happen.',
        'Observe with a magnifying glass: is the bean different today? Say what you see for our chart.',
        'Water the bean cup and compare it with a dry bean we kept in a dish.',
        'Look for a root against the side of the cup; say what you see and what you think will happen next.',
        'Journal: draw what you see today in the I see box; draw again on day 10, then tell what you found out.',
      ],
      check: 'Says what they think will happen, then tells what they see',
      note: {
        mistake: 'Children think a prediction must be right, so they change it after they see the cup, or they draw a flower they imagine instead of what they see. Some expect a sprout the next morning.',
        words: 'Say: "A prediction is what you think will happen; then we check. When we observe, we look closely and tell what we see." Ask: "What do you think will happen? What do you see today? What did you find out?" On My Bean Journal: I Think, I See, I Found Out, children circle "It will grow" or "It will not grow," draw what they see, and you write their words.',
        watch: 'A prediction is never wrong: it is a guess we check, so the page has no wrong answer. If a prediction does not happen, say, "Interesting! You found out something new." Children draw on day 1, day 5, and day 10 (Level 1 has one I see box; Levels 2 and 3 have three), and fill in "I found out" after day 10. A soaked bean against the side of a clear cup often shows a root in a few days; a sprout above the soil can take about a week. Use the words predict, observe, seed, root, sprout, and soil often; the children need not say them yet.',
      },
    },
    'K:listen-and-follow-directions#p-clothes': {
      title: 'Clothes: Listen and Color',
      objective: 'Children listen to a spoken direction once, with color, size, and position words, and carry it out: one step at a time at first, then two and three steps. They learn the words of page directions: draw a line under, draw a circle around, put an X on.',
      routine: 'Lay real clothes on the rug (a hat, a sock, a mitten, a scarf) and play Listen and Do: "Put the hat on the chair." "Give the blue sock to a friend, then sit down." Say each direction one time, slowly; children wait until you finish, then do it. Make it harder with big and small or a second step. Then a child gives a direction to the group.',
      week: [
        'Listen and Do with real clothes: "Put the hat on your head." Say it once; wait, then do.',
        'Two steps: "Pick up the sock, then put it in the basket." Children do both steps in order.',
        'Listen and Color, Level 1: hear each direction once, color the piece, then color a star.',
        'Page words: a line under, a circle around, an X on. Level 2 page with big and small.',
        'Three steps: color, mark, color. Level 3 page: two directions of three steps each.',
      ],
      check: 'Carries out a direction of one, two or three steps heard once',
      note: {
        mistake: 'Children start coloring before the direction ends, or color every piece. Many remember the color but not the piece, or do only the last of two steps. Some watch a friend instead of listening.',
        words: 'Say: "Listen to the whole direction. I say it one time. Then do just what you hear." Ask: "What will you color? Which color?" On Listen and Color: Clothes, name the crayon colors and the clothes first, then read each direction once from the teacher page ("Color the sunglasses red."); children color, then color a star.',
        watch: 'The Level 1 page has five pieces of clothing and four one-step directions on the teacher page; one piece is never named, so a child who colors everything did not listen for the piece. The Level 2 page uses the words of page directions (draw a line under, a circle around, an X on) with big and small; the Level 3 page gives two directions of three steps each. Do not show the color. Note who waits for the whole direction and who needs it said again.',
      },
    },
    'K:describe-and-say-more#p-zoo': {
      title: 'Zoo: Describe and Find an Animal',
      objective: 'Children describe a secret zoo animal by its color and size, and later by its body and how it moves, so a partner can find it, and add a detail when the partner is not sure.',
      routine: 'Put four toy zoo animals in the middle of a small group. Model: "My animal is gray. It is very big. It has big ears and a long trunk." Children point to the elephant. Then a child whispers a secret animal to you and describes it; the group points. When they point to the wrong one, ask the describer, "What else can you tell them?" Take turns until everyone has described.',
      week: [
        'Feely bag: hold a toy animal inside the bag and tell its size and how it feels.',
        'Describe and Find page: tell a partner the color and size of your secret animal.',
        'Add a detail: when a friend points to the wrong animal, tell one more thing about it.',
        'How it moves: describe how your animal moves; friends act it out and guess.',
        'Back to back: describe a toy animal; your partner finds the same one in the basket.',
      ],
      check: 'Describes an animal so a friend can find it and adds a detail when asked',
      note: {
        mistake: 'Children say the animal\'s name instead of describing it, or point to their own animal. Many give one detail that fits several animals ("It is big") and stop when the partner picks the wrong one.',
        words: 'Say: "Tell about your animal, but do not say its name. Tell its color. Is it big or small?" Ask: "Which animals are big? What else can you tell so your friend finds it?" On Describe and Find: Zoo Animals, partners sit back to back; the describer whispers the secret animal to you, then describes it, and the partner circles it.',
        watch: 'The easy page shows four zoo animals, such as a koala, a polar bear, a hippo, and a monkey, with picture cues for color and for big or small. The page is for talking: there is no wrong answer and nothing to mark. Listen for children who add a detail when their partner is unsure. Note on the checklist who describes without saying the name.',
      },
    },
    'K:talk-rules#p-feelings': {
      title: 'Feelings: Our Talking-Circle Rules',
      objective: 'Children learn the talking-circle rules (listen, look at the one who is talking, one person talks at a time, raise a hand and wait, stay on the topic) and keep them when the group talks about feelings.',
      routine: 'Sit in a circle with a soft ball: only the child holding it talks, and the others look at the speaker and listen. Ask, "How do you feel today?" and pass the ball around. Then a puppet talks over a friend: "How does the friend feel? Which rule can the puppet keep?" After the circle, each child shows with their body one rule they kept.',
      week: [
        'Our Talk Rules page: match each rule to its picture; after a short talk, color a star for each rule.',
        'Talking circle with a ball: only the one holding it talks; say how you feel today.',
        'Puppet talks over a friend: how does the friend feel? Which rule can the puppet keep?',
        'Raise a hand and wait: practice at story time; wait for your turn to talk.',
        'Talking circle: each child tells one rule they kept this week; clap for every turn.',
      ],
      check: 'Waits for a turn and turns toward the one who talks in a talking circle',
      note: {
        mistake: 'Children say the rules but talk over each other when the talk is exciting, or call out without waiting. On the page some match the eye to "Listen with your ears." Some think a raised hand means they can talk right away.',
        words: 'Say: "One person talks at a time. We look at the one who is talking and listen. We talk about what the group is talking about." Ask: "Who is talking now? What do we do while a friend talks? How does it feel when someone talks over you?" On Our Talk Rules, read each rule and act it out; children draw a line from each rule to its picture. For "talk about the story" (the book), say: "In our circle we stay on the topic; today it is feelings."',
        watch: 'The easy page has three rules with big pictures: one is always "talk about the story" (the book), and the others may be listen with your ears (the ear), look at the one who is talking (the eye), one person talks at a time (the mouth), or raise your hand and wait (the hand). Turning the body toward the speaker counts as looking: a child who finds eye contact hard still keeps the rule. Coloring the stars has no wrong answer.',
      },
    },
  },
};
