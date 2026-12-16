'use strict';
/**
 * Teacher notes, English: the preschool theme lessons of the Texas batch TX6 (English E5 Texas pre-K, 2026-12-16;
 * placed by scripts/units/year/place-ready-e5.en.curriculum-tx6.js). One note per lesson, for the 22 new pre-K page
 * types K-870 to K-891 (Level Set ycj; points added by scripts/units/year/add-points-tx6.en.js; K-882 joins
 * K:write-my-name, K-887 K:me-and-a-friend). Every note was written from what the handed-out pages print (each
 * published copy rebuilt with its own seed, lcs-stage-d/stage-f/curr-en/tx6/TEXT-DUMP.md for the levels). A note fits
 * its sheet of the teacher guide: at most 1,900 letters, the routine included. Preschool notes: the teacher reads
 * everything aloud; the routines are circle time, centers, songs and real things. K-891 (the U.S. and Texas flags) is
 * a Texas page; its note says how a class outside Texas uses it.
 */
module.exports = {
  loc: 'en',
  points: {
    // ---------------------------------------------------------------- September
    'K:voice-that-fits#p-school': {
      title: `School: Inside Voice, Outside Voice`,
      objective: `Children choose the voice that fits the place and the listener: a whisper by a sleeping baby or in the library, an inside voice in the classroom, an outside voice on the playground. On the second page they also choose the words that fit a friend and the principal.`,
      routine: `Show three voices with a puppet: a whisper, an inside voice, an outside voice. Say "Good morning!" in each. Then name a place ("the library", "the playground", "a baby is sleeping"); children answer in the voice that fits. Take a voice walk: whisper past the library, inside voice in the hall, outside voice at recess.`,
      week: [
        `Puppet voices: say "Good morning!" in a whisper, an inside voice and an outside voice.`,
        `Voice game: name a place; children answer in the voice that fits it.`,
        `Inside Voice page, level 1: circle the voice for a sleeping baby, a soccer game, the teacher.`,
        `Voice walk: whisper by the library, inside voice in the hall, outside voice at recess.`,
        `Level 3 page: who and where; then greet a friend and the principal in the words that fit.`,
      ],
      check: `Chooses a whisper, an inside or an outside voice to fit the place`,
      note: {
        mistake: `Children think a louder voice is always better outside, even with a teacher right next to them. Some whisper everywhere once they learn the word. Many use the same words for a friend and for the principal.`,
        words: `Say: "Who is there? Where are we? Then pick the voice." Ask: "Is the baby sleeping? Then which voice?" Read each card and the three voices aloud; children circle one. On page 2 read both speech bubbles: "Hi, Sam! Want to play?" and "Good morning, Mr. Diaz."`,
        watch: `Page 1 (level 1) has three places: a sleeping baby (whisper), a soccer game outside (outside voice), the teacher in class (inside voice). Page 2 (level 3) asks who and where: a friend in the library, a friend far away, the teacher next to you outside. Note who changes voice for the listener.`,
      },
    },
    'K:our-two-flags#p-school': {
      title: `School: Our Two Flags`,
      objective: `Children tell the United States flag (many stars and stripes) from the Texas flag (one big star; blue, white and red) and say where they see the two flags. Outside Texas, the class learns the United States flag the same way and puts its own state flag beside it.`,
      routine: `Show the United States flag and the Texas flag (or your own state's flag). Children say what they see: "many stars", "one big star", "stripes". Play "Show Me": name a flag; children point to it. Walk the school to find the flags: by the office, in the classroom, outside on the pole.`,
      week: [
        `Look at two flags: count the colors; find the many stars and the one big star.`,
        `Show Me: name a flag; children point to the right one.`,
        `Our Two Flags page: circle the flag the teacher names; tell where you see our two flags.`,
        `Flag walk: find the flags at school and say which one each is.`,
        `Color a flag: blue, white and red; hold it up when the class names it.`,
      ],
      check: `Points to the United States flag and the Texas (state) flag when named`,
      note: {
        mistake: `Children call every flag with a star the Texas flag, or mix the two because both are red, white and blue. Some pick the checkered racing flag or the pennant because they like its shape.`,
        words: `Say: "This flag has many stars and many stripes: the United States flag. This flag has one big star: the Texas flag." Ask: "How many stars? Many or one?" Read each line on the page aloud: "Circle the United States flag." "Circle the Texas flag."`,
        watch: `The page shows four flags in each row: the United States flag, the Texas flag, a pennant and a checkered flag. The child circles the one you name, then tells a friend where they see our two flags. Outside Texas, name the Texas flag as one state's flag and show your own state's flag.`,
      },
    },
    'K:put-materials-back#p-school': {
      title: `School: Where Does It Live? Clean-Up Time`,
      objective: `Children put each classroom material back where it lives (paint brushes, glue, books, blocks) and carry scissors safely: walking, with the points down.`,
      routine: `Label the bins with the same pictures as the page. At clean-up time, hold up one thing ("Where does the glue live?"); a child puts it in its bin. Practice carrying scissors: closed, points down, walking. Sing a clean-up song while everyone puts their own things back.`,
      week: [
        `Tour the room: find the bin with the picture of each thing.`,
        `Where Does It Live? Hold up one thing; a child puts it in its bin.`,
        `Carry scissors: closed, points down, walking; each child shows it.`,
        `Clean-Up Time page: draw a line from each thing to its bin; circle the safe way.`,
        `Clean-up song: everyone puts their own things back; check the bins together.`,
      ],
      check: `Puts materials back in their bins and carries scissors with the points down`,
      note: {
        mistake: `Children draw a line to the bin across from the thing, not to its own bin. Some run with scissors to be fast. Many put everything in the nearest bin.`,
        words: `Say: "Every thing has a home. Where does it live?" Ask: "What is in this bin? Does the glue live here?" Read each thing and each bin aloud: "paint brushes", "the paint cup". For scissors, say: "Walk, points down."`,
        watch: `The page has four things (paint brushes, glue, books, blocks) and four bins in a mixed order, then two children with scissors: one walks with the points down, one runs with them up. Check that each line ends at the right bin. Note who cleans up without being told.`,
      },
    },
    'K:write-my-name#p-all-about-me': {
      title: `All About Me: My Name`,
      objective: `Children trace, copy and then write their own first name, color its first letter in the alphabet and find its other letters. They say how they write today: scribbles, pretend letters, letters or my name.`,
      routine: `Make a name card for every child. At circle, hold up a card: the child stands, says their name and the class claps it. Children find their card on the table each morning. Make names with letter tiles or play dough, then write them in sand or with a finger on a friend's back.`,
      week: [
        `Name cards: hold one up; the child stands and the class claps the name.`,
        `My Name page, level 1: trace your name, copy it and color its first letter.`,
        `Letter tiles: build your name from your name card.`,
        `My Name page, level 2: copy your name, then write it all by yourself.`,
        `Find your letters: circle the letters of your name in the classroom alphabet.`,
      ],
      check: `Writes their first name with the letters in order`,
      note: {
        mistake: `Children write the letters in a jumble, all capitals, or mirror one letter. Some write only the first letter. Many start at the right or at the bottom.`,
        words: `Say: "Your name starts with a big letter. Then come the small letters, in order." Ask: "What is your first letter? What comes next?" Write each child's name in the box at the top before the page goes out. Read every line aloud.`,
        watch: `Page 1 (level 1): your name to trace, a row to copy it, the alphabet to color its first letter, and "How I write today: scribbles, pretend letters, letters, my name." Page 2 (level 2): copy, then write it alone, and circle its other letters. Note what each child circles each time.`,
      },
    },
    'K:me-and-a-friend#p-all-about-me': {
      title: `All About Me: Like Me, Different From Me`,
      objective: `Children tell what is the same and what is different about two children and about themselves and a friend: hair, clothes, how we say hello at home and what we eat for breakfast. All of it is good.`,
      routine: `Pair children. Partners look at each other: "Is our hair the same color? Our shirts?" Each pair tells the class one thing that is the same and one that is different. Say hello in the languages of the class. Make a breakfast graph: what did you eat today?`,
      week: [
        `Partner look: find one thing that is the same and one thing that is different.`,
        `Like Me page, level 1: circle same or different for two children; draw you and a friend.`,
        `Hello circle: say hello in the languages of our families.`,
        `Like Me page, level 2: same or different, your hello at home, your breakfast.`,
        `Breakfast graph: each child adds a picture; find who ate the same.`,
      ],
      check: `Tells one thing that is the same and one that is different about a friend`,
      note: {
        mistake: `Children say "different" means "wrong" or "not nice". Some only see clothes and miss hair, language or food. Many say every pair is the same because they are friends.`,
        words: `Say: "Friends can be the same in some ways and different in others. Both are good." Ask: "Is the hair the same color? Is the shirt the same?" Read each row aloud and every hello on page 2: "Hello! Nǐ hǎo! Xin chào! Namaste!" Add the hellos of your class that the page does not show, such as "¡Hola!"`,
        watch: `Page 1 (level 1): Ana and Rosa, three rows (hair color, hair style, shirt color), then two boxes to draw you and a friend. Page 2 (level 2): Ben and Omar, then "How do you say hello at home?" and a breakfast row to circle. The same-or-different rows have one answer; the drawing, the hello and the breakfast are the child's own.`,
      },
    },
    'K:feelings-and-what-helps#p-feelings': {
      title: `Feelings: One Moment, Two Feelings`,
      objective: `Children see that two children can feel differently about the same thing (a big dog: one is happy, one is scared), tell why, and choose what helps with a big feeling.`,
      routine: `Act out one moment with two puppets: a big dog runs up. One puppet smiles ("I love dogs!"), one hides ("I am scared!"). Ask: "Same dog. Why do they feel different?" Children show each face. Then act out a big feeling and two choices: telling a grown-up or throwing toys. Children give a thumbs-up to what helps.`,
      week: [
        `Two puppets, one dog: one is happy, one is scared; tell why.`,
        `Feelings faces: show happy, sad and scared; tell a time you felt each.`,
        `One Moment page: circle how each child feels; circle what helps when you feel sad.`,
        `Thumbs up or down: act out a big feeling and a choice; is it helping?`,
        `Feelings circle: "When I feel sad, I ..." Each child names what helps.`,
      ],
      check: `Tells that two children can feel differently about the same thing`,
      note: {
        mistake: `Children think everyone feels what they feel ("Dogs are fun, so Mia is happy"). Some pick the face they like best, not the one the story shows. Many think a big feeling is bad.`,
        words: `Say: "The same thing can make two friends feel different. Both feelings are OK." Ask: "How does Sam feel? How does Mia feel? Why?" Read each story aloud, then the three faces: happy, scared, sad. Read both cards for what helps.`,
        watch: `The page has two moments: a big dog (Sam happy, Mia scared) and a tall slide (Kim happy, Ben scared), then "When you feel sad, what helps?" with two cards: tell a grown-up, or throw the toys. Note who tells why a friend feels another way.`,
      },
    },
    'K:my-day#p-family': {
      title: `Family: My Day, Morning, Afternoon, Night`,
      objective: `Children tell when in the day they do things: breakfast in the morning, the park after school in the afternoon, bed at night. On the second page they also tell what comes before lunch and color their birthday month.`,
      routine: `Make a day line on the floor with three signs: morning (sun coming up), afternoon (sun high), night (moon). Name an activity ("eat breakfast", "go to bed", "play after school"); children walk to its sign. Children tell one thing their family does in the morning and at night.`,
      week: [
        `Day line: walk to morning, afternoon or night for each activity.`,
        `My Day page, level 1: circle when Leo eats breakfast, plays at the park, sees the moon.`,
        `Our day: put picture cards of the school day in order; find lunch.`,
        `My Day page, level 3: Leo's day, what comes before lunch, your birthday month.`,
        `Family share: one thing my family does in the morning and one at night.`,
      ],
      check: `Says morning, afternoon or night for an activity of the day`,
      note: {
        mistake: `Children call any time "today" or say "yesterday" for the morning. Some say night for anything dark (a storm). Many mix afternoon and evening.`,
        words: `Say: "Morning: the sun comes up. Afternoon: after lunch and after school. Night: the moon is out and we sleep." Ask: "When do you eat breakfast?" Read each line about Leo aloud, then the three words. Read every month name on page 2.`,
        watch: `Page 1 (level 1): Leo eats breakfast, plays at the park after school, looks at the moon. Page 2 (level 3): Leo rides the bus, puts on pajamas, rides his bike after school, then "Which comes before lunch?" and twelve months to color one. Note who uses the time words on their own.`,
      },
    },
    // ---------------------------------------------------------------- October
    'K:same-or-different-words#p-farm': {
      title: `Farm: Same or Different? Listen to the Words`,
      objective: `Children hear two spoken words and tell whether they are the same (hen, hen) or different (van, fan). On the second page, two pictures differ in one sound (coat, goat) and children circle the one they hear.`,
      routine: `Hold a card in front of your mouth so children listen and do not lip-read. Say two farm words: "hen ... hen", "hen ... pen". Children give a thumbs-up for the same and wiggle their fingers for different. Then hold up a goat and a coat; say one word; children point to it.`,
      week: [
        `Thumbs-up game: "hen ... hen" same; "hen ... pen" different.`,
        `Same or Different page, level 1: listen to two words; circle same or different.`,
        `Farm pairs: goat or coat, hen or pen; point to the one you hear.`,
        `Level 3 page: the words sound almost the same; circle the one you hear.`,
        `Silly farmer: the puppet says the wrong word ("a coat says baa"); children fix it.`,
      ],
      check: `Tells whether two spoken words are the same or different`,
      note: {
        mistake: `Children say "same" when two words rhyme (bat, hat) or look at your mouth instead of listening. Some circle the picture they like. Many hear only the end of the word.`,
        words: `Say: "Listen to the whole word. Is it the same, or did one sound change?" Ask: "What was different? The first sound?" Say each pair twice, slowly, with your mouth hidden. For page 2, name both pictures first, then say one word.`,
        watch: `Page 1 (level 1) has four pairs to say: bee ... key, hen ... hen, bat ... bat, van ... fan (different, same, same, different). Page 2 (level 3) has five picture pairs: hat or bat, bee or key, pen or hen, bear or pear, coat or goat; say hat, key, hen, bear, goat.`,
      },
    },
    // ---------------------------------------------------------------- November
    'K:keep-trying#p-construction': {
      title: `Construction: I Keep Trying`,
      objective: `Children hear a story of a block tower that falls and a girl who tries another way. They choose the words that help them keep trying ("Not yet." "I can try another way.") and tell about a hard thing they kept at.`,
      routine: `Build a tall tower of blocks at circle until it falls. Ask: "What can we do now?" Children suggest a new way (big blocks at the bottom) and try it. Teach the keep-trying words with a hand sign: "Not yet!" "I can try another way." "I can ask for help." Use them all week in the block center.`,
      week: [
        `Falling tower: build until it falls; children say what to try next.`,
        `Keep-trying words: "Not yet!" "I can try another way." "I can ask for help."`,
        `I Keep Trying page: listen to Mia's story; circle the keep-trying words; draw your own.`,
        `Block center: build a bridge; use the keep-trying words when it falls.`,
        `Brave share: children tell a hard thing they kept trying to do.`,
      ],
      check: `Says a keep-trying word and tries again when a task is hard`,
      note: {
        mistake: `Children circle every speech bubble, or the ones that sound strong ("I quit."). Some think trying again means doing the same thing again. Many draw something easy, not something hard.`,
        words: `Say: "When it is hard, we say: Not yet! Then we try another way." Ask: "What does Mia do when the tower falls? What can she say?" Read the story, one line for each picture, then read every speech bubble aloud before children circle.`,
        watch: `The page has Mia's four-picture story (the tower falls; big blocks at the bottom; it stands), four speech bubbles ("I give up." "I can try another way." "Not yet." "I quit.") and a box to draw a hard thing. Two bubbles are right. Note who uses the words in play.`,
      },
    },
    'K:say-it-right#p-pets': {
      title: `Pets: Say It Right, One or More?`,
      objective: `Children hear and say the right word forms aloud: one or more than one (one mouse, two mice; one foot, two feet), what happened yesterday (she jumps, she jumped), her or his, and they.`,
      routine: `Hold up one toy pet, then two: "one dog, two dogs; one mouse, two mice." Children say the whole sentence back. Play "Yesterday": do an action (jump); children say "Yesterday we jumped." Then give a toy car to a girl puppet: "her car"; to a boy puppet: "his car"; two puppets jump: "They jump." Children answer in whole sentences.`,
      week: [
        `One or more: one dog, two dogs; one mouse, two mice; say each one back.`,
        `Say It Right page, level 1: listen; circle one or more than one.`,
        `Yesterday game: jump, then say "Yesterday we jumped."; bake, "Yesterday we baked."`,
        `Level 2 page: one or more, then finish "Yesterday she ..." aloud.`,
        `Level 3 page: one or more, yesterday, then her car and they jump.`,
      ],
      check: `Says one and more than one (mice, feet) and "jumped" for yesterday`,
      note: {
        mistake: `Children say "mouses", "foots" or "gooses", or "yesterday she jump". Some circle the picture with more things even when you say one. Many say "him car" or "her is jumping".`,
        words: `Say the model, then: "Now you say the whole sentence." Ask: "One or more? Listen: mice." Read each line once ("Circle the mouse." "Circle the dogs."); children circle. For "Today: She bakes. Yesterday she ...", children finish aloud: "baked."`,
        watch: `Page 1 (level 1): foot, dogs, mouse, turtle. Page 2 (level 2): cat, mice, foot, dogs, then "She bakes" and "She jumps" to say for yesterday. Page 3 (level 3): dogs, goose, "baked", then her car and "They jump." When a child says "two mouses," say it back the right way ("Yes, two mice!"); never correct with "No."`,
      },
    },
    'K:class-thank-you-note#p-thanksgiving': {
      title: `Thanksgiving: Our Class Thank-You Note`,
      objective: `The class writes thank-you notes together. Each child gives an idea by drawing or saying it, then helps make the note better: add a word, take one out, change the order, fix a capital letter.`,
      routine: `Talk about thank you: "Who helps us at school?" Write a class note on chart paper: "To ___, Thank you for ___, From ___." Each child says or draws an idea; write the ones the class picks, saying each word as you write it. Read the note back; ask: "Should we add a word? Take one out?" Change it with the class.`,
      week: [
        `Who helps us? Name the helpers at school; choose who gets our note.`,
        `Thank-You page, level 1: draw your idea for our note to the cafeteria cook.`,
        `Shared writing: write the note on chart paper; read it back together.`,
        `Thank-You page, level 3: our note to the school nurse; circle how we made it better.`,
        `Give the notes: read them to the cook and the nurse; tell how they felt.`,
      ],
      check: `Gives an idea for the class note and helps make it better`,
      note: {
        mistake: `Children copy a friend's idea or draw a turkey with no link to the helper. Some think a note is finished once it is written. Many do not see a capital letter.`,
        words: `Say: "Writers make their writing better. We can add a word, take one out, or change the order." Ask: "What do we want to thank them for?" Read the frame aloud: "To ___, Thank you for ___, From ___." Read every circle choice and both names on the last part.`,
        watch: `Page 1 (level 1): a note to our cafeteria cook, Mr. Lopez, and a box for my idea. Page 2 (level 3): a note to our school nurse, Ms. Kim, my idea, four ways we made it better, then "ms. Kim" or "Ms. Kim" and "From Room 4" or "from Room 4": circle the capital.`,
      },
    },
    // ---------------------------------------------------------------- December
    'K:pretend-bakery#p-cooking-baking': {
      title: `Cooking and Baking: Our Pretend Bakery`,
      objective: `Children play store in the class bakery: they take a role (baker, shopper or cashier), pay one play coin for each dot and tell a need (milk) from a want (a cookie).`,
      routine: `Set up a bakery corner with play bread, cupcakes, cookies, a cash register, play coins and bags. Children take roles. The shopper chooses, the cashier says the price ("Three dots, three coins"), the shopper pays one coin for each dot, and the cashier says "Thank you!" Change roles each day.`,
      week: [
        `Plan our bakery together: what we will sell, price tags with dots, who is baker, shopper and cashier.`,
        `Play bakery: pay one coin for each dot; the cashier says "Thank you!"`,
        `Bakery page: circle your role; color one coin for each dot; circle the need.`,
        `Need or want? Sort pictures: milk, bread, a cookie, a toy.`,
        `Bakery day: change roles; tell the class what you bought.`,
      ],
      check: `Pays one coin for each dot and tells a need from a want`,
      note: {
        mistake: `Children pay all their coins at once or one coin for any price. Some think a want is bad. Many call anything they like a need.`,
        words: `Say: "A need is something we must have. A want is nice to have." Ask: "How many dots? Then how many coins?" Read the three roles aloud, then each thing on the shopping card, then milk and cookie.`,
        watch: `The page has the three roles to circle, a shopping card with a cupcake and bread (pay one coin for each dot), and milk or a cookie: the need is milk. Note who counts one coin for each dot.`,
      },
    },
    'K:label-first-sounds#p-space': {
      title: `Space: Label It, First Sounds`,
      objective: `Children say a space word, hear its first sound and write that letter as a label: A for astronaut, M for moon, R for rocket, S for sun. They use the class letter bank at the top.`,
      routine: `Show space pictures one at a time. Say the word slowly, stretching the first sound ("mmmoon"). Children say the sound and find its letter on the alphabet wall. Make labels for a class space scene: each child writes one letter on a sticky note and sticks it on the picture.`,
      week: [
        `Stretch it: "mmmoon"; children say the first sound and find its letter.`,
        `Letter hunt: find A, M, R and S on the alphabet wall.`,
        `Label It page: say each word; write the letter of its first sound.`,
        `Space scene: write one first letter on a sticky note and label a picture.`,
        `Label your drawing: draw a space thing and write its first letter.`,
      ],
      check: `Writes the letter of a word's first sound as a label`,
      note: {
        mistake: `Children write a letter they know well, or the last sound, instead of the first sound. Some write the same letter under every picture. Many copy the letters of the bank in order.`,
        words: `Say: "Say the word slowly. What sound comes first?" Ask: "Mmmoon. What is the first sound? Which letter makes it?" Read the letters of the bank aloud: A, H, L, M, P, R, S. Name each picture before children write.`,
        watch: `The page shows four pictures (an astronaut, the moon, a rocket, the sun) with a box for each, and the letter bank A H L M P R S. Answers: A, M, R, S. A letter in mirror form is fine at this age. Note who hears the first sound without help.`,
      },
    },
    'K:digital-tools-safely#p-space': {
      title: `Space: Our Tablet Time`,
      objective: `Children name digital tools and what they help us do (headphones: listen to a story; a computer: type letters), follow the tablet steps with the teacher and tell a grown-up when something scary pops up.`,
      routine: `Show real tools: headphones, a computer, a tablet, a camera. Children name each and say what it helps us do. Teach the tablet steps with a picture card: ask a grown-up first, open only what the teacher opens, tap and drag with one finger, close it when we are done. In small groups, open one learning app or sheet together.`,
      week: [
        `Tool show: name headphones, a computer, a tablet and a camera.`,
        `What does it do? Match each tool to listening, typing or taking a photo.`,
        `Tablet Time page: draw lines; color a star for each tablet step; circle "tell".`,
        `Tablet groups: follow the steps and open one learning app with the teacher.`,
        `Safe screens: practice "Something scary? Tell a grown-up!"`,
      ],
      check: `Names a digital tool and follows the tablet steps with an adult`,
      note: {
        mistake: `Children tap everything at once or open other apps. Some keep a scary picture a secret. Many think headphones are for talking.`,
        words: `Say: "First, ask a grown-up. Then open only what the teacher opens." Ask: "What do headphones help us do?" Read each tool and each job aloud, then each tablet step. Say: "If something scary or strange pops up, tell a grown-up. Never keep it a secret."`,
        watch: `The page has two tools (headphones, a computer) to join to their jobs, the four tablet steps with a star each, and "Something scary pops up. What do you do?": tell a grown-up, not keep a secret. Note who follows each step on a real tablet.`,
      },
    },
    // ---------------------------------------------------------------- January
    'K:count-to-30#p-winter': {
      title: `Winter: Count to 30`,
      objective: `Children count aloud with the class, first to 20, then to 30, touching one circle for each number on a winter path and coloring 10, 20 and 30.`,
      routine: `Count every morning at the calendar: to 20 first, then to 30. Use a counting song that goes past 20. Line up 30 paper snowflakes on the floor; children walk the path and count each step. Clap on 10, 20 and 30. Count on from 11: start in the middle and keep going.`,
      week: [
        `Calendar count: count to 20 together; clap on 10 and 20.`,
        `Count to 30 page, level 1: touch each circle to 20; color 10 and 20.`,
        `Snowflake path: walk and count 30 snowflakes on the floor.`,
        `Level 2 page: count to 30 with your teacher; color 10, 20 and 30.`,
        `Count on: start at 11 and keep counting; everyone claps on 20 and 30.`,
        `Mitten count: count 30 paper mittens on the clothesline together.`,
        `Count on from 15: start at 15 and count to 30; touch a snowflake for each number.`,
        `Counting song past 20: sing it and hold up a finger card at 20 and 30.`,
        `Partner count: one partner counts to 30, the other touches the path.`,
        `Calendar count alone: a few children count to 30 by themselves.`,
      ],
      check: `Counts aloud from 1 to 30 in order`,
      note: {
        mistake: `Children jump from twenty to thirty ("nineteen, twenty, thirty"), or say "twenty-ten" after twenty-nine. Some count faster than they touch. Many stop at 20.`,
        words: `Say: "After nineteen comes twenty. After twenty-nine comes thirty." Ask: "What comes after 20? 21, 22 ..." Count each row aloud with the class first, slowly, then let children count alone. Read the stars at the bottom: "to 10, to 20, to 30".`,
        watch: `Page 1 (level 1) is a path of 20 circles; children touch each and color 10 and 20. Page 2 (level 2) is a path of 30; they color 10, 20 and 30, then color a star for each number they reached alone. Note who counts past 20 by themselves.`,
      },
    },
    // ---------------------------------------------------------------- February
    'K:write-for-a-reason#p-post-office': {
      title: `Post Office: Write It My Way`,
      objective: `Children write with marks or letters for a reason: a card for a friend, a sign for the bakery, a list, a label. They start at the green dot, go left to right, end with a period or a question mark and tell what their writing says.`,
      routine: `Show real writing for different reasons: a birthday card, a store sign, a shopping list, a label on a box. Ask: "Why did someone write this?" Set up a writing center with cards, envelopes and sticky notes. Children write and "mail" a card in the class mailbox; the teacher writes what it says under it.`,
      week: [
        `Why do we write? Look at a card, a sign, a list and a label.`,
        `Write It My Way page, level 1: a card for a friend and a sign; start at the green dot.`,
        `Writing center: write a card and mail it in the class mailbox.`,
        `Level 2 page: write for four reasons: a card, a list, a sign, a label.`,
        `Author share: each child reads a card; the teacher writes what it says.`,
      ],
      check: `Writes marks or letters left to right and tells what they say`,
      note: {
        mistake: `Children start in the middle or at the right side. Some draw only and do not write. Many put a dot in every word or no end mark.`,
        words: `Say: "Start at the green dot. Go this way, left to right." Ask: "What does your card say? Which end mark: a period or a question mark?" Read each box aloud ("A card for a friend", "A sign for our bakery") and write what the child tells you under "It says".`,
        watch: `Page 1 (level 1) has two boxes, a card and a sign, each with a green start dot and "My end mark: . ?". Page 2 (level 2) has four: a card, a list, a sign, a label. Scribbles, mock letters and letters are all writing; there is no wrong answer. Note where each child starts.`,
      },
    },
    'K:solve-a-toy-problem#p-friendship-valentines': {
      title: `Friendship: Two Friends, One Toy`,
      objective: `Children choose a fair way when two friends want one toy: take turns, use a sand timer or ask a grown-up for help, not grab it or yell "Mine!". They act a fair way out with a partner.`,
      routine: `Act out a problem with two puppets and one toy car: both pull. Stop: "What can they do?" Children suggest a fair way. Show a sand timer: one plays until the sand runs out, then switch. Partners act out a fair way with a real toy. Praise fair ways you see in play all week.`,
      week: [
        `Puppet problem: two puppets, one toy; children suggest a fair way.`,
        `Sand timer: one plays until the sand runs out, then switch.`,
        `Two Friends page: circle the fair way for each problem.`,
        `Act it out: partners show a fair way with a real toy.`,
        `Friend circle: tell a time you shared or took turns.`,
      ],
      check: `Chooses a fair way to share a toy or asks a grown-up for help`,
      note: {
        mistake: `Children think the one who had it first always keeps it. Some think asking a grown-up is "telling on" a friend. Many pick grabbing when the picture shows a happy face.`,
        words: `Say: "When two friends want one toy, we find a fair way." Ask: "Is that fair? How would each friend feel?" Read each card aloud: "Grab the toy away." "Use a sand timer." "Ask a grown-up to help." "Yell, Mine! and keep it."`,
        watch: `The page has two problems, each with two cards to choose from: grab it or use a sand timer; ask a grown-up or yell "Mine!". The fair ways are the sand timer and asking a grown-up. Note who uses a fair way in real play.`,
      },
    },
    // ---------------------------------------------------------------- March
    'K:two-words-make-one#p-plants-gardens': {
      title: `Plants and Gardens: Two Words Make One`,
      objective: `Children put two spoken words together into one new word with pictures and gestures: rain + coat = raincoat, sun + flower = sunflower. They say the new word and circle its picture.`,
      routine: `Hold up one fist and say "sun", the other and say "flower"; bring them together: "sunflower!" Children do it with you. Use garden words: rain + coat, sun + flower, rain + bow, star + fish. Show a real sunflower or a raincoat. Ask children to take a word apart too: "raincoat: rain ... coat."`,
      week: [
        `Two fists: "sun ... flower" together makes "sunflower".`,
        `Garden words: rain + coat, rain + bow; say the new word.`,
        `Two Words Make One page: say each new word; circle its picture.`,
        `Take it apart: "raincoat" is "rain" and "coat"; children clap each part.`,
        `Word garden: draw one new word on a paper flower.`,
      ],
      check: `Puts two words together into a compound word (sun + flower)`,
      note: {
        mistake: `Children circle one of the two parts (the sun) instead of the new word. Some say the words in the wrong order ("flowersun"). Many add a third word.`,
        words: `Say: "Two words make one new word!" Ask: "Sun ... flower. What is the new word?" Point to each picture, say the two words, then bring your fists together. Name all three pictures before children circle.`,
        watch: `The page has four rows: rain + coat, sun + flower, star + fish, rain + bow, each with three pictures to choose from. The right pictures are the raincoat, the sunflower, the starfish and the rainbow. Note who says the new word before circling.`,
      },
    },
    // ---------------------------------------------------------------- April
    'K:share-and-celebrate#p-spring-babies-birds': {
      title: `Spring: Share and Celebrate`,
      objective: `Children share their own page from the author's chair, look at a friend's work and say what they like in it and why: "I like ___ because ___."`,
      routine: `Set up an author's chair. Each day, a few children sit in it and show a page they made this week; the class claps. Do a gallery walk: children walk around the room, look at their friends' work and stop at one they like. Model: "I like the colors because they look like spring."`,
      week: [
        `Author's chair: a few children share a page; the class claps.`,
        `Gallery walk: look at friends' work; stop at one you like.`,
        `Share and Celebrate page: color the star; circle what you like; say why.`,
        `I like because: partners say "I like ___ because ___."`,
        `Class gallery: hang our work; invite another class to look.`,
        `Author's chair: more children share a page about baby animals.`,
        `Artist's work: look at a picture of birds by an artist; say what you like.`,
        `I like because: say "I like ___ because ___." about a friend's drawing.`,
        `Gallery guests: show our gallery to the guests; each child tells about one page.`,
        `Celebrate: every child has shared; the class claps for all the authors.`,
      ],
      check: `Shares their work and says what they like in a friend's work and why`,
      note: {
        mistake: `Children say "I like it" with no reason, or only like their own work. Some feel shy in the author's chair. Many say "because it is pretty" each time.`,
        words: `Say: "Authors share their work. Friends tell what they like and why." Ask: "What do you like: the colors, the shapes or the story? Why?" Read each line of the page aloud, then the sentence frame: "I like ___ because ___."`,
        watch: `The page has "I sat in the author's chair and shared my page" with a star to color, a line for the friend to write their name, three things to circle (the colors, the shapes, the story) and the frame to say. Note who gives a reason.`,
      },
    },
    // ---------------------------------------------------------------- May
    'K:we-found-out#p-ocean': {
      title: `Ocean: We Found Out`,
      objective: `The class looks up the answer to a question (How big is a whale?) with the teacher on a tablet, in a book or on a computer. Children draw what they found out for the class digital book and tell the class.`,
      routine: `Ask the class question: "How big is a whale?" Children guess. Look it up together: a book, then a short video or a page on a tablet. Measure a blue whale's length (about 100 feet) with yarn on the playground. Each child draws what we found out; take a photo of each drawing for a class book on the computer.`,
      week: [
        `Our question: "How big is a whale?" Children guess and tell why.`,
        `Look it up: a book and a tablet with the teacher; what did we find?`,
        `We Found Out page: circle how we found out; draw what we learned.`,
        `Whale on the playground: measure a whale's length with yarn.`,
        `Class book: show the drawings on the computer; each child tells one fact.`,
      ],
      check: `Tells how the class found out and one thing we learned`,
      note: {
        mistake: `Children think the computer "knows" everything, or that guessing is finding out. Some circle every way. Many draw a whale with no sign of size.`,
        words: `Say: "We had a question. We looked it up to find out." Ask: "Where did we look? What did we find out?" Read the question and each way aloud: "a tablet, a book, ask a grown-up, a computer." Circle the ones the class used.`,
        watch: `The page has our class question with a whale, four ways to find out (a tablet, a book, ask a grown-up, a computer) and a box to draw what we learned. More than one way can be right: circle the ones the class used. Note who tells a fact.`,
      },
    },
    'K:push-the-sounds#p-beach-summer': {
      title: `Beach: Push the Sounds`,
      objective: `Children blend sounds the teacher says into a word (/s/ /u/ /n/: sun) and say a picture word slowly, pushing a counter or coloring one box for each sound (shoe: 2 boxes, kite: 3). There are no letters.`,
      routine: `Give each child three shells (or counters) and a card with three boxes. Say a word in sounds: /s/ ... /u/ ... /n/. Children push a shell into a box for each sound, then sweep a finger under the boxes and say the word: "sun!" Then say a word whole; children push one shell for each sound.`,
      week: [
        `Robot talk: say /s/ /u/ /n/; children say the word: sun.`,
        `Push the shells: push one shell into a box for each sound.`,
        `Push the Sounds page: circle the word you hear; color a box for each sound.`,
        `Beach words: sun, key, shoe, kite; push the shells for each one.`,
        `Sound game: say a word slowly; friends count its sounds.`,
      ],
      check: `Blends three sounds into a word and pushes one counter for each sound`,
      note: {
        mistake: `Children count letters they imagine or clap syllables (one clap for "kite"). Some add a sound ("shoe-uh"). Many hear only the first sound and guess.`,
        words: `Say: "Listen to my robot talk. Put the sounds together." Say each sound slowly with a short pause: /k/ ... /ē/. Ask: "What word is it?" For the boxes say: "Say it slowly. One box for each sound."`,
        watch: `The page has two words to blend (/s/ /ŭ/ /n/: sun; /k/ /ē/: key), with three pictures each, then two pictures to say slowly: shoe (2 boxes, /sh/ /ōō/) and kite (3 boxes, /k/ /ī/ /t/). Note who blends without help.`,
      },
    },
    'K:which-holds-more#p-beach-summer': {
      title: `Beach: Which Holds More?`,
      objective: `Children pour sand and water between containers and tell which holds more: a swimming pool or a cup, a bucket or a bowl. They use the words holds more, holds less, full and empty.`,
      routine: `At the sand or water table, give children a cup, a bowl, a bucket and a pitcher. Fill the cup and pour it into the bucket: "Does it fill the bucket?" Fill the bucket and pour it into the cup: "Does it all fit?" Children guess which holds more, then pour to check. Line up three containers from least to most.`,
      week: [
        `Water table: pour a cup into a bucket; which holds more?`,
        `Guess and pour: guess which holds more, then pour to check.`,
        `Which Holds More? page: circle the one that holds more in each pair.`,
        `Line up: put three containers in order from least to most.`,
        `Beach bucket: how many cups of sand fill our bucket? Count together.`,
      ],
      check: `Tells which of two containers holds more`,
      note: {
        mistake: `Children pick the taller container even when it holds less. Some say the one with more water in it now holds more. Many think a heavy thing holds more.`,
        words: `Say: "Holds more means more water fits inside." Ask: "Which one holds more? How do you know? Let's pour and see." Name each picture aloud: "the swimming pool, the cup, the bowl, the bucket."`,
        watch: `The page has two pairs: a swimming pool or a cup (the pool) and a bowl or a bucket (the bucket). Pour with real containers first; then children circle. Note who says "holds more" on their own.`,
      },
    },
  },
};
