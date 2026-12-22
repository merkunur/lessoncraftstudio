#!/usr/bin/env node
/**
 * The curriculum rows of the teaching points that came with the page batches fr-lit-3, nl-lit-1, no-lit-1 and
 * sv-p-pages (2026-12-22). The machinery stands in crosswalk-new-1.js; this file holds one table by teaching point,
 * because most of these points belong to one language only.
 *
 * TABLE: a point, then `*` = the reason in every registry that is not named, then one line per registry.
 *   `t` teaches · `p` prepares · `e` extends. A registry with `+` is its file for the years before school,
 *   `ps` the French one for children under four. A registry whose only rows stand in such a file gets OWNFILE.
 *
 * node scripts/units/year/crosswalk-new-3.js [--check] [--only=sv,fr]
 */
const { round, REASON: FIRST } = require('./crosswalk-new-1.js');

const REVIEW = 'new-3, read against the goal texts and the pages 2026-12-22';

const REASON = {
  ...FIRST,
  FRSOUND: 'a point of French spelling: one sound that is written in several ways',
  FRFORM: 'a point of French grammar: the negative and the exclamative form of the sentence',
  FRVERB: 'a point of French grammar: the stem, the endings and the tenses of the French verb',
  FRGROUP: 'a point of French grammar: determiner, noun and adjective that agree in gender and number',
  FRREWRITE: 'a point of French grammar: one word of a text changes and every word that agrees with it changes too',
  LIAISON: 'a point of French reading aloud: the liaison between two words',
  FRCLOSED: 'a point of French spelling: the accent on e and the end of the syllable',
  ADVERB: 'no goal of this curriculum for these grades names the adverb',
  TENSE: 'no goal of this curriculum for these grades names the tenses of the verb',
  LEVEL: 'no goal of this curriculum for these grades names the difference between everyday and formal language',
  DUTCH: 'a point of Dutch spelling: a letter group of Dutch words that is learned as a whole',
  DUTCHPART: 'a point of Dutch reading: the word parts be-, ge-, ver-, -je, -ig and -lijk',
  DUTCHE: 'a point of Dutch reading: the soft e of words like bakker, water and geluk',
  NYNORSK: 'a point of Norwegian: nynorsk, the second written form of the language',
  NODOUBLE: 'a point of Norwegian spelling: the double consonant after a short vowel',
  LIBRARY: 'no goal of this curriculum for these grades names the library',
  LAYOUT: 'no goal of this curriculum for these grades names copying or the layout of a page',
  CURSIVE: 'no goal of this curriculum names joined handwriting',
  REINDEER: 'the year of the reindeer: no goal of this curriculum for these grades asks for the animals of another country',
};

const TABLE = `
2:dictation | The child prepares a short text, writes it from dictation and checks capitals, full stops, agreements and learned words with a list.
* EMPTY
sv t SV.1-3.1.6
no p KM14147
da t DAN.2.O3
fi t AI.1-2.T11
nl t K6.B
de t D.2.2.2, D.2.2.8
de-by t D1/2.4.4.6, D1/2.4.4.2
de-nw t D.2.3.g1, D.2.3.g3
de-sn t DE.1-2.2.6, DE.1-2.2.3.3
en t L.2.2
en-tx t ELAR.2.11.D.xi
es p F3.LEN.6.G2.4
fr t F.CE1.21, F.CE1.22, F.CE1.49; p F.CE2.19
it t ITA.3.14
pt t EF02LP01

3:dictation | The child prepares a short text, writes it from dictation and checks words, agreements, verbs and accents with a list.
* EMPTY
sv t SV.1-3.1.6
no e KM14146
da e DAN.2.O3
fi t AI.3-6.T11
nl t K6.B
de t D.2.2.2, D.2.2.8
de-by t D3/4.4.4.3
de-nw t D.2.3.k1, D.2.3.g3
de-sn t DE.3.2.5
en t L.3.2.e; p L.3.2.f
en-tx t ELAR.3.11.D.xi
fr t F.CE2.19, F.CE2.41
it t ITA.3.14
pt p EF35LP07

2:one-sound-several-spellings | The child chooses the right spelling of a French sound that is written in several ways (é/er/ez, o/au/eau, in/ain/ein).
* FRSOUND
fr t F.CE1.2, F.CE1.3; p F.CE1.50

2:negative-exclamative | The child turns a sentence into its negative form with ne … pas and into its exclamative form.
* FRFORM
fr t F.CE1.55; p F.CE2.46

2:verb-stem-ending | The child splits a conjugated French verb into stem and ending and finds its infinitive.
* FRVERB
fr t F.CE1.59; p F.CE2.52

2:verb-tenses | The child conjugates être, avoir and verbs in -er in the present, the future, the imperfect and the compound past.
* FRVERB
fr t F.CE1.60; p F.CE2.51

2:change-the-tense | The child rewrites a sentence or a short text in another tense that fits the time word.
* TENSE
no p KM14159
nl p K6.B
de t D.5.4.3
de-by p D3/4.4.3.5
de-nw p D.4.2.k3
de-sn p DE.3.5.5.1
en p L.3.1.e
en-tx t ELAR.2.11.D.ii
es p F4.LEN.1.G4.3
fr t F.CE1.58, F.CE1.60
pt p EF05LP05

2:noun-group-agreement | The child makes determiner, noun and adjective agree in gender and number.
* FRGROUP
nl p K6.B
de-sn p DE.1-2.5.4.2
es p F4.LEN.7.G4.5
fr t F.CE1.57, F.CE1.22; p F.CE2.49
pt p EF35LP07

2:rewrite-with-a-constraint | The child rewrites a short text with one change (another person, the plural, an added character) and changes every word that depends on it.
* FRREWRITE
en p L.3.1.f
fr t F.CE1.31; p F.CE1.58

2:language-levels | The child chooses between informal, everyday and formal words for the person it speaks or writes to.
* LEVEL
sv p SV.4-6.4.3
nl t K4.A
de t D.5.1.2; p D.5.3.1
de-by p D3/4.1.3.1
de-nw t D.1.1.g1; p D.4.3.g2
de-sn p DE.3.5.3.1
en p L.2.3.a
en-tx p ELAR.3.1.E
fr t F.CE1.44, F.CE1.38; p F.CE2.34, F.CE2.39
pt p EF15LP11

3:liaisons | The child makes the French liaisons when reading aloud and knows where none is made.
* LIAISON
fr t F.CE2.6

3:negative-and-exclamative | The child chooses the negation that fits the meaning (plus, jamais, rien, personne) and turns a sentence into an exclamation.
* FRFORM
fr t F.CE2.46

3:who-is-it-chain | The child follows all the words that stand for one character in a text: the name, the pronouns and other nouns.
* EMPTY
sv p SV.1-3.1.1
no p KM14164
da p DAN.4.K1
fi p AI.3-6.S2
nl p K2.A
de t D.3.3.1
de-nw t D.3.1.g2
de-sn p DE.3.5.5.5
fr t F.CE2.10; e F.CE1.10
pt t EF35LP06

3:third-group-verbs | The child conjugates the frequent irregular French verbs (faire, dire, aller, venir, voir, prendre, pouvoir, vouloir) in four tenses.
* FRVERB
fr t F.CE2.51

3:adverbs | The child finds adverbs that say how, when or where, knows that they never change and forms adverbs from adjectives.
* ADVERB
en p L.3.1.a
en-tx p ELAR.3.11.D.v
es p F4.LEN.2.G3.2
fr t F.CE2.47

3:copy-with-layout | The child copies a poem, a letter or a page with a list and a table without mistakes and keeps the layout.
* LAYOUT
sv t SV.1-3.1.5
no p KM14156
fi t AI.3-6.T11
nl p K3.A
de t D.2.1.3, D.2.2.6
de-by t D3/4.4.4.5; p D3/4.3.1.4
de-nw p D.2.1.k2
de-sn t DE.3.2.1.2
en-tx p ELAR.3.2.D
fr t F.CE2.20
pt e EF12LP03

3:accents-in-closed-syllables | The child decides whether an e takes an accent by looking at the end of the syllable.
* FRCLOSED
fr t F.CE2.42

3:transform-a-text | The child rewrites a short text in another tense or person and changes every word that depends on it.
* TENSE
sv p SV.4-6.1.7
no p KM14159
nl p K6.B
de t D.5.4.3
de-by t D3/4.4.3.5
de-nw p D.4.2.k3
de-sn p DE.3.5.5.1
en t L.3.1.e; p L.3.1.f
en-tx p ELAR.3.11.D.ii
es p F4.LEN.1.G4.3
fr t F.CE2.51; p F.CE2.21
pt p EF05LP05

3:word-fluency | The child finds as many words of a theme as it can in one minute, sorts them by word class and uses them in a text.
* EMPTY
sv t SV.1-3.4.2
no e KM14148
da p DAN.4.K2
fi t AI.3-6.T6
nl p K2.A
de t D.2.3.2
de-by p D3/4.4.3.7
de-nw t D.4.2.g4
de-sn t DE.3.5.7.2
en p L.3.6
fr t F.CE2.40; p F.CE2.28
it t ITA.3.18

1:sound-dictation | The child listens to a word, chops it into sounds and writes it, with words that are spelled as they sound.
* EMPTY
sv t SV.1-3.1.6, SV.1-3.1.1
no t KM14146
da t DAN.2.O3
fi t AI.1-2.T11
nl t K6.B
de t D.2.2.1
de-by t D1/2.4.4.a.1
de-nw t D.2.3.s1
de-sn t DE.1-2.2.3.1
en t L.1.2.e, L.1.2.d
en-tx t ELAR.1.2.C.iii, ELAR.1.2.A.vii
es t F3.LEN.4.G1.4
fr t F.CP.27, F.CP.29
it t ITA.3.14
pt t EF01LP02

1:melk-arm-words | The child writes words like melk, arm and wolk, in which one hears an extra uh that is not written.
* DUTCH
nl t K6.B

1:sch-words | The child reads and writes Dutch words that start with sch.
* DUTCH
nl t K6.B; p K2.A

1:ng-and-nk | The child hears and writes ng (ring) and nk (bank).
* DUTCH
nl t K6.B; p K2.A

1:aai-ooi-oei | The child reads and writes words with aai, ooi and oei, in which one hears a j and writes an i.
* DUTCH
nl t K6.B; p K2.A

1:eer-oor-eur | The child reads and writes words with eer, oor and eur, in which the r changes the sound.
* DUTCH
nl t K6.B; p K2.A

1:eeuw-ieuw-uw | The child reads and writes words with eeuw, ieuw and uw.
* DUTCH
nl t K6.B; p K2.A

1:two-syllable-words-soft-e | The child reads two-syllable words with the soft e, like bakker, moeder and water.
* DUTCHE
nl p K2.A

1:ch-words | The child reads words with ch after a short vowel: one sound, two letters.
* DUTCH
nl p K2.A, K6.B

1:final-d-words | The child reads words that end in d and sound like t.
* DUTCH
nl p K2.A, K6.B

1:final-b-words | The child reads words that end in b and sound like p.
* DUTCH
nl p K2.A, K6.B

1:auw-ouw-words | The child reads words with auw and ouw, which sound the same and in which the w is not heard.
* DUTCH
nl p K2.A, K6.B

1:be-ge-ver-je-ig-lijk | The child recognises the word parts be-, ge-, ver-, -je, -ig and -lijk and reads the word fluently.
* DUTCHPART
nl p K2.A, K6.A

1:borrow-a-library-book | The child puts in order what one does at the library: choose, borrow, read and bring back a book, and chooses a book.
* LIBRARY
no t KM14151; p KM14166
fi t AI.1-2.T13
nl p K8.A
de t D.4.2.2
de-by p D1/2.2.1.5
de-nw t D.3.4.s1
de-sn p DE.1-2.4.2.1
fr t F.CP.24; p F.CP.22
pt p EF35LP02

1:show-a-story-your-way | The child shows a moment of a story by drawing, acting, singing, building or dancing.
* EMPTY
sv p SV.1-3.1.2
no t KM14141; p KM14158
da t DAN.2.K2; p DAN.2.K3
fi t AI.1-2.T3
nl p K3.B
de t D.4.3.5; p D.4.5.5
de-by t D1/2.2.4.8
de-nw p D.1.2.g5
de-sn t DE.1-2.4.6.3
en-tx t ELAR.1.7.E
es p F3.LEN.25.G1.4

1:listen-to-nynorsk | The child listens to a story in nynorsk, shows what happens in it and meets a few nynorsk words.
* NYNORSK
no t KM14139; p KM14153, KM14161

1:first-double-consonants | The child reads and writes the first words with a double consonant after a short vowel, like katt, ball and hytte.
* NODOUBLE
sv t SV.1-3.1.6, SV.1-3.1.1
no t KM14146
da t DAN.2.O1; p DAN.2.O3
de p D.2.2.1
de-by t D1/2.4.4.a.8
de-nw p D.2.3.g2
de-sn t DE.1-2.2.3.2
it p ITA.3.23

K:same-syllable | The child hears that two words share their first or their last syllable.
* EARLY
sv t F.1.5
sv+ t LPFO.2.2.11
no p KM14145
no+ t RP.9.1.4, RP.9.1.10
da t BH.0.K1
fi p AI.1-2.S2
nl p K6.A
nl+ t JK.K.TAAL.7.1, JK.K.TAAL.7.3
de p D.2.2.1
de+ t GR.3.2.1.3
de-by p D1/2.4.4.a.1
de-nw p D.4.2.g1
de-sn p DE.1-2.3.2.1
de-sn+ t SBP.2.3.3.3
en p RF.K.2.b
en+ t P-LIT 1
en-tx p ELAR.K.2.A.iv, PK4.III.B.5
es p F3.LEN.4.G1.5
fr t ML.M4.14; p ML.M5.14, ML.M5.15
it p ITA.3.7
pt p EF01LP09, EF01LP13

K:story-that-repeats | The child follows a cumulative tale, joins in with its refrain and tells who comes next.
* EARLY
sv t F.1.2; p SV.1-3.3.2
sv+ t LPFO.1.7.1, LPFO.2.2.10
no p KM14139
no+ t RP.9.1.5, RP.9.1.6
da p DAN.2.K3
fi p AI.1-2.S1
nl p K9.A, K2.A
nl+ t JK.K.TAAL.2.3
de p D.1.2.2
de+ t GR.3.2.1.2
de-by p D1/2.2.4.3
de-nw p D.1.3.g1, D.3.3.s1
de-sn p DE.1-2.4.3.3
de-sn+ t SBP.2.3.3.3
en p RL.K.2
en+ t P-LIT 5
en-tx t PK4.III.A.1; p ELAR.K.7.C
es p F3.LEN.3.G1.2
fr t ML.M4.26; p ML.M5.25, F.CP.14
it p ITA.3.3
pt p EI03EF04, EF01LP26

K:character-feelings | The child tells how a character feels and what it wants, and names the clue in the story.
* EARLY
sv t F.1.2
sv+ t LPFO.2.2.10; p LPFO.2.1.2
no p KM14139
no+ t RP.1.6.1, RP.9.1.6
da p DAN.2.K3
fi p AI.1-2.S1
nl p K9.A
nl+ t JK.K.TAAL.6.4, JK.K.TAAL.6.5
de p D.4.3.6
de+ t GR.3.2.1.2
de-by p D1/2.2.4.4
de-nw p D.3.3.s2
de-sn p DE.1-2.4.3.3
de-sn+ t SBP.2.3.3.3
en p RL.K.3
en+ t P-LIT 5; p P-SE 6
en-tx t ELAR.K.7.B
es p F3.LEN.2.G2.2
fr t ML.M5.26, ML.M4.26
it p ITA.3.3
pt p EF01LP26, EI03EO01

K:say-close-sounds | The child hears and pronounces two sounds that are close to each other.
* EARLY
sv p F.1.5
sv+ t LPFO.2.2.11
no p KM14145
no+ t RP.9.1.4
da t BH.0.K1
fi p AI.1-2.S2
nl p K6.A
nl+ t JK.K.TAAL.7.1, JK.K.TAAL.3.2
de+ t GR.3.2.1.3
de-sn+ t SBP.2.3.3.3, SBP.2.3.3.2
en+ t P-LIT 1
en-tx t PK4.III.B.2
fr t ML.M4.6, ML.M4.7, ML.M5.6, ML.M5.7, ML.M5.21; p ML.M5.16

K:cursive-letters | The child writes the first cursive letters, family by family, with the right gesture.
* CURSIVE
sv p SV.1-3.1.5
no p KM14147
nl p K3.A
nl+ t JK.K.TAAL.10.1
de p D.2.1.2
de-by p D1/2.3.1.3
de-nw p D.2.1.k2
de-sn p DE.1-2.2.2
en-tx p ELAR.2.2.E
es p F3.LEN.6.G1.3
fr t ML.M4.31, ML.M5.30; p F.CP.25
it p ITA.3.13
pt p EF02LP07

K:cursive-joins | The child joins two cursive letters and writes the first name and short words without lifting the pencil.
* CURSIVE
sv p SV.1-3.1.5
no p KM14147
nl p K3.A
nl+ t JK.K.TAAL.10.2
de p D.2.1.2
de-by p D1/2.3.1.3
de-nw p D.2.1.k2
de-sn p DE.1-2.2.2
en-tx p ELAR.2.2.E
es p F3.LEN.6.G1.3
fr t ML.M5.29, ML.M5.30; p ML.M4.28, ML.M5.37, F.CP.26
it p ITA.3.13
pt p EF02LP07

K:say-what-i-did | The child tells what it is going to do, what it is doing and what it has done.
* EARLY
sv t F.1.1
sv+ t LPFO.2.2.11
no p KM14143
no+ t RP.9.1.1
da p DAN.2.K2
fi p AI.1-2.T9
nl p K3.A
nl+ t JK.K.TAAL.3.1
de p D.1.1.3
de+ t GR.3.2.1.4, GR.3.2.1.1
de-by p D1/2.1.3.3
de-nw p D.1.2.g1
de-sn p DE.1-2.1.1.1
de-sn+ t SBP.2.3.3.2
en p L.1.1.e
en+ t P-LC 5
en-tx p PK4.II.E.2
fr t ML.M4.8, ML.M4.9; p ML.M5.4, ML.M5.8
fr+ t C1.5.1.M4.4
it p ITA.3.6
pt t EI03EF01

K:say-when | The child hears from the verb whether something was yesterday, is today or will be tomorrow.
* EARLY
sv+ t LPFO.2.2.11
nl+ p JK.K.REK.13.2, JK.K.TAAL.3.4
de p D.5.4.3
de+ t GR.3.2.1.1
de-sn+ t SBP.2.3.3.2
en p L.1.1.e
en-tx p PK4.II.E.2
fr t ML.M5.4, ML.M4.4; p F.CP.68
fr+ p C1.5.1.M5.2

K:say-who | The child understands and uses the little words that tell who does something: I, you, he, she, we, they.
* EARLY
sv+ t LPFO.2.2.11
nl+ p JK.K.TAAL.5.3, JK.K.TAAL.3.4
de+ t GR.3.2.1.1
de-sn+ t SBP.2.3.3.2
en p L.1.1.d
en-tx t PK4.II.E.2; p ELAR.K.10.D.vi
fr t ML.M5.3, ML.M4.3

K:tale-characters | The child knows the wolf, the ogre, the witch, the fox and other characters of tales by what they do and own.
* EARLY
sv t F.1.2; p SV.1-3.3.2
sv+ t LPFO.2.2.10
no p KM14139
no+ t RP.9.1.5
da p DAN.2.K3
fi p AI.1-2.S4
nl p K9.A
nl+ t JK.K.TAAL.8.2
de p D.4.1.4
de+ t GR.3.2.1.2
de-by p D1/2.2.4.6
de-nw p D.3.3.s1
de-sn p DE.1-2.4.1.1
de-sn+ t SBP.2.3.3.3
en p RL.K.3
en-tx p ELAR.K.7.B, ELAR.K.8.A
es p F3.LEN.22.G2.4
fr t ML.M5.24; p F.CP.21
it p ITA.3.11
pt p EF01LP26

K:same-tale-two-languages | The child recognises a known tale, its title and some words when they are said in another language.
* EARLY
sv+ p LPFO.1.2.1
no p KM14168
no+ t RP.9.1.9
fi p AI.1-2.S4
nl p K7.B
nl+ p JK.K.OJW.9.3
de p D.5.3.2
de+ p GR.3.2.2.4
de-by p D1/2.4.2.2
de-nw p D.4.3.s1
de-nw+ t BG.4.4.1
de-sn p DE.1-2.5.3.2
es p F2.LEN.4.GP1.1
fr t ML.M4.21
pt p EI03EO06

K:class-tools | The child knows which display on the classroom wall answers a question (the calendar, the job chart, the timetable) and uses it.
* EARLY
sv t F.1.4
sv+ t LPFO.2.2.12
no p KM14140
no+ t RP.9.1.10
fi p AI.1-2.S2
nl p K2.A
nl+ t JK.K.REK.13.7, JK.K.TAAL.9.4
de p D.4.3.12
de+ t GR.3.2.1.2
de-by p D1/2.2.3.7
de-nw p D.3.3.s4
de-sn p DE.1-2.3.1.1
de-sn+ t SBP.2.3.3.3
en+ t P-LIT 2
en-tx t PK4.III.A.3
es t F2.LEN.5.GP3.3
fr t ML.M4.24; p ML.M4.37
it p ITA.3.10

K:text-layouts | The child recognises a letter, a recipe, a tale and other texts by the way they look.
* EARLY
sv p SV.1-3.3.4
sv+ t LPFO.2.2.10
no+ t RP.9.1.11
fi p AI.1-2.T6
nl p K2.A
nl+ t JK.K.TAAL.8.2, JK.K.TAAL.8.5
de p D.4.1.3
de+ t GR.3.2.1.2
de-by p D1/2.2.3.2
de-nw p D.3.3.s4
de-sn p DE.1-2.4.1
de-sn+ t SBP.2.3.3.3
en t RL.K.5
en+ p P-LIT 2
en-tx p ELAR.K.8.A
fr t ML.M5.23, ML.M5.22; p F.CE1.15
it p ITA.3.10
pt t EI03EF07

P:lucia-procession-count | The child counts the candles or the stars in a Lucia procession (1 to 5) and colours as many rings.
* EARLY
sv p F.3.2
sv+ t LPFO.2.2.18; p LPFO.1.7.2
no+ t RP.9.5.3
da p BH.0.K2
nl+ t JK.P.REK.2.1, JK.P.REK.2.2
de p M.1.1.2
de+ t GR.3.2.3.3
de-by p M1/2.1.1.5
de-nw p M.1.1.s1
de-nw+ t BG.7.1.1
de-sn p MA.1-2.2.1.3
de-sn+ t SBP.2.6.3.1
en p K.CC.B.5
en+ t P-MATH 3
en-tx t PK4.V.A.2
es t F2.SPC.4.GP3.2
fr t MM.M4.4
ps t MM.M3.3
pt t EI03ET07

P:how-many-are-we | The child counts the children of the group and colours one figure for each child who is here.
* EARLY
sv p F.3.2
sv+ t LPFO.2.2.18; p LPFO.2.2.4
no+ t RP.9.5.3
da p BH.0.K2
nl+ t JK.P.REK.2.1, JK.P.REK.2.3
de p M.1.1.2
de+ t GR.3.2.3.3
de-by p M1/2.1.1.5
de-nw p M.1.1.s1
de-nw+ t BG.7.1.1, BG.7.4.1
de-sn p MA.1-2.2.1.3
de-sn+ t SBP.2.6.3.1
en p K.CC.B.5
en+ t P-MATH 3
en-tx t PK4.V.A.2
es t F2.SPC.4.GP3.2
fr t MM.M4.4
ps t MM.M3.3
pt t EI03ET07

P:bird-table-count | The child counts the birds at two or three bird tables (1 to 5) and circles the table with the most.
* EARLY
sv p F.3.2
sv+ t LPFO.2.2.18, LPFO.2.2.19
no+ t RP.9.5.3, RP.9.5.8
da p BH.0.K2
nl+ t JK.P.REK.2.1, JK.P.REK.2.4
de p M.1.1.3
de+ t GR.3.2.3.3
de-by p M1/2.1.1.5
de-nw p M.1.1.s6
de-nw+ t BG.7.1.1
de-sn p MA.1-2.2.1.3
de-sn+ t SBP.2.6.3.1
en p K.CC.C.6
en+ t P-MATH 4, P-MATH 3
en-tx t PK4.V.A.8, PK4.V.A.2
es t F2.SPC.4.GP3.3, F2.SPC.4.GP3.2
fr t MM.M4.6, MM.M4.4
ps t MM.M3.5, MM.M3.3
pt t EI03ET07

P:tree-coming-down | The child crosses out the ornaments that have been taken down and counts how many are left on the tree.
* EARLY
sv p F.3.2
sv+ t LPFO.2.2.18, LPFO.2.2.17; p LPFO.1.7.2
no+ t RP.9.5.3, RP.9.5.7
da p BH.0.K2
nl+ t JK.P.REK.5.1, JK.P.REK.5.3
de p M.1.2.1
de+ t GR.3.2.3.4
de-by p M1/2.1.2.1
de-nw p M.1.2.g2
de-nw+ p BG.7.1.2
de-sn p MA.1-2.2.4.1
de-sn+ t SBP.2.6.3.1
en p K.OA.A.1
en+ t P-MATH 6
en-tx t PK4.V.B.2
es p F2.SPC.4.GP3.8
fr p MM.M4.15, MM.M5.17
ps p MM.M3.2, MM.M3.10

P:flower-wreath-pattern | The child continues a pattern of flowers round a midsummer wreath (AB, then ABB, then ABC).
* EARLY
sv p F.3.3
sv+ t LPFO.2.2.18; p LPFO.1.7.2
no+ t RP.9.5.1, RP.9.5.8
da p BH.0.K2
nl+ t JK.P.REK.13.3
de p M.3.1.2
de+ t GR.3.2.3.4
de-by p M1/2.2.4.2
de-nw p M.2.2.s2
de-nw+ t BG.7.5.1
de-sn p MA.1-2.1.5.1
de-sn+ t SBP.2.6.3.1
en+ t P-MATH 7
en-tx t PK4.V.E.3
es t F2.SPC.5.GP2.7
fr t MM.M4.28
ps p MM.M3.17

P:nature-pattern-mat | The child lays a pattern with real cones, leaves and stones on a mat and continues it (AB, then AAB, then ABC).
* EARLY
sv p F.3.3
sv+ t LPFO.2.2.18; p LPFO.1.8.3
no+ t RP.9.5.1, RP.9.5.8
da p BH.0.K2
nl+ t JK.P.REK.13.3
de p M.3.1.2
de+ t GR.3.2.3.4
de-by p M1/2.2.4.2
de-nw p M.2.2.s2
de-nw+ t BG.7.5.1
de-sn p MA.1-2.1.5.1
de-sn+ t SBP.2.6.3.1
en+ t P-MATH 7
en-tx t PK4.V.E.3
es t F2.SPC.5.GP2.7
fr t MM.M4.28
ps p MM.M3.17

P:build-like-the-picture | The child builds with real blocks after a picture (three to six blocks) and tells what lies on top and below.
* EARLY
sv p F.4.10, F.3.3
sv+ t LPFO.2.2.25, LPFO.2.2.18
no+ t RP.9.4.6
da p BH.0.K2
nl+ t JK.P.REK.13.2; p JK.P.REK.12.1
de+ p GR.3.2.3.3
de-nw+ t BG.8.4.1
de-sn+ t SBP.2.6.3.3
en p K.G.A.1
en+ t P-MATH 10
en-tx p PK4.V.C.3
es t F2.SPC.5.GP3.5
fr t MM.M4.20; p MM.M5.26
fr+ t C1.6.2.M4.3, C1.5.2.M4.1
ps t MM.M3.13

P:birds-that-leave | The child tells which birds fly to warmer countries and which are seen at the bird table all winter.
* EARLY
sv p F.4.7
sv+ t LPFO.2.2.22; p LPFO.2.2.20
no p KM13811
no+ t RP.9.4.5
nl p KD40
nl+ p JK.K.OJW.16.3
de - KMK
de+ t GR.3.2.3.1
de-by p HSU1/2.3.1.5
de-nw p SU.3.1.s1
de-nw+ t BG.8.1.1
de-sn p SU.1-2.3.5.2
de-sn+ t SBP.2.5.3.1
en+ p P-SCI 3
en-tx p PK4.VI.B.3
es p F2.SPC.1.GP2.1
fr p QM.2.C6
fr+ p C1.6.1.M5.3

P:reindeer-year | The child matches the seasons to the year of the reindeer: calves, the mountains, the gathering, the forest.
* REINDEER
sv p F.4.6
sv+ t LPFO.2.2.22; p LPFO.1.2.1
no p KM13811
no+ t RP.9.4.5; p RP.9.7.6
de - KMK

P:peel-to-soil | The child puts the way from peel to soil in order (peel, compost with worms, soil, a new plant) and tells that plastic does not turn into soil.
* EARLY
sv p F.4.11
sv+ t LPFO.2.2.20; p LPFO.2.2.21
no+ t RP.9.4.4
fi p YM.1-2.S6
nl p KD39
nl+ p JK.P.OJW.12.2
de - KMK
de+ p GR.3.2.7.2
de-by p HSU1/2.3.2.2
de-nw+ p BG.9.2.1
de-sn+ t SBP.2.5.3.2
en-tx p PK4.VI.C.4
fr+ p C1.6.2.M5.10
pt p EI03ET02

P:my-coat-hook | The child finds the coat hook that carries the same picture mark as its own.
* EARLY
sv p F.1.4
sv+ t LPFO.2.2.12; p LPFO.2.2.2
no+ p RP.9.1.10
nl+ t JK.P.TAAL.7.6
de+ p GR.3.2.1.3
de-sn+ p SBP.2.3.3.3
en+ p P-LIT 2
en-tx p PK4.III.A.3
es t F2.LEN.5.GP3.3
fr p ML.M4.24
ps t ML.M3.17

P:mushroom-show-an-adult | The child knows what to do with a mushroom: look, show an adult, never taste it, wash its hands.
* SAFEP
sv p F.5.3
sv+ p LPFO.2.2.7, LPFO.2.2.22
no+ p RP.1.5.1
fi p YM.1-2.T8
nl p KD34
nl+ t JK.P.OJW.4.2
de - KMK
de+ t GR.3.2.6.2
de-nw+ t BG.3.4.1
de-sn+ t SBP.2.1.3.3
en p NHES.1.2.3
en+ t P-PMP 6
en-tx t PK4.IX.C.1
es t F2.HC.8.GP2.1
fr+ p C1.6.2.M5.11

P:bonfire-distance | The child follows the rope round a bonfire, finds what has ended up inside it and draws itself outside the rope with an adult.
* SAFEP
sv p F.5.3
sv+ p LPFO.2.2.7, LPFO.1.7.2
no+ t RP.9.7.3
fi p YM.1-2.T8
nl p KD34
nl+ t JK.P.OJW.4.2
de - KMK
de+ t GR.3.2.6.2
de-nw+ t BG.3.4.1
de-sn p SU.1-2.2.5.1
de-sn+ t SBP.2.1.3.3
en p NHES.1.2.3
en+ t P-PMP 6
en-tx t PK4.IX.C.1
es t F2.HC.8.GP2.1
fr+ p C1.6.2.M5.11, C1.2.2.M4.2

P:safe-at-the-water | The child tells who is ready for the jetty, the boat and the ice: an adult within reach, a life jacket, never alone.
* SAFEP
sv p F.5.3
sv+ p LPFO.2.2.7
no+ t RP.9.7.3
fi p YM.1-2.T8
nl p KD34
nl+ t JK.P.OJW.4.2
de - KMK
de+ t GR.3.2.6.2
de-nw+ t BG.3.4.1
de-sn p SU.1-2.2.5.1
de-sn+ t SBP.2.1.3.3
en p NHES.1.2.3
en+ t P-PMP 6
en-tx t PK4.IX.C.1; p HE.K.8.B
es t F2.HC.8.GP2.1
fr+ t C1.2.2.M4.2; p C1.6.2.M5.11

P:movement-course | The child plans an obstacle course: it chooses three to five ways to move, puts them in an order of its own and moves through it.
* EARLY
sv p F.5.1, F.5.2
sv+ t LPFO.1.8.2; p LPFO.2.2.7
no+ t RP.9.2.3; p RP.9.2.1
de - KMK
de+ t GR.3.2.6.3
de-nw+ t BG.7.3.4, BG.2.5.1
de-sn+ t SBP.2.1.3.2
en+ p P-PMP 1
en-tx t PK4.IX.A.2
es p F2.HC.2.GP3.1
fr+ t C1.2.2.M3.1; p C1.2.2.M5.1
pt p EI03CG02

P:song-in-pictures | The child puts the pictures of a singing game in order: the bear sleeps, the children tiptoe, the bear wakes up, the bear chases.
* EARLY
sv p F.1.2
sv+ t LPFO.2.2.10; p LPFO.2.2.9, LPFO.1.7.2
no+ p RP.9.1.6
nl+ t JK.P.REK.10.2; p JK.P.TAAL.3.5
de+ t GR.3.2.1.2
de-sn+ t SBP.2.3.3.3
en p RL.K.2
en+ p P-LIT 4
en-tx p PK4.III.D.1
es p F2.LEN.2.GP2.2
fr+ t C1.5.1.M3.7, C1.5.1.M4.6
it p ITA.3.3
pt p EI03EF04

P:our-flag | The child colours the flag of Sweden and the Sami flag after a model and draws a flag that matters to itself.
* SYM
sv+ p LPFO.1.7.2, LPFO.2.2.13, LPFO.1.2.1
no+ p RP.9.7.6
de - KMK
en-tx - SYMOWN
es - SYMOWN
fr - SYMOWN
`;
REASON.SAFEP = 'no goal of the documents registered here for this age names safety outdoors';

const REGS = ['sv', 'no', 'da', 'fi', 'nl', 'de', 'de-by', 'de-nw', 'de-sn', 'en', 'en-tx', 'es', 'fr', 'it', 'pt'];
const OWN = {
  'sv+': 'sv/crosswalk-preschool-authored.json', 'no+': 'no/crosswalk-preschool-authored.json', 'nl+': 'nl/crosswalk-preschool-authored.json',
  'de+': 'de/crosswalk-preschool-authored.json', 'de-nw+': 'de-nw/crosswalk-preschool-authored.json', 'de-sn+': 'de-sn/crosswalk-preschool-authored.json',
  'en+': 'en/crosswalk-preschool-authored.json', 'fr+': 'fr/crosswalk-preschool-authored.json', ps: 'fr/crosswalk-ps-authored.json',
};
// five Dutch points that stand in the table before nl-lit-1 has put them into the teaching graph: their rows are written once they are there
const LATER = new Set(['1:ch-words', '1:final-d-words', '1:final-b-words', '1:auw-ouw-words', '1:be-ge-ver-je-ig-lijk']);
const KNOWN = new Set(require('../../../frontend/content/teaching-graph/points.json').points.map((p) => p.id));
const WHY = {}, SCHOOL = {}, EXTRA = { 'en/crosswalk-overrides.json': '' };
for (const reg of REGS) if (reg !== 'en') SCHOOL[reg] = '';
for (const f of Object.values(OWN)) EXTRA[f] = '';
for (const block of TABLE.trim().split(/\r?\n\s*\r?\n/)) {
  const [head, ...lines] = block.trim().split(/\r?\n/);
  const [id, why] = head.split(' | ');
  if (LATER.has(id) && !KNOWN.has(id)) continue;
  if (WHY[id]) throw new Error(id + ' stands twice in the table');
  WHY[id] = why;
  const by = {};
  for (const l of lines) {
    const m = /^(\S+) (.+)$/.exec(l.trim());
    if (m[1] !== '*' && !REGS.includes(m[1]) && !OWN[m[1]]) throw new Error(id + ': unknown registry ' + m[1]);
    if (by[m[1]]) throw new Error(id + ': ' + m[1] + ' stands twice');
    by[m[1]] = m[2];
  }
  for (const reg of REGS) {
    const own = by[reg + '+'] || (reg === 'fr' && by.ps);
    const line = id + ': ' + (by[reg] || (own ? '- OWNFILE' : '- ' + by['*'])) + '\n';
    if (reg === 'en') EXTRA['en/crosswalk-overrides.json'] += line; else SCHOOL[reg] += line;
  }
  for (const [key, f] of Object.entries(OWN)) if (by[key]) EXTRA[f] += id + ': ' + by[key] + '\n';
}

const NEW_3 = round({ REVIEW, WHY, REASON, SCHOOL, EXTRA });
module.exports = NEW_3;
if (require.main === module) NEW_3.main();
