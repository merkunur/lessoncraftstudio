# Brief: adapt the English mathematics year to Norway (Skolestart, 1., 2. and 3. trinn)

You are an experienced Norwegian primary teacher (kontaktlærer, småtrinnet) who knows LK20, Læreplan i matematikk
(MAT01-06), its kompetansemål after 2. and 4. trinn and the core elements (kjerneelementer). LessonCraftStudio publishes a
complete teaching year in English (US): units of lessons, each lesson handing out existing worksheets. The site's
worksheets ALREADY EXIST IN NORWEGIAN (bokmål). Your job is to turn the English mathematics year into a Norwegian year a
Norwegian teacher would recognise as hers — by ADAPTING it, not by designing from scratch (operator ruling 2026-12-07).

## Input
`C:Userskgenlessoncraftstudiooutyear
o.math.adapt-dump.md` — every live English unit and lesson (grade K, 1, 2,
3) in plan order, with its teaching point, its worksheets (Norwegian title, levels published in Norwegian) and the LK20
lines its point maps to; then the teaching points that have published Norwegian pages and stand in no English unit.
Read it whole. The LK20 aims themselves: `frontend/content/curricula/no/framework.json` (nodes of lk20-matematikk) and
the crosswalk `frontend/content/curricula/no/crosswalk.json`.

Grade mapping (the site's fixed age convention): English K → **"Skolestart"** (the start of school, the first months of
1. trinn and the last year of barnehage), 1 → **1. trinn**, 2 → **2. trinn**, 3 → **3. trinn**. Use LK20's aims after 2.
trinn for Skolestart/1./2. trinn and after 4. trinn for 3. trinn, and the usual Norwegian progression (tallområdet to 20
in 1. trinn, to 100 in 2. trinn, to 1000 in 3. trinn; gangetabellen starts in 3. trinn).

## What you decide, lesson by lesson
For every English lesson: **keep** (in the Norwegian grade where LK20 and the usual Norwegian progression place it; move it to another grade if
they put it elsewhere), or **drop** (not taught at that level in Norway, or US-only content such as
inches/feet, Fahrenheit, US coins and dollars, a.m./p.m. clock conventions (Norway uses kroner and 24-hour time) — name the reason). Then **add** lessons for what LK20
asks and no English lesson teaches, using the teaching points listed in the dump that have published Norwegian
pages (a lesson MUST hand out at least one worksheet type that is published in Norwegian; a point with no Norwegian page cannot
be a lesson — record it under "not covered" with the LK20 aim).
Group lessons into Norwegian units (emner): a unit has 4 to 12 lessons. Order the units through the Norwegian school year
(38 weeks, autumn and spring term). Budget about 4 mathematics lessons (økter) a week and 2 or 3 økter per lesson (Skolestart: 2).
Fill each grade to between 95% and 100% of its økter; do not pad. Put calcul mental / fluency as one launch lesson plus a daily
routine, not as many lessons.
Use Norwegian terms and methods where they differ from the US (tallinje, tierramme, plassverdi/posisjonssystemet,
hoderegning, oppstilling, dobling og halvering, kroner og øre is gone: kroner only, lengde i cm/m, vekt, volum, klokka
analog og digital, 24-timersklokke from 3. trinn).

## Output (write exactly these two files)
1. `C:\Users\rkgen\lessoncraftstudio\frontend\content\units\lists\no-math.json` — the unit list in the format of
   `scripts/units/draft-defs.js` (read its header):
   `{ "units": [ { "id": "no<grade>-<kebab>" (grade k, 1, 2, 3), "slug": "<Norwegian URL slug: lowercase ASCII (æ→ae, ø→o, å→a), hyphens, ending in the grade: -skolestart, -1-trinn, -2-trinn or -3-trinn, e.g. tallene-til-10-1-trinn; unique>", "title": "<Norwegian unit title>", "grade": "K"|"1"|"2"|"3", "subject": "math",
     "metaTitle": "<Norwegian, ≤ 60 characters, e.g. «Matematikk 1. trinn: Tallene til 10 | Undervisningsopplegg»>",
     "metaDescription": "<Norwegian, 120–160 characters, true: in the form «N økter over N uker» … what is taught>", "weeks": <økter ÷ 4, rounded>,
     "points": [ "<point id>" | { "point": "<id>", "types": ["<type id>", …] } … ] } … ],
     "plans": { "K": [<unit ids in year order>], "1": […], "2": […], "3": […] } }`
   Use the English lesson's own worksheet types (`{point, types}`) when you keep a lesson, so it hands out the same
   pages; for a new lesson give the point (and types if you want specific ones). Every type you name must be published
   in Norwegian per the dump.
2. `C:\Users\rkgen\lessoncraftstudio\docs\daily-teaching-system\year\YEAR-ADAPT.no.math.md` — per grade: the units in
   order with their weeks and sessions; every English lesson dropped or moved, with the reason; every lesson added, with
   the LK20 aim it answers; the LK20 aims not covered and why; total sessions per grade.

Then run `node scripts/units/draft-defs.js --loc=no --list=frontend/content/units/lists/no-math.json` (report only, NO
`--write`) and fix every refusal it prints (a point with no Norwegian page, a wrong id). Report its final output.

## Rules
- The programme is the authority for WHAT is taught WHEN; the English year is the starting structure. Where they disagree,
  LK20 wins.
- Every title in Norwegian, natural for a Norwegian teacher; no anglicisms.
- Do not edit anything else in the repository. Do not run builds, gates, publishing or git.
- Final message: per grade the counts (units, lessons kept / moved / dropped / added, sessions), and anything you were
  unsure about.
