# YEAR-ADAPT · fi · Matematiikka and ajattelutaidot (esiopetus, 1.-3. luokka)

Written 2026-12-24 by the Finnish adapting teacher (batch `fi-adapt-math`). Lists: `frontend/content/units/lists/fi-math-k.json`, `fi-math.json`, `fi-thinking.json`. Sources with links: `~/lcs-stage-d/stage-p/fi/adapt-math/SOURCES.md`. No live Finnish units exist yet: everything here is new.

## Counts against the numbers

| Band | Lessons (bar) | existing | sibling | NEEDS | Units | Weeks |
|---|---|---|---|---|---|---|
| Esiopetus, matematiikka | **72** (64) | 50 | 22 | 0 | 12 | 34 |
| 1. luokka, matematiikka | **72** | 57 | 14 | 1 | 12 | 34 |
| 2. luokka, matematiikka | **71** | 54 | 14 | 3 | 14 | 34 |
| 3. luokka, matematiikka | **73** | 44 | 26 | 3 | 14 | 34 |
| 1.-3. luokka together | **216** (186) | 155 | 54 | 7 | 40 | |
| Esiopetus, ajattelutaidot | **7** (6) | 6 | 1 | 0 | 1 | 3 |
| 1.-3. luokka, ajattelutaidot | **20** (14) | 12 | 8 | 0 | 3 | 3 + 3 + 4 |

Every curriculum line of maths 1-2 and 3-6 has at least one lesson, except the two attitude goals (ruled below). A lesson takes about two school hours; grades 1-2 have 7 weekly hours of maths together since 1.8.2025, so 34 weeks leave room for revision and the school's own tests. The thinking units run inside the maths hours (marked weeks).

## How the Finnish year differs from the English and the Nordic one

- **1. luokka** starts with hajotelmat of 5-10 and kymppiparit (the curriculum names "lukujen 1-10 hajotelmat"), stays without kymmenylitys until Christmas, learns kymmenylitys and kymmenalitus in January-March and looks at 0-100 in May. Kello: tasatunnit and puolitunnit only.
- **2. luokka** carries kertotaulut 1-5 and 10 and the beginning of jakolasku (the curriculum: "opetellaan kertotaulut 1-5 ja 10"). The site's times-table points sit in grade 3; the pages are used in grade 2 here on purpose. No allekkainlasku in grade 2: it belongs to 3.-6. luokka. Numbers to 1 000 are one short unit at the end of the year, places and comparison only.
- **3. luokka** carries kertotaulut 6-9, allekkain adding, subtracting and multiplying, jakojäännös, fractions, kymmenesosat, piiri, pinta-ala in squares, minus degrees and numbers to 10 000 (last unit of the spring).
- **Programming** is a unit of its own in every grade, because the curriculum demands it from grade 1: vaiheittaiset toimintaohjeet that are tested; from grade 3 with repeat blocks.
- **Esiopetus** has no written arithmetic in its curriculum: plus and minus signs are never asked for; bonds are hiding games, measuring is done with the body and with blocks, nuolireitti is the first program. Written digits are "taitojensa mukaan".
- Notation: 3 · 4, 12 : 3, 0,5, 3,50 €, 1 000, 12.30, puoli kolme = 2.30. Prices end in 0 or 5 cents (cash is rounded to 5 cents; 1 and 2 cent coins are not used). Litra and desilitra, not millilitres, in grade 2. Unit "snt", not "ct".

## The routine rule

Nine lessons have one worksheet type and no tool or activity (G1-447, G2-477, G3-356, G3-344, K-068, G1-157, G1-158, G3-348, G3-349), and so have some sibling and NEEDS lessons. Every lesson of these lists gets a hands-on routine in its note, as BUILD-UNITS asks; draft and assemble with `--routines`. With it `draft-defs.js` refuses only sibling and NEEDS lessons. (Report mode was run against an empty definition file, because `units/defs/fi.json` does not exist yet: the lead creates it with `{"units":[]}`.)

## Matematiikka · esiopetus · 12 units, 72 lessons, 34 weeks

### 1. fik-ma-sijainti-ja-koko · "Missä ja minkä kokoinen?" · 3 wk (elo–syyskuu) · existing 6, sibling 0, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Päällä, alla, vieressä | K:position-words | K-064, K-066 | ESI …4.16 | existing |
| 2 | Vasen ja oikea, sisällä ja ulkona | K:position-words#vasen-ja-oikea-sisalla-ja-ulkona | K-065, K-067 | ESI …4.16 | existing |
| 3 | Iso ja pieni, korkea ja matala | K:compare-size-extremes | K-032, K-035 | ESI …4.9 | existing |
| 4 | Pitkä ja lyhyt | K:compare-size-extremes#pitka-ja-lyhyt | K-037, K-040 | ESI …4.9 | existing |
| 5 | Pienimmästä suurimpaan | K:order-by-size | K-033, K-034 | ESI …4.9 | existing |
| 6 | Lajittele ja laske | K:classify-count-kinds | K-013, K-060 | ESI …4.4, ESI …4.9 | existing |

### 2. fik-ma-lukumaarat-0-10 · "Lukumäärät 0–10" · 3 wk (syys–lokakuu) · existing 5, sibling 3, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Montako meitä on tänään? | P:how-many-are-we | K-157 | ESI …4.12 | sibling |
| 2 | Yksi jokaiselle | K:one-to-one | K-012 | ESI …4.12, ESI …4.13 | existing |
| 3 | Laske ja etsi luku | K:count-how-many | K-002, K-007 | ESI …4.12 | existing |
| 4 | Liiku ja laske | K:move-and-count | K-088 | ESI …4.14, ESI …4.12 | sibling |
| 5 | Montako? Vilkaise nopeasti | K:subitize | K-018, K-017 | ESI …4.12 | existing |
| 6 | Ota juuri niin monta | K:count-out-n | K-011, K-005 | ESI …4.12 | existing |
| 7 | Yhtä monta, vaikka ne siirretään | K:conservation | K-445 | ESI …4.13 | existing |
| 8 | Nolla: ei yhtään | K:zero | K-129 | ESI …4.12 | sibling |

### 3. fik-ma-enemman-vahemman · "Enemmän, vähemmän, yhtä monta" · 3 wk (loka–marraskuu) · existing 5, sibling 1, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Muodosta parit: kummassa on enemmän? | K:compare-groups | K-641 | ESI …4.13 | existing |
| 2 | Enemmän vai vähemmän? | K:compare-groups#enemman-vai-vahemman | K-008, K-009 | ESI …4.13 | existing |
| 3 | Yhtä monta: kuvia ja nimen kirjaimia | K:compare-groups#yhta-monta-kuvia-ja-nimen-kirjaimia | K-010, K-346 | ESI …4.13 | existing |
| 4 | Yksi lisää, yksi vähemmän | K:one-more-one-less | K-443 | ESI …4.13 | existing |
| 5 | Mikä muuttui? Ennen ja jälkeen | K:find-the-change | K-161 | ESI …4.13, ESI …4.10 | sibling |
| 6 | Arvioi ensin, laske sitten | K:estimate | K-029 | ESI …4.12 | existing |

### 4. fik-ma-muodot-ja-rakentelu · "Muodot ja rakentelu" · 3 wk (marraskuu) · existing 6, sibling 2, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Ympyrä, neliö, kolmio ja suorakulmio | K:shape-naming | K-368, K-265 | ESI …4.18 | existing |
| 2 | Muotojahti: muodot ympärillämme | K:scene-search | K-371, K-070 | ESI …4.18 | existing |
| 3 | Montako sivua kuviolla on? | K:count-sides | K-075, K-076 | ESI …4.16, ESI …4.18 | existing |
| 4 | Tangram: kokoa kuvio paloista | K:compose-shapes | K-358, K-353 | ESI …4.17 | existing |
| 5 | Pallo, kuutio, lieriö ja kartio | 2:solids-in-real-life#pallo-kuutio-lierio-ja-kartio | K-644 | ESI …4.16, ESI …4.18 | existing |
| 6 | Leimaa kappaleella: mikä muoto tulee? | K:faces-of-solids | K-822 | ESI …4.16 | sibling |
| 7 | Rakenna kuvan mukaan | P:build-like-the-picture | K-153 | ESI …4.17 | sibling |
| 8 | Peilikuva | K:mirror-image | K-063 | ESI …4.15 | existing |

### 5. fik-ma-saannot-ja-reitit · "Säännönmukaiset jonot ja nuolireitit" · 3 wk (joulukuu) · existing 4, sibling 2, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Mikä tulee seuraavaksi? | K:patterns | K-046, K-047 | ESI …4.9 | existing |
| 2 | Mikä jonosta puuttuu? | K:patterns#mika-jonosta-puuttuu | K-048, K-049 | ESI …4.9 | existing |
| 3 | Jonot koon ja suunnan mukaan | K:patterns#jonot-koon-ja-suunnan-mukaan | K-050, K-052 | ESI …4.9, ESI …4.16 | existing |
| 4 | Kasvavat jonot ja muotojonot | K:patterns#kasvavat-jonot-ja-muotojonot | K-053, K-077 | ESI …4.9 | existing |
| 5 | Käpy, lehti, käpy, lehti: oma jono | P:nature-pattern-mat | K-154 | ESI …4.9, ESI …4.8 | sibling |
| 6 | Nuolireitti: anna ohje ja testaa se | K:arrow-code-paths | K-958 | ESI …4.16, ESI …4.11 | sibling |

### 6. fik-ma-numerot-ja-lukujono · "Numerot ja lukujono" · 3 wk (tammikuu) · existing 7, sibling 1, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Missä numeroita on? | K:numbers-around-us | K-955 | ESI …4.12, ESI …4.7 | sibling |
| 2 | Numerot 0–4: kirjoitussuunta | K:numeral-formation | K-249, K-467 | ESI …4.12 | existing |
| 3 | Numerot 5–9: kirjoitussuunta | K:numeral-formation#numerot-5-9-kirjoitussuunta | K-250, K-237 | ESI …4.12 | existing |
| 4 | Lukujono 1–10: mikä puuttuu? | K:count-forward-missing#lukujono-1-10-mika-puuttuu | K-019 | ESI …4.14 | existing |
| 5 | Yhdistä pisteet lukujonon mukaan | K:dot-to-dot-sequence | K-294 | ESI …4.14 | existing |
| 6 | Edellinen ja seuraava luku | K:before-after-back | K-021, K-022 | ESI …4.14 | existing |
| 7 | Lähtölaskenta kymmenestä | K:before-after-back#lahtolaskenta-kymmenesta | K-023, K-308 | ESI …4.14 | existing |
| 8 | Ensimmäinen, toinen, kolmas | K:ordinal-position | K-030, K-320 | ESI …4.14, ESI …4.16 | existing |

### 7. fik-ma-piiloleikit · "Piiloleikkejä luvuilla: hajotelmat" · 2 wk (helmikuu) · existing 4, sibling 0, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Kaksi väriä: monta tapaa | K:number-bonds-k#kaksi-varia-monta-tapaa | K-454, K-636 | ESI …4.13, ESI …4.12 | existing |
| 2 | Montako on piilossa? | K:number-bonds-k#montako-on-piilossa | K-635 | ESI …4.13, ESI …4.12 | existing |
| 3 | Lukutalot | K:number-bonds-k#lukutalot | K-456 | ESI …4.13, ESI …4.12 | existing |
| 4 | Montako puuttuu kymmenestä? | 1:make-10#montako-puuttuu-kymmenesta | K-457 | ESI …4.13, ESI …4.12 | existing |

### 8. fik-ma-lisaa-ota-pois-jaa · "Lisää, ota pois ja jaa tasan" · 3 wk (helmi–maaliskuu) · existing 4, sibling 2, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Montako yhteensä? | K:combine-groups | K-028 | ESI …4.13 | existing |
| 2 | Montako jää, kun otetaan pois? | K:take-away | K-451 | ESI …4.13 | existing |
| 3 | Laskutarinat: kuuntele, piirrä ja kerro | 1:word-problems#laskutarinat-kuuntele-piirra-ja-kerro | K-643, K-642 | ESI …4.13, ESI …4.8 | existing |
| 4 | Yksi sinulle, yksi minulle | 2:share-and-group#yksi-sinulle-yksi-minulle | K-639 | ESI …4.5, ESI …4.13 | existing |
| 5 | Kokonainen ja puolikas | K:whole-and-half | K-087 | ESI …4.13 | sibling |
| 6 | Näytä ja kerro, miten ratkaisit | K:explain-how-i-solved | K-821 | ESI …4.8, ESI …4.5 | sibling |

### 9. fik-ma-mittaaminen · "Mittaa keholla ja välineillä" · 3 wk (maaliskuu) · existing 1, sibling 4, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Montako jalanjälkeä? Arvioi ja mittaa | K:estimate-with-hands-and-feet | K-180 | ESI …4.19 | sibling |
| 2 | Mittaa reilusti palikoilla | K:measure-fair | K-956 | ESI …4.19 | sibling |
| 3 | Painava vai kevyt? | K:heavy-light | K-038 | ESI …4.19, ESI …4.9 | existing |
| 4 | Tasapainovaaka | K:weigh-with-a-balance | K-135 | ESI …4.19 | sibling |
| 5 | Mihin mahtuu eniten? | K:compare-capacity | K-727 | ESI …4.19, ESI …4.5 | sibling |

### 10. fik-ma-paiva-viikko-tieto · "Päivä, viikko ja kerätyt tiedot" · 3 wk (huhtikuu) · existing 2, sibling 4, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Aamu, päivä, ilta ja yö | K:my-day | K-886 | ESI …4.21, ESI …4.20 | sibling |
| 2 | Viikonpäivät järjestyksessä | K:days-of-week | K-321, K-337 | ESI …4.20, ESI …4.21 | existing |
| 3 | Kalenteri: montako yötä vielä? | K:simple-calendar | K-137 | ESI …4.20, ESI …4.21 | sibling |
| 4 | Kumpi kestää kauemmin? | K:how-long-does-it-take | K-138 | ESI …4.20, ESI …4.19 | sibling |
| 5 | Tukkimiehen viivat | K:tally-marks | K-014, K-015 | ESI …4.6, ESI …4.12 | existing |
| 6 | Mitä löysimme eniten? Kuvadiagrammi | K:make-a-picture-graph | K-823 | ESI …4.4, ESI …4.6 | sibling |

### 11. fik-ma-luvut-11-20 · "Luvut 11–20" · 3 wk (huhti–toukokuu) · existing 5, sibling 0, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Laske 11–20 | K:count-how-many#laske-11-20 | K-640 | ESI …4.12 | existing |
| 2 | Kymmenen ja vähän lisää | K:teen-numbers | K-627, K-637 | ESI …4.12 | existing |
| 3 | Lukujono 20:een | K:count-forward-missing#lukujono-20-een | K-020 | ESI …4.14 | existing |
| 4 | Yhdistä pisteet 20:een asti | K:dot-to-dot-sequence#yhdista-pisteet-20-een-asti | K-285, K-295 | ESI …4.14 | existing |
| 5 | Jatka laskemista | K:count-on | K-444 | ESI …4.14, ESI …4.13 | existing |

### 12. fik-ma-pelit-ja-kauppa · "Lautapelit ja kauppaleikki" · 2 wk (toukokuu) · existing 1, sibling 3, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Pelilauta: eteen ja taakse | K:moves-on-a-track | K-160 | ESI …4.14, ESI …4.13 | sibling |
| 2 | Parit: jääkö joku yksin? | K:odd-even-pairing | K-016 | ESI …4.13, ESI …4.9 | existing |
| 3 | Noppa ja viivat: mikä luku tuli useimmin? | K:dice-tally-which-more-often | K-181 | ESI …4.6, ESI …4.3 | sibling |
| 4 | Kauppaleikki: maksa tasan | K:pay-with-whole-euros | K-139 | ESI …4.12, ESI …4.13 | sibling |

## Matematiikka · 1. luokka · 12 units, 72 lessons, 34 weeks

### 13. fi1-ma-luvut-0-10-hajotelmat · "Luvut 0–10 ja hajotelmat" · 3 wk (elo–syyskuu) · existing 5, sibling 2, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Numerot 0–9 ruutuvihkoon | 1:write-digits-clearly | G1-988 | MA.1-2.S2, MA.1-2.T5 | sibling |
| 2 | Luvut ympärillämme: leikki, luonto, musiikki ja sadut | 1:numbers-in-play-nature-music | K-168 | MA.1-2.T2, MA.1-2.S2 | sibling |
| 3 | Suurempi, pienempi vai yhtä suuri? Merkit > < = | 1:compare-order-two-digit | G1-114 | MA.1-2.S2, MA.1-2.T5 | existing |
| 4 | Lukujen 5 ja 6 hajotelmat | K:number-bonds-k | K-273, K-414 | MA.1-2.S2 | existing |
| 5 | Lukujen 7 ja 8 hajotelmat | K:number-bonds-k#lukujen-7-ja-8-hajotelmat | K-415, K-416 | MA.1-2.S2 | existing |
| 6 | Luvun 9 hajotelmat ja lukutalot | K:number-bonds-k#luvun-9-hajotelmat-ja-lukutalot | K-417, K-638 | MA.1-2.S2 | existing |
| 7 | Kymppiparit | 1:make-10 | G1-106, G1-427 | MA.1-2.S2 | existing |

### 14. fi1-ma-yhteen-vahennys-0-10 · "Yhteen- ja vähennyslasku 0–10" · 3 wk (syys–lokakuu) · existing 6, sibling 1, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Yhteenlasku kuvista ja dominoista | 1:add-within-10-models | G1-101, G1-110 | MA.1-2.S2, MA.1-2.T7 | existing |
| 2 | Vähennyslasku: ota pois | 1:subtract-cross-out | G1-103, G1-104 | MA.1-2.S2, MA.1-2.T7 | existing |
| 3 | Kirjoita kuvasta lasku | 1:write-the-equation | G1-444 | MA.1-2.T5, MA.1-2.S2 | existing |
| 4 | Nolla laskussa | 1:add-within-10-models#nolla-laskussa | G1-673 | MA.1-2.S2, MA.1-2.T7 | sibling |
| 5 | Hyppää lukusuoralla eteen ja taakse | 1:count-on-back-hops | G1-116, G1-117 | MA.1-2.S2, MA.1-2.T8 | existing |
| 6 | Laskuperheet 0–10 | 1:fact-families | G1-219, G1-113 | MA.1-2.T7, MA.1-2.S2 | existing |
| 7 | Puuttuva luku 0–10 | 1:missing-number-equations | G1-218, G1-115 | MA.1-2.S2 | existing |

### 15. fi1-ma-laskutarinat-ja-diagrammit · "Laskutarinat ja pylväsdiagrammi" · 2 wk (lokakuu) · existing 5, sibling 0, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Laskutarinoita luvuilla 0–10 | 1:word-problems | G1-240, G1-213 | MA.1-2.S2, MA.1-2.T4 | existing |
| 2 | Luokittele: mihin ryhmään se kuuluu? | 1:sort-three-groups | G1-160 | MA.1-2.S1 | existing |
| 3 | Lajittele, laske ja lue kuvadiagrammi | 1:picture-graphs-sort-count | G1-146, G1-141 | MA.1-2.S4, MA.1-2.T11 | existing |
| 4 | Pylväsdiagrammi: lue ja väritä | 1:bar-graphs | G1-143, G1-147 | MA.1-2.S4, MA.1-2.T11 | existing |
| 5 | Kysy luokalta ja tee oma diagrammi | 2:bar-graphs | G1-481 | MA.1-2.S4, MA.1-2.T11 | existing |

### 16. fi1-ma-luvut-0-20 · "Luvut 0–20" · 3 wk (marraskuu) · existing 7, sibling 0, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Luvut 11–19: yksi kymmenen ja ykköset | 1:tens-and-ones | G1-564 | MA.1-2.T6, MA.1-2.S2 | existing |
| 2 | Lukusanat 0–20 | 1:number-words | G1-223, G1-227 | MA.1-2.S2 | existing |
| 3 | Lukusuora 0–20 | 1:number-line-placement | G1-275 | MA.1-2.S2, MA.1-2.T6 | existing |
| 4 | Pieni lasku auttaa isoa: 3 + 4 ja 13 + 4 | 1:fluency-within-20 | G1-561 | MA.1-2.T8, MA.1-2.S2 | existing |
| 5 | Laske lukusuoralla 0–20 | 1:count-on-back-hops#laske-lukusuoralla-0-20 | G1-118, G1-119 | MA.1-2.S2, MA.1-2.T8 | existing |
| 6 | Parillinen vai pariton? | 1:odd-even-pairs | G1-370, G1-369 | MA.1-2.S2 | existing |
| 7 | Järjestysluvut: monesko? | 1:ordinal-numbers | G1-315, G1-316 | MA.1-2.S2 | existing |

### 17. fi1-ma-kuviot-ja-kappaleet · "Kuviot, kappaleet ja sijainti" · 3 wk (joulukuu) · existing 2, sibling 3, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Missä se on? Edessä, takana, vasemmalla, oikealla | 1:position-words-in-pictures | G1-989 | MA.1-2.S3 | sibling |
| 2 | Kolmio, neliö, suorakulmio ja ympyrä | 1:shape-attributes | G1-381, G1-383 | MA.1-2.S3, MA.1-2.T9 | existing |
| 3 | Tangram: rakenna kuvioista | 1:tangram-compose | G1-354, G1-355 | MA.1-2.S3, MA.1-2.T9 | existing |
| 4 | Kuutio, suorakulmainen särmiö, pallo, lieriö ja kartio | 1:solids-and-their-faces | G1-914 | MA.1-2.S3 | sibling |
| 5 | Rakenna kuutioista mallin mukaan | 1:build-from-a-model | G1-916 | MA.1-2.S3 | sibling |

### 18. fi1-ma-kymmenylitys · "Kymmenylitys: yhteenlasku 0–20" · 4 wk (tammi–helmikuu) · existing 5, sibling 1, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Tuplat 20:een asti | 1:doubles-halves | G1-287, G1-296 | MA.1-2.S2 | existing |
| 2 | Melkein tuplat | 1:near-doubles | G1-449 | MA.1-2.T8, MA.1-2.S2 | existing |
| 3 | Kymmenylitys: laske ensin kymmeneen | 1:fluency-within-20#kymmenylitys-laske-ensin-kymmeneen | G1-439 | MA.1-2.T8, MA.1-2.S2 | existing |
| 4 | Miten sinä laskit 7 + 8? Vertaa tapoja | 1:fluency-within-20#miten-sina-laskit-7-8-vertaa | G1-674 | MA.1-2.T3, MA.1-2.T8, MA.1-2.S2 | sibling |
| 5 | Vaihda lukujen paikkaa: summa pysyy samana | 1:fact-families#vaihda-lukujen-paikkaa-summa-pysyy-samana | G1-562 | MA.1-2.T7, MA.1-2.S2 | existing |
| 6 | Kolme yhteenlaskettavaa: etsi kymppipari | 1:add-three-addends | G1-445, G1-112 | MA.1-2.S2, MA.1-2.T7 | existing |

### 19. fi1-ma-kymmenalitus · "Vähennyslasku ja kymmenalitus" · 3 wk (helmi–maaliskuu) · existing 6, sibling 1, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Kymmenalitus: ensin takaisin kymmeneen | 1:fluency-within-20#kymmenalitus-ensin-takaisin-kymmeneen | G1-556 | MA.1-2.T8, MA.1-2.S2 | existing |
| 2 | Vähennä yhteenlaskun avulla | 1:fact-families#vahenna-yhteenlaskun-avulla | G1-566 | MA.1-2.T7, MA.1-2.S2 | existing |
| 3 | Erotus: laske ylöspäin | 1:count-on-back-hops#erotus-laske-ylospain | G1-677 | MA.1-2.S2, MA.1-2.T8 | sibling |
| 4 | Puolittaminen 20:een asti | 1:doubles-halves#puolittaminen-20-een-asti | G1-288, G1-297 | MA.1-2.S2 | existing |
| 5 | Laskuperheet 0–20 | 1:fact-families#laskuperheet-0-20 | G1-220, G1-222 | MA.1-2.T7, MA.1-2.S2 | existing |
| 6 | Yhtäsuuruusmerkki: pitääkö lasku paikkansa? | 1:true-false-equations | G1-443 | MA.1-2.T5 | existing |
| 7 | Puuttuva luku 0–20 | 1:missing-number-equations#puuttuva-luku-0-20 | G1-215 | MA.1-2.S2 | existing |

### 20. fi1-ma-sanalliset-tehtavat · "Sanalliset tehtävät 0–20" · 2 wk (maaliskuu) · existing 5, sibling 0, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Mikä osa puuttuu? | 1:word-problems#mika-osa-puuttuu | G1-567 | MA.1-2.S2, MA.1-2.T4 | existing |
| 2 | Mitä välissä tapahtui? | 1:word-problems#mita-valissa-tapahtui | G1-568 | MA.1-2.S2, MA.1-2.T4 | existing |
| 3 | Kuinka monta enemmän, kuinka monta vähemmän? | 1:word-problems#kuinka-monta-enemman-kuinka-monta-vahemman | G1-511 | MA.1-2.S2, MA.1-2.T4 | existing |
| 4 | Keksi kysymys, piirrä ja laske | 1:word-problems#keksi-kysymys-piirra-ja-laske | G1-571, G1-572 | MA.1-2.T3, MA.1-2.T4, MA.1-2.S2 | existing |
| 5 | Tarkista laskut ja korjaa virheet | 1:check-answers | G1-447 | MA.1-2.S2 | existing |

### 21. fi1-ma-kello-ja-kalenteri · "Kello ja kalenteri" · 3 wk (maalis–huhtikuu) · existing 6, sibling 0, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Eilen, tänään, huomenna: viikonpäivät | 1:days-months-seasons | G1-319, G1-322 | MA.1-2.S3 | existing |
| 2 | Vuoden kuukaudet | 1:days-months-seasons#vuoden-kuukaudet | G1-320, G1-321 | MA.1-2.S3 | existing |
| 3 | Tasatunnit | 1:time-read | G1-148 | MA.1-2.S3 | existing |
| 4 | Puolitunnit: puoli kolme on 2.30 | 1:time-read#puolitunnit-puoli-kolme-on-2-30 | G1-149, G1-150 | MA.1-2.S3 | existing |
| 5 | Piirrä kellon viisarit | 1:time-set-hands | G1-233, G1-234 | MA.1-2.S3 | existing |
| 6 | Kellonajat sanoina | 1:time-read#kellonajat-sanoina | G1-477 | MA.1-2.S3 | existing |

### 22. fi1-ma-mittaaminen-ja-raha · "Mittaaminen, eurot ja sentit" · 3 wk (huhtikuu) · existing 2, sibling 5, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Mittaa samoilla esineillä ilman rakoja | 1:measure-length-units | G1-139, G1-574 | MA.1-2.S3, MA.1-2.T10 | existing |
| 2 | Senttimetri: mittaa ja piirrä viivaimella | 1:measure-length-units#senttimetri-mittaa-ja-piirra-viivaimella | G1-910 | MA.1-2.S3, MA.1-2.T10 | sibling |
| 3 | Metri ja senttimetri | 1:metre-and-centimetre | G1-909 | MA.1-2.S3 | sibling |
| 4 | Painavampi, kevyempi vai yhtä painava? | 1:compare-weights | G1-911 | MA.1-2.S3 | sibling |
| 5 | Sentit kukkarossa | 1:coins | G1-211, G1-232 | MA.1-2.S2 | existing |
| 6 | Eurot: kolikot ja setelit | 1:change-money | G1-912 | MA.1-2.S2 | sibling |
| 7 | Kaupassa: maksa ja laske vaihtoraha 20 euroon asti | 2:shopping-money | G1-671 | MA.1-2.S2, MA.1-2.T4 | sibling |

### 23. fi1-ma-luvut-0-100 · "Luvut 0–100" · 3 wk (huhti–toukokuu) · existing 6, sibling 0, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Jatka lukujonoa sataan | K:count-forward-missing | K-632 | MA.1-2.S2 | existing |
| 2 | Satataulu | 1:hundreds-chart | G1-129, K-633 | MA.1-2.S2, MA.1-2.T6 | existing |
| 3 | Täydet kymmenet 10–90 | 1:tens-and-ones#taydet-kymmenet-10-90 | G1-563 | MA.1-2.T6, MA.1-2.S2 | existing |
| 4 | Kymmenet ja ykköset | 1:tens-and-ones#kymmenet-ja-ykkoset | G1-120, G1-121 | MA.1-2.T6, MA.1-2.S2 | existing |
| 5 | Kymmenen ja kahden välein | 1:skip-counting | G1-123, G1-125 | MA.1-2.S2 | existing |
| 6 | Vertaa ja järjestä lukuja | 1:compare-order-two-digit#vertaa-ja-jarjesta-lukuja | G1-137, G1-135 | MA.1-2.S2, MA.1-2.T5 | existing |

### 24. fi1-ma-ohjelmointi · "Ohjelmoinnin alkeet: tarkka ohje" · 2 wk (toukokuu) · existing 2, sibling 1, NEEDS 1

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Anna tarkka ohje, testaa ja korjaa | 1:step-by-step-instructions | fi-math-1 (G1-185) | MA.1-2.T12, MA.1-2.S1 | NEEDS |
| 2 | Ohjaa robotti: eteen, käänny oikealle, käänny vasemmalle | 1:code-a-path | G1-920 | MA.1-2.T12, MA.1-2.S1 | sibling |
| 3 | Aarrejahti: seuraa ohjetta ja kerro reitti | 1:map-key | G1-528, G1-529 | MA.1-2.T12, MA.1-2.S3 | existing |
| 4 | Säännönmukaisuus: mitä jonosta puuttuu? | 1:patterns-missing | G1-155 | MA.1-2.S1 | existing |

## Matematiikka · 2. luokka · 14 units, 71 lessons, 34 weeks

### 25. fi2-ma-kertaus-ja-luvut-0-100 · "Kertaus ja luvut 0–100" · 3 wk (elo–syyskuu) · existing 8, sibling 0, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Päässälaskut 0–20 | 1:fluency-within-20#paassalaskut-0-20 | G1-208, G1-217 | MA.1-2.T8, MA.1-2.S2 | existing |
| 2 | Tuplaa ja puolita: tuplakone | 1:doubles-halves#tuplaa-ja-puolita-tuplakone | G1-271, G1-451 | MA.1-2.S2 | existing |
| 3 | Lukupyramidit | 1:number-walls | G1-267, G1-268 | MA.1-2.S2, MA.1-2.T4 | existing |
| 4 | Niputa kymmeniksi | 2:bundle-ten-ones | G1-560 | MA.1-2.T6, MA.1-2.S2 | existing |
| 5 | Lukusanat sataan asti | 1:number-words#lukusanat-sataan-asti | G1-224, G1-210 | MA.1-2.S2 | existing |
| 6 | Hypyt satataulussa | 2:hundreds-chart-moves | G2-321, G2-322 | MA.1-2.S2, MA.1-2.T6 | existing |
| 7 | Lukusuora, joka ei ala nollasta | 2:number-line-not-from-zero | G2-305, G2-395 | MA.1-2.S2 | existing |
| 8 | Parilliset ja parittomat luvut sataan asti | 2:odd-even | G2-352, G2-218 | MA.1-2.S2 | existing |

### 26. fi2-ma-paassalasku-0-100 · "Yhteen- ja vähennyslasku 0–100" · 3 wk (syys–lokakuu) · existing 6, sibling 1, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Täysien kymmenten lisääminen ja vähentäminen | 1:mental-math-to-100 | G1-558, G1-565 | MA.1-2.T8, MA.1-2.S2 | existing |
| 2 | Parit sataan | 1:bonds-to-100 | G1-440 | MA.1-2.S2, MA.1-2.T8 | sibling |
| 3 | Yhteenlasku seuraavan kymmenen yli | 1:mental-math-to-100#yhteenlasku-seuraavan-kymmenen-yli | G1-557 | MA.1-2.T8, MA.1-2.S2 | existing |
| 4 | Laske tyhjällä lukusuoralla | 1:open-number-line | G2-500, G2-501 | MA.1-2.T8, MA.1-2.S2 | existing |
| 5 | Kymmenet ja ykköset erikseen | 1:mental-math-to-100#kymmenet-ja-ykkoset-erikseen | G2-504 | MA.1-2.T8, MA.1-2.S2 | existing |
| 6 | Kymmenylitys: vaihda kymmenen ykköstä kymmeneksi | 2:add-with-blocks | G1-573, G2-203 | MA.1-2.S2 | existing |
| 7 | Vähennyslasku: riko yksi kymmenen | 2:subtract-with-blocks | G2-513, G2-205 | MA.1-2.S2 | existing |

### 27. fi2-ma-sanalliset-tehtavat · "Sanalliset tehtävät 0–100" · 2 wk (lokakuu) · existing 4, sibling 0, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Palkkimalli auttaa | 2:two-step-word-problems | G2-509 | MA.1-2.T3, MA.1-2.T4, MA.1-2.S2 | existing |
| 2 | Vertaa: kuinka paljon enemmän? | 2:two-step-word-problems#vertaa-kuinka-paljon-enemman | G2-512 | MA.1-2.S2, MA.1-2.T4 | existing |
| 3 | Kaksi vaihetta | 2:two-step-word-problems#kaksi-vaihetta | G2-511, G2-489 | MA.1-2.S2, MA.1-2.T4 | existing |
| 4 | Kysymys, lasku ja vastaus | 2:two-step-word-problems#kysymys-lasku-ja-vastaus | G2-506 | MA.1-2.S2, MA.1-2.T4 | existing |

### 28. fi2-ma-kappaleet-ja-kuviot · "Kappaleet ja tasokuviot" · 2 wk (marraskuu) · existing 2, sibling 2, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Kappaleet ympärillämme | 2:solids-in-real-life | G2-243 | MA.1-2.S3 | existing |
| 2 | Tahkot, särmät ja kärjet | 2:3d-faces-edges-vertices | G2-242, G2-246 | MA.1-2.S3, MA.1-2.T9 | existing |
| 3 | Rakennussuunnitelma kuutioista | 2:cube-buildings-plans | G2-967 | MA.1-2.S3, MA.1-2.T9 | sibling |
| 4 | Piirrä kuviot ruutupaperille | 2:draw-shapes-on-grid | G2-964 | MA.1-2.S3, MA.1-2.T9 | sibling |

### 29. fi2-ma-kertolasku-alkaa · "Kertolasku: kertotaulut 2, 5 ja 10" · 3 wk (marras–joulukuu) · existing 5, sibling 0, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Yhteenlaskusta kertolaskuun | 2:equal-groups-times | G2-209, G2-210 | MA.1-2.S2, MA.1-2.T7 | existing |
| 2 | Rivit ja sarakkeet | 2:arrays | G2-211, G2-212 | MA.1-2.S2, MA.1-2.T7 | existing |
| 3 | Kahden kertotaulu | 3:times-tables | G3-364 | MA.1-2.S2, MA.1-2.T7 | existing |
| 4 | Kymmenen ja viiden kertotaulu | 3:times-tables#kymmenen-ja-viiden-kertotaulu | G3-366, G3-365 | MA.1-2.S2, MA.1-2.T7 | existing |
| 5 | Vaihdannaisuus: 3 · 4 ja 4 · 3 | 3:commutative | G3-314 | MA.1-2.T7, MA.1-2.S2 | existing |

### 30. fi2-ma-taulukot-ja-diagrammit · "Taulukot ja pylväsdiagrammit" · 2 wk (tammikuu) · existing 2, sibling 2, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Tukkimiehen kirjanpidosta pylväsdiagrammiin | 2:bar-graphs#tukkimiehen-kirjanpidosta-pylvasdiagrammiin | G2-239, G2-237 | MA.1-2.S4, MA.1-2.T11 | existing |
| 2 | Taulukko: rivi, sarake ja oma kysymys | 2:chart-words-and-own-questions | G2-940 | MA.1-2.T11, MA.1-2.S4 | sibling |
| 3 | Oma kysely: mitä diagrammi kertoo? | 2:what-the-graph-tells | G2-971 | MA.1-2.T11, MA.1-2.S4 | sibling |
| 4 | Kuvadiagrammi: yksi kuva on kaksi | 2:scaled-pictograph | G2-238 | MA.1-2.T11 | existing |

### 31. fi2-ma-kertotaulut-3-ja-4 · "Kertotaulut 3 ja 4 sekä 1–5 ja 10" · 3 wk (tammi–helmikuu) · existing 4, sibling 1, NEEDS 1

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Lukujonot kolmen ja neljän välein | 2:skip-count-3-4 | G2-207, G2-208 | MA.1-2.S2 | existing |
| 2 | Kolmen kertotaulu | 3:times-tables#kolmen-kertotaulu | G3-367 | MA.1-2.S2, MA.1-2.T7 | existing |
| 3 | Neljän kertotaulu | 3:times-tables#neljan-kertotaulu | G3-368 | MA.1-2.S2, MA.1-2.T7 | existing |
| 4 | Kertoja, kerrottava ja tulo: laskujen sanat | 2:math-vocabulary | G2-973 | MA.1-2.T5 | sibling |
| 5 | Kertotaulut 1–5 ja 10 sekaisin | 2:tables-1-to-5-and-10-mixed | fi-math-2 (G2-145) | MA.1-2.S2, MA.1-2.T8 | NEEDS |
| 6 | Sanallisia kertolaskuja | 3:muldiv-word-problems | G3-371 | MA.1-2.S2, MA.1-2.T4 | existing |

### 32. fi2-ma-jakolasku · "Jakolasku: jaa tasan ja tee ryhmiä" · 3 wk (helmi–maaliskuu) · existing 4, sibling 0, NEEDS 1

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Jaa tasan: montako kukin saa? | 2:share-and-group | G2-216 | MA.1-2.S2 | existing |
| 2 | Montako ryhmää tulee? | 2:share-and-group#montako-ryhmaa-tulee | G2-217 | MA.1-2.S2 | existing |
| 3 | Kerto- ja jakolasku kuuluvat yhteen | 3:mult-div-relationship | G3-311, G3-312 | MA.1-2.T7, MA.1-2.S2 | existing |
| 4 | Sanallisia jakolaskuja | 3:muldiv-word-problems#sanallisia-jakolaskuja | G3-372, G3-373 | MA.1-2.S2, MA.1-2.T4 | existing |
| 5 | Plus, miinus, kerto vai jako? | 2:choose-the-operation | fi-math-3 (G2-146) | MA.1-2.T4, MA.1-2.T5 | NEEDS |

### 33. fi2-ma-murto-osat · "Puolikas, kolmasosa ja neljäsosa" · 2 wk (maaliskuu) · existing 3, sibling 1, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Yhtä suuret osat ja puolikas | 2:equal-shares-shapes | G2-232, G2-228 | MA.1-2.S2 | existing |
| 2 | Kolmasosat ja neljäsosat | 2:equal-shares-shapes#kolmasosat-ja-neljasosat | G2-229, G2-231 | MA.1-2.S2 | existing |
| 3 | Enemmän osia, pienemmät osat | 2:more-parts-smaller-parts | G2-841 | MA.1-2.S2 | sibling |
| 4 | Osa joukosta | 2:fraction-of-a-set | G2-233 | MA.1-2.S2 | existing |

### 34. fi2-ma-kello-ja-aika · "Kello ja ajan kuluminen" · 2 wk (maalis–huhtikuu) · existing 4, sibling 1, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Viisarit: vartit ja viiden minuutin välit | 1:time-set-hands#viisarit-vartit-ja-viiden-minuutin-valit | G1-235, G1-236 | MA.1-2.S3 | existing |
| 2 | Varttia vaille, vartti yli ja muut ajat | 2:time-5-min-quarter | G2-250, G2-249 | MA.1-2.S3 | existing |
| 3 | Kello 8 vai 20? Aamun ja illan ajat | 3:time-12-24 | G3-355 | MA.1-2.S3 | existing |
| 4 | Kalenterin lukeminen | 2:calendar | G2-277, G2-298 | MA.1-2.S3 | existing |
| 5 | Kuinka kauan se kestää? | 3:elapsed-duration | G2-633 | MA.1-2.S3 | sibling |

### 35. fi2-ma-pituus-massa-tilavuus · "Pituus, massa ja tilavuus" · 3 wk (huhtikuu) · existing 4, sibling 2, NEEDS 1

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Metri ja senttimetri: arvioi ja mittaa | 2:estimate-lengths | G2-637 | MA.1-2.T10, MA.1-2.S3 | sibling |
| 2 | Sanallisia tehtäviä pituuksista | 2:compare-lengths | G2-518 | MA.1-2.S3, MA.1-2.T10 | existing |
| 3 | Kilogramma: punnitse ja vertaa | 2:mass-grams | G2-632 | MA.1-2.S3, MA.1-2.T10 | sibling |
| 4 | Gramma: lue vaaka | 2:mass-grams#gramma-lue-vaaka | G2-261 | MA.1-2.S3, MA.1-2.T10 | existing |
| 5 | Desilitra: lue mitta-astia | 2:read-jugs | G2-503 | MA.1-2.S3, MA.1-2.T10 | existing |
| 6 | Litra ja desilitra keittiössä | 2:litre-and-decilitre | fi-math-4 (G2-147) | MA.1-2.S3, MA.1-2.T10 | NEEDS |
| 7 | Mikä yksikkö sopii? | 2:choose-units | G2-477 | MA.1-2.S3 | existing |

### 36. fi2-ma-raha · "Eurot, sentit ja vaihtoraha" · 2 wk (huhti–toukokuu) · existing 2, sibling 2, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Maksa tasarahalla ja laske ostokset | 2:shopping-money#maksa-tasarahalla-ja-laske-ostokset | G2-472, G2-291 | MA.1-2.S2, MA.1-2.T4 | existing |
| 2 | Riittääkö raha? Paljonko saa takaisin? | 2:shopping-money#riittaako-raha-paljonko-saa-takaisin | G2-293, G2-294 | MA.1-2.S2, MA.1-2.T4 | existing |
| 3 | Setelit ja vaihtoraha | 2:shopping-money#setelit-ja-vaihtoraha | G2-631 | MA.1-2.S2, MA.1-2.T4 | sibling |
| 4 | Eurot ja sentit, tunnit ja minuutit | 2:convert-money-time-units | G2-970 | MA.1-2.S2, MA.1-2.S3 | sibling |

### 37. fi2-ma-luvut-0-1000 · "Luvut 0–1 000" · 2 wk (toukokuu) · existing 4, sibling 0, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Sadat, kymmenet ja ykköset | 2:read-build-3-digit | G2-222, G2-224 | MA.1-2.T6, MA.1-2.S2 | existing |
| 2 | Hajota ja kokoa luku | 2:expanded-form-digit-value | G2-223, G2-401 | MA.1-2.T6, MA.1-2.S2 | existing |
| 3 | Vertaa ja järjestä lukuja tuhanteen asti | 2:compare-order-3-digit | G2-219, G2-220 | MA.1-2.S2 | existing |
| 4 | Sata enemmän, sata vähemmän | 2:hundred-more-less | G2-226 | MA.1-2.S2 | existing |

### 38. fi2-ma-ohjelmointi · "Ohjelmointi: reitti ja virheen etsintä" · 2 wk (toukokuu) · existing 2, sibling 2, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Reitti kartalla: kulje ja kerro | 2:routes-on-a-plan | G2-962 | MA.1-2.S3, MA.1-2.T12 | sibling |
| 2 | Kirjoita robotille ohjelma | 2:program-a-path | G2-167 | MA.1-2.T12, MA.1-2.S1 | sibling |
| 3 | Etsi virhe ohjelmasta | 1:map-key#etsi-virhe-ohjelmasta | G2-505 | MA.1-2.T12, MA.1-2.S1 | existing |
| 4 | Ruudukon kieli: kirjain ja numero | 2:grid-coordinates | G2-279, G2-302 | MA.1-2.S3 | existing |

## Matematiikka · 3. luokka · 14 units, 73 lessons, 34 weeks

### 39. fi3-ma-luvut-0-1000-pyoristaminen · "Luvut 0–1 000 ja pyöristäminen" · 3 wk (elo–syyskuu) · existing 2, sibling 3, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Tuhat: 10 sataa, 100 kymmentä | 3:thousand-bundled | G3-282 | MA.3-6.T8, MA.3-6.S2 | sibling |
| 2 | Lue, kirjoita ja näytä lukuja tuhanteen asti | 3:represent-numbers-to-1000 | G3-283 | MA.3-6.T8, MA.3-6.S2 | sibling |
| 3 | Sadat ja kymmenet päässä | 3:mental-math-hundreds-tens | G3-633 | MA.3-6.T10, MA.3-6.S2 | sibling |
| 4 | Pyöristä lähimpään kymmeneen | 2:round-to-ten | G2-346, G2-221 | MA.3-6.S2 | existing |
| 5 | Pyöristä lähimpään sataan | 3:rounding | G3-388, G3-323 | MA.3-6.S2 | existing |

### 40. fi3-ma-yhteenlasku-allekkain · "Yhteenlasku allekkain" · 2 wk (syyskuu) · existing 4, sibling 1, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Allekkain ilman muistinumeroa | 2:column-method | G2-255, G2-258 | MA.3-6.S2, MA.3-6.T10 | existing |
| 2 | Muistinumero | 3:column-regrouping | G3-359 | MA.3-6.S2, MA.3-6.T10 | existing |
| 3 | Kolminumeroiset luvut allekkain | 3:column-regrouping#kolminumeroiset-luvut-allekkain | G3-361 | MA.3-6.S2, MA.3-6.T10 | existing |
| 4 | Selitä vaiheet ja etsi virhe | 3:explain-written-addition | G3-291 | MA.3-6.T4, MA.3-6.T10, MA.3-6.S2 | sibling |
| 5 | Arvioi summa pyöristämällä | 3:estimate-by-rounding | G3-389 | MA.3-6.S2, MA.3-6.T6 | existing |

### 41. fi3-ma-vahennyslasku-allekkain · "Vähennyslasku allekkain" · 2 wk (lokakuu) · existing 4, sibling 1, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Allekkain ilman lainaamista | 2:column-method#allekkain-ilman-lainaamista | G2-256 | MA.3-6.S2, MA.3-6.T10 | existing |
| 2 | Lainaaminen | 3:column-regrouping#lainaaminen | G3-360 | MA.3-6.S2, MA.3-6.T10 | existing |
| 3 | Lainaaminen nollan yli | 3:column-regrouping#lainaaminen-nollan-yli | G3-362 | MA.3-6.S2, MA.3-6.T10 | existing |
| 4 | Tarkista vastakkaisella laskutoimituksella | 3:check-results | G3-292 | MA.3-6.T6, MA.3-6.T2 | sibling |
| 5 | Kaksivaiheisia tehtäviä lukualueella 0–1 000 | 3:two-step-word-problems | G3-485 | MA.3-6.T5, MA.3-6.T6, MA.3-6.S2 | existing |

### 42. fi3-ma-kertotaulut-6-9 · "Kertotaulut 6–9" · 3 wk (marraskuu) · existing 7, sibling 0, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Kuuden kertotaulu | 3:times-tables#kuuden-kertotaulu | G3-402, G3-482 | MA.3-6.S2, MA.3-6.T10 | existing |
| 2 | Seitsemän kertotaulu | 3:times-tables#seitseman-kertotaulu | G3-403 | MA.3-6.S2, MA.3-6.T10 | existing |
| 3 | Kahdeksan kertotaulu | 3:times-tables#kahdeksan-kertotaulu | G3-404 | MA.3-6.S2, MA.3-6.T10 | existing |
| 4 | Yhdeksän kertotaulu | 3:times-tables#yhdeksan-kertotaulu | G3-405 | MA.3-6.S2, MA.3-6.T10 | existing |
| 5 | Kertotaulun kikkoja | 3:commutative#kertotaulun-kikkoja | G3-410 | MA.3-6.S2, MA.3-6.T10 | existing |
| 6 | Pilko vaikea lasku ja täytä koko kertotaulu | 3:times-tables#pilko-vaikea-lasku-ja-tayta-koko | G3-483, G3-407 | MA.3-6.S2, MA.3-6.T10 | existing |
| 7 | Kerro vai jaa? Sanallisia tehtäviä | 3:muldiv-word-problems#kerro-vai-jaa-sanallisia-tehtavia | G3-375, G3-376 | MA.3-6.S2, MA.3-6.T5 | existing |

### 43. fi3-ma-jakolasku · "Jakolasku ja jakojäännös" · 2 wk (joulukuu) · existing 4, sibling 1, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Jaa tasan tai tee ryhmiä: kaksi tapaa | 3:muldiv-word-problems#jaa-tasan-tai-tee-ryhmia-kaksi | G3-374 | MA.3-6.S2, MA.3-6.T5 | existing |
| 2 | Kerto- ja jakolaskuperheet | 3:mult-div-relationship#kerto-ja-jakolaskuperheet | G3-369 | MA.3-6.S2, MA.3-6.S3, MA.3-6.T2 | existing |
| 3 | Jakojäännös: mitä jää yli? | 3:division-remainder | G3-380, G3-377 | MA.3-6.S2 | existing |
| 4 | Meneekö jako tasan? | 3:division-remainder#meneeko-jako-tasan | G3-382, G3-383 | MA.3-6.S2 | existing |
| 5 | Summa, erotus, tulo ja osamäärä | 3:operation-words | G3-297 | MA.3-6.T7 | sibling |

### 44. fi3-ma-tilastot-ja-todennakoisyys · "Taulukot, diagrammit ja todennäköisyys" · 2 wk (tammikuu) · existing 2, sibling 2, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Pylväsdiagrammin asteikko | 3:scaled-graphs | G3-332, G3-334 | MA.3-6.S5, MA.3-6.T13 | existing |
| 2 | Oma tutkimus: kysymyksestä diagrammiin | 3:scaled-graphs#oma-tutkimus-kysymyksesta-diagrammiin | G3-632 | MA.3-6.S5, MA.3-6.T13 | sibling |
| 3 | Lue ja täydennä taulukko | 3:two-way-table | G3-183 | MA.3-6.T13, MA.3-6.S5 | sibling |
| 4 | Varmaa, mahdollista vai mahdotonta? | 2:chance-certain-possible | G2-507, G2-508 | MA.3-6.S5, MA.3-6.T13 | existing |

### 45. fi3-ma-aika-ja-lampotila · "Aika ja lämpötila" · 2 wk (tammikuu) · existing 4, sibling 1, NEEDS 1

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Kello minuutin tarkkuudella | 3:time-to-minute | G3-354 | MA.3-6.S4 | existing |
| 2 | Lisää ja vähennä aikaa | 3:add-subtract-time | G3-356 | MA.3-6.S4 | existing |
| 3 | Kuinka paljon aikaa kului? | 3:elapsed-duration#kuinka-paljon-aikaa-kului | G3-344 | MA.3-6.S4 | existing |
| 4 | Bussin aikataulu | 3:timetables | G3-850 | MA.3-6.S4, MA.3-6.T13 | sibling |
| 5 | Lue lämpömittari | 3:thermometer | G3-345 | MA.3-6.S4 | existing |
| 6 | Pakkasta vai lämmintä? Nollan alapuolella | 3:temperatures-below-zero | fi-math-6 (G3-196) | MA.3-6.T9, MA.3-6.S2 | NEEDS |

### 46. fi3-ma-kertolasku-allekkain · "Kertolasku allekkain" · 2 wk (helmikuu) · existing 2, sibling 3, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Kerro täysillä kymmenillä | 3:times-tables#kerro-taysilla-kymmenilla | G3-491 | MA.3-6.S2, MA.3-6.T10 | existing |
| 2 | Kerro osissa: 4 · 37 | 3:multiply-in-steps | G3-636 | MA.3-6.T10, MA.3-6.S2 | sibling |
| 3 | Kertolasku allekkain | 3:written-multiplication | G3-989 | MA.3-6.T10, MA.3-6.S2 | sibling |
| 4 | Laskujärjestys: ensin kerto- ja jakolasku | 3:order-of-operations | G3-853 | MA.3-6.T7, MA.3-6.S2 | sibling |
| 5 | Kaksivaiheisia tehtäviä: kerto- ja jakolasku | 3:two-step-word-problems#kaksivaiheisia-tehtavia-kerto-ja-jakolasku | G3-486 | MA.3-6.T5, MA.3-6.T6, MA.3-6.S2 | existing |

### 47. fi3-ma-murtoluvut · "Murtoluvut" · 3 wk (helmi–maaliskuu) · existing 5, sibling 1, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Nimeä ja väritä murtoluku | 3:fraction-unit-build | G3-315, G3-316 | MA.3-6.S2, MA.3-6.T9 | existing |
| 2 | Kumpi murtoluku on suurempi? | 3:compare-fractions | G3-319 | MA.3-6.S2, MA.3-6.T9 | existing |
| 3 | Murtoluvut lukusuoralla | 3:fraction-number-line | G3-406, G3-481 | MA.3-6.S2, MA.3-6.T9 | existing |
| 4 | Yhtä suuret murtoluvut | 3:equivalent-fractions | G3-318, G3-322 | MA.3-6.S2 | existing |
| 5 | Samannimisten murtolukujen yhteen- ja vähennyslasku | 2:fractions-same-denominator | G2-154 | MA.3-6.S2 | sibling |
| 6 | Murto-osa joukosta | 3:fraction-of-set | G3-320 | MA.3-6.S2 | existing |

### 48. fi3-ma-desimaaliluvut-ja-raha · "Kymmenesosat, desimaaliluvut ja raha" · 2 wk (maaliskuu) · existing 0, sibling 3, NEEDS 1

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Kymmenesosat: 3/10 on 0,3 | 3:tenths-and-decimals | fi-math-5 (G3-195) | MA.3-6.S2, MA.3-6.T9, MA.3-6.T2 | NEEDS |
| 2 | Desimaalipilkku hinnoissa ja pituuksissa | 3:comma-notation-money-length | G3-640 | MA.3-6.S2, MA.3-6.T7 | sibling |
| 3 | Hinnat allekkain: pilkku pilkun alle | 3:add-subtract-prices | G3-181 | MA.3-6.S2 | sibling |
| 4 | Riittääkö raha? Arvioi ostokset | 3:estimate-by-rounding#riittaako-raha-arvioi-ostokset | G3-641 | MA.3-6.S2, MA.3-6.T6 | sibling |

### 49. fi3-ma-yksikonmuunnokset · "Mittayksiköt ja yksikönmuunnokset" · 2 wk (huhtikuu) · existing 0, sibling 5, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Millimetri: mittaa ja piirrä tarkasti | 2:measure-with-ruler | G3-638 | MA.3-6.T12, MA.3-6.S4 | sibling |
| 2 | Metri, desimetri, senttimetri ja millimetri | 3:convert-and-order-quantities | G3-176 | MA.3-6.S4, MA.3-6.T12 | sibling |
| 3 | Kuinka pitkä on kilometri? | 3:kilometres-and-metres | G3-639 | MA.3-6.S4, MA.3-6.T12 | sibling |
| 4 | Gramma ja kilogramma: arvioi ja punnitse | 3:weights-benchmarks-weighing | G3-294 | MA.3-6.T12, MA.3-6.S4 | sibling |
| 5 | Litra ja desilitra | 3:litre-decilitre-centilitre | G3-180 | MA.3-6.T12, MA.3-6.S4 | sibling |

### 50. fi3-ma-geometria · "Geometria: jana, kulma, piiri ja pinta-ala" · 4 wk (huhti–toukokuu) · existing 6, sibling 1, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Piste, jana ja suora | 2:lines-parallel-perpendicular | G2-963 | MA.3-6.S4, MA.3-6.T11 | sibling |
| 2 | Suora kulma | 3:right-angles | G3-341 | MA.3-6.S4, MA.3-6.T11 | existing |
| 3 | Nelikulmiot: onko se suorakulmio? | 3:classify-quadrilaterals | G3-340 | MA.3-6.S4, MA.3-6.T11 | existing |
| 4 | Piiri: kierrä kuvion ympäri | 3:perimeter | G3-337 | MA.3-6.S4 | existing |
| 5 | Pinta-ala ruutuina | 3:area-model | G3-313 | MA.3-6.S4 | existing |
| 6 | Symmetria-akselit | 3:symmetry | G3-342 | MA.3-6.S4 | existing |
| 7 | Täydennä symmetrinen kuvio | 2:symmetry-complete | G2-253, G2-264 | MA.3-6.S4 | existing |

### 51. fi3-ma-luvut-0-10000-ja-saannot · "Luvut 0–10 000 ja lukujonojen säännöt" · 3 wk (toukokuu) · existing 4, sibling 1, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Tuhannet, sadat, kymmenet ja ykköset | 3:thousand-bundled#tuhannet-sadat-kymmenet-ja-ykkoset | G3-171 | MA.3-6.T8, MA.3-6.S2 | sibling |
| 2 | Vertaa nelinumeroisia lukuja | 3:compare-4-digit | G3-325 | MA.3-6.T8, MA.3-6.S2 | existing |
| 3 | Lukujonon sääntö | 3:arithmetic-patterns | G3-329, G3-326 | MA.3-6.S3 | existing |
| 4 | Lukukoneet | 3:input-output | G3-328 | MA.3-6.S1, MA.3-6.S3 | existing |
| 5 | Puuttuva luku: molemmat puolet yhtä suuret | 3:balance-equations | G3-350 | MA.3-6.S3, MA.3-6.T7 | existing |

### 52. fi3-ma-ohjelmointi · "Ohjelmointi: komennot, toisto ja virheet" · 2 wk (toukokuu) · existing 0, sibling 3, NEEDS 1

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Ohjelmoi robotti ruudukossa | 3:program-a-sequence | G3-210 | MA.3-6.S1, MA.3-6.T14 | sibling |
| 2 | Lohko-ohjelma ja toisto | 3:block-program-repeat | fi-math-7 (G3-197) | MA.3-6.T14, MA.3-6.S1 | NEEDS |
| 3 | Piirrä ohjeen mukaan ja kirjoita oma ohje | 3:construction-program | G3-182 | MA.3-6.S4, MA.3-6.S1 | sibling |
| 4 | Näytä sama lasku neljällä tavalla | 3:four-representations | G3-008 | MA.3-6.T4, MA.3-6.T7 | sibling |

## Ajattelutaidot · esiopetus · 1 units, 7 lessons, 3 weeks

### 53. fik-aj-eskarin-pulmat · "Katso, vertaa ja päättele" · 3 wk (loka–marraskuu) · existing 6, sibling 1, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Sama vai erilainen? Etsi parit | K:same-different-visual | K-039, K-058 | ESI …4.9, ESI …4.11 | existing |
| 2 | Etsi virheet: mitä kuvasta puuttuu? | K:spot-the-difference | K-397, K-399 | ESI …4.9, ESI …4.11 | existing |
| 3 | Varjot ja piilossa olevat kuvat | K:shadow-closure | K-057, K-069 | ESI …4.15, ESI …4.11 | existing |
| 4 | Mikä katosi? Muistileikki | K:what-is-missing | K-768 | ESI …4.10 | sibling |
| 5 | Löydä tie labyrintin läpi | K:mazes | K-405, K-406 | ESI …4.11, ESI …4.15 | existing |
| 6 | Piirrä mallin mukaan ruudukkoon | K:grid-copy | K-286, K-298 | ESI …4.15, ESI …4.8 | existing |
| 7 | Mikä pala sopii aukkoon? | K:matrix-logic | K-068 | ESI …4.9, ESI …4.11 | existing |

## Ajattelutaidot · 1. luokka · 1 units, 6 lessons, 3 weeks

### 54. fi1-aj-pulmat · "Pulmia ja salakirjoitusta" · 3 wk (marraskuu) · existing 5, sibling 1, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Montako virhettä löydät? | 1:find-the-differences | G1-413, G1-415 | MA.1-2.S1 | existing |
| 2 | Lyhin reitti ja sotkuiset narut | 1:mazes | G1-422, G1-423 | MA.1-2.T4, MA.1-2.S1 | existing |
| 3 | Kuvapulmat: miten kuvat kuuluvat yhteen? | 1:picture-analogies | G1-157 | MA.1-2.S1, MA.1-2.T4 | existing |
| 4 | Kuvasudoku: yksi jokaista | 1:picture-sudoku | G1-158 | MA.1-2.T4, MA.1-2.S1 | existing |
| 5 | Päättele vihjeistä | 1:logic-picture-clues | G1-349 | MA.1-2.T4, MA.1-2.S1 | existing |
| 6 | Salakirjoitus: kuvista kirjaimiksi | 1:secret-code | G1-539 | MA.1-2.S1, MA.1-2.T12 | sibling |

## Ajattelutaidot · 2. luokka · 1 units, 6 lessons, 3 weeks

### 55. fi2-aj-paattely · "Päättele, kokeile ja kerro" · 3 wk (joulukuu) · existing 3, sibling 3, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Etsi virheet ja kerro, mikä on erilaista | 2:find-differences | G2-388, G2-389 | MA.1-2.S1 | existing |
| 2 | Kolme vihjettä, yksi vastaus | 2:logic-grid | G2-319 | MA.1-2.T4, MA.1-2.S1 | existing |
| 3 | Kyllä, ei vai jompikumpi? | 2:logic-grid#kylla-ei-vai-jompikumpi | G2-344, G2-345 | MA.1-2.T4, MA.1-2.S1 | existing |
| 4 | Pipot ja kintaat: löydä kaikki tavat | 2:find-all-combinations | G2-943 | MA.1-2.S1, MA.1-2.T4 | sibling |
| 5 | Arvaa, kokeile ja korjaa | 2:guess-and-check | G2-002 | MA.1-2.T4 | sibling |
| 6 | Mitä voit laskea? Keksi oma tehtävä | 2:ask-and-write-story-problems | G2-961 | MA.1-2.T3, MA.1-2.T4 | sibling |

## Ajattelutaidot · 3. luokka · 1 units, 8 lessons, 4 weeks

### 56. fi3-aj-strategiat · "Päättely ja ratkaisustrategiat" · 4 wk (joulu–tammikuu) · existing 4, sibling 4, NEEDS 0

| # | Lesson | Point | Pages | Line | State |
|---|---|---|---|---|---|
| 1 | Lajittele kahteen ympyrään | 3:two-attribute-sort | G3-353 | MA.3-6.S1 | existing |
| 2 | Päättelypulma kuudella vihjeellä | 3:logic-grids | G3-378, G3-379 | MA.3-6.S1, MA.3-6.T3 | existing |
| 3 | Iso kuvasudoku | 3:latin-square-sudoku | G3-348 | MA.3-6.S1, MA.3-6.T5 | existing |
| 4 | Taikaneliöt | 3:magic-squares | G3-349 | MA.3-6.T5, MA.3-6.S2 | existing |
| 5 | Valitse strategia: piirrä, kokeile, tee taulukko | 3:choose-a-strategy | G3-006 | MA.3-6.T5, MA.3-6.T6 | sibling |
| 6 | Kaikki vaihtoehdot taulukkona ja puuna | 3:count-all-possibilities | G3-646 | MA.3-6.S1, MA.3-6.T5 | sibling |
| 7 | Aina, joskus vai ei koskaan? | 3:always-sometimes-never | G3-007 | MA.3-6.T3 | sibling |
| 8 | Keksi laskusta oma tehtävä | 3:invent-word-problems | G3-290 | MA.3-6.T3, MA.3-6.T4 | sibling |

## English lessons: kept and dropped

199 of the 250 English maths lessons have their teaching point in this year. The other 51:

| English lesson (point) | Decision |
|---|---|
| Name the Coins: Penny … (K:name-the-coins); Inches, Feet, and Centimeters (2:inches-feet-centimeters); Measure to the nearest quarter inch, A line plot with halves (3:line-plot-halves); Read a line plot, Measure and make a line plot (2:line-plots) | dropped: US money, US units, and the line plot with X marks, which Finnish schools do not use |
| Greater Than, Less Than, Equal To (K:compare-numbers-to-20); Add and subtract to color (K:fact-fluency-colour-code); Partners that make 20 (K:number-bonds-20); Color by number | dropped in K: signs and written sums are 1. luokka work; the 1. luokka lessons do them |
| Count and Mark (K:count-and-mark); What can we measure? (K:measurable-attributes); Draw and Build Shapes (K:draw-shapes); Flat or solid? (2:flat-or-solid) | merged: "Laske ja etsi luku", the measuring unit, "Rakenna kuvan mukaan", "Leimaa kappaleella" |
| Quick Looks; Strategies for Facts to 20; Stories for Number Sentences; Number of the day; 1 more, 1 less, 10 more, 10 less; Shapes on Dot Paper; Measure With Two Units | merged into Vertaa tapoja, Laskutarinoita, Satataulu, the shape unit of grade 2 and "Mittaa samoilla esineillä" |
| Count On and Count Back to 120 (1:count-on-back-to-120) | dropped: 1. luokka counts to 100; there is no 120 limit in Finland |
| Count by fives and tens; Greater, Less, and the Open Number Line; Add and subtract within 100; Why does it work?; The Missing Number Can Be Anywhere | merged into the kertotaulu and päässälasku units and the sanalliset tehtävät |
| Story Problems Within 1,000 (grade 2) | moved to 3. luokka ("Kaksivaiheisia tehtäviä lukualueella 0-1 000") |
| Cover It with Unit Squares; Measure Area With Unit Squares; Split a Rectangle; Same area; Same perimeter; Count the cubes | one lesson "Pinta-ala ruutuina" and one "Piiri": more area comes in 4.-5. luokka |
| Sort shapes by sides; Shapes From Clues; Put Shapes Together; Which one matches the shadow? | merged into the shape units of 1. and 2. luokka |
| Is it a line of symmetry? (grade 2) | moved to 3. luokka: symmetry is a line of grades 3-6 |
| Place Value to 100,000 | dropped: 3. luokka goes to 10 000 at the most |
| Is the sum odd or even?; Multiplication as equal groups; Multiplication hops; Times as Many; Divide by sharing; Divide by hopping back | equal groups, sharing and hops are 2. luokka lessons here; "Times as Many" and parity of sums left out |
| Liquid Volume or Weight? | dropped: cups, quarts and ounces; the choice of the unit is "Mikä yksikkö sopii?" |
| Equal pieces; Fractions as Sums of Unit Fractions; Find the whole | equal parts are 2. luokka; the sum of samannimiset murtoluvut is a lesson of its own |
| Faces, Edges, and Vertices (grade 3) | 2. luokka here; the pyramid and the net belong to 4.-6. luokka |

Thinking: of the 20 English thinking lessons 19 have their point here. Dropped: "Draw It with the Grid" (1:grid-copy); drawing on squares is a maths lesson of 2. luokka (G2-964). "What Completes the Puzzle?" is taught with the page "Lajittele kahteen ympyrään" (G3-353), not with the English logic cabinet.

**Added for Finland** (no English lesson): ohjelmointi units in 1.-3. luokka, nuolireitti in esiopetus, hajotelmat in 1. luokka, metri and senttimetri, desilitra and litra, kilogramma, laskujen sanat (summa, erotus, tulo, osamäärä), kello 0-24, bussin aikataulu, kymmenesosat, hinnat allekkain, kertolasku allekkain, laskujärjestys, pakkasasteet, kilometri, varma-mahdollinen-mahdoton, oma tutkimus, muistileikki, tasapainovaaka, vuorokaudenajat.

## Rulings proposed

| Line | Ruling |
|---|---|
| MA.1-2.T1 | An attitude goal (innostus, myönteinen minäkuva, itseluottamus): no single lesson teaches it. It is met by the way every unit works: a playful start, easy, middle and hard sheets of the same task, and a closing talk about what the child now can do. |
| MA.3-6.T1 | The same attitude goal for grades 3-6 (innostus ja kiinnostus, myönteinen minäkuva): served by the three levels and the self-assessment of every unit, not by one worksheet. |

Contents that the 3-6 text puts in 4.-6. luokka and that this year leaves there (their lines have other lessons): koordinaatisto (4. luokka in the municipal plans read; sibling G3-186 is ready when grade 4 comes), keskiarvo and tyyppiarvo, jakokulma, percentages, calculating with negative numbers, scale, circles with a compass, pyramids and nets.

## Crosswalk rows proposed (103)

The rows stand under `crosswalk` in each list file (rel "teaches", reason = the lesson). They are needed because these points were made for other countries and are not read against the Finnish lines yet. fi-c1 writes the ESI rows in parallel: a row that exists already is simply skipped.

| Point | Lines |
|---|---|
| 1:write-digits-clearly | MA.1-2.S2, MA.1-2.T5 |
| 1:position-words-in-pictures | MA.1-2.S3 |
| 1:change-money | MA.1-2.S2 |
| 1:step-by-step-instructions | MA.1-2.T12, MA.1-2.S1 |
| 1:map-key | MA.1-2.T12, MA.1-2.S3, MA.1-2.S1 |
| 2:cube-buildings-plans | MA.1-2.S3, MA.1-2.T9 |
| 2:draw-shapes-on-grid | MA.1-2.S3, MA.1-2.T9 |
| 3:times-tables | MA.1-2.S2, MA.1-2.T7 |
| 3:commutative | MA.1-2.T7, MA.1-2.S2 |
| 2:chart-words-and-own-questions | MA.1-2.T11, MA.1-2.S4 |
| 2:what-the-graph-tells | MA.1-2.T11, MA.1-2.S4 |
| 2:math-vocabulary | MA.1-2.T5 |
| 2:tables-1-to-5-and-10-mixed | MA.1-2.S2, MA.1-2.T8 |
| 3:muldiv-word-problems | MA.1-2.S2, MA.1-2.T4 |
| 3:mult-div-relationship | MA.1-2.T7, MA.1-2.S2 |
| 2:choose-the-operation | MA.1-2.T4, MA.1-2.T5 |
| 2:more-parts-smaller-parts | MA.1-2.S2 |
| 2:estimate-lengths | MA.1-2.T10, MA.1-2.S3 |
| 2:litre-and-decilitre | MA.1-2.S3, MA.1-2.T10 |
| 2:convert-money-time-units | MA.1-2.S2, MA.1-2.S3 |
| 2:routes-on-a-plan | MA.1-2.S3, MA.1-2.T12 |
| 3:thousand-bundled | MA.3-6.T8, MA.3-6.S2 |
| 3:represent-numbers-to-1000 | MA.3-6.T8, MA.3-6.S2 |
| 3:mental-math-hundreds-tens | MA.3-6.T10, MA.3-6.S2 |
| 3:explain-written-addition | MA.3-6.T4, MA.3-6.T10, MA.3-6.S2 |
| 3:check-results | MA.3-6.T6, MA.3-6.T2 |
| 3:operation-words | MA.3-6.T7 |
| 3:time-to-minute | MA.3-6.S4 |
| 3:timetables | MA.3-6.S4, MA.3-6.T13 |
| 3:temperatures-below-zero | MA.3-6.T9, MA.3-6.S2 |
| 3:multiply-in-steps | MA.3-6.T10, MA.3-6.S2 |
| 3:written-multiplication | MA.3-6.T10, MA.3-6.S2 |
| 3:order-of-operations | MA.3-6.T7, MA.3-6.S2 |
| 3:tenths-and-decimals | MA.3-6.S2, MA.3-6.T9, MA.3-6.T2 |
| 3:comma-notation-money-length | MA.3-6.S2, MA.3-6.T7 |
| 2:measure-with-ruler | MA.3-6.T12, MA.3-6.S4 |
| 3:convert-and-order-quantities | MA.3-6.S4, MA.3-6.T12 |
| 3:kilometres-and-metres | MA.3-6.S4, MA.3-6.T12 |
| 3:weights-benchmarks-weighing | MA.3-6.T12, MA.3-6.S4 |
| 2:lines-parallel-perpendicular | MA.3-6.S4, MA.3-6.T11 |
| 3:program-a-sequence | MA.3-6.S1, MA.3-6.T14 |
| 3:block-program-repeat | MA.3-6.T14, MA.3-6.S1 |
| K:find-the-change | ESI.4.3.4.13, ESI.4.3.4.10 |
| K:compose-shapes | ESI.4.3.4.17 |
| K:whole-and-half | ESI.4.3.4.13 |
| K:explain-how-i-solved | ESI.4.3.4.8, ESI.4.3.4.5 |
| K:moves-on-a-track | ESI.4.3.4.14, ESI.4.3.4.13 |
| K:mazes | ESI.4.3.4.11, ESI.4.3.4.15 |
| 1:mazes | MA.1-2.T4, MA.1-2.S1 |
| 1:secret-code | MA.1-2.S1, MA.1-2.T12 |
| 2:find-all-combinations | MA.1-2.S1, MA.1-2.T4 |
| 2:ask-and-write-story-problems | MA.1-2.T3, MA.1-2.T4 |
| 3:count-all-possibilities | MA.3-6.S1, MA.3-6.T5 |
| 3:invent-word-problems | MA.3-6.T3, MA.3-6.T4 |

## NEEDS: seven new pages (reserved: K-176-177, G1-185-189, G2-145-148, G3-195-197)

Used: G1-185, G2-145, G2-146, G2-147, G3-195, G3-196, G3-197. Not needed: K-176, K-177, G1-186-189, G2-148 (existing or sibling pages cover the rest). Points marked * are new. All sums below are checked.

#### fi-math-1 · G1-185 · 1. luokka · 1:step-by-step-instructions* · "Anna tarkka ohje, testaa ja korjaa" · MA.1-2.T12, MA.1-2.S1

- The child puts the steps of an everyday task in order, follows a drawing instruction exactly, finds the step that is missing or wrong, and at last writes an instruction that a friend tests.
- **Easy:** two tasks, four picture steps each, to be numbered 1-4: "Kastele kädet. Ota saippuaa. Pese ja huuhtele. Kuivaa kädet." and "Ota leipä. Levitä voi. Laita juusto päälle. Syö." One instruction to follow: "Piirrä ympyrä. Väritä se punaiseksi."
- **Core:** "Piirrä neliö. Piirrä neliön sisään ympyrä. Piirrä neliön yläpuolelle kolmio." drawn in an empty box; then three instructions beside a finished picture, one line is wrong: draw a line through it and choose the right line from two.
- **Hard:** a path on a 5 × 5 grid (oikealle, vasemmalle, ylös, alas + the number of squares): write the missing commands, then write your own instruction; a friend tests it: "Toimiko ohje? Mitä korjasit?"
- **Facts and answers:** one order only per task (the steps are chosen so that no two can change places). The own instruction has a model answer. No device, no brand.

#### fi-math-2 · G2-145 · 2. luokka · 2:tables-1-to-5-and-10-mixed* · "Kertotaulut 1-5 ja 10 sekaisin" · MA.1-2.S2, MA.1-2.T8

- The child recalls the tables in mixed order, with 1 and 0 as a factor, and finds the missing factor.
- **Easy:** 12 products from the tables 2, 5 and 10 and "1 · 6"; the helping row 5, 10, 15 … is printed.
- **Core:** 16 products, tables 1-5 and 10, among them two with 0 ("0 · 4 = 0", "3 · 0 = 0") and two with 1.
- **Hard:** missing factor ("3 · __ = 12", "__ · 5 = 35") and "Kumpi on suurempi? 4 · 6 vai 5 · 5" (24 and 25).
- **Facts and answers:** the missing factor never stands beside 0 (0 · __ = 0 has every answer). Factors 1-10. The first number is the kertoja: 3 · 4 = 4 + 4 + 4.

#### fi-math-3 · G2-146 · 2. luokka · 2:choose-the-operation* · "Plus, miinus, kerto vai jako?" · MA.1-2.T4, MA.1-2.T5

- The child reads a story, chooses the operation, writes the calculation and the answer.
- **Easy:** four stories, the choice + or · by circling, a picture beside each. **Core:** five stories, all four operations. **Hard:** four stories, one of them in two steps, and an own story to 4 · 5.
- **Example stories:** "Retkellä on 4 pöytää. Joka pöydässä istuu 5 lasta. Kuinka monta lasta retkellä on?" (4 · 5 = 20) · "Aino poimii 18 mustikkaa ja syö niistä 7. Kuinka monta mustikkaa jää?" (18 − 7 = 11) · "12 korvapuustia jaetaan tasan 3 lautaselle. Kuinka monta tulee yhdelle lautaselle?" (12 : 3 = 4) · "Eeli hiihtää aamulla 6 km ja illalla 5 km. Kuinka pitkän matkan hän hiihtää?" (6 + 5 = 11, 11 km) · two steps: "Hyllyllä on 3 laatikkoa, joissa jokaisessa on 10 kynää. Kynistä 4 on rikki. Kuinka monta kynää on ehjiä?" (3 · 10 = 30, 30 − 4 = 26).
- **Facts and answers:** accept 5 + 5 + 5 + 5 for 4 · 5. No signal words that give the operation away ("yhteensä" stands also in a · story). Tables 1-5 and 10 only.

#### fi-math-4 · G2-147 · 2. luokka · 2:litre-and-decilitre* · "Litra ja desilitra keittiössä" · MA.1-2.S3, MA.1-2.T10

- The child learns 1 l = 10 dl with the dl measure of a Finnish kitchen and uses it in a recipe.
- **Easy:** colour the 1 litre jug (scale 1-10 dl) to 3 dl, 5 dl, 10 dl; complete "1 l = __ dl" (10); circle what is about 1 dl, 1 l, 10 l: kahvikuppi, maitotölkki, ämpäri.
- **Core:** 2 l = 20 dl, 30 dl = 3 l, 15 dl = 1 l 5 dl, 1 l 2 dl = 12 dl; compare with < > =: 8 dl < 1 l, 20 dl = 2 l.
- **Hard:** pannukakku: maitoa 8 dl, vehnäjauhoja 4 dl. "Tee kaksi pannukakkua. Paljonko maitoa tarvitset?" (16 dl = 1 l 6 dl) "Riittääkö 2 litraa?" (kyllä, 4 dl jää) and "Kuinka monta 2 dl:n lasillista saat litrasta mehua?" (5).
- **Facts and answers:** no millilitres. The amounts are those of an ordinary oven pancake; eggs, salt and heat are left out of the sums.

#### fi-math-5 · G3-195 · 3. luokka · 3:tenths-and-decimals* · "Kymmenesosat: 3/10 on 0,3" · MA.3-6.S2, MA.3-6.T9, MA.3-6.T2

- The child sees one whole in ten equal parts, names the part as a fraction and as a decimal number and finds it on the number line.
- **Easy:** six bars of ten squares; write 3/10 and 0,3. "Väritä 0,7." **Core:** number line 0-1 with ten steps, six arrows; compare 0,4 < 0,7 and 0,5 = 5/10; "Puolikas on 0,__" (5).
- **Hard:** number line 0-2: 1,3 = 13/10; order 1,1 · 0,9 · 0,2 · 1,0; "Mikä luku on 0,1 suurempi kuin 0,9?" (1).
- **Facts and answers:** decimal comma, read aloud "nolla pilkku kolme". No hundredths. 1,0 and 1 are both right.

#### fi-math-6 · G3-196 · 3. luokka · 3:temperatures-below-zero* · "Pakkasta vai lämmintä? Nollan alapuolella" · MA.3-6.T9, MA.3-6.S4

- The child reads a thermometer on both sides of zero, writes minus degrees, compares them and sees a change.
- **Easy:** five thermometers, scale −20 … 20 with a line for every degree and numbers at the tens; readings at −10, −5, 0, 5, 15; "pakkasta / lämmintä" by circling. **Core:** readings such as −8, −3, 4, −12; "Kumpi on kylmempi, −8 °C vai −3 °C?" (−8 °C); order −12, −3, 0, 4.
- **Hard:** a table of a week in winter with invented readings (ma −4, ti −9, ke −15, to −7, pe 1): coldest day (ke), warmest (pe), "Aamulla on −5 °C. Päivällä on 8 astetta lämpimämpää. Paljonko on päivällä?" (3 °C), "Kuinka monta astetta on −6 °C:n ja 4 °C:n ero?" (10).
- **Facts and answers:** the readings are named as invented; no real town. A true minus sign (−), a space before °C. Counting on the scale, never a rule for negative sums.

#### fi-math-7 · G3-197 · 3. luokka · 3:block-program-repeat* · "Lohko-ohjelma ja toisto" · MA.3-6.T14, MA.3-6.S1

- The child runs a block program on paper, sees what a repeat block does, finds the wrong block and writes a program of her own; the note tells the teacher how to build the same program in the graphical programming environment of the school.
- **Easy:** three programs without repeat (liiku 2 ruutua, käänny oikealle, liiku 3 ruutua): mark the square where the robot stops. **Core:** "toista 4 kertaa: liiku 3 ruutua, käänny oikealle" draws a square: choose the right picture of three; two more programs; one with a wrong block to cross out.
- **Hard:** write a program with repeat for a rectangle 4 × 2: toista 2 kertaa: liiku 4, käänny oikealle, liiku 2, käänny oikealle; "Kuinka monta lohkoa säästit?" (8 commands without the repeat; 4 commands and one repeat block with it: 3 fewer).
- **Facts and answers:** käänny = a quarter turn on the spot. Own neutral block drawing, no look or name of a real product. The own program has a model answer; other right programs are accepted.

## Siblings: 85 types to be made native

Units of 45 minutes, Finnish names (Aino, Eeli, Venla, Onni, Helmi, Leo), sinä to the child, titles with a capital only in the first word. The title of the lesson is the proposed title of the page.

| Type | Made for | Lesson | Point | What must be native |
|---|---|---|---|---|
| K-157 | no sv nl fr | Montako meitä on tänään? | P:how-many-are-we | Finnish names, own group; also needed by the varhaiskasvatus pages (fi-p-pages builds it once) |
| K-088 | no sv nl fr | Liiku ja laske | K:move-and-count | the spoken Finnish sequence yksi, kaksi …; moves: hyppää, taputa, kyykisty |
| K-129 | nl | Nolla: ei yhtään | K:zero | nolla, tyhjä, ei yhtään; lähtölaskenta ends in nolla |
| K-161 | fr | Mikä muuttui? Ennen ja jälkeen | K:find-the-change | things of an eskari room; words lisää / pois |
| K-822 | nl fr en | Leimaa kappaleella: mikä muoto tulee? | K:faces-of-solids | pahvitölkki, noppa, tötterö; tahko is not needed yet, say "pohja" |
| K-153 | no sv nl fr | Rakenna kuvan mukaan | P:build-like-the-picture | edessä, päällä, vieressä; also for fi-p-pages |
| K-154 | no sv nl fr | Käpy, lehti, käpy, lehti: oma jono | P:nature-pattern-mat | käpy, lehti, kivi, tikku of a Finnish forest; also for fi-p-pages |
| K-958 | nl fr de | Nuolireitti: anna ohje ja testaa se | K:arrow-code-paths | arrows and the words ylös, alas, vasemmalle, oikealle; the child gives the order, a friend tests it |
| K-955 | nl de | Missä numeroita on? | K:numbers-around-us | Finnish house number, bus, price in €, phone 112, calendar with ma-su |
| K-087 | sv | Kokonainen ja puolikas | K:whole-and-half | kokonainen, puolikas; leipä, omena, pannukakku |
| K-821 | sv en | Näytä ja kerro, miten ratkaisit | K:explain-how-i-solved | sentence frame "Laskin ensin …, sitten …"; no written calculation asked of all |
| K-180 | nl de | Montako jalanjälkeä? Arvioi ja mittaa | K:estimate-with-hands-and-feet | kädenleveys, jalka; arvio before mittaus |
| K-956 | nl de | Mittaa reilusti palikoilla | K:measure-fair | "ilman rakoja, päästä päähän" |
| K-135 | nl | Tasapainovaaka | K:weigh-with-a-balance | painavampi, kevyempi, yhtä painava |
| K-727 | sv nl | Mihin mahtuu eniten? | K:compare-capacity | ämpäri, muki, kattila; mihin mahtuu eniten |
| K-886 | sv nl fr de en | Aamu, päivä, ilta ja yö | K:my-day | aamu, päivä, ilta, yö; the day of a Finnish eskari (lounas at 11, välipala, ulkoilu) |
| K-137 | nl | Kalenteri: montako yötä vielä? | K:simple-calendar | week from maanantai; yöt to a joulukalenteri or a birthday |
| K-138 | nl fr | Kumpi kestää kauemmin? | K:how-long-does-it-take | kestää kauemmin / vähemmän aikaa; hampaiden pesu, saunominen |
| K-823 | sv nl de en | Mitä löysimme eniten? Kuvadiagrammi | K:make-a-picture-graph | kuvadiagrammi, never "kuvaaja"; found on a forest walk |
| K-160 | fr | Pelilauta: eteen ja taakse | K:moves-on-a-track | board with 20 squares; eteen, taaksepäin; Finnish board game wording ("siirrä nappulaa") |
| K-181 | de | Noppa ja viivat: mikä luku tuli useimmin? | K:dice-tally-which-more-often | tukkimiehen kirjanpito; "useimmin" |
| K-139 | nl | Kauppaleikki: maksa tasan | K:pay-with-whole-euros | whole euros: 1 € and 2 € coins, 5 € note; price tags "3 €" |
| K-768 | no nl fr de en | Mikä katosi? Muistileikki | K:what-is-missing | "Mikä katosi?" memory game; objects of the picture library with sure Finnish nouns |
| G1-988 | de | Numerot 0–9 ruutuvihkoon | 1:write-digits-clearly | ruutuvihko; Finnish forms of 1, 4 and 7 (1 with a short upstroke, 7 without a bar in the first model) |
| K-168 | no | Luvut ympärillämme: leikki, luonto, musiikki ja sadut | 1:numbers-in-play-nature-music | Finnish rhymes and tales in the public domain only (Kolme karhua, Seitsemän veljestä as a number title), hopscotch, music beats |
| G1-673 | de | Nolla laskussa | 1:add-within-10-models | nolla; 5 − 5, 5 + 0, 5 − 0 |
| G1-989 | de | Missä se on? Edessä, takana, vasemmalla, oikealla | 1:position-words-in-pictures | edessä, takana, välissä, vasemmalla, oikealla in the right cases (pöydän alla, kaapin vieressä) |
| G1-914 | fr | Kuutio, suorakulmainen särmiö, pallo, lieriö ja kartio | 1:solids-and-their-faces | kuutio, suorakulmainen särmiö, pallo, lieriö, kartio |
| G1-916 | fr | Rakenna kuutioista mallin mukaan | 1:build-from-a-model | "Rakenna samanlainen. Montako kuutiota tarvitset?" |
| G1-674 | de | Miten sinä laskit 7 + 8? Vertaa tapoja | 1:fluency-within-20 | three ways: ensin kymmeneen (7 + 3 + 5), tuplan avulla (7 + 7 + 1), laske eteenpäin |
| G1-677 | sv | Erotus: laske ylöspäin | 1:count-on-back-hops | erotus; "Laske 8:sta 12:een"; number line |
| G1-910 | fr | Senttimetri: mittaa ja piirrä viivaimella | 1:measure-length-units | jana, viivain, cm; draw a jana of 6 cm |
| G1-909 | fr | Metri ja senttimetri | 1:metre-and-centimetre | m and cm only; ovi about 2 m, kynä about 15 cm |
| G1-911 | fr | Painavampi, kevyempi vai yhtä painava? | 1:compare-weights | painavampi, kevyempi, yhtä painava; order three |
| G1-912 | fr | Eurot: kolikot ja setelit | 1:change-money | 1 €, 2 € coins and 5, 10, 20 € notes; Finnish side need not be drawn |
| G1-671 | de | Kaupassa: maksa ja laske vaihtoraha 20 euroon asti | 2:shopping-money | whole euros to 20; vaihtoraha; shop goods with believable Finnish prices |
| G1-920 | fr | Ohjaa robotti: eteen, käänny oikealle, käänny vasemmalle | 1:code-a-path | eteen, käänny oikealle, käänny vasemmalle; ohjelma, komento |
| G1-539 | sv (Finnish strings exist) | Salakirjoitus: kuvista kirjaimiksi | 1:secret-code | the alphabet to Ö; code words without å; words of the picture library |
| G1-440 | no (Finnish strings exist) | Parit sataan | 1:bonds-to-100 | title "Parit sataan"; tens first, then fives |
| G2-967 | fr de | Rakennussuunnitelma kuutioista | 2:cube-buildings-plans | rakennussuunnitelma; number of cubes in each square |
| G2-964 | de | Piirrä kuviot ruutupaperille | 2:draw-shapes-on-grid | ruutupaperi, viivain; neliö, suorakulmio, kolmio |
| G2-940 | fr de | Taulukko: rivi, sarake ja oma kysymys | 2:chart-words-and-own-questions | taulukko: rivi, sarake, solu is not needed; pylväsdiagrammi: akseli, pylväs |
| G2-971 | de | Oma kysely: mitä diagrammi kertoo? | 2:what-the-graph-tells | a class survey with "Mikä on lempivälituntileikkisi?"; pylväsdiagrammi |
| G2-973 | de | Kertoja, kerrottava ja tulo: laskujen sanat | 2:math-vocabulary | yhteenlaskettava, summa, erotus, kertoja, kerrottava, tulo; no "osamäärä" before 3. luokka |
| G2-841 | en | Enemmän osia, pienemmät osat | 2:more-parts-smaller-parts | puolikas, kolmasosa, neljäsosa, kahdeksasosa |
| G2-633 | sv fr | Kuinka kauan se kestää? | 3:elapsed-duration | tunti, minuutti; bussimatka, välitunti 15 min, oppitunti 45 min |
| G2-637 | sv | Metri ja senttimetri: arvioi ja mittaa | 2:estimate-lengths | m, cm; estimate, then measure; 1 m = 100 cm |
| G2-632 | sv | Kilogramma: punnitse ja vertaa | 2:mass-grams | kg; a litre of milk is about 1 kg; perunapussi 2 kg |
| G2-631 | sv | Setelit ja vaihtoraha | 2:shopping-money | 5, 10, 20, 50 € notes; vaihtoraha |
| G2-970 | de | Eurot ja sentit, tunnit ja minuutit | 2:convert-money-time-units | 1 € = 100 snt (snt, not ct), 1 h = 60 min, 1 vrk = 24 h |
| G2-962 | fr de | Reitti kartalla: kulje ja kerro | 2:routes-on-a-plan | map of a school neighbourhood: koulu, kirjasto, kauppa, uimahalli; eteenpäin, käänny |
| G2-167 | nl fr | Kirjoita robotille ohjelma | 2:program-a-path | ohjelma, komento, "etsi virhe"; arrows and quarter turns |
| G2-943 | sv de | Pipot ja kintaat: löydä kaikki tavat | 2:find-all-combinations | winter things instead of shorts: 3 pipoa and 2 paria kintaita = 6 ways; second page ice-cream flavours in Finnish |
| G2-002 | sv | Arvaa, kokeile ja korjaa | 2:guess-and-check | Finnish names; two unknowns, one solution each |
| G2-961 | sv de | Mitä voit laskea? Keksi oma tehtävä | 2:ask-and-write-story-problems | questions with Finnish names; vastauslause "Vastaus: …" |
| G3-282 | de | Tuhat: 10 sataa, 100 kymmentä | 3:thousand-bundled | 1 000 with a space; satanen is colloquial, write sata |
| G3-283 | de | Lue, kirjoita ja näytä lukuja tuhanteen asti | 3:represent-numbers-to-1000 | number words in one word (kolmesataaneljäkymmentäviisi) |
| G3-633 | de | Sadat ja kymmenet päässä | 3:mental-math-hundreds-tens | 30 + 40, 300 + 400 |
| G3-291 | de | Selitä vaiheet ja etsi virhe | 3:explain-written-addition | muistinumero; ykköset, kymmenet, sadat |
| G3-292 | no de | Tarkista vastakkaisella laskutoimituksella | 3:check-results | vähennyslasku is checked with yhteenlasku |
| G3-297 | fr de | Summa, erotus, tulo ja osamäärä | 3:operation-words | summa, erotus, tulo, osamäärä; jaettava, jakaja |
| G3-632 | sv | Oma tutkimus: kysymyksestä diagrammiin | 3:scaled-graphs | tutkimuskysymys, taulukko, pylväsdiagrammi |
| G3-183 | fr | Lue ja täydennä taulukko | 3:two-way-table | rivi, sarake, yhteensä |
| G3-850 | de | Bussin aikataulu | 3:timetables | bus timetable with 24-hour times 7.45, 14.20; Finnish-looking invented stops, no real company |
| G3-636 | fr de | Kerro osissa: 4 · 37 | 3:multiply-in-steps | 4 · 37 = 4 · 30 + 4 · 7; sign · |
| G3-989 | fr de | Kertolasku allekkain | 3:written-multiplication | Finnish layout: the one-digit kertoja under the ones, muistinumero above; no lattice |
| G3-853 | de | Laskujärjestys: ensin kerto- ja jakolasku | 3:order-of-operations | · and : before + and −; brackets only on the hard level |
| G2-154 | fr | Samannimisten murtolukujen yhteen- ja vähennyslasku | 2:fractions-same-denominator | samannimiset; osoittaja, nimittäjä; adding AND subtracting |
| G3-640 | de | Desimaalipilkku hinnoissa ja pituuksissa | 3:comma-notation-money-length | 3,45 € = 3 euroa 45 senttiä; 1,20 m; decimal comma |
| G3-181 | fr | Hinnat allekkain: pilkku pilkun alle | 3:add-subtract-prices | pilkku pilkun alle; prices end in 0 or 5 |
| G3-641 | de | Riittääkö raha? Arvioi ostokset | 3:estimate-by-rounding | round to whole euros; 3,95 € ≈ 4 € |
| G3-638 | de | Millimetri: mittaa ja piirrä tarkasti | 2:measure-with-ruler | mm; 1 cm = 10 mm |
| G3-176 | fr | Metri, desimetri, senttimetri ja millimetri | 3:convert-and-order-quantities | m, dm, cm, mm; dm is used in Finnish schools |
| G3-639 | fr de | Kuinka pitkä on kilometri? | 3:kilometres-and-metres | 1 km = 1 000 m; walk to school, pururata |
| G3-294 | fr de | Gramma ja kilogramma: arvioi ja punnitse | 3:weights-benchmarks-weighing | g, kg; voipaketti 500 g, jauhopussi 2 kg |
| G3-180 | fr | Litra ja desilitra | 3:litre-decilitre-centilitre | l and dl only on easy and core, cl and ml only on hard; keittiömitat |
| G2-963 | de | Piste, jana ja suora | 2:lines-parallel-perpendicular | piste, jana, suora; NO puolisuora before the hard level; notation AB |
| G3-171 | fr | Tuhannet, sadat, kymmenet ja ykköset | 3:thousand-bundled | numbers to 10 000 with a space |
| G3-210 | fr de | Ohjelmoi robotti ruudukossa | 3:program-a-sequence | ohjelma, komento, ajaa ohjelma |
| G3-182 | fr | Piirrä ohjeen mukaan ja kirjoita oma ohje | 3:construction-program | "Piirrä jana …"; ohje in the imperative |
| G3-008 | sv | Näytä sama lasku neljällä tavalla | 3:four-representations | välineet, kuva, sanat, merkinnät |
| G3-006 | sv | Valitse strategia: piirrä, kokeile, tee taulukko | 3:choose-a-strategy | four strategies: piirrä kuva, kokeile, tee taulukko, aloita lopusta |
| G3-646 | fr de | Kaikki vaihtoehdot taulukkona ja puuna | 3:count-all-possibilities | taulukko, puukaavio |
| G3-007 | sv | Aina, joskus vai ei koskaan? | 3:always-sometimes-never | aina, joskus, ei koskaan; one example and one counterexample |
| G3-290 | sv de | Keksi laskusta oma tehtävä | 3:invent-word-problems | own story to 24 : 4; vastauslause |

## Order of work for the builders

1. Existing pages first: 223 lessons can be assembled at once.
2. Siblings that open whole units: 3. luokka yksikönmuunnokset (G3-638, 176, 639, 294, 180), desimaaliluvut (G3-640, 181, 641), ohjelmointi (G3-210, 182, 008), then esiopetus mittaaminen (K-180, 956, 135, 727).
3. NEEDS: one builder, one native file `native/fi.math-gaps.js`.
4. Do not use before they are corrected (see `stage-p/fi/defects-seen.md`): G1-143, G1-147, G1-481, G2-237, G2-239, G3-334 (kuvaaja), K-035 (Korkea ja matala).
