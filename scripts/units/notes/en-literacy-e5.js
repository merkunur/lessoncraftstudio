'use strict';
/**
 * Teacher notes, English, literacy: the seven lessons that fill the Grade 1, 2, and 3 literacy plans to their 28
 * teaching weeks (Stage E-5, 2026-12-13; placed by scripts/units/year/place-ready-e5.en.literacy.js). Each lesson is
 * appended to the end of a unit, so no existing lesson changes its number.
 *   Grade 1  Follow Written Directions (G1-339, G1-340) in Reading to Learn: Informational Texts;
 *            Join the Syllables, Read the Word (G1-331, G1-334, the tool Syllable Splitter) in Two-Syllable Words.
 *   Grade 2  Tell About Something That Happened (led, the tool Story Line) in Stories: Beginnings, Endings, and Versions.
 *   Grade 3  Read Aloud with Expression (led, the Reading Easel) in Stories: Evidence, Lessons, and Characters;
 *            Opinion Talk (led, Pearl's Opinion Page) in Opinion Writing; Research by Survey (led, the Class Graph) in
 *            Informative Writing and Research; Record Your Story (led, the Reading Easel) in Narrative Writing.
 * The Grade 1 notes were written from the live English pages; the led lessons have their routine (what the class
 * does). The year designs had called fluency and speaking "a daily routine, not a lesson" only because the 26 weeks
 * held no room; with 28 weeks, each of these lessons teaches the routine the class then uses every day.
 * A note has to fit its sheet of the teacher guide (build-guide.js): about 1,850 letters in all, the routine included.
 */
module.exports = {
  loc: 'en',
  points: {
    '1:read-and-follow#follow-written-directions': {
      title: 'Follow Written Directions',
      objective: 'Children read directions that give two steps or name a picture by its place in a row (first, second, last, between, to the right of), and do exactly what each one says.',
      note: {
        mistake: 'Children do the first step and forget the second, or stop reading at "and." With place words they count from the wrong end of the row, count every picture instead of only the pears in "the second pear," or mix up left and right.',
        words: 'Say: "Directions tell us what to do. Read the whole sentence before your pencil moves." "How many jobs does it give you? Hold up a finger for each one." For place words: "Start at the flag." "The second pear: count only the pears." "Between the apple and the blackberry: find both, then look at the picture in the middle." "When you have done a sentence, put a check mark in its box." Day 1, Read and Do: Two-Step Instructions: each sentence gives two jobs in one row of pictures (circle, cross out, underline, put a check mark under, write how many); Level 1 has three sentences and six big pictures, the core page four. Day 2, Read and Do: First, Second, Between: one row of pictures starting at a flag, and sentences that find a picture by its place (Level 1 uses only first, second, third, and last; Level 3 has seven sentences and adds to the left of).',
        watch: 'Right: both jobs done for every two-step sentence, and each mark on the picture the place words name. A child who marks the right picture with the wrong mark read the place but not the action word. Have the child read one sentence aloud and point: trouble reading the words and trouble counting the places need different help.',
      },
    },
    '1:word-families-syllable-reading#join-the-syllables': {
      title: 'Join the Syllables, Read the Word',
      objective: 'Children read a long word one syllable at a time, join the syllables into the whole word, and write it or find its picture.',
      note: {
        mistake: 'Children read each syllable but never put them together, so "pen-cil" stays two pieces, or they guess the word from the first syllable alone (pen ... penguin). Some read a syllable with the wrong vowel sound and do not check whether the word they made is a real word.',
        words: 'Say: "Read the first part, read the next part, then say them fast: pop, corn, popcorn." "Does that sound like a word you know? If not, try the other sound of the vowel." Show it on Syllable Splitter first: on its Build it face, scramble a word into syllable cards, and the class puts it back in order and says each part. Day 1, Join the Syllables and Write the Word: each card shows two syllables with a plus sign (wheel + chair); children say them together and write the whole word on the line (4, 6, or 8 cards on Levels 1 to 3). Day 2, Read the Syllables, Find the Picture: each word is split with dashes (rain-coat, com-put-er), and children write the number of its picture from the bank at the top. The bank always holds one to three pictures that no word names, so children have to read every word.',
        watch: 'Right: the child reads each card aloud as one word before writing it, the whole word is spelled correctly on the line (wheelchair, ladder), and each number is on its own picture. Listen to each child read two cards: the written word alone shows copying, not reading. The core and harder Day 2 pages add words of three syllables (car-pen-ter, gym-nas-tics): listen to how the child joins three parts. A child who writes only the first syllable says the word aloud first.',
      },
    },
    '2:tell-an-event-orally': {
      title: 'Tell About Something That Happened',
      objective: 'Children tell a partner about one thing they did, in order, with when, where, who, and what happened, and the partner retells it to show they listened.',
      routine: 'Day 1: tell the class about one time something happened to you (the day the grocery bag broke), with a beginning, a middle, and an end, and ask who can tell it back. On Story Line, a child pegs the cards of an everyday set in order and tells each one with First, Next, Then, and At the end. Children draw their own event in three boxes. Day 2: partners sit knee to knee; one tells from the drawings, the other tells it back, then they switch.',
      note: {
        mistake: 'Children list things they like ("I like the beach and ice cream") instead of telling one event, jump back and forth in time, or go on so long that the listener loses track. Listeners wait for their own turn instead of listening, so they cannot tell it back.',
        words: 'Say: "Tell about one time, not every time. Pick an everyday time you would be happy for anyone to hear about, like a trip to the store or a game at recess. When was it? Where were you? Who was there? What happened first, next, and at the end?" Write the time words on the board: First, Next, Then, After that, At the end. To the listener: "Look at your partner. When they finish, tell it back in your own words." Ask: "Did your partner tell it right? What did they leave out?" From the first lesson of this unit, children need a beginning and an ending.',
        watch: 'Listen for one event told in order with at least two time words, a when, and a where. The listener\'s retelling shows the listening: right is the main events in the same order, not the same words. A child who freezes tells from the three drawings. This lesson has no worksheet.',
      },
    },
    '3:prepare-reading-aloud': {
      title: 'Read Aloud with Expression: Poems and Fables',
      objective: 'Children mark a poem and a fable for reading aloud (where to pause, which words to stress, where the voice goes up) and practice until their reading sounds like talking.',
      routine: 'Day 1: copy the first and last verses of a poem, such as Robert Louis Stevenson\'s "Bed in Summer," on chart paper (its first line runs on into the second, and the last verse ends in a yes-or-no question). Type one line on the Reading Easel, play it like a robot, then scoop it into phrases and play it again. Mark the verse together: a slash for a pause, a line under a word to stress. The class reads it together twice. Day 2: pairs mark a fable from this unit the same way, practice it three times, and read it to another pair.',
      note: {
        mistake: 'Children read fast and flat, as if speed were the goal, or stop at the end of every line of a poem even when the sentence goes on. Some mark nearly every word, so every word gets stressed and none stands out.',
        words: 'Say: "Good reading sounds like talking. Read it the way the character would say it." "Where does the sentence end? Pause there, not at the end of the line." "Stress one or two words in a line, the ones that matter most." After a reading, ask the listeners: "Which word did your partner make stand out? Did the voice go up at the yes-or-no question?" From the lessons before, children need the fable\'s characters and its lesson.',
        watch: 'Listen for pauses at commas and periods rather than at line ends, a voice that rises at a yes-or-no question, and one or two stressed words a line. Right is a reading a listener can follow, not the fastest one. A child who still reads word by word reads the line on the Reading Easel with you first. This lesson has no worksheet.',
      },
    },
    '3:opinion-and-reason-in-talk': {
      title: 'Opinion Talk: Back It Up with a Reason',
      objective: 'Children state an opinion in a group talk, back it up with a real reason, listen to a classmate\'s reason, and agree or disagree with a reason of their own.',
      routine: 'Day 1: on Pearl\'s Opinion Page, the class picks the card that gives a real reason, not the opinion said again. Then post a question with two answers (Should recess come before lunch?). Children write their answer and one reason, stand on that side of the room, and take turns: one side gives a reason, the other side answers it. Day 2: groups of four talk about the opinion pieces they wrote, and each child names one thing a classmate said.',
      note: {
        mistake: 'Children give the opinion again as the reason ("Recess should be first because it should be first"), give a reason for the other side, or answer a classmate with "No, you\'re wrong." Some only wait for their turn and never respond to what was said.',
        words: 'Say: "An opinion is what you think. A reason tells why." "Does that card tell why, or does it only say the opinion again?" Post sentence starters: "I think ... because ...," "I agree with ... because ...," "I see it differently because ...," "That made me think about ..." Ask: "What did Mia just say? Do you agree or disagree, and why?" From the lessons before, children need their opinion piece with its reasons and conclusion.',
        watch: 'Listen for "because" followed by a real reason, and for an answer that names what a classmate said. A child who changes sides because of a reason has understood the lesson, not failed it. Every opinion is right when a real reason backs it up. This lesson has no worksheet.',
      },
    },
    '3:class-survey': {
      title: 'Research by Survey: Ask the Class',
      objective: 'Children write a survey question with two or three answers, collect their classmates\' answers, and report facts the results show, naming who answered as their source.',
      routine: 'Day 1: model a question with three answers ("Which pet would you rather have: a dog, a cat, or a fish?"). Children come up one at a time and tap their answer on the Class Graph, then you show the bars and ask what the graph tells us. Groups write their own question and answers and ask every classmate once, with a tally mark for each answer. Day 2: each group writes a short report (the question, a bar graph, three facts, and the source) and presents it.',
      note: {
        mistake: 'Children ask a question with too many possible answers to graph, or one only a few classmates can answer. Some ask a classmate twice, and in the report they give their own opinion ("Dogs are the best") instead of a fact the answers show.',
        words: 'Say: "A survey is research: we ask people and collect their answers. The answers are our facts." "A good survey question has two or three answers, and everyone can choose one." "Ask each person once and make one tally mark." For the report: "Write what the answers show: More students chose a dog than a fish. Eight students chose a cat." "Name your source: who answered?" From the lessons before, children need a report with an introduction, facts, and a conclusion.',
        watch: 'Check each question before groups ask it: two or three answers, and nothing personal or hurtful (nothing about bodies, money, or families). Right in the report: three facts that match the tallies, a total that equals the number of people asked, and the source. This lesson has no worksheet.',
      },
    },
    '3:record-your-story': {
      title: 'Record Your Story: Read It Smoothly',
      objective: 'Children practice reading their own story aloud in phrases, with a voice for each character, then record it, listen back, and record it again better.',
      routine: 'Day 1: type a line of dialogue from a class story on the Reading Easel, play it like a robot, scoop it into phrases, and play it again. Children mark the pauses in their own story with slashes and read it to a partner twice. Day 2: each child records the story (a tablet\'s voice recorder or a classroom computer), listens back with headphones, names one thing to fix, and records again. With the child\'s OK, play two or three for the class. Recordings stay on the school device, are never uploaded, and are deleted when the unit ends.',
      note: {
        mistake: 'Children read their own handwriting word by word or rush to get it over with, so a listener cannot follow. They read the dialogue in the same flat voice as the rest, and after listening back they record again without changing anything.',
        words: 'Say: "Your listener has only your voice. Read so they can follow the story." "Pause at a slash, where a sentence ends, and before someone speaks." "Make the character sound the way they feel: scared, excited, or tired." After listening back: "Tell me one thing you will change in the next recording." From the lessons before, children need their finished story with its dialogue and time words.',
        watch: 'Listen for a pace a listener can follow, a pause before each line of dialogue, and a different voice for each speaker. Right is a second recording that is better than the first in the one thing the child named. A child who cannot read their own handwriting reads from a clean copy you typed. This lesson has no worksheet.',
      },
    },
  },
};
