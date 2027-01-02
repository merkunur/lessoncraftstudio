# Defect queue

Written 24 December 2026, when Swedish, French, Norwegian and Dutch were closed: only what is still open. The old text stays in git.

**Rules.** A defect in an existing page is written here, not corrected one round at a time; the worksheet pages of a language are renewed in one
batch at the end of that language's own session (PLAN §0 rule 7). Pictures and words are corrected AT THE SOURCE, then every page that shows them
is renewed (TRAPS.md "Republish"). Content that teaches something FALSE is corrected the same day.
One line per defect: language · page or picture · what is wrong · the correction.

## 1. Small things in the closed languages (nothing here teaches something false)
- sv · 13 pages of the retired apps say « Sfär » for « klot » (shapes theme); app pages are never regenerated.
- da no de · clock matching (types/_shared/clock-tasks.js, keyLab in the key): check that the answer key prints the time as the sheet does (Finnish repaired and proved on 623 live files, 2026-12-27).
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

- **Found by the Danish round, 2026-12-28 (safety in pictures):** no, fi · the child on the sled (`ake-ned`) has no helmet; sv, no, fi · two children on the jetty and no grown-up (`bigScene`). Danish versions to copy: `da-kaelk` and `soebillede` in `_da-lit-k-art.js`; pages of batches no.lit-k, fi.lit-k, sv.lit-k. 

## 7. Search only
- all · G1-110 "Domino Math" has `arrays-multiplication` in its address. Content right; advice: leave it.

- de, no, it, pt · names of the two youngest stages on the topic pages: de calls the 3-5 stage "Vorschule" and the 5-7 stage "Kindergarten" (the other way round
  in Germany); no, it, pt say "5-7" for a stage that ends at 5 or 6. The sentences are right since 24 December, the headings still carry the old names.

## 8. For the sessions of fi, da, it, es, pt
- en de it pt da no · six live pages about articles and colours (one each: K-288-2, K-307-3, K-288-3, K-349-5, K-307-5, K-307-6) carry a picture of several things and no longer build from today's source: last rows of `lcs-stage-d/stage-p/fi/defects/COUNT-RENEW.tsv`.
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
  - sv, no · K-535: tick and cross for same / not the same; use the words.
  - fr, no, sv, nl · scenes of the preschool language batches: faces of 4 mm where the child must read the feeling.
  - grade 2 language pages (languages in `fi/lit-2/OTHER-LANGUAGES.tsv`): order tasks with two right orders (G2-741), a table of contents in the order of the alphabet (G2-879), "be quiet" without a finger on the lips (G2-979), handwriting samples cut off (G2-929), vests put on after rowing out (G2-712), a second word that fits the gap (G2-005, G2-706).
  - G1-581 de, no, sv, nl: the cricket is drawn as a beetle. G3-294 de, fr: a child's body weight is school work. sv preschool: an American cinnamon roll for the kanelbulle. de: rhyme bank classes eis, at, ier, opf have one member.
  - activity names in English capitals (2026-12-25; fi, 8 names, repaired at the source): fr about 16, es 14, it 12, nl 5, pt 43 (da done 30 December; a changed `mini tools/*-activities.json` must also be COPIED to /var/www/lcs-media/mini-tools: the Finnish names had never got there) names in `mini tools/*-activities.json` page_title, each in the session of its language (de = nouns, right).
  - all · G1-209, 219, 220, 221, 222 (fact family houses): a two-digit part touches the roof line; repair `roof()` in types/g1/G1-209-fact-families.js, pages in the end batch.
  - all except fi · G1-155 "Two Are Missing!": the instruction says "from each picture", but four pictures are offered and two are needed; say "from the right picture to each empty box; not all pictures are needed" (fi repaired 2026-12-25).
  - de, fr, nl, no, sv (fi done 2026-12-27) · G2-472 (money): the label "1 € 20 snt" is wider than its frame and touches the edge (rahalaskut-g2472, task 4); wider frame or smaller type for euro-and-cent labels.
  - fi · all lines of the Finnish list (G3-376, G3-374, "rengasta", g1166, snail = kotilo, g2657, G1-346, g2004, g2011, letter box, taxi, ambulance, English foot lines): **done and live 2026-12-27**, checked on the live pages.
  - all except fi · the library picture accessories/tiara is a crown: word problems and picture stories that print "tiara" (G3-372, 373, 374, G2-278 …). Take the noun out for every language in `nounsFor` of `lib/word-problems-levelset.js` (fi done) and renew the pages that print it.
  - all languages · the library picture winter/walrus is painted bright red (a walrus is grey-brown or cinnamon); forest creatures/bear looks like a teddy where a page asks for the grown animal. Redraw at the source, then renew the pages.
  - all languages · K-638 number houses "find all the ways": the house of 7 has 6 floors, so the ways with 0 have no place, and the direction does not say so. Add "without 0" to the direction in all 11 languages (Italian wording: `lcs-stage-d/stage-p/it/defects-seen.md`); the lesson notes already say it in Italian. Found 2026-12-29.
  - all languages · scripts/sub-plans/page-instructions.js takes the text of an information box and of picture labels into the "printed direction" when no numbered task ends it: data only, on no page or PDF. Live packs with it: about 17 da, 6 fr, 3 nl. Cure in the program with the next change there. Found 2026-12-29.
  - da · proposals for image-vocabulary.js: wardrobe klædeskab, heater radiator, overalls smækbukser, crane (bird) trane, goggles svømmebriller; until then these pictures stay out of the Danish pools. Found 2026-12-29.
  - de, nl, it, no, fi, es, fr · gates red before the Danish batch, no Danish cause: rhyming-words and K-232 (de), five-senses (nl, it), ask-lines and position-asks (no, fi), logic-puzzles (es boat; "orange" in seven languages), verify-livefix-r8 (41), r10 (fr K-327). Read each before the next long build. Found 2026-12-29.
  - es, it, pt · recycling sheets K-357, K-366: full things (cereal, jam, honey) although the page says that everything is empty: take the Danish rows (`excludeItems`, `extraItems` in data/b4/locales/recycling.da.json) in the correction batch of each language. More of the same kind for all languages: `lcs-stage-d/stage-p/da/defects/OTHER-LANGUAGES.tsv`. Found 2026-12-29.
  - da, no, sv, de · 18 pages (G2-353 354 355 357, G1-352 371 372) show a police officer in an American uniform, and the walrus has no tusks: two drawings wanted. Found 2026-12-29.
  - pt · correction batch of the Brazilian session (list with places: `lcs-stage-d/stage-p/pt/defects-seen.md`): "Made with LessonCraftStudio.com" in English at the foot of older live sheets; quadro-de-dez-g1106 older than its source; names of tools and activities in English capitals; copies with things of the United States and snow (K-415 to K-457, G1-139, G1-140, G1-427); G3-301 "Matrizes", G2-513 "desagrupamento"; cursive pages name the 1º ano. Found 2026-12-30.
  - es · correction batch of the Mexican session: `lcs-stage-d/stage-p/es/defects-seen.md`. Found 2026-12-30.
  - fi · G3 page about the year and the seasons (drawing `vuodet` in types/_shared/native/_fi-world-3s-art2.js): the two arrows on the path of the Earth point up and down; turn them along the path as `PIL` in _da-world-3n-art3.js does. Found 2026-12-30.
  - sv, no, nl, fi · drawing `3:mix-olja` (oil in water) looked like a burning candle: redrawn at the source on 30 December (oil poured from a bottle), da renewed live; rebuild the pages of the other four that use it.
  - it, es, pt · old PDFs carry the credit line "Made with LessonCraftStudio.com" in English: `lcs-stage-d/stage-p/platform/footline` changes only that line (foot-go.sh with LC, list and strip per language as for da, run 30 December); no rebuild needed.

- it · the class stands twice in the search title («… in seconda – classe seconda») of 12 types, noindex: G1-773, G2-421, G2-624, G2-753, G2-815, G2-911, G2-917, G3-271, G3-273, G3-415, G3-429, G3-709. Source repaired 31 December (locale-head.js); renew the live heads in the batch at the end of Italian.
- it · K-352 no. 6 (base sheet) · "caramella – stella: fanno rima?" is a yes/no item: open and closed e, so a child who hears well may say no. Exchange for a clear pair (caramella – padella). Found by the review of UI1, 1 January.
- it · K-823 prints «Di che cosa ce n’è di più?» also for things one counts («ce ne sono»). Found by the review of UT1, 1 January.
- it · K-986 · the festoon is called «di carnevale» on every copy, also where the page is not about Carnevale. Found 1 January.
- it · 16 or more older sheets (K-057, K-236, K-402, K-405 …) print "Made with" instead of «Creato con»: same repair as the credit line of it, es, pt above.
- all · printed checks where a picture box touches the edge of its card (layout only, everything readable; found 1 January with `stage-p/publish/m/edge.py`): nlk-patronen A, nl1-kleine-speurneuzen A B, year-k-literacy-beginning B (sv), nok-sam-mange-folk A B, placement-multiplication-facts A B and year-2-math-end A B (de), fr1-enquetes-logiques A B, no1-sma-detektiver A B. Italian checks online: none.
- it · G1-196 copies 3 and 5 asked about towns that were not on their map (Torino, Roma): corrected and renewed live 1 January. DONE.
- it · two nearly equal labels in lesson guides: «L’uomo, i viventi e l’ambiente» and «L’uomo i viventi e l’ambiente» (science 2012, traguardi and goals). Found 2 January.
- it · units of technology (2025) link to the part «Informatica» of the mathematics page, because the first part with that name wins. Found 2 January.
- all · library picture vehicles/car: the grille carries a small diamond that resembles a real car maker's badge; take it out at the source. Found 2 January (pt reader «Vou à lua»).
- all · the old colour sloth (orange, sitting, long tail) still stands on 278 live pages and in the readers de im-tierpark p4, da huset-uden-vaegge p5, it la-foresta-pluviale p7-8: list `stage-p/pt/rdr-2a/SLOTH-RENEW.tsv` (language, type, slug). The true drawing is in since 2 January; render the pages again (`m/renew-small.sh`, `m/small-live.sh`, language by language).
- readers es, pt: the heading of the second sheet breaks between «hoja» / «folha» and the number 2 in longer titles (shared layout, reader-book.js: a fixed space there). Found 2 January.
- de, pt · G1-313 `laute-hoeren-und-schreiben-zootiere-g1313-4` and pt G1-314 (`wsg-wsblpt-g1314-zoo_animals-d2-pt-v2`, the same reason) cannot be rebuilt (theme zoo animals has only 6 nouns that may be cut into sounds, 8 are needed): it keeps the old sloth until its theme is changed or the page is merged.
