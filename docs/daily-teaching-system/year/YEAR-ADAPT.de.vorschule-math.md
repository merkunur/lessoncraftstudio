# Year adaptation: Germany, Mathematik Vorschule and Denken (Vorschule to Klasse 3)

Written from `out/year/de.math.adapt-dump.md` (part "English grade K") and `out/year/de.thinking.adapt-dump.md` (brief: `ADAPT-BRIEF.de.vorschule-math.md`, 2026-12-14). Unit lists: `frontend/content/units/lists/de-math-vorschule.json` and `frontend/content/units/lists/de-thinking.json`. `node scripts/units/draft-defs.js --loc=de --list=<list> --repeat` reports 9 + 4 new units and no problem. Without `--repeat` the tool refuses only the repeated points (20 + 6 "is already a lesson of …"). Those repeats are intended: the English K year repeats points as well, and the Norwegian and Dutch adaptations were also checked with `--repeat`.

Grade mapping: English Kindergarten → **Vorschule**, the last Kita year before Klasse 1. Frame: the Bildungspläne der Länder for the Elementarbereich (Bayerischer Bildungs- und Erziehungsplan, Orientierungsplan Baden-Württemberg, Bildungsgrundsätze NRW), all of which ask for Mengen, Zählen, Raum-Lage, Formen, Muster, Größen, Sortieren and Zeitbegriffe. They lead into the KMK Bildungsstandards Mathematik Primarbereich (the M.x.y lines below). A Vorschul-Einheit is short and play-based. There are about 3 a week, and each lesson takes 2 Einheiten on 1 to 2 days. The year runs from September to June, and July is left for repetition, Abschluss and holidays. There is no arithmetic with + or − symbols. Two lessons combine or take away quantities only by counting, and their sheets show no symbols.

## Summary

| | Units | Lessons | kept | added | Einheiten | Weeks | English K lessons (total / kept / dropped) |
|---|---|---|---|---|---|---|---|
| Vorschule Mathematik | 9 | 47 | 39 | 8 | 94 | 36 | 57 / 34 / 23 |

"kept" means a German lesson that teaches an English K lesson. Some English lessons are split into two German lessons, and "One for each" and "Touch and count" are merged into one. "added" means a new German worksheet type of the same point, for a Bildungsplan area that no English lesson hands out.

## Vorschule: the units in order

| # | Unit | Slug | Months | Weeks | Lessons | Einheiten | Year Einheiten |
|---|---|---|---|---|---|---|---|
| 1 | Oben, unten, links und rechts | `oben-unten-links-und-rechts-vorschule` | Sep | 4 | 5 | 10 | 1–10 |
| 2 | Zählen bis 10 | `zaehlen-bis-10-vorschule` | Okt | 5 | 7 | 14 | 11–24 |
| 3 | Groß und klein, lang und kurz | `gross-und-klein-lang-und-kurz-vorschule` | Nov | 4 | 6 | 12 | 25–36 |
| 4 | Ziffern kennen bis 10 | `ziffern-kennen-bis-10-vorschule` | Dez | 4 | 5 | 10 | 37–46 |
| 5 | Mehr, weniger, gleich viele | `mehr-weniger-gleich-viele-vorschule` | Jan | 4 | 5 | 10 | 47–56 |
| 6 | Formen entdecken | `formen-entdecken-vorschule` | Feb–Mär | 5 | 6 | 12 | 57–68 |
| 7 | Muster und Reihenfolgen | `muster-und-reihenfolgen-vorschule` | Mär–Apr | 4 | 5 | 10 | 69–78 |
| 8 | Sortieren, Strichlisten und die Woche | `sortieren-strichlisten-und-die-woche-vorschule` | Apr–Mai | 3 | 4 | 8 | 79–86 |
| 9 | Dazu und weg: Mengen verändern | `dazu-und-weg-vorschule` | Jun | 3 | 4 | 8 | 87–94 |

Why this order: September (Eingewöhnung) starts with Raum-Lage, which is spoken and moved before anything is counted. Counting, Größen and Ziffern follow. Ziffern come before comparing quantities, because the comparing sheets ask the child to name or write a count. Shapes and patterns fill the winter and spring. Sorting, Strichlisten and the Wochentage come in spring, when the group keeps a weather or birthday tally. The year ends with "Dazu und weg", the counting-based bridge into the Rechnen of Klasse 1.

### 1 Oben, unten, links und rechts (5 lessons, 10 Einheiten, 4 Wochen)
| Lesson | Point · sheets | Origin |
|---|---|---|
| Auf, unter, neben | `K:position-words` K-064 | kept: Position words (k-position-size-patterns#1) |
| Oben, Mitte, unten | `K:position-words` K-066 | added: Raum-Lage-Begriffe (Bildungspläne, Raum und Form; KMK M.4.1.2 prepared) |
| Innen und außen | `K:position-words` K-067 | added: Raum-Lage-Begriffe (as above) |
| Links und rechts | `K:position-words` K-065 | kept: Position words, split |
| Suchen und Einkreisen, Formenjagd | `K:scene-search` K-059, K-070 | kept: Find every one like it (#2) |

### 2 Zählen bis 10 (7 lessons, 14 Einheiten, 5 Wochen)
| Lesson | Point · sheets | Origin |
|---|---|---|
| Eins für jeden: zeigen und zählen | `K:one-to-one` K-012 | kept: One for each + Touch and count (k-counting-to-10#1, #2) |
| Zählen und Einkreisen | `K:count-how-many` K-002 | kept: Count and write how many (#4); the child circles the numeral instead of writing it |
| Zählen und Verbinden | `K:count-how-many` K-007 | kept: as above, split |
| Wie viele auf einen Blick? | `K:subitize` K-018 | kept: How many? Look fast (#8) |
| Blitzblick: Würfelbilder | `K:subitize` K-017 | kept: as above, split |
| Zählen und Anmalen | `K:count-out-n` K-011 | kept: Make a group of that many (#5) |
| Zehnerfeld füllen | `K:count-out-n` K-005 | kept: as above, split |

### 3 Groß und klein, lang und kurz (6 lessons, 12 Einheiten, 4 Wochen)
| Lesson | Point · sheets | Origin |
|---|---|---|
| Groß und klein | `K:compare-size-extremes` K-032, K-040 | kept: Biggest and tallest (k-position-size-patterns#3) |
| Hoch und niedrig | `K:compare-size-extremes` K-035 | kept: as above, split |
| Lang und kurz | `K:compare-size-extremes` K-037 | added: Größen vergleichen, Länge (Bildungspläne; KMK M.2.1.1 prepared) |
| Klein, mittel, groß | `K:order-by-size` K-033 | kept: Put them in order by size (#4) |
| Vom Kleinsten zum Größten | `K:order-by-size` K-034, K-036 | kept: as above, split |
| Was wiegt mehr? | `K:heavy-light` K-038 | kept: Which is heavier? (k-sorting-tallies-days#4), moved here to stay with Größen |

### 4 Ziffern kennen bis 10 (5 lessons, 10 Einheiten, 4 Wochen)
| Lesson | Point · sheets | Origin |
|---|---|---|
| Ziffern nachspuren | `K:numeral-formation` K-237 | kept: Write the numbers 0 to 9 (k-counting-to-10#3), as tracing only; the Ziffernschreibkurs stays in Klasse 1 (K-467 in de1-zahlen-bis-10) |
| Malen nach Zahlen | `K:colour-by-number` K-393, K-266 | kept: Color by number (#7) |
| Von Punkt zu Punkt bis 10 | `K:dot-to-dot-sequence` K-294, K-285 | kept: Connect the dots in order (k-counting-in-order-to-20#4), 1 to 10 only |
| Fehlende Zahlen bis 10 | `K:count-forward-missing` K-019 | kept: Fill in the missing numbers (#3), within 10 only |
| Countdown: rückwärts von 10 | `K:before-after-back` K-308 | kept: Before, after, and counting back (#5), counting back only (Vorgänger/Nachfolger K-021/K-023 are in de1-zahlen-bis-10) |

### 5 Mehr, weniger, gleich viele (5 lessons, 10 Einheiten, 4 Wochen)
| Lesson | Point · sheets | Origin |
|---|---|---|
| Paare bilden: mehr, weniger oder gleich viele | `K:compare-groups` K-641 | kept: Match them up (k-counting-to-10#9) |
| Mehr oder weniger? | `K:compare-groups` K-008, K-009 | kept: More and fewer (#10) |
| Gleich viele finden | `K:compare-groups` K-010 | added: Mengen vergleichen durch Eins-zu-eins-Zuordnung (Bildungspläne; KMK M.1.1.3 prepared) |
| Gleich viele? | `K:conservation` K-445 | kept: Still the same number (#6) |
| Male die größere Zahl aus | `K:compare-groups` K-606 | kept: Which number is greater? (#12) |

### 6 Formen entdecken (6 lessons, 12 Einheiten, 5 Wochen)
| Lesson | Point · sheets | Origin |
|---|---|---|
| Formen benennen | `K:shape-naming` K-368, K-265 | kept: Name the shape (k-shapes#1) |
| Formen in der Umwelt | `K:scene-search` K-371 | added: Formen in der Umgebung entdecken (Bildungspläne; KMK M.4.2.2 prepared) |
| Ecken und Seiten zählen | `K:count-sides` K-075, K-076 | kept: Count the sides (#2) |
| Kugel, Würfel und andere Körper | `2:solids-in-real-life` K-644 | kept: Name the solid shapes (#4), with the K sheet only (G2-243 stays in Klasse 2) |
| Formen legen: Tangram | `K:compose-shapes` K-358, K-353 | kept: Build shapes from pieces (#5) |
| Spieglein, Spieglein | `K:mirror-image` K-063 | kept: Mirror pictures (#6) |

### 7 Muster und Reihenfolgen (5 lessons, 10 Einheiten, 4 Wochen)
| Lesson | Point · sheets | Origin |
|---|---|---|
| Was kommt als Nächstes? | `K:patterns` K-046, K-047 | kept: What comes next? (k-position-size-patterns#6) |
| AABB-Muster | `K:patterns` K-048, K-049 | added: Muster erkennen und fortsetzen (Bildungspläne; KMK M.3.1.2 prepared) |
| Groß-klein- und Auf-und-ab-Muster | `K:patterns` K-050, K-052 | added: as above |
| Erster, Zweiter, Dritter | `K:ordinal-position` K-030, K-320 | kept: First, second, third (k-counting-in-order-to-20#7) |
| An welcher Stelle? | `K:ordinal-position` K-031 | added: Zahl als Ordnungszahl (Bildungspläne, Zahlaspekte; KMK M.1.1 prepared) |

### 8 Sortieren, Strichlisten und die Woche (4 lessons, 8 Einheiten, 3 Wochen)
| Lesson | Point · sheets | Origin |
|---|---|---|
| Jede Sorte zählen | `K:classify-count-kinds` K-013, K-060 | kept: Count each kind (k-sorting-tallies-days#1) |
| Strichlisten machen und lesen | `K:tally-marks` K-014, K-015 | kept: Tally marks (#2) |
| Gut geschätzt | `K:estimate` K-029 | kept: Take a good guess (#3) |
| Die Wochentage | `K:days-of-week` K-321, K-337 | kept: The days of the week (#5) |

### 9 Dazu und weg: Mengen verändern (4 lessons, 8 Einheiten, 3 Wochen)
| Lesson | Point · sheets | Origin |
|---|---|---|
| Eins mehr, eins weniger | `K:one-more-one-less` K-443 | kept: One more, one less (k-counting-to-10#11), moved here |
| Weiterzählen | `K:count-on` K-444 | kept: Count on from a number (k-counting-in-order-to-20#6), moved here |
| Wie viele zusammen? | `K:combine-groups` K-028 | kept: How many altogether? (k-adding-and-taking-away-within-10#1); counting only, no symbols |
| Wegnehmen im Zehnerfeld | `K:take-away` K-451 | kept: Take away (#2); the taken dots are crossed out and the rest counted, no symbols |

## English K lessons dropped (23), with the reason

- **What can we measure?** (k-position-size-patterns#5): it has no German page. Unit 3 compares Größen directly instead.
- **Flat or solid?** (k-shapes#3): the only sheet, G2-244, is taught in German Klasse 2 (g2-shapes-solids-symmetry).
- **Write the numbers 11 to 20**, **Count and write how many: up to 20** (k-counting-in-order-to-20#1, #2): the Zahlenraum bis 20 is German Klasse 1 (de1-zahlen-bis-20). The sheets K-020 and K-295 (to 20) were left out of the kept lessons for the same reason.
- **Adding stories**, **Take-away stories**, **Put-together stories** (k-adding-and-taking-away-within-10#3-5): these are Rechengeschichten with Plus- and Minusaufgaben, which is Rechnen with symbols. German Klasse 1 holds them (de1-aufgabenfamilien-rechengeschichten).
- **Number Bonds and Partners of 10**, all 8 lessons:
  - Zahlzerlegung to 5, 10 and 20 is a core topic of German Klasse 1 and is already taught there (de1-zahlen-bis-10 with Schüttelbox and Zahlenhaus).
  - Ergänzen bis 10 is in g1-add-subtract-within-10.
  - «Plus und Minus ausmalen» is Rechnen with symbols.
  - «Gerade oder ungerade?» needs the terms gerade and ungerade, which German schools teach with numbers in Klasse 1 and 2. The pairing behind it is already practised in unit 5 (Paare bilden).
- **Teen Numbers and Counting to 100**, all 8 lessons: Zahlen bis 20 with Zehner and Einer, Zehnerschritte and the Hundertertafel belong to German Klasse 1 and 2 (de1-zahlen-bis-20 holds K-448 and G1-123; de2-zahlen-bis-100 holds G1-129).

## Denken (4 units, `de-thinking.json`)

| Unit | Slug | Grade | Weeks | Lessons (sheets) |
|---|---|---|---|---|
| Genau hinschauen | `genau-hinschauen-vorschule` | Vorschule | 4 | Gleich und anders (K-039, K-058) · Unterschiede und was fehlt (K-397, K-399) · Welcher Schatten passt? (K-057, K-069) · Labyrinthe (K-405, K-406) · Gitterbilder abzeichnen (K-286, K-298) |
| Kleine Detektive | `kleine-detektive-klasse-1` | Klasse 1 | 3 | Unterschiede zählen (G1-413, G1-412) · Spiegelbild: Unterschiede (G1-415) · Wege planen (G1-420, G1-421) · Verflixte Schnüre und knifflige Wege (G1-423, G1-425) · Logicals mit Bildhinweisen (G1-349) |
| Knobeln und Begründen | `knobeln-und-begruenden-klasse-2` | Klasse 2 | 3 | Zehn Unterschiede finden und beschreiben (G2-388, G2-389) · Der kürzeste Weg (G1-422) · Jeder Hinweis sagt nein (G1-349) · Logicals mit drei Hinweisen (G2-319, G2-345) |
| Logik-Werkstatt | `logik-werkstatt-klasse-3` | Klasse 3 | 3 | Sortieren mit zwei Kreisen (G3-353) · Logicals mit Entweder-oder-Hinweisen (G2-344, moved from Klasse 2 as in the Dutch year) · Logicals 4 mal 4: sechs Hinweise (G3-378) · Logicals mit zwei Merkmalen (G3-379) |

## Not covered, and why

The unit gate needs two real assets in a lesson. These English lessons hand out a single German type with no tool, activity or screen copy, so `draft-defs` leaves them out. They are not padded:
- Vorschule **Was passt in die Lücke?** (K:matrix-logic, K-068).
- Klasse 1 **Mit dem Raster zeichnen** (G1-416), **Bilderrätsel** (G1-157) and **Bilder-Sudoku** (G1-158).
- Klasse 3 **Rätsel vervollständigen** (G3-351) and **Großes Bilder-Sudoku** (G3-348).

They come in once a tool or a screen version exists for their point. The Klasse 1 and 3 units were filled with the other published types of the same English points instead.

Also not covered:
- **Formen im Punktefeld zeichnen** (K:draw-shapes, K-372): the Bildungspläne ask for drawing shapes, and the page is published, but it is a single type with no tool, so it is left out for the same reason.
- Zeitbegriffe beyond the Wochentage (Tagesablauf, vorher/nachher): no published German math sheet exists for them. Jahreszeiten are taught in German Sachunterricht (su1 units).

## Changed at the notes review (2026-12-16)
- **`dek-dazu-und-weg` taken out** until it has symbol-free pages: K-028, K-444 and K-451 print «+», «−» and «=» on every
  level (K-451 hard: «Schreibe die Minusaufgabe»), and German Vorschule does not teach Rechenzeichen. NEEDS (G5 build
  step, German Vorschule versions without symbols: picture stories «dazu» / «weg», the child writes or circles only the
  final count): `de-math-k-1` Zusammen, wie viele? (K:combine-groups), `de-math-k-2` Weiterzählen ab der Kiste
  (K:count-on), `de-math-k-3` Weg ist weg (K:take-away). Their German notes are kept in `notes/de-math-k.js`.
- `K:one-more-one-less` (K-443) moved into `dek-mehr-weniger-gleich-viele`, replacing «Die größere Zahl» (K-606: levels 2
  and 3 go to 20 and 99, which is Klasse 1).
- Vorschule math now: 8 units, 44 lessons (bar 52: the missing lessons come from the Kita-plan triage and the NEEDS above).
