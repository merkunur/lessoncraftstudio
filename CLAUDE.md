# CLAUDE.md — LessonCraftStudio Interactive Worksheets Platform

## 🛑🛑🛑🛑 [#1 RULE — 2026-09-30, STANDING, ABOVE EVERY OTHER RULE] NEVER WASTE THE OPERATOR'S USAGE

A single Rhyming Words task burned HALF the operator's weekly usage on ~40 heavy subagents (content panels, fix rounds, render audits, all in parallel). This must never happen again.
- **No agent fan-outs.** At most 1–2 subagents per task, only when a task truly cannot be done otherwise. Never several in parallel.
- **Do the work myself** wherever I can; agents only where I truly cannot.
- **Estimate the cost first** and state it in one line before any large piece of work; pick the cheapest path that gives a correct result.
- This rule overrides every workflow below that says "11 native panels", "per-locale ensemble", "audit rounds", etc. — those become lean work, never a fan-out.

## 🛑🛑🛑🛑 [#2 RULE — 2026-09-30, STANDING, PAIRED WITH #1] A NATIVE-SPEAKER CHECK AND A PEDAGOGICAL CHECK ARE PART OF EVERY CONTENT TASK

Operator, verbatim: *"native speaker check and pedagogical check should always be a natural part of the workflow. As long as you don't waste the resources as you did when you were working on the rhyming words worksheets I want to invest in the quality of the educational content as much as needed."*
- **Every piece of educational content** I create or change (worksheets, decks, answer keys, activities, tools, word banks, sentence frames, instructions, pictures) gets, **before it publishes**: (a) a **native-speaker check in every locale it ships in**, and (b) a **pedagogical check** (grade fit, one right answer, no answer tells, the picture shows what the word says, the task teaches what its title claims). **Never skipped, never offered as optional, never asked about.** Shipping without both = not done.
- **Lean, not cheap:** ONE reviewer agent per task that reads the rendered/filled TEXT of all locales in one pass (compact dump: the sentences, words, instructions — not files, not screenshots of everything), plus my own careful reading of a sample. Sequential, never parallel fan-outs. Spend what quality needs; never repeat the Rhyming Words ~40-agent burn.
- **Every finding is fixed at its source** (bank, vocab, generator), then re-checked; the same mistake on live pages is republished in place (the pedagogical-mistakes rule below).
- Memory: `feedback_native_and_pedagogical_check_always.md`.

**Version:** 3.24 (§33 the six flagship picture makers, 2026-11-07; 3.23 §32 the worksheet makers LIVE 2026-11-06: 647 landings, new hub, homepage room, a maker band on every page, the 33 old apps retired; 3.22 §31 b9 Picture Tracing added — the flagship tracing family `picture-tracing`, base + 19 faces × 11 locales, BUILT + PUBLISHED 2026-10-22: 220 PDF decks + 220 landings, hub gate HARD; §14.10 count 143 → 144; 3.21 (§30 b8 Handmade Mazes added — the flagship scene-maze family `maze-puzzles`, base + 19 faces × 11 locales, BUILT + LIVE 2026-10-12: 220 decks (PDF + draw-the-way screen + key) + 220 landings, hub gate HARD; §14.10 count 142 → 143; 3.20 (§29 nt2-G (b7) added — the two FLAGSHIP types find-the-differences + how-to-draw × (1 base + 10 faces) × 11 locales, BUILT + LIVE 2026-10-09, REPUBLISHED in place 2026-10-10 (fully painted colour page + every page fills the body): 242 decks + 242 landings, repointed, IndexNow, hub gate HARD; §14.10 count 140 → 142; 3.19 §28 nt5-F added — 5 printable types × 6 faces × 11 locales, BUILT + LIVE 2026-09-25: 318 decks + 318 landings, repointed, IndexNow, hub gate HARD, G1-204 republished; §14.10 count 135 → 140; 3.18 §27 nt10-E added — 10 MORE printable types × 6 faces × 11 locales, BUILT + LIVE 2026-09-23: 624 decks + 624 landings, repointed, IndexNow, hub gate HARD; §14.10 count 125 → 135; 3.17 §26 nt10-D marked **BUILT + LIVE 2026-09-23** — 652 decks + 652 landings in 11 locales, every deck repointed, hub gate HARD in deploy.sh, §14.10 count 115 → 125; 3.16 §26 BUILD STATUS — nt10-D Phases 0-2 DONE 2026-09-21: 10 EN bases + 50 EN faces, baseline 30,030, NEXT Phase 3; 3.15 §26 added — nt10-D, the LAST 10-type batch × 6 faces × 11 locales = 660, DESIGN COMPLETE 2026-09-21: 10 design files, hub matrix 656/660, build trigger "build the last batch of 10 worksheet types and their expansion"; 3.14 §25 nt20-C marked BUILT + LIVE 2026-09-20 — 1,295 decks + 1,295 landings, hub gate hard in deploy.sh, §14.10 count 95 → 115; 3.13 added §25 — nt20-C, the LAST 20-type batch × 6 faces × 11 locales, DESIGN-phase SoT + the measured hub-sidebar root cause; 3.12 adds §A.14.12 disk-hygiene rule — every file class a script creates has an expiry; 3.11 (repoints the "continue" trigger to the Swedish fan-out; 3.10 retired the local AI from the website AND the games — top AMENDMENT 2026-09-05; 3.9 added §24 — the 200 K-3 games BUILD program, trigger "build the next game"; 3.11 repoints the §20.9 "continue" loop from pt-BR (COMPLETE) to the **SWEDISH** second-batch fan-out — #1–#35 shipped, #36 = `wren-question-window` next; §23 Premium Tools v4 remains the "build the next tool" thrust) **Last updated:** 2026-11-07

> **Companion-docs convention (v3.6).** This file was ~halved by *relocating* (never deleting) the justification layer — commit-hash anchors, worked examples, code snippets, historical narration, and code-implemented reference specs — into git-tracked companions under `docs/claude-md/`. Each terse section keeps its forward-rule + cross-refs + a `→ docs/claude-md/<file>` pointer. The companions: `verification-hygiene.md` (§A.13), `scaling-audit.md` (§A.14), `deck-html-seo-surface.md` (§17.8), `catalog-pipeline.md` (§15 + §14 helpers/gotchas/bundles), `site-topic-export-detail.md` (§14.4 / §16.5.1 / §17.4.3 / §17.5-6 / §18.4), `topic-and-i18n-detail.md` (§16.7 / §16.8 / §17.10), `activities-detail.md` (§20.7), `misc-detail.md` (§11 / §17.1 / §20.3 / §21 tables / §22.2-3 / §A.7.x), **`premium-tools-v4.md` (§23 — the twenty instruments, the fence, the closed strands, the rejected list, the per-tool build recipe)**. When a terse entry isn't enough, read its companion. Working-recall SoT for activities/landing stays the `memory/` + plan files.

---

## 🛑🛑🛑 [AMENDMENT 2026-09-29 — STANDING, TOP PRIORITY] Pedagogical mistakes are fixed at once — NEVER ask

Operator ruling, verbatim: *"It is absolutely unacceptable to have any educational content on the website with a mistake. Never ask again. As soon as you notice any pedagogical mistake in any of the content it should become your top priority to correct it. This is a standing rule."*

- Any pedagogical mistake noticed in ANY content — worksheets, decks, answer keys, activities, tools, instructions, word banks, pictures — is the **top priority the moment it is noticed**: fix it and **republish the live pages in place**. Never ask whether to fix it, never offer the fix, never leave it "pending an operator decision".
- **Landing pages and metadata are OUT of this rule** (operator 2026-09-30): never correct landing text, titles or meta descriptions unless the operator explicitly asks — a republished worksheet does NOT trigger a landing edit.
- A fix applied to new pages only is not a fix — the published pages carrying the same mistake are fixed in the same piece of work (`publish-wave --updates-manifest`; re-run `repoint-deck-canonical.js` for landing-backed decks).
- For content corrections this **overrides the §10.3 ask-first list** (incl. `REFERENCE TRANSLATIONS/image-vocabulary.js` wording fixes and republishing published pages). It does not authorise non-content risks (dropping tables, credentials, dependencies).
- A content defect recorded anywhere (memory, audit, panel notes) as "surfaced, not fixed" is an open top-priority task. Memory: `feedback_fix_pedagogical_mistakes_immediately.md`.

---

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

## [AMENDMENT 2026-09-05] Local AI retired from the website AND the games

Operator ruling, verbatim: **"The local ai should not have anything to do with the website or the games."** Scope confirmed the same day: both.

**Retired (never built in code — doctrine only):** the headless Mac Studio / Ollama enrichment service (§3.5, §4.5, §5, §8.2 `ai-ingest` + `mac-studio-service`, §10.2/§10.3 Mac-Studio bullets, §11 "now in scope", §15.3, A.9); `enrichment.json` as a LIVE manifest layer (§15.1 — it stays a reserved, empty slot); §16.1 step 2 embedding-similarity topic resolution; the games' "local model / build model" (`games/design/GAME-DESIGN-BRIEF.md` assumed a self-hosted Qwen would write the game code — §24 replaces it with Claude Code). Measured 2026-09-05: no `frontend/app/api/ai-ingest/`, no `mac-studio-service/`, no `ai-ingest`/`ollama`/`mac-studio` reference anywhere in `frontend/` or `scripts/`.

**Stays:** the dormant `DeckEnrichment` Prisma model (§8.1: existing tables are never dropped); the three-layer manifest SHAPE. The companions under `docs/claude-md/` still narrate Mac Studio historically — this amendment supersedes them.

**Forward rule:** the website is a TWO-machine system (PC workstation + Hetzner, Cloudflare in front). **No future task may plan, build, offer, or depend on a local / self-hosted AI for the website or the games; every piece of AI work in this project is Claude Code, in-session.** Every retired section below carries a `[RETIRED 2026-09-05]` marker and is kept as history.

---

## [AMENDMENT 2026-11-11] Daily Teaching System — lesson plans and progress tracking are BACK IN SCOPE

Operator ruling, verbatim: *"Lesson plans should be built. Progress tracking should be built as mentioned in the indispensable daily teaching system file."*

- **Lesson plans are rebuilt** inside curriculum units. The "STOP and ask" instruction of the 2026-05-17 amendment below does not apply to this programme. The bar from 2026-10-28 holds: a plan is assembled from the real content it links to; no generic filler.
- **Progress tracking is built**: optional, a paid account creates a session link, children's results on interactive sheets go to a teacher dashboard. This supersedes "NO progress tracking" / "no session tracking" in §3.4, §4.4, §11 and the historical games text. Still in force: no student accounts, and no score, streak, timer or ranking on the child's screen.
- **Master plan + trigger:** `docs/daily-teaching-system/PLAN.md`; "implement Part N" starts a part. PLANNED ONLY as of 2026-11-11; the remaining activities are built last.

---

## [AMENDMENT 2026-05-17] Teaching-packages domain removed

Per operator commission this date, the **lesson-plans / teaching-packages / themed-bundles domain** was nuked in full (commits `[D-1 inventory]` → `[D-2 code+UI removal]` → `920aebbc` "[REMOVE][SCHEMA] DROP teaching-packages domain tables"). The removal covers:

- **Code:** `frontend/app/[locale]/{teaching-packages,lesson-plans,flashcards,themed-bundles}/` route trees; `frontend/components/teaching-packages/`, `frontend/components/lesson-plan-reader/`, `frontend/components/flashcards/`, `frontend/components/themed-bundles/`; `frontend/lib/lesson-plans.ts` + sibling lib files; `frontend/config/learning-targets.json`; `frontend/scripts/scale-checkpoint/`; 8 teaching-package material generators (`frontend/scripts/generate-*.ts`).
- **Data:** `docs/lesson-plans/` entire directory (~202 teaching-package YAMLs + ~60 bundle YAMLs).
- **DB schema:** `Topic`, `LessonPlan`, `ParentNote`, `Bundle`, `BundleDeck`, `BundleLessonPlan`, `TeachingPackage`, `BundleTeachingPackage` Prisma models DROPped via migration `20260517143000_drop_teaching_packages_domain`.
- **i18n:** `lessonPlanReader`, `flashcardReader`, `teachingPackagePage`, `bundlePage` top-level namespaces stripped across 11 locales + scattered `homepage.fourCardGrid.teachingPackages` / `homepage.subscription.lessonPlans` / `nav.categories.teachingPackages` keys.
- **Middleware:** 410-Gone added for `/teaching-packages`, `/lesson-plans`, `/flashcards`, `/themed-bundles` prefixes.

**Subscription scope is now 2-pillar** (was 3-pillar): (1) **Themed bundles** [FUTURE — aspirational, awaiting rebuild from scratch], (2) **Workspace + catalog-management tooling** [load-bearing operational pillar]. See §7.

**Doctrine impact:** §17.9 (Pillar 1 lesson-plan production discipline) marked removed; §17.4.1 dual-slug convention marked removed; §8.1 schema models stripped; scattered references throughout §1, §3.4, §4.3, §6, §9, §15, §16, §17.4, §19 amended. The §A.13.x doctrine sub-sections that empirically surfaced through Arc 14-19 teaching-package work retain their general-purpose discipline content (substrate verification, canonical-artifact grounding, content authoring) — only the teaching-package-specific anchors are out-of-date; the disciplines themselves remain applicable to other domains.

**For future sessions:** if a task touches lesson plans, teaching packages, themed bundles, or flashcards, **STOP** — surface to operator that the domain was removed and ask whether a fresh rebuild is in scope.

---

## 1. What we are building

A subscription catalog platform for **multilingual early-childhood educators** (international schools, dual-language/immersion programs, bilingual European schools — children ages 3-7). Promise: quality interactive worksheets and printable resources for K-3 multilingual classrooms, in 11 languages with consistent quality.

**Primary UX is the topic destination page.** When a teacher arrives at a topic ("addition for kindergarten in Spanish"), the site shows a curated page bundling recommended interactive decks plus companion printable PDFs. A flat faceted listing is the fallback. This is the deliberate divergence from education.com's results-list pattern. (Lesson-plan card on topic pages was removed 2026-05-17 per the teaching-packages-domain nuke; see §7.)

**Variety-signal complements topic-page-as-destination; it does not replace it.** Below the recommended-decks grid, algorithmic variety strips (§16.2) surface decks from neighboring axes and other locales. Shipped at `55ac5687` (Catalog Variety Arc 1).

**Every public page embeds a working sample deck** the visitor can play immediately. Conversion mechanism: the product proves itself before the visitor encounters signup.

The 29 catalog-shipping apps are operator-internal production tooling — teachers never see them (canonical list §14.10). The remaining 4 of 33 (`coloring`, `writing`, `draw-and-color`, `drawing-lines`) are PDF-only.

**Revenue:** Single tier annual subscription at $69/year for individual teachers, with a school-license tier deferred to v1.5. Free tier is generous; subscription unlocks two pillars (post 2026-05-17 lesson-plans-domain nuke per `docs/SUBSCRIPTION-SCOPE.md`): (1) themed bundles [FUTURE — aspirational, awaiting rebuild], (2) workspace/catalog-management tooling [load-bearing operational pillar]. Conversion is value-driven, not scarcity-driven. See §7.

**The previous KDP/Etsy seller positioning is fully discontinued.** Public surfaces deleted; technical foundation (Next.js, Postgres, Lemon Squeezy, apps, image library, vocabulary) preserved. See §11 + §17.

**SEO-first emit-site framing:** every manifest field participating in a deck's URL slug or `<head>` (`theme`, `exercise_mode`, `language`, `age_range` via `educational_level`) is an SEO surface, not a data field. Operator-strategic adjudication on emit-site contracts prioritizes search-keyword alignment over technical UI labels. The §15.16 publish-cli reconciliation gate catches emit-defects before they collapse SEO across a wave (§A.13.4 DERIVED-vs-HARDCODED-NULL classification).

**SEO + embed-virality acquisition flywheel.** SEO → deck pages → visitors copy embed snippets → embedded decks spread to classroom blogs/school sites → backlinks compound search authority (structural, not promotional). Three-layer embed architecture (locked): (1) iframe-safe self-contained deck.html (§14.1); (2) per-deck "Embed this" affordance; (3) homepage embed-virality CTA above-fold — sequenced 1→2→3 to prevent credibility gaps. **Backlinks = the visible `<a href>` tags OUTSIDE the iframe** (wrapper + caption with brand+keyword anchors), not the iframe itself; **embed-attribution is visible-load-bearing, NOT technically-enforced** (design it so removal looks broken). **Homepage doctrine:** three-second budget (magnitude + variety + browse-path signaling, not persuasion); magnitude-via-structural-axes (29 × 100 × 11 = 14,487 combinations per §6, NOT deck count); **crawl-bait-density** (~140 above-fold internal links/locale × 11 ≈ 1,540) is load-bearing — future homepage work must raise or preserve it. **Foundation-doctrine reality-check:** periodically verify foundation doctrine vs ship-state; accelerate the mechanism or amend the doctrine, don't power-through. Full doctrine + commit anchors → docs/claude-md/misc-detail.md.

**Cross-references on the embed flywheel:** §14.1 self-contained deck.html (substrate); §14.3a `buildShareAffordance` + `buildEmbedAffordance` shared-helper precedent for fan-out across 29 apps; Homepage Alt A Arc 1 (`d039d8e2`) + Arc 2 (`a93ebb7c`) + Arc 3 (`a793d7c9`).

## 2. Why this matters — operator situation

Two years building 33 apps + 3,000-image library + 11-language vocabulary system with grammatically correct singular/plural/gender data. No comparable platform offers consistent K-3 quality across these 11 languages. Previous seller positioning produced no sustainable revenue. Strategic conclusion: full reset to multilingual K-3 educators monetizes the existing technical asset.

**Runway:** ~12 months. First meaningful subscription revenue targeted months 6-9. SEO-led organic growth + direct outreach to international school networks + content marketing.

## 3. Core principles

### 3.1 Existing codebase is production; treat it with care
Project extends the existing repo at `C:\Users\rkgen\lessoncraftstudio\`. Next.js frontend, Prisma DB, auth, Lemon Squeezy, 33 HTML apps, image library, vocabulary all stay. Before modifying existing files, check production impact. New work is **additive**: add files rather than modify; create new routes alongside old; introduce new tables, don't migrate destructively.

### 3.2 The 29 apps' generation logic is not to be rewritten
The apps' Fabric.js rendering code is the source of truth for what a worksheet looks like. Interactive output reuses this logic; never rewrites it. We add a second serialization target (interactive deck export) alongside the existing one (PDF). If extending an app requires touching core logic, ask first.

### 3.3 Catalog is the product; apps are private tooling
Teachers never see the apps. Apps gated behind operator authentication; produce decks flowing through the publish pipeline. No "create worksheet" buttons, no "customize" flows for teachers.

### 3.4 Launch with depth in priority languages, breadth across features
MV launch: full public-site rebuild, all 29 apps producing catalog-ready output, 400-600 seeded decks distributed per §19 launch sequence, teacher catalog with search/filter/topic pages, student play, local AI service producing enrichments (local AI retired 2026-09-05), sample decks on every public page, subscriber-only features per `docs/SUBSCRIPTION-SCOPE.md`.

**Excluded from launch:** student accounts, class management, progress tracking, parent portals, SSO, custom worksheet tools for teachers, AI-assisted *deck generation* (AI enriches; doesn't produce decks), assignment sequences.

**[REMOVED 2026-05-17] Pillar 1 production pattern.** Lesson-plans / teaching-packages / themed-bundles domain nuked per operator commission (commit `920aebbc`). The CC + copilot cooperation production loop and the Mac-Studio-strategic-fit framing tied to lesson-plan production are historical; [RETIRED 2026-09-05 — no local AI] Mac Studio remains targeted at deterministic-AI tasks (deck enrichment §4.5; OG images; alt-text + structured-data + meta enrichment) but no longer carries any pedagogical-voice content responsibility.

**Adjudicator-forward decision-locking.** When operator delegates strategic input ("you choose," "make the call"), the adjudicator (CC, copilot, or strategic Claude) locks per CLAUDE.md priority foundations and commits. Consultative-by-default wastes operator-attention when delegation is explicit. Operator override at any later moment is normal. Empirical: §17.8.5 default-mode-emits-null taxonomy lock at `109a91d4`.

**Lock-with-dependency-pause.** When operator strategic input locks a downstream choice but an upstream dependency hasn't shipped, lock the choice AND pause downstream implementation. Don't power through against an unsubstantiated upstream claim. Operationalized at Alt A Arc 1→2→3 sequencing.

### 3.5 Two-machine infrastructure (was three — the Mac Studio is RETIRED 2026-09-05, top amendment)
- **PC workstation** (Windows). Runs 29 apps + Claude Code; produces decks.
- **[RETIRED 2026-09-05 — never built; no local AI anywhere] Mac Studio M3 Ultra** (headless, on Tailscale). Local AI service via Ollama (model TBD; 70B-class quantized). Reads catalog DB; writes enrichment.json.
- **Hetzner dedicated server**. Hosts Next.js + Postgres + Lemon Squeezy + catalog API + publish pipeline.
- **Cloudflare CDN** (**Pro** plan since 2026-10-28; active 2026-04-30). Orange-cloud proxy on apex + www; SSL Full (strict). Nameservers `selah.ns.cloudflare.com` + `sevki.ns.cloudflare.com`.
  - **Bot policy (operator ruling 2026-11-26, replaces "AI crawlers: do not block"):**
    - **Blocked:** SEO-tool crawlers (Ahrefs, Semrush, Moz and similar) and AI-training crawlers (GPTBot, ClaudeBot, Meta, Bytespider, CCBot and similar), plus fake search-engine User-Agents.
    - **Allowed:** search engines (Google, Bing, Apple, DuckDuckGo, Yandex) and AI search/assistant fetchers.
    - Page requests without browser fetch headers get a Managed Challenge.
  - **Where the rules live:** in git, at `scripts/ops/cloudflare-rules.js` (`--plan`/`--apply`/`--check`/`--restore`; token in `~/.lcs-secrets/cloudflare-api-token.txt`). Change them there, never by hand in the dashboard.
  - **The origin answers 80/443 only from Cloudflare** (`server-scripts/cf-origin-firewall.sh`, weekly `--check` in housekeeping). Grey-clouding the DNS would take the site offline.
  - Record: memory `project_cloudflare_pro_setup.md`.

[RETIRED 2026-09-05] Tailscale connects all three privately. Mac Studio is **never** exposed to public internet; **never** synchronous in a teacher request. AI work is asynchronous batch (§15).

Stack: Next.js 14 App Router, Prisma + Postgres, NextAuth, Lemon Squeezy, next-intl, Tailwind, Fabric.js 5.3.1.

### 3.6 Clarity over cleverness
Long clear names. Explicit over implicit. No frameworks-within-frameworks. No abstractions that exist only to be flexible someday.

### 3.7 When uncertain, ask
The cost of a clarifying question is five minutes; the cost of building the wrong thing is a week.

## 4. The five architectural layers

### 4.1 Existing apps (foundation, mostly unchanged)
33 worksheet generators in `REFERENCE APPS/`. 29 ship interactive output + catalog-export pipeline (§14.10); 4 are PDF-only. **What changes:** a new export function per app emitting self-contained interactive HTML (§14). One "Export to catalog" action produces a ZIP (HTML + manifest + PDF + answer key + thumbnail). **What does not change:** generation algorithms, UIs, image selection, layout.

### 4.2 Deck storage + publishing (new)
New Prisma `Deck` model stores published decks. Data = merge of three layered manifests (§15): `generation.json` (app at gen time), `metadata.json` (publish step + operator review), `enrichment.json` (reserved — its local-AI producer is retired 2026-09-05; stays empty). Originals kept on disk as reproducible source of truth. Operator: generate in app → click Export to catalog → review auto-filled metadata → Publish → Hetzner validates + ingests + writes static assets (cached by Cloudflare). Decks immutable after publish; edits create new versions.

### 4.3 Teacher-facing catalog (new)
Routes under `/[locale]/catalog/`:
- Catalog landing with category tiles
- **Topic destination pages** at `/[locale]/topic/[slug]/` — primary surface (§16). Deck grid + companion printable PDFs (lesson-plan card removed 2026-05-17).
- Browse/search/filter page (faceted fallback)
- Individual deck page with embedded sample + share + QR + PDF download + embed code (free) + add-to-collection (subscribers per `docs/SUBSCRIPTION-SCOPE.md` Pillar 3)
- My Decks (favorites for free; collections/embeds/parent-notes for subscribers)
- Subscription management

URL slugs in the page's language, not English transliterations (§17.4). Server-rendered. Schema.org `LearningResource` (decks) + lesson-plan-collection markup (topics). hreflang for languages where content actually exists.

Browsing, deck access, search, PDF download, embed codes all public — no account required. Email signup offered after first use. Subscription gates only the three pillars per `docs/SUBSCRIPTION-SCOPE.md`.

**[AMENDMENT 2026-05-24] Live homepage promoted from v2 to v3.** As of commit `bc215a5c`, `frontend/app/[locale]/page.tsx` renders the 9-section homepage-v3 stack (HeroV3 → 5 pillars → TierTransition → EmbedShareV3 → SignupV3) across all 11 locales. `homepage-v2` components preserved on disk at `frontend/components/homepage-v2/*` for rollback safety (cleanup deferred). `/[locale]/preview/homepage-v3/` route kept in place with `robots: { index: false, follow: false }` as visual-diff safety net. Comprehensive `generateMetadata()` machinery preserved from v2 (canonical, hreflang × 11, OG, JSON-LD; reuses `homepage.meta` namespace for brand-level copy). v3 components live at `frontend/components/homepage-v3/*`; `.hv3` CSS scope class at `frontend/app/[locale]/preview/homepage-v3/homepage-v3.css` (imported via relative path from live page.tsx). Direction A typography (Baloo 2 + Nunito) at page level. Companion catalog hub at `/[locale]/worksheets/` chrome localized in all 11 languages via `worksheetsPage` namespace (commit `3dc57dfe`). 11-locale recreation discipline locked at §A.13.48; per-locale curriculum framework squiggle taxonomy locked at §A.13.49.

### 4.4 Student play experience (new)
Route `/play/[linkId]` where `linkId` is random 10-char alphanumeric. No auth. No student account. **No session tracking** — K-3 audience does not benefit from analytics dashboards (§7 cut).

Play page resolves linkId → serves the deck's self-contained HTML (§14). HTML embeds its own runtime; offline-capable. Interactions stay client-side.

Student experience is identical regardless of teacher's subscription tier. Free teachers' shared links work indefinitely. Subscriber lapses don't break links — a small "this teacher's subscription has lapsed — renew here" message appears.

Static HTML cached aggressively at Cloudflare edge. Hetzner involved only in link resolution. linkId entropy: 10 chars alphanumeric ≈ 3.6 quadrillion combinations. Embedded play (subscriber-config) optionally restricts via `Referer` against `allowedOrigins`.

deck.html carries the SEO surface in §17.8 (semantic HTML, alt attributes, structured data, canonical URL placeholder, hreflang insertion point, end-of-deck links). Modifications must preserve SEO contract; modifications to SEO contract must preserve cacheability (no per-request templating, no tier-dependent content).

### 4.5 [RETIRED 2026-09-05] Local AI enrichment service (was: new, runs on Mac Studio)
**Never built; retired by operator ruling (top amendment). Decks serve without enrichment permanently; topic pages use the faceted path. Historical text follows.** Long-running service. Pull-based: polls Hetzner for work; pushes results back. Hetzner never calls Mac Studio. Tasks: deck metadata embeddings (for semantic search + related-decks); Topic row embeddings (§16.1); longer pedagogical descriptions + learning objectives in 11 languages; topic lesson plans; discoverability tags; curriculum-framework alignment tags. **Never in synchronous teacher-request path.** If Mac Studio offline, decks served without enrichment; topic pages fall back to faceted listing.

## 5. Technology decisions — locked for v1
Next.js 14 App Router · TypeScript · Postgres via Prisma · NextAuth (email+password) · Lemon Squeezy · next-intl · Tailwind · Fabric.js 5.3.1 · Cloudflare free tier · Hetzner dedicated for app/DB · ~~headless Mac Studio M3 Ultra for AI · Ollama runtime · Tailscale~~ (retired 2026-09-05) · local filesystem on Hetzner · Sharp · WebP for image library + interactive backdrops (PDFs decode WebP, re-encode losslessly into Flate). No additions without explicit operator approval.

## 6. The 11 languages
English, German, French, Spanish, Portuguese, Italian, Dutch, Swedish, Danish, Norwegian, Finnish.

`REFERENCE TRANSLATIONS/image-vocabulary.js` is canonical — 1,246 entries with singular/plural/gender across 11 languages. Never modified directly without operator approval. Catalog-wide or cross-locale corrections to it follow the **§A.13.58** layered-gate + per-locale-gender-authority doctrine. All teacher-facing UI works in all 11 languages via next-intl. Catalog metadata (subjects, ages, tags, topic descriptions) needs 11-language translations. AI-generated long descriptions are produced per language, not auto-translated. (Lesson plans + parent notes removed 2026-05-17.)

**Full 11-locale substrate complete** at `a47ea021` (2026-05-04). TOPIC_LOCALES + topics-taxonomy.json slug+name maps for all 134 axis-keys + topicPage namespace + Footer empty-array placeholders per §16.6 honesty. Wave 2 + Wave 3 ship per-locale on demand. Combinatorial: 100 themes × 11 locales × 13 themed-emitting apps = 14,300 themed + 17 themeless × 11 = 187 themeless = **14,487 publish-eligible combinations**. Originating commits: `b3f0d1f3` (it) + `9ea577fe` (fr) + `589fd554` (pt) + `a47ea021` (sv+da+no+fi).

**`pt` = Brazilian Portuguese canonical** (`589fd554`). Single `pt` locale code; no pt-BR/pt-PT split. BR register (caminhão / ônibus / educação infantil / anos iniciais). Future European Portuguese extension is downstream.

**`no` = bokmål canonical** (`a47ea021`). Single `no` locale code; no nb/nn split. Bokmål register (barnehage / 1. trinn).

## 7. Pricing and access model

**Free for everyone. No tiers; no paid subscription; no daily cap; no sign-up requirement to use any worksheet resource.** Revenue model TBD (operator-strategic; separate adjudication).

Every resource — interactive worksheets, printable PDFs, answer keys, worksheet-generator app downloads — is anonymous-accessible. Plain `<a href>` navigation; no JS gate; no proxy. The operator's stated rationale (2026-05-17): friction-free access maximizes acquisition traffic.

**Anonymous-accessible (everything load-bearing):**
- Play every interactive worksheet (catalog deck pages, embedded samples, direct-link plays)
- Download every PDF + answer key
- Use every worksheet-generator app, including downloading their interactive-HTML output
- Browse / search / filter / topic pages / variety strips / homepage breadth grid
- All catalog actions (deck-card clicks, deck Play, PDF links) — direct browser navigation

**Sign-in-bound (account features, NOT "resources"):**
- Workspace landing (`/[locale]/workspace`)
- Collections (create / view / manage / share)
- Per-user state (favorites, share-history, etc.)

These pages check `!!user` and prompt sign-in if absent — they're personal-organization features, not platform resources per the operator-defined distinction. Sign-in is voluntary; the catalog stays fully open.

**Voluntary sign-up affordances (no coercion):**
- Hero CTA "Join for free →" on homepage → `/[locale]/auth/signup`
- SubscriptionSection CTA "Join for free →" (signed-out) / "Go to workspace" (signed-in) at the bottom of the homepage
- These exist as inviting affordances; nothing forces them; no friction on the catalog side.

**Future revenue model — operator-internal, NOT to be surfaced on the website.** Operator plans to add educational games behind a subscription gate in a future commission. Until that commission ships and explicitly authorizes user-facing copy, **no marketing surface mentions any future subscription tier**. Sign-up flow + Lemon Squeezy scaffolding + Subscription Prisma model + isLcsSubscriptionActive helper all stay in place dormant for that future.

**Historical (do-not-revive without operator authorization):**
- Subscription model with $69/year tier (retired 2026-05-17 — LS variant stuck Pending for 17+ days; operator pivot)
- 2/day quota gate (built then removed 2026-05-17 — operator preferred unlimited free access)
- Sign-in-required-for-resources gate (built then removed 2026-05-17 — operator preferred anonymous traffic)

## 8. Technical standards

### 8.1 Database schema additions

All new tables via Prisma migrations. Don't modify existing migrations. Don't rename existing tables. Don't remove existing columns. Changes to existing tables need operator approval.

**Schema is code; the SoT is `frontend/prisma/schema.prisma` (`model Deck` at ~:1137).** The catalog tables — `Deck`, `DeckEnrichment`, `PlayLink`, `Collection`, `CollectionDeck`, `DeckFavorite`, `EmbedConfig`, `Subscription` — live there; do NOT re-author them here.

Load-bearing `Deck` invariants referenced throughout this doc: SEO-bearing columns `slug` / `titleHash` / `descriptionHash`, each with a compound `@@unique([language, <col>])` (§17.8.5 + §17.8.17 invariants 1-2); `contentFamilyId` (null in v1; v2 hreflang siblings per §17.8.7); `topicSlugs` are soft-FK strings into the §16.5 axis-key set (the Topic table was removed 2026-05-17 — top AMENDMENT; deck-grid rendering does NOT depend on it); `ageRange` ∈ {3-5,5-7,6-8,7-9,8-10} drives §17.8.6 educational-level (when it lands as an enum: `AgeRange { AGE_3_5 AGE_5_7 AGE_6_8 AGE_7_9 AGE_8_10 }` so the DB enforces §17.8.6). `Subscription` extends existing tracking (grace-period end = lapsed_at + 60 days; `schoolLicenseId` in v1.5). The dropped teaching-packages models (Topic, LessonPlan, ParentNote, Bundle, BundleDeck, BundleLessonPlan, TeachingPackage, BundleTeachingPackage) are gone per commit `920aebbc`; revival needs a fresh schema commission.

**Deck asset-URL columns are slug-derived for ALL live reads (SEO-recovery 2026-06-25).** The stored `pdf_url` / `answer_key_url` / `thumbnail_url` (also `html_url` / `manifest_url`) columns can **lag a re-slug** and MUST NOT be read for live rendering. Every browse surface (deck cards, variety strips, homepage tiles, collections, sitemap shards) derives the URL from `Deck.slug` via `canonicalDeckAssets` / `deckAssets` in `frontend/lib/seo/landing-content.ts` (the on-disk tree is always coherent with the slug). Root cause of the original drift: re-slug scripts (`migrate-native-mode-slugs.js`, `salvage-*-chartcount.js`, `rename-pdf-files.js`) update `Deck.slug`/files but NOT the URL columns. **Forward rule: after ANY re-slug op, run `scripts/publish-cli/fix-deck-url-columns.js --locales=<loc> --apply`** (host-preserving, verify-before-point, idempotent). The publish FORWARD path (`publish.js` → `db.insertDeck`) already writes canonical columns. Gates: `check-deck-url-drift.js` (fast DB-only, runs WARN-only in `deploy.sh`) + `audit-slug-fs-db-consistency.js` (deep FS+manifest, HARD=0).

### 8.2 File organization

```
frontend/
├── app/
│   ├── [locale]/
│   │   ├── catalog/                        # NEW — teacher-facing catalog
│   │   │   ├── page.tsx                    # catalog landing
│   │   │   ├── topic/[slug]/page.tsx       # topic destination pages
│   │   │   ├── browse/page.tsx             # search/filter/paginate
│   │   │   ├── deck/[slug]/page.tsx
│   │   │   └── my-decks/page.tsx
│   ├── api/{decks,topics,play}/            # NEW  (ai-ingest RETIRED 2026-09-05 — never built)
│   └── play/[linkId]/page.tsx              # NEW
├── components/{catalog,topic-page,play}/   # NEW
└── lib/{deck-publishing,play-access}/      # NEW  (ai-enrichment-client RETIRED 2026-09-05 — never built)
apps/                                       # existing 33 apps; gain Export to catalog
mac-studio-service/                         # RETIRED 2026-09-05 — never built; no local AI (top amendment)
publish-cli/                                # NEW; runs on PC
games/                                      # §24 — the 200 K-3 Phaser games: _lib/ _tools/ _test/ design/ <slug>/index.html; _qa/ + *.png gitignored
```

### 8.3 Self-contained interactive deck format
Each deck = single self-contained HTML produced by originating app. Two runtime families today (Family A: letter fill-in; Family B: puzzle drag) — see §14.2. New exercise types fit an existing family or get a new family runtime. Hetzner does access checks + serves static HTML (via Cloudflare) or expired-access state. Never renders decks.

### 8.4 Caching and CDN
Static deck HTML + PDFs + thumbnails written to Hetzner's public asset folder at publish time. Cloudflare caches at edge on first request per region. File path includes version hash. Aggressive cache headers (immutable per version). Play access page: short-cache 5 min (subscription-status check per request). Topic destination pages: moderate cache (~10 min). Student interactions never touch server.

### 8.5 SEO considerations
Every catalog page server-rendered. Every deck + topic page has unique title, meta description, OG tags, Schema.org `LearningResource` (decks) or collection markup (topics), hreflang alternates, canonical URL, XML sitemap entry. Sitemap auto-generates from published decks + topic pages; submitted to Google, Bing, Pinterest.

## 9. What "done" looks like for launch

Launch "done" = **(Engineering)** 29 apps producing catalog ZIPs; browse/search/filter/deck pages; topic pages (deck grid + PDFs); student play across 29 types mobile+desktop tier-identical; free links/QR/email-signup; $69 checkout; 60-day grace; Cloudflare active (Tailscale + Mac-Studio retired 2026-09-05). **(SEO)** all SSR, native slugs, hreflang, schema, sitemap, mobile-first @375px, LCP<2.5s, Search-Console verified. **(Content)** 400-600 decks, 30-50 topic pages, 8-12 guides. **(Public site)** multilingual K-3 home + pricing + about/FAQ/support + footer/nav. **(Acquisition)** Pinterest, LinkedIn target list, email waitlist, one conference. v1 does NOT target organic-traffic-at-scale / revenue-at-scale / K-12 breadth / institutional revenue (those come later). Full per-area checklist → docs/claude-md/misc-detail.md.

## 10. How Claude Code sessions operate

### 10.1 Before starting
- Read task prompt carefully
- Check conflicts with CLAUDE.md — flag rather than proceed
- Look at relevant existing code before writing new
- Understand what existing files do before modifying

### 10.2 During
- TypeScript, not JavaScript
- Follow existing style
- Add new files rather than modify whenever possible
- If you must modify, smallest change that works
- Run existing test suite where it exists
- New DB tables = new Prisma migration; never edit existing
- [RETIRED 2026-09-05 — there is no local AI service] Treat local AI service (§4.5, §15) as separate subsystem. Never call Mac Studio synchronously from a request handler

### 10.3 Never do without explicit operator approval
- Rename/delete any existing file
- Modify any of 33 app HTML files' generation or customization logic
- Modify `REFERENCE TRANSLATIONS/image-vocabulary.js` directly
- Modify `/api/images` endpoint behavior
- Change existing DB tables or migrations
- Add new dependencies to `package.json`
- Change Next.js or Prisma major versions
- Remove/alter existing auth flows
- Remove/alter existing Lemon Squeezy integration
- Commit credentials/API keys/.env contents
- Plan, build, offer, or depend on ANY local / self-hosted AI for the website or the games (operator ruling 2026-09-05, top amendment)
- [RETIRED 2026-09-05] Expose Mac Studio tailnet hostname in any public code path
- [RETIRED 2026-09-05] Make AI service synchronous for any teacher-facing request

### 10.4 Always do
- Ask if a task is ambiguous
- Flag if task requires a 10.3 action
- Small commits with clear messages
- Test in existing dev environment before saying done
- Document new components/modules with brief JSDoc/TS comments
- **SEO is implied on every publish.** When the operator says publish/add new decks, interactive worksheets, activities, or tools, the FULL SEO treatment per **§21** is automatic and non-negotiable — NEVER ask whether to make it indexable, write alt-text, emit JSON-LD/hreflang, or author per-locale metadescriptions. Run the §21 per-type standard without being asked.

**Commit hygiene.** In-session-commit rule applies to git-tracked files. `MEMORY.md` index + `memory/` directory at `C:\Users\rkgen\.claude\projects\C--Users-rkgen-lessoncraftstudio\memory\`, `CONVERSATION-HANDOFF.md`, `CLAUDE-MD-UPDATES.md` are out-of-tree handoff artifacts; persist at filesystem level without commits; don't `git add` them.

**Read-from-SoT precedence over re-authoring at component-substrate work.** When a component needs localized labels/axis-keys/taxonomy data that already lives at a single SoT (e.g., `topics-taxonomy.json axes.<axis>.<key>.{name,slug}.<locale>` per §16.5; `EXERCISE_MODE_APP_CLASSIFICATION` per §A.13.4; `image_themes.displayNames` per §A.7), the component reads directly. Mirroring is a duplicate-state failure mode — mirror + SoT drift over time. Direct SoT consumption eliminates the drift surface. Arc 1 substrate (`d039d8e2`) shipped 4 components consuming axis-key labels directly from `topics-taxonomy.json` (~870 labels at SoT, not re-authored in `messages/*.json`).

### 10.5 Flag to operator
Anything seeming to conflict with production behavior; any place CLAUDE.md is ambiguous; any task as specified that would break working features; any irreversible-feeling action; any performance concern affecting production traffic; any Mac-Studio-reachability dependency that would create an outage (retired 2026-09-05 — there is no Mac Studio; flag any local-AI dependency instead).

## 11. Scope discipline — out of v1

Deferred (don't build without explicit direction): **any local / self-hosted AI for the website or the games (operator ruling 2026-09-05 — not deferred, RETIRED)**; unified worksheet creation studio for teachers (cut: teachers buy finished content); AI-powered deck generation; RTILA/n8n; RAG knowledge base; LoRA fine-tuning; synchronous AI in teacher-facing path; student accounts; class management; parent portals; school-district SSO/SAML; real-time collaboration; native mobile apps; offline play; KDP/Etsy seller features.

**Now in scope** (additions from prior versions — ⚠ the Mac-Studio clause is RETIRED 2026-09-05, top amendment; the rest stands): headless Mac Studio running asynchronous deterministic-AI enrichment — Topic embeddings (§16.1), deck-level enrichment + AI-suggested tags + descriptions (§4.5), OG images, alt-text + structured-data + meta enrichment — **NOT** lesson-plan production (cooperation-pattern per §3.4, Q2 final resolution post-`e912b805`). Sample decks on every public page. SEO-from-the-start (§17). Language launch sequence treating depth in priority languages over breadth (§19). From-scratch rebuild of public site for multilingual K-3 audience.

**Removed from scope:** student session analytics (K-3 teachers observe directly all day); assignment-style multi-deck sequences (not justifying engineering weight for K-3); broad "teacher catalog" framing (replaced with multilingual K-3).

**Queued + future-arc backlog** (catalog-share-revival; topic-page full-shape brief; Group-C brief; §19 longer-arc items; plus filed future-arc candidates — manifest-disambiguator field, ALL_LOCALES DRY-extraction at 4th-consumer, arc-splitting heuristic, treasure-hunt decoupling, `shared.msg.offtheme.dropped` promotion, backup-path divergence) → docs/claude-md/misc-detail.md + [[project-deferred-items-queue]].

## 12. When this document is wrong

CLAUDE.md will be wrong about some things. The operator's thinking will evolve. When you find something contradicting current reality: don't quietly ignore; don't assume new situation overrides; flag the contradiction explicitly; ask for updated guidance. This document is the stable reference; operator updates it, not you.

## 13. One-sentence summary

> Build a multilingual K-3 educator platform on the existing LessonCraftStudio technical foundation: rebuild the public site from scratch around teachers in international, bilingual, and immersion early-childhood programs; produce a catalog of interactive worksheets and printable PDFs in 11 languages with consistent quality; every public page embeds a working sample deck; gate workspace/catalog-management tooling (and future themed-bundles rebuild) behind $69/year subscription per `docs/SUBSCRIPTION-SCOPE.md`; **post 2026-05-17 lesson-plans-domain nuke (commit `920aebbc`), subscription is 2-pillar (themed bundles [FUTURE/aspirational] + workspace tooling [load-bearing])**; bake SEO into every structural decision; ship within 12 months without destabilizing the existing Hetzner server, Lemon Squeezy integration, image library, or apps.

If your task is outside this scope, stop and ask.

---

## 14. Interactive-HTML export

All 29 apps (§14.10) now ship the self-contained interactive HTML, LCSAttribution footer, and catalog-export ZIP. Detailed history of which app shipped which bundle version is in §14.8.

### 14.1 Architecture
Each deck = single self-contained `.html`:
1. **Snapshot + overlay.** Operator's Fabric canvas captured as JPEG (`toDataURL({format:'jpeg', quality:0.85, multiplier:2})`). JPEG is the backdrop in the HTML. (WebP standardization §5 applies to source image library; in-HTML backdrop stays JPEG.)
2. **Overlay layer.** Per-slot world coords (`calcTransformMatrix`); HTML overlay positioned in % against page size so layout scales with viewport.
3. **No Fabric.js on student side.** Pure HTML+CSS+vanilla JS + single Google Fonts link for Fredoka. ~200-400 KB.
4. **Attribution baked onto canvas.** Shared `LCSAttribution.addToCanvas(canvas, opts)` places small "Made with LessonCraftStudio.com" text at bottom-center; an invisible clickable `<a class="lcs-attrib-link">` overlays the baked text.

The "Download → Interactive Worksheet (HTML)" button is the current direct-emit surface; the "Export to catalog" ZIP (§15) wraps this output along with manifest + PDFs.

### 14.2 Six runtime families
Pick the closest reference app when porting:
- **Family A — Letter fill-in / 2D-grid / Choice** (v4–v14, v16–v18, v27.0, v31.0.2): slot-per-answer with batch-check Green/Red + Stars-on-100%-first-pass. References: `word-guess.html` (clean single-kind), `more-less.html` (choice-button), `odd-one-out.html` (deferred-Check choice-tap), `crossword.html` (2D-grid type-and-check; per-cell world rects captured at DOWNLOAD time, NOT generate time — operator can move/scale/rotate gridGroup between Generate and Download; input filter must be Unicode-aware `/[^\p{L}]/gu` for all 11 languages).
- **Family B — Puzzle drag** (v15, v29.2, v32.0): drag-across-grid with direction snap + endpoint validation. References: `wordsearch.html`, `picture-path.html` (orthogonal-only + per-cell walls), `treasure-hunt.html` (locked-to-start; no walls; revisit-allowed runtime variant). Toggling `mazeWalls`/`endCell`/start-lock through bundle flags makes picture-path's runtime reusable.
- **Family C — Grid-tap / tap-to-mark + count-in-blank** (v19, v30.0): cell-based tap-mark per task type + inputs overlaying baked legend blanks. References: `find-and-count.html`, `find-objects.html` (dual-mode I-Spy + Odd One Out via `mode` switch).
- **Family D — Bar-chart cell tap** (v20): column-snap cell fill; per-column grading. Reference: `chart-count.html`.
- **Family E — Tap-to-connect line drawing** (v21, v23): tap left + tap right draws SVG line; 1-to-1 replacement; tap-line-to-undo. References: `matching.html` (horizontal columns), `shadow-match.html` (top/bottom rows).
- **Family F — Drag-and-drop, deferred Check-Answers feedback** (v22.3, v24.3, v25.1, v26.1, v28.0): pointerdown on palette tile spawns ghost; drag to empty cell. Two-phase: "fill" (free movement, no feedback) → Check enables when all non-clue cells filled → "reviewed" (green/red glow, all locked; celebration on all-correct). Pointer Events for mouse + touch parity. References: `grid-match.html`, `bingo.html` (caller bar; announce-only, doesn't affect right/wrong), `picture-sort.html` (strict scoring + Custom Words mode), `missing-pieces.html` (shape-masked placed pieces + amplified wrong-piece cue), `sudoku.html` (4×4 picture-sudoku with image-index matching).

**Family G** was prototyped in bingo v24.0–v24.1 (drag-with-caller) but retired in v24.2 — pre-drag location hints defeated the literacy task.

### 14.3 Shared attribution module
`frontend/public/worksheet-generators/js/attribution-manager.js` (served by nginx from `/var/www/lcs-media/worksheet-generators/js/`; not in git due to symlink conflict). Exposes:
- `window.LCSAttribution.addToCanvas(canvas, opts)` — places Fabric.Text at `width/2, height-22` tagged `{isAttribution: true}`. Opts override fontSize/fontFamily/fill/bottomMargin.
- `window.LCSAttribution.getRectFromCanvas(canvas)` — returns baked text's world `{x, y, w, h}`.
- `window.LCSAttribution.TEXT` (`"Made with LessonCraftStudio.com"`), `.URL`.

**Per-app port: 7 edits.** (1) Head script tag after `access-guard.js`. (2) `LCSAttribution.addToCanvas(worksheetCanvas, {currentCanvasConfig})` before worksheet `renderAll()`. (3) Same for `answerKeyCanvas`. (4) Bundle return adds `attribution: {text, url, rect}` via `LCSAttribution.getRectFromCanvas(canvas)`. (5) Replace legacy `.lcs-attrib` CSS with three `.lcs-attrib-link` rules (invisible clickable overlay; `pointer-events:auto`). (6) Update `@media print` selector. (7) Render function overlays `<a class="lcs-attrib-link">` at attribution rect (same %-position math as slots).

**Attribution is tier-neutral and SEO-neutral.** Footer text and position independent of §17.8 SEO surface.

### 14.3a Shared catalog-export helpers (`window.LCSCatalogExport`)
`REFERENCE TRANSLATIONS/catalog-export.js` (synced via `scripts\master-sync.bat`; served at `/var/www/lcs-media/worksheet-generators/js/catalog-export.js?v=9`), loaded by all 29 apps. Public API: **`buildSeoHead(manifest, opts)`** (§17.8.1 `<head>` with `__CANONICAL_URL__`/`__EDUCATIONAL_LEVEL__` placeholders); **`buildEndDeckLinks(opts)`** (§17.8.2 end-of-deck topic links; `{includePlaceholders:true}` from publish-cli path); **`buildSrRows`/`buildSrPuzzleSummary`** (sr-only blocks — JSDoc is canonical for sr* key naming + the single-vs-≥2-consumer rule); **`buildShareAffordance({canonicalURL?, locale, title})`** (§17.8.15 in-deck share; bare-`translations` lookup per §17.8.14); **`vocabKeyFromImage(img)`** (3 image-source forms — theme path / server-upload / data-URL — → vocab-canonical key OR null); **`HREFLANG_MARKER`** (MUST be last in `<head>` §17.8.1); **`export(opts)`** (Export-to-catalog ZIP). Companion `translations-shared.js` merges into `window.translations` (per-app collision warnings). Bundle-shape contract extensions (sudoku `uniqueImageKeys` / cryptogram `cipherMap` / picture-path endpoints), the number-word lookup convention, and the 4th-consumer pre-emptive-refactor threshold → **docs/claude-md/catalog-pipeline.md#143a**.

### 14.3b Shared grammar engine (`window.LCSGrammar`) — the never-ungrammatical sentence layer
`REFERENCE TRANSLATIONS/lcs-grammar.js` (synced via master-sync; served at `js/lcs-grammar.js?v=1`; Node UMD for tests). Consumers: **find-and-count** (instructions + `targets[].localizedPlural`/`ariaHowMany`) + **prepositions** (`prepSentence` → `{prefix, expected, suffix}` drives worksheet ≡ answer key ≡ deck grading + `prepDistractorLabels` frame-valid options), both 2026-08-18 (`256571ac`, bundleVersions 19.4.0/12.4.0; 11 native-panel-audited). Design rules: **indefinite-article frames** eliminate contraction/definite-suffix morphology across de/nl/sv/da/no/fr/es/pt/it (stored vocab forms drop in unchanged; exceptions = de dative weak nouns via the curated 41-entry n-Deklination table + de pre-nominal adjective phrases, both refuse-guarded); fi = postposition+genitive via the in-file 1,166-entry `FI_GENITIVES` table; it uovo-class rule; **unresolvable input REFUSES** (per-locale static grammatical fallback / substitute-default-shape) — naive suffix pluralizers are unreachable in non-en paths. Gotchas: vocab non-noun tell = `entry.de` gender missing; fi `pt:true` doubles as the cross-locale plurale-tantum proxy; the two apps' `STRINGS_ALL` blobs are hand-edit-only (`inline-all-locales-strings.js` SKIPS already-baked apps). Tests: `node scripts/lcs-grammar.test.js` (517 asserts, poison-tested). Extending to more apps (more-less/chart-count share the vocab-insertion class; `translations-shared.js` `runtimeScore` fr/it/pt agreement) = separate commissions.
### 14.4 Recipe to port a new app
**Step A** decide family (fixed answer positions → Family A; spatial selection/drawing → Family B; see §14.2). **Step B** additive metadata patches (`problemsData`, tag interactive elements, carry operator choices needed for validation). **Step C** download button + wiring (4 edits). **Step D** copy the closest reference block + adapt (bump `bundleVersion`, rewrite `extractDeckBundle`, extend render/check/reset, 7 attribution edits per §14.3). **Step E** validate/sync/commit/deploy (§14.5-§14.6). Full step detail → docs/claude-md/site-topic-export-detail.md#144.

### 14.5 Local dev loop
A pre-existing Next.js route conflict blocks `npm run dev` until `frontend/app/sitemap.xml/route.ts` is renamed `route.ts.DISABLED-FOR-DEV`. **Rename it back before any push to production** or live sitemap breaks. Known wart; deferred.

After edits to `REFERENCE APPS/<app>.html`: `scripts\master-sync.bat` → hard-refresh `localhost:3000/worksheet-generators/<app>.html` → Generate → Download Interactive Worksheet → open downloaded file.

### 14.6 Deployment — TWO-STEP rule
Worksheet-generator HTML updates require BOTH steps (served copy is `chattr +i` immutable):
1. **Push + build:** `plink ... "bash /opt/lessoncraftstudio/deploy.sh"` — runs `git pull`, builds, smoke tests. Updates `/opt/lessoncraftstudio/REFERENCE APPS/<app>.html` but NOT served copy.
2. **Sync served copy:** `plink ... "cp '/opt/lessoncraftstudio/REFERENCE APPS/<app>.html' /tmp/<app>.html && /var/www/lcs-media/scripts/update-worksheet.sh /tmp/<app>.html <app>.html"`
3. **Verify:** `curl -s https://www.lessoncraftstudio.com/worksheet-generators/<app>.html | grep -c 'Interactive-HTML export v<N>'` must be ≥ 1.

### 14.7 Known gotchas (read before debugging)
Full list (Fabric geometry, bundle/runtime authoring, operator/interactive filter mismatch, UX rules) → **docs/claude-md/catalog-pipeline.md#147**. Headlines: use `calcTransformMatrix()` + `fabric.util.transformPoint` for world coords (NOT `getBoundingRect` which is group-local in Fabric 5.x), and don't double-scale (use intrinsic `img.width`/`img.height`); the operator may transform the rowGroup after generation — `calcTransformMatrix` honors it; escape `<\/script>` inside inline string scripts; store the runtime as array-of-strings joined at render (avoids template-literal escaping); `expectedAnswer` MUST branch on mode (find-addend/find-subtrahend/missing-operand); interactive export MUST apply the operator's display filter (wordsearch-class); don't duplicate what the baked JPEG already shows; coerce student input to the operator's `letterCase` and compare case-insensitively.
### 14.8 Bundle versions shipped
Bundle version bumps on every port so the runtime can key on shape if needed. The full v4-v32 table (app → family → notable) → **docs/claude-md/catalog-pipeline.md#148**; per-app details in MEMORY.md. All 29 apps (§14.10) ship interactive HTML + LCSAttribution + the catalog-export ZIP across runtime Families A-F (§14.2). Family G (bingo v24.0-24.1 drag-with-caller) was prototyped then retired.
### 14.9 Porting completion (historical)
Porting of the 14 apps not in v4–v18 (bingo, chart-count, crossword, find-and-count, find-objects, grid-match, matching, missing-pieces, odd-one-out, picture-path, picture-sort, shadow-match, sudoku, treasure-hunt) completed in 2026. All carry interactive HTML + LCSAttribution + catalog-export ZIP. Four apps remain out of scope: `coloring`, `writing`, `draw-and-color`, `drawing-lines` (PDF-only).

### 14.10 The canonical 29 apps (authoritative)

`addition`, `alphabet-train`, `big-small`, `bingo`, `chart-count`, `code-addition`, `crossword`, `cryptogram`, `find-and-count`, `find-objects`, `grid-match`, `matching`, `math-puzzle`, `math-worksheet`, `missing-pieces`, `more-less`, `odd-one-out`, `pattern-train`, `pattern-worksheet`, `picture-path`, `picture-sort`, `prepositions`, `shadow-match`, `subtraction`, `sudoku`, `treasure-hunt`, `word-guess`, `word-scramble`, `wordsearch`

All 29 ship: interactive HTML (§14), shared LCSAttribution (§14.3), catalog-export ZIP (§15), deck.html SEO placeholders (§17.8).

**Out of scope, NOT in 29:** `coloring`, `writing`, `draw-and-color`, `drawing-lines`.

**Maintenance:** when this list changes, update §14.10 first; all other references defer to this list.

**Canonical-name-vs-emission contract.** Each app's `generator.app` field in `manifest.json` MUST match the §14.10 canonical name verbatim (e.g., `sudoku`, NOT `picture-sudoku`). Verified across all 29 at Brief B Phase 2 `59a0cde9`.

**Printable worksheet-gen family keys (2026-06, NOT apps).** The headless generator at `scripts/worksheet-gen/` publishes printable-only decks under 22 collapsed exercise-type family keys (counting-pictures, counting-frames, tally-counting, number-charts, comparing-numbers, comparing-groups, comparing-sizes, number-lines, base-ten, telling-time, fractions, graphing-data, arrays-multiplication, geometry, measurement, visual-logic, visual-discrimination, visual-matching, patterns, position-words, sorting-categories, picture-arithmetic). These are taxonomy-registered `axes.exercise-type` keys + `apps.*` default entries (`generator.app` = family key; worksheet type id rides as `variant_id`; `manifest.printable_only: true`, schema 1.1, no answer key) — they are NOT interactive apps and never join the §14.10 list. en-only taxonomy entries until the non-EN follow-up commission (picture-trail precedent). **[COUNT UPDATE 2026-09-02]** the "22" above is the June seed; the family-key set has since grown through the nt20 (2026-09-01) and nt20-B (2026-09-02: `word-tracing`, `dot-to-dot`, `grid-copy`, `singular-plural`, `articles`, `read-and-color`, `number-of-the-day`, `write-the-word`, `alphabetical-order`, `number-walls`, `doubles-halves`, `sentence-building`, `capitals-punctuation`, `word-classes`, `calendar`, `picture-writing`, `grid-coordinates`) batches — `topics-taxonomy.json` now carries 144 `axes.exercise-type` keys (29 apps + 115 printable families — nt20-C added 20 on 2026-09-20, nt10-D 10 on 2026-09-23, nt10-E 10 more the same day, §27, nt5-F added 5 on 2026-09-25, §28, nt2-G added the 2 flagship families find-the-differences + how-to-draw on 2026-10-09, §29, b8 added the flagship maze family `maze-puzzles` on 2026-10-12, §30, b9 the flagship tracing family `picture-tracing` on 2026-10-22, §31), all 11 locales authored per batch. Count from the taxonomy, never from this sentence (memory: `project_nt20b_worksheet_types.md`).

### 14.11 Runtime UI i18n: bake-at-source + force-set-in-init

Standalone deck.html displays runtime UI strings (title strip, Check/Try Again buttons, mute/share/embed, result modal). The **bake-at-source-time + force-set-in-init** pattern is canonical (locked 2026-05-10 across 29 apps × 11 locales).

**STRINGS_ALL bake.** Each app's `INTERACTIVE_RUNTIME_LINES` carries `var STRINGS_ALL = {en:{...},de:{...},...,fi:{...}};` literal. Runtime selects from `DECK_BUNDLE.contentLanguage`:
```js
var STRINGS_ALL = {en:{title:"Code Addition Practice",...},fr:{title:"Exercices d'addition codée",...},...};
var STRINGS = STRINGS_ALL[((DECK_BUNDLE && DECK_BUNDLE.contentLanguage) || "en").slice(0,2)] || STRINGS_ALL.en;
function T(k){return STRINGS[k]||STRINGS_ALL.en[k]||k}
```
Bake-at-source eliminates the dependency chain that broke under stale browser cache / translations-shared.js merge race / `js/translations.js` 404 (5 apps reference a non-existent file). Each deck.html gains ~3-6KB; acceptable for i18n robustness.

**Force-set every UI element in init().** init() MUST force-set every UI element's textContent from STRINGS — never trust HTML template literals or `DECK_BUNDLE.title || T("title")` short-circuits:
```js
titleEl.textContent=T("title");
if(typeof checkBtn!=="undefined"&&checkBtn){var _ck=STRINGS.checkAnswers||STRINGS.check;if(_ck)checkBtn.textContent=_ck;}
if(typeof resetBtn!=="undefined"&&resetBtn)resetBtn.textContent=T("tryAgain");
```
Earlier patterns baked button text from `escapeHtml(bundle.runtimeStrings.checkAnswers)` into the HTML template at gen time; if `bundle.runtimeStrings` was English (window.translations not loaded), template shipped English the runtime never overwrote. Force-set in init() runs AFTER STRINGS_ALL is in scope; always picks up correct locale. Canonical IDs: `#lcs-title`, `#lcs-check`, `#lcs-reset`. Vars: `titleEl`, `checkBtn`, `resetBtn` (wordsearch lacks `checkBtn`).

**Adding a new UI surface:**
1. Element with stable `id` (`lcs-<name>` convention)
2. STRINGS key in translations-shared.js (≥2-consumer rule §14.3a) OR per-app translations
3. init() force-set via `T("<key>")`
4. Re-run `scripts/inline-all-locales-strings.js`
5. Bump `translations-shared.js?v=N+1`
6. TWO-STEP §14.6 deploy

Originating: `30f21267` (29 apps STRINGS_ALL bake) + `691ac1c7` (29 apps force-set fix). Verified 2026-05-10. Cache-buster `translations-shared.js?v=9` live.

---

## 15. The catalog data pipeline

End-to-end: a worksheet generated in one of the 29 apps (§14.10) → catalog with full enrichment. Terse rules below; **full three-layer manifest JSON schemas, per-subcommand contracts, and empirical anchors live in `docs/claude-md/catalog-pipeline.md`.**

### 15.1 The three-layer manifest
Each deck's metadata splits across three never-overwriting JSONs (catalog DB holds the merged view; originals stay on disk): **`generation.json`** (app at gen time — deck_id, generator, language, exercise_type/mode, settings, theme, images/vocab, exercises-with-answers, assets, reserved `content_family_id`=null in v1); **`metadata.json`** (publish step + operator review — title/description per locale, subject, `topic_slugs`, age_range, tags, status, + the two SEO fields `educational_level` + `educational_level_localized` deterministically derived from `age_range` per §17.8.6); **`enrichment.json`** (reserved and EMPTY — its local-AI producer is RETIRED 2026-09-05; the designed shape was: Mac Studio AI — embedding, long_description ×11, learning_objectives ×11, ai_tags). Full schemas in companion.

### 15.2 The publish flow
`catalogExport(appConfig, generatedContent)` produces `generation.json` in-memory; the "Export to catalog" button produces one ZIP (`manifest.json` + deck.html + printable.pdf + answer-key.pdf + thumbnail.png). Operator runs `publish-cli` (watch-folder): validates manifest → auto-fills metadata via taxonomy → posts assets to Hetzner (behind Cloudflare) → generates native-language slug (`@@unique([language, slug])`; migration must land first) + substitutes deck.html SEO placeholders (§17.8) → inserts the `Deck` row. ~~Mac Studio polls within minutes.~~ (retired 2026-09-05 — nothing polls; the enrichment layer stays empty) **`bundle.canonicalURL` note:** v1 does NOT promote it to a bundle field; the in-deck share affordance (§17.8.15) uses a predicted-slug fallback until publish-cli substitutes the real `__CANONICAL_URL__` AND the catalog deck route exists.

### 15.3 [RETIRED 2026-09-05] Local AI service contract
**Never built; no local AI (top amendment). Historical text follows.** Pull-based worker (not a push target). Endpoints on Hetzner: `GET /api/ai-ingest/pending` (Tailscale-bound shared secret) + `POST /api/ai-ingest/complete` (keyed by deck_id). When Mac Studio is offline, decks accumulate in `pending` and serve without enrichment (rank lower; topic pages fall back to faceted).

### 15.4 Strict-arg parsing
`scripts/publish-cli/strict-args.js` — SCHEMAS per subcommand (`publish`/`publish-bulk`/`unpublish`); errors on unknown flags pre-side-effect (Levenshtein suggestions). `publish-bulk` requires `--confirm` for real (without it, dry-run regardless of `--dry-run`).

### 15.5 Edit-in-place contract
`--update-slug <slug>` updates a published deck via temp-staging + symlink-swap (`fs.symlinkSync` + `fs.renameSync` — kernel-atomic; NOT `ln -sfn`). Slug-stable on update; versioning is internal (`<slug>-v<N>/`). `--update-slug` is the SOLE update flag.

### 15.6 Slugify divergence
Two slug generators intentionally differ on non-ASCII: `catalog-export.js: slugify` (non-ASCII → hyphen; deck.html gen-time fallback) vs `scripts/publish-cli/slug.js` (§17.8.5 ASCII-fold; upload time). Intentional for v1 (English-only `bundle.title`).

### 15.7 Catalog deck route
`/[locale]/decks/<slug>/` served by **nginx** (config at `/etc/nginx/sites-enabled/lessoncraftstudio`, server-side, NOT in git), NOT Next.js. `<slug>` is a symlink → `<slug>-v<N>/`; atomic swap via `fs.symlinkSync`+`fs.renameSync`. Canonical URLs are www-form (§A.10). **Routing-contract for Next.js components: `<Link>` for Next.js routes (trailing-slash-tolerant); plain `<a href>` for nginx URLs (deck pages, PDFs) — `<Link>` strips the trailing slash and 404s nginx URLs.**

### 15.8 Cloudflare cache-invalidation
5-min short-TTL via nginx `Cache-Control: public, max-age=300`; Cloudflare honors origin; no purge-API. Fresh edits propagate within 5 min (load-bearing post-2026-04-30).

### 15.9 `_collisions.txt` archived-vs-published differentiation
INSERT-route collisions surface different recommendations: published-row → add to `--updates-manifest` OR rename source ZIP; archived-row → pick a different slug (UPDATE-via-manifest invalid for archived rows).

### 15.10 Block-on-archived UPDATE
`publish.js` rejects `--update-slug` when `existingRow.status !== 'published'` (the surviving `(language, slug)` unique constraint is the mechanism). **Cross-locale-OK** — the block is same-locale only; cross-locale INSERTs of an archived slug are clean (locale-conditional emission, e.g. en `picture-trail` vs de/es/nl `picture-path`).

### 15.11 Unpublish handler
Single-deck CLI (`unpublish <slug> --language <locale> --confirm`), FS-first DB-last: find published → `unpublishAssets` (remove symlink → immediate 404; rename `<slug>-vN/` to `.archived/.../<slug>-unpublished-<utc>/`) → flip DB status.

### 15.12 Archive folder structure
Two namespaces at `/var/www/lcs-media/decks/.archived/<locale>/`: `<slug>-pruned-<utc>/` (KEEP_VERSIONS=3 pruning) + `<slug>-unpublished-<utc>/` (unpublish). Cleanup-cron deferred (>1 GB OR 100+ decks).

### 15.13 Dry-run-vs-real parity
Per-deck staging set is byte-identical between dry-run and real (`bulk.js` invokes `dryRunBatch()` as its own pre-flight); `_summary.txt`/`_results.txt`/`_failures/` diverge by design. **Within-batch collision: surface an inspection report before `--confirm` (anti-pattern: auto-suffix); tiebreak = drop the LATER-generated ZIP (earlier-roll-wins).**

### 15.14 Asset placement / OG image / pruning
Layout `/var/www/lcs-media/decks/<locale>/<slug>-v<N>/{deck.html, printable.pdf, answer-key.pdf, thumbnail.png, og-image.png}` + symlink; ownership `lcs-media:lcs-media` 755/644; KEEP_VERSIONS=3 → `.archived/`. **OG image** = 1200×630 Sharp two-column composite (left thumbnail / right cream `#FEFAF3` + title + theme/level + wordmark) + embedded XMP packet; legacy centered layout at `og-image.js: deriveLegacy()`. See §17.8.19.

### 15.15 publish-bulk per-locale isolation
`publish-bulk` has NO `--language` flag; per-locale isolation is enforced at the folder-content layer (`bulk.js` reads non-recursive, filters `.zip`; dot-prefixed subdirs skipped). Operational pattern: archive prior batch's residue into a dot-subdir → SCP new ZIPs to top level → `--dry-run` then `--confirm`.

### 15.16 Manifest-content reconciliation gate
Two-dimension gate on every manifest before slug derivation (runs in `dryRunBatch()` pre-side-effect; halts surfaced in `_reconciliation.txt`): **Dimension 1 theme** (`reconcileManifestTheme` — manifest.theme vs `parseThemeFromImagePath`; CLEAN/MISSING_THEME/MISSING_PRIMARY/THEME_DISAGREE; themeless legitimate-null preserved) + **Dimension 2 exerciseMode** (`reconcileExerciseMode` vs `EXERCISE_MODE_APP_CLASSIFICATION`; the halt class is `MODE_NULL_FROM_HARDCODED_APP` — empty across all 29, gate stays as backstop). Structural backstop at the publish-cli boundary (complements Shape A §A.13.5). **Halt-surface calibration: on unexpected fire, first verify the predicate against ground-truth, not "gate malfunctioning."** 56 unit + 5 integration tests in `slug.test.js`/`reconciliation.integration.test.js`.

### 15.17 Salvage scripts pattern (`rewrite-manifest-<field>.js`)
Generation-side emit-defects across already-staged ZIPs → one-shot salvage scripts derive the correct value from in-bundle content + repack in-place with backup (`rewrite-manifest-theme.js`, `rewrite-manifest-exercise-mode.js`). Requirements: pre-pass classification before any FS write (halt-classes `unparseable`/`ambiguous` exit before Phase 2); backup-then-rewrite; post-apply re-run the §15.16 gate (expect N/N CLEAN); authoring-side root-cause fix (Shape A §A.13.5) queued separately. Preferred over regeneration when the in-bundle signal is recoverable.

### 15.18 Inbound-link surface counter + gate doctrine
`scripts/publish-cli/count-inbound-surfaces.js` (CJS port of the TS counter) implements the 8-surface counter consumed by `reconcileInboundLinkSurface`; predicate fires `INBOUND_LINK_COUNT_BELOW_TARGET` when count <3 (WARN pre-Phase-5, HALT post). **§15.18.1 bulk.js wire-in CLOSED** via default-fallback (`opts.findExistingByTitleHash || db.findExistingByTitleHash`, same for descriptionHash) — bulk-publish now enforces the same uniqueness invariants as single-publish. **§15.18.2 pre-vs-post-publish semantics:** for INSERT-path dry-run, `manifest.deck_id ≠ DB CUID` → count=0 → predicate fires; resolution deferred-empirical (commission only if halt rate >~5%). Cross-ref §A.13.7.
## 16. Topic destination pages

Primary teacher-facing surface; deliberate divergence from education.com flat results. Each page = curated bundle for a specific (axis × axis-value × locale) per §16.5 α-granular schema — one of three axes (exercise-type / theme / educational-level). URL: `/<locale>/topic/<native-language-slug>/` per §17.4.

**Status (Pass 7b 2026-05-01).** Single-axis topic pages — one per non-empty (axis × axis-key × Tier 1 locale) from `topics-taxonomy.json` — implemented at `/[locale]/topic/[slug]/` (`frontend/app/[locale]/topic/[slug]/page.tsx`). Each filters catalog by topic's axis-key + renders deck grid with no lesson plan card (§16.2 fallback shape). hreflang alternates list only locales where same axis-key has decks. Cross-product topic pages per §16.1 (subject × topic × age × language with `Topic` row + `LessonPlan` row + embedding-similarity) require catalog-side Prisma models from §8.1 plus lesson plan content authoring per `docs/SUBSCRIPTION-SCOPE.md` feature area 1.

### 16.1 Topic resolution
Teacher search query resolution before faceted fallback:
1. Exact slug match (`/en/topic/addition/`, `/de/topic/tiere/`, `/de/topic/kindergarten/`)
2. ~~Embedding similarity match against `Topic` rows (top hit above threshold)~~ [DEAD 2026-09-05 — no local AI, and the Topic table is gone; falls straight through to 3]
3. Fallback to faceted browse (`/<locale>/browse/?q=...`)

Server-side; teachers always see topic destination page OR faceted browse with query as search term.

### 16.2 Page composition
- **Header.** Title, breadcrumb (subject › age › topic), brief description, language/grade/subject pills.
- **~~Lesson plan card.~~** [REMOVED 2026-05-17] — topic pages no longer render a lesson-plan card; deck-only layout is canonical post lesson-plans-domain nuke.
- **Recommended interactive decks.** Grid of 4–8 cards ordered by embedding-similarity (operator-curated rankings deferred until cataloging-side ordering mechanism is rebuilt).
- **Companion printable PDFs.** Small list for paper-preferring teachers.
- **Show all link.** "47 decks total in this topic — show all" → faceted browse pre-filtered.
- **Variety strips.** 3–4 algorithmic strips below grid (Path 2 commitment locked at recon `2026-05-04`; shipped `55ac5687`).

**Variety-strip composition (locked):**
- **Strip 1 — same axis-key in other locales.** Max 1 deck per locale. Cap 6–8 visible total.
- **Strip 2 — related topics in current locale.** Max 2 per axis-key. Cap 6–8.
- **Strip 3 — other educational levels at same axis-key.** Max 1 per educational-level. **Per-page-axis self-skip: SKIP entirely on educational-level axis pages.** Cap 6.
- **Strip 4 — catalog highlights.** Max 1 per topicSlug + max 1 per locale. Cap 8.

**Self-skip threshold:** each strip self-skips independently when cardinality drops below 2. Per-strip, not per-page.

**Cross-locale variety ON throughout substrate-only-locale period.** Decks from en/de/es/nl surface on it/fr/pt/sv/da/no/fi pages until Track C lands.

**Caching:** ISR per-page (`revalidate=3600` shipped state). No module-scoped global memoization at this scale.

**Audit trail (Catalog Variety Arc 1).** Topic-page variety strips shipped at `55ac5687`. Homepage BreadthGrid scale-copy reverted at `383b7d34` per operator taste-call; references to "homepage numeric-scale-copy intro" in earlier drafts are historical, not shipped state.

**Sibling-axis strip density doctrine.** Beyond 4 variety strips, topic pages carry a sibling-axis strip surfacing decks at neighboring axis-keys within SAME axis (e.g., on `/en/topic/addition/`, surface `/en/topic/subtraction/` etc.). Max-2-per-related-axis; self-skips when <2. Origin: `15444fe8` Arc 6a.

### 16.3 Pre-built vs on-demand
Highest-priority topics (`Topic.isHighPriority=true`) are fully pre-built. Lower-priority render deck-only until AI generates plan. Novel queries fall through to faceted browse; recurring searches can be promoted to topic status.

### 16.4 The topic taxonomy
`frontend/config/topics-taxonomy.json` defines the canonical schema:
1. **Per-app defaults** (`apps.<app-name>.{default_subject, default_age_range, exercise_type_axis_key}`) — publish-cli auto-fills `metadata.json` at publish time (§15.2 step 2).
2. **Per-axis localized slugs** (`axes.<axis>.<axis-key>.slug.<locale>`) — publish-cli substitutes end-of-deck topic-link placeholders per §17.8.2 / §17.8.5.

Three axes per §16.5: `exercise-type`, `theme`, `educational-level`. Schema detail §16.5.

publish-cli reads when auto-filling metadata + substituting links. Treated like a DB migration: changes explicit, reviewed, committed. (AI-service lesson-plan generation responsibility removed 2026-05-17.)

`apps.*.default_subject` is free-string, NOT formal axis. Pass 1-6 expansion arc closed value set at 4: **math, logic, letters, spatial-reasoning**. Distribution across 29 apps: math 8 / logic 8 / letters 8 / spatial-reasoning 5. New apps fit one; introducing 5th triggers doctrine review.

#### 16.4.1 `products.ts.category` and `apps.*.default_subject` are orthogonal
Two related-but-distinct taxonomies:
- **`products.ts.category`** — mechanic-shape (letter fill-in, visual scan, matching, etc.); drives generation-side concerns
- **`apps.*.default_subject`** — pedagogical-content (math, logic, letters, spatial-reasoning); drives discovery-side concerns

Pass 1-6 cumulative pattern: 3 collapses (math/literacy/puzzle clusters collapse to single subject) + 3 spreads (visual/matching/search clusters spread). Override rate 1/29 = 3.4% (bingo math→letters via MEMORY's "literacy prompt"). **Implication:** subject-aware features MUST read `default_subject` from taxonomy; never infer from category.

### 16.5 URL pattern + α-granular topic-page axes (locked)

Canonical pattern: **`/<locale>/topic/<native-language-slug>/`** per §17.4. Native-language slugs throughout. Locale-prefixed. Trailing slash. `topic` = English path constant alongside the native slug.

**α-granular axes (locked).** Each deck links to one topic page per axis it occupies. Three axes:

| Axis | Slug source | Example (DE) | Cardinality |
|---|---|---|---|
| `exercise-type` | App + mode → `exercise_type_axis_key` → slug-per-locale | `/de/topic/addition/` | always one |
| `theme` | Operator-set theme → axis-key → slug-per-locale | `/de/topic/tiere/` | conditional (only when theme set) |
| `educational-level` | `age_range` → §17.8.6 → axis-key → slug-per-locale | `/de/topic/kindergarten/` | always one |
| `exercise-mode` | App emit-site `manifest.exercise_mode` → axis-key → slug-per-locale | (slug-component-only, NOT topic-page axis) | conditional (only when non-null per §17.8.5) |

A deck's end-of-deck links (§17.8.2) point to its three (or two, when theme absent) granular topic pages plus locale-rooted catalog-home link `/<locale>/`.

**`exercise-mode` is slug-component-only, NOT topic-page axis.** Three topic-page axes generate `/<locale>/topic/<slug>/` destination pages; `exercise-mode` participates only in deck-page slug derivation (§17.8.5). Rationale: modes are mechanic distinctions within an exercise-type, not standalone discovery surfaces.

**Compound search-intent topic pages** (e.g., `/de/topic/mathe-kindergarten-addition/`) NOT in v1 scope. URL space remains available; would live alongside α-granular pages. Deferred per §17.8.5 publish-cli substitution simplicity tradeoff.

**`topics-taxonomy.json` schema** — `$schema_version` + `apps.<name>.{default_subject, default_age_range, exercise_type_axis_key}` + `axes.{exercise-type,theme,educational-level,exercise-mode}.<axis-key>.slug.<locale>`. Full schema block → docs/claude-md/site-topic-export-detail.md.

Locale coverage per launch tier (§19): Tier 1 (en, de) from day one; Tier 2 (es, nl) at Tier 2 launch; Tier 3 (sv, fi, no) at Tier 3; Tier 4 (fr, it, da, pt) at Tier 4.

**publish-cli substitution** reads `topics-taxonomy.json` and substitutes end-of-deck-link placeholders per §17.8.2 / §17.8.5. Canonical names per emitter at `REFERENCE TRANSLATIONS/catalog-export.js:34-46`: heading `__END_DECK_HEADING__`; URLs `__LINK_MORE_TYPE__` / `__LINK_MORE_THEME__` / `__LINK_MORE_LEVEL__` / `__LINK_BROWSE_ALL__`; localized text `__LINK_TEXT_*__`. Localized text accepts `{type}` / `{theme}` / `{level}` ICU-style against per-axis-key `name.<locale>`.

#### 16.5.1 Theme axis-key registration: Path X 1:1 with image-library
`axes.theme` is registered 1:1 with `image_themes` `type='images'` rows — **50 color + 50 BW = 100 axis-keys**; per (theme, locale) `slug = slugify(displayNames.<locale>)`, `name = passthrough`. Decoration assets (backgrounds/borders) are NOT registered (generation-time visual inputs, not browse classifications). The drops/renames (`food` dropped, `fruit`→`fruits`), the `name` singular→plural shift, and the Spanish-displayName collision Option-A fallback → docs/claude-md/site-topic-export-detail.md#1651 (+ §A.7.1 underlying data fix).

#### 16.5.2 "Topics" vocabulary reservation
Word **"topics"** reserved for the architectural concept (topic-destination pages at `/<locale>/topic/<native-slug>/`). User-facing copy does NOT use "topics" as generic browse-axis label — uses concrete axis-names (**exercise types**, **themes**, **educational levels**). Established at Catalog Variety Arc 1 Q2 adjudication. Persists even though specific surface reverted at `383b7d34`.

#### 16.5.3 Path-based 2-axis intersection routes
2-axis intersection pages at **`/<locale>/topic/<axis-1>/<axis-2>/`**. Examples: `/en/topic/addition/animals/`, `/de/topic/addition/kindergarten/`, `/de/topic/tiere/kindergarten/`.

**Canonical axis-ordering:** theme → educational-level → exercise-type. Wrong-order 308-redirects to canonical. Path-based not query-string for SEO — surfaces as distinct indexable pages with own title/meta/structured-data/sitemap. Origin: `85f090a3` Arc 6c (intersection routes + sitemap-shard infrastructure shipped together).

#### 16.5.4 Query-string-param convention for filter-sort-pagination
`topicPage` filter/sort/pagination uses **universal English-canonical axis-keys** as query-string, distinct from path-based native slugs:
- `?level=<English-canonical>` (e.g., `?level=kindergarten`)
- `?theme=<English-canonical>` (e.g., `?theme=animals`)
- `?type=<English-canonical>` (e.g., `?type=addition`)
- `?sort=<sort-key>` — `newest` (default) | `alphaAsc` | `alphaDesc`
- `?page=<n>` — 1-indexed; default 1

**Rationale:** path-based URLs are SEO-load-bearing identity surfaces (native-language slugs maximize ranking); query-strings are facet/sort filters (universal English keys keep filter logic locale-portable). Default-value canonicalization: `?sort=newest` or `?page=1` strips to bare path. See §16.8.

Origin: `73640794` Arc 6b.

### 16.6 Footer rendering doctrine
Footer surfaces topic-page links across three columns per `Footer.tsx`:
- **Column 1 — `byLanguage`:** locales with published catalog (`FOOTER_LANGUAGES`)
- **Column 2 — `byTopic`:** theme + educational-level axis-keys merged into single `FOOTER_TOPICS_BY_LOCALE` (no separate `FOOTER_EDUCATIONAL_LEVELS_BY_LOCALE`)
- **Column 3 — `byExerciseType`:** exercise-type axis-keys per `FOOTER_EXERCISE_TYPES_BY_LOCALE`

**Pass 7b F4 honesty:** array membership IS the gate — only axis-keys with ≥1 published deck link out.

**Closeout-batch surfacing discipline** (added 2026-05-03 post NL Batch 7 `d3b4f962`). Closeout batches introducing new educational-level age range (typically 7-9 from `crossword`) require Footer Col 2 update alongside Col 3. Audit at every closeout: query DB for distinct `age_range` per locale + reconcile against current `FOOTER_TOPICS_BY_LOCALE.<locale>`. Per `topics-taxonomy.json` Track A `cbabd7e5`:

| age_range | educational-level axis-key per locale |
|---|---|
| 3-5 | preschool / vorschule / preescolar / peuterklas |
| 5-7 | kindergarten / kindergarten / jardin-infantil / kleuterklas |
| 6-8 | grade-1 / 1-klasse / grado-1 / groep-3 |
| 7-9 | grade-2 / 2-klasse / grado-2 / groep-4 |
| 8-10 | grade-3 / 3-klasse / grado-3 / groep-5 (defined-but-unused per §17.8.6) |

#### 16.6.1 Substrate-honesty discipline: topic pages and FOOTER_LANGUAGES extension
- **Topic-page expectation: 404 until first Track C deck publishes.** Surfacing empty topic page erodes trust + produces visibly-broken Google cards.
- **FOOTER_LANGUAGES extension deferred to first-deck-publish.** Adding a newly-substrated locale before first deck links out to empty locale-root.
- Track A commissions ship `FOOTER_TOPICS_BY_LOCALE.<locale> = []` + `FOOTER_EXERCISE_TYPES_BY_LOCALE.<locale> = []` placeholders.

Both resolve when Track C deck-publish lands first deck.

## 16.7 Prose substrate
Topic pages render rich locale-natural prose above the deck grid, i18n-keyed per (axis-key, locale). Full detail → docs/claude-md/topic-and-i18n-detail.md.
### 16.7.1 Q3 fallback chain pattern
3-level: `topicProse.<axisKey>` / `topicProse.<a1>__<a2>` (rich, top-N) → `topicPage.intro.<intent>` → `topicPage.intersection.intro`; `TopicProseContainer.tsx` takes the first non-empty.
### 16.7.2 topicProse key shape canonical
Single-axis `topicProse.<axis-key>`; 2-axis `topicProse.<a1>__<a2>` with axis-keys in **alphabetic order** (`lookupTopicProse` sorts before lookup).
### 16.7.3 Path B by default for content-authoring arcs
Rich content for top-N per locale; long-tail falls through substrate-honestly to template intros. Top-N is operator-strategic (default: top-N by published-deck-count).
## 16.8 Filter-sort-pagination
### 16.8.1 TOPIC_PAGE_SIZE = 24
Locked at 24 (4 cols × 6 rows desktop); constant at `frontend/lib/topic-decks.ts: TOPIC_PAGE_SIZE`, imported by all paginated surfaces.
### 16.8.2 Filter-sidebar architecture pattern
`FilterSidebar.tsx` renders 3 facet groups in order **theme → educational-level → exercise-type** (theme top-12-then-expand; level all-5; type all-29). URL query-string (§16.5.4) is the state truth-source (NOT React state); the path-bound axis is excluded from its facet.
### 16.8.3 Canonical-tag-on-pagination
Pagination/sort URLs 308-redirect to the bare path when params equal defaults (`?sort=newest`/`?page=1` stripped). Compare RAW incoming `searchParams` against canonical-form (the subtle bug: comparing two already-canonicalized forms never fires).

## 17. Public site rebuild + SEO-from-the-start

Previous KDP/Etsy seller positioning fully discontinued; rebuilt for multilingual K-3 audience.

### 17.1 What was deleted
**Status: complete** at tag `v1-teardown-complete` on `pivot/printable-business-toolkit` (9 passes removed all public seller surfaces, seller-era namespaces/config, purchase-admin tooling, `Purchase`/`purchases`/`wplus_transactions`). Deleted prefixes return **410 Gone** via `middleware.ts`; reshelled dirs (`pricing/`/`about/`/`faq/`) **404** until new content. Pass 1-9 commit chain → docs/claude-md/misc-detail.md.

### 17.2 What is preserved (technical foundation)

Preserved unchanged: Next.js app, routing, build system · Postgres (existing tables remain) · NextAuth · Lemon Squeezy + webhook at `/api/webhooks/lemonsqueezy/route.ts` · `lemonsqueezy-product-config.ts` (singular; defines $69 subscription) · `/api/images` endpoint · 33 worksheet generator HTML files (now admin-auth only) · image library at `/var/www/lcs-media/image-library/` · `REFERENCE TRANSLATIONS/image-vocabulary.js` · deployment pipeline · server config · all of Appendix A · `frontend/lib/schema-generator.ts` + `frontend/lib/encode-image-path.ts` (healthy consumer set).

Scope-narrowed in teardown: `/api/member/dashboard/route.ts` + `/member/dashboard/page.tsx` + `/api/verify-app-access/route.ts` — admin-only as of Pass 8; non-admins 403/redirect.

### 17.3 Seller-customer transition (closed)
**Closed** at tag `v1-teardown-complete`. Production seller-era tables `purchases` + `wplus_transactions` dropped Pass 9 with zero rows. The contingency that protected late-arriving seller-tier customers is moot. Originally-specified `/legacy-apps/[app-name]?key=[purchase-token]` URL pattern was never built and will not be.

### 17.4 SEO as a structural design principle

SEO is not a launch checklist; built into every public surface from first commit.

**URL structure with native-language slugs.** Every public page has a semantic stable URL. Slugs in the page's language, not English transliterations. German topic page is `/de/topic/mathe-kindergarten-addition/`, NOT `/de/topic/math-kindergarten-addition/`. Native-language slugs rank in native-language search; English-pattern slugs in foreign domains do not.

**hreflang per page.** Every multi-language page declares alternates in `<head>` + XML sitemap. Declarations accurate to actual coverage — declaring nonexistent Finnish variant is worse than declaring nothing.

**Crawlability + internal linking.** Every catalog page reachable from home in small clicks. Topic pages link popular topics; deck pages link topic pages; topic pages link neighboring topics + language siblings.

**Schema.org structured markup.** Deck pages: `LearningResource` with `educationalLevel`, `inLanguage`, `audience`, `learningResourceType`. Topic pages: collection-style schema. Guide articles: `Article` schema.

**Content depth on topic pages.** 200-400 words description + recommended decks with descriptions + FAQs. Without depth, page won't rank. (Lesson plan section removed 2026-05-17; FAQ + description carry the depth budget.)

**Mobile-first.** Google's index is mobile-first. Validate every design at 375px before desktop.

**Page speed.** Lazy-load samples below fold; server-render everything else; defer non-critical JS; modern image formats. LCP under 2.5s for every public page.

**Server-side rendering for indexable content.** Catalog landing, topic pages, deck pages, guide articles, home — all SSR.

#### 17.4.1 [REMOVED 2026-05-17] Dual-slug convention (topic-page vs lesson-plan)
Lesson-plan URL surface deleted with the domain (commit `920aebbc`; see top AMENDMENT). Topic-page URLs at `/[locale]/topic/<native-language-slug>/` remain canonical per §17.4; native-language-slug discipline at the topic-page surface is unchanged.

#### 17.4.2 Per-locale axis-key name parentheticals reflect platform age-range
Educational-level axis-keys have canonical age-range semantics per §17.8.6. Per-locale `slug` + `name` maps use the PLATFORM's age-range numbers in parentheticals, NOT the locale's school-system numbers (cross-locale consistency at platform-abstraction layer). Example: Italian `Scuola dell'infanzia` covers ages 3-6 in actual Italian school structure; preschool axis-key uses platform's `(3-5 anni)`. Established at `b3f0d1f3` + `9ea577fe` + `589fd554` + `a47ea021`.

#### 17.4.3 Cross-locale educational-level matrix (canonical)
The 5 educational-level axis-keys (preschool/kindergarten/grade-1/grade-2/grade-3) have a canonical per-locale slug+name across all 11 locales — **full 11×5 matrix in docs/claude-md/site-topic-export-detail.md#1743** (also encoded in `topics-taxonomy.json`). **Descriptor-differentiation pattern:** where a locale's school system unifies multiple platform axis-keys under one term (it/fr/pt/no), the per-locale name differentiates via a parenthetical; 7 locales (en/de/es/nl/sv/da/fi) have discrete per-axis-key terminology. Parentheticals use the PLATFORM's age-range numbers (§17.4.2), not the locale's school-system numbers.

### 17.5 Keyword research workflow
Claude (chat) does on-demand keyword research when new content is commissioned (web-search what ranks, competing content, gaps, the natural target-language slug); findings accumulate in `seo-strategy.md`. Strategic not tactical (no precise volumes without Ahrefs/SEMrush). Full workflow + article examples → docs/claude-md/site-topic-export-detail.md#175.

#### 17.5.1 NSR-flag pattern for Nordic + non-Romance commissions
Claude's Nordic quality is weaker than Romance/Germanic; Nordic + future non-Romance commissions ship at correct-enough state with an `[NSR-FLAG]` in the commit message marking deferred native-speaker review. Does NOT apply where chrome shipped via cross-locale precedent with native-equivalent confidence.

### 17.6 Content marketing surface
One substantive article/week in the strongest content language, adapted into priority languages over time; topics specific to multilingual K-3 educators (home-language support, age-appropriate activities, multilingual parents, international-school early years). Every guide embeds a sample deck (§18). Article-topic examples → docs/claude-md/site-topic-export-detail.md#176.

### 17.7 What this means for Claude Code

When commissioned for a public page, CC:
1. Reads current `seo-strategy.md`
2. If new content territory, asks operator to commission keyword research from Claude first
3. Implements server-rendered with proper schema markup, hreflang, embedded sample deck, mobile-first, lazy-loaded, native-language URL slugs
4. Adds to XML sitemap
5. Cross-links from related pages both directions
6. Validates LCP < 2.5s before done

### 17.8 The deck.html SEO surface

Each published deck is a self-contained static HTML at a public URL; Google sees each as its own page (a long-tail SEO surface across thousands of decks × 11 locales). SEO is **baked at publish time** (§4.4 cacheability — same bytes to teachers + Googlebot, no request-time templating) and does NOT modify the §14.3 attribution footer. **v1/v2 split:** v1 ships the SEO surface with `content_family_id=null` + empty hreflang; v2 (SHIPPED 2026-05-19) populates cross-language siblings + hreflang (§17.8.7).

Terse contract below; **full `<head>`/`<body>` spec, slug ASCII-fold rules + example tables, per-app emit detail, and empirical anchors live in `docs/claude-md/deck-html-seo-surface.md`.** Emit machinery is `LCSCatalogExport.buildSeoHead` + `build-seo-head.js` (publish-cli port).

#### 17.8.1 deck.html `<head>` requirements
`<html lang>` from manifest; localized `<title>` (`<Type> Worksheet — <Theme> — <Level> | LessonCraftStudio`, 50-60 chars) + `<meta description>` (150-160 chars) carrying `__EDUCATIONAL_LEVEL_LOCALIZED__`; `<link rel=canonical href=__CANONICAL_URL__>` (`https://lessoncraftstudio.com/<locale>/decks/<native-slug>/`, trailing slash, no `.html`); `<!-- HREFLANG_INSERTION_POINT -->` LAST in `<head>`; Schema.org `LearningResource` JSON-LD (name/description/`learningResourceType:Worksheet`/`educationalLevel`/`teaches`/`inLanguage`/`isAccessibleForFree`/creator/audience/url). Full field spec in companion.

#### 17.8.2 deck.html `<body>` requirements
One `<h1>` (worksheet title); instruction in `<p>`; `alt` on every library `<img>` (= vocab entry in deck's language; missing = vocab bug); hidden `sr-only`/`aria-label` describing exercise content from the `exercises` array; **end-of-deck internal links** — real `<a href>` to the deck's α-granular topic pages (§16.5) + locale root, substituted by publish-cli; **the action strip** `<nav id="lcs-deck-actions">` (Download PDF · Answer key · Make your own) directly under `.lcs-bar`, baked by `inject-deck-actions.js` (§21.2 step 6d), never by the apps.

#### 17.8.3 Out of scope (anti-SEO)
No keyword-stuffing, no head-term competition (long-tail only), no platform-wide content per deck, no AI marketing copy, no tier-dependent SEO, no request-time templating.

#### 17.8.4 Changes in `catalogExport()` (shared module §15.2)
`catalogExport()` emits SEO STRUCTURE with placeholders (`__EDUCATIONAL_LEVEL__`/`__EDUCATIONAL_LEVEL_LOCALIZED__`/`__CANONICAL_URL__`/HREFLANG marker/`aria-label`/`sr-only`); per-app changes are surgical (title `<div>`→`<h1>`, instruction `<div>`→`<p>`, add `alt`+`aria-label`). Apps do NOT populate educational_level or canonical URL (publish-cli's job). Multi-template-variant pattern dispatches on `bundle.mode`.

#### 17.8.5 Changes in `publish-cli`
publish-cli on every upload: (1) **generates a native-language slug** from the manifest (per-locale via `topics-taxonomy.json`; ASCII-fold; stored on `Deck.slug` with `@@unique([language, slug])`); (2) substitutes `__CANONICAL_URL__`; (3) computes `educational_level` + `_localized` from `age_range` (§17.8.6); (4) substitutes the HREFLANG block (v2 siblings / v1 empty); (5) substitutes the 4 `__LINK_*__` + 4 `__LINK_TEXT_*__` topic-destination placeholders from `topics-taxonomy.json`. **Slug shape for themed decks = `<exercise-type>-<exercise-mode>-<theme>`** (operation+mechanic+content ordering); themeless preserve `<type>-<mode>`. **Default-mode-emits-null contract**: most-common mode emits null (shorter URL); non-default modes get an explicit slug component. **Native-language slug derivation** reads per-locale slugs from taxonomy (fallback chain: missing entry → bare key; missing locale → `slug.en`); EN unchanged (taxonomy invariant `slug.en === key`). Surface slug-pattern preview via `publish-bulk --dry-run` before `--confirm` (anti-pattern: auto-suffix on collision — surface inspection per §15.13). ASCII-fold impl + example tables in companion.

#### 17.8.6 The age-range → educational-level mapping
`educational_level` is deterministically derived from `age_range` by publish-cli (apps never compute; single SoT):

| `age_range` | `educational_level` (English; Schema.org) | i18n key |
|---|---|---|
| `3-5` | `Preschool` | `seo.educational_level.preschool` |
| `5-7` | `Kindergarten` | `seo.educational_level.kindergarten` |
| `6-8` | `Grade 1` | `seo.educational_level.grade_1` |
| `7-9` | `Grade 2` | `seo.educational_level.grade_2` |
| `8-10` | `Grade 3` | `seo.educational_level.grade_3` |

English populates Schema.org `educationalLevel`; the localized form (`seo.educational_level.<key>`) populates localized `<title>` + meta description. Both stored on `metadata.json`. grade-3 (8-10) defined-but-unused at the K-3 ceiling; stays for forward-compat.

#### 17.8.7 v1 vs v2 scope: cross-language sibling tracking
Hreflang matters only with real cross-language siblings. **v2 (SHIPPED 2026-05-19):** `populate-and-inject-hreflang.js` groups published decks by 5-tuple (exercise_type, exercise_mode, theme, age_range, variant_id); multi-locale groups get a `content_family_id` + a `<!-- HREFLANG_BLOCK_* -->` block (one `<link hreflang>` per sibling + `x-default`). Forward path: `substitute.js` accepts `opts.siblings`; callers look up siblings via DB when `content_family_id` is set. Translate-this-deck UI deferred; the SEO substrate is in place.

#### 17.8.8 What this section does NOT change
Attribution (§14.3, tier-neutral), tier model (§7), cache (§4.4), pricing (§7), which apps export (§14.9), the catalog-export ZIP (§15.2), the topic URL pattern (§16.5). Manifest gains one field on generation.json + two on metadata.json (§15.1).

#### 17.8.9 Answer-bearing-field hygiene
Bundle fields holding puzzle answers are comment-marked at construction (`// ANSWER-BEARING — sr-only template MUST NOT echo this`): sudoku `holes[].correctImageIndex`; picture-path `solutionPath`+`legend.items[].correctCount`; cryptogram `slots[].cipherLetter`+`.expected`; subtraction/5A `slot.expected`.

#### 17.8.10 Row+col 1-indexed indexing convention for sr-only
Bundle is 0-indexed; per-app code converts to 1-indexed at sr-only template-fill.

#### 17.8.11 Defensive-skip discipline for sr-only emission
When bundle invariants are violated at sr-only emission, SKIP emission entirely — never render a degraded variant (per-app invariants: sudoku/cryptogram/picture-path skip on missing required fields).

#### 17.8.12 Mode-conditional dispatch with sub-variants
Dispatch order: (1) mode → one of N templates; (2) secondary scalar branching within mode; (3) conditional segment presence. (Extends §17.8.4.)

#### 17.8.13 List-joiner convention (promote at 4th-consumer threshold)
Use `Intl.ListFormat(srLang, …)` with a defensive hardcoded-English fallback. Promote to `LCSCatalogExport.formatList` at the 4th consumer.

#### 17.8.14 Sr-only-emission srLang-keyed lookup convention
Sr-only emission uses **`translations[srLang][key]` direct lookup** (3-level fallback srLang→en→hardcoded-EN; `srLang` from `bundle.contentLanguage`), bypassing per-app `t()` (whose locale-binding causes mixed-locale sr-only). (§A.13.46 extends this to SEO chrome.)

#### 17.8.15 In-deck share affordance
Each deck.html ships `LCSCatalogExport.buildShareAffordance` (top-right of `lcs-bar`, `.lcs-share`). Web Share API progressive enhancement → OS share sheet; fallback = self-contained 5-platform overlay (Facebook/WhatsApp/Pinterest/email/copy-link) in the deck's content-locale (plain anchor links, no SDKs). Defensive-skip (§17.8.11) when no canonicalURL and no constructible `locale+title`. v1 predicted-slug fallback `…/<locale>/decks/<slugify(title)>/`. Tier-neutral + SEO-neutral.

#### 17.8.16 Mutable-regions contract via SEO_INSERTION_POINT marker pair
deck.html `<head>` SEO uses paired `<!-- SEO_INSERTION_POINT_START/END -->` defining a mutable retrofit region. Classes A/A.1/A.2/B per marker+trace presence (B = markers absent → strip pre-existing SEO + inject marker pair). Atomic temp+rename (`republish-seo.js: rewriteDeckHtmlAtomic`).

#### 17.8.17 Phase 2 §1-§7 invariants codified as deck-page SEO doctrine
7 deck-page SEO invariants, each enforced by a predicate at `scripts/publish-cli/seo-reconciliation.js`, all **HALT-class on every new publish** via `reconcileDeckPageSEO` (the gate IS the reminder; operator need not remind):
1. Title uniqueness per (language, titleHash) — `@@unique` + `findExistingByTitleHash`
2. Description uniqueness per (language, descriptionHash)
3. Canonical-URL pattern (www-form §A.10 + locale + native slug + trailing slash)
4. OG-tag completeness (14 tags: 7 og:* + 7 twitter:*)
5. Inbound-link minimum N≥3 non-sitemap surfaces (`count-inbound-surfaces.js`; HALT post-Phase-5)
6. Locale-residue absence (`manifest.seo_trace`)
7. Single-h1 per deck

1 WARN retained: `OG_IMAGE_FALLBACK_USED`. Hash algorithm per §17.8.18.

#### 17.8.19 Image SEO signal stack (multi-signal for Google thumbnails)
Every deck page exposes a redundant 5-channel image signal: (1) `<head>` meta (`og:image`+width/height/alt/secure_url/type, `twitter:image`, `link rel=image_src`, global `max-image-preview:large`); (2) Schema.org `ImageObject` (1200×630) + `thumbnailUrl` + keywords + typicalAgeRange; (3) XML sitemap `<image:image>` entries via custom routes `frontend/app/sitemap/{0,1}.xml/route.ts`; (4) embedded XMP packet in og-image.png (`og-image-xmp.js`); (5) the two-column og-image composite (`og-image.js: derive`). Retrofit via `regenerate-og-images.js` — do NOT re-author the Sharp pipeline (§A.14.10).

#### 17.8.18 Canonical hash algorithm for titleHash + descriptionHash
**SHA-1 normalized** (trim + lowercase + whitespace-collapse → `crypto.sha1` hex, length 40) is canonical for `Deck.titleHash`/`descriptionHash`, computed via `seo-reconciliation.js: hashTitleOrDescription(s)`. Standardized 2026-05-19 (was a SHA-1/SHA-256 mix). For future hash-writing code: import + use `hashTitleOrDescription`; NEVER `sha256()` for title/description; `audit-deck-html.js` flags any length-64 DB hash as stale.

#### 17.8.20 Printable-PDF indexing policy: deck.html is the single indexable surface
**[REVERSED 2026-06-20 — PDFs are now INDEXABLE; the noindex below is OFF.]** The §17.8.20 noindex was the PRIMARY cause of the 2026-05-31 click crash (80→15/day): the printable/answer-key PDFs ranked + were clicked directly for "printable … pdf" intent, and `noindex` removed them with nothing recapturing those queries. Reversed via `scripts/publish-cli/unpatch-nginx-pdf-noindex.py` (removes the nginx block → PDFs serve with NO `X-Robots-Tag`; og-image/thumbnail still indexable). **Do NOT re-run `patch-nginx-pdf-noindex.py`.** Companion: dead "make-whole"/legacy-mode PDF filenames (Google-crawled before the 2026-06-20 file rename) 301→canonical via `scripts/publish-cli/patch-nginx-pdf-makewhole-301.py` (safe `if (!-f)` idiom). The original locked policy below is HISTORICAL.

~~**Locked 2026-05-31; reviewed + kept.** The two PDF assets per deck are linked from deck.html but MUST NOT be indexed (they duplicate the deck page as thin docs).~~ **Mechanism = `X-Robots-Tag: noindex` at nginx** (a `location ~ …/decks/…\.pdf$` block BEFORE the generic deck-asset catch-all so og-image.png + thumbnail.png stay indexable; `noindex` only, NOT `nofollow` — PDFs stay crawlable so Google sees the header + keeps link equity). Do NOT use `robots.txt Disallow: *.pdf` (blocks the crawl → bare URL-only index entries). Tooling: `patch-nginx-pdf-noindex.py` (idempotent; re-run after any nginx rebuild). Slug-integrity auditor `audit-slug-fs-db-consistency.js` (0 hard defects across 19,537 decks 2026-05-31). The `thanksgivinng`→`thanksgiving` typo fixer is the template for any future single-token slug-data typo. Full mechanism + audit detail in companion.
### 17.9 [REMOVED 2026-05-17] Pillar 1 lesson-plan production discipline

Section deleted per operator commission (commit `920aebbc`; see top AMENDMENT). The lesson-plans / teaching-packages / themed-bundles cooperation-pattern production discipline is obsolete and no longer load-bearing; a future teacher-facing-pedagogical-content commission would re-scope from scratch.

### 17.10 I18n hygiene + sitemap-shard infrastructure
**17.10.1** 4-shard sitemap-index hash-partitioning (shards 0/1 = deck URLs by `Deck.id` last-char parity; 2 = 2-axis intersections; 3 = single-axis topic + locale-root + meta; index hard-codes [0,1,2,3]; shards 0+1 are custom routes emitting `<image:image>`, 2+3 via Next `generateSitemaps()`). **17.10.2** reuse one shared i18n key when (key,locale) values are identical. **17.10.3** substrate-honesty namespace-boundary (grep ALL 11 locale files for a namespace's key set; mismatch → raw-key-leak). **17.10.4** Wave-N namespace-migration discipline (cross-locale audit → per-locale gap-fill → single commit → per-locale curl + raw-key grep). **17.10.5** runtime-consumer-audit is load-bearing (which keys the component actually calls). **17.10.6** legacy-namespace-residue audit-on-arc-Phase-1 (audit BOTH forward gap AND backward residue). **17.10.7** cross-locale convention-parity (sample Tier-1+2 actual canonical TEXT shape, not just key presence). Full detail → docs/claude-md/topic-and-i18n-detail.md.
## 18. Sample decks embedded on every public page

Every public page includes a working interactive deck the visitor can play, in their language. Home, about, pricing, blog, topic, guide — each lets visitors experience the product rather than read about it.

### 18.1 Why this matters
Most education sites describe + ask to sign up. Conversion psychology is weak. Reversing this — product on every marketing page — is generous and produces stronger conversion because experience is persuasion. Also disciplines the rest of the site: marketing copy doesn't have to do all persuasion work.

### 18.2 Implementation principles
- **Same iframe infrastructure powers samples + subscriber embeds.** Build once.
- **Each sample curated for page context.** Operator selects per page rather than random.
- **Samples render in page's language.** hreflang handles URL-level routing.
- **Samples are not gated content.** Same deck as catalog at full quality, free for everyone.
- **Lazy-loading below the fold.** A topic page with 4-8 previews requires lazy-loading. LCP < 2.5s.

### 18.3 What the sample provides
Fully playable — answers questions, gets feedback, completes activity. Not a screenshot/video/preview. Interaction is the marketing. Small "Made with LessonCraftStudio" attribution per `LCSAttribution` links back to catalog. **No signup walls, subscription prompts, or login requirements inside the sample.** Signup + subscription prompts live elsewhere on the page.

### 18.4 Section 2 breadth-grid curation: three load-bearing equilibria

Home Section 2 grid (8 deck thumbnails + 1 featured inline-play tile) curated against three independent equilibria, all three must hold post any stagger event:

1. **Locale balance.** Picks across active production locales. Established 2-en/2-de/2-es/2-nl 4-locale grid at NL Track C Batch 1 (`d361a03e`).
2. **Theme/themeless balance.** 4 themed (`{animals|vehicles|food|fruit}`) / 4 themeless. Locked since Track C Batch 1 ES (`035852c3`).
3. **Mechanic-diversity.** 8 distinct mechanics across 8 picks. Featured (currently `sudoku-en`) counts as one.

All three load-bearing. Locale + theme alone underspecify: a 2/2/2/2 grid with 4-themed/4-themeless can cluster picks on a single mechanic (NL Batch 1 at `d361a03e` shipped `matching-letter-nl` + `shadow-match-nl` both matching-mechanic).

**Mid-arc theme-refresh swap pattern.** NL Batch 4 at `0bb02030` dropped both matching-mechanic decks and added `missing-pieces-nl` + `chart-count-nl` (visual-completion + Family-D bar-chart), restoring 8 distinct mechanics. Locale 2/2/2/2 held; theme 4/4 held. Mid-arc-correct because: doesn't shift locale weighting; introduces fresher content; restores mechanic-diversity without operator-strategic locale rebalancing.

**When NOT to apply:** first-publish events (establish baseline) or closeout milestones (can hold or refresh per operator strategic call). At Tier-2 closeout (NL Batch 7 `d3b4f962`), operator chose hold-2/2/2/2.

Cross-reference SECTION-2-CURATION-v1.md (canonical curation spec).

#### 18.4.1 Variety-strip composition rules at scale
Cross-ref §16.2. Cardinality caps encode variety SHAPE (Strip 1 max-1-per-locale; Strip 2 max-2-per-axis-key; Strip 3 max-1-per-level + self-skip on level pages; Strip 4 max-1-per-topicSlug + max-1-per-locale). Self-skip per-strip when cardinality <2. Cross-locale variety ON during the substrate-only-locale period. ISR `revalidate=3600`, no module-scoped memoization. Full detail → docs/claude-md/site-topic-export-detail.md#1841.

#### 18.4.2 BreadthGrid 4-family hybrid + 9-cell composition + day-of-week rotation
4-family locale map (Germanic en/de/nl; Nordic sv/da/no; Romance es/fr/it/pt; Finnic fi with Nordic sibling-proxy) preferring visitor-recognition over linguistic typology; 9-cell = 6 visiting + 2 cross-locale sibling + 1 featured (`sudoku-en`); UTC day-of-week rotation (within-day stable, ISR-cache-preserving; anti-pattern: per-request randomization fragments ISR cache). Sibling pools + full composition → docs/claude-md/site-topic-export-detail.md#1842.

## 19. Language launch sequence

Treats 11 languages as priority tiers rather than equal tracks — depth in priority languages produces stronger SEO than uniform shallow coverage.

### 19.1 Priority tiers
- **Tier 1 (months 1-3) depth at launch:** English, German. Claude's keyword research strongest; largest audience volume; moderate competition. Target: 50+ topic pages, 30+ guide articles, 200+ decks each.
- **Tier 2 (months 3-6) depth:** Spanish, Dutch. Spanish for dual-language US + Latin America + Spain bilingual prevalence; Dutch for international schools in NL + BE. Target by month 6: 30+ topic pages, 15+ guides, 100+ decks each.
- **Tier 3 (months 6-9) differentiation:** Swedish, Finnish, Norwegian. Smaller audiences; virtually no competition. Native-speaker review more important per §17.5.1. Target by month 9: 15-20 topic pages, 8-10 guides, 60+ decks each.
- **Tier 4 (months 9-12) completion:** French, Italian, Danish, Portuguese.

### 19.2 What "depth" means
Depth-launched: complete home page + localized copy + embedded sample · pricing · populated catalog at target deck count across 29 types · topic pages with substantive descriptions · guide section at target article count · native-language URL slugs · hreflang siblings · native-speaker review of important pages. (Lesson-plan + parent-note depth axes removed 2026-05-17.)

Non-depth at launch: catalog populated but minimal pedagogical content; home may be auto-translated stub.

### 19.3 English honest caveat
English in Tier 1 for audience volume, but K-3 English competitive reality is harder than German. Education.com, Twinkl, TPT have decades of authority. English probably can't rank for "kindergarten math worksheets" for years.

English content's role: convert visitors arriving through other channels (LinkedIn, conference, partnerships) + be findable by international school teachers searching specific multilingual queries.

Honest content investment ratio closer to 30% English / 70% other priority languages, weighted toward markets where moat is strongest.

### 19.4 Adjustments based on data
Three months after launch, review which languages produce organic search, lowest bounce + highest engagement, first subscribers, inbound from outreach. Languages exceeding expectations get accelerated investment. Underperforming get either deeper investment (audience exists but content doesn't reach) or quiet deprioritization.

### 19.5 Launch-state update (post-substrate-complete 2026-05-03)
At `a47ea021`: substrate complete across all 11 locales (Track A + Wave 1). Deck-publish unblocked for any (axis-key × locale).
- **Tier 1 (en, de):** Track A + Wave 1 + Track C catalog complete.
- **Tier 2 (es, nl):** Track A + Wave 1 + Track C catalog complete (Tier-2 closeout `d3b4f962`, 116 decks across en+de+es+nl with all 4 locales at 100% C-1 coverage).
- **Tier 3 (sv, fi, no) + Tier 4 (fr, it, da, pt):** Track A + Wave 1 substrate complete (`b3f0d1f3`, `9ea577fe`, `589fd554`, `a47ea021`); deck-publish unblocked; Track C remaining as open per-locale commissions prioritized per operator. **fr** full-market catalog published (2,986 decks, 2026-05-30). **da** full-market catalog published (~3,065 decks, 2026-06, via `publish-wave.js`; see [[project-danish-deck-wave]]).

---

## 20. K-3 Common Core activities + literacy engines (2026-05 commission)

Parallel workstream to the deck/catalog pipeline. Builds K-3 Common Core-aligned interactive activities (Math + Literacy/ELA) as the platform's primary product surface. Distinct from the 33 worksheet-generator apps (operator-tooling) and from the catalog deck pipeline (PDF + interactive HTML production). See per-topic memory files at `C:\Users\rkgen\.claude\projects\C--Users-rkgen-lessoncraftstudio\memory\` for full doctrine; this section is the CLAUDE.md index.

### 20.1 Product north star
Activities are THE product. Target: full K-3 Common Core coverage across BOTH Math and Literacy/ELA — **500+ activities, uncapped** (~250-300 distinct engine-instances; ~4,880 instance-equivalents at one base locale × 11 locales per §6). See [[project-activities-north-star]] for full statement. Operator is non-technical; wants decisions made for him. Surface only (a) live pages to approve and (b) genuine business forks (assets he must supply, audience priority, pricing).

**Two-builder workflow.** A separate Claude instance (PM Claude) writes the prompts; this CC instance builds + deploys. **One prompt → one activity → one engine at a time.** Each must be 100% complete + deployed + operator-approved before next starts. Nothing accumulates.

### 20.2 Engine inventory + live surface
See [[project-activities-live-inventory]] for the canonical list. As of 2026-05-25 (commit `4b014cbc`):
- **3 manipulatives** live: ten-frame, number-line, ruler (`/mini-tools/*.html`)
- **E1 ten-frame-activity** — 5 K-Math activities (K.CC.B.4 ×2, K.CC.B.5, K.CC.A.3, K.NBT.A.1)
- **E2 choice-tap** — 10 activities (K.G.A.2, K.G.B.4, K.CC.C.6, K.CC.C.7 ×2, K.CC.B.5, K.G.A.3, 2.OA.C.3, **K.MD.A.2**, **K.MD.B.3**). **Comparing Length (K.MD.A.2)** — platform's FIRST Measurement & Data activity; same noun at two sizes via a wrapper-injected scale transform (`cl-big`/`cl-small`), tap taller/longer/shorter, no counting (structurally distinct from which-more cardinality); 11/11 locales LIVE 2026-06-02 (`choice-board-activity.js?v=13`, `ACTIVITY_WRAPPER_VERSION='7.73'`, hreflang chain 12); 0 lines to choice-board-core.js / lcs-shell.* / Direction A CSS — all logic in the activity layer (`compare-length` branch + wrapper `<style>`). **Sort and Count (K.MD.B.3)** — 2nd Measurement & Data activity; classify-then-count over a MIXED pile (name a category → tap how many belong; distractors = total + other-category count make classification load-bearing; distinct from which-more compare + how-many-group homogeneous count); 11/11 LIVE 2026-06-03 (`choice-board-activity.js?v=25`, `ACTIVITY_WRAPPER_VERSION='7.86'`, hreflang chain 12); same 0-core-line bar (heterogeneous subject via wrapper `render()` override + per-category full prompts + full-object prose override). See [[project-activities-live-inventory]] + §A.13.56. **K-Math distinct-skill phase essentially done.**
- **E7 CVC builder** — 1 EN-only activity (RF.K.3 "Build the CVC Word"). Non-EN return 404 by design.
- **E8 Syllable Builder** — **5 fan-outs LIVE (RF.K.2.B), all at 28 words** post the depth pass (2026-06): ES "Forma las sílabas" (`forma-las-silabas`) · IT "Forma la parola con le sillabe" (`forma-la-parola-con-le-sillabe`) · PT "Forme as sílabas" (`forme-as-silabas`) · FR "Forme le mot en syllabes" (`forme-le-mot-en-syllabes`) · FI "Muodosta sana tavuista" (`muodosta-sana-tavuista`). (IT + FR shipped — no longer pending/flagged; the original ES/FI/PT 8/7/7-word counts are superseded by 28.) Engine: `mini tools/word-builder-core.js` + `syllable-builder-activity.js` (sibling to E7's cvc-builder-core; NOT a refactor). Tap-to-place + per-tile TTS + blended-word TTS on correct Check. Deck depths + per-locale curation in [[project-activities-live-inventory]].
- **E9 Sound-Chunk Builder** — **5 Nordic-cluster Group-C fan-outs LIVE (RF.K.2.B) — Group-C COMPLETE:** DE "Bau das Wort aus Silben" + NL "Bouw het woord met klankgroepen" (both shipped pre-2026-05-23) + SV "Bygg ordet av stavelser" (`c2bc4249`) + NO "Bygg ordet av stavelser" (`f834efd1`) + DA "Byg ordet af stavelser" (`4b014cbc`). Same engine as E8 (`word-builder-core.js` + `syllable-builder-activity.js`); only word-source pool differs. **Manifest-id `.<locale>` suffix convention** (started NO; defensive against `_loadActivity` find() collisions when slug-shapes overlap — SV+NO share slug-shape `bygg-ordet-av-stavelser` differentiated only by `/sv/` vs `/no/` locale + manifest id `.no`). **NO+DA ng-rule**: default 2-chunk walker → boundary BETWEEN n and g (engel → en-gel); DIFFERENT from SV `sv.js` ng-as-coda special case (ängel → äng-el). **DA K-1-safe pool**: per §20.7 phonemic-divergence policy, only 402/794 approved DA words are `policy_managed:false`; first DA activity authored exclusively from this pool. See [[project-phonics-safety-pipeline]] for per-locale gate state.
- **E4 match-pairs** — tap-to-pair, single-row-multi-locale manifest. **All FIVE activities LIVE 11/11:** (1) "Make the Number" (K.OA.A.3); (2) "Addition & Subtraction Pairs" (1.OA.D.7, equal-value design, number-free celebration); (3) "Three Ways to Show a Number" (2.NBT.A.3, `three-form` template, Grade 2 NBT; closed at PT commit `b4ab207a`); (4) "Find the Missing Number" (1.OA.D.8); (5) "Compare Three-Digit Numbers" (2.NBT.A.4). ~18 pairs each (three-form 12/18-values). Non-EN cite national frameworks per §20.10; cognate-aware sequential fan-out per §A.13.53. See [[project-activities-live-inventory]].
- **E12 place-value** — build-on-columns engine `mini tools/place-value-core.js` + `place-value-activity.js` (config-driven 2-place/3-place via `places` descriptor; manipulative blocks → readout → digit caption + spoken decomposition). **3 activities LIVE, each 11/11 = 33 combinations:** A1 "Tens and Ones" (1.NBT.B.2, `tens-and-ones`); A2 "Hundreds, Tens, and Ones" (2.NBT.A.1, `hundreds-tens-and-ones`); A3 **"Expanded Form" (2.NBT.A.3)** — fan-out CLOSED at FI commit `97ddaad1` (`place-value-activity.js?v=36`, core `?v=25`, `ACTIVITY_WRAPPER_VERSION='7.64'`). A3 mechanism = locale-generic `speakExpandedForm` (speaks each place-VALUE summand as a bare `type:number` unit, then a `{connective} N` blend `type:ui`) driven by the per-locale `EXPANDED_FORM_L10N.<loc>` table (connective + zero-place phrases); summands stay bare per-place cardinals (joiner/elision/trema/agglutination live ONLY in the blend total); native-language slugs; per-locale connective + zero-place case-rule verified vs each locale's live `_NUMBER_WORD_HELPERS` + A1/A2 decomposition copula (e.g. FR singular `zéro dizaine`, NL/PT/ES/IT plural, FI partitive-singular `nolla kymmentä`); `[NSR-FLAG][fi]`. Full per-locale table + commits in [[project-activities-live-inventory]]. Core untouched (0 lines) across all cycles; no match-pairs import.

Engines NOT yet built: E5/E6 tracing, E9 sight-word. (**E18 number-bond is now OPENED** — NEW `number-bond-core` (clean sibling, 0 protected-core lines), first activity "Make 10" (K.OA.A.4) 11/11 LIVE: a part-part-whole bond (whole 10 + two parts; one part given) — the child TAPS the empty part to add counter-dots and a "−" to remove, until both parts make 10. answerType:'state'; `isCorrect = given + filled === whole` (single targeted answer = 10 − given); 8 distinct rounds given∈1..9 + `nextTask` reshuffle. build-gate `verify-number-bond-core.js` (parts-sum-to-whole + discriminating grade, MEASURED) + `local-test-number-bond.js` (11 locales tap-fill + 280px mobile). K.OA.A.3 (decompose-multiple-ways) is the fast-follow on the same core. **The activities index was also reorganized** (`/[locale]/activities/`) into grade-band → localized-strand → cards (localized headings via `seo.educational_level.*` + `localizeStrand`; auto-slots new activities from `alignment.{grade,strand}`; 0 CC-leak; verifier `local-test-activities-index.js`). **E10 clock/telling-time is OPENED — 2 activities** on NEW `clock-core` (clean sibling, 0 lines to the OTHER cores): #1 "Set the Clock" (1.MD.B.3, hours+half-hours) + #2 "Tell Time to the Nearest 5 Minutes" (2.MD.C.7, minutes {0,5,…,55}) — both 11/11 LIVE. A NEW RADIAL-DRAG verb: drag the analog hands (atan2 angle + snap, discrete setHour∈1..12/setMinute, coupled render 30H+0.5M / 6M), digital readout, answerType:'state'. #2 = an additive `minuteStep` config (30→#1 / 5→#2; setupTask+_snapMinute+keyboard only; #1 re-verified 11/11). build-gate `verify-clock-core.js` proves exact angles + discriminating grade per-coordinate scope; the **time idiom** is native-owned per locale — half-hour (toward-next-hour de/nl/sv/da/no/fi "halb/half/halv/puoli 8"=7:30; current-hour+half es/pt/fr/it) AND the harder 5-min (quarter-past/quarter-to, half-relative nl/Nordic "tien voor half tien"=9:20, Romance subtractive "ocho menos cuarto"=7:45, fi case-correct "kymmentä vaille puoli kymmentä"). a.m./p.m. deferred (not representable on a 12h analog SET). **E13 array/multiplication-readiness is OPENED** — NEW `array-core` (clean sibling, 0 protected-core lines), first activity "Build the Array" (2.OA.C.4) 11/11 LIVE: tap-to-fill an R×C grid → repeated-addition strip → keypad total; build-gate `verify-array-core.js` measures total=R×C + equal-addends; see [[project-activities-live-inventory]]. **E3 sort** is LIVE (2.G.A.1 + 1.G.A.1). E8 is now LIVE in all 5 facade locales es/it/pt/fr/fi; E4 match-pairs [5 activities ×11] + E12 place-value [3 activities ×11 = 33] engines are BUILT + live; **E14 fractions recognition family is BUILT on the E2 choice-board engine** — #1 "Equal Halves and Fourths" (1.G.A.3) + #2 "Same Size, Different Shape" (2.G.A.3 non-congruence), each **11/11 LIVE** (#2 closing `c2bb562c`); anchor-and-match + FRACTION_FIGURES wrapper layer, **0 protected-core lines**; `choice-board-activity.js?v=62`/`ACTIVITY_WRAPPER_VERSION='8.63'`; the active-partition facet **#3 (tap-to-partition) is DEFERRED — needs a new `fractions-core.js`**; full record [[project-e14-fractions-series]] + the per-locale fan-out doctrine §A.13.59 — see above + [[project-activities-live-inventory]].) See [[project-activities-master-queue]] for leverage ranking + queue triage.

**Variety mechanism (catalog-wide):** within a deck, the order of words/rounds is a fresh **per-session Fisher–Yates permutation** computed in `mini tools/lcs-shell.js getTask` (a new `Math.random` seed each mount, rebuilt only on pool-size change) — so the depth-pass pools (28-word syllable decks, ~18-item match-pairs, etc.) surface in a different order every visit without re-serving or skipping within a cycle. This is the variety surface the depth pass feeds.

### 20.3 Architecture summary
See [[project-activities-architecture]]. Key constraints: **shell+tool split** (`mini tools/lcs-shell.{css,js}` own chrome; tools declare a `tasks` array); **Direction A card design LOCKED** (cream `#FBF3E4` + teal `#146B5E` + coral `#F2784B`; Baloo 2 + Nunito; dual-shadow card max-width 720px); `ActivityIframe.tsx` postMessage auto-resize; activity route SSR + ISR 3600 + JSON-LD, **CC code NEVER in URL**, native-language slugs; **mini-tools served by nginx not Next** (`middleware.ts` carve-out); `CategoryNav.tsx` wraps decks+activities+manipulatives (NOT the 33 worksheet apps). Full detail → docs/claude-md/misc-detail.md.
### 20.4 Approval cadence

> 🛑 **VISUAL-QA DEFINITION-OF-DONE (operator-locked 2026-06-23, FOREVER — "create a workflow so visual discrepancies NEVER appear again"). An activity is NOT done until ALL FOUR hold, in order:** (1) **`node scripts/visual-qa-activity.js --activity=<id>` is GREEN across the FULL viewport sweep `320·360·412·768·1024·1366` × EVERY round** — measured gates **FITS** (lowest control bottom ≤ viewport → no cut-off, **at DESKTOP 768/1024 too, not just phone**), **no overflow**, **not tiny** (answer content ≥14px), **not sparse** (answer-card content ≥0.32 area / ≥0.45 width), **tap ≥44px**; (2) **the visual-critic agent reads the FULL screenshot sweep** (every width incl. desktop **768 AND 1024**) against the §A.13.55/14-point rubric — clean; (3) **I personally Read the desktop (768+1024) AND phone (360) renders myself** and confirm; (4) functional gates green + `git diff` = **0 protected-core / lcs-shell**. **ROOT CAUSE fixed:** defects shipped because I verified at ONE viewport (phone 360) while the operator views DESKTOP (~768), and the old gates only caught horizontal overflow — never cut-off-at-desktop / sparse / tiny. **Desktop is now a first-class verified viewport; sparse/tiny/cut-off are MEASURED, not eyeballed. NEVER move a gate threshold to pass** — fix the layout (or fix WHAT the gate measures if it catches decorative/chrome nodes, never the threshold). See §A.13.62, [[feedback-visual-qa-container-containment]].

See [[feedback-activities-approval-cadence]]. **The bar is NOT "tests pass + HTTP 200."** The bar is: **live render + the full-viewport-sweep screenshots (phone→desktop) + operator eyeball.** Empirical bugs that passed tests but were visually broken: blank pages, MIME 307→404 redirect chains, layout breaks at narrow viewports, COUNT readout showing the answer, badge overlapping the board, oversized blank card area beneath short activities. **No timer / score / SmartScore / streak / countdown anywhere — operator-locked.** Warm K-3 no-shame tone. **Mobile-layout gate is MANDATORY: every new/changed activity MUST pass `scripts/audit-activity-mobile.js` (all phone widths 280→768, empty+filled, 0 hard fails) before ship — see §A.13.55** (this replaces ad-hoc single-width spot checks for the "layout breaks at narrow viewports" + "oversized blank card" classes above). **Variety+shuffle gate is MANDATORY (the 5th workflow rule): every activity ships with ≥7 ORIGINAL distinct exercises + a post-pass ORDER-ONLY reshuffle (child never gets the same sequence twice) — default-on, OUT OF SPEC without it even when unmentioned; gate `scripts/audit-activity-variety.js`, see §A.13.60.**

**Mini-tools cp/deploy race hazard:** standalone Next.js build indexes the static `/mini-tools/` manifest at build time. New files MUST be cp'd to `/var/www/lcs-media/mini-tools/` BEFORE `deploy.sh` runs `npm run build`, OR the build sees a stale manifest. Safe pattern: single chain `git pull → cp → bash deploy.sh`.

### 20.5 Asset rules
See [[feedback-activities-asset-rules]]. Hard requirements:
- Images at `/image-library-webp/themes/<theme>/<noun>@2x.webp`
- `REFERENCE TRANSLATIONS/image-vocabulary.js` (§6) = authoritative for WHICH word; 1,263 noun keys × 11 locales × [singular, plural, gender]. NO phonics data. NEVER modified.
- **Color-only**. Exclude B&W themes.
- **B&W themes identified by LOCALIZED end-of-theme-name marker, NOT literal "BW"**: da:SH · de:SW · en:BW · es:BN · fi:MV · fr:NB · it:BN · nl:ZW · no:SH · pt:PB · sv:SV. Filter MUST be language-aware; naive "BW" match leaks B&W into 10 of 11 locales.
- **Ignore trailing numbers on filenames AND theme names** (`cat 2` → use image, label "cat"). Parsing order: strip trailing number → resolve vocab key; strip trailing number from theme → apply B&W filter (handle combined `animals bw 2`).
- Use existing localized article+plural data; don't generate.
- Phonics activities draw from `approved-words-<locale>.json` (the gated output of the safety pipeline) — direct reads from image-vocabulary.js bypass the gate and are FORBIDDEN.

### 20.6 Master activity queue + engine leverage
See [[project-activities-master-queue]]. Triage of ~4,920 instance-equivalents:
- **~240 buildable now** (existing E1+E2+E7)
- **~4,550 engine-blocked** (need E8/E9/E4/E12/E5-E6/E9-sw/E14/E3/E13/E10/E18)
- **~90 asset-blocked** (K.G.A.1 position-words is canonical; needs staged scene art)
- **~40 open-ended** (need pedagogical design before engineering)

Engine leverage (decreasing): **E2 (~600+) >> E7 (~200) > E4 (~120) > E12 (~80) > E5/E6 (~73) > E9 sight-word (~70) > E14 (~50) > E3 (~40) > E13 (~35) > E10 (~25) > E18 (~20).**

**Fill discipline:** batch-by-skill, operator reviews each set live, NOT mass-fill (thin-pages SEO risk + operator-attention-load risk). Theme-expansion held to LAST as small waves. Slug component-generator proposed (not built) — becomes load-bearing at 500+ scale.

### 20.7 Literacy engines + phonics safety pipeline
See [[project-phonics-safety-pipeline]]. 3 engines over a shared word-builder core: **E7** single-letter (EN) · **E8** Syllable Builder (es/it/pt/fr/fi LIVE, 28-word) · **E9** Sound-Chunk Builder (de/nl/sv/da/no LIVE, 28-word de 30). E2 covers letter-recognition / sight-words / initial-sound.

**Safety requirement (operator, non-negotiable):** a syllable/decoding error must be **structurally impossible to publish** — every break confirmed by ≥3 independent sources OR quarantine (source stack: TeX `hyphen` + in-repo rule-syllabifier + NST lexicons + Wiktionary IPA + `vocabulary-phonics.json` syl + per-locale curriculum chunk tables + DA quarantine regex).

**Per-language verdicts (LOCKED, verbatim):**
- **sv** — fully safe, no quarantine
- **no** — safe + ~30-60 kj/sj/skj quarantine (kj+sj distinct in K-1, awareness grade 2)
- **de** — safe + ~80-120 multigraph-onset quarantine (Augst & Dehn chunk table)
- **nl** — safe + ~200-300 multigraph quarantine; thinnest source coverage (Wiktionary 84% > 60% threshold)
- **da** — safe + 35-55% policy-managed-decoration rate; policy DECIDED orthographic syllables K-1 / phonemic-divergence awareness grade 2 (Elbro). The `da-quarantine.js` 5-criterion regex is DECORATION (`policy_managed:true`), NOT hard quarantine — K-1 strict uses the `policy_managed:false` pool (402/794 DA).
- **es/it/pt/fr/fi** — GREEN auto-gate, no concern

**No live per-word human review.** Output `output/approved-words-<locale>.json` (authoring SoT) + `quarantine-report.json`; read-only inputs image-vocabulary.js + vocabulary-phonics.json (NEVER touched). Gate evolution (v1.1 GREEN-locale authoritative-when-agreeing + per-locale rule fixes), live per-locale pool counts, adjacent-syllabifier audit verdicts, and the OPEN ~14 Nordic compound-seam backlog (the GREEN-widening prerequisite) → docs/claude-md/activities-detail.md (+ §A.13.57).

### 20.8 Parked decisions
See [[project-activities-parked]]:
- **K.G.A.1 position words** — asset-blocked (needs staged scene art OR port prepositions-app scene-composition logic). Operator-undecided.
- **"Demonstrate not touch the standard"** rule — early "Decompose 10" activity was REMOVED for failing this (anti-pattern). Before assigning a CC code, verify the activity directly INSTANTIATES the standard, not just touches its topic.
- **CC code assignment discipline** — only assign when activity directly instantiates the standard; flag uncertain, NEVER invent codes.
- **Hint-localization minor bug** — activity strand label (e.g., "Counting & Cardinality") renders in English regardless of page locale. Fold a fix into the next code touch in that area; not a standalone commission.

### 20.9 IMMEDIATE next action

> **[STATUS 2026-07-31 — THE CURRENT ACTIVE THRUST IS §23, the Premium Tools v4 program.]** Two v4 instruments are live (`#36 number-sieve`, `#37 arrow-strip`) and the next is **C1 The Draw Bag**. **"Build the next tool" resolves to §23.0, not to anything in this section.** Everything below is a **PAUSED BACKLOG**, resumable whenever the operator names it — nothing here is abandoned and nothing here is the default "continue". **⚠ EXCEPTION: "continue" / "switch to plan mode + continue" / "continue building the second batch of the Swedish activities" (in plan mode) resolves to the [ACTIVE — SWEDISH SECOND-BATCH FAN-OUT] block immediately below** — that is the live "continue" loop, NOT a paused backlog. (Two distinct triggers: "build the next tool" → §23; "continue" → the **Swedish** fan-out. ⚠ pt-BR / es / fr / nl / it are COMPLETE and de is PAUSED — none of them is the default "continue" any more.)

**[ACTIVE — SWEDISH SECOND-BATCH FAN-OUT · the current "continue" loop.]** The ~123-activity second-batch fan-out (the games-build-walk EN activities, fanned to each locale in the SAME #1..#123 order) is now on **Swedish**: nl / it / es / fr / pt-BR **COMPLETE** · de **PAUSED** (source chain exhausted at `fb423d5b`) · **sv ACTIVE — #1–#35 shipped (commit + push, NO deploy), sv prose 95, NEXT = #36 = `wren-question-window`** (question words L.K.1.d, de commit `3696f277`, which added a per-activity grade override).

**RECIPE per "continue":** ONE activity per plan-mode session → EnterPlanMode → find the next in order (`git rev-list --all --children | grep ^<prev-de-hash>` → child de commit → `git show --stat`) → **survey the engine, its protected core, its data pools and its three gate scripts FIRST** → convene a **2-agent native Swedish panel IN PARALLEL** (lågstadielärare / Lgr22 pedagogue + linguist / lexicographer) → write the plan file → ExitPlanMode → build **activity-layer ONLY** → full **§A.13.62 LOCAL DoD** → **commit + push, NO deploy** → append the record to `project_sv_secondbatch_fanout.md` and refresh the MEMORY.md pointer.

**⭐ WRITE THE PANEL BRIEF FROM THE ARTEFACT, NEVER FROM MEMORY OR A PLAN-FILE PARAPHRASE.** At sv #33 three of the panels’ headline "source defects" convicted English strings that do not exist in the file. Quote the real `strings` block, the real round data and the real measured numbers. ⚠⚠ **Panels file false catastrophes too — reproduce before acting:** at sv #34 one reported five locales 100% solvable by card position (it had read the core’s ordered `childView` and stopped one layer short of the activity’s `shuffle`), and at sv #35 a claimed `nl` string defect was simply not in the file. Equally, **a panel can be right where no gate can** — they have caught two-right-answer rounds, a standard that is one-third false in Swedish, and a picture that was not what its filename said.

**LOAD-BEARING SWEDISH DOCTRINE (each bought by a real defect):** rebuild-not-translate, **NEVER skip** — find the Swedish teaching point even for English-specific literacy. ⚠ **Lgr22 states *centralt innehåll* ONCE for the whole åk 1–3 band, so it CANNOT place a deck in a year** — argue from the shipped Swedish ladder, and never put a verbatim Lgr22 quotation in metadata (framework NAME only, §20.10). **STRAND:** vocabulary decks take `sv: 'Ord och begrepp'` (three shipped precedents — `sage-root-garden`, `olive-kind-of`, `roary-roar-meter`); grammar decks keep the default «Språkliga strukturer och normer» with **no override**. **GRADE is a per-activity panel call and may go BELOW a sibling** — sv #35 sits at åk 1 *beneath* the shipped åk-2 vocabulary deck because it demands less reading, not more. ⚠⚠ **«grupp» is UNUSABLE in Swedish copy** (it is the counting word in ≥5 shipped sv maths decks) — use «hör ihop» / «passar ihop» / «av samma slag», and ⚠ not «hör ihop» as a *headline* phrase, which is `sage-root-garden`’s own title. ⚠ **`\b`, `\w`, `[A-Za-z]` and `/^[A-Z]/` are ASCII-only** and silently wrong on å/ä/ö — use `(?<!\p{L})…(?!\p{L})` and `/^\p{Lu}/u`.

**⭐⭐ EVERY ENGINE THIS LOOP HAS TOUCHED SHIPPED WITH THE SAME FOUR HOLES — expect them and budget for them:** (1) the per-engine `verify-*-core.js` reads only `params.rounds`, the ENGLISH pool, leaving ~48 of 56 rounds ungated; (2) `local-test-*.js` hardcodes `?lang=en` and its `force()` silently no-ops on a miss (`if (at > 0)`), so a typo’d id re-tests round 0 and the run still reports PASS; (3) there is **no `scripts/visual-qa-phases/` driver**, so only the OPENING frame has ever been photographed, in one language; (4) `.<prefix>-sel` is `#F2784B`, byte-identical to `--lcs-accent` (the shell’s `.tryagain` ink), with **no post-Check marking at all**, so chosen / wrong / right are ONE colour. Retrofit all four as part of the build — they are the reason a "continue" session is a day’s work, not an hour’s.

**⭐ MEASUREMENT DISCIPLINE.** Build a **cue/bot suite** and run it over EVERY locale pool before accepting a deck — five decks in this loop were **94–100% solvable without reading the language**. ⚠ **A number identical across seven locales means the instrument is not measuring the locale** (it was reading the English filename). ⚠ **A gate that measures a conjunction one conjunct at a time is not measuring it** — at sv #34 two halves passed at 0.38 and 0.25 while their combination scored 68.8%. ⚠ **`positionBot` is an ARTEFACT wherever the activity shuffles in `setupTask`**; assert the RENDERED order in the local test instead. **Ratchets come from `--measure`, never invented** (wrong three times, always in the direction that fails a CORRECT deck), may only SHRINK, and **freeze WHICH locales may carry a row** — otherwise adding a row launders a regression. **Poison every assertion in BOTH directions with a control**, and expect a new gate to accuse correct data first.

**⚠⚠ PICTURE DECKS: OPEN EVERY IMAGE.** At sv #35 three of three opened were not what the filename said — `christmas/tree` was a fully decorated Christmas tree filed as the *plant* exemplar (live in 7 locales), `tree/oak` a generic broadleaf, and `fruits/plum` **a red apple**. Assert on disk that every `<themeDir>/<noun>@2x.webp` exists (a broken tile is hidden by an `onerror` and renders as a word over blank space) and that no B&W theme is referenced — ⚠ the B&W marker is **localized** (`BW`/`SW`/`BN`/`NB`/`ZW`/`SH`/`PB`/`MV`/`SV`), so matching the literal "bw" leaks B&W art into ten locales. Labels come from `image-vocabulary.js` (§20.5), lower-cased for Swedish.

**SCOPE, every time:** activity layer ONLY — **0 lines** to any `*-core.js` or `lcs-shell.{js,css}`, with `git diff --name-only` as the proof. ⚠ `frontend/public/mini-tools/` is a **gitignored STALE mirror — NEVER edit it; the source is `mini tools/`**. Never `git add .` — stage explicitly. Bump the html `?v=N` **and** `ACTIVITY_WRAPPER_VERSION` in the same commit (§A.13.42), and add the sv prose entry (`verify-activity-content-sv.js` counts it). **Commit + push, NO deploy** — the Swedish batch deploys only when every activity is complete. ⚠ But a "commit-no-deploy" batch ships on any later unrelated `deploy.sh`, so verify live state rather than trusting a deferred-deploy note.

**SoT = `memory/project_sv_secondbatch_fanout.md`** — the per-#N trap log; **READ IT EACH SESSION** — **plus the out-of-tree plan file `C:\Users\rkgen\.claude\plans\you-were-building-second-purrfect-snowflake.md`**, rewritten per activity.

**[PAUSED 2026-07-31 · was the active loop through 2026-07-01 — the GERMAN SECOND-BATCH FAN-OUT, ~30 of ~123 remaining.]** The active loop fans the ~123 EN-only lcs-shell activities (the games-build-walk output, deployed `12327ce5`) out to **German, ONE per plan-mode session** — operator says "continue" / "switch to plan mode + continue" → EnterPlanMode → 3-agent native German ensemble (linguist + Grundschule educator + SEO) → ExitPlanMode approval → build (activity-layer only) → full **§A.13.62 LOCAL DoD** → show local screenshots → operator approves → **commit + push, NO deploy**. **Through #93, ~30 remain.** ⚠ **The "deploy-once-at-end" batch is ALREADY OUT — verified live 2026-07-30, so do NOT plan a pending German batch deploy.** The #2–#93 commits went to production incidentally via the tool deploys' `git pull` + `deploy.sh`: sampled German activity pages return **200**, **1,260 `/de/activities/` URLs are in `/sitemap/8.xml`**, and a full md5 comparison of `mini tools/` against `/var/www/lcs-media/mini-tools/` showed **0 content differences across 667 files** (so no §20.4 cp step was stranded). Lesson: a "commit, NO deploy" batch does NOT stay undeployed — **any later `deploy.sh` for unrelated work carries the whole branch**, so verify live state rather than trusting a deferred-deploy note. **rebuild-not-translate + NEVER skip** (find the German teaching point for every activity, incl. English-specific literacy — the operator-locked rule). **Deploy-once-at-end:** all #2–#93 commits sit on `pivot/printable-business-toolkit` awaiting ONE batch `git pull` + cp + `deploy.sh` (§20.4). Reusable route `GRADE_OVERRIDE`/`STRAND_OVERRIDE` (K-cluster K-label: grade-K school-content → Klasse 1 unless content drives higher) + additive `strand-names.ts` entries per new CCSS strand + 0-core `kind`/`role`-graded engines. **SoT = `memory/project_german_secondbatch_fanout.md` (recipe + accumulated doctrine) + the out-of-tree plan file `C:\Users\rkgen\.claude\plans\the-previous-session-you-groovy-pie.md` (the #1–#93 blow-by-blow + per-activity ensemble rulings).**

**[STATUS 2026-06-25 — PRIOR loop (its designed INDEX is exhausted → SUPERSEDED by the German fan-out above; await an explicit prompt to resume).]** The (then-)ACTIVE loop built the designed games down **`game-designs/INDEX.md`** as **lcs-shell FREE activities** (the proven Games 47-53 pattern: a new `<name>-core.js`+`<name>-activity.js`+html+manifest, the only tracked edit = the `activities.ts MANIFEST_FILES` row, EN-only pilot). **The operator phrase "Good. Continue with the next activity" = build the LOWEST-numbered un-built (`approved`, not `BUILT`) INDEX entry**, one per trigger, each in its own plan-mode session: EnterPlanMode → gate-check the CCSS code is UNOWNED → read its `game-designs/<spec>.md` (already approved, all critic fixes baked) → plan → ExitPlanMode → build → the full **§A.13.62 DoD** (verify-core MEASURED + visual-qa 6-viewport sweep + probe + local-test + variety + personal Read 360/768/1024 + visual-critic CLEAN + git-diff 0 lcs-shell/shared-core) → close out (append character to `docs/character-art-spec.md`, mark BUILT in INDEX). **No deploy** (operator batches). **#47-53 BUILT; NEXT = #54 "Sprout's Patchwork Meadow" (3.MD.C.6 · area)** → `game-designs/area-01.md`. NOTE the `game-designs/*.md` specs read "premium `game-shell.js` / DESIGN-ONLY" — IGNORE that on this loop; the operator builds each LIVE as a lcs-shell activity. (The PAID premium-games program is a SEPARATE thrust, trigger "let's start building the games" — top AMENDMENT 2026-06-19.) Working-recall SoT = `memory/project_games_build_walk.md` + MEMORY.md. **Older standing backlog (NOT the active loop; await an explicit prompt):** the worksheet-hub initiative; E14 active-partition #3 (needs `fractions-core.js`); the E8/E9/E2/E12/E4 queue; the deferred-by-decision residuals below.

**[ARC CLOSED 2026-06-04] The variety + depth arc is complete — the residual is deferred-by-decision, not pending build.** The per-engine **depth pass** brought every activity pool to its ceiling (E8/E9 syllable decks at **28 words**, de + en at 30; per-engine deck depths + per-locale curation in [[project-activities-live-inventory]]). The **Nordic school-convention arc** (§A.13.57: sv surgical carve-out, da TeX-accepted) and **strand-name localization** (all 11 locales on national-curriculum domains, §20.10) also shipped. Variety surfaces via the §20.2 per-session Fisher–Yates reshuffle.

**Residual = DEFERRED-BY-DECISION (record so it is not mistaken for unfinished build work):**
- **fr mute-e convention review** — French oral syllable-clapping (CP conscience phonologique) does NOT count the final mute-e (`lune`=1, `ba-nane`=2), but the shipped pipeline uses *syllabes écrites* (mute-e counted) across the gate, the live fr deck, and all 11 locales' established treatment. Filed for a deliberate wrong-for-purpose ruling + pipeline-wide scope assessment (parallel to the sv typographic-vs-sound-out finding); switching fr alone de-harmonizes it. NOT folded into a depth task.
- **cross-locale oral-syllable-pedagogy convention audit** (candidate standalone initiative) — the written-vs-oral / typographic-vs-sound-out through-line keeps surfacing (sv resolved via carve-out, fr flagged, da TeX-accepted). **Not every locale's established split convention has been audited against the activity's oral-clapping pedagogy** — this is known, deliberately-deferred territory, not an oversight.
- **Nordic seam root-fix / GREEN-widening** (§A.13.57) — hardening sv's compound-seam handling is the prerequisite to any future GREEN move.
- **optional PDF quality pass** (§17.8.20) — footer-backlink / filename / compression; reviewed + KEPT noindex; not yet commissioned.

**Do not jump ahead. Await the next prompt from PM Claude.**

### 20.10 National-framework localization of the activity layer (2026-05-31)

The non-EN **activity layer** cites each locale's **national curriculum framework NAME** instead of "Common Core" — **name only, no national code**. EN is unchanged ("Common Core <code>"). **Decks stay on Common Core** (separate future commission; do NOT touch deck SEO for this). Rationale: Common Core is US-specific; DE/FR/Nordic/NL/Romance teachers use their own national curricula.

**The CCSS code is RETAINED as the machine/SEO anchor** — only the human-facing framework *name* is localized. The code lives on at JSON-LD `educationalAlignment.targetName`, the `/standards/<code>` hub (a deliberate CCSS-code search surface), the manifest `alignment.code`, and the teacher chip.

**Framework name SoT = two code maps** (lexicon per §A.13.49): `EDUCATIONAL_FRAMEWORK_BY_LOCALE` in `frontend/app/[locale]/activities/[slug]/page.tsx` + `FRAMEWORK_BY_LOCALE` in `frontend/app/[locale]/standards/[code]/page.tsx`. **Tech-debt:** these duplicate the same lexicon — dedupe to one shared const at next touch (read-from-SoT precedence, §10.4).

**Surfaces localized (5):** (1) activity-route JSON-LD `educationalFramework`; (2) activities-landing `pageIntro`/`metaDescription` (`activities/page.tsx LANDING_STRINGS`); (3) body templates `frontend/messages/activity-content/<10 non-EN>.json` (dropped `{code}`); (4) manifest `page_intro` clauses in `mini tools/*-activities.json`; (5) standards-hub `standardsPage`+FAQ in `frontend/messages/<10 non-EN>.json` + standards JSON-LD.

**Why the standards hub had to change too (flight-data bleed):** `NextIntlClientProvider` serializes the *entire* locale message set into every page's RSC flight-data, so the `standardsPage` "Common Core" strings leaked onto activity pages even though they render only on the hub. Localizing the standards namespace cleared BOTH. Future rule: a "framework name" change in messages must sweep the standards namespace, not just activity-content.

**Verification:** `node scripts/audit-activity-pages.js` + per-locale `curl … | grep -c "Common Core"` (expect 0 for the 10 non-EN, >0 for en). Verified live 2026-05-31. Commits `fe15a60b` (route + landing + manifests + 9 body templates) · `f76588ad` (pt body template) · `adb1a976` (standards hub, `[NSR-FLAG]`). **Pending polish (flagged, not blocking):** fr "au Programmes officiels"→"aux programmes officiels", it "al Indicazioni nazionali"→"alle Indicazioni"; Nordic sv/da/no/fi light native NSR.

**Companion — strand/DOMAIN-name localization (2026-06).** Beyond the framework NAME, the per-activity strand/DOMAIN name (the CCSS domain rendered in the teacher chip + JSON-LD `teaches`/`targetDescription` + `whatsInsideStrand` + byStrand prose, e.g. "Counting & Cardinality") is now localized to each locale's **national-curriculum domain name** across **all 11 locales** via `frontend/lib/seo/strand-names.ts` (`STRAND_NAMES` + `localizeStrand`). Commits `f049e150` (byStrand prose + chip for de/fr/nl/sv/da/no/fi) + `87196795` (es/it/pt → national-curriculum domains). Several CCSS strands legitimately **collapse onto one national domain** per locale (es Counting/Operations/Base-Ten → "Sentido numérico"; it → "Numeri"; pt → "Números") — §17.4.3 descriptor pattern. **byStrand / chip / JSON-LD English-strand leak = 0 catalog-wide** (`audit-activity-pages.js` 266/266 pass). The **CCSS code is preserved** as the machine/SEO identifier (JSON-LD `targetName` + the `/standards/<code>` hub). Cross-ref §A.13.54 (strand-names is leak-guard for new activities) + §A.13.56.

---

## 21. Content Publishing SEO Standard (standing doctrine)

**The platform's content is published in waves of the SAME few types** — decks, interactive worksheets, activities, tools. The full SEO treatment for each type is **already automatic by construction** (template-derived, not per-item authored). This section is the standing contract so that "publish these X" implies the entire treatment **without the operator ever re-stating it**.

### 21.0 The standing trigger (also in §10.4)

> When the operator says **publish / add new decks, interactive worksheets, activities, or tools**, the FULL SEO treatment is implied and non-negotiable. **NEVER ask** whether to make it indexable, write alt-text, emit JSON-LD, declare hreflang, author per-locale titles/metadescriptions, or add it to the sitemap. Execute the per-type standard below automatically, then run the per-type verification.

Corollary: the heavy SEO work needs **no per-item authoring**. Per-locale titles, descriptions, and alt-text are **derived** from manifests + shared i18n tables + `image-vocabulary.js`. Employing native-expert linguists per item is **wrong** — it's needed only for a new TYPE or new LOCALE (§21.3).

### 21.1 What is automatic per type (do NOT rebuild — just run it)
Per-type SEO is automatic by construction: **deck/interactive-worksheet** (self-contained `deck.html`; template title/desc + alt-text from `image-vocabulary.js`; `LearningResource`+`ImageObject` JSON-LD; cross-locale hreflang; sitemap shards 0/1), **activity** (SSR `/[locale]/activities/<slug>/`; prose + `LearningResource`+`FAQPage`+`educationalAlignment`; shard 3), **tool** (SSR `/[locale]/tools/<slug>/`; `LearningResource:Manipulative`; shard 3). The hreflang map is a single SoT at `frontend/lib/seo/hreflang.ts` (`HREFLANG_MAP`; pt→pt-BR; x-default→en) — never re-inline. Full per-type table → docs/claude-md/misc-detail.md.
### 21.2 What I run automatically on "publish decks" (the formerly-manual steps)

Decks are the one type with post-publish finalization steps. **`scripts/publish-cli/publish-wave.js` is THE entry point** — it runs all 9 so none is ever forgotten. The flow is one-command even for wordy non-EN waves (fr/it/pt/de/nl/sv/da/no/fi):

0. **Pre-flight** — §A.14.8 manifest theme reconciliation (`rewrite-manifest-theme.js --dry-run --themeless-ok --fail-on-rewrite`). Never auto-mutates. `--themeless-ok` waves legitimately-themeless decks (cryptogram = text-decode, no images → new `skip-themeless` class) through instead of false-halting; `--fail-on-rewrite` HALTs on recoverable theme-emit defects so the operator salvages BEFORE STEP 1 (which rebuilds SEO from `manifest.theme`). `halt-ambiguous` / `halt-seometa-unmatched` / corruption still halt.
1. **Preband** — `preband-staged-descriptions.js` (commit `58e4aaca`). Pre-publish re-band of the staged ZIPs' SEO `<head>`: descriptions into the 120-170 band (wordy locales overflow publish-bulk's 170-char `DESCRIPTION_LENGTH_TOO_LONG` HALT — the app-gen path emits the unbanded placeholder description by design per §17.8.5; banding is the retrofit's job) + `variant_id` title disambiguation (the catalog title engine drops `variant_id`, colliding same-(type,theme,level) siblings; `TITLE_NON_UNIQUE` is a HALT). Preserves `__CANONICAL_URL__`. **Runs for ALL waves** (keeps fresh app output consistent with the republish-seo'd catalog); idempotent; makes a `.preband-backup`. Dry-run = preview (no mutation).
2. **Publish** — `index.js publish-bulk --confirm` (its own dry-run + §15.16 + §17.8.17 HALT gates; native slug, canonical, OG, JSON-LD, title/desc hashes emitted here).
3. **OG images** — `regenerate-og-images.js --locales=<wave>` (two-column composite + XMP, §17.8.19).
4. **Alt-text** — `rewrite-deck-html-alt-text.js --confirm --locales=<wave>` (worksheet `alt` + app `aria-label` + deckend-thumb alts; the 29 apps emit empty body alt — this is the "alt-text SEO commission 2026-05-27" retrofit, never folded into the apps). Idempotent; preserves the hreflang block. ⚠ Writes a `deck.html.bak.alt-text-retrofit` beside every deck it touches — expired after 14 d by `housekeeping.sh` (§A.14.12); 52 GB of them had accumulated by 2026-09-11.
5. **End-links** — `inject-deck-end-topic-links.js --locale=<each wave locale>` (non-rewrite). Backfills the localized end-of-deck "Want more?" topic-links `<aside class="lcs-end-deck">` on any deck missing it so EVERY deck — not just EN — carries per-locale internal links opening that language's pages (§16.5 / §17.8.2). Idempotent (decks that already baked it are skipped). The "Browse all worksheets" link targets `/<locale>/worksheets` (the hub), not the locale root. Runs BEFORE hreflang so the hreflang block stays last in `<head>`.
6. **Embed-hide** — `inject-embed-hide-style.js --locale=<each wave locale>`. Injects a marker-guarded `<style id="lcs-embed-hide">` keyed on `body.lcs-embedded` so the in-deck internal link sections (`.lcs-end-deck` + `.lcs-deckend-suggestions`) do NOT render when the deck loads inside an embed iframe (they stay on the standalone page — SEO links preserved). Idempotent; inserts at the top of `<head>`.
6c/6d. **Site chrome + deck actions** — `inject-deck-site-chrome.js --locale=<each>` (header/footer, SoT `scripts/lib/site-chrome.js`) then `inject-deck-actions.js --locale=<each>` (2026-09-20: the localized **[Download PDF] [Answer key] [Make your own]** strip under every interactive deck's title bar; SoT `scripts/lib/deck-actions.js`, strings `deckActions.*` ×11; PDF/answer-key via the metered `/api/quota/dl` proxy, "Make your own" → `/<loc>/tools/<maker-slug>`; answer-key only when the file exists, maker only when the locale has the slug; printable-only decks skipped; hidden in print / embed / landscape-compact). Both are the FORWARD path — no emitter in `catalog-export.js`. Gates: `deck-actions.test.js` (deploy.sh) + `verify-deck-actions.js --poison`.
7. **Hreflang** — `populate-and-inject-hreflang.js --confirm --locales=<ALL 11>` (cross-locale siblings span every locale; the orchestrator always passes the full 11-locale set — passing only the wave locale is a no-op).
8. **Audit** — `audit-deck-html.js --locales=<wave>` (invariants, §A.14.9).

Invocation (Hetzner, env loaded):
```
node scripts/publish-cli/publish-wave.js <staging-folder> --locales=<csv> --confirm
```
Without `--confirm` it previews the whole wave (dry-run) and **mutates nothing** — STEP 1 preband runs in preview, so publish-bulk's dry-run runs on un-prebanded ZIPs and any `DESCRIPTION_LENGTH_TOO_LONG` / `TITLE_NON_UNIQUE` it reports is EXPECTED (auto-fixed by preband under `--confirm`). Escape hatches: `--skip-preflight` / `--skip-preband` / `--skip-alt-text` / `--skip-audit` / `--no-db-check`. **Pre-flight on the staging dir is non-recursive — flatten any per-app subfolders first.** Origin: long-locale fold 2026-05-30 (the fr wave exposed the gaps); see [[long-locale-wave-publish-gaps]] memory + §A.14.8.

Activities + tools have **no** post-publish finalization — adding a manifest row / content-file entry is the whole publish. After deploy, run the verifier (§21.4).

### 21.3 Native-expert-linguist trigger (when per-locale authoring IS needed)

Per-locale **content/i18n authoring** (not per-item — the items are template-derived) is required ONLY when introducing:
- a **new content TYPE** (its one-time i18n tables, prose templates, JSON-LD shape, route, sitemap shard wiring), or
- a **new LOCALE** (its slot in every shared table + `tool-content`/`*-activities.json`/taxonomy maps).

In those cases, automatically employ the **§A.13.48 native-expert-ensemble-per-locale discipline** (3-agent native ensemble: linguist + marketing + K-3 educator, plan-mode per locale) and the §A.13.49 curriculum-framework squiggle table. Do **not** invoke this for ordinary content waves of an existing type in existing locales.

### 21.4 Verification standard (run after every publish/deploy)
Deck → `audit-deck-html.js` (auto via publish-wave) + live curl spot-check. Activity → **`visual-qa-activity.js` (§A.13.62 — the full-viewport-sweep DESKTOP-first visual DoD, MANDATORY)** + `audit-activity-pages.js` + `audit-activity-mobile.js` (§A.13.55) + `audit-activity-variety.js` (§A.13.60 — ≥7 originals + post-pass reshuffle). Tool → `audit-tool-pages.js` (33/33). Mind Cloudflare 5-min TTL (§15.8) before the edge reflects new bytes. Full table → docs/claude-md/misc-detail.md.

⭐ **SETTINGS — `audit-settings-efficacy.js`, whenever a surface with a settings drawer is touched.** The `--contract-only` half is browser-free and wired into `deploy.sh`; the runtime half (`--all`, `--all-activities`, `--tool=`, `--activity=`) is a dev run. ⚠⚠ **A CHIP THAT HIGHLIGHTS ITSELF PASSES EVERY OTHER GATE WE HAVE**: `buildDrawer()` appends the drawer INSIDE `.lcs-app` (`lcs-shell.js:587`), so `audit-tool-control-liveness`’s `.lcs-app`-scoped signature scores a dead option as “the world changed” — demonstrated mechanically by `--poison=drawer-scope`, which flips ten-frame’s two genuinely dead settings to LIVE. A static “declared key never referenced” scan is equally blind: **0 findings across all 53 settings-bearing files against a live defect**, because the key IS referenced, inside a function an override shadows. ⚠ Three channels would let such a gate mark its own homework and are excluded by construction — the drawer subtree; `localStorage` (~40 of 53 tools `_saveStore()` from `onSettings`, so storage moves on EVERY commit whatever the consequence); and `tool.render()`, which the shell calls unconditionally, held off by a **null transition** control that re-commits the value a field already has and requires two identical runs before crediting anything. Verdicts LIVE / DEAD / **REVERTED** (it applied, then the next task overwrote it) / UNPROVEN. ⚠ Expect it to accuse correct tools first — it did so seven times, and every one was fixed by changing WHAT is measured, never the rule. Full record: [[project-settings-efficacy-gate]].
### 21.5 Hand-maintained sync points (the only places adding content touches code)
Hreflang map + `LIVE_TOOL_SLUGS` are auto-derived. Remaining hand-maintained: **new theme** → `topics-taxonomy.json` (§16.5.1); **new noun** → `image-vocabulary.js` (operator-approved §10.3); **new activity** → a row in `mini-tools/*-activities.json`; **new activity ENGINE** → register its `<engine>-activities.json` in `frontend/lib/activities.ts MANIFEST_FILES` (the hardcoded loader list); **new locale** → §21.3 native-ensemble + every shared table. Detail → docs/claude-md/misc-detail.md.

**New TOOL = 5 points, all inside the build commit** (§23.5; the earlier one-line form of this entry named only two of them and omitted the one that breaks production):
1. `frontend/config/live-tool-slugs.ts` → `TOOL_KEYS` — ⚠ **miss this and ALL ELEVEN LOCALES RETURN 410**, because `/tools/*` is a seller-era teardown and `LIVE_TOOL_SLUGS` is the carve-out. This is the single most dangerous omission in the whole registration.
2. `frontend/lib/seo/tool-content.ts` → 4 edits (`TOOL_KEYS`, `TOOL_MINI_URL`, `TOOL_ACTIVITY_PREFIX`, the `ToolContentFile` interface member).
3. `frontend/app/[locale]/tools/[tool]/page.tsx` → `TOOL_WRAPPER_VERSION` bump — ⚠ **the one non-idempotent step; guard it on a state that IS stable** or a second `register-` run double-bumps it.
4. `frontend/lib/manipulatives.ts` → the hub card (11-locale title / tagline / description).
5. 11 × `frontend/messages/tool-content/<locale>.json` → one `ToolEntry` before `labels`, native slug matching `/^[a-z0-9-]+$/` (⚠ da folds `ø`→`oe`, no folds `ø`→`o`, so the two never collide).

6. `frontend/lib/tool-categories.ts` → `TOOL_CATEGORY` — ⚠ **omission does not error.** `toolCategory()` falls back to `'number'`, so the tool renders in the WRONG hub section forever. `draw-bag` (a chance instrument) sat under "Numbers & Counting".
7. **the hub thumbnail** — `node scripts/generate-tool-previews.js --only=<key>` (add a `SEEDS` entry FIRST if the board is empty at rest, so the card shows the apparatus in use), then **scp the webp to `/var/www/lcs-media/mini-tools/tool-previews/` BEFORE `deploy.sh`** (§20.4). ⚠ **Omission does not error either** — the card silently falls back to a generic "plus over minus" glyph. This is what the operator saw on #38.

Write a `scripts/register-<tool>.js` that does points 1-5 and is **idempotent** — a second run must report every point as already done. Points 6-7 are hand steps (6 is one line; 7 produces a gitignored artifact that travels by scp, not git).

⭐ **All seven are enforced by `scripts/preflight-tool-registration.js`, wired into `deploy.sh`** — 7 checks × every tool key, each poison-tested on every run, with the preview check self-disabling where no previews exist. Points 6 and 7 were missing from this list until #38 shipped without them, and **both degrade silently**, which is exactly why the gate exists rather than a longer checklist. Its `KNOWN_GAPS` set is a ratchet that may only shrink (currently one entry: `heart-words` has no `fi` landing copy — 41 tool entries in `fi.json` against 42 in `en.json`).

**MANIFEST_FILES registration is a BUILD-FAILING preflight gate, not a doc note.** E3 #1 deployed its iframe fine but 404'd EVERY locale because its engine manifest was never added to `MANIFEST_FILES` — caught only at deploy, fixed in `54b9a4dc`. `scripts/preflight-activity-routes.js` makes the class structurally unshippable: it FAILS the build when (A) any `*-activities.json` on disk is NOT in `MANIFEST_FILES` (the 54b9a4dc class — all routes 404), or (B) a declared slug is empty / non-url-safe / DUPLICATED across the merged set (resolveActivitySlug returns the FIRST match, silently 404ing the loser). It does NOT require all 11 locales (E7/E8/E9 are locale-scoped by design, §20.2); pass `--all-locales=<id,…>` to assert a specific culture-neutral coordinate ships 11/11. **Run it before every mini-tools deploy** — reusing an already-registered engine (E3 #2's `sort-bins`) still runs the preflight to confirm route-resolution, never assumes it.
### 21.8 ⭐ SEO infrastructure invariants (2026-07-31 audit)

Four defects found by a full re-audit, each now fixed and each with a standing rule.

**A. `x-default` is emitted ONLY when an English URL exists — else OMITTED.**
`buildHreflangAlternates` used to fall back to the first available locale, so a cluster with
no English member declared some arbitrary locale the worldwide default (measured: ~42% of
sampled landings — a Swedish page naming SPANISH, a Norwegian naming DANISH). ⚠ **The function
is DUPLICATED**: `frontend/lib/seo/hreflang.ts` AND a hand-copied port in
`scripts/seo-landing/render-landing-html.js` (which is what actually renders the 30,078 static
landings). Fixing only the TS one changes nothing on the live site — the deploy ran and the
offenders were unchanged. Keep both in sync; `app/sitemap.ts` and `deck-sitemap-hreflang.ts`
follow the same en-or-omit rule.

**B. Never `access_log off` on an indexable surface.** 23 such directives sat on the landings
and deck blocks, so `/<loc>/worksheets/<slug>` showed **zero 200s in 15 days** — a successful
landing serve could not appear in the log. This invalidated the premise behind the robots.txt
prefix blocks ("the landings received ZERO fetches" was a logging artifact). Restored by
`patch-nginx-seo-logging.py`, which also adds the `lcs_seo` format carrying
`$http_cf_connecting_ip` — without it every `$remote_addr` is a Cloudflare edge and Googlebot
cannot be verified (≥6.8% of Googlebot-UA hits were forged credential probes). ⚠ The standing
rule *"re-measure from nginx logs before ANY SEO claim"* was unsatisfiable until this landed.

**C. The teardown 410s must be re-checked whenever the product renames a surface.**
`/worksheets` entered the teardown 2026-03-04 as a seller prefix; the June pivot made it the
flagship, and the rule stayed — so bare `/worksheets` and the locale-less form of all 30,078
landings answered *410 Gone*, cached 24h. Same for `/tools/<slug>`. Now 301 → `/en/…`, with
`/tools` still CONDITIONAL on `LIVE_TOOL_SLUGS` so genuine seller slugs (`profit-hub`,
`kdp-royalty-calculator`, …) keep their 410.

**D. A `searchParams` read silently overrides `export const revalidate`.** It forces dynamic
rendering and Next then defaults to `no-store` — 6,164 indexable URLs (topics, intersections,
activities, tools/makers, standards, hubs, locale roots) were uncacheable while declaring ISR.
Fixed at the edge by `patch-nginx-hub-cache.py` (300s public). Verify anonymous byte-identity
and zero session/cookie reads before caching any route this way; `/pricing` and `/auth/*` stay
excluded.

**E. ⭐ hreflang has THREE equivalent declaration channels — HTML, HTTP header, and the
SITEMAP.** Deck hreflang is declared in sitemap shards 0/1 (`lib/seo/deck-sitemap-hreflang.ts`):
measured 4,014 of 9,752 deck URLs carrying real reciprocal multi-locale clusters, the rest
honest singletons. **It is COMPLETE — do not "retrofit" on-page tags onto decks**; that is a
9,752-file rewrite for zero signal gain. An audit that greps deck.html and reports "no
hreflang" has checked one channel out of three. I made exactly that error on 2026-07-31,
repeating an agent's HTML-only finding without verifying it.

**F. ⭐⭐ A DOC IS NOT A FACT — and least of all a doc we wrote ourselves.** The same session
that argued hreflang repair is precisely what §21.5a sanctions (the justification for the
x-default fix) then cited that same freeze to defer a hreflang task — a task that on
measurement did not exist. **Measure before you defer.** §21.5a, this file, and the memory
files are all self-authored; when one of them conflicts with a thirty-second `curl` or SQL
count, the measurement wins and the doc gets corrected. Operator ruling, verbatim: *"Take
only the hard facts as reference, not documentation."*

**Two nginx traps, each bought by a failed `nginx -t`:**
- A **bare `{n}` quantifier in a `location` regex must be QUOTED** — nginx's config parser
  treats `{`/`}` as block delimiters and truncates the pattern.
- **Anchor an inserted directive on the block it must affect**, not on the first plausible
  match. Anchoring `access_log` on the first `server_name` put it in the port-80 redirect
  block, where it applied to nothing — `nginx -t` passed and the patch reported success.

**Blog / robots.txt trade-off (operator decision 2026-07-31: document, do not act).** The
May-1 wave 410'd `/blog` (100+ posts) wholesale and robots.txt now `Disallow: /blog`. Those
are **mutually exclusive with equity recovery**: a Disallow means Google cannot see a 301 map
if one is ever built. Un-blocking also re-spends crawl budget on a dead prefix during the
shortfall. Decide deliberately; do not 301-map behind a live Disallow.

### 21.5a 🧊 CHURN FREEZE (2026-07-10 → ~2026-09-01, forensic-audit remediation)

**NO mass rewrites of titles, meta descriptions, canonicals, slugs, or URL structure until
~2026-09-01 without explicit operator sign-off.** The forensic audit
(`docs/audit-results/seo-forensic-audit-2026-07-10.md`) established that every full-corpus
rewrite since 2026-05-26 (two title overhauls, canonical mass-repoint, 3-6× deck.html churn)
restarted Google's re-evaluation clock and deepened/extended the traffic crash. Recovery
requires SIGNAL STABILITY. Additive content (new decks/landings/activities/hubs) is fine;
mutating the identity or metadata of EXISTING indexed pages is not. The 2026-07-10
remediation scripts (`reconcile-deck-canonicals.js`, `strip-deck-hreflang.js`) are the
sanctioned exception (they REPAIR broken signals to a stable state).

### 21.6 Worksheet-app SEO chrome

The 29 worksheet generators emit deck.html SEO chrome via the content-locale-direct `_seoT` helper (§A.13.46), never per-app `_t`, so generated decks carry correct per-locale SEO regardless of operator UI language. Any new app port or SEO-emission refactor uses the `_seoT` shape verbatim.

Origin: Content Publishing SEO Standardization arc 2026-05-30 (hreflang SoT + auto-derived LIVE_TOOL_SLUGS + tool-page guardrail + publish-wave orchestrator + this doctrine).

### 21.7 ⭐ Indexable-route rule (BUILD-FAILING gate)

> **Any new route or static HTML file that returns `text/html` must, before merge, declare either a `<link rel="canonical">` or a `<meta name="robots">` directive. Utility surfaces, embeds, iframe targets, and app shells default to `noindex, follow`. A route with neither tag is a build failure.**

Enforced by **`scripts/preflight-indexable-routes.js`**, wired into `deploy.sh` next to the hreflang parity guard (exit 1 = deploy aborts). It checks (A) every `frontend/public/**/*.html` and (B) every `frontend/app/**/page.tsx`.

- **An nginx `X-Robots-Tag` SATISFIES the rule** — this project genuinely enforces directives at the header layer (`/mini-tools/`, deck PDFs), and a header directive is equivalent to the meta tag for every crawler. Covered prefixes live in `NGINX_COVERED`, each naming the patch script that installs the block so a dropped nginx rebuild is traceable.
- **The root layout does NOT count as coverage** for (B). It always exports site-wide metadata, so counting it made the check incapable of failing — a poison-test caught that on the first version. Root metadata also cannot express a per-route canonical, and its default is `index, follow`, which is precisely how `/upload`, `/en/test` and `/en/test-simple` became live indexable pages.
- **`KNOWN_UNGATED` is a ratchet baseline, not approval.** 30 surfaces already ungated at introduction (2026-07-31) are frozen there so the gate fails only on NEW ones. **The list may only shrink — never add an entry to make a build pass.** The 17 static entries (debug/test/content-manager HTML) are live 200s with no directive today and want an operator decision (noindex vs delete vs nginx header); §A.3 marks `user-control.html` + `homepage-content-manager.html` immutable, so an nginx header is the likely route.
- **Poison-test any gate before trusting it** (§A.13 discipline, and MEMORY "verify rendered not source"): prove it FAILS on a synthetic violation, per check, before wiring it in.

---

## 22. SEO / Landing-Page Program — tier-3 deck landing pages (2026-06; ✅ ALL 11 LOCALES COMPLETE)

> **⚠ STATUS CORRECTION 2026-07-31.** The per-locale "NEXT = …" pointers scattered through
> §22.2 ("next = es"), §22.3 ("next = `es`") and §22.5 ("`nl` NEXT") are **STALE and mutually
> contradictory** — they were ~6 weeks out of date. All 11 locales shipped; **30,078 landings
> are live on disk** (verified by census). Ignore every "NEXT locale" line below; the fan-out
> is done. `cryptogram` remains the one proven-unlandable type. The still-open forks named in
> §22.2/§22.4/§22.5 (tracing/handwriting deck PRODUCTION, `/en/topic/sudoku` 404) are real;
> the "fi = 29 seed decks" claim is NOT — fi has ~3,814 published decks (§A.13.22: never
> state catalog counts without a DB count).


A multi-commission program building **tier-3 deck landing pages** to fix the thin/orphan `deck.html` surface: a crawl graph **hub → landing → asset**. New SSR route **`/[locale]/worksheets/[slug]`** sits between the topic hubs and the nginx-served `deck.html` assets. **Full blow-by-blow record + every ruling = the plan file `C:\Users\rkgen\.claude\plans\commission-to-cc-structured-hollerith.md`** (Phases 1–5 + Fan-out Planning Parts 1–3 + Wave-1 Execution). Memory: [[seo-landing-page-program]].

**STATUS (2026-06-08):** 🏁 **THE EN ARC IS COMPLETE — pilot + Waves 1, 1b, 2, 3, 4, 5, 6, 7, 8 LIVE + verified + CLOSED; 1812 EN landings.** The 8 waves cover two subjects (math + ELA) across four grade bands (Preschool/K/Gr1/Gr2), every CCSS strand + the consolidated readiness class, three alignment shapes, the proven-durable first live-query hub change (the picture-sort de-orphan, Wave 5), and a similarity discipline that held through every coupled slice / grade boundary / natural-floor / constraint-bound-floor case without a gate failure surviving to ship. Per-wave counts, commits, and the blow-by-blow are in the plan file + [[project-seo-landing-page-program]]; the durable doctrine each wave produced is folded into §22.1 below. **Total live EN: 1812.**

**🏁 3 LOCALES COMPLETE + KEYWORD-RE-KEYED (CLOSED 2026-06-11) — es/en/de done on BOTH controllable axes.** Every deck type landed AND every title+meta keyword-re-keyed to harvested demand: **es 1927 (`c0eb3650`) / en 2005 (`d3cff15f`) / de 1972 (`f1bd2550`) = ~5,904 pages, 0 dup-titles per locale.** The **reopened-5** (deck types deferred during the wave build) closed per locale: math-worksheet (per-deck band re-grade), word-scramble, wordsearch, treasure-hunt LANDED; **cryptogram = proven themeless wall (UNLANDED)**. treasure-hunt app-bug (v32 wrote one theme for all decks) recovered by reading rendered thumbnails for es+en; de manifest was clean. The **keyword re-key** (locked locale patterns, honest-fit-gated qualifiers, the `rekey-{es,en,de}-titles.js` engines) = **§22.4**. de fan-out machinery/doctrine (3-band re-grade, picture-domain→readiness classifier, locale-agnostic de-orphan, config-driven `gen-de-readiness`) proven on the complete de locale — §22.3.

**🏁 8-LOCALE ROLLOUT HAS BEGUN — `sv` COMPLETE (the lead Nordic locale; 27 types / 2478 landings live; 2026-06-12).** The remaining-8 fan-out (§22.5) is no longer "operator's call—don't auto-open"; the operator ruled the sequence + ledger-locked + greenlit sv, which shipped in full (cryptogram proven-unlandable; math-worksheet removed). **NEXT = `nl`** (its own ledger-lock + autonomous fan, per §22.5). Both novel render surfaces sv flushed (Nordic definiteness engine `sv-render.js`; CARRIES range-led/band-split) are proven live + reusable. The per-locale fan playbook + the sv ledger-lock rulings + the deploy gotchas = **§22.5**.
**NEXT (operator-greenlit sequence; §22.5):** `nl` is the active next locale. Other open forks (still operator's call): **tracing/handwriting deck-PRODUCTION** (grafomotricidad / Schwungübungen / tracing — 3-locale-validated demand; a deck-creation product decision, NOT a landing task — the writing/drawing-lines apps are PDF-only) + the **fi deck-catalog gap** (fi = 29 seed decks; needs a ~3,000-deck `publish-wave` before any fi landing fan — escalated, not sequenced). **Carry-forward (browse-hub, NOT a landing-program task):** `/en/topic/sudoku` 404 (§22.2; confirmed per-axis-key, not systemic).

**TRUE INVENTORY = ≈22,419** generable, valid, correctly-levelable landing coordinates (NOT the 24,494 coordinate count, NOT the 28,562 deck-asset count — the headline figures were never the generable number). Per-locale net level buckets: plan file P3.a.

### 22.1 Locked decisions (do NOT re-litigate; the plan file holds the reasoning)
- **Canonical = option (b):** the landing self-canonicals (Next SSR `generateMetadata`); each `deck.html` repoints its baked `__CANONICAL_URL__` → its landing via string-substitution — **NO nginx change**. ~~PDFs stay `noindex` (§17.8.20).~~ **REVERSED — printable PDFs are INDEXABLE** (§17.8.20 was reversed 2026-06-20; the blanket PDF noindex was a primary cause of the May crash). Today: printables indexable + 30d cache; **answer-key** PDFs noindexed; a narrow EN addition/subtraction printable canary is live and **unadjudicated**. NEVER run `patch-nginx-pdf-noindex.py`. Deck assets no longer all leave the sitemap either — shards 0/1 carry the ~9,752 landing-LESS decks, which are self-canonical and their own only indexable surface.
- **Hub→landing = "landing-existence-conditional repoint" — the UNIVERSAL hub-mutation mechanism for every wave.** `deckLinkFor` points a deck card at `/worksheets/<landing>` IFF a published landing exists for that deck (reverse map `landingSlugForDeck` in `frontend/lib/seo/landing-content.ts`, built from `en.json` `canonicalDeckSlug` + `collapseSiblings`), else keeps `/decks/<slug>/`. This **auto-bounds** the live `/topic/` mutation to exactly the published wave (blast radius = the published set, every wave); **rollback = unpublish a landing (fails closed → card reverts to `/decks/`) or git-revert**. Three `deckLinkFor` sites: `components/catalog/VarietyStrip.tsx` + `app/[locale]/topic/[slug]/page.tsx` + `app/[locale]/topic/[slug]/[secondary]/page.tsx`.
- **The page's grade comes from the MECHANIC, not the DB `age_range` tag** — ledger-level-override applied at **(type,mode)** granularity (treasure-hunt/bingo/prepositions each carry two true bands across modes). **`math-worksheet` is REMOVED from the program** (Gr3-6 algebra, above the K-2 ceiling). **Readiness-class policy:** visual-spatial puzzles with no clean CCSS standard (grid-match, missing-pieces, bingo-image, sudoku, picture-path, shadow-match, treasure-hunt-maze, pattern-parts) **fan out** with NO `educationalAlignment`; `teaches` = an honest non-CCSS readiness strand. Scope guard: a mechanic teaching NOTHING identifiable is a removal candidate, not a readiness landing.
- **theme×mechanic validity = a property table** (`frontend/content/seo-landing/theme-mechanic-compat.json`: `discrete_countable`/`collective_risk`/`physical_size_orderable`/`phonetic_variety` per theme + per-mechanic gate + override whitelist), enforced by the ONE pre-render **`scripts/seo-landing/validity-gate.js`** (blocks `body_parts`+sum, `"a tray of buns"`+count, etc.). Countability gate applies only to the count/sum/size mechanics. **Per-locale booleans are authored WITH each locale's wave** (collective_risk/phonetic_variety are language-dependent — never on EN judgment, §15.1).
- **P1-enrichment / cell-space floor (corrected at the Wave-1b second-calibration — SUPERSEDES the earlier "≥4 / 6–8 skeletons is the floor" framing; the floor is NOT a skeleton count):** **cell space (skeletons × P2 variants) must STRICTLY exceed a class's theme breadth, with a non-periodic / coprime assignment** so no two themes share a (skeleton, P2) cell while empty cells remain. A periodic `i mod N` index clusters collisions the moment cells ≤ themes — the 8×4 = 32 < 50 dead-zone that produced two consecutive at-the-line FAILs in Wave-1b mixed (`flowers~toys` 0.807, then `christmas~things-that-fly` 0.800). `gen-wave1b.js` enforces this with a **coprime-stride bijection + a runtime guard that warns when cells ≤ themes** (mixed shipped at 8×7 = 56 > 50 → 0 forced collisions, max 0.489). Apply to every mode / wave / locale's P1 authoring. **Proven default shape: 8×7 = 56 for ~40–50-theme breadths** (Wave-1b mixed + every Wave-2/Wave-3 mode; strictly exceeds with margin, max ~0.43–0.50). This cannibalization invariant is DISTINCT from the grade ≤N quantity-ceiling check (below). **Known exception — image-number grandfathered-by-gate:** 6×4 = 24 < 50 violates the invariant but PASSES the gate (0 FAIL, max 0.783) via the coprime scatter; held at 6, NOT condemned; its trigger to take the cell-space fix is an *actual* FAIL (≥0.80), never a near-line reading. **Similarity gate** (`scripts/seo-landing/gate.js`, now multi-cluster) = whole-page RAW word-3-gram Jaccard, **FAIL ≥0.80 / WARN 0.65–0.80** — **held program-wide; the gauge is never moved to clear a pair** (fix content + structure, not the threshold); slot-normalization is cross-class template-collision only (≥0.90 = defect). Every landing body ≥200 words.
- **Tiered native review:** T1 (native author+review the template-CLASS prose system) / **T2 = 8 stratified renders per class** / T3 (automated lints+gate). **No machine-translation step anywhere** — every page is native-template + native-data by construction.
- **Per-wave source-read LEDGER-LOCK before authoring ANY type** (never the slug; the B-failure / body_parts pattern). **Interrupt-and-surface on any grade surprise** (a non-K-2 type or a mode-split) — STOP the wave for a ruling. Ledger: `docs/seo-landing/mechanic-ledger-mathK.md` + the Part-2 STEP-A locks (bingo/prepositions/grid-match/missing-pieces).
- **No-targetUrl AlignmentObject — the program-wide standard for every standard-bearing landing (all locales, all waves).** Emit `educationalAlignment` = `{'@type':'AlignmentObject', alignmentType:'educationalSubject', targetName:<CCSS code>, educationalFramework:'Common Core State Standards'}` — **NO `targetUrl`** (corestandards.org standard pages 404; `targetName` is the durable machine anchor). Unifies the landing + activity-page CCSS surfaces. §20.10 holds: CCSS code lives in JSON-LD only, the framework name in prose, the on-page chip reads "Common Core"; strand-only (no-standard) landings keep the dashed "Aligned standard — coming soon" chip. Ratified Wave 2 (`310a1911`), applied Wave 3 (1.OA.C.6 math-puzzle / 1.OA.D.8 subtraction / 1.OA.A.2 code-addition).
- **≤N quantity-ceiling spot-check (REQUIRED at any quantity-defined grade boundary).** theme×mechanic validity is necessary but NOT sufficient where a *generated* quantity (not the mechanic) sets the grade: a numeric-ceiling check is mandatory for such modes. Grade is evaluated **per-coordinate against the actual quantity the child SEES, wherever it lives** — manifest field, `generation.json`, OR the rendered `deck.html` sum-slot (the code-addition legend values + sums are render-time, absent from the manifest → read the baked `"slotType":"sum"…"expected"`). **"Within N" governs operands AND results** (strict 1.OA reading: "24−14" is Gr2 though the result is 10; a results-only reading would launder it — wrong). Grade caps: **K ≤10 · Gr1 ≤20 · Gr2 ≤100 (2.NBT) / ≤20 fluency (2.OA.B.2)**. Instrument = committed `scripts/seo-landing/check-sum-ceiling.js`, a proven 4-shape gate (minuend+result / minuend-only / multi-addend running-sum / rendered deck.html sum-slot; `--source=deck-html`, `--ceiling=N`). Empirical: caught **71 Gr2 coords invisible to the DB tag, the mechanic ledger, AND the similarity gate** (math-puzzle 30 of 42, code-addition 41 of 85) — the doctrine's first deployment paid for itself.
- **Grade-split-family finding.** The same `(type,mode)` can span grades: math-puzzle = 12 Gr1 (all numbers ≤20) + 30 Gr2 (21–25 operands); code-addition = 44 Gr1 + 41 Gr2. Grade is set **per-coordinate by the generated quantities, not by type/mode** — so the **level axis AND the conditional repoint both bound per-coordinate** (proven live in Wave-3's auto-bound test: Gr2 same-type siblings stay `/decks/` while their Gr1 siblings repoint to `/worksheets/`, LEAK=0). Breachers are EXCLUDED + recorded as **Gr2-candidates** (out-of-tree `wave3-mathpuzzle-gr2-breachers.md`, 71 coords with max-sums) — candidates-not-confirmed, each pending the future Gr2 wave's own ledger-lock + ≤100 spot-check + per-coordinate re-grade (some code-addition sums reach 40 — may exceed even Gr2's band). A mechanic resolving OFF the wave's grade (e.g. find-addend → K, not Gr1) is REMOVED from the wave, not force-fit.
- **Per-entry level-wiring standard (debuted Wave 3, regression-proven).** The route emits per-entry level → "Grade N" chip + JSON-LD `educationalLevel`/`typicalAgeRange` from `coordinate.level` (the LEVELS map in `app/[locale]/worksheets/[slug]/page.tsx`), **K-default-safe** (absent/unknown level → "Kindergarten", live K landings unchanged). Standard for every non-K landing, all locales/waves. The shared-route level map is a live-page-touch: **the K-stays-Kindergarten regression (sample one live landing per prior grade on the rendered DOM) is a PERMANENT execution check at any wave that touches the map.**
- **No-clean-standard readiness-class template — PROVEN at multi-mode scale (Wave 5).** Extends the readiness-class policy above. A teaches-only readiness landing carries: NO `educationalAlignment`; a **raw-rendered `l.strand` teaches-label** (NOT wired into `strand-names.ts` for EN — the route renders `l.strand` verbatim; per-locale localization deferred to fan-out, the bingo precedent); the dashed **"Aligned standard — coming soon"** chip; non-math subject (the strand IS the subject signal — confirm not an inherited math/logic tag); level = the ledger-true floor; body targets the readiness search intent. Proven bingo (W4, single 18-theme tail) → **sudoku / picture-sort / odd-one-out / find-objects (W5, 4 types × multi-mode, 332 landings)**. The scope-guard is load-bearing: a mechanic teaching NOTHING identifiable is a REMOVAL candidate, not a readiness landing — the pedagogical agent calls it at the ledger-lock.
- **Readiness-label-family distinctness.** Multiple readiness types may share a label root ("…classification…", "Logical reasoning…") but MUST carry DISTINCT labels when they teach distinct skills — odd-one-out **"Logical reasoning — classification (readiness)"** (exclusion) vs sudoku **"Logical reasoning (readiness)"** (constraint-satisfaction). Distinct labels + distinct skill-intent keep them non-cannibalizing (odd-one-out↔picture-sort 0.108 — the within-readiness-family analog of W4's within-Language-strand check). Collapsing them would blur two genuinely different readiness skills.
- **Chart-count fence.** A readiness mechanic adjacent to a standard-bearer uses a DISTINCT lexicon to stay off the standard's head term: picture-sort **sort / categorize / group** vs chart-count **classify-and-count** → **0.044**, the lowest cross-class number in the program. Reserve "classify / count / tally / chart" for K.MD.B.3 (chart-count); lint count-framing leakage in the readiness generator. This is why picture-sort was ruled READINESS, not K.MD.B.3 — alignment honesty AND non-cannibalization on one decision.
- **Same-CCSS-code, different-mechanic (NEW, Wave 5).** Two coordinates may legitimately claim ONE CCSS code without cannibalizing IFF their mechanic + query intent differ — **matching/letter + find-and-count both RF.K.3.a → 0.101** (match-picture-to-letter vs find-letter-starting-pictures-in-a-scene). The alignment-axis analog of Wave-2's "same-shape, different-operation" 0.46 ceiling (and far lower, the mechanics being more distinct). Non-cannibalization is satisfied on the QUERY axis even when the standard is shared; if the same-code cross-class number were materially high, the copy differentiates harder on mechanic/intent (the standard stays shared).
- **The de-orphan — first live-query hub change; FINAL mechanism + the rendered-grid verify lesson.** picture-sort `-vs-` decks carry a SINGLE combined `X-vs-Y` subjectTag, so the old `subjectTags:{has:axisKey}` matched NEITHER component theme hub. **Final mechanism (SUPERSEDES the originally-ruled raw-SQL `LIKE` element-pattern): pure-Prisma `hasSome` over the EXACT `-vs-` component keys** — `frontend/lib/topic-decks.ts: themeSubjectTagsWhere` returns `{subjectTags:{hasSome:[axisKey, ...vsKeys]}}` where `vsKeys` = published `-vs-` subjectTags whose `split('-vs-')` has axisKey as an exact component. Exact-component split (NOT substring) makes the false-positive `animals`↔`zoo_animals-vs-X` **structurally impossible** (an inherent guarantee, verified 0 false-positives — better than the raw-SQL anchor that merely guarded against it). Composes with the grid's sort/pagination/filter-chips. Applied to BOTH `fetchDecksForAxis` (metadata) AND `fetchDecksForTopicWithFilters` (the rendered grid). **CANONICAL LESSON — verify a live-query change on the RENDERED GRID, not the metadata path:** the v1 commit (`baa89b1f`) patched only `fetchDecksForAxis`; the rendered-DOM verify caught **0 grid results despite the predicate matching 37**; v2 (`04bfcbee`) reached `fetchDecksForTopicWithFilters`. A grep / flight-data pass would have seen the predicate "working" and shipped silently-orphaned hubs. Rollback = revert the 2 de-orphan commits → `{has:axisKey}`, fails-closed, zero data/content impact (content commit untouched). Verifier: `scripts/seo-landing/verify-deorphan.js` (dual-membership + anchor-precision + type-hub-unregressed). **DURABILITY (Wave 6, the first wave shipping after the de-orphan):** proved durable + coexistent under live load — `/en/topic/animals` carries BOTH the W5 picture-sort `-vs-` decks (via `hasSome`-over-exact-keys) AND the new W6 regular-`['animals']`-tag landings, without interference (the `hasSome` includes the bare axisKey, so regular-tag decks surface alongside the `-vs-` pattern); all 4 W6 Spatial type hubs 200 (no sudoku-class 404 — confirms sudoku's 404 is per-axis-key, not a systemic browse-hub class). The first live-query change is proven durable.
- **Multi-mode-of-one-mechanic similarity ceiling (Wave 6).** Modes that are PARAMETER-variations of ONE mechanic (not distinct mechanics) carry inherently higher cross-mode similarity (~0.6–0.7 raw pre-sharpening vs Wave-4/5 distinct-mechanic ~0.10–0.15) — elevation by construction, acceptable. **The ceiling is the closest-cousin pair's natural number as a SIGNAL-LEVEL test — NOT a strict ≤ inequality and NOT the 0.90 defect line:** a meaningful inversion (a structurally-LESS-similar pair scoring materially ABOVE a more-similar one — the prose-coupling tell) MUST be fixed; a noise-level edge (the 0.007 aab↔aabb-vs-aab↔abb case) is accepted. 0.90 is the defect threshold, never the target. Empirical: pattern-train ×5 (within-class 0.51–0.625, cross-mode 0.12–0.24 after sharpening).
- **The boilerplate→mode-true sharpening lever (Wave 6).** When cross-mode similarity is elevated, the fix is replacing shared generic boilerplate framing with **accurate per-mode pedagogy** — the more-accurate copy is also the more-distinct copy; do NOT manufacture artificial divergence. Proven on pattern-train (aabb↔abc 0.719→0.239, aab↔aabb 0.680→0.242: the unit descriptions were already distinct; the shared "foundational-readiness / familiar-X / looking-not-counting" framing was the coupling). **Diagnostic:** if elevated similarity collapses under a boilerplate→mode-true pass it was prose-coupling (fixable); if it resists, the modes are structurally that close and the ceiling is naturally higher.
- **Conditional-ship-on-distinct-query-face (Wave 6).** A coordinate sharing a skill + taxonomy (+ even the same readiness label) with an existing one can still SHIP if it holds a genuinely distinct QUERY FACE — **sameness of skill is not redundancy; sameness of query is.** Test = the gate's cross-class number vs the existing coordinate; mechanism = a lint enforcing face-separation. Proven: pattern-worksheet (generic-printable face) ships alongside pattern-train (themed-unit-ladder) at 0.106 — *more* distinct than pattern-train's own modes are from each other. **Conditional-authoring pattern** — author ready-to-ship → the gate decides ship-or-drop → drop = clean discard (en.json entries not committed) — is the reusable tool for redundancy forks.
- **Shared-label/strand-family non-cannibalization — SETTLED PRINCIPLE (4× proven; supersedes any earlier shared-strand caution).** Coordinates sharing a readiness teaches-label OR a CCSS strand stay non-cannibalizing when their skill-intent differs, landing reliably in the **~0.10–0.12 band**: odd-one-out↔picture-sort 0.108 (readiness-classification family), word-guess↔prepositions 0.097 (Language strand), find-odd↔odd-one-out 0.115/0.118 (the boundary), shadow-match↔find-objects 0.109 (Visual-discrimination family). **Strand/label co-membership is NOT a cannibalization risk; mechanic differentiation carries it.**
- **Preschool grade-band / sub-K level-wiring + universal-readiness-below-K (Wave 7).** Preschool is the program's FIRST below-K level: LEVELS-map entry `'preschool': {chip:'Preschool', schema:'Preschool', age:'3-4'}` (route-narrowed display age, non-overlapping below K's 5-6; ladder **Preschool 3-4 → K 5-6 → Gr1 6-7**). **CCSS begins at K → NO sub-K standards → every Preschool coordinate is readiness-class BY NECESSITY** (teaches-label, no `educationalAlignment`, level Preschool). Head Start ELOF / state pre-K alignment DECLINED (non-uniform across states, no SEO/CCSS-hub anchor, fragments the template). **The three-band regression (K-stays AND Gr1-stays AND Preschool-renders) is the PERMANENT execution check whenever the LEVELS map is touched** — the level axis now extends both directions from K, and each extension must verify non-regressive on the rendered DOM (the below-K analog of W3's K-stays-Kindergarten). Origin: W7 `16fe8a37`.
- **Natural-floor refinement: operation-vs-attribute (Wave 7) — the precise rule; SUPERSEDES the looser W6 "shared-structural-layer" wording.** The natural cross-class floor for a shared-label/related pair is set by shared **OPERATION/mechanic structure, NOT shared attribute.** Calibration: distinct-mechanic shared-label **~0.10–0.12** (the four W4–6 pairs); shared-**attribute**-distinct-operation **~0.13** (findBig/orderAsc — size attribute, compare-vs-order operations — COLLAPSED under the lever); shared-**operation** **~0.177** (grid-match/missing-pieces, complete-by-placing-a-piece — RESISTED; corroborated live + unprompted by more-less↔big-small **0.174**, shared comparison operation). **A shared attribute does NOT imply a higher floor — TEST it, don't assume it.**
- **Constraint-bound natural floor (Wave 8) — refines the natural-floor doctrine.** A deliberately-imposed cross-class constraint can RAISE a within-pair floor ABOVE the unconstrained baseline — and accepting that is the correct trade when the constraint protects the higher-stakes boundary. null↔secret-word floored at **0.230** (vs the Gr1 baseline 0.138) because the **mandatory within-100 vocab fence** (which holds the Gr1-vs-Gr2 boundary at 0.062) forces shared vocabulary into both submodes; chasing 0.14 would strip the fence and regress the boundary — **the forbidden trade**. When two cross-class goals are in tension, the floor reflects the prioritization (a clean cross-grade boundary > a marginally-lower within-pair number). The collapse-vs-resist test still applies (51% collapse confirmed the boilerplate was real), but the plateau is read against the **CONSTRAINED** expectation, not the unconstrained baseline.
- **Gr2 grade-band + the four-band level axis COMPLETE (Wave 8).** `LEVELS['grade-2'] = {chip:'Grade 2', schema:'Grade 2', age:'7-8'}` — the ladder is now complete: **Preschool 3-4 → K 5-6 → Gr1 6-7 → Gr2 7-8** (route-narrowed, non-overlapping, proven non-regressive across EVERY extension from the K-only origin; the four-band regression on the rendered DOM is the permanent LEVELS-touch check). Gr2 is the program's **TOP band** → the **Gr3+ removal ceiling is now terminal** (>100 child-seen quantity = above the K-2 product ceiling = removal/defer, never a landing — the math-worksheet Gr3-6 precedent). Gr2 is **all-standard** (full CCSS Gr2 coverage), unlike Preschool (universal-readiness-by-necessity, no sub-K standards).
- **Grade-saturates-copy (Wave 8) — inverts the naive same-type-risk expectation.** A same-type-**DIFFERENT-grade** boundary fences CLEANER than a same-grade-different-mechanic one, because grade is a MORE pervasive copy axis than mechanic — it saturates the standard, strand, quantity-language, and grade-chip, not just the mechanic description. Proven: math-puzzle Gr2↔Gr1 **0.040**, code-addition Gr2↔Gr1 **0.062**, crossword↔word-guess **0.068** (all predicted ~0.4-0.5, all landed ~0.04-0.07). **Same-type pairs are among the SAFEST when the grade differs** — the opposite of the intuition that same-type = riskiest.
- **Within-grade-coupling vs cross-grade-differentiation (Wave 8) — the two-directional tension.** Grade-distinguishing framing (within-100/two-digit/grade-level language) DIFFERENTIATES across grades but COUPLES within a grade. When coordinates share grade + standard + strand, the grade-framing is shared-by-construction and CANNOT be the within-grade differentiation lever — that must come from **mechanic/reveal-face pedagogy**, with grade-framing present (for accuracy + the cross-grade fence) but NOT load-bearing for within-grade distinctness. Proven: the within-100 fence that cleaned code-addition Gr2↔Gr1 (0.062) coupled null↔secret-word + ↔math-puzzle until reveal-face sharpening (decode vs spell-word vs jigsaw) separated them. (The within-100 generic = the W7 "foundational-readiness boilerplate" analog at Gr2.)
- **Full-corpus re-grade over the breacher-record (Wave 8) — vindicated twice.** A deferred-coordinate record (the Wave-3 71 breachers) is a **point-in-time exclusion artifact, NOT the authoritative set** — re-derive the grade by per-coordinate quantity over the FULL corpus (`check-sum-ceiling.js`: ≤20→Gr1-skip / 21-100→Gr2-author / >100→Gr3-remove) at authoring. Caught the gap BOTH times: math-puzzle **33** (not the recorded 30), code-addition **50** (not 41). The quantity is the truth; the record is a convenience pointer.
- **The collapse-vs-resist test is the natural-floor arbiter (Wave 7).** NEVER accept an elevated cross-class/cross-mode number as a "natural ceiling" without running the boilerplate→mode-true sharpening pass. The collapse **MAGNITUDE** distinguishes fixable coupling from genuine floor: a real coupling collapses hard (pattern-train 41%, grid-match/missing-pieces 41%, big-small 32% — all residual framing); a genuine floor RESISTS with the remaining shared n-grams being **accurate-for-both vocabulary** (only grid-match/missing-pieces' 0.177 has genuinely resisted to date). The pass is mandatory before accept; the magnitude decides; the accept-as-natural-ceiling escape valve applies only when a genuine pass plateaus on accurate vocabulary.

### 22.2 Wave sequence + next-wave runbook
EN waves 1→8 COMPLETE (1812 landings); **locale fan-out in progress** (de COMPLETE 1779; next = es; sequence de→es→nl→fr→it→pt→sv→da→no/fi-last, native ensembles per locale). Per-wave cadence (ledger-lock → lead-slice → coupled-slices → execute+repoint+verify → stop-for-ruling) + the per-wave runbook (cell-space pre-check, ≤N quantity-ceiling spot-check, conditional-repoint auto-bound, rendered-DOM verify via `verify-hub-autobind.js`) + key-files list → the plan file `commission-to-cc-structured-hollerith.md` + docs/claude-md/misc-detail.md. Carry-forward categories (grade-deferred / breadth-non-viable / browse-hub-defect `/en/topic/sudoku` 404 / content-expansion) → plan file.
### 22.3 Locale fan-out — `de` COMPLETE (the first full locale); next = `es`
Per-locale-durable doctrine (3-band re-grade-by-mechanic; the picture-domain→readiness / grapheme-text-domain→CARRIES framework classifier; R3 band-vs-code keeping the EN CCSS code as `targetName`; R5 per-locale compat authority — never cross-applied; investigation-then-rule for held slices; the locale-agnostic de-orphan; config-driven `gen-de-readiness.js`) → [[project-de-landing-fanout-investigation]] + the de plan file `plan-mode-commission-de-enchanted-lagoon.md`. de = 1779 landings (vorschule 1057 / 1-klasse 548 / 2-klasse 174) at fan-out close; +193 reopened-5 → 1972 final (§22.4).

### 22.4 Reopened-5 completion + keyword re-key (es/en/de, CLOSED 2026-06-11) → [[project-seo-landing-page-program]]
After the per-locale landing arcs, two finishing passes brought es/en/de to **complete on both controllable axes** (every deck type landed AND keyword-targeted): es 1927 / en 2005 / de 1972 = ~5,904 pages.
- **Reopened-5 (the deferred DON'T-LAND types — operator rule: each LANDS or is proven-unlandable on RENDERED content, never the deferral label).** math-worksheet LANDED (the "Gr3-6 algebra" removal premise was WRONG — rendered = symbol-substitution multi-term add/sub, ≤9-20 operands, ≤49 results, 0 over 100; re-graded PER-DECK via ceiling+subtraction sweep: add-only ≤20→primer/1.OA.A.2, sub-or->20→segundo/2.OA.A.1). word-scramble + wordsearch LANDED (literacy; L.K.2.d / RF.K.3.c). treasure-hunt LANDED via **thumbnail recovery** — the v32 app wrote ONE theme into every deck's manifest+slug+title (es=accessories×96, en=4th_of_july×98); the real per-deck theme survives ONLY in the rendered JPEG → 6 agents read all ~99 thumbnails (the Read tool sees images) → ~46-48 real themes/locale, clean theme-slug + `canonicalDeckSlug`→the mis-slugged deck; **de treasure-hunt manifest was CLEAN** (48 themes, direct build); the deck-side app theme-emit fix for es+en is a separate §10.3 task. cryptogram = **proven themeless WALL** (decode a random sentence, 0 images) → UNLANDED. **LESSON: a theme field reading empty/uniform = the extraction is wrong (decks always have a theme); the rendered thumbnail is ground truth.**
- **Keyword re-key (DATA-ONLY title+meta; H1/p1-p3/coordinate untouched).** Engines `scripts/seo-landing/rekey-{es,en,de}-titles.js` (CLI `--type`/`--all`/`--dry-run`; two-pass resolve→ordinal-disambiguation→build; op-as-function for multi-mode; length-fallback suffix ladder, qualifier NEVER dropped; themeDisplay "-vs-"-split + null guard). The route renders `<title>=l.title||l.h1`, meta `=l.metaDescription||first-sentence-of-p1`, so re-keying the SERP title+meta keeps the on-page H1 theme-warm. **Locked patterns:** es/en GRADE-LED (`[op] para/for [Grado] [qual] – [Tema] | …PDF`), **de RANGE-LED** (`Arbeitsblätter [op] bis [N] – [Thema] | zum Ausdrucken PDF kostenlos`; non-numeric drops bis-N; meta uses em-dash before theme to avoid the "mit Tiere"→"mit Tieren" dative slip). **honest-fit gating is the load-bearing rule** — the numeric qualifier appears ONLY where content supports it: "sin llevar"/"without regrouping·borrowing"/"ohne Zehnerübergang" gated to within-10 no-carry (K.OA.A.2); de **bis-N gated to the deck's band** (K.OA.A.2→bis 10, 1.OA→bis 20, 2.NBT→bis 100; non-numeric types carry NO false range); grade gated to the ledger band. **Per-mode distinguishers + ordinal dedup** prevented an 828-deck multi-mode dup-collapse (the gold titles had them) and fixed the 47 pre-existing en addition h1-dups for free → 0 dup-titles per locale. **Length trade (standing):** keyword lead within Google's ~60-char display, full title indexed → honest-distinguisher overflow accepted (don't truncate the keyword base). Lightweight deploy (title+meta only — no deck.html/og/canonical/repoint).
- **NEXT (operator's call, do NOT auto-open):** remaining 8 langs (nl/fr/it/pt/sv/da/no/fi) — EACH needs its own ~20-min autocomplete harvest BEFORE build (born keyword-correct, no retrofit); OR tracing/handwriting deck-PRODUCTION (3-locale-validated demand; a deck-creation decision, not a landing task — the writing/drawing-lines apps are PDF-only, outside the 29-app catalog).

### 22.5 8-locale rollout — `sv` COMPLETE (lead Nordic); `nl` NEXT + the per-locale fan playbook → [[project-8locale-landing-rollout]]
The remaining-8 fan-out of the landing program is underway. **SoT = the plan file `C:\Users\rkgen\.claude\plans\commission-to-cc-swirling-bengio.md`** (the 8-locale investigation report + the sv ledger-lock + the full build tracker + the close) + its sibling agent reports (`...-agent-*.md`: it/nl/Scandinavian/fi curriculum frames + the sv render spec `ae16a8b8…`). **Read the plan file first when resuming.**

- **Sequence (operator-ruled):** **sv → nl → da → no → fr → it → pt**, with **fi ESCALATED separately** (fi = 29 seed decks, no real catalog → needs a ~3,000-deck `publish-wave` first; a deck-production decision upstream of the landing program). All 7 of sv/nl/da/no/fr/it/pt are catalog-ready (live DB 2026-06-11: each ~3,000 published). **`nl` = the active NEXT locale.** Novel-first reasoning front-loads the new render engines/band shapes (sv Nordic definiteness, nl groep system, no grade-offset) before the de-proven Romance bulk (fr/it/pt).
- **`sv` = COMPLETE (2026-06-12): 27 types / 2478 landings live + gated + deployed + repointed** (final commit `24e9a105`; per-type `bb84ebf5`→`24e9a105`). **cryptogram PROVEN-UNLANDABLE** (themeless wall: 0 subject_tags, 0 images, generic `Bildkryptogram` — DON'T-LAND, surfaced not folded). **math-worksheet REMOVED** (off-ceiling, per §22.1). Per-type live count + the close report are in the plan file.
- **sv ledger-lock rulings (operator-ruled; binding precedents for the Nordic family + the fan):** (1) **within-10 SYMBOLIC arithmetic = åk-1 CARRIES** (the förskola=no-standard invariant; strand `Taluppfattning och tals användning`; EN R3 anchor K.OA.A.2 direct / K.OA.A.4 find-addend; range 0–10; `utan växling` honest-fit, direct-modes-only) — covers addition/subtraction/math-puzzle-within-10/code-addition. **Guardrail:** a genuinely *concrete* count-the-pictures coordinate (no symbolic sum) = readiness (förskola), not åk-1 → surface any concrete-vs-symbolic borderline. (2) **chart-count = åk-1 CARRIES K.MD.B.3** (strand `Sannolikhet och statistik`; the bar-chart is a data abstraction, not a tally) + the **honest-count Quiz node** (`practiceProblems: Hur många <plural>? → N` where N = rendered bar = prose count, agree by construction). (3) **two readiness buckets by MECHANIC** (förskola, no standard, dashed "no standard" chip): math-flavored reasoning (pattern-train/pattern-worksheet/big-small/more-less) → `Matematiska resonemang och uttrycksformer`; pure visual-spatial/logic (grid-match/shadow-match/missing-pieces/find-objects/bingo/picture-path/odd-one-out/sudoku/picture-sort/treasure-hunt) → `Visuell perception och logiskt tänkande`. The es-calque `Matematiska begrepp och mönster` is REJECTED → must appear in NO authored sv field (gate assertion: grep = 0). (4) **3-band +1-year-Nordic-shift spine** (level keys `forskola`/`ak-1`/`ak-2`): `förskola` (EN Preschool+Kindergarten+all readiness, ages 3–6) → `åk 1` (EN Grade 1, age 7, within-20) → `åk 2` (EN Grade 2, age 8, within-100); `åk 3` (age 9) = OUT. EN-Kindergarten content → förskoleklass *readiness*, NOT a formal grade. (5) **locked keyword pattern (RANGE-LED):** `Arbetsblad [op] 0–[N] [utan växling] [qual] – [Tema] | skriva ut PDF gratis` — the format-trio (`skriva ut` + `gratis` + `PDF`) is protected; on overflow, tighten other quals never the trio.
- **Nordic definiteness render engine (the novel surface — de-risks da/no):** `scripts/seo-landing/sv-render.js` is **PURE SUBSTITUTION, ZERO morphology** — Swedish has NO case (the de `datN` dative axis disappears); the agreement axis is DEFINITENESS (species). Each theme stores `plIndef`+`plDef` as **hand-verified literals** (`sv-themes.js`: `{gender, decl, plIndef, plDef, h1Display}`; gender `t`=ett/neuter, `n`=en/common per §A.13.58 per-locale-gender-authority — NOT de m/f/n); templates pick the form by placeholder (`{N_PL}` indefinite / `{N_PL_DEF}` definite / `{H1}` display) so no code path ever computes a suffix → the `djur→djuren` never `*djurna` error is **structurally impossible**. A generation-time `assertThemeTable` FAIL-halts on a wrong definite plural (the A1 `*djurna` guard via `expectedPlDef` per declension). **PROVEN live** (grid-match `djur` artifact: `djuren`×6, zero genuine `*djurna`). **da/no reuse this engine; only the per-locale definite-suffix rule swaps. fi needs a genuinely new `fi-render.js` (agglutination + case).**
- **Per-locale machinery (the playbook — clone for nl/da/no/…):** `scripts/seo-landing/`: `sv-render.js` (engine+assertion) · `sv-themes.js` (50 themes, all pass the assertion) · `gen-sv-readiness.js` (config-driven engine cloned from `gen-de-readiness.js`; runs `assertThemeTable` first then per-landing definiteness-lint + ≥200-word check, both FAIL-halt; reads per-coord `co.standard` for band-split) · `sv-readiness-<type>.js` configs + `sv-<type>-coordinates.json` (native prose; fed to the engine) · `rekey-sv-titles.js` (the locked RANGE-LED pattern, `utan växling` honest-fit gate, ordinal dedup) · `enum-sv-coords.js` (generic enumerator, runs on Hetzner) · **dedicated gens** `gen-sv-chartcount.js` (honest-count Quiz; reads a per-deck `_sv-cc-facts.json` counts dump) + `gen-sv-picturesort.js` (`-vs-` pairs, both themes via `render2`, 16×12=192 cell-space) + `enum-sv-picturesort.js`. **Shared-map edits per locale:** `frontend/lib/seo/landing-content.ts` (FILES import) + `frontend/app/[locale]/worksheets/[slug]/page.tsx` (LEVELS / FRAMEWORK_BY_LOCALE / UI_STRINGS) + `scripts/seo-landing/verify-deorphan.js` (per-locale anchorHub/goodRe/badRe). **Reused as-is (locale-agnostic):** `validity-gate.js`, `gate.js` (thresholds), `check-sum-ceiling.js`, `gen-de-readiness`-style engine pattern, the `topic-decks.ts` de-orphan, carousel pass.
- **Doctrines proven this run (apply to every locale):** (a) **divergence** — each new prose config must mechanic-true-diverge from already-shipped siblings AND same-theme pairs, or they cannibalize on the similarity gate (fixed at subtraction-vs-addition 0.87→0.39, pattern-train cross-mode, missing-pieces/treasure-hunt 2-mode, math-puzzle template-collision 0.926→0.353); **never move the gate gauge — fix the content.** (b) **gate BOTH sections** — the gate has §4.B lint (≥200 words / no banned phrases / **theme-noun in P1**) AND similarity; picture-path shipped 10 lint fails when only the similarity verdict was grepped. (c) **cell-space scales** — picture-sort's 151 `-vs-` pairs needed 16×12=192 cells (8×7=56 collided at 0.94); cells must strictly exceed breadth with the coprime scatter (§22.1). (d) **band by mechanic+quantity** — `check-sum-ceiling.js --locale=<loc>` per-coordinate; per-coord `standard` in the coordinates JSON drives band-split (math-puzzle 78 åk-1 / 43 åk-2).
- **Deploy gotchas:** (i) never `pscp` a script that is also git-committed — the untracked server copy blocks `git pull` ("would be overwritten by merge"); `rm` it on Hetzner before `deploy.sh`, or commit-then-pull only (the committed enum scripts are already on the server post-deploy — just run them). (ii) **no Chrome on Hetzner** → the puppeteer `verify-deorphan.js` can't run there; the de-orphan is locale-agnostic + unchanged + proven across 3 locales → applies by construction (the sv config is committed for when Chrome is available). (iii) per-type flow = gen → rekey → `gate.js`(both sections) → commit → `deploy.sh` → `repoint-deck-canonical.js --types=<t> --locale=sv` → live-verify. Landings use THIS flow, **NOT** the deck `publish-wave`.
- **`nl` NEXT (its novelty):** framework SLO-kerndoelen; the **groep band system is the one genuinely-new band SHAPE** (non-collapse: kleuters / groep 3 / groep 4, where **groep-3 = the formal-math boundary** — math coordinates anchor groep 3+, readiness anchors kleuters/groep 1-2); no-carry `zonder tienoverschrijding`; range-led `tot N`; preschool `kleuters`; Dutch gender (de/het); math strand `Getallen en bewerkingen`, readiness `Voorbereidend rekenen`. nl's full curriculum frame + the other 6 locales' frames + per-locale calque flags are in the plan file (Deliverable 1) + the sibling agent reports. nl runs as its own plan-mode ledger-lock (3-agent native ensemble per §A.13.48) → operator rules → autonomous fan on green pre-flight.
---

## 23. Premium Tools v4 — the twenty language-light instruments (CURRENT ACTIVE THRUST)

The platform's **paid-product line**: 20 K-3 *curriculum instruments* — the apparatus a teacher stands at the front and teaches **from**, in a named routine, repeatedly, all year. Distinct from the 33 worksheet-generator apps (operator tooling), the deck catalog, and the ~204 free activities. Terse forward-rules below; **the catalog itself, the fence, the closed strands, the rejected list and the full per-tool recipe live in `docs/claude-md/premium-tools-v4.md`.** Working record: [[project_premium_tools_v4_catalog]] · [[project_arrow_strip_tool]] · [[feedback_next_tool_build_recipe]].

### 23.0 ⭐ THE RESUME TRIGGER — what "build the next tool" means

> When the operator says **"build the next tool"** / **"build the next one"** / **"continue with the tools"**, or names a catalog tool: **do NOT re-research, re-design, or re-litigate the catalog.** It is approved and the strategy work is done. Go straight to **EnterPlanMode for that ONE tool** → run the **four-surface fence** (§23.3) before a line is written → name its **invention**, its **moat** and an explicit **refuse-list** → ExitPlanMode → build to §23.4.

**Position (2026-08-01).** Wave 1 (#36-#39) and wave 2 (#40-#43) closed. **`#44 build-plan` ("The Blueprint", B2) LIVE — WAVE 3 OPEN.** The measurement spine read: change the UNIT with the object fixed (#40) · lay a CURVE straight (#41) · carry a DIFFERENCE away as a piece (#42) · TURN the whole instrument and watch nothing change (#43). Wave 3 opens on space and structure: nine numerals and an isometric building are ONE STATE edited from either end, and two flat views almost never determine it (#44). → **NEXT = `B5 Reshape`**; order in the companion.

**Constants for the next build:** header ordinal **#45** · `PREV = 'build-plan'` · `TOOL_WRAPPER_VERSION` **7.57 → 7.58** · it becomes `TOOL_KEYS` position **48**. ⚠ **The header ordinal is a LEDGER, not the array index — it runs 3 behind** (`class-timer`/`letter-studio` both claim #25, `wodb`/`syllable-splitter` both claim #22, three early tools carry none). Take the next ordinal from the last shipped tool's header. **Do not renumber anything.**

### 23.1 The four operator rulings (locked; do not re-litigate)
**Scope** clean-sheet replacement — unbuilt v3 entries dead unless re-earned · **Subject** NO language-teaching tools of any kind; maths · measurement · geometry · data · time · money · spatial · science ONLY · **Reach** language-light universal (identical in 11 locales, almost no authored language) · **Money** free apparatus, paid depth + record. Standing: **if the thing the tool teaches cannot be verified, it is not designed.**

### 23.2 ⭐ THE DESIGN LAW — NO WORDS ON THE APPARATUS
The stage carries **numerals, icons and the material — nothing else**; authored language is chrome (title, settings, the paid chip), never content. Forced by three independent things: the 11-locale authoring cost; ⚠ **`LCSAudio` never calls `getVoices()` and silently substitutes a missing voice — TTS is reliable in only 5 of 11 locales, so six get silence, and no v4 tool may depend on hearing**; and pre-reader/EAL pedagogy. **Acceptance test: the tool is legible with the sound off.** The six v3 gates stand unchanged (apparatus · named repeated routine · visible abstraction · the material pushes back · **manufactures a conversation** · whitespace).

### 23.3 The fence — MECHANIC and VERB, four surfaces
K-2 CCSS is nearly saturated here and tools are free-play (no `tasks`/`nextTask` → no `educationalAlignment` → **no code collision is possible**), so *"no activity claims this code"* is the WRONG test. Check all four: **38+ tools** (`mini tools/*.js`) · **~204 activities** (`mini tools/*-activities.json`) · ⚠ **240 printable types** (`scripts/worksheet-gen/types/{k,g1,g2,g3}/` — the surface three consecutive fences missed) · **33 apps** (`REFERENCE APPS/`). ⭐ **When the fence comes back partially occupied, do not negotiate the overlap — subtract it and ship only the remainder.**

### 23.4 The gate suite — in this order, none skippable
`verify-<tool>.js` (exhaustive where the model is finite; ⚠ **the gate implements its OWN ground truth** — reading the expectation off the tool means it marks its own homework, which let 19 of 51 mutations survive once) → `mutate-<tool>.js` **every mutation killed**, `timeout: 30000` → `local-test-<tool>.js` (real pointer drags; sweep `320·360·412·768·1024·1366`; **two tap floors named separately** — controls ≥44px, canvas cells ≥34px) → `smoke-<tool>-locales.js` ×11 **fresh browser per locale**, printing the whole authored string set → `audit-<tool>-locale-layout.js` 11×6 → `audit-tool-control-liveness.js` **all three entitlement states** → **I read the 360/768/1024 renders myself** → `live-verify-<tool>.js` **driving the main control on production**, never "it mounts". **0 lines to `lcs-shell.{js,css}` or any protected core.**

### 23.5 Registration + deploy
The 5 registration points are §21.5; **`frontend/config/live-tool-slugs.ts` is the 410 trap** and the `TOOL_WRAPPER_VERSION` bump is the one non-idempotent step (guard it). Locales: **§A.13.48 three-agent native panel per locale**, rebuild never translate — expect every panel to rename the tool, and ⚠ **normalise the paid-plan name (`unlock`) against the shipped tools**, because the panels cannot see the product lexicon. Deploy: `git pull` → `cp "mini tools"/<key>.{js,html,json} /var/www/lcs-media/mini-tools/` ⚠ **including the `*.json`, and BEFORE `deploy.sh` runs the build** (§20.4) → `chown lcs-media:` → `deploy.sh` → `live-verify-`.

### 23.6 Standing traps, each bought by a real defect
⭐⭐ **THE ENGLISH SOURCE IS THE ONE NOBODY REVIEWS, AND EVERY LOCALE INHERITS IT.** All eleven #41 panels — asked only to write their own language — independently found the SAME six defects in my English: the title named **tape**, the one noun the tool forbids and a sibling owns, while all fifteen other strings said *strand*; nothing "unrolls" (a cord round an edge SLIDES OFF); "the bench" was a fourth named part in a three-part tool, and in sv/da/no it is a sibling tool's NAME; the screen-reader label omitted two of the five things on the bench while the next string told that same user to drag one of them; "how many of the shape's own WIDTHS" (a shape has one width); and "print FOR paper" is not English. **Give every panel the English as SOURCE, not as target, and ask it to audit — they are the only review that source ever gets.** · ⭐⭐ **A PANEL CAN FIND A BUG IN THE MODEL.** #41's French panel read the code and reported that at 0<t<1 with no flag the hint says "drag the flag" while `setFlag` refuses and no handle is drawn; I reproduced it before fixing. **Reproduce, then fix — never take it on trust, and never dismiss it because it came from a language panel.** · ⭐ **CHECK THE DEFINITE FORM IN EVERY SCANDINAVIAN LOCALE.** Swedish `bana` (track) has the definite `banan` — spelt identically to *banana*. "Skriv ut banan" would have shipped **"print the banana"** to seven-year-olds. The panel caught it; no English-side check could have. · ⭐ **CHOOSE EACH LOCALE'S NOUNS AGAINST THE SHIPPED LEXICON OF THE OTHER TOOLS, NOT AGAINST ENGLISH** — that is what makes them unrelated words instead of one word respelled eleven times, and it is routinely the *obvious* word that is already taken (#41 lost `Bahn`, `piste`, `bande`, `baan`, `räls`, `remsa`, `snor`, `spor`, `bane`, `nauha`, `naru`). Two #41 vetoes were mathematical: es `cuerda` is the term for a **chord of a circle** (the tool is full of circles), and fr `s'allonger` means *gets longer*, the exact misconception the tool exists to kill. · ⚠ **A DRAG-ONLY HANDLE IS DEAD TO A KEYBOARD, TO ASSISTIVE TECH, AND TO THE LIVENESS GATE** — a synthetic `.click()` never fires `pointerdown`. #41's flag scored DEAD on all nine paths in all three entitlement states until it also acted on click and on Enter/Space. · ⚠ **A "LAW" THE DESIGN ASSUMES MUST BE MEASURED BEFORE IT IS GATED, AND A THRESHOLD YOU INVENTED IS NOT A MEASUREMENT.** #41's non-vacuity check asserted an invented "20× margin" and failed a CORRECT tool at 6×; the real requirement — *a dropped segment lands outside the ±10% band* — is stronger, checkable, and passes. Fix WHAT is measured, never the number.
⭐⭐ **A GATE CAN BE VACUOUS ON A SELECTOR THE TOOL NEVER EMITS.** #40's production gate keyed on `.unh-tape[data-t="a"]`; the tool emits `.unh-tape-a`. Every tape assertion compared two EMPTY NodeLists, so it would have passed on a tool with **no tapes at all** — and it reported green on the parts that mattered least. **Assert non-vacuity FIRST** (the collection is non-empty, the count is in range), then assert anything about its contents. A `querySelectorAll` comparison is not evidence until you have shown it selected something. · ⭐ **SCOPE EVERY CONTENT BAN TO YOUR OWN PROSE — `document.body.textContent` INCLUDES NEXT'S RSC FLIGHT-DATA**, which serialises every sibling tool on the page. #40's no-named-unit ban read the *ruler's* correct slug `las-linjalen-mat-i-centimeter` and condemned 10 of 11 locales; the ruler legitimately owns centimetres because it owns 2.MD.A.1. This is the ban-too-wide trap in a new dress: **the fence working is not the fence failing.** · ⭐ **A POISON SET IS ONLY AS GOOD AS ITS EXAMPLES, AND A MIS-SORTED ONE TEACHES YOU TO LOOSEN A CORRECT REGEX.** #40 filed Swedish *"Tum blir det inte tal om här"* under MUST_PASS — but `tum` **is** the Swedish inch, so it belonged in MUST_FIRE. The same run showed the ban too NARROW in the other direction (`\btomme\b` missed the Norwegian plural *tommer*). Sort each example by what it MEANS, not by whether it currently passes. · ⭐ **WRITE ASSERTIONS FROM THE ARTEFACT, NOT FROM THE PLAN'S NARRATIVE.** #40's gate demanded both tapes open on the same unit because the *howToUse* copy said "start with both the same" — the tool deliberately opens 160/100 so one object shows two numbers in the first frame. The narrative described a BUTTON, not the opening state. · ⚠ **A REGISTER SCRIPT'S LOG MUST REPORT THE VALUE ACTUALLY WRITTEN** — #40's said `category "number"` while writing `'measurement'`, which is precisely the log that lets the #38 wrong-category defect survive an eyeball review. · ⚠ **`\s` inside a template literal degrades to a bare `s`** (`` `'${K}'\s*:` `` → `'key's*:`); it matched only by luck. Build regex sources from plain strings. · ⭐ **VERIFY THE MEASUREMENT BEFORE REPORTING THE DEFECT.** #40's hub check produced two false alarms in a row — a wrong section label (`"Measurement & Data"` vs the real `"Measurement, Shape & Data"`) and an anchor scraped out of the RSC payload instead of the rendered card. Both looked like shipped defects and neither was.
⭐⭐ **A BAN CAN BE TOO WIDE, AND ONLY THE OTHER-DIRECTION POISON TEST FINDS IT.** Draw Bag's likelihood ban covered the SUBJECT word as well as the verdict, so the German panel's own name `Der Zufallsbeutel` — from *Zufallsexperiment*, the real Grundschule register — would have failed the build; the same ban rejected KMK/BNCC/Lgr22 **official strand names** in landing prose. This is the recorded `par`-rejects-correct-French defect in a new dress, and a fence that rejects correct native prose teaches a panel to reword AROUND it instead of reporting it. **Every ban is now poison-tested in BOTH directions** — a must-fire string AND a must-pass string — and prose-level exemptions are an explicit, auditable list, never a loosened regex. · ⭐ **A gate that HANGS is a gate that SURVIVED**: an unbounded `while (canDraw)` loop met a mutation that stopped the record filling, and the harness scored it TIMED OUT, which it counts as survived — no loop in a gate may depend on the tool terminating. · ⭐ **The English source is a locale too**: seven native panels independently found that *"keep every piece you draw"* reads as sampling WITHOUT replacement — a mathematics inversion sitting in the EN string the other ten were built from. **Panels audit your source, not just their own copy.** · ⭐ **A wildcard in a coverage check manufactures coverage** (numeric placeholders matched with `.{1,60}?` matched any prose, so a string dead in all 11 locales reported as rendered) · ⭐ **a control must do WHAT ITS LABEL SAYS** — the generic liveness gate structurally cannot know this · ⭐ **containment is measured against the CARD**, not the inner box (`overflow-x` absorbs the evidence) · ⭐ **sweep every configuration, not just the default** · **A15 no dead strings** (scan for *referenced outside the strings declaration*; a key can be reached via a ternary or a lookup map) · **an offline fallback must degrade to the FREE TIER, not to nothing** · locale mutations must **self-anchor on the live file** · the mutation harness must **carry every data file the gate reads** into its tmp dir · **assert the MEDIAN, not the mean** · **`vh` is forbidden inside a manipulative** · **never an inline `background` shorthand** · **poison-test every narrowed regex**.

⭐ **Bought on #39 (The Lids), and each changed the shipped DESIGN, not the gate:**
- ⭐⭐ **MEASURE A "LAW" BEFORE YOU GATE IT.** Two invariants written into the design were refuted by the gate's own data: *"adding a lid shrinks the others"* (50 shrank, 77 held, **35 GREW**) and *"the largest lid never grows"* (28/81). Only two responses are allowed — **fix the design so the law becomes true, or delete the law.** Never soften a percentage until it passes; a threshold tuned to its own data has stopped meaning anything.
- ⭐ **HONEST IS NOT THE SAME AS LEGIBLE.** A lid drawn big enough to REACH every counter it claimed was truthful and unreadable — three circles a third of a table wide, overlapping into one mass. The fix changed what the apparatus DOES (seat the counters under the lid, in a packing it is sized to hold), not what it draws. **When a faithful rendering is unreadable, the model is wrong, not the renderer.**
- ⭐ **A HARNESS'S SILENT NO-OP HOLLOWS OUT THE NEXT ASSERTION.** A click helper that returned false quietly hit a legitimately-disabled control, and the very next check — *"the toggle is not swapped"* — passed because nothing had been toggled. **Every scripted interaction must fail loudly when it does not happen.**
- **A greedy `[\w.]*` backtracks across a dot** (`self.lower(` captured as `r`), so a swapped-toggle check condemned a CORRECT tool. Use `(?:\w+\.)*`, and poison-test on a synthetic correct pair AND a synthetic broken one.
- **A gate that measures nothing reports "measured nothing", not FAIL.** The canvas-floor poison ran on a table whose counters were all hidden, so it could never fire. **Poison every floor in a state where the thing it measures exists.**
- **A fixed-px element inside a percentage-positioned layout collapses at narrow widths** — 34px counters spaced as a % of the table overlapped into a blob at 320px. Size both in the same unit so non-overlap is STRUCTURAL.
- **Check the PATH, not just the logic:** the registration's thumbnail check pointed one directory too high and could never confirm. **A check that cannot pass is as useless as one that cannot fail.**
- **A model is only TOTAL if it is total:** `st || newState()` catches `null` and `0` and hands `[]` straight through to `.length`.

⭐ **Bought on #39's FIRST OPERATOR REPORT — "the numbers under the board has no function":**
- ⭐⭐ **A LIVENESS GATE CANNOT SEE A CONSEQUENCE-FREE CONTROL.** `audit-tool-control-liveness` asks *did the DOM change?*, and a control that highlights **itself** changes the DOM — so it scored a numeral strip 84/84 while that strip's only effect in 1067 lines was its own highlight class and its own `aria-pressed`. It passed every other gate too. **"The control acts" and "the control has a consequence" are different questions, and only the second one matters to a teacher.** When a control's whole output is its own appearance, assert what it CHANGES ELSEWHERE, or it is furniture. (Strengthening the shared gate across 42 tools is a separate, un-started decision.)
- ⭐ **"THE STRING EXISTS" IS NOT "THE STRING IS REACHED", AND A SOURCE SCAN CANNOT TELL THEM APART.** `hintMark` was authored in all eleven locales and never referenced. The first dead-string check was a regex over the source; mutation showed it is defeated by making the *branch* unreachable while the `t('key')` call still sits in the file. **Drive the builders over a matrix of real states with a recording `t()` and require every authored key to be asked for.** §23.6's A15 rule needs to be that, not a grep.
- ⭐ **A NEW GATE CONDEMNS CORRECT CODE BEFORE IT CATCHES ANYTHING** — the `Zufallsbeutel` lesson again, third dress. The dead-string check's first run failed `title`, `instruction` and `liftBtn`: two are consumed by the **shell**, and the third is reached through a ternary a non-greedy regex walked past. Poison-test in BOTH directions, and record exemptions as an **auditable list with a line reference each**, never as a loosened pattern.
- **A CONTROL THAT TAKES AN ANSWER TO A QUESTION NOBODY ASKED** is the same defect wearing a different hat. Gate the prediction control on the question existing — in the MODEL, not just the `disabled` attribute. A repo-wide check found this is the consistent gap: `draw-bag`, `number-sieve`, `measurement-bench` and `estimation-jar` all guard the REVEAL correctly and leave the PREDICTION live over an empty apparatus, leaning on hint text instead.
- **When two values must be compared, put them ON ONE SCALE, and differ in KIND not HUE.** A coral-vs-teal pair reads as wrong-vs-right to a six-year-old — a verdict delivered by palette. Fill-vs-ring carries no such freight. (`estimation-jar.js` is the house's executed precedent: guesses and truth through one formula onto one number line, its own `compare()` never called in the render path.)
- **⚠ NEVER EDIT A REPO FILE THROUGH PYTHON TEXT MODE** — already recorded, walked into anyway. `io.open(p,'w')` translates `
` to CRLF on Windows, which silently broke eleven multi-line mutation needles at once. Pass `newline=''`, or use node.


⭐ **Bought on #22 (Syllable Splitter), and the first one cost a retraction:**
- ⭐⭐ **A DEFECT CLASS THAT IS REAL FOR FOUR SIBLINGS CAN BE FALSE FOR THE FIFTH — AND TWO
  EXPERT PANELS PLUS A SEVEN-ROW SOURCE TRACE CAN ALL BE WRONG TOGETHER.** I wrote up the
  420px iframe clip as the headline finding, with citations. One browser run refuted it: this
  tool never binds `#lcs-root{height:100%}`, so `.lcs-app{height:100%}` resolves against an
  auto-height parent and the app was content-driven all along (shell posts 420→737→766).
  **§23.6 already stated that exception** — the doc was right and all three of us were wrong.
  ⚠ **A percentage height only pins if EVERY ancestor to the viewport has a definite height:
  check the containing block, not the two ends.** And agreement between panels is not
  independent confirmation — they read the same file and can share a premise.
  ⚠ **But keep hunting after a retraction.** The real defect was one viewport away: standalone
  on a phone there is no iframe to grow, and 320×568 put an 886px app in a 568px window with
  `scrollY` pinned at 0 and the reveal control **physically unreachable**.
- ⭐⭐ **EVERY ASSERTION MEASURED ONE BOX AGAINST A FLOOR, SO 141 OF THEM COULD NOT SEE A
  COLLISION.** No-overflow, tall-enough, big-enough, reachable — all green while the build hint
  shipped clipped mid-word under an absolutely positioned speaker. **Found by reading the
  render.** The collision check then found a second instance I had not seen at all. ⚠ And
  padding does not fix a BOX overlap: the out-of-flow control has to move to a corner nothing
  else occupies.
- ⭐⭐ **THE SHARED LIVENESS GATE WAS THE ONLY INSTRUMENT THAT COULD SEE FOUR DEAD CONTROLS**,
  in all three entitlement states, while every other gate was green. "Mix them up" did nothing
  on the **entire free shelf** (measured: a two-piece word has exactly **one** reachable order
  under the identity guard); three locked shelf rows changed nothing because the gate line was
  already rendered for every non-premium visitor; and the **selected tab** of a tab strip is not
  a control at all — `disabled` it, at full contrast, because it is the active one.
- ⭐⭐ **THE PAYWALL SOLD SOMETHING THE CODE GAVE AWAY, AND SO DID THE LANDING PAGE.** Both
  native panels found it independently by **reading the model rather than the copy**:
  `_saveStore` had no entitlement check, `customShelf()` was hard-coded `free:true`. ⚠ **A
  never-referenced string is how it survived** — `saveWords` was authored in 11 locales and
  wired to nothing, the fossil of the gate that was never built. **Audit what is actually
  gated before writing any sentence about what is paid.**
- ⭐ **A GATE WHOSE ORACLE READS THE SAME FILE MARKS ITS OWN HOMEWORK.** Poisoning a *string*
  left the 11-locale smoke gate green (both sides moved together); poisoning the *render* fired
  four assertions. It proves locale-selection, never translation quality — recorded in its own
  docblock so nobody mistakes it for review.
- ⭐ **A GATE CAN READ PROSE INSTEAD OF CODE.** A `.lcs-` ban matched a *comment* twice in a
  row, because `[^'"]*` crosses newlines and an apostrophe in ordinary English opens a match.
  Strip comments before scanning. ⚠ And the ban was **too wide**: `lcs-shell.css` ships **no
  `@media print` block at all**, so a real worksheet MUST reset the shell — scope the ban to
  screen rules, never forbid the correct thing.
- ⚠ **`html,body.x-scroll` IS A SELECTOR LIST** — the `html` half applies unconditionally, so
  the class is decorative and poisoning the `classList.add` proves nothing. Poison the RULE.
  (The four sibling tools carry the same shape.)
- ⚠ **TWO THINGS UNDER ONE CLASS NAME, AGAIN** — `.ss-ghost` was the sort drag ghost
  (`position:fixed`) *and* a button modifier, so the desk's Copy button parked itself on top of
  the hint. The recorded `.urt-lock` defect, walked into anyway.
- ⚠ **I NEARLY FILED A DEFECT AGAINST MY OWN CORRECT FIX** by reading a screenshot wrong (a
  vacated tray socket read as an empty slot). **Verify the measurement before the defect** —
  drive the DOM.

⭐ **Bought on #44 (The Blueprint), and the first three are the same disease in three dresses — a check that agrees with itself:**
- ⭐⭐ **MEASURING THE RENDER IS NOT ENOUGH IF THE ORACLE SHARES THE CONVENTION.** The side profile shipped
  MIRRORED — showing `401` where the eye sees `104` — and every gate passed, because local-test compared the
  drawn profile against cubes counted in the SAME index order. Both sides of the comparison carried the
  identical bug and agreed perfectly. The tool's own verified law (`front(rot(h)) ≡ reverse(side(h))`) stated
  it and the renderer ignored its own model. **A native panel reading the model found it, not a gate.** The
  replacement asks it in PIXELS — does row *r*'s bar sit on the same side of the panel as row *r*'s face sits
  on the building — so no shared convention can satisfy it by accident.
- ⭐⭐ **A GATE THAT REIMPLEMENTS THE THING IT CHECKS IS TESTING A COPY.** The hint dispatch lived inline in
  `_paint()`, so the Node gate duplicated it — and **three mutations of the REAL dispatch sailed straight
  through**. Extracting it to a pure model function is what made the poison able to work at all. This is the
  marks-its-own-homework rule wearing a new hat: not reading the expectation off the tool, but *rewriting the
  tool inside the test*.
- ⭐⭐ **A GATE YOU HELP PAST IS NOT A GATE.** `hintTurn` shipped DEAD — declared once, selected never — and my
  own smoke test contained a workaround calling it directly, with a comment excusing the dispatch. I wrote the
  excuse instead of reading the dispatch, in a tool whose header advertises a reachability gate.
  ⚠ And **fixing a dead string can create a FALSE one**: the repair then claimed motion on every turn, while
  three of the five FREE settings are turn-invariant. Reachability is now proved by ENUMERATION over the whole
  space, with each branch asserted against its NAMED set.
- ⭐⭐ **THE SAME RULE IN TWO FILES WILL BE HALF-FIXED.** A French exemption went into `apply-`; `verify-`
  carried its own copy of the ban and kept condemning the same correct sentence. The exemption has to travel
  with the ban, and be poisoned in both places.
- ⭐⭐ **`\b` IS ASCII-ONLY, AND ONLY A MUST-FIRE EXAMPLE IN THE POLICED LANGUAGE FINDS IT.** `\byhteensä\b`
  and `\bárea\b` can never match; `\barea\b` misses Swedish *arean*. Three bans were born dead. **A ban tested
  on English alone is tested in the one language where `\b` happens to work.** Use `(?<!\p{L})…(?!\p{L})`.
- ⭐ **THE BAN-TOO-WIDE TRAP, THREE TIMES IN ONE BUILD.** "how many cubes TALL" is a HEIGHT (the tool's own
  subject) and French **`dessinée en volume`** means *drawn in three dimensions*. Each time the ban was mine
  and the prose was correct. Exemptions are an auditable list with a citation, never a loosened regex.
- ⭐ **REACH CONTROLS BY INDEX, NEVER BY ENGLISH TEXT** — "Another BLUEPRINT" contains the word "print", so
  `/print/i` matched the wrong chip and reported a defect in a working tool. ⚠ My throwaway probe then
  "confirmed" it by making the same mistake: **a wrong measurement agreeing with a wrong measurement.**
- ⚠ **AN INVENTED THRESHOLD IS NOT A MEASUREMENT** — twice here: a ">200 overlapping pairs" floor that failed
  at a correct 45, and a "1,000 states" hint floor that condemned two DELIBERATE branches (125 turn-invariant
  boards, 1 empty one). Assert against the named set, not a number you liked.
- ⚠ **`git checkout --` RESTORES FROM THE INDEX AND DISCARDS UNCOMMITTED WORK.** Used to undo a poison
  experiment, it silently reverted fourteen fixes. Restore from a backup you made.
- ⚠ **`'geometry'` IS NOT A `ToolCategory`** (number|measurement|literacy|classroom) — every shape-and-space
  tool sits in `measurement`. The register script now PARSES THE UNION off source and refuses anything outside
  it, because #38 proved the silent version is the one that ships.
- ⚠ **`--fit=auto` CROPS THE PAYLOAD** above 0.85 aspect: the card shipped with both profiles cut off, and the
  generator reported "ok" both times. **Measure the card.**
- ⭐ **THE PAINT ORDER IS DERIVED, NOT COPIED.** `unit-cubes.js` paints z/y/x, correct for the FULL BOX it
  ships and wrong for a ragged one. Solving the projection gives view direction (1,1,1), so ascending x+y+z is
  correct for any shape.

⭐ **Bought on #42 (The Planks), and two of them were caught by things that are not gates:**
- ⭐⭐ **A GATE THAT SAMPLES ONE POINT OF A BAND IS NOT TESTING THE BAND.** The numeral-containment
  check ran the OPENING state (5·9) at every viewport and passed everywhere — while at the top of
  the band a plank's end sits at 99% of the bench, so "16" shipped **clipped in half**. The
  THUMBNAIL GENERATOR found it. Sweep both extremes and both corners, and poison the sweep (it
  fails 9× against the unclamped build).
- ⭐⭐ **A COMPLETENESS CHECK THAT LISTS A SUBSET OF THE REQUIRED FIELDS IS WORSE THAN NO CHECK,
  BECAUSE IT CERTIFIES.** `ToolEntry` has EIGHT required fields; #42 shipped five and the build
  failed the static export of all eleven landing pages — after the register script (which checked
  three) and `preflight-tool-registration` (whose `landing-content` check asserts only a `.slug`)
  had both reported success. ⚠ **tsc cannot cover this: `tool-content/*.json` is untyped at
  runtime.** Both guards now READ THE FIELD LIST OFF THE INTERFACE and REFUSE TO RUN if they parse
  implausibly few — the non-vacuity rule applied to a field list instead of a NodeList. New shared
  check 8 `landing-fields`; ⚠ its poison case KEEPS the slug and strips a different field, or it
  would be testing check 7's condition while staying hollow itself.
- ⭐⭐ **A DEFECT CLASS NEEDS ITS OWN GATE WHEN THE SHARED ONE IS STRUCTURALLY BLIND TO IT.** #40 and
  #41 each shipped a Print chip calling `window.print()` with **no `@media print` block at all** —
  printing the whole web page. `audit-tool-control-liveness` scores it green because `window.print`
  fires, so the control "acts". Gate: `scripts/audit-tool-print-sheets.js`, poison-tested against
  the pre-fix `unroll-tape` out of git (fails 5/7). Both retrofitted.
- ⭐ **THE SAME LESSON HAS TWO HALVES:** moving the numerals to px SIZE while leaving their OFFSET
  in MODEL units put each numeral inside its own grip (16 units = 5px on a phone bench). And every
  gate here measured ONE box against a floor; **none asked whether two rendered things COLLIDE.**
- ⚠ **A `font:` SHORTHAND WITH AN UNQUOTED `Baloo 2` IS INVALID** — the whole declaration is dropped,
  so a `clamp(19px,…)` floor silently never applies. Longhand cannot fail this way.
- ⚠ **A FILTERED RUN THAT MATCHES NOTHING LOOKS EXACTLY LIKE ONE THAT PASSES.** `| grep -E "FAIL|PASS"`
  printed nothing and I read it as clean; the tool was not parsing at all.
- ⚠ **AN INFORMATIONAL READOUT CAN BE AN ARTEFACT OF ITS OWN INITIALISER** — a max that starts at 0
  and only rises reports every value BELOW it as 0. Use `-Infinity`.
- ⚠ **BACKTICKS INSIDE `node -e` OR `git commit -m` ARE COMMAND SUBSTITUTION** and silently DELETE the
  text. It ate identifiers out of MEMORY.md, out of a repair script, and out of a commit message in
  one session. Write the script to a file; commit with `-F`.
- ⚠ **The deploy verification glob missed the data file** — `comparison-planks.*` does not match
  `comparison-planks-pairs.json`, so both the `ls` confirmation and the `chown` skipped it.
- ⭐ **THE NATIVE PANELS READ THE MODEL, NOT THE COPY** — they found a hint instructing a move the
  reducer refuses in that exact phase, one element wearing two jobs under one aria-label, a gate-5
  requirement carried by NO string, and the #41 fourth-named-part defect verbatim (I named the
  hollow while fixing an a11y finding). They also found **two live defects in #41's SHIPPED copy**
  while reading it for register. **Hand the English over as a SOURCE TO AUDIT.**
- ⚠ **A CONSTRAINT YOU IMPOSE CAN BE WRONG:** I banned digits in `metaTitle`, but every sibling ships
  `Klasse 1-2` / `cycle 2` / `K-2`, no gate forbids it, and my own EN violated it. The no-digits
  law is for the APPARATUS, not the landing SEO.

⭐ **Bought on #43 (Upright and Flat), and the first one is the most expensive lesson in the program so far:**
- ⭐⭐ **A FIX THAT SATISFIES ONE GATE CAN BREAK AN INVARIANT NO GATE IS WATCHING, AND THE SUITE STAYS
  GREEN.** To clear a desktop cut-off I capped the bench's HEIGHT — `max-width:660px` +
  `max-height:560px` on an `aspect-ratio:1/1` box. That is not a smaller square; it is a **660×560
  rectangle**. The SVG letterboxed to 560 with a 50px inset while the HTML handles stayed positioned
  as a % of the 660-wide BOX, so every handle drifted off the mark it drives (14.6px at A, **24.2px
  at B** — the error grows with distance from centre, exactly as letterboxing predicts) and **each
  mark rendered as TWO CIRCLES**, on a tool whose entire subject is two marks. verify 76, mutate
  46/46, local-test 327, smoke 65, layout 396, print 40, liveness 33/0/0 — **all green**. The layout
  gate measures chips and hint lines; the pointer drags go through `getScreenCTM`, which is correct
  in BOTH geometries; the model never knew. **I found it by reading the 768px render, which is why
  that step is in the definition of done and is not a formality.** Cap the WIDTH: the square is
  structural, since `(x,y)→(W−y,x)` is an isometry only on a square.
- ⭐⭐ **TWO NUMBERS THAT AGREE ARE A COINCIDENCE WAITING TO END.** The residual 4.09px after the
  square was restored was a hand-written 14-unit gap between two formulas that were never meant to
  agree — the SVG dot at `-6`, the HTML grip at `-20`. One `_markX()` evaluated twice: 0.01px.
- ⭐⭐ **A GATE CAN BE UNABLE TO ATTACH ITS OWN INSTRUMENT, AND REPORT THAT AS A DEFECT.**
  `lcs-shell.js:482` builds the api with `Object.freeze` and `t` is **non-writable**, so wrapping it
  silently no-ops in sloppy mode. My first reachability recorder did exactly that and reported
  "0 keys asked for" in all eleven locales while every string rendered — a gate failing a CORRECT
  tool. Measured with a property descriptor rather than assumed. The shell resolves
  `i18n.t(tool.strings, key)` at CALL time, so the recording point is a **Proxy over the tool's own
  strings object** — it needs nothing writable. And a recorder installed after mount cannot see what
  was read AT mount: three aria keys scored "never asked" until the build was re-run through it.
- ⭐⭐ **A POISON THAT IS STOPPED UPSTREAM TESTS NOTHING.** My first poison for that gate injected a
  20th key; `apply-`'s ORDER check refused it, so the run failed for a reason unrelated to
  reachability and told me nothing. The real poison is the #39 shape — a live `t()` call left in a
  **DEAD BRANCH** — which a source scan passes and this gate names.
- ⭐⭐ **CLONING A GATE COPIES ITS SELECTORS *AND* ITS GLOBALS.** Both locale gates drove
  `window.ComparisonPlanks` with #42's `{phase,dx,dy}` state into a `{lo,a,b,tipped}` tool. They
  surfaced ONLY because that global is absent here — **had the two tools shared a global name, 11
  locales and 396 layout cells would have been certified off one untouched opening frame.**
- ⭐ **LIVENESS IS NOT CONSEQUENCE, PER CONTROL.** `audit-tool-control-liveness` scored 33/0/0 over 25
  paths while local-test had ONE consequence assertion for ELEVEN controls. Assert what each control
  changes ELSEWHERE — **and what it must NOT change**, since half of them are defined by what they
  leave alone (mark B changes the span and must not touch the liquid; that is the whole difference
  between the two marks).
- ⚠ **`git checkout` NORMALISES LINE ENDINGS, AND MULTI-LINE MUTATION NEEDLES ARE SILENTLY SENSITIVE
  TO IT.** Seven needles went blind after a plain `git checkout --` restored the file through
  `core.autocrlf`. The recorded rule ("never edit through Python text mode") is about MY edits and
  would not have helped. **Fix it in the harness** (collapse `\r\n` before searching) — and note the
  only reason it wasn't seven silent passes is that the harness counts a missing needle as a FAULT.
- ⚠ **A NEEDLE THAT ENCODES THE CURRENT TEXT OF WHAT IT MUTATES HAS A HALF-LIFE.** Four locale
  needles carried the English literal inline and died the moment `apply-` rewrote the strings block
  for eleven locales instead of eight (alignment padding). Self-anchor them, and **throw** rather
  than skip: a dropped needle shrinks the total while the run still says "every mutation killed".
- ⚠ **THE BAN WAS TOO NARROW, AND THE OBVIOUS WIDENING WOULD HAVE BEEN TOO WIDE.** The unit ban
  matched Finnish `aste`/`asteen` but not `astetta`, the partitive a Finn actually says. Widening to
  `\baste\w*` would then have condemned **`asteikko`, which means SCALE** — the one noun the Finnish
  panel needs for this tool's central part. List the case endings explicitly.
- ⚠ **MY REQUEST TO THE PANEL NAMED THREE KEYS THAT EXIST NOWHERE** while omitting three the runtime
  reads. Both lists were 19 long, which is why it read as a match. I wrote it from memory; the panel
  read the tool and refused it. **Write the request from the artefact too, not just the assertions.**
- ⚠ **A `*/` INSIDE A BLOCK COMMENT CLOSES IT**, and `enNeedle`-style regex built in a template
  literal loses `\s` — both cost a parse error each. Same family as the recorded backtick trap.

⭐ **Bought on the #41 REBUILD (2026-08-06), after the operator reported "I could not set the flag":**
- ⭐⭐ **A GATE SUITE CAN CERTIFY A CONTROL IT HAS NEVER TOUCHED.** Every `.urt-flag` assertion in
  ELEVEN scripts was `!!querySelector`; the flag was only ever moved by calling the model inside
  `page.evaluate`. Its three DOM paths each carried a comment saying a liveness gate had once
  reported them dead — and **not one was driven by any test**. The flag shipped INVISIBLE: a 30-unit
  pennant renders under 20px on the 660px bench the tool actually gets, behind an 18px opaque
  handle-dot, at 45% opacity, which is the universal *disabled* signal. **Existence is not
  reachability; assert that the control MOVES SOMETHING, with a real pointer.**
- ⭐⭐ **MEDIA QUERIES INSIDE AN IFRAME RESOLVE AGAINST THE IFRAME.** All three of the tool's wide
  tiers were keyed `min-width:1367px` — dead on the 704px surface a teacher uses. It went unseen
  because **both QA renders were taken STANDALONE**, where they do fire. ⚠ **Render QA at the
  EMBEDDED size, or you are photographing a surface nobody visits.**
- ⭐⭐ **AND DO NOT INHERIT THE SIBLING'S DIAGNOSIS.** The recorded 422px iframe-height pin is real
  — for tools that bind `#lcs-root{height:100%}`. This one never did, so its height was already
  content-driven and the "fix" would have been cargo cult. **Measure the specific tool.**
- ⭐ **A CACHE KEY MUST NEVER OUTLIVE THE NODE IT DESCRIBES.** The build/paint split memoised the
  512-point geometry; `_build()` replaced those nodes with empty ones and left the keys set — a
  bench with a caliper, a runway and **no shape and no cord at all**. Intermittent, because it needs
  a rebuild AFTER a paint, which is exactly what a data fetch does.
- ⭐ **A GUESS SPACE THAT OPENS ONE WAY IS NOT A GUESS SPACE.** Sizing the apparatus to fill the
  runway put every answer at ~97% of the scale, so a child could guess short but never long.
- ⭐ **TWO THINGS NAMED THE SAME THING, AND ONLY ONE LOOKED BROKEN.** `.urt-lock` was both the
  padlock icon (`position:absolute;width:15px`) and the Print chip's modifier — so the Print BUTTON
  was absolutely positioned into the card corner at 34px wide.
- ⭐ **`justify-content:center` ON AN OVERFLOWING FLEX ROW PUTS THE FIRST ITEMS BEYOND ANY SCROLL.**
  At 360 the shape shelf parked mid-row with the first shape unreachable. Use `safe center`.
- ⭐ **A PREFIX COMPARISON IS NOT A COMPARISON.** My hub-card check compared the first 45 characters
  and reported "every description matches" while twelve stale words sat further down the same
  string — a wrong measurement agreeing with a wrong measurement.
- ⭐ **A SYNC THAT SILENTLY MATCHES NOTHING IS WORSE THAN NO SYNC**, because it looks like
  agreement: a `JSON.stringify` needle against a single-quoted file reported "0 strings synced".
- ⚠ **`grep -c FAIL` RETURNING 0 CAN MEAN THE GATE CRASHED**, not that it passed — check the exit
  status and the summary line, never the absence of a word.
- ⭐ **THE MODEL LENGTH AND THE PICTURE'S LENGTH ARE TWO QUANTITIES.** Asserting 1e-6 on a polyline
  serialised with `toFixed(3)` over 360 vertices is asserting a precision the data does not carry —
  and, here, that a theorem is false.
- ⭐ **TEN NATIVE PANELS CONVICTED THE ENGLISH AGAIN, AND ONE CONVICTION WAS A REPEAT OFFENCE.**
  9 of 10 found `gateBody` PRINTED THE ANSWER on a panel the class sees; 7 found `acrossUnit` was a
  **verbatim regression of the previous round's own recorded finding**, in the file I had read
  before writing it. **Hand the English over as a SOURCE TO AUDIT — and re-read the defect list of
  the last round before writing the next one.**

### 23.7 What is NOT in scope
**Closed strands — do not re-propose:** time · money · capacity/weight/non-standard length · all corpus science (the repo proves the art does not exist) · puzzles-with-a-solution (they fail gate 5 — solving ends the interaction). The **rejected list with reasons** (Pin Board, Standing Line, Pairing Rail, Fold-and-Cut, Number String, Same/Different, a generic slow-reveal runtime, Clothesline Math, Ten Bridge, Compass Rose…) is in the companion — read it before proposing anything new. **C4 The Splitting Key is corpus-blocked** until `object-attributes.json` is reviewed past 456/933.

**Positioning constraint (marketing, not engineering):** these routines are **"research-based, NOT evidence-based"** — zero efficacy studies exist for WODB / Splat! / Esti-Mysteries / Notice-and-Wonder / Estimation180 / choral counting. Never claim an effect size they do not have. Subitizing is the one genuine exception, and `number-talk-easel` already implements it.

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

## 25. nt20-C — the LAST batch of 20 printable worksheet types × (1 base + 5 variations) × 11 locales = 1,320 (DESIGNED 2026-09-13/14; BUILT + LIVE 2026-09-20 — 1,295 decks + 1,295 landings, hub gate hard)

**SoT = `docs/worksheet-gen/b3-designs/README.md`** (the 20 types + ids, the per-type design files `<ID>-<key>.md`, the build recipe cloned from nt20-B/-VAR, the open items, the cross-type rulings) + memory `project_nt20c_design.md` (resume state). **Trigger: "build the last batch of 20 worksheet types and their expansion"** → read the README first, then the 20 design files, then run the recipe; never re-research selection or demand (four expert panels + 11 autocomplete harvests did it: `_PANEL-FINDINGS.md`), never re-design (each file is the contract; native panels refine per locale under `_STUDIO-BRIEF.md`). **Design phase COMPLETE 2026-09-14: all 20 final design files exist** (each with `_work/<ID>-{pedagogy,design,critic}.md`); the README carries the hub-gate expectation matrix (design total ≈1,247 of 1,320 — every gap is a recorded per-locale refusal) and open items 1-12 the build must clear first (the `÷` glyph in the shared array/number-line factories, `animal-facts.json`; item 1 "Free printable" is RULED — see below). **BUILD COMPLETE 2026-09-20:** Phases 0–8 shipped (memory `project_nt20c_worksheet_types.md` is the record; the 09-14 session was cut by the weekly limit mid-Phase-6 and resumed 09-20). 1,295 decks published + repointed, 1,295 landings live, `verify-hub-type-rows.js` now HARD in `deploy.sh`; the taxonomy carries 115 `axes.exercise-type` keys (29 apps + 86 printable families). ⭐ The per-locale landing panels, reading every render, surfaced ~40 shipped-string / bank / generator defects (title says circle while the page ticks; instructions naming boxes that do not exist; a truth face printing one fact twice through two frames; a cloze face repeating an answer; a title naming a five-verb pool the page draws two of) — every one fixed at the source and regenerated; the recipe's lesson: **a landing panel that must describe the RENDER is the cheapest review the sheets ever get — brief it as an audit, not as copywriting.** Open follow-ups are listed in the README status line.

⭐⭐ **Why past batches vanished from the `/worksheets` sidebar (measured 2026-09-13):** the rail is CORPUS-derived and grouped by taxonomy SUBJECT via `apps.<key>.default_subject` — a family key registered in `axes['exercise-type']` but WITHOUT `apps.<key>` is rendered NOWHERE in the rail while `?type=<key>` still works when typed; labels use `name.<locale>` with no en fallback; rows = the landing corpus only (`applyLandingFilters`, exact `coordinate.type`); the old hub strip is DELETED (`56f5a388`); the landing file cache refreshes only on deploy. Every new family therefore needs `apps.<key>` + slug/name ×11 + one landing per face per locale + commit + deploy, and the build session adds `scripts/verify-hub-type-rows.js` (expected rows per key × locale from the design files' refusal matrix; poison-tested; wired into `deploy.sh`).

Standing rules from the design phase: ONE fan mechanism for non-theme axes (`unitAxis`); themeless types draw from a cross-theme picture index; boundary-printing syllable faces use only TeX-agreed entries (EN approved boundaries are often rule-only); the grapheme `chunks` layer exists only in de/nl/sv/no; refusals lower the hub-gate expectation per locale explicitly, fillers never pad a page; **the "Free printable" meta lead is RULED (operator 2026-09-14): correct in SEO METADATA only (title / meta description / OG / JSON-LD — the free tier grants 3 PDF downloads a month) and forbidden in anything the user can SEE (landing h1 / eyebrow / body, the printed sheet, deck.html h1 / instruction, hub cards) — the build session lints visible fields for a free-predication per locale, never the bare word.**

---

## 26. nt10-D — the (then) last batch of 10 NEW printable worksheet types × (1 base + 5 variations) × 11 locales (DESIGNED 2026-09-21; **BUILT + LIVE 2026-09-23 — 652 decks + 652 landings, every deck repointed, hub gate HARD**)

**SoT = `docs/worksheet-gen/b4-designs/README.md`** (files, the 10 types + ids, the 12-step build recipe re-pointed to b4 names, open items, cross-type rulings, the hub-gate expectation matrix) + **`_PANEL-FINDINGS.md`** (the LOCK + per-locale native heads/tiers/harvest counts + per-type pedagogy/faces/traps + the honest click model ≈ 970-2,050/day at maturity) + the per-type design files `<ID>-<key>.md` (7 sections: identity · base page · faces 2-6 · native rebuild ×11 · data + gates · SEO · hub contract) + memory `project_nt10d_design.md` (the lock, every ruling the build obeys, the facts measured, the backlog). **Build trigger: "build the last batch of 10 worksheet types and their expansion"** → read the README first, then `_PANEL-FINDINGS.md`, then the 10 design files, then run the recipe; never re-research selection or demand (four expert panels + a seeded 11-locale autocomplete harvest `scripts/seo-research/harvest-candidates.js` + a Nordic re-probe + a water-cycle probe did it), never re-design (each file is the contract; native panels refine per `_STUDIO-BRIEF.md`).

**The lock (2026-09-21):** tangram K-353 · human-body K-354 · five-senses K-355 · weather K-356 · recycling K-357 · cloze G1-350 · odd-and-even G1-351 · pronouns G1-352 · question-words G1-353 · rounding G2-346 (faces from K-358+ / G1-354+ / G2-347+ / G3-385+). `dominoes` dropped (content-swap faces, 0 Nordic demand); `cube-nets` backlog (above band in 6 of 11). Rulings that bind the build: compound heads ×11 for human-body and weather (both bare heads are THEME slugs); printable-only decks ship NO answer key so no meta promises one; the 4 science types need an 11-locale science strand literal added additively to `strand-names.ts` (the OA/NBT rows also misrender for odd-and-even/rounding → per-locale literals from each final's table B); `lib/b4-common.js` (b3's `bank()` reads `data/b3/` only); NEW primitives `tangram.js` / `body-figure.js` / `water-cycle.js` / `bin.js` each with a render-measuring verify, plus additive `bands`/`numerals:false` on `thermometer.js`; `≈`/`→` are OUTSIDE every font unicode-range (SVG glyph, codepoints banned as text); the b3 science factories overflow the fi 677 stack / the 5-bin pill width → b4 components, never edit the factories; `hub-expectations.json` is exported by `tools/export-hub-expectations.js --batch=b4` and `verify-hub-type-rows.js` must be wired to read it (b3-only today) with `--warn-missing-keys` until the batch lands; refusals on record: recycling en F4, cloze da F3, pronouns es + fi F3; the taxonomy goes 115 → 125 keys at the build.

**BUILT + LIVE 2026-09-23.** **652 decks** published and audited N/N clean in all eleven locales (en 59 · de 60 · es 59 · pt 60 · fr 60 · it 60 · nl 59 · sv 59 · da 58 · no 60 · fi 58 — every gap a recorded per-locale refusal: recycling F4 in en/nl/sv/da/fi, cloze F3 in da, pronouns F3 in es + fi) · **652 landings** at `/<loc>/worksheets/<slug>`, each written from the render by a native panel, all 11 locales passing every locked similarity threshold with 0 duplicate titles or metas · **652 decks repointed** to their landings (missing=0 in all eleven) · IndexNow 652/652 HTTP 200 · taxonomy **125 keys** · `verify-hub-type-rows.js --expect=…b4-designs/hub-expectations.json` **HARD in `deploy.sh`** (the `--warn-missing-keys` escape dropped), 143 cells / 839 rows PASS. Hub render + order verifiers PASS ×11; `/<loc>/worksheets?type=<key>` returns the 6 faces live in de, fi and pt.

**The four traps this build paid for, each worth more than the fix:**
1. ⭐⭐ **A b4 string lives in TWO places and the family gate reads the one the page does not print.** `data/b4/locales/<fam>.<loc>.json → strings.<mode>` is what `verify-b4-<fam>.js` asserts on; `i18n/strings.<loc>.json → <ID>` is what the generator PRINTS. `apply-b4-locale.js` writes both, so a later hand-edit to a bank goes green and reaches no deck. Five corrected strings did exactly that. Gate: `tools/check-b4-string-parity.js` (every bank string must appear verbatim in the built i18n; refuses to report success on fewer than 10 banks) — 0 across **1,186 strings in 100 banks**.
2. ⭐⭐ **An answer-position tell must be measured in BOTH directions and on the SHIPPED instance.** G1-369's parity leak was not closed by the odd row width, it was INVERTED (83.3% opposite); the range now straddles the one-row/two-row boundary at a measured **50.0%**. G2-348 shipped `oddIdx [3,2,1,0]` — a staircase — **in all eleven locales at once**, because the instance seed carries no locale; a sweep of random seeds read 0.0% and looked like a refutation. Its sibling G1-370 is a recorded 100% exception with every legal alternative measured and refused.
3. ⭐ **`git status` is part of a deploy.** The Nordic half of the batch — 20 taxonomy slugs, 20 names, 40 topicMeta lines — sat modified and uncommitted while I read the local file and called it done. The hub gate failed the deploy with 43 findings, which is exactly what it exists for.
4. ⚠ **A stale server taxonomy silently produces ENGLISH slugs.** sv/da/no/fi published before that commit landed, so publish-cli fell through to `slug.en` and 235 decks shipped under English slugs (repoint then reported missing=52-54). Unpublish-and-republish does NOT recover it — the surviving `@@unique([language,titleHash])` on the archived rows blocks re-INSERT with `TITLE_NON_UNIQUE` — so the 235 archived rows had to be deleted under a strict predicate before the republish. **Verify the server's taxonomy carries the locale before publishing that locale.**

Resume pointer + per-family commits + panel findings: memory `project_nt10d_worksheet_types.md`; plan `resilient-spinning-goblet.md`.

The design-session "continue = resume the design" rule is RETIRED (design complete 2026-09-21): §20.9's "continue" mapping (the Swedish fan-out) is back in force. Two distinct triggers remain: "build the next tool" → §23; "build the last batch of 10 worksheet types and their expansion" → this section.

---

## 27. nt10-E — 10 MORE printable worksheet types × (1 base + 5 variations) × 11 locales (operator /goal 2026-09-23; **BUILT + LIVE 2026-09-23 — 624 decks + 624 landings, every deck repointed, IndexNow 624/624, hub gate HARD**)

§26 called nt10-D "the last batch"; the operator's /goal of 2026-09-23 overrode it. **SoT = `docs/worksheet-gen/b5-designs/README.md`** (the 10 types + ids, the recipe, the shipped hub matrix) + `_PANEL-FINDINGS.md` (the lock + click model) + the 10 finals `<ID>-<key>.md` + memory `project_nt10e_worksheet_types.md`. Tools are the b4 spine cloned to b5 (`lib/b5-common.js`, `templates/components-b5/`, `tools/*b5*`, `gen-b5-landings.js`, `b5-publish-locale.sh`).

**The ten:** 2d-shapes K-368 · road-safety K-369 · family K-370 · plants G1-376 · animal-life-cycles G1-377 · earth-and-space G1-378 · maps G1-379 · digraphs G1-380 · synonyms G2-358 · word-parts G2-359 (faces K-371–378 / G1-381–397 / G2-360–376 / G3-392–399). Shipped **624 of 660**: en 60 · de 60 · nl 59 · pt 59 · fr 59 · fi 59 · sv 54 · da 54 · no 54 · es 53 · it 53 — every gap a recorded refusal (digraphs whole family es/it/sv/da/no; digraphs F4 pt + nl; word-parts F1 it, F3 fi, F4 es/fr). Taxonomy **135** keys. es is **es-MX** (SEP/NEM, ALTO, catarina) — brief es panels as Mexico, never LOMLOE.

**How the quality was bought (the record for the next batch):** native content panel ×10 → apply → **landing panels briefed as an AUDIT of the render** (≈400 findings over three passes) → three generator/gate rounds + two native data rounds → re-render → landing touch-up. Every new rule is gated in every locale and poisoned both ways. The classes the landing panels found that no gate had: answer tells by POSITION or ROTATION (cut strips that are a rotation of the answer order; tags in a 3-2-1 staircase; STOP always left; signs printed in class pairs; box counts that give the group size — fixed by EQUAL group sizes); two right answers (a square offered "rectangle"; a sign sentence fitting two signs, now gated by a hand-read claim table `MEANING_READ`; synonym cards with two partners; a "said" frame taking two verbs); a fact naming its own column; pictures a child names differently (lamb/sheep, squirrel/fox, a lavender swatch as "Rechteck", a baby elephant for "big"); instructions naming apparatus that is not drawn (a stone, socks, "the plant" where one per row is wanted); a page-level French typography defect fixed at render in `page/shell.js` (fr only, text nodes only — strings keep plain spaces because they feed SEO titles).
⚠ A b5 string lives in the draft, the bank block AND `i18n/strings.<loc>.json` — apply locales from the draft ONE AT A TIME (shared files: taxonomy, strand-names, messages); `tools/check-b5-string-parity.js --all` must be 0 and `out/draft-drift.js` must show no drift before any fixer edits a draft.
⚠ A pooled gate sample that is too small invents a tell: the earth-and-space row-1 share read 63 % at 40 seeds and 54 % at 400 — raise the sample, never the threshold.
⚠ The seo-landing gate's "NO theme-noun in P1" lint is advisory for themeless families (nt10-D's landings carry it too); the binding checks are similarity + duplicate titles/metas (0 FAIL, 0 dups ×11).

**Live proof (2026-09-23):** `verify-hub-type-rows.js --expect=…b5-designs/hub-expectations.json` HARD in deploy.sh and PASS on the server (the 5 refused digraphs cells report "0 expected"); real-browser click on the sidebar entry lists exactly its worksheets (en 2D Shapes 6, fi Aurinkokunta 6 after opening its group), and a scripted pass over all 11 locales matched badge = rendered cards for every one of the 105 entries. Click model (panels' midpoints, 9-15-month maturity): ≈780-1,380/day, midpoint ≈1,080, near zero for the first 2-3 months.

---

## 28. nt5-F — 5 printable worksheet types × (1 base + 5 variations) × 11 locales (operator /goal 2026-09-23; **BUILT + LIVE 2026-09-25 — 318 decks + 318 landings, every deck repointed, IndexNow 318/318, hub gate HARD**)

Built in a cloud session, deployed from the PC. **SoT = `docs/worksheet-gen/b6-designs/README.md`** + `DEPLOY-HANDOVER.md` (the deploy recipe) + memory `project_nt5f_worksheet_types.md`. Tools are the b5 spine cloned to b6 (`tools/*b6*`, `b6-prepare-upload.js <loc>` on the PC → scp → `scripts/publish-cli/b6-publish-locale.sh <loc> [--confirm]` on Hetzner).

**The five:** story-sequencing K-379 · healthy-habits K-380 · habitats G1-398 · sink-or-float G1-399 · cursive-writing G2-377 (faces K-381–384 / G1-400–408 / G2-378–387 / G3-400–401). Shipped **318 of 330**: 30 in en/de/es/fr/it/pt/nl/da/no, 24 in sv + fi (cursive-writing refused whole-type: no joined school script, no Playwrite SE/FI). Taxonomy **140** keys. Cursive uses vendored Playwrite fonts in their own `cursive-fonts.css`; its gate (`qa/verify-b6-cursive-writing.js`) is judged on the PC only (Linux renders the fonts 1-2 px differently). de cursive ships VA + LA. Per-locale `banks.habitats.excludeAnimals` (da/de/es: moose).

**Also shipped:** G1-204 (science-sort, all 55 decks ×11) republished in place — the bank listed a plastic spoon as "sink"; now tools/bolt. 55 UPDATE, audit clean ×11, then the K-205 post-update injector list re-run (the update path writes a bare deck.html).

**Traps paid for on this deploy:**
1. ⚠ **Description band at publish.** en K-384's long title pushed every middle sentence past 170 chars, so the bare 117-char core shipped and publish-bulk refused it (`DESCRIPTION_LENGTH_TOO_SHORT`). No gate before the server dry-run checks the 120-170 band — check pooled ZIP descriptions on the PC before uploading.
2. ⚠ **A dangling legacy symlink fails a per-locale injector for the whole locale.** `decks/pt/chart-count → contagem-em-grafico-v1` (target gone since the June re-slug) made `inject-analytics-beacon.js --locale=pt` exit non-zero after applying all 30 new decks; the remaining pt steps were run by hand with `--slugs-file`.
3. The landings shipped with the first deploy before 10 locales' decks existed (about an hour of 404 download links); acceptable, but publish-then-deploy (b5 order) avoids it.

**Live proof (2026-09-25):** dry-run slugs = landing `canonicalDeckSlug` 318/318; audit clean ×11 except es 28/30 (2 × TITLE_LENGTH_TOO_LONG, see below); repoint missing=0 ×11; 318 landing URLs HTTP 200; IndexNow 318 → 200; `verify-hub-type-rows.js --expect=…b6-designs/hub-expectations.json` HARD in deploy.sh and PASS on the server; real-browser click on every sidebar entry in all 11 locales: badge 6 = 6 cards (cursive absent in sv/fi).

**Open:** es `secuencias-de-cuentos-g1402` + `-k381` titles longer than a SERP shows; the art/layout items in DEPLOY-HANDOVER §6; the dangling pt symlink; b5 + b6 decks carry no `lcs-meter-js` (dark paywall hook, publish scripts never ran `inject-meter.js`).

---

## 29. nt2-G (b7) — the two FLAGSHIP worksheet types `find-the-differences` + `how-to-draw` × (1 base + 10 variations) × 11 locales = 242 (operator /goal 2026-10-09; **BUILT + LIVE 2026-10-09, every deck REPUBLISHED in place 2026-10-10 — 242 decks + 242 landings, every deck repointed, IndexNow 242/242, hub gate HARD**)

**SoT = `docs/worksheet-gen/b7-designs/README.md`** + the two operator-requested method records **`METHOD-find-the-differences.md`** and **`METHOD-how-to-draw.md`** (the template for every future expansion: where a picture may come from, how a difference / a drawing lesson is made and gated, the human read, the eleven faces and their measured pins, the native text, the gates, the SEO, the review round, the publish recipe, every trap) + `_PANEL-FINDINGS.md` (the lock + the honest click model) + memory `project_b7_flagship_fd_htd.md`. Tools are the b6 spine cloned to b7 (`tools/*b7*`, `lib/b7-common.js`, `templates/components-b7/`, `b7-prepare-upload.js <loc>` on the PC → scp → `scripts/publish-cli/b7-publish-locale.sh <loc> [--confirm]` on Hetzner).

**The two families (art ONLY from the image library, never drawn):** **find-the-differences K-395** (faces K-397 three big · K-398 colour · G1-412 seven in two pairs · G2-388 ten in two pairs · G1-413 how many (secret count) · G1-414 what changed, tick the words · G1-415 mirror + fold · K-399 what is missing · K-400 picture pairs · G2-389 write what is different) — every deck ships PDF + a tap-the-differences SCREEN + an answer key with numbered rings (the first fully interactive printable family: `INTERACTIVE_PRINTABLE_FAMILIES` in `frontend/config/interactive-exercise-types.ts`); the scenes are the reviewed Color-by-Number line-art scenes densified with theme props (`lib/fd-scene.js`, `lib/fd-compose.js`, `data/fd/`), a difference is ONE op on ONE drawing (remove · add · swap · mirror · move · scale · detail · colour) that passed a raster diff gate at build time. **how-to-draw K-396** (faces K-401 simple shapes · K-402 trace then draw · K-403 finish the drawing · G1-416 grid · K-404 draw + write the word · G1-417 draw in a scene · G1-418 order the steps · G1-419 copy each step · G2-390 draw + write 3 sentences · G2-391 from memory) — PDF only; the 4–5 steps are derived from the drawing's own ink (`lib/htd-steps.js`, `data/htd/`), new lines orange, earlier lines black, the last card all black. Taxonomy **142** keys. Shipped **242 of 242** (no refusals).

**How the quality was bought:** 2 design studios (pedagogy → two designers → critic) · native content panels ×10 (da/no/fi drafts authored by the build session, then native-checked by their landing panels) · landing panels ×10 briefed as an AUDIT of the render · 2 native reviewers over the build session's six landing sets · ONE pedagogy + native reviewer over every page's visible text ×11 · ONE visual reviewer per family over the page sheets — ≈ 30 agent runs over the whole programme, never more than two in flight. Every finding fixed at the source and every locale regenerated (twice).

**Traps paid for (each in the METHOD files; the ones that change the recipe):**
1. ⚠⚠ **A pool generated before a pin or engine change ships the OLD scene** (es/pt/nl shipped the ostrich word scene after the farm pin) — `check-b7-zips.js` fails any ZIP whose `-u<unit>` suffix is not the face's pin; regenerate EVERY locale after any pin/engine change.
2. ⚠ **`b7-prepare-upload` regenerates the WAVES, never the face SPECS** — a row change needs `gen-b7var-specs.js --overwrite` first (the word face carried the detail op through a whole regeneration).
3. ⚠ **The deck slug is `<type slug>-<variant_id>` and `variant_id` carried the unit** (`k395-gardendogrich`) while the landings name `<family>-<id>`: wave flag `unitInSlug:false` (cli.js → emit/manifest.js). **Compare the dry-run's predicted slugs with the landings' `canonicalDeckSlug` before `--confirm`.**
4. ⚠ **A string the EN source gets wrong multiplies by seven** — the write-face "ticks the ledger", the order-face "check on the base page", the word-face "one handwriting line" were copied into six locales' landings before a panel caught them; audit EN against the render BEFORE fanning out.
5. ⚠ **V2 word order** — a Nordic/German write starter + verb-led chunk is ungrammatical; the starters are labels (`Bild 2:` / `Billede 2:` / `Bilde 2:`) or carry the verb (`Auf Bild 2 ist` + bare chunks).
6. The colour op must recolour EVERY same-crayon part of a drawing (a purple frog with green legs reads as broken); a key ring is pulled 8 units inside the panel; the detail op leaves the word faces (a 7 mm window change nobody can name).
8. ⭐⭐ **A COLOURED PICTURE MUST BE FULLY PAINTED** (operator 2026-10-09: "unpainted spots"). The reviewed Color-by-Number keys number only the BIG parts; every small cell (wing cells, feather stripes, petals, a chick's wing) stayed paper-white and the painted page looked half-coloured — the family gate, the robot, the ZIP checks and the visual reviewer all passed it. `lib/fd-scene.js paintSmallCells` now gives every small white cell its neighbouring part's colour after the CBN inheritance (only an eye white round its pupil stays white; a cloud planned white stays white); the family gate asserts > 95 % painted small-cell area on EVERY colour-face unit with poisons PR15/PR16. After any colourer change: `fd-build.js --only=<base> --rich` (`--only=<id>-rich` matches nothing and silently rewrites nothing), regenerate every locale, READ the colour page.
9. ⭐⭐ **EVERY PAGE FILLS THE BODY** (operator 2026-10-10: "a big blank area at the bottom"). The faces were built to a 660–677 px worst-case-chrome guess; measured in the browser (`qa/b7-body-measure.js`) the shell body is 766 px, 733 at the tallest SHIPPED chrome (2-line title + 3-line instruction). Budgets now 724/724 (ladder/strip) and 728 (FD stack), the mirror face became TWO scenes of two differences under one fold line, strip papers are HEIGHT-bound; both gates assert 620 ≤ stack ≤ 740 at the tallest shipped chrome; `qa/b7-page-use.js <loc>` reads the lowest ink row off the PNG (87–96 % now, was 54–87 %). ⚠ A locale's word strip can wrap one line more than English (da's change phrases) and push a page 10 px past the footer: size strips to the page and keep a margin, and let the ZIP check (footer-overlap QA) be the gate, not the English render. ⚠ Widening the two-pair columns to 314 hid the first column's index tab under the second column's frame on every two-pair page (live since the first publish, seen only when READING the Swedish render for the fill) — the first column's tabs now hang off its LEFT edge at 300-px panels; a fill fix is read on the whole page, not measured on one number.
7. `b7-publish-locale.sh` runs the four publish-wave steps the b3–b6 scripts skipped (end-of-deck links · embed-hide · deck action strip · METER + `--check`), hreflang last; the dangling pt `chart-count` symlink that broke the beacon injector (§28 open item) is removed.

**Live proof (2026-10-09, republished in place 2026-10-10 after traps 8–9):** dry-run slugs = landing `canonicalDeckSlug` ×11; publish 22/22 and audit clean ×11; repoint missing=0 ×11; IndexNow 242 → 200; `verify-hub-type-rows.js --expect=…b7-designs/hub-expectations.json` HARD in deploy.sh and PASS on the server; en landing + FD deck played in a real browser (11 tap targets ≥ 61 px, 5 taps, Check → celebration); real-browser sidebar clicks in en/de/fi. Honest click model (`_PANEL-FINDINGS.md`): ≈ 310 · 590 · 880 /day at 9–15 months; the operator's 500/day sits below the mid band.

**Open:** the raw `__SUGGESTION_n` deckend placeholders every printable deck's dry-run warns about (catalogue-wide, pre-existing on b6 decks); "bigger" is the most frequent change kind family-wide (a kind-mix rebalance is a measured follow-up, not a defect); the K-061 June spot-the-difference type keeps its titles.

---

## 30. b8 — Handmade Mazes (`maze-puzzles`), base + 19 faces × 11 locales = 220 (operator /goal 2026-10-11; **BUILT + LIVE 2026-10-12 — 220 decks + 220 landings, hub gate HARD**)

**SoT = `docs/worksheet-gen/b8-designs/METHOD-maze-puzzles.md`** (the template for every future maze expansion: what a page is, where the art comes from, the engine, the oracle, the twenty faces, native text, gates, reviews, SEO, every trap, the publish recipe as run) + `K-405-maze-puzzles.md` (the design contract) + `_PANEL-FINDINGS.md` (lock + click model 330 · 620 · 940 /day) + memory `project_b8_handmade_mazes.md`. A NEW family, separate from the grid `mazes` family (operator ruling 2026-10-11).

**What shipped:** 20 picture-scene mazes per locale (orchard, park, jungle, river, underground, town shortest way, babies and mothers, tangled kite strings, collect carrots, avoid walruses, ABC capitals, lowercase, letter hop, numbers 1-20, skip by 5s, sums that make 10, subtraction within 20, first sound, running total within 100, B&W colouring) — every deck PDF + a `trace-path` screen (drag along the roads, Check, Go back, per-face teaching hints) + an answer key. Engine `scripts/worksheet-gen/lib/hm-*.js` (graph, seven generators, composer, raster oracle on the rendered page); art = colour library drawings placed by their measured INK box, embedded from `cache/themes-512`.

**Traps paid for (the ones that change the recipe):**
1. ⭐⭐ **A source defect multiplies by eleven.** Two native reviews (deck text, then landings) found four errors every locale had inherited from English: one kite string ends at a BALLOON; "do not pass a walrus" (= do not walk near one); n/u are not mirror letters; the carrot page's one answer depends on "without using a path twice", which the paper never printed. Audit the EN source against the render before fanning out.
2. ⭐ **Layouts differ by alphabet length** — the ABC page for 29-letter alphabets (sv da no fi) and es carries a comet, not the satellite the 26-letter layout has; landings describe what EVERY locale's page shows (read each locale's sheet, not the English one).
3. The deck description is assembled from the title + level + a middle; a long title can leave NO middle in 120-170 (fi G2-393 core = 118) — shorten the family SHORT skill sentence and run `tools/check-b8-zips.js` on every pool before upload.
4. Embedding the 1536 px library source made every PDF 5.7 MB — embed `cache/themes-512`.
5. Never rebuild a pool while the robot plays it; an SSH drop mid-confirm does not stop the server script (read the logs before re-running).

**Live proof:** dry-run 20/20 INSERT × 11 with predicted slugs = landing `canonicalDeckSlug`; robot 20/20 played × 11 (poisons killed on EN); audit 20/20 clean × 11; seo-landing gate 0 FAIL, 0 duplicate titles/metas × 11; `verify-hub-type-rows.js --expect=…b8-designs/hub-expectations.json` HARD in deploy.sh.

---

## 31. b9 — Picture Tracing (`picture-tracing`), base + 19 faces × 11 locales = 220 (operator /goal 2026-10-21; **BUILT + PUBLISHED 2026-10-22 — 220 PDF decks + 220 landings, hub gate HARD**)

**SoT = `docs/worksheet-gen/b9-designs/METHOD-picture-tracing.md`** (the template for every future tracing expansion: what a page is, where the art comes from, the tracer, the renderer and band rules, motifs and the composer, the twenty faces, native text, gates, the review rounds, SEO, every trap, the publish recipe as run, how to expand) + `K-418-picture-tracing.md` (contract) + `_PANEL-FINDINGS.md` (lock + click model 320 · 600 · 920 /day) + memory `project_b9_picture_tracing.md`.

**What shipped:** 20 faces (PreK first tracing / look-then-trace / round pictures; K whole scene, straight lines by direction, zigzags, spirals and loops, trace-and-color, where-to-start, trace-and-count, finish-the-picture, Christmas, shape rocket, summer sea, big-middle-small; G1 dotted street, picture + word, trace-and-draw, other half, hidden animals), PDF only (no screen, no answer key). Engine `scripts/worksheet-gen/lib/pt-*.js`: a library B&W drawing → its own ink skeleton → dashed/dotted guides that lie ON the ink (no erasing); scenes composed from library art + drawn motifs (`data/b9/face-scenes.js`).

**Traps paid for (the ones that change the recipe):**
1. ⭐⭐ **A word review cannot see a picture** — ten native panels read the RENDERS and found pictures that read as something else (an orange as a tomato, a leaning ladder under "down", a 3/4-view bell on a symmetry page); the fix is a MEASURED swap (`tools/pt-straight.js directionMix`, `data/pt/symmetry.json`), never a longer instruction.
2. ⭐ **The English source multiplies by eleven** — audit EN with the first two panels, fix at the source, then fan out; every later panel still found a few.
3. ⭐ **Engine bugs only a render read finds:** occlusion tested a line's VERTICES (a 2-point horizon crossed a sail); a rim arc chained into an inner stroke went solid (an open PreK outline); solid fragments under the band's `speck` length are tracing residue that reads as letters or start dots.
4. ⚠ `build-en` keeps a hand-edited `strings.en.json` over the spec — sync the b9 ids after every EN_STRINGS change.
5. ⚠ Publish appends the locale's worksheet word to the title: bank titles ≤ 60 so the rendered `<title>` stays ≤ 70 (three EN decks republished in place with `b9-republish-locale.sh`).
6. ⚠ An instruction listing "trace X, Y, Z" that omits a dashed part makes the child stop early — ask for the whole picture.

**Gates:** `qa/verify-b9-tracer.js` (17), `qa/verify-b9-picture-tracing.js` (47, poisons in both directions), `tools/check-b9-zips.js` ×11, `tools/check-b9-string-parity.js --all` (0), `seo-landing/gate.js` ×11 (0 dup titles/metas, max < 0.80), `verify-hub-type-rows.js --expect=…b9-designs/hub-expectations.json` HARD in deploy.sh (poison-tested).

**Level Set `ptl` LIVE 2026-10-22 — 3,300 PDF decks (20 faces × 3 levels × 5 ORIGINAL scenes × 11), noindex, no landing, teacher sheets ×220.** Record + recipe = METHOD-picture-tracing.md §14 (scenes `data/ptx/`, gate `qa/verify-ptl.js` 370 incl. L7 column direction / L8 start-dot spacing / L9 one cut per sea line, `qa/ptx-published-identity.js`, `tools/level-set/{ptl-waves,ptl-text-dump,check-zips-ptl}.js`). ⚠ the half-difference number cannot see perspective — read every mirror pick; ⚠ a Level Set title = name + mode + worksheet word + "— Set N" (≤ 70 via `omitWorksheetWord`), the description band is a window — size `levelSetShort` from measured lengths.

---

## 32. The new worksheet makers — LIVE 2026-11-06; the 33 old apps retired

59 browser-built topic makers (`scripts/makers/`, built tree `out/makers/`, preview `node scripts/makers/serve.js` →
http://localhost:8490/), 1,042 templates, 647 maker × language pairs (Cursive has no sv / fi). **Live:** the makers at
`/makers/app/?maker=<id>&lang=<loc>`; **647 landing pages** at `/<loc>/worksheet-makers/<native-slug>`
(`frontend/app/[locale]/worksheet-makers/[slug]/`, `components/maker-landing/`, copy `frontend/content/maker-landings/`, sitemap
shard 10, images `/maker-previews/<maker>/<loc>/`); the rebuilt hub (`components/maker-hub/`); the homepage makers room; the
363 old `/tools/<slug>` landings upgraded with URL, title, meta, canonical and JSON-LD unchanged (`gates/old-landings.js`,
`docs/makers/old-landings.seo-freeze.json`); the maker band on worksheet landings, topic pages, Level Set hubs and every deck
(SoT `scripts/lib/maker-links.js`, `scripts/publish-cli/inject-deck-maker-ribbon.js`, wired into every publish path).
**The 33 old apps are gone** (operator 2026-11-06): repo copies removed, served copies archived in
`C:\Users\rkgen\lcs-archive` then deleted, `/worksheet-generators/<app>.html[?locale=]` 301s to the hub in that language
(`scripts/makers/patch-nginx-old-apps.py`). Older sections that describe the apps as live tooling are history; `js/`, the
content managers and `REFERENCE APPS/material-generators/` stay. Record and open items: `docs/makers/LAUNCH-HANDOFF.md` §0.

**Traps paid for on this launch:**
1. ⭐⭐ **`generateStaticParams() { return []; }` on a route under this root layout is HTTP 500 in production and fine in dev.**
   `app/layout.tsx` reads `headers()`, so an on-demand static page dies with "Page changed from static to dynamic". Use
   `export const dynamic = 'force-dynamic'` (`/worksheets/[slug]` has the same ruling); nginx's hub-cache block gives these
   routes a 300 s public cache. A rendered gate run only against `next dev` cannot see this: run it on the server after deploy.
2. ⭐ **Google Fonts answers about 1 request in 30 with `/l/font?kit=` URLs, which next/font cannot read**
   ("Cannot read properties of null (reading '1')", `Build failed because of webpack errors`). Every `next/font` call site
   fetches at build, so load fonts through `frontend/lib/fonts/direction-a{,-wide}.ts`, never a new call per page. `deploy.sh`
   rebuilds on that one error, up to four tries.
3. ⭐ **Four decks in five have no `.lcs-worksheet-wrap`:** a printable-only deck anchors on `<div class="lcs-worksheet">`.
   Dry-run any deck injector on a real locale before trusting "every deck has the anchor".
4. **A map added to the nginx config goes after `map_hash_max_size`, not at the top of the file.**
5. ⭐ **Coverage is measured on every page, never a sample.** `scripts/makers/audit-launch-coverage.js decks|landings|topics|images`
   (on the server) found 366 topic pages without the band after every spot check had passed: subject-by-grade hubs and their
   `/online` route render apart from the intersection path. Measured 2026-11-06: 201,822 decks, 36,490 static pages, 4,050 topic
   pages, 11,961 sitemap images, 647 share images at 1200×630, all PASS.
6. **A reviewer's new defect class has to go back to the languages already reviewed:** "shape words" and "strokes of real
   letters" were found in batch 2 and were also false in batch 1's languages.

---

## 33. The six flagship picture makers (operator /goal 2026-11-06)

Dot to Dot, Color by Number & Code, Coloring Pages, Find the Differences, How to Draw and Picture Tracing are the flagship: they convert visitors to subscribers. **SoT = `docs/makers/FLAGSHIP.md`** (read NEXT first) + `docs/makers/COLORING-GLYPHS-ANALYSIS.md` (which of the 59 makers takes the colouring alphabet, and why not) + memory `project_flagship_makers.md`.

**What it added:** the library (435 new drawings; every BW picture processed for every engine: `data/fl/{d2d,cbn,htd,px}`, 163 new Find the Differences scenes), theme tiles and a picture picker on the panel (`lib/fl-art.js`, shell `artControl`, `topic-map flagship:true`), the colouring alphabet and numbers (`lib/color-glyphs.js`), 56 new templates (`data/fl/new-templates.js`, `types/_shared/glyph-tasks.js`, `flagship-new.js`).

**Rules:** "flagship" is a fact about how much these makers matter, never a category on the site: no band, badge, heading, group or reordering (operator 2026-11-07). A published page and a saved recipe never change: a teacher's wish or a copy past the old pool reaches the new stores, nothing else. New drawings have `vocabKey: null`, so word-based makers never see them; their names live in `data/fl/names.js`. A refused picture goes in `data/fl/review.js` per engine. `data/fl/` stores are gitignored and travel by release-pack; the `.js` modules are `git add -f`.

---

## Appendix A — Production safety rules

### A.1 Server + isolated storage
- **Host:** `65.108.5.250` (root). **SSH via KEY AUTH (rotation 2026-07-03):** `ssh -i %USERPROFILE%/.ssh/id_ed25519 root@65.108.5.250` (scp likewise). plink/pscp password auth retired; root password rotated + stored at `%USERPROFILE%\.lcs-secrets\hetzner-root-password.txt` (PC) / `/root/.root-password-rotated-2026-07-03` (server) — console fallback only, never in commands/docs. DB creds: `/opt/lessoncraftstudio/.deploy-env` (root:600, gitignored; `LCS_DB_PASSWORD`) sourced by deploy.sh/cron/scripts. Full runbook: `docs/ops/server-access.md`.
- **Code (git repo):** `/opt/lessoncraftstudio`
- **Isolated storage (NOT in git):** `/var/www/lcs-media/`
  - `samples/` `image-library/` (2.6 GB, 3000+ files) `worksheet-generators/` (33 apps + `js/`) `admin-panels/` `design-elements/` (81+ SVGs) `backups/` `scripts/`
  - `flagship-art/` (2026-11-08) — the accepted flagship drawings (`drawn/*.svg`, immutable, lcs-media) + `masters.sha1` / `renders.protected.sha1`, checked by SHA-1 before and after every deploy; their served renders under `makers-assets/themes-512/` are immutable too. **Images never go to git** (operator 2026-11-08): `scripts/worksheet-gen/art-src/` is git-ignored and the commit hook refuses images there; on the PC the locked drawings are read-only (`art-guard.js --lock`) with ONE backup copy in `lcs-backups/images/flagship-art` (operator 2026-11-10: in the backup folder, no duplicates), and `scripts/ops/backup-images.sh` (weekly, inside `pull-deck-backup.sh`) copies every other image folder of the server to `lcs-backups/images/server` (names compared ignoring case; a shortfall exits 1). Install: `scripts/ops/upload-flagship-art.sh` → `server-scripts/protect-flagship-art.sh`; a deliberate fix: `art-guard.js --unlock=<noun>` → change → `--lock` → push → `server-scripts/update-flagship-art.sh`.
- **Symlinks** (follow transparently; never remove):
  - `frontend/public/worksheet-generators` → `/var/www/lcs-media/worksheet-generators`
  - `frontend/public/admin` → `/var/www/lcs-media/admin-panels`
  - `image library` → `/var/www/lcs-media/image-library`
- Samples served by nginx directly (`location /samples/`), bypassing Next.js.

### A.2 Reference folders (source of truth)
Always edit first; canonical for deployment:
- `REFERENCE APPS/` — 33 worksheet HTML files
- `REFERENCE TRANSLATIONS/` — translation JS files
- `REFERENCE CONTENT MANAGERS/` — content-manager HTML files

After modifying, run `scripts\master-sync.bat`.

### A.3 NEVER DO

**Git:**
- `git add .` in project root (could pull in samples/images)
- `git add samples/` or any image/PDF/sample file (pre-commit hook blocks)

**Never `rm -rf`, `mv`, bulk-delete, `find -delete`, or `chattr -i` on:**
- `/var/www/lcs-media/samples`
- `/var/www/lcs-media/image-library` (and `image library` symlink)
- `/var/www/lcs-media/worksheet-generators`
- `/var/www/lcs-media/admin-panels`
- `/var/www/lcs-media/design-elements`
- `/var/www/lcs-media/flagship-art` and the flagship renders it lists (`renders.protected.sha1`)
- `/opt/lessoncraftstudio/stripe-backup` (immutable; legacy)

**Never delete these files/symlinks:**
- `frontend/public/worksheet-generators` (symlink)
- `frontend/public/admin` (symlink)
- `frontend/app/api/webhooks/lemonsqueezy/route.ts`
- Immutable content managers in `frontend/public/` (`homepage-content-manager.html`, `user-control.html`)

**Never run without EXPLICIT operator approval:**
- `chattr -i` / `chattr -R -i` on protected paths
- Modify any `LEMONSQUEEZY_*` env var
- `DELETE` / `TRUNCATE` / `DROP` on: `users`, `ls_webhook_events`, `design_elements`, `image_library_items`
- Re-run `scripts/import-*-images.js` (strip diacritics; must re-run fix scripts afterward)
- Regenerate `image-vocabulary.js` without verifying diacritics in raw JSON

### A.4 Update helpers — never direct `cp` on immutable files
- Worksheet/translation/content-manager: `/var/www/lcs-media/scripts/update-worksheet.sh`
- Design-element: `/var/www/lcs-media/scripts/update-design-element.sh`

Handle unlock → copy → re-lock. Direct `cp` on immutable file fails + leaves inconsistent state.

### A.5 Deployment
**ALWAYS commit + push BEFORE running deploy.** `deploy.sh` runs `git pull`; unpushed commits never arrive.
- Code deploy: `plink ... "bash /opt/lessoncraftstudio/deploy.sh"`
- Per-scenario commands in `DEPLOYMENT.md`.

#### A.5.1 Schema migrations require a two-step deploy + three-step discipline

`deploy.sh` runs `git pull` + build + smoke; does NOT run `prisma migrate deploy`. Pending migrations NOT applied by `deploy.sh` alone. Surfaced at `b9e75fbe` post-deploy `\d decks` showed only pre-migration index set.

**For `[FEATURE][SCHEMA]` commits with pending migrations**, after `deploy.sh`:
```
plink ... "cd /opt/lessoncraftstudio/frontend && set -a && source .env.production && set +a && npx prisma migrate deploy"
```
Verify via Hetzner `\d <table>`.

**For migrations generated when local Postgres unavailable:** `prisma migrate diff` is canonical:
```
git show HEAD:frontend/prisma/schema.prisma > _baseline-schema-tmp.prisma
npx prisma migrate diff \
  --from-schema-datamodel _baseline-schema-tmp.prisma \
  --to-schema-datamodel prisma/schema.prisma \
  --script > prisma/migrations/<TIMESTAMP>_<name>/migration.sql
rm _baseline-schema-tmp.prisma
```
Match existing migration-directory timestamp format exactly.

**Prisma client regeneration is its own concern.** Schema migrations require THREE-STEP at first introduction (DB schema apply + Prisma client regenerate + code referencing new columns deploys). Without regeneration, code references hit "Unknown argument" runtime errors silently.

**Empirical:** Phase 4a Checkpoint 1 (`a0ab3cf0`) added `titleHash` + `descriptionHash`; deploy.sh ran clean + smoke PASS + DB schema applied; but retrofit's `db.update({titleHash, descriptionHash})` silently no-op'd because Prisma client generated against pre-migration schema. Manual `npx prisma generate` resolved (35.1% → 63.3% en backfill).

**Phase 4a Checkpoint 2 doctrine fix (`655e786c`):** `deploy.sh` patched to run `npx prisma generate` automatically. Post-fix, `prisma generate` is AUTOMATIC; only `prisma migrate deploy` remains manual.

**THREE-STEP post-`655e786c`:** (1) Migration apply (manual): `npx prisma migrate deploy`. (2) Client regenerate (automatic at deploy.sh): `npx prisma generate`. (3) Code deploy (existing): `git pull` + build + smoke.

### A.6 Lemon Squeezy (payment integration until 31 Mar 2027; NEW sales go through Stripe since 2026-12-03, §A.6.2)
- **Source of truth:** `frontend/config/lemonsqueezy-product-config.ts` (singular; defines `SUBSCRIPTION_PRODUCT` for $69/year). Plural `lemonsqueezy-products.ts` deleted Pass 8.
- **Webhook handler:** `frontend/app/api/webhooks/lemonsqueezy/route.ts` (HMAC-SHA256, idempotent via `ls_webhook_events.event_id`)
- **Required env:** `LEMONSQUEEZY_WEBHOOK_SECRET`, `LEMONSQUEEZY_API_KEY`, `LEMONSQUEEZY_STORE_ID`, `LEMONSQUEEZY_STORE_SLUG`, plus `SMTP_*` / `EMAIL_PROVIDER`.
- ~~Stripe is **not** active.~~ **Stripe Managed Payments is LIVE since 2026-12-03 (§A.6.2).** The old Stripe backup at `/opt/lessoncraftstudio/stripe-backup/` stays an immutable historical reference.

#### A.6.1 Payment-system protection (redeploy-safe) — payments LIVE 2026-07-12
Subscription payments went live 2026-07-12 (full record: [[project-ls-payments-live-2026-07-12]]). A redeploy CANNOT break payments, by construction + two guards:
- **Env persists:** all `LEMONSQUEEZY_*` vars live in source `frontend/.env.production`; `deploy.sh` copies it into every release (`cp .env.production "$RELEASE_DIR/.env.production"`) → each redeploy carries the webhook secret. **Zero-downtime:** a failed build aborts BEFORE the release-symlink flip, so the old working release keeps serving. Redeploys never touch the DB or run migrations.
- **Guard 1 — pre-build FAIL** (`deploy.sh`, after the hreflang check): aborts the deploy if `LEMONSQUEEZY_WEBHOOK_SECRET` / `API_KEY` / `STORE_ID` are missing/empty in source `.env.production` → a broken payment env never ships.
- **Guard 2 — post-flip canary** `scripts/payments/smoke-payment-webhook.js` (WARN + loud `!!! PAYMENT CANARY FAILED`): signs a synthetic `subscription_created` (LIVE product `1194166`) → asserts HTTP 200 + active `Subscription` + `subscriptionTier='full'`, asserts a bad signature → 401, then cleans up (leaves only a bare internal `deploy-smoke@lcs.internal` user). Proves signature-verify + product-allowlist + subscription-upsert + the tier-bridge still work on EVERY deploy.
- **Webhook secret** = `LEMONSQUEEZY_WEBHOOK_SECRET` in prod `.env.production` (must match the LS **live** webhook's signing secret). **The LIVE webhook must subscribe to the `subscription_*` events** (created/updated/cancelled/payment_success/payment_failed) — NOT just `order_*` (the handler log-and-ignores `order_*`). Live product ids: `1194166` (yearly) / `1194171` (monthly).
- **Payment-critical files (treat with care; a break = lost revenue):** `frontend/app/api/webhooks/lemonsqueezy/route.ts` (incl. `syncUserTierForSubscription` — bridges the LS subscription onto the legacy `user.subscriptionTier` that ~51 admin/UI read-sites use), `frontend/config/lemonsqueezy-product-config.ts`, `frontend/lib/entitlements.ts` (`isSubscriptionUsable`), `frontend/lib/subscription-helpers.ts` (`isLcsSubscriptionActive`).

#### A.6.2 Stripe Managed Payments protection (2026-12-03 payment review) → `docs/ops/payments-runbook.md`
Every risk found in the review and its fix is in the runbook; the plan file `recently-you-completed-the-crispy-elephant-*.md` holds the risk register. Forward rules:
- **A deploy cannot put broken payment code live.** `deploy.sh`: deploy lock (`flock`) → env shape + mode 600 (`check-payment-env.js`) → wiring contract (`payment-contract.test.js`, 10 checks incl. the ORDER of these steps in deploy.sh) → Stripe unit tests → each check poisoned → build → secret scan of `.next/static` → **pre-switch gate** (`preflip-payment-gate.sh`: the new release on `127.0.0.1:3099` must pass the full canary + a live checkout probe, else NO switch; emergency `PAYMENT_GATE_OVERRIDE=1`) → switch → after-switch canary (alerts). Proven 2026-12-03: the gate refused the then-live release because it lacked the sandbox limit.
- **Between deploys** `payment-monitor.js` on cron (`install-payment-monitor.sh`): 15-min (webhook reachable from outside, key, prices = pricing page incl. VAT-inclusive, clock, failed events), hourly reconcile + REPAIR (replays Stripe's current state through the website's own webhook; also corrects `user.subscriptionTier`, which is only re-derived when an event arrives — 6 ended LS subscribers still had `full` on 2026-12-03), daily live checkout probe. Alerts e-mail the operator via `scripts/ops/notify-operator.js` (de-duplicated, "back to normal" mail).
- **In the webhook:** paying twice → the new subscription is cancelled + alert; sandbox events only touch admins / `@lcs.internal`; handlers write Stripe's CURRENT state (never an old event copy); account deletion stops billing first (else 409); refunds + disputes alert. ⚠ The website key (`rk_live_…`) cannot cancel subscriptions until the operator grants Subscriptions: Write — until then those paths alert instead.
- **A change to `deploy.sh` itself:** `git pull` on the server BEFORE `bash deploy.sh` (it pulls inside itself, after bash read the old file). Rollback: `server-scripts/rollback-release.sh`. Refund rule (operator 2026-12-03): full refund on request within 14 days of the FIRST payment; none for renewals → `stripe-ops.js live refund-and-cancel <sub>` (a refund alone never stops a subscription).
- ⚠ **SQL time trap:** the production database session runs in `Europe/Berlin`, while Prisma stores `DateTime` as UTC wall time in `timestamp` columns. A raw-SQL `now() - interval …` against `processed_at` / `created_at` is 1-2 h off (it hid a refund event from a test and opened a false "stuck event" window). Compare against `now() AT TIME ZONE 'UTC'`.
- Commit guard: every payment file (`lib/(stripe|checkout|entitlements|subscription-*|subscriber-api-gate|payment-alerts)`, `app/api/(webhooks|checkout|billing|stripe|payments)/`, the product configs, `CheckoutButtons`, `scripts/payments/`) needs the `[PAYMENT]` override with operator approval.

### A.7 Diacritics (image translations)
`image_library_items.translations` fully corrected 2026-03-03. `deploy.sh` runs auto-healing every deployment; Test 13 is smoke test.

Fix scripts at `/opt/lessoncraftstudio/server-scripts/`: `audit-db-diacritics.js`, `fix-db-diacritics.js`, `fix-db-diacritics-numbered.js`, `image-vocabulary-raw.json`.

#### A.7.1 image_themes displayName data-quality logs (es/it Class-2 collisions; multi-locale accent-loss; fr correction)
Backlog of `image_themes` displayName issues — Spanish/Italian Class-2 collisions resolved via §16.5.1 Option-A fallback (`home_bw`/`household_bw` → `Hogar BN`/`Casa BN`; fix = operator-curated rename, then Option A removed), systematic multi-locale accent-loss (pt/it/sv/da/no/fi; slug-level safe since slugify ASCII-folds; sweep `image_themes` UPDATE when accumulated), and the fr Class-2 documentation correction. Full per-entry log + commits → docs/claude-md/misc-detail.md.

#### A.7.2 Image-library WebP mirrors must be UNIFORM per directory (gate: `audit-theme-webp-coverage.js`)
The 33 apps request `/image-library-webp/themes-lossless/<dir>/<db-stem>@3x.webp` and **fall back silently to the raw `/images/<dir>/<file>` on 404**. Measured live: `animals` answers 200 for every variant; `flowers` answers 404 for every variant and uses raw throughout. **Both are correct — uniformity is the invariant, not coverage** (100 image dirs: 1 fully mirrored, 99 uniformly raw, 0 partial). The defect is a **half-mirrored** directory: a worksheet bakes its palette art at generate time and crops its reveal art separately, so one may read a variant while the other reads raw. In Grid Match that surfaces as **puzzle pieces changing picture when the child drops them into a cell**. Nothing errors and nothing logs.
**Two traps, each of which produced a false report before the real measurement:** (1) the raw tree writes `zoo_animals`, the mirror writes `zoo animals`, and Content-Manager uploads write a bare theme **CUID** (`/images/<themeId>/…` — the normal newer upload path, NOT corruption) — compare on a normalised key or 79 directories read as broken when none is; (2) the mirror's *filenames* are keyed by vocab noun for bulk-imported themes (`aster@3x.webp`) but by full DB stem for uploads — **the app settles which convention is live, not reasoning about it** (capture its actual requests). ⚠ **NEVER repair a missing mirror by symlinking to a similarly-named older theme** — names matched, artwork did not, and that *caused* the 2026-08-02 incident. Repair only with `generate-theme-webp-variants.js --dir=<dir> --apply` (raw source, `convert-png-to-webp.js` settings verbatim) then `--verify`, which decodes each variant beside its own source and fails unless they are the same picture. Wired into `deploy.sh`; poison-tested.

### A.8 Sample-commit protection
- Local `samples/` in `.gitignore`.
- `.git/hooks/pre-commit` blocks any sample-file commit.
- Uploads flow: **Content Manager UI → API → `/var/www/lcs-media/samples/`** — never via git.

#### A.8.1 Pre-commit hook exception for [SCHEMA] commits
Hook also blocks schema-change patterns + instructs `git commit --no-verify` as documented bypass. §A.1 "never skip hooks" has a project-documented exception specifically for `[SCHEMA]` — the `--no-verify` bypass IS the hook's own escape path. Established across `9ba9fa2d`, `4b91adc0`, `79268e49`, `1ea0bb9b`, `140fdacb`, `b9e75fbe`.

Exception applies when: commit tag includes `[SCHEMA]`; hook output explicitly says `--no-verify`; commit's diff consistent with documented schema-change pattern.

#### A.8.2 Multi-copy doctrine-file drift discipline
When doctrine file exists at multiple paths (e.g., `docs/SUBSCRIPTION-SCOPE.md` AND `important/SUBSCRIPTION-SCOPE.md`), fold operations target the path **cross-referenced from CLAUDE.md** as canonical. Surface drift in [DOCS] commit closeout: "alternate copy at `<path>` is now ~one fold-cycle behind canonical; recommend separate `[CHORE][DOCS]` reconciliation." Anti-pattern: updating both copies in fold pass to "keep them in sync."

#### A.8.3 Working-memory file post-fold-pass cleanup discipline
When [DOCS] fold consumes carry-forward items from working-memory (typically `important/SESSION-STATE.md` doctrine-queue + `important/CONVERSATION-HANDOFF.md` doctrine-queue), Phase 4 verification clears consumed entries. Working-memory edits are NOT in [DOCS] commit. Per §10.4, working-memory files are out-of-tree handoff artifacts at filesystem level without commits. Failure mode this prevents: `2511e181` pre-resolved 18 items but SESSION-STATE.md §8 was stale; future folds would have re-folded or wasted Phase 1 time.

### A.9 [RETIRED 2026-09-05] Mac Studio operational rules
**The Mac Studio and every local-AI service are retired (top amendment); nothing below is live.**
- Reachable only over Tailscale. Never expose to public internet.
- Shared secret for `/api/ai-ingest/*` in env var `AI_INGEST_SHARED_SECRET` on both machines.
- AI service must survive kill+restart at any time without producing duplicate enrichments. Every write to `/api/ai-ingest/complete` idempotent on `(deck_id, enrichment_version)`.
- Never deploy Mac-Studio-side change making Hetzner block waiting on Mac Studio. Contract is pull-based for a reason.

### A.10 Origin nginx www-canonicalization
`https://lessoncraftstudio.com/<path>` returns 301 to `https://www.lessoncraftstudio.com/<path>`. Pre-existing rule at Hetzner-side nginx server-block; predates Brief B. Redirect at origin, not Cloudflare edge.

**All canonical URLs MUST use `www.` form.** Omitting prefix works via 301 but loses one round-trip.

**Load-bearing:** `scripts/publish-cli/substitute.js: CANONICAL_URL_BASE = 'https://www.lessoncraftstudio.com'` drives all `__CANONICAL_URL__` substitutions. **Apex form NOT acceptable:** apex→www 301 breaks embed iframe's auto-resize listener (per §14.3a `buildEmbedAffordance`). Listener compares `e.data.url` (postMessage URL = `location.href` = www post-redirect) against `f.src` (iframe element src = whatever the snippet was generated with). When snippet generated with apex, post-redirect they don't match; resize message rejected. Iframe stays at default `aspect-ratio: 800/1400` showing whitespace below for sparse-content apps; dense-content (math-worksheet, addition/subtraction with 6-equation grids) coincidentally fill ~1400px height and mask the issue.

**Recovery:** `scripts/publish-cli/rewrite-canonical-host.js` walks `/var/www/lcs-media/decks/<locale>/<slug>-v1/deck.html`, replaces apex with www (both plain `https://lessoncraftstudio.com/` and URL-encoded `https%3A%2F%2Flessoncraftstudio.com%2F`). Idempotent. Origin: `6fb6ee3d`.

### A.11 More detail
- `DEPLOYMENT.md` — full scenarios + recovery
- `docs/reference/server-verification.md` — health checks, file-count verification, backup inspection, image/payment recovery
- `docs/reference/design-elements-integration.md` — 22 load-bearing rules
- `docs/reference/12-content-creation-guide.md` — content creation

### A.12 Fast-forward push default policy
Plain `git push` is default for fast-forward cases. `--force-with-lease` reserved for genuine history rewrites. Locked 2026-05-03 post Batch 4 ES drift correction (`b18b8654`): Claude Code safety policy blocks `--force-with-lease` even on non-destructive cases; when a brief specifies it for fast-forward, safety block fires and force-with-lease is unnecessary anyway.

### A.13 Verification hygiene

Operational discipline applied at Phase 4 verification of any commission. Each sub-doctrine below is the terse forward-rule; **full text + empirical anchors (commit hashes, worked examples, before/after counts) live in `docs/claude-md/verification-hygiene.md`** (relocated 2026-06-08 — nothing deleted).

#### A.13.1 Phase 4 zoom-in label-readability discipline
Spot-checks MUST include zoom-in inspection of UI labels in narrow-column contexts (mobile 375px; faceted-sidebar/filter-strip). Status-200 + structural smoke tests verify routing+render, NOT label-readability.

#### A.13.2 Gap-fold-in-same-commit doctrine
Latent bug fixable with ≤10 short strings OR ≤1 component edit at zero strategic cost AND same fold-target → FOLD into arc's commit; else surface as separate [FIX].

#### A.13.3 Refactor-during-already-opened-surface principle
When a [FIX] opens a code surface, audit for adjacent same-shape refactor; ≥3 instances + imminent 4th consumer per §14.3a → fold the refactor.

#### A.13.4 DERIVED vs HARDCODED-NULL emit-site classification
App emit-sites for SEO-bearing manifest fields classify via `EXERCISE_MODE_APP_CLASSIFICATION` in `slug.js`: **DERIVED** (reads operator signal; null legitimate per §17.8.5) vs **HARDCODED-NULL** (literal `null`; defect). §15.16 gate halts HARDCODED-NULL+null; DERIVED+null CLEAN. All 29 apps DERIVED; gate stays as backstop.

#### A.13.5 Shape A canonical authoring pattern + reconciliation gate as structural complement
§15.16 gate is the publish-time backstop; **Shape A** is the canonical authoring-app pattern: at `prepareExerciseImages()` filter `selectedImages` against active theme before pool-construction (off-theme dropped + UI warning), so `theme: themeSelect.value` becomes correct. Per-app scoping varies; off-theme key `<app>.msg.offtheme.dropped` ×11 → promote to `shared.*` at 4th consumer.

#### A.13.6 Spec-vs-shipped-contract validation discipline
When a commission spec classifies a code surface with shipped contracts, validate the spec's rules against the shipped contract empirically BEFORE commit; halt + surface to operator on conflict. Paired with §A.13.8.

#### A.13.7 Per-app first-publish verification cadence
When a publish-cli gate covers N apps, per-app first-publish verification folds into Track-C cadence (the gate IS the verification mechanism), not a separate audit; gate-firing → follow-on `[FIX][AUTHORING]`.

#### A.13.8 Adjudication-reversal discipline
When recon surfaces a cost dimension the original adjudication didn't account for (esp. a cheaper fix path on the dimension the operator pays), recalibrate as a Phase-2 batched review before executing. Paired with §A.13.6.

#### A.13.9 Two-defect pattern recon
When one emit-defect surfaces at a wave boundary, run the §15.16 gate on a sample for every OTHER emit-site class in the same app before declaring fixable; fold both into one Shape-A fix if a second surfaces.

#### A.13.10 Manifest-as-schema-contract discipline
Manifest is the contract between authoring app + publish-cli. Fix defects at the emit-side; do NOT add downstream content-vs-metadata reconciliation when avoidable. §15.16 gate is backstop; salvage scripts (§15.17) are for already-staged waves only.

#### A.13.11 Operator-strategic adjudication batching at recon-completion
Batch multiple operator-strategic adjudications into one consolidated review at recon-completion; do NOT surface mid-stream (N batched ≈ one context-switch; N separate ≈ N).

#### A.13.12 Mechanical-fan-out vs architectural-sweep distinction at 29-app scope
**Mechanical fan-out** = sed-replaceable single-line per app (~30-90 LoC, no per-app reasoning). **Architectural sweep** = 2+ files per app OR shape-level variance (~300-500+ LoC). See also §A.13.15 (3rd category).

#### A.13.13 Fan-out verification-hygiene at mechanical-fan-out execution
**6 grep dimensions:** open-tag, close-tag, JS-string-escaped open, JS-string-escaped close, line-context match, cross-locale spread. Single-dim misses JS-string-literal escape variants.

#### A.13.14 Phase 1 Explore-agent fidelity validation
Explore agents are for breadth-survey; fidelity-critical claims ("X has shape Y at line N?") use direct `Grep`+`Read`. Explore reads excerpts — don't trust it for line-precise claims.

#### A.13.15 Structured-fan-out as 3rd category between mechanical and architectural
Per-app structural diff >1 file BUT identical shape across 29 + same metadata-threading + no per-app conditional logic (~5-step diff per app). Verify per §A.13.16.

#### A.13.16 Verification-hygiene at structured-fan-out execution
6 dimensions: per-app structural-shape match; per-app diff-line consistency (sample 3-5); cross-app naming-pattern; post-deploy curl-spot-check (3 apps × 2 locales); full test-suite pass; per-app metadata-threading audit (extractDeckBundle → renderStandaloneHTML → buildSeoHead → deck.html).

#### A.13.17 Slug-vs-title-shape redundancy as separate doctrine class
Slug-level hygiene is distinct from title-shape. **(a) Shape-pathology** collisions (same locale+shape → identical title-hash) resolve via title-shape adjustment; **(b) Catalog-data-hygiene** collisions (same locale+slug from operator workflow / legacy renames) need an operator-strategic rationalization commission. (μ) CLOSED via `disambiguate-titles-mu.js` (rendered-title grouping + ordinal variant_id).

#### A.13.18 Backfill-rate as commission close-out metric
When a deliverable enforces a uniqueness invariant via a DB-side hash, close-out reports BOTH file-level retrofit rate AND DB-level enforcement rate (silent under-enforcement is worse than visible partial).

#### A.13.19 Capitalization "small word" handling under uniform title-case
Default to **uniform title-case** (every word capitalized; deterministic, locale-independent). AP-style small-word lowercasing is an operator-strategic, locale-dependent refinement (future-arc).

#### A.13.20 Retrofit-rerun decision: per-locale need-vs-no-need classification
Changes affecting retrofit output for SOME locales not others → per-locale rerun classification (document skip-locales explicitly), NOT uniform all-or-nothing.

#### A.13.21 Operator-pre-recommendation substrate verification at theme/category selection
When an operator pre-recommendation involves theme/category/package selection, verify candidates against canonical-state at the planning step before locking scope; surface divergence as a §A.13.6 firing.

#### A.13.22 Audit-doc-vs-canonical-state divergence at commencement-time
Audit docs go stale across commission cycles. At commencement of work derived from an audit doc, re-verify against canonical-state; surface divergence as a §A.13.6 firing. (vs §A.13.21: that's at plan step, this at commencement step.)

#### A.13.23 Empirical-saturation as commission-cycle close-point signal
When commission work consumes finite substrate space, query consumption + availability; below-threshold availability is a natural close-point signal → surface via AskUserQuestion.

#### A.13.24 Double-close-out paired commission CLOSED as multi-pillar trajectory milestone
When two commission cycles close at the same paired moment, the paired-close is itself a structural milestone + natural strategic-input window.

#### A.13.25 Bundle cluster taxonomy sub-pattern emergence at scale
At ~14+ clusters / ~48+ bundles, audit for sub-patterns (**paired-cluster**, **crossover-bundle**); resist premature authoring before scale-emergence.

#### A.13.26 Schema migration timestamp-stratification doctrine
A DB column added via migration → pre-migration rows are NULL by definition (structural, NOT regression). Stratify by `createdAt` vs migration timestamp; pre-migration NULL = retrofit per §15.17 if warranted; post-migration NULL = emit-time regression (Shape A §A.13.5).

#### A.13.27 Trajectory-vs-static-state pricing inspection
When classifying a trajectory change as regression vs natural-progression, inspect numerator AND denominator separately — same numerator + growing denominator yields a declining percentage that LOOKS like regression but is a statistical artifact.

#### A.13.28 Phase 4 production-canonical-path verification at deploy boundary
At production-ship, curl-spot-check 3-5 representative URLs (`curl -I` → 200 + correct content-type; grep content) BEFORE declaring Phase 4 done — catches nginx-config divergence, symlink-swap timing, Cloudflare latency, DB-vs-FS divergence.

#### A.13.29 Ground-truth source-citation discipline for behavior-describing content
Content describing BEHAVIOR of a component you haven't observed MUST cite source code (`// Verified against: <path> lines X-Y` + mode dispatch + kid interaction + audit date). Empty-citation = defect. Re-verify on source change. (Family with §A.13.30 + §A.13.31.)

#### A.13.30 Audience-perspective discipline for user-facing content
User-facing content is from the reader's perspective (what they get + do) — NEVER internal taxonomy / implementation primitives / architecture / aesthetic-meta. **Third-party brand stamps forbidden in private external communications** (parent letters, take-home); classroom-internal materials MAY carry §14.3 attribution.

#### A.13.31 Per-instance content-awareness discipline
A commission naming a specific package/deck/topic/lesson-plan/material → Phase 1 MUST read the canonical artifact (YAML/manifest/data file) BEFORE Phase 2; no inference from the name. Applies to operator IDE-open signals. (Family with §A.13.29 + §A.13.30.)

#### A.13.32 Canonical-artifact-grounding-at-composition-time discipline
Ground composition against canonical SoT at the spec-authoring step — NOT prior-session close-outs, carried-forward prompts, or training-fluency. Six sub-doctrines (slug-grounding, generator-inventory completeness, per-package×per-generator matrix scope, generator-executability, strand-state baseline, drafting-from-prior-close-out) — detail in companion.

#### A.13.33 Phase 0 explicit-methodology reporting at substrate audit
Every Phase-0 count states its (1) denominator, (2) locale scope, (3) status filter, (4) temporal anchor, (5) parent-class vs sub-track layer.

#### A.13.34 Parallel-strand-framing pattern for cross-strand content overlap
When an existing package overlaps a canonical fill at the observable-activity layer, default to surfacing the parallel-framing distinction in `compositionalRationale` (both ship; naming the distinction is structural, not optional). Anti-pattern: defer-or-skip on observable-activity overlap.

#### A.13.34.1 FULL-OVERRIDE threshold-class enumeration
Locale variants diverge from en at one of three classes — **Materials-level** (linguistic surface only), **Pedagogy-level** (locale-specific pedagogy; reframe with `compositionalRationale.<locale>` per §A.13.34.2), **No-equivalent** (substrate-fill OR pkg-removal). Classify each variant at Phase 1 before locking format.

#### A.13.34.2 Locale-canonical-curriculum-divergence sub-class
Pedagogy-level reframing MUST anchor to the locale's canonical-curriculum SoT (CCSS for en; BNCC for pt-BR), NOT en CCSS; `compositionalRationale.<locale>` cites the locale reference (structural — absent it reads as ad-hoc deviation).

#### A.13.35 Canonical generator-mode-verification at extension boundaries
Extending/referencing a generator's modes → verify against the canonical mode enumeration at source AND maintain the versioned mode list in the companion (`manipulative-cut-outs` = `single-repeat`, `variety` per `manipulative-cut-outs-package-loader.ts:30`). Generalizes to any mode-parameter generator; stale table → §A.13.6 firing.

#### A.13.36 CC↔assistant cooperation cadence within commission
Per-package pedagogical-judgment + class-conditional adjudication resolves between CC + assistant within a commission (per-session, not transitive), NOT operator routing. Operator routing reserved for phase-boundary ratification, strategic-direction adjudication, explicit-delegation moments (§3.4).

#### A.13.37 Class-conditional disposition pattern as canonical materials composition gate
Materials composition is dictated by package class per the fixed canonical table (Numeracy 7 / Literacy 8 / Vocabulary 8 / World-knowledge 7 / SEL case-by-case / Logic 8) — table in companion. Table IS the gate; deviations need explicit `compositionalRationale` + assistant ratification at Phase 1 close.

#### A.13.38 Decoupled-ship pattern across arc-close empirical reliability
Ship in decoupled cadence: P1 package authoring at filesystem level (recoverable across crash) → single arc-close commit → P2 close-out cycle (PDFs/CDN/cross-bundle/scope-doc). Three-tier commit discipline: (a) arc-close in-tree, (b) P2 close-out in-tree, (c) working-memory out-of-tree (§A.8.3, NOT committed). Tier-confusion is the anti-pattern.

#### A.13.39 Fold-cycle doctrine-content empirical-grounding at Round 1 + Round 2 review
[DOCS] fold Round 2 adds a 6th dimension: empirical-content verification — Read the canonical SoT directly and compare every doctrine-table cell / mode-list / artifact-path / cited line range against source; flag divergence as §A.13.6 BEFORE the surgical-fixes commit.

#### A.13.40 Operational-tooling canonical-patterns
Recurring toolchain failure modes: (1) Puppeteer `browser.close()` + chained `| tail -N` pipes hang → single-generator-per-job; (2) Windows `pscp` needs `-l user host:path` (POSIX `user@host:path` silently fails); (3) `tar -C` extract path ordering preserves entry-relative paths; (4) curl-verification at the 6-dimension grep pattern (§A.13.13 + §A.13.28).

#### A.13.41 Authoring-drift recognition discipline — class (a)/(b)/(c) framework
Classify canonical-vs-shipped divergence BEFORE remediating: **(a) Authoring drift** (retrofit shipped), **(b) Doctrine drift** (amend doctrine + audit prior commissions), **(c) Parallel framing** (ratify both with `compositionalRationale`). Test (c) first (§A.13.34), (b) second (§A.13.39), default (a). Anti-pattern: reflexive (b) when actually (a).

#### A.13.42 Cache-buster discipline on mini-tools .js changes
Every change to a `*-core.js` / `*-activity.js` in `mini tools/` MUST bump the `?v=N` query in the wrapper's `<script src>` (same commit). Without it, cached/CDN/service-worker copies serve stale JS.

#### A.13.43 Programmatic textContent assertions for chrome i18n
Shared-chrome i18n changes MUST include programmatic `textContent` assertions via Puppeteer `$eval` with `setCacheEnabled(false)` — not just a screenshot eyeball (fresh Chromium can render correctly while user cache is broken). Cross-ref §A.13.42.

#### A.13.44 Pipeline regression-snapshot discipline
For ANY change to `scripts/v2-data/verify-syllable-boundaries/` (gate.js, cli.js, rule-syllabifiers/*.js), snapshot `output/approved-words-<locale>.json` + `quarantine-report.json` to `.before-<arc>.json` siblings BEFORE re-running — the diff is the only auditable evidence the target class shifted and nothing else regressed. Snapshots out-of-tree (§A.8.3).

#### A.13.45 Pre-flight hand-trace encoding fidelity
When hand-tracing rule-syllabifier behavior, keep accented chars as canonical Unicode codepoints (`ã` = U+00E3, in `NASAL_VOWELS`) via direct Read — not mental-model reasoning that strips diacritics. Hand-traces predict; empirical runs validate (§A.13.14).

#### A.13.46 Content-locale-direct SEO chrome lookup (anti-`_t()`-locale-binding-drift)
App-side SEO chrome emission (`seoMeta.*` per §17.8.4) MUST use a content-locale-direct `_seoT` lookup against `window.translations` (bind `loc` to content locale, return `null` on miss), NOT per-app `t()` — which has two bug classes (returns key-string on miss; uses `uiLocale` not content locale). `_seoT` helper shape + the 4-app failure set in companion; cross-refs §17.8.14, §17.8.17 invariant 6, §A.14.8 step 2b.

#### A.13.47 Activity-page CSS pitfalls (compiled from v7.1→v7.13 polish session)
10 hard-won rules + operator-collaboration rules for every `/[locale]/activities/[slug]/` + `mini tools/*-activity.html` edit (iframe `vh`/`vmin` is iframe-relative → use `vw`; `flex` defaults to row; grid `max-width` falls back to left → pair with `place-self:center`; `repeat(N,1fr)` makes huge gaps → `repeat(N,auto)+justify-content:center`; `width` ≠ `max-width`; engine-injected CSS wins ties → `!important`; card `overflow:hidden`+fixed-height clips → `height:auto`; tablet 768 is its own breakpoint; iframe `?v=N` required; tests-pass ≠ visual-approval). Full rules + empirical in companion; cross-ref §A.13.55.

#### A.13.48 11-locale i18n recreation discipline via 3-agent native ensemble
**Recreating** (not translating) a content namespace across all 11 locales = plan-mode-PER-locale + a 3-agent native ensemble per locale (linguist + B2C-marketing + K-3-educator) → synthesize → AskUserQuestion on high-impact forks → write into plan file → ExitPlanMode per locale → apply → commit (`[NSR-FLAG]` for sv/da/no/fi per §17.5.1) → deploy → verify. **Hybrid OK for ≤10-string namespaces; ensemble is the rule for ≥50 substantive strings.** NOT for typo/CSS/refactor.

#### A.13.49 Locale-credible curriculum-framework squiggle taxonomy
Per-locale credible "aligned-to" framework targets for any K-3 credibility surface (en Common Core / de Lehrplan / fr programmes officiels / es los planes de estudio / pt BNCC / it Indicazioni nazionali / nl SLO Kerndoelen / sv Lgr22 / da Fælles Mål / no LK20 / fi OPS 2014). **Use the table directly; do NOT re-derive via fresh ensemble.** Full table + sources + collocations in companion. Pair with §A.13.48.

#### A.13.50 Client-component dropdown SSR verification gotcha
Client-rendered dropdown items gated by `{isOpen && (...)}` do NOT appear in curl SSR HTML (false-negative trap). Verify via source-diff + build-success, OR Puppeteer click + `.textContent` (§A.13.43), OR operator eyeball. `CategoryNav.tsx` is the canonical case. The 7th dimension of §A.13.13.

#### A.13.51 Homepage-v3 hardcoded card1 tile pattern
`PillarActivities.tsx` hardcodes card1 tiles as `['gat','to']` (Italian "gatto"); per-locale `card1SubjectAlt` is alt-text-only and does NOT change the visible tiles. Card3 IS per-locale (`card3ByLocale`); card1 per-locale recreation is deferred (operator-strategic). The `card3ByLocale` map is the precedent if card1 is localized.

#### A.13.52 Rule-syllabifier WORD_BLACKLIST — R abstains, never overrides T
Per the locked safety invariant (a wrong split NEVER reaches an activity; quarantine beats publishing), rule-syllabifier R is an additional agreeing source, never authoritative. When R's principled K-1 convention conflicts with TeX for a NATIVE word, R RETURNS NULL (a `WORD_BLACKLIST` early-return) so the word recovers via T+N+S — "R abstains," never "R overrides." NOT for loanwords. Cross-ref §20.7, [[project-phonics-safety-pipeline]], `gate.js:226-238`.

#### A.13.53 Cognate-aware locale-leakage verify discipline at sequential per-locale fan-outs
For ONE activity shipped as N sequential per-locale commissions, apply from commission 1: single-row-multi-locale manifest (NEVER per-locale rows); per-locale Puppeteer verify with `FORBIDDEN_SUBSTR` of OTHER locales' **full phrases (never bare roots** — substring traps like `blir`⊂`bliver`, `Tryk`⊂`Trykk`); cognate-drop calibration when roots are shared; pre-commit gate asserting priors byte-untouched; PVC-locked cardinal tables (no PVC import); document NEXT locale's needed cognate-drops at close. Distinct from §A.13.48. Cross-ref [[feedback-cognate-aware-verify-discipline]].

#### A.13.54 Activity-layer i18n fan-out — gender-safe prompt anchoring + per-locale definiteness + 0-line engine bar
Building a new distinct-skill activity + 11-locale fan-out touches ONLY the activity layer (wrapper `task_template`+`<style>`, `*-activities.json` row, `activity-content/<locale>.json`, `strand-names.ts`, `ACTIVITY_WRAPPER_VERSION`) — the cores + `lcs-shell.*` + Direction-A CSS stay byte-identical (`git diff --name-only` = 0 is the regression proof). **Gender-safe prompt anchoring**: anchor agreement to a FIXED noun (fr/es/it/pt feminine *image*; nl neuter; sv common; de neuter substantivized; fi partitive). **Per-locale definiteness is a trap** (DA single vs NO/SV double) — confirm with a native expert. Strand localization is the leak-guard. Cross-ref [[feedback-activity-i18n-fanout-gender-anchor]].

#### A.13.55 Mobile-layout audit is mandatory for every activity ship
Activities render in an iframe `scrolling="no"` + card `overflow-x:hidden`, so any over-wide content is clipped. **Gate = `scripts/audit-activity-mobile.js`** (widths 280-768, empty+filled; hard-fail on overflow/clip/off-screen-control/sibling-overlap/console-error). MANDATORY before shipping any new/changed activity: 0 hard fails at every width + eyeball screenshots + bump cache-busters (§A.13.42) + edit source under `mini tools/` + re-run against LIVE. Full gate spec + deploy steps in companion; cross-refs §A.13.47, §20.4, §21.4.

**tapTarget WARN is a real K-2 defect, not noise.** `audit-activity-mobile.js` emits a soft WARN when an interactive control is <36px (the K-2 minimum). 2026-06-18: the shared shell **keypad** (`.lcs-activity-keypad`, the `answerType:'number'` surface — ten-frame how-many/write-numeral + array build-array) shrank to 18px@iframe-216 (page-280) because the `@media(max-width:600px)` block kept a FIXED 6 columns. Fixed (authorized protected-core touch) by an added `@media(max-width:360px)` rule making the keypad `grid-template-columns: repeat(auto-fit, minmax(36px, 1fr))` — columns drop 6→5→4→3 as the iframe narrows so keys stay ≥36px, engaging only in the failure band (wider layouts unchanged). **Lesson: minmax's MAX, if a fixed length, drives auto-fit's column count — use `1fr` (not `var(--lcs-tap)`) so the 36px MIN packs columns densely.** **OPEN FOLLOW-UP (separate work unit, not yet done): audit ALL shell tap targets — chrome buttons, choice chips, Check/Next, drawer controls — for K-2 ≥36px down to 280px** (the keypad fix covered only the keypad). See [[shell-keypad-tap-target-fix]].

#### A.13.56 Activity i18n fan-out — 3-agent native ensemble + the fixed-token-apposition rule
Extends §A.13.48/§A.13.54. A fixed-nominative i18n token (e.g. `{strand}`) used as an inline apposition is **locale-dependent grammar** — clean in Germanic/Romance but ungrammatical in case-heavy Finnish (drop the token, write the inflected form literally; only the native linguist catches it). Per-locale 3-agent ensemble, ship-on-ensemble-clear (AskUserQuestion only on genuine forks), strict one-at-a-time, use `general-purpose` agents NOT `Explore`. 0-core-line patterns (flag-guarded `render()` override; per-category prompt-key dispatch; `prose[id]` full-StrandTemplate override) in companion.

#### A.13.57 Syllabifier reviewer-dispute triage vs the multi-source gate
A reviewer dispute is a **gate-viable rule fix** ONLY when (a) the gate's other sources already agree with the reviewer AND (b) the change is count-preserving. If TeX backs the current split it's USUALLY convention-not-defect → leave it (flipping the rule makes rule≠TeX → quarantine). If the dispute needs a syllable-COUNT change, defer to an operator-approved `vocabulary-phonics.json` edit (§10.3). Never override the multi-source gate for a convention preference. **EXCEPTION — Nordic K-literacy sound-out carve-out**: for a sound-out product TeX is wrong-for-purpose, so the school split wins via SURGICAL pattern-matched rule-authority within the strict gate (`isRegisteredSchoolDivergence` + per-locale `SCHOOL_DIVERGENCE`) — **NOT GREEN** (full GREEN rejected: it trusts the rule wholesale and would auto-publish wrong seam splits). sv pilot carve-out, no = empty divergence set (already school-correct), da = TeX-accepted (no `da.js`). **Rule-file git-tracking flag: any commit touching a rule-syllabifier MUST `git add` it** (`de.js`/`nl.js` untracked; `da.js` absent). Full carve-out spec, registered patterns, seam-recovery, and the oral-vs-written through-line in companion; cross-refs §A.13.44, §A.13.52, §20.7.

#### A.13.58 Catalog-wide / cross-locale data-quality fixes: the layered-gate stack + per-locale gender authority
For any catalog-wide / cross-locale fix to a canonical multi-locale data file (`image-vocabulary.js` is the type case), agent/audit output is a BASELINE not a complete list — run the gate stack in order, each layer catches what the prior cannot: (1) same-head-noun consistency sweep, (2) dictionary-plural re-verify (incl. already-approved), (3) cross-locale probe, (4) exhaustive native confirm of the bounded set (never a hand-picked subset). **Per-locale gender authority — NEVER cross-apply a code** (sv/da `t`=neuter `n`=common; no `n`=neuter `m`=common; de `m/f/n`; nl `d`=common `h`=neuter); resolve every entry against its own locale (`lås` common in da/no but neuter in sv). Mechanics + DE+NL extensions + arc status in companion; cross-ref [[project-de-nl-gender-audit-complete]].

#### A.13.59 Recognition-standard activity + two-sentence anchor+comparison per-locale fan-out
A multi-clause CC standard can be honestly claimed via its RECOGNITION clause on a 0-core engine (child recognizes, never performs the active verb; explicit guardrail; defer the active-verb facet to a new core). The two-sentence anchor+comparison construction has a per-locale grammar-trap taxonomy (also-adverb placement, relativizer, definiteness, elision, preposition, gender/agreement, V2-vs-verb-final) — validate each locale with a native ensemble. §20.10 framework-name + content-vs-discovery split applied per-locale; multi-sibling full-phrase cognate clearance (Scandinavian). Verify: `audit-activity-mobile.js` 8/8 + hreflang chain 12 + 0-protected-core git diff + §20.10 leak grep. Cross-ref [[project-e14-fractions-series]].

#### A.13.60 Exercise variety + shuffle (≥7 originals + post-pass order-only reshuffle) — STANDING default-on gate
**Every activity (all engines/standards/locales, permanently) needs ≥7 ORIGINAL distinct exercises + a post-pass ORDER-ONLY reshuffle so the child never gets the same sequence twice.** This is the **5th standing activity-build-workflow rule** (alongside deploy-once / local-test / native-per-locale / one-plan-stop) and a **default-on definition-of-done gate**: an activity is **OUT OF SPEC without it even if its commission never mentions variety** (waivable only by explicit operator instruction). **"DISTINCT" = DISTINCT TO THE CHILD** — genuinely different recognizable CONTENT/CONTEXT, NOT the same abstract thing reconfigured. ≥7 code-distinct configurations of one plain shape does NOT satisfy it (operator ruling 2026-06-17: the fraction partition activities' first "8/7 rounds" of plain teal rect/square/circle were rejected as ≈2-shapes-reshuffled). The fix + reference for genuine variety: partition a set of **genuinely DIFFERENT geometric shapes** — circle, square, rectangle, triangle, ellipse, diamond, hexagon, pentagon — each cut into exactly-equal parts (the variety is the shapes themselves; plain translated prompt "Cut the shape into N equal parts — halves/thirds/fourths", no per-locale authoring). (A themed-object dressing — pizza/cake/etc. over the same two base shapes — was tried and **rejected by the operator as still ≈2-shapes-reshuffled**; different SHAPES is the answer.) Each shape's partition is proven measured-equal by point-sampling (`scripts/verify-fractions-core.js`); add a shape only with an exact equal-area construction (a thirds example: only circle/triangle/hexagon/square/rect divide into exact thirds — don't force a shape into a cut it can't bisect exactly). **Shuffle = order-only** (re-orders the SAME validated items; never generates unvalidated content — correctness/geometry stays measured). **Canonical impl: the wrapper's `nextTask` hook, NOT `lcs-shell.js` (protected).** The shell's `tasks[]` path gives only a per-MOUNT shuffle that loops the same order each cycle; a `nextTask`-only tool owns ordering (`getTask`→`nextTask({index,completed})`; chrome/reload/resize gate on `tasks||nextTask`) → per-pass reshuffle with ZERO shell change. Pattern: drop `tasks`; hold `_pool` (≥7); `nextTask` builds a shuffled `order`, rebuilds on pool length/ref change, reshuffles (≠ previous) only on a FORWARD pass boundary `floor(index/N)>_curPass` (transition-driven → `getTask(0)` idempotent); no-op for N<2. The ≥7 floor is a DATA requirement (manifest pool — order-only can't synthesize a 7th). **Gate: `scripts/audit-activity-variety.js`** (static catalog pool/reshuffle scan + live puppeteer 2-pass probe asserting ≥7 distinct + pass-2≠pass-1 same-set). Reference impl `mini tools/fractions-activity.js` (`shuffledOrder`+`nextTask`), shipped on both fraction partition activities (8/7 pools) 2026-06-17. **Backlog: the other ~39 activities are still on the shell-loop (several <7) — convert each to the `nextTask` pattern + ≥7 when next touched** (`--strict` makes the backlog block). Full doctrine [[feedback-activity-variety-shuffle-rule]]; cross-ref §20.4, §21.4, §A.13.55.

#### A.13.61 Naming-standard label doctrine — formal curriculum term over the transparent form
For any activity whose standard is about **naming / classification** (a child labels or sorts by what a thing IS), the on-screen label uses the locale's **FORMAL curriculum term**, NOT a transparent/descriptive paraphrase — PROVIDED the native expert confirms the formal term is valid + natural for that grade in that locale. Auto-applies to every naming/classify activity; do not re-litigate per build. Origin: E3 #1 (2.G.A.1), where the es ensemble proposed transparent "N lados" labels and the operator ruled the formal polygon name ("Triángulos") because 2.G.A.1 is a NAMING standard. **Negation-label corollary (E3 #2, 1.G.A.1 defining-vs-non-defining):** a "Not a <shape>" box is authored as a FULL literal per-(target, locale) phrase by the native expert (de "Keine Dreiecke", es/pt/it plural "No son…/Não são…/Non sono…", fr "Pas des…", nl/Nordic "Geen…/Inga…/Ingen…", fi partitive-plural "Ei kolmioita") — NEVER a fill-in `Not a {shape}` token apposition (the §A.13.56 case-language trap, esp. Finnish). The POSITIVE box reuses the already-shipped formal polygon labels. Cross-ref §A.13.48/§A.13.54/§A.13.56, §20.10.

#### A.13.62 Desktop-first MEASURED visual-QA sweep (`visual-qa-activity.js`) — STANDING per-activity definition-of-done
**Operator-demanded 2026-06-23 ("create a workflow so visual discrepancies NEVER appear again").** Visual defects kept reaching the operator after "done" because verification happened at ONE viewport (phone 360) while the operator views DESKTOP (~768), and the old gates (`audit-activity-mobile.js`, per-activity `local-test`) only measured horizontal overflow at phone widths — never the three classes that actually shipped: **CUT-OFF at desktop, SPARSE (small content floating in big cards), TINY (content too small to count/read).** `scripts/visual-qa-activity.js --activity=<id>` is the standing gate: a generic puppeteer harness that serves `mini tools/` + `image-library-webp/` locally (no deploy), resolves the wrapper html + `LCS.mount` global by manifest id, FORCES every round via the `_order`/`LCS_reloadFirstTask` seam (§A.13.60 nextTask pattern), and at the viewport sweep **`320·360·412·768·1024·1366`** asserts per (viewport×round): **FITS** (bottom of the lowest CONTROL — answer cards + Check/Next — ≤ viewport, so trailing app padding does NOT mask as cut-off), **no overflow**, **NOT-TINY** (answer-card content bbox + standalone stage images ≥14px; decorative SVG — character eyes, check/badge icons, the small reference panel — are EXCLUDED), **NOT-SPARSE** (answer-card content ≥0.32 area / ≥0.45 width), **tap ≥44px**. Screenshots to `docs/audit-results/<tool>/qa/` at 360/768/1024 for the critic + operator. **DoD = harness GREEN → visual-critic agent on the FULL sweep (incl. desktop 768 AND 1024) → I personally Read the 768+1024+360 renders myself → git diff 0 protected-core/lcs-shell.** **NEVER move a threshold to pass** — fix the layout, or fix WHAT is measured if the gate catches decorative/chrome nodes (a correctness fix, never a threshold loosening). **The fix pattern that surfaced this (Mosaic Menders): content-sized answer cards that HUG their own content at a SHARED tile unit (`--mm-tu: clamp(18px,5vw,30px)`, card width `calc(var(--mm-c) * --mm-tu)`) in a `flex-wrap` centred row** → a short row of N on desktop (not sparse, fits), wrapping to bigger cards on a phone; size differences between cards are the HONEST decoy (correct ≠ biggest), not a salience leak. The harness PROVED itself on first run: caught real desktop/dense-round cut-off in BOTH already-"approved" activities (Echo Grove 4-group rounds 1119px; Mochi "8 donuts" past the phone fold) — both now surfaced as fix-backlog. Cross-ref §20.4, §21.4, §A.13.55 (mobile gate — complementary, narrow-width overflow/clip), §A.13.47, [[feedback-visual-qa-container-containment]].
### A.14 Scaling Arc audit doctrine

`[CHORE][AUDIT]` commissions measure publish-cli's path against scale targets without production change. Terse rules below; **full empirical detail, script descriptions, and the pre-publish-wave checklist's history live in `docs/claude-md/scaling-audit.md`.**

#### A.14.1 Scale-ceiling order
publish-cli's ceilings under growth, in order: (1) time-death tolerance ~10K decks (≈59ms/deck → 10 min/batch); (2) within-batch slug-collision rate ~5-10K; (3) Sharp+chown overhead ~30-55K (CPU-bound); (4) stale-staging-dir lockout (any scale). Engineer in order: chunked batches > pre-collision-check > `fchown` > auto-cleanup. No memory/disk ceiling within 55K/250K. **[2026-09-11] staging auto-cleanup SHIPPED** (`6f7c9e04`: `publish-bulk` prunes its per-deck extraction dirs after a real publish, `--keep-staging` to retain; dry-run-only batches expire via §A.14.12) — it was "deferred until first lockout" and the deferral cost 13 GB.

#### A.14.2 Defer-trigger heuristic for performance commissions
Each commission has an explicit empirical trigger; **default-defer** rather than engineer-now (checkpoint/resume at 5K+/batch or first mid-batch death; collision pre-check at 5K+; `fchown` at 30K+; ~~stale-dir cleanup after first lockout~~ — shipped 2026-09-11, see §A.14.1/§A.14.12). ⚠ **Disk-growth items are NOT performance items and do not default-defer**: every file class a script creates needs its expiry written in the same commit (§A.14.12).

#### A.14.3 Sequential publish is a feature
The sequential await loop is intentional — concurrency would race within-batch slug-collision detection + `create.deck`. To scale, **chunk via `--staging-dir`** (race-safe), do NOT parallelize.

#### A.14.4 publish-cli non-idempotent retry posture
Re-running a partial bulk-publish needs staging-dir hygiene; NOT safe to retry blind (M completed → re-INSERT hits unique-constraint). Recovery: move the M completed ZIPs out of staging, re-run against N-M.

#### A.14.5 Asset-tree audit-only `[CHORE][AUDIT]` commission shape
Read-only: audit-report deliverable (`docs/<arc>-audit-<utc>.md`) + Phase-3 operator-strategic questions; no DB writes, no FS modification, no `deploy.sh`. Phases: inventory → empirical recon → findings → doctrine carry-forward.

#### A.14.6 Backup-coverage audit class
Backup gaps surface as **URGENT** (catastrophic FS loss is unrecoverable; gap is cheap to close). Verify backup OR file `[FIX][OPS]` for any asset-tree at `/var/www/lcs-media/<dir>/`. **Off-host backup SHIPPED 2026-09-11 as the PC pull** (§A.14.12 rule 5) — the "deferred trigger ~10 GB" below it was passed by 100 GB before it was acted on; a same-host tarball is never a backup of the disk it sits on.

#### A.14.7 Scale-projection methodology extension
Measure BOTH layers: **filesystem-level** (disk bytes + inode count per deck × target population) and **publish-cli timing** (per-deck wall-clock × batch size). Flag non-linear factors (DB index bloat, ext4 dir_index thresholds).

#### A.14.8 Pre-publish-wave audit doctrine
Three defect classes recur on operator-staged ZIPs. **Run this 5-step checklist BEFORE `publish-bulk --confirm`** (largely automated now by `publish-wave.js` §21.2, but verify):
1. **theme-emit audit** — sample 1 ZIP/app; `manifest.theme` non-null when operator picked a theme; else Shape A (§A.13.5) or salvage (§15.17).
2. **seoMeta audit (source app HTML)** — `extractDeckBundle()` populates `bundle.seoMeta.themeName` via `LCSCatalogExport.deriveThemeName`.
2b. **bundle-vs-current-app reconciliation (operator ZIP)** — sample deck.html for `seoMeta` populated; absent/null on a themed deck = operator bundle predates the seoMeta fix (hard-refresh + regenerate, or `rewrite-deck-html-title.js` salvage). `_seoT` (§A.13.46) removes this emit-defect class going forward.
3. **canonical-host check** — `substitute.js CANONICAL_URL_BASE = 'https://www.lessoncraftstudio.com'` (www; apex breaks embed auto-resize per §A.10); retrofit via `rewrite-canonical-host.js`.
4. **deckend-suggestions strip presence** — sample deck.html for `lcs-deckend-suggestions` (≥3 hits); 0-2 = stale `catalog-export.js`; recover via `inject-deck-end-strip.js --rewrite`.
5. **post-publish spot-check** — curl a sample deck/app: title includes theme word, `var url=` is www-form, `lcs-deckend-tile` ≥1, embed auto-resize works.

#### A.14.9 SEO-100pct audit infrastructure (canonical reference)
Reusable pair under `scripts/publish-cli/`: **`audit-published-baseline.js`** (DB enumeration of published decks; pre/post-migration NULL-hash stratification) + **`audit-deck-html.js`** (per-deck FS audit of 10 SEO invariants — title/desc uniqueness, canonical pattern, ≥14 OG tags, ≥3 inbound links, locale-residue, single-h1, theme-keyword-in-title, deckend strip, www canonical-host). Invoke these; do NOT re-author DB/FS-walking logic. Invariant list + invocation in companion.

#### A.14.10 Image-SEO retrofit infrastructure (SEO-thumbnail commission)
`og-image-text.js` (SVG-text, DejaVu Sans) + `og-image-xmp.js` (XMP packet) + `regenerate-og-images.js` (walks all decks; two-column composite + XMP; ~100ms/deck). Custom sitemap routes at `frontend/app/sitemap/{0,1}.xml/route.ts` emit `<image:image>`. For future image-SEO: extend the text/XMP builders + re-run the regenerator; do NOT touch the Sharp pipeline.

#### A.14.11 Deploy-window stale-chunk failure mode (login/interactive break) + two-layer fix
Frequent redeploys churn Next `_next/static` hashes; nginx caching a transient deploy-window 404 → signin-page JS 404s → "can't log in" (the login API itself succeeds). Two-layer fix (both creds-free): (1) **nginx** `/_next/static` returns `no-store` on 404 (`proxy_intercept_errors on` + `@next_static_miss`; NEVER leave a `.bak` in `sites-enabled/`); (2) **deploy.sh** retains recent builds' chunks in `.next-static-archive/<BUILD_ID>/` (a SIBLING of `.next/` — `cleanDistDir` wipes anything inside `.next/`), merged with `cp -rn`, pruned to KEEP=5, with a WARN-only post-deploy signin/static curl. Full nginx block + retention script + `set -e` guards in companion.
#### A.14.12 Disk hygiene — every file class a script creates must have an expiry (2026-09-11 audit)
The 2026-09-11 audit found **309/436 GB used, ~145 GB of it four classes our own scripts create and never remove**: `deck.html.bak.*` retrofit safety copies (52 GB — the 8 `rewrite-deck-html-*`/`inject-deck-teaching-block`/`reconcile-deck-canonicals`/`strip-deck-hreflang` scripts each `copyFileSync` one per deck, never read back; `publish-wave` step 4 adds one per deck on EVERY wave), a second same-host deck tarball (67 GB — `backup-decks.sh` already prunes to 1 before tar, so "keep 2" protected nothing; now keep 1, `478d4ad2`), `.publish-cli-staging` extraction dirs (13 GB), and Next's runtime image cache left in retired releases (3 GB each). Plus `/tmp` (Ubuntu cleans it only at boot; no reboot since January) and a 60 MB/h pm2 error log from `t()` probes of unauthored `topicProse` keys (fixed with `t.has()`, `b279a58c`). **Standing rules:** (1) **`server-scripts/housekeeping.sh`** (cron Sun 04:30 as `bash <path>` — ⚠ until 2026-10-22 the cron called the file directly, git stores it 644 and the server has `core.fileMode=false`, so it died "Permission denied" EVERY week and never ran; the first real run freed 38 GB. Read the log, not the crontab, to know a cron job works; `--dry-run` to preview) is THE place file classes expire — `.bak.*` >14 d, staging `batch-*` extraction dirs >7 d (reports kept), pm2 logs >14 d, `/root/*.log` >30 d; a new class = a new block there, in the commit that creates the class. (2) `deploy.sh` **aborts below 20 GB free** (`DEPLOY_MIN_FREE_GB`) and empties retired releases' `.next/cache/images`. (3) `/etc/tmpfiles.d/lcs-tmp-age.conf` expires `/tmp` after 14 d — stage wave ZIPs under `/var/www/lcs-media/_staging/<wave>/`, not `/tmp`. (4) **Never probe a message key with `t(key)`** — use `t.has(key)`; next-intl logs a stack per miss. (5) **There is NO same-host deck tarball any more** — the off-host backup is the PC pulling the tree over SSH every Sunday (`scripts/ops/pull-deck-backup.sh`, Task Scheduler "LCS deck backup pull", copies in `C:Userskgenlcs-backups`, keep 1 (removed only after the new copy passed its checks; 2026-11-01 the PC folder had grown to 524 GB with 4 full copies — operator: "You shouldn't keep unnecessary stuff neither on the server nor on my computer"); DB dumps there: the newest 7 + the first of each month, the newest studio archive only; restore recipe in `docs/ops/server-access.md`). `backup-decks.sh` is retired. ⚠ The ZIPs on the PC are NOT a catalog backup (~27% coverage, all pre-retrofit) — only the pulled tree is. (6) ⭐⭐ **OPERATOR RULE (2026-09-11): the server hosts ONLY what it serves or builds; everything else — backups, archives, snapshots, one-off staging, superseded versions, records — lives on the PC** (`C:Userskgenlcs-backups` weekly pull; `C:Userskgenlcs-archive` cold archives via `scripts/ops/archive-from-server.sh <name> <path>… [--delete]`, which verifies the archive BEFORE deleting on the server). "The free space of the server is valuable and expensive unlike the local disk." The server checkout excludes `docs/audit-results` (git sparse-checkout); server DB-dump retention is 7 d (the PC keeps 7 + one per month). Memory: `feedback_server_disk_is_expensive.md`. ⚠ Traps paid for while building the gates: a `releases/*/` glob includes the `current` SYMLINK — compare `readlink -f`, never the path (the dry-run caught the live release's cache in the rm list); a mock that back-dates a directory and THEN writes into it has reset its mtime (the poison failed against a correct script); server-side `curl` to `www` gets a Cloudflare 403 — origin checks use `--resolve www.lessoncraftstudio.com:443:127.0.0.1`. Record: memory `project_server_disk_cleanup_2026_09.md`.

*End of CLAUDE.md.*
