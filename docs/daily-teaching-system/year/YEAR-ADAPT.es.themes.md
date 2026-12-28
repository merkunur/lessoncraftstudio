# YEAR-ADAPT.es.themes: el año de temas en 1.º y 2.º de preescolar, 3 a 5 años (band P, subject theme)

Batch `es-adapt-p`, 2026-12-28. Plan only: nothing rendered, nothing published. List: `frontend/content/units/lists/es-preescolar-temas.json`; the five maths weeks stand in `es-math-p.json` and are placed here by `plans.P`. Framework: Programa Sintético de la Fase 2 (2022), four campos formativos, goals of 1.º (GP1) and 2.º (GP2). Source and programs: `stage-p/es/adapt-p/` (`src-1.txt` September to November, `src-2.txt` December and January, `src-3.txt` February to April, `src-4.txt` May to July → `node gen.js --write` → `node build.js`). Facts: `SOURCES.md` there; rules for every page: `stage-p/briefs/ES-COMMON.md`.

## How to read a source line

`strand|point|page|title|goals|goal of the adult|activity|note`. Strands: l = Lenguajes, m = Saberes y Pensamiento Científico: number, form, order, s = the other matters of Saberes, Ética and De lo Humano, o = the hand (De lo Humano, Lenguajes). Goals: `L3.1.2` = F2.LEN.3.GP1.2 (L LEN, S SPC, E ENS, H HC).

- **Y770** = a new Mexican page of type K-770, built by THIS plan: three levels, five copies each; the unit uses copy 6 (easy, 3 años) and copy 1 (core, 4 años). `/2` = copies 7 and 2.
- **W922/8** = one easy copy of a type that a page writer of another Mexican package builds. The writer of this package does nothing for it.
- **E, C** = a published page; **B** = a published minilibro (K-629 with K-631); **X1, X2** = the two NEEDS below.
- In a note: L1 = easy (3 años), L2 = core (4 años), L3 = hard (más grandes); right answers in [ ]. “Versions” names what changes: version 1 = copies 1, 6, 11; version 2 = copies 2, 7, 12, and so on. Where a note names a set for one level, that set is version 1.
- A page of this year: pictures large, at most four things on level 1, one instruction in one short sentence that the adult reads (tú to the child), no line to write on, no time, no points, never a cross on a picture. The answer page carries what stands in [ ] and one sentence for the adult.
- `activity` in the list is the play without paper; it comes first. The words of the adult in “…” may be printed.

## Counts

| | |
|---|---|
| Theme weeks | 41 (36 own + 5 maths weeks of es-math-p) |
| Lessons (activities) | 249 (215 own + 34); bar 164 |
| on a Mexican page that is online today | 61, of them 12 on a minilibro |
| on a new page of this plan (sibling type) | 67 on 65 types |
| on an easy copy built by another Mexican package | 85 |
| NEEDS (new page types of this plan) | 2 |
| Goals owed for band P | 183, all taught |
| Strands of the own weeks | Lenguajes 50, number and order 36, world and living together 93, hand 36 |

With the published pages and the copies of the other packages the year has 180 lessons (the 34 of the maths weeks counted in); with the pages of this plan it has 249.

## How the year is made

- **The adult is the one with a goal.** Every lesson’s `goal` says what we do (“Leemos…”, “Mostramos…”). `semana.observo` says what the educadora notices; nothing is ticked, scored or compared.
- **Play first, few sheets.** `activity` comes first and needs no paper; the sheet is an offer afterwards, never two on one day. At 3 years the child points, lays, colours; it does not write.
- **The frame of the week** (`semana`): rueda, rima, patio, juego, manos, libro, observo, cuido. The page of the week shows it before the lessons. `cuido` names allergies, small parts, water, sun, traffic, animals.
- **Copies.** `[[6,"3 años"],[1,"4 años"]]`; the second theme of a type takes 7 and 2; `[[8]]` = one easy copy for the whole group. No copy and no page stands twice in the year, the maths weeks included (checked by `gen.js`).
- **Every family finds itself.** Who belongs to it is drawn by the child; a feast is told by who keeps it; the child chooses who gets the thanks.
- **Rhymes** are newly written for each week (“Nuestra”). No line of a traditional or of an author’s song is printed by this plan; the ring games are printed by the package of Lenguajes after its sources.
- **Moving weeks:** the council days and local feasts. Pages carry no year and no date.

## Weeks in order

| # | Month | Theme | Unit | Lessons | Source |
|---|---|---|---|---|---|
| 1 | septiembre | Bienvenidas y bienvenidos | `esp-bienvenida` | 5 | src-1.txt:3 |
| 2 | septiembre | Mi salón es de todos | `esp-mi-salon` | 7 | src-1.txt:17 |
| 3 | septiembre | ¡Viva la fiesta! Septiembre | `esp-fiestas-patrias` | 5 | src-1.txt:33 |
| 4 | septiembre | Este soy yo, esta soy yo | `esp-soy-yo` | 7 | src-1.txt:47 |
| 5 | septiembre | Mi cuerpo se mueve | `esp-mi-cuerpo` | 6 | src-1.txt:63 |
| 6 | octubre | ¿Cuántos somos hoy? | `esp-mat-cuantos-somos` | 7 | es-math-p.json, placed in src-1.txt:78 |
| 7 | octubre | Mi familia, tu familia | `esp-mi-familia` | 5 | src-1.txt:79 |
| 8 | octubre | En casa todos ayudan | `esp-mi-casa` | 6 | src-1.txt:93 |
| 9 | octubre | Flores, pan y recuerdos | `esp-dia-de-muertos` | 5 | src-1.txt:108 |
| 10 | noviembre | La noche y la luna | `esp-luna-y-noche` | 5 | src-1.txt:122 |
| 11 | noviembre | Formas y construcciones | `esp-mat-formas` | 7 | es-math-p.json, placed in src-1.txt:136 |
| 12 | noviembre | La milpa y la cosecha | `esp-milpa` | 5 | src-1.txt:137 |
| 13 | noviembre | Vamos al mercado | `esp-mercado` | 6 | src-1.txt:151 |
| 14 | diciembre | Me visto: primero, después, al final | `esp-me-visto` | 5 | src-2.txt:2 |
| 15 | diciembre | Mis juguetes y cómo funcionan | `esp-mis-juguetes` | 6 | src-2.txt:16 |
| 16 | diciembre | Posada con piñata | `esp-posadas` | 5 | src-2.txt:31 |
| 17 | enero | Una carta y una rosca | `esp-reyes` | 5 | src-2.txt:45 |
| 18 | enero | Me cuido y me siento bien | `esp-salud` | 7 | src-2.txt:59 |
| 19 | enero | Hielo, sol y chocolate caliente | `esp-frio-y-calor` | 5 | src-2.txt:75 |
| 20 | enero | Colores, manchas y alebrijes | `esp-arte` | 7 | src-2.txt:89 |
| 21 | febrero | Tamales en la mesa | `esp-tamales` | 6 | src-3.txt:2 |
| 22 | febrero | Una y otra vez: patrones | `esp-mat-patrones` | 6 | es-math-p.json, placed in src-3.txt:17 |
| 23 | febrero | Lo que siento y mis amigos | `esp-emociones` | 7 | src-3.txt:18 |
| 24 | febrero | Sopla el viento, vuela el papalote | `esp-viento` | 6 | src-3.txt:34 |
| 25 | marzo | Suena, canta y baila | `esp-musica` | 7 | src-3.txt:49 |
| 26 | marzo | Grande, largo, pesado | `esp-mat-largo-pesado` | 7 | es-math-p.json, placed in src-3.txt:65 |
| 27 | marzo | Flores, colibríes y jacarandas | `esp-primavera` | 6 | src-3.txt:66 |
| 28 | abril | Había una vez un lobo… | `esp-cuentos` | 7 | src-3.txt:81 |
| 29 | abril | Siembro, riego y espero | `esp-huerto` | 5 | src-3.txt:97 |
| 30 | abril | Animales grandes y crías | `esp-animales` | 6 | src-3.txt:111 |
| 31 | abril | Tengo derecho a jugar | `esp-derechos` | 6 | src-3.txt:126 |
| 32 | mayo | La tiendita y los juegos | `esp-mat-tiendita` | 7 | es-math-p.json, placed in src-4.txt:2 |
| 33 | mayo | Gracias a quien me cuida | `esp-gracias` | 6 | src-4.txt:3 |
| 34 | mayo | ¿En qué trabajan? | `esp-oficios` | 6 | src-4.txt:18 |
| 35 | mayo | Lugares y palabras de mi tierra | `esp-mi-tierra` | 6 | src-4.txt:33 |
| 36 | junio | ¡Ya llegó la lluvia! | `esp-lluvia` | 6 | src-4.txt:48 |
| 37 | junio | Bichos: miro y no toco | `esp-bichos` | 6 | src-4.txt:63 |
| 38 | junio | Cuido la Tierra y ella me cuida | `esp-cuidar-la-tierra` | 7 | src-4.txt:78 |
| 39 | junio | Me muevo por mi calle | `esp-en-la-calle` | 7 | src-4.txt:94 |
| 40 | junio | Al agua, siempre con alguien | `esp-mar` | 7 | src-4.txt:110 |
| 41 | julio | Mira cuánto crecí | `esp-hasta-pronto` | 6 | src-4.txt:126 |

### 1. Bienvenidas y bienvenidos (`esp-bienvenida`, septiembre)

En los primeros días un niño de tres años aprende tres cosas: quién está aquí, dónde están las cosas y qué sigue después. Vamos despacio, siempre en el mismo orden, y damos tiempo para despedirse.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:12 | Hola, me llamo Sofía. ¿Y tú? | K:greet-ask-and-tell | K-922 copy 8 (other package) | LEN.1.GP2.1 |
| src-1.txt:13 | Mi gancho tiene un dibujo | P:my-coat-hook | K-149 copy 6 = 3 años, 1 = 4 años (new) | LEN.7.GP1.3+ |
| src-1.txt:14 | El estante de los juguetes: ¿qué está fuera de lugar? | K:what-is-in-the-wrong-place | K-140 copy 6 = 3 años, 1 = 4 años (new) | SPC.7.GP1.1+ |
| src-1.txt:15 | ¿Dónde como? ¿Dónde me lavo las manos? | K:places-on-the-school-map | K-981 copy 6 = 3 años, 1 = 4 años (new) | SPC.5.GP2.3+ |
| src-1.txt:16 | Corro hasta el columpio | K:mazes | juegos-de-laberinto-facil-k406-4 | HC.3.GP2.3 |

### 2. Mi salón es de todos (`esp-mi-salon`, septiembre)

Un salón con pocas reglas, dichas en imágenes y siempre iguales, da seguridad. Los acuerdos se hacen con los niños y dicen qué sí hacemos.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:26 | Hablo yo, escuchas tú | K:talk-rules | K-923 copy 8 (other package) | LEN.1.GP2.2 LEN.1.GP1.3 |
| src-1.txt:27 | Pongo mi nombre: ya llegué | K:write-my-name | K-736 copy 8 (other package) | LEN.7.GP2.3 |
| src-1.txt:28 | Una imagen para cada caja | K:picture-signs-for-order | K-782 copy 8 (other package) | SPC.7.GP1.1 |
| src-1.txt:29 | Nuestros acuerdos en imágenes | K:class-rules | K-712 copy 8 (other package) | ENS.8.GP1.1 |
| src-1.txt:30 | El simulacro: camino y no empujo | K:emergency-112 | K-970 copy 8 (other package) | HC.8.GP2.4 HC.8.GP1.1+ |
| src-1.txt:31 | Palabras que abrazan | K:kind-words | K-709 copy 6 = 3 años, 1 = 4 años (new) | HC.5.GP1.2 ENS.8.GP1.2+ ENS.8.GP1.3 |
| src-1.txt:32 | Caminos para llegar a mi salón | K:pre-writing-strokes | grafomotricidad-facil-salon-de-clases-k236-30 | HC.3.GP2.3 |

### 3. ¡Viva la fiesta! Septiembre (`esp-fiestas-patrias`, septiembre)

En septiembre la calle se llena de verde, blanco y rojo. Contamos la historia en tres frases, sin batallas, y hablamos de lo que se ve y se oye. Quien no festeja también tiene un lugar.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:42 | Mi librito de la fiesta | K:picture-dictionary | K-913 copy 6 = 3 años, 1 = 4 años (new) | ENS.3.GP1.3+ LEN.3.GP1.3+ |
| src-1.txt:43 | Grande, chico, grande: ¿qué sigue? | K:patterns | patrones-animales-k050 | SPC.5.GP1.4+ |
| src-1.txt:44 | La bandera y su águila | P:our-flag | K-156 copy 8 (other package) | ENS.3.GP2.3+ |
| src-1.txt:45 | La campana del 16 de septiembre | K:constitution-day | K-528 copy 8 (other package) | ENS.3.GP2.3+ ENS.3.GP1.1+ |
| src-1.txt:46 | Tres franjas: verde, blanco, rojo | K:our-flag | K-719 copy 8 (other package) | HC.3.GP2.3+ |

### 4. Este soy yo, esta soy yo (`esp-soy-yo`, septiembre)

A los tres años “yo” es una palabra nueva y enorme. Le damos espacio: un espejo, un nombre, algo que me gusta. Nadie se compara con nadie.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:56 | Me gusta, me gusta más | K:all-about-me-personal | todo-sobre-mi-k323 | ENS.7.GP1.1+ HC.1.GP2.1+ |
| src-1.txt:57 | Las letras que son mías | K:write-my-name | K-921 copy 8 (other package) | LEN.7.GP1.3 LEN.7.GP1.4 LEN.7.GP2.4 |
| src-1.txt:58 | El tren de los cumpleaños | K:months-and-birthdays | K-091 copy 6 = 3 años, 1 = 4 años (new) | ENS.4.GP1.2+ |
| src-1.txt:59 | Ya puedo, todavía aprendo | K:i-can | K-705 copy 8 (other package) | HC.1.GP2.1 |
| src-1.txt:60 | ¿En qué nos parecemos tú y yo? | K:me-and-a-friend | K-887 copy 8 (other package) | HC.1.GP2.2 ENS.7.GP1.2+ |
| src-1.txt:61 | Mi cara en el espejo | K:human-body | todo-sobre-mi-k344 | HC.1.GP1.2+ |
| src-1.txt:62 | Mi muñeco articulado soy yo | K:body-in-motion | K-003 copy 8 (other package) | HC.1.GP1.3 HC.1.GP2.4 |

### 5. Mi cuerpo se mueve (`esp-mi-cuerpo`, septiembre)

El cuerpo es lo primero que un niño conoce. Lo nombramos jugando, con sus palabras de verdad, y aprendemos a oír lo que nos dice.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:72 | Este dedo pide pan | K:finger-rhymes | K-170 copy 6 = 3 años, 1 = 4 años (new) | LEN.3.GP1.1 LEN.3.GP2.2 |
| src-1.txt:73 | ¿Cuántas manos? ¿Cuántas narices? | K:human-body | el-cuerpo-humano-k360 | SPC.3.GP1.5 |
| src-1.txt:74 | ¿Por dónde me doblo? | K:joints-where-i-bend | K-001 copy 8 (other package) | SPC.3.GP1.5+ |
| src-1.txt:75 | Después de correr: ¿qué siento? | K:what-my-body-does | K-096 copy 8 (other package) | HC.2.GP1.3+ HC.2.GP2.3+ |
| src-1.txt:76 | ¿Con qué lo siento? | K:five-senses | los-cinco-sentidos-facil-k355-7 | SPC.3.GP1.5 |
| src-1.txt:77 | El circuito de mi cuerpo | P:movement-course | K-152 copy 8 (other package) | SPC.5.GP1.1 SPC.5.GP2.2 |

### 6. ¿Cuántos somos hoy? (`esp-mat-cuantos-somos`)

Placed, not planned here: YEAR-ADAPT.es.math.md. 7 activities.

### 7. Mi familia, tu familia (`esp-mi-familia`, octubre)

No todas las familias son iguales y todas caben aquí. Preguntamos “¿Quién te cuida?” y no damos nada por hecho.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:88 | La cobija de Dulce: esto me recuerda a… | K:story-reminds-me-of | K-832 copy 8 (other package) | LEN.5.GP1.2 LEN.8.GP2.4+ |
| src-1.txt:89 | Chico, mediano, grande: ¿de quién es? | K:grows-along | K-131 copy 6 = 3 años, 1 = 4 años (new) | SPC.7.GP1.2+ |
| src-1.txt:90 | Muchas familias, muchas maneras | K:many-kinds-of-families | K-714 copy 8 (other package) | ENS.7.GP2.2 HC.1.GP2.3 |
| src-1.txt:91 | En mi casa lo hacemos así | K:family-traditions | K-978 copy 8 (other package) | ENS.7.GP2.1+ ENS.4.GP1.2 |
| src-1.txt:92 | Primero repaso el osito, después dibujo el mío | K:how-to-draw | como-dibujar-facil-k402-2 | HC.3.GP2.3+ |

### 8. En casa todos ayudan (`esp-mi-casa`, octubre)

En la casa hay mucho que un niño de tres años ya puede hacer: poner una servilleta, regar, guardar. Lo hacen todos igual, niñas y niños.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:102 | Todo limpio: la escoba, la cubeta y el pato | K:read-picture-book | minilibros-k629-todolimpio, minilibros-k631-todolimpio | LEN.2.GP1.1+ LEN.5.GP1.1+ |
| src-1.txt:103 | Arriba, abajo, junto: ¿dónde está? | K:position-words | conceptos-espaciales-animales-k064 | SPC.5.GP2.3 |
| src-1.txt:104 | ¿Qué me ayuda? Escoba, cuchara, regadera | K:what-things-are-for | K-748 copy 6 = 3 años, 1 = 4 años (new) | SPC.9.GP1.1 HC.3.GP1.3+ |
| src-1.txt:105 | Hoy me toca: la tarea del día | K:put-materials-back | K-871 copy 6 = 3 años, 1 = 4 años (new) | ENS.5.GP1.3+ ENS.8.GP2.2+ |
| src-1.txt:106 | Lo que saben en mi casa | K:family-traditions | K-715 copy 8 (other package) | SPC.2.GP1.1+ SPC.2.GP1.2+ SPC.2.GP2.2+ |
| src-1.txt:107 | Una casa hecha de figuras | K:pre-writing-strokes | dibujos-para-repasar-facil-k430-3 | HC.3.GP2.3 |

### 9. Flores, pan y recuerdos (`esp-dia-de-muertos`, octubre)

En muchas casas se pone una ofrenda para recordar a quien ya murió. Hablamos con palabras claras y tranquilas, y nadie tiene que contar una pérdida.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:117 | Miro un papel picado y digo lo que veo | K:picture-talk | K-083 copy 8 (other package) | LEN.8.GP1.1+ LEN.8.GP1.2+ |
| src-1.txt:118 | La corona de cempasúchil: ¿qué falta? | P:flower-wreath-pattern | K-147 copy 6 = 3 años, 1 = 4 años (new) | SPC.5.GP1.4+ SPC.5.GP2.7 |
| src-1.txt:119 | Quien la celebra, la cuenta | K:festivals-of-the-world | K-965 copy 8 (other package) | ENS.3.GP1.1+ ENS.3.GP1.2+ ENS.3.GP2.5+ |
| src-1.txt:120 | La vela se mira de lejos | P:bonfire-distance | K-146 copy 6 = 3 años, 1 = 4 años (new) | HC.8.GP2.1 HC.8.GP1.2+ |
| src-1.txt:121 | Papel picado: doblo y corto | K:fold-and-cut-shapes | K-107 copy 6 = 3 años, 1 = 4 años (new) | HC.3.GP2.1 SPC.5.GP2.8 |

### 10. La noche y la luna (`esp-luna-y-noche`, noviembre)

La noche da curiosidad y a veces miedo. La miramos juntos: una leyenda para soñar, y después lo que cuentan quienes estudian la Luna.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:131 | ¿Quién hace uuu? El búho y la noche | K:read-picture-book | minilibros-k629-quienhaceuuu, minilibros-k631-quienhaceuuu | LEN.2.GP1.1+ LEN.2.GP1.3+ |
| src-1.txt:132 | ¿En la mañana, en la tarde o en la noche? | K:my-day | K-886 copy 8 (other package) | SPC.6.GP2.5 SPC.6.GP1.5 |
| src-1.txt:133 | El conejo en la luna | K:sky-objects | NEEDS es-theme-1 | SPC.2.GP1.3 SPC.2.GP2.3 |
| src-1.txt:134 | La luna de esta noche | K:moon-watch | K-098 copy 6 = 3 años, 1 = 4 años (new) | SPC.3.GP1.1+ |
| src-1.txt:135 | El búho vuelve a su árbol | K:mazes | juegos-de-laberinto-facil-k405-7 | HC.3.GP2.3 |

### 11. Formas y construcciones (`esp-mat-formas`)

Placed, not planned here: YEAR-ADAPT.es.math.md. 7 activities.

### 12. La milpa y la cosecha (`esp-milpa`, noviembre)

En muchos lugares de México el maíz se cosecha en estos meses. Tocamos una mazorca, la desgranamos y seguimos el camino hasta la tortilla.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:146 | Mi frijol: agua, luz y paciencia | K:read-picture-book | minilibros-k629-mifrijol, minilibros-k631-mifrijol | LEN.2.GP2.1+ SPC.1.GP2.2+ |
| src-1.txt:147 | La mesa de la cosecha: ¿cuántos hay? | P:harvest-table-count | K-984 copy 6 = 3 años, 1 = 4 años (new) | SPC.4.GP1.5 SPC.4.GP2.3 |
| src-1.txt:148 | ¿Dónde crece? Bajo la tierra, en la planta, en el árbol | K:harvest-festival | K-964 copy 6 = 3 años, 1 = 4 años (new) | ENS.2.GP1.2 SPC.1.GP2.2+ |
| src-1.txt:149 | Del maíz a la tortilla | K:from-the-farm-not-the-factory | K-094 copy 8 (other package) | ENS.2.GP2.1+ |
| src-1.txt:150 | Un camino para cada verdura | K:pre-writing-strokes | grafomotricidad-facil-verduras-k236-89 | HC.3.GP2.3 |

### 13. Vamos al mercado (`esp-mercado`, noviembre)

El mercado huele, suena y tiene todos los colores. Lo traemos al salón: canastas, frutas de verdad y muchas ganas de platicar.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:160 | En el tianguis: papaya, sandía… ¡y un perro! | K:read-picture-book | minilibros-k629-eneltianguis, minilibros-k631-eneltianguis | LEN.5.GP1.1+ LEN.5.GP1.2+ |
| src-1.txt:161 | Adivina qué fruta es | K:describe-and-say-more | K-928 copy 8 (other package) | LEN.1.GP1.1 LEN.1.GP2.1 |
| src-1.txt:162 | Jugamos al puesto: ¿qué me da? | K:pretend-bakery | K-888 copy 6 = 3 años, 1 = 4 años (new) | SPC.4.GP2.7 ENS.5.GP2.1+ |
| src-1.txt:163 | Huele, prueba, dime | K:foods-that-help-me-grow | K-853 copy 6 = 3 años, 1 = 4 años (new) | HC.7.GP1.1+ |
| src-1.txt:164 | ¿Para todos los días o de vez en cuando? | K:healthy-food | clasificar-ciencias-facil-k203-2 | HC.7.GP2.1 |
| src-1.txt:165 | Repaso el plátano y las cerezas | K:pre-writing-strokes | dibujos-para-repasar-facil-k420-2 | HC.3.GP2.3 |

### 14. Me visto: primero, después, al final (`esp-me-visto`, diciembre)

Vestirse solo lleva tiempo y da mucho orgullo. Damos ese tiempo, ponemos ropa fácil de abrir y cerrar, y jugamos con el orden.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:11 | Ponle el suéter al oso | K:listen-and-follow-directions | K-933 copy 6 = 3 años, 1 = 4 años (new) | LEN.1.GP2.2+ |
| src-2.txt:12 | Calcetines de dos en dos | P:boot-pairs | K-989 copy 6 = 3 años, 1 = 4 años (new) | SPC.7.GP1.2 |
| src-2.txt:13 | Primero los calcetines, después los zapatos | P:dressing-order | K-991 copy 6 = 3 años, 1 = 4 años (new) | SPC.6.GP1.5 |
| src-2.txt:14 | De la planta de algodón a la playera | K:from-the-farm-not-the-factory | K-094 copy 9 (other package) | ENS.2.GP1.3+ |
| src-2.txt:15 | El camino hasta la ropa | K:pre-writing-strokes | grafomotricidad-facil-ropa-k236-33 | HC.3.GP2.3 |

### 15. Mis juguetes y cómo funcionan (`esp-mis-juguetes`, diciembre)

Un juguete se puede jugar y también se puede mirar por dentro: ¿por qué gira?, ¿qué lo empuja? Todas las ideas valen y luego se prueban.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:25 | Cuéntame más de tu juguete | K:keep-a-conversation-going | K-929 copy 8 (other package) | LEN.1.GP2.3 |
| src-2.txt:26 | El caminito: avanzo uno, avanzo dos | K:moves-on-a-track | K-160 copy 8 (other package) | SPC.4.GP1.3 |
| src-2.txt:27 | ¿Cómo crees que funciona? | K:crane-and-hinge | K-026 copy 6 = 3 años, 1 = 4 años (new) | SPC.9.GP1.2+ SPC.9.GP2.1+ |
| src-2.txt:28 | Un frasco sirve para… ¡muchas cosas! | K:what-things-are-for | K-748 copy 7 = 3 años, 2 = 4 años (new) | SPC.8.GP2.3+ SPC.9.GP2.2 |
| src-2.txt:29 | Primero jugamos a esto, luego a lo otro | K:plan-do-review | K-769 copy 6 = 3 años, 1 = 4 años (new) | SPC.6.GP2.4 |
| src-2.txt:30 | Caminos de juguete | K:pre-writing-strokes | grafomotricidad-facil-juguetes-k236-83 | HC.3.GP2.3 |

### 16. Posada con piñata (`esp-posadas`, diciembre)

En diciembre muchas familias hacen posadas, otras no. En la escuela compartimos faroles, canto, fruta y una piñata con turnos, y cada quien cuenta lo suyo.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:40 | Dale, dale: la piñata | K:read-picture-book | minilibros-k629-daledale, minilibros-k631-daledale | LEN.2.GP1.1+ LEN.5.GP1.2+ |
| src-2.txt:41 | Los osos hacen fiesta: ¿alcanza para todos? | K:plan-count-measure | K-781 copy 8 (other package) | SPC.4.GP2.6 |
| src-2.txt:42 | Así es la fiesta en mi casa | K:family-traditions | K-978 copy 9 (other package) | ENS.3.GP2.1+ ENS.3.GP2.2+ |
| src-2.txt:43 | La fila de la piñata: ¿a quién le toca? | K:take-turns-share | K-713 copy 8 (other package) | LEN.1.GP1.3 HC.5.GP1.3 |
| src-2.txt:44 | Caminos de fiesta | K:pre-writing-strokes | grafomotricidad-facil-navidad-k236-29 | HC.3.GP2.3 |

### 17. Una carta y una rosca (`esp-reyes`, enero)

Regresamos de vacaciones con muchas cosas que contar. Una carta con dibujos sirve para pedir, saludar o dar las gracias; en la rosca del grupo hay un pedazo para cada quien.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:54 | Una carta con mis dibujos | K:my-own-message | K-190 copy 6 = 3 años, 1 = 4 años (new) | LEN.5.GP2.3 LEN.7.GP1.1+ |
| src-2.txt:55 | Un pedazo para ti, un pedazo para mí | K:fair-shares | K-130 copy 6 = 3 años, 1 = 4 años (new) | SPC.4.GP1.4+ SPC.4.GP2.6+ |
| src-2.txt:56 | La rosca: primero, después, al final | P:baking-steps | K-987 copy 6 = 3 años, 1 = 4 años (new) | SPC.6.GP1.5 HC.7.GP2.3+ |
| src-2.txt:57 | ¿Lo quiero o lo necesito? | K:wants-needs | clasificar-ciencias-facil-k212-2 | ENS.2.GP2.3 |
| src-2.txt:58 | Los picos de la corona | K:pre-writing-strokes | dibujos-para-repasar-facil-k423-3 | HC.3.GP2.3 |

### 18. Me cuido y me siento bien (`esp-salud`, enero)

En enero hay muchos catarros. No asustamos: enseñamos pocos gestos, muy repetidos, y jugamos a la doctora hasta que deje de dar miedo.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:68 | ¿Me ayudas, por favor? | K:ask-for-help | K-932 copy 6 = 3 años, 1 = 4 años (new) | HC.4.GP2.3+ LEN.1.GP1.1 |
| src-2.txt:69 | ¿Dura poquito o dura mucho? | K:how-long-does-it-take | K-138 copy 8 (other package) | SPC.6.GP2.5+ |
| src-2.txt:70 | Jugamos a la visita con la doctora | K:visit-the-doctor | K-994 copy 6 = 3 años, 1 = 4 años (new) | HC.6.GP2.5 HC.6.GP1.3+ |
| src-2.txt:71 | Estornudo en mi codo | K:germ-busters | K-711 copy 6 = 3 años, 1 = 4 años (new) | HC.6.GP2.3 |
| src-2.txt:72 | ¿Cómo viaja un catarro? | K:germs-spread-vaccines-help | K-901 copy 6 = 3 años, 1 = 4 años (new) | HC.6.GP2.2 |
| src-2.txt:73 | Lo que nos hace bien cuando estamos malitos | K:family-traditions | K-715 copy 9 (other package) | HC.6.GP2.1+ SPC.2.GP2.1+ |
| src-2.txt:74 | Me lavo las manos: arriba, abajo, entre los dedos | K:hygiene-habits | habitos-de-higiene-k382 | HC.6.GP1.1+ HC.6.GP1.2 |

### 19. Hielo, sol y chocolate caliente (`esp-frio-y-calor`, enero)

En enero las mañanas son frías en muchos lugares y al mediodía el sol calienta. Con un hielo y una sombra ya tenemos laboratorio.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:84 | Frío y caliente, lleno y vacío | K:opposites | antonimos-facil-k351-3 | LEN.3.GP1.3 |
| src-2.txt:85 | Vacío, a la mitad, lleno | K:compare-capacity | K-727 copy 6 = 3 años, 1 = 4 años (new) | SPC.6.GP1.4+ |
| src-2.txt:86 | ¿Qué le pasa al hielo? | K:snow-ice-melt | K-747 copy 8 (other package) | SPC.1.GP1.4 SPC.8.GP2.1 |
| src-2.txt:87 | Al sol o a la sombra: ¿dónde está más caliente? | K:sun-warms | K-703 copy 8 (other package) | SPC.3.GP2.2 |
| src-2.txt:88 | Me muevo con sol, con lluvia, con viento | K:move-in-all-weathers | K-101 copy 8 (other package) | HC.6.GP2.4+ |

### 20. Colores, manchas y alebrijes (`esp-arte`, enero)

Aquí nada queda mal. Mezclamos, manchamos, miramos obras de otros y aprendemos que a ti te puede gustar lo que a mí no.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:98 | Miro tu obra y te digo qué me gusta | K:share-and-celebrate | K-881 copy 8 (other package) | LEN.6.GP1.2 LEN.6.GP2.3+ LEN.9.GP1.3 |
| src-2.txt:99 | A mí me gusta, a ti no: está bien | K:opinions-i-hear | K-197 copy 8 (other package) | LEN.8.GP2.2+ LEN.8.GP2.5+ |
| src-2.txt:100 | El animal fantástico: ¿qué partes tiene? | K:picture-talk | K-083 copy 9 (other package) | LEN.8.GP2.1 LEN.8.GP1.4 LEN.8.GP2.3+ |
| src-2.txt:101 | Un círculo que se convierte en… | K:turn-a-shape-into-a-picture | K-770 copy 6 = 3 años, 1 = 4 años (new) | LEN.9.GP1.1 LEN.9.GP1.2 |
| src-2.txt:102 | Brocha, esponja, mano: ¿qué huella deja? | K:art-materials-and-tools | K-082 copy 6 = 3 años, 1 = 4 años (new) | SPC.8.GP2.2 SPC.7.GP1.2+ |
| src-2.txt:103 | Amarillo y azul: mezclamos con cuidado | K:safe-scientists | K-825 copy 6 = 3 años, 1 = 4 años (new) | SPC.7.GP2.3 SPC.7.GP1.3 |
| src-2.txt:104 | Listones de colores en el aire y en el papel | K:pre-writing-strokes | grafomotricidad-facil-colores-k236-34 | LEN.9.GP1.2+ HC.3.GP2.3 |

### 21. Tamales en la mesa (`esp-tamales`, febrero)

El 2 de febrero en muchas casas se comen tamales. Hablamos de lo que se come en cada familia, ponemos la mesa entre todos y nadie tiene que probar a la fuerza.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:11 | El desayuno: tamal, pan y un gato | K:read-picture-book | minilibros-k629-eldesayuno, minilibros-k631-eldesayuno | LEN.2.GP1.1+ LEN.5.GP1.2+ |
| src-3.txt:12 | Tortillas: la receta con dibujos | P:kitchen-lab | K-796 copy 8 (other package) | SPC.4.GP2.3 HC.7.GP1.3 |
| src-3.txt:13 | La comida de mi tierra | K:food-from-around-the-world | K-779 copy 8 (other package) | HC.7.GP2.2+ |
| src-3.txt:14 | Ponemos la mesa entre todos | K:shared-meal | K-969 copy 8 (other package) | HC.7.GP1.3 HC.7.GP2.3 |
| src-3.txt:15 | Esto no lo puedo comer | K:food-allergies-keep-friends-safe | K-802 copy 6 = 3 años, 1 = 4 años (new) | HC.7.GP2.1+ HC.8.GP1.3+ |
| src-3.txt:16 | Caminos de desayuno | K:pre-writing-strokes | grafomotricidad-facil-desayuno-k236-27 | HC.3.GP2.3 |

### 22. Una y otra vez: patrones (`esp-mat-patrones`)

Placed, not planned here: YEAR-ADAPT.es.math.md. 6 activities.

### 23. Lo que siento y mis amigos (`esp-emociones`, febrero)

Un niño de tres años siente mucho y tiene pocas palabras. Se las prestamos: “Estás enojado porque se cayó tu torre.” Todas las emociones caben; no todo lo que hacemos con ellas.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:27 | ¿Cómo se siente? Miro su cara y lo que pasó | K:feel-with-a-character | K-193 copy 8 (other package) | LEN.2.GP1.3+ LEN.2.GP1.1+ |
| src-3.txt:28 | ¿Cómo estoy hoy? Mi cara en el tablero | K:feelings | las-emociones-k335 | HC.4.GP2.1 |
| src-3.txt:29 | Juego a estar contento, triste, asustado | K:face-voice-body | K-874 copy 6 = 3 años, 1 = 4 años (new) | HC.4.GP1.1 LEN.4.GP1.2+ |
| src-3.txt:30 | ¿Qué me puso así? | K:what-made-me-feel | K-113 copy 6 = 3 años, 1 = 4 años (new) | HC.4.GP2.1 HC.4.GP1.2 |
| src-3.txt:31 | Huelo la flor, soplo la vela | K:calm-down | K-708 copy 8 (other package) | HC.4.GP1.4+ HC.4.GP2.4+ |
| src-3.txt:32 | ¿Quieres jugar conmigo? | K:making-a-new-friend | K-807 copy 8 (other package) | HC.5.GP1.1 |
| src-3.txt:33 | Dos niños, una pelota: hacemos las paces | K:solve-it-in-six-steps | K-900 copy 6 = 3 años, 1 = 4 años (new) | ENS.8.GP2.1 HC.5.GP1.3+ |

### 24. Sopla el viento, vuela el papalote (`esp-viento`, febrero)

En febrero y marzo sopla fuerte en muchos lugares. El viento no se ve, pero se ve lo que mueve: el pelo, la bandera, el papalote.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:43 | Mi papalote y el pájaro | K:read-picture-book | minilibros-k629-mipapalote, minilibros-k631-mipapalote | LEN.2.GP1.1+ LEN.2.GP1.3+ |
| src-3.txt:44 | ¿Qué querrá decir? Una palabra misteriosa | K:new-word-in-a-story | K-926 copy 6 = 3 años, 1 = 4 años (new) | LEN.3.GP2.3+ LEN.3.GP1.3 |
| src-3.txt:45 | La cola más larga del papalote | K:compare-with-a-strip | K-164 copy 8 (other package) | SPC.6.GP2.1 |
| src-3.txt:46 | ¿Hay viento? Me lo dice el rehilete | K:wind-watch | K-688 copy 6 = 3 años, 1 = 4 años (new) | SPC.3.GP1.2+ |
| src-3.txt:47 | El aire está aquí aunque no lo vea | K:air-is-there | K-051 copy 8 (other package) | SPC.1.GP1.4+ ENS.1.GP2.1+ |
| src-3.txt:48 | El papalote y sus hilos enroscados | K:pre-writing-strokes | dibujos-para-repasar-facil-k424-6 | HC.3.GP2.3 |

### 25. Suena, canta y baila (`esp-musica`, marzo)

La música entra por el cuerpo. Cantamos rondas que saben las abuelas, buscamos qué suena y hacemos instrumentos con lo que hay.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:58 | Jugamos juntos a la rueda de San Miguel | K:teach-a-game | K-086 copy 8 (other package) | HC.5.GP2.2 LEN.3.GP1.1+ |
| src-3.txt:59 | Doña Blanca: llevo el pulso con las palmas | K:rhyme-and-beat-in-poems | K-910 copy 8 (other package) | LEN.3.GP2.1 LEN.3.GP2.2 |
| src-3.txt:60 | Los elefantes en la telaraña: canto y cuento | K:move-and-count | K-088 copy 8 (other package) | SPC.4.GP1.2 |
| src-3.txt:61 | ¿Qué suena? Lo escucho y lo imito | K:listening-to-noises | K-903 copy 6 = 3 años, 1 = 4 años (new) | SPC.8.GP1.3 SPC.8.GP2.4 |
| src-3.txt:62 | Mi maraca suena así | K:build-instruments | K-784 copy 8 (other package) | ENS.3.GP1.3+ |
| src-3.txt:63 | ¿Qué siente esta canción? | K:face-voice-body | K-874 copy 7 = 3 años, 2 = 4 años (new) | LEN.8.GP1.3+ |
| src-3.txt:64 | Bailan los listones | K:pre-writing-strokes | dibujos-para-repasar-facil-k424-5 | HC.3.GP2.3 |

### 26. Grande, largo, pesado (`esp-mat-largo-pesado`)

Placed, not planned here: YEAR-ADAPT.es.math.md. 7 activities.

### 27. Flores, colibríes y jacarandas (`esp-primavera`, marzo)

En marzo las jacarandas pintan las calles de morado en muchas ciudades y los colibríes buscan flores. Salimos con los cinco sentidos y poca prisa.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:75 | El colibrí llega a la flor | K:read-picture-book | minilibros-k629-elcolibri, minilibros-k631-elcolibri | LEN.2.GP1.1+ SPC.1.GP2.1+ |
| src-3.txt:76 | Hoja, piedra… ¿qué sigue? | P:nature-pattern-mat | K-154 copy 8 (other package) | SPC.5.GP2.7 |
| src-3.txt:77 | La jacaranda en flor | K:our-tree-through-the-year | K-962 copy 8 (other package) | SPC.1.GP2.2 SPC.1.GP1.2+ |
| src-3.txt:78 | Lotería del patio: lo busco, lo huelo, lo toco | K:nature-with-all-senses | K-998 copy 6 = 3 años, 1 = 4 años (new) | ENS.1.GP1.1 SPC.1.GP1.1+ SPC.3.GP1.2+ |
| src-3.txt:79 | ¿Qué tiene una planta? ¿Qué necesita? | K:plant-needs | partes-de-la-planta-k376 | SPC.1.GP2.2 ENS.1.GP2.1 |
| src-3.txt:80 | El camino hasta la flor | K:pre-writing-strokes | grafomotricidad-facil-flores-k236-45 | HC.3.GP2.3 |

### 28. Había una vez un lobo… (`esp-cuentos`, abril)

Un cuento se pide otra vez y otra vez. Lo contamos igual, lo actuamos con títeres y, cuando ya es suyo, le cambiamos el lobo.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:90 | Los tres cochinitos: al principio, después, al final | K:retell-beginning-middle-end | K-941 copy 8 (other package) | LEN.2.GP1.1 LEN.2.GP2.1 |
| src-3.txt:91 | Caperucita con títeres | K:characters-in-a-play | K-944 copy 6 = 3 años, 1 = 4 años (new) | LEN.2.GP2.2+ HC.4.GP1.1+ |
| src-3.txt:92 | ¿Y si el lobo fuera bueno? | K:compare-two-stories | K-943 copy 6 = 3 años, 1 = 4 años (new) | LEN.2.GP2.3+ |
| src-3.txt:93 | Mi cuento preferido | K:choose-a-book-and-read | K-951 copy 8 (other package) | LEN.5.GP2.4+ LEN.5.GP2.1+ |
| src-3.txt:94 | Los tres osos: chico, mediano, grande | K:story-sequencing | K-743 copy 6 = 3 años, 1 = 4 años (new) | SPC.7.GP1.2+ |
| src-3.txt:95 | ¿De qué es esta casa? | K:homes-near-school | K-292 copy 8 (other package) | ENS.2.GP2.3+ |
| src-3.txt:96 | Al patito le falta algo: lo termino | K:how-to-draw | como-dibujar-facil-k403-3 | HC.3.GP2.3+ |

### 29. Siembro, riego y espero (`esp-huerto`, abril)

Sembrar enseña a esperar. Una lata, tierra y agua bastan, también donde no hay jardín. Si algo no brota, también aprendemos.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:106 | Dibujo lo que sé | K:fact-draw-label-write | K-676 copy 8 (other package) | SPC.1.GP2.6 LEN.5.GP2.2 |
| src-3.txt:107 | ¿De qué juntamos más? | K:make-a-picture-graph | K-823 copy 8 (other package) | SPC.7.GP2.2+ |
| src-3.txt:108 | Mi frijol, día por día | K:seed-journal | K-702 copy 8 (other package) | SPC.1.GP2.3 SPC.1.GP2.2 |
| src-3.txt:109 | Nuestro huerto en una lata | K:kita-garden | K-972 copy 8 (other package) | ENS.2.GP2.2 SPC.1.GP1.3 |
| src-3.txt:110 | Repaso la maceta y la coloreo | K:pre-writing-strokes | dibujos-para-repasar-facil-k425-4 | HC.3.GP2.3 |

### 30. Animales grandes y crías (`esp-animales`, abril)

A los tres años casi todo se puede contar con animales. Los imitamos, los cuidamos y aprendemos a preguntar antes de tocar.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:120 | Tito, el tlacuache, busca cama | K:story-who-where | K-742 copy 8 (other package) | LEN.2.GP1.2 LEN.2.GP1.3 |
| src-3.txt:121 | Uno por uno: cuento y hago una marca | K:count-and-mark | K-772 copy 8 (other package) | SPC.4.GP2.3 |
| src-3.txt:122 | ¿Qué come la vaca? | K:animal-food | K-691 copy 6 = 3 años, 1 = 4 años (new) | SPC.1.GP2.1 |
| src-3.txt:123 | Cada cría con su animal grande | K:animal-babies | relacionar-ciencias-facil-k205-2 | SPC.1.GP2.1 |
| src-3.txt:124 | Lo cuido y lo respeto | K:caring-for-animals | K-971 copy 8 (other package) | ENS.1.GP1.2 ENS.1.GP2.2+ |
| src-3.txt:125 | Los pequeños llegan con quien los cuida | K:mazes | juegos-de-laberinto-facil-k408-2 | HC.3.GP2.3 |

### 31. Tengo derecho a jugar (`esp-derechos`, abril)

El 30 de abril es el día de las niñas y los niños. Lo celebramos con lo más serio que hay: jugar, decidir y ser escuchado.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:135 | Yo lo digo, tú lo escribes | K:dictate-a-story | K-907 copy 8 (other package) | LEN.7.GP2.2+ |
| src-3.txt:136 | Votamos: ¿pelota o escondidillas? | K:children-conference | K-966 copy 6 = 3 años, 1 = 4 años (new) | ENS.6.GP2.5 HC.5.GP2.3 |
| src-3.txt:137 | Niñas y niños tenemos derechos | K:rights-of-every-child | K-751 copy 8 (other package) | ENS.6.GP1.1 ENS.6.GP1.2+ ENS.6.GP2.4 |
| src-3.txt:138 | ¿Es justo para todos? | K:fair-for-everyone | K-721 copy 8 (other package) | ENS.6.GP2.2+ |
| src-3.txt:139 | Cada quien juega a su manera | K:everyone-learns-their-way | K-852 copy 8 (other package) | ENS.7.GP1.2 LEN.1.GP1.2+ |
| src-3.txt:140 | Un juego que nadie conoce | K:invent-a-game | K-100 copy 8 (other package) | HC.5.GP2.1 HC.1.GP1.1+ |

### 32. La tiendita y los juegos (`esp-mat-tiendita`)

Placed, not planned here: YEAR-ADAPT.es.math.md. 7 activities.

### 33. Gracias a quien me cuida (`esp-gracias`, mayo)

En mayo hay días para mamás y maestros. Aquí damos las gracias a la persona que cada quien elija: mamá, abuela, papá, tía, vecino. A nadie le falta alguien en la hoja.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:12 | Gracias por… me lo escribes | K:class-thank-you-note | K-880 copy 8 (other package) | LEN.7.GP1.1+ LEN.7.GP2.1+ |
| src-4.txt:13 | Se asoma una flor: ¿cuál es? | K:shadow-closure | discriminacion-visual-facil-flores-k069-3 | SPC.7.GP1.2+ |
| src-4.txt:14 | A quién le cuento un secreto que pesa | K:trusted-adults | K-707 copy 8 (other package) | HC.4.GP2.2 HC.4.GP2.3 |
| src-4.txt:15 | ¿Con quién me siento bien? | K:what-makes-a-grown-up-trusted | K-773 copy 6 = 3 años, 1 = 4 años (new) | HC.4.GP1.3+ HC.4.GP2.2 |
| src-4.txt:16 | El cartel de nuestros derechos | K:rights-of-every-child | K-142 copy 8 (other package) | ENS.6.GP2.1+ ENS.6.GP2.3 |
| src-4.txt:17 | Dibujo paso a paso un regalo: el gato | K:how-to-draw | como-dibujar-facil-k401-2 | LEN.9.GP1.2+ HC.3.GP2.3+ |

### 34. ¿En qué trabajan? (`esp-oficios`, mayo)

Trabaja la doctora y trabaja quien cocina en casa. Miramos qué hace cada quien, a quién le ayuda, y vemos mujeres y hombres en todos los oficios.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:27 | Llega el cartero: ¡una carta para el perro! | K:read-picture-book | minilibros-k629-llegaelcartero, minilibros-k631-llegaelcartero | LEN.5.GP2.1+ LEN.5.GP1.1+ |
| src-4.txt:28 | ¿De qué herramientas hay más? | K:compare-groups | comparar-cantidades-facil-herramientas-k641 | SPC.4.GP2.4 |
| src-4.txt:29 | ¿Quién usa esto en su trabajo? | K:community-helpers | relacionar-ciencias-facil-k213-2 | ENS.5.GP2.1 |
| src-4.txt:30 | ¿Quién trabaja en nuestra escuela? | K:school-helpers | K-961 copy 6 = 3 años, 1 = 4 años (new) | ENS.5.GP2.1 |
| src-4.txt:31 | También en casa se trabaja | K:goods-and-services | K-979 copy 6 = 3 años, 1 = 4 años (new) | ENS.5.GP1.1+ ENS.5.GP1.2+ ENS.5.GP2.2+ |
| src-4.txt:32 | La bombera busca su camión | K:mazes | juegos-de-laberinto-facil-k405-8 | HC.3.GP2.3 |

### 35. Lugares y palabras de mi tierra (`esp-mi-tierra`, mayo)

México es mar, montaña, selva y desierto, y en él se hablan muchas lenguas. Empezamos por lo que cada quien conoce: su calle, su cerro, su manera de decir hola.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:42 | Una flor, muchas lenguas | K:bilingual-cards | K-906 copy 8 (other package) | LEN.4.GP1.1 LEN.4.GP2.1+ LEN.4.GP2.2+ |
| src-4.txt:43 | ¿Lo hizo la naturaleza o lo hizo una persona? | K:natural-made | clasificar-ciencias-facil-k214-3 | SPC.7.GP2.1+ SPC.8.GP1.2 |
| src-4.txt:44 | Mar, desierto, selva, montaña | K:what-is-this-place-like | K-982 copy 8 (other package) | SPC.5.GP1.2 |
| src-4.txt:45 | Lugares que cuidamos | K:visit-nearby | NEEDS es-theme-2 | ENS.3.GP2.4 |
| src-4.txt:46 | ¿Qué veo en la ciudad? ¿Qué veo en el campo? | K:town-and-country | K-777 copy 6 = 3 años, 1 = 4 años (new) | SPC.5.GP1.2+ |
| src-4.txt:47 | Subo el cerro, bajo el cerro | K:pre-writing-strokes | dibujos-para-repasar-facil-k423-4 | HC.3.GP2.3 |

### 36. ¡Ya llegó la lluvia! (`esp-lluvia`, junio)

Entre mayo y junio empiezan las lluvias en gran parte del país. Hay charcos, ranas y muchas preguntas. Primero cada quien dice su idea, después probamos.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:57 | Llueve: paraguas, botas y una rana | K:read-picture-book | minilibros-k629-llueve, minilibros-k631-llueve | LEN.2.GP1.1+ SPC.1.GP1.2+ |
| src-4.txt:58 | ¿Cuánto llovió hoy? | K:rain-gauge | K-689 copy 6 = 3 años, 1 = 4 años (new) | SPC.3.GP1.4+ |
| src-4.txt:59 | La nube de esponja: pienso, pruebo, veo | K:predict-and-observe | K-771 copy 6 = 3 años, 1 = 4 años (new) | SPC.1.GP2.4 SPC.3.GP2.1 |
| src-4.txt:60 | Cada quien tiene una idea | K:good-science-listeners | K-827 copy 6 = 3 años, 1 = 4 años (new) | SPC.3.GP2.3 SPC.3.GP1.3 |
| src-4.txt:61 | Nos preparamos para la lluvia fuerte | K:weather-ready | K-690 copy 8 (other package) | HC.8.GP2.3 |
| src-4.txt:62 | El paraguas y el charco | K:pre-writing-strokes | dibujos-para-repasar-facil-k418-5 | HC.3.GP2.3 |

### 37. Bichos: miro y no toco (`esp-bichos`, junio)

Con las lluvias salen hormigas, caracoles y mariposas. Los miramos de cerca, con lupa, y los dejamos en su casa.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:72 | La catarina: escucho y descubro | K:fact-text-key-details | K-945 copy 6 = 3 años, 1 = 4 años (new) | SPC.1.GP2.5+ LEN.5.GP2.1+ |
| src-4.txt:73 | Las alas de la mariposa son iguales | K:mirror-image | K-108 copy 6 = 3 años, 1 = 4 años (new) | SPC.5.GP2.5+ |
| src-4.txt:74 | ¿Cuántas patas tiene? | K:garden-minibeasts | K-973 copy 8 (other package) | SPC.3.GP1.2 |
| src-4.txt:75 | Me enrollo, duermo, vuelo: la oruga | P:caterpillar-to-butterfly | K-996 copy 6 = 3 años, 1 = 4 años (new) | SPC.1.GP2.1 SPC.1.GP2.3+ |
| src-4.txt:76 | Preguntamos, miramos y lo supimos | K:we-found-out | K-890 copy 8 (other package) | SPC.1.GP1.2 SPC.1.GP2.5 |
| src-4.txt:77 | La catarina va al girasol | K:mazes | juegos-de-laberinto-facil-k406-3 | HC.3.GP2.3 |

### 38. Cuido la Tierra y ella me cuida (`esp-cuidar-la-tierra`, junio)

El 5 de junio es el Día Mundial del Medio Ambiente. A los tres años cuidar es cosa chiquita y de verdad: cerrar la llave, recoger, arreglar.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:87 | Un cartel para que todos cuidemos | K:posters-persuade | K-949 copy 8 (other package) | ENS.1.GP2.3+ LEN.7.GP2.2+ |
| src-4.txt:88 | ¿En qué bote va? | K:recycling | separacion-de-basura-facil-k357-7 | SPC.7.GP2.2+ ENS.2.GP2.4+ |
| src-4.txt:89 | Cierro la llave, apago la luz | K:good-for-tomorrow | K-778 copy 8 (other package) | ENS.1.GP1.3+ ENS.1.GP1.4 ENS.2.GP1.4+ |
| src-4.txt:90 | ¡Se puede arreglar! | K:repair-not-throw-away | K-976 copy 8 (other package) | ENS.2.GP2.4 ENS.2.GP2.5+ |
| src-4.txt:91 | La cáscara vuelve a la tierra | P:peel-to-soil | K-151 copy 6 = 3 años, 1 = 4 años (new) | ENS.2.GP1.1+ SPC.1.GP2.3+ |
| src-4.txt:92 | Ayudamos a nuestra comunidad | K:helping-others | K-786 copy 8 (other package) | HC.5.GP2.4+ |
| src-4.txt:93 | Un estanque limpio: repaso y coloreo | K:pre-writing-strokes | dibujos-para-repasar-facil-k425-5 | HC.3.GP2.3 |

### 39. Me muevo por mi calle (`esp-en-la-calle`, junio)

En camión, en bici, a pie o en brazos: todos llegamos. Aprendemos tres cosas para la calle: mano, banqueta, mirar.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:103 | A la escuela: en camión, en bici, a pie | K:read-picture-book | minilibros-k629-alaescuela, minilibros-k631-alaescuela | LEN.2.GP1.1+ LEN.5.GP1.2+ |
| src-4.txt:104 | Leo los letreros de mi calle | K:print-around-us | K-905 copy 8 (other package) | LEN.5.GP1.1 LEN.5.GP2.1 |
| src-4.txt:105 | ¿Por tierra, por agua o por aire? | K:transport-flying | clasificar-ciencias-facil-k206-2 | SPC.7.GP2.1+ |
| src-4.txt:106 | Alto, miro y doy la mano | K:road-safety | educacion-vial-facil-k369-7 | HC.8.GP1.2+ |
| src-4.txt:107 | ¿Por dónde cruzamos? | K:school-way-practice | K-977 copy 6 = 3 años, 1 = 4 años (new) | HC.8.GP2.2 |
| src-4.txt:108 | Acuerdos para jugar seguros | K:safe-places-to-play | K-804 copy 6 = 3 años, 1 = 4 años (new) | HC.8.GP1.4+ HC.8.GP1.3 HC.8.GP1.1 |
| src-4.txt:109 | Le falta algo al tren: lo termino | K:how-to-draw | como-dibujar-facil-k403-2 | HC.3.GP2.3+ |

### 40. Al agua, siempre con alguien (`esp-mar`, junio)

Mar, río o tina: el agua atrae a todos. Jugamos con ella con mucho gusto y una regla que no cambia: siempre con una persona adulta al alcance del brazo.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:119 | Veo el mar: ballena, pulpo y cangrejo | K:read-picture-book | minilibros-k629-veoelmar, minilibros-k631-veoelmar | LEN.2.GP1.1+ LEN.2.GP1.2+ |
| src-4.txt:120 | La tortuga y sus partes | K:fact-draw-label-write | K-675 copy 8 (other package) | SPC.1.GP2.6 SPC.1.GP2.1+ |
| src-4.txt:121 | El mapa del tesoro para un amigo | K:treasure-map-for-a-friend | K-183 copy 6 = 3 años, 1 = 4 años (new) | SPC.5.GP2.4 SPC.5.GP2.3+ |
| src-4.txt:122 | ¿Cuántos cubos lleva mi barco? | K:boat-test | K-700 copy 6 = 3 años, 1 = 4 años (new) | SPC.8.GP1.1+ SPC.8.GP2.1+ |
| src-4.txt:123 | Al agua, siempre con una persona adulta | P:safe-at-the-water | K-159 copy 6 = 3 años, 1 = 4 años (new) | HC.8.GP2.1 |
| src-4.txt:124 | ¿Está vivo o no? La concha, el pez, la piedra | K:living-nonliving | clasificar-ciencias-facil-k201-2 | ENS.1.GP2.2+ |
| src-4.txt:125 | La ola que se enrosca | K:pre-writing-strokes | dibujos-para-repasar-facil-k424-4 | HC.3.GP2.3 |

### 41. Mira cuánto crecí (`esp-hasta-pronto`, julio)

El año termina y todos crecimos. Miramos fotos, recordamos con dibujos y decimos hasta pronto con calma, porque despedirse también se aprende.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:135 | Mi mejor recuerdo del año | K:small-moment-draw-write | K-920 copy 8 (other package) | LEN.6.GP1.1 LEN.6.GP1.3 LEN.6.GP2.1 |
| src-4.txt:136 | Enseño mi dibujo y me hacen una pregunta | K:authors-chair-add-detail | K-679 copy 8 (other package) | LEN.6.GP2.2+ LEN.6.GP2.4 LEN.9.GP2.2+ |
| src-4.txt:137 | Nuestro año en cuatro dibujos | K:school-year-frieze | K-092 copy 6 = 3 años, 1 = 4 años (new) | SPC.6.GP2.5+ |
| src-4.txt:138 | Mi historia en fotos | K:human-life-cycle | K-471 copy 6 = 3 años, 1 = 4 años (new) | ENS.4.GP1.1+ ENS.4.GP2.1+ SPC.3.GP2.4+ |
| src-4.txt:139 | Antes se hacía así, hoy se hace así | K:long-ago-today | K-716 copy 8 (other package) | ENS.4.GP2.2 |
| src-4.txt:140 | Gorros para la fiesta de despedida | K:pre-writing-strokes | dibujos-para-repasar-k423-8 | HC.3.GP2.3 |

~ = the crosswalk says “prepares” today; + = row wanted, see below.

## Goals of the Fase 2, 1.º and 2.º

| Goal | Taught in (week: lesson) |
|---|---|
| LEN.1.GP2.2 | mi-salon: Hablo yo, escuchas tú; me-visto: Ponle el suéter al oso |
| LEN.1.GP1.2 | derechos: Cada quien juega a su manera |
| LEN.1.GP2.3 | mis-juguetes: Cuéntame más de tu juguete |
| LEN.2.GP1.1 | cuentos: Los tres cochinitos: al principio, después, al final; mi-casa: Todo limpio: la escoba, la cubeta y el pato; luna-y-noche: ¿Quién hace uuu? El búho y la noche; and 8 more |
| LEN.2.GP2.1 | cuentos: Los tres cochinitos: al principio, después, al final; milpa: Mi frijol: agua, luz y paciencia |
| LEN.2.GP1.2 | animales: Tito, el tlacuache, busca cama; mar: Veo el mar: ballena, pulpo y cangrejo |
| LEN.2.GP2.2 | cuentos: Caperucita con títeres |
| LEN.2.GP2.3 | cuentos: ¿Y si el lobo fuera bueno? |
| LEN.2.GP1.3 | animales: Tito, el tlacuache, busca cama; luna-y-noche: ¿Quién hace uuu? El búho y la noche; emociones: ¿Cómo se siente? Miro su cara y lo que pasó; and 1 more |
| LEN.3.GP2.3 | viento: ¿Qué querrá decir? Una palabra misteriosa |
| LEN.4.GP1.1 | mi-tierra: Una flor, muchas lenguas |
| LEN.4.GP2.1 | mi-tierra: Una flor, muchas lenguas |
| LEN.4.GP1.2 | emociones: Juego a estar contento, triste, asustado |
| LEN.4.GP2.2 | mi-tierra: Una flor, muchas lenguas |
| LEN.5.GP2.1 | en-la-calle: Leo los letreros de mi calle; cuentos: Mi cuento preferido; oficios: Llega el cartero: ¡una carta para el perro!; and 1 more |
| LEN.5.GP2.2 | huerto: Dibujo lo que sé |
| LEN.5.GP1.2 | mi-familia: La cobija de Dulce: esto me recuerda a…; mercado: En el tianguis: papaya, sandía… ¡y un perro!; posadas: Dale, dale: la piñata; and 2 more |
| LEN.5.GP2.3 | reyes: Una carta con mis dibujos |
| LEN.5.GP2.4 | cuentos: Mi cuento preferido |
| LEN.6.GP1.1 | hasta-pronto: Mi mejor recuerdo del año |
| LEN.6.GP2.1 | hasta-pronto: Mi mejor recuerdo del año |
| LEN.6.GP1.2 | arte: Miro tu obra y te digo qué me gusta |
| LEN.6.GP2.2 | hasta-pronto: Enseño mi dibujo y me hacen una pregunta |
| LEN.6.GP1.3 | hasta-pronto: Mi mejor recuerdo del año |
| LEN.6.GP2.3 | arte: Miro tu obra y te digo qué me gusta |
| LEN.6.GP2.4 | hasta-pronto: Enseño mi dibujo y me hacen una pregunta |
| LEN.7.GP1.1 | reyes: Una carta con mis dibujos; gracias: Gracias por… me lo escribes |
| LEN.7.GP2.1 | gracias: Gracias por… me lo escribes |
| LEN.7.GP2.2 | derechos: Yo lo digo, tú lo escribes; cuidar-la-tierra: Un cartel para que todos cuidemos |
| LEN.7.GP2.3 | mi-salon: Pongo mi nombre: ya llegué |
| LEN.7.GP1.3 | soy-yo: Las letras que son mías; bienvenida: Mi gancho tiene un dibujo |
| LEN.7.GP1.4 | soy-yo: Las letras que son mías |
| LEN.7.GP2.4 | soy-yo: Las letras que son mías |
| LEN.8.GP1.1 | dia-de-muertos: Miro un papel picado y digo lo que veo |
| LEN.8.GP2.1 | arte: El animal fantástico: ¿qué partes tiene? |
| LEN.8.GP1.2 | dia-de-muertos: Miro un papel picado y digo lo que veo |
| LEN.8.GP2.2 | arte: A mí me gusta, a ti no: está bien |
| LEN.8.GP2.3 | arte: El animal fantástico: ¿qué partes tiene? |
| LEN.8.GP1.3 | musica: ¿Qué siente esta canción? |
| LEN.8.GP1.4 | arte: El animal fantástico: ¿qué partes tiene? |
| LEN.8.GP2.4 | mi-familia: La cobija de Dulce: esto me recuerda a… |
| LEN.8.GP2.5 | arte: A mí me gusta, a ti no: está bien |
| LEN.9.GP1.1 | arte: Un círculo que se convierte en… |
| LEN.9.GP1.2 | arte: Un círculo que se convierte en…; arte: Listones de colores en el aire y en el papel; gracias: Dibujo paso a paso un regalo: el gato |
| LEN.9.GP2.2 | hasta-pronto: Enseño mi dibujo y me hacen una pregunta |
| LEN.9.GP1.3 | arte: Miro tu obra y te digo qué me gusta |
| SPC.1.GP1.1 | primavera: Lotería del patio: lo busco, lo huelo, lo toco |
| SPC.1.GP2.1 | animales: ¿Qué come la vaca?; animales: Cada cría con su animal grande; bichos: Me enrollo, duermo, vuelo: la oruga; and 2 more |
| SPC.1.GP1.2 | bichos: Preguntamos, miramos y lo supimos; primavera: La jacaranda en flor; lluvia: Llueve: paraguas, botas y una rana |
| SPC.1.GP2.2 | primavera: La jacaranda en flor; primavera: ¿Qué tiene una planta? ¿Qué necesita?; huerto: Mi frijol, día por día; and 2 more |
| SPC.1.GP1.3 | huerto: Nuestro huerto en una lata |
| SPC.1.GP2.3 | huerto: Mi frijol, día por día; bichos: Me enrollo, duermo, vuelo: la oruga; cuidar-la-tierra: La cáscara vuelve a la tierra |
| SPC.1.GP1.4 | frio-y-calor: ¿Qué le pasa al hielo?; viento: El aire está aquí aunque no lo vea |
| SPC.1.GP2.4 | lluvia: La nube de esponja: pienso, pruebo, veo |
| SPC.1.GP2.5 | bichos: Preguntamos, miramos y lo supimos; bichos: La catarina: escucho y descubro |
| SPC.1.GP2.6 | huerto: Dibujo lo que sé; mar: La tortuga y sus partes |
| SPC.2.GP1.1 | mi-casa: Lo que saben en mi casa |
| SPC.2.GP2.1 | salud: Lo que nos hace bien cuando estamos malitos |
| SPC.2.GP1.2 | mi-casa: Lo que saben en mi casa |
| SPC.2.GP2.2 | mi-casa: Lo que saben en mi casa |
| SPC.2.GP1.3 | luna-y-noche: El conejo en la luna |
| SPC.2.GP2.3 | luna-y-noche: El conejo en la luna |
| SPC.3.GP1.1 | luna-y-noche: La luna de esta noche |
| SPC.3.GP2.1 | lluvia: La nube de esponja: pienso, pruebo, veo |
| SPC.3.GP1.2 | bichos: ¿Cuántas patas tiene?; viento: ¿Hay viento? Me lo dice el rehilete; primavera: Lotería del patio: lo busco, lo huelo, lo toco |
| SPC.3.GP2.2 | frio-y-calor: Al sol o a la sombra: ¿dónde está más caliente? |
| SPC.3.GP1.3 | lluvia: Cada quien tiene una idea |
| SPC.3.GP1.4 | lluvia: ¿Cuánto llovió hoy? |
| SPC.3.GP2.3 | lluvia: Cada quien tiene una idea |
| SPC.3.GP1.5 | mi-cuerpo: ¿Cuántas manos? ¿Cuántas narices?; mi-cuerpo: ¿Con qué lo siento?; mi-cuerpo: ¿Por dónde me doblo? |
| SPC.3.GP2.4 | hasta-pronto: Mi historia en fotos |
| SPC.5.GP1.2 | mi-tierra: Mar, desierto, selva, montaña; mi-tierra: ¿Qué veo en la ciudad? ¿Qué veo en el campo? |
| SPC.5.GP2.3 | mi-casa: Arriba, abajo, junto: ¿dónde está?; bienvenida: ¿Dónde como? ¿Dónde me lavo las manos?; mar: El mapa del tesoro para un amigo |
| SPC.5.GP2.4 | mar: El mapa del tesoro para un amigo |
| SPC.6.GP1.5 | luna-y-noche: ¿En la mañana, en la tarde o en la noche?; me-visto: Primero los calcetines, después los zapatos; reyes: La rosca: primero, después, al final |
| SPC.6.GP2.4 | mis-juguetes: Primero jugamos a esto, luego a lo otro |
| SPC.6.GP2.5 | luna-y-noche: ¿En la mañana, en la tarde o en la noche?; salud: ¿Dura poquito o dura mucho?; hasta-pronto: Nuestro año en cuatro dibujos |
| SPC.7.GP1.1 | mi-salon: Una imagen para cada caja; bienvenida: El estante de los juguetes: ¿qué está fuera de lugar? |
| SPC.7.GP2.1 | mi-tierra: ¿Lo hizo la naturaleza o lo hizo una persona?; en-la-calle: ¿Por tierra, por agua o por aire? |
| SPC.7.GP1.2 | me-visto: Calcetines de dos en dos; mi-familia: Chico, mediano, grande: ¿de quién es?; arte: Brocha, esponja, mano: ¿qué huella deja?; and 2 more |
| SPC.7.GP2.2 | huerto: ¿De qué juntamos más?; cuidar-la-tierra: ¿En qué bote va? |
| SPC.7.GP1.3 | arte: Amarillo y azul: mezclamos con cuidado |
| SPC.7.GP2.3 | arte: Amarillo y azul: mezclamos con cuidado |
| SPC.8.GP2.2 | arte: Brocha, esponja, mano: ¿qué huella deja? |
| SPC.8.GP1.3 | musica: ¿Qué suena? Lo escucho y lo imito |
| SPC.8.GP2.3 | mis-juguetes: Un frasco sirve para… ¡muchas cosas! |
| SPC.8.GP2.4 | musica: ¿Qué suena? Lo escucho y lo imito |
| SPC.9.GP1.1 | mi-casa: ¿Qué me ayuda? Escoba, cuchara, regadera |
| SPC.9.GP2.1 | mis-juguetes: ¿Cómo crees que funciona? |
| SPC.9.GP1.2 | mis-juguetes: ¿Cómo crees que funciona? |
| SPC.9.GP2.2 | mis-juguetes: Un frasco sirve para… ¡muchas cosas! |
| ENS.1.GP1.1 | primavera: Lotería del patio: lo busco, lo huelo, lo toco |
| ENS.1.GP2.1 | primavera: ¿Qué tiene una planta? ¿Qué necesita?; viento: El aire está aquí aunque no lo vea |
| ENS.1.GP1.2 | animales: Lo cuido y lo respeto |
| ENS.1.GP2.2 | animales: Lo cuido y lo respeto; mar: ¿Está vivo o no? La concha, el pez, la piedra |
| ENS.1.GP1.3 | cuidar-la-tierra: Cierro la llave, apago la luz |
| ENS.1.GP2.3 | cuidar-la-tierra: Un cartel para que todos cuidemos |
| ENS.1.GP1.4 | cuidar-la-tierra: Cierro la llave, apago la luz |
| ENS.2.GP2.1 | milpa: Del maíz a la tortilla |
| ENS.2.GP2.2 | huerto: Nuestro huerto en una lata |
| ENS.2.GP1.2 | milpa: ¿Dónde crece? Bajo la tierra, en la planta, en el árbol |
| ENS.2.GP1.3 | me-visto: De la planta de algodón a la playera |
| ENS.2.GP2.3 | reyes: ¿Lo quiero o lo necesito?; cuentos: ¿De qué es esta casa? |
| ENS.2.GP1.4 | cuidar-la-tierra: Cierro la llave, apago la luz |
| ENS.2.GP2.4 | cuidar-la-tierra: ¡Se puede arreglar!; cuidar-la-tierra: ¿En qué bote va? |
| ENS.2.GP2.5 | cuidar-la-tierra: ¡Se puede arreglar! |
| ENS.3.GP1.1 | fiestas-patrias: La campana del 16 de septiembre; dia-de-muertos: Quien la celebra, la cuenta |
| ENS.3.GP2.1 | posadas: Así es la fiesta en mi casa |
| ENS.3.GP2.2 | posadas: Así es la fiesta en mi casa |
| ENS.3.GP1.2 | dia-de-muertos: Quien la celebra, la cuenta |
| ENS.3.GP1.3 | fiestas-patrias: Mi librito de la fiesta; musica: Mi maraca suena así |
| ENS.3.GP2.3 | fiestas-patrias: La bandera y su águila; fiestas-patrias: La campana del 16 de septiembre |
| ENS.3.GP2.4 | mi-tierra: Lugares que cuidamos |
| ENS.3.GP2.5 | dia-de-muertos: Quien la celebra, la cuenta |
| ENS.4.GP1.1 | hasta-pronto: Mi historia en fotos |
| ENS.4.GP2.1 | hasta-pronto: Mi historia en fotos |
| ENS.4.GP1.2 | mi-familia: En mi casa lo hacemos así; soy-yo: El tren de los cumpleaños |
| ENS.4.GP2.2 | hasta-pronto: Antes se hacía así, hoy se hace así |
| ENS.5.GP1.1 | oficios: También en casa se trabaja |
| ENS.5.GP2.1 | oficios: ¿Quién usa esto en su trabajo?; oficios: ¿Quién trabaja en nuestra escuela?; mercado: Jugamos al puesto: ¿qué me da? |
| ENS.5.GP2.2 | oficios: También en casa se trabaja |
| ENS.5.GP1.2 | oficios: También en casa se trabaja |
| ENS.5.GP1.3 | mi-casa: Hoy me toca: la tarea del día |
| ENS.6.GP1.1 | derechos: Niñas y niños tenemos derechos |
| ENS.6.GP2.1 | gracias: El cartel de nuestros derechos |
| ENS.6.GP2.2 | derechos: ¿Es justo para todos? |
| ENS.6.GP1.2 | derechos: Niñas y niños tenemos derechos |
| ENS.6.GP2.3 | gracias: El cartel de nuestros derechos |
| ENS.6.GP2.4 | derechos: Niñas y niños tenemos derechos |
| ENS.6.GP2.5 | derechos: Votamos: ¿pelota o escondidillas? |
| ENS.7.GP1.1 | soy-yo: Me gusta, me gusta más |
| ENS.7.GP2.1 | mi-familia: En mi casa lo hacemos así |
| ENS.7.GP1.2 | derechos: Cada quien juega a su manera; soy-yo: ¿En qué nos parecemos tú y yo? |
| ENS.7.GP2.2 | mi-familia: Muchas familias, muchas maneras |
| ENS.8.GP1.1 | mi-salon: Nuestros acuerdos en imágenes |
| ENS.8.GP2.1 | emociones: Dos niños, una pelota: hacemos las paces |
| ENS.8.GP1.2 | mi-salon: Palabras que abrazan |
| ENS.8.GP2.2 | mi-casa: Hoy me toca: la tarea del día |
| ENS.8.GP1.3 | mi-salon: Palabras que abrazan |
| HC.1.GP1.1 | derechos: Un juego que nadie conoce |
| HC.1.GP2.1 | soy-yo: Ya puedo, todavía aprendo; soy-yo: Me gusta, me gusta más |
| HC.1.GP1.2 | soy-yo: Mi cara en el espejo |
| HC.1.GP2.2 | soy-yo: ¿En qué nos parecemos tú y yo? |
| HC.1.GP1.3 | soy-yo: Mi muñeco articulado soy yo |
| HC.1.GP2.3 | mi-familia: Muchas familias, muchas maneras |
| HC.1.GP2.4 | soy-yo: Mi muñeco articulado soy yo |
| HC.2.GP1.3 | mi-cuerpo: Después de correr: ¿qué siento? |
| HC.2.GP2.3 | mi-cuerpo: Después de correr: ¿qué siento? |
| HC.3.GP2.1 | dia-de-muertos: Papel picado: doblo y corto |
| HC.3.GP1.3 | mi-casa: ¿Qué me ayuda? Escoba, cuchara, regadera |
| HC.3.GP2.3 | bienvenida: Corro hasta el columpio; mi-salon: Caminos para llegar a mi salón; mi-casa: Una casa hecha de figuras; and 26 more |
| HC.4.GP1.1 | emociones: Juego a estar contento, triste, asustado; cuentos: Caperucita con títeres |
| HC.4.GP2.1 | emociones: ¿Cómo estoy hoy? Mi cara en el tablero; emociones: ¿Qué me puso así? |
| HC.4.GP1.2 | emociones: ¿Qué me puso así? |
| HC.4.GP2.2 | gracias: A quién le cuento un secreto que pesa; gracias: ¿Con quién me siento bien? |
| HC.4.GP1.3 | gracias: ¿Con quién me siento bien? |
| HC.4.GP2.3 | gracias: A quién le cuento un secreto que pesa; salud: ¿Me ayudas, por favor? |
| HC.4.GP1.4 | emociones: Huelo la flor, soplo la vela |
| HC.4.GP2.4 | emociones: Huelo la flor, soplo la vela |
| HC.5.GP1.1 | emociones: ¿Quieres jugar conmigo? |
| HC.5.GP1.2 | mi-salon: Palabras que abrazan |
| HC.5.GP2.3 | derechos: Votamos: ¿pelota o escondidillas? |
| HC.5.GP2.4 | cuidar-la-tierra: Ayudamos a nuestra comunidad |
| HC.6.GP1.1 | salud: Me lavo las manos: arriba, abajo, entre los dedos |
| HC.6.GP2.1 | salud: Lo que nos hace bien cuando estamos malitos |
| HC.6.GP2.2 | salud: ¿Cómo viaja un catarro? |
| HC.6.GP1.2 | salud: Me lavo las manos: arriba, abajo, entre los dedos |
| HC.6.GP1.3 | salud: Jugamos a la visita con la doctora |
| HC.6.GP2.3 | salud: Estornudo en mi codo |
| HC.6.GP2.4 | frio-y-calor: Me muevo con sol, con lluvia, con viento |
| HC.6.GP2.5 | salud: Jugamos a la visita con la doctora |
| HC.7.GP1.1 | mercado: Huele, prueba, dime |
| HC.7.GP2.1 | mercado: ¿Para todos los días o de vez en cuando?; tamales: Esto no lo puedo comer |
| HC.7.GP2.2 | tamales: La comida de mi tierra |
| HC.7.GP2.3 | tamales: Ponemos la mesa entre todos; reyes: La rosca: primero, después, al final |
| HC.8.GP1.1 | en-la-calle: Acuerdos para jugar seguros; mi-salon: El simulacro: camino y no empujo |
| HC.8.GP2.1 | dia-de-muertos: La vela se mira de lejos; mar: Al agua, siempre con una persona adulta |
| HC.8.GP1.2 | dia-de-muertos: La vela se mira de lejos; en-la-calle: Alto, miro y doy la mano |
| HC.8.GP2.2 | en-la-calle: ¿Por dónde cruzamos? |
| HC.8.GP1.3 | en-la-calle: Acuerdos para jugar seguros; tamales: Esto no lo puedo comer |
| HC.8.GP2.3 | lluvia: Nos preparamos para la lluvia fuerte |
| HC.8.GP1.4 | en-la-calle: Acuerdos para jugar seguros |
| HC.8.GP2.4 | mi-salon: El simulacro: camino y no empujo |

Goals of these two grades that the maths weeks teach stand in YEAR-ADAPT.es.math.md; the 7 rulings of es-c1 for these grades stand in `curriculum-rulings/es.json`.

## Packages for Sunday

The table of ALL Mexican packages with prefixes, numbers and the order of the writers: `stage-p/es/PACKAGES-SUNDAY.md`. It goes before this chapter where they differ.

### Page writers: two halves

No type file, text, topic or number stands in two packages. The 67 page types are cut at the end of January; no type stands on both sides. One writer who is free early can take both.

| Package | What | Weeks | Page types | Sibling | NEEDS | Own numbers | Prefix | Texts and facts that belong to it |
|---|---|---|---|---|---|---|---|---|
| PT1 | 3 and 4 years, September to January | 18 own weeks, bienvenida to arte | 35 | 34 | 1 | K-861 (es-theme-1) | see table | the legend of the rabbit in the Moon, papel picado, the cempasúchil, the milpa and the way from maize to tortilla for the youngest, the tianguis, the rosca in order, the visit to the doctor, mirror and body, clothes for sun and rain, brush and sponge |
| PT2 | 3 and 4 years, February to July | 18 own weeks, tamales to hasta pronto | 32 | 31 | 1 | K-862 (es-theme-2) | see table | allergies, feelings and making peace, papalote and wind, sounds, patio lotería, Caperucita with puppets, the good wolf, the three bears, food of animals, the vote, work at home, town and country, rain gauge and sponge cloud, catarina, butterfly, peel to soil, crossing, treasure map, boat, water rules, the story of my life |

PT1, in the order of the weeks: K-149 · K-140 · K-981 · K-709 · K-913 · K-091 · K-170 · K-131 · K-748 · K-871 · K-147 · K-146 · K-107 · K-098 · K-984 · K-964 · K-888 · K-853 · K-933 · K-989 · K-991 · K-026 · K-769 · K-190 · K-130 · K-987 · K-932 · K-994 · K-711 · K-901 · K-727 · K-770 · K-082 · K-825 · es-theme-1.

PT2, in the order of the weeks: K-802 · K-874 · K-113 · K-900 · K-926 · K-688 · K-903 · K-998 · K-944 · K-943 · K-743 · K-691 · K-966 · K-773 · K-961 · K-979 · K-777 · K-689 · K-771 · K-827 · K-945 · K-108 · K-996 · K-151 · K-977 · K-804 · K-183 · K-700 · K-159 · K-092 · K-471 · es-theme-2.

**Built elsewhere, only used here** (nothing to do for PT1 and PT2; the unit writer waits for them): Lenguajes, package 1: K-922 · K-923 · K-736 · K-782 · K-921 · K-832 · K-083 · K-928 · K-929 · K-881 · K-197 · K-193 · K-086 · K-910 · K-941 · K-951 · K-676 · K-742 · K-907 · K-880 · K-906 · K-949 · K-905 · K-675 · K-920 · K-679. world, package 1: K-712 · K-970 · K-156 · K-528 · K-719 · K-705 · K-887 · K-003 · K-001 · K-096 · K-714 · K-978 · K-715 · K-965 · K-094 · K-747 · K-703 · K-101 · K-779 · K-969 · K-708 · K-807 · K-051 · K-784 · K-962 · K-292 · K-702 · K-972 · K-971 · K-751 · K-721 · K-852 · K-707 · K-142 · K-982 · K-690 · K-973 · K-890 · K-778 · K-976 · K-786 · K-716. maths, package 1: K-152 · K-886 · K-160 · K-781 · K-713 · K-138 · K-796 · K-164 · K-088 · K-154 · K-823 · K-772 · K-100.

Rules between the packages: names of children come from ES-COMMON.md and may repeat. Lenguajes tells Tito the tlacuache, Los tres cochinitos, La cobija de Dulce and the ring games: this plan plays them and never prints their text. The world plan owns volcano, hail, waterfall, eclipse, the artesanías and the sentences on 911. Reader 208 tells the rabbit of the Moon as well: the page and the book link to each other and keep the same turn (the rabbit gives its grass).

### Unit writers: two packages

| Package | Units | Own weeks | Lessons | Waits for page package |
|---|---|---|---|---|
| UT1 | esp-bienvenida to esp-arte | 18 | 102 | PT1; Lenguajes 1, world 1, maths 1 (easy copies) |
| UT2 | esp-tamales to esp-hasta-pronto | 18 | 113 | PT2; Lenguajes 1, world 1, maths 1 (easy copies) |

The five maths weeks go to the unit writer U1 of maths (YEAR-ADAPT.es.math.md). A unit writer can write everything but the `prefer` slugs before the pages exist: the frame of the week stands in the list already, the 61 lessons on published pages can be finished at once. `place-ready-units.js` does not know `copies`, `pages`, `titles` and `semana`: the lead places the units with a script of its own, as for the Danish theme year.

## Rulings

- **Every goal owed is taught**: 183 of 183 (table above; 6 maths PDA that the maths plan left are among them). The 70 rulings of es-c1 in `docs/daily-teaching-system/curriculum-rulings/es.json` stand and are not repeated; 7 of them concern goals of these two grades.
- **Two grades, one year.** 1.º (3 to 4 years, GP1) takes the easy copy, 2.º (4 to 5 years, GP2) the core copy of the same lesson. A mixed group sits at one table. A teacher who keeps the group for two years takes copies 7 and 2, 8 and 3 in the second.
- **Families**: no page presumes a mamá, a papá, a house with a yard, a car or a job. The child draws who belongs to it. No photograph has to be brought; “a quien quiera”.
- **Feasts**: Día de Muertos, posadas, Reyes and Candelaria are told as “quien la celebra, la cuenta”. A family that does not keep a feast gets the same week with lights, bread, songs and sharing; the lessons are written so that no child has to pray, dress up or make an ofrenda. A photo of a dead person is brought only by families who want to.
- **Living peoples and languages**: words of Náhuatl that are Spanish today (papalote, tlacuache, jitomate) are said with their origin. The words of K-906 are sourced in the plan of Lenguajes; a greeting in a language of Mexico comes from a person who speaks it. No page of this year is about one living people, none is HELD. No child is asked to represent its people.
- **The legend** of the rabbit is told as a legend and beside it stands what a book says (F2.SPC.2.GP2.3 asks for exactly this).
- **Food**: tasting is free, never a must. Grapes, cherry tomatoes and similar round food are quartered lengthwise, no whole nuts, no popcorn, no hard sweets for this age; allergies are asked first. The muñeco of the rosca is taken out before children eat; ours is of paper and big.
- **Small parts**: seeds, beads and bottle tops smaller than a film can (about 3 cm) are only used with an adult at the table and are counted before and after; every lesson names the big thing that does the same work.
- **Piñata**: of paper, without a clay pot, hit by one child at a time with the others behind a line; no toy smaller than 3 cm and no hard sweets in it.
- **Fire and heat**: candle, comal, steamer and oven belong to the adult; a battery light stands on the ofrenda of the school.
- **Water**: an adult within an arm’s length, tubs emptied afterwards. **Animals**: no hand under stones (scorpions). **Emergency**: 911, and the child tells a grown-up first.
- **Bodies and secrets**: K-707 and K-773 never call a familiar person safe or a stranger bad. What a child tells is believed and passed on the same day after the protocol of the school.
- **The work of the community** (posters, help, garden, visit, vote): the sheet only prepares it and says so; the lesson is the doing.
- **The calendar** of 2026–2027: 31 August to 9 July, no class from 21 December to 6 January and from 22 March to 2 April; pages carry no year and no date. 10 May is a Monday with class; the feast of 30 April is kept at school on Thursday 29 April because of the council day.

## Weeks of the Danish, Norwegian, Finnish, German and Italian year: kept, dropped, added

**Kept as a theme and written new:** welcome, me, body, family, home, clothes, toys, health, colours and art, feelings, music, spring, fairy tales, sowing, animals, rights, professions, rain, minibeasts, looking after the Earth, roads, sea, goodbye.

**Added for Mexico:** fiestas patrias, Día de Muertos, La milpa, El mercado y el tianguis, posadas, Reyes, Candelaria and the food of the place, papalotes in February, Día de la Niña y del Niño, “Mi tierra” with many languages and places we look after, one week of thanks in May instead of Mother’s Day.

| Dropped | Reason |
|---|---|
| Winter with snow, skiing, sledges (northern years) | Mexico has a dry and a rainy season; “Frío y calor” in January and “¡Ya llegó la lluvia!” in June take their place. |
| Forest and mushrooms of autumn | No season of the forest here; the maize field (“La milpa”) and the market stand in November. |
| Lucia, San Martino, Befana, Carnevale | Customs of other countries; posadas, Reyes, Candelaria and Día de Muertos have their own weeks. Carnaval is kept in some towns only: “quien la celebra, la cuenta”. |
| Halloween | Some families keep it, some do not; the week is Día de Muertos. No page with witches is used. |
| Easter week | Schools are closed from 22 March to 2 April; spring and stories stand around it. The faith of a family is its own. |
| Mother’s Day and Father’s Day as weeks | One week “Gracias a quien me cuida” in May: the child chooses who gets the thanks. Father’s Day (June) is named to the adult only. |
| Dances and dress of a living people | The published and planned pages with a dance that belongs to one people (K-791) are not used in this year; the ring games and ribbons serve H and L. |
| Volcano, hail, waterfall, eclipse; artesanías made at school | Told in 3.º de preescolar (world plan, K-860, K-819); not told twice. |
| Screens and robots | No page of these two grades needs a device. |
| Letters and numbers to write | Not for 3 and 4 years. The name is recognized, not copied. |

## NEEDS table

Two new page types, numbers kept for them in the row of Spanish in RESERVED.md (K-861, K-862; taken with `reserve.js` by the page writer). The teaching points exist already.

| id | Number | Grade | Point (unit) | Title | What the child does | easy / core / hard, answers | Goals |
|---|---|---|---|---|---|---|---|
| es-theme-1 | K-861 | P | K:sky-objects (esp-luna-y-noche) | El conejo en la luna | Hears the legend of the rabbit in the Moon as a legend, looks for the rabbit in the spots, and hears afterwards what a book says about the spots. | The legend in our own words, read by the adult: “Cuentan que hace mucho tiempo Quetzalcóatl caminó por la Tierra como un hombre cualquiera. Caminó todo el día y le dio hambre. Un conejo comía hierba. ‘Come de mi hierba’, le dijo el conejo. ‘Es lo único que tengo.’ Quetzalcóatl se puso contento. Levantó al conejo muy alto, muy alto, hasta la Luna. Cuando lo bajó, su figura se quedó pintada ahí. ‘Eres pequeño’, le dijo, ‘pero todos se van a acordar de ti.’” In print the speech stands in dashes of dialogue or in single curly marks, one way on the whole sheet. (Other tellings let the rabbit offer itself as food: not for this age.) Then, in a frame of its own colour: “Los libros dicen: en la Luna no hay conejos. Las manchas oscuras son llanuras de lava que se enfrió hace muchísimo tiempo.” Level 1 (3 años): two pictures, circle one: 1 who gave its grass? conejo / tortuga [conejo]; 2 what did the traveller feel? hambre / sueño, shown as a hand on the belly and a bowl / a yawn [hambre]; 3 where is the figure of the rabbit? Luna / Sol [Luna]; 4 what did the rabbit eat? hierba / pan [hierba]; 5 when do we look for it? noche / a picture of the bright noon with the Sun [noche]. Below on every copy: a big full Moon with pale spots in which the rabbit can be seen: find it with the finger. Level 2 (4 años): three pictures to cut out and glue in order: el viajero camina y tiene hambre – el conejo le da su hierba – la figura queda en la Luna [1, 2, 3]; the five copies mix the start order in five ways and change the picture at the edge that is only coloured (estrella, nube, búho, cerro, nopal). Level 3 (más grandes): two frames, CUENTO and LIBRO (an open mouth with a star / a book with a photo): put four small pictures under them: “un conejo vive en la Luna” [cuento], “el viajero lo levantó” [cuento], “las manchas son lava fría” [libro], “en la Luna no hay animales” [libro]; the copies exchange two of the four: “el conejo saluda desde la Luna” [cuento], “la Luna brilla porque la ilumina el Sol” [libro], “Quetzalcóatl caminó por la Tierra” [cuento], “hubo personas que caminaron en la Luna” [libro]; always two and two. Last task on level 3: “¿Qué ves tú en la Luna?” an empty Moon with grey spots to finish by drawing [own]. Pictures: Quetzalcóatl only as a man with a plain white cape seen from behind or from the side, no feathers of a costume, no mask; the rabbit whole and glad; the Moon as in a photograph turned as it is seen from Mexico. The answer page says: “Es una leyenda: una historia muy vieja que se cuenta para explicar algo. Las dos cosas valen: contamos el cuento y sabemos lo que dice el libro.” Never “eso no es cierto”. | F2.SPC.2.GP1.3 F2.SPC.2.GP2.3 |
| es-theme-2 | K-862 | P | K:visit-nearby (esp-mi-tierra) | Lugares que cuidamos | Gets to know four kinds of places that belong to everybody, and how we behave there. | Four kinds, drawn without the name of a real place: monumento (a statue of a person with a book in a square), zona arqueológica (a stepped pyramid of stone, seen from below behind a rope, people look at it, nobody climbs), área natural (a forest or a lagoon with a path and a wooden sign with a leaf), museo (a room with a clay pot behind glass). The adult says: “Este lugar es de todos: lo miramos, lo disfrutamos y lo dejamos como estaba.” Level 1 (3 años): one place, two pictures: how do we do it well? circle: 1 museo: mirar con las manos atrás / tocar la olla [mirar]; 2 zona arqueológica: mirar desde abajo / trepar por las piedras [mirar desde abajo]; 3 área natural: caminar por el sendero / cortar una flor [sendero]; 4 monumento: mirar la estatua / pintar rayas en ella [mirar]; 5 área natural: llevarme mi basura / dejar la botella en el pasto [llevarme mi basura]. Level 2 (4 años): join four places with one thing seen there: monumento – estatua, zona arqueológica – pirámide, área natural – venado entre los árboles, museo – olla detrás del vidrio; the copies change the thing: 1 as said; 2 estatua de una mujer con un libro, escalones de piedra, laguna con garza, máscara en una vitrina; 3 busto en la plaza, muro de piedra con un relieve de caracol, cueva con murciélagos drawn sleeping, cuadro en la pared; 4 fuente con una estatua, plataforma de piedra con pasto, tortuga en la playa, esqueleto de un mamut; 5 arco de piedra, columnas de piedra, mariposas en un árbol, juguetes antiguos. Level 3 (más grandes): four sentences read aloud, thumb up or down: 1 camino por el sendero [arriba], toco la olla del museo [abajo], me tomo una foto desde abajo [arriba], me llevo una piedra de recuerdo [abajo]; 2 hablo bajito en el museo [arriba], le doy pan al venado [abajo], tiro la basura en el bote [arriba], me subo a la estatua [abajo]; 3 pregunto a la guía [arriba], rayo el muro [abajo], voy de la mano [arriba], corto una rama [abajo]; 4 miro con los ojos [arriba], corro entre las vitrinas [abajo], dejo la concha en la playa [arriba], persigo a la tortuga [abajo]; 5 sigo la flecha [arriba], brinco la cuerda que cierra el paso [abajo], escucho a la guía [arriba], despierto a los murciélagos [abajo]; then draw a place near here that you want to look after [own]. The sheet prepares a visit or a talk with photos and says so: “Después de la hoja, ¡vamos a verlo!” The group plans it with the families: permission of the school and the families, enough adults, water, caps. A place that is a site of worship or a living community today is not used as a picture. No building is called ruina; words: zona arqueológica, sitio. The name of the real place near the school is written in by the adult on a line at the top. | F2.ENS.3.GP2.4 |

## Sibling list

Every page is written new in Mexican Spanish; the type gives only the form. “Lines” = the place in the source.

### Package PT1 (34 types)

| Type | Published in | Lesson (unit) | Line | Copies used | What stands on it, the five versions included |
|---|---|---|---|---|---|
| K-149 | no, sv, fi, nl, fr | Mi gancho tiene un dibujo (esp-bienvenida) | src-1.txt:13 | 6+1 | A row of coat hooks, each with a picture; below the cards of the children with the same pictures; the child joins card and hook. Pictures with one clear Mexican name: sol, luna, gato, flor, pez, casa, pelota, estrella, árbol, barco. Under each picture the word in capitals (SOL, GATO). L1: 3 hooks, 3 cards (sol, gato, pelota) in another order [same to same]; L2: 4 and 4 [same to same]; L3: 5 hooks, two pictures of one colour (sol, estrella) and one hook without a picture: draw there the picture you would choose [4 joined, one own]. Versions, first three pictures: 1 sol, gato, pelota · 2 flor, pez, casa · 3 luna, árbol, barco · 4 estrella, gato, flor · 5 pez, sol, casa; level 2 adds barco, luna, pelota, árbol, flor in this order. The adult says: “¿Dónde está el sol? ¡Aquí está el gancho del sol!” |
| K-140 | nl | El estante de los juguetes: ¿qué está fuera de lugar? (esp-bienvenida) | src-1.txt:14 | 6+1 | A toy shelf with boards; on each board things of one kind and one that does not belong; the child circles it and says where it goes. L1: two boards: 3 pelotas + 1 libro [libro]; 3 libros + 1 cuchara [cuchara]; L2: three boards: carritos + muñeca [muñeca]; peluches + olla [olla]; cubos + zapato [zapato]; L3: the same shelf twice, in the second picture two things have changed places (oso, pelota): circle both [oso, pelota]; words arriba, abajo, en medio. Versions of L1: 1 the line · 2 cubos + calcetín, crayones + manzana · 3 carritos + cepillo, tazas + pelota · 4 sombreros + cubo, libros + zapato · 5 cucharas + crayón, pelotas + sombrero; L2 takes the pairs of the next version and one own pair: platos + oso. Never an odd thing that could belong: no muñeca among peluches. The adult says: “Aquí viven las pelotas. ¿Qué hace aquí un libro?” |
| K-981 | sv, nl, de, fr | ¿Dónde como? ¿Dónde me lavo las manos? (esp-bienvenida) | src-1.txt:15 | 6+1 | Places of the school joined to what one does there. Places with one clear picture: salón (mesas y estante), baño (lavabo), patio (resbaladilla), mesa para comer, rincón de los libros. L1: two questions, two places each: ¿Dónde me lavo las manos? baño / rincón de los libros [baño]; ¿Dónde me deslizo? patio / baño [patio]; L2: three children with a sign (manos sucias, hambre, pelota) joined to baño, mesa para comer, patio; L3: a simple picture plan of four rooms: put your finger on the salón and draw the way to the patio past the baño [salón – baño – patio]. Versions change child and order: 1 Sofía · 2 Mateo · 3 Itzel · 4 Leonardo · 5 Yaretzi; L1 of 3 to 5 asks ¿Dónde como? [mesa], ¿Dónde veo un cuento? [rincón de los libros], ¿Dónde guardo mi mochila? [salón]. In the plan every room has its picture, no letters to read. |
| K-709 | no, sv, fi, nl, de, fr, en | Palabras que abrazan (esp-mi-salon) | src-1.txt:31 | 6+1 | The adult reads a short sentence, the child circles the heart (abraza) or the rain cloud (duele). L1: two sentences: “¿Juegas conmigo?” [corazón], “¡Vete de aquí!” [nube]; L2: four: “Gracias por ayudarme” [corazón], “No te presto nada” [nube], “¿Estás bien?” [corazón], “Tu dibujo está feo” [nube]; L3: what makes peace? two children pull at one doll: circle the two pictures that help: decir “primero tú, luego yo” [sí], darse la mano y buscar otra muñeca [sí], esconder la muñeca [no]; then draw “La paz es…” and the adult writes the sentence. Versions, first pair of L1: 1 the line · 2 “Te guardé un lugar” / “No cabes” · 3 “¿Te ayudo?” / “¡Quítate!” · 4 “Me gusta jugar contigo” / “Ya no soy tu amigo” · 5 “Perdón, no te vi” / “¡Te aguantas!”; L2 of every version uses four sentences of the other versions in another order, always two and two. No insult stronger than these. The sheet is about sentences, never about a child who said them. |
| K-913 | nl, de, da | Mi librito de la fiesta (esp-fiestas-patrias) | src-1.txt:42 | 6+1 | A little book with pictures and names; words of the feast in September with one clear picture: CAMPANA, BANDERA, TAMBOR, REHILETE, SARAPE, SOMBRERO. L1: three cards to cut out and glue on their shadow: campana, tambor, sombrero; L2: four fields with the word in capitals: the adult reads, the child glues the picture above it: campana, bandera, rehilete, tambor; L3: six fields, two of them empty: draw your own things of the feast and dictate the word. Folded once, no staples. Versions change the first three: 1 campana, tambor, sombrero · 2 rehilete, campana, sarape · 3 tambor, sarape, rehilete · 4 sombrero, rehilete, campana · 5 sarape, sombrero, tambor. The flag is drawn waving, with the shield only indicated in the white band. An adult cuts for the 3-year-olds. |
| K-091 | fr | El tren de los cumpleaños (esp-soy-yo) | src-1.txt:58 | 6+1 | A train of the year; each wagon is a month with its sign. L1: a birthday cake: how many candles for a child who turns 3, who turns 4? join the cake to the child who shows as many fingers [3 – 3, 4 – 4]; L2: a train of four wagons, each with candles drawn (1, 2, 3, 4 niños cumplen): colour the wagon with most children [the one with 4]; L3: the whole train with twelve wagons ENERO to DICIEMBRE, the adult reads: colour your wagon, draw yourself at the window, and count how many wagons are coloured in the class train [own]. Versions: L1 pairs 3–4, 2–3, 4–5, 3–5, 2–4; L2 wagons in another order with 1–4, 2–5, 1–3–4–2, 5–2–3–1, 3–1–4–2 children. A child whose family does not keep birthdays fills its wagon with something it likes: say so on the adult page. No age is asked of a child who does not want to tell. |
| K-170 | fi, da | Este dedo pide pan (esp-mi-cuerpo) | src-1.txt:72 | 6+1 | The own finger rhyme of the week, exactly: “Este dedo pide pan, / este dice: ¿dónde están?, / este sopla, este ríe, / y el chiquito… ¡se despide!” A hand with five fingers, each finger with a small face or sign: 1 pulgar – pan, 2 índice – mano sobre los ojos, 3 medio – soplido, 4 anular – risa, 5 meñique – adiós. L1: which finger says goodbye? circle one of two: meñique / pulgar [meñique]; colour the finger that asks for bread [pulgar]; L2: join three signs to their fingers: pan – pulgar, soplido – medio, adiós – meñique; L3: the hand without signs: draw them in the order of the rhyme, then change one: what else could this finger ask for? own word. Versions ask L1 for: 1 adiós [meñique] · 2 pan [pulgar] · 3 risa [anular] · 4 soplido [medio] · 5 ¿dónde están? [índice]; L2 other three signs each time; the left hand in 2 and 4. The rhyme is printed on the page for the adult. |
| K-131 | nl | Chico, mediano, grande: ¿de quién es? (esp-mi-familia) | src-1.txt:89 | 6+1 | Things grow with their owner. Owners of clearly different size: bebé, niña, señor. L1: two owners (bebé, señor) and two pairs of shoes: join [small to bebé, big to señor]; L2: three owners and three pairs of shoes: join by size; L3: three owners with sombrero, playera and zapatos: one thing in each row has the wrong size: circle it [the tiny hat on the señor, the giant playera on the bebé, the tiny shoes on the niña]. Versions change the thing of L1 and L2: 1 zapatos · 2 sombreros · 3 playeras · 4 calcetines · 5 sillas; owners change: señora, niño, bebé in 2 and 4. Three sizes differ by at least a third. Never “mamá” and “papá” as names of the owners. |
| K-748 | no, sv, fi, nl, de, fr | ¿Qué me ayuda? Escoba, cuchara, regadera (esp-mi-casa); Un frasco sirve para… ¡muchas cosas! (esp-mis-juguetes) | src-1.txt:104; src-2.txt:28 | 6+1; 7+2 | What helps in this moment? One problem, two or three things. L1: two problems, two things each: arena en el piso: escoba / almohada [escoba]; planta seca: regadera / zapato [regadera]; L2: three problems joined to three things: sopa – cuchara, dientes – cepillo, papel para cortar – tijeras de punta redonda; L3: a problem with two good answers of three: el agua se derramó: trapeador [sí], trapo [sí], libro [no]; then draw what you use to help at home. Versions of L1: 1 the line · 2 pelo despeinado: cepillo de pelo / olla; manos mojadas: toalla / cuchara · 3 sopa: cuchara / escoba; frío: suéter / plato · 4 noche oscura: lámpara / tenedor; lluvia: paraguas / vaso · 5 hoja rota: cinta / jabón; sed: vaso / martillo. The hand that uses the thing belongs to girls and boys alike. The second lesson of this type (juguetes, versions with a jar) is the same type with other copies: see the week “Mis juguetes”. // Second lesson on K-748: the copies 7 and 2 of this type ask for other uses of one thing. L1: a plastic jar: which uses work? guardar crayones [sí] / cortar papel [no]; a box: cama de muñeca [sí] / vaso para agua [no]; circle what works; L2: one thing, three pictures, two work: tubo de cartón: túnel para carritos [sí], telescopio de juego [sí], cuchara de sopa [no]; bandeja: barco de juego [sí], tambor [sí], zapato [no]; L3: draw a new use for the jar and one for the tube, then ask a friend: what would you do with it? draw that, too (own). Only plastic, cardboard and cloth; no glass, no bag over the head, no string. The bank of K-748 therefore holds problems and things (copies 1, 3, 4, 5) and one copy of each level about new uses. |
| K-871 | sv, fi, de, fr, en | Hoy me toca: la tarea del día (esp-mi-casa) | src-1.txt:105 | 6+1 | A chart of small jobs with pictures: regar la planta, repartir servilletas, guardar los cubos, dar de comer al pez with an adult. L1: join two jobs to what they need: regar – regadera, repartir – servilletas; L2: three jobs, three children (Tadeo, Ximena, Santiago) by the colour of their dot: who waters today? [the child with the green dot]; why does it matter? circle what happens if nobody waters: planta triste / planta verde [planta triste]; L3: a strip of three days: draw what is my job today, tomorrow and the day after; the adult writes the name. Versions change the jobs of L1: 1 the line · 2 guardar cubos – caja, limpiar la mesa – trapo · 3 colgar mochilas – gancho, regar – regadera · 4 repartir vasos – charola, guardar libros – estante · 5 barrer hojas – escoba, repartir servilletas – servilletas; girls and boys change jobs in each. Nobody loses a job as a punishment. |
| K-147 | no, sv, fi, nl, fr | La corona de cempasúchil: ¿qué falta? (esp-dia-de-muertos) | src-1.txt:118 | 6+1 | A wreath seen from above; some places are empty; the child draws or glues what is missing. L1: 8 places, AB flor naranja – hoja verde, 2 empty [one flor, one hoja]; L2: 9 places, AAB flor – flor – hoja, 2 empty [one flor, one hoja]; L3: 12 places, ABC flor naranja – flor morada – hoja, 3 empty [one of each]. The pattern closes round without a break: the number of places is a multiple of the unit. Versions change the gaps and the second flower: 1 cempasúchil / hoja · 2 cempasúchil / flor blanca · 3 flor morada / hoja · 4 cempasúchil / flor morada · 5 flor blanca / hoja; the unit stays. Orange and purple must differ in shape too (cempasúchil round and full, flor morada with five petals) for a black and white printer. No name of a dead person, no photograph on the page. |
| K-146 | no, sv, fi | La vela se mira de lejos (esp-dia-de-muertos) | src-1.txt:120 | 6+1 | Fire is looked at from a distance; the child stays behind the line. L1: two pictures: which child looks at the vela well? a child sitting behind a chalk line beside an adult [sí] / a child reaching for the flame; circle the first; L2: three rows, one picture each: mirar desde la línea / tocar la vela [mirar]; llamar a una persona adulta / soplar cerca [llamar]; pelo recogido y lejos / papel junto a la vela [lejos]; L3: three pictures in order if something burns: me alejo – aviso a una persona adulta – la persona adulta lo apaga [1, 2, 3]; then draw the line between the child and the fire. Versions change the fire: 1 vela de la ofrenda · 2 estufa con olla · 3 anafre con comal · 4 fogata con adultos · 5 velas del pastel lit by an adult; answers stay the same. No child is shown burnt, no match in a child’s hand. The adult says: “¿Dónde me quedo? ¡Detrás de la línea!” |
| K-107 | nl | Papel picado: doblo y corto (esp-dia-de-muertos) | src-1.txt:121 | 6+1 | Folding and cutting; what does the paper look like when it is opened? L1: a wide strip to cut along three thick straight snips (cut lines 4 cm long) and a square that is folded once by the adult; which one is the opened paper? two pictures: one hole in the middle / no hole [one hole]; L2: a square folded once, a half circle drawn at the fold: cut; opened: circle [círculo] / cuadrado; L3: folded twice, a corner cut off at the centre: opened: one hole in the middle [rombo] / four holes at the edge; then colour the paper and hang it. Versions change the shape at the fold: 1 medio círculo → círculo · 2 triángulo → rombo · 3 medio corazón → corazón · 4 rectángulo → cuadrado o rectángulo largo · 5 media flor → flor; the answer page shows the opened paper. Papel de china is thin: for the 3-year-olds a sheet of normal paper. Round tipped scissors, seated, an adult beside each table. |
| K-098 | sv, fi | La luna de esta noche (esp-luna-y-noche) | src-1.txt:134 | 6+1 | Watching the Moon. L1: circle the round one: luna llena / luna delgada [llena]; L2: three shapes, colour the light part yellow: delgada, media, llena; which one did you see? own observation, a cloud sign for “no se ve”; L3: strip of four evenings: draw what you saw each time, with the cloud sign if needed; then a big question mark: draw what you want to know about the Moon, the adult writes the question. Versions change the pair and the order: 1 llena / delgada · 2 llena / media · 3 media / delgada: circle the thin one [delgada] · 4 llena / delgada mirrored · 5 llena half behind a cloud / delgada [llena]. The bright side of the thin Moon is drawn as seen in Mexico: lying rather flat, like a smile or a boat is right too; do not mark one as wrong. The Moon is also seen by day: no page says “solo de noche”. In this week’s legend the spots are told as a rabbit: the full Moon of this type shows its darker spots. |
| K-984 | no, sv, fi, nl, de, fr | La mesa de la cosecha: ¿cuántos hay? (esp-milpa) | src-1.txt:147 | 6+1 | A table with the harvest in rows; the child counts one kind and colours as many circles. Things large, each with a sure name: elote, calabaza, jitomate, aguacate, chile. L1: two rows, 1 to 3 things, 4 circles each: elotes 2, calabazas 3 [2, 3]; L2: three rows, 2 to 5 things, 6 circles each: elotes 4, jitomates 5, aguacates 2 [4, 5, 2]; L3: two kinds mixed on the table: jitomates 3 and aguacates 4: count each kind, colour [3, 4]; which are more? [aguacates]. Versions: L1 2–3, 1–3, 3–2, 2–1, 3–1; L2 4–5–2, 3–4–5, 5–2–3, 2–5–4, 4–3–5; L3 3–4, 5–3, 4–2, 2–5, 4–5; the two kinds change. No single beans or grains to count. The adult says: “Uno, dos, tres: ¡hay tres calabazas!” |
| K-964 | no, sv, fi, nl, de, fr | ¿Dónde crece? Bajo la tierra, en la planta, en el árbol (esp-milpa) | src-1.txt:148 | 6+1 | Where does it grow? Three places: bajo la tierra, en una planta baja o en mata, en un árbol. L1: two things: zanahoria: bajo la tierra / en el árbol [tierra]; naranja: en el árbol / bajo la tierra [árbol]; L2: four to three places: zanahoria – tierra, aguacate – árbol, jitomate – planta, papa – tierra; L3: six: + mango – árbol, elote – planta; and what part do we eat of the maíz? circle mazorca on the drawn plant [mazorca]; colour the plant that gives your favourite. Versions L1: 1 the line · 2 papa / mango · 3 camote / limón · 4 rábano / aguacate · 5 betabel / naranja [first: tierra, second: árbol]. Nopal, chile and calabaza grow on a planta: calabaza lies on the ground but not under it: keep it out of L1. For the adult: talk about not leaving food on the plate by taking a little first, never by forcing. |
| K-888 | no, sv, fi, nl, de, en | Jugamos al puesto: ¿qué me da? (esp-mercado) | src-1.txt:162 | 6+1 | A stall; one token pays one thing. L1: a customer with 1 token: what can she take? one fruit with a card of one dot / three fruits with three dots [one]; a customer with 2 tokens: join to the bag with two fruits [2]; L2: three customers with 1, 2 and 3 tokens joined to bags with 1, 2 and 3 fruits; L3: price dots on the crates: mango 2, limón 1, papaya 3; Emiliano has 3 tokens: circle all he could take: mango y limón [sí], papaya [sí], mango y papaya [no]. Versions change the stall: 1 fruta · 2 pan · 3 flores · 4 verdura · 5 juguetes de cartón; numbers of L2 in another order. Tokens are large circles with one dot, no real money. Sellers are women and men. The adult says: “Una ficha, una fruta.” |
| K-853 | de, fr, en | Huele, prueba, dime (esp-mercado) | src-1.txt:163 | 6+1 | A tasting page with real fruit. L1: nose and mouth: draw a line from the fruit I smelled to the nose, from the fruit I tasted to the mouth; then colour the face: me gusta / no me gusta (own answer); L2: three fruits in a table: ácida o dulce? limón [ácido], plátano [dulce], mango maduro [dulce]: circle the sign (cara que frunce / cara que sonríe) after tasting; L3: four words to things: crujiente – jícama, jugoso – naranja, suave – plátano, ácido – limón: join after tasting. Versions change the fruit: 1 naranja, plátano · 2 papaya, mandarina · 3 guayaba, melón · 4 jícama, mango · 5 pera, sandía without seeds; in L2 the sour one is always limón. No right or wrong for taste: the answer page says so for every me gusta. Adult page: ask for allergies first, hands and fruit washed, sticks of jícama thin, round fruit cut lengthwise in quarters, children seated while they eat; each child its own plate and spoon. |
| K-933 | no, fi, nl, de, da | Ponle el suéter al oso (esp-me-visto) | src-2.txt:11 | 6+1 | The adult reads, the child does it on the page. L1: a bear without clothes and two things to colour as told: “Colorea el suéter de rojo.” “Colorea el gorro de azul.” [suéter rojo, gorro azul]; L2: three instructions: “Colorea de amarillo las botas. Dibuja un botón en el suéter. Encierra la mochila.” [botas amarillas, 1 botón, mochila encerrada]; L3: with place words: “Dibuja una pelota junto al oso. Colorea de verde lo que está debajo de la silla. Dibuja una nube arriba de la casa.” [pelota junto, calcetín verde, nube arriba]. Versions change colours and clothes: 1 suéter, gorro · 2 pantalón, playera · 3 botas, bufanda · 4 falda, sombrero · 5 chamarra, calcetines. The picture stands beside each instruction for the adult to point at; repeat as often as needed. Three crayons are enough. |
| K-989 | no, sv, fi, nl, de, fr | Calcetines de dos en dos (esp-me-visto) | src-2.txt:12 | 6+1 | Pairs to join; colour and pattern decide. L1: 3 pairs, three plain colours (rojo, azul, amarillo); L2: 4 pairs, colours repeat and the pattern decides (rayas, puntos, estrellas, liso); L3: 5 pairs in two colours and five patterns; count the pairs at the end [5 pares]. Left and right side are placed in different order; each has only one partner [same to same]. Versions: 1 calcetines · 2 huaraches with straps of different pattern · 3 guantes · 4 calcetines, other patterns · 5 botas de lluvia. Words: un par, dos pares, iguales, diferentes. Every colour also differs by a pattern sign for a black and white printer from L2 on; in L1 the plain ones carry one, two or no stripes at the top. |
| K-991 | no, sv, fi, nl, de, fr | Primero los calcetines, después los zapatos (esp-me-visto) | src-2.txt:13 | 6+1 | What goes on first? L1: rows of two pictures, circle what goes on first: calcetines / zapatos [calcetines]; playera / suéter [playera]; two rows a sheet; L2: cut and glue three in order, only chains with one possible order: playera – suéter – impermeable; calzones – pantalón – cinturón; calzones – mallas – botas; L3: four pictures in order and one that does not belong: calzones, pantalón, calcetines y zapatos; the thing that does not belong: almohada [almohada]; order of L3 is checked only for calzones before pantalón and calcetines before zapatos: say so on the key. Versions of L1: 1 the line · 2 calzones / pantalón, playera / chamarra · 3 calcetines / botas, playera / delantal · 4 mallas / falda, playera / suéter · 5 pantalón / cinturón, calcetines / zapatos. Clothes for girls and boys alike. |
| K-026 | nl, fr | ¿Cómo crees que funciona? (esp-mis-juguetes) | src-2.txt:27 | 6+1 | A toy and the part that makes it work: idea first, then try. L1: which part makes it move? carrito: ruedas / puerta [ruedas]; trompo: punta / color [punta]; L2: join three toys and what I do: trompo – girar, carrito – empujar, tambor – golpear; L3: build a rehilete from four pictures in order: cuadrado de papel, cortes hacia el centro, puntas dobladas, palito con broche put in by the adult [1–4]; then draw your idea: “¿Por qué gira?” any idea counts, the air is what turns it. Versions L1: 1 the line · 2 rehilete: aspas / palito [aspas]; columpio: cadena / árbol [cadena] · 3 balero: hilo / dibujo [hilo]; bici: ruedas / timbre [ruedas] · 4 barco de vela: vela / ancla [vela]; papalote: viento / moño [viento] · 5 tijeras: filo / color [filo]; llave de agua: manija / azulejo [manija]. Toys without batteries. The adult says: “Primero piensa, luego prueba.” |
| K-769 | nl, de, en | Primero jugamos a esto, luego a lo otro (esp-mis-juguetes) | src-2.txt:29 | 6+1 | A plan in pictures and a look back. L1: two cards: what first, what after? the child glues bloques and casita in the fields 1 and 2 (own choice), afterwards colours the star under what it really did; L2: three fields: antes, durante, después with cards of the day: lavar manos, jugar, guardar: which one closes the game? [guardar]; own order for two games; L3: which lasts longer? armar una torre de tres cubos / construir una ciudad [ciudad]; plan of three games with a friend: each draws one, both choose the third; at the end a face for how it went. Versions change the games: 1 bloques, casita, rampa · 2 arena, columpio, pelota · 3 pintar, plastilina, cuento · 4 tren, muñecas, tambor · 5 agua, cubetas, barcos. A plan may change: say so on the adult page. |
| K-190 | nl, da | Una carta con mis dibujos (esp-reyes) | src-2.txt:54 | 6+1 | A message with signs. L1: a card with a heart and a sun printed: colour the one you want to send and make your own sign below (own); then: who gets it? circle one of three: un amigo, mi abuela, el cartero (own); L2: three signs to choose from (corazón, sol, mano que saluda) and a line for own marks; “¿Qué dice tu mensaje?” the adult writes it on the back; L3: an envelope and a card: draw the message with three signs, put the first letter of your name at the end, colour the stamp; which part tells who it is for? circle the front of the envelope [frente del sobre]. Versions change the signs and the reason: 1 saludar · 2 dar las gracias · 3 pedir algo · 4 invitar a jugar · 5 decir “te extraño”. The receiver is always free; a letter to the Reyes is one possibility among others and is said by the adult, not printed. |
| K-130 | nl | Un pedazo para ti, un pedazo para mí (esp-reyes) | src-2.txt:55 | 6+1 | Sharing one by one. L1: two children (Regina, Tadeo) and pieces of rosca to share: join one after the other to the plates: 4 pieces [2 and 2]; L2: three pairs of plates: 2 and 2 [iguales], 3 and 1 [not equal: circle the plate that has more], 3 and 3 [iguales]; L3: 6 mandarinas for 3 children: draw them on the plates [2 each]; then 4 and 2: which one do you move so that both have the same? [1 from the plate with 4]. Versions: things 1 pedazos de rosca · 2 mandarinas · 3 cubos · 4 crayones · 5 tortillas; L1 with 4, 2, 4, 6, 4 things for two; L2 pairs 2–2, 3–1, 3–3 · 1–1, 4–2, 2–2 · 3–3, 1–3, 4–4 · 2–2, 5–3, 1–1 · 4–4, 2–1, 3–3; L3 6 for 3, 4 for 2, 6 for 3, 8 for 4, 6 for 3. Pieces are drawn the same size. |
| K-987 | no, sv, fi, nl, de, fr | La rosca: primero, después, al final (esp-reyes) | src-2.txt:56 | 6+1 | Making a rosca in pictures: 1 me lavo las manos, 2 amaso, 3 junto las puntas de la masa, 4 la persona adulta la mete al horno, 5 comemos. L1: two pictures: what comes first? amaso / rosca lista [amaso]; me lavo las manos / amaso [me lavo las manos]; L2: cut and glue three: amaso – junto las puntas – comemos [1, 2, 3]; L3: four in order (1, 2, 4, 5) and one that does not belong: me pongo los zapatos [out]. Versions change the bread: 1 rosca · 2 galletas · 3 bolillos · 4 empanadas de calabaza · 5 pan de elote; the steps stay, step 3 becomes corto figuras, hago bolitas, doblo, lleno el molde. The oven is opened by an adult with gloves, the children stand behind a line. No small figure is hidden in the dough and none is drawn inside. Printed heads: PRIMERO, DESPUÉS, AL FINAL. |
| K-932 | no, sv, fi, nl, de, da | ¿Me ayudas, por favor? (esp-salud) | src-2.txt:68 | 6+1 | One sentence that asks for help, in real moments. L1: which child asks for help? two pictures: a girl holds out her closed bottle to the educadora [sí] / a girl throws the bottle; circle; L2: three problems joined to three helps: bote cerrado – manos que abren, libro muy arriba – persona adulta que lo baja, agujeta suelta – manos que amarran; L3: loud or soft? I am lost in the mercado: gritar “¡Ayuda!” and go to a person of a puesto [sí] / stay quiet and hide [no]; order: me paro – digo ¡ayuda! – digo mi nombre [1–3]. Versions L1: 1 botella cerrada · 2 agujeta suelta · 3 me caí · 4 tengo que ir al baño · 5 tengo miedo; the answer is always the child who shows it to somebody. A child who does not speak yet asks with a sign or a picture card: one of the five shows that. The adult says: “Pedir ayuda es de valientes.” |
| K-994 | no, sv, fi, nl, de, fr | Jugamos a la visita con la doctora (esp-salud) | src-2.txt:70 | 6+1 | Things of the doctor and what they are for; the same type also shows the kit of other helpers. L1: circle what the doctora uses: estetoscopio [sí], cuchara de madera de cocina [no]; termómetro [sí], pelota [no]; L2: join three: estetoscopio – oír el corazón, termómetro – saber si hay fiebre, báscula – saber cuánto peso; L3: three questions for the doctora in pictures: ¿Me va a doler? ¿Por qué me lavo las manos? ¿Qué hago si tengo tos? the child chooses one and draws another of its own; then: where do I go when I feel bad? circle all: educadora, persona que me cuida, doctora; not el perro [three]. Versions of L1: 1 the line · 2 venda / sombrero de fiesta, báscula / tijeras de jardín · 3 cubrebocas / corbata, estetoscopio / globo · 4 jeringa in the hand of the nurse / regadera; algodón / esponja de trastes · 5 bata / disfraz de dragón; libreta de vacunas / cuento. Doctors and nurses are women and men. No medicine in the hand of a child. Do not print “no duele”. |
| K-711 | de, fr, en | Estornudo en mi codo (esp-salud) | src-2.txt:71 | 6+1 | L1: who sneezes well? into the elbow [sí] / into the air; circle; L2: three rows, one of two: estornudar en el codo / en la mano [codo]; pañuelo al bote / pañuelo al piso [bote]; lavarme las manos / limpiármelas en la ropa [lavarme]; L3: when do I wash my hands? circle: antes de comer [sí], después del baño [sí], después de jugar con tierra [sí], mientras duermo [no]; order of washing: mojo, jabón, tallo, enjuago, seco [1–5]. Versions change child, room and order of the rows; L1 of 2: pañuelo / manga del amigo [pañuelo]; of 3: codo / cara de un amigo [codo]; of 4: pañuelo al bote / en la mesa [bote]; of 5: codo / plato de comida [codo]. Germs are drawn as small friendly dots or not at all, no monsters. Nobody is laughed at for a cold. |
| K-901 | no, sv, fi, de, en | ¿Cómo viaja un catarro? (esp-salud) | src-2.txt:72 | 6+1 | How a cold travels and what stops it. L1: Mateo has a cold: which way does it travel? estornudo hacia un amigo [viaja] / estornudo en el codo [se queda]; colour the dots only where it travels; L2: circle what stops it: codo, agua y jabón, ventana abierta; not compartir el vaso [three]; L3: a chain: mano sucia – manija – mano de otra niña: where can we break it? circle agua y jabón [lavarse las manos]; and vaccines: “La vacuna le enseña a mi cuerpo a defenderse”: circle the person who gives it: enfermera / vendedor [enfermera]. Versions change children and thing: 1 estornudo · 2 vaso compartido · 3 juguete chupado · 4 manija · 5 pañuelo en la mesa; the stop is always one of the same three. Said by the adult: a cold is nobody’s fault. Colour dots stand for “lo que no se ve”. No glitter near the eyes: chalk is better. |
| K-727 | sv, fi, nl | Vacío, a la mitad, lleno (esp-frio-y-calor) | src-2.txt:85 | 6+1 | How full? The drink is brown or blue and well seen through clear plastic. L1: two equal glasses: circle the full one [lleno]; L2: three equal bottles joined to three signs: vacío, a la mitad, lleno; L3: four equal glasses from empty to full: order with 1 to 4 (vacío, poquito, mitad, lleno), then: from which one can two dolls drink? [lleno]. Vessels in a row have the same shape, so that the height tells it. Versions: 1 vasos · 2 jarras · 3 botellas · 4 cubetas · 5 tazas cut open like a drawing; the order in the row changes; L1 of 2 and 4 asks for the empty one [vacío]. The adult says: “¿Le cabe más? ¿Se va a derramar?” |
| K-770 | no, sv, fi, nl, de, fr, en | Un círculo que se convierte en… (esp-arte) | src-2.txt:101 | 6+1 | A sheet with one or more printed circles (line 2 mm, dark grey), nothing else; the child turns the sheet and draws. L1: one circle of 17 cm in the middle; L2: two circles of 12 cm; L3: four circles of different size: “Haz un solo dibujo con todos.” Versions change number and place: 1 circle in the middle · 2 circle low on the page · 3 half circle at the lower edge · 4 circle and a short line · 5 large circle cut by the edge; L2 and L3 move the circles in the same way. No right answer: the answer page says “Todas las ideas valen” and shows four small examples (sol, cara, llanta, flor). No example on the child’s page. |
| K-082 | sv, nl | Brocha, esponja, mano: ¿qué huella deja? (esp-arte) | src-2.txt:102 | 6+1 | Tool and trace. L1: join two: brocha – franja, mano – huella de mano; L2: join four: brocha – franja, esponja – mancha con hoyitos, mano – huella, rodillo – franja ancha; L3: a wide empty strip with the four tools small at the edge: make your part of the picture, then circle the tool that made it (own); which trace is missing in the row franja, mancha, franja, mancha, …? [franja]. Versions change the subject of the strip and the pair of L1: 1 un prado: brocha, mano · 2 el mar: esponja, brocha · 3 un arcoíris: rodillo, mano · 4 el bosque: esponja, mano · 5 la calle: hoja de árbol, brocha (hoja – huella con venitas). Traces are clearly different in form, not only in colour. Tools long enough not to be put into the mouth; sponge pieces as big as a fist. |
| K-825 | nl, de, en | Amarillo y azul: mezclamos con cuidado (esp-arte) | src-2.txt:103 | 6+1 | Mixing with safety rules. L1: who mixes well? a child who squeezes a closed bag with two colours, sleeves up [sí] / a child who puts the paint into the mouth [no]; what colour comes out of amarillo + azul? verde / rojo [verde]; L2: three sums of blots: amarillo + azul [verde], amarillo + rojo [anaranjado], blanco + rojo [rosa]: join; and three rules, circle the picture that keeps them: miro y huelo de lejos / pruebo [miro]; mandil / ropa de fiesta [mandil]; me lavo al terminar / me tallo los ojos [me lavo]; L3: guess, mix, look: agua + aceite: se quedan separados / se hacen uno [separados]; agua + jabón: espuma [sí]; agua + sal: ya no se ve [sí]: draw what you saw. Versions of L1 colours: 1 amarillo + azul · 2 amarillo + rojo [anaranjado] · 3 blanco + rojo [rosa] · 4 blanco + azul [azul claro] · 5 rojo + azul [morado: take a bluish red]. Washable paint; the bag is taped at the top by the adult. No kitchen chemicals beyond water, salt, oil, soap. The pots carry a small sign for a black and white printer: sol, mar, fresa, nube. |

### Package PT2 (31 types)

| Type | Published in | Lesson (unit) | Line | Copies used | What stands on it, the five versions included |
|---|---|---|---|---|---|
| K-802 | no, sv, fi, de, en | Esto no lo puedo comer (esp-tamales) | src-3.txt:15 | 6+1 | Food allergies, said without fear. L1: “Leonardo es alérgico a la leche”: what must he not take? vaso de leche / manzana [leche]; circle; L2: “Camila es alérgica a los cacahuates”: three things: circle what she may eat: pan de maíz, pera; not the bolsa de cacahuates [two]; L3: three rules in pictures, thumb up or down: pregunto antes de compartir mi comida [arriba], obligo a mi amigo a probar [abajo], aviso a una persona adulta si a mi amigo le pica la boca [arriba]. Versions: 1 leche / manzana · 2 huevo / plátano · 3 fresa / tortilla · 4 pescado / arroz · 5 nuez / zanahoria; L2 with the same child and another safe pair. A dish that may hide the thing (pastel, galleta) is never drawn as safe. The child with the allergy is part of the group and laughs with the others. Adult page: the list of allergies hangs where every adult sees it; in an emergency 911. |
| K-874 | nl, en | Juego a estar contento, triste, asustado (esp-emociones); ¿Qué siente esta canción? (esp-musica) | src-3.txt:29; src-3.txt:63 | 6+1; 7+2 | Face, voice, body tell the same feeling. L1: two bodies: which child is afraid? hiding behind an adult, shoulders up [asustado] / jumping with arms open [contento]; circle; L2: join three faces with three bodies: alegría – brazos arriba, tristeza – hombros caídos y cabeza baja, enojo – puños y pie que pisa; L3: with voice, with hands, with a drawing: three children say “te quiero”: one speaks, one signs, one gives a drawing: colour all three [all]; then how do you say it? draw. Versions of L1: 1 asustado / contento · 2 enojado / contento · 3 triste / contento · 4 sorprendido / triste · 5 contento / enojado, the first is asked. The second lesson of this type (música) uses copies 7 and 2, whose L2 shows people in a picture. No sign of LSM is drawn as an instruction unless checked in an official source: hands are only shown moving. // Second lesson on K-874: copies 7 and 2 show people in pictures of music and dance. L1: two pictures: which one goes with a lullaby? a person rocks a baby with half closed eyes [canción de cuna] / people jump and clap; circle; L2: three painted persons joined to faces: baila con los brazos arriba – alegría, sentada sola con la cabeza baja – tristeza, abraza a un bebé – tranquilidad; L3: what tells you so? circle the part of the picture that shows it: cara, manos, postura (more than one is right), then draw how your favourite song feels. Own drawn pictures only, no known painting. Other feelings with a reason count: say so on the key. The bank of K-874 holds the feelings pages in copies 1, 3, 4, 5. |
| K-113 | nl, fr | ¿Qué me puso así? (esp-emociones) | src-3.txt:30 | 6+1 | What happened and what I feel. L1: one event, two faces: se cae mi helado: triste / contento [triste]; mi amigo me invita a jugar: contento / enojado [contento]; L2: three events joined to three faces: un trueno muy fuerte – asustado, me quitan el carrito – enojado, encuentro mi oso perdido – contento; L3: where do I feel it in my body? join: miedo – corazón que late rápido, enojo – cara caliente, alegría – ganas de brincar; the adult says that other places are right, too, and then the child draws what made it feel something this week. Versions change the events: 1 the line · 2 se rompe mi dibujo [triste], me hacen cosquillas con permiso [contento] · 3 mi torre la tiran a propósito [enojado], sale el sol y vamos al patio [contento] · 4 un perro ladra de pronto [asustado], me cantan [contento] · 5 no viene mi amigo [triste], me dan un turno en el columpio [contento]. If a child gives another feeling and a reason, it is right: write so on the key. |
| K-900 | no, sv, nl, de, en | Dos niños, una pelota: hacemos las paces (esp-emociones) | src-3.txt:33 | 6+1 | Making peace in few steps, for this age three. L1: two children want one ball: which picture solves it? turns [sí] / one runs away with it; circle; L2: three pictures in order: nos paramos – decimos qué queremos – escogemos una idea [1, 2, 3]; L3: four: nos paramos – yo digo, tú dices – pensamos dos ideas – probamos una [1–4]; then circle the ideas that are good for both: tirar la pelota entre los dos [sí], un turno cada quien [sí], esconderla [no]. Versions change the thing: 1 pelota · 2 columpio · 3 pala · 4 lugar junto a la educadora · 5 disfraz de león; ideas good for both are always taking turns or doing it together. Nobody is named as the bad one; both children are drawn calm at the end. The six steps of the type are said by the adult, the sheet shows three or four. |
| K-926 | no, fi, nl, de, da | ¿Qué querrá decir? Una palabra misteriosa (esp-viento) | src-3.txt:44 | 6+1 | A word nobody knows is guessed from the rest. The adult reads two lines, the word is said again, two or three pictures. L1: “El viento sopla y sopla, / mi papalote se remonta.” ¿Qué hace el papalote? sube / se cae [sube]; L2: “Con la lluvia tan fuerte / el patio se inundó.” patio lleno de agua / patio seco [agua]; “La gallina empolla / sus huevos calientitos.” se sienta sobre ellos / los rompe [se sienta]; L3: three pictures: “El gato se escabulle / por un hoyito así.” sale sin que lo vean / canta / se baña [sale]; which word of the rhyme helped you? the adult reads again, the child points at the picture of the hint (hoyito) [hoyito]. Versions of L1: 1 se remonta · 2 “La vaquita rumia / su pasto muy despacio.” mastica / corre [mastica] · 3 “El perrito tirita, / tápalo con la cobija.” tiembla de frío / ríe [tiembla] · 4 “La abuela remienda / el hoyo del pantalón.” cose / lava [cose] · 5 “La luna se asoma / detrás de aquel cerro.” aparece / se cae [aparece]. All lines are our own. The wrong picture is contradicted by the text. For the adult: papalote comes from the Náhuatl papalotl, mariposa (stage-p/es/adapt-lit/SOURCES.md). |
| K-688 | no, nl, de, fr, en | ¿Hay viento? Me lo dice el rehilete (esp-viento) | src-3.txt:46 | 6+1 | Watching the wind with something light. L1: two pictures: el rehilete gira (tree bent, scarf flying) / está quieto: which one shows wind? [gira]; L2: three pictures: sin viento (bandera caída), poco viento (hojas se mueven), mucho viento (paraguas volteado): colour 0, 1 or 2 clouds; L3: strip of five days: each day the child draws a short or a long tail on a papalote: quieto, poco, mucho (own); which day blew most? circle. Versions change what moves: 1 rehilete · 2 bandera de color liso (not the national flag) · 3 ropa en el tendedero · 4 papalote in the hand of an adult · 5 listón en una rama. The wind is shown only by what it moves, no face that blows. |
| K-903 | no, sv, fi, nl, de, fr, da | ¿Qué suena? Lo escucho y lo imito (esp-musica) | src-3.txt:61 | 6+1 | Sounds and where they come from. L1: the adult makes or plays a sound, the child circles one of two: campana / almohada [campana]; perro / silla [perro]; L2: join four things with the way we imitate them: lluvia – dedos sobre la mesa, caballo – palmas en las piernas, reloj – lengua (tic, tac), viento – soplo; L3: three sounds in a row are played: number the pictures as you heard them (own order of the adult: written on the key); then circle what sounds louder: tambor / hoja que cae [tambor]. Versions of L1: 1 the line · 2 tambor / cojín, gato / mesa · 3 llaves / calcetín, pájaro / piedra · 4 agua que cae / cuadro, bebé / zapato · 5 silbato / esponja, gallo / vaso [the first of each]. All sounds can be made with things of the classroom; the adult page lists them. A child who hears little feels the drum with its hand. |
| K-998 | no, sv, fi, nl, de, fr | Lotería del patio: lo busco, lo huelo, lo toco (esp-primavera) | src-3.txt:78 | 6+1 | A card with pictures to find outdoors; the child marks what it sees with a big dot and does not have to take it. L1: 4 big fields: flor, hoja verde, piedra, pájaro; L2: 6 fields with a sign for the sense: algo que huele (flor, nariz), algo liso (mano), algo áspero: corteza (mano), algo que suena (oreja), hormiga (ojo), nube (ojo); L3: 8 fields and one empty for “una cosa que yo escogí”: + telaraña, semilla, sombra. No answers: the answer page says “Vale todo lo que encontraste” and lists where to look. Versions by place: 1 patio de la escuela · 2 parque · 3 debajo de un árbol · 4 junto a un muro (musgo, caracol, grieta con pasto) · 5 jardinera o maceta. Things that a school yard without a garden has too: at least three of six. We smell and touch only what the adult has named; no spines (nopal) and no insects in the hand. |
| K-944 | no, sv, fi, nl, de, fr, da | Caperucita con títeres (esp-cuentos) | src-3.txt:91 | 6+1 | Characters to play with, our own gentle retelling: “Caperucita lleva pan a su abuela. En el camino saluda al lobo. El lobo llega primero y se esconde en la cama. ‘¡Qué orejas tan grandes!’, dice Caperucita. ‘Es que me gusta oírte cantar’, dice el lobo. La abuela sale del clóset y los tres comen pan.” In print the inner speech stands in single curly marks or with a dash of dialogue, as the builder sets it for the grade. L1: two characters to colour, cut out and fix to a wide stick: Caperucita, lobo; then: who has the big ears? circle one of two [lobo]; L2: four finger figures: Caperucita, abuela, lobo, canasta; join who says it: “¡Qué orejas tan grandes!” – Caperucita, “Me gusta oírte cantar” – lobo; L3: put the three places in order: casa, bosque, casa de la abuela [1–3] and draw what they eat at the end. Versions of L1: 1 Caperucita, lobo · 2 abuela, lobo · 3 lobo with a tired face, canasta · 4 Caperucita, árbol del bosque · 5 abuela, Caperucita; questions: 2 ¿quién se esconde en la cama? [lobo] · 3 ¿qué lleva pan? [canasta] · 4 ¿quién saluda al lobo? [Caperucita] · 5 ¿quién espera en su casa? [abuela]. Nobody is eaten or cut open. Sticks with round ends, used seated. |
| K-943 | no, sv, fi, nl, de, fr, da | ¿Y si el lobo fuera bueno? (esp-cuentos) | src-3.txt:92 | 6+1 | Two stories with a wolf, one known, one changed. The adult tells: “Un lobo sopla y tira la casa de paja.” and “Otro lobo sopla… ¡y apaga las velas del pastel!” L1: which wolf helps? two pictures: tira la casa / sopla las velas with the cochinitos laughing [velas]; L2: what is the same, what changed? two pictures of the stories: circle three things that changed: lobo con flores, casa con puerta abierta, sopa en la mesa [three, in the second picture]; L3: change it yourself: ¿quién?, ¿dónde?, ¿qué pasa?: circle one of three in each row (lobo, dragón, conejo / bosque, playa, ciudad / sopla, canta, cocina), then draw your new story and dictate it; no answer is wrong. Versions change the gift of the good wolf: 1 sopa · 2 flores · 3 ladrillos para ayudar · 4 música · 5 cobijas; L1 asks each time for the wolf that helps. Own text; no printed book is told. |
| K-743 | no, sv, fi, da | Los tres osos: chico, mediano, grande (esp-cuentos) | src-3.txt:94 | 6+1 | The three bears in our own words: “Ricitos entra a la casa de los osos. Prueba la sopa del tazón grande: ¡está muy caliente! Prueba la del mediano: ¡está muy fría! Prueba la del chico: ¡está rica! Se duerme en la cama chica. Regresan los osos. Ricitos despierta, pide perdón y les ayuda a poner la mesa.” L1: two bears, two bowls: join oso grande – tazón grande, osito – tazón chico; L2: three bears with three bowls: join by size; and what came first? probar la sopa / dormirse [probar la sopa]; L3: four pictures in order: entra – prueba la sopa – se duerme – pide perdón [1–4]; and which bed fits the osito? circle of three [the small one]. Versions change the thing of L1 and L2: 1 tazones · 2 sillas · 3 camas · 4 cucharas · 5 pantuflas. The three sizes differ by a third at least. The bears are not called papá, mamá, hijo: oso grande, oso mediano, osito. |
| K-691 | no, sv, fi, nl, de, fr, en | ¿Qué come la vaca? (esp-animales) | src-3.txt:122 | 6+1 | Animal and food, one clear food each. L1: two questions, two pictures: vaca: pasto / pastel [pasto]; gallina: maíz / zapato [maíz]; L2: join three: vaca – pasto, conejo – hierba y hojas, gato – croquetas para gato; L3: join four: ardilla – bellota, colibrí – flor (néctar), rana – mosca, borrego – pasto; and which of them eats other animals? circle [rana]. Versions L1: 1 the line · 2 caballo: pasto / pan dulce [pasto]; pájaro: semillas / jabón [semillas] · 3 conejo: hojas / dulces [hojas]; perro: croquetas / chocolate [croquetas] · 4 borrego: pasto / helado [pasto]; pez: alimento para peces / galletas [alimento] · 5 chivo: hojas / papas fritas [hojas]; gato: croquetas para gato / cebolla [croquetas]. No milk for the cat, no carrot as the food of the rabbit, no bread for ducks. The adult says: “¿Qué come de verdad?” |
| K-966 | no, sv, fi, nl, de, fr | Votamos: ¿pelota o escondidillas? (esp-derechos) | src-3.txt:136 | 6+1 | A vote of the group, counted with cubes. L1: two towers: pelota 4 cubos, escondidillas 2: which game won? [pelota]; L2: three towers: pelota 3, escondidillas 5, baile 2: circle the one that won [escondidillas], colour what we play tomorrow (one of the other two, own); L3: count dots: six children voted, each one dot: 4 for baile, how many for cuento? [2]; is it fair that Tadeo votes twice? [no]; draw what you would propose. Versions change games and numbers: 1 4–2 / 3–5–2 · 2 3–1 / 4–2–3 · 3 2–5 / 1–4–2 · 4 5–3 / 2–3–5 · 5 1–4 / 5–3–4; never a tie on this page, a tie is for the talk in the rueda. The adult says: “Ganó el baile. Mañana le toca a la pelota.” |
| K-773 | de, en | ¿Con quién me siento bien? (esp-gracias) | src-4.txt:15 | 6+1 | Who makes me feel well, and how do I know it? L1: two adults, which one is good for me now? bends down and listens [sí] / shouts from above [no]; circle; L2: four signs, colour the heart under what a person of trust does: me escucha [sí], me cree [sí], se detiene cuando digo “no” [sí], me pide guardar un secreto que me duele [no]; L3: listening to a friend: Naomi says “No me gusta que me cargue”: what does the friend do? la escucha y va con ella con la educadora [sí] / se ríe [no]; then draw two people with whom you feel well, one of them at school. Versions change the scene of L1: 1 the line · 2 waits until I finish / takes the crayon away · 3 asks before a hug / hugs a child who pulls back · 4 comes when I cry / walks past · 5 says “cuéntame” / says “no exageres”. The adults are never named as mamá, papá, tío, vecino: a familiar person is not always safe and a stranger not always bad. Touch without permission is shown only as a child who pulls back. Adult page: what to do if a child tells something: stay calm, believe, do not question further, tell the person in charge the same day; 911 in danger. |
| K-961 | nl, de, fr | ¿Quién trabaja en nuestra escuela? (esp-oficios) | src-4.txt:30 | 6+1 | People of a school and what they do; drawn invented persons, no photographs. Persons: educadora (cuento), persona de limpieza (trapeador, cubeta), cocinera or cocinero (cuchara grande), directora or director (teléfono y papeles), maestro de música (guitarra). L1: who brings the soup? cocinero / maestro de música [cocinero]; who reads a story? educadora / persona de limpieza [educadora]; L2: join four persons to their things; L3: what happens if nobody does it? join: no se limpia – salón sucio, no se cocina – mesa vacía, no se abre la puerta – niños afuera; then draw a thank-you for one of them. Versions change who asks and which persons; women and men change places from version to version (hombre de limpieza, directora, cocinero, educador). The word is “persona de limpieza” or its name, never “la muchacha”. The adult says: “¿Cómo se llama en nuestra escuela? Vamos a preguntarle.” |
| K-979 | de | También en casa se trabaja (esp-oficios) | src-4.txt:31 | 6+1 | Work at home and work outside; both help somebody. L1: whom does it help? cocinar – la familia que come [sí] / nadie; circle one of two pictures: familia comiendo / silla sola [familia]; manejar el camión – people who get on [sí] / árbol; L2: join four: cocina sopa – la mesa, repara la llave – ya no gotea, vende verdura – una canasta llena, cuida al bebé – bebé contento; L3: sort: en casa / fuera de casa / en los dos: lavar platos [casa; also in a restaurant: accept both], manejar autobús [fuera], cocinar [los dos], cuidar niños [los dos]; what would you like to help with? draw. Versions change who does it, always half women, half men: 1 papá cocina, señora maneja · 2 abuelo cose, joven repara · 3 señora arregla la llave, señor cuida al bebé · 4 abuela siembra, tío barre · 5 niña riega las plantas, señor lava la ropa. In L3 the key accepts lavar platos in both groups. No child is asked what its own family earns or does. |
| K-777 | no, sv, fi, nl, de | ¿Qué veo en la ciudad? ¿Qué veo en el campo? (esp-mi-tierra) | src-4.txt:46 | 6+1 | Two places, neither better. L1: ciudad: where are the many tall edificios? picture ciudad / campo [ciudad]; where is the milpa? [campo]; L2: four things to the two pictures: semáforo – ciudad, tractor – campo, edificio alto – ciudad, vacas en el potrero – campo; L3: circle what there is in both: perro, árbol, casa, niña que juega [all four]; what is there outside my door? draw (own). Versions change the two things of L1: 1 edificios / milpa · 2 semáforo / tractor · 3 metro / gallinero · 4 puente de peatones / río con vacas · 5 anuncio de luces without text / cerca con chivos; L2 uses the pairs of two other versions. No thing that is in both stands in L1 or L2 (perro, tienda, escuela, camión, árbol). In the campo there are cars, phones and schools too: the picture shows a girl with a telephone. |
| K-689 | nl, de, en | ¿Cuánto llovió hoy? (esp-lluvia) | src-4.txt:58 | 6+1 | A clear plastic bottle, cut and turned by the adult, edges taped, stands outside. L1: two bottles: in which did it rain more? high water / low water [high]; L2: three days: water poco, mucho, nada: join with nube y una gota, nube y muchas gotas, sol; L3: strip of five days: colour the level you see each day (own); then of a printed example lunes 2, martes 4, miércoles 0, jueves 3, viernes 1 marks: which day rained most? [martes]; when did it not rain? [miércoles]. Versions: L1 levels 4–1, 2–3, 1–3, 4–2, 3–1; printed example of L3 with the numbers in another order, always one highest day and one day with 0. The bottles of a row have the same shape. If it does not rain in this week, the group makes rain with a regadera. |
| K-771 | nl, de, en | La nube de esponja: pienso, pruebo, veo (esp-lluvia) | src-4.txt:59 | 6+1 | Guess, test, look. A dry sponge is the cloud, water is added drop by drop. L1: guess by circling one of two: la esponja gotea / la esponja se queda igual; test; colour the drop under what you saw [gotea]; L2: three pictures in order: esponja seca – esponja llena – caen gotas [1, 2, 3]; L3: which cloud rains first? esponja casi seca / esponja muy mojada [muy mojada]; draw your idea why it rains, then what the book says: join nube – gotas – charco with arrows [in this order]. Versions change the thing that is tested in L1: 1 esponja · 2 papel de cocina [se moja] / plástico · 3 trapo [se pone pesado] · 4 piedra [se queda igual] · 5 bola de papel [se deshace]; L2 always the sponge from another start order. The model helps to think; a real cloud is made of tiny drops, not of sponge: said on the adult page. Guess and result may differ: “¡Qué bueno, aprendimos algo!” |
| K-827 | nl, de, en | Cada quien tiene una idea (esp-lluvia) | src-4.txt:60 | 6+1 | Talking about ideas. Question of the page read aloud: “¿Por qué se seca el charco?” L1: two pictures: a group that listens to a child [así sí] / two who talk at once with hands over the ears; circle the first; L2: three children have an idea: “se lo bebió el sol”, “se metió a la tierra”, “se lo tomó un perro”: put a dot under every idea you want to test (own: all may have one); which two can we watch? puddle on the ground and wet stone in the sun [first two]; L3: draw your idea and the idea of a friend side by side, then circle: ¿se parecen? sí / no (own). Versions change the question: 1 el charco · 2 ¿Por qué sale el arcoíris? · 3 ¿Por qué truena? · 4 ¿De dónde vienen las olas? · 5 ¿A dónde va el sol en la noche?; for 2 to 5 L2 asks: whom could we ask? libro, persona que sabe, gato [first two]. The adult page gives one short true sentence per question: 1 part of the water goes into the ground and part into the air; 2 sunlight passes through drops of water; 3 lightning heats the air suddenly; 4 mostly the wind makes them; 5 the Earth turns and our side looks away from the Sun. |
| K-945 | no, sv, fi, nl, de, da | La catarina: escucho y descubro (esp-bichos) | src-4.txt:72 | 6+1 | A true text of three sentences read by the adult: “La catarina es un insecto pequeño. Tiene seis patas. Come pulgones que viven en las plantas.” L1: which one is the catarina? catarina / caracol [catarina]; L2: two questions with two pictures each: ¿Cuántas patas tiene? picture with 6 / picture with 4 [6]; ¿Qué come? pulgones en una hoja / pan [pulgones]; L3: is this a book that tells something true? circle the cover: foto de una catarina / catarina con sombrero que baila [foto]; draw one thing you learned. Versions change the animal, all facts read in stage-p sources or plain observation: 1 catarina · 2 “El caracol camina con un solo pie. Lleva su casa en la espalda. Sale cuando está húmedo.” (caracol / hormiga; un pie / muchas patas; con lluvia / con sol fuerte) · 3 “La hormiga tiene seis patas. Vive con muchas hormigas. Lleva comida al hormiguero.” · 4 “La mariposa tiene cuatro alas. Antes fue oruga. Toma néctar de las flores.” · 5 “La araña tiene ocho patas. No es un insecto. Muchas arañas tejen telarañas.” Questions follow the same pattern: first the animal, then two of the three facts. |
| K-108 | nl | Las alas de la mariposa son iguales (esp-bichos) | src-4.txt:73 | 6+1 | A page for a safe plastic mirror held by the adult or by the child. L1: two butterflies: which one has two equal wings? red with one dot on each side [equal] / red on one side, blue with a stripe on the other; circle; L2: three pictures, thumb up or down: equal on both sides? catarina with 2 dots left and 2 right [arriba], butterfly with one large and one small wing [abajo], leaf with the middle line [arriba]; L3: the left wing has three forms (círculo, triángulo, estrella), the right one is empty with a grid of light points: draw the same forms on the other side [mirrored]. Versions change animal and forms: 1 mariposa · 2 catarina · 3 libélula · 4 búho face · 5 papalote with two halves. The middle line is drawn grey. Colour differs also in pattern. |
| K-996 | no, sv, fi, nl, de, fr | Me enrollo, duermo, vuelo: la oruga (esp-bichos) | src-4.txt:75 | 6+1 | A caterpillar becomes a butterfly; the same type also shows egg to chick. Four stages: 1 huevo en una hoja, 2 oruga, 3 crisálida, 4 mariposa. L1: what was it before? mariposa: oruga / pollito [oruga]; L2: cut and glue three: oruga – crisálida – mariposa [1, 2, 3]; L3: all four in order [1–4] and one that does not belong: caracol [out]. Versions: 1 mariposa anaranjada without a name · 2 mariposa amarilla without a name · 3 huevo – pollito – gallina (L1: gallina: pollito / oruga [pollito]; L3 with a cracked egg between) · 4 rana: huevos – renacuajo – rana (L3 with legs) · 5 mariposa in another start order. The word is crisálida; capullo is said for moths: the adult page tells it. The sheet does not say how many days. Real caterpillars are looked at, some have hairs that sting: never in the hand. |
| K-151 | no, sv, fi, nl, fr | La cáscara vuelve a la tierra (esp-cuidar-la-tierra) | src-4.txt:91 | 6+1 | What becomes soil again? L1: two things after some weeks in the soil: cáscara de plátano: ya casi no está [sí] / tapa de plástico: sigue igual; circle what turned into soil [cáscara]; L2: four things: circle those that go into the compost box: cáscara de naranja, hojas secas, cáscara de huevo; not bolsa de plástico [three]; L3: four pictures in order: comemos la fruta – ponemos la cáscara en la caja – se hace tierra – la planta crece con esa tierra [1–4]. Versions change the pair: 1 cáscara de plátano / tapa de plástico · 2 hoja seca / cuchara de plástico · 3 cáscara de mandarina / canica grande · 4 pedazo de lechuga / bolsa · 5 cartón sin tinta / lata. No meat, no milk, no cooked food in the box. The child says it with words like “se deshizo”. The adult digs; hands are washed afterwards. |
| K-977 | no, sv, fi, nl, de, fr | ¿Por dónde cruzamos? (esp-en-la-calle) | src-4.txt:107 | 6+1 | Where to cross. L1: two pictures: crossing at the zebra crossing with an adult, hand in hand [sí] / between two parked cars; circle; L2: three rows, one of two: banqueta / calle to walk [banqueta]; de la mano / solo [de la mano]; mirar / jugar con la pelota while crossing [mirar]; L3: three pictures in order: me paro en la orilla – miro a los dos lados – cruzo de la mano [1–3]; and which of two ways is safer from casa to escuela? the longer one with a crossing [sí] / the short one across the avenue. Versions change the child and who goes with it: 1 Leonardo con su abuela · 2 Yaretzi con su papá · 3 Camila en silla de ruedas con su tía, with a ramp · 4 Mateo con la educadora y el grupo · 5 Renata con su vecina; where there is no pavement: we walk at the edge facing the cars, with an adult: said on the adult page. The child is always with an adult. |
| K-804 | no, sv, fi, de, fr, en | Acuerdos para jugar seguros (esp-en-la-calle) | src-4.txt:108 | 6+1 | Safe places and agreements. L1: two pictures: jugar en el patio de la escuela [sí] / jugar entre los coches; circle; L2: four places, thumb up or down: parque con reja [arriba], orilla de la calle [abajo], patio [arriba], azotea [abajo]; L3: four agreements joined to the game: resbaladilla – uno por uno, columpio – paso lejos por atrás, tijeras – sentado, escalera – de la mano o del barandal; then draw one more agreement of ours; and the ball rolls into the street: order: me paro – aviso a una persona adulta – la persona adulta la trae [1–3]. Versions of L1, first is safe: 1 patio / coches · 2 parque / vía del tren · 3 arenero / obra · 4 salón / cocina con olla caliente · 5 cancha / orilla del río. L2 mixes two of each. The page tells what we do, not what happens to a hurt child. |
| K-183 | de, fr | El mapa del tesoro para un amigo (esp-mar) | src-4.txt:121 | 6+1 | A map with pictures, no letters to read. L1: a beach with palmera, bote, sombrilla: “El tesoro está debajo de la palmera”: circle [palmera]; L2: follow three steps of the adult: “Ve al bote, pasa junto a la sombrilla, el tesoro está detrás de la palmera”: draw the way [bote – sombrilla – palmera]; L3: your friend stands on the other side: what is near the friend? circle: near me: sombrilla, near my friend: bote [bote]; then hide it: mark a place with a star and draw the way; the adult writes the steps. Versions change place and order: 1 playa · 2 patio de la escuela (árbol, banca, resbaladilla) · 3 parque (fuente, arenero, árbol) · 4 salón (mesa, estante, puerta) · 5 bosque (tronco, piedra grande, río crossed by a bridge). The treasure is marked with a star, not with a cross. The three things stand well apart; “detrás” is shown by the thing covering part of the chest. |
| K-700 | no, nl, de, en | ¿Cuántos cubos lleva mi barco? (esp-mar) | src-4.txt:122 | 6+1 | Our boat carries cubes. L1: two pictures after the test: el oso está seco / el oso está mojado: which boat held? [seco]; L2: the boat carried 3 cubes, with 4 it sank: colour as many cubes as it could carry [3]; L3: which material makes the better boat? charola de plástico / papel de cocina: guess, test, circle [charola]; draw your boat with the load and one thing you would change. Versions change numbers and boats: L2 carries 3, 2, 4, 3, 5 (sank with one more); L1 1 bear · 2 doll · 3 frog · 4 duck · 5 cat; L3 second material: papel de cocina, tela, hoja de papel, servilleta, cartón delgado: always the one that soaks loses. Cubes at least as big as an egg. Tub with water two fingers deep, an adult beside it, emptied afterwards. |
| K-159 | no, sv, fi, nl, fr | Al agua, siempre con una persona adulta (esp-mar) | src-4.txt:123 | 6+1 | Who is ready to go near the water? L1: two pictures: a child goes in with an adult who holds its hand [sí] / a child alone at the edge; circle; L2: three rows, one of two: con una persona adulta / solo [con adulta]; chaleco salvavidas en la lancha / sin chaleco [chaleco]; me detengo cuando me llaman / corro al agua [me detengo]; L3: water at home and outside: circle where the rule holds: alberca, río, tina, cubeta grande [all four]; order: pido permiso – espero a la persona adulta – entramos juntos [1–3]. Versions change the water: 1 playa · 2 alberca · 3 río · 4 tina · 5 chapoteadero. Floats and inflatable arms do not replace the adult: said on the adult page; no picture of a child in danger under water. The adult says: “Al alcance de mi brazo.” |
| K-092 | fr | Nuestro año en cuatro dibujos (esp-hasta-pronto) | src-4.txt:137 | 6+1 | The year of the group in pictures. L1: two pictures: which came first? calabaza de la cosecha / papalote [calabaza]; L2: three in order: campana de septiembre, piñata, flor morada (jacaranda) [1, 2, 3]: cut and glue; L3: four in order with charco de lluvia at the end [campana, piñata, flor, charco]; then colour the one you liked best and draw what you want to do in the next year. Versions change the pair of L1: 1 calabaza / papalote · 2 piñata / charco · 3 campana / flor morada · 4 farol / maceta con brote · 5 papalote / charco [always the first]; L2 and L3 start in another order. The pictures belong to our school year, not to the calendar: no dates, no names of the months to read. A group that did other things puts its own drawing over one picture. |
| K-471 | no, fi | Mi historia en fotos (esp-hasta-pronto) | src-4.txt:138 | 6+1 | How I have grown. L1: two pictures: which was first? bebé que gatea / niña que camina [bebé]; what no longer fits? gorrito de bebé / gorra de niña on a girl of 4 [gorrito]; L2: three pictures in order: bebé acostado – bebé que gatea – niño que corre [1, 2, 3]; L3: a frame with three windows: cuando era bebé, ahora, cuando sea grande: draw or glue a picture, the adult writes one sentence for each (own); and join what I could do then and what now: tomaba leche – como solo, lloraba – digo lo que quiero, gateaba – salto. Versions: 1 niña · 2 niño · 3 niña con lentes · 4 niño en silla de ruedas: bebé – niño pequeño in a chair pushed by an adult – niño que mueve su silla solo · 5 gemelos. The stages of L2 are told by what the child does; not every child crawls: say so on the adult page. A child without pictures of its past draws or tells something of this year; nobody has to bring a photograph. The life of a person is not followed to old age or death here. |

## Crosswalk rows wanted

In `stage-p/es/adapt-p/crosswalk-wanted.json` with a sentence for each (and as `.frag.json` for shared-put; the lead applies them): `K:air-is-there` ENS.1.GP2.1 · `K:air-is-there` SPC.1.GP1.4 · `K:all-about-me-personal` ENS.7.GP1.1 · `K:all-about-me-personal` HC.1.GP2.1 · `K:art-materials-and-tools` SPC.7.GP1.2 · `K:ask-for-help` HC.4.GP2.3 · `K:authors-chair-add-detail` LEN.6.GP2.2 · `K:authors-chair-add-detail` LEN.9.GP2.2 · `K:bilingual-cards` LEN.4.GP2.1 · `K:bilingual-cards` LEN.4.GP2.2 · `K:boat-test` SPC.8.GP1.1 · `K:boat-test` SPC.8.GP2.1 · `K:build-instruments` ENS.3.GP1.3 · `K:calm-down` HC.4.GP1.4 · `K:calm-down` HC.4.GP2.4 · `K:caring-for-animals` ENS.1.GP2.2 · `K:characters-in-a-play` HC.4.GP1.1 · `K:characters-in-a-play` LEN.2.GP2.2 · `K:choose-a-book-and-read` LEN.5.GP2.1 · `K:choose-a-book-and-read` LEN.5.GP2.4 · `K:class-thank-you-note` LEN.7.GP1.1 · `K:class-thank-you-note` LEN.7.GP2.1 · `K:compare-capacity` SPC.6.GP1.4 · `K:compare-two-stories` LEN.2.GP2.3 · `K:constitution-day` ENS.3.GP1.1 · `K:constitution-day` ENS.3.GP2.3 · `K:crane-and-hinge` SPC.9.GP1.2 · `K:crane-and-hinge` SPC.9.GP2.1 · `K:dictate-a-story` LEN.7.GP2.2 · `K:emergency-112` HC.8.GP1.1 · `K:everyone-learns-their-way` LEN.1.GP1.2 · `K:face-voice-body` LEN.4.GP1.2 · `K:face-voice-body` LEN.8.GP1.3 · `K:fact-draw-label-write` SPC.1.GP2.1 · `K:fact-text-key-details` LEN.5.GP2.1 · `K:fact-text-key-details` SPC.1.GP2.5 · `K:fair-for-everyone` ENS.6.GP2.2 · `K:fair-shares` SPC.4.GP1.4 · `K:fair-shares` SPC.4.GP2.6 · `K:family-traditions` ENS.3.GP2.1 · `K:family-traditions` ENS.3.GP2.2 · `K:family-traditions` ENS.7.GP2.1 · `K:family-traditions` HC.6.GP2.1 · `K:family-traditions` SPC.2.GP1.1 · `K:family-traditions` SPC.2.GP1.2 · `K:family-traditions` SPC.2.GP2.1 · `K:family-traditions` SPC.2.GP2.2 · `K:feel-with-a-character` LEN.2.GP1.1 · `K:feel-with-a-character` LEN.2.GP1.3 · `K:festivals-of-the-world` ENS.3.GP1.1 · `K:festivals-of-the-world` ENS.3.GP1.2 · `K:festivals-of-the-world` ENS.3.GP2.5 · `K:food-allergies-keep-friends-safe` HC.7.GP2.1 · `K:food-allergies-keep-friends-safe` HC.8.GP1.3 · `K:food-from-around-the-world` HC.7.GP2.2 · `K:foods-that-help-me-grow` HC.7.GP1.1 · `K:from-the-farm-not-the-factory` ENS.2.GP1.3 · `K:from-the-farm-not-the-factory` ENS.2.GP2.1 · `K:good-for-tomorrow` ENS.1.GP1.3 · `K:good-for-tomorrow` ENS.2.GP1.4 · `K:goods-and-services` ENS.5.GP1.1 · `K:goods-and-services` ENS.5.GP1.2 · `K:goods-and-services` ENS.5.GP2.2 · `K:grows-along` SPC.7.GP1.2 · `K:harvest-festival` SPC.1.GP2.2 · `K:helping-others` HC.5.GP2.4 · `K:homes-near-school` ENS.2.GP2.3 · `K:how-long-does-it-take` SPC.6.GP2.5 · `K:how-to-draw` HC.3.GP2.3 · `K:how-to-draw` LEN.9.GP1.2 · `K:human-body` HC.1.GP1.2 · `K:human-life-cycle` ENS.4.GP1.1 · `K:human-life-cycle` ENS.4.GP2.1 · `K:human-life-cycle` SPC.3.GP2.4 · `K:hygiene-habits` HC.6.GP1.1 · `K:invent-a-game` HC.1.GP1.1 · `K:joints-where-i-bend` SPC.3.GP1.5 · `K:kind-words` ENS.8.GP1.2 · `K:listen-and-follow-directions` LEN.1.GP2.2 · `K:living-nonliving` ENS.1.GP2.2 · `K:make-a-picture-graph` SPC.7.GP2.2 · `K:me-and-a-friend` ENS.7.GP1.2 · `K:mirror-image` SPC.5.GP2.5 · `K:months-and-birthdays` ENS.4.GP1.2 · `K:moon-watch` SPC.3.GP1.1 · `K:move-in-all-weathers` HC.6.GP2.4 · `K:my-own-message` LEN.7.GP1.1 · `K:natural-made` SPC.7.GP2.1 · `K:nature-with-all-senses` SPC.1.GP1.1 · `K:nature-with-all-senses` SPC.3.GP1.2 · `K:new-word-in-a-story` LEN.3.GP2.3 · `K:opinions-i-hear` LEN.8.GP2.2 · `K:opinions-i-hear` LEN.8.GP2.5 · `K:our-flag` HC.3.GP2.3 · `K:our-tree-through-the-year` SPC.1.GP1.2 · `K:patterns` SPC.5.GP1.4 · `K:picture-dictionary` ENS.3.GP1.3 · `K:picture-dictionary` LEN.3.GP1.3 · `K:picture-talk` LEN.8.GP1.1 · `K:picture-talk` LEN.8.GP1.2 · `K:picture-talk` LEN.8.GP2.3 · `K:places-on-the-school-map` SPC.5.GP2.3 · `K:posters-persuade` ENS.1.GP2.3 · `K:posters-persuade` LEN.7.GP2.2 · `K:pretend-bakery` ENS.5.GP2.1 · `K:pre-writing-strokes` LEN.9.GP1.2 · `K:put-materials-back` ENS.5.GP1.3 · `K:put-materials-back` ENS.8.GP2.2 · `K:rain-gauge` SPC.3.GP1.4 · `K:read-picture-book` LEN.2.GP1.1 · `K:read-picture-book` LEN.2.GP1.2 · `K:read-picture-book` LEN.2.GP1.3 · `K:read-picture-book` LEN.2.GP2.1 · `K:read-picture-book` LEN.5.GP1.1 · `K:read-picture-book` LEN.5.GP1.2 · `K:read-picture-book` LEN.5.GP2.1 · `K:read-picture-book` SPC.1.GP1.2 · `K:read-picture-book` SPC.1.GP2.1 · `K:read-picture-book` SPC.1.GP2.2 · `K:recycling` ENS.2.GP2.4 · `K:recycling` SPC.7.GP2.2 · `K:repair-not-throw-away` ENS.2.GP2.5 · `K:rights-of-every-child` ENS.6.GP1.2 · `K:rights-of-every-child` ENS.6.GP2.1 · `K:road-safety` HC.8.GP1.2 · `K:safe-places-to-play` HC.8.GP1.4 · `K:school-year-frieze` SPC.6.GP2.5 · `K:shadow-closure` SPC.7.GP1.2 · `K:share-and-celebrate` LEN.6.GP2.3 · `K:sky-objects` SPC.2.GP1.3 · `K:sky-objects` SPC.2.GP2.3 · `K:solve-it-in-six-steps` HC.5.GP1.3 · `K:story-reminds-me-of` LEN.8.GP2.4 · `K:story-sequencing` SPC.7.GP1.2 · `K:teach-a-game` LEN.3.GP1.1 · `K:town-and-country` SPC.5.GP1.2 · `K:transport-flying` SPC.7.GP2.1 · `K:treasure-map-for-a-friend` SPC.5.GP2.3 · `K:visit-nearby` ENS.3.GP2.4 · `K:visit-the-doctor` HC.6.GP1.3 · `K:what-is-in-the-wrong-place` SPC.7.GP1.1 · `K:what-makes-a-grown-up-trusted` HC.4.GP1.3 · `K:what-my-body-does` HC.2.GP1.3 · `K:what-my-body-does` HC.2.GP2.3 · `K:what-things-are-for` HC.3.GP1.3 · `K:what-things-are-for` SPC.8.GP2.3 · `K:wind-watch` SPC.3.GP1.2 · `P:baking-steps` HC.7.GP2.3 · `P:bonfire-distance` HC.8.GP1.2 · `P:caterpillar-to-butterfly` SPC.1.GP2.3 · `P:flower-wreath-pattern` SPC.5.GP1.4 · `P:my-coat-hook` LEN.7.GP1.3 · `P:our-flag` ENS.3.GP2.3 · `P:peel-to-soil` ENS.2.GP1.1 · `P:peel-to-soil` SPC.1.GP2.3. The points were taught for 5-year-olds in the crosswalk; these rows add the goals of the two younger grades. Without them the coverage of band P stays open for the goals marked + above.

## Not sure

- K-861: the legend was read at México Desconocido, which names no old source. The page therefore says “cuentan que…” and “leyenda”, never “los mexicas decían”. The builder may name Quetzalcóatl; if a reviewer finds the name too much for 3 years, level 1 says “un viajero”, as the reader 208 does.
- K-862: that nobody climbs the pyramids any more is true for the best known sites (INAH, search result only); a few smaller sites still allow it. The page says how WE do it (“miramos desde abajo”), not that it is forbidden everywhere.
- The words of the ring games (Doña Blanca, A la rueda de San Miguel) are printed by the package of Lenguajes after its own sources; this plan prints no line of them.
- The published pages of the types used here were chosen by their titles and pictures in the catalogue; a unit writer opens each once and reports a page whose picture does not fit the lesson.
- Whether every picture exists in the library was not checked picture by picture: rosca, molcajete, vaporera, jacaranda, rehilete, papel picado, trompo, tlacuache are the likely gaps; the writer collects what is missing in one list.
- Colours of the waste bins differ from town to town: the published page k357 is used with its own colours, the adult says “usamos los nuestros”.
- The five maths weeks stand in es-math-p.json; five of their page types (K-187, K-086, K-928, K-910, K-905) come from the package of Lenguajes.

## draft-defs (report only, --repeat)

306 lines refused, all of them expected: the 152 lessons on a type without a Mexican page yet are reported twice (no published page; not a published type of the point) and the 2 lessons on NEEDS pages once. No other error in any of the 36 weeks. The program counts K points in a P unit as a note (215): that is how a theme year is built. The theme list is placed by a script of the lead (see Packages for Sunday).
