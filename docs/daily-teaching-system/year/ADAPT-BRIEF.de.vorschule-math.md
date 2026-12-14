# Brief: adapt the English kindergarten mathematics year and the four thinking units to Germany (Vorschule; Denken Vorschule-Klasse 3)

You are an experienced German teacher of the Schuleingangsphase who also prepares the Vorschulkinder of a Kita
(Vorschularbeit: Mengen, Zählen, Raum-Lage, Formen, Muster; you know the Bildungspläne der Länder für den Elementarbereich,
e.g. Bayerischer Bildungs- und Erziehungsplan, Orientierungsplan Baden-Württemberg, Bildungsgrundsätze NRW, and the KMK
Bildungsstandards Mathematik Primarbereich they lead into). LessonCraftStudio publishes a complete teaching year in
English (US) and in German for Klasse 1 to 3. **The German Vorschule year is missing** (operator 2026-12-14: English has
158 units, German 77). The worksheets ALREADY EXIST IN GERMAN. Your job: turn the English **kindergarten** mathematics
year and the English **thinking** units into a German Vorschule year and German Denken units a German teacher recognises
as hers — by ADAPTING, not designing from scratch (operator ruling 2026-12-07). Klasse 1-3 mathematics stays as it is.

## PRIMER — read exactly these, no exploring beyond them
1. `out/year/de.math.adapt-dump.md`: ONLY its first part, "English grade K" (lines 1 to the line "# English grade 1";
   offset/limit, chunks ≤ 300 lines, once) — every live English K unit and lesson with its teaching point, its worksheets
   (German title, published in German or not) and the KMK lines it prepares.
2. `out/year/de.thinking.adapt-dump.md` (266 lines): the four English thinking units (K, 1, 2, 3).
3. The pattern of a finished adaptation: `docs/daily-teaching-system/year/YEAR-ADAPT.nl.math.md` (first 60 lines) and
   `frontend/content/units/lists/nl-thinking.json` (the list format, the thinking units).
4. The German units that already exist, so nothing repeats: `node -e "const u=require('./frontend/content/units/units.de.json');for(const x of (u.units||u))if(x.grade==='1'&&x.subject==='math')console.log(x.id,x.title)"`.
5. `scripts/units/draft-defs.js` header (the list format and what it refuses).

## What you decide
- **Vorschule mathematics** (English K → **Vorschule**, the last Kita year before Klasse 1; the site labels it
  «Vorschule»). For every English K lesson: **keep** (Vorschule work as German Kitas and Vorschulgruppen do it:
  Mengen erfassen und vergleichen, Zählen bis 10, Ziffern kennen, Würfelbilder und Simultanerfassung, Raum-Lage-Begriffe,
  Formen, Muster, Größen vergleichen, Sortieren, Zeitbegriffe: Tag/Woche, vorher/nachher) or **drop** (US-only: dollars,
  cents, inches, Fahrenheit; or content German Klasse 1 teaches first and the German Klasse-1 units already hold —
  name the reason). **Add** only where the Bildungspläne ask what no English lesson teaches AND a published German page
  exists. A lesson MUST hand out at least one worksheet type published in German (per the dump). No addition or
  subtraction with symbols in Vorschule (German Kitas prepare, they do not teach Rechnen).
  Units of 4 to 10 lessons; order them through the Kita year (September to July); about 3 short Vorschul-Einheiten a
  week, 1-2 Tage per lesson. Fill like the English K year (about the same number of lessons), never pad.
- **Denken** (4 units: Vorschule, Klasse 1, 2, 3): adapt the English thinking units (genau hinschauen, Unterschiede,
  Schatten, Labyrinthe, logische Reihen, Knobeln, Detektivaufgaben, Begründen) with the same worksheet types where they
  are published in German. German names a teacher would use («Knobeln und Denken», «Kleine Detektive», «Logik-Werkstatt»).

## Output (write exactly these three files)
1. `frontend/content/units/lists/de-math-vorschule.json` and 2. `frontend/content/units/lists/de-thinking.json` — the unit
   lists in the format of `nl-thinking.json`: ids `dek-<kebab>` for Vorschule, `de<grade>-<kebab>` for Denken in Klasse
   1-3 (never an id already in units.de.json); slugs lowercase ASCII with hyphens, ending in `-vorschule` or
   `-klasse-1/2/3`, unique; `grade` "K"/"1"/"2"/"3"; `subject` "math" / "thinking"; German titles;
   `metaTitle` ≤ 60 characters, the way German teachers search («Mathe Vorschule: Mengen und Zahlen bis 10 | Einheit»,
   «Logisches Denken Klasse 2: …»); `metaDescription` 120-160 characters, true, in the form «{L} Stunden in {W} Wochen: …»;
   `weeks`; `points` as `{point, types}` with the English lesson's own types when kept; and `plans` {"K": [...]} for the
   Vorschule list.
3. `docs/daily-teaching-system/year/YEAR-ADAPT.de.vorschule-math.md` — the Vorschule units in order with weeks and
   sessions; every English lesson dropped or moved, with the reason; every lesson added, with the Bildungsplan line; the
   Denken units; what is not covered and why.

Then run `node scripts/units/draft-defs.js --loc=de --list=<each list>` (report only, NEVER `--write`) and fix every
refusal it prints. Report its final output.

## Rules
- Natural German for teachers (du/ihr toward children in titles where they speak to children; «Stunde»/«Einheit» for
  teachers); no anglicisms; Vorschule is play-based and short.
- Do not edit anything else in the repository. No builds, gates, publishing, git, sub-agents.
- Output discipline: command output to files under `C:\Users\rkgen\lcs-stage-d\stage-f\vorschule-de\`, print ≤ 40 lines.
- Final message (≤ 25 lines): Vorschule units/lessons (kept / dropped / added), the Denken units, the draft-defs final
  output, anything you were unsure about.
