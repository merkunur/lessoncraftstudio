/**
 * tx1-g2.js — the Grade 2 bank of the English Texas batch TX1 (types/_shared/curr-en-tx1.js; 2026-12-15). A second
 * grader reads the cards and the problems alone; the teacher reads the box aloud first. American English. Forms as in
 * tx1-g1.js.
 */
'use strict';

module.exports = {
  /* ---------------------------------------------------------------- G2-800 germs and vaccines (HE.2.2.D) */
  'G2-800': {
    lines: 'HE.2.2.D: explain ways in which germs are transmitted, methods of preventing the spread of germs, and the importance of immunization.',
    teach: 'Germs spread through the air in coughs and sneezes, by touching (hands, doorknobs, then your eyes, nose or mouth), and by sharing cups, food and utensils. To stop them: wash hands with soap for 20 seconds, cough or sneeze into your elbow or a tissue, keep hands away from your face, stay home when sick. Vaccines (immunizations) teach the body to fight some germs before you get sick; when many people are vaccinated, fewer germs spread to people who could get very sick.',
    note: 'Some children cannot have every vaccine for health reasons; never ask who is vaccinated.',
    learn: { title: 'How germs spread and how to stop them', lines: ['Germs spread through coughs and sneezes, by touching dirty hands and things, and by sharing cups and food.', 'Wash your hands with soap for 20 seconds, cough into your elbow, and stay home when you are sick. Vaccines teach your body to fight some germs before you get sick.'], pic: 'hospital/tissue' },
    sort: { cols: ['spreads germs', 'stops germs'], lead: 'Circle “spreads germs” or “stops germs” for each card.', cards: [
      ['Sneeze into your hands, then open the door.', 0], ['Share a water bottle with a friend.', 0], ['Rub your eyes with dirty hands.', 0], ['Eat a snack without washing after recess.', 0], ['Lick your fingers after touching the bus seat.', 0], ['Cough toward a friend.', 0],
      ['Cough into your elbow.', 1], ['Wash your hands with soap for 20 seconds.', 1], ['Stay home when you have a fever.', 1], ['Get your vaccines on time.', 1], ['Throw used tissues in the trash.', 1], ['Use your own cup.', 1],
    ] },
    choose: { items: [
      { s: 'Why do children get vaccines?', q: 'Check the best answer.', right: 'They help the body fight some germs.', wrong: ['They make you grow taller.', 'They wash all the germs off your hands.'] },
      { s: 'Ben sneezes, and tiny drops fly into the air.', q: 'How can his germs reach Amy?', right: 'Amy breathes in the drops.', wrong: ['Amy hears the loud sound of the sneeze.', 'Amy sees Ben sneeze.'] },
      { s: 'Mia has the flu and touches the classroom doorknob.', q: 'How can her germs spread?', right: 'Others touch it, then touch their faces.', wrong: ['Others wave hello to her from far away.', 'Others look at the door and close the window.'] },
      { s: 'You have to sneeze and there is no tissue.', q: 'What should you do?', right: 'Sneeze into your elbow.', wrong: ['Sneeze into your hand and shake hands.', 'Sneeze toward your friend.'] },
      { s: 'Why does it help when many people get vaccines?', q: 'Check the best answer.', right: 'Fewer germs spread to people who could get very sick.', wrong: ['Doctors get to stay home.', 'Germs get bigger, slower and easier to see with your eyes.'] },
      { s: 'Your friend has a cold and offers you a sip of her juice.', q: 'What should you do?', right: 'Say, “No thanks, let’s use our own cups.”', wrong: ['Take a big sip.', 'Share one straw.'] },
    ] },
    write: { frames: [{ prompt: 'Write one way germs spread and one way you can stop them.', accept: 'any true way germs spread and any true way to stop them' }, { prompt: 'Why is it important to get vaccines? Write it in your words.', accept: 'vaccines help the body fight some germs before you get sick, and fewer germs spread to people who could get very sick' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-801 asthma, diabetes, epilepsy (HE.2.2.E) */
  'G2-801': {
    lines: 'HE.2.2.E: identify common illnesses and diseases, including asthma, diabetes, and epilepsy, and their symptoms.',
    teach: 'Asthma makes the airways tight: wheezing, coughing, a tight chest and trouble breathing; an inhaler opens the airways. Diabetes means the body cannot use sugar well: very thirsty, going to the bathroom a lot, very tired; people with diabetes check their blood sugar and may take insulin. Epilepsy causes seizures: a person may stare and not answer, or fall and shake. You cannot catch any of them from a friend. Seizure first aid for children: move things away, never hold the person down or put anything in the mouth, get an adult.',
    learn: { title: 'Asthma, diabetes and epilepsy', lines: ['Asthma: wheezing, coughing and trouble breathing. Diabetes: very thirsty, going to the bathroom a lot and very tired.', 'Epilepsy causes seizures: a person may stare and not answer, or fall and shake. You cannot catch these from a friend.'], pic: 'occupations/doctor' },
    sort: { cols: ['asthma', 'diabetes', 'epilepsy'], lead: 'Which illness is it? Circle one for each card.', cards: [
      ['wheezing and trouble breathing', 0], ['coughing and a tight chest after running hard', 0], ['uses an inhaler to breathe easier', 0], ['smoke or dust makes it hard to breathe', 0],
      ['feels very thirsty and goes to the bathroom a lot', 1], ['checks the sugar in her blood every day', 1], ['takes insulin', 1], ['feels very tired and very thirsty', 1],
      ['stares and does not answer for a few seconds', 2], ['falls down and shakes all over', 2], ['has seizures', 2], ['takes medicine so seizures do not happen', 2],
    ] },
    choose: { items: [
      { s: 'A classmate falls and starts shaking all over.', q: 'What should you do?', right: 'Move things away and get an adult right away.', wrong: ['Hold the child down tightly.', 'Put something in the child’s mouth so she can bite on it.'] },
      { s: 'Your friend with asthma is wheezing after a race.', q: 'What should you do?', right: 'Help him get his inhaler and tell an adult.', wrong: ['Tell him to run another race.', 'Leave him alone and keep playing the game without him.'] },
      { s: 'Your friend with diabetes says she feels shaky and needs her snack.', q: 'What should you do?', right: 'Tell an adult and let her eat her snack.', wrong: ['Tell her to wait until lunch.', 'Say snacks are not allowed.'] },
      { s: 'Can you catch asthma from a friend?', q: 'Check the best answer.', right: 'No. Asthma is not spread by germs.', wrong: ['Yes, by sharing a pencil.', 'Yes, by sitting next to the friend.'] },
      { s: 'Omar has epilepsy. He wants to join the class game.', q: 'What should the class do?', right: 'Let him play like everyone else.', wrong: ['Tell him he cannot play with the class anymore.', 'Stay far away from him.'] },
    ] },
    write: { frames: [{ prompt: 'Name one sign of asthma and one sign of diabetes.', accept: 'any true sign of asthma (wheezing, coughing, trouble breathing) and of diabetes (very thirsty, going to the bathroom a lot, very tired)' }, { prompt: 'What should you do if a classmate has a seizure?', accept: 'move things away, do not hold him down or put anything in his mouth, get an adult right away' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:4', 'choose:1', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-802 illness after a bite (HE.2.2.F) */
  'G2-802': {
    lines: 'HE.2.2.F: discuss the signs and symptoms of illness that may occur after contact with biting insects, including ticks and mosquitos.',
    teach: 'Most bug bites only itch. But a tick or mosquito bite can sometimes make a person sick days or weeks later. Warning signs: a red rash shaped like a bull’s-eye (a sign of Lyme disease after a tick bite), fever, headache, body or joint aches, or feeling very tired. Tell an adult about every tick you find, and see a doctor if any warning sign appears.',
    learn: { title: 'After a tick or mosquito bite', lines: ['Most bites just itch. But a tick or mosquito bite can sometimes make you sick days later.', 'Warning signs: a red rash shaped like a bull’s-eye, a fever, a headache, aches, or feeling very tired. Tell an adult and see a doctor.'], pic: 'insects and bugs/mosquito' },
    sort: { cols: ['warning sign', 'just a normal bite'], lead: 'Is it a warning sign of illness or just a normal bite? Circle one.', cards: [
      ['a red ring rash, like a bull’s-eye, near a tick bite', 0], ['a fever a week after a tick bite', 0], ['a bad headache and aches after many mosquito bites', 0], ['feeling very tired and achy for days after a tick bite', 0], ['sore, achy knees weeks after a tick bite', 0],
      ['a small itchy bump', 1], ['a little red spot that is gone in a few days', 1], ['a bite that itches for one day', 1], ['a tiny pink mark where a mosquito bit', 1],
    ] },
    choose: { items: [
      { s: 'Dan found a tick on his leg last week. Now he has a fever.', q: 'What should he do?', right: 'Tell an adult about the tick and see a doctor.', wrong: ['Wait at home and hope the fever goes away on its own.', 'Keep the tick bite a secret.'] },
      { s: 'A big red ring shows up around an old tick bite.', q: 'What should you do?', right: 'Show an adult. It can be a sign of Lyme disease.', wrong: ['Cover it and forget about it.', 'Put a bandage on it and forget about it for a month.'] },
      { s: 'You have a mosquito bite. It is a small itchy bump.', q: 'What should you do?', right: 'Wash it and try not to scratch it.', wrong: ['Go to the hospital in an ambulance right away.', 'Scratch it as hard as you can.'] },
      { s: 'Why should you tell an adult when you find a tick?', q: 'Check the best answer.', right: 'The adult can remove it and watch for illness.', wrong: ['Ticks fall off by themselves and never cause any problems.', 'So you can keep the tick as a pet.'] },
      { s: 'After a camping trip, Ana feels very tired, and her head and body ache.', q: 'What should she do?', right: 'Tell an adult about the trip and the bites.', wrong: ['Go camping again right away.', 'Say nothing about it and stay in bed for a week.'] },
    ] },
    write: { frames: [{ prompt: 'If I find a tick on me, I will … Write one warning sign to watch for.', accept: 'telling an adult, and any true warning sign (a bull’s-eye rash, a fever, a headache, aches, feeling very tired)' }, { prompt: 'Name two warning signs of illness after a tick bite.', accept: 'any two true warning signs: a bull’s-eye rash, a fever, a headache, body or joint aches, feeling very tired' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-803 nutrients and the healthier choice (HE.2.6.A, 2.6.C) */
  'G2-803': {
    lines: 'HE.2.6.A: identify types of nutrients. HE.2.6.C: identify healthy and unhealthy choices within the food groups.',
    teach: 'Nutrients are what food gives the body: carbohydrates (energy: bread, rice, pasta), protein (growth and muscles: eggs, fish, beans, meat), fats (stored energy: oil, butter), vitamins and minerals (fruits, vegetables, milk) and water. In every food group, some choices are healthier: whole grains, fresh fruit, vegetables that are not fried, lean or baked protein, low-fat milk and plain yogurt.',
    learn: { title: 'Nutrients and healthier choices', lines: ['Nutrients are what food gives you. Carbohydrates give energy. Protein builds muscles. Fats store energy. Vitamins, minerals and water keep you healthy.', 'In every food group, some choices are healthier: whole grains, fresh fruit, baked instead of fried, low-fat milk.'] },
    sort: { cols: ['carbohydrates', 'protein'], lead: 'What does each food give you most? Circle “carbohydrates” or “protein”.', cards: [
      ['bread', 0, 'At the Supermarket/bread'], ['rice', 0, 'At the Supermarket/rice'], ['pasta', 0, 'At the Supermarket/pasta'], ['a bagel', 0, 'At the Supermarket/bagel'], ['a potato', 0, 'vegetables/potato'],
      ['eggs', 1, 'At the Supermarket/egg'], ['fish', 1, 'At the Supermarket/fish'], ['ham', 1, 'At the Supermarket/ham'],
    ] },
    choose: { ask: 'Which is the healthier choice?', lead: 'Read the food group. Circle the healthier choice.', items: [
      ['Grains', 'whole-wheat bread', 'a glazed donut'], ['Grains', 'plain oatmeal', 'sugary cereal'], ['Grains', 'brown rice', 'a cinnamon roll'],
      ['Fruits', 'an apple', 'apple pie'], ['Fruits', 'fresh peaches', 'peaches in syrup'], ['Fruits', 'a banana', 'banana pudding'],
      ['Vegetables', 'a baked potato', 'French fries'], ['Vegetables', 'raw carrots', 'onion rings'],
      ['Protein', 'grilled chicken', 'fried chicken nuggets'], ['Protein', 'beans', 'bacon'], ['Protein', 'baked fish', 'fried fish sticks'],
      ['Dairy', 'low-fat milk', 'a chocolate milkshake'], ['Dairy', 'plain yogurt', 'ice cream'],
    ].map((x) => ({ s: x[0], right: x[1], wrong: [x[2]] })) },
    write: { frames: [{ prompt: 'Write a healthier choice you can make at lunch: … instead of …', accept: 'any healthier swap within one food group' }, { prompt: 'Name a food that gives you protein and a food that gives you carbohydrates.', accept: 'any protein food (meat, fish, eggs, beans, nuts, tofu) and any carbohydrate food (bread, rice, pasta, potatoes)' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:2', 'choose:3', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-804 portions of each food group (HE.2.6.B) */
  'G2-804': {
    lines: 'HE.2.6.B: use familiar objects to identify healthy food portions from different food groups.',
    teach: 'Familiar objects show a healthy portion from each food group: grains: a cup of cereal or pasta is about a baseball, a pancake about the lid of a big jar; fruits: an apple about a tennis ball; vegetables: a baked potato about a computer mouse; protein: meat, chicken or fish about a deck of cards, peanut butter about a ping-pong ball; dairy: cheese about four dice; fats: butter about the tip of your thumb. Half of the plate is fruits and vegetables.',
    learn: { title: 'Portions from each food group', lines: ['Use things you know to check a portion. Grains: a cup of pasta is about a baseball. Protein: chicken is about a deck of cards.', 'Dairy: cheese is about four dice. Fruits: an apple is about a tennis ball. Fill half your plate with fruits and vegetables.'] },
    match: { lead: 'A healthy portion is about the size of what? Circle one.', items: [
      ['Grains: a cup of pasta', 'a baseball', 'At the Supermarket/pasta', ['your fist']],
      ['Grains: a pancake', 'the lid of a big jar', 'breakfast/pancake'],
      ['Fruits: an apple', 'a tennis ball', 'fruits/apple'],
      ['Fruits: an orange', 'a tennis ball', 'fruits/orange'],
      ['Vegetables: a baked potato', 'a computer mouse', 'vegetables/potato'],
      ['Protein: a piece of fish', 'a deck of cards', 'At the Supermarket/fish', ['the palm of your hand']],
      ['Protein: a slice of ham', 'a deck of cards', 'At the Supermarket/ham', ['the palm of your hand']],
      ['Protein: peanut butter', 'a ping-pong ball', 'At the Supermarket/peanut_butter', ['a golf ball']],
      ['Dairy: a piece of cheese', 'four dice', 'At the Supermarket/cheese', ['your thumb']],
      ['Fats: a pat of butter', 'the tip of your thumb', 'At the Supermarket/butter', ['four dice']],
    ], extra: ['a basketball', 'a car tire', 'a pea', 'a pizza box'] },
    choose: { items: [
      { s: 'You are filling a lunch plate.', q: 'How much of it should be fruits and vegetables?', right: 'about half', wrong: ['none of it', 'one tiny corner'] },
      { s: 'Your chicken is as big as the whole plate.', q: 'Is it a healthy portion?', right: 'No, it is too big.', wrong: ['Yes, it is just right.'] },
      { s: 'Your cheese is about the size of four dice.', q: 'Is it a healthy portion?', right: 'Yes, it is just right.', wrong: ['No, it is too big.'] },
      { s: 'Your bowl of cereal is as big as a basketball.', q: 'Is it a healthy portion?', right: 'No, it is too big.', wrong: ['Yes, it is just right.'] },
      { s: 'Your apple is about the size of a tennis ball.', q: 'Is it a healthy portion?', right: 'Yes, it is just right.', wrong: ['No, it is too big.'] },
    ] },
    write: { frames: [{ prompt: 'Plan a lunch. Write one food from two groups and the object each portion is about the size of.', accept: 'any two foods from two groups, each with a fitting familiar object' }, { prompt: 'Which food group should fill half of your plate? Name two foods.', accept: 'fruits and vegetables, and any two fruits or vegetables' }] },
    plan: { 1: ['learn', 'match:4'], 2: ['learn', 'match:3', 'choose:2'], 3: ['match:4', 'choose:1', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-805 food allergy reaction (HE.2.8.A) */
  'G2-805': {
    lines: 'HE.2.8.A: identify signs and symptoms of common food allergies.',
    teach: 'Signs of a food allergy reaction can start minutes after eating the food: an itchy mouth or throat, hives (red, itchy bumps), swollen lips, tongue or face, a tummy ache or throwing up, coughing, wheezing or trouble breathing, feeling dizzy. Tell an adult right away. A severe reaction needs epinephrine (an auto-injector such as an EpiPen) and a call to 911.',
    learn: { title: 'Signs of a food allergy reaction', lines: ['Signs can start minutes after eating: an itchy mouth, hives (red, itchy bumps), swollen lips or face, a tummy ache, throwing up, or trouble breathing.', 'Tell an adult right away. In a bad reaction, a grown-up gives epinephrine medicine and calls 911.'] },
    sort: { cols: ['allergy sign', 'not an allergy sign'], lead: 'Is it a sign of a food allergy reaction? Circle one.', cards: [
      ['red, itchy bumps right after eating peanuts', 0], ['swollen lips after eating shrimp', 0], ['an itchy mouth after eating an egg', 0], ['trouble breathing after a cookie with nuts', 0], ['a swollen face after drinking milk', 0],
      ['a scraped knee from falling', 1], ['feeling sleepy at bedtime', 1], ['a sore arm after throwing a ball', 1], ['a loose tooth', 1], ['a sunburn after the beach', 1],
    ] },
    choose: { items: [
      { s: 'After eating a cookie, Leo’s lips swell and he says his throat feels funny.', q: 'What should you do?', right: 'Get an adult right away.', wrong: ['Give him water and keep playing.', 'Wait to see if it goes away.'] },
      { s: 'Lily has a peanut allergy. Red, itchy bumps appear after lunch.', q: 'What are the bumps called?', right: 'hives', wrong: ['freckles', 'goosebumps'] },
      { s: 'A teacher uses an EpiPen on a child having a bad reaction.', q: 'What should happen next?', right: 'Call 911.', wrong: ['Go back to class.', 'Eat more of the food.'] },
      { s: 'Your friend with a milk allergy gets a tummy ache after a snack.', q: 'What should you do?', right: 'Tell an adult what she ate.', wrong: ['Tell her to eat more.', 'Keep it a secret.'] },
      { s: 'Sam ate shrimp and now he is coughing and wheezing.', q: 'What could this be?', right: 'a food allergy reaction', wrong: ['a sunburn', 'a loose tooth'] },
    ] },
    write: { frames: [{ prompt: 'Name two signs of a food allergy reaction. What should you do?', accept: 'any two true signs (hives, an itchy mouth, swollen lips or face, a tummy ache, trouble breathing) and telling an adult right away' }, { prompt: 'Why must you tell an adult right away about an allergy reaction?', accept: 'a reaction can get worse fast; an adult can give epinephrine medicine and call 911' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-806 medicines and harmful substances (HE.2.14.A, 2.14.B, 2.16.A) */
  'G2-806': {
    sensitive: true,
    lines: 'HE.2.14.A: describe the purposes of prescription and over-the-counter drugs and their intended benefits. HE.2.14.B: explain the harmful effects on physical health and how to avoid alcohol, tobacco, other drugs, and dangerous substances such as inhalants, vaping products, and household products. HE.2.16.A: identify unsafe requests related to alcohol, tobacco, and other drugs made by friends.',
    teach: 'Prescription medicine is ordered by a doctor for one person and one illness (an antibiotic for an infection, insulin for diabetes, an inhaler for asthma). Over-the-counter medicine is sold on store shelves for common problems (a cough, a headache, allergies). Both help only in the right amount, given by a trusted adult. Alcohol, tobacco and vapes, other drugs, inhalants and household products harm the body (lungs, heart, brain, liver; household products are poison). If a friend asks you to try one: say no, walk away, tell a trusted adult.',
    note: 'No picture of a drug, a cigarette or alcohol is shown. Practice saying “No” in a strong voice. If a child describes a real offer, follow your school’s procedure.',
    learn: { title: 'Medicines and harmful substances', lines: ['A doctor orders prescription medicine for one person and one illness. Over-the-counter medicine is sold on store shelves for a cough or a headache. Both help only when an adult gives the right amount.', 'Alcohol, tobacco, vapes, sniffing fumes and cleaners harm the body. If a friend asks you to try one: say no, walk away, tell an adult.'] },
    sort: { cols: ['prescription', 'over-the-counter'], lead: 'Circle “prescription” or “over-the-counter” for each medicine.', cards: [
      ['an antibiotic the doctor orders for an ear infection', 0], ['an inhaler a doctor orders for asthma', 0], ['insulin a doctor orders for diabetes', 0], ['medicine with one person’s name on the label', 0],
      ['cough syrup from the store shelf for a cold', 1], ['pain medicine from the store for a headache', 1], ['allergy pills from the store shelf', 1], ['cream from the store for an itchy bug bite', 1],
    ] },
    choose: { items: [
      { s: 'A friend finds a vape and says, “Try it!”', q: 'What should you do?', right: 'Say no, walk away and tell an adult.', wrong: ['Try it once so that you know what it is like.', 'Hide it in your desk for later.'] },
      { s: 'An older kid offers you a sip of beer.', q: 'What should you do?', right: 'Say no, walk away and tell an adult.', wrong: ['Take a small sip to be polite.', 'Take the can home.'] },
      { s: 'A friend dares you to sniff a marker.', q: 'What should you do?', right: 'Say no. Sniffing fumes hurts the brain.', wrong: ['Sniff it just one time.', 'Dare another friend to try it first, then try it too.'] },
      { s: 'Why should you never drink from a bottle under the sink?', q: 'Check the best answer.', right: 'Cleaners like bleach are poison.', wrong: ['They taste too sweet.', 'They are only for washing pets in the yard.'] },
      { s: 'What does smoking cigarettes do to the body?', q: 'Check the best answer.', right: 'It harms the lungs and the heart.', wrong: ['It makes the muscles in your legs stronger.', 'It helps you run faster.'] },
      { s: 'Your friend says, “Take my medicine. It will help your cold.”', q: 'What should you do?', right: 'Say no. Take medicine only from a trusted adult.', wrong: ['Take it, since it helped your friend.', 'Take half of it to be safe.'] },
    ] },
    write: { frames: [{ prompt: 'A friend asks you to try a vape. Write what you will say and do.', accept: 'a clear no, walking away, and telling an adult (any wording)' }, { prompt: 'What is the difference between prescription and over-the-counter medicine?', accept: 'a doctor orders prescription medicine for one person; over-the-counter medicine is sold on the store shelf' }] },
    plan: { 1: ['learn', 'sort:3', 'choose:1'], 2: ['learn', 'sort:2', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-807 positive and negative stressors (HE.2.5.B) */
  'G2-807': {
    lines: 'HE.2.5.B: identify positive and negative stressors and how they impact emotions and learning.',
    teach: 'A stressor is something that makes your body and mind react. A positive stressor (a new sport you wanted, a class play, a field trip) can make you excited and help you focus and try your best. A negative stressor (a family member who is sick, being teased, a lost pet) can make you worried, sad or angry and make it hard to sleep, listen and learn. Talk to a trusted adult about negative stress.',
    note: 'Some children are living with a negative stressor now. Let them share only if they want to; tell the school counselor if a child seems to be struggling.',
    learn: { title: 'Positive and negative stressors', lines: ['A positive stressor, like a new sport you wanted or a class play, can make you excited and help you do your best.', 'A negative stressor, like a sick family member or being teased, can make you worried or sad and make it hard to listen and learn. Talk to a trusted adult.'] },
    sort: { cols: ['positive', 'negative'], lead: 'Is it a positive or a negative stressor? Circle one.', cards: [
      ['You are excited to try out for the soccer team.', 0], ['You get to plan a class party.', 0], ['You start the swim lessons you asked for.', 0], ['You are practicing your part for the class play, and it is fun.', 0], ['Tomorrow is the field trip to the science museum.', 0],
      ['Your grandpa is very sick.', 1], ['Kids tease you every day on the bus.', 1], ['Your dog ran away.', 1], ['Your best friend is mad at you, and you do not know why.', 1], ['You have to change schools in the middle of the year.', 1],
    ] },
    choose: { items: [
      { s: 'Ella is worried because her mom is in the hospital.', q: 'How might this stress affect her at school?', right: 'She may find it hard to pay attention.', wrong: ['She will read twice as fast.', 'She will never feel sad or worried about anything.'] },
      { s: 'Ravi is excited about the science fair.', q: 'How can this stress help him?', right: 'It can help him work hard and do his best.', wrong: ['It makes him want to skip the fair and stay home.', 'It makes him forget everything he practiced for weeks.'] },
      { s: 'Kim cannot sleep because she is worried about a fight with her friend.', q: 'What can she do?', right: 'Talk to a trusted adult about it.', wrong: ['Stay up later every night.', 'Keep the worry to herself and hope it goes away.'] },
      { s: 'Before the race, Ben’s heart beats fast, and he feels ready to go.', q: 'What kind of stress is this?', right: 'positive stress', wrong: ['negative stress', 'an illness'] },
      { s: 'Since his parents told him they are moving, Leo snaps at his friends.', q: 'What is happening?', right: 'Negative stress is changing how he feels and acts.', wrong: ['Leo is excited about the move.', 'Leo does not care about anything.'] },
    ] },
    write: { frames: [{ prompt: 'Write a positive stressor and how it helps you. Write a negative stressor and who you can talk to.', accept: 'any positive stressor and how it helps; any negative stressor and a trusted adult to talk to' }, { prompt: 'How can negative stress make it hard to learn?', accept: 'it can make you worried or sad, so it is hard to sleep, listen and pay attention' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-808 thoughts, feelings, needs (HE.2.3.A, 2.3.C) */
  'G2-808': {
    lines: 'HE.2.3.A: communicate needs, wants, and emotions in healthy ways. HE.2.3.C: discuss and explain how thoughts and emotions are related.',
    teach: 'What you think changes how you feel: “Nobody will play with me” brings a lonely feeling; “I can try again” brings hope. Say needs, wants and feelings in healthy ways: a calm voice, kind words and an I-message (“I feel … when … I need …”); not yelling, hitting, grabbing or sulking.',
    learn: { title: 'Thoughts, feelings and needs', lines: ['What you think changes how you feel. “I can’t do anything right” can make you sad. “I can try again” can make you hopeful.', 'Say what you feel and need in a calm voice: “I feel … when … I need …”'] },
    match: { lead: 'Which feeling does each thought bring? Circle one.', items: [
      ['“Nobody will play with me.”', 'lonely', null, ['sad', 'worried']],
      ['“I did it! I finished the puzzle!”', 'proud', null, ['happy', 'excited']],
      ['“That big dog might bite me.”', 'scared', null, ['worried']],
      ['“He took my turn on purpose!”', 'angry', null, ['sad']],
      ['“Tomorrow we go to the beach!”', 'excited', null, ['happy']],
      ['“I miss my grandma.”', 'sad', null, ['lonely']],
      ['“I can try again next time.”', 'hopeful', null, ['happy', 'proud']],
      ['“What if I forget my lines in the play?”', 'worried', null, ['scared']],
    ], extra: ['bored', 'surprised'] },
    choose: { items: [
      { s: 'Sam is angry that his little brother broke his toy.', q: 'Which is a healthy way to say it?', right: '“I feel mad. I need a minute alone.”', wrong: ['Yell, “You ruin everything!”', 'Break his brother’s favorite toy to get even.'] },
      { s: 'Mia is very hungry, and the class is still working.', q: 'Which is a healthy way to say it?', right: 'Raise her hand and ask for a snack.', wrong: ['Grab a snack from a friend’s bag.', 'Cry loudly until the teacher stops the lesson.'] },
      { s: 'Leo wants a turn with the class tablet.', q: 'Which is a healthy way to say it?', right: 'Ask, “May I have a turn next?”', wrong: ['Pull the tablet away.', 'Pout and say nothing to anyone all day long.'] },
      { s: 'Ana feels left out at recess.', q: 'Which is a healthy way to say it?', right: '“I feel left out. Can I play?”', wrong: ['Kick the group’s ball away.', 'Say, “Your game is dumb!”'] },
      { s: 'Jon is scared of the dark at a sleepover.', q: 'Which is a healthy way to say it?', right: '“I feel scared. Can we keep a light on?”', wrong: ['Hide under the bed and say nothing.', 'Scream until everyone wakes up.'] },
    ] },
    write: { frames: [{ prompt: 'Write an I-message: I feel … when … I need …', accept: 'any I-message with a feeling and a need' }, { prompt: 'Write a thought that could make you feel hopeful.', accept: 'any hopeful thought (“I can try again.” “Next time I will …”)' }] },
    plan: { 1: ['learn', 'match:4'], 2: ['learn', 'match:3', 'choose:2'], 3: ['match:3', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-809 reading feelings (HE.2.3.G) */
  'G2-809': {
    lines: 'HE.2.3.G: identify the feelings and perspectives of others by interpreting their verbal and nonverbal cues.',
    teach: 'You can tell how someone feels from clues: the face (a smile, a frown, wide eyes), the body (crossed arms, a slumped back, jumping up and down) and the words and voice (a shaking voice, a shout, a sigh). Then think about the other person’s side: why might they feel that way, and what would help?',
    learn: { title: 'Read the clues', lines: ['You can tell how someone feels by looking at the face and body and by listening to the words and the voice.', 'Arms crossed and a frown can mean angry. Wide eyes and a shaking voice can mean scared.'] },
    match: { lead: 'Read the clues. How does the person feel? Circle one.', items: [
      ['Her arms are crossed, and she stomps her feet.', 'angry'],
      ['He looks down, and tears roll down his face.', 'sad', null, ['tired']],
      ['Her eyes are wide, and she hides behind her dad.', 'scared', null, ['surprised']],
      ['He jumps up and down and shouts, “Yes! We won!”', 'excited', null, ['happy']],
      ['She yawns and rubs her eyes.', 'tired', null, ['bored']],
      ['His mouth opens wide. He says, “Wow! I didn’t know!”', 'surprised', null, ['excited']],
      ['He scratches his head and asks, “Huh? What do I do?”', 'confused'],
      ['She smiles and laughs with her friends.', 'happy', null, ['excited']],
    ] },
    choose: { items: [
      { s: 'Jake drops his ice cream. His lip shakes, and he looks down.', q: 'What could you say?', right: '“Are you okay? Do you want to share mine?”', wrong: ['“Ha! That was so funny!”', '“Watch where you’re going next time, Jake.”'] },
      { s: 'Your friend sits alone with her arms crossed and will not look up.', q: 'What could you do?', right: 'Sit near her and ask, “Do you want to talk?”', wrong: ['Laugh and point at her.', 'Take her seat and tell her to sit somewhere else.'] },
      { s: 'Ben says, “I’m fine,” but his voice shakes and he looks scared.', q: 'Which clue tells you more?', right: 'His shaking voice and scared face', wrong: ['The words “I’m fine”', 'The color of his shirt'] },
      { s: 'A new girl stands at the edge of the playground and watches the games.', q: 'What might she be feeling?', right: 'shy or left out', wrong: ['angry at the games', 'too busy to play'] },
    ] },
    write: { frames: [{ prompt: 'Pick a feeling. Write a face clue and a body clue for it.', accept: 'any face clue and body clue that fit the feeling named' }, { prompt: 'How can you tell a friend is sad? What could you do?', accept: 'any true clue of sadness (tears, looking down, a quiet or shaking voice) and any kind act' }] },
    plan: { 1: ['learn', 'match:4'], 2: ['match:4', 'choose:2'], 3: ['match:3', 'choose:1', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-810 good friends, fixing friendships (HE.2.3.E, 2.3.H) */
  'G2-810': {
    lines: 'HE.2.3.E: describe the qualities of a good friend. HE.2.3.H: identify ways to prevent and repair broken friendships.',
    teach: 'A good friend is kind, honest, fair, a good listener and someone you can trust. To keep a friendship from breaking: take turns, keep promises, include each other, and talk about a problem before it grows. To repair one: calm down, talk and listen to each other, say sorry for your part, and agree on a plan together.',
    learn: { title: 'Good friends', lines: ['A good friend is kind, honest, fair, a good listener and someone you can trust.', 'To keep a friendship: take turns and keep promises. To fix one: calm down, talk and listen, say sorry, and make a plan together.'] },
    sort: { cols: ['a good friend', 'not a good friend'], lead: 'Circle “a good friend” or “not a good friend” for each card.', cards: [
      ['keeps promises', 0], ['listens when you are sad', 0], ['tells the truth', 0], ['takes turns choosing the game', 0], ['is happy for you when you win', 0], ['helps you when you fall', 0],
      ['makes fun of you in front of others', 1], ['plays with you only when nobody else is around', 1], ['tells lies about you', 1], ['gets mad when you play with others', 1], ['always has to win', 1],
    ] },
    order: { lists: [
      { head: 'How do you fix a friendship?', steps: ['Calm down and take a breath.', 'Talk and listen to each other.', 'Agree on a plan to fix it.'] },
      { head: 'You and a friend had a fight.', steps: ['Take a break to calm down.', 'Tell each other how you feel.', 'Shake hands on a plan.'] },
    ] },
    choose: { items: [
      { s: 'You promised to sit with Ava at lunch, but a new kid asks you to sit with him.', q: 'How can you keep the friendship?', right: 'Ask the new kid to sit with you and Ava.', wrong: ['Sit with the new kid and forget all about Ava.', 'Tell Ava she has to sit alone.'] },
      { s: 'You broke your friend’s pencil by accident.', q: 'What should you do?', right: 'Say sorry and offer one of yours.', wrong: ['Hide it and say nothing.', 'Blame someone else.'] },
      { s: 'Your friend is upset because you laughed at her picture.', q: 'How can you fix it?', right: 'Say sorry and tell her what you like about it.', wrong: ['Laugh again, louder, so she knows it was only a joke.', 'Walk away and play with others.'] },
      { s: 'You and your friend both want to choose the game every day.', q: 'How can you keep the friendship?', right: 'Take turns choosing.', wrong: ['Always choose yourself.', 'Quit playing together.'] },
    ] },
    write: { frames: [{ prompt: 'Name two qualities of a good friend. Which one do you have?', accept: 'any two true qualities of a good friend (kind, honest, fair, a good listener, someone you can trust)' }, { prompt: 'A friend is mad at you. What can you do to fix it?', accept: 'any fitting repair step (calm down, talk and listen, say sorry, make a plan together)' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:2', 'order', 'choose:1', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-811 respectful words and kindness (HE.2.3.F, 2.4.A) */
  'G2-811': {
    lines: 'HE.2.3.F: describe and demonstrate respectful ways to communicate with family members, peers, teachers, and others. HE.2.4.A: discuss ways to be kind to self and others.',
    teach: 'Respectful communication: please, thank you and excuse me, a calm voice, looking at the person and listening; the same at home, at school and everywhere. Kindness to others: helping hands and friendly words. Kindness to yourself: kind self-talk (“I can learn this”), rest, deep breaths, asking for help.',
    learn: { title: 'Respect and kindness', lines: ['Respectful words: please, thank you, excuse me, and a calm voice. Look at the person and listen.', 'Be kind to others with helping hands and friendly words. Be kind to yourself, too: say “I can learn this,” rest, and ask for help.'] },
    choose: { ask: 'Which is the respectful way to say it?', items: [
      ['To a classmate: “Give me the glue!”', '“May I please use the glue?”', '“Glue. Now.”', '“Hand it over right now, or else you will see.”'],
      ['To Mom: “Ugh, I’m not doing that!”', '“Can I do it after this, please?”', '“No way, you do it!”', 'Stomp off to your room and slam the door hard.'],
      ['To the teacher: “This is boring.”', '“Could you help me get started?”', '“I’m not doing this boring stuff.”', 'Put your head down and ignore her.'],
      ['To the bus driver: say nothing and push past.', '“Good morning! Thank you for the ride.”', '“Hurry up and drive, I don’t want to be late!”', 'Push past without a word.'],
      ['To a friend who is talking: “Be quiet!”', '“Excuse me, may I say something?”', '“Stop talking, it’s my turn!”', 'Talk louder than your friend.'],
      ['To Grandpa, who gave you socks: “Socks? Boring.”', '“Thank you, Grandpa!”', '“I wanted a game instead.”', 'Throw the socks on the floor.'],
      ['To the librarian: “Where’s the dinosaur stuff?”', '“Excuse me, where are the dinosaur books?”', '“Show me dinosaurs. Now.”', 'Yell across the library.'],
    ] },
    sort: { cols: ['kind to others', 'kind to myself'], lead: 'Is it kind to others or kind to myself? Circle one.', cards: [
      ['Help a classmate pick up spilled crayons.', 0], ['Write a thank-you note to the bus driver.', 0], ['Hold the door for someone.', 0], ['Say, “Great job!” to a teammate.', 0], ['Ask a new student to join your game.', 0],
      ['Tell yourself, “I can try again.”', 1], ['Get enough sleep.', 1], ['Take deep breaths when you feel upset.', 1], ['Ask for help when something is hard.', 1], ['Drink water and rest after you play.', 1],
    ] },
    write: { frames: [{ prompt: 'My kindness plan: one kind act for a friend and one kind act for myself.', accept: 'any real kind act for someone else and any real kind act for oneself' }, { prompt: 'Write how you can say “I disagree” to a classmate in a respectful way.', accept: 'any calm, polite way to disagree, e.g. “I see it a different way because …”' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:2', 'choose:2'], 3: ['choose:2', 'sort:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-812 learning needs strategies (HE.2.5.A) */
  'G2-812': {
    lines: 'HE.2.5.A: identify strategies for managing different learning needs of self and others.',
    teach: 'Everyone learns in different ways. Strategies that help with one’s own needs: ask for help, work in a quiet spot, break a big job into small steps, use a checklist or a picture schedule, read with a buddy. Strategies that help others: be patient, face a classmate who cannot hear well, point to pictures for a classmate learning English, keep paths clear for a wheelchair, wait quietly while someone finishes.',
    learn: { title: 'Strategies that help us learn', lines: ['Everyone learns in different ways. Some of us need more time, a quiet spot, pictures, a hearing aid, or help with English.', 'Strategies that help: ask for help, do one small step at a time, use a checklist, read with a buddy, and be patient with others.'] },
    choose: { items: [
      { s: 'It is hard for Jon to focus when the room is noisy.', q: 'What strategy can help him?', right: 'He can ask to work in a quiet spot.', wrong: ['He can sit by the loudest group.', 'He can give up on his work and draw instead.'] },
      { s: 'A long page of math makes Mia feel stuck.', q: 'What strategy can help her?', right: 'She can do one small part at a time.', wrong: ['She can skip the whole page.', 'She can copy all of a friend’s answers.'] },
      { s: 'Raj often forgets the steps of a job.', q: 'What strategy can help him?', right: 'He can use a picture checklist.', wrong: ['He can guess the steps.', 'He can hide that he forgot.'] },
      { s: 'Lila is learning English and does not know a word.', q: 'How can you help?', right: 'Point to a picture of the word.', wrong: ['Say the word louder and faster.', 'Tell her to figure it out alone.'] },
      { s: 'Your classmate Ben cannot hear well.', q: 'How can you help?', right: 'Face him and speak clearly.', wrong: ['Whisper behind his back.', 'Talk while you cover your mouth.'] },
      { s: 'Ivy needs more time to finish reading.', q: 'How can you help?', right: 'Wait quietly until she is done.', wrong: ['Tell her the ending to hurry her.', 'Sigh loudly while you wait.'] },
      { s: 'Reading long words is hard for Theo.', q: 'What strategy can help him?', right: 'He can break the word into parts.', wrong: ['He can skip every long word.', 'He can stop reading books.'] },
    ] },
    write: { frames: [{ prompt: 'Something that is hard for me to learn. A strategy that helps me.', accept: 'any honest learning need and any fitting strategy' }, { prompt: 'How can you help a classmate who learns in a different way?', accept: 'any fitting way to help (be patient, face them and speak clearly, point to pictures, wait quietly)' }] },
    plan: { 1: ['learn', 'choose:2'], 2: ['learn', 'choose:3'], 3: ['choose:3', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-813 strangers and unsafe situations (HE.2.11.A) */
  'G2-813': {
    lines: 'HE.2.11.A: describe unsafe situations, including interacting with strangers.',
    teach: 'A stranger is someone you do not know. Most strangers are not dangerous, but you never go anywhere with a stranger or take a gift without asking your trusted adult first. Grown-ups who need help ask other grown-ups, not children. If a stranger asks you to come along, offers a gift or a ride, or says your parent sent them: say no, get away, and tell a trusted adult. If you are lost, ask a police officer or a worker at a store counter. A family password helps.',
    learn: { title: 'Strangers and unsafe situations', lines: ['Never go anywhere with a stranger or take a gift without asking your trusted adult first. Grown-ups who need help ask other grown-ups.', 'If a stranger asks you to come along: say no, get away, and tell a trusted adult. If you are lost, ask a police officer or a store worker at the counter.'] },
    sort: { cols: ['safe', 'unsafe'], lead: 'Is it safe or unsafe? Circle one.', cards: [
      ['You stay with your class on the field trip.', 0], ['You ask a store worker at the counter for help when you are lost.', 0], ['You check with your parent or caregiver before you go to a friend’s house.', 0], ['The adult who picks you up knows the family password.', 0], ['You walk to school with your neighbor and her mom.', 0],
      ['A stranger in a car asks you to help find a lost puppy.', 1], ['Someone you don’t know offers you candy to walk with him.', 1], ['A stranger says your mom sent him to pick you up.', 1], ['You walk home alone through an empty lot.', 1], ['A stranger asks you to keep a secret from your family.', 1],
    ] },
    choose: { ask: 'What should you do?', items: [
      ['A car stops, and the driver says, “Get in, I’ll give you a ride home.”', 'Say no, run the other way and tell an adult.', 'Get in because it is raining.', 'Walk over to the car and talk to the driver for a minute.'],
      ['You are lost at the mall.', 'Ask a worker at a store counter for help.', 'Leave the mall to look outside.', 'Go with the first person who smiles at you.'],
      ['A stranger at the playground offers you a puppy if you come to his car.', 'Say no, get away and tell your adult.', 'Go see the puppy quickly.', 'Keep it a secret from your adult and go see it.'],
      ['A grown-up you do not know asks you to help carry bags to a van.', 'Say no. Grown-ups ask other grown-ups.', 'Help, because being nice is good.', 'Go, if it is a short walk.'],
      ['A stranger at the park asks your name and where you live.', 'Do not answer. Go to your adult.', 'Tell him, because he seems nice.', 'Tell him your street but not your name.'],
    ] },
    write: { frames: [{ prompt: 'Write the three steps if a stranger asks you to come along.', accept: 'say no, get away, tell a trusted adult (any wording)' }, { prompt: 'Who can you ask for help if you are lost in a store?', accept: 'a police officer or a worker at a store counter' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-814 weapons (HE.2.11.B, 2.11.C) */
  'G2-814': {
    sensitive: true,
    lines: 'HE.2.11.B: explain ways to avoid weapons and report the presence of unsupervised weapons to a parent or another trusted adult. HE.2.11.C: identify the hazards of unsupervised and improper handling of guns and other weapons.',
    teach: 'A gun or a knife that no adult is watching is very dangerous: a gun can be loaded even if it looks like a toy or someone says it is empty, and it can go off by accident and hurt or kill someone. If you see one: Stop! Do not touch it. Leave the area. Tell a trusted adult right away. Never pick it up, show it to friends, point it or hide it.',
    note: 'No weapon is drawn on the page. Keep the tone calm and the four steps central. If a child mentions an unsecured weapon, follow your school’s procedure.',
    learn: { title: 'If you see a weapon', lines: ['A gun or a knife that no adult is watching is dangerous. A gun can be loaded even if it looks like a toy, and it can go off by accident.', 'If you see one: Stop! Do not touch it. Leave the area. Tell a trusted adult right away.'] },
    sort: { cols: ['safe choice', 'unsafe choice'], lead: 'Circle “safe choice” or “unsafe choice” for each card.', cards: [
      ['Leave the room when you see a gun on a table.', 0], ['Tell a teacher that a classmate has a knife.', 0], ['Tell your parent or caregiver that a gun is out on a shelf at a friend’s house.', 0], ['Walk away when a friend wants to show you a gun.', 0],
      ['Pick up a gun to see if it is real.', 1], ['Play with a knife you found in the park.', 1], ['Show a gun you found to your friends.', 1], ['Point a gun at a friend because it is probably empty.', 1], ['Hide a gun you found so nobody gets hurt.', 1],
    ] },
    order: { lists: [{ head: 'What do you do if you ever see a gun?', steps: ['Stop!', 'Do not touch it.', 'Leave the area.', 'Tell a trusted adult.'] }] },
    choose: { items: [
      { s: 'Why is a gun dangerous when no adult is watching?', q: 'Check the best answer.', right: 'It can go off by accident and hurt someone.', wrong: ['It cannot hurt anyone if it looks like a toy.', 'It is safe as long as you are careful with it.'] },
      { s: 'Your friend says, “It’s okay. It’s not loaded.”', q: 'What should you do?', right: 'Do not touch it. Leave and tell an adult.', wrong: ['Check it yourself to be sure.', 'Hold it carefully, but do not point it at anyone.'] },
      { s: 'You see a knife lying on the playground.', q: 'What should you do?', right: 'Stay away and tell a teacher.', wrong: ['Pick it up and bring it inside.', 'Hide it under the slide.'] },
      { s: 'A gun looks just like a toy.', q: 'What should you do?', right: 'Treat it as real: do not touch, tell an adult.', wrong: ['Play with it, since it is a toy.', 'Pick it up to find out.'] },
    ] },
    write: { frames: [{ prompt: 'Write the four steps if you ever see a gun. Who would you tell?', accept: 'the four steps in any wording, and any trusted adult' }, { prompt: 'Why should you never touch a gun you find?', accept: 'it can be loaded, even if it looks like a toy, and it can go off by accident and hurt someone' }] },
    plan: { 1: ['learn', 'order', 'sort:2'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['order', 'choose:1', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-815 two trusted adults (HE.2.11.D) */
  'G2-815': {
    lines: 'HE.2.11.D: identify two trusted adults not part of the immediate family and recall their phone numbers as part of a personal safety plan.',
    teach: 'Trusted adults keep you safe and help you. Some are in your family; others are outside your immediate family, such as a teacher, the school counselor or nurse, a coach, a neighbor your family knows, or another relative. A safety plan names two trusted adults outside the immediate family and how to reach them. A trusted adult never asks you to keep a secret from your family. Call 911 only for emergencies. Send the plan home to be filled in with a parent or caregiver.',
    learn: { title: 'My two trusted adults', lines: ['Trusted adults outside your family can be a teacher, the school counselor, a coach, or a neighbor your family knows.', 'Know two of them and their phone numbers. A trusted adult never asks you to keep a secret from your family. Call 911 only for emergencies.'] },
    sort: { cols: ['can be a trusted adult', 'not a trusted adult'], lead: 'Circle “can be a trusted adult” or “not a trusted adult”.', cards: [
      ['my teacher', 0], ['the school nurse', 0], ['my soccer coach', 0], ['the school counselor', 0], ['my principal', 0], ['a neighbor my family knows well', 0],
      ['a man I met online', 1], ['a stranger at the store', 1], ['a person who sends me messages in a game', 1], ['an adult who asks me to keep secrets from my family', 1], ['someone who offers me candy to get in a car', 1],
    ] },
    choose: { items: [
      { s: 'When should you call 911?', q: 'Check the best answer.', right: 'when someone is badly hurt or in danger', wrong: ['when you are bored', 'when you lost a toy and cannot find it anywhere'] },
      { s: 'Your trusted adult’s phone number has ten digits.', q: 'Which one is written the right way?', right: '214-555-0137', wrong: ['2145-550-137', '214-55-50137'] },
      { s: 'An adult says, “Don’t tell your family about our talks.”', q: 'Is this a trusted adult?', right: 'No. Tell your parent, caregiver or teacher.', wrong: ['Yes, because the adult is nice and friendly.'] },
      { s: 'Your grown-up is late to pick you up from school.', q: 'Who could you go to?', right: 'your teacher or the front office', wrong: ['a stranger waiting in the school parking lot', 'nobody: just walk home alone'] },
    ] },
    card: { title: 'My safety plan (fill it in with a grown-up)', accept: 'the names and numbers of two real trusted adults, filled in with a parent or caregiver', fields: ['Trusted adult 1 (not someone who lives with me):', 'Phone number:', 'Trusted adult 2 (not someone who lives with me):', 'Phone number:'], fixed: ['In an emergency, call 911.'] },
    plan: { 1: ['learn', 'sort:2', 'card'], 2: ['sort:3', 'card'], 3: ['sort:2', 'choose:1', 'card'] },
  },

  /* ---------------------------------------------------------------- G2-816 online safety (HE.2.12.A, B, C) */
  'G2-816': {
    lines: 'HE.2.12.A: identify unsafe requests made in a digital or online environment and how to take appropriate action. HE.2.12.B: explain why obtaining help, especially from parents or other trusted adults, is critical when making decisions regarding digital and online use. HE.2.12.C: identify consequences that result from cyberbullying and inappropriate digital and online usage.',
    teach: 'Unsafe online requests: someone asks for your name, address, school, password or a photo, asks to meet, or asks you to keep a secret. What to do: do not answer, do not click, and show a trusted adult. Ask an adult before you download, buy, chat or share, because adults can check what is safe. Cyberbullying (mean messages, photos or posts online) hurts people; it can lead to lost device time, school discipline and lost friends.',
    learn: { title: 'Safe online', lines: ['Unsafe online requests: someone asks for your address, school, password or photo, asks to meet, or asks you to keep a secret. Do not answer. Show a trusted adult.', 'Ask an adult before you download, buy, chat or share. Cyberbullying hurts people and can get you in trouble.'], pic: 'classroom/tablet' },
    sort: { cols: ['safe', 'unsafe request'], lead: 'Circle “safe” or “unsafe request” for each card.', cards: [
      ['Your teacher helps you log in to the class reading app.', 0], ['Your grandma video-calls you while your mom is there.', 0], ['Your mom helps you send a birthday message to your cousin.', 0], ['Your dad helps you pick a math game to download.', 0],
      ['A game player asks, “What school do you go to?”', 1], ['Someone you don’t know asks for a photo of you.', 1], ['A message says, “Don’t tell your family we talk.”', 1], ['A pop-up says, “Type your password to win a prize!”', 1], ['A player asks to meet you at the park.', 1],
    ] },
    choose: { items: [
      { s: 'A player in a game says, “Let’s meet at the park.”', q: 'What should you do?', right: 'Do not answer. Tell a trusted adult.', wrong: ['Agree to meet in the daytime.', 'Ask what the player looks like and where he lives.'] },
      { s: 'Why should you ask an adult before you download a new game?', q: 'Check the best answer.', right: 'An adult can check that it is safe.', wrong: ['Adults just like to say no.', 'So the game runs faster on the tablet at home.'] },
      { s: 'Kids in a class chat send mean messages about Ana.', q: 'What can happen?', right: 'Ana is hurt, and the kids get in trouble.', wrong: ['Nothing, because it is only online.', 'Ana will think it is funny.'] },
      { s: 'Someone online sends you a mean message.', q: 'What should you do?', right: 'Do not reply. Show a trusted adult.', wrong: ['Send a meaner message back.', 'Delete it and tell no one so nobody gets upset.'] },
      { s: 'A website asks for your home address to get free stickers.', q: 'What should you do?', right: 'Ask a trusted adult first.', wrong: ['Type it in quickly.', 'Use your friend’s address.'] },
    ] },
    write: { frames: [{ prompt: 'Write one unsafe online request and what you would do.', accept: 'any unsafe request, and not answering and telling a trusted adult' }, { prompt: 'Why should you ask a trusted adult before you chat or share online?', accept: 'any true reason (an adult can check what is safe and help keep you safe)' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },

  /* ---------------------------------------------------------------- G2-817 bullying harm, reporting or tattling (HE.2.13.A, 2.13.B) */
  'G2-817': {
    sensitive: true,
    lines: 'HE.2.13.A: describe consequences for the bully and the impact of bullying on the victim. HE.2.13.B: describe the difference between reporting and tattling.',
    teach: 'Reporting is telling an adult to keep someone safe or to get help (someone is hurt, in danger or bullied). Tattling is telling to get someone in trouble over something small that an adult does not need to fix. Bullying hurts the victim: sad, scared, alone, not wanting to go to school, trouble learning. The child who bullies loses friends, gets in trouble, and needs an adult’s help to stop.',
    note: 'Use only the names on the cards; never ask a child to name a classmate. If a child reports bullying, thank them and follow your school’s procedure.',
    learn: { title: 'Reporting or tattling?', lines: ['Reporting is telling an adult to keep someone safe or to get help. Tattling is telling to get someone in trouble over something small.', 'Bullying hurts the victim: they feel sad, scared and alone. The child who bullies loses friends and gets in trouble.', 'If someone is hurt or unsafe, telling is never tattling. If you are not sure, tell an adult.'] },
    sort: { cols: ['reporting', 'tattling'], lead: 'Is it reporting or tattling? Circle one.', cards: [
      ['You tell the teacher a big kid pushes a first grader down every day.', 0], ['You tell the recess teacher a child is stuck at the top of the climbing dome and is crying.', 0], ['You tell the teacher someone calls Leo mean names again and again.', 0], ['You tell the teacher a classmate has a knife in his backpack.', 0], ['You tell the recess teacher a boy fell off the swing and his arm hurts.', 0],
      ['You tell the teacher Sam took two cookies instead of one.', 1], ['You tell the teacher Mia is humming during silent reading.', 1], ['You tell the teacher Ben colored outside the lines.', 1], ['You tell the teacher Ava cut in line at the water fountain.', 1], ['You tell the teacher Jon’s pencil is not sharpened.', 1],
    ] },
    choose: { items: [
      { s: 'For weeks, kids have called Noah names on the bus.', q: 'How might Noah feel?', right: 'scared, and he does not want to ride the bus', wrong: ['proud, and he wants to ride more', 'happy, because the bus is fun and everyone is kind'] },
      { s: 'Kara bullies other kids at recess.', q: 'What can happen to Kara?', right: 'She loses friends and gets in trouble.', wrong: ['She wins a medal for being the strongest at recess.', 'Everyone wants to play with her.'] },
      { s: 'Why should you report bullying?', q: 'Check the best answer.', right: 'An adult can help keep the child safe.', wrong: ['So the bully gets a prize.', 'So you can skip recess and stay inside for the day.'] },
      { s: 'Lin tells the teacher that Max is using the blue crayon she wanted.', q: 'Is it reporting or tattling?', right: 'tattling: Lin can wait or ask for a turn', wrong: ['reporting: someone is hurt or in danger and needs help'] },
    ] },
    write: { frames: [{ prompt: 'What is the difference between reporting and tattling? Give an example of reporting.', accept: 'reporting keeps someone safe or gets help; tattling gets someone in trouble over something small; any true example of reporting' }, { prompt: 'How does bullying hurt the victim? What can happen to the bully?', accept: 'the child who is bullied feels sad, scared or alone and may not want to go to school; the bully loses friends and gets in trouble' }] },
    plan: { 1: ['learn', 'sort:4'], 2: ['learn', 'sort:3', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
  },
};
