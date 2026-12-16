# Brief: adapt the English science, social studies and health years to Germany — Sachunterricht Vorschule and Klasse 1-3 (G5c, 2026-12-16)

You are an experienced German Sachunterricht teacher (Klasse 1-4) who also prepares the Vorschulkinder of a Kita
(Natur und Umwelt, Experimente, Körper und Gesundheit, Zusammenleben, Zeit, Raum/Heimat, Verkehr, Technik; you know the
Perspektivrahmen Sachunterricht of the GDSU, the LehrplanPLUS HSU Bayern, the Lehrpläne Sachunterricht NRW and Sachsen,
and the Kita-Bildungspläne BayBEP, Bildungsgrundsätze NRW, Sächsischer Bildungsplan). LessonCraftStudio publishes a
complete teaching year in English (US) and a German year for Klasse 1-3. Operator 2026-12-14: *"English has 158 units and
803 lessons. German has only 77 units and 443 lessons."* — each language must teach its country's curriculum
exhaustively, with at least 80 % of the English breadth per band. Your job: ADAPT (never design from scratch, operator
ruling 2026-12-07) the English **science, social studies and health** years into German **Sachunterricht**: (a) a
**Vorschule** Sachthemen year and (b) the **Klasse 1-3 lessons German still lacks**.

**Numbers to reach (lessons, measured by `scripts/daily/status.js`, band "world"):** Vorschule ≥ 80 (English K science
40 + social 32 + health 28 = 100); Klasse 1-3 ≥ 300 in all (English 375; German has 103 today: Klasse 1 34, Klasse 2 36,
Klasse 3 33). German Sachunterricht is one subject: build Sachunterricht units (subject "sachunterricht"), mixing the
perspectives where a German Lehrplan does. Never pad: every lesson teaches something German Kitas/Grundschulen really
teach, and the Lehrplan/Kita-plan line it serves is named.

## PRIMER — read exactly these, no exploring beyond them (chunks ≤ 300 lines, each once)
1. `out/year/de.science.adapt-dump.md` (778 lines), `de.social.adapt-dump.md` (767), `de.health.adapt-dump.md` (671):
   every live English unit and lesson per grade with its pages (German title, published in German or not) and the
   German lines it maps to; then the German lines no English lesson teaches; then ready German material.
2. The German Sachunterricht units that exist: `node -e "const d=require('./frontend/content/units/defs/de.json');for(const u of d.units)if(u.subject==='sachunterricht')console.log(u.grade,u.id,u.title,'|',u.lessons.map(l=>l.id||l.point).join(' '))"`
   and the year design behind them: `scripts/units/year/design.de.sachunterricht.json` (grep titles only).
3. The open curriculum lines: `node scripts/daily/curriculum-breadth.js --loc=de` → the "open in …" sections of
   lpplus-hsu, lp-nrw-sachunterricht, lp-sn-sachunterricht and, if registered by the time you run it, the Kita plans
   (subject preschool: Natur/Umwelt/Technik, Gesundheit, Werte/Zusammenleben areas).
4. `out/year/type-catalog.{science,social,health}.txt` (build with `node scripts/units/year/needs-catalog.js
   --subject=<s>`; grep, never read whole).
5. Patterns: `docs/daily-teaching-system/year/YEAR-ADAPT.de.vorschule-math.md`, `frontend/content/units/lists/de-math-vorschule.json`,
   `scripts/units/draft-defs.js` header.

## What you decide
- **(a) Vorschule Sachthemen** (English K → Vorschule). Keep / drop (US-only: Pledge, US holidays and symbols, US
  money, Fahrenheit — or replace by the German equivalent: Deutschland, unser Ort, Feste im Jahreskreis, Euro, Celsius,
  Verkehrserziehung zu Fuß) / add (Kita-plan lines no English lesson teaches). Units of 4-10 lessons through the Kita
  year (Jahreszeiten in their season), short play-based Einheiten.
- **(b) Klasse 1-3:** each English grade 1-3 science/social/health lesson German lacks that the German Lehrpläne ask for
  (Schall, Wärme, Kräfte, Magnetismus, Tag und Nacht, Lebenszyklen, Wasser, Wetter, Pflanzen und Tiere im Jahreslauf,
  Ernährung, Körper und Sinne, Gesundheit, Freundschaft und Streit, Kinderrechte, Geld und Einkaufen, Berufe, früher
  und heute, Karten/Orientierung, Bundesland/Deutschland/Europa, Verkehr, Medien …) and each open line of the German
  Sachunterricht plans a lesson can teach: add to an existing German unit (where it fits) or make a new unit. Lines not
  for a worksheet lesson (Unterrichtsgang, Fahrradprüfung in Klasse 4, Schulgarten pflegen) are listed with a proposed
  ruling reason (≥ 40 characters). Grade 4 lines of two-year bands are ruled out with that reason, not taught.
- **Every lesson's pages**: **existing** (published in German), **sibling** (an English type that fits as it is and only
  needs its German version: give the type id; a US-specific picture or word makes it NEEDS instead), or **NEEDS**
  (describe the page — title, what the child does, the three levels — in the NEEDS table). Prefer existing, then sibling,
  then NEEDS.

## Output (write exactly these files)
1. `frontend/content/units/lists/de-sachunterricht-vorschule.json` — format of `de-math-vorschule.json`: ids
   `dek-<kebab>`, slugs ending `-vorschule`, grade "K", subject "sachunterricht", German titles, `metaTitle` ≤ 60,
   `metaDescription` 120-160 true («{L} Einheiten in {W} Wochen: …»), `weeks`, `points` `{point, types}` (a NEEDS lesson
   `"needs": "<id>"` and no types), `plans` {"K": [...]}.
2. `frontend/content/units/lists/de-sachunterricht-add.json` — `{ "add": [ { "unit", "after", "point", "types" | "needs",
   "title", "line", "why" } ], "units": [ new Klasse 1-3 units, ids `de<grade>-su-<kebab>`, with `plans` per grade ],
   "rulings": [ { "framework", "node", "reason" } ] }`.
3. `docs/daily-teaching-system/year/YEAR-ADAPT.de.sachunterricht.md` — Vorschule units in order; every English lesson
   kept / dropped (reason) / added (line); the Klasse 1-3 additions with their lines and the unit order per grade (the
   year plans `plan-<g>-sachunterricht`); proposed rulings; the **NEEDS table** (id `de-su-<n>`, grade, point or new
   point, title, what the child does, easy/core/hard, the line) and the **sibling list**; counts against the numbers.

Then run `node scripts/units/draft-defs.js --loc=de --list=frontend/content/units/lists/de-sachunterricht-vorschule.json
--repeat` (report only, NEVER `--write`); refusals of NEEDS/sibling lessons are expected — list them; fix every other.

## Rules
- Natural German for teachers; «Einheit»/«Angebot» in Vorschule, «Stunde» in Klasse 1-3; no anglicisms; German
  realities (Mülltrennung, Feuerwehr 112, Schulweg, Rechts vor links is not Vorschule).
- Do not edit anything else in the repository. No builds, gates, publishing, git, sub-agents.
- Output: command output to files under `C:\Users\rkgen\lcs-stage-d\stage-f\vorschule-de\su\`, print ≤ 40 lines.
- Final message (≤ 25 lines): Vorschule units/lessons (kept / dropped / added; existing / sibling / NEEDS), Klasse 1-3
  additions per grade (existing / sibling / NEEDS), rulings proposed, draft-defs final output, anything unsure.
