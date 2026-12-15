/**
 * tx1-k.js — the Kindergarten bank of the English Texas batch TX1 (types/_shared/curr-en-tx1.js; 2026-12-15). One entry
 * per type: its TEKS lines, the teacher's text, its parts and its plan (which part each level shows). The teacher reads
 * every card and question aloud; a sort of two groups is circled with a happy or a sad face. Pictures are colour
 * library pictures a five-year-old names with the word the card means. American English.
 *
 * Forms: sort cards [text, group (0 = happy face), picture?]; pick items [question, right picture, wrong pictures…]
 * ('one:' / 'many:' = the picture once / three times); order lists { head, steps (in order) }.
 */
'use strict';

module.exports = {
  /* ---------------------------------------------------------------- K-800 bug bites and head lice (HE.K.2.D) */
  'K-800': {
    lines: 'HE.K.2.D: identify head lice and biting insects that may cause illness and their proper removal and care.',
    teach: 'Head lice and biting bugs (mosquitoes, ticks) can make you itch and sometimes sick. Care: tell a grown-up, do not scratch, wash a bite with soap and water; a grown-up removes a tick with tweezers and treats lice with a special shampoo and comb. Prevention: do not share combs, brushes or hats.',
    learn: { title: 'Bugs that bite and head lice', lines: ['Mosquitoes and ticks can bite you. A bite can itch, and some bites can make you sick. Tell a grown-up, and do not scratch.', 'Head lice are tiny bugs that live in hair. Do not share combs, brushes or hats.'], pic: 'insects and bugs/mosquito' },
    pick: { lead: 'Listen to each question. Circle the right picture.', items: [
      ['Which bug can bite you and make your skin itch?', 'insects and bugs/mosquito', 'insects and bugs/butterfly', 'insects and bugs/snail'],
      ['Which one should you use only on your own hair?', 'around the house/comb', 'classroom/crayon', 'toys/ball'],
      ['Which one should you wear only on your own head?', 'accessories/cap', 'classroom/book', 'toys/blocks'],
      ['Which one should you NOT share with a friend?', 'accessories/hat', 'classroom/crayon', 'toys/blocks'],
      ['Who can take care of a bug bite at school?', 'occupations/nurse', 'toys/teddy_bear', 'animals/dog'],
      ['What can cover a bite you scratched open?', 'hospital/bandage', 'classroom/crayon', 'toys/ball'],
    ] },
    sort: { cols: ['a good idea', 'not a good idea'], cards: [
      ['Tell a grown-up about a bug bite.', 0], ['Wash the bite with soap and water.', 0], ['Wear your own hat.', 0, 'accessories/cap'], ['Let a grown-up take off a tick.', 0],
      ['Tell a grown-up when your head itches a lot.', 0], ['Use your own comb.', 0, 'around the house/comb'],
      ['Scratch the bite until it bleeds.', 1], ['Share your friend’s comb.', 1], ['Pull off a tick by yourself.', 1], ['Trade hats with a friend.', 1, 'accessories/hat'],
      ['Hide a bite from your grown-up.', 1], ['Swat at a bee to make it go away.', 1],
    ] },
    order: { lists: [
      { head: 'A mosquito bit you.', steps: ['Tell a grown-up.', 'The grown-up washes the bite with soap and water.', 'The grown-up puts a cool, wet cloth on it.'] },
      { head: 'Your head itches a lot.', steps: ['Tell a grown-up.', 'The grown-up looks in your hair.', 'The grown-up washes your hair with lice shampoo.'] },
    ] },
    plan: { 1: ['learn', 'pick:3'], 2: ['learn', 'pick:2', 'sort:3'], 3: ['learn', 'sort:4', 'order'] },
  },

  /* ---------------------------------------------------------------- K-801 water and portions (HE.K.6.A, HE.K.6.B) */
  'K-801': {
    lines: 'HE.K.6.A: demonstrate an understanding that the human body is composed mostly of water and explain the importance of drinking water daily. HE.K.6.B: identify healthy portion sizes for common food items.',
    teach: 'Your body is mostly water, and you lose water when you play, sweat and breathe, so drink water every day. A portion is how much food you eat at one time; a child needs a child-size portion: not too much and not too little.',
    learn: { title: 'Water and just-right portions', lines: ['Most of your body is water. Drink water every day, most of all when you are hot or playing hard.', 'A portion is how much food you eat at one time. Take a just-right portion: not too much and not too little.'], pic: 'At the Supermarket/water' },
    pick: { lead: 'Listen to each question. Circle the right picture.', items: [
      ['Your body is mostly this. Which one is it?', 'At the Supermarket/water', 'At the Supermarket/soda', 'desserts and sweets/milkshake'],
      ['You are thirsty after playing tag. What is the best drink?', 'At the Supermarket/water', 'At the Supermarket/soda', 'summer/lemonade'],
      ['When does your body need more water?', 'activities/running', 'activities/reading', 'around the house/bed'],
      ['Which is a just-right portion of cookies for a snack?', 'art:cookie-one', 'art:cookie-pile'],
      ['Which is a just-right portion of cake at a party?', 'art:cake-slice', 'art:cake-whole'],
      ['Which is a just-right portion of candy for a treat?', 'art:candy-one', 'art:candy-pile'],
    ], size: 84 },
    sort: { cols: ['good for my body', 'not good for my body'], cards: [
      ['Drink water at lunch.', 0, 'At the Supermarket/water'], ['Fill your water bottle before you play.', 0], ['Drink water when you are hot.', 0],
      ['Stop eating when you feel full.', 0], ['Take a child-size scoop of pasta.', 0], ['Eat one cookie for a treat.', 0, 'bakery/cookie'],
      ['Drink no water all day.', 1], ['Drink soda instead of water.', 1, 'At the Supermarket/soda'], ['Eat until your tummy hurts.', 1],
      ['Eat a whole cake by yourself.', 1, 'art:cake-whole'], ['Fill your plate so high that food falls off.', 1],
    ] },
    draw: { frames: [{ prompt: 'Draw yourself drinking water after you play.', accept: 'any drawing of the child drinking water' }, { prompt: 'Draw a plate with a just-right portion for you.', accept: 'any drawing of a child-size portion on a plate (not too much, not too little)' }] },
    plan: { 1: ['learn', 'pick:3'], 2: ['learn', 'pick:2', 'sort:3'], 3: ['learn', 'sort:4', 'draw'] },
  },

  /* ---------------------------------------------------------------- K-802 food allergies (HE.K.7.A) */
  'K-802': {
    lines: 'HE.K.7.A: describe basic facts of food allergy safety such as not sharing food and explain the importance of respecting others who have allergies.',
    teach: 'Some children have a food allergy: a food such as peanuts, eggs or milk can make them very sick, even a tiny bit. So we do not share or trade food, we wash our hands after eating, and a grown-up checks what is safe. We respect friends with allergies: we sit and play with them and never tease them about their food.',
    learn: { title: 'Food allergies', lines: ['Some children have a food allergy. A food like peanuts, eggs or milk can make them very sick.', 'Do not share or trade food. Wash your hands after you eat. Be kind and play with a friend who has an allergy.'], pic: 'At the Supermarket/peanut_butter' },
    pick: { lead: 'Listen to each question. Circle the right picture.', items: [
      ['Ben is allergic to eggs. Which food must Ben NOT eat?', 'At the Supermarket/egg', 'fruits/apple', 'vegetables/carrot'],
      ['Mia is allergic to peanuts. Which food must Mia NOT eat?', 'At the Supermarket/peanut_butter', 'fruits/banana', 'vegetables/broccoli'],
      ['Leo is allergic to milk. Which food must Leo NOT eat?', 'At the Supermarket/cheese', 'fruits/apple', 'vegetables/carrot'],
      ['Ana is allergic to fish. Which food must Ana NOT eat?', 'At the Supermarket/fish', 'fruits/orange', 'vegetables/potato'],
      ['Sam is allergic to wheat. Which food must Sam NOT eat?', 'At the Supermarket/bread', 'fruits/pear', 'vegetables/broccoli'],
      ['Who can check if a snack is safe for a friend with an allergy?', 'classroom/teacher', 'toys/teddy_bear', 'animals/dog'],
    ] },
    sort: { cols: ['a good choice', 'not a good choice'], cards: [
      ['Ask a grown-up before you share food.', 0], ['Wash your hands after lunch.', 0], ['Sit with a friend who has an allergy.', 0], ['Keep your snack on your own plate.', 0],
      ['Tell a grown-up if your friend feels sick after eating.', 0], ['Ask your friend to play after lunch.', 0],
      ['Give your cookie to a friend with an egg allergy.', 1], ['Trade lunches with a friend.', 1], ['Laugh at the food a friend cannot eat.', 1],
      ['Say, “Your food is weird.”', 1], ['Share your peanut butter sandwich with everyone.', 1],
    ] },
    draw: { frames: [{ prompt: 'Draw a way to be a good friend to a child with a food allergy.', accept: 'any drawing of a kind or safe act with a friend who has a food allergy' }, { prompt: 'Draw yourself washing your hands after lunch.', accept: 'any drawing of the child washing hands' }] },
    plan: { 1: ['learn', 'pick:3'], 2: ['learn', 'pick:2', 'sort:3'], 3: ['learn', 'sort:4', 'draw'] },
  },

  /* ---------------------------------------------------------------- K-803 safety gear (HE.K.8.B) */
  'K-803': {
    lines: 'HE.K.8.B: identify the purpose and demonstrate the proper use of protective equipment such as seat belts, booster seats, and bicycle helmets.',
    teach: 'Safety gear protects the body. A helmet protects the head on a bike, a scooter or a skateboard; it sits flat on the head and the strap is buckled. In a car, a child rides in a car seat with a harness or in a booster seat, which lifts the child so the seat belt fits across the chest and the hips; buckle up every time, in the back seat. A life jacket keeps you up in the water on a boat.',
    learn: { title: 'Safety gear', lines: ['A helmet protects your head on a bike, a scooter or a skateboard.', 'In the car, sit in your car seat or booster seat and buckle up every time.'], pic: 'art:helmet' },
    pick: { lead: 'Listen to each question. Circle the right picture.', items: [
      { q: 'Which one do you wear a helmet for?', right: 'vehicles/bicycle', wrong: ['vehicles/car', 'vehicles/boat'], g: 'helmet' },
      { q: 'What protects your head when you ride a bike?', right: 'art:helmet', wrong: ['accessories/cap', 'clothing/scarf'], g: 'helmet' },
      { q: 'Which part of your body does a helmet protect?', right: 'body parts/head', wrong: ['body parts/foot', 'body parts/hand'], g: 'helmet' },
      { q: 'Where do you buckle a seat belt?', right: 'vehicles/car', wrong: ['vehicles/bicycle', 'vehicles/skateboard'], g: 'belt' },
      { q: 'What do you buckle every time you ride in the car?', right: 'art:seatbelt', wrong: ['toys/ball', 'classroom/book'], g: 'belt' },
      { q: 'Where do you sit in the car? In a car seat or a booster seat in the back seat. Which one is it?', right: 'art:booster', wrong: ['around the house/armchair', 'toys/swing'], g: 'seat' },
      { q: 'What do you wear in a boat?', right: 'summer/life_jacket', wrong: ['accessories/cap', 'clothing/scarf'], g: 'boat' },
    ] },
    sort: { cols: ['safe', 'not safe'], cards: [
      ['Buckle your seat belt, even for a short ride.', 0, 'art:seatbelt'], ['Sit in a booster seat in the back seat.', 0, 'art:booster'], ['Wear your helmet on the scooter.', 0, 'vehicles/scooter'],
      ['Buckle the helmet strap.', 0, 'art:helmet'], ['Wear a helmet when you ride your bike.', 0, 'vehicles/bicycle'], ['Wear a life jacket in the boat.', 0, 'summer/life_jacket'],
      ['Ride your bike with no helmet.', 1], ['Unbuckle while the car is moving.', 1], ['Put the seat belt behind your back.', 1],
      ['Leave the helmet strap open.', 1], ['Sit on a friend’s lap in the car.', 1], ['Ride a skateboard with no helmet.', 1, 'vehicles/skateboard'],
    ] },
    order: { lists: [
      { head: 'How do you get ready to ride a bike?', steps: ['Put on your helmet.', 'Buckle the strap.', 'Get on your bike.'] },
      { head: 'How do you get ready for a car ride?', steps: ['Climb into your car seat or booster seat.', 'Buckle up.', 'The car starts to go.'] },
    ] },
    plan: { 1: ['learn', 'pick:3'], 2: ['learn', 'pick:2', 'sort:3'], 3: ['learn', 'sort:4', 'order'] },
  },

  /* ---------------------------------------------------------------- K-804 safe places to play (HE.K.10.A) */
  'K-804': {
    lines: 'HE.K.10.A: name safe play environments.',
    teach: 'A safe place to play has a grown-up nearby and nothing that can badly hurt you: no cars, no fire or hot stoves, no deep water without a grown-up, no train tracks. Playgrounds, parks, a fenced yard and the classroom can be safe places. Before you play somewhere new, ask a grown-up.',
    learn: { title: 'Safe places to play', lines: ['A safe place to play has a grown-up nearby and no cars, fire or deep water.', 'A playground, a park, a fenced yard and your classroom can be safe places. Ask a grown-up before you play somewhere new.'], pic: 'activities/playground' },
    pick: { lead: 'Listen to each question. Circle the right picture.', items: [
      ['Which is a safe place to play?', 'activities/playground', 'around the house/stove', 'vehicles/train'],
      ['Where is it safe to play?', 'toys/sandbox', 'camping/campfire', 'vehicles/car'],
      ['Which place is safe for playing?', 'toys/slide', 'around the house/stove', 'camping/lake'],
      ['Where can you play safely with a grown-up near?', 'toys/swing', 'vehicles/train', 'camping/campfire'],
      ['Which is a safe thing to play with in the classroom?', 'toys/blocks', 'around the house/stove', 'hospital/medicine'],
    ] },
    sort: { cols: ['a safe place to play', 'not a safe place to play'], cards: [
      ['the playground with a grown-up', 0, 'activities/playground'], ['the sandbox at the park', 0, 'toys/sandbox'], ['the swings at school', 0, 'toys/swing'],
      ['the slide at the park', 0, 'toys/slide'], ['the block corner in the classroom', 0, 'toys/blocks'], ['a fenced yard with a grown-up', 0],
      ['by the hot stove', 1, 'around the house/stove'], ['near the campfire', 1, 'camping/campfire'], ['next to cars on the street', 1, 'vehicles/car'],
      ['on the train tracks', 1, 'vehicles/train'], ['by a deep lake with no grown-up', 1, 'camping/lake'], ['in the pool with no grown-up', 1, 'summer/pool'],
    ] },
    draw: { frames: [{ prompt: 'Draw a safe place where you like to play.', accept: 'any drawing of a safe place to play (a playground, a park, a yard, the classroom …)' }, { prompt: 'Draw yourself playing in a safe place with a grown-up nearby.', accept: 'any drawing of the child playing in a safe place with a grown-up nearby' }] },
    plan: { 1: ['learn', 'pick:3'], 2: ['learn', 'pick:2', 'sort:3'], 3: ['learn', 'sort:4', 'draw'] },
  },

  /* ---------------------------------------------------------------- K-805 my home address (HE.K.10.C) */
  'K-805': {
    lines: 'HE.K.10.C: recall personal home address as part of a personal safety plan.',
    teach: 'An address tells where your home is: a house number, a street, a town and a state. Practice it until you can say it by heart. Tell it only to a trusted grown-up who is helping you, such as a police officer, your teacher or a worker at a store counter, or to a 911 helper in an emergency; never to a stranger or in a game online. Send the card home so a grown-up can help fill it in.',
    note: 'If a child has no fixed address, practice a parent’s or caregiver’s name and phone number instead; never single the child out.',
    learn: { title: 'My address', lines: ['Your address tells where your home is: the number, the street, the town and the state.', 'Learn it by heart. If you are lost, tell it to a police officer or a worker at the store counter.'], pic: 'miscellaneous/house' },
    pick: { lead: 'Listen to each question. Circle the right picture.', items: [
      ['Your address tells where you live. Which picture shows a home?', 'miscellaneous/house', 'animals/dog', 'toys/ball'],
      ['You are lost at the fair. Who can you tell your address to?', 'occupations/police_officer', 'toys/teddy_bear', 'animals/dog'],
      ['You are lost at the store. Who can you tell your address to?', 'occupations/cashier', 'toys/teddy_bear', 'animals/dog'],
      ['Who is a helper you can tell your address to in an emergency?', 'occupations/firefighter', 'toys/teddy_bear', 'animals/dog'],
    ] },
    sort: { cols: ['okay to tell', 'not okay to tell'], cards: [
      ['Tell your address to a police officer when you are lost.', 0, 'occupations/police_officer'], ['Tell your address to your teacher.', 0, 'classroom/teacher'],
      ['Tell your address to a 911 helper on the phone in an emergency.', 0], ['Tell your address to your grown-up to practice.', 0],
      ['Tell your address to a stranger at the park.', 1], ['Type your address in a game online.', 1], ['Tell your address to a person in a car you do not know.', 1],
      ['Shout your address to a stranger at the store.', 1],
    ] },
    order: { lists: [{ head: 'Say your address in order.', what: 'parts', steps: ['the house number', 'the street', 'the town', 'the state'] }] },
    card: { title: 'My safety card (fill it in with a grown-up)', accept: 'the child’s own address, filled in with a grown-up at home', fields: ['My name:', 'My house number and street:', 'My town and state:'] },
    plan: { 1: ['learn', 'pick:2', 'card'], 2: ['learn', 'sort:4', 'card'], 3: ['sort:2', 'order', 'card'] },
  },

  /* ---------------------------------------------------------------- K-806 things that harm the body (HE.K.13.B) */
  'K-806': {
    sensitive: true,
    lines: 'HE.K.13.B: discuss the harmful effects of alcohol, tobacco, and drugs on physical health.',
    teach: 'Some things harm the body: smoke from cigarettes and vapes hurts the lungs and the heart; alcohol is a drink for some grown-ups that can make a child very sick; medicine is safe only when a trusted grown-up gives it. If you find pills, a vape or a drink you do not know: stop, do not touch or taste it, walk away and tell a trusted grown-up.',
    note: 'Keep the talk calm and concrete; no pictures of cigarettes, drugs or alcohol are shown. A child may mention a family member who smokes or drinks: say that grown-ups make their own choices and that the page is about keeping a child’s body safe, and follow your school’s procedures if a child describes being unsafe.',
    learn: { title: 'Things that harm the body', lines: ['Smoke from cigarettes and vapes hurts your lungs and your heart. Alcohol can make a child very sick.', 'Take medicine only from a trusted grown-up. If you find pills or a vape, do not touch them. Walk away and tell a grown-up.'], pic: 'art:lungs' },
    pick: { lead: 'Listen to each question. Circle the right picture.', items: [
      ['Who can give you medicine at school?', 'occupations/nurse', 'occupations/chef', 'occupations/mail_carrier'],
      ['Who can give you medicine when you are sick?', 'occupations/doctor', 'occupations/bus_driver_2', 'occupations/chef'],
      ['What is the best drink for your body every day?', 'At the Supermarket/water', 'art:soda-can', 'desserts and sweets/milkshake'],
      ['Which part of your body does smoke hurt?', 'art:lungs', 'body parts/foot', 'body parts/hair'],
    ] },
    sort: { cols: ['safe', 'not safe'], cards: [
      ['Drink water from your own cup.', 0], ['Take medicine that your parent or caregiver gives you.', 0], ['Move away from cigarette smoke.', 0],
      ['Tell a grown-up when you find pills.', 0], ['Let the school nurse give you your medicine.', 0], ['Walk away from a vape you find.', 0],
      ['Taste a drink you do not know.', 1], ['Eat pills that look like candy.', 1], ['Pick up a vape you find on the ground.', 1],
      ['Stand in cigarette smoke.', 1], ['Take a friend’s medicine.', 1], ['Sip a grown-up’s beer.', 1],
    ] },
    order: { lists: [
      { head: 'You find pills on the floor.', steps: ['Stop. Do not touch them.', 'Walk away.', 'Tell a grown-up.'] },
      { head: 'You find a vape at the park.', steps: ['Stop. Do not touch it.', 'Walk away.', 'Tell a grown-up.'] },
    ] },
    plan: { 1: ['learn', 'pick:2', 'sort:2'], 2: ['learn', 'pick:2', 'sort:3'], 3: ['learn', 'sort:4', 'order'] },
  },

  /* ---------------------------------------------------------------- K-807 making a new friend (HE.K.3.D) */
  'K-807': {
    lines: 'HE.K.3.D: demonstrate skills for making new acquaintances.',
    teach: 'To make a new friend: walk over, smile and say hi, tell your name and ask theirs, then ask them to play. Friendly acts (sharing, asking, smiling) help; unfriendly acts (grabbing, turning away, laughing at someone) do not. Act the steps out in pairs after the page.',
    learn: { title: 'Making a new friend', lines: ['Smile and say hi. Tell your name and ask, “What is your name?”', 'Then ask, “Do you want to play with me?”'], pic: 'emotions/happy' },
    pick: { lead: 'Listen to each question. Circle the right picture.', items: [
      ['Which face says, “Hi! I am friendly”?', 'emotions/happy', 'emotions/angry', 'emotions/sad'],
      ['A new girl sits alone at lunch. Which face shows how she might feel?', 'emotions/sad', 'emotions/excited', 'emotions/angry'],
      ['Your new friend says, “Yes, let’s play!” Which face shows how you feel?', 'emotions/happy', 'emotions/angry', 'emotions/sad'],
    ] },
    sort: { cols: ['friendly', 'not friendly'], cards: [
      ['Smile and say hi.', 0], ['Ask, “What is your name?”', 0], ['Share the crayons.', 0], ['Ask, “Do you want to play?”', 0], ['Tell the new child your name.', 0], ['Show the new child where the blocks are.', 0],
      ['Turn your back.', 1], ['Say, “Go away.”', 1], ['Grab their toy.', 1], ['Laugh at their drawing.', 1], ['Walk away when they say hi.', 1],
    ] },
    order: { lists: [
      { head: 'How do you make a new friend?', steps: ['Walk over and smile.', 'Say hi and tell your name.', 'Ask, “Do you want to play?”'] },
      { head: 'How do you make a new friend?', steps: ['Say hi and tell your name.', 'Ask what they like to play.', 'Play together.'] },
    ] },
    draw: { frames: [{ prompt: 'Draw yourself saying hi to a new friend.', accept: 'any drawing of meeting a new friend' }, { prompt: 'Draw you and a new friend playing together.', accept: 'any drawing of playing with a new friend' }] },
    plan: { 1: ['learn', 'pick:1', 'sort:3'], 2: ['learn', 'order', 'sort:3'], 3: ['order', 'sort:3', 'draw'] },
  },

  /* ---------------------------------------------------------------- K-808 bullying (HE.K.12.A, B, C) */
  'K-808': {
    sensitive: true,
    lines: 'HE.K.12.A: identify bullying behaviors and the role of the bystander. HE.K.12.B: identify ways to discourage bullying. HE.K.12.C: describe appropriate actions to take in response to bullying such as telling a parent or another trusted adult.',
    teach: 'Bullying is when someone is mean to another child again and again on purpose: hitting, pushing, mean words or leaving them out. A bystander is someone who sees it; a bystander can help: do not join in, be a friend to the child, and tell a trusted grown-up. If someone bullies you: say “Stop!” in a strong voice, walk away, and tell a parent, a teacher or another trusted grown-up. Telling is the right thing to do.',
    note: 'Use the names on the cards only; never ask a child to name a classmate. If a child tells you about bullying, thank them and follow your school’s bullying procedure.',
    learn: { title: 'Bullying is never okay', lines: ['Bullying is being mean to a child again and again on purpose: hitting, mean words or leaving them out.', 'If you see it, do not join in, be a friend, and tell a grown-up. If it happens to you, say “Stop!”, walk away and tell a trusted grown-up.'] },
    sort: { cols: ['helps', 'hurts'], cards: [
      ['Tell a teacher about the bullying.', 0], ['Say, “Come play with us!”', 0], ['Stand by the child who was hurt.', 0], ['Say “Stop!” in a strong voice.', 0], ['Sit with a child who is alone.', 0], ['Say, “I like your picture.”', 0],
      ['Every day, Max takes Lin’s snack.', 1], ['Laugh when kids call Zoe names.', 1], ['Leo pushes Kim at recess again and again.', 1], ['Say, “You can’t play with us,” to Ava every day.', 1], ['Join in the mean words.', 1], ['Clap when a child gets pushed.', 1],
    ] },
    order: { lists: [
      { head: 'What do you do if someone bullies you?', steps: ['Say, “Stop!” in a strong voice.', 'Walk away.', 'Tell a trusted grown-up.'] },
      { head: 'A child calls you mean names again and again.', steps: ['Say, “Stop! I don’t like that.”', 'Walk away.', 'Tell a trusted grown-up.'] },
    ] },
    draw: { frames: [{ prompt: 'Draw a trusted grown-up you can tell.', accept: 'any drawing of a trusted grown-up' }, { prompt: 'Draw a way to help a child who is left out.', accept: 'any drawing of a kind act for a child who is left out' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'order', 'sort:3'], 3: ['order', 'sort:3', 'draw'] },
  },
};
