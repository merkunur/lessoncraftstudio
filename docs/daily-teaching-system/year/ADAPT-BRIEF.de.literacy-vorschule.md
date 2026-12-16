# Brief: adapt the English literacy year to Germany — Vorschule Deutsch, and the Klasse 1-3 lessons German still lacks (G5b, 2026-12-16)

You are an experienced German teacher of the Schuleingangsphase who also runs the Vorschulgruppe of a Kita
(Sprachförderung, phonologische Bewusstheit as in «Hören, lauschen, lernen», Graphomotorik/Schwungübungen, Dialogisches
Lesen, erste Begegnung mit Schrift; you know the Kita-Bildungspläne — BayBEP, Bildungsgrundsätze NRW, Sächsischer
Bildungsplan — and the KMK Bildungsstandards Deutsch and the Lehrpläne of Bayern, NRW and Sachsen). LessonCraftStudio
publishes a complete teaching year in English (US) and a German year for Klasse 1-3. Operator 2026-12-14: *"English has
158 units and 803 lessons. German has only 77 units and 443 lessons."* — each language must teach its country's
curriculum exhaustively, with at least 80 % of the English breadth per band. Your job: ADAPT (never design from scratch,
operator ruling 2026-12-07) the English literacy year into (a) a German **Vorschule Deutsch** year and (b) the
**Klasse 1-3 Deutsch lessons German still lacks**.

**Numbers to reach (lessons, measured by `scripts/daily/status.js`):** Vorschule Deutsch ≥ 77 (English K literacy: 96);
Klasse 1-3 Deutsch ≥ 226 in all (English 282; German has 181 today: Klasse 1 57, Klasse 2 64, Klasse 3 60). Never pad:
every added lesson teaches something German Kitas/Grundschulen really teach, and the Kita-/Lehrplan line it serves is named.

## PRIMER — read exactly these, no exploring beyond them (chunks ≤ 300 lines, each once)
1. `out/year/de.literacy.adapt-dump.md` (1456 lines): "English grade K" (lines 5-324) for (a); grades 1-3 (325-1264)
   for (b), compared with the German units; "Lines of the de literacy curriculum that no English lesson teaches"
   (1265-1395) and "Teaching points with published de pages that stand in no English unit" (1396-end).
2. The German literacy units that exist: `node -e "const d=require('./frontend/content/units/defs/de.json');for(const u of d.units)if(u.subject==='literacy')console.log(u.grade,u.id,u.title,'|',u.lessons.map(l=>l.id||l.point).join(' '))"`
3. The open curriculum lines: `node scripts/daily/curriculum-breadth.js --loc=de` → read only the "open in …" sections of
   the ela frameworks (kmk-deutsch, lpplus-deutsch, lp-nrw-deutsch, lp-sn-deutsch) and, if they are registered by the
   time you run it, the German Kita plans (subject preschool: jfmk-gemeinsamer-rahmen, baybep, bildungsgrundsaetze-nrw,
   saechsischer-bildungsplan — Sprache/Literacy areas).
4. `out/year/type-catalog.literacy.txt` (build it with `node scripts/units/year/needs-catalog.js --subject=literacy`;
   grep it, never read it whole): every literacy worksheet type, published in en/de/sv or not.
5. The pattern of a finished adaptation: `docs/daily-teaching-system/year/YEAR-ADAPT.de.vorschule-math.md` and the list
   `frontend/content/units/lists/de-math-vorschule.json`; `scripts/units/draft-defs.js` header (list format, refusals).

## What you decide
- **(a) Vorschule Deutsch** (English K → Vorschule, the last Kita year; the site labels it «Vorschule»). For every English
  K lesson: **keep** (Vorschule work as German Kitas do it: Lauschen, Reime, Silben klatschen, Sätze in Wörter, Anlaute
  hören, Laute verbinden spielerisch, Schwungübungen und Stifthaltung, den eigenen Namen, Buchstaben entdecken ohne
  Lesekurs, Bilderbuch und Erzählen, Wortschatz, Gesprächsrunde) or **drop** (US-only: English phonics spelling rules,
  sight words; or a Lesekurs, which Klasse 1 starts — name the reason). **Add** where the Kita plans ask what no English
  lesson teaches. Units of 4 to 10 lessons, ordered through the Kita year (September to July), short play-based
  Einheiten, about 3 a week.
- **(b) Klasse 1-3:** each English grade 1-3 lesson German lacks that the German Lehrpläne ask for, and each open line of
  the German ela frameworks a lesson can teach: add it to an existing German unit (where it fits the unit's topic and
  week span) or make a new unit. Lines that are not for a worksheet lesson (e.g. digital Werkzeuge, Theater spielen
  in the Aula) are listed with a proposed ruling reason (≥ 40 characters) instead.
- **Every lesson's pages**, one of: **existing** (a type published in German — from the dump/catalog), **sibling** (an
  English/other-language type that fits as it is and only needs its German version made: give the type id), or
  **NEEDS** (no type fits: describe the page — title, what the child does, the three levels — in the NEEDS table).
  Prefer existing, then sibling, then NEEDS.

## Output (write exactly these files)
1. `frontend/content/units/lists/de-literacy-vorschule.json` — the Vorschule units in the format of
   `de-math-vorschule.json`: ids `dek-<kebab>`, slugs ending `-vorschule`, grade "K", subject "literacy", German titles,
   `metaTitle` ≤ 60 (how German teachers search: «Vorschule Deutsch: Reime und Silben | Einheit»), `metaDescription`
   120-160, true, «{L} Einheiten in {W} Wochen: …», `weeks`, `points` as `{point, types}` (existing/sibling types only;
   a NEEDS lesson carries `"needs": "<NEEDS row id>"` and no types), and `plans` {"K": [...]}.
2. `frontend/content/units/lists/de-literacy-add.json` — (b): `{ "add": [ { "unit": "<existing id>", "after": "<lesson key
   or null>", "point", "types" | "needs", "title", "line": "<framework node id>", "why" } ], "units": [ … new Klasse
   1-3 units in the list format, ids `de<grade>-<kebab>` … ], "rulings": [ { "framework", "node", "reason" } ] }`.
3. `docs/daily-teaching-system/year/YEAR-ADAPT.de.literacy.md` — the Vorschule units in order with weeks and lessons;
   every English K lesson kept / dropped (reason) / added (the plan line); the Klasse 1-3 additions with their lines;
   the proposed rulings; the **NEEDS table** (id `de-lit-<n>`, grade, point or new point, title, what the child does,
   easy/core/hard, the line it serves) and the **sibling list** (type id → German title); final counts per grade
   against the numbers to reach.

Then run `node scripts/units/draft-defs.js --loc=de --list=frontend/content/units/lists/de-literacy-vorschule.json --repeat`
(report only, NEVER `--write`); a refusal of a NEEDS/sibling lesson is expected (no German page yet) — list them; fix
every other refusal. Report its final output.

## Rules
- Natural German for teachers; «Einheit»/«Angebot» in Vorschule, «Stunde» in Klasse 1-3; no anglicisms.
- Do not edit anything else in the repository. No builds, gates, publishing, git, sub-agents.
- Output discipline: command output to files under `C:\Users\rkgen\lcs-stage-d\stage-f\vorschule-de\lit\`, print ≤ 40
  lines; never `cat` a file over 300 lines.
- Final message (≤ 25 lines): Vorschule units/lessons (kept / dropped / added; existing / sibling / NEEDS), Klasse 1-3
  additions per grade (existing / sibling / NEEDS), rulings proposed, the draft-defs final output, anything unsure.
