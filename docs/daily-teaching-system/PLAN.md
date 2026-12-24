# The Daily Teaching System — master implementation plan

**Status:** PLAN ONLY (written 2026-11-11). Nothing in this file is built. Each part below is a separate task, started only when the operator prompts it.
**Source:** `C:\Users\rkgen\Desktop\notes\strategy\indispensable daily teaching system.docx` (operator strategy note).
**How to use this file:** the operator says "implement Part N" (or a sub-part such as "Part 4.3"). The session reads this file, then the part's own section, then the files that section names. Every part ends with a record appended to §12 (the progress log) so the next session knows the state.
**Since 2026-12-13:** read §0 first (cost discipline, the per-language recipe and its budgets). The progress log moved to `LOG.md`; append there, read only its last entry.

**Standing language rule for every part:** `en` = American English (CCSS, US grade names, US coins, mm/dd dates, "math"), `es` = Mexican Spanish (SEP, pesos, "primaria", ustedes), `pt` = Brazilian Portuguese (BNCC, reais, "1º ano", "você"). Never British English, Spain Spanish or European Portuguese. Every native review brief states this in its first line.

---

## 0. Cost discipline and the per-language recipe (2026-12-13) — READ THIS FIRST, it overrides the rest where they differ

The operator (2026-12-13): *the outcome does not justify the cost; cut the cost of the remaining work by at least 50% without
lowering quality.* This section is the answer. **Fable's plan below still defines WHAT "complete" means (§13 + the Parts);
this section defines HOW the remaining languages are built.** Where a line below says "made natively per language",
"its own year map", "rebuilt per locale", read it through these rules. Progress log: `LOG.md` (moved out of this file).

### 0.0 THE 2x USAGE PERIOD (until 3 January 2027) — while it lasts it overrides the agent and order limits below

Operator 2026-12-24, verbatim: *"I still have 2x usage gift until 3rd of January. So, the next session should have the same rules as this
session."* The first period (21 to 24 December: sv, fr, no, nl side by side, up to 12 agents) finished four languages. From 4 January 2027,
or when the five languages below are complete, rules 5-10 and §0.4 hold again (2 agents, one language at a time).

1. **Four languages at once, then the fifth.** Finnish, Danish, Italian and Mexican Spanish start together; Brazilian Portuguese starts as soon as a
   lane is free. Closest finished siblings: Danish from Norwegian and Swedish; Finnish from Swedish (its own reading instruction); Italian and
   Spanish from French; Portuguese from Spanish. Each is made for its own country and curriculum, never translated.
   When agents are scarce: readers first, then the language nearest to complete, in the order fi, da, it, es-MX, pt-BR.
2. **Up to 12 Opus agents, at most 6 of them rendering** (measured 2026-12-22). Start with 8; go to 12 after an hour without browser
   timeouts. One wave generation, one publish, one deploy at a time. One builder per subject AND band.
3. **Nobody overwrites anybody.** Shared JSON only through `scripts/daily/shared-put.js`; type numbers, Level Set prefixes and batch names from
   `lcs-stage-d/stage-p/RESERVED.md`; pages rendered through `scripts/daily/render-slot.js`. Every brief starts with `stage-p/PRIMER-COMMON.md` and
   names the fault lists in `stage-p/briefs/`. Only the main session rebuilds generated files, edits `interactive-level-set-types.ts`,
   commits, publishes, deploys.
4. **Deploy gates on a separate checkout** of the commit (`run-deploy-gates.js`, `LCS_REPO`); remove its `node_modules` links with
   `cmd /c rmdir` BEFORE the checkout is removed.
5. **Unchanged:** the native and pedagogical check before every publish, one review and one fix round per batch, reuse before build, pictures only
   to a slot, every gate, the full bar (9b, 9c), what is reserved for the owner.
6. After every round: LOG, HANDOFF, STATUS, commit, push, leftovers deleted. A usage stop must lose nothing.
7. When all five are complete: the second and last maker release (the first went live on 24 December 2026).

### 0.1 What the work so far cost, measured from the session transcripts

Unit = the price of 1 M uncached input tokens (cache read ×0.1, cache write ×1.25, output ×5). Measured with
`node scripts/daily/session-cost.js` (2026-12-13).

| Session | Dates | Units | Delivered |
|---|---|---|---|
| 655f298a | 11-11→12 | ~570 | the plan |
| 4ee6f0a7 | 11-12→15 | ~1,270 | Parts 0-7, English |
| eaba7f8d | 11-15→18 | ~2,960 | English literacy + maker audit (17,900 pages republished) |
| 31da0171 | 11-18→26 | ~2,960 | English stages B-D, German + Swedish math |
| 58728951 | 11-29→12-02 | ~2,270 | Stage F start + live fix rounds 3-10 |
| 16efbd06 | 12-06→08 | ~1,170 | German literacy + Sachunterricht, fr/no/nl math |
| f113dc72 | 12-08→13 | ~760 | German finished, Swedish literacy + NOSO-1 |

≈ 12,000 units. Agents were 75-85% of every building session. What went wrong:

1. **Fixed load on every turn.** An agent's first turn was ~200K tokens before any work; `CLAUDE.md` alone was 366 KB
   (~100K tokens) and sat in every main and agent turn — about a quarter of all spend. Cut to ≤ 80 KB on 2026-12-13.
2. **Contexts near the ceiling.** Agent turns had a median of 300-350K tokens, main turns 363K; a builder ran ~1,000 turns;
   full-context cache rewrites carried two thirds of agent cache writes. Causes: whole files `cat`-ed, review dumps
   re-read, gate output printed in full, agents waiting inside long jobs, a main session living 5 days.
3. **New worksheet types built per language** — 36-46% of agent spend. German and Swedish each got ~120-145 new literacy
   types and ~70-100 new science/social types, each from a from-scratch national year design. **The adapt recipe built
   complete math + thinking years for fr, no and nl for 84 units in total (~28 per language).** The operator's 12-07 rule
   "every new language = the English year adapted by a native teacher" was not carried into literacy or Sachunterricht/NO-SO.
4. **Live fix rounds** (11-29 → 12-07): ≈ 1,100 units, 57% of that session's agent spend. Stopped by the operator on 12-07.
5. **Drawings for an inventory, not a slot.** Of ~150 Sachunterricht drawings, 49 sat installed and unused and 35 were kept
   out (told the answer, no row, weaker than the library). Art took 13-15% of agent spend.
6. **Documents as a cost.** This file had a 509 KB log in it, the memory held a second 509 KB log, HANDOFF had four
   conflicting "where to start" notes, and the index said "read the ALWAYS documents in full".

### 0.2 The rules (quality rules unchanged: one native + pedagogical reviewer per task over everything that ships, my own read of rendered samples, every gate poison-tested, rebuild never translate, pedagogical mistakes fixed at once)

1. **Reuse before build.** The native adapter maps every lesson of a language to (a) an existing type in that language
   (~1,240 per locale), or (b) a sibling language's type **made in this language** (new bank + native strings; pattern
   `scripts/worksheet-gen/types/_shared/su-de-1-german.js` germanize(), `data/noso/noso-sv-*-swedish.js`). A **new type**
   only for a must-line neither can teach, written in a NEEDS list with a one-line reason. Siblings: **no, da ← sv ·
   nl ← de · it, es, pt ← fr · fi ← the syllable engines + the sv/de patterns.**
2. **One national year per subject = the English (or sibling) year adapted** by one native teacher and regrouped into the
   country's subject (découverte du monde / questionner le monde, naturfag + samfunnsfag, oriëntatie op jezelf en de
   wereld, ympäristöoppi, natur/teknologi + historie, scienze/storia/geografia, conocimiento del medio (SEP: Saberes y
   pensamiento científico, Ética naturaleza y sociedades), ciências/história/geografia). This is the math recipe applied to
   literacy and science/health/social. **No year design from scratch.**
3. **Draw to a slot only.** A drawing is made only for a BUILT type whose gate names an empty slot; the slot is named in the
   brief. No inventory lists. One artist run per language.
4. **One builder per subject per language** carrying the whole NEEDS list; one reviewer over the whole dump; the fix goes
   back to the same builder (SendMessage) while its context is under 250K, else to a fresh agent with the review file;
   one Level Set per subject.
5. **Every agent brief opens with a PRIMER:** the exact files to read (with line ranges), the pattern file to copy, the gate
   command; no exploration beyond them. Inside agents: command output to a file, print ≤ 40 lines; never `cat` a file over
   300 lines (offset/limit, never re-read a chunk); images only for the sheets under review. **Jobs over 5 minutes (wave
   generation, gate suites, uploads, deploys) are never waited on inside an agent** — it hands back; the main session runs
   them in the background.
6. **ONE SESSION = ONE WHOLE LANGUAGE (operator 2026-12-21, standing; replaces "one session per step").** *"The goal should
   be to complete the whole transformation for one language before ending the session and the quality and completeness
   should always be prioritized over the cost."* The session's /goal is the language complete (rule 9b + 9c), not a step of
   it. The steps of table 0.3 are milestones inside the session: each one ends reviewed, deployed, verified live and
   logged, with HANDOFF START HERE current (so a compaction or a usage pause loses nothing), and the session goes straight
   on to the next. It ends only when every STATUS row of the language is ✅. An interrupted session is resumed on the SAME
   language. The main session reads only STATUS.md, HANDOFF START HERE, this §0, §13 and the Part
   section it builds (with offset/limit); waits with Monitor/background notifications (no sleep loops, no peeks while an
   agent runs); reads images only for the final personal read (360/768/1024 of a sample).
7. **No fix rounds on live pages.** Only FALSE content is fixed the same day; everything else goes to `DEFECT-QUEUE.md`.
   The language's worksheet-page defects are republished in ONE batch as the last milestone of its own session (2026-12-21:
   a language with known page mistakes is not complete). Only what needs the maker release waits for the long build after nl.
8. **Checks, checks of the year, placement and sub plans: one agent per language** after its units, reusing the en and
   sibling check hooks for shared types (per-language hooks only for that language's new types) + one reviewer.
9. **THE READERS ARE A CORE PART OF THE TRANSFORMATION, NEVER AN EXTRA (operator 2026-12-21: "sometimes you forget about
   the readers as if it is not a part of the transformation").** They start FIRST in every language and run as their own
   lane beside the units: one of the two agents writes readers from the first milestone until 300 are live. Every goal,
   prompt, report and "what is left" list names them. **300 per language is the bar (§13; operator 2026-12-13: "There are supposed to be more than 300 books for
   each language according to the original plan").** The earlier line here ("60 is the bar, 150/300 later") contradicted
   the operator's ruling of 2026-11-12 (line "as comprehensive as possible" below) and is struck. A language is not
   complete below 300 books, in both series (about 40 % first reading, 60 % theme readers). Built in batches of 60: one
   writer + one native reviewer per batch, the decodability gate, my own read of a sample. Stories adapt the sibling's
   set (fr and fi: the English set) — same story, same pictures — rewritten natively inside the reading scope.
9c. **(operator 2026-12-14: "I shouldn't need to remind you for every language. Analyze thoroughly and make sure that
   each language has the corresponding curriculum exhaustively.") Complete also means its OWN curriculum, exhaustively**
   — `CURRICULUM-PLAN.md`: every band the site serves as the country names it (preschool P, the year before school K,
   grades 1-3); every official framework of those bands and subjects registered; every objective P-3 of every owed
   framework taught by a live lesson or ruled out with a reason (`curriculum-rulings/<registry>.json`); every band and
   subject group ≥ 80 % of the English lessons. Measured by `scripts/daily/curriculum-breadth.js` and the two STATUS rows
   "Breadth like English" and "Curriculum lines". `coverage.js` "0 gaps" alone never means complete again.
9b. **A language is complete only at the full §13 bar, measured:** `coverage.js --loc=<l>` with **zero** gaps (a frozen
   `coverage-known.<l>.json` list is open work, not a ruling, and must be emptied), readers ≥ 300, every STATUS row ✅,
   its science/health/social built; its worksheet-page defects republished (rule 7; only maker items wait for the long build after nl). STATUS.md measures the rest.
   **And visible (operator 2026-12-13: "As soon as a language is 100 procent complete everything should be reflected on the
   homepage and related hubs and pages of the corresponding language. You cannot build something and keep it hidden. Do it
   in a professional way and your design should always be top quality."):** every product live in the language (units
   and year plans, checks and placement, sub plans, curriculum checklists, readers, the tracking system / class links,
   worksheets, makers, tools, activities) has its designed place on that language's homepage, its hub pages, the menu
   and the pages that relate to it (e.g. a unit page names its readers and checks), in the language's own words, judged
   at 360/768/1024/1366 beside the existing homepage rooms. A gate fails a deploy when a product is live in a language
   but its homepage room or hub link is missing (`scripts/readers/gate-homepage-room.js` is the first; it grows to every
   product).
10. **Quality and completeness before cost (operator 2026-12-21).** The figures of table 0.3 are ESTIMATES, never limits: no
    milestone is cut, thinned, postponed or ended because of its cost. Measure each with
    `node scripts/daily/session-cost.js` and write the units in the LOG line, to know, not to stop. What stays is waste
    avoidance that costs no quality: rules 1-5 and 8, at most 2 agents at a time, no fan-outs.
11. **Documents stay small.** LOG entry ≤ 10 lines; HANDOFF START HERE ≤ 60 lines, replaced never stacked; no progress log
    in memory; CLAUDE.md ≤ 80 KB (programme detail goes to `docs/claude-md/`).

### 0.3 The per-language recipe and its estimated cost (estimates, never limits: rule 10)

| Milestone | Agents | Estimate (units) |
|---|---|---|
| 1. Adapt each missing subject's year (literacy; science/health/social; math + thinking where missing) to the country; each lesson → existing / sibling-made / NEEDS type (`scripts/units/year/dump-adapt.js`, `type-work-list.js`; briefs `year/ADAPT-BRIEF.*.math.md`) | 1 teacher per subject | 30 per subject |
| 2. Build: sibling types made in this language + the NEEDS types, family gate, one Level Set per subject | 1 builder + 1 reviewer per subject | 150 per subject |
| 3. Drawings for the slots the step-2 gate names | 1 artist | 40 |
| 4. Units, notes, guides: `draft-defs.js --repeat --write` → 2 note writers (`author-sheet.js`) → 1 reviewer (`dump-units-review.js`) → fix → `notes/apply.js`, `assemble.js`, `gates.js`, `build-guide.js`, `build-year-plan.js` | 4 | 40 per subject |
| 5. Unit checks, checks of the year, placement, sub plans | 1 + 1 reviewer | 60 |
| 6. Checklist pages, 11.8 native audit, teaching section + looks | 2-3 | 50 |
| **0 (starts first, runs beside 1-7). READERS to 300** (scope + lexicon if new, then batches of 60: 1 writer + 1 reviewer each) | 2 per batch | 40 per batch of 60 (≈ 200 per language from zero, 160 from 60) |
| 7. That language's DEFECT-QUEUE pages, deploy, verify live, LOG line | 1 | 30 |

**≈ 500-650 units per language, against ≈ 1,500 for German or Swedish.** Two deploys per language (after step 4, after
step 7), the local deploy gates once before each. **The long build is NOT per language:** the defect batch of
DEFECT-QUEUE.md with its one **maker release** (a full `scripts/makers/build-bundles.js`, ~2 h 10 min, + its gates and
`release-pack.js`) runs ONCE when the first six languages (en, de, sv, fr, no, nl) are complete, and once more after the
last five (operator 2026-12-07, confirmed 2026-12-13: "we had decided to do it less often and scheduled it after the
Dutch completion"). Only defects that need the maker release wait for it; a language's page defects are done in its own session (rule 7).

### 0.4 Order and what is left (until 3 January 2027: §0.0, fi + da + it + es-MX together, then pt-BR)

**Re-ordered 2026-12-13 (operator: "Why you never complete a language before you move on? Even the Little books … of
English is not complete").** Measured that day: English, German and Swedish were each marked done with open work.
- **English:** readers 63 of 300; `coverage-known.en.json` 5 gaps (plans short of 28 weeks: literacy G1 26, G2 27,
  G3 24; science G1 27, G3 25).
- **German:** readers 60 of 300; 2 gaps (placement letters-sounds is a pilot, placement multiplication facts not built).
- **Swedish:** readers 60 of 300; 2 gaps (förskoleklass svenska 17 of 28 weeks; placement multiplication facts pilot)
  + (b)-(g) below.

Order (operator 2026-12-13: "Complete English first then German, Swedish, French, Norwegian, Dutch then build then continue"; the Swedish step (b) is parked with its review done): **English to the full bar** (literacy and science weeks to 28,
readers to 300), then **German** (the 2 placement checks, readers to 300), then **Swedish** ((c)-(g), förskoleklass
svenska to 28 weeks, placement, readers to 300), then fr → no → nl, **then the defect batch + maker release of the six**, then fi → da → it → es-MX → pt-BR, each to the full bar
(rule 9b) and live before the next. The tracking system (Part 9) is part of English's 100 % (operator 2026-12-13): switched on (numbers-only, as the legal decision allows), every content kind reporting, checks on screen. Then Part 10, Part 13.

---


## 1. What the strategy note asks for, in one paragraph

Change what a subscriber buys from "a large shelf of supplemental worksheets" to "the thing I teach from every day". Six additions: (1) multi-week units with a scope and sequence, (2) alignment to each country's official curriculum, (3) diagnostic and benchmark tests with paid keys and grading sheets, (4) 300+ printable decodable and guided readers per language, (5) one-day emergency packs for a substitute teacher, (6) an optional class link that sends a child's results on interactive pages back to a teacher dashboard.

## 2. What already exists that this plan builds on (measured 2026-11-11)

| Asset | State | Where |
|---|---|---|
| Teaching-point map | 303 teaching points (K 89 · G1 83 · G2 77 · G3 54), each with skill, CCSS/other code, strand, the worksheet types that teach it, the activities that cover it, and planned activities | `docs/activities-rebuild/coverage/coverage-map.json` |
| Teaching order by strand | 70 ladder types ordered per subject and strand, one order for all 11 locales | `frontend/content/level-set-pathways/sequence.json`, `frontend/lib/level-set-pathways.ts` |
| Differentiation | Level Sets: easy / core / hard pages of one worksheet face (~650 ladders per locale), set pages, class record sheet PDF with a placement rule (5,943 live) | `frontend/lib/level-sets*.ts`, `scripts/worksheet-gen/tools/level-set/` |
| Printables | 1,190 worksheet type files (K 473 · G1 379 · G2 227 · G3 111), ~201,800 deck pages, ~36,500 static landing pages | `scripts/worksheet-gen/types/` |
| Interactive pages | 443 of 811 in-scope templates have a screen version; a generic screen engine design covers 208 more | `docs/makers/INTERACTIVE-AND-SHARING.md` |
| Makers | 59 worksheet makers, 1,042 templates, recipes saved per teacher, student and colleague share links | `scripts/makers/`, Prisma `MakerRecipe`, `MakerShareLink` |
| Activities | 204 rebuild rows (rows 1–176 rebuilt and live; rows 177–204 still in their old form) + 111 designed new instruments (#205–#315), 6 blocked on art | `docs/activities-rebuild/ORDER.md`, `new/NEW-ORDER.md`, `new/backlog.json` |
| Classroom tools | 61 tool keys registered | `frontend/config/live-tool-slugs.ts` |
| Framework names | Per-locale national framework NAME and strand/domain names in 11 languages; CCSS code as machine anchor; `/standards/<code>` hubs for CCSS only | `frontend/lib/frameworks.ts`, `frontend/lib/seo/strand-names.ts`, `app/[locale]/standards/[code]/` |
| Phonics data | Gated syllable-split word pools per locale (en 912 · de 1,032 · fr 811 · es 945 · pt 893 · it 980 · nl 1,063 · sv 995 · da 791 · no 828 · fi 1,122), mostly picture nouns | `scripts/v2-data/verify-syllable-boundaries/output/approved-words-<loc>.json` |
| Reading banks | Sight words, reading passages with levels, blends, rhymes, CVC build banks | `scripts/worksheet-gen/data/literacy/`, `data/reading/` |
| Booklet precedent | Two shipped one-sheet booklets (tracing booklet K-500, mini coloring booklet K-516) | `scripts/worksheet-gen/types/k/` |
| Share links | `PlayLink` (decks), `ActivityPlayLink` (activities), `HostedWorksheet`, `MakerShareLink`; all carry a view count only, no results | `frontend/prisma/schema.prisma` |
| Paywall | Free account: 3 downloads a month, 3 makes a month, 10 plays a day; subscriber ("Teacher" plan, $69/year or $8.99/month) unlimited; share links, collections, workspace and saves are Teacher-only | `frontend/lib/quota.ts`, `frontend/lib/entitlements.ts`, `frontend/config/lemonsqueezy-product-config.ts` |
| Story programme | Interactive storybook engine live; 5 of 250 English stories shipped (preview only); Story Studio live but dark | memory `project_story_library_250.md` |

**The gap the note names is real and specific:** the pieces exist but nothing tells a teacher what to teach on Tuesday of week 6, nothing proves a child grew, and nothing comes back from the interactive pages. The plan therefore builds very little new *kind* of content for items 1, 2, 3 and 5. It builds a **content graph** and assembles products from it. Item 4 (readers) is the one large new content programme. Item 6 is new infrastructure.

## 3. Conflicts with standing rules that the operator must settle first

These are not objections. Each one is a place where the note reverses a recorded ruling, so the first session must not guess. **C1 and C2 were settled by the operator on 2026-11-11 (see §11): lesson plans are built, and progress tracking is built as the note describes.**

| # | Standing rule | What the note asks | What I recommend |
|---|---|---|---|
| C1 | CLAUDE.md top amendment 2026-05-17: lesson plans, teaching packages and themed bundles were removed; any task touching them must stop and ask | Units that contain lesson plans | Treat the note plus the 2026-10-28 ruling ("lesson plan for every topic, referring to all relevant content") as the approval to rebuild. Keep the new bar from that ruling: a plan is assembled from real content it links to; no unit exists for a topic without content behind it. The old domain died on generic filler, so Part 4 has a filler gate. |
| C2 | "NO progress tracking" (operator-locked), no student accounts, no session tracking (CLAUDE.md §3.4, §4.4, §11) | Results sent to a teacher dashboard | Confirm the reversal in writing. Keep the half that protects children: no student accounts, no child-visible score, streak, timer or ranking. Data exists only when a teacher creates a class link. |
| C3 | Level Sets v2 red line: "the paywall does not change"; `quota.ts` and the pricing copy are off limits | Unit bundles, test keys, grading sheets and rubrics behind the Teacher plan | No change to `quota.ts` caps. New items use the existing Teacher-only pattern (`requireActiveSubscriber`), the same way share links and collections already do. Individual worksheets stay exactly as they are, as the note itself says. |
| C4 | Visible copy never claims "free"; a paywall sentence must name the real plan (`pricingPage.tier.name`) | New marketing surfaces | Every new page reads the plan name from the catalogue; a free-claim lint runs on visible fields only. |
| C5 | Churn freeze lesson (forensic audit 2026-07-10): mass rewrites of titles, metas, canonicals or slugs of indexed pages deepened the traffic crash | "With minimum harm to the current SEO" | §5 below: the whole programme is additive. No existing indexed page changes its title, meta description, canonical, h1, slug or hreflang. |
| C6 | Server disk rule: the server holds only what it serves; every new file class needs an expiry or a reason | Bundles, readers, test PDFs | Bundles are built in the teacher's browser from files that already exist (no second copy). New PDFs are measured on the pilot before any fan-out. |
| C7 | Rule #1: no agent fan-outs. Rule #2: a native-speaker check and a pedagogy check on every content task | Content in 11 languages | Each part states its review budget: one reviewer per task over a compact text dump, plus my own reading. Locales run one after another. |

**Factual notes on the strategy text itself** (so nobody builds the examples literally):
- A "4-week Kindergarten unit on Money" is not a US Kindergarten standard. Money is 2.MD.C.8 (Grade 2) in Common Core; Mexico, Brazil and most European curricula place coins in grade 1 or 2. The unit list comes from each curriculum, not from the note's example.
- "Germany: Lehrplan" hides sixteen state curricula. The national layer is the KMK Bildungsstandards for the Primarbereich. Part 2 aligns to the KMK standards first and treats state plans as an optional later layer.
- "Decodable" is an English-language reading concept. Every other language has its own first-reading method (syllable texts in Finnish and German, "lydrette" books in Danish and Norwegian, "klankzuivere" texts in Dutch, the syllabic method in French, Spanish, Italian and Portuguese). Part 8 rebuilds the reader programme per language. It never translates English books.
- "Benchmark" must not imply norms. We can ship curriculum-based checks with parallel forms. We cannot claim percentiles, standardization or measured effect sizes, and the copy must not suggest them.

## 4. Architecture: one graph, six products

```
                    ┌─────────────────────────────────────────────┐
  Part 1            │ CONTENT GRAPH                               │
                    │ teaching point ⇄ worksheets, level sets,    │
                    │ interactive pages, maker templates, tools,  │
                    │ activities (live + planned), readers, tests │
                    │ per locale, with availability               │
                    └──────────────┬──────────────────────────────┘
  Part 2            ┌──────────────┴──────────────┐
                    │ NATIONAL CURRICULUM REGISTRY│  teaching point ⇄ official objective,
                    │ 11 frameworks, source-cited │  grade placement per country
                    └──────────────┬──────────────┘
          ┌───────────┬────────────┼────────────┬─────────────┐
  Part 4  │ UNITS +   │ Part 5     │ Part 6     │ Part 7      │ Part 8
          │ year plans│ SUB PACKS  │ CURRICULUM │ ASSESSMENTS │ READERS (new content)
          │           │            │ PAGES      │             │
          └───────────┴────────────┴─────┬──────┴─────────────┘
  Part 3  shared delivery: Teacher-only gate, browser-built bundles, routes, sitemap shards, SEO gates
  Part 9  CLASS LINKS + RESULTS (micro-data) — reads the graph to report by skill and by national objective
  Part 10 THE REMAINING 139 ACTIVITIES — built last, slotted into units by re-running the assembler
```

Why a graph first: units, sub packs, tests and curriculum pages are four views of the same facts (which asset teaches which point, in which language, at which level). If each product keeps its own list, they drift, and a unit links a worksheet that a locale refused. One registry with one gate ("every referenced asset exists and answers 200 in that locale") removes that class of defect for all four.

## 5. SEO protection rules (apply to every part; each is a gate, not advice)

1. **Existing indexed pages keep their identity.** Before and after every deploy of this programme, a script compares title, meta description, canonical, robots, h1 and hreflang of a fixed sample (at least 200 URLs across deck pages, landings, topic pages, hubs, activities, tools, maker landings, standards pages) plus the URL count of every sitemap shard. Any difference fails the deploy. Precedent: `/root/ident.sh` from Level Sets v2; this programme extends it and commits it.
2. **New URL namespaces only.** Proposed (English path constant + native-language slug, the site's existing convention): `/<loc>/units/<slug>`, `/<loc>/curriculum/<slug>`, `/<loc>/assessments/<slug>`, `/<loc>/readers/<slug>`, `/<loc>/sub-plans/<slug>`. Never reuse a prefix that `middleware.ts` answers with 410 (`lesson-plans`, `teaching-packages`, `themed-bundles`, `bundles`, `guides`, `flashcards`, `ideas`, `start`, `blog`, `compare`, `gallery`, `apps`, `faq`). Google was told those are gone.
3. **Index hubs, not components.** One indexable page per thing a teacher searches for (a unit, a reader series, a test for a grade and subject, a sub pack for a grade, a curriculum objective group). Lesson pages, single reader pages, test forms and day pages are `noindex, follow`, self-canonical, and never in a sitemap, until data says otherwise. This is the Level Set recipe that is already live (noindex decks under 146 indexable hubs).
4. **No page ships thin.** An indexable page needs real content behind it in that locale: a unit with at least its full lesson list and assets, a curriculum page with at least the minimum asset count set in Part 6. A locale where the content is missing gets no page (a 404 is correct; an empty page is not).
5. **No crawlable facets.** Curriculum "filter tags" are curated static pages. No new query-parameter combinations on hubs. Any parameter that must exist is covered by the nginx facet cap and `robots.txt`, and canonicalizes to the bare path. Reason: the 2026-10-28 outage was a facet crawl.
6. **One sitemap shard per new surface** (next free ids), so each can be submitted and read separately in Search Console. IndexNow on publish.
7. **hreflang only between real siblings**; `x-default` only when an English sibling exists. New Next routes use `buildHreflangAlternates` from `frontend/lib/seo/hreflang.ts`; if a surface is rendered by the static landing renderer, the port in `render-landing-html.js` is used and both stay in sync.
8. **No cannibalization.** Each new indexable page is compared with its nearest existing landing or hub using the existing similarity gate (`scripts/seo-landing/gate.js`, thresholds unchanged). New pages target a different query face: "unit / lesson plans / weekly plan", "assessment / test", "sub plans", "decodable readers / mini-books", "curriculum objective". They never retarget "worksheets".
9. **Links to old pages are additive.** Existing landings, topic pages and set pages may gain one block ("Part of the unit …", "Curriculum objective …") through the proven augment path, with the head proven byte-identical. Deck pages get no new mass rewrite if a shared external script can do the job (see Part 9); if an injection is unavoidable it uses the marker-guarded injector pattern with `--check`.
10. **Paywalled previews are honest.** Anonymous visitors and crawlers see the same page: overview, lesson list, sample pages. Teacher-only files answer with the sign-in or pricing redirect for everyone. Pages that preview paid material carry `isAccessibleForFree: false` with the `hasPart` paywalled-section markup, so a preview is never mistaken for cloaking. Teacher-only PDFs are served `X-Robots-Tag: noindex`.
11. **Routes obey the production traps already paid for:** `export const dynamic = 'force-dynamic'` (never an empty `generateStaticParams`), fonts through `frontend/lib/fonts/`, every new route passes `scripts/preflight-indexable-routes.js`, nginx hub-cache covers the new prefixes.
12. **No staged release** (operator 2026-11-25). Every language is built in the ruled order and is indexable as soon as its pages are ready.

## 6. The parts at a glance

| Part | Name | Covers note item | Public pages? | Depends on | Rough size (sessions, estimate) |
|---|---|---|---|---|---|
| 0 | Decisions, baseline, demand harvest | all | no | — | 2 |
| 1 | Content graph | 1, 2, 3, 5 | no | 0 | 3–4 |
| 2 | National curriculum registry (data) | 2 | no | 1 | 12 (one locale each, plus setup) |
| 3 | Shared delivery platform + format pilots | 1, 3, 5 | pilot only, noindex | 1 | 4–5 |
| 4 | Units and year plans | 1 | yes | 1, 2, 3 | 6 for en, then ~3 per locale |
| 5 | Sub packs | 5 | yes | 1, 3, 4 (en) | 3 for en, then 1 per locale |
| 6 | Curriculum pages and school pack | 2 | yes | 2, 4 | 2 + 1 per locale |
| 7 | Assessments | 3 | yes | 1, 2, 3 | 6 for en, then 2 per locale |
| 8 | Readers | 4 | yes | 0, 3 | 8 for the engine and en, then 6–8 per locale |
| 9 | Class links and results (release 1 right after Part 0; release 2 after Parts 1–2) | 6 | no (teacher area) | 0 for release 1; 1, 2 for release 2 | 8–10 |
| 10 | The remaining 139 activities | (operator rule: last) | yes | 9 for the result contract | one activity per session, as today |
| 11 | One product: the menu, the hubs, the homepage and the way to the Teacher plan (added 2026-11-12; built before Part 8) | all | yes (old pages gain blocks; the homepage as a preview first) | 4 to 7 for what it shows | about 11 for English, 1 per further language |
| 12 | The whole school year: the missing content is created (added 2026-11-12) | 1, 2, 3 | yes | 2, 4, 8.1 | the year map says; the largest part |
| 13 | The Next.js 15 upgrade: the 23 remaining security advisories (added 2026-11-26) | — | no (technical) | 10 (operator rule: after it) | about one working day |

The size column is my estimate, not a measurement. The pilot inside each part produces the real number before the fan-out. **The order from 2026-11-12 on is the last paragraph of §13**; Part 10 stays the last content part, and Part 13 (the Next.js 15 upgrade) follows it (operator 2026-11-26).
**2026-12-13:** the measured costs and the per-language budgets that replace this column are in §0.1 and §0.3.

**Order (operator ruling 2026-11-11 moved Part 9's first release forward).** 0 → **9 release 1 (9.1–9.4)** → 1 → 2 → 3 → **9 release 2 (9.5–9.6)** → 4 → 5 → 6 → 7 → 10. Part 9 release 1 needs nothing from Parts 1–8, so it is built first after the decisions. Part 8 (readers) depends only on Parts 0 and 3, so it can be interleaved at any point after Part 3; it is the longest content programme and nothing waits for it except the reading slot in units and sub packs, which uses the existing reading passages until readers exist. Part 10 is last by operator rule.

---

## Part 0 — Decisions, baseline and demand harvest

**Goal:** nothing is built on a guess. Three outputs.

**0.1 Operator decisions — ALL SETTLED 2026-11-11, see §11. The list below is kept as the record of what was asked; do not ask again.**
1. C1 and C2 are settled (§11, 2026-11-11). C3 from §3 still needs a written ruling.
2. URL namespaces (§5 rule 2) and the native product names per locale. The names come from native panels in the parts that use them; the operator only approves the English ones here. "Sub Tub" stays an internal name: US teachers search "sub plans" and "emergency sub plans".
3. Units: grade span (K–3 as today, or also the pre-K band the catalogue already has), subjects in the first release (math and literacy; science and social themes later or never), and whether a unit's lesson plan text may be shown in full to free accounts or as a preview.
4. Assessments: which files are Teacher-only (the note says keys, grading sheets, rubrics; I recommend the student pages stay ordinary metered printables).
5. Readers: the count target per language as a quality-first ramp (pilot 12 → 60 → 150 → 300) instead of 300 at once, and whether a single reader page may be indexed later.
6. Class results: the privacy model (recommended default in Part 9: no names stored), retention period, whether free accounts get a trial class, and who reviews the legal texts (privacy policy, a data processing agreement for schools). I can draft; a lawyer or the operator must approve. This has calendar lead time, so it is asked now even though Part 9 comes late.
7. School purchase path: the note says principals approve budgets. Whether to add a quote and invoice request page (the school license was deferred to v1.5).
8. Activities: whether the build order of the remaining 139 may be re-sorted by the unit gap report (Part 10), or stays ORDER rows 177–204 then NEW-ORDER.

**0.2 SEO baseline:** commit the identity-snapshot script (§5 rule 1), record the baseline, and record 28-day Search Console and Umami numbers for the surfaces that will gain links (hubs, topic pages, landings, set pages).

**0.3 Demand harvest for the five new surfaces in 11 markets.** Reuse `scripts/seo-research/harvest-level-set-demand.js` and its report builder with new seed lists written per language: unit plans / lesson plans / weekly plans, the national curriculum's own name plus grade and subject, tests and diagnostics by grade, sub plans, first readers and mini-books. Output: `docs/SEO/daily-system-demand/` with a ranked list per locale. This decides which page types are indexable per market and what they are called. Known from the earlier harvests: demand shapes differ sharply by country, so no page type is assumed to exist in all 11.

**Done when:** §11 holds the rulings, the baseline is committed, and the ranked demand lists exist for 11 locales. **Review budget:** none (no content ships).

---

## Part 1 — The content graph

**Goal:** one machine-readable registry that answers, for any teaching point and any locale: which printable faces teach it (and at which level), which have a screen version, which Level Set ladder, which maker template makes more, which tool models it, which activity practises it (live, or planned with its row number), and later which reader and which test item belongs to it.

**Build:**
1. **Teaching points v2.** Start from `coverage-map.json` (303 points). Give every point a stable id (they have `tp` keys already), a normalized strand (today's strand strings are free text such as "Geometry / Visual Perception"; map each to one `STRAND_NAMES` key), a subject, prerequisite points, and a position in the teaching order (derived from `sequence.json` plus the worksheet type order, then reviewed).
2. **Asset index per locale**, generated, never hand-written:
   - printables: from the worksheet-gen type registry and, on the server, from deck manifests (which faces exist in which locale, at which levels, with which slug). Per-locale refusals are already recorded in the batch `hub-expectations.json` files; the index must agree with them.
   - Level Set ladders: from `export-ladders.js` output.
   - maker templates: from `scripts/makers/topic-map.js` and the inventory (template → type → teaching point).
   - tools: a new hand-reviewed table tool → teaching points (61 tools; `tool-categories.ts` only has four categories).
   - activities: from the manifests (live) and from ORDER.md rows 177–204 and `new/backlog.json` (planned, with status).
3. **Gates:** every asset reference resolves; every teaching point lists at least one printable; a per-locale "what a unit could use" report; a poison test for each assertion. Wired into `deploy.sh` as WARN first.
4. **Location:** `frontend/content/teaching-graph/` (points, tool table, order) + `scripts/teaching-graph/` (builders and gates). The server-side half writes its index under the media tree and the PC copy travels by scp, like the ladder exports.

**SEO:** no public surface. Zero risk.
**Review budget:** one pedagogy reviewer over the point order, prerequisites and the tool table (a compact text dump).
**Done when:** the graph builds for 11 locales, gates pass with poisons killed, and the "unit could use" report exists.

---

## Part 2 — National curriculum registry (the data half of note item 2)

**Goal:** for each of the 11 markets, a source-cited model of the official curriculum for the K–3 age band, and a crosswalk from every teaching point to the official objective and the grade where that country teaches it.

**Rule that governs this part:** nothing about a curriculum is written from memory. Each locale's session fetches the current official documents, stores the citation (title, publisher, year, URL, access date) and builds the registry from the text. Several of these frameworks were revised recently or are being revised, so the session must establish which version is in force.

**Frameworks to capture** (names as the site already uses them; structure to be verified from the primary source in each session):

| Locale | Framework | What the registry must model | Known issue to resolve |
|---|---|---|---|
| en (US) | Common Core State Standards (math, ELA) + NGSS for science rows | Already code-level in the data | Decide later whether large non-CCSS states (Texas TEKS, Florida, Virginia) get a crosswalk; demand harvest decides |
| de | KMK Bildungsstandards Primarbereich (Mathematik, Deutsch) | Competence areas and standards at end of grade 4, plus typical grade placement | Sixteen state plans exist; start national, add the largest states only if demand shows it |
| fr | Programmes officiels, cycle 1 and cycle 2 | Attendus by cycle and the yearly progression markers (CP, CE1, CE2) | Check which programme texts are in force; an existing row "Questionner le monde" was flagged as wrong by a reviewer |
| es (Mexico) | SEP Plan y Programas de Estudio | Campos formativos, contenidos and learning progressions by fase and grade | The site's number strand names for es were flagged as Spain's wording, not SEP's. Fix here, at the source |
| pt (Brazil) | BNCC | Educação Infantil fields of experience and Ensino Fundamental skills with their official codes | BNCC has stable public codes that teachers search for; this locale can be code-level like the US |
| it | Indicazioni nazionali | Traguardi and objectives to the end of class 3 | Check whether the revised Indicazioni are in force for the target school year |
| nl | SLO kerndoelen (and the reference levels where they apply) | Core objectives and the SLO learning lines for groep 1–5 | New core objectives are being introduced; record the version |
| sv | Lgr22 | Centralt innehåll for årskurs 1–3 and the förskoleklass part | Lgr22 states content once for the 1–3 band; it cannot place a skill in a single year. Year placement comes from typical practice and is labelled as such |
| da | Fælles Mål | Competence areas and goals by grade band | A reviewer flagged the da Social Studies strand name; check the current binding status of the goal levels |
| no | LK20 | Kompetansemål after grade 2 and grade 4 | — |
| fi | OPS 2014 (perusopetuksen opetussuunnitelman perusteet) and esiopetus | Objectives and content areas for grades 1–2 and 3–6 | — |

**Build per locale:**
1. `frontend/content/curricula/<loc>/framework.json`: the structure, each node with an id (the official code where one exists, an internal stable id otherwise), the official wording in the original language, grade or band, and the source citation.
2. `frontend/content/curricula/<loc>/crosswalk.json`: teaching point → one or more framework nodes, with a relation (`teaches`, `prepares`, `extends`) and the national grade where it is normally taught. Teaching points with no counterpart in that curriculum are marked so; they are not forced.
3. Corrections to `strand-names.ts` where the registry proves a row wrong (additive correction of visible labels on activity pages; never a title or slug change).
4. A gate: every node cites a source; every crosswalk row points at existing ids; official wording is stored verbatim and is never shown as a quotation in metadata (framework name and objective label only, per §20.10).

**Order:** en → de → sv (the three the note names) → es → pt → fr → nl → fi → no → da → it. **State layers (decided 2026-11-11, §11):** Texas (TEKS) is built straight after the US national registry; Bavaria, NRW and Saxony straight after the German one. **Preschool stage (decided 2026-11-11):** the pt, es and nl registries include their preschool stage, because those three markets get preschool units in the first wave.
**SEO:** no public surface in this part.
**Review budget:** one native teacher-reviewer per locale over the crosswalk (a table dump), briefed as an audit: "find the rows a teacher in your country would call wrong".
**Done when:** 11 registries pass the gate and each has a reviewer's record.

---

## Part 3 — Shared delivery platform and the format pilots

**Goal:** build once what Units, Sub packs and Assessments all need, and get the operator's approval of the formats on a small English sample before any content fan-out.

**Build:**
1. **Teacher-only asset gate.** A new download kind in the existing proxy (`/api/quota/dl`) that requires an active subscriber and never counts against the free caps. `quota.ts` caps unchanged. Anonymous and free users get the pricing or sign-in redirect; the wall copy reads the plan name from the catalogue.
2. **Browser-built bundles.** "Download the whole unit" merges existing PDFs in the teacher's browser, in lesson order, with the teacher guide first. No merged copy is stored on the server. This needs a PDF merge library in the frontend, which is a new dependency and therefore an operator approval (CLAUDE.md §10.3). Fallback without a dependency: a zip of the files. The makers already build PDFs in the browser; check their stack before proposing a library.
3. **The pack page template.** One Next route pattern reused by units, sub packs, assessments and reader series: header, what is inside, the ordered list with thumbnails, the preview, the Teacher-only buttons, the links to maker, activity and tool, JSON-LD, hreflang, breadcrumb. Server-rendered, `force-dynamic`, hub-cache.
4. **Sitemap shards, the route preflight entries, the identity snapshot in `deploy.sh`.**
5. **Workspace hooks:** "save this unit to my workspace" uses the existing collections model if it fits; no new table unless needed.
6. **Format pilots, English, noindex, not in any sitemap:** two units (one math, one literacy), one sub pack, with real assets from the graph. These exist only so the operator can open them and rule on the format.

**SEO:** pilots are noindex and unlinked. The identity gate runs for the first time on this deploy.
**Review budget:** one reviewer over the pilot texts; my own reading of every rendered pilot page at 360, 768 and 1024.
**Done when:** the operator has approved (or changed) the unit format and the sub pack format, and the gate, bundle and page template are live behind noindex.

---

## Part 4 — Units and year plans (note item 1)

**What a unit is.** A 2–4 week block for one grade and subject, made of ordered lessons. Each lesson is assembled from the graph:

| Lesson slot | Filled from | Notes |
|---|---|---|
| Objective | the teaching point, worded for a teacher, plus the national objective label from Part 2 | |
| Warm-up routine (5 min) | a classroom tool | only where a tool exists for the point |
| Teach | the tool or an activity on the projector | |
| Practice on paper | the Level Set ladder: core page for most, easy and hard for differentiation | this is where the existing easy/core/hard structure becomes the daily plan |
| Practice on screen | an interactive page or an activity | activity slots accept planned activities; see below |
| Exit ticket | 3–5 items generated from the same point (Part 7 engine once it exists; a core page excerpt until then) | |
| Make more | the maker template for this face | the bridge from ready-made to maker that the product model asks for |
| Teacher note | NEW authored content: the usual misconception, the words to use, what to watch for | the only new prose in a unit |

**A year plan (scope and sequence)** is the ordered list of a grade's units across the school year, per locale, because each country places skills in different years (Part 2 crosswalk). The southern-hemisphere and Mexican school calendars differ from the US and European ones, so a year plan is expressed in weeks 1–36+, not in months, with a per-locale note on the school year.

**The filler gate (why this will not repeat May 2026).**
- A lesson plan contains no free-floating prose. Every sentence is either generated from structured data (objective, materials, steps naming real assets) or is a teacher note attached to one teaching point.
- Teacher notes are authored per teaching point (about 303 short notes per language), from material that already exists: the miss ladders and locale traps in the activity design sheets, the level notes in the Level Set configs, the tool landing copy. Notes are written natively per language, not translated.
- Lints: a note that names no concrete error, material or wording fails; two notes above a similarity threshold fail; a lesson with fewer than two real assets is dropped; a unit with fewer than the minimum number of lessons is not published in that locale.

**How planned activities are handled (operator rule: activities are built last).**
- The graph knows all 139 unbuilt activities with their teaching points. The assembler resolves the "practice on screen" slot in this order: live activity → interactive deck → nothing. A planned activity never produces a visible "coming soon".
- When an activity ships, re-running `assemble-units.js` fills its slot. The change is inside one lesson block; the unit's title, URL and metadata do not move.
- A **unit gap report** lists lessons whose screen slot is empty and which planned activity would fill it. Part 10 uses it.

**Pages and SEO.**
- Indexable: one page per unit per locale (`/<loc>/units/<slug>`), one page per grade-and-subject year plan, one units hub per locale. Lessons are sections of the unit page (anchors), not separate indexable URLs.
- The unit page shows the full lesson list and sample pages to everyone. The whole-unit bundle, the teacher guide PDF and the printable year plan are Teacher-only. Each single worksheet inside a unit keeps today's metering.
- Existing pages gain one additive "Part of the unit …" block (landings, set pages, activity pages), head byte-identical.
- Titles come from the Part 0 harvest per language; they target unit and lesson-plan queries, never "worksheets".

**Sub-parts (each is one prompt):**
- **4.1** Assembler, unit data model, lints, unit gap report; unit list for en K–3 math drafted from the graph and reviewed.
- **4.2** Teacher notes for en math points; en math units published noindex for operator review; then indexed.
- **4.3** en literacy: unit list, notes, units. (US phonics sequence; the reading slot uses existing passages until Part 8.)
- **4.4** en year plans, units hub, additive blocks on existing pages.
- **Preschool in the first wave (decided 2026-11-11, §11):** the pt, es and nl sub-parts also build theme units for the preschool band as each country defines it. All other markets build preschool in the second wave.
- **4.5–4.14** one locale per sub-part, in the Part 2 order: unit list re-sequenced by that country's crosswalk, native teacher notes, native naming, one reviewer, publish. es is built for Mexico (SEP grades, pesos in money units), pt for Brazil (BNCC, reais).

**Size estimate:** 12–16 units per grade and subject pair is my working number (about 60–70 units per locale). The en pilot fixes the real number.
**Review budget:** one native-and-pedagogy reviewer per sub-part over a text dump of all notes and lesson lists; my own reading of a sample of rendered units.
**Done when (per locale):** every published unit passes the filler lints, every asset link answers 200, the identity gate is clean, and the reviewer's findings are fixed at the source.

---

## Part 5 — Sub packs (note item 5)

**What a pack is.** One PDF a teacher can send from bed: a full school day for one grade, printable with zero preparation.

Contents: a one-page note for the guest teacher (the day at a glance, time-boxed), a step-by-step script per block (what to say, what to hand out, what to do with early finishers), reading, writing, math, a logic or drawing block, a calm end-of-day page, answer keys, a "how the day went" form for the guest teacher to leave behind, and blank class-information sheets the regular teacher fills in once (schedule, routines, helpers, dismissal). Where the class has devices, the script names one interactive page as an option; the day never depends on a screen.

**Design rules.**
- A substitute day is review, never new teaching. Packs come in three school-year positions (early, middle, late), each drawing only on teaching points that the year plan (Part 4) has already covered by then.
- Every page comes from the graph; the only new writing is the guest-teacher script and forms. The script is authored natively per language and reviewed; it must be usable by an adult who has never seen the class.
- Themed so the day feels whole (the theme axis the catalogue already has), with printable pages that do not need colour.

**Count:** per locale, 4 grades × 3 positions × 2 themes = 24 packs to start; more themes later if the packs convert. **The Part 0 harvest makes the form a per-market decision** (§12, Part 0.3, point 3): a full day in en and fr, single lessons by grade and subject in de, a review booklet in es, a minimal set in pt and it, and no indexable pack pages in nl, sv, da, no and fi unless a native reviewer finds the search words.
**Pages and SEO:** one indexable page per pack and one hub per locale under `/<loc>/sub-plans/`. Demand is strongest in the US ("emergency sub plans kindergarten"); the Part 0 harvest decides which other markets get indexable pack pages and what they are called there. The page previews the day plan and two sample pages; the pack PDF is Teacher-only (this is the 6:00 AM purchase the note describes, so the page states plainly what is in the pack and that it prints in one click).
**Sub-parts:** 5.1 pack assembler + en K and G1; 5.2 en G2 and G3 + hub + measurement; 5.3 onward one locale each.
**Review budget:** one reviewer per sub-part reads every script as a guest teacher would ("where would you be stuck?").
**Done when:** each pack prints as one file, every referenced page exists in that locale, and the reviewer could run the day from the script alone.

---

## Part 6 — Curriculum pages and the school pack (the public half of note item 2)

Built after units exist, so that a curriculum page has depth on its first day.

**Build:**
1. **Curriculum hub per locale** (`/<loc>/curriculum/`): the country's framework by grade and subject, each objective group linking to the units, printables, activities, tools and tests that serve it. For en this sits beside the existing `/standards/<code>` hubs, which keep their URLs and content; the new pages link to them and do not replace them.
2. **Objective-group pages**, indexable only where the harvest shows people search that way (code-level in the US and Brazil; by subject and grade elsewhere, for example "Lgr22 matematik årskurs 1–3"). Everything else is a section of the hub.
3. **"Filter tags" without facets:** the worksheets hub and unit pages show the national objective as a label that links to its curriculum page. No new crawlable filter parameters (§5 rule 5).
4. **JSON-LD:** activity, unit and curriculum pages name the national framework and, where the framework has stable public identifiers, the objective. The CCSS code stays as the machine anchor everywhere it is today.
5. **The alignment document:** a printable "curriculum coverage" PDF per locale and grade (objective → what the site provides), written for a principal. Teacher-only or open is an operator decision; I recommend open, because its job is to get a budget approved.
6. **School path** (only if ruled in Part 0): a quote and invoice request page.

**SEO:** new pages only; existing standards hubs untouched; cannibalization gate against `/standards/` and topic pages.
**Sub-parts:** 6.1 route + en; 6.2 onward one locale each, in Part 2 order.
**Review budget:** the Part 2 reviewer's record covers the mapping; one reviewer per locale reads the visible page text.
**Done when:** every objective shown links to live content in that locale and no page claims official endorsement (we say "aligned to", never "approved by").

---

## Part 7 — Assessments (note item 3)

**Two products from one engine.**
1. **Unit checks:** a short pre-test and a parallel post-test per unit (same blueprint, different items), so growth can be shown.
2. **Benchmarks:** beginning, middle and end-of-year checks per grade and subject, built from the year plan (what should be secure by that point in that country).

**The engine.**
- An **item bank** keyed to teaching points. Most items are generated by the existing worksheet-gen task generators at fixed difficulty (they already produce single right answers with keys); where a point has no generator, items are authored. Each item records its teaching point, level and the error each wrong option reveals.
- A **blueprint** per test (how many items per point). Forms A and B come from the same blueprint with different seeds; a gate proves no item repeats between forms and that the forms match in difficulty mix.
- **Outputs per test:** student pages; answer key; a per-student scoring sheet; a class grid; and a "what next" page that turns each result band into a concrete next step in our content (the easy, core or hard page of the matching Level Set, the unit lesson, the activity). This last page is what makes the test useful and is the tie to the rest of the product.
- **Diagnostic rubrics (the note names them; stated here 2026-11-12).** A key can mark a number or a circled picture. It cannot mark a written sentence, a drawing, a retelling or an explanation. Every part of that kind gets a rubric of three levels (not yet, nearly, secure) per teaching point, each level described by what the child's work shows and with one example of real-looking work, so two teachers mark the same page the same way. The rubric says what the result means for teaching: the lesson to repeat, the easier page, or the next unit. Where the page asks for writing the rubric covers the content and the conventions separately (a child can have the idea and miss the capital letter). Rubrics are written by the pedagogy reviewer's rules for the language, never translated, and a gate refuses a rubric whose levels cannot be told apart (two levels with the same description, or a level without an example).
- **A check for every major skill path (the note: "for every major skill pathway").** Beside the unit checks and the three checks of the year, a short placement check per path that runs across grades: counting and number sense, addition and subtraction facts, place value, multiplication facts, letters and sounds, blending and decoding, sight words, spelling patterns, sentence writing. Ten minutes, one page, and a result that names the unit the child or the class should start in. These are sub-part 7.8.
- **Honesty rules:** these are curriculum-based classroom checks. No percentiles, no "standardized", no claimed validity statistics. Cut scores are described as guidance. The copy says so.
- **Existing rules that bind the items:** one right answer (reviewers are asked for all other answers), answer position measured in both directions, no answer tells, counting never includes 0, pictures show what the word says.

**Paywall (as the note says):** student pages are ordinary metered printables; the key, the scoring sheet (the note's "Student Grading Sheets"), the rubrics (the note's "Diagnostic Rubrics"), the class grid and the "what next" page are Teacher-only.
**Pages and SEO:** one indexable page per grade-and-subject benchmark set and an assessments hub per locale; unit checks live on their unit page. Names per country come from native panels and must not borrow the name of a national test (each country has its own official assessments; ours are presented as classroom checks that complement them).
**On screen:** tests reuse the interactive engines so that Part 9 can collect results; until Part 9 they are paper only.
**Sub-parts:** 7.1 item bank model, blueprint, form generator, gates, en K–1 math pilot for operator review; 7.2 en math complete; 7.3 en literacy (phonics, sight words, reading; language items need native authoring, not generation); 7.4 en benchmarks, hub, measurement; 7.5 onward per locale (two sessions each: math, then literacy).
**Review budget:** one pedagogy reviewer per sub-part over the item dump; one native reviewer per locale for literacy items.
**Done when:** every form passes the parallel-form gate, every key is correct by construction and by a second independent solve, and every "what next" link exists in that locale.

---

## Part 8 — Readers (note item 4)

This is the one large new content programme. It is planned as its own ramp and rebuilt per language.

**Two series per language.**
1. **First-reading series** (the "decodable" series in English): books that use only what the child has been taught so far, following that language's own teaching sequence.
2. **Theme readers** (guided reading): short levelled books on the catalogue's themes (animals, weather, food, …), where the picture library carries the meaning. These use the image library most directly: one clear library picture per page is exactly what the earliest levels need.

**Per-language foundation (8.1 for English, then once per locale).**
- A **reading scope** authored by a native early-reading specialist: the order in which letters, sounds, syllables or patterns are taught in that country's schools, in stages. English: a US synthetic-phonics sequence. Finnish and German: syllable-based stages (the syllable split pipeline already gates these). Danish and Norwegian: sound-regular words first. Dutch: the sound-pure word structures first. French, Spanish (Mexico), Italian, Portuguese (Brazil): the syllabic progression used in grade 1.
- A **controlled lexicon** per stage: the words a book at that stage may use. Today's pools are mostly picture nouns; readers also need verbs and function words, so this is new native-authored data. In English each word needs its sound-spelling parse recorded, because it cannot be derived from spelling.
- A short list of taught irregular words per stage.
- A **decodability gate:** given a stage, every word in a book is either decodable at that stage or on the taught list. A book that fails does not build. Poison-tested in both directions. This is the same "structurally impossible to publish an error" standard the phonics pipeline already holds.

**The book engine.**
- Format: one sheet, folded into a mini-book (the fold and page order measured on a real printout before anything else is built), in a line-art version to colour and a colour version. The two shipped booklets are the layout precedent.
- Each book also ships a word list, two or three talk questions for the adult and a one-line teacher note. A screen version (page turns, no dependence on audio, because speech synthesis is unreliable in six of the eleven languages) is added so Part 9 can record "read".
- Pictures: only library pictures that a reviewer has opened and confirmed show what the word says; never a mix of line art and colour in one book; the picture never gives away a word the text is meant to make the child decode, in the first-reading series.
- Text is written natively. An English book is never translated; each language gets its own books because the decodable words differ.

**Count and ramp (quality first):** pilot 12 → 60 → 150 → 300 per language, with an operator read at each step. 300 per language across 11 languages is 3,300 books; at one sheet each this is achievable only because the engine and the gate do the checking, and it is still the longest part of the programme. I will not promise a date before the English pilot measures the time per book.
**2026-12-13 (§0 rule 9, corrected the same day by the operator):** 300 per language is the completeness bar; stories adapt the sibling language's set (same story, same pictures), rewritten natively inside the scope.

**Pages and SEO:** indexable hubs per series stage and per theme set ("short a readers", a first-reading stage, "animal mini-books"), and a readers hub per locale. Single book pages start noindex under their hub (§5 rule 3) and can be promoted later. Storage is measured on the pilot (book PDFs are new files on the server; if the size per book is high, books are built in the browser by the maker platform instead).
**Paywall:** books are printables under today's metering (they are the acquisition content the product model wants); whole-stage bundles and the teacher pages are Teacher-only.
**Later, not in this plan's scope unless asked:** a "make your own mini-book" maker.

**Sub-parts:** 8.1 fold spike, book engine, English reading scope and lexicon, decodability gate, 12-book pilot; 8.2 English to 60 with hubs; 8.3 English to 150, then 300; 8.4 onward per locale: scope and lexicon session, pilot 12, then the ramp. Locale order by Part 0 harvest.
**Review budget:** one native early-reading reviewer per batch of books, reading every book's full text and the picture sheet; my own reading of every pilot book.
**Done when (per batch):** every book passes the gate, the reviewer has read every page, and the printed fold was checked on paper for the format once.

---

## Part 9 — Class links and results (the growth lever)

**DECIDED (operator 2026-11-11: "I agree, record it as decided"). These five points are rulings; they override any older wording further down in this part.**
1. **Build it early, in two releases.** Release 1 needs nothing from Parts 1–8: classes, session links, results for Level Set ladders, single interactive worksheets and maker worksheets, the dashboard by child and by level. It sells the content that is already live. Release 2 (after the graph and the curriculum registry exist) adds activities, the skill view in the country's own curriculum wording, and next steps. Tests and readers join when they are built.
2. **First names on the server, with a numbers-only switch per class.** The teacher types first names or nicknames once; each child gets a picture beside the name so non-readers can find themselves; the child taps their own name on the class page. Nothing else about a child is asked for or stored (no surname, birth date, email or photo). A class can be switched to numbered seats for schools that forbid names.
3. **Results kept for the school year.** Deleted when the teacher deletes the class, 14 months after the class was last used, or 60 days after the subscription ends. A delete-now button per child and per class.
4. **One shared reporter, no deck rewrite.** Measured: the worksheet screen runtime marks every item right or wrong on the page after Check (`data-state`), and every interactive deck already loads `lcs-meter.js`. The reporter reads those marks only when the page was opened through a session link. The 29 old app decks still need the spike; where a family cannot be read, the dashboard shows "finished" only.
5. **Legal texts drafted here, checked once by a data-protection lawyer** before launch: privacy policy section, school data processing agreement, parent note.

**What the teacher gets.** In the workspace: create a class, assign any interactive page (a deck, a maker worksheet, an activity, a test, a reader, or a whole Level Set ladder), show the QR code, and afterwards see who finished, what each child got right first time, and which skill needs another look. For a ladder, the page moves the child along the same rule the printed class sheet uses (start at core; nearly all right → harder; several wrong → easier), which gives the note's "passed level 1, struggled on level 2" without any new content.

**What the child gets.** Nothing new to learn: scan, tap their picture, play. No account, no install, no score, streak, timer or ranking on the child's screen.

**Privacy model (recommended default; needs the Part 0 ruling).**
- **The teacher sees each child by name** (operator ruling 2026-11-11: built as the note describes, "Max passed Level 1…"). Decided: first names or nicknames are stored on the server with the class, a picture beside each name, and a per-class switch to numbered seats for schools that forbid names. No surname, birth date, email or photo is asked for or stored.
- **Data only by teacher intent.** A result is sent only when the page was opened through a class link. Public pages stay exactly as they are and collect nothing; the homepage sentence about no student accounts stays true.
- **Minimum data:** per item, right on first try and number of tries; completion; the level. No timing data shown or kept beyond a date.
- **Retention (decided):** results are deleted when the teacher deletes the class, 14 months after the class was last used, or 60 days after the subscription ends. A delete-now button per child and per class. The existing GDPR endpoints are extended.
- **Legal texts:** privacy policy update in 11 languages, a data processing agreement schools can sign, a short plain-language note for parents. Drafted by me, approved by the operator or a lawyer. Laws in scope: GDPR for the EU and Norway, COPPA and FERPA practice for US schools, LGPD for Brazil, the Mexican federal data law. I am not a lawyer and the plan treats this approval as a hard gate.
- No third-party analytics on class-link pages.

**Build.**
1. **Data model** (new Prisma migration, additive): class, seat, assignment (class × content reference × link id × expiry), attempt (assignment × seat × result summary). Three-step migration discipline per §A.5.1.
2. **One result contract:** `{v, contentRef, items[{id, firstTry, tries}], right, total, completed}` posted with the assignment token. Idempotent. Fail-open: a reporting error never blocks play.
3. **Emitters, in order of cost:**
   - maker student pages and test screens: platform code we version; add natively.
   - worksheet-gen interactive decks and the 29 app decks: every interactive deck already loads one shared external script (`worksheet-generators/js/lcs-meter.js`). The reporter is added to that shared script (or loaded by it only when a class token is in the URL). **This avoids rewriting ~200,000 deck files**, which matters both for SEO stability and because app decks are never regenerated. A spike first proves, per runtime family, that results can be read reliably from the page after Check; a family that cannot be read stays "completion only" and says so in the dashboard.
   - activities: one emitter in `lcs-shell.js` that posts task results to the play page. This is a deliberate, one-time, operator-authorized change to the protected shell (the per-activity rule "0 shell lines" stays in force for activity builds). The full activity gate suite runs after it.
   - readers: "opened" and "finished".
4. **Dashboard** in the workspace: by assignment (children × items), by child, by skill. Skill names come from the graph and are shown as the country's own curriculum objective (Part 2), so a Swedish teacher sees Lgr22 wording. Each weak skill links to the next step: the easier page, the unit lesson, the activity. Export to PDF for a parent meeting.
5. **Paywall:** creating classes and assignments is Teacher-only, like today's share links. Whether a free account gets one trial class is the operator's call.
6. **Load:** results are small writes; rate-limited per link; the play pages stay cached static files.

**SEO:** class-link pages are noindex and never in a sitemap (as play links are today). No public page changes.
**Sub-parts (decided order).**
- **Release 1 — built right after Part 0, before Part 1:**
  - 9.1 legal drafts (privacy policy section, school data processing agreement, parent note) sent for the lawyer's check; data model; result contract; classes with first names, pictures and the numbers-only switch.
  - 9.2 reporter in the shared deck script for worksheet screen pages; the spike on the 29 old app decks; maker worksheet reporting.
  - 9.3 Level Set ladder assignments (the child moves along the levels by the class-sheet rule) and the dashboard by child and by level.
  - 9.4 strings in 11 languages, privacy pages, the wall and pricing copy (native, tier-true), deletion proven, launch after the lawyer's check, measurement.
- **Release 2 — after Parts 1 and 2:**
  - 9.5 activity shell emitter + full activity regression; the activity scaffold updated so Part 10 activities report from their first day.
  - 9.6 results by skill in each country's curriculum wording, next steps, export to PDF.
- Tests (Part 7) and readers (Part 8) add their reporting inside their own parts.
**Review budget:** one native reviewer for the 11-language strings and privacy notes; a security review of the reporting endpoint before launch.
**Done when:** a class of test seats can play each content kind and the dashboard shows correct results, deletion works and is proven, and the legal texts are approved.

---

## Part 10 — The remaining 139 activities (last, by operator rule)

**What remains (measured 2026-11-11):**
- **28 rebuild rows**, ORDER.md 177–204: fourteen Grade 2 language rows (L.2.x), one Grade 2 math row (2.OA.B.2), thirteen Grade 3 rows (multiplication, division, rounding, fractions, time, liquid measure, area, perimeter, idioms). They are live in their old form and each has a finished design.
- **111 new instruments**, NEW-ORDER #205–#315 (K 43 · G1 19 · G2 21 · G3 28; CCSS 61 · NGSS 18 · social studies 8 · health 4 · SEL 1 · readiness 19), each with a design sheet; 6 blocked on library art (`new/ART-NEEDS.md`).

**What this plan changes about them — nothing in the build recipe, three things around it:**
1. **Order (decided 2026-11-11).** First the 28 rebuild rows (ORDER 177–204) in their existing order. Then the 111 new ones sorted by the unit gap report (Part 4): the activity that fills the most empty screen slots in published units first, math and literacy before science, health and readiness, the 6 art-blocked ones last.
2. **Born with results.** The activity scaffold (`scripts/activity-scaffold/templates/`) is updated in Part 9 so every activity built here reports through the result contract from its first day, and its verify script asserts it.
3. **Slotting.** After each activity ships, `assemble-units.js` is re-run; the activity appears in its unit lessons, sub packs and curriculum pages without anyone editing those pages. The coverage gate (`audit-activity-coverage.js`) and the unit link gate both run.
4. **New needs found on the way.** If Parts 4–8 find a teaching point with no live or planned activity (for example a reading-fluency point created by the readers), a design sheet is added to `new/backlog.json` as #316 onward during that part and built here.

**Unchanged rules:** one activity per session and then wait; the full visual and functional definition of done; activity-layer only; native and pedagogy check; no deploy rule changes.
**Also to settle at the start of this part:** whether the Swedish fan-out loop in CLAUDE.md §20.9 is superseded for rows the rebuild has already shipped in 11 languages.

---

## Part 13 — The Next.js 15 upgrade (after Part 10, by operator ruling 2026-11-26)

**Trigger:** "upgrade to Next.js 15" (or "implement Part 13"), once Part 10 is done. Plan mode first.

**Why.** Next.js 14 gets no more security fixes. On 2026-11-26 the site moved to 14.2.35 (the last Next 14 release) and sharp 0.35.5. That fixed the critical items: the AVIF and SVG remote-code flaws at their root in sharp, and the middleware login bypass. `npm audit` still lists 26 advisories for next. About 9 do not apply to this site: no pages/ router, no custom server, no rewrites, no server actions, no CSP nonces, no beforeInteractive scripts, no response forwarding, dev-server only. About 14 do apply, mostly ways to overload the server through crafted requests (Server Components, the image optimizer), plus a few cache-confusion items. They are fixed only in next ≥ 15.5.29, which needs React 19. Record: memory `project_cloudflare_pro_setup.md`.

**Scope (measured 2026-11-26):**
- next 15.5.29 or later, react and react-dom 19, @types/react 19, eslint-config-next 15.
- The official codemod for the async request APIs: 230 route files read `params`/`searchParams`, and 18 call `cookies()`/`headers()`. Review its diff; fix by hand what it misses. Auth pages are among them, so the commit hook asks the operator once.
- Check the Next 15 caching defaults (fetch, GET route handlers, client router cache) on the busiest routes.
- The build: the 2026-07 out-of-memory history (`next.config.js` experimental block) — measure the Next 15 build before deploying.
- The add-ons all have Next 15 / React 19 versions: next-intl 4, next-auth 5 beta, Prisma 6, react-hot-toast 2.6.

**How it ships:**
- Server packages follow `memory/feedback_server_dependency_upgrade.md`: deploy.sh never installs packages. Stage `npm ci` in a side folder OUTSIDE frontend/, swap, deploy at once. Swap back at once if the build fails.
- Live checks:
  - pages in all 11 languages;
  - sign-in, the payment canary, makers, worksheets, decks, `/_next/image`;
  - the SEO identity snapshot (rule 1 of §5).
- **Estimate:** about one working day, or 1.5–2× the 2026-11-26 session. No agent fan-out.

**While it waits:**
- The Cloudflare managed rules, the rate limits and the origin firewall soften the overload items.
- **If a new critical flaw appears for which Next 14 has no fix and Cloudflare publishes no blocking rule, raise it with the operator at once.** That is the one case for moving this part forward.

---

## 7. What each new page type says about price (tier truth, one table)

| Item | Anonymous | Free account | Teacher plan |
|---|---|---|---|
| Unit page, lesson list, sample pages | see | see | see |
| A single worksheet inside a unit (PDF) | no: sign up | 1 download a month (operator 2026-11-12; it was 3) | unlimited |
| Whole-unit bundle, teacher guide, printable year plan | no | no | yes |
| Sub pack page and day plan preview | see | see | see |
| Sub pack PDF | no | no | yes |
| Test student pages | as today | as today | unlimited |
| Test key, scoring sheet, class grid, "what next" page | no | no | yes |
| A single reader | as today | as today | unlimited |
| Reader stage bundle and teacher pages | no | no | yes |
| Curriculum pages and the coverage document | see | see | see |
| An interactive worksheet, an activity or a classroom tool on screen (operator 2026-11-12) | no: a sign-up panel stands where it would play | 10 plays a day, one counter for all three; the e-mail must be confirmed | unlimited |
| Making a worksheet in a worksheet maker | no: sign in | 3 new worksheets a month | unlimited |
| Classes, assignments, results | no (demo dashboard with sample data) | no (demo dashboard with sample data) | yes |

This table is decided (operator 2026-11-11, §11): the classes row is Teacher-only with no trial class, and free accounts see a demo dashboard with sample data. Every lesson plan is readable on the unit page by everyone. Visible copy never uses "free"; metadata may say "free printable" only for items a free account can really download.

## 8. Quality system for the whole programme

- **One reviewer per content task**, reading a compact dump of every visible string and every assembled list in every locale that ships, briefed as an audit and told the locale variant in the first line. Findings are fixed at the source and re-checked.
- **I read the rendered pages myself** at 360, 768 and 1024 before calling anything done; printed products are read at print size.
- **Every gate is poison-tested in both directions** before it is trusted, and a gate that measures nothing says so instead of passing.
- **A pedagogical mistake found anywhere is fixed at once** and the live pages republished in place; landing text and metadata are changed only when the operator asks.
- **English is the source every locale inherits from**, so the English of each part is audited by the first native reviewers before the fan-out.
- **No translation.** Teacher notes, scripts, readers, test items with language in them and all names are rebuilt natively per language.

## 9. Risks, stated plainly

| Risk | Where | How the plan handles it |
|---|---|---|
| Units read as generic filler again | Part 4 | No free prose; notes tied to one teaching point; lints; operator reads the pilot before any fan-out |
| Thousands of thin new URLs dilute the site | Parts 4–8 | Hubs indexed, components noindex; thin-page minimums |
| A curriculum claim is wrong and a teacher sees it | Parts 2, 6 | Primary sources cited; native teacher audit; "aligned to", never "approved by" |
| A reader contains a word the child cannot decode | Part 8 | The decodability gate makes it unbuildable; a native reviewer reads every book |
| Children's data handled badly | Part 9 | No names by default; data only through a teacher's link; deletion proven; legal approval is a hard gate |
| The 11-language cost explodes | all | English pilot measures the real cost per unit, pack, test and book before each fan-out; locales run one at a time |
| Existing rankings move | all | Identity gate on every deploy; no change to any existing title, meta, canonical, slug or h1 |
| Server disk | Parts 3, 5, 7, 8 | Browser-built bundles; new PDF classes measured on the pilot; each new file class gets its expiry or its reason in the same commit |

## 10. What is deliberately not in this plan

- No change to `quota.ts` caps or prices. (The pricing page's Teacher card is rewritten in Part 11 to name what the plan gives; operator 2026-11-12.)
- No change to any existing URL, title or meta description.
- No local or self-hosted AI anywhere.
- No student accounts, parent portal, or class management beyond a seat list.
- (Replaced 2026-11-12 by §13 and Part 12: science, social studies and health units are built.) Earlier: no science units in the first release (the makers excluded science; the worksheet types exist, so science themes can be added later if ruled in Part 0).
- No games, no story library work; the storybook engine is only a possible later home for reader screen versions.

## 11. Operator rulings

**2026-11-11 (operator, verbatim):** "Lesson plans should be built. Progress tracking should be built as mentioned in the indispensable daily teaching system file."

- **C1 is SETTLED: lesson plans are built.** The 2026-05-17 removal no longer blocks this programme. Part 4 builds them inside units, with the filler gate.
- **C2 is SETTLED: progress tracking is built as the strategy note describes it.** That means: an optional feature; a teacher's paid account creates a unique session link; when children play the interactive sheets through that link, their results go back to a teacher dashboard; the dashboard names the child and the level ("Max passed Level 1, struggled on Level 2"). The public no-account play stays as it is.
  - Consequence for Part 9: the dashboard shows each child by name and reports per level, so Level Set ladders are a first-class assignment type from the first release, not a later sub-part.

**2026-11-11, Part 9 (operator: "I agree, record it as decided"):**
1. Part 9 is built early, in two releases. Release 1 (classes, session links, results for Level Set ladders, interactive worksheets and maker worksheets, dashboard by child and by level) comes right after Part 0. Release 2 (activities, results by skill in the country's curriculum wording, next steps) comes after Parts 1 and 2. Tests and readers join when they are built.
2. First names or nicknames are stored on the server, with a picture beside each name and a per-class numbers-only switch. No surname, birth date, email or photo.
3. Results are deleted when the teacher deletes the class, 14 months after the class was last used, or 60 days after the subscription ends; delete-now per child and per class.
4. One shared reporter in the script every interactive deck already loads; no mass rewrite of deck files; old app decks that cannot be read show "finished" only.
5. Legal texts are drafted in the session and checked once by a data-protection lawyer before launch. The launch waits for that check.

**2026-11-11, standing delegation (operator, verbatim): "Don't flag anymore. Make the decisions yourself."** From here on, a choice inside this programme is decided in the session by what the evidence and the rulings above support, recorded here with its reason, and reported in one line. It is not put to the operator as a question. Unchanged: actions that are hard to undo or that touch the live site are still announced before they run, and the legal texts of Part 9 still wait for the lawyer's check.

**2026-11-11, two decisions made under that delegation (from the Part 0 harvest):**
1. **Preschool units are first wave in Brazil, Mexico and the Netherlands.** Reason: there the preschool band is the widest lesson-plan search of all ("plano de aula educação infantil", "planeación preescolar", "thema kleuters"), and much of what those countries call preschool is the age band the catalogue already serves as kindergarten. Form: theme units, which is how those teachers search. In the other eight markets preschool stays second wave, as ruled. Part 2's crosswalk for pt, es and nl therefore includes the preschool stage of each curriculum (BNCC Educação Infantil, SEP fase 2, groep 1–2).
2. **State curricula: national first, then a fixed short list of states.** Germany: KMK standards, then Bavaria, North Rhine-Westphalia and Saxony, in that order (the three states that ride on German curriculum searches most often). United States: Common Core, then Texas (TEKS), the largest state that does not use Common Core and one teachers search by name. Each state is a crosswalk layer on top of the national one, built in Part 2 straight after that country's national registry, so Part 6 can give each its own page. No other state is added until four weeks of data from these pages exist. A state page is published only where a real crosswalk was built; a Common Core state is never given a page that merely renames the national list.

**2026-11-11, the remaining open items (operator: "agreed"). These seven points are rulings. C3 is settled by point 1. Nothing in Part 0.1 is left open; Part 0 now consists of the SEO baseline (0.2) and the demand harvest (0.3) only.**
1. **Teacher-only items: yes, and the caps stay untouched.** Whole-unit bundles, teacher guide PDFs, printable year plans, sub pack PDFs, test keys, scoring sheets, class grids and "what next" pages are Teacher-only through the existing subscriber check. A free account cannot spend one of its 3 monthly downloads on them. Test student pages and single readers stay ordinary metered printables. Every lesson plan is readable on the unit page by everyone: it is the page's depth for search and the proof of quality, and a free account still cannot run a unit on 3 downloads a month.
2. **No trial class for free accounts.** Instead, a demo dashboard with sample data on the feature and pricing pages. Reason: children's data should exist only under a paid account, where the school agreement applies.
3. **URL names:** `/units/`, `/sub-plans/`, `/assessments/`, `/readers/`, `/curriculum/`, each with a native-language slug after it. Year plans live under `/units/`. Public English names: Units, Emergency Sub Plans, Assessments, Readers, Curriculum. "Sub Tub" appears in copy only. Native names per language are chosen by the native reviewers from the demand harvest.
4. **Unit subjects:** math and literacy for kindergarten to grade 3 first. Preschool and theme units (weather, plants, animals, family and similar) come as a second wave, after the first wave has been measured for four weeks.
5. **Reader ramp:** English first, 12 → 60 → 150 → 300, about 40 % first-reading books and 60 % theme readers. A second language starts only when English has reached 60 and the format is proven. Every language goes to 60; the steps to 150 and 300 are taken per language when its readers are being used. [Superseded 2026-11-12 by "as comprehensive as possible" and 2026-12-13 by §0 rule 9: every language goes to 300.] Single reader pages start noindex under their hubs.
6. **School purchase path:** small and manual. One "For schools" page per language with the curriculum coverage document and a quote request form that reaches the operator by email; the operator invoices by hand. No seat management is built until real requests justify it (proposed trigger: 10 requests). Built with Part 6.
7. **Order of the remaining activities:** first the 28 rebuild rows (ORDER 177–204) in their existing order, then the 111 new ones sorted by the unit gap report (the activity that fills the most empty screen slots first; math and literacy before science, health and readiness; the 6 art-blocked ones last).

**2026-11-12 (operator), two additions to the plan. Both are planned in the two sections below; neither is built yet.**
1. **The structure of the whole site is part of this programme.** Operator: "Did you also plan how you will organize the new content and product structure. For example; how will you transform the homepage and hub pages? It should be very user friendly and at the same time very appealing to the teachers. … the main purpose of this transformation is to get as many paid subscribers as possible by transforming the website by solving real and most important problems of the teachers." The plan had no such part. It is **Part 11** below. It changes two lines of §10: the pricing page's Teacher card is rewritten to name what the plan now gives (prices and caps stay as they are), and the homepage is rebuilt as a preview for the operator to approve.
2. **"The new content types should be as comprehensive as possible"** (units, national curricula, tests, readers, substitute kits). This replaces the limits of the first release: §11 ruling 4 (mathematics and literacy only), ruling 5 (readers to 60 per language unless used), "no science units" in §10, and the stop after the first languages. The end state is **§13** below. The SEO rules of §5 all stay; rule 12 (a staged release) is struck (operator 2026-11-25): every language is built and indexable as soon as it is ready.

**2026-11-12 (operator), activities and classroom tools need an account.** Verbatim: "activities and classroom tools should also require sign in for free subscribers and they should be limited to 10 plays a day for free subscribers". Built the same day: the meter refuses an anonymous play of an activity or a tool with "sign up" (`lib/quota.ts` PLAY_NEEDS_ACCOUNT; the player frame says what it plays), the frame shows a sign-up panel in 11 languages (`content/play-wall/ui.json`), and the sentences that said "no login" are corrected on the pricing page, the homepage, the standards pages and the about page. Three things stay open to everyone, each a decision of mine that the operator can reverse: (1) the ONE sample tool on the homepage, opened by a click (the page that sells the product has to show it; CLAUDE.md §18); (2) the three care tools (a child's communication board is never refused, `lib/care-surfaces.ts`); (3) a class playing through its teacher's class link. Interactive worksheets still play without an account, 10 a day. Not closed: the address of a tool file itself (`/mini-tools/<name>.html`), which nginx serves without the page around it; closing it means a change to the server configuration and to every embed, so it is listed here and not done. Gate: `scripts/teacher-gate/gates.js` P7 and P8.

**2026-11-12 (operator), the three teacher products cover the whole year.** Verbatim: "Did you plan to expand the Lesson plans by unit · Emergency sub plans · Unit checks to cover the whole year? They should cover the whole year. They should be exhaustive." What that fixes, per product (the rows of §13 say the same):
- **Lesson plans by unit:** per grade and subject the units together fill the about 36 weeks of the year map (12.1); no week of the year is without a unit, and every objective of the curriculum is a lesson of a unit or is named openly as not taught on paper or screen.
- **Unit checks:** every unit of the year has its check, and every lesson of the unit has a part in it; where a lesson's page cannot be cut into a check part, the part comes from the item bank (7.6). On top: the checks for the beginning, the middle and the end of the year.
- **Emergency sub plans:** a full day for every week of the year map per grade (about 36 days per grade, each built from the units taught up to that week, so a guest teacher gets a day that fits where the class is), plus the half days and single lessons. This replaces "five days per time of year".
A product is called complete for a grade only when a generated coverage report shows no empty week, no unit without a check and no week without a sub day (gate, built with 12.1).

**2026-11-12 (operator), every entry page sells the teaching system.** Verbatim: "The homepage, all the hub pages, all the topic pages etc. should reflect the new indispensable daily teaching system character of the product in a professional and convincing way. You should transform each of these pages into marketing masterpieces which would convert as many visitors into paid subscribers as possible." What this changes in Part 11:
- **11.6 is no longer "one band".** Each page type is redesigned around the teaching system, in this order of visitors (path report 2026-11-12): topic pages (23,789 sessions in 28 days, the largest entry), worksheet landings, the worksheets hub, the makers hub, the tools and activities hubs, the Level Set hubs, the pricing page (the weakest step: 1,228 sessions, 28 checkouts). Each gets: what the teacher can do here today, the unit and week this page belongs to with the next lesson, a real look at the files of the plan (page 1 of the unit file, a sub day, a check), what the account gives and what the Teacher plan adds with its price, and one main button. Structure rule 2 ("never more than one band") is replaced by: one clear main action per screen, the page's own content first.
- **11.7, the homepage, moves up** and is built as a preview the operator approves before it replaces the live one (two earlier homepage redesigns were withdrawn, so the live one is never swapped unseen).
- **Order:** 11.4 to 11.7 now come before 12.1. The pages can only show what exists, so each block appears in a language when that language has the content (rule 1 stays).
- **What does not move, because the operator asked for the least harm to search:** no existing page changes its address, title, meta description, main heading or canonical; every link a page has today is still on it; the identity check of every deploy must pass. No text says something is free that the meter refuses (rule 5), and nothing claims an effect that is not measured.
- **How it is judged:** the path report before and after, per page type: sign-up opens, sign-ups, pricing opens, checkouts. A redesign that does not move its number is changed again.

**2026-11-12 (operator), an account must confirm its e-mail.** Verbatim: "why the accounts which aren't verified get access to the content which should be available for only signed in free accounts?" Measured that day: 972 of 1,287 e-mail sign-ups of 28 days never confirmed; the site had never asked. Decided and built: a download, a make, and a play of an activity or a tool by an account with an unconfirmed e-mail are answered "confirm your e-mail" (`lib/quota.ts` FREE_ACCOUNT_NEEDS_CONFIRMED_EMAIL; subscribers are never asked; interactive worksheets still play). The confirmation was repaired first, because it was partly broken: a link sent again was dead on arrival (its 24 hours ran from the creation of the account), the page behind the link was English for everyone with two buttons to pages that do not exist, and a confirmed teacher was sent to the admin page. Now: 24 hours from when the link is sent, a new link each time, the page in the teacher's language, then her workspace, and a notice with "send the link again" on her account page.

**2026-11-12 (operator), the order of everything that is left.** Verbatim: "before you start building the remaining activities you should complete the whole year content Lesson plans by unit · Emergency sub plans · Unit checks in all the supported languages and transform the whole website for the new indispensable daily teaching system and you should also complete the redesign of the strategic pages such as homepage, hub pages, topic pages to reflect the new indispensable daily teaching system concept in a professional way which would convert visitors and free subscribers into paid subscribers as much as possible. In short, you should build the remaining activities the last." The order that follows from it, and that replaces the order at the end of §13:
1. **The strategic pages** (Part 11.4 to 11.8): topic pages, worksheet landings, the hubs, the pricing page, the menu, the homepage (as a preview for approval), in English, German and Swedish first, each other language as its content arrives.
2. **The whole year in English** (Part 12.1 to 12.4 with 4.8 to 4.10, 7.6 to 7.8, 5.4, and the readers of Part 8 where the year needs texts): units for every week, a check for every unit, a sub day for every week.
3. **The whole year in each of the other ten languages** (12.5 with 4.11, 5.5, 6.4, 7.9), one language at a time, each against its own curriculum: German and Swedish are completed first (they have units), then French, Norwegian, Dutch, Finnish, and LAST, in this order, Danish, Italian, Spanish for Mexico and Portuguese for Brazil (operator rulings 2026-11-17, below; the order before them had Spanish, Portuguese and Italian right after French).
3b. **Readers: 300 and more in every one of the 11 languages, before the activities** (operator 2026-11-12, verbatim: "Decodable Readers & Guided Reading Books catalogue should also be as comprehensive as possible in each language (300+ is the target per language) and they should also be built before starting building the remaining activities."). Part 8 as written (engine, English scope and word list, the decodability gate, 12 → 60 → 150 → 300 with a review at each step), then every other language to 300 with its own letter order and word lists, written natively. The earlier limit "to 60 unless the readers are being used" is gone for every language. English readers start with step 2, because the literacy year needs their texts.
4. Class results (Part 9) go on when the lawyer's check is in.
5. **Part 10, the remaining activities, last of all.** An activity the year map names as the only way to teach an objective is listed there and still waits for Part 10.

**2026-11-12 (operator), every play needs an account, and one download a month.** Verbatim: "Interactive worksheets should also require sign in for 10 free plays a day." and "decrease the monthly free download from 3 to 1." What follows from the two:
- **The meter:** an anonymous play of anything is answered "sign up"; a free account with a confirmed e-mail plays 10 times a day (one counter for worksheets, activities and tools) and downloads 1 PDF a month (`frontend/lib/quota.ts`). Subscribers, search crawlers and a class on its teacher's class link are let through as before.
- **A hole that was open since July is closed with it:** a deck shown inside a frame was never counted, and the player of every one of the 30,000 worksheet pages is such a frame. So the "10 plays a day" never applied there. The deck script now asks when the page around it is ours.
- **Still open to everyone, each my decision and reversible:** the one sample on the homepage; a deck embedded on ANOTHER site (the children on a teacher's blog cannot sign in, and the embed is how the site is passed on); a class on a class link; reading every page of the site.
- **The deck pages are not rewritten.** All 200,000 load one shared script (`lcs-meter.js`), now written by `scripts/publish-cli/build-lcs-meter.js` from the same text files as the site's walls, and replaced in place on the server.
- **Every sentence that said otherwise is corrected,** by two native readers working sentence by sentence (the smallest edit, nothing else touched): on the pricing page, the homepage, the standards, about and vocabulary pages, the topic pages (their paragraphs and their "are these free?" answers, about 1,300 strings), the line under the title of every worksheet page, and the paragraphs of the worksheet pages themselves (about 3,700 sentences, 1,270 different ones). About 80 meta descriptions change with them, because they made the same promise in search results; the search-identity baseline is taken again after this deploy for that reason, and for no other.
- **What this costs, said plainly:** until today a visitor from Google could play a worksheet at once. Now the first thing the player shows is a sign-up panel. More accounts will be made and fewer worksheets will be played by people passing through; pages whose visitors leave at the panel may lose standing in search over the coming weeks. The path report and the search console will show both, and the rule is one line to change.

**2026-11-12 (operator), the measure is the whole curriculum.** Verbatim: "Lesson plans by unit · Emergency sub plans · Unit checks should cover the whole curriculum for k3 in all the supported languages." So a grade and subject is complete in a language when EVERY objective of that country's curriculum for Kindergarten to Grade 3 (the registry of Part 2) is taught by a lesson of a unit, or is named openly as one that cannot be taught on paper or on screen; every unit has its check; and there is a sub day for every week. The year map (`scripts/units/year-map.js`) is the instrument: it lists every objective with its state and what will teach it. It exists for English; German and Swedish follow, then each of the eight languages without units, each against its own curriculum.

**2026-11-17 (operator, verbatim):** "Spanish (Mexican) and Portuguese (Brazilian) should be the last languages in the order of the "indispensable daily teaching system" product transformation."

- **The order of the languages after the first ruling was:** English (running) → German and Swedish to the whole year → French → Italian → Dutch → Norwegian → Finnish → Danish → Spanish for Mexico → Portuguese for Brazil. **The second ruling of the same day, below, replaces it.** It holds for every part that goes language by language: the year map and units (12.5), checklists, unit checks, sub plans, curriculum pages, readers (Part 8) and the product pages of 11.8.
- Nothing already live in Spanish or Portuguese changes or is taken down; what exists stays as it is. No new daily-system work starts in these two languages before the six languages ahead of them are done.
- The order among the six languages before them is unchanged (French first, as the demand harvest had it); the order between the last two (Spanish, then Portuguese) is the order of the ruling's own sentence.

**2026-11-17, later (operator, verbatim):** "the last languages should be Danish, Italian, Spanish (Mexican) and Portuguese (Brazilian) in the same order as I wrote."

- **The order of the languages after the second ruling was:** English (running) → German and Swedish to the whole year → French → Dutch → Norwegian → Finnish → **Danish → Italian → Spanish for Mexico → Portuguese for Brazil, the last four, in this order**. The third ruling of the day, below, moves Norwegian. It holds for every part that goes language by language (the year map and units of 12.5, checklists, unit checks, sub plans, curriculum pages, readers, the product pages of 11.8).
- Italian moves from second place to ninth. Nothing live in any of the four languages changes; no new daily-system work starts in them before French, Dutch, Norwegian and Finnish are done. The order among those four (French, Dutch, Norwegian, Finnish) is the earlier order with Italian taken out.

**2026-11-17, later still (operator, verbatim):** "Norwegian should be after French."

- **THE ORDER OF THE LANGUAGES, as it stands:** 1 English (running) · 2 German · 3 Swedish · 4 French · 5 Norwegian · 6 Dutch · 7 Finnish · 8 Danish · 9 Italian · 10 Spanish for Mexico · 11 Portuguese for Brazil. It holds for every part that goes language by language (the year map and units of 12.5, checklists, unit checks, sub plans, curriculum pages, readers, the product pages of 11.8).
- Places 4, 5 and 8 to 11 are the operator's own words (three rulings of this day); German and Swedish are second and third because they have units (ruling of 2026-11-12); Dutch before Finnish is the earlier plan order, kept.

**2026-11-19 (decided, under the operator's rule "do not change titles or descriptions of indexed pages" of the goal of 2026-11-18): the English literacy year design and the live units.** Every unit page is indexed (`index, follow`), and the meta description of every unit that a design row would join names its lesson count and its lessons ("5 lessons on …"; measured).
- **Kindergarten: story sequencing stays in "Sorting, Opposites, and Story Order".** The design moves it into Reading Stories; the indexed title of its present unit names it, so the move would make that title false.
- **Grade 2: no unit "Choosing the Right Word".** The indexed title "Spelling, Word Building, and Word Choice" names the four word-choice lessons, and a split leaves both units with fewer than the three reviewed parts a unit check needs (the decision of batch CC stands).
- **Five design rows wait:** Kindergarten "Vowels and consonants" (K-230, K-533) and "Read a decodable book" (K-628, K-631), Kindergarten "Walk, march, tiptoe: act it out" (teacher-led, L.K.5.d), Grade 1 "Book talk: listen, then add on" (teacher-led, SL.1.1.a), Grade 2 "Clues to a mystery animal" (G2-343, RI.2.1; it also needs a second asset). Each would make the description of its unit false ("5 lessons"); they are placed when the owner allows unit descriptions to change. Their pages stay published as they are.
- **Grade 1 rhyming stays** in Sounds and Short-Vowel Words although the design leaves it out as below grade: taking a lesson off a live page is removing live content, which waits for the owner's word.
- **Applied:** the Grade 1 unit Sounds and Short-Vowel Words takes the design's order, rhyming · sound boxes · first, middle, or last sound · word families · spell picture words (sounds are heard and segmented before word families are read). No title or description changes; its unit check is rebuilt in the new part order.
- **2026-11-20 (decided, under "decide, do not flag"): the readers go from 12 to 60 without a separate operator read of
  the 12.** The ramp's "operator read at each step" (Part 8) is met the way every other content step of this programme
  is: one early-reading reviewer reads every book of a batch with the printed pages, plus my own reading; the 12 already
  passed that read on 2026-11-13 and are live. The hand-folded printed copy cannot be made here; the fold is the layout of
  a page live since K-516 and the page check asserts the order of the four panels.
- **The real open list of Stage B item 1** (measured the same day; the handoff's "batch H next" and "about 130 lessons open" were a stale note): unit checks for the 31 English units that have none and the four pilot checks, then readers to 60.

**2026-11-26 (operator, verbatim):** "Schedule it after the building of the remaining activities. the "indispensable daily teaching system" product transformation, the building of the remaining activities and integrating them to the "indispensable daily teaching system" product transformation and then we can fix these 23 issues." The 23 issues are the Next.js advisories that only Next 15 fixes; they become Part 13, after Part 10.

## Part 11 — One product: the menu, the hubs, the homepage and the way to the Teacher plan

**Trigger:** "implement Part 11" (or a sub-part, 11.1 to 11.8). It is built **before Part 8**, straight after Part 7.5. Part 10 (the activities) stays the last part.

### What is true today (measured 2026-11-12; sources: `docs/SEO/daily-system-baseline/BASELINE.md` and a read of the code)

| Fact | Number or place |
|---|---|
| Sessions in 28 days | 77,361 |
| New accounts | 1,913 (68 a day) |
| Sessions that met the paywall | 1,019 |
| Of those, opened the pricing page | 158 |
| Started a checkout | 28 sessions |
| Subscribed | **6** |
| Where Google visitors land | topic pages 60 %, tool pages 19 %, activity pages 8 %, deck pages 6 %, **homepages 5 %** |
| Where the paywall is shown | topic pages, 1,472 of 1,700 times |
| The new products on the homepage | none |
| The new products in the menu | none (`components/layout/Navigation.tsx`, `lib/category-nav-data.ts`: Worksheets, Activities, Tools, Topics, Bilingual, Worksheet makers) |
| The new products on the pricing page | none. The Teacher card lists unlimited downloads, saved maker worksheets, share links, collections, topic packs |
| Links from the worksheets, makers, tools and activities hubs to units, sub plans, checks, checklists | none |
| Where a new free account lands | `/workspace`, which shows one sentence ("This area is part of the LessonCraftStudio subscription") and a "See plans" button. Nothing else |
| What a refused Teacher-only download shows | nothing: a redirect to sign-up or to pricing, and those pages ignore the `from` they are sent |

**What these facts say.**
1. The new products can only be found from 197 worksheet landings, 102 activity pages and from each other. A teacher who lands on a topic page, the homepage or the menu never learns they exist.
2. The site loses teachers after they sign up, not before. 1,913 people made an account; their first page told them the area is not for them.
3. The moment a teacher asks for a paid file is the best moment to explain the plan, and the site says nothing at that moment.
4. The homepage is 5 % of the entries from Google. It matters for trust and for returning visitors, but the pages that decide the money are the topic pages, the wall, the pricing page and the first page after sign-up. They come first.

### The structure a teacher sees

**By the teacher's job, in the words teachers type, cut by grade.** Today the site is ordered by our content types (worksheets, makers, tools, activities). A teacher thinks in jobs. Four doors, named by the demand harvest of each language (English shown):

| Door | The problem it solves | What is behind it |
|---|---|---|
| **Lesson plans** | "What do I teach this week, and with what?" | Units, year plans, standards checklists |
| **Worksheets and more** | "I need a page on this, now" | Worksheets, worksheet makers, tools, activities, readers |
| **Assessments** | "Show me, and the parents, what they learned" | Unit checks, checks of the year, class results |
| **Sub plans** | "I am sick tomorrow" | Day packs and single lessons for a guest teacher |

Plus **For schools** and **Pricing** in the top row. Every door opens by grade first, because "I teach second grade" is how a teacher knows where she belongs.

**Rules of the structure.**
1. A door is shown in a language only when that language has the content behind it. English, German and Swedish get the new doors first; the other languages keep today's menu until their content exists.
2. One step in from every entry page, never more than one band. A topic page, a tool page, an activity page and a deck page each offer the unit that teaches that thing.
3. A page that refuses a file says what the Teacher plan gives for exactly that file, with a look at it.
4. No existing page changes its address, title, description or main heading. Every link the menu has today is still in the menu afterwards. New blocks are added to old pages; nothing is taken away.
5. Every sentence about what is paid and what is not is checked against the code that decides it (`frontend/lib/quota.ts`, the Teacher-only gate), as the tier-truth rule demands. No visible text says "free".

### Sub-parts, in building order

**11.1 Measure the path (first, small).** The sign-up and pricing pages record the `from` they are sent; a click on any Teacher-only button is recorded with its page type; a weekly report prints the steps visitor → account → pricing → checkout → subscription by entry page type. Also read once: homepage sessions from all sources, visits of free accounts to the workspace, the words typed into the site search. Without this no later step can be judged.

**11.2 The wall, the gate and the pricing page.**
- The wall names the thing the teacher was getting and what each kind of account gives for it.
- A refused Teacher-only file opens a panel on the same page instead of a bare redirect: what is in the file (lessons, pages, the guide, the answer keys), the first page of each as a picture, the plan's name and price read from the product configuration, a button to the checkout.
- After sign-up or payment the teacher comes back to the item she wanted, and the download starts.
- The pricing page's Teacher card names what the plan gives now, each line taken from the table in §7: the whole-unit file, teacher guides, printable year plans, sub plan files, answer keys and teacher pages of the unit checks, and class results once they are switched on. A real unit is shown open below the cards. Prices and limits do not change.

**11.3 The first hour of a free account.** After sign-up one short screen asks grade, subject and country or state (filled in from the language). The workspace becomes **My teaching** for every account, free ones too: the year plan of that grade, the unit the class is in (the teacher marks it), the next lesson's pages, the sub plan for this time of year, the unit check of this unit, the saved things. Teacher-only buttons are visible with the plan's name beside them, not hidden. The three monthly downloads are shown as a counter. Storage: one small row per account (grade, curriculum, units done), a new table.

**11.4 A grade page for everyone.** `/<language>/teach/<grade>`: the same view as My teaching without an account. One page per grade: the year in order, sub plans, checks, the checklist of the country's curriculum, and the links into worksheets, makers, tools and activities for that grade. It starts as `noindex`, because it stands close to the topic pages for a grade that carry most of today's Google traffic; it is opened to Google only if four weeks of data show it takes nothing from them.

**11.5 The menu, built once.** The four doors, then Worksheet makers, Tools, Activities; Topics and Bilingual move under Worksheets with every one of their links kept. The menu is baked into about 200,000 deck pages and 36,000 static worksheet pages, so it is designed once, checked in all widths and languages, and written into those pages in one run together with rule 2's band for deck pages. Gate: the set of addresses linked from the old menu is a subset of the new one; the head of every rewritten page is byte-identical.

**11.6 The old hubs and the entry pages link in.** The worksheets, makers, tools and activities hubs get one band with a grade chooser into the lesson plans. Topic pages get one block where a unit teaches that topic at that level ("Week 3 of the Grade 1 plan: …"). Tool pages name the lessons that use the tool, as activity pages already do.

**11.7 The homepage.** Built as a preview for the operator to approve before it replaces the live one. The address, title, description and main heading stay ("Every lesson, hanging together." already says it). The rooms follow the four doors: the year planned (a real unit open, grade chooser), a sick day covered, what they learned, your country's curriculum by name, then the library rooms of today (worksheets, makers, tools, activities) with all their links, then the Teacher plan with its new lines, then schools. A language without the new products keeps today's homepage. The homepage laws stay: one composition at every width, no price word in the hero, the link count at or above today's 261.

**11.8 German and Swedish.** The same structure with native words from the harvest (Unterrichtseinheiten, Lernkontrollen, Vertretungsstunden; arbetsområden, kunskapskollar), one native reviewer per language over every new string.

**Also in this part:** the site search finds units, sub plans, checks and checklists (to verify in 11.1; added where missing).

**One question only the operator can answer (the plan works either way):** may one unit per grade and subject, the first of the year, be fully open to a free account, files included, as the sample of the paid plan? My recommendation is yes: today the paid files cannot be seen at all, and 1,913 accounts became 6 subscriptions. It changes one line of the table in §7 and nothing in the limits.

**Review and checks.** One teacher-reviewer for the English texts, one native reviewer each for German and Swedish; my own reading of every changed page at 360, 768, 1024 and 1366; the identity comparison before and after each deploy; the weekly path report against the baseline, read four weeks after each sub-part.

**Done when:** a teacher can reach every new product from the menu, from the homepage and from the page she landed on; a new account's first page is her own grade; every refusal explains the plan; and the path report shows the steps for four weeks.

**Size (my estimate, not measured):** 11.1 one session; 11.2 and 11.3 two each; 11.4 one; 11.5 and 11.6 two together; 11.7 two with the approval round; 11.8 one per language.

## 13. Coverage: what "as comprehensive as possible" means for each content type

Measured 2026-11-12. "Complete" is the end state; the last column is the sub-part that gets there. Each is built in English first, reviewed, then language by language (order: French, Norwegian, Dutch, Finnish, then LAST Danish, Italian, Spanish for Mexico and Portuguese for Brazil, by the operator rulings of 2026-11-17 in §11; the demand harvest had put Spanish, Portuguese and Italian second to fourth).

| Type | Today | Complete | What stands in the way | Sub-parts |
|---|---|---|---|---|
| **Units and year plans** | English 36 units, 200 lessons; German 24, 138; Swedish 34, 191. With each lesson given its class days (Part 4.8, 2026-11-12) the English plans cover **16 to 24 weeks of mathematics and 9 to 11 weeks of literacy per grade** (Grade 3 literacy has no plan), of about 28 teaching weeks in a school year of 36 | Every one of the 306 teaching points is a lesson of a unit; **a plan that carries the whole school year per grade and subject with no empty week (operator 2026-11-12: exhaustive)**; science, social studies, health and thinking-skills units; preschool and theme units; all 11 languages | 106 teaching points have no unit (29 in mathematics and literacy, 77 in the other subjects). A lesson carries 2 or 3 class days since Part 4.8. Grade 3 literacy has 4 teaching points. Eight languages have no units | 4.7 the 29 points; 4.8 pacing: DONE for the count (each lesson says its 2 or 3 class days, each unit its weeks); the lessons' own faults from the review are written out in 12.2; 4.9 science, social studies, health, thinking; 4.10 preschool and theme units; 4.11 onward one language each |
| **National curricula** | 15 registries, 7,960 objectives, every crosswalk reviewed. Checklist pages: English 12, German 10, Swedish 1 | A checklist for every framework, grade and subject the units teach, in every language; every objective marked taught, practised or not covered; the uncovered ones listed and fed to the content list below; further states after the first read (by search demand) | Pages need units in that language; science and social objectives have no lessons yet | 6.4 onward with each language's units; 6.x states |
| **Assessments** | Unit checks: English 18 of 36 units, German 12 of 24, Swedish 17 built. No checks of the year, no placement checks | **A check for every unit of the whole year with a part for every lesson (operator 2026-11-12: exhaustive)**; checks for the beginning, middle and end of the year per grade and subject; short placement checks per skill path (letter sounds, number sense, addition facts, times tables) that send the teacher to the right unit; scoring sheets, class records, rubrics for writing; results in the class dashboard when taken on screen | A part can only be cut from a worksheet built of answer cards; 59 English lessons hand out whole-page tasks | 7.6 an item bank: two parallel check-size tasks per teaching point, made by the same generators; 7.7 checks of the year from the bank; 7.8 placement checks; 7.9 per language |
| **Readers** | None | 300 and more per language in two series (first reading, theme readers), each as a folded book, a one-page text with questions and a screen book; teacher pages; all 11 languages; the letter style Italy and Brazil search for | Everything (Part 8) | 8.1 engine and 12 English books; 8.2 to 60; then German, French, Spanish and Portuguese start while English goes on to 150 and 300; a review at 12, 60, 150 and 300 in every language |
| **Sub plans** | English 24 full days (K to 3, three times of year, two days each); German 18 single lessons | **A full day for every week of the year map per grade (about 36 per grade; operator 2026-11-12: the whole year, exhaustive)**, each built from the units taught up to that week; half days and single-subject lessons, preschool, the guest teacher's binder pages (class list, timetable, how the day went), each market's own form (full day in English and French, single lesson in German, review booklet in Mexico), packs for subscribers in every language | Packs take their pages from the units of that language by time of year | 5.4 English: the binder and the days for every week the units cover today; the remaining weeks follow each batch of new units (12.2 to 12.4); 5.5 onward with each language's units |

### The whole school year: the missing content is created (operator 2026-11-12, verbatim: "you should create the missing content so that you cover the whole school year")

A plan of 7 to 10 weeks is a sample, not a year. Pacing alone cannot fill a year honestly where the content does not exist, so the missing content is made. **Part 12, trigger "implement Part 12"** (sub-parts 12.1 to 12.5); built in English first, then per language with that country's curriculum as the measure.

**How large the gap is (measured against the official standards, English, 2026-11-12):**

| Standards | In the standards | Taught by a lesson today | Open |
|---|---|---|---|
| Common Core mathematics, K to Grade 3 | 110 | 77 | 26 (7 more are only prepared) |
| Common Core English language arts, K and Grade 1 | 138 | 39 | 94 |
| Common Core English language arts, Grades 2 and 3 | not measured: too few lessons for a checklist page | | |
| Texas mathematics, K to Grade 3 | 187 | 92 | 84 |
| Texas English language arts and reading, Grades 1 and 2 | 172 | 39 | 116 |

Mathematics is about three quarters there. Literacy is about a quarter there: reading stories and information texts, writing, speaking and listening, and most of grammar have no lessons, and Grade 3 literacy has 4 teaching points in all.

**12.1 The year map.** Per grade and subject, every objective of the country's curriculum in teaching order across about 36 weeks, each marked: taught today, or open. Every open objective gets one of five answers, decided with a teacher-reviewer of that country: a new worksheet type; a reading text or a book (Part 8); a lesson the teacher leads without a page (speaking and listening: a routine, a classroom tool and what to listen for); a screen activity (it then moves up the order of Part 10); or "not on paper or screen", said openly on the checklist. The map also sets the days of each teaching point (teach, practise at two levels, screen day, review, check) and the review and check weeks a real year has.
**12.2 New mathematics content** for the 26 open standards (and the Texas ones they do not already answer): new worksheet types in batches, by the recipe every worksheet batch has followed: design, native text in 11 languages, the gates, one native and pedagogy reviewer, publish with full search treatment. Then the units and the whole-year plans of mathematics, K to Grade 3.
**12.3 New literacy content:** reading texts with questions at each level (shared with the readers of Part 8, which is why 8.1 comes before it), writing pages by kind of text (opinion, information, story), grammar and vocabulary types for Grades 2 and 3, the teacher-led lessons for speaking and listening. Then the literacy units and whole-year plans.
**12.4 Science, social studies and health** years where a country's curriculum for these grades names them (the 77 teaching points without a unit are the start).
**12.5 Each further language:** its own year map against its own curriculum (the 15 registries are built), its own open list, the content made natively.
**2026-12-13 (§0 rules 1-2):** "its own year map … made natively" now means: the English (or sibling) year ADAPTED by one native teacher to the country's curriculum, every lesson mapped to an existing or sibling-made type first; a new type only for a must-line no existing or sibling type can teach.

**Size, said plainly:** this is the largest piece of the programme. Each batch of ten new worksheet types has taken several sessions with its reviews; literacy alone is likely to need more new types than all of mathematics has open. The year map (12.1) gives the real number before any batch starts, and I will report it then instead of guessing now.

**The content list.** One generated file names every teaching point that lacks a printable page, a screen task, a check task or a book; the year map adds every objective that has no teaching point at all. It decides which new worksheet types are made and the order of the activities in Part 10.

**What does not change:** every page is assembled from real content and reviewed by one teacher-reviewer of that country; nothing is translated; no page goes out thin (rule 4 of §5): where the content is missing the page does not exist.

**Order of the whole programme from here:** 7.5 Swedish (running) → 11.1, 11.2, 11.3 → 12.1 (the year map, English) → 11.4, 11.5, 11.6 → 8.1 → 12.2 → 11.7 → 7.6 → 12.3 with 8.2 → 12.4, 4.9, 4.10 → the languages, one at a time, each with its year map, units, checklists, checks and sub plans (12.5) → 11.8 as each language is ready → Part 9 goes on when the lawyer's check is in → **Part 10, the activities, last** (those the year map moved up are still built in Part 10, first in its order) → **Part 13, the Next.js 15 upgrade** (operator 2026-11-26).

## 12. Progress log

Moved to `LOG.md` on 2026-12-13 (append there; read only its last entry).
