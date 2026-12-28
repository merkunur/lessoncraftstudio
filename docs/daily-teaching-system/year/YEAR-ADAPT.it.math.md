# YEAR-ADAPT it: Matematica e ragionare (scuola dell’infanzia, classi prima, seconda e terza)

Authored 2026-12-28. Texts: P, K and class 1 «Indicazioni nazionali 2025» (INF25, MAT25), classes 2 and 3 «Indicazioni nazionali 2012» (MAT.3, MAT.T), educazione civica «Linee guida 2024» (CIVI, CIV). Models: the Finnish year for K and class 1, the French year for classes 2 and 3, the Danish year for the form and for P, the English one for breadth. Lists: `frontend/content/units/lists/it-math-p.json`, `it-math-k.json`, `-1`, `-2`, `-3`, `it-thinking.json`. Source lines for the page writers: `C:/Users/rkgen/lcs-stage-d/stage-p/it/adapt-math/src-p.txt`, `src-k.txt`, `src-1.txt`, `src-2.txt`, `src-3.txt`, `src-t.txt` (ragionare). Facts: `SOURCES.md` in the same folder.

Kinds: **existing** = published in Italian; **workshop** = the Italian strings exist, the page only has to be checked and printed; **sibling** = the page exists in another language and needs its native Italian version; **NEEDS** = a new page, described below.

## How to read a source line

- `-point|types|title|codes|note`; `@` a unit, `!` a NEEDS page (`point|title|codes|what the child does|three levels`).
- Codes: `=` the goals it/c1 gave the point; `3.1`, `C2` MAT25; `o4` MAT.3.4; `t2` MAT.T2; `e8.1` CIV.8.1; `i5.C4` INF25.5.C4; `f18` INF25.F18; `k9` CIVI.9. The lists hold the full ids.
- In a note the answer stands in brackets `[…]` behind the task, or a `*` behind the right one of several choices `a / b* / c`: it belongs on the key, never on the page of the child. Level 1 is the easy page, level 2 the core page, level 3 the hard one. The words of the Italian page stand in Italian, the directions to the writer in English.
- `%` before a note: the strings exist, the page has to be printed; the note says what to check. `$`: published, nothing to write; the text only says how the lesson uses it.
- `+` in src-p.txt: the type is built by the page writer of italiano (package 1); this package takes only its easy copy.
- Numbers: 1.000 with a point, 2,50 € with a comma and the sign behind, hours 15:30 with a colon, × and :, V / F or sì / no to circle, never ✓ and ✗.

## Counts

| Band | Units | Lessons | Weeks | Existing | Workshop | Sibling | NEEDS |
|---|---|---|---|---|---|---|---|
| P (3 and 4 years), theme weeks | 5 | 31 | 5 | 9 | 0 | 22 | 0 |
| K | 12 | 71 | 34 | 47 | 0 | 24 | 0 |
| 1 | 16 | 102 | 32 | 71 | 2 | 27 | 2 |
| 2 | 14 | 92 | 33 | 65 | 2 | 22 | 3 |
| 3 | 15 | 97 | 30 | 52 | 2 | 42 | 1 |
| 1 to 3 | 45 | 291 | 95 | 188 | 6 | 91 | 6 |
| ragionare K, 1, 2, 3 | 4 | 25 | 7 | 14 | 4 | 7 | 0 |

Asked: P five weeks, K about 50 (planned 71), classes 1 to 3 together about 280 (planned 291), ragionare about 20 (planned 25). K has more because 46 of its lessons stand on pages that are already published in Italian. Every goal of MAT.3 and every maths goal of INF25.5, CIVI and CIV.8 has a lesson; the matters decided are under Rulings.

## Units in order

### Scuola dell’infanzia, 3 e 4 anni (P)

#### Quanti siamo oggi? — `itp-mat-quanti-siamo` (6 attività, 1 settimana, October)

metaTitle: Contare giocando a 3 e 4 anni: scuola dell’infanzia · metaDescription: Contare giocando a 3 e 4 anni: 6 attività per contarci all’appello, saltare, battere le mani, apparecchiare e dire filastrocche con i numeri.

Why: I bambini arrivano con un’idea dei numeri: due mani, tre candeline. Le diamo tante occasioni ogni giorno, senza correggere e senza interrogare.

| Strand | Activity | Point · sheet | Kind | What the adult does | Lines |
|---|---|---|---|---|---|
| literacy | Come finisce la filastrocca? | K:finish-the-rhyme · K-187 | sibling, built in italiano | Diciamo la filastrocca piano e ci fermiamo prima dell’ultima parola, così la dicono i bambini. | INF25.4.C3 |
| math | Quanti siamo all’appello? | P:how-many-are-we · K-157 | sibling | Contiamo ad alta voce con i bambini nel cerchio e lasciamo che indichino gli amici. | INF25.5.C4 INF25.5.O5 |
| math | Salto, batto le mani, conto | K:move-and-count · K-088 | sibling | Contiamo ad alta voce mentre ci muoviamo e seguiamo il ritmo dei bambini. | INF25.5.O5 |
| math | Uno per ciascuno: bastano? | K:one-to-one · K-012 | existing | Lasciamo che i bambini apparecchino da soli e scoprano se ce n’è per tutti, senza contare al posto loro. | INF25.5.C4 INF25.5.O5 |
| science | Tocca a te, tocca a me | K:take-turns-share · K-713 | sibling | Giochiamo con loro a giochi in cui si aspetta e diciamo ad alta voce di chi è il turno. | INF25.1.C4 INF25.1.O3 |
| motor | Un, due, tre, stella! Insegno il mio gioco | K:teach-a-game · K-086 | sibling, built in italiano | Aiutiamo il bambino a mostrare le regole con il corpo quando le parole non bastano. | INF25.1.O3 INF25.2.C2 |

#### Forme e costruzioni — `itp-mat-forme` (6 attività, 1 settimana, November)

metaTitle: Forme e costruzioni a 3 e 4 anni: scuola dell’infanzia · metaDescription: Forme e costruzioni a 3 e 4 anni: 6 attività per cercare cose rotonde e quadrate, costruire torri e ponti, fare timbri con le scatole e inventare un percorso.

Why: Lo spazio si impara con le mani e con tutto il corpo. Mettiamo a disposizione blocchi, scatole e tubi e costruiamo insieme, senza dire come deve venire.

| Strand | Activity | Point · sheet | Kind | What the adult does | Lines |
|---|---|---|---|---|---|
| literacy | Ascolto e coloro: una cosa alla volta | K:listen-and-follow-directions · K-933 | sibling, built in italiano | Diciamo una cosa alla volta e lasciamo tempo per ascoltare e scegliere il colore. | INF25.4.O1 |
| math | Rotondo o quadrato? | K:scene-search · K-371 | existing | Giriamo per la sezione con i bambini e ci meravigliamo delle forme che trovano. | INF25.5.C5 |
| math | Costruisco come nella figura | P:build-like-the-picture · K-153 | sibling | Costruiamo accanto al bambino e raccontiamo dove mettiamo i blocchi. | INF25.5.O3 |
| math | Timbri con le scatole: che forma esce? | K:faces-of-solids · K-822 | sibling | Prepariamo tempera e scatole e lasciamo indovinare prima di stampare. | INF25.5.C5 INF25.5.O4 |
| science | Una torre e un ponte | K:build-towers-bridges · K-749 | sibling | Diciamo bravo a chi prova e, quando la torre cade, chiediamo: che cosa proviamo adesso? | INF25.5.C4 |
| motor | Il percorso: sopra, sotto, attraverso | P:movement-course · K-152 | sibling | Costruiamo il percorso con i bambini, così ognuno trova la sua strada. | INF25.2.C2 INF25.5.C3 |

#### Ritmi: ancora e ancora — `itp-mat-ritmi` (6 attività, 1 settimana, February)

metaTitle: Ritmi e sequenze a 3 e 4 anni: scuola dell’infanzia · metaDescription: Ritmi e sequenze a 3 e 4 anni: 6 attività con foglie e pigne, festoni e lanterne, righe sulle calze, battiti di mani e linee, da toccare e da ballare.

Why: Un ritmo è qualcosa che ritorna. I bambini lo trovano nella musica, nei vestiti e nella natura molto prima di avere le parole per dirlo.

| Strand | Activity | Point · sheet | Kind | What the adult does | Lines |
|---|---|---|---|---|---|
| literacy | Il ritmo della filastrocca: battiamo le mani | K:rhyme-and-beat-in-poems · K-910 | sibling, built in italiano | Battiamo le mani e camminiamo a tempo e lasciamo che i bambini inventino i gesti. | INF25.4.C3 |
| math | Pigna, foglia, pigna, foglia | P:nature-pattern-mat · K-154 | sibling | Cominciamo una fila e aspettiamo che siano i bambini a mettere il pezzo dopo. | INF25.5.C4 |
| math | Il festone di carnevale | P:lantern-patterns · K-986 | sibling | Appendiamo il festone con i bambini e chiediamo: che colore viene adesso? | INF25.5.C4 |
| math | Righe e pallini intorno a noi | K:patterns-around-us · K-182 | sibling | Cerchiamo i motivi insieme ai bambini e disegniamo quelli che ci mostrano. | INF25.5.C4 |
| science | Dalla natura o fatto dalle persone? | K:natural-made · K-214 | existing | Raccogliamo tesori in cortile e lasciamo che i bambini scelgano come metterli insieme. | INF25.5.O5 |
| motor | Linee nell’aria e sulla carta | K:pre-writing-strokes · K-423 | existing | Disegniamo grandi linee nell’aria e nella sabbia prima di dare una matita. | INF25.4.C6 INF25.2.O3 |

#### Grande e piccolo, pesante e leggero — `itp-mat-pesante-leggero` (7 attività, 1 settimana, March)

metaTitle: Grande e piccolo, pesante e leggero: 3 e 4 anni · metaDescription: Grande e piccolo, pesante e leggero a 3 e 4 anni: 7 attività per sollevare, pesare, travasare, provare che cosa galleggia e camminare come elefanti e topolini.

Why: Queste parole si imparano con le braccia: prima si solleva, poi si parla. Lasciamo tempo per provare e riprovare.

| Strand | Activity | Point · sheet | Kind | What the adult does | Lines |
|---|---|---|---|---|---|
| literacy | Grande e piccolo, caldo e freddo | K:opposites · K-351 | existing | Usiamo le coppie di parole in tutto quello che facciamo e le diciamo tutte e due. | INF25.4.O2 |
| math | Che cosa è più pesante? | K:heavy-light · K-038 | existing | Lasciamo sentire il peso con le braccia prima di dire noi che cosa pesa di più. | INF25.5.C4 INF25.5.O5 |
| math | La bilancia della gruccia | K:weigh-with-a-balance · K-135 | sibling | Pesiamo con una gruccia e due sacchetti e ci stupiamo insieme di quello che succede. | INF25.5.C4 INF25.5.O5 |
| math | Dove ci sta più acqua? | K:which-holds-more · K-885 | sibling | Diamo brocche, bicchieri e tempo per giocare con l’acqua e asciughiamo dopo. | INF25.5.C4 INF25.5.O5 |
| math | Il più grande e il più piccolo | K:compare-size-extremes · K-032 | existing | Chiediamo da che cosa vede che è il più grande e ascoltiamo la risposta. | INF25.5.C4 INF25.5.O5 |
| science | Galleggia o affonda? | K:sink-float · K-384 | existing | Chiediamo che cosa pensa e lo lasciamo provare, ancora e ancora. | INF25.5.O5 |
| motor | Striscio come un serpente, cammino in punta di piedi | K:act-out-verbs · K-935 | sibling, built in italiano | Ci muoviamo anche noi e mostriamo che il corpo può essere pesante e leggero. | INF25.2.C2 INF25.4.O2 |

#### La bottega e i giochi — `itp-mat-bottega` (6 attività, 1 settimana, May)

metaTitle: La bottega e i giochi a 3 e 4 anni: numeri nel gioco · metaDescription: I numeri nel gioco a 3 e 4 anni: 6 attività per aprire una bottega, apparecchiare per la festa, tirare il dado, muovere le pedine e inventare un gioco nuovo.

Why: Nella bottega e sul percorso i numeri servono davvero. Giochiamo con loro e lasciamo che siano i bambini a decidere i prezzi e le regole.

| Strand | Activity | Point · sheet | Kind | What the adult does | Lines |
|---|---|---|---|---|---|
| literacy | Che cosa dice il cartello? | K:print-around-us · K-905 | sibling, built in italiano | Prepariamo i cartelli con i bambini e li leggiamo ad alta voce quando arriva un cliente. | INF25.4.O6 |
| math | Apparecchiamo per la festa: bastano? | K:plan-count-measure · K-781 | sibling | Prepariamo la festa ad alta voce e lasciamo che i bambini prendano quello che manca. | INF25.5.C4 INF25.5.O5 |
| math | Chi ne ha di più? A due a due | K:compare-groups · K-641 | existing | Mettiamo le cose una di fronte all’altra con il bambino, così la risposta si vede. | INF25.5.C4 INF25.5.O5 |
| math | Tiro il dado e avanzo: il percorso grande | K:moves-on-a-track · K-160 | sibling | Giochiamo anche noi, aspettiamo il turno e perdiamo senza farne un dramma. | INF25.5.O5 INF25.1.O3 |
| science | La ricetta con i disegni | P:kitchen-lab · K-796 | sibling | Lasciamo misurare, mescolare e assaggiare e seguiamo i disegni con il loro ritmo. | INF25.5.C4 INF25.5.O5 |
| motor | Inventiamo un gioco | K:invent-a-game · K-100 | sibling | Scriviamo le regole dei bambini e giochiamo proprio come dicono loro. | INF25.1.O3 INF25.1.C4 |

### Scuola dell’infanzia, ultimo anno

#### Dove sono? Quanto sono grande? — `itk-mat-dove-sono` (8 lezioni, 3 settimane, set–ott)

metaTitle: Concetti topologici e grandezze: UDA scuola dell’infanzia · metaDescription: Concetti topologici alla scuola dell’infanzia: 8 lezioni in 3 settimane su sopra e sotto, dentro e fuori, destra e sinistra, grande e piccolo, alto e basso.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Sopra, sotto, accanto, in mezzo | K:position-words · K-064 K-066 | existing | French fr1-espace-figures-planes#1 | INF25.5.O3 |
| 2 | Dentro e fuori, destra e sinistra | K:position-words #dentro-e-fuori-destra-e-sinistra · K-067 K-065 | existing | French fr1-espace-figures-planes#1 | INF25.5.O3 |
| 3 | Il nostro percorso: lo faccio e lo racconto | K:gym-course-on-paper · K-090 | sibling | added (page in fr) | INF25.5.C3 INF25.5.O3 |
| 4 | Costruisco come nella figura | P:build-like-the-picture · K-153 | sibling | Finnish fik-ma-muodot-ja-rakentelu#6 | INF25.5.O3 INF25.F18 |
| 5 | Grande e piccolo, alto e basso | K:compare-size-extremes · K-032 K-035 | existing | French frk-longueurs-et-masses#1 | INF25.5.C4 INF25.5.O5 INF25.F17 |
| 6 | Lungo e corto: trovo tutti i grandi | K:compare-size-extremes #lungo-e-corto-trovo-tutti-i · K-037 K-040 | existing | French frk-longueurs-et-masses#2 | INF25.5.C4 INF25.5.O5 INF25.F17 |
| 7 | Dal più piccolo al più grande | K:order-by-size · K-033 K-034 | existing | French frk-longueurs-et-masses#4 | INF25.5.C4 INF25.5.O5 INF25.F17 |
| 8 | Metto insieme e conto ogni tipo | K:classify-count-kinds · K-013 K-060 | existing | French frk-trier-representer#1 | INF25.5.C4 INF25.5.O5 INF25.F17 |

#### Quanti sono? Conto da 0 a 10 — `itk-mat-quanti-sono` (8 lezioni, 3 settimane, ott)

metaTitle: Contare fino a 10: UDA per la scuola dell’infanzia, 5 anni · metaDescription: Contare fino a 10 alla scuola dell’infanzia: 8 lezioni in 3 settimane per contare amici, salti e oggetti, vedere le quantità al volo e scoprire lo zero.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Quanti siamo oggi? | P:how-many-are-we · K-157 | sibling | Finnish fik-ma-lukumaarat-0-10#1 | INF25.5.C4 INF25.5.O5 INF25.F17 |
| 2 | Uno per ciascuno: basta per tutti? | K:one-to-one · K-012 | existing | Finnish fik-ma-lukumaarat-0-10#2 | INF25.5.C4 INF25.5.O5 INF25.F17 |
| 3 | Conto e trovo il numero | K:count-how-many · K-002 K-007 | existing | Finnish fik-ma-lukumaarat-0-10#3 | INF25.5.C4 INF25.5.O5 INF25.F17 |
| 4 | Salto, batto le mani e conto | K:move-and-count · K-088 | sibling | Finnish fik-ma-lukumaarat-0-10#4 | INF25.5.O5 |
| 5 | Vedo al volo quanti sono | K:subitize · K-018 K-017 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | INF25.5.C4 |
| 6 | Prendo proprio il numero giusto | K:count-out-n · K-005 K-011 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | INF25.5.C4 INF25.5.O5 INF25.F17 |
| 7 | Sono ancora tanti uguali? | K:conservation · K-445 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | INF25.5.C4 INF25.5.O5 |
| 8 | Lo zero: non c’è niente | K:zero · K-129 | sibling | Finnish fik-ma-lukumaarat-0-10#5 | INF25.5.C4 |

#### Di più, di meno o tanti uguali — `itk-mat-piu-meno` (5 lezioni, 2 settimane, ott–nov)

metaTitle: Di più, di meno, uguale: schede scuola dell’infanzia · metaDescription: Confrontare le quantità alla scuola dell’infanzia: 5 lezioni in 2 settimane per formare coppie, dire di più, di meno o uguale e scoprire che cosa cambia.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Formo le coppie: sono tanti uguali? | K:compare-groups · K-641 K-010 | existing | Finnish fik-ma-enemman-vahemman#1 | INF25.5.C4 INF25.5.O5 INF25.F17 |
| 2 | Dove sono di più? Dove sono di meno? | K:compare-groups #dove-sono-di-piu-dove-sono · K-008 K-009 | existing | Finnish fik-ma-enemman-vahemman#2 | INF25.5.C4 INF25.5.O5 INF25.F17 |
| 3 | Uno in più, uno in meno | K:one-more-one-less · K-443 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | INF25.5.O5 |
| 4 | Prima e dopo: che cosa è cambiato? | K:find-the-change · K-161 | sibling | French frk-problemes#2 | INF25.5.C4 |
| 5 | Prima indovino, poi conto | K:estimate · K-029 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | INF25.5.C4 |

#### Forme e costruzioni — `itk-mat-forme` (7 lezioni, 3 settimane, nov)

metaTitle: Forme geometriche alla scuola dell’infanzia: UDA e schede · metaDescription: Forme geometriche alla scuola dell’infanzia: 7 lezioni in 3 settimane con cerchio, quadrato, triangolo e rettangolo, tangram, timbri con i solidi e specchio.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Cerchio, quadrato, triangolo, rettangolo | K:shape-naming · K-368 K-265 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | INF25.5.C5 INF25.5.O4 |
| 2 | A caccia di forme | K:scene-search · K-371 K-070 | existing | French frk-formes-planes#2 | INF25.5.C5 |
| 3 | Quanti lati ha la forma? | K:count-sides · K-075 K-076 | existing | French frk-formes-planes#3 | INF25.5.C5 INF25.5.O4 INF25.5.O5 |
| 4 | Tangram: con le forme costruisco | K:compose-shapes · K-358 K-353 | existing | French frk-solides-assemblages#4 | INF25.5.O4 INF25.F18 |
| 5 | Il timbro dei solidi: che forma lascia? | K:faces-of-solids · K-822 | sibling | French frk-solides-assemblages#3 | INF25.5.C5 INF25.5.O4 |
| 6 | Specchio, specchio: l’altra metà | K:mirror-image · K-063 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | INF25.5.C5 |
| 7 | Disegno le figure sui puntini | K:draw-shapes · K-372 | existing, one sheet | French fr1-espace-figures-planes#4 | INF25.5.O4 |

#### Ritmi, sequenze e percorsi — `itk-mat-ritmi` (6 lezioni, 3 settimane, nov–dic)

metaTitle: Ritmi e sequenze: UDA e schede scuola dell’infanzia · metaDescription: Ritmi e sequenze alla scuola dell’infanzia: 6 lezioni in 3 settimane per continuare e inventare ritmi con foglie e colori e guidare un’ape con le frecce.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Che cosa viene dopo? | K:patterns · K-046 K-047 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | INF25.F18 |
| 2 | Completo la sequenza | K:patterns #completo-la-sequenza · K-048 K-049 | existing | Finnish fik-ma-saannot-ja-reitit#1 | INF25.F18 |
| 3 | Grande e piccolo, su e giù: altri ritmi | K:patterns #grande-e-piccolo-su-e-giu · K-050 K-052 | existing | Finnish fik-ma-saannot-ja-reitit#2 | INF25.F18 |
| 4 | Pigna, foglia, pigna: il ritmo del bosco | P:nature-pattern-mat · K-154 | sibling | Finnish fik-ma-saannot-ja-reitit#3 | INF25.F18 INF25.5.C4 |
| 5 | Righe, piastrelle, collane: i ritmi intorno a me | K:patterns-around-us · K-182 | sibling | added (page in de) | INF25.F18 |
| 6 | Le frecce guidano l’ape | K:arrow-code-paths · K-958 | sibling | Finnish fik-ma-saannot-ja-reitit#4 | INF25.F18 |

#### I numeri intorno a me, da 0 a 10 — `itk-mat-numeri` (7 lezioni, 4 settimane, gen)

metaTitle: Numeri da 0 a 10: schede e UDA scuola dell’infanzia · metaDescription: Numeri da 0 a 10 alla scuola dell’infanzia: 7 lezioni in 4 settimane per trovare i numeri in casa e per strada, tracciarli e metterli in fila.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Dove sono i numeri? | K:numbers-around-us · K-955 | sibling | Finnish fik-ma-numerot-ja-lukujono#1 | INF25.5.O5 |
| 2 | Traccio i numeri da 0 a 4 | K:numeral-formation · K-249 K-467 | existing | Finnish fik-ma-numerot-ja-lukujono#2 | INF25.5.O5 |
| 3 | Traccio i numeri da 5 a 9 | K:numeral-formation #traccio-i-numeri-da-5-a · K-250 K-237 | existing | Finnish fik-ma-numerot-ja-lukujono#3 | INF25.5.O5 |
| 4 | Quale numero manca? La fila fino a 10 | K:count-forward-missing · K-019 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | INF25.5.O5 |
| 5 | Prima, dopo e in mezzo | K:before-after-back · K-021 K-022 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | INF25.5.O5 |
| 6 | Conto all’indietro: dieci, nove, otto | K:before-after-back #conto-all-indietro-dieci-nove-otto · K-023 K-308 | existing | Finnish fik-ma-numerot-ja-lukujono#5 | INF25.5.O5 |
| 7 | Primo, secondo, terzo in fila | K:ordinal-position · K-030 K-320 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | INF25.5.C4 |

#### Numeri nascosti: quanti sono sotto? — `itk-mat-numeri-nascosti` (4 lezioni, 2 settimane, gen–feb)

metaTitle: Scomporre i numeri fino a 10: scuola dell’infanzia · metaDescription: Scomporre i numeri alla scuola dell’infanzia: 4 lezioni in 2 settimane con bottoni nascosti nella mano, casette dei numeri e dieci dita da dividere in due.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Tanti modi per fare lo stesso numero | K:number-bonds-k #tanti-modi-per-fare-lo-stesso · K-454 K-636 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | INF25.5.C4 |
| 2 | Quanti sono nascosti nella mano? | K:number-bonds-k #quanti-sono-nascosti-nella-mano · K-635 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | INF25.5.C4 |
| 3 | Le casette dei numeri | K:number-bonds-k #le-casette-dei-numeri · K-456 | existing | Finnish fik-ma-piiloleikit#1 | INF25.5.C4 |
| 4 | Dieci dita: quante sono piegate? | 1:make-10 #dieci-dita-quante-sono-piegate · K-457 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | INF25.5.C4 |

#### Aggiungo, tolgo, divido — `itk-mat-aggiungo-tolgo` (6 lezioni, 3 settimane, feb)

metaTitle: Aggiungere e togliere: UDA e schede scuola infanzia · metaDescription: Aggiungere e togliere alla scuola dell’infanzia: 6 lezioni in 3 settimane con storie da giocare e disegnare e la metà di una focaccia.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Metto insieme due gruppi | K:combine-groups · K-028 | existing | French frk-problemes#1 | INF25.5.O5 |
| 2 | Tolgo: quanti ne restano? | K:take-away · K-451 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | INF25.5.O5 |
| 3 | Piccole storie con i numeri | 1:word-problems #piccole-storie-con-i-numeri · K-643 K-642 | existing | Finnish fik-ma-lisaa-ota-pois-jaa#2 | INF25.5.O5 INF25.F18 |
| 4 | Uno a te, uno a me: parti uguali | 2:share-and-group #uno-a-te-uno-a-me · K-639 | existing | Finnish fik-ma-lisaa-ota-pois-jaa#3 | INF25.5.C4 INF25.5.O5 |
| 5 | Intero e metà | K:whole-and-half · K-087 | sibling | Finnish fik-ma-lisaa-ota-pois-jaa#4 | INF25.5.C4 |
| 6 | Ti spiego come ho fatto | K:explain-how-i-solved · K-821 | sibling | Finnish fik-ma-lisaa-ota-pois-jaa#5 | INF25.F18 |

#### Misuro con mani, piedi e bilancia — `itk-mat-misuro` (5 lezioni, 3 settimane, mar)

metaTitle: Misurare e pesare: UDA e schede scuola dell’infanzia · metaDescription: Misurare e pesare alla scuola dell’infanzia: 5 lezioni in 3 settimane per misurare con mani, piedi e mattoncini, usare la bilancia e travasare.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Quanti piedi è lungo il tappeto? | K:estimate-with-hands-and-feet · K-180 | sibling | Finnish fik-ma-mittaaminen#1 | INF25.5.C4 INF25.5.O5 INF25.F17 |
| 2 | Misuro bene: senza buchi, da cima a fondo | K:measure-fair · K-956 | sibling | Finnish fik-ma-mittaaminen#2 | INF25.5.C4 INF25.5.O5 INF25.F17 |
| 3 | Pesante o leggero? | K:heavy-light · K-038 | existing | French frk-longueurs-et-masses#7 | INF25.5.C4 INF25.5.O5 INF25.F17 |
| 4 | La bilancia a due piatti | K:weigh-with-a-balance · K-135 | sibling | Finnish fik-ma-mittaaminen#4 | INF25.5.C4 INF25.5.O5 INF25.F17 |
| 5 | Dove ci sta più acqua? | K:which-holds-more · K-885 | sibling | added (page in fr, fi, de, nl, no, sv, en) | INF25.5.C4 INF25.5.O5 INF25.F17 |

#### Il giorno, la settimana e le nostre raccolte — `itk-mat-tempo-dati` (6 lezioni, 3 settimane, mar–apr)

metaTitle: Giorni della settimana e routine: UDA infanzia · metaDescription: Il tempo alla scuola dell’infanzia: 6 lezioni in 3 settimane con mattina e sera, i giorni della settimana, le stanghette e il primo grafico.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Mattina, pomeriggio, sera e notte | K:my-day · K-886 | sibling | Finnish fik-ma-paiva-viikko-tieto#1 | INF25.5.C2 |
| 2 | I sette giorni della settimana | K:days-of-week · K-321 K-337 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | INF25.5.O2 INF25.5.C2 |
| 3 | Quante volte dormo prima della festa? | K:simple-calendar · K-137 | sibling | Finnish fik-ma-paiva-viikko-tieto#2 | INF25.5.C2 INF25.5.O2 |
| 4 | Che cosa dura di più? | K:how-long-does-it-take · K-138 | sibling | Finnish fik-ma-paiva-viikko-tieto#3 | INF25.5.C4 |
| 5 | Le stanghette: a cinque a cinque | K:tally-marks · K-014 K-015 | existing | French frk-trier-representer#3 | INF25.5.O5 |
| 6 | Che cosa abbiamo raccolto di più? | K:make-a-picture-graph · K-823 | sibling | Finnish fik-ma-paiva-viikko-tieto#5 | INF25.5.O5 INF25.F17 |

#### Oltre il dieci: i numeri fino a 20 — `itk-mat-oltre-dieci` (5 lezioni, 3 settimane, apr–mag)

metaTitle: Numeri fino a 20: schede scuola dell’infanzia, 5 anni · metaDescription: I numeri fino a 20 alla scuola dell’infanzia: 5 lezioni in 3 settimane per contare oltre il dieci, vedere dieci e ancora un po’ e riempire la fila dei numeri.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Undici, dodici, tredici: conto fino a 20 | K:count-how-many #undici-dodici-tredici-conto-fino-a · K-640 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | INF25.5.C4 INF25.5.O5 INF25.F17 |
| 2 | Dieci e ancora un po’ | K:teen-numbers · K-627 K-637 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | INF25.5.C4 |
| 3 | Traccio i numeri da 11 a 20 | K:numeral-formation #traccio-i-numeri-da-11-a · K-253 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | INF25.5.O5 |
| 4 | Quale numero manca? La fila fino a 20 | K:count-forward-missing #quale-numero-manca-la-fila-fino · K-020 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | INF25.5.O5 |
| 5 | Conto in avanti partendo da 7 | K:count-on · K-444 | existing | Finnish fik-ma-luvut-11-20#2 | INF25.5.O5 |

#### Giochi da tavolo e bottega — `itk-mat-giochi-bottega` (4 lezioni, 2 settimane, mag–giu)

metaTitle: Giochi matematici e bottega: UDA scuola dell’infanzia · metaDescription: Giochi con i numeri alla scuola dell’infanzia: 4 lezioni in 2 settimane con il gioco dell’oca, i dadi e una bottega dove si paga in euro.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Il gioco dell’oca: avanti e indietro | K:moves-on-a-track · K-160 | sibling | French frk-suite-des-nombres#1 | INF25.F18 |
| 2 | Hanno tutti un compagno? Pari e dispari | K:odd-even-pairing · K-016 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | INF25.5.C4 |
| 3 | Il dado e le stanghette: quale esce di più? | K:dice-tally-which-more-often · K-181 | sibling | Finnish fik-ma-pelit-ja-kauppa#2 | INF25.5.O5 |
| 4 | La bottega: pago con gli euro | K:pay-with-whole-euros · K-139 | sibling | Finnish fik-ma-pelit-ja-kauppa#3 | CIVI.9 INF25.F17 |

#### Guardo, confronto, ragiono — `itk-rag-guarda-pensa` (7 lezioni, 2 settimane, gen–feb)

metaTitle: Logica nella scuola dell’infanzia: schede e giochi · metaDescription: Logica per i 5 anni: 7 lezioni in 2 settimane con uguale e diverso, differenze, ombre, labirinti, disegni sui quadretti e il gioco del Che cosa manca.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Uguale o diverso? | K:same-different-visual · K-039 K-058 | existing | French frk-observer-et-reflechir#1 | INF25.5.C4 INF25.F18 |
| 2 | Trova le differenze | K:spot-the-difference · K-397 K-399 | existing | French frk-observer-et-reflechir#2 | INF25.5.C4 |
| 3 | Di chi è l’ombra? | K:shadow-closure · K-057 K-069 | existing | French frk-observer-et-reflechir#3 | INF25.5.C5 |
| 4 | Che cosa manca? Il gioco del panno | K:what-is-missing · K-768 | sibling | added (page in fr, fi, de, nl, no, en) | INF25.5.C4 INF25.F18 |
| 5 | I labirinti: trovo la strada | K:mazes · K-405 K-406 | existing | French frk-observer-et-reflechir#4 | INF25.F18 INF25.5.C3 |
| 6 | Copio il disegno sui quadretti | K:grid-copy · K-286 K-298 | existing | French frk-observer-et-reflechir#6 | INF25.F18 INF25.5.O3 |
| 7 | Che cosa va nel posto vuoto? | K:matrix-logic · K-068 | existing, one sheet | French frk-observer-et-reflechir#5 | INF25.F18 |

### Classe prima

#### I numeri da 0 a 10 — `it1-mat-numeri-0-10` (7 lezioni, 2 settimane, set–ott)

metaTitle: I numeri da 0 a 10 in classe prima: UDA e schede · metaDescription: I numeri da 0 a 10 in classe prima: 7 lezioni in 2 settimane per scrivere bene le cifre, contare a colpo d’occhio, confrontare con < e > e usare la linea.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Scrivo le cifre da 0 a 9 nei quadretti | 1:write-digits-clearly · G1-988 | sibling | Finnish fi1-ma-luvut-0-10-hajotelmat#1 | MAT25.1.2 |
| 2 | Numeri che si vedono e numeri che si sentono | 1:numbers-in-play-nature-music · K-168 | sibling | Finnish fi1-ma-luvut-0-10-hajotelmat#2 | MAT25.1.1 |
| 3 | A colpo d’occhio: come hai visto 8? | 1:quick-look-say-how · G1-987 | sibling | added (page in de) | MAT25.3.2 |
| 4 | La linea dei numeri da 0 a 10 | 1:number-line-placement · G1-274 G1-138 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.2 |
| 5 | Maggiore, minore, uguale: i segni > < = | 1:compare-order-two-digit · G1-114 | existing | Finnish fi1-ma-luvut-0-10-hajotelmat#3 | MAT25.2 |
| 6 | Conto in avanti e conto all’indietro | 1:count-on-back-hops · G1-116 G1-117 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.1.1 MAT25.3.1 MAT25.2 |
| 7 | Primo, secondo, terzo: i numeri ordinali | 1:ordinal-numbers · G1-315 G1-318 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.1.2 |

#### Amici del 10 e altre coppie — `it1-mat-amici-del-10` (5 lezioni, 2 settimane, ott)

metaTitle: Gli amici del 10 in classe prima: schede e UDA · metaDescription: Gli amici del 10 in classe prima: 5 lezioni in 2 settimane per scomporre i numeri da 5 a 9, trovare le coppie che fanno 10 e costruire le piramidi di numeri.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Scompongo il 5 e il 6 | K:number-bonds-k · K-273 K-414 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.3.1 |
| 2 | Scompongo il 7 e l’8 | K:number-bonds-k #scompongo-il-7-e-l-8 · K-415 K-416 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.3.1 |
| 3 | Il 9: trovo tutti i modi | K:number-bonds-k #il-9-trovo-tutti-i-modi · K-417 K-638 | existing | Finnish fi1-ma-luvut-0-10-hajotelmat#4 | MAT25.3.1 |
| 4 | Gli amici del 10 | 1:make-10 · G1-106 G1-427 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.3.1 |
| 5 | Piramidi di numeri fino a 10 | 1:number-walls · G1-266 | existing | French fr1-tables-addition#2 | MAT25.3.1 |

#### Addizioni e sottrazioni entro il 10 — `it1-mat-piu-meno-10` (8 lezioni, 3 settimane, ott–nov)

metaTitle: Addizioni e sottrazioni entro il 10: classe prima · metaDescription: Addizioni e sottrazioni entro il 10 in classe prima: 8 lezioni in 3 settimane con disegni, dita, domino e linea dei numeri, fino al calcolo a mente.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Aggiungo e metto insieme: il segno + | 1:add-within-10-models · G1-101 G1-110 | existing | French fr1-nombres-jusqu-a-10#1 | MAT25.3.1 |
| 2 | Dal disegno all’operazione | 1:write-the-equation · G1-444 | existing | Finnish fi1-ma-yhteen-vahennys-0-10#3 | MAT25.3.1 MAT25.C5 |
| 3 | Tolgo e conto quanti restano: il segno − | 1:subtract-cross-out · G1-103 G1-104 | existing | French fr1-nombres-jusqu-a-10#2 | MAT25.3.1 |
| 4 | Salti avanti e salti indietro sulla linea | 1:count-on-back-hops #salti-avanti-e-salti-indietro-sulla · G1-118 G1-119 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.1.1 MAT25.3.1 MAT25.2 |
| 5 | Lo zero nelle operazioni | 1:add-within-10-models #lo-zero-nelle-operazioni · G1-673 | sibling | Finnish fi1-ma-yhteen-vahennys-0-10#4 | MAT25.3.1 MAT25.3.2 |
| 6 | Quattro operazioni, una famiglia | 1:fact-families · G1-219 G1-113 | existing | English g1-add-subtract-within-10#4 | MAT25.3.1 |
| 7 | Quale numero manca? | 1:missing-number-equations · G1-218 G1-115 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.3.1 |
| 8 | Calcolo a mente entro il 10 | 1:fluency-within-20 · G1-214 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.3.1 |

#### I primi problemi e i primi grafici — `it1-mat-problemi-10` (6 lezioni, 2 settimane, nov–dic)

metaTitle: Problemi classe prima: addizione e sottrazione, schede · metaDescription: I primi problemi in classe prima: 6 lezioni in 2 settimane per ascoltare, disegnare e risolvere piccole storie, raccogliere dati e leggere un grafico.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Quale domanda posso risolvere? | 1:stories-for-number-sentences · G1-960 | sibling | added (page in de) | MAT25.C1 MAT25.C5 |
| 2 | Guardo, conto e risolvo | 1:word-problems · G1-213 G1-240 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.C2 MAT25.3.1 |
| 3 | Aggiungo o tolgo? Decido io | 1:word-problems #aggiungo-o-tolgo-decido-io · G1-238 G1-239 | existing | English k-adding-and-taking-away-within-10#2 | MAT25.C2 MAT25.3.1 |
| 4 | Classifico in tre gruppi | 1:sort-three-groups · G1-160 | existing | French fr1-solides-suites-donnees#6 | MAT25.8 |
| 5 | Classifico, conto e leggo l’ideogramma | 1:picture-graphs-sort-count · G1-146 G1-141 | existing | Finnish fi1-ma-laskutarinat-ja-diagrammit#2 | MAT25.C3 MAT25.8 |
| 6 | Il grafico a colonne | 1:bar-graphs · G1-143 G1-147 | existing | Finnish fi1-ma-laskutarinat-ja-diagrammit#3 | MAT25.C3 |

#### Spazio, linee e percorsi — `it1-mat-spazio-linee` (5 lezioni, 2 settimane, dic)

metaTitle: Spazio, linee e percorsi in classe prima: UDA · metaDescription: Lo spazio in classe prima: 5 lezioni in 2 settimane con destra e sinistra, linee aperte e chiuse, confini, pianta dell’aula, percorsi e primi programmi.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Davanti, dietro, a destra, a sinistra | 1:position-words-in-pictures · G1-989 | sibling | Finnish fi1-ma-kuviot-ja-kappaleet#1 | MAT25.5.1 |
| 2 | Linee aperte, linee chiuse, dentro e fuori | 1:open-closed-lines · it-math-1 | NEEDS | own Italian page | MAT25.6 MAT25.7.1 |
| 3 | La pianta della nostra aula | 1:plan-of-the-classroom · G1-919 | sibling | French fr1-espace-figures-planes#6 | MAT25.5.1 |
| 4 | Caccia al tesoro: seguo e racconto il percorso | 1:map-key · G1-528 G1-529 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.5.1 MAT25.5.2 |
| 5 | Il robot: avanti, gira a destra, gira a sinistra | 1:code-a-path · G1-920 | sibling | French fr1-espace-figures-planes#7 | MAT25.5.1 MAT25.5.2 MAT25.10.2 |

#### La decina e i numeri fino a 20 — `it1-mat-decina-20` (8 lezioni, 3 settimane, gen)

metaTitle: La decina in classe prima: abaco, schede e UDA · metaDescription: La decina in classe prima: 8 lezioni in 3 settimane per raggruppare, usare l’abaco, leggere e scrivere i numeri fino a 20 e scoprire pari e dispari.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Dieci unità fanno una decina | 2:bundle-ten-ones · G2-206 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.1.2 |
| 2 | L’abaco: unità e decine | 1:abacus-tens-ones · it-math-2 | NEEDS | own Italian page | MAT25.1.2 |
| 3 | Da 11 a 19: una decina e unità | 1:tens-and-ones · G1-564 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.1.2 |
| 4 | I numeri in parole fino a 20 | 1:number-words · G1-223 G1-227 | existing | Finnish fi1-ma-luvut-0-20#1 | MAT25.1.2 |
| 5 | La linea dei numeri fino a 20 | 1:number-line-placement #la-linea-dei-numeri-fino-a · G1-275 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.2 |
| 6 | Il numero del giorno: da 11 a 19 | 1:number-of-the-day · G1-255 | existing | French fr1-nombres-jusqu-a-20#1 | MAT25.1.2 MAT25.C5 |
| 7 | Pari o dispari? Formo le coppie | 1:odd-even-pairs · G1-370 G1-369 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.8 |
| 8 | In fila: quanti sono davanti a me? | 1:ordinal-numbers #in-fila-quanti-sono-davanti-a · G1-905 | sibling | added (page in fr) | MAT25.1.2 |

#### Figure piane e figure solide — `it1-mat-figure` (7 lezioni, 2 settimane, gen–feb)

metaTitle: Figure geometriche in classe prima: UDA e schede · metaDescription: Figure geometriche in classe prima: 7 lezioni in 2 settimane con lati e vertici, tangram, figure sul quaderno, cubo, sfera e cilindro e metà allo specchio.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Riconosco le figure da lati e vertici | 1:shape-attributes · G1-381 G1-383 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.6 |
| 2 | Scrivo i nomi: triangolo, quadrato, rettangolo | 1:shape-attributes #scrivo-i-nomi-triangolo-quadrato-rettangolo · G1-382 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.6 |
| 3 | Disegno figure con il righello sui quadretti | 1:shapes-on-dot-paper · G1-918 | sibling | French fr1-espace-figures-planes#5 | MAT25.7.1 |
| 4 | Tangram: quale pezzo manca? | 1:tangram-compose · G1-354 G1-355 | existing | French fr1-solides-suites-donnees#5 | MAT25.7.1 |
| 5 | Cubo, parallelepipedo, sfera, cilindro, cono | 1:solids-and-their-faces · G1-914 | sibling | French fr1-solides-suites-donnees#1 | MAT25.6 |
| 6 | Costruisco con i cubetti guardando il modello | 1:build-from-a-model · G1-916 | sibling | French fr1-solides-suites-donnees#4 | MAT25.7.1 |
| 7 | L’altra metà: disegno la figura simmetrica | 2:symmetry-complete · G1-432 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.6 MAT25.7.1 |

#### Addizioni entro il 20 — `it1-mat-addizioni-20` (7 lezioni, 2 settimane, feb)

metaTitle: Addizioni entro il 20 in classe prima: schede e UDA · metaDescription: Addizioni entro il 20 in classe prima: 7 lezioni in 2 settimane con il doppio, il quasi doppio, il passaggio dalla decina e strategie da confrontare.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Il doppio: 6 + 6, 7 + 7, 8 + 8 | 1:doubles-halves · G1-287 G1-296 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.3.1 |
| 2 | Quasi doppi: 6 + 7 parte da 6 + 6 | 1:near-doubles · G1-449 | existing | Finnish fi1-ma-kymmenylitys#1 | MAT25.3.1 MAT25.3.2 |
| 3 | Prima arrivo a 10, poi vado avanti | 1:fluency-within-20 #prima-arrivo-a-10-poi-vado · G1-439 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.3.1 |
| 4 | Come calcoli 7 + 8? Confronto le strategie | 1:fluency-within-20 #come-calcoli-7-8-confronto-le · G1-674 | sibling | added (page in fi, de) | MAT25.3.1 MAT25.3.2 |
| 5 | Scambio gli addendi: 3 + 9 e 9 + 3 | 1:fact-families #scambio-gli-addendi-3-9-e · G1-562 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.3.1 MAT25.3.2 |
| 6 | Tre numeri: cerco prima gli amici del 10 | 1:add-three-addends · G1-445 G1-112 | existing | French fr1-calculer-jusqu-a-20#2 | MAT25.3.1 |
| 7 | Mi alleno: addizioni entro il 20 | 1:fluency-within-20 #mi-alleno-addizioni-entro-il-20 · G1-216 G1-561 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.3.1 |

#### Sottrazioni entro il 20 — `it1-mat-sottrazioni-20` (8 lezioni, 3 settimane, feb–mar)

metaTitle: Sottrazioni entro il 20 in classe prima: schede e UDA · metaDescription: Sottrazioni entro il 20 in classe prima: 8 lezioni in 3 settimane per togliere passando dal 10, contare la differenza e capire il segno di uguale.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Tolgo passando dal 10 | 1:fluency-within-20 #tolgo-passando-dal-10 · G1-556 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.3.1 |
| 2 | Penso all’addizione per sottrarre | 1:fact-families #penso-all-addizione-per-sottrarre · G1-566 | existing | Finnish fi1-ma-kymmenalitus#1 | MAT25.3.1 MAT25.3.2 |
| 3 | La differenza: conto in avanti da 8 a 12 | 1:count-on-back-hops #la-differenza-conto-in-avanti-da · G1-677 | sibling | added (page in fi, sv) | MAT25.3.1 MAT25.2 |
| 4 | La metà: 12 diviso in due | 1:doubles-halves #la-meta-12-diviso-in-due · G1-288 G1-297 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.3.1 |
| 5 | Famiglie di operazioni fino a 20 | 1:fact-families #famiglie-di-operazioni-fino-a-20 · G1-220 G1-222 | existing | Finnish fi1-ma-kymmenalitus#2 | MAT25.3.1 |
| 6 | Il segno = vuol dire «tanto quanto» | 1:true-false-equations · G1-453 | workshop | added | MAT25.3.1 MAT25.3.2 |
| 7 | Trovo il numero che manca fino a 20 | 1:missing-number-equations #trovo-il-numero-che-manca-fino · G1-215 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.3.1 |
| 8 | Mi alleno: sottrazioni entro il 20 | 1:fluency-within-20 #mi-alleno-sottrazioni-entro-il-20 · G1-217 G1-428 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.3.1 |

#### Problemi: dati, operazione, risposta — `it1-mat-problemi-20` (8 lezioni, 2 settimane, mar)

metaTitle: Problemi entro il 20: classe prima, UDA e schede · metaDescription: Problemi entro il 20 in classe prima: 8 lezioni in 2 settimane per trovare i dati, disegnare, scegliere l’operazione, scrivere la risposta e inventare domande.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Quale parte manca? | 1:word-problems #quale-parte-manca · G1-567 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.C2 MAT25.3.1 |
| 2 | Che cosa è successo? Quanti erano prima? | 1:word-problems #che-cosa-e-successo-quanti-erano · G1-568 G1-569 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.C2 MAT25.3.1 |
| 3 | Quanti in più? Problemi di confronto | 1:word-problems #quanti-in-piu-problemi-di-confronto · G1-511 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.C2 MAT25.3.1 |
| 4 | Il problema diventa una barra | 1:bar-model · G1-448 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.3.1 MAT25.C5 |
| 5 | Scrivo la domanda, disegno e rispondo | 1:word-problems #scrivo-la-domanda-disegno-e-rispondo · G1-571 G1-572 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.C1 MAT25.C2 |
| 6 | Problemi con tre numeri | 1:add-three-addends #problemi-con-tre-numeri · G1-570 | existing | French fr1-problemes#1 | MAT25.3.1 MAT25.C2 |
| 7 | Due domande, due operazioni | 1:two-step-word-problems · G1-908 | sibling | French fr1-problemes#2 | MAT25.C2 MAT25.3.1 |
| 8 | Tanti gruppi uguali: quanti in tutto? | 1:equal-group-stories · G1-922 | sibling | French fr1-problemes#3 | MAT25.C2 MAT25.3.1 |

#### Misuro lunghezze e confronto pesi — `it1-mat-misure` (5 lezioni, 2 settimane, apr)

metaTitle: Misure in classe prima: lunghezza e peso, UDA e schede · metaDescription: Le misure in classe prima: 5 lezioni in 2 settimane per stimare e misurare con passi, spanne, righello e metro e per confrontare i pesi con la bilancia.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Spanne, piedi e passi: prima stimo, poi misuro | 1:measure-length-units · G1-675 | sibling | added (page in de) | MAT25.7.2 MAT25.9 |
| 2 | Misuro senza spazi e senza sovrapposizioni | 1:measure-length-units #misuro-senza-spazi-e-senza-sovrapposizioni · G1-139 G1-574 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.9 MAT25.7.2 |
| 3 | Il righello: centimetri | 1:measure-length-units #il-righello-centimetri · G1-910 | sibling | Finnish fi1-ma-mittaaminen-ja-raha#1 | MAT25.7.2 MAT25.9 |
| 4 | Metro o centimetro? | 1:metre-and-centimetre · G1-909 | sibling | French fr1-longueurs-et-heures#1 | MAT25.9 MAT25.7.2 |
| 5 | Più pesante, più leggero, uguale | 1:compare-weights · G1-911 | sibling | French fr1-longueurs-et-heures#2 | MAT25.9 |

#### Giorni, mesi e orologio — `it1-mat-tempo` (8 lezioni, 2 settimane, apr)

metaTitle: L’orologio in classe prima: ore e mezze, schede e UDA · metaDescription: Giorni, mesi e orologio in classe prima: 8 lezioni in 2 settimane con ieri e domani, i dodici mesi, le ore in punto, le mezze ore e i momenti del giorno.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Ieri, oggi e domani | 1:days-months-seasons · G1-319 G1-322 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.9 |
| 2 | I dodici mesi dell’anno | 1:days-months-seasons #i-dodici-mesi-dell-anno · G1-320 G1-321 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.9 |
| 3 | I mesi e le stagioni | 1:days-months-seasons~season-wheel · G1-323 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.9 |
| 4 | Le ore in punto | 1:time-read · G1-148 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.9 |
| 5 | E mezza: la lancetta corta sta a metà strada | 1:time-read #e-mezza-la-lancetta-corta-sta · G1-149 G1-150 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.9 |
| 6 | Disegno le lancette | 1:time-set-hands · G1-233 G1-234 | existing | Finnish fi1-ma-kello-ja-kalenteri#1 | MAT25.9 |
| 7 | L’ora in parole | 1:time-read #l-ora-in-parole · G1-477 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.9 |
| 8 | Che ora è quando…? | 1:time-read #che-ora-e-quando · G1-913 | sibling | added (page in fr) | MAT25.9 |

#### Gli euro: conto, pago e ricevo il resto — `it1-mat-euro` (4 lezioni, 1 settimana, mag)

metaTitle: Gli euro in classe prima: monete, schede e UDA · metaDescription: Gli euro in classe prima: 4 lezioni in una settimana per riconoscere monete e banconote, comporre lo stesso prezzo in più modi, pagare e calcolare il resto.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Riconosco le monete e le conto | 1:coins · G1-228 G1-232 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | CIV.8.1 MAT25.3.1 |
| 2 | Monete e banconote: pago in modi diversi | 1:change-money · G1-912 | sibling | French fr1-monnaie#1 | CIV.8.1 MAT25.3.1 |
| 3 | Quale portafoglio vale di più? | 1:coins #quale-portafoglio-vale-di-piu · G1-921 | sibling | added (page in fr) | CIV.8.1 MAT25.3.1 |
| 4 | Al mercatino: compro e calcolo il resto | 2:shopping-money · G1-671 | sibling | added (page in fi, de) | MAT25.C2 MAT25.3.1 CIV.8.1 |

#### I numeri fino a 100 — `it1-mat-numeri-100` (7 lezioni, 2 settimane, mag)

metaTitle: I numeri fino a 100 in classe prima: schede e UDA · metaDescription: I numeri fino a 100 in classe prima: 7 lezioni in 2 settimane con decine e unità, tavola del cento, conteggi a salti, confronti e numeri in parole.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | La tavola del cento | 1:hundreds-chart · K-633 G1-129 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.1.1 MAT25.1.2 |
| 2 | Conto per decine: 10, 20, 30 | 1:tens-and-ones #conto-per-decine-10-20-30 · G1-563 G1-904 | sibling | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.1.2 |
| 3 | Decine e unità | 1:tens-and-ones #decine-e-unita · G1-120 G1-121 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.1.2 |
| 4 | Venti, trenta, quaranta: i numeri in parole | 1:number-words #venti-trenta-quaranta-i-numeri-in · G1-224 G1-226 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.1.2 |
| 5 | 1 in più, 10 in più | 1:one-ten-more-less · G1-131 G1-132 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.3.1 |
| 6 | Conto a salti di 2 e di 5 | 1:skip-counting · G1-125 G1-124 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.1.1 |
| 7 | Qual è il numero maggiore? | 1:compare-order-two-digit #qual-e-il-numero-maggiore · G1-137 G1-135 | existing | French fr1-nombres-jusqu-a-100#1 | MAT25.2 |

#### Primi calcoli con le decine — `it1-mat-calcolo-100` (5 lezioni, 1 settimana, mag–giu)

metaTitle: Calcoli con le decine in classe prima: schede e UDA · metaDescription: Calcoli con le decine in classe prima: 5 lezioni in una settimana per aggiungere e togliere decine e unità, saltare sulla linea vuota e calcolare + 9 in fretta.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Aggiungo e tolgo decine | 1:mental-math-to-100 · G1-558 G1-565 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.3.1 |
| 2 | Aggiungo e tolgo unità | 1:mental-math-to-100 #aggiungo-e-tolgo-unita · G1-559 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.3.1 |
| 3 | Salti sulla linea dei numeri vuota | 1:open-number-line · G1-438 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.3.1 MAT25.2 |
| 4 | Aggiungo 9: più 10, meno 1 | 1:mental-math-to-100 #aggiungo-9-piu-10-meno-1 · G1-906 | sibling | added (page in fr) | MAT25.3.1 MAT25.3.2 |
| 5 | Tolgo da una decina intera: 50 − 6 | 1:mental-math-to-100 #tolgo-da-una-decina-intera-50 · G1-907 | sibling | added (page in fr) | MAT25.3.1 MAT25.3.2 |

#### Raccolgo dati, gioco con il caso — `it1-mat-dati-caso` (4 lezioni, 1 settimana, giu)

metaTitle: Dati e probabilità in classe prima: schede e UDA · metaDescription: Dati e probabilità in classe prima: 4 lezioni in una settimana per intervistare i compagni, disegnare un grafico e decidere se è certo, possibile o impossibile.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Il grafico della nostra classe | 2:bar-graphs · G1-481 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.C3 |
| 2 | Conto, disegno il grafico, confronto | 1:picture-graphs-sort-count #conto-disegno-il-grafico-confronto · G1-142 G1-482 | workshop | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.C3 MAT25.8 MAT25.10.1 |
| 3 | Ne mancano due: trovo la regola | 1:patterns-missing · G1-155 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.8 |
| 4 | Certo, possibile, impossibile | 2:chance-certain-possible · G2-507 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT25.C4 |

#### Indizi, labirinti e codici — `it1-rag-indizi` (5 lezioni, 2 settimane, gen–feb)

metaTitle: Giochi di logica in classe prima: schede e UDA · metaDescription: Giochi di logica in classe prima: 5 lezioni in 2 settimane con differenze da contare, labirinti, sudoku di figure, indizi e un codice.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Quante differenze ci sono? | 1:find-the-differences · G1-413 G1-415 | existing | French fr1-enquetes-logiques#1 | MAT25.8 |
| 2 | La strada più breve | 1:mazes · G1-422 G1-423 | existing | French fr2-indices-et-raisons#2 | MAT25.5.1 |
| 3 | Sudoku di figure | 1:picture-sudoku · G1-158 G1-471 | workshop | English g1-detective-thinking#5 | MAT25.8 MAT25.C2 |
| 4 | Leggo gli indizi: chi è? | 1:logic-picture-clues · G1-349 | existing | French fr1-enquetes-logiques#5 | MAT25.C2 |
| 5 | Codice segreto: i numeri diventano lettere | 1:secret-code · G1-540 G1-542 | workshop | added | MAT25.10.1 |

### Classe seconda

#### Ripartiamo: i numeri fino a 100 — `it2-mat-ripartiamo` (8 lezioni, 2 settimane, set–ott)

metaTitle: I numeri fino a 100 in classe seconda: UDA e schede · metaDescription: I numeri fino a 100 in classe seconda: 8 lezioni in 2 settimane per ripassare decine e unità, calcolo entro il 20, tavola del cento, pari e dispari.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Me lo ricordo ancora? Calcolo fino a 20 | 1:fluency-within-20 #me-lo-ricordo-ancora-calcolo-fino · G1-208 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.3 |
| 2 | Il doppio e la metà fino a 20 | 1:doubles-halves #il-doppio-e-la-meta-fino · G1-271 G1-451 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.3 |
| 3 | Raggruppo per dieci: decine e unità | 2:bundle-ten-ones #raggruppo-per-dieci-decine-e-unita · G1-560 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.2 |
| 4 | Numeri in parole: ventotto, trentatré | 1:number-words #numeri-in-parole-ventotto-trentatre · G1-210 G1-225 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.2 |
| 5 | Il numero del giorno fino a 99 | 1:number-of-the-day #il-numero-del-giorno-fino-a · G1-257 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.2 MAT.T5 |
| 6 | Salti sulla tavola del cento | 2:hundreds-chart-moves · G2-321 G2-322 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.2 MAT.3.3 |
| 7 | Linee dei numeri che non partono da zero | 2:number-line-not-from-zero · G2-305 G2-310 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.2 |
| 8 | Pari e dispari fino a 100 | 2:odd-even · G2-352 G2-218 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.11 |

#### Calcolo a mente entro il 100 — `it2-mat-calcolo-mentale` (8 lezioni, 3 settimane, ott)

metaTitle: Calcolo a mente entro il 100: classe seconda, schede · metaDescription: Calcolo a mente entro il 100 in classe seconda: 8 lezioni in 3 settimane con gli amici del 100, i salti sulla linea vuota e le strategie da raccontare.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | La tabella dell’addizione avanti e indietro | 2:addition-tables-both-ways · G2-168 | sibling | French fr2-tables-addition#1 | MAT.3.3 |
| 2 | Gli amici del 100 | 1:bonds-to-100 · G1-440 | workshop | Finnish fi2-ma-paassalasku-0-100#1 | MAT.3.3 |
| 3 | Passo la decina: 38 + 5 | 1:mental-math-to-100 #passo-la-decina-38-5 · G1-557 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.3 |
| 4 | Addizioni a salti sulla linea vuota | 1:open-number-line #addizioni-a-salti-sulla-linea-vuota · G2-500 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.3 |
| 5 | Sottrazioni a salti sulla linea vuota | 1:open-number-line #sottrazioni-a-salti-sulla-linea-vuota · G2-501 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.3 |
| 6 | Decine con decine, unità con unità | 1:mental-math-to-100 #decine-con-decine-unita-con-unita · G2-504 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.3 |
| 7 | La mia strategia e la tua: 47 + 28 | 2:explain-strategies · G2-635 | sibling | added (page in de) | MAT.3.3 MAT.T3 |
| 8 | Mi alleno: calcolo a mente fino a 100 | 1:mental-math-to-100 #mi-alleno-calcolo-a-mente-fino · G1-446 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.3 |

#### Addizioni e sottrazioni in colonna — `it2-mat-colonna` (7 lezioni, 3 settimane, nov)

metaTitle: Addizioni e sottrazioni in colonna: classe seconda · metaDescription: Addizioni e sottrazioni in colonna in classe seconda: 7 lezioni in 3 settimane prima senza cambio, poi con riporto e prestito, dai blocchi al quaderno.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | In colonna senza cambio | 2:column-method · G2-251 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.4 |
| 2 | Addizioni con i blocchi: cambio 10 unità | 2:add-with-blocks · G1-573 G2-203 | existing | Finnish fi2-ma-paassalasku-0-100#2 | MAT.3.2 MAT.3.3 |
| 3 | Il riporto: dove scrivo la decina in più? | 1:column-addition-with-a-carry · G1-923 | sibling | French fr1-calculer-jusqu-a-100#1 | MAT.3.4 |
| 4 | Addizioni in colonna con il riporto | 2:column-method #addizioni-in-colonna-con-il-riporto · G2-255 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.4 |
| 5 | Sottrazioni con i blocchi: apro una decina | 2:subtract-with-blocks · G2-513 G2-205 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.2 MAT.3.3 |
| 6 | Sottrazioni in colonna con il prestito | 2:column-method #sottrazioni-in-colonna-con-il-prestito · G2-256 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.4 |
| 7 | Tre e quattro addendi in colonna | 2:column-method #tre-e-quattro-addendi-in-colonna · G2-514 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.4 |

#### Problemi: dati, domanda, operazione, risposta — `it2-mat-problemi` (6 lezioni, 3 settimane, nov–dic)

metaTitle: Problemi classe seconda: dati, operazione, risposta · metaDescription: Problemi in classe seconda: 6 lezioni in 3 settimane per trovare i dati e la domanda, disegnare uno schema a barre, usare due operazioni e inventare problemi.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Domanda, operazione, risposta | 2:two-step-word-problems · G2-506 | existing | Finnish fi2-ma-sanalliset-tehtavat#2 | MAT.3.3 MAT.T2 |
| 2 | Disegno il problema con le barre | 2:two-step-word-problems #disegno-il-problema-con-le-barre · G2-509 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.3 MAT.T2 |
| 3 | Quanti erano all’inizio? | 2:two-step-word-problems #quanti-erano-all-inizio · G2-510 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.3 MAT.T2 |
| 4 | Quanti in più, quanti in meno? | 2:two-step-word-problems #quanti-in-piu-quanti-in-meno · G2-512 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.3 MAT.T2 |
| 5 | Problemi con due operazioni | 2:two-step-word-problems #problemi-con-due-operazioni · G2-511 G2-489 | workshop | Finnish fi2-ma-sanalliset-tehtavat#1 | MAT.3.3 MAT.T2 |
| 6 | Che cosa posso calcolare? Invento la domanda | 2:ask-and-write-story-problems · G2-961 | sibling | added (page in fi, de, sv) | MAT.T1 MAT.T2 |

#### Linee, figure, solidi e simmetria — `it2-mat-figure` (8 lezioni, 3 settimane, gen)

metaTitle: Figure geometriche in classe seconda: UDA e schede · metaDescription: Figure geometriche in classe seconda: 8 lezioni in 3 settimane con rette e segmenti, lati e vertici, facce e spigoli, costruzioni e simmetria.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Punto, retta, segmento | 2:lines-parallel-perpendicular · G2-963 | sibling | Finnish fi3-ma-geometria#1 | MAT.3.9 MAT.3.10 |
| 2 | Classifico le figure: lati e vertici | 2:2d-attributes · G2-241 | existing | French fr2-figures-solides#1 | MAT.3.11 MAT.3.9 |
| 3 | Disegno figure sul quaderno a quadretti | 2:draw-shapes-on-grid · G2-964 | sibling | Finnish fi2-ma-kappaleet-ja-kuviot#4 | MAT.3.10 |
| 4 | I solidi intorno a noi | 2:solids-in-real-life · G2-243 | existing | French fr2-figures-solides#4 | MAT.3.9 |
| 5 | Facce, spigoli e vertici | 2:3d-faces-edges-vertices · G2-242 G2-245 G2-246 | existing | French fr1-solides-suites-donnees#2 | MAT.3.9 |
| 6 | La costruzione vista dall’alto | 2:cube-buildings-plans · G2-967 | sibling | French fr2-figures-solides#8 | MAT.3.10 |
| 7 | L’asse di simmetria | 2:symmetry-line · G2-247 G2-248 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.9 |
| 8 | Completo la figura simmetrica sui quadretti | 2:symmetry-complete #completo-la-figura-simmetrica-sui-quadretti · G2-253 G2-264 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.9 MAT.3.10 |

#### Dati, classificazioni e probabilità — `it2-mat-dati` (6 lezioni, 2 settimane, feb)

metaTitle: Dati, grafici e probabilità: classe seconda, schede · metaDescription: Dati e probabilità in classe seconda: 6 lezioni in 2 settimane con tabelle a doppia entrata, grafici a colonne, ideogrammi, regole da scoprire e un sacchetto.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Dalle stanghette al grafico a colonne | 2:bar-graphs #dalle-stanghette-al-grafico-a-colonne · G2-239 G2-237 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.13 |
| 2 | La tabella: riga, colonna e la mia domanda | 2:chart-words-and-own-questions · G2-940 | sibling | Finnish fi2-ma-taulukot-ja-diagrammit#1 | MAT.3.13 |
| 3 | L’ideogramma: un disegno vale due | 2:scaled-pictograph · G2-238 | existing | French fr2-donnees-quadrillages#1 | MAT.3.13 |
| 4 | La nostra indagine: che cosa dice il grafico? | 2:what-the-graph-tells · G2-971 | sibling | Finnish fi2-ma-taulukot-ja-diagrammit#2 | MAT.3.13 |
| 5 | Con quale regola? Scopro il criterio | 2:find-the-sorting-rule · it-math-3 | NEEDS | own Italian page | MAT.3.12 MAT.3.11 |
| 6 | Esperimento: estraggo e conto | 2:chance-certain-possible #esperimento-estraggo-e-conto · G2-508 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.13 |

#### La moltiplicazione: tante volte lo stesso numero — `it2-mat-moltiplicazione` (6 lezioni, 2 settimane, feb)

metaTitle: La moltiplicazione in classe seconda: UDA e schede · metaDescription: La moltiplicazione in classe seconda: 6 lezioni in 2 settimane dall’addizione ripetuta agli schieramenti, con il segno × e i nomi dei numeri dell’operazione.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Gruppi uguali: aggiungo sempre lo stesso | 2:equal-groups-times · G2-209 G2-213 | existing | French fr2-multiplication#1 | MAT.3.3 |
| 2 | Dall’addizione alla moltiplicazione: il segno × | 2:equal-groups-times #dall-addizione-alla-moltiplicazione-il-segno · G2-210 | existing | French fr2-multiplication#1 | MAT.3.3 |
| 3 | Schieramenti: righe e colonne | 2:arrays · G2-211 G2-212 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.3 |
| 4 | Quanti quadrati? Uso la moltiplicazione | 2:arrays #quanti-quadrati-uso-la-moltiplicazione · G2-515 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.3 |
| 5 | Giro lo schieramento: 3 × 5 e 5 × 3 | 3:commutative · G3-314 | existing | Finnish fi2-ma-kertolasku-alkaa#2 | MAT.3.3 |
| 6 | Addendi, somma, differenza, fattori, prodotto | 2:math-vocabulary · G2-973 | sibling | Finnish fi2-ma-kertotaulut-3-ja-4#1 | MAT.3.3 |

#### Le tabelline del 2, 3, 4, 5 e 10 — `it2-mat-tabelline` (7 lezioni, 3 settimane, mar)

metaTitle: Tabelline del 2, 3, 4, 5 e 10: classe seconda, schede · metaDescription: Le tabelline del 2, 3, 4, 5 e 10 in classe seconda: 7 lezioni in 3 settimane con salti, schieramenti e trucchi per ricordarle a memoria con sicurezza.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | La tabellina è una fila di salti | 3:mult-number-line · G3-308 | existing | French fr3-tables-multiplication#1 | MAT.3.1 MAT.3.4 |
| 2 | La tabellina del 2 | 3:times-tables · G3-364 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.4 |
| 3 | La tabellina del 10 e quella del 5 | 3:times-tables #la-tabellina-del-10-e-quella · G3-366 G3-365 | existing | English g3-division#3 | MAT.3.4 |
| 4 | Conto per 3 e per 4 | 2:skip-count-3-4 · G2-207 G2-208 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.1 MAT.3.4 |
| 5 | La tabellina del 3 | 3:times-tables #la-tabellina-del-3 · G3-367 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.4 |
| 6 | La tabellina del 4 | 3:times-tables #la-tabellina-del-4 · G3-368 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.4 |
| 7 | Tabelline mescolate: 2, 3, 4, 5 e 10 | 2:tables-1-to-5-and-10-mixed · G2-145 | sibling | Finnish fi2-ma-kertotaulut-3-ja-4#2 | MAT.3.4 |

#### La divisione: distribuire e raggruppare — `it2-mat-divisione` (5 lezioni, 2 settimane, apr)

metaTitle: La divisione in classe seconda: schede e UDA · metaDescription: La divisione in classe seconda: 5 lezioni in 2 settimane per distribuire in parti uguali, formare gruppi, usare il segno : e scegliere l’operazione.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Distribuisco in parti uguali | 2:share-and-group · G2-216 | existing | Finnish fi2-ma-jakolasku#1 | MAT.3.3 |
| 2 | Raggruppo: quanti gruppi vengono? | 2:share-and-group #raggruppo-quanti-gruppi-vengono · G2-217 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.3 |
| 3 | Il segno : divido tutto | 3:division-sharing · G3-309 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.3 |
| 4 | Moltiplicazione e divisione sono legate | 3:mult-div-relationship · G3-311 | existing | French fr3-division#2 | MAT.3.3 MAT.3.4 |
| 5 | Quale operazione? + − × : | 2:choose-the-operation · G2-146 | sibling | Finnish fi2-ma-jakolasku#4 | MAT.T2 |

#### Misure: lunghezza, peso, capacità — `it2-mat-misure` (8 lezioni, 3 settimane, apr–mag)

metaTitle: Le misure in classe seconda: lunghezza, peso, capacità · metaDescription: Le misure in classe seconda: 8 lezioni in 3 settimane per stimare con il corpo e poi misurare in metri, centimetri, chilogrammi, grammi, litri e decilitri.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Passi, braccia, spanne: stimo da qui | 2:estimate-with-my-body · it-math-4 | NEEDS | own Italian page | MAT.3.6 MAT.3.14 |
| 2 | Misuro con il righello | 2:measure-with-ruler · G2-235 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.14 |
| 3 | Metro e centimetro: stimo, poi misuro | 2:estimate-lengths · G2-637 | sibling | added (page in fi, sv) | MAT.3.14 |
| 4 | Quanto è più lungo? | 2:compare-lengths · G2-236 G2-518 | existing | Finnish fi2-ma-pituus-massa-tilavuus#1 | MAT.3.14 |
| 5 | Il chilogrammo: peso e confronto | 2:mass-grams · G2-632 | sibling | added (page in fi, sv) | MAT.3.14 |
| 6 | Il peso in grammi | 2:mass-grams #il-peso-in-grammi · G2-261 | existing | Finnish fi2-ma-pituus-massa-tilavuus#2 | MAT.3.14 |
| 7 | La caraffa graduata: decilitri | 2:read-jugs · G2-503 | existing | added (page in fr, fi, da, no, sv) | MAT.3.14 |
| 8 | Quale unità di misura scelgo? | 2:choose-units · G2-477 G2-160 | sibling | French fr2-longueurs-masses#1 | MAT.3.14 |

#### L’orologio e il calendario — `it2-mat-tempo` (7 lezioni, 2 settimane, mag)

metaTitle: L’orologio in classe seconda: quarti d’ora, schede · metaDescription: L’orologio in classe seconda: 7 lezioni in 2 settimane con le tre e un quarto, i minuti di 5 in 5, il calendario e la durata delle attività di ogni giorno.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Disegno le lancette: i quarti d’ora | 1:time-set-hands #disegno-le-lancette-i-quarti-d · G1-235 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.14 |
| 2 | Le tre e un quarto, le tre meno un quarto | 2:time-5-min-quarter · G2-250 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.14 |
| 3 | Di cinque in cinque minuti | 1:time-set-hands #di-cinque-in-cinque-minuti · G1-236 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.14 |
| 4 | Che ora è? | 2:time-5-min-quarter #che-ora-e · G2-249 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.14 |
| 5 | Leggo il calendario | 2:calendar · G2-277 G2-298 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.14 |
| 6 | Trovo la data e conto i giorni | 2:calendar #trovo-la-data-e-conto-i · G2-312 G2-296 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.14 |
| 7 | Quanto dura? Dall’inizio alla fine | 3:elapsed-duration · G2-633 | sibling | French fr2-heure-monnaie#2 | MAT.3.14 |

#### Euro e centesimi: spesa e resto — `it2-mat-euro` (6 lezioni, 2 settimane, mag)

metaTitle: Euro e centesimi in classe seconda: schede e UDA · metaDescription: Euro e centesimi in classe seconda: 6 lezioni in 2 settimane per contare monete e banconote, leggere un prezzo con la virgola, pagare e controllare il resto.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Pago il prezzo esatto | 2:shopping-money #pago-il-prezzo-esatto · G2-472 G2-291 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | CIV.8.1 MAT.T2 |
| 2 | Il borsellino: euro e centesimi | 2:shopping-money #il-borsellino-euro-e-centesimi · G2-162 | sibling | added (page in fr) | MAT.3.3 CIV.8.1 |
| 3 | Il prezzo con la virgola: 2,05 € | 2:price-with-a-comma · G2-163 | sibling | French fr2-heure-monnaie#3 | MAT.3.5 CIV.8.1 |
| 4 | Quanto resto? Bastano i soldi? | 2:shopping-money #quanto-resto-bastano-i-soldi · G2-293 G2-294 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | CIV.8.1 MAT.T2 |
| 5 | Pago con le banconote e controllo il resto | 2:shopping-money #pago-con-le-banconote-e-controllo · G2-631 | sibling | added (page in fi, sv) | MAT.3.3 CIV.8.1 |
| 6 | 100 centesimi e 60 minuti: due cambi diversi | 2:convert-money-time-units · G2-970 | sibling | Finnish fi2-ma-raha#1 | MAT.3.14 CIV.8.1 |

#### Oltre il 100: centinaia, decine, unità — `it2-mat-oltre-100` (6 lezioni, 2 settimane, mag–giu)

metaTitle: Le centinaia in classe seconda: abaco, schede e UDA · metaDescription: I numeri oltre il 100 in classe seconda: 6 lezioni in 2 settimane con l’abaco a tre aste, il valore delle cifre, il confronto e 100 in più o in meno.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | L’abaco con tre aste: h, da, u | 2:abacus-hundreds · it-math-5 | NEEDS | own Italian page | MAT.3.2 |
| 2 | Leggo i blocchi: h, da, u | 2:read-build-3-digit · G2-222 G2-227 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.2 |
| 3 | Scompongo: 347 = 300 + 40 + 7 | 2:expanded-form-digit-value · G2-223 G2-401 | existing | Finnish fi2-ma-luvut-0-1000#1 | MAT.3.2 |
| 4 | Quanto vale questa cifra? | 2:expanded-form-digit-value #quanto-vale-questa-cifra · G2-225 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.2 |
| 5 | Confronto e metto in ordine | 2:compare-order-3-digit · G2-219 G2-220 | existing | French fr2-nombres-jusqu-a-1000#1 | MAT.3.2 |
| 6 | 100 in più, 100 in meno | 2:hundred-more-less · G2-226 | existing | French fr2-calcul-pose-1000#1 | MAT.3.3 MAT.3.2 |

#### Percorsi, mappe e coordinate — `it2-mat-percorsi` (4 lezioni, 1 settimana, giu)

metaTitle: Percorsi e coordinate in classe seconda: coding, UDA · metaDescription: Percorsi e coordinate in classe seconda: 4 lezioni in una settimana per leggere una mappa, dare istruzioni, scrivere e correggere un programma, trovare caselle.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Il percorso sulla mappa: lo faccio e lo racconto | 2:routes-on-a-plan · G2-962 | sibling | French fr2-donnees-quadrillages#3 | MAT.3.8 |
| 2 | Scrivo un programma per il robot | 2:program-a-path · G2-167 | sibling | French fr2-donnees-quadrillages#4 | MAT.3.8 |
| 3 | Correggo il programma di frecce | 1:map-key #correggo-il-programma-di-frecce · G2-505 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.8 |
| 4 | Le coordinate sulla griglia | 2:grid-coordinates · G2-279 G2-302 | existing | French fr2-donnees-quadrillages#2 | MAT.3.7 MAT.3.13 |

#### Provo, controllo, spiego — `it2-rag-prova` (5 lezioni, 1 settimana, gen)

metaTitle: Problemi di logica in classe seconda: schede e UDA · metaDescription: Problemi di logica in classe seconda: 5 lezioni in una settimana per trovare differenze, leggere indizi, cercare tutte le possibilità e procedere per tentativi.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Dieci differenze da trovare e scrivere | 2:find-differences · G2-388 G2-389 | existing | French fr2-indices-et-raisons#1 | MAT.3.11 MAT.T3 |
| 2 | Tre indizi, una risposta | 2:logic-grid · G2-319 | existing | French fr2-indices-et-raisons#4 | MAT.3.13 MAT.T2 |
| 3 | Sì, no, oppure: indizi più difficili | 2:logic-grid #si-no-oppure-indizi-piu-difficili · G2-344 G2-345 | existing | French fr3-atelier-logique#1 | MAT.3.13 MAT.T2 MAT.T4 |
| 4 | Berretti e guanti: trovo tutti i modi | 2:find-all-combinations · G2-943 | sibling | added (page in fi, de, sv) | MAT.T2 |
| 5 | Provo, controllo e correggo | 2:guess-and-check · G2-002 | sibling | added (page in fi, sv) | MAT.T2 MAT.T3 |

### Classe terza

#### I numeri fino a 1.000 — `it3-mat-numeri-1000` (7 lezioni, 2 settimane, set–ott)

metaTitle: I numeri fino a 1000 in classe terza: UDA e schede · metaDescription: I numeri fino a 1000 in classe terza: 7 lezioni in 2 settimane con centinaia, decine e unità, numeri in cifre e in parole, calcolo a mente e arrotondamento.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Mille: 10 centinaia, 100 decine, 1.000 unità | 3:thousand-bundled · G3-282 | sibling | Finnish fi3-ma-luvut-0-1000-pyoristaminen#1 | MAT.3.2 |
| 2 | Leggo e scrivo i numeri fino a 1.000 | 3:represent-numbers-to-1000 · G3-283 | sibling | Finnish fi3-ma-luvut-0-1000-pyoristaminen#2 | MAT.3.2 MAT.T5 |
| 3 | Quale cifra decide? Confronto i numeri | 2:compare-order-3-digit #quale-cifra-decide-confronto-i-numeri · G2-398 G2-399 | workshop | added | MAT.3.2 |
| 4 | Calcolo a mente con centinaia e decine | 3:mental-math-hundreds-tens · G3-633 | sibling | added (page in fi, de) | MAT.3.3 |
| 5 | Arrotondo alla decina | 2:round-to-ten · G2-221 G2-346 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.3 |
| 6 | Arrotondo al centinaio | 3:rounding · G3-388 G3-323 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.3 |
| 7 | Scopro la regola della successione | 3:arithmetic-patterns · G3-326 G3-329 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.1 |

#### Addizioni e sottrazioni in colonna fino a 1.000 — `it3-mat-colonna-1000` (8 lezioni, 2 settimane, ott)

metaTitle: Addizioni e sottrazioni in colonna: classe terza · metaDescription: Addizioni e sottrazioni in colonna in classe terza: 8 lezioni in 2 settimane con riporto e prestito, la prova, la stima e problemi con due operazioni.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Addizioni in colonna con il riporto | 3:column-regrouping · G3-359 G3-361 | existing | Finnish fi3-ma-yhteenlasku-allekkain#1 | MAT.3.4 |
| 2 | Spiego ogni passo e trovo l’errore | 3:explain-written-addition · G3-291 | sibling | Finnish fi3-ma-yhteenlasku-allekkain#2 | MAT.3.4 MAT.T3 |
| 3 | Sottrazioni in colonna con il prestito | 3:column-regrouping #sottrazioni-in-colonna-con-il-prestito · G3-360 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.4 |
| 4 | Sottrazioni con lo zero: 500 − 236 | 3:column-regrouping #sottrazioni-con-lo-zero-500-236 · G3-362 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.4 |
| 5 | La prova: controllo con l’operazione inversa | 3:check-results · G3-292 | sibling | Finnish fi3-ma-vahennyslasku-allekkain#1 | MAT.3.3 MAT.T2 |
| 6 | Stimo la somma prima di calcolare | 3:estimate-by-rounding · G3-389 | existing | Finnish fi3-ma-yhteenlasku-allekkain#3 | MAT.3.3 MAT.T2 |
| 7 | Problemi con due operazioni fino a 1.000 | 3:two-step-word-problems · G3-485 | existing | Finnish fi3-ma-vahennyslasku-allekkain#2 | MAT.3.4 MAT.T2 |
| 8 | Mi alleno: riporto e prestito insieme | 3:column-regrouping #mi-alleno-riporto-e-prestito-insieme · G3-357 G3-363 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.4 |

#### Le tabelline del 6, 7, 8 e 9 — `it3-mat-tabelline` (8 lezioni, 3 settimane, ott–nov)

metaTitle: Tabelline del 6, 7, 8 e 9 in classe terza: schede · metaDescription: Le tabelline del 6, 7, 8 e 9 in classe terza: 8 lezioni in 3 settimane con trucchi, scomposizioni, tavola pitagorica e i primi problemi con i gruppi uguali.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Ripasso le tabelline che so già | 3:times-tables #ripasso-le-tabelline-che-so-gia · G3-358 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.4 |
| 2 | La tabellina del 6 e quella del 7 con i trucchi | 3:times-tables #la-tabellina-del-6-e-quella · G3-402 G3-482 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.4 |
| 3 | Mi alleno con la tabellina del 7 | 3:times-tables #mi-alleno-con-la-tabellina-del · G3-403 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.4 |
| 4 | La tabellina dell’8 | 3:times-tables #la-tabellina-dell-8 · G3-404 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.4 |
| 5 | La tabellina del 9 | 3:times-tables #la-tabellina-del-9 · G3-405 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.4 |
| 6 | Trucchi per le tabelline: il doppio e il 10 | 3:commutative #trucchi-per-le-tabelline-il-doppio · G3-410 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.3 MAT.3.4 |
| 7 | Scompongo 7 × 8 e completo la tavola pitagorica | 3:times-tables #scompongo-7-8-e-completo-la · G3-483 G3-407 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.4 |
| 8 | Problemi con la moltiplicazione | 3:muldiv-word-problems · G3-371 G3-375 | existing | French fr3-problemes-donnees#2 | MAT.3.4 MAT.T2 |

#### La divisione e il resto — `it3-mat-divisione` (6 lezioni, 2 settimane, nov–dic)

metaTitle: Divisioni con il resto in classe terza: schede e UDA · metaDescription: Divisioni con il resto in classe terza: 6 lezioni in 2 settimane con salti indietro, gruppi, fattore mancante, resto e problemi da distinguere.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Quante volte posso togliere? | 3:division-repeated-subtraction · G3-310 | existing | French fr3-division#1 | MAT.3.3 |
| 2 | Il fattore mancante e la famiglia di × e : | 3:mult-div-relationship #il-fattore-mancante-e-la-famiglia · G3-312 G3-369 | existing | French fr3-division#2 | MAT.3.3 MAT.3.4 |
| 3 | Distribuisco o raggruppo? Due tipi di problema | 3:muldiv-word-problems #distribuisco-o-raggruppo-due-tipi-di · G3-372 G3-373 | existing | French fr3-problemes-donnees#2 | MAT.3.4 MAT.T2 |
| 4 | Che cosa avanza? Il resto | 3:division-remainder · G3-380 G3-377 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.3 |
| 5 | Divisioni con il resto in riga | 3:division-remainder #divisioni-con-il-resto-in-riga · G3-384 G3-381 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.3 |
| 6 | Il resto è sempre minore del divisore | 3:division-remainder #il-resto-e-sempre-minore-del · G3-382 G3-383 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.3 MAT.T3 |

#### Moltiplicazioni più grandi: a mente e in colonna — `it3-mat-moltiplicazione-colonna` (6 lezioni, 2 settimane, gen)

metaTitle: Moltiplicazioni in colonna: classe terza, schede · metaDescription: Moltiplicazioni in colonna in classe terza: 6 lezioni in 2 settimane, da × 10 e × 100 alla scomposizione di 4 × 37, fino al calcolo in colonna con il riporto.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Moltiplico per 10, per 100 e per le decine | 3:multiply-multiples-of-10 · G3-635 | sibling | added (page in fr, de) | MAT.3.3 MAT.3.4 |
| 2 | Scompongo: 4 × 37 = 4 × 30 + 4 × 7 | 3:multiply-in-steps · G3-636 | sibling | added (page in fr, fi, de) | MAT.3.3 |
| 3 | La moltiplicazione in colonna | 3:written-multiplication · G3-989 | sibling | French fr3-multiplier-de-grands-nombres#2 | MAT.3.4 |
| 4 | Il doppio, il triplo, il quadruplo | 3:times-as-many · G3-910 | sibling | French fr3-problemes-donnees#4 | MAT.3.3 MAT.T5 |
| 5 | A mente, in colonna o basta una stima? | 3:choose-method-exact-or-estimate · G3-990 | sibling | added (page in de) | MAT.3.3 MAT.T2 |
| 6 | Due operazioni: moltiplico e divido | 3:two-step-word-problems #due-operazioni-moltiplico-e-divido · G3-486 | existing | Finnish fi3-ma-kertolasku-allekkain#3 | MAT.3.4 MAT.T2 |

#### Divisioni in colonna — `it3-mat-divisione-colonna` (5 lezioni, 2 settimane, feb)

metaTitle: Divisioni in colonna in classe terza: spiegazione e schede · metaDescription: Divisioni in colonna in classe terza: 5 lezioni in 2 settimane per scomporre il dividendo, imparare i passi uno alla volta, fare la prova e risolvere problemi.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Divido un pezzo alla volta: 84 : 4 | 3:divide-in-steps · G3-637 | sibling | added (page in de) | MAT.3.3 |
| 2 | La divisione in colonna: i passi | 3:written-division · it-math-6 | NEEDS | own Italian page | MAT.3.4 |
| 3 | Dividendo, divisore, quoziente e resto | 3:operation-words · G3-297 | sibling | French fr3-calcul-pose#1 | MAT.3.3 |
| 4 | Problemi: moltiplico o divido? | 3:muldiv-word-problems #problemi-moltiplico-o-divido · G3-374 G3-370 | existing | French fr3-problemes-donnees#3 | MAT.3.4 MAT.T2 |
| 5 | Tre problemi misti in un foglio | 3:muldiv-word-problems #tre-problemi-misti-in-un-foglio · G3-376 | existing | French fr3-problemes-donnees#3 | MAT.3.4 MAT.T2 |

#### Oltre il mille: le migliaia — `it3-mat-migliaia` (6 lezioni, 2 settimane, feb–mar)

metaTitle: Le migliaia in classe terza: schede e UDA · metaDescription: Le migliaia in classe terza: 6 lezioni in 2 settimane per leggere, comporre e confrontare i numeri fino a 9.999, calcolare a mente e risolvere problemi.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Migliaia, centinaia, decine, unità | 3:thousand-bundled #migliaia-centinaia-decine-unita · G3-170 | sibling | French fr3-nombres-jusqu-a-10000#2 | MAT.3.2 |
| 2 | Confronto numeri di quattro cifre | 3:compare-4-digit · G3-325 | existing | French fr3-nombres-jusqu-a-10000#4 | MAT.3.2 |
| 3 | Compreso tra, precedente, successivo | 3:compare-order-to-10000 · G3-172 | sibling | French fr3-nombres-jusqu-a-10000#5 | MAT.3.2 |
| 4 | Arrotondo alla decina e al centinaio | 3:rounding #arrotondo-alla-decina-e-al-centinaio · G3-390 G3-391 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.3 |
| 5 | Aggiungo 38, tolgo 29: passo dalla decina | 3:mental-math-hundreds-tens #aggiungo-38-tolgo-29-passo-dalla · G3-173 | sibling | added (page in fr) | MAT.3.3 |
| 6 | Problemi con numeri grandi e schema a barre | 3:word-problems-with-sketch · G3-175 | sibling | French fr3-problemes-donnees#1 | MAT.3.4 MAT.T2 |

#### Rette, angoli e figure — `it3-mat-geometria` (7 lezioni, 2 settimane, mar)

metaTitle: Rette, angoli e figure in classe terza: UDA e schede · metaDescription: Geometria in classe terza: 7 lezioni in 2 settimane con rette parallele e perpendicolari, angoli, quadrilateri, assi di simmetria, riga, squadra e compasso.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Segmento, punto medio, angolo | 2:geometry-words · G2-165 | sibling | French fr2-figures-solides#2 | MAT.3.9 |
| 2 | A caccia di angoli retti | 3:right-angles · G3-341 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.9 |
| 3 | Rette parallele e perpendicolari | 3:geodreieck-parallel-perpendicular · G3-299 | sibling | added (page in de) | MAT.3.9 MAT.3.10 |
| 4 | I quadrilateri: quando è un rettangolo? | 3:classify-quadrilaterals · G3-340 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.9 MAT.3.11 |
| 5 | Quanti assi di simmetria? | 3:symmetry · G3-342 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.5.10 |
| 6 | Disegno con riga, squadra e compasso | 2:draw-with-instruments · G2-166 | sibling | French fr2-figures-solides#3 | MAT.3.10 |
| 7 | Lo sviluppo del cubo | 3:cube-nets-and-tipping · G3-994 | sibling | French fr3-solides-patrons#3 | MAT.3.9 MAT.3.10 |

#### Perimetro e area — `it3-mat-perimetro-area` (6 lezioni, 2 settimane, mar–apr)

metaTitle: Perimetro e area in classe terza: schede e UDA · metaDescription: Perimetro e area in classe terza: 6 lezioni in 2 settimane per camminare sul contorno, misurare i lati, contare i quadretti e confrontare figure diverse.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Il perimetro: cammino sul contorno | 3:perimeter · G3-337 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.14 |
| 2 | Misuro i lati e calcolo il perimetro | 3:perimeter #misuro-i-lati-e-calcolo-il · G3-179 G3-490 | sibling | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.14 |
| 3 | Stesso perimetro, forma diversa | 3:same-perimeter · G3-339 | existing | French fr3-perimetre-figures#4 | MAT.3.14 |
| 4 | L’area: conto i quadretti | 3:area-model · G3-313 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.14 |
| 5 | L’area del rettangolo: moltiplico i lati | 3:area-model #l-area-del-rettangolo-moltiplico-i · G3-488 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.14 |
| 6 | Stessa area, forma diversa | 3:same-area · G3-338 | existing | English g3-area-perimeter-volume#3 | MAT.3.14 |

#### Misure di lunghezza, peso e capacità — `it3-mat-misure` (7 lezioni, 2 settimane, apr)

metaTitle: Le misure in classe terza: metro, chilo e litro, schede · metaDescription: Le misure in classe terza: 7 lezioni in 2 settimane dal millimetro al chilometro, dal grammo al chilo, dal centilitro al litro, con equivalenze facili.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | I millimetri: misuro con precisione | 2:measure-with-ruler #i-millimetri-misuro-con-precisione · G3-638 | sibling | added (page in fi, de) | MAT.3.14 |
| 2 | Metro, decimetro, centimetro, millimetro | 3:convert-and-order-quantities · G3-176 | sibling | French fr3-perimetre-figures#1 | MAT.3.14 |
| 3 | Il chilometro: 1 km = 1.000 m | 3:kilometres-and-metres · G3-639 | sibling | French fr3-perimetre-figures#3 | MAT.3.14 |
| 4 | Grammo, etto, chilogrammo | 3:weights-benchmarks-weighing · G3-294 | sibling | French fr3-grandeurs-monnaie#3 | MAT.3.14 |
| 5 | Problemi con i pesi | 3:weight-word-problems · G3-295 | sibling | French fr3-grandeurs-monnaie#5 | MAT.3.14 MAT.T2 |
| 6 | Litro, decilitro, centilitro | 3:litre-decilitre-centilitre · G3-180 | sibling | French fr3-grandeurs-monnaie#6 | MAT.3.14 |
| 7 | Torri di cubetti: quanto spazio occupano? | 3:volume-cubes · G3-346 | existing | French fr2-figures-solides#7 | MAT.3.14 |

#### Orologio, orari e temperatura — `it3-mat-tempo-temperatura` (7 lezioni, 2 settimane, apr–mag)

metaTitle: L’orologio in classe terza: minuti e 24 ore, schede · metaDescription: Tempo e temperatura in classe terza: 7 lezioni in 2 settimane con i minuti, le 24 ore, la durata, l’orario dell’autobus, il termometro e i gradi sotto zero.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | L’ora al minuto | 3:time-to-minute · G3-354 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.14 |
| 2 | Le sette e mezza di sera sono le 19:30 | 3:time-12-24 · G3-355 | existing | French fr2-heure-monnaie#1 | MAT.3.14 |
| 3 | Quanto tempo è passato? | 3:elapsed-duration #quanto-tempo-e-passato · G3-344 G3-475 | workshop | French fr3-heure-durees#1 | MAT.3.14 |
| 4 | Aggiungo e tolgo ore e minuti | 3:add-subtract-time · G3-356 | existing | French fr3-heure-durees#2 | MAT.3.14 |
| 5 | Leggo l’orario dell’autobus | 3:timetables · G3-850 | sibling | Finnish fi3-ma-aika-ja-lampotila#3 | MAT.3.13 |
| 6 | Leggo il termometro | 3:thermometer · G3-345 | existing | French fr3-grandeurs-monnaie#2 | MAT.3.14 |
| 7 | Sotto zero: più freddo di 0 °C | 3:temperatures-below-zero · G3-196 | sibling | Finnish fi3-ma-aika-ja-lampotila#5 | MAT.3.14 |

#### Numeri decimali ed euro — `it3-mat-decimali-euro` (6 lezioni, 2 settimane, mag)

metaTitle: Numeri decimali ed euro in classe terza: schede · metaDescription: Numeri decimali ed euro in classe terza: 6 lezioni in 2 settimane con decimi e centesimi, prezzi in colonna, stime della spesa e un piano di risparmio.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | I decimi: 3/10 e 0,3 | 3:tenths-and-decimals · G3-195 | sibling | Finnish fi3-ma-desimaaliluvut-ja-raha#1 | MAT.3.5 |
| 2 | La virgola nei prezzi e nelle lunghezze | 3:comma-notation-money-length · G3-640 | sibling | added (page in fi, de) | MAT.3.5 CIV.8.1 |
| 3 | Prezzi in colonna: virgola sotto virgola | 3:add-subtract-prices · G3-181 | sibling | French fr3-grandeurs-monnaie#1 | MAT.3.5 |
| 4 | Bastano i soldi? Arrotondo agli euro | 3:estimate-by-rounding #bastano-i-soldi-arrotondo-agli-euro · G3-641 | sibling | Finnish fi3-ma-desimaaliluvut-ja-raha#3 | MAT.3.5 MAT.T2 |
| 5 | Costo di uno, costo di tanti | 3:quantity-and-price · G3-280 | sibling | added (page in de) | MAT.3.13 MAT.T2 |
| 6 | Spesa, guadagno, risparmio: il mio piano | 3:savings-plans-decisions · G3-908 | sibling | added (page in en) | CIV.8.2 CIV.8.3 |

#### Dati e probabilità — `it3-mat-dati-probabilita` (7 lezioni, 2 settimane, mag)

metaTitle: Dati e probabilità in classe terza: schede e UDA · metaDescription: Dati e probabilità in classe terza: 7 lezioni in 2 settimane con grafici, tabelle a doppia entrata, un’indagine tua, combinazioni e il gioco dei sacchetti.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Il grafico a colonne con la scala | 3:scaled-graphs · G3-332 G3-334 | existing | French fr3-problemes-donnees#8 | MAT.3.13 |
| 2 | Un disegno vale cinque | 3:scaled-graphs #un-disegno-vale-cinque · G3-333 | existing | French fr3-problemes-donnees#9 | MAT.3.13 |
| 3 | La tabella a doppia entrata | 3:two-way-table · G3-183 | sibling | French fr3-problemes-donnees#7 | MAT.3.13 |
| 4 | La mia indagine: dalla domanda al grafico | 3:scaled-graphs #la-mia-indagine-dalla-domanda-al · G3-632 | sibling | Finnish fi3-ma-tilastot-ja-todennakoisyys#2 | MAT.3.13 |
| 5 | È più probabile da quale sacchetto? | 3:chance-more-likely · G3-484 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.13 |
| 6 | Prevedo, estraggo, confronto | 3:chance-experiments · G3-288 | sibling | added (page in de) | MAT.3.13 MAT.T4 |
| 7 | Quante combinazioni? Tabella e diagramma ad albero | 3:count-all-possibilities · G3-646 | sibling | French fr3-problemes-donnees#6 | MAT.3.13 MAT.T2 |

#### Le prime frazioni — `it3-mat-frazioni` (7 lezioni, 2 settimane, mag–giu)

metaTitle: Le frazioni in classe terza: schede e UDA · metaDescription: Le frazioni in classe terza: 7 lezioni in 2 settimane per dividere in parti uguali, leggere, confrontare e trovare la frazione di un gruppo.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Parti uguali o no? | 3:partition-equal-areas · G3-343 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.5 |
| 2 | Do un nome alla frazione: numeratore e denominatore | 3:fraction-unit-build · G3-315 G3-316 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.5 |
| 3 | Trovo l’intero | 3:whole-from-unit · G3-321 | existing | French fr2-pair-impair-fractions#4 | MAT.3.5 |
| 4 | La frazione di un gruppo | 3:fraction-of-set · G3-320 | existing | French fr3-fractions#3 | MAT.3.5 |
| 5 | Le frazioni sulla linea da 0 a 1 | 3:fraction-number-line · G3-481 G3-317 | existing | French fr3-fractions#2 | MAT.3.5 |
| 6 | Quale frazione è più grande? | 3:compare-fractions · G3-319 | existing | French fr2-pair-impair-fractions#3 | MAT.3.5 |
| 7 | Frazioni gemelle: stessa parte, nome diverso | 3:equivalent-fractions · G3-318 G3-322 | existing | English g3-comparing-equivalent-fractions#2 | MAT.3.5 |

#### Coordinate, punti di vista e coding — `it3-mat-coordinate-coding` (4 lezioni, 1 settimana, giu)

metaTitle: Coordinate e coding in classe terza: UDA e schede · metaDescription: Coordinate e coding in classe terza: 4 lezioni in una settimana per trovare punti, descrivere posizioni, scrivere programmi, correggerli e usare la ripetizione.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Scrivo le coordinate da solo | 2:grid-coordinates #scrivo-le-coordinate-da-solo · G2-303 G2-308 | existing | French fr2-donnees-quadrillages#2 | MAT.3.8 MAT.3.13 |
| 2 | Da dove guardi? La stessa piazza vista da altri | 3:plans-and-perspectives · G3-998 | sibling | added (page in de) | MAT.3.7 MAT.3.8 |
| 3 | Programmo il robot e correggo gli errori | 3:program-a-sequence · G3-210 | sibling | Finnish fi3-ma-ohjelmointi#1 | MAT.3.8 |
| 4 | Ripeti 4 volte: il ciclo | 3:block-program-repeat · G3-197 | sibling | Finnish fi3-ma-ohjelmointi#2 | MAT.3.8 |

#### Problemi difficili: scelgo una strategia — `it3-rag-strategie` (8 lezioni, 2 settimane, gen)

metaTitle: Problem solving in classe terza: logica e strategie, UDA · metaDescription: Problem solving in classe terza: 8 lezioni in 2 settimane con strategie da scegliere, cerchi da riempire, indizi, sudoku, quadrati magici e frasi da dimostrare.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Classifico in due cerchi | 3:two-attribute-sort · G3-353 | existing | added (page in fr, fi, de, nl, da, no, sv, en) | MAT.3.11 MAT.3.12 |
| 2 | Molti indizi, una soluzione | 3:logic-grids · G3-378 G3-379 | existing | French fr3-atelier-logique#2 | MAT.3.13 MAT.T2 |
| 3 | Il grande sudoku di figure | 3:latin-square-sudoku · G3-348 G3-471 | workshop | English g3-logic-lab#2 | MAT.T2 |
| 4 | Quadrati magici e gabbie di numeri | 3:magic-squares · G3-349 G3-472 | workshop | French fr3-calcul-pose#2 | MAT.3.3 MAT.T2 |
| 5 | Disegno, provo, faccio una tabella, parto dalla fine | 3:choose-a-strategy · G3-006 | sibling | added (page in fi, sv) | MAT.T2 MAT.T3 |
| 6 | Sempre, a volte o mai? | 3:always-sometimes-never · G3-007 | sibling | added (page in fi, sv) | MAT.T4 MAT.3.12 |
| 7 | Invento un problema per 24 : 4 | 3:invent-word-problems · G3-290 | sibling | added (page in fi, de, sv) | MAT.T1 MAT.T2 |
| 8 | La stessa moltiplicazione in quattro modi | 3:four-representations · G3-008 | sibling | Finnish fi3-ma-ohjelmointi#4 | MAT.T5 MAT.3.3 |

## Packages for Sunday

### Page writers: two packages

No type file, topic, text or number stands in both packages. The cut follows the classes: a point that both use (for example `1:open-number-line` in classes 1 and 2) has other types on each side. Counted in page types.

| Package | What | Units | Page types | Sibling lines | Workshop | NEEDS | Own numbers (proposal) | Topics and facts that belong to it |
|---|---|---|---|---|---|---|---|---|
| 1 | Infanzia (3, 4 and 5 years) and class 1 | the 5 theme weeks itp-mat, the 12 units itk-mat, itk-rag-guarda-pensa, the 16 units it1-mat, it1-rag-indizi | 66 | 68 | 5 | 2 | G1-187 (it-math-1), G1-188 (it-math-2); reserve K-798 | numbers to 100; the class, the cortile, the bosco (pigna, foglia, castagna), the first bottega with whole euros, mercatino with whole euros, linee aperte e chiuse, abaco with da and u, clock with hours and half hours; feasts: carnevale (festone), the feast of the orsetti; no facts with a source except the coins |
| 2 | Classes 2 and 3 | the 14 units it2-mat, it2-rag-prova, the 15 units it3-mat, it3-rag-strategie | 81 | 70 | 7 | 4 | G2-214 (it-math-3), G2-215 (it-math-4), G2-280 (it-math-5), G3-254 (it-math-6) | numbers above 100, tabelline, column calculation, division, geometry with instruments, metric units, timetables of the invented Borgo Pino, Borgo Olmo, Ponte Alto and Valfiorita, prices with the comma, savings, chance, fractions, coordinates and the robot, abaco with h, da, u; facts: coins and notes, below zero temperatures (invented table) |

Package 1:

- 3 and 4 years (16): K-157 · K-088 · K-713 · K-153 · K-822 · K-749 · K-152 · K-154 · K-986 · K-182 · K-135 · K-885 · K-781 · K-160 · K-796 · K-100
- 5 years (25): K-090 · K-153 · K-157 · K-088 · K-129 · K-161 · K-822 · K-154 · K-182 · K-958 · K-955 · K-087 · K-821 · K-180 · K-956 · K-135 · K-885 · K-886 · K-137 · K-138 · K-823 · K-160 · K-181 · K-139 · K-768 [ragionare]
- class 1 (34): G1-988 · K-168 · G1-987 · G1-673 · G1-960 · G1-989 · it-math-1 (NEEDS) · G1-919 · G1-920 · it-math-2 (NEEDS) · G1-905 · G1-918 · G1-914 · G1-916 · G1-674 · G1-677 · G1-453 (workshop) · G1-908 · G1-922 · G1-675 · G1-910 · G1-909 · G1-911 · G1-913 · G1-912 · G1-921 · G1-671 · G1-904 · G1-906 · G1-907 · G1-482 (workshop) · G1-471 (workshop) [ragionare] · G1-540 (workshop) [ragionare] · G1-542 (workshop) [ragionare]

Package 2:

- class 2 (29): G2-168 · G1-440 (workshop) · G2-635 · G1-923 · G2-489 (workshop) · G2-961 · G2-963 · G2-964 · G2-967 · G2-940 · G2-971 · it-math-3 (NEEDS) · G2-973 · G2-145 · G2-146 · it-math-4 (NEEDS) · G2-637 · G2-632 · G2-160 · G2-633 · G2-162 · G2-163 · G2-631 · G2-970 · it-math-5 (NEEDS) · G2-962 · G2-167 · G2-943 [ragionare] · G2-002 [ragionare]
- class 3 (52): G3-282 · G3-283 · G2-398 (workshop) · G2-399 (workshop) · G3-633 · G3-291 · G3-292 · G3-635 · G3-636 · G3-989 · G3-910 · G3-990 · G3-637 · it-math-6 (NEEDS) · G3-297 · G3-170 · G3-172 · G3-173 · G3-175 · G2-165 · G3-299 · G2-166 · G3-994 · G3-179 · G3-638 · G3-176 · G3-639 · G3-294 · G3-295 · G3-180 · G3-475 (workshop) · G3-850 · G3-196 · G3-195 · G3-640 · G3-181 · G3-641 · G3-280 · G3-908 · G3-183 · G3-632 · G3-288 · G3-646 · G3-998 · G3-210 · G3-197 · G3-471 (workshop) [ragionare] · G3-472 (workshop) [ragionare] · G3-006 [ragionare] · G3-007 [ragionare] · G3-290 [ragionare] · G3-008 [ragionare]

Types that 3, 4 and 5 years share (K-157, K-088, K-153, K-822, K-154, K-182, K-135, K-885, K-160) are built ONCE by the writer of package 1: the Italian entry serves K, the copies for 3 and 4 years come from the same bank, and both source lines are read before the bank is written. Six sheets of P (K-187, K-086, K-933, K-910, K-935, K-905) are built by the writer of italiano, package 1; P takes only their easy copy.

Rules between the packages: names of children come from IT-COMMON.md and may repeat; the invented places and timetables stay in package 2. Both packages draw an abaco: upright rods on a wooden bar, the letter under each rod, the largest place on the left, palline all in one neutral colour, room for nine palline. Both draw coins with the value side, without the national side. Numbers are taken with `reserve.js` from the row of Italian in RESERVED.md; the ones above are a proposal that leaves the numbers of italiano (G1-186, G2-204, G3-250 to 253, K-797) free. If a third writer is free, package 2 is cut between the classes: class 2 with it2-rag-prova (29 page types) and class 3 with it3-rag-strategie (52); no type stands in both.

### Unit writers: four packages

| Package | Units | Number of units | Lessons | Waits for page package |
|---|---|---|---|---|
| U1 | P (5 theme weeks), K maths (12 units), itk-rag-guarda-pensa | 18 | 109 | 1 (and the easy copies of six sheets of italiano, package 1) |
| U2 | class 1 maths (16 units), it1-rag-indizi | 17 | 107 | 1 |
| U3 | class 2 maths (14 units), it2-rag-prova | 15 | 97 | 2 |
| U4 | class 3 maths (15 units), it3-rag-strategie | 16 | 105 | 2 |

A unit writer can write everything but the `prefer` slugs before the pages exist: objectives, course of the lesson, observation, differentiation, substitute lesson. 247 of the 387 lessons from K to class 3 stand on published pages only and can be finished at once. it-math-p.json is a theme list: it is placed in the weeks of it-infanzia-temi.json by a place-ready script, as in Danish.

## Lessons of the Finnish, French and English year: kept, dropped, added

| Year | Lessons | Taken with their page | Same point, another page | Not taken |
|---|---|---|---|---|
| French | 154 | 117 | 9 | 28 |
| Finnish | 156 | 142 | 3 | 11 |
| English | 113 | 75 | 3 | 35 |

Not taken, by reason:

| Reason | Lessons (unit#number title) |
|---|---|
| Colouring by a number or sum code and joining dots repeat what other lessons teach; one page of this kind is kept (counting backwards from 10, K-308), the others stay in the catalogue as extra practice. | k-counting-to-10#2 Color by number; k-counting-in-order-to-20#1 Count and Mark: One Number for Each; k-counting-in-order-to-20#2 Connect the dots in order; k-putting-together-number-bonds#1 Add and subtract to color; frk-suite-des-nombres#2 Points à relier de 1 à 10; frk-suite-des-nombres#3 Au-delà de 10 : points à relier jusqu’à 30; frk-trier-representer#4 Coloriage magique; fr1-tables-addition#1 Coloriage magique : additions et soustractions; fik-ma-numerot-ja-lukujono#4 Yhdistä pisteet lukujonon mukaan; fik-ma-luvut-11-20#1 Yhdistä pisteet 20:een asti |
| The same work is done by an Italian lesson of this plan (solids in class 2, area with quadretti, column addition, strategies compared, tangram, the instruments in class 3, the labyrinth pages of the ragionare units, the metric units). | k-shapes#2 Flat or solid?; k-putting-together-number-bonds#2 Partners that make 20; k-teen-numbers-and-counting-to-100#1 Greater Than, Less Than, Equal To; g1-add-subtract-within-10#2 Quick Looks; g1-doubles-three-addends-number-walls#1 Strategies for Facts to 20; g2-place-value-to-1000#2 Greater, Less, and the Open Number Line; g2-adding-and-subtracting-within-100#1 Add and subtract within 100; g2-story-problems-within-100#1 The Missing Number Can Be Anywhere; g2-add-subtract-within-1000#2 Story Problems Within 1,000; g2-measurement-time-money#2 Cover It with Unit Squares; g2-shapes-solids-symmetry#2 Shapes From Clues; g2-shapes-solids-symmetry#3 Put Shapes Together and Cut Them Apart; g2-shapes-solids-symmetry#6 Which one matches the shadow?; g3-rounding-adding-subtracting#3 Is the sum odd or even?; g3-starting-multiplication#3 Number machines; g3-time-temperature-mass-volume#4 Liquid Volume or Weight? Choose What to Measure; g3-area-perimeter-volume#1 Measure Area With Unit Squares; g3-area-perimeter-volume#2 Split a Rectangle to Find Its Area; g3-shapes-and-data#1 Faces, Edges, and Vertices; g1-detective-thinking#3 Draw It with the Grid; g1-detective-thinking#4 Picture Analogies: Big and Little; g3-logic-lab#1 What Completes the Puzzle?; frk-problemes#3 Une de plus, deux de moins, et combien en tout ?; frk-longueurs-et-masses#6 La bande de papier qui voyage; frk-solides-assemblages#1 Plat ou en volume ?; frk-solides-assemblages#6 Ma première règle : je trace des traits droits; fr1-espace-figures-planes#3 Trois points sur une même ligne : la règle vérifie; fr1-calculer-jusqu-a-20#1 Les compléments à 20; fr1-solides-suites-donnees#3 Fabriquer un cube et un pavé avec leurs faces; fr2-nombres-jusqu-a-1000#3 Le quarante-huitième : les rangs jusqu’à cent; fr2-additionner-soustraire-100#1 Ajouter 9, 19 ou 29, soustraire 9; fr2-additionner-soustraire-100#2 S’entraîner : pyramides et labyrinthes; fr2-multiplication#3 25, 50, 75, 100 : des résultats à savoir par cœur; fr2-figures-solides#9 Tangram : la solution posée comme l’ombre; fr3-solides-patrons#1 Six solides et leurs faces planes; fr3-solides-patrons#2 Qui suis-je ? Faces, arêtes, sommets; fr3-calcul-pose#3 Somme paire ou impaire ? Décider sans calculer; fr3-perimetre-figures#2 « Mon crayon mesure 18 mm » : chercher l’erreur; fi1-ma-sanalliset-tehtavat#1 Etsi virheet: onko vastaus järkevä?; fi1-ma-ohjelmointi#1 Anna tarkka ohje, testaa ja korjaa; fi2-ma-pituus-massa-tilavuus#3 Litra ja desilitra keittiössä; fi3-ma-luvut-0-10000-ja-saannot#3 Lukukoneet; fi3-ma-ohjelmointi#3 Piirrä ohjeen mukaan ja kirjoita oma ohje |
| American coins, inches and feet, or the line plot with X marks, which Italian school books do not use; euro, centimetri, stanghette, ideogramma and grafico a colonne do that work. | k-counting-to-100-and-coins#1 Name the Coins: Penny, Nickel, Dime, Quarter; g2-measurement-time-money#1 Inches, Feet, and Centimeters; g2-graphs-and-grids#2 Read a line plot; g3-shapes-and-data#3 A line plot with halves |
| Work of class 4 or 5 in Italy, or before its Italian time: numbers above 10.000, the tonne, adding fractions, order of operations, letters for numbers. Fractions as parts of a figure or a group come at the end of class 3, so the fraction lessons that other countries teach in class 1 or 2 are not taken there. | g1-hundreds-chart-skip-counting#1 Count On and Count Back to 120; g2-equal-groups-equal-shares#2 More Parts, Smaller Parts; g2-equal-groups-equal-shares#3 A fraction of a group; g3-rounding-adding-subtracting#1 Place Value to 100,000; g3-fractions#1 Fractions as Sums of Unit Fractions; fr2-pair-impair-fractions#1 La moitié, le tiers, le quart d’une collection; fr2-pair-impair-fractions#2 Un cinquième plus deux cinquièmes; fr2-multiplication#2 Multiplier par 10 : les unités deviennent des dizaines; fr2-multiplication#4 Calculer 13 × 7 en coupant 13 en 10 et 3; fr3-grandeurs-monnaie#4 Gramme, kilogramme, tonne; fr3-fractions#4 Additionner des fractions : des parts de même taille; fr3-multiplier-de-grands-nombres#1 Multiplier par 4 et par 8 en doublant; fr3-perimetre-figures#5 Suivre et écrire un programme de construction; fi2-ma-murto-osat#1 Enemmän osia, pienemmät osat; fi2-ma-murto-osat#2 Osa joukosta; fi3-ma-kertolasku-allekkain#2 Laskujärjestys: ensin kerto- ja jakolasku; fi3-ma-murtoluvut#3 Samannimisten murtolukujen yhteen- ja vähennyslasku |

Added (in none of the three years, or new for Italy; 196 lessons): A colpo d’occhio: come hai visto 8? (1) · La linea dei numeri da 0 a 10 (1) · Conto in avanti e conto all’indietro (1) · Primo, secondo, terzo: i numeri ordinali (1) · Scompongo il 5 e il 6 (1) · Scompongo il 7 e l’8 (1) · Gli amici del 10 (1) · Salti avanti e salti indietro sulla linea (1) · Quale numero manca? (1) · Calcolo a mente entro il 10 (1) · Quale domanda posso risolvere? (1) · Guardo, conto e risolvo (1) · Linee aperte, linee chiuse, dentro e fuori (1) · Caccia al tesoro: seguo e racconto il percorso (1) · Dieci unità fanno una decina (1) · L’abaco: unità e decine (1) · Da 11 a 19: una decina e unità (1) · La linea dei numeri fino a 20 (1) · Pari o dispari? Formo le coppie (1) · In fila: quanti sono davanti a me? (1) · Riconosco le figure da lati e vertici (1) · Scrivo i nomi: triangolo, quadrato, rettangolo (1) · L’altra metà: disegno la figura simmetrica (1) · Il doppio: 6 + 6, 7 + 7, 8 + 8 (1) · Prima arrivo a 10, poi vado avanti (1) · Come calcoli 7 + 8? Confronto le strategie (1) · Scambio gli addendi: 3 + 9 e 9 + 3 (1) · Mi alleno: addizioni entro il 20 (1) · Tolgo passando dal 10 (1) · La differenza: conto in avanti da 8 a 12 (1) · La metà: 12 diviso in due (1) · Il segno = vuol dire «tanto quanto» (1) · Trovo il numero che manca fino a 20 (1) · Mi alleno: sottrazioni entro il 20 (1) · Quale parte manca? (1) · Che cosa è successo? Quanti erano prima? (1) · Quanti in più? Problemi di confronto (1) · Il problema diventa una barra (1) · Scrivo la domanda, disegno e rispondo (1) · Spanne, piedi e passi: prima stimo, poi misuro (1) · Misuro senza spazi e senza sovrapposizioni (1) · Ieri, oggi e domani (1) · I dodici mesi dell’anno (1) · I mesi e le stagioni (1) · Le ore in punto (1) · E mezza: la lancetta corta sta a metà strada (1) · L’ora in parole (1) · Che ora è quando…? (1) · Riconosco le monete e le conto (1) · Quale portafoglio vale di più? (1) · Al mercatino: compro e calcolo il resto (1) · La tavola del cento (1) · Conto per decine: 10, 20, 30 (1) · Decine e unità (1) · Venti, trenta, quaranta: i numeri in parole (1) · 1 in più, 10 in più (1) · Conto a salti di 2 e di 5 (1) · Aggiungo e tolgo decine (1) · Aggiungo e tolgo unità (1) · Salti sulla linea dei numeri vuota (1) · Aggiungo 9: più 10, meno 1 (1) · Tolgo da una decina intera: 50 − 6 (1) · Il grafico della nostra classe (1) · Conto, disegno il grafico, confronto (1) · Ne mancano due: trovo la regola (1) · Certo, possibile, impossibile (1) · Me lo ricordo ancora? Calcolo fino a 20 (2) · Il doppio e la metà fino a 20 (2) · Raggruppo per dieci: decine e unità (2) · Numeri in parole: ventotto, trentatré (2) · Il numero del giorno fino a 99 (2) · Salti sulla tavola del cento (2) · Linee dei numeri che non partono da zero (2) · Pari e dispari fino a 100 (2) · Passo la decina: 38 + 5 (2) · Addizioni a salti sulla linea vuota (2) · Sottrazioni a salti sulla linea vuota (2) · Decine con decine, unità con unità (2) · La mia strategia e la tua: 47 + 28 (2) · Mi alleno: calcolo a mente fino a 100 (2) · In colonna senza cambio (2) · Addizioni in colonna con il riporto (2) · Sottrazioni con i blocchi: apro una decina (2) · Sottrazioni in colonna con il prestito (2) · Tre e quattro addendi in colonna (2) · Disegno il problema con le barre (2) · Quanti erano all’inizio? (2) · Quanti in più, quanti in meno? (2) · Che cosa posso calcolare? Invento la domanda (2) · L’asse di simmetria (2) · Completo la figura simmetrica sui quadretti (2) · Dalle stanghette al grafico a colonne (2) · Con quale regola? Scopro il criterio (2) · Esperimento: estraggo e conto (2) · Schieramenti: righe e colonne (2) · Quanti quadrati? Uso la moltiplicazione (2) · La tabellina del 2 (2) · Conto per 3 e per 4 (2) · La tabellina del 3 (2) · La tabellina del 4 (2) · Raggruppo: quanti gruppi vengono? (2) · Il segno : divido tutto (2) · Passi, braccia, spanne: stimo da qui (2) · Misuro con il righello (2) · Metro e centimetro: stimo, poi misuro (2) · Il chilogrammo: peso e confronto (2) · La caraffa graduata: decilitri (2) · Disegno le lancette: i quarti d’ora (2) · Le tre e un quarto, le tre meno un quarto (2) · Di cinque in cinque minuti (2) · Che ora è? (2) · Leggo il calendario (2) · Trovo la data e conto i giorni (2) · Pago il prezzo esatto (2) · Il borsellino: euro e centesimi (2) · Quanto resto? Bastano i soldi? (2) · Pago con le banconote e controllo il resto (2) · L’abaco con tre aste: h, da, u (2) · Leggo i blocchi: h, da, u (2) · Quanto vale questa cifra? (2) · Correggo il programma di frecce (2) · Quale cifra decide? Confronto i numeri (3) · Calcolo a mente con centinaia e decine (3) · Arrotondo alla decina (3) · Arrotondo al centinaio (3) · Scopro la regola della successione (3) · Sottrazioni in colonna con il prestito (3) · Sottrazioni con lo zero: 500 − 236 (3) · Mi alleno: riporto e prestito insieme (3) · Ripasso le tabelline che so già (3) · La tabellina del 6 e quella del 7 con i trucchi (3) · Mi alleno con la tabellina del 7 (3) · La tabellina dell’8 (3) · La tabellina del 9 (3) · Trucchi per le tabelline: il doppio e il 10 (3) · Scompongo 7 × 8 e completo la tavola pitagorica (3) · Che cosa avanza? Il resto (3) · Divisioni con il resto in riga (3) · Il resto è sempre minore del divisore (3) · Moltiplico per 10, per 100 e per le decine (3) · Scompongo: 4 × 37 = 4 × 30 + 4 × 7 (3) · A mente, in colonna o basta una stima? (3) · Divido un pezzo alla volta: 84 : 4 (3) · La divisione in colonna: i passi (3) · Arrotondo alla decina e al centinaio (3) · Aggiungo 38, tolgo 29: passo dalla decina (3) · A caccia di angoli retti (3) · Rette parallele e perpendicolari (3) · I quadrilateri: quando è un rettangolo? (3) · Quanti assi di simmetria? (3) · Il perimetro: cammino sul contorno (3) · Misuro i lati e calcolo il perimetro (3) · L’area: conto i quadretti (3) · L’area del rettangolo: moltiplico i lati (3) · I millimetri: misuro con precisione (3) · L’ora al minuto (3) · La virgola nei prezzi e nelle lunghezze (3) · Costo di uno, costo di tanti (3) · Spesa, guadagno, risparmio: il mio piano (3) · È più probabile da quale sacchetto? (3) · Prevedo, estraggo, confronto (3) · Parti uguali o no? (3) · Do un nome alla frazione: numeratore e denominatore (3) · Da dove guardi? La stessa piazza vista da altri (3) · Il nostro percorso: lo faccio e lo racconto (K) · Vedo al volo quanti sono (K) · Prendo proprio il numero giusto (K) · Sono ancora tanti uguali? (K) · Uno in più, uno in meno (K) · Prima indovino, poi conto (K) · Cerchio, quadrato, triangolo, rettangolo (K) · Specchio, specchio: l’altra metà (K) · Che cosa viene dopo? (K) · Righe, piastrelle, collane: i ritmi intorno a me (K) · Quale numero manca? La fila fino a 10 (K) · Prima, dopo e in mezzo (K) · Primo, secondo, terzo in fila (K) · Tanti modi per fare lo stesso numero (K) · Quanti sono nascosti nella mano? (K) · Dieci dita: quante sono piegate? (K) · Tolgo: quanti ne restano? (K) · Dove ci sta più acqua? (K) · I sette giorni della settimana (K) · Undici, dodici, tredici: conto fino a 20 (K) · Dieci e ancora un po’ (K) · Traccio i numeri da 11 a 20 (K) · Quale numero manca? La fila fino a 20 (K) · Hanno tutti un compagno? Pari e dispari (K) · Che cosa manca? Il gioco del panno (K) · Codice segreto: i numeri diventano lettere (1) · Berretti e guanti: trovo tutti i modi (2) · Provo, controllo e correggo (2) · Classifico in due cerchi (3) · Disegno, provo, faccio una tabella, parto dalla fine (3) · Sempre, a volte o mai? (3) · Invento un problema per 24 : 4 (3).

## Rulings

| Line or matter | Ruling | Reason |
|---|---|---|
| Which text | P and K stand on INF25 and CIVI, class 1 on MAT25 with CIV, classes 2 and 3 on MAT.3 and MAT.T (2012) with CIV | it/c1/ROWS-FOR-LEAD.md: in the school year 2026/27 the Indicazioni 2025 hold in infanzia and class 1, those of 2012 in classes 2 and 3. |
| MAT25.1.3 and MAT25.4.1, decimals and calculating with them | Served by the same class 3 lessons: La virgola nei prezzi e nelle lunghezze (G3-640), I decimi: 3/10 e 0,3 (G3-195), Prezzi in colonna (G3-181) | The goals of MAT25 describe the end of class 3. The child who is in class 1 now meets them in class 3; the lesson exists once and the crosswalk may name both texts. |
| MAT25.4.2, the tabelline | Served by the class 2 and 3 lessons of the tabelline (2 and 10, 5, 3, 4, then 6 to 9, tavola pitagorica); class 1 only counts in steps of 2 and 5 and meets equal groups (G1-922) | End of class 3 in the text of 2025; Italian schools begin the tabelline in the second half of class 2. |
| MAT25.11, first programs | Served by Scrivo un programma per il robot (G2-167), Programmo il robot e correggo gli errori (G3-210), Ripeti 4 volte: il ciclo (G3-197); class 1 prepares with Il robot: avanti, gira a destra (G1-920) | End of class 3 in the text of 2025; class 1 gives and follows orders, a written program with a loop comes later. |
| MAT25.C6, fractions, decimals and percentages in their use | Fractions and decimals are served by the class 3 units frazioni and decimali-euro; percentages are left out in classes 1 to 3 | A competence at the end of primaria; per cento needs fractions of 100 and belongs to class 5. |
| MAT.T (heading) and MAT.T6 | No lesson of its own; MAT.T is the title of the list, MAT.T6 is ruled out in it/c1/rulings.frag.json | T6 is an attitude towards mathematics at the end of class 5: every unit works for it and no single page can claim it. MAT.T1 to T5 are cited where a lesson takes a step towards them. |
| INF25.5.C1 and INF25.5.O1, living things, seasons, body | Not maths: they belong to it-adapt-p and it-adapt-world | The two lines are about nature and the own body. The maths lessons of infanzia serve C2 to C5 and O2 to O5 of the same campo. |
| CIV.8.4, the role of money | Left to educazione civica in it-adapt-world; candidates 2:money-then-now and 3:barter-or-money. CIV.8.1 to 8.3 have maths lessons (G3-181, G3-640, G3-908) | It is a talk about what money is for, not a calculation. The plan of the savings (G3-908) is planned here and must not be planned a second time. |
| Numbers per year | Class 1: to 20 by January, to 100 at the end; class 2: to 100, from March to 1.000 with the abaco; class 3: to 1.000, then to 9.999 | The package asks for it, MAT.3.2 names numbers read and written in decimal notation, and Italian third-grade books reach the migliaia. |
| Column calculation | Class 2: + and − with riporto and prestito to 100; class 3: to 1.000 and over, × with a one-digit factor, : with a one-digit divisor in the Italian layout (NEEDS it-math-6). Two-digit factors and divisors wait for class 4 | MAT.3.4 asks for the usual written algorithms with natural numbers; the two-digit cases are class 4 in Italian books. The published pages say cambio, riporto and prestito; all three words are used by Italian teachers. |
| Reading of × | 3 × 5 is read «3 volte 5» and drawn as 3 rows of 5; the turned array shows that 5 × 3 gives the same | Italian books are divided between «3 volte 5» and «3 preso 5 volte»; the published Italian pages draw groups × size of group. One reading in the whole year, with the lesson G3-314 beside it. |
| Signs and marks | The sign of division is : and never ÷; the point parts the thousands from 1.000 on, the comma parts euro and cents. A choice is circled (sì / no, V / F). A cross chooses in Italy, so it is used as «non può essere» only in a clue table that says so | Pages that ask to circle ✓ or ✗ (K-445, G1-443, G2-247, G2-345) are listed under defects; G1-443 is not used. |
| The abaco | Two own pages: da and u in class 1 (it-math-2), h, da, u in class 2 (it-math-5). Rods carry letters, no colour stands for a value | Every Italian class works with the abaco and no page of the site has one. Methods with coloured numbers (numeri in colore) are nobody’s duty: they may lie on the table but no page needs them. |
| Money | Coins 5, 10, 20, 50 centesimi, 1 €, 2 €; banknotes 5, 10, 20, 50 €, in class 2 and 3 also 100 €. All prices end in 0 or 5 centesimi; the 1 and 2 cent coins are named once and never needed. No 500 € note | Italy stopped minting 1 and 2 cent coins on 1 January 2018 (they stay valid) and cash totals are rounded to 5 centesimi: SOURCES.md. The coins are drawn with their value side, which is the same in the whole euro area. |
| The clock | Hours and e mezza in class 1; e un quarto, meno un quarto, five minutes in class 2; minutes, 24 hours and timetables in class 3. Spoken «le tre e un quarto», written 3:15 or 15:15 with a colon | Both 15.15 and 15:15 are used in Italy; the published Italian pages print the colon (clock-tasks.js), so every new page does the same. |
| Word problems | The four steps dati, domanda, operazione, risposta are begun in class 2 (Domanda, operazione, risposta) and kept; class 1 draws, writes the operation and answers with a sentence | MAT.3.4 and MAT.T2; the layout is the one of the Italian exercise book. No «3 volte meno»: the comparison is always asked with «quanti in più», «quanti in meno», «il doppio», «la metà». |
| Fractions | A first meeting at the end of class 3: equal parts, unit fraction, part of a group, number line, comparing, twins; tenths go with the comma | The package places them there. Italian class 3 books do the same; adding fractions waits for class 4. |
| Weights | Grammo, etto (hg), chilogrammo; an etto is said and used in the shop. Peso lordo, netto and tara wait for class 4 | The etto is the unit of the Italian market; lordo, netto and tara are a class 4 chapter in Italian books. |
| Data and chance | Every class has a unit or lessons with stanghette, ideogramma, grafico a colonne, tabella; certo, possibile, impossibile from class 1, first experiments in class 2, più probabile in class 3. Chance is never written as a fraction | MAT.3.13 and the lines on data of MAT25; the words certo, possibile, impossibile are asked by the package. |
| Thinking | One unit in each class; every lesson stands on a line of MAT25, MAT.3 or MAT.T, in K on INF25.F18 | The Indicazioni have no goal for puzzles alone; the logical and procedural competence of INF25.F18 and MAT.T4 carry them. |
| Infanzia | Play, body and things first; the sheet is an offer for the last minutes. Written signs + − = begin in class 1. K writes the digits as tracing only | INF25 asks to group, order, count, measure and compare, not for written calculation. The first weeks of class 1 start again from 0 to 10, because children come from different scuole dell’infanzia. |
| Three- and four-year-olds (P) | Five theme weeks; the goal says what the adult does; nothing tests and nothing needs a screen | The campi di esperienza are described for the whole scuola dell’infanzia; the younger children meet them in play. |

## Crosswalk rows wanted

Goals a lesson here teaches and `frontend/content/curricula/it/crosswalk.json` does not yet name as «teaches» for its point. As data with a reason for each row: `C:/Users/rkgen/lcs-stage-d/stage-p/it/adapt-math/crosswalk-wanted.json` (the lead applies them; an id in brackets stands there as «prepares» today).

`K:number-bonds-k` (MAT25.3.1) (INF25.5.C4) · `1:write-the-equation` (MAT25.C5) · `1:add-within-10-models` MAT25.3.2 · `1:position-words-in-pictures` MAT25.5.1 · `1:open-closed-lines` MAT25.6 MAT25.7.1 · `1:plan-of-the-classroom` MAT25.5.1 · `1:map-key` MAT25.5.1 MAT25.5.2 MAT.3.8 · `1:abacus-tens-ones` MAT25.1.2 · `1:near-doubles` (MAT25.3.2) · `1:fluency-within-20` MAT25.3.2 · `1:fact-families` (MAT25.3.2) · `1:true-false-equations` (MAT25.3.2) · `1:word-problems` MAT25.C1 INF25.5.O5 INF25.F18 · `1:add-three-addends` MAT25.C2 · `1:equal-group-stories` (MAT25.3.1) · `1:compare-weights` (MAT25.9) · `1:days-months-seasons` (MAT25.9) · `1:days-months-seasons~season-wheel` MAT25.9 · `1:change-money` MAT25.3.1 · `2:shopping-money` MAT25.3.1 · `1:mental-math-to-100` MAT25.3.2 · `1:picture-graphs-sort-count` MAT25.10.1 · `1:patterns-missing` (MAT25.8) · `2:explain-strategies` MAT.T3 · `2:add-with-blocks` MAT.3.3 · `2:subtract-with-blocks` MAT.3.3 · `2:ask-and-write-story-problems` (MAT.T2) · `2:lines-parallel-perpendicular` MAT.3.9 MAT.3.10 · `2:symmetry-line` MAT.3.9 · `2:symmetry-complete` MAT.3.9 MAT.3.10 · `2:find-the-sorting-rule` MAT.3.12 MAT.3.11 · `2:chance-certain-possible` MAT.3.13 · `2:math-vocabulary` (MAT.3.3) · `3:mult-number-line` MAT.3.4 · `2:skip-count-3-4` (MAT.3.4) · `2:share-and-group` (MAT.3.3) INF25.5.C4 INF25.5.O5 · `2:estimate-with-my-body` MAT.3.6 MAT.3.14 · `2:price-with-a-comma` CIV.8.1 · `2:abacus-hundreds` MAT.3.2 · `2:grid-coordinates` MAT.3.7 MAT.3.13 MAT.3.8 · `2:round-to-ten` MAT.3.3 · `3:rounding` MAT.3.3 · `3:explain-written-addition` (MAT.T3) · `3:check-results` MAT.3.3 · `3:estimate-by-rounding` MAT.3.3 (MAT.T2) MAT.3.5 · `3:commutative` (MAT.3.4) · `3:division-remainder` MAT.T3 · `3:multiply-multiples-of-10` MAT.3.4 · `3:times-as-many` (MAT.3.3) · `3:choose-method-exact-or-estimate` (MAT.3.3) · `3:written-division` MAT.3.4 · `3:word-problems-with-sketch` MAT.3.4 · `3:right-angles` MAT.3.9 · `3:geodreieck-parallel-perpendicular` MAT.3.9 (MAT.3.10) · `3:cube-nets-and-tipping` MAT.3.9 MAT.3.10 · `3:perimeter` MAT.3.14 · `3:same-perimeter` MAT.3.14 · `3:convert-and-order-quantities` (MAT.3.14) · `3:weight-word-problems` MAT.3.14 · `3:add-subtract-time` (MAT.3.14) · `3:comma-notation-money-length` CIV.8.1 · `3:chance-more-likely` MAT.3.13 · `3:chance-experiments` (MAT.3.13) MAT.T4 · `3:partition-equal-areas` MAT.3.5 · `3:fraction-unit-build` MAT.3.5 · `3:whole-from-unit` MAT.3.5 · `3:fraction-of-set` MAT.3.5 · `3:fraction-number-line` MAT.3.5 · `3:compare-fractions` MAT.3.5 · `3:equivalent-fractions` MAT.3.5 · `3:block-program-repeat` (MAT.3.8) · `P:build-like-the-picture` (INF25.F18) · `K:compose-shapes` INF25.5.O4 · `K:mirror-image` (INF25.5.C5) · `P:nature-pattern-mat` (INF25.F18) · `K:numbers-around-us` (INF25.5.O5) · `K:numeral-formation` INF25.5.O5 · `K:before-after-back` (INF25.5.O5) · `1:make-10` INF25.5.C4 · `K:whole-and-half` (INF25.5.C4) · `K:simple-calendar` (INF25.5.O2) · `K:make-a-picture-graph` (INF25.F17) · `K:teen-numbers` (INF25.5.C4) · `K:count-on` (INF25.5.O5) · `K:dice-tally-which-more-often` (INF25.5.O5) · `K:pay-with-whole-euros` (INF25.F17) · `K:same-different-visual` INF25.F18 · `K:what-is-missing` INF25.5.C4 INF25.F18 · `K:mazes` INF25.F18 INF25.5.C3 · `K:grid-copy` (INF25.5.O3) · `1:find-the-differences` (MAT25.8) · `1:mazes` (MAT25.5.1) · `1:picture-sudoku` (MAT25.8) (MAT25.C2) · `1:logic-picture-clues` (MAT25.C2) · `2:find-differences` MAT.3.11 MAT.T3 · `2:logic-grid` MAT.T2 (MAT.T4) · `2:guess-and-check` MAT.T3 · `3:two-attribute-sort` MAT.3.12 · `3:logic-grids` MAT.T2 · `3:latin-square-sudoku` MAT.T2 · `3:magic-squares` (MAT.T2) · `3:choose-a-strategy` MAT.T3 · `3:always-sometimes-never` MAT.3.12 · `3:invent-word-problems` (MAT.T2) · `3:four-representations` MAT.3.3 · `K:take-turns-share` (INF25.1.C4) (INF25.1.O3) · `K:teach-a-game` (INF25.1.O3) INF25.2.C2 · `K:build-towers-bridges` INF25.5.C4 · `P:movement-course` INF25.5.C3 · `K:patterns-around-us` (INF25.5.C4) · `K:pre-writing-strokes` INF25.2.O3 · `K:act-out-verbs` INF25.2.C2 · `K:moves-on-a-track` (INF25.5.O5) INF25.1.O3 · `K:invent-a-game` INF25.1.C4

## NEEDS table

Six new pages; each has three levels. New teaching points are needed for all six.

### Classe prima (2)

| id | Grade | Point (unit) | Title | What the child does | easy / core / hard | Lines | Page package |
|---|---|---|---|---|---|---|---|
| it-math-1 | 1 | 1:open-closed-lines (it1-mat-spazio-linee) | Linee aperte, linee chiuse, dentro e fuori | Looks at drawn lines, says whether a line is open or closed, colours the regione interna, tells on which side of the confine a thing stands and draws lines of its own. The page is about lines and regions, not about figures with names. | Level 1: six lines (cerchio di corda, spirale, onda, fagiolo, zigzag, triangolo storto): circle A (aperta) or C (chiusa): corda C, spirale A, onda A, fagiolo C, zigzag A, triangolo storto C; colour the inside of the closed ones. Level 2: a recinto (closed line) with 4 pecore inside and 3 outside: «Quante sono nella regione interna? [4] Quante nella regione esterna? [3]»; then the fence has a gap: «Le pecore possono uscire?» sì* / no; close the line with the pencil. Level 3: is the gatto inside or outside? a closed winding line, count how often a straight path from the gatto to the edge crosses the confine: 1 time [dentro], 2 times [fuori], 3 times [dentro]; then draw a closed line with 3 crosses inside and 2 outside, and an open line that touches both. Words: linea aperta, linea chiusa, confine, regione interna, regione esterna. | MAT25.6 MAT25.7.1 | 1 |
| it-math-2 | 1 | 1:abacus-tens-ones (it1-mat-decina-20) | L’abaco: unità e decine | Reads and draws palline on an abaco with two rods, da on the left and u on the right, changes ten palline of the units into one of the tens, writes the number in the table da / u. The abaco of the page has rods with room for nine palline. | Level 1: read the abaco: da 1 u 3 [13], da 1 u 6 [16], da 1 u 0 [10], da 0 u 8 [8], da 1 u 9 [19]: write each digit under its rod. Level 2: draw the palline for 12 [1 and 2], 17 [1 and 7], 20 [2 and 0], 15 [1 and 5]; then «Quale numero è?» which of three abachi shows 14? (1 and 4)* / (4 and 1) / (0 and 5). Level 3: there are 9 palline on the u, one more comes: what happens? cross out ten, draw one on the da: 9 + 1 [da 1 u 0], 19 + 1 [da 2 u 0]; how many numbers can you make with exactly 3 palline? (30, 21, 12, 3) [4]: draw them; say why 21 and 12 are not the same. Up to 30 only. Letters: da = decine, u = unità; no colour stands for a value. | MAT25.1.2 | 1 |

### Classe seconda (3)

| id | Grade | Point (unit) | Title | What the child does | easy / core / hard | Lines | Page package |
|---|---|---|---|---|---|---|---|
| it-math-3 | 2 | 2:find-the-sorting-rule (it2-mat-dati) | Con quale regola? Scopro il criterio | Sees things, figures or numbers that somebody has already sorted or ordered, finds the rule, writes it on the label and gives the reason; finds the piece that breaks the rule. | Level 1: two boxes, choose the label of three: box A 2, 8, 14, 20 and box B 3, 7, 11, 15: «pari / dispari»* / «grandi / piccoli» / «con il 2 / senza il 2»; box A triangolo, triangolo lungo, triangolo rettangolo and box B quadrato, rettangolo, rombo: «tre lati / quattro lati»* / «grandi / piccoli» / «gialle / blu» (all figures the same colour). Level 2: write the label yourself: 10, 40, 70, 90 [finiscono con 0, decine intere]; 25, 26, 21, 29 [hanno 2 decine]; mestolo, pentola, tazza / matita, gomma, righello [cose di cucina / cose di scuola]; an order: formica, gatto, mucca, elefante [dal più piccolo al più grande]; which number is in the wrong box: «minori di 50»: 12, 48, 51*, 33. Level 3: the same six numbers 5, 12, 18, 25, 30, 41 are sorted in two ways: first 5, 25, 41 / 12, 18, 30 [dispari / pari], then 5 / 12, 18 / 25, 30, 41 [nessuna decina / una decina / due o più decine]: write both rules and «Lo so perché …»; then sort them in a third way of your own. A rule that also fits is right: the key says so. | MAT.3.12 MAT.3.11 | 2 |
| it-math-4 | 2 | 2:estimate-with-my-body (it2-mat-misure) | Passi, braccia, spanne: stimo da qui | Stands at one place, looks and estimates distances and sizes with its own body: how many of my steps to the door, how many of my arms wide, would I fit inside; then checks by walking, stretching the arms, or getting in. Works in the classroom, the corridoio and the cortile. | Level 1: near or far from me: put three things in order from where I stand (la mia gomma, la porta, l’albero del cortile) [gomma, porta, albero]; estimate and pace out: my place → porta, my place → lavagna: «Stimo … passi», «Conto … passi»; can I get in? scatola delle scarpe [no], armadio [sì], zaino [no], scatolone della lavatrice [sì]. Level 2: which unit of the body suits? larghezza del banco [spanne], lunghezza del corridoio [passi], larghezza della finestra [braccia aperte], spessore di un libro [dita]; estimate and measure each; the table has «Stimo», «Conto», «Differenza». Level 3: my step in cm: walk 10 steps, measure them with the metro, divide by 10 in the head (example of the page: 10 passi = 5 m, one step = [50] cm); then with steps of 50 cm: 20 steps are [10] m; which holds more, a box in which 2 children can sit or one in which 5 can sit? [la seconda]; how do you know without a metro? Own numbers are never wrong: the key says «dipende dal tuo corpo». | MAT.3.6 MAT.3.14 | 2 |
| it-math-5 | 2 | 2:abacus-hundreds (it2-mat-oltre-100) | L’abaco con tre aste: h, da, u | Reads and draws palline on an abaco with the rods h, da and u, writes number and word, uses 0 for an empty rod and changes ten palline into one of the next rod. | Level 1: read: h 1 da 2 u 4 [124], h 1 da 0 u 6 [106], h 2 da 3 u 0 [230], h 1 da 1 u 1 [111], h 1 da 0 u 0 [100]: digits under the rods, then the number. Level 2: draw the palline for 135 [1, 3, 5], 208 [2, 0, 8], 150 [1, 5, 0], 119 [1, 1, 9]; pair number and word: 105 centocinque, 115 centoquindici, 150 centocinquanta, 151 centocinquantuno. Level 3: one pallina more: 109 + 1 [110: ten u become one da], 199 + 1 [200: change twice]; 10 more: 195 + 10 [205]; which numbers can you make with 3 palline when h has 1? [120, 111, 102]; why must we write the 0 in 102? [senza lo zero sarebbe 12]. Numbers to 300. Letters h = centinaia, da = decine, u = unità. | MAT.3.2 | 2 |

### Classe terza (1)

| id | Grade | Point (unit) | Title | What the child does | easy / core / hard | Lines | Page package |
|---|---|---|---|---|---|---|---|
| it-math-6 | 3 | 3:written-division (it3-mat-divisione-colonna) | La divisione in colonna: i passi | Learns the written division with a one-digit divisor in the Italian layout and says the steps aloud: quante volte sta, scrivo, moltiplico, sottraggo, abbasso; ends with the prova: quoziente × divisore + resto = dividendo. | Layout of every sum: dividendo on the left, a vertical line, divisore on the right, a horizontal line under the divisore, quoziente under it; the products are written under the dividendo and subtracted. Level 1: the steps are printed with empty boxes, no remainder on the way: 69 : 3 [23], 84 : 4 [21], 96 : 3 [32], 48 : 2 [24]; example of the box, 69 : 3: «Il 3 nel 6 sta 2 volte. Scrivo 2. 2 × 3 = 6, 6 − 6 = 0. Abbasso il 9. Il 3 nel 9 sta 3 volte. Scrivo 3.» Level 2: with a remainder on the way: 96 : 4 [24], 75 : 3 [25], 91 : 7 [13], 87 : 5 [17 resto 2], 74 : 6 [12 resto 2]; prova for two of them: 17 × 5 + 2 = [87], 12 × 6 + 2 = [74]. Level 3: three digits: 148 : 4 [37] (the 4 does not fit into 1, take 14), 265 : 5 [53], 432 : 3 [144]; find the mistake: «618 : 3 = 26» [the zero is missing: 206]; «138 uova vanno in scatole da 6. Quante scatole si riempiono?» [23]. Two-digit divisors wait for class 4. | MAT.3.4 | 2 |

## Sibling list

Type → what must be native. Every page is written new in Italian: names, instructions, teacher text, key. The last column is the source line.

### Infanzia, 3 e 4 anni (16 lines)

| Type | Page today | Published in | Package | Italian lesson | What must be native |
|---|---|---|---|---|---|
| K-157 | how many are we | fr, fi, nl, no, sv | 1 | Quanti siamo all’appello? (itp-mat-quanti-siamo) | 3 years: 3 children, 2 pietre: put one more; 4 years: 5 children in the circle, 1 at home: who is missing? Names Sofia, Omar, Emma, Leonardo, Aisha. The word is «appello» or «presenze»; the sheet is an offer after the count. |
| K-088 | move and count | fr, fi, nl, no, sv | 1 | Salto, batto le mani, conto (itp-mat-quanti-siamo) | salta 1, batti le mani 2, pesta i piedi 3, fai un inchino 1; the row uno, due, tre; never more than 3 on the sheet for 3 years. |
| K-713 | taking turns and sharing | fr, fi, de, nl, no, sv, en | 1 | Tocca a te, tocca a me (itp-mat-quanti-siamo) | altalena, scivolo, triciclo as things one takes turns with; «Tocca a me», «Tocca a te», «Aspetto». |
| K-153 | build like the picture | fr, fi, nl, no, sv | 1 | Costruisco come nella figura (itp-mat-forme) | 3 years: three blocks: blu sotto, rosso sopra, giallo accanto; 4 years: five blocks with a roof: sopra, sotto, davanti, dietro, accanto. |
| K-822 | flat shapes on solid shapes | fr, fi, nl, en | 1 | Timbri con le scatole: che forma esce? (itp-mat-forme) | tubo di cartone [cerchio], cubo di legno [quadrato], scatola lunga [rettangolo]; two choices for 3 years. |
| K-749 | we build towers and bridges | fr, fi, de, nl, no, sv | 1 | Una torre e un ponte (itp-mat-forme) | torre, ponte, blocchi, scatole, tappi; no named monument. Three towers: which is the highest? [the one with four blocks]. |
| K-152 | movement course | fr, fi, nl, no, sv | 1 | Il percorso: sopra, sotto, attraverso (itp-mat-forme) | sulla panca, sotto il tavolo, dentro il cerchio, intorno al birillo; also a way for a child who does not climb. |
| K-154 | nature pattern mat | fr, fi, nl, no, sv | 1 | Pigna, foglia, pigna, foglia (itp-mat-ritmi) | 3 years: pigna, foglia, pigna, foglia, [pigna]; 4 years: sasso, sasso, foglia, sasso, sasso, [foglia]; things: pigna, foglia, castagna, sasso, bastoncino. |
| K-986 | lantern patterns what comes next | fr, fi, de, nl, no, sv | 1 | Il festone di carnevale (itp-mat-ritmi) | The type draws a row of lanterns: in Italian «lanterne colorate» on a string for the feast of the section; 3 years: rosso, giallo, rosso, giallo, [rosso]; 4 years: rosso, rosso, blu, rosso, rosso, [blu]. No foreign custom is told. |
| K-182 | patterns around us find copy continue | de | 1 | Righe e pallini intorno a noi (itp-mat-ritmi) | mattonelle, maglia a righe, cancello, ombrello a spicchi; two of them show the same row: match. |
| K-135 | heavy or light balance dutch | fi, nl | 1 | La bilancia della gruccia (itp-mat-pesante-leggero) | 3 years: mela and piuma: which side goes down? [mela]; 4 years: mela and mela [uguale], libro and foglia [libro]. Words: più pesante, più leggero, pesano uguale. |
| K-885 | which holds more | fr, fi, de, nl, no, sv, en | 1 | Dove ci sta più acqua? (itp-mat-pesante-leggero) | 3 years: tazza or secchio [secchio]; 4 years: bicchiere, brocca, secchio: from the one that holds least [bicchiere, brocca, secchio]. |
| K-781 | let us plan cups apples and paper chains | de | 1 | Apparecchiamo per la festa: bastano? (itp-mat-bottega) | 3 years: 3 orsetti, 2 bicchieri [1]; 4 years: 6 orsetti, 4 bicchieri [2], 5 piatti [1]. Things: bicchiere, piatto, tovagliolo; a feast of the orsetti, no birthday that leaves somebody out. |
| K-160 | goose game moves french | fr, fi | 1 | Tiro il dado e avanzo: il percorso grande (itp-mat-bottega) | Track of 8 squares, die with 1, 2, 3; «avanti di 2», «torna indietro di 1», «tocca a te»; start and finish: partenza, arrivo. |
| K-796 | the kitchen as a lab our picture recipe | fr, fi, de, nl, no, sv | 1 | La ricetta con i disegni (itp-mat-bottega) | Impasto del pane, in pictures: farina 3 bicchieri, acqua 1 bicchiere, sale 1 pizzico, lievito 1 cucchiaino, mescolare, impastare, aspettare, forno (only the adult); in the note: glutine and other allergies, ask the families. 3 years: put two pictures in order; 4 years: four pictures and count the bicchieri [3 and 1]. |
| K-100 | invent a game | fi, sv | 1 | Inventiamo un gioco (itp-mat-bottega) | Words of play: tana, via, si può, non si può, si comincia, si finisce; the rules are dictated to the adult. |

### Scuola dell’infanzia, ultimo anno (25 lines)

| Type | Page today | Published in | Package | Italian lesson | What must be native |
|---|---|---|---|---|---|
| K-090 | gym course on paper | fr | 1 | Il nostro percorso: lo faccio e lo racconto (itk-mat-dove-sono) | The course of the palestra, five stations in this order: 1 cammino sulla panca (sopra), 2 striscio sotto il tavolo (sotto), 3 passo dentro il cerchio (dentro), 4 giro intorno al birillo (intorno), 5 salto oltre la corda (oltre). The maestra reads the course, the child puts five pictures in order with 1 to 5. Level 1: three stations (panca, tavolo, cerchio), circle the first [panca]; level 2: the five in order; level 3: the course told backwards: what came just before the birillo? [cerchio] What comes after it? [corda]; then the child draws a sixth station and tells it. Nouns: panca, tavolo, cerchio, birillo, corda. |
| K-153 | build like the picture | fr, fi, nl, no, sv | 1 | Costruisco come nella figura (itk-mat-dove-sono) | Blocks: cubo rosso, mattoncino blu, tetto arancione, colonna gialla, tavola verde. Words: sopra, sotto, accanto, davanti, dietro. Level 1: circle the building that is the same (2 blocks of 3 choices); level 2: how many pieces do I need? 2, 3, 4, 5 pieces, three numbers to choose from; level 3: which piece is missing? One of three pieces. The page is also in the theme week «Forme e costruzioni» (P): build it once. |
| K-157 | how many are we | fr, fi, nl, no, sv | 1 | Quanti siamo oggi? (itk-mat-quanti-sono) | The calendar corner of an Italian sezione: contrassegni of the children on cushions in a circle. Level 1: count the children present, 1 to 5 (3, 2, 5, 4), one of three numbers; level 2: 5 cushions, how many are absent? 1, 2, 3 (4 children, 1 absent; 3 children, 2 absent; 2 children, 3 absent); level 3: 8 cushions, two boxes «Presenti» and «Assenti»: 6 and 2, 5 and 3, 7 and 1. Names: Sofia, Leonardo, Amir, Aurora, Chen, Ioana, Tommaso, Blessing. Also in the theme week «Contiamoci» (P): build it once. |
| K-088 | move and count | fr, fi, nl, no, sv | 1 | Salto, batto le mani e conto (itk-mat-quanti-sono) | The row said aloud: uno, due, tre … dieci. Four moves: salto, batto le mani, batto i piedi, faccio un inchino. Level 1: a die is drawn (3, 5, 2, 4), do the move and colour as many of 6 squares; level 2: throw a real die, do the move, write the number; level 3: two dice are drawn (3 and 2 [5], 4 and 1 [5], 3 and 3 [6], 5 and 2 [7]), write how many moves in all. Digits 1 to 10 only. |
| K-129 | zero not one left dutch | fi, nl | 1 | Lo zero: non c’è niente (itk-mat-quanti-sono) | Zero = «niente», «nessuno», the empty plate. Level 1: circle the empty plate among 3, then trace four zeros; level 2: how many biscotti on the plate? 0, 2, 1, 0, 4, one of three numbers; level 3: a small story: there are 3 ciliegie, I eat 3: how many are left? [0]; 4 and I eat 1 [3]; 5 and I eat 5 [0]; then the countdown of the rocket 5, 4, 3, 2, 1, 0 with 3 and 2 missing. Nouns: piatto, biscotto, ciliegia, razzo. No sign − on the page. |
| K-161 | before and after french | fr, fi | 1 | Prima e dopo: che cosa è cambiato? (itk-mat-piu-meno) | Things of the sezione: pastello, trenino, dado, orsetto, palla, libro, tazza. Words: «ne sono arrivati», «ne hanno tolti». Level 1: before and after, how many arrived? 1 then 3 [2]; 3 then 6 [3]; 3 then 4 [1]; 2 then 6 [4]; level 2: arrived or taken away? 6 then 5 [tolto 1]; 4 then 1 [tolti 3]; 3 then 6 [arrivati 3]; 5 then 7 [arrivati 2]; level 3: three kinds mixed, only one kind changes: 2 macchinine, 1 tazza, 3 palle, then 1 macchinina, 1 tazza, 3 palle: circle the kind [macchinina] and write how many [1]. No sign + or −. |
| K-822 | flat shapes on solid shapes | fr, fi, nl, en | 1 | Il timbro dei solidi: che forma lascia? (itk-mat-forme) | Things dipped in paint: barattolo (cerchio), dado (quadrato), mattoncino (rettangolo), tamburo (cerchio), piramide di legno (quadrato). Level 1: which mark does the bottom leave? one of three shapes; level 2: which thing left this mark? rectangle [mattoncino] of mattoncino, dado, tamburo; circle [barattolo] of barattolo, piramide, mattoncino; the tamburo and the barattolo never stand together as choices, dado and piramide neither; level 3: riddles read aloud: «Rotolo da tutte le parti» [palla], «Ho una punta e una base rotonda» [cono], «Ho due cerchi e rotolo» [barattolo], «Ho sei facce tutte uguali» [dado]. Say «la base» and «la faccia». |
| K-154 | nature pattern mat | fr, fi, nl, no, sv | 1 | Pigna, foglia, pigna: il ritmo del bosco (itk-mat-ritmi) | Things children bring from an Italian park in autumn: pigna, foglia, castagna, ghianda, sasso. Level 1: AB pigna–castagna, lay and go on with 3 more; level 2: ABB foglia–ghianda–ghianda; find where it begins again and go on with 3; level 3: ABC foglia–pigna–castagna, go on with 3 and make your own row of 6. Castagna here is the horse chestnut or the nut as a thing to lay, never to eat. Also in the theme week «Ritmi» (P): build it once. |
| K-182 | patterns around us find copy continue | de | 1 | Righe, piastrelle, collane: i ritmi intorno a me (itk-mat-ritmi) | Things of an Italian street and home: piastrelle del bagno (bianco–blu), tovaglia a quadri (rosso–bianco), ringhiera (sbarra lunga–sbarra corta), maglia a righe, collana di perle, siepe e palo. Level 1: circle the 3 of 5 pictures that have a rhythm (piastrelle, ringhiera, maglia a righe have it; nuvola and mucchio di sassi do not); level 2: copy a border and go on: rosso–bianco–bianco; level 3: one bead of the collana is wrong (rosso, giallo, rosso, giallo, giallo*, giallo → the 5th must be rosso): find it, then draw your own. |
| K-958 | arrow paths for the bee | fr, fi, de, nl | 1 | Le frecce guidano l’ape (itk-mat-ritmi) | Grid 4 by 4, the ape starts at the bottom left; arrows su, giù, a destra, a sinistra. Level 1: follow 3 arrows, whom do I meet? fiore, fungo or foglia; level 2: one of 4 arrows is missing, choose from three; level 3: draw the arrows from the ape to the fiore around one sasso (more than one way is right: the key says «si controlla percorrendo»), a friend walks it on the floor with tape. One arrow = one square. |
| K-955 | number detectives where are the numbers | fi, de, nl | 1 | Dove sono i numeri? (itk-mat-numeri) | Numbers an Italian child meets: numero civico 8, autobus 3, maglia 10, orologio, calendario, prezzo 2 €, taglia delle scarpe 29, candeline 5, tombola. 112 is the numero unico di emergenza: read it as «uno uno due». Level 1: find the digit in the picture (casa 8, autobus 3, maglia 9, cartellino 7 €, torta 5), one of three; level 2: what does the number tell? «Quanto costa» [cartellino], «Quanti anni» [torta], «Quale autobus» [autobus], «Che giorno è» [calendario]; level 3: which number do I call for help? 112* / 121 / 12; then draw three numbers of my house. No real telephone number or address. |
| K-087 | whole and half | fi, sv | 1 | Intero e metà (itk-mat-aggiungo-tolgo) | Things that are cut in two: mela, focaccia, panino, pizza. Words: intero, metà, «due parti uguali». Level 1: three pictures of the focaccia, circle the one cut into two equal parts; level 2: six shapes, circle those cut in half [3 of 6] and colour one half of each; level 3: share between two children: 4 fragole [2 each], 6 biscotti [3 each], 8 ciliegie [4 each]: draw the lines and write the number. The square cut on the diagonal is also in two halves: it counts as right. |
| K-821 | show how you solved it within 10 | fi, sv, en | 1 | Ti spiego come ho fatto (itk-mat-aggiungo-tolgo) | Stories read aloud, no sum is written. Level 1: «In giardino ci sono 3 bambini. Ne arrivano 2.» [5]; «Aisha ha 5 mele. Ne mangia 2.» [3]: count the pictures, circle one of three numbers; level 2: «Lorenzo ha 4 palline. Emma gliene dà 3.» [7]; «Nel cesto ci sono 6 pigne. Ne tolgo 2.» [4]: draw dots; level 3: «Sul ramo ci sono 8 uccellini. Ne volano via 3.» [5]; «Ho 5 fragole nel piatto e 4 nella tazza.» [9]: draw as you think. Below every page four pictures to circle: «ho contato tutto», «ho contato in avanti», «ho usato le dita», «ho disegnato»: each choice is right. |
| K-180 | how many hands long estimate first then measure | fi, de, nl | 1 | Quanti piedi è lungo il tappeto? (itk-mat-misuro) | Units: mano, piede, passo. Level 1: count the feet or hands drawn along tappeto [7], panca [8], tavolino [4 mani], tenda [6], one of three numbers; level 2: how many fit, guess first: tavolo 6 mani (choices 6, 2, 13), tappeto 5 piedi (2, 5, 11), then measure two real things: «Penso», «Misuro»; level 3: measure porta, tappeto and corridoio with your own feet; then: who needs more steps, the maestra or I? [io, perché ho i piedi più piccoli]: circle piedi grandi or piedi piccoli. |
| K-956 | measured fairly measuring with blocks | fi, de, nl | 1 | Misuro bene: senza buchi, da cima a fondo (itk-mat-misuro) | Mattoncini in a row under a matita, trenino, cucchiaio, nastro. Rules said by the maestra: comincio dall’inizio, senza buchi, uno dopo l’altro. Level 1: three pictures, circle the one that measures well (the others: a gap, one on top of another, a late start); level 2: how many mattoncini long? 4, 9, 6, 7, one of three; level 3: count two things and circle the longer: cucchiaio 5 and trenino 7*, matita 6* and gomma 3, nastro 9* and pennello 8. |
| K-135 | heavy or light balance dutch | fi, nl | 1 | La bilancia a due piatti (itk-mat-misuro) | Words: più pesante, più leggero, «pesano uguale», «il piatto scende». Level 1: look at the balance: which is heavier? carota* and pigna; martello* and arancia; zucca* and calzino; which is lighter? palloncino* and mela; level 2: how will the balance stand? zucca and tazza [scende la zucca], two equal martelli [in equilibrio], palloncino and mela [scende la mela]; level 3: balance with blocks: dado 2, pigna 3, arancia 6: write the number of blocks, then circle the heaviest [arancia]. First two real bags in the hands. |
| K-885 | which holds more | fr, fi, de, nl, no, sv, en | 1 | Dove ci sta più acqua? (itk-mat-misuro) | Containers: bicchiere, tazza, brocca, secchio, pentola, cucchiaio, bottiglia. Level 1: two containers, circle where more goes in: bicchiere / secchio*, cucchiaio / tazza*, brocca* / tazza, pentola* / bicchiere; level 2: three containers, circle the most: tazza, brocca, secchio*; level 3: number 1 to 3 from least to most: cucchiaio 1, bicchiere 2, brocca 3; then pour: how many bicchieri fill the brocca? the child writes its own number. Only pairs whose real sizes are far apart. Also in the theme week «Pesante e leggero» (P): build it once. |
| K-886 | my day morning afternoon night | fr, fi, de, nl, sv, en | 1 | Mattina, pomeriggio, sera e notte (itk-mat-tempo-dati) | The day of an Italian child of five: colazione, scuola dell’infanzia, pranzo at the mensa about 12, riposo or giochi, merenda about 16, cena about 19:30, nanna. Level 1: read aloud «Amir fa colazione» [mattina], «Amir fa merenda» [pomeriggio], «Amir mette il pigiama» [sera], «Amir dorme e fuori c’è la luna» [notte], one of three; level 2: put 3 pictures in order from the morning: colazione 1, pranzo 2, cena 3; mi vesto 1, gioco in giardino 2, vado a letto 3; level 3: put 5 in order: mi sveglio, colazione, pranzo, merenda, cena; then draw what you do after dinner. |
| K-137 | calendar how many sleeps dutch | fi, nl | 1 | Quante volte dormo prima della festa? (itk-mat-tempo-dati) | Week strip lun mar mer gio ven sab dom, today is orange. Level 1: what day is today? tomorrow? [the next box]: today lunedì, domani? [martedì]; today venerdì, domani? [sabato]; which day comes after domenica? [lunedì]; level 2: how many nights until … lunedì → piscina venerdì [4]; martedì → gita sabato [4]; mercoledì → compleanno venerdì [2]; lunedì → teatro mercoledì [2]: count the jumps; level 3: a month of 30 days that begins on lunedì (invented month, no name): teatro on the 9 [martedì], pizza on the 16 [martedì], how many days between them? [7]. Italian week begins with lunedì. |
| K-138 | how long does it take dutch | fr, fi, nl | 1 | Che cosa dura di più? (itk-mat-tempo-dati) | Words: dura di più, dura di meno, «un attimo», «tanto». Pairs far apart: infilare il cappello / la notte di sonno*; lavarsi le mani / una gita nel bosco*; lanciare la palla / un puzzle grande*. Level 1: two pictures; level 2: three pictures, circle the longest: lavarsi i denti, pranzo, notte*; the shortest: infilare il cappello*, pranzo, gita; level 3: how many claps does it take? put on the hat, stack 6 blocks, draw a flower: «Penso», «Provo», own numbers. |
| K-823 | make a picture graph | fi, de, nl, sv, en | 1 | Che cosa abbiamo raccolto di più? (itk-mat-tempo-dati) | Found on the walk: foglia, ghianda, pigna, sasso, castagna. Level 1: read three towers: foglie 6*, ghiande 4, sassi 2: which is most, which is least, how many ghiande?; level 2: colour as many squares as things: pigne 3, ghiande 5, foglie 4: most [ghiande], how many pigne [3]; level 3: foglie 5, castagne 3, pigne 4: how many more foglie than pigne? [1]; then ask six friends: mare, montagna or lago? and colour your own graph. |
| K-160 | goose game moves french | fr, fi | 1 | Il gioco dell’oca: avanti e indietro (itk-mat-giochi-bottega) | A small gioco dell’oca of 20 squares (the traditional board has 63). Level 1: track 1 to 10, the die says go on: from 1 with 3 [4], from 5 with 3 [8], from 4 with 6 [10], from 2 with 5 [7]: colour the square; level 2: track to 20, on or back: from 6 on 3 [9], from 18 back 4 [14], from 10 back 2 [8], from 13 on 5 [18]; level 3: which number did the die show? from 7 to 9 [2], from 8 to 14 [6], from 15 to 19 [4]; then play: whoever lands on an oca (squares 5, 10, 15) moves on 2. Words: tira il dado, vai avanti, torna indietro, tocca a te, sei arrivato. |
| K-181 | dice and tally marks which number comes up more often | fi, de | 1 | Il dado e le stanghette: quale esce di più? (itk-mat-giochi-bottega) | Level 1: read the tallies of two or three numbers: which came most? 2: 3 times, 5: 7 times*, 6: 4 times; level 2: ten throws are printed (4, 2, 4, 6, 4, 1, 2, 4, 6, 2): make one stanghetta for each: 4 came 4 times*, 2 came 3 times, 6 came 2 times, 1 came once; level 3: throw a real die 20 times, make the tallies in bundles of five, circle your own winner. «È uscito più volte»; no word about probabilità. |
| K-139 | play shop whole euros dutch | fi, nl | 1 | La bottega: pago con gli euro (itk-mat-giochi-bottega) | Coins 1 € and 2 €, note 5 €; level 3 also 10 €. Prices of a toy shop of the sezione (invented, whole euros): pane 2 €, mela 1 €, palla 6 €, macchinina 7 €, libro 9 €, orsetto 10 €. Level 1: which money pays exactly? pane 2 €: 1+1* / 1+1+1 / 1; palla 6 €: 2+2+2* / 2+1+1+1 / 2+2; quaderno 3 €: 2+1* / 2+2+1 / 1+1+1+1; level 2: macchinina 7 €: 5+2* / 5+2+1 / 5+2+2; libro 9 €: 5+2+2* / 5+5 / 5+2+1; orsetto 10 €: 5+5* / 5+2+2 / 5+5+1; level 3: buy two: mela 1 € and libro 9 € [10 €]; pane 2 € and palla 6 € [8 €]; write the total and circle the money. Before the sheet the sezione swaps toys without money: «Che cosa mi dai in cambio?» (baratto, CIVI.9). Drawn money never looks like a copy of a real note. |
| K-768 | what is missing remember the baking pictures | fr, fi, de, nl, no, en | 1 | Che cosa manca? Il gioco del panno (itk-rag-guarda-pensa) | First with real things under a panno. Things with sure Italian names, all drawn by the type: level 1: four things (mela, tazza, cucchiaio, uovo), then three: what is missing? [il cucchiaio]; level 2: five things (farina, uova, latte, ciotola, mattarello): missing [il latte]; six things: missing [la ciotola]; level 3: two are missing of six (mela, pera, uva, banana, limone, ciliegia) [la pera e il limone]; the child draws or names them; the adult covers the first row before the second is seen. |

### Classe prima (27 lines)

| Type | Page today | Published in | Package | Italian lesson | What must be native |
|---|---|---|---|---|---|
| G1-988 | writing digits clearly in the box and in the table | fi, de | 1 | Scrivo le cifre da 0 a 9 nei quadretti (it1-mat-numeri-0-10) | Quaderno a quadretti da 1 cm: one digit fills one square, the sign has a square of its own. Models: 1 with a small stroke up and no foot, 4 open, 7 with the little bar across (say that without the bar is right too), 9 with a straight leg. Level 1: which 3, 5, 2, 7 is written well? one of three (the others: mirrored, or lying outside the square), then a row of 1, of 4, of 7; level 2: complete 0 1 _ 3 _ 5 and 9 8 _ 6 _ 4; copy into the squares 9 − 5 = 4, 2 + 7 = 9, 4 − 2 = 2, 1 + 1 = 2; count 6 matite, 8 foglie, 3 gomme, 7 bottoni; level 3: the quaderno of Mattia: in which square is the slip? 3 + 4 = 7 with a mirrored 7 [square 5]; 6 − 2 = 4 with 6 and − in one square [square 1]; 5 + 1 = 6 with a mirrored 5 [square 1]: copy the three right. |
| K-168 | numbers in play nature and songs norwegian | fi, no | 1 | Numeri che si vedono e numeri che si sentono (it1-mat-numeri-0-10) | Things and events to count, told aloud. Level 1: I tre porcellini [3], a dado with [5], the notes do re mi fa sol la si [7], petals of a flower [6], legs of a ragno [8]; one of three numbers; level 2: clap and count: how many claps in «GA-TTO» [2], «FAR-FAL-LA» [3], «E-LE-FAN-TE» [4]; how many fingers on two hands [10], how many wheels on two bicycles [4]; level 3: bells: the bell rings 3 times, a pause, 3 times [6]; 4 and 4 [8]; 5 and 2 [7]; then find a number of your own in the classroom and draw it. |
| G1-987 | quick look this is how i saw the counters | de | 1 | A colpo d’occhio: come hai visto 8? (it1-mat-numeri-0-10) | Griglia del dieci with gettoni in two colours, shown for three seconds under a sheet of paper. Level 1: 5, 6, 7, 10: write the number and circle how you saw it: «5 e 1», «5 e 2», «5 e 5»; level 2: 8 [5 e 3, or 10 meno 2], 9 [5 e 4, or 10 meno 1], 6 as 3 e 3: two ways of seeing are both right, circle yours; level 3: write in words of numbers how you saw it: 7 = _ e _, 8 = _ e _ and _ (free: any pair that makes the number); then draw 9 so that a friend sees it at once. |
| G1-673 | calculating with zero | fi, de | 1 | Lo zero nelle operazioni (it1-mat-piu-meno-10) | Level 1: pictures and sums: 0 + 6 = [6], 4 − 4 = [0], 5 − 0 = [5], 2 + 0 = [2]; then 0 + 3 [3], 8 − 1 [7], 9 − 7 [2], 5 − 4 [1], 8 − 0 [8], 8 − 8 [0]; level 2: 8 + _ = 8 [0], 4 − _ = 0 [4], _ + 6 = 6 [0], 6 − _ = 6 [0], _ − 6 = 0 [6]; choose the sum for the story: «Nel cesto ci sono 6 mele. I bambini le mangiano tutte.» 6 − 0 / 6 − 1 / 6 − 6*; «Nella scatola ci sono 7 biscotti. Nessuno ne prende.» 7 − 7 / 7 − 0* / 7 − 1; level 3: V or F: «0 è maggiore di 1» [F], «6 − 6 e 9 − 9 fanno lo stesso numero» [V], «Se tolgo 0, il numero resta uguale» [V], «Se aggiungo 0, viene sempre 0» [F]; 2 − 2 + 1 [1], 4 + 0 + 5 [9], 3 + 4 − 7 [0]; write two sums of your own that make 0. |
| G1-960 | number pictures and number stories | de | 1 | Quale domanda posso risolvere? (it1-mat-problemi-10) | Picture, two questions, one of them cannot be calculated. Scenes: 1 lo stagno: 5 paperelle nuotano, 3 sono sull’erba: «Quante paperelle ci sono in tutto?»* [5 + 3 = 8] / «Come si chiama la paperella gialla?»; 2 la merenda: 7 mele nel cesto, 2 bambini ne prendono una ciascuno: «Quante mele restano?»* [7 − 2 = 5] / «Quanto costano le mele?»; 3 il cortile: 4 bambine and 6 bambini: «Quanti sono in tutto?»* [4 + 6 = 10] / «Chi corre più forte?»; 4 il nido: 9 uova, 4 si schiudono: «Quante uova sono ancora chiuse?»* [9 − 4 = 5] / «Quando arriva la mamma?». Level 1: scenes 1 and 2, circle the question, the sum is half given (5 + _ = _); level 2: scenes 3 and 4, circle, write the sum and the answer; level 3: a picture with 6 gatti on the wall and 2 on the ground: write or tell your own question, sum and answer. |
| G1-989 | where is what position words in pictures | fi, de | 1 | Davanti, dietro, a destra, a sinistra (it1-mat-spazio-linee) | Words: davanti a, dietro, sopra, sotto, accanto a, tra, a destra di, a sinistra di; right and left are those of the child who looks at the page (say so on the page). Level 1: where is it? the mela is accanto* / davanti to the armadio; barca dietro* / sopra; treno davanti* / sotto the scatola; orsetto dietro* / sopra; macchinina sopra* / sotto; level 2: a shelf 3 by 2, above from left gatto, barca, cappello; below robot, treno, bambola: «Il robot è sotto il gatto» (sotto* / sopra), «La barca è a destra del gatto» (destra* / sinistra), «Che cosa c’è tra il gatto e il cappello?» [barca]; level 3: place five things by clues on a shelf of 3 above and 2 below: «Il treno è in basso a sinistra. Il robot è sopra il treno. La palla è a destra del treno. La barca è sopra la palla. La tazza è a destra della barca.» [above robot, barca, tazza; below treno, palla]. |
| G1-919 | plan of the classroom french | fr | 1 | La pianta della nostra aula (it1-mat-spazio-linee) | Twelve desks in three rows of four, seen from above; cattedra and lavagna in front (top of the plan), porta on the left, finestra on the right, angolo della lettura at the back. The children look at the lavagna. Row 1 Sofia, Amir, Giulia, Leonardo; row 2 Aisha, Tommaso, Chen, Emma; row 3 Mattia, Ioana, Omar, Aurora. Level 1: who sits right behind Amir? [Tommaso]; who sits on the right of Giulia, seen on the plan? [Leonardo]; who is nearest to the porta in row 1? [Sofia]; level 2: one empty desk: «Youssef siede tra Mattia e Omar» (Ioana’s desk is empty): write the name; how many children sit in row 2? [4]; level 3: V or F: «Emma è più vicina alla finestra di Aisha» [V], «Tommaso siede davanti a Ioana» [V], «Chen è nell’ultima fila» [F]; then draw the way from the porta to the desk of Omar between the desks. No level says right or left of a child turned round. |
| G1-920 | robot forward and turn french | fr, fi | 1 | Il robot: avanti, gira a destra, gira a sinistra (it1-mat-spazio-linee) | Commands: avanti 1 (one square in the direction of the red nose), gira a destra, gira a sinistra (a quarter turn on the spot). The square: grid 5 by 5, columns 0 to 4 from the left, rows 0 to 4 from the top. Level 1: program «avanti 2, gira a destra, avanti 2» from column 1, row 3, nose up: where does it stop? [column 3, row 1: the mela]; «avanti 3, gira a sinistra, avanti 1» from column 2, row 4, nose up [column 1, row 1: the libro]; level 2: which of two programs follows the red way? way up 3, then left 2: «avanti 3, gira a sinistra, avanti 2»* / «avanti 3, gira a destra, avanti 2»; and right 2, then down 1 with the nose to the right: «avanti 2, gira a destra, avanti 1»*; level 3: write the program of the way from column 0, row 3, nose to the right: 3 to the right, 2 up, 1 to the right [avanti 3, gira a sinistra, avanti 2, gira a destra, avanti 1]; a friend walks it on the floor. No product name. |
| G1-905 | rank and how many before french | fr | 1 | In fila: quanti sono davanti a me? (it1-mat-decina-20) | The fila in front of the mensa or the trampolino. Level 1: a row of nine animals, the first on the left: orso, elefante, coniglio, panda, zebra, maiale, pecora, gatto, cane: place of the coniglio [3º], how many before it [2]; of the maiale [6º], before it [5]; level 2: «Sono il 6º: davanti a me ci sono _ bambini» [5]; «Sono il 10º» [9]; «Davanti a me ci sono 7 bambini: sono l’_» [8º]; «Davanti a me ci sono 11 bambini» [12º]; level 3: a row goes on always the same: rosso, blu, rosso, blu …: what colour is the 12th [blu], the 17th [rosso], the 20th [blu]? In the row giallo, verde, verde …: the 7th [giallo], the 9th [verde]. |
| G1-918 | draw shapes on squared paper french | fr | 1 | Disegno figure con il righello sui quadretti (it1-mat-figure) | Quadretti da 1 cm. Level 1: copy beside it a square of side 4, a rectangle of 6 by 3, a triangle with the right-angled sides 4 and 3 squares; level 2: finish: a square with two sides drawn (5 and 5), a rectangle with two sides drawn (7 and 4), a triangle with two sides drawn (join the ends); level 3: copy a casetta: square of side 4, on it a triangle of base 4 and height 2, a door of 1 by 2, a window of 1 by 1; then draw a rectangle that has the same height as the square and twice its length [8 by 4]. Every corner stands on a crossing of the lines. |
| G1-914 | name solids and faces french | fr, fi | 1 | Cubo, parallelepipedo, sfera, cilindro, cono (it1-mat-figure) | Names on the page: cubo, parallelepipedo (say «scatola» first), sfera, cilindro, cono. Things: dado, scatola di cereali, palla, barattolo, cono gelato. Level 1: circle the name of five drawn solids, one of two; level 2: match thing and solid (dado–cubo, palla–sfera, pacco–parallelepipedo, barattolo–cilindro); how many faces has the cubo? [6] their shape? [quadrati]; which roll? [sfera, cilindro, cono]; level 3: riddles: «Ho 6 facce, tutte quadrate» [cubo]; «Ho due basi rotonde» [cilindro]; «Ho una punta» [cono]; «Rotolo in tutte le direzioni e non ho facce piatte» [sfera]; «La scatola dei cereali mi somiglia» [parallelepipedo]; then sort: rolls / does not roll. |
| G1-916 | build like the model french | fr, fi | 1 | Costruisco con i cubetti guardando il modello (it1-mat-figure) | Cubetti that click together. Level 1: circle the building that is exactly the model, one of three (one is mirrored, one has a cube more); level 2: build and count: towers and stairs of 4, 5, 6, 7, 8, 10 cubetti; hidden cubes only when one stands on them, and the page says so; level 3: a tower seen from the front made of solids, from below: parallelepipedo, cubo, cono; cubo, cubo, sfera; cilindro, cubo, cono: write the names, then build your own and let a friend tell it. |
| G1-674 | compare ways to add 7 plus 8 | fi, de | 1 | Come calcoli 7 + 8? Confronto le strategie (it1-mat-addizioni-20) | Three ways, all right: «fino al 10», «con il doppio», «conto in avanti». Level 1: fino al 10: 8 + 6 = 8 + 2 + 4 [14], 7 + 5 = 7 + 3 + 2 [12]; con il doppio: 8 + 7 = 7 + 7 + 1 [15], 9 + 8 = 8 + 8 + 1 [17]; conto in avanti: 11 + 4 [15], 15 + 2 [17]; level 2: do 9 + 8 [17] and 7 + 6 [13] in two ways; choose the way you like for 15 + 1 [16], 9 + 5 [14], 6 + 7 [13] (every choice is right, the result is checked); level 3: three children did 7 + 6: Leonardo «7 + 3 = 10, 10 + 3 = 13»; Giulia* «6 + 6 = 12, 12 − 1 = 11»; Amir «da 7 conto 6 passi: 13»: who went wrong? [Giulia: she had to add 1: 12 + 1 = 13]; then your own way for 9 + 6 [15]. |
| G1-677 | subtraction as difference count up | fi, sv | 1 | La differenza: conto in avanti da 8 a 12 (it1-mat-sottrazioni-20) | Level 1: count the jumps: from 14 to 16 [2], 16 − 14 = 2; from 10 to 14 [4]; from 7 to 10 [3]; from 8 to 12 [4]; level 2: first to 10, then on: 13 − 9 = [1 + 3 = 4], 16 − 8 = [2 + 6 = 8], 12 − 6 = [4 + 2 = 6], 15 − 6 = [4 + 5 = 9], 14 − 7 = [3 + 4 = 7]; level 3: which way is quicker, «tolgo» or «conto in avanti»? 14 − 2 [tolgo, 12], 15 − 12 [conto in avanti, 3], 17 − 16 [conto in avanti, 1], 17 − 2 [tolgo, 15]; «Sull’autobus ci sono 13 posti. 7 persone sono sedute. Quanti posti sono liberi?» [6]. |
| G1-908 | two step problems to 30 french | fr | 1 | Due domande, due operazioni (it1-mat-problemi-20) | Layout on the page: DATI (lines to fill), PRIMA OPERAZIONE, SECONDA OPERAZIONE, RISPOSTA. Numbers to 30, no result between that passes a decina more than once. Level 1: «In un vaso ci sono 8 tulipani e 9 margherite. 5 fiori sono appassiti e li tolgo. Quanti fiori restano?» 8 + 9 = [17], 17 − 5 = [12]; «Un trenino ha 12 vagoni. Ne stacco 3 e poi ne attacco 4. Quanti vagoni ha adesso?» [9, 13]; level 2: «Sofia ha 14 figurine. Suo fratello gliene regala 6. Poi Sofia ne dà 4 a Chen. Quante figurine ha Sofia adesso?» [20, 16]; «Nella ciotola del gatto ci sono 10 croccantini. Omar ne aggiunge 6 e poi ancora 3.» [16, 19]; level 3: choose the first operation of two: «In classe ci sono 10 bambini e 13 bambine. Oggi mancano in 3. Quanti sono presenti?» 10 + 13* / 13 − 10 [23, 20]; «La maestra ha 20 pennarelli. Ne dà 5 al gruppo rosso e 6 al gruppo blu. Quanti gliene restano?» 5 + 6* or 20 − 5* (both begin well) [9]. |
| G1-922 | equal groups word problems french | fr | 1 | Tanti gruppi uguali: quanti in tutto? (it1-mat-problemi-20) | Repeated addition only, no sign ×. Level 1: 2 sacchetti da 4 biscotti: 4 + 4 = [8]; 4 sacchetti da 5 biglie: 5 + 5 + 5 + 5 = [20]; 3 scatole da 6 pastelli: 6 + 6 + 6 = [18]; level 2: «Lorenzo ha 3 mazzi di carte. In ogni mazzo ci sono 10 carte.» [30]; «Ogni bicicletta ha 2 ruote. Quante ruote hanno 6 biciclette?» [12]; «Su ogni tavolo ci sono 4 bicchieri. I tavoli sono 5.» [20]; level 3: which addition fits «Il contadino pianta 4 file di 5 insalate»? 5 + 5 + 5 + 5* / 4 + 5 / 5 + 5 [20]; «Ci sono 12 ruote di biciclette. Quante biciclette sono?» [6]; draw it. |
| G1-675 | measure with hand span foot and step | de | 1 | Spanne, piedi e passi: prima stimo, poi misuro (it1-mat-misure) | Units: spanna (from thumb to little finger), piede, passo. Table with three columns: «Penso», «Misuro», «Quanto ho sbagliato». Level 1: banco with spanne, quaderno with spanne, aula with passi; level 2: also porta (larghezza) with piedi, corridoio with passi; compare your number for the banco with a friend’s: is it the same? [no, hands differ]; level 3: «Il tappeto è lungo 6 piedi della maestra oppure 9 piedi di Aurora. Chi ha i piedi più corti?» [Aurora]; «Se misuro con i passi, mi serve un numero più grande o più piccolo che con i piedi?» [più piccolo]. Results are the child’s own, the key says «dipende dalla tua mano». |
| G1-910 | compare and measure segments french | fr, fi | 1 | Il righello: centimetri (it1-mat-misure) | Segments whole centimetres; the 0 of the righello at the beginning of the segment. Level 1: circle the longer of two segments or «uguali»: 7 cm and 5 cm; 6 and 6 [uguali]; 9 and 8; 4 and 6; level 2: measure 6, 11, 10, 8, 4 cm; level 3: circle all the segments of 4 cm [3 of 6]; draw 5 cm, 9 cm, and one that is 2 cm longer than 8 cm [10 cm]. Print at 100 %: the page says «Stampa senza adattare alla pagina». |
| G1-909 | metre and centimetre french | fr, fi | 1 | Metro o centimetro? (it1-mat-misure) | 1 m = 100 cm. Level 1: m or cm? lunghezza della matita [cm], altezza della porta [m], larghezza del quaderno [cm], lunghezza dell’autobus [m], lunghezza dell’aula [m], dito [cm]; level 2: which length is possible? matita 17 cm* / 17 m; letto 2 m* / 20 cm; porta 2 m* / 20 m; gomma 4 cm* / 4 m; 1 m = 50 cm + [50] cm, 90 cm + [10] cm, 30 cm + [70] cm; level 3: V or F: «Un letto è lungo 20 cm» [F], «2 m è più di 90 cm» [V], «Una formica è lunga 1 m» [F], «100 cm e 1 m sono uguali» [V]; order 1 m, 30 cm, 2 m, 80 cm [30 cm, 80 cm, 1 m, 2 m]. |
| G1-911 | heavy light balance words french | fr, fi | 1 | Più pesante, più leggero, uguale (it1-mat-misure) | Bilancia a due piatti; no grams. Level 1: «La zucca è più pesante della mela» with the word to circle; martello / piuma, libro / foglio, two equal mele [pesano uguale]; level 2: two weighings: zucca heavier than noce di cocco, noce di cocco heavier than arancia: number from the lightest: arancia 1, noce di cocco 2, zucca 3; limone heavier than fungo, fungo heavier than fragola: fragola 1, fungo 2, limone 3; level 3: balance: 1 pera = 2 prugne; 1 melone heavier than 1 pera; V or F: «Il melone è più pesante di una prugna» [V], «Due prugne pesano più di una pera» [F], «Una prugna è più leggera di una pera» [V]. These are balances of the page, not facts about fruit. |
| G1-913 | hours and moments of the day french | fr | 1 | Che ora è quando…? (it1-mat-tempo) | Hours and half hours, clock with hands. The day of the page: mi sveglio alle sette, la scuola comincia alle otto e mezza, ricreazione alle dieci e mezza, pranzo alle dodici e mezza, esco da scuola alle quattro e mezza, cena alle sette e mezza, vado a letto alle nove. Level 1: match four pictures with four clocks: 7:00, 8:30, 12:30, 9:00 (words «sette del mattino», «nove di sera»); level 2: which hour fits? ricreazione 10:30* / 3:00; merenda 4:30* / 9:30; notte, dormo 11:00* / 12:30; level 3: number from morning to evening: mi sveglio 1, comincia la scuola 2, ricreazione 3, pranzo 4, cena 5; write the hour under each clock; «Quanto manca alla ricreazione? Sono le nove e mezza» [un’ora]. The page says «nella nostra scuola»: hours differ from school to school. |
| G1-912 | pay in euros french | fr, fi | 1 | Monete e banconote: pago in modi diversi (it1-mat-euro) | Whole euros. Level 1: moneta or banconota? 2 € [moneta], 5 € [banconota], 20 € [banconota], 1 € [moneta]; how much is it? 5+2 [7 €], 10+5+1 [16 €], 20+10+2 [32 €]; level 2: pay with as few pieces as possible (you have 20, 10, 5, 2, 1): 8 € [5+2+1], 14 € [10+2+2], 26 € [20+5+1], 19 € [10+5+2+2]; level 3: il resto, counting on from the price: price 17 €, I give 20 € [3 €]; 8 €, I give 10 € [2 €]; 12 €, I give 20 € [8 €]; 45 €, I give 50 € [5 €]. Banknotes on the page: 5, 10, 20, 50 €; drawn simply, never like a copy. |
| G1-921 | compare and make amounts in euros french | fr | 1 | Quale portafoglio vale di più? (it1-mat-euro) | Value, not number of pieces. Level 1: 10 coins of 1 € are worth as much as one note of [10 €]; 5 coins of 2 € [10 €]; 2 notes of 5 € [10 €]; level 2: write both sums, circle the greater: 5+2+2 [9] and 10* [10]; 20* [20] and 10+5+2+1 [18]; 2+2+2+2 [8] and 5+5* [10]; level 3: make 12 € in two ways [10+2; 5+5+2; …] and 25 € in two ways [20+5; 10+10+5; …]: every right sum counts; then «Con quale delle due hai meno pezzi?». |
| G1-671 | shopping to 20 euros pay and change | fi, de | 1 | Al mercatino: compro e calcolo il resto (it1-mat-euro) | Whole euros to 20, mercatino dei giochi usati of the school. Level 1: one thing, one note: forbici 4 €, pay 5 € [1 €]; barca 8 €, pay 20 € [12 €]; macchinina 7 €, pay 10 € [3 €]; libro 6 €, pay 10 € [4 €]; level 2: two things, pay 20 €: quaderno 2 € and aquilone 9 € [11, 9]; dado 1 € and puzzle 12 € [13, 7]; tazza 5 € and secchiello 3 € [8, 12]; level 3: is the resto right? V or F: dado 1 €, pay 10 €, resto 5+2+2 [V]; robot 14 €, pay 20 €, resto 5+1+1 [F, it is 6]; macchinina 7 €, pay 10 €, resto 2+1 [V]; «Hai 20 €. Quali due cose puoi comprare?» robot 14, aquilone 9, puzzle 12, macchinina 7 [only two pairs: macchinina e puzzle 19 €, macchinina e aquilone 16 €]. |
| G1-904 | prepare a collection of tens french | fr | 1 | Conto per decine: 10, 20, 30 (it1-mat-numeri-100) | The lesson has two pages: G1-563 is published; G1-904 is to be written. G1-904, pacchetti of ten: level 1: which heap has 16 matite? one of three (6, 16*, 26), the same for 13 and 25; level 2: how many pacchetti da 10 and how many single? 44 gettoni [4 and 4], 65 [6 and 5], 68 [6 and 8], 56 [5 and 6], 42 [4 and 2], 73 [7 and 3], 80 [8 and 0]; level 3: complete the heap: 48 cubetti, I want 50 [2]; 26, I want 33 [7]; 44, I want 55 [11]; make 34 in another way than 3 and 4 [2 pacchetti and 14 single, or 1 and 24]. |
| G1-906 | add nine french | fr | 1 | Aggiungo 9: più 10, meno 1 (it1-mat-calcolo-100) | Level 1: 24 + 9: 24 + 10 = [34], 34 − 1 = [33]; 35 + 9 [45, 44]; 52 + 9 [62, 61]; 18 + 9 [28, 27]; level 2: 13 + 9 [22], 46 + 9 [55], 71 + 9 [80], 27 + 9 [36], 64 + 9 [73], 88 + 9 [97]; level 3: _ + 9 = 56 [47]; 29 + _ = 38 [9]; _ + 9 = 65 [56]; «Come aggiungo 11?» più 10, [più 1]: 24 + 11 [35], 53 + 11 [64]. The box says «Per aggiungere 9 aggiungo 10 e tolgo 1». |
| G1-907 | subtract from tens french | fr | 1 | Tolgo da una decina intera: 50 − 6 (it1-mat-calcolo-100) | Level 1: 10 − 2 [8], 10 − 5 [5], 10 − 6 [4], 10 − 8 [2]; then 20 − 3 [17], 30 − 5 [25] with bundles drawn; level 2: 60 − 4 [56], 80 − 7 [73], 50 − 6 [44], 40 − 9 [31], 90 − 2 [88], 70 − 8 [62]; box: «60 − 7: apro una decina. 60 è 50 e 10. 10 − 7 = 3. Allora 60 − 7 = 53»; level 3: _ − 5 = 25 [30]; 70 − _ = 67 [3]; _ − 6 = 84 [90]; 40 − _ = 37 [3]; «Nel barattolo ci sono 50 biglie. Edoardo ne regala 8. Quante ne restano?» [42]. |

Workshop pages: G1-453 (Il segno = vuol dire «tanto quanto»; package 1) · G1-482 (Conto, disegno il grafico, confronto; package 1) · G1-471 (Sudoku di figure; package 1) · G1-540 (Codice segreto: i numeri diventano lettere; package 1) · G1-542 (Codice segreto: i numeri diventano lettere; package 1).

### Classe seconda (24 lines)

| Type | Page today | Published in | Package | Italian lesson | What must be native |
|---|---|---|---|---|---|
| G2-168 | addition tables both ways french | fr | 2 | La tabella dell’addizione avanti e indietro (it2-mat-calcolo-mentale) | Level 1: from one sum to three: 8 + 6 = 14, so 14 − 8 = [6] and 14 − 6 = [8]; 9 + 4 [13]: 13 − 9 [4], 13 − 4 [9]; 7 + 5 [12]: 12 − 7 [5], 12 − 5 [7]; level 2: 7 + _ = 13 [6], _ + 7 = 11 [4], 13 = 8 + _ [5], 8 + _ = 16 [8], _ + 8 = 17 [9], 3 + _ = 11 [8], 15 = 7 + _ [8]; level 3: a piece of the addition table with gaps, rows 6, 7, 8 and columns 5, 7, 9: 11, 13, 15 / 12, 14, 16 / 13, 15, 17 with four of the nine missing; then 14 in six ways: 10 + [4], [9] + 5, 8 + [6], [7] + 7, 20 − [6], 19 − [5]. |
| G2-635 | compare ways step by step or helper task | de | 2 | La mia strategia e la tua: 47 + 28 (it2-mat-calcolo-mentale) | Four children do 47 + 28. Sofia: 47 + 20 = 67, 67 + 8 = 75. Chen: 40 + 20 = 60, 7 + 8 = 15, 60 + 15 = 75. Amir: 47 + 30 = 77, 77 − 2 = 75. Tommaso: 40 + 20 = 60, 7 + 8 = 15, 60 + 5 = 65 (wrong: he lost a decina). Level 1: finish the three right ways (one number missing in each); level 2: do 36 + 27 [63] in Sofia’s and in Chen’s way: 36 + 20 [56] + 7 [63]; 30 + 20 [50], 6 + 7 [13], [63]; level 3: which step of Tommaso is wrong? [the third: 60 + 15 = 75]; then 54 + 29 [83] in your own way and one sentence: «Ho cominciato da …». No way is called the right one. |
| G1-923 | column addition with a carry french | fr | 2 | Il riporto: dove scrivo la decina in più? (it2-mat-colonna) | The small 1 of the riporto stands above the column of the da. Level 1: the steps with words: 45 + 37: 5 u + 7 u = [12] u, scrivo [2] e riporto [1]; 1 + 4 + 3 = [8] da: 82; the same for 28 + 34 [62] and 56 + 26 [82]; level 2: is there a riporto? 27 + 33 [60, sì], 76 + 6 [82, sì], 56 + 37 [93, sì], 42 + 35 [77, no], 46 + 25 [71, sì], 63 + 24 [87, no]; level 3: three addends: 14 + 8 + 32 [54], 13 + 16 + 25 [54], 15 + 27 + 31 [73]; V or F: 48 + 35 = 73 [F, 83], 39 + 26 = 65 [V], 57 + 8 = 65 [V]; what was forgotten? [il riporto]. |
| G2-961 | finding maths questions and making up word problems | fi, de, sv | 2 | Che cosa posso calcolare? Invento la domanda (it2-mat-problemi) | Level 1: can the question be answered? S (sì) or N (no): «Nella ciotola ci sono 24 fragole e 20 mirtilli.» Quanti frutti in tutto? [S, 44]; Quanto pesano? [N]; Quante fragole più dei mirtilli? [S, 4]; Chi li ha raccolti? [N]; «Aisha ha camminato 7 km sabato e 2 km domenica.» Quanti km in tutto? [S, 9]; A che ora è partita? [N]; level 2: write a question, the operation and the answer: a book of 50 pages, Edoardo has read 29 [50 − 29 = 21 or your own]; autobus with 20 persons, 16 get on [36]; 27 and 21 figurine [48 or 6]; level 3: which datum is missing? «Lorenzo ha 20 €. Compra un cappello. Quanti euro gli restano?» [il prezzo del cappello]; «Sull’autobus ci sono 25 persone. Alcune scendono. Quante restano?» [quante persone scendono]; then a story for 35 + 18 [53] and one for 40 − 12 [28]. |
| G2-963 | line segment line ray parallel and perpendicular | fi, de | 2 | Punto, retta, segmento (it2-mat-figure) | Words: punto, retta, segmento, semiretta (level 3), orizzontale, verticale, obliqua. A segment has two ends, a retta goes on on both sides. Level 1: what is it? segmento AB [segmento], line without ends [retta], point [punto], six drawings; then with the righello draw the segments DH and EA; V or F: «Il segmento ha due estremi» [V], «La retta ha un inizio» [F]; level 2: name and measure: segmento PR [7 cm], MN [4 cm], CD [5 cm]; is it orizzontale, verticale or obliquo? three lines, one each; level 3: semiretta starts at a point and goes on on one side; points A, B, C, D on a line: list all segments [AB, AC, AD, BC, BD, CD: 6]; B lies on AC, AB = 8 cm, BC = 3 cm, AC = [11] cm. |
| G2-964 | drawing shapes and patterns on squared paper | fi, de | 2 | Disegno figure sul quaderno a quadretti (it2-mat-figure) | Level 1: copy a right-angled triangle (4 and 3 quadretti), a rectangle 7 by 4, a square of 4; which name fits best? 5 by 3 quadretti: quadrato / rettangolo* / triangolo; level 2: draw a rectangle of 8 by 3, a triangle whose sides at the right angle are 4 and 6, a square of side 5; draw the missing side of a rectangle and of a square and write the name; level 3: two different rectangles with 18 quadretti inside [9 by 2, 6 by 3, 18 by 1]; three corners are given (sides 5 and 3): find the fourth, the way round is [16] sides of quadretti; «Emma dice: ogni rettangolo è un quadrato.» sì / no* and why [i lati non sono tutti uguali]. |
| G2-967 | cube buildings and building plans | fr, fi, de | 2 | La costruzione vista dall’alto (it2-mat-figure) | Pianta: a grid seen from above, the number in a square says how many cubetti stand on one another, the lowest row is in front. Level 1: how many cubetti? rows back/front 3 2 0 / 1 1 1 [8]; 2 3 / 0 1 [6]; 2 2 / 1 0 [5]; 0 3 1 / 1 2 0 [7]; level 2: write the pianta of a drawn building with 7 cubetti (1 3 0 / 0 2 1) and with 9 (3 3 0 / 0 2 1); level 3: what do I see from the front? pianta 2 3 1 / 0 2 0 / 1 1 0: columns [2, 3, 1]; draw two different piante with 8 cubetti (free, sum 8). Build it with real cubetti first. |
| G2-940 | table and chart technical words and own questions | fr, fi, de | 2 | La tabella: riga, colonna e la mia domanda (it2-mat-dati) | Table «La merenda della gita»: columns 2A, 2B, 2C; rows mele 14, 5, 13; banane 3, 4, 10; pere 6, 8, 2. Level 1: colour the riga «mele» and the colonna «2B»; how many pere in 2C? [2]; banane in 2C? [10]; mele in 2A? [14]; how many pieces of fruit in 2B? [17]; level 2: column chart «Libri letti» lunedì 5, martedì 2, mercoledì 7, giovedì 8, venerdì 4: which day most? [giovedì]; how many more on Monday than on Tuesday? [3]; in the whole week? [26]; write a question of your own; level 3: table «Mercatino della scuola» columns venerdì, sabato; rows torte 13, 12; biscotti 14, 6; panini 18, 11: «Risposta: 25 torte. Qual è la domanda?» [Quante torte in due giorni?]; how many more things on Friday than on Saturday? 45 − 29 = [16]. |
| G2-971 | table and bar chart words questions survey | fi, de | 2 | La nostra indagine: che cosa dice il grafico? (it2-mat-dati) | Level 1: «Come vieni a scuola?» tallies a piedi 7, in bicicletta 4, in autobus 5, in auto 9: write the numbers, colour the columns, which most? [in auto], how many children answered? [25]; level 2: «Qual è il tuo frutto preferito?» mela 8, banana 4, pera 2, arancia 7: does the chart say it? S or N: «La mela ha più voti» [S], «Si vede quanto costa la frutta» [N], «La mela ha 2 voti più dell’arancia» [N, 1], «Hanno risposto 21 bambini» [S]; level 3: ask at least ten friends a question of your own (gioco preferito, animale preferito), tallies, chart, two sentences «Il grafico dice che …», «Il grafico non dice …». No question about home, money, body or religion. |
| G2-973 | maths words and terms | fi, de | 2 | Addendi, somma, differenza, fattori, prodotto (it2-mat-moltiplicazione) | Italian names: addizione: addendi, somma (o totale); sottrazione: minuendo, sottraendo, differenza (o resto); moltiplicazione: fattori, prodotto. Level 1: how is the result called? 3 × 10 = 30 [prodotto], 13 + 4 = 17 [somma], 18 − 7 = 11 [differenza], 2 × 5 = 10 [prodotto], 10 + 6 = 16 [somma]; which operation? «La differenza è 3»: 3 × 4 / 11 − 8* / 14 + 7; «Il prodotto è 12»: 6 + 9 / 19 − 4 / 3 × 4*; level 2: put the numbers under the right word: 4 × 5 = 20 fattori [4 e 5], prodotto [20]; 18 − 7 = 11 minuendo [18], sottraendo [7], differenza [11]; 11 + 8 = 19 addendi [11 e 8], somma [19]; level 3: the factors are 4 and 5, the product is [20]; minuendo 19, sottraendo 7, differenza [12]; two numbers with somma 10 and prodotto 24 [4 e 6]; somma 8, prodotto 15 [3 e 5]. |
| G2-145 | mixed times tables 1 to 5 and 10 finnish | fi | 2 | Tabelline mescolate: 2, 3, 4, 5 e 10 (it2-mat-tabelline) | Factors 0 to 10 with one factor of 1, 2, 3, 4, 5, 10. Level 1: with the rows 2, 4 … 20 and 5, 10 … 50 printed: 8 × 5 [40], 9 × 2 [18], 7 × 2 [14], 5 × 2 [10], 8 × 10 [80], 6 × 5 [30], 1 × 7 [7], 3 × 5 [15]; pictures of dots 3 by 5 [15], 4 by 10 [40]; level 2: 6 × 10 [60], 2 × 3 [6], 7 × 3 [21], 0 × 3 [0], 9 × 4 [36], 8 × 1 [8], 7 × 5 [35], 6 × 2 [12]; «Omar compra 4 sacchetti di mele. In ogni sacchetto ci sono 4 mele.» [16]; level 3: 2 × _ = 20 [10], _ × 4 = 28 [7], 3 × _ = 6 [2], 9 × _ = 36 [4], _ × 5 = 40 [8]; < > =: 5 × 3 [>] 7 × 2, 9 × 2 [<] 2 × 10, 4 × 5 [=] 5 × 4; «Mattia calcola 8 × 3 = 27. Come gli mostri che è sbagliato?» [24: three jumps less, or 8 + 8 + 8]. |
| G2-146 | plus minus times or divide finnish | fi | 2 | Quale operazione? + − × : (it2-mat-divisione) | Numbers small, the choice is the task. Level 1: read, circle the sign, calculate: «Nell’armadio ci sono 7 giochi e sullo scaffale 6. Quanti giochi in tutto?» + [13]; «Sulla teglia ci sono 5 file di 5 biscotti.» × [25]; «Chen compra 4 sacchetti di mele. In ogni sacchetto ce ne sono 4.» × [16]; «Ho 14 ciliegie e ne mangio 5.» − [9]; level 2: choose of four signs and write all: «Edoardo ha 13 figurine. Ioana gliene dà 6.» + [19]; «Si vendono 30 biglietti del teatro. Ne restano ancora 8.» changes to: «Ci sono 30 biglietti. Se ne vendono 8. Quanti ne restano?» − [22]; «12 fragole per 3 bambini, in parti uguali.» : [4]; «Ogni tavolo ha 4 gambe. Quante gambe hanno 5 tavoli?» × [20]; level 3: «Lorenzo raccoglie 17 pigne, Aurora 13. Quante pigne in meno ha Aurora?» 17 − 13 [4]; «Un nastro è lungo 6 cm. Lo taglio in pezzi di 2 cm.» 6 : 2 [3 pezzi]; two operations: «Compro 3 quaderni da 2 € e pago con 10 €. Quanto resto ricevo?» 3 × 2 [6], 10 − 6 [4 €]. |
| G2-637 | metres and centimetres | fi, sv | 2 | Metro e centimetro: stimo, poi misuro (it2-mat-misure) | Level 1: more or less than 1 m? camion [più], righello [meno], forbici [meno], ambulanza [più], banana [meno], letto [più]; read the ruler: ribbon from 0 to 12 [12 cm], from 0 to 8 [8 cm]; level 2: m or cm? larghezza del mignolo 1 [cm], altezza della porta 2 [m], altezza del banco 70 [cm], palo della bandiera 10 [m]; 1 m = 100 cm: 1 m 5 cm = [105] cm, 4 m = [400] cm, 265 cm = [2] m [65] cm, 1 m 30 cm = [130] cm; then a ribbon of 8 cm: estimate and measure; level 3: 2 m 5 cm [<] 250 cm, 3 m 90 cm [<] 420 cm, 130 cm [=] 1 m 30 cm; «Giulia dice: il nastro è lungo 9 cm» but it lies from 2 to 9: what is wrong? [non parte da 0: 7 cm]; measure door width, your step, your zaino. |
| G2-632 | kilograms weigh and compare | fi, sv | 2 | Il chilogrammo: peso e confronto (it2-mat-misure) | Benchmarks: a litre of milk weighs about 1 kg, a packet of sugar 1 kg, of pasta 500 g. Level 1: which is heavier on the balance: mela* / piuma, cane* / gatto (the balance shows it), bambola* / gomma; read the scale: 6 kg, 2 kg, 7 kg; «Un litro di latte pesa» meno di 1 kg / circa 1 kg* / più di 5 kg; level 2: weights on the balance: valigia 10 + 1 [11 kg], zaino 5 + 1 [6 kg], sacco di sabbia 10 + 5 [15 kg]; 8 kg + 7 kg [15], 35 kg − 11 kg [24]; «Il cane pesa 33 kg, il cucciolo 4 kg. Quanto pesano insieme?» [37 kg]; level 3: weights 10, 5, 2, 2, 1 kg: make 9 kg [5+2+2], 4 kg [2+2], 19 kg [10+5+2+2], 15 kg [10+5]; «Il gatto pesa 4 kg. Il cane pesa 2 kg più del gatto. Il coniglio pesa 1 kg meno del gatto.» [cane 6, coniglio 3, insieme 13]; «Pesa di più 1 kg di piume o 1 kg di mele?» [uguale]. |
| G2-160 | metre centimetre kilometre french | fr | 2 | Quale unità di misura scelgo? (it2-mat-misure) | The published G2-477 first, then G2-160 with the chilometro: 1 m = 100 cm, 1 km = 1.000 m. Level 1: cm, m or km? lunghezza di una matita [cm], altezza di un albero [m], distanza da una città all’altra [km], larghezza del banco [cm], lunghezza di un campo da calcio [m]; 2 m = [200] cm, 1 m 50 cm = [150] cm; level 2: 1 m 46 cm = [146] cm, 235 cm = [2] m [35] cm, 3 m 8 cm = [308] cm; level 3: 2 m 90 cm [=] 290 cm, 5 m 44 cm [<] 634 cm, 1 m 75 cm [<] 265 cm; «Un nastro è lungo 2 m. Ne taglio 60 cm. Quanto resta?» [140 cm = 1 m 40 cm]; «Per andare a scuola faccio 1 km, e 1 km per tornare. Quanti metri sono?» [2.000 m]. |
| G2-633 | how long does it take | fr, fi, sv | 2 | Quanto dura? Dall’inizio alla fine (it2-mat-tempo) | Times written «alle 9:20». Level 1: two clocks, how many minutes? viaggio in autobus 9:20 → 9:45 [25], pranzo 12:30 → 13:00 [30], preparare i biscotti 10:05 → 10:55 [50], lezione di musica 10:05 → 10:50 [45]; secondi, minuti or ore? partita di calcio 90 [minuti], un battito di mani 1 [secondo], una notte di sonno 9 [ore]; level 2: 8:50 → 9:10 [20 min], 12:45 → 13:15 [30], 9:40 → 10:25 [45], 14:20 → 15:15 [55]; «L’autobus parte alle 10:55. Il viaggio dura 35 minuti. A che ora arriva?» [11:30]; level 3: find the beginning: ends 11:45, lasts 55 min [10:50]; ends 12:10, 25 min [11:45]; ends 14:10, 1 h 45 min [12:25]; «Amir esce alle 15:45. Il viaggio dura 25 minuti, nuota 45 minuti, il ritorno dura 20 minuti.» [90 min = 1 h 30 min; at home at 17:15]. |
| G2-162 | euros and cents purse french | fr | 2 | Il borsellino: euro e centesimi (it2-mat-euro) | 1 € = 100 centesimi, written «cent.» or in words, never c alone. Coins 5, 10, 20, 50 centesimi, 1 €, 2 €; notes 5, 10, 20 €. No coins of 1 and 2 centesimi: valid, but not made in Italy since 2018 and the total in cash is rounded to 5 centesimi. Level 1: count: 2 € + 1 € + 50 + 20 [3 € e 70 centesimi]; 5 € + 20 + 20 + 5 [5 € e 45 centesimi]; 50 + 50 [1 €]; 1 € + 10 + 5 [1 € e 15 centesimi]; level 2: which borsellino holds more? 2 € 50 / 2 € 5 + 50 = 2 € 55*; 4 € 90 / 5 €*; 10 coins of 10 centesimi [1 €] / 1 € 20*; level 3: put down exactly 19 € 25 [10+5+2+2 € and 20+5 centesimi], 8 € 5 [5+2+1 € and 5 centesimi], 3 € 80 [2+1 € and 50+20+10]: draw round coins with the number; other right ways count. |
| G2-163 | prices with a comma french | fr | 2 | Il prezzo con la virgola: 2,05 € (it2-mat-euro) | The price is read «due euro e cinque» (2,05 €) and «due euro e cinquanta» (2,50 €). Before the comma euro, after it always two digits for the centesimi. Level 1: 3,45 € = [3] € and [45] centesimi; 1,80 € [1, 80]; 2,05 € [2, 5]; 0,60 € [0, 60]; pair tag and coins; level 2: write with the comma: 11 € 10 cent. [11,10 €], 13 € 5 cent. [13,05 €], 9 € 50 [9,50 €], 15 cent. [0,15 €], 7 € 65 [7,65 €]; level 3: order 3,05 €, 4,35 €, 3,10 €, 3,20 € [3,05 < 3,10 < 3,20 < 4,35]; «Ginevra scrive 2 € e 5 centesimi così: 2,5 €. Che cosa ha dimenticato?» [lo zero: 2,05 €]; gelato 2,50 € and acqua 1 € [3,50 €]. Prices end in 0 or 5. |
| G2-631 | pay with bills and get change | fi, sv | 2 | Pago con le banconote e controllo il resto (it2-mat-euro) | Notes 5, 10, 20, 50, 100 € (200 € exists; 500 € is no longer issued since 2019: neither on the page). Whole euros. Level 1: which note is enough? libro 12 € [20 €], maglietta 8 € [10 €], casco 35 € [50 €], bicicletta 95 € [100 €]; level 2: resto from the note: 20 − 12 [8 €], 50 − 35 [15 €], 10 − 8 [2 €], 100 − 95 [5 €]; from what can the 15 € be made? [10 + 5]; level 3: two things: maglietta 8 € and libro 12 €, pay 50 € [20 €, resto 30 €]; casco 35 € and palla 9 €, pay 50 € [44 €, resto 6 €]; «Hai pagato con 50 € e hai ricevuto 12 € di resto. Quanto hai speso?» [38 €]. |
| G2-970 | converting euros and cents hours and minutes | fi, de | 2 | 100 centesimi e 60 minuti: due cambi diversi (it2-mat-euro) | Euro change at 100, hours at 60: that is the point of the page. Level 1: how many centesimi? 5+5 [10], 20+5+5 [30], 20+10+5+5 [40]; up to 1 €: 60 + [40], 70 + [30], 10 + [90]; mezz’ora [30] min, un quarto d’ora [15] min, un’ora [60] min, due ore [120] min; level 2: 4 € 10 = [410] centesimi, 2 € 30 = [230], 465 centesimi = [4] € [65]; 1 h 50 min = [110] min, 75 min = [1] h [15] min, 2 h 20 min = [140] min; 190 centesimi [<] 2 €, 100 min [>] 1 h 30 min; level 3: order 3 € 25, 370 centesimi, 1 € 65 [1 € 65 < 3 € 25 < 370]; 105 min, 70 min, 2 h 15 min [70 < 105 < 135]; «Lo spettacolo comincia alle 16:00 e dura 80 minuti.» [1 h 20 min, finisce alle 17:20]; «Aisha dice: 1 h 30 min sono 130 minuti.» [90: un’ora ha 60 minuti]. |
| G2-962 | ways on a plan walking and describing | fr, fi, de | 2 | Il percorso sulla mappa: lo faccio e lo racconto (it2-mat-percorsi) | Small invented town, streets as a grid; places scuola, biblioteca, piscina, panificio, parco; start arrow = where you look. Level 1: «1. Vai avanti di 1 quadretto. 2. Gira a destra. 3. Vai avanti di 1 quadretto. Dove arrivi?»: grid 5 by 5, columns 0–4 from the left, rows 0–4 from the top, start column 3, row 2, looking up: [column 4, row 1: panificio]; second path: avanti 2, gira a sinistra, avanti 2 from column 3, row 4, looking up [column 1, row 2: scuola]; level 2: complete the instructions of the drawn path from column 2, row 4, looking up: to row 1, then to column 0: avanti [3], gira a (sinistra*/destra), avanti [2]; level 3: write the whole way from column 5, row 0, looking down, to the scuola at column 1, row 3 (grid 7 by 5) with one turn [avanti 3, gira a destra, avanti 4]; the shortest way is [7] quadretti; then the way back. Looking down, «destra» leads to the left side of the page: do it once with the body. |
| G2-167 | program the robot french | fr, fi, nl | 2 | Scrivo un programma per il robot (it2-mat-percorsi) | Commands avanti n, gira a destra, gira a sinistra; the nose shows where the robot looks. Grid 6 by 5, columns 0–5, rows 0–4 from the top. Level 1: run: from column 4, row 4, nose up: avanti 2, gira a sinistra, avanti 3 [column 1, row 2: A]; a missing command: from column 0, row 3, nose to the right, to column 2, row 1: avanti 2, [gira a sinistra], avanti 2; level 2: write the program to fetch the libro from column 3, row 4, nose up, libro at column 0, row 1 [avanti 3, gira a sinistra, avanti 3]; the aquilone from column 4, row 3, nose up, at column 2, row 0 [avanti 3, gira a sinistra, avanti 2]; other right programs count; level 3: find the bug: from column 0, row 2, nose to the right, to the libro at column 5, row 1: «1 avanti 5, 2 gira a destra, 3 avanti 1» [command 2 must be gira a sinistra]; then a program that goes round the grey square at column 2, row 2, from column 0, row 2, nose right, to column 4, row 2 (checked by running it). |
| G2-943 | trousers t shirts ice cream cups finding all combinations | fi, de, sv | 2 | Berretti e guanti: trovo tutti i modi (it2-rag-prova) | Level 1: 3 berretti (rosso, verde, nero) and 2 paia di guanti (arancioni, blu): colour all the different outfits [6]; a gelato in cono or coppetta with one of 3 gusti (vaniglia, fragola, limone) [6]; level 2: table with letters: berretto M (marrone), V (verde), N (nero), guanti A (arancioni), B (blu), G (gialli) [9 pairs: MA MB MG VA VB VG NA NB NG]; two different gusti out of 4 (fragola F, limone L, vaniglia V, cioccolato C), the order does not matter [FL FV FC LV LC VC: 6]; which pair is missing in the list NB, VA, MA, VB, MB (guanti A and B only)? [NA]; level 3: 2 berretti, 2 sciarpe, 2 paia di guanti [2 × 2 × 2 = 8]; Aurora has 5 berretti and 3 sciarpe [5 × 3 = 15]; one more berretto: how many pairs more? [3]. |
| G2-002 | guess and check | fi, sv | 2 | Provo, controllo e correggo (it2-rag-prova) | Table with «Provo», «In tutto», «Va bene?»; one row is given, rows may stay empty. Level 1: «Aisha e Giulia hanno insieme 12 foglie. Giulia ne ha 4 più di Aisha.» first try 6 and 10 = 16, troppe [4 and 8]; «Omar e Lorenzo hanno insieme 20 matite. Lorenzo ne ha 6 più di Omar.» first try 5 and 11 = 16, poche [7 and 13]; level 2: anatre e cavalli: 8 animali, 22 zampe [5 anatre e 3 cavalli]; coins of 2 € and notes of 5 €: 5 pezzi, 19 € [2 monete e 3 banconote]; level 3: two numbers: somma 13, prodotto 30 [3 e 10]; somma 8, prodotto 12 [2 e 6]; «Una maglia e una sciarpa costano insieme 52 €. La maglia costa 12 € più della sciarpa.» [sciarpa 20 €, maglia 32 €]. |

Workshop pages: G1-440 (Gli amici del 100; package 2) · G2-489 (Problemi con due operazioni; package 2).

### Classe terza (46 lines)

| Type | Page today | Published in | Package | Italian lesson | What must be native |
|---|---|---|---|---|---|
| G3-282 | a thousand 10 hundreds 100 tens 1000 ones | fi, de | 2 | Mille: 10 centinaia, 100 decine, 1.000 unità (it3-mat-numeri-1000) | Level 1: piastre da 100: 4 piastre [400], 7 [700], 9 [900]; fill up to 1.000: 600 + [400], 200 + [800], 500 + [500], 900 + [100]; «In magazzino ci sono 1.000 matite in scatole da 100. Oggi ne escono 7 scatole. Quante matite restano?» [300]; level 2: how many decine? 730 [73], 900 [90], 460 [46]; 50 decine [500], 44 decine [440]; 320 + [680], 240 + [760], 830 + [170] = 1.000; which is more: 8 centinaia / 83 decine*; 5 centinaia* / 48 decine; level 3: 994 + [6], 396 + [604], 312 + [688] = 1.000; «Per la festa arrivano 1.000 piatti in pacchi da 10. Ne apriamo 72 pacchi. Quanti pacchi restano chiusi? [28] Quanti piatti? [280]»; V or F: «1.000 sono 99 decine e 10 unità» [V] and why. |
| G3-283 | numbers to 1000 reading writing and representing | fi, de | 2 | Leggo e scrivo i numeri fino a 1.000 (it3-mat-numeri-1000) | Level 1: blocks: 134 [1 h 3 da 4 u], 406 [4, 0, 6], 327 [3, 2, 7]; word to digits, one of three: settecentocinquantotto 785 / 758* / 578; novecentotrentacinque 935* / 953 / 395; trecentocinquantasei 365 / 356* / 536; level 2: write in digits: trecentosettantacinque [375], ottocentodue [802], seicentodieci [610], duecentotredici [213]; split 268 [200 + 60 + 8], 304 [300 + 4], 895 [800 + 90 + 5], 970 [900 + 70]; arrows on a line 0 to 1.000 in steps of 50: [150], [450], [800], [900]; level 3: write in words 326 [trecentoventisei], 412 [quattrocentododici]; three cards 5, 9, 2: greatest [952], smallest [259]; 8, 0, 6: [860], [608]; riddle: «Ho 8 centinaia, 5 decine meno delle centinaia, 7 unità» [837]; «Ho 7 centinaia, 2 decine meno delle centinaia, 3 unità» [753]. No word with two accepted spellings (duecentoottanta / duecentottanta). |
| G3-633 | calculate with hundreds and tens | fi, de | 2 | Calcolo a mente con centinaia e decine (it3-mat-numeri-1000) | Level 1: the little sum helps: 7 + 2 [9], 70 + 20 [90], 700 + 200 [900]; 9 − 5 [4], 90 − 50 [40], 900 − 500 [400]; 6 + 2, 60 + 20, 600 + 200 [8, 80, 800]; 400 + 10 [410], 940 − 40 [900], 350 − 300 [50]; level 2: does the centinaia or the decine change? 350 + 300 [650], 350 + 30 [380]; 440 − 20 [420], 440 − 200 [240]; over the centinaio: 80 + 50 = 80 + [20] + [30] [130]; 260 + 70 = 260 + [40] + [30] [330]; «La classe ha letto 660 pagine. Ne legge ancora 90.» [750]; level 3: 240 + [450] = 690, [870] − 430 = 440, 630 − [220] = 410; Edoardo’s way: 390 + 260 = 400 + 250 [650]; do 580 + 210 his way = 600 + 190 [790]; your own way for 820 − 390 [430]. |
| G3-291 | written addition explaining every step | fi, de | 2 | Spiego ogni passo e trovo l’errore (it3-mat-colonna-1000) | Level 1: complete the steps: 333 + 238: 3 u + 8 u = [11], scrivo 1 e riporto 1; 1 + 3 + 3 = [7] da; 3 + 2 = [5] h: [571]; 457 + 215: 7 + 5 = [12], 1 + 5 + 1 = [7], 4 + 2 = [6]: [672]; then alone 472 + 337 [809], 147 + 146 [293], 323 + 122 [445]; level 2: right or wrong (V / F), correct it: 217 + 345 = 562 [V]; 395 + 144 = 439 [F, 539]; 336 + 316 = 642 [F, 652]; what went wrong in 444 + 33 = 774? «ha dimenticato il riporto» / «ha sbagliato le unità» / «non ha incolonnato bene»* [477]; level 3: missing digits: 4_8 + 13_ = 595 [5 and 7: 458 + 137]; 48_ + 3_9 = 808 [9 and 1: 489 + 319]; explain in one sentence what Omar did wrong: 319 + 154 = 463 [he forgot the riporto: 473]. |
| G3-292 | checking with the inverse calculation and an estimate | fi, de, no | 2 | La prova: controllo con l’operazione inversa (it3-mat-colonna-1000) | Italian word: prova. Level 1: 750 − 420 = [330], prova 330 + 420 = [750]; 620 − 410 [210]; 680 − 320 [360]; 260 − 120 [140]; which sum is the prova of 470 + 210 = 680? 680 − 210 = 470* / 470 − 210 = 260 / 680 + 210 = 890; level 2: V or F with the prova: 143 + 348 = 481 [F, because 481 − 348 = 133; right 491]; 850 − 142 = 708 [V, 708 + 142 = 850]; 760 − 217 = 553 [F, 553 + 217 = 770; right 543]; division: 36 : 9 = [4], prova 4 × 9 = 36; 15 : 3 = [5], 5 × 3 = 15; level 3: [266] + 228 = 494; 531 − [139] = 392; [776] − 347 = 429; «Andrei divide 72 figurine tra 9 amici e scrive: 7 ciascuno.» prova 7 × 9 = [63]: wrong, [8]; explain in one sentence why the addition checks the subtraction. |
| G3-635 | times tables with tens 3 times 40 | fr, de | 2 | Moltiplico per 10, per 100 e per le decine (it3-mat-moltiplicazione-colonna) | The digits move to the left, «non aggiungo uno zero». Level 1: 7 × 10 [70], 34 × 10 [340], 58 × 10 [580], 6 × 100 [600], 9 × 100 [900], 12 × 10 [120]; where does the 3 of 34 stand after × 10? [centinaia]; level 2: 9 × 40 = 9 × 4 decine = [36] decine = [360]; 7 × 60 [420], 3 × 80 [240], 5 × 70 [350], 6 × 50 [300], 8 × 30 [240]; divisions 240 : 6 [40], 350 : 7 [50]; level 3: 3 × [80] = 240, [32] × 10 = 320, [3] × 70 = 210, 4 × [30] = 120; «Una scatola contiene 20 bottiglie. Quante bottiglie ci sono in 6 scatole? [120] In 10 scatole? [200]»; is 5 × 80 greater than 8 × 50? [no, uguali: 400]. |
| G3-636 | multiply in steps 4 times 37 | fr, fi, de | 2 | Scompongo: 4 × 37 = 4 × 30 + 4 × 7 (it3-mat-moltiplicazione-colonna) | Level 1: with bars and cubes: 2 × 14 [20 + 8 = 28], 3 × 12 [30 + 6 = 36], 4 × 26 [80 + 24 = 104], 3 × 25 [60 + 15 = 75]; then without: 2 × 29 [40 + 18 = 58], 3 × 19 [30 + 27 = 57]; level 2: 8 × 36 [240 + 48 = 288], 4 × 55 [200 + 20 = 220], 7 × 46 [280 + 42 = 322], 5 × 23 [100 + 15 = 115]; «Un treno ha 3 carrozze. In ogni carrozza ci sono 56 passeggeri.» [168]; level 3: through the next decina: 3 × 48 = 3 × 50 − 3 × 2 [144], 4 × 29 = 4 × 30 − 4 [116], 7 × 68 = 490 − 14 [476]; Chen writes 5 × 47 = 200 + 7 = 207: what is missing? [5 × 7 = 35: 235]. |
| G3-989 | written multiplication | fr, fi, de | 2 | La moltiplicazione in colonna (it3-mat-moltiplicazione-colonna) | One-digit multiplier only; the two-digit multiplier waits for class 4. The multiplier stands under the units, the riporto is kept in the head or small above the decine. Level 1: steps of 48 × 4: 4 × 8 = [32], scrivo 2 e riporto [3]; 4 × 4 = 16, + 3 = [19]: [192]; without riporto 312 × 3 [936], 22 × 3 [66], 134 × 2 [268]; with riporto 56 × 4 [224], 22 × 8 [176], 44 × 5 [220]; level 2: 188 × 3 [564], 126 × 4 [504], 154 × 5 [770], 119 × 3 [357], 324 × 3 [972]; «In palestra ci sono 3 tribune con 49 posti ciascuna.» [147]; level 3: V or F: 56 × 3 = 168 [V]; 17 × 3 = 31 [F, 51]; 66 × 4 = 244 [F, 264]; missing digits: 3_ × 3 = 105 [5]; 5_ × 7 = 364 [2]; estimate first: 98 × 4 about [400], exactly [392]. |
| G3-910 | times as many | fr, en | 2 | Il doppio, il triplo, il quadruplo (it3-mat-moltiplicazione-colonna) | Say «3 volte tanto»; never «3 volte meno». Level 1: bars: 8 and 3 times as much [24]; 5 and 4 times [20]; 30 is [5] times 6; il doppio di 45 [90], il triplo di 20 [60]; level 2: «3 in più di 9» [12], «3 volte 9» [27], «3 in meno di 27» [24], «27 è il triplo di …» [9]; «Emma ha 7 biglie. Lorenzo ne ha 4 volte tante.» [28]; level 3: choose × or +: «Un casco costa 21 €. Un monopattino costa 5 volte tanto.» × [105 €]; «Un gatto pesa 4 kg. Un cane pesa 6 kg in più.» + [10 kg]; «Sofia ha 36 figurine, il triplo di Omar. Quante ne ha Omar?» 36 : 3 [12]. |
| G3-990 | exact or estimate mental or written | de | 2 | A mente, in colonna o basta una stima? (it3-mat-moltiplicazione-colonna) | Level 1: how would you do it? 300 + 200 a mente* / in colonna; 487 + 356 a mente / in colonna*; 50 × 4 a mente*; 78 × 6 in colonna*; then calculate: [500], [843], [200], [468]; level 2: is an estimate enough? S or N: «Ho 50 €. Bastano per un libro da 19 € e un gioco da 22 €?» [S, about 40]; «Quanto resto devo ricevere?» [N, exact: 9 €]; «Quante sedie prendo per 28 bambini e 26 bambine?» [N, 54]; «La sala ha 300 posti. Ci stanno 98 adulti e 110 bambini?» [S, about 210]; level 3: do 199 × 3 in two ways and say which was quicker: in colonna, or 200 × 3 − 3 [597]; 402 − 398 [4: conto in avanti]; write a sum that you do in your head and one you do in columns. Every reasoned choice is right; the key names the quicker way. |
| G3-637 | divide in steps 84 divided by 4 | de | 2 | Divido un pezzo alla volta: 84 : 4 (it3-mat-divisione-colonna) | Level 1: the pieces are given: 84 : 4 = 80 : 4 + 4 : 4 = [20] + [1] = [21]; 69 : 3 = 60 : 3 + 9 : 3 [23]; 48 : 2 = 40 : 2 + 8 : 2 [24]; 96 : 3 = 90 : 3 + 6 : 3 [32]; level 2: choose the pieces: 52 : 4 = 40 : 4 + 12 : 4 [13]; 75 : 5 = 50 : 5 + 25 : 5 [15]; 72 : 6 = 60 : 6 + 12 : 6 [12]; 91 : 7 = 70 : 7 + 21 : 7 [13]; prova with ×: 13 × 4 = [52], 15 × 5 = [75]; level 3: 104 : 8 = 80 : 8 + 24 : 8 [13]; 68 : 4 [17]: which split does not help? 40 + 28 / 60 + 8 / 34 + 34* [34 non si divide per 4]; «Il nonno divide 78 noci tra 3 nipoti.» [26]. |
| G3-297 | sum difference product quotient technical words | fr, fi, de | 2 | Dividendo, divisore, quoziente e resto (it3-mat-divisione-colonna) | The names of the class 2 lesson come back with those of the division: dividendo, divisore, quoziente (quoto when there is no remainder), resto. Level 1: how is the result called? 12 : 3 = 4 [quoziente], 47 − 23 = 24 [differenza], 5 × 7 = 35 [prodotto], 43 + 28 = 71 [somma]; which operation: «la differenza è 67» 7 × 8 / 45 : 5 / 88 − 21*; «il prodotto è 54» 27 : 3 / 9 × 6* / 30 + 27; «il quoziente è 9» 59 + 16 / 62 − 24 / 54 : 6*; level 2: put the numbers under the words: 58 − 19 = 39 [minuendo 58, sottraendo 19, differenza 39]; 36 : 9 = 4 [dividendo 36, divisore 9, quoziente 4]; 29 : 4 = 7 resto 1 [29, 4, 7, 1]; level 3: dividendo 32, divisore 4 [8]; fattori 6 and 8 [48]; minuendo 46, sottraendo 30 [16]; two numbers with somma 11 and prodotto 30 [5 e 6]; quoziente 6, divisore 7, resto 2: dividendo [44]. |
| G3-170 | thousands big collections french | fr | 2 | Migliaia, centinaia, decine, unità (it3-mat-migliaia) | Cubo grande 1.000, piastra 100, barra 10, cubetto 1; table k h da u. Level 1: read the blocks: 2 cubi, 3 piastre, 4 barre, 1 cubetto [2.341]; 1, 2, 0, 5 [1.205]; 3, 0, 6, 0 [3.060]; words: 1.008 milleotto, 2.015 duemilaquindici, 3.100 tremilacento: match; level 2: in another order: 2 u, 3 da, 6 h, 4 k [4.632]; 9 da, 2 u, 2 k, 4 h [2.492]; 4 h, 5 k, 13 u, 6 da [5.473]; what is the 7 worth? 7.250 [7.000], 1.704 [700], 3.079 [70], 6.427 [7]; level 3: packs of 100 sheets: 5.984 fogli [59 pacchi e 84 fogli], 3.677 [36 e 77]; 1.000 more: 4.860 [5.860]; 100 more: 2.950 [3.050]; 10 less: 6.004 [5.994]. |
| G3-172 | compare and order to 10000 french | fr | 2 | Compreso tra, precedente, successivo (it3-mat-migliaia) | Level 1: 5.179 [>] 571; 126 [<] 1.628; 2.126 [<] 2.216; 4.321 [>] 4.302; 6.431 [<] 6.432; order 3.405, 3.045, 3.450, 3.054 [3.045, 3.054, 3.405, 3.450]; level 2: circle all between 3.000 and 4.000: 2.998, 3.001*, 3.750*, 4.010; between 4.200 and 4.300: 4.199, 4.205*, 4.290*, 4.320; precedente and successivo of 3.999 [3.998, 4.000], of 5.600 [5.599, 5.601]; level 3: riddles: between 8.500 and 8.600, 4 da and 6 u [8.546]; greater than 3.998 and less than 4.000 [3.999]; four equal digits between 7.000 and 8.000 [7.777]; greatest and smallest number with the cards 4, 0, 7, 2 [7.420, 2.047]. |
| G3-173 | add subtract near tens french | fr | 2 | Aggiungo 38, tolgo 29: passo dalla decina (it3-mat-migliaia) | Level 1: 256 + 38 = 256 + 40 [296] − 2 [294]; 134 + 19 = 134 + 20 − 1 [153]; 528 + 28 = 528 + 30 − 2 [556]; 415 + 29 [444]; level 2: 342 − 29 = 342 − 30 [312] + 1 [313]; 465 − 19 [446]; 271 − 39 [232]; then + 1 or − 1? «Per aggiungere 19 aggiungo 20 e poi …» [tolgo 1]; «Per togliere 19 tolgo 20 e poi …» [aggiungo 1]; level 3: 307 + [38] = 345; [333] − 29 = 304; [184] + 19 = 203; 555 + [28] = 583; Leonardo writes 480 − 39 = 480 − 40 − 1 = 439: what is wrong? [he had to add 1: 441]. |
| G3-175 | add subtract problems to 10000 french | fr | 2 | Problemi con numeri grandi e schema a barre (it3-mat-migliaia) | Level 1: bars given: «Una cooperativa ha raccolto 3.090 kg di mele e 1.340 kg di pere.» [4.430 kg]; «Una montagna è alta 1.600 m. Un’altra è 380 m più bassa.» [1.220 m]; level 2: draw the bars: «Una bicicletta costa 520 €: costa 60 € più di un monopattino. Quanto costa il monopattino?» [460 €]; «Borgo Pino ha 1.480 abitanti, Borgo Olmo ne ha 1.230. Quanti abitanti ha in più Borgo Pino?» [250]; level 3: + or −? «Sabato il museo ha avuto 3.890 visitatori, domenica 290 in più.» + [4.180]; «Stasera ci sono 4.930 spettatori: sono 700 meno della settimana scorsa. Quanti erano la settimana scorsa?» + [5.630]; invent a problem for 1.250 − 400 [850]. Places are invented. |
| G2-165 | geometry words and codes french | fr | 2 | Segmento, punto medio, angolo (it3-mat-geometria) | Level 1: AB is a segmento, M its punto medio: AB = 8 cm, AM = [4] cm; measure three segments [6 cm, 9 cm, 5 cm]; which angolo is wider? of two, one with long sides and a small opening, one with short sides and a wide opening [the second: the opening counts, not the length of the sides]; level 2: marks: a little square = angolo retto, equal strokes = lati uguali: name the figure by its marks: quadrato, rettangolo, triangolo rettangolo, triangolo con tre lati uguali (equilatero); level 3: V or F: «Un triangolo rettangolo ha un angolo retto» [V], «Il quadrato ha quattro lati uguali» [V], «Un triangolo può avere due angoli retti» [F], «Nel rettangolo i lati opposti sono uguali» [V]; correct the false one. Symbols: AB with a line above, no square brackets. |
| G3-299 | with the set square drawing parallel and perpendicular lines | de | 2 | Rette parallele e perpendicolari (it3-mat-geometria) | In Italy with riga and squadra. Level 1: how do the two lines lie? parallele, incidenti or perpendicolari: binari del treno [parallele], lettera T [perpendicolari], lettera X [incidenti], lettera L [perpendicolari], righe del quaderno [parallele]; test with the corner of a folded sheet; level 2: draw with riga and squadra: a line perpendicular to r through P; a line parallel to r at a distance of 3 cm; on squared paper: a parallel to a slanting line (3 right, 1 up); level 3: how many angoli retti in the letters L [1], T [2], F [3], E [4], H [4]? V or F: «Due rette parallele non si incontrano mai» [V], «Due rette perpendicolari formano 4 angoli retti» [V], «Due rette incidenti sono sempre perpendicolari» [F]. |
| G2-166 | ruler set square compass french | fr | 2 | Disegno con riga, squadra e compasso (it3-mat-geometria) | Level 1: finish: a square of side 4 cm (two sides drawn), a rectangle 7 cm by 4 cm, a right-angled triangle with 3 cm and 4 cm at the right angle [the third side measures 5 cm]; level 2: draw a square of 3 cm, a rectangle of 8 cm by 4 cm, a circle with raggio 3 cm (words: centro, raggio); level 3: reproduce in real size: a square of side 4 cm and a circle of raggio 2 cm whose centro is the punto medio of the upper side; then describe your own figure so that a friend can draw it. |
| G3-994 | cube nets and tipping a die | fr, de | 2 | Lo sviluppo del cubo (it3-mat-geometria) | Level 1: which drawing folds into a cubo? six squares in a cross [sì], six in one long row [no], two by three [no], a staircase of three pairs [sì]; count the squares first; level 2: the net is a cross, column of four with one square on each side of the second: which face lies opposite the coloured top one? [the third of the column]; finish a net where one square is missing (more than one place is right); level 3: opposite faces of a dado make 7: opposite 6 is [1], 5 [2], 4 [3]: complete the net; draw your own net on squared paper, cut it and fold it. |
| G3-179 | perimeter with compass and ruler french | fr | 2 | Misuro i lati e calcolo il perimetro (it3-mat-perimetro-area) | Level 1: add the sides: triangolo 3, 4, 5 cm [12], rettangolo 6, 2, 6, 2 [16], quadrato with side 5 [20], pentagono 2, 3, 2, 3, 4 [14]; level 2: measure and add: rettangolo 5 by 3 cm [16], triangolo 6, 5, 5 cm [16], quadrato 4 cm [16]: what do you notice? [same perimeter]; level 3: only marks: quadrato 7 cm [28], rettangolo 8 and 5 cm [26]; draw two different rectangles with a perimeter of 12 cm [5 by 1, 4 by 2, 3 by 3]; «Un orto rettangolare è lungo 9 m e largo 4 m. Quanti metri di rete servono?» [26 m]. (G3-490 is published: it writes the missing side as x; the teacher says that x stands for the number we look for, and uses it only for the quick ones.) |
| G3-638 | millimetres measure and draw exactly | fi, de | 2 | I millimetri: misuro con precisione (it3-mat-misure) | 1 cm = 10 mm. Level 1: 3 cm = [30] mm, 8 cm = [80] mm, 50 mm = [5] cm; measure segments of 4 cm 5 mm [45 mm], 6 cm 2 mm [62 mm], 2 cm 8 mm [28 mm]; level 2: draw 38 mm, 75 mm, 5 cm 4 mm; mm or cm? spessore di una moneta 2 [mm], lunghezza di una penna 14 [cm], lunghezza di una formica 5 [mm], altezza di una tazza 9 [cm]; level 3: 83 mm = [8] cm [3] mm, 107 mm = [10] cm [7] mm; order 6 cm, 54 mm, 5 cm 9 mm, 61 mm [54 mm, 5 cm 9 mm, 6 cm, 61 mm]; a segment of 9 cm, take away 24 mm [66 mm]. |
| G3-176 | metre to millimetre french | fr, fi | 2 | Metro, decimetro, centimetro, millimetro (it3-mat-misure) | Table m dm cm mm. Level 1: which unit? larghezza di un libro [cm], lunghezza di una formica [mm], lunghezza di un treno [m], spessore di un’unghia [mm]; 1 m = [10] dm = [100] cm = [1.000] mm; 50 dm = [5] m, 9 cm = [90] mm, 8 dm = [80] cm, 600 cm = [6] m; level 2: 43 cm = [4] dm [3] cm; 3 m 55 cm = [355] cm; 116 mm = [11] cm [6] mm; 4 cm [<] 46 mm; 6 m [<] 68 dm; 6 dm [=] 60 cm; «4 scatole larghe 33 cm stanno una accanto all’altra. Quanto è lunga la fila?» [132 cm]; level 3: order 120 mm, 26 cm, 2 dm, 9 cm [9 cm, 120 mm, 2 dm, 26 cm]; 2 m 30 cm + 3 dm = [260] cm; «Un nastro di 6 dm si taglia in 3 parti uguali. Quanto è lunga una parte?» [20 cm]; V or F: «2 dm sono 20 mm» [F, 200 mm]. |
| G3-639 | metres and kilometres how far is a kilometre | fr, fi, de | 2 | Il chilometro: 1 km = 1.000 m (it3-mat-misure) | A child walks 1 km in about 15 minutes. Level 1: 3 km = [3.000] m, 5 km 750 m = [5.750] m; less, equal or more than 1 km? 900 m [<], 1.000 m [=], 1.200 m [>]; which is about 1 km? ten times round a school yard of 100 m* / the length of the corridoio; level 2: 5.800 m = [5] km [800] m; 3.050 m = [3] km [50] m; 1.400 m = [1] km [400] m; order 2 km, 1.950 m, 2 km 80 m, 2.008 m [1.950 m, 2 km, 2.008 m, 2 km 80 m]; level 3: bicycle tour Borgo Pino – Ponte Alto 1.900 m – Valfiorita 3 km 300 m – Borgo Olmo 1.200 m: to Valfiorita [5.200 m], to Borgo Olmo [6.400 m = 6 km 400 m]; there and back [12 km 800 m]. Places are invented. |
| G3-294 | how heavy roughly benchmarks estimating weighing | fr, fi, de | 2 | Grammo, etto, chilogrammo (it3-mat-misure) | The etto (hg, 100 g) is everyday Italian: 10 hg = 1 kg. Level 1: which weight fits? graffetta 1 g* / 1 kg; litro di latte 1 kg* / 100 g; pacco di pasta 500 g* / 5 g; mela 200 g* / 2 kg; 1 kg = [1.000] g = [10] hg; 500 g + [500] g = 1 kg; level 2: weights on the balance: 1 kg + 1 kg + 500 g + 200 g [2 kg 700 g]; 1 kg + 500 g + 200 g [1 kg 700 g]; 200 g + 50 g [250 g]; 3 hg = [300] g; 700 g = [7] hg; level 3: 5 kg 400 g [=] 5.400 g; 3 kg 300 g [>] 3.250 g; 450 g [<] 4 kg 500 g; at the counter: «2 etti di prosciutto» [200 g], «mezzo chilo di pane» [500 g], «un etto e mezzo di formaggio» [150 g]: together [850 g]: less than 1 kg? [sì]. |
| G3-295 | word problems with weights shopping parcel animals | fr, de | 2 | Problemi con i pesi (it3-mat-misure) | Level 1: 3 kg = [3.000] g; 1 kg − 900 g = [100] g; 2 × 250 g = [500] g; [4] × 250 g = 1 kg; «Un pacco pesa 1.500 g, un altro 1.000 g. Qual è la differenza?» [500 g]; level 2: «Per la marmellata servono 500 g di fragole e 350 g di zucchero.» [850 g]; «Il fornaio divide 120 g di pasta in 2 panini uguali.» [60 g]; «Tre libri pesano 400 g ciascuno.» [1.200 g = 1 kg 200 g]; level 3: «Un allevatore carica 4 pecore da 70 kg e un sacco da 13 kg.» [293 kg]; «Nel cesto ci sono 4 kg di mele. Lunedì ne mangiano 900 g, martedì 200 g.» [2.900 g]; the layout DATI · OPERAZIONI · RISPOSTA. |
| G3-180 | litre decilitre centilitre french | fr, fi | 2 | Litro, decilitro, centilitro (it3-mat-misure) | Level 1: which unit? vasca da bagno 150 [l], secchio 10 [l], bicchiere 2 [dl], cucchiaio 1 [cl]; 1 l = 10 dl = 100 cl; 6 dl + [4] dl = 1 l; 3 dl + [7] dl; 50 cl + [50] cl = 1 l; level 2: 72 dl = [7] l [2] dl; 5 l 3 dl = [53] dl; 150 cl = [1] l [50] cl; recipe: latte 6 dl, acqua 9 dl: together [15 dl = 1 l 5 dl], the double of the milk [12 dl = 1 l 2 dl]; level 3: lattina 33 [cl] (one of cl, dl, l); order 35 cl, 3 dl, 1 l, 25 cl [25 cl, 3 dl, 35 cl, 1 l]; «Quanti bicchieri da 2 dl riempio con una bottiglia da 1 l?» [5]. |
| G3-850 | reading a timetable departure arrival and journey time | fi, de | 2 | Leggo l’orario dell’autobus (it3-mat-tempo-temperatura) | Stops: Piscina, Ospedale, Scuola, Biblioteca, Porto; times with a colon. Level 1: autobus 1: 15:05, 15:09, 15:13, 15:24, 15:32; autobus 2: 15:40, 15:44, 15:48, 15:59, 16:07; autobus 3: 16:15, 16:19, 16:23, 16:34, 16:42; when does autobus 2 leave the Piscina? [15:40]; autobus 3 at the Biblioteca? [16:34]; which bus stops at the Scuola at 15:13? [1]; level 2: Scuola 13:10, 13:45, 14:20; Ospedale 13:16, 13:51, 14:26; Biblioteca 13:23, 13:58, 14:33; Porto 13:34, 14:09, 14:44; how long? Scuola → Biblioteca [13 min]; Ospedale → Porto [18 min]; «Arrivi alla fermata della Scuola alle 13:30. Quando passa il prossimo autobus? [13:45] Quanto aspetti? [15 min]»; level 3: every bus takes the same time, fill the gaps: Ospedale 15:20, 15:45, 16:10; Scuola 15:31, 15:56, [16:21]; Porto 15:49, [16:14], 16:39; «Vuoi essere al Porto alle 16:15. Con quale autobus parti dall’Ospedale?» [15:45]. |
| G3-196 | temperatures below zero finnish | fi | 2 | Sotto zero: più freddo di 0 °C (it3-mat-tempo-temperatura) | The minus sign is read «meno»; «5 gradi sotto zero» = −5 °C. Level 1: read −15, −5, 10, 0, 15 °C and circle sotto zero / sopra zero (0 stands alone: né sopra né sotto, it is the example); colour 12 °C and −8 °C; level 2: which is colder? −11* / −4; −9* / 11; −14 / −17*; order 0, 2, −5, −15 [−15, −5, 0, 2]; level 3: mornings in a mountain village (invented): lunedì 2, martedì −5, mercoledì −11, giovedì −14, venerdì −6: coldest [giovedì], warmest [lunedì], how much warmer from giovedì to venerdì? [8 gradi]; −4 °C and 9 gradi warmer [5 °C]; 6 °C and 10 gradi colder [−4 °C]. |
| G3-195 | tenths as decimals finnish | fi | 2 | I decimi: 3/10 e 0,3 (it3-mat-decimali-euro) | Level 1: strip of 10 parts: 8 coloured [8/10 = 0,8], 1 [0,1], 7 [0,7], 4 [0,4]; colour 0,6 and 0,3; level 2: arrows on a line from 0 to 1: [0,2], [0,7], [0,9]; < > =: 0,9 [>] 0,7; 0,8 [=] 8/10; 7/10 [>] 0,6; half of the strip = [5]/10 = [0,5]; «La tavoletta ha 10 quadretti. Aisha ne mangia 3, suo fratello 3. Quale parte hanno mangiato?» [6/10 = 0,6]; level 3: over 1: arrows 0,4, 0,7, 1,1, 1,6 with tenths [4, 7, 11, 16]; order 0,8, 1,8, 0,4, 1 [0,4, 0,8, 1, 1,8]; 0,1 more than 0,9 [1]; 0,3 more than 1 [1,3]; «Tommaso dice: 1,3 è minore di 0,6, perché 3 è minore di 6.» [wrong: first compare the units]. |
| G3-640 | write with a decimal comma euros and metres | fi, de | 2 | La virgola nei prezzi e nelle lunghezze (it3-mat-decimali-euro) | Level 1: purse to price: 5 € + 1 € + 20 + 10 [6,30 €]; 5 + 2 + 20 + 10 + 5 [7,35 €]; 2 + 50 + 5 [2,55 €]; read: banane 1,65 €, pomodorini 2,95 €, latte 1,15 €, sapone 2,05 € [euro and centesimi]; level 2: 5 € e 50 centesimi = [5,50] €; 2 € e 5 = [2,05] €; 95 centesimi = [0,95] €; 1 m 5 cm = [1,05] m; 415 cm = [4,15] m; 2,58 m = [2] m [58] cm; which fits? prezzo di una matita 0,90 €* / 90 € / 9,00 €; altezza di un bambino 1,32 m* / 13,20 m; level 3: order 3,45, 4,50, 2,05, 3,65 [2,05, 3,45, 3,65, 4,50]; 2,05 m [<] 2 m 50 cm; 0,50 € [>] 35 centesimi; Mattia writes 6 € e 5 centesimi = 6,5 €: [6,05 €]; «Una corda è lunga 4,20 m. Ne tagliano 30 cm.» [3,90 m]. |
| G3-181 | add and subtract prices french | fr, fi | 2 | Prezzi in colonna: virgola sotto virgola (it3-mat-decimali-euro) | All prices end in 0 or 5. Level 1: 4,55 + 3,10 [7,65]; 2,30 + 3,55 [5,85]; with riporto 1,55 + 3,65 [5,20]; 1,75 + 2,70 [4,45]; «Il formaggio costa 5,95 €, lo yogurt 2,70 €.» [8,65 €]; level 2: 8,65 − 1,35 [7,30]; 9,65 − 2,85 [6,80]; 4,55 − 2,60 [1,95]; scontrino: mele 2,85, miele 6,20, banane 1,65 [10,70 €]; level 3: 15,90 + 1,75 [17,65]; 5,15 − 3,50 [1,65]; what is wrong in 16,30 + 3,25 = 48,80? [not comma under comma: 19,55]; «Ioana compra fiocchi d’avena a 1,90 € e formaggio a 5,95 €. Paga con 10 €.» [7,85; resto 2,15 €]. |
| G3-641 | estimate when shopping is there enough money | fi, de | 2 | Bastano i soldi? Arrotondo agli euro (it3-mat-decimali-euro) | Level 1: to the nearest euro: 2,20 [2], 1,35 [1], 3,75 [4], 6,20 [6], 3,10 [3], 2,85 [3]; is it enough? mele 2,85 + sapone 2,05: about [5 €], I have 10 € [sì]; pomodorini 2,95 + burro 3,95: about [7 €], I have 5 € [no]; level 2: three things: 2,70 + 2,95 + 1,65: about [3 + 3 + 2 = 8 €], I have 10 € [sì]; 4,80 + 3,75 + 1,65: about [5 + 4 + 2 = 11 €], I have 9 € [no]; level 3: when the estimate is close, calculate: 1,35 + 5,95 + 2,45: about [9 €], exactly [9,75 €], 10 € [sì]; 3,10 + 5,95 + 1,15: about [10 €], exactly [10,20 €], 10 € [no]; when is an estimate enough? one sentence. |
| G3-280 | quantity and price continuing and using price tables | de | 2 | Costo di uno, costo di tanti (it3-mat-decimali-euro) | Italian class word: costo unitario and costo totale. Level 1: table quaderni a 3 €: 1 [3], 2 [6], 3 [9], 4 [12], 5 [15]; table biglietti a 4 €: 2 [8], 5 [20], 10 [40]; level 2: from many to one: 4 biglietti cost 20 €: one [5 €], 3 [15 €], 7 [35 €]; 6 piantine 18 €: one [3 €], 2 [6 €]; level 3: «3 penne costano 6 €. Quanto costano 5 penne?» [10 €]; where does a succo cost less? 5 succhi 10 € [2 € l’uno] or 3 succhi 9 € [3 € l’uno]: [the first]; «Compro 2 quaderni a 3 € e 4 penne a 2 €.» [14 €]. |
| G3-908 | savings plans and money decisions | en | 2 | Spesa, guadagno, risparmio: il mio piano (it3-mat-decimali-euro) | Words: entrata, spesa, ricavo, guadagno, risparmio. No child of the page is rich or poor. Level 1: match word and sentence: «Metto da parte 2 € ogni settimana» [risparmio], «Compro un gelato a 2 €» [spesa], «Al mercatino della scuola incassiamo 30 €» [ricavo]; «Mattia riceve 5 € alla settimana e ne mette da parte 3. Dopo 4 settimane?» [12 €]; «Il pallone costa 18 €. Dopo quante settimane può comprarlo?» [6]; level 2: a plan: entrate 5 € (paghetta) and 12 € (vendo giochi usati) [17 €]; spese 2 € (gelato) and 6 € (regalo) [8 €]; resta [9 €]; can I still buy a book of 11 €? [no, mancano 2 €]; level 3: mercatino of the class: materials 15 € [spesa], 30 segnalibri sold at 1 € [ricavo 30 €], guadagno 30 − 15 = [15 €]; how do people pay? contanti, carta, bonifico: match with banconote e monete, una tessera al negozio, dal conto in banca; where do savings go? salvadanaio, libretto o conto with the parents; write your own plan for 20 €. |
| G3-183 | two way table french | fr, fi | 2 | La tabella a doppia entrata (it3-mat-dati-probabilita) | Level 1: sport in the classes: calcio 8, 6, 9 (3A, 3B, 3C) [23]; nuoto 5, 9, 4 [18]; danza 7, 4, 8 [19]; columns 3A [20], 3B [19], 3C [21], all [60]; which sport most in 3B? [nuoto]; level 2: missing numbers: merenda: mela 6, [5], in tutto 11; banana [4], 7, in tutto 11; in tutto 10, 12, 22; level 3: make the table from sentences: «In 3A ci sono 22 bambini: 12 vengono a piedi, gli altri in auto. In 3B 9 bambini vengono a piedi e 14 in auto.» [3A 12, 10, 22; 3B 9, 14, 23; in tutto 21, 24, 45]. |
| G3-632 | my own survey from question to graph | fi, sv | 2 | La mia indagine: dalla domanda al grafico (it3-mat-dati-probabilita) | Level 1: which question fits the data? biciclette 14, auto 18, autobus 10, moto 8: «Con quale mezzo passano davanti alla scuola?»* / «Dove va l’autobus?» / «Quanto va veloce l’auto?»; one step is 2: draw the two missing columns (14 and 8); most? [auto]; difference between greatest and smallest [10]; level 2: «Quale sport fai?» nuoto 30, calcio 40, danza 20, basket 15; the axis has 10 steps: one step = 1 / 2 / 5*; draw; how many answers? [105]; level 3: your own question, forecast, tallies, column chart, one sentence «La mia previsione era …». No question on home, money, body or religion. |
| G3-288 | drawing from the bag guess draw compare | de | 2 | Prevedo, estraggo, confronto (it3-mat-dati-probabilita) | Level 1: sacchetto with 3 red and 1 blue: which colour will come more often in 12 draws? [rosso, più probabile, non certo]; read a tally: rosso 8, blu 4: 12 draws? [sì]; was the forecast right? [sì]; level 2: do it: 20 draws with putting back, tally, compare with a friend; sacchetto A 2 red 2 blue, B 3 red 1 blue: from which is red more probable? [B]; level 3: different numbers: A 2 red of 4, B 3 red of 8: [A: in A metà sono rosse, in B meno della metà]; colour a bag of 6 so that blue is impossibile, one so that it is certo, one so that red and blue are equally probabili [3 e 3]; «Omar ha estratto rosso tre volte. La prossima volta esce blu di sicuro?» [no]. |
| G3-646 | find all possibilities table and tree diagram | fr, fi, de | 2 | Quante combinazioni? Tabella e diagramma ad albero (it3-mat-dati-probabilita) | Level 1: 2 pantaloni (grigi, verdi) and 3 magliette (arancione, rossa, gialla): complete the table [6]; level 2: tree: 3 pantaloni and 3 magliette [3 × 3 = 9]; gelato: cono or coppetta, 4 gusti, one each [2 × 4 = 8]; level 3: three choices 2 cappelli, 3 magliette, 2 pantaloni [2 × 3 × 2 = 12]; all two-digit numbers with the cards 1, 2, 3, each once [12, 13, 21, 23, 31, 32: 6]; why not 9? [a card cannot be used twice]. |
| G3-998 | layout plans and route plans where is what | de | 2 | Da dove guardi? La stessa piazza vista da altri (it3-mat-coordinate-coding) | Plan of a square seen from above: fontana in the middle, scuola in the north (top), municipio in the south, biblioteca in the east (right), parco in the west (left). Four children stand at the edge and look at the fontana: Sofia in front of the municipio (bottom), Amir in front of the scuola (top), Chen in front of the parco (left), Emma in front of the biblioteca (right). Level 1: what stands behind the fontana for Sofia? [scuola]; for Amir? [municipio]; for Chen? [biblioteca]; what is on Sofia’s right? [biblioteca]; level 2: what is on Amir’s right? [parco: he looks down]; on Chen’s left? [scuola]; who has the biblioteca on the left? [Amir]; level 3: V or F: «Quello che è a destra per Sofia è a sinistra per Amir» [V]; «Per Emma la scuola è a destra» [V]; write the way of Sofia to the parco: go forward to the fontana, turn [a sinistra], go on; turn the sheet to check. |
| G3-210 | we program commands for the robot | fr, fi, de | 2 | Programmo il robot e correggo gli errori (it3-mat-coordinate-coding) | Grid with column and row counted from 0, row 0 on top; commands avanti n, gira a destra, gira a sinistra. Level 1: grid 7 by 5: from column 5, row 1, nose to the left: avanti 3, gira a sinistra, avanti 1, gira a destra, avanti 2 [column 0, row 2]; from column 1, row 1, nose to the right: avanti 4, gira a destra, avanti 1, gira a destra, avanti 2 [column 3, row 2]; level 2: grid 8 by 6, from column 1, row 2, nose right, to the palla at column 6, row 5, grey squares (1,5), (6,4), (2,1), (6,0), (2,3), (5,2): [avanti 3, gira a destra, avanti 3, gira a sinistra, avanti 2]; every program that arrives is right; level 3: grid 7 by 5, from column 3, row 4, nose left, first the aquilone (0,3), then the mela (3,2): [avanti 3, gira a destra, avanti 1, gira a destra, avanti 3, gira a sinistra, avanti 1]; find the wrong command in a program and mend it. |
| G3-197 | block program with repeat finnish | fi | 2 | Ripeti 4 volte: il ciclo (it3-mat-coordinate-coding) | Word: ripeti … volte. Level 1: grid 6 by 5, run: from column 5, row 1, nose left: avanti 3, gira a sinistra, avanti 3 [column 2, row 4]; from column 2, row 4, nose right: avanti 2, gira a sinistra, avanti 3 [column 4, row 1]; level 2: «ripeti 4 volte: avanti 4, gira a destra»: which line does the robot draw? an L of two sides / a rectangle 5 by 3 / a square of side 4*; which block is too much in «ripeti 4 volte: avanti 2, gira a destra, avanti 0»? [avanti 0]; level 3: write with ripeti the rectangle 4 by 2: ripeti [2] volte: avanti 4, gira a destra, avanti 2, gira a destra; blocks without ripeti [8], with it [5], saved [3]; what must change so that a square of side 3 comes? [ripeti 4 volte: avanti 3, gira a destra]. |
| G3-006 | choose a strategy | fi, sv | 2 | Disegno, provo, faccio una tabella, parto dalla fine (it3-rag-strategie) | Four strategies with a letter: D disegno, P provo e correggo, T tabella, F parto dalla fine. Level 1, the strategy is given: D: «Lungo il viale ci sono 7 alberi in fila. Tra un albero e l’altro ci sono 2 m. Quanti metri ci sono dal primo all’ultimo?» [6 × 2 = 12 m]; T: «Nello stagno ci sono 2 ninfee. Ogni settimana raddoppiano. Dopo quante settimane sono 16?» 2, 4, 8, 16 [3]; F: «Ginevra compra un pallone da 8 € e un libro da 6 €. Le restano 5 €. Quanti soldi aveva?» [19 €]; level 2, choose: «5 alberi in fila, 3 m tra uno e l’altro» [12 m]; «Nel borsellino ci sono 6 pezzi, monete da 2 € e banconote da 5 €: in tutto 24 €. Quante banconote?» [4]; «Penso un numero, aggiungo 7 e raddoppio: ottengo 30.» [8]; level 3: with two strategies: «La somma di due numeri vicini è 45.» [22 e 23]; where is Omar wrong? «7 pali in fila, 3 m tra uno e l’altro: 7 × 3 = 21 m» [6 × 3 = 18 m]. Every strategy that works is right. |
| G3-007 | always sometimes never | fi, sv | 2 | Sempre, a volte o mai? (it3-rag-strategie) | Level 1: try with examples: «Un numero di due cifre è maggiore di 100» [mai]; «Se moltiplico un numero intero per 10, il risultato finisce con 0» [sempre]; «Un quadrilatero ha quattro angoli retti» [a volte]; «Se tolgo 1, il risultato è maggiore di prima» [mai]; «I numeri della tabellina del 4 sono pari» [sempre]; level 2: one example that fits and one that does not, a dash where there is none: «Se aggiungo 1 a un numero dispari, ottengo un numero pari» [sempre: 5 + 1 = 6, –]; «Un numero della tabellina del 5 finisce con 0» [a volte: 20, 15]; «Un numero intero per 0 fa 1» [mai: –, 7 × 0 = 0]; level 3: which number proves that it is false? «I numeri dispari finiscono con 1 o con 3»: 21, 91, 47*, 33; «I numeri della tabellina del 4 sono maggiori di 10»: 8*, 32, 12, 20; change it so that it is always true: «Un mese ha 31 giorni» [for example: gennaio ha 31 giorni]; write one of each kind for a friend. |
| G3-290 | inventing word problems for a calculation and a table | fi, de, sv | 2 | Invento un problema per 24 : 4 (it3-rag-strategie) | Level 1: which story fits, then calculate: 45 : 5: «45 palloni divisi in parti uguali tra 5 squadre»* / «45 palloni e ne comprano altri 5» / «45 palloni, 5 sono in prestito» [9]; 6 × 5: «6 cestini con 5 mele ciascuno»* / «6 mele e ne regalo 5» [30]; level 2: write with the given words and answer with a sentence: 30 : 6 (parti uguali, ciascuno, matite) [5]; 7 × 4 (ogni, in tutto, fiori) [28]; 24 : 4 (squadre, bambini) [6]; level 3: two different stories for 18 : 6 [3]: how many each, how many groups; this story does not fit 6 × 24: «In magazzino ci sono 24 palloni e ne arrivano altri 6»: change it [144]; a story in two steps for 6 × 8 + 17 [65]. |
| G3-008 | four representations | fi, sv | 2 | La stessa moltiplicazione in quattro modi (it3-rag-strategie) | Four boxes: oggetti, disegno, parole, operazione. Level 1: fill the gaps for 4 × 3: [4] gruppi da [3]; bars together [12]; «Ci sono [4] squadre con [3] bambini ciascuna»; 3 + 3 + 3 + 3 = [12], 4 × 3 = [12]; the same for 3 × 5 [15] with «Mattia legge per [3] sere, ogni sera [5] pagine»; level 2: the drawing of 3 × 8 is given: do the other three [24]; does the drawing 5 bars of 3 fit 5 × 3? [sì] and why; level 3: «Blessing compra 6 sacchetti da 8 mele. A casa ci sono già 5 mele.» drawing and operation [6 × 8 + 5 = 53]; which drawing fits 3 × 5: 4 bars of 5 / 3 bars of 5* / 3 bars of 6; why is 3 × 5 as much as 5 × 3? [turn the points]. |

Workshop pages: G2-398 (Quale cifra decide? Confronto i numeri; package 2) · G2-399 (Quale cifra decide? Confronto i numeri; package 2) · G3-475 (Quanto tempo è passato?; package 2) · G3-471 (Il grande sudoku di figure; package 2) · G3-472 (Quadrati magici e gabbie di numeri; package 2).

## Not sure

- G3-490 (published) writes the missing side as x. It is kept beside G3-179 for the children who finish early; a class that has not met a letter can leave it out.
- The type of the 1 and 2 cent coins: what was read says that minting stopped in 2018 and that cash totals may be rounded; whether a new law changed this by December 2026 was not confirmed. No page depends on it.
- The game of the oca in K (K-160) follows the traditional board only in its idea (move, wait, go back); its track is short. The rules of the board with 63 squares stand in SOURCES.md for the teacher text.
- Names, places, bus times, temperatures and surveys in the lines (Borgo Pino, Borgo Olmo, Ponte Alto, Valfiorita …) are invented and never presented as real.
- Everyday sizes used in the lines (1 l of milk weighs about 1 kg, a child walks 1 km in about 15 minutes, opposite faces of a dado make 7) are general knowledge, not looked up.
- Published Italian pages with ✓ and ✗ to circle: K-445, G2-247, G2-345 (used here) and G1-443 (not used). In Italy a cross is also the mark of a choice; sì / no or V / F would be clearer. For the defect queue.
- Published pages in class 1 count with «una stanghetta»; the plan uses the same word everywhere.
- The abaco is drawn by two writers (it-math-2 in package 1, it-math-5 in package 2). To make both alike without asking: rods are upright lines on a wooden bar, the letter under the rod, palline all in one neutral colour, largest place on the left, room for nine palline.
- Lengths of the units are honest for 4 to 7 hours of maths a week; the school decides the hours, so the weeks are a proposal.

## draft-defs (report only, --repeat)

| List | Lessons | Refused: no Italian page yet (sibling, workshop) | Refused: no teaching point yet (NEEDS) |
|---|---|---|---|
| it-math-k.json | 71 | 24 | 0 |
| it-math-1.json | 102 | 29 | 2 |
| it-math-2.json | 92 | 24 | 3 |
| it-math-3.json | 97 | 44 | 1 |
| it-thinking.json | 25 | 11 | 0 |

No other refusal: every type belongs to its point and stands once in the Italian maths year, every slug and title is unique, titles are at most 60 characters, descriptions 120 to 160 with {L} and {W} filled. Two lessons stand on one published sheet (K-372, K-068) and carry their activity in the source line; G2-477, G1-158, G3-348 and G3-349 get their second sheet when the page beside them is printed. it-math-p.json is checked by p.js (points, pages, lines, strands), as the Danish one was.
