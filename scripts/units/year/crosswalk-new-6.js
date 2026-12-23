#!/usr/bin/env node
/**
 * Daily Teaching System, 2026-12-23, batch crosswalk-new-6: the curriculum rows of the 52 teaching points of the page
 * batches no-lit-3, nl-world-1, nl-world-2, no-world-1 and no-world-2, in the 14 country registries and in the English
 * overrides.
 *
 *   node scripts/daily/shared-put.js --batch=crosswalk-new-6 --exec -- node scripts/units/year/crosswalk-new-6.js [--check]
 *   node scripts/units/year/crosswalk-new-6.js --report=<file.md>      the table for the reader, with the goal texts
 *
 * The table: point -> { d: what the child does, x: what a registry without a row does not ask for, <registry>: rows }.
 * A row is a goal id; `~` behind it = prepares, `^` = extends, nothing = teaches. A value that starts with `-` is a reason
 * of its own (`-R` = the reason for religion). by nw sn tx = de-by de-nw de-sn en-tx; a. / b. = HSU1/2. / HSU3/4.
 * A registry that is not named gets a reason made from x.
 *
 * Idempotent: an entry is written when it is missing or this batch's own (its `review` mark or, in the files without that
 * mark, this batch's sentence); anyone else's entry stops the run and nothing is written. Every id must exist, `teaches`
 * only inside the grade band of the point. When a point gets another name: put it in RENAME and run again.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const CONTENT = path.join(__dirname, '..', '..', '..', 'frontend', 'content');
const REVIEW = 'crosswalk-new-6, 2026-12-23';
/** old name -> new name of a point (its rows move, the old entries of this batch are taken out) */
const RENAME = {};

const NYNORSK = 'the two written forms of Norwegian';
const T = {
  // ---- Norwegian language, class 3 (no-lit-3) ----
  '3:noun-four-forms': { d: 'The child writes the four forms of Norwegian nouns, finds nouns in a text and names their form.', x: 'the four forms of the Norwegian noun, a point of Norwegian grammar', no: 'KM14159' },
  '3:past-tense-endings': { d: 'The child chooses and writes the four past endings of Norwegian verbs, sorts verbs by ending, moves a text to yesterday and explains the ending.', x: 'the past endings -et, -te, -de and -dde, a point of Norwegian grammar', no: 'KM14159' },
  '3:verb-table': { d: 'The child fills in Norwegian verb tables with four forms, uses the right form in sentences and corrects wrong ones.', x: 'the table of the four forms of a Norwegian verb, a point of Norwegian grammar', no: 'KM14159' },
  '3:e-or-ae': { d: 'The child chooses the letter e or æ for the same sound, fills sentences and corrects five words in a note.', x: 'the choice between e and æ, a point of Norwegian spelling', no: 'KM14146^' },
  '3:double-consonant-before-ending': { d: 'The child writes verbs whose double consonant becomes single before an ending, corrects six words and writes a small story with such words.', x: 'the double consonant that becomes single before -te or -t, a point of Norwegian spelling', no: 'KM14159~ KM14146^' },
  '3:da-or-naar': { d: 'The child chooses and writes da or når, explains the choice, corrects sentences and tells of an own experience.', x: 'the choice between da and når, a point of Norwegian word use', no: 'KM14162~ KM14159~' },
  '3:comma-before-men': { d: 'The child puts the comma before the word for but, joins sentences with it and puts missing commas in a text, also in lists.', x: 'the comma between two sentences joined by but',
    no: 'KM14157', nl: 'K6.B', de: 'D.2.2.5', nw: 'D.2.3.k1', sn: 'DE.3.2.2.2 DE.3.2.12.5', tx: 'ELAR.3.11.D.x', es: 'F4.LEN.2.G3.4 F4.LEN.8.G3.4~', it: 'ITA.3.16~', pt: 'EF35LP07~', sv: 'SV.1-3.1.6', en: 'L.4.2.c~ L.1.2.c^' },
  '3:wordplay': { d: 'The child says tongue twisters, solves riddles, explains a pun, writes words with the same first sound and makes a riddle and a tongue twister of its own.', x: 'tongue twisters, riddles and puns',
    no: 'KM14162 KM14148^', nl: 'K3.B K6.A~', de: 'D.5.4.6', by: 'D3/4.4.1.1 D3/4.2.4.7~', nw: 'D.4.2.g5', sn: 'DE.3.5.7.4 DE.3.4.1.1~', tx: 'ELAR.3.3.D~ ELAR.3.9.B~', es: 'F4.LEN.19.G3.5 F4.LEN.19.G3.2 F4.LEN.19.G3.3~', fi: 'AI.3-6.T13~', fr: 'F.CE2.37~', it: 'ITA.5.23~', pt: 'EF35LP27~ EF12LP07^', sv: 'SV.1-3.3.1~', en: 'L.3.4~ RL.2.4^' },
  '3:song-lyrics': { d: 'The child sings and reads the words of a folk song, finds rhyme, refrain and old words, writes new verses and invents a movement to it.', x: 'the words of a song read as a poem',
    no: 'KM14153 KM14158', nl: 'K9.B K3.B', da: 'DAN.4.K3~', de: 'D.5.5.2', by: 'D3/4.2.4.7 D3/4.2.4.8~', nw: 'D.3.4.g1 D.4.2.g5', sn: 'DE.3.4.3.3~ DE.1-2.4.6.5^', tx: 'ELAR.3.9.B~ ELAR.3.12.A~', es: 'F4.LEN.19.G3.1 F4.LEN.19.G3.3', fi: 'AI.3-6.S4~', fr: 'F.CE2.8~', it: 'ITA.3.11 ITA.5.23~', pt: 'EF35LP23 EF12LP05^', sv: 'SV.1-3.3.1', en: 'RL.3.5~ RL.2.4^' },
  '3:bokmaal-nynorsk-words': { d: 'The child matches words in the two written forms of Norwegian, says how alike they are, uses the rule hv becomes kv and writes a sentence in nynorsk.', x: NYNORSK, no: 'KM14161 KM14165~' },
  '3:bokmaal-nynorsk-sentences': { d: 'The child finds and counts the words that differ between a sentence in bokmål and in nynorsk and rewrites sentences both ways with a word list.', x: NYNORSK, no: 'KM14161' },
  '3:read-nynorsk': { d: 'The child reads a story in nynorsk, answers questions about it and retells it.', x: 'a text in nynorsk', no: 'KM14153 KM14164 KM14161~' },
  '3:nordic-neighbours': { d: 'The child compares words in Norwegian, Swedish and Danish, finds false friends, puts sentences into Norwegian and explains why the three peoples understand each other.', x: 'the comparison of Norwegian, Swedish and Danish',
    no: 'KM14168', nl: 'K7.B~', de: 'D.5.3.2', by: 'D3/4.4.2.2~', nw: 'D.4.3.k1', sn: 'DE.3.5.3.2', fi: 'AI.3-6.S4~', sv: 'SV.4-6.4.4~' },

  // ---- the Dutch world, class 1 (nl-world-1) ----
  '1:schijf-van-vijf': { d: 'The child sorts foods into the five parts of the Dutch food wheel, fills a lunch box from the parts and finds what does not belong in it.', x: 'the parts of the Dutch food wheel',
    nl: 'KD34', no: 'KM13623~', da: 'SSF.3.K1~', by: 'a.2.1.4 a.2.1.i3~', nw: 'SU.2.1.s1~', sn: 'SU.1-2.2.1.2', tx: 'HE.1.6.C', es: 'F3.HC.14.G1.2~', fi: 'YM.1-2.S5 YM.1-2.T15', fr: 'QM.2.C16~ ST.CP.S1~', it: 'SCI.5.10~', pt: 'EF05CI08~', sv: 'NO.1-3.2.3', en: 'NHES.7.2.1~' },
  '1:from-bulb-to-tulip': { d: 'The child puts the year of a tulip bulb in order and names bulb, roots, stem, leaf and flower.', x: 'the year and the parts of a bulb plant',
    nl: 'KD40 KD41', no: 'KM13811~', da: 'NT.2.K3 NT.2.K2~', by: 'a.3.1.i2~ a.3.1.5~', nw: 'SU.3.1.s2', sn: 'SU.1-2.3.3.2', tx: 'SCI.2.13.A~ SCI.K.13.A^', es: 'F3.SPC.3.G1.2~', fi: 'YM.1-2.T7', fr: 'QM.2.C3 QM.2.C2 ST.CE2.V2~', it: 'SCI.3.5~', pt: 'EF02CI06~', sv: 'NO.1-3.1.1', en: '3-LS1-1~' },
  '1:sint-maarten-sinterklaas-kerst': { d: 'The child tells what belongs to Sint-Maarten, Sinterklaas and Christmas, puts the three feasts in the order of the year and tells about one.', x: 'the autumn and winter feasts of the Netherlands',
    nl: 'KD56 KD38~ KD51~', no: 'KM14587~', by: 'a.4.1.3', nw: 'SU.1.3.k1~ SU.6.1.s1~', sn: 'SU.3.1.1.1~', tx: 'SS.1.1.B~ SS.1.14.A~', pt: 'EF01HI08~', sv: 'SO.1-3.3.7~', en: 'D2.Geo.6.K-2~' },
  '1:koningsdag': { d: 'The child colours the Dutch flag, says what belongs to the King’s birthday on 27 April and puts a morning at the free market in order.', x: 'the King’s birthday of the Netherlands',
    nl: 'KD56 KD36~', by: 'a.4.1.3~', nw: 'SU.1.3.k1~', sn: 'SU.3.1.1.1~', tx: 'SS.1.1.B~', en: 'D2.Geo.6.K-2~' },
  '1:nederland-on-the-map': { d: 'The child colours sea and land on a map of the Netherlands, puts a dot where it lives and finds the neighbours, the North Sea, Amsterdam and the islands.', x: 'a first map of the Netherlands',
    nl: 'KD50 KD47~', no: 'KM14718~', by: 'b.5.1.2~', nw: 'SU.4.1.k1~', tx: 'SS.1.4.B~ SS.2.4.A~', es: 'F3.ENS.1.G2.2~', fi: 'YM.1-2.T13~', sv: 'SO.1-3.4.2 SO.1-3.3.3~', en: 'D2.Geo.2.K-2' },

  // ---- the Dutch world, class 2 (nl-world-2) ----
  '2:windmill-at-work': { d: 'The child names the parts of a windmill, puts the way of the force from the sails to the stones in order, says which mill does what and why the cap is turned.', x: 'the working of a windmill',
    nl: 'KD44 KD42~ KD48~', no: 'KM13820~', da: 'NT.2.K3~', by: 'b.6.1.1~', nw: 'SU.5.2.k1~ SU.3.3.k3~', sn: 'SU.1-2.4.2.4~', tx: 'SCI.2.5.D SS.2.13.B~', fi: 'YM.1-2.T9~ YM.3-6.T7~', fr: 'ST.CE1.O1 QM.3.C1~', it: 'SCI.3.1~', sv: 'TK.1-3.2.1 TK.1-3.1.1~' },
  '2:build-a-dike': { d: 'The child names the layers of a dike, builds and tests three small dikes of sand, clay and both, writes what it thought and saw and explains why the Netherlands has dikes.', x: 'the building and testing of a dike',
    nl: 'KD48 KD42 KD45~', no: 'KM13809~ KM13807~', da: 'NT.2.K1 NT.2.K2~', by: 'a.3.2.1~ a.6.2.1~', nw: 'SU.3.2.s2 SU.5.1.s2~', sn: 'SU.3.6.1.1~', tx: 'SCI.2.2.D SCI.2.1.B~ SS.2.5.A~', fi: 'YM.1-2.S4 YM.1-2.T6', fr: 'QM.1.C3', it: 'GEO.3.6~', pt: 'EF02CI02~', sv: 'NO.1-3.5.1 TK.1-3.2.3~', en: '2-PS1-2 K-2-ETS1-3 2-ESS2-1~' },
  '2:cycling-first-rules': { d: 'The child reads signs for cyclists, names what makes a bicycle safe, puts the steps of turning left in order and checks a real bicycle.', x: 'the first rules for riding a bicycle in traffic',
    nl: 'KD35', no: '-traffic belongs to physical education in the Norwegian plan, a subject this registry does not hold', da: 'FAE.3.K1', by: 'a.5.3.3 b.5.3.4~', nw: 'SU.4.3.s2 SU.4.3.k3~', sn: 'SU.3.5.4.1~ SU.3.5.4.2~', tx: 'HE.2.9 HE.1.9.B^', es: 'F3.HC.14.G2.3~', fi: 'YM.1-2.S2 YM.1-2.T8', fr: 'EMC.CE1.2.2~', pt: 'EF02GE03~', sv: 'SO.1-3.1.5', en: 'NHES.1.2.3' },
  '2:safe-near-water': { d: 'The child tells safe from unsafe near water, reads the flags on the beach, puts the steps of helping (call, reach out, 112) in order and writes rules for a day at the water.', x: 'safety near water',
    nl: 'KD35 KD34~', no: '-swimming and safety near water belong to physical education in the Norwegian plan, a subject this registry does not hold', da: 'FAE.3.K2~', by: 'b.2.1.5~', sn: 'SU.1-2.2.5.1 SU.1-2.2.4~', tx: 'HE.2.9 HE.1.9.A^', es: 'F3.HC.14.G2.3 F3.ENS.14.G2.1~', fi: 'YM.1-2.S2 YM.1-2.T8', fr: 'EMC.CE1.2.2', sv: 'IDH.1-3.3.3~', en: 'NHES.1.2.3 NHES.3.2.2' },
  '2:living-around-1900': { d: 'The child finds the things in a Dutch room of about 1900, pairs then with now, reads about two children of that time, compares and writes what it would miss.', x: 'a home of about 1900',
    nl: 'KD51~ KD52~ KD56~', no: 'KM14669~', da: 'HIS.4.K1', by: 'a.4.2.3 a.4.2.i2~', nw: 'SU.6.2.s1', sn: 'SU.3.1.2~ SU.1-2.5.1.5~', tx: 'SS.2.13.B', es: 'F3.ENS.17.G2.1~ F3.ENS.16.G2.2~', fr: 'HG.CE1.H1.1~ HG.CE1.H3.2~', it: 'STO.3.8', pt: 'EF03HI08~', sv: 'SO.1-3.1.2 TK.1-3.1.1 SO.1-3.2.2~', en: 'D2.His.2.K-2' },
  '2:dutch-landscapes': { d: 'The child names six landscapes of the Netherlands, matches descriptions, reads the landscapes on a map and describes one.', x: 'the landscapes of the Netherlands',
    nl: 'KD50 KD47~ KD48~', no: 'KM14672~', da: 'NT.4.K2~', by: 'b.5.1.2~', nw: 'SU.4.1.k1~', sn: 'SU.3.5.3.1~', tx: 'SS.2.4.A~', es: 'F4.ENS.6.G3.1~ F3.SPC.3.G2.1~', fi: 'YM.1-2.T7~ YM.3-6.S3~', fr: 'HG.CE1.G2.9 HG.CE1.G2.6~', it: 'GEO.5.6~', pt: 'EF03GE06~', sv: 'SO.1-3.4.2 SO.1-3.3.2~', en: 'D2.Geo.2.K-2 D2.Geo.3.K-2' },
  '2:dutch-holidays': { d: 'The child matches pictures to Dutch feast days and days of remembrance, puts them in the order of the year, tells feast from remembrance and says why the day exists.', x: 'the feast days and days of remembrance of the Netherlands',
    nl: 'KD56 KD36~ KD38~ KD51~', no: 'KM14587~', by: 'a.4.1.3 a.4.1.i3~', nw: 'SU.6.1.s1~ SU.1.3.k1~', sn: 'SU.3.1.1.1~', tx: 'SS.2.12.A SS.2.12.B~', sv: 'SO.1-3.3.7~', en: 'D2.Geo.6.K-2~' },
  '2:remembrance-and-liberation': { d: 'The child hears or reads a short text about the war, tells 4 May from 5 May, says why people are silent, puts the evening in order and writes what freedom is to it.', x: 'the Dutch days of remembrance and liberation',
    nl: 'KD53 KD52~ KD36~', da: 'HIS.4.K3~', by: 'b.4.3.2~', nw: 'SU.6.1.k2~', tx: 'SS.2.1.A~ SS.2.12.A~', it: 'STO.3.6~', sv: 'SO.1-3.1.2~' },
  '2:from-milk-to-cheese': { d: 'The child puts the way from milk to cheese in order, uses the words for whey, rennet and curd, reads how long a cheese ripens and explains the steps.', x: 'the making of cheese',
    nl: 'KD44~ KD47~ KD56~', no: 'KM13617', da: 'NT.2.K3~', by: 'a.3.1.7~ b.3.1.7~', nw: 'SU.5.3.k1~', sn: 'SU.1-2.3.5.6', tx: 'SS.2.7.C', es: 'F3.SPC.2.G2.4~', fi: 'YM.1-2.S5', fr: 'QM.2.C16~', it: 'SCI.3.4~', pt: 'EF03GE05~ EF04GE08~', sv: 'SO.1-3.3.1~', en: 'D2.Eco.3.K-2~' },

  // ---- the Norwegian world, class 1 (no-world-1) ----
  '1:i-wonder-i-find-out': { d: 'The child writes a question about a thing from nature, tries it out or asks someone, draws what it did and tells what it found out.', x: 'the way from an own question to a small try-out and a finding',
    no: 'KM13806 KM13807 KM13816~', nl: 'KD42 KD40~', da: 'NT.2.K1 NT.2.K4', by: 'a.3.2.1~', nw: 'SU.3.2.s2~', sn: 'SU.1-2.4.2.2~', tx: 'SCI.1.1.A SCI.1.1.F SCI.1.3.B~', es: 'F3.SPC.3.G1.2~', fi: 'YM.1-2.T5 YM.1-2.T6', it: 'SCI.3.1~', sv: 'NO.1-3.5.1', en: '2-PS1-1~' },
  '1:taste-tests': { d: 'The child tastes samples, names the taste, says what it likes and compares with a friend.', x: 'tasting and naming sweet, salt, sour and bitter',
    no: 'KM13622 KM13813~', nl: 'KD41~ KD42~', da: 'NT.2.K1 NT.2.K3~', by: 'a.2.1.2~', nw: 'SU.2.2.s3', sn: 'SU.3.2.1.1~', tx: 'SCI.1.1.E', es: 'F3.SPC.1.G2.1~', fi: 'YM.1-2.T6', it: 'SCI.3.10~', pt: 'EF01CI02~', sv: 'NO.1-3.2.2', en: '4-LS1-2~' },
  '1:school-meal': { d: 'The child says what makes the school meal good for everyone and writes a rule for the meal.', x: 'the meal at school',
    no: 'KM13620 KM13619~ KM13624~', nl: 'KD37~ KD34~', da: 'SSF.3.K1~', by: 'a.1.1.3', nw: 'SU.1.1.s2', sn: 'SU.1-2.1.1.3~', tx: 'SS.1.10.A~', es: 'F3.ENS.12.G1.1', fi: 'YM.1-2.S5~', fr: 'EMC.CP.2.1~', pt: 'EF01GE04', sv: 'SO.1-3.1.4', en: 'D2.Civ.3.K-2~' },
  '1:clean-kitchen': { d: 'The child puts the steps before cooking in order, tells clean from not clean and writes two things to do before cooking.', x: 'hygiene in the kitchen',
    no: 'KM13616', nl: 'KD34', da: 'SSF.3.K1~', by: 'a.2.1.3~', nw: 'SU.2.1.s1~', sn: 'SU.1-2.2.1.1~', tx: 'HE.1.2.B~ HE.1.2.C~', es: 'F3.HC.14.G1.1~', fi: 'YM.1-2.S5', fr: 'ST.CP.S5~ QM.2.C15~', it: 'SCI.5.10~', pt: 'EF01CI03~', sv: 'NO.1-3.2.3~', en: 'NHES.1.2.3' },
  '1:my-invention': { d: 'The child matches a problem to a thing that helps, draws and names an invention of its own, tells what it does and makes it better.', x: 'an invention of the child’s own',
    no: 'KM13808 KM13821~', nl: 'KD45~', by: 'a.6.1.2~', nw: 'SU.5.1.s2~', tx: 'SCI.1.1.B~ SCI.1.1.G~', es: 'F3.SPC.5.G1.3~', fi: 'YM.1-2.T9~ YM.1-2.S4~', fr: 'ST.CP.O2~', it: 'TEC.5.9~', pt: 'EF02CI02~', sv: 'TK.1-3.3.4 TK.1-3.3.1~', en: 'K-2-ETS1-2 K-2-ETS1-1~' },
  '1:why-17-may': { d: 'The child hears about 1814 and the constitution, says what is true about 17 May and puts the day in order.', x: 'the national day of Norway and its reason',
    no: 'KM14677~', by: 'a.4.1.3~', nw: 'SU.1.3.k1~', sn: 'SU.3.1.1.1~', tx: 'SS.1.1.B~', sv: 'SO.1-3.3.9~', en: 'D2.Geo.6.K-2~' },
  '1:symbols-of-norway': { d: 'The child finds and colours the flag of Norway, names the crown, the coat of arms and the parliament and hears that the people elect the parliament.', x: 'the symbols of the Norwegian state',
    no: 'KM14677~ KM14678~', sv: 'SO.1-3.3.9~', en: 'D2.Civ.5.K-2~' },
  '1:what-is-right': { d: 'The child chooses what to do in small everyday dilemmas, draws an ending and gives a reason with because.', x: 'a talk about what is right to do',
    no: 'KM14591 KM14592~ KM14722~', nl: 'KD37', da: 'DAN.2.K4~', de: 'D.1.3.1~', by: 'a.1.1.2~', nw: 'SU.1.1.s1~', tx: 'SS.1.12.A~', es: 'F3.ENS.14.G1.2~', fi: 'YM.1-2.T14', fr: 'EMC.CE1.2.3~', sv: 'SO.1-3.1.3', en: 'D2.Civ.7.K-2~' },
  '1:how-the-world-began': { d: 'The child hears four answers to how the world began (science, Jews and Christians, Muslims, Hindus), matches them to pictures and draws or asks something of its own.', x: 'the answers of religions and of science to how the world began',
    no: 'KM14598 KM14597~ KM14590~', nl: 'KD38', da: '-R', by: '-R', nw: '-R', sn: '-R', fi: '-R', it: '-R', pt: '-R', sv: 'SO.1-3.3.7~' },
  '1:noah-story': { d: 'The child puts the story of Noah in order, says what the rainbow promises and writes a promise.', x: 'the story of Noah',
    no: 'KM14597 KM14598~', nl: 'KD38 KD56~', da: '-R', by: '-R', nw: '-R', sn: '-R', tx: 'SS.1.16.D~', fi: '-R', it: '-R', pt: '-R', sv: 'SO.1-3.3.7' },
  '1:lost-sheep': { d: 'The child puts the parable of the lost sheep in order, answers questions about it and tells of something it lost itself.', x: 'the parable of the lost sheep',
    no: 'KM14597', nl: 'KD38 KD56~', da: '-R', by: '-R', nw: '-R', sn: '-R', tx: 'SS.1.16.D~', fi: '-R', it: '-R', pt: '-R', sv: 'SO.1-3.3.7' },
  '1:the-crying-camel': { d: 'The child puts the story of Muhammad and the camel in order, says what is true in it and how it is good to an animal itself.', x: 'the story of Muhammad and the crying camel',
    no: 'KM14598 KM14591~ KM13826~', nl: 'KD38', da: '-R', by: '-R', nw: '-R', sn: '-R', tx: 'SS.1.16.D~', fi: '-R', it: '-R', pt: '-R', sv: 'SO.1-3.3.7' },
  '1:siddhartha-and-the-swan': { d: 'The child puts the story of Siddhartha and the swan in order and says who should get the swan and why.', x: 'a story of the Buddha',
    no: 'KM14598 KM14591~', nl: 'KD38', da: '-R', by: '-R', nw: '-R', sn: '-R', tx: 'SS.1.16.D~', fi: '-R', it: '-R', pt: '-R', sv: '-the Swedish goal for classes 1 to 3 names stories of Christianity, Islam and Judaism; Buddhism comes in class 4 to 6, whose plan for religion is not registered here' },

  // ---- the Norwegian world, class 2 (no-world-2) ----
  '2:common-illnesses': { d: 'The child tells a cold, a stomach bug and chicken pox apart, says what helps and what the class can do so that an illness does not spread.', x: 'common illnesses and how they spread',
    no: 'KM13814', nl: 'KD34', da: 'SSF.3.K1~', by: 'a.2.1.i2~', nw: 'SU.2.1.s2~', sn: 'SU.1-2.2.1.1~', tx: 'HE.2.2.B HE.2.2.D~ HE.2.2.E~', es: 'F3.HC.14.G2.1~', fi: 'YM.1-2.T15', fr: 'ST.CE1.S6~', it: 'SCI.5.10~', pt: 'EF04CI08~', sv: 'NO.1-3.2.3', en: 'NHES.1.2.3' },
  '2:vegetable-soup': { d: 'The child reads a recipe, puts the steps in order, names the tools, doubles the amounts and lays the table; the class cooks the soup in groups.', x: 'the cooking of a simple meal',
    no: 'KM13621 KM13619 KM13616~', nl: 'KD34~', by: 'a.6.1.1~', nw: 'SU.5.2.s1~', sn: 'SU.1-2.2.2~', fi: 'YM.1-2.S5~', it: 'TEC.5.13~', pt: 'EF12LP04 EF03LP11~', sv: 'SV.1-3.3.4~', en: 'RI.2.3~' },
  '2:primstav': { d: 'The child tells the summer side from the winter side of the old Norwegian calendar stick, matches signs to dates and draws a sign for its own birthday.', x: 'the old Norwegian calendar stick',
    no: 'KM13811 KM14669~ KM13238~', nl: 'KD51~', by: 'a.4.1.i2~', nw: 'SU.6.1.s1~', sn: 'SU.1-2.5.1.5~', tx: 'SS.2.15.B~', es: 'F3.ENS.4.G2.1~', fr: 'HG.CP.H2.2^', it: 'STO.3.5~', pt: 'EF02HI07~', sv: 'SO.1-3.4.4~', en: 'D2.His.10.K-2~' },
  '2:weather-signs': { d: 'The child reads what an old weather sign says, counts how often it was right and keeps a weather table with temperature for five days.', x: 'the testing of old weather signs',
    no: 'KM13812 KM13807~ KM13806~', nl: 'KD43', da: 'NT.2.K1 NT.2.K4~', by: 'a.3.3.3', sn: 'SU.1-2.4.3.2 SU.1-2.4.3.3~', tx: 'SCI.2.1.F SCI.2.10.B~', es: 'F3.SPC.8.G2.1~', fi: 'YM.1-2.T6', fr: 'ST.CP.M3^ HG.CP.H1.1^', it: 'SCI.3.8', pt: 'EF01GE10^', sv: 'NO.1-3.5.1', en: 'K-ESS2-1^' },
  '2:rocky-shore': { d: 'The child names species of the rocky shore, says what they do when the tide is out and what the starfish eats and writes a question of its own.', x: 'the animals of the rocky shore',
    no: 'KM13810 KM13806~ KM13819~', nl: 'KD40', da: 'NT.2.K3 NT.2.K1~', by: 'a.3.1.3~ b.3.1.2~', nw: 'SU.3.1.s1 SU.3.1.s3', sn: 'SU.4.3.3.2~', tx: 'SCI.2.13.B~ SCI.2.12.B~', es: 'F3.SPC.3.G2.2~', fi: 'YM.1-2.T7 YM.1-2.S3~', fr: 'QM.2.C7 QM.2.C8~', it: 'SCI.3.11~', pt: 'EF02CI04', sv: 'NO.1-3.1.1 NO.1-3.1.2 NO.1-3.1.3~', en: '2-LS4-1~' },
  '2:when-a-right-is-broken': { d: 'The child says which right of the child is broken in a scene, who can help and the number of the help line and writes two adults it can tell.', x: 'what a child can do when a right is broken',
    no: 'KM14724 KM14670~ KM14676~', nl: 'KD35~ KD36~', by: 'b.1.1.6~', nw: 'SU.1.1.k4~', tx: 'HE.2.13.C~ HE.2.11.D~', es: 'F3.HC.16.G2.2 F3.ENS.6.G2.1~', fi: 'YM.1-2.S2~', fr: 'EV.CE1.2.5 EV.CE2.2.4~', sv: 'SO.1-3.3.8 SO.1-3.2.4~', en: 'NHES.3.2.2' },
  '2:home-in-the-1960s': { d: 'The child finds the things of a living room of 1965, pairs then with now, reads about a girl of that time and writes what was so before and is so now.', x: 'a home of the 1960s',
    no: 'KM14720 KM14718~', nl: 'KD51~ KD52~', da: 'HIS.4.K1', by: 'a.4.2.3 a.4.2.i2~', nw: 'SU.6.2.s1', sn: 'SU.3.1.2~ SU.1-2.5.1.5~', tx: 'SS.2.13.A', es: 'F3.ENS.17.G2.1~ F3.ENS.16.G2.2~', fr: 'HG.CE1.H1.1~ HG.CE1.H3.2~', it: 'STO.3.8 STO.3.1~', pt: 'EF03HI08~', sv: 'SO.1-3.1.2 TK.1-3.1.1', en: 'D2.His.2.K-2' },
  '2:goods-on-a-journey': { d: 'The child puts the way of a banana, a T-shirt and a salmon in order, says who works along the way and writes a question to one of them.', x: 'the way of goods between countries',
    no: 'KM14729 KM13617~ KM14717~', nl: 'KD47~ KD50~', by: 'a.5.3.1~ b.3.1.9~', nw: 'SU.5.3.s1~', tx: 'SS.2.7.C', fi: 'YM.1-2.S5~', pt: 'EF03GE05~ EF04GE08~', sv: 'SO.1-3.3.1~', en: 'D2.Geo.7.K-2 D2.Eco.15.K-2 D2.Geo.11.K-2~' },
  '2:traces-of-people': { d: 'The child finds traces of people in a picture and outside near the school, sorts what helps and what harms nature, writes them down and says what the class can do.', x: 'the traces of people in nature nearby',
    no: 'KM14723 KM14719~ KM13815~', nl: 'KD39 KD47~', da: 'NT.2.K1 NT.2.K3~', by: 'a.5.2.1 a.5.2.2~', nw: 'SU.4.2.s2 SU.3.1.k2~', sn: 'SU.4.3.4~', tx: 'SS.2.5.B SCI.2.11.B~', es: 'F3.SPC.4.G2.1 F3.SPC.4.G2.2~', fi: 'YM.1-2.S3~ YM.1-2.T3~', fr: 'ST.CP.V4^ ST.CE1.V10~', it: 'GEO.3.7 SCI.3.7~', pt: 'EF02HI11~', sv: 'SO.1-3.3.1 SO.1-3.2.1~', en: 'D2.Geo.5.K-2 K-ESS3-3^' },
  '2:temples-hindu-buddhist': { d: 'The child tells a Hindu temple from a Buddhist one, uses the words for what is in them, reads about them and finds what is alike.', x: 'the temples of Hindus and Buddhists',
    no: 'KM14596 KM14598~ KM14586~ KM14588~', nl: 'KD38', da: '-R', by: 'b.1.1.i5~', nw: 'SU.1.3.k1~', sn: 'SU.3.1.1.1~', tx: 'SS.2.12.A~', fi: '-R', it: '-R', pt: '-R', sv: '-the Swedish goal for classes 1 to 3 names Christianity, Islam and Judaism; Hinduism and Buddhism come in class 4 to 6, whose plan for religion is not registered here' },
  '2:patterns-in-holy-buildings': { d: 'The child traces, completes and continues star and braid patterns, says whether they come from a mosque or a stave church and makes a repeating pattern of its own.', x: 'repeating picture patterns such as those in a mosque and a stave church',
    no: 'KM14588 KM13236 KM13529~', nl: 'K13.A KD56~', da: 'MAT.3.K1~ BIL.3.K1~', de: 'M.3.1.2', by: 'M1/2.2.4.2', nw: 'M.2.2.s2', sn: 'MA.1-2.1.5.1', es: 'F2.SPC.5.GP2.7^', fi: 'MA.1-2.S1~', fr: 'MM.M5.35^ MM.M5.34^', it: 'MAT.5.27~', pt: 'EF02MA11 EF02MA10~', sv: 'MA.1-3.2.3', en: '4.OA.C.5~' },
  '2:diwali-rama-sita': { d: 'The child puts the story of Rama and Sita in order, says who is who, decorates a lamp and tells why Hindus light lamps.', x: 'the story behind the Hindu feast of lights',
    no: 'KM14598 KM14587~', nl: 'KD38', da: '-R', by: 'a.4.1.3~ b.1.1.i5~', nw: 'SU.1.3.k1~', sn: 'SU.3.1.1.1~', tx: 'SS.2.12.A SS.2.15.D~', fi: '-R', it: '-R', pt: '-R', sv: '-the Swedish goal for classes 1 to 3 names feasts and stories of Christianity, Islam and Judaism; Hinduism comes in class 4 to 6, whose plan for religion is not registered here', en: 'D2.Geo.6.K-2~' },
};

const ALL = ['no', 'nl', 'da', 'de', 'de-by', 'de-nw', 'de-sn', 'en-tx', 'es', 'fi', 'fr', 'it', 'pt', 'sv', 'en'];
const SHORT = { 'de-by': 'by', 'de-nw': 'nw', 'de-sn': 'sn', 'en-tx': 'tx' };
const NONE = {
  da: 'no Danish Common Goal registered here (Danish, mathematics, nature and technology, history, health, art, traffic) asks for ',
  de: 'the German standards registered here are for preschool, German and mathematics; none of them asks for ',
  'de-by': 'no expectation of the Bavarian plan for classes 1 to 4 asks for ',
  'de-nw': 'no expectation of the North Rhine-Westphalian plans registered here asks for ',
  'de-sn': 'no goal of the Saxon plans registered here asks for ',
  'en-tx': 'no Texas standard or prekindergarten guideline registered here asks for ',
  es: 'no content of the Mexican programme for these grades asks for ',
  fi: 'no goal of the Finnish syllabuses registered here asks for ',
  fr: 'no goal of the French programmes registered here asks for ',
  it: 'no goal of the Italian Indicazioni registered here asks for ',
  nl: 'no Dutch core goal or preschool goal registered here asks for ',
  no: 'no Norwegian competence goal registered here asks for ',
  pt: 'no skill of the BNCC registered here asks for ',
  sv: 'no content of the Swedish syllabuses registered here asks for ',
  en: 'no standard of the Common Core, the NGSS, the C3 framework, the health standards or Head Start asks for ',
};
const RELIGION = 'religion is a subject of its own and is not among the documents registered here';
const ELSEWHERE = 'its goals stand in a document of this registry (preschool, religion or civic education) that is mapped in a file of its own; no other goal asks for it';
const REL = { '~': 'prepares', '^': 'extends' };
/** the file of a registry that holds the rows of a goal */
function fileOf(reg, id) {
  if (reg === 'en') return 'en/crosswalk-overrides.json';
  if (reg === 'no' && /^KM(1458[6-9]|1459[0-8])$/.test(id)) return 'no/crosswalk-krle-authored.json';
  if (reg === 'fr' && id.startsWith('EMC.')) return 'fr/crosswalk-emc-authored.json';
  if (reg === 'fr' && id.startsWith('EV.')) return 'fr/crosswalk-evar-authored.json';
  return reg + '/crosswalk-authored.json';
}
/** may a page of this grade teach a goal of grade g? */
function inBand(grade, g, id) {
  if (/^K-2-ETS1/.test(id)) return Number(grade) <= 2;
  if (g === grade || (/^[PK]-2$/.test(g) && Number(grade) <= 2)) return true;
  const m = /^(\d)-(\d)$/.exec(g);
  return !!m && Number(grade) >= Number(m[1]) && Number(grade) <= Number(m[2]);
}
const why = (d, rows) => d + (rows.some((r) => r.rel === 'prepares') ? ' A goal marked as prepared comes later or asks for more than this page.' : '') + (rows.some((r) => r.rel === 'extends') ? ' A goal marked as extended is already passed: the page goes further.' : '');

/** the whole batch: [file, point, entry] and the lines of the report */
function build() {
  const problems = []; const entries = []; const lines = [];
  const known = new Set(JSON.parse(fs.readFileSync(path.join(CONTENT, 'teaching-graph', 'extra-points.json'), 'utf8')).points.map((p) => p.tp));
  for (const reg of ALL) {
    const f = JSON.parse(fs.readFileSync(path.join(CONTENT, 'curricula', reg, 'framework.json'), 'utf8'));
    const nodes = new Map((f.nodes || f).map((n) => [n.id, n]));
    for (const [name, e] of Object.entries(T)) {
      const p = RENAME[name] || name;
      if (reg === ALL[0] && !known.has(p)) problems.push(p + ' is not in extra-points.json');
      const v = e[SHORT[reg] || reg];
      const main = fileOf(reg, '');
      if (v === undefined || v[0] === '-') {
        const none = v === undefined ? NONE[reg] + e.x : v === '-R' ? RELIGION : v.slice(1);
        entries.push([main, p, { none, review: REVIEW }]); lines.push([p, reg, '', none, 'none']);
        continue;
      }
      const files = new Map();
      for (const t of v.split(' ')) {
        const id = t.replace(/[~^]$/, '').replace(/^a\./, 'HSU1/2.').replace(/^b\./, 'HSU3/4.'); const rel = REL[t.slice(-1)] || 'teaches'; const n = nodes.get(id);
        if (!n) { problems.push(reg + ' ' + p + ': no goal ' + id); continue; }
        if (/area|strand|domain/.test(String(n.kind || ''))) problems.push(reg + ' ' + p + ': ' + id + ' is a heading (' + n.kind + ')');
        if (rel === 'teaches' && !inBand(p[0], String(n.grade), id)) problems.push(reg + ' ' + p + ': teaches ' + id + ' of grade ' + n.grade);
        const file = fileOf(reg, id);
        if (reg === 'fr' && rel === 'extends' && file !== main) problems.push(reg + ' ' + p + ': ' + id + ': the builder takes only teaches and prepares in ' + file);
        files.set(file, [...(files.get(file) || []), { id, rel }]);
        lines.push([p, reg, id, String(n.text || n.title || '').replace(/\s+/g, ' ').trim(), rel]);
      }
      if (!files.has(main)) entries.push([main, p, { none: ELSEWHERE, review: REVIEW }]);
      for (const [file, rows] of files) entries.push([file, p, file === main ? { rows, why: why(e.d, rows), review: REVIEW } : { rows, why: why(e.d, rows) }]);
    }
  }
  return { problems, entries, lines };
}

function main() {
  const { problems, entries, lines } = build();
  const files = new Map(); let written = 0; let same = 0; let out = 0;
  const open = (file) => { if (!files.has(file)) { const raw = fs.readFileSync(path.join(CONTENT, 'curricula', file), 'utf8'); files.set(file, { raw, j: JSON.parse(raw), n: 0 }); } return files.get(file); };
  const sentences = Object.fromEntries(Object.entries(T).flatMap(([p, e]) => [[p, e.d], [RENAME[p] || p, e.d]]));
  const mine = (p, e) => e.review === REVIEW || (!e.review && typeof e.why === 'string' && !!sentences[p] && e.why.startsWith(sentences[p]));
  const wanted = new Set(entries.map(([file, p]) => file + '|' + p));
  for (const [file, p, entry] of entries) {
    const f = open(file); const old = f.j.points[p];
    if (old && JSON.stringify(old) === JSON.stringify(entry)) { same++; continue; }
    if (old && !mine(p, old)) { problems.push(file + ': ' + p + ' is already there and not of this batch'); continue; }
    f.j.points[p] = entry; f.n++; written++;
  }
  // entries of this batch that the table no longer asks for: a renamed point, a side file that lost its last row
  for (const [from, to] of [...Object.entries(RENAME), ...Object.keys(T).map((p) => [p, p])]) {
    for (const file of ['no/crosswalk-krle-authored.json', 'fr/crosswalk-emc-authored.json', 'fr/crosswalk-evar-authored.json', ...ALL.map((r) => fileOf(r, ''))]) {
      if (from === to && wanted.has(file + '|' + from)) continue;
      const f = open(file); const old = f.j.points[from];
      if (old && mine(from, old)) { delete f.j.points[from]; f.n++; out++; }
    }
  }
  if (problems.length) { console.error(problems.join('\n') + '\n' + problems.length + ' problems, nothing written'); process.exit(1); }
  const report = (process.argv.find((a) => a.startsWith('--report=')) || '').slice(9);
  if (report) {
    const cell = (s) => s.replace(/\|/g, '/');
    fs.writeFileSync(report, '| point | registry | goal id | goal text | rel |\n|---|---|---|---|---|\n' + lines.map((l) => '| ' + l.map(cell).join(' | ') + ' |').join('\n') + '\n');
  } else if (!process.argv.includes('--check')) {
    for (const [file, f] of files) if (f.n) {
      if (f.raw.replace(/\r\n/g, '\n') !== JSON.stringify(JSON.parse(f.raw), null, 1) + '\n') { console.error(file + ': unknown shape, nothing written'); process.exit(1); }
    }
    for (const [file, f] of files) if (f.n) {
      let t = JSON.stringify(f.j, null, 1) + '\n';
      if (f.raw.includes('\r\n')) t = t.replace(/\n/g, '\r\n');
      fs.writeFileSync(path.join(CONTENT, 'curricula', file), t);
    }
  }
  const count = (rel) => lines.filter((l) => l[4] === rel).length;
  console.log(Object.keys(T).length + ' points, ' + ALL.length + ' registries: teaches ' + count('teaches') + ', prepares ' + count('prepares') + ', extends ' + count('extends') + ', none ' + count('none') + '; entries ' + written + ' to write, ' + same + ' the same, ' + out + ' taken out' + (report ? ' (report only)' : process.argv.includes('--check') ? ' (check only)' : ''));
}
if (require.main === module) main();
module.exports = { T, ALL, build };
