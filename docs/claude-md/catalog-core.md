# Catalog core — CLAUDE.md §14-§19 (interactive export, catalog pipeline, topic pages, public site + SEO, sample decks, language launch)

> Moved here verbatim from CLAUDE.md on 2026-12-13 (cost discipline: CLAUDE.md is loaded into every turn of every session and agent, so programme detail lives in companions). Nothing was changed or deleted.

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
