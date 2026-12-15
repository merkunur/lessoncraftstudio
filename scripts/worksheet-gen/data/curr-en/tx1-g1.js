/**
 * tx1-g1.js — the Grade 1 bank of the English Texas batch TX1 (types/_shared/curr-en-tx1.js; 2026-12-15). The child
 * reads the cards (short sentences at a grade 1 level); the teacher reads the box aloud first. American English.
 *
 * Forms: sort cards [text, group index, picture?]; choose items [problem, right, wrong, wrong…] or
 * { s, q, right, wrong }; pick items [question, right picture, wrong pictures…]; match items [left, answer, picture?,
 * answers it could also defend (never offered beside it)]; order lists { head, steps (in order) }.
 */
'use strict';

module.exports = {
  /* ---------------------------------------------------------------- G1-830 lice, ticks, mosquitoes (HE.1.2.D) */
  'G1-830': {
    lines: 'HE.1.2.D: describe where head lice and biting insects that may cause illness, including ticks and mosquitos, are commonly encountered and how to avoid them.',
    teach: 'Ticks wait in tall grass, bushes and woods; mosquitoes lay their eggs in still water; many mosquitoes bite most at dusk and dawn, and some bite in the daytime; head lice live in hair and pass from head to head and on shared combs, brushes, hats and pillows. To avoid them: stay on the trail, wear long sleeves and pants, use bug spray with a grown-up, empty standing water, keep your own hat and comb, and have a grown-up check you for ticks after you play outside.',
    learn: { title: 'Where biting bugs are found', lines: ['Ticks wait in tall grass and woods. Mosquitoes lay eggs in still water. Head lice live in hair and spread from head to head.', 'Stay on the trail, wear long sleeves and pants, use bug spray with a grown-up, and keep your own hat and comb.'], pic: 'insects and bugs/mosquito' },
    sort: { cols: ['ticks', 'mosquitoes', 'head lice'], lead: 'Which bug is it? Circle “ticks”, “mosquitoes” or “head lice” for each card.', cards: [
      ['They wait in tall grass and bushes.', 0], ['They hide in the woods and grab on when you walk by.', 0], ['Dogs can bring them in from a field.', 0], ['A grown-up takes them off the skin with tweezers.', 0],
      ['They lay eggs in still water, like puddles.', 1], ['They have wings and fly.', 1], ['They buzz, and many bite most at dusk and dawn.', 1], ['An old bucket of rainwater helps them grow.', 1],
      ['They live in hair, close to the head.', 2], ['They spread when people share combs and hats.', 2], ['Their tiny eggs, called nits, stick to hair.', 2], ['A special shampoo and comb get rid of them.', 2],
    ] },
    choose: { ask: 'What should you do?', items: [
      ['You are going on a hike in the woods.', 'Wear long pants and stay on the trail.', 'Wear shorts and walk in the tall grass.', 'Sit down in the bushes to rest.'],
      ['There is an old bucket of rainwater in the yard.', 'Ask a grown-up to empty it.', 'Add more water to it.', 'Leave it there all summer.'],
      ['Your friend wants to trade hats at recess.', 'Say, “Let’s keep our own hats.”', 'Trade hats and wear hers all day.', 'Try on every hat in the class.'],
      ['You are playing outside in the evening near a pond.', 'Put on bug spray with a grown-up.', 'Splash in the puddles by the pond.', 'Roll up your sleeves and pant legs.'],
      ['At a sleepover, you need to brush your hair.', 'Use your own brush.', 'Borrow your friend’s brush.', 'Share one brush with everyone.'],
      ['You come in from playing in the woods.', 'Ask a grown-up to check you for ticks.', 'Go straight to bed in your clothes.', 'Roll in the tall grass again.'],
    ] },
    write: { frames: [{ prompt: 'Where do ticks live? Write one way to stay away from them.', accept: 'tall grass, bushes or woods, and any true way to avoid ticks (long pants, stay on the trail, a tick check)' }, { prompt: 'Where do mosquitoes lay eggs? Write one way to avoid bites.', accept: 'still water (puddles, buckets), and any true way to avoid bites (bug spray with a grown-up, long sleeves, empty standing water)' }] },
    plan: { 1: ['learn', 'sort:3', 'choose:1'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:4', 'choose:1', 'write'] },
  },

  /* ---------------------------------------------------------------- G1-831 vitamins and minerals (HE.1.6.A) */
  'G1-831': {
    lines: 'HE.1.6.A: explain that fruits, proteins, vegetables, and dairy provide essential vitamins and minerals.',
    teach: 'Fruits, vegetables, protein foods and dairy give the body vitamins and minerals it needs to grow and stay well: vitamin C (oranges, strawberries) helps you heal; vitamin A (carrots, spinach) helps your eyes; calcium (milk, cheese, yogurt) builds bones and teeth; iron (meat, beans, spinach) helps your blood carry oxygen; protein (fish, eggs, beans) builds muscles.',
    learn: { title: 'Vitamins and minerals', lines: ['Fruits, vegetables, protein foods and dairy give your body vitamins and minerals.', 'Vitamin C helps you heal. Vitamin A helps your eyes. Calcium builds strong bones and teeth. Protein builds muscles.'], pic: 'fruits/orange' },
    sort: { cols: ['fruit', 'vegetable', 'protein', 'dairy'], lead: 'Which food group is it? Circle one for each food.', cards: [
      ['an apple', 0, 'fruits/apple'], ['a banana', 0, 'fruits/banana'], ['an orange', 0, 'fruits/orange'], ['a pear', 0, 'fruits/pear'], ['a strawberry', 0, 'fruits/strawberry'],
      ['a carrot', 1, 'vegetables/carrot'], ['broccoli', 1, 'vegetables/broccoli'], ['spinach', 1, 'vegetables/spinach'], ['lettuce', 1, 'vegetables/lettuce'],
      ['eggs', 2, 'At the Supermarket/egg'], ['a fish', 2, 'At the Supermarket/fish'], ['ham', 2, 'At the Supermarket/ham'],
      ['milk', 3, 'At the Supermarket/milk'], ['cheese', 3, 'At the Supermarket/cheese'], ['yogurt', 3, 'breakfast/yoghurt'],
    ] },
    match: { lead: 'What does it give your body? Circle the answer.', items: [
      ['Milk, cheese and yogurt give …', 'calcium for strong bones', null, ['protein for strong muscles']],
      ['Oranges and strawberries give …', 'vitamin C to help you heal', null, ['iron to help your blood']],
      ['Carrots and sweet potatoes give …', 'vitamin A for your eyes'],
      ['Fish, eggs and beans give …', 'protein for strong muscles', null, ['iron to help your blood']],
      ['Beef, beans and spinach give …', 'iron to help your blood', null, ['vitamin A for your eyes', 'protein for strong muscles']],
    ] },
    write: { frames: [{ prompt: 'Name a food you like that gives you calcium. What does calcium do?', accept: 'any calcium food (milk, cheese, yogurt), and that calcium builds strong bones and teeth' }, { prompt: 'Name a fruit that gives you vitamin C. How does vitamin C help you?', accept: 'any vitamin C fruit (orange, strawberry, kiwi), and that vitamin C helps you heal' }] },
    plan: { 1: ['learn', 'sort:5'], 2: ['learn', 'sort:3', 'match:2'], 3: ['sort:3', 'match:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G1-832 portions compared to objects (HE.1.6.B) */
  'G1-832': {
    lines: 'HE.1.6.B: identify recommended portion sizes by comparing portions to familiar objects such as a golf ball for a cookie or a frisbee for a dinner plate.',
    teach: 'A portion can be measured with things you know: a cup of cereal or pasta is about a baseball; a portion of chicken or fish is about a deck of cards; a portion of cheese is about four dice; an apple is about a tennis ball; a cookie is about a golf ball; a baked potato is about a computer mouse; a pat of butter is about the tip of your thumb; a dinner plate is about a frisbee. Bring the real objects to class if you can.',
    learn: { title: 'How big is a portion?', lines: ['You can check a portion by comparing it to things you know.', 'A cup of cereal is about the size of a baseball. A cookie is about the size of a golf ball.'] },
    match: { lead: 'A healthy portion is about the size of what? Circle one.', items: [
      ['a cup of cereal', 'a baseball', 'At the Supermarket/cereal', ['your fist']],
      ['a piece of chicken', 'a deck of cards', null, ['the palm of your hand']],
      ['a piece of cheese', 'four dice', 'At the Supermarket/cheese', ['your thumb']],
      ['an apple', 'a tennis ball', 'fruits/apple'],
      ['a cookie', 'a golf ball', 'bakery/cookie', ['a ping-pong ball']],
      ['a baked potato', 'a computer mouse', 'vegetables/potato'],
      ['a pat of butter', 'the tip of your thumb', 'At the Supermarket/butter', ['four dice']],
      ['a dinner plate', 'a frisbee', 'around the house/plate'],
      ['a piece of fish', 'a deck of cards', 'At the Supermarket/fish', ['the palm of your hand']],
    ], extra: ['a car', 'a basketball', 'a bus', 'a pea'] },
    sort: { cols: ['just right', 'too much'], lead: 'Is it a just-right portion for a child or too much? Circle one.', cards: [
      ['chicken the size of a deck of cards', 0], ['one apple, about a tennis ball', 0], ['cereal about the size of a baseball', 0], ['cheese the size of four dice', 0], ['one cookie, about a golf ball', 0],
      ['a whole bag of chips', 1], ['cereal that fills a mixing bowl', 1], ['three big scoops of ice cream', 1], ['a steak as big as your plate', 1], ['a whole pizza for one child', 1],
    ] },
    write: { frames: [{ prompt: 'Pick a food you ate today. Its portion was about the size of what?', accept: 'any food and any familiar object that fits its portion' }, { prompt: 'Draw or write: what is about the size of a healthy portion of cereal?', accept: 'a baseball (or the child’s fist), drawn or written' }] },
    plan: { 1: ['learn', 'match:4'], 2: ['learn', 'match:3', 'sort:3'], 3: ['match:4', 'sort:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G1-833 added sugar (HE.1.6.D) */
  'G1-833': {
    lines: 'HE.1.6.D: identify ingredients that make foods and drinks unhealthy such as added sugar and other sweeteners.',
    teach: 'Added sugar is sugar or another sweetener put into a food or drink when it is made (sugar, corn syrup, honey, syrup). Soda, candy, cookies, cake, ice cream and sweet drinks have a lot of it. Fruit, vegetables, plain milk and water have no added sugar (fruit and milk have natural sugar). Too much added sugar harms teeth and health. On an ingredient list, look for the words sugar, syrup, honey and sweetener.',
    learn: { title: 'Added sugar', lines: ['Added sugar is put into a food or drink when it is made. Soda, candy and cookies have a lot of it.', 'Fruit, vegetables, plain milk and water have no added sugar. On a label, look for the words sugar, syrup, honey and sweetener.'], pic: 'At the Supermarket/soda' },
    sort: { cols: ['added sugar', 'no added sugar'], lead: 'Circle “added sugar” or “no added sugar” for each one.', cards: [
      ['soda', 0, 'At the Supermarket/soda'], ['candy', 0, 'At the Supermarket/candy'], ['a chocolate bar', 0, 'At the Supermarket/chocolate_bar'], ['a donut', 0, 'desserts and sweets/donut'],
      ['a cupcake', 0, 'bakery/cupcake'], ['a lollipop', 0, 'desserts and sweets/lollipop'], ['lemonade', 0, 'summer/lemonade'], ['a milkshake', 0, 'desserts and sweets/milkshake'],
      ['water', 1, 'At the Supermarket/water'], ['plain milk', 1, 'At the Supermarket/milk'], ['an apple', 1, 'fruits/apple'], ['a banana', 1, 'fruits/banana'],
      ['a carrot', 1, 'vegetables/carrot'], ['broccoli', 1, 'vegetables/broccoli'], ['eggs', 1, 'At the Supermarket/egg'], ['a strawberry', 1, 'fruits/strawberry'],
    ] },
    sort2: { cols: ['added sugar', 'no added sugar'], lead: 'Read each ingredient list. Look for sugar, syrup, honey or sweetener. Circle one.', cards: [
      ['Ingredients: corn, sugar, salt', 0], ['Ingredients: milk, sugar, cocoa', 0], ['Ingredients: water, corn syrup, lemon juice', 0], ['Ingredients: yogurt, honey', 0],
      ['Ingredients: flour, sugar, butter, eggs', 0], ['Ingredients: oats, brown sugar, raisins', 0],
      ['Ingredients: apples', 1], ['Ingredients: oats', 1], ['Ingredients: peanuts, salt', 1], ['Ingredients: tomatoes, water, salt', 1], ['Ingredients: rice, water', 1], ['Ingredients: milk', 1],
    ] },
    write: { frames: [{ prompt: 'Name a drink and a snack with no added sugar.', accept: 'any drink with no added sugar (water, plain milk) and any snack with no added sugar' }, { prompt: 'Which words on a label tell you a food has added sugar?', accept: 'any added-sugar word: sugar, syrup, corn syrup, honey, cane juice' }] },
    plan: { 1: ['learn', 'sort:5'], 2: ['learn', 'sort:3', 'sort2:3'], 3: ['sort2:5', 'write'] },
  },

  /* ---------------------------------------------------------------- G1-834 common food allergies (HE.1.8.A) */
  'G1-834': {
    lines: 'HE.1.8.A: identify common food allergies and explain the importance of respecting others who have allergies.',
    teach: 'The most common food allergies are to milk, eggs, peanuts, tree nuts, soy, wheat, fish, shellfish and sesame. Even a tiny bit of the food can make a person with the allergy very sick. Respect friends with allergies: never share or trade food, wash your hands after eating, include them, and never tease or trick them with food.',
    learn: { title: 'Common food allergies', lines: ['Common food allergies are to milk, eggs, peanuts, tree nuts, soy, wheat, fish, shellfish and sesame.', 'Respect friends with allergies: never share or trade food, wash your hands, and include them in your games.'], pic: 'At the Supermarket/peanut_butter' },
    pick: { lead: 'Circle the food that often causes a food allergy.', items: [
      ['Which food often causes a food allergy?', 'At the Supermarket/egg', 'fruits/apple', 'vegetables/carrot'],
      ['Which one can cause a food allergy?', 'At the Supermarket/peanut_butter', 'fruits/pear', 'vegetables/broccoli'],
      ['Circle the food that many children are allergic to.', 'At the Supermarket/milk', 'fruits/banana', 'vegetables/potato'],
      ['Which food do many people have an allergy to?', 'At the Supermarket/fish', 'fruits/orange', 'vegetables/lettuce'],
      ['Find the food that often causes allergies.', 'At the Supermarket/bread', 'fruits/apple', 'vegetables/broccoli'],
      ['Which of these foods often causes a food allergy?', 'At the Supermarket/cheese', 'fruits/pear', 'vegetables/carrot'],
    ] },
    sort: { cols: ['safe and kind', 'not safe or kind'], lead: 'Circle “safe and kind” or “not safe or kind” for each card.', cards: [
      ['Sit with Omar at the allergy-safe table.', 0], ['Wash your hands after a peanut butter sandwich.', 0], ['Ask Ana which snacks are safe for her.', 0], ['Tell a grown-up if Zoe says her mouth itches after lunch.', 0], ['Invite Noah to play after lunch.', 0],
      ['Say, “Just eat it. A little bit won’t hurt.”', 1], ['Wave a cheese stick at Lily, who is allergic to milk.', 1], ['Trade your egg salad for Ben’s crackers.', 1], ['Laugh at Kai’s special snack.', 1], ['Hide a peanut in Mia’s lunch as a joke.', 1],
    ] },
    choose: { ask: 'Which snack is NOT safe for this child?', items: [
      ['Lily is allergic to milk.', 'cheese', 'an apple', 'carrots'],
      ['Ben is allergic to eggs.', 'scrambled eggs', 'grapes', 'popcorn'],
      ['Mia is allergic to peanuts.', 'peanut butter', 'a banana', 'cucumber slices'],
      ['Sam is allergic to wheat.', 'a slice of bread', 'an orange', 'cheese'],
      ['Ana is allergic to fish.', 'tuna', 'rice', 'a pear'],
      ['Leo is allergic to shellfish.', 'shrimp', 'a peach', 'corn'],
    ] },
    write: { frames: [{ prompt: 'Write one way to include a friend who has a food allergy.', accept: 'any act that includes the friend or keeps them safe (sit together, play together, ask which snacks are safe)' }, { prompt: 'Why should you never share food with a friend who has an allergy?', accept: 'even a tiny bit of the food can make the friend very sick' }] },
    plan: { 1: ['learn', 'pick:3'], 2: ['learn', 'pick:2', 'sort:3'], 3: ['choose:2', 'sort:3', 'write'] },
  },

  /* ---------------------------------------------------------------- G1-835 big feelings and stress (HE.1.3.B, 1.5.B, 1.5.C) */
  'G1-835': {
    lines: 'HE.1.3.B: discuss and explain how emotions can interrupt thinking and the self-management process. HE.1.5.B: identify situations that can create positive stress and positive emotions. HE.1.5.C: discuss the signs and symptoms associated with negative stress such as loss or grief.',
    teach: 'When a feeling is very big (angry, scared, upset), the body gets tense and it is hard to think clearly, so calm the body first: stop, breathe slowly, count to five, then think. Good stress feels exciting (a birthday, a race, a new baby at home). Hard stress feels heavy, such as when a pet dies or a friend moves away; its signs can be a tummy ache, trouble sleeping, crying a lot or not wanting to play. Tell a trusted grown-up.',
    note: 'A child may be living with a loss right now. Let children share only if they want to, and tell the school counselor if a child seems to be struggling.',
    learn: { title: 'Big feelings and stress', lines: ['When a feeling is very big, it is hard to think. Stop, breathe slowly and count to five. Then think.', 'Good stress feels exciting, like before a birthday party. Hard stress feels heavy, like when a pet dies. A tummy ache, bad sleep and crying a lot can be signs of hard stress. Tell a grown-up.'] },
    sort: { cols: ['good stress', 'hard stress'], lead: 'Circle “good stress” or “hard stress” for each card.', cards: [
      ['Your birthday party starts in one hour.', 0], ['You are about to ride the roller coaster you wanted to try.', 0], ['Your new baby brother comes home today.', 0], ['Tomorrow your class goes to the zoo.', 0], ['You are about to open a big present.', 0], ['You get to be the line leader today.', 0],
      ['Your dog died last week.', 1], ['Your best friend moved far away.', 1], ['Grandpa is very sick in the hospital.', 1], ['You lost your favorite stuffed toy.', 1], ['Your class pet died.', 1],
    ] },
    choose: { items: [
      { s: 'Jada is so angry that her face is hot and her hands are fists.', q: 'What should she do first?', right: 'Stop and take slow, deep breaths.', wrong: ['Yell at the first person she sees.', 'Throw her pencil across the room.'] },
      { s: 'Leo is so upset about losing the game that he cannot think.', q: 'Why is it hard for Leo to think?', right: 'His big feelings are in the way.', wrong: ['He needs new glasses to see the board.', 'The game had no rules.'] },
      { s: 'Since her grandma died, Sam has tummy aches and cannot sleep.', q: 'What are the tummy aches and trouble sleeping?', right: 'signs of hard stress', wrong: ['signs of good stress', 'signs that Sam is lazy'] },
      { s: 'Nina feels sad every day since her friend moved away.', q: 'What should Nina do?', right: 'Tell a trusted grown-up how she feels.', wrong: ['Keep the sad feeling a secret.', 'Stop playing with everyone at recess for good.'] },
      { s: 'Max has butterflies in his tummy before his first soccer game. He is excited.', q: 'What kind of stress is this?', right: 'good stress', wrong: ['hard stress', 'a cold'] },
      { s: 'Ana is so scared of the thunder that she forgets the safety plan.', q: 'What can help her think again?', right: 'Breathe slowly and count to five.', wrong: ['Run outside into the storm.', 'Hide and tell no one.'] },
    ] },
    write: { frames: [{ prompt: 'When I have a big feeling, what do I do first? What do I do next?', accept: 'any calming step first (stop, breathe, count) and any sensible next step' }, { prompt: 'Who is a grown-up I can tell when I feel hard stress?', accept: 'any trusted grown-up (a parent or caregiver, a teacher, the school counselor)' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:2', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G1-836 making friends, solving conflicts (HE.1.3.E, 1.3.H) */
  'G1-836': {
    lines: 'HE.1.3.E: describe ways to build and maintain friendships. HE.1.3.H: identify and practice ways to solve conflicts with friends and peers.',
    teach: 'To make a friend: say hi, ask to play, share and take turns. To keep a friend: be kind, listen, help and say sorry. When friends disagree, try a fair way to solve it: share, take turns, talk it out (each says how they feel and listens), play one game then the other, or get help from a grown-up when someone is hurt. Act out one problem with a partner after the page.',
    learn: { title: 'Friends', lines: ['To make a friend: say hi, ask to play, share and take turns. To keep a friend: be kind, listen and help.', 'When friends disagree, try a fair way: share, take turns, talk it out, or get help from a grown-up.'] },
    sort: { cols: ['helps a friendship', 'hurts a friendship'], lead: 'Circle “helps a friendship” or “hurts a friendship”.', cards: [
      ['Ask, “Can I play too?”', 0], ['Listen when your friend talks.', 0], ['Help a friend who dropped her books.', 0], ['Take turns on the swing.', 0], ['Say sorry when you bump someone.', 0], ['Share your crayons.', 0],
      ['Keep the ball all recess.', 1], ['Say, “You can’t sit here.”', 1], ['Make fun of a friend’s drawing.', 1], ['Only play your game, never theirs.', 1], ['Tell everyone what your friend got wrong.', 1],
    ] },
    choose: { ask: 'Which is a fair way to solve it?', items: [
      ['Two friends both want the red crayon.', 'Take turns: one uses it, then the other.', 'Grab the crayon and run.', 'Break it in two so that nobody can use it.'],
      ['Eva and Tom both want to be first on the slide.', 'Take turns: Eva now, Tom next time.', 'Push to get there first.', 'Cry and yell until Tom finally gives up.'],
      ['Ben is upset because Kim said his tower was ugly.', 'Talk it out: Ben says how he feels.', 'Ben knocks down Kim’s tower.', 'Ben never talks to Kim again, not ever.'],
      ['Two friends want to play different games.', 'Play one game first, then the other.', 'Play alone and stay mad.', 'Tell the other one to go away and play alone.'],
      ['A friend hit you during an argument.', 'Get help from a grown-up.', 'Hit back harder.', 'Keep it to yourself and stay away from that friend.'],
      ['Lin and Jo both want the last cookie.', 'Share it: break it in half.', 'Grab it first.', 'Hide it in your bag for later.'],
    ] },
    write: { frames: [{ prompt: 'Write a problem friends can have. How can they solve it?', accept: 'any real or made-up problem and any fair way to solve it' }, { prompt: 'How can you keep a friend? Write two ways.', accept: 'any two ways to keep a friend (be kind, listen, help, share, take turns, say sorry)' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:2', 'choose:2'], 3: ['sort:2', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G1-837 different learning needs (HE.1.5.A) */
  'G1-837': {
    lines: 'HE.1.5.A: discuss and demonstrate how to treat peers with different learning needs with dignity and respect.',
    teach: 'Everyone learns in different ways. Some classmates need more time, read slowly, use glasses, a hearing aid or a wheelchair, or are learning English. Treating them with dignity means being patient, kind and helpful, including them, and never laughing at them or making fun. Ask before you help.',
    learn: { title: 'Everyone learns in different ways', lines: ['Some classmates need more time, use a hearing aid or a wheelchair, or are learning English.', 'Treat every classmate with respect: be patient, kind and helpful. Never laugh or make fun.'] },
    sort: { cols: ['helpful', 'hurtful'], lead: 'Circle “helpful” or “hurtful” for each card.', cards: [
      ['Wait patiently while Ali finishes reading.', 0], ['Ask, “Would you like some help?”', 0], ['Move your chair so Sam’s wheelchair fits.', 0], ['Pick Noah, who reads slowly, for your team.', 0], ['Face Eli and speak clearly so he can hear you.', 0], ['Show Rosa, who is learning English, where to line up.', 0], ['Say, “Nice try!”', 0],
      ['Laugh when Mia reads a word wrong.', 1], ['Say, “Hurry up, you’re so slow!”', 1], ['Copy how Lena talks to make others laugh.', 1], ['Say, “You can’t play, you learn too slow.”', 1], ['Whisper and point at the boy with the hearing aid.', 1],
    ] },
    choose: { ask: 'What is a helpful thing to do?', items: [
      ['Ava needs more time to finish her math.', 'Work quietly so she can think.', 'Tell her she is too slow.', 'Take her paper and finish it for her.'],
      ['Kai is learning English. He does not know the word “glue.”', 'Point to the glue and say the word.', 'Laugh because he does not know the word.', 'Tell him to ask someone else.'],
      ['Zoe uses a wheelchair and wants to play tag.', 'Change the game so everyone can play.', 'Tell her to just watch.', 'Run off and play the game without her.'],
      ['Omar reads a word wrong when he reads aloud.', 'Wait and let him try again.', 'Shout the word before he can.', 'Laugh with your friends.'],
      ['Ben wears new glasses for the first time.', 'Say, “Hi, Ben!” like any other day.', 'Laugh at his glasses.', 'Stare at his new glasses all day long.'],
    ] },
    write: { frames: [{ prompt: 'Everyone learns in different ways. How can you help a classmate?', accept: 'any patient, kind or including act' }, { prompt: 'What can you say to a classmate who is still learning to read?', accept: 'any kind, patient words (“Take your time.” “Nice try!” “Do you want to read with me?”)' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:2', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G1-838 teasing, joking, playing or bullying (HE.1.13.A, B, C) */
  'G1-838': {
    sensitive: true,
    lines: 'HE.1.13.A: describe consequences for both the victim and the bully and the impact of bullying on the victim. HE.1.13.B: discuss ways of discouraging bullying. HE.1.13.C: explain the differences between teasing, joking, and playing around and bullying.',
    teach: 'Playing around and joking are fun for everyone: both children laugh. Teasing can hurt, even if it is meant as a joke: when you see it hurts, stop and say sorry. Bullying is mean on purpose, again and again, and the child cannot make it stop. Bullying hurts the victim (sad, scared, alone, not wanting to come to school); the child who bullies gets in trouble and loses friends. Ways to discourage it: do not join in, include the child, stand with them, tell a trusted adult.',
    note: 'Use only the names on the cards; never ask a child to name a classmate. If a child tells you about bullying, thank them and follow your school’s bullying procedure.',
    learn: { title: 'Is it bullying?', lines: ['Playing and joking are fun for everyone. Teasing can hurt, even as a joke: if it hurts, stop and say sorry.', 'Bullying is mean on purpose, again and again. The child who is bullied feels sad, scared and alone. The child who bullies gets in trouble and loses friends.', 'If you are bullied or see bullying, tell a trusted adult. Telling is the right thing to do.'] },
    sort: { cols: ['playing or joking', 'teasing', 'bullying'], lead: 'Circle “playing or joking”, “teasing” or “bullying” for each card.', cards: [
      ['Two friends make silly faces at each other, and both laugh.', 0], ['Kim tells a funny joke, and her friends laugh with her.', 0], ['Sam and Ben play tag, and both are having fun.', 0], ['Two friends race to the fence, laughing all the way.', 0],
      ['Jack laughs at Ella’s new haircut one time. Ella is upset, and Jack says sorry.', 1], ['Lucy calls Max “slowpoke” once in a race, and he frowns.', 1], ['Nate makes fun of Ivy’s socks once, then stops when she says, “Not funny.”', 1],
      ['Every day, Rob takes Ana’s snack and tells her not to tell.', 2], ['A group tells Kai every day that he cannot sit with them.', 2], ['For weeks, Mia has called Lee mean names, even when he asks her to stop.', 2], ['Every recess, Tim pushes the same small boy off the slide.', 2],
    ] },
    choose: { items: [
      { s: 'Every day at recess, kids leave Kai out and call him names.', q: 'How might Kai feel?', right: 'sad, scared and alone', wrong: ['proud and happy', 'calm and safe'] },
      { s: 'Rob bullies other kids again and again.', q: 'What can happen to Rob?', right: 'He gets in trouble and loses friends.', wrong: ['He gets a prize for being strong.', 'Everyone wants to be his best friend now.'] },
      { s: 'You see a child called names again and again.', q: 'Which way helps stop bullying?', right: 'Tell a teacher and stand with the child.', wrong: ['Laugh along so you fit in.', 'Walk away and tell nobody.'] },
      { s: 'A new child is left out of every game.', q: 'Which way helps stop bullying?', right: 'Invite the child to play with you.', wrong: ['Leave the child out too.', 'Tell others not to play with them.'] },
      { s: 'You said something that hurt your friend’s feelings.', q: 'What should you do?', right: 'Say sorry and stop.', wrong: ['Say it again, louder.', 'Say, “Just kidding,” and keep going.'] },
    ] },
    write: { frames: [{ prompt: 'Write one way you can help stop bullying.', accept: 'any way to discourage bullying (do not join in, include, stand with the child, tell a trusted adult)' }, { prompt: 'How is bullying different from playing? Write it in your words.', accept: 'bullying is mean on purpose, again and again, and the child cannot make it stop; playing is fun for everyone' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:1'], 3: ['sort:2', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G1-839 a grown-up's phone number (HE.1.10.C) */
  'G1-839': {
    lines: 'HE.1.10.C: recall parents’/caregivers’ phone numbers as part of a personal safety plan.',
    teach: 'Learn a parent’s or caregiver’s phone number by heart: ten digits, said in three groups (area code, then three, then four digits), like 512-555-0147. If you are lost or need help, give it to a police officer, a teacher, or a worker at a store counter; never to a stranger who asks or to someone online. Send the card home so a grown-up can fill it in; practice it every day for a week.',
    learn: { title: 'My grown-up’s phone number', lines: ['A phone number has ten digits in three groups, like 512-555-0147. Learn your grown-up’s number by heart.', 'If you are lost, give it to a police officer, your teacher or a worker at a store counter.'], pic: 'around the house/telephone' },
    choose: { ask: 'Which one is a phone number?', items: [
      ['Find Mom’s phone number.', '512-555-0147', '1234 Oak Street', 'May 5, 2019'],
      ['Find Dad’s phone number.', '214-555-0198', '45 Pine Road', 'June 12, 2020'],
      ['Find Grandma’s phone number.', '713-555-0163', '78 Elm Avenue', 'July 4, 2018'],
      ['Find Aunt Rosa’s phone number.', '956-555-0125', '9 Cedar Lane', 'March 3, 2019'],
    ] },
    sort: { cols: ['okay to give it', 'not okay'], lead: 'Is it okay to give your grown-up’s number? Circle one.', cards: [
      ['a police officer, when you are lost', 0], ['your teacher, for the school form', 0], ['a worker at the store counter, when you cannot find your grown-up', 0], ['a 911 helper, in an emergency', 0],
      ['a stranger who asks you at the park', 1], ['someone you meet in an online game', 1], ['a person in a car who stops to talk to you', 1], ['a pop-up on a tablet game', 1],
    ] },
    choose2: { ask: 'Which one is written the right way?', items: [
      ['Find the right way to write Mom’s phone number.', '512-555-0147', '5125-550-147', '512-55-50147'],
      ['Find the right way to write Dad’s phone number.', '214-555-0198', '2145-550-198', '21-4555-0198'],
      ['Find the right way to write Grandma’s phone number.', '713-555-0163', '7135-55-0163', '713-55-50163'],
      ['Find the right way to write Aunt Rosa’s phone number.', '956-555-0125', '95-6555-0125', '9565-550-125'],
    ] },
    card: { title: 'My safety card (fill it in with a grown-up)', accept: 'the grown-up’s real number, filled in with a grown-up at home', fields: ['My name:', 'My grown-up’s name:', 'Phone number:', { label: 'Another grown-up and number:', lv: 3 }] },
    plan: { 1: ['learn', 'choose:1', 'card'], 2: ['learn', 'sort:3', 'card'], 3: ['sort:3', 'choose2:1', 'card'] },
  },

  /* ---------------------------------------------------------------- G1-840 safe or unsafe, weapons (HE.1.11.A, 1.11.B) */
  'G1-840': {
    sensitive: true,
    lines: 'HE.1.11.A: describe the difference between safe and unsafe environments. HE.1.11.B: identify ways to avoid weapons and harming oneself or others by staying away from dangerous situations and reporting to a parent or another trusted adult.',
    teach: 'A safe place has caring grown-ups nearby, rules that keep people safe, and nothing that could badly hurt you. An unsafe place has danger and no grown-up watching (deep water, a busy street, a boiling pot, medicine left out, a weapon). If you ever see a gun or another weapon: Stop! Do not touch it. Leave the area. Tell a trusted adult right away.',
    note: 'No weapon is drawn on the page. Keep the talk calm: the four steps are what matters. If a child mentions a weapon at home, follow your school’s procedure.',
    learn: { title: 'Safe and unsafe places', lines: ['A safe place has caring grown-ups nearby, safety rules, and nothing that could badly hurt you.', 'If you ever see a gun or another weapon: Stop! Do not touch it. Leave the area. Tell a trusted adult.'] },
    sort: { cols: ['safe', 'unsafe'], lead: 'Is the place safe or unsafe? Circle one.', cards: [
      ['a classroom where the teacher is watching', 0], ['a fenced playground with a grown-up nearby', 0], ['a library with a librarian at the desk', 0], ['a soccer field during practice with the coach', 0], ['a crosswalk with a crossing guard', 0],
      ['a pool with no lifeguard or grown-up', 1], ['a busy street with no crosswalk', 1], ['a kitchen where a pot is boiling and no grown-up is near', 1], ['a room where medicine is left out on a low table', 1], ['a room where a gun is lying on a table', 1], ['an empty building with broken windows', 1],
    ] },
    order: { lists: [{ head: 'What do you do if you ever see a gun?', steps: ['Stop!', 'Do not touch it.', 'Leave the area.', 'Tell a trusted adult.'] }] },
    choose: { ask: 'What should you do?', items: [
      ['You find a gun in a drawer at a friend’s house.', 'Do not touch it. Leave and tell an adult.', 'Pick it up and look at it closely with a friend.', 'Show it to your friend.'],
      ['A friend shows you a knife he found and wants to play with it.', 'Say no, leave and tell an adult.', 'Play with it, but be careful.', 'Keep it a secret so he does not get in trouble.'],
      ['An older kid says he has a gun in his backpack.', 'Get away and tell a trusted adult.', 'Ask him to show it to you.', 'Wait and see what happens.'],
      ['You see a knife on the playground.', 'Stay away and tell a teacher.', 'Pick it up and bring it inside.', 'Hide it under the slide.'],
    ] },
    write: { frames: [{ prompt: 'Pick an unsafe place. Why is it unsafe?', rows: 3, accept: 'any unsafe place and a true reason it is unsafe' }, { prompt: 'What makes a place safe? Write two things.', rows: 3, accept: 'any two true signs of a safe place: caring grown-ups nearby, safety rules, nothing that could badly hurt you' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'order'], 3: ['sort:3', 'choose:1', 'write'] },
  },

  /* ---------------------------------------------------------------- G1-841 medicine and harmful things (HE.1.14.A, 1.14.B) */
  'G1-841': {
    sensitive: true,
    lines: 'HE.1.14.A: identify the difference between over-the-counter and prescription drugs. HE.1.14.B: identify and describe the harmful effects of alcohol, tobacco, other drugs, and dangerous substances such as inhalants, vaping products, and household products on physical health.',
    teach: 'Over-the-counter (OTC) medicine is sold on a store shelf without a doctor’s order. Prescription medicine needs a doctor’s order, is filled by a pharmacist, and has one person’s name on the label. Take any medicine only from a trusted adult. Alcohol, tobacco and vapes, other drugs, inhalants (sniffing glue, markers or sprays) and household products (bleach, cleaners) harm the body: stay away, do not touch or taste, tell an adult.',
    note: 'No picture of a drug, a cigarette or a bottle of alcohol is shown. If a child describes an unsafe situation at home, follow your school’s procedure.',
    learn: { title: 'Medicine and harmful things', lines: ['Over-the-counter medicine is sold on a store shelf. Prescription medicine needs a doctor’s order and has one person’s name on it. Take medicine only from a trusted adult.', 'Alcohol, tobacco, vapes, sniffing glue and cleaners like bleach harm the body. Stay away and tell an adult.'], pic: 'hospital/medicine' },
    sort: { cols: ['over-the-counter', 'prescription'], lead: 'Circle “over-the-counter” or “prescription” for each medicine.', cards: [
      ['cold medicine a grown-up buys from the store shelf', 0], ['pain medicine from the store shelf', 0], ['allergy medicine from the store shelf', 0], ['cough drops from the grocery store', 0],
      ['medicine the doctor orders for an ear infection', 1], ['a bottle that says “For Maria Lopez: 1 pill a day”', 1], ['medicine the pharmacist gets ready after the doctor calls', 1], ['an inhaler the doctor orders for asthma', 1],
    ] },
    sort2: { cols: ['safe', 'not safe'], lead: 'Circle “safe” or “not safe” for each card.', cards: [
      ['Take medicine your parent or caregiver gives you.', 0], ['Let the school nurse give you your medicine.', 0], ['Leave a room where people are smoking.', 0], ['Tell an adult when you find pills.', 0],
      ['Take a friend’s medicine.', 1], ['Drink from a bottle under the sink.', 1], ['Breathe in vape smoke.', 1], ['Taste a grown-up’s beer.', 1], ['Sniff glue or a marker.', 1], ['Eat pills that look like candy.', 1],
    ] },
    write: { frames: [{ prompt: 'If I find pills or a vape, what will I do?', accept: 'stop, do not touch, leave, and tell a trusted adult (any wording)' }, { prompt: 'Who can give me medicine? Name two trusted adults.', accept: 'any two trusted adults who give medicine: a parent or caregiver, the school nurse, a doctor' }] },
    plan: { 1: ['learn', 'sort:2', 'sort2:2'], 2: ['learn', 'sort:3', 'sort2:3'], 3: ['sort:3', 'sort2:3', 'write'] },
  },
};
