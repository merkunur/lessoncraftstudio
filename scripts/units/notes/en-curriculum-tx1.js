'use strict';
/**
 * Teacher notes, English: the lessons of the Texas health batch TX1 (English E5 Texas C2, 2026-12-15; placed by
 * scripts/units/year/place-ready-e5.en.curriculum-tx1.js). One note per lesson: the 55 new page types K-800 to K-808,
 * G1-830 to G1-841, G2-800 to G2-817 and G3-870 to G3-885 (Level Set yce; points added by
 * scripts/units/year/add-points-tx1.en.js; G3-882 joins 3:media-safety). Every note was written from what the pages
 * print (lcs-stage-d/stage-f/curr-en/tx-c2/tx1/TEXT-DUMP.md, the fixed version). A note fits its sheet of the teacher
 * guide: at most 1,900 letters, the routine included. The sensitive lessons (bullying, harmful substances, weapons,
 * body safety, every child deserves care) keep the talk calm, practise the safe response and never the harm itself,
 * and tell the teacher what to do when a child discloses.
 */
module.exports = {
  loc: 'en',
  points: {
    // ================================================================ Kindergarten: Healthy and Safe Me
    'K:bug-bites-and-head-lice': {
      title: 'Bug Bites and Head Lice: Keep Them Away',
      objective: 'Children tell what not to share so head lice do not spread (combs, brushes, hats), what to do about a bug bite (tell a grown-up, do not scratch, wash it), and that a grown-up, never a child, takes off a tick.',
      routine: 'Put a comb, a brush, a hat, a crayon, a ball and a bandage on the rug. Children sort them into two hoops: "only mine" and "okay to share." Then act out a bite with a sticker on an arm: the child says "Something bit me!", a partner playing the grown-up washes it with a pretend cloth, and the child keeps hands off.',
      note: {
        mistake: 'Children think sharing is always kind, so they put the hat and the comb in "okay to share." Some think scratching makes a bite better, or that they should pull off a tick by themselves to be brave.',
        words: 'Say: "Sharing toys is kind. Combs, brushes and hats stay yours, because tiny bugs called lice can move from head to head." Ask: "Something bit you. Who do you tell? What do your hands do?" On Bug Bites and Head Lice: Keep Them Away, read the box and each question aloud; children circle a picture or a face.',
        watch: 'Level 1 has three picture questions (the hat not to share, the comb for your own hair, the mosquito that bites; on one copy the bandage for a scratched bite). Level 2 adds the nurse who cares for a bite at school and faces for good and not good ideas: swatting at a bee and pulling off a tick by yourself are not good ideas. Level 3 orders the steps: after a mosquito bite, tell a grown-up, the grown-up washes it, then puts a cool, wet cloth on it (1, 3, 2 top to bottom); on the other copy, when your head itches: tell, the grown-up looks in your hair, then washes it with lice shampoo. Head lice are common and say nothing about a family being clean: keep the talk matter-of-fact.',
      },
    },
    'K:water-and-just-right-portions': {
      title: 'Water and Just-Right Portions',
      objective: 'Children say that most of the body is water and that we drink water every day, most of all when hot or playing hard, and choose a just-right, child-size portion: not too much and not too little.',
      routine: 'Before and after a run on the playground, children put a hand on their throat and tell how thirsty they feel, then drink from their water bottles. Back inside, show two paper plates: one with a child-size scoop of play dough pasta, one piled high. Children point to the just-right plate and show with their hands how much a child-size portion is.',
      note: {
        mistake: 'Children think a portion is "as much as I want," or that a bigger plate is the better choice. Some think juice or soda is as good as water for a thirsty body.',
        words: 'Say: "Most of your body is water. You lose water when you play, sweat and breathe, so you drink water every day." Ask: "When does your body need more water? Which plate is just right for you? How does your tummy feel when you have eaten enough?" On Water and Just-Right Portions, read the box and each question; children circle a picture or a face.',
        watch: 'Level 1 asks for the just-right portion of cookies (one cookie on a plate) and candy (one candy in a bowl) and for water. Level 2 adds the running child who needs more water, one slice of cake at a party, and faces: eating until your tummy hurts is not good for my body, a child-size scoop of pasta is. Level 3 has four faces (fill your water bottle before you play, stop eating when you feel full, eat a whole cake by yourself, drink soda instead of water) and a drawing: drinking water after play on one copy, a plate with a just-right portion on the other. Treats are not "bad": the page asks for one cookie, not none. Families eat in many ways; keep the talk about how much, never about whose food.',
      },
    },
    'K:food-allergies-keep-friends-safe': {
      title: 'Food Allergies: Keep Friends Safe',
      objective: 'Children say that some foods (peanuts, eggs, milk, wheat, fish) can make a friend with an allergy very sick, that we never share or trade food without asking a grown-up first, and wash our hands after eating, and that we sit and play with a friend who has an allergy.',
      routine: 'Put play food on a tray: a peanut butter sandwich, cheese, bread, fish, an apple. Name a pretend allergy ("This bear is allergic to milk") and children choose what the bear must not eat. Then practice at the snack table: each child keeps the snack on their own napkin, asks a grown-up before sharing, and washes hands after eating.',
      note: {
        mistake: 'Children think sharing food is always kind, so they offer their snack to everyone. Some think an allergy is just not liking a food, or laugh at a friend who eats something different.',
        words: 'Say: "An allergy is not about liking a food. A tiny bit can make your friend very sick. Keep your food on your own plate and ask a grown-up first." Ask: "This child is allergic to milk. Which food must they not eat? How can we make a friend with an allergy feel welcome?" On Food Allergies: Keep Friends Safe, read each question aloud.',
        watch: 'Level 1 names a child and an allergy and asks for the food they must not eat: peanuts (peanut butter), wheat (bread), milk (cheese), fish (fish); one copy asks who can check if a snack is safe (the teacher). Level 2 adds faces: washing hands after lunch and sitting with a friend who has an allergy are good choices; "Your food is weird" and sharing a peanut butter sandwich with everyone are not. Level 3 has faces (ask a grown-up before you share food, keep your snack on your own plate, laugh at the food a friend cannot eat) and a drawing of a way to be a good friend, or of washing hands after lunch. Cheese is made from milk: say so for children who miss it. Follow your school\'s allergy plan for real snacks.',
      },
    },
    'K:safety-gear': {
      title: 'Safety Gear: Seat Belt, Booster Seat and Helmet',
      objective: 'Children tell what each piece of safety gear protects (a helmet the head on a bike, a scooter or a skateboard; a car seat or booster seat and a seat belt in the car) and show how to use it every time, even on a short ride.',
      routine: 'Bring a real bike helmet and a seat belt made of a strip of cloth and a clip. Children put the helmet on a partner: flat on the head, strap buckled, room for two fingers under the chin. Then they sit on a chair as a booster seat and buckle the cloth belt across the chest and the hips. Everyone says the rule: "Every ride, every time."',
      note: {
        mistake: 'Children think a helmet is only for long rides or for big kids, or leave the strap open. Some think it is fine to sit on a lap or to put the belt behind the back if the ride is short.',
        words: 'Say: "A helmet protects your head. A booster seat lifts you so the seat belt fits across your chest and your hips." Ask: "Which part of your body does a helmet protect? What do you do first when you climb into the car?" On Safety Gear: Seat Belt, Booster Seat and Helmet, read each question and card aloud.',
        watch: 'Level 1 asks where you sit in the car (a booster seat), where a seat belt is buckled (the car), and what a helmet protects (the head). Level 2 adds faces: a booster seat in the back seat and a buckled helmet strap are safe; a friend\'s lap, an open strap and a bike with no helmet are not. Level 3 orders the steps: put on your helmet, buckle the strap, get on your bike (2, 1, 3 top to bottom); or climb into your seat, buckle up, the car starts to go. Some children ride in a car seat with a harness, which is right for them too. Families who have no car or bike still use the rule on the bus, a scooter or a friend\'s car.',
      },
    },
    'K:safe-places-to-play': {
      title: 'Safe Places to Play',
      objective: 'Children tell a safe place to play (a grown-up nearby; no cars, fire, deep water or train tracks), such as a playground, a park, a fenced yard or the classroom, from an unsafe one, and ask a grown-up before they play somewhere new.',
      routine: 'Lay picture cards around the room: a playground, a sandbox, a street with cars, a pool with no grown-up, train tracks, the block corner. Children walk to a card, decide "safe" or "not safe," and give a thumbs up or down. For each unsafe card the class says what would make them safe: "a grown-up nearby," "play somewhere else," or "ask first."',
      note: {
        mistake: 'Children think a place is safe because it is fun, such as a pool or a lake, without asking whether a grown-up is there. Some think a quiet street is fine for play when no car is coming right now.',
        words: 'Say: "A safe place to play has a grown-up nearby and nothing that can badly hurt you: no cars, no fire, no deep water without a grown-up." Ask: "Is a grown-up near? Is there anything that could badly hurt you? What do you say before you play somewhere new?" On Safe Places to Play, read each place aloud; children circle a picture or a face.',
        watch: 'Level 1 asks for the safe place or thing: the slide, the playground, the sandbox, blocks in the classroom. Level 2 adds faces for places: the block corner, the swings at school and the playground with a grown-up are safe; the pool with no grown-up and next to cars on the street are not. Level 3 has four places (the swings at school and the sandbox at the park are safe; the train tracks and the pool or a deep lake with no grown-up are not) and a drawing of a safe place, with a grown-up nearby on one copy. The pool and the lake are fine with a grown-up: the page says "with no grown-up." Children who live in apartments or have no yard name the safe places they do have.',
      },
    },
    'K:my-home-address': {
      title: 'My Safety Card: My Home Address',
      objective: 'Children say the parts of their home address in order (house number, street, town, state), practice it by heart with a grown-up, and tell whom they may give it to: a police officer, a store worker at the counter, a teacher, or a 911 helper in an emergency.',
      routine: 'Sing the address to a tune the class knows, with each part on a card: the house number, the street, the town, the state. Children stand in order holding the cards. Then play "Okay to tell?": read a person ("a police officer when you are lost," "a stranger at the park," "a game online") and children show a thumbs up or down. Send the safety card home to fill in.',
      note: {
        mistake: 'Children mix up the order and say the town first, or know only the street. Some think it is polite to tell anyone who asks, or type the address into a game.',
        words: 'Say: "Your address tells where your home is: the number, the street, the town and the state. Practice it until you can say it by heart." Ask: "You are lost at the store. Whom can you tell? Is it okay to tell a stranger at the park?" On My Safety Card: My Home Address, read each question and card; the card at the bottom is filled in at home with a grown-up.',
        watch: 'Level 1 asks whom to tell (the firefighter in an emergency, the cashier when lost at the store, or the police officer at the fair). Level 2 has faces: telling a 911 helper in an emergency and your grown-up to practice are okay; typing it in a game online and telling a stranger are not. Level 3 numbers the parts in order: the house number, the street, the town, the state (3, 1, 4, 2 top to bottom on one copy). Homes change: a child in a shelter, with two homes or who moved lately writes the address a grown-up gives, and any of them is right. Never ask a child to say the address aloud to the class; practice in a quiet corner with you.',
      },
    },
    'K:keep-away-from-harmful-things': {
      title: 'Keep Away From Things That Harm the Body',
      objective: 'Children tell that smoke from cigarettes and vapes hurts the lungs and the heart, that alcohol can make a child very sick, and that medicine is safe only from a trusted grown-up; if they find pills or a vape: stop, do not touch, walk away and tell a grown-up.',
      routine: 'Show a picture card of pills on a floor. Children practice the four steps with their bodies: freeze (Stop), hands behind the back (Do not touch), take three steps away (Walk away), and go to the teacher (Tell a grown-up). Repeat with a vape on a park bench and a drink they do not know. Practice the safe steps only; never pass around real pills or vapes.',
      note: {
        mistake: 'Children think pills that look like candy are candy, or that a sip of a grown-up\'s drink is fine. Some think any grown-up may give them medicine, or that they should pick up a vape to give it back.',
        words: 'Say: "Some things harm the body. Medicine helps only when a trusted grown-up gives it. If you find pills or a vape: stop, do not touch, walk away, tell a grown-up." Ask: "Who can give you medicine at school? What do your hands do if you find pills?" On Keep Away From Things That Harm the Body, read each question and card aloud.',
        watch: 'Level 1 asks for the best drink (water), who gives medicine (the doctor, the nurse at school), what smoke hurts (the lungs), with faces: eating pills that look like candy and sipping a grown-up\'s beer are not safe; telling a grown-up and medicine from a parent or caregiver are. Level 2 adds a friend\'s medicine and standing in cigarette smoke (not safe). Level 3 adds picking up a vape (not safe) and orders the steps: stop, do not touch, walk away, tell a grown-up. Some children live with a grown-up who smokes or drinks: talk about the things, never blame a family. Keep the talk calm. If a child discloses, listen, don\'t question them in front of the class, follow your school\'s procedure (Texas teachers are mandated reporters).',
      },
    },
    // ================================================================ Kindergarten: My Feelings and My Friends
    'K:making-a-new-friend': {
      title: 'Making a New Friend',
      objective: 'Children make a new friend in steps: walk over and smile, say hi and tell their name, ask the other child\'s name, then ask "Do you want to play with me?", and tell friendly acts (sharing, asking, smiling) from unfriendly ones (turning away, laughing at someone).',
      routine: 'In pairs, children act out the steps with a puppet as the new child: walk over and smile, say "Hi, I am ...," ask "What is your name?", then "Do you want to play with me?" Switch roles so each child is the new one once. Then the class names how it felt to be asked, and how a child who sits alone might feel.',
      note: {
        mistake: 'Children skip straight to "Play with me!" without saying hi or a name, or grab a toy to join. Shy children think only loud children can make friends.',
        words: 'Say: "To make a new friend, walk over, smile, say hi and tell your name. Ask their name, then ask them to play." Ask: "What comes first? How might a new child who sits alone feel? Which acts are friendly?" On Making a New Friend, read the box and each card aloud; children circle a face and number the steps.',
        watch: 'Level 1 asks which face says "Hi! I am friendly" (happy), or how a new girl who sits alone might feel (sad), then faces: asking to play and smiling are friendly; walking away when they say hi and turning your back are not. Levels 2 and 3 number the steps: walk over and smile, say hi and tell your name, ask "Do you want to play?" (1, 3, 2 top to bottom on one copy); the other copy orders say hi, ask what they like to play, play together. Level 3 ends with a drawing. A quiet wave and a smile count as a hello: a child who finds talking hard still makes a friend.',
      },
    },
    'K:bullying-say-stop-help-tell': {
      title: 'Bullying: Say Stop, Help and Tell',
      objective: 'Children tell bullying (being mean to a child again and again on purpose: hitting, mean words, leaving out) from an accident; if it happens to them, they say "Stop!", walk away and tell a trusted grown-up; if they see it, they do not join in, they are a friend and they tell.',
      routine: 'Practice the strong voice with a puppet: the class says "Stop! I don\'t like that." in a strong, calm voice, then walks three steps away and goes to tell the teacher. Then sort cards into "helps" and "hurts": sitting with a child who is alone, saying "Come play with us!", laughing at names, clapping when a child is pushed. Practice the response only; never act out the bullying.',
      note: {
        mistake: 'Children call every bump or every "no" bullying, or think telling is tattling. Some think a bystander who only watches or laughs is not doing anything wrong.',
        words: 'Say: "Bullying is being mean again and again on purpose. Say Stop, walk away, tell a trusted grown-up, and keep telling until someone helps. If you see it, be a friend and tell." Ask: "Does this help or hurt? Who can you tell?" On Bullying: Say Stop, Help and Tell, read each card aloud; children circle a face and number the steps.',
        watch: 'Level 1 sorts helps and hurts: joining in mean words, laughing when kids call a child names and taking a child\'s snack every day hurt; sitting with a child who is alone and "I like your picture" help. Levels 2 and 3 order the steps: say "Stop!", walk away, tell a trusted grown-up (2, 1, 3 top to bottom on one copy), and Level 3 draws a trusted grown-up or a way to help a left-out child. A one-time accident is not bullying, but it still gets a sorry. Keep the talk calm and about acts, never about children in the class. If a child tells you about bullying or harm, listen, thank them, act on it, don\'t question them in front of the class, and follow your school\'s reporting procedure (Texas teachers are mandated reporters).',
      },
    },

    // ================================================================ Grade 1: Staying Safe and Getting Help
    '1:grown-ups-phone-number': {
      title: 'My Safety Card: A Grown-Up\'s Phone Number',
      objective: 'Children find a phone number among other numbers (ten digits in three groups), learn a parent\'s or caregiver\'s number by heart, and tell whom it is okay to give it to: a police officer or a store worker when lost, the teacher for a school form, never a stranger or someone online.',
      routine: 'Write a made-up number on the board in three groups (512-555-0147) and clap it: three claps, three claps, four claps. Children say it in the three groups and then dial it on a paper phone with a partner. Then play "Okay to give?" with cards: a police officer when you are lost, a person in a car who stops to talk, a pop-up in a tablet game. Send the safety card home to fill in.',
      note: {
        mistake: 'Children mix up a phone number with a date, a price or an address, or say it as one long string they cannot remember. Some think it is polite to give the number to anyone who asks.',
        words: 'Say: "A phone number has ten digits in three groups. Say it in the groups: it is easier to remember." Ask: "Which one is a phone number? Is it okay to give it to a stranger at the park? Who can help you when you are lost?" On My Safety Card: A Grown-Up\'s Phone Number, read each problem; the card at the bottom is filled in at home.',
        watch: 'Level 1 finds the phone number among other numbers (713-555-0163 or 956-555-0125). Level 2 circles okay or not okay: a police officer when lost and the teacher for the school form are okay; a person in a car who stops to talk and a stranger at the park are not. Level 3 adds someone in an online game and a pop-up in a tablet game (not okay), a store worker at the counter when you cannot find your grown-up (okay), and finds the number written the right way. The 555 numbers are made up. Any grown-up the family names is right: a parent, a grandparent, a foster parent. A child whose family has no phone writes the number of another grown-up the family gives; keep the card private.',
      },
    },
    // ================================================================ Grade 1: Healthy Habits and Healthy Food
    '1:where-biting-bugs-are': {
      title: 'Ticks, Mosquitoes and Lice: Where They Are, How to Avoid Them',
      objective: 'Children tell where ticks (tall grass, bushes, woods), mosquitoes (still water, dusk and dawn) and head lice (hair, shared combs and hats) are found, and choose how to avoid them: stay on the trail, wear long sleeves and pants, use bug spray with a grown-up, empty standing water, keep their own hat and comb.',
      routine: 'Make three corners: a "woods" corner with tall paper grass, a "pond" corner with a blue cloth, and a "hair" corner with a hat and a comb. Read a clue ("They wait in tall grass," "They lay eggs in still water," "They spread on shared hats") and children walk to the corner of the bug. In each corner they act out one way to stay safe, such as pulling up socks or keeping their own hat on.',
      note: {
        mistake: 'Children mix up the bugs: they think lice fly, or that ticks live in water. Some think bug spray is something they put on by themselves, or that only dirty people get lice.',
        words: 'Say: "Ticks wait in tall grass and woods. Mosquitoes lay eggs in still water. Head lice live in hair and pass from head to head." Ask: "Which bug is it? Where does it live? What can you do to keep it away?" On Ticks, Mosquitoes and Lice: Where They Are, How to Avoid Them, children circle the bug of each card and then solve a problem.',
        watch: 'Level 1 sorts four cards by bug (they spread when people share combs and hats: head lice; they buzz and many bite most at dusk and dawn: mosquitoes; dogs can bring them in from a field: ticks) and solves one problem: near a pond in the evening, put on bug spray with a grown-up; on a hike, wear long pants and stay on the trail. Level 2 adds an old bucket of rainwater (mosquitoes; ask a grown-up to empty it) and a special shampoo and comb (head lice; use your own brush). Level 3 asks the child to write where ticks live, or where mosquitoes lay eggs, and one way to stay away. Lice have no wings: they crawl. Anyone can get lice; keep the talk about the bugs.',
      },
    },
    '1:vitamins-and-minerals': {
      title: 'What Foods Give Us: Vitamins and Minerals',
      objective: 'Children name the food group of a food (fruit, vegetable, protein, dairy) and say what it gives the body: vitamin C from oranges and strawberries helps you heal, vitamin A from carrots helps your eyes, calcium from milk builds bones and teeth, iron helps the blood, protein builds muscles.',
      routine: 'Put real or picture foods in a basket: an orange, a carrot, a cup of milk, an egg, spinach. Each child takes one, names its food group, and goes to the poster of the body part it helps: eyes for vitamin A, a bandaged knee for vitamin C, bones and teeth for calcium, a heart for iron in the blood, an arm muscle for protein. The class checks each match aloud.',
      note: {
        mistake: 'Children think all food gives the same thing, or that vitamins come only from pills. Some put eggs or cheese in the wrong group: eggs are a protein food and cheese is dairy.',
        words: 'Say: "Fruits, vegetables, protein foods and dairy give your body vitamins and minerals. Vitamin C helps you heal. Vitamin A helps your eyes. Calcium builds bones and teeth." Ask: "Which food group is it? What does it give your body?" On What Foods Give Us: Vitamins and Minerals, children circle the food group of each food, then what the food gives.',
        watch: 'Level 1 sorts five foods into their groups (ham protein, broccoli vegetable, yogurt dairy, a carrot vegetable, an orange fruit; or lettuce, yogurt, a pear, milk, eggs). Level 2 adds what foods give: oranges and strawberries give vitamin C to help you heal, carrots and sweet potatoes vitamin A for your eyes, fish, eggs and beans protein for strong muscles. Level 3 adds beef, beans and spinach (iron to help your blood) and asks the child to name a food with calcium, or a fruit with vitamin C, and say what it does. Any food the child names from the right group is right. Families eat different foods; a child who eats no meat finds protein in beans and eggs.',
      },
    },
    '1:portion-size': {
      title: 'How Big Is a Portion? Compare It to Things You Know',
      objective: 'Children check a portion by comparing it with a thing they know (a cup of cereal is about a baseball, chicken about a deck of cards, cheese about four dice, a cookie about a golf ball, an apple about a tennis ball) and tell a just-right portion from too much.',
      routine: 'Put the real objects on a table: a baseball, a deck of cards, four dice, a golf ball, a tennis ball, a computer mouse. Next to them, place play food or pictures: a cup of cereal, a piece of chicken, cheese, a cookie, an apple, a baked potato. Children match each food to its object and hold them side by side. Then they sort pictures into "just right" and "too much."',
      note: {
        mistake: 'Children think a portion is the whole package or the whole plate, so a whole bag of chips or a steak as big as the plate looks right. Some match the shape and not the size, such as a cookie with a frisbee.',
        words: 'Say: "A portion is how much food you eat at one time. You can check it by comparing it to things you know." Ask: "What is this portion about the size of? Is it just right or too much?" On How Big Is a Portion? Compare It to Things You Know, children circle the thing each portion is about the size of, then just right or too much.',
        watch: 'Level 1 matches four portions: a pat of butter is the tip of your thumb, a piece of chicken a deck of cards, a cookie a golf ball, a baked potato a computer mouse (or an apple a tennis ball, cheese four dice). Level 2 adds a dinner plate (a frisbee) and sorts just right (one cookie about a golf ball, cereal about a baseball, chicken the size of a deck of cards) from too much (a steak as big as your plate, a whole bag of chips). Level 3 adds three big scoops of ice cream (too much) and asks about a food the child ate today. A body that grows needs enough food: "too much" means far more than a child-size portion, never that a child eats too much. Keep the talk about portions, never about bodies.',
      },
    },
    '1:find-the-added-sugar': {
      title: 'Find the Added Sugar',
      objective: 'Children tell foods and drinks with added sugar (soda, candy, cookies, lemonade) from those without (fruit, vegetables, plain milk, water), and find the added sugar in an ingredient list by looking for the words sugar, syrup, honey and sweetener.',
      routine: 'Bring clean empty packages: a juice drink, plain milk, a box of crackers, oats, a cereal bar. Children work in pairs with a word card that says sugar, syrup, honey, sweetener. They read the ingredient list, hold the card next to each word, and put the package on the "added sugar" or the "no added sugar" tray. The class checks one package together.',
      note: {
        mistake: 'Children think anything sweet has added sugar, so they put fruit and plain milk in that group. Others miss corn syrup or honey because the list does not say "sugar."',
        words: 'Say: "Added sugar is put in when a food is made. Fruit and plain milk taste sweet, but they have no added sugar. On a label, look for sugar, syrup, honey and sweetener." Ask: "Was sugar put in? Which word on the list tells you?" On Find the Added Sugar, children circle added sugar or no added sugar, then read the ingredient lists.',
        watch: 'Level 1 sorts five foods (a cupcake, a milkshake, lemonade and soda have added sugar; a strawberry, water, a carrot and an apple do not). Level 2 adds ingredient lists: "milk" has none; "water, corn syrup, lemon juice" and "milk, sugar, cocoa" have added sugar. Level 3 reads only lists (oats, apples, peanuts and salt: none; yogurt and honey: added sugar) and asks for a drink and a snack with no added sugar, or the words that tell. Honey counts as added sugar when it is put in. Sweet treats are part of many family celebrations: the lesson is about finding the sugar, not about forbidding food.',
      },
    },
    '1:common-food-allergies': {
      title: 'Common Food Allergies: Know Them, Respect Friends',
      objective: 'Children name the common food allergies (milk, eggs, peanuts, tree nuts, soy, wheat, fish, shellfish, sesame), find a snack that is not safe for a friend, and show respect: never share or trade food, wash hands, include the friend, never tease or trick with food.',
      routine: 'Put food pictures on the rug. Children find the nine common allergy foods and set them on a poster. Then give each table a pretend friend card ("allergic to eggs") and a lunch tray of pictures: the table removes what the friend must not eat and plans one way to include the friend at lunch and at recess, then shares it with the class.',
      note: {
        mistake: 'Children think "just a little bit" cannot hurt, or that a food allergy is the same as not liking a food. Some think hiding a food in a lunch is a funny joke.',
        words: 'Say: "Even a tiny bit of the food can make a person with an allergy very sick. We never share or trade food, and we never trick a friend with food." Ask: "Which food could cause a food allergy? Is this safe and kind? How can we include our friend?" On Common Food Allergies: Know Them, Respect Friends, children circle the allergy food and sort the cards.',
        watch: 'Level 1 circles the food that often causes an allergy (an egg, cheese, peanut butter, fish, bread). Level 2 sorts cards: asking which snacks are safe and inviting the friend to play are safe and kind; "Just eat it. A little bit won\'t hurt," laughing at a special snack and hiding a peanut in a lunch as a joke are not. Level 3 finds the snack that is not safe, sorts trading egg salad and waving a cheese stick (not safe or kind) from washing hands and telling a grown-up when a friend\'s mouth itches (safe and kind), and writes a way to include a friend. Cheese and bread carry milk and wheat. Follow your school\'s allergy plan for real food.',
      },
    },
    // ================================================================ Grade 1: Feelings, Friends, and Staying Safe
    '1:big-feelings-and-stress': {
      title: 'Big Feelings and Stress: Good Stress, Hard Stress',
      objective: 'Children calm a big feeling before they act (stop, breathe slowly, count to five, then think), tell good stress (exciting, like before a birthday party) from hard stress (heavy, like when a pet dies), name signs of hard stress, and tell a trusted grown-up.',
      routine: 'Practice the calm-down together: stop with hands on the belly, breathe in slowly while counting to five on the fingers, breathe out, then say "Now I can think." Then read short cards ("Your birthday party starts in one hour," "You lost your favorite stuffed toy"); children lift both arms high for good stress or put both hands on the heart for hard stress.',
      note: {
        mistake: 'Children think all stress is bad, or that big feelings should be hidden. Some do not see a tummy ache, bad sleep or crying a lot as signs that a feeling is heavy.',
        words: 'Say: "When a feeling is very big, it is hard to think. Stop, breathe slowly and count to five. Then think." Ask: "Does this feel exciting or heavy? What can your body tell you? Who can you tell?" On Big Feelings and Stress: Good Stress, Hard Stress, children circle good stress or hard stress for each card and then check the best answer.',
        watch: 'Level 1 sorts four cards: opening a big present, a birthday party starting soon, being line leader and a roller coaster you wanted to try are good stress; a class pet that died, a best friend who moved away and a lost stuffed toy are hard stress. Level 2 adds two problems with the best answers "Breathe slowly and count to five" and "Tell a trusted grown-up how she feels." Level 3 adds Grandpa very sick in the hospital (hard stress) and asks what the child does first and next with a big feeling, or which grown-up they can tell. Some children carry hard stress at home: listen, and pass on to the counselor what a child shares.',
      },
    },
    '1:make-friends-solve-conflicts': {
      title: 'Making Friends and Solving Conflicts',
      objective: 'Children tell what helps a friendship (say hi, ask to play, share, take turns, listen, help, say sorry) from what hurts it, and choose a fair way to solve a disagreement: share, take turns, talk it out, play one game then the other, or get help from a grown-up.',
      routine: 'Give pairs one ball and one problem card: "You both want the swing," "You want to play tag and your friend wants to play catch." Each pair acts out one fair way: take turns, play one game then the other, or talk it out where each one says how they feel and listens. Two pairs show their solution and the class says why it is fair.',
      note: {
        mistake: 'Children think the fair way is that one child wins, or that the friend who is louder decides. Some think "say sorry" fixes a problem even when the same thing keeps happening.',
        words: 'Say: "To keep a friend: be kind, listen and help. When friends disagree, try a fair way: share, take turns, talk it out, or get help from a grown-up." Ask: "Does this help or hurt the friendship? What is a fair way to solve it?" On Making Friends and Solving Conflicts, children circle helps or hurts, then check a fair way to solve each problem.',
        watch: 'Level 1 sorts four cards: "Can I play too?", listening and sharing crayons help; "You can\'t sit here," making fun of a drawing and only playing your own game hurt. Level 2 adds taking turns on the swing and keeping the ball all recess, and two problems whose fair answers are "Take turns: one uses it, then the other" and "Take turns: one now, the other next time." Level 3 adds saying sorry when you bump someone, talking it out where one child says how he feels, getting help from a grown-up, and writes a problem and its solution, or two ways to keep a friend. When someone is hurt, getting a grown-up is always fair.',
      },
    },
    '1:different-ways-to-learn': {
      title: 'Different Ways to Learn: Helpful or Hurtful?',
      objective: 'Children tell helpful from hurtful ways to treat classmates who learn in different ways (who need more time, read slowly, use glasses, a hearing aid or a wheelchair, or are learning English): be patient and kind, include them, ask before helping, and never laugh or make fun.',
      routine: 'Read a short situation and let children show a choice with two cards, a green "helpful" and a red "hurtful": waiting while a classmate finishes reading, saying "Hurry up!", moving a chair so a wheelchair fits, showing a new classmate who is learning English where to line up. After each one, a child says what a helpful classmate would say aloud, such as "Would you like some help?"',
      note: {
        mistake: 'Children think helping means doing the work for a classmate, or that a classmate who learns differently does not want to play. Some think copying a way of talking is only a joke.',
        words: 'Say: "Everyone learns in different ways. Be patient, kind and helpful. Ask before you help, and never laugh." Ask: "Is it helpful or hurtful? What could you say instead?" On Different Ways to Learn: Helpful or Hurtful?, children circle helpful or hurtful for each card, then check the helpful thing to do.',
        watch: 'Level 1 sorts four cards: showing a classmate who is learning English where to line up, picking a classmate who reads slowly for your team and "Would you like some help?" are helpful; "You can\'t play, you learn too slow," laughing at a wrong word and copying how a classmate talks are hurtful. Level 2 adds waiting patiently and "Hurry up, you\'re so slow!", with best answers such as greeting a classmate "like any other day," changing the game so everyone can play, working quietly so she can think, and pointing to the glue and saying the word. Level 3 writes how to help, or what to say to a classmate learning to read. Never single out a child of the class as the example.',
      },
    },
    '1:teasing-or-bullying': {
      title: 'Teasing, Joking, Playing or Bullying?',
      objective: 'Children tell playing and joking (fun for everyone) from teasing (it hurts, so stop and say sorry) and bullying (mean on purpose, again and again), say how bullying harms the child who is bullied (sad, scared, alone) and the child who bullies (trouble, lost friends), and tell a trusted adult.',
      routine: 'Draw three columns on chart paper: "playing or joking," "teasing," "bullying." Read situation cards and ask two questions for each: "Is everyone having fun?" and "Does it happen again and again on purpose?" Children place each card. Then the class lists ways to help: invite the child to play, stand with them, tell a trusted adult. Practice the helping words; never act out bullying.',
      note: {
        mistake: 'Children call every mean moment bullying, or call bullying "just a joke." Many think telling an adult is tattling.',
        words: 'Say: "Bullying is mean on purpose, again and again, and the child cannot make it stop. If you are bullied or see bullying, tell a trusted adult, and keep telling until someone helps." Ask: "Is everyone having fun? Did it happen once or again and again? What could you do?" On Teasing, Joking, Playing or Bullying?, children circle one of three for each card.',
        watch: 'Level 1 sorts four cards: a funny joke the friends laugh at and two friends playing tag are playing; laughing at a haircut once and saying sorry, or "slowpoke" once in a race, are teasing; a group telling a child every day he cannot sit with them is bullying. Level 2 adds a child pushed off the slide every recess (bullying) and the best answers: the one who bullies gets in trouble and loses friends; invite a left-out child to play. Level 3 adds how the child who is bullied feels (sad, scared and alone) and a written way to help stop bullying. Talk about acts, never about children in the class. If a child discloses, listen, don\'t question them in front of the class, follow your school\'s procedure (Texas teachers are mandated reporters).',
      },
    },
    '1:safe-or-unsafe-stay-away': {
      title: 'Safe or Unsafe? Stay Away and Tell',
      objective: 'Children tell safe places (caring grown-ups nearby, safety rules, nothing that could badly hurt) from unsafe ones (deep water with no grown-up, a boiling pot, medicine left out, an empty building, a weapon), stay away, and if they ever see a gun or another weapon: Stop! Do not touch it. Leave the area. Tell a trusted adult.',
      routine: 'Sort place pictures on the rug into "safe" and "unsafe" and say what makes each one safe: a crossing guard, a coach, a librarian. Then practice the weapon steps with the whole body, with no toy weapon: freeze (Stop!), hands down at your sides (Do not touch it), walk to the door (Leave the area), go to the teacher (Tell a trusted adult). Say the four steps together.',
      note: {
        mistake: 'Children think a gun that looks like a toy is a toy, or that they may pick it up to give it to an adult. Some think a place they know, such as a friend\'s home, is safe even when danger is left out.',
        words: 'Say: "A safe place has caring grown-ups, safety rules, and nothing that could badly hurt you. If you ever see a gun: Stop! Do not touch it. Leave the area. Tell a trusted adult." Ask: "Is a grown-up watching? What could badly hurt you here? What are the four steps?" On Safe or Unsafe? Stay Away and Tell, children circle safe or unsafe, then number the steps.',
        watch: 'Level 1 sorts four places: a fenced playground with a grown-up, a crosswalk with a crossing guard and soccer practice with the coach are safe; a pool with no lifeguard, an empty building, a gun on a table and a boiling pot with no grown-up near are unsafe. Level 2 numbers the steps: Stop!, do not touch it, leave the area, tell a trusted adult. Level 3 asks what to do about a gun in a drawer at a friend\'s house, or a knife a friend found, and why a place is unsafe. Keep the talk calm. If a child discloses, listen, don\'t question them in front of the class, follow your school\'s procedure (Texas teachers are mandated reporters).',
      },
    },
    '1:medicine-safety': {
      title: 'Medicine Safety and Harmful Things',
      objective: 'Children tell over-the-counter medicine (sold on a store shelf) from prescription medicine (a doctor\'s order, one person\'s name on the label), take any medicine only from a trusted adult, and stay away from alcohol, tobacco, vapes, sniffing glue or markers and cleaners like bleach: do not touch or taste, tell an adult.',
      routine: 'Show clean, empty medicine boxes and a pharmacy bottle with a made-up name on the label. Children sort them into "store shelf" and "doctor\'s order" and find the name on the bottle: "Only for this person." Then hold up cards (a bottle under the sink, smoke in a room, a can of spray paint); children say: "Stay away and tell an adult."',
      note: {
        mistake: 'Children think a friend\'s or a family member\'s medicine is fine to take because medicine helps. Some think sniffing a marker is a game.',
        words: 'Say: "Medicine helps only when a trusted adult gives it to you. Prescription medicine has one person\'s name on it: it is only for that person." Ask: "Is it over-the-counter or prescription? Who can give you medicine?" On Medicine Safety and Harmful Things, children sort the medicines, then circle safe or not safe.',
        watch: 'Level 1 sorts two medicines (pain medicine or cough drops from the store: over-the-counter; a bottle "For Maria Lopez: 1 pill a day": prescription) and two cards: the school nurse giving you your medicine and telling an adult about pills are safe; pills that look like candy and tasting a grown-up\'s beer are not. Level 2 adds an inhaler for asthma (prescription), allergy medicine from the shelf, drinking from a bottle under the sink and sniffing glue (not safe), and leaving a smoky room (safe). Level 3 writes what the child will do on finding pills or a vape, or two trusted adults who give medicine. Talk about things, never a family\'s habits. If a child discloses, listen, don\'t question them in front of the class, follow your school\'s procedure (Texas teachers are mandated reporters).',
      },
    },

    // ================================================================ Grade 2: Healthy Body and Mind
    '2:nutrients-and-healthier-choices': {
      title: 'Food Groups: Nutrients and the Healthier Choice',
      objective: 'Children tell what nutrients food gives (carbohydrates energy, protein muscles, fats stored energy, vitamins, minerals and water to stay healthy), sort foods by the nutrient they give most, and choose the healthier food in a food group: whole grains, fresh fruit, baked instead of fried, low-fat milk.',
      routine: 'Hang two signs, "carbohydrates: energy" and "protein: muscles." Children take a food card (rice, a bagel, fish, eggs, ham, pasta), say what it gives most and stand under the sign. Then show pairs from one food group (white bread and whole-wheat bread, canned peaches in syrup and fresh peaches, french fries and a baked potato) and children point to the healthier one and say why.',
      note: {
        mistake: 'Children think "healthier" means one food is good and the other is bad, or that fat is never needed. Some put eggs or beans with carbohydrates because they are eaten at breakfast or with rice.',
        words: 'Say: "Nutrients are what food gives you. Carbohydrates give energy. Protein builds muscles. In every food group, some choices are healthier." Ask: "What does this food give you most? Which one is the healthier choice in this group, and why?" On Food Groups: Nutrients and the Healthier Choice, children circle carbohydrates or protein, then the healthier choice.',
        watch: 'Level 1 sorts four foods (rice, a bagel and bread give carbohydrates; fish, ham and eggs give protein). Level 2 adds pasta and two healthier choices in a food group (beans, a banana; or fresh peaches, raw carrots). Level 3 adds a potato (carbohydrates), healthier choices such as brown rice, whole-wheat bread and a baked potato, and asks for a healthy swap at lunch ("... instead of ..."), or a food with protein and one with carbohydrates. Any honest swap is right. Fried food and treats are part of many family meals: the lesson compares two foods of one group, it never judges a family\'s food.',
      },
    },
    '2:portions-of-each-food-group': {
      title: 'Portions of Each Food Group',
      objective: 'Children check a healthy portion from each food group with things they know (a cup of pasta like a baseball, chicken like a deck of cards, cheese like four dice, an apple like a tennis ball) and say that fruits and vegetables fill about half the plate.',
      routine: 'Set up a "portion store" on a table with a baseball, a deck of cards, four dice, a tennis ball, a ping-pong ball, a jar lid and a computer mouse. Pairs draw a food card with its food group, find the object that matches its portion and place them together. Then each pair builds a paper-plate lunch with fruits and vegetables on half of the plate and checks it against the objects.',
      note: {
        mistake: 'Children match by shape (an orange with a ball of any size) or by color instead of size. Many think a portion is the whole package, or that one big piece of chicken is fine when it covers the whole plate.',
        words: 'Say: "Use things you know to check a portion. Fill half your plate with fruits and vegetables." Ask: "Which food group is it? What is its portion about the size of? Is your chicken a healthy portion if it covers the whole plate?" On Portions of Each Food Group, children circle the object each portion is about the size of, then check the answers about a healthy plate.',
        watch: 'Level 1 matches four portions, each with its food group: an orange or an apple is a tennis ball, peanut butter a ping-pong ball, a pancake the lid of a big jar, a pat of butter the tip of your thumb, a slice of ham a deck of cards, a baked potato a computer mouse, cheese four dice. Level 2 adds a cup of pasta (a baseball) and questions with the answers "about half," "Yes, it is just right" and "No, it is too big." Level 3 asks whether chicken as big as the whole plate is healthy (no, it is too big) and plans a lunch with two food groups and their objects. Children\'s needs differ: talk about portions, never about anyone\'s body.',
      },
    },
    '2:germs-and-vaccines': {
      title: 'How Germs Spread and How Vaccines Help',
      objective: 'Children tell how germs spread (coughs and sneezes, dirty hands and things, shared cups and food) and how to stop them (washing hands with soap for 20 seconds, coughing into the elbow, using their own cup, staying home when sick), and say that vaccines teach the body to fight some germs before they get sick.',
      routine: 'Put a little glitter on one child\'s hands as the "germs." That child shakes hands with two others and touches a doorknob; the class sees how far the glitter went. Then everyone washes with soap for 20 seconds while singing, and checks the hands again. Finish with coughing into the elbow and a talk: "Vaccines teach your body to fight some germs before you get sick."',
      note: {
        mistake: 'Children think germs spread only when someone coughs right at you, or that rinsing with water is enough. Some think a vaccine is medicine for when you are already sick.',
        words: 'Say: "Germs spread through coughs and sneezes, dirty hands and shared cups. Vaccines teach your body to fight some germs before you get sick." Ask: "Does this spread germs or stop germs? What would stop it? Why do vaccines help others too?" On How Germs Spread and How Vaccines Help, children circle spreads or stops, then check the best answer.',
        watch: 'Level 1 sorts four cards: licking fingers after the bus seat, sharing a water bottle and eating a snack without washing after recess spread germs; throwing tissues in the trash, coughing into your elbow, using your own cup and getting vaccines on time stop them. Level 2 adds staying home with a fever and sneezing into your hands, then opening the door, and best answers: vaccines help the body fight some germs; "No thanks, let\'s use our own cups." Level 3 adds a written way germs spread and one way to stop them, or why vaccines matter (fewer germs spread to people who could get very sick). Some families make their own vaccine choices: teach what vaccines do and never ask a child about their own shots.',
      },
    },
    '2:asthma-diabetes-epilepsy': {
      title: 'Asthma, Diabetes and Epilepsy: Signs to Know',
      objective: 'Children sort signs by illness (asthma: wheezing, a tight chest; diabetes: very thirsty, very tired; epilepsy: seizures, staring and not answering), know that no one can catch them, and choose what to do: get an adult, help with an inhaler, include a classmate in play.',
      routine: 'Make three poster stations, one per illness, with its signs drawn. Groups visit each station and act out the helper\'s part only: bringing a classmate their inhaler and getting an adult; moving chairs away from a stuffed animal lying on the floor and getting an adult, without holding it down or putting anything in its mouth; telling an adult and letting a classmate eat a snack.',
      note: {
        mistake: 'Children think these illnesses are catching, like a cold, or that a classmate with one cannot play. Some think they should hold a person who is having a seizure, or put something in the mouth.',
        words: 'Say: "You cannot catch asthma, diabetes or epilepsy from a friend. If a classmate needs help, get an adult right away." Ask: "Which illness has this sign? What can a friend do? Can a classmate with epilepsy join the game?" On Asthma, Diabetes and Epilepsy: Signs to Know, children circle the illness for each card, then check what to do.',
        watch: 'Level 1 sorts four signs: checks the sugar in her blood every day and takes insulin (diabetes), falls down and shakes all over (epilepsy), coughing and a tight chest after running and uses an inhaler (asthma). Level 2 adds feeling very thirsty and going to the bathroom a lot, with best answers: move things away and get an adult right away; help him get his inhaler and tell an adult; let him play like everyone else; tell an adult and let her eat her snack. Level 3 adds staring and not answering for a few seconds (epilepsy), "Can you catch asthma?" (no, it is not spread by germs), and a written sign of asthma and of diabetes, or what to do in a seizure. Keep each child\'s health private and follow their health plan.',
      },
    },
    '2:food-allergy-reaction-signs': {
      title: 'Signs of a Food Allergy Reaction',
      objective: 'Children tell the signs of a food allergy reaction, which can start minutes after eating (an itchy mouth, hives, swollen lips or face, a tummy ache, throwing up, trouble breathing), from things that are not (a scraped knee, a loose tooth, feeling sleepy at bedtime), and tell an adult right away; in a bad reaction a grown-up gives epinephrine and calls 911.',
      routine: 'Read cards aloud: "swollen lips after eating shrimp," "a sore arm after throwing a ball," "red, itchy bumps right after eating peanuts." Children stand up for an allergy sign and stay seated for not a sign. For each sign, one child acts the next step: walk fast to the teacher and say, "My friend ate peanuts and her lips are swelling." Show a trainer auto-injector only if your nurse has one.',
      note: {
        mistake: 'Children think an allergy reaction always looks dramatic, so they wait when a friend says the mouth itches. Some think the friend should lie down quietly instead of telling an adult right away.',
        words: 'Say: "Signs can start minutes after eating. Tell an adult right away, and tell what the friend ate. In a bad reaction a grown-up gives epinephrine medicine and calls 911." Ask: "Is this an allergy sign? What do you do first? Why right away?" On Signs of a Food Allergy Reaction, children circle allergy sign or not an allergy sign, then check what to do.',
        watch: 'Level 1 sorts four cards: a swollen face after drinking milk, trouble breathing after a cookie with nuts and red, itchy bumps right after peanuts are allergy signs; feeling sleepy at bedtime, a sunburn after the beach and a scraped knee are not. Level 2 adds a loose tooth, a sore arm, swollen lips after shrimp, and best answers: hives; call 911. Level 3 adds "Tell an adult what she ate" and asks for two signs and what to do, or why to tell right away. A child does not give epinephrine: a grown-up does. Follow each child\'s allergy plan and keep it private.',
      },
    },
    '2:positive-and-negative-stressors': {
      title: 'Stress: Positive and Negative Stressors',
      objective: 'Children tell a positive stressor (a new sport they wanted, a class play) that can make them excited and help them do their best from a negative stressor (a sick family member, being teased, changing schools, a lost pet) that can make them worried or sad and make it hard to listen and learn, and talk to a trusted adult.',
      routine: 'Give each child two cards: a sun for positive and a cloud for negative. Read short situations ("You start the swim lessons you asked for," "Your dog ran away") and children hold up a card. After each cloud, the class names one thing that helps: talk to a trusted adult, take slow breaths, draw it. After each sun, they say how it helps: "It helps me work hard."',
      note: {
        mistake: 'Children think all stress is bad, so they call a class play or a tryout negative. Some think negative stress should be kept inside and not told to anyone.',
        words: 'Say: "A positive stressor can make you excited and help you do your best. A negative stressor can make you worried or sad and make it hard to learn. Talk to a trusted adult." Ask: "Is it positive or negative? How might it change how someone feels or acts?" On Stress: Positive and Negative Stressors, children circle positive or negative, then check the best answer.',
        watch: 'Level 1 sorts four cards: swim lessons you asked for, practicing for the class play, planning a class party and the science museum trip are positive; a best friend mad at you, changing schools mid-year and being teased every day on the bus are negative. Level 2 adds a very sick grandpa and a runaway dog (negative), a soccer tryout (positive), and best answers: negative stress is changing how he feels and acts; talk to a trusted adult; she may find it hard to pay attention. Level 3 asks for a positive stressor and how it helps, a negative one and whom to tell, or how negative stress makes learning hard. A child may name something real and heavy: listen, and pass it on to the counselor.',
      },
    },

    // ================================================================ Grade 2: Safe Choices and Caring Friends
    '2:signs-after-a-bite': {
      title: 'Ticks and Mosquitoes: Signs of Illness After a Bite',
      objective: 'Children tell a normal bite (a tiny pink mark, a small itchy bump, a red spot gone in a few days) from warning signs of illness days or weeks after a tick or mosquito bite (a red bull\'s-eye rash, a fever, a headache, aches, feeling very tired), and tell an adult and see a doctor.',
      routine: 'Draw two big circles on the board: "just a normal bite" and "warning sign." Children read a card aloud and tape it in a circle: "a bite that itches for one day," "a red ring rash, like a bull\'s-eye, near a tick bite," "a fever a week after a tick bite." For each warning sign, the class says the two steps together: "Tell an adult. See a doctor."',
      note: {
        mistake: 'Children think a bite that itches a lot is the dangerous one, or that a sign must show up right away. Some do not tell about a tick at all because it is already gone.',
        words: 'Say: "Most bites just itch. A tick or mosquito bite can sometimes make you sick days or weeks later. Tell an adult about every tick you find." Ask: "Is it a warning sign or just a normal bite? When did it start? What do you do?" On Ticks and Mosquitoes: Signs of Illness After a Bite, children circle warning sign or normal bite, then check what to do.',
        watch: 'Level 1 sorts four cards: a tiny pink mark, a bite that itches for one day and a little red spot gone in a few days are normal; a bull\'s-eye rash near a tick bite, a bad headache and aches after many mosquito bites and sore, achy knees weeks after a tick bite are warning signs. Level 2 adds a fever a week after a tick bite, with best answers: tell an adult about the trip and the bites; tell an adult about the tick and see a doctor; the adult can remove it and watch for illness. Level 3 adds feeling very tired and achy for days, the bull\'s-eye as a sign of Lyme disease, and asks what the child will do on finding a tick and one or two warning signs. A child never pulls off a tick: an adult does.',
      },
    },
    // ================================================================ Grade 3: Wellness and Health Care (last lesson)
    '3:where-to-get-health-information': {
      title: 'Where to Get Health Information',
      objective: 'Children tell reliable sources of health information (a parent or guardian, a doctor, a dentist, a pharmacist, the school nurse) from unreliable ones (an ad, a stranger online, a rumor), ask three questions (Who says it? Do they know about health? Are they selling something?) and choose the best person to ask.',
      routine: 'Put source cards around the room: a pharmacist, a pop-up "Grow taller in one week!", the school nurse, a rumor on the bus, a dentist, a seller\'s video about vitamin gummies. Pairs visit each card and ask the three questions aloud, then mark it reliable or not. Finish with "Who would you ask?": a tooth that hurts, how much medicine to take, a fever that will not go away.',
      note: {
        mistake: 'Children trust a source because it is popular, loud or on a screen, or because a friend said it. Some think any adult knows about every health question, so they do not match the question to the right helper.',
        words: 'Say: "Ask three questions: Who says it? Do they know about health? Are they trying to sell me something?" Ask: "Is this source reliable? Who is the best person to ask about a tooth, about medicine, about a fever?" On Where to Get Health Information, children circle reliable or not reliable for each source, then the best person to ask.',
        watch: 'Level 1 sorts four sources: a pharmacist, your doctor, your parent or guardian and a health book your teacher picked are reliable; an ad that says a candy makes you smarter, a rumor from a kid on the bus, a video by someone selling vitamin gummies and a stranger in a video game chat are not. Level 2 adds the school nurse and the best person to ask: a dentist for a tooth that hurts with ice cream, a pharmacist for how much medicine to take, the school nurse for an eye hurt at recess. Level 3 adds a pop-up "Lose weight fast!" and a doctor for a fever that will not go away, and asks for two reliable sources, or the three questions for a drink ad.',
      },
    },
    // ================================================================ Grade 3: Healthy Body and Brain
    '3:diseases-not-caused-by-germs': {
      title: 'Diseases Not Caused by Germs',
      objective: 'Children tell diseases caused by germs, which can spread from person to person (a cold, the flu, strep throat, chickenpox, a stomach bug, pinkeye), from diseases not caused by germs, which cannot be caught (asthma, allergies, diabetes, heart disease, cancer, epilepsy).',
      routine: 'Give pairs ten disease cards and a T-chart: "caused by germs: can spread" and "not caused by germs: cannot be caught." Pairs sort, then compare with another pair and settle any disagreement with the box. Finish with a class talk: "A classmate with epilepsy joins our game. Could you catch it?" and "What can you do to stay well with a cold going around?"',
      note: {
        mistake: 'Children think every illness is catching, so they avoid a classmate with asthma, diabetes or cancer. Some think a person with a disease not caused by germs did something wrong to get it.',
        words: 'Say: "Germs cause some diseases, and those can spread. Other diseases are not caused by germs, and you cannot catch them." Ask: "Is it caused by germs? Can you catch it? What can a friend do?" On Diseases Not Caused by Germs, children circle caused by germs or not caused by germs for each disease, then check the best answer.',
        watch: 'Level 1 sorts five diseases (chickenpox, a stomach bug, a cold and the flu are caused by germs; cancer, heart disease, diabetes and asthma are not). Level 2 adds strep throat and best answers: "No. Diabetes is not caused by germs"; "Include him. Epilepsy is not catching"; "Stay home and see a doctor" for an illness that spreads. Level 3 adds pinkeye (germs), a peanut allergy and epilepsy (not), the answer "smoking and not being active" for habits that can lead to some diseases, and asks the child to name two diseases not caused by germs, or to explain the difference between the flu and asthma. Many children have a family member with one of these diseases: say clearly that it is nobody\'s fault, and keep the talk kind.',
      },
    },
    '3:tick-check': {
      title: 'Check for Ticks and Get an Adult',
      objective: 'Children do a tick check after time in grass or woods, look in the hidden places (hair, behind the ears, under the arms, behind the knees, the waist), and if they find a tick, do not squeeze or pull it but get an adult, who removes it with tweezers and watches for a rash or fever.',
      routine: 'Hide small dark paper dots, some as small as a poppy seed, on a large paper body outline: in the hair, behind the ears, under the arms, behind the knees, at the waist. Pairs search with a magnifying glass and name each place. Then they put the steps of a tick check in order on cards: come inside, clothes in the wash, check the hidden places, find a tick and get an adult.',
      note: {
        mistake: 'Children think a tick is big and easy to see, so they look only at the arms and legs. Many think pulling off a tick fast is brave.',
        words: 'Say: "Ticks are tiny and dark and hide in warm places. If you find one, do not pull it off yourself. Get an adult." Ask: "Where do you check? What do you do if you find one? What do you watch for in the next weeks?" On Check for Ticks and Get an Adult, children number the steps, sort the places, then check what to do.',
        watch: 'Level 1 numbers four steps after playing in tall grass (come inside, check the hidden places, tell an adult, the adult removes the tick: 3, 4, 1, 2 top to bottom), or after a hike with a shower, a mirror and watching for a rash or a fever. It sorts places to check (in the hair, around the belly button, under the arms, behind the ears and knees) from places where ticks do not hide (in your mouth, the palm of your hand, fingernails after washing). Level 2 adds best answers: ticks hide in warm, hidden places; leave it and tell an adult right away; a red ring rash after a tick bite means seeing a doctor. Level 3 asks for the child\'s own tick check, or why an adult removes a tick. Children check themselves; an adult helps with the hair.',
      },
    },
    '3:your-growing-brain': {
      title: 'Your Growing Brain: Keep It Healthy',
      objective: 'Children say that the brain keeps growing and making new connections, that practice makes the connections stronger so a skill gets easier, and sort what helps the brain (sleep, healthy food, water, exercise, learning, a helmet) from what hurts it (too little sleep, a screen all day, staying up late, skating without a helmet).',
      routine: 'Draw two "brain cells" on the board and connect them with a thin line. Children practice a short tongue twister or a clap pattern five times; after each try, a child thickens the line with a marker. The class sees the path grow stronger. Then children sort cards into "helps my brain" and "hurts my brain" on a big brain outline.',
      note: {
        mistake: 'Children think people are born smart or not, so practice cannot change the brain. Some think the brain needs sleep only when they feel tired, or that a helmet matters only for big tricks.',
        words: 'Say: "Your brain keeps growing. When you practice, the connections get stronger, and the skill gets easier." Ask: "Does it help or hurt your brain? What happens in your brain when you practice? What will you do this week for your brain?" On Your Growing Brain: Keep It Healthy, children circle helps or hurts for each card, then check the best answer.',
        watch: 'Level 1 sorts four cards: drinking water, reading a new book, eating fish, eggs and berries and sleeping 10 hours each night help; skating without a helmet, sitting in front of a screen all day and staying up very late on school nights hurt. Level 2 adds sleeping only five hours (hurts), running and playing outside (helps), and best answers: the brain grows and rests during sleep; learn and practice new things; wear a helmet; the connections for spelling got stronger. Level 3 adds wearing a helmet on a bike and asks for two things to do this week, or a skill that got easier with practice. Children\'s bedtimes depend on their homes: talk about what helps, never blame a child for late nights.',
      },
    },
    '3:when-stress-helps': {
      title: 'When Stress Helps: Focus, Energy, Drive',
      objective: 'Children name the good outcomes a little stress before something important can give (creativity, focus, energy, drive, a sense of purpose), and tell helpful stress from stress that goes on and on, which is not healthy and is a reason to talk to a trusted adult.',
      routine: 'Give a two-minute challenge: build the tallest tower from ten cards. Afterward, children talk about how the short time felt and what it gave them: new ideas (creativity), close attention (focus), a body ready to go (energy), wanting to try again (drive). Then talk about worry that lasts for weeks.',
      note: {
        mistake: 'Children think all stress is bad and should be avoided, or that feeling nervous before a race means something is wrong. Some think stress that lasts for weeks is just something to put up with.',
        words: 'Say: "A little stress before something important can help you. It can give you creativity, focus, energy, drive and a sense of purpose. Stress that goes on and on is not healthy: talk to a trusted adult." Ask: "Which good outcome did the stress give? When is stress not helpful anymore?" On When Stress Helps: Focus, Energy, Drive, children circle the good outcome in each story.',
        watch: 'Level 1 has four stories: leading a food drive that helps families (a sense of purpose), wanting to keep practicing after losing a chess game or a hard practice (drive), paying close attention with a test coming or in a spelling bee (focus), a clever bridge design in five minutes (creativity), a body ready to run before a race (energy). Level 2 adds best answers such as "It gave him energy and focus" and "Talk to a trusted adult." Level 3 adds a child worried every day for weeks who cannot sleep (talk to a trusted adult), shaky hands before a piano recital and the best playing ever (focus and energy), and asks about a time stress helped, or how to tell helpful from unhealthy stress. A child who writes about long worry may need the counselor.',
      },
    },
    // ================================================================ Grade 3: Healthy Friendships and Staying Safe
    '3:healthy-unhealthy-friendships': {
      title: 'Healthy and Unhealthy Friendships',
      objective: 'Children tell a healthy friendship (respect, honesty, taking turns, support) from an unhealthy one (bossing, put-downs, lies, jealousy, pressure), and talk to a trusted adult when a friendship feels unhealthy.',
      routine: 'Make a "friendship meter" on the floor from healthy to unhealthy with tape. Read short stories ("A friend says you cannot be her friend if you play with anyone else," "Two friends take turns choosing the game") and children stand on the meter where the story belongs and say which clue told them.',
      note: {
        mistake: 'Children think a friend who is jealous or bossy shows how much they care. Some think a healthy friend never disagrees, or that they must do what a friend asks to keep the friendship.',
        words: 'Say: "Healthy friends respect you, tell the truth, take turns, support you and let you have other friends. If a friendship feels unhealthy, talk to a trusted adult." Ask: "Is this friendship healthy or unhealthy? Which clue tells you? What could you say?" On Healthy and Unhealthy Friendships, children circle healthy or unhealthy for each friendship, then check the best answer.',
        watch: 'Level 1 sorts four friendships: helping a friend study and cheering when the other team wins are healthy; "you cannot be my friend if you play with anyone else," telling private news to make others laugh and always deciding the game are unhealthy. Level 2 adds "Take the candy from the store, or you\'re not my friend" (unhealthy) and taking turns choosing (healthy), with best answers: you can be yourself and disagree kindly; healthy friends let you have other friends; tell your friend how you feel and talk to a trusted adult. Level 3 adds being happy when a friend plays with other kids and "Say no. Healthy friends don\'t ask you to lie," and asks for two signs of a healthy friendship and one warning sign. Talk about the stories, never about friendships in the class.',
      },
    },
    '3:support-and-acceptance': {
      title: 'Support and Acceptance: Everyone Belongs',
      objective: 'Children support classmates with different learning needs (be patient, offer help kindly, give extra time, celebrate effort) and show acceptance of differences in looks, speech, learning, movement, culture and family, and never mock.',
      routine: 'Each child writes one thing that makes them different (a language, a food, a family tradition, a way they learn best) on a puzzle piece. The class fits the pieces into one big class picture. Then practice support in pairs: speak clearly facing a classmate, show steps with gestures, and respect "No, thanks. I want to try."',
      note: {
        mistake: 'Children think helping means taking over, so they do the work for a classmate who did not ask. Some think a joke about an accent, a food or a family is harmless if the person is not there.',
        words: 'Say: "Be patient, offer help kindly, and accept a no, thanks. Be curious and kind about differences. Include everyone. Never mock." Ask: "Does it show acceptance? How could you support this classmate? What if they say no, thanks?" On Support and Acceptance: Everyone Belongs, children circle shows acceptance or does not, then check how to support each classmate.',
        watch: 'Level 1 sorts four cards: asking a classmate to teach a word in her language, sitting with a new student who uses a wheelchair and "Nice work!" after a hard task show acceptance; leaving out a student because she has two moms, laughing at how someone pronounces a word and copying how a classmate walks do not. Level 2 adds picking a partner who reads more slowly, learning the sign for "hello" for a deaf classmate (acceptance) and "That food smells weird" (not), with support answers: face him and invite him to play; show her with gestures and examples; respect that and let her try. Level 3 adds "You\'re too slow" (not) and reading instructions together, and asks how the child is different from a friend, or two ways to support. Every child\'s family belongs.',
      },
    },
    '3:my-personal-safety-plan': {
      title: 'My Personal Safety Plan',
      objective: 'Children complete a personal safety plan with a parent or caregiver (full name, address with ZIP code, a parent\'s or caregiver\'s phone, two trusted adults and their numbers, a meeting place, 911), learn it by heart, and share it only with safe helpers (the police, the teacher, a 911 helper), never with strangers or online.',
      routine: 'Write a made-up address on three strips (a name, a street line, a city-state-ZIP line) and let pairs put them in order as on an envelope. Then play "Safe to share?" with cards: a police officer when you are lost, a player in an online game, a 911 helper in an emergency, a stranger at the store. The plan itself goes home in an envelope; children never read their address aloud in class.',
      note: {
        mistake: 'Children mix up the order of an address, putting the city first or leaving out the ZIP code. Some think it is fine to type the address into a website or a game that promises a prize.',
        words: 'Say: "A safety plan has your full address, a parent\'s number, two trusted adults, a meeting place, and 911 for emergencies. Share it only with safe helpers." Ask: "Is it safe to share here? Which line of an address comes first? Who are your two trusted adults?" On My Personal Safety Plan, children sort the cards, then complete the plan at home with a parent or caregiver.',
        watch: 'Level 1 sorts two cards: the teacher for the school form and a police officer when lost are safe to share with; a person who messages you on a tablet and a stranger who asks at the store are not. Level 2 has three: a 911 helper in an emergency is safe; a website giving away toys and a player in an online game are not; the plan adds two trusted adults. Level 3 orders an address top to bottom (the name, the street line, the city line with state and ZIP: 3, 1, 2 on one copy) and adds a meeting place. Homes change: a child who has moved, lives in two homes or in a shelter writes what the family gives. Keep each plan private.',
      },
    },
    '3:safe-places-walk-away-tell': {
      title: 'Safe Places and Staying Safe: Walk Away and Tell',
      objective: 'Children tell safe places (caring adults, clear rules, good lighting, a way to get help) from unsafe ones (fighting, threats, weapons, drugs, no adult watching), walk away from fights, never touch a weapon or drugs, and tell a trusted adult whenever they feel unsafe.',
      routine: 'Make a map of the school and the neighborhood on chart paper. Children mark safe places with a green dot (the office with staff, the library, the club with a coach) and talk about what makes them safe. Then practice the moves for an unsafe moment, never the danger itself: walk away from a pretend crowd, go to a green dot, and say "I feel unsafe. Can you help me?"',
      note: {
        mistake: 'Children think a place is safe because it is familiar or because other kids are there. Some think telling about a threat makes it worse.',
        words: 'Say: "Stay with trusted people, walk away from fights, never touch a weapon or drugs, and always tell a trusted adult when you feel unsafe. Keep telling until someone helps." Ask: "Is the place safe or unsafe? What makes it so? Whom would you tell?" On Safe Places and Staying Safe: Walk Away and Tell, children circle safe or unsafe for each place, then check what to do.',
        watch: 'Level 1 sorts four places: a park with your family, an after-school club with a coach and a well-lit library are safe; an alley where older kids fight, a group that says you must fight to join and a party where adults drink a lot and nobody watches the kids are unsafe. Level 2 adds an empty building after dark and the school office with staff, with answers such as "Move away and tell the recess teacher" and "An adult can help make a plan to keep you safe." Level 3 adds a house where a gun is left out ("Do not touch it. Tell an adult.") and asks for a safe place in the child\'s life, or whom they would tell. If a child discloses, listen, don\'t question them in front of the class, follow your school\'s procedure (Texas teachers are mandated reporters).',
      },
    },
    '3:every-child-deserves-care': {
      title: 'Every Child Deserves Care: Needs, Safety and Telling',
      objective: 'Children tell what every child needs (food, clothes, a safe place to sleep, a doctor, school, a grown-up who watches over them) from wants, know that neglect and abuse are never the child\'s fault, and tell a trusted adult about any secret of being hurt, and keep telling until someone helps.',
      routine: 'Sort picture cards on two trays: "every child needs" and "nice to want" (a phone, a theme park trip, the newest video game). Then name a "telling team" together: each child writes three trusted adults on a hand outline. Read the line "Tell, and keep telling until someone helps" together. Talk about needs and telling only; never role-play harm.',
      note: {
        mistake: 'Children think a child who is hurt or not cared for did something to cause it, or that a secret must always be kept. Some think that if the first adult does not help, there is nothing more to do.',
        words: 'Say: "Every child deserves care and safety. It is never the child\'s fault. A surprise is fun and is told soon. A secret about being hurt or touched must be told: tell a trusted adult, and keep telling until someone helps." Ask: "Need or want? Whom could you tell?" On Every Child Deserves Care, children circle a need or a want, then check the best answer.',
        watch: 'Level 1 sorts four cards: clean clothes, a grown-up who watches over you and a doctor are needs; a phone of your own, name-brand sneakers and a theme park trip are wants. Level 2 adds food each day (need), a backyard pool and a video game (wants), and best answers: keep telling other trusted adults until someone helps; it is never the child\'s fault. Level 3 adds going to school and a safe place to sleep, and asks for three trusted adults, or the difference between a surprise and an unsafe secret. Never ask what a child has at home. If a child discloses, stay calm, listen, do not question for details, and follow your school\'s reporting procedure (Texas teachers are mandated reporters).',
      },
    },
    '3:media-safety': {
      title: 'Safe Online: Keep Personal Information Private',
      objective: 'Children keep personal information private online (full name, address, school, phone number, passwords, photos, where they are), tell a trusted adult when a stranger asks for any of it, are kind online, and know that posts can stay forever.',
      routine: 'Give each pair a stack of cards and two envelopes: "okay to share" and "keep private." Pairs sort cards such as a favorite book, the name of your school, a photo of yourself, where you are right now, a favorite color. Then read a pretend chat message ("Send me a picture of you!") and the class says the two moves together: "Do not send it. Tell a trusted adult."',
      note: {
        mistake: 'Children think the name of their school or a photo is harmless because it is not their address. Some think a message that disappears is gone forever, or that a mean post is only a joke.',
        words: 'Say: "Keep personal information private. Be kind online. Posts can stay forever. Tell a trusted adult about anything that makes you uncomfortable." Ask: "Would you share this with someone online you have never met? What do you do if someone asks for a photo?" On Safe Online: Keep Personal Information Private, children circle okay to share or keep private, then check what to do.',
        watch: 'Level 1 sorts four cards: your home address, the name of your school and your password are private; your favorite animal, book and color are okay to share. Level 2 adds a photo of yourself, where you are right now and your phone number (private) and that you like soccer (okay), with best answers: do not answer, tell a trusted adult; do not send it, tell a trusted adult; a video call with your aunt while your dad is nearby is safe; when classmates post mean things, the classmate is hurt and the posters can be disciplined. Level 3 asks for three rules for staying safe online, or what to do about cyberbullying. If a child shows or tells you about a worrying contact online, follow your school\'s reporting procedure.',
      },
    },
    '3:medicine-use-and-misuse': {
      title: 'Medicine: Proper Use and Misuse',
      objective: 'Children tell proper use of medicine (your own medicine, from a trusted adult, in the label amount) from misuse (someone else\'s medicine, more than the label says), and name harmful effects of alcohol, tobacco, vapes, inhalants and cleaners now and later.',
      routine: 'Show a clean, empty medicine box and read its label aloud together: whose medicine, how much, how often. Then children sort cards into "proper use" and "misuse," holding up a green or a red card. Finish with a chart: harm now (coughing, dizziness) and later (lung, heart, liver, brain).',
      note: {
        mistake: 'Children think more medicine works faster, or that stopping an antibiotic when they feel better is fine. Some think sharing a pill with a friend who feels the same is kind.',
        words: 'Say: "Proper use: a trusted adult gives you your own medicine in the amount on the label. Misuse: someone else\'s medicine, or more than the label says." Ask: "Is it proper use or misuse? What harm can it do?" On Medicine: Proper Use and Misuse, children circle proper use or misuse for each card, then a harmful effect of each substance.',
        watch: 'Level 1 sorts four cards: a dad who reads the label first and finishing every dose of the antibiotic are proper use; a sister\'s prescription, two extra pills, giving a friend a pill and medicine found in a drawer are misuse. Level 2 adds the school nurse giving your own asthma medicine (proper use) and harmful effects: years of drinking alcohol damage the liver, breathing fumes from glue or spray cans damages the brain, drinking bleach poisons and burns. Level 3 adds smoking for many years (lung disease and cancer), more often than the label says (misuse), and asks for two rules for medicine, or what to tell a friend who says vaping is harmless. Talk about things, never a family\'s habits. If a child discloses, listen, don\'t question them in front of the class, follow your school\'s procedure (Texas teachers are mandated reporters).',
      },
    },
    '3:body-systems-and-saying-no': {
      title: 'Body Systems and Refusal Skills',
      objective: 'Children match each harm to the body system it hurts most (tobacco and vapes: lungs and heart; alcohol: brain and liver; inhalants: brain) and use the refusal steps: say no, give a reason, suggest something else, walk away and tell a trusted adult.',
      routine: 'Put four body-system posters on the walls (respiratory, circulatory, nervous, digestive). Children take a sentence card ("Vaping makes the heart beat fast") and walk to its system. Then pairs practice the four refusal steps with a card that says "Want to try?", never with a real or pretend cigarette: "No, thanks." "It hurts my lungs." "Let\'s play ball." Then walk away and tell.',
      note: {
        mistake: 'Children think vapes are harmless because they smell sweet. Some think saying no is enough and skip telling a trusted adult.',
        words: 'Say: "Each substance harms a body system. Say no clearly, give a reason, suggest something else, walk away and tell a trusted adult." Ask: "Which body system does it harm most? What is your reason? What could you suggest?" On Body Systems and Refusal Skills, children circle the body system, then number the refusal steps.',
        watch: 'Level 1 matches four sentences: alcohol damages the liver (the digestive system), sniffing inhalants damages the brain (the nervous system), vaping makes the heart beat fast (the circulatory system), smoking damages the lungs and tobacco causes shortness of breath (the respiratory system). Level 2 adds alcohol slows thinking and balance (the nervous system) and numbers the steps: say no clearly, give a reason, suggest something else, walk away and tell (1, 4, 2, 3 top to bottom on one copy). Level 3 asks for a written refusal to a friend who offers a vape with all the steps, or how tobacco affects the respiratory system. Talk about substances, never about people. If a child discloses, listen, don\'t question them in front of the class, follow your school\'s procedure (Texas teachers are mandated reporters).',
      },
    },
    '3:friends-pressure-say-no': {
      title: 'Friends, Pressure and Saying No',
      objective: 'Children tell a friend\'s positive influence from a negative one (a dare, "Just once," "Everyone does it"), refuse (say no, give a reason, suggest something else, walk away), and report to a trusted adult what was offered, who offered it and where.',
      routine: 'Read pressure lines from cards in a flat, calm voice (the teacher reads them, never a child): "Just once. Nobody will find out." Children answer in pairs with the refusal steps and a reason: "No thanks. I don\'t want to hurt my lungs. Let\'s go play." Then the class practices reporting: what was offered, who offered it, where. Name it reporting, not getting a friend in trouble.',
      note: {
        mistake: 'Children think a real friend never pressures them, so they miss the pressure inside a joke or a dare. Many think reporting a friend is betraying them.',
        words: 'Say: "Friends can push you toward a bad choice or help you make a good one. Say no, give a reason, suggest something else, and walk away. Then tell a trusted adult. Reporting keeps everyone safe." Ask: "Is it a positive or a negative influence? What would you say? What do you tell the adult?" On Friends, Pressure and Saying No, children circle positive or negative influence, then check the best answer.',
        watch: 'Level 1 sorts four friends: "No way. Let\'s go shoot hoops instead" and "Let\'s tell my mom what that kid offered us" are positive; "It\'s only once," "Don\'t be a baby. Just one sip," "If you don\'t try it, you can\'t be in our club" and "I dare you to sniff the marker" are negative. Level 2 adds "Everyone in fifth grade vapes," with best answers: it is reporting to keep you and your friend safe; "No thanks. I don\'t want to hurt my lungs"; tell what was offered, who offered it and where. Level 3 asks for a written refusal to a dare to try a cigarette and whom to tell, or a friend who is a positive influence. If a child reports an offer, act on it, talk privately, and follow your school\'s reporting procedure.',
      },
    },
    // ================================================================ Grade 3: Healthy Body, Healthy Choices
    '3:nutrients-and-fats': {
      title: 'Nutrients and Fats: What They Do',
      objective: 'Children tell the job of each nutrient (carbohydrates, proteins, fats, vitamins, minerals, water) and sort saturated fats (mostly solid, mostly from animals: butter, bacon) from unsaturated fats (mostly liquid, from plants and fish: olive oil, fish), the healthier choice.',
      routine: 'Put a dish of butter and a dish of olive oil side by side at room temperature. Children observe which is solid and which is liquid and where each comes from. Then sort food cards into "saturated" and "unsaturated." Finish with a swap round: each pair writes one swap ("olive oil instead of butter") on a sticky note for the class chart.',
      note: {
        mistake: 'Children think all fat is bad, so they want to cut fat out entirely, or mix up the jobs of proteins and carbohydrates. Some think peanut butter is a saturated fat because it is thick.',
        words: 'Say: "Every nutrient has a job. Fats store energy. Saturated fats are mostly solid and come mostly from animals; unsaturated fats are mostly liquid and come from plants and fish. Unsaturated fats are the healthier choice." Ask: "What is the job of this nutrient? Is this fat saturated or unsaturated? What swap could you make?" On Nutrients and Fats: What They Do, children circle the job of each nutrient, then sort the fats.',
        watch: 'Level 1 matches four nutrients to their jobs: fats store energy for later, vitamin C helps cuts heal, calcium builds strong bones and teeth, water carries nutrients and cools the body, proteins build and repair muscles, carbohydrates give the body energy. Level 2 sorts two fats: butter and ice cream are saturated; peanut butter and a fish are unsaturated. Level 3 adds bacon (saturated) and asks for a swap ("use ... instead of ..."), or how to tell the two fats apart with an example of each. Peanut butter is thick but its fat is mostly unsaturated: the page counts it so. Talk about foods and swaps, never about anyone\'s body.',
      },
    },
    '3:read-the-label': {
      title: 'Read the Label: Added Sugars and Allergens',
      objective: 'Children read a Nutrition Facts label to find the added sugars (the line "Includes __g Added Sugars" under Total Sugars; 0g means none was added) and read the ingredients and the "Contains" line for the nine major allergens (milk, eggs, fish, shellfish, tree nuts, peanuts, wheat, soy, sesame), every time.',
      routine: 'Bring clean, empty food packages. Pairs find the Nutrition Facts, put a finger on "Total Sugars," then move down one line to "Includes __g Added Sugars" and write the number on a sticky note. Next they find the "Contains" line and circle each allergen on a photocopy of the label. Pairs swap packages and check each other.',
      note: {
        mistake: 'Children read "Total Sugars" as the added sugar, or think 0g added sugars means the food has no sugar at all. Some look only at the picture on the front, or think a snack that was safe last week needs no new check.',
        words: 'Say: "Find Total Sugars. The line under it tells the added sugar. Then read the ingredients and the Contains line for allergens. Read the label every time." Ask: "Does this food have added sugars? How many grams? Which allergen is in it?" On Read the Label: Added Sugars and Allergens, children read each label and answer the two questions.',
        watch: 'Level 1 has one label: whole-wheat bread (2g added sugars, from honey; contains wheat) or shrimp fried rice (2g added; contains shellfish, eggs, soy, wheat, and the choices offer soy). Level 2 has two labels: cheese crackers (0g added; wheat), chocolate milk (12g added of 24g total; milk), roasted peanuts (0g added; peanuts). Level 3 reads sesame pretzels (0g added; sesame) and checks two answers: "Total Sugars 15g, Includes 0g Added Sugars" means no sugar was added when it was made; allergens are found in the ingredients and the Contains line; read the label again every time. It asks for a home snack label or how to find added sugars. Honey is added sugar. Follow each child\'s allergy plan.',
      },
    },
    // ================================================================ Grade 2: Feelings, Friends, and Respect
    '2:thoughts-feelings-i-message': {
      title: 'Thoughts, Feelings and Saying What I Need',
      objective: 'Children match a thought to the feeling it brings ("Nobody will play with me" brings a lonely feeling, "I can try again" brings hope), choose the healthy way to say a feeling (a calm voice, kind words) over yelling or grabbing, and write an I-message: "I feel ... when ... I need ...".',
      routine: 'Write the frame "I feel ... when ... I need ..." on a sentence strip. Read a thought aloud ("He took my turn on purpose!") and children name the feeling with a face. Then partners turn it into an I-message ("I feel mad when you take my turn. I need a turn next.") and say it in a calm voice. Two pairs share. Then change one thought into a hopeful one together.',
      note: {
        mistake: 'Children think feelings just happen and cannot change with a new thought. Some think an I-message blames the other child ("I feel mad because you are mean"), or think saying a need is the same as demanding it.',
        words: 'Say: "What you think changes how you feel. Say what you feel and need in a calm voice." Ask: "Which feeling does this thought bring? What thought could help? How could you say it in an I-message?" On Thoughts, Feelings and Saying What I Need, children circle the feeling each thought brings, then check the healthy way to say it.',
        watch: 'Level 1 matches four thoughts: "I miss my grandma" (sad), "He took my turn on purpose!" (angry), "Nobody will play with me" (lonely), "What if I forget my lines in the play?" (worried), "That big dog might bite me" (scared), "I did it! I finished the puzzle!" (proud). Level 2 adds "I can try again next time" (hopeful) and "Tomorrow we go to the beach!" (excited), with healthy answers such as "I feel mad. I need a minute alone," "I feel scared. Can we keep a light on?" and raising a hand to ask for a snack. Level 3 adds "May I have a turn next?" and asks for an I-message, or a thought that brings hope. Every feeling is okay; the lesson is about how we say it.',
      },
    },
    '2:reading-feelings-clues': {
      title: 'Reading Feelings: Face, Body and Words',
      objective: 'Children read how someone feels from clues of the face (a smile, a frown, wide eyes), the body (crossed arms, stomping, looking down, yawning) and the words and voice (a shout, a shaking voice), name the feeling, and choose a kind thing to say or do.',
      routine: 'Play "feelings charades": a child draws a feeling card and shows it with the face and body only, such as crossed arms and stomping feet, or a yawn and rubbing eyes. The class names the feeling and the clue that told them. Then add the voice: the same child says one sentence in that feeling. Finish by asking what a friend could do.',
      note: {
        mistake: 'Children read only the face and miss the body and the voice, or guess the feeling from what they would feel. Some name a feeling but do not think about what would help the other person.',
        words: 'Say: "You can tell how someone feels by looking at the face and body and by listening to the words and the voice." Ask: "Which clue tells you? How might they feel? What could you say or do?" On Reading Feelings: Face, Body and Words, children read the clues and circle how each person feels, then check what they could do.',
        watch: 'Level 1 reads four clues: jumping up and down and shouting "Yes! We won!" (excited), arms crossed and stomping (angry), looking down with tears (sad), yawning and rubbing eyes (tired), a wide-open mouth and "Wow! I didn\'t know!" (surprised), smiling and laughing (happy). Level 2 adds scratching the head and "Huh? What do I do?" (confused) and asks which clue shows fear (his shaking voice and scared face) and what a child at the edge of the games may feel (shy or left out). Level 3 adds "Are you okay? Do you want to share mine?" for a child who dropped his ice cream, and asks for a face clue and a body clue of a feeling. Some children show feelings differently: say "can mean," not "always means."',
      },
    },
    '2:good-friends-fix-a-friendship': {
      title: 'Good Friends and Fixing a Friendship',
      objective: 'Children tell what makes a good friend (kind, honest, fair, a good listener, someone you can trust) from what does not (lies, put-downs, jealousy), keep a friendship (take turns, keep promises) and fix one in steps: calm down, talk and listen, say sorry, agree on a plan together.',
      routine: 'Write the four repair steps on cards and give them to a group out of order. The group puts them in order and acts out a small, everyday problem with them (two friends both want to choose the game): take a breath, each tells how they feel while the other listens, say sorry for your part, shake hands on a plan. The class checks the order of the cards.',
      note: {
        mistake: 'Children think a good friend only plays with them and nobody else, or that saying sorry ends a problem without talking. Some think a friend who is mad has to be left alone forever.',
        words: 'Say: "A good friend is kind, honest, fair, a good listener and someone you can trust. To fix a friendship: calm down, talk and listen, say sorry, and make a plan together." Ask: "Is that a good friend? What comes first when you fix a friendship? What could you say?" On Good Friends and Fixing a Friendship, children sort the cards, then check how to keep or fix the friendship.',
        watch: 'Level 1 sorts four cards: keeps promises, takes turns choosing, helps you when you fall (a good friend); tells lies about you, gets mad when you play with others, plays with you only when nobody else is around, makes fun of you in front of others (not). Level 2 adds is happy for you when you win and listens when you are sad, and best answers: say sorry and tell her what you like about it; take turns choosing; ask the new kid to sit with you. Level 3 numbers the repair steps (calm down, talk and listen, agree on a plan: 3, 1, 2 top to bottom) and answers a broken pencil with "Say sorry and offer one of yours." A friend who is unkind again and again is a reason to tell an adult.',
      },
    },
    '2:respectful-words-kindness': {
      title: 'Respectful Words and Kindness',
      objective: 'Children use respectful words (please, thank you, excuse me, a calm voice, looking at the person and listening) at home, at school and everywhere, and sort kind acts into kind to others (a thank-you note, helping hands, friendly words) and kind to myself ("I can learn this," rest, deep breaths, asking for help).',
      routine: 'Put two hoops on the floor labeled "kind to others" and "kind to myself." Children act out a kind act from a card (holding the door, taking deep breaths, saying "Great job!" to a teammate) and the class decides which hoop it goes in. Then each child turns a rude request ("Give me the glue!") into a respectful one ("May I please use the glue?") and says it to a partner.',
      note: {
        mistake: 'Children think kindness is only for others and that being kind to yourself is selfish. Some think respectful words are only for grown-ups and not needed with friends.',
        words: 'Say: "Respectful words are please, thank you, excuse me and a calm voice. Be kind to others, and be kind to yourself, too." Ask: "Is it kind to others or kind to myself? How could you say it in a respectful way?" On Respectful Words and Kindness, children sort the kind acts, then check the respectful way to say it.',
        watch: 'Level 1 sorts four acts: a thank-you note to the bus driver, helping pick up spilled crayons and "Great job!" to a teammate are kind to others; asking for help when something is hard, getting enough sleep, drinking water and resting, and deep breaths when upset are kind to myself. Level 2 adds asking a new student to join your game and respectful answers: "Thank you, Grandpa!", "Could you help me get started?", "Excuse me, may I say something?" Level 3 adds telling yourself "I can try again" and holding the door, and asks for a kindness plan (one act for a friend, one for myself), or how to say "I disagree" respectfully. Respectful words look a little different in every family and culture; all are welcome.',
      },
    },
    '2:learning-strategies': {
      title: 'Different Learning Needs: Strategies That Help',
      objective: 'Children choose a strategy that helps them or a classmate learn: ask for help, work in a quiet spot, do one small part at a time, use a picture checklist, read with a buddy, and for others: face a classmate who cannot hear well and speak clearly, point to a picture for a classmate learning English, wait quietly until someone is done.',
      routine: 'Give pairs a big, messy job: put away a box of mixed classroom things. First they try it all at once. Then they use a picture checklist with three small steps (crayons, books, blocks) and compare how it felt. Finish with a strategy wall: each child adds a sticky note with one strategy that helps them, such as a quiet spot or a buddy.',
      note: {
        mistake: 'Children think a strategy is "cheating" or only for children who struggle. Some think helping a classmate means doing it for them instead of facing them, speaking clearly or waiting.',
        words: 'Say: "Everyone learns in different ways. A strategy is a smart way to help yourself or someone else learn." Ask: "What could help here? What would help you? What would help your classmate?" On Different Learning Needs: Strategies That Help, read each problem; children check the strategy that helps.',
        watch: 'Each level is a set of problems with one strategy that helps: wait quietly until she is done; he can ask to work in a quiet spot; he can use a picture checklist; face him and speak clearly; she can do one small part at a time; point to a picture of the word. Level 1 has two problems, Level 2 three, and Level 3 three more with a written part: something hard to learn and a strategy that helps me, or how to help a classmate who learns in a different way. Any honest strategy a child writes is right. Never name a child of the class as the one who needs a strategy.',
      },
    },
    // ================================================================ Grade 2: Staying Safe and Telling a Trusted Adult
    '2:my-two-trusted-adults': {
      title: 'My Safety Plan: Two Trusted Adults',
      objective: 'Children tell who can be a trusted adult outside their family (a teacher, the principal, the school nurse or counselor, a coach, a neighbor the family knows) from who is not (a stranger, a person they met online, an adult who asks them to keep secrets from their family), fill in a safety plan with two trusted adults and their numbers, and call 911 only when someone is badly hurt or in danger.',
      routine: 'Each child traces a hand on paper. On the thumb they draw a grown-up at home, and on two fingers two trusted adults outside the home that they choose with the class: the teacher, the nurse, the counselor, a coach. The class reads "never asks you to keep a secret from your family" together. Then act out a 911 choice: "Is this an emergency?" for a few cards.',
      note: {
        mistake: 'Children think any adult who is nice to them, or who knows their name, is a trusted adult. Some think 911 is for any problem, such as a lost toy.',
        words: 'Say: "A trusted adult keeps you safe and helps you. Know two trusted adults outside your family and their phone numbers. A trusted adult never asks you to keep a secret from your family." Ask: "Can this person be a trusted adult? Who are your two? When do we call 911?" On My Safety Plan: Two Trusted Adults, children sort the cards; the plan is filled in at home.',
        watch: 'Level 1 sorts two cards: a neighbor my family knows well can be a trusted adult; an adult who asks me to keep secrets from my family and a stranger at the store are not. Level 2 has three: my principal, the school nurse and my soccer coach can be; a man I met online and a person who sends me messages in a game are not. Level 3 adds a ten-digit number written the right way (214-555-0137) and when to call 911: when someone is badly hurt or in danger. Every child\'s trusted adults are right for them: families, foster families and children in care differ. The plan stays private; send it home in an envelope.',
      },
    },
    '2:strangers-and-unsafe-situations': {
      title: 'Strangers and Unsafe Situations',
      objective: 'Children never go anywhere with a stranger or take a gift without asking their trusted adult first; if a stranger asks them to come along, they say no, get away and tell a trusted adult; when lost they ask a police officer or a store worker at the counter.',
      routine: 'Practice the three steps as a class with clear, calm words: "No!" in a strong voice, turn and walk fast toward the teacher (get away), then say "A person I don\'t know asked me to go with him" (tell). Read cards aloud and let children decide safe or unsafe with a thumbs up or down. Practice the response only; no one plays the stranger.',
      note: {
        mistake: 'Children think a stranger looks scary, so a friendly person with a puppy or candy seems safe. Many think it is rude to say no to an adult, or that a person who knows their mom\'s name was sent by her.',
        words: 'Say: "Grown-ups who need help ask other grown-ups, not children. Say no, get away, tell, and keep telling until someone helps." Ask: "Is it safe or unsafe? What are the three steps? Who can help when you are lost?" On Strangers and Unsafe Situations, children circle safe or unsafe, then check what to do.',
        watch: 'Level 1 sorts four cards: checking with your parent or caregiver first, a pickup adult who knows the family password and asking a store worker at the counter when lost are safe; candy from someone you do not know, a stranger in a car with a lost puppy and walking home alone through an empty lot are unsafe. Level 2 adds a stranger who asks you to keep a secret from your family (unsafe), with best answers: do not answer, go to your adult; say no, run the other way and tell an adult. Level 3 adds staying with your class on the field trip and "your mom sent him" (unsafe), and asks for the three steps, or who helps when lost. If a child tells you something that worries you, follow your school\'s reporting procedure (Texas teachers are mandated reporters).',
      },
    },
    '2:online-safety-requests': {
      title: 'Online Safety: Unsafe Requests and Asking an Adult',
      objective: 'Children tell a safe online moment from an unsafe request (a photo, the school, a password, a meeting, a secret), do not answer and show a trusted adult, ask an adult before downloading, buying, chatting or sharing, and know that cyberbullying hurts.',
      routine: 'Make a paper "screen" with pop-up cards: "What school do you go to?", "Type your password to win a prize!", "Want to meet at the park?", "Grandma is calling." Children decide for each: safe, or unsafe request. For each unsafe one, they practice the moves: hands off the keys, turn the screen to the teacher, say "Look at this message."',
      note: {
        mistake: 'Children think a friendly player in a game is a friend, so telling the school or a photo is fine. Some think they will get in trouble if they show an adult a message, so they hide it.',
        words: 'Say: "If someone online asks for your photo, your school, your password or to meet, or asks you to keep a secret: do not answer, show a trusted adult. You will not be in trouble for showing." Ask: "Is it safe or an unsafe request? Who should you ask before you download or chat?" On Online Safety: Unsafe Requests and Asking an Adult, children circle safe or unsafe, then check what to do.',
        watch: 'Level 1 sorts four cards: a grandma video call with mom there, mom helping send a birthday message and dad helping pick a math game are safe; "Don\'t tell your family we talk," someone asking for a photo and a pop-up asking for your password are unsafe requests. Level 2 adds a player who asks what school you go to or to meet at the park, with best answers: an adult can check that it is safe; ask a trusted adult first. Level 3 adds logging in to the class reading app with the teacher, the harm of cyberbullying (the child is hurt and the kids get in trouble), "Do not reply. Show a trusted adult," and a written unsafe request and what to do. If a child shows you a worrying message, follow your school\'s reporting procedure.',
      },
    },
    '2:weapons-dont-touch-leave-tell': {
      title: 'Weapons: Don\'t Touch, Leave, Tell',
      objective: 'Children say that a gun or a knife no adult is watching is dangerous (a gun can be loaded even if it looks like a toy and can go off by accident), and that if they see one they Stop!, do not touch it, leave the area and tell a trusted adult right away.',
      routine: 'Post the four steps as big cards: Stop!, Do not touch it, Leave the area, Tell a trusted adult. Children say each step with a motion: freeze, hands at the sides, walk to the door, go to the teacher. Practice with a picture card "on the table" only; never bring in a toy gun or a real knife.',
      note: {
        mistake: 'Children think hiding a gun so nobody gets hurt is helpful, or that a gun that looks like a toy is safe to check. Some think telling about a classmate with a knife gets the classmate in trouble.',
        words: 'Say: "Treat every gun as real. If you see one: Stop! Do not touch it. Leave the area. Tell a trusted adult right away. Keep telling until someone helps." Ask: "What comes first? Why is a gun dangerous when no adult is watching?" On Weapons: Don\'t Touch, Leave, Tell, children number the steps, then sort the choices.',
        watch: 'Level 1 numbers the four steps (Stop!, do not touch it, leave the area, tell a trusted adult) and sorts two choices: leaving the room when you see a gun on a table and walking away when a friend wants to show you a gun are safe; playing with a knife found in the park and showing a gun to friends are unsafe. Level 2 adds telling a teacher a classmate has a knife (safe) and hiding a gun you found (unsafe), with best answers "Do not touch it. Leave and tell an adult" and "Treat it as real." Level 3 asks why a gun is dangerous when no adult watches (it can go off by accident and hurt someone) and has the child write the four steps and who they would tell. Keep the talk calm. If a child tells of a weapon or harm, act at once, don\'t question them in front of the class, follow your school\'s procedure (Texas teachers are mandated reporters).',
      },
    },
    '2:reporting-or-tattling': {
      title: 'Bullying: Its Harm, and Reporting or Tattling',
      objective: 'Children tell reporting (to keep someone safe or to get help) from tattling (telling to get someone in trouble over something small), say how bullying hurts the victim (sad, scared, alone) and what happens to the child who bullies, and report when someone is hurt or unsafe.',
      routine: 'Hold up two signs, a shield for "reporting: keeps someone safe" and a small pebble for "tattling: something small." Read cards: a boy fell off the swing and his arm hurts; a classmate colored outside the lines; a big kid pushes a first grader every day. Children point to a sign. For each tattling card, they say what to do instead: wait, or ask for a turn.',
      note: {
        mistake: 'Children think all telling is tattling and stay quiet when someone is hurt or bullied. Others tell about every small thing.',
        words: 'Say: "Reporting is telling to keep someone safe or to get help. If someone is hurt or unsafe, telling is never tattling. If you are not sure, tell an adult, and keep telling until someone helps." Ask: "Is someone hurt or in danger? Is it reporting or tattling? How does bullying make a child feel?" On Bullying: Its Harm, and Reporting or Tattling, children circle reporting or tattling, then check the best answer.',
        watch: 'Level 1 sorts four cards: a boy hurt on the swing, a big kid who pushes a first grader every day and a classmate with a knife in his backpack are reporting; an unsharpened pencil and two cookies instead of one are tattling. Level 2 adds a crying child stuck on the climbing dome (reporting), with best answers: an adult can help keep the child safe; the child who bullies loses friends and gets in trouble. Level 3 adds mean names again and again (reporting), how a bullied child feels (scared, and does not want to ride the bus), and a written difference with an example. If a child reports harm, act on it, don\'t question them in front of the class, follow your school\'s procedure (Texas teachers are mandated reporters).',
      },
    },
    '2:medicines-and-saying-no': {
      title: 'Medicines and Harmful Substances: Say No',
      objective: 'Children tell prescription medicine (ordered by a doctor for one person and one illness) from over-the-counter medicine (sold on store shelves), that alcohol, tobacco, vapes, sniffing fumes and cleaners harm the body, and that when a friend asks them to try one they say no, walk away and tell an adult.',
      routine: 'Sort clean, empty medicine boxes and a pharmacy bottle into "doctor orders it" and "store shelf." Then practice refusal in pairs with a card, never with real items: you read "Want to try a sip?" or "Want to try this vape?" in a flat voice, and each child says "No," turns, walks three steps away, and tells you.',
      note: {
        mistake: 'Children think a store medicine is safe in any amount because no doctor ordered it, or that a friend\'s or sibling\'s medicine is fine. Saying no to an older kid is hard.',
        words: 'Say: "Medicine helps only in the right amount, from a trusted adult. If a friend asks you to try alcohol, a vape or fumes: say no, walk away, tell an adult. Keep telling until someone helps." Ask: "Prescription or over-the-counter? What does smoking do to the body?" On Medicines and Harmful Substances: Say No, children sort the medicines, then check what to do.',
        watch: 'Level 1 sorts three medicines (store cream for a bug bite and allergy pills are over-the-counter; an antibiotic and insulin are prescription) and checks one answer: smoking harms the lungs and the heart; an older kid\'s sip of beer gets "Say no, walk away and tell an adult." Level 2 adds an inhaler for asthma (prescription) and "Say no. Sniffing fumes hurts the brain." Level 3 adds medicine with one person\'s name on the label and a written refusal to a friend with a vape, or the difference between the two kinds of medicine. Talk about things, never a family\'s habits. If a child discloses, listen, don\'t question them in front of the class, follow your school\'s procedure (Texas teachers are mandated reporters).',
      },
    },
  },
};
