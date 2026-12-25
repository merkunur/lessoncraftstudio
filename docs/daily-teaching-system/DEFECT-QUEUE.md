# Defect queue

Written 24 December 2026, when Swedish, French, Norwegian and Dutch were closed: only what is still open. The old text stays in git.

**Rules.** A defect in an existing page is written here, not corrected one round at a time; the worksheet pages of a language are renewed in one
batch at the end of that language's own session (PLAN §0 rule 7). Pictures and words are corrected AT THE SOURCE, then every page that shows them
is renewed (TRAPS.md "Republish"). Content that teaches something FALSE is corrected the same day.
One line per defect: language · page or picture · what is wrong · the correction.

## 1. Small things in the closed languages (nothing here teaches something false)
- sv · 13 pages of the retired apps say « Sfär » for « klot » (shapes theme); app pages are never regenerated.
- all · older printables still carry the credit line "Made with LessonCraftStudio.com" in English (new ones carry it in the language, 22 December).
- Held until a member of the group has read them: 15 Norwegian pages about the Sami and the national minorities (`stage-p/HELD-MINORITIES.md`). Operator 2026-12-24: sv, fr, no and nl count as COMPLETE without them; they stay offline until read.

## 3. German session
- One plan per Land, each one school year (Mathe 2: 43 weeks, 3: 46; Deutsch 46, 58, 62; Sachunterricht 47 to 50).
- 41 sheets stand in a unit above their class (Mathe 2: 21, Deutsch 2: 15, Sachunterricht 5); G1-965 in Klasse 1 to 3; G2-975, 977, 978 in Klasse 3.
- Kita units hand out 47 sheets that ask the child to read or write (K-324 31, others 16): `closing/kita-read-write.tsv`. Take the easy page, or a
  direction for the ear. K-213: the easy page only.
- New pages wanted: K-347 easy vehicles, K-351 level 3, K-258 level 1.
- Some Sachunterricht types have the same page at all levels (not measured yet).

## 4. English and German checks and substitute lessons (one build, no new content)
- 208 read-aloud cards without a picture mark (`lists/listening-cards-without-mark.tsv`, de 112, en 96): add `listenMark` to lists/en.json and lists/de.json and
  `markSay`, `mark_*` to ui.en and ui.de, build these checks.
- Substitute lessons hand out the copy of the lesson: switch `fresh-copies.json` on for en and de, read every spoken text against its new copy.

## 4b. English
- The picture `trousers` prints the British word "Trousers"; an American child says "pants". One word in REFERENCE TRANSLATIONS/image-vocabulary.js, then
  the English pages that print it (10 list the picture; seen on word-tracing-hard-clothing-k284-222).

## 5. Swedish
- Nothing open. (K-375, long family words: no förskoleklass unit hands it out; the reviewer's change was "årskurs 1".)

## 6. Pictures to draw
- rowing boat with oars · German police officer · German fire fighter · smartphone · brown and yellow ducklings (four German books) · butterfly pupa ·
  white cherry blossom · Urkunde · hi-vis vest with stripes · Adventskranz · calf drinking · long-jumping child · Steinadler ·
  a child recording a singing child, a child typing a name into a game (K-793) · stapler, octopus, ox, ostrich, winter hat (held pages)
- About 300 live pages show an older picture and cannot be built today, mostly letter pages (K-317, K-318, G1-305) whose letter has too few
  clear pictures: `closing/pages/NOT-BUILDABLE.tsv`. The way out is more pictures per letter. The pages are not wrong.

## 7. Search only
- all · G1-110 "Domino Math" has `arrays-multiplication` in its address. Content right; advice: leave it.

- de, no, it, pt · names of the two youngest stages on the topic pages: de calls the 3-5 stage "Vorschule" and the 5-7 stage "Kindergarten" (the other way round
  in Germany); no, it, pt say "5-7" for a stage that ends at 5 or 6. The sentences are right since 24 December, the headings still carry the old names.

## 8. For the sessions of fi, da, it, es, pt
- da · G2-332: "vandpyt" has no picture any more, levels 1 and 2 do not build.
- es · palabras-que-riman-k352: description too short.
- all five · browser titles that lost the capitals of names; the nest with hens, the moose, the peach, the cone, the cube, the jaguar and the farm animals
  in black and white: add the language to the tables in `lib/colour-art.js` and `FARM_LOCALES` in `image-cache/resolve.js`; the turtle under scales (G1-205,
  the bank is corrected); the weak pictures of the old list (all have new drawings): renew the pages that show the old one.
- all five · `lib/locale-head.js`: no own head yet, the descriptions still say "free".
- **Found by the Finnish session (25 December 2026), for the other languages** (exact rows: `lcs-stage-d/stage-p/fi/<batch>/OTHER-LANGUAGES.tsv` and `fi/defects/OTHER-LANGUAGES.tsv`):
  - all ten · a glass of red wine called "glass" (theme around the house) and a cocktail (beach bw 2, scene lagoon): draw `kitchen tools/glass` and `food bw 3/glass` instead, one line per language in `lib/colour-art.js`, then renew K-231, G1-129, K-244, G2-211, K-236, K-431.
  - nl (must), de · K-956: the overlapping blocks look correctly laid; take the drawing of `_fi-math-1-k-*`.
  - nl · K-129 level 3 (red cross on red things), K-180 level 1 (gaps between the hands). de · K-180 level 1 (gaps; a table four hands long).
  - fr · K-886 level 1 (the meal can be breakfast: second right order), G1-909 level 1 (ladder and tent can be measured in centimetres).
  - toys/cards: the ace of hearts had a diamond in the middle; corrected at the source, pages show it when they are built again.
