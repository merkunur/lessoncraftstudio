#!/usr/bin/env node
/**
 * Search titles and descriptions of the published teaching-system pages in English and Swedish (operator 2026-12-08:
 * "best SEO possible", on new and already-indexed pages). A title or description changes only where the page clearly
 * gains: a title over 60 characters (Google cuts it, usually through the topic), a description outside 120-160
 * characters, a plan description that said what the plan is NOT ("not a full year"). Titles that fit and read well
 * are left alone (mass churn resets Google's evaluation). Slugs and URLs never change. None of these pages is in the
 * running click-rate test (docs/SEO/ctr-test-2026-11/pages.json): the script refuses to run if one ever is.
 *
 * Each text is written at its SOURCE:
 *   units + year plans      frontend/content/units/defs/<loc>.json            (then scripts/units/assemble.js)
 *   units hub               frontend/content/units/ui.sv.json
 *   curriculum pages        scripts/curriculum-pages/reviews/<loc>.review.json → pages (read by lists/build-<loc>-defs.js)
 *   curriculum hub          frontend/content/curriculum-pages/ui.<loc>.json (+ the en review's ui, which apply-review
 *                           would write back)
 *   sub packs (24 days)     scripts/sub-plans/lists/build-en-defs.js (the description template) (then the builder and
 *                           scripts/sub-plans/assemble.js)
 *   sub-plans hub           frontend/content/sub-plans/ui.en.json
 *   checks of the year/hub  frontend/content/assessments/ui.en.json
 * Idempotent: a second run changes nothing.
 *   node scripts/units/seo-teaching-pages.js [--check]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..');
const C = path.join(REPO, 'frontend', 'content');
const CHECK = process.argv.includes('--check');

// ---------------------------------------------------------------- units (titles: the topic first when it was cut)
const UNIT = {
  en: {
    'g1-add-subtract-within-10': { t: 'Addition and Subtraction Within 10: Grade 1 Lesson Plans', d: 'A four-week Grade 1 math unit: 7 lessons on adding and subtracting within 10, each with a teacher note, practice pages, and on-screen practice.' },
    'k-hearing-sounds-in-words': { t: 'Hearing Sounds in Words: Kindergarten Lesson Plans', d: 'A three-week Kindergarten unit: 7 lessons from rhyme and syllables to sound boxes and CVC words, the last two for children who know most letter sounds.' },
    'k-position-size-patterns': { t: 'Position Words, Size and Patterns: Kindergarten Lesson Plans' },
    'k-sorting-tallies-days': { t: 'Sorting, Tallies, Days of the Week: Kindergarten Math Unit', d: 'A three-week Kindergarten math unit: 5 lessons on counting each kind, tally marks, estimating, heavier and lighter, and the days of the week.' },
    'k-adding-and-taking-away-within-10': { t: 'Adding and Taking Away Within 10: Kindergarten Lesson Plans' },
    'k-putting-together-number-bonds': { t: 'Number Bonds and Partners of 10: Kindergarten Lesson Plans' },
    'k-teen-numbers-and-counting-to-100': { t: 'Teen Numbers and Counting to 100: Kindergarten Lesson Plans', d: 'A four-week Kindergarten math unit: 8 lessons on teen numbers as ten and some more, counting to 100, counting on from any number, and counting by tens.' },
    'g1-doubles-three-addends-number-walls': { t: 'Doubles and Three Addends: Grade 1 Math Lesson Plans', d: 'A five-week Grade 1 math unit: 8 lessons on doubles, near doubles, making ten, adding to subtract, true or false equations, odd and even, and three addends.' },
    'g1-hundreds-chart-skip-counting': { t: 'Hundreds Chart and Skip Counting: Grade 1 Math Lesson Plans' },
    'g1-adding-within-100': { d: 'A three-week Grade 1 math unit: 6 lessons on adding and subtracting tens, adding ones, and adding two-digit numbers with and without making a new ten.' },
    'g1-time-calendar-coins': { d: 'A four-week Grade 1 math unit: 6 lessons on time to the hour and half hour, matching clocks, the calendar, ordinal numbers, and counting coins.' },
    'g1-shapes-measuring-graphs': { d: 'A five-week Grade 1 math unit: 9 lessons on shapes, tangram puzzles, measuring length, sorting, picture and bar graphs, patterns, and halves and fourths.' },
    'g2-adding-and-subtracting-within-100': { d: 'A five-week Grade 2 math unit: 9 lessons on number lines, the hundreds chart, adding tens and ones, regrouping, and adding and subtracting in columns.' },
    'g2-add-subtract-within-1000': { t: 'Adding and Subtracting Within 1,000: Grade 2 Lesson Plans' },
    'g2-shapes-solids-symmetry': { d: 'A three-week Grade 2 math unit: 6 lessons on sorting shapes by sides; solid shapes and their faces, edges, and vertices; and a first look at symmetry.' },
    'g3-rounding-adding-subtracting': { t: 'Rounding and Regrouping Within 1,000: Grade 3 Lesson Plans', d: 'A four-week Grade 3 math unit: 7 lessons on rounding to tens and hundreds, estimating sums, regrouping, the equal sign, odd and even sums, and patterns.' },
    'g3-story-problems-all-four-operations': { t: 'One- and Two-Step Word Problems: Grade 3 Math Lesson Plans' },
    'g3-time-temperature-mass-volume': { t: 'Time, Temperature, Mass, Liquid Volume: Grade 3 Lesson Plans' },
    'g3-area-perimeter-volume': { d: 'A four-week Grade 3 math unit: 8 lessons on area, from counting squares to multiplying sides, L-shapes, perimeter with a missing side, and cubes in a solid.' },
    'g3-fractions': { d: 'A five-week Grade 3 math unit: 9 lessons on equal parts, naming fractions, fractions on a number line, comparing, equivalent fractions, and whole numbers.' },
    'g3-shapes-and-data': { d: 'A four-week Grade 3 math unit: 6 lessons on right angles, rectangles and squares, symmetry, scaled graphs, line plots, and measuring to the quarter inch.' },
    'k-letters-and-handwriting': { t: 'Letters and Handwriting: Kindergarten Lesson Plans' },
    'k-first-words-to-read': { t: 'First Words to Read: Kindergarten Reading Lesson Plans' },
    'k-sorting-words-telling-stories': { t: 'Sorting, Opposites, Story Order: Kindergarten Lesson Plans', d: 'A three-week Kindergarten unit: 6 lessons on sorting pictures, which one does not belong, opposites, words with two meanings, and putting a story in order.' },
    'k-reading-stories': { d: 'A Kindergarten read-aloud unit: 5 lessons on characters and setting, retelling in order, questions and answers, pictures and words, and comparing two stories.' },
    'k-draw-and-write-opinions-facts-and-stories': { d: 'Kindergarten writing lessons: say what you like best and why, draw and label a topic and write a fact, tell a small moment in order, and add a detail.' },
    'g1-sounds-spelling-syllables': { d: 'A Grade 1 unit on short-vowel words: 5 lessons on rhymes, word families, sound boxes, first, middle, and last sounds, and spelling picture words.' },
    'g1-reading-sentences-and-stories': { d: 'A three-week Grade 1 unit: 5 lessons on reading and following a sentence, missing words, mixed-up sentences, question words, and story order.' },
    'g1-reading-to-learn-informational-texts': { t: 'Reading Informational Texts: Grade 1 Lesson Plans' },
    'g2-sentences-and-grammar': { t: 'Sentences and Grammar: Grade 2 ELA Lesson Plans', d: 'A three-week Grade 2 unit: 6 lessons on capitals and end marks, nouns, verbs, and adjectives, plurals, verb forms, pronouns, and writing questions.' },
    'g2-spelling-and-word-building': { t: 'Spelling, Word Building, Word Choice: Grade 2 Lesson Plans' },
    'g2-writing-stories': { d: 'Grade 2 narrative writing lessons: describe a picture, retell a story, plan and draft a true story with time words, then revise and edit it with a partner.' },
    'g2-reading-to-learn-informational-texts': { t: 'Reading Informational Texts: Grade 2 Lesson Plans' },
    'g2-writing-to-inform': { d: 'Grade 2 informative writing lessons: an animal fact file, a plan with headings, a draft with a definition and a closing, and a class report from two books.' },
    'g2-opinion-writing-and-letters': { d: 'Grade 2 opinion writing and friendly letters: plan and draft an opinion with reasons and linking words, write a letter with commas, and capitalize names.' },
    'g3-reading-to-learn-informational-texts': { t: 'Reading Informational Texts: Grade 3 Lesson Plans', d: 'A Grade 3 informational text unit: 5 lessons on answering with evidence, main idea and key details, search tools, maps and diagrams, and cause and effect.' },
    'g3-informative-writing-and-research': { d: 'Grade 3 informative writing and research lessons: take notes from two sources, sort them under headings, introduce a topic, define words, and write a report.' },
    'k-senses-and-body': { d: 'A Kindergarten science unit: 4 lessons on the five senses, body parts, what a body needs to live, and living or not living, each with a hands-on routine.' },
    'k-sink-float-boats': { t: 'Sink or Float: Kindergarten Science Lesson Plans', d: 'A Kindergarten science and engineering unit: 4 lessons on what sinks or floats, planning a boat for a bear, building and testing it, and comparing boats.' },
    'k-sunlight-and-earth-care': { t: 'Sunlight and Earth Care: Kindergarten Science Lesson Plans' },
    'k-healthy-and-safe': { d: 'A Kindergarten health unit: 6 lessons on body care, washing hands, everyday and sometimes foods, sleep and play, trusted grown-ups, and crossing the street.' },
    'g1-weather-and-sky': { d: 'A Grade 1 science unit: 6 lessons on the forecast, the Sun, Earth, and Moon, a shadow through the day, a Moon journal, the night sky, and daylight hours.' },
    'g1-animal-bodies-homes-families': { t: 'Animal Bodies, Homes, Families: Grade 1 Science Lesson Plans', d: 'A Grade 1 science unit: 5 lessons on animal groups and coverings, body parts and their jobs, habitats, animal parents and young, and designs that copy animals.' },
    'g2-land-and-water': { d: 'A Grade 2 science unit: 4 lessons on mapping land and water, a landform model, where water is found on Earth, and a globe toss to compare water and land.' },
    'g2-plants-and-pollinators': { t: 'Plants and Pollinators: Grade 2 Science Lesson Plans' },
    'g2-habitats': { d: 'A Grade 2 science unit: 4 lessons on habitats and adaptations, a schoolyard survey, comparing desert, rain forest, and ocean, and plant habitats.' },
    'g2-healthy-choices-and-goals': { d: 'A Grade 2 health unit: 7 lessons on body, feelings, and friendships, habits, what influences choices, reading ads, setting a goal, and seeing a doctor.' },
    'g2-safe-choices-caring-friends': { d: 'A Grade 2 health unit: 4 lessons on road signs, helmets and life jackets, getting ready for sun, heat, and cold, and a class health poster.' },
    'g3-weather-and-climate': { d: 'A Grade 3 science unit: 6 lessons on weather data and graphs, seasonal weather, the water cycle, world climates, and designs that reduce weather damage.' },
    'g3-life-cycles-and-traits': { d: 'A Grade 3 science unit: 5 lessons on butterfly and frog life cycles, flowers and seeds, raising mealworms, and traits from parents and from the environment.' },
    'k-helpers-needs-wants': { t: 'Community Helpers, Needs, Wants: Kindergarten Lesson Plans', d: 'A Kindergarten social studies unit: 4 lessons on community helpers and their tools, needs and wants, making a choice, and goods and services.' },
    'k-our-country-being-fair': { t: 'Our Country and Being Fair: Kindergarten Social Studies Unit' },
    'g1-families-long-ago-and-today': { t: 'Families Long Ago and Today: Grade 1 Social Studies Unit' },
    'g1-our-country-symbols-stories': { t: 'American Symbols and Stories: Grade 1 Social Studies Unit' },
    'g1-goods-services-money': { t: 'Goods, Services and Money: Grade 1 Social Studies Unit' },
    'g2-our-class-and-community': { t: 'Our Class and Our Community: Grade 2 Social Studies Unit' },
    'g2-communities-near-and-far': { t: 'Communities Near and Far: Grade 2 Social Studies Unit' },
    'g2-history-of-our-community': { t: 'History of Our Community: Grade 2 Social Studies Unit', d: 'A Grade 2 social studies unit: 4 lessons on aunts, cousins and grandparents, two stories of the same day, an old photograph, and why a town changed.' },
    'g2-producers-consumers-money': { t: 'Producers, Consumers and Money: Grade 2 Social Studies Unit' },
    'g3-citizens-rules-and-laws': { t: 'Citizens, Rules and Laws: Grade 3 Social Studies Unit' },
    'g3-maps-world-and-state': { t: 'Maps of Our World and Our State: Grade 3 Social Studies Unit' },
    'g3-how-our-government-works': { t: 'How Our Government Works: Grade 3 Social Studies Unit', d: 'A Grade 3 social studies unit: 5 lessons on local, state and national government, the three branches, taxes, ways to decide, and a community problem.' },
    'g3-our-community-then-and-now': { t: 'Our Community Then and Now: Grade 3 Social Studies Unit', d: 'A Grade 3 social studies unit: 5 lessons on primary and secondary sources, timelines, life then and now, resources and jobs, and cause and effect in history.' },
    'p-theme-family': { t: 'Family and Home Theme Preschool Lesson Plans for One Week' },
    'p-theme-apples-fruits': { d: 'A one-week preschool apples and fruits theme: apples and other fruits at harvest, an apple from first bite to core, big and small apples, fruit or vegetable.' },
    'p-theme-community-helpers': { d: 'A one-week preschool community helpers theme: the people who help us, from firefighters to doctors and cashiers, and the tools they use in their work.' },
    'p-theme-fall-forest': { t: 'Fall and Forest Animals Theme Preschool Lesson Plans' },
    'p-theme-construction': { t: 'Construction Theme Preschool Lesson Plans for One Week' },
    'p-theme-pets': { d: 'A one-week preschool pets theme: naming pets like a cat, a parrot, and a frog, how we care for them, and how a pet is different from a wild animal.' },
    'p-theme-friendship-valentines': { d: 'A one-week preschool friendship and Valentine\'s Day theme. Being a good friend: taking turns, sharing, kind words, and making cards for people we love.' },
    'p-theme-doctors-healthy-habits': { t: 'Doctors and Healthy Habits Theme Preschool Lesson Plans', d: 'A one-week preschool doctors and healthy habits theme: visiting the doctor and the dentist, and habits that keep us healthy, like brushing teeth and sleep.' },
    'k-look-closely-and-think': { t: 'Visual Skills and Mazes: Kindergarten Critical Thinking Unit', d: 'A Kindergarten critical thinking unit: 6 lessons on same and different, spot the difference, shadow matching, mazes, grid copying, and picture grids.' },
    'g1-detective-thinking': { t: 'Logic Puzzles and Mazes: Grade 1 Critical Thinking Unit', d: 'A Grade 1 critical thinking unit: 6 lessons on counting differences, maze routes, drawing with a grid, picture analogies, 4x4 sudoku, and logic puzzles.' },
    'g2-clues-and-reasons': { t: 'Logic Puzzles and Clues: Grade 2 Critical Thinking Unit' },
    'g3-logic-lab': { t: 'Logic Grids and Sudoku: Grade 3 Critical Thinking Unit' },
  },
  sv: {
    'sv-f-ma-lage-storlek-monster': { t: 'Läge, storlek och mönster – lektionsplanering förskoleklass' },
    'sv-f-ma-antal-0-10': { t: 'Antal och siffror 0–10 – lektionsplanering förskoleklass' },
    'sv-f-ma-lagga-till-ta-bort': { t: 'Lägga till och ta bort – lektionsplanering förskoleklass' },
    'sv-f-sv-samtala-beratta': { t: 'Samtala, lyssna, berätta – lektionsplanering förskoleklass', d: 'Svenska i förskoleklass: samtalsregler, att skriva sitt namn, berättarhanden, ord i meningen, känsloord och ord på två språk. 6 lektioner, cirka tre veckor.' },
    'sv-f-sv-ord-berattande': { t: 'Ord, begrepp, berättande – lektionsplanering förskoleklass' },
    'sv-f-sv-hoglasning-boksamtal': { t: 'Högläsning och boksamtal – lektionsplanering förskoleklass', d: 'Högläsning i förskoleklass: framsidan, vem som var med, vad som hände, sagorna om tre bockar och tre björnar, fakta eller saga. 4 lektioner, cirka två veckor.' },
    'sv-f-sv-forsta-bokstavsljuden': { t: 'De första bokstavsljuden – lektionsplanering förskoleklass', d: 'Svenska i förskoleklass: bokstäverna s, o, l, a, r, i och m, de första orden att ljuda ihop samt vokaler och konsonanter. 6 lektioner, cirka tre veckor.' },
    'sv-1-ma-add-sub-0-10': { t: 'Addition och subtraktion 0–10 – lektionsplanering åk 1' },
    'sv-1-ma-talkamrater': { t: 'Talkamrater och likhetstecknet – lektionsplanering åk 1' },
    'sv-1-ma-former-monster-langd': { t: 'Former, mönster och längd – lektionsplanering åk 1' },
    'sv-1-ma-tal-0-20': { t: 'Dubbelt, hälften, udda och jämnt – lektionsplanering åk 1' },
    'sv-1-ma-add-sub-0-20': { t: 'Addition och subtraktion 0–20 – lektionsplanering åk 1' },
    'sv-1-ma-raknehandelser-0-20': { t: 'Räknehändelser och problemlösning – lektionsplanering åk 1', d: 'Matematik åk 1, ”Räknehändelser och problemlösning 0–20”: 4 lektioner om att jämföra, hitta det som saknas, ställa egna frågor samt rita och räkna.' },
    'sv-1-ma-diagram': { t: 'Sortera, tabeller och diagram – lektionsplanering åk 1' },
    'sv-1-sv-hoglasning-berattande': { t: 'Högläsning, boksamtal, berättande – lektionsplanering åk 1', d: 'Svenska åk 1: samtalsregler, boksamtal, personer i berättelser, återberättande, visa och berätta samt muntliga instruktioner. 7 lektioner, cirka tre veckor.' },
    'sv-1-sv-ord-meningar': { t: 'Läsa och skriva ord och meningar – lektionsplanering åk 1' },
    'sv-1-sv-bokstaver-ljud-2': { d: 'Svenska åk 1: n, e, t, u, f och å, ord som börjar med två konsonanter, fyra hjärteord samt stor bokstav och punkt. 5 lektioner, cirka tre veckor.' },
    'sv-1-sv-bokstaver-ljud-3': { d: 'Svenska åk 1: k, ä, v, h, j och d, hjärteorden med, vad, hon, mig och dig, en liten text att läsa med flyt och diktamen. 5 lektioner, cirka tre veckor.' },
    'sv-1-sv-bokstaver-ljud-4': { t: 'Bokstäver och ljud g, y, p, b och ö – lektionsplanering åk 1', d: 'Svenska åk 1: g, y, p, b och ö, ovanliga bokstäver, att skilja b, d och p åt, sex hjärteord, alfabetet samt lång och kort vokal. 7 lektioner, cirka tre veckor.' },
    'sv-1-sv-skriva-egna-texter': { d: 'Svenska åk 1: skriva om sig själv, en lista, en lapp och en berättelse, mellanrum, tangentbordet samt läsa upp och lägga till. 6 lektioner, cirka tre veckor.' },
    'sv-1-sv-faktatexter-lasfixare': { d: 'Svenska åk 1: berättelse eller faktatext, läsa och skriva om ett djur, rubrik och bildtext, läsfixarna och en bildinstruktion. 6 lektioner, cirka tre veckor.' },
    'sv-2-ma-tal-0-100': { t: 'Talen 0–100, tiotal och ental – lektionsplanering åk 2' },
    'sv-2-ma-langd-tid': { t: 'Längd, klockan och almanackan – lektionsplanering åk 2' },
    'sv-2-ma-multiplikation': { t: 'Multiplikation med 2, 5 och 10 – lektionsplanering åk 2' },
    'sv-2-ma-rutnat-programmering': { t: 'Rutnät, programmering och skala – lektionsplanering åk 2' },
    'sv-2-sv-ordkunskap': { t: 'Ordkunskap och alfabetisk ordning – lektionsplanering åk 2' },
    'sv-2-sv-lasa-skriva-texter': { t: 'Läsa, förstå och skriva texter – lektionsplanering åk 2' },
    'sv-2-sv-substantiv': { t: 'Substantiv, verb och adjektiv – lektionsplanering åk 2' },
    'sv-3-ma-multiplikationstabellerna': { t: 'Multiplikationstabellerna 1–10 – lektionsplanering åk 3' },
    'sv-3-ma-mult-division': { t: 'Multiplikation och division – lektionsplanering åk 3' },
    'sv-3-ma-samband-slump-statistik': { t: 'Samband, slump och statistik – lektionsplanering åk 3' },
    'sv-3-sv-ordklasser': { t: 'Ordklasser, tempus och pronomen – lektionsplanering åk 3' },
    'sv-3-sv-stavning-ordbildning': { t: 'Stavning, ordbildning och ordval – lektionsplanering åk 3' },
  },
};
// the Swedish units written as "Lektionsplanering i …, arbetsområdet ”…”: N lektioner med lärarkommentar och
// arbetsblad till varje lektion" lose "till varje lektion" when they run over 160 characters (nothing else changes)
const SV_LONG_TAIL = ' till varje lektion';

// ---------------------------------------------------------------- year plans (placeholders {units} {weeks})
const PLAN = {
  en: {
    'plan-k-math': { t: 'Kindergarten Math Scope and Sequence with Pacing Guide', d: 'A Kindergarten math scope and sequence: {units} units in teaching order over about {weeks} weeks, with the weeks, lessons, and Common Core standards of each unit.' },
    'plan-1-math': { d: 'A Grade 1 math scope and sequence: {units} units in teaching order over about {weeks} weeks, with the weeks, lessons, and Common Core standards of each unit.' },
    'plan-2-math': { d: 'A Grade 2 math scope and sequence: {units} units in teaching order over about {weeks} weeks, with the weeks, lessons, and Common Core standards of each unit.' },
    'plan-3-math': { d: 'A Grade 3 math scope and sequence: {units} units in teaching order over about {weeks} weeks, with the weeks, lessons, and Common Core standards of each unit.' },
    'plan-k-literacy': { t: 'Kindergarten ELA Scope and Sequence with Pacing Guide', d: 'A Kindergarten ELA scope and sequence: {units} reading and writing units in teaching order over about {weeks} weeks, with each unit\'s lessons and Common Core standards.' },
    'plan-1-literacy': { t: 'Grade 1 ELA Scope and Sequence with Pacing Guide ({weeks} Weeks)', d: 'A Grade 1 ELA scope and sequence: {units} reading and language units in teaching order over about {weeks} weeks, with each unit\'s lessons and Common Core standards.' },
    'plan-2-literacy': { t: 'Grade 2 ELA Scope and Sequence with Pacing Guide ({weeks} Weeks)', d: 'A Grade 2 ELA scope and sequence: {units} reading and writing units in teaching order over about {weeks} weeks, with each unit\'s lessons and Common Core standards.' },
    'plan-3-literacy': { t: 'Grade 3 ELA Scope and Sequence with Pacing Guide ({weeks} Weeks)', d: 'A Grade 3 ELA scope and sequence: {units} reading and language units in teaching order over about {weeks} weeks, with each unit\'s lessons and Common Core standards.' },
    'plan-k-science': { t: 'Kindergarten Science Scope and Sequence with Pacing Guide' },
    'plan-1-science': { t: 'Grade 1 Science Scope and Sequence with Pacing Guide' },
    'plan-2-science': { t: 'Grade 2 Science Scope and Sequence with Pacing Guide' },
    'plan-3-science': { t: 'Grade 3 Science Scope and Sequence with Pacing Guide' },
    'plan-k-social': { t: 'Kindergarten Social Studies Scope, Sequence and Pacing' },
  },
  sv: {
    'plan-k-math': { t: 'Planering matematik förskoleklass – {weeks} veckor', d: '{units} arbetsområden i matematik för förskoleklass i den ordning de undervisas, cirka {weeks} veckor, med veckorna och lektionerna för varje arbetsområde.' },
    'plan-k-literacy': { t: 'Planering svenska förskoleklass – {weeks} veckor', d: '{units} arbetsområden i svenska för förskoleklass i den ordning de undervisas, cirka {weeks} veckor, med veckorna och lektionerna för varje arbetsområde.' },
    'plan-1-math': { t: 'Planering matematik åk 1 – {weeks} veckor', d: '{units} arbetsområden i matematik för åk 1 i den ordning de undervisas, cirka {weeks} veckor, med veckorna och lektionerna för varje arbetsområde.' },
    'plan-1-literacy': { t: 'Planering svenska åk 1 – {weeks} veckor', d: '{units} arbetsområden i svenska för åk 1 i den ordning de undervisas, cirka {weeks} veckor, med veckorna och lektionerna för varje arbetsområde.' },
    'plan-2-math': { t: 'Planering matematik åk 2 – {weeks} veckor', d: '{units} arbetsområden i matematik för åk 2 i den ordning de undervisas, cirka {weeks} veckor, med veckorna och lektionerna för varje arbetsområde.' },
    'plan-2-literacy': { t: 'Planering svenska åk 2 – {weeks} veckor', d: '{units} arbetsområden i svenska för åk 2 i den ordning de undervisas, cirka {weeks} veckor, med veckorna och lektionerna för varje arbetsområde.' },
    'plan-3-math': { t: 'Planering matematik åk 3 – {weeks} veckor', d: '{units} arbetsområden i matematik för åk 3 i den ordning de undervisas, cirka {weeks} veckor, med veckorna och lektionerna för varje arbetsområde.' },
  },
};

// ---------------------------------------------------------------- curriculum pages (by page id) and hub strings
const CURRICULUM = {
  en: {
    'ccss-math-k': { t: 'Common Core Kindergarten Math Standards Checklist', d: 'Kindergarten math standards checklist: each Common Core code with the lessons, worksheets, and activities that teach it, and the codes not yet covered.' },
    'ccss-math-g1': { d: 'First grade math standards checklist: each Common Core code with the lessons, worksheets, and activities that teach it, and the codes not yet covered.' },
    'ccss-math-g2': { d: 'Second grade math standards checklist: each Common Core code with the lessons, worksheets, and activities that teach it, and the codes not yet covered.' },
    'ccss-math-g3': { d: 'Third grade math standards checklist: each Common Core code with the lessons, worksheets, and activities that teach it, and the codes not yet covered.' },
    'ccss-ela-k': { t: 'Common Core Kindergarten ELA Standards Checklist', d: 'Kindergarten ELA standards checklist: Common Core reading, writing, and language codes with the lessons and worksheets for each, and those not yet covered.' },
    'ccss-ela-g1': { d: 'First grade ELA standards checklist: Common Core reading, writing, and language codes with the lessons and worksheets for each, and those not yet covered.' },
    'teks-math-k': { t: 'Kindergarten Math TEKS Checklist with Lessons and Worksheets' },
    'teks-elar-g1': { d: 'First grade ELAR TEKS checklist for Texas: each reading and language arts expectation with the lessons and worksheets that teach it, and those not yet covered.' },
    'teks-elar-g2': { d: 'Second grade ELAR TEKS checklist for Texas: each reading and language arts expectation with the lessons and worksheets that teach it, and those not yet covered.' },
  },
  sv: {
    'lgr22-matematik-13': { t: 'Centralt innehåll matematik åk 1–3 (Lgr22) med lektioner', d: 'Det centrala innehållet i matematik för åk 1–3 enligt Lgr22, kunskapsområde för kunskapsområde, med våra lektioner och arbetsblad och hur mycket de täcker.' },
  },
};
const HUB = [
  // [file under frontend/content, key, text]
  ['units/ui.sv.json', 'hubMetaTitle', 'Lektionsplanering F–3: matematik och svenska med arbetsblad'],
  ['curriculum-pages/ui.en.json', 'hubMetaTitle', 'K-3 Standards Checklists: Common Core and TEKS by Grade'],
  ['curriculum-pages/ui.en.json', 'hubMetaDescription', 'Standards checklists for kindergarten through third grade: Common Core math and ELA and the Texas TEKS, each code with our lessons and worksheets for it.'],
  ['curriculum-pages/ui.sv.json', 'hubMetaDescription', 'Översikter över det centrala innehållet i Lgr22 för åk 1–3: varje kunskapsområde med våra lektioner och arbetsblad och hur många punkter lektionerna täcker.'],
  ['sub-plans/ui.en.json', 'hubMetaDescription', 'Emergency sub plans by grade: days of review for the start, middle, and end of the year, each with a worksheet for every block and a script for the substitute.'],
  ['assessments/ui.en.json', 'hubMetaTitle', 'K–3 Unit Assessments: Pre and Post Tests in Math and Reading'],
  ['assessments/ui.en.json', 'yearPageMetaTitle', '{grade} {subject} Assessments: Beginning to End of Year'],
];
// apply-review.js writes the en review's ui back into ui.en.json: it carries the same hub description
const REVIEW_UI = [['en', 'hubMetaDescription', 'curriculum-pages/ui.en.json']];

// ---------------------------------------------------------------- sub packs: the description template of the builder
const SUB_BUILDER = path.join(REPO, 'scripts', 'sub-plans', 'lists', 'build-en-defs.js');
const SUB_FROM = "const metaDescription = 'No-prep emergency sub plans for ' + P.lower + ' in ' + G.word.toLowerCase() + ': ' + day.length + ' review blocks in ' + G.blocks + ', with a script for the guest teacher.';";
const SUB_TO = "const metaDescription = 'Day ' + (i + 1) + ' of no-prep ' + G.word.toLowerCase() + ' sub plans for ' + P.lower + ': ' + day.length + ' review blocks in ' + G.blocks + ', with a script for the sub.';";

// ---------------------------------------------------------------- helpers
const bad = [];
const changes = [];
const readText = (f) => fs.readFileSync(f, 'utf8');
// nothing is written until every text has passed: the writes wait in this list
const pending = [];
function writeJson(f, raw, obj) {
  const indent = (/^\{\r?\n(\s+)"/.exec(raw) || [, ' '])[1];
  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  let out = JSON.stringify(obj, null, indent);
  if (eol === '\r\n') out = out.replace(/\n/g, '\r\n');
  out += raw.endsWith('\n') ? eol : '';
  if (out !== raw) pending.push([f, out]);
}
const FREE = { en: /\bfree\b/i, sv: /(?<![\p{L}])(gratis|kostnadsfri\w*)(?![\p{L}])/iu };
const NEGATIVE = { en: /not a full year|not the whole/i, sv: /inte ett helt läsår/i };
const sample = (n) => String(n).replace('{units}', '8').replace('{weeks}', '28');
function checkText(loc, who, t, d) {
  if (t != null) {
    const s = sample(t);
    if (s.length > 60) bad.push(loc + ' ' + who + ': title has ' + s.length + ' characters: ' + s);
    if (FREE[loc].test(t)) bad.push(loc + ' ' + who + ': title says free');
  }
  if (d != null) {
    const s = sample(d);
    if (s.length < 120 || s.length > 160) bad.push(loc + ' ' + who + ': description has ' + s.length + ' characters: ' + s);
    if (FREE[loc].test(d) || NEGATIVE[loc].test(d)) bad.push(loc + ' ' + who + ': description says free or what the page is not');
  }
}
function set(loc, who, obj, key, next) {
  if (obj[key] === next) return;
  changes.push(loc + ' ' + who + ' ' + key + '\n    - ' + obj[key] + '\n    + ' + next);
  obj[key] = next;
}

// ---------------------------------------------------------------- the click-rate test: never touch its pages
const ctr = JSON.parse(readText(path.join(REPO, 'docs', 'SEO', 'ctr-test-2026-11', 'pages.json')));
const ctrUrls = new Set(ctr.pairs.flatMap((p) => [p.change.url, p.control.url]));
const TEACHING = /\/(units|curriculum|sub-plans|assessments)\//;
for (const u of ctrUrls) if (TEACHING.test(u)) bad.push('the click-rate test holds a teaching page (' + u + '): refused');

// ---------------------------------------------------------------- units and plans
for (const loc of ['en', 'sv']) {
  const f = path.join(C, 'units', 'defs', loc + '.json');
  const raw = readText(f);
  const defs = JSON.parse(raw);
  const ids = new Set(defs.units.map((u) => u.id));
  for (const id of Object.keys(UNIT[loc])) if (!ids.has(id)) bad.push(loc + ' unit ' + id + ': no such unit');
  for (const u of defs.units) {
    const m = UNIT[loc][u.id] || {};
    if (m.t) { checkText(loc, 'unit ' + u.id, m.t, null); set(loc, 'unit ' + u.id, u, 'metaTitle', m.t); }
    if (m.d) { checkText(loc, 'unit ' + u.id, null, m.d); set(loc, 'unit ' + u.id, u, 'metaDescription', m.d); }
    if (!m.d && loc === 'sv' && u.metaDescription.length > 160 && u.metaDescription.includes(SV_LONG_TAIL)) set(loc, 'unit ' + u.id, u, 'metaDescription', u.metaDescription.replace(SV_LONG_TAIL, ''));
    if (u.status === 'live') checkText(loc, 'unit ' + u.id, u.metaTitle, u.metaDescription);   // every live unit fits afterwards
  }
  const titles = defs.units.map((u) => u.metaTitle);
  if (new Set(titles).size !== titles.length) bad.push(loc + ': two units share a title');
  const pids = new Set(defs.plans.map((p) => p.id));
  for (const id of Object.keys(PLAN[loc])) if (!pids.has(id)) bad.push(loc + ' plan ' + id + ': no such plan');
  for (const p of defs.plans) {
    const m = PLAN[loc][p.id] || {};
    if (m.t) set(loc, 'plan ' + p.id, p, 'metaTitle', m.t);
    if (m.d) set(loc, 'plan ' + p.id, p, 'metaDescription', m.d);
    checkText(loc, 'plan ' + p.id, p.metaTitle, p.metaDescription);
  }
  writeJson(f, raw, defs);
}

// ---------------------------------------------------------------- curriculum pages: the review's page names
for (const loc of ['en', 'sv']) {
  const f = path.join(REPO, 'scripts', 'curriculum-pages', 'reviews', loc + '.review.json');
  const raw = readText(f);
  const review = JSON.parse(raw);
  const built = JSON.parse(readText(path.join(C, 'curriculum-pages', 'defs', loc + '.json'))).pages;
  review.pages = review.pages || {};
  for (const [id, m] of Object.entries(CURRICULUM[loc])) {
    const page = built.find((p) => p.id === id);
    if (!page) { bad.push(loc + ' curriculum ' + id + ': no such page'); continue; }
    checkText(loc, 'curriculum ' + id, m.t || null, m.d || null);
    const entry = review.pages[id] = review.pages[id] || {};
    if (m.t) set(loc, 'curriculum ' + id, entry, 'metaTitle', m.t);
    if (m.d) set(loc, 'curriculum ' + id, entry, 'metaDescription', m.d);
  }
  for (const [l, key, uiFile] of REVIEW_UI) if (l === loc && review.ui && review.ui[key] != null) set(loc, 'curriculum review ui', review.ui, key, HUB.find((h) => h[0] === uiFile && h[1] === key)[2]);
  writeJson(f, raw, review);
}

// ---------------------------------------------------------------- hub strings
const byFile = new Map();
for (const [file, key, text] of HUB) {
  const loc = /\.sv\.json$/.test(file) ? 'sv' : 'en';
  if (/MetaTitle/.test(key)) checkText(loc, file + ' ' + key, text.replace('{grade}', 'Kindergarten').replace('{subject}', 'Reading'), null);
  else checkText(loc, file + ' ' + key, null, text);
  if (!byFile.has(file)) { const raw = readText(path.join(C, file)); byFile.set(file, { raw, obj: JSON.parse(raw) }); }
  const { obj } = byFile.get(file);
  if (obj[key] == null) { bad.push(file + ': no key ' + key); continue; }
  set(loc, file, obj, key, text);
}
// the rendered titles and descriptions of the checks of the year (every grade and subject)
{
  const ui = byFile.get('assessments/ui.en.json').obj;
  for (const g of ['K', '1', '2', '3']) for (const s of ['math', 'literacy']) {
    const t = ui.yearPageMetaTitle.replace('{grade}', ui['yearGrade_' + g]).replace('{subject}', ui['yearSubject_' + s]);
    checkText('en', 'check of the year ' + g + ' ' + s, t, ui['yearMeta_' + g + '_' + s]);
  }
  for (const k of Object.keys(ui).filter((x) => x.startsWith('placeMetaTitle_'))) checkText('en', k, ui[k], ui['placeMeta_' + k.slice('placeMetaTitle_'.length)]);
}

// ---------------------------------------------------------------- sub packs
{
  const raw = readText(SUB_BUILDER);
  if (raw.includes(SUB_FROM)) { changes.push('en sub packs: the description template of scripts/sub-plans/lists/build-en-defs.js'); pending.push([SUB_BUILDER, raw.replace(SUB_FROM, SUB_TO)]); }
  else if (!raw.includes(SUB_TO)) bad.push('scripts/sub-plans/lists/build-en-defs.js: the description template is neither the old one nor the new one');
  // what the template writes for the longest and the shortest day
  for (const grade of [['kindergarten', 'letters and sounds, writing, and math'], ['first grade', 'reading, word work, writing, and math'], ['second grade', 'reading, word work, writing, and math'], ['third grade', 'reading, writing, math, and science']]) {
    for (const lower of ['the start of the year', 'the middle of the year', 'the end of the year']) checkText('en', 'sub pack ' + grade[0] + ' ' + lower, null, 'Day 2 of no-prep ' + grade[0] + ' sub plans for ' + lower + ': 8 review blocks in ' + grade[1] + ', with a script for the sub.');
  }
}

for (const [file, { raw, obj }] of byFile) writeJson(path.join(C, file), raw, obj);
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
if (!CHECK) for (const [f, out] of pending) fs.writeFileSync(f, out);
if (process.argv.includes('--verbose')) console.log(changes.join('\n'));
if (CHECK) { console.log(changes.length ? 'seo-teaching-pages: ' + changes.length + ' texts would change' : 'seo-teaching-pages: current'); process.exit(changes.length ? 1 : 0); }
console.log('seo-teaching-pages: ' + changes.length + ' texts written');
