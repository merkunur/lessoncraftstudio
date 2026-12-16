/**
 * tx5-g1.js — Grade 1 of the English Texas batch TX5 (G1-895 … G1-897): health messages in the media and what they do to
 * our eating and moving (HE.1.7), showing how to get help when something online feels wrong (HE.1.12) and what poisoning
 * or an overdose could look like, what to do and whom to call (HE.1.15). The child reads; the teacher reads the box first.
 */
'use strict';

module.exports = {
  /* ---------------------------------------------------------------- g1-whats-in-our-food */
  'G1-895': {
    lines: 'HE.1.7 identify examples of health information provided by various media and how the examples affect nutritional habits and physical activity habits.',
    teach: 'Bring in a cereal box, a printed food ad and a poster about exercise. Ask: “What does this want us to do? Is that a healthy thing to do?” Read the box with the class. Some messages help us eat well and move more; some only want us to buy something. On the page the child sorts messages, picks what a message makes people do, and tells about a message of their own.',
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:2', 'choose:2'], 3: ['sort:2', 'choose:2', 'write'] },
    learn: { title: 'Health messages are all around us', pic: 'classroom/tablet', lines: ['We see and hear messages on TV, on the radio, on the internet, on signs and on food boxes.', 'Some messages help us eat well and move more.', 'Some messages only want us to buy something, like sugary cereal or candy.', 'Ask: “Will this help my body?”'] },
    sort: {
      cols: ['helps me be healthy', 'only wants me to buy'],
      lead: 'Read each message. Does it help you be healthy, or does it only want you to buy something? Circle.',
      cards: [
        ['A poster at school says, “Play outside for 60 minutes every day!”', 0],
        ['A TV show shows kids drinking water after a soccer game.', 0],
        ['A website for kids says, “Eat a fruit or a vegetable at every meal.”', 0],
        ['A radio song says, “Wash your hands before you eat.”', 0],
        ['A sign at the park says, “Take the stairs. Ride your bike. Keep moving!”', 0],
        ['A video at school shows how to make a healthy snack.', 0],
        ['A cereal box says, “Eat this and you will be a super hero!”', 1],
        ['A TV ad shows a cartoon bear eating candy all day.', 1],
        ['A game ad says, “Sit and play all weekend! Buy the new level!”', 1],
        ['A soda ad says, “The coolest kids drink it every day!”', 1],
        ['A toy in a box of cookies says, “Collect all six!”', 1],
        ['An ad says, “This snack makes you run faster!”', 1],
      ],
    },
    choose: {
      lead: 'Read each one. What could the message make people do? Circle the best answer.',
      items: [
        { s: 'A cereal box has a cartoon and says, “Super sweet!” What could it make kids do?', right: 'ask for sugary cereal', wrong: ['ask for more fruit and milk', 'go to bed early'] },
        { s: 'A poster says, “Drink water when you are thirsty.” What could it make kids do?', right: 'drink more water', wrong: ['drink more soda', 'eat more candy bars'] },
        { s: 'An ad says, “Sit and play this game all weekend!” What could it make kids do?', right: 'move less', wrong: ['move more', 'eat more vegetables'] },
        { s: 'A TV show shows a family riding bikes together. What could it make families do?', right: 'get out and ride', wrong: ['stay inside all day', 'eat more candy'] },
        { s: 'A soda ad says, “The coolest kids drink it every day!” What could it make kids do?', right: 'drink more soda', wrong: ['drink more milk', 'play outside more'] },
        { s: 'A website shows a fun way to make a fruit salad. What could it make kids do?', right: 'eat more fruit', wrong: ['eat more chips', 'sit and watch more TV'] },
        { s: 'A sign at the park says, “Keep moving!” What could it make people do?', right: 'walk and play more', wrong: ['sit on a bench all day', 'buy more snacks'] },
      ],
    },
    write: { frames: [
      { rows: 2, prompt: 'Write about a health message you saw or heard. Where was it? Does it help you be healthy?', accept: 'a real or made-up message, where it was (TV, radio, internet, a sign, a box) and whether it helps the body (eating well, moving more) or only sells something' },
      { rows: 2, prompt: 'Make your own healthy message for a poster. Tell people to eat well or to move more.', accept: 'a short message that helps people eat well or move more, e.g. “Eat a rainbow of fruits and vegetables!” or “Play outside every day!”' },
    ] },
  },

  /* ---------------------------------------------------------------- g1-staying-safe */
  'G1-896': {
    lines: 'HE.1.12 demonstrate how to get help from a teacher, a parent or caregiver, or another trusted adult when made to feel bullied, uncomfortable, or unsafe in a digital or online environment.',
    teach: 'Act it out first: a child is playing on a tablet, a message makes them feel bad, the child stops, does not answer, and goes to a trusted adult: “Ms. Lopez, something on the tablet is making me feel scared. Can you look?” Let pairs act it out with a pretend tablet. The rule: stop, do not answer, show the screen, tell a trusted adult. It is never a secret.',
    note: 'If a child tells you about something that happened online, thank the child, stay calm, and follow your school’s steps for reporting.',
    sensitive: true,
    plan: { 1: ['learn', 'order', 'choose:2'], 2: ['learn', 'choose:3', 'talk'], 3: ['order2', 'choose2:2', 'write'] },
    learn: { title: 'How to get help when a screen feels wrong', pic: 'classroom/tablet', lines: ['1. Stop. Do not answer or click.', '2. Go to a trusted adult: a teacher, or a parent or caregiver.', '3. Show the adult the screen.', '4. Tell what happened. It is never a secret.'] },
    order: { lists: [
      { head: 'A message in a game makes you feel scared. What do you do?', steps: ['Stop playing and do not write back.', 'Go to a trusted adult right away.', 'Show the adult the screen and tell what happened.', 'Let the adult help you block it and report it.'] },
      { head: 'Kids in a group chat call you mean names. What do you do?', steps: ['Stop reading and do not answer.', 'Find your parent or caregiver.', 'Show the messages and say how they made you feel.', 'Let your parent or caregiver block them and help.'] },
    ] },
    choose: {
      lead: 'Read each one. Check the best answer.',
      items: [
        { s: 'A player you do not know asks, “What is your address?” What do you do first?', right: 'stop and do not answer', wrong: ['type your address and send it', 'ask a friend to answer'] },
        { s: 'A message says, “Do not tell your mom about our chat.” What do you do?', right: 'show it to your mom', wrong: ['keep it a secret', 'answer the message right away'] },
        { s: 'A video makes you feel scared. Whom can you show it to?', right: 'a trusted adult', wrong: ['the person who sent it', 'nobody'] },
        { s: 'Kids in a game say you cannot play because you are new. What do you do?', right: 'tell your teacher', wrong: ['be mean back to them', 'keep it to yourself'] },
        { s: 'You click a picture and something yucky pops up. What do you do?', right: 'close it and tell an adult', wrong: ['show it to your friends', 'click on it again and again'] },
        { s: 'Someone online says, “Send me a picture of you.” What do you do?', right: 'say no and tell an adult', wrong: ['send a picture of yourself', 'send a picture of a friend'] },
        { s: 'Your teacher is busy. A screen is making you feel unsafe. What do you do?', right: 'stop and ask her for help', wrong: ['keep playing the game', 'hide the tablet and say nothing'] },
      ],
    },
    talk: { cards: [
      { title: 'Act it out with a partner. One is the child, one is the trusted adult.', starters: ['Child: “Excuse me, Mr. Lee. Something on the tablet is making me feel …”', 'Adult: “Thank you for telling me. Can you show me?”', 'Child: “Here it is. It says …”', 'Adult: “You did the right thing. Let’s fix it together.”'], accept: 'the child stops, goes to the adult, shows the screen and tells what happened; the adult thanks the child' },
      { title: 'Act it out with a partner. One is the child, one is the parent or caregiver.', starters: ['Child: “Mom, I need help. Someone in a game is being mean to me.”', 'Adult: “I am glad you told me. Show me.”', 'Child: “Look. They said …”', 'Adult: “We will block them and tell the game.”'], accept: 'the child stops, finds the parent or caregiver, shows the screen and tells what happened; the adult thanks the child and helps' },
    ] },
    write: { frames: [
      { rows: 2, prompt: 'Something on a screen makes you feel unsafe. Write what you would say to a trusted adult.', accept: 'names a trusted adult and asks for help, telling what happened, e.g. “Mr. Lee, a message made me feel scared. Can you look at it?”' },
      { rows: 2, prompt: 'Kids online are being mean to you. Who would you tell, and what would you say?', accept: 'a trusted adult (teacher, parent or caregiver, grandparent, counselor) and what the child would say, e.g. “Kids in the game called me names. Can you help me?”' },
    ] },
  },

  /* ---------------------------------------------------------------- g1-staying-safe */
  'G1-897': {
    lines: 'HE.1.15 describe what poisoning or overdose could look like and identify how to respond, including who to contact for help.',
    teach: 'Keep it calm and factual. Read the box together. Poisoning can happen when someone swallows, breathes in or touches something that is not safe for the body: medicine that is not theirs, too much medicine, cleaners, or bug spray. It could look like an open bottle or spilled pills, a strange smell, a person who is throwing up, is very sleepy, or will not wake up. Do not touch it. Get a trusted adult right away. The adult calls Poison Help (1-800-222-1222) or 911. If no adult is there and the person will not wake up, call 911.',
    note: 'Some children have seen an overdose at home. Keep the talk on what to do and whom to call; if a child shares something worrying, listen calmly and follow your school’s steps for reporting.',
    sensitive: true,
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'choose:3'], 3: ['choose2:3', 'order'] },
    learn: { title: 'Poisoning: look, do not touch, get help', pic: 'hospital/medicine', lines: ['Poisoning can happen when someone swallows, breathes in or touches something that is not safe: medicine that is not theirs, too much medicine, cleaners or bug spray.', 'It could look like: an open bottle, spilled pills, a person throwing up, very sleepy, or not waking up.', 'Do not touch it. Get a trusted adult right away.', 'The adult calls Poison Help (1-800-222-1222) or 911. If no adult is there and the person will not wake up, call 911.'] },
    sort: {
      cols: ['could be poisoning', 'safe'],
      lead: 'Read each card. Could it be poisoning, or is it safe? Circle.',
      cards: [
        ['Your little brother has a cleaner bottle open and something in his mouth.', 0],
        ['Your friend drank from a bottle under the sink and now she is throwing up.', 0],
        ['Grandpa’s pill bottle is open on the floor, and the baby is chewing on a pill.', 0],
        ['Your uncle is on the floor, will not wake up, and there are pills beside him.', 0],
        ['Your sister sprayed bug spray in her face and her eyes burn.', 0],
        ['Your cousin ate berries from a bush and now his tummy hurts.', 0],
        ['Your dad takes the medicine the doctor gave him, with a glass of water.', 1],
        ['Your mom wears gloves to clean the sink and puts the cleaner away up high.', 1],
        ['The nurse gives you your medicine and stays with you.', 1],
        ['Grandma locks her pills in a cabinet.', 1],
        ['Your friend drinks water from his own water bottle.', 1],
        ['Your aunt reads the label on the medicine before she gives it.', 1],
      ],
    },
    choose: {
      lead: 'Read each one. Check the best answer.',
      items: [
        { s: 'You see your little sister with an open bottle of pills. What do you do first?', right: 'get a trusted adult right away', wrong: ['pick up the pills and count them', 'put the pills back yourself'] },
        { s: 'Your brother swallowed some cleaner. Mom wants to know what to do right away. Whom can she call?', right: 'Poison Help', wrong: ['the vet', 'the dentist office'] },
        { s: 'A grown-up will not wake up, and no other adult is home. Whom do you call?', right: '911', wrong: ['a friend from school', 'nobody'] },
        { s: 'You find a spilled cleaner on the floor. What do you do?', right: 'do not touch it; tell an adult', wrong: ['wipe it up with your hands', 'smell it to find out what it is'] },
        { s: 'Your friend found pills in a backpack and says, “Let’s try one.” What do you do?', right: 'say no and tell an adult', wrong: ['keep the pills in your desk', 'keep it a secret from adults'] },
        { s: 'Who is a trusted adult you can get when you see a poisoning?', right: 'a teacher, parent or caregiver', wrong: ['a stranger you meet in an online game', 'a kid you do not know at the park'] },
      ],
    },
    order: { lists: [
      { head: 'What do you do when you see a poisoning?', steps: ['Get a trusted adult right away.', 'Tell the adult what you saw.', 'The adult calls Poison Help or 911.'] },
      { head: 'A person will not wake up and there are pills beside them. What do you do?', steps: ['Shout for a trusted adult.', 'If no adult comes, call 911.', 'Tell the 911 helper where you are and what you see.'] },
    ] },
  },
};

/* a later level asks other questions than an earlier one of the same copy: its pool is the same problems in another order
 * (the window of a copy starts at the top of its pool), its steps the other list first */
const rot = (a, k) => a.slice(k).concat(a.slice(0, k));
const M = module.exports;
M['G1-896'].order2 = { lists: M['G1-896'].order.lists.slice().reverse() };
M['G1-896'].choose2 = { ...M['G1-896'].choose, items: rot(M['G1-896'].choose.items, 4) };
M['G1-897'].choose2 = { ...M['G1-897'].choose, items: rot(M['G1-897'].choose.items, 4) };
