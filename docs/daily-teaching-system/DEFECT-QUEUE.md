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
