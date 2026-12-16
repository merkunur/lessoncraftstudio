/**
 * en-check-items-tx5.js — the check cards of the English Texas batch TX5 (the last K-3 TEKS lines: Kindergarten
 * K-849 … K-854, Grade 1 G1-895 … G1-897, Grade 2 G2-881 … G2-884, Grade 3 G3-949 … G3-955; engine and item forms:
 * en-checks.js). One right option per card, listed first (the engine shuffles): every wrong option is one the child
 * could not defend after the lesson. Kindergarten cards are read aloud by the teacher. G3-951 (answering in cursive) is
 * performance only: no cards. Checked by qa/verify-curr-en-tx5.js. en-checks.js loads this file beside the other item
 * files.
 */
'use strict';

module.exports = {
  /* ---------------------------------------------------------------- Kindergarten (the teacher reads each card) */
  'K-849': [
    ['Which coin is brown?', 'the penny', 'the dime', 'the quarter'],
    ['Which coin is the smallest?', 'the dime', 'the quarter', 'the nickel'],
    ['Which coin is the biggest?', 'the quarter', 'the penny', 'the dime'],
    ['Which coin has ridges on its edge and is the smallest?', 'the dime', 'the penny', 'the nickel'],
    ['Which one is the name of a coin?', 'nickel', 'button', 'marble'],
    ['Which coin is bigger than a penny and has a smooth edge?', 'the nickel', 'the dime', 'the quarter'],
  ],
  'K-850': [
    ['What do we plant seeds in?', 'soil', 'rocks', 'water'],
    ['What do we drink when we are thirsty?', 'water', 'soil', 'rocks'],
    ['What can we build a strong wall with?', 'rocks', 'water', 'soil'],
    ['What do we give plants from a watering can?', 'water', 'rocks', 'soil'],
    ['What does a farmer grow corn in?', 'soil', 'water', 'rocks'],
    ['What do we put around a campfire to keep the fire in?', 'rocks', 'soil', 'water'],
  ],
  'K-851': [
    ['Who was the first President of the United States?', 'George Washington', 'Stephen F. Austin', 'José Antonio Navarro'],
    ['Who is called the Father of Texas?', 'Stephen F. Austin', 'George Washington', 'Christopher Columbus'],
    ['Who sailed from Spain and reached the Americas in 1492?', 'Christopher Columbus', 'José Antonio Navarro', 'George Washington'],
    ['Who was a Tejano leader born in San Antonio?', 'José Antonio Navarro', 'Christopher Columbus', 'George Washington'],
    ['Who brought families from the United States to live in Texas?', 'Stephen F. Austin', 'Christopher Columbus', 'José Antonio Navarro'],
    ['Who signed the paper that said Texas was free?', 'José Antonio Navarro', 'George Washington', 'Christopher Columbus'],
  ],
  'K-852': [
    ['Leo needs more time to say his words. What do you do?', 'wait and listen', 'say them for him', 'walk away'],
    ['Ana is learning English. What can you do?', 'point to pictures', 'laugh at her', 'stop talking to her'],
    ['Sam uses a wheelchair. Can Sam play with you?', 'yes, play together', 'no, leave him out', 'only if he sits and watches'],
    ['Omar wears a hearing aid. He asks you to say it again. What do you do?', 'say it again', 'shout it at him', 'turn away'],
    ['Is it kind to copy how a friend talks to make others laugh?', 'no', 'yes', 'only at recess'],
    ['Everyone learns in their own way. How do we treat every friend?', 'with kindness', 'with teasing', 'with jokes about them'],
  ],
  'K-853': [
    ['Which food is dairy?', 'milk', 'apple', 'fish'],
    ['Which food is protein?', 'eggs', 'apple', 'banana'],
    ['Which food is a vegetable?', 'carrot', 'turkey', 'yogurt'],
    ['Which snack helps your body grow?', 'an apple', 'a candy bar', 'potato chips'],
    ['Which drink helps your bones grow strong?', 'milk', 'soda', 'fruit punch'],
    ['Which food is a fruit?', 'strawberry', 'broccoli', 'cheese stick'],
  ],
  'K-854': [
    ['A screen makes you feel scared. What do you do first?', 'stop', 'keep watching', 'turn it up'],
    ['A message says, “Keep this a secret.” What do you do?', 'tell an adult', 'keep the secret', 'write back'],
    ['Someone you do not know asks where you live. What do you do?', 'get an adult', 'tell them', 'send a picture'],
    ['Who can help when a screen makes you feel bad?', 'a trusted adult', 'the kids in the game', 'nobody'],
    ['What do you show the trusted adult?', 'the screen', 'your snack box', 'your shoes'],
    ['Kids in a game call you names. Is that okay?', 'no, get help', 'yes, it is fine', 'yes, call them names too'],
  ],

  /* ---------------------------------------------------------------- Grade 1 */
  'G1-895': [
    ['A poster says, “Play outside every day!” What does it help you do?', 'move more', 'eat more candy', 'sit more'],
    ['A cereal box says, “Eat this and be a super hero!” What does it want?', 'for you to buy it', 'for you to drink water', 'for you to play outside'],
    ['Where can you see health messages?', 'on TV, signs and boxes', 'only in a dream you had', 'only on the moon'],
    ['An ad says, “Sit and play all weekend!” What could it make kids do?', 'move less', 'eat more fruit', 'sleep more'],
    ['A TV show shows kids drinking water after soccer. What could it make kids do?', 'drink more water', 'drink more soda pop', 'skip the game'],
    ['What question can you ask about a health message?', '“Will this help my body?”', '“Is the box a pretty color?”', '“Is it loud?”'],
  ],
  'G1-896': [
    ['Something online makes you feel unsafe. What do you do first?', 'stop and do not answer', 'answer the message right away', 'keep playing the game'],
    ['Whom do you go to for help?', 'a trusted adult', 'a stranger online', 'nobody'],
    ['What do you show the adult?', 'the screen', 'your lunch box', 'your shoes'],
    ['Someone online says, “Do not tell anyone.” What do you do?', 'tell a trusted adult', 'keep it a secret', 'send them a photo of you'],
    ['Kids in a chat call you names. What do you do?', 'stop, show and tell an adult', 'call them mean names back', 'keep reading every mean message'],
    ['A player you do not know asks for your address. What do you do?', 'tell an adult', 'type it in and send it', 'ask a friend to answer'],
  ],
  'G1-897': [
    ['You see an open bottle of pills on the floor. What do you do?', 'do not touch it; get an adult', 'count the pills', 'put the pills back in the bottle'],
    ['A grown-up will not wake up and no other adult is home. Whom do you call?', '911', 'a friend', 'nobody'],
    ['What number does an adult call for Poison Help?', '1-800-222-1222', '1-800-555-0199', '1-800-222-2111'],
    ['Which could be poisoning?', 'a child drinking from a cleaner bottle', 'a child drinking from a cold water bottle', 'a child eating an apple'],
    ['Your friend wants to taste pills from a backpack. What do you do?', 'say no and tell an adult', 'taste one with your friend', 'keep it a secret'],
    ['Which is safe?', 'Grandma locks her pills away.', 'The baby chews on a pill bottle.', 'A cleaner is open on the floor.'],
  ],

  /* ---------------------------------------------------------------- Grade 2 */
  'G2-881': [
    ['You do not know five words on one page. What is the book for you right now?', 'too hard for now', 'a just-right book', 'much too easy'],
    ['You do not know two words on one page. What is the book for you?', 'just right', 'too hard for now', 'too easy'],
    ['What does a good reader do during quiet reading?', 'reads the whole time', 'talks to friends nearby', 'walks around the room'],
    ['What do you write in a reading log?', 'the date, book and minutes', 'a list of the toys in your room', 'the names of your friends'],
    ['You finish your book early. What can you do?', 'start another book', 'put your head on the desk', 'walk around the room'],
    ['How can you choose a book you will enjoy?', 'pick a topic you like', 'pick the thickest book', 'pick any book without looking'],
  ],
  'G2-882': [
    ['Who was the first woman to fly a plane alone across the Atlantic Ocean?', 'Amelia Earhart', 'George Washington Carver', 'George Washington'],
    ['Who found many new ways to use peanuts and sweet potatoes?', 'Carver', 'Earhart', 'Columbus'],
    ['What is inventiveness?', 'finding new ways to do things', 'doing just what everyone else does', 'giving up when a job is hard'],
    ['What is individualism?', 'doing what you believe in', 'always copying your friends', 'never trying anything new'],
    ['Why did Carver tell farmers to plant peanuts?', 'to make the soil healthy again', 'to sell them at the circus fair', 'to feed only cows'],
    ['When did Amelia Earhart fly alone across the Atlantic?', '1932', '1492', '1776'],
  ],
  'G2-883': [
    ['What is the Poison Help number?', '1-800-222-1222', '1-800-555-0199', '1-800-222-2111'],
    ['A person will not wake up and cannot breathe well. Whom do you call?', '911', 'Poison Help next week', 'a friend'],
    ['You see spilled pills. What do you do first?', 'get a trusted adult', 'pick them up and put them away', 'taste one to see what it is'],
    ['What could poisoning look like?', 'a person throwing up next to an open cleaner', 'a person eating lunch with friends at a table', 'a person reading a book'],
    ['You call 911. What do you say?', 'where you are and what you see', 'your favorite color and your pet’s name', 'nothing, then hang up'],
    ['Which is safe?', 'Cleaners are in a locked cabinet.', 'A cleaner bottle is open on the floor.', 'Pills are spilled near the baby.'],
  ],
  'G2-884': [
    ['What protects your eyes from bright sun?', 'sunglasses', 'an oven mitt', 'sunscreen'],
    ['Your headphones are very loud. What do you do?', 'turn the volume down', 'turn the volume up', 'press them to your ears'],
    ['Which sense do you protect when you do not sniff cleaners?', 'smell', 'hearing', 'sight'],
    ['What protects your hand from a hot pan?', 'an oven mitt', 'a pair of sunglasses', 'goggles'],
    ['Which sense do you protect when you wear sunscreen?', 'touch', 'taste', 'hearing'],
    ['Fireworks are booming close by. What do you do?', 'cover your ears', 'move closer to see', 'shout louder'],
  ],

  /* ---------------------------------------------------------------- Grade 3 */
  'G3-949': [
    ['How much water does a bathtub hold? What do you measure?', 'liquid volume', 'weight', 'length'],
    ['How heavy is a pumpkin? What do you measure?', 'weight', 'liquid volume', 'length'],
    ['Which unit measures liquid volume?', 'liters', 'pounds', 'kilograms'],
    ['Which unit measures weight?', 'pounds', 'gallons', 'cups'],
    ['Which tool measures how heavy something is?', 'a scale', 'a measuring cup', 'a ruler'],
    ['Which tool measures how much milk to pour?', 'a measuring cup', 'a scale', 'a measuring tape'],
  ],
  'G3-950': [
    ['What can you read to learn what a chapter book is about?', 'the back cover', 'the page numbers', 'the last page'],
    ['You do not know six words on the first page. What is the book for you right now?', 'too hard for now', 'a just-right book', 'much too easy'],
    ['You liked the first book of a series. What could you read next?', 'the next book of the series', 'a dictionary from the library', 'the same page again'],
    ['How long should you read on your own each time?', '20 minutes or more', '1 minute', 'until the first picture'],
    ['What do you write in a reading log?', 'the date, book, minutes and your thinking', 'only the colors of each book cover you see', 'a list of the snacks you ate today'],
    ['You forget what happened in your book after a break. What can you do?', 'reread the part you read last', 'skip to the final chapter', 'quit the book and pick another'],
  ],
  'G3-952': [
    ['Who wrote Little House on the Prairie?', 'Laura Ingalls Wilder', 'Tomie dePaola', 'Kadir Nelson'],
    ['Who painted a family making tamales?', 'Carmen Lomas Garza', 'Laura Ingalls Wilder', 'Kadir Nelson'],
    ['Who retold The Legend of the Bluebonnet?', 'Tomie dePaola', 'Carmen Lomas Garza', 'Laura Ingalls Wilder'],
    ['Whose book We Are the Ship tells about the Negro Leagues?', 'Kadir Nelson', 'Tomie dePaola', 'Laura Ingalls Wilder'],
    ['What is cultural heritage?', 'what a community passes on', 'the newest toy in a store', 'what one person eats for lunch'],
    ['How do writers and artists help a community?', 'they keep its stories alive', 'they make people forget the past', 'they build all of its roads'],
  ],
  'G3-953': [
    ['Which is a sign of poisoning?', 'throwing up next to an open bottle', 'a loose tooth that wiggles when you eat', 'a happy smile'],
    ['A person will not wake up. Whom do you call?', '911', 'a friend', 'Poison Help next week'],
    ['What is the Poison Help number?', '1-800-222-1222', '1-800-555-0199', '1-800-222-2111'],
    ['What do you do with the container?', 'keep it to show the helper', 'throw it away in the trash can', 'pour out what is left'],
    ['Should you give the person food or drink right away?', 'only if the expert says to', 'yes, lots of water right away', 'yes, a big meal'],
    ['What do you tell the 911 helper?', 'where you are and what you see', 'your name and your favorite color', 'nothing'],
  ],
  'G3-954': [
    ['Which system has the heart and blood vessels?', 'circulatory', 'skeletal', 'respiratory'],
    ['Which system has the lungs and windpipe?', 'respiratory', 'muscular', 'circulatory'],
    ['What is the job of the skeletal system?', 'to hold up and protect the body', 'to pump blood all around the body', 'to bring air in and let it out'],
    ['What do muscles do to move the body?', 'they pull on bones', 'they pump air into the lungs', 'they carry blood'],
    ['Where are your lungs?', 'in your chest, inside your ribs', 'in your belly, below your hips', 'in your head, just behind your eyes'],
    ['What protects your brain?', 'the skull', 'the windpipe', 'the lungs'],
  ],
  'G3-955': [
    ['What is mental health?', 'how we think, learn and feel', 'how tall and strong our bodies grow', 'how fast we run'],
    ['What is social health?', 'how we get along with others', 'how strong our bones and muscles are', 'how well we see'],
    ['Which is a harmful effect on mental health?', 'trouble remembering things', 'fights with a best friend', 'a team that stops trusting you'],
    ['Which is a harmful effect on social health?', 'fights with family members', 'trouble paying attention in class', 'feeling worried all day'],
    ['What can breathing in sprays or glue do?', 'hurt the brain and memory', 'make the brain stronger', 'help you learn much faster'],
    ['A friend offers you a vape. What is a healthy choice?', 'say no and tell a trusted adult', 'try it once just to see what it is like', 'keep it a secret'],
  ],
};
