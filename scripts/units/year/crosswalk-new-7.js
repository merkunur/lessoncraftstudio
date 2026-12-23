#!/usr/bin/env node
/**
 * Daily Teaching System, 2026-12-23, batch crosswalk-new-7: the curriculum rows of the 46 teaching points of the page
 * batches nl-world-k (groep 2) and nl-world-3, in the 14 country registries, their preschool files and the English
 * overrides. The same form as crosswalk-new-6.js, with the preschool documents added.
 *
 *   node scripts/daily/shared-put.js --batch=crosswalk-new-7 --exec -- node scripts/units/year/crosswalk-new-7.js [--check]
 *   node scripts/units/year/crosswalk-new-7.js --report=<file.md>      the table for the reader, with the goal texts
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
const REVIEW = 'crosswalk-new-7, 2026-12-23';
/** old name -> new name of a point (its rows move, the old entries of this batch are taken out) */
const RENAME = {};

const T = {
  // ---- the Dutch world, groep 2 (nl-world-k): nature, body, technology ----
  'K:nature-with-all-senses': { d: 'The child goes outside, colours what it saw, heard, felt and smelled, draws its finest find and shows it in the circle.', x: 'going outside to look, listen, feel and smell',
    nl: 'k.OJW.15.3 k.OJW.15.2 k.OJW.22.1 KD42~', no: 'RP.9.4.1 RP.1.5.4~ KM13813~', da: 'BH.0.K3', de: 'g.7.1 g.5.1', by: 'a.3.1.5~ a.2.1.2~', nw: 'BG.8.1.1 SU.2.2.s3~', sn: 's.2.5.3.1 SU.1-2.3.1.1~', tx: 'SCI.K.1.E SCI.K.1.F HE.K.1~', es: 'F2.SPC.1.GP3.1 F2.SPC.3.GP1.2^', fi: 'YM.1-2.T6~ YM.1-2.S3~', fr: 'ST.CP.V6~ ST.CP.V2~', it: 'SCI.3.9~', pt: 'EI03ET04', sv: 'F.4.1 LPFO.1.8.3 LPFO.2.2.22~ NO.1-3.2.2~', en: 'P-SCI 1' },
  'K:from-the-farm-not-the-factory': { d: 'The child puts the way of milk and of bread in order from the cow and the field to the table and finds where cheese, butter, honey, jam and crisps begin.', x: 'the way of food from the farm to the table',
    nl: 'k.OJW.13.1 k.OJW.13.3 k.OJW.13.4 k.OJW.16.4 KD47~', no: 'RP.9.2.7 KM13617~', da: 'BH.0.K3~', de: 'g.0.2~', by: 'a.3.1.7~', nw: 'BG.9.2.1~', sn: 's.2.5.3.2~ SU.1-2.3.5.6~', tx: 'SS.2.7.C~', es: 'F2.ENS.2.GP3.1~ F2.ENS.2.GP1.2^', fi: 'YM.1-2.S5~', fr: 'ST.CP.S1~', it: 'SCI.3.4~', pt: 'EF03GE05~', sv: 'F.4.6~ LPFO.2.2.20', en: 'D2.Eco.3.K-2~' },
  'K:sun-day-night-seasons': { d: 'The child matches and draws the sun low, high and low again and the moon at night, and tells the light summer evening from the dark winter one.', x: 'the way of the sun through day and year',
    nl: 'k.OJW.11.4 k.OJW.11.3 k.OJW.20.2~ KD46~', no: 'RP.9.4.3 KM13812~', da: 'BH.0.K3', de: 'g.3.1', by: 'a.4.1.2~', nw: 'BG.8.1.1 BG.7.5.4 SU.6.1.s1~', sn: 's.2.5.3.1 SU.1-2.5.1.2~', tx: 'SCI.K.9.A SCI.K.9.B SCI.1.9~ PK4.VI.C.2 PK4.VI.C.3', es: 'F2.SPC.6.GP3.5', fi: 'YM.1-2.T7~ YM.3-6.S5~', fr: 'HG.CP.H1.1~ C1.5.1.M5.6~', it: 'SCI.3.8~', pt: 'EF01GE05~ EF03CI08~', sv: 'F.4.8 LPFO.2.2.22 NO.1-3.3.2~', en: '1-ESS1-1~ 1-ESS1-2~ P-SCI 3' },
  'K:what-my-body-does': { d: 'The child matches heart, lungs, stomach, muscles, knee and elbow to what they do and finds what goes faster after running.', x: 'the work of heart, lungs, stomach and muscles',
    nl: 'k.OJW.17.2 KD41', no: 'RP.9.2.2 RP.9.2.8~ KM13831~', da: 'BH.0.K5~ NT.2.K2~', de: 'g.6.1', by: 'a.2.1.i1~', nw: 'BG.3.5.1 SU.2.2.s2~', sn: 's.2.1.3.1', tx: 'SCI.K.5.F~ HE.3.1~', es: 'F2.SPC.3.GP3.5 F2.HC.2.GP2.3~', fi: 'YM.1-2.S1~', fr: 'C1.6.1.M5.5~ QM.2.C11~ ST.CE2.S3~', it: 'SCI.3.10~', pt: 'EF01CI02~', sv: 'F.4.1~ LPFO.2.2.7~ NO.1-3.2.1~', en: '4-LS1-1~' },
  'K:people-and-animal-bodies': { d: 'The child finds the part of an animal that does the same job as its own mouth, foot, hand, ear or sweater and says what an animal has that it does not have.', x: 'the comparison of the own body with that of animals',
    nl: 'k.OJW.17.5 k.OJW.16.1 k.OJW.16.2 KD41', no: 'RP.9.4.5 RP.9.2.8~', da: 'BH.0.K3~ NT.2.K3~', de: 'g.3.1', by: 'a.3.1.i1~', nw: 'BG.8.1.1~ SU.3.1.s1~ SU.2.2.s2~', sn: 's.2.5.3.1 SU.1-2.3.5~', tx: 'SCI.K.13.B SCI.K.5.F SCI.1.13.A~ PK4.VI.B.1', es: 'F2.SPC.1.GP3.3 F3.SPC.3.G1.2~', fi: 'YM.1-2.T7~', fr: 'C1.6.1.M5.1~ ST.CE1.V4~', it: 'SCI.3.11~', pt: 'EF02CI04~', sv: 'F.4.1~ F.4.7~ LPFO.2.2.22 NO.1-3.1.1~', en: '1-LS1-1~ P-SCI 3' },
  'K:visit-the-doctor': { d: 'The child says who helps when (family doctor, dentist, youth doctor, hospital), names the tools of the doctor and draws its own visit.', x: 'who helps when a child is ill',
    nl: 'k.OJW.19.3 k.OJW.5.3~ KD34~', no: 'RP.9.7.9 RP.9.7.3~', da: 'BH.0.K6~ SSF.3.K1~', de: 'g.6.2~', by: 'a.2.1.i2~', nw: 'BG.3.4.1~', sn: 's.2.1.3.3', tx: 'HE.K.2.A HE.1.2.A~ PK4.VII.B.3~', es: 'F2.HC.6.GP2.5 F2.ENS.5.GP2.1~', fi: 'YM.1-2.S2~', sv: 'LPFO.2.2.7~ SO.1-3.2.4~', en: 'NHES.3.2.3~ NHES.1.2.7~' },
  'K:from-egg-to-chick': { d: 'The child puts the hatching of a chick in order and tells which animals come from an egg and which from the belly of the mother.', x: 'how a chick hatches and which animals lay eggs',
    nl: 'k.OJW.18.5 k.OJW.18.3 KD41~', no: 'RP.9.4.5', da: 'BH.0.K3', de: 'g.3.1', by: 'a.3.1.i4~ b.3.1.5~', nw: 'BG.8.1.1 BG.9.5.2~ SU.3.1.s1~', sn: 's.2.5.3.1 SU.1-2.3.5~', tx: 'PK4.VI.B.2 SCI.1.13.B~', es: 'F2.SPC.1.GP2.1 F2.SPC.1.GP3.3', fi: 'YM.1-2.T7~', fr: 'C1.6.1.M5.2 QM.2.C2~', it: 'SCI.3.5~', pt: 'EF03CI05~', sv: 'F.4.7~ LPFO.2.2.22 NO.1-3.1.1~', en: '3-LS1-1~ P-SCI 3' },
  'K:baby-in-the-belly': { d: 'The child matches mothers and young, a woman and her baby among them, and puts in order how a baby grows in the belly, is born and takes its first steps.', x: 'how a baby grows in the belly and is born',
    nl: 'k.OJW.18.6 k.OJW.18.4 k.OJW.18.3 KD41~', no: 'RP.9.4.7 RP.9.4.5', da: 'BH.0.K3~ SSF.3.K2~', de: 'g.3.1 g.2.5~', by: 'b.2.1.4~', nw: 'BG.3.5.1 BG.8.1.1 SU.2.2.k3~', sn: 's.2.1.3.1 s.2.5.3.1', tx: 'PK4.VI.B.2 SCI.1.13.B~', es: 'F2.SPC.3.GP2.4~ F2.SPC.1.GP2.3~', fi: 'YM.1-2.S1~', fr: 'EV.M4.1.2 C1.6.1.M5.7 C1.6.1.M5.2~', it: 'SCI.5.10~', pt: 'EF03CI05~ EI03ET06~', sv: 'LPFO.2.2.22~ NO.1-3.1.1~', en: '3-LS1-1~ P-SCI 3' },
  'K:crane-and-hinge': { d: 'The child tests a winding crane it built itself, finds things with a hinge and draws its own crane.', x: 'the working of a crane and a hinge',
    nl: 'k.OJW.24.3 k.OJW.23.3~ KD44~', no: 'RP.9.4.6 RP.9.4.9~ KM13820~', da: 'NT.2.K3~', de: 'g.3.6', by: 'a.6.1.2~', nw: 'BG.8.3.3 BG.8.4.2~ SU.5.1.s2~ SU.5.2.s2~', sn: 's.2.5.3.3', tx: 'SCI.K.2.D SCI.K.1.G~ PK4.VI.A.2~', es: 'F2.SPC.9.GP3.1 F2.HC.3.GP3.2~', fi: 'YM.1-2.T9~', fr: 'C1.6.2.M5.1 C1.6.2.M5.2~', it: 'SCI.3.1~', pt: 'EF02CI02~', sv: 'F.4.9 F.4.10 LPFO.2.2.24 LPFO.2.2.25 TK.1-3.2.1~ TK.1-3.3.2~', en: 'K-2-ETS1-2~ K-PS2-2~' },
  'K:what-travels': { d: 'The child matches a parcel van, a truck, a train, a water pipe, a power cable and the internet to what they carry and colours pipe and cable.', x: 'the ways goods, water, power and messages travel',
    nl: 'k.OJW.13.5 k.OJW.13.6 k.OJW.4.3~ KD47~', no: 'RP.9.4.9~ RP.9.7.8~', da: 'NT.2.K3~', de: 'g.3.5~', by: 'a.5.3.1~', nw: 'BG.9.2.4~ SU.4.3.s1~', sn: 's.2.5.3.3~', tx: 'SS.K.12.B~ SS.1.15.B~', es: 'F2.SPC.9.GP2.1~', fi: 'YM.1-2.T9~', fr: 'ST.CP.O2~', pt: 'EF02GE03~', sv: 'F.4.9 LPFO.2.2.24 LPFO.1.7.3~ TK.1-3.1.1~', en: 'D2.Geo.7.K-2~' },
  'K:when-the-earth-moves': { d: 'The child recognises high water at the dike, a whirlwind and the crack of an earthquake, says what helps and draws a strong dike.', x: 'high water, whirlwinds and earthquakes',
    nl: 'k.OJW.10.3 KD48~', no: 'RP.9.4.3~', da: 'BH.0.K3~', de: 'g.3.1~', nw: 'BG.8.1.1~ SU.3.2.s3~', sn: 's.2.5.3.1~', tx: 'SCI.3.10.C~', es: 'F2.HC.8.GP2.3~ F2.HC.8.GP3.1~', fi: 'YM.1-2.T7~', it: 'SCI.3.7~', sv: 'F.4.8~ LPFO.2.2.22~ SO.1-3.3.2~', en: 'D2.Geo.12.K-2~ 4-ESS3-2~' },

  // ---- the Dutch world, groep 2 (nl-world-k): me and the others ----
  'K:everyone-in-our-group': { d: 'The child asks children in the group for their name and what they like, tallies the answers and finds who likes the same.', x: 'getting to know the children of the group',
    nl: 'k.SEO.11.2 k.SEO.12.2 k.SEO.3.2 k.SEO.4.2 KD37~', no: 'RP.9.1.2 RP.9.6.5', da: 'BH.0.K6', de: 'g.2.2', by: 'a.1.1.4~', nw: 'BG.7.4.1 BG.7.4.2 SU.1.1.s1~', sn: 's.2.2.3.1 SU.1-2.1.1.2~', tx: 'HE.K.3.D SS.K.13.C K.8.A PK4.VII.A.1~', es: 'F2.SPC.4.GP3.7 F2.ENS.7.GP1.1 F2.ENS.7.GP3.1~', fi: 'YM.1-2.T10~', fr: 'EV.M5.2.3 C1.0.6~', it: 'MAT.3.13~', pt: 'EI03EO03 EI03ET04~', sv: 'F.1.1 LPFO.2.1.1~ LPFO.2.2.5~', en: 'P-SE 3 1.MD.C.4~' },
  'K:what-made-me-feel': { d: 'The child says how it would feel in a situation, with one or two feelings, and draws something that happened to it and the face that goes with it.', x: 'the link between an event and a feeling',
    nl: 'k.SEO.1.6 k.SEO.3.3 k.SEO.1.2 k.SEO.1.1 k.SEO.1.4~ k.SEO.1.5~ k.SEO.8.2~ k.OJW.1.1 KD34', no: 'RP.1.6.1 RP.9.1.1 RP.9.2.5 KM14727~ KM14592~', da: 'BH.0.K6 SSF.3.K1~', de: 'g.2.2', by: 'a.2.2.1~', nw: 'BG.1.6.3 SU.1.1.s1~', sn: 's.2.2.3.1 s.2.3.3.1~', tx: 'HE.K.3.A PK4.I.B.2.a PK4.I.B.2.b', es: 'F2.HC.4.GP2.1 F2.HC.4.GP3.2~', fi: 'YM.1-2.T10~ YM.1-2.S1~', fr: 'C1.0.10 EV.M5.1.1 EV.M5.1.2~ EMC.CP.1.1~', pt: 'EI03EF01 EI03EO01~', sv: 'F.1.8 LPFO.2.1.2 LPFO.2.2.11~', en: 'P-SE 6 NHES.4.2.1~' },
  'K:face-voice-body': { d: 'The child says what a gesture means, hears a feeling in a voice and judges whether a face fits the words.', x: 'reading faces, gestures and voices',
    nl: 'k.SEO.4.3 k.SEO.10.2 k.SEO.12.1 k.SEO.4.1~ k.TAAL.2.6 k.TAAL.3.5~', no: 'RP.1.6.1 RP.3.6.1 RP.9.1.1~', da: 'BH.0.K1 BH.0.K6~', de: 'g.2.2', by: 'a.2.2.1~ a.1.1.2~', nw: 'BG.1.6.3~ SU.1.1.s1~', sn: 's.2.3.3.1', tx: 'HE.1.3.G~ HE.1.3.F~ PK4.II.B.2~', es: 'F2.HC.4.GP1.1 F2.HC.4.GP2.4~', fi: 'YM.1-2.T10~', fr: 'EV.M5.1.1 C1.0.6~', pt: 'EI03EO01~ EI03CG01~', sv: 'F.1.8 LPFO.2.1.2 LPFO.2.2.11~', en: 'P-SE 6 NHES.4.2.2~' },
  'K:stop-think-do': { d: 'The child puts stop, think and do in order, chooses the considered act in a scene and says what to do while it has to wait.', x: 'stopping to think before acting',
    nl: 'k.SEO.8.7 k.SEO.8.5 k.SEO.8.8 k.SEO.8.9~ KD37~', no: 'RP.1.6.1 RP.3.5.1~', da: 'BH.0.K6~', de: 'g.2.2', by: 'a.2.2.2~', nw: 'BG.4.3.1~ SU.1.1.s1~', sn: 's.2.2.3.1', tx: 'HE.K.3.B PK4.I.B.1.c PK4.I.B.2.c~', es: 'F2.HC.4.GP3.3~ F2.HC.4.GP3.2~', fi: 'YM.1-2.T10~', fr: 'C1.0.10~ EV.CP.2.1~', pt: 'EI03EO07~', sv: 'F.4.3~ LPFO.2.2.4~ LPFO.2.3.2', en: 'P-ATL 5 P-ATL 4' },
  'K:a-new-situation': { d: 'The child says what we do now when something changes, compares the day cards of yesterday and today and draws tomorrow.', x: 'coping with a change in the day',
    nl: 'k.SEO.6.4 k.SEO.8.6 k.SEO.8.10~ KD35~', no: 'RP.1.6.1', da: 'BH.0.K6~', de: 'g.2.2~', by: 'a.4.1.1~', nw: 'BG.7.5.4', sn: 's.2.2.3.1~', tx: 'SS.K.14.B PK4.VII.A.3', es: 'F2.SPC.6.GP2.5~', fi: 'YM.1-2.S2~', fr: 'C1.5.1.M5.10~', it: 'STO.3.4~', sv: 'LPFO.2.2.2~ F.3.3~', en: 'P-ATL 9 P-SE 8~' },
  'K:everyone-does-it-differently': { d: 'The child tells how it and a friend eat, travel, rest and greet, and tells a kind remark about a difference from an unkind one.', x: 'the different ways families and children do things',
    nl: 'k.OJW.2.3 k.OJW.1.3 k.SEO.11.5 k.SEO.11.7~ k.SEO.12.2~ KD37~ KD38~', no: 'RP.1.3.1 RP.9.6.5 RP.9.6.4 KM14721~', da: 'BH.0.K6', de: 'g.2.4', by: 'a.1.1.5~', nw: 'BG.7.4.2 BG.4.4.1~ SU.1.3.s1~', sn: 's.2.2.3.2', tx: 'PK4.VII.A.1 SS.K.11.B~ HE.K.3.E~', es: 'F2.HC.1.GP2.2 F2.ENS.7.GP2.1 F2.HC.1.GP2.3~', fi: 'YM.1-2.T10~', fr: 'EV.M5.3.2 EV.M5.1.2~ EMC.CE1.1.4~', pt: 'EI03EO06 EI03EO01', sv: 'F.1.1 F.4.5~ LPFO.2.1.4~ LPFO.2.2.5', en: 'P-SE 9~ NHES.4.2.5~' },
  'K:compliments': { d: 'The child tells a compliment from another remark, chooses one that fits and draws a medal for a friend.', x: 'giving a compliment',
    nl: 'k.SEO.4.4 k.SEO.10.5 KD37~', no: 'RP.9.1.2 RP.9.6.5~', da: 'BH.0.K6', de: 'g.2.2', by: 'a.1.1.4~', nw: 'BG.1.6.4 SU.1.1.s1~', sn: 's.2.2.3.1', tx: 'HE.K.3.E PK4.I.C.6 HE.K.4.A~', es: 'F2.HC.1.GP3.2', fi: 'YM.1-2.T10~ YM.1-2.S1~', fr: 'EV.M5.2.3 EV.M5.3.2~', pt: 'EI03EO04 EI03EO05~', sv: 'F.1.8 LPFO.2.1.1~ LPFO.2.1.2~', en: 'NHES.4.2.5 P-SE 7' },
  'K:sinterklaas-feast': { d: 'The child puts the arrival of the boat, the shoe, the evening of presents and the leaving in order, says what belongs to the feast and draws a present for a friend.', x: 'the Dutch feast of Sinterklaas',
    nl: 'k.OJW.9.1 k.REK.13.4 KD56', no: 'RP.9.6.6 RP.9.7.5~ KM14587~', de: 'g.2.4', by: 'a.4.1.3~', nw: 'BG.6.3.3 BG.4.4.1 SU.1.3.k1~', sn: 's.2.2.3.3', tx: 'SS.K.14.A SS.K.11.B~', es: 'F2.ENS.3.GP3.2~', fr: 'C1.5.1.M5.7', it: 'STO.3.4~', pt: 'EI03EO06~', sv: 'F.4.6~ LPFO.2.2.13 LPFO.1.7.2~', en: 'D2.His.1.K-2 D2.Geo.6.K-2~' },
  'K:staying-friends': { d: 'The child says what friends do for each other and with whom it does what, and draws someone who is important to it.', x: 'what friends do for each other',
    nl: 'k.SEO.4.10 k.OJW.3.1 k.SEO.4.8~ KD37~', no: 'RP.9.1.2 RP.3.5.1~ KM14722~', da: 'BH.0.K6', de: 'g.2.2', by: 'a.1.1.4~', nw: 'BG.6.4.2~ SU.1.1.s1~', sn: 's.2.2.3.1', tx: 'PK4.I.C.7 HE.1.3.E~ HE.K.4.A~', es: 'F2.HC.4.GP3.1', fi: 'YM.1-2.T10~', fr: 'EV.M5.2.2 EV.M5.2.3~', pt: 'EI03EO03', sv: 'F.4.5 LPFO.2.1.2 LPFO.2.2.4~ SO.1-3.1.3~', en: 'P-SE 3 P-SE 7~' },
  'K:being-in-love': { d: 'The child says what belongs to being in love, sees couples of every kind, judges true and false and learns to ask before touching someone.', x: 'being in love',
    nl: 'k.OJW.3.3 k.OJW.3.2~ k.OJW.3.4~ KD38~', no: 'RP.9.2.6 RP.9.2.5~ KM14727~', da: 'BH.0.K6~ SSF.3.K2~', de: 'g.2.5 g.2.2~', by: 'a.2.2.1~ b.2.1.1~', nw: 'BG.1.6.3~ SU.2.2.s1~', sn: 's.2.2.3.2 s.2.2.3.1~', tx: 'HE.K.9.C~ PK4.I.A.1~', es: 'F2.HC.1.GP2.3~ F3.ENS.8.G1.1~', fi: 'YM.1-2.S2~', fr: 'EV.M5.2.1 EV.CE1.2.4~ EV.CE2.2.1~', pt: 'EI03EO06~', sv: 'F.4.5 LPFO.2.2.1 SO.1-3.1.3~', en: 'P-SE 6~ NHES.4.2.4~' },
  'K:make-it-together': { d: 'The child chooses with a small group what to make, shares the tasks, makes it and looks back.', x: 'planning and making something with a group',
    nl: 'k.SEO.5.1 k.SEO.5.3 k.SEO.5.8 k.SEO.5.2~ k.SEO.5.4~ k.SEO.5.9 k.OJW.2.5 KD37~ KD55~', no: 'RP.3.6.1 RP.9.7.1~ RP.9.3.2~', da: 'BH.0.K6', de: 'g.2.2', by: 'a.1.1.1~', nw: 'BG.4.2.2~ BG.7.1.6~ SU.1.1.s2~', sn: 's.2.2.3.1', tx: 'PK4.I.C.4 PK4.I.C.2 SS.K.15.A~', es: 'F2.HC.5.GP2.2 F2.HC.5.GP2.1', fi: 'YM.1-2.S2~ YM.1-2.T9~', fr: 'C1.0.3 C1.0.4 C1.0.2~ EV.M5.3.3', pt: 'EI03EO03', sv: 'F.4.10 F.4.3~ LPFO.2.2.4 LPFO.2.3.3~', en: 'P-SE 4 D2.Civ.11.K-2' },
  'K:my-groups': { d: 'The child draws the groups it belongs to (home, class, club) and says who helps or leads there.', x: 'the groups a child belongs to',
    nl: 'k.SEO.11.4 k.OJW.2.9 k.OJW.5.1~ KD36~', no: 'RP.9.7.8~ KM14722~', da: 'BH.0.K6~', de: 'g.2.2', by: 'a.1.1.i2~', nw: 'SU.1.3.s1~', sn: 's.2.2.3.1', tx: 'SS.K.8.A~ PK4.I.C.2~', es: 'F2.HC.1.GP3.1~ F3.ENS.5.G1.1~', fi: 'YM.1-2.S2~', fr: 'C1.0.1~ C1.0.7~', pt: 'EF01HI03~ EF02HI01~', sv: 'F.4.5~ LPFO.2.2.1~', en: 'P-SE 11 D2.Civ.1.K-2~' },
  'K:by-accident-or-on-purpose': { d: 'The child judges whether something happened by accident or on purpose, chooses the sentence that helps and draws how it is made good again.', x: 'telling an accident from an intention and making good',
    nl: 'k.SEO.12.5 k.SEO.14.3 k.SEO.7.2~ KD37', no: 'RP.1.1.2 RP.9.6.3 KM14591~', da: 'BH.0.K6', de: 'g.2.2', by: 'a.1.1.2~ a.1.1.1~', nw: 'BG.6.4.2 SU.1.1.s1~', sn: 's.2.2.3.1', tx: 'HE.K.3.F PK4.I.C.6 PK4.I.C.5~', es: 'F2.HC.5.GP1.2~', fi: 'YM.1-2.T10~', fr: 'C1.0.9 EV.CP.2.3~', pt: 'EI03EO07', sv: 'F.4.3~ F.4.5~ LPFO.2.1.3 LPFO.2.3.2', en: 'P-SE 7 P-SE 5~' },
  'K:if-i-choose-this': { d: 'The child says what happens next, matches an act to its consequence, puts pictures in order and makes a choice of its own.', x: 'the consequence of an own choice',
    nl: 'k.SEO.13.3 k.SEO.13.5 k.SEO.9.8 k.SEO.13.4~ KD35~', no: 'RP.3.4.1 RP.1.5.2~', da: 'BH.0.K6~', de: 'g.2.2', nw: 'BG.8.2.2~', sn: 's.2.2.3.1~', tx: 'SS.K.15.B~', es: 'F2.HC.5.GP1.2 F3.ENS.14.G1.2~', fi: 'YM.1-2.S6~', fr: 'EMC.CP.2.4~ C1.5.1.M5.7~', it: 'TEC.5.8~', sv: 'LPFO.2.3.2 F.1.1~', en: 'P-ATL 4~ D2.Eco.2.K-2~' },
  'K:rules-at-home-school-street': { d: 'The child sorts rules by home, school and street, finds the ones that hold at home and at school and draws a rule of its own.', x: 'the rules of different places',
    nl: 'k.SEO.6.3 k.OJW.5.2 k.SEO.6.1 KD37 KD35~', no: 'RP.9.6.3 RP.3.3.1', da: 'BH.0.K6', de: 'g.2.3~ g.0.3', by: 'a.1.1.3~', nw: 'BG.4.5.1~ SU.1.1.s2~ SU.4.3.s2~', sn: 's.2.2.3.4~ s.2.1.3.3~ SU.1-2.1.1.3~', tx: 'SS.K.7.B SS.K.7.A~ SS.1.10.B~', es: 'F2.HC.5.GP1.3~ F3.ENS.12.G1.1~', fi: 'YM.1-2.T8~', fr: 'C1.0.1~ C1.0.8~ EMC.CP.2.1~', pt: 'EF01HI04~ EF01GE04~', sv: 'F.4.2 LPFO.2.2.4 SO.1-3.1.4~ SO.1-3.1.5~', en: 'D2.Civ.3.K-2~ D2.Civ.12.K-2~' },
  'K:moving-house': { d: 'The child puts a move in order, says what comes along and how it feels, and draws the old and the new house.', x: 'a move to another house',
    nl: 'k.OJW.6.2 k.REK.13.4 k.SEO.6.4~ k.SEO.1.2~', no: 'RP.9.7.5~', de: 'g.2.2~', nw: 'SU.1.3.s1~', sn: 's.2.2.3.1~', tx: 'SS.K.14.A', es: 'F3.ENS.18.G1.1~', fr: 'C1.5.1.M5.7', it: 'STO.3.4~', pt: 'EF02HI03~', sv: 'F.4.6~ LPFO.2.2.8~ SO.1-3.1.1~', en: 'D2.His.1.K-2 D2.Geo.7.K-2~' },
  'K:free-time': { d: 'The child says for what one goes to which place in the neighbourhood, asks four children what they like and draws an outing.', x: 'the places for free time in the neighbourhood',
    nl: 'k.OJW.6.4 k.OJW.6.1~ k.SEO.3.2~ KD47~', no: 'RP.9.7.3', by: 'a.2.2.4~ a.2.2.i2~', nw: 'BG.7.4.4~ SU.1.3.s1~ SU.4.2.s1~', sn: 's.2.2.3.2~', tx: 'SS.K.13.C', es: 'F3.ENS.1.G1.2~', fr: 'C1.5.2.M5.14~', it: 'GEO.3.7~', pt: 'EF01GE03~', sv: 'F.4.6 LPFO.2.2.13~', en: 'D2.Geo.6.K-2~' },
  'K:our-country-on-the-map': { d: 'The child colours the Netherlands on a map, finds its shape and its place in Europe and puts bed, house, country and earth in order from small to large.', x: 'the Netherlands on the map of Europe',
    nl: 'k.OJW.12.2 k.OJW.14.2~ KD50', no: 'RP.9.7.8 KM14718~', by: 'b.5.1.i3~', nw: 'BG.7.3.5~ SU.4.1.k3~', sn: 's.2.6.3.3~', tx: 'SS.K.3.C PK4.VII.C.2 SS.2.4.A~', fi: 'YM.1-2.T13~', fr: 'C1.5.2.M5.6~', it: 'GEO.5.2~', sv: 'F.4.6~ F.3.3~ LPFO.2.2.18~ SO.1-3.3.3~ SO.1-3.4.2~', en: 'D2.Geo.2.K-2~ D2.Geo.3.K-2~' },

  // ---- the Dutch world, class 3 (nl-world-3): nature, water, the map ----
  '3:meadow-birds': { d: 'The child matches the wings, legs, bill and feathers of the godwit to their use, puts its year in order, compares two farms in a table and explains where the bird breeds best.', x: 'the life of the godwit in the wet meadow',
    nl: 'KD40 KD41 KD39', no: 'KM13825 KM13817 KM13819~ KM13827~', da: 'NT.4.K4 NT.4.K3~', by: 'b.3.1.2 b.3.1.4~ a.3.1.3^', nw: 'SU.3.1.k1 SU.3.1.k2 SU.3.1.k3', sn: 'SU.3.3.3~ SU.1-2.3.1.2^', tx: 'SCI.3.13.A', es: 'F4.ENS.1.G3.2~ F4.SPC.6.G3.1~', fi: 'YM.3-6.T15 YM.3-6.S5~', fr: 'ST.CE2.V7 ST.CE2.V10 ST.CE1.V6^', it: 'SCI.3.11~ SCI.3.7~', pt: 'EF03CI04', sv: 'NO.1-3.1.1 NO.1-3.1.2 NO.1-3.1.3~', en: '3-LS4-3 3-LS4-4~ 4-LS1-1~' },
  '3:wadden-sea-tides': { d: 'The child tells low from high water in the Wadden Sea, matches its animals, reads a tide table and plans a walk with it, with a reason for the time.', x: 'the tides and the animals of the Wadden Sea',
    nl: 'KD40 KD50~', no: 'KM13825~ KM13817~ KM13819~', da: 'NT.4.K2~ NT.4.K4~', by: 'b.3.1.2~', nw: 'SU.3.1.k1~ SU.3.2.k5~', sn: 'SU.4.3.3.2~', tx: 'SCI.3.13.A~', es: 'F4.ENS.1.G3.2~', fi: 'YM.3-6.T15 YM.3-6.S5~', fr: 'ST.CE2.V7', it: 'SCI.5.7~ SCI.3.11~', pt: 'EF03CI04~', sv: 'NO.1-3.1.1~ NO.1-3.3.2~', en: '3-LS4-3~ RI.3.7~' },
  '3:drinking-water': { d: 'The child puts the way of water from the rain to the tap in order, reckons litres, tells the water company from the water board and explains why paint in the ditch is bad.', x: 'the way of drinking water from the ground to the tap',
    nl: 'KD39 KD44~ KD48~', no: 'KM13820 KM13828~', da: 'NT.4.K3', by: 'b.3.3.4 b.3.3.3~ b.1.1.i3~', nw: 'SU.2.1.k1~ SU.3.2.k2~', sn: 'SU.1-2.4.7^ SU.4.3.4~', tx: 'SCI.3.11.A~ SCI.1.11.C^', es: 'F4.ENS.2.G3.2~', fi: 'YM.3-6.S6~ YM.1-2.S5^', fr: 'ST.CE2.V10~ EMC.CE2.1.2~', it: 'SCI.5.7~ GEO.3.7~', pt: 'EF03GE09 EF03GE10~', sv: 'TK.1-3.1.1 SO.1-3.3.1~ NO.1-3.4.2~', en: '5-ESS3-1~' },
  '3:dutch-provinces': { d: 'The child finds the twelve provinces of the Netherlands on the map, writes their names and says where one lies.', x: 'the provinces of the Netherlands; where it names such things, it names those of its own country',
    nl: 'KD50', no: 'KM14672~ KM14718^', da: 'NT.4.K2~', by: 'b.5.1.2~', nw: 'SU.4.1.k3~', tx: 'SS.3.4.C~', fi: 'YM.3-6.T16', it: 'GEO.5.3~', pt: 'EF03GE06~', sv: 'SO.1-3.4.2 SO.1-3.3.3~', en: 'D2.Geo.3.3-5' },
  '3:dutch-capitals-and-waters': { d: 'The child matches the provinces of the Netherlands to their capitals and finds the large cities, rivers and waters on the map.', x: 'the cities, rivers and lakes of the Netherlands; where it names such things, it names those of its own country',
    nl: 'KD50 KD47~', no: 'KM14672~ KM14718^', da: 'NT.4.K2~', by: 'b.5.1.2~', nw: 'SU.4.1.k3~', tx: 'SS.3.4.C~', fi: 'YM.3-6.T16', it: 'GEO.5.3~', pt: 'EF03GE06~', sv: 'SO.1-3.4.2 SO.1-3.3.3~', en: 'D2.Geo.3.3-5' },
  '3:neighbours-and-europe': { d: 'The child finds the neighbours of the Netherlands and other countries of Europe with their capitals on the map and says where people pay with the euro.', x: 'the countries of Europe and their capitals',
    nl: 'KD50 KD36~ KD47~', no: 'KM14718^', da: 'NT.4.K2~', by: 'b.5.1.i3~ b.5.1.2~', nw: 'SU.4.1.k3~', tx: 'SS.3.4.C~', fi: 'YM.3-6.T16 YM.3-6.S3', it: 'GEO.5.2~', pt: 'EF03GE06~', sv: 'SO.1-3.3.3 SO.1-3.4.2', en: 'D2.Geo.3.3-5' },
  '3:kingdom-in-the-caribbean': { d: 'The child finds six islands on the map, tells the countries of the Kingdom from the special municipalities, looks up years in a table and says why the history of slavery must be known.', x: 'the Caribbean islands of the Kingdom of the Netherlands',
    nl: 'KD50 KD53 KD36~ KD47~', no: 'KM14670~ KM14595~', da: 'HIS.4.K3~', by: 'b.5.1.2~', nw: 'SU.4.2.k1~', tx: 'SS.3.4.C~ SS.3.14.D~', fi: 'YM.3-6.T16~ YM.3-6.S3~', it: 'GEO.5.2~', pt: 'EF03GE06~', sv: 'SO.1-3.3.3 SO.1-3.3.8~', en: 'D2.Geo.3.3-5~ D2.His.14.3-5~' },
  '3:polder-and-mill': { d: 'The child names the parts of a polder, puts the way from lake to land in order, reckons with heights below sea level and explains why a polder must be pumped.', x: 'how a lake became land and how a polder is kept dry',
    nl: 'KD48 KD53~ KD52~ KD44~ KD47~', no: 'KM13820 KM14672~', da: 'NT.4.K3~ HIS.4.K1~', by: 'b.5.2.3~ b.6.1.1~', nw: 'SU.4.2.k2~ SU.5.2.k2~', tx: 'SS.3.3.C SS.3.3.B~ SS.2.5.A^', fi: 'YM.3-6.S3~', fr: 'ST.CE2.V10~', it: 'GEO.3.6', pt: 'EF03GE04~', sv: 'SO.1-3.3.2 TK.1-3.1.1~', en: 'D2.Geo.5.3-5 D2.Geo.4.3-5~' },

  // ---- the Dutch world, class 3 (nl-world-3): then and now, together ----
  '3:flood-1953-delta-works': { d: 'The child reads about the flood of 1953, puts the events in order and explains when the storm barrier closes and why it is mostly open.', x: 'the flood of 1953 and the works that protect the coast',
    nl: 'KD48 KD53', no: 'KM14679~', da: 'HIS.4.K3~', by: 'b.5.2.4~', nw: 'SU.4.2.k3~ SU.6.1.k1~', tx: 'SS.3.1.A SS.3.3.A~', es: 'F4.ENS.5.G3.1~', fi: 'YM.3-6.S3~', it: 'SCI.3.7~', sv: 'SO.1-3.3.2 SO.1-3.4.4~', en: '3-ESS3-1~ D2.Geo.9.3-5~ D2.His.14.3-5~' },
  '3:war-and-liberation': { d: 'The child matches words such as occupation, resistance, hiding and liberation, puts events of 1940 to 1945 in order, reads about Anne Frank and writes what freedom is.', x: 'the Second World War in the Netherlands',
    nl: 'KD52 KD53 KD36~', no: 'KM14677~ KM14670~ KM14595~', da: 'HIS.4.K3~', by: 'b.4.3.2~', nw: 'SU.6.1.k2 SU.6.1.k1~', tx: 'SS.3.1.A~', it: 'STO.3.6~', sv: 'SO.1-3.3.9~ SO.1-3.3.8~', en: 'D2.His.14.3-5~' },
  '3:child-labour-law': { d: 'The child reads about a girl in a factory in 1870, tells then from now, reckons her hours, puts the laws of 1874 and 1901 in order and writes to the minister.', x: 'child labour in the past and the laws that ended it',
    nl: 'KD52 KD53 KD36~', no: 'KM14669 KM14670~', da: 'HIS.4.K1', by: 'b.1.1.6~', nw: 'SU.6.2.k1 SU.6.1.k2 SU.1.1.k4~', sn: 'SU.4.1.5.2~ SU.4.1.1~', tx: 'SS.3.1.A', fr: 'EV.CE2.3.2~', it: 'STO.3.8', pt: 'EF03HI12', sv: 'SO.1-3.1.2 SO.1-3.3.8~', en: 'D2.His.2.3-5 D2.Civ.12.3-5 D2.Civ.14.3-5~' },
  '3:rotterdam-port': { d: 'The child matches the jobs in the port of Rotterdam, puts the journey of a container in order, reads a graph and explains why the port lies there.', x: 'the work and the place of a large sea port',
    nl: 'KD47 KD50~', no: 'KM14729^ KM13817~', da: 'NT.4.K3~', by: 'b.5.3.1~ b.5.2.3~', nw: 'SU.5.3.k1~ SU.5.3.s2^', tx: 'SS.3.14.D', fi: 'YM.3-6.S3~', it: 'GEO.3.6~', pt: 'EF04HI07~ EF04GE08~', sv: 'SO.1-3.3.2~ SO.1-3.2.5~', en: 'D2.Geo.7.3-5' },
  '3:hunebedden': { d: 'The child names the parts of a megalith grave, puts its building in order, says what it was for and tells what we know from what we suppose.', x: 'the Stone Age and its graves',
    nl: 'KD52 KD56 KD51~ KD53~', no: 'KM14669~', da: 'HIS.4.K2~', by: 'b.4.2.i2 b.4.2.1~', nw: 'SU.6.2.k1~ SU.6.1.k3~ SU.6.3.k1~', fr: 'HG.CE2.H1.2~ HG.CE1.H3.2^', it: 'STO.3.2', sv: 'SO.1-3.3.4~ SO.1-3.3.5~', en: 'D2.His.9.3-5~ D2.His.16.3-5~' },
  '3:romans-along-the-rhine': { d: 'The child reads the map of the Roman border on the Rhine, tells Roman from Batavian life, matches words to their Latin origin, says why a river made a border and writes a letter as a soldier.', x: 'the Romans at the border on the Rhine',
    nl: 'KD52 KD53~ KD56~', no: 'KM14669~', da: 'HIS.4.K1~', by: 'b.4.2.3~', nw: 'SU.6.1.k2 SU.6.2.k1~', fr: 'HG.CE2.H2.3~ HG.CE2.H2.8~', it: 'STO.3.8~ STO.5.3~', sv: 'SO.1-3.1.2', en: 'D2.His.2.3-5~ D2.Geo.2.3-5~' },
  '3:knights-and-castles': { d: 'The child names the parts of a castle, matches its people to their work, puts the way to knighthood in order and reads an invented day in a castle.', x: 'life in a castle of the Middle Ages',
    nl: 'KD52 KD56', no: 'KM14669', da: 'HIS.4.K1~', by: 'b.4.2.3~', nw: 'SU.6.1.k2 SU.6.2.k1~', it: 'STO.3.8~', sv: 'SO.1-3.1.2', en: 'D2.His.2.3-5~' },
  '3:cycling-priority-rules': { d: 'The child reads traffic signs, says who goes first at a crossing and explains why.', x: 'signs and right of way for a child on a bicycle',
    nl: 'KD35', no: '-traffic belongs to physical education in the Norwegian plan, a subject this registry does not hold', da: 'FAE.3.K1~', by: 'b.5.3.5~ b.5.3.3~ a.5.3.3^', nw: 'SU.4.3.k2~ SU.4.3.k3~ SU.4.3.s2^', sn: 'SU.3.5.4.1 SU.4.5.5~', tx: 'HE.2.9^', es: 'F4.ENS.17.G3.1~', fi: 'YM.3-6.S2 YM.3-6.T8', fr: 'EMC.CE2.1.3~', sv: 'SO.1-3.1.5', en: 'NHES.1.5.3' },
  '3:love-and-relationships': { d: 'The child matches words such as in love, married, living together, divorced and friends to people, tells a kind remark from an unkind one and writes a kind and honest answer to a love letter.', x: 'the kinds of relationships between people',
    nl: 'KD38 KD37 KD34~', no: 'KM14594 KM14595~ KM14727^', da: 'SSF.3.K2~', by: 'a.1.1.5^ a.1.1.i2^', nw: 'SU.1.3.k4 SU.4.2.k1~', tx: 'HE.3.3.F HE.3.5.E~', es: 'F4.HC.2.G3.1~ F4.HC.8.G3.1~', fi: 'YM.3-6.S2~ YM.3-6.T10~', fr: 'EV.CE2.3.3 EV.CE2.2.6 EV.CE2.2.3~', sv: 'SO.1-3.1.3', en: 'NHES.4.5.7 NHES.4.5.4~' },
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
