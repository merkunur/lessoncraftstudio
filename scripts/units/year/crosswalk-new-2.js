#!/usr/bin/env node
/**
 * Daily Teaching System, 2026-12-22, second round after crosswalk-new-1.js: the 44 teaching points of the Swedish
 * world years 2 and 3 (science, technology, social studies, health) → the official goals they teach, prepare or extend,
 * in every registry of frontend/content/curricula. Read against the goal texts of framework.json and against the pages
 * themselves (sv-world-2, sv-world-3). `t` (teaches) only when the child does what the goal's verb says, in the goal's
 * own grade band; `p` (prepares) when the goal comes later or the lesson does one part of it; `e` (extends) when the
 * lesson goes beyond an earlier goal. No row = the reason. The machinery is that of crosswalk-new-1.js.
 *
 *   node scripts/daily/shared-put.js --batch=new-2 --exec -- node scripts/units/year/crosswalk-new-2.js [--check] [--only=sv,fr]
 *   then every scripts/curricula/build-*.js · scripts/curricula/gates.js (--poison)
 */
'use strict';
const { round, REASON: FIRST } = require('./crosswalk-new-1.js');
const REVIEW = 'new-2, read against the goal texts and the pages 2026-12-22';

/** what the child does in the lesson: the `why` of every row of the point */
const WHY = {
  '2:organs-in-my-body': 'The child finds the brain, the heart, the lungs, the stomach and the intestines on a picture of the body, writes their names and says what each one does.',
  '2:forest-berries': 'The child recognises five wild berries by their leaves and the place where they grow, and the two poisonous plants that are left alone.',
  '2:animal-signs-in-the-forest': 'The child reads gnawed and hacked cones, droppings and a gnawed tree, says which animal has been there, and looks for such signs outdoors and draws one.',
  '2:moving-picture-card': 'The child follows a drawing step by step, builds a card with a lever and a paper fastener, marks the turning point, moves the fastener and writes what changed.',
  '2:joining-materials': 'The child chooses glue, thread, nails, string or a fastener for joining two materials, joins two pieces, pulls to test the joint and says what can be taken apart again.',
  '2:what-rots': 'The child predicts what will rot, buries leaves, an apple core, paper and plastic, digs them up after six weeks, records it and draws how a leaf becomes soil and a new plant.',
  '2:dance-program': 'The child reads and dances a program of claps, stamps and steps in time, shortens it with a repeat, writes a program of its own and finds the bug in another.',
  '2:polar-night-midnight-sun': 'The child reads a table of the hours of sunlight in the north and the south of the country through the year, colours the bars and compares summer with winter.',
  '3:lungs-and-breathing': 'The child names the way of the air to the lungs, counts breaths at rest and after running, writes the numbers down and explains the difference.',
  '3:linnaeus': 'The child reads how Carl Linnaeus put plants in order, orders the events of his life, counts stamens as he did and explains why a plant needs one name everywhere.',
  '3:five-large-predators': 'The child names the five large predators of the country, reads a table of where they live and what they eat, and explains why there are fewer hunters than prey.',
  '3:species-that-came-back': 'The child orders how poisons in the water reached the sea eagle and the otter through the fish, and how the ban and people helped the animals back.',
  '3:improve-the-school-bag': 'The child matches the parts of a school bag to the need they meet, asks two people what is a nuisance, draws two solutions with their parts named and says why one is chosen.',
  '3:mixing-substances': 'The child predicts what happens when salt, oil and sand are mixed with water and baking soda with vinegar, mixes them, writes down the result and explains it.',
  '3:separate-a-mixture': 'The child separates paper clips, sand and salt with a magnet, water, a filter and evaporation and says which property each step uses.',
  '2:my-mental-map': 'The child draws a map of familiar places from memory, compares it with a real map and says what was left out and what became too big.',
  '2:nordic-neighbours': 'The child finds the five Nordic countries on a map and knows their flags and capitals and which of their languages are alike.',
  '2:landscapes-and-animals': 'The child finds landscapes of Sweden on a map, connects them with their animals and tells the old landscape from the county that governs.',
  '2:abraham-three-religions': 'The child reads and orders the story of Abraham and connects the Torah, the Bible and the Quran, which all tell it, with their religions.',
  '2:school-hundred-years-ago': 'The child sorts what was done in school a hundred years ago, today or both, draws the old classroom and writes what has become better and why.',
  '2:five-national-minorities': 'The child reads a table of the five national minorities and their languages, what the law protects, and writes why it matters to speak one’s own language.',
  '2:golden-rule': 'The child reads the same rule from three religions and from people without religion, finds what is alike and uses it in situations of the school day.',
  '2:when-someone-has-died': 'The child reads a calm text about a grandfather who has died, talks about the many ways grief can feel and about how to remember someone, and writes what one can say to a friend.',
  '2:land-that-rises': 'The child orders how the ice pressed the land down and how it has risen since, and explains why a mooring ring can sit in a meadow.',
  '3:landscape-types-of-sweden': 'The child finds mountain, forest, plain, archipelago, lake and river on a map of the country and tells how people use each kind of nature and why the fields lie on the plain.',
  '3:riksdag-government-king': 'The child sorts what the parliament, the government and the king do, orders how a law is made and writes why it is good that those who decide are elected.',
  '3:taxes-pay-together': 'The child sorts what is paid with taxes and what one buys oneself, reads how a town shares 100 crowns, and shares a sum between four common needs with a reason.',
  '3:megalith-graves': 'The child names the parts of a grave of large stones, reads what has been found in it and tells what the finds let us know from what we only guess.',
  '3:creation-myths-norse-greek': 'The child reads a Norse and a Greek story of how the world began, orders the events and compares the two.',
  '3:thor-gets-his-hammer-back': 'The child reads the myth of the stolen hammer, puts its events in order, matches weekdays to the gods and writes why the plan worked.',
  '3:greek-myth-icarus': 'The child reads the myth of Daedalus and Icarus, puts its events in order, explains what it wants to teach and gives an example of its own.',
  '3:human-rights-why': 'The child reads why the countries of the world wrote down the human rights in 1948, matches rights to everyday examples and writes what happens to someone without one.',
  '3:freedom-of-opinion': 'The child tells an opinion from an insult or a threat, also online, rewrites a mean sentence so that only the opinion is left, and gives an opinion with a reason.',
  '3:good-samaritan': 'The child reads the parable of the good Samaritan, puts it in order, says why the help was unexpected and tells how it could happen in a school yard.',
  '3:muhammad-and-the-quran': 'The child reads what Muslims tell about Muhammad and how the Quran came to be, orders the events and names people that both the Bible and the Quran tell of.',
  '3:dilemma-cards': 'The child reads a dilemma with more than one possible answer, writes reasons for and against each choice, listens to someone who thinks otherwise and then decides.',
  '3:emigration-to-america': 'The child orders the journey of Swedish emigrants, sorts what drove them away and what drew them, reads a letter of 1882 and writes the answer.',
  '2:water-skills': 'The child reads and orders the steps of getting used to water, names front and back position and sorts what is safe and unsafe at the pool.',
  '2:why-we-sleep': 'The child colours the hours it has slept every night for a week, compares the nights and learns what the body and the brain do while we sleep.',
  '2:playground-games': 'The child reads a card about a playground game, plays it, writes a card of its own with players, place, start, rules and end, and changes a rule so that everyone can join in.',
  '2:how-did-it-feel': 'The child chooses words for how dancing, ball games, balancing, swimming and a walk in the forest felt, tells a friend and listens to the friend’s answer.',
  '3:orienteering-schoolyard': 'The child learns the signs of an orienteering map, turns the map to fit the ground, finds the controls outdoors and counts the steps between them.',
  '3:plan-an-outing': 'The child chooses a place from a table, plans time, clothes, food, games and what to do in rain or after an accident, and sorts what one may do in nature.',
  '3:emergency-at-the-water': 'The child orders how to help somebody in the water without going in: call, lie down, reach out something long and hold on, and writes what to say to the emergency number.',
};

/** why a point has no row in a registry; a reason of the first round is used in the same words */
const REASON = {
  ...FIRST,
  PROG: 'no goal of the documents registered here for these grades names programming or dance',
  ORGANS: 'no goal of this curriculum for these grades names the brain, the heart, the lungs or the other inner organs',
  BREATH: 'no goal of this curriculum for these grades names breathing',
  LINNE: 'the Swedish botanist Linnaeus and his way of naming plants: no goal of this curriculum for these grades asks for it',
  PRED: 'the five large predators of Sweden: no goal of this curriculum for these grades asks for the animals of another country',
  SIGNS: 'no goal of this curriculum for these grades names the signs that animals leave',
  JOIN: 'no goal of this curriculum for these grades names the joining of materials',
  DESIGN: 'no goal of this curriculum for these grades asks for the improvement of an everyday object',
  NORDIC: 'the Nordic countries: no goal of this curriculum for these grades asks for the countries of another part of the world',
  LANDSCAPE: 'the old landscapes of Sweden and their animals: no goal of this curriculum for these grades asks for the regions of another country',
  REGION: 'the landscape types of Sweden: the goals of this curriculum on landscapes ask for those of its own region',
  MINOR: 'the national minorities of Sweden: no goal of the documents registered here names national minorities',
  MINOROWN: 'the national minorities of Sweden: the goal of this curriculum on a minority names the one of its own region',
  GRIEF: 'no goal of the documents registered here for these grades names death or grief',
  LAND: 'no goal of this curriculum for these grades names the ice age or the rising of the land',
  GOV: 'no goal of the documents registered here for these grades names parliament, government or elections',
  GOVOWN: 'the Swedish parliament, government and king: the goals of this curriculum on government ask for that of its own country',
  TAX: 'no goal of this curriculum for these grades names taxes or who pays for common services',
  PREHIST: 'no goal of this curriculum for these grades names the Stone Age or its graves',
  HR: 'no goal of the documents registered here for these grades names human rights',
  EMIG: 'no goal of this curriculum for these grades names emigration',
};

/** the main file of every registry: slug of the point → its goals, or `- REASON` */
const SCHOOL = {
  // Lgr22. The water, dance and outdoor points: "teaches" only for what the class does in the lesson itself.
  sv: `
organs-in-my-body: t NO.1-3.2.1
forest-berries: t NO.1-3.1.2
animal-signs-in-the-forest: t NO.1-3.1.2, NO.1-3.5.1
moving-picture-card: t TK.1-3.3.2, TK.1-3.2.1, TK.1-3.3.4
joining-materials: t TK.1-3.2.3; p TK.1-3.3.2
what-rots: t NO.1-3.5.1, NO.1-3.1.3; p NO.1-3.4.1
dance-program: t IDH.1-3.1.3, MA.1-3.2.4; p TK.1-3.3.3
polar-night-midnight-sun: t NO.1-3.1.1, MA.1-3.4.2; p NO.1-3.3.2
lungs-and-breathing: t NO.1-3.2.1, NO.1-3.5.1
linnaeus: t NO.1-3.5.2, NO.1-3.1.2
five-large-predators: t NO.1-3.1.2, NO.1-3.1.3
species-that-came-back: t NO.1-3.1.3; p NO.1-3.5.2, SO.1-3.3.1
improve-the-school-bag: t TK.1-3.3.1, TK.1-3.3.4, TK.1-3.1.1
mixing-substances: t NO.1-3.4.2, NO.1-3.5.1
separate-a-mixture: t NO.1-3.4.2, NO.1-3.4.1, NO.1-3.5.1
my-mental-map: t SO.1-3.4.3; p SO.1-3.4.2
nordic-neighbours: t SO.1-3.3.3, SO.1-3.4.2; p SV.4-6.4.4
landscapes-and-animals: t SO.1-3.3.3, SO.1-3.4.2; p NO.1-3.1.2
abraham-three-religions: t SO.1-3.3.7
school-hundred-years-ago: t SO.1-3.1.2; p SO.1-3.2.3
five-national-minorities: t SO.1-3.3.8; p SV.4-6.4.4
golden-rule: t SO.1-3.1.3; p SO.1-3.3.7
when-someone-has-died: t SO.1-3.1.3
land-that-rises: t SO.1-3.2.1
landscape-types-of-sweden: t SO.1-3.3.2, SO.1-3.3.3, SO.1-3.4.2; p SO.1-3.2.1
riksdag-government-king: t SO.1-3.3.9; p SO.1-3.2.4
taxes-pay-together: t SO.1-3.2.4, SO.1-3.3.10
megalith-graves: t SO.1-3.3.5; p SO.1-3.2.2, SO.1-3.4.1
creation-myths-norse-greek: t SO.1-3.3.6, SV.1-3.3.1
thor-gets-his-hammer-back: t SO.1-3.3.6, SV.1-3.3.1
greek-myth-icarus: t SO.1-3.3.6, SV.1-3.3.1, SV.1-3.1.2
human-rights-why: t SO.1-3.3.8
freedom-of-opinion: t SO.1-3.3.9, SO.1-3.1.4
good-samaritan: t SO.1-3.3.7, SO.1-3.1.3, SV.1-3.1.2
muhammad-and-the-quran: t SO.1-3.3.7
dilemma-cards: t SO.1-3.1.3, SV.1-3.2.1; p SV.K3.1
emigration-to-america: t SO.1-3.1.1, SO.1-3.1.2, SO.K3.1
water-skills: t IDH.1-3.3.3; p IDH.1-3.1.4, IDH.4-6.2.4
why-we-sleep: t NO.1-3.2.3, NO.1-3.5.1
playground-games: t IDH.1-3.1.2, SV.1-3.1.3
how-did-it-feel: t IDH.1-3.3.1, SV.1-3.2.1
orienteering-schoolyard: t IDH.1-3.2.1, SO.1-3.4.2; p IDH.4-6.2.1
plan-an-outing: t IDH.1-3.2.2, IDH.1-3.2.3, IDH.1-3.3.3
emergency-at-the-water: t IDH.1-3.3.3; p SO.1-3.2.4, IDH.4-6.2.4`,

  // TEKS, with the health and reading strands
  'en-tx': `
organs-in-my-body: p HE.3.1
forest-berries: p HE.2.9
animal-signs-in-the-forest: t SCI.2.1.E
moving-picture-card: t SCI.2.5.F, SCI.2.5.B
joining-materials: t SCI.2.2.D; p SCI.2.6.C, SCI.3.6.D
what-rots: t SCI.2.1.F; p SCI.3.10.B, SCI.4.12.B
dance-program: - PROG
polar-night-midnight-sun: t SCI.2.2.B; p SCI.4.9.A
lungs-and-breathing: t SCI.3.1.E; p HE.3.1
linnaeus: p SCI.3.4.A, SS.3.13.A
five-large-predators: - PRED
species-that-came-back: p SCI.3.12.B
improve-the-school-bag: t SCI.3.1.B, SCI.3.5.F
mixing-substances: t SCI.3.1.E; p SCI.4.6.B, SCI.4.6.C
separate-a-mixture: p SCI.5.6.B, SCI.3.6.A
my-mental-map: t SS.2.3.B
nordic-neighbours: p SS.2.3.A
landscapes-and-animals: p SS.2.3.A
abraham-three-religions: p SS.2.15.D
school-hundred-years-ago: t SS.2.15.D; p SS.2.16.A
five-national-minorities: - MINOR
golden-rule: t HE.2.4.A
when-someone-has-died: p HE.2.4.A
land-that-rises: - LAND
landscape-types-of-sweden: t SS.3.3.A, SS.3.3.B
riksdag-government-king: - GOVOWN
taxes-pay-together: t SS.3.7.C; p SS.3.5.B
megalith-graves: - PREHIST
creation-myths-norse-greek: p ELAR.3.9.A
thor-gets-his-hammer-back: t ELAR.3.7.D
greek-myth-icarus: t ELAR.3.7.D, ELAR.3.8.A
human-rights-why: - HR
freedom-of-opinion: t HE.3.12.B; p ELAR.3.12.C
good-samaritan: t ELAR.3.7.D; p ELAR.3.8.A
muhammad-and-the-quran: p SS.3.14.C
dilemma-cards: t SS.3.16.B
emigration-to-america: t SS.3.14.C; p SS.3.2.A
water-skills: t HE.2.9
why-we-sleep: t HE.2.2.C
playground-games: t ELAR.2.12.B
how-did-it-feel: t HE.2.3.A; p HE.3.3.G
orienteering-schoolyard: p SS.3.4.C
plan-an-outing: p HE.3.9
emergency-at-the-water: p HE.3.9; e HE.2.9`,

  // Nueva Escuela Mexicana, phases 3 and 4
  es: `
organs-in-my-body: p F4.SPC.1.G4.1
forest-berries: p F3.SPC.3.G2.2
animal-signs-in-the-forest: - SIGNS
moving-picture-card: t F3.LEN.9.G2.1
joining-materials: - JOIN
what-rots: p F4.SPC.4.G4.3
dance-program: p F3.HC.10.G2.1
polar-night-midnight-sun: p F3.SPC.16.G2.1, F4.SPC.10.G3.1
lungs-and-breathing: - BREATH
linnaeus: - LINNE
five-large-predators: - PRED
species-that-came-back: p F4.SPC.6.G3.1
improve-the-school-bag: - DESIGN
mixing-substances: t F4.SPC.8.G3.1; p F4.SPC.8.G4.1
separate-a-mixture: p F4.SPC.8.G4.1
my-mental-map: t F3.ENS.1.G2.2
nordic-neighbours: - NORDIC
landscapes-and-animals: - LANDSCAPE
abraham-three-religions: - REL
school-hundred-years-ago: p F3.ENS.16.G2.2, F3.ENS.17.G2.1
five-national-minorities: p F4.ENS.7.G3.3
golden-rule: p F3.HC.13.G2.1
when-someone-has-died: - GRIEF
land-that-rises: - LAND
landscape-types-of-sweden: p F4.ENS.6.G3.1
riksdag-government-king: - GOVOWN
taxes-pay-together: - TAX
megalith-graves: - PREHIST
creation-myths-norse-greek: p F4.LEN.25.G3.1
thor-gets-his-hammer-back: t F4.LEN.25.G3.2; p F4.LEN.25.G3.1
greek-myth-icarus: t F4.LEN.25.G3.2
human-rights-why: p F4.ENS.13.G3.2
freedom-of-opinion: p F4.ENS.14.G3.1
good-samaritan: - REL
muhammad-and-the-quran: - REL
dilemma-cards: t F4.ENS.17.G3.2
emigration-to-america: t F4.LEN.10.G3.1; e F3.ENS.18.G2.2
water-skills: t F3.HC.14.G2.1
why-we-sleep: p F3.HC.14.G2.1
playground-games: t F3.LEN.9.G2.3, F3.HC.12.G2.1
how-did-it-feel: p F3.HC.11.G2.1
orienteering-schoolyard: e F3.ENS.1.G2.2
plan-an-outing: p F4.ENS.5.G3.4
emergency-at-the-water: p F4.ENS.5.G3.4; e F3.HC.14.G2.3`,

  // the civic goals (EMC) and those on life and relations (EVAR) stand in files of their own, below
  fr: `
organs-in-my-body: p ST.CE2.S5
forest-berries: t ST.CE1.V6
animal-signs-in-the-forest: t ST.CE1.V3
moving-picture-card: t QM.3.C3; p ST.CE2.O5
joining-materials: p ST.CE2.O5
what-rots: p ST.CE2.V9
dance-program: p ST.CE2.O7
polar-night-midnight-sun: t M.CE1.82; e HG.CP.H1.3
lungs-and-breathing: t ST.CE2.S3
linnaeus: p ST.CE2.V1
five-large-predators: t QM.2.C4; p ST.CE2.V8
species-that-came-back: t ST.CE2.V10
improve-the-school-bag: t ST.CE2.O6; e ST.CE1.O1
mixing-substances: t QM.1.C3
separate-a-mixture: t QM.1.C3
my-mental-map: e HG.CP.G1.2
nordic-neighbours: - NORDIC
landscapes-and-animals: - LANDSCAPE
abraham-three-religions: - REL
school-hundred-years-ago: p HG.CE1.H3.1
five-national-minorities: - MINOR
golden-rule: - OWNFILE
when-someone-has-died: - OWNFILE
land-that-rises: - LAND
landscape-types-of-sweden: e HG.CE1.G2.3, HG.CE1.G2.5
riksdag-government-king: - GOVOWN
taxes-pay-together: - OWNFILE
megalith-graves: p HG.CE2.H1.2; e HG.CE1.H3.2
creation-myths-norse-greek: t F.CE2.8
thor-gets-his-hammer-back: t F.CE2.8
greek-myth-icarus: t F.CE2.8
human-rights-why: - OWNFILE
freedom-of-opinion: t F.CE2.23
good-samaritan: t F.CE2.8
muhammad-and-the-quran: - REL
dilemma-cards: t F.CE2.23
emigration-to-america: - EMIG
water-skills: - OWNFILE
why-we-sleep: t ST.CE1.S6, QM.2.C15
playground-games: - PE
how-did-it-feel: - OWNFILE
orienteering-schoolyard: e HG.CP.G1.7
plan-an-outing: - EMPTY
emergency-at-the-water: - OWNFILE`,

  // Fælles Mål: the goals are broad competences, so a lesson teaches one only with the child doing it
  da: `
organs-in-my-body: t NT.2.K2
forest-berries: t NT.2.K3
animal-signs-in-the-forest: t NT.2.K1, NT.2.K3
moving-picture-card: p BIL.3.K1
joining-materials: t NT.2.K1
what-rots: t NT.2.K1, NT.2.K4
dance-program: - PROG
polar-night-midnight-sun: p MAT.3.K4
lungs-and-breathing: t NT.4.K1, NT.4.K4
linnaeus: - LINNE
five-large-predators: - PRED
species-that-came-back: t NT.4.K4
improve-the-school-bag: t NT.4.K4
mixing-substances: t NT.4.K1, NT.4.K4
separate-a-mixture: t NT.4.K1
my-mental-map: t NT.2.K2
nordic-neighbours: p NT.4.K2
landscapes-and-animals: - LANDSCAPE
abraham-three-religions: - RELSUB
school-hundred-years-ago: t HIS.4.K1
five-national-minorities: - MINOR
golden-rule: - RELSUB
when-someone-has-died: p DAN.2.K4
land-that-rises: - LAND
landscape-types-of-sweden: p NT.4.K2
riksdag-government-king: - GOV
taxes-pay-together: - TAX
megalith-graves: t HIS.4.K2
creation-myths-norse-greek: t DAN.4.K1; p DAN.4.K3
thor-gets-his-hammer-back: t DAN.4.K1; p DAN.4.K3
greek-myth-icarus: t DAN.4.K3
human-rights-why: - HR
freedom-of-opinion: t DAN.4.K4
good-samaritan: t DAN.4.K3
muhammad-and-the-quran: - RELSUB
dilemma-cards: t DAN.4.K4
emigration-to-america: p HIS.4.K1, HIS.4.K2
water-skills: - PE
why-we-sleep: t SSF.3.K1
playground-games: t DAN.2.K2
how-did-it-feel: t DAN.2.K4
orienteering-schoolyard: t NT.4.K2
plan-an-outing: - EMPTY
emergency-at-the-water: p FAE.3.K2`,

  // LK20; the goals of KRLE stand in a file of their own, below
  no: `
organs-in-my-body: - ORGANS
forest-berries: p KM13810, KM13827
animal-signs-in-the-forest: p KM13810
moving-picture-card: p KM13820, KM13821
joining-materials: p KM13524
what-rots: t KM13807; p KM13815
dance-program: t KM13239
polar-night-midnight-sun: p KM13811, KM13812
lungs-and-breathing: t KM13817; p KM13832
linnaeus: - LINNE
five-large-predators: p KM13825
species-that-came-back: p KM13825
improve-the-school-bag: p KM13821, KM13525
mixing-substances: t KM13822, KM13816
separate-a-mixture: p KM13822; e KM13809
my-mental-map: t KM14718
nordic-neighbours: t KM14718; p KM14168
landscapes-and-animals: p KM14718
abraham-three-religions: - OWNFILE
school-hundred-years-ago: t KM14720
five-national-minorities: p KM14668
golden-rule: - OWNFILE
when-someone-has-died: p KM14727
land-that-rises: - LAND
landscape-types-of-sweden: p KM14672
riksdag-government-king: p KM14677
taxes-pay-together: p KM14678
megalith-graves: p KM14669
creation-myths-norse-greek: t KM14158; p KM14153
thor-gets-his-hammer-back: t KM14158; p KM14153
greek-myth-icarus: t KM14158; p KM14153
human-rights-why: t KM14670
freedom-of-opinion: t KM14160, KM14162; p KM14675
good-samaritan: t KM14158; p KM14153
muhammad-and-the-quran: - OWNFILE
dilemma-cards: t KM14162
emigration-to-america: p KM14673
water-skills: - PE
why-we-sleep: p KM13832
playground-games: t KM13239
how-did-it-feel: p KM14727
orienteering-schoolyard: e KM14718
plan-an-outing: - PE
emergency-at-the-water: - PE`,

  // the national core curriculum; T = goals, S = contents
  fi: `
organs-in-my-body: t YM.1-2.S1; p YM.3-6.S1
forest-berries: t YM.1-2.T7; p YM.1-2.S3
animal-signs-in-the-forest: t YM.1-2.S3, YM.1-2.T6
moving-picture-card: t YM.1-2.T9
joining-materials: t YM.1-2.T9, YM.1-2.T6
what-rots: t YM.1-2.T6; p YM.3-6.S5
dance-program: t MA.1-2.T12, MA.1-2.S1
polar-night-midnight-sun: t MA.1-2.T11, MA.1-2.S4; p YM.3-6.S5
lungs-and-breathing: t YM.3-6.S1, YM.3-6.T5
linnaeus: - LINNE
five-large-predators: p YM.3-6.S5
species-that-came-back: t YM.3-6.S5; p YM.3-6.S6
improve-the-school-bag: t YM.3-6.T7
mixing-substances: t YM.3-6.T18, YM.3-6.T6
separate-a-mixture: t YM.3-6.T18, YM.3-6.S5
my-mental-map: t YM.1-2.T13, YM.1-2.S3
nordic-neighbours: p YM.3-6.S3, YM.3-6.T16; e YM.1-2.T13
landscapes-and-animals: p YM.1-2.T13
abraham-three-religions: - RELSUB
school-hundred-years-ago: - PAST
five-national-minorities: - MINOR
golden-rule: - RELSUB
when-someone-has-died: p YM.1-2.S1
land-that-rises: - LAND
landscape-types-of-sweden: t YM.3-6.S3; p YM.3-6.T16
riksdag-government-king: - GOV
taxes-pay-together: - TAX
megalith-graves: - PREHIST
creation-myths-norse-greek: t AI.3-6.S2
thor-gets-his-hammer-back: t AI.3-6.S2
greek-myth-icarus: t AI.3-6.S4
human-rights-why: - HR
freedom-of-opinion: t AI.3-6.S1; p YM.3-6.S2
good-samaritan: t AI.3-6.S4
muhammad-and-the-quran: - RELSUB
dilemma-cards: t AI.3-6.T1, AI.3-6.S1
emigration-to-america: - PAST
water-skills: t YM.1-2.S2; p YM.1-2.T8
why-we-sleep: t YM.1-2.S5, YM.1-2.T15
playground-games: t MA.1-2.T12
how-did-it-feel: t YM.1-2.S5; p YM.1-2.S1
orienteering-schoolyard: t YM.3-6.T16, YM.3-6.T9
plan-an-outing: p YM.3-6.T9, YM.3-6.S4
emergency-at-the-water: t YM.3-6.S2`,

  // kerndoelen run from group 1 to 8
  nl: `
organs-in-my-body: t KD41
forest-berries: t KD40
animal-signs-in-the-forest: t KD40
moving-picture-card: t KD44; p KD45
joining-materials: t KD42, KD44
what-rots: t KD42; p KD39
dance-program: t K15.C; p KD54
polar-night-midnight-sun: t K12.A, KD46
lungs-and-breathing: t KD41
linnaeus: p KD40
five-large-predators: - PRED
species-that-came-back: p KD39
improve-the-school-bag: t KD44; p KD45
mixing-substances: t KD42
separate-a-mixture: t KD42
my-mental-map: t KD50; p K14.A
nordic-neighbours: t KD50
landscapes-and-animals: t KD50
abraham-three-religions: t KD38
school-hundred-years-ago: p KD51
five-national-minorities: - MINOR
golden-rule: t KD38; p KD37
when-someone-has-died: p KD34
land-that-rises: - LAND
landscape-types-of-sweden: t KD50; p KD47
riksdag-government-king: - GOVOWN
taxes-pay-together: - TAX
megalith-graves: t KD52; p KD51
creation-myths-norse-greek: t K2.A, K2.B
thor-gets-his-hammer-back: t K2.A, K9.A
greek-myth-icarus: t K2.A, K8.B
human-rights-why: p KD37
freedom-of-opinion: t K4.A; p KD37
good-samaritan: t KD38, K2.A
muhammad-and-the-quran: t KD38
dilemma-cards: t K4.B
emigration-to-america: p KD51
water-skills: p KD34
why-we-sleep: t KD34
playground-games: t K3.A
how-did-it-feel: t K3.B; p KD34
orienteering-schoolyard: t KD50, K14.A
plan-an-outing: p KD34
emergency-at-the-water: p KD34`,

  // Indicazioni nazionali: 3 = end of class 3, 5 = end of class 5
  it: `
organs-in-my-body: p SCI.3.10, SCI.5.9
forest-berries: p SCI.3.9
animal-signs-in-the-forest: p SCI.3.9
moving-picture-card: p SCI.3.1, TEC.5.2
joining-materials: p SCI.3.1, TEC.5.4
what-rots: p SCI.3.7, SCI.5.7
dance-program: p ITA.3.4, MAT.3.8
polar-night-midnight-sun: t SCI.3.8, MAT.3.13; p SCI.5.8
lungs-and-breathing: t SCI.3.10; p SCI.5.9
linnaeus: p SCI.5.12
five-large-predators: - PRED
species-that-came-back: p SCI.5.13
improve-the-school-bag: p TEC.5.9
mixing-substances: t SCI.3.4; p SCI.5.4
separate-a-mixture: p SCI.5.4
my-mental-map: t GEO.3.1
nordic-neighbours: p GEO.5.2
landscapes-and-animals: - LANDSCAPE
abraham-three-religions: - RELSUB
school-hundred-years-ago: t STO.3.8
five-national-minorities: - MINOR
golden-rule: - RELSUB
when-someone-has-died: - GRIEF
land-that-rises: - LAND
landscape-types-of-sweden: p GEO.5.6; e GEO.3.5
riksdag-government-king: - GOV
taxes-pay-together: - TAX
megalith-graves: t STO.3.2
creation-myths-norse-greek: t ITA.3.11
thor-gets-his-hammer-back: t ITA.3.11
greek-myth-icarus: t ITA.3.11
human-rights-why: - HR
freedom-of-opinion: p ITA.5.5
good-samaritan: t ITA.3.11
muhammad-and-the-quran: - RELSUB
dilemma-cards: t ITA.3.1; p ITA.5.5
emigration-to-america: t STO.3.6; p STO.3.2
water-skills: - PE
why-we-sleep: p SCI.5.10, SCI.3.10
playground-games: t ITA.3.4
how-did-it-feel: p ITA.3.6
orienteering-schoolyard: t GEO.3.1; p GEO.5.1
plan-an-outing: p TEC.5.11
emergency-at-the-water: - SAFE`,

  // BNCC
  pt: `
organs-in-my-body: e EF01CI02
forest-berries: t EF02CI04
animal-signs-in-the-forest: p EF03CI04
moving-picture-card: p EF03LP11
joining-materials: p EF02CI02
what-rots: p EF04CI06
dance-program: p EF15AR10, EF15AR11
polar-night-midnight-sun: t EF02MA22; p EF05CI11
lungs-and-breathing: p EF05CI06
linnaeus: - LINNE
five-large-predators: - PRED
species-that-came-back: p EF04CI04
improve-the-school-bag: - DESIGN
mixing-substances: p EF04CI01
separate-a-mixture: p EF04CI01, EF05CI01
my-mental-map: t EF02GE08
nordic-neighbours: - NORDIC
landscapes-and-animals: - LANDSCAPE
abraham-three-religions: - RELSUB
school-hundred-years-ago: p EF03HI08
five-national-minorities: - MINOR
golden-rule: - RELSUB
when-someone-has-died: - GRIEF
land-that-rises: - LAND
landscape-types-of-sweden: p EF03GE06
riksdag-government-king: - GOV
taxes-pay-together: - TAX
megalith-graves: - PREHIST
creation-myths-norse-greek: t EF35LP26
thor-gets-his-hammer-back: t EF35LP26
greek-myth-icarus: t EF35LP26
human-rights-why: p EF05HI04
freedom-of-opinion: p EF35LP15
good-samaritan: t EF35LP26
muhammad-and-the-quran: - RELSUB
dilemma-cards: p EF35LP15, EF15LP10
emigration-to-america: t EF03LP13; p EF04HI09
water-skills: - PE
why-we-sleep: p EF02GE06
playground-games: p EF03LP14
how-did-it-feel: p EF15LP13
orienteering-schoolyard: t EF03GE07
plan-an-outing: e EF01GE11
emergency-at-the-water: - SAFE`,

  // the KMK standards cover German and mathematics only
  de: `
organs-in-my-body: - KMK
forest-berries: - KMK
animal-signs-in-the-forest: - KMK
moving-picture-card: - KMK
joining-materials: - KMK
what-rots: - KMK
dance-program: - KMK
polar-night-midnight-sun: t M.5.1.2
lungs-and-breathing: t M.5.1.1
linnaeus: - KMK
five-large-predators: - KMK
species-that-came-back: - KMK
improve-the-school-bag: - KMK
mixing-substances: - KMK
separate-a-mixture: - KMK
my-mental-map: t M.4.1.1
nordic-neighbours: - KMK
landscapes-and-animals: - KMK
abraham-three-religions: - KMK
school-hundred-years-ago: - KMK
five-national-minorities: - KMK
golden-rule: - KMK
when-someone-has-died: p D.1.3.3
land-that-rises: - KMK
landscape-types-of-sweden: - KMK
riksdag-government-king: - KMK
taxes-pay-together: - KMK
megalith-graves: - KMK
creation-myths-norse-greek: t D.4.3.4, D.4.3.10
thor-gets-his-hammer-back: t D.4.3.4
greek-myth-icarus: t D.4.3.4, D.4.3.9
human-rights-why: - KMK
freedom-of-opinion: t D.1.1.3, D.1.3.3
good-samaritan: t D.4.3.4, D.4.3.9
muhammad-and-the-quran: - KMK
dilemma-cards: t D.1.1.3, D.1.3.1
emigration-to-america: t D.2.4.2
water-skills: - KMK
why-we-sleep: t M.5.1.1, M.5.1.2
playground-games: t D.2.4.3
how-did-it-feel: t D.1.3.3
orienteering-schoolyard: t M.4.1.1
plan-an-outing: - KMK
emergency-at-the-water: - KMK`,

  // LehrplanPLUS
  'de-by': `
organs-in-my-body: t HSU1/2.2.1.i1
forest-berries: t HSU1/2.3.1.9, HSU1/2.3.1.1
animal-signs-in-the-forest: p HSU3/4.3.1.1, HSU3/4.3.1.i1
moving-picture-card: t HSU1/2.6.2.3; p HSU3/4.6.1.i1
joining-materials: p HSU1/2.3.2.1
what-rots: t HSU1/2.3.2.1, HSU1/2.3.2.i1; p HSU1/2.3.2.2
dance-program: - PROG
polar-night-midnight-sun: t M1/2.4.1.2; p HSU1/2.4.1.2
lungs-and-breathing: t M3/4.4.1.1
linnaeus: - LINNE
five-large-predators: - PRED
species-that-came-back: t HSU3/4.3.1.4
improve-the-school-bag: p HSU3/4.6.2.6
mixing-substances: t HSU3/4.3.3.1, HSU3/4.3.3.i1
separate-a-mixture: p HSU3/4.3.3.i1; e HSU1/2.3.2.1
my-mental-map: t HSU1/2.5.1.5; p HSU3/4.5.1.3
nordic-neighbours: p HSU3/4.5.1.i3, HSU3/4.5.1.4
landscapes-and-animals: p HSU3/4.5.1.2
abraham-three-religions: - RELSUB
school-hundred-years-ago: t HSU1/2.4.2.i2, HSU1/2.4.2.3
five-national-minorities: - MINOR
golden-rule: - RELSUB
when-someone-has-died: p HSU1/2.2.2.1
land-that-rises: - LAND
landscape-types-of-sweden: p HSU3/4.5.1.2, HSU3/4.5.1.i3
riksdag-government-king: p HSU3/4.1.1.4
taxes-pay-together: p HSU3/4.1.1.i2, HSU3/4.1.1.i3
megalith-graves: t HSU3/4.4.2.i2; p HSU3/4.4.2.1
creation-myths-norse-greek: p D3/4.2.3.7
thor-gets-his-hammer-back: p D3/4.2.3.7, D3/4.2.4.1
greek-myth-icarus: t D3/4.2.3.7
human-rights-why: p HSU3/4.1.1.6
freedom-of-opinion: t D3/4.1.2.1
good-samaritan: t D3/4.2.3.7
muhammad-and-the-quran: - RELSUB
dilemma-cards: t D3/4.1.2.1, D3/4.1.3.3
emigration-to-america: t HSU3/4.5.3.1
water-skills: - PE
why-we-sleep: t HSU1/2.2.1.i2, M1/2.4.1.1
playground-games: p D1/2.3.2.6
how-did-it-feel: t HSU1/2.2.2.1, HSU1/2.2.2.i1, D1/2.1.3.3
orienteering-schoolyard: t HSU3/4.5.1.2; p HSU3/4.5.1.1
plan-an-outing: p HSU3/4.2.2.4
emergency-at-the-water: p HSU3/4.2.1.5, HSU3/4.2.1.i4`,

  // Lehrplan NRW: s = classes 1-2, k = 3-4
  'de-nw': `
organs-in-my-body: t SU.2.2.s2; p SU.2.2.k1
forest-berries: t SU.3.1.s2
animal-signs-in-the-forest: p SU.3.1.s1
moving-picture-card: p SU.5.1.s3
joining-materials: t SU.5.1.s2
what-rots: t SU.3.2.s2; p SU.3.2.k2
dance-program: p SU.5.1.k4
polar-night-midnight-sun: t M.4.1.g2; p SU.3.2.k5
lungs-and-breathing: p SU.2.2.k1, SU.3.2.k2
linnaeus: - LINNE
five-large-predators: - PRED
species-that-came-back: t SU.3.1.k2; p SU.3.1.k3
improve-the-school-bag: p SU.5.1.k2
mixing-substances: t SU.3.2.k5; p SU.3.2.k1
separate-a-mixture: t SU.3.2.k5; e SU.3.2.s2
my-mental-map: t SU.4.1.s1; p SU.4.1.k2
nordic-neighbours: p SU.4.1.k3
landscapes-and-animals: p SU.4.1.k1
abraham-three-religions: - RELSUB
school-hundred-years-ago: t SU.6.2.s1
five-national-minorities: - MINOR
golden-rule: - RELSUB
when-someone-has-died: p SU.1.1.s1
land-that-rises: - LAND
landscape-types-of-sweden: p SU.4.1.k1
riksdag-government-king: p SU.1.1.k3
taxes-pay-together: p SU.1.1.k2
megalith-graves: p SU.6.2.k1, SU.6.3.k1
creation-myths-norse-greek: p D.3.3.k1
thor-gets-his-hammer-back: p D.3.3.k1
greek-myth-icarus: t D.3.3.k1
human-rights-why: p SU.1.1.k4
freedom-of-opinion: p SU.1.1.k5, D.1.1.k1
good-samaritan: t D.3.3.k2
muhammad-and-the-quran: - RELSUB
dilemma-cards: t D.1.1.k1, D.1.1.k2
emigration-to-america: p SU.6.2.k1
water-skills: - PE
why-we-sleep: t SU.2.1.s1
playground-games: t D.2.2.g3
how-did-it-feel: t D.1.1.s3, SU.1.1.s1
orienteering-schoolyard: t SU.4.1.k1
plan-an-outing: - EMPTY
emergency-at-the-water: - SAFE`,

  // Lehrplan Sachsen
  'de-sn': `
organs-in-my-body: p SU.1-2.2, SU.4.2.2
forest-berries: p SU.4.3.1.1
animal-signs-in-the-forest: p SU.4.3.1.2
moving-picture-card: - TECH
joining-materials: - JOIN
what-rots: p SU.4.3.2, SU.4.3.2.1
dance-program: - PROG
polar-night-midnight-sun: t MA.1-2.4.2.1, MA.1-2.4.2.2
lungs-and-breathing: p SU.4.2.2, SU.4.2.2.1
linnaeus: - LINNE
five-large-predators: - PRED
species-that-came-back: p SU.4.3.4
improve-the-school-bag: - DESIGN
mixing-substances: t SU.3.6.1.2; e SU.1-2.4.5.2
separate-a-mixture: p SU.3.4.2.2; e SU.1-2.4.5.2
my-mental-map: p SU.3.5.1.2
nordic-neighbours: - NORDIC
landscapes-and-animals: - LANDSCAPE
abraham-three-religions: - RELSUB
school-hundred-years-ago: p SU.4.1.1
five-national-minorities: - MINOROWN
golden-rule: - RELSUB
when-someone-has-died: - GRIEF
land-that-rises: - LAND
landscape-types-of-sweden: - REGION
riksdag-government-king: - GOVOWN
taxes-pay-together: - TAX
megalith-graves: - PREHIST
creation-myths-norse-greek: p DE.3.4.3.3
thor-gets-his-hammer-back: t DE.3.4.3.3
greek-myth-icarus: t DE.3.4.3.3
human-rights-why: - HR
freedom-of-opinion: t DE.3.1.3.2
good-samaritan: t DE.3.4.3.3
muhammad-and-the-quran: - RELSUB
dilemma-cards: t DE.3.1.3.2
emigration-to-america: - EMIG
water-skills: p SU.1-2.2.5.1
why-we-sleep: t SU.1-2.2.1
playground-games: - PE
how-did-it-feel: - PE
orienteering-schoolyard: t SU.3.5.1.2
plan-an-outing: e SU.1-2.2.1.1
emergency-at-the-water: e SU.1-2.2.5, SU.1-2.2.5.1`,
};

/** files of their own: the English registry (one override per point), French civic education and life education, Norwegian KRLE */
const EXTRA = {
  'en/crosswalk-overrides.json': `
organs-in-my-body: p 4-LS1-1
forest-berries: p 2-LS4-1
animal-signs-in-the-forest: p 2-LS4-1
moving-picture-card: p K-2-ETS1-2
joining-materials: p 2-PS1-2
what-rots: p 5-LS2-1
dance-program: - PROG
polar-night-midnight-sun: e 1-ESS1-2; p 5-ESS1-2
lungs-and-breathing: p 4-LS1-1
linnaeus: - LINNE
five-large-predators: - PRED
species-that-came-back: p 3-LS4-4
improve-the-school-bag: t 3-5-ETS1-2; p 3-5-ETS1-1
mixing-substances: p 5-PS1-4
separate-a-mixture: p 5-PS1-3
my-mental-map: t D2.Geo.1.K-2
nordic-neighbours: p D2.Geo.3.K-2
landscapes-and-animals: p D2.Geo.3.K-2
abraham-three-religions: - REL
school-hundred-years-ago: t D2.His.2.K-2
five-national-minorities: - MINOR
golden-rule: p NHES.4.2.5
when-someone-has-died: p NHES.4.2.5
land-that-rises: p 2-ESS1-1
landscape-types-of-sweden: p D2.Geo.2.3-5; e D2.Geo.9.K-2
riksdag-government-king: p D2.Civ.1.3-5
taxes-pay-together: t D2.Eco.12.3-5
megalith-graves: p D2.His.9.3-5, D2.His.16.3-5
creation-myths-norse-greek: p RL.3.2
thor-gets-his-hammer-back: p RL.3.2
greek-myth-icarus: t RL.3.2
human-rights-why: - HR
freedom-of-opinion: t NHES.4.5.7; p W.3.1
good-samaritan: t RL.3.2
muhammad-and-the-quran: - REL
dilemma-cards: t W.3.1; p SL.3.1
emigration-to-america: t D2.His.14.3-5; p D2.Geo.7.3-5
water-skills: t NHES.1.2.3
why-we-sleep: t NHES.1.2.4
playground-games: - PE
how-did-it-feel: t NHES.4.2.1; p NHES.4.2.2
orienteering-schoolyard: p D2.Geo.3.3-5; e D2.Geo.2.K-2
plan-an-outing: p NHES.1.5.3
emergency-at-the-water: t NHES.4.5.3; p NHES.1.5.3`,
  'fr/crosswalk-emc-authored.json': `
golden-rule: t EMC.CE1.1.3; p EMC.CE1.1.2
when-someone-has-died: t EMC.CE1.1.1
taxes-pay-together: p EMC.CE2.1.1, EMC.CE2.1.2
water-skills: t EMC.CE1.2.2
how-did-it-feel: p EMC.CE1.1.1`,
  'fr/crosswalk-evar-authored.json': `
human-rights-why: t EV.CE2.3.1; p EV.CE2.3.2
freedom-of-opinion: p EV.CE2.2.6
emergency-at-the-water: p EV.CE2.1.4`,
  'no/crosswalk-krle-authored.json': `
abraham-three-religions: t KM14598; p KM14596
golden-rule: t KM14591; p KM14595
when-someone-has-died: t KM14592
good-samaritan: t KM14597, KM14591
muhammad-and-the-quran: t KM14598
dilemma-cards: t KM14591
how-did-it-feel: t KM14592`,
};

const NEW_2 = round({ REVIEW, WHY, REASON, SCHOOL, EXTRA });
module.exports = NEW_2;
if (require.main === module) NEW_2.main();
