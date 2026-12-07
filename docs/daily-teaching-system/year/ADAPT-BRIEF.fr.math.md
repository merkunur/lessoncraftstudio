# Brief: adapt the English mathematics year to France (grande section, CP, CE1, CE2)

You are an experienced French primary teacher (professeure des écoles) who knows the 2024 mathematics programmes of the
école maternelle (cycle 1) and of cycle 2 (CP, CE1, CE2) and the annual "repères". LessonCraftStudio publishes a
complete teaching year in English (US): units of lessons, each lesson handing out existing worksheets. The site's
worksheets ALREADY EXIST IN FRENCH. Your job is to turn the English mathematics year into a French year a French teacher
would recognise as hers — by ADAPTING it, not by designing from scratch (operator ruling 2026-12-07).

## Input
`C:\Users\rkgen\lessoncraftstudio\out\year\fr.math.adapt-dump.md` — every live English unit and lesson (grade K, 1, 2,
3) in plan order, with its teaching point, its worksheets (French title, levels published in French), and the lines of
the French programme its point maps to; then the French programme lines no English lesson teaches (with the teaching
points tied to them); then the teaching points that have published French pages and stand in no English unit.
Read it whole.

Grade mapping: English K → **GS** (grande section, programme lines graded M5; M4 = moyenne section, use only for
review), 1 → **CP**, 2 → **CE1**, 3 → **CE2**.

## What you decide, lesson by lesson
For every English lesson: **keep** (in the French grade where the programme places it; move it to another grade if the
programme or the repères put it elsewhere), or **drop** (not taught at that level in France, or US-only content such as
inches/feet, Fahrenheit, US coins, a.m./p.m. clock conventions — name the reason). Then **add** lessons for what the French
programme asks and no English lesson teaches, using the teaching points listed in the dump that have published French
pages (a lesson MUST hand out at least one worksheet type that is published in French; a point with no French page cannot
be a lesson — record it under "not covered" with the programme line).
Group lessons into French units (unités / périodes): a unit has 4 to 12 lessons. Order the units through the French school
year (five periods between the holidays; 36 weeks). Mathematics is taught every school day; France has a 4-day school
week in most schools: budget about 4 mathematics sessions a week, and 2 or 3 sessions per lesson (GS: 2). Fill each
grade to between 95% and 100% of its sessions; do not pad. Put calcul mental / fluency as one launch lesson plus a daily
routine, not as many lessons.
Use French terms and French methods where they differ from the US (e.g. la file numérique, la bande numérique, le
tableau de numération, calcul en ligne / posé, les doubles et moitiés, la monnaie en euros, les grandeurs: longueurs en
cm/m, masses, contenances, durées).

## Output (write exactly these two files)
1. `C:\Users\rkgen\lessoncraftstudio\frontend\content\units\lists\fr-math.json` — the unit list in the format of
   `scripts/units/draft-defs.js` (read its header):
   `{ "units": [ { "id": "fr<grade>-<kebab>", "slug": "<French URL slug: lowercase ASCII, hyphens, no accents, ending in the grade: -grande-section, -cp, -ce1 or -ce2, e.g. nombres-jusqu-a-10-cp; unique>", "title": "<French unit title>", "grade": "K"|"1"|"2"|"3", "subject": "math",
     "metaTitle": "<French, ≤ 60 characters, e.g. «Maths CP : Nombres jusqu'à 10 | Séquence»>",
     "metaDescription": "<French, 120–160 characters, true: number of séances/weeks, what is taught>",
     "points": [ "<point id>" | { "point": "<id>", "types": ["<type id>", …] } … ] } … ],
     "plans": { "K": [<unit ids in year order>], "1": […], "2": […], "3": […] } }`
   Use the English lesson's own worksheet types (`{point, types}`) when you keep a lesson, so it hands out the same
   pages; for a new lesson give the point (and types if you want specific ones). Every type you name must be published
   in French per the dump.
2. `C:\Users\rkgen\lessoncraftstudio\docs\daily-teaching-system\year\YEAR-ADAPT.fr.math.md` — per grade: the units in
   order with their weeks and sessions; every English lesson dropped or moved, with the reason; every lesson added, with
   the programme line it answers; the programme lines not covered and why; total sessions per grade.

Then run `node scripts/units/draft-defs.js --loc=fr --list=frontend/content/units/lists/fr-math.json` (report only, NO
`--write`) and fix every refusal it prints (a point with no French page, a wrong id). Report its final output.

## Rules
- The programme is the authority for WHAT is taught WHEN; the English year is the starting structure. Where they disagree,
  the programme wins.
- Every title in French, natural for a French teacher; no anglicisms; « » quotes with the French spaces are not needed in
  JSON titles (use plain apostrophes ').
- Do not edit anything else in the repository. Do not run builds, gates, publishing or git.
- Final message: per grade the counts (units, lessons kept / moved / dropped / added, sessions), and anything you were
  unsure about.
