# Defect queue: fixed in ONE batch per language group

Operator rulings 2026-12-07: a defect found in an existing page (a picture a child names differently, a weak picture,
a style problem) is recorded here, not fixed one round at a time. When the daily teaching system is complete in the
first six languages (en, de, sv, fr, no, nl), everything below for those languages is fixed together AT THE SOURCE
(operator ruling 2026-12-07): the library picture itself is replaced (backup first) or the vocabulary word is fixed,
then every page that shows it is regenerated, one republish chain with TRAPS.md "Republish" (was HANDOFF §6), one maker release. No page-local
swaps, no overlay layer, no extra review round for a swap. The other five languages (fi, da, it, es-MX, pt-BR) get the same batch when they are complete.

**Exception:** content that teaches something FALSE (a wrong answer, a wrong word form, a picture of another thing than
its word) is fixed the same day, not queued.

## Waiting for the final batch

1. **The held pages of live fix round 10** (`lcs-stage-d/stage-f/livefix-1130/held-10d.jsonl`, 372 pages, plus 4 that
   failed the lf10d rebuild: en digraphs-hard-g1380-19, en digraphs-hard-g1394-16, en write-the-word-hard-weather-g1259,
   es escribir-la-palabra-dificil-deportes-bn-g1259-4). Their live versions stay as they are until the batch. The batch replaces the
   library pictures they wait for (the round-10 drawings in `data/art/colour-art.json` become the library pictures),
   fixes the words, regenerates every page showing them (`tools/guessfix-regen.js --tag=<tag> --only-live`), compares and
   republishes (chain as `r10/lf10d/chain-lf10d.sh`). The page-local swaps drafted in `in-place-grid.json` are NOT used.
2. **The maker release with the round-10 drawings** (308 drawings in `data/art/colour-art.json`, committed
   `de22f07f3`): one full `scripts/makers/build-bundles.js`, the gates the change touches (parity, play-shell,
   copy-range, zoom-checks; the full suite already passed everything else on 2026-12-07), `release-pack.js`, deploy,
   browser check that a redrawn picture is served from `/makers-assets/overlay-512/<sha>/…`.
3. **The phonics pipeline rerun** for sv/da/de/fi (NEXT-SESSION.md: de evergreen, da sled back into the sound boxes).
   **DONE 2026-12-09** (711d91b51, approved-words + quarantine reports).

**Batch DQDE, 2026-12-09 (711d91b51; chain `livefix-1130/r10/dqde/chain-dqde.sh`):** the 256 round-10 redraws became the
library pictures (backup first), German reads applied, and every live page that shows a replaced picture was rebuilt
and republished in place: 35,197 pages in 22 folders (11 languages × indexed/noindex), 0 failed; HANDOFF §6 done
(injections restored, titles and descriptions restored against 08:00 that day, repoint, identity), ladder missing 0 in
all 11. Items 1 and 3 above are done except for what is listed here, which stays for the final batch:
- **766 live pages show a replaced picture but could not be rebuilt** (`r10/dqde/not-rebuilt.jsonl`): mostly a pinned
  theme that no longer has enough pictures to render the page (fruits 83, post office 33, reptiles 21, farm animals 18,
  animals 18, pets 17, spring 16, toys 13, insects 12, …: the theme gets pictures, never a substitute theme), 138 with
  no fresh ZIP, and the K-405/G1-420 maze scenes whose hero or goal drawing no longer fits its cut (place them again).
- **305 held pages** (`r10/dqde/held-dq.jsonl`): 223 wait for drawings, 58 for a ruling, 24 for a read; 30 of them
  German (`de-held-final.txt`: winter/hat, camping/camper, boots redraws; stapler, octopus, ox, Strauß rulings).
- 2 pages held for a description below the band: es palabras-que-riman-k352, en money-easy-desserts-and-sweets-g2290.
- Item 2 (the maker release with the round-10 drawings) is not done.

- all · library pictures found by the Swedish SV-2a review (2026-12-09; the new pages avoid them or print the word):
  `around the house/pillow` (reads as a book or soap), `around the house/stairs` (reads as toy blocks; the library has no
  staircase), `post office/scale` (reads as a lamp or post: draw a kitchen or bathroom scale), `post office/package`
  (a box with holes in the lid is wanted for G2-711), `winter/sled` (not read as kälke), `clothing/shirt` (short-sleeved,
  reads as a blouse: draw a buttoned long-sleeved shirt), `around the house/kitchen` (reads as a room: show a stove and
  fridge) · redraw into the library, regenerate the live pages that show them.
- all · library pictures found by the Swedish SV-2b review (2026-12-09; the new pages refuse them): `tools/nail` (a thin
  line at print size: draw a nail with a clear head and point, at an angle), `camping/forest` (reads as a bush: a group of
  fir trees), `animals/moose` and `forest creatures/moose` (read as a deer: a grown moose with broad flat antlers), and
  two pictures the library lacks: a rowing boat with oars (`vehicles/boat` is a motorboat) and a lake fish such as a
  perch or pike (`pets/fish` is a goldfish) · redraw/add into the library, regenerate the live pages that show them.
- sv · G1-207 «De fyra matgrupperna» (published in Swedish) · teaches the US four food groups; Swedish schools teach
  Livsmedelsverkets tallriksmodell (found by the NO/SO year design, 2026-12-09) · a Swedish bank on the plate model (or
  refuse the type in sv and replace it by the NO plate-model page when that batch is built), regenerate the sv pages.

## Added later
(one line per defect: language · page slug or library picture · what is wrong · the source fix)
- sv · lesson and worksheet titles «Hjärteorden …» / «hjärteord» (units.sv.json 22×, strings.sv.json G1-712/717/721/728, and the checks that copy the lesson titles) · the Swedish school term is «hjärtord» (the check pages already say «Hjärtord»); «hjärte-» is the old compound form · rename at the source (units.sv.json lesson titles + the four type titles), regenerate the pages and re-assemble the checks (found by the checks-sv native read, 2026-12-09)
- no · G2-344 logic-puzzles (data/b3/locales/logic-puzzles.no.json) · the instruction ends «sett ring om svaret»; «sett ring rundt svaret» is the natural bokmål · fix the string, regenerate the no G2-344 pages.
- fr, nl (and check no) · the year plans run past the school year (fr CP 42 / CE1 43 weeks vs 36; nl groep 4 46 / groep 5 47 vs 40) · the year designers filled the sessions without the 3 closing days each unit adds · trim each over-long plan to its school year (move the last lessons/units to an extension list or merge thin lessons), re-run assemble + gates.
- no · activity titles in English Title Case (e.g. «Vis Pluss Og Minus På Tierammen», «Raske Regnefakta Til 5 – Pluss Og Minus», «Sammenlign Tosifrede Tall Med Større Enn, Lik Og Mindre Enn») · Norwegian uses sentence case · fix the activity title strings (mini tools/*-activities.json, no) and re-assemble the units — titles of indexed activity pages: needs the operator's yes before changing <title>.

- **DONE 2026-12-07 (3bdc945aa, chain afact, 37 pages ×11):** ~~SAME DAY (false content, live):~~ de G2-342 tiersteckbrief: Marienkäfer and Adler «Lebensraum: Luft» (the G2-318 ban), Marienkäfer «Nahrung: Fleisch» (eats aphids) · G2-343 card 1: Kaninchen clues also fit Bär (two right answers) · fix the bank at source, regenerate, republish in place, HANDOFF §6.
- all · library picture `pets/hamster` · a long thin pink mouse tail (German reader review 2026-12-09: children say «Maus») · redraw without tail (lcs-stage-d/stage-f/readers-de/BRIEF-ART-RDR.md) into the colour overlay, regenerate the live pages that show it. **Drawing done 2026-12-09** (71520cbe2, colour overlay; new builds use it, the German readers show it); the live pages that show it regenerate in the final batch.
- all · library picture `body parts/nose` · a free-floating bright red tapered shape that reads as a clown nose or a chili · redraw a child's face with the nose as subject, skin-coloured (same brief), regenerate the live pages that show it. **Drawing done 2026-12-09** (71520cbe2, colour overlay, with vehicles bw/train: a train with a carriage); the live pages regenerate in the final batch.
- sv · G3-779 Skriva ett brev eller en inbjudan, Lättare blad kopia 1 · the receiver choices «kompisen / mormor / rektorn» under «Skriv en inbjudan till ditt kalas» let a child invite the headteacher to its own party · replace «rektorn» with «grannen» in the bank, regenerate, republish yfr in place (F-4 åk 3 native review, 2026-12-10)
- sv · G3-779 Grundblad · the frame already prints «Hej ____» and «Kram ____» (copy 2: «Hej», «Många kramar») beside a choice box «Börja med: Hej / Kära · Sluta med: Hälsningar / Många kramar», so the choice does nothing and «Kära mormor» cannot be written · print «Hälsning: ____» and «Avslutning: ____» lines instead, regenerate, republish yfr in place (same review)
- sv · G3-781 Skriva och redigera på dator · the key box names a key «sudda»; no key is called that · print «backsteg» (‹tar bort en bokstav›), as the lesson note now says; regenerate, republish yfr in place (same review)
- sv · vocab `gopher` (image-vocabulary sv «Gopher» is English) + G2-299 skriv-till-bilden-skogsdjur copy 3 (prints «gopher» and «kardinal», neither a Swedish forest animal) · sv word «kindpåsråtta» (§A.13.58 gate), and the sv skogsdjur bank takes only Swedish forest animals (grävling, domherre, hackspett …); regenerate, republish in place (Swedish sub-day review 2026-12-13; the åk 3 sub days avoid that copy)
- sv · G2-738 läsförståelse «Till läraren» · tells the teacher to cut the six pages apart and staple them; a page the vikarie also reads · drop the cut-and-staple sentence (read the fact book on the two sheets)
- sv · G2-704 stavningsregler (all four copies) · facit words banan, paket, tomat, staket: if the gap sits after the unstressed first vowel the page's own rule «kort vokal → två konsonanter» gives a wrong answer · verify the gap position on the sheet; gap only in the stressed syllable or swap for first-syllable-stressed words
- sv · G2-358 synonymer card «kvick» · distractor «lustig» is defensible (kvick = slagfärdig) · replace with a clearly wrong word («sömnig»)
- sv · G2-349 fyll-i-rätt-ord · «Många ___ pickar korn på gården» (hen picture) takes both «hönor» and «höns» · «Två ___ pickar korn på gården.»
- sv · G2-330 sammansatta-ord copy 3 «solglasögon» · three parts, so the line fits two places on a «two words» task · a two-part compound («snögubbe», «tandborste»)
- sv · G3-755 rimord copy 2 «Snögubben» · «och moroten tog vår katt» reads as «the carrot took our cat» · «Till sist låg där bara en hatt. / Vår katt tog moroten i natt.», facit «hatt – natt»
- sv · G3-751 läsförståelse saga + facit · mixed old adjective forms «Den äldste … Den yngste», «Den elake värden» · «Den äldsta … Den yngsta», «Den elaka värden»
- sv · G3-758 (both copies) «Till läraren» facit · French quotes «…» · Swedish ”…”
- sv · G3-738 copy 3 facit «Vad förstod Lisa på eftermiddagen?» restates the question · «Att morfar hade rätt: det blåste för mycket för att åka ut och fiska.» + the clue line
- en · G1-331 / G1-334 core pages of the two-syllable unit · three-syllable words on a core page (E5 review) · two-syllable words only on core
- all · library picture `fruits/mango` reads as a peach (E5 review) · redraw as a mango (cut shape, green-red skin)
- all · G1-110 "Domino Math" (domino addition) pages carry `arrays-multiplication` in their address (array-tasks factory family word; content correct) · SEO only: re-slug with fix-deck-url-columns + redirects in the batch, if worth it
- de · G3-311 «Mal-Familien» direction «Vervollständige mit dem Punktefeld …» while the field shows pictures (zebras, plums with a cut half that counts as 12) (G1 review 2026-12-14) · «Ergänze mit dem Bilderfeld alle vier Aufgaben.» + avoid the cut-fruit pictures in arrays
- de · K-221 «Anlaute» direction says «Anfangslaut» where Fibel and Anlauttabelle say «Anlaut» (G1 review) · «Sprich das Wort zum Bild. Suche den Anlaut in der Anlauttabelle …»
- de · letter types with letter groups (G1-697 Sch, G1-702 Eu, G1-704 St/Sp, G1-705 Pf, G1-698 ch) «Kreise den Buchstaben ein» (G1 review) · «Kreise den Buchstaben oder die Buchstabengruppe ein, die du hörst.»
- de · G2-210 «Vom Plus zum Mal» direction «Zähle die gleich großen Gruppen» asks only for the groups, not their size (G1 review) · «Ergänze»; the step left the placement check
- en, sv · placement forms still titled «… Check A» / «kunskapskoll A» (de now «Fassung A», `placeFormTitle`) · add placeFormTitle en/sv, rebuild the 18 placement form PDFs in the batch
- all · year-check teacher pages: URLs break inside words (`year-pages.js` td.url word-break: break-all; placement pages fixed 2026-12-14 with urlBreaks) · same fix, rebuild year teacher pages
- (2026-12-14, found during English C1) units.fr/nl/no.json are not what scripts/units/assemble.js writes today: a fresh assemble drops the "maker" link (logic-puzzles, template G3-379) from 6 lines per file — find why the maker lookup no longer resolves G3-379 for fr/nl/no, fix at the source, reassemble.
- (2026-12-14, en wording) K-345 "I Can: Tick What You Can Do" and G1-414 "What Changed? Tick the Words" use British "tick" on live English pages: American = "check" ("I Can: Check What You Can Do", "Check the Words"); fix the en strings, republish in place (TRAPS "Republish" chain). ("tick marks" on G1-248/279/280 number lines is American and stays.)
- (2026-12-16, G5a review) de · G3-353 (all levels) instruction «… in den linken Kreis, was darüber zu sehen ist» is unclear (darüber = über dem Kreis?) · «Schreibe die Nummer jedes Bildes an seinen Platz: in den linken Kreis die Bilder der Art, die über dem Kreis steht, in den rechten Kreis die großen Bilder, in die Mitte, was in beide Kreise passt, und in den Kasten außerhalb der Kreise, was in keinen passt.»; republish in place
- (2026-12-16, German readers G2b review) all · library pictures: `vehicles/fire_truck` shows a Mercedes star on the grille (a brand) and no ladder; the `nest`/`bird_nest` pictures show chicks with combs (they read as hens, not songbird chicks); `pets/gerbil` is drawn as a golden hamster (round, no long furry tail) — a page that says «Rennmaus» would be wrong; there is no guinea-pig picture that reads as a Meerschweinchen · redraw fire truck without emblem with a ladder, nest chicks without combs, a true gerbil (keep the current drawing as a second hamster), a Meerschweinchen; regenerate the live pages that use them (G2b books avoid them for now)
- (2026-12-16, LIT-A review) de · live G1-309 Reimwörter (16 pages) + K-546 Lagebeziehungen (15): German rhyme bank showed Lamm as a grown sheep, Eis as a frozen pond, Quadrat as a grey square; position sentences used Zylinder · banks fixed at source (rhyming-words.de.json, position-items.js de branch) → REPUBLISH IN PLACE with the LIT-A publish (republish chain, TRAPS.md)
- (2026-12-16, Kita notes G5d) de · Kita-Themen hands out pages that ask a 3-6-year-old to READ: K-324 L2/L3 «lies sein Wort», K-629 «Lies dann», K-361/K-365 legend, K-356 match to the word, K-368 «kreise seinen Namen», K-372 shape name, K-064 AUF/UNTER on the cards · Kita copies say «Hör zu / zeig» (the adult reads); or hand out the leicht page only (kita-pages.de.js prefers leicht already)
- (2026-12-16, Kita notes G5d) de · pages that ask a Kita child to WRITE: K-345 «Schreibe», K-354 lines, K-006/K-023/K-343/K-427/K-445 write the number, K-467 L3, K-374/K-379 «schreibe 1-4», K-991 L2/L3 «Schreib 1, 2, 3», K-870 L2/L3, K-885 L3, K-726 L3 · «male Punkte / kreise ein / lege» on the Kita-used levels (K-991 L1 already «Male 1, 2 oder 3 Punkte»)
- (2026-12-16, Kita notes G5d) de · K-213 L2/L3 «Dienstleistung, Industrie» is school vocabulary (Kita uses the leicht page) · keep for Vorschule; Kita takes L1 only
- (2026-12-16, Kita notes G5d) de · K-712 «Unsere Klassenregeln», K-726 «Klassenabstimmung»: a Kita says «Gruppe» (the Kita units show «Unsere Gruppenregeln», «Wir stimmen ab» as lesson titles) · a Kita variant title or a neutral «Unsere Regeln», «Wir stimmen ab»
- (2026-12-16, G5bc fix) de · K-351 L3 does not build in German (7 picture pairs, needs 8) and K-258 L1 does not build in German: the Vorschule lessons keep those levels out (noHard / noEasy in defs) · add the missing German pair / level-1 bank, then lift noHard/noEasy
- (2026-12-16, Kita units review) all · library theme `farm animals bw` holds crab, camel, yak, unicorn (and swan, fish, bee) beside the farm animals: every page drawn from it (picture cards, Paare bilden, Schwungübungen, sorting) can show a crab as a Bauernhoftier · fix at the source: take those pictures out of the theme (library theme membership, the protected library: no mv/rm, via the content manager / DB theme assignment), then regenerate the pages of that theme (422 live page versions in 11 languages, mostly K-236, K-324, G2-278, G1-242; list: lcs-stage-d/stage-f/vorschule-de/kita/farmbw-pages.txt); until then the Kita units never hand out a farm_animals_bw page
- (2026-12-16, Kita units fix) de/all · K-294 Punkt zu Punkt: the picture is already drawn in full; the dots only close one outline, so nothing «appears» · hide more of the picture (the dots draw the main outline)
- (2026-12-16, Kita units fix) de · K-347 Bildkarten und Wortkarten: no leicht vehicles page (only schwer with word cards a Kita child cannot read) · add a leicht vehicles page

- **German Level Set meta descriptions read ungrammatically** (found 2026-12-17, publishing ygd): the shared lead in
  `scripts/worksheet-gen/emit/deck-html.js` → `seoHead.buildSeoHead` puts the page title into the middle of the German
  phrase: «Kostenloses druckbares Alle Spielpaarungen, alle Codes Leicht Arbeitsblatt für 3. Klasse.» All German Level
  Set decks (noindex, so search never shows them) carry it. Fix at the source for `de`: a lead that names the title
  apart, e.g. «Alle Spielpaarungen, alle Codes: kostenloses Arbeitsblatt (leicht) für die 3. Klasse.», then republish the
  German Level Set decks in place with the long build (check the same pattern in the other ten languages).

- (2026-12-17, C3 notes writers) de · pages in a unit of the wrong Klasse: G3-325 (to 9,999) in de3-zahlen-bis-1000; G1-447 (beyond 10) in a Klasse-1 «bis 10» unit; G2-477 (kg/g, ml/l) in Klasse 2; G1-965 in all three Klassen; several G3 pages in Klasse-2 units and G2-975/977/978 in Klasse-3 units · move each to the unit of its Klasse (defs + list), reassemble; and unit description openings differ in style from their neighbours · one opening pattern per subject
- (2026-12-17, C3 SU writer) de · G2-348 honey picture vs. its title; G1-207 turtle sorted under «Schuppen» (a turtle has scutes, a child reads it as a shell, not scales); some SU types have identical levels; G3-421 data differ by level where the task says they are the same · fix at the bank, republish in place
- (2026-12-17, C3 plans) de · Sachunterricht and Deutsch plans hold more than a school year (Deutsch 45/50/54 weeks, Vorschule SU 92; SU split into a year plan + «weitere Themen zur Auswahl», still 46-48 weeks) · the real fix: one Stoffverteilungsplan per Land (Bayern, NRW, Sachsen), each one school year, built from the crosswalk rows of that Land; until then the plan pages say honestly that they hold more than a year (planHonestOver, choice plans)
- (2026-12-17, G2c readers review) all · library pictures with a brand: the "tongue" picture is a band logo (used in fünf-sinne) and a car carries a badge like a carmaker's (mein-schulweg, im-dunkeln-zur-schule); the G2c books swap them, the library pictures themselves are fixed at the source (redrawn) with the defect batch; uses listed in lcs-stage-d/stage-f/readers-de/b2c/PICTURE-SOURCE.md.
- (2026-12-17, G2c readers) all · missing library pictures (draw, then put into the books): a butterfly pupa (Puppe; de reader vom-ei-zum-schmetterling p4-5 shows caterpillar and leaf), white cherry blossom, Urkunde, hi-vis vest with stripes, Adventskranz, a calf drinking, a long-jumping child, Steinadler.
- (2026-12-20, LIT-C4) body parts · library `knee` shows a whole leg, `shoulder` reads as a torso: redraw both (K-791 now sings "Old MacDonald" instead). Missing scene drawings for K-793: a child recording a singing child (tablet/singer stand in), a child typing a friend's name into an online game (computer stands in).
- (2026-12-20, Vorschule subs review) de K-028 "Wie viele zusammen?": the core pages print „+“ and „=“; German Vorschule math is symbol-free (the only one of 361 Vorschule pages). Make the German page symbol-free („und dazu … zusammen sind es“), republish the live de pages; the sub-week script already avoids the symbols.
- (2026-12-20, C4 notes writer M) de G3-290 «Sachaufgaben erfinden», level 1 Aufgabe 2: the single tickets of 1 adult + 3 children (15 + 3 · 8 = 39 €) can equal the Familienkarte price printed in the table (39 €), so a child who copies the table gets the key without calculating. Fix at the generator: the family-card price must never equal a single-ticket sum the page asks for; then republish its pages (Level Set ygg).
- (2026-12-20, C4 notes review) de K-795: the page title «Meine Bilder vom Großen: Himmel und Herz» is translated German (from "pictures of the great"); the unit now says «Himmel und Herz: Woran ich denke, was mir kostbar ist». Rename the type title in its type file and strings, then republish its 7 pages (Level Set ygh).
- (2026-12-21, G2d readers review, should) pictures to DRAW for the German readers: a German police officer (blue, «POLIZEI» on chest; now the US-look badge in ole-auf-dem-stadtfest, die-polizei-hilft), a German firefighter (dark blue/sand gear, yellow-silver stripes; der-notruf p.1/7), a smartphone (der-notruf title/p.2/p.4 use the rotary telephone), brown-and-yellow mallard ducklings (die-entenfamilie title/p.3/p.7 use a yellow cartoon chick). Then swap them into the books and republish those 4 books in place.
- (2026-12-21, German check review) library `fruits/peach` (red with one peach-coloured side, stem + leaf) reads as an APPLE at card and grid size; children name it Apfel/apple. Redraw a clearly peach-coloured, fuzzy peach with the crease, then regenerate the pages that show it. The new German check cards use the pear in its place (SWAP in de-check-items-g5t.js); English check cards (en-check-items-g1 G1-158 and others) still show it until the redraw.
- (2026-12-21, NOSO-2 review) de · the `sachunterricht/alufolie` drawing reads as a crumpled box, not foil; redrawn (sachunterricht/aluminiumrulle) and wired into su-de-2 and su-de-3 → republish the live German pages that use it (su-de-2, su-de-3 magnet/light types) in place.
- (2026-12-21, NOSO-2 review) en · G1-667 (jobs and pay): the bus "says" „I am paid to drive people“ — show a bus driver beside the bus → DONE in the drawing code (dk-social-1-art.js); republish the live English G1-667 pages. G2-618 (places change): the beach before/after pictures look the same at print size — the „after“ beach with clearly less sand → DONE in dk-social-2-art.js; republish the live English and German G2-618 pages.
- (2026-12-21, NOSO-2) de · G2-742, G2-743, G2-744, G2-745, G2-746, G2-747, G2-748, G2-753: the source is better than the live German pages (small animals drawn from above so the legs can be counted, the third column «anderes Kleintier», clear winners in the votes, sentences that no longer give away a sorted row, the bumblebee called Hummel). The German texts are written and pass the gates → republish the live German pages of these 8 types in place.
- (2026-12-21, NOSO-2) sv · G1-754 (trädets delar, lövträd/barrträd): the birch and the pine are redrawn (full trees, white trunk with black marks, orange-red upper trunk) and installed → republish the live Swedish G1-754 pages in place. de · G2-742 title «Artensuche im Wald: Feldblatt mit Bildschlüssel»: "Feldblatt" is not a German classroom word → «Artensuche im Wald: Beobachtungsblatt mit Bildern» (title, strings, the unit lesson that names it) with the same republish.
- (2026-12-21) all but en/de · browser titles of worksheet pages lost the capitals of names and the capital after a question mark («Berättelser ur bibeln», «Mönster abc», «Skriv bogstaverne g til l»): the title builder sentence-cased the native title again. Builder fixed (`build-seo-head.js` exerciseTypeNameAuthored, set by worksheet-gen); the 34 affected NOSO-2 pages corrected live. Older live pages (100-180 types per language; the printed sheet and H1 are right) → correct the <title>/og/JSON-LD in the batch: a text replace of the wrongly cased title by the one in `i18n/strings.<loc>.json` (title hashes ignore case).
- (2026-12-21, NOSO-3 review) sv · G2-749 (Norden på kartan): Gotland and Öland are missing on the live Swedish pages; the map is fixed at the source (`noso-sv-2-kit.js` SE_ISLANDS) → republish the live Swedish G2-749 pages in place.
