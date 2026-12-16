/**
 * tx5-k.js — Kindergarten of the English Texas batch TX5 (K-849 … K-854): coins by name (K.4), uses of rocks, soil and
 * water (SCI.K.11), people who shaped Texas and the nation (SS.K.2), classmates with different learning needs (HE.K.5),
 * foods that help the body grow (HE.K.6.C) and getting help when a screen feels wrong (HE.K.11). The teacher reads every
 * box, card, question and answer aloud; the child circles a coin, a picture, a face or the word the teacher names, writes
 * 1, 2, 3, or draws.
 */
'use strict';

module.exports = {
  /* ---------------------------------------------------------------- k-teen-numbers-and-counting-to-100 */
  'K-849': {
    lines: 'K.4 identify U.S. coins by name, including pennies, nickels, dimes, and quarters.',
    teach: 'Show real coins first: a penny, a nickel, a dime and a quarter. Name each one, pass them around and let the children feel the edges: the penny and the nickel are smooth, the dime and the quarter have little ridges. The coins on the page are drawn at their real size, so a child can lay a real coin on a drawing to check it. Read every heading and every name aloud; the child circles the name you read, the coin you name, or how many coins of one kind are in the tray. This page names the coins only: their values come later.',
    note: 'The page shows the front of each coin (the side with a face): pennies, nickels, dimes and quarters each have their own picture on the back, so show the backs of real coins too.',
    plan: { 1: ['learncoins', 'coinname:4'], 2: ['learncoins', 'coinname:2', 'coinpick:2'], 3: ['coinpick:2', 'cointray:3'] },
    learncoins: { title: 'Four U.S. coins', clues: { penny: 'It is brown.', nickel: 'It is silver, with a smooth edge.', dime: 'It is the smallest.', quarter: 'It is the biggest.' } },
    coinname: { lead: 'Listen to the names: penny, nickel, dime, quarter. Circle the name of each coin.' },
    coinpick: { lead: 'Listen. Circle the coin your teacher names.' },
    cointray: { lead: 'Look at the coins in the tray. Count the coins your teacher names. Circle how many.' },
  },

  /* ---------------------------------------------------------------- k-sunlight-and-earth-care */
  'K-850': {
    lines: 'SCI.K.11 observe and generate examples of practical uses for rocks, soil, and water.',
    teach: 'Bring a rock, a cup of soil and a cup of water to the circle. Let the children look at and touch each one, then ask: “What do people use this for?” Read the box, then read each card and the three answers aloud; the child circles rocks, soil or water. Level 2 and 3 end with the child’s own example, drawn and told.',
    plan: { 1: ['learn', 'choose:4'], 2: ['learn', 'choose:4', 'draw'], 3: ['choose:5', 'draw2'] },
    learn: { title: 'We use rocks, soil and water', pic: 'camping/rock', lines: ['Rocks: we build walls, paths and fire rings with them.', 'Soil: we grow food and flowers in it.', 'Water: we drink it, wash with it and give it to plants.'] },
    choose: {
      lead: 'Listen to each card. What do we use: rocks, soil or water? Circle.',
      items: [
        { s: 'We plant carrot seeds in it.', pic: 'vegetables/carrot', right: 'soil', wrong: ['rocks', 'water'], g: 'carrot' },
        { s: 'We fill a flower pot with it, then plant a sunflower.', pic: 'flowers/sunflower', right: 'soil', wrong: ['rocks', 'water'], g: 'pot' },
        { s: 'A farmer grows corn in it.', pic: 'vegetables/corn', right: 'soil', wrong: ['rocks', 'water'], g: 'corn' },
        { s: 'We drink it when we are thirsty.', pic: 'kitchen tools/glass', right: 'water', wrong: ['rocks', 'soil'], g: 'drink' },
        { s: 'We pour it on the plants from a watering can.', pic: 'around the house/watering_can', right: 'water', wrong: ['rocks', 'soil'], g: 'plants' },
        { s: 'We fill the bathtub with it to wash.', pic: 'around the house/bathtub', right: 'water', wrong: ['rocks', 'soil'], g: 'bath' },
        { s: 'We put a ring of them around a campfire to keep the fire in.', pic: 'tx5art:fire-ring=a ring of stones around a campfire', right: 'rocks', wrong: ['soil', 'water'], g: 'fire' },
        { s: 'Builders cut big hard blocks from them to make strong walls.', pic: 'tx5art:stone-wall=a stone wall', right: 'rocks', wrong: ['soil', 'water'], g: 'wall' },
        { s: 'We step on flat ones to cross a creek and keep our feet dry.', pic: 'tx5art:stepping-stones=stepping stones in a creek', right: 'rocks', wrong: ['soil', 'water'], g: 'creek' },
        { s: 'We put a heavy one on our papers so the wind cannot blow them away.', pic: 'tx5art:paperweight=a rock on papers', right: 'rocks', wrong: ['soil', 'water'], g: 'papers' },
      ],
    },
    draw: { frames: [
      { h: 150, prompt: 'Draw one way you use water. Tell your teacher about it.', accept: 'any true use of water: drinking, washing, cooking, watering plants, swimming, a pet’s water bowl' },
      { h: 150, prompt: 'Draw one way people use soil. Tell your teacher about it.', accept: 'any true use of soil: growing food, growing flowers or trees, filling a flower pot, a garden' },
    ] },
    draw2: { frames: [
      { h: 170, prompt: 'Draw one way people use rocks and one way people use soil. Tell a partner.', accept: 'a true use of rocks (a wall, a path, a fire ring, a road, a paperweight) and a true use of soil (growing food or flowers, a garden)' },
      { h: 170, prompt: 'Draw one way people use rocks and one way people use water. Tell a partner.', accept: 'a true use of rocks (a wall, a path, a fire ring, a road, a paperweight) and a true use of water (drinking, washing, cooking, watering plants)' },
    ] },
  },

  /* ---------------------------------------------------------------- k-our-country-being-fair */
  'K-851': {
    lines: 'SS.K.2 identify contributions of historical figures, including Stephen F. Austin, George Washington, Christopher Columbus, and José Antonio Navarro, who helped to shape the state and nation.',
    teach: 'Read the box aloud and tell each person’s story in a sentence or two. Then read each card and the three names; the child circles the person who did it. Level 3 ends with a talk: each child tells a partner how one of the four people helped.',
    note: 'Tejanos are Texans whose families came from Mexico or Spain. José Antonio Navarro was born in San Antonio in 1795; he signed the Texas Declaration of Independence in 1836 and later helped write the laws of the State of Texas.',
    plan: { 1: ['learnp', 'choose:4'], 2: ['learnp', 'choose:3', 'draw'], 3: ['learnp2', 'choose:4', 'talk'] },
    // a symbol of what each person did beside his line (no portraits): Austin's families came in covered wagons, Washington
    // led the United States, Columbus sailed ships, Navarro signed the paper
    learnp: { size: 52, gap: 3, pics: ['tx5art:covered-wagon=a covered wagon', '4th of July/flag=the flag of the United States', 'tx5art:sailing-ship=a sailing ship', 'tx5art:quill-paper=a pen and a signed paper'] },
    // level 3 (the child tells from memory): the four pictures in a strip, each with the name the child circles
    learnp2: { size: 56, title: 'Four people who helped shape Texas and our country', names: ['Austin', 'Washington', 'Columbus', 'Navarro'], pics: ['tx5art:covered-wagon=a covered wagon', '4th of July/flag=the flag of the United States', 'tx5art:sailing-ship=a sailing ship', 'tx5art:quill-paper=a pen and a signed paper'] },
    learn: { title: 'They helped shape Texas and our country', lines: ['Stephen F. Austin, the Father of Texas, brought families from the United States to live in Texas.', 'George Washington led the army and was our first President.', 'Christopher Columbus sailed from Spain and reached the Americas in 1492.', 'José Antonio Navarro, a Tejano leader, signed the paper that said Texas was free.'] },
    choose: {
      lead: 'Listen to each card and the three names. Who did it? Circle the name.',
      items: [
        { s: 'He brought hundreds of families from the United States to live in Texas.', right: 'Austin', wrong: ['Columbus', 'Navarro', 'Washington'] },
        { s: 'People call him the Father of Texas.', right: 'Austin', wrong: ['Washington', 'Columbus', 'Navarro'] },
        { s: 'He was the first President of the United States.', right: 'Washington', wrong: ['Austin', 'Columbus', 'Navarro'] },
        { s: 'He led the army when the United States fought to be free.', right: 'Washington', wrong: ['Columbus', 'Navarro'] },
        { s: 'He sailed from Spain across the big ocean with three ships.', right: 'Columbus', wrong: ['Washington', 'Navarro', 'Austin'] },
        { s: 'In 1492 his ships reached the Americas.', right: 'Columbus', wrong: ['Austin', 'Washington', 'Navarro'] },
        { s: 'He was a Tejano leader born in San Antonio.', right: 'Navarro', wrong: ['Columbus', 'Washington', 'Austin'] },
        { s: 'He signed the paper that said Texas was free.', right: 'Navarro', wrong: ['Columbus', 'Washington', 'Austin'] },
      ],
    },
    draw: { frames: [
      { h: 120, prompt: 'Draw one of the four people doing what he did. Tell a partner who it is.', accept: 'one of the four with a true deed: Austin bringing families to Texas, Washington leading the army or being President, Columbus sailing ships, Navarro signing for a free Texas' },
      { h: 120, prompt: 'Draw Columbus’s ships on the ocean or Austin bringing families to Texas. Tell who it is.', accept: 'Columbus’s ships sailing across the ocean, or Austin leading families to Texas, told with the right name' },
    ] },
    talk: { cards: [
      { title: 'Tell a partner. Your teacher helps.', starters: ['One person who helped Texas is …', 'He helped by …', 'One person who helped our country is …'], accept: 'a person from the page with a true deed: Austin or Navarro for Texas, Washington (or Columbus’s voyage) for the country' },
      { title: 'Tell a partner. Your teacher helps.', starters: ['Stephen F. Austin helped Texas by …', 'José Antonio Navarro helped Texas by …', 'George Washington helped our country by …'], accept: 'a true deed for each: Austin brought families to Texas; Navarro signed the paper that said Texas was free; Washington led the army and was the first President' },
    ] },
  },

  /* ---------------------------------------------------------------- k-feelings-and-friends */
  'K-852': {
    lines: 'HE.K.5 discuss how to treat peers with different learning needs with dignity.',
    teach: 'Talk first: “Everyone learns in their own way. Some friends need more time, some use a wheelchair or a hearing aid, some are learning English. Treating a friend with dignity means treating them as someone who matters.” Read each card aloud; the child circles the happy face for a kind way and the sad face for an unkind way. Then read each problem and the three answers.',
    note: 'Keep the talk about what classmates DO, never about a real child in the class. If a child names a classmate, steer back to the cards.',
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:3', 'choose:2', 'draw'] },
    learn: { title: 'Everyone learns in their own way', pic: 'hospital/wheelchair', lines: ['Some friends need more time.', 'Some friends use a wheelchair or a hearing aid.', 'Some friends are learning English.', 'We are patient. We include everyone. We never laugh at a friend.'] },
    sort: {
      cols: ['kind', 'not kind'],
      lead: 'Listen to each card. Circle the happy face for a kind way. Circle the sad face for a way that is not kind.',
      cards: [
        ['Wait quietly while Leo finishes what he wants to say.', 0],
        ['Help Mia find the right page in her book.', 0],
        ['Ask Sam, who uses a wheelchair, to play ball with you.', 0],
        ['Point to the pictures to help Ana, who is learning English.', 0],
        ['Look at Omar and speak clearly. He wears a hearing aid.', 0],
        ['Give Kim more time to finish her puzzle.', 0],
        ['Laugh when Ana says a word in a new way.', 1],
        ['Say Leo’s words for him before he can finish.', 1],
        ['Leave Sam out of the game because of his wheelchair.', 1],
        ['Copy the way Mia talks to make others laugh.', 1],
        ['Grab the puzzle from Kim because she is taking a long time.', 1],
        ['Walk away when Omar asks you to say it again.', 1],
      ],
    },
    choose: {
      lead: 'Listen to each one. Your teacher reads each answer. Circle the kind thing to do.',
      items: [
        { s: 'Omar wears a hearing aid. He did not hear you. What do you do?', right: 'say it again', wrong: ['walk away', 'shout it at him'] },
        { s: 'Ana is learning English. She does not know the word “glue.” What do you do?', right: 'point to the glue', wrong: ['laugh at her', 'tell her to be quiet'] },
        { s: 'Sam uses a wheelchair. The class lines up for the playground. What do you do?', right: 'go out together', wrong: ['run ahead of him', 'leave him inside'] },
        { s: 'Leo needs more time to say his words. What do you do?', right: 'wait and listen', wrong: ['say them for him', 'turn away'] },
        { s: 'Mia reads slowly. It is her turn to read. What do you do?', right: 'listen quietly', wrong: ['laugh at her', 'read it for her'] },
        { s: 'Ben learns in a different way and gets help from a teacher. How do you treat him?', right: 'like any friend', wrong: ['tease him', 'stay away from him'] },
      ],
    },
    draw: { frames: [
      { h: 170, prompt: 'Draw how you can help a friend who needs more time.', accept: 'any kind, patient way: waiting, helping find a page, sharing, playing together' },
      { h: 170, prompt: 'Draw yourself playing with a friend who learns in a different way.', accept: 'any picture of including a friend: playing together, sharing, helping, waiting' },
    ] },
  },

  /* ---------------------------------------------------------------- k-healthy-and-safe */
  'K-853': {
    lines: 'HE.K.6.C identify types of foods that help the body grow, including fruits and vegetables, dairy, and protein.',
    teach: 'Read the box and point to real foods or food pictures: fruits and vegetables, dairy (milk, cheese, yogurt) and protein (eggs, fish, chicken, turkey, beans). Then read each question; the child circles the picture. Level 3 ends with a growing plate the child draws.',
    plan: { 1: ['learn', 'pick:3'], 2: ['learn', 'pick:3', 'pick2:2'], 3: ['pick:2', 'pick2:2', 'draw'] },
    learn: { title: 'Foods that help me grow', pic: 'breakfast/boiled_egg', lines: ['Fruits and vegetables: apples, bananas, carrots, broccoli.', 'Dairy: milk, cheese, yogurt.', 'Protein: eggs, fish, chicken, turkey, beans.'] },
    pick: {
      lead: 'Listen to each question. Circle the right picture.', size: 66,
      items: [
        { q: 'Circle the dairy food.', right: 'tx5art:milk-carton=milk', wrong: ['fruits/apple', 'At the Supermarket/egg=eggs'], g: 'dairy' },
        { q: 'Circle the dairy food.', right: 'At the Supermarket/cheese', wrong: ['vegetables/carrot', 'At the Supermarket/fish'], g: 'dairy' },
        { q: 'Circle the protein food.', right: 'At the Supermarket/egg=eggs', wrong: ['fruits/apple', 'vegetables/carrot'], g: 'protein' },
        { q: 'Circle the protein food.', right: 'At the Supermarket/fish', wrong: ['vegetables/broccoli', 'fruits/banana'], g: 'protein' },
        { q: 'Circle the protein food.', right: 'thanksgivinng/roasted_turkey=turkey', wrong: ['fruits/strawberry', 'vegetables/corn'], g: 'protein' },
        { q: 'Circle the vegetable.', right: 'vegetables/carrot', wrong: ['tx5art:milk-carton=milk', 'At the Supermarket/fish'], g: 'veg' },
        { q: 'Circle the vegetable.', right: 'vegetables/broccoli', wrong: ['At the Supermarket/egg=eggs', 'fruits/banana'], g: 'veg' },
        { q: 'Circle the fruit.', right: 'fruits/banana', wrong: ['vegetables/carrot', 'At the Supermarket/cheese'], g: 'fruit' },
        { q: 'Circle the fruit.', right: 'fruits/strawberry', wrong: ['vegetables/broccoli', 'thanksgivinng/roasted_turkey=turkey'], g: 'fruit' },
      ],
    },
    pick2: {
      lead: 'Listen to each question. Circle the food that helps you grow.', size: 66,
      items: [
        { q: 'Which snack helps your body grow?', right: 'fruits/apple', wrong: ['At the Supermarket/candy', 'At the Supermarket/potato_chips=chips'], g: 'snack' },
        { q: 'Which food helps your muscles grow?', right: 'breakfast/boiled_egg=an egg', wrong: ['At the Supermarket/cookie', 'At the Supermarket/donut'], g: 'muscle' },
        { q: 'Which food helps your bones grow strong?', right: 'At the Supermarket/cheese', wrong: ['At the Supermarket/candy', 'At the Supermarket/cookie'], g: 'bones' },
        { q: 'Which lunch food helps your body grow?', right: 'At the Supermarket/fish', wrong: ['At the Supermarket/donut', 'At the Supermarket/potato_chips=chips'], g: 'lunch' },
        { q: 'Which one helps your bones grow strong?', right: 'tx5art:milk-carton=milk', wrong: ['At the Supermarket/soda', 'At the Supermarket/candy'], g: 'drink' },
        { q: 'Which side dish helps your body grow?', right: 'vegetables/broccoli', wrong: ['At the Supermarket/potato_chips=chips', 'At the Supermarket/cookie'], g: 'side' },
      ],
    },
    draw: { frames: [
      { h: 150, prompt: 'Draw your growing plate: a fruit or a vegetable, a dairy food and a protein food.', accept: 'a plate with a fruit or vegetable, a dairy food (milk, cheese, yogurt) and a protein food (eggs, fish, chicken, turkey, beans)' },
      { h: 150, prompt: 'Draw a growing lunch: a fruit or a vegetable, a dairy food and a protein food.', accept: 'a lunch with a fruit or vegetable, a dairy food (milk, cheese, yogurt) and a protein food (eggs, fish, chicken, turkey, beans)' },
    ] },
  },

  /* ---------------------------------------------------------------- k-keeping-safe */
  'K-854': {
    lines: 'HE.K.11 identify situations when one should get help from a teacher, a parent or caregiver, or another trusted adult when made to feel bullied, uncomfortable, or unsafe in a digital or online environment.',
    teach: 'Talk first: “Screens can be fun. But if something on a screen makes you feel bullied, scared or yucky, you stop, you do not answer, and you show a trusted adult. It is never a secret.” Read each card aloud; the child circles the happy face if it is okay and the sad face if it is time to get help.',
    note: 'If a child tells you about something that happened online, thank the child, stay calm, and follow your school’s steps for reporting.',
    sensitive: true,
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'order'], 3: ['sort:3', 'choose:2', 'draw'] },
    learn: { title: 'A screen makes you feel bad?', pic: 'classroom/tablet', lines: ['Stop. Do not answer.', 'Get a trusted adult: a teacher, or a parent or caregiver.', 'Show the adult the screen.', 'Never keep it a secret. Telling is the right thing to do.'] },
    sort: {
      cols: ['okay', 'get help'],
      lead: 'Listen to each card. Circle the happy face if it is okay. Circle the sad face if you should stop and get help.',
      cards: [
        ['You play a counting game your teacher picked.', 0],
        ['Grandma calls on video while your mom sits with you.', 0],
        ['You watch a cartoon about a funny dog with your dad.', 0],
        ['A reading game says, “Great job!”', 0],
        ['You draw a picture in a drawing app.', 0],
        ['A player you do not know types mean words to you.', 1],
        ['A scary video pops up on the tablet.', 1],
        ['Someone in a game asks for your name and where you live.', 1],
        ['A message says, “Do not tell anyone about this.”', 1],
        ['Kids in a game call you names and say you cannot play.', 1],
      ],
    },
    order: { lists: [
      { head: 'What do you do when a screen makes you feel scared?', steps: ['Stop. Do not answer.', 'Get a trusted adult.', 'Show the adult the screen.'] },
      { head: 'What do you do when someone online is mean to you?', steps: ['Stop playing. Do not write back.', 'Go to your teacher, or your parent or caregiver.', 'Show the screen and tell what happened.'] },
    ] },
    choose: {
      lead: 'Listen to each one. Your teacher reads each answer. Circle the right one.',
      items: [
        { s: 'A message says, “Keep this our secret.” What do you do?', right: 'tell an adult', wrong: ['keep the secret', 'write back'] },
        { s: 'A scary video pops up. What do you do first?', right: 'stop and look away', wrong: ['watch it to the end', 'turn it up'] },
        { s: 'Someone you do not know asks where you live. What do you do?', right: 'get an adult', wrong: ['tell them', 'send a picture'] },
        { s: 'Kids in a game call you names. Who can help?', right: 'your teacher', wrong: ['the game kids', 'nobody'] },
        { s: 'A game chat makes you feel yucky. Who do you tell?', right: 'a trusted adult', wrong: ['nobody at all', 'the kids in the chat'] },
      ],
    },
    draw: { frames: [
      { h: 170, prompt: 'Draw yourself showing the screen to a trusted adult.', accept: 'the child with a tablet, phone or computer and a trusted adult (a teacher, a parent or caregiver)' },
      { h: 170, prompt: 'Draw the trusted adult you would go to for help.', accept: 'a trusted adult: a teacher, a parent or caregiver, a grandparent, the school counselor' },
    ] },
  },
};
