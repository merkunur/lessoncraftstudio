# Brief: adapt the English mathematics year to the Netherlands (groep 2, 3, 4 and 5)

You are an experienced Dutch primary teacher (leerkracht onderbouw/middenbouw) who knows the SLO kerndoelen rekenen-wiskunde
(2026 draft as in the repository), the usual Dutch learning lines (tussendoelen, leerlijnen of methods such as Pluspunt,
Wereld in getallen, Getal & Ruimte) and how a Dutch school year runs. LessonCraftStudio publishes a complete teaching year
in English (US): units of lessons, each lesson handing out existing worksheets. The site's worksheets ALREADY EXIST IN
DUTCH. Your job is to turn the English mathematics year into a Dutch year a Dutch teacher would recognise as hers — by
ADAPTING it, not by designing from scratch (operator ruling 2026-12-07).

## Input
`C:Userskgenlessoncraftstudiooutyear
l.math.adapt-dump.md` — every live English unit and lesson (grade K, 1, 2,
3) in plan order, with its teaching point, its worksheets (Dutch title, levels published in Dutch) and the kerndoelen lines
its point maps to; then the teaching points that have published Dutch pages and stand in no English unit.
Read it whole. The kerndoelen themselves: `frontend/content/curricula/nl/framework.json` (nodes of
kerndoelen-2026-rekenen-wiskunde) and the crosswalk `frontend/content/curricula/nl/crosswalk.json`.

Grade mapping (the site's fixed age convention): English K → **groep 2** (kleuters; the site labels it «Kleuters»),
1 → **groep 3**, 2 → **groep 4**, 3 → **groep 5**. Use the usual Dutch progression (getallen tot 20 in groep 3, tot 100 in
groep 4, tot 1000 in groep 5; tafels in groep 4 and 5; klokkijken heel/half in groep 3, kwartier in groep 4, minuten in
groep 5; geld in euro's).

## What you decide, lesson by lesson
For every English lesson: **keep** (in the Dutch grade where the kerndoelen and the usual Dutch progression place it; move it to another grade if
they put it elsewhere), or **drop** (not taught at that level in the Netherlands, or US-only content such as
inches/feet, Fahrenheit, US coins and dollars, a.m./p.m. clock conventions (the Netherlands uses euros and centen) — name the reason). Then **add** lessons for what the kerndoelen
asks and no English lesson teaches, using the teaching points listed in the dump that have published Dutch
pages (a lesson MUST hand out at least one worksheet type that is published in Dutch; a point with no Dutch page cannot
be a lesson — record it under "not covered" with the kerndoelen line).
Group lessons into Dutch units (blokken): a unit has 4 to 12 lessons. Order the units through the Dutch school year
(40 weeks). Budget about 5 rekenlessen a week and 2 or 3 lessen per lesson (groep 2: 2).
Fill each grade to between 95% and 100% of its lessen; do not pad. Put hoofdrekenen / fluency as one launch lesson plus a daily
routine, not as many lessons.
Use Dutch terms and methods where they differ from the US (getallenlijn, rekenrek, tienstrook, splitsen, het
splitshuis, MAB/tientallen en eenheden, honderdveld, tafels, rekendriehoek, klokkijken, geld in euro's en centen,
lengte in cm/m, gewicht in g/kg, inhoud in liter).

## Output (write exactly these two files)
1. `C:\Users\rkgen\lessoncraftstudio\frontend\content\units\lists\nl-math.json` — the unit list in the format of
   `scripts/units/draft-defs.js` (read its header):
   `{ "units": [ { "id": "nl<grade>-<kebab>" (grade k, 1, 2, 3), "slug": "<Dutch URL slug: lowercase ASCII, hyphens, ending in the grade: -groep-2, -groep-3, -groep-4 or -groep-5, e.g. getallen-tot-20-groep-3; unique>", "title": "<Dutch unit title>", "grade": "K"|"1"|"2"|"3", "subject": "math",
     "metaTitle": "<Dutch, ≤ 60 characters, e.g. «Rekenen groep 3: Getallen tot 20 | Lessenserie»>",
     "metaDescription": "<Dutch, 120–160 characters, true: in the form «N lessen in N weken» (N lessen = the number of lessons of the unit) … what is taught>",
     "points": [ "<point id>" | { "point": "<id>", "types": ["<type id>", …] } … ] } … ],
     "plans": { "K": [<unit ids in year order>], "1": […], "2": […], "3": […] } }`
   Use the English lesson's own worksheet types (`{point, types}`) when you keep a lesson, so it hands out the same
   pages; for a new lesson give the point (and types if you want specific ones). Every type you name must be published
   in Dutch per the dump.
2. `C:\Users\rkgen\lessoncraftstudio\docs\daily-teaching-system\year\YEAR-ADAPT.nl.math.md` — per grade: the units in
   order with their weeks and sessions; every English lesson dropped or moved, with the reason; every lesson added, with
   the kerndoelen line it answers; the kerndoelen line not covered and why; total sessions per grade.

Then run `node scripts/units/draft-defs.js --loc=nl --list=frontend/content/units/lists/nl-math.json` (report only, NO
`--write`) and fix every refusal it prints (a point with no Dutch page, a wrong id). Report its final output.

## Rules
- The programme is the authority for WHAT is taught WHEN; the English year is the starting structure. Where they disagree,
  the kerndoelen wins.
- Every title in Dutch, natural for a Dutch teacher; no anglicisms.
- Do not edit anything else in the repository. Do not run builds, gates, publishing or git.
- Final message: per grade the counts (units, lessons kept / moved / dropped / added, sessions), and anything you were
  unsure about.
