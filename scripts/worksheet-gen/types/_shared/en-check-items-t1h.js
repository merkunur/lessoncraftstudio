/**
 * en-check-items-t1h.js — the check cards of the English C3 batch T1, Grade 3 health (G3-802 … G3-812, G3-817 … G3-820;
 * units g3-wellness-and-health-care and g3-decisions-goals-speaking-up; engine and item forms: en-checks.js). Each card
 * asks what the type's page teaches (written from the built pages, 2026-12-15). One right option per card, listed first
 * (the engine shuffles): every wrong option is one the child could not defend after the lesson. Safety cards always make
 * "stop, get away, tell a trusted adult" the right answer and never a kept secret; asthma and allergy cards are factual
 * and kind; no family's health, money or home is judged. en-checks.js loads this file beside the other item files.
 */
'use strict';

module.exports = {
  /* ---------------------------------------------------------------- g3-wellness-and-health-care */
  'G3-802': [
    ['Which one is a strength?', 'I am a good listener.', 'I never listen to anyone.', 'I quit when things get hard.'],
    ['Who is an adult at school who can help you?', 'the school counselor', 'a stranger at the gate', 'a kid you just met'],
    ['Which place in town helps people stay healthy?', 'a rec center', 'a candy store', 'a parking lot'],
    ['Mia likes to move and play. How can this strength help her stay healthy?', 'She can be active every day.', 'She can sit and watch TV all day.', 'She can stay up late every night.'],
    ['Sam is brave about new things. Which healthy plan uses his strength?', 'trying a new vegetable', 'staying away from new foods', 'never joining a new game'],
    ['When something is hard, a strength can help you …', 'keep going', 'give up fast', 'blame others'],
  ],
  'G3-803': [
    { q: 'Which part of wellness is this?', s: 'Write in a journal about your day.', right: 'feelings', wrong: ['body', 'surroundings'] },
    { q: 'Which part of wellness is this?', s: 'Wash your hands with soap before you eat.', right: 'body', wrong: ['people', 'feelings'] },
    { q: 'Which part of wellness is this?', s: 'Invite a classmate who is alone to play.', right: 'people', wrong: ['body', 'surroundings'] },
    ['Which one cares for your surroundings?', 'Put cans in a recycling bin.', 'Take turns on the swings.', 'Wash your hands before lunch.'],
    ['The “feelings” part of wellness means taking care of …', 'your mind and your moods', 'the places around you', 'your teeth and your bones'],
    ['The “people” part of wellness means …', 'getting along with others', 'keeping your body strong', 'caring for the places around you'],
  ],
  'G3-804': [
    ['Maya has a peanut allergy. What should she do before she eats a snack?', 'read the label', 'trade with a friend', 'eat it fast'],
    ['A friend says one bite of a peanut cookie is okay for Maya. Is that true?', 'No, even a little can make her sick.', 'Yes, one small bite will not hurt her.', 'Yes, if she drinks lots of water after.'],
    ['Maya feels itchy after lunch. What should she do?', 'Tell an adult right away.', 'Wait until the end of the day.', 'Keep quiet so no one worries.'],
    ['Leo has asthma. What can set off a flare-up?', 'smoke and dust', 'a glass of water', 'reading a good book'],
    ['With his asthma plan and his inhaler, Leo can …', 'run and play with friends', 'never run or play at recess', 'only sit and watch others'],
    ['Leo cannot catch his breath at recess. What should a friend do?', 'Get an adult fast.', 'Keep playing the game.', 'Laugh and run away.'],
  ],
  'G3-805': [
    { q: 'How does this affect health?', s: 'smoke from a wildfire', right: 'It can make breathing hard.', wrong: ['It gives a place to be active.', 'It keeps germs out of water.'] },
    { q: 'How does this affect health?', s: 'very loud noise', right: 'It can harm our hearing.', wrong: ['It can protect skin from sunburn.', 'It can make our bones strong.'] },
    { q: 'How does this affect health?', s: 'shade trees on a sunny day', right: 'They protect skin from sunburn.', wrong: ['They make it hard to hear well.', 'They spread germs in our water.'] },
    { q: 'How does this affect health?', s: 'broken glass and litter', right: 'It can cut people and spread germs.', wrong: ['It gives kids a safe place to play.', 'It keeps the air fresh and clean to breathe.'] },
    ['What can a community do about wildfire smoke?', 'warn people to stay inside', 'ask everyone to go jogging outside', 'turn off all the street lights'],
    ['Which of these helps keep people healthy?', 'clean tap water', 'very loud noise', 'smoke from a wildfire'],
  ],
  'G3-806': [
    { q: 'What kind of care is needed?', s: 'a small scrape on your knee', right: 'care at home', wrong: ['call 911', 'go to the hospital'] },
    { q: 'What kind of care is needed?', s: 'a classmate choking, unable to breathe', right: 'call 911', wrong: ['care at home', 'wait and see'] },
    { q: 'What kind of care is needed?', s: 'a toothache that lasts many days', right: 'see a dentist', wrong: ['call 911', 'just wait it out'] },
    { q: 'What kind of care is needed?', s: 'a high fever for three days', right: 'see a doctor', wrong: ['call 911', 'care at home'] },
    ['Why do kids get checkups even when they feel well?', 'to find problems early', 'because they are sick', 'to miss a day of school'],
    ['You are hurt or sick. Who should you tell first?', 'a trusted adult', 'someone you met online', 'no one, keep it quiet'],
  ],
  'G3-807': [
    { q: 'Which is a good way to handle this?', s: 'An ad says a sugary drink gives you super energy.', right: 'Read the label for sugar.', wrong: ['Buy one right away.', 'Drink three for more energy.'] },
    { q: 'Which is a good way to handle this?', s: 'A friend dares you to ride down a steep hill with no helmet.', right: 'Say no and walk your bike down.', wrong: ['Ride fast so it is over quickly.', 'Ride down to show you are brave.'] },
    { q: 'Which is a good way to handle this?', s: 'Your favorite online star eats chips at every meal.', right: 'Ask an adult for snack ideas.', wrong: ['Eat chips at every meal like the star.', 'Ask for chips instead of lunch.'] },
    { q: 'Which is a good way to handle this?', s: 'Older kids say it is cool to stay up all night.', right: 'Go to bed on time anyway.', wrong: ['Stay up late to look cool.', 'Watch videos until the sun comes up.'] },
    { q: 'Which is a good way to handle this?', s: 'Your friend says to skip lunch so you can play longer.', right: 'Eat lunch, then go play.', wrong: ['Throw your lunch away.', 'Skip lunch to get more play.'] },
    ['An ad wants you to buy something. A smart question to ask is …', '“Who made this ad, and why?”', '“How many colors does it have?”', '“Is the music in it fun?”'],
  ],
  'G3-808': [
    { q: 'Trust it, or check it with a trusted adult?', s: 'A dentist says to brush two times a day.', right: 'trust it', wrong: ['check it'] },
    { q: 'Trust it, or check it with a trusted adult?', s: 'A cereal box says its cereal makes kids smarter.', right: 'check it', wrong: ['trust it'] },
    ['Why should you check a claim from a candy company?', 'They want to sell you candy.', 'They are health experts.', 'Candy is always good for you.'],
    ['Which one is trying to sell you something?', 'a cereal box', 'the school nurse', 'your doctor'],
    ['Which claim should you check with a trusted adult?', 'Kids do not need vegetables.', 'Kids need lots of sleep each night.', 'Wash your hands for 20 seconds.'],
    ['A claim comes from someone selling the thing. You should …', 'check it with a trusted adult', 'believe every single word of it', 'buy one to see if it is true'],
  ],

  /* ---------------------------------------------------------------- g3-decisions-goals-speaking-up */
  'G3-809': [
    { q: 'Goal: be active for 60 minutes every day. Is this a support or a barrier?', s: 'hours of screen time', right: 'barrier', wrong: ['support'] },
    ['Which is a support for being active every day?', 'a park near school', 'hours of screen time', 'a long bus ride home'],
    { q: 'Goal: eat a fruit or vegetable at every meal. Is this a support or a barrier?', s: 'apples in the lunch line', right: 'support', wrong: ['barrier'] },
    ['Which is a barrier to eating a fruit or vegetable at every meal?', 'chips in the vending machine', 'apples in the lunch line', 'a friend who loves carrots'],
    ['A barrier is something that …', 'gets in the way of a goal', 'helps you reach your goal faster', 'is the goal you chose'],
    ['Rain keeps you inside. What is a good way around this barrier?', 'Dance or jump rope indoors.', 'Give up on your goal for good.', 'Wait in front of the TV all day.'],
  ],
  'G3-810': [
    ['The school bathroom is out of soap again. What should you do?', 'Tell a teacher or the office.', 'Say nothing and use water.', 'Wait until someone else tells.'],
    ['A playground swing hangs from a broken chain. What should you do?', 'Tell a recess teacher.', 'Swing on it very gently.', 'Keep it a secret.'],
    ['Which one needs you to speak up?', 'Kids tease a classmate about her lunch.', 'A classmate reads a book she loves at recess.', 'Your whole class washes their hands before lunch.'],
    ['Which one does NOT need you to speak up?', 'A friend picks an apple for snack.', 'A swing hangs from a broken chain.', 'The bathroom has no soap again.'],
    ['Speaking up means telling someone who can …', 'make things healthier or safer', 'get a classmate into big trouble', 'give you a prize'],
    ['Your friend eats lunch alone and looks sad all week. Who could you speak to?', 'the school counselor', 'nobody at all', 'a kid you do not know'],
  ],
  'G3-811': [
    ['On the health team, who asks the nurse, “Is this right?”', 'the fact checker', 'the poster helper', 'the artist'],
    ['On the health team, who draws pictures that catch people’s eyes?', 'the artist', 'the writer', 'the speaker'],
    ['What does the writer on the team do?', 'puts the message in a few clear words', 'reads the message on the morning announcements', 'hangs the signs in the halls where kids pass'],
    ['Which is true about working as a team?', 'Sharing the work helps a team finish sooner.', 'On a team, one person should do all of the work.', 'A team never needs to agree on its message at all.'],
    ['Why does a team say one message together?', 'Many voices reach more people.', 'People listen only if it is shouted.', 'Then the message needs no true facts.'],
    ['Why does the team need a fact checker?', 'to make sure the message is true', 'to make the poster big and colorful', 'to read it out loud to the whole school'],
  ],
  'G3-812': [
    ['Why does a health message need a true fact?', 'so people can trust it', 'so the poster looks pretty', 'so it is long and loud'],
    ['A reason tells …', 'why your message matters', 'who you want to reach', 'how you will share your message'],
    ['A fact is something you can …', 'count or check', 'wish or hope for', 'make up yourself'],
    { q: 'Which part of a health message is this?', s: '“One can of soda has about 10 teaspoons of sugar.”', right: 'a true fact', wrong: ['a clear message', 'the right audience'] },
    { q: 'Which part of a health message is this?', s: '“a song on the morning announcements”', right: 'a way to share it', wrong: ['the right audience', 'a true fact'] },
    { q: 'Which part of a health message is this?', s: '“Wash your hands before you eat!”', right: 'a clear message', wrong: ['a true fact', 'the right audience'] },
  ],
  'G3-817': [
    { q: 'What should you do?', s: 'You find some pills on the playground.', right: 'Leave them. Tell a trusted adult.', wrong: ['Pick them up and show your friends.', 'Put them in your pocket for later.'] },
    ['Which one needs a careful decision?', 'Someone online asks where you live.', 'You pick a book for quiet reading time.', 'You choose a marker color for your poster.'],
    ['Which one is a quick choice?', 'You decide what to draw in art.', 'A friend dares you to ride with no helmet.', 'You find some pills on the playground.'],
    ['A quick choice is one that is …', 'safe either way', 'a danger to your health', 'hard to undo later'],
    { q: 'What should you do?', s: 'A classmate asks you to keep a secret about a kid who got hurt.', right: 'Tell a trusted adult.', wrong: ['Keep the secret.', 'Tell only your best friend.'] },
    ['The steps: stop, think of choices, think of results, choose, then …', 'check how it went', 'forget all about it', 'keep it a secret'],
  ],
  'G3-818': [
    { q: 'Decide alone, or ask a trusted adult?', s: 'taking medicine for a headache', right: 'ask an adult', wrong: ['decide alone'] },
    { q: 'Decide alone, or ask a trusted adult?', s: 'choosing an apple or a pear for snack', right: 'decide alone', wrong: ['ask an adult'] },
    { q: 'Decide alone, or ask a trusted adult?', s: 'feeling sad for many days in a row', right: 'ask an adult', wrong: ['decide alone'] },
    ['Why should a trusted adult help with medicine?', 'Too much medicine can hurt you.', 'Medicine always tastes bad.', 'Medicine is only for grown-ups to take.'],
    ['A friend says he is bullied every day. What should you do?', 'Tell a trusted adult.', 'Keep his secret.', 'Tell him to fight back.'],
    ['Which health decision can you make by yourself?', 'drinking water after recess', 'taking medicine for a headache', 'picking up broken glass at the park'],
  ],
  'G3-819': [
    { q: 'What will likely happen?', s: 'You play a whole soccer game on a hot day without a drink.', right: 'You might get dizzy and stop.', wrong: ['You will play your very best.', 'You will feel cool all game.'] },
    { q: 'What will likely happen?', s: 'You have a peanut allergy and eat a cookie to be polite.', right: 'You could have an allergic reaction.', wrong: ['Nothing will happen, because it is small.', 'You will stay safe and feel fine all day.'] },
    { q: 'What will likely happen?', s: 'Your friends run down the hall, and you run with them.', right: 'Someone could slip and get hurt.', wrong: ['Everyone will surely get there safely.', 'The teacher will give you a prize.'] },
    ['You have a peanut allergy. A friend offers you a peanut cookie. You say, “No thanks, I have an allergy.” What will likely happen?', 'You stay safe, and your friend understands.', 'You could have an allergic reaction.', 'Your friend will be angry with you forever.'],
    ['Your friends run down the hall. Which choice is best for you AND for them?', 'Tell them, “Let’s walk.”', 'Run even faster than them.', 'Race them to the lunch line.'],
    ['Before you choose, you think about each option’s …', 'likely outcome', 'favorite color', 'number of letters'],
  ],
  'G3-820': [
    { q: 'What happened to Rosa?', s: 'Rosa forgot her helmet, so she walked to the park instead of riding.', right: 'She got there late, but safe.', wrong: ['She fell off her bike and got hurt.', 'She stayed at home the whole day.'] },
    { q: 'What could Rosa do next time?', s: 'Rosa forgot her helmet at home.', right: 'Pack her helmet the night before.', wrong: ['Ride her bike without any helmet.', 'Never go to the park again at all.'] },
    { q: 'Who was this choice good for?', s: 'Jayden invited Priya, who was left out. Priya smiled. Jayden felt proud.', right: 'Jayden and Priya', wrong: ['only Jayden, not Priya', 'only Priya, not Jayden'] },
    ['When you look back on a decision, you think about …', 'what happened to you and others', 'what everyone ate for lunch that day', 'which color shirt you wore that day'],
    ['A decision did not go well. What is best to do?', 'Learn from it for next time.', 'Pretend that it never happened.', 'Make the very same choice again.'],
    ['Which question helps you look back on a decision?', '“What did I learn?”', '“What is on TV tonight?”', '“What time is it now?”'],
  ],
};
