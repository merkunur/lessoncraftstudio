'use strict';
/**
 * Teacher notes, English: the lessons of the Texas reading, writing, speaking and listening batch TX4 (English E5 Texas
 * C2, 2026-12-15; placed by scripts/units/year/place-ready-e5.en.curriculum-tx4.js). One note per lesson: the 69 new
 * page types K-830 to K-848, G1-880 to G1-894, G2-865 to G2-880 and G3-930 to G3-948 (Level Set ych; points added by
 * scripts/units/year/add-points-tx4.en.js; G1-880 joins 1:follow-oral-instructions, G2-865 2:give-oral-instructions,
 * G3-930 3:give-and-follow-directions). Every note was written from what the pages print (lcs-stage-d/stage-f/curr-en/
 * tx-c2/tx4/TEXT-DUMP.md, the fixed version). A note fits its sheet of the teacher guide: at most 1,900 letters, the
 * routine included. Reading routines are the ones Texas K-3 teachers use (Elkonin boxes, sound walls, think-alouds,
 * turn and talk, anchor charts); sounds are written between slashes.
 */
module.exports = {
  loc: 'en',
  points: {
    // ================================================================ Kindergarten
    'K:greet-ask-and-tell': {
      title: `Hello, My Name Is: Greet, Ask, and Tell`,
      objective: `Children greet a grown-up and a classmate, say their own name, ask a new friend's name, invite a friend to play and ask politely for what they need. They choose the words that fit each moment and then say them aloud with a partner.`,
      routine: `Stand in two circles facing a partner. Ring a soft bell: the inner circle says "Hi! My name is ..." and asks "What is your name?"; the outer circle answers and invites "Do you want to play ...?" Ring again; the outer circle steps one place to the right and the roles swap. End with each child asking for one thing: "I would like a crayon, please."`,
      note: {
        mistake: `Children choose a sentence about what they want ("I want lunch now!") instead of the one that fits the moment, or think a command ("Move!") is a way to ask. Some say their name so softly that the partner cannot hear it.`,
        words: `Say: "We greet, we tell our name, we ask, and we say please." Ask: "Who do you see in the morning? What do you say? What can you say to a new friend?" On Hello, My Name Is, read each card and each answer aloud; children check the words that fit.`,
        watch: `Level 1 has two cards: seeing the teacher in the morning (Good morning!) and meeting a new friend (Hi! My name is Ana.). Level 2 has three cards and Level 3 four, adding inviting a friend to play and asking for water when thirsty ("May I have some water, please?"). Every level ends with the partner frames. A child learning English may say only the first words of a frame: accept it and model the rest. Listen for a clear voice and eyes on the partner.`,
      },
    },
    'K:follow-steps-in-order': {
      title: `Listen and Do: Follow the Steps in Order`,
      objective: `Children listen to two or three spoken directions, hold them in mind and do them in order on a row of pictures: color the box under one, put an X on another, circle a third. They then say the steps back with first, then and last.`,
      routine: `Play "Simon Says in Order" standing: "First, touch your nose. Then, clap two times." Children wait until both steps are said, then move. Add a third step when two go well: "Last, sit down." After each round, one child says the steps back to the class, holding up one finger for each step.`,
      note: {
        mistake: `Children start after the first step and miss the second, or do the steps in the order they remember, not the order said. Some circle when they were told to put an X, because they hear the picture word and not the action.`,
        words: `Say: "Listen to all the steps. Then do them in order." Ask: "What will you do first? What comes next?" On Listen and Do, read the directions of one row aloud from the teacher page, slowly and once; children do each step on that row before the next row.`,
        watch: `Level 1 has two steps per row (First, color the box under the apple. Then, put an X on the banana.). Level 2 has three steps per row. Level 3 has three steps and asks the child to say the steps of row 1 back to a partner with First, Next, Last. If a child is stuck, read the row again: the goal is holding the steps, not speed. Check the actions as well as the pictures: an X, a circle, a line under or a colored box.`,
      },
    },
    'K:why-read-why-write': {
      title: `Why Read It? Why Write It? Book Covers`,
      objective: `Children tell why we read a book from its title: for a story, for facts or to learn how. On the top level they also tell why its author wrote it: to tell a story, to teach facts or to make us laugh.`,
      routine: `Hold up three real books from the class library: a storybook, a fact book and a how-to (a recipe or craft book). Read each title, and children show a sign: a hand on the heart for "a story," a pointing finger for "facts," two hands working for "learn how." Ask one child why, and add each book to a three-column anchor chart.`,
      note: {
        mistake: `Children judge by the picture alone (a duck means facts about ducks) or say every book is "for a story." Some mix up "to learn how" and "for facts," because a how-to also teaches.`,
        words: `Say: "A storybook tells a story. A fact book teaches facts. A how-to teaches us how to do something." Ask: "What does the title tell you? Why would you read it?" On Why Read It?, read the box, each title and each answer aloud; children circle the reason.`,
        watch: `Level 1 has four titles: The Duck Who Lost Her Hat and Little Fox Finds a Friend (for a story), Bees Make Honey (for facts) and How to Build a Sandcastle (to learn how). Level 2 adds why the author wrote each book. Level 3 adds "to make us laugh" for The Silliest Jokes About Dogs and ends with drawing a book the child wants to read: ask why. "How to" at the start of a title is the strongest clue.`,
      },
    },
    'K:fairy-tale-fable-rhyme': {
      title: `Fairy Tale, Fable, or Nursery Rhyme?`,
      objective: `Children tell a fairy tale, a fable and a nursery rhyme apart from a short beginning read aloud: a fairy tale has once upon a time, magic, a castle or a king; a fable has animals that talk and a lesson; a nursery rhyme has short lines that rhyme and that we clap and sing.`,
      routine: `Make a three-column anchor chart with a crown, a talking animal and a clapping hand. Read aloud a known example of each (the start of Cinderella, The Tortoise and the Hare, Hickory Dickory Dock). After each, children turn and talk: "It is a ... because ..." Add one clue word to the column the class picks.`,
      note: {
        mistake: `Children call every story with an animal a fable, even with no lesson, and every story with a king a fairy tale. A nursery rhyme read in a speaking voice may not sound like a rhyme until it is clapped.`,
        words: `Say: "A fable ends with a lesson. A fairy tale has magic. A nursery rhyme rhymes, and we can clap it." Ask: "Did you hear a lesson? Magic? Rhyming words?" On Fairy Tale, Fable, or Nursery Rhyme?, read the box, each beginning and each choice aloud; children circle the kind.`,
        watch: `Level 1 has four beginnings: the greedy goat whose lesson is to share (fable), "Rain on the roof, rain on the street" (nursery rhyme), the sleepy king with a magic mirror (fairy tale) and one more fable. Level 2 adds what children know about each kind. Level 3 asks which kind has talking animals and a lesson and where you might meet a king, a fairy or a dragon, then a drawing of something from a fairy tale. Read the rhymes with a beat.`,
      },
    },
    'K:rhyme-and-beat-in-poems': {
      title: `Clap the Beat and Find the Rhymes`,
      objective: `Children clap the beat of a short nursery rhyme or poem read aloud and find its rhyming words: log and fog, cat and hat, tree and me. They also find the picture that rhymes with a spoken word, such as the hen for pen.`,
      routine: `Say "Little frog, little frog, jump up on the log" three times while children pat the beat on their knees. On the third time, they stop and say the rhyming word with you: "log ... fog!" Then play rhyme ball: say a word, roll a soft ball, and the child who catches it says a word that rhymes, real or silly.`,
      note: {
        mistake: `Children pick a word that starts the same (hop for hen) or a word that was near the rhyme in the poem (little). With pairs, some circle two words that sit side by side (cat, has) instead of the two that sound alike at the end.`,
        words: `Say: "Rhyming words sound the same at the end: log, fog." Ask: "Does hen sound like pen at the end? Say them both." On Clap the Beat, read the poem with a clear beat, then each question and each choice aloud; children circle the word or the picture.`,
        watch: `Level 1 reads Little Frog and asks for the rhyme of log and the two rhyming words of "The cat has a hat," then the pictures for pen (hen) and clock (sock). Level 2 asks for three rhyming words. Level 3 reads Bunny (Hop, little bunny, hop to the tree) and asks for the rhymes of tree and me and the pair bug, rug; then children clap it with a partner and make a new line. Say the picture names aloud: a child who misnames a picture misses the rhyme.`,
      },
    },
    'K:story-reminds-me-of': {
      title: `This Story Reminds Me Of ...`,
      objective: `Children listen to a short story and tell how it reminds them of their own life. They choose the sentence that is a real connection ("I lost my ball at the park too") over a sentence that only repeats the story, then draw and tell a moment of their own.`,
      routine: `Read a short story aloud and think aloud: "When the kite flew away, I remembered when my balloon floated up into the sky. That is a connection." Children turn and talk with the frame "This story reminds me of ... because ...". Two or three children share; sketch each one on a chart titled Our Connections.`,
      note: {
        mistake: `Children choose a sentence from the story (Mia's kite is red) or something true about themselves that has nothing to do with the story (I like to eat green grapes). Some tell a long new story that is not like the one read.`,
        words: `Say: "A connection is when the story is like something in my life." Ask: "What happened in the story? When did something like that happen to you?" On This Story Reminds Me Of, read the story, each question and each answer aloud; children check the connection and then draw.`,
        watch: `Level 1 reads Mia's Kite (the string slipped and the kite flew away; Dad gave her a hug) and has one connection to check before the drawing. Level 2 checks two connections. Level 3 reads Rain Day (Leo makes a blanket fort) and asks for a connection and how the story is like the child's life ("I stay inside when it rains"), then a drawing with one word. Accept any real moment that is like the story; ask the child to name the part that matches.`,
      },
    },
    'K:how-many-words': {
      title: `How Many Words? Listen, Clap, and Count`,
      objective: `Children hear a sentence spoken aloud, clap once for each word, color one box for each word and circle how many words the sentence has. They learn that a spoken sentence is made of separate words.`,
      routine: `Give each child a strip of six connecting cubes. Say a short sentence: "I like cats." Children repeat it, pushing one cube forward for each word, then count the cubes: 3. Start with one-syllable words, then add a longer word ("We like apples") and talk about why apples is one word, not two.`,
      note: {
        mistake: `Children clap syllables instead of words (ap-ples gets two claps), or skip the small words a and is. Some color boxes for the whole row without counting what they clapped.`,
        words: `Say: "A sentence is made of words. One clap for each word." Ask: "How many claps did you make? Say it again and push a cube for each word." On How Many Words?, read the box aloud, then say each row's sentence from the teacher page; children clap, color and circle.`,
        watch: `Level 1 has four short sentences of 3 or 4 words ("The cat is big," "Frogs can hop," "It is cold," "We sing a song"). Level 2 uses longer sentences. Level 3 has six sentences of 4 to 6 words. The sentences are only on the teacher page: say each slowly once, then once more at normal speed. If a child's count is off by one, say the sentence again word by word and point to a box for each word.`,
      },
    },
    'K:syllable-blend-take-away-swap': {
      title: `Syllable Play: Put Together, Take Away, Swap`,
      objective: `Children blend spoken syllables into a word (ti ... ger, tiger; kan ... ga ... roo, kangaroo) and find its picture. On higher levels they say a word without one part (cupcake without cup is cake) and swap a part for a new one (firetruck with dump in place of fire is dump truck).`,
      routine: `Use a puppet that talks "in pieces." The puppet says "pen ... cil," and children push their two fists together as they say the whole word: "pencil!" For take away, children hold up one fist for "cup" and one for "cake," then hide the "cup" fist and say what is left. Keep it oral and quick, five words a round.`,
      note: {
        mistake: `Children guess from the first part only (ti ... could be tiger or turtle) instead of blending all the parts. When a part is taken away, some say the part that was taken (cup) instead of what is left. Swapping is hardest: some say only the new part (star) for starfish.`,
        words: `Say: "Put the parts together. Say the whole word." Ask: "What is left when cup goes away? What word do we get when jelly becomes star?" On Syllable Play, say each word from the page in parts, with a short pause between them; children circle the picture.`,
        watch: `Level 1 blends four words: tiger, pencil, kangaroo and dinosaur. Level 2 adds taking one part away. Level 3 blends dinosaur, takes cup from cupcake (cake) and tea from teapot (pot), and swaps fire for dump (dump truck) and jelly for star (starfish). Name the three pictures of each row aloud first, so a child who does not know the word kangaroo can still choose it.`,
      },
    },
    'K:spell-first-words': {
      title: `Read, Cover, Write, Check: My First Words`,
      objective: `Children learn to spell high-frequency words from memory with the routine read, cover, write, check: they read the word, cover it, write it, then uncover it and compare each letter. On the top level they write words the teacher says.`,
      routine: `Put one heart word (the) on a card at the sound wall. Children say it, then tap its sounds with fingers: /th/ /u/. Th follows a rule they know; the e, which says /u/ here, is the "heart" part, learned by heart: draw a small heart above it. Children trace the word in the air, then on a partner's back. Cover the card; children write it on a whiteboard and uncover it to check.`,
      note: {
        mistake: `Children copy the word letter by letter without covering it, so nothing is spelled from memory. Others reverse letters (teh) or write only the sounds they hear (da for the). Some check only the first letter.`,
        words: `Say: "Read it, cover it, write it, check it." Ask: "Which part of the word do we have to know by heart? Did every letter match?" On Read, Cover, Write, Check, read each word aloud with the children; children cover the word, write it on the line and check it.`,
        watch: `Level 1 has four words (and, she, the, me). Level 2 has five words. Level 3 has no printed words: say six words for children to write (at, see, is, can, he, no), then show the list so they can check. A child who finds a mistake crosses it out and writes the word again, so both are visible. Use the words of your own class list when they differ.`,
      },
    },
    'K:picture-dictionary': {
      title: `Find It in the Picture Dictionary`,
      objective: `Children use a picture dictionary to find words. They say the name of a picture, listen for its first sound, find the letter page for that sound and copy the word from the page. On the top level they make a page for a class dictionary.`,
      routine: `Show a real picture dictionary or a class alphabet book. Think aloud: "I want to find sun. Sun starts with /s/. S is near the end of the alphabet, so I open near the back." Partners share an alphabet strip; name a classroom object, and partners point to its first letter on the strip, then say another word that starts with that letter.`,
      note: {
        mistake: `Children name the picture with another word (pan for pot) or look at its color instead of listening to its first sound. Some find the right letter but copy the wrong word from the page.`,
        words: `Say: "Say the word. Listen to the first sound. Find that letter page." Ask: "What sound does fan start with? Which page has that letter?" On Find It in the Picture Dictionary, read the box and the dictionary page aloud and name each picture; children circle the letter.`,
        watch: `Level 1 has a dictionary page with c, f, p and s words and asks for the letter pages of a sun (s), a pen (p) and a fan (f). Level 2 asks for two letter pages and copies two words. Level 3 uses c, d, m, p and s words, asks for the sun's page, then copying moon and star, and ends with a class dictionary page: one letter and two things that start with it. Name every picture aloud: the page asks for the first sound.`,
      },
    },
    'K:characters-in-a-play': {
      title: `A Puppet Play: Who Are the Characters?`,
      objective: `Children listen to a short puppet play and tell who its characters are, who the main character is (the play is about that one) and who says each line. On the top level they color each character's lines and draw the main character.`,
      routine: `Act out the play with three puppets or stuffed animals while children watch. Then hand three children the puppets and read the lines again; each child moves the puppet when its line is read. Ask: "Who is the play about? Who said 'Moo!'?" Children point to the puppet. Swap puppets and play it again with new actors.`,
      note: {
        mistake: `Children name the character who talks most, or the last one who spoke, as the main character. Some mix up who said a line when two characters speak one after the other.`,
        words: `Say: "The characters are who is in the play. The main character is who the play is about." Ask: "Who is the play about? Who said this line? How do you know?" On A Puppet Play, read the list of characters and the play aloud with a voice for each, then each question; children circle the picture.`,
        watch: `Level 1 reads Duck Finds Her Mom (Duck, Frog and Cow by the pond) and asks for the main character (the duck) and who says "Moo!" (the cow). Level 2 asks three questions. Level 3 reads Pig's Muddy Day (Pig, Hen and Horse) and asks for the main character and who says "You need a bath," then children color each character's lines in a different color and draw the main character. Read the words in parentheses in your own voice, not a character's.`,
      },
    },
    'K:predict-and-find-clues': {
      title: `Guess, Listen, and Find the Clues`,
      objective: `Children use a story's title and picture to guess what will happen, listen to the story, then check the guess: yes, almost or no. They answer questions from the clues in the story, and on the top level tell which words show how they know.`,
      routine: `Show the cover of a picture book and think aloud: "I see snow and a scarf. The title is The Snow Day. I think a child will play in the snow." Children turn and talk with "I think ... because I see ...". Read the book, stop once and ask if the guess still fits, then finish and show a thumb up, sideways or down.`,
      note: {
        mistake: `Children treat a guess that did not happen as wrong and erase it; a good guess can change. Others answer from what they would do, not from the words of the story (Tom's hand was cold "because it was winter").`,
        words: `Say: "A good guess uses clues from the title and the picture. Then we listen to check." Ask: "What clue helped your guess? Which words in the story tell you?" On Guess, Listen, and Find the Clues, read the title, the story, each question and each answer aloud; children draw, then circle.`,
        watch: `Level 1 reads The Snow Day (Mia rolls a big ball and a small ball and makes a snowman) and asks how the yard looks and who Mia's new friend is. Level 2 has the child tell a partner if the guess was right. Level 3 reads The Lost Mitten and asks which words tell that Tom's hand was cold (red and cold), where he lost the mitten and what he did after he found it (rode down again). Accept any guess drawn from the title and the picture.`,
      },
    },
    'K:fix-up-tools': {
      title: `When I Do Not Understand: My Fix-Up Tools`,
      objective: `Children learn what to do when they do not understand a story: listen again or read again, look at the picture, ask a question, or use what they already know. They choose the tool that fixes each problem and tell tools that help from ones that do not.`,
      routine: `Make a fix-up tools anchor chart with four icons: an ear, a picture, a question mark and a light bulb. Read a story aloud and get stuck on purpose: mumble a line, use a hard word, skip a page. Each time, children point to the tool to use and you use it aloud: "I will look at the picture."`,
      note: {
        mistake: `Children choose a silly fix (go to sleep, look out the window) because it is funny, or pick "ask a question" for every problem. Some think not understanding means they are poor readers and stay quiet.`,
        words: `Say: "When I do not understand, I fix it." Ask: "What was the problem? Which tool fixes it: listen again, look at the picture, ask, or use what I know?" On When I Do Not Understand, read the box, each problem and each answer aloud; children circle the fixer.`,
        watch: `Level 1 has four problems: I did not hear the bear (listen again), I do not know why the fox ran away (ask a question), I forgot what happened first (read it again) and I do not know the word enormous (use the picture). Level 2 adds a happy face for tools that help and a sad face for ones that do not. Level 3 adds closing the book and skipping all the pages (they do not help) and a drawing of the child using a tool. Praise every child who says "I do not understand."`,
      },
    },
    'K:numbered-steps-how-to': {
      title: `Steps or a Story? Why the Author Uses Numbers`,
      objective: `Children listen to a how-to text and tell why the author put numbers on the steps (to show the order) and why the author wrote it (to teach how). They tell a how-to beginning ("First, put the bread on a plate.") from a story beginning ("Long ago, a tiny bug lived in a shoe.").`,
      routine: `Make a simple snack with the class from a how-to chart with numbered steps (check food allergies and family food rules first). Then mix up the step cards and follow them aloud in the wrong order ("Eat it. Then wash the apple.") so children see why order matters. Put the numbers back together and read the steps in order. Ask: "Why did the author use numbers?"`,
      note: {
        mistake: `Children think the numbers make the text longer or count the things in it. Some call any text that starts with an animal a story, or any text with First a how-to, without listening to what it does.`,
        words: `Say: "A how-to teaches us how to do something. Its numbers show the order of the steps." Ask: "What would happen if we did the last step first? Is it a how-to or a story? What tells you?" On Steps or a Story?, read the how-to, each question and each choice aloud; children circle the answer.`,
        watch: `Level 1 reads How to Plant a Seed (fill a cup, push a seed in, water it, put it in the sun) and has two beginnings to sort. Level 2 has three beginnings. Level 3 reads How to Make a Fruit Snack (with "Ask a grown-up to cut them") and one beginning, then partners talk about why a how-to has numbers, with the frames "The numbers tell us ..." and "If we did the last step first ...".`,
      },
    },
    'K:posters-persuade': {
      title: `Posters That Want You to Do Something`,
      objective: `Children listen to a poster and tell what it wants the reader to do, who it is for and the reason it gives. On the top level they make their own poster and tell what it wants people to do.`,
      routine: `Hang two real posters from school (wash your hands, read every day). Read each aloud and ask "What does this poster want us to do?" Children act it out. Then list on a chart what posters use: a big title, a picture, a reason and words that tell us what to do. Children add a hand symbol next to the "do" words.`,
      note: {
        mistake: `Children answer with what the poster shows (an apple) instead of what it wants (eat apples), or think a poster tells a story. Some choose who it is for by the picture (trees) instead of the words (strong, happy kids).`,
        words: `Say: "Some texts want us to do something. The author tells us why." Ask: "What does it want you to do? Who is it for? What reason does it give?" On Posters That Want You to Do Something, read each poster, question and choice aloud; children circle the answer.`,
        watch: `Level 1 reads Eat an Apple Every Day! and asks what it wants (eat apples) and who it is for (kids). Level 2 asks three questions. Level 3 reads Wear Your Helmet! and asks what it wants and when to put the helmet on (before you ride), then children draw a poster and tell you what it wants people to do. Ask for the reason too: helmets keep your head safe.`,
      },
    },
    'K:class-research-plan': {
      title: `Our Class Research: Wonder, Look, Find, Share`,
      objective: `Children research as a class: they choose a question we can find out about (How do bees make honey?) over a sentence that only tells (Bees are little and fuzzy), plan where to look, draw what we found and choose how to share it.`,
      routine: `Set up a wonder board. Children ask questions about a class topic; write each one and read it back. Sort them on the board: questions we can find out about stay, telling sentences move aside. Pick one question, show a book and a short video that answer it, and children draw the answer and share it with a partner.`,
      note: {
        mistake: `Children offer a telling sentence or an opinion (I like frogs) as a question, because it is about the topic. Some pick where to look by what they like best (a video) rather than what can answer the question.`,
        words: `Say: "A research question asks something we can find out." Ask: "Is this a question or a telling sentence? Where could we look to find out: a book, a person who knows, a video?" On Our Class Research, read each choice aloud; children check the question, and you write the class question in the plan.`,
        watch: `Level 1 asks for the question about bees and the question about frogs (Why do frogs jump?), then starts the plan: the question drawn, and where we will look. Level 2 adds checking where to look. Level 3 fills in the whole plan (what we found, how we will share: draw, write or tell it) and ends with partners sharing: "I wanted to know ... I found out that ...". You write the children's words; they draw.`,
      },
    },
    'K:books-screens-sounds': {
      title: `Books, Screens, and Sounds: What Each Text Uses`,
      objective: `Children tell what a text uses: words and pictures on paper, only sounds, or moving pictures and sound on a screen. On higher levels they tell which device shows pictures that move (a tablet) and which one we click with a mouse (a computer), and draw a screen page.`,
      routine: `Set up three stations: a picture book, a song playing on a speaker, and a short animal video on a tablet. Groups visit each for a minute. Back on the rug, hold up a card for each sense (an eye for pictures, an ear for sounds, a screen for pictures that move) and children say which station used which. Record the answers on a class chart.`,
      note: {
        mistake: `Children say a picture book has sound because the teacher reads it aloud, or that the radio has pictures they imagine. Some think every screen text is a video and forget pages with words and buttons.`,
        words: `Say: "Texts can use words, pictures, sounds and pictures that move." Ask: "What did you see? What did you hear? Could you click it?" On Books, Screens, and Sounds, read the box and each choice aloud; children check what each text uses.`,
        watch: `Level 1 asks what music on the radio (only sounds), a video about whales on a tablet (moving pictures and sound) and a picture book about cats (words and pictures) use. Level 2 adds circling the right pictures. Level 3 asks which one can show pictures that move (the tablet) and which one we click with a mouse (the computer), then children draw a screen page about a favorite animal with a picture, some words and a button.`,
      },
    },
    'K:fix-the-spelling': {
      title: `Fix the Spelling: Short Words and Heart Words`,
      objective: `Children find the one word spelled wrong in a short sentence and write it right: short-vowel words (bus, hat) and heart words they have learned (like, have, play, said). They check their spelling against the word wall.`,
      routine: `Write a sentence with one mistake on chart paper: "I lik my dog." Read it aloud as written, so lik sounds wrong. Children whisper the right word, then map it in Elkonin boxes on whiteboards: like has three sounds, /l/ /ī/ /k/, and four letters. Show the word on the word wall and fix it with a different color marker.`,
      note: {
        mistake: `Children circle a word that is spelled right but looks unusual (I), or the last word of the sentence. When they write the fix, some copy the wrong spelling again. In heart words such as said and have, one part does not follow the rules children know yet, so they write what they hear (sed, hav).`,
        words: `Say: "Read the sentence. Find the word that does not look right." Ask: "Which word is not spelled right? Is it on our word wall? How many sounds do you hear?" On Fix the Spelling, read each sentence aloud as printed; children circle the wrong word and write it right.`,
        watch: `Level 1 has three sentences with pictures: lik (like), plai (play), hav (have). Level 2 has four sentences. Level 3 has five sentences without pictures, adding bs (bus), ht (hat) and sed (said). For bus and hat, children map the sounds in boxes; for like, have, play and said, send them to the word wall. Accept a right word even if one letter is reversed, and note it for handwriting practice.`,
      },
    },
    'K:pronouns-i-me-my': {
      title: `I, Me, My, He, Him, His: Choose the Pronoun`,
      objective: `Children choose the word for a person that fits a sentence: I, me or my, and he, him or his. On higher levels they choose the word that takes the place of a name: Ben is he, Ana is she.`,
      routine: `Sit in a circle with a ball. The child holding it says "I have the ball. It is my ball." Before rolling it on, the child says "Roll it to me!" to the next child, and the class says "Now he has it" or "Now she has it." Use real objects to show my and his: "This is my book. That is his book." Point to yourself for I, me and my.`,
      note: {
        mistake: `Children say "Me have a kite" or "Give the ball to I," as many young speakers do. His and him get mixed (I see his). Some think he can stand for any name, a girl's too.`,
        words: `Say: "I starts a sentence about me. Me comes after to or at. My tells it belongs to me." Ask: "Read the sentence with each word. Which one sounds right?" On I, Me, My, read the box, each sentence and each choice aloud; children circle the word.`,
        watch: `Level 1 has four sentences: "Give the ball to me," "I have a red kite," "Tom is tall. He can reach the top," and "This is my cat." Level 2 adds the word for a name. Level 3 has five sentences, adding "Look at Tom! I see him," then Ben (He) and Ana (She). Read the blank as "mm" so children hear where the word goes. Children who speak another language at home may use one word for he and she: model both.`,
      },
    },
    // ================================================================ Grade 1
    '1:follow-oral-instructions': {
      title: `Listen, Do, and Give Directions`,
      objective: `Children listen to three or four spoken steps, say what they will do first, then do the steps in order on a row of pictures. On the top level they give their own directions to a partner, who does them and says them back.`,
      routine: `Play "Robot and Programmer." Give three steps once: "First, stand up. Next, turn around. Last, touch your toes." Before anyone moves, one child restates them, then the class does them. Partners then take turns: one gives three steps with first, next and last; the other repeats them and does them. Switch after each turn.`,
      note: {
        mistake: `Children start before the last step is said and lose it, or do the right actions in the wrong order. When they give directions, some leave out the order words or the picture, so the partner cannot follow.`,
        words: `Say: "Listen to all the steps, say them back, then do them in order." Ask: "What will you do first? What comes next? What is last?" On Listen, Do, and Give Directions, read each row's steps from the teacher page once; children do them before the next row.`,
        watch: `Level 1 has three steps per row (First, color the box under the apple. Next, circle the train. Last, draw a line under the duck.). Level 2 has three steps on rows of four pictures. Level 3 has four steps, including writing a number in a box, then children give a partner three steps with First, Next, Last. Ask "What will you do first?" before each row: restating comes before doing.`,
      },
    },
    '1:tales-fables-folktales-rhymes': {
      title: `Fairy Tale, Fable, Folktale, or Nursery Rhyme?`,
      objective: `Children tell four kinds of stories and rhymes apart from a short beginning: a fairy tale has magic, a castle, a king or a fairy; a fable is a short story, often with animals, that ends with a lesson; a folktale is an old story people told out loud for many years; a nursery rhyme has short rhyming lines.`,
      routine: `Make a four-column anchor chart. Read aloud a short known example of each kind, and children answer with a hand signal: a wand for fairy tale, a pointing finger for the lesson of a fable, a hand at the mouth for a folktale told aloud, a clap for a nursery rhyme. Ask "How do you know?" and add the clue to the chart.`,
      note: {
        mistake: `Fairy tales and folktales overlap, so children may call a folktale a fairy tale: look for magic in a fairy tale and "long ago, people told" in a folktale. Children call any animal story a fable, even without a lesson.`,
        words: `Say: "Each kind has clues: magic, a lesson, an old story told aloud, or rhyming lines." Ask: "Which clue did you find? Is there a lesson at the end?" On Fairy Tale, Fable, Folktale, or Nursery Rhyme?, children read the box and the beginnings; read aloud for children who need it.`,
        watch: `Level 1 has four beginnings: the thirsty crow who keeps trying (fable), Humpty Dumpty (nursery rhyme), the princess and the frog (fairy tale) and a tale people told long ago (folktale). Level 2 adds what children know about each kind. Level 3 asks which kind ends with a lesson and which is an old story told aloud, then children name a fairy tale they know and write one clue. Accept tales from any culture.`,
      },
    },
    '1:add-change-take-away-a-sound': {
      title: `Add, Change, or Take Away a Sound`,
      objective: `Children listen to a spoken word and change one sound to make a new word: change /i/ in ship to /ē/ (sheep), add /p/ to an (pan), take /k/ away from cat (at). They say the new word and circle its picture or the word.`,
      routine: `Use Elkonin boxes and colored chips. Say "ship"; children push one chip into a box for each sound: /sh/ /i/ /p/. Say "Change /i/ to /ē/"; they swap the middle chip for a new color and blend: "sheep." To add a sound they slide a chip in at the start; to take one away they pull it out. Keep it oral: no letters yet.`,
      note: {
        mistake: `Children think of letter names and spelling ("change i to e"), so ship to sheep looks impossible. Some add the sound at the end instead of the start, or take away the wrong sound in a blend (snack without /n/ becomes nack).`,
        words: `Say: "Listen to the sounds. Change one sound and blend the new word." Ask: "What sounds do you hear? Which sound changed? What is the new word?" On Add, Change, or Take Away a Sound, read each direction from the page and the teacher page aloud; children circle the picture or the word.`,
        watch: `Level 1 changes ship to sheep and mood to moon, adds a sound to nail (snail), an (pan) and ox (box), and takes /k/ away from cat (at). Level 2 changes one sound in five words. Level 3 adds /s/ to nail (snail) and changes luck to duck, then takes a sound away (snack to sack), adds one (rip to trip, lap to clap) and changes one (boat to bite, ship to shop, game to name). Say sounds, never letter names. If a child is stuck, say the word slowly and hold up a finger for each sound.`,
      },
    },
    '1:finger-spaces-neat-printing': {
      title: `Finger Spaces: Print It Neatly`,
      objective: `Children print words and sentences that others can read: a finger space between words, a capital letter at the start and an end mark. They choose the sentence that is printed well and then copy or write their own sentences.`,
      routine: `Write "Icanrun." on the board and ask a child to read it. Write it again while children put a finger down on their own paper after each word. Children then write a sentence on a whiteboard, using a craft stick or a finger as the space keeper, and a partner checks the spaces by reading it aloud.`,
      note: {
        mistake: `Children leave a space in the middle of a word (lik eto) or after the wrong letter, so words look cut. Some make spaces so big that the sentence looks like a list. A capital letter in the middle of a word is common.`,
        words: `Say: "One finger space after each word. A capital at the start, a mark at the end." Ask: "Where does each word end? Can your partner read it?" On Finger Spaces, read the box and each sentence aloud; children check the sentence printed well and copy or write on the lines.`,
        watch: `Level 1 has three sets of the same sentence printed three ways (We like to play., The dog can run., I see a red bus.) and copies "The sun is hot." Level 2 copies two sentences. Level 3 answers two questions in two full sentences of the child's own: what do you like to eat, and to drink. Check the copied sentence for a finger space between words, a capital, a period, and letters sitting on the line.`,
      },
    },
    '1:purpose-and-prediction': {
      title: `Before I Read: Why, and What Will Happen?`,
      objective: `Before reading, children say why they will read a story (to enjoy a story, to learn facts) and draw what they think will happen from the title and the picture. After reading, they check the guess (yes, almost, no) and answer questions about what happened.`,
      routine: `Before a read-aloud, show the cover and think aloud: "This is a story, so I read to enjoy it. I see a turtle and a rabbit. I predict a race." Children turn and talk: "I will read to ... I think ...". Read, then stop near the end: "Was your guess right? What really happened?" Record two predictions on a chart and mark each.`,
      note: {
        mistake: `Children predict what they want to happen, not what the clues show. Some think a prediction that did not come true was wrong and change it after reading; the goal is to check it, not to be right.`,
        words: `Say: "Before I read, I ask: why am I reading this? What will happen?" Ask: "What clue in the title or the picture helped you? Was your guess right?" On Before I Read, children read the title, draw their guess, read the story and circle the answers.`,
        watch: `Level 1 reads The Big Race (Rabbit naps; Turtle walks and walks and gets to the tree first) and asks why we read it (to enjoy a story) and what Rabbit did (took a nap). Level 2 asks three questions. Level 3 reads Ben and the Kite (Rosa helps with a long stick) and ends with writing what really happened. Accept any guess drawn from the title and the picture.`,
      },
    },
    '1:mind-pictures-and-fix-ups': {
      title: `Make a Picture in Your Mind`,
      objective: `Children make a picture in their mind as they read, using the words that help them see, hear and smell, then draw it and label it with words from the text. When the reading stops making sense, they choose a fix-up tool: ask a question, read it again, or look at the picture.`,
      routine: `Read At the Pond aloud while children close their eyes. Think aloud: "Blue and zoomed help me see the dragonfly fly fast." Children open their eyes and turn and talk: "I see ... I hear ...". Then they sketch on whiteboards. Keep a fix-up anchor chart in view: read it again, look at the picture, ask a question.`,
      note: {
        mistake: `Children draw what they like about frogs, not what the words say, or add things the text never mentions. Some pick any describing words, not the ones that tell about the thing asked (hot, still instead of blue, zoomed for the dragonfly).`,
        words: `Say: "Words can help me see, hear and smell. I make a picture in my mind." Ask: "Which words help you see it? What do you hear? What will you do when it stops making sense?" On Make a Picture in Your Mind, children read the text and circle; read aloud for those who need it.`,
        watch: `Level 1 reads At the Pond and asks which words help you see the dragonfly (blue, zoomed) and hear the jump (Splash!), then a drawing with two labels from the text. Level 2 adds checking two fix-up tools. Level 3 reads The Bakery (it smells like cinnamon; round cookies come from the hot oven) and checks three fix-up tools: ask a question, read it again, look at the picture. Check the labels against the text.`,
      },
    },
    '1:clues-and-smart-guesses': {
      title: `Clues and Smart Guesses`,
      objective: `Children make a smart guess from clues in a story and what they already know: an apron, eggs and a hot pan tell them Mom is cooking breakfast. They name the clue that tells them, and on the top level write their own guess with a clue.`,
      routine: `Put three objects in a bag (sunscreen, a towel, a beach ball). Pull them out one by one and think aloud: "Clue plus what I know equals a smart guess. I think we are going to the beach." Children turn and talk about a second bag. Write the formula on an anchor chart: clue + what I know = smart guess.`,
      note: {
        mistake: `Children answer with something the text never hints at, or repeat a detail as the guess ("Mom put on her apron") instead of what the detail tells us. Some choose the meal by what they like to eat, not by the eggs.`,
        words: `Say: "The text does not tell us everything. We use clues and what we know." Ask: "What is your guess? Which clue tells you? What do you already know that helps?" On Clues and Smart Guesses, children read the box and the story and circle the answers.`,
        watch: `Level 1 reads The Kitchen and asks what Mom is doing (cooking), which meal it most likely is (breakfast) and why she put on her apron (to keep clean). Level 2 asks four questions. Level 3 reads The Bus Stop (Ana's backpack, her lunch box and a big yellow bus) and asks where she is going, the time of day, which clue tells you she is going to school, and why she held a lunch box, then a written guess about what she will do next, with one clue.`,
      },
    },
    '1:characters-and-setting-in-a-play': {
      title: `Read a Play: Characters and Setting`,
      objective: `Children read a short play and tell its characters (the list at the top), its setting (the words in parentheses tell where and when) and who says each line. On the top level they write one more line for a character.`,
      routine: `Read the play as readers' theater. Groups of three each take a part and read their lines; one child reads the setting line before the play starts. Then point to the parts of a play on an anchor chart: the list of characters, the setting, a name before each line. Groups switch parts and read again.`,
      note: {
        mistake: `Children read the character's name aloud as part of the line, or think the setting line is something a character says. Some name a character who is only talked about instead of the characters who speak.`,
        words: `Say: "A play has characters who talk and a setting that tells where and when." Ask: "Who are the characters? Where and when does it happen? Who said that line?" On Read a Play, children read the play and check the answers.`,
        watch: `Level 1 reads The Lost Mitten (Fox, Owl and Bear in a snowy forest, in the morning) and asks for the characters, the setting and who saw something red (Owl). Level 2 asks four questions. Level 3 reads The Class Pet (Ms. Ray, Jon and Ava in a classroom, on Friday afternoon) and asks for the setting, who will take the hamster home (Jon), who took it last week (Ava) and when it happens, then a new line for Ava.`,
      },
    },
    '1:connections-and-comments': {
      title: `My Connections and Comments`,
      objective: `Children connect a story to their own life, to another book or to the world, and tell a connection from a sentence that only repeats the story. They write a brief comment ("This story reminds me of ...") and draw their connection with a label.`,
      routine: `Read a story aloud and model three think-alouds on an anchor chart with three icons: me (text-to-self), a book (text-to-text) and a globe (text-to-world). Children turn and talk with the frame "This reminds me of ... because ...", then put a sticky note with their name in the column that fits their connection.`,
      note: {
        mistake: `Children choose a sentence from the story (Mia bit an apple) as a connection, or something true about themselves that does not match the story (My book has 20 pages). Comments often retell the story instead of telling what the child thinks.`,
        words: `Say: "A connection tells how the story is like my life, another book or the world." Ask: "What part of the story are you thinking of? How is it the same?" On My Connections and Comments, children read the story, check the connection, then write and draw.`,
        watch: `Level 1 reads The Lost Tooth and checks one connection (I lost a tooth eating corn), then a drawing with one label. Level 2 checks two connections and adds a written comment. Level 3 reads Grandpa's Garden and checks a self connection (I help my aunt water her plants) and a world connection (Many families grow food in gardens), then a comment and a drawing. Accept any real connection that names the matching part.`,
      },
    },
    '1:time-order-or-describing': {
      title: `Time Order or Describing?`,
      objective: `Children tell how an informational text is organized: time order (first, next, then, last) tells how something happens or grows; describing tells what something looks like, has and does. They tell why the author used time order: to show how it grows, or the steps.`,
      routine: `Read two short texts about one animal: one tells how it grows (first, next, last), one describes it (it has, it is). Children stand up when they hear a time word. Then they sort sentence strips into two columns on an anchor chart, time order and describing, and number the time-order strips.`,
      note: {
        mistake: `Children call any text with facts "describing," even when it has first and next. Some think time order means a story; How a Frog Grows is a fact text in time order.`,
        words: `Say: "Time words like first, next, then and last show the order." Ask: "Which words show the order? Why did the author put the steps in order?" On Time Order or Describing?, children read the box and the text and circle the answers.`,
        watch: `Level 1 reads How a Frog Grows and asks how it is organized (in time order) and why (to show how it grows). Level 2 asks three questions and adds numbering the steps. Level 3 reads Making a Sandwich and asks how it is organized, what you do after the jam (add bananas) and why the author used time order (to show the steps), then children write the first step in their own words.`,
      },
    },
    '1:parts-of-digital-texts': {
      title: `Links, Captions, and Videos: Digital Texts`,
      objective: `Children learn the parts of a digital text and what each is for: a heading tells what the page is about, a caption tells about a picture, a link or button takes you to another page, and a video shows moving pictures with sound.`,
      routine: `Project a child-safe web page about an animal. Point to each part and think aloud: "This heading tells me the page is about frogs." Children come up and touch a part as you name it. Click a link to show that it opens a new page, and play a few seconds of a video. Label the parts on a printout for an anchor chart.`,
      note: {
        mistake: `Children call every bold word a link, or think a caption is the title. Some think a link is a picture to color, or that videos are only for fun and not for facts.`,
        words: `Say: "A digital text can have headings, captions, links and videos." Ask: "Where is the caption? What happens when you click a link? What does the heading tell you?" On Links, Captions, and Videos, children read the box and circle the answers.`,
        watch: `Level 1 asks where a caption is (under a picture), what you do with a link (click it) and what a heading tells (what a part is about). Level 2 adds what three parts are for. Level 3 matches four parts to what they do: a heading (tells what the page is about), a video (shows moving pictures), a caption (tells about a picture) and a link (takes you to another page).`,
      },
    },
    '1:fix-spelling-and-publish': {
      title: `Fix the Spelling and Publish`,
      objective: `Children find and fix a misspelled word in a sentence, choose who would enjoy a piece of writing (the bus driver for a thank-you note, Grandma for a story about a visit to her), and check a publishing list before they share a final copy.`,
      routine: `Show a short class story with three misspellings on chart paper. Children act as editors: they read aloud, stop at a word that looks wrong and map its sounds in Elkonin boxes on a whiteboard. Fix the word in another color. Then plan where the story will be shared: a hallway wall, families, the class book box.`,
      note: {
        mistake: `Children spell a word by sound when it follows a pattern they know (tre for tree, fluffee for fluffy). Some circle a correct word because it looks long. When choosing a reader, some pick a person named in the piece even when that person would not read it.`,
        words: `Say: "An editor checks the spelling. An author thinks about who will read it." Ask: "Which word does not look right? What pattern does it need? Who would enjoy reading this?" On Fix the Spelling and Publish, children read each sentence, circle, write the word right and choose.`,
        watch: `Level 1 fixes tre (tree), jumpp (jump) and fluffee (fluffy), then chooses the bus driver and Grandma as readers. Level 2 chooses a reader for each piece of writing. Level 3 fixes cak (cake), plai (play) and Thay (They), then checks the publishing list: spelling, capitals, end marks, neat letters with finger spaces, a title and a picture.`,
      },
    },
    '1:my-research-plan': {
      title: `My Research Plan: Wonder, Look, Find, Share`,
      objective: `Children ask a good research question about a topic (How do bees make honey?), choose where to look (a book, an expert, a video or website), fill in a research plan with what they found and choose how to share it: write it, tell it or make a poster.`,
      routine: `Model a plan on chart paper with a class topic. Children write questions on sticky notes; sort them into questions we can research and telling sentences. Pick one, then hold up a book, a picture of an expert and a tablet: children vote on the best place to look and tell why. Find the answer together and add it to the plan.`,
      note: {
        mistake: `Children write a telling sentence or an opinion as a question (Firefighters are brave and strong). Others pick a place to look that cannot answer the question, or write what they already knew instead of what they found.`,
        words: `Say: "A good research question asks something we can find out." Ask: "Can we find the answer? Where is the best place to look? What did you find?" On My Research Plan, children read each choice, check it, and fill in their plan.`,
        watch: `Level 1 checks good questions about bees, firefighters and the moon (Why does the moon change shape?) and starts the plan. Level 2 adds where to look. Level 3 asks where to find what sharks eat (a book about sharks) and how to care for a puppy (ask a vet), then the whole plan. Accept the child's own topic and question, a real place to look, one true fact found and a way to share it.`,
      },
    },
    '1:meet-tell-share-feelings': {
      title: `Meet, Tell, and Share Feelings`,
      objective: `Children introduce themselves and a friend, tell a friend about something they did, in order, say how they feel and why, and ask politely for what they need. They choose what a good speaker would say and then practice with a partner.`,
      routine: `Play "Meet and Greet": children walk around the room and stop when the music stops. With the nearest classmate, they say "Hi, I am ... This is my friend ...", then tell one thing they did last weekend and one feeling with because. Model it first with a classroom helper. Post the frames on an anchor chart.`,
      note: {
        mistake: `Children choose a true sentence that does not fit the moment (I have a red pencil and a blue one), or name a feeling with no reason. When they tell about an event, some list things out of order with no first or then.`,
        words: `Say: "A good speaker says hello, tells things clearly, and says how they feel and why." Ask: "What would you say to a new classmate? How do you feel? Why?" On Meet, Tell, and Share Feelings, children read each card and check the best answer; read aloud for those who need it.`,
        watch: `Level 1 has two cards: a new girl sits next to you (Hi, I am Jo. What is your name?) and you want your friend Sam to meet your cousin Ella (Sam, this is my cousin Ella.). Level 2 has three cards. Level 3 has four, adding telling a friend about the zoo (I went to the zoo and saw a lion!) and a sad feeling with a reason (I feel sad. My dog is sick.). Every level ends with partner talk: listen for because and please.`,
      },
    },
    '1:time-words': {
      title: `Yesterday, Today, Tomorrow: Time Words`,
      objective: `Children choose the time word that fits a sentence (yesterday, today, now, soon, tomorrow) and sort time words into "already happened" and "has not happened yet." On the top level they write a sentence about something they did yesterday.`,
      routine: `Make a three-part floor timeline with cards: yesterday, today, tomorrow. Say a sentence ("We will have gym tomorrow"); children walk to the part it belongs to. Point out the verb clue: will goes with tomorrow, went goes with yesterday. Add cards such as last week and next summer, and children place them on the line.`,
      note: {
        mistake: `Children choose a time word that does not match the verb (We went to the zoo tomorrow). Some think "this morning" has not happened yet because it is still today, or that "later tonight" already happened because it is today.`,
        words: `Say: "Time words tell when. Yesterday already happened. Tomorrow has not happened yet." Ask: "Does the sentence say went or will? Which time word fits?" On Yesterday, Today, Tomorrow, children read the box and each sentence and circle the time word.`,
        watch: `Level 1 has four sentences: Yesterday I had a bad cold; I will see Grandma tomorrow; wash your hands now, before we eat; we went to the zoo yesterday. Level 2 adds sorting time words. Level 3 sorts next summer and later tonight (has not happened yet) and this morning and last week (already happened), then a sentence with yesterday. Read "this morning, before school" with the child: it already happened.`,
      },
    },
    // ================================================================ Grade 2
    '2:give-oral-instructions': {
      title: `Listen, Restate, and Give Directions`,
      objective: `Children listen to three or four spoken steps, say them back to a partner before they start, then do them in order on a row of pictures. On the top level they write three steps with First, Next and Last for a partner and check the partner's work.`,
      routine: `Play "Restate, then do." Give three classroom steps once: "First, put your pencil in the cup. Next, stand behind your chair. Last, touch the door." A partner restates the steps; only then may the pair move. Then partners write three steps on a whiteboard for each other, swap, and check: did my partner do exactly what I wrote, in my order?`,
      note: {
        mistake: `Children skip the restating and start at once, so the last step is lost. They mix up under, on and over, or color the picture instead of the box under it. Written directions often leave out a place word, so the partner cannot tell which picture.`,
        words: `Say: "Say it back first. Then do it in order." Ask: "What are the steps? Which picture? What do you do under it?" On Listen, Restate, and Give Directions, read each row's steps from the teacher page only once; children restate, then do.`,
        watch: `Level 1 has three steps per row (First, write 6 in the box under the rocket. Next, put an X on the apple. Last, draw a line under the lemon.). Level 2 has four steps per row. Level 3 has four steps on two rows, then the child writes three steps for the partner row and checks the partner's marks. Check written steps for an order word, an action and a picture name in each step. Say each row once: holding the whole sequence is the skill.`,
      },
    },
    '2:why-the-setting-matters': {
      title: `Why the Setting Matters`,
      objective: `Children find where and when a story happens and explain why the setting matters: the snow and the dark make the problem, and changing the place or time would change the story. On the top level they write how the story would change in another setting.`,
      routine: `Read a short story aloud, then play "Change the setting." Keep the characters and change only the place or time: "What if the lamb was lost on a sunny summer day?" Partners turn and talk about what would be different. Record answers on a T-chart anchor chart: the setting in the story, the new setting, and how the story changes.`,
      note: {
        mistake: `Children name the setting but cannot say why it matters, or choose a reason that is true in life but not in the story (They wanted to fix the fence). Some give only the place and forget the time (after dark), which often matters most.`,
        words: `Say: "The setting is where and when. It can make the problem." Ask: "Where and when does it happen? What happens because of the snow or the dark? How would it change at noon?" On Why the Setting Matters, children read the box and the story and check the answers.`,
        watch: `Level 1 reads The Lamb in the Snow (a cold winter night on the farm; Ana and her dad follow the fence to the barn) and asks where it happens, why Ana could not see the barn and why they followed the fence. Level 2 asks four questions. Level 3 reads Night Hike (a class campout in the woods; after dark the sky is full of stars) and ends with how the story would change if the hike happened at noon. Accept any answer tied to light, stars or the owl.`,
      },
    },
    '2:how-poems-look': {
      title: `How Poems Look: Lines, Stanzas, and Shapes`,
      objective: `Children learn the words for how a poem looks on the page: a line, a stanza (a group of lines with a space after it), an acrostic and a shape poem. They count stanzas and lines, find rhymes and tell why a poet gave a poem its shape.`,
      routine: `Copy a short poem on chart paper. Children count the lines with a finger and the stanzas with a hand around each group. Then show a shape poem and an acrostic. Partners write a four-line poem on a whiteboard about one classroom object, either in its shape or with its name down the side, and share it with the class.`,
      note: {
        mistake: `Children count sentences instead of lines, or count every line as a stanza. In a shape poem, some count only the long lines and forget the short ones at the bottom. A stanza is often confused with a verse of a song.`,
        words: `Say: "A line is one row of words. A stanza is a group of lines." Ask: "How many groups do you see? Why are the last lines short? What shape do the lines make?" On How Poems Look, children read the box and the poem and circle the answers.`,
        watch: `Level 1 reads Snow Day (two stanzas) and asks how many stanzas it has, which word rhymes with top (stop) and what the second stanza is about (sledding). Level 2 asks four questions. Level 3 reads The Tree, a shape poem of 7 lines, and asks what shape the lines make (a tree), why the last lines are short (to make the trunk) and how many lines there are, then why the poet made it look like a tree. Count the lines together if children disagree.`,
      },
    },
    '2:asking-or-telling': {
      title: `Asking or Telling?`,
      objective: `Children tell an asking sentence, which waits for an answer, from a telling sentence, which gives news or tells someone what to do. On higher levels they choose the polite way to ask (May I have the glue, please?) over a command, and practice asking and telling with a partner.`,
      routine: `Give each child an asking card (a question mark) and a telling card (a period). Say sentences aloud in a natural voice ("Can you open this jar?" "Line up at the door."); children hold up the card that fits. Then partners turn a telling sentence into a polite question: "Give me the glue" becomes "May I have the glue, please?"`,
      note: {
        mistake: `Children think a command (Line up at the door) is asking because someone wants something. Some judge by length or by the first word only. When choosing the polite way, some pick a true telling sentence (The glue is mine) instead of a question.`,
        words: `Say: "Asking waits for an answer. Telling gives news or tells what to do." Ask: "Does this sentence wait for an answer? How could we ask it politely?" On Asking or Telling?, children read the box and each card and circle the answer.`,
        watch: `Level 1 sorts six cards: What time is lunch?, Do you want to play? and Can you open this jar? (asking); Put the books away., I like your drawing. and Line up at the door. (telling). Level 2 adds the polite way to ask. Level 3 sorts four cards, picks May I have the glue, please? and Could you move your bag, please?, then partners practice with May I ...?, I need ..., Could you ...?, Today I .... Listen for a rising voice on yes-or-no questions (Do you want to play?); questions that start with what, where or when often end lower.`,
      },
    },
    '2:when-and-where-words': {
      title: `When and Where: Adverbs and Prepositional Phrases`,
      objective: `Children find words that tell when (yesterday, later, before bed) and where (outside, upstairs, under the table) in a sentence. On higher levels they find the prepositional phrase, a group of words that starts with a word like in, on, under or after, and add one to a sentence.`,
      routine: `Play "When or where?" Hide a toy in the room and give clues with phrases: "It is under the table." Children point to the place. Then say "We will find it after lunch" and ask whether after lunch tells when or where. Write phrases on strips and children sort them into two columns of an anchor chart: When and Where.`,
      note: {
        mistake: `Children circle the verb and the phrase together (rolled under) or stop the phrase before the noun (under the). Some think every phrase tells where, so during the party and before bedtime land in the wrong column.`,
        words: `Say: "A prepositional phrase starts with a word like in, on or after and ends with a noun." Ask: "Does it tell when or where? Where does the phrase start and end?" On When and Where, children read the box and each sentence and circle the answer.`,
        watch: `Level 1 asks if the word in dark letters tells when or where: upstairs, yesterday, outside, later. Level 2 adds circling the prepositional phrase. Level 3 circles under the bed, on the fence, during the party and before bedtime, then adds a where phrase to "The dog sleeps ___." and writes the whole sentence. Check that the child's phrase starts with a preposition and ends with a noun (under the porch), not a single word (here).`,
      },
    },
    '2:join-with-and-or': {
      title: `Join It with And or Or`,
      objective: `Children join two short sentences into one with and or or: Sam ran. Kim ran. becomes Sam and Kim ran. The dog barked. The dog jumped. becomes The dog barked and jumped. They choose the best joined sentence and then join sentences themselves.`,
      routine: `Write two sentences on strips: "Ben swims." "Ana swims." Cut out the repeated word and slide the strips together with an and card in the middle. Read the new sentence aloud and change swims to swim. Partners do the same with two new strips, then read both versions aloud and pick the one that sounds smoother.`,
      note: {
        mistake: `Children add and in the wrong place (Mom sang and Dad.) or keep both sentences whole (The cat ate the cat slept.). When two people do the action, some keep the verb as swims (Ben and Ana swims.).`,
        words: `Say: "When two sentences share words, join them with and or or." Ask: "Which words are the same? What do we keep once? Does the sentence still sound right?" On Join It with And or Or, children read the box and check the best sentence.`,
        watch: `Level 1 checks three joins: Mom and Dad sang., Ben and Ana swim. and The cat ate and slept. Level 2 checks four and adds one join of the child's own. Level 3 checks three, then joins "Max played. Pam played." and "The bird sang. The bird flew." into two sentences. Accept Max and Pam played. and The bird sang and flew. Check the capital, the end mark and the verb that fits two people.`,
      },
    },
    '2:add-take-away-change-sound': {
      title: `Add, Take Away, or Change a Sound`,
      objective: `Children add a sound (lap to flap, rain to train), take one away (clap to lap, frog to fog) or change one (stop to step, map to mop) and say the new word. On the top level they make a word chain from cat, changing one sound at a time.`,
      routine: `Use Elkonin boxes and chips. Say "clap"; children push a chip for each sound: /k/ /l/ /a/ /p/. Say "Take away /k/"; they pull out the first chip and blend: "lap." For change, they swap one chip and blend. Finish with a quick oral chain around the circle: cat, hat, hot, hop, each child changing one sound.`,
      note: {
        mistake: `Children take away the wrong sound in a blend (frog without /r/ becomes rog) or change two sounds at once. Some think about letters, not sounds, and get stuck where spelling and sound differ.`,
        words: `Say: "Say the word. Change one sound. Blend the new word." Ask: "What sounds do you hear? Which one goes away? What is the new word?" On Add, Take Away, or Change a Sound, children read each direction and circle the new word; say the words aloud for children who need it.`,
        watch: `Level 1 adds and takes away sounds: lap to flap, clap to lap, rain to train, frog to fog, slip to lip. Level 2 adds changing a sound. Level 3 takes /k/ from clap and /s/ from slip, changes stop to step, map to mop and step to stem, then a chain of three words from cat. Accept any chain where each word changes one sound (cat, cot, hot, hop). Say sounds, never letter names.`,
      },
    },
    '2:silent-letters': {
      title: `Silent Letters: kn, gn, wr, mb`,
      objective: `Children learn four silent-letter patterns: k in kn (knife, knee), g in gn (gnat, sign), w in wr (write, wrist) and b in mb (lamb, comb, thumb). They circle the letter they do not hear, then write words with their silent letters from clues.`,
      routine: `Add a silent-letter card to the sound wall: the word knife under /n/, write under /r/, lamb under /m/. Children say each word slowly and tap one finger for each sound they hear, then point to the letter that got no tap: it is silent. Then sort word cards into four groups (kn, gn, wr, mb) and read each group aloud with you.`,
      note: {
        mistake: `Children circle a letter they do hear (n in knife, m in lamb) or forget the silent letter when spelling (rist, com). Some add a silent letter where it does not belong (wrun).`,
        words: `Say: "Some letters are silent. We see them, but we do not hear them." Ask: "Which letter do you not hear? Which pattern is it: kn, gn, wr or mb?" On Silent Letters, children read the box and each word and circle the silent letter.`,
        watch: `Level 1 circles the silent letter in lamb, knife, gnat and write. Level 2 adds writing three words from pictures. Level 3 circles knife and gnat, then writes four words from clues: wreath (on the door), wrist (my watch), write (my name) and comb (my hair). Read the clues aloud if needed: the skill is spelling, not reading the clue. Check that wreath and wrist start with wr.`,
      },
    },
    '2:spell-by-syllables': {
      title: `Spell It Syllable by Syllable`,
      objective: `Children split two-syllable words to spell them: between double consonants (rab-bit, mit-ten, hap-py) and between two small words (rain-bow, cup-cake). They clap the word, then write it one syllable at a time.`,
      routine: `Write rabbit on a card and cut it into rab and bit. Children clap the word and hold up one finger for each part. Then do ladder, mitten and cupcake. For spelling, say a word; children clap it, say the first syllable, write it, say the second, write it, then read the whole word back.`,
      note: {
        mistake: `Children split after the double letter (rabb-it) or before it (ra-bbit) instead of between the two letters, so the parts do not match what they clap. When spelling, some write one of the double letters only (riben for ribbon) or miss the second syllable.`,
        words: `Say: "Clap it. Split it. Spell one part at a time." Ask: "How many parts do you hear? Where is the double letter? Where does it split?" On Spell It Syllable by Syllable, children read the box and circle the split.`,
        watch: `Level 1 splits mitten, ladder, rabbit and pillow. Level 2 adds writing three words from pictures. Level 3 splits rabbit and mitten, then writes hammer, ladder, ribbon and cupcake from clues. Check the double letters in hammer, ladder and ribbon and both small words in cupcake. If a child writes riben, have them clap it and say each part slowly.`,
      },
    },
    '2:before-during-after-reading': {
      title: `Before, During, and After I Read`,
      objective: `Children make a reading plan: before they read, they write why they will read and what they predict; while they read, they ask questions; after they read, they check the prediction against what the text says and answer questions about it.`,
      routine: `Model with a short picture book and a chart of three columns: Before, During, After. Think aloud at each stage: "The title is The Missing Cookies. I read for fun. I predict the dog ate them." Stop once in the middle to ask a question aloud. At the end, mark the prediction yes, almost or no, and point to the words that tell.`,
      note: {
        mistake: `Children write a purpose that is not a reason to read (because the teacher said), or change their prediction after reading so it looks right. Some answer questions from the picture or from guessing, not from the text.`,
        words: `Say: "Good readers plan before, ask during and check after." Ask: "Why will you read this? What do you predict? Was your prediction right? What does the text say?" On Before, During, and After I Read, children write, read, then check the answers.`,
        watch: `Level 1 reads The Missing Cookies (four of twelve cookies are gone; paw prints lead to Biscuit, the puppy) and asks how many were gone and which clue helped Grandma. Level 2 adds the reading plan. Level 3 reads The Kite Contest (no wind, then a breeze after lunch; Ella wins) and has the whole plan: purpose, prediction, a question while reading, and "The text says ...". Accept any purpose and a prediction drawn from the title and picture.`,
      },
    },
    '2:movie-in-my-mind': {
      title: `A Movie in My Mind`,
      objective: `Children make a movie in their mind as they read, using words that help them see, hear and smell, then draw it with three labels from the text. When the reading stops making sense, they choose the best fix-up: reread the sentence and use the clues.`,
      routine: `Read The Fair aloud while children close their eyes. Stop after each sentence and ask: "What do you see? What do you hear? What do you smell?" Children turn and talk, then sketch. Model a fix-up with a hard word: "Lumbered? I will reread and use the clues: a tortoise is slow and heavy, so it walks slowly."`,
      note: {
        mistake: `Children draw a fair they remember, not this one, or label with their own words. Some pick any describing words, not the ones that tell about the thing asked. For a hard word, some choose to skip the page or read faster.`,
        words: `Say: "Words can make a movie in my mind." Ask: "Which words help you see it? Hear it? What is the best fix-up when a word stops you?" On A Movie in My Mind, children read the text, check the answers, then draw or write.`,
        watch: `Level 1 reads The Fair (red and yellow lights on a giant wheel at night; popcorn; kids laughed and screamed) and ends with a drawing with three labels from the text. Level 2 adds the best fix-up twice. Level 3 reads Under the Sea (orange fish darted; a sea turtle glided slowly; seaweed swayed back and forth) and asks how the turtle moves, which words show the seaweed move and the best fix-up for lumbered, then two words from the text and what each helped the child see.`,
      },
    },
    '2:self-text-world-connections': {
      title: `Self, Text, and World Connections`,
      objective: `Children sort connections into text-to-self (my life), text-to-text (another book) and text-to-world (something true in the world), and tell a real connection from a sentence that is not one. They write a comment telling what the text says and what they think about it.`,
      routine: `Hang an anchor chart with three icons: a person, a book, a globe. Read The Garden Club aloud. Model one connection of each kind, then children write one on a sticky note and stick it on the icon that fits. Read a few aloud; the class decides if each is a real connection and which kind.`,
      note: {
        mistake: `Children call any true sentence a connection, even one that does not match the text (I read this story on a Friday). Text-to-text and text-to-world are often confused: a book is text, a fact about many people is world.`,
        words: `Say: "A connection links the text to my life, another text or the world." Ask: "Is it about you, a book or the world? Which part of the text does it connect to?" On Self, Text, and World Connections, children read the text, check the answers and write a comment.`,
        watch: `Level 1 reads The Garden Club and sorts a book where a class grew a pumpkin (text-to-text) and food banks help many families (text-to-world). Level 2 sorts three. Level 3 reads Clean-Up Day and sorts raking leaves with my family (self), a book where a class cleaned a park (text) and I read this story on a Friday (not a connection), then asks how the neighbors helped. Accept a comment that tells what happened and an opinion with because.`,
      },
    },
    '2:print-web-infographic': {
      title: `Print, Web Page, or Infographic?`,
      objective: `Children compare one topic in three kinds of text: a print article (words and photos on paper), a web page (words, photos, links and videos) and an infographic (facts in one picture with icons and numbers). They tell what each part does: a video, a chart, an icon, a caption and a link.`,
      routine: `Show one topic three ways: a printed article, a web page on the board and a simple infographic. Children walk around and put a sticky dot on a part they can click, a part they can hear and a part that tells about a picture. Talk about which one is best for which job, and list the parts on an anchor chart.`,
      note: {
        mistake: `Children think every text can be clicked, or that an icon is just a decoration. Some mix up a caption (it tells about a photo) and a link (it opens a new page). An infographic is often called a poster.`,
        words: `Say: "Each kind of text uses different parts." Ask: "Can you click it? Can you hear it? What does this part do?" On Print, Web Page, or Infographic?, children read the box and check the answers.`,
        watch: `Level 1 asks what a video adds to a dolphin web page (moving pictures), what a speaker icon does (plays sound), which one you can only read on paper (a print article) and what a caption does. Level 2 adds matching four parts. Level 3 asks which kind shows facts with icons and numbers (an infographic) and which has links, then matches five parts: a video, a chart, an icon (stands for something), a caption and a link.`,
      },
    },
    '2:text-structure-and-purpose': {
      title: `How Text Structure Helps the Author`,
      objective: `Children name how an informational text is built (steps in order, compare and contrast, or problem and solution), find the signal words (first, both, but) and tell why the author chose that structure: to teach how, to show alike and different, or to show how a problem was fixed.`,
      routine: `Make an anchor chart with three structures and their signal words. Read Frogs and Toads aloud; children hold up two fingers whenever they hear both or but. Ask: "What is the author showing?" Then read a short problem-and-solution text and repeat. Partners sort five sentence strips under the three structures.`,
      note: {
        mistake: `Children name the topic (frogs) instead of the structure, or call any text with animals "describing." Some see but and think it is a problem, not a difference. Choosing the author's reason, they pick what they would want to read.`,
        words: `Say: "Authors build texts in different ways. Signal words tell us how." Ask: "Which words signal the structure? Why did the author choose it?" On How Text Structure Helps the Author, children read the box and the text and check the answers.`,
        watch: `Level 1 reads Frogs and Toads and asks for the structure (compare and contrast), a word that shows a difference (But) and why the author used it. Level 2 adds the best structure for two more topics. Level 3 reads The Crowded Bike Rack (the students wrote a letter; now there is a second rack) and asks for the structure (problem and solution), the problem and the reason, then another way to solve it. Accept any real solution.`,
      },
    },
    '2:publish-and-share': {
      title: `Publish and Share My Writing`,
      objective: `Children choose the best audience for a piece of writing (Grandpa for a birthday poem, the school nurse for a thank-you letter, families for a class trip story), check their final copy against a list, share it and write what their readers said and what they will try next.`,
      routine: `Hold an author's celebration. Each child places a final copy on a desk with a blank comment card. Classmates walk around, read and write one kind, specific comment ("I liked the part when ..."). Back at their desks, authors read their cards and write what their readers said and one thing they will try next time.`,
      note: {
        mistake: `Children pick an audience who is named in the writing but would not read it, or someone they like. On the final copy list, some check every box without looking at their work. Reader comments are often just "good."`,
        words: `Say: "Authors think about who will read their writing." Ask: "Who would want to read this? Did you check each part of your final copy? What did your readers say?" On Publish and Share My Writing, children read each piece and check the best audience.`,
        watch: `Level 1 checks four audiences (Grandpa, the school nurse, readers in our class for a book review, kids and families for bike safety facts) and the final copy list: a title, fixed spelling, capitals and end marks, neat handwriting with spaces, a matching picture, a known audience. Level 2 adds what readers said. Level 3 adds what the child will try next. Check the final copy list against the child's own piece, not just the boxes.`,
      },
    },
    '2:research-questions-and-sources': {
      title: `Research Questions and My Sources`,
      objective: `Children choose a research question that can be answered with facts (How do honeybees make wax?) over an opinion question (Do you like honeybees?), read a book cover for its title, author and publisher, and write the book in a sources list: the title, then the author.`,
      routine: `Pass around three real nonfiction books. Partners find the title, the author and the publisher on each cover and title page and point to each for the class. Start a class sources list on chart paper with the title, then the author. Then sort question cards into two piles: we can find out (research) and we just like (opinion).`,
      note: {
        mistake: `Children choose a question about themselves (What is your favorite bug?) because it is about the topic. On the cover, the publisher is often taken for the author. Some list the topic (Sea Turtles) as the title.`,
        words: `Say: "A research question asks for facts. A source is where we found them." Ask: "Can we answer it with facts? Who wrote the book? Why do we write the author in our sources list?" On Research Questions and My Sources, children read and check the answers.`,
        watch: `Level 1 checks questions about cactus plants, honeybees and rainbows (How do rainbows form?), then reads the cover of Sea Turtles of the Gulf by Maria Delgado (Bluewater Books, 2021) and asks for the author and why we list authors (to show who wrote the facts). Level 2 asks three questions. Level 3 reads Ocean Animals A to Z by Lily Chen and has children write it as a source. Check the order: title first, then author.`,
      },
    },
    // ================================================================ Grade 3
    '3:give-and-follow-directions': {
      title: `Follow the Walk on the Town Map`,
      objective: `Children listen to a walk on a town map (Start at the pool. Walk 3 blocks west. Last, walk 1 block south.), say it back, follow it with a finger and name where they end. On the top level they write directions between two places for a partner and check where the partner ends.`,
      routine: `Tape a grid of streets on the floor with signs for a few places and a compass rose. Give a walk once; one child restates it and another walks it. The class checks the stop. Then partners write directions on a sticky note from one sign to another, swap, walk them, and the writer checks if the walker ended in the right place.`,
      note: {
        mistake: `Children mix up east and west on the map, or count the place they start on as a block. Some move before restating, then lose the second step. Written directions often leave out the direction or the number of blocks.`,
        words: `Say: "Say the walk back first. Each step from one place to the next is one block." Ask: "Where do you start? Which way is west? How many blocks? Where are you now?" On Follow the Walk on the Town Map, read each walk from the teacher page once.`,
        watch: `Level 1 has three walks ending at the farm market, the school and the park. Level 2 has four walks. Level 3 has two walks (one ends at the police station; the other asks which place you walked past) and asks children to write directions from the post office to the movie theater, then read them to a partner. Check each written step for a direction (north, south, east, west) and a number of blocks. Say each walk only once.`,
      },
    },
    '3:syllable-types-split-and-spell': {
      title: `Syllable Types: Split It and Spell It`,
      objective: `Children learn six kinds of syllables: closed (nap), open (ro), VCe (cake), vowel team (rain), r-controlled (gar) and the final stable syllable consonant-le (ble). They split long words (nap-kin, ro-bot, hun-dred), name the kind of syllable and spell long words one syllable at a time.`,
      routine: `Post six syllable-type cards on the sound wall with a key word on each. Write a long word on a strip, and children find the vowels first, then the consonants between them, and cut the strip where it splits. Each child names the kind of each part and holds up its card. Spell two words together, one syllable at a time.`,
      note: {
        mistake: `Children split every word after the first vowel (na-pkin) or keep a blend apart (hund-red). In an open syllable (ro, ti, pa), many read the short vowel. Spelling turtle, some write turtel, missing the consonant-le pattern.`,
        words: `Say: "Find the vowels. Look at the consonants between them. Split it, then read each part." Ask: "Is this part closed or open? Does the vowel say its name?" On Syllable Types, children read the box and circle the answers.`,
        watch: `Level 1 splits napkin, hundred, robot and tiger. Level 2 adds naming the kind of syllable and spelling two words. Level 3 names the part in dark letters in cupcake (VCe), helmet (closed) and paper (open), then spells raincoat, turtle, market and sixteen from clues. Check each part of the written word: rain (vowel team), tur (r-controlled), tle (consonant-le), six and teen.`,
      },
    },
    '3:compound-contractions-abbreviations': {
      title: `Compound Words, Contractions, and Abbreviations`,
      objective: `Children tell three kinds of short and joined words apart: a compound word joins two words (sun + flower), a contraction joins two words with an apostrophe for the missing letters (would not = wouldn't), and an abbreviation is a short form, often with a period (St., Jan., Dr.).`,
      routine: `Make three columns on an anchor chart. Hold up word cards and children sort them: rainbow, I've, Mr. For contractions, write the two words, then cover the missing letters with a sticky note shaped like an apostrophe. For abbreviations, read a class address and a calendar together and find St., Ave. and the short month names.`,
      note: {
        mistake: `Children put the apostrophe where the words join (would'nt) instead of where letters are missing. They mix up they're and there are, and read St. in an address as Stop; there it means Street (in a name like St. Louis it means Saint). Some forget the period on an abbreviation.`,
        words: `Say: "A compound joins two words. A contraction leaves letters out. An abbreviation is a short form." Ask: "Which two words make it? What letters are missing? What does it stand for?" On Compound Words, Contractions, and Abbreviations, children read the box and circle.`,
        watch: `Level 1 asks which two words make wouldn't, they're and I've, then what St., Jan. and Dr. stand for. Level 2 adds three words from clues. Level 3 asks what St. and Dr. stand for, then dictation: say I'm, we'll, Feb., Mr. and rainbow, one at a time; children write and check. Check the apostrophe, the capital and the period in Mr. and Feb.`,
      },
    },
    '3:prepositional-phrases': {
      title: `Prepositional Phrases: Where, When, and How`,
      objective: `Children find the prepositional phrase in a sentence (it starts with a preposition and ends with a noun: behind the shed), tell whether it says where, when or how, and add phrases to make sentences more exact.`,
      routine: `Show a plain sentence: "The squirrel buried the nut." Children ask three questions: Where? When? How? Partners add one phrase for each on sentence strips (under the oak tree, before winter, with its paws) and read the longer sentence aloud. Sort the phrases on a three-column anchor chart: where, when, how.`,
      note: {
        mistake: `Children include the verb (hid behind) or stop before the noun (behind the). They think every phrase tells where, so by bus and with a smile are hard. A phrase at the start (After the storm) is often missed.`,
        words: `Say: "A prepositional phrase starts with a word like by, after or behind and ends with a noun." Ask: "Where does the phrase start and end? Does it tell where, when or how?" On Prepositional Phrases, children read the box and each sentence and check or circle.`,
        watch: `Level 1 finds by bus, After the storm, across the path and behind the couch. Level 2 adds where, when or how. Level 3 sorts under the oak tree (where), after school (when) and with a big grin (how), then adds a where phrase to "The squirrel buried the nut." and a when phrase to "We played tag." Check that each added phrase starts with a preposition and ends with a noun.`,
      },
    },
    '3:homophones': {
      title: `Homophones: Their, There, They're, and More`,
      objective: `Children choose the homophone that fits a sentence: their (belongs to them), there (in that place), they're (they are); to, too and two; hear and here. On higher levels they write the right homophone for a word that sounds right but is spelled wrong (flower for flour).`,
      routine: `Make an anchor chart with a picture clue for each word: there has here inside it (a place), their has an heir who owns things, they're has an apostrophe for "they are." Read sentences aloud with a blank; children hold up a card with the word that fits and say why. Try reading they're as "they are" to test it.`,
      note: {
        mistake: `Children pick there for every sentence or choose by how the word looks. Some do not test they're by saying "they are." When writing a homophone, many copy the wrong spelling (right for write, see for sea).`,
        words: `Say: "Homophones sound the same but have different spellings and meanings." Ask: "Does the word mean a place, belongs to them, or they are? Can you say 'they are' in its place?" On Homophones, children read the box and circle the word that fits.`,
        watch: `Level 1 has four blanks: They're going to the game; over there; their coats; walked to the park. Level 2 adds writing three homophones. Level 3 has two blanks, then writes flour (pancakes), write (your name) and sea (whales) for the misspelled sound-alike, then a sentence with there and one with their. Check the meaning of each word in the child's sentences, not only the spelling.`,
      },
    },
    '3:capitals-titles-holidays-places': {
      title: `Capital Letters: Titles, Holidays, and Places`,
      objective: `Children capitalize a title before a name (Mayor Lopez, Dr. Kim) but not without a name (the mayor spoke), holidays (Thanksgiving, Labor Day) and the names of places (Austin, Texas; the Rio Grande; the Alamo). They check the sentence written right, then fix words that need a capital.`,
      routine: `Read a short class letter that has no capitals in names. Children act as editors with a highlighter: one color for titles before names, one for holidays, one for places. Make an anchor chart of local examples from your own town and state. Then each child writes one sentence about a place they have visited, with its capital letters.`,
      note: {
        mistake: `Children capitalize a title without a name (the Mayor spoke) or forget it before a name (governor Reyes). In two-word names, they capitalize one word only (Gulf of mexico, rio Grande). Small words like of stay lowercase.`,
        words: `Say: "Names of people, titles before names, holidays and places start with a capital letter." Ask: "Is the title before a name? Is it the name of a holiday or a real place?" On Capital Letters, children read the box and check or fix.`,
        watch: `Level 1 checks the right sentence for the Gulf of Mexico, Dr. Patel, Mayor Lopez and Austin, Texas. Level 2 adds fixing three words. Level 3 fixes five words: Governor (Reyes), Nurse (Diaz), Rio (Grande), Labor (Day) and Alamo. Check that the child writes only the fixed word with its capital, and that of in Gulf of Mexico stays small.`,
      },
    },
    '3:proofread-and-publish': {
      title: `Proofread, Name the Rule, and Publish`,
      objective: `Children find and fix the misspelled word in a sentence, name the spelling rule that fixes it (drop the silent e: baking; change y to i: ponies; double the last consonant: running), and check their final copy before they publish: title, margins, paragraphs, spelling, audience.`,
      routine: `Post the three rules on an anchor chart with a model word for each. Show a short paragraph with three errors. Partners read it aloud in a whisper, circle a word that looks wrong, then point to the rule that fixes it. Fix the paragraph together and add each fixed word under its rule.`,
      note: {
        mistake: `Children circle a correct but long word, or fix the spelling without knowing why. They keep the e before -ing (makeing), add s to a y word (ponys) and miss the doubled consonant (runing). Some think "friend" follows a rule; it is a word to learn by heart.`,
        words: `Say: "Proofread, fix it, and name the rule." Ask: "Which word looks wrong? Which rule fixes it: drop the e, change y to i, or double the consonant?" On Proofread, Name the Rule, and Publish, children read each sentence, circle, write the word right and check the rule.`,
        watch: `Level 1 fixes Ther (There), ponys (ponies) and bakeing (baking) and names the rules for ponys and bakeing. Level 2 fixes four words. Level 3 fixes makeing (making), frend (friend) and runing (running), then checks the final copy: a title, margins on both sides, a paragraph for each new part, spelling checked, and an audience (a class book, a display or a family). Check the child's own piece against the list.`,
      },
    },
    '3:abc-order-third-letter': {
      title: `ABC Order to the Third Letter`,
      objective: `Children put words in ABC order when the first two letters are the same, by looking at the third letter: cab, can, cat. They circle the word that comes first, number four words in order, and on the top level make their own list of sl words.`,
      routine: `Give groups four word cards that start with the same two letters (chirp, chew, chug, chop). Children line up holding the cards in ABC order, then point to the third letter of each and say it aloud. Swap cards and repeat. Show how a dictionary uses the same order, with guide words at the top of the page.`,
      note: {
        mistake: `Children order by the first letter only and leave the rest as they come, or look at the last letter. Some skip a letter of the alphabet when comparing (h and i). When the third letter is the same too, they stop.`,
        words: `Say: "When the first two letters match, look at the third letter." Ask: "Which letters are the same? What is the third letter of each word? Which comes first in the alphabet?" On ABC Order to the Third Letter, children read the box and circle or number.`,
        watch: `Level 1 circles the first word in five sets, such as tree (truck, trot, tree), shark (she, shark, shut) and bag (bat, bake, bag). Level 2 numbers words in order. Level 3 numbers five sets of four, such as chew, chirp, chop, chug and stay, step, stick, stop, then writes four sl words with different third letters in ABC order. Keep an alphabet strip on the desk.`,
      },
    },
    '3:purpose-predict-check': {
      title: `Set a Purpose, Predict, and Check`,
      objective: `Children use the title, the picture and the kind of text (a folktale, a mystery) to set a purpose and predict, then read and check the prediction: yes, almost or no. On the top level they test the prediction by quoting words from the text.`,
      routine: `Show a title and the label "A folktale." Think aloud: "Folktales often explain how something came to be, so I predict this one explains why owls stay up at night." Children turn and talk about their own purpose and prediction. After reading, they find one sentence that proves or changes their prediction and read it aloud.`,
      note: {
        mistake: `Children predict from the picture alone and ignore the kind of text. After reading, some only write "yes" with no words from the text. A purpose like "because we have to" is not a reason to read.`,
        words: `Say: "The title, the picture and the kind of text help me predict." Ask: "What do you know about folktales or mysteries? What words in the text show your prediction was right or wrong?" On Set a Purpose, Predict, and Check, children write, read and check the answers.`,
        watch: `Level 1 reads the folktale Why the Owl Stays Up at Night (Owl woke up early and kept the lonely moon company) and asks why Owl was awake and what the folktale explains. Level 2 asks three questions. Level 3 reads the mystery The Science Fair Mystery (Mr. Cole moved Jada's volcano away from wet paint) and asks why he moved it and how it ended, then a sentence quoting the text. Accept a prediction drawn from the title and the kind of text.`,
      },
    },
    '3:mental-images-sketch': {
      title: `Mental Images: Sketch What You Read`,
      objective: `Children make mental images from the words an author chooses: words that help them see (like dirty cotton balls), hear (echoed), smell (wet stone) and feel. They sketch the image with three labels from the text, or write about it with sound and touch words.`,
      routine: `Read The Thunderstorm aloud twice. The first time, children only listen with eyes closed. The second time, they raise a hand when they hear a word that helps them see, hear, smell or feel. Write those words on a five-senses anchor chart, then children sketch quickly and label three parts with words from the chart.`,
      note: {
        mistake: `Children draw a storm from their own life and label with their own words. Some choose words that are in the text but do not describe the thing asked (the tin roof for the clouds). Comparisons with like are often read literally.`,
        words: `Say: "Authors choose words that help us see, hear, smell and feel." Ask: "Which words help you see the clouds? Which word helps you hear? What does like icicles make you picture?" On Mental Images, children read the text, circle the answers and sketch or write.`,
        watch: `Level 1 reads The Thunderstorm (clouds like dirty cotton balls over the ranch; horses close and wet in the corral) and ends with a sketch with three labels from the text. Level 2 asks four questions. Level 3 reads The Cave (rocks like icicles; footsteps echoed; the air smelled like wet stone; flashlights made circles of light) and ends with two sentences using a sound word and a touch word from the text, such as echoed and damp.`,
      },
    },
    '3:connections-self-text-world': {
      title: `Connections: Self, Text, and World`,
      objective: `Children make text-to-self, text-to-text and text-to-world connections, name the part of the text each one connects to, and fill in a connections chart that includes a book they chose themselves.`,
      routine: `Read The New Student aloud. Model a think-aloud with a quote: "This part, 'he did not know anyone at school,' reminds me of my first day at a new job." Children write one connection on a sticky note that starts with a quote from the text, then post it on a three-column anchor chart: self, text, world. Read a few aloud.`,
      note: {
        mistake: `Children write a connection with no part of the text named, or one that only shares a word (Ana is my cousin's name). Text-to-text needs a real book title. Some retell the story instead of connecting.`,
        words: `Say: "A connection names a part of the text and tells how it is like my life, another text or the world." Ask: "Which part of the text are you thinking of? How is it the same?" On Connections: Self, Text, and World, children read, check the answers and write.`,
        watch: `Level 1 reads The Recycling Team (Ana's class made posters to teach what goes in the bins) and sorts a book where kids cleaned up a beach (text-to-text), then asks why they made posters and how Ana felt (proud), and ends with a text-to-self connection. Level 2 adds the connections chart. Level 3 reads The New Student (Kenji shows Lucia how to fold a paper crane) and fills in the whole chart with a book the child chose. Check each connection names its part of the text.`,
      },
    },
    '3:kinds-of-traditional-tales': {
      title: `Fable, Fairy Tale, Folktale, Legend, or Myth?`,
      objective: `Children tell five kinds of traditional tales apart: a fable (animals act like people; a lesson), a fairy tale (magic, royalty, giants), a folktale (told aloud for years; often a trickster), a legend (a hero who may have been real) and a myth (explains something in nature).`,
      routine: `Make a five-column anchor chart with a clue for each kind. Read aloud the beginning of a tale for each, from many cultures. After each, groups hold up a card with the kind and name their clue. Then each group gets a tale from the class library, finds two clues and adds the title to the chart.`,
      note: {
        mistake: `Children call any old story a folktale or any animal story a fable, even without a lesson. A legend and a myth are often mixed: a legend is about a hero who may have been real; a myth explains something in nature, often with gods or goddesses. A "why" story with animals, like Why the Owl Stays Up at Night, is a folktale (a pourquoi tale), not a myth.`,
        words: `Say: "Each kind of tale has clues." Ask: "Is there a lesson? Magic? A hero who may have been real? Does it explain something in nature?" On Fable, Fairy Tale, Folktale, Legend, or Myth?, children read the box and each beginning and check the kind.`,
        watch: `Level 1 has four beginnings: a princess with a talking magic mirror (fairy tale), a brave ranger who rode a thousand miles in one night (legend), a proud hare and a slow tortoise (fable) and one that explains something in nature (myth). Level 2 adds the clue for three kinds. Level 3 checks two kinds and two clues (it ends with a lesson; it explains something in nature), then the child names a fable or fairy tale and writes two clues.`,
      },
    },
    '3:major-minor-characters': {
      title: `Major and Minor Characters`,
      objective: `Children tell the major character, the one the story is mostly about, from minor characters, who appear less but help or trouble the major character. They explain what each minor character does to the major character and fill in a character web.`,
      routine: `Draw a character web on chart paper: the major character in the center, minor characters around it. Read The Spelling Bee aloud. For each minor character, ask "What does this character do to the major character?" and write help or trouble on the line. Partners then build a web for a book they know.`,
      note: {
        mistake: `Children choose the character who acts most dramatically (Trent) as the major character, or the one named first. Some say a minor character "is mean" without saying what they do to the major character.`,
        words: `Say: "The major character is the one the story is mostly about. Minor characters help or trouble the major character." Ask: "Who is the story mostly about? What does this character do to them?" On Major and Minor Characters, children read the box and the story and check the answers.`,
        watch: `Level 1 reads The Spelling Bee (Marco; his sister Elena quizzed him; Trent whispered "You'll never win") and asks for the major character, how Trent troubles Marco and whose words helped Marco on stage (Elena's). Level 2 adds the web. Level 3 reads The Class Play (Liam plays the king; Noor practices with him; Dev wants to be king) and has the whole web and which minor character mattered most, and why. Accept either Noor or Dev with a reason from the text.`,
      },
    },
    '3:setting-shapes-plot': {
      title: `How the Setting Shapes the Plot`,
      objective: `Children explain how the setting (where and when) shapes the plot (what happens): a sudden cold wind makes a family leave a picnic; dinosaur skeletons in a dark museum make shadows that scare a scout. They write two sentences with words from the text.`,
      routine: `Make a cause-and-effect chart: "Because of the setting ... so ...". Read The Blue Norther aloud; children stop you each time the weather changes something that happens. Then partners change the setting (a sunny beach) and tell how the plot would change. Share two ideas with the class.`,
      note: {
        mistake: `Children describe the setting but do not link it to an event, or link an event to something else (They were done eating). A blue norther may be a new term for children who are new to Texas; it is a sudden cold wind from the north.`,
        words: `Say: "The setting can make things happen." Ask: "Where and when does it happen? What happens because of the place or the time?" On How the Setting Shapes the Plot, children read the box and the story and check the answers.`,
        watch: `Level 1 reads The Blue Norther (a warm afternoon picnic; a cold wind blows in from the north; they pack up fast) and asks how the setting changes the plot, what a blue norther is and why they packed up. Level 2 asks four questions. Level 3 reads Night at the Museum Sleepover (dinosaur skeletons make huge shadows after the lights go off; Diego screams; it is only the guard) and asks for the setting and what made the shadows, then two sentences with words from the text.`,
      },
    },
    '3:comic-web-page-audiobook': {
      title: `Comic, Web Page, or Audiobook?`,
      objective: `Children compare how a comic (panels, speech bubbles, caption boxes), a web page (words, photos, links, videos and a search bar) and an audiobook (a reader's voice, sound effects and music) tell a story or give facts, and choose the best kind of text for a job, with reasons.`,
      routine: `Set up three stations: a comic page, a child-safe web page on a tablet and an audiobook clip with headphones. Groups spend a few minutes at each and list what that text uses on a sticky note. Back together, build a three-column anchor chart and ask: "Which would you choose to learn about sharks? Why?"`,
      note: {
        mistake: `Children think a caption box is a speech bubble, or that an audiobook has pictures. Some choose a text by what they like best and give no reason tied to what the text can do (videos show how sharks move).`,
        words: `Say: "Each kind of text uses its own parts to tell or teach." Ask: "How does an audiobook show a door slammed? What shows the words a character says? Which text lets you click for more?" On Comic, Web Page, or Audiobook?, children read the box and check the answers.`,
        watch: `Level 1 asks how an audiobook shows a door slammed (a sound effect), which text has no pictures at all (an audiobook), why a comic uses a caption box and what shows a character's words (a speech bubble). Level 2 adds matching three parts. Level 3 asks two questions and matches a search bar (web page), background music (audiobook) and a speech bubble (comic), then two reasons for choosing a text to learn about sharks. Accept any choice with two real reasons.`,
      },
    },
    '3:text-structure-and-purpose': {
      title: `Text Structure and the Author's Purpose`,
      objective: `Children name four text structures (sequence, compare and contrast, cause and effect, problem and solution), find the signal words (so, because, as a result; first, next, then, finally) and explain how the structure helps the author's purpose.`,
      routine: `Post an anchor chart of the four structures with their signal words. Read Why Leaves Fall aloud; children hold up a fist when they hear a cause-and-effect signal word. Then give groups four short paragraphs; they highlight the signal words and name each structure. Ask: "Why did the author build it this way?"`,
      note: {
        mistake: `Children name the topic (leaves, tortillas) instead of the structure. Some choose sequence for any text about something that changes, even when it explains why (cause and effect). Explaining how the structure helps is the hardest part.`,
        words: `Say: "Signal words show how a text is built." Ask: "Which words signal the structure? What causes what? Why is this structure best for what the author wants to do?" On Text Structure and the Author's Purpose, children read the box and the text and check the answers.`,
        watch: `Level 1 reads Why Leaves Fall and asks for the structure (cause and effect), the signal words (so, because, as a result) and what causes the leaves to stop making food (less light). Level 2 adds the best structure for two more topics. Level 3 reads Making Tortillas and asks for the structure (sequence), its signal words and why the author used it (to teach the steps in order), then two sentences on why sequence is best. Accept: so you do the steps in the right order.`,
      },
    },
    '3:audience-purpose-message': {
      title: `Audience, Purpose, and Message`,
      objective: `Children find who a text was written for (its audience), why (to inform, to entertain or to persuade) and the big idea the author wants readers to remember (its message), in an ad and a sign. On the top level they write all three in their own words.`,
      routine: `Bring three short real texts: a store ad, a school sign and a joke. Groups read each and fill in a three-row chart: Who is it for? Why was it written? What should I remember? Share and compare. Point out that an ad wants you to do something (persuade) and a sign gives rules (inform).`,
      note: {
        mistake: `Children name the author or a person in the text as the audience (Maya's teacher). They choose a detail (from 10 to 2) as the purpose clue. The message is often a single fact instead of the big idea (Buy lemonade to help the class).`,
        words: `Say: "Ask three questions: Who is it for? Why was it written? What does the author want me to remember?" Ask: "Which words show the purpose? What is the big idea?" On Audience, Purpose, and Message, children read the box and the text and check the answers.`,
        watch: `Level 1 reads the Lemonade Stand Ad (Maya's stand; every cup helps the class buy new library books) and asks for the audience (thirsty neighbors), the purpose clue (Come to Maya's Lemonade Stand!) and the message. Level 2 asks four questions. Level 3 reads the Pool Rules Sign and asks for the audience (people who swim at the pool), the purpose (to inform people of the rules) and the rule for young children, then the child writes all three. Accept a message such as: stay safe at the pool.`,
      },
    },
    '3:voice-and-hyperbole': {
      title: `Voice and Hyperbole`,
      objective: `Children hear a narrator's voice (excited, grumpy, worried, funny) in the words the author chooses, find hyperbole (a big exaggeration that is not meant to be true: This backpack weighs a ton!) and tell what it really means. On the top level they write a hyperbole of their own.`,
      routine: `Read the same sentence in three voices: excited, grumpy, worried. Children name each voice and the words that show it. Then play "Really means": say a hyperbole ("I'm so hungry I could eat a horse") and partners say what it really means. Collect the best ones on an anchor chart with their real meanings.`,
      note: {
        mistake: `Children read hyperbole literally (My teeth are made of ice) or pick a true but strong sentence (That dog is very big) as hyperbole. Naming the voice, some pick how they would feel instead of what the narrator's words show.`,
        words: `Say: "Voice is how the narrator sounds. Hyperbole is an exaggeration that is not meant to be true." Ask: "How does the narrator sound? Which words show it? Could this really be true? What does it really mean?" On Voice and Hyperbole, children read the box and check the answers.`,
        watch: `Level 1 checks two hyperboles (a million things to do; a dog as big as a house) and what two others mean (It is very cold; I am very hungry). Level 2 adds the narrator's words. Level 3 reads The Science Test (My stomach did flip-flops; What if I forget everything?; until my eyes almost fell out) and asks how the narrator sounds (worried), which words show it and which phrase is a hyperbole, then a hyperbole about a hot day and its meaning.`,
      },
    },
    '3:paraphrase-and-works-cited': {
      title: `Paraphrase and Works Cited`,
      objective: `Children tell a paraphrase (the fact in their own words) from plagiarism (the author's words copied as their own) and from a note that changes the fact. They read a class sources list and write a works cited entry: the author's last name first, then the title and the year.`,
      routine: `Read a fact from a class book aloud. Close the book and think aloud: "Now I say it in my own words without looking." Partners do the same with a new fact, then open the book and check that the fact is still true and the words are different. Build a works cited list on chart paper for the books the class used.`,
      note: {
        mistake: `Children change one or two words and call it a paraphrase, or choose a note that is in their own words but tells a different fact (Armadillos have hard shells). In works cited, they put the first name first or start with the title.`,
        words: `Say: "A paraphrase keeps the fact and changes the words. We list our sources so readers know who wrote the facts." Ask: "Is the fact the same? Are the words your own? What comes first in each entry?" On Paraphrase and Works Cited, children read the box and the sources and check the answers.`,
        watch: `Level 1 checks the paraphrase three times: armadillos hold their breath about six minutes, the Rio Grande is part of the border between Texas and Mexico, and a honeybee visits about 50 flowers on one trip. Level 2 adds the sources. Level 3 reads the class sources on monarch butterflies (Wings Over Texas; "Going South"; Milkweed Friends) and asks who wrote Milkweed Friends (Jo Nash) and what comes first (the author's last name), then the works cited page. Children underline book titles in handwriting.`,
      },
    },
  },
};
