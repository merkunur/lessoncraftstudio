#!/usr/bin/env node
/**
 * English Texas batch TX1 (2026-12-15): the teaching points of the 55 new Texas health page types K-800 to K-808,
 * G1-830 to G1-841, G2-800 to G2-817 and G3-870 to G3-885 (lcs-stage-d/stage-f/curr-en/tx-c2: LINES-TX1.md, 84 open
 * Texas Health Education TEKS lines of 2022; the pages are Level Set yce, noindex). One point per new type, except
 * where an existing point teaches the same skill:
 *   G3-882 → 3:media-safety (what one may not give away on the internet and what to do when something online feels
 *            wrong: the same skill; the point already carries its Texas rows HE.3.12.A and HE.3.12.C and gains
 *            HE.3.12.D, and its first US row, since an English lesson now teaches it)
 *
 *   Every point carries the national NHES code that fits it honestly (its row is authored into
 *   curricula/en/crosswalk-overrides.json) and a `teaches` row to its TEKS line(s) in
 *   curricula/en-tx/crosswalk-authored.json (G2-806 covers HE.2.16.A too). Every other curriculum is marked "not yet
 *   read" for the new points (English-only pages). The teaching order of health (order.json) gets each new point right
 *   after the point it builds on; health had no authored order before, so the existing points keep the mechanical
 *   order they had (points.json `order`).
 *
 *   node scripts/units/year/add-points-tx1.en.js        (refuses to run twice)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const file = (f) => path.join(REPO, f);
const read = (f) => fs.readFileSync(file(f), 'utf8');
const jsonLike = (raw, obj) => {   // keeps the file's indent and line ends
  const indent = (/^\{\r?\n(\s+)"/.exec(raw) || [, ' '])[1];
  let out = JSON.stringify(obj, null, indent); if (raw.includes('\r\n')) out = out.replace(/\n/g, '\r\n');
  return out + (/\r?\n$/.test(raw) ? (raw.includes('\r\n') ? '\r\n' : '\n') : '');
};
const REVIEW = 'curr-en TX1 2026-12-15';
const HE = 'Health';
const TYPES = require('C:/Users/rkgen/lcs-stage-d/stage-f/curr-en/tx-c2/tx1/work/types-table.js');
const linesOf = (t) => TYPES.find((x) => x.id === t).line.split(/,\s*/);
// P(point, type, NHES codes, skill, why, after): `after` = the point it builds on in the teaching order of health
const P = (tp, type, codes, skill, why, after) => ({ tp, grade: tp.split(':')[0], type, codes, skill, why, after });
const POINTS = [
  // ---------------------------------------------------------------- Kindergarten
  P('K:bug-bites-and-head-lice', 'K-800', ['NHES.1.2.3'], 'Keep away from head lice and biting bugs (do not share combs, brushes or hats) and know what to do about a bite: tell a grown-up, do not scratch, wash it',
    'Choosing what not to share (a hat, a comb), judging good and bad ideas about a bite (tell a grown-up; never pull off a tick by yourself) and ordering the care steps identifies head lice and biting insects and their proper removal and care (TEKS HE.K.2.D; NHES 1.2.3, preventing risks for illness).', 'K:hygiene-habits'),
  P('K:water-and-just-right-portions', 'K-801', ['NHES.7.2.1'], 'Know that the body is mostly water and drink water every day, and choose a just-right, child-size portion of a food',
    'Finding water as what the body is mostly made of and the best drink after play, and circling the just-right portion of cookies or candy explains why we drink water daily and identifies healthy portion sizes (TEKS HE.K.6.A and HE.K.6.B; NHES 7.2.1).', 'K:healthy-food'),
  P('K:food-allergies-keep-friends-safe', 'K-802', ['NHES.7.2.2'], 'Keep a friend with a food allergy safe: never share or trade food, wash hands after eating, and include the friend in play',
    'Circling the food a friend with an allergy must not eat and judging sharing, trading, hand washing and playing together describes basic food allergy safety and respect for friends with allergies (TEKS HE.K.7.A; NHES 7.2.2).', 'K:water-and-just-right-portions'),
  P('K:safety-gear', 'K-803', ['NHES.1.2.3'], 'Match the safety gear to the ride (a seat belt and a booster or car seat in the car, a helmet on a bike, a scooter or a skateboard) and use it every time',
    'Choosing the helmet for the bike and the booster seat and belt for the car, judging good and bad ideas and ordering the steps of buckling up identifies the purpose and the proper use of protective equipment (TEKS HE.K.8.B; NHES 1.2.3).', 'K:road-safety'),
  P('K:safe-places-to-play', 'K-804', ['NHES.1.2.3'], 'Tell a safe place to play (a grown-up nearby, no cars, fire or deep water) from an unsafe one, and ask a grown-up before playing somewhere new',
    'Circling the playground, the park and the fenced yard as safe places and the street, the pool without a grown-up and the construction site as unsafe names safe play environments (TEKS HE.K.10.A; NHES 1.2.3).', 'K:safety-gear'),
  P('K:my-home-address', 'K-805', ['NHES.3.2.2'], 'Say one\'s home address (number, street, town, state) by heart, as part of a safety card, and know whom to tell it to when lost',
    'Naming the parts of an address, choosing the police officer or the store worker at the counter to tell it to, and filling in a safety card with a grown-up recalls the home address as part of a personal safety plan (TEKS HE.K.10.C; NHES 3.2.2).', 'K:what-makes-a-grown-up-trusted'),
  P('K:keep-away-from-harmful-things', 'K-806', ['NHES.1.2.3'], 'Know that smoke, vapes, alcohol and medicine not given by a trusted grown-up harm the body; do not touch pills or a vape, walk away and tell a grown-up',
    'Judging what keeps the body safe (medicine only from a trusted grown-up, walking away from smoke) and what harms it (cigarette smoke, a vape, alcohol, pills found on the floor) discusses the harmful effects of alcohol, tobacco and drugs on physical health (TEKS HE.K.13.B; NHES 1.2.3).', 'K:my-home-address'),
  P('K:making-a-new-friend', 'K-807', ['NHES.4.2.1'], 'Make a new friend in steps: smile and say hi, tell one\'s name, ask the other child\'s name, then ask "Do you want to play with me?"',
    'Putting the steps of meeting a new child in order (say hi, tell your name, ask the other name, ask to play) and judging friendly and unfriendly ways demonstrates skills for making new acquaintances (TEKS HE.K.3.D; NHES 4.2.1, expressing wants).', 'K:kind-words'),
  P('K:bullying-say-stop-help-tell', 'K-808', ['NHES.4.2.3'], 'Tell bullying (being mean again and again on purpose) from an accident; if it happens, say "Stop!", walk away and tell; if you see it, do not join in, be a friend and tell a grown-up',
    'Judging which acts help and which hurt, ordering the steps "say Stop, walk away, tell a trusted grown-up" and choosing what a bystander does identifies bullying, the bystander\'s role, ways to discourage it and telling a parent or trusted adult (TEKS HE.K.12.A, HE.K.12.B and HE.K.12.C; NHES 4.2.3).', 'K:space-bubble'),
  // ---------------------------------------------------------------- Grade 1
  P('1:where-biting-bugs-are', 'G1-830', ['NHES.1.2.3'], 'Tell where ticks (tall grass, woods), mosquitoes (still water) and head lice (hair, shared hats) are found and how to avoid them',
    'Sorting cards by bug (tick, mosquito, louse) and choosing what to do (stay on the trail, wear long sleeves, keep your own hat and comb) describes where head lice and biting insects are encountered and how to avoid them (TEKS HE.1.2.D; NHES 1.2.3).', '1:healthy-habits'),
  P('1:vitamins-and-minerals', 'G1-831', ['NHES.1.2.4'], 'Tell the food group of a food and what fruits, vegetables, protein foods and dairy give the body (vitamin C, vitamin A, calcium, protein)',
    'Circling the food group of each food and what it gives the body (an orange vitamin C, milk calcium for bones) explains that fruits, proteins, vegetables and dairy provide vitamins and minerals (TEKS HE.1.6.A; NHES 1.2.4).', '1:myplate-groups'),
  P('1:portion-size', 'G1-832', ['NHES.7.2.1'], 'Check a portion by comparing it with a thing one knows (a cup of cereal is about a baseball) and tell a just-right portion from too much',
    'Matching each portion with the thing it is about the size of and sorting just right and too much identifies recommended portion sizes by comparing them with familiar objects (TEKS HE.1.6.B; NHES 7.2.1).', '1:vitamins-and-minerals'),
  P('1:find-the-added-sugar', 'G1-833', ['NHES.5.2.4'], 'Tell foods and drinks with added sugar from those without, and find the added sugar in an ingredient list (sugar, syrup, honey, sweetener)',
    'Sorting soda, candy and cookies from fruit, plain milk and water, and finding sugar, syrup or honey in an ingredient list identifies foods with added sugar (TEKS HE.1.6.D; NHES 5.2.4).', '1:portion-size'),
  P('1:common-food-allergies', 'G1-834', ['NHES.7.2.2'], 'Name the common food allergies (milk, eggs, peanuts, tree nuts, soy, wheat, fish, shellfish, sesame) and respect a friend with one: never share food, wash hands, include the friend',
    'Circling the common food allergies, finding the snack that is not safe for a friend and sorting what is safe and kind identifies common food allergies and respect for others who have them (TEKS HE.1.8.A; NHES 7.2.2).', '1:find-the-added-sugar'),
  P('1:big-feelings-and-stress', 'G1-835', ['NHES.7.2.2'], 'Stop, breathe and count before acting on a big feeling; tell good stress (exciting) from hard stress (heavy) and its signs, and tell a grown-up',
    'Sorting good and hard stress, spotting the signs of hard stress (a tummy ache, bad sleep, crying a lot) and choosing stop, breathe, count, then think, manages big feelings, tells stress from its signs and how to cope (TEKS HE.1.3.B, HE.1.5.B and HE.1.5.C; NHES 7.2.2).', '1:help-a-friend'),
  P('1:make-friends-solve-conflicts', 'G1-836', ['NHES.4.2.5'], 'Make and keep a friend (say hi, ask to play, share, take turns, listen) and solve a disagreement in a fair way: share, take turns, talk it out or get help',
    'Sorting what helps and what hurts a friendship and choosing a fair way to solve each disagreement demonstrates making and keeping friends and resolving conflicts (TEKS HE.1.3.E and HE.1.3.H; NHES 4.2.5).', '1:big-feelings-and-stress'),
  P('1:different-ways-to-learn', 'G1-837', ['NHES.4.2.5'], 'Treat classmates who learn in different ways with respect (more time, a hearing aid, a wheelchair, learning English): be patient and helpful, never laugh',
    'Sorting helpful and hurtful ways to treat a classmate who needs more time, uses a hearing aid or is learning English describes helpful ways to treat people with different learning needs (TEKS HE.1.5.A; NHES 4.2.5).', '1:make-friends-solve-conflicts'),
  P('1:teasing-or-bullying', 'G1-838', ['NHES.4.2.3'], 'Tell playing and joking from teasing and bullying (mean on purpose, again and again), know how bullying harms, and tell a trusted adult',
    'Sorting playing, teasing and bullying, choosing what to do and telling a trusted adult identifies bullying, its harm to the one who is bullied and to the one who bullies, and the right to tell (TEKS HE.1.13.A, HE.1.13.B and HE.1.13.C; NHES 4.2.3).', '1:different-ways-to-learn'),
  P('1:grown-ups-phone-number', 'G1-839', ['NHES.3.2.2'], 'Know a grown-up\'s phone number (ten digits in three groups) by heart, give it only to safe helpers, and keep it on a safety card',
    'Finding the phone number among other numbers, choosing whom it is okay to give it to (a police officer, the teacher, a store worker) and filling in the card with a grown-up recalls a parent\'s or caregiver\'s phone number for a safety plan (TEKS HE.1.10.C; NHES 3.2.2).', '1:fire-safety-911'),
  P('1:safe-or-unsafe-stay-away', 'G1-840', ['NHES.1.2.3'], 'Tell safe places (caring grown-ups, rules) from unsafe ones, stay away from unsafe places, and if one sees a weapon: stop, do not touch, leave, tell',
    'Sorting safe and unsafe places, ordering "stop, do not touch, leave, tell a trusted adult" for a weapon and choosing to stay away and tell identifies unsafe places and situations and how to stay away and tell (TEKS HE.1.11.A and HE.1.11.B; NHES 1.2.3).', '1:say-no-go-tell'),
  P('1:medicine-safety', 'G1-841', ['NHES.1.2.3'], 'Tell over-the-counter from prescription medicine, take medicine only from a trusted adult, and stay away from alcohol, tobacco, vapes, glue and cleaners',
    'Sorting over-the-counter and prescription medicines and judging safe and unsafe acts (medicine from a trusted adult; tasting a cleaner, sniffing glue) identifies medicine safety and the harm of alcohol, tobacco and other harmful substances (TEKS HE.1.14.A and HE.1.14.B; NHES 1.2.3).', '1:ask-a-grown-up'),
  // ---------------------------------------------------------------- Grade 2
  P('2:germs-and-vaccines', 'G2-800', ['NHES.1.2.3'], 'Tell how germs spread (coughs, sneezes, dirty hands, shared cups) and how to stop them (washing hands, covering a cough, staying home), and that vaccines teach the body to fight some germs',
    'Sorting what spreads germs and what stops them and choosing the best answer about washing, coughing into the elbow, staying home and vaccines explains how germs spread and how vaccines help prevent illness (TEKS HE.2.2.D; NHES 1.2.3).', '2:healthy-habits-why'),
  P('2:asthma-diabetes-epilepsy', 'G2-801', ['NHES.1.2.7'], 'Know the signs of asthma (wheezing), diabetes (very thirsty, very tired) and epilepsy (a seizure), that one cannot catch them, and to get an adult',
    'Sorting signs by illness (wheezing, being very thirsty, staring and not answering) and choosing to get an adult names the signs of asthma, diabetes and epilepsy and what to do (TEKS HE.2.2.E; NHES 1.2.7).', '2:germs-and-vaccines'),
  P('2:signs-after-a-bite', 'G2-802', ['NHES.1.2.7'], 'Tell a normal itchy bite from the warning signs after a tick or mosquito bite (a bull\'s-eye rash, a fever, a headache, aches, tiredness) and tell an adult',
    'Sorting warning signs from a normal bite and choosing to tell an adult and see a doctor identifies the signs of illness that a tick or mosquito bite can cause (TEKS HE.2.2.F; NHES 1.2.7).', '2:sun-heat-cold'),
  P('2:nutrients-and-healthier-choices', 'G2-803', ['NHES.5.2.4'], 'Tell what nutrients food gives (carbohydrates energy, protein muscles, fats stored energy, vitamins, minerals, water) and choose the healthier food in each food group',
    'Circling the nutrient each food gives most and the healthier choice in each food group (whole grains, fresh fruit, baked instead of fried) identifies nutrients in the food groups and healthier choices (TEKS HE.2.6.A and HE.2.6.C; NHES 5.2.4).', '2:asthma-diabetes-epilepsy'),
  P('2:portions-of-each-food-group', 'G2-804', ['NHES.7.2.1'], 'Check the portion of each food group with things one knows (pasta like a baseball, chicken like a deck of cards, cheese like four dice) and fill half the plate with fruits and vegetables',
    'Matching each portion to the object it is about the size of and checking the answers about a healthy plate identifies portions of each food group (TEKS HE.2.6.B; NHES 7.2.1).', '2:nutrients-and-healthier-choices'),
  P('2:food-allergy-reaction-signs', 'G2-805', ['NHES.3.2.2'], 'Know the signs of a food allergy reaction (an itchy mouth, hives, swollen lips, trouble breathing) and tell an adult right away',
    'Sorting allergy signs from other feelings and choosing to tell an adult right away, while a grown-up gives epinephrine and calls 911 in a bad reaction, identifies the signs of a food allergy reaction and how to get help (TEKS HE.2.8.A; NHES 3.2.2).', '2:portions-of-each-food-group'),
  P('2:medicines-and-saying-no', 'G2-806', ['NHES.4.2.3'], 'Tell prescription from over-the-counter medicine, know that alcohol, tobacco, vapes, fumes and cleaners harm the body, and say no, walk away and tell when a friend asks you to try one',
    'Sorting prescription and over-the-counter medicines and choosing what to do when a friend offers a vape or a cleaner to sniff identifies the use of medicines, the harm of harmful substances and unsafe requests by friends (TEKS HE.2.14.A, HE.2.14.B and HE.2.16.A; NHES 4.2.3).', '2:stop-think-choose'),
  P('2:positive-and-negative-stressors', 'G2-807', ['NHES.2.2.2'], 'Tell a positive stressor (a new sport, a class play) from a negative one (a sick family member, being teased), how each feels, and talk to a trusted adult',
    'Sorting positive and negative stressors and choosing the best answer about how each makes a child feel and whom to talk to identifies positive and negative stressors (TEKS HE.2.5.B; NHES 2.2.2).', '2:food-allergy-reaction-signs'),
  P('2:thoughts-feelings-i-message', 'G2-808', ['NHES.4.2.1'], 'Tell how a thought changes a feeling ("I can try again" brings hope) and say what one feels and needs calmly in an I-message',
    'Matching thoughts to the feelings they bring, choosing the healthy way to say a feeling and writing "I feel ... when ... I need ..." explains how thoughts affect feelings and expresses needs in a healthy way (TEKS HE.2.3.A and HE.2.3.C; NHES 4.2.1).', '2:health-poster'),
  P('2:reading-feelings-clues', 'G2-809', ['NHES.4.2.2'], 'Read how someone feels from the face, the body, the words and the voice, and choose a kind thing to do',
    'Reading the clues (crossed arms and a frown, wide eyes and a shaking voice), circling the feeling and choosing what to do identifies the feelings of others from verbal and nonverbal cues (TEKS HE.2.3.G; NHES 4.2.2).', '2:thoughts-feelings-i-message'),
  P('2:good-friends-fix-a-friendship', 'G2-810', ['NHES.4.2.5'], 'Tell what makes a good friend (kind, honest, fair, a good listener, trustworthy) and keep or fix a friendship: calm down, talk and listen, say sorry, plan together',
    'Sorting good-friend and not-good-friend acts, numbering the steps of fixing a friendship and choosing the best answer identifies the qualities of a friend and ways to keep and repair a friendship (TEKS HE.2.3.E and HE.2.3.H; NHES 4.2.5).', '2:reading-feelings-clues'),
  P('2:respectful-words-kindness', 'G2-811', ['NHES.4.2.5'], 'Use respectful words (please, thank you, excuse me, a calm voice) and be kind to others and to oneself',
    'Choosing the respectful way to say something and sorting acts of kindness to others and to oneself demonstrates respectful communication and kindness (TEKS HE.2.3.F and HE.2.4.A; NHES 4.2.5).', '2:good-friends-fix-a-friendship'),
  P('2:learning-strategies', 'G2-812', ['NHES.8.2.1'], 'Choose a strategy that helps oneself or a classmate learn (ask for help, one small step at a time, a checklist, a reading buddy, patience)',
    'Reading each problem of a classmate who needs more time, a quiet spot or help with English and checking the strategy that helps identifies strategies for different learning needs (TEKS HE.2.5.A; NHES 8.2.1, making requests).', '2:respectful-words-kindness'),
  P('2:strangers-and-unsafe-situations', 'G2-813', ['NHES.4.2.3'], 'Never go anywhere with a stranger or take a gift without asking; if a stranger asks: say no, get away, tell a trusted adult; if lost, ask a police officer or a store worker',
    'Sorting safe and unsafe situations with strangers and choosing what to do (say no, get away, tell; ask a store worker at the counter when lost) identifies unsafe situations and how to respond (TEKS HE.2.11.A; NHES 4.2.3).', '2:my-two-trusted-adults'),
  P('2:weapons-dont-touch-leave-tell', 'G2-814', ['NHES.1.2.3'], 'If one sees a gun or a knife no adult is watching: stop, do not touch it, leave the area, tell a trusted adult right away',
    'Numbering the steps "Stop, do not touch, leave, tell a trusted adult", sorting safe and unsafe choices and choosing the best answer identifies what to do on finding a weapon (TEKS HE.2.11.B and HE.2.11.C; NHES 1.2.3).', '2:online-safety-requests'),
  P('2:my-two-trusted-adults', 'G2-815', ['NHES.3.2.2'], 'Name two trusted adults outside one\'s family (a teacher, the school counselor, a coach, a neighbor the family knows), know their numbers, and call 911 only in an emergency',
    'Sorting who can be a trusted adult and when to call 911, and filling in a safety plan with a grown-up identifies two trusted adults as part of a personal safety plan (TEKS HE.2.11.D; NHES 3.2.2).', '2:learning-strategies'),
  P('2:online-safety-requests', 'G2-816', ['NHES.4.2.3'], 'Tell a safe online request from an unsafe one (address, school, password, photo, meeting, a secret), do not answer, show a trusted adult, and ask before downloading, buying or chatting',
    'Sorting safe and unsafe online requests and choosing what to do (do not answer, show a trusted adult) identifies unsafe online requests, asking an adult first and the harm of cyberbullying (TEKS HE.2.12.A, HE.2.12.B and HE.2.12.C; NHES 4.2.3).', '2:strangers-and-unsafe-situations'),
  P('2:reporting-or-tattling', 'G2-817', ['NHES.3.2.2'], 'Tell reporting (to keep someone safe) from tattling (to get someone in trouble over something small), know how bullying harms, and report bullying',
    'Sorting reporting and tattling and choosing the best answer when a child is hurt or bullied identifies the harm of bullying and the difference between reporting and tattling (TEKS HE.2.13.A and HE.2.13.B; NHES 3.2.2).', '2:weapons-dont-touch-leave-tell'),
  // ---------------------------------------------------------------- Grade 3
  P('3:where-to-get-health-information', 'G3-870', ['NHES.3.5.2'], 'Tell reliable sources of health information (a parent or guardian, a doctor, the school nurse, a pharmacist) from unreliable ones by asking who says it, whether they know about health, and whether they are selling something',
    'Sorting reliable and unreliable sources and circling the best person to ask about a health question identifies reliable sources of health information (TEKS HE.3.2.B; NHES 3.5.2).', '3:trust-a-health-claim'),
  P('3:diseases-not-caused-by-germs', 'G3-871', ['NHES.1.5.3'], 'Tell diseases caused by germs (a cold, the flu, strep throat), which can spread, from diseases not caused by germs (asthma, allergies, diabetes, heart disease, cancer, epilepsy), which cannot be caught',
    'Sorting diseases caused by germs from those that are not and choosing the best answer about catching them identifies diseases not caused by germs (TEKS HE.3.2.F; NHES 1.5.3).', '3:where-to-get-health-information'),
  P('3:tick-check', 'G3-872', ['NHES.1.5.3'], 'Check for ticks after time outdoors (hair, behind the ears, under the arms, behind the knees, the waist) and get an adult instead of pulling one off',
    'Numbering the steps of a tick check, sorting the places where ticks hide and choosing to get an adult describes how to check for ticks and get help to remove them (TEKS HE.3.2.G; NHES 1.5.3).', '3:diseases-not-caused-by-germs'),
  P('3:your-growing-brain', 'G3-873', ['NHES.7.5.1'], 'Tell what helps the growing brain (sleep, healthy food, water, exercise, practice and learning, a helmet) and what hurts it',
    'Sorting what helps and what hurts the brain and choosing the best answer about practice making connections stronger explains how the brain grows and how to keep it healthy (TEKS HE.3.3.C; NHES 7.5.1).', '3:tick-check'),
  P('3:when-stress-helps', 'G3-874', ['NHES.7.5.1'], 'Tell the good outcomes of a little stress before something important (focus, energy, drive, creativity) and that stress that goes on and on is not healthy',
    'Circling the good outcome of stress in each story and choosing the best answer about long stress identifies the positive outcomes of stress (TEKS HE.3.5.C; NHES 7.5.1).', '3:your-growing-brain'),
  P('3:medicine-use-and-misuse', 'G3-875', ['NHES.1.5.3'], 'Tell proper use of medicine (one\'s own medicine, from a trusted adult, in the label amount) from misuse, and the short- and long-term harm of alcohol, tobacco, vapes, inhalants and cleaners',
    'Sorting proper use and misuse of medicine and circling a harmful effect of each substance explains the proper use of medicine and the harm of misuse and of alcohol, tobacco and other substances (TEKS HE.3.14.A and HE.3.14.B; NHES 1.5.3).', '3:every-child-deserves-care'),
  P('3:friends-pressure-say-no', 'G3-876', ['NHES.2.5.2', 'NHES.4.5.5'], 'Tell a friend\'s positive influence from a negative one ("Everyone does it", "Just once") and refuse: say no, give a reason, suggest something else, walk away, then tell an adult',
    'Sorting positive and negative influences of friends and choosing what to say when pushed toward alcohol or drugs describes how friends influence decisions and demonstrates refusal and reporting (TEKS HE.3.17.A and HE.3.17.B; NHES 2.5.2 and 4.5.5).', '3:body-systems-and-saying-no'),
  P('3:healthy-unhealthy-friendships', 'G3-877', ['NHES.4.5.4'], 'Tell a healthy friendship (respect, honesty, taking turns, support) from an unhealthy one (bossing, put-downs, lies, jealousy, pressure) and talk to a trusted adult',
    'Sorting healthy and unhealthy friendships and choosing the best answer for each problem describes the qualities of healthy and unhealthy friendships (TEKS HE.3.3.E; NHES 4.5.4).', '3:boundaries'),
  P('3:support-and-acceptance', 'G3-878', ['NHES.4.5.3', 'NHES.4.5.7'], 'Support classmates with different learning needs (patience, kind help, extra time, praise for effort) and accept differences in looks, speech, learning, movement, culture and family',
    'Sorting what shows acceptance and checking how to support each classmate describes ways to support peers with different learning needs and to show acceptance of differences (TEKS HE.3.5.B and HE.3.5.E; NHES 4.5.3 and 4.5.7).', '3:healthy-unhealthy-friendships'),
  P('3:safe-places-walk-away-tell', 'G3-879', ['NHES.1.5.3'], 'Tell safe places (caring adults, clear rules, light, a way to get help) from unsafe ones (fighting, threats, weapons, drugs, no adult) and stay with trusted people, walk away and tell',
    'Sorting safe and unsafe places and choosing what to do (walk away from a fight, never touch a weapon, tell whom) identifies safe and unsafe places and situations and how to respond and tell (TEKS HE.3.11.A, HE.3.11.B and HE.3.11.C; NHES 1.5.3).', '3:my-personal-safety-plan'),
  P('3:my-personal-safety-plan', 'G3-880', ['NHES.3.5.1'], 'Make a personal safety plan (full address, a parent\'s or caregiver\'s number, two trusted adults, a meeting place, 911) and share it only with safe helpers',
    'Sorting what belongs in a safety plan and whom it may be shared with, numbering the parts of an address and completing the plan with a parent develops a personal safety plan (TEKS HE.3.11.D; NHES 3.5.1).', '3:support-and-acceptance'),
  P('3:every-child-deserves-care', 'G3-881', ['NHES.4.5.3'], 'Know what every child needs (food, clothes, a safe place to sleep, care, school, a grown-up who watches over them), that neglect and abuse are never the child\'s fault, and to tell a trusted adult and keep telling',
    'Sorting needs and wants, telling a worrying secret from a happy surprise and choosing to tell a trusted adult and keep telling identifies that every child deserves care and how to get help when needs are not met (TEKS HE.3.13.C; NHES 4.5.3).', '3:safe-places-walk-away-tell'),
  P('3:nutrients-and-fats', 'G3-883', ['NHES.5.5.4'], 'Tell the job of each nutrient (carbohydrates, proteins, fats, vitamins, minerals, water) and choose unsaturated fats (olive oil, fish) over saturated ones (butter)',
    'Circling the job of each nutrient, sorting saturated and unsaturated fats and writing a healthier swap explains the functions of nutrients and the difference between saturated and unsaturated fats (TEKS HE.3.6.A and HE.3.6.D; NHES 5.5.4).', '3:myplate-day'),
  P('3:read-the-label', 'G3-884', ['NHES.1.5.5'], 'Read a food label: find the added sugars under Total Sugars and the nine major allergens in the ingredients and the "Contains" line',
    'Reading labels to find the grams of added sugar and the allergens in the "Contains" line, and choosing the best answer, uses the label to identify added sugars and food allergens (TEKS HE.3.6.C and HE.3.8.A; NHES 1.5.5).', '3:nutrients-and-fats'),
  P('3:body-systems-and-saying-no', 'G3-885', ['NHES.1.5.3', 'NHES.4.5.5'], 'Tell which body system tobacco, vapes, alcohol, inhalants and other drugs harm most (lungs, heart, liver, brain) and use refusal steps to say no',
    'Circling the body system each substance harms most and numbering the refusal steps (say no, give a reason, suggest something else, walk away, tell) identifies the harm of substances to body systems and demonstrates refusal skills (TEKS HE.3.8.B; NHES 1.5.3 and 4.5.5).', '3:medicine-use-and-misuse'),
];
const JOIN = { 'G3-882': '3:media-safety' };
// a joined point gains its US school row (crosswalk-overrides.json) and its Texas row
const EXISTING_ROWS = {
  '3:media-safety': { add: ['NHES.7.5.2'], why: 'G3-882 sorts what is okay to share online and what to keep private (full name, address, school, passwords, photos, where you are) and what to do when something online feels wrong: tell a trusted adult. That demonstrates a practice that supports health and safety (NHES 7.5.2; Texas HE.3.12.A, HE.3.12.C and HE.3.12.D).',
    tx: ['HE.3.12.D'], txWhy: '(HE.3.12.D) G3-882 also asks the child to be kind online and to remember that posts can stay forever: the responsible use of technology.' },
};

// ---- everything is read and checked first
const out = [];
const allPts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const enNodes = new Set(JSON.parse(read('frontend/content/curricula/en/framework.json')).nodes.map((n) => n.id));
const txNodes = new Set(JSON.parse(read('frontend/content/curricula/en-tx/framework.json')).nodes.map((n) => n.id));
for (const p of POINTS) for (const c of p.codes) if (!enNodes.has(c)) throw new Error(c + ' is not a node of the en registry');
for (const p of POINTS) for (const l of linesOf(p.type)) if (!txNodes.has(l)) throw new Error(l + ' is not a node of the en-tx registry');
if (!linesOf('G2-806').includes('HE.2.16.A')) throw new Error('G2-806 does not list HE.2.16.A');
{ // the 84 lines of LINES-TX1.md are each met by a type
  const want = new Set([...fs.readFileSync('C:/Users/rkgen/lcs-stage-d/stage-f/curr-en/tx-c2/LINES-TX1.md', 'utf8').matchAll(/\*\*(HE\.[K0-9]\.\d+\.[A-Z])\*\*/g)].map((m) => m[1]));
  const got = new Set(TYPES.flatMap((t) => linesOf(t.id)));
  const miss = [...want].filter((x) => !got.has(x)), extra = [...got].filter((x) => !want.has(x));
  if (want.size !== 84 || miss.length || extra.length) throw new Error('lines: ' + want.size + ' wanted, missing ' + miss.join(' ') + ', extra ' + extra.join(' '));
}
const typeDir = (t) => `scripts/worksheet-gen/types/${t[0] === 'K' ? 'k' : 'g' + t[1]}`;
for (const t of POINTS.map((p) => p.type).concat(Object.keys(JOIN))) if (!fs.readdirSync(file(typeDir(t))).some((x) => x.startsWith(t + '-'))) throw new Error('no type file ' + t);
if (new Set(POINTS.map((p) => p.tp)).size !== POINTS.length || new Set(POINTS.map((p) => p.type).concat(Object.keys(JOIN))).size !== POINTS.length + Object.keys(JOIN).length) throw new Error('a point or a type twice');
if (POINTS.length + Object.keys(JOIN).length !== TYPES.length) throw new Error(POINTS.length + Object.keys(JOIN).length + ' types placed; the table has ' + TYPES.length);
for (const [t, tp] of Object.entries(JOIN)) { const p = allPts.find((x) => x.id === tp); if (!p) throw new Error('no point ' + tp + ' to join'); if (p.grade !== (t[0] === 'K' ? 'K' : t[1])) throw new Error(t + ' joins ' + tp + ' of another grade'); if (!EXISTING_ROWS[tp]) throw new Error('no new row for ' + tp); }
for (const p of POINTS) if (p.grade !== (p.type[0] === 'K' ? 'K' : p.type[1])) throw new Error(p.tp + ' is not of the grade of ' + p.type);
for (const p of POINTS) if (!/TEKS HE\./.test(p.why)) throw new Error(p.tp + ': the why names no TEKS line');
{
  const f = 'frontend/content/teaching-graph/extra-points.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {
    if (j.points.some((x) => x.tp === p.tp) || allPts.some((x) => x.id === p.tp)) throw new Error(p.tp + ' exists: this script ran before');
    j.points.push({ tp: p.tp, grade: p.grade, strand: HE, code: p.codes.join(' / '), skill: p.skill });
  }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/teaching-graph/type-additions.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) { if (j.types[p.type]) throw new Error(p.type + ' is listed already'); j.types[p.type] = p.tp; }
  for (const [t, tp] of Object.entries(JOIN)) { if (j.types[t]) throw new Error(t + ' is listed already'); j.types[t] = tp; }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/curricula/en/crosswalk-overrides.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {
    if (j.points[p.tp]) throw new Error('en override ' + p.tp + ' exists');
    j.points[p.tp] = { rows: p.codes.map((id) => ({ id, rel: 'teaches' })), why: p.why, review: REVIEW };
  }
  for (const [tp, x] of Object.entries(EXISTING_ROWS)) {
    for (const c of x.add) if (!enNodes.has(c)) throw new Error(c + ' is not a node');
    if (j.points[tp]) throw new Error('en override ' + tp + ' exists');
    j.points[tp] = { rows: x.add.map((id) => ({ id, rel: 'teaches' })), why: x.why, review: REVIEW };
  }
  out.push([f, jsonLike(raw, j)]);
}
{ // Texas: a `teaches` row from each point to its TEKS line(s) (the merge rule of apply-teach-tx.js)
  const f = 'frontend/content/curricula/en-tx/crosswalk-authored.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {
    if (j.points[p.tp]) throw new Error('en-tx: ' + p.tp + ' is authored already');
    j.points[p.tp] = { rows: linesOf(p.type).map((id) => ({ id, rel: 'teaches' })), why: p.why, review: REVIEW };
  }
  for (const [tp, x] of Object.entries(EXISTING_ROWS)) {
    const q = j.points[tp]; if (!q || !q.rows) throw new Error('en-tx: ' + tp + ' has no rows to add to');
    for (const id of x.tx) {
      if (!txNodes.has(id)) throw new Error(id + ' is not an en-tx node');
      const r = q.rows.find((y) => y.id === id);
      if (r && r.rel === 'teaches') throw new Error('en-tx: ' + tp + ' teaches ' + id + ' already: this script ran before');
      if (r) r.rel = 'teaches'; else q.rows.push({ id, rel: 'teaches' });
    }
    q.why = (q.why ? q.why + ' ' : '') + x.txWhy; q.review = REVIEW;
  }
  out.push([f, jsonLike(raw, j)]);
}
for (const loc of fs.readdirSync(file('frontend/content/curricula')).filter((d) => d !== 'en-tx' && fs.existsSync(file(`frontend/content/curricula/${d}/crosswalk-authored.json`)))) {
  const f = `frontend/content/curricula/${loc}/crosswalk-authored.json`, raw = read(f), j = JSON.parse(raw);
  const holder = j.points || j;
  for (const p of POINTS) {
    if (holder[p.tp]) throw new Error(loc + ': ' + p.tp + ' is authored already');
    holder[p.tp] = { none: 'not yet read against this curriculum', why: 'The point was added on 2026-12-15 for a new English-only page (Texas health batch TX1); read it against this curriculum when its language gets the page.' };
  }
  out.push([f, jsonLike(raw, j)]);
}
{ // the teaching order of health: the existing points in the order they had, each new point right after the one it builds on
  const f = 'frontend/content/teaching-graph/order.json', raw = read(f), j = JSON.parse(raw);
  if (j.subjects.health) throw new Error('order.json lists health already: this script ran before, or someone authored it (insert the new points by hand)');
  const health = {};
  for (const g of ['K', '1', '2', '3']) {
    const list = allPts.filter((p) => p.subject === 'health' && p.grade === g).sort((a, b) => a.order - b.order).map((p) => p.id);
    let pending = POINTS.filter((p) => p.grade === g);
    while (pending.length) {
      const next = pending.filter((p) => list.includes(p.after));
      if (!next.length) throw new Error('order: ' + pending.map((p) => p.tp + ' after ' + p.after).join(', ') + ' cannot be placed (no such point of grade ' + g + ')');
      for (const p of next) list.splice(list.indexOf(p.after) + 1, 0, p.tp);
      pending = pending.filter((p) => !next.includes(p));
    }
    health[g] = list;
  }
  j.subjects.health = health;
  out.push([f, jsonLike(raw, j)]);
}
// ---- then everything is written
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log('added ' + POINTS.length + ' teaching points, ' + Object.keys(JOIN).length + ' type joined (' + Object.entries(JOIN).map(([t, p]) => t + ' -> ' + p).join(', ') + '); Texas rows for ' + (POINTS.length + Object.keys(EXISTING_ROWS).length) + ' points; files: ' + out.length);
