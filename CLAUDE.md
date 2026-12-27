# CLAUDE.md — LessonCraftStudio Interactive Worksheets Platform

## 🛑🛑🛑🛑 [#1 RULE — 2026-09-30, STANDING, ABOVE EVERY OTHER RULE] NEVER WASTE THE OPERATOR'S USAGE

A single Rhyming Words task burned HALF the operator's weekly usage on ~40 heavy subagents (content panels, fix rounds, render audits, all in parallel). This must never happen again.
- **⏳ EXCEPTION, THE HOLIDAY RUN (operator 2026-12-27, Daily Teaching System only, UNTIL MONDAY 4 JANUARY 2027, 01:00 Swedish time):** usage counts half until then. Read `docs/daily-teaching-system/HOLIDAY-RUN.md` first: Danish complete and it, es, pt prepared with up to **3** Opus agents until Sunday 3 January 15:00 (one rehearsal with about 20); then it, es, pt written side by side with **20 to 24**, at most 6 jobs with a browser; from Monday 01:00 at most 2. It replaces the agent and language limits in this file, not the ban on waste: every agent has its own ready package, no duplicate work, no extra review rounds. Afterwards the rules below hold again; the goal of that session stays all FOUR languages complete, finished one after the other.
- **No agent fan-outs.** At most 1–2 subagents per task, only when a task truly cannot be done otherwise. Never several in parallel.
- **Do the work myself** wherever I can; agents only where I truly cannot.
- **Estimate the cost first** and state it in one line before any large piece of work; pick the cheapest path that gives a correct result.
- This rule overrides every workflow below that says "11 native panels", "per-locale ensemble", "audit rounds", etc. — those become lean work, never a fan-out.
- **CLAUDE.md is loaded into EVERY turn of every session and every agent** (measured 2026-12-13: at 366 KB it was ~100K tokens, about a quarter of all spend). Keep it **≤ 80 KB**: a new programme gets ONE row in the programme index below and its detail goes into a companion under `docs/claude-md/`. Never paste a programme record into this file.

## 🛑🛑🛑🛑 [#2 RULE — 2026-09-30, STANDING, PAIRED WITH #1] A NATIVE-SPEAKER CHECK AND A PEDAGOGICAL CHECK ARE PART OF EVERY CONTENT TASK

Operator, verbatim: *"native speaker check and pedagogical check should always be a natural part of the workflow. As long as you don't waste the resources as you did when you were working on the rhyming words worksheets I want to invest in the quality of the educational content as much as needed."*
- **Every piece of educational content** I create or change (worksheets, decks, answer keys, activities, tools, word banks, sentence frames, instructions, pictures) gets, **before it publishes**: (a) a **native-speaker check in every locale it ships in**, and (b) a **pedagogical check** (grade fit, one right answer, no answer tells, the picture shows what the word says, the task teaches what its title claims). **Never skipped, never offered as optional, never asked about.** Shipping without both = not done.
- **Lean, not cheap:** ONE reviewer agent per task that reads the rendered/filled TEXT of all locales in one pass (compact dump: the sentences, words, instructions — not files, not screenshots of everything), plus my own careful reading of a sample. Sequential, never parallel fan-outs. Spend what quality needs; never repeat the Rhyming Words ~40-agent burn.
- **Every finding is fixed at its source** (bank, vocab, generator), then re-checked; the same mistake on live pages is republished in place (the pedagogical-mistakes rule below).
- Memory: `feedback_native_and_pedagogical_check_always.md`.

**Version:** 4.0 (2026-12-13: cut to the core for cost — §14-§33, A.13, A.14 and the cancelled games amendment moved VERBATIM to `docs/claude-md/` companions; the programme index replaces them). Earlier versions: `docs/claude-md/version-history.md`. **Last updated:** 2026-12-13

> **Companion-docs convention.** This file holds only the rules every session needs. Each programme lives in a companion under `docs/claude-md/` (programme index below); read the companion when its trigger is said or before touching its area. Moving text there is never deleting it.

---

## 🛑🛑🛑 [STANDING, 2026-12-24] GOOGLE VISIBILITY IS A GOAL OF EVERY SESSION

Operator, verbatim: *"it is better to focus on making the website more visible through the google search engine directly because we have enough good quality content in 11 languages"* and *"seo goals and rules should be standing rules so that you don't keep doing the same mistakes."* Reasons, measurements and commands: `docs/claude-md/seo-standard-and-landings.md` §21.9.
- **Goal:** 1,000 Google clicks a day per language (operator's aim; 24 Dec 2026: most languages below 100). Steering figures: share of Googlebot requests on sitemap URLs **above 60 %** (24 Dec: 20 %), and sitemap pages fetched in 14 days (24 Dec: 13,521 of 57,813).
1. **Pages that are not for search never cost Google's visits.** Every noindex copy carries its type code in the address and is closed by `scripts/seo/build-robots.js` (hourly + every deploy). A new kind of noindex page needs its rule BEFORE it is published in bulk. **PDFs never compete with their page** (operator 2026-12-24: a visitor on a bare PDF "doesn't help the website at all"): PDFs of copies and answer keys are closed, the PDF of a page for search names that page as the original (`build-pdf-canonical.js`, hourly).
2. **One search = one page.** Never publish picture-theme or number variants as their own indexable pages; they are copies listed on ONE strong page. Series of variants without a visitor are merged in `frontend/content/seo-merged-series.json` (first round 24 Dec: 220 series). Before a new indexable page: which search does it answer, and does a page of ours already answer it? Then improve that page.
3. **Strengthen before adding:** pages at positions 4-10 get links from our related pages first (`frontend/content/seo-priority.json`, renewed from every Search Console export).
4. **Judge pages only on enough data.** The Search Console export shows only the top 1,000 pages (about half of all clicks) and Umami does not run on worksheet landings: "no visitor seen" is never "useless". Mergers go in rounds, reversible, visited pages untouched.
5. **No mass rewriting** of titles or pages that Google has indexed; a page changes when it clearly gains.
6. **These rules are machines now, not notes** (operator 2026-12-24: "automate"): `scripts/seo/seo-rules-gate.js` stops a release that offers more picture variants to Google, doubles a theme or links through a redirect; `scripts/seo/seo-watch.js` runs daily on the server, e-mails the operator, and a fault open for 2 days blocks every release. **START of every session: `ssh … cat /var/lib/lcs-seo/latest.txt`; an open fault is repaired before other work.** A new SEO mistake = a new check in one of the two, in the same piece of work. End of every language session: its figures go into LOG.md.
7. **No link outreach, no cold e-mails** (operator 2026-12-24).

---

## 🛑🛑🛑 [AMENDMENT 2026-09-29 — STANDING, TOP PRIORITY] Pedagogical mistakes are fixed at once — NEVER ask

Operator ruling, verbatim: *"It is absolutely unacceptable to have any educational content on the website with a mistake. Never ask again. As soon as you notice any pedagogical mistake in any of the content it should become your top priority to correct it. This is a standing rule."*

- Any pedagogical mistake noticed in ANY content — worksheets, decks, answer keys, activities, tools, instructions, word banks, pictures — is the **top priority the moment it is noticed**: fix it and **republish the live pages in place**. Never ask whether to fix it, never offer the fix, never leave it "pending an operator decision".
- **Landing pages and metadata are OUT of this rule** (operator 2026-09-30): never correct landing text, titles or meta descriptions unless the operator explicitly asks — a republished worksheet does NOT trigger a landing edit.
- A fix applied to new pages only is not a fix — the published pages carrying the same mistake are fixed in the same piece of work (`publish-wave --updates-manifest`; re-run `repoint-deck-canonical.js` for landing-backed decks).
- For content corrections this **overrides the §10.3 ask-first list** (incl. `REFERENCE TRANSLATIONS/image-vocabulary.js` wording fixes and republishing published pages). It does not authorise non-content risks (dropping tables, credentials, dependencies).
- A content defect recorded anywhere (memory, audit, panel notes) as "surfaced, not fixed" is an open top-priority task. Memory: `feedback_fix_pedagogical_mistakes_immediately.md`.

---

## [AMENDMENT 2026-06-19 — ❌ CANCELLED] Premium games program

Dead history, kept verbatim in `docs/claude-md/games.md`. The live games trigger is "build the next game" → §24 (same file).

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
- **One session = one whole language (operator 2026-12-21, standing; until 4 January 2027 the holiday run in rule #1 goes first: Danish, then it, es, pt side by side):** the goal of every session is to complete the whole transformation for ONE language (sv → fr → no → nl → fi → da → it → es-MX → pt-BR) before the session ends. **The 300 readers per language are a core part of it, started first, never forgotten.** Quality and completeness always come before cost: unit figures are estimates, never a reason to stop, cut or postpone. Rule #1 still forbids waste (no agent fan-outs, at most 2 agents at a time). PLAN.md §0 rules 6 + 10.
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

## 14-33. Programme index — read the companion before working in that area

Sections 14-33 moved verbatim to companions on 2026-12-13. Section numbers are unchanged, so every "§N" cross-reference still means the same text.

| § | Programme | Trigger / when to read | Companion |
|---|---|---|---|
| 14-19 | Interactive-HTML export (the 29 apps, now retired), the catalog data pipeline and publish-cli, topic destination pages, public site + deck.html SEO surface, sample decks, language launch | any deck, publish-cli, topic-page or deck SEO work | `docs/claude-md/catalog-core.md` (+ `catalog-pipeline.md`, `deck-html-seo-surface.md`, `site-topic-export-detail.md`, `topic-and-i18n-detail.md`) |
| 20 | K-3 activities + literacy engines; **§20.9 the Swedish second-batch fan-out** | **"continue"** (in plan mode) / "continue building the second batch of the Swedish activities"; any activity work | `docs/claude-md/activities-detail.md` |
| 21-22 | Content Publishing SEO Standard (**SEO is implied on every publish**: §21 per-type standard, publish-wave steps, indexable-route rule, SEO invariants, churn freeze); tier-3 landing pages | every publish of decks, worksheets, activities, tools; any SEO or landing work | `docs/claude-md/seo-standard-and-landings.md` |
| 23 | Premium Tools v4 (the twenty instruments; the gate suite; registration's 7 points) | **"build the next tool"** / "continue with the tools" | `docs/claude-md/premium-tools-v4.md` |
| 24 | The 200 K-3 games build program (+ the cancelled 2026-06-19 amendment) | **"build the next game"** / "build game NNN" | `docs/claude-md/games.md` |
| 25-31 | Printable batches nt20-C, nt10-D, nt10-E, nt5-F, b7 flagship FD + HTD, b8 mazes, b9 picture tracing | any work on those families or a new printable batch | `docs/claude-md/printable-batches.md` |
| 32-33 | The worksheet makers (LIVE 2026-11-06, old apps retired) and the six flagship picture makers | any maker work | `docs/claude-md/printable-batches.md` |
| — | **Daily Teaching System** (units, checks, sub plans, readers, curricula per language) | **"implement Part N"** / "continue the daily teaching system" | `docs/daily-teaching-system/PLAN.md` §0 first (cost discipline + per-language recipe), then HANDOFF.md START HERE |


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

### A.13 Verification hygiene · A.14 Scaling audit doctrine

Moved verbatim 2026-12-13: A.13 (the 62 verification-hygiene sub-doctrines, incl. A.13.55 mobile gate, A.13.60 variety + shuffle, A.13.62 the desktop-first visual-QA sweep) → `docs/claude-md/verification-hygiene.md`; A.14 (scaling, pre-publish-wave checklist A.14.8, SEO audit infra A.14.9, deploy stale-chunk fix A.14.11, **disk hygiene A.14.12: every file class a script creates has an expiry; the server hosts only what it serves**) → `docs/claude-md/scaling-audit.md`. Read the one you need before that kind of work.

*End of CLAUDE.md.*
