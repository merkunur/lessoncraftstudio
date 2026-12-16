# YEAR-ADAPT: Kita-Themen (grade P, ages 3-6)

Written for G5d from `out/year/de.theme.adapt-dump.md` (brief: `ADAPT-BRIEF.de.kita-themen.md`, 2026-12-16), against the Kita plans de/jfmk-gemeinsamer-rahmen, de-nw/bildungsgrundsaetze-nrw and de-sn/saechsischer-bildungsplan (Bavaria has none registered). List: `frontend/content/units/lists/de-kita-themen.json` (36 units, one plan `plan-p-theme` = `plans.P`). Nothing here repeats a lesson of `de-math-vorschule.json`, `de-literacy-vorschule.json` or `de-sachunterricht-vorschule.json`: where a Kita lesson uses a type those lists use, it takes the **leicht** pages (marked in the list as `hint`).

Kinds of pages: **existing** = published in German (the list names the German picture theme in `hint`; the theme assembler later names the exact pages); **(one sheet)** = one published type and no screen copy, so `draft-defs` reports a unit gap (a theme lesson hands out 1 to 3 named pages, `assemble.js` themeLesson, so the lesson stands); **sibling** = an English type that only needs its German version; **NEEDS de-p-n** = described in the NEEDS table. Extra keys in the list (`strand`, `hint`, `sibling`, `month`, a NEEDS entry's `title`/`line`) are drafting notes; `draft-defs` ignores them.

**Slug:** `<thema>-kita` (e.g. `herbst-kita`, `sankt-martin-kita`, `ankommen-in-der-kita`). «Kita» is the word Kita teams use for their house and their searches («Kita Thema Herbst», «Themenwoche Kita», «Angebote Kita Herbst»), it is the word of all three Kita plans, and it keeps the Kita pages apart from the `-vorschule` units of the same subjects; «Kindergarten» stays in the page text.

## Counts

| | number to reach | this adaptation |
|---|---|---|
| Lessons (Angebote) in Kita-Themen, grade P | ≥ 163 (English 204) | **197** in 36 units, 37 weeks |
| existing | | 164 (of which 16 one-sheet lessons) |
| sibling | | 18 lessons on 17 types |
| NEEDS | | 15 |
| English units | 30 | kept 27, replaced 3 (Thanksgiving → Erntedank, Friendship and Valentine's → Freundschaft, Camping → Waldwoche), dropped 0 |
| German units added | | 6: Sankt Martin, Advent und Weihnachten, Fasching, Die Feuerwehr, Ostern im Frühling, Sicher zu Fuß |

**Buchstabe der Woche (K-317) is dropped from every unit** (20 English lessons «X Is for …»): tracing and writing a row of letters is Vorschule and school work; the Kita plans ask for basal language before the Schriftspracherwerb (GR.3.2.1.3): listening, rhymes, syllables, picture books. The Kita units give that through Bildkarten (Wortschatz), a Bilderbuch in nearly every week (K-629 + K-631 «Lesen und darüber sprechen»: each German booklet is used once), Reime (K-352 leicht) and Silben klatschen (K-541).

Seasons through the Kita year: Sep Ankommen → Ich bin ich → Gefühle → Familie; Okt Apfel → Erntedank → Herbst → Bauernhof; Nov Sankt Martin → Haustiere → Baustelle; Dez Bäcker → Advent; Jan Winter (2 Wochen) → Spielzeug → Kleidung; Feb Weltall → Fasching → Freundschaft → Gesund essen; Mär Gesund bleiben → Wetter → Post → Berufe → Feuerwehr; Apr Ostern → Frühling → Garten; Mai Krabbeltiere → Teich → Fahrzeuge → Sicher zu Fuß; Jun Zoo → Meer → Sommer → Waldwoche. The assembler's school months end with June, so the summer themes a Kita runs into July carry «June».

## The units in order

### 1. Ankommen in der Kita: Unsere Gruppe — `dep-ankommen` (8 Angebote, 1 Woche, Sep)

From `p-theme-school`: **kept**. kept: Bildkarten, Klassenregeln (K-712), Abstimmung (K-726), Ordnungszahlen (leicht), Schwungübungen, Aufräumen (sibling), Freispiel-Plan (sibling). Dropped: story-questions K-652, clap-the-words K-835, voice K-874 (all three in the Vorschule list); our-two-flags K-891 (US flags). Added: Bilderbuch «Auf dem Spielplatz».

- Sprache: `K:word-picture-match` — existing K-324 K-347 — Bildkarten klassenzimmer; K-347 klassenzimmer
- Natur/Sachwissen: `K:class-rules` — existing K-712 (one sheet)
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Auf dem Spielplatz» (lesehefte-k629/k631)
- Natur/Sachwissen: `K:class-vote` — existing K-726 (one sheet)
- Mathe: `K:ordinal-position` — existing K-320 — leicht (die Vorschule nutzt den Typ); ordnungszahlen-leicht-klassenzimmer
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-418 K-236 — leicht (die Vorschule nutzt den Typ)
- Natur/Sachwissen: `K:put-materials-back` — **sibling** K-871
- Natur/Sachwissen: `K:plan-do-review` — **sibling** K-769

### 2. Ich bin ich — `dep-ich-bin-ich` (7 Angebote, 1 Woche, Sep)

From `p-theme-all-about-me`: **kept**. kept: Lieblingsdinge → «Ich kann das schon» K-345, fünf Sinne, Formen-Schwungübungen, «Was könnte das sein?» (sibling); «Mein Name» → Namen klatschen (sibling K-541) instead of writing the name. Dropped: name-letter count K-346 and name writing K-882 (Vorschule work), i-can K-705, whole-body listening K-774, space bubble K-710, like-me K-887 (all in the Vorschule lists). Added: Bilderbuch «Mein Körper», Körperteile K-354/K-361.

- Sprache: `K:all-about-me-personal` — existing K-345 (one sheet)
- Sprache: `K:count-syllables` — **sibling** K-541 — Namen klatschen
- Natur/Sachwissen: `K:five-senses` — existing K-355 (one sheet) — leicht (die Vorschule nutzt den Typ)
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Mein Körper» (lesehefte-k629/k631)
- Natur/Sachwissen: `K:human-body` — existing K-354 K-361 — K-354 leicht (die Vorschule nutzt den Typ)
- Gestalten/Feinmotorik: `K:turn-a-shape-into-a-picture` — **sibling** K-770
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-386 K-421 — leicht (die Vorschule nutzt den Typ)

### 3. Gefühle — `dep-gefuehle` (5 Angebote, 1 Woche, Sep)

From `p-theme-feelings`: **kept**. kept: Bildkarten Gefühle, «Wie fühlst du dich?» K-331/K-333, zwei Gefühle (sibling K-872), Schwungübungen. Ordinal faces → «Gleich viele?» K-445 (one ordinal lesson per term is enough at 3-6). Dropped: talking-circle rules K-761, calm-down K-708 (Vorschule).

- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten emotionen
- Natur/Sachwissen: `K:feelings` — existing K-331 K-333
- Mathe: `K:conservation` — existing K-445 — leicht (die Vorschule nutzt den Typ); bilder-zaehlen-leicht-emotionen
- Natur/Sachwissen: `K:feelings-and-what-helps` — **sibling** K-872
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-385 K-236 — leicht (die Vorschule nutzt den Typ)

### 4. Meine Familie und mein Zuhause — `dep-familie` (6 Angebote, 1 Woche, Sep)

From `p-theme-family`: **kept**. kept: Bildkarten Zuhause, Familie malen und zählen K-343, Familien sind verschieden K-714 (leicht), Mein Tag (sibling K-886), Schwungübungen. Dropped: W-Buchstabe (Buchstabe der Woche, see below), needs-and-wants K-814 (Vorschule). Added: Bilderbuch «Mein Geburtstag».

- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten zuhause / rund ums Haus
- Mathe: `K:count-how-many` — existing K-343
- Natur/Sachwissen: `K:many-kinds-of-families` — existing K-714 (one sheet) — leicht (die Vorschule nutzt den Typ)
- Natur/Sachwissen: `K:my-day` — **sibling** K-886
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-428 K-236 — leicht (die Vorschule nutzt den Typ)
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Mein Geburtstag» (lesehefte-k629/k631)

### 5. Der Apfel — `dep-apfel` (6 Angebote, 1 Woche, Okt)

From `p-theme-apples-fruits`: **kept**. kept: Bildergeschichte, Obst oder Gemüse K-202. P-Buchstabe → Bildkarten Früchte; «Nur die Großen» K-040 (Vorschule, core only) → «Was wiegt mehr?» K-038 leicht (Früchte); fruit tracing → Labyrinth «Der Igel und der Apfelbaum» K-405. Added: Bilderbuch «Ich esse Obst».

- Sprache: `K:story-sequencing` — existing K-381 K-379 — leicht (die Vorschule nutzt den Typ)
- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten fruchte
- Mathe: `K:heavy-light` — existing K-038 — leicht (die Vorschule nutzt den Typ); messen-leicht-fruchte
- Natur/Sachwissen: `K:fruit-vegetable` — existing K-202
- Gestalten/Feinmotorik: `K:mazes` — existing K-405 — Der Igel und der Apfelbaum
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Ich esse Obst» (lesehefte-k629/k631)

### 6. Erntedank: Obst, Gemüse und Danke sagen — `dep-erntedank` (5 Angebote, 1 Woche, Okt)

From `p-theme-thanksgiving`: **replaced**. Thanksgiving → Erntedank (first Sunday in October, Brauchtum). Kept: Zählen und Zahlen nachspuren K-467, the class thank-you (sibling K-880 with Erntedank pictures). Word cards on vegetables, never the «erntedankfest» picture theme (it is the US Thanksgiving set: turkey, native_american, cranberry, pie). Dropped: A-Buchstabe, family traditions K-715 (Vorschule), turkey pencil paths. Added: Bilderbuch «Gemüse», NEEDS de-p-1 Erntedank-Tisch.

- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten gemuse (nicht die Seiten «erntedankfest»: Truthahn, Pilgerbilder)
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Gemüse» (lesehefte-k629/k631)
- Mathe: `K:numeral-formation` — existing K-467 — zahlen-schreiben-lernen-leicht-gemuse
- Sprache: `K:class-thank-you-note` — **sibling** K-880 — deutsche Fassung mit Erntedank-Bildern, ohne Thanksgiving
- Mathe: `P:harvest-table-count` — **NEEDS de-p-1** Unser Erntedank-Tisch: Was liegt im Korb?

### 7. Herbst: Blätter, Igel und Waldtiere — `dep-herbst` (5 Angebote, 1 Woche, Okt)

From `p-theme-fall-forest`: **kept**. kept: Bildkarten Waldtiere, «Was wiegt mehr?» (Waldtiere), Baum in vier Jahreszeiten K-322/K-341, Zacken-Schwungübungen. Dropped: S-Buchstabe, patterns K-046 (Vorschule, core only). Added: Bilderbuch «Im Herbst».

- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten waldtiere
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Im Herbst» (lesehefte-k629/k631)
- Mathe: `K:heavy-light` — existing K-038 — leicht (die Vorschule nutzt den Typ); messen-leicht-waldtiere
- Natur/Sachwissen: `K:seasons` — existing K-322 K-341
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-423 K-245 — leicht (die Vorschule nutzt den Typ)

### 8. Auf dem Bauernhof — `dep-bauernhof` (6 Angebote, 1 Woche, Okt)

From `p-theme-farm`: **kept**. kept: Bildkarten, Punkt zu Punkt (leicht), Hof- und Wildtiere K-209/K-204, Labyrinth «Tierkinder finden ihre Mütter» K-408. Dropped: F-Buchstabe, same-or-different words K-876, hen facts K-645 (Vorschule). Added: Bilderbuch «Auf dem Bauernhof», Mengen vergleichen K-641 (leicht).

- Sprache: `K:word-picture-match` — existing K-324 K-347 — Bildkarten bauernhoftiere; K-347 leicht-bauernhoftiere-sw
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Auf dem Bauernhof» (lesehefte-k629/k631)
- Mathe: `K:dot-to-dot-sequence` — existing K-294 — leicht (die Vorschule nutzt den Typ)
- Gestalten/Feinmotorik: `K:mazes` — existing K-408 — Tierkinder finden ihre Mütter
- Natur/Sachwissen: `K:animal-groups-homes` — existing K-209 K-204 — leicht (die Vorschule nutzt den Typ)
- Mathe: `K:compare-groups` — existing K-641 — leicht (die Vorschule nutzt den Typ); mengen-vergleichen-leicht-bauernhoftiere-sw

### 9. Sankt Martin und Laternen — `dep-sankt-martin` (5 Angebote, 1 Woche, Nov)

From no English unit: **added**. German Kita festival (11 November, Laternenumzug), told as Brauchtum and the legend of sharing: Leseheft «Meine Laterne» (K-631), Laternenlied-Reime K-352 (leicht), Bögen-Schwungübungen, NEEDS de-p-2 and de-p-3.

- Sprache: `K:read-picture-book` — existing K-631 (one sheet) — lesehefte-k631-meinelaterne (Meine Laterne)
- Sprache: `P:saint-martin-story` — **NEEDS de-p-2** Sankt Martin teilt seinen Mantel: Bilder ordnen
- Mathe: `P:lantern-patterns` — **NEEDS de-p-3** Laternen-Muster: Wie geht es weiter?
- Sprache: `K:rhyme` — existing K-352 — leicht (die Vorschule nutzt den Typ); Laternenlied «Sonne, Mond und Sterne»
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-245 K-246 — leicht (die Vorschule nutzt den Typ)

### 10. Haustiere — `dep-haustiere` (6 Angebote, 1 Woche, Nov)

From `p-theme-pets`: **kept**. kept: Bildkarten, Punkt zu Punkt (leicht), Haus- und Wildtiere, Labyrinth, «Einer oder viele?» (sibling K-875, German plurals). Dropped: asking-or-telling K-656 (punctuation is school work). Added: Bilderbuch «Haustiere».

- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten haustiere
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Haustiere» (lesehefte-k629/k631)
- Mathe: `K:dot-to-dot-sequence` — existing K-294 — leicht (die Vorschule nutzt den Typ)
- Natur/Sachwissen: `K:animal-groups-homes` — existing K-204 K-209 — leicht (die Vorschule nutzt den Typ)
- Gestalten/Feinmotorik: `K:mazes` — existing K-406
- Sprache: `K:say-it-right` — **sibling** K-875 — deutsche Mehrzahl: ein Hund, zwei Hunde

### 11. Baustelle und Werkzeuge — `dep-baustelle` (6 Angebote, 1 Woche, Nov)

From `p-theme-construction`: **kept**. kept: Bildkarten Werkzeuge, Formen benennen K-368 (leicht), Formen im Punktefeld K-372, «Ich probiere es nochmal» (sibling K-870), Schwungübungen. Dropped: V-Buchstabe, same number K-445 (used in Gefühle and Winter), solids K-644 and who-builds K-718 (Vorschule). Added: Bilderbuch «Auf der Baustelle».

- Sprache: `K:word-picture-match` — existing K-324 K-347 — Bildkarten werkzeuge; K-347 leicht-werkzeuge
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Auf der Baustelle» (lesehefte-k629/k631)
- Mathe: `K:shape-naming` — existing K-368 — leicht (die Vorschule nutzt den Typ)
- Mathe: `K:draw-shapes` — existing K-372 (one sheet) — leicht
- Natur/Sachwissen: `K:keep-trying` — **sibling** K-870
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-386 K-422 — leicht (die Vorschule nutzt den Typ)

### 12. Beim Bäcker: Brot, Brezeln und Plätzchen — `dep-baecker` (7 Angebote, 1 Woche, Dez)

From `p-theme-cooking-baking`: **kept**. kept: Bildkarten Bäckerei, Ordnungszahlen (K-336 instead of K-320), heiß und kalt, «Was fehlt?» (sibling K-768), Kringel-Schwungübungen. Dropped: pretend bakery K-888 (Vorschule). Added: Bilderbuch «Beim Bäcker», NEEDS de-p-4 Plätzchen backen.

- Sprache: `K:word-picture-match` — existing K-324 K-347 — Bildkarten backerei; K-347 backerei
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Beim Bäcker» (lesehefte-k629/k631)
- Mathe: `K:ordinal-position` — existing K-336 — leicht; ordnungszahlen-leicht-kuchenwerkzeuge
- Natur/Sachwissen: `K:weather-temperature` — existing K-211 K-365 — K-211 leicht (die Vorschule nutzt den Typ)
- Sprache: `K:what-is-missing` — **sibling** K-768
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-424 K-246 — leicht (die Vorschule nutzt den Typ)
- Natur/Sachwissen: `P:baking-steps` — **NEEDS de-p-4** Wir backen Plätzchen: Was kommt zuerst?

### 13. Advent und Weihnachten — `dep-advent` (6 Angebote, 1 Woche, Dez)

From no English unit: **added**. Advent and Christmas told as Brauchtum (Adventskranz, Nikolaus, Plätzchen), no doctrine: Bildkarten Weihnachten, Bilderbuch «Im Advent», Weihnachts-Nachspuren K-429, «Gleich und anders» K-039, NEEDS de-p-5 and de-p-6.

- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten weihnachten
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Im Advent» (lesehefte-k629/k631)
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-429 K-421 — leicht (die Vorschule nutzt den Typ)
- Mathe: `K:same-different-visual` — existing K-039 K-044 — visuelle-wahrnehmung-leicht-weihnachten
- Mathe: `P:advent-wreath-count` — **NEEDS de-p-5** Der Adventskranz: Wie viele Kerzen brennen?
- Mathe: `P:boot-pairs` — **NEEDS de-p-6** Nikolaus: Welche Stiefel gehören zusammen?

### 14. Winter — `dep-winter` (6 Angebote, 2 Wochen, Jan)

From `p-theme-winter`: **kept**. kept: Bildkarten, Formen-Nachspuren. Count and trace → «Gleich viele?» K-445 (no winter page of K-467). Dropped: G-Buchstabe, count to 30 K-884 (beyond the Kita range), hot and cold places K-724, snow-day predictions K-839 (Vorschule). Added: Bilderbuch «Im Winter», Umrisse K-069/K-057, NEEDS de-p-7 Spuren im Schnee.

- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten winter
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Im Winter» (lesehefte-k629/k631)
- Mathe: `K:conservation` — existing K-445 — leicht (die Vorschule nutzt den Typ); bilder-zaehlen-leicht-winter
- Mathe: `K:shadow-closure` — existing K-069 K-057 — visuelle-wahrnehmung-leicht-winter
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-430 K-421 — leicht (die Vorschule nutzt den Typ)
- Natur/Sachwissen: `P:snow-tracks` — **NEEDS de-p-7** Spuren im Schnee: Wer war das?

### 15. Spielzeug — `dep-spielzeug` (7 Angebote, 1 Woche, Jan)

From `p-theme-toys`: **kept**. Cut-sort K-240 (Vorschule) → Bildkarten Spielzeug; inside/outside, on/under K-067/K-064 (Vorschule, core only) → «Wo ist der Teddy?» (sibling K-547); long and short K-037 (Vorschule) → Schatten K-057/K-069. Kept: Schwungübungen. Dropped: E-Buchstabe, push-or-pull K-694 (Vorschule). Added: Bilderbuch «Mein Spielzeug», Zählen K-006, Labyrinth K-407.

- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten spielzeug
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Mein Spielzeug» (lesehefte-k629/k631)
- Mathe: `K:shadow-closure` — existing K-057 K-069 — bilder-zuordnen-spielzeug
- Mathe: `K:position-words` — **sibling** K-547 — auf, unter, neben, in: Wo ist der Teddy?
- Mathe: `K:count-how-many` — existing K-006 — bilder-zaehlen-spielzeug
- Gestalten/Feinmotorik: `K:mazes` — existing K-407 — Das Boot zum Teddy
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-236 K-387 — leicht (die Vorschule nutzt den Typ)

### 16. Kleidung: Was ziehe ich an? — `dep-kleidung` (5 Angebote, 1 Woche, Jan)

From `p-theme-clothes`: **kept**. kept: Bildkarten, Paare bilden K-641 (leicht), Sommer- und Winterkleidung K-207/K-322, Zacken-Schwungübungen. Dropped: listen-and-colour K-775 (Vorschule), J-Buchstabe. Added: NEEDS de-p-8 Anziehen.

- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten kleidung
- Mathe: `K:compare-groups` — existing K-641 — leicht (die Vorschule nutzt den Typ); mengen-vergleichen-leicht-kleidung
- Natur/Sachwissen: `K:seasons` — existing K-207 K-322 — leicht (die Vorschule nutzt den Typ)
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-244 K-236 — leicht (die Vorschule nutzt den Typ)
- Natur/Sachwissen: `P:dressing-order` — **NEEDS de-p-8** Anziehen: Was ziehe ich zuerst an?

### 17. Im Weltall: Sonne, Mond und Sterne — `dep-weltall` (5 Angebote, 1 Woche, Feb)

From `p-theme-space`: **kept**. Word tracing K-284 (writing) → Bildkarten Weltraum. Kept: Countdown K-308/K-023, Tag und Nacht K-208 (leicht), Raketen-Nachspuren. Dropped: R-Buchstabe, label-first-sounds K-883 (writing), tablet time K-889 (Vorschule). Added: Bilderbuch «Im Weltall».

- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten weltraum
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Im Weltall» (lesehefte-k629/k631)
- Mathe: `K:before-after-back` — existing K-308 K-023 — K-308 leicht (die Vorschule nutzt den Typ)
- Natur/Sachwissen: `K:day-night` — existing K-208 (one sheet) — leicht (die Vorschule nutzt den Typ)
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-430 K-424 — leicht (die Vorschule nutzt den Typ)

### 18. Fasching — `dep-fasching` (5 Angebote, 1 Woche, Feb)

From no English unit: **added**. German Kita festival (Fasching / Karneval / Fastnacht, February): Bilderbuch «Fasching», Luftschlangen-Schwungübungen, Instrumente erkennen K-069 (Musik), NEEDS de-p-9 and de-p-10.

- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Fasching» (lesehefte-k629/k631)
- Sprache: `P:carnival-word-cards` — **NEEDS de-p-10** Bildkarten Fasching: Kostüme, Konfetti, Luftschlangen
- Mathe: `P:carnival-mask-mirror` — **NEEDS de-p-9** Die Faschingsmaske: Male die andere Hälfte
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-245 K-424 — leicht (die Vorschule nutzt den Typ); Luftschlangen
- Mathe: `K:shadow-closure` — existing K-069 K-057 — visuelle-wahrnehmung-musik

### 19. Freundschaft — `dep-freundschaft` (4 Angebote, 1 Woche, Feb)

From `p-theme-friendship-valentines`: **replaced**. Valentinstag is no Kita festival in Germany: the unit becomes Freundschaft. Valentine word cards → Bildkarten Aktivitäten. Kept: Abwechseln und teilen K-713 (leicht), «Zwei Kinder, ein Spielzeug» (sibling K-873), Schwungübungen. Dropped: places in line (enough ordinal lessons), hello K-848, kind words K-709 (Vorschule).

- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten aktivitaten
- Natur/Sachwissen: `K:take-turns-share` — existing K-713 (one sheet) — leicht (die Vorschule nutzt den Typ)
- Natur/Sachwissen: `K:solve-a-toy-problem` — **sibling** K-873
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-387 K-422 — leicht (die Vorschule nutzt den Typ)

### 20. Gesund essen: Frühstück, Obst und Gemüse — `dep-gesund-essen` (6 Angebote, 1 Woche, Feb)

From `p-theme-healthy-food`: **kept**. kept: Bildkarten Frühstück, Zählen und nachspuren K-467, jeden Tag oder manchmal K-203, Obstkorb-Diagramm (sibling K-823), Schwungübungen. Dropped: B-Buchstabe. Added: Bilderbuch «Was ist gesund?».

- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten fruhstuck
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Was ist gesund?» (lesehefte-k629/k631)
- Mathe: `K:numeral-formation` — existing K-467
- Natur/Sachwissen: `K:healthy-food` — existing K-203 (one sheet)
- Mathe: `K:make-a-picture-graph` — **sibling** K-823 — Unser Obstkorb
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-236 K-426 — leicht (die Vorschule nutzt den Typ)

### 21. Gesund bleiben: Hände waschen, Zähne putzen — `dep-gesund-bleiben` (6 Angebote, 1 Woche, Mär)

From `p-theme-doctors-healthy-habits`: **kept**. kept: Bildkarten Krankenhaus, Pflegesachen K-380 (leicht; K-382 stays with the Vorschule), Schwungübungen. Dropped: N-Buchstabe, doctor tools in a row (ordinal). Added: Bilderbuch «Zähneputzen» (Zahnpflege, GR.3.2.0.4), Umrisse K-069/K-057, Schlafen und Spielen K-706.

- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten krankenhaus
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Zähneputzen» (lesehefte-k629/k631)
- Natur/Sachwissen: `K:hygiene-habits` — existing K-380 (one sheet) — leicht (die Vorschule nutzt den Typ)
- Mathe: `K:shadow-closure` — existing K-069 K-057 — visuelle-wahrnehmung-leicht-krankenhaus
- Natur/Sachwissen: `K:sleep-play` — existing K-706 (one sheet)
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-245 K-425 — leicht (die Vorschule nutzt den Typ)

### 22. Das Wetter — `dep-wetter` (5 Angebote, 1 Woche, Mär)

From `p-theme-weather`: **kept**. kept: Bildkarten, Nachspuren. Dropped: say-more K-657, raincoat syllables K-836, ready-for-weather K-690 (Vorschule), weather-line ordinal. Added: Bilderbuch «Das Wetter», Wetterkalender K-364/K-356, Windbeobachtung K-688.

- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten wetter
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Das Wetter» (lesehefte-k629/k631)
- Natur/Sachwissen: `K:weather-temperature` — existing K-364 K-356
- Natur/Sachwissen: `K:wind-watch` — existing K-688 (one sheet)
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-424 K-418 — leicht (die Vorschule nutzt den Typ)

### 23. Briefe und Post — `dep-post` (4 Angebote, 1 Woche, Mär)

From `p-theme-post-office`: **kept**. kept: Bildkarten Post, «Ich male und schreibe einen Brief» (sibling K-879), Ordnungszahlen (leicht), Briefträger-Labyrinth K-405. Dropped: left-to-right K-667, is-it-a-word K-669, who-brings-the-mail K-718 (Vorschule).

- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten postamt
- Sprache: `K:write-for-a-reason` — **sibling** K-879 — malen und kritzeln erlaubt
- Mathe: `K:ordinal-position` — existing K-320 — leicht (die Vorschule nutzt den Typ); ordnungszahlen-leicht-postamt
- Gestalten/Feinmotorik: `K:mazes` — existing K-405 — Briefträger-Labyrinth

### 24. Berufe: Menschen, die uns helfen — `dep-berufe` (5 Angebote, 1 Woche, Mär)

From `p-theme-community-helpers`: **kept**. kept: Bildkarten Berufe, Berufe und Werkzeuge K-213, Punkt zu Punkt (leicht). The firefighter maze moved to «Die Feuerwehr». Dropped: H-Buchstabe, safe places K-804 (Vorschule). Added: Bilderbuch «Berufe», Schatten K-057/K-069.

- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten berufe
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Berufe» (lesehefte-k629/k631)
- Natur/Sachwissen: `K:community-helpers` — existing K-213 (one sheet)
- Mathe: `K:dot-to-dot-sequence` — existing K-294 — leicht (die Vorschule nutzt den Typ)
- Mathe: `K:shadow-closure` — existing K-057 K-069 — bilder-zuordnen-berufe

### 25. Die Feuerwehr — `dep-feuerwehr` (4 Angebote, 1 Woche, Mär)

From no English unit: **added**. A top Kita theme (Feuerwehrbesuch, Brandschutzerziehung): Bilderbuch «Die Feuerwehr», Feuerwehr-Labyrinth K-405, Fahrzeuge nachspuren K-432/K-422, NEEDS de-p-11. The Notruf 112 lesson stays in the Vorschule list.

- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Die Feuerwehr» (lesehefte-k629/k631)
- Natur/Sachwissen: `P:fire-brigade-kit` — **NEEDS de-p-11** Was braucht die Feuerwehr?
- Gestalten/Feinmotorik: `K:mazes` — existing K-405 — Feuerwehrmann und Feuerwehrauto
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-432 K-422 — leicht (die Vorschule nutzt den Typ)

### 26. Ostern im Frühling — `dep-ostern` (5 Angebote, 1 Woche, Apr)

From no English unit: **added**. Ostern as spring Brauchtum (Osterhase, Ostereier; no doctrine; the library's «cross»/«lily» pictures are not used): Bildkarten Ostern, Bilderbuch «Ostern», «Gleich und anders» K-039/K-044, NEEDS de-p-12, Schwungübungen.

- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten ostern
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Ostern» (lesehefte-k629/k631)
- Mathe: `K:same-different-visual` — existing K-039 K-044 — visuelle-wahrnehmung-ostern-sw-2
- Mathe: `P:easter-egg-patterns` — **NEEDS de-p-12** Ostereier mit Mustern: Male weiter
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-236 K-245 — leicht (die Vorschule nutzt den Typ)

### 27. Frühling: Tierkinder und Vögel — `dep-fruehling` (5 Angebote, 1 Woche, Apr)

From `p-theme-spring-babies-birds`: **kept**. kept: Bildkarten Frühling/Vögel, Punkt zu Punkt (leicht), Tierkinder K-205, Labyrinth K-406. Dropped: D-Buchstabe, share-and-celebrate K-881 (the spring feast is the Ostern unit). Added: Bilderbuch «Der Frühling kommt».

- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten fruhling / vogel
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Der Frühling kommt» (lesehefte-k629/k631)
- Mathe: `K:dot-to-dot-sequence` — existing K-294 — leicht (die Vorschule nutzt den Typ)
- Natur/Sachwissen: `K:animal-babies` — existing K-205 (one sheet)
- Gestalten/Feinmotorik: `K:mazes` — existing K-406

### 28. Pflanzen und Garten — `dep-garten` (6 Angebote, 1 Woche, Apr)

From `p-theme-plants-gardens`: **kept**. kept: Bildkarten Blumen, Ordnungszahlen (leicht), was Pflanzen brauchen K-376 + Kresse-Versuch G1-760, Mülltrennung K-357/K-366, Nachspuren. Dropped: T-Buchstabe, two-words-make-one K-877, bean journal K-771 (Vorschule). Added: Bilderbuch «Auf der Wiese».

- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten blumen
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Auf der Wiese» (lesehefte-k629/k631)
- Mathe: `K:ordinal-position` — existing K-320 — leicht (die Vorschule nutzt den Typ); ordnungszahlen-leicht-blumen
- Natur/Sachwissen: `K:plant-needs` — existing K-376 G1-760 — G1-760 Kresse-Versuch
- Natur/Sachwissen: `K:recycling` — existing K-357 K-366 — K-357 leicht
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-425 K-236 — leicht (die Vorschule nutzt den Typ)

### 29. Krabbeltiere: Käfer, Raupen und Bienen — `dep-krabbeltiere` (5 Angebote, 1 Woche, Mai)

From `p-theme-bugs`: **kept**. kept: Bildkarten Insekten, Zählen und nachspuren K-467, Labyrinth K-413. Dropped: blend K-681, subitize K-018, bug homes K-383, scientist tools K-896 (all Vorschule), L-Buchstabe, number bonds K-454 (school maths). Added: Bilderbuch «Bienen», NEEDS de-p-13 Raupe.

- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten insekten-und-kafer
- Mathe: `K:numeral-formation` — existing K-467 — zahlen-schreiben-lernen-insekten-und-kafer
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Bienen» (lesehefte-k629/k631)
- Natur/Sachwissen: `P:caterpillar-to-butterfly` — **NEEDS de-p-13** Von der Raupe zum Schmetterling
- Gestalten/Feinmotorik: `K:mazes` — existing K-413

### 30. Am Teich: Frösche und Enten — `dep-teich` (5 Angebote, 1 Woche, Mai)

From `p-theme-pond`: **kept**. kept: Bildkarten (Reptilien und Amphibien), Reime K-352 (leicht), Enten nachspuren und zählen K-427/K-425. Dropped: one more K-443, take away K-451, frog home K-692 (Vorschule). Added: Bilderbuch «Am Teich», Frosch-Reihe K-336.

- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten reptilien-und-amphibien
- Sprache: `K:rhyme` — existing K-352 — leicht (die Vorschule nutzt den Typ)
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-427 K-425 — leicht (die Vorschule nutzt den Typ)
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Am Teich» (lesehefte-k629/k631)
- Mathe: `K:ordinal-position` — existing K-336 — ordnungszahlen-leicht-reptilien-und-amphibien

### 31. Fahrzeuge — `dep-fahrzeuge` (5 Angebote, 1 Woche, Mai)

From `p-theme-transportation`: **kept**. Sort K-240/K-264 (Vorschule) → Bildkarten Fahrzeuge; tallest K-035/K-040 (Vorschule, core only) → Schatten K-057/K-069. Kept: Land, Wasser, Luft K-210/K-206 (leicht), Nachspuren. Dropped: C-Buchstabe. Added: Bilderbuch «Fahrzeuge». Two weeks → one (the second week is «Sicher zu Fuß»).

- Sprache: `K:word-picture-match` — existing K-324 K-347 — Bildkarten fahrzeuge; K-347 schwer-fahrzeuge-sw
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Fahrzeuge» (lesehefte-k629/k631)
- Mathe: `K:shadow-closure` — existing K-057 K-069 — bilder-zuordnen-fahrzeuge
- Natur/Sachwissen: `K:transport-flying` — existing K-210 K-206 — leicht (die Vorschule nutzt den Typ)
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-432 K-420 — leicht (die Vorschule nutzt den Typ)

### 32. Sicher zu Fuß: Ampel und Straße — `dep-verkehr` (5 Angebote, 1 Woche, Mai)

From no English unit: **added**. Verkehrserziehung zu Fuß (GR.3.2.0.3): Leseheft «Die Ampel» (K-631), Ampel K-369/K-373, sicher über die Straße K-374 + G1-767, NEEDS de-p-14, Zebrastreifen-Schwungübungen. The Schulweg lesson stays in the Vorschule list.

- Sprache: `K:read-picture-book` — existing K-631 (one sheet) — lesehefte-k631-dieampel (Die Ampel)
- Natur/Sachwissen: `K:road-safety` — existing K-369 K-373
- Natur/Sachwissen: `K:road-safety` — existing K-374 G1-767 — Schritte über die Straße mit einem Erwachsenen; G1-767 sichere und gefährliche Stellen
- Natur/Sachwissen: `P:be-seen` — **NEEDS de-p-14** Gut gesehen: Wer leuchtet im Dunkeln?
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-422 K-244 — leicht (die Vorschule nutzt den Typ)

### 33. Im Zoo — `dep-zoo` (6 Angebote, 1 Woche, Jun)

From `p-theme-zoo`: **kept**. kept: Bildkarten, Silben klatschen (sibling K-541; K-234 is the Vorschule's), Tierrätsel (sibling K-776, leicht), Nachspuren. More/fewer → Ordnungszahlen K-336 (Zootiere, leicht). Dropped: farm and wild animals (in Bauernhof), my-new-words K-895. Added: Bilderbuch «Im Zoo».

- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten zootiere
- Sprache: `K:count-syllables` — **sibling** K-541 — Tiernamen klatschen
- Mathe: `K:ordinal-position` — existing K-336 — ordnungszahlen-leicht-zootiere
- Sprache: `K:describe-and-say-more` — **sibling** K-776 — leicht (die Vorschule nutzt K-764)
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-420 K-236 — leicht (die Vorschule nutzt den Typ)
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Im Zoo» (lesehefte-k629/k631)

### 34. Am Meer — `dep-meer` (5 Angebote, 1 Woche, Jun)

From `p-theme-ocean`: **kept**. kept: Bildkarten Meerestiere, «Was wiegt mehr?» (Meerestiere, leicht), «Das haben wir herausgefunden» (sibling K-890), Nachspuren. Dropped: O-Buchstabe, land-and-water globe K-722 (Vorschule). Added: Bilderbuch «Im Meer».

- Sprache: `K:word-picture-match` — existing K-324 K-347 — Bildkarten meeresleben; K-347 leicht-meeresleben
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Im Meer» (lesehefte-k629/k631)
- Mathe: `K:heavy-light` — existing K-038 — leicht (die Vorschule nutzt den Typ); messen-leicht-meeresleben
- Natur/Sachwissen: `K:we-found-out` — **sibling** K-890
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-419 K-431 — leicht (die Vorschule nutzt den Typ)

### 35. Sommer, Sonne, Wasser — `dep-sommer` (5 Angebote, 1 Woche, Jun)

From `p-theme-beach-summer`: **kept**. kept: Sandburg-Bildergeschichte K-381 (leicht), «Wo passt mehr hinein?» (sibling K-885), Wellen nachspuren. Dropped: I-Buchstabe, push-the-sounds K-878, sun-or-shade K-703 (Vorschule), find-the-place ordinal. Added: Bildkarten Strand/Sommer, Bilderbuch «Im Sommer».

- Sprache: `K:story-sequencing` — existing K-381 — leicht (die Vorschule nutzt den Typ)
- Mathe: `K:which-holds-more` — **sibling** K-885
- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten strand / sommer
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Im Sommer» (lesehefte-k629/k631)
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing K-431 K-244 — leicht (die Vorschule nutzt den Typ)

### 36. Waldwoche: Draußen im Wald — `dep-wald` (5 Angebote, 1 Woche, Jun)

From `p-theme-camping`: **replaced**. Camping → Waldwoche (BG.9.1.2 Waldtage, open): kept: Fehlersuchbild K-397, Nachspuren (G1-433 versteckte Waldtiere, K-426). Word cards on «natur», never the «camping» picture set (grill, hot dog, kayak). Dropped: M-Buchstabe, more/same K-641, day and night (in Weltall), rocks K-829 (Vorschule). Added: Bilderbuch «Im Wald», NEEDS de-p-15 Wald-Bingo.

- Sprache: `K:word-picture-match` — existing K-324 — Bildkarten natur-sw / haus-und-natur-sw (nicht «camping»: Grill, Hotdog)
- Mathe: `K:spot-the-difference` — existing K-397 — leicht
- Gestalten/Feinmotorik: `K:pre-writing-strokes` — existing G1-433 K-426 — G1-433 versteckte Waldtiere; K-426 leicht (die Vorschule nutzt den Typ)
- Sprache: `K:read-picture-book` — existing K-629 K-631 — Bilderbuch «Im Wald» (lesehefte-k629/k631)
- Natur/Sachwissen: `P:forest-bingo` — **NEEDS de-p-15** Wald-Bingo: Was entdeckst du im Wald?

## NEEDS table

| id | point (new) | title | what the child does | leicht | mittel | schwer | Kita-plan line |
|---|---|---|---|---|---|---|---|
| de-p-1 | P:harvest-table-count (Erntedank) | Unser Erntedank-Tisch: Was liegt im Korb? | zählt Äpfel, Birnen, Kartoffeln, Kürbisse und Brote auf dem Gabentisch und kreist die Zahl ein | bis 3, eine Sorte je Korb | bis 5, zwei Sorten | zwei Körbe vergleichen: Wo ist mehr? | BG.6.3.3 BG.7.1.1 GR.3.2.3.3 |
| de-p-2 | P:saint-martin-story (Sankt Martin) | Sankt Martin teilt seinen Mantel: Bilder ordnen | hört die Legende, schneidet die Bilder aus, klebt sie der Reihe nach und erzählt nach | 3 Bilder (Martin reitet, teilt, der Bettler ist warm) | 4 Bilder | 5 Bilder mit dem Laternenumzug, frei nacherzählen | BG.6.3.3 BG.6.4.2 SBP.A.2 |
| de-p-3 | P:lantern-patterns (Sankt Martin) | Laternen-Muster: Wie geht es weiter? | malt das Muster auf der Laterne weiter (Sonne, Mond, Stern, Farben) | AB-Muster in zwei Farben | ABC- und AAB-Muster | eigenes Muster erfinden und auf die Laterne malen | BG.7.5.1 BG.7.5.3 SBP.2.6.3.1 |
| de-p-4 | P:baking-steps (Beim Bäcker) | Wir backen Plätzchen: Was kommt zuerst? | ordnet Bilder vom Backen (Hände waschen, kneten, ausstechen, backen, essen) und erzählt beim Backen mit | 3 Schritte | 5 Schritte | 5 Schritte, dann Plätzchen auf dem Blech zählen | BG.8.3.2 BG.3.6.2 GR.3.2.0.2 |
| de-p-5 | P:advent-wreath-count (Advent) | Der Adventskranz: Wie viele Kerzen brennen? | zählt die brennenden Kerzen und malt Flammen dazu | 1 bis 4 Kerzen zählen, Zahl einkreisen | so viele Flammen malen wie das Würfelbild zeigt | nächste Woche brennt eine mehr: malen und zählen | BG.6.3.3 BG.7.1.1 BG.7.1.2 |
| de-p-6 | P:boot-pairs (Advent) | Nikolaus: Welche Stiefel gehören zusammen? | verbindet die zwei gleichen Stiefel (Farbe, Muster, Größe) | 3 Paare, deutlich verschieden | 5 Paare | 6 Paare mit feinen Musterunterschieden | BG.6.3.3 BG.5.1.1 SBP.2.6.3.1 |
| de-p-7 | P:snow-tracks (Winter) | Spuren im Schnee: Wer war das? | verbindet Spuren mit dem Tier (Vogel, Hase, Fuchs, Reh, Katze, Kind) | 3 sehr verschiedene Spuren | 5 Spuren | 6 Spuren, dann eine Spur bis zum Versteck verfolgen | BG.8.1.1 GR.3.2.7.1 SBP.2.5.3.1 |
| de-p-8 | P:dressing-order (Kleidung) | Anziehen: Was ziehe ich zuerst an? | ordnet Kleidungsbilder in die Anzieh-Reihenfolge (Unterhose, Hose, Socken, Schuhe, Jacke) | 3 Teile | 5 Teile | Winter: 7 Teile mit Mütze, Schal, Handschuhen | GR.3.2.0.1 SBP.A.3 SBP.2.1.3.1 |
| de-p-9 | P:carnival-mask-mirror (Fasching) | Die Faschingsmaske: Male die andere Hälfte | malt die zweite Hälfte einer Maske spiegelgleich | Form steht, nur die Farben gleich malen | einfache Formen ergänzen | Muster im Kästchengitter spiegeln | BG.7.3.3 BG.5.2.8 SBP.2.6.3.3 |
| de-p-10 | P:carnival-word-cards (Fasching) | Bildkarten Fasching: Kostüme, Konfetti, Luftschlangen | benennt Kostüme und Faschingsdinge (Clown, Pirat, Ritter, Prinzessin, Maske, Konfetti, Luftschlange, Krapfen); the library has no costume set, so the pictures are drawn | 4 Karten Bild + Wort | 8 Karten | Memory: Bild und Wort als Paar | BG.6.3.3 BG.4.4.1 SBP.2.3.3.2 |
| de-p-11 | P:fire-brigade-kit (Feuerwehr) | Was braucht die Feuerwehr? | kreist die Dinge der Feuerwehr ein (Schlauch, Leiter, Helm, Feuerwehrauto, Sirene) und lässt Fremdes weg | 4 Dinge einkreisen | Feuerwehr oder anderer Beruf: zuordnen | Feuerwehrauto fertig malen und die Teile benennen | BG.3.4.1 GR.3.2.0.3 SBP.2.5.3.3 |
| de-p-12 | P:easter-egg-patterns (Ostern) | Ostereier mit Mustern: Male weiter | malt die Muster auf den Ostereiern weiter | AB-Muster in Farben | ABC-Muster aus Punkten, Streifen, Zacken | eigenes Muster erfinden, zwei gleiche Eier finden | BG.7.5.1 BG.6.3.3 SBP.2.6.3.1 |
| de-p-13 | P:caterpillar-to-butterfly (Krabbeltiere) | Von der Raupe zum Schmetterling | ordnet Ei, Raupe, Puppe und Schmetterling im Kreis | 3 Bilder (Raupe, Puppe, Schmetterling) | 4 Bilder im Kreis | 4 Bilder, dazu die Futterpflanze malen und erzählen | BG.8.1.1 BG.9.2.1 SBP.2.5.3.1 |
| de-p-14 | P:be-seen (Sicher zu Fuß) | Gut gesehen: Wer leuchtet im Dunkeln? | kreist auf einer dunklen Straße die Kinder mit heller Kleidung und Reflektoren ein und malt Reflektoren an | hell oder dunkel: einkreisen | Reflektoren an Jacke und Kita-Rucksack finden | die eigene Jacke mit Reflektoren malen | GR.3.2.0.3 BG.3.4.1 SBP.2.1.3.3 |
| de-p-15 | P:forest-bingo (Waldwoche) | Wald-Bingo: Was entdeckst du im Wald? | Feldblatt für den Waldtag: kreuzt an, was es findet (Zapfen, Blatt, Moos, Stock, Käfer, Pilz: nur anschauen) | 4 Bildfelder | 9 Bildfelder | 9 Felder mit Strichliste: wie viele? | BG.9.1.2 GR.3.2.7.1 BG.8.1.1 |

## Sibling list (English types that need their German version)

| type | point | German title | unit |
|---|---|---|---|
| K-871 | K:put-materials-back | Aufräumen: Wo gehört es hin? | Ankommen |
| K-769 | K:plan-do-review | Mein Plan für das Freispiel | Ankommen |
| K-541 | K:count-syllables | Silben klatschen und zählen (generator only, no English pages) | Ich bin ich (Namen), Zoo (Tiernamen) |
| K-770 | K:turn-a-shape-into-a-picture | Was könnte das sein? Aus einer Form ein Bild | Ich bin ich |
| K-872 | K:feelings-and-what-helps | Ein Moment, zwei Gefühle | Gefühle |
| K-886 | K:my-day | Mein Kita-Tag: Frühstück, Morgenkreis, Mittagessen, Ruhezeit, Abholen | Familie |
| K-880 | K:class-thank-you-note | Wir sagen Danke (Erntedank pictures; no turkey, no Thanksgiving) | Erntedank |
| K-875 | K:say-it-right | Einer oder viele? Ein Hund, zwei Hunde (German plural forms) | Haustiere |
| K-870 | K:keep-trying | Ich probiere es nochmal | Baustelle |
| K-768 | K:what-is-missing | Was fehlt? (Kim-Spiel) | Beim Bäcker |
| K-547 | K:position-words | Wo ist der Teddy? auf, unter, neben, in (generator only) | Spielzeug |
| K-873 | K:solve-a-toy-problem | Zwei Kinder, ein Spielzeug | Freundschaft |
| K-823 | K:make-a-picture-graph | Unser Obstkorb: ein Bilddiagramm | Gesund essen |
| K-879 | K:write-for-a-reason | Ich male und schreibe einen Brief (Kritzelschrift zählt) | Post |
| K-776 | K:describe-and-say-more | Tierrätsel: Wer bin ich? (leicht; the Vorschule has K-764) | Zoo |
| K-890 | K:we-found-out | Das haben wir herausgefunden | Am Meer |
| K-885 | K:which-holds-more | Wo passt mehr hinein? Umschütten | Sommer |

## Kita-plan lines this year reaches that were open

GR.3.2.0.4 Zahnhygiene (Bilderbuch «Zähneputzen»), GR.3.2.2.5 Familienformen (K-714), GR.3.2.0.3 sicheres Verhalten (Sicher zu Fuß, de-p-14, de-p-11), BG.6.3.3 Feste (Erntedank, Sankt Martin, Advent, Fasching, Ostern), BG.6.4.2 fair handeln (de-p-2), BG.4.3.1 Konflikte lösen (K-873), BG.4.5.2 mitbestimmen (K-726), BG.7.2.1 vergleichen (K-885, K-038), BG.7.3.1 Raum-Lage (K-547), BG.7.3.3 spiegeln (de-p-9), BG.7.4.3 / BG.7.5.7 Daten darstellen (K-823), BG.7.5.1 / BG.7.5.3 Muster (de-p-3, de-p-12), BG.8.2.x Forscherfragen (K-890), BG.8.3.2 Küche als Labor (de-p-4), BG.9.1.2 Waldtage (de-p-15), SBP.A.3 Handlungskompetenz (de-p-8), SBP.2.5.3.3 Technik (de-p-11). The media lines (GR.3.2.4, BG.10) and religion lines (BG.6.2, BG.6.5, BG.6.6) are not worksheet matter and stay open.

## draft-defs (report only, `--repeat`)

`node scripts/units/draft-defs.js --loc=de --list=frontend/content/units/lists/de-kita-themen.json --repeat`: 36 new units, 51 refusals, all expected — 18 «not a published type» + 18 «no published page» for the 18 sibling lessons, 15 «no teaching point P:…» for the 15 NEEDS lessons; no other error. 16 unit gaps, all one-sheet theme lessons (listed above as «one sheet»): the points have a single German type and no tool, so no second type can be added; theme lessons hand out 1 to 3 named pages, so they stay. Fixed on the way: shadow, same-different, animal-group, season and road-safety lessons now carry both types of their point. Every «note … is a grade K point in a grade P unit» line is expected (the English P units use K points too).

## Unsure

- The Bilderbuch lessons use the German booklets `lesehefte-k629-*` / `k631-*` (the readers programme): «Meine Laterne» and «Die Ampel» exist only as K-631 (read and talk), so those two lessons have one sheet.
- Ordnungszahlen appear six times (K-320 / K-336, leicht pages); fine for the older Kita children, light for the three-year-olds.
- Picture themes with US pictures are avoided in `hint`: «erntedankfest» (turkey, native_american, cranberry), «camping» (grill, hot dog), Valentine sets; Christmas pages with «nativity»/«church» and Easter pages with «cross» are Brauchtum pictures — the page chooser should prefer the secular ones.
- K-541 and K-547 have no English pages (generators only).
