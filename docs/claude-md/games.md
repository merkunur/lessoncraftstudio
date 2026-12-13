# Games — the cancelled 2026-06-19 premium-games amendment and §24 the 200 K-3 games build program

> Moved here verbatim from CLAUDE.md on 2026-12-13 (cost discipline: CLAUDE.md is loaded into every turn of every session and agent, so programme detail lives in companions). Nothing was changed or deleted.

## [AMENDMENT 2026-06-19 — ❌ CANCELLED, superseded; DO NOT START] Premium games program

> **⚠ SUPERSEDED AGAIN 2026-09-05 — the games program is RE-OPENED as a build-by-Claude program (§24).** The operator ruled "No decision is absolute": 200 K-3 games were DESIGNED (`games/design/`, 200 specs) and are now BUILT one per trigger by Claude Code. The cancellation below and the §20.9 "let's start building the games" trigger remain dead history; **the live trigger is "build the next game" → §24 (`games/BUILD-WORKFLOW.md`)**. The old premium `game-shell.js` / `game-designs/` scaffold is NOT the basis — `games/` is.

> **❌ CANCELLED FOREVER by the operator ("there will never be games"), recorded in `MEMORY.md` +
> `memory/project_games_build_walk.md`.** This section is retained as history only. The text below
> still reads "the active next major thrust (APPROVED)" and the §20.9 RESUME TRIGGER still names
> "let's start building the games" — **both are DEAD**. Do NOT open, plan, or offer the games
> program; do NOT treat the catalog/strategy artefacts as live scope. The Master Roadmap rev.2
> (2026-07-03, `memory/project-business-strategy-2026-07.md`) is the strategy SoT and supersedes
> this. Historical text follows.

### (historical) Premium games program — the then-active next major thrust (APPROVED, NOT yet started)

The disciplined-set activities phase is COMPLETE (~64 distinct activities). The next major thrust is the **premium games program** — the platform's FIRST paid product. Strategy + catalog + the premium-product vision are DONE + operator-approved; the BUILD has NOT started (operator has other tasks first). Full working record: [[project-premium-games-program]] + MEMORY.md + the plan/catalog/strategy files below.

**Model (operator-approved north star):** FREE = today's catalog (decks, 29 worksheet-gen apps, ~64 activities, mini-tools, PDFs, embedding) — the acquisition funnel, stays free forever. **PREMIUM (paid) = 3 reinforcing layers:** (1) **ACCESS** — 300+ exclusive simple K-3 games; (2) **ASSEMBLY** — games + relevant FREE content ordered per teaching point ("everything for addition-to-10 German kindergarten, sequenced, in my language/framework"); (3) **PREMIUM TEACHING MATERIALS** — an ONGOING pipeline of NEW printable worksheets + activities filling each curriculum area's coverage gap (the free ~64 activities cover only PART of each area). Moat over all three = 11 languages × national-framework alignment (Lehrplan/OPS 2014/Lgr22/SLO Kerndoelen/BNCC — NOT "Common Core translated"); every major competitor (education.com/ABCmouse/SplashLearn/Starfall) is English-only. **NO progress tracking** (operator-locked; education.com itself retired theirs). No-account teacher usage (projection / one shared link-or-class-code / take-home). Tiers: parent ~$45-49 / teacher ~$69-79 (the $69 dormant Lemon Squeezy anchor) / school-license (transparent ~$300/$700/$1,200). The prior premium (teaching-packages/lesson-plans/themed-bundles, nuked `920aebbc`) died on GENERIC-FILLER quality — the bar now is genuine quality, no filler.

**Locked build-workflow rules (the games):** (1) LOCAL PREVIEW before every deploy (self-contained double-click file; deploys are 8+ min, games iterate hard); (2) asset-stubbed FIRST (programmatic placeholders → surfaces the CA5 asset list the operator must render); (3) CC builds the sprite-sheets from the operator's CA5 image sequences (proven `sharp` pipeline); (4) simple / low-animation; (5) expert-ensemble design per game. Architecture = the **Rank-1 web shell** (DOM + CSS sprite-sheets; NOT Godot — payload + CC-self-verify + rebuild disqualified). SEO/locale lives in the SSR wrapper page, NOT the iframe (render-tech is SEO-neutral). 5 protected cores 0-line; no-competition lock (no timer/score/streak).

**Artifacts (out-of-tree, `C:\Users\rkgen\.claude\plans\`):** `premium-games-catalog.{md,json}` (15 game-types, 390 games → ~315 launchable, 8 bundles, build order); `premium-strategy-report.{md,json}` (competitor intel + the conversion strategy); `cc-commission-calm-tiger.md` (the north-star plan).

**RESUME TRIGGER — when the operator says "let's start building the games":** do NOT re-investigate strategy or re-plan the vision (both done + approved). Pick up at games **Phase 1** — build the local-preview loop + the CA5 sprite-sheet pipeline + the asset-stub kit, then the **pilot slice (6-8 strongest games)** for LOCAL approval before scaling. Confirm at that point: launch-locale priority (rec en+de+es/nl), price points, assembly-with-games-vs-fast-follow. **This supersedes the §20.9 "IMMEDIATE next action"** (worksheet-hub etc. — stale).

---

## 24. The 200 K-3 games — BUILD program (ACTIVE 2026-09-05; "build the next game")

**SoT = `games/BUILD-WORKFLOW.md`** (the routine, the ensemble prompts, the gates, the hand-over) + **`games/BUILD-LOG.md`** (the `NEXT:` pointer + build order + per-game record) + **`games/ART-BIBLE.md`** (the one visual language). Read those three on every trigger; this section only routes.

> ### ⚠ AMENDMENT 2026-09-06 — THE 200 DESIGNS ARE BEING REDESIGNED AS GAMES
>
> Operator: *"The games you designed are just activities… The game has to have a mission or purpose… The character should not be static, it needs to move around and complete missions… kids want to play it for the sake of playing"* → **"You should redesign all 200 games."**
>
> **He is right and it was measurable:** 183 of 200 specs say *"the child taps"*; one says "mission"; of the 182 specs declaring a mascot, **~110 are a `{y:"-=14", yoyo:true}` bobber that returns to its own coordinate**; only 13 let a living body travel as the input. Root cause was architectural — `PATTERNS.md` called P1-P12 *"the twelve ways a child can act"* when they are twelve ways to **touch the screen**, and BUILD-CONVENTIONS §7 drew a worksheet. **Nothing in the design system ever asked what the child was trying to DO.** And it was already required: **F-11** (answer-then-arcade sells on *"motion, a goal, a character"*, which *"must be matched by other means"*) and **F-212** (*"a character and a goal that IS the task"*) were written, numbered, and never implemented.
>
> **New SoT, read before touching any spec:** **`games/design/GAME-DESIGN-LAW.md`** (the ruling; the THREE deletion tests; the Displacement rule; the band policy; the F-42 gate) + **`games/design/MISSIONS.md`** (the 14 frames, the Single-State Law, the mission layout) + **`games/design/REDESIGN-LOG.md`** (the `NEXT:` wave pointer, the 10 waves, the open gate holes).
>
> **The law:** *moving is solving* — the character's action is isomorphic to the cognitive operation. **frame = the game · pattern = the finger** (`pattern` is no longer invariant, superseding BUILD-WORKFLOW §3). ⭐ **The third deletion test is the one that matters:** delete the WALKING (patch traversal tweens to `duration:0`) and the session must NOT play identically — *001's fox already passes the delete-the-mission test* while contributing nothing the operator asked for. ⭐ **Displacement:** `answer = f(character.position)`; a commit that reads a tile id and *then* animates a walk is answer-then-arcade with a shorter arcade, and is rejected. ⭐ **The journey is ALONG the apparatus, not between places** — the trail IS the number line; a world map plus a problem panel is a split-attention format (g = 0.63 against you) and is banned.
>
> **Three corrections the adversarial pedagogy review forced, all in the law:** "hidden" is re-stated as **"integrated, never concealed"** (concealment becomes a word problem — harder for 5-8, and niche demand per F-6); the ~949 enacted corrections are **NOT** "carried across untouched" while their ART/ANIM choreography is rewritten — the *diagnosis* is invariant, the *choreography* is re-authored, and the count and duration may never fall; and **band 5-6 (64 games) gets a repeated micro-mission, never a journey** — no navigation, no subgoals, no carried state. **All 200 are redesigned; not all 200 get travel** (the 9 P11 keypad games and tables 010/049/050 are exempt on retrieval-density grounds, F-2).
>
> **Gates added:** `_tools/check-mission.js` (spec-side: frame validity, single state, isomorphism, no dot rail on the play surface, the RATCHET rule, character-is-never-the-consequence, and **misconception counts diffed against the committed original**; refuses to pass vacuously) and `qa-game`'s **PLAY-TARGETS** — which closed a hole present since the gate was written: **TARGETS runs before `start()`, so no play-surface control had ever been measured, and an empty list was a PASS.**

### 24.0 ⭐ Trigger disambiguation — three different loops
| Operator says | Go to |
|---|---|
| **"build the next game"** / "build game NNN" / "build <slug>" | **THIS** — `games/BUILD-WORKFLOW.md` |
| "build the next tool" / "build the next one" / "continue with the tools" | **§23** Premium Tools v4 |
| **"continue"** / "continue building the second batch of the Swedish activities" (in plan mode) | **§20.9** — the **SWEDISH** activity fan-out (NOT pt-BR, which is complete) |

### 24.1 What is fixed (operator rulings 2026-09-05)
- **Claude Code builds the games** (no local AI of any kind — operator ruling 2026-09-05, top amendment; Claude Code is the only builder) — one game per trigger, **in plan mode first**: an expert ensemble (pedagogue · educational content creator · game developer · art director, then artist · graphic designer · animation agent; `general-purpose` agents, ≤ 4 in flight) transforms the approved spec into a top-quality design; the operator approves; then the build.
- **The spec (`games/design/specs/NNN-slug.md`) is the basis, not the ceiling** — objective, band, pattern, misconception responses, no-timer/no-lives/no-losing rules are invariant; item pools, art, motion and feel are raised. Catalogue row + spec are binding over any prompt written from memory.
- **All 11 locales, always** (STRINGS ×11, LOCALE_DATA ×11 native-authored; BUILD-CONVENTIONS §17). **Inline SVG art only** (`_lib/art.js` shared library + `GameCore.drawArt`; no emoji on the play surface; no binary assets). **Visual quality is the headline requirement** — ART-BIBLE §8 (14-point critic rubric) is graded on the full screenshot sweep.
- **Gates in order, none skippable, no threshold ever moved:** `_tools/check-build.js` → `_tools/qa-game.js` (11 locales × never-auto-start × full session with a wrong answer on every item × targets ≥ 44 px × screenshots 400/704/1024) → visual-critic agent on EVERY screenshot → **I read 704 + 1024 myself** → pedagogue sign-off → `_tools/build-hub.js`.
- **Local only; a local link after every build:** `node games/_tools/serve.js` → `http://localhost:8480/` (hub) + `http://localhost:8480/<slug>/index.html?lang=<xx>` ×11. **NO DEPLOY until all 200 are built** (deployment = a separate future commission: nginx `/games/` root + a Next wrapper that bills a play).
- **Git:** `games/` is tracked (design + code + hub); `games/_qa/` and `games/**/*.png` are gitignored; commit with explicit paths, never `git add .`; push only when asked.

### 24.2 Layout
`games/_lib/` (theme · ui-strings · art · phaser-3.90.0 · game-core) · `games/_tools/` (serve · build-hub · check-build · qa-game · lint-specs · accept-batch · check-redundancy · report-stats) · `games/_test/` (demo.html · run-tests.js, 85 tests) · `games/design/` (brief · research · catalogue · 200 specs · FINAL-REPORT) · `games/<slug>/index.html` per built game · `games/index.html` the hub. Memory: [[project_games_build_200]].

### 24.3 Traps already paid for (setup, 2026-09-05)
- **Phaser runs `atob()` on EVERY `data:` URL** — an SVG data URL must be base64 (`LCSArt.dataUrl`); a percent-encoded one throws `InvalidCharacterError` and STALLS the scene's loader, so `create` never runs and the game silently stays on Boot. Found by the harness self-test, not by the unit tests (which never load through Phaser).
- **`makeButton` returns the CONTAINER, not the api** — a test hook presses it with `emit("pointerdown")` + `emit("pointerup")`.
- **A Phaser `preload` must be a wrapper** (`preload: function () { GameCore.preloadArt(this, ART); }`) — Phaser calls it with no arguments.
- **Tag every harness error with WHERE it happened** (lang/width/phase) — an untagged "console errors during play" was undiagnosable across 14 page loads.
- Shell heredocs eat `\n` and backslashes inside JS strings → write patch scripts to files; use the Edit tool for regex lines.

---
