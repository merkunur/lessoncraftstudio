/**
 * en-check-items-t4.js — the check cards of the English C3 batch T4 (Kindergarten K-772, K-773; Grade 1 G1-802; Grade 2
 * G2-777, G2-778; Grade 3 G3-841, G3-842; engine and item forms: en-checks.js). The teacher reads the Kindergarten cards
 * aloud; from Grade 1 the child reads each question and its options. One right option per card: every wrong option is one
 * the child could not defend after the lesson. The preschool pages (K-768 … K-771, K-774 … K-776) get no card: they are
 * routine pages, taught and watched, never marked. en-checks.js loads this file beside en-check-items-t3.js.
 */
'use strict';

const row = (p, n) => Array.from({ length: n }, () => p);

module.exports = {
  /* ---------------------------------------------------------------- Kindergarten */
  'K-772': [
    { q: 'Touch each apple and count. How many apples are there?', grid: [row('fruits/apple', 4)], gpx: 40, right: '4', wrong: ['3', '5'] },
    { q: 'Touch each chick and count. How many chicks are there?', grid: [row('farm animals/chick', 3), row('farm animals/chick', 3)], gpx: 40, right: '6', wrong: ['3', '7'] },
    { q: 'Touch each ladybug and count. How many ladybugs are there?', grid: [row('insects and bugs/ladybug', 4), row('insects and bugs/ladybug', 3)], gpx: 36, right: '7', wrong: ['4', '8'] },
    { q: 'Lily counts the bears: 1, 2, 3, 4, 5. How many bears are there?', right: '5', wrong: ['1', '4'] },
    { q: 'Sam touched one car two times as he counted. What went wrong?', right: 'He counted one car twice.', wrong: ['He skipped a car.', 'Nothing went wrong.'] },
    { q: 'When you count, how many numbers does each picture get?', right: 'one number', wrong: ['two numbers', 'no number at all'] },
    { q: 'Touch each cookie and count. How many cookies are there?', grid: [row('bakery/cookie', 5), row('bakery/cookie', 3)], gpx: 34, right: '8', wrong: ['5', '9'] },
  ],
  'K-773': [
    { q: 'Which one is a trusted grown-up?', right: 'your teacher at school', wrong: ['a person you never met', 'a stranger in a car'] },
    { q: 'What does a trusted grown-up do when you talk?', right: 'listens to you', wrong: ['laughs at you', 'tells you to go away'] },
    { q: 'A grown-up asks you to keep a secret, and you feel worried. What can you do?', right: 'Tell a trusted grown-up.', wrong: ['Keep the secret, and never tell anyone.', 'Hide all by yourself.'] },
    { q: 'You fall down on the playground and get hurt. Who can help you?', right: 'the teacher on the playground', wrong: ['a stranger in a car', 'no one, so keep it to yourself'] },
    { q: 'A trusted grown-up ...', right: 'keeps you safe', wrong: ['calls you mean names', 'asks you to keep worried secrets'] },
    { q: 'You tell a grown-up something, but they do not listen. What can you do?', right: 'Tell another trusted grown-up.', wrong: ['Stop telling anyone.', 'Keep it a secret forever.'] },
    { q: 'Grandpa asks you to keep a birthday present for your aunt a surprise. A happy surprise is ...', right: 'OK to keep until her birthday', wrong: ['a secret that should worry you', 'something to tell everyone today'] },
  ],
  /* ---------------------------------------------------------------- Grade 1 */
  'G1-802': [
    ['A timeline shows things in ___ order.', 'time', 'ABC', 'size'],
    ['On a timeline, what goes first?', 'what happened first', 'what happened last', 'what you like best'],
    ['Which came first in your life?', 'being a baby', 'going to first grade', 'learning to read'],
    ['Which came last?', 'starting first grade', 'taking my first steps', 'turning three'],
    ['Put in order: a baby, ___, first grade.', 'preschool', 'high school', 'a grown-up'],
    ['Which one tells about the past?', 'when I was a baby', 'tomorrow', 'next summer'],
    ['Which came first?', 'my first steps', 'my first day of preschool', 'my first day of first grade'],
  ],
  /* ---------------------------------------------------------------- Grade 2 */
  'G2-777': [
    ['In Utqiaġvik, Alaska, the winters are ___.', 'long, dark, and very cold', 'short and hot', 'warm and rainy'],
    ['Which place is on an island with volcanoes?', 'Hilo, Hawaii', 'Oaxaca, Mexico', 'Utqiaġvik, Alaska'],
    ['In Oaxaca, families decorate with orange marigolds on the Day of the Dead to ___.', 'remember people they loved', 'keep warm in the long winter', 'catch fish in the ocean'],
    ['Which one is a way of life (a cultural characteristic) of a place?', 'the food people eat', 'the weather', 'the mountains'],
    ['Which one is the land or weather (an environmental characteristic) of a place?', 'the weather', 'a celebration', 'the food people eat'],
    ['In Hilo, it is warm and it rains on most days, so the land is ___.', 'very green', 'frozen all year', 'dry and sandy'],
    ['Why do houses in Utqiaġvik stand on posts?', 'so a warm house does not melt the frozen ground', 'so cars can park under the houses all winter long', 'so the houses can float on the ocean'],
  ],
  'G2-778': [
    ['Bananas grown in Ecuador come to stores in the United States. What moves?', 'goods', 'people', 'ideas'],
    ['A singer shares a new song online. What moves?', 'ideas', 'goods', 'people'],
    ['The Lee family moves to a new town for Mom’s new job. What moves?', 'people', 'goods', 'ideas'],
    ['Why do bananas come to us from far away?', 'They need warm weather all year.', 'Stores far away are always bigger.', 'Ships need something to carry.'],
    ['Which one can carry news to someone far away in a few seconds?', 'the internet', 'a ship', 'a train'],
    ['Which one is goods, a thing people buy and use?', 'orange juice', 'a song', 'a story'],
    ['Grandma flies across the country. Why does she go?', 'to see her grandchildren', 'to sell bananas', 'to mail a letter'],
  ],
  /* ---------------------------------------------------------------- Grade 3 */
  'G3-841': [
    ['In a fair test, how many things do you change at a time?', 'one, the thing you are testing', 'everything at once', 'nothing at all'],
    ['Max changed the roof and also moved the fan closer. Is it a fair test?', 'No, two things changed.', 'Yes, because the roof is new.', 'Yes, because he used the same fan.'],
    ['What is a failure point?', 'the part that breaks first', 'the last test you do', 'the strongest part of the model'],
    ['In a test, the roof blew off. What is a good next change?', 'tape the roof to the walls', 'move the fan much closer to the house', 'paint the house a new color'],
    ['Why do you test a model again after you change it?', 'to see if the change fixed the problem', 'to make the fan work harder', 'to use up the tape'],
    ['Lucy kept the fan 50 cm away on speed 2 for every test. Why?', 'to make the test fair', 'to make the test faster', 'to use less tape'],
    ['Test 1: the fan was 40 cm away. Test 2: the fan was 20 cm away. What made Test 2 not fair?', 'The fan moved closer.', 'The house was changed.', 'Nothing made it unfair.'],
  ],
  'G3-842': [
    ['A low place on the equator is ___.', 'hot all year', 'cold all year', 'snowy every summer'],
    ['Why is there snow on a very tall mountain all year?', 'The air high up is cold.', 'The mountain is near the equator.', 'The ocean is close.'],
    ['Which spot on a world map is most likely hot all year?', 'a spot on the equator', 'a spot near the North Pole', 'a spot high on a mountain'],
    ['A photo shows waves, a beach, and a lighthouse. Where was it taken?', 'by the ocean', 'in the middle of a desert', 'high on a mountain'],
    ['What does a map key tell you?', 'what the signs on the map mean', 'who made the map', 'how big the paper is'],
    ['What is the equator?', 'an imaginary line around the middle of Earth', 'a long river that runs across the middle of Africa', 'the tallest mountain in Asia'],
    ['Tall green trees and rain almost every day fit a place ___.', 'on the equator', 'near the North Pole', 'high on a snowy mountain'],
  ],
};
