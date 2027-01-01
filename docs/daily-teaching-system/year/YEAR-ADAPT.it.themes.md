# YEAR-ADAPT.it.themes: l’anno dei temi nella scuola dell’infanzia, 3–5 anni (band P, subject theme)

Batch `it-adapt-p`, 2026-12-28. Plan only: nothing rendered, nothing published. List: `frontend/content/units/lists/it-infanzia-temi.json`; the five maths weeks stand in `it-math-p.json` and are placed here by `plans.P`. Framework: Indicazioni nazionali 2025 (INF25), Linee guida for educazione civica (CIVI). Source and programs: `stage-p/it/adapt-p/` (`src-1.txt` September to November, `src-2.txt` December to February, `src-3.txt` March and April, `src-4.txt` May and June → `node gen.js --write` → `node build.js`). Facts: `SOURCES.md` there; rules for every page: `stage-p/briefs/IT-COMMON.md`. Page prefix `yuf` (second half `yuk`).

## How to read a source line

`strand|point|page|title|goals|goal of the adult|activity|note`. Strands: l = I discorsi e le parole, m = La conoscenza del mondo: numero e spazio, s = La conoscenza del mondo and Il sé e l’altro, o = Il corpo e il movimento, la mano. Goals: `4.C1` = INF25.4.C1, `k5` = CIVI.5.

- **Y770** = a new Italian page of type K-770, built by THIS plan: three levels, five copies each; the unit uses copy 6 (easy, 3 anni) and copy 1 (core, 4 anni). `/2` = copies 7 and 2.
- **W922/7** = one easy copy of a type that a page writer of another Italian package builds. The writer of this package does nothing for it.
- **E, C** = a published page; **B** = a published libretto (K-629 with K-631); **X1, X2, X3** = the three NEEDS below; **N1, N2** = an easy copy of a NEEDS page of the world package.
- In a note: L1 = easy (3 anni), L2 = core (4 anni), L3 = hard (più grandi); right answers in [ ]. What changes from copy to copy stands in the note or in the column »Five versions« of the sibling list (`versions.js`): version 1 = copies 1, 6, 11; version 2 = copies 2, 7, 12, and so on. Where a note already names a set for one level, that set is version 1.
- A page of this year: pictures large, at most four things on level 1, one instruction in one short sentence for the adult to read, no line to write on, no time, no points. The answer page carries what stands in [ ] and one sentence for the adult.

## Counts

| | |
|---|---|
| Theme weeks | 41 (36 own + 5 maths weeks of it-math-p) |
| Lessons (activities) | 234 (203 own + 31); bar 164 |
| on an Italian page that is online today | 54, of them 16 on a libretto |
| on a new page of this plan (sibling type) | 77 on 76 types |
| on an easy copy built by another Italian package | 69 |
| NEEDS (new page types of this plan) | 3 |
| Goals owed for band P | 39, all taught |
| Strands of the own weeks | parole 51, numero e spazio 37, mondo, sé e altri 77, corpo e mano 38 |

With the published pages and the copies of the other packages the year has 154 lessons (the 31 of the maths weeks counted in); with the pages of this plan it has 234.

## How the year is made

- **The adult is the one with a goal.** Every lesson’s `goal` says what we do (»Leggiamo…«, »Mostriamo…«). `settimana.osservo` says what the adult notices; nothing is ticked, scored or compared.
- **Play first, few sheets.** `activity` comes first and needs no paper; the sheet is an offer afterwards, never two on one day. At 3 years the child points, lays, colours; it does not write.
- **The frame of the week** (`settimana`): cerchio, filastrocca, fuori, gioco, mani, libro, osservo, cura. The page of the week shows it before the lessons. `cura` names allergies, small parts, water, sun, traffic.
- **Copies.** `[[6,"3 anni"],[1,"4 anni"]]`; the second theme of a type takes 7 and 2, the third 8 and 3; `[[7]]` = one easy copy for the whole group. No copy and no page stands twice in the year, the maths weeks included (checked by `gen.js`).
- **Every family finds itself.** Who belongs to it is drawn by the child; a feast is told by who keeps it; no child explains a country, a language or a faith; the child chooses who gets the present.
- **Rhymes** are newly written for each week, except: »Piove, piove, la gatta non si muove«, »Giro giro tondo«, the rhyme of the Befana and two lines of »Ambarabà ciccì coccò« (traditional; sources in SOURCES.md). No author’s poem is printed or named as text (Rodari, Piumini and others are protected).
- **Moving weeks:** Carnevale, Pasqua, the end of school. Pages carry no year and no date.

## Weeks in order

| # | Month | Theme | Unit | Lessons | Source |
|---|---|---|---|---|---|
| 1 | settembre | Benvenuti, piccoli e grandi | `itp-benvenuti` | 6 | src-1.txt:3 |
| 2 | settembre | Questo sono io | `itp-questo-sono-io` | 6 | src-1.txt:18 |
| 3 | settembre | Amici: giochiamo insieme | `itp-amici` | 6 | src-1.txt:33 |
| 4 | ottobre | La frutta e la vendemmia | `itp-frutta` | 6 | src-1.txt:48 |
| 5 | ottobre | Quanti siamo oggi? | `itp-mat-quanti-siamo` | 6 | it-math-p.json, placed in src-1.txt:63 |
| 6 | ottobre | Foglie, castagne e funghi | `itp-bosco` | 5 | src-1.txt:64 |
| 7 | ottobre | Gli animali del bosco | `itp-animali-del-bosco` | 6 | src-1.txt:78 |
| 8 | novembre | Pioggia, vento e un mantello a metà | `itp-pioggia-e-vento` | 6 | src-1.txt:93 |
| 9 | novembre | Il mio corpo sente tutto | `itp-il-mio-corpo` | 7 | src-1.txt:108 |
| 10 | novembre | Forme e costruzioni | `itp-mat-forme` | 6 | it-math-p.json, placed in src-1.txt:124 |
| 11 | novembre | Ogni bambino ha dei diritti | `itp-diritti` | 5 | src-1.txt:125 |
| 12 | novembre | Casa, dolce casa | `itp-la-mia-casa` | 6 | src-1.txt:139 |
| 13 | dicembre | Luce e buio | `itp-luce-e-buio` | 6 | src-2.txt:2 |
| 14 | dicembre | Aspettando il Natale | `itp-aspettando-natale` | 5 | src-2.txt:17 |
| 15 | dicembre | Le nostre feste | `itp-feste` | 5 | src-2.txt:31 |
| 16 | gennaio | La Befana e il ritorno | `itp-befana` | 6 | src-2.txt:45 |
| 17 | gennaio | Che freddo! Il ghiaccio | `itp-inverno` | 5 | src-2.txt:60 |
| 18 | gennaio | Mi vesto da solo | `itp-faccio-da-solo` | 6 | src-2.txt:74 |
| 19 | gennaio | Gli uccellini d’inverno | `itp-uccellini` | 5 | src-2.txt:89 |
| 20 | febbraio | Ritmi: ancora e ancora | `itp-mat-ritmi` | 6 | it-math-p.json, placed in src-2.txt:103 |
| 21 | febbraio | È Carnevale! | `itp-carnevale` | 6 | src-2.txt:104 |
| 22 | febbraio | I colori si mescolano | `itp-colori` | 5 | src-2.txt:119 |
| 23 | febbraio | Come mi sento? | `itp-emozioni` | 6 | src-2.txt:133 |
| 24 | marzo | La musica nelle mani | `itp-musica` | 6 | src-3.txt:2 |
| 25 | marzo | L’ospedale dei pupazzi | `itp-salute` | 7 | src-3.txt:17 |
| 26 | marzo | Chi lavora per noi? | `itp-mestieri` | 6 | src-3.txt:33 |
| 27 | marzo | Uova, pulcini, Pasqua | `itp-pasqua` | 5 | src-3.txt:48 |
| 28 | marzo | Grande e piccolo, pesante e leggero | `itp-mat-pesante-leggero` | 7 | it-math-p.json, placed in src-3.txt:62 |
| 29 | aprile | È primavera | `itp-primavera` | 6 | src-3.txt:63 |
| 30 | aprile | Semi e orto | `itp-orto` | 5 | src-3.txt:78 |
| 31 | aprile | Cura della Terra | `itp-terra` | 5 | src-3.txt:92 |
| 32 | aprile | C’era una volta | `itp-fiabe` | 6 | src-3.txt:106 |
| 33 | maggio | In fattoria | `itp-fattoria` | 5 | src-4.txt:2 |
| 34 | maggio | Piccoli animali sotto le foglie | `itp-piccoli-animali` | 5 | src-4.txt:16 |
| 35 | maggio | La bottega e i giochi | `itp-mat-bottega` | 6 | it-math-p.json, placed in src-4.txt:30 |
| 36 | maggio | Le strade del mio paese | `itp-paese` | 8 | src-4.txt:31 |
| 37 | giugno | Tante lingue, tanti sapori | `itp-lingue-e-cibi` | 5 | src-4.txt:48 |
| 38 | giugno | Giochi d’acqua | `itp-acqua` | 5 | src-4.txt:62 |
| 39 | giugno | Il cielo e le grandi domande | `itp-cielo` | 5 | src-4.txt:76 |
| 40 | giugno | Il mare | `itp-mare` | 5 | src-4.txt:90 |
| 41 | giugno | Ciao! Buone vacanze | `itp-ciao` | 5 | src-4.txt:104 |

### 1. Benvenuti, piccoli e grandi (`itp-benvenuti`, settembre)

I primi giorni un bambino di tre anni impara tre cose: chi c’è, dove sono le cose, che cosa succede dopo. Andiamo piano, sempre nello stesso ordine, e lasciamo il tempo di salutare chi va via.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:12 | Ciao, mi chiamo Emma. E tu? | K:greet-ask-and-tell | K-922 copy 7 (other package) | 4.C1 |
| src-1.txt:13 | Il mio attaccapanni | P:my-coat-hook | K-149 copy 6 = 3 anni, 1 = 4 anni (new) | 4.O6 |
| src-1.txt:14 | L’armadio dei giochi: che cosa è fuori posto? | K:what-is-in-the-wrong-place | K-140 copy 6 = 3 anni, 1 = 4 anni (new) | 5.O3 |
| src-1.txt:15 | Ogni gioco torna a casa | K:put-materials-back | K-871 copy 7 (other package) | CIVI.6 |
| src-1.txt:16 | Dove mangio? Dove mi lavo le mani? | K:places-on-the-school-map | K-981 copy 7 (other package) | 5.C3 |
| src-1.txt:17 | Di corsa verso l’altalena | K:mazes | percorsi-e-labirinti-facile-k406-4 | 5.C3 |

### 2. Questo sono io (`itp-questo-sono-io`, settembre)

A tre anni «io» è una parola nuova e grandissima. Le diamo spazio: uno specchio, un nome, una cosa che mi piace. Nessuno viene paragonato a un altro.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:27 | Mi presento: che cosa mi piace | K:all-about-me-personal | mi-presento-k323 | 4.O3 |
| src-1.txt:28 | La mia giornata a scuola | K:my-day | K-886 copy 7 (other package) | 5.C2 |
| src-1.txt:29 | La mia faccia allo specchio | K:human-body | mi-presento-facile-k344 | 2.C4 |
| src-1.txt:30 | So fare! | K:i-can | K-705 copy 7 (other package) | 1.C1 |
| src-1.txt:31 | Il cerchio che diventa… | K:turn-a-shape-into-a-picture | K-770 copy 6 = 3 anni, 1 = 4 anni (new) | 3.C2 4.C6 |
| src-1.txt:32 | Il percorso di chi sono io: salto, striscio, rotolo | P:movement-course | K-152 copy 7 = 3 anni, 2 = 4 anni (other package) | 2.C2 |

### 3. Amici: giochiamo insieme (`itp-amici`, settembre)

Giocare vicini è già giocare insieme. Mostriamo parole brevi per entrare in un gioco, per dire di no e per fare la pace.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:42 | A ricreazione: vuoi una mela? | K:read-picture-book | libretti-k629-aricreazione, libretti-k631-aricreazione | 4.C2+ |
| src-1.txt:43 | Uno a te, uno a me | K:fair-shares | K-130 copy 6 = 3 anni, 1 = 4 anni (new) | 5.C4 |
| src-1.txt:44 | Io e te: che cosa ci piace? | K:me-and-a-friend | K-750 copy 7 (other package) | 1.C1 |
| src-1.txt:45 | Giochi con me? | K:making-a-new-friend | K-807 copy 7 (other package) | 4.C1~ |
| src-1.txt:46 | Pace fatta: un triciclo per due | K:solve-a-toy-problem | K-873 copy 7 (other package) | 1.O4 1.C4 |
| src-1.txt:47 | Un quadro grande di tutti | K:art-materials-and-tools | K-082 copy 6 = 3 anni, 1 = 4 anni (new) | 3.C2 |

### 4. La frutta e la vendemmia (`itp-frutta`, ottobre)

In autunno l’uva è dappertutto: al mercato, sul balcone, nelle vigne. La guardiamo, la tocchiamo, la pigiamo con le mani: dal grappolo esce il succo.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:57 | Indovina il frutto | K:describe-and-say-more | K-928 copy 7 (other package) | 4.C1 |
| src-1.txt:58 | Le carte della frutta | K:word-picture-match | carte-illustrate-facile-frutta-k324-50 | 4.O2+ |
| src-1.txt:59 | Il tavolo del raccolto | P:harvest-table-count | K-984 copy 6 = 3 anni, 1 = 4 anni (new) | 5.C4 5.O5 |
| src-1.txt:60 | Dal grappolo al succo | K:from-the-farm-not-the-factory | NEEDS it-theme-1 | 5.C1 |
| src-1.txt:61 | Frutta o verdura? | K:fruit-vegetable | classifichiamo-le-scienze-facile-k202-2 | 5.O5 |
| src-1.txt:62 | Fino al frutto, senza fretta | K:pre-writing-strokes | pregrafismo-facile-frutta-k236-50 | 2.O3 4.C6 |

### 5. Quanti siamo oggi? (`itp-mat-quanti-siamo`)

Placed, not planned here: YEAR-ADAPT.it.math.md. 6 activities.

### 6. Foglie, castagne e funghi (`itp-bosco`, ottobre)

Un parco con tre alberi basta: sotto c’è già tutto il bosco. Raccogliamo, portiamo dentro, mettiamo in fila. E impariamo una regola seria: il fungo si guarda e si chiama un grande.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:73 | Che cosa punge? | K:read-picture-book | libretti-k629-checosapunge, libretti-k631-checosapunge | 4.C2+ |
| src-1.txt:74 | Castagna, foglia, castagna | P:nature-pattern-mat | K-154 copy 8 (other package) | 5.C4 |
| src-1.txt:75 | È una foglia o no? | K:autumn-finds-sort | K-745 copy 7 (other package) | 5.O5 5.O1 |
| src-1.txt:76 | Un fungo! Lo guardo e chiamo un grande | P:mushroom-show-an-adult | K-145 copy 6 = 3 anni, 1 = 4 anni (new) | 2.C5 |
| src-1.txt:77 | La tombola del bosco | P:forest-bingo | K-998 copy 6 = 3 anni, 1 = 4 anni (new) | 5.O1 5.O5 |

### 7. Gli animali del bosco (`itp-animali-del-bosco`, ottobre)

Il riccio cerca un mucchio di foglie, lo scoiattolo nasconde le ghiande, la rondine è già partita. I bambini lo capiscono con il corpo: ci si accuccia, si corre, si vola.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:87 | La volpe si accuccia: che cosa vorrà dire? | K:new-word-in-a-story | K-926 copy 7 (other package) | 4.O4 |
| src-1.txt:88 | Come si muove? Lo faccio io | K:act-out-verbs | K-935 copy 8 (other package) | 4.O2 2.C2 |
| src-1.txt:89 | Quale coda è più lunga? | K:compare-with-a-strip | K-164 copy 6 = 3 anni, 1 = 4 anni (new) | 5.C4 |
| src-1.txt:90 | Chi dorme e chi parte? | K:animals-prepare-for-winter | K-963 copy 7 (other package) | 5.C1 |
| src-1.txt:91 | Dove abita? | K:animal-groups-homes | ambienti-degli-animali-k383 | 5.O5 |
| src-1.txt:92 | Lo scoiattolo cerca la pigna | K:mazes | percorsi-e-labirinti-facile-k405-4 | 5.C3 |

### 8. Pioggia, vento e un mantello a metà (`itp-pioggia-e-vento`, novembre)

A novembre piove: è il momento giusto per uscire. Con gli stivali si ascolta la pioggia, con una girandola si vede il vento. L’11 novembre chi festeggia San Martino racconta la storia di un mantello diviso in due.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:102 | Il temporale: un lampo, e poi? | K:read-picture-book | libretti-k629-iltemporale, libretti-k631-iltemporale | 4.C2+ |
| src-1.txt:103 | Il mantello di Martino | P:saint-martin-story | K-985 copy 6 = 3 anni, 1 = 4 anni (new) | 4.C2 |
| src-1.txt:104 | Stivali a due a due | P:boot-pairs | K-989 copy 6 = 3 anni, 1 = 4 anni (new) | 5.C4 |
| src-1.txt:105 | C’è vento? Lo dice la girandola | K:wind-watch | K-688 copy 6 = 3 anni, 1 = 4 anni (new) | 5.O1 |
| src-1.txt:106 | Pronti per la pioggia | K:weather-ready | K-690 copy 7 (other package) | 2.C5 |
| src-1.txt:107 | Suoniamo un temporale con le mani | K:sound-story | K-084 copy 7 (other package) | 3.O2 |

### 9. Il mio corpo sente tutto (`itp-il-mio-corpo`, novembre)

Prima si sente, poi si dice. Un tappeto da calpestare a piedi nudi, un rumore dietro un telo, un odore in un barattolo: le parole del corpo arrivano da sole.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:117 | Che rumore è? | K:listening-to-noises | K-903 copy 7 (other package) | 3.O1 |
| src-1.txt:118 | Quante mani? Quanti nasi? | K:human-body | il-corpo-umano-k360 | 5.O5+ 2.C4 |
| src-1.txt:119 | Con che cosa lo sento? | K:five-senses | i-cinque-sensi-facile-k355-7 | 5.O1 3.O1 |
| src-1.txt:120 | Liscio o ruvido? Il tappeto dei piedi | K:slippery-or-rough | K-099 copy 6 = 3 anni, 1 = 4 anni (new) | 3.O1 5.C4 |
| src-1.txt:121 | Sto bene o sto male? Mi fa male qui | K:body-needs | it-science-1 (world) K-809 copy 7 (other package) | 2.O4 |
| src-1.txt:122 | Il burattino che si piega | K:body-in-motion | K-003 copy 6 = 3 anni, 1 = 4 anni (new) | 2.C4 2.C2+ |
| src-1.txt:123 | Vicino, dietro, in mezzo ai miei amici | K:my-left-my-right | K-089 copy 6 = 3 anni, 1 = 4 anni (new) | 2.C3 5.O3 |

### 10. Forme e costruzioni (`itp-mat-forme`)

Placed, not planned here: YEAR-ADAPT.it.math.md. 6 activities.

### 11. Ogni bambino ha dei diritti (`itp-diritti`, novembre)

Il 20 novembre è la giornata dei diritti dei bambini. A tre anni un diritto è una cosa concreta: il mio nome, il mio posto a tavola, il mio no.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:134 | Alzo la mano, ascolto, poi tocca a me | K:talk-rules | K-923 copy 7 (other package) | 4.C1 CIVI.5 |
| src-1.txt:135 | Si vota: palla o nascondino? | K:children-conference | K-966 copy 7 (other package) | 1.C3 |
| src-1.txt:136 | Giocare, imparare, essere curato | K:rights-of-every-child | K-751 copy 7 (other package) | 1.C1 |
| src-1.txt:137 | I giochi sono di tutti | K:things-for-everyone | K-103 copy 6 = 3 anni, 1 = 4 anni (new) | CIVI.4 1.C3~ |
| src-1.txt:138 | La mia bolla: prima chiedimi | K:space-bubble | K-710 copy 7 (other package) | CIVI.5 CIVI.3 |

### 12. Casa, dolce casa (`itp-la-mia-casa`, novembre)

Ogni casa ha il suo odore, i suoi rumori, le sue persone. Noi non chiediamo com’è la famiglia: lasciamo che il bambino la racconti, se vuole, come vuole.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:148 | La mia famiglia: tutti a cena | K:read-picture-book | libretti-k629-lamiafamiglia, libretti-k631-lamiafamiglia | 4.C2+ |
| src-1.txt:149 | Apparecchiamo: ce n’è per tutti? | K:shared-meal | K-969 copy 6 = 3 anni, 1 = 4 anni (new) | 5.C2 5.C4+ CIVI.6 |
| src-1.txt:150 | Chi abita in casa? Ogni famiglia è diversa | K:many-kinds-of-families | K-714 copy 7 (other package) | 1.C2 CIVI.4 |
| src-1.txt:151 | Nella casa nuova: che cosa viene con me? | K:moving-house | K-305 copy 6 = 3 anni, 1 = 4 anni (new) | 1.C2 |
| src-1.txt:152 | Scotta! Questo lo fa un grande | K:keep-away-from-harmful-things | K-806 copy 7 (other package) | CIVI.2 |
| src-1.txt:153 | Costruisco una casa: prima, poi, alla fine | K:build-by-steps | K-106 copy 6 = 3 anni, 1 = 4 anni (new) | 5.O3~ |

### 13. Luce e buio (`itp-luce-e-buio`, dicembre)

A dicembre fa buio presto. Non spieghiamo la paura: accendiamo una torcia e ci giochiamo dentro. Il 13 dicembre chi festeggia Santa Lucia racconta chi arriva di notte con l’asinello.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:11 | È sera: buonanotte, luna | K:read-picture-book | libretti-k629-esera, libretti-k631-esera | 4.C2+ |
| src-2.txt:12 | Di chi è questa sagoma? | K:shadow-closure | abbinamenti-visivi-facile-colazione-k057-2 | 5.C5 |
| src-2.txt:13 | Gioco con la mia ombra | K:flashlight-shadows | K-967 copy 7 (other package) | 5.O1 |
| src-2.txt:14 | Di giorno o di notte? | K:day-night | classifichiamo-le-scienze-facile-k208-2 | 5.C2 |
| src-2.txt:15 | Mi vedono anche al buio | P:be-seen | K-997 copy 6 = 3 anni, 1 = 4 anni (new) | 2.C5 CIVI.2~ |
| src-2.txt:16 | Il teatro delle ombre: prima, poi | K:film-storyboard | K-085 copy 6 = 3 anni, 1 = 4 anni (new) | 3.O2 |

### 14. Aspettando il Natale (`itp-aspettando-natale`, dicembre)

Aspettare è difficile a tre anni. Lo rendiamo visibile: una cosa piccola al giorno, un profumo di biscotti, una storia. Chi festeggia racconta, chi non festeggia impasta e ascolta con noi.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:26 | Il presepe: chi è ancora lontano? | K:read-picture-book | libretti-k629-ilpresepe, libretti-k631-ilpresepe | 4.C2+ |
| src-2.txt:27 | La lista per i biscotti | K:make-a-list | K-189 copy 6 = 3 anni, 1 = 4 anni (new) | 4.C5 |
| src-2.txt:28 | Quale è diverso dagli altri? | K:same-different-visual | discriminazione-visiva-facile-natale-k039-3 | 5.C4 |
| src-2.txt:29 | I biscotti: prima, poi, alla fine | P:baking-steps | K-987 copy 6 = 3 anni, 1 = 4 anni (new) | 5.C2 |
| src-2.txt:30 | Seguo la strada delle stelle | K:pre-writing-strokes | pregrafismo-facile-natale-k236-29 | 2.O3 4.C6 |

### 15. Le nostre feste (`itp-feste`, dicembre)

Ogni famiglia ha le sue feste: Natale, Eid al-fitr, il Capodanno cinese, un compleanno. Chi le festeggia racconta che cosa si mangia, che cosa si canta. Gli altri ascoltano e fanno domande.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:40 | Giro giro tondo in quattro figure | P:song-in-pictures | K-155 copy 6 = 3 anni, 1 = 4 anni (new) | 4.C2 4.C3 |
| src-2.txt:41 | Il treno dei compleanni | K:months-and-birthdays | K-091 copy 7 (other package) | 5.C2 |
| src-2.txt:42 | Chi la festeggia racconta | K:festivals-of-the-world | K-965 copy 7 (other package) | 1.O6 CIVI.4~ |
| src-2.txt:43 | A casa nostra si fa così | K:family-traditions | K-978 copy 7 (other package) | 1.C2 1.O6 |
| src-2.txt:44 | Un messaggio per te | K:my-own-message | K-190 copy 6 = 3 anni, 1 = 4 anni (new) | 4.C5 |

### 16. La Befana e il ritorno (`itp-befana`, gennaio)

Si torna dopo le vacanze: qualcuno piange come a settembre, ed è normale. Riprendiamo le abitudini una per volta. Si racconta che la Befana sia passata di notte con la scopa: è una storia, e le storie si ascoltano tutte.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:54 | La Befana: si racconta che… | K:festivals-of-the-world | it-social-1 (world) K-815 copy 7 (other package) | 1.O6 |
| src-2.txt:55 | Smontiamo l’albero | P:tree-coming-down | K-144 copy 6 = 3 anni, 1 = 4 anni (new) | 5.O5 |
| src-2.txt:56 | Coloro il giorno di oggi | K:days-of-week | K-613 copy 6 = 3 anni, 1 = 4 anni (new) | 5.O2 |
| src-2.txt:57 | Ieri, oggi | K:yesterday-today-tomorrow | K-072 copy 7 (other package) | 1.O5 |
| src-2.txt:58 | Si aggiusta! | K:repair-not-throw-away | K-976 copy 6 = 3 anni, 1 = 4 anni (new) | CIVI.8 1.C4~ |
| src-2.txt:59 | Ripasso l’orsetto e poi lo disegno io | K:how-to-draw | disegno-guidato-facile-k402-2 | 4.C6 |

### 17. Che freddo! Il ghiaccio (`itp-inverno`, gennaio)

Non nevica dappertutto, ma il freddo arriva ovunque: il fiato che fuma, la brina sull’erba, un cubetto che si scioglie in mano. Usciamo anche oggi, basta vestirsi.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:69 | Fa freddo: chi altro ha freddo? | K:read-picture-book | libretti-k629-fafreddo, libretti-k631-fafreddo | 4.C2+ |
| src-2.txt:70 | Guanti e bambini: di più, di meno, uguale | K:check-more-fewer-same | K-128 copy 6 = 3 anni, 1 = 4 anni (new) | 5.C4 |
| src-2.txt:71 | Ghiaccio o acqua? | K:snow-ice-melt | K-747 copy 7 (other package) | 5.C1 5.O1 |
| src-2.txt:72 | Chi è passato di qui? | P:snow-tracks | K-990 copy 6 = 3 anni, 1 = 4 anni (new) | 5.O1 |
| src-2.txt:73 | Fuori con ogni tempo: come mi muovo? | K:move-in-all-weathers | K-101 copy 6 = 3 anni, 1 = 4 anni (new) | CIVI.1 |

### 18. Mi vesto da solo (`itp-faccio-da-solo`, gennaio)

Infilare un braccio nella manica è un lavoro serio. Diamo tempo: dieci minuti in più prima di uscire valgono più di una scheda. E se non riesce ancora, diciamo «ancora».

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:83 | Ascolto e faccio: prima questo, poi quello | K:follow-steps-in-order | K-934 copy 6 = 3 anni, 1 = 4 anni (new) | 4.O1 |
| src-2.txt:84 | Mi aiuti, per favore? | K:ask-for-help | K-932 copy 7 (other package) | 4.C1~ |
| src-2.txt:85 | Piccolo, medio, grande: di chi è? | K:grows-along | K-131 copy 6 = 3 anni, 1 = 4 anni (new) | 5.C4~ |
| src-2.txt:86 | Prima le calze, poi le scarpe | P:dressing-order | K-991 copy 6 = 3 anni, 1 = 4 anni (new) | 5.C2 CIVI.1~ |
| src-2.txt:87 | Non ci riesco… ancora! | K:keep-trying | K-870 copy 7 (other package) | 1.C1 2.O5~ |
| src-2.txt:88 | Il percorso del vestito: maniche, buchi, tunnel | P:movement-course | K-152 copy 8 = 3 anni, 3 = 4 anni (other package) | 5.C3 2.C2 |

### 19. Gli uccellini d’inverno (`itp-uccellini`, gennaio)

Con il freddo gli uccelli si avvicinano alle case. Basta un davanzale, una mangiatoia e un minuto di silenzio: il pettirosso ha il petto arancione, il merlo il becco giallo.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:98 | Chi vola? Il pinguino no! | K:read-picture-book | libretti-k629-chivola, libretti-k631-chivola | 4.C2+ |
| src-2.txt:99 | Il pettirosso: ascolto e scopro | K:fact-text-key-details | K-945 copy 6 = 3 anni, 1 = 4 anni (new) | 4.O1 |
| src-2.txt:100 | Alla mangiatoia: dove ce ne sono di più? | P:bird-table-count | K-150 copy 6 = 3 anni, 1 = 4 anni (new) | 5.C4 5.O5 |
| src-2.txt:101 | Ali e braccia, becco e bocca | K:people-and-animal-bodies | K-215 copy 6 = 3 anni, 1 = 4 anni (new) | 5.O1 |
| src-2.txt:102 | Il gufo torna alla sua quercia | K:mazes | percorsi-e-labirinti-facile-k405-7 | 5.C3 |

### 20. Ritmi: ancora e ancora (`itp-mat-ritmi`)

Placed, not planned here: YEAR-ADAPT.it.math.md. 6 activities.

### 21. È Carnevale! (`itp-carnevale`, febbraio)

Travestirsi è diventare un altro e sapere che si può tornare. Una maschera si toglie, un cappello si scambia. Chi non vuole travestirsi lancia i coriandoli.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:113 | È Carnevale: chi c’è sotto? | K:read-picture-book | libretti-k629-ecarnevale, libretti-k631-ecarnevale | 4.C2+ |
| src-2.txt:114 | Il vestito di Arlecchino | K:story-that-repeats | NEEDS it-theme-3 | 4.C2 4.C3 |
| src-2.txt:115 | Le parole di Carnevale | P:carnival-word-cards | K-993 copy 6 = 3 anni, 1 = 4 anni (new) | 4.O2 1.O6 |
| src-2.txt:116 | Una maschera uguale dalle due parti | P:carnival-mask-mirror | K-992 copy 6 = 3 anni, 1 = 4 anni (new) | 5.O4~ |
| src-2.txt:117 | Per finta o davvero? | K:real-or-made-up | K-192 copy 6 = 3 anni, 1 = 4 anni (new) | 4.O1 |
| src-2.txt:118 | Nastri nell’aria, nastri sul foglio | K:pre-writing-strokes | pregrafismo-facile-colori-k236-34 | 2.O3 4.C6 |

### 22. I colori si mescolano (`itp-colori`, febbraio)

Giallo e blu si incontrano e nasce il verde: per un bambino di tre anni è una scoperta, non una lezione. Prepariamo i colori, mettiamo le maniche su e stiamo a guardare.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:128 | I colori anche in inglese | K:bilingual-cards | carte-illustrate-facile-colori-k350-3-en | 4.O5 4.C4 |
| src-2.txt:129 | Che cosa è sparito? | K:what-is-missing | K-768 copy 7 (other package) | 5.C4 |
| src-2.txt:130 | Giallo e blu fanno verde | K:art-materials-and-tools | NEEDS it-theme-2 | 3.C2 5.O1 |
| src-2.txt:131 | Si vede attraverso? | K:see-through-or-not | K-054 copy 6 = 3 anni, 1 = 4 anni (new) | 5.O5 |
| src-2.txt:132 | Il camaleonte cambia colore | K:how-to-draw | disegno-guidato-facile-k401-3 | 4.C6 |

### 23. Come mi sento? (`itp-emozioni`, febbraio)

Un’emozione è grande quanto il bambino. Noi le diamo un nome e restiamo lì. Non ci sono emozioni brutte: ci sono cose che si possono fare e cose che non si possono fare.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:142 | L’anatroccolo: come sta adesso? | K:feel-with-a-character | K-193 copy 6 = 3 anni, 1 = 4 anni (new) | 1.O1 |
| src-2.txt:143 | Mi sento… perché… | K:speak-clearly | K-931 copy 6 = 3 anni, 1 = 4 anni (new) | 4.O3 4.O1 |
| src-2.txt:144 | Quanto dura? Un attimo o tanto | K:how-long-does-it-take | K-138 copy 7 (other package) | 5.C4 |
| src-2.txt:145 | La stessa cosa, due emozioni | K:feelings-and-what-helps | K-872 copy 6 = 3 anni, 1 = 4 anni (new) | 1.O1 CIVI.3 |
| src-2.txt:146 | Soffio sulla candela e ritrovo la calma | K:calm-down | K-708 copy 7 (other package) | 2.O5 |
| src-2.txt:147 | Fermo come una statua! | K:stop-think-do | K-219 copy 6 = 3 anni, 1 = 4 anni (new) | 2.O5~ |

### 24. La musica nelle mani (`itp-musica`, marzo)

La musica comincia dal corpo: un piede che batte, una mano sulla pancia. Poi arrivano i barattoli, il riso, i coperchi. Non facciamo un saggio: facciamo un concerto in pigiama, ogni giorno.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:11 | La banda: io suono il tamburo | K:read-picture-book | libretti-k629-labanda, libretti-k631-labanda | 4.C2+ |
| src-3.txt:12 | Piano e forte, morbido e duro | K:real-life-word-connections | K-936 copy 6 = 3 anni, 1 = 4 anni (new) | 4.O2 3.O1+ |
| src-3.txt:13 | La stessa conta in due modi | K:one-rhyme-two-ways | K-855 copy 6 = 3 anni, 1 = 4 anni (new) | 4.C3 4.C4 |
| src-3.txt:14 | Uno, due, tre: batto le mani | K:move-and-count | K-088 copy 8 (other package) | 5.O5 |
| src-3.txt:15 | La mia maraca: quale scuoto? | K:build-instruments | K-784 copy 7 (other package) | 3.O1 |
| src-3.txt:16 | La danza del burattino | K:body-in-motion | K-003 copy 7 = 3 anni, 2 = 4 anni (new) | 2.C2+ 2.C4 |

### 25. L’ospedale dei pupazzi (`itp-salute`, marzo)

Chi ha curato un orsetto ha meno paura del dottore. Apriamo un ospedale in un angolo: un letto, un cerotto di carta, una sala d’attesa. E intanto impariamo a lavarci bene le mani.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:26 | Sono il dottore: su, a letto! | K:read-picture-book | libretti-k629-sonoildottore, libretti-k631-sonoildottore | 4.C2+ |
| src-3.txt:27 | Se ne vede solo un pezzetto: che cos’è? | K:shadow-closure | discriminazione-visiva-facile-ospedale-k069-3 | 5.C5 |
| src-3.txt:28 | Mi lavo le mani: sopra, sotto, in mezzo | K:hygiene-habits | igiene-e-buone-abitudini-k382 | 2.O4 CIVI.1 |
| src-3.txt:29 | Lo spazzolino mattina e sera | K:tooth-brushing | K-968 copy 7 (other package) | 2.O4 CIVI.1 |
| src-3.txt:30 | Ho sete: bevo acqua | K:water-and-just-right-portions | K-801 copy 6 = 3 anni, 1 = 4 anni (new) | CIVI.1 |
| src-3.txt:31 | Starnuto nel gomito | K:germ-busters | K-711 copy 7 (other package) | CIVI.1 |
| src-3.txt:32 | Dove mi piego? | K:joints-where-i-bend | K-001 copy 7 (other package) | 2.C4 2.O4 |

### 26. Chi lavora per noi? (`itp-mestieri`, marzo)

Il mondo è pieno di persone che fanno cose: chi porta le lettere, chi spegne gli incendi, chi cucina per noi. Andiamo a trovarle in cucina e in portineria, prima che lontano.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:42 | Una lettera per il nonno | K:read-picture-book | libretti-k629-unalettera, libretti-k631-unalettera | 4.C2+ |
| src-3.txt:43 | Attrezzi in fila: quale è più grande o più piccolo? | K:same-different-visual | discriminazione-visiva-facile-attrezzi-k044 | 5.C4 |
| src-3.txt:44 | Chi lo usa per lavorare? | K:community-helpers | abbinamenti-di-scienze-facile-k213-2 | CIVI.7 |
| src-3.txt:45 | I pompieri: che cosa serve? | P:fire-brigade-kit | K-994 copy 6 = 3 anni, 1 = 4 anni (new) | CIVI.7~ CIVI.2~ |
| src-3.txt:46 | Ti do una mano | K:helping-others | K-786 copy 7 (other package) | 1.C4 CIVI.6 |
| src-3.txt:47 | Il pompiere cerca la sua autopompa | K:mazes | percorsi-e-labirinti-facile-k405-8 | 5.C3 |

### 27. Uova, pulcini, Pasqua (`itp-pasqua`, marzo)

Un uovo è una sorpresa perfetta: è chiuso, è tiepido, e dentro c’è qualcuno. Lo guardiamo da vicino. Chi festeggia la Pasqua racconta come si fa a casa sua; il pulcino nasce per tutti.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:57 | Cric, cric! Chi esce? | K:read-picture-book | libretti-k629-criccric, libretti-k631-criccric | 4.C2+ |
| src-3.txt:58 | L’uovo a righe: che colore viene adesso? | P:easter-egg-patterns | K-995 copy 6 = 3 anni, 1 = 4 anni (new) | 5.C4 |
| src-3.txt:59 | La mamma e il suo piccolo | K:animal-babies | abbinamenti-di-scienze-facile-k205-2 | 5.O1 |
| src-3.txt:60 | Che cosa succede? Penso, provo, vedo | K:predict-and-observe | K-771 copy 6 = 3 anni, 1 = 4 anni (new) | 5.O1 |
| src-3.txt:61 | Che cosa manca all’anatroccolo? Lo completo | K:how-to-draw | disegno-guidato-facile-k403-3 | 4.C6 |

### 28. Grande e piccolo, pesante e leggero (`itp-mat-pesante-leggero`)

Placed, not planned here: YEAR-ADAPT.it.math.md. 7 activities.

### 29. È primavera (`itp-primavera`, aprile)

Un giorno l’albero ha le foglie e nessuno l’ha visto succedere. Torniamo ogni giorno allo stesso ramo, così lo vediamo. E guardiamo in su: sono tornate le rondini.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:72 | Gemma, petalo, germoglio: parole nuove | K:use-new-words-in-talk | K-188 copy 6 = 3 anni, 1 = 4 anni (new) | 4.O2 |
| src-3.txt:73 | La corona di fiori: che cosa manca? | P:flower-wreath-pattern | K-147 copy 6 = 3 anni, 1 = 4 anni (new) | 5.C4 |
| src-3.txt:74 | Che stagione è fuori dalla finestra? | K:seasons | le-stagioni-facile-k322-7 | 5.O2 5.C1 |
| src-3.txt:75 | È tornata la rondine | P:birds-that-leave | K-158 copy 7 (other package) | 5.O2 5.C1 |
| src-3.txt:76 | Il nostro albero ha le foglie nuove | K:our-tree-through-the-year | K-962 copy 7 (other package) | 5.C1 5.O2 |
| src-3.txt:77 | La coccinella va al girasole | K:mazes | percorsi-e-labirinti-facile-k406-3 | 5.C3 |

### 30. Semi e orto (`itp-orto`, aprile)

Un seme chiede quattro cose: terra, acqua, luce e pazienza. La pazienza è la più difficile. Guardiamo ogni mattina, anche quando non succede niente.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:87 | Che cosa serve per seminare? | K:listen-to-an-explanation | K-185 copy 6 = 3 anni, 1 = 4 anni (new) | 4.O1 |
| src-3.txt:88 | Vuoto, mezzo pieno, pieno | K:compare-capacity | K-727 copy 6 = 3 anni, 1 = 4 anni (new) | 5.C4 |
| src-3.txt:89 | Il mio fagiolo: seme o piantina? | K:seed-journal | K-702 copy 7 (other package) | 5.O1 5.C1 |
| src-3.txt:90 | Il nostro orto: chi fa che cosa? | K:kita-garden | K-972 copy 7 (other package) | CIVI.8 5.O1 |
| src-3.txt:91 | Cinque dita nell’orto | K:finger-rhymes | K-170 copy 7 (other package) | 4.C3 2.O3~ |

### 31. Cura della Terra (`itp-terra`, aprile)

Il 22 aprile è la Giornata della Terra. Un bambino di tre anni non salva il pianeta: chiude un rubinetto, porta una buccia, raccoglie una carta con i guanti. Basta così, ed è vero.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:101 | Un cartello per il giardino | K:posters-persuade | K-949 copy 6 = 3 anni, 1 = 4 anni (new) | 4.C5+ |
| src-3.txt:102 | Dove lo metto? Carta o plastica? | K:recycling | raccolta-differenziata-facile-k357-7 | 5.O5~ CIVI.8 |
| src-3.txt:103 | La buccia torna terra | P:peel-to-soil | K-151 copy 7 (other package) | 5.C1 CIVI.8~ |
| src-3.txt:104 | Chiudo il rubinetto | K:good-for-tomorrow | K-778 copy 7 (other package) | CIVI.8 |
| src-3.txt:105 | Un gioco nuovo con le scatole | K:invent-a-game | K-100 copy 8 (other package) | 1.O3 1.C4 |

### 32. C’era una volta (`itp-fiabe`, aprile)

Una fiaba si racconta tante volte, uguale. Alla decima volta i bambini la raccontano a noi. Prima ascoltiamo, poi giochiamo la storia con il corpo, solo alla fine arriva la figura.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:115 | I tre orsi: piccolo, medio, grande | K:story-sequencing | K-743 copy 6 = 3 anni, 1 = 4 anni (new) | 4.C2 |
| src-3.txt:116 | Cappuccetto Rosso con i pupazzi | K:characters-in-a-play | K-944 copy 7 (other package) | 4.C2 3.O2~ |
| src-3.txt:117 | I tre porcellini: chi soffia? | K:retell-beginning-middle-end | K-941 copy 7 (other package) | 4.C2 |
| src-3.txt:118 | Dal piccolo al grande | K:order-by-size | confronto-grandezze-animali-k033 | 5.C4 |
| src-3.txt:119 | Soffio come il lupo | K:air-is-there | K-051 copy 7 (other package) | 5.O1~ |
| src-3.txt:120 | Cammino come l’orso, scappo come il porcellino | K:act-out-verbs | K-935 copy 9 (other package) | 2.C2 4.O2 |

### 33. In fattoria (`itp-fattoria`, maggio)

Muu, bee, coccodè: la fattoria si comincia dalla voce. Se possiamo ne visitiamo una vera, altrimenti basta una gallina incontrata in campagna e raccontata bene.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:11 | In fattoria: chi mi vede? | K:read-picture-book | libretti-k629-infattoria, libretti-k631-infattoria | 4.C2+ |
| src-4.txt:12 | Conto le galline, una per una | K:count-and-mark | K-772 copy 6 = 3 anni, 1 = 4 anni (new) | 5.C4 5.O5 |
| src-4.txt:13 | Che cosa mangia la mucca? | K:animal-food | K-691 copy 7 (other package) | 5.C4 5.O1~ |
| src-4.txt:14 | Fattoria o bosco? | K:animal-groups-homes | classifichiamo-le-scienze-facile-k209-2 | 5.O5 |
| src-4.txt:15 | L’agnellino va al fieno | K:mazes | percorsi-e-labirinti-facile-k405-2 | 5.C3 |

### 34. Piccoli animali sotto le foglie (`itp-piccoli-animali`, maggio)

Per un bambino di tre anni una formica è alta quanto un interesse intero. Ci stendiamo per terra, prendiamo una lente grande e guardiamo dove va. Poi la lasciamo andare.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:25 | Il mio libretto degli insetti | K:picture-dictionary | K-913 copy 6 = 3 anni, 1 = 4 anni (new) | 4.O2+ 4.O6~ |
| src-4.txt:26 | Le ali della farfalla: due parti uguali | K:mirror-image | K-108 copy 6 = 3 anni, 1 = 4 anni (new) | 5.C5~ |
| src-4.txt:27 | Mi arrotolo, dormo, volo: il bruco | P:caterpillar-to-butterfly | K-996 copy 7 (other package) | 5.C1 5.O1 |
| src-4.txt:28 | Ha le zampe o no? | K:garden-minibeasts | K-973 copy 7 (other package) | 5.O1 |
| src-4.txt:29 | Una casetta per i piccoli animali | K:home-for-minibeasts | K-071 copy 6 = 3 anni, 1 = 4 anni (new) | CIVI.8 |

### 35. La bottega e i giochi (`itp-mat-bottega`)

Placed, not planned here: YEAR-ADAPT.it.math.md. 6 activities.

### 36. Le strade del mio paese (`itp-paese`, maggio)

La strada davanti alla scuola è un libro aperto: ci sono la piazza, il forno, la fermata, il semaforo. La percorriamo tante volte, mano nella mano, e ogni volta vediamo una cosa in più.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:40 | La mia bici: il casco! | K:read-picture-book | libretti-k629-lamiabici, libretti-k631-lamiabici | 4.C2+ |
| src-4.txt:41 | Cartelli da leggere senza saper leggere | K:print-around-us | K-905 copy 8 (other package) | 4.O6 |
| src-4.txt:42 | Vista dall’alto, vista di lato | K:birds-eye-view | mappe-e-punti-cardinali-facile-k377-7 | 5.O3 |
| src-4.txt:43 | Rosso mi fermo, verde do la mano | K:road-safety | educazione-stradale-facile-k369-7 | CIVI.2 |
| src-4.txt:44 | Dove si può giocare? | K:safe-places-to-play | K-804 copy 6 = 3 anni, 1 = 4 anni (new) | CIVI.2 |
| src-4.txt:45 | La nostra piazza una volta | K:our-place-long-ago | K-105 copy 6 = 3 anni, 1 = 4 anni (new) | 1.O5 CIVI.7 |
| src-4.txt:46 | Seggiolino e casco | K:safety-gear | K-803 copy 7 (other package) | CIVI.2 |
| src-4.txt:47 | Dove attraverso? | K:school-way-practice | K-977 copy 7 (other package) | 5.C3 CIVI.2 |

### 37. Tante lingue, tanti sapori (`itp-lingue-e-cibi`, giugno)

Nella nostra sezione si parla in più di una lingua, anche se non ce ne accorgiamo. Le parole che un bambino porta da casa sono un regalo: le diciamo tutti insieme.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:57 | Ciao, hello, hola! | K:songs-from-around-the-world | K-791 copy 7 (other package) | 4.O5 4.C4 |
| src-4.txt:58 | La macedonia: la ricetta con i disegni | P:kitchen-lab | K-796 copy 7 = 3 anni, 2 = 4 anni (other package) | 5.C4 5.O5 |
| src-4.txt:59 | Con che cosa si mangia? | K:food-from-around-the-world | K-779 copy 6 = 3 anni, 1 = 4 anni (new) | CIVI.4 |
| src-4.txt:60 | Questo non posso mangiarlo | K:food-allergies-keep-friends-safe | K-802 copy 6 = 3 anni, 1 = 4 anni (new) | CIVI.2 |
| src-4.txt:61 | Ognuno a modo suo | K:everyone-learns-their-way | K-852 copy 6 = 3 anni, 1 = 4 anni (new) | CIVI.4 1.C1+ |

### 38. Giochi d’acqua (`itp-acqua`, giugno)

Una bacinella, tre bicchieri e un pomeriggio caldo: non serve altro. Travasare per dieci minuti è già misurare, prevedere, sapersi fermare.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:71 | Dentro e fuori, pieno e vuoto | K:opposites | i-contrari-facile-k351-3 | 4.O2 |
| src-4.txt:72 | Bicchiere alto, bicchiere largo | K:pour-and-compare | K-134 copy 6 = 3 anni, 1 = 4 anni (new) | 5.C4 |
| src-4.txt:73 | La barchetta tiene l’orso? | K:boat-test | K-700 copy 6 = 3 anni, 1 = 4 anni (new) | 5.C4+ 5.O1+ |
| src-4.txt:74 | Che cosa cola e che cosa sta fermo? | K:water-liquid-or-solid | K-041 copy 6 = 3 anni, 1 = 4 anni (new) | 5.O5 |
| src-4.txt:75 | La barca a vela va all’isola | K:mazes | percorsi-e-labirinti-facile-k407-3 | 5.C3 |

### 39. Il cielo e le grandi domande (`itp-cielo`, giugno)

Dove va il sole la sera? Chi lo ha acceso? A tre anni si fanno le domande più grandi. Non dobbiamo sapere tutto: possiamo dire «Che bella domanda» e pensarci insieme.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:85 | Una domanda grande, tante risposte | K:many-answers-to-big-questions | K-790 copy 6 = 3 anni, 1 = 4 anni (new) | 1.O2 CIVI.4 |
| src-4.txt:86 | In volo: chi è più grande o più piccolo? | K:same-different-visual | discriminazione-visiva-facile-cose-che-volano-k044-3 | 5.C4 |
| src-4.txt:87 | In cielo di giorno, in cielo di notte | K:sky-objects | K-097 copy 7 (other package) | 5.O5 |
| src-4.txt:88 | La luna di stasera | K:moon-watch | K-098 copy 6 = 3 anni, 1 = 4 anni (new) | 5.O1 |
| src-4.txt:89 | Le cose più importanti per me | P:pictures-of-the-great | K-795 copy 6 = 3 anni, 1 = 4 anni (new) | 1.O2 |

### 40. Il mare (`itp-mare`, giugno)

Non tutti andranno al mare, e va bene: il mare si può suonare, versare in una bacinella, raccontare. Impariamo una regola sola e la ripetiamo sempre: in acqua solo con un grande vicino.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:99 | Al mare: chi c’è sotto? | K:read-picture-book | libretti-k629-almare, libretti-k631-almare | 4.C2+ |
| src-4.txt:100 | Quante conchiglie sono arrivate? | K:find-the-change | K-161 copy 7 (other package) | 5.C4 |
| src-4.txt:101 | In acqua solo con un grande | P:safe-at-the-water | K-159 copy 6 = 3 anni, 1 = 4 anni (new) | 2.C5 CIVI.2~ |
| src-4.txt:102 | Un po’ d’ombra | K:make-shade | K-704 copy 6 = 3 anni, 1 = 4 anni (new) | 5.O1+ CIVI.1+ |
| src-4.txt:103 | Ripasso la stella marina e poi la disegno | K:how-to-draw | disegno-guidato-facile-k402-6 | 4.C6 |

### 41. Ciao! Buone vacanze (`itp-ciao`, giugno)

A giugno si guarda indietro: la pianta è alta, i pantaloni sono corti, il compagno più grande va a scuola. Salutarsi bene è un regalo che ci si fa per settembre.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:113 | Il mio ricordo più bello | K:goodbye-kindergarten | K-590 copy 7 (other package) | 1.C2 |
| src-4.txt:114 | Il nostro anno in quattro figure | K:school-year-frieze | K-092 copy 6 = 3 anni, 1 = 4 anni (new) | 5.C2 1.O5+ |
| src-4.txt:115 | Sono cresciuto! | K:human-life-cycle | K-471 copy 7 (other package) | 5.O1 |
| src-4.txt:116 | I grandi vanno a scuola | K:looking-forward-to-school | K-589 copy 7 (other package) | 1.O5 1.C2~ |
| src-4.txt:117 | La mappa del tesoro in giardino | K:treasure-map-for-a-friend | K-183 copy 6 = 3 anni, 1 = 4 anni (new) | 5.O3 |

~ = the crosswalk says »prepares« today; + = row wanted, see below.

## Goals of the Indicazioni

| Goal | Taught in (week: lesson) |
|---|---|
| INF25.1.C1 | questo-sono-io: So fare!; amici: Io e te: che cosa ci piace?; diritti: Giocare, imparare, essere curato; and 1 more |
| INF25.1.C2 | la-mia-casa: Chi abita in casa? Ogni famiglia è diversa; la-mia-casa: Nella casa nuova: che cosa viene con me?; feste: A casa nostra si fa così; and 1 more (prepared in 1 more) |
| INF25.1.C3 | diritti: Si vota: palla o nascondino? (prepared in 1 more) |
| INF25.1.C4 | amici: Pace fatta: un triciclo per due; mestieri: Ti do una mano; terra: Un gioco nuovo con le scatole; and 1 more (prepared in 2 more) |
| INF25.1.O1 | emozioni: L’anatroccolo: come sta adesso?; emozioni: La stessa cosa, due emozioni |
| INF25.1.O2 | cielo: Una domanda grande, tante risposte; cielo: Le cose più importanti per me |
| INF25.1.O3 | terra: Un gioco nuovo con le scatole; mat-bottega: Tiro il dado e avanzo: il percorso grande; mat-bottega: Inventiamo un gioco (prepared in 2 more) |
| INF25.1.O4 | amici: Pace fatta: un triciclo per due |
| INF25.1.O5 | befana: Ieri, oggi; paese: La nostra piazza una volta; ciao: I grandi vanno a scuola |
| INF25.1.O6 | feste: Chi la festeggia racconta; feste: A casa nostra si fa così; befana: La Befana: si racconta che…; and 1 more |
| INF25.2.C3 | il-mio-corpo: Vicino, dietro, in mezzo ai miei amici |
| INF25.2.C4 | questo-sono-io: La mia faccia allo specchio; il-mio-corpo: Quante mani? Quanti nasi?; il-mio-corpo: Il burattino che si piega; and 2 more |
| INF25.2.C5 | bosco: Un fungo! Lo guardo e chiamo un grande; pioggia-e-vento: Pronti per la pioggia; luce-e-buio: Mi vedono anche al buio; and 1 more |
| INF25.2.O4 | il-mio-corpo: Sto bene o sto male? Mi fa male qui; salute: Mi lavo le mani: sopra, sotto, in mezzo; salute: Lo spazzolino mattina e sera; and 1 more |
| INF25.2.O5 | emozioni: Soffio sulla candela e ritrovo la calma (prepared in 2 more) |
| INF25.3.O1 | il-mio-corpo: Che rumore è?; il-mio-corpo: Con che cosa lo sento?; il-mio-corpo: Liscio o ruvido? Il tappeto dei piedi; and 1 more |
| INF25.3.O2 | pioggia-e-vento: Suoniamo un temporale con le mani; luce-e-buio: Il teatro delle ombre: prima, poi (prepared in 1 more) |
| INF25.4.C1 | benvenuti: Ciao, mi chiamo Emma. E tu?; frutta: Indovina il frutto; diritti: Alzo la mano, ascolto, poi tocca a me (prepared in 2 more) |
| INF25.4.C2 | pioggia-e-vento: Il mantello di Martino; feste: Giro giro tondo in quattro figure; carnevale: Il vestito di Arlecchino; and 3 more |
| INF25.4.C3 | feste: Giro giro tondo in quattro figure; carnevale: Il vestito di Arlecchino; musica: La stessa conta in due modi; and 3 more |
| INF25.4.C4 | colori: I colori anche in inglese; musica: La stessa conta in due modi; lingue-e-cibi: Ciao, hello, hola! |
| INF25.4.C5 | aspettando-natale: La lista per i biscotti; feste: Un messaggio per te |
| INF25.4.C6 | questo-sono-io: Il cerchio che diventa…; frutta: Fino al frutto, senza fretta; aspettando-natale: Seguo la strada delle stelle; and 6 more |
| INF25.4.O1 | faccio-da-solo: Ascolto e faccio: prima questo, poi quello; uccellini: Il pettirosso: ascolto e scopro; carnevale: Per finta o davvero?; and 3 more |
| INF25.4.O2 | animali-del-bosco: Come si muove? Lo faccio io; carnevale: Le parole di Carnevale; musica: Piano e forte, morbido e duro; and 5 more |
| INF25.4.O3 | questo-sono-io: Mi presento: che cosa mi piace; emozioni: Mi sento… perché… |
| INF25.4.O4 | animali-del-bosco: La volpe si accuccia: che cosa vorrà dire? |
| INF25.4.O5 | colori: I colori anche in inglese; lingue-e-cibi: Ciao, hello, hola! |
| INF25.4.O6 | benvenuti: Il mio attaccapanni; paese: Cartelli da leggere senza saper leggere; mat-bottega: Che cosa dice il cartello? (prepared in 1 more) |
| INF25.5.C1 | frutta: Dal grappolo al succo; animali-del-bosco: Chi dorme e chi parte?; inverno: Ghiaccio o acqua?; and 6 more |
| INF25.5.C2 | questo-sono-io: La mia giornata a scuola; la-mia-casa: Apparecchiamo: ce n’è per tutti?; luce-e-buio: Di giorno o di notte?; and 4 more |
| INF25.5.C3 | benvenuti: Dove mangio? Dove mi lavo le mani?; benvenuti: Di corsa verso l’altalena; animali-del-bosco: Lo scoiattolo cerca la pigna; and 8 more |
| INF25.5.C4 | amici: Uno a te, uno a me; frutta: Il tavolo del raccolto; bosco: Castagna, foglia, castagna; and 31 more (prepared in 2 more) |
| INF25.5.C5 | luce-e-buio: Di chi è questa sagoma?; salute: Se ne vede solo un pezzetto: che cos’è?; mat-forme: Rotondo o quadrato?; and 1 more (prepared in 1 more) |
| INF25.5.O1 | bosco: È una foglia o no?; bosco: La tombola del bosco; pioggia-e-vento: C’è vento? Lo dice la girandola; and 14 more (prepared in 2 more) |
| INF25.5.O2 | befana: Coloro il giorno di oggi; primavera: Che stagione è fuori dalla finestra?; primavera: È tornata la rondine; and 1 more |
| INF25.5.O3 | benvenuti: L’armadio dei giochi: che cosa è fuori posto?; il-mio-corpo: Vicino, dietro, in mezzo ai miei amici; paese: Vista dall’alto, vista di lato; and 2 more (prepared in 1 more) |
| INF25.5.O4 | mat-forme: Timbri con le scatole: che forma esce? (prepared in 1 more) |
| INF25.5.O5 | frutta: Il tavolo del raccolto; frutta: Frutta o verdura?; bosco: È una foglia o no?; and 23 more (prepared in 2 more) |

Listed, not owed (body and arts): 2.C1, 2.C2, 2.O1, 2.O2, 2.O3, 3.C1, 3.C2, 3.C3, 3.C4, 3.O3, 3.O4, 3.O5. The lessons name 2.C2, 2.O3, 3.C2; the frame of every week (music, dancing, painting, outdoors) serves the others. Educazione civica named by lessons: CIVI.1, CIVI.2, CIVI.3, CIVI.4, CIVI.5, CIVI.6, CIVI.7, CIVI.8.

## Packages for Sunday

### Page writers: one package, or two halves

No type file, text, topic or number stands in two packages. The 79 page types can go to one writer; if a writer is free, the year is cut in January: no type stands on both sides (K-003 is used in September and in March and belongs whole to the first half).

| Package | What | Weeks | Page types | Sibling | NEEDS | Own numbers | Prefix | Texts and facts that belong to it |
|---|---|---|---|---|---|---|---|---|
| PT1 | Infanzia 3 and 4 years, September to January | 17 own weeks, Benvenuti to Uccellini | 38 | 37 | 1 | K-797 (it-theme-1) | yuf | the legend of San Martino in our words, »Piove, piove, la gatta non si muove«, »Giro giro tondo«, the vendemmia as juice, biscuits, winter birds with K-945 (pettirosso, merlo, cinciallegra, passero, cornacchia), mushrooms »chiamo un grande«, tracks of animals, being seen in the dark |
| PT2 | Infanzia 3 and 4 years, February to June | 19 own weeks, Carnevale to Ciao | 41 | 39 | 2 | K-798, K-799 (it-theme-3, it-theme-2) | yuk | Arlecchino and his friends (our tale), the three bears, »Ambarabà«, words of Carnevale, mixing colours, eggs with stripes, fire brigade for the youngest, sowing, minibeasts, food and allergies, water rules, shade, moon, treasure map |

PT1, in the order of the weeks: K-149 · K-140 · K-770 · K-130 · K-082 · K-984 · K-145 · K-998 · K-164 · K-985 · K-989 · K-688 · K-099 · K-003 · K-089 · K-103 · K-969 · K-305 · K-106 · K-997 · K-085 · K-189 · K-987 · K-155 · K-190 · K-144 · K-613 · K-976 · K-128 · K-990 · K-101 · K-934 · K-131 · K-991 · K-945 · K-150 · K-215 · it-theme-1.

PT2, in the order of the weeks: K-993 · K-992 · K-192 · K-054 · K-193 · K-931 · K-872 · K-219 · K-936 · K-855 · K-801 · K-994 · K-995 · K-771 · K-188 · K-147 · K-185 · K-727 · K-949 · K-743 · K-772 · K-913 · K-108 · K-071 · K-804 · K-105 · K-779 · K-802 · K-852 · K-134 · K-700 · K-041 · K-790 · K-098 · K-795 · K-159 · K-704 · K-092 · K-183 · it-theme-3 · it-theme-2.

**Built elsewhere, only used here** (nothing to do for PT1 and PT2; the unit writer waits for them): italiano, package 1: K-922 · K-928 · K-926 · K-935 · K-903 · K-923 · K-932 · K-170 · K-944 · K-941 · K-905. World, package 1: K-871 · K-981 · K-705 · K-750 · K-807 · K-873 · K-745 · K-963 · K-690 · K-084 · it-science-1 = K-809 · K-966 · K-751 · K-710 · K-714 · K-806 · K-967 · K-091 · K-965 · K-978 · it-social-1 = K-815 · K-072 · K-747 · K-870 · K-708 · K-784 · K-968 · K-711 · K-001 · K-786 · K-158 · K-962 · K-702 · K-972 · K-151 · K-778 · K-051 · K-691 · K-996 · K-973 · K-803 · K-977 · K-791 · K-097 · K-590 · K-471 · K-589. Maths, package 1: K-886 · K-152 · K-154 · K-768 · K-138 · K-088 · K-100 · K-796 · K-161. K-797 was named by italiano and K-798 by maths as a reserve only; both are used HERE.

Rules between the packages: names of children come from IT-COMMON.md and may repeat. The world package tells the Befana, italiano the three little pigs, Cappuccetto Rosso and the seven kids: this package only plays them and never prints their text. Riccio, scoiattolo and rondine keep the facts of `it/adapt-lit/SOURCES.md`. The number for help is 112 and nothing else.

### Unit writers: two packages

| Package | Units | Own weeks | Lessons | Waits for page package |
|---|---|---|---|---|
| UT1 | itp-benvenuti to itp-uccellini | 17 | 97 | PT1; world 1, italiano 1, maths 1 (easy copies) |
| UT2 | itp-carnevale to itp-ciao | 19 | 106 | PT2; world 1, italiano 1, maths 1 (easy copies) |

The five maths weeks go to the unit writer U1 of maths (YEAR-ADAPT.it.math.md). A unit writer can write everything but the `prefer` slugs before the pages exist: the frame of the week stands in the list already, the 54 lessons on published pages can be finished at once. `place-ready-units.js` does not know `copies`, `pages`, `titles` and `settimana`: the lead places the units with a script of its own, as for the Danish theme year. All Italian packages together, with the order for eight writers: `stage-p/it/PACKAGES-SUNDAY.md`.

## Rulings

- **Every goal owed is taught**: 39 of 39 (see the table). None had to be ruled out. The goals of the body field 2.C1, 2.C2, 2.O1 to 2.O3 and of the arts field 3.C1 to 3.C4, 3.O3 to 3.O5 are listed but not owed by worksheets; the year serves some of them through the lessons of the hand and through the frame of each week (music, dancing, painting, outdoors).
- **Educazione civica (CIVI.1 to CIVI.10)** is written for the end of the scuola dell’infanzia as well: it is served here in small acts (closing the tap, giving a hand, asking before eating) and owed by the K units of the world plan. CIVI.9 (exchange, buying, saving) is taught at five (world plan, K-817, «Ti do, mi dai: il baratto») and only played here, in the maths week of the bottega; CIVI.10 (dangers of digital devices) is ruled out for 3 and 4 years: no page of this year needs a device, and the K unit of the world plan (K-889, «Il tablet: quando, quanto, con chi») teaches it at five.
- **Religion**: «Natale», «Pasqua», «San Martino», «Santa Lucia», «la Befana» are told as custom or as «chi la festeggia racconta»; the crib is met in one published libretto. The teaching of the Catholic religion (IRC) is a separate, voluntary hour with its own teacher and is not planned here.
- **Families**: no page prints «mamma» or «papà» as the receiver of a present, asks for brothers and sisters or for the work of parents, or asks for a photo of the birth. The child draws who belongs to it.
- **Carnival masks**: the paper masks have no small elastic and the eyes stay free; a child who does not want to put on a mask holds it.
- **Mushrooms, berries, flowers**: no plant and no mushroom is called good to eat. The only sentence is «Lo guardo e chiamo un grande».
- **Food**: grapes, cherry tomatoes, olives and similar round food are quartered lengthwise, food in the shape of a cylinder is cut into strips, whole nuts are not given (ATS Insubria after the guidelines of the Ministry of Health, 2017). Every lesson with food says that allergies are asked first.
- **Water**: an adult within an arm’s length even at a bowl; the armbands do not replace the adult. Sun: 11 to 18 in the shade (Ministero della Salute), the same hours as in the world plan.
- **The calendar**: the weeks stand in the order of a year that begins in September. Carnevale (9 February 2027, in the area of the Ambrosian rite until 13 February) and Pasqua (28 March 2027) move: the page never prints a year or a date.

## Weeks of the Danish, Norwegian, Finnish and German year: kept, dropped, added

**Kept as a theme and written new:** welcome, me, friends, fruit of autumn, forest, animals of the forest, rain and wind, body, rights, home, light in the dark, winter, dressing, birds, colours, feelings, music, health, professions, Easter, spring, sowing, waste, fairy tales, farm, minibeasts, roads, sea, goodbye.

**Added for Italy:** the vendemmia as grape juice, San Martino and his cloak, »Aspettando Natale« with biscuits and the crib in a libretto, the Befana with the return to school, Carnevale with Arlecchino, »Tante lingue, tanti sapori« (many families speak another language at home), »Il cielo e le grandi domande« (INF25.1.O2), water games in June.

| Dropped | Reason |
|---|---|
| Skiing and winter outings as a week of their own (Norwegian and Finnish year) | Most Italian sections see little snow: movement in all weathers is one lesson of «L’inverno» and works without snow. |
| Name day of the flag and national days of the northern years | 25 April and 2 June belong to class 1 and 2 (world plan, packages 3 and 4); at 3 years they stay a parade the adult may speak about. |
| Lucia procession with candles (Danish, Swedish year) | In Italy Santa Lucia brings gifts in some cities (Bergamo, Brescia, Verona) and is a feast of the city in Siracusa: «chi la festeggia racconta»; the lights are in the week «Luce e buio». |
| Halloween week | Not in the Indicazioni and not kept by every family; the week of the forest and the lanterns take its place. Pages named with witches are not used. |
| Easter letter (Danish gækkebrev) | A custom unknown here; «Un messaggio per te» does the same work and is used again on 19 March and in May. |
| Fire protection as a whole week | One lesson in «Chi lavora per noi?»: more frightens the youngest. |
| Screens and robots | No page of the scuola dell’infanzia needs a device. |
| Festa della mamma (9 May 2027) and festa del papà (19 March) as weeks | Named only as «una sorpresa per chi mi vuole bene»: some children have no father or no mother at home. The date in May is our own calculation, second Sunday. |
| Letters to write, numbers to write | Not for 3 and 4 years. Published pages on which something is written in the box (for example the washing of hands) are answered by laying or by the adult; the activity says so. |

## NEEDS table

Three new page types, numbers from the free Italian ones of RESERVED.md (K-797, K-798, K-799; taken with `reserve.js` by the page writer). The teaching points exist already.

| id | Number | Grade | Point (unit) | Title | What the child does | easy / core / hard, answers | Goals |
|---|---|---|---|---|---|---|---|
| it-theme-1 | K-797 | P | K:from-the-farm-not-the-factory (itp-frutta) | Dal grappolo al succo | Follows the grapes in autumn from the vine to the glass of juice. Nothing is printed about wine. | Level 1 (3 anni): two pictures: che cosa viene prima? grappolo sulla vite / succo nel bicchiere [grappolo]: circle. Five copies, each a pair out of the row of four, always with a clear order: 1 vite – bicchiere [vite], 2 vite – cesto [vite], 3 cesto – bicchiere [cesto], 4 uva pigiata – bicchiere [uva pigiata], 5 vite – uva pigiata [vite]. Level 2 (4 anni): three pictures to cut out and glue in order: grappolo sulla vite – uva nel cesto – succo nel bicchiere (copies 1, 3, 5) or uva nel cesto – uva pigiata con le mani – succo nel bicchiere (copies 2, 4). Level 3 (più grandi): all four in order: 1 grappolo sulla vite, 2 uva nel cesto, 3 uva pigiata nella bacinella, 4 succo nel bicchiere; below one more question: «Da dove viene il succo?» circle one of two: vigna / fabbrica di macchinine [vigna]; copies change the start order and the wrong picture (garage, negozio di scarpe, mare, tetto). Words: vite, grappolo, cesto, pigiare, succo. The adult says: «A settembre e a ottobre si raccoglie l’uva: è la vendemmia.» Pictures: grapes always as a whole grappolo; pressing with hands in a bowl, by a child and an adult. Adult page: for tasting, every grape is cut lengthwise into quarters; the juice is juice (succo d’uva), never mosto that ferments; wine is not mentioned to the children. Printed heads: PRIMA, POI, ALLA FINE. | INF25.5.C1 |
| it-theme-2 | K-798 | P | K:art-materials-and-tools (itp-colori) | Giallo e blu fanno verde | Mixes two colours with the fingers and paints what came out. | Level 1: one sum of colour blots: blot + blot = empty blot with a dotted edge; the child paints the first two and mixes them with a finger in the third; before that it guesses by circling one of two blots. Copies: 1 giallo + blu = verde (guess verde / marrone) [verde], 2 rosso + giallo = arancione (guess arancione / viola) [arancione], 3 rosso + blu = viola (guess viola / verde) [viola], 4 bianco + rosso = rosa (guess rosa / blu) [rosa], 5 bianco + blu = azzurro (guess azzurro / arancione) [azzurro]. Level 2: three sums on one sheet: giallo + blu, rosso + giallo, rosso + blu; join each with the thing of that colour: foglia [verde], carota [arancione], melanzana [viola]; copies change the things: rana, mandarino, prugna · prato, zucca, fiore di glicine · cetriolo, arancia, uva nera (grappolo) · pisello nel baccello, foglia d’autunno arancione, viola del pensiero. Level 3: which two colours were mixed? the result stands there, two of three pots are circled: verde [giallo, blu; not rosso], arancione [rosso, giallo; not blu], viola [rosso, blu; not giallo]; then a picture outline (ranocchia, sole al tramonto, grappolo, pappagallo, farfalla) painted only with mixed colours. Prints: the pots carry a small sign (sole, mare, fragola, neve) so that the page works on a black and white printer. Tempera lavabile a dita with the CE mark for children under 3; hands washed; colours are not tasted. Adult says: «Che cosa succede se le due mani si stringono?» With real paint red and blue can turn brownish: use magenta-like red for viola, said on the adult page. | INF25.3.C2 INF25.5.O1 |
| it-theme-3 | K-799 | P | K:story-that-repeats (itp-carnevale) | Il vestito di Arlecchino | Listens to a story in which one sentence comes back, says it along, and colours the patches of the costume. | The story, our own retelling of a popular tale (no text of a printed author, nothing of Rodari’s poem): «È Carnevale. Tutti hanno un vestito, Arlecchino no. Arriva Sofia con una stoffa rossa: “Ecco la mia, è per te!” Arriva Omar con una stoffa gialla: “Ecco la mia, è per te!” Arriva Emma con una stoffa verde: “Ecco la mia, è per te!” Arriva Chen con una stoffa blu: “Ecco la mia, è per te!” La nonna cuce, cuce, cuce. Che vestito! Ha tutti i colori degli amici.» In print the speech stands in «…» inside a text without outer quotes. The children say the sentence that comes back. Level 1: Arlecchino in a white suit with 4 large patches, each with a coloured dot: colour in the order of the story as the adult reads (rosso, giallo, verde, blu); copies change the order of the colours and the four names. Level 2: four children with a patch each (colour dot): join in the order of the story by laying the cards 1 to 4 dots; then: who comes after Omar? circle one of two [Emma]; each copy asks after another child. Level 3: four pictures in order: Arlecchino senza vestito, gli amici con le stoffe, la nonna cuce, Arlecchino balla; then a new patch: draw the pattern of the piece you would give. Being without a costume is never laughed at. Arlecchino: suit of patches, black half mask, white hat; no stick. The needle is only in the hand of the nonna. Adult page: Arlecchino is a mask of the commedia dell’arte from Bergamo; the tale of the friends is told in schools and is younger than the mask. | INF25.4.C2 INF25.4.C3 |

## Sibling list

Every page is written new in Italian; the type gives only the form. »Lines« = the place in the source.

### Package PT1 (37 types)

| Type | Published in | Lesson (unit) | Line | Copies used | What stands on it | Five versions |
|---|---|---|---|---|---|---|
| K-149 | no, sv, fi, nl, fr | Il mio attaccapanni (itp-benvenuti) | src-1.txt:13 | 6+1 | A row of coat hooks, each with a picture; below the children’s cards with the same pictures; the child joins card and hook. Pictures with one clear Italian name: sole, barca, gatto, mela, casa, palla, fiore, pesce, stella, ombrello. L1: 3 hooks, 3 cards (sole, gatto, palla) in another order; L2: 4 and 4; L3: 5 hooks, two pictures look alike in colour (mela rossa, palla rossa) and one hook is empty: draw there the picture you would choose. Under each picture the word in STAMPATO MAIUSCOLO (SOLE, GATTO). Answer: same picture to same picture. The five copies of a level change the pictures. Adult says: «Dov’è il sole? Ecco il gancio del sole!» | in the note |
| K-140 | nl | L’armadio dei giochi: che cosa è fuori posto? (itp-benvenuti) | src-1.txt:14 | 6+1 | A toy shelf with three boards. On each board things of one kind, one thing is in the wrong place; the child circles it and says where it belongs. L1: two boards: palle (palla rossa, palla blu, palla gialla + 1 libro) [libro], libri (3 libri + 1 cucchiaio) [cucchiaio]; L2: three boards: macchinine + 1 bambola [bambola], peluche + 1 pentola [pentola], cubi + 1 scarpa [scarpa]; L3: two pictures of the same shelf, on the right two things have changed places (orsetto sotto, palla sopra): circle both; words sopra, sotto, in mezzo. Never one odd thing that could belong: no «bambola» among «peluche». Adult says: «Qui ci sono le palle. Che cosa ci fa un libro?» | L1 (odd thing): 1 palle + libro; libri + cucchiaio · 2 cubi + calza; matite + mela · 3 macchinine + spazzola; tazze + palla · 4 cappelli + cubo; libri + scarpa · 5 cucchiai + matita; palle + cappello. L2: 1 the line · 2 libri + tazza, palle + calza, cubi + mela · 3 tazze + scarpa, peluche + matita, macchinine + libro · 4 scarpe + palla, piatti + orsetto, matite + cucchiaio · 5 cappelli + piatto, palle + libro, cubi + spazzola. |
| K-770 | no, sv, fi, nl, de, fr, en | Il cerchio che diventa… (itp-questo-sono-io) | src-1.txt:31 | 6+1 | A sheet with one or more printed circles (line 2 mm, dark grey), nothing else; the child turns the sheet and draws. L1: one circle, 17 cm, in the middle; L2: two circles of 12 cm; L3: four circles of different size: «Fanne un disegno solo». Copies change number and place of the circles. No right answer: the answer page says «Ogni idea va bene» and shows four small examples (sole, faccia, ruota, fiore). The adult writes the child’s words on the back. Adult says: «Gira il foglio. Che cosa può diventare?» | in the note |
| K-130 | nl | Uno a te, uno a me (itp-amici) | src-1.txt:43 | 6+1 | Two plates, things to share; the child circles the plate that has too many, or draws lines. L1: two children (Sofia, Omar), 4 biscotti to share: join one after the other to the plates [2 and 2]; L2: three pairs of plates: 2 and 2 [uguale], 3 and 1 [on one plate too many: circle it], 3 and 3 [uguale]; L3: 6 fragole for 3 children: draw them on the plates [2 each], then a pair 4 and 2: which one do you move? [1 from the plate with 4]. Things: biscotto, fragola, cubo, pastello, conchiglia grande. Rest is never left over. Words: «uno a te, uno a me», «uguale», «di più». Real food only from the child’s own school snack, allergies checked. | 1 biscotti · 2 fragole · 3 cubi · 4 pastelli · 5 conchiglie grandi. L1 always 4 things for 2 children in versions 1, 3, 5 [2 and 2] and 2 things in versions 2 and 4 [1 and 1]. L2 pairs: 1 the line · 2 (1,1) (4,2: circle the 4) (2,2) · 3 (3,3) (1,3: circle the 3) (4,4) · 4 (2,2) (5,3: circle the 5) (1,1) · 5 (4,4) (2,1: circle the 2) (3,3). L3: 6 for 3 [2] in 1, 3, 5; 4 for 2 [2] in 2; 8 for 4 [2] in 4; the uneven pair 4 and 2 in all [move 1]. |
| K-082 | sv, nl | Un quadro grande di tutti (itp-amici) | src-1.txt:47 | 6+1 | The sheet plans a common painting. L1: three tools, colour the ring under the one you want to use today: pennello grosso, spugna, rullo (own choice, no right or wrong); L2: join tool and trace: pennello – striscia, spugna – macchia a buchi, mano – impronta, rullo – fascia larga; L3: a wide empty strip with four small tool pictures at the edge: draw your part of the picture, then say which tool made it. Traces are drawn large, in one colour each. Colours: tempera lavabile, no glitter, no small beads. Adult says: «Con che cosa dipingi oggi?» | The subject of the big picture changes: 1 un prato · 2 il mare · 3 la nostra città · 4 un arcobaleno · 5 il bosco in autunno. L1 tools: 1 pennello, spugna, rullo · 2 mano, pennello, spugna · 3 rullo, tappo largo, pennello · 4 spugna, mano, rullo · 5 foglia da stampare, pennello, spugna. L2 traces: the four of the line, in every version in another order; versions 4 and 5 replace the rullo by foglia – stampa di foglia. |
| K-984 | no, sv, fi, nl, de, fr | Il tavolo del raccolto (itp-frutta) | src-1.txt:59 | 6+1 | Table with fruit in rows; the child counts one kind and colours as many circles. L1: three rows, 1 to 3 things, 4 circles each; L2: three rows, 2 to 5 things, 5 circles; L3: two kinds mixed on the table (3 and 4; 5 and 3; 4 and 2; 2 and 5; 4 and 5): count each kind, colour. Fruit of the Italian autumn: mela, pera, grappolo d’uva (counted as one grappolo), melograno, fico, castagna only in the copies called bosco; copies with vegetables: zucca, cavolfiore, carota, finocchio. Numbers L1 rows (2,1,3) (3,2,1) (1,3,2) (2,3,1) (3,1,2); L2 (3,5,2) (4,2,5) (2,4,3) (5,3,4) (4,5,1). Plurals said to the child: mele, pere, grappoli, melograni, fichi, zucche, carote. Zucca is a fruit for the botanist and a vegetable in the kitchen: only on the adult page. | in the note |
| K-145 | no, sv, fi, nl, fr | Un fungo! Lo guardo e chiamo un grande (itp-bosco) | src-1.txt:76 | 6+1 | What to do when I see a mushroom. L1: two pictures: a child points at the mushroom and calls an adult [circle], a child reaches out to pick it; L2: three lines, circle one picture in each: guardo / tocco [guardo]; chiamo un grande / lo metto in tasca [chiamo un grande]; lavo le mani / metto le dita in bocca [lavo le mani]; L3: cut and glue three pictures in order: vedo il fungo e mi fermo – chiamo un grande – lavo le mani a casa. The child in the picture never has a mushroom in its hand or near its mouth in the right picture; no mushroom is called «buono» or «velenoso»: «Un bambino non può saperlo, un grande chiede a un esperto». Adult page: in Italy the ispettorato micologico of the ASL checks mushrooms free of charge. | The place and the child change: 1 bosco, Tommaso with the nonna · 2 prato, Aisha with the papà · 3 giardino della scuola, Chen with the maestra · 4 sentiero, Giulia with the zio · 5 parco, Omar with the mamma. The answers stay the same in all versions; the order of the pictures changes. |
| K-998 | no, sv, fi, nl, de, fr | La tombola del bosco (itp-bosco) | src-1.txt:77 | 6+1 | A card with pictures to find outdoors; the child marks what it sees, does not have to collect it. L1: 4 big fields: foglia gialla, pigna, sasso, uccello; L2: 6 fields: foglia rossa, corteccia, pigna, ghianda, formica, nuvola; L3: 8 fields and one empty for «una cosa che ho scelto io»: + ragnatela, erba, piuma (guardo e lascio lì). Five copies: parco, bosco, giardino della scuola, sotto un albero, vicino a un muro (muschio, lucertola, lumaca, crepa, foglia, sasso). No mushroom and no berry on the card. Nothing to answer: the key says «Va bene quello che avete trovato». Word: tombola, cartella. | in the note |
| K-164 | fr | Quale coda è più lunga? (itp-animali-del-bosco) | src-1.txt:89 | 6+1 | The child compares lengths with a paper strip (a strip to cut out stands at the foot of the page; an adult cuts it for the little ones). L1: two tails, clearly different: scoiattolo lunga, coniglio corta: circle the longer [scoiattolo]; L2: three tails drawn straight: volpe 14 cm, scoiattolo 10 cm, topo 6 cm: circle the longest [volpe], colour the tail that is the shortest [topo]; L3: three curved or slanted tails or branches: lay the strip, mark, compare: which is as long as the strip? [one only]. Differences at least 3 cm in L1 and L2, 2 cm in L3. The tails are «code di stoffa» of a costume box, so no true measures of animals are claimed. Words: più lunga, più corta, lunga uguale. | L1 longer / shorter: 1 scoiattolo / coniglio · 2 volpe / coniglio · 3 topo / coniglio · 4 gatto / coniglio · 5 volpe / orso (the tails are of the costume box). L2 lengths 14, 10, 6 cm: 1 volpe, scoiattolo, topo · 2 gatto, cane, coniglio · 3 scoiattolo, gatto, orso · 4 volpe, cane, coniglio · 5 cavallo, volpe, orso. L3: 1 code · 2 rametti · 3 nastri · 4 sciarpe · 5 corde. |
| K-985 | nl, de | Il mantello di Martino (itp-pioggia-e-vento) | src-1.txt:103 | 6+1 | Own retelling of the legend, said by the adult: «Fa freddo e piove. Martino arriva a cavallo. Ha un mantello rosso, grande e caldo. Un uomo per la strada trema di freddo. Martino si ferma, taglia il mantello in due e gliene dà metà. Adesso hanno caldo tutti e due.» Four pictures: 1 Martino a cavallo con il mantello intero, 2 l’uomo che trema, 3 il mantello diviso in due, 4 tutti e due coperti. L1: two pictures: who is cold? [the man without a cloak]; circle; L2: cut and glue 3 pictures in order (1, 3, 4); L3: 4 pictures in order, then draw something you can share. The sword is not seen: the cloak is shown already in two halves. The man is «un uomo che ha freddo», not «un barbone». Adult page: 11 November; in Alto Adige children walk with lanterns, in Venezia children go round with pots and there is a biscuit in the shape of a horseman; «Chi festeggia San Martino racconta». | One story, so the task turns instead: L1 question: 1 chi ha freddo? [l’uomo] · 2 chi ha il mantello intero? [Martino] · 3 quale mantello è diviso in due? [two halves] · 4 chi arriva a cavallo? [Martino] · 5 dove hanno caldo tutti e due? [picture 4]. L2: pictures 1, 3, 4 in 1 and 2; 2, 3, 4 in 3, 4 and 5; in another start order each time. L3: all four pictures in another start order; the last field: 1 divido la merenda disegnata · 2 presto un gioco · 3 presto la sciarpa · 4 divido la carta · 5 invento io. |
| K-989 | no, sv, fi, nl, de, fr | Stivali a due a due (itp-pioggia-e-vento) | src-1.txt:104 | 6+1 | Pairs of boots or gloves to join; colour and pattern decide. Odd copies stivali, even copies guanti. L1: 3 pairs, three colours (rosso, blu, giallo), plain; L2: 4 pairs, colours repeat, the pattern decides (righe, pallini, stelle, tinta unita); L3: 5 pairs, two colours and five patterns; count the pairs at the end [5 paia]. Left and right boot mirror each other. Each boot has only one partner. Words: un paio, due paia (the irregular plural is said by the adult), uguali, a righe, a pallini. | in the note |
| K-688 | no, nl, de, fr, en | C’è vento? Lo dice la girandola (itp-pioggia-e-vento) | src-1.txt:105 | 6+1 | Watching the wind with something light. L1: two pictures: la girandola gira / la girandola è ferma: which one shows wind? [gira, with the tree bent and the scarf flying]; L2: three pictures: niente vento (fumo dritto, bandierina giù), un po’ di vento (foglie si muovono), tanto vento (ombrello rovesciato): colour 0, 1 or 2 clouds; L3: strip of five days: each day the child draws a short or long tail on a kite: niente = no tail, poco = short, tanto = long; then which day had the most wind? (own observation). The flag is plain orange, no national flag. Adult says: «Il vento non si vede. Che cosa muove?» Rule: with strong wind we do not stay under trees. | What moves in the wind: 1 girandola · 2 bandierina arancione · 3 panni stesi · 4 aquilone (a kite in the hand of an adult) · 5 nastro sul ramo. L1: moves / hangs still. L2: the three steps with the same thing. L3: the strip of five days, each version with its own sign of the thing. |
| K-099 | sv, fi | Liscio o ruvido? Il tappeto dei piedi (itp-il-mio-corpo) | src-1.txt:120 | 6+1 | The child feels with hand or foot and marks. L1: two materials, large pictures: vetro della finestra – liscio, zerbino – ruvido: circle the rough one [zerbino]; L2: four things, colour a smooth or a wavy sign: piatto [liscio], corteccia [ruvido], cucchiaio [liscio], spazzola [ruvido]; L3: we test which shoe slides on the ramp: suola liscia slides far, suola a righe stops soon: circle the shoe for the wet pavement [suola a righe]; then draw one smooth and one rough thing of the section. Signs: a straight line = liscio, a zigzag = ruvido. Materials glued or taped to the floor, nothing sharp, nothing small. Words: liscio, ruvido, scivola. | L1 rough / smooth: 1 zerbino / vetro · 2 corteccia / piatto · 3 pigna / palla · 4 spazzola / specchio · 5 muro di sassi / piastrella. L2: 1 the line · 2 pigna, palla, zerbino, bicchiere [ruvido pigna, zerbino] · 3 specchio, corteccia, foglio, rete [ruvido corteccia, rete] · 4 piastrella, spazzola, mela, sacco di iuta [ruvido spazzola, sacco] · 5 cucchiaio, muro di sassi, piatto, zerbino [ruvido muro, zerbino]. |
| K-003 | fr | Il burattino che si piega (itp-il-mio-corpo); La danza del burattino (itp-musica) | src-1.txt:122; src-3.txt:16 | 6+1; 7+2 | A jointed figure of card: body and limbs joined with brass fasteners (put in and closed only by the adult; for 3-year-olds the figure is ready). L1: three poses drawn; the child shows them with its own body and circles the one who sits down: in piedi, seduto, braccia in alto [seduto]; L2: cut out body, two arms, two legs along thick lines and lay them in the right place on the body (a dotted outline); L3: body and eight pieces (braccio in due parti, gamba in due parti): join the circles of the same colour, then make the pose of the picture card. Joints named: spalla, gomito, anca, ginocchio. The figure wears a plain T-shirt, one half of the copies with skin and hair of different tones. Fasteners counted by the adult before and after. // Second lesson on K-003 (copies 7 and 2 of the same type): the figure of this package with other poses: L1 circle the one who stands on one leg of three (in piedi su un piede, seduto, sdraiato); L2 the figure in dancing clothes, arms up and one knee bent. The bank of K-003 therefore holds at least five poses for each level. | in the note |
| K-089 | fr | Vicino, dietro, in mezzo ai miei amici (itp-il-mio-corpo) | src-1.txt:123 | 6+1 | Position between people. L1: three children and a bench: who sits next to Emma? circle [the child beside her]; words vicino a, lontano da; L2: a row of three: who stands in mezzo? [Omar], who stands dietro all’albero? [Aisha]; L3: a child seen from the back with a red ribbon on its right wrist: colour what stands a destra (palla) and circle what stands a sinistra (secchiello): the child on the page looks in the same direction as the child in front of the sheet. L1 and L2 use no left and right. The five copies change the persons and the place: panchina, tavolo, cerchio, autobus, albero. Adult says: «Chi è vicino a te adesso?» | in the note |
| K-103 | sv, fi, nl, fr | I giochi sono di tutti (itp-diritti) | src-1.txt:137 | 6+1 | Toys, colours and jobs belong to everybody. L1: four toys (bambola, camion, pentola, palla): who may play? colour the circle under every toy [all four]; L2: the adult says a sentence, the child circles pollice in su or pollice in giù: «I maschi possono cullare una bambola» [su], «Le femmine possono guidare il trattore» [su], «Solo le femmine possono ballare» [giù], «Tutti possono piangere» [su]; L3: four children and what they like: draw yourself with a toy you like. Persons in turned roles: papà con il ferro da stiro, meccanica, maestro, bambina con il casco da cantiere, bambino con la bambola. No pink or blue code on the page. | L1 toys: 1 bambola, camion, pentola, palla · 2 passeggino, trattore, corona, cubi · 3 scopa, macchinina, collana di carta, martello di legno · 4 tutù, casco, orsetto, treno · 5 borsa, dinosauro, ferro da stiro giocattolo, pallone [always all four]. L2 false sentence: 1 ballare · 2 «Solo i maschi possono guidare il camion» · 3 «Solo le femmine possono cucinare» · 4 «I maschi non piangono» · 5 «Solo i maschi giocano a pallone»; the three true sentences say the opposite of the false ones of the other versions. |
| K-969 | no, sv, fi, nl, de, fr | Apparecchiamo: ce n’è per tutti? (itp-la-mia-casa) | src-1.txt:149 | 6+1 | One thing for each child at the table. L1: 3 children, two trays: 3 bicchieri / 2 bicchieri: circle the tray that is enough [3]; L2: 4 children: three trays to judge: 4 cucchiai [bastano], 3 tovaglioli [ne manca 1], 4 fette di mela [bastano]; L3: table with 5 chairs: draw what is missing: piatti 5 there, bicchieri 3 there [draw 2], cucchiai 4 there [draw 1]. Words: ce n’è per tutti, ne manca uno, bastano. Food shown: pane, fette di mela, acqua; the adult checks allergies; the cups are without a mark. Order said by the adult: prima la tovaglia, poi i piatti, poi i bicchieri. | L1 enough / not enough: 1 bicchieri 3 / 2 · 2 piatti 3 / 1 · 3 cucchiai 2 children 2 / 1 · 4 tovaglioli 3 / 2 · 5 pane, 2 children, 2 fette / 1 fetta. L2, 4 children: 1 the line · 2 4 piatti [bastano], 2 bicchieri [ne mancano 2], 4 cucchiai · 3 3 forchette [ne manca 1], 4 tovaglioli, 4 bicchieri · 4 4 mele, 4 piatti, 3 cucchiai [ne manca 1] · 5 4 sedie, 2 piatti [ne mancano 2], 4 bicchieri. L3, 5 chairs, there / to draw: 1 the line · 2 piatti 4/1, bicchieri 5/0, cucchiai 3/2 · 3 piatti 3/2, bicchieri 4/1, cucchiai 5/0 · 4 piatti 5/0, bicchieri 4/1, forchette 3/2 · 5 piatti 4/1, bicchieri 3/2, tovaglioli 5/0. |
| K-305 | nl | Nella casa nuova: che cosa viene con me? (itp-la-mia-casa) | src-1.txt:151 | 6+1 | Mini story said by the adult: «Ginevra cambia casa. Mette nello scatolone l’orsetto, il cuscino e la sua tazza. La casa nuova è vuota. Poi arriva l’orsetto: adesso è casa.» L1: what goes into the box? orsetto [yes], albero del giardino [no]; circle; L2: six things: circle four that come along: orsetto, cuscino, lampada, tazza; not finestra, not albero; L3: three pictures in order: stanza piena, scatoloni sul camion, casa nuova con l’orsetto sul letto; then draw what you would take first. The mood is calm; no reason for the move is told. Adult page: a child in the group may have just moved, or may not have wanted to: listen first. | Child and favourite thing: 1 Ginevra, orsetto · 2 Youssef, coperta · 3 Emma, libro · 4 Andrei, macchinina · 5 Blessing, bambola. L1 stays behind: 1 albero · 2 porta · 3 finestra · 4 tetto · 5 giardino. L2: the four of the line with the favourite thing of the version in place of the orsetto; what stays: two of finestra, albero, tetto, porta. |
| K-106 | nl | Costruisco una casa: prima, poi, alla fine (itp-la-mia-casa) | src-1.txt:153 | 6+1 | Building cards with wooden blocks (large blocks of at least 5 cm). L1: two pictures: which came first? due cubi / due cubi con il tetto [due cubi]; then build it; L2: three pictures of a house growing: 1 two blocks side by side, 2 a long block across, 3 the triangle on top: put 1, 2, 3 or cut and glue; build; L3: four pictures: a house with door gap and chimney; one picture shows a block in another place: find it [the triangle upside down], then build. Colours of the blocks: rosso, blu, giallo, verde, the same in all pictures of a row. Words: sotto, sopra, accanto, il tetto. No numbers to write for 3 years: the child lays the picture cards in a row. | What is built: 1 casa · 2 torre con il tetto · 3 ponte · 4 letto dell’orso · 5 cancello. L1: two blocks / the same two with the last piece on top. L2: three steps, each one block more. L3: four steps and the fourth picture again with one block in another place [the changed block is circled]. |
| K-997 | no, sv, fi, nl, de, fr | Mi vedono anche al buio (itp-luce-e-buio) | src-2.txt:15 | 6+1 | Being seen in the dark. L1: two children on a dark pavement, hand in hand with an adult: giacca scura / giubbino con strisce riflettenti: whom does the driver see first? [giubbino]; L2: six things: circle the three that shine when a light falls on them: giubbino riflettente, fascia riflettente, catarifrangente dello zaino; not guanti neri, not cappello blu, not sciarpa grigia; L3: a child in dark clothes: draw what shines on arms, back and bag. The page is dark blue in the lower half, the reflective stripes are light yellow-grey. Always an adult beside the child; say «Do la mano e mi faccio vedere». No child is alone in the street. | L1: 1 giubbino con strisce / giacca scura · 2 zaino con catarifrangente / zaino scuro · 3 fascia al braccio / manica scura · 4 cappello con striscia / cappello nero · 5 passeggino con strisce / passeggino scuro [always the first]. L2: three that shine out of: giubbino, fascia, catarifrangente, strisce sulle scarpe, adesivo riflettente sul casco; three that do not out of: guanti neri, cappello blu, sciarpa grigia, stivali marroni, zaino verde scuro; another mixture in each version. |
| K-085 | no, sv, fi, da | Il teatro delle ombre: prima, poi (itp-luce-e-buio) | src-2.txt:16 | 6+1 | A little shadow play in pictures. Story said by the adult: «Il gatto cammina. Trova una palla. La palla rotola via. Il gatto corre dietro.» L1: two pictures: which comes first? gatto da solo, gatto con la palla [gatto da solo]; L2: three pictures in order: gatto, gatto e palla, palla che rotola e gatto che corre; cut and glue; L3: four frames, the last is empty: draw how it ends, then play it behind the sheet. The figures are black silhouettes on a light yellow screen; at the edge the shapes gatto and palla large enough to cut out (at least 9 cm); the adult glues them on a stick with a round end. Lamp stands behind the adult, out of reach. | Little plays: 1 il gatto e la palla · 2 il topo trova il formaggio, lo porta via, lo divide con un amico · 3 l’uccellino si posa, canta, vola via · 4 il coniglio salta, trova una carota, la mangia · 5 la lumaca cammina, piove, è contenta e balla. L1: figure alone / figure with the thing. L2 and L3 as in the line, with the play of the version. |
| K-189 | nl | La lista per i biscotti (itp-aspettando-natale) | src-2.txt:27 | 6+1 | A shopping list in pictures. L1: list of two pictures (farina, uova) and a table with four things (farina, uova, sapone, scarpa): circle what is on the list [farina, uova]; L2: list of three (farina, burro, zucchero): what is missing in the basket where farina and zucchero lie? [burro]; L3: an empty list with four lines: draw or scribble your own list for a soup; the adult writes the word beside it. Beside each picture the word in STAMPATO MAIUSCOLO: FARINA, UOVA, BURRO, ZUCCHERO, LATTE. Packages without brand. «Ogni segno va bene: disegni, lettere, righe.» | Lists: 1 biscotti: farina, uova; L2 + burro, zucchero as in the line · 2 macedonia: mele, banane; L2 mele, banane, pere [missing: pere] · 3 pizza: farina, pomodoro; L2 farina, pomodoro, mozzarella [missing: mozzarella] · 4 colazione: pane, latte; L2 pane, latte, marmellata [missing: marmellata] · 5 minestra: carote, patate; L2 carote, patate, zucchine [missing: zucchine]. Beside them in L1 two things nobody eats: sapone, scarpa / spugna, calza / martello, libro / pettine, palla / forbici, cappello. |
| K-987 | no, sv, fi, nl, de, fr | I biscotti: prima, poi, alla fine (itp-aspettando-natale) | src-2.txt:29 | 6+1 | Making biscuits in pictures: 1 lavo le mani, 2 impasto, 3 taglio le forme, 4 l’adulto mette nel forno, 5 mangiamo. L1: two pictures: what comes first? impasto / biscotti pronti [impasto]; L2: cut and glue three: impasto – taglio le forme – mangiamo; L3: four in order (2, 3, 4, 5) and one that does not belong: lavo i denti. The hot oven is opened by an adult with oven gloves, the child stands behind a line on the floor. Raw dough with egg is not tasted: a child in the picture licks no spoon. Words: prima, poi, alla fine, impasto, stampino, forno. Even copies: pane instead of biscotti (impasto, pagnotta, forno, fetta). | in the note |
| K-155 | no, sv, fi, nl, fr | Giro giro tondo in quattro figure (itp-feste) | src-2.txt:40 | 6+1 | The traditional rhyme «Giro giro tondo, / casca il mondo, / casca la terra, / tutti giù per terra!» (exactly these words). Four pictures: 1 bambini in cerchio mano nella mano (giro tondo), 2 il cerchio traballa, le braccia in alto (casca il mondo), 3 il cerchio si piega sulle ginocchia (casca la terra), 4 tutti seduti per terra che ridono. L1: two pictures (1 and 4): what comes at the end? [4]; cut, glue in two boxes; L2: three pictures (1, 2, 4) in order; L3: four in order, then draw what your circle does next. In the circle children of different skin tones, one with a walking frame, one sitting in a wheelchair who raises its arms at the end. Sitting down softly, nobody falls on another. | The task turns, the rhyme stays: L1: 1 what comes at the end? [4] · 2 what comes first? [1] · 3 where are all sitting? [4] · 4 where do they hold hands and walk round? [1] · 5 where are the arms high? [2], always two pictures. L2: pictures 1, 2, 4 in 1, 3, 5; 1, 3, 4 in 2, 4. L3: another start order each time; the children, their clothes and the place change: cortile, aula, prato, palestra, spiaggia. |
| K-190 | nl, da | Un messaggio per te (itp-feste) | src-2.txt:44 | 6+1 | A message with signs. L1: a card with a heart and a sun printed: colour the one you want to send and make your own sign below [own choice]; L2: three signs to choose from (cuore, sole, mano che saluta) and a line for scribbles or letters: «Che cosa dice il tuo messaggio?» the adult writes it on the back; L3: an envelope and a card: draw the message with three signs and a first letter of the name, colour the stamp. Receiver is free: a friend, someone at home, the cook, the bus driver: the page prints PER … and leaves the line empty. No «mamma» or «papà» printed. The page can be used again on 19 March and in May. | Signs of the card: 1 cuore, sole · 2 stella, fiore · 3 mano, arcobaleno · 4 gatto che sorride, luna · 5 mongolfiera, foglia; L2 adds the third sign mano che saluta (in version 3: cuore). The stamp of L3: 1 uccello · 2 barca · 3 fiore · 4 casa · 5 farfalla. |
| K-144 | no, sv, fi, nl, fr | Smontiamo l’albero (itp-befana) | src-2.txt:55 | 6+1 | The decorations go back into the box; the child crosses out on the tree what already lies in the box and sees what is left. L1: tree with 3 things (stella, campana, palla grande), 1 in the box: colour what is still on the tree [2 left]; L2: 5 on the tree, 2 in the box [3 left]; L3: 8 on the tree, 3 kinds, 4 in the box [4 left: how many of each kind?]. Things: stella, campana, palla, nastro, cuore. Copies change numbers: L1 (3,1) (3,2) (4,1) (4,2) (2,1); L2 (5,2) (5,3) (4,2) (6,2) (6,3); L3 (8,4) (8,3) (9,4) (7,3) (7,4). Decorations of felt, paper and wood, nothing of glass. Words: ne tolgo una, ne restano. For children without a tree at home: «l’albero della nostra scuola». | in the note |
| K-613 | sv | Coloro il giorno di oggi (itp-befana) | src-2.txt:56 | 6+1 | The week as a strip that is coloured day by day. L1: one strip of 7 large fields, lunedì to domenica, each with a small picture of the section (cerchio, pittura, giardino, musica, cucina, casa, casa) and the name in STAMPATO MAIUSCOLO: colour the field of today, every day one more [own use]; L2: the same strip: colour the five days of school yellow and the two days at home blue [lunedì to venerdì; sabato, domenica]; then point: what comes after lunedì? [martedì]; L3: a month without name and dates (6 rows of 7 empty fields, the names of the days on top): the adult writes the dates, the child colours one field each day and a star on a birthday. Five copies change the pictures and the frame colour. A school that is open on Saturday or has another free day changes the colours by hand: said on the adult page. Days are written small in Italian: lunedì, martedì, mercoledì, giovedì, venerdì, sabato, domenica. | in the note |
| K-976 | no, sv, fi, nl, de, fr | Si aggiusta! (itp-befana) | src-2.txt:58 | 6+1 | Repair instead of throwing away. L1: join the broken thing and what helps, two pairs: libro strappato – scotch, orsetto scucito – ago e filo (in the hand of an adult); L2: four pairs: libro – scotch, orsetto – ago e filo, camion senza ruota – cacciavite (adult), scatola aperta – colla; L3: three pictures in order: orsetto rotto, il nonno lo cuce, orsetto abbracciato; then draw a toy you would like to mend. The two grown-ups who mend: a man sews, a woman uses the screwdriver. Needle, screwdriver never in a child’s hand. Words: rotto, si aggiusta, come nuovo. | L1 pairs: 1 libro strappato – scotch, orsetto scucito – ago e filo · 2 vaso di carta rotto – colla, calza bucata – ago e filo · 3 bottone staccato – ago e filo, scatola aperta – scotch · 4 camion senza ruota – cacciavite, disegno strappato – scotch · 5 collana di carta rotta – colla, cuscino scucito – ago e filo. L2 takes the two pairs of its version and two of the next one, never the same helper twice in the joining: scotch, ago e filo, colla, cacciavite. L3: orsetto, camion, libro, cuscino, sedia. |
| K-128 | nl | Guanti e bambini: di più, di meno, uguale (itp-inverno) | src-2.txt:70 | 6+1 | More, fewer, the same; pairing by lines first, counting after. L1: two rows of big things opposite each other: 3 cappelli, 2 pupazzi di neve: join one to one: what is left over? [1 cappello]: circle the row with more [cappelli]; L2: rows of different length: 4 guanti close together, 4 sciarpe far apart: is it uguale? [sì], 5 slitte and 3 bambini [di più: slitte]; L3: the bear says «Qui ce ne sono di più!» about the longer row with 4 against the shorter row with 5: thumb up or down [giù]; then a row of 6 and 6 [uguale]. Bear is a hand puppet: children correct the bear, not each other. Words: di più, di meno, uguale. | L1 rows (more circled): 1 cappelli 3, pupazzi 2 · 2 slitte 2, bambini 3 [bambini] · 3 tazze 4, piattini 3 [tazze] · 4 uccellini 2, casette 4 [casette] · 5 stivali piccoli 3, calze 1 [stivali]. L2: the equal pair 4 and 4, 3 and 3, 5 and 5, 2 and 2, 4 and 4; the unequal pair 5/3, 2/4, 3/5, 5/4, 3/1. L3: short row with more: 5 against 4, 4 against 3, 6 against 5, 5 against 4, 4 against 3 [giù always]; equal rows 6, 5, 4, 6, 5. |
| K-990 | no, sv, fi, nl, de, fr | Chi è passato di qui? (itp-inverno) | src-2.txt:72 | 6+1 | Tracks to match with who left them; ground = mud (odd copies, brown) or snow (even copies, light grey-white). L1: 3 tracks: uccello (three toes forward, one back), stivale (sole with lines), cane (pad and four toes with claws); L2: 4: + gatto (pad and four toes without claws); L3: 5: + capriolo (two halves of a hoof), and one row of tracks that changes: walking, then standing still. The child joins with a line; answers: each to its owner. Tracks drawn large, 5 cm at least, one print of the foot that the owner in the picture lifts. Words: impronta, zampa, zoccolo, suola. Adult page: the difference between cat and dog is the claws. | in the note |
| K-101 | sv, fi | Fuori con ogni tempo: come mi muovo? (itp-inverno) | src-2.txt:73 | 6+1 | Movement cards for outdoors. L1: two cards: freddo – marcio e batto le mani, pioggia – salto nella pozzanghera: join weather and movement; colour the ring when done; L2: four cards: sole – cammino all’ombra in punta di piedi, vento – corro con il nastro, pioggia – salto nella pozzanghera con gli stivali, freddo – marcio; L3: choose three cards, put them in a row, do them, then draw the one you liked best. Every child in the right clothes; sun with hat and water; no storm and no lightning on the page (with lightning we stay inside: said by the adult). One child moves in a wheelchair with the ribbon. | L1 pairs: 1 freddo – marcio, pioggia – salto · 2 vento – corro con il nastro, sole – cammino all’ombra · 3 neve – passi grandi da orso, pioggia – salto · 4 freddo – batto le mani, vento – corro con il nastro · 5 sole – cammino all’ombra, neve – passi grandi da orso. L2: four of the five weathers, another one missing each time. Neve: «se c’è». |
| K-934 | no, sv, fi, de, da | Ascolto e faccio: prima questo, poi quello (itp-faccio-da-solo) | src-2.txt:83 | 6+1 | Two or three spoken steps. L1: one step: «Metti il cappello all’orso»: circle the right one of two bears [with hat]; L2: two steps: «Prima il cappello, poi la sciarpa»: circle the row that shows it in this order [cappello, sciarpa] and not the other way round; L3: three steps: «Prima gli stivali, poi la giacca, alla fine il cappello»: number or lay the three pictures. Bear as model; five copies change the clothes: cappello, sciarpa, guanti, stivali, giacca, calze. The adult says the sentence twice, never faster. Words: prima, poi, alla fine. | in the note |
| K-131 | nl | Piccolo, medio, grande: di chi è? (itp-faccio-da-solo) | src-2.txt:85 | 6+1 | Things grow with their owner. L1: two owners (bambolotto small, bambina bigger) and two scarves: join [small to small, big to big]; L2: three owners: bambola, bambino, adulto and three pairs of shoes; join by size; L3: three owners with shoes, hat and jacket: one thing in each column has the wrong size: circle it [the giant hat on the doll, the tiny shoes at the adult, the tiny jacket at the child]. Sizes clearly different (4 cm, 7 cm, 11 cm). Words: piccolo, medio, grande, troppo grande, troppo piccolo, giusto. | Things of L1 / L2 / L3 columns: 1 sciarpe / scarpe / scarpe, cappello, giacca · 2 cappelli / guanti / guanti, sciarpa, cappello · 3 tazze / letti / letto, sedia, tazza · 4 scarpe / giacche / giacca, stivali, cappello · 5 sedie / ombrelli / ombrello, stivali, mantella. Owners in turn: 1 bambolotto, bambina, papà · 2 orsetto, bambino, mamma · 3 topo, gatto, orso · 4 bambola, bambino, nonno · 5 orsetto, bambina, zia. |
| K-991 | no, sv, fi, nl, de, fr | Prima le calze, poi le scarpe (itp-faccio-da-solo) | src-2.txt:86 | 6+1 | What goes on first. L1: rows of two pictures, circle what goes on first: calze / scarpe [calze]; maglietta / giacca [maglietta]; pantaloni / stivali [pantaloni]; mutande / pantaloni [mutande]; giacca / guanti [giacca]; two rows per sheet; L2: cut and glue three in order, only chains with one possible order: maglietta – maglione – giacca; mutande – pantaloni – stivali; maglietta – giacca – guanti; mutande – pantaloni – scarpe; maglia – cappotto – guanti; L3: four in order: maglietta – maglione – giacca – guanti. Hat and scarf are not used in any order: they fit at several moments. Words: prima, poi, sotto, sopra. | in the note |
| K-945 | no, sv, fi, nl, de, da | Il pettirosso: ascolto e scopro (itp-uccellini) | src-2.txt:99 | 6+1 | A true text of three sentences read by the adult: «Il pettirosso è piccolo. Ha il petto arancione. D’inverno cerca da mangiare vicino alle case.» L1: which one is the pettirosso? circle one of two: pettirosso, merlo [pettirosso]; L2: two questions with two pictures each: how is its breast? arancione / verde [arancione]; is it large or small? grande come un’oca / piccolo come un pugno [piccolo]; L3: longer text with two more sentences: «Mangia insetti, vermi e bacche. Canta anche quando fa freddo.» three questions: what does it eat? circle two of four: verme, bacca / gelato, foglio [verme, bacca]; where is it in winter? vicino alla casa; then draw it. The Italian name says petto rosso, the breast is orange-red: say so on the adult page. Read by an adult; no text for the child. | One bird in each version, sentences of the same kind, facts compared at lipu.it before printing: 1 pettirosso (petto arancione) / merlo · 2 merlo maschio (nero, becco giallo-arancione; cerca vermi e bacche per terra) / pettirosso · 3 cinciallegra (petto giallo con una riga nera, testa nera, guance bianche; mangia insetti e semi) / passero · 4 passero (marrone, saltella, vive vicino alle case; mangia semi) / merlo · 5 cornacchia grigia (grigia con testa e ali nere; mangia quasi tutto) / cinciallegra. L2 and L3 ask the same three things: colour, size, what it eats (wrong ones: gelato, foglio). |
| K-150 | no, sv, fi, nl, fr | Alla mangiatoia: dove ce ne sono di più? (itp-uccellini) | src-2.txt:100 | 6+1 | Bird tables with birds to count and compare. L1: two tables, 1 and 3 [3]; 2 and 4; 1 and 4; 2 and 5; 3 and 1: circle the one with more; L2: two tables, 3 and 5; 4 and 2; 5 and 4; 2 and 4; 4 and 5: colour one circle for each bird, circle the table with more; L3: three tables, 4, 6, 5 [6] etc. Birds: pettirosso (petto arancione), merlo (nero, becco giallo), cinciallegra (petto giallo con riga nera, testa nera, guance bianche), passero (marrone). In L1 one kind only. Birds sit well apart, none hidden. Words: di più, di meno; «gli uccellini alla mangiatoia». | in the note |
| K-215 | nl | Ali e braccia, becco e bocca (itp-uccellini) | src-2.txt:101 | 6+1 | Which part does the same work? L1: two questions, two pictures each: which part helps the bird to eat? becco / coda [becco]; which helps you to eat? bocca / piede [bocca]; L2: join three: becco – bocca (mangiare), zampe – gambe (camminare), occhi – occhi (guardare); L3: which animal has it? join: ali – pettirosso, pinne – pesce, quattro zampe – gatto; and what do I have? circle on the child: due gambe, due braccia; then draw yourself with wings «per finta». Animals: pettirosso, gatto, pesce, cane, oca. Words: ali, becco, zampe, piume. | L1: 1 becco (mangiare) · 2 ali (volare) / becco · 3 occhi (guardare) / zampe · 4 zampe (camminare) / becco · 5 orecchie of the cat (ascoltare) / coda, each with the matching part of the child: bocca, –, occhi, gambe, orecchie; version 2 asks for the child: do I have wings? no: circle le braccia. L2 and L3: animals of the version: pettirosso, oca, gufo, cane, gatto. |

### Package PT2 (39 types)

| Type | Published in | Lesson (unit) | Line | Copies used | What stands on it | Five versions |
|---|---|---|---|---|---|---|
| K-993 | nl, de | Le parole di Carnevale (itp-carnevale) | src-2.txt:115 | 6+1 | Word cards to cut out and join. Eight words with one clear picture: maschera, coriandoli, stelle filanti, costume, tamburo, trombetta, carro, chiacchiere. L1: 3 cards and 3 shadows: join (maschera, tamburo, trombetta); L2: 4 pairs of cards for memory: maschera, coriandoli, trombetta, costume; L3: 6 cards with the word in STAMPATO MAIUSCOLO below: which one do you eat? [chiacchiere] which ones make a noise? [tamburo, trombetta]. Adult page: the sweet has many names: chiacchiere, frappe, cenci, bugie, crostoli. Arlecchino is known by his costume of coloured patches; no other mask of the regions is named here (class 1 does that). | The eight words stay; each version puts other three (L1), four (L2), six (L3) on the page: 1 the line · 2 maschera, carro, stelle filanti; + chiacchiere · 3 costume, tamburo, coriandoli; + maschera · 4 trombetta, carro, maschera; + stelle filanti · 5 chiacchiere, costume, tamburo; + carro. L3 questions: which one do you eat? which ones make a noise? which one do you wear? [maschera, costume]; only cards that are on the page are asked for. |
| K-992 | no, fi, nl, de, fr | Una maschera uguale dalle due parti (itp-carnevale) | src-2.txt:116 | 6+1 | Half a mask, the other half is completed. L1: both halves have the same three shapes, the left is coloured: colour the right the same (rosso, giallo, blu); L2: the left half has shapes (cerchio, triangolo, stella), the right the empty outline: draw the same shapes on the other side, dotted help for one; L3: half of the mask is missing: draw it (dotted line of the middle, grid of light points). Shapes: cerchio, triangolo, quadrato, stella, goccia. Five masks: farfalla, gatto, gufo, leone, maschera semplice. Eyes are on both halves. Words: uguale, da questa parte, dall’altra parte. The mask is a picture, not to be cut out with a small elastic. | 1 farfalla · 2 gatto · 3 gufo · 4 leone · 5 maschera semplice. Shapes of L1 and L2: 1 cerchio, goccia, stella · 2 triangolo, cerchio, quadrato · 3 cerchio, goccia, triangolo · 4 triangolo, stella, cerchio · 5 quadrato, stella, goccia. |
| K-192 | nl | Per finta o davvero? (itp-carnevale) | src-2.txt:117 | 6+1 | Can it really happen? L1: two pictures: un gatto che beve / un gatto che guida la macchina: which is only per finta? [guida]; L2: four pictures, colour the star under what is per finta: pesce che vola in cielo con le ali [finta], bambino che salta [davvero], casa che cammina [finta], uccello che canta [davvero]; L3: three sentences spoken by the adult: «Un cavallo parla» [finta], «Una bambina si traveste da cavallo» [davvero], «La luna scende a merenda» [finta]; then draw something that exists only per finta. No Babbo Natale, no Befana, no figures of faith on the page: families decide about these. Words: per finta, davvero. | L1 per finta / davvero: 1 gatto che guida / gatto che beve · 2 mucca che vola / mucca che mangia l’erba · 3 albero che cammina / albero con le mele · 4 pesce in bicicletta / pesce nel mare · 5 orso che telefona / orso nel bosco. L2 and L3: the line and four mixtures of these ten pictures, two and two; spoken sentences of L3: one possible thing with a costume in every version. |
| K-054 | fi, fr | Si vede attraverso? (itp-colori) | src-2.txt:131 | 6+1 | Can I see through it? L1: two materials held before a cat picture: vetro della finestra [you see the cat], cartone [you do not]: circle where you see the cat; L2: four things to two boxes, eye open / eye closed: bicchiere di plastica trasparente [open], libro [closed], pellicola [open], asciugamano [closed]; L3: third group «un po’»: carta velina and carta da forno: colour half an eye; six things: vetro, cartone, carta velina, coperta, bottiglia trasparente, foglio di alluminio [vetro, bottiglia yes; velina a little; cartone, coperta, alluminio no]. Pictures show the cat behind the material: whole, pale, or not at all. Plastic film and bags are handled only by the adult, never over a face. Words: si vede, si vede un po’, non si vede. | L1 [you see the cat] / not: 1 vetro della finestra / cartone · 2 bottiglia trasparente / libro · 3 bicchiere di plastica trasparente / asciugamano · 4 scatola di plastica trasparente / coperta · 5 lente grande / piatto. L2: two and two of the same ten. L3: the six of the line; the «un po’» group changes: carta velina, carta da forno, tenda sottile, velo, foglio di carta davanti alla finestra. Behind the material: 1 gatto · 2 fiore · 3 orsetto · 4 macchinina · 5 palla. |
| K-193 | nl, da | L’anatroccolo: come sta adesso? (itp-emozioni) | src-2.txt:142 | 6+1 | Own story read by the adult: «L’anatroccolo nuota dietro la mamma. Poi si ferma a guardare una libellula. La mamma non c’è più! Cerca, cerca… Qua, qua! Eccola tra le canne.» L1: two faces: how does he feel at the end? contento / triste [contento]; L2: three moments, one face each: guarda la libellula [curioso, contento], la mamma non c’è [spaventato], ecco la mamma [contento]; two faces to choose from in every row, the wrong one clearly wrong; L3: four moments, then the child draws the face of the mother when she sees him, and says when it felt like this. Faces of the duckling are easy to read: beak, eyes, wings. Words: contento, triste, spaventato, arrabbiato. | Small stories of the same build (happy, lost or in trouble, happy again): 1 l’anatroccolo · 2 il gattino sale sull’albero basso, non sa scendere, il nonno lo prende in braccio · 3 il cagnolino perde la palla nel cespuglio, la cerca, la ritrova · 4 il coniglietto resta indietro nell’erba alta, chiama, la sorella torna · 5 l’orsetto fa una torre, la torre cade, la rifà con un amico [contento, arrabbiato, contento]. Faces in the middle: 1 spaventato · 2 spaventato · 3 triste · 4 spaventato · 5 arrabbiato; the wrong face beside it is always contento, in the first and last row triste. |
| K-931 | no, fi, nl, de, da | Mi sento… perché… (itp-emozioni) | src-2.txt:143 | 6+1 | Sentence with perché. L1: the adult reads, the child circles one of two faces: «Sono contenta perché gioco con te» [contenta], «Sono triste perché il mio disegno si è strappato» [triste]; L2: three sentences and four faces (contento, triste, arrabbiato, spaventato): colour the dot under the right one: «Mi sento arrabbiato perché la torre è caduta» [arrabbiato], «Ho paura perché il tuono è forte» [spaventato], «Sono contento perché è arrivato il nonno» [contento]; L3: join the feeling with its reason, then complete «Mi sento … perché …» spoken; the adult writes. Boys and girls in every role. Every feeling a child names for itself is right: no answer is given for its own sentence. | L1 sentences: 1 gioco con te / il disegno si è strappato · 2 mi leggi un libro / il mio amico è malato · 3 andiamo al parco / ho perso l’orsetto · 4 è arrivata la zia / piove e la gita non si fa · 5 ho finito la torre / la mamma parte per un giorno [contento/a / triste]. L2: angry: la torre è caduta · qualcuno ha preso il mio posto · mi hanno strappato il foglio · non mi lasciano finire · la palla me l’hanno tolta; afraid: il tuono · il cane abbaia forte · è buio · il rumore dell’aspirapolvere · l’acqua è alta; happy: one of L1 of the next version. |
| K-872 | nl, de, fr, en | La stessa cosa, due emozioni (itp-emozioni) | src-2.txt:145 | 6+1 | The same thing happens to two children, each feels something else. L1: un cane si avvicina: Lorenzo è contento, Aurora ha paura: join child and face, the picture of the body tells it (arms open; hiding behind the adult); L2: two scenes: si spegne la luce (Youssef ha paura, Emma ride) and la torre cade (Mattia ride, Giulia si arrabbia): choose the face for each; then what helps the frightened one? due figure: dare la mano [yes], ridere di lui [no]; L3: three helps to three children: chi ha paura – dare la mano, chi è arrabbiato – stare vicino e aspettare, chi è triste – un abbraccio se lo vuole; draw what helps you. Words: contento, spaventato, arrabbiato, triste, «Vuoi…?». | L1 one glad, one afraid: 1 un cane si avvicina · 2 l’onda arriva ai piedi · 3 suona la banda · 4 l’altalena va in alto · 5 arriva una persona in maschera. L2: 1 the line · 2 si gonfia un palloncino; cade il succo · 3 il temporale; il puzzle si rompe · 4 lo scivolo alto; il castello di sabbia crolla · 5 il buio; il disegno si bagna. The body tells the feeling in every picture; what helps: dare la mano, stare vicino, un abbraccio se lo vuole [yes]; ridere, scappare via [no]. |
| K-219 | nl | Fermo come una statua! (itp-emozioni) | src-2.txt:147 | 6+1 | Stop, think, do as a game with three signs: mano aperta (mi fermo), testa con un fumetto (penso), piedi che camminano (faccio). L1: which child has stopped? two pictures: corre / sta fermo come una statua [fermo]; L2: put the three signs in order: mi fermo, penso, faccio; a scene: Edoardo wants the ball Amir has: what does he do? chiede [yes], spinge [no]; L3: two scenes with two endings each: la fila per lo scivolo: aspetta / passa davanti [aspetta]; il castello rovesciato: chiama la maestra / tira la sabbia [chiama]; then draw your own statue. Nobody is told «cattivo»: the text says «Questo aiuta», «Questo fa male». | L1 stopped / runs: the same child in 1 cortile · 2 corridoio · 3 parco · 4 marciapiede with an adult · 5 palestra. L2 scenes: 1 wants the ball · 2 wants the swing · 3 wants the red crayon · 4 wants to join the train game · 5 wants the book the friend is reading: chiede [yes], spinge or strappa [no]. L3: 1 the line · 2 aspetta il turno al rubinetto; ha rovesciato l’acqua: prende lo straccio · 3 la porta: aspetta / corre fuori; il puzzle caduto: raccoglie / dà un calcio · 4 il gatto dorme: guarda / tira la coda; la torre dell’amico: chiede / la butta giù · 5 il tavolo della merenda: si siede / corre con il cibo in bocca; un amico piange: chiama la maestra / ride. |
| K-936 | no, fi, de, da | Piano e forte, morbido e duro (itp-musica) | src-3.txt:12 | 6+1 | Words join with real things. L1: two pictures: che cosa fa un suono forte? tamburo / piuma che cade [tamburo]; L2: four things, colour a big dot for forte, a small dot for piano: tuono [forte], gatto che dorme [piano], tromba [forte], passi in calze [piano]; L3: two questions mixed: che cosa è morbido? circle two of four: cuscino, sasso, orsetto, chiave [cuscino, orsetto]; che cosa è duro? circle two of four: martello, sciarpa, piatto, nuvola di cotone [martello, piatto]; then draw one soft thing. Clear cases only. Words: forte, piano, morbido, duro. «Piano» is said here for the sound, not for slow: the adult keeps «lento» for slow. | L1 loud / soft: 1 tamburo / piuma che cade · 2 tuono / foglia che cade · 3 sirena dei pompieri / gatto che dorme · 4 tromba / fiocco di neve · 5 martello / farfalla. L2: 1 the line · 2 cane che abbaia [forte], pesce [piano], aspirapolvere [forte], lumaca [piano] · 3 campana [forte], piuma [piano], treno [forte], topo [piano] · 4 leone che ruggisce [forte], farfalla [piano], tamburo [forte], nuvola [piano] · 5 trattore [forte], bambino che sussurra [piano], piatti della banda [forte], coniglio [piano]. L3 soft: cuscino, orsetto / sciarpa, piuma / spugna, coperta / calza, gomitolo / pulcino, cuscino; hard: martello, piatto / sasso, chiave / cubo di legno, cucchiaio / mattone, pentola / tavolo, conchiglia. |
| K-855 | no | La stessa conta in due modi (itp-musica) | src-3.txt:13 | 6+1 | The same rhyme said in two ways: a listening page, the adult says, the child marks. The text is the traditional beginning «Ambarabà ciccì coccò, / tre civette sul comò» (exactly these two lines). L1: two ways: piano come un topo / forte come un orso: circle the animal you heard (the adult chooses and notes it); L2: did I say the same or something else? three times, two signs (uguale =, diverso ≠): «coccò – coccò» [uguale], «civette – cicale» [diverso], «comò – comò» [uguale]; L3: the counting rhyme at home: draw who says rhymes in your family and tell in which language or dialect; the adult writes the first words as heard. Dialects are named as a treasure («in dialetto»), no dialect line is printed: none has been compared at a source. | The ways to say it: 1 topo / orso · 2 lumaca (lenta) / coniglio (veloce) · 3 gatto / leone · 4 uccellino / elefante · 5 formica / gigante gentile. L2 word pairs: 1 the line · 2 tre – tre [=], civette – ciabatte [≠], comò – comò [=] · 3 ciccì – ciccì [=], coccò – cuccù [≠], tre – sei [≠] · 4 comò – comodo [≠], civette – civette [=], coccò – coccò [=] · 5 civette – casette [≠], ambarabà – ambarabà [=], comò – cavallo [≠]. |
| K-801 | fi, de, en | Ho sete: bevo acqua (itp-salute) | src-3.txt:30 | 6+1 | Water when I am thirsty, enough when I am full. L1: which drink takes away thirst best and goes into the glass at school? acqua / bibita gassata [acqua]; circle; L2: when do I drink? circle three of four: dopo la corsa, a pranzo, quando fa caldo; not mentre dormo; L3: two plates: Chen is full: what does he say? «Sono sazio, grazie» [yes], he hides the bread under the table [no]; then colour the glasses you drank today (own observation, no number is demanded). No food is called «cattivo» or «sporcizia», no body is commented on. Words: ho sete, ho fame, sono sazio, la brocca. | L1 water / other drink: 1 bibita gassata · 2 succo in bottiglia · 3 tè freddo in lattina · 4 bibita gassata alla frutta · 5 sciroppo; in every version acqua in another vessel (bicchiere, brocca, borraccia, fontanella, tazza). L2: 1 the line · 2 dopo il ballo, quando fa caldo, a merenda; not in the shower · 3 dopo il giro in bici, a pranzo, al sole; not mentre dormo · 4 dopo la capriola, a colazione, in gita; not in the shower · 5 dopo la corsa, a cena, quando ho la tosse; not mentre dormo. L3: Chen, Linda, Marco, Amir, Aurora is full. |
| K-994 | no, sv, fi, nl, de, fr | I pompieri: che cosa serve? (itp-mestieri) | src-3.txt:45 | 6+1 | Fire-brigade things. L1: circle two of four: casco del pompiere, scala; not ombrello, not torta; L2: circle three of six: tubo dell’acqua (manichetta), scala, estintore; not palla, not cuscino, not pentola; L3: an empty red fire engine: draw what it needs; small picture help at the edge: scala, tubo, casco. Firefighters: a woman and a man; in Italy the red engine says VIGILI DEL FUOCO: printed on the side of the truck. No fire bigger than a chimney smoke, no person in danger. Adult says: «Se c’è fuoco esco e chiamo un grande. Il numero è 112.» No other number is printed. Words: pompiere, pompiera, casco, scala, tubo, camion. | L1 two of four: 1 casco, scala / ombrello, torta · 2 manichetta, casco / palla, libro · 3 scala, estintore / cuscino, tazza · 4 stivali, casco / gelato, orsetto · 5 autopompa, manichetta / passeggino, sedia. L2: three out of casco, manichetta, scala, estintore, autopompa, giacca da pompiere; three wrong out of palla, cuscino, pentola, torta, ombrello, libro, orsetto. L3: 1 empty engine · 2 firefighter without helmet · 3 empty shelf of the caserma · 4 truck with half a ladder · 5 firefighter without boots and hose. |
| K-995 | no, sv, fi, nl, de, fr | L’uovo a righe: che colore viene adesso? (itp-pasqua) | src-3.txt:58 | 6+1 | An egg striped from top to bottom; the child colours the white stripes to go on. L1: one large egg, 6 stripes, AB, the last 2 white: (giallo, rosso) (blu, giallo) (viola, giallo) (verde, rosso) (rosso, blu); L2: three eggs: AB, AAB, AB with 2 white stripes each and a fourth empty egg to invent; L3: ABC 8 stripes (2 white), ABB 8 stripes (2 white), ABC 9 stripes (3 white) and an empty egg. Answer = the next colours, printed as coloured dots on the answer page. The page needs colour print: on a black and white printer the adult colours the beginning. Adult says: «Giallo, rosso, giallo, rosso, giallo…?» No religious sign on the page. | L1 the five colour pairs of the line. L2: colours of version n and n+1. L3: ABC colours: giallo, rosso, blu / verde, giallo, viola / rosso, blu, giallo / arancione, verde, blu / viola, giallo, rosso. |
| K-771 | nl, de, en | Che cosa succede? Penso, provo, vedo (itp-pasqua) | src-3.txt:60 | 6+1 | An experiment with a sponge (no beans: these are in the seed diary of the world plan). Guess, test, look. L1: guess by circling one of two: dopo, la spugna è asciutta / la spugna è bagnata; test; colour the drop under what you saw [bagnata]; L2: three things into the water, guess first: spugna [beve, diventa pesante], sasso [resta uguale], carta da cucina [beve, diventa molle]: colour a drop beside what drinks [spugna, carta]; L3: three frames: PENSO – PROVO – VEDO: draw your own trial with one of: stoffa, plastica, legno; the adult writes one sentence. The guess is never marked wrong: «Pensavo…, e invece…». Things larger than a fist. Words: asciutto, bagnato, beve, pesante, leggero. | Thing and question: 1 la spugna nell’acqua [bagnata] · 2 il cubetto di ghiaccio al caldo [si scioglie] · 3 il foglio di carta nell’acqua [molle] · 4 il cucchiaio di zucchero nell’acqua [non si vede più, l’acqua è dolce: the adult tastes] · 5 il sasso dipinto con l’acqua, al sole [si asciuga]. L1: before, two guesses, after. L2: the thing of the version and two others from spugna, sasso, carta da cucina, cubo di legno, stoffa. The taste is never tried by the child with unknown things: «Si assaggia solo quello che dice un grande». |
| K-188 | nl | Gemma, petalo, germoglio: parole nuove (itp-primavera) | src-3.txt:72 | 6+1 | Three words of spring to use: gemma (dove nascerà una foglia), petalo (la foglia colorata del fiore), germoglio (la pianta appena nata). L1: circle the petalo: fiore with petals / sasso [the flower]; the adult points at one petal; L2: three words, three pictures: join after hearing: gemma su un ramo, petali di una margherita, germoglio che esce dalla terra; L3: finish the spoken sentence with the picture: «Sul ramo c’è una…» [gemma], «La margherita ha tanti…» [petali], «Dalla terra esce un…» [germoglio]; then colour the word you used today. No reading: the words stand in STAMPATO MAIUSCOLO under the pictures only on level 3. | Words and pictures: 1 gemma, petalo, germoglio · 2 nido, guscio, piuma · 3 radice, foglia, stelo · 4 ape, polline, fiore · 5 prato, cespuglio, sentiero. L1 names one of two: 1 petalo · 2 nido · 3 foglia · 4 ape · 5 cespuglio; beside it a sasso. L3 sentences: 1 the line · 2 «L’uccellino fa il…» [nido], «Il pulcino rompe il…» [guscio], «Per terra c’è una…» [piuma] · 3 «Sotto terra c’è la…» [radice], «Sul ramo c’è la…» [foglia], «Il fiore sta in cima allo…» [stelo] · 4 «Sul fiore c’è un’…» [ape], «L’ape porta via il…» [polline], «L’ape va sul…» [fiore] · 5 «Corriamo sul…» [prato], «La lepre è dietro il…» [cespuglio], «Camminiamo sul…» [sentiero]. |
| K-147 | no, sv, fi, nl, fr | La corona di fiori: che cosa manca? (itp-primavera) | src-3.txt:73 | 6+1 | A wreath seen from above; some places are empty, the child draws or glues what is missing. L1: 8 places, AB margherita – foglia, 2 empty [one margherita, one foglia]; L2: 9 places, AAB tulipano – tulipano – foglia, 2 empty; L3: 12 places, ABC margherita – papavero – foglia, 3 empty. The pattern closes round without a break: number of places = a multiple of the unit. Flowers: margherita (white, yellow middle), tulipano rosso, papavero, primula gialla, foglia verde. Copies change the flowers and the empty places. A real wreath: of paper or of flowers the adult has brought, never lily of the valley. Words: manca, si ripete. | in the note |
| K-185 | nl | Che cosa serve per seminare? (itp-orto) | src-3.txt:87 | 6+1 | The adult explains, the child chooses. Text: «Oggi seminiamo. Ci servono la terra, i semi e l’acqua.» L1: circle what we need: annaffiatoio / ombrello [annaffiatoio]; L2: circle three of six: terra nel vaso, bustina di semi, annaffiatoio; wrong ones: libro, scarpa, palla; L3: the same three and then: what do we do first? two pictures: metto la terra / annaffio [metto la terra]; lay three in order: terra, semi, acqua. The copies use another small work each: seminare, fare la spremuta (arancia, spremiagrumi, bicchiere), apparecchiare (piatto, bicchiere, tovagliolo), uscire con la pioggia (stivali, mantella, ombrello), dipingere (pennello, tempera, foglio). The adult says the text twice. | in the note |
| K-727 | sv, fi, nl | Vuoto, mezzo pieno, pieno (itp-orto) | src-3.txt:88 | 6+1 | How full? The water is blue. L1: two watering cans of glass-clear plastic: circle the full one [pieno]; L2: three equal bottles: join with the signs vuoto, mezzo pieno, pieno; L3: four equal bottles from empty to full: order by laying the cards (vuoto, poco, metà, pieno), then: from which one can I water two plants? [pieno: circle]. Vessels in a row always have the same shape, so that the height of the water tells the truth. Words: vuoto, mezzo pieno, pieno, di più, di meno. Water play over a tray, floor dried at once. | Vessel: 1 annaffiatoio trasparente · 2 bottiglia · 3 bicchiere · 4 brocca · 5 secchiello trasparente. L1: 1 circle the full · 2 the empty · 3 the full · 4 the empty · 5 the full. L2 and L3: order of the pictures changes; L3 question: 1 water two plants · 2 drink for two children · 3 fill the bowl of the bear · 4 wash the hands · 5 fill the moat of the castle [always pieno]. |
| K-949 | no, sv, fi, nl, de, da | Un cartello per il giardino (itp-terra) | src-3.txt:101 | 6+1 | A sign with a picture that asks for something. L1: two signs: which one says «Qui ci sono fiori, cammina piano»? cartello con fiori e un piede piccolo / cartello con un gelato [the first]; L2: join three signs and three places: rubinetto chiuso – bagno, bidone – cortile, fiore – aiuola; L3: make your own sign: a frame, the word GRAZIE in STAMPATO MAIUSCOLO at the foot, small pictures at the edge (fiore, uccello, rubinetto); the adult writes the child’s sentence. The signs ask kindly: «Per favore…», «Grazie»; no crossed-out persons. | Request of the sign: 1 Attenti ai fiori · 2 Chiudi l’acqua · 3 Butta qui la carta · 4 Piano, c’è un nido · 5 Rimetti a posto i giochi. L1: the sign that fits / a sign with an ice-cream, a car, a ball, a cake, a hat. L2: three of the five signs with their places: aiuola, bagno, cestino della carta, albero, scaffale. L3 word at the foot: GRAZIE in all versions; pictures at the edge from the request of the version. |
| K-743 | no, sv, fi, da | I tre orsi: piccolo, medio, grande (itp-fiabe) | src-3.txt:115 | 6+1 | The three bears in our own words, no text of a printed book: «Riccioli d’oro entra nella casa degli orsi. Assaggia la pappa grande: troppo calda! Assaggia la media: troppo fredda! Assaggia la piccola: giusta! Si addormenta nel letto piccolo. Tornano gli orsi. Lei si sveglia, chiede scusa e corre via.» L1: two bears, two bowls: papà orso – ciotola grande, orsetto – ciotola piccola: join; L2: three bears, three beds: join by size; L3: 9 fields: ciotola, sedia, letto in three sizes: put the sign of the right bear under each (three signs: 1 dot, 2 dots, 3 dots for piccolo, medio, grande). The biggest bear may be mamma or papà: the copies change this. Words: piccolo, medio, grande, troppo, giusto. | in the note |
| K-772 | en | Conto le galline, una per una (itp-fattoria) | src-4.txt:12 | 6+1 | One mark for each thing, none forgotten, none twice; the last number says how many. L1: up to 3 large hens in a row: colour the dot under each, then circle the hand with as many fingers up [2 or 3]; L2: up to 5 animals standing in a loose group: a dot in each, then circle the card with as many dots (two cards); L3: up to 8 animals of one kind: put one stroke on each, then circle the number spoken (5, 6, 7 or 8) out of three. Copies: galline, pecore, mucche, anatre, conigli; numbers L1 (2,3) L2 (4,5) L3 (6,7,8,5,8). No figure to write. Words: uno per uno, quanti sono in tutto? | in the note |
| K-913 | nl, de, da | Il mio libretto degli insetti (itp-piccoli-animali) | src-4.txt:25 | 6+1 | A little book with pictures and names. L1: three cards to cut out and glue on their shadow: formica, farfalla, lumaca; L2: four fields with name in STAMPATO MAIUSCOLO: FORMICA, FARFALLA, LUMACA, APE: glue the picture above the word after hearing it, colour; L3: six fields, two of them empty: draw and dictate your own: the adult writes. The page folds into a booklet: one fold, no staple, the adult folds. The lumaca is not an insect: the booklet is called «Piccoli animali» on the cover, and the adult page says so. Drawn true: ape with 6 legs, ragno with 8. | L1 three cards: 1 formica, farfalla, lumaca · 2 ape, coccinella, ragno · 3 lombrico, farfalla, ape · 4 cavalletta, lumaca, formica · 5 coccinella, bruco, libellula. L2 adds one of the next version; L3 four of them and two empty fields. Six legs: formica, farfalla, ape, coccinella, cavalletta, libellula; eight: ragno; none: lumaca, lombrico. Bruco: six true legs in front and soft ones behind: drawn so, not counted. |
| K-108 | nl | Le ali della farfalla: due parti uguali (itp-piccoli-animali) | src-4.txt:26 | 6+1 | A mirror page (safe plastic mirror held by the adult). L1: two butterflies: which one has two equal wings? circle: rosso con un pallino da tutte e due le parti / rosso da una parte e blu dall’altra [the first]; L2: three pictures, thumb up or down: is it equal on both sides? coccinella with 2 dots left and 2 right [su], farfalla with one large and one small wing [giù], foglia with equal halves [su]; L3: left half of a butterfly with three shapes, right half with outline only: colour and draw the same; then look with the mirror. Middle line upright and dotted. Words: uguale, da questa parte, dall’altra parte. | L1 equal / unequal: 1 farfalla · 2 coccinella · 3 foglia · 4 cuore · 5 fiore; the unequal one differs in colour of one half in 1, 3, 5, in the number of dots in 2, in the size of one half in 4. L2: three of these, one of them unequal [giù]. L3: left half with cerchio, goccia, triangolo in 1, cerchi in 2, righe in 3, stella and cerchio in 4, petali in 5. |
| K-071 | fr | Una casetta per i piccoli animali (itp-piccoli-animali) | src-4.txt:29 | 6+1 | A shelter from a small wooden crate. L1: what comes from nature and goes into the crate? circle two of four: pigna, rametti; not tappo di plastica, not cucchiaio [pigna, rametti]; L2: three pictures in order: cassetta vuota, cassetta riempita, cassetta appesa al sole vicino ai fiori; L3: fill the empty crate: draw canne, paglia, pigne in three compartments, then draw one animal that may come: ape solitaria, coccinella, forbicina. Reeds are cut beforehand by the adult with smooth ends. Nobody is put in: «Aspettiamo che arrivino da soli». Words: canne, paglia, pigne, cassetta. | L1 fits / does not: 1 pigna, rametti / tappo, cucchiaio · 2 canne, paglia / palla, bicchiere di plastica · 3 corteccia, foglie secche / calza, matita · 4 paglia, pigna / macchinina, spugna · 5 rametti, corteccia / cubo di plastica, chiave. L2: cassetta in 1 and 3, mattone forato in 2, mazzetto di canne in 4, vaso capovolto con paglia in 5. L3 guest: ape solitaria, coccinella, forbicina, ragno, crisopa. |
| K-804 | no, sv, fi, de, fr, en | Dove si può giocare? (itp-paese) | src-4.txt:44 | 6+1 | A safe place to play. L1: two pictures: giocare nel giardino recintato / giocare tra le macchine parcheggiate [giardino]; circle; L2: four places, thumb up or down: parco giochi [su], marciapiede vicino alla strada [giù], cortile chiuso [su], garage [giù]; L3: the ball rolls into the street: three pictures in order: mi fermo sul marciapiede – chiamo un grande – il grande prende la palla; and one wrong picture to leave out: corro in strada. Nobody is hurt on the page. The place depends on the town: «Chiedi sempre a un grande dove si può». Words: recinto, cortile, marciapiede, strada. | L1 good / not: 1 giardino recintato / macchine parcheggiate · 2 parco giochi / strada · 3 cortile chiuso / uscita del garage · 4 prato con la staccionata / binari behind a fence, seen from far · 5 palestra / scale. L2: two good and two not of these ten. L3: the ball, the kite, the hoop, the hat, the paper plane goes into the street; the order is always mi fermo – chiamo un grande – il grande prende. |
| K-105 | no, sv, fi | La nostra piazza una volta (itp-paese) | src-4.txt:45 | 6+1 | The same invented square «una volta» and «oggi»; no town, no year. L1: two pictures of the square: which one is of una volta? carro con il cavallo / autobus [carro]; L2: join three things of una volta with three of today: lampione a gas – lampione elettrico, carro – autobus, lavatoio pubblico – lavatrice in casa; L3: circle what has stayed: fontana, campanile, albero grande; not autobus, not semaforo, not cestino della raccolta: compare the two pictures; then draw something of today that somebody will see in the future. The campanile is a building of the square, no question of faith. Words: una volta, oggi, ancora. A grandparent or neighbour may bring a photograph; not every family has one: use one of the town library. | L1 once / today: 1 carro con il cavallo / autobus · 2 lampione a gas / lampione elettrico · 3 lavatoio / lavatrice · 4 vestito lungo e cuffia / giacca e jeans · 5 pompa a mano per l’acqua / rubinetto. L2: three of these pairs. L3 has stayed: fontana, campanile, albero grande in 1; fontana, ponte, panchina di pietra in 2; portico, campanile, pozzo in 3; albero, scala di pietra, fontana in 4; mercato con le bancarelle, campanile, albero in 5. |
| K-779 | no, sv, fi, nl, de | Con che cosa si mangia? (itp-lingue-e-cibi) | src-4.txt:59 | 6+1 | How food is eaten; several ways are right. L1: soup: what helps? cucchiaio / forbici [cucchiaio]; circle; L2: join three foods with a good way: minestra – cucchiaio, spaghetti – forchetta, pane – mani; L3: riso in una ciotola: circle every way that works: bacchette, cucchiaio, forchetta, mani [all four]; then draw what you ate yesterday and how. Dishes are drawn plainly: minestra, spaghetti, riso, pane piatto, cuscus, polpette. No country is given to a child: «Si mangia così in molti posti». Real chopsticks only for play with the thick ends joined, seated, with an adult. Words: cucchiaio, forchetta, bacchette, ciotola. | L1 food and help: 1 minestra – cucchiaio / forbici · 2 spaghetti – forchetta / pettine · 3 yogurt – cucchiaino / matita · 4 acqua – bicchiere / scarpa · 5 riso – bacchette / martello. L2 pairs from: minestra – cucchiaio, spaghetti – forchetta, pane – mani, yogurt – cucchiaino, panino – mani, purè – cucchiaio. L3 [every way that is drawn works]: 1 riso · 2 cuscus: cucchiaio, mano destra · 3 pane piatto con verdure: mani, forchetta · 4 polpette: forchetta, bacchette · 5 frutta: mani, forchetta. |
| K-802 | no, sv, fi, de, en | Questo non posso mangiarlo (itp-lingue-e-cibi) | src-4.txt:60 | 6+1 | Food allergies, said without fear. L1: «Leonardo è allergico al latte»: what must he not take? bicchiere di latte / mela [latte]; circle; L2: «Aisha è allergica alle arachidi»: three things: circle what she may eat [pane, pera; the burro d’arachidi stays without a circle]; L3: three rules in pictures, thumb up or down: chiedo sempre a un grande prima di assaggiare [su], non scambio la merenda con lui [su], gli dico «Provalo, è poco!» [giù]; then draw a snack for everybody. Labels are read by the adult. No child of the class is shown or named: names on the page are invented. Emergency medicine is only for adults and is not drawn. Words: allergico, chiedo prima, «No, grazie». | Child (invented) and food: 1 Leonardo, latte · 2 Aisha, arachidi · 3 Mattia, uova · 4 Ioana, fragole · 5 Edoardo, pesce. L1: 1 bicchiere di latte / mela · 2 burro d’arachidi / pera · 3 uovo sodo / pane · 4 fragole / banana · 5 bastoncini di pesce / carota. L2 may eat [circle] / stays without a circle: 1 pera, riso / yogurt · 2 pane, pera / burro d’arachidi · 3 mela, riso / frittata · 4 banana, pane / marmellata di fragole · 5 carota, riso / pesce al forno. Real bread is always checked on the label: adult page. |
| K-852 | no, fi, nl, de, fr, en | Ognuno a modo suo (itp-lingue-e-cibi) | src-4.txt:61 | 6+1 | The same thing done in different ways. L1: two children drink: con il bicchiere, con la cannuccia: who can drink? circle both [tutti e due]; L2: four children paint: con il pennello, con le dita, con la bocca (pennello lungo), con la sinistra: join each with its picture; [all four]; L3: three ways to say hello: con la voce, con la mano, con un disegno (pannello di figure): which way do you use today? colour; then draw yourself doing something your own way. Aids drawn as everyday things: occhiali, apparecchio acustico, carrozzina, tutore. No word «speciale»; the text says «a modo suo». | What is done in different ways: 1 bere · 2 dipingere · 3 andare avanti (camminare, con la carrozzina, con il girello, in braccio) · 4 sedersi ad ascoltare (sul tappeto, sulla sedia, sdraiati, in piedi) · 5 leggere un libro (guardando le figure, con le dita, ascoltando, con gli occhiali). L1 two ways, L2 four ways [all right]. L3: saluto in 1 and 4, gioco in 2 and 5, ballo in 3. |
| K-134 | nl | Bicchiere alto, bicchiere largo (itp-acqua) | src-4.txt:72 | 6+1 | The same water in another glass. L1: two equal glasses, equally full: is it uguale? [sì]: circle the smile; two equal glasses, one half full: where is more? [the full one]; L2: the water of a low wide glass is poured into a tall narrow one (two pictures with an arrow): it stands higher: is it more water? no: circle = [uguale]; L3: three pairs: 1 same glass, different height [di più in the higher], 2 poured over into another glass [uguale], 3 poured over and some spilled on the tray [di meno]: signs +, =, – as pictures (big drop, equal, small drop). L2 is hard for 3 years: do it with real glasses, the page is an offer. Words: di più, di meno, uguale, alto, largo. Water coloured blue with food colour, over a tray. | Liquid and vessels: 1 acqua blu, bicchieri · 2 succo, tazze · 3 acqua, brocche · 4 latte, bicchieri · 5 acqua verde, bottigliette tagliate dall’adulto. L1: uguale in 1, 3, 5; where is more? in 2 and 4. L2 poured from wide to tall in 1, 3, 5, from tall to wide in 2, 4 [uguale]. L3: the three pairs in another order. |
| K-700 | no, nl, de, en | La barchetta tiene l’orso? (itp-acqua) | src-4.txt:73 | 6+1 | Our boat carries the bear. L1: two pictures after the test: l’orso è asciutto / l’orso è bagnato: which boat held? [asciutto]; L2: load cubes: the boat carried 3, then it went down with 4: colour as many cubes as it could hold [3]; numbers of the copies 2, 3, 4, 3, 5; L3: draw your boat with the bear in it, then after the test circle asciutto or bagnato and draw one thing you would change. The bear is a wooden or plastic toy as large as a hand; cubes of 4 cm at least. Boats: barchetta di carta stagnola, sughero, bottiglia tagliata dall’adulto. Words: galleggia, affonda, tiene, asciutto, bagnato. | in the note |
| K-041 | fr | Che cosa cola e che cosa sta fermo? (itp-acqua) | src-4.txt:74 | 6+1 | What runs and what keeps its shape. L1: two trays held slanting: acqua che scorre / mela che rotola but keeps its shape: which one makes a puddle? [acqua]; L2: four things: circle what flows: latte, succo; not biscotto, not sasso [latte, succo]; L3: sort six: acqua, latte, olio / legno, pane, ghiaccio; and ghiaccio when warm? join ghiaccio – acqua. Sand and flour are left out: they run too, and children see it: only on the adult page as a surprise to try. Words: scorre, sta fermo, una pozzanghera, si scioglie. | L1 flows [first] / keeps its shape: 1 acqua / mela · 2 latte / mela · 3 succo / cubo di legno · 4 olio / cucchiaio · 5 acqua / sasso. L2: 1 the line · 2 acqua, olio / mela, chiave · 3 latte, acqua / cubo, calza · 4 succo, latte / pane, piatto · 5 olio, succo / sasso, carota. L3: three and three of these with ghiaccio in all versions. Miele flows slowly: only in the play with the adult (not for children under one year), not on the page. |
| K-790 | no, sv, fi, nl, de | Una domanda grande, tante risposte (itp-cielo) | src-4.txt:85 | 6+1 | A question that many people answer in many ways. Question of each copy: «Che cosa ti rende felice?», «Che cosa fanno le stelle di notte?», «Dove abita il vento?», «Che cosa c’era prima di me?», «Perché esiste la notte?». L1: four pictures as possible answers for «Che cosa ti rende felice?»: abbraccio, gioco, gatto, sole: colour what you also think [own choice, several]; L2: three answers read by the adult, colour a heart beside those you like, one line stays empty for your own drawing; L3: draw your answer large, then ask two friends: two small frames for theirs. The key says: «Ogni risposta va bene. Chiedi: come mai?» No answer of a religion is right or wrong: «Alcune persone credono che…». No question about the death of someone near is printed. | in the note |
| K-098 | sv, fi | La luna di stasera (itp-cielo) | src-4.txt:88 | 6+1 | Watching the moon. L1: circle the round one: luna piena / luna a falce [piena]; the cloud covers it in one copy: «non si vede» is an answer too; L2: three shapes, colour the light part: falce, mezza luna, luna piena; which did you see? own observation; L3: strip of four evenings: draw what you see each evening, with a cloud sign for «non si vede»; then the four in order as they were. The moon does not become a different one: the adult says «È sempre la stessa luna, ne vediamo un pezzo». Shapes true: waxing on the right side here in Italy. Words: tonda, a falce, mezza, si vede, non si vede. Watching is done with an adult at the window. | in the note |
| K-795 | de | Le cose più importanti per me (itp-cielo) | src-4.txt:89 | 6+1 | A drawing page, no task with a right answer. L1: a big heart outline: draw what is very important to you inside it; L2: heart and cloud: draw inside the heart what you love, inside the cloud what you think about when you look at the sky; L3: three frames: qualcosa di grande, qualcosa di bello, qualcosa che non capisco ancora: draw, the adult writes one sentence for each. No example is given that shows a faith or a family; the small pictures at the edge are neutral: sole, albero, mano, stella. The answer page says: «Non c’è niente da correggere: chiedi, ascolta, scrivi.» | The form to draw in: 1 cuore · 2 stella · 3 nuvola · 4 mongolfiera · 5 casa con la porta aperta. L2 second form: 1 nuvola · 2 luna · 3 sole · 4 nuvola · 5 albero. L3 the three frames of the line in all versions. |
| K-159 | no, sv, fi, nl, fr | In acqua solo con un grande (itp-mare) | src-4.txt:101 | 6+1 | Who is ready to go near the water? L1: two pictures: bambino che entra con un adulto che gli tiene la mano / bambino da solo sul bordo [con l’adulto]: circle; L2: three rows, circle one in each: con un grande / da solo [con un grande]; giubbino di salvataggio sulla barca / niente giubbino [giubbino]; mi fermo quando la maestra chiama / corro nell’acqua [mi fermo]; L3: three places: spiaggia, piscina, barca: at each draw or place the adult who is missing, close to the child; then colour the giubbino orange. No child is ever alone at the water in the right picture, no child is under water, nobody is rescued. Adult page: a child can drown silently in little water; arm’s length, no phone. Words: con un grande, la mano, il giubbino di salvataggio, il bordo. | Place: 1 spiaggia · 2 piscina · 3 lago con spiaggetta · 4 barca (giubbino on both) · 5 ruscello basso; the child in turn Sofia, Omar, Emma, Chen, Tommaso; the adult in turn mamma, papà, nonna, maestro, zia. L2: the three rows of the line in another order, pictures of the place of the version. |
| K-704 | nl, de, fr, en | Un po’ d’ombra (itp-mare) | src-4.txt:102 | 6+1 | Shade cools: a trial with an ice cube on a saucer. L1: where does the ice melt more slowly? al sole / sotto l’ombrellone [ombrellone]: circle; L2: four shelters, colour what you think, then what you see: sotto il cartone, sotto la stoffa bianca, sotto un sacchetto trasparente, al sole [colour the two that keep it longest: cartone, stoffa bianca are expected, the transparent bag helps little]; L3: draw a shelter for the bear on the beach and circle what keeps it cool: ombrellone, cappello, acqua fresca; not giacca, not sciarpa. The result depends on wind and hour: «Guardiamo che cosa succede da noi». From 11 to 17 we stay in the shade. Words: ombra, sole, si scioglie, fresco. | L1 shade [slower] / sun: 1 ombrellone · 2 albero · 3 cartone · 4 tenda · 5 muro. L2: ice cube in 1 and 3, crayon-coloured ice in 2 and 5, frozen fruit slice in 4; the same four shelters. L3 the bear on: spiaggia, prato, terrazza, cortile, barca al molo; keeps cool: ombrellone or albero, cappello, acqua fresca; not two of giacca, sciarpa, guanti, maglione. |
| K-092 | fr | Il nostro anno in quattro figure (itp-ciao) | src-4.txt:114 | 6+1 | The year of the section in pictures. L1: two pictures: which came first? foglie rosse / fiore [foglie]: circle; L2: three in order: foglie (autunno), lumini (inverno), fiore (primavera): cut and glue; L3: four in order with estate, then mark the one you liked best and draw what you would like to do in the next year. The pictures belong to our year, not to a calendar: no dates, no feast that is not for everybody: foglie, luci, maschere, fiori, mare. Words: prima, dopo, in autunno, in estate. | Pictures of the year in time order (school year, September first): foglie rosse e castagne · lumini e stelle · maschera · fiore · mare. L1 pairs [first]: 1 foglie / fiore · 2 lumini / mare · 3 foglie / maschera · 4 maschera / mare · 5 lumini / fiore. L2 threes: 1 foglie, lumini, fiore · 2 lumini, maschera, mare · 3 foglie, maschera, fiore · 4 foglie, fiore, mare · 5 lumini, fiore, mare. L3: four of the five, one other missing each time. |
| K-183 | de, fr | La mappa del tesoro in giardino (itp-ciao) | src-4.txt:117 | 6+1 | A map with pictures, no letters to read. L1: garden with sandbox, bench, tree: the treasure is dietro l’albero: circle the tree; L2: follow three steps of the adult: «Vai alla panchina, passi accanto allo scivolo, il tesoro è sotto l’albero»: draw the way; L3: hide it yourself: mark an X on the map and draw the way for a friend; the adult writes the three steps. Garden with: albero, panchina, scivolo, sabbiera, cancello, cespuglio. No water, no street, no closed place on the map; the treasure is a coloured scarf, never food. Words: vicino a, dietro a, sotto, accanto a, fino a. | Hiding place L1 / L2: 1 albero / panchina, scivolo, albero · 2 panchina / albero, sabbiera, panchina · 3 cespuglio / cancello, albero, cespuglio · 4 scivolo / panchina, cespuglio, scivolo · 5 sabbiera / albero, panchina, sabbiera. L2 steps are said with vicino a, accanto a, dietro or sotto the last thing. The cancello is closed. L3: the map of the version without a treasure. |

## Crosswalk rows wanted

In `stage-p/it/adapt-p/crosswalk-wanted.json` with a sentence for each (the lead applies them): `K:read-picture-book` INF25.4.C2 · `K:word-picture-match` INF25.4.O2 · `K:human-body` INF25.5.O5 · `K:body-in-motion` INF25.2.C2 · `K:things-for-everyone` INF25.1.C3 · `K:shared-meal` INF25.5.C4 · `K:build-by-steps` INF25.5.O3 · `P:be-seen` CIVI.2 · `K:ask-for-help` INF25.4.C1 · `K:grows-along` INF25.5.C4 · `K:keep-trying` INF25.2.O5 · `K:stop-think-do` INF25.2.O5 · `K:art-materials-and-tools` INF25.5.O1~ · `K:real-life-word-connections` INF25.3.O1 · `K:posters-persuade` INF25.4.C5 · `K:recycling` INF25.5.O5 · `K:characters-in-a-play` INF25.3.O2 · `K:picture-dictionary` INF25.4.O2 · `K:everyone-learns-their-way` INF25.1.C1 · `K:boat-test` INF25.5.C4 · `K:boat-test` INF25.5.O1 · `P:safe-at-the-water` CIVI.2 · `K:make-shade` INF25.5.O1 · `K:make-shade` CIVI.1~ · `K:school-year-frieze` INF25.1.O5. All goals owed are taught by rows that exist today; the year does not wait for these.

## Not sure

- «Ambarabà ciccì coccò, tre civette sul comò» (only these two lines are used, K-855) is traditional; the wording was not compared at a source in this session. The page writer opens one source first (the national portal of the Dizionario Treccani has an entry on the rhyme) and otherwise uses the rhyme «Giro giro tondo», which is compared.
- 20 November (rights of the child) and 22 April (Giornata della Terra) are general knowledge; the world plan has the source for 20 November, take it from there.
- Animal facts of K-945 (merlo, cinciallegra, passero, cornacchia grigia) are to be compared at lipu.it by the page writer before printing; the pettirosso was compared in the italiano and world plans.
- The titles of the published libretti were taken from their slugs and texts; the display titles stand in `titles` of the list and may be replaced by the titles of the books.
- Whether every picture exists in the library was not checked picture by picture: new or missing ones are collected by the writer in one list (rule of IT-COMMON.md).
- Bins of the raccolta differenziata have no colour that holds for the whole country; the published page k357 is used with its own colours, the activity says «usiamo i nostri».

## draft-defs (report only, --repeat --routines)

293 lines refused, all of them expected: the 144 lessons on a type without an Italian page are reported twice (no published page; not a published type of the point) and the 5 lessons on NEEDS pages once. No other error in any of the 36 weeks. The program counts K points in a P unit as a note (203): that is how a theme year is built. The theme list is placed by a script of the lead (see Packages for Sunday).
