#!/usr/bin/env node
/**
 * Daily Teaching System, 2026-12-22: the 58 teaching points of the Swedish year (literacy, world, mathematics) and of
 * the French CP batch → the official goals they teach, prepare or extend, in every registry of
 * frontend/content/curricula. Read from the goal texts of framework.json, point by point; a goal is `t` (teaches) only
 * when the child does what the goal's verb says, in the goal's own grade band; `p` (prepares) when the goal comes later
 * or the lesson does one part of it; `e` (extends) when the lesson goes beyond an earlier goal. No row = the reason.
 *
 *   node scripts/daily/shared-put.js --batch=new-1 --exec -- node scripts/units/year/crosswalk-new-1.js [--check]
 *   then every scripts/curricula/build-*.js · scripts/curricula/gates.js (--poison)
 *
 * Idempotent. An entry that stands in a file and differs from this one is refused (nothing is written), unless it carries
 * this script's own `review` mark (a correction of ours) or, in the files without that field, the same `why`.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const DIR = path.join(REPO, 'frontend', 'content', 'curricula');
const REVIEW = 'new-1, read against the goal texts 2026-12-22';

/** what the child does in the lesson: the `why` of every row of the point */
const WHY = {
  'K:move-and-count': 'The child throws a die, does that many jumps or claps while counting aloud, and adds the dots of two dice.',
  'K:whole-and-half': 'The child finds and colours one of two equal halves of a shape or a thing and shares a small number of things equally between two.',
  '2:guess-and-check': 'A word problem is solved by trying a number, writing in a table whether it gives too much or too little, and trying again.',
  '3:choose-a-strategy': 'The child chooses a way to solve a word problem, solves it, writes the answer as a sentence, judges whether it is reasonable and compares two ways.',
  '3:always-sometimes-never': 'A statement about numbers is tested with several examples, judged always, sometimes or never true, and the judgement is explained.',
  '3:four-representations': 'One calculation is shown with blocks, as a drawing, in words and with symbols, and the child goes from one form to another.',
  'K:teach-a-game': 'The child puts the steps of a game in order, explains the game and its rules to others and plays it with them.',
  '1:letters-that-change-sound': 'The child reads and sorts French words in which c, g and s change their sound with the letters around them.',
  '1:copy-words-and-sentences': 'The child copies words and short sentences in joined handwriting without a mistake and compares them with the model.',
  '1:dictation': 'The child writes dictated syllables, words and a short sentence and checks them.',
  '1:read-with-punctuation': 'The child reads a short text aloud and lets the voice follow the full stop, the question mark and the exclamation mark.',
  '1:tu-or-vous': 'The child decides whom one addresses with tu and whom with vous and chooses the fitting sentence.',
  '1:write-in-the-style-of': 'The child takes the pattern of a short text and writes new lines of its own on it.',
  '1:accents': 'The child reads and writes French words with é, è, ê and ç and sorts them by the sound the accent marks.',
  '1:who-does-the-action': 'The child finds the verb in a short sentence and who does the action.',
  '1:to-be-and-to-have': 'The child completes sentences with the present forms of être and avoir.',
  '1:agreement-chain': 'The child changes a noun to the plural and makes the article and the adjective follow it.',
  '1:negative-sentences': 'The child turns a sentence into the negative with ne … pas and back again.',
  '1:silent-final-letters': 'The child finds the last letter of a French word that is written and not heard, with the help of a word of the same family.',
  '2:compound-or-two-words': 'The child decides whether two words are written together or apart by their meaning and corrects wrongly divided compounds.',
  '3:group-discussion': 'In a small group the child gives an opinion with reasons, listens, asks a question and comments on what others say.',
  '3:mind-map': 'The child sorts the key words of a factual text into the branches of a mind map, makes a map of its own and retells the text from it.',
  '3:sin-or-hans': 'The child chooses between the Swedish words sin, sitt, sina and hans, hennes, deras.',
  '3:de-or-dem': 'The child chooses between the Swedish words de and dem with the vi/oss test and writes spoken "dom" in the written form.',
  '3:paragraphs': 'The child finds where a new paragraph begins in a factual text, gives the paragraphs headings and writes two paragraphs of its own.',
  'K:sky-objects': 'The child names the sun, the earth, the moon and the stars and draws the sky by day and by night.',
  'K:moon-watch': 'The child looks at the moon on several evenings, draws its lit part with the date and finds when it was roundest.',
  'K:slippery-or-rough': 'The child guesses, tests and compares how a block slides on smooth and on rough surfaces and meets the word friction.',
  '1:same-spot-four-seasons': 'The child looks at one spot outdoors in each season, counts and draws what is there and compares the four pictures.',
  '1:farm-animal-families': 'The child gives the farm animals their names for mother, father and young and guesses them from riddles.',
  '1:hinge-lock-zipper': 'The child finds out how a hinge, a lock and a zipper work and matches everyday things to the mechanism that opens them.',
  '1:deposit-return': 'The child follows a can from the shop to the new can, sorts what carries a deposit and works out the deposit in kronor.',
  'K:our-place-long-ago': 'The child compares a picture of the same square long ago and now, finds what is new and what remains, and looks for something old in its own place.',
  'K:things-for-everyone': 'The child judges sentences such as "only boys may …" as fair or unfair and says that toys, clothes and games are for everyone.',
  'K:sami-national-day': 'The child meets the Sami national day on 6 February, the Sami flag with its ring of sun and moon, and a greeting in a Sami language.',
  '1:sweden-first-map': 'The child finds four cities on a map of Sweden and uses the four directions of the compass on it.',
  '1:places-that-matter': 'The child tells about and draws a place that matters to it, says why, and finds it on a map.',
  '1:home-hundred-years-ago': 'The child matches the things of a home a hundred years ago with those that do the same work now and compares what children did.',
  '1:easter-story-and-customs': 'The child orders the Easter story of the Bible and matches the symbols and customs of the festival.',
  '1:ramadan-and-eid': 'The child learns what Muslims do during Ramadan and at Eid al-Fitr and matches words and symbols of the festival.',
  '1:valborg-to-midsummer': 'The child matches four days of the Swedish spring and early summer with their dates and customs.',
  '1:flag-and-national-symbols': 'The child colours the Swedish flag, finds it among the Nordic flags, meets the crown and the three crowns and learns who chooses the parliament.',
  '1:everyone-can': 'The child tests ideas about what girls and boys can do, gives fair answers and rewrites sentences so that they hold for everyone.',
  '1:philosophical-circle': 'In a circle the child agrees or disagrees with statements about friendship, gives reasons and answers the thoughts of others.',
  '2:moses-and-pesach': 'The child orders the story of Moses and the exodus and matches the food and symbols of Pesach with their meaning.',
  'K:move-in-all-weathers': 'The child runs, jumps and balances outdoors in different weather, feels its heart beat and says what made it warm.',
  'K:lost-in-the-forest': 'The child learns to stay by a tree, to be seen and heard when lost in the forest, chooses what to take along and practises it outdoors.',
  'K:invent-a-game': 'Children invent a game from a place, a thing, a movement and one rule, try it and teach it to another group.',
  '1:ice-on-the-lake': 'The child learns when and where ice is dangerous, that one never goes out alone, and what to do when somebody falls in.',
  '1:movement-course': 'The child plans and does a course of running, jumping, rolling, climbing and balancing.',
  '1:safe-in-the-gym': 'The child finds what is dangerous in a drawn gym and says what one does to keep oneself and others safe.',
  '1:rhythm-cards': 'The child reads cards with long and short beats and claps, stamps and moves to them in time.',
  '1:pack-for-a-trip': 'The child chooses clothes and things for a day outdoors by the weather and the activity and says why.',
  'K:sound-story': 'Children play a story with body sounds, voice and instruments, loud and soft, fast and slow.',
  'K:film-storyboard': 'The child orders the frames of a story, plans a film of four frames and films it with a tablet in the group.',
  'K:art-materials-and-tools': 'The child tries chalk, brush, clay, scissors and glue, chooses a tool for a purpose and makes a picture with it.',
  'K:picture-talk': 'The child says who is in a picture, where and when it is, points to what shows it and compares two pictures.',
  'K:words-affect-others': 'The child says how somebody feels on hearing certain words, chooses the kind way to say something and names an adult to talk to.',
};

/** the reasons for "no row", the same words in every registry */
const REASON = {
  ART: 'art, music and film are not among the subjects registered for this curriculum',
  PE: 'physical education is not among the subjects registered for this curriculum',
  REL: 'no goal of the documents registered here names religions or festivals',
  RELSUB: 'religion is a subject of its own and is not among the documents registered here',
  CAL: 'Swedish customs of the calendar: no goal of this curriculum names them',
  SYM: 'the symbols of the Swedish state: no goal of this curriculum names them',
  SYMOWN: 'the goal of this curriculum on national symbols names those of its own country, not the Swedish ones',
  MAP: 'a first map of Sweden: no goal of this curriculum for these grades asks for a map of another country',
  SAMI: 'the Sami national day: no goal of the documents registered here names national minorities or their festivals',
  SAMIOWN: 'the Sami national day: the goal of this curriculum on a minority names the one of its own region',
  SIN: 'a point of Swedish grammar: sin, sitt, sina beside hans, hennes, deras',
  DEM: 'a point of Swedish grammar and spelling: de and dem, which sound alike in speech',
  KMK: 'the KMK Bildungsstandards cover German and mathematics only',
  OWNFILE: 'its goals stand in a document of this registry (preschool, religion or civic education) that is mapped in a file of its own; no other goal asks for it',
  EARLY: 'a point of the year before school: no goal of the documents registered here asks for it',
  LETTERS: 'a point of French spelling: c, g and s, which change their sound with the letters around them',
  ACCENTS: 'a point of French spelling: the accents and the cedilla',
  SILENT: 'a point of French spelling: final letters that are written and not heard',
  TU: 'a point of French usage: tu or vous, by the person addressed',
  WHO: 'a point of French grammar for the first grade: no goal of this curriculum for these grades asks for the verb and its subject',
  ETRE: 'a point of French grammar: the present forms of être and avoir',
  CHAIN: 'a point of French grammar: article, noun and adjective that agree in number',
  NEG: 'a point of French grammar: the negative sentence with ne … pas',
  WORDS: 'no goal of this curriculum for these grades names how compound words are built or written',
  EMPTY: 'no goal of this curriculum for these grades names it closely enough to claim',
  SAFE: 'no goal of the documents registered here names safety on ice, in the gym or outdoors',
  GENDER: 'no goal of this curriculum for these grades names equality or the roles of girls and boys',
  ANIMALS: 'no goal of this curriculum for these grades names farm animals or the young of animals',
  TECH: 'no goal of this curriculum for these grades names simple mechanisms',
  RECYCLE: 'no goal of this curriculum for these grades names recycling or the deposit on cans',
  PLACE: 'no goal of this curriculum for these grades names telling about places on a map',
  PAST: 'no goal of the documents registered here names life in the past for these grades',
  PHIL: 'no goal of this curriculum for these grades names a conversation about questions of life',
  LOGIC: 'no goal of this curriculum for these grades asks for a general statement to be tested and justified',
};

/** `t` teaches · `p` prepares · `e` extends, each followed by goal ids; `- CODE` = no row, with the reason */
const SCHOOL = {
  sv: `
move-and-count: t F.5.2, F.3.2
whole-and-half: t F.3.2; p MA.1-3.1.4
guess-and-check: t MA.1-3.6.1; p MA.K3.3
choose-a-strategy: t MA.K3.3, MA.1-3.6.1, MA.1-3.1.8
always-sometimes-never: t MA.K3.4
four-representations: t MA.K3.5
teach-a-game: t F.5.1; p SV.1-3.2.3
letters-that-change-sound: - LETTERS
copy-words-and-sentences: t SV.1-3.1.5; p SV.1-3.1.6
dictation: t SV.1-3.1.6
read-with-punctuation: p SV.1-3.1.1, SV.1-3.1.6
tu-or-vous: - TU
write-in-the-style-of: t SV.1-3.1.3
accents: - ACCENTS
who-does-the-action: - WHO
to-be-and-to-have: - ETRE
agreement-chain: - CHAIN
negative-sentences: - NEG
silent-final-letters: - SILENT
compound-or-two-words: t SV.1-3.1.6
group-discussion: t SV.1-3.2.1, SV.K3.1
mind-map: t SV.1-3.4.1, SV.1-3.1.2
sin-or-hans: t SV.1-3.1.6
de-or-dem: t SV.1-3.1.6, SV.1-3.4.4
paragraphs: t SV.1-3.1.3, SV.1-3.1.4; p SV.1-3.3.4
sky-objects: t F.4.8; p NO.1-3.3.2
moon-watch: t F.4.8, F.4.1; p NO.1-3.3.2
slippery-or-rough: t F.4.8, F.4.1; p NO.1-3.3.1
same-spot-four-seasons: t NO.1-3.1.1, NO.1-3.5.1
farm-animal-families: t NO.1-3.1.2; p NO.1-3.1.1
hinge-lock-zipper: t TK.1-3.2.1; p TK.1-3.3.1
deposit-return: t NO.1-3.4.1; p SO.1-3.3.1, SO.1-3.3.10
our-place-long-ago: t F.4.6, F.4.1; p SO.1-3.2.2
things-for-everyone: t F.4.5
sami-national-day: - OWNFILE
sweden-first-map: t SO.1-3.3.3, SO.1-3.4.2
places-that-matter: t SO.1-3.3.3; p SO.1-3.4.2, SO.1-3.4.3
home-hundred-years-ago: t SO.1-3.1.2, SO.1-3.2.2, TK.1-3.1.1
easter-story-and-customs: t SO.1-3.3.7
ramadan-and-eid: t SO.1-3.3.7
valborg-to-midsummer: - CAL
flag-and-national-symbols: p SO.1-3.3.3, SO.1-3.3.9
everyone-can: t SO.1-3.1.3, SO.1-3.3.8
philosophical-circle: t SO.1-3.1.3, SV.1-3.2.1
moses-and-pesach: t SO.1-3.3.7
move-in-all-weathers: t F.5.2; p F.5.4
lost-in-the-forest: t F.5.3
invent-a-game: t F.5.1, F.4.2
ice-on-the-lake: t IDH.1-3.3.3
movement-course: t IDH.1-3.1.1
safe-in-the-gym: t IDH.1-3.3.3
rhythm-cards: t IDH.1-3.1.3
pack-for-a-trip: t IDH.1-3.3.3; p IDH.1-3.2.2
sound-story: t F.2.1
film-storyboard: t F.2.4, F.2.1
art-materials-and-tools: t F.2.2; p BL.1-3.2.2
picture-talk: t F.2.3; p BL.1-3.3.1
words-affect-others: t F.1.8; p SV.1-3.4.3`,

  fr: `
move-and-count: t MM.M5.4
whole-and-half: t MM.M5.22
guess-and-check: p M.CE1.37
choose-a-strategy: t M.CE2.30, M.CE2.32
always-sometimes-never: - LOGIC
four-representations: - EMPTY
teach-a-game: t ML.M5.9
letters-that-change-sound: t F.CP.58
copy-words-and-sentences: t F.CP.30, F.CP.31, F.CP.32, F.CP.33
dictation: t F.CP.27, F.CP.28, F.CP.29, F.CP.56
read-with-punctuation: t F.CP.12, F.CP.13
tu-or-vous: t F.CP.46, F.CP.55
write-in-the-style-of: t F.CP.37; p F.CP.36
accents: t F.CP.57
who-does-the-action: t F.CP.68, F.CP.61; p F.CP.69
to-be-and-to-have: t F.CP.70, F.CP.69
agreement-chain: t F.CP.67, F.CP.61
negative-sentences: t F.CP.63
silent-final-letters: t F.CP.59, F.CP.4; p F.CP.28
compound-or-two-words: - WORDS
group-discussion: t F.CE2.23, F.CE2.25
mind-map: p F.CE2.8
sin-or-hans: - SIN
de-or-dem: - DEM
paragraphs: - EMPTY
sky-objects: p HG.CP.H1.1
moon-watch: p HG.CP.H1.1
slippery-or-rough: - OWNFILE
same-spot-four-seasons: t HG.CP.H1.1, HG.CP.H1.3
farm-animal-families: e C1.6.1.M3.2
hinge-lock-zipper: t QM.3.C1
deposit-return: p ST.CP.V5
our-place-long-ago: p HG.CE1.H3.1
things-for-everyone: - OWNFILE
sami-national-day: - SAMI
sweden-first-map: - MAP
places-that-matter: p HG.CP.G1.4
home-hundred-years-ago: p HG.CE1.H3.1
easter-story-and-customs: - REL
ramadan-and-eid: - REL
valborg-to-midsummer: - CAL
flag-and-national-symbols: - SYMOWN
everyone-can: - OWNFILE
philosophical-circle: - PHIL
moses-and-pesach: - REL
move-in-all-weathers: - OWNFILE
lost-in-the-forest: - OWNFILE
invent-a-game: - OWNFILE
ice-on-the-lake: - OWNFILE
movement-course: - PE
safe-in-the-gym: - OWNFILE
rhythm-cards: - ART
pack-for-a-trip: - EMPTY
sound-story: - OWNFILE
film-storyboard: - OWNFILE
art-materials-and-tools: - OWNFILE
picture-talk: - OWNFILE
words-affect-others: - OWNFILE`,

  no: `
move-and-count: p KM13229
whole-and-half: - OWNFILE
guess-and-check: t KM13234
choose-a-strategy: t KM13243, KM13246
always-sometimes-never: - LOGIC
four-representations: t KM13247
teach-a-game: p KM13239
letters-that-change-sound: - LETTERS
copy-words-and-sentences: p KM14147
dictation: p KM14147
read-with-punctuation: p KM14144
tu-or-vous: - TU
write-in-the-style-of: p KM14141
accents: - ACCENTS
who-does-the-action: - WHO
to-be-and-to-have: - ETRE
agreement-chain: - CHAIN
negative-sentences: - NEG
silent-final-letters: - SILENT
compound-or-two-words: t KM14148
group-discussion: t KM14167
mind-map: t KM14164
sin-or-hans: - SIN
de-or-dem: - DEM
paragraphs: p KM14162
sky-objects: p KM13812
moon-watch: p KM13812
slippery-or-rough: p KM13809
same-spot-four-seasons: t KM13811; p KM13810
farm-animal-families: - ANIMALS
hinge-lock-zipper: - TECH
deposit-return: p KM13815
our-place-long-ago: p KM14720
things-for-everyone: - OWNFILE
sami-national-day: p KM14728
sweden-first-map: p KM14718
places-that-matter: p KM14718
home-hundred-years-ago: t KM14720
valborg-to-midsummer: - CAL
easter-story-and-customs: - OWNFILE
ramadan-and-eid: - OWNFILE
flag-and-national-symbols: - SYM
everyone-can: p KM14724
philosophical-circle: t KM14722
moses-and-pesach: - OWNFILE
move-in-all-weathers: - OWNFILE
lost-in-the-forest: - OWNFILE
invent-a-game: p KM13239
ice-on-the-lake: - PE
movement-course: - PE
safe-in-the-gym: - PE
rhythm-cards: - PE
pack-for-a-trip: - PE
sound-story: - OWNFILE
film-storyboard: p KM13522
art-materials-and-tools: p KM13515, KM13516
picture-talk: - OWNFILE
words-affect-others: p KM14149`,

  da: `
move-and-count: t BH.0.K2
whole-and-half: t BH.0.K2
guess-and-check: t MAT.3.K1
choose-a-strategy: t MAT.3.K1
always-sometimes-never: p MAT.3.K1
four-representations: p MAT.3.K1
teach-a-game: t BH.0.K6
letters-that-change-sound: - LETTERS
copy-words-and-sentences: - EMPTY
dictation: t DAN.2.O3
read-with-punctuation: p DAN.2.K1
tu-or-vous: - TU
write-in-the-style-of: t DAN.2.K2
accents: - ACCENTS
who-does-the-action: - WHO
to-be-and-to-have: - ETRE
agreement-chain: - CHAIN
negative-sentences: - NEG
silent-final-letters: - SILENT
compound-or-two-words: p DAN.2.O3
group-discussion: t DAN.4.K4
mind-map: t DAN.4.K1
sin-or-hans: - SIN
de-or-dem: - DEM
paragraphs: t DAN.4.O2
sky-objects: p BH.0.K3
moon-watch: t BH.0.K3
slippery-or-rough: p NT.2.K1
same-spot-four-seasons: t NT.2.K1, NT.2.K4
farm-animal-families: t NT.2.K3
hinge-lock-zipper: t NT.2.K3
deposit-return: p NT.2.K3
our-place-long-ago: p HIS.4.K1
things-for-everyone: p BH.0.K6
sami-national-day: - SAMI
sweden-first-map: - MAP
places-that-matter: - PLACE
home-hundred-years-ago: t HIS.4.K1
easter-story-and-customs: - RELSUB
ramadan-and-eid: - RELSUB
valborg-to-midsummer: - CAL
flag-and-national-symbols: - SYM
everyone-can: t SSF.3.K2
philosophical-circle: p DAN.2.K4
moses-and-pesach: - RELSUB
move-in-all-weathers: p BH.0.K5
lost-in-the-forest: p BH.0.K6
invent-a-game: t BH.0.K6
ice-on-the-lake: - SAFE
movement-course: - PE
safe-in-the-gym: - PE
rhythm-cards: - PE
pack-for-a-trip: - EMPTY
sound-story: t BH.0.K4
film-storyboard: t BH.0.K4
art-materials-and-tools: t BH.0.K4
picture-talk: p BIL.3.K2
words-affect-others: t BH.0.K6, BH.0.K1`,

  fi: `
move-and-count: - EARLY
whole-and-half: - EARLY
guess-and-check: t MA.1-2.T4
choose-a-strategy: t MA.3-6.T5, MA.3-6.T6
always-sometimes-never: t MA.3-6.T3
four-representations: t MA.3-6.T4; p MA.3-6.T7
teach-a-game: - EARLY
letters-that-change-sound: - LETTERS
copy-words-and-sentences: t AI.1-2.T11
dictation: t AI.1-2.T11
read-with-punctuation: t AI.1-2.S2
tu-or-vous: - TU
write-in-the-style-of: t AI.1-2.T10
accents: - ACCENTS
who-does-the-action: - WHO
to-be-and-to-have: - ETRE
agreement-chain: - CHAIN
negative-sentences: - NEG
silent-final-letters: - SILENT
compound-or-two-words: t AI.1-2.S3
group-discussion: t AI.3-6.T1, AI.3-6.S1
mind-map: t AI.3-6.T5
sin-or-hans: - SIN
de-or-dem: - DEM
paragraphs: t AI.3-6.T11
sky-objects: - EARLY
moon-watch: p YM.1-2.T6
slippery-or-rough: p YM.1-2.S4
same-spot-four-seasons: t YM.1-2.S3, YM.1-2.T6
farm-animal-families: p YM.1-2.T7
hinge-lock-zipper: t YM.1-2.T9
deposit-return: p YM.1-2.S6
our-place-long-ago: - EARLY
things-for-everyone: p YM.1-2.T10
sami-national-day: - SAMI
sweden-first-map: p YM.1-2.T13
places-that-matter: t YM.1-2.S6; p YM.1-2.T13
home-hundred-years-ago: - PAST
easter-story-and-customs: - RELSUB
ramadan-and-eid: - RELSUB
valborg-to-midsummer: - CAL
flag-and-national-symbols: - SYM
everyone-can: p YM.1-2.T10
philosophical-circle: t AI.1-2.T2
moses-and-pesach: - RELSUB
move-in-all-weathers: p YM.1-2.T4
lost-in-the-forest: p YM.1-2.T8
invent-a-game: - EARLY
ice-on-the-lake: t YM.1-2.T8, YM.1-2.S2
movement-course: - PE
safe-in-the-gym: t YM.1-2.T8, YM.1-2.S2
rhythm-cards: - PE
pack-for-a-trip: p YM.1-2.T4
sound-story: p AI.1-2.T3
film-storyboard: - EARLY
art-materials-and-tools: p KU.1-2.T4
picture-talk: p KU.1-2.T2
words-affect-others: p AI.1-2.T12`,

  it: `
move-and-count: p MAT.3.1
whole-and-half: - EARLY
guess-and-check: - EMPTY
choose-a-strategy: - EMPTY
always-sometimes-never: - LOGIC
four-representations: - EMPTY
teach-a-game: p ITA.3.4
letters-that-change-sound: - LETTERS
copy-words-and-sentences: t ITA.3.13; p ITA.3.23
dictation: t ITA.3.14
read-with-punctuation: t ITA.3.7
tu-or-vous: - TU
write-in-the-style-of: p ITA.3.15
accents: - ACCENTS
who-does-the-action: p ITA.3.22
to-be-and-to-have: - ETRE
agreement-chain: - CHAIN
negative-sentences: - NEG
silent-final-letters: - SILENT
compound-or-two-words: p ITA.5.33
group-discussion: t ITA.3.1; p ITA.5.5
mind-map: t ITA.3.9
sin-or-hans: - SIN
de-or-dem: - DEM
paragraphs: - EMPTY
sky-objects: p SCI.3.8
moon-watch: p SCI.3.8
slippery-or-rough: p SCI.3.4
same-spot-four-seasons: t SCI.3.8
farm-animal-families: p SCI.3.5
hinge-lock-zipper: t SCI.3.1
deposit-return: - RECYCLE
our-place-long-ago: p STO.3.8
things-for-everyone: - GENDER
sami-national-day: - SAMI
sweden-first-map: - MAP
places-that-matter: - PLACE
home-hundred-years-ago: t STO.3.8
easter-story-and-customs: - RELSUB
ramadan-and-eid: - RELSUB
valborg-to-midsummer: - CAL
flag-and-national-symbols: - SYM
everyone-can: - GENDER
philosophical-circle: p ITA.3.1
moses-and-pesach: - RELSUB
move-in-all-weathers: - PE
lost-in-the-forest: - SAFE
invent-a-game: - PE
ice-on-the-lake: - SAFE
movement-course: - PE
safe-in-the-gym: - PE
rhythm-cards: - PE
pack-for-a-trip: - EMPTY
sound-story: - ART
film-storyboard: - ART
art-materials-and-tools: - ART
picture-talk: - ART
words-affect-others: - EARLY`,

  de: `
move-and-count: - OWNFILE
whole-and-half: - OWNFILE
guess-and-check: t M.P.3.2
choose-a-strategy: t M.P.3.2; p M.1.2.5
always-sometimes-never: t M.P.1.1, M.P.1.3
four-representations: t M.P.5.2
teach-a-game: p D.1.1.3
letters-that-change-sound: - LETTERS
copy-words-and-sentences: t D.2.1.1; p D.2.2.6
dictation: p D.2.2.6
read-with-punctuation: t D.3.1.1
tu-or-vous: t D.5.1.2, D.1.1.1
write-in-the-style-of: t D.2.4.4
accents: - ACCENTS
who-does-the-action: p D.5.4.3
to-be-and-to-have: - ETRE
agreement-chain: - CHAIN
negative-sentences: - NEG
silent-final-letters: - SILENT
compound-or-two-words: p D.5.4.1
group-discussion: t D.1.3.6, D.1.3.1
mind-map: t D.2.3.1, D.3.4.2; p D.3.4.3
sin-or-hans: - SIN
de-or-dem: - DEM
paragraphs: p D.2.1.3
sky-objects: - KMK
moon-watch: - KMK
slippery-or-rough: - KMK
same-spot-four-seasons: - KMK
farm-animal-families: - KMK
hinge-lock-zipper: - KMK
deposit-return: - KMK
our-place-long-ago: - KMK
things-for-everyone: - KMK
sami-national-day: - KMK
sweden-first-map: - KMK
places-that-matter: - KMK
home-hundred-years-ago: - KMK
easter-story-and-customs: - KMK
ramadan-and-eid: - KMK
valborg-to-midsummer: - KMK
flag-and-national-symbols: - KMK
everyone-can: - KMK
philosophical-circle: t D.1.3.1
moses-and-pesach: - KMK
move-in-all-weathers: - KMK
lost-in-the-forest: - KMK
invent-a-game: - KMK
ice-on-the-lake: - KMK
movement-course: - KMK
safe-in-the-gym: - KMK
rhythm-cards: - KMK
pack-for-a-trip: - KMK
sound-story: - KMK
film-storyboard: - KMK
art-materials-and-tools: - KMK
picture-talk: - KMK
words-affect-others: p D.5.1.1`,

  'de-by': `
move-and-count: p M1/2.1.1.5
whole-and-half: p M1/2.1.2.1
guess-and-check: t M1/2.1.3.4
choose-a-strategy: t M3/4.1.3.5, M3/4.1.3.6, M3/4.1.2.7
always-sometimes-never: p M3/4.1.2.8
four-representations: t M3/4.1.3.3
teach-a-game: p D1/2.1.2.1
letters-that-change-sound: - LETTERS
copy-words-and-sentences: t D1/2.4.4.4
dictation: t D1/2.4.4.6, D1/2.4.4.a.1
read-with-punctuation: t D1/2.2.2.3
tu-or-vous: t D1/2.1.3.1
write-in-the-style-of: t D1/2.3.2.2
accents: - ACCENTS
who-does-the-action: p D3/4.4.3.12
to-be-and-to-have: t D1/2.4.3.5
agreement-chain: - CHAIN
negative-sentences: - NEG
silent-final-letters: - SILENT
compound-or-two-words: p D1/2.4.3.4
group-discussion: t D3/4.1.3.3, D3/4.1.3.4
mind-map: t D3/4.2.3.3, D3/4.3.2.9; p D3/4.3.2.1
sin-or-hans: - SIN
de-or-dem: - DEM
paragraphs: t D3/4.3.3.4
sky-objects: p HSU1/2.4.1.2
moon-watch: p HSU1/2.4.1.2
slippery-or-rough: p HSU1/2.3.2.1
same-spot-four-seasons: t HSU1/2.3.1.5, HSU1/2.4.1.2
farm-animal-families: p HSU1/2.3.1.i4
hinge-lock-zipper: t HSU1/2.6.1.2
deposit-return: t HSU1/2.3.2.2, HSU1/2.3.2.i4
our-place-long-ago: p HSU1/2.4.2.3
things-for-everyone: p HSU3/4.1.1.7
sami-national-day: - SAMI
sweden-first-map: p HSU3/4.5.1.i1, HSU3/4.5.1.2
places-that-matter: t HSU1/2.5.1.1
home-hundred-years-ago: t HSU1/2.4.2.i2, HSU1/2.4.2.3
easter-story-and-customs: t HSU1/2.4.1.3
ramadan-and-eid: p HSU1/2.4.1.3, HSU3/4.1.1.i5
valborg-to-midsummer: p HSU1/2.4.1.3
flag-and-national-symbols: - SYM
everyone-can: p HSU3/4.1.1.7
philosophical-circle: t D1/2.1.3.2, D1/2.1.3.3
moses-and-pesach: p HSU3/4.1.1.i5
move-in-all-weathers: p HSU1/2.2.2.3
lost-in-the-forest: - SAFE
invent-a-game: - PE
ice-on-the-lake: - SAFE
movement-course: - PE
safe-in-the-gym: - PE
rhythm-cards: - PE
pack-for-a-trip: - EMPTY
sound-story: - ART
film-storyboard: - ART
art-materials-and-tools: - ART
picture-talk: - ART
words-affect-others: p D1/2.4.1.2, D1/2.1.3.1`,

  'de-nw': `
move-and-count: - OWNFILE
whole-and-half: - OWNFILE
guess-and-check: p M.3.2.s1
choose-a-strategy: t M.3.2.k1, M.3.2.k2
always-sometimes-never: - LOGIC
four-representations: t M.1.2.g5
teach-a-game: - OWNFILE
letters-that-change-sound: - LETTERS
copy-words-and-sentences: p D.2.1.s2
dictation: t D.2.3.s1, D.2.3.g1
read-with-punctuation: p D.3.1.s4
tu-or-vous: t D.1.1.g1
write-in-the-style-of: t D.3.3.g2, D.4.2.g5
accents: - ACCENTS
who-does-the-action: p D.4.2.g3
to-be-and-to-have: - ETRE
agreement-chain: - CHAIN
negative-sentences: - NEG
silent-final-letters: - SILENT
compound-or-two-words: p D.4.2.k1
group-discussion: t D.1.1.k1, D.1.1.k2
mind-map: t D.3.2.g2, D.2.2.g2
sin-or-hans: - SIN
de-or-dem: - DEM
paragraphs: t D.3.2.g2
sky-objects: - OWNFILE
moon-watch: - OWNFILE
slippery-or-rough: - OWNFILE
same-spot-four-seasons: p SU.6.1.s1
farm-animal-families: p SU.3.1.s1
hinge-lock-zipper: p SU.5.2.s2
deposit-return: - RECYCLE
our-place-long-ago: - OWNFILE
things-for-everyone: - OWNFILE
sami-national-day: - OWNFILE
sweden-first-map: p SU.4.1.k1
places-that-matter: t SU.4.1.s1
home-hundred-years-ago: t SU.6.2.s1
easter-story-and-customs: p SU.1.3.k1
ramadan-and-eid: p SU.1.3.k1
valborg-to-midsummer: - CAL
flag-and-national-symbols: - SYM
everyone-can: p SU.1.3.k3
philosophical-circle: t D.1.1.s1, D.4.1.s2
moses-and-pesach: p SU.1.3.k1
move-in-all-weathers: - OWNFILE
lost-in-the-forest: - OWNFILE
invent-a-game: - OWNFILE
ice-on-the-lake: - SAFE
movement-course: - PE
safe-in-the-gym: - PE
rhythm-cards: - PE
pack-for-a-trip: - EMPTY
sound-story: - OWNFILE
film-storyboard: - OWNFILE
art-materials-and-tools: - OWNFILE
picture-talk: - OWNFILE
words-affect-others: - OWNFILE`,

  'de-sn': `
move-and-count: - OWNFILE
whole-and-half: - OWNFILE
guess-and-check: t MA.1-2.2.4.4
choose-a-strategy: t MA.3.2.12.2, MA.3.2.12.3
always-sometimes-never: p MA.3.2.12.4
four-representations: p MA.3.2.12.1
teach-a-game: - OWNFILE
letters-that-change-sound: - LETTERS
copy-words-and-sentences: t DE.1-2.2.5
dictation: t DE.1-2.2.3.1
read-with-punctuation: t DE.1-2.3.2.5, DE.1-2.4.6.2
tu-or-vous: t DE.1-2.5.2.2
write-in-the-style-of: t DE.1-2.2.11.2
accents: - ACCENTS
who-does-the-action: p DE.3.5.8.1
to-be-and-to-have: t DE.1-2.5.4.1
agreement-chain: p DE.1-2.5.4.2
negative-sentences: - NEG
silent-final-letters: - SILENT
compound-or-two-words: p DE.1-2.5.5.1
group-discussion: t DE.3.1.3.2, DE.3.1.3.3
mind-map: t DE.3.3.2, DE.3.2.10.2
sin-or-hans: - SIN
de-or-dem: - DEM
paragraphs: p DE.3.2.1.2, DE.3.2.10
sky-objects: - OWNFILE
moon-watch: - OWNFILE
slippery-or-rough: - OWNFILE
same-spot-four-seasons: t SU.1-2.3.1.1, SU.1-2.3.1
farm-animal-families: p SU.1-2.3.5.5
hinge-lock-zipper: - TECH
deposit-return: - RECYCLE
our-place-long-ago: - EARLY
things-for-everyone: - OWNFILE
sami-national-day: - SAMIOWN
sweden-first-map: p SU.3.5.1.1
places-that-matter: p SU.1-2.5.2
home-hundred-years-ago: p SU.1-2.5.1.5
easter-story-and-customs: p SU.1-2.5.1.4
ramadan-and-eid: p SU.1-2.5.1.4
valborg-to-midsummer: - CAL
flag-and-national-symbols: - SYM
everyone-can: - GENDER
philosophical-circle: t DE.1-2.1.3.2
moses-and-pesach: - REL
move-in-all-weathers: - OWNFILE
lost-in-the-forest: - EARLY
invent-a-game: - OWNFILE
ice-on-the-lake: t SU.1-2.2.5.1
movement-course: - PE
safe-in-the-gym: t SU.1-2.2.5.1
rhythm-cards: - PE
pack-for-a-trip: t SU.1-2.2.1.1; p SU.1-2.4.4
sound-story: - OWNFILE
film-storyboard: - OWNFILE
art-materials-and-tools: - OWNFILE
picture-talk: - OWNFILE
words-affect-others: - OWNFILE`,

  pt: `
move-and-count: t EI03ET07
whole-and-half: p EF02MA08
guess-and-check: t EF02MA06
choose-a-strategy: t EF03MA06
always-sometimes-never: - LOGIC
four-representations: t EF03MA07
teach-a-game: t EI03EO04, EI03EO03
letters-that-change-sound: p EF02LP03, EF03LP01
copy-words-and-sentences: t EF12LP03
dictation: t EF01LP02
read-with-punctuation: t EF01LP14
tu-or-vous: t EF15LP11
write-in-the-style-of: t EF12LP05
accents: p EF03LP04
who-does-the-action: p EF03LP08
to-be-and-to-have: - ETRE
agreement-chain: p EF35LP07
negative-sentences: - NEG
silent-final-letters: - SILENT
compound-or-two-words: p EF05LP08
group-discussion: t EF15LP10, EF15LP09; p EF35LP15
mind-map: p EF35LP03, EF35LP20
sin-or-hans: - SIN
de-or-dem: - DEM
paragraphs: t EF35LP09
sky-objects: p EF03CI08
moon-watch: t EI03ET04; p EF03CI08
slippery-or-rough: p EI03ET02
same-spot-four-seasons: t EF01GE05
farm-animal-families: p EF02CI04
hinge-lock-zipper: p EF02CI01
deposit-return: t EF01CI01
our-place-long-ago: p EF02GE05
things-for-everyone: p EI03EO01
sami-national-day: - SAMI
sweden-first-map: - MAP
places-that-matter: t EF01GE01
home-hundred-years-ago: t EF01GE06; p EF02CI01
easter-story-and-customs: - RELSUB
ramadan-and-eid: - RELSUB
valborg-to-midsummer: - CAL
flag-and-national-symbols: - SYM
everyone-can: - GENDER
philosophical-circle: t EF15LP10, EF15LP09
moses-and-pesach: - RELSUB
move-in-all-weathers: t EI03CG02
lost-in-the-forest: - EARLY
invent-a-game: t EI03CG03, EI03EO03
ice-on-the-lake: - SAFE
movement-course: - PE
safe-in-the-gym: - PE
rhythm-cards: - PE
pack-for-a-trip: t EF01GE11
sound-story: t EI03TS01, EI03TS03
film-storyboard: t EI03EF04
art-materials-and-tools: t EI03TS02
picture-talk: p EI03EF01
words-affect-others: t EI03EO01`,

  es: `
move-and-count: t F2.SPC.4.GP3.2
whole-and-half: p F2.SPC.4.GP3.8, F4.SPC.11.G3.4
guess-and-check: p F3.SPC.10.G2.3
choose-a-strategy: p F4.SPC.12.G3.1, F4.SPC.13.G3.2
always-sometimes-never: - LOGIC
four-representations: p F4.SPC.13.G3.2
teach-a-game: p F3.LEN.9.G1.2
letters-that-change-sound: p F3.LEN.6.G2.3
copy-words-and-sentences: p F3.LEN.6.G1.2
dictation: t F3.LEN.4.G1.4
read-with-punctuation: p F3.LEN.4.G2.4
tu-or-vous: p F4.LEN.3.G3.1
write-in-the-style-of: p F4.LEN.19.G3.3
accents: - ACCENTS
who-does-the-action: - WHO
to-be-and-to-have: - ETRE
agreement-chain: p F4.LEN.7.G4.5
negative-sentences: - NEG
silent-final-letters: - SILENT
compound-or-two-words: - WORDS
group-discussion: t F4.LEN.3.G3.1, F4.LEN.3.G3.2, F4.LEN.3.G3.4
mind-map: t F4.LEN.7.G3.2; p F4.LEN.6.G3.2
sin-or-hans: - SIN
de-or-dem: - DEM
paragraphs: t F4.LEN.7.G3.4
sky-objects: p F3.SPC.8.G1.1
moon-watch: t F2.SPC.6.GP3.5, F2.SPC.1.GP3.4; p F3.SPC.8.G2.2
slippery-or-rough: t F2.SPC.8.GP3.2, F2.SPC.8.GP3.3
same-spot-four-seasons: t F3.SPC.3.G1.1; p F3.SPC.8.G2.1
farm-animal-families: p F3.SPC.3.G1.2
hinge-lock-zipper: p F3.SPC.5.G1.3
deposit-return: p F3.SPC.4.G1.2
our-place-long-ago: t F2.ENS.4.GP3.2
things-for-everyone: p F3.ENS.15.G1.1, F3.ENS.15.G1.2
sami-national-day: - SAMI
sweden-first-map: p F3.ENS.1.G2.2
places-that-matter: t F3.ENS.1.G1.2
home-hundred-years-ago: p F3.ENS.17.G1.1, F3.ENS.16.G2.2
easter-story-and-customs: p F3.ENS.16.G1.1
ramadan-and-eid: - REL
valborg-to-midsummer: - CAL
flag-and-national-symbols: - SYMOWN
everyone-can: t F3.ENS.15.G1.1, F3.ENS.15.G1.2
philosophical-circle: p F3.ENS.5.G1.2, F3.LEN.3.G2.4
moses-and-pesach: - REL
move-in-all-weathers: t F2.HC.2.GP3.1; p F2.HC.6.GP3.2
lost-in-the-forest: t F2.HC.4.GP3.5
invent-a-game: p F3.HC.12.G1.1, F3.HC.13.G1.1
ice-on-the-lake: t F3.HC.14.G1.3
movement-course: t F3.HC.10.G1.1, F3.HC.9.G1.1
safe-in-the-gym: t F3.HC.14.G1.3
rhythm-cards: p F3.HC.10.G1.1
pack-for-a-trip: p F3.LEN.7.G1.1
sound-story: t F2.SPC.8.GP3.6
film-storyboard: t F2.LEN.2.GP3.1
art-materials-and-tools: t F2.HC.3.GP3.2; p F2.LEN.6.GP3.1
picture-talk: t F2.LEN.8.GP3.1
words-affect-others: t F2.HC.4.GP3.2; p F2.HC.5.GP3.1`,

  'en-tx': `
move-and-count: t K.2.C, PK4.V.A.2
whole-and-half: p 1.6.G, 1.6.H
guess-and-check: t 2.1.B; p 2.4.C
choose-a-strategy: t 3.1.B, 3.1.C
always-sometimes-never: t 3.1.G
four-representations: t 3.1.D, 3.1.E
teach-a-game: t ELAR.K.1.B; p ELAR.1.1.B
letters-that-change-sound: - LETTERS
copy-words-and-sentences: t ELAR.1.2.F
dictation: t ELAR.1.2.C.iii; p ELAR.1.2.C.iv
read-with-punctuation: t ELAR.1.4
tu-or-vous: p ELAR.3.1.E
write-in-the-style-of: t ELAR.1.12.A
accents: - ACCENTS
who-does-the-action: p ELAR.1.11.D.i
to-be-and-to-have: p ELAR.1.11.D.i
agreement-chain: p ELAR.1.11.D.iii
negative-sentences: - NEG
silent-final-letters: p ELAR.2.2.B.ii
compound-or-two-words: t ELAR.2.2.C.iii
group-discussion: t ELAR.3.1.D, ELAR.3.1.A
mind-map: t ELAR.3.7.E
sin-or-hans: - SIN
de-or-dem: - DEM
paragraphs: p ELAR.3.11.B.i, ELAR.3.9.D.ii
sky-objects: t SCI.K.9.B, PK4.VI.C.2
moon-watch: t SCI.K.9.B, SCI.K.1.E, PK4.VI.C.3
slippery-or-rough: t SCI.K.1.B, PK4.VI.A.2; p SCI.3.7.A
same-spot-four-seasons: t SCI.1.9, SCI.1.1.F
farm-animal-families: p SCI.1.13.C
hinge-lock-zipper: t SCI.1.5.F
deposit-return: p SCI.2.11.B
our-place-long-ago: p SS.K.13.B
things-for-everyone: p SS.1.12.A
sami-national-day: - SAMI
sweden-first-map: t SS.1.3.B
places-that-matter: p SS.1.4.B
home-hundred-years-ago: t SS.1.15.A; p SS.1.16.B
easter-story-and-customs: p SS.1.14.A, SS.1.1.B
ramadan-and-eid: p SS.1.14.A, SS.1.1.B
valborg-to-midsummer: p SS.1.1.B
flag-and-national-symbols: - SYMOWN
everyone-can: p SS.1.12.A
philosophical-circle: t ELAR.1.1.D
moses-and-pesach: p SS.2.12.A
move-in-all-weathers: t PK4.IX.A.2; p HE.K.7.B
lost-in-the-forest: t PK4.IX.C.1; p HE.K.8.A
invent-a-game: t PK4.I.C.4
ice-on-the-lake: t HE.1.11.A
movement-course: - PE
safe-in-the-gym: t HE.1.11.A
rhythm-cards: - PE
pack-for-a-trip: p SCI.1.10.D
sound-story: t PK4.VIII.B.1, PK4.VIII.C.1
film-storyboard: p PK4.X.A.3, ELAR.K.10.B
art-materials-and-tools: t PK4.VIII.A.1
picture-talk: t PK4.VIII.A.3, ELAR.K.1.C
words-affect-others: t HE.K.3.E, HE.K.4.A, PK4.I.C.6; p HE.K.9.A`,

  nl: `
move-and-count: - OWNFILE
whole-and-half: p K10.B
guess-and-check: t K15.A
choose-a-strategy: t K15.A
always-sometimes-never: p K17.A
four-representations: t K16.A
teach-a-game: - OWNFILE
letters-that-change-sound: - LETTERS
copy-words-and-sentences: t K3.A
dictation: t K6.B
read-with-punctuation: p K6.A
tu-or-vous: t K4.A
write-in-the-style-of: t K3.B
accents: - ACCENTS
who-does-the-action: p K6.A
to-be-and-to-have: p K6.B
agreement-chain: p K6.B
negative-sentences: - NEG
silent-final-letters: - SILENT
compound-or-two-words: t K6.B, K6.A
group-discussion: t K4.B, K4.A
mind-map: t K3.C
sin-or-hans: - SIN
de-or-dem: - DEM
paragraphs: t K3.A
sky-objects: p KD46
moon-watch: p KD46
slippery-or-rough: p KD42
same-spot-four-seasons: p KD40, KD46
farm-animal-families: t KD40
hinge-lock-zipper: t KD44
deposit-return: t KD39
our-place-long-ago: p KD51
things-for-everyone: p KD37
sami-national-day: - OWNFILE
sweden-first-map: t KD50
places-that-matter: p KD50
home-hundred-years-ago: p KD51
easter-story-and-customs: t KD38
ramadan-and-eid: t KD38
valborg-to-midsummer: - CAL
flag-and-national-symbols: - SYM
everyone-can: p KD37, KD38
philosophical-circle: t K4.B
moses-and-pesach: t KD38
move-in-all-weathers: - OWNFILE
lost-in-the-forest: - OWNFILE
invent-a-game: - OWNFILE
ice-on-the-lake: p KD34
movement-course: - PE
safe-in-the-gym: p KD34
rhythm-cards: p KD54
pack-for-a-trip: p KD34
sound-story: p KD54
film-storyboard: - OWNFILE
art-materials-and-tools: - OWNFILE
picture-talk: - OWNFILE
words-affect-others: p KD37`,
};

/** the files of their own: preschool documents, EMC and EVAR (fr), KRLE (no), the overrides of en */
const EXTRA = {
  'sv/crosswalk-preschool-authored.json': `
move-and-count: t LPFO.2.2.18, LPFO.1.8.2
whole-and-half: t LPFO.2.2.18; p LPFO.2.2.19
teach-a-game: t LPFO.2.2.11
sky-objects: t LPFO.2.2.22
moon-watch: t LPFO.2.2.23, LPFO.2.2.22
slippery-or-rough: t LPFO.2.2.22, LPFO.2.2.23
our-place-long-ago: t LPFO.1.7.2
things-for-everyone: t LPFO.2.1.4, LPFO.2.1.3
sami-national-day: t LPFO.1.2.1
move-in-all-weathers: t LPFO.1.8.2, LPFO.2.2.7
lost-in-the-forest: t LPFO.1.8.3
invent-a-game: t LPFO.2.2.4, LPFO.2.2.3
sound-story: t LPFO.2.2.9
film-storyboard: t LPFO.2.2.9
art-materials-and-tools: t LPFO.2.2.25, LPFO.2.2.9
picture-talk: t LPFO.2.2.10
words-affect-others: t LPFO.2.1.2; p LPFO.2.2.11`,

  'fr/crosswalk-preschool-authored.json': `
our-place-long-ago: t C1.5.1.M5.13
lost-in-the-forest: t C1.6.2.M5.11; p C1.2.1.M5.5
invent-a-game: t C1.2.4.M4.3
sound-story: t C1.3.2.M5.5, C1.3.2.M5.4
film-storyboard: t C1.5.1.M4.6
art-materials-and-tools: t C1.3.1.M5.8, C1.3.1.M4.1
picture-talk: p C1.3.1.M5.11
things-for-everyone: t C1.0.9
words-affect-others: t C1.0.9
slippery-or-rough: p C1.6.2.M4.1
move-in-all-weathers: p C1.2.1.M5.4`,
  'fr/crosswalk-evar-authored.json': `
things-for-everyone: t EV.M3.3.1
everyone-can: p EV.CE1.3.1
words-affect-others: t EV.M5.3.2`,
  'fr/crosswalk-emc-authored.json': `
ice-on-the-lake: t EMC.CP.2.5
safe-in-the-gym: t EMC.CP.2.5
everyone-can: p EMC.CE1.1.4`,

  'no/crosswalk-preschool-authored.json': `
move-and-count: t RP.9.5.3
whole-and-half: t RP.9.5.2; p RP.9.5.7
teach-a-game: t RP.9.1.2
sky-objects: p RP.9.4.3
moon-watch: t RP.9.4.3
slippery-or-rough: t RP.9.4.3
our-place-long-ago: t RP.9.7.4
things-for-everyone: t RP.1.4.1
sami-national-day: t RP.9.7.6, RP.1.3.2
move-in-all-weathers: t RP.9.2.1, RP.9.4.2
lost-in-the-forest: t RP.9.7.3, RP.9.4.8
invent-a-game: t RP.9.3.2, RP.9.1.2
sound-story: t RP.9.1.11; p RP.9.1.6
film-storyboard: t RP.9.3.5, RP.9.1.11
art-materials-and-tools: t RP.9.3.5
picture-talk: t RP.9.1.1; p RP.9.3.4
words-affect-others: t RP.9.1.2, RP.1.1.2; p RP.1.6.1`,
  'no/crosswalk-krle-authored.json': `
easter-story-and-customs: t KM14597; p KM14587
ramadan-and-eid: p KM14587, KM14598
moses-and-pesach: t KM14598; p KM14587
philosophical-circle: t KM14590, KM14592
everyone-can: p KM14595
things-for-everyone: p KM14591`,

  'de/crosswalk-preschool-authored.json': `
move-and-count: t GR.3.2.3.3, GR.3.2.6.4
whole-and-half: t GR.3.2.3.3
teach-a-game: t GR.3.2.1.1, GR.3.2.1.4
sky-objects: t GR.3.2.3.1
moon-watch: t GR.3.2.3.1, GR.3.2.3.2
slippery-or-rough: t GR.3.2.3.1, GR.3.2.3.2
things-for-everyone: t GR.3.2.2.4
move-in-all-weathers: t GR.3.2.6.3, GR.3.2.6.4
lost-in-the-forest: t GR.3.2.0.3
invent-a-game: p GR.3.2.6.4
sound-story: t GR.3.2.5.5
film-storyboard: t GR.3.2.5.5, GR.3.2.4.4
art-materials-and-tools: t GR.3.2.5.5
picture-talk: p GR.3.2.5.6
words-affect-others: t GR.3.2.2.2`,

  'de-nw/crosswalk-preschool-authored.json': `
move-and-count: t BG.7.1.1, BG.7.1.4
whole-and-half: t BG.7.1.1
teach-a-game: p BG.7.1.7
sky-objects: p BG.8.1.1
moon-watch: t BG.8.1.3, BG.8.1.5
slippery-or-rough: t BG.8.2.2, BG.8.3.3
our-place-long-ago: t BG.9.4.1
things-for-everyone: t BG.6.4.2
sami-national-day: t BG.4.4.1
move-in-all-weathers: t BG.2.2.1
lost-in-the-forest: p BG.3.4.1, BG.9.1.2
invent-a-game: p BG.2.5.1, BG.7.5.6
sound-story: t BG.5.2.7; p BG.10.1.4
film-storyboard: t BG.10.1.1
art-materials-and-tools: t BG.5.3.5, BG.5.2.2
picture-talk: p BG.10.2.1
words-affect-others: t BG.1.6.4, BG.1.6.3`,

  'de-sn/crosswalk-preschool-authored.json': `
move-and-count: t SBP.2.6.3.1, SBP.2.1.3.2
whole-and-half: t SBP.2.6.3.1
teach-a-game: t SBP.2.3.3.2, SBP.2.2.3.1
sky-objects: t SBP.2.5.3.1
moon-watch: t SBP.2.5.3.1
slippery-or-rough: t SBP.2.5.3.1
things-for-everyone: t SBP.2.2.3.2
move-in-all-weathers: t SBP.2.1.3.2
invent-a-game: t SBP.2.2.3.1
sound-story: t SBP.2.4.3.1
film-storyboard: t SBP.2.3.3.3
art-materials-and-tools: t SBP.2.4.3.3
picture-talk: t SBP.2.3.3.2
words-affect-others: t SBP.2.3.3.2, SBP.2.2.3.1`,

  'nl/crosswalk-preschool-authored.json': `
move-and-count: t JK.K.REK.2.1; p JK.K.REK.5.1
whole-and-half: t JK.K.REK.6.1, JK.K.REK.6.2
teach-a-game: t JK.K.TAAL.3.1
sky-objects: p JK.K.OJW.11.3
moon-watch: t JK.K.OJW.11.3
slippery-or-rough: t JK.K.OJW.23.1; p JK.K.OJW.22.1
our-place-long-ago: t JK.K.OJW.21.3
things-for-everyone: t JK.K.SEO.5.6; p JK.K.OJW.1.3
sami-national-day: p JK.K.OJW.9.1
move-in-all-weathers: p JK.K.OJW.11.2
lost-in-the-forest: t JK.K.SEO.6.6, JK.K.SEO.14.2
invent-a-game: t JK.K.SEO.5.4, JK.K.SEO.5.3
sound-story: t JK.K.KO.5.2, JK.K.KO.5.4
film-storyboard: t JK.K.TAAL.10.4
art-materials-and-tools: t JK.K.KO.2.4, JK.K.KO.2.1
picture-talk: t JK.K.KO.1.3
words-affect-others: t JK.K.OJW.2.2, JK.K.SEO.4.3, JK.K.SEO.10.3`,

  // en: build-en.js reads a row out of the point's `code` when no override stands here; a French or Swedish grammar point
  // does not teach the English standard its code is compared with, so those say none here
  'en/crosswalk-overrides.json': `
move-and-count: t K.CC.B.4.a; p K.CC.B.5
whole-and-half: p 1.G.A.3
guess-and-check: t 2.OA.A.1
choose-a-strategy: t 3.OA.D.8
always-sometimes-never: p 3.OA.D.9
four-representations: t 3.OA.A.1; p 3.OA.A.3
teach-a-game: t SL.K.6; p SL.K.4
dictation: t L.1.2.d
read-with-punctuation: t RF.1.4.b
tu-or-vous: p L.2.3.a
who-does-the-action: p L.1.1.c
to-be-and-to-have: p L.1.1.c
compound-or-two-words: p L.2.4.d
group-discussion: t SL.3.1, SL.3.1.c
mind-map: t W.3.8, RI.3.2
paragraphs: t W.3.2.a
sky-objects: p 1-ESS1-1
moon-watch: p 1-ESS1-1
slippery-or-rough: p 3-PS2-1
same-spot-four-seasons: p 1-ESS1-2
farm-animal-families: p 1-LS3-1
hinge-lock-zipper: p K-2-ETS1-2
deposit-return: p K-ESS3-3
our-place-long-ago: t D2.His.2.K-2
things-for-everyone: t D2.Civ.8.K-2
sweden-first-map: t D2.Geo.2.K-2
places-that-matter: p D2.Geo.1.K-2, D2.Geo.2.K-2
home-hundred-years-ago: t D2.His.2.K-2
everyone-can: t D2.Civ.8.K-2; p D2.Civ.10.K-2
philosophical-circle: t SL.1.1.b, D2.Civ.10.K-2
move-in-all-weathers: p NHES.1.2.4
lost-in-the-forest: t NHES.1.2.3
ice-on-the-lake: t NHES.1.2.3
safe-in-the-gym: t NHES.1.2.3
pack-for-a-trip: p D2.Geo.4.K-2
film-storyboard: p W.K.3
picture-talk: t SL.K.4
words-affect-others: t NHES.4.2.5
letters-that-change-sound: - LETTERS
copy-words-and-sentences: - EMPTY
write-in-the-style-of: - EMPTY
accents: - ACCENTS
agreement-chain: - CHAIN
negative-sentences: - NEG
silent-final-letters: - SILENT
sin-or-hans: - SIN
de-or-dem: - DEM
sami-national-day: - SAMI
easter-story-and-customs: - REL
ramadan-and-eid: - REL
valborg-to-midsummer: - CAL
flag-and-national-symbols: - SYM
moses-and-pesach: - REL
invent-a-game: - OWNFILE
movement-course: - PE
rhythm-cards: - PE
sound-story: - OWNFILE
art-materials-and-tools: - OWNFILE`,
  'en/crosswalk-preschool-authored.json': `
move-and-count: t P-MATH 3, P-PMP 1
teach-a-game: t P-LC 5, P-SE 4
sky-objects: t P-SCI 1
moon-watch: t P-SCI 1, P-SCI 4
slippery-or-rough: t P-SCI 5, P-SCI 4
move-in-all-weathers: t P-PMP 1
lost-in-the-forest: t P-PMP 6
invent-a-game: t P-SE 4, P-ATL 13
sound-story: t P-ATL 12
film-storyboard: t P-LIT 4
art-materials-and-tools: p P-ATL 12
picture-talk: t P-LC 5
words-affect-others: t P-SE 7; p P-SE 6`,
};

const REL = { t: 'teaches', p: 'prepares', e: 'extends' };
const read = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));

const nodesOf = new Map();
const nodes = (reg) => { if (!nodesOf.has(reg)) nodesOf.set(reg, new Map(read(path.join(DIR, reg, 'framework.json')).nodes.map((n) => [n.id, n]))); return nodesOf.get(reg); };

/**
 * The machinery, shared by every round (crosswalk-new-2.js …): a round is { REVIEW, WHY, REASON, SCHOOL, EXTRA }.
 * `--only=sv,fr` limits a run to those registries, for a registry that is written before the others.
 */
function round({ REVIEW, WHY, REASON, SCHOOL, EXTRA }) {
const only = (process.argv.find((a) => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean);
const takes = (reg) => !only.length || only.includes(reg);
const problems = [];
// a point is named by its slug, or by its whole id where a slug stands in two grades (2:dictation, 3:dictation)
const BY_SLUG = new Map(Object.keys(WHY).flatMap((id) => [[id.slice(id.indexOf(':') + 1), id], [id, id]]));

function parse(block, where, nodes) {
  const out = new Map();
  for (const line of block.trim().split('\n')) {
    const m = /^((?:[KP123]:)?[a-z-]+): (.+)$/.exec(line.trim());
    if (!m || !BY_SLUG.has(m[1])) { problems.push(where + ': unreadable line "' + line + '"'); continue; }
    const id = BY_SLUG.get(m[1]);
    if (out.has(id)) problems.push(where + ': ' + id + ' stands twice');
    if (m[2].startsWith('- ')) {
      if (!REASON[m[2].slice(2)]) problems.push(where + ': ' + id + ' has the unknown reason ' + m[2]);
      out.set(id, { none: REASON[m[2].slice(2)] });
      continue;
    }
    const rows = [];
    for (const part of m[2].split(';')) {
      const p = /^\s*([tpe]) (.+)$/.exec(part);
      if (!p) { problems.push(where + ': ' + id + ' unreadable part "' + part + '"'); continue; }
      for (const g of p[2].split(',').map((x) => x.trim())) {
        if (!nodes.has(g)) problems.push(where + ': ' + id + ' names ' + g + ', which is not a goal of the registry');
        if (rows.some((r) => r.id === g)) problems.push(where + ': ' + id + ' names ' + g + ' twice');
        rows.push({ id: g, rel: REL[p[1]] });
      }
    }
    out.set(id, { rows });
  }
  return out;
}

/** file → Map(point → entry), in the shape the file uses */
function wanted() {
  const files = new Map();
  for (const [reg, block] of Object.entries(SCHOOL)) {
    if (!takes(reg)) continue;
    const m = parse(block, reg, nodes(reg));
    for (const id of Object.keys(WHY)) if (!m.has(id)) problems.push(reg + ': ' + id + ' has neither a row nor a reason');
    for (const [id, e] of m) m.set(id, e.none ? { none: e.none, review: REVIEW } : { rows: e.rows, why: WHY[id], review: REVIEW });
    files.set(reg + '/crosswalk-authored.json', m);
  }
  for (const [f, block] of Object.entries(EXTRA)) {
    if (!takes(f.split('/')[0])) continue;
    const m = parse(block, f, nodes(f.split('/')[0]));
    for (const [id, e] of m) m.set(id, e.none ? { none: e.none, review: REVIEW } : f.endsWith('overrides.json') ? { rows: e.rows, why: WHY[id], review: REVIEW } : { rows: e.rows, why: WHY[id] });
    files.set(f, m);
  }
  // the reason "mapped in a file of its own" is true only when a row stands there, and the other way round
  for (const reg of Object.keys(SCHOOL).filter(takes)) for (const [id, e] of files.get(reg + '/crosswalk-authored.json')) {
    const own = Object.keys(EXTRA).some((f) => f.startsWith(reg + '/') && files.get(f).has(id));
    if (e.none === REASON.OWNFILE && !own) problems.push(reg + ': ' + id + ' says its goals stand in a file of its own, but none does');
    if (own && e.none && ![REASON.OWNFILE, REASON.KMK].includes(e.none)) problems.push(reg + ': ' + id + ' has a row in a file of its own and another reason here');
  }
  if (takes('en')) for (const id of Object.keys(WHY)) if (!files.get('en/crosswalk-overrides.json').has(id)) problems.push('en: ' + id + ' has neither a row nor a reason');
  return files;
}

function main() {
  const files = wanted();
  const known = new Set(read(path.join(REPO, 'frontend', 'content', 'teaching-graph', 'points.json')).points.map((p) => p.id));
  for (const id of Object.keys(WHY)) if (!known.has(id)) problems.push(id + ' is not a teaching point');
  const writes = [];
  let added = 0, corrected = 0;
  for (const [name, entries] of files) {
    const f = path.join(DIR, name), raw = fs.readFileSync(f, 'utf8'), j = JSON.parse(raw);
    const fresh = [];
    let changed = false;
    for (const [id, e] of entries) {
      const have = j.points[id];
      if (!have) { j.points[id] = e; fresh.push(id); added++; changed = true; continue; }
      if (JSON.stringify(have) === JSON.stringify(e)) continue;
      // a later batch put more goals and more pages into our entry: it stays
      if (e.rows && have.rows && (have.why || '').startsWith(e.why) && have.why !== e.why && e.rows.every((r) => have.rows.some((h) => h.id === r.id && h.rel === r.rel))) continue;
      if (have.review === REVIEW || (!have.review && have.why === WHY[id])) { j.points[id] = e; corrected++; changed = true; continue; }
      problems.push(name + ': ' + id + ' stands there with a different row; not overwritten');
    }
    // an entry of ours that this script no longer names
    for (const id of Object.keys(WHY)) if (!entries.has(id) && j.points[id] && (j.points[id].review === REVIEW || (!j.points[id].review && j.points[id].why === WHY[id]))) { delete j.points[id]; corrected++; changed = true; }
    if (!changed) continue;
    let out = JSON.stringify(j, null, 1) + '\n';
    if (raw.replace(/\r\n/g, '\n') !== JSON.stringify(JSON.parse(raw), null, 1) + '\n') {
      // a file with one entry per line (the Swedish preschool rows) keeps that shape
      const line = (v) => '{ "rows": [' + v.rows.map((r) => '{ "id": ' + JSON.stringify(r.id) + ', "rel": ' + JSON.stringify(r.rel) + ' }').join(', ') + '], "why": ' + JSON.stringify(v.why) + ' }';
      const kept = raw.replace(/\r\n/g, '\n').split('\n').filter((l) => { const m = /^ {2}"([^"]+)": \{/.exec(l); return !(m && WHY[m[1]]); }).join('\n');
      const end = kept.lastIndexOf('\n }\n}');
      if (end < 0) { problems.push(name + ' has an unknown shape'); continue; }
      const mine = Object.keys(j.points).filter((id) => WHY[id]).map((id) => '  ' + JSON.stringify(id) + ': ' + line(j.points[id]));
      out = kept.slice(0, end).replace(/,\s*$/, '') + ',\n' + mine.join(',\n') + kept.slice(end);
      if (JSON.stringify(JSON.parse(out)) !== JSON.stringify(j)) { problems.push(name + ': the written text would not say the same'); continue; }
    }
    if (raw.includes('\r\n')) out = out.replace(/\n/g, '\r\n');
    writes.push([f, out]);
  }
  if (problems.length) { console.error(problems.slice(0, 40).join('\n') + '\n' + problems.length + ' problems, nothing written'); process.exit(1); }
  if (process.argv.includes('--check')) { console.log(added + ' entries to add, ' + corrected + ' to correct'); process.exit(writes.length ? 1 : 0); }
  for (const [f, out] of writes) fs.writeFileSync(f, out);
  console.log(added + ' entries added, ' + corrected + ' corrected, in ' + writes.length + ' files');
}
return { wanted, main, WHY, problems, nodes };
}

const NEW_1 = round({ REVIEW, WHY, REASON, SCHOOL, EXTRA });
module.exports = { ...NEW_1, round, REASON };
if (require.main === module) NEW_1.main();
