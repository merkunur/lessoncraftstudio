# Defect queue

Written 24 December 2026, when Swedish, French, Norwegian and Dutch were closed: only what is still open. The old text stays in git.

**Rules.** A defect in an existing page is written here, not corrected one round at a time; the worksheet pages of a language are renewed in one
batch at the end of that language's own session (PLAN §0 rule 7). Pictures and words are corrected AT THE SOURCE, then every page that shows them
is renewed (TRAPS.md "Republish"). Content that teaches something FALSE is corrected the same day.
One line per defect: language · page or picture · what is wrong · the correction.

## 1. Small things in the closed languages (nothing here teaches something false)
- sv · 13 pages of the retired apps say « Sfär » for « klot » (shapes theme); app pages are never regenerated.
- fi · clock matching (types/_shared/clock-tasks.js, keyLab in the key): the answer key prints "11:30", the sheet and Finnish write "11.30" (G1-150 and every type with that key); check da, no, de too. Fix the source with the time formatter of the page, renew the keys in the Finnish renewal.
- fi · K-231-5 shows a red wine glass for "lasi": use the plain drinking glass (in the Finnish renewal; also the homepage specimen).
- nl de sv · the American crested woodpecker on forest pages; fr · wooden spoon: must rows of stage-p/fi/world-ks/OTHER-LANGUAGES.tsv.
- nl · English level lines of G3-071, 072, 073 shifted by one level (level 1 empty).
- all · older printables still carry the credit line "Made with LessonCraftStudio.com" in English (new ones carry it in the language, 22 December). Finnish wording in page/shell.js only since 25 December 04:34: the Finnish batches yra, yrb, yrc, yrd, yrg, yri, yrl, yrm and the 300 readers built before have the English line in the PDF and the page picture; build them again in the Finnish renewal (machine time only). da, it, es, pt still have no wording in ATTRIBUTION_BY_LOC: add it at the start of each of these languages.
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
  - no (most), nl, fr, de, sv · grade 3 language pages: right/wrong, sorting and matching rows whose answers run A-B-B-A or the same way in several copies (the shared shuffle `unpat`, `koble`, `orden`): take `_shared/native/_fi-lit-3a-jarjestys.js`; measure with `qa/fi-lit-3b-keys.js`. Types: G3-162, 262, 269, 441, 442, 654, 657, 670, 672, 676, 683, 738, 742, 743, 744, 754, 756, 759, 761, 773, 778, 837, 973, 979.
  - no, nl · grade 1 language pages: copies 4 and 5 ask the items of copies 1 to 3 again (G1-731, 732, 733, 734, 743, 749, 795, 803, 886, 964, 969; nl G1-166, 741, 964); answer in the same place in all copies (no G1-702, 714, 719, 724, 806; nl G1-495, 749; de G1-970; en G1-882, 888).
  - sv, nl, en (and camping/beach themes everywhere) · the stone is a grey mountain with a flower: draw `sachunterricht/kivi` (G1-495, 702, 714, 716, 718, 719, 736, K-542, 544).
  - all · card and scissor types with a theme (K-481, 541, 542, 544, 569, 574): an owl among the farm animals (must), a rain umbrella at the beach and in summer, a croissant in syllable pages; K-537 says "if the pictures rhyme"; sv, no: white and red ambulance.
  - sv, no, da · K-535: tick and cross for same / not the same; use the words.
  - fr, no, sv, nl · scenes of the preschool language batches: faces of 4 mm where the child must read the feeling.
  - grade 2 language pages (languages in `fi/lit-2/OTHER-LANGUAGES.tsv`): order tasks with two right orders (G2-741), a table of contents in the order of the alphabet (G2-879), "be quiet" without a finger on the lips (G2-979), handwriting samples cut off (G2-929), vests put on after rowing out (G2-712), a second word that fits the gap (G2-005, G2-706).
  - G1-581 de, no, sv, nl: the cricket is drawn as a beetle. G3-294 de, fr: a child's body weight is school work. sv preschool: an American cinnamon roll for the kanelbulle. de: rhyme bank classes eis, at, ier, opf have one member.
  - activity names in English capitals (2026-12-25; fi, 8 names, repaired at the source): fr about 16, es 14, it 12, da 12, nl 5, pt 43 names in `mini tools/*-activities.json` page_title, each in the session of its language (de = nouns, right).
  - all · G1-209, 219, 220, 221, 222 (fact family houses): a two-digit part touches the roof line; repair `roof()` in types/g1/G1-209-fact-families.js, pages in the end batch.
  - all except fi · G1-155 "Two Are Missing!": the instruction says "from each picture", but four pictures are offered and two are needed; say "from the right picture to each empty box; not all pictures are needed" (fi repaired 2026-12-25).
  - fi (look in de, fr, nl, no, sv too) · G2-472 (money): the label "1 € 20 snt" is wider than its frame and touches the edge (rahalaskut-g2472, task 4); wider frame or smaller type for euro-and-cent labels.
  - fi · G3-376 easy and hard ("Onni piirtää 3 ryhmää", "Oliver näkee 4 ryhmää … rannekelloa"): stories nobody lives; better "Pöydällä on 4 rasiaa. Jokaisessa rasiassa on … rannekelloa." · G3-374 easy: "tiaraa" → "pipoa" (an everyday word).
  - fi · "rengasta" (circle) where the sister pages say "ympyröi": kuvasarjat-g1402, kuvasarjat-g1003-6, five copies of G1-397 · g1166: column label "monta" → "useita".
  - fi · the library picture snail (with a shell) is called "etana" on live pages; an etana has no shell, the animal with one is a kotilo. Right the picture word at the source and renew the pages that print it.
  - fi · ryhmaroolit g2657 task 2: all four answers are aikavahti · G1-346: words without a rhyme on the page (kalkkuna, haikara) · older pages with the English foot line (kysymyssanat g2356, kuvasarjat g2378, synonyymit g2373, taydenna-lauseet g2350, g1396-3, g2330-3, g2330-4): render again · the riddle "Kannan taloani selässäni" with the answer etana (check cards of 1. luokka): kotilo.
  - fi · g2004: "joulukuusikynttilä" → "joulukuusenkynttilä" · g2011: take "Bures" (North Sámi) and karjala out, another two languages in (words of Finland's old minorities wait for their readers).
  - fi · foreign pictures on live pages (list with copies: `stage-p/fi/units-world-1/LIVE-FAULTS.tsv`): G3-775 American kerb mailbox → the orange Finnish letter box (OBJ.postilaatikko) · G1-714, 716, 719, 720, 882 New York cab → sachunterricht/taxi-europa · G2-637 white ambulance with red crosses → sachunterricht/ambulans-norden · English foot line also on K-213, K-377, G1-529, K-212: render again.
  - fi · labyrinttitehtavat-k405-18: a foreign letter box · K-935-7: "etana" for a snail with a shell.
  - all languages · the library picture winter/walrus is painted bright red (a walrus is grey-brown or cinnamon); forest creatures/bear looks like a teddy where a page asks for the grown animal. Redraw at the source, then renew the pages.
