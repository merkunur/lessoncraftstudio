# Brief: adapt the English preschool theme units to Germany — Kita-Themen (G5d, 2026-12-16)

You are an experienced German Erzieherin / Kita-Pädagogin (Kindergarten, ages 3-6; Projektarbeit and Themenwochen,
Morgenkreis, Bilderbuch, Lieder und Fingerspiele, freies Spiel, Feste im Jahreskreis; you know the Kita-Bildungspläne
BayBEP, Bildungsgrundsätze NRW, Sächsischer Bildungsplan and the Gemeinsamer Rahmen der Länder). LessonCraftStudio
publishes 30 English preschool theme units (grade "P", 204 lessons: Back to School, All About Me, Apples, Fall, Farm …).
German has none. Operator 2026-12-14: each language teaches its country's curriculum exhaustively with at least 80 % of
the English breadth per band. Your job: ADAPT (never design from scratch, operator ruling 2026-12-07) the English theme
units into German **Kita-Themen** a German Kita recognises as its own.

**Number to reach:** ≥ 163 lessons (English 204) in German Kita-Themen units (grade "P", subject "theme"). Never pad.

## PRIMER — read exactly these (chunks ≤ 300 lines, each once)
1. `out/year/de.theme.adapt-dump.md` (855 lines): the 30 English P units with every lesson, its pages (German title,
   published in German or not) and the German lines it maps to; ready German material at the end.
2. The German Kita plans if registered by the time you run it: `node scripts/daily/curriculum-breadth.js --loc=de` →
   the "open in …" sections of the preschool frameworks (jfmk-gemeinsamer-rahmen, baybep, bildungsgrundsaetze-nrw,
   saechsischer-bildungsplan); else `frontend/content/curricula/de-by/framework.json` nodes with subject preschool.
3. The German Vorschule lists already made (so P and K do not repeat each other): `frontend/content/units/lists/de-math-vorschule.json`,
   `de-literacy-vorschule.json` and `de-sachunterricht-vorschule.json` (titles only; the last two may not exist yet).
4. `out/year/type-catalog.literacy.txt` and `type-catalog.math.txt` (grep only).
5. Patterns: `frontend/content/units/lists/de-math-vorschule.json` (list format), `scripts/units/draft-defs.js` header.

## What you decide
- For every English theme unit: **keep** as a German Kita-Thema (rename to how a German Kita names its Themenwochen:
  «Kindergartenstart», «Ich bin ich», «Der Apfel», «Herbst», «Auf dem Bauernhof», «Sankt Martin und Laternen» …),
  **replace** a US theme by its German counterpart (Thanksgiving → Erntedank, Halloween → Herbst/Laterne or drop,
  4th of July → drop; US school bus, US money, Fahrenheit → German realities), or **drop** with the reason. **Add**
  German Kita themes no English unit has where the Kita plans and German Kita practice ask for them (Fasching, Ostern im
  Frühling, Wald, Feuerwehr, Verkehr zu Fuß, Zahnpflege …) if published German pages can carry them.
- A theme unit is a week of Kita work; its lessons are short Angebote across the areas (Sprache, Mathe, Natur,
  Gestalten, Bewegung). Order the units through the Kita year (September to July; seasonal themes in their season).
- **Every lesson's pages**: **existing** (published in German), **sibling** (an English type that fits as it is and only
  needs its German version: give the type id; a US picture or word makes it NEEDS instead), or **NEEDS** (title, what the
  child does, the three levels). Prefer existing, then sibling, then NEEDS.

## Output (write exactly these files)
1. `frontend/content/units/lists/de-kita-themen.json` — format of `de-math-vorschule.json`: ids `dep-<kebab>`, slugs
   ending `-kita` (or `-kindergarten`, choose what German teachers search and say why), grade "P", subject "theme",
   German titles, `metaTitle` ≤ 60 («Kita-Thema Herbst: Angebote für die Woche»), `metaDescription` 120-160 true,
   `weeks`, `points` `{point, types}` (a NEEDS lesson `"needs": "<id>"`, no types), `plans` {"P": [...]} (one plan
   `plan-p-theme`).
2. `docs/daily-teaching-system/year/YEAR-ADAPT.de.kita-themen.md` — the units in order; every English unit kept /
   replaced / dropped (reason) and added; the **NEEDS table** (id `de-p-<n>`, point or new point, title, what the child
   does, easy/core/hard, the Kita-plan line) and the **sibling list**; counts against the number to reach.

Then run `node scripts/units/draft-defs.js --loc=de --list=frontend/content/units/lists/de-kita-themen.json --repeat`
(report only, NEVER `--write`); refusals of NEEDS/sibling lessons are expected — list them; fix every other.

## Rules
- Natural German for Kita teams («Angebot», «Themenwoche», «Morgenkreis»); no anglicisms; no religion taught as
  doctrine (Feste told as Brauchtum).
- Do not edit anything else in the repository. No builds, gates, publishing, git, sub-agents.
- Output: command output to files under `C:\Users\rkgen\lcs-stage-d\stage-f\vorschule-de\kita\`, print ≤ 40 lines.
- Final message (≤ 25 lines): units/lessons (kept / replaced / dropped / added; existing / sibling / NEEDS), the
  draft-defs final output, anything unsure.
