# Adapting the English mathematics year to Norway (Skolestart, 1., 2. and 3. trinn)

Written from `out/year/no.math.adapt-dump.md` (brief: `ADAPT-BRIEF.no.math.md`, 2026-12-07). The unit list is `frontend/content/units/lists/no-math.json`; `node scripts/units/draft-defs.js --loc=no --list=frontend/content/units/lists/no-math.json --repeat` reports 38 new units and no problem.

**Budget.** 38 school weeks (autumn term ≈ weeks 1-18, spring term ≈ weeks 19-38), 4 mathematics økter a week = **152 økter per grade**; a lesson takes 2 økter in Skolestart and 2 or 3 økter in 1.-3. trinn. Hoderegning is one launch lesson per grade (marked «start på den daglige …»; in 3. trinn also the daily gangetabell) followed by a short daily routine at the start of every økt, not by further lessons. Weeks are counted from the økter (4 a week).

**Curriculum.** LK20, Læreplan i matematikk (MAT01-06). Skolestart, 1. and 2. trinn use the aims after 2. trinn; 3. trinn uses the aims after 3. trinn (LK20 has a set after 3. trinn) and prepares the aims after 4. trinn. Usual progression: tallområdet to 20 in 1. trinn, to 100 in 2. trinn, to 1000 in 3. trinn; multiplication, division and gangetabellen start in 3. trinn; brøk is left to the aims after 5. trinn (only halving stays, KM13254). Money is counted in whole kroner (the Norwegian money sheets show kroner), clocks are analog and digital with the 24-timersklokke in 3. trinn, lengths are cm/m, volume is liter/desiliter.

**Origin column.** *kept* = an English lesson of the matching grade; *moved in* = an English lesson from another grade; *added* = a lesson for an LK20 aim no English lesson teaches (the aim is named). An English lesson split over two grades or merged with another is named in each place.

| Norwegian grade | Units | Lessons | kept | moved in | added | Økter | Fill | English lessons of the matching grade: total / kept / split / moved out / dropped |
|---|---|---|---|---|---|---|---|---|
| Skolestart | 9 | 73 | 52 | 0 | 21 | 146 / 152 | 96.1 % | 57 / 51 / 0 / 5 / 1 |
| 1. trinn | 8 | 60 | 39 | 7 | 14 | 145 / 152 | 95.4 % | 51 / 35 / 4 / 12 / 0 |
| 2. trinn | 10 | 64 | 38 | 13 | 13 | 146 / 152 | 96.1 % | 59 / 35 / 2 / 19 / 3 |
| 3. trinn | 11 | 68 | 39 | 18 | 11 | 147 / 152 | 96.7 % | 52 / 38 / 1 / 0 / 13 |

## Skolestart (English Kindergarten)

9 units, 73 lessons, **146 of 152 økter (96.1 %)**.

| # | Unit | Weeks | Lessons | Økter |
|---|---|---|---|---|
| 1 | Størrelse og plassering (`nok-storrelse-og-plassering`) | 1–4 | 8 | 16 |
| 2 | Tallene til 10 (`nok-tallene-til-10`) | 5–10 | 11 | 22 |
| 3 | Flere, færre og like mange (`nok-flere-faerre-like-mange`) | 10–14 | 8 | 16 |
| 4 | Geometriske figurer rundt oss (`nok-geometriske-figurer`) | 14–18 | 9 | 18 |
| 5 | Mønstre og ukedager (`nok-monstre-og-ukedager`) | 19–21 | 6 | 12 |
| 6 | Tallene til 20 (`nok-tallene-til-20`) | 22–27 | 11 | 22 |
| 7 | Ti og noen til (`nok-ti-og-noen-til`) | 27–29 | 5 | 10 |
| 8 | Legge til og trekke fra (`nok-legge-til-og-trekke-fra`) | 30–33 | 7 | 14 |
| 9 | Tallvenner og tiervenner (`nok-tallvenner`) | 33–37 | 8 | 16 |

### Størrelse og plassering (`nok-storrelse-og-plassering`, /storrelse-og-plassering-skolestart)
Uke 1–4 · 8 lessons · 16 økter · økt 1–16 of the year · `weeks` 4

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Hvor er den? På, under, ved siden av | `K:position-words` K-064, K-066 | 2 | kept — «Position words» (k-position-size-patterns#1) |
| Venstre og høyre, inni og utenfor | `K:position-words` K-065, K-067 | 2 | kept — «Position words» (k-position-size-patterns#1) |
| Stor og liten, høy og lav | `K:compare-size-extremes` K-032, K-035 | 2 | kept — «Biggest and tallest» (k-position-size-patterns#3) |
| Lang og kort, store og små | `K:compare-size-extremes` K-037, K-040 | 2 | added — KM13240 «måle lengde og masse i praktiske situasjoner med ikke-standardiserte og standardiserte måleenheter og samtale om resultatene» (after 2. trinn) |
| Fra minst til størst | `K:order-by-size` K-033, K-034 | 2 | kept — «Put them in order by size» (k-position-size-patterns#4) |
| Fra lav til høy | `K:order-by-size` K-036 | 2 | added — KM13240 «måle lengde og masse i praktiske situasjoner med ikke-standardiserte og standardiserte måleenheter og samtale om resultatene» (after 2. trinn) |
| Hva veier mest? | `K:heavy-light` K-038 | 2 | kept — «Which is heavier?» (k-sorting-tallies-days#4) |
| Sortere og telle hver sort | `K:classify-count-kinds` K-013, K-060 | 2 | kept — «Count each kind» (k-sorting-tallies-days#1) |

### Tallene til 10 (`nok-tallene-til-10`, /tallene-til-10-skolestart)
Uke 5–10 · 11 lessons · 22 økter · økt 17–38 of the year · `weeks` 6

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| En til hver | `K:one-to-one` K-012 | 2 | kept — «One for each + Touch and count» (k-counting-to-10#1, k-counting-to-10#2) |
| Tell og sett ring | `K:count-how-many` K-002, K-007 | 2 | added — KM13241 «bruke tallsymboler, tallord, tegning og konkreter til å representere tall og mengder på ulike måter og oversette mellom de ulike representasjonene» (after 2. trinn) |
| Hvor mange? Et raskt blikk (start på den daglige tallrutinen) | `K:subitize` K-018, K-017 | 2 | kept — «How many? Look fast» (k-counting-to-10#8) |
| Tell og skriv antallet | `K:count-how-many` K-006, K-004 | 2 | kept — «Count and write how many» (k-counting-to-10#4) |
| Lag en mengde med så mange | `K:count-out-n` K-011, K-005 | 2 | kept — «Make a group of that many» (k-counting-to-10#5) |
| Tierrammen: tell i rader | `K:count-how-many` K-024, K-027 | 2 | added — KM13241 «bruke tallsymboler, tallord, tegning og konkreter til å representere tall og mengder på ulike måter og oversette mellom de ulike representasjonene» (after 2. trinn) |
| Skriv tallene 0 til 4 | `K:numeral-formation` K-249, K-251 | 2 | kept — «Write the numbers 0 to 9» (k-counting-to-10#3) |
| Skriv tallene 5 til 9 | `K:numeral-formation` K-250, K-237 | 2 | kept — «Write the numbers 0 to 9» (k-counting-to-10#3) |
| Tell og spor tallene til 10 | `K:numeral-formation` K-252, K-467 | 2 | added — KM13241 «bruke tallsymboler, tallord, tegning og konkreter til å representere tall og mengder på ulike måter og oversette mellom de ulike representasjonene» (after 2. trinn) |
| Like mange, selv om de flyttes | `K:conservation` K-445 | 2 | kept — «Still the same number» (k-counting-to-10#6) |
| Fargelegg etter tall | `K:colour-by-number` K-393, K-266 | 2 | kept — «Color by number» (k-counting-to-10#7) |

### Flere, færre og like mange (`nok-flere-faerre-like-mange`, /flere-faerre-og-like-mange-skolestart)
Uke 10–14 · 8 lessons · 16 økter · økt 39–54 of the year · `weeks` 4

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Lag par: flere, færre eller like mange | `K:compare-groups` K-641 | 2 | kept — «Match them up: more, fewer, or the same» (k-counting-to-10#9) |
| Flere eller færre? | `K:compare-groups` K-008, K-009 | 2 | kept — «More and fewer» (k-counting-to-10#10) |
| Finn like store grupper | `K:compare-groups` K-010 | 2 | added — KM13229 «utforske tall, mengder og telling i lek, natur, billedkunst, musikk og barnelitteratur» (after 2. trinn) |
| Én til, én færre | `K:one-more-one-less` K-443 | 2 | kept — «One more, one less» (k-counting-to-10#11) |
| Hvilket tall er størst? | `K:compare-groups` K-606 | 2 | kept — «Which number is greater?» (k-counting-to-10#12) |
| Gjett først, tell etterpå | `K:estimate` K-029 | 2 | kept — «Take a good guess» (k-sorting-tallies-days#3) |
| Tellestreker | `K:tally-marks` K-014, K-015 | 2 | kept — «Tally marks» (k-sorting-tallies-days#2) |
| Navnet mitt: skriv, tell og sammenlign | `K:compare-groups` K-346 | 2 | added — KM13229 «utforske tall, mengder og telling i lek, natur, billedkunst, musikk og barnelitteratur» (after 2. trinn) |

### Geometriske figurer rundt oss (`nok-geometriske-figurer`, /geometriske-figurer-skolestart)
Uke 14–18 · 9 lessons · 18 økter · økt 55–72 of the year · `weeks` 5

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Hva heter figuren? | `K:shape-naming` K-368, K-265 | 2 | kept — «Name the shape» (k-shapes#1) |
| Figurjakt | `K:scene-search` K-059, K-070 | 2 | kept — «Find every one like it» (k-position-size-patterns#2) |
| Figurer i nærmiljøet | `K:scene-search` K-371 | 2 | added — KM13237 «utforske, tegne og beskrive geometriske figurer fra sitt eget nærmiljø og argumentere for måter å sortere dem på etter egenskaper» (after 2. trinn) |
| Tell sidene og sorter | `K:count-sides` K-075, K-076 | 2 | kept — «Count the sides» (k-shapes#2) |
| Legg figurer av tangrambrikker | `K:compose-shapes` K-358, K-353 | 2 | kept — «Build shapes from pieces» (k-shapes#5) |
| Trekanter og firkanter i tangram | `K:shape-naming` K-359, K-241 | 2 | added — KM13237 «utforske, tegne og beskrive geometriske figurer fra sitt eget nærmiljø og argumentere for måter å sortere dem på etter egenskaper» (after 2. trinn) |
| Flat eller romlig? | `2:flat-or-solid` G2-244 | 2 | kept — «Flat or solid?» (k-shapes#3) |
| Romfigurer rundt oss | `2:solids-in-real-life` K-644, G2-243 | 2 | kept — «Name the solid shapes» (k-shapes#4) |
| Speilbilder | `K:mirror-image` K-063 | 2 | kept — «Mirror pictures» (k-shapes#6) |

### Mønstre og ukedager (`nok-monstre-og-ukedager`, /monstre-og-ukedager-skolestart)
Uke 19–21 · 6 lessons · 12 økter · økt 73–84 of the year · `weeks` 3

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Hva kommer etter? AB- og ABC-mønstre | `K:patterns` K-046, K-047 | 2 | kept — «What comes next?» (k-position-size-patterns#6) |
| AABB-mønstre og mønstre som mangler | `K:patterns` K-048, K-049 | 2 | added — KM13236 «kjenne igjen og beskrive repeterende enheter i mønstre og lage egne mønstre» (after 2. trinn) |
| Mønstre med størrelse og retning | `K:patterns` K-050, K-052 | 2 | added — KM13236 «kjenne igjen og beskrive repeterende enheter i mønstre og lage egne mønstre» (after 2. trinn) |
| Voksende mønstre og figurmønstre | `K:patterns` K-053, K-077 | 2 | added — KM13236 «kjenne igjen og beskrive repeterende enheter i mønstre og lage egne mønstre» (after 2. trinn) |
| Partall og oddetall: lag par | `K:odd-even-pairing` K-016 | 2 | kept — «Odd or even?» (k-putting-together-number-bonds#8) |
| Ukedagene | `K:days-of-week` K-321, K-337 | 2 | kept — «The days of the week» (k-sorting-tallies-days#5) |

### Tallene til 20 (`nok-tallene-til-20`, /tallene-til-20-skolestart)
Uke 22–27 · 11 lessons · 22 økter · økt 85–106 of the year · `weeks` 6

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Skriv tallene 11 til 20 | `K:numeral-formation` K-253 | 2 | kept — «Write the numbers 11 to 20» (k-counting-in-order-to-20#1) |
| Tell og skriv: 11 til 20 | `K:count-how-many` K-640 | 2 | kept — «Count and write how many: up to 20» (k-counting-in-order-to-20#2) |
| Tall som mangler | `K:count-forward-missing` K-019, K-020 | 2 | kept — «Fill in the missing numbers» (k-counting-in-order-to-20#3) |
| Prikk til prikk i tallrekkefølge | `K:dot-to-dot-sequence` K-294, K-295 | 2 | kept — «Connect the dots in order» (k-counting-in-order-to-20#4) |
| Prikk til prikk til 20 | `K:dot-to-dot-sequence` K-285 | 2 | added — KM13230 «telle både framlengs og baklengs, velge ulike startpunkter og ulik differanse og forklare mønstre i tellinger» (after 2. trinn) |
| Fargelegg etter tall: bilder | `K:colour-by-number` K-394 | 2 | added — KM13241 «bruke tallsymboler, tallord, tegning og konkreter til å representere tall og mengder på ulike måter og oversette mellom de ulike representasjonene» (after 2. trinn) |
| Før og etter, telle baklengs | `K:before-after-back` K-021, K-023 | 2 | kept — «Before, after, and counting back» (k-counting-in-order-to-20#5) |
| Tallet i midten og telle baklengs fra 10 | `K:before-after-back` K-022, K-308 | 2 | added — KM13230 «telle både framlengs og baklengs, velge ulike startpunkter og ulik differanse og forklare mønstre i tellinger» (after 2. trinn) |
| Tell videre fra et tall | `K:count-on` K-444 | 2 | kept — «Count on from a number» (k-counting-in-order-to-20#6) |
| Første, andre, tredje | `K:ordinal-position` K-030, K-320 | 2 | kept — «First, second, third» (k-counting-in-order-to-20#7) |
| Hvilken plass? Tell fra begge sider | `K:ordinal-position` K-031, K-336 | 2 | added — KM13241 «bruke tallsymboler, tallord, tegning og konkreter til å representere tall og mengder på ulike måter og oversette mellom de ulike representasjonene» (after 2. trinn) |

### Ti og noen til (`nok-ti-og-noen-til`, /ti-og-noen-til-skolestart)
Uke 27–29 · 5 lessons · 10 økter · økt 107–116 of the year · `weeks` 3

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Ti og noen til | `K:teen-numbers` K-627 | 2 | kept — «Ten and some more» (k-teen-numbers-and-counting-to-100#1) |
| Tall til 20 i to tierrammer | `K:teen-numbers` K-448 | 2 | kept — «Teen numbers on two ten-frames» (k-teen-numbers-and-counting-to-100#2) |
| Tegn tallet i to tierrammer | `K:teen-numbers` K-637 | 2 | kept — «Build and draw a teen number» (k-teen-numbers-and-counting-to-100#3) |
| Ti og hvor mange til? | `K:teen-numbers` K-634 | 2 | kept — «Ten and how many more?» (k-teen-numbers-and-counting-to-100#4) |
| Prikk til prikk: tell videre til 30 | `K:dot-to-dot-sequence` K-296 | 2 | added — KM13230 «telle både framlengs og baklengs, velge ulike startpunkter og ulik differanse og forklare mønstre i tellinger» (after 2. trinn) |

### Legge til og trekke fra (`nok-legge-til-og-trekke-fra`, /legge-til-og-trekke-fra-skolestart)
Uke 30–33 · 7 lessons · 14 økter · økt 117–130 of the year · `weeks` 4

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Hvor mange til sammen? | `K:combine-groups` K-028 | 2 | kept — «How many altogether?» (k-adding-and-taking-away-within-10#1) |
| Ta bort: hvor mange er igjen? | `K:take-away` K-451 | 2 | kept — «Take away: how many are left?» (k-adding-and-taking-away-within-10#2) |
| Regnefortellinger: noen kommer til | `1:word-problems` G1-238 | 2 | kept — «Adding stories: some more come» (k-adding-and-taking-away-within-10#3) |
| Regnefortellinger: noen går bort | `1:word-problems` G1-239 | 2 | kept — «Take-away stories: some go away» (k-adding-and-taking-away-within-10#4) |
| Regnefortellinger: hvor mange i alt? | `1:word-problems` K-643 | 2 | kept — «Put-together stories: how many in all?» (k-adding-and-taking-away-within-10#5) |
| Tegn og løs regnefortellinger | `1:word-problems` K-642 | 2 | added — KM13234 «bruke addisjon og subtraksjon til å lage og løse problemer fra lek og hverdag» (after 2. trinn) |
| Regn og fargelegg: pluss og minus | `K:fact-fluency-colour-code` K-268, K-267 | 2 | kept — «Add and subtract to color» (k-putting-together-number-bonds#6) |

### Tallvenner og tiervenner (`nok-tallvenner`, /tallvenner-og-tiervenner-skolestart)
Uke 33–37 · 8 lessons · 16 økter · økt 131–146 of the year · `weeks` 4

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Femmervenner og tallvenner til 10 | `K:number-bonds-k` K-273, K-274 | 2 | kept — «Number bonds to 5 and to 10» (k-putting-together-number-bonds#1) |
| Del opp 6 og 7 | `K:number-bonds-k` K-636, K-414, K-415 | 2 | kept — «Take apart 6 and 7» (k-putting-together-number-bonds#2) |
| Tallvenner til 8 og 9 | `K:number-bonds-k` K-416, K-417 | 2 | kept — «Take apart 8 and 9» (k-putting-together-number-bonds#3) |
| Tallhus: finn alle måtene | `K:number-bonds-k` K-456, K-638 | 2 | added — KM13241 «bruke tallsymboler, tallord, tegning og konkreter til å representere tall og mengder på ulike måter og oversette mellom de ulike representasjonene» (after 2. trinn) |
| Hvor mange gjemmer seg? | `K:number-bonds-k` K-635, K-454 | 2 | added — KM13234 «bruke addisjon og subtraksjon til å lage og løse problemer fra lek og hverdag» (after 2. trinn) |
| Hvor mange mangler til 10? | `1:make-10` G1-106, K-457 | 2 | kept — «How many more to make 10?» (k-putting-together-number-bonds#4) |
| Tiervenner | `K:number-bonds-k` K-277, K-243 | 2 | kept — «Partners of 10» (k-putting-together-number-bonds#5) |
| Tallvenner: finn det hele | `K:number-bonds-k` K-276 | 2 | added — KM13234 «bruke addisjon og subtraksjon til å lage og løse problemer fra lek og hverdag» (after 2. trinn) |

### English Kindergarten lessons dropped, moved or split

- «What can we measure?» (k-position-size-patterns#5): dropped: no Norwegian page for the point (the lesson had only a tool); measuring length and mass is taught in «Størrelse og plassering» and in 1. trinn
- «Partners that make 20» (k-putting-together-number-bonds#7): moved to 1. trinn: Skolestart stays within 10 for tallvenner; tallvenner til 20 belong with the 1. trinn number range (to 20)
- «Count to 50» (k-teen-numbers-and-counting-to-100#5): moved to 1. trinn: counting beyond 20 is not Skolestart work; 1. trinn counts to 100 around the 100-dagersfest
- «Count to 100 on the hundreds chart» (k-teen-numbers-and-counting-to-100#6): moved to 1. trinn (same reason)
- «Start at any number and count on» (k-teen-numbers-and-counting-to-100#7): moved to 1. trinn (same reason)
- «Count by tens to 100» (k-teen-numbers-and-counting-to-100#8): moved to 1. trinn (same reason)

## 1. trinn (English Grade 1)

8 units, 60 lessons, **145 of 152 økter (95.4 %)**.

| # | Unit | Weeks | Lessons | Økter |
|---|---|---|---|---|
| 1 | Addisjon og subtraksjon til 10 (`no1-addisjon-og-subtraksjon-til-10`) | 1–6 | 9 | 23 |
| 2 | Tallene til 20 og tallinja (`no1-tallene-til-20`) | 6–11 | 8 | 18 |
| 3 | Det dobbelte, tre tall og tallpyramider (`no1-dobling-og-tallpyramider`) | 11–17 | 10 | 25 |
| 4 | Klokka og kalenderen (`no1-klokka-og-kalenderen`) | 17–21 | 7 | 18 |
| 5 | Regnefortellinger til 20 (`no1-regnefortellinger-til-20`) | 22–26 | 8 | 18 |
| 6 | Telle til 100 (`no1-telle-til-100`) | 26–29 | 5 | 12 |
| 7 | Måling og penger (`no1-maling-og-penger`) | 29–32 | 5 | 12 |
| 8 | Figurer, sortering og diagram (`no1-figurer-sortering-diagram`) | 32–37 | 8 | 19 |

### Addisjon og subtraksjon til 10 (`no1-addisjon-og-subtraksjon-til-10`, /addisjon-og-subtraksjon-til-10-1-trinn)
Uke 1–6 · 9 lessons · 23 økter · økt 1–23 of the year · `weeks` 6

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Legg sammen to grupper | `1:add-within-10-models` G1-101, G1-110 | 2 | kept — «Add two groups» (g1-add-subtract-within-10#1) |
| Trill og legg sammen | `1:add-within-10-models` G1-111, G1-102 | 2 | added — KM13234 «bruke addisjon og subtraksjon til å lage og løse problemer fra lek og hverdag» (after 2. trinn) |
| Skriv regnestykket til bildet | `1:write-the-equation` G1-444 | 3 | added — KM13241 «bruke tallsymboler, tallord, tegning og konkreter til å representere tall og mengder på ulike måter og oversette mellom de ulike representasjonene» (after 2. trinn) |
| Strek over og trekk fra | `1:subtract-cross-out` G1-103, G1-104 | 2 | kept — «Take away: how many are left?» (g1-add-subtract-within-10#2) |
| Tiervenner: lag 10 | `1:make-10` G1-106, K-457 | 3 | kept — «Partners that make 10» (g1-add-subtract-within-10#3) |
| Tell videre og tell tilbake på tallinja | `1:count-on-back-hops` G1-116, G1-117 | 3 | kept — «Count on and count back on a number line» (g1-add-subtract-within-10#4) |
| Regnefamilier til 10 | `1:fact-families` G1-219, G1-221 | 3 | kept — «Fact families to 10» (g1-add-subtract-within-10#5) |
| Finn tallet som mangler | `1:missing-number-equations` G1-218, G1-115 | 3 | kept — «Find the missing number» (g1-add-subtract-within-10#6) |
| Hoderegning til 10 (start på den daglige hoderegningen) | `1:fluency-within-20` G1-214 | 2 | kept — «Fact fluency within 10» (g1-add-subtract-within-10#7) |

### Tallene til 20 og tallinja (`no1-tallene-til-20`, /tallene-til-20-og-tallinja-1-trinn)
Uke 6–11 · 8 lessons · 18 økter · økt 24–41 of the year · `weeks` 5

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Tallene 11 til 19: én tier og enere | `1:tens-and-ones` G1-564 | 2 | kept — «Teen numbers: one ten and some ones» (g1-tens-and-ones#1) |
| Tallord til 20 | `1:number-words` G1-223, G1-225 | 2 | kept — «Number words» (g1-tens-and-ones#4) |
| Tallinja til 20 | `1:number-line-placement` G1-275, G1-274 | 3 | kept — «Find a number on the number line» (g1-hundreds-chart-skip-counting#1) |
| Hopp langs tallinja | `1:count-on-back-hops` G1-118, G1-119 | 2 | added — KM13233 «plassere tall på tallinjen og bruke tallinjen i regning og problemløsing» (after 2. trinn) |
| Prikk til prikk: tell baklengs fra 20 | `1:count-on-back-hops` G1-294 | 2 | added — KM13230 «telle både framlengs og baklengs, velge ulike startpunkter og ulik differanse og forklare mønstre i tellinger» (after 2. trinn) |
| Tallvenner til 20 | `K:number-bonds-20` K-275 | 3 | moved in from Kindergarten — «Partners that make 20» (k-putting-together-number-bonds#7) |
| Dagens tall til 20 | `1:number-of-the-day` G1-243, G1-255 | 2 | kept — «Number of the day» (g1-tens-and-ones#6) |
| Større, mindre eller lik? | `1:compare-order-two-digit` G1-114, G1-137 | 2 | kept — «Compare and order two-digit numbers» (g1-tens-and-ones#5) |

### Det dobbelte, tre tall og tallpyramider (`no1-dobling-og-tallpyramider`, /det-dobbelte-tre-tall-og-tallpyramider-1-trinn)
Uke 11–17 · 10 lessons · 25 økter · økt 42–66 of the year · `weeks` 6

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Det dobbelte og halvparten | `1:doubles-halves` G1-287, G1-288 | 3 | kept — «Doubles and halves» (g1-doubles-three-addends-number-walls#1) |
| Først til hel tier | `1:fluency-within-20` G1-439 | 3 | kept — «Make ten to add» (g1-doubles-three-addends-number-walls#3) |
| Bytt plass på tallene | `1:fact-families` G1-562 | 2 | added — KM13235 «bruke kommutative og assosiative egenskaper ved addisjon i hoderegning og skriftlig regning» (after 2. trinn) |
| Tenk addisjon når du subtraherer | `1:fact-families` G1-566 | 2 | kept — «Think addition to subtract» (g1-doubles-three-addends-number-walls#4) |
| Regnefamilier til 20 | `1:fact-families` G1-220, G1-222 | 2 | added — KM13235 «bruke kommutative og assosiative egenskaper ved addisjon i hoderegning og skriftlig regning» (after 2. trinn) |
| Sant eller usant? Likhetstegnet | `1:true-false-equations` G1-443 | 3 | kept — «True or false?» (g1-doubles-three-addends-number-walls#5) |
| Finn tallet som mangler til 20 | `1:missing-number-equations` G1-215 | 2 | added — KM13242 «bruke likhetstegnet som et relasjonelt symbol som viser at to uttrykk har samme verdi» (after 2. trinn) |
| Legg sammen tre tall | `1:add-three-addends` G1-112, G1-445 | 3 | kept — «Add three groups» (g1-doubles-three-addends-number-walls#7) |
| Tallpyramider | `1:number-walls` G1-266, G1-268 | 2 | kept — «Addition pyramids (number walls)» (g1-doubles-three-addends-number-walls#8) |
| Partall og oddetall: tell to og to | `1:odd-even-pairs` G1-370, G1-369 | 3 | kept — «Odd and even numbers» (g1-doubles-three-addends-number-walls#6) |

### Klokka og kalenderen (`no1-klokka-og-kalenderen`, /klokka-og-kalenderen-1-trinn)
Uke 17–21 · 7 lessons · 18 økter · økt 67–84 of the year · `weeks` 5

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Hel time og halv time | `1:time-read` G1-148, G1-149 | 3 | kept — «Tell time to the hour and half hour» (g1-time-calendar-coins#1) |
| Tegn viserne | `1:time-set-hands` G1-233, G1-234 | 3 | kept — «Draw the clock hands» (g1-time-calendar-coins#2) |
| Analog og digital klokke | `1:time-read` G1-150 | 3 | kept — «Match the clocks» (g1-time-calendar-coins#3) |
| Klokka i ord | `1:time-read` G1-477 | 2 | added — KM13238 «beskrive tid ved hjelp av kalender og analog og digital klokke» (after 2. trinn) |
| I går, i dag, i morgen og månedene | `1:days-months-seasons` G1-319, G1-320 | 2 | kept — «Yesterday, today, tomorrow, and the months» (g1-time-calendar-coins#4) |
| Måneden før og etter, ukedagene forkortet | `1:days-months-seasons` G1-321, G1-322 | 2 | added — KM13238 «beskrive tid ved hjelp av kalender og analog og digital klokke» (after 2. trinn) |
| Ordenstall til tiende | `1:ordinal-numbers` G1-315, G1-316 | 3 | kept — «Ordinal numbers to tenth» (g1-time-calendar-coins#5) |

### Regnefortellinger til 20 (`no1-regnefortellinger-til-20`, /regnefortellinger-til-20-1-trinn)
Uke 22–26 · 8 lessons · 18 økter · økt 85–102 of the year · `weeks` 5

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Regnefortellinger til 10 | `1:word-problems` G1-240, G1-238 | 3 | kept — «Word problems within 10» (g1-story-problems-within-20#1) |
| Regnefortellinger med bilder | `1:word-problems` G1-213, G1-241 | 2 | added — KM13234 «bruke addisjon og subtraksjon til å lage og løse problemer fra lek og hverdag» (after 2. trinn) |
| Hvilken del mangler? | `1:word-problems` G1-567 | 2 | kept — «Find the missing part» (g1-story-problems-within-20#2) |
| Hva skjedde i midten? | `1:word-problems` G1-568 | 2 | kept — «What happened in the middle?» (g1-story-problems-within-20#3) |
| Hvor mange flere? Hvor mange færre? | `1:word-problems` G1-511 | 3 | kept — «How many more? How many fewer?» (g1-story-problems-within-20#4) |
| Stavmodeller | `1:bar-model` G1-448 | 2 | added — KM13234 «bruke addisjon og subtraksjon til å lage og løse problemer fra lek og hverdag» (after 2. trinn) |
| Regnefortellinger med tre tall | `1:add-three-addends` G1-570 | 2 | kept — «Stories with three numbers» (g1-story-problems-within-20#5) |
| Lag spørsmålet, tegn og regn | `1:word-problems` G1-571, G1-572 | 2 | added — KM13234 «bruke addisjon og subtraksjon til å lage og løse problemer fra lek og hverdag» (after 2. trinn) |

### Telle til 100 (`no1-telle-til-100`, /telle-til-100-1-trinn)
Uke 26–29 · 5 lessons · 12 økter · økt 103–114 of the year · `weeks` 3

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Tallruta til 50 | `1:hundreds-chart` K-633 | 2 | moved in from Kindergarten — «Count to 50» (k-teen-numbers-and-counting-to-100#5) |
| Hundrerruta: tell til 100 | `1:hundreds-chart` G1-129, G1-130 | 3 | moved in from Kindergarten — «Count to 100 on the hundreds chart» (k-teen-numbers-and-counting-to-100#6) |
| Tell videre til 100 | `K:count-forward-missing` K-632 | 2 | moved in from Kindergarten — «Start at any number and count on» (k-teen-numbers-and-counting-to-100#7) |
| Tell med tiere | `1:skip-counting` G1-123 | 2 | moved in from Kindergarten — «Count by tens to 100» (k-teen-numbers-and-counting-to-100#8) |
| Tell med toere og femmere | `1:skip-counting` G1-125, G1-124 | 3 | kept — «Count by tens, fives, and twos» (g1-hundreds-chart-skip-counting#4) |

### Måling og penger (`no1-maling-og-penger`, /maling-og-penger-1-trinn)
Uke 29–32 · 5 lessons · 12 økter · økt 115–126 of the year · `weeks` 3

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Mål med klosser | `1:measure-length-units` G1-139, G1-140 | 3 | kept — «Measure length with squares» (g1-shapes-measuring-graphs#3) |
| Mål uten mellomrom og overlapp | `1:measure-length-units` G1-574 | 2 | kept — «No gaps, no overlaps» (g1-shapes-measuring-graphs#4) |
| Samme lengde, to enheter | `1:measure-length-units` G2-517 | 2 | moved in from Grade 2 — «Same length, two units» (g2-measurement-time-money#2) |
| Telle kroner | `1:coins` G1-228, G1-211 | 3 | kept — «Count coins» (g1-time-calendar-coins#6) |
| Hvilken pung har mest penger? | `1:coins` G1-232, G1-231 | 2 | added — KM13234 «bruke addisjon og subtraksjon til å lage og løse problemer fra lek og hverdag» (after 2. trinn) |

### Figurer, sortering og diagram (`no1-figurer-sortering-diagram`, /figurer-sortering-og-diagram-1-trinn)
Uke 32–37 · 8 lessons · 19 økter · økt 127–145 of the year · `weeks` 5

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Hva gjør en figur til en trekant? | `1:shape-attributes` G1-381, G1-382 | 3 | kept — «What makes a shape that shape?» (g1-shapes-measuring-graphs#1) |
| Gåter om geometriske figurer | `1:shape-attributes` G1-383 | 2 | added — KM13237 «utforske, tegne og beskrive geometriske figurer fra sitt eget nærmiljø og argumentere for måter å sortere dem på etter egenskaper» (after 2. trinn) |
| Tangram | `1:tangram-compose` G1-354, G1-355 | 2 | kept — «Tangram puzzles» (g1-shapes-measuring-graphs#2) |
| Symmetri: tegn den andre halvdelen | `2:symmetry-complete` G1-432 | 2 | moved in from Grade 2 — «Finish the other half» (g2-shapes-solids-symmetry#5) |
| Mønstre: to mangler | `1:patterns-missing` G1-155 | 2 | kept — «Patterns: two are missing» (g1-shapes-measuring-graphs#8) |
| Sorter i tre grupper | `1:sort-three-groups` G1-160 | 2 | kept — «Sort into three groups» (g1-shapes-measuring-graphs#5) |
| Sorter, tell og les bildediagrammet | `1:picture-graphs-sort-count` G1-146, G1-141 | 3 | kept — «Sort, count, and read a picture graph» (g1-shapes-measuring-graphs#6) |
| Les og lag søylediagram | `1:bar-graphs` G1-143, G1-147 | 3 | kept — «Read and make a bar graph» (g1-shapes-measuring-graphs#7) |

### English Grade 1 lessons dropped, moved or split

- «Near doubles» (g1-doubles-three-addends-number-walls#2): moved to 2. trinn and merged with the English grade 2 lesson «Doubles and near doubles» (one lesson, same sheet G1-449)
- «Count the tens: 10 to 90» (g1-tens-and-ones#2): moved to 2. trinn: 1. trinn works to 20; tens to 90 and posisjonssystemet to 100 are the 2. trinn range (KM13232, after 2. trinn)
- «Tens and ones» (g1-tens-and-ones#3): moved to 2. trinn (same reason)
- «Number words» (g1-tens-and-ones#4): split: number words to 20 stay in 1. trinn (G1-223); tens to 100 go to 2. trinn (G1-224)
- «Compare and order two-digit numbers» (g1-tens-and-ones#5): split: «større, mindre eller lik» within 20 stays in 1. trinn; ordering two-digit numbers goes to 2. trinn
- «Number of the day» (g1-tens-and-ones#6): split: «Dagens tall» to 20 stays in 1. trinn; to 99 goes to 2. trinn
- «Find a number on the number line» (g1-hundreds-chart-skip-counting#1): split: the number line to 20 stays in 1. trinn; the number line to 30/50 goes to 2. trinn
- «The hundreds chart» (g1-hundreds-chart-skip-counting#2): moved to 2. trinn: 1. trinn meets the hundreds chart once for counting (moved in from Skolestart); working inside it (puzzle pieces) is 2. trinn
- «1 more, 1 less, 10 more, 10 less» (g1-hundreds-chart-skip-counting#3): moved to 2. trinn: 10 mer / 10 mindre needs the number range to 100
- «Add tens to a number» (g1-adding-within-100#1): moved to 2. trinn: the whole English unit «Adding Within 100» is 2. trinn work in Norway (tallområdet to 100)
- «Subtract tens from tens» (g1-adding-within-100#2): moved to 2. trinn (same reason)
- «Add ones to a two-digit number» (g1-adding-within-100#3): moved to 2. trinn (same reason)
- «Add ones and make a new ten» (g1-adding-within-100#4): moved to 2. trinn (same reason)
- «Add two two-digit numbers: tens with tens, ones with ones» (g1-adding-within-100#5): moved to 2. trinn (same reason); merged with #6 and with the English grade 2 «Add with blocks» into one lesson
- «Add two two-digit numbers and make a new ten» (g1-adding-within-100#6): moved to 2. trinn (same reason); merged with #5
- «Equal shares: fair or not?» (g1-shapes-measuring-graphs#9): moved to 2. trinn: halvparten is taught with halving in 2. trinn; brøk as such is an aim after 5. trinn

## 2. trinn (English Grade 2)

10 units, 64 lessons, **146 of 152 økter (96.1 %)**.

| # | Unit | Weeks | Lessons | Økter |
|---|---|---|---|---|
| 1 | Regnestrategier til 20 (`no2-regnestrategier-til-20`) | 1–4 | 6 | 13 |
| 2 | Tiere og enere: tallene til 100 (`no2-tiere-og-enere`) | 4–7 | 7 | 15 |
| 3 | Hundrerruta og tallinja (`no2-hundrerruta-og-tallinja`) | 8–12 | 8 | 19 |
| 4 | Addisjon og subtraksjon til 100 (`no2-addisjon-og-subtraksjon-til-100`) | 12–18 | 10 | 22 |
| 5 | Regnefortellinger og oppstilling til 100 (`no2-regnefortellinger-til-100`) | 18–20 | 5 | 11 |
| 6 | Klokka, kalenderen og penger (`no2-klokka-kalenderen-penger`) | 21–25 | 8 | 20 |
| 7 | Lengde og masse (`no2-lengde-og-masse`) | 26–28 | 5 | 12 |
| 8 | Figurer, romfigurer og symmetri (`no2-figurer-romfigurer-symmetri`) | 29–32 | 6 | 14 |
| 9 | Tellestreker og diagram (`no2-tellestreker-og-diagram`) | 32–35 | 5 | 11 |
| 10 | Partall, oddetall og halvparten (`no2-partall-oddetall-halvparten`) | 35–37 | 4 | 9 |

### Regnestrategier til 20 (`no2-regnestrategier-til-20`, /regnestrategier-til-20-2-trinn)
Uke 1–4 · 6 lessons · 13 økter · økt 1–13 of the year · `weeks` 3

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Pluss over tieren: summer fra 11 til 18 | `1:fluency-within-20` G1-439 | 2 | kept — «Make ten to add: sums from 11 to 18» (g2-fact-strategies-within-20#1) |
| Det dobbelte og nesten dobbelt | `1:near-doubles` G1-449 | 3 | kept — «Doubles and near doubles (g2) + Near doubles (g1)» (g2-fact-strategies-within-20#2, g1-doubles-three-addends-number-walls#2) |
| Det dobbelte og halvparten til 20 | `1:doubles-halves` G1-296, G1-297 | 2 | added — KM13234 «bruke addisjon og subtraksjon til å lage og løse problemer fra lek og hverdag» (after 2. trinn) |
| Liten oppgave, stor oppgave | `1:fluency-within-20` G1-561 | 2 | added — KM13235 «bruke kommutative og assosiative egenskaper ved addisjon i hoderegning og skriftlig regning» (after 2. trinn) |
| Minus over tieren | `1:fluency-within-20` G1-556 | 2 | kept — «Use ten to subtract» (g2-fact-strategies-within-20#3) |
| Tenk addisjon når du subtraherer (start på den daglige hoderegningen) | `1:fact-families` G1-566, G1-209 | 2 | kept — «Think addition to subtract, and start the daily facts» (g2-fact-strategies-within-20#4) |

### Tiere og enere: tallene til 100 (`no2-tiere-og-enere`, /tiere-og-enere-tallene-til-100-2-trinn)
Uke 4–7 · 7 lessons · 15 økter · økt 14–28 of the year · `weeks` 4

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Bunt ti enere til en tier | `2:bundle-ten-ones` G2-206, G1-560 | 2 | kept — «Bundle ten ones» (g2-place-value-to-1000#1) |
| Tell tierne: 10 til 90 | `1:tens-and-ones` G1-563 | 2 | moved in from Grade 1 — «Count the tens: 10 to 90» (g1-tens-and-ones#2) |
| Tiere og enere | `1:tens-and-ones` G1-120, G1-121 | 2 | moved in from Grade 1 — «Tens and ones» (g1-tens-and-ones#3) |
| Hvor mange tiere? Del opp tallet | `1:tens-and-ones` G1-122, G1-133 | 2 | added — KM13232 «bruke tallsymboler, tallord, tegning og konkreter til å representere posisjonssystemet og oversette mellom de ulike representasjonene» (after 2. trinn) |
| Tallord til 100 | `1:number-words` G1-224, G1-226 | 3 | moved in from Grade 1 — «Number words» (g1-tens-and-ones#4) |
| Minst først og størst først | `1:compare-order-two-digit` G1-135, G1-136 | 2 | moved in from Grade 1 — «Compare and order two-digit numbers» (g1-tens-and-ones#5) |
| Dagens tall til 100 | `1:number-of-the-day` G1-257, G1-256 | 2 | moved in from Grade 1 — «Number of the day» (g1-tens-and-ones#6) |

### Hundrerruta og tallinja (`no2-hundrerruta-og-tallinja`, /hundrerruta-og-tallinja-2-trinn)
Uke 8–12 · 8 lessons · 19 økter · økt 29–47 of the year · `weeks` 5

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Puslebiter fra hundrerruta | `1:hundreds-chart` G1-310, G1-347 | 3 | moved in from Grade 1 — «The hundreds chart» (g1-hundreds-chart-skip-counting#2) |
| 1 mer, 1 mindre, 10 mer, 10 mindre | `1:one-ten-more-less` G1-131, G1-132 | 3 | moved in from Grade 1 — «1 more, 1 less, 10 more, 10 less» (g1-hundreds-chart-skip-counting#3) |
| Hopp i hundrerruta | `2:hundreds-chart-moves` G2-321, G2-322 | 2 | kept — «Jumps on the hundreds chart» (g2-adding-and-subtracting-within-100#2) |
| Hvor langt fra hverandre? | `2:hundreds-chart-moves` G2-323 | 2 | added — KM13239 «lage og følge regler og trinnvise instruksjoner i lek og spill» (after 2. trinn) |
| Les av tallinja til 50 | `1:number-line-placement` G1-276, G1-277 | 2 | moved in from Grade 1 — «Find a number on the number line» (g1-hundreds-chart-skip-counting#1) |
| Tallinja som ikke starter på null | `2:number-line-not-from-zero` G2-305, G2-310 | 3 | kept — «A number line that does not start at zero» (g2-adding-and-subtracting-within-100#1) |
| Fyll ut tallinja | `2:number-line-not-from-zero` G2-395 | 2 | added — KM13233 «plassere tall på tallinjen og bruke tallinjen i regning og problemløsing» (after 2. trinn) |
| Tell med femmere og tiere | `2:skip-count-5-10-100` G2-304, G2-314 | 2 | kept — «Count by fives and tens» (g2-place-value-to-1000#3) |

### Addisjon og subtraksjon til 100 (`no2-addisjon-og-subtraksjon-til-100`, /addisjon-og-subtraksjon-til-100-2-trinn)
Uke 12–18 · 10 lessons · 22 økter · økt 48–69 of the year · `weeks` 6

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Legg til og trekk fra hele tiere | `1:mental-math-to-100` G1-558 | 2 | moved in from Grade 1 — «Add tens to a number» (g1-adding-within-100#1) |
| Tiere minus tiere | `1:mental-math-to-100` G1-565 | 2 | moved in from Grade 1 — «Subtract tens from tens» (g1-adding-within-100#2) |
| Legg til og trekk fra enere | `1:mental-math-to-100` G1-559 | 2 | moved in from Grade 1 — «Add ones to a two-digit number» (g1-adding-within-100#3) |
| Pluss over neste tier | `1:mental-math-to-100` G1-557 | 2 | moved in from Grade 1 — «Add ones and make a new ten» (g1-adding-within-100#4) |
| Den tomme tallinja | `1:open-number-line` G1-438 | 3 | kept — «Jumps on an open number line» (g2-adding-and-subtracting-within-100#3) |
| Pluss og minus på den tomme tallinja | `1:open-number-line` G2-500, G2-501 | 2 | added — KM13233 «plassere tall på tallinjen og bruke tallinjen i regning og problemløsing» (after 2. trinn) |
| Legg sammen tiere og enere hver for seg | `1:mental-math-to-100` G2-504 | 2 | kept — «Add tens and ones, then put them together» (g2-adding-and-subtracting-within-100#4) |
| Legg sammen klossene, også over tieren | `2:add-with-blocks` G2-203, G1-573 | 3 | kept — «Add two two-digit numbers (two g1 lessons) + Add with blocks (g2)» (g1-adding-within-100#5, g1-adding-within-100#6, g2-add-subtract-within-1000#1) |
| Tallpyramider med fire etasjer | `1:number-walls` G1-267, G1-289 | 2 | added — KM13244 «forklare og utforske sammenhenger mellom addisjon og subtraksjon i hoderegning og skriftlig regning» (after 3. trinn) |
| Tallpyramider med tosifrede svar | `2:add-sub-within-100-practice` G2-313 | 2 | kept — «Add and subtract within 100» (g2-adding-and-subtracting-within-100#7) |

### Regnefortellinger og oppstilling til 100 (`no2-regnefortellinger-til-100`, /regnefortellinger-og-oppstilling-til-100-2-trinn)
Uke 18–20 · 5 lessons · 11 økter · økt 70–80 of the year · `weeks` 3

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Regnefortellinger med blokkmodell | `2:two-step-word-problems` G2-509, G2-506 | 2 | kept — «One-step stories with a bar model» (g2-story-problems-within-100#1) |
| Hvor mange var det fra starten? | `2:two-step-word-problems` G2-510 | 2 | kept — «What was there at the start?» (g2-story-problems-within-100#2) |
| Sammenligningsfortellinger | `2:two-step-word-problems` G2-512 | 2 | kept — «Compare stories: more and fewer» (g2-story-problems-within-100#3) |
| Regnefortellinger i to steg | `2:two-step-word-problems` G2-511 | 2 | kept — «Two-step stories» (g2-story-problems-within-100#4) |
| Oppstilt addisjon og subtraksjon | `2:column-method` G2-255, G2-256 | 3 | kept — «Add and subtract vertically» (g2-adding-and-subtracting-within-100#6) |

### Klokka, kalenderen og penger (`no2-klokka-kalenderen-penger`, /klokka-kalenderen-og-penger-2-trinn)
Uke 21–25 · 8 lessons · 20 økter · økt 81–100 of the year · `weeks` 5

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Hva er klokka? Hvert femte minutt | `2:time-5-min-quarter` G2-249 | 3 | kept — «Tell time to the nearest five minutes» (g2-measurement-time-money#6) |
| Kvart over og kvart på | `2:time-5-min-quarter` G2-250 | 2 | kept — «Tell time to the nearest five minutes» (g2-measurement-time-money#6) |
| Tegn viserne: kvart og hvert femte minutt | `1:time-set-hands` G1-235, G1-236 | 2 | added — KM13238 «beskrive tid ved hjelp av kalender og analog og digital klokke» (after 2. trinn) |
| Les kalenderen | `2:calendar` G2-296, G2-297 | 3 | kept — «Read a calendar» (g2-measurement-time-money#7) |
| Telle penger: alle myntene og sedlene | `1:coins` G1-229, G1-230 | 3 | kept — «Count mixed coins» (g2-measurement-time-money#8) |
| Handle: hva koster det til sammen? | `2:shopping-money` G2-291, G2-289 | 3 | kept — «Shopping with money» (g2-measurement-time-money#9) |
| Hvor mye får du igjen? Er det nok? | `2:shopping-money` G2-293, G2-294 | 2 | added — KM13234 «bruke addisjon og subtraksjon til å lage og løse problemer fra lek og hverdag» (after 2. trinn) |
| Betal nøyaktig beløp | `2:shopping-money` G2-472 | 2 | added — KM13234 «bruke addisjon og subtraksjon til å lage og løse problemer fra lek og hverdag» (after 2. trinn) |

### Lengde og masse (`no2-lengde-og-masse`, /lengde-og-masse-2-trinn)
Uke 26–28 · 5 lessons · 12 økter · økt 101–112 of the year · `weeks` 3

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Mål med linjal | `2:measure-with-ruler` G2-235 | 3 | kept — «Measure with a ruler» (g2-measurement-time-money#1) |
| Hvor mye lengre? | `2:compare-lengths` G2-236 | 3 | kept — «How much longer?» (g2-measurement-time-money#4) |
| Regnefortellinger med lengder | `2:compare-lengths` G2-518 | 2 | kept — «Length story problems» (g2-measurement-time-money#5) |
| Skålvekt i gram | `2:mass-grams` G2-261 | 2 | moved in from Grade 3 — «Read a scale in grams» (g3-time-temperature-mass-volume#5) |
| Les av skalaen: små steg | `2:mass-grams` G2-262 | 2 | added — KM13240 «måle lengde og masse i praktiske situasjoner med ikke-standardiserte og standardiserte måleenheter og samtale om resultatene» (after 2. trinn) |

### Figurer, romfigurer og symmetri (`no2-figurer-romfigurer-symmetri`, /figurer-romfigurer-og-symmetri-2-trinn)
Uke 29–32 · 6 lessons · 14 økter · økt 113–126 of the year · `weeks` 4

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Sorter figurer etter sider | `2:2d-attributes` G2-241 | 2 | kept — «Sort shapes by sides» (g2-shapes-solids-symmetry#1) |
| Romfigurer rundt oss | `2:solids-in-real-life` G2-243 | 2 | kept — «Solid shapes around us» (g2-shapes-solids-symmetry#2) |
| Flater, kanter og hjørner | `2:3d-faces-edges-vertices` G2-242, G2-245, G2-246 | 3 | kept — «Faces, edges, and vertices (corners)» (g2-shapes-solids-symmetry#3) |
| Er det en speillinje? | `2:symmetry-line` G2-247, G2-248 | 3 | kept — «Is it a line of symmetry?» (g2-shapes-solids-symmetry#4) |
| Fullfør symmetribildet | `2:symmetry-complete` G2-264, G2-253 | 2 | kept — «Finish the other half» (g2-shapes-solids-symmetry#5) |
| Tangram: hvilken figur står som skyggen? | `2:tangram-orientation` G2-347 | 2 | kept — «Which one matches the shadow?» (g2-shapes-solids-symmetry#6) |

### Tellestreker og diagram (`no2-tellestreker-og-diagram`, /tellestreker-og-diagram-2-trinn)
Uke 32–35 · 5 lessons · 11 økter · økt 127–137 of the year · `weeks` 3

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Fra tellestrek til diagram | `2:bar-graphs` G2-239, G2-237, G1-481 | 3 | kept — «From tally marks to a bar graph» (g2-graphs-and-grids#1) |
| Den høyeste søylen | `1:bar-graphs` G1-144 | 2 | kept — «Make a graph from counts» (g2-graphs-and-grids#2) |
| Les punktdiagrammet | `2:line-plots` G2-240 | 2 | kept — «Read a line plot» (g2-graphs-and-grids#4) |
| Mål og lag et diagram | `2:line-plots` G2-516 | 2 | kept — «Measure and make a line plot» (g2-graphs-and-grids#5) |
| Hvert bilde teller dobbelt | `2:scaled-pictograph` G2-238 | 2 | kept — «Each picture counts as two» (g2-graphs-and-grids#6) |

### Partall, oddetall og halvparten (`no2-partall-oddetall-halvparten`, /partall-oddetall-og-halvparten-2-trinn)
Uke 35–37 · 4 lessons · 9 økter · økt 138–146 of the year · `weeks` 2

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Partall og oddetall | `2:odd-even` G2-351, G2-352 | 3 | kept — «Odd and even with equal parts» (g2-equal-groups-equal-shares#1) |
| Oddetalljakt | `2:odd-even` G2-218 | 2 | added — KM13231 «beskrive og utforske egenskaper ved partall og oddetall» (after 2. trinn) |
| Partall og oddetall: hvilket hus? | `1:odd-even-pairs` G1-351 | 2 | added — KM13231 «beskrive og utforske egenskaper ved partall og oddetall» (after 2. trinn) |
| Halvparten og like deler | `2:equal-shares-shapes` G2-228, G2-232 | 2 | kept — «Equal shares: fair or not? (g1) + Halves, thirds, and fourths (g2)» (g1-shapes-measuring-graphs#9, g2-equal-groups-equal-shares#7) |

### English Grade 2 lessons dropped, moved or split

- «Ten tens make one hundred» (g2-place-value-to-1000#2): moved to 3. trinn: tallområdet to 1000 and hundreds are 3. trinn in Norway
- «Hundreds, tens, and ones» (g2-place-value-to-1000#4): moved to 3. trinn (same reason)
- «Expanded form and the value of a digit» (g2-place-value-to-1000#5): moved to 3. trinn (same reason)
- «Expanded form with a zero» (g2-place-value-to-1000#6): moved to 3. trinn (same reason)
- «Compare and order three-digit numbers» (g2-place-value-to-1000#7): moved to 3. trinn (same reason; ulikhetstegn with three-digit numbers, KM13249 after 3. trinn)
- «100 more, 100 less» (g2-place-value-to-1000#8): moved to 3. trinn (same reason)
- «Subtract and open a ten» (g2-adding-and-subtracting-within-100#5): moved to 3. trinn: subtraction with veksling is written calculation of 3. trinn (KM13243); merged with «Subtract with blocks»
- «Add and subtract within 100» (g2-adding-and-subtracting-within-100#7): split: the number pyramid sheet (G2-313) stays in 2. trinn; the maze G2-393 is titled «3. trinn» on the page, so it opens 3. trinn as the review of plus and minus to 100
- «Add three and four two-digit numbers» (g2-adding-and-subtracting-within-100#8): moved to 3. trinn: column addition of several numbers belongs with written calculation in 3. trinn
- «Why does it work?» (g2-adding-and-subtracting-within-100#9): dropped: no Norwegian page for the point (explaining strategies happens in every lesson's talk)
- «Add with blocks» (g2-add-subtract-within-1000#1): kept in 2. trinn (G2-203 two-digit blocks), merged into «Legg sammen klossene, også over tieren»
- «Add three-digit numbers and make a new ten or hundred» (g2-add-subtract-within-1000#2): moved to 3. trinn: three-digit numbers are 3. trinn
- «Subtract with blocks» (g2-add-subtract-within-1000#3): moved to 3. trinn (same reason)
- «Subtract three-digit numbers with regrouping» (g2-add-subtract-within-1000#4): moved to 3. trinn (same reason)
- «Subtract across zeros» (g2-add-subtract-within-1000#5): moved to 3. trinn (same reason)
- «Same length, two units» (g2-measurement-time-money#2): moved to 1. trinn: comparing two non-standard units belongs with the 1. trinn measuring unit (LK20 after 2. trinn: ikke-standardiserte måleenheter)
- «Estimate, then measure» (g2-measurement-time-money#3): dropped: no Norwegian page for the point (estimating before measuring is part of «Mål med linjal»)
- «Find a square on a grid» (g2-graphs-and-grids#3): moved to 3. trinn: koordinatsystemet is an aim after 3. trinn (KM13251, KM13252)
- «Equal groups» (g2-equal-groups-equal-shares#2): moved to 3. trinn: multiplication starts in 3. trinn (KM13245, KM13247)
- «Rows and columns» (g2-equal-groups-equal-shares#3): moved to 3. trinn (same reason)
- «Rows and columns of squares» (g2-equal-groups-equal-shares#4): moved to 3. trinn (same reason)
- «Count by threes and fours» (g2-equal-groups-equal-shares#5): moved to 3. trinn: counting by threes and fours leads into the 3- and 4-gangen
- «Share fairly and make groups» (g2-equal-groups-equal-shares#6): moved to 3. trinn: division starts in 3. trinn (KM13246)
- «A fraction of a group» (g2-equal-groups-equal-shares#8): dropped: a fraction of a set is brøk, an aim after 5. trinn (KM13266)
- «Finish the other half» (g2-shapes-solids-symmetry#5): split: G1-432 («Symmetri for 1. trinn» on the page) goes to 1. trinn; G2-264 stays in 2. trinn

## 3. trinn (English Grade 3)

11 units, 68 lessons, **147 of 152 økter (96.7 %)**.

| # | Unit | Weeks | Lessons | Økter |
|---|---|---|---|---|
| 1 | Tallene til 1000: plassverdi (`no3-tallene-til-1000`) | 1–4 | 7 | 14 |
| 2 | Addisjon og subtraksjon til 1000 (`no3-addisjon-og-subtraksjon-til-1000`) | 4–7 | 7 | 14 |
| 3 | Avrunding, overslag og likevekt (`no3-avrunding-og-likevekt`) | 8–10 | 6 | 12 |
| 4 | Multiplikasjon: like grupper og rutenett (`no3-multiplikasjon`) | 11–14 | 7 | 15 |
| 5 | Den lille gangetabellen (`no3-gangetabellen`) | 14–18 | 8 | 17 |
| 6 | Divisjon: dele likt og lage grupper (`no3-divisjon`) | 19–21 | 5 | 12 |
| 7 | Regnefortellinger med alle fire regneartene (`no3-regnefortellinger-fire-regnearter`) | 22–23 | 4 | 8 |
| 8 | Klokka og tid (`no3-klokka-og-tid`) | 24–26 | 4 | 10 |
| 9 | Areal og omkrets (`no3-areal-og-omkrets`) | 26–30 | 8 | 17 |
| 10 | Volum, vekt og diagram (`no3-maling-og-diagram`) | 30–34 | 7 | 15 |
| 11 | Vinkler, symmetri og koordinater (`no3-vinkler-symmetri-koordinater`) | 34–37 | 5 | 13 |

### Tallene til 1000: plassverdi (`no3-tallene-til-1000`, /tallene-til-1000-plassverdi-3-trinn)
Uke 1–4 · 7 lessons · 14 økter · økt 1–14 of the year · `weeks` 4

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Repetisjon: pluss og minus til 100 (start på den daglige hoderegningen) | `2:add-sub-within-100-practice` G2-393 | 2 | moved in from Grade 2 — «Add and subtract within 100» (g2-adding-and-subtracting-within-100#7) |
| Ti tiere blir én hundrer | `2:bundle-ten-ones` G2-404 | 2 | moved in from Grade 2 — «Ten tens make one hundred» (g2-place-value-to-1000#2) |
| Hundrere, tiere og enere | `2:read-build-3-digit` G2-222, G2-224 | 2 | moved in from Grade 2 — «Hundreds, tens, and ones» (g2-place-value-to-1000#4) |
| Sifferets verdi | `2:expanded-form-digit-value` G2-223, G2-225 | 2 | moved in from Grade 2 — «Expanded form and the value of a digit» (g2-place-value-to-1000#5) |
| Del opp og sett sammen tall, også med null | `2:expanded-form-digit-value` G2-401 | 2 | moved in from Grade 2 — «Expanded form with a zero» (g2-place-value-to-1000#6) |
| Sammenlign og ordne tresifrede tall | `2:compare-order-3-digit` G2-219, G2-220 | 2 | moved in from Grade 2 — «Compare and order three-digit numbers» (g2-place-value-to-1000#7) |
| 100 mer, 100 mindre | `2:hundred-more-less` G2-226 | 2 | moved in from Grade 2 — «100 more, 100 less» (g2-place-value-to-1000#8) |

### Addisjon og subtraksjon til 1000 (`no3-addisjon-og-subtraksjon-til-1000`, /addisjon-og-subtraksjon-til-1000-3-trinn)
Uke 4–7 · 7 lessons · 14 økter · økt 15–28 of the year · `weeks` 4

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Ta bort klossene og veksle en tier | `2:subtract-with-blocks` G2-205, G2-513 | 2 | moved in from Grade 2 — «Subtract and open a ten + Subtract with blocks» (g2-adding-and-subtracting-within-100#5, g2-add-subtract-within-1000#3) |
| Tresifrede tall i oppstilling | `2:column-method` G2-257, G2-258 | 2 | added — KM13243 «bruke hensiktsmessige strategier for addisjon og subtraksjon til å lage og løse problemer fra lek og hverdag» (after 3. trinn) |
| Tresifret addisjon med tierovergang | `3:column-regrouping` G3-361 | 2 | moved in from Grade 2 — «Add three-digit numbers and make a new ten or hundred» (g2-add-subtract-within-1000#2) |
| Subtraksjon med veksling til 1000 | `2:column-method` G2-502 | 2 | moved in from Grade 2 — «Subtract three-digit numbers with regrouping» (g2-add-subtract-within-1000#4) |
| Subtraksjon med veksling over null | `3:column-regrouping` G3-362 | 2 | moved in from Grade 2 — «Subtract across zeros» (g2-add-subtract-within-1000#5) |
| Legg sammen tre og fire tall | `2:column-method` G2-514 | 2 | moved in from Grade 2 — «Add three and four two-digit numbers» (g2-adding-and-subtracting-within-100#8) |
| Tierovergang: blandet øving | `3:column-regrouping` G3-357, G3-363 | 2 | kept — «Add and subtract with regrouping» (g3-rounding-adding-subtracting#4) |

### Avrunding, overslag og likevekt (`no3-avrunding-og-likevekt`, /avrunding-overslag-og-likevekt-3-trinn)
Uke 8–10 · 6 lessons · 12 økter · økt 29–40 of the year · `weeks` 3

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Avrund til nærmeste tier | `2:round-to-ten` G2-221, G2-346 | 2 | kept — «Round to the nearest ten» (g3-rounding-adding-subtracting#1) |
| Avrund til nærmeste hundrer | `3:rounding` G3-323, G3-388 | 2 | kept — «Round to the nearest hundred» (g3-rounding-adding-subtracting#2) |
| Overslag: rund av og legg sammen | `3:estimate-by-rounding` G3-389 | 2 | kept — «Round, then estimate the sum» (g3-rounding-adding-subtracting#3) |
| Få det i balanse | `3:balance-equations` G3-350 | 2 | kept — «Make it balance» (g3-rounding-adding-subtracting#5) |
| Blir summen partall eller oddetall? | `3:parity-of-sums` G3-386 | 2 | kept — «Is the sum odd or even?» (g3-rounding-adding-subtracting#6) |
| Finn regelen i tallmønsteret | `3:arithmetic-patterns` G3-326, G3-327 | 2 | kept — «Find the rule of a number pattern» (g3-rounding-adding-subtracting#7) |

### Multiplikasjon: like grupper og rutenett (`no3-multiplikasjon`, /multiplikasjon-like-grupper-og-rutenett-3-trinn)
Uke 11–14 · 7 lessons · 15 økter · økt 41–55 of the year · `weeks` 4

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Like grupper: fra pluss til ganger | `2:equal-groups-times` G2-209, G2-210 | 3 | moved in from Grade 2 — «Equal groups» (g2-equal-groups-equal-shares#2) |
| Rader og kolonner | `2:arrays` G2-211, G2-212 | 2 | moved in from Grade 2 — «Rows and columns» (g2-equal-groups-equal-shares#3) |
| Rader og kolonner med kvadrater | `2:arrays` G2-515 | 2 | moved in from Grade 2 — «Rows and columns of squares» (g2-equal-groups-equal-shares#4) |
| Tell med treere og firere | `2:skip-count-3-4` G2-207, G2-208 | 2 | moved in from Grade 2 — «Count by threes and fours» (g2-equal-groups-equal-shares#5) |
| Like grupper og store rutenett | `3:mult-equal-groups` G3-302, G3-301 | 2 | kept — «Multiplication as equal groups» (g3-starting-multiplication#1) |
| Gangehopp på tallinja | `3:mult-number-line` G3-308 | 2 | kept — «Multiplication hops» (g3-starting-multiplication#2) |
| Snu det rundt | `3:commutative` G3-314 | 2 | kept — «Turn the array around» (g3-starting-multiplication#3) |

### Den lille gangetabellen (`no3-gangetabellen`, /den-lille-gangetabellen-3-trinn)
Uke 14–18 · 8 lessons · 17 økter · økt 56–72 of the year · `weeks` 4

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| 2-gangen og 5-gangen (start på den daglige gangetabellen) | `3:times-tables` G3-364, G3-365 | 3 | kept — «Multiplication facts for 2 and 5» (g3-starting-multiplication#4) |
| 10-gangen | `3:times-tables` G3-366 | 2 | kept — «Multiply by multiples of 10 (10-gangen only)» (g3-division#7) |
| 3-gangen og 4-gangen | `3:times-tables` G3-367, G3-368 | 2 | added — KM13248 «bruke kommutative, assosiative og distributive egenskaper ved multiplikasjon i hoderegning og skriftlig regning» (after 3. trinn) |
| Dobling og halvering | `1:doubles-halves` G1-451 | 2 | added — KM13254 «bruke dobling og halvering i hoderegning og skriftlig regning» (after 3. trinn) |
| Lure triks i gangetabellen | `3:commutative` G3-410 | 2 | added — KM13248 «bruke kommutative, assosiative og distributive egenskaper ved multiplikasjon i hoderegning og skriftlig regning» (after 3. trinn) |
| Fyll ut gangetabellen | `3:times-tables` G3-407, G3-358 | 2 | kept — «The facts we still need» (g3-division#4) |
| Del opp et vanskelig gangestykke | `3:times-tables` G3-483 | 2 | kept — «Break a hard fact into two easy ones» (g3-division#5) |
| Tallmaskiner | `3:input-output` G3-328 | 2 | kept — «Number machines» (g3-starting-multiplication#5) |

### Divisjon: dele likt og lage grupper (`no3-divisjon`, /divisjon-dele-likt-og-lage-grupper-3-trinn)
Uke 19–21 · 5 lessons · 12 økter · økt 73–84 of the year · `weeks` 3

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Del likt og lag grupper | `2:share-and-group` G2-216, G2-217 | 3 | moved in from Grade 2 — «Share fairly and make groups» (g2-equal-groups-equal-shares#6) |
| Del det opp | `3:division-sharing` G3-309 | 2 | kept — «Divide by sharing» (g3-division#1) |
| Hopp ned til null | `3:division-repeated-subtraction` G3-310 | 2 | kept — «Divide by hopping back» (g3-division#2) |
| Faktoren som mangler og gangefamilier | `3:mult-div-relationship` G3-312, G3-311 | 2 | kept — «The missing factor and fact families» (g3-division#3) |
| Regnefortellinger med ganging og deling | `3:muldiv-word-problems` G3-371, G3-372, G3-373 | 3 | kept — «Multiplication and division word problems» (g3-story-problems-all-four-operations#1) |

### Regnefortellinger med alle fire regneartene (`no3-regnefortellinger-fire-regnearter`, /regnefortellinger-med-alle-fire-regneartene-3-trinn)
Uke 22–23 · 4 lessons · 8 økter · økt 85–92 of the year · `weeks` 2

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Gange og dele blandet | `3:muldiv-word-problems` G3-376, G3-374 | 2 | added — KM13246 «bruke multiplikasjon og divisjon til å lage og løse problemer fra lek og hverdag» (after 3. trinn) |
| To steg: pluss og minus | `3:two-step-word-problems` G3-485 | 2 | kept — «Two-step stories: add and subtract» (g3-story-problems-all-four-operations#2) |
| To steg: gange og dele | `3:two-step-word-problems` G3-486 | 2 | kept — «Two-step stories: multiply or divide» (g3-story-problems-all-four-operations#3) |
| Regnestykke, overslag og svar | `3:two-step-word-problems` G3-487 | 2 | kept — «A letter for the unknown and an estimate to check the answer» (g3-story-problems-all-four-operations#4) |

### Klokka og tid (`no3-klokka-og-tid`, /klokka-og-tid-3-trinn)
Uke 24–26 · 4 lessons · 10 økter · økt 93–102 of the year · `weeks` 3

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Klokka på minuttet | `3:time-to-minute` G3-354 | 3 | kept — «Tell time to the minute» (g3-time-temperature-mass-volume#1) |
| 12-timersklokka og 24-timersklokka | `3:time-12-24` G3-355 | 3 | added — KM13238 «beskrive tid ved hjelp av kalender og analog og digital klokke» (after 2. trinn) |
| Tegn viserne: blandede klokkeslett | `1:time-set-hands` G1-237, G1-212 | 2 | added — KM13238 «beskrive tid ved hjelp av kalender og analog og digital klokke» (after 2. trinn) |
| Kalenderen: datoer og antall dager | `2:calendar` G2-312, G2-298 | 2 | added — KM13238 «beskrive tid ved hjelp av kalender og analog og digital klokke» (after 2. trinn) |

### Areal og omkrets (`no3-areal-og-omkrets`, /areal-og-omkrets-3-trinn)
Uke 26–30 · 8 lessons · 17 økter · økt 103–119 of the year · `weeks` 4

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Areal: tell rutene | `3:area-model` G3-313 | 3 | kept — «Area: count the squares» (g3-area-perimeter-volume#1) |
| Arealet av rektangelet | `3:area-model` G3-488 | 2 | kept — «Area of a rectangle: multiply the side lengths» (g3-area-perimeter-volume#2) |
| Samme areal, ny form | `3:same-area` G3-338 | 2 | kept — «Same area, different shape» (g3-area-perimeter-volume#3) |
| Arealet av en L-formet figur | `3:area-model` G3-489 | 2 | kept — «Area of an L-shape» (g3-area-perimeter-volume#4) |
| Omkrets: gå rundt kanten | `3:perimeter` G3-337 | 2 | kept — «Perimeter: walk the edge» (g3-area-perimeter-volume#5) |
| Omkrets: finn siden som mangler | `3:perimeter` G3-490 | 2 | kept — «Perimeter: find the missing side» (g3-area-perimeter-volume#6) |
| Samme omkrets, nytt areal | `3:same-perimeter` G3-339 | 2 | kept — «Same perimeter, different area» (g3-area-perimeter-volume#7) |
| Klosstårn: tell kubene | `3:volume-cubes` G3-346 | 2 | kept — «Count the cubes» (g3-area-perimeter-volume#8) |

### Volum, vekt og diagram (`no3-maling-og-diagram`, /volum-vekt-og-diagram-3-trinn)
Uke 30–34 · 7 lessons · 15 økter · økt 120–134 of the year · `weeks` 4

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Les av litermål | `2:read-jugs` G2-260, G2-263 | 3 | kept — «Read a measuring cup» (g3-time-temperature-mass-volume#6) |
| Litermål i desiliter | `2:read-jugs` G2-503 | 2 | added — KM13264 «måle volum i praktiske situasjoner med ikke-standardiserte og standardiserte måleenheter og samtale om resultatene» (after 4. trinn) |
| Litermål og skålvekt | `2:mass-grams` G2-252 | 2 | kept — «Read a scale in grams» (g3-time-temperature-mass-volume#5) |
| Mål i halve centimeter | `3:line-plot-halves` G3-493 | 2 | kept — «Measure to the nearest quarter inch (page: half centimetres)» (g3-shapes-and-data#6) |
| Halvveismerker: punktdiagram | `3:line-plot-halves` G3-335 | 2 | kept — «A line plot with halves» (g3-shapes-and-data#5) |
| Diagram med skala | `3:scaled-graphs` G3-332, G3-333 | 2 | kept — «Graphs with a scale» (g3-shapes-and-data#4) |
| Bygg diagrammet | `3:scaled-graphs` G3-334 | 2 | added — KM13817 «bruke tabeller og figurer til å organisere data, lage forklaringer basert på data og presentere funn» (after 4. trinn); KM13228 «gruppere tall og mengder ut fra egenskaper og reflektere over om dette kan gjøres på flere måter» (after 2. trinn) |

### Vinkler, symmetri og koordinater (`no3-vinkler-symmetri-koordinater`, /vinkler-symmetri-og-koordinater-3-trinn)
Uke 34–37 · 5 lessons · 13 økter · økt 135–147 of the year · `weeks` 3

| Lesson | Point and sheets | Økter | Origin |
|---|---|---|---|
| Rettvinkeljakt | `3:right-angles` G3-341 | 3 | kept — «Right angles» (g3-shapes-and-data#1) |
| Firkanter: er det et rektangel? | `3:classify-quadrilaterals` G3-340 | 3 | kept — «Is it a rectangle?» (g3-shapes-and-data#2) |
| Hvor mange speillinjer? | `3:symmetry` G3-342 | 2 | kept — «How many lines of symmetry?» (g3-shapes-and-data#3) |
| Koordinater i rutenett | `2:grid-coordinates` G2-279, G2-308 | 3 | moved in from Grade 2 — «Find a square on a grid» (g2-graphs-and-grids#3) |
| Koordinater i større rutenett | `2:grid-coordinates` G2-302, G2-303 | 2 | added — KM13251 «eksperimentere med, navngi og plassere punkter i koordinatsystemet» (after 3. trinn); KM13252 «lage og følge regler og trinnvise instruksjoner i lek og spill knyttet til koordinatsystemet» (after 3. trinn) |

### English Grade 3 lessons dropped, moved or split

- «Division with a remainder» (g3-division#6): dropped: division with remainder is left to 4. trinn (KM13257 «ulike divisjonsstrategier», after 4. trinn)
- «How much time passed?» (g3-time-temperature-mass-volume#2): dropped: in Norwegian only one sheet (G3-344) and no tool or activity, so the lesson cannot be built (the unit gate needs two things to hand out); time calculations are an aim after 5. trinn (KM13273)
- «Add and subtract time» (g3-time-temperature-mass-volume#3): dropped: same as above (only G3-356 in Norwegian)
- «Read a thermometer» (g3-time-temperature-mass-volume#4): dropped: temperature is not in Læreplan i matematikk; it is a naturfag aim after 4. trinn (KM13823)
- «Read a scale in grams» (g3-time-temperature-mass-volume#5): split: the gram scale (G2-261) moves to 2. trinn (måle masse, KM13240 after 2. trinn); G2-252 stays in 3. trinn with litermål
- «Equal pieces» (g3-fractions#1): dropped: brøk is an aim after 5. trinn in LK20 (KM13266, KM13267); 3. trinn keeps halving (KM13254)
- «Name and shade a fraction» (g3-fractions#2): dropped (brøk, after 5. trinn)
- «Find the whole» (g3-fractions#3): dropped (brøk, after 5. trinn)
- «Unit fractions on the number line» (g3-fractions#4): dropped (brøk, after 5. trinn)
- «Fractions on a number line» (g3-fractions#5): dropped (brøk, after 5. trinn)
- «Which fraction is greater?» (g3-fractions#6): dropped (brøk, after 5. trinn)
- «Equivalent fractions: different names, same amount» (g3-fractions#7): dropped (brøk, after 5. trinn)
- «Whole numbers as fractions» (g3-fractions#8): dropped (brøk, after 5. trinn; its sheet G3-492 is not published in Norwegian either)
- «A fraction of a group» (g3-fractions#9): dropped (brøk, after 5. trinn)

## LK20 aims not covered, or only partly

Every aim after 2. trinn and after 3. trinn is taught by at least one lesson, except:

- **KM13239** «lage og følge regler og trinnvise instruksjoner i lek og spill» (after 2. trinn) — only partly: «Hopp i hundrerruta» and «Hvor langt fra hverandre?» (2. trinn) follow arrow instructions, and 3. trinn «Koordinater i rutenett» writes codes for a route. There is no Norwegian sheet for step-by-step rules in games (a programming-style point has no page), so it rests on the teacher's own games.

Aims after 4. trinn that 3. trinn only prepares or leaves to 4. trinn (not required in 3. trinn):

- **KM13257** «bruke og forklare ulike divisjonsstrategier» and division with remainder — left to 4. trinn on purpose.
- **KM13256** «… utforske divisjon på ulike måter …» and **KM13258** «… sammenhenger mellom de fire regneartene» — prepared by «Hopp ned til null», «Faktoren som mangler og gangefamilier» and the mixed story problems.
- **KM13260** «lage regneuttrykk til praktiske situasjoner …» — prepared by the story problems («Regnestykke, overslag og svar»), no dedicated sheet.
- **KM13263** «lage algoritmer og uttrykke dem ved bruk av variabler, vilkår og løkker» — no Norwegian page for any point; not covered.

Material published in Norwegian and deliberately not used: probability (G2-507, G2-508, G3-484: chance is an aim after 5. trinn, KM13270), four-digit numbers (G3-325 «Tusenkamp»: beyond the 3. trinn range to 1000), magic squares (G3-349: one sheet, no tool), «Finn feilene» (G1-447), «Hvilken enhet?» (G2-477), «Tegn geometriske figurer på prikkark» (K-372), «Hvor mye tid gikk?» (G3-344) and «Legg til og trekk fra tid» (G3-356): each is the only Norwegian sheet of its point with no tool or activity, so the unit gate would leave the lesson out.

## Total økter

- Skolestart: 146 of 152 (96.1 %), 73 lessons in 9 units.
- 1. trinn: 145 of 152 (95.4 %), 60 lessons in 8 units.
- 2. trinn: 146 of 152 (96.1 %), 64 lessons in 10 units.
- 3. trinn: 147 of 152 (96.7 %), 68 lessons in 11 units.
