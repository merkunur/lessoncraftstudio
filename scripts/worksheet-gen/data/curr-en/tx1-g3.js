/**
 * tx1-g3.js — the Grade 3 bank of the English Texas batch TX1 (types/_shared/curr-en-tx1.js; 2026-12-15). A third
 * grader reads alone; the teacher introduces the box. American English. Forms as in tx1-g1.js; label pools hold
 * products { name, serving, total, added, ingredients, contains } and the nine major allergens.
 */
'use strict';

const NINE = ['milk', 'eggs', 'fish', 'shellfish', 'tree nuts', 'peanuts', 'wheat', 'soy', 'sesame'];

module.exports = {
  /* ---------------------------------------------------------------- G3-870 sources of health information (HE.3.2.B) */
  'G3-870': {
    lines: 'HE.3.2.B: identify sources of health information such as parents, guardians, health care providers, and trusted adults.',
    teach: 'Reliable sources of health information: parents or guardians, doctors, nurses, dentists, pharmacists, the school nurse, and other trusted adults; also books and websites a trusted adult chooses for you. Unreliable sources: ads that want to sell something, strangers online, a video by someone who is not a health expert, a rumor from classmates. Ask: Who says it? Do they know about health? Are they trying to sell me something?',
    learn: { title: 'Where to get health information', lines: ['Reliable sources: parents or guardians, doctors, nurses, dentists, pharmacists, the school nurse, and trusted adults.', 'Ask three questions: Who says it? Do they know about health? Are they trying to sell me something?'], pic: 'occupations/nurse' },
    sort: { cols: ['reliable source', 'not reliable'], lead: 'Circle “reliable source” or “not reliable” for each one.', cards: [
      ['your doctor', 0], ['the school nurse', 0], ['your dentist', 0], ['a pharmacist at the drugstore', 0], ['your parent or guardian', 0], ['a health book your teacher picked', 0],
      ['an ad that says “This candy makes you smarter!”', 1], ['a stranger in a video game chat', 1], ['a rumor from a kid on the bus', 1], ['a video by someone selling vitamin gummies', 1], ['a pop-up that says “Lose weight fast!”', 1],
    ] },
    match: { lead: 'Who is the best person to ask? Circle one.', items: [
      ['Your tooth hurts when you eat ice cream.', 'a dentist', null, ['a pharmacist', 'the school nurse', 'a doctor', 'a parent or guardian']],
      ['You need to know how much of a medicine to take.', 'a pharmacist', null, ['a dentist', 'the school nurse', 'a doctor', 'a parent or guardian']],
      ['You feel sick at school.', 'the school nurse', 'occupations/nurse', ['a dentist', 'a pharmacist', 'a doctor', 'a parent or guardian']],
      ['You have a fever that will not go away.', 'a doctor', 'occupations/doctor', ['a dentist', 'a pharmacist', 'the school nurse', 'a parent or guardian']],
      ['You hurt your eye at recess.', 'the school nurse', null, ['a dentist', 'a pharmacist', 'a doctor', 'a parent or guardian']],
      ['You want to know if a snack is healthy.', 'a parent or guardian', null, ['a dentist', 'a pharmacist', 'the school nurse', 'a doctor']],
    ], extra: ['a TV ad', 'a stranger online', 'a kid on the bus'] },
    write: { frames: [{ prompt: 'Name two reliable sources of health information. What could you ask each one?', accept: 'any two reliable sources and a fitting health question for each' }, { prompt: 'An ad says a drink makes you run faster. What three questions should you ask?', accept: 'Who says it? Do they know about health? Are they trying to sell me something?' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'match:2'], 3: ['sort:3', 'match:3', 'write'] },
  },

  /* ---------------------------------------------------------------- G3-871 diseases not caused by germs (HE.3.2.F) */
  'G3-871': {
    lines: 'HE.3.2.F: identify diseases that are not caused by germs.',
    teach: 'Some diseases are caused by germs and can spread from person to person (a cold, the flu, strep throat, chickenpox, pinkeye). Others are not caused by germs and cannot be caught: asthma, allergies, diabetes, heart disease, cancer, epilepsy. They can come from the genes a person is born with, the body not working in a certain way, and sometimes from habits over many years, such as smoking or not being active.',
    note: 'Type 1 diabetes, the kind children usually have, is not caused by eating sugar or by anything the child did. A child in the class may live with one of these diseases: keep the talk about facts, never about who has it.',
    learn: { title: 'Diseases not caused by germs', lines: ['A cold, the flu and strep throat are caused by germs. They can spread from person to person.', 'Asthma, allergies, diabetes, heart disease, cancer and epilepsy are not caused by germs. You cannot catch them from someone.'] },
    sort: { cols: ['caused by germs', 'not caused by germs'], lead: 'Circle “caused by germs” or “not caused by germs” for each disease.', cards: [
      ['a cold', 0], ['the flu', 0], ['strep throat', 0], ['chickenpox', 0], ['pinkeye', 0], ['a stomach bug', 0],
      ['asthma', 1], ['diabetes', 1], ['a peanut allergy', 1], ['heart disease', 1], ['epilepsy', 1], ['cancer', 1],
    ] },
    choose: { items: [
      { s: 'Your friend has diabetes. You sit next to her every day.', q: 'Can you catch diabetes from her?', right: 'No. Diabetes is not caused by germs.', wrong: ['Yes, if you share her pencil.', 'Yes, if you sit too close to her or hold her hand.'] },
      { s: 'Ben has strep throat.', q: 'What should Ben do to protect others?', right: 'Stay home and see a doctor.', wrong: ['Share his water bottle.', 'Go to a sleepover and share snacks with friends.'] },
      { s: 'Lena has asthma.', q: 'What is true about asthma?', right: 'It is not spread by germs.', wrong: ['It spreads by hugging.', 'It spreads when a person sneezes or coughs on you.'] },
      { s: 'Which habits over many years can help cause heart disease?', q: 'Check the best answer.', right: 'smoking and not being active', wrong: ['sleeping and reading', 'drinking water and walking every day'] },
      { s: 'A new student has epilepsy.', q: 'How should the class treat him?', right: 'Include him. Epilepsy is not catching.', wrong: ['Stay away so you do not catch it.', 'Make him sit alone.'] },
    ] },
    write: { frames: [{ prompt: 'Name two diseases not caused by germs. Can you catch them? Why not?', accept: 'any two diseases not caused by germs; no, because they are not caused by germs' }, { prompt: 'Explain the difference between the flu and asthma.', accept: 'the flu is caused by germs and spreads; asthma is not caused by germs and does not spread' }] },
    plan: { 1: ['learn', 'sort:5'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:4', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G3-872 tick self-check (HE.3.2.G) */
  'G3-872': {
    lines: 'HE.3.2.G: demonstrate how to check for and identify ticks and how to seek adult assistance in removing them.',
    teach: 'After time outdoors in grass or woods, check the whole body for ticks: they are tiny and dark, with a flat oval body (some as small as a poppy seed; a tick that has fed is rounder), and stuck to the skin. Look in hidden places: hair and scalp, behind the ears, under the arms, behind the knees, around the waist and belly button, between the legs. A shower helps you find them. If you find one, do not squeeze, burn or pull it yourself: tell an adult, who removes it with fine tweezers close to the skin, washes the spot and watches for a rash or fever.',
    learn: { title: 'Check for ticks', lines: ['Ticks are tiny and dark, with a flat oval body. Some are as small as a poppy seed. They stick to the skin.', 'Check hidden places: hair, behind the ears, under the arms, behind the knees and around the waist. If you find one, do not pull it off yourself. Get an adult.'] },
    order: { lists: [
      { head: 'What do you do after playing in tall grass?', steps: ['Come inside and take off your clothes for washing.', 'Check your hair, ears, arms, knees and waist.', 'Find a tick? Tell an adult. Do not pull it.', 'The adult removes it with tweezers and washes the spot.'] },
      { head: 'What do you do after a hike in the woods?', steps: ['Come inside and put your clothes in the wash.', 'Shower, then use a mirror to check behind your knees and ears.', 'Find a tick? Do not squeeze it. Get an adult.', 'Watch for a rash or a fever in the next weeks.'] },
    ] },
    sort: { cols: ['a place to check', 'not where ticks hide'], lead: 'Is it a hidden place to check for ticks? Circle one.', cards: [
      ['behind the ears', 0], ['in the hair', 0], ['under the arms', 0], ['behind the knees', 0], ['around the waist', 0], ['around the belly button', 0],
      ['on the palm of your hand', 1], ['on your fingernails after washing', 1], ['in your mouth', 1], ['on the bottom of your shoes after a shower', 1],
    ] },
    choose: { items: [
      { s: 'You find a tiny dark spot stuck to your skin behind your knee.', q: 'What should you do?', right: 'Leave it and tell an adult right away.', wrong: ['Squeeze it with your fingers.', 'Scratch it with your nails until it comes off.'] },
      { s: 'How does an adult remove a tick?', q: 'Check the best answer.', right: 'with fine tweezers, close to the skin', wrong: ['by burning it with a match', 'by pouring soap on it and waiting an hour'] },
      { s: 'Why should you check behind your ears and knees?', q: 'Check the best answer.', right: 'Ticks hide in warm, hidden places.', wrong: ['Ticks only bite your hands.', 'Ticks like to be seen.'] },
      { s: 'An adult removed a tick from Maya last week. Now she has a red ring rash.', q: 'What should happen?', right: 'Maya should see a doctor.', wrong: ['Maya should ignore it.', 'Maya should put a bandage on it.'] },
    ] },
    write: { frames: [{ prompt: 'Write your tick check: where you look and what you do if you find one.', accept: 'the hidden places in any order, and getting an adult' }, { prompt: 'Why should an adult remove a tick, not you?', accept: 'an adult can take the whole tick out with fine tweezers without squeezing it' }] },
    plan: { 1: ['learn', 'order', 'sort:2'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['order', 'choose:1', 'write'] },
  },

  /* ---------------------------------------------------------------- G3-873 the growing brain (HE.3.3.C) */
  'G3-873': {
    lines: 'HE.3.3.C: discuss how the brain develops and the importance of brain health.',
    teach: 'The brain keeps growing and making new connections all through childhood. Practice builds stronger connections: every time you practice reading or a skill, it gets easier. The brain grows healthy with sleep (9 to 12 hours for children), healthy food and water, exercise, learning new things and practice, a helmet for biking and skating, and a calm mind. Screens late at night, skipping sleep and head injuries hurt the brain.',
    learn: { title: 'Your growing brain', lines: ['Your brain keeps growing and making new connections. When you practice, the connections get stronger, and the skill gets easier.', 'Your brain needs sleep, healthy food, water, exercise and learning. A helmet protects it when you bike or skate.'], pic: 'body parts/head' },
    sort: { cols: ['helps my brain', 'hurts my brain'], lead: 'Circle “helps my brain” or “hurts my brain” for each card.', cards: [
      ['sleeping 10 hours each night', 0], ['practicing piano every day', 0], ['eating fish, eggs and berries', 0], ['wearing a helmet when you ride a bike', 0], ['running and playing outside', 0], ['reading a new book', 0], ['drinking water', 0],
      ['playing video games until midnight', 1], ['skating without a helmet', 1], ['staying up very late on school nights', 1], ['sitting in front of a screen all day', 1], ['sleeping only five hours', 1],
    ] },
    choose: { items: [
      { s: 'Jada practiced her spelling words every day. Now spelling is easier.', q: 'What happened in her brain?', right: 'The connections for spelling got stronger.', wrong: ['Her brain stopped growing.', 'Her brain got smaller.'] },
      { s: 'Why do children need 9 to 12 hours of sleep?', q: 'Check the best answer.', right: 'The brain grows and rests during sleep.', wrong: ['The brain does not work at night.', 'Sleep makes you forget what you learned.'] },
      { s: 'Leo is going skateboarding.', q: 'How can he protect his brain?', right: 'Wear a helmet.', wrong: ['Wear sunglasses.', 'Go faster.'] },
      { s: 'Your brain grows when you …', q: 'Check the best answer.', right: 'learn and practice new things', wrong: ['watch TV all day', 'stay up all night'] },
    ] },
    write: { frames: [{ prompt: 'Write two things you will do this week to keep your brain healthy.', accept: 'any two true brain-healthy habits (sleep, healthy food, water, exercise, learning, a helmet)' }, { prompt: 'Name a skill that got easier with practice. What happened in your brain?', accept: 'any skill; the brain connections for it got stronger' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G3-874 positive stress (HE.3.5.C) */
  'G3-874': {
    lines: 'HE.3.5.C: identify positive outcomes of stress such as creativity, focus, energy, drive, and a sense of purpose.',
    teach: 'Not all stress is bad. A short burst of stress before something that matters can help: creativity (new ideas when time is short), focus (paying close attention), energy (a body ready to move), drive (wanting to keep trying) and a sense of purpose (feeling that what you do matters). Stress that goes on and on without help is not healthy; then talk to a trusted adult.',
    learn: { title: 'When stress helps', lines: ['A little stress before something important can help you. It can give you creativity, focus, energy, drive and a sense of purpose.', 'Stress that goes on and on is not healthy. Talk to a trusted adult about it.'] },
    match: { lead: 'Which good outcome of stress is it? Circle one.', items: [
      ['Before the race, Mia feels her body ready to run fast.', 'energy'],
      ['With the test coming, Omar pays close attention in class.', 'focus'],
      ['The science fair is tomorrow, and Ava thinks of a new idea for her project.', 'creativity'],
      ['Ben loses the first chess game but wants to keep practicing to win the next one.', 'drive'],
      ['Kim is nervous about the food drive she leads, because it helps families who need food.', 'a sense of purpose'],
      ['During the spelling bee, Leo listens hard to every word.', 'focus'],
      ['The class has five minutes to build a bridge, and Sam invents a clever design.', 'creativity'],
      ['After a hard practice, Jada wants to come back and try again tomorrow.', 'drive'],
    ] },
    choose: { items: [
      { s: 'Nora has felt worried every day for weeks, and she cannot sleep.', q: 'What should she do?', right: 'Talk to a trusted adult.', wrong: ['Keep it to herself.', 'Stay up later to finish worrying.'] },
      { s: 'Max feels butterflies before the class play, then does great.', q: 'How did the stress help?', right: 'It gave him energy and focus.', wrong: ['It made him forget his lines.', 'It made him sick.'] },
      { s: 'Which kind of stress is healthy?', q: 'Check the best answer.', right: 'a short burst before something important', wrong: ['stress that goes on for weeks', 'stress you keep secret'] },
      { s: 'Before her piano recital, Ella’s hands feel a little shaky, but she plays her best ever.', q: 'What did the stress give her?', right: 'focus and energy', wrong: ['a stomachache that made her stop', 'a reason to quit'] },
    ] },
    write: { frames: [{ prompt: 'Write about a time stress helped you. Which good outcome did it give you?', accept: 'any real event and any of the five outcomes that fits it' }, { prompt: 'How can you tell helpful stress from stress that is not healthy?', accept: 'helpful stress is short, before something important; stress that goes on and on is not healthy' }] },
    plan: { 1: ['learn', 'match:4'], 2: ['learn', 'match:2', 'choose:2'], 3: ['match:4', 'choose:1', 'write'] },
  },

  /* ---------------------------------------------------------------- G3-875 medicine use and misuse (HE.3.14.A, 3.14.B) */
  'G3-875': {
    sensitive: true,
    lines: 'HE.3.14.A: identify the difference between the proper use and misuse of prescription and over-the-counter drugs. HE.3.14.B: explain the short- and long-term harmful effects of alcohol, tobacco, other drugs, and dangerous substances such as inhalants, vaping products, and household products on physical health.',
    teach: 'Proper use: the medicine is given by a trusted adult, for the person it is meant for, in the amount on the label, at the right times. Misuse: taking someone else’s prescription, taking more or more often than the label says, mixing medicines without asking, or taking medicine you found. Harmful effects: alcohol (short: dizziness, poor judgment; long: liver and brain damage), tobacco and vaping (short: coughing, bad breath, a fast heartbeat; long: lung disease, heart disease, cancer, addiction), inhalants (short: dizziness, passing out; long: brain damage, even death), household products (poisoning, burns).',
    note: 'No picture of a drug, a cigarette or alcohol is shown. If a child describes misuse at home, follow your school’s procedure.',
    learn: { title: 'Proper use or misuse?', lines: ['Proper use: a trusted adult gives you your own medicine in the amount on the label. Misuse: taking someone else’s medicine, or more than the label says.', 'Alcohol, tobacco, vapes, inhalants and cleaners harm the body now and later: coughing and dizziness now, lung, heart, liver and brain damage later.'] },
    sort: { cols: ['proper use', 'misuse'], lead: 'Circle “proper use” or “misuse” for each card.', cards: [
      ['Mom gives you cough syrup in the amount on the label.', 0], ['The school nurse gives you your own asthma medicine.', 0], ['You finish every dose of the antibiotic, as the doctor said.', 0], ['Dad reads the label before he gives you allergy medicine.', 0],
      ['You take your sister’s prescription medicine.', 1], ['You take two extra pills so you feel better faster.', 1], ['You take medicine you found in a drawer.', 1], ['You give your friend one of your pills.', 1], ['You take medicine more often than the label says.', 1],
    ] },
    match: { lead: 'What is one harmful effect? Circle one.', items: [
      ['Smoking cigarettes for many years', 'lung disease and cancer', null, ['a fast heartbeat', 'coughing and harm to the lungs']],
      ['Breathing in fumes from glue or spray cans', 'brain damage', null, ['dizziness and passing out', 'coughing and harm to the lungs', 'poisoning and burns inside the body']],
      ['Drinking bleach or a cleaner', 'poisoning and burns inside the body', null, ['brain damage']],
      ['Drinking alcohol for many years', 'liver damage', null, ['dizziness and poor choices', 'brain damage']],
      ['Vaping', 'coughing and harm to the lungs', null, ['lung disease and cancer', 'a fast heartbeat']],
    ], wrongFrom: 'extra', extra: ['stronger muscles and a stronger heart', 'better sleep and more energy all day', 'faster running and higher jumping'] },
    write: { frames: [{ prompt: 'Write two rules for using medicine safely.', accept: 'any two true rules (a trusted adult gives it, only your own medicine, the amount on the label)' }, { prompt: 'A friend says vaping is harmless. What would you tell your friend?', accept: 'any true harm of vaping (coughing, harm to the lungs, a fast heartbeat, addiction)' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:2', 'match:2'], 3: ['sort:3', 'match:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G3-876 friends' influence, reporting, refusal (HE.3.17.A, 3.17.B) */
  'G3-876': {
    sensitive: true,
    lines: 'HE.3.17.A: discuss and practice ways to report to a parent or another trusted adult unsafe requests related to alcohol, tobacco, and other drugs made by friends. HE.3.17.B: describe ways friends can influence a person’s decisions about alcohol, tobacco, and other drugs.',
    teach: 'Friends influence decisions in two ways: positive (a friend who says “Let’s not” and leaves with you) and negative (a dare, teasing, “Everyone does it,” “Don’t be a baby,” “Just once”). Refusal skills: say no firmly, give a reason, suggest something else, walk away, stay with friends who make healthy choices. Report it: tell a parent or trusted adult what was offered, who offered it and where. Reporting is about safety, not getting a friend in trouble.',
    note: 'No picture of a drug, a cigarette or alcohol is shown. Role-play the refusal lines aloud. If a child reports a real offer, follow your school’s procedure.',
    learn: { title: 'Friends, pressure and saying no', lines: ['Friends can push you toward a bad choice (“Everyone does it,” “Just once”) or help you make a good one (“Let’s not. Let’s go play.”).', 'Say no, give a reason, suggest something else, and walk away. Then tell a parent or trusted adult. Reporting keeps everyone safe.'] },
    sort: { cols: ['positive influence', 'negative influence'], lead: 'Circle “positive influence” or “negative influence” for each friend.', cards: [
      ['“No way. Let’s go shoot hoops instead.”', 0], ['“I don’t want to try that either. Let’s leave.”', 0], ['“Let’s tell my mom what that kid offered us.”', 0], ['“You don’t have to do it. I’ll stay with you.”', 0],
      ['“Everyone in fifth grade vapes. Try it.”', 1], ['“Don’t be a baby. Just one sip.”', 1], ['“If you don’t try it, you can’t be in our club.”', 1], ['“It’s only once. Nobody will find out.”', 1], ['“I dare you to sniff the marker.”', 1],
    ] },
    choose: { items: [
      { s: 'A friend offers you a vape and says, “Just try it once.”', q: 'What is the best thing to say?', right: '“No thanks. I don’t want to hurt my lungs.”', wrong: ['“Okay, but only once.”', '“Maybe later, when no grown-ups are around to see.”'] },
      { s: 'After you say no, the friend keeps pushing.', q: 'What should you do?', right: 'Walk away and tell a trusted adult.', wrong: ['Give in so the friend stops.', 'Promise to keep it a secret so the friend is not mad.'] },
      { s: 'You tell your mom that a friend offered you a cigarette.', q: 'Why is this the right choice?', right: 'It is reporting to keep you and your friend safe.', wrong: ['It is tattling just to get your friend in big trouble.', 'It does not matter at all.'] },
      { s: 'What should you tell the trusted adult?', q: 'Check the best answer.', right: 'what was offered, who offered it and where', wrong: ['only that you are bored', 'nothing at all, just that you had a fun day'] },
      { s: 'Your friend says, “Everyone does it.”', q: 'What is this?', right: 'pressure from a friend', wrong: ['a true fact', 'good advice from a friend'] },
    ] },
    write: { frames: [{ prompt: 'A friend dares you to try a cigarette. Write what you say and whom you tell.', accept: 'a clear no, a reason, something else to do, and telling a trusted adult (any wording)' }, { prompt: 'Describe a friend who is a positive influence. What do they say or do?', accept: 'any friend who helps you make healthy choices, e.g. says “Let’s not” and leaves with you' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G3-877 healthy and unhealthy friendships (HE.3.3.E) */
  'G3-877': {
    lines: 'HE.3.3.E: describe characteristics of healthy and unhealthy friendships.',
    teach: 'Healthy friendships: respect, honesty, trust, kindness, taking turns, supporting each other, and being free to have other friends. Unhealthy friendships: bossing, putting you down, lying, leaving you out on purpose, jealousy when you play with others, pressure to do things that feel wrong, or making you keep secrets that worry you. If a friendship feels unhealthy, talk to a trusted adult.',
    learn: { title: 'Healthy or unhealthy friendship?', lines: ['Healthy friends respect you, tell the truth, take turns, support you and let you have other friends.', 'Unhealthy friends boss you, put you down, lie, get jealous, or pressure you to do wrong things. Talk to a trusted adult.'] },
    sort: { cols: ['healthy', 'unhealthy'], lead: 'Circle “healthy” or “unhealthy” for each friendship.', cards: [
      ['Mia cheers when Ava’s team wins, even though Mia’s team lost to them.', 0], ['Ben and Raj take turns choosing what to play.', 0], ['Lin tells Kim the truth, even when it is hard.', 0], ['Jon is happy when Leo plays with other kids too.', 0], ['Zoe helps Sam study when he is stuck.', 0],
      ['Eva says Nina cannot be her friend if she plays with anyone else.', 1], ['Max always decides the game and gets mad if Tom wants to choose.', 1], ['Kara calls Lily dumb in front of others, then says, “Just kidding.”', 1], ['Ivy tells everyone Olivia’s private news to make others laugh at her.', 1], ['Theo says, “Take the candy from the store, or you’re not my friend.”', 1],
    ] },
    choose: { items: [
      { s: 'Your friend gets angry every time you play with someone else.', q: 'What kind of friendship is this?', right: 'unhealthy: friends let you have other friends', wrong: ['healthy: it shows she cares', 'healthy: good friends should get jealous of others'] },
      { s: 'Your friend keeps putting you down, and it makes you feel bad.', q: 'What should you do?', right: 'Tell your friend how you feel, and talk to a trusted adult.', wrong: ['Put your friend down too.', 'Pretend it does not bother you, and laugh along with her.'] },
      { s: 'Which one is a sign of a healthy friendship?', q: 'Check the best answer.', right: 'You can be yourself and disagree kindly.', wrong: ['One friend always makes the rules.', 'You keep secrets that worry you and never tell anyone.'] },
      { s: 'A friend wants you to lie to your family for her.', q: 'What should you do?', right: 'Say no. Healthy friends don’t ask you to lie.', wrong: ['Lie, because friends help each other.', 'Lie just this one time.'] },
    ] },
    write: { frames: [{ prompt: 'Name two things that make a friendship healthy. Name one warning sign of an unhealthy one.', accept: 'any two true healthy qualities and any true warning sign' }, { prompt: 'What would you do if a friendship felt unhealthy?', accept: 'talk to a trusted adult (and tell the friend how it feels)' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G3-878 support and acceptance (HE.3.5.B, 3.5.E) */
  'G3-878': {
    lines: 'HE.3.5.B: identify examples of how to show support for peers with different learning needs. HE.3.5.E: discuss how to show acceptance of others and their differences.',
    teach: 'Support for peers with different learning needs: be patient, offer help kindly (and accept a “no, thanks”), work as partners, give extra time, use pictures or gestures, celebrate effort. Acceptance of differences (how people look, talk, learn, move, their culture, language or family): be curious and kind, include, learn about each other, never mock. Everyone belongs.',
    learn: { title: 'Support and acceptance', lines: ['Support classmates with different learning needs: be patient, offer help kindly, give extra time, and celebrate effort.', 'Accept differences in how people look, talk, learn, move, and in their culture or family. Include everyone. Never mock.'] },
    sort: { cols: ['shows acceptance', 'does not'], lead: 'Circle “shows acceptance” or “does not” for each card.', cards: [
      ['Ask Priya to teach the class a word in her language.', 0], ['Sit with the new student who uses a wheelchair at lunch.', 0], ['Say, “Cool!” when Tomás shares food from his culture.', 0], ['Pick a partner who reads more slowly than you.', 0], ['Learn the sign for “hello” to greet a classmate who is deaf.', 0], ['Say, “Nice work!” when a classmate finishes a hard task.', 0],
      ['Laugh at how someone pronounces a word.', 1], ['Say, “That food smells weird.”', 1], ['Leave out a student because she has two moms.', 1], ['Copy how a classmate walks to make others laugh.', 1], ['Say, “You can’t be on our team. You’re too slow.”', 1],
    ] },
    choose: { items: [
      { s: 'Your group partner has dyslexia and reads slowly.', q: 'How can you support him?', right: 'Read the instructions aloud together.', wrong: ['Do the whole project yourself, without him.', 'Ask for a new partner.'] },
      { s: 'A classmate says, “No thanks, I want to try it myself.”', q: 'What should you do?', right: 'Respect that and let her try.', wrong: ['Do it for her anyway.', 'Tell her she can’t do it, then do it for her.'] },
      { s: 'A new student wears a hearing aid.', q: 'How can you show acceptance?', right: 'Face him when you talk and invite him to play.', wrong: ['Ask loudly what is in his ear.', 'Whisper about it with friends.'] },
      { s: 'Ana is learning English and does not understand the game rules.', q: 'How can you support her?', right: 'Show her with gestures and examples.', wrong: ['Say the rules faster.', 'Play without her.'] },
    ] },
    write: { frames: [{ prompt: 'How are you different from a friend? How do you show each other acceptance?', accept: 'any true difference and any act of acceptance' }, { prompt: 'Write two ways to support a classmate with a different learning need.', accept: 'any two real ways to support a classmate (be patient, offer help kindly, give extra time, read together)' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G3-879 safe places, avoiding violence (HE.3.11.A, B, C) */
  'G3-879': {
    sensitive: true,
    lines: 'HE.3.11.A: describe the characteristics of safe and unsafe environments. HE.3.11.B: explain strategies for avoiding violence, gangs, weapons, and drugs. HE.3.11.C: explain the importance of reporting to a parent or another trusted adult when feeling threatened or unsafe.',
    teach: 'Safe environments have caring adults, clear rules, good lighting, people you know and ways to get help. Unsafe ones have fighting, threats, weapons, drugs, people pressuring you, or no adult nearby. Strategies: stay with trusted adults and friends, walk away from fights, stay out of groups that use threats or violence, never touch a weapon or drugs, know a safe place to go. If you ever feel threatened or unsafe, report it to a parent or trusted adult: they can make a plan to keep you safe.',
    note: 'No weapon, drug or fight is pictured. Keep the talk calm. If a child describes a real threat, follow your school’s safety and reporting procedures.',
    learn: { title: 'Safe places and staying safe', lines: ['Safe places have caring adults, clear rules, good lighting and a way to get help. Unsafe places have fighting, threats, weapons or drugs, or no adult nearby.', 'Stay with trusted people, walk away from fights, never touch a weapon or drugs, and always tell a trusted adult when you feel unsafe.'] },
    sort: { cols: ['safe', 'unsafe'], lead: 'Is the place safe or unsafe? Circle one.', cards: [
      ['an after-school club with a coach watching', 0], ['a well-lit library with a librarian', 0], ['a neighbor’s home your family knows and trusts', 0], ['the school office with staff', 0], ['a park with your family nearby', 0],
      ['an alley where older kids are fighting', 1], ['a party where adults are drinking a lot and nobody is watching kids', 1], ['a house where a gun is left out', 1], ['an empty building after dark', 1], ['a group that says you must fight to join', 1],
    ] },
    choose: { items: [
      { s: 'Older kids say you can join their group if you fight someone.', q: 'What should you do?', right: 'Say no, walk away and tell a trusted adult.', wrong: ['Join the group so that they will leave you alone.', 'Fight, but only once.'] },
      { s: 'Two students start a fight near you at recess.', q: 'What should you do?', right: 'Move away and tell the recess teacher.', wrong: ['Cheer them on.', 'Jump in to help your friend win the fight.'] },
      { s: 'Someone at the park says they will hurt you if you tell anyone what they did.', q: 'What should you do?', right: 'Get away and tell a trusted adult anyway.', wrong: ['Keep it a secret so you stay safe.', 'Go back to the park alone the next day to check.'] },
      { s: 'Why is it important to report feeling unsafe?', q: 'Check the best answer.', right: 'An adult can help make a plan to keep you safe.', wrong: ['So you get out of school work for the rest of the day.', 'It is not important.'] },
      { s: 'You find a bag of pills on the sidewalk.', q: 'What should you do?', right: 'Do not touch it. Tell an adult.', wrong: ['Take it home to look at it.', 'Show it to your friends.'] },
    ] },
    write: { frames: [{ prompt: 'Describe a safe place in your life. What makes it safe?', accept: 'any true sign of a safe place: caring adults, clear rules, good lighting, a way to get help' }, { prompt: 'If I ever feel threatened or unsafe, I will tell … because …', accept: 'any trusted adult, and any true reason (they can make a plan to keep me safe)' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G3-880 personal safety plan (HE.3.11.D) */
  'G3-880': {
    lines: 'HE.3.11.D: create a personal safety plan with parents or other trusted adults that includes home address and phone numbers.',
    teach: 'A personal safety plan, written with a parent or trusted adult: full name, home address (number, street, city, state, ZIP code), a parent’s phone number, two other trusted adults and their numbers, a family meeting place, and 911 for emergencies. Know it by heart; share it only with safe helpers (police, a teacher, a 911 helper), never with strangers or online. Send the plan home to be completed with a parent or caregiver.',
    note: 'If a child has no fixed address, fill in a caregiver’s number and the school’s address; never single the child out.',
    learn: { title: 'My personal safety plan', lines: ['A safety plan has your full address, a parent’s or caregiver’s phone number, two trusted adults and their numbers, a meeting place, and 911 for emergencies.', 'Learn it by heart. Share it only with safe helpers like the police or your teacher, never with strangers or online.'] },
    order: { lists: [
      { head: 'Put the parts of an address in order, top to bottom.', what: 'lines', steps: ['Ana Lopez', '418 Pecan Street', 'Austin, Texas 78704'] },
      { head: 'Put the parts of an address in order, top to bottom.', what: 'lines', steps: ['Ben Carter', '72 Bluebonnet Lane', 'Dallas, Texas 75201'] },
    ] },
    sort: { cols: ['safe to share', 'not safe to share'], lead: 'Is it safe to share your address and number? Circle one.', cards: [
      ['a police officer, when you are lost', 0], ['a 911 helper, in an emergency', 0], ['your teacher, for the school form', 0], ['the school nurse, when you are sick', 0],
      ['a player in an online game', 1], ['a stranger who asks at the store', 1], ['a website giving away free toys', 1], ['a person who sends you a message on a tablet', 1],
    ] },
    card: { title: 'My personal safety plan (complete it with a parent or caregiver)', accept: 'the child’s real details, completed with a parent or caregiver at home', fields: ['My full name:', 'Home address:', 'City, state, ZIP code:', 'Parent or caregiver’s phone:', { label: 'Trusted adult 1 and number:', lv: 2 }, { label: 'Trusted adult 2 and number:', lv: 2 }, { label: 'Our meeting place:', lv: 3 }], fixed: ['In an emergency, call 911.'] },
    plan: { 1: ['learn', 'sort:2', 'card'], 2: ['sort:3', 'card'], 3: ['order', 'card'] },
  },

  /* ---------------------------------------------------------------- G3-881 abuse and neglect (HE.3.13.C) */
  'G3-881': {
    sensitive: true,
    lines: 'HE.3.13.C: identify characteristics of abuse and neglect.',
    teach: 'Every child has the right to be safe and cared for. Neglect is when a child does not get what he or she needs: enough food, clean clothes, a safe place to sleep, medical care, supervision and schooling. Abuse is when someone hurts a child’s body or feelings on purpose, or gives a child an unsafe touch; it can happen once or many times. A child is never to blame. Any secret about being hurt must be told: tell a trusted adult, and keep telling until someone helps.',
    note: 'Texas law (Family Code 261.101) requires a teacher who suspects abuse or neglect to report it within 48 hours: follow your school’s procedure and do not question the child further. The page shows no hurt child and asks no child to describe home. Wants that are missed (toys, games, a phone) are not neglect; keep that distinction calm. A family going through hard times (little money, moving) is not the same as neglect.',
    learn: { title: 'Every child deserves care', lines: ['Every child needs enough food, clean clothes, a safe place to sleep, medical care, school, and a grown-up who watches over them. When these needs are not met, it is called neglect.', 'Abuse is when someone hurts a child’s body or feelings on purpose, or gives a child an unsafe touch. It is never the child’s fault. Tell a trusted adult, and keep telling until someone helps.', 'A surprise is fun and is told soon. A secret about being hurt or touched must be told.'] },
    sort: { cols: ['a need', 'a want'], lead: 'Is it something every child needs, or something nice to want? Circle one.', cards: [
      ['enough food to eat each day', 0], ['a safe place to sleep', 0], ['a doctor when you are sick', 0], ['clean clothes that fit', 0], ['a grown-up who watches over you', 0], ['going to school', 0],
      ['the newest video game', 1], ['a phone of your own', 1], ['a pool in the backyard', 1], ['name-brand sneakers', 1], ['a trip to a theme park', 1],
    ] },
    choose: { items: [
      { s: 'Someone hurts a child and says, “Keep it a secret.”', q: 'What should the child do?', right: 'Tell a trusted adult, even though it is a secret.', wrong: ['Keep the secret.', 'Wait quietly until it stops by itself one day.'] },
      { s: 'Whose fault is it when an adult hurts a child?', q: 'Check the best answer.', right: 'Never the child’s.', wrong: ['The child’s, for being bad.', 'Nobody’s.'] },
      { s: 'A child tells a teacher, but nothing changes.', q: 'What should the child do?', right: 'Keep telling other trusted adults until someone helps.', wrong: ['Give up and stop telling, because no one will listen anyway.', 'Promise never to tell again.'] },
      { s: 'A friend says, “I didn’t get the toy I wanted, so I’m neglected.”', q: 'Is that neglect?', right: 'No. A toy is a want, not a need.', wrong: ['Yes, every want a child has must be met.'] },
      { s: 'A friend tells you an adult hurts her at home.', q: 'What should you do?', right: 'Tell a trusted adult, like your teacher.', wrong: ['Keep it a secret, because she asked you to.', 'Tell everyone in class.'] },
    ] },
    write: { frames: [{ prompt: 'Name three trusted adults you could tell if you or a friend were not safe.', accept: 'any three trusted adults' }, { prompt: 'What is the difference between a surprise and an unsafe secret?', accept: 'a surprise is fun and is told soon; a secret about being hurt or touched must be told' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:2', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G3-882 online safety (HE.3.12.A, C, D) */
  'G3-882': {
    lines: 'HE.3.12.A: identify safe and unsafe interactions in digital and online environments. HE.3.12.C: explain how to communicate safely online, including not sharing personal information. HE.3.12.D: identify and explain the consequences of cyberbullying and inappropriate digital and online use.',
    teach: 'Safe online: talk only with people you know in real life, with a trusted adult’s permission; keep personal information private (full name, address, school, phone number, passwords, photos, where you are); be kind; tell a trusted adult about anything that makes you uncomfortable. Unsafe: strangers who ask for private information or photos, want to meet, offer gifts or ask for secrets. Cyberbullying and inappropriate use have consequences: hurt feelings, lost friends, losing device time, school discipline, and posts that stay online forever.',
    learn: { title: 'Safe online', lines: ['Keep personal information private: your full name, address, school, phone number, passwords, photos and where you are.', 'Be kind online. Posts can stay forever. Tell a trusted adult about anything that makes you uncomfortable.'], pic: 'classroom/tablet' },
    sort: { cols: ['okay to share', 'keep private'], lead: 'Is it okay to share with someone online you have never met? Circle one.', cards: [
      ['your favorite color', 0], ['the name of your favorite book', 0], ['that you like soccer', 0], ['your favorite animal', 0],
      ['your home address', 1], ['your password', 1], ['the name of your school', 1], ['a photo of yourself', 1], ['your phone number', 1], ['where you are right now', 1],
    ] },
    choose: { items: [
      { s: 'A player you do not know says, “Send me a picture of you.”', q: 'What should you do?', right: 'Do not send it. Tell a trusted adult.', wrong: ['Send one without your face.', 'Send it, but only if they send one of themselves first.'] },
      { s: 'Kids in a group chat post a mean photo of a classmate.', q: 'What is a consequence?', right: 'The classmate is hurt, and the posters can be disciplined.', wrong: ['Nothing happens online.', 'Everyone in the chat gets a reward for being funny.'] },
      { s: 'Your friend posts something mean, then deletes it.', q: 'Why can it still cause harm?', right: 'Someone may have saved or shared it.', wrong: ['Deleted posts never existed.', 'It cannot hurt anyone once it is gone from the screen.'] },
      { s: 'Someone online asks, “Which school do you go to?”', q: 'What should you do?', right: 'Do not answer. Tell a trusted adult.', wrong: ['Tell them the school name.', 'Give a hint about it.'] },
      { s: 'Which is a safe online interaction?', q: 'Check the best answer.', right: 'a video call with your aunt while your dad is nearby', wrong: ['chatting with a stranger who asks you to keep secrets', 'meeting a game friend at the mall alone'] },
    ] },
    write: { frames: [{ prompt: 'Write three rules for staying safe online.', accept: 'any three true rules for staying safe online' }, { prompt: 'Write what you would do if someone was cyberbullying a classmate.', accept: 'do not join in or reply, show a trusted adult, be kind to the classmate' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G3-883 nutrients and fats (HE.3.6.A, 3.6.D) */
  'G3-883': {
    lines: 'HE.3.6.A: explain the functions of nutrients such as carbohydrates, proteins, fats, vitamins, minerals, and water. HE.3.6.D: identify the difference between saturated and unsaturated fats.',
    teach: 'Nutrients and their jobs: carbohydrates give energy; proteins build and repair muscles and other tissue; fats store energy and help the body use some vitamins; vitamins and minerals keep body parts working (vitamin C heals, calcium builds bones); water carries nutrients and cools the body. Saturated fats are mostly solid at room temperature and come mostly from animals (butter, bacon, cheese, fatty meat); eat less of them. Unsaturated fats are mostly liquid at room temperature and come mostly from plants and fish (olive oil, avocados, nuts, salmon); they are the healthier choice.',
    learn: { title: 'Nutrients and fats', lines: ['Carbohydrates give energy. Proteins build muscles. Fats store energy. Vitamins and minerals keep body parts working. Water carries nutrients and cools you.', 'Saturated fats are mostly solid and come mostly from animals, like butter. Unsaturated fats are mostly liquid and come from plants and fish, like olive oil. Unsaturated fats are the healthier choice.'], pic: 'fruits/avocado' },
    match: { lead: 'What is the job of each nutrient? Circle one.', items: [
      ['The job of carbohydrates is …', 'to give the body energy', null, ['to store energy for later']],
      ['The job of proteins is …', 'to build and repair muscles'],
      ['The job of fats is …', 'to store energy for later', null, ['to give the body energy']],
      ['The job of water is …', 'to carry nutrients and cool the body'],
      ['The job of calcium (a mineral) is …', 'to build strong bones and teeth'],
      ['The job of vitamin C is …', 'to help cuts heal'],
    ] },
    sort: { cols: ['saturated fat', 'unsaturated fat'], lead: 'Circle “saturated fat” or “unsaturated fat” for each food.', cards: [
      ['butter', 0, 'At the Supermarket/butter'], ['bacon', 0, 'breakfast/bacon'], ['cheese', 0, 'At the Supermarket/cheese'], ['ice cream', 0, 'desserts and sweets/ice_cream'],
      ['an avocado', 1, 'fruits/avocado'], ['olive oil', 1, 'At the Supermarket/oil'], ['a fish', 1, 'At the Supermarket/fish'], ['peanut butter', 1, 'At the Supermarket/peanut_butter'],
    ] },
    write: { frames: [{ prompt: 'Write a healthier swap: use … (unsaturated) instead of … (saturated).', accept: 'any swap from a saturated to an unsaturated fat (olive oil instead of butter …)' }, { prompt: 'How can you tell saturated fat from unsaturated fat? Give one example of each.', accept: 'saturated fat is mostly solid and from animals (butter); unsaturated fat is mostly liquid and from plants and fish (olive oil)' }] },
    plan: { 1: ['learn', 'match:4'], 2: ['learn', 'match:2', 'sort:2'], 3: ['match:2', 'sort:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G3-884 food labels: sugars and allergens (HE.3.6.C, 3.8.A) */
  'G3-884': {
    lines: 'HE.3.6.C: use food labels to identify the amount of added sugars in foods and drinks. HE.3.8.A: use food labels to identify common food allergens.',
    teach: 'On the Nutrition Facts label, “Total Sugars” shows all the sugar; the line “Includes __g Added Sugars” shows the sugar added when the food was made (0g means none was added). Allergens: read the ingredients and the “Contains” line under them, which names any of the nine major allergens (milk, eggs, fish, shellfish, tree nuts, peanuts, wheat, soy, sesame). Always read the label, every time.',
    learn: { title: 'Reading a food label', lines: ['Find “Total Sugars.” Under it, “Includes __g Added Sugars” tells the sugar added when the food was made. 0g means no added sugar.', 'Read the ingredients and the “Contains” line. It names any of the nine major allergens: milk, eggs, fish, shellfish, tree nuts, peanuts, wheat, soy and sesame.'] },
    label: { allergens: NINE, products: [
      { name: 'Chocolate Milk', serving: '1 cup', total: 24, added: 12, ingredients: 'milk, sugar, cocoa, salt', contains: ['milk'] },
      { name: 'Plain Yogurt', serving: '1 cup', total: 12, added: 0, ingredients: 'cultured milk', contains: ['milk'] },
      { name: 'Peanut Butter Crackers', serving: '6 crackers', total: 4, added: 3, ingredients: 'wheat flour, peanut butter (peanuts, salt), sugar, soy lecithin', contains: ['wheat', 'peanuts', 'soy'], avoid: ['tree nuts'] },
      { name: 'Oatmeal Cookies', serving: '2 cookies', total: 11, added: 9, ingredients: 'oats, wheat flour, brown sugar, butter (milk), eggs', contains: ['wheat', 'milk', 'eggs'] },
      { name: 'Fish Sticks', serving: '4 sticks', total: 1, added: 1, ingredients: 'pollock (fish), wheat flour, vegetable oil, sugar, salt', contains: ['fish', 'wheat'] },
      { name: 'Almond Granola Bar', serving: '1 bar', total: 8, added: 7, ingredients: 'oats, almonds, honey, sugar, sesame seeds', contains: ['tree nuts', 'sesame'], avoid: ['peanuts'] },
      { name: 'Roasted Peanuts', serving: '1/4 cup', total: 1, added: 0, ingredients: 'peanuts, salt', contains: ['peanuts'] },
      { name: 'Shrimp Fried Rice', serving: '1 cup', total: 3, added: 2, ingredients: 'rice, shrimp, eggs, soy sauce (soybeans, wheat), sugar', contains: ['shellfish', 'eggs', 'soy', 'wheat'], avoid: ['fish'] },
      { name: 'Whole-Wheat Bread', serving: '1 slice', total: 2, added: 2, ingredients: 'whole-wheat flour, water, honey, yeast, salt', contains: ['wheat'] },
      { name: 'Cheese Crackers', serving: '27 crackers', total: 0, added: 0, ingredients: 'wheat flour, cheese (milk), vegetable oil, salt', contains: ['wheat', 'milk'] },
      { name: 'Scrambled Egg Wrap', serving: '1 wrap', total: 2, added: 0, ingredients: 'wheat tortilla, eggs, cheddar cheese (milk), salt', contains: ['wheat', 'eggs', 'milk'] },
      { name: 'Sesame Pretzels', serving: '10 pretzels', total: 1, added: 0, ingredients: 'wheat flour, sesame seeds, salt, yeast', contains: ['wheat', 'sesame'] },
    ] },
    choose: { items: [
      { s: 'A label says “Total Sugars 15g, Includes 0g Added Sugars.”', q: 'What does it tell you?', right: 'No sugar was added when it was made.', wrong: ['The food has no sugar at all.', 'The food has 15g of added sugar.'] },
      { s: 'Your friend is allergic to sesame.', q: 'Where on the package should you look?', right: 'the ingredients and the “Contains” line', wrong: ['the picture on the front', 'the price sticker'] },
      { s: 'Drink A has 0g added sugars. Drink B has 25g added sugars.', q: 'Which is the healthier choice?', right: 'Drink A', wrong: ['Drink B'] },
      { s: 'You bought the same snack last week and it was safe for your friend.', q: 'What should you do this time?', right: 'Read the label again, every time.', wrong: ['Skip the label, since it was safe before.'] },
    ] },
    write: { frames: [{ prompt: 'Look at a snack label at home. Write its added sugars and any allergens it contains.', accept: 'a correct reading of a real label' }, { prompt: 'Explain how to find the added sugars on a food label.', accept: 'find Total Sugars; the line under it, “Includes __g Added Sugars,” tells the sugar added' }] },
    plan: { 1: ['learn', 'label:1'], 2: ['learn', 'label:2'], 3: ['label:1', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G3-885 body systems and refusal skills (HE.3.8.B) */
  'G3-885': {
    sensitive: true,
    lines: 'HE.3.8.B: explain how alcohol, tobacco, and other drugs affect the body systems and how to use refusal skills.',
    teach: 'Effects on body systems: tobacco and vaping (respiratory system: lungs damaged, coughing, shortness of breath; circulatory system: fast heartbeat, heart disease), alcohol (nervous system: slow thinking, poor balance and judgment; digestive system: liver damage), other drugs and inhalants (nervous system: brain damage, confusion). Refusal skills: say no clearly, give a reason, suggest something else, walk away, and tell a trusted adult. Practice in pairs.',
    note: 'No picture of a drug, a cigarette or alcohol is shown. Practice the refusal lines aloud in pairs.',
    learn: { title: 'Body systems and saying no', lines: ['Tobacco and vapes harm the lungs and the heart. Alcohol slows the brain and harms the liver. Inhalants and other drugs can damage the brain.', 'Refusal skills: say no clearly, give a reason, suggest something else, walk away, and tell a trusted adult.'] },
    match: { lead: 'Which body system does this sentence tell about? Circle one.', items: [
      ['Smoking cigarettes damages the lungs.', 'the respiratory system'],
      ['Vaping makes the heart beat fast.', 'the circulatory system', null, ['the respiratory system', 'the nervous system']],
      ['Alcohol slows thinking and balance.', 'the nervous system'],
      ['Drinking alcohol for years damages the liver.', 'the digestive system', null, ['the nervous system']],
      ['Sniffing inhalants damages the brain.', 'the nervous system'],
      ['Tobacco causes shortness of breath.', 'the respiratory system'],
    ], extra: ['the skeletal system'] },
    order: { lists: [
      { head: 'How do you say no?', steps: ['Say no clearly: “No, thanks.”', 'Give a reason: “It hurts my lungs.”', 'Suggest something else: “Let’s play ball.”', 'Walk away and tell a trusted adult.'] },
    ] },
    choose: { items: [
      { s: 'An older kid offers you a cigarette.', q: 'Which answer uses refusal skills?', right: '“No. Smoking hurts my lungs. Let’s play ball.”', wrong: ['“Maybe later.”', '“I guess one is okay.”'] },
      { s: 'A friend says, “Just try a sip of beer.”', q: 'Which is the best reason to give?', right: '“Alcohol slows down my brain.”', wrong: ['“I’m not thirsty right now.”', '“I’ll try it next time we are at your house.”'] },
      { s: 'You said no, and the person keeps pushing.', q: 'What is the next step?', right: 'Walk away and tell a trusted adult.', wrong: ['Say yes to end it.', 'Stay and argue with them until they give up.'] },
    ] },
    write: { frames: [{ prompt: 'Write a refusal to a friend who offers you a vape. Use all the steps.', accept: 'all refusal steps in any wording' }, { prompt: 'How does tobacco affect the respiratory system?', accept: 'it damages the lungs and causes coughing and shortness of breath' }] },
    plan: { 1: ['learn', 'match:4'], 2: ['learn', 'match:2', 'order'], 3: ['match:2', 'order', 'write'] },
  },
};
