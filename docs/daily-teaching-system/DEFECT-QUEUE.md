# Defect queue: fixed in ONE batch per language group

Operator rulings 2026-12-07: a defect found in an existing page (a picture a child names differently, a weak picture,
a style problem) is recorded here, not fixed one round at a time. When the daily teaching system is complete in the
first six languages (en, de, sv, fr, no, nl), everything below for those languages is fixed together AT THE SOURCE
(operator ruling 2026-12-07): the library picture itself is replaced (backup first) or the vocabulary word is fixed,
then every page that shows it is regenerated, one republish chain with HANDOFF §6, one maker release. No page-local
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

## Added later
(one line per defect: language · page slug or library picture · what is wrong · the source fix)
- no · G2-344 logic-puzzles (data/b3/locales/logic-puzzles.no.json) · the instruction ends «sett ring om svaret»; «sett ring rundt svaret» is the natural bokmål · fix the string, regenerate the no G2-344 pages.
- fr, nl (and check no) · the year plans run past the school year (fr CP 42 / CE1 43 weeks vs 36; nl groep 4 46 / groep 5 47 vs 40) · the year designers filled the sessions without the 3 closing days each unit adds · trim each over-long plan to its school year (move the last lessons/units to an extension list or merge thin lessons), re-run assemble + gates.
- no · activity titles in English Title Case (e.g. «Vis Pluss Og Minus På Tierammen», «Raske Regnefakta Til 5 – Pluss Og Minus», «Sammenlign Tosifrede Tall Med Større Enn, Lik Og Mindre Enn») · Norwegian uses sentence case · fix the activity title strings (mini tools/*-activities.json, no) and re-assemble the units — titles of indexed activity pages: needs the operator's yes before changing <title>.

- **DONE 2026-12-07 (3bdc945aa, chain afact, 37 pages ×11):** ~~SAME DAY (false content, live):~~ de G2-342 tiersteckbrief: Marienkäfer and Adler «Lebensraum: Luft» (the G2-318 ban), Marienkäfer «Nahrung: Fleisch» (eats aphids) · G2-343 card 1: Kaninchen clues also fit Bär (two right answers) · fix the bank at source, regenerate, republish in place, HANDOFF §6.
- all · library picture `pets/hamster` · a long thin pink mouse tail (German reader review 2026-12-09: children say «Maus») · redraw without tail (lcs-stage-d/stage-f/readers-de/BRIEF-ART-RDR.md) into the colour overlay, regenerate the live pages that show it. **Drawing done 2026-12-09** (71520cbe2, colour overlay; new builds use it, the German readers show it); the live pages that show it regenerate in the final batch.
- all · library picture `body parts/nose` · a free-floating bright red tapered shape that reads as a clown nose or a chili · redraw a child's face with the nose as subject, skin-coloured (same brief), regenerate the live pages that show it. **Drawing done 2026-12-09** (71520cbe2, colour overlay, with vehicles bw/train: a train with a carriage); the live pages regenerate in the final batch.
