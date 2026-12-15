'use strict';
/**
 * Teacher notes, English: the lessons of the curriculum batch T3 (English E5 step P3, 2026-12-15; placed by
 * scripts/units/year/place-ready-e5.en.curriculum-t3.js). One note per lesson: the 37 new Grade 2 and Grade 3
 * literacy page types of T3 (Level Set ycc; points added by scripts/units/year/add-points-t3.en.js; nine types join an
 * existing teaching point of the same skill: 2:discussion-roles, 2:ask-to-clarify, 2:listen-and-comment,
 * 3:abstract-nouns, 3:spoken-and-written, 3:discussion-stay-on-topic, 3:interview, 3:short-talk, 3:write-for-a-reader).
 * Every note was written from what the pages print (lcs-stage-d/stage-f/curr-en/t3/TEXT-DUMP.md, the fixed version).
 * Every lesson has its hands-on routine; a talk or listening page has the talk routine the class does. A note fits its
 * sheet of the teacher guide: at most 1,900 letters, the routine included.
 */
module.exports = {
  loc: 'en',
  points: {
    // ---------------------------------------------------------------- Grade 2: Sentences and Grammar
    '2:collective-nouns': {
      title: 'Group Words: a Flock, a Herd, a Team',
      objective: 'Children choose the collective noun that names a group as one (a school of fish, a herd of elephants, a flock of birds, a bunch of grapes) and use a group word in a sentence of their own.',
      routine: 'Give each table a bag of small toy animals or picture cards: birds, cows, fish, bees, wolves. Children make a group of one kind on the table and name it with a group word from the chart: "a flock of birds," "a herd of cows." Then write a group word on the board without its noun ("a team of ...") and partners say what could be in it.',
      note: {
        mistake: 'Children choose the group word they know best for every group (herd for birds, flock for bees). "A school of fish" sounds wrong to many, because they know school as a building. In the own sentence, many write a plural with no group word ("Birds flew away.").',
        words: 'Say: "A group word names many things as one group: a flock of birds, a herd of cows, a team of players." Ask: "What is in the group? Which word names it? Try each word in the sentence: does a herd of birds sound right?" On Group Words: a Flock, a Herd, a Team, read each sentence aloud; children circle or write the group word.',
        watch: 'Right on Level 1: school (fish), herd (elephants), flock (birds), swarm (bees), bunch (grapes); the second copy adds a herd of cows and a pack of wolves. Level 2 adds a stack of books and a deck of cards. Level 3 has a word box with one word not used (herd) and adds a litter of puppies, a band of musicians, and a team of players; its own sentence needs a group word that is not in the box. Any group word used correctly is right in an own sentence.',
      },
    },
    '2:reflexive-pronouns': {
      title: 'Myself, Ourselves: Reflexive Pronouns',
      objective: 'Children find who a sentence is about and choose the reflexive pronoun that points back to that person or thing: myself, yourself, himself, herself, itself, ourselves, themselves.',
      routine: 'Pairs share a hand mirror. One child looks in and says, "I see myself." The partner points and says, "You see yourself." Then hold up picture cards (a boy, a girl, a puppy, two friends) and the class says the sentence for each: "He sees himself," "She sees herself," "It sees itself," "They see themselves." Last, everyone together: "We see ourselves." Post the chart I → myself ... they → themselves.',
      note: {
        mistake: 'Children choose by the last word they hear, not by who the sentence is about. They mix himself and herself, and ourselves and themselves ("We cleaned up the room by themselves"). Some write "hisself" or "theirselves," which are not standard English.',
        words: 'Say: "A -self word points back to the one the sentence is about. One: -self. More than one: -selves." Ask: "Who is the sentence about? Is it one or more? Is it you, me, or us?" On Myself, Ourselves: Reflexive Pronouns, children find who the sentence is about, use the chart (I → myself, we → ourselves), and circle the word.',
        watch: 'Level 1 prints the chart and has one person or animal in each sentence (Lily → herself, the puppy → itself). Level 2 adds we → ourselves and my sisters → themselves. Level 3 has a word box (a word can be used twice, and some are not used) and asks for a sentence with myself, e.g. "I made my bed by myself." "Did you hurt ____ on the slide, Leo?" speaks to Leo: a child who writes himself is told that Leo is the one we talk to, so it is yourself.',
      },
    },
    '2:answer-in-a-complete-sentence': {
      title: 'Answer in a Complete Sentence',
      objective: 'Children answer a question in a complete sentence that gives the detail that was asked for (Where did you go? I went to the lake with my aunt.), not in a part of a sentence.',
      routine: 'Talk routine: pairs stand in an inside and an outside circle. The inside partner reads a question card ("What did you eat for lunch?"); the outside partner answers in a complete sentence that uses words of the question ("I ate ..."). The asker gives a thumbs up when the answer has a naming part and a telling part and tells what was asked. Then the outside circle moves one step.',
      note: {
        mistake: 'Children answer with a part of a sentence ("To the lake." "The bus."). Others give a complete sentence that does not answer the question ("The lake is big and blue."). On Level 3 every question asks two things, and many answer only the first (what they built, but not what they used).',
        words: 'Say: "A complete sentence has a naming part and a telling part. Use the words of the question in your answer." Ask: "What did the question ask? Did your answer tell it? Can you start with I went, I rode, My favorite?" On Answer in a Complete Sentence, children check the complete answer that tells what was asked, then write their own.',
        watch: 'Right on Level 1: "I am wearing a coat because it is cold outside.", "I went to the lake with my aunt.", "I rode the bus to school today.", "My favorite animal is the tiger." Level 2 asks children to turn "the tiger" and "a turkey sandwich and an apple" into complete sentences. Level 3 has four two-part questions; any complete sentence that gives both details is right, e.g. "I built a fort out of blankets and chairs."',
      },
    },
    // ---------------------------------------------------------------- Grade 2: Opinion Writing and Letters
    '2:formal-and-informal-english': {
      title: 'Talking to a Friend or Writing to the Principal',
      objective: 'Children tell informal English (friend talk: hey, gonna, super) from formal English (a letter to the principal: Dear, please, complete sentences, no slang) and rewrite an informal sentence in formal English.',
      routine: 'Act out two scenes: greet a puppet friend at recess ("Hey! That game was super cool!"), then read a letter to the principal ("Dear Mrs. Lopez, Thank you for the new books."). Children name the difference. Then read sentence strips in two voices, a playground voice and a letter voice; children walk to the side of the room labeled friend talk or letter English.',
      note: {
        mistake: 'Children think a polite sentence is always formal: "Thanks a bunch for the new books!" is polite but still friend talk. Some sort by the topic (school words mean formal). When they rewrite, they keep the slang ("Our class is gonna plant a garden, Mrs. Lopez") or only add "Dear" in front.',
        words: 'Say: "We talk one way to a friend and write another way to a principal. Letter English uses complete sentences, polite words, and no slang." Ask: "Would you write hey or gonna to the principal? How would it sound in a letter?" On Talking to a Friend or Writing to the Principal, read each sentence in both voices; children check friend talk or letter English.',
        watch: 'Level 1: the science museum sentence, the class play invitation, and "Sincerely, Ava Brown" are letter English; hey, so yummy, and "like, right now, okay?" are friend talk; the greeting for the principal is "Dear Mrs. Lopez,". Level 2 asks for "Guess what? We won!" in formal English, e.g. "I am happy to tell you that our team won the game." Level 3 asks for two rewrites. Any formal sentence that keeps the meaning is right.',
      },
    },
    // ---------------------------------------------------------------- Grade 2: Reading Stories and Writing
    '2:repeated-reading': {
      title: 'Read It Three Times: Smooth Reading with Expression',
      objective: 'Children read the same short text aloud three times to a partner, record the words read in one minute each time, and hear their reading grow smoother and more expressive.',
      routine: 'Read the first lines of the text twice: once word by word in a flat voice, once smoothly, with a question that sounds like a question and people who sound like people talking. Children say which was better and why. Then pairs sit knee to knee with a one-minute timer: one reads, the partner follows with a finger, finds the last word read at one minute and writes the number, then they switch.',
      note: {
        mistake: 'Partners write the number at the end of the line instead of counting on to the last word read. Readers race in Read 3 to make the number go up and drop the expression: fast is not the goal. Some readers stop at the end of every line, not at the period.',
        words: 'Say: "Each reading should sound more like talking. Stop a little at each period. Make the people sound like people." Ask the partner: "Was it smooth, with no long stops? Did the questions sound like questions?" On Read It Three Times, the partner times one minute, writes the words read for Read 1, 2, and 3, and checks what was heard.',
        watch: 'Level 1 is "The Lost Mitten" (111 words), Level 2 "The Big Storm" (126 words), Level 3 "The Science Fair" (147 words); the number at each line end is the words read up to there. A reader who finishes before the minute starts again at the top and keeps counting. The three readings can be on one day or across a week. There is no key: the record is the child\'s own. A child who circles "not yet" reads again with you, phrase by phrase.',
      },
    },
    '2:what-the-picture-tells': {
      title: 'What Does the Picture Tell That the Words Do Not?',
      objective: 'Children use the picture and the words of a picture-book page to understand its character, setting, and plot, and tell what the picture shows that the words do not say.',
      routine: 'Read a page of a class picture book aloud with the picture covered. Children say what they know from the words only. Uncover the picture: children turn to a partner and name one thing the picture shows that the words did not say (where the character is, what the character wears or rides, how the character feels). Do the same with two more pages.',
      note: {
        mistake: 'Children check a sentence the words already say ("Ben held on tight.") because it is true. On Level 3 they miss the detail that is wrong (a blue shirt for a red one) and check the first choice that names the right action. Some write an own sentence with a detail that is not in the picture.',
        words: 'Say: "In a picture book, the picture tells part of the story." Ask: "What do the words tell us? Now look: what does the picture tell us that the words do not? Where is the character? What is the character doing?" On What Does the Picture Tell That the Words Do Not?, read the words aloud; children check what the picture shows.',
        watch: 'Level 1: Ben is riding a sled; Sam is riding a red bike. Level 2: Ben rides a red sled on a snowy hill; Tom wears a yellow swim cap in a swimming pool. Level 3: Rosa wears a red shirt and kicks a ball at a goal; Ella wears ice skates and a red hat; one choice on each page gets a color wrong, so children check both details. The own sentence is right if it names a true detail of the picture that is not in the checked answer.',
      },
    },
    // ---------------------------------------------------------------- Grade 2: Writing to Inform
    '2:listen-and-comment': {
      title: 'Listener Card: A Fact, Praise, and a Question',
      objective: 'Children listen to a classmate\'s short talk, note one fact and one thing the speaker did well, and ask a question that gathers more information about what the speaker said.',
      routine: 'Talk routine: three or four children each give a one-minute talk about an animal or a weekend event. Listeners fill in the listener card during each talk: one fact, one thing done well, and one question that asks for more. After each talk, two listeners ask their question and the speaker answers. The class decides whether the answer told something new.',
      note: {
        mistake: 'Listeners give a comment instead of a question ("Turtles are my very favorite animals"). Some ask about something else ("Where is my pencil?") or ask what the speaker already said. Praise is often only "It was good" instead of one thing the speaker did well.',
        words: 'Say: "A good question asks the speaker for MORE about what was said." Ask: "What did you hear? What do you want to know more about? What did the speaker do well: a clear voice, a picture, looking at us?" On Listener Card: A Fact, Praise, and a Question, children check (or write) the question that asks for more, then fill in their card during the talk.',
        watch: 'Right on Level 1: "How fast can penguins swim?" and "What happens when the eggs hatch?" Level 2 adds "What do you do when you visit the farm?" Level 3 asks children to write a question for the sea turtle eggs, the pancakes, and the farm; any question that asks for more about what was said is right. The listener card is the child\'s own, with no key: read a few cards after the talk and ask whether each question is about the talk.',
      },
    },
    // ---------------------------------------------------------------- Grade 2: Stories, Beginnings, Endings, and Versions
    '2:rhyme-repeat-and-beat': {
      title: 'Rhyme, Repeat, and Beat: The Music of a Poem',
      objective: 'Children read a short poem aloud, clap its beat, find the rhymes, the repeated line, and the words that start with the same sound, and tell what the repeated line adds to the poem.',
      routine: 'Read "The Wind" aloud twice. The second time children clap the beat and say the repeated line with you, louder each time it comes back. Then play a sound hunt: when they hear two rhyming words, they touch their nose; when they hear words that start with the same sound, they tap their knees. Last, partners read it, one line each, and both say the repeated line.',
      note: {
        mistake: 'Children choose a word that sits near the word in the poem instead of one that ends with the same sound (hat for kite, from "my hat and my kite"; day for song, from "the whole day long"). Some mark the first line as the repeated line even when it does not come back. For same first sounds, they choose words that sit near each other but start differently (green, log, jumps).',
        words: 'Say: "Rhyming words end with the same sound. A repeated line comes back again and again. Words that start with the same sound make a poem fun to say." Ask: "Which word ends like kite? Which line did you say more than once? What does it make you hear?" On Rhyme, Repeat, and Beat, children check the rhymes and the repeated line and underline it each time it comes.',
        watch: 'Level 1 "The Wind": kite and night, day and away; the repeated line is "Whoosh goes the wind, whoosh goes the wind"; children draw what the poem shows. Level 2 "Five Green Frogs": log and fog, song and long, "Hop, hop, splash!", and sing, silly, song. Level 3 "The Big Bass Drum": stamp and lamp, street and beat, tuba, toots, trumpets, and the repeated line makes the beat of the drum the parade marches to.',
      },
    },
    '2:discussion-roles': {
      title: 'Our Discussion Rules: Taking Turns to Talk and Listen',
      objective: 'Children follow agreed-upon rules in a group talk about a book (gain the floor by raising a hand or waiting for a pause, listen with care, speak one at a time, stay on the topic) and keep a tally of the rules kept.',
      routine: 'Talk routine: groups of four sit with a picture book they know and the role cards (Leader, Rule Checker, Reporter, Timekeeper). The Leader reads the question: "What was your favorite part, and why?" Each child takes a turn; the Rule Checker makes a tally mark each time a rule is kept; the Timekeeper says when one minute is left. At the end, the Reporter tells the class one idea the group shared.',
      note: {
        mistake: 'Children think a quiet child keeps the rules even when the child is not listening (playing with a pencil). Some think any loud voice breaks a rule. Rule Checkers mark the rules that are broken instead of the ones kept, and some groups let the Leader take every turn.',
        words: 'Say: "We raise a hand or wait for a pause, look at the one who talks, one person talks at a time, and we talk about the book." Ask: "Did you wait for your turn? What did you hear your partner say?" On Our Discussion Rules, children check keeps the rules or breaks a rule for each child, then hold the talk and check the rules they kept.',
        watch: 'Level 1 has the four rules and the after-talk check of the rules kept. Level 2 adds the role cards to cut apart and the Rule Checker\'s tally. Level 3 asks the group to write one rule to work on next time. Right: shouting over everyone, talking while another child talks, turning away, and playing with a pencil break a rule; waiting and asking about what a classmate said keep them. The tally and the rule to work on are the group\'s own record, with no wrong answer.',
      },
    },
    '2:ask-to-clarify': {
      title: 'Ask to Understand: Questions That Clear Things Up',
      objective: 'Children notice what they did not understand (a voice too soft, an unknown word, which one, where, when, how) and ask the question that clears up exactly that.',
      routine: 'Talk routine: give unclear directions on purpose: "Put it over there," "Take the book to the office," or use a hard word like nocturnal, or talk very softly. After each, partners whisper what was missing (which one? where? what does it mean? louder?), and one child asks you the question politely. Answer only when the question asks about what was missing.',
      note: {
        mistake: 'Children choose a polite question that does not ask about what was missed ("Can I take it home and read it to my mom?"). For the soft voice, some ask what a word means. On Levels 2 and 3, some write "I don\'t understand" instead of a question that names the missing part.',
        words: 'Say: "When I do not understand, I find what I missed, then I ask about exactly that." Ask: "What was missing: which one, where, when, a word, or a louder voice? What words will you use?" On Ask to Understand, children read what happened and check or write the best question.',
        watch: 'Right on Level 1: "Which book should I take?", "Why do you think your plant died?", "Can you read it a little louder, please?", "Can you show me how to fold it?" Levels 2 and 3 add "Where should I put my work?", "What does nocturnal mean?", and "What day is your party?" Any written question that asks about what was missed is right. The wrong choices are polite too, so talk about why they do not help.',
      },
    },
    // ---------------------------------------------------------------- Grade 2: Reading Stories and Writing (the dictionary lessons)
    '2:check-spelling-in-a-dictionary': {
      title: 'Check Your Spelling in a Dictionary',
      objective: 'Children find the misspelled words of a draft in a beginning dictionary by ABC order and their first sounds, write each word correctly, and copy a sentence with every word spelled right.',
      routine: 'Give each pair a mixed-up pile of word cards and a beginning dictionary. They put the cards in ABC order on the desk. Then write a misspelled word on the board ("frend"). Pairs say its first sounds (fr-), find the fr- part of the dictionary, read along until a word looks right and makes sense in a sentence you say, and hold up the page. Do three more words.',
      note: {
        mistake: 'Children look for the misspelled form and give up when it is not there. Some take a word that starts the same but is not the word (fries for frend, hunt for hungree). On Level 3, the guide words confuse many: they do not see that library comes before lion, or that picture comes after pick.',
        words: 'Say: "A dictionary lists words in ABC order. Say the first sounds, find that part, and read along until the word looks right and makes sense." Ask: "What sounds does it start with? Does this word make sense in my sentence?" On Check Your Spelling in a Dictionary, children write each underlined word the right way, then write the first sentence again.',
        watch: 'Level 1: friend, again, happy; the first sentence is "My friend and I went to the park." Level 2: because, animals, hungry, tomorrow. Level 3 has two pages with guide words (ant to lion, pick to wing): library, astronaut, and brother are on page 1, planets and picture on page 2. A child who cannot find a word says it slowly with you, and you point to the part of the ABC to look in.',
      },
    },
    '2:dictionary-and-glossary-meanings': {
      title: 'Look It Up: Which Meaning Fits?',
      objective: 'Children use a beginning dictionary and a glossary to find what a word means: they read every numbered meaning, choose the one that fits the sentence, and write a sentence with another meaning.',
      routine: 'Act out words with two meanings: a child waves hello, then the class makes an ocean wave with their arms; a child ducks, then everyone quacks like a duck. Then read a sentence with one of the words ("A big wave splashed over my feet.") and children act out the meaning that fits. Show a dictionary entry with two numbered meanings; children hold up one or two fingers.',
      note: {
        mistake: 'Children stop at meaning 1 without trying the others (bat as an animal in "I hit the ball with my bat"). Some choose the meaning they know best even when the sentence says otherwise (light as a lamp in "a light bag"). In the glossary question, some choose a glossary word that is not in the sentence.',
        words: 'Say: "Many words have more than one meaning. Read every meaning, try each one in the sentence, and choose the one that makes sense." Ask: "Which meaning fits here? How do you know?" Say: "A glossary is a small dictionary at the back of one book: it gives the meaning a word has in that book." On Look It Up: Which Meaning Fits?, children circle the number of the meaning that fits.',
        watch: 'Level 1: bat 2 (a stick), bark 1 (a dog\'s sound), park 1 (a place to play), then a sentence where park means to stop a car. Level 2: light 1 (not heavy), duck 2, wave 2, seal 1, a sentence where wave means hello, and the glossary meaning of lifeguard. Level 3: light 3 (to start to burn), trunk 3 (a big box), wave 2, bat 1, bark 2 (of a tree), and canoe in the glossary.',
      },
    },
    // ---------------------------------------------------------------- Grade 2: Reading Informational Texts: Questions, Words, and Reasons
    '2:wh-questions-in-a-text': {
      title: 'Who, What, Where, When, Why, How? Find It in the Text',
      objective: 'Children answer who, what, where, when, why, and how questions about a short informational text and show the sentence that gives each answer by its number.',
      routine: 'Write the six question words on cards and tape them around the room. Read a short text aloud about a class visitor. Ask a question; children walk to the card of its question word and say what kind of answer it needs (who: a person, where: a place, when: a time, why: a reason with because). Last, a volunteer reads aloud the sentence that answers it.',
      note: {
        mistake: 'Children answer from what they know, not from the text: firefighters carry hoses, so some choose "her hose and ladder." They mix when and where. On Level 3, some answer the why question with what happened after (more children borrow books) instead of the reason (the library is far from Pine Street), and some write the number of a sentence that only repeats a word of the question.',
        words: 'Say: "Who asks for a person, what for a thing, where for a place, when for a time, why for a reason, how for the way." Ask: "Which sentence tells you? Put your finger on it." On Who, What, Where, When, Why, How?, children check or write the answer, write the sentence number, and underline that sentence.',
        watch: 'Level 1 "A Visit from Firefighters": two firefighters (sentence 1), on Monday morning (2), in the parking lot (3), her helmet and boots (4). Level 2 "How Beavers Build a Home": a family of beavers (2), a lodge (3), with their strong front teeth (5), in the middle of the pond (6). Level 3 "The Library Bus": Ms. Gray (4), shelves of books (3), every Tuesday after school (2), the library is far from Pine Street (6), with a library card (5).',
      },
    },
    '2:bold-words-in-a-text': {
      title: 'Bold Words: Use the Sentences, Then Check the Glossary',
      objective: 'Children work out the meaning of bold science words (habitat, predator, sprout, evaporates) from the sentences around them, then open the glossary to check and fix their meaning.',
      routine: 'Show a short text about frogs on the board with one word covered by a sticky note. Read the sentences around it and let the class guess the hidden word and what it means. Uncover it. Then model the fold: children fold the glossary strip under their page before they read, and open it only after they have chosen every meaning. Talk about which sentence helped.',
      note: {
        mistake: 'Children open the glossary first and copy the meaning, so the sentences never do the work. Some choose a meaning about the topic but not about the word (for predator: "an animal that eats only leaves, grass, and plants"). On Level 3, many copy the whole glossary line, or write a meaning that only repeats the word.',
        words: 'Say: "Read the sentences before and after the bold word. They often tell what it means: an example, a word that means the same, what it does." Ask: "Which sentence helped you? Does your meaning fit the glossary?" On Bold Words: Use the Sentences, Then Check the Glossary, children check (or write) each meaning, then open the strip and mark "All my meanings fit the glossary" or "I fixed a meaning."',
        watch: 'Level 1 "Life in a Pond": habitat, predator, hibernate. Level 2 "Seeds on the Move": scatter (spread out in many places), breeze (a soft wind), sprout (begin to grow), root (the part under the ground). Level 3 "Where Does a Puddle Go?": children write evaporates, vapor, condenses, and precipitation in their own words; accept any meaning that matches the glossary. "I fixed a meaning" is a good result: the child used the glossary to check.',
      },
    },
    '2:authors-purpose': {
      title: 'What Does the Author Want to Do?',
      objective: 'Children identify the main purpose of a short informational text: to answer a question, to explain how something happens or is done, or to describe what something is like.',
      routine: 'Show three things: a question card ("Why do leaves fall?"), a set of step cards (first, next, then, last), and a mystery box with a soft toy inside. Children feel the toy and describe it. Then read three tiny texts aloud; after each, children hold up the question card, the steps, or the box. Ask: "What did the author want you to learn?"',
      note: {
        mistake: 'Children choose describe for every text, because every text tells about something. A question in the title makes some choose answer for a text of steps. On Level 2, children pick a sentence about the right topic that names the wrong purpose ("The author wants to explain how to brush a cat that purrs.").',
        words: 'Say: "Authors write for a reason. A text that answers asks a question and answers it. A text that explains how tells steps: first, next, then, last. A text that describes tells what something is like." Ask: "Is there a question? Are there steps? Does it tell how it looks, sounds, or feels?" On What Does the Author Want to Do?, children check answer, explain how, or describe.',
        watch: 'Level 1: "From Seed to Pumpkin" explains how; "Where Do Penguins Live?" and "Why Do Cats Purr?" answer a question. Level 2: "The Sloth" describes, "Why Do Cats Purr?" answers, "Making Rain" explains how rain forms. Level 3: "Make a Paper Snowflake" and "Making Rain" both explain how, "Our Classroom" describes; children write in their own words, e.g. "The author wants to describe our classroom."',
      },
    },
    '2:reasons-support-a-point': {
      title: 'The Author\'s Point and the Reasons That Support It',
      objective: 'Children find the author\'s point in a short text, describe how each reason supports it by testing it with because, and cross out true sentences that are not reasons.',
      routine: 'Tape a point high on the board: "Our class needs a reading corner." Give groups sentence strips, some reasons ("Books help us learn new things.") and some not ("The rug is blue."). Each group reads the point, says "because," and reads the strip. A reason is taped under the point with a yarn arrow up to it; a strip that is not a reason goes in the basket.',
      note: {
        mistake: 'Children mark every true sentence about the topic as a reason ("Helmets come in many colors."). On Levels 2 and 3, some choose a strong reason as the point. When they write their own reason, some write another fact that does not tell why.',
        words: 'Say: "The point is what the author wants us to believe. A reason tells WHY it is true." Ask: "Read the point, say because, then read the sentence. Does it tell why?" On The Author\'s Point and the Reasons That Support It, children check a reason or not a reason, draw arrows from the reasons to the point, and cross out what is not a reason.',
        watch: 'Level 1 "Wear a Helmet" prints the point; two sentences are reasons, and "Helmets come in many colors." is not. Level 2 "Night Hunters": the point is "Owls are skilled night hunters."; big eyes, silent flight, and hearing a mouse are reasons, the feathers that look like ears are not. Level 3 "Why We Recycle": three reasons; the blue bin and the Monday truck are not reasons. Any own reason that tells why the point is true is right.',
      },
    },
    '2:two-texts-important-points': {
      title: 'Two Texts, One Topic: Compare the Important Points',
      objective: 'Children find the most important point of each of two texts on one topic and compare them: which facts both texts give, and which only one gives.',
      routine: 'Copy the two texts on paper of two colors and lay two hoops on the floor, overlapping in the middle. Read both texts aloud. Give fact cards to pairs; each pair reads its card, looks back at the texts, and puts it in the hoop of Text 1, of Text 2, or in the middle for both. Then the class says in one sentence what each whole text is mostly about.',
      note: {
        mistake: 'Children choose one interesting fact as the most important point ("A young sunflower turns its head to follow the sun."). They put a fact in both because it sounds true or because both texts are about the topic, without looking back. Some think the two texts never share a fact.',
        words: 'Say: "The most important point is what the whole text is mostly about, not one small fact." Ask: "What is every sentence about? Does Text 1 say this fact? Does Text 2 say it?" On Two Texts, One Topic: Compare the Important Points, children check the point of each text, then check Text 1, both, or Text 2 for each fact.',
        watch: 'Level 1 sunflowers: Text 1 is about growing from small seeds into tall plants, Text 2 about seeds as food that grow new plants; "Sunflowers grow from seeds." is in both. Level 2 volcanoes: melted rock pushes out when a volcano erupts, and scientists help people stay safe; "A volcano can erupt." is in both. Level 3 sharks: children write each point (e.g. Sharks have many teeth that keep growing back), and "Sharks have teeth." is in both.',
      },
    },
    // ---------------------------------------------------------------- Grade 3: Reading Long Words
    '3:reread-to-self-correct': {
      title: 'Does That Make Sense? Reread and Fix the Word',
      objective: 'Children use context to confirm or self-correct word recognition: they notice a word that does not make sense, reread the sentence, and find the word that looks almost the same and makes sense.',
      routine: 'Read a sentence aloud with a misread word on purpose: "Dad parked the car in front of our horse." Stop and think aloud: "Wait, that does not make sense. Let me reread." Children show a thumbs down when a word does not make sense. Then partners read sentence strips to each other; the listener asks "Does that make sense?" and the reader rereads and fixes the word.',
      note: {
        mistake: 'Children read past the wrong word because it is a real word (mile, bridge). They choose the word that looks closest instead of the one that makes sense (bait or bash for both, mill for mile). On Level 3, some find only one or two of the three wrong words in the story, or change a word that was right.',
        words: 'Say: "Good readers notice when a word does not make sense and go back." Ask: "Does that make sense? What word looks almost the same and fits the sentence?" On Does That Make Sense? Reread and Fix the Word, children cross out the word that does not make sense and circle (or write) the word that should be there.',
        watch: 'Level 1: both → bath, mile → milk, trail → tail, shop → ship, bridge → fridge. Level 2 adds backed → baked, horse → house, brunch → branch, crab → crib, meet → melt. Level 3 is a story, "The Class Trip": bran → barn, tee → tree, harpy → happy, in any order, then crab → crib and bridge → fridge. Every wrong choice looks almost like the right word, so the meaning of the sentence decides.',
      },
    },
    '3:adding-endings-spelling': {
      title: 'Adding Endings: Double, Drop the e, Change y to i',
      objective: 'Children use the ending rules to spell words with -ed, -ing, -er, -est, and -es: double the last letter after a short vowel, drop the silent e, change y to i (but keep y before -ing), or just add the ending.',
      routine: 'Give each pair letter tiles or a whiteboard. Build hop, then add -ed: children decide whether to double (hopped). Do bake + ing (take the e tile away), cry + ed (swap the y for an i), cry + ing (keep the y), and play + ing (just add). For each, children say the word aloud: the doubled letter keeps the vowel short (hopping, not hoping).',
      note: {
        mistake: 'Children double after a long vowel or a silent e (smilling, ridding) or forget to double (planed, siting). They change y to i before -ing (criing). Some look for a rule in lunches, where -es is just added after ch.',
        words: 'Say: "Look at the end of the word. Short vowel and one consonant: double. Silent e: drop it. Consonant and y: change y to i, but keep y before -ing. Most other words: just add." Ask: "Which rule fits this word? Say it aloud: does the vowel sound short or long?" On Adding Endings: Double, Drop the e, Change y to i, children check the rule, then write the new words.',
        watch: 'Level 1: lunches and crying (just add), smiling and wider (drop the e), planned and sadder (double), busiest and babies (y to i). Level 2: babies, riding, planned, sitting, skated, jumped, and the rule for each. Level 3 puts the words in sentences: smiling, swimming, babies, running, largest, faster, then an own sentence with a word that drops the e or changes y to i, spelled right.',
      },
    },
    // ---------------------------------------------------------------- Grade 3: Words and Their Meanings
    '3:words-for-real-people': {
      title: 'Words for Real People: Friendly, Helpful, Patient',
      objective: 'Children connect words that describe people (friendly, helpful, patient, brave, honest, generous) to what real people do, and write about a real person they know who is like that.',
      routine: 'Set out word cards: friendly, helpful, patient, brave, polite, curious. Act out a short scene without words (holding a door, waiting calmly for a slow friend, sharing a snack); children hold up the word that fits and say what the person did that shows it. Then each child names a real person at school or at home and one thing that person did.',
      note: {
        mistake: 'Children choose a word they like for everyone (nice, kind). For Ella, who was scared but climbed back on her bike, some choose careful instead of brave. In their own writing, they name the trait but not what the person does that shows it ("My aunt is helpful.").',
        words: 'Say: "A word like helpful or patient tells what a person is like. What the person DOES shows it." Ask: "What did the person do? Which word fits someone who does that? Who do you know who is like that, and what does that person do?" On Words for Real People, children circle or write the word that fits each person.',
        watch: 'Level 1: helpful (carried the box), brave (back on the bike), friendly (said hello to the new girl), patient (waited for his son). Level 2 adds polite (please and thank you) and curious (questions about plants), then writing about a helpful person. Level 3 has a word box: generous (shared the tomatoes), brave, honest (gave the wallet back), patient, friendly; accept a box word the child can defend with the action (Lena: polite). Any real person in a child\'s life counts.',
      },
    },
    '3:shades-of-certainty': {
      title: 'Knew, Believed, Suspected: How Sure Are You?',
      objective: 'Children order knew, believed, suspected, guessed, and wondered from most sure to least sure and choose the word that fits how sure a person in a sentence is, using the clue in the sentence.',
      routine: 'Put a line of tape on the floor from "most sure" to "least sure." Five children each hold a word card (knew, believed, suspected, guessed, wondered) and the class places them on the line. Then hide a toy in a closed box: children say what they know, believe, suspect, guess, or wonder about it ("I suspect it is a ball, because it rolls when I tip the box.").',
      note: {
        mistake: 'Children treat knew and believed as the same. They choose suspected when the person has no clue (the jelly beans), and on Level 3 some write guessed for Mom, though the crumbs are a clue. Some miss the clue that shows proof (checked twice with a calculator, saw the date on the ticket) and circle guessed or wondered, or write believed on Level 3.',
        words: 'Say: "Knew means you can show it is true. Believed means you think it is true. Suspected means a clue made you think it. Guessed means you had almost nothing to go on. Wondered means you asked and had no answer yet." Ask: "What is the clue? How sure can the person be?" On Knew, Believed, Suspected: How Sure Are You?, children number the words, then circle or write the word that fits.',
        watch: 'Order: 1 knew, 2 believed, 3 suspected, 4 guessed, 5 wondered. Right: Ella wondered (asked her teacher), Jay believed (Grandpa always tells the truth), Ana knew (checked twice), Nora knew (saw the date), Mom suspected (crumbs), Max suspected (a scratching sound), Sam guessed (no idea). On Level 3, Mia and the closed box takes wondered, and guessed is also right. The own sentence is right if it uses suspected with a clue.',
      },
    },
    '3:root-clue-to-new-word': {
      title: 'Use a Root Word You Know to Read a New Word',
      objective: 'Children use a known root word as a clue to the meaning of an unknown word with the same root (bake → bakery, honest → dishonest, music → musician, sign → signature).',
      routine: 'Write a known word in the middle of chart paper (play) and build a web of new words around it with the class: player, playful, replay, playground. For each, children cover the added part with a finger, say the root, and tell what the new word means. Then pairs get a card with a new word (inventor, magician, explorer) and tell the class its root and its meaning.',
      note: {
        mistake: 'Children read too much into the parts (dishonest as "honest again," musician as "a kind of song"). Some find the root but give the root\'s meaning instead of the new word\'s (a bakery is "to bake"). Many do not check in the sentence: an inventor is a person, not "a new thing that was made."',
        words: 'Say: "A root word is a word you know inside a longer word. It is a clue to what the new word means." Ask: "What word do you see inside it? What do the added parts do (dis- and un- mean not, -er and -ian name a person)? Does your meaning fit the sentence?" On Use a Root Word You Know to Read a New Word, children write the root and check or write what the bold word means.',
        watch: 'Level 1: bakery (a store where bread and cakes are baked and sold), dishonest (not honest), inventor (a person who makes something new), musician (a person who plays music). Level 2: uncomfortable (comfort; not comfortable), magician (magic), signature (sign; your name written by you). Level 3 adds explorer (explore; a person who explores new places); accept any meaning in the child\'s own words that fits.',
      },
    },
    // ---------------------------------------------------------------- Grade 3: Reading to Learn, Informational Texts
    '3:domain-words-in-a-text': {
      title: 'Science and Social Studies Words in a Text',
      objective: 'Children determine the meaning of subject words (tadpole, photosynthesis, pollination) and words for any subject (process, compare, estimate) from the text, check them in the glossary, and tell the two kinds apart.',
      routine: 'Make a two-column chart: "subject words" (words of one subject, like gills or nectar in science, or mayor and council in social studies) and "words for any subject" (like compare, process, estimate). Read a short science text aloud; children raise a hand at each bold word, say which column it goes in, and which sentence helps with its meaning. Add two words from your social studies unit to the subject column. Then show the fold: the glossary strip stays under until every meaning is chosen.',
      note: {
        mistake: 'Children open the glossary first and copy it. Some choose a meaning about the topic and not the word (a tadpole as "a frog\'s egg"). Many think every bold word in a science text is a subject word, and sort compare, depend, and estimate with the science words.',
        words: 'Say: "Use the sentences around a bold word first: an example, a word that means the same, what happens next. Then check the glossary." Ask: "Would you use this word only in science, or in every subject?" On Science and Social Studies Words in a Text, children check or write each meaning, open the glossary to check, and circle subject word or any subject.',
        watch: 'Level 1 "A Frog\'s Life Cycle": stages, tadpole, gills. Level 2 "How Plants Make Food": process and compare are words for any subject, photosynthesis and oxygen are subject words. Level 3 "How Bees Help Plants": children write the meanings of nectar, pollen, and pollination (subject words) and depend and estimate (any subject); accept any meaning in their own words that matches the glossary.',
      },
    },
    '3:author-view-and-my-view': {
      title: 'What the Author Thinks and What I Think',
      objective: 'Children distinguish their own point of view from the author\'s: they find what the author thinks, tell it from the facts in the text, and write what they think and why.',
      routine: 'Talk routine: read "Zoos Help Animals" aloud. Children stand on one side of the room if they agree with the author, on the other side if they do not, and in the middle if they agree with part of it. Each child tells a partner one reason. Then ask: "Did the author change your mind, or did you keep your own view? What made you decide?"',
      note: {
        mistake: 'Children think what the author thinks must be what they think too, and copy the author\'s words as their own view. They call a sentence a fact because it has a fact in it, even when it says I think or should. Some give their view without a reason, or with a reason that is not about the topic.',
        words: 'Say: "The author\'s point of view is what the author thinks. Words like I think, in my view, should, best, and better show it. A fact can be checked." Ask: "What does the author think? Can this sentence be checked? What do YOU think, and why?" On What the Author Thinks and What I Think, children check the author\'s view, sort the sentences, and write their own view.',
        watch: 'Level 1 "Zoos Help Animals": the author thinks good zoos help animals; red pandas, hurt or sick animals, and healthy food are facts. Level 2 "Every Child Should Learn to Swim": "In my view ..." and "the most important lesson" are what the author thinks. Level 3 "Summer Break Should Be Shorter": "I think ... too long" and "would be better" are the author\'s view. Agreeing and not agreeing are both right when the child gives a reason.',
      },
    },
    '3:how-sentences-connect': {
      title: 'How Sentences Connect: Compare, Cause and Effect, Order',
      objective: 'Children describe the logical connection between sentences and paragraphs (comparison, cause and effect, or order) from their meaning and their signal words, and fill an organizer that matches.',
      routine: 'Give pairs sentence-pair cards and three hoops labeled compare, cause and effect, and order. Partners read a card aloud, circle the signal word with a dry-erase marker, and put the card in a hoop. Then act out three pairs: two children compare their shoes (both, but), one knocks over a block tower (so), one shows three steps of washing hands (first, then, finally).',
      note: {
        mistake: 'Children sort by one word they see (then, but) without checking the meaning. They mix up cause and effect: in "The pond froze because the night was very cold," many check the pond froze as the cause. On Level 3, some read "on the other hand" as a next step instead of a comparison.',
        words: 'Say: "Compare tells how things are alike or different. Cause and effect tells what made something happen. Order tells steps or events one after another. Signal words are clues; the meaning decides." Ask: "What made it happen? Are two things being compared? What came first?" On How Sentences Connect, children check the connection and circle the signal word.',
        watch: 'Level 1: Finally and Then (order), Because and so (cause and effect), Like and but (compare). Level 2 adds "It rained for three days, so the river rose" and asks for the cause: the night was very cold; the road was icy. Level 3: paragraph 2 about the fern compares (on the other hand); the organizer takes the cactus (hot, dry desert, stores water, spines) and the fern (shady, wet forest, soft leaves, needs water often) in short words.',
      },
    },
    '3:listen-for-main-idea': {
      title: 'Listen for the Main Idea and Details',
      objective: 'Children determine the main idea and the supporting details of a text read aloud (and, on Level 3, of a bar chart) and tell the details they heard from details that were not said.',
      routine: 'Listening routine: children close their eyes while you read a short text aloud at a normal pace. They open them and show with their hands what the whole text was mostly about (a big circle) or one detail (one finger). Read it again; this time each child keeps one detail in mind and tells a partner. Then read two sentences, and children say whether each was said or not.',
      note: {
        mistake: 'Children choose a detail they remember as the main idea, or a sentence that sounds true but was not said ("Pine trees lose their needles in the fall."). They check details from what they know, not from what they heard. On the bar chart, some take one bar as the main idea or compare the wrong bars.',
        words: 'Say: "The main idea is what the whole text is mostly about. The details tell more about it." Ask: "What was it mostly about? Did the reader say that, or do you just know it?" On Listen for the Main Idea and Details, read the text twice (it is printed only on the teacher page); children check the main idea, then I heard it or not said.',
        watch: 'Level 1 "Why Leaves Change Color": the green fades away; the pine needles and the blue leaves were not said. Level 2 "Our Moon": the Moon seems to change shape because we see different parts of its sunny side; trees on the Moon and a Moon bigger than the Sun were not said; any detail from the text is right as the one more. Level 3 is a bar chart, How Our Class Gets to School: more children ride the bus; "more ride in a car than the bus" and "nobody rides a bike" are not true.',
      },
    },
    // ---------------------------------------------------------------- Grade 3: Stories, Evidence, Lessons, and Characters
    '3:discussion-rules': {
      title: 'Discussion Rules: Gaining the Floor with Respect',
      objective: 'Children follow agreed-upon rules for discussions: gain the floor in respectful ways (wait for a pause, raise a hand, "I\'d like to add something"), listen with care, speak one at a time, and talk about the story.',
      routine: 'Talk routine: groups of four or five discuss a story the class read ("Was the fox clever or unkind?"). One observer sits outside the group with the rules and makes a tally mark each time a member keeps a rule. After five minutes, each member checks what he or she did, and the observer names one rule the group kept well and one to work on. Switch observers next time.',
      note: {
        mistake: 'Children think an interruption is fine if the idea is good, or that only shouting breaks a rule; rolling eyes and looking out the window break the listening rule. Some count a polite comment about something else (a new video game) as keeping the rules. Observers mark the rules broken instead of the rules kept.',
        words: 'Say: "Gaining the floor means getting a turn in a respectful way: wait for a pause, raise a hand, or say, I\'d like to add something." Ask: "Did you let the speaker finish? How did you show you were listening? Was it about the story?" On Discussion Rules: Gaining the Floor with Respect, children check follows the rules or breaks a rule, then check what they did after the discussion.',
        watch: 'Right: Tariq, Grace, Lila, Marco, and Diego follow the rules; Kim (looks out the window), Owen (his video game), Zoe (interrupts), Ray (rolls his eyes), and two members talking at once break a rule. Level 1 asks for one rule to work on, Level 2 adds the observer\'s tally and the self-check, and Level 3 asks what Ray should do instead (e.g. listen to the whole idea, then say, "I see it differently"). The tally and the self-check have no wrong answer.',
      },
    },
    '3:discussion-stay-on-topic': {
      title: 'Check, Stay on Topic, Link Your Comment',
      objective: 'Children ask questions to check understanding of what a classmate said, stay on the topic, and link their comments to the remarks of others with talk starters.',
      routine: 'Talk routine: post the talk starters (Do you mean ...? So are you saying ...? I agree with ... because ... Building on what ... said ... I see it a different way: ...). Groups discuss a story the class read. Each child has three chips: one for a checking question, one for a linking comment, one for a new idea on the topic. A chip goes in the middle when it is used; the goal is to use all three.',
      note: {
        mistake: 'Children think any question checks understanding ("Can we go to lunch soon?"). They say "I agree" without linking to what the classmate said or giving a reason. Some take "I see it differently than Max" for off the topic, though it links to a classmate.',
        words: 'Say: "Check that you understood: Do you mean ...? Stay on the story. Link to what a classmate said: I agree with ... because ..., Building on what ... said ..." Ask: "Is your comment about the story? Whose idea are you building on?" On Check, Stay on Topic, Link Your Comment, children sort what each student says into checks, links, or off topic.',
        watch: 'The talk is about the story "The Lost Kite." Right: "So are you saying the wind took the kite away?", "Do you mean ...?", and "Can you explain what you meant by brave?" check; "I agree with Lila, because ...", "That connects to what Ava said ...", and "I see it differently than Max" link; the math homework and lunch are off topic. Level 2 asks for a linking comment with a talk starter, Level 3 for a checking question and a linking comment; any that checks or links is right.',
      },
    },
    // ---------------------------------------------------------------- Grade 3: Parts of Speech
    '3:abstract-nouns': {
      title: 'Ideas You Cannot Touch: Abstract Nouns',
      objective: 'Children tell concrete nouns (things you can see or touch) from abstract nouns (ideas, feelings, and qualities such as courage, friendship, childhood), choose and form abstract nouns, and use one in a sentence.',
      routine: 'Set out a shoe box. Read noun cards aloud one at a time: rock, kindness, apple, bravery, candle, joy. A child tries to put each one in the box: the things go in; the ideas stay out on a chart labeled "Ideas you cannot touch." Then partners act out an abstract noun (bravery, patience, joy) while the class guesses it.',
      note: {
        mistake: 'Children choose the describing word in the sentence instead of the noun (honest or honestly for honesty, joyful for joy). Some sort a thing as abstract because it gives them a feeling (a cookie). On Level 3, they add -ness to every word ("braveness," "freeness").',
        words: 'Say: "A concrete noun names something you can see, touch, hear, smell, or taste. An abstract noun names an idea, a feeling, or a quality." Ask: "Can I put it in a box? Does the sentence need a naming word here?" On Ideas You Cannot Touch: Abstract Nouns, children sort the nouns, then circle or write the abstract noun that fits.',
        watch: 'Level 1: rock, apple, bucket, and candle are concrete; happiness, kindness, bravery, and patience are abstract; the sentences take honesty and freedom. Level 2 adds feather, jacket, and cookie, and joy, patience, friendship, and kindness in the sentences. Level 3: weakness, bravery (also courage), freedom, kindness, childhood, friendship, then friendship and freedom in the gaps and an own sentence; any abstract noun used correctly is right.',
      },
    },
    // ---------------------------------------------------------------- Grade 3: Informative Writing and Research
    '3:interview': {
      title: 'Ask the Speaker for More Detail: Interview Questions',
      objective: 'Children ask and answer questions about information from a speaker: they plan open questions that get answers with details, take short notes of the answers, and ask a follow-up question for more detail.',
      routine: 'Talk routine: invite a guest (a school helper, a family member, or another teacher), or play a guest with a job yourself. Before the visit, the class sorts question cards into "gets details" and "gets yes or no" and rewrites two yes-or-no questions. During the interview, each child writes keyword notes of one answer and asks one follow-up question about what the guest just said.',
      note: {
        mistake: 'Children ask yes-or-no questions (Is it hard to be a vet? Do you like the park?). Follow-ups often change the subject or turn into comments ("My uncle has a car."). In notes, many try to write every word the speaker says and miss the next answer.',
        words: 'Say: "Questions that start with what, how, or why get long answers. A follow-up asks for more about what the speaker just said." Ask: "Will your question get yes or no, or a long answer? What did the speaker just tell you that you want to know more about?" On Ask the Speaker for More Detail, children sort the questions and check the follow-up that asks for more.',
        watch: 'Level 1 (a vet): the what questions get details; "Can you help a sick bird?", "Did you go to college?", and "Is it hard to be a vet?" get yes or no; the follow-up for the pilot is "What is it like to fly at night?" Level 2 adds "Why did you want to become a vet?" and follow-ups for a firefighter and a park gardener. Level 3 adds the baker ("Why do you start baking so early?") and an interview plan with a guest; the plan is the child\'s own.',
      },
    },
    '3:short-talk': {
      title: 'Plan a Short Talk: Facts and Details That Belong',
      objective: 'Children plan and give a short report or tell about an experience with facts that fit the topic and descriptive details, speaking clearly at a pace listeners can follow.',
      routine: 'Talk routine: each child plans a one-minute talk on keyword cards (an opening, three facts, a detail that helps listeners see it, a closing). Children practice with a partner, who listens with the checklist (clear voice, a pace I can follow, looks at listeners, stays on the topic) and gives one tip. Then children give their talk to a small group.',
      note: {
        mistake: 'Children keep a true sentence that is about something else ("My sister has a loose tooth." "Goldfish live in a tank of water."). Many write whole sentences on their cards and read them with their eyes down. When nervous, they speak too fast or too softly.',
        words: 'Say: "A short talk has facts that fit the topic and details that help listeners picture it. Speak clearly, at a pace people can follow." Ask: "Does this sentence belong to your topic? What detail helps us see it? Could your partner follow you?" On Plan a Short Talk, children check what belongs, add a fact or a detail, then give the talk and check how they spoke.',
        watch: 'Level 1 "Our Trip to the Apple Orchard": the donuts, the cider, the apples, and the wagon belong; the loose tooth and the spelling test do not. Level 2 "How to Care for a Hamster": the goldfish sentence does not belong; children add a detail and an opening sentence. Level 3 "The Night of the Big Storm": the new art teacher does not belong; children plan their own talk with an opening, three facts, a detail, and a closing. The plan and the checks are the child\'s own.',
      },
    },
    '3:write-for-a-reader': {
      title: 'Who Is It For? A News Report or a Letter to a Friend',
      objective: 'Children choose what goes into a piece of writing, and in what order, to fit the task and the reader: a newspaper report tells facts in order for many readers; a letter to a friend uses I and you and shows feelings.',
      routine: 'Tell the class about a real school event (a field trip or a class play) twice: once like a news reporter with a pretend microphone ("On Friday, Room 12 ..."), once like a friend on the phone ("Guess what? I was so nervous!"). Children list what changed. Then groups sort sentence strips into two envelopes, one for the newspaper and one for a friend, and put the newspaper strips in order.',
      note: {
        mistake: 'Children put a sentence into the report because it is about the event, even when it says I and shows feelings. In the order of the report, many put the thank-you first because it is polite. In their own letter, some write report sentences with no I, you, or feelings.',
        words: 'Say: "A newspaper report tells facts in order for many readers: when, who, what happened. A letter to a friend says I and you, shows feelings, and may ask questions." Ask: "Would a newspaper say this? Who is reading it?" On Who Is It For? A News Report or a Letter to a Friend, children check where each sentence belongs and number the report sentences in order.',
        watch: 'Level 1 Field Day: the relay race, the PTA thank-you, and the date are the report; the sack race, the muddy shoes, and "You have to come next year" are the letter. Level 2, the class play: the report starts "On Thursday night, Room 12 ...", then the song, the bow, and the thanks last. Level 3, the food drive: November, the boxes, 800 cans, the thanks; children write two letter sentences and one newspaper sentence of their own.',
      },
    },
    // ---------------------------------------------------------------- Grade 3: Sentences and Conventions
    '3:commas-in-addresses': {
      title: 'Commas in Addresses: City, State, and Street',
      objective: 'Children use commas in addresses: between the city and the state on an envelope (Dayton, Ohio 45402), with no comma before the ZIP code, and after the street and the city when an address is written in a sentence.',
      routine: 'Bring real or blank envelopes. Children find the three lines of an address: name, street, city line. Then each child addresses an envelope to the school office with the school\'s real address and circles the comma between the city and the state. Partners check each other\'s envelope: a comma after the city, none before the ZIP code.',
      note: {
        mistake: 'Children put the comma before the ZIP code (Salem Oregon, 97301) or leave it out. In sentences, they write one comma and forget the one after the street or after the city. On Level 3, they keep the parts in the mixed-up order instead of name, street, city line.',
        words: 'Say: "On an envelope, a comma goes between the city and the state, and no comma comes before the ZIP code. In a sentence, a comma also goes after the street." Ask: "Where does the city end? Where does the state start?" On Commas in Addresses: City, State, and Street, children check the city lines and the sentences with the commas in the right places.',
        watch: 'Right city lines: Salem, Oregon 97301; Tampa, Florida 33602; Tulsa, Oklahoma 74103; Reno, Nevada 89501; Austin, Texas 78701. Right sentences: "My cousin moved to 120 Hill Road, Reno, Nevada." and "Grandma lives at 7 Pine Road, Boise, Idaho." Level 3 asks children to put the parts in order on a blank envelope (Dr. Sam Lee / 305 Lake Drive / Tampa, Florida 33602), then write two sentences with an address.',
      },
    },
    '3:spoken-and-written': {
      title: 'Said Out Loud or Written Down? Spoken and Written English',
      objective: 'Children recognize the differences between spoken English (gonna, kinda, \'cause, you know, stuff) and written standard English, and rewrite spoken sentences for a class report.',
      routine: 'Talk routine: two children read a short script about owls, one as a friend chatting at lunch ("So, um, owls hunt at night \'cause they can see, you know?"), one as a report read to the class. The class lists the words that changed on a T-chart: said out loud, written down. Then pairs take a spoken strip and say it aloud as a report sentence before they write it.',
      note: {
        mistake: 'Children keep "me and Ty" at the start of a sentence, and leave fillers in (like, um, you know) because they do not hear them as words. Some think a long sentence is written English even with "and stuff" at the end. In rewrites, they drop the apostrophe and write cause instead of because.',
        words: 'Say: "When we talk, we use short forms, fillers, and casual words. When we write a report, we use the full words and complete sentences." Ask: "Does it sound like a friend talking or like a book? Which words would a report use?" On Said Out Loud or Written Down?, children circle or check the written form, then rewrite spoken sentences.',
        watch: 'Level 1: me and Ty went → Ty and I went, \'cause → because, gonna → going to, lots of stuff → many things; "Beavers gotta chew trees ..." and "Nobody really knows ..., you know?" are how we talk. Level 2: the report sentences about Ty and the ants, owls, beavers, and sea turtles, and a rewrite of "Bats eat lots of bugs and stuff at night." Level 3 asks for three rewrites (\'cause, dunno, real fast). Any written-English sentence that says the same thing is right.',
      },
    },
    '3:complete-sentences-with-detail': {
      title: 'Give the Detail in a Complete Sentence',
      objective: 'Children answer a classmate\'s question that asks for detail or clarification in a complete sentence that gives exactly what was asked (When does the chess club meet? The chess club meets on Tuesdays after school.).',
      routine: 'Talk routine: each child tells one sentence about a weekend or a project, for example "I built a bridge." The partner asks a question for more detail or to clear something up ("What did you use?" "What do you mean by huge?"). The speaker answers in one complete sentence that uses the words of the question. The class claps once for a complete sentence that gives the detail asked for.',
      note: {
        mistake: 'Children answer with the detail only ("Tuesdays." "By the creek."). Others give a complete sentence about the topic that skips the detail ("Chess is a fun game that my grandpa taught me to play."). On Level 3 two questions ask two things (where and who; which game and why), and many answer only one of them.',
        words: 'Say: "When a classmate asks for more, answer in a complete sentence that gives exactly what was asked." Ask: "What did the question ask for: when, where, who, why, what? Is it in your sentence? Does your sentence have a naming part and a telling part?" On Give the Detail in a Complete Sentence, children check the complete answer that gives the detail, then write their own.',
        watch: 'Right on Level 1: "The chess club meets on Tuesdays after school.", "I mean the whale was as long as a school bus.", "My older sister helped me make the poster.", "I built my bridge out of straws and tape." Level 2 adds the fossil by the creek, the plant that got more sunlight, and twenty pages, then two short answers to turn into complete sentences. Level 3 has four follow-up questions about something the child said; two ask two things (where and who went camping; which recess game and why). Any complete sentence that gives every detail asked for is right.',
      },
    },
    // ---------------------------------------------------------------- Grade 3: Narrative Writing
    '3:story-endings': {
      title: 'Endings That Wrap Up the Story',
      objective: 'Children provide a sense of closure: they choose the ending that solves the story\'s problem and shows how the character feels, and write such an ending for a story that has none.',
      routine: 'Tell a short story from a class read-aloud and stop before the end. With the class, make three possible endings: one that stops in the middle, one that only solves the problem, and one that solves it and shows how the character feels. Test each with two questions on the board: "Is the problem solved?" "Do we know how the character feels?" Then partners tell each other an ending for a second story.',
      note: {
        mistake: 'Children choose the ending that solves the problem but shows no feeling, because it sounds complete. Some like an ending that stops in the middle or leaves the problem as it was (the bell rings before anyone sees Ana). In their own ending for Tom, many write "The end." or a feeling without solving the problem.',
        words: 'Say: "A good ending settles the problem and shows how the character feels at the end." Ask: "Is the problem solved? Do we know how the character feels? Does the reader feel the story is finished?" On Endings That Wrap Up the Story, children check the ending that wraps up the story best.',
        watch: 'Level 1: Nia sees the rabbit, builds a fence with Grandma, and feels proud; Sofia and her brother fix the volcano, and Sofia feels proud. Level 2 sorts three endings (does not solve it, solves it + feeling, only solves it), then the spelling bee: Maya spells elephant and smiles, proud. Level 3: Jo waves Ana over and Ana laughs with new friends; children write an ending for "The Missing Library Book" that solves the problem and shows how Tom feels.',
      },
    },
    // ---------------------------------------------------------------- Grade 3: Point of View and Comparing Texts
    '3:what-the-picture-adds': {
      title: 'How the Picture Adds to the Words: Mood, Character, Setting',
      objective: 'Children explain how a story illustration adds to the words: it shows the setting, how a character looks or feels, and the mood of the page (quiet, scary, cozy).',
      routine: 'Read a page of a class picture book with the picture covered and ask how the page feels. Uncover it: children show the mood with their face and body (quiet, scary, cozy, cheerful) and tell a partner what in the picture makes it feel that way (the dark sky, a warm fire, a big smile). Do the same with a second book that has a different mood.',
      note: {
        mistake: 'Children check what the words already say ("Rosa lay awake, listening.") because it is true. Some choose a picture detail that is not there (spring flowers for a fall tree). For the mood, some choose by the words alone instead of by what the picture shows.',
        words: 'Say: "Pictures add to the words: where and when it happens, how a character feels, and how the page feels." Ask: "What do we know now that we did not know from the words? How does the picture make you feel?" On How the Picture Adds to the Words, children check what the picture adds and circle how the page feels.',
        watch: 'Level 1: Jada jumps high with her arms up, so we see how happy she is; it is fall, and the tree has red and orange leaves. Level 2: late at night with the moon and stars (quiet); a storm over Grandpa\'s house (scary). Level 3: the night page (quiet) and a warm fire in the fireplace (cozy), then an own sentence about how the picture helps; accept any sentence that names something the picture shows.',
      },
    },
  },
};
