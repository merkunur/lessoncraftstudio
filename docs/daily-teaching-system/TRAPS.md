# Daily Teaching System — traps already paid for (read the topic you are doing, never the whole file)

> Moved verbatim from HANDOFF.md §6 on 2026-12-13. Topics (search for the bold words): **Republish** ("After ANY in-place
> republish", "Live pages built before a data fix", "position tell", "Before uploading a republish") · **Pictures** ("A page
> short of good pictures", "Wrong library pictures") · **Deploy** ("Before a deploy that carries a new or changed page
> type", "Over ssh") · **Builds and gates** ("Builds and gates") · **Batch lessons** (2026-11-24/25 entries, "Stage E
> lessons": staging page types, Level Set recipe, placing lessons, applying reviews, tools, agent briefs) · **Placing
> lessons** ("Adding a lesson to a live unit").

## 6. Rules and traps the next session needs at once

- **A batch that lengthens a content-area plan has three ceilings at once**: the plan must fill its teaching weeks
  (`design.<loc>.<subject>.json` pacing.teachingWeeks, coverage gate), stay ≤ 34 (P7), and stay ≤ the weeks the grade
  has sub days for (coverage "subday"). Whole sessions a week often cannot hit that window: an average is allowed
  (`pacing.js` GRADE_SESSIONS 'en:social:K': 2.25 …; say "two or three sessions a week" in the plan description and
  the design's daysPerWeek). Measure with the assembler, not by hand (units share half weeks).
- **A new unit in a plan with checks of the year needs its part in `scripts/assessments/year/<loc>.json`** (the END
  check's blueprint lists one part per unit; T12 fails otherwise). Do not hand-write it: once the new unit check is
  live, run `node scripts/assessments/year/draft.js --loc=en` (hand rulings survive in `rulings`), then
  `build-checks --year --unit=<each check whose parts changed>`.
- **P8 swaps (`stage-f/curr-en/tx-c2/tx2/place/swap-p8d.js`)**: `--avoid=<types>` for the types the sub-plan assembler
  says have no unused page left (its page count and the asset index differ), `--anypool:<pack>:<block>` when a block
  is stuck; restore `defs/en.json` from the backup before each try. New pages → the temp-plan fetch (P4).
  Both in one go: `bash stage-f/curr-en/tx-c2/tx3/place/swap-loop.sh <backup> <avoid csv>` (adds every type the
  assembler refuses to the avoid list and retries), then `fetch-p4.sh <units gates log>` (fetches the P4 pages).
  A swap that takes the LAST block of a page out of the packs leaves its guest script orphaned ("the script of the page
  X is for a page no pack hands out"): delete that `byPage` entry in `scripts/sub-plans/texts/en-<g>-weeks.js`, then
  `apply-texts.js` and assemble again (TX4, 2026-12-15).
- **A split unit needs 3 lessons with check cards in EACH half** (build-checks MIN_SECTIONS; a led or talk-only lesson has
  none), else it gets no check and coverage shows `check:<unit>`. Balance the halves by moving a fitting card lesson
  (TX4: "Connections" into g3-discussing-stories-and-reading-aloud), then rebuild both checks.
- **While a builder writes the next batch, every script that loads worksheet types** (after-publish step 4,
  build-assets, build-points, gates) throws on its half-written files: add the batch's reserved id ranges to
  WSG_SKIP_TYPES (`stage-f/curr-en/tx-c2/tx4-skip.txt` pattern). after-publish is safe to rerun (decks.tsv adds 0).
- **A new worksheet type or family that practises a skill with its own topic page joins `frontend/content/topic-kinds.json`** (2027-01-01: 112 kinds were invisible on /topic/addition). Lists show each kind once (`frontend/lib/topic-kinds.ts` `varietyPicks`), never "newest first"; measure with `scripts/seo/check-topic-kinds.js --rows=`. After a release look at a page as a visitor gets it: Cloudflare and nginx both keep copies.
- **A new type's `exerciseType` must be a key of `frontend/config/topics-taxonomy.json` axes['exercise-type']**: the wave
  build throws "family key not in taxonomy" (T4 used 'coloring-page', TX2 'social-studies'). English social studies:
  geography 'maps', economics 'money', history and civics 'family'. Put it in every BUILD brief.
- **A new English card type (an `en-check-items-*.js` entry) needs its check part direction** in
  `scripts/assessments/lists/en.json` `instruction` (K: "Listen as your teacher reads each question and its answers.
  Circle the right answer."; G1-3: "Read each question and its answers. Circle the right answer."). Without it the part
  prints the worksheet's page direction ("Circle the food each child must not eat" over "What do you do?"): batches T3,
  T4 and TX1 shipped so, found 2026-12-15. Gate T20 now refuses it. Rebuild only the checks whose units changed
  (`--unit=`): a full `build-checks.js --loc=en` reshuffles unchanged checks and makes them clash with the year checks.
- **A `.ts` change (e.g. `LEVEL_SET_PRINT_ONLY_VARIATIONS`) → `npx tsc --noEmit -p frontend` before the deploy**
  (2026-12-15: the T1 batch added a second `feelings:` / `geometry:` / `money:` key; build-assets and every local gate
  passed, the production build refused it). `run-deploy-gates.js` does not type-check. Add codes to the family's
  EXISTING line; only the 7 old errors in `__tests__/` and `e2e/` are expected.

- **A page short of good pictures gets its pictures MADE, never unpublished** (operator, furious, 2026-12-01). Removal is
  only for a page whose task cannot exist in its language, and only with the owner's yes. New art follows
  docs/makers/ART-BRIEF.md and `lcs-stage-d/stage-f/livefix-1130/r10/art/STYLE-NOTES.md`. Give one fresh artist agent
  per batch, briefed from the written style.
- **Before uploading a republish, scan the staged descriptions** with
  `scripts/publish-cli/scan-staged-desc-band.js <folder>`. A title restored by the compare can push a description below 120,
  and the chain then stops at its first dry run.
- **Over ssh, check a process with `pgrep -f "^bash <script>"`.** A plain `pgrep -f <name>`, or
  `ps aux | grep "[b]ash x"`, matches the ssh command's own text.

- **Before a deploy that carries a new or changed page type, run `node scripts/worksheet-gen/tools/check-types-load-without-cache.js`** (and `--poison`). The server has no picture cache. A type that looks a picture up while its module loads crashes deploy.sh's content-graph gate, and the deploy stops. It did so on 2026-11-15 and on 2026-11-24 (the first run of deploy 56). **Wait for a deploy by watching the process** (`pgrep -f "[b]ash deploy.sh"`), never by grepping the log for "complete" or "FAILED": the first wait of deploy 56 sat 57 minutes on a deploy that had already stopped.
- No Fable agents. Agents: `model: opus`, `subagent_type: general-purpose`, at most 2 at a time (until 4 January 2027 the numbers of HOLIDAY-RUN.md; operator 2026-11-18; the session itself runs on Opus 5.5), each with its own
  files; use them for as much of the work as possible; I brief, check and publish.
- en = American, pt = Brazilian, es = Mexican. One reviewer over a compact dump plus my own reading, in every content
  task.
- Never `git add .`; commit with explicit paths; `scripts/worksheet-gen/data/` is gitignored (`git add -f`); commit
  messages through `git commit -F <file>`; end them with the Co-Authored-By line the session names for its own model.
- Bash heredocs mangle quotes and backslashes (it cost a broken script again on 2026-11-18): write scripts with the
  Write tool.
- Builds and gates: `export WSG_SKIP_TYPES=$(cat C:/Users/rkgen/lcs-skip-types.txt)` (durable copy of the handoff
  folder's list, 2026-11-19; none of its 16 types has a file in the tree any more, so it guards nothing today); a full `build-bundles.js` run takes about 2 h 10 min and the full gate
  suite about 7 h; never run one gate twice in parallel, never a family gate beside the maker gates; no source edits
  under `scripts/worksheet-gen` or `scripts/makers` while a build or the suite runs; `run-all-gates.sh` deletes the logs
  in its log folder at its start (`GATE_LOGS=<other folder>` for a partial run); a filtered run fails `unique-solution`
  when no puzzle maker is in the filter.
- **Batch lessons of 2026-11-24 (social studies K):** a byte-identity hash must log each type before it builds it (the maze family
  takes up to 13 s a build: hash it in English, seed 1); `build-waves.js` silently drops a face whose meta words are not a
  list (give the type `levelSetWords`); a plan that runs past a grade's sub-day year makes `build-en-weeks.js` fail, and a
  point that gets a unit is "not taught yet" in the week days before its lesson (widen the pools); a guest script names
  only what every copy of its page shows (gate P4; `DRAWN` for drawn pages); `build-guide.js` now measures a lesson
  sheet against its footer.
- **Batch lessons of 2026-11-25 (social studies Grade 1):** before reusing an existing type under a new grade, render it:
  G2-472 under a Grade 1 id was the Grade 2 page (the notes writer caught it). Write the fix brief from scratch, never
  by `sed` from the last batch's: a converted brief carries the old batch's rulings (one launch had to be stopped).
  A lesson with three page types shows its thumbnails in two rows, so its note must stay near 1,050 letters to fit
  the sheet; build its guide before the note review is final. A note's quotes are checked against every copy, not
  copy 1 (the postcard year differs by copy). A note names a tool by the name the unit page prints (`tool-content`
  name, "The Rail That Waits", never its key `arrow-strip`). The unit page allows no "free" anywhere, the routine
  included (gate P5 reads it now); history uses "enslaved", not "not free". `build-pack.js --weeks` rebuilds every
  grade's week packs: after one grade's days change, build only that grade with `--pack=<grade>-week-N`, then `--binder`.
- **Batch lessons of 2026-11-25 (social studies Grade 2):** measure a tell on EVERY word of a bank, not only the first word and the length: round 1 cleared those two at 72% while "to" sorted the cards 84% and "for" 82%, and fixing one tell by adding words ("a drill for making holes") made the next. A check that reads an attribute the page never writes measures nothing: the label check read `data-s2-want` and passed a "United States" label lying on Mexico; assert the check found something before trusting it. A thought bubble must show know-how, never a tool, a paper or a clock (a tape measure and a recipe card were defensible as tools). A Level Set description under 120 letters gets a family `levelSetShort` in `i18n/skill-sentences.en.json` (never-indexed pages only). The guide sheet prints routine, mistake, words and watch, not the objective: trim those when a sheet runs past its foot. The notes reviewer also reads the guest scripts of the EXISTING points a unit uses: two live scripts were wrong. A changed guest script also changes the packs of every grade that uses the point (four Grade 3 packs here): compare packs with HEAD and build every changed one. `pgrep -fa "[b]ash deploy.sh"` run inside `bash -c` matches its own command line; use `pgrep -f "^bash deploy.sh"`.
- **Batch lessons of 2026-11-25 (social studies Grade 3):** a scene gate that checks each drawing alone cannot see
  what it is drawn IN FRONT of: the baker and cashier stood over the counter on every bakery copy while every gate
  passed. Read people at furniture in the renders, and gate it measured: the person is drawn before the furniture and
  the feet sit no lower than its foot (`s1/s2/s3VerifyInPage`, with a minimum number of people judged per drawing).
  When a defect class turns up in one batch, audit the earlier batches' factories for it (five S1/S2 types had it).
  An in-place republish of a vector drawing fix: `guessfix-compare.js` sees words and image places only, so it calls
  every page unchanged; compare the rendered PDFs pixel by pixel (PyMuPDF) and republish only the pages that differ
  (`C:\Users\rkgen\lcs-stage-d\bakeryfix\pixdiff.py`). A teacher guide shows its lessons' live thumbnails: after a
  republish of a lesson's core page, wait until the edge serves the new thumbnail, then rebuild that unit's guide
  and upload. A sitemap is served from the nginx cache (`patch-nginx-sitemap-cache.py`; header `X-Sitemap-Cache`):
  after an nginx rebuild run it again.
- **Batch lessons of 2026-11-25 (preschool themes, D-4):** a preschool theme lesson is a named lesson on a Kindergarten
  readiness point ("<point>#p-<theme>") that hands out EXACT page addresses (`pages`), never pages chosen by level: a
  themed copy carries its theme in its address, and only an exact address keeps a farm week on farm pictures. Every
  reader of the units must be asked what a theme block is: the curriculum pages would have listed preschool dot-to-dots
  as the lessons of Kindergarten counting lines (a theme block does not teach its point's objective; `curriculum-pages/
  assemble.js` leaves themes out), the homepage and topic pictures would have switched to the preschool guide (the
  default look skips P), build-checks would have tried unit checks. A guide sheet that must also carry five day lines
  overflows: the week-at-a-glance grid holds them. A designer writing from page TITLES gets the picture wrong (the
  reviewer caught dot-to-dots, a kitten called a fox, an oven called a pot): look at every page. Pilot first, read the
  live renders, then open the pages: the pilot read found three layout faults. After a deploy the nginx sitemap cache
  kept new pages out of the sitemap for 30 minutes: deploy.sh now empties it at its end (`a84adcf7e`).
- **Wrong library pictures (2026-11-25):** a picture that shows ANOTHER thing than its word leaves the cache in
  `image-cache/resolve.js` (WRONG_PICTURES), or keeps its place under its right word where the vocabulary has one
  (RENAMED_PICTURES: the space "sky" is a moon); a look-alike (Venus, the squids) stays, as picture-refusals.js treats
  them. Removing a picture can leave a pinned page short of nouns (it cannot be rebuilt) or break a bank that pins it
  ("noun not cached"): prefer the right word when one exists, and drop pinned bank rows and their draft twins.
  `guessfix-regen.js --only-live` renders only the live pages of a pinned wave (proved pixel-identical to a full wave);
  compare the rebuilt PDFs with the live ones pixel by pixel and republish only those that differ (125 of 575 did not).
  `data/` is git-ignored: a bank file needs `git add -f`. To wait for a server chain, watch its log for the chain's
  own done line: `ssh … "pgrep -f chain.sh"` matches the remote shell that carries those words and never reads empty.
- **Batch lessons of 2026-11-25 (thinking-skills units, D-3):** a note file is merged only when its name is
  `<loc>-<subject>-<grade>.js` (`en-thinking.js` was silently skipped; it is `en-thinking-k3.js`). A unit without a plan
  is fine for the hub, the unit page and coverage; give its lessons a hands-on routine when they hand out one type (a
  routine of 120+ characters is the second asset). A type title with a placeholder in the middle needs a lesson label
  (`titles`); an activity linked to the point that is a grade or two below the lesson is refused with `activity: null`.
  `build-checks.js` builds live units only: mark pilots live in the units file for one measuring run, then re-assemble.
  Three or more page types fill a guide sheet: those notes must be shorter. Every reviewer finding was reproduced on the
  page before it was applied, and all 10 must-fix ones were real: a note written from a page title instead of the
  page's own key (the town maze's one dot per street piece, the either-or clue) teaches the opposite of the page.
- **Adding a lesson to a live unit (E-0, 2026-11-25):** every unit check, check of the year and placement check names
  lessons by NUMBER, and the sub days name lessons by the class day they are taught. So: append a lesson at the end of
  its unit where the design allows it (no number moves); where it must go first, move the numbers in
  `scripts/assessments/year/en.json` (and any placement blueprint) by one and rebuild exactly those checks, which keep
  their forms (tasks come from point and type, not number). A placed lesson also moves every later lesson of its plan
  by its days: run `units/gates.js` and let P8 name the week or time-of-year pack that now reviews a lesson taught
  after it; trade reading blocks between neighbouring weeks (as `build-en-weeks.js --grades=<g> --plan` proposes)
  rather than rebuilding all the grade's weeks, which reshuffles guest scripts. A row that was "not in any plan" may be
  reviewed by an old pack: placing it can make that pack wrong (the mystery animal and g2-middle-1).
  - **(TX7, 2026-12-16) the English placement ladders now name lessons by KEY** (`STEPS_EN` in
    `scripts/assessments/placement/draft.js`; a string second item is resolved to the lesson's number on every draft).
    Before, numbers had drifted silently since TX4: the draft took OTHER lessons than the reviewed blueprint. After any
    placement batch: (1) the year rulings (`rulings.*.place` of `year/en.json`) still name a unit by id; when a split
    moves those lessons, point the ruling at the new unit; (2) build the NEW split units' unit checks BEFORE
    `--unit-tasks` and the year build (status.js counts live units without a check); (3) `assemble.js --loc=en --year`
    and `--placement` are separate runs (plain assemble writes the unit checks only); (4) a placement build that prints
    "not in the check: lesson N" skipped a step (its boxes all taken): give the ladder a `looseOfYear` ruling with a
    measured reason and rebuild that check (`--placement --unit=<id>`), never ship a ladder with a hole.
- **Live pages built before a data fix keep the old facts:** a data fix (here animal-facts.json, 2026-11-04) changes
  no live page by itself. After a data fix, rebuild the type's live pages from today's data (`guessfix-regen.js
  --only-live`), compare pixels AND text with the live PDFs, and republish only the pages whose text is wrong; layout-
  only differences (where a title breaks) stay as they are.
- **A position tell found on a live page (K-069, 2026-11-25):** fix the generator so it changes ONLY pages with the
  defect (a swap after the random choices, no new randomness), prove it on thousands of seeds against the old file
  (identical vs fixed), rebuild the live pages of the type, compare pixels with the live PDFs, then READ every page that
  differs side by side: a page can differ only because an earlier library change shifted its pool, and such a page
  without the defect is not republished.
- **An in-place republish never carries `--noindex` for pages that Google shows (2026-12-22: it hid 4 indexed pages; the
  marker is sticky and does not come off by itself).** `stage-p/publish/pub-upd-own.sh` reads the state of every page first,
  keeps it, and stops on a mixed batch: split it. After it: no `noindex` in the robots line of a page that was visible.
- **After ANY in-place republish, in this order:** `audit-update-injections.js` (+ `restore-update-injections.sh
  confirm`), `scan-lost-tails.js` and `restore-update-identity.js <list> --at=2026-11-18T22:34:15Z --confirm` (the baseline's "captured"; read it from the file if the baseline was taken again) (also for
  the list of exempt pages republished since the baseline), then `repoint-deck-canonical.js --types=<families>
  --locale=<l>` as the LAST server step (never without `--types`; second pass must change 0; the families of EVERY
  republished deck, noindex included: noindex decks can have landings, and on 2026-11-19 27 were left self-canonical
  when only the indexable decks' families were repointed), then
  `node scripts/seo/identity-snapshot.js --compare=docs/SEO/daily-system-baseline/baseline.json --origin=127.0.0.1` on
  the server, then clean `_staging`, `.publish-cli-staging/<batch>*` and the logs.
- NEVER run `append-demand-title-tail.js --confirm` without `--slugs-file`: it would tail about 120,000 noindex copies.
- A regeneration log with "failed: N" is not closed by a later round that does not name the page: run
  `republish/unresolved.js` (in the handoff folder) after a republish round and deal with every page it names.
- Read live files through the origin (`curl --resolve www.lessoncraftstudio.com:443:65.108.5.250 …`): the edge cache
  keeps PDFs for an hour and answers scripted requests with a challenge page.
- A real-browser check of a maker without a login: `C:\Users\rkgen\lcs-handoff-1118\live-position-words.js`
  (puppeteer on the origin, the access answer given locally).
- The permission check blocks removals of live content that the operator did not ask for in his own words: ask first.
- **Stage E lessons (2026-11-26).** Each was paid for once.
  - **Building and staging page types:**
    - New page types of a stage are built by ONE Opus builder per batch with a family gate (render-measured checks,
      poisons both ways, byte identity of existing pages); then ONE native teacher reviews TEXT-DUMP.md and the contact
      sheets; then a short re-check.
    - Two builders may share `i18n/strings.*.json` and `level-instructions.json`. Commit only your own ids with
      `C:\Users\rkgen\lcs-stage-d\stage-ids.js <ids> <files>`; it uses git plumbing and never touches the working file.
  - **Level Set recipe:**
    1. Write `tools/level-set/<config>.config.js` and a `check-zips-<prefix>.js`.
    2. `build-waves.js`, then `cli.js generate --wave`, then check-zips.
    3. scp to `_staging/<prefix>`, then `publish-wave.js --noindex` (dry, then `--confirm`).
    4. `units/year/after-publish.sh <prefix> <codes>`.
    5. `node C:\Users\rkgen\lcs-stage-d\print-only.js <codes> "<note>"`, then `build-assets.js`.
    Notes on the recipe:
    - `levelSetWords` must name the TASKS of a copy, or every level keeps one copy.
    - A page title has 70 characters; a long lesson name goes into `printTitle`.
    - A type maps to a point in `type-additions.json`; a new point comes with its lessons (add-points script).
    - **A new teaching point of ONE country, before its release (2026-12-28):** entry in `extra-points.json` and `type-additions.json` (the builder); then the lead: its place in `order.json`, what it needs in `prerequisites.json`, rows in that country's `crosswalk-authored.json`, and `node P/publish/m/none-points.js <loc> "<point>=<why the others do not have it>"` for the fourteen other registries; every `build-*.js`, `gates.js` of curricula and teaching graph. Entries of a batch that is still being written stay out of the commit (`after-pages.sh` leaves the four shared files out unless NEWPOINTS=1).
  - **Placing lessons:**
    - A lesson hands out only pages of its OWN point.
    - Every lesson needs two real assets: a page plus a tool that models the point, or a hands-on routine of at least
      120 characters.
    - A design unit becomes a new unit only with at least 4 lessons and without taking lessons out of live units.
    - `prefer` hands out chosen copies (read the live PDFs to pick them).
    - Order of steps after placing or moving a lesson: `notes/apply.js`, `assemble.js`, `apply-pacing-to-defs.js`,
      `assemble.js` again, then `--check`.
    - A unit check names lessons by number. Rebuild the checks of changed units (`build-checks.js --unit=`) and
      compare with the committed set: a unit must never lose its check.
    - Where a check cannot be rebuilt (sv-f-ma-former: its lesson 1 pool changed with the 2026-11-25 picture fixes),
      APPEND the new lesson and carry the committed check over. Its out/ entry is rebuilt from the site entry; the
      mapping is in `scripts/assessments/assemble.js`.
    - The assessment gate T3 catches a check built before a lesson title changed: rebuild that check.
    - A guide cover lists every lesson, so 12 long German titles overflow it (34 px); 10 fit.
  - **Applying reviews:**
    - A reviewer's replacement may be a PHRASE, not the whole field. `C:\Users\rkgen\lcs-stage-d\e3\apply-review.js`
      replaces whole fields, so first compare each replacement's length with its field. Splice phrase rows by hand
      (`e3/de-phrase-fixes.js` shows the pattern).
    - Every must is reproduced on the page picture before it is applied.
  - **Tools:**
    - A tool fix ships by copying `mini tools/<tool>.{js,html}` to `/var/www/lcs-media/mini-tools/` (and chown
      lcs-media) BEFORE deploy.sh, with the `?v=` of the html bumped.
    - Run the tool's own gates: `verify-`, `smoke-…-locales`, `mutate-`, `audit-…-locale-layout`.
  - **Agent briefs:** write each brief from the artefacts (`lessons.json` from `place-ready-stage-e3.math.js --list`),
    never from memory.
- **2026-12-13, two traps of one deploy:** (1) `upload-looks.sh <loc> --prune` runs ONLY after `deploy.sh` printed
  "Deployment complete!": a deploy that stops at a gate leaves the OLD release live, and the prune had removed 4 pictures
  it still showed (fixed by the redeploy). (2) A new or changed lesson also needs `node scripts/curriculum-pages/assemble.js
  --loc=<l>` (the checklist pages count lessons; deploy gate Q1 "pages.<l>.json is not what assemble.js writes").

- (2026-12-16) **A year check's screen form follows its PRINTED parts, alternates included.** When the print build gives a place's part to an alternate (its first choice had no box left), `build-checks --screen --year` used to drop that place (it kept only places whose FIRST type was printed): two English year checks lost their screen form ("2 lesson(s) with cards; no check") and three de/sv forms lacked a part, silently. Fixed in build-checks.js (the place is kept when any of its alternates' types is printed; the alternate loop takes only a printed type). Check after any year rebuild: every printed part type stands in `out/check-screens/<l>/<id>/a.json`.

- 2026-12-24: `restore-update-identity.js` puts an older long title back on pages whose title was shortened on purpose (about 200 per language). `/root/chain.sh` (copy: `stage-p/publish/chain.sh`) therefore writes `/root/HEADS-<loc>.tsv` again as its step after the tails: after a title run, save the final list there. Prove it with `fix-deck-heads.js` without `--confirm`: "to change 0". `prune-superseded-versions.js` stops with E2BIG above a few thousand pages: fixed the same day (parts of 500). An older address of a renamed page is a link of its own and may point to the FIRST version of the new page: deleting that version broke 977 of them for half an hour (repointed); the tool now refuses such a folder. A ZIP in `out/staging` is old only when its `generated_at` is earlier than the live manifest's: publishing compresses the PDF, so sizes always differ.
- (2026-12-24) **A wave that fails its trial names the reason on the SERVER only**: `/opt/lessoncraftstudio/.publish-cli-staging/<batch>/_errors.txt`. Seen: easy and hard copies with one title (`TITLE_NON_UNIQUE`: put the level into the title), a description under 120 characters. One bad page of 868 stops the whole wave: correct the ZIP, empty the upload folder, publish again.
- (2026-12-24) **Never start several ssh or scp runs in a row beside a publishing queue**: the server closes new connections ("Connection closed by … port 22") and the queue's own upload fails. One connection at a time; after such a failure empty the half-filled upload folder first.
- (2026-12-24) **A picture list (`vocabulary` in the manifest) leaves out drawings of the language itself** (nest, nose, hamster, sled, moose). Gate P4 then says the script names a picture the page does not show: LOOK at the page before you change the script; a page that shows it goes into `SEEN` in `scripts/sub-plans/page-pictures.js`.
- (2026-12-24) **A renewed page keeps its old heading.** Compare per type (live heading against the title of the strings file), then run `fix-deck-heads.js`. Lessons, plans and collection pages (`seo-landing-hubs/<l>.json`) name the sheet too: refresh them in the same round.
- (2026-12-24) **`sortKey` in `data/b2/collation.js` without a memory made one alphabet gate run for more than an hour**; a function a generator calls per comparison keeps its results (Map per language and word).
- (2026-12-24) **A browser timeout in a maker gate is a finding, not noise**: a maze page needed 414 seconds, and a teacher would have waited as long.

- **Two lanes of one class placed side by side (1 January 2027):** each copy of a sheet stands once per class in the substitute lessons, and a lane that names its sheets week by week (`SPARE` in sub-pool) fails when the other has taken them: "no page left", "nothing written", then no pack at all, while every other gate still passes. Look for `place-subs.log` FAIL first. Repair: another calm sheet per week (`spare-try.js`, `spare-set.js` of `it/units-lit-3`), `capLowerG3` in sub-lessons (gate: 5 mornings), a text per new type, every copy with its own printed direction in `sub-hand`, a point with a text in ONE file only.
