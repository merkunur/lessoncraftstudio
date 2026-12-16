/**
 * en-check-items-tx7b.js — the check cards of the English Texas batch TX7b (K-3 science, social studies and health lines
 * the page review of 2026-12-16 found only partly taught: Kindergarten K-897 … K-902, Grade 1 G1-898 … G1-902, Grade 2
 * G2-885 and G2-886, Grade 3 G3-963 … G3-969; engine and item forms: en-checks.js). One right option per card, listed
 * first (the engine shuffles): every wrong option is one the child could not defend after the lesson, and the right
 * option is never the longest of a card (review TX7b, 2026-12-16; a set of named terms of the lesson excepted).
 * Kindergarten cards are read aloud by the teacher. Checked by qa/verify-curr-en-tx7b.js. en-checks.js loads this file
 * beside the other item files.
 */
'use strict';

module.exports = {
  /* ---------------------------------------------------------------- Kindergarten (the teacher reads each card) */
  'K-897': [
    ['Which one will a magnet pull?', 'a nail', 'a crayon', 'a feather'],
    ['Which one will a magnet pick up?', 'a paper clip', 'a wooden block', 'a plastic spoon'],
    ['Which one will a magnet NOT pull?', 'a feather', 'a nail', 'a safety pin'],
    ['Which one will a magnet NOT pick up?', 'a crayon', 'a paper clip', 'a screw'],
    ['Two magnets have the same ends facing. What do they do?', 'push apart', 'pull together', 'nothing happens'],
    ['Two magnets have different ends facing. What do they do?', 'pull together', 'push apart', 'nothing happens'],
    ['How can we find out if a magnet pulls something?', 'test it', 'guess and stop', 'ask a friend'],
  ],
  'K-898': [
    ['What helps us see things?', 'light', 'noise', 'wind'],
    ['In a dark room with no light, can you see a toy?', 'no', 'yes', 'yes, if you look hard'],
    ['In a room with just a little light, how do things look?', 'gray and dim', 'bright and clear', 'dark and black'],
    ['Which one gives light?', 'a flashlight', 'a pillow', 'a picture book'],
    ['What gives us light in the daytime sky?', 'the sun', 'the clouds', 'the birds'],
    ['What can you use to see in a dark tent?', 'a flashlight', 'a blanket', 'a sleeping bag'],
  ],
  'K-899': [
    ['Which one is land?', 'a mountain', 'a deep lake', 'a long river'],
    ['Which one is water?', 'a pond', 'a hill', 'a plain'],
    ['Which one is weather?', 'rain', 'rocks', 'soil'],
    ['Which one do we use from the earth?', 'water to drink', 'a windy day', 'a big thunderstorm'],
    ['A town next to the ocean has what?', 'waves and sand', 'snowy mountains', 'cactus and dry hills'],
    ['A desert town has what?', 'cactus plants', 'big ocean waves', 'a sandy beach'],
  ],
  'K-900': [
    ['What is the first step to solve a problem?', 'name the problem', 'try an idea', 'check if it worked'],
    ['After you name the problem, what do you do?', 'find out more', 'try any idea', 'check if it worked'],
    ['What do you do after you list ideas?', 'think what is good and bad', 'try every idea at the same time', 'go back and name the problem'],
    ['What is the last step?', 'check if it worked', 'name the problem again', 'list some more ideas'],
    ['Two friends want the same swing. What is a good idea?', 'take turns', 'push to get it first', 'yell until one leaves'],
    ['Why do we list more than one idea?', 'to choose the best one', 'so it takes a longer time', 'so we never have to choose'],
  ],
  'K-901': [
    ['What stops germs?', 'washing hands with soap', 'sharing a cup with a friend', 'touching a used tissue'],
    ['What spreads germs?', 'sharing a toothbrush', 'using my own cup at lunch', 'washing my hands with soap'],
    ['Where should you cough?', 'into your elbow', 'into your hands', 'into the air around you'],
    ['What helps your body fight some germs?', 'a vaccine', 'a candy bar', 'a new toy'],
    ['Who gives vaccines?', 'a doctor or a nurse', 'a friend at recess time', 'the bus driver'],
    ['What do you do with a used tissue?', 'throw it away', 'leave it on the desk', 'give it to a friend'],
  ],
  'K-902': [
    ['Which one can cut you?', 'a knife', 'a pillow', 'a teddy bear'],
    ['Which one is safe to play with?', 'a ball', 'broken glass', 'a saw'],
    ['How can a hot iron hurt you?', 'it can burn', 'it can cut you', 'it can pinch you'],
    ['How should you carry scissors?', 'closed, with the points down', 'open, with the points out in front', 'up high, over your head'],
    ['You see broken glass. What do you do?', 'tell a grown-up', 'pick it up with your hands', 'sweep it up by yourself'],
    ['Who should use a saw?', 'a grown-up', 'a little baby', 'a child your age'],
  ],
  /* ---------------------------------------------------------------- Grade 1 */
  'G1-898': [
    ['Which one is round?', 'a marble', 'a book', 'a wooden block'],
    ['Which one feels rough?', 'a pinecone', 'a glass marble', 'a pillow'],
    ['Which one feels soft?', 'a feather', 'a rock', 'a plastic button'],
    ['Which one is smaller than a crayon?', 'a button', 'a teddy bear', 'a book'],
    ['On a balance, which side goes down?', 'the heavier side', 'the lighter side', 'the side on the left'],
    ['A ball, a marble, and an orange are in one group. What is the rule?', 'shape', 'texture', 'weight'],
  ],
  'G1-899': [
    ['Which is the biggest body of water?', 'the ocean', 'a big lake', 'a puddle'],
    ['Which one has salt water?', 'the ocean', 'a mountain lake', 'a pond'],
    ['Which one is long and moves?', 'a stream', 'a muddy puddle', 'a pond'],
    ['Which is the smallest?', 'a puddle', 'a lake', 'the ocean'],
    ['A muddy puddle is what color?', 'brown', 'blue', 'green'],
    ['A lake has what kind of water?', 'fresh water', 'salt water', 'water from the ocean'],
  ],
  'G1-900': [
    ['A chicken starts life as what?', 'an egg', 'a foal', 'a baby born alive'],
    ['A baby horse is called a what?', 'foal', 'chick', 'fry'],
    ['A baby fish is called a what?', 'fry', 'foal', 'chick'],
    ['Which baby drinks its mother’s milk?', 'a foal', 'a chick', 'a fry'],
    ['What hatches from a chicken egg?', 'a chick', 'a foal', 'a duckling'],
    ['Which animal is born alive?', 'a horse', 'a chicken', 'a fish'],
  ],
  'G1-901': [
    ['Which one is a good?', 'a pair of shoes', 'a haircut at a shop', 'a ride on the bus'],
    ['Which one is a service?', 'a haircut', 'a loaf of bread', 'a bike'],
    ['A family has little money. What should they buy first?', 'food they need', 'a new toy', 'a new video game'],
    ['A family has $5. Which two can they buy?', 'bread for $2 and apples for $3', 'a kite for $4 and a book for $3', 'a toy for $6 and bread for $2'],
    ['You want a toy you cannot buy today. What can you do?', 'save money for it', 'take it from the store', 'cry until you get it'],
    ['Why do families make choices when they buy?', 'they cannot buy everything', 'the stores close every night', 'they must spend all of their money'],
  ],
  'G1-902': [
    ['What is the state bird of Texas?', 'the mockingbird', 'the northern cardinal', 'the bald eagle'],
    ['What is the national bird of the United States?', 'the bald eagle', 'the mockingbird', 'the robin'],
    ['What is the state flower of Texas?', 'the bluebonnet', 'the rose', 'the black-eyed Susan'],
    ['Which one is a symbol of Texas?', 'the Alamo', 'the Liberty Bell', 'Uncle Sam'],
    ['What does the Liberty Bell stand for?', 'freedom (liberty)', 'the state of Texas', 'a welcome to America'],
    ['Why is Texas called the Lone Star State?', 'its flag has one star', 'it has no stars', 'its flag has fifty stars'],
  ],
  /* ---------------------------------------------------------------- Grade 2 */
  'G2-885': [
    ['Using both sides of the paper is an example of what?', 'reduce', 'recycle', 'replenish'],
    ['Turning an old jar into a pencil cup is an example of what?', 'reuse', 'reduce', 'recycle'],
    ['Putting soda cans in the recycling bin is an example of what?', 'recycle', 'reuse', 'conserve'],
    ['A soup can is made of what?', 'metal', 'paper', 'plastic'],
    ['Turning off the water while you brush is an example of what?', 'conserve', 'replenish', 'recycle'],
    ['Planting young trees where trees were cut down is an example of what?', 'replenish', 'conserve', 'recycle'],
  ],
  'G2-886': [
    ['Why do people build dams?', 'to store water', 'to grow more trees', 'to stop the rain'],
    ['Why do people build highways?', 'to travel faster', 'to grow more food', 'to store more water'],
    ['Why do people plant crops on grassland?', 'to grow food', 'to get fuel', 'to build homes'],
    ['A forest becomes a field of stumps. What changed the land?', 'clearing land', 'building a dam', 'drilling for oil'],
    ['Trash in a creek harms the fish. What is this?', 'pollution', 'conservation', 'building new homes'],
    ['A park keeps a forest wild. What is this?', 'conservation', 'pollution', 'building a road'],
  ],
  /* ---------------------------------------------------------------- Grade 3 */
  'G3-963': [
    ['In a drought, a pond dries up. What happens to fish that cannot leave?', 'they perish', 'they thrive', 'they move away'],
    ['In a flood, rabbits run to higher ground. What did they do?', 'moved', 'perished', 'thrived'],
    ['After a flood, mosquitoes lay many eggs in the puddles. What did they do?', 'thrived', 'perished', 'moved'],
    ['What does “perished” mean?', 'died', 'grew bigger', 'moved away'],
    ['What does “thrived” mean?', 'did very well', 'died', 'hid in a burrow'],
    ['Why can cactus plants thrive in a drought?', 'they store water', 'they need floods', 'they drink from the river'],
  ],
  'G3-964': [
    ['What is a fossil?', 'the remains or trace of a living thing from long ago', 'a new kind of rock that forms at the bottom of a river today', 'a shiny stone that people dig out of the ground to sell'],
    ['Sea animal fossils are found near Austin. What does this tell us?', 'a sea once covered the land', 'Austin was always a dry desert', 'it once snowed every day'],
    ['Dinosaur tracks are found at Glen Rose. What made them?', 'giant reptiles walking on mud', 'rain falling on soft rock long ago', 'a river of melted ice from the north'],
    ['A mammoth was a giant relative of what animal?', 'the elephant', 'the hippopotamus', 'the rhinoceros'],
    ['Petrified palmwood near Livingston shows the land was once what?', 'a warm, wet forest', 'a cold, icy mountain', 'a dry, sandy desert'],
    ['Ammonites had what kind of shell?', 'a coiled shell', 'a flat, square shell', 'no shell at all'],
  ],
  'G3-965': [
    ['Building homes with thick adobe walls to stay cool is an example of what?', 'adapting', 'modifying', 'polluting'],
    ['Digging canals to bring water to dry fields is an example of what?', 'modifying', 'adapting', 'conserving'],
    ['Why do mountain homes have steep roofs?', 'so heavy snow slides off', 'so rain stays on the roof', 'so birds can nest'],
    ['Why are some wetland houses built on stilts?', 'to stay above the water', 'to see far across the mountains', 'to keep the house warm'],
    ['People on the windy plains build storm shelters. Why?', 'to stay safe from tornadoes', 'to store snow for the summer', 'to keep their cattle in the barn'],
    ['El Paso is in which kind of region?', 'a desert', 'a wetland', 'a rain forest'],
  ],
  'G3-966': [
    ['The Pilgrims came to Plymouth to worship in their own way. What was their reason?', 'religious freedom', 'material well-being', 'security and laws'],
    ['People came to Beaumont after oil was found to get jobs. What was their reason?', 'material well-being', 'religious freedom', 'security and laws'],
    ['Settlers built homes near a fort to be safe. What was their reason?', 'security and laws', 'religious freedom', 'material well-being'],
    ['Families settled near rich soil to grow crops. What was their reason?', 'material well-being', 'security and laws', 'religious freedom'],
    ['Who wrote rules for his Texas colony so families could live in peace?', 'Stephen F. Austin', 'Davy Crockett', 'Sam Houston'],
    ['What is a community?', 'a place where people live, work, and help each other', 'a building where town leaders meet to vote on laws', 'a large storm that moves across the open plains in spring'],
  ],
  'G3-967': [
    ['A family moves from Mexico to San Antonio. What is moving?', 'people', 'goods', 'ideas'],
    ['Trucks carry grapefruit to Dallas. What is moving?', 'goods', 'people', 'ideas'],
    ['Settlers brought their kolache recipe to Texas. What moved?', 'an idea', 'a good', 'a person'],
    ['A port on the Gulf of Mexico helps goods move. Why?', 'ships can carry goods to the world', 'the port keeps all the goods from ever leaving', 'big waves stop all the ships from sailing'],
    ['Steep mountains slow down road building. Does this help movement or make it harder?', 'makes it harder', 'helps', 'it has no effect'],
    ['Why might a family move to a town where relatives already live?', 'the relatives can help them settle', 'the town has no houses or schools for them', 'the relatives want them to leave'],
  ],
  'G3-968': [
    ['A friend offers you a third cupcake. What is a good way to say no?', 'No, thanks. I am full. Let’s go play.', 'Okay, I will eat it even though I am full.', 'Yes, please, and can I have one more after?'],
    ['Sipping soda all day can hurt what?', 'your teeth', 'your eyesight', 'your hair'],
    ['Milk and yogurt help build strong what?', 'bones', 'eyelashes', 'eyebrows'],
    ['A good refusal has a no, a reason, and what else?', 'something else to do', 'a mean word about the food', 'a secret you keep from adults'],
    ['Eating very salty chips every day can be hard on what?', 'your heart', 'your hearing', 'your ankles'],
    ['Why is breakfast important before school?', 'it gives your brain energy to learn', 'it makes you sleepy for the whole day', 'it is only for grown-ups, not for kids'],
  ],
  'G3-969': [
    ['Someone calls you mean names every day. What should you do?', 'say “Stop!” calmly, walk away, and tell a trusted adult', 'call them an even meaner name back so they know how it feels', 'keep quiet about it and never tell any adult or friend'],
    ['You get a mean message online. What should you do?', 'do not answer; save it and show a trusted adult', 'send an even meaner message back so they will stop it', 'share it with all your friends so they can laugh'],
    ['What is cyberbullying?', 'bullying with phones, games, or computers', 'a game you play with friends on a computer', 'a phone or computer that is broken and slow'],
    ['You see a classmate being left out on purpose. What helps?', 'invite them to play and tell a teacher', 'laugh with the others so you fit in too', 'walk away and forget that it ever happened'],
    ['Why should you save a mean message?', 'so a trusted adult can see it', 'so you can read it again every day', 'so you can send it to others later'],
    ['Who is a trusted adult at school?', 'a teacher or the school counselor', 'a stranger you meet online in a game', 'an older kid you just met at recess'],
  ],
};
