#!/usr/bin/env node
/**
 * Daily Teaching System, 2026-12-23, batch crosswalk-new-8: the curriculum rows of the 26 teaching points of the page
 * batches no-world-k (last year of barnehage) and no-world-3 (3. trinn), in the 14 country registries, their preschool files
 * and the English overrides. A clone of crosswalk-new-7.js.
 *
 *   node scripts/daily/shared-put.js --batch=crosswalk-new-8 --exec -- node scripts/units/year/crosswalk-new-8.js [--check]
 *   node scripts/units/year/crosswalk-new-8.js --report=<file.md>      the table for the reader, with the goal texts
 *
 * The table: point -> { d: what the child does, x: what a registry without a row does not ask for, <registry>: rows }.
 * A row is a goal id; `~` behind it = prepares, `^` = extends, nothing = teaches. A value that starts with `-` is a reason
 * of its own. by nw sn tx = de-by de-nw de-sn en-tx; a. b. = HSU1/2. HSU3/4., k. = JK.K., g. = GR.3.2., s. = SBP.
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
const REVIEW = 'crosswalk-new-8, 2026-12-23';
/** old name -> new name of a point (its rows move, the old entries of this batch are taken out) */
const RENAME = {};

/** the registries that hold no plan of religion */
const RELIGION = '-religion is a subject of its own with a plan of its own, and that plan is not among the documents registered here';

const T = {
  // ---- the last year of barnehage (no-world-k) ----
  'K:fish-to-table': { d: 'The child puts the way of a fish from the sea to the plate in order, colours the fish dishes it has tasted and draws a fish dinner of its own.', x: 'the way of a fish from the sea to the plate',
    no: 'RP.9.2.7 KM13617~', nl: 'k.OJW.18.2 k.OJW.16.4 k.OJW.13.3 k.REK.13.4 k.OJW.13.1~', da: 'BH.0.K3~', de: 'g.0.2~', by: 'a.3.1.7~', nw: 'BG.3.6.5~', sn: 's.2.5.3.2~', tx: 'SS.K.13.D SS.2.7.C~', es: 'F2.ENS.2.GP3.1~', fi: 'YM.1-2.S5~', fr: 'C1.5.1.M5.7 ST.CP.S1~', it: 'SCI.3.4~ STO.3.4~', pt: 'EF03GE05~', sv: 'F.4.6~ LPFO.2.2.20~', en: 'D2.Eco.3.K-2~ D2.His.1.K-2~' },
  'K:human-life-cycle': { d: 'The child puts the stages of a human life in order from baby to old age, finds who is as old as itself, says what each age can do and draws itself as a grown-up.', x: 'the ages of a human life',
    no: 'RP.9.4.7', nl: 'k.OJW.18.3 k.OJW.21.2 KD41~', de: 'g.3.1~', by: 'b.2.1.i3~', nw: 'BG.3.5.1~ BG.6.1.2~ SU.6.1.s2~', sn: 's.2.1.3.1 s.2.5.3.1~', tx: 'PK4.VI.B.2 SCI.1.13.B~', es: 'F2.SPC.6.GP3.5~ F2.SPC.3.GP2.4~', fi: 'YM.1-2.S1~', fr: 'C1.6.1.M5.2~ C1.6.1.M5.7~ QM.2.C3~', it: 'STO.3.4~ SCI.3.5~', pt: 'EF03CI05~', sv: 'F.3.3~ NO.1-3.1.1~ LPFO.2.2.22~', en: '3-LS1-1~ P-SCI 3~' },
  'K:national-minorities': { d: 'The child listens and finds the pictures that belong to the five national minorities of Norway, solves riddles about them and draws something its own family keeps.', x: 'the national minorities of Norway',
    no: 'RP.9.7.7 RP.9.6.7~ KM14728~', nl: 'k.OJW.9.1~ k.OJW.9.3~', da: '-the page is about the national minorities of Norway, and no goal of the documents registered here names national minorities', de: 'g.2.4~', nw: 'BG.4.4.1~ BG.6.3.3~', sn: '-the goal of this curriculum on a minority names the one of its own region, not those of Norway', tx: 'SS.K.10~', es: 'F2.ENS.3.GP3.2~', pt: 'EI03EO06~', sv: 'LPFO.2.2.13 LPFO.1.2.1~', en: 'D2.Geo.6.K-2~' },
  'K:emergency-numbers': { d: 'The child matches the fire brigade, the police and the ambulance to their numbers, tells which situations need a call and practises what to say.', x: 'the three emergency numbers and what to say when calling',
    no: 'RP.9.7.9~ RP.1.5.1~ KM14678~', nl: 'k.OJW.5.3 k.SEO.6.6 KD35~', da: 'FAE.3.K2~', de: 'g.6.2~', by: 'b.2.1.i4~ a.3.2.3~', nw: 'BG.3.4.1', sn: 's.2.1.3.3 SU.1-2.2.4~', tx: 'HE.K.8.A HE.K.10.C~', es: 'F2.HC.4.GP3.5~ F2.HC.8.GP3.2~', fi: 'YM.1-2.S2~ YM.1-2.T8~', fr: 'EV.M4.2.7 C1.6.2.M5.11~', sv: 'F.1.8~ SO.1-3.2.4~ LPFO.2.2.11~ LPFO.2.1.2~', en: 'NHES.3.2.2 NHES.3.2.3~' },
  'K:constitution-day': { d: 'The child marks what belongs to 17 May, colours the flag, counts things in the parade and draws itself in it.', x: 'the national day of Norway',
    no: 'RP.9.7.4 RP.9.5.3~ RP.9.7.5~', nl: '-the page is about the national day of Norway; the counting on it is the job of the counting points', by: 'a.4.1.3~', nw: 'BG.4.4.1~ BG.7.1.1~', tx: 'SS.1.1.B~', es: 'F2.ENS.3.GP3.2~', pt: 'EI03EO06~', sv: 'LPFO.2.2.13~', en: 'D2.Geo.6.K-2~' },
  'K:school-day-and-sfo': { d: 'The child sorts what belongs to lessons and what to the after-school programme and puts the school day in order.', x: 'lessons, the after-school programme and the order of a school day',
    no: 'RP.6.3.4 RP.6.3.1~ RP.6.3.2~', nl: 'k.OJW.5.3~ k.SEO.6.4~ k.REK.13.4~', da: 'BH.0.K6~', de: 'g.2.2~', by: 'a.4.1.1~', nw: 'BG.7.5.4~', sn: 's.2.2.3.1~', tx: 'SS.K.14.A PK4.VII.A.3~', es: 'F2.SPC.6.GP2.5~', fi: 'YM.1-2.S2~', fr: 'C1.5.1.M5.7~', it: 'STO.3.4~', pt: 'EF02HI06~', sv: 'F.3.3~ LPFO.2.2.18~', en: 'D2.His.1.K-2~' },
  'K:looking-forward-to-school': { d: 'The child colours what it looks forward to and what it wonders about, and draws a question or a greeting for the school.', x: 'expectations of school before the first day',
    no: 'RP.6.3.1 RP.9.1.1 RP.6.3.3~', nl: 'k.SEO.6.4~ k.SEO.9.6~ k.SEO.1.4~ KD54~', da: 'BH.0.K6~', de: 'g.2.1~ g.2.2~', by: 'a.2.2.1~', nw: 'BG.8.2.1~ BG.4.1.1~ SU.1.1.s1~', sn: 's.2.2.3.1~ s.2.3.3.2~', tx: 'HE.K.3.A~', fi: 'YM.1-2.T5~', fr: 'C1.5.1.M5.10~', pt: 'EI03EF01~', sv: 'F.1.8~ LPFO.2.2.11~', en: 'P-SE 6~' },
  'K:goodbye-kindergarten': { d: 'The child draws what it remembers of kindergarten, leaves its handprint and tells an adult, who writes down its words.', x: 'saying goodbye to kindergarten',
    no: 'RP.6.3.3 RP.9.1.1', nl: 'KD54 k.SEO.6.4~', da: 'BH.0.K4~', de: 'g.2.2~', by: 'a.2.2.1~', nw: 'BG.1.6.3~', sn: 's.2.2.3.1~ s.2.4.3.3~', tx: 'SS.K.14.C~ PK4.VII.A.3~', fr: 'C1.5.1.M5.9~ C1.5.1.M5.10~', it: 'STO.3.3~', pt: 'EI03EF01', sv: 'F.2.1~ LPFO.2.2.9', en: 'P-LC 5~' },
  // ---- 3. trinn (no-world-3): nature, body, society ----
  '3:right-to-roam': { d: 'The child sorts what is allowed on a trip in the wild, what is not and what needs asking first, names a duty and judges a trip.', x: 'the right of public access to nature, which belongs to the law of the Nordic countries',
    no: 'KM13819~ KM14679~ KM13827~', nl: 'KD39~', by: 'b.5.2.4~', nw: 'SU.4.2.k3~', sn: 'SU.4.3.4~', tx: 'SS.3.9.C~', es: 'F4.ENS.1.G3.5~', fi: 'YM.3-6.T3~', fr: 'EMC.CE2.1.1~', sv: 'F.5.3^ SO.1-3.1.4~ IDH.1-3.2.3', en: 'D2.Civ.4.3-5~' },
  '3:sustainable-harvest': { d: 'The child reads a harvest calendar, says where things grow, decides whether enough is left for next year and plans a harvest near the school.', x: 'harvesting from nature so that enough is left',
    no: 'KM13827 KM14679 KM13819~ KM14593~', nl: 'KD39', da: 'NT.4.K3~', by: 'b.5.2.4~ a.3.1.9^', nw: 'SU.3.1.k3~', sn: 'SU.4.3.4~ SU.3.3.2~', tx: 'SCI.3.11.B~ SCI.3.11.A~', es: 'F4.ENS.1.G3.5~ F4.ENS.2.G3.4~', fi: 'YM.3-6.S6 YM.3-6.T3~', fr: 'ST.CE2.V13~ ST.CE2.V10~', it: 'GEO.3.7~', pt: 'EF03GE05~', sv: 'F.4.11^ SO.1-3.3.1~ NO.1-3.1.2~', en: '5-ESS3-1~' },
  '3:animal-welfare': { d: 'The child says what a cow, a salmon, a hen and a dog need, judges whether an animal has a good life, suggests an improvement and says why there is a law.', x: 'the welfare of farm animals and pets',
    no: 'KM13826 KM14593~', nl: 'KD40~ KD37~', da: 'NT.4.K3~', by: 'b.3.1.8~ b.3.1.6~ a.3.1.8^', nw: 'SU.3.1.k3~', sn: 'SU.4.3.4~ SU.1-2.3.5.4^', tx: 'SCI.K.12.B^', es: 'F4.SPC.6.G3.3~', fi: 'YM.3-6.S6', it: 'SCI.3.11', sv: 'SO.1-3.3.1~ SO.1-3.1.3~', en: 'K-LS1-1^' },
  '3:outer-defence': { d: 'The child matches skin, mucus, eyelashes, tears and stomach acid to their jobs, labels them, explains a case and names what we do ourselves to keep germs out.', x: 'the outer defence of the body',
    no: 'KM13830 KM13814^', nl: 'KD41 KD34~', da: 'SSF.3.K1~ NT.4.K2~', by: 'a.2.1.3^ b.2.1.2~', nw: 'SU.2.2.k1~', sn: 'SU.3.2.2~', tx: 'HE.3.2.E~', es: 'F3.HC.14.G1.1^', fi: 'YM.3-6.S1~ YM.3-6.T19~', fr: 'QM.2.C15~ EV.CE2.1.3~', it: 'SCI.3.10~', pt: 'EF01CI03^', sv: 'NO.1-3.2.1 NO.1-3.2.3~', en: '4-LS1-1~ NHES.1.5.3~' },
  '3:new-life': { d: 'The child puts the way from egg and sperm cell to birth in order, names the main parts and writes a question for the question box.', x: 'how a baby comes to be',
    no: 'KM13829', nl: 'KD41~ KD38~ KD34~', da: 'SSF.3.K2~', by: 'b.2.1.4', nw: 'SU.2.2.k3', tx: 'HE.5.22.D~', fi: 'YM.3-6.S1', fr: 'QM.2.C3~', it: 'SCI.5.10~', pt: 'EF03CI05~', sv: 'NO.1-3.1.1~', en: '3-LS1-1~' },
  '3:alike-and-different': { d: 'The child tells which sentences about bodies and interests hold for everybody and which for some, and corrects a sentence that says what girls or boys have to like.', x: 'what is alike and what differs between people',
    no: 'KM14727^ KM13829~ KM14595~', nl: 'KD38 KD37~', da: 'SSF.3.K2~', by: 'b.1.1.7', nw: 'SU.1.3.k3~ SU.1.3.k4~', sn: 'SU.1-2.2.3^', tx: 'SS.K.10^ HE.3.5.E~', es: 'F3.ENS.15.G2.2^ F4.HC.5.G3.1~', fi: 'YM.3-6.S1~ YM.3-6.T19~', fr: 'EV.CE2.3.3~', pt: 'EF01CI04^', sv: 'SO.1-3.1.3 SO.1-3.3.8~' },
  '3:energy-chains': { d: 'The child puts two energy chains in order, from mountain water to a lamp and from the sun over grass and a cow to a child, and draws a chain of its own.', x: 'following energy through a chain',
    no: 'KM13824 KM13820~ KM13828~', nl: 'KD42~ KD49~', da: 'NT.4.K2~ NT.4.K3~', by: 'b.3.2.5~ b.3.2.i1~ b.3.1.4~', nw: 'SU.3.3.k3~', sn: 'SU.3.4.3~', tx: 'SCI.3.12.B~ SCI.5.8.B~', es: 'F4.SPC.4.G4.3~', fi: 'YM.3-6.S5~ YM.3-6.T17~', fr: 'ST.CE2.V8 QM.2.C8~', it: 'SCI.5.2~', pt: 'EF04CI04~ EF05GE07~', sv: 'NO.1-3.1.3', en: '4-PS3-2~ 5-PS3-1~' },
  '3:meals-in-norway-sapmi-world': { d: 'The child reads a table of meals from five countries, matches meals and customs, compares with home and says how to be a good guest.', x: 'meals and table customs in different countries',
    no: 'KM13624~ KM13619~', nl: 'KD47~ KD38~', by: 'b.1.1.8 b.1.1.i5', nw: 'SU.1.3.k2 SU.1.3.k1~', sn: 'SU.3.1.1 SU.3.1.1.1', tx: 'SS.3.2.B~', es: 'F4.ENS.7.G3.2~', fi: 'YM.3-6.S3~', pt: 'EF02GE04^ EF03GE01~', sv: 'F.4.6^', en: 'D2.Geo.4.3-5~' },
  '3:being-left-out': { d: 'The child sees who is with the others and who is outside, chooses and writes sentences that invite, names feelings in a story and writes its ending.', x: 'what it is like to be left out and how to include somebody',
    no: 'KM14668 KM14592 KM14674~ KM14722^', nl: 'KD37 KD35~ KD34~', da: 'SSF.3.K1~', by: 'b.1.1.1~ a.1.1.2^', nw: 'SU.1.1.k5~ SU.1.1.s1^', tx: 'HE.3.3.G~ HE.3.3.E~', es: 'F4.ENS.12.G3.1~', fi: 'YM.3-6.T10~', fr: 'EV.CE2.2.6', sv: 'SO.1-3.1.3 SO.1-3.1.4~', en: 'NHES.4.5.7' },
  '3:what-norway-lives-off': { d: 'The child matches six kinds of work to what they bring, reads a table of work and places, sorts resources into those that run out and those that grow again and looks at the work where it lives.', x: 'the trades and resources of a country',
    no: 'KM14679~ KM14672~ KM14678~', nl: 'KD47~ KD39~', da: 'NT.4.K3~', by: 'b.5.2.3~', nw: 'SU.3.3.k3~ SU.5.3.k2~', sn: 'SU.3.5.3.2~', tx: 'SCI.3.11.A SCI.4.11.A~', es: 'F3.SPC.3.G2.3^ F4.HC.11.G3.2~', fi: 'YM.3-6.S3~', fr: '-the goals of this class on economic activity name the landscapes and regions of France', it: 'GEO.3.6~', pt: 'EF03GE05', sv: 'SO.1-3.2.5~ SO.1-3.3.2~', en: 'D2.Eco.3.3-5~ D2.Geo.8.3-5~' },
  '3:eidsvoll-1814': { d: 'The child puts the events of 1814 in order, says who could vote then and what was unfair about it, and why the day is celebrated.', x: 'the Norwegian constitution of 1814',
    no: 'KM14677~ KM14669~', tx: '-the goals of these grades on a constitution name that of the United States; this page is about the Norwegian one of 1814', sv: 'SO.1-3.3.9~', en: 'D2.Civ.5.3-5~' },
  // ---- 3. trinn: religions and views of life ----
  '3:words-of-religions': { d: 'The child sorts the words for building, book and leader to five religions, explains two of them and reads what a humanist ceremony is.', x: 'the holy buildings, books and leaders of the religions',
    no: 'KM14596 KM14586~', nl: 'KD38', da: RELIGION, fi: RELIGION, it: RELIGION, pt: RELIGION, by: RELIGION, nw: RELIGION, sn: RELIGION, sv: 'SO.1-3.3.7~' },
  '3:birth-and-name': { d: 'The child reads how a christening, a humanist naming and Muslim and Hindu families welcome a new child, fills in a table and says what is alike.', x: 'how religions and views of life welcome a new child',
    no: 'KM14587~ KM14594~ KM14586~', nl: 'KD38', da: RELIGION, fi: RELIGION, it: RELIGION, pt: RELIGION, by: 'b.1.1.8 b.1.1.i5~', nw: 'SU.1.3.k2 SU.1.3.k1~', sn: 'SU.3.1.1 SU.3.1.1.1', tx: 'SS.3.10.B~', sv: 'SO.1-3.3.7~' },
  '3:art-in-religions': { d: 'The child recognises an icon, a star pattern, a sand mandala and a stave church door, says what each is for and finishes a mandala.', x: 'art and patterns of the religions',
    no: 'KM14588', nl: 'KD38 KD56~', da: RELIGION, fi: RELIGION, it: RELIGION, pt: RELIGION, by: RELIGION, nw: RELIGION, sn: RELIGION, sv: 'SO.1-3.3.7~' },
  '3:olav-and-stiklestad': { d: 'The child puts the events about king Olav in order, tells history from legend and finds traces of him today.', x: 'king Olav and the coming of Christianity to Norway',
    no: 'KM14597 KM14589~ KM14669~', nl: '-the page is about a saint king of Norway; the Dutch canon and core goals name their own history', by: 'b.4.3.1~ b.4.3.i2~', nw: 'SU.6.3.k2~', tx: 'SS.3.14.C~', en: 'D2.His.1.3-5~' },
  '3:siddhartha-four-sights': { d: 'The child puts the story of Siddhartha and the four sights in order, says what Buddhists learn from it and draws a place to think.', x: 'the story of the Buddha',
    no: 'KM14598', nl: 'KD38', da: RELIGION, fi: RELIGION, it: RELIGION, pt: RELIGION, by: RELIGION, nw: RELIGION, sn: RELIGION, tx: 'SS.3.14.C~', sv: '-the Swedish goal for classes 1 to 3 names stories of Christianity, Islam and Judaism; Buddhism comes in class 4 to 6, whose plan for religion is not registered here' },
  '3:humanism': { d: 'The child reads about a humanist family, compares humanism with a religion and writes a question.', x: 'humanism as a view of life',
    no: 'KM14586~ KM14596~ KM14595~', nl: 'KD38', da: RELIGION, fi: RELIGION, it: RELIGION, pt: RELIGION, by: 'b.1.1.8~', nw: 'SU.1.3.k2~', sn: 'SU.3.1.1.1~', sv: '-the Swedish goal for classes 1 to 3 names Christianity, Islam and Judaism; other views of life come in class 4 to 6, whose plan for religion is not registered here' },
  '3:human-dignity': { d: 'The child matches the words dignity, respect and tolerance to what they mean, finds them in everyday scenes, explains the first sentence of the human rights and writes rules for the class.', x: 'human dignity, respect and tolerance',
    no: 'KM14595 KM14670~', nl: 'KD37 KD38~', by: 'b.1.1.6~ b.1.1.8~', nw: 'SU.1.3.k3~ SU.1.1.k4~', sn: 'SU.3.1.1.1~', tx: 'SS.3.9.A~', es: 'F4.ENS.12.G3.2~ F4.ENS.13.G3.2~', fi: 'YM.3-6.T10~', fr: 'EV.CE2.3.1 EMC.CE2.2.3~', pt: 'EF05HI04~', sv: 'SO.1-3.3.8 SO.1-3.1.4~', en: 'D2.Civ.8.3-5~ D2.Civ.4.3-5~' },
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
const ELSEWHERE = 'its goals stand in a document of this registry (preschool, religion or civic education) that is mapped in a file of its own; no other goal asks for it';
const REL = { '~': 'prepares', '^': 'extends' };
/** the preschool, religion and civic files: [registry, goal ids, file] */
const SIDE = [
  ['no', /^RP\./, 'no/crosswalk-preschool-authored.json'], ['no', /^KM(1458[6-9]|1459[0-8])$/, 'no/crosswalk-krle-authored.json'],
  ['nl', /^JK\./, 'nl/crosswalk-preschool-authored.json'], ['de', /^GR\./, 'de/crosswalk-preschool-authored.json'],
  ['de-nw', /^BG\./, 'de-nw/crosswalk-preschool-authored.json'], ['de-sn', /^SBP\./, 'de-sn/crosswalk-preschool-authored.json'],
  ['sv', /^LPFO\./, 'sv/crosswalk-preschool-authored.json'], ['en', /^P-/, 'en/crosswalk-preschool-authored.json'],
  ['fr', /^(C1|ML|MM)\./, 'fr/crosswalk-preschool-authored.json'], ['fr', /^EMC\./, 'fr/crosswalk-emc-authored.json'], ['fr', /^EV\./, 'fr/crosswalk-evar-authored.json'],
];
/** the file of a registry that holds the rows of a goal */
function fileOf(reg, id) {
  const side = SIDE.find(([r, ids]) => r === reg && ids.test(id));
  return side ? side[2] : reg === 'en' ? 'en/crosswalk-overrides.json' : reg + '/crosswalk-authored.json';
}
/** may a page of this grade teach a goal of grade g? K = the last year before class 1 (goals of the preschool documents and of the reception class) */
function inBand(grade, g, id) {
  if (grade === 'K' && (/^(K|P|0|F|M5|P[123]|P1-P3|1-8)$/.test(g))) return true;
  const n = grade === 'K' ? 0 : Number(grade);
  if (/^K-2-ETS1/.test(id)) return n <= 2;
  if (g === grade || (/^[PK]-2$/.test(g) && n <= 2)) return true;
  const m = /^(\d)-(\d)$/.exec(g);
  return !!m && n >= Number(m[1]) && n <= Number(m[2]);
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
        const none = v === undefined ? NONE[reg] + e.x : v.slice(1);
        entries.push([main, p, { none, review: REVIEW }]); lines.push([p, reg, '', none, 'none']);
        continue;
      }
      const files = new Map();
      for (const t of v.split(/(?<!P-[A-Z]+) /)) { // the ids of Head Start hold a space: P-SCI 1
        const id = t.replace(/[~^]$/, '').replace(/^a\./, 'HSU1/2.').replace(/^b\./, 'HSU3/4.').replace(/^k\./, 'JK.K.').replace(/^g\./, 'GR.3.2.').replace(/^s\./, 'SBP.'); const rel = REL[t.slice(-1)] || 'teaches'; const n = nodes.get(id);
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
    for (const file of [...SIDE.map((x) => x[2]), ...ALL.map((r) => fileOf(r, ''))]) {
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
