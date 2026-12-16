# Every language has its own curriculum, exhaustively — the plan (2026-12-14)

Operator, 2026-12-14: *"English has 158 units and 803 lessons. German has only 77 units and 443 lessons."* and then
*"I shouldn't need to remind you for every language. Analyze thoroughly and make sure that each language has the
corresponding curriculum exhaustively."*

**What went wrong.** "Complete" was measured by `coverage.js` against each language's OWN plan (no empty week, every check,
every sub day). A plan that stopped at Klasse 1 had "0 gaps". Nothing measured the plan against the country's curriculum or
against the English breadth.

**The bar, from now on (PLAN.md §0 rule 9c, measured by `scripts/daily/status.js`):** a language is complete only when
1. **Bands.** It teaches every band the site serves, as the country names it: the preschool band (P, ages 3-5), the year
   before school (K) and grades 1-3.
2. **Curricula registered.** Every official curriculum of those bands and of the site's subjects (mathematics, literacy,
   the world subjects — science, social studies, health — and the preschool framework) is in
   `frontend/content/curricula/<loc>[-<state>]/framework.json` with its crosswalk. Arts, music and PE are registered where
   useful but not owed.
3. **Every objective.** Every objective of grades P-3 of every owed framework is TAUGHT by a live lesson (a crosswalk row
   `teaches`), or ruled out with a written reason in `docs/daily-teaching-system/curriculum-rulings/<registry>.json`
   (≥ 40 characters: e.g. a 3-5 band objective taught in grades 4-5, "use digital tools to publish", swimming). A line
   that is only "near" (prepares/extends) is open. `scripts/daily/curriculum-breadth.js` → `CURRICULUM-BREADTH.md`.
4. **Breadth.** Per band and subject group (math, literacy, world, thinking, preschool themes) at least 80 % of the
   English year's lessons (the STATUS row "Breadth like English").
5. Then everything the per-language Parts already require (checks, placement, sub plans, readers 300, visible, 11.8).

## The country structure and what is registered (✔ registered · ✘ missing registry)

| lang | P (3-5) | K (year before school) | grades 1-3 (site) | world subjects 1-3 |
|---|---|---|---|---|
| en (US) | ✘ Head Start ELOF (+ ✘ Texas Prekindergarten Guidelines for en-tx) | ✔ CCSS/NGSS/C3/NHES K | ✔ CCSS math + ELA | ✔ NGSS, C3, NHES; ✔ TEKS layer |
| de | ✔ (2026-12-16) Gemeinsamer Rahmen der Länder (de), Bildungsgrundsätze NRW (de-nw), Sächsischer Bildungsplan (de-sn); Bayern not registered: BayBEP (11. Aufl. 2024) is published only as a FlippingBook whose imprint forbids digital copies, and the BayBL (LehrplanPLUS «Leitlinien») state no objectives for the child per area — Bavarian Kitas are measured by the national Gemeinsamer Rahmen | ✔ same plans (Vorschuljahr) | ✔ KMK Deutsch/Mathematik; ✔ LehrplanPLUS, NRW, Sachsen | ✔ HSU / Sachunterricht (by, nw, sn); ✘ GDSU Perspektivrahmen (national reference) |
| sv | ✘ Lpfö 18 (förskola) | ✔ Lgr22 förskoleklass | ✔ Lgr22 svenska, matematik | ✔ Lgr22 NO, SO, teknik, idrott (hälsa) |
| fr | ✔ maternelle (PS, MS: langage, mathématiques); ✘ explorer le monde | ✔ GS (same programme) | ✔ cycle 2 français, mathématiques | ✔ questionner le monde, histoire-géographie; ✘ EMC |
| no | ✘ Rammeplan for barnehagen | ✘ same (school starts at 6) | ✔ LK20 norsk, matematikk | ✔ naturfag, samfunnsfag, mat og helse; ✘ KRLE |
| nl | ✔ kerndoelen cover groep 1-2 (✘ SLO doelen jonge kind for finer lines) | ✔ groep 2 | ✔ kerndoelen nederlands, rekenen | ✔ oriëntatie op jezelf en de wereld |
| fi | ✘ varhaiskasvatussuunnitelman perusteet | ✘ esiopetuksen opetussuunnitelman perusteet | ✔ OPS 2014 äidinkieli, matematiikka | ✔ ympäristöoppi |
| da | ✘ den styrkede pædagogiske læreplan | ✔ børnehaveklassen | ✔ Fælles Mål dansk, matematik | ✔ natur/teknologi, historie, færdselslære, sundhed; ✘ kristendomskundskab |
| it | ✘ scuola dell'infanzia: campi di esperienza (Indicazioni 2012) | ✘ same (ultimo anno) | ✔ italiano, matematica | ✔ storia, geografia, scienze, tecnologia |
| es (MX) | check: NEM fase 2 (preescolar) nodes inside nem-* | same | ✔ NEM lenguajes, saberes y pensamiento científico | ✔ ética, naturaleza y sociedades; de lo humano y lo comunitario |
| pt (BR) | ✔ BNCC educação infantil | ✔ same | ✔ BNCC língua portuguesa, matemática | ✔ ciências, geografia, história |

## Measured 2026-12-14 (CURRICULUM-BREADTH.md; objectives P-3 of the owed frameworks)

| lang | units | lessons | objectives taught or ruled out | frameworks with NO units | breadth short of English |
|---|---:|---:|---|---|---|
| en | 158 | 803 | 731 of 1641 (TEKS layer mostly unmapped; national: math 87 %, ELA 61 %, NGSS, C3, NHES 51-66 %) | — | (reference) — but no P framework registered |
| de | 77 | 443 | 870 of 1494 | — (but no P/K framework registered) | K all, P all, thinking, world 1-3 103/174 |
| sv | 65 | 407 | 64 of 143 | NO, SO, teknik, idrott | K literacy/math, K world, world 1-3, P, thinking |
| fr | 46 | 280 | 122 of 678 | maternelle langage, français cycle 2, histoire-géographie, questionner le monde | literacy, world, P |
| no | 42 | 275 | 22 of 119 | norsk, naturfag, samfunnsfag, mat og helse | literacy, world, P |
| nl | 47 | 296 | 13 of 54 | nederlands, oriëntatie | literacy, world, P |
| fi, da, it, es, pt | 0 | 0 | 0 | all | all |

## The work per language (the recipe of PLAN §0.3, extended)

For each language, in the order en → de → sv → fr → no → nl → (long build) → fi → da → it → es → pt:
- **C1 Register** the missing frameworks of the table above (`scripts/curricula/build-<loc>.js` pattern: the official text,
  nodes with grade, a crosswalk written by a reviewer who teaches there). One agent + my check.
- **C2 Triage every open objective** (one curriculum teacher of that country per language, over the open list of
  CURRICULUM-BREADTH.md --loc): each line → (a) an existing teaching point + worksheet type in the language that teaches
  it (add it to a unit), (b) a new teaching point / NEEDS type, or (c) a ruling with its reason. Writes the rulings file
  and a lesson-add list. One agent.
- **C3 Adapt the missing bands and subjects** from the English year (ADAPT-BRIEF pattern; never designed from scratch):
  the K year, the P themes, thinking, the world subjects, literacy — then build (sibling types, NEEDS types), units,
  notes, review, checks, sub plans, looks, readers, visible (§0.3 steps 1-7).
- **C4 Re-measure:** `curriculum-breadth.js`, `status.js`: both new rows ✅.

**English is reopened first** (it is the reference and its P band has no registered framework; ~200 national objectives
open, many of them 3-5 band lines for grades 4-5 that are ruled out, the rest taught by added lessons). Then German
continues where G5 stands (G5a, the Vorschule mathematics + Denken adaptation, is already running).

**Cost (estimate):** C1 ≈ 20-40 units per missing framework; C2 ≈ 30-60 per language; C3 as §0.3 (≈ 500-650 per language
from math-only, ≈ 900-1,000 for German's missing bands). Spent sequentially, one language at a time, 1-2 agents at once.
