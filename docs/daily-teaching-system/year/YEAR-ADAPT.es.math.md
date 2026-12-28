# YEAR-ADAPT es: Matemáticas y lógica (preescolar, 1.º, 2.º y 3.º de primaria), Mexico

Authored 2026-12-28. Texts: Programa Sintético de la Fase 2 (F2.SPC.4 to 6), Fase 3 (F3.SPC.9 to 16) and Fase 4 (F4.SPC.11 to 16, 18, 19), Plan de Estudio 2022. es = Mexican Spanish. Models: the Finnish year for preescolar and 1.º, the French year for 2.º and 3.º, the Italian year for the form, the English one for breadth. Lists: `frontend/content/units/lists/es-math-p.json`, `es-math-k.json`, `-1`, `-2`, `-3`, `es-thinking.json`. Source lines for the page writers: `C:/Users/rkgen/lcs-stage-d/stage-p/es/adapt-math/src-p.txt`, `src-k.txt`, `src-1.txt`, `src-2.txt`, `src-3.txt`, `src-t.txt` (lógica); the head of each file holds the rules of that grade. Facts and textbooks opened: `SOURCES.md` in the same folder.

Kinds: **existing** = published in Spanish; **workshop** = the Spanish strings exist, the page only has to be checked and printed; **sibling** = the page exists in another language and needs its native Mexican version; **NEEDS** = a new page, described below.

## How to read a source line

- `-point|types|title|codes|note`; `@` a unit, `!` a NEEDS page (`point|title|codes|what the child does|three levels`).
- Codes: `=` the goals es/c1 gave the point; `3S9.2.3` = Fase 3, Saberes, contenido 9, 2.º, PDA 3 = `F3.SPC.9.G2.3`; `2S4.3.1` = `F2.SPC.4.GP3.1`; in src-p.txt L, E, H stand for the other three campos. The lists hold the full ids.
- In a note the answer stands in brackets `[…]` behind the task, or a `*` behind the right one of several choices `a / b* / c`: it belongs on the key, never on the page of the child. Level 1 is the easy page, level 2 the core page, level 3 the hard one. The words of the page stand in Spanish, the directions to the writer in English; « » mark words to print, on the page the quotation marks are “ ”.
- `T<etapa>[…]` (1.º): words the child reads alone, checked against the minilibros; everything else in 1.º is read aloud by the adult.
- `%` before a note: the strings exist, the page has to be printed; the note says what to check. `$`: published, nothing to write; the text only says how the lesson uses it.
- `+` in src-p.txt: the type is built by the page writer of Lenguajes (package 1); this package takes only its easy copy.
- Numbers: 1,000 with a comma, $12.50 with a point and the sign before, hours 3:30 with a colon, × and ÷, V / F or sí / no to circle.

## Counts

| Band | Units | Lessons | Weeks | Existing | Workshop | Sibling | NEEDS |
|---|---|---|---|---|---|---|---|
| P (3 and 4 years), theme weeks | 5 | 34 | 5 | 10 | 0 | 23 | 1 |
| K | 10 | 57 | 30 | 37 | 0 | 19 | 1 |
| 1 | 16 | 105 | 36 | 71 | 6 | 27 | 1 |
| 2 | 16 | 98 | 35 | 53 | 10 | 30 | 5 |
| 3 | 17 | 98 | 36 | 49 | 3 | 43 | 3 |
| 1 to 3 | 49 | 301 | 107 | 173 | 19 | 100 | 9 |
| lógica K, 1, 2, 3 | 4 | 22 | 5 | 13 | 4 | 5 | 0 |

Asked: P five weeks, K about 50 (planned 57), 1.º to 3.º together about 280 (planned 301), thinking about 20 (planned 22). There are more because 223 lessons stand on pages that are already published in Spanish. Every PDA of the contenidos named above has a lesson (gen.js prints none open).

## Units in order

### Preescolar, 3 y 4 años (P)

#### ¿Cuántos somos hoy? — `esp-mat-cuantos-somos` (7 actividades, 1 semana, October)

metaTitle: Contar jugando en preescolar: actividades 3 y 4 años · metaDescription: Contar jugando con niños de 3 y 4 años: 7 actividades para contarnos en la rueda, cantar números, repartir vasos y jugar por turnos, sin prisa y sin preguntas.

Why: Los niños llegan con una idea de los números: dos manos, tres velas. Les damos muchas ocasiones cada día, sin corregir y sin examinar.

| Strand | Activity | Point · sheet | Kind | What the adult does | Lines |
|---|---|---|---|---|---|
| literacy | ¿Cómo termina la rima? | K:finish-the-rhyme · K-187 | sibling, built in Lenguajes | Decimos la rima despacio y nos detenemos antes de la última palabra para que la digan ellos. | F2.LEN.3.GP1.1 F2.LEN.3.GP2.2 |
| math | ¿Cuántos vinimos hoy? | P:how-many-are-we · K-157 | sibling | Contamos en voz alta con los niños en la rueda y dejamos que señalen a sus amigos. | F2.SPC.4.GP1.5 F2.SPC.4.GP2.3 |
| math | Números que se cantan | K:move-and-count · K-088 | sibling | Cantamos con los niños y ponemos el número con el cuerpo: un dedo, un paso, una palmada. | F2.SPC.4.GP1.2 F2.SPC.4.GP2.2 |
| math | Uno para cada uno | K:one-to-one · K-012 | existing | Dejamos que los niños pongan la mesa y descubran solos si alcanza, sin contar por ellos. | F2.SPC.4.GP1.3 F2.SPC.4.GP2.6 |
| math | La fiesta de los osos: ¿alcanza? | K:plan-count-measure · K-781 | sibling | Preparamos la fiesta en voz alta y dejamos que los niños traigan lo que falta. | F2.SPC.4.GP1.4 F2.SPC.4.GP2.6 |
| science | Te toca a ti, me toca a mí | K:take-turns-share · K-713 | sibling | Jugamos con ellos a juegos en que se espera y decimos en voz alta de quién es el turno. | F2.HC.5.GP1.3 F2.LEN.1.GP1.3 |
| motor | A la rueda de San Miguel | K:teach-a-game · K-086 | sibling, built in Lenguajes | Nos tomamos de la mano, cantamos y ayudamos a quien quiera enseñar otro juego. | F2.HC.2.GP1.1 F2.HC.5.GP2.2 F2.LEN.3.GP1.2 |

#### Formas y construcciones — `esp-mat-formas` (7 actividades, 1 semana, November)

metaTitle: Figuras y construcción en preescolar: 3 y 4 años · metaDescription: Figuras y construcciones para 3 y 4 años: 7 actividades para buscar cosas redondas y cuadradas, armar torres y puentes, sellar con cajas y hacer un circuito.

Why: El espacio se aprende con las manos y con todo el cuerpo. Ponemos bloques, cajas y tubos y construimos juntos, sin decir cómo debe quedar.

| Strand | Activity | Point · sheet | Kind | What the adult does | Lines |
|---|---|---|---|---|---|
| literacy | Adivina, adivina: ¿qué es? | K:describe-and-say-more · K-928 | sibling, built in Lenguajes | Damos una pista a la vez y dejamos tiempo para pensar y para inventar otras. | F2.LEN.1.GP1.1 F2.LEN.1.GP2.1 |
| math | ¿Redondo o cuadrado? | K:scene-search · K-371 | existing | Recorremos el salón con los niños y nos asombramos de las formas que encuentran. | F2.SPC.5.GP1.3 F2.SPC.5.GP2.6 |
| math | Construyo como en el dibujo | P:build-like-the-picture · K-153 | sibling | Construimos junto al niño y contamos en voz alta dónde ponemos cada bloque. | F2.SPC.5.GP1.5 F2.SPC.5.GP2.8 F2.SPC.5.GP2.1 |
| math | Sellos con cajas: ¿qué forma sale? | K:faces-of-solids · K-822 | sibling | Preparamos pintura y cajas y dejamos adivinar antes de sellar. | F2.SPC.5.GP2.5 F2.SPC.5.GP1.3 |
| math | Jugamos con el tangram | K:compose-shapes · K-353 | existing | Dejamos las piezas sobre la mesa y admiramos lo que inventan antes de mostrar un modelo. | F2.SPC.5.GP2.9 F2.SPC.5.GP2.8 |
| science | Una torre y un puente | K:build-towers-bridges · K-749 | sibling | Celebramos cuando prueban y, si la torre se cae, preguntamos: ¿qué probamos ahora? | F2.SPC.8.GP2.1 F2.SPC.9.GP1.3 |
| motor | El circuito: arriba, abajo, a través | P:movement-course · K-152 | sibling | Armamos el circuito con los niños para que cada quien encuentre su manera de pasar. | F2.HC.2.GP1.1 F2.SPC.5.GP1.1 F2.SPC.5.GP2.2 |

#### Una y otra vez: patrones — `esp-mat-patrones` (6 actividades, 1 semana, February)

metaTitle: Patrones y secuencias en preescolar: 3 y 4 años · metaDescription: Patrones y secuencias para 3 y 4 años: 6 actividades con hojas y semillas, guirnaldas de colores, rayas en la ropa, palmadas y líneas, para tocar y bailar.

Why: Un patrón es algo que vuelve. Los niños lo encuentran en la música, en la ropa y en la naturaleza mucho antes de tener palabras para decirlo.

| Strand | Activity | Point · sheet | Kind | What the adult does | Lines |
|---|---|---|---|---|---|
| literacy | Palmadas y rimas: Doña Blanca | K:rhyme-and-beat-in-poems · K-910 | sibling, built in Lenguajes | Damos palmadas, caminamos al compás y dejamos que los niños inventen los gestos. | F2.LEN.3.GP1.2 F2.LEN.3.GP2.1 |
| math | Hoja, piedra, hoja, piedra | P:nature-pattern-mat · K-154 | sibling | Empezamos una fila y esperamos a que los niños pongan lo que sigue. | F2.SPC.5.GP1.4 F2.SPC.5.GP2.7 |
| math | La guirnalda de faroles | P:lantern-patterns · K-986 | sibling | Colgamos la guirnalda con los niños y preguntamos: ¿qué color viene ahora? | F2.SPC.5.GP1.4 F2.SPC.5.GP2.7 |
| math | Rayas y puntos a mi alrededor | K:patterns-around-us · K-182 | sibling | Buscamos patrones junto con los niños y dibujamos los que nos muestran. | F2.SPC.5.GP2.7 |
| science | ¿De la naturaleza o hecho por personas? | K:natural-made · K-214 | existing | Juntamos tesoros en el patio y dejamos que los niños elijan cómo acomodarlos. | F2.SPC.8.GP1.2 F2.ENS.2.GP1.1 |
| motor | Líneas en el aire y en el papel | K:pre-writing-strokes · K-423 | existing | Trazamos líneas grandes en el aire y en la arena antes de dar un crayón. | F2.HC.3.GP1.1 F2.HC.2.GP1.2 |

#### Grande, largo, pesado — `esp-mat-largo-pesado` (7 actividades, 1 semana, March)

metaTitle: Largo y corto, pesado y ligero: preescolar 3 y 4 años · metaDescription: Medir jugando con niños de 3 y 4 años: 7 actividades para comparar tamaños, caminar dos caminos, cargar, trasvasar agua y probar qué flota y qué se hunde.

Why: Estas palabras se aprenden con los brazos y con los pies: primero se carga, luego se habla. Damos tiempo para probar otra vez.

| Strand | Activity | Point · sheet | Kind | What the adult does | Lines |
|---|---|---|---|---|---|
| literacy | Grande y pequeño, frío y caliente | K:opposites · K-351 | existing | Usamos los pares de palabras en todo lo que hacemos y decimos siempre las dos. | F2.LEN.1.GP1.1 F2.LEN.3.GP1.3 |
| math | El más grande y el más pequeño | K:compare-size-extremes · K-032 | existing | Preguntamos en qué se fija para saber cuál es más grande y escuchamos la respuesta. | F2.SPC.6.GP1.1 F2.SPC.6.GP2.1 |
| math | ¿Qué camino es más largo? | P:which-way-is-longer · es-math-11 | NEEDS | Caminamos los dos caminos con los niños y les pedimos que digan cuál les pareció más largo. | F2.SPC.6.GP1.2 F2.SPC.6.GP2.2 |
| math | ¿Cuál pesa más? Lo cargo | K:heavy-light · K-038 | existing | Dejamos sentir el peso con los brazos antes de decir nosotros qué pesa más. | F2.SPC.6.GP1.3 F2.SPC.6.GP2.3 |
| math | ¿Dónde cabe más agua? | K:which-holds-more · K-885 | sibling | Damos jarras, vasos y tiempo para jugar con agua, y luego secamos juntos. | F2.SPC.6.GP1.4 |
| science | ¿Flota o se hunde? | K:sink-float · K-384 | existing | Preguntamos qué cree que va a pasar y lo dejamos probar una y otra vez. | F2.SPC.8.GP1.1 F2.SPC.8.GP2.1 |
| motor | Me arrastro como serpiente, camino de puntitas | K:act-out-verbs · K-935 | sibling | Nos movemos también nosotros y mostramos que el cuerpo puede ser pesado y ligero. | F2.HC.2.GP1.2 F2.HC.2.GP2.1 |

#### La tiendita y los juegos — `esp-mat-tiendita` (7 actividades, 1 semana, May)

metaTitle: La tiendita en preescolar: números en el juego, 3 y 4 · metaDescription: Los números en el juego para 3 y 4 años: 7 actividades para abrir una tiendita, contar de muchas maneras, tirar el dado, seguir una receta e inventar un juego.

Why: En la tiendita y en el tablero los números sirven de verdad. Jugamos con ellos y dejamos que los niños pongan los precios y las reglas.

| Strand | Activity | Point · sheet | Kind | What the adult does | Lines |
|---|---|---|---|---|---|
| literacy | ¿Qué dice el letrero? | K:print-around-us · K-905 | sibling, built in Lenguajes | Hacemos los letreros con los niños y los leemos en voz alta cuando llega un cliente. | F2.LEN.5.GP1.1 F2.LEN.7.GP1.2 |
| math | ¿Dónde hay más? De dos en dos | K:compare-groups · K-641 | existing | Ponemos las cosas una frente a otra con el niño y así la respuesta se ve. | F2.SPC.4.GP2.4 F2.SPC.4.GP2.5 |
| math | Contamos de muchas maneras | K:count-and-mark · K-772 | sibling | Contamos con dedos, con piedras y con rayitas y dejamos que cada niño muestre su manera. | F2.SPC.4.GP2.8 F2.SPC.4.GP2.1 F2.SPC.4.GP1.5 |
| math | Compro y vendo en la tiendita | K:pay-with-whole-euros · K-139 | sibling | Jugamos a ser clientes, pagamos con corcholatas y damos las gracias. | F2.SPC.4.GP2.7 F2.SPC.4.GP1.1 |
| math | Tiro el dado y avanzo | K:moves-on-a-track · K-160 | sibling | Jugamos también nosotros, esperamos el turno y perdemos sin hacer drama. | F2.SPC.4.GP1.3 F2.SPC.4.GP2.1 |
| science | La receta con dibujos | P:kitchen-lab · K-796 | sibling | Dejamos medir, mezclar y probar, y seguimos los dibujos a su ritmo. | F2.SPC.8.GP2.1 F2.HC.7.GP1.2 F2.HC.7.GP1.3 |
| motor | Inventamos un juego | K:invent-a-game · K-100 | sibling | Escribimos las reglas de los niños y jugamos exactamente como ellos dicen. | F2.HC.5.GP2.1 F2.HC.5.GP1.3 |

### Tercero de preescolar

#### ¿Dónde está? ¿Qué tamaño tiene? — `esk-mat-donde-esta` (5 lecciones, 3 semanas, sep)

metaTitle: Ubicación espacial preescolar: planeación y fichas · metaDescription: Ubicación espacial y tamaños en preescolar: 5 lecciones en 3 semanas para decir arriba, abajo, izquierda y derecha, seguir un recorrido y ordenar.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Encima, debajo, al lado, en medio | K:position-words · K-064 K-066 | existing | French fr1-espace-figures-planes#1 | F2.SPC.5.GP3.1 |
| 2 | Dentro y fuera, izquierda y derecha | K:position-words #dentro-y-fuera-izquierda-y-derecha · K-067 K-065 | existing | French fr1-espace-figures-planes#1 | F2.SPC.5.GP3.1 F2.SPC.5.GP3.2 |
| 3 | Nuestro recorrido: lo hago, lo cuento, lo dibujo | K:gym-course-on-paper · K-090 | sibling | added (page in fr) | F2.SPC.5.GP3.2 F2.SPC.5.GP3.3 |
| 4 | Grande y pequeño, alto y bajo | K:compare-size-extremes · K-032 K-035 | existing | French frk-longueurs-et-masses#1 | F2.SPC.6.GP1.1 |
| 5 | Del más pequeño al más grande | K:order-by-size · K-033 K-034 | existing | French frk-longueurs-et-masses#4 | F2.SPC.4.GP3.6 |

#### Cuento, junto colecciones y comparo — `esk-mat-cuento` (8 lecciones, 4 semanas, oct)

metaTitle: Contar hasta 10 en preescolar: actividades y fichas · metaDescription: Contar hasta 10 en preescolar: 8 lecciones en 4 semanas para dar uno a cada uno, ver cantidades de un vistazo, formar colecciones y comparar.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Uno para cada uno: ¿alcanza? | K:one-to-one · K-012 | existing | Finnish fik-ma-lukumaarat-0-10#2 | F2.SPC.4.GP3.3 F2.SPC.4.GP3.5 |
| 2 | ¿Cuántos hay? Cuento y uno | K:count-how-many · K-007 K-006 | existing | Finnish fik-ma-lukumaarat-0-10#3 | F2.SPC.4.GP3.2 |
| 3 | De un vistazo, como en el dado | K:subitize · K-018 K-017 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F2.SPC.4.GP3.2 |
| 4 | Formo una colección: justo esa cantidad | K:count-out-n · K-005 K-011 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F2.SPC.4.GP3.5 |
| 5 | El cero: ya no hay nada | K:zero · K-129 | sibling | Finnish fik-ma-lukumaarat-0-10#5 | F2.SPC.4.GP3.4 |
| 6 | Hago parejas: ¿hay la misma cantidad? | K:compare-groups · K-641 K-010 | existing | Finnish fik-ma-enemman-vahemman#1 | F2.SPC.4.GP3.3 |
| 7 | ¿Dónde hay más? ¿Dónde hay menos? | K:compare-groups #d-nde-hay-mas-d-nde · K-008 K-009 | existing | Finnish fik-ma-enemman-vahemman#2 | F2.SPC.4.GP3.3 |
| 8 | Cuento cada clase | K:classify-count-kinds · K-013 K-060 | existing | French frk-trier-representer#1 | F2.SPC.4.GP3.7 |

#### Los números a mi alrededor — `esk-mat-numeros` (7 lecciones, 4 semanas, nov)

metaTitle: Números del 0 al 10 preescolar: trazar, contar, fichas · metaDescription: Los números del 0 al 10 en preescolar: 7 lecciones en 4 semanas para encontrarlos en la calle, trazarlos, decir la serie y nombrar el lugar.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | ¿Dónde viven los números? | K:numbers-around-us · K-955 | sibling | Finnish fik-ma-numerot-ja-lukujono#1 | F2.SPC.4.GP3.4 F2.SPC.4.GP3.1 |
| 2 | Trazo los números del 0 al 4 | K:numeral-formation · K-249 K-467 | existing | Finnish fik-ma-numerot-ja-lukujono#2 | F2.SPC.4.GP3.4 |
| 3 | Trazo los números del 5 al 9 | K:numeral-formation #trazo-los-n-meros-del-5 · K-250 K-237 | existing | Finnish fik-ma-numerot-ja-lukujono#3 | F2.SPC.4.GP3.4 |
| 4 | ¿Qué número falta? | K:count-forward-missing #que-n-mero-falta · K-019 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F2.SPC.4.GP3.1 |
| 5 | Antes, después y en medio | K:before-after-back · K-021 K-022 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F2.SPC.4.GP3.1 |
| 6 | Cuento hacia atrás: diez, nueve, ocho | K:before-after-back #cuento-hacia-atras-diez-nueve-ocho · K-023 K-308 | existing | Finnish fik-ma-numerot-ja-lukujono#5 | F2.SPC.4.GP3.1 |
| 7 | Primero, segundo, tercero en la fila | K:ordinal-position · K-030 K-320 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F2.SPC.4.GP3.6 |

#### Figuras, sellos y tangram — `esk-mat-formas` (5 lecciones, 3 semanas, ene)

metaTitle: Figuras geométricas preescolar: tangram y fichas · metaDescription: Figuras geométricas en preescolar: 5 lecciones en 3 semanas para hallarlas en las cosas, contar sus lados, armar con tangram y sellar con latas.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Círculo, cuadrado, triángulo, rectángulo | K:shape-naming · K-368 K-265 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F2.SPC.5.GP3.4 |
| 2 | Busco figuras en las cosas | K:scene-search · K-371 K-070 | existing | French frk-formes-planes#2 | F2.SPC.5.GP3.4 |
| 3 | ¿Cuántos lados tiene? | K:count-sides · K-075 K-076 | existing | French frk-formes-planes#3 | F2.SPC.5.GP3.4 |
| 4 | Armo con el tangram | K:compose-shapes · K-358 K-353 | existing | French frk-solides-assemblages#4 | F2.SPC.5.GP3.5 F2.SPC.5.GP3.7 |
| 5 | Sellos de cuerpos: ¿qué huella dejan? | K:faces-of-solids · K-822 | sibling | French frk-solides-assemblages#3 | F2.SPC.5.GP3.4 F2.SPC.5.GP3.7 |

#### Patrones que se repiten y que crecen — `esk-mat-patrones` (5 lecciones, 2 semanas, feb)

metaTitle: Patrones y secuencias preescolar: actividades y fichas · metaDescription: Patrones en preescolar: 5 lecciones en 2 semanas para continuar secuencias, hallar lo que falta, ver patrones que crecen e inventar los propios.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | ¿Qué sigue? | K:patterns · K-046 K-047 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F2.SPC.5.GP3.6 |
| 2 | Completo el patrón | K:patterns #completo-el-patr-n · K-048 K-049 | existing | Finnish fik-ma-saannot-ja-reitit#1 | F2.SPC.5.GP3.6 |
| 3 | Patrones que crecen | K:patterns #patrones-que-crecen · K-053 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F2.SPC.5.GP3.6 |
| 4 | Patrones en sarapes, cercas y mosaicos | K:patterns-around-us · K-182 | sibling | added (page in de) | F2.SPC.5.GP3.6 |
| 5 | Grande y pequeño, arriba y abajo | K:patterns #grande-y-peque-o-arriba-y · K-050 K-052 | existing | Finnish fik-ma-saannot-ja-reitit#2 | F2.SPC.5.GP3.6 |

#### Junto, agrego, quito y separo — `esk-mat-junto-quito` (8 lecciones, 4 semanas, feb–mar)

metaTitle: Problemas para preescolar: agregar, juntar y quitar · metaDescription: Agregar y quitar en preescolar: 8 lecciones en 4 semanas con cuentos que se juegan, cosas escondidas en la mano y formas propias de resolver.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Junto dos grupos | K:combine-groups · K-028 | existing | French frk-problemes#1 | F2.SPC.4.GP3.8 |
| 2 | Uno más, uno menos | K:one-more-one-less · K-443 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F2.SPC.4.GP3.8 |
| 3 | ¿Qué cambió? ¿Llegaron o se fueron? | K:find-the-change · K-161 | sibling | French frk-problemes#2 | F2.SPC.4.GP3.8 |
| 4 | Quito: ¿cuántos quedan? | K:take-away · K-451 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F2.SPC.4.GP3.8 |
| 5 | Separo un número de muchas maneras | K:number-bonds-k #separo-un-n-mero-de-muchas · K-454 K-636 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F2.SPC.4.GP3.8 F2.SPC.4.GP3.5 |
| 6 | ¿Cuántos escondo en la mano? | K:number-bonds-k #cuantos-escondo-en-la-mano · K-635 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F2.SPC.4.GP3.8 |
| 7 | Te cuento cómo lo hice | K:explain-how-i-solved · K-821 | sibling | Finnish fik-ma-lisaa-ota-pois-jaa#5 | F2.SPC.4.GP3.10 F2.SPC.4.GP3.8 |
| 8 | Digo cuántos creo y luego cuento | K:estimate · K-029 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F2.SPC.4.GP3.10 |

#### Mido, peso y trasvaso — `esk-mat-mido` (7 lecciones, 4 semanas, abr–may)

metaTitle: Medir y pesar preescolar: planeación y fichas · metaDescription: Medir, pesar y trasvasar en preescolar: 7 lecciones en 4 semanas con manos, pasos, tiras, balanza, arena y agua, siempre primero estimando.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Largo y corto | K:compare-size-extremes #largo-y-corto · K-037 K-040 | existing | French frk-longueurs-et-masses#2 | F2.SPC.6.GP3.1 |
| 2 | La tira me ayuda a comparar | K:measure-material-for-crafts · K-792 | sibling | added (page in de) | F2.SPC.6.GP3.1 |
| 3 | ¿Cuántas manos mide? ¿Cuántos pasos? | K:estimate-with-hands-and-feet · K-180 | sibling | Finnish fik-ma-mittaaminen#1 | F2.SPC.6.GP3.2 |
| 4 | ¿Qué tapete cubre más? | K:compare-area · K-133 | sibling | added (page in nl) | F2.SPC.6.GP3.2 |
| 5 | La balanza: ¿pesado o ligero? | K:weigh-with-a-balance · K-135 | sibling | Finnish fik-ma-mittaaminen#4 | F2.SPC.6.GP3.3 |
| 6 | ¿Dónde cabe más agua? | K:which-holds-more · K-885 | sibling | added (page in fr, fi, de, nl, no, sv, en) | F2.SPC.6.GP3.4 |
| 7 | Vaso alto, vaso ancho: ¿hay la misma agua? | K:pour-and-compare · K-134 | sibling | added (page in nl) | F2.SPC.6.GP3.4 |

#### El día, la semana y el calendario — `esk-mat-tiempo` (4 lecciones, 2 semanas, may)

metaTitle: Días de la semana y calendario preescolar: fichas · metaDescription: El tiempo en preescolar: 4 lecciones en 2 semanas para hablar de mañana, tarde y noche, ordenar los días, usar el calendario y un reloj de arena.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Mañana, tarde y noche | K:my-day · K-886 | sibling | Finnish fik-ma-paiva-viikko-tieto#1 | F2.SPC.6.GP3.5 |
| 2 | Los siete días de la semana | K:days-of-week · K-321 K-337 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F2.SPC.6.GP3.6 |
| 3 | ¿Cuántas noches faltan para la fiesta? | K:simple-calendar · K-137 | sibling | Finnish fik-ma-paiva-viikko-tieto#2 | F2.SPC.6.GP3.6 |
| 4 | ¿Qué dura más? | K:how-long-does-it-take · K-138 | sibling | Finnish fik-ma-paiva-viikko-tieto#3 | F2.SPC.6.GP3.6 |

#### Rayitas, tiendita y números mayas — `esk-mat-datos-tiendita` (4 lecciones, 2 semanas, jun)

metaTitle: Registrar datos y usar monedas en preescolar: fichas · metaDescription: Datos y monedas en preescolar: 4 lecciones en 2 semanas para contar con rayitas, hacer una tabla, comprar en la tiendita y conocer los números mayas.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Cuento con rayitas | K:tally-marks · K-014 K-015 | existing | French frk-trier-representer#3 | F2.SPC.4.GP3.4 F2.SPC.4.GP3.7 |
| 2 | ¿Qué juntamos más? Nuestra tabla | K:make-a-picture-graph · K-823 | sibling | Finnish fik-ma-paiva-viikko-tieto#5 | F2.SPC.4.GP3.7 |
| 3 | La tiendita: ¿qué me alcanza? | K:pay-with-whole-euros · K-139 | sibling | Finnish fik-ma-pelit-ja-kauppa#3 | F2.SPC.4.GP3.9 |
| 4 | Puntos y rayas: los números mayas | K:maya-dots-and-bars · es-math-10 | NEEDS | own Mexican page | F2.SPC.4.GP3.11 |

#### Contamos hasta 20 y más — `esk-mat-hasta-20` (4 lecciones, 2 semanas, jun–jul)

metaTitle: Números hasta el 20 preescolar: contar y fichas · metaDescription: Contar hasta 20 en preescolar: 4 lecciones en 2 semanas para ampliar la serie, contar colecciones grandes y ver diez y algunos más.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Digo la serie hasta 30 | K:count-to-30 · K-884 | sibling | added (page in en) | F2.SPC.4.GP3.1 |
| 2 | Cuento colecciones grandes | K:count-how-many #cuento-colecciones-grandes · K-640 K-027 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F2.SPC.4.GP3.2 |
| 3 | Diez y ¿cuántos más? | K:teen-numbers #diez-y-cuantos-mas · K-634 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F2.SPC.4.GP3.5 |
| 4 | Los números que faltan hasta el 20 | K:count-forward-missing #los-n-meros-que-faltan-hasta · K-020 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F2.SPC.4.GP3.1 |

#### Observo, comparo y pienso — `esk-raz-observo-pienso` (6 lecciones, 2 semanas, dic–ene)

metaTitle: Juegos de lógica y atención preescolar: fichas · metaDescription: Lógica en preescolar: 6 lecciones en 2 semanas con iguales y diferentes, sombras, laberintos, dibujos en la cuadrícula y el juego de ¿Qué falta?

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | ¿Igual o diferente? | K:same-different-visual · K-039 K-058 | existing | French frk-observer-et-reflechir#1 | F2.SPC.4.GP3.5 |
| 2 | Encuentro las diferencias | K:spot-the-difference · K-397 K-399 | existing | French frk-observer-et-reflechir#2 | F2.SPC.4.GP3.3 |
| 3 | ¿De quién es la sombra? | K:shadow-closure · K-057 K-069 | existing | French frk-observer-et-reflechir#3 | F2.SPC.5.GP3.4 |
| 4 | ¿Qué falta? El juego del pañuelo | K:what-is-missing · K-768 | sibling | added (page in fr, fi, de, nl, no, en) | F2.SPC.4.GP3.5 |
| 5 | Laberintos: encuentro el camino | K:mazes · K-405 K-406 | existing | French frk-observer-et-reflechir#4 | F2.SPC.5.GP3.2 |
| 6 | Copio el dibujo en la cuadrícula | K:grid-copy · K-286 K-298 | existing | French frk-observer-et-reflechir#6 | F2.SPC.5.GP3.5 |

### Primer grado

#### Los números del 0 al 10 — `es1-mat-numeros-10` (8 lecciones, 3 semanas, ago–sep)

metaTitle: Números del 0 al 10 primer grado: planeación y fichas · metaDescription: Números del 0 al 10 en primer grado: 8 lecciones en 3 semanas para contar, escribir bien las cifras, comparar colecciones y usar la recta numérica.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Escribo las cifras del 0 al 9 en los cuadritos | 1:write-digits-clearly · G1-988 | sibling | Finnish fi1-ma-luvut-0-10-hajotelmat#1 | F3.SPC.9.G1.2 |
| 2 | Números que veo y números que oigo | 1:numbers-in-play-nature-music · K-168 | sibling | Finnish fi1-ma-luvut-0-10-hajotelmat#2 | F3.SPC.9.G1.2 |
| 3 | ¡De un vistazo! ¿Cómo viste el 8? | 1:quick-look-say-how · G1-987 | sibling | added (page in de) | F3.SPC.9.G1.2 |
| 4 | La recta numérica del 0 al 10 | 1:number-line-placement · G1-274 G1-138 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G1.2 F3.SPC.9.G1.3 |
| 5 | Del más chico al más grande | 1:compare-order-two-digit · G1-135 G1-136 | existing | French fr1-nombres-jusqu-a-100#1 | F3.SPC.9.G1.2 |
| 6 | Es mayor que, es menor que, es igual a | K:compare-numbers-to-20 · K-820 | sibling | English k-teen-numbers-and-counting-to-100#1 | F3.SPC.9.G1.2 |
| 7 | Cuento hacia adelante y hacia atrás | 1:count-on-back-hops · G1-116 G1-117 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G1.1 |
| 8 | Primero, segundo, tercero: ¿en qué lugar va? | 1:ordinal-numbers · G1-315 G1-318 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G1.2 |

#### Junto y separo: los amigos del 10 — `es1-mat-parejas-10` (6 lecciones, 2 semanas, sep)

metaTitle: Amigos del 10 primer grado: fichas para imprimir · metaDescription: Los amigos del 10 en primer grado: 6 lecciones en 2 semanas para separar los números del 5 al 9, hallar lo que falta para 10 y armar pirámides.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Separo el 5 y el 6 | K:number-bonds-k · K-273 K-414 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.1 |
| 2 | Separo el 7 y el 8 | K:number-bonds-k #separo-el-7-y-el-8 · K-415 K-416 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.1 |
| 3 | El 9: encuentro todas las maneras | K:number-bonds-k #el-9-encuentro-todas-las-maneras · K-417 K-638 | existing | Finnish fi1-ma-luvut-0-10-hajotelmat#4 | F3.SPC.10.G1.1 |
| 4 | Los amigos del 10 | 1:make-10 · G1-106 G1-427 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.3 |
| 5 | ¿Cuántos están escondidos? | 1:make-10 #cuantos-estan-escondidos · K-457 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.1 F3.SPC.10.G1.3 |
| 6 | Pirámides de números hasta 10 | 1:number-walls · G1-266 | existing | French fr1-tables-addition#2 | F3.SPC.10.G1.3 |

#### Sumas y restas hasta 10 — `es1-mat-sumas-restas-10` (8 lecciones, 3 semanas, oct)

metaTitle: Sumas y restas hasta 10 primer grado: hojas de trabajo · metaDescription: Sumas y restas hasta 10 en primer grado: 8 lecciones en 3 semanas con objetos, dibujos, dominó y recta numérica, y los signos +, − e =.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Agrego y junto: el signo + | 1:add-within-10-models · G1-101 G1-105 | existing | French fr1-nombres-jusqu-a-10#1 | F3.SPC.10.G1.1 F3.SPC.10.G1.2 |
| 2 | Quito y cuento lo que queda: el signo − | 1:subtract-cross-out · G1-103 G1-104 | existing | French fr1-nombres-jusqu-a-10#2 | F3.SPC.10.G1.1 F3.SPC.10.G1.2 |
| 3 | Del dibujo a la operación | 1:write-the-equation · G1-444 | existing | Finnish fi1-ma-yhteen-vahennys-0-10#3 | F3.SPC.10.G1.2 |
| 4 | Sumas con dominó y con dibujos | 1:add-within-10-models #sumas-con-domin-y-con-dibujos · G1-110 G1-102 | existing | French fr1-nombres-jusqu-a-10#1 | F3.SPC.10.G1.1 F3.SPC.10.G1.2 |
| 5 | Salto adelante y salto atrás en la recta | 1:count-on-back-hops #salto-adelante-y-salto-atras-en · G1-118 G1-119 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.2 |
| 6 | El cero en las sumas y las restas | 1:add-within-10-models #el-cero-en-las-sumas-y · G1-673 | sibling | Finnish fi1-ma-yhteen-vahennys-0-10#4 | F3.SPC.10.G1.1 F3.SPC.10.G1.3 |
| 7 | Tres números, cuatro operaciones | 1:fact-families · G1-219 G1-113 | existing | English g1-add-subtract-within-10#4 | F3.SPC.10.G1.2 |
| 8 | ¿Qué número falta? | 1:missing-number-equations · G1-218 G1-115 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.1 |

#### Mis primeros problemas — `es1-mat-problemas-10` (5 lecciones, 2 semanas, oct–nov)

metaTitle: Problemas de suma y resta primer grado: actividades · metaDescription: Primeros problemas en primer grado: 5 lecciones en 2 semanas para escuchar una historia, dibujarla, decidir si se suma o se resta y contestar.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | ¿Qué pregunta puedo contestar contando? | 1:stories-for-number-sentences · G1-960 | sibling | added (page in de) | F3.SPC.10.G1.2 |
| 2 | Miro, cuento y resuelvo | 1:word-problems · G1-213 G1-240 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.2 F3.SPC.10.G1.1 |
| 3 | ¿Sumo o resto? | 1:word-problems #sumo-o-resto · G1-238 G1-239 | existing | English k-adding-and-taking-away-within-10#2 | F3.SPC.10.G1.2 F3.SPC.10.G1.1 |
| 4 | Dibujo el problema y lo resuelvo | 1:word-problems #dibujo-el-problema-y-lo-resuelvo · K-642 K-643 | existing | Finnish fik-ma-lisaa-ota-pois-jaa#2 | F3.SPC.10.G1.2 F3.SPC.10.G1.1 |
| 5 | Escojo la operación e invento un problema | 1:word-problems #escojo-la-operaci-n-e-invento · G1-512 G1-513 | workshop | added | F3.SPC.10.G1.2 |

#### Ayer, hoy, mañana y los siete días — `es1-mat-tiempo` (6 lecciones, 2 semanas, nov)

metaTitle: Días de la semana y calendario primer grado: fichas · metaDescription: Días y calendario en primer grado: 6 lecciones en 2 semanas para decir ayer, hoy y mañana, leer la semana y el mes y registrar lo que hacemos cada día.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Ayer, hoy y mañana | 1:days-months-seasons · G1-319 G1-322 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.15.G1.1 |
| 2 | El calendario del mes: siete días que se repiten | 2:calendar · G2-298 G2-312 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.15.G1.1 |
| 3 | La fecha de hoy | 2:calendar #la-fecha-de-hoy · G1-526 | workshop | added | F3.SPC.15.G1.1 |
| 4 | Nuestro horario de la semana | 1:days-months-seasons #nuestro-horario-de-la-semana · G1-527 | workshop | added | F3.SPC.15.G1.1 |
| 5 | La hora en punto | 1:time-read · G1-148 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.15.G1.1 |
| 6 | ¿Qué hora es cuando…? Mi día en orden | 1:time-read #que-hora-es-cuando-mi-d · G1-913 | sibling | added (page in fr) | F3.SPC.15.G1.1 |

#### La decena y los números hasta 20 — `es1-mat-decena-20` (8 lecciones, 3 semanas, nov–dic)

metaTitle: La decena y los números hasta 20: primer grado, fichas · metaDescription: La decena en primer grado: 8 lecciones en 3 semanas para agrupar de diez en diez, leer y escribir los números hasta 20 y reconocer pares e impares.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Diez unidades hacen una decena | 2:bundle-ten-ones · G2-206 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G1.2 F3.SPC.9.G1.3 |
| 2 | Del 11 al 19: una decena y unidades | 1:tens-and-ones · G1-564 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G1.2 |
| 3 | Lleno dos marcos de diez | K:teen-numbers · K-448 K-637 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G1.2 |
| 4 | Los números con letra hasta 20 | 1:number-words · G1-223 G1-227 | existing | Finnish fi1-ma-luvut-0-20#1 | F3.SPC.9.G1.2 |
| 5 | La recta numérica del 0 al 20 | 1:number-line-placement #la-recta-numerica-del-0-al · G1-275 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G1.2 F3.SPC.9.G1.3 |
| 6 | Cuento desde cualquier número | K:count-forward-missing · K-632 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G1.1 |
| 7 | ¿Pares o impares? Formo parejas | 1:odd-even-pairs · G1-370 G1-369 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G1.3 |
| 8 | En la fila: ¿cuántos hay antes que yo? | 1:ordinal-numbers #en-la-fila-cuantos-hay-antes · G1-905 | sibling | added (page in fr) | F3.SPC.9.G1.2 |

#### Líneas, figuras y cuerpos geométricos — `es1-mat-figuras-cuerpos` (8 lecciones, 3 semanas, dic–ene)

metaTitle: Figuras y cuerpos geométricos primer grado: actividades · metaDescription: Figuras y cuerpos geométricos en primer grado: 8 lecciones en 3 semanas con líneas rectas y curvas, lados, vértices, tangram, caras planas y bloques.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Líneas rectas y curvas, caras planas y curvas | 1:straight-curved-lines · es-math-1 | NEEDS | own Mexican page | F3.SPC.12.G1.1 |
| 2 | Reconozco las figuras por sus lados y vértices | 1:shape-attributes · G1-381 G1-383 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.13.G1.1 |
| 3 | Escribo los nombres de las figuras | 1:shape-attributes #escribo-los-nombres-de-las-figuras · G1-382 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.13.G1.1 |
| 4 | Figuras en la hoja de puntos | 1:shapes-on-dot-paper · G1-863 | sibling | English g1-shapes-measuring-graphs#1 | F3.SPC.13.G1.1 |
| 5 | Tangram: armo animales y objetos | 1:tangram-compose · G1-354 G1-355 | existing | French fr1-solides-suites-donnees#5 | F3.SPC.13.G1.1 |
| 6 | Cubo, prisma, esfera, cilindro, cono | 1:solids-and-their-faces · G1-914 | sibling | French fr1-solides-suites-donnees#1 | F3.SPC.12.G1.1 |
| 7 | Armo un cubo y una caja con sus caras | 1:build-cube-and-cuboid · G1-915 | sibling | French fr1-solides-suites-donnees#3 | F3.SPC.12.G1.1 |
| 8 | Construyo con cubos y copio el modelo | 1:build-from-a-model · G1-916 | sibling | French fr1-solides-suites-donnees#4 | F3.SPC.12.G1.1 |

#### Sumas hasta 20 con cálculo mental — `es1-mat-sumas-20` (8 lecciones, 2 semanas, ene–feb)

metaTitle: Sumas hasta 20 primer grado: estrategias y fichas · metaDescription: Sumas hasta 20 en primer grado: 8 lecciones en 2 semanas con dobles, casi dobles, el paso por la decena y tres estrategias para explicar y comparar.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Los dobles: 6 + 6, 7 + 7, 8 + 8 | 1:doubles-halves · G1-287 G1-296 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.3 |
| 2 | Casi dobles: 6 + 7 sale de 6 + 6 | 1:near-doubles · G1-449 | existing | Finnish fi1-ma-kymmenylitys#1 | F3.SPC.10.G1.3 |
| 3 | Primero llego a 10 y luego sigo | 1:fluency-within-20 · G1-439 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.3 |
| 4 | ¿Cómo calculas 7 + 8? Comparo estrategias | 1:fluency-within-20 #c-mo-calculas-7-8-comparo · G1-674 | sibling | added (page in fi, de) | F3.SPC.10.G1.3 |
| 5 | Cambio el orden: 3 + 9 y 9 + 3 | 1:fact-families #cambio-el-orden-3-9-y · G1-562 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.3 |
| 6 | Tres números: busco primero los amigos del 10 | 1:add-three-addends · G1-445 G1-112 | existing | French fr1-calculer-jusqu-a-20#2 | F3.SPC.10.G1.3 |
| 7 | Coloreo con sumas hasta 20 | K:fact-fluency-colour-code · K-269 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.3 |
| 8 | Practico las sumas hasta 20 | 1:fluency-within-20 #practico-las-sumas-hasta-20 · G1-216 G1-561 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.3 |

#### Restas hasta 20 con cálculo mental — `es1-mat-restas-20` (7 lecciones, 2 semanas, feb–mar)

metaTitle: Restas hasta 20 primer grado: estrategias y hojas de trabajo · metaDescription: Restas hasta 20 en primer grado: 7 lecciones en 2 semanas para quitar pasando por el 10, contar la diferencia, hallar mitades y comprobar con la suma.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Resto pasando por el 10 | 1:fluency-within-20 #resto-pasando-por-el-10 · G1-556 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.3 |
| 2 | Pienso en la suma para restar | 1:fact-families #pienso-en-la-suma-para-restar · G1-566 | existing | Finnish fi1-ma-kymmenalitus#1 | F3.SPC.10.G1.3 F3.SPC.10.G1.1 |
| 3 | La diferencia: cuento del 8 al 12 | 1:count-on-back-hops #la-diferencia-cuento-del-8-al · G1-677 | sibling | added (page in fi, sv) | F3.SPC.10.G1.1 F3.SPC.10.G1.3 |
| 4 | La mitad: reparto 12 entre dos | 1:doubles-halves #la-mitad-reparto-12-entre-dos · G1-288 G1-297 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.3 |
| 5 | Familias de operaciones hasta 20 | 1:fact-families #familias-de-operaciones-hasta-20 · G1-220 G1-222 | existing | Finnish fi1-ma-kymmenalitus#2 | F3.SPC.10.G1.1 |
| 6 | Encuentro el número que falta hasta 20 | 1:missing-number-equations #encuentro-el-n-mero-que-falta · G1-215 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.1 |
| 7 | Practico las restas hasta 20 | 1:fluency-within-20 #practico-las-restas-hasta-20 · G1-217 G1-428 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.3 |

#### Pregunto y registro: tablas y pictogramas — `es1-mat-datos` (4 lecciones, 1 semana, mar)

metaTitle: Pictogramas y tablas primer grado: fichas y planeación · metaDescription: Pictogramas y tablas en primer grado: 4 lecciones en una semana para clasificar, contar cada clase, preguntar al grupo y dibujar y leer un pictograma.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Clasifico en tres grupos | 1:sort-three-groups · G1-160 | existing | French fr1-solides-suites-donnees#6 | F3.SPC.16.G1.1 |
| 2 | De la tabla al pictograma | 1:picture-graphs-sort-count · G1-146 G1-141 | existing | Finnish fi1-ma-laskutarinat-ja-diagrammit#2 | F3.SPC.16.G1.1 |
| 3 | ¿Cuál tiene más? ¿Cuántos más? | 1:picture-graphs-sort-count #cual-tiene-mas-cuantos-mas · G1-142 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.16.G1.1 |
| 4 | Cuento y hago mi gráfica de dibujos | 1:picture-graphs-sort-count #cuento-y-hago-mi-grafica-de · G1-482 | workshop | added | F3.SPC.16.G1.1 |

#### Problemas: agregar, quitar, comparar, completar — `es1-mat-problemas-20` (7 lecciones, 3 semanas, mar–abr)

metaTitle: Problemas de suma y resta hasta 20: primer grado · metaDescription: Problemas hasta 20 en primer grado: 7 lecciones en 3 semanas para agregar, quitar, juntar, comparar y completar con dibujos, barras y operaciones.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | ¿Qué parte falta? | 1:word-problems #que-parte-falta · G1-567 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.1 F3.SPC.10.G1.2 |
| 2 | ¿Qué pasó? ¿Cuántos había antes? | 1:word-problems #que-pas-cuantos-hab-a-antes · G1-568 G1-569 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.1 F3.SPC.10.G1.2 |
| 3 | ¿Cuántos más? Problemas de comparar | 1:word-problems #cuantos-mas-problemas-de-comparar · G1-511 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.1 |
| 4 | El problema se vuelve una barra | 1:bar-model · G1-448 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.2 |
| 5 | Escribo la pregunta, dibujo y contesto | 1:word-problems #escribo-la-pregunta-dibujo-y-contesto · G1-571 G1-572 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.2 |
| 6 | Problemas con tres números | 1:add-three-addends #problemas-con-tres-n-meros · G1-570 | existing | French fr1-problemes#1 | F3.SPC.10.G1.2 |
| 7 | Primero esto, después aquello: dos operaciones | 1:two-step-word-problems · G1-908 | sibling | French fr1-problemes#2 | F3.SPC.10.G1.2 |

#### ¿Cuál es más largo? ¿Cuál pesa más? — `es1-mat-medir` (7 lecciones, 2 semanas, abr)

metaTitle: Medir longitud y masa primer grado: actividades · metaDescription: Medir en primer grado: 7 lecciones en 2 semanas para comparar largos con un listón, con las manos y con objetos, y pesos con las manos y la balanza.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Del más corto al más largo | 1:measure-length-units · G1-140 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.14.G1.1 |
| 2 | El listón mensajero: comparo sin mover las cosas | K:compare-with-a-strip · K-164 | sibling | French frk-longueurs-et-masses#6 | F3.SPC.14.G1.1 |
| 3 | Cuartas, pies y pasos: primero estimo | 1:measure-length-units #cuartas-pies-y-pasos-primero-estimo · G1-675 | sibling | added (page in de) | F3.SPC.14.G1.1 |
| 4 | Mido sin dejar huecos | 1:measure-length-units #mido-sin-dejar-huecos · G1-139 G1-574 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.14.G1.1 |
| 5 | El mismo lápiz, dos números diferentes | 1:units-give-different-numbers · G1-676 | sibling | added (page in sv) | F3.SPC.14.G1.1 |
| 6 | Lo cargo y digo cuál pesa más | K:heavy-light · K-165 | sibling | French frk-longueurs-et-masses#8 | F3.SPC.14.G1.2 |
| 7 | La balanza lo comprueba | 1:compare-weights · G1-911 | sibling | French fr1-longueurs-et-heures#2 | F3.SPC.14.G1.2 |

#### Las monedas: cuento y pago — `es1-mat-dinero` (5 lecciones, 1 semana, abr–may)

metaTitle: Monedas mexicanas primer grado: fichas para imprimir · metaDescription: Monedas mexicanas en primer grado: 5 lecciones en una semana para reconocer monedas de $1, $2, $5 y $10, juntar un precio de varias formas y dar cambio.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Reconozco las monedas y las cuento | 1:coins · G1-228 G1-231 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.2 |
| 2 | ¿Qué monedero tiene más dinero? | 1:coins #que-monedero-tiene-mas-dinero · G1-232 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.2 |
| 3 | Vale lo mismo: cambio monedas | 1:coins #vale-lo-mismo-cambio-monedas · G1-921 | sibling | added (page in fr) | F3.SPC.10.G1.2 |
| 4 | Pago de varias formas y recibo cambio | 1:change-money · G1-912 | sibling | French fr1-monnaie#1 | F3.SPC.10.G1.2 |
| 5 | La kermés de la escuela: compro y me dan cambio | 2:shopping-money · G1-671 | sibling | added (page in fi, de) | F3.SPC.10.G1.2 |

#### Los números hasta 100 — `es1-mat-numeros-100` (8 lecciones, 3 semanas, may)

metaTitle: Números hasta 100 primer grado: decenas y unidades, fichas · metaDescription: Los números hasta 100 en primer grado: 8 lecciones en 3 semanas con decenas y unidades, la tabla del 100, conteo de 2 en 2, 5 en 5 y 10 en 10.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | La tabla del 100: descubro regularidades | 1:hundreds-chart · K-633 G1-129 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G1.3 |
| 2 | Cuento por decenas: 10, 20, 30 | 1:tens-and-ones #cuento-por-decenas-10-20-30 · G1-563 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G1.2 F3.SPC.9.G1.3 |
| 3 | Hago paquetes de diez | 1:tens-and-ones #hago-paquetes-de-diez · G1-904 | sibling | added (page in fr) | F3.SPC.9.G1.2 |
| 4 | Decenas y unidades | 1:tens-and-ones #decenas-y-unidades · G1-120 G1-121 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G1.2 |
| 5 | Treinta, cuarenta, cincuenta: con letra | 1:number-words #treinta-cuarenta-cincuenta-con-letra · G1-224 G1-226 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G1.2 |
| 6 | 1 más, 1 menos, 10 más, 10 menos | 1:one-ten-more-less · G1-131 G1-132 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G1.3 |
| 7 | Cuento de 2 en 2, de 5 en 5 y de 10 en 10 | 1:skip-counting · G1-125 G1-124 G1-123 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G1.3 |
| 8 | El número del día | 1:number-of-the-day · G1-257 G1-255 | existing | French fr1-nombres-jusqu-a-20#1 | F3.SPC.9.G1.2 |

#### Sumo y resto decenas y unidades — `es1-mat-calculo-100` (5 lecciones, 2 semanas, jun)

metaTitle: Cálculo mental hasta 100 primer grado: hojas de trabajo · metaDescription: Cálculo con decenas en primer grado: 5 lecciones en 2 semanas para sumar y restar decenas y unidades con material, tabla del 100 y recta vacía.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Sumo y resto decenas completas | 1:mental-math-to-100 · G1-558 G1-565 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.2 |
| 2 | Sumo y resto unidades | 1:mental-math-to-100 #sumo-y-resto-unidades · G1-559 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.2 |
| 3 | Saltos en la recta vacía | 1:open-number-line · G1-438 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G1.2 |
| 4 | Sumo 9: más 10, menos 1 | 1:mental-math-to-100 #sumo-9-mas-10-menos-1 · G1-906 | sibling | added (page in fr) | F3.SPC.10.G1.3 F3.SPC.9.G1.3 |
| 5 | Resto de una decena completa: 50 − 6 | 1:mental-math-to-100 #resto-de-una-decena-completa-50 · G1-907 | sibling | added (page in fr) | F3.SPC.10.G1.2 |

#### Contamos hasta 120 — `es1-mat-hasta-120` (5 lecciones, 2 semanas, jun–jul)

metaTitle: Contar hasta 120 y series numéricas primer grado: fichas · metaDescription: Contar hasta 120 en primer grado: 5 lecciones en 2 semanas para decir la serie de ida y de vuelta, pasar el 100 y descubrir la regla de una sucesión.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Cuento hasta 120, de ida y de vuelta | 1:count-on-back-to-120 · G1-866 | sibling | English g1-hundreds-chart-skip-counting#1 | F3.SPC.9.G1.1 |
| 2 | El cuadro del 91 al 120 | 1:hundreds-chart #el-cuadro-del-91-al-120 · G1-434 | workshop | added | F3.SPC.9.G1.1 F3.SPC.9.G1.3 |
| 3 | La recta del 0 al 120 | 1:skip-counting #la-recta-del-0-al-120 · G1-281 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G1.3 |
| 4 | Sucesiones: descubro la regla | 1:patterns-missing · G1-155 G1-483 | workshop | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G1.3 |
| 5 | Los amigos del 20: repaso | K:number-bonds-20 · K-275 | existing | French fr1-calculer-jusqu-a-20#1 | F3.SPC.10.G1.3 |

#### Pistas, laberintos y códigos secretos — `es1-raz-pistas` (5 lecciones, 1 semana, dic)

metaTitle: Acertijos y juegos de lógica primer grado: fichas · metaDescription: Juegos de lógica en primer grado: 5 lecciones en una semana con diferencias que se cuentan, laberintos, sudokus de dibujos, pistas y un código secreto.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | ¿Cuántas diferencias hay? | 1:find-the-differences · G1-413 G1-415 | existing | French fr1-enquetes-logiques#1 | F3.SPC.9.G1.2 |
| 2 | El camino más corto | 1:mazes · G1-422 G1-423 | existing | French fr2-indices-et-raisons#2 | F3.SPC.14.G1.1 |
| 3 | Sudoku de dibujos | 1:picture-sudoku · G1-158 G1-471 | workshop | English g1-detective-thinking#5 | F3.SPC.16.G1.1 |
| 4 | Leo las pistas: ¿quién es? | 1:logic-picture-clues · G1-349 | existing | French fr1-enquetes-logiques#5 | F3.SPC.16.G1.1 |
| 5 | Código secreto: los números son letras | 1:secret-code · G1-540 G1-542 | workshop | added | F3.SPC.9.G1.2 |

### Segundo grado

#### Repaso los números hasta 100 — `es2-mat-numeros-100` (7 lecciones, 2 semanas, ago–sep)

metaTitle: Números hasta 100 segundo grado: repaso y fichas · metaDescription: Repaso de números hasta 100 en segundo grado: 7 lecciones en 2 semanas con decenas, tabla del 100, pares e impares, recta y los signos <, > e =.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Agrupo de diez en diez | 2:bundle-ten-ones #agrupo-de-diez-en-diez · G1-560 G2-404 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G2.2 |
| 2 | Saltos en la tabla del 100 | 2:hundreds-chart-moves · G2-321 G2-322 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G2.2 |
| 3 | ¿Cuántos saltos hay de 34 a 57? | 2:hundreds-chart-moves #cuantos-saltos-hay-de-34-a · G2-323 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G2.2 F3.SPC.10.G2.4 |
| 4 | Los signos < y >: ¿cuál es mayor? | 1:compare-order-two-digit #los-signos-y-cual-es-mayor · G1-137 G1-114 | existing | French fr1-nombres-jusqu-a-100#1 | F3.SPC.9.G2.3 |
| 5 | El signo =: los dos lados valen lo mismo | 1:true-false-equations · G1-453 | workshop | added | F3.SPC.9.G2.3 |
| 6 | Pares e impares: miro las unidades | 2:odd-even · G2-351 G2-352 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G2.2 |
| 7 | Una recta que no empieza en 0 | 2:number-line-not-from-zero · G2-305 G2-310 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G2.2 |

#### Los doce meses y el calendario — `es2-mat-calendario` (6 lecciones, 2 semanas, sep)

metaTitle: Meses del año y calendario segundo grado: actividades · metaDescription: Los meses del año en segundo grado: 6 lecciones en 2 semanas para ordenar los doce meses, leer el calendario y registrar fechas del grupo todo el año.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Los doce meses en orden | 1:days-months-seasons #los-doce-meses-en-orden · G1-320 G1-321 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.15.G2.1 |
| 2 | La rueda del año: meses y estaciones | 1:days-months-seasons~season-wheel · G1-323 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.15.G2.1 |
| 3 | Leo el calendario del mes | 2:calendar #leo-el-calendario-del-mes · G2-277 G2-296 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.15.G2.1 |
| 4 | Las fechas de nuestro grupo | 2:calendar #las-fechas-de-nuestro-grupo · G1-086 | sibling | added (page in fr) | F3.SPC.15.G2.1 |
| 5 | Un mes muy ocupado | 2:calendar #un-mes-muy-ocupado · G2-297 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.15.G2.1 |
| 6 | ¿En qué mes cumplimos años? | 2:calendar #en-que-mes-cumplimos-a-os · G1-525 | workshop | added | F3.SPC.15.G2.1 F3.SPC.16.G2.1 |

#### Cálculo mental hasta 100 — `es2-mat-calculo-mental` (7 lecciones, 3 semanas, sep–oct)

metaTitle: Cálculo mental segundo grado: estrategias y ejercicios · metaDescription: Cálculo mental en segundo grado: 7 lecciones en 3 semanas para sumar y restar de cabeza hasta 100, explicar la estrategia y comprobar el resultado.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | La tabla de sumar, de ida y de vuelta | 2:addition-tables-both-ways · G2-168 | sibling | French fr2-tables-addition#1 | F3.SPC.10.G2.4 |
| 2 | Sumo pasando por la decena: 28 + 5 | 1:mental-math-to-100 #sumo-pasando-por-la-decena-28 · G1-557 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G2.4 |
| 3 | Sumo decenas y unidades: 34 + 25 | 1:mental-math-to-100 #sumo-decenas-y-unidades-34-25 · G2-504 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G2.4 |
| 4 | Sumo y resto en la recta vacía | 1:open-number-line #sumo-y-resto-en-la-recta · G2-500 G2-501 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G2.4 F3.SPC.10.G2.2 |
| 5 | Sumo 9, 19 y 29; resto 9 | 2:add-9-19-29 · G2-157 | sibling | French fr2-additionner-soustraire-100#1 | F3.SPC.10.G2.4 |
| 6 | Tu estrategia y la mía: 47 + 28 | 2:explain-strategies · G2-635 | sibling | added (page in de) | F3.SPC.10.G2.4 |
| 7 | Los amigos del 100 | 1:bonds-to-100 · G1-440 | workshop | Finnish fi2-ma-paassalasku-0-100#1 | F3.SPC.10.G2.4 |

#### Problemas hasta 100: pregunta, operación, respuesta — `es2-mat-problemas-100` (7 lecciones, 2 semanas, oct)

metaTitle: Problemas de suma y resta segundo grado: fichas · metaDescription: Problemas hasta 100 en segundo grado: 7 lecciones en 2 semanas para hallar el dato que falta, comparar, hacer dos pasos e inventar preguntas.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Pregunta, operación y respuesta | 2:two-step-word-problems · G2-506 | existing | Finnish fi2-ma-sanalliset-tehtavat#2 | F3.SPC.10.G2.3 F3.SPC.10.G2.4 |
| 2 | ¿Cuántos había al principio? | 2:two-step-word-problems #cuantos-hab-a-al-principio · G2-510 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G2.3 |
| 3 | ¿Qué falta: el inicio, el cambio o el final? | 2:missing-number-anywhere · G2-843 | sibling | English g2-story-problems-within-100#1 | F3.SPC.10.G2.3 F3.SPC.10.G2.4 |
| 4 | ¿Cuántos más que…? Dos barras | 2:two-step-word-problems #cuantos-mas-que-dos-barras · G2-512 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G2.3 |
| 5 | Dibujo una barra para entender | 2:two-step-word-problems #dibujo-una-barra-para-entender · G2-509 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G2.3 |
| 6 | ¿Qué puedo calcular? Invento la pregunta | 2:ask-and-write-story-problems · G2-961 | sibling | added (page in fi, de, sv) | F3.SPC.10.G2.3 |
| 7 | Problemas de dos pasos | 2:two-step-word-problems #problemas-de-dos-pasos · G2-489 G2-511 | existing | Finnish fi2-ma-sanalliset-tehtavat#1 | F3.SPC.10.G2.3 |

#### Centenas, decenas y unidades — `es2-mat-centenas` (7 lecciones, 3 semanas, nov)

metaTitle: Centenas, decenas y unidades segundo grado: fichas · metaDescription: Centenas, decenas y unidades en segundo grado: 7 lecciones en 3 semanas para formar, leer, escribir y descomponer números de tres cifras.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Las centenas: del 100 al 900 | 2:read-build-3-digit · G2-756 | sibling | added (page in en) | F3.SPC.9.G2.2 |
| 2 | Leo los bloques y escribo el número | 2:read-build-3-digit #leo-los-bloques-y-escribo-el · G2-222 G2-227 G2-224 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G2.2 |
| 3 | ¿Cuántas centenas, decenas y unidades? | 2:expanded-form-digit-value · G2-223 | existing | Finnish fi2-ma-luvut-0-1000#1 | F3.SPC.9.G2.2 |
| 4 | Detective de dígitos: ¿cuánto vale el 4? | 2:expanded-form-digit-value #detective-de-d-gitos-cuanto-vale · G2-225 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G2.2 |
| 5 | Compongo y descompongo: 134 = 100 + 30 + 4 | 2:expanded-form-digit-value #compongo-y-descompongo-134-100-30 · G2-401 | existing | Finnish fi2-ma-luvut-0-1000#1 | F3.SPC.9.G2.2 F3.SPC.10.G2.1 |
| 6 | Una colección grande: cajas, bolsas y sueltas | 2:read-build-3-digit #una-colecci-n-grande-cajas-bolsas · G2-151 | sibling | added (page in fr) | F3.SPC.9.G2.2 |
| 7 | Del 101 al 999 con letra | 2:expanded-form-digit-value #del-101-al-999-con-letra · G2-491 | workshop | added | F3.SPC.9.G2.2 |

#### Cuento y comparo hasta 1,000 — `es2-mat-hasta-1000` (8 lecciones, 3 semanas, nov–dic)

metaTitle: Números hasta 1000 segundo grado: contar y comparar · metaDescription: Los números hasta 1,000 en segundo grado: 8 lecciones en 3 semanas para decir la serie de ida y vuelta, comparar con <, > e = y ordenar cantidades.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Digo la serie de 1 en 1 hasta 1,000 | 2:chart-within-1000 · G2-394 | workshop | added | F3.SPC.9.G2.1 F3.SPC.9.G2.2 |
| 2 | 100 más, 100 menos | 2:hundred-more-less · G2-226 | existing | French fr2-calcul-pose-1000#1 | F3.SPC.9.G2.1 F3.SPC.9.G2.2 |
| 3 | Cuento de 5 en 5 y de 10 en 10 | 2:skip-count-5-10-100 · G2-304 G2-314 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.9.G2.1 |
| 4 | Duelo de números de tres cifras | 2:compare-order-3-digit · G2-219 | existing | French fr2-nombres-jusqu-a-1000#1 | F3.SPC.9.G2.3 |
| 5 | ¿Qué posición decide? | 2:compare-order-3-digit #que-posici-n-decide · G2-399 | workshop | added | F3.SPC.9.G2.3 |
| 6 | Ordeno números y formo el mayor | 2:compare-order-3-digit #ordeno-n-meros-y-formo-el · G2-220 G2-398 | workshop | French fr2-nombres-jusqu-a-1000#1 | F3.SPC.9.G2.3 |
| 7 | Mayor o menor en la recta vacía | 2:greater-less-open-number-line · G2-840 | sibling | English g2-place-value-to-1000#2 | F3.SPC.9.G2.3 F3.SPC.9.G2.2 |
| 8 | ¿Quién soy? Adivinanzas de números | 2:expanded-form-digit-value #quien-soy-adivinanzas-de-n-meros · G2-405 | workshop | added | F3.SPC.9.G2.2 |

#### La suma en columnas: llevo una decena — `es2-mat-suma-llevar` (6 lecciones, 3 semanas, ene)

metaTitle: Sumas llevando segundo grado: ejercicios para imprimir · metaDescription: Sumas llevando en segundo grado: 6 lecciones en 3 semanas para agrupar con material, escribir la suma en columnas, llevar 1 y resolver problemas.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Con diez unidades formo una decena | 2:add-with-blocks · G1-573 | existing | Finnish fi2-ma-paassalasku-0-100#2 | F3.SPC.10.G2.3 |
| 2 | Sumas en columnas sin llevar | 2:column-method · G2-255 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G2.3 |
| 3 | ¿Dónde escribo la decena que llevo? | 1:column-addition-with-a-carry · G1-923 | sibling | French fr1-calculer-jusqu-a-100#1 | F3.SPC.10.G2.3 |
| 4 | Practico las sumas llevando | 3:column-regrouping · G3-359 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G2.3 |
| 5 | Tres sumandos en columnas | 2:column-method #tres-sumandos-en-columnas · G2-514 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G2.3 |
| 6 | Problemas que se resuelven con una suma | 2:story-problems-within-1000 · G2-842 | sibling | English g2-add-subtract-within-1000#2 | F3.SPC.10.G2.3 |

#### Avanzo y retrocedo hasta 1,000 — `es2-mat-recta-mil` (5 lecciones, 2 semanas, feb)

metaTitle: Recta numérica segundo grado: sumar y restar hasta 1000 · metaDescription: Sumar y restar hasta 1,000 en segundo grado: 5 lecciones en 2 semanas con bloques, saltos en la recta numérica y muchas expresiones para un número.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Sumo los bloques | 2:add-with-blocks #sumo-los-bloques · G2-203 | existing | Finnish fi2-ma-paassalasku-0-100#2 | F3.SPC.10.G2.1 |
| 2 | Quito los bloques | 2:subtract-with-blocks · G2-205 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G2.1 |
| 3 | La rana en la recta: avanzo y retrocedo | 2:jumps-on-the-line-to-1000 · es-math-2 | NEEDS | own Mexican page | F3.SPC.10.G2.2 |
| 4 | Un número, muchas expresiones: 450 = 500 − 50 | 2:many-expressions-for-a-number · es-math-3 | NEEDS | own Mexican page | F3.SPC.10.G2.1 |
| 5 | Cuentas que se parecen: ¿qué descubres? | 2:operative-packets · G2-960 | sibling | added (page in de) | F3.SPC.10.G2.4 |

#### La multiplicación: grupos iguales y arreglos — `es2-mat-multiplicar` (7 lecciones, 3 semanas, feb–mar)

metaTitle: La multiplicación segundo grado: planeación y fichas · metaDescription: La multiplicación en segundo grado: 7 lecciones en 3 semanas con grupos iguales, sumas repetidas, filas y columnas y el signo × que se lee «por».

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Cuento de 3 en 3 y de 4 en 4 | 2:skip-count-3-4 · G2-207 G2-208 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.11.G2.1 |
| 2 | Sumo lo mismo muchas veces | 2:equal-groups-times · G2-209 | existing | French fr2-multiplication#1 | F3.SPC.11.G2.1 |
| 3 | De la suma repetida al signo × | 2:equal-groups-times #de-la-suma-repetida-al-signo · G2-210 G2-213 | existing | French fr2-multiplication#1 | F3.SPC.11.G2.1 |
| 4 | ¿Suma o multiplicación? | 2:add-or-multiply · es-math-4 | NEEDS | own Mexican page | F3.SPC.11.G2.2 |
| 5 | Filas y columnas | 2:arrays · G2-211 G2-212 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.11.G2.1 |
| 6 | Rectángulos de cuadritos: ¿cuántos hay? | 2:arrays #rectangulos-de-cuadritos-cuantos-hay · G2-515 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.11.G2.1 |
| 7 | Problemas de grupos iguales | 1:equal-group-stories · G1-922 | sibling | French fr1-problemes#3 | F3.SPC.11.G2.1 |

#### Las primeras tablas: 2, 5 y 10 — `es2-mat-tablas` (6 lecciones, 2 semanas, mar)

metaTitle: Tablas de multiplicar segundo grado: tablas del 2, 5 y 10 · metaDescription: Las tablas del 2, 5 y 10 en segundo grado: 6 lecciones en 2 semanas para descubrir patrones y hallar otras multiplicaciones a partir de las que ya sé.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Saltos iguales en la recta | 3:mult-number-line · G3-308 | existing | French fr3-tables-multiplication#1 | F3.SPC.11.G2.1 F3.SPC.11.G2.3 |
| 2 | La tabla del 2: los dobles | 3:times-tables · G3-364 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.11.G2.3 |
| 3 | Las tablas del 5 y del 10 | 3:times-tables #las-tablas-del-5-y-del · G3-365 G3-366 | existing | English g3-division#3 | F3.SPC.11.G2.3 |
| 4 | De una multiplicación que sé saco otra | 2:times-table-strategies · G2-972 | sibling | added (page in de) | F3.SPC.11.G2.3 |
| 5 | Tablas revueltas: 1, 2, 3, 4, 5 y 10 | 2:tables-1-to-5-and-10-mixed · G2-145 | sibling | Finnish fi2-ma-kertotaulut-3-ja-4#2 | F3.SPC.11.G2.3 |
| 6 | Sumandos, suma, diferencia, factores, producto | 2:math-vocabulary · G2-973 | sibling | Finnish fi2-ma-kertotaulut-3-ja-4#1 | F3.SPC.11.G2.1 |

#### Reparto por igual y hago grupos — `es2-mat-repartos` (4 lecciones, 1 semana, abr)

metaTitle: Repartos segundo grado: problemas y fichas de división · metaDescription: Repartos en segundo grado: 4 lecciones en una semana para repartir por igual, hacer grupos y resolver problemas con dibujos, sumas y multiplicaciones.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Reparto por igual: uno para ti, uno para mí | 2:share-and-group · G2-216 K-639 | existing | Finnish fi2-ma-jakolasku#1 | F3.SPC.11.G2.4 |
| 2 | ¿Cuántos grupos puedo hacer? | 2:share-and-group #cuantos-grupos-puedo-hacer · G2-217 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.11.G2.4 |
| 3 | Problemas de repartir | 3:muldiv-word-problems · G3-372 | existing | French fr3-problemes-donnees#2 | F3.SPC.11.G2.4 |
| 4 | ¿Sumo, resto, multiplico o reparto? | 2:choose-the-operation · G2-146 | sibling | Finnish fi2-ma-jakolasku#4 | F3.SPC.11.G2.4 F3.SPC.11.G2.2 |

#### La tiendita: precios, pago y cambio — `es2-mat-dinero` (6 lecciones, 2 semanas, abr–may)

metaTitle: Problemas con dinero segundo grado: la tiendita, fichas · metaDescription: Problemas con dinero en segundo grado: 6 lecciones en 2 semanas para sumar precios, pagar exacto, calcular el cambio y llevar la cuenta de un ahorro.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Pago el precio exacto | 2:shopping-money #pago-el-precio-exacto · G2-472 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G2.3 F3.SPC.10.G2.4 |
| 2 | ¿Cuánto es todo? Sumo los precios | 2:shopping-money #cuanto-es-todo-sumo-los-precios · G2-291 G2-292 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G2.3 |
| 3 | ¿Cuánto me dan de cambio? | 2:shopping-money #cuanto-me-dan-de-cambio · G2-293 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G2.4 |
| 4 | ¿Me alcanza? ¿Cuánto más cuesta? | 2:shopping-money #me-alcanza-cuanto-mas-cuesta · G2-294 G2-295 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.10.G2.4 |
| 5 | Pago con billetes en el mercado | 2:shopping-money #pago-con-billetes-en-el-mercado · G2-631 | sibling | added (page in fi, sv) | F3.SPC.10.G2.3 F3.SPC.10.G2.4 |
| 6 | Mi alcancía: guardo y saco dinero | 2:saving-deposits-withdrawals · G2-848 | sibling | added (page in en) | F3.SPC.10.G2.3 F3.SPC.10.G2.4 |

#### Cuerpos geométricos: caras planas y curvas — `es2-mat-cuerpos` (6 lecciones, 2 semanas, may)

metaTitle: Cuerpos geométricos segundo grado: actividades · metaDescription: Cuerpos geométricos en segundo grado: 6 lecciones en 2 semanas para reconocerlos en objetos, contar y comparar sus caras, clasificarlos y construirlos.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Cuerpos geométricos a mi alrededor | 2:solids-in-real-life · G2-243 K-644 | existing | French fr2-figures-solides#4 | F3.SPC.12.G2.1 |
| 2 | ¿Figura o cuerpo? | 2:flat-or-solid · G2-244 | existing | French frk-solides-assemblages#1 | F3.SPC.12.G2.1 |
| 3 | ¿Cuántas caras planas tiene? | 2:3d-faces-edges-vertices · G2-242 | existing | French fr1-solides-suites-donnees#2 | F3.SPC.12.G2.1 |
| 4 | El cubo y el prisma: ¿qué tienen igual? | 2:cube-and-cuboid-compared · G2-938 | sibling | added (page in de) | F3.SPC.12.G2.1 |
| 5 | Construyo con cubos y leo el plano | 2:cube-buildings-plans · G2-967 | sibling | French fr2-figures-solides#8 | F3.SPC.12.G2.1 |
| 6 | Recorto y armo un dado | 2:3d-faces-edges-vertices #recorto-y-armo-un-dado · G2-478 | workshop | added | F3.SPC.12.G2.1 |

#### Polígonos, tangram y geoplano — `es2-mat-poligonos` (7 lecciones, 2 semanas, may–jun)

metaTitle: Polígonos segundo grado: lados, vértices y tangram · metaDescription: Polígonos en segundo grado: 7 lecciones en 2 semanas para clasificar figuras por sus lados, trazarlas en retículas y armar composiciones con tangram.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Clasifico figuras por el número de lados | 2:2d-attributes · G2-241 | existing | French fr2-figures-solides#1 | F3.SPC.13.G2.2 |
| 2 | ¿Qué polígono soy? Pistas de lados y vértices | 2:shapes-from-clues · G2-844 | sibling | English g2-shapes-solids-symmetry#2 | F3.SPC.13.G2.2 |
| 3 | Polígonos en la hoja cuadriculada | 2:draw-shapes-on-grid · G2-964 | sibling | Finnish fi2-ma-kappaleet-ja-kuviot#4 | F3.SPC.13.G2.2 |
| 4 | El geoplano de papel: copio y termino figuras | 1:shapes-on-dot-paper #el-geoplano-de-papel-copio-y · G1-918 | sibling | French fr1-espace-figures-planes#5 | F3.SPC.13.G2.1 F3.SPC.13.G2.2 |
| 5 | Junto figuras y las corto | 2:compose-decompose-shapes · G2-845 | sibling | English g2-shapes-solids-symmetry#3 | F3.SPC.13.G2.1 |
| 6 | Tangram: ¿igual o girado? | 2:tangram-orientation · G2-347 | existing | French fr2-figures-solides#9 | F3.SPC.13.G2.1 |
| 7 | ¿Qué figura puedo armar con estas piezas? | 1:tangram-compose #que-figura-puedo-armar-con-estas · G1-489 | workshop | added | F3.SPC.13.G2.1 |

#### Medimos con clips, tazas y corcholatas — `es2-mat-medir` (5 lecciones, 2 semanas, jun)

metaTitle: Longitud, capacidad y masa segundo grado: actividades · metaDescription: Medir en segundo grado: 5 lecciones en 2 semanas para estimar, medir y comparar longitud, capacidad y masa con cuartas, clips, tazas y corcholatas.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | El mismo listón, dos unidades | 1:measure-length-units #el-mismo-list-n-dos-unidades · G2-517 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F3.SPC.14.G2.1 |
| 2 | ¿Por qué salen números diferentes? | 1:units-give-different-numbers #por-que-salen-n-meros-diferentes · G1-862 | sibling | added (page in en) | F3.SPC.14.G2.1 |
| 3 | Cuartas y pies: ventajas y problemas | 2:body-measures-and-centimetres · G2-939 | sibling | added (page in de) | F3.SPC.14.G2.1 |
| 4 | Pongo los largos en la recta numérica | 2:lengths-on-the-number-line · es-math-5 | NEEDS | own Mexican page | F3.SPC.14.G2.1 |
| 5 | ¿Cuántas tazas, cuántas corcholatas? | 2:cups-and-bottle-caps · es-math-6 | NEEDS | own Mexican page | F3.SPC.14.G2.2 |

#### Preguntas con datos: tablas y pictogramas — `es2-mat-datos` (4 lecciones, 1 semana, jun–jul)

metaTitle: Tablas y pictogramas segundo grado: fichas de datos · metaDescription: Tablas y pictogramas en segundo grado: 4 lecciones en una semana para preguntar, contar con rayitas, organizar los datos en una tabla y contar qué dicen.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Cada dibujo vale 2 | 2:scaled-pictograph · G2-238 | existing | French fr2-donnees-quadrillages#1 | F3.SPC.16.G2.1 |
| 2 | La tabla: fila, columna y mi pregunta | 2:chart-words-and-own-questions · G2-940 | sibling | Finnish fi2-ma-taulukot-ja-diagrammit#1 | F3.SPC.16.G2.1 |
| 3 | ¿Lo dice el pictograma? | 2:what-the-graph-tells · G2-847 | sibling | English g2-graphs-and-grids#4 | F3.SPC.16.G2.1 |
| 4 | Nuestra encuesta de principio a fin | 2:what-the-graph-tells #nuestra-encuesta-de-principio-a-fin · G2-971 | sibling | Finnish fi2-ma-taulukot-ja-diagrammit#2 | F3.SPC.16.G2.1 |

#### Pruebo, reviso y explico — `es2-raz-pruebo` (5 lecciones, 1 semana, dic)

metaTitle: Retos matemáticos segundo grado: acertijos y lógica · metaDescription: Retos matemáticos en segundo grado: 5 lecciones en una semana para hallar diferencias, usar pistas, buscar todas las maneras y probar hasta que salga.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Diez diferencias en el jardín | 2:find-differences · G2-388 G2-389 | existing | French fr2-indices-et-raisons#1 | F3.SPC.9.G2.2 |
| 2 | Tres pistas, una respuesta | 2:logic-grid · G2-319 | existing | French fr2-indices-et-raisons#4 | F3.SPC.16.G2.1 |
| 3 | Sí, no, o: pistas más difíciles | 2:logic-grid #s-no-o-pistas-mas-dif · G2-344 G2-345 | existing | French fr3-atelier-logique#1 | F3.SPC.16.G2.1 |
| 4 | Aguas y tortas: busco todas las maneras | 2:find-all-combinations · G2-943 | sibling | added (page in fi, de, sv) | F3.SPC.11.G2.1 |
| 5 | Pruebo, reviso y corrijo | 2:guess-and-check · G2-002 | sibling | added (page in fi, sv) | F3.SPC.10.G2.3 |

### Tercer grado

#### Repaso los números hasta 1,000 — `es3-mat-numeros-1000` (6 lecciones, 2 semanas, ago–sep)

metaTitle: Números hasta 1000 tercer grado: repaso y fichas · metaDescription: Repaso de números hasta 1,000 en tercer grado: 6 lecciones en 2 semanas con decenas y centenas, orden, números ordinales y cálculo mental.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Leo y escribo números hasta 1,000 | 3:represent-numbers-to-1000 · G3-283 | sibling | Finnish fi3-ma-luvut-0-1000-pyoristaminen#2 | F4.SPC.11.G3.3 |
| 2 | 1,000 = 10 centenas = 100 decenas | 3:thousand-bundled · G3-282 | sibling | Finnish fi3-ma-luvut-0-1000-pyoristaminen#1 | F4.SPC.11.G3.3 |
| 3 | Mayor que, menor que, entre | 2:compare-order-3-digit #mayor-que-menor-que-entre · G2-152 | sibling | French fr2-nombres-jusqu-a-1000#2 | F4.SPC.11.G3.3 |
| 4 | Del primero al décimo: ¿en qué lugar va? | 1:ordinal-numbers #del-primero-al-decimo-en-que · G1-316 G1-317 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.11.G3.2 |
| 5 | Sumo y resto decenas y centenas de cabeza | 3:mental-math-hundreds-tens · G3-633 | sibling | added (page in fi, de) | F4.SPC.12.G3.3 |
| 6 | Descubro la regla de la sucesión | 3:arithmetic-patterns · G3-326 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.11.G3.3 |

#### La suma de tres cifras — `es3-mat-suma` (6 lecciones, 2 semanas, sep)

metaTitle: Sumas de tres cifras tercer grado: llevando, fichas · metaDescription: Sumas de tres cifras en tercer grado: 6 lecciones en 2 semanas para estimar, sumar en columnas llevando, explicar cada paso y hallar el error.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Sumas de tres cifras sin llevar | 2:column-method #sumas-de-tres-cifras-sin-llevar · G2-258 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.12.G3.1 |
| 2 | Sumas de tres cifras llevando | 3:column-regrouping #sumas-de-tres-cifras-llevando · G3-361 | existing | Finnish fi3-ma-yhteenlasku-allekkain#1 | F4.SPC.12.G3.1 |
| 3 | Explico cada paso y busco el error | 3:explain-written-addition · G3-291 | sibling | Finnish fi3-ma-yhteenlasku-allekkain#2 | F4.SPC.12.G3.1 |
| 4 | Primero estimo la suma | 3:estimate-by-rounding · G3-389 | existing | Finnish fi3-ma-yhteenlasku-allekkain#3 | F4.SPC.12.G3.3 |
| 5 | Sumo por partes: centenas, decenas, unidades | 3:add-sub-by-place-value · G3-649 | sibling | added (page in sv) | F4.SPC.12.G3.3 |
| 6 | ¿Es razonable el resultado? | 3:estimate-by-rounding #es-razonable-el-resultado · G3-648 | sibling | added (page in sv) | F4.SPC.12.G3.3 F4.SPC.12.G3.1 |

#### La resta: desagrupo y compruebo — `es3-mat-resta` (8 lecciones, 3 semanas, oct)

metaTitle: Restas de tres cifras tercer grado: ejercicios y fichas · metaDescription: Restas de tres cifras en tercer grado: 8 lecciones en 3 semanas para desagrupar con material, restar en columnas, vencer los ceros y comprobar.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Desagrupo una decena con bloques | 2:subtract-with-blocks #desagrupo-una-decena-con-bloques · G2-513 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.12.G3.2 |
| 2 | La resta en columnas, sin desagrupar | 2:column-method #la-resta-en-columnas-sin-desagrupar · G2-256 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.12.G3.2 |
| 3 | Restas desagrupando | 3:column-regrouping #restas-desagrupando · G3-360 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.12.G3.2 |
| 4 | Restas de tres cifras con transformación | 2:column-method #restas-de-tres-cifras-con-transformaci · G2-502 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.12.G3.2 |
| 5 | Cuando hay ceros: 500 − 236 | 3:column-regrouping #cuando-hay-ceros-500-236 · G3-362 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.12.G3.2 |
| 6 | ¿Quito o completo? Dos caminos para restar | 1:open-number-line #quito-o-completo-dos-caminos-para · G3-634 | sibling | added (page in de) | F4.SPC.12.G3.3 |
| 7 | Compruebo con la operación contraria | 3:check-results · G3-292 | sibling | Finnish fi3-ma-vahennyslasku-allekkain#1 | F4.SPC.12.G3.2 F4.SPC.12.G3.3 |
| 8 | Sumas y restas revueltas | 3:column-regrouping #sumas-y-restas-revueltas · G3-357 G3-363 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.12.G3.1 F4.SPC.12.G3.2 |

#### Problemas con sumas y restas hasta 1,000 — `es3-mat-problemas` (5 lecciones, 2 semanas, nov)

metaTitle: Problemas de suma y resta tercer grado: fichas · metaDescription: Problemas de suma y resta en tercer grado: 5 lecciones en 2 semanas para hallar los datos que sirven, hacer un esquema, dar dos pasos e inventar.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | ¿Qué datos necesito? | 3:information-in-word-problems · G3-992 | sibling | added (page in de) | F4.SPC.12.G3.1 F4.SPC.12.G3.2 |
| 2 | Un esquema de barras para pensar | 3:word-problems-with-sketch · G3-175 | sibling | French fr3-problemes-donnees#1 | F4.SPC.12.G3.1 F4.SPC.12.G3.2 |
| 3 | Dibujo postes, árboles y cortes | 3:word-problems-with-sketch #dibujo-postes-arboles-y-cortes · G3-993 | sibling | added (page in de) | F4.SPC.12.G3.1 |
| 4 | Problemas de dos pasos hasta 1,000 | 3:two-step-word-problems · G3-485 | existing | Finnish fi3-ma-vahennyslasku-allekkain#2 | F4.SPC.12.G3.1 F4.SPC.12.G3.2 |
| 5 | Invento problemas con una lista de precios | 3:invent-word-problems · G3-290 | sibling | added (page in fi, de, sv) | F4.SPC.12.G3.1 F4.SPC.12.G3.2 |

#### Las tablas del 3 al 9 — `es3-mat-tablas` (8 lecciones, 3 semanas, nov–dic)

metaTitle: Tablas de multiplicar tercer grado: tablas del 3 al 9 · metaDescription: Las tablas de multiplicar en tercer grado: 8 lecciones en 3 semanas para construir las tablas del 3 al 9 con dobles, partes y trucos y saberlas usar.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Las tablas del 3 y del 4 | 3:times-tables #las-tablas-del-3-y-del · G3-367 G3-368 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.13.G3.3 |
| 2 | Por 4 y por 8: doble y doble | 3:clever-calculating · G3-174 | sibling | French fr3-multiplier-de-grands-nombres#1 | F4.SPC.13.G3.4 F4.SPC.13.G3.3 |
| 3 | Las tablas del 6 y del 7 | 3:times-tables #las-tablas-del-6-y-del · G3-402 G3-403 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.13.G3.3 |
| 4 | Las tablas del 8 y del 9 | 3:times-tables #las-tablas-del-8-y-del · G3-404 G3-405 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.13.G3.3 |
| 5 | Parto una multiplicación difícil | 3:times-tables #parto-una-multiplicaci-n-dif-cil · G3-482 G3-483 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.13.G3.4 |
| 6 | Trucos para las tablas: volteo, doble, 10 | 3:commutative · G3-410 G3-314 | existing | Finnish fi2-ma-kertolasku-alkaa#2 | F4.SPC.13.G3.4 |
| 7 | La tabla de Pitágoras | 3:times-tables #la-tabla-de-pitagoras · G3-407 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.13.G3.3 |
| 8 | Comparo caminos y encuentro el error | 3:clever-calculating #comparo-caminos-y-encuentro-el-error · G3-987 | sibling | added (page in de) | F4.SPC.13.G3.4 |

#### La división y la multiplicación — `es3-mat-division` (8 lecciones, 3 semanas, ene)

metaTitle: Divisiones tercer grado: reparto y agrupamiento, fichas · metaDescription: La división en tercer grado: 8 lecciones en 3 semanas para repartir y agrupar, escribir a ÷ b = c y resolver divisiones pensando en las tablas.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Reparto y escribo 12 ÷ 3 = 4 | 3:division-sharing · G3-309 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.13.G3.2 |
| 2 | ¿Cuántas veces cabe? | 3:division-repeated-subtraction · G3-310 | existing | French fr3-division#1 | F4.SPC.13.G3.2 F4.SPC.13.G3.3 |
| 3 | El factor que falta | 3:mult-div-relationship · G3-311 G3-312 | existing | French fr3-division#2 | F4.SPC.13.G3.3 F4.SPC.13.G3.2 |
| 4 | Familias de multiplicar y dividir | 3:mult-div-relationship #familias-de-multiplicar-y-dividir · G3-369 | existing | French fr3-division#2 | F4.SPC.13.G3.3 |
| 5 | Problemas de hacer grupos | 3:muldiv-word-problems #problemas-de-hacer-grupos · G3-373 | existing | French fr3-problemes-donnees#2 | F4.SPC.13.G3.2 |
| 6 | ¿Reparto o agrupo? ¿Multiplico o divido? | 3:muldiv-word-problems #reparto-o-agrupo-multiplico-o-divido · G3-374 G3-370 | existing | French fr3-problemes-donnees#3 | F4.SPC.13.G3.2 |
| 7 | Dividendo, divisor, cociente | 3:operation-words · G3-297 | sibling | French fr3-calcul-pose#1 | F4.SPC.13.G3.2 |
| 8 | Problemas revueltos de multiplicar y dividir | 3:muldiv-word-problems #problemas-revueltos-de-multiplicar-y-dividir · G3-376 | existing | French fr3-problemes-donnees#3 | F4.SPC.13.G3.2 F4.SPC.13.G3.1 |

#### Millares: los números hasta 9,999 — `es3-mat-numeros-9999` (5 lecciones, 2 semanas, feb)

metaTitle: Números de cuatro cifras tercer grado: millares, fichas · metaDescription: Números hasta 9,999 en tercer grado: 5 lecciones en 2 semanas para formar millares, decir la serie de ida y vuelta, escribir, comparar y ordenar.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Millares, centenas, decenas y unidades | 3:thousand-bundled #millares-centenas-decenas-y-unidades · G3-170 | sibling | French fr3-nombres-jusqu-a-10000#2 | F4.SPC.11.G3.3 |
| 2 | Contamos hasta 9,999 hacia adelante y hacia atrás | 3:count-to-9999-both-ways · es-math-7 | NEEDS | own Mexican page | F4.SPC.11.G3.1 |
| 3 | Duelo de números de cuatro cifras | 3:compare-4-digit · G3-325 | existing | French fr3-nombres-jusqu-a-10000#4 | F4.SPC.11.G3.3 |
| 4 | Ordeno números: anterior, posterior, entre | 3:compare-order-to-10000 · G3-172 | sibling | French fr3-nombres-jusqu-a-10000#5 | F4.SPC.11.G3.3 |
| 5 | Cuento a saltos grandes | 3:arithmetic-patterns #cuento-a-saltos-grandes · G3-329 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.11.G3.1 F4.SPC.11.G3.3 |

#### Multiplico por 10, por 20 y por partes — `es3-mat-productos` (7 lecciones, 3 semanas, feb–mar)

metaTitle: Multiplicaciones tercer grado: por 10, 20, 30 y por partes · metaDescription: Multiplicar en tercer grado: 7 lecciones en 3 semanas para multiplicar por 10, 20 y 30, partir números en decenas y unidades y resolver problemas.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Multiplico por decenas enteras | 3:times-tables #multiplico-por-decenas-enteras · G3-491 | existing | English g3-division#3 | F4.SPC.13.G3.1 |
| 2 | Por 10, por 20, por 30 | 3:multiply-multiples-of-10 · G3-635 | sibling | added (page in fr, de) | F4.SPC.13.G3.1 |
| 3 | Parto el número: 4 × 26 = 4 × 20 + 4 × 6 | 3:multiply-in-steps · G3-636 | sibling | added (page in fr, fi, de) | F4.SPC.13.G3.1 |
| 4 | El rectángulo de las multiplicaciones parciales | 3:multiply-in-steps #el-rectangulo-de-las-multiplicaciones-parciales · G3-909 | sibling | added (page in en) | F4.SPC.13.G3.1 |
| 5 | El doble, el triple, cuatro veces más | 3:times-as-many · G3-910 | sibling | French fr3-problemes-donnees#4 | F4.SPC.13.G3.1 F4.SPC.13.G3.2 |
| 6 | Problemas de multiplicación | 3:muldiv-word-problems #problemas-de-multiplicaci-n · G3-371 G3-375 | existing | French fr3-problemes-donnees#2 | F4.SPC.13.G3.1 |
| 7 | Problemas de dos pasos: multiplico y divido | 3:two-step-word-problems #problemas-de-dos-pasos-multiplico-y · G3-486 | existing | Finnish fi3-ma-kertolasku-allekkain#3 | F4.SPC.13.G3.1 F4.SPC.13.G3.2 |

#### Cuentas en el mercado — `es3-mat-mercado` (4 lecciones, 1 semana, mar)

metaTitle: Problemas con dinero tercer grado: precios en el mercado · metaDescription: Problemas con precios en tercer grado: 4 lecciones en una semana para calcular el costo de uno y de muchos, llenar tablas y estimar si alcanza el dinero.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Si 3 cuestan $24, ¿cuánto cuestan 5? | 3:quantity-and-price · G3-280 | sibling | added (page in de) | F4.SPC.13.G3.2 F4.SPC.13.G3.1 |
| 2 | ¿Me alcanza el dinero? Estimo | 3:estimate-by-rounding #me-alcanza-el-dinero-estimo · G3-641 | sibling | Finnish fi3-ma-desimaaliluvut-ja-raha#3 | F4.SPC.12.G3.3 |
| 3 | Pago con pocas monedas y billetes | 2:shopping-money #pago-con-pocas-monedas-y-billetes · G2-471 | workshop | added | F4.SPC.12.G3.3 |
| 4 | Mi plan de ahorro | 3:savings-plans-decisions · G3-908 | sibling | added (page in en) | F4.SPC.13.G3.2 F4.SPC.12.G3.1 |

#### Fracciones: medios, cuartos, octavos — `es3-mat-fracciones` (6 lecciones, 3 semanas, abr)

metaTitle: Fracciones tercer grado: medios, cuartos y octavos · metaDescription: Fracciones en tercer grado: 6 lecciones en 3 semanas para doblar, repartir y nombrar medios, cuartos, octavos y dieciseisavos y hallar el entero.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Partes iguales: ¿sí o no? | 3:partition-equal-areas · G3-343 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.11.G3.4 |
| 2 | Doblo una tira: 1/2, 1/4, 1/8, 1/16 | 2:more-parts-smaller-parts · G2-841 | sibling | Finnish fi2-ma-murto-osat#1 | F4.SPC.11.G3.4 F4.SPC.11.G3.5 |
| 3 | Numerador y denominador | 3:fraction-unit-build · G3-315 G3-316 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.11.G3.4 |
| 4 | Si esto es un cuarto, ¿cómo es el entero? | 3:whole-from-unit · G3-321 | existing | French fr2-pair-impair-fractions#4 | F4.SPC.11.G3.5 |
| 5 | La mitad y la cuarta parte de un grupo | 3:fraction-of-set · G3-320 | existing | French fr3-fractions#3 | F4.SPC.11.G3.4 |
| 6 | Coloreo una fracción del grupo | 2:fraction-of-a-set · G2-408 | workshop | added | F4.SPC.11.G3.4 F4.SPC.11.G3.5 |

#### Comparo y sumo fracciones con material — `es3-mat-fracciones-comparar` (4 lecciones, 2 semanas, abr–may)

metaTitle: Fracciones equivalentes tercer grado: comparar y sumar · metaDescription: Fracciones equivalentes en tercer grado: 4 lecciones en 2 semanas para comparar con <, > e =, escribir sumas de fracciones y resolver problemas con tiras.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | ¿Qué fracción es mayor? < > = | 3:compare-fractions · G3-319 | existing | French fr2-pair-impair-fractions#3 | F4.SPC.11.G3.6 |
| 2 | Fracciones que valen lo mismo | 3:equivalent-fractions · G3-318 G3-322 | existing | English g3-comparing-equivalent-fractions#2 | F4.SPC.11.G3.6 |
| 3 | Sumo y resto medios, cuartos y octavos con tiras | 3:fractions-sums-of-unit-fractions · G3-912 | sibling | French fr3-fractions#4 | F4.SPC.12.G3.4 F4.SPC.11.G3.6 |
| 4 | Problemas con jarras: octavos y dieciseisavos | 2:fractions-same-denominator · G2-154 | sibling | French fr2-pair-impair-fractions#2 | F4.SPC.12.G3.4 |

#### El metro, el decímetro y el centímetro — `es3-mat-longitud` (6 lecciones, 2 semanas, may)

metaTitle: Metro, decímetro y centímetro tercer grado: fichas · metaDescription: Medir longitudes en tercer grado: 6 lecciones en 2 semanas para estimar y medir con metro y regla, usar 1/2 y 1/4 de metro, décimos y centésimos.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Estimo y mido: ¿metros o centímetros? | 2:estimate-lengths · G2-637 | sibling | added (page in fi, sv) | F4.SPC.16.G3.1 |
| 2 | Mido con la regla en centímetros | 2:measure-with-ruler · G2-235 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.16.G3.1 |
| 3 | Metro, decímetro, centímetro | 3:convert-and-order-quantities · G3-176 | sibling | French fr3-perimetre-figures#1 | F4.SPC.16.G3.1 |
| 4 | Décimos y centésimos en el metro | 3:tenths-hundredths-on-the-metre · es-math-8 | NEEDS | own Mexican page | F4.SPC.11.G3.7 |
| 5 | Problemas de longitud con barras | 2:compare-lengths · G2-518 | existing | Finnish fi2-ma-pituus-massa-tilavuus#1 | F4.SPC.16.G3.1 |
| 6 | Centímetros y medios centímetros | 3:line-plot-halves · G3-493 | existing | added (page in it, fi, de, nl, da, no, sv, en) | F4.SPC.16.G3.1 |

#### Kilo y litro: medios y cuartos — `es3-mat-peso-capacidad` (5 lecciones, 2 semanas, may–jun)

metaTitle: Kilogramo y litro tercer grado: medio y cuarto, fichas · metaDescription: El kilo y el litro en tercer grado: 5 lecciones en 2 semanas para estimar, pesar y llenar con 1/2 y 1/4, comparar y resolver problemas del mercado.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | ¿Más o menos de un kilo? | 2:mass-grams · G2-632 | sibling | added (page in fi, sv) | F4.SPC.16.G3.1 |
| 2 | Medio kilo, cuarto de kilo, tres cuartos | 3:convert-and-order-quantities #medio-kilo-cuarto-de-kilo-tres · G3-999 | sibling | added (page in de) | F4.SPC.16.G3.1 |
| 3 | ¿Cuánto pesa? Estimo y peso | 3:weights-benchmarks-weighing · G3-294 | sibling | French fr3-grandeurs-monnaie#3 | F4.SPC.16.G3.1 |
| 4 | ¿Litros o kilos? Elijo qué medir | 3:liquid-volume-or-weight · G3-949 | sibling | English g3-time-temperature-mass-volume#4 | F4.SPC.16.G3.1 |
| 5 | Problemas de kilos en el mercado | 3:weight-word-problems · G3-295 | sibling | French fr3-grandeurs-monnaie#5 | F4.SPC.16.G3.1 F4.SPC.12.G3.1 |

#### Figuras en las cosas; armo prismas — `es3-mat-figuras-cuerpos` (4 lecciones, 1 semana, jun)

metaTitle: Prismas y figuras geométricas tercer grado: actividades · metaDescription: Figuras y prismas en tercer grado: 4 lecciones en una semana para ver qué figuras forman casas y cajas y armar prismas con cuadrados y rectángulos.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | ¿Qué figuras forman una casa, una caja, un mueble? | 3:sort-solids-and-models · G3-284 | sibling | added (page in de) | F4.SPC.14.G3.1 |
| 2 | ¿Qué caja se arma con estas piezas? | 3:cube-and-cuboid-nets · G3-285 | sibling | added (page in de) | F4.SPC.14.G3.1 |
| 3 | Prismas rectos: caras, aristas, vértices | 3:faces-edges-vertices · G3-911 | sibling | French fr3-solides-patrons#1 | F4.SPC.14.G3.1 |
| 4 | De frente, de lado y desde arriba | 3:views-of-solids · G3-298 | sibling | added (page in de) | F4.SPC.14.G3.1 |

#### Triángulos y simetría en la retícula — `es3-mat-triangulos-simetria` (5 lecciones, 2 semanas, jun)

metaTitle: Tipos de triángulos y simetría tercer grado: fichas · metaDescription: Tipos de triángulos y simetría en tercer grado: 5 lecciones en 2 semanas para trazar en retículas, clasificar por sus lados y explicar el criterio.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Equilátero, isósceles, escaleno | 3:triangles-by-their-sides · es-math-9 | NEEDS | own Mexican page | F4.SPC.15.G3.1 |
| 2 | ¿Cuántos ejes de simetría tiene? | 3:symmetry · G3-342 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.15.G3.1 |
| 3 | ¿Es un eje de simetría? Doblo y compruebo | 2:symmetry-line · G2-247 G2-248 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.15.G3.1 |
| 4 | Termino la figura en la cuadrícula | 2:symmetry-complete · G2-253 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.15.G3.1 |
| 5 | La figura del otro lado del eje | 3:symmetry #la-figura-del-otro-lado-del · G3-996 | sibling | added (page in de) | F4.SPC.15.G3.1 |

#### El reloj y la duración — `es3-mat-tiempo` (7 lecciones, 2 semanas, jun)

metaTitle: El reloj tercer grado: hora, media, cuarto y minutos · metaDescription: El reloj en tercer grado: 7 lecciones en 2 semanas para leer manecillas y pantalla, decir y cuarto y cuarto para las, y ordenar duraciones del día.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Y media: manecillas y pantalla | 1:time-read #y-media-manecillas-y-pantalla · G1-149 G1-150 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.18.G3.1 |
| 2 | Y cuarto, cuarto para las…, cinco minutos | 2:time-5-min-quarter · G2-250 G2-249 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.18.G3.1 |
| 3 | La hora en palabras | 1:time-read #la-hora-en-palabras · G1-477 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.18.G3.1 |
| 4 | La hora exacta, minuto a minuto | 3:time-to-minute · G3-354 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.18.G3.1 |
| 5 | Dibujo las manecillas de 5 en 5 minutos | 1:time-set-hands · G1-236 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.18.G3.1 |
| 6 | ¿Cuánto tiempo pasó? | 3:elapsed-duration · G3-344 G3-475 | workshop | French fr3-heure-durees#1 | F4.SPC.18.G3.1 |
| 7 | ¿A qué hora termina? | 3:add-subtract-time · G3-356 | existing | French fr3-heure-durees#2 | F4.SPC.18.G3.1 |

#### Tablas de frecuencia y pictogramas — `es3-mat-datos` (4 lecciones, 1 semana, jul)

metaTitle: Tablas de frecuencia y pictogramas tercer grado: fichas · metaDescription: Tablas de frecuencia en tercer grado: 4 lecciones en una semana para hacer una encuesta, contar, llenar tablas, leer pictogramas y responder preguntas.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Cada dibujo vale 5 | 3:scaled-graphs · G3-333 | existing | French fr3-problemes-donnees#9 | F4.SPC.19.G3.1 |
| 2 | La tabla de doble entrada | 3:two-way-table · G3-183 | sibling | French fr3-problemes-donnees#7 | F4.SPC.19.G3.1 |
| 3 | Preguntas a un horario y a una tabla | 3:questions-about-data · G3-287 | sibling | added (page in de) | F4.SPC.19.G3.1 F4.SPC.18.G3.1 |
| 4 | Mi encuesta: de la pregunta al pictograma | 3:scaled-graphs #mi-encuesta-de-la-pregunta-al · G3-632 | sibling | Finnish fi3-ma-tilastot-ja-todennakoisyys#2 | F4.SPC.19.G3.1 |

#### Problemas con maña: elijo una estrategia — `es3-raz-estrategias` (6 lecciones, 1 semana, dic)

metaTitle: Retos matemáticos tercer grado: lógica y estrategias · metaDescription: Retos matemáticos en tercer grado: 6 lecciones en una semana con círculos para clasificar, muchas pistas, sudokus, cuadrados mágicos y cuatro estrategias.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Clasifico en dos círculos | 3:two-attribute-sort · G3-353 | existing | added (page in it, fr, fi, de, nl, da, no, sv, en) | F4.SPC.15.G3.1 |
| 2 | Muchas pistas, una solución | 3:logic-grids · G3-378 G3-379 | existing | French fr3-atelier-logique#2 | F4.SPC.19.G3.1 |
| 3 | El gran sudoku de dibujos | 3:latin-square-sudoku · G3-348 G3-471 | workshop | English g3-logic-lab#2 | F4.SPC.19.G3.1 |
| 4 | Cuadrados mágicos y jaulas de números | 3:magic-squares · G3-349 G3-472 | workshop | French fr3-calcul-pose#2 | F4.SPC.12.G3.3 |
| 5 | Dibujo, pruebo, hago una tabla, empiezo por el final | 3:choose-a-strategy · G3-006 | sibling | added (page in fi, sv) | F4.SPC.12.G3.1 F4.SPC.13.G3.2 |
| 6 | ¿Siempre, a veces o nunca? | 3:always-sometimes-never · G3-007 | sibling | added (page in fi, sv) | F4.SPC.13.G3.4 F4.SPC.11.G3.3 |

### Theme weeks for the plan of 3 and 4 years

es-adapt-p places these five weeks in the preschool year and does not plan their matters a second time: `esp-mat-cuantos-somos` (¿Cuántos somos hoy?; October), `esp-mat-formas` (Formas y construcciones; November), `esp-mat-patrones` (Una y otra vez: patrones; February), `esp-mat-largo-pesado` (Grande, largo, pesado; March), `esp-mat-tiendita` (La tiendita y los juegos; May). October comes after the weeks of adaptación, November stands beside Día de Muertos, May after the spring holidays; the months may move by some weeks.

Maths PDA of grado propuesto 1 and 2 served here: 31 of 37. Left to the theme weeks of es-adapt-p (place in the room, the day and its order, reference points of others): `F2.SPC.5.GP1.2` Reconoce algunas características del paisaje geográfico y usa referencias personales para  · `F2.SPC.5.GP2.3` Reconoce a partir de puntos de referencias personales de interioridad y proximidad, a las  · `F2.SPC.5.GP2.4` Toma en cuenta que sus pares tienen otros referentes que debe considerar, ya que tienen ot · `F2.SPC.6.GP1.5` Ordena actividades cotidianas y juegos que lleva a cabo en su casa y escuela, para identif · `F2.SPC.6.GP2.4` Organiza actividades y juegos con sus pares, estableciendo una secuencia en su duración al · `F2.SPC.6.GP2.5` Utiliza palabras relacionadas con el paso del tiempo que aprende en su contexto social, ta.

### Handed over to es-adapt-world

Not planned here, types free for the world plan: 1:position-words-in-pictures (G1-989), 1:plan-of-the-classroom (G1-919), 1:code-a-path (G1-920), 2:routes-on-a-plan (G2-962), 2:program-a-path (G2-167, G2-078), 2:grid-coordinates (G2-279, 302, 303, 308), 3:program-a-sequence (G3-210), 3:block-program-repeat (G3-197), 3:thermometer (G3-345), 3:historical-numerals (G3-647, Maya, Roman and today: with the past of Mexico), 2:spend-save-borrow (G2-849). Croquis, recorridos and puntos de referencia are contenido 3 of Fase 3 and the community contents of Fase 4.

## Packages for Sunday

### Page writers: three packages

No type file, topic, text, price list or number stands in two packages. The cut follows the grades: a point that two grades use has other types on each side. Counted in page types. Packages 2 and 3 are smaller than 60 because they hold the longer pages (word problems, tables, three calculations a line); so the work is about equal; a writer who is done early takes workshop pages of another package only after telling the lead.

| Package | What | Units | Page types | Sibling lines | Workshop | NEEDS | Own numbers (proposal) | Topics, texts and prices that belong to it |
|---|---|---|---|---|---|---|---|---|
| 1 | Preescolar (3, 4 and 5 years) and 1.º | the 5 theme weeks esp-mat, the 10 units esk-mat, esk-raz-observo-pienso, the 16 units es1-mat, es1-raz-pistas | 74 | 65 | 10 | 3 | G1-604 (es-math-1), K-858 (es-math-10), K-859 (es-math-11) | numbers to 100 (said to 120); the patio, the salón, juguetes (trompo, canicas, balero), tiendita with whole pesos to $20 or $100, patterns of sarape and guirnalda, Maya dots and bars, kermés of second-hand toys, full hours, week of 1.º, balance with things; no prices from a source |
| 2 | 2.º | the 16 units es2-mat, es2-raz-pruebo | 47 | 32 | 10 | 5 | G2-459 (es-math-2), G2-460 (3), G2-461 (4), G2-462 (5), G2-463 (6) | numbers to 1,000; calendar of marzo 2027 with invented events; canicas in cajas and bolsas; festival and fruit tables, juego favorito, books lent; llevar with two digits; equal groups and tables of 2, 5, 10; list of prices tortillas $24, leche $28, huevos $47, piñata $95 (the only one near a source), rompecabezas $64; clips, palitos, varas, tazas, corcholatas; tangram and geoplano |
| 3 | 3.º | the 17 units es3-mat, es3-raz-estrategias | 53 | 45 | 5 | 3 | G3-277 (es-math-7), G3-278 (8), G3-279 (9) | numbers to 9,999; bodega and convivio packets; cosecha in kg, invented places (San Juan, El Mezquite, cerro Chico, cerro Grande); papelería list mochila $320, estuche $85, colores $115, diccionario $210; aguacate $8, elote $25, queso $160; tables 3 to 9; strips with halves to sixteenths; metro, kilo, litro; triangles and prisms; minutes; talleres of 3.º A and B, traditional toys survey |

Package 1:

- 3 and 4 years (19): K-157 · K-088 · K-781 · K-713 · K-153 · K-822 · K-749 · K-152 · K-154 · K-986 · K-182 · es-math-11 (NEEDS) · K-885 · K-935 · K-772 · K-139 · K-160 · K-796 · K-100
- 5 years (21): K-090 · K-129 · K-955 · K-822 · K-182 · K-161 · K-821 · K-792 · K-180 · K-133 · K-135 · K-885 · K-134 · K-886 · K-137 · K-138 · K-823 · K-139 · es-math-10 (NEEDS) · K-884 · K-768 [lógica]
- 1.º (38): G1-988 · K-168 · G1-987 · K-820 · G1-673 · G1-960 · G1-512 (workshop) · G1-513 (workshop) · G1-526 (workshop) · G1-527 (workshop) · G1-913 · G1-905 · es-math-1 (NEEDS) · G1-863 · G1-914 · G1-915 · G1-916 · G1-674 · G1-677 · G1-482 (workshop) · G1-908 · K-164 · G1-675 · G1-676 · K-165 · G1-911 · G1-921 · G1-912 · G1-671 · G1-904 · G1-906 · G1-907 · G1-866 · G1-434 (workshop) · G1-483 (workshop) · G1-471 (workshop) [lógica] · G1-540 (workshop) [lógica] · G1-542 (workshop) [lógica]

Package 2:

- 2.º (47): G1-453 (workshop) · G1-086 · G1-525 (workshop) · G2-168 · G2-157 · G2-635 · G1-440 (workshop) · G2-843 · G2-961 · G2-756 · G2-151 · G2-491 (workshop) · G2-394 (workshop) · G2-399 (workshop) · G2-398 (workshop) · G2-840 · G2-405 (workshop) · G1-923 · G2-842 · es-math-2 (NEEDS) · es-math-3 (NEEDS) · G2-960 · es-math-4 (NEEDS) · G1-922 · G2-972 · G2-145 · G2-973 · G2-146 · G2-631 · G2-848 · G2-938 · G2-967 · G2-478 (workshop) · G2-844 · G2-964 · G1-918 · G2-845 · G1-489 (workshop) · G1-862 · G2-939 · es-math-5 (NEEDS) · es-math-6 (NEEDS) · G2-940 · G2-847 · G2-971 · G2-943 [lógica] · G2-002 [lógica]

Package 3:

- 3.º (53): G3-283 · G3-282 · G2-152 · G3-633 · G3-291 · G3-649 · G3-648 · G3-634 · G3-292 · G3-992 · G3-175 · G3-993 · G3-290 · G3-174 · G3-987 · G3-297 · G3-170 · es-math-7 (NEEDS) · G3-172 · G3-635 · G3-636 · G3-909 · G3-910 · G3-280 · G3-641 · G2-471 (workshop) · G3-908 · G2-841 · G2-408 (workshop) · G3-912 · G2-154 · G2-637 · G3-176 · es-math-8 (NEEDS) · G2-632 · G3-999 · G3-294 · G3-949 · G3-295 · G3-284 · G3-285 · G3-911 · G3-298 · es-math-9 (NEEDS) · G3-996 · G3-475 (workshop) · G3-183 · G3-287 · G3-632 · G3-471 (workshop) [lógica] · G3-472 (workshop) [lógica] · G3-006 [lógica] · G3-007 [lógica]

Types that 3, 4 and 5 years share (K-822, K-182, K-885, K-139) are built ONCE by the writer of package 1: the Mexican entry serves K, the copies for 3 and 4 years come from the same bank, and both source lines are read before the bank is written. 5 sheets of P (K-187, K-086, K-928, K-910, K-905) are built by the writer of Lenguajes, package 1; P takes only their easy copy.

Rules between the packages: names of children come from ES-COMMON.md and may repeat; every price list, invented place and survey stays in its package. Texts of Lenguajes (Tito el tlacuache, stories of the tianguis, abejas, volcanes, Los tres cochinitos as a text) are not used as topics of a calculation. All writers draw money as plain circles with the number ($1, $2, $5, $10, $20) and plain cards for notes ($50, $100, $200, $500), never like the real one; the small carried 1 stands above the next column in packages 2 and 3 alike; placa, barra and cubito are the words for blocks. Numbers are taken with `reserve.js` from the row of Spanish in RESERVED.md; the ones above are a proposal that leaves the numbers of Lenguajes free (K-818, G1-550, G1-596 to 599, G2-456 to 458, G3-274 to 276) and after which K-819, 860 to 862, 30 of G1, 32 of G2 and 8 of G3 stay for the world and theme plans.

### Unit writers: four packages

| Package | Units | Number of units | Lessons | Waits for page package |
|---|---|---|---|---|
| U1 | P (5 theme weeks), K maths (10 units), esk-raz-observo-pienso | 16 | 97 | 1 (and the easy copies of the sheets of Lenguajes, package 1) |
| U2 | 1.º maths (16 units), es1-raz-pistas | 17 | 110 | 1 |
| U3 | 2.º maths (16 units), es2-raz-pruebo | 17 | 103 | 2 |
| U4 | 3.º maths (17 units), es3-raz-estrategias | 18 | 104 | 3 |

A unit writer can write everything but the `prefer` slugs before the pages exist: objectives, course of the lesson, observation, differentiation, substitute lesson. 223 of the 380 lessons from K to 3.º stand on published pages only and can be finished at once. es-math-p.json is a theme list: the theme-year program places it in the weeks of the preschool year.

## Lessons of the Finnish, French and English year: kept, dropped, added

| Year | Lessons | Taken with their page | Same point, another page | Not taken |
|---|---|---|---|---|
| French | 154 | 98 | 14 | 42 |
| Finnish | 156 | 105 | 10 | 41 |
| English | 113 | 81 | 5 | 27 |

Not taken, by reason:

| Reason | Lessons (unit#number title) |
|---|---|
| Colouring by a code and joining dots repeat what other lessons teach; one page of each kind is kept (K-308, K-269), the others stay in the catalogue as extra practice. | k-counting-to-10#2 Color by number; k-counting-in-order-to-20#2 Connect the dots in order; frk-suite-des-nombres#2 Points à relier de 1 à 10; frk-suite-des-nombres#3 Au-delà de 10 : points à relier jusqu’à 30; frk-trier-representer#4 Coloriage magique; fik-ma-numerot-ja-lukujono#4 Yhdistä pisteet lukujonon mukaan; fik-ma-luvut-11-20#1 Yhdistä pisteet 20:een asti |
| The same work is done by a Mexican lesson of this plan (flat shapes and solids, mental ways within 20, strategies to 100, the calendar, balance and cups, bars for problems, the clock of 3.º), or no PDA of the grade asks for it. | k-shapes#6 Draw and Build Shapes; g1-add-subtract-within-10#2 Quick Looks; g1-doubles-three-addends-number-walls#1 Strategies for Facts to 20; g2-adding-and-subtracting-within-100#1 Add and subtract within 100; g3-rounding-adding-subtracting#3 Is the sum odd or even?; g3-starting-multiplication#3 Number machines; k-look-closely-and-think#6 What Fits the Gap?; g1-detective-thinking#3 Draw It with the Grid; g1-detective-thinking#4 Picture Analogies: Big and Little; g3-logic-lab#1 What Completes the Puzzle?; frk-problemes#3 Une de plus, deux de moins, et combien en tout ?; frk-solides-assemblages#6 Ma première règle : je trace des traits droits; fr1-espace-figures-planes#3 Trois points sur une même ligne : la règle vérifie; fr1-espace-figures-planes#4 Tracer une figure de point en point; fr2-additionner-soustraire-100#2 S’entraîner : pyramides et labyrinthes; fr2-multiplication#2 Multiplier par 10 : les unités deviennent des dizaines; fr2-figures-solides#7 Compter les cubes d’un assemblage; fr3-calcul-pose#3 Somme paire ou impaire ? Décider sans calculer; frk-observer-et-reflechir#5 Quelle image manque dans le tableau ?; fik-ma-lisaa-ota-pois-jaa#4 Kokonainen ja puolikas; fik-ma-mittaaminen#2 Mittaa reilusti palikoilla; fik-ma-luvut-11-20#2 Jatka laskemista; fik-ma-pelit-ja-kauppa#2 Noppa ja viivat: mikä luku tuli useimmin?; fi1-ma-sanalliset-tehtavat#1 Etsi virheet: onko vastaus järkevä?; fi3-ma-luvut-0-10000-ja-saannot#3 Lukukoneet; fi3-ma-ohjelmointi#4 Näytä sama lasku neljällä tavalla |
| Taken in the theme weeks for 3 and 4 years (es-math-p.json), not a second time in 3.º de preescolar. | k-counting-in-order-to-20#1 Count and Mark: One Number for Each; frk-suite-des-nombres#1 Le jeu de l’oie : avancer, reculer; fik-ma-lukumaarat-0-10#1 Montako meitä on tänään?; fik-ma-lukumaarat-0-10#4 Liiku ja laske; fik-ma-muodot-ja-rakentelu#6 Talo palikoista: rakenna kuvan mukaan; fik-ma-saannot-ja-reitit#3 Käpy, lehti, käpy, lehti: oma jono; fik-ma-pelit-ja-kauppa#1 Pelilauta: eteen ja taakse |
| American coins, inches and feet: not used in Mexico. | k-counting-to-100-and-coins#1 Name the Coins: Penny, Nickel, Dime, Quarter; g2-measurement-time-money#1 Inches, Feet, and Centimeters |
| Work of 4.º or later in the Programa Sintético: perimeter, area and volume, bar graphs and line plots, written multiplication, order of operations, prices with decimals in columns, thermometer and numbers below zero, kilometre, tonne, decilitre and centilitre, fractions on the number line, chance and tree diagrams, nets of the cube as a topic. | g2-measurement-time-money#2 Cover It with Unit Squares; g2-graphs-and-grids#2 Read a line plot; g3-rounding-adding-subtracting#1 Place Value to 100,000; g3-time-temperature-mass-volume#3 Read a thermometer; g3-area-perimeter-volume#1 Measure Area With Unit Squares; g3-area-perimeter-volume#2 Split a Rectangle to Find Its Area; g3-area-perimeter-volume#3 Same area, different shape; g3-area-perimeter-volume#4 Same perimeter, different area; g3-area-perimeter-volume#5 Count the cubes; g3-fractions#3 Unit fractions on the number line; g3-fractions#4 Fractions on a number line; fr1-longueurs-et-heures#1 Le mètre et le centimètre : m ou cm ?; fr2-nombres-jusqu-a-1000#3 Le quarante-huitième : les rangs jusqu’à cent; fr2-heure-monnaie#1 Heures du matin, heures de l’après-midi; fr2-heure-monnaie#3 2,05 € : que dit la virgule ?; fr2-multiplication#4 Calculer 13 × 7 en coupant 13 en 10 et 3; fr2-figures-solides#2 Point, segment, milieu, angle droit : les mots exacts; fr2-figures-solides#3 Tracer avec la règle, l’équerre et le compas; fr2-longueurs-masses#1 Quelle unité pour mesurer cela ?; fr2-longueurs-masses#2 Mètre, centimètre, kilomètre : écrire une longueur; fr3-solides-patrons#3 Est-ce le patron d’un cube ?; fr3-solides-patrons#4 Faces opposées, patron du pavé; fr3-grandeurs-monnaie#1 La virgule sous la virgule : additionner des prix; fr3-grandeurs-monnaie#2 Lire un thermomètre; fr3-grandeurs-monnaie#4 Gramme, kilogramme, tonne; fr3-grandeurs-monnaie#6 Litre, décilitre, centilitre; fr3-problemes-donnees#6 Combien de tenues ? Le tableau et l’arbre; fr3-fractions#1 Les fractions sur la droite graduée; fr3-fractions#2 Écrire et placer une fraction sur la droite; fr3-multiplier-de-grands-nombres#2 Poser une multiplication par un nombre à un chiffre; fr3-multiplier-de-grands-nombres#3 Multiplier par un nombre à deux chiffres; fr3-perimetre-figures#2 « Mon crayon mesure 18 mm » : chercher l’erreur; fr3-perimetre-figures#3 1 km = 1 000 m : trajets et promenades; fr3-perimetre-figures#4 Même tour, autre forme; fr3-perimetre-figures#5 Suivre et écrire un programme de construction; fi1-ma-laskutarinat-ja-diagrammit#3 Lue ja tee pylväsdiagrammi; fi1-ma-mittaaminen-ja-raha#2 Metri ja senttimetri; fi2-ma-kello-ja-aika#1 Kello 8 vai 20? Aamun ja illan ajat; fi2-ma-pituus-massa-tilavuus#3 Litra ja desilitra keittiössä; fi2-ma-pituus-massa-tilavuus#4 Mikä yksikkö sopii?; fi2-ma-raha#1 Eurot ja sentit, tunnit ja minuutit; fi3-ma-aika-ja-lampotila#3 Bussin aikataulu; fi3-ma-aika-ja-lampotila#4 Lue lämpömittari; fi3-ma-aika-ja-lampotila#5 Pakkasta vai lämmintä? Nollan alapuolella; fi3-ma-kertolasku-allekkain#1 Kertolasku allekkain; fi3-ma-kertolasku-allekkain#2 Laskujärjestys: ensin kerto- ja jakolasku; fi3-ma-murtoluvut#2 Murtoluvut lukusuoralla; fi3-ma-desimaaliluvut-ja-raha#1 Kymmenesosat: 3/10 on 0,3; fi3-ma-desimaaliluvut-ja-raha#2 Hinnat allekkain: pilkku pilkun alle; fi3-ma-yksikonmuunnokset#2 Kuinka pitkä on kilometri?; fi3-ma-yksikonmuunnokset#4 Litra ja desilitra; fi3-ma-geometria#1 Piste, jana ja suora |
| Place, plans, routes, robot and grid references belong in primaria to contenido 3 and to the community projects (F3.SPC.3, F4.SPC): offered to es-adapt-world, see Handed over. | g2-graphs-and-grids#1 Find a square on a grid; fr1-espace-figures-planes#6 Le plan de la classe : qui est assis où ?; fr1-espace-figures-planes#7 Le robot de la classe : avance, pivote; fr2-donnees-quadrillages#2 Se repérer sur un quadrillage; fr2-donnees-quadrillages#3 Le plan de l’école et du quartier; fr2-donnees-quadrillages#4 Programmer le robot, trouver l’erreur; fik-ma-saannot-ja-reitit#4 Nuolireitti: anna ohje ja testaa se; fi1-ma-kuviot-ja-kappaleet#1 Missä se on? Edessä, takana, vasemmalla, oikealla; fi1-ma-ohjelmointi#1 Anna tarkka ohje, testaa ja korjaa; fi1-ma-ohjelmointi#2 Ohjaa robotti perille; fi2-ma-ohjelmointi#1 Reitti kartalla: kulje ja kerro; fi2-ma-ohjelmointi#2 Kirjoita robotille ohjelma; fi2-ma-ohjelmointi#3 Ruudukon kieli: kirjain ja numero; fi3-ma-ohjelmointi#1 Ohjelmoi robotti ruudukossa; fi3-ma-ohjelmointi#2 Lohko-ohjelma ja toisto; fi3-ma-ohjelmointi#3 Piirrä ohjeen mukaan ja kirjoita oma ohje |

Added (in none of the three years, or new for Mexico; 213 lessons): ¡De un vistazo! ¿Cómo viste el 8? (1) · La recta numérica del 0 al 10 (1) · Cuento hacia adelante y hacia atrás (1) · Primero, segundo, tercero: ¿en qué lugar va? (1) · Separo el 5 y el 6 (1) · Separo el 7 y el 8 (1) · Los amigos del 10 (1) · ¿Cuántos están escondidos? (1) · Salto adelante y salto atrás en la recta (1) · ¿Qué número falta? (1) · ¿Qué pregunta puedo contestar contando? (1) · Miro, cuento y resuelvo (1) · Escojo la operación e invento un problema (1) · Ayer, hoy y mañana (1) · El calendario del mes: siete días que se repiten (1) · La fecha de hoy (1) · Nuestro horario de la semana (1) · La hora en punto (1) · ¿Qué hora es cuando…? Mi día en orden (1) · Diez unidades hacen una decena (1) · Del 11 al 19: una decena y unidades (1) · Lleno dos marcos de diez (1) · La recta numérica del 0 al 20 (1) · Cuento desde cualquier número (1) · ¿Pares o impares? Formo parejas (1) · En la fila: ¿cuántos hay antes que yo? (1) · Líneas rectas y curvas, caras planas y curvas (1) · Reconozco las figuras por sus lados y vértices (1) · Escribo los nombres de las figuras (1) · Los dobles: 6 + 6, 7 + 7, 8 + 8 (1) · Primero llego a 10 y luego sigo (1) · ¿Cómo calculas 7 + 8? Comparo estrategias (1) · Cambio el orden: 3 + 9 y 9 + 3 (1) · Coloreo con sumas hasta 20 (1) · Practico las sumas hasta 20 (1) · Resto pasando por el 10 (1) · La diferencia: cuento del 8 al 12 (1) · La mitad: reparto 12 entre dos (1) · Encuentro el número que falta hasta 20 (1) · Practico las restas hasta 20 (1) · ¿Cuál tiene más? ¿Cuántos más? (1) · Cuento y hago mi gráfica de dibujos (1) · ¿Qué parte falta? (1) · ¿Qué pasó? ¿Cuántos había antes? (1) · ¿Cuántos más? Problemas de comparar (1) · El problema se vuelve una barra (1) · Escribo la pregunta, dibujo y contesto (1) · Del más corto al más largo (1) · Cuartas, pies y pasos: primero estimo (1) · Mido sin dejar huecos (1) · El mismo lápiz, dos números diferentes (1) · Reconozco las monedas y las cuento (1) · ¿Qué monedero tiene más dinero? (1) · Vale lo mismo: cambio monedas (1) · La kermés de la escuela: compro y me dan cambio (1) · La tabla del 100: descubro regularidades (1) · Cuento por decenas: 10, 20, 30 (1) · Hago paquetes de diez (1) · Decenas y unidades (1) · Treinta, cuarenta, cincuenta: con letra (1) · 1 más, 1 menos, 10 más, 10 menos (1) · Cuento de 2 en 2, de 5 en 5 y de 10 en 10 (1) · Sumo y resto decenas completas (1) · Sumo y resto unidades (1) · Saltos en la recta vacía (1) · Sumo 9: más 10, menos 1 (1) · Resto de una decena completa: 50 − 6 (1) · El cuadro del 91 al 120 (1) · La recta del 0 al 120 (1) · Sucesiones: descubro la regla (1) · Agrupo de diez en diez (2) · Saltos en la tabla del 100 (2) · ¿Cuántos saltos hay de 34 a 57? (2) · El signo =: los dos lados valen lo mismo (2) · Pares e impares: miro las unidades (2) · Una recta que no empieza en 0 (2) · Los doce meses en orden (2) · La rueda del año: meses y estaciones (2) · Leo el calendario del mes (2) · Las fechas de nuestro grupo (2) · Un mes muy ocupado (2) · ¿En qué mes cumplimos años? (2) · Sumo pasando por la decena: 28 + 5 (2) · Sumo decenas y unidades: 34 + 25 (2) · Sumo y resto en la recta vacía (2) · Tu estrategia y la mía: 47 + 28 (2) · ¿Cuántos había al principio? (2) · ¿Cuántos más que…? Dos barras (2) · Dibujo una barra para entender (2) · ¿Qué puedo calcular? Invento la pregunta (2) · Las centenas: del 100 al 900 (2) · Leo los bloques y escribo el número (2) · Detective de dígitos: ¿cuánto vale el 4? (2) · Una colección grande: cajas, bolsas y sueltas (2) · Del 101 al 999 con letra (2) · Digo la serie de 1 en 1 hasta 1,000 (2) · Cuento de 5 en 5 y de 10 en 10 (2) · ¿Qué posición decide? (2) · ¿Quién soy? Adivinanzas de números (2) · Sumas en columnas sin llevar (2) · Practico las sumas llevando (2) · Tres sumandos en columnas (2) · Quito los bloques (2) · La rana en la recta: avanzo y retrocedo (2) · Un número, muchas expresiones: 450 = 500 − 50 (2) · Cuentas que se parecen: ¿qué descubres? (2) · Cuento de 3 en 3 y de 4 en 4 (2) · ¿Suma o multiplicación? (2) · Filas y columnas (2) · Rectángulos de cuadritos: ¿cuántos hay? (2) · La tabla del 2: los dobles (2) · De una multiplicación que sé saco otra (2) · ¿Cuántos grupos puedo hacer? (2) · Pago el precio exacto (2) · ¿Cuánto es todo? Sumo los precios (2) · ¿Cuánto me dan de cambio? (2) · ¿Me alcanza? ¿Cuánto más cuesta? (2) · Pago con billetes en el mercado (2) · Mi alcancía: guardo y saco dinero (2) · El cubo y el prisma: ¿qué tienen igual? (2) · Recorto y armo un dado (2) · ¿Qué figura puedo armar con estas piezas? (2) · El mismo listón, dos unidades (2) · ¿Por qué salen números diferentes? (2) · Cuartas y pies: ventajas y problemas (2) · Pongo los largos en la recta numérica (2) · ¿Cuántas tazas, cuántas corcholatas? (2) · Del primero al décimo: ¿en qué lugar va? (3) · Sumo y resto decenas y centenas de cabeza (3) · Descubro la regla de la sucesión (3) · Sumas de tres cifras sin llevar (3) · Sumo por partes: centenas, decenas, unidades (3) · ¿Es razonable el resultado? (3) · Desagrupo una decena con bloques (3) · La resta en columnas, sin desagrupar (3) · Restas desagrupando (3) · Restas de tres cifras con transformación (3) · Cuando hay ceros: 500 − 236 (3) · ¿Quito o completo? Dos caminos para restar (3) · Sumas y restas revueltas (3) · ¿Qué datos necesito? (3) · Dibujo postes, árboles y cortes (3) · Invento problemas con una lista de precios (3) · Las tablas del 3 y del 4 (3) · Las tablas del 6 y del 7 (3) · Las tablas del 8 y del 9 (3) · Parto una multiplicación difícil (3) · La tabla de Pitágoras (3) · Comparo caminos y encuentro el error (3) · Reparto y escribo 12 ÷ 3 = 4 (3) · Contamos hasta 9,999 hacia adelante y hacia atrás (3) · Cuento a saltos grandes (3) · Por 10, por 20, por 30 (3) · Parto el número: 4 × 26 = 4 × 20 + 4 × 6 (3) · El rectángulo de las multiplicaciones parciales (3) · Si 3 cuestan $24, ¿cuánto cuestan 5? (3) · Pago con pocas monedas y billetes (3) · Mi plan de ahorro (3) · Partes iguales: ¿sí o no? (3) · Numerador y denominador (3) · Coloreo una fracción del grupo (3) · Estimo y mido: ¿metros o centímetros? (3) · Mido con la regla en centímetros (3) · Décimos y centésimos en el metro (3) · Centímetros y medios centímetros (3) · ¿Más o menos de un kilo? (3) · Medio kilo, cuarto de kilo, tres cuartos (3) · ¿Qué figuras forman una casa, una caja, un mueble? (3) · ¿Qué caja se arma con estas piezas? (3) · De frente, de lado y desde arriba (3) · Equilátero, isósceles, escaleno (3) · ¿Cuántos ejes de simetría tiene? (3) · ¿Es un eje de simetría? Doblo y compruebo (3) · Termino la figura en la cuadrícula (3) · La figura del otro lado del eje (3) · Y media: manecillas y pantalla (3) · Y cuarto, cuarto para las…, cinco minutos (3) · La hora en palabras (3) · La hora exacta, minuto a minuto (3) · Dibujo las manecillas de 5 en 5 minutos (3) · Preguntas a un horario y a una tabla (3) · Nuestro recorrido: lo hago, lo cuento, lo dibujo (K) · De un vistazo, como en el dado (K) · Formo una colección: justo esa cantidad (K) · ¿Qué número falta? (K) · Antes, después y en medio (K) · Primero, segundo, tercero en la fila (K) · Círculo, cuadrado, triángulo, rectángulo (K) · ¿Qué sigue? (K) · Patrones que crecen (K) · Patrones en sarapes, cercas y mosaicos (K) · Uno más, uno menos (K) · Quito: ¿cuántos quedan? (K) · Separo un número de muchas maneras (K) · ¿Cuántos escondo en la mano? (K) · Digo cuántos creo y luego cuento (K) · La tira me ayuda a comparar (K) · ¿Qué tapete cubre más? (K) · ¿Dónde cabe más agua? (K) · Vaso alto, vaso ancho: ¿hay la misma agua? (K) · Los siete días de la semana (K) · Puntos y rayas: los números mayas (K) · Digo la serie hasta 30 (K) · Cuento colecciones grandes (K) · Diez y ¿cuántos más? (K) · Los números que faltan hasta el 20 (K) · ¿Qué falta? El juego del pañuelo (K) · Código secreto: los números son letras (1) · Aguas y tortas: busco todas las maneras (2) · Pruebo, reviso y corrijo (2) · Clasifico en dos círculos (3) · Dibujo, pruebo, hago una tabla, empiezo por el final (3) · ¿Siempre, a veces o nunca? (3).

## Rulings

| Line or matter | Ruling | Reason |
|---|---|---|
| Which text | Preescolar: Programa Sintético de la Fase 2, Saberes, contenidos 4, 5, 6. 1.º and 2.º: Fase 3, contenidos 9 to 16. 3.º: Fase 4, contenidos 11 to 16, 18, 19 | es/c1/ROWS-FOR-LEAD.md. Every PDA of these contenidos for the grade has a lesson; gen.js prints none open. Contenidos 1 to 3 and 7 to 10 are natural science, space and community: es-adapt-world and es-adapt-p. |
| Numbers per year | 1.º written to 100, said to 120; 2.º to 1,000; 3.º to 9,999; 3.º de preescolar to 10, from June to 20, said to 30 | F3.SPC.9.G1, F3.SPC.9.G2, F4.SPC.11.G3. Thousands with a comma, decimals with a point, as in Mexican textbooks. |
| Signs < > = | In words in 1.º, written from September of 2.º | F3.SPC.9.G2.3 names the signs for 2.º; the textbook of 1.º already shows them (Trazos y números 1.º, p. 105), so a 1.º teacher may show them, no page needs them. |
| Written addition | 1.º none; 2.º with two digits and llevar; 3.º with three digits | F3.SPC.10.G1.2 says «sin hacer uso del algoritmo convencional», F3.SPC.10.G2.3 and F4.SPC.12.G3.1 name the algorithm. Layout read in Trazos y números 2.º, pp. 70–71, 75, 94, 96: letters C D U above, + at the left, the carried 1 above the next column. |
| Written subtraction | Only from October of 3.º; in 2.º with material, the number line and mental ways | F4.SPC.12.G3.2 (agrupamientos y algoritmo). Layout read in Desafíos matemáticos 3.º, p. 95: the digit is crossed out and the new one written above. The published pages G2-256, G2-513, G2-502, G3-360 are therefore 3.º lessons here. |
| Multiplication and division | 2.º equal groups, arrays, tables of 2, 5 and 10 and derived facts, sign ×; repartos without a written sign. 3.º tables of 3 to 9, products by tens and by parts, a ÷ b = c. Column multiplication, galera and residuo wait for 4.º | F3.SPC.11.G2, F4.SPC.13.G3 («suma de multiplicaciones parciales», «a ÷ b = c»). The textbook of 2.º shows a galera on pp. 102–104; the Programme places it in 4.º, and the Programme decides. |
| Reading of × | 5 × 2 is read «cinco por dos» and means «5 veces 2»: 5 groups of 2 | Trazos y números 2.º, pp. 40 and 44. G3-314 shows that the turned product is equal. |
| Fractions | Only in 3.º: medios, cuartos, octavos, dieciseisavos, sums and differences with strips; tercios and sextos of published pages are extra cards; no fractions on the number line | F4.SPC.11.G3.4 to 3.6 and F4.SPC.12.G3.4 name exactly these four. Tercios, quintos, sextos are 4.º. |
| 1/10 and 1/100 | Only on the metro (NEEDS es-math-8), no decimal number is written | F4.SPC.11.G3.7. Prices with 50 centavos are read, not calculated in columns. |
| Lengths, weight, capacity | 1.º and 2.º with own units (cuarta, clip, taza, corcholata); metro, decímetro, centímetro, kilo, litro with medios and cuartos from 3.º; no millimetre, no gram work, no millilitre, no kilometre | F3.SPC.14 and F4.SPC.16.G3.1. The published gram and millilitre pages (G2-260 to G2-263) are left in the catalogue. The textbook of 1.º names cm on p. 105; the Programme does not. |
| Perimeter and area | Not planned | Fase 4 places them in 4.º (F4.SPC.17). «Cuadritos» are counted in arrays and partial products without the word área; K-133 says «cubre más», because F2.SPC.6.GP3.2 names areas measured with own units. |
| Data | 1.º to 3.º tables, tables of frequency and pictograms; no bar graph, no chance | F3.SPC.16 and F4.SPC.19.G3.1; bar graphs are 4.º. Four sibling types that show bars elsewhere (G2-940, G2-847, G2-971, G3-632) are written with tables and pictograms: the source lines say how. |
| Clock | Full hours in 1.º (one lesson); half, quarter and minutes only in June of 3.º, analog and digital | F4.SPC.18.G3.1. Spoken «las tres y cuarto», «cuarto para las tres»; manecillas. |
| Ordinals | 1.º to 5.º in preescolar and in 1.º, to 10.º in 3.º | F2.SPC.4.GP3.6 and F4.SPC.11.G3.2. |
| Lengua materna | Lessons that count aloud invite the family’s own language; no page prints numbers in an indigenous language | F2.SPC.4.GP3.2, F4.SPC.11.G3.1 and 3.2 say «en su lengua materna … hasta donde sea posible». A printed list needs a speaker of that language and a source: none was available. |
| Maya numbers | One lesson in 3.º de preescolar (NEEDS es-math-10): dot, bar, shell, 0 to 10 | F2.SPC.4.GP3.11 names them. Only the signs, told as writing of the past; the note says that Maya peoples live today. |
| Money | Coins $1, $2, $5, $10, $20 and 50¢, notes $50, $100, $200, $500; no $20 note | Banco de México is withdrawing the $20 note (seen in search results, SOURCES.md); it stays valid, the coin is the usual one. Drawn money never copies a real note. Say «cambio», never «vuelto». |
| Marks | The child circles («Encierra»), or writes ✓; V / F from 2.º; sí / no before. A cross only takes away in a drawing | Same rule as YEAR-ADAPT.es.literacy.md. «Rodea» is not said in Mexico. |
| Thinking | One unit in each grade in December or January; each lesson stands on a PDA it really practises | The Programme has no goal for puzzles alone. |
| Three- and four-year-olds | Five theme weeks; the goal says what the adult does; nothing tests | F2.SPC.4 to 6, grado propuesto 1 and 2. The maths PDA that these weeks do not serve are listed under Theme weeks. |

## Crosswalk rows wanted

Goals a lesson here teaches and `frontend/content/curricula/es/crosswalk.json` does not yet name as «teaches» for its point. As data with a reason for each row: `C:/Users/rkgen/lcs-stage-d/stage-p/es/adapt-math/crosswalk-wanted.json` (the lead applies them; an id in brackets stands there as «prepares» today).

`1:numbers-in-play-nature-music` F3.SPC.9.G1.2 · `1:number-line-placement` F3.SPC.9.G1.3 · `K:compare-numbers-to-20` F3.SPC.9.G1.2 · `1:count-on-back-hops` (F3.SPC.9.G1.1) F3.SPC.10.G1.1 F3.SPC.10.G1.3 · `1:ordinal-numbers` F3.SPC.9.G1.2 · `K:number-bonds-k` (F3.SPC.10.G1.1) F2.SPC.4.GP3.5 · `1:add-within-10-models` F3.SPC.10.G1.3 · `1:time-read` F3.SPC.15.G1.1 (F4.SPC.18.G3.1) · `2:bundle-ten-ones` F3.SPC.9.G1.3 (F3.SPC.9.G2.2) · `K:teen-numbers` (F3.SPC.9.G1.2) F2.SPC.4.GP3.5 · `K:count-forward-missing` (F3.SPC.9.G1.1) · `1:odd-even-pairs` F3.SPC.9.G1.3 · `1:straight-curved-lines` F3.SPC.12.G1.1 · `1:build-cube-and-cuboid` F3.SPC.12.G1.1 · `1:build-from-a-model` F3.SPC.12.G1.1 · `1:fact-families` F3.SPC.10.G1.3 F3.SPC.10.G1.1 · `1:add-three-addends` F3.SPC.10.G1.3 · `1:sort-three-groups` F3.SPC.16.G1.1 · `K:compare-with-a-strip` (F3.SPC.14.G1.1) · `1:units-give-different-numbers` (F3.SPC.14.G1.1) · `K:heavy-light` (F3.SPC.14.G1.2) F2.SPC.6.GP2.3 · `1:compare-weights` (F3.SPC.14.G1.2) · `1:tens-and-ones` F3.SPC.9.G1.3 · `1:open-number-line` F3.SPC.10.G1.2 (F3.SPC.10.G2.4) F4.SPC.12.G3.3 · `1:mental-math-to-100` F3.SPC.10.G1.3 F3.SPC.9.G1.3 · `1:hundreds-chart` F3.SPC.9.G1.1 · `1:patterns-missing` F3.SPC.9.G1.3 · `K:number-bonds-20` F3.SPC.10.G1.3 · `2:hundreds-chart-moves` F3.SPC.9.G2.2 (F3.SPC.10.G2.4) · `1:true-false-equations` F3.SPC.9.G2.3 · `2:odd-even` F3.SPC.9.G2.2 · `2:number-line-not-from-zero` F3.SPC.9.G2.2 · `2:calendar` F3.SPC.16.G2.1 · `2:add-9-19-29` (F3.SPC.10.G2.4) · `2:two-step-word-problems` F3.SPC.10.G2.4 · `2:missing-number-anywhere` F3.SPC.10.G2.4 · `2:hundred-more-less` F3.SPC.9.G2.1 · `2:skip-count-5-10-100` F3.SPC.9.G2.1 · `2:add-with-blocks` (F3.SPC.10.G2.3) F3.SPC.10.G2.1 · `1:column-addition-with-a-carry` (F3.SPC.10.G2.3) · `3:column-regrouping` F3.SPC.10.G2.3 · `2:subtract-with-blocks` F3.SPC.10.G2.1 (F4.SPC.12.G3.2) · `2:jumps-on-the-line-to-1000` F3.SPC.10.G2.2 · `2:many-expressions-for-a-number` F3.SPC.10.G2.1 · `2:skip-count-3-4` F3.SPC.11.G2.1 · `2:add-or-multiply` F3.SPC.11.G2.2 · `1:equal-group-stories` (F3.SPC.11.G2.1) · `3:mult-number-line` F3.SPC.11.G2.3 · `3:times-tables` F3.SPC.11.G2.3 F4.SPC.13.G3.1 · `2:tables-1-to-5-and-10-mixed` F3.SPC.11.G2.3 · `3:muldiv-word-problems` F3.SPC.11.G2.4 F4.SPC.13.G3.1 · `2:choose-the-operation` F3.SPC.11.G2.4 F3.SPC.11.G2.2 · `2:shopping-money` F3.SPC.10.G2.4 F4.SPC.12.G3.3 · `2:saving-deposits-withdrawals` F3.SPC.10.G2.4 · `2:solids-in-real-life` (F3.SPC.12.G2.1) · `2:flat-or-solid` (F3.SPC.12.G2.1) · `2:3d-faces-edges-vertices` (F3.SPC.12.G2.1) · `2:cube-buildings-plans` (F3.SPC.12.G2.1) · `1:shapes-on-dot-paper` F3.SPC.13.G2.1 · `2:tangram-orientation` (F3.SPC.13.G2.1) · `1:tangram-compose` (F3.SPC.13.G2.1) · `2:lengths-on-the-number-line` F3.SPC.14.G2.1 · `2:cups-and-bottle-caps` F3.SPC.14.G2.2 · `2:compare-order-3-digit` F4.SPC.11.G3.3 · `3:estimate-by-rounding` F4.SPC.12.G3.1 · `3:check-results` (F4.SPC.12.G3.2) · `3:word-problems-with-sketch` (F4.SPC.12.G3.1) F4.SPC.12.G3.2 · `3:invent-word-problems` (F4.SPC.12.G3.1) F4.SPC.12.G3.2 · `3:clever-calculating` F4.SPC.13.G3.4 F4.SPC.13.G3.3 · `3:operation-words` F4.SPC.13.G3.2 · `3:count-to-9999-both-ways` F4.SPC.11.G3.1 · `3:arithmetic-patterns` F4.SPC.11.G3.1 · `3:times-as-many` (F4.SPC.13.G3.1) F4.SPC.13.G3.2 · `3:two-step-word-problems` F4.SPC.13.G3.1 · `3:quantity-and-price` F4.SPC.13.G3.1 · `3:savings-plans-decisions` (F4.SPC.13.G3.2) · `2:more-parts-smaller-parts` (F4.SPC.11.G3.4) F4.SPC.11.G3.5 · `2:fraction-of-a-set` F4.SPC.11.G3.5 · `3:fractions-sums-of-unit-fractions` (F4.SPC.12.G3.4) · `2:fractions-same-denominator` (F4.SPC.12.G3.4) · `2:estimate-lengths` (F4.SPC.16.G3.1) · `2:measure-with-ruler` (F4.SPC.16.G3.1) · `3:tenths-hundredths-on-the-metre` F4.SPC.11.G3.7 · `3:line-plot-halves` F4.SPC.16.G3.1 · `2:mass-grams` (F4.SPC.16.G3.1) · `3:weight-word-problems` F4.SPC.12.G3.1 · `3:views-of-solids` (F4.SPC.14.G3.1) · `3:triangles-by-their-sides` F4.SPC.15.G3.1 · `2:symmetry-line` (F4.SPC.15.G3.1) · `2:symmetry-complete` (F4.SPC.15.G3.1) · `3:add-subtract-time` (F4.SPC.18.G3.1) · `3:two-way-table` (F4.SPC.19.G3.1) · `3:questions-about-data` F4.SPC.18.G3.1 · `K:position-words` F2.SPC.5.GP3.2 · `K:gym-course-on-paper` F2.SPC.5.GP3.3 · `K:one-to-one` (F2.SPC.4.GP3.3) F2.SPC.4.GP3.5 F2.SPC.4.GP1.3 F2.SPC.4.GP2.6 · `K:subitize` (F2.SPC.4.GP3.2) · `K:count-out-n` F2.SPC.4.GP3.5 · `K:numbers-around-us` F2.SPC.4.GP3.4 F2.SPC.4.GP3.1 · `K:numeral-formation` (F2.SPC.4.GP3.4) · `K:compose-shapes` F2.SPC.5.GP3.7 · `K:faces-of-solids` F2.SPC.5.GP3.7 F2.SPC.5.GP2.5 F2.SPC.5.GP1.3 · `K:patterns` (F2.SPC.5.GP3.6) · `K:patterns-around-us` (F2.SPC.5.GP3.6) · `K:estimate` F2.SPC.4.GP3.10 · `K:compare-size-extremes` (F2.SPC.6.GP3.1) F2.SPC.6.GP2.1 · `K:my-day` F2.SPC.6.GP3.5 · `K:days-of-week` (F2.SPC.6.GP3.6) · `K:tally-marks` F2.SPC.4.GP3.7 · `K:maya-dots-and-bars` F2.SPC.4.GP3.11 · `K:same-different-visual` F2.SPC.4.GP3.5 · `K:spot-the-difference` F2.SPC.4.GP3.3 · `K:shadow-closure` F2.SPC.5.GP3.4 · `K:what-is-missing` F2.SPC.4.GP3.5 · `K:mazes` F2.SPC.5.GP3.2 · `K:grid-copy` F2.SPC.5.GP3.5 · `1:find-the-differences` F3.SPC.9.G1.2 · `1:mazes` F3.SPC.14.G1.1 · `1:picture-sudoku` F3.SPC.16.G1.1 · `1:logic-picture-clues` F3.SPC.16.G1.1 · `1:secret-code` F3.SPC.9.G1.2 · `2:find-differences` F3.SPC.9.G2.2 · `2:logic-grid` F3.SPC.16.G2.1 · `2:find-all-combinations` F3.SPC.11.G2.1 · `2:guess-and-check` (F3.SPC.10.G2.3) · `3:two-attribute-sort` F4.SPC.15.G3.1 · `3:logic-grids` F4.SPC.19.G3.1 · `3:latin-square-sudoku` F4.SPC.19.G3.1 · `3:magic-squares` F4.SPC.12.G3.3 · `3:choose-a-strategy` (F4.SPC.12.G3.1) (F4.SPC.13.G3.2) · `3:always-sometimes-never` F4.SPC.13.G3.4 F4.SPC.11.G3.3 · `K:finish-the-rhyme` (F2.LEN.3.GP1.1) F2.LEN.3.GP2.2 · `P:how-many-are-we` F2.SPC.4.GP1.5 F2.SPC.4.GP2.3 · `K:move-and-count` F2.SPC.4.GP1.2 F2.SPC.4.GP2.2 · `K:plan-count-measure` F2.SPC.4.GP1.4 F2.SPC.4.GP2.6 · `K:take-turns-share` F2.LEN.1.GP1.3 · `K:teach-a-game` F2.HC.2.GP1.1 F2.HC.5.GP2.2 F2.LEN.3.GP1.2 · `K:describe-and-say-more` F2.LEN.1.GP1.1 F2.LEN.1.GP2.1 · `K:scene-search` F2.SPC.5.GP1.3 F2.SPC.5.GP2.6 · `P:build-like-the-picture` F2.SPC.5.GP1.5 F2.SPC.5.GP2.8 F2.SPC.5.GP2.1 · `K:build-towers-bridges` F2.SPC.8.GP2.1 F2.SPC.9.GP1.3 · `P:movement-course` F2.HC.2.GP1.1 F2.SPC.5.GP1.1 F2.SPC.5.GP2.2 · `P:nature-pattern-mat` F2.SPC.5.GP1.4 · `K:pre-writing-strokes` F2.HC.3.GP1.1 F2.HC.2.GP1.2 · `K:opposites` F2.LEN.1.GP1.1 F2.LEN.3.GP1.3 · `P:which-way-is-longer` F2.SPC.6.GP1.2 F2.SPC.6.GP2.2 · `K:sink-float` F2.SPC.8.GP1.1 F2.SPC.8.GP2.1 · `K:act-out-verbs` F2.HC.2.GP1.2 F2.HC.2.GP2.1 · `K:print-around-us` F2.LEN.7.GP1.2 · `K:compare-groups` F2.SPC.4.GP2.5 · `K:count-and-mark` F2.SPC.4.GP2.8 F2.SPC.4.GP2.1 F2.SPC.4.GP1.5 · `K:pay-with-whole-euros` F2.SPC.4.GP2.7 F2.SPC.4.GP1.1 · `K:moves-on-a-track` F2.SPC.4.GP2.1 · `P:kitchen-lab` F2.SPC.8.GP2.1 F2.HC.7.GP1.2 F2.HC.7.GP1.3 · `K:invent-a-game` F2.HC.5.GP2.1 F2.HC.5.GP1.3

## NEEDS table

Eleven new pages; each has three levels (P: two ages). New teaching points are needed for all of them. Numbers: see Packages.

### Tercero de preescolar (1)

| id | Grade | Point (unit) | Title | What the child does | easy / core / hard | Lines | Page package |
|---|---|---|---|---|---|---|---|
| es-math-10 | K | K:maya-dots-and-bars (esk-mat-datos-tiendita) | Puntos y rayas: los números mayas | The child learns that the Maya wrote numbers with a dot for one, a bar for five and a shell for zero, lays them with beans and popotes and reads and writes numbers up to ten that way. | Told by the adult: «Hace mucho tiempo los mayas escribían los números con puntos y rayas. Un punto es uno, una raya es cinco. Los puntos van arriba de la raya. Un caracol es cero. En el sureste de México y en Centroamérica viven hoy muchos pueblos mayas.» (source: Múltiples lenguajes. Trazos y números 1.º, p. 104, opened, for the signs). Beans = dots, popotes = bars. Level 1: count dots: 1, 3, 2, 4 and join with 1, 2, 3, 4; the bar = 5. Level 2: read: raya and one dot [6], raya and three dots [8], two rayas [10], raya and four dots [9]; the shell [0]; one of three digits. Level 3: write 7 [raya, two dots], 5 [raya], 10 [two rayas]; who wrote 6 well: bar below with one dot above* / six dots; how old are you in Maya numbers? [5: one bar; 6: bar and dot]. Only signs, no pyramids, no costume. | F2.SPC.4.GP3.11 | 1 |

### Primer grado (1)

| id | Grade | Point (unit) | Title | What the child does | easy / core / hard | Lines | Page package |
|---|---|---|---|---|---|---|---|
| es-math-1 | 1 | 1:straight-curved-lines (es1-mat-figuras-cuerpos) | Líneas rectas y curvas, caras planas y curvas | The child looks at drawn lines and at real things, says whether a line is straight or curved and whether a face is flat or curved, traces it and draws one of its own. It touches real things first: una caja, una lata, una pelota, un vaso, un libro. The page is about lines and faces; names of solids are not asked. | Level 1: eight lines, circle the straight ones in one colour and the curved ones in another: orilla de la mesa [recta], aro [curva], cuerda tensa [recta], ola [curva], raya del cuaderno [recta], camino de la víbora [curva], poste [recta], arcoíris [curva]. Level 2: finger over the thing: is the coloured face flat or curved? tapa de la caja [plana], lado de la lata [curva], tapa de la lata [plana], pelota [curva], portada del libro [plana], cono de nieve, lado [curva]; ✓ in a table with two columns «cara plana», «cara curva». Level 3: which things have flat AND curved faces? lata [both], caja [only flat], pelota [only curved], vela [both], dado [only flat]; then draw a house with only straight lines and a snail with only curved ones; «¿Cuál rueda? ¿Por qué?» [lata, pelota, vela: they have a curved face]. Words: línea recta, línea curva, cara plana, cara curva. Drawings of solids with visible edges and a light grey shade on the curved face. | F3.SPC.12.G1.1 | 1 |

### Segundo grado (5)

| id | Grade | Point (unit) | Title | What the child does | easy / core / hard | Lines | Page package |
|---|---|---|---|---|---|---|---|
| es-math-2 | 2 | 2:jumps-on-the-line-to-1000 (es2-mat-recta-mil) | La rana en la recta: avanzo y retrocedo | A number line with ten steps somewhere between 0 and 1,000; the child draws the jump of a sum to the right and the jump of a subtraction to the left, writes where the frog lands and, later, writes the operation for drawn jumps. | One line per task, 10 or 11 ticks, every tick labelled at level 1, every second at level 2, only the first and the last at level 3. Level 1: 240–250: 241 + 5 [246]; 248 − 4 [244]; 530–540: 532 + 6 [538]; 539 − 7 [532]. Level 2: two jumps: 299 + 10 − 4 [305] on 299–309; 484 + 6 − 3 [487] on 480–490; 597 + 5 − 2 [600] on 595–605; which operation do the drawn jumps show? 715 to 721, back to 719: 715 + 6 − 2* / 715 − 6 + 2 / 721 + 6 − 2. Level 3: line by tens 400–500: «La rana está en el 450. Avanza 30 y retrocede 10. ¿Dónde está?» [470]; 350 + _ = 380 [30]; _ − 20 = 640 [660]; «En la escuela había 185 boletos. Trajeron 10 más y se usaron 5. ¿Cuántos hay?» [190]: draw the jumps and write the operation. The example 362 + 7 − 2 stands in the textbook (p. 87): do not use it. Words: avanzo, retrocedo, a la derecha, a la izquierda. | F3.SPC.10.G2.2 | 2 |
| es-math-3 | 2 | 2:many-expressions-for-a-number (es2-mat-recta-mil) | Un número, muchas expresiones: 450 = 500 − 50 | The child finds sums and subtractions that make the same number below 1,000, completes them and invents its own; a tarjeta of notes and coins ($100, $10, $1 drawn as plain cards) helps. | Level 1: number in the middle 250: circle all that give 250: 200 + 50*, 100 + 150*, 300 − 50*, 205 + 5, 200 + 5; then 320: 300 + 20*, 400 − 80*, 302 + 0, 310 + 10*. Level 2: complete: 480 = 400 + _ [80]; 480 = 500 − _ [20]; 480 = _ + 240 [240]; 365 = 300 + 60 + _ [5]; 365 = 400 − _ [35]; which one does not belong to 720? 700 + 20 / 800 − 80 / 600 + 120 / 700 − 20* [680]. Level 3: write four expressions for 640, at least one with − [any that are right; the key shows 600 + 40, 700 − 60, 320 + 320, 500 + 140]; who has the same number? Itzel 350 + 150, Mateo 600 − 100, Diego 250 + 200, Camila 900 − 400 [Itzel, Mateo, Camila: 500; Diego has 450]. No column calculation is needed. | F3.SPC.10.G2.1 | 2 |
| es-math-4 | 2 | 2:add-or-multiply (es2-mat-multiplicar) | ¿Suma o multiplicación? | The child looks whether all groups of a story have the same amount: then it is a multiplication (and a repeated addition); if the amounts are different it stays an addition. It chooses, writes the operation, solves it and says why. | Level 1: six pictures with one sentence read aloud: circle «grupos iguales» or «grupos diferentes»: 3 bolsas con 4 canicas cada una [iguales]; platos con 3, 5 y 4 guayabas [diferentes]; 4 macetas con 2 flores cada una [iguales]; 2 cajas con 6 crayones cada una [iguales]; montones de 7, 2 y 7 hojas [diferentes]; 5 pares de zapatos [iguales]. Level 2: choose of two operations and solve: «En la mesa hay 5 platos con 2 quesadillas cada uno.» 5 × 2* / 5 + 2 [10]; «Regina tiene 6 ligas rojas, 3 azules y 8 verdes.» 6 + 3 + 8* / 3 × 6 [17]; «Hay 4 triciclos con 3 ruedas cada uno.» 4 × 3* / 4 + 3 [12]; «Santiago leyó 7 páginas el lunes, 5 el martes y 7 el miércoles.» 7 + 5 + 7* / 3 × 7 [19]. Level 3: V / F: «5 + 5 + 5 es lo mismo que 3 × 5» [V], «Toda suma se puede escribir como una sola multiplicación» [F: 6 + 3 + 8 cannot]; change one number so that the story becomes a multiplication: «Una caja con 4 lápices, otra con 4 y otra con 5» [the last one 4: 3 × 4 = 12]; write one story with grupos iguales and one with grupos diferentes about elotes. | F3.SPC.11.G2.2 | 2 |
| es-math-5 | 2 | 2:lengths-on-the-number-line (es2-mat-medir) | Pongo los largos en la recta numérica | The child measures with one arbitrary unit (a palito printed at the top of the page), writes the number, marks each length as a point on a number line and reads from the line which is longest and by how much. | The palito is 2 cm on paper but the page never says cm. Level 1: measured already: goma 2, crayón 4, pincel 7, regla de madera 9 palitos: put each picture letter on the line 0–10 [G 2, C 4, P 7, R 9]; which is longest? [regla]; between which two lies the crayón? [goma y pincel]. Level 2: measure five ribbons of 3, 6, 4, 7 and 5 palitos, write, mark A to E on the line, order from shortest [A, C, E, B, D]; longest minus shortest [4]. Level 3: estimate, then measure two ribbons that wind in a right angle (3 and 4 palitos: [7]; 5 and 1: [6]); «El tapete mide 12 cuartas y la mesa 8» on a line by twos 0–14: how many cuartas more? [4]; 1 popote = 2 palitos: which is longer, 7 popotes or 12 palitos? [7 popotes: 14 palitos]: mark both on one line of palitos. | F3.SPC.14.G2.1 | 2 |
| es-math-6 | 2 | 2:cups-and-bottle-caps (es2-mat-medir) | ¿Cuántas tazas, cuántas corcholatas? | The child compares what containers hold by counting tazas and what things weigh by counting corcholatas on a balanza, writes the numbers, draws the result and orders. Water, tazas and a balanza of a coat hanger come first. | Level 1, capacidad: botella 4 tazas, jarra 8, olla 12, cubeta 20 (cups drawn to count at the first two): write and order from least [botella, jarra, olla, cubeta]; which holds more, two botellas or one jarra? [the same: 8]. Level 2, masa: the balanza is level: lápiz = 3 corcholatas, goma = 10, trompo = 25: which weighs most? [trompo]; lápiz and goma together [13]; how many more does the trompo weigh than the goma? [15]; draw the corcholatas for the goma. Level 3: another unit: the same jarra needs 8 tazas or 4 vasos: which unit holds more? [el vaso]; for 5 vasos how many tazas? [10]; V / F: «La jarra que es más alta siempre tiene más agua» [F]; «Si dos cosas pesan igual, la balanza queda pareja» [V]; what can you not find out: jarra of 8 tazas and olla of 5 vasos? With 1 vaso = 2 tazas: [olla 10 tazas, more]. The weights are of real size (a corcholata about 2 g) but the page names no grams. Words: le cabe, pesa, pareja. | F3.SPC.14.G2.2 | 2 |

### Tercer grado (3)

| id | Grade | Point (unit) | Title | What the child does | easy / core / hard | Lines | Page package |
|---|---|---|---|---|---|---|---|
| es-math-7 | 3 | 3:count-to-9999-both-ways (es3-mat-numeros-9999) | Contamos hasta 9,999 hacia adelante y hacia atrás | The child says the series aloud from any number of up to four digits, up and down, by 1, 10, 100 and 1,000, and writes the numbers that are missing in a strip; the crossing points (…999 to …000) get their own strips. | One strip of 7 boxes per task; first said aloud with a partner. Level 1: 1,996 to 2,002 [1,996 1,997 1,998 1,999 2,000 2,001 2,002] with three gaps; back from 3,004: 3,004, 3,003, _, _, 3,000, _, 2,998 [3,002, 3,001, 2,999]; by 100: 1,700, 1,800, _, _, 2,100 [1,900, 2,000]. Level 2: by 10 back from 5,030: 5,030, 5,020, _, 5,000, _, _ [5,010, 4,990, 4,980]; by 1,000: 2,450, _, 4,450, _, 6,450 [3,450, 5,450]; one number is wrong: 7,898, 7,899, 8,000, 7,901 [8,000: 7,900]. Level 3: find the rule: 9,999, 9,899, 9,799, _ [cada vez 100 menos: 9,699]; «Empiezo en 8,985 y cuento 20 hacia adelante. ¿Paso por 9,000?» [sí]; which is the last number of four digits? [9,999] and which comes after it? [10,000: diez mil, only told]. The strip says numbers with digits and the words are said aloud: tres mil noventa y nueve, tres mil cien. Where a child speaks a lengua originaria, count as far as the family can. | F4.SPC.11.G3.1 | 3 |
| es-math-8 | 3 | 3:tenths-hundredths-on-the-metre (es3-mat-longitud) | Décimos y centésimos en el metro | The metro graduado is the whole: 10 decímetros are 10 décimos, 100 centímetros are 100 centésimos. The child finds and writes 1/10 m, 3/10 m, 1/100 m, 25/100 m on a drawn metro and with the real metro of the classroom. No decimal number is written. | The metro is drawn as a band of 10 dm in two colours; under it one dm enlarged with its 10 cm. Level 1: how many dm in 1 m? [10]: 1 dm = [1/10] de metro; how many cm? [100]: 1 cm = [1/100] de metro; mark 1/10, 4/10, 9/10 on the band. Level 2: 7 dm = [7/10] de metro; 20 cm = [2/10]; 13 cm = [13/100]; 50 cm = [5/10] = [50/100] = [1/2]; which is longer: 1/10 m* / 1/100 m. Level 3: 1/4 m = 25 cm = [25/100]; order 3/10 m, 1/100 m, 1/2 m, 9/100 m [1/100, 9/100, 3/10, 1/2]; «Una lombriz avanza 1/10 de metro cada minuto. ¿En cuántos minutos avanza 1 metro?» [10]; V / F: «10/100 m = 1/10 m» [V]. Cut-out strip of 1 dm to measure at home. Ten strips glued make the metro of the family. | F4.SPC.11.G3.7 | 3 |
| es-math-9 | 3 | 3:triangles-by-their-sides (es3-mat-triangulos-simetria) | Equilátero, isósceles, escaleno | On dot paper and on a net of triangles the child looks how many sides of a triangle are equal, names it, draws one of each kind, sorts a set by its own criterion and says which it used; then it finds the axes of symmetry. | Equal sides carry a little stroke at level 1; at level 2 the child measures with a strip of paper; at level 3 it reasons from the grid. Names: equilátero (3 lados iguales), isósceles (2 lados iguales), escaleno (ninguno igual). Level 1: circle the name: sides 5, 5, 5 [equilátero]; 6, 6, 3 [isósceles]; 4, 5, 6 [escaleno]; draw on the net of triangles an equilátero of side 3. Level 2: six triangles in different positions, two of each kind: table with three columns; how many axes of symmetry: equilátero [3], isósceles [1], escaleno [0]: fold cut-outs. Level 3: on square dot paper: base 4 steps, vertex above the middle [isósceles], vertex above the end [with height 4 isósceles, with height 3 escaleno: 3, 4, 5]; V / F: «Un triángulo puede tener 4 vértices» [F], «Si giro un triángulo isósceles, deja de ser isósceles» [F]; two children sort the same six triangles: one by equal sides, one by having a square corner: write the criterion of each. An equilátero has also two equal sides: if a child says so, it is right; the page uses the name that says most. The drawing on dots of p. 66 of Trazos y números 2.º is a good first look. | F4.SPC.15.G3.1 | 3 |

### Preescolar, 3 y 4 años (1)

| id | Point (theme) | Title | What the child does | 3 years / 4 years | Lines | Page package |
|---|---|---|---|---|---|---|
| es-math-11 | P:which-way-is-longer (esp-mat-largo-pesado) | ¿Qué camino es más largo? | Two ways to the same place are walked, then looked at in a picture; the child says which is longer or which place is nearer and checks with steps, little stones or a string. | 3 years: two ways from the bear to the honey: a straight one and one with a big loop: trace both with a finger, circle the longer [the one with the loop]; whose house is nearer to the tree: the bird’s (2 stones) or the rabbit’s (5 stones)? [the bird’s]. 4 years: three ways of a snail with stones laid on them: 4, 7, 5: count: longest [7], shortest [4]; guess first which place is farther from the school: the park or the shop, then count the steps drawn: parque 6, tienda 3 [parque]. How can we find out? with pasos, with a cuerda, with piedras: every way is right. | F2.SPC.6.GP1.2 F2.SPC.6.GP2.2 | 1 |

## Sibling list

Type → what must be native. Every page is written new in Mexican Spanish: names, instructions, teacher text, key. The last column is the source line.

### Preescolar, 3 y 4 años (18 lines)

| Type | Page today | Published in | Package | Mexican lesson | What must be native |
|---|---|---|---|---|---|
| K-157 | how many are we | fr, fi, nl, no, sv | 1 | ¿Cuántos vinimos hoy? (esp-mat-cuantos-somos) | 3 years: 3 children, 2 stones: put one more. 4 years: 5 children in the ring, 1 at home: who is missing? Names Sofía, Mateo, Itzel, Emiliano, Renata. Say «pasar lista»; the sheet is an offer after the count. |
| K-088 | move and count | fr, fi, nl, no, sv | 1 | Números que se cantan (esp-mat-cuantos-somos) | The traditional song goes up one elephant each verse: un elefante, dos elefantes, tres elefantes; only the first line is quoted. Sheet: elephants on the web 1, 2, 3 (3 years), to 5 (4 years): one palmada for each. Where a family sings numbers in another language, that song is welcome and is learned from them; do not print one that nobody checked. |
| K-781 | let us plan cups apples and paper chains | de | 1 | La fiesta de los osos: ¿alcanza? (esp-mat-cuantos-somos) | 3 years: 3 osos, 2 vasos [1]; 4 years: 6 osos, 4 vasos [2], 5 platos [1]. Things: vaso, plato, servilleta. A party of the bears, no birthday that leaves somebody out. |
| K-713 | taking turns and sharing | fr, fi, de, nl, no, sv, en | 1 | Te toca a ti, me toca a mí (esp-mat-cuantos-somos) | columpio, resbaladilla, triciclo as things one takes turns with; «Me toca», «Te toca», «Espérame». A picture that is not kind is not crossed out: the friends who wait are circled. |
| K-153 | build like the picture | fr, fi, nl, no, sv | 1 | Construyo como en el dibujo (esp-mat-formas) | 3 years: three blocks: azul abajo, rojo arriba, amarillo al lado. 4 years: five blocks with a roof: arriba, abajo, delante, detrás, al lado. |
| K-822 | flat shapes on solid shapes | fr, fi, nl, en | 1 | Sellos con cajas: ¿qué forma sale? (esp-mat-formas) | tubo de cartón [círculo], cubo de madera [cuadrado], caja larga [rectángulo]; two choices for 3 years. |
| K-749 | we build towers and bridges | fr, fi, de, nl, no, sv | 1 | Una torre y un puente (esp-mat-formas) | torre, puente, bloques, cajas, tapas; no named monument. Three towers: which is the tallest? [the one with four blocks]. |
| K-152 | movement course | fr, fi, nl, no, sv | 1 | El circuito: arriba, abajo, a través (esp-mat-formas) | sobre la banca, debajo de la mesa, dentro del aro, alrededor del cono; also a way for a child who does not climb. |
| K-154 | nature pattern mat | fr, fi, nl, no, sv | 1 | Hoja, piedra, hoja, piedra (esp-mat-patrones) | 3 years: hoja, piedra, hoja, piedra, [hoja]. 4 years: vaina, vaina, hoja, vaina, vaina, [hoja]. Things: hoja, piedra, palito, vaina, concha. |
| K-986 | lantern patterns what comes next | fr, fi, de, nl, no, sv | 1 | La guirnalda de faroles (esp-mat-patrones) | The type draws a row of lanterns: «faroles de papel» for the patio of the feast. 3 years: rosa, amarillo, rosa, amarillo, [rosa]. 4 years: azul, azul, verde, azul, azul, [verde]. |
| K-182 | patterns around us find copy continue | de | 1 | Rayas y puntos a mi alrededor (esp-mat-patrones) | mosaicos, playera a rayas, cerca, sombrilla; two of them show the same row: match. |
| K-885 | which holds more | fr, fi, de, nl, no, sv, en | 1 | ¿Dónde cabe más agua? (esp-mat-largo-pesado) | 3 years: taza or cubeta [cubeta]. 4 years: vaso, jarra, cubeta: from the one that holds least [vaso, jarra, cubeta]. The water goes to the plants afterwards. |
| K-935 | walk creep hop act out movements | fr, fi, de, nl, da, no, sv | 1 | Me arrastro como serpiente, camino de puntitas (esp-mat-largo-pesado) | Actions: arrastrarse, saltar, caminar de puntitas, girar, pisar fuerte; three pictures for 3 years, five for 4: the adult says the word, the child does it and then points to the picture. Words for heavy: pesado; for light: ligero, never liviano. |
| K-772 | count and mark one number for each | en | 1 | Contamos de muchas maneras (esp-mat-tiendita) | 3 years: 3 bolillos, one dot under each; 4 years: 5 conchas, one mark for each, and the picture of three children who count the same 5 in three ways: with fingers, by moving them, with little lines: all three are right: colour the way that is yours. No number has to be written. |
| K-139 | play shop whole euros dutch | fi, nl | 1 | Compro y vendo en la tiendita (esp-mat-tiendita) | Money of the game = corcholatas or plain circles with 1 or 2; prices manzana 1, pan 2, pelota 3 (invented): 3 years: give as many corcholatas as the price shows (1, 2); 4 years: 3 with one circle of 2 and one of 1. A real note or coin is looked at once with the adult. |
| K-160 | goose game moves french | fr, fi | 1 | Tiro el dado y avanzo (esp-mat-tiendita) | Track of 8 squares, die with 1, 2, 3; «avanzo dos», «regreso uno», «te toca»; salida and meta. The goose stays a bird of the pond, called pato. |
| K-796 | the kitchen as a lab our picture recipe | fr, fi, de, nl, no, sv | 1 | La receta con dibujos (esp-mat-tiendita) | Tortillas in pictures: masa de maíz 2 tazas, agua 1 vaso, amasar, hacer bolitas, aplastar, comal (only the adult). Allergies: ask the families. 3 years: put two pictures in order; 4 years: four pictures and count the tazas [2]. |
| K-100 | invent a game | fi, sv | 1 | Inventamos un juego (esp-mat-tiendita) | Words of play: «se vale», «no se vale», base, ya, se acabó; the rules are dictated to the adult. |

### Tercero de preescolar (20 lines)

| Type | Page today | Published in | Package | Mexican lesson | What must be native |
|---|---|---|---|---|---|
| K-090 | gym course on paper | fr | 1 | Nuestro recorrido: lo hago, lo cuento, lo dibujo (esk-mat-donde-esta) | Course of the patio in five stations, in this order: 1 camino sobre la cuerda, 2 paso por debajo de la mesa, 3 salto dentro del aro, 4 doy la vuelta alrededor del cono, 5 llego al árbol. The educadora reads, the child numbers the pictures. Level 1: three stations (1, 3, 5) with 1 to 3; before the aro I go … [sobre la cuerda]. Level 2: five stations with 1 to 5; which is the last? [el árbol]; what do I pass from below? [la mesa]. Level 3: draw the way from «mi casa» (left below) to «mi escuela» (right above) on a plan with árbol, tienda and parque: «pasa cerca de la tienda y lejos del parque» [any line that touches the shop’s street and not the park’s]; tell it to a friend with cerca, lejos, delante, detrás. |
| K-129 | zero not one left dutch | fi, nl | 1 | El cero: ya no hay nada (esk-mat-cuento) | Zero = «nada», «ninguno», the empty plate. Level 1: circle the empty plate of three; trace four zeros. Level 2: how many tamales on the plate? 2, 0, 3, 0, 1: one of three digits each. Level 3: told: 4 globos, all fly away: how many are left? [0]; 5 guayabas, I eat 1 [4]; 3 velas, all are blown out: how many still burn? [0]; countdown 5, 4, 3, 2, 1, 0: write the 3 and the 0. |
| K-955 | number detectives where are the numbers | fi, de, nl | 1 | ¿Dónde viven los números? (esk-mat-numeros) | Numbers of a Mexican street and home: número de la casa 12, ruta del camión 5, precio $8, playera 10, velas 6, calendario, reloj, teléfono. 911 = número de emergencias, read «nueve, uno, uno». Level 1: find the digit in the picture, one of three: casa 7, camión 5, playera 9, pastel 6. Level 2: what does the number tell? the price $8 [cuánto cuesta], the house 12 [dónde vivo], six candles [cuántos años cumple]. Level 3: which number helps? to call for help [911], to take the right bus [5]; draw your house or your door with its number (or a number you like). |
| K-822 | flat shapes on solid shapes | fr, fi, nl, en | 1 | Sellos de cuerpos: ¿qué huella dejan? (esk-mat-formas) | Things dipped in paint: lata [círculo], dado [cuadrado], caja de cerillos, empty and big in the drawing [rectángulo], tambor [círculo], vela gruesa [círculo], cubo de madera [cuadrado]. Level 1: which mark does it leave from below? one of three shapes. Level 2: which thing left this mark? rectangle: caja* / lata / dado; circle: lata* / caja / dado; two things leave the same mark: lata and [tambor]. Level 3: first imagine, then try: a pirámide de madera with a square base: from below [cuadrado], from the side [triángulo]; draw the marks of two things you tried. |
| K-182 | patterns around us find copy continue | de | 1 | Patrones en sarapes, cercas y mosaicos (esk-mat-patrones) | Things of Mexico without naming one people: sarape a rayas (rosa, amarillo, rosa, amarillo), mosaico del piso (azul, blanco), cerca (tabla larga, tabla corta), collar de cuentas, guirnalda de papel. Level 1: circle the 3 of 5 that have a pattern (sarape, cerca, mosaico; not: montón de piedras, nube). Level 2: go on with 3: collar rojo, rojo, verde, rojo, rojo, verde: [rojo, rojo, verde]; guirnalda círculo, triángulo, estrella, círculo, triángulo: [estrella, círculo, triángulo]. Level 3: the error in the row rosa, azul, rosa, rosa, rosa, azul [the fourth should be azul]; colour your own sarape with a pattern that begins again at least three times. |
| K-161 | before and after french | fr, fi | 1 | ¿Qué cambió? ¿Llegaron o se fueron? (esk-mat-junto-quito) | Before and after, up to 7. Things: pelota, carrito, crayón, muñeca de trapo, cubeta, libro. Level 1: how many came? 2 then 4 [2]; 1 then 4 [3]; 4 then 5 [1]; 3 then 5 [2]. Level 2: came or went? 5 then 3 [se fueron 2]; 2 then 6 [llegaron 4]; 6 then 5 [se fue 1]; 4 then 7 [llegaron 3]. Level 3: told: «Había 5 crayones. Mateo se durmió. Ahora hay 2. ¿Cuántos faltan?» [3]; «Hay 3 sillas y somos 6. ¿Cuántas traemos?» [3]; make a change for a friend under a cloth. |
| K-821 | show how you solved it within 10 | fi, sv, en | 1 | Te cuento cómo lo hice (esk-mat-junto-quito) | Stories read aloud; the child draws, uses fingers or things, writes only the number of the answer; a marco de diez may help, no operation. Level 1: «En el patio hay 4 niñas. Llegan 2 niños. ¿Cuántos juegan?» [6]; «Regina tiene 5 mandarinas. Regala 1.» [4]. Level 2: «Ángel tiene 3 canicas y Sofía 5. ¿Cuántas juntan?» [8]; «En la rama hay 7 pájaros. Vuelan 3.» [4]; colour how you did it: with fingers, with a drawing, counting on. Level 3: «Yaretzi tiene 6 estampas, Tadeo 4. ¿Cuántas le faltan a Tadeo para tener igual?» [2]; two ways of two children are drawn (one counts all, one starts from the bigger number): which is like yours? both are right; invent a problem for the group. |
| K-792 | craft workshop how many strips for the chain | de | 1 | La tira me ayuda a comparar (esk-mat-mido) | Two things that cannot be put side by side (ventana and puerta) are compared with a strip of paper: the intermediary. Level 1: the chain and the strip: is the chain longer, shorter or the same as the strip? [larga], [corta], [igual], three pictures. Level 2: how many strips long is each guirnalda? 3, 5, 2 [count]; which is longest? [5]; which shortest? [2]; the strip fits in the ventana 2 times, in the puerta 1 time: which is más ancha? [la ventana]. Level 3: ventana 4 strips, pizarrón 7: which guirnalda of 5 fits the ventana with some left over? [sí, sobra 1]; how many strips more does the pizarrón need than the ventana? [3]; words largo, corto, ancho, angosto, igual; draw what you compared. |
| K-180 | how many hands long estimate first then measure | fi, de, nl | 1 | ¿Cuántas manos mide? ¿Cuántos pasos? (esk-mat-mido) | Units: mano, pie, paso; rules said aloud: empiezo en la punta, sin huecos, uno tras otro. Level 1: count what is drawn along the thing: mesa 5 manos, banca 6 pies, petate 4 pies, one of three numbers. Level 2: first guess, then count: petate: 2, 7*, 15 manos; cuerda 3*, 9, 12 pasos; then two real things: «Creo», «Mido». Level 3: with hand, foot or paso? the patio [pasos], a book [manos], the salón [pasos or pies]: say why; the educadora measures the same mesa with 4 hands and you with 6: why? [her hand is bigger]. |
| K-133 | which rug is biggest area dutch | nl | 1 | ¿Qué tapete cubre más? (esk-mat-mido) | Tapetes of equal square tiles. Level 1: 4 and 6 tiles: which covers more? [6]; 9 and 8 [9]. Level 2: three tapetes of different shape: 5, 8, 6: write 1, 2, 3 from smallest [5, 6, 8]; which two cover the same: a row of 6, a block 2 by 3*, a block 2 by 4? Level 3: how many tiles are missing to cover the tapete of 3 by 4, 9 lie there? [3]; draw another tapete of 7 tiles; why are leaves not good for measuring? [they are not all the same size and leave gaps]. Say «cubre más», not área. |
| K-135 | heavy or light balance dutch | fi, nl | 1 | La balanza: ¿pesado o ligero? (esk-mat-mido) | Words pesado, ligero, «pesan igual», «baja», «sube». A clothes hanger with two bags is a balanza. Level 1: which side goes down? sandía* and fresa; piedra* and pluma; libro* and hoja de papel. Level 2: how will it stand? piña and limón [baja la piña], two equal oranges [pareja], globo and zapato [baja el zapato]; big and light: a big balloon and a small stone [baja la piedra]. Level 3: weigh with blocks: manzana 5 bloques, plátano 4, crayón 1: which is heaviest? [manzana]; which two together weigh as much as the manzana? [plátano y crayón]; try three things. |
| K-885 | which holds more | fr, fi, de, nl, no, sv, en | 1 | ¿Dónde cabe más agua? (esk-mat-mido) | Containers: taza, vaso, jarra, cubeta, olla, cuchara. Level 1: cuchara / taza*, cubeta* / vaso, jarra* / taza. Level 2: three: vaso, jarra, cubeta: circle where most fits [cubeta], colour where least [vaso]. Level 3: order 1 to 3: cuchara, vaso, olla; «La jarra se llena con 5 vasos, la olla con 9.» where does more fit? [olla]; how many vasos more? [4]. First with sand, then with water outside. |
| K-134 | tall glass wide glass dutch | nl | 1 | Vaso alto, vaso ancho: ¿hay la misma agua? (esk-mat-mido) | The same water is poured from a wide into a tall glass. Level 1: two equal glasses filled alike: same? [sí]; one is poured into a tall thin glass: is there now more, less or the same? [lo mismo]. Level 2: sí or no: «El agua sube más, entonces hay más» [no]; «No se cayó nada, entonces hay lo mismo» [sí]; two tall equal glasses, one fuller: more? [the fuller]. Level 3: with a cup: vaso alto 2 tazas, tazón 3 tazas although the water looks lower: where is more? [tazón]; try it and draw both. |
| K-886 | my day morning afternoon night | fr, fi, de, nl, sv, en | 1 | Mañana, tarde y noche (esk-mat-tiempo) | A day of a child of five: despertar, desayuno, jardín de niños about 9 to 12, comida about 2 or 3 in the afternoon, jugar, cena, dormir. Level 1: read aloud: «Camila desayuna» [mañana], «Camila come con su familia» [tarde], «Camila duerme y hay luna» [noche]. Level 2: three pictures in order: despertar, comer, dormir [1, 2, 3]; what shows that it is night? [luna, estrellas]. Level 3: a plant in four pictures: semilla, brote, planta, planta con flor in order [1 to 4]; which changes slowly: a plant that grows* / a balloon that bursts; «En las lluvias el maíz crece; después viene la cosecha»: put maíz small, tall, elotes in order. Not every family eats at the same hour. |
| K-137 | calendar how many sleeps dutch | fi, nl | 1 | ¿Cuántas noches faltan para la fiesta? (esk-mat-tiempo) | Strip lun mar mié jue vie sáb dom. Level 1: today lunes, tomorrow? [martes]; today jueves [viernes]; after domingo? [lunes]. Level 2: how many nights until: lunes → visita al parque jueves [3]; miércoles → función de títeres sábado [3]; martes → cumpleaños miércoles [1]. Level 3: a month without a name, 30 days, begins on lunes: función de títeres on 12 [viernes], paseo on 19 [viernes], how many days between them? [7]; mark today and one day you look forward to. |
| K-138 | how long does it take dutch | fr, fi, nl | 1 | ¿Qué dura más? (esk-mat-tiempo) | Words dura más, dura menos, un ratito, mucho tiempo; a reloj de arena made of two bottles. Pairs far apart: ponerse el gorro / dormir toda la noche*; lavarse las manos / un viaje en camión*; aplaudir una vez / armar un rompecabezas*. Level 1: two pictures. Level 2: three: which lasts longest? cepillarse los dientes, la comida, la noche*; shortest [cepillarse los dientes]. Level 3: before the sand has run out can I … put on a shoe, stack 6 blocks, draw a flower: «Creo», «Pruebo»; count claps: own numbers, no one right answer: the key says so. |
| K-823 | make a picture graph | fi, de, nl, sv, en | 1 | ¿Qué juntamos más? Nuestra tabla (esk-mat-datos-tiendita) | Found in the patio: hoja, piedra, flor, palito, semilla. Level 1: read two rows of a table with drawings: hojas 5*, piedras 3: which more? how many piedras? [3]. Level 2: colour one square for each: hojas 4, flores 2, semillas 6: most [semillas], least [flores]. Level 3: palitos 5, piedras 5, flores 3: which two are the same? [palitos y piedras]; how many flores are missing to have 5? [2]; ask six friends: agua de jamaica, limón or horchata? and make your own table. |
| K-139 | play shop whole euros dutch | fi, nl | 1 | La tiendita: ¿qué me alcanza? (esk-mat-datos-tiendita) | Coins $1, $2, $5, $10 as plain circles with the number, never a copy of the real one. Invented prices: paleta $5, pelota $10, globo $2, crayón $3, trompo $8. Level 1: which money pays exactly? globo $2: 1 + 1* / 1 / 2 + 1; paleta $5: 5* / 2 + 2 / 2 + 1; crayón $3: 2 + 1* / 1 + 1 / 5. Level 2: trompo $8: 5 + 2 + 1* / 5 + 2 / 5 + 5; pelota $10: 10* and 5 + 5* (two are right) / 5 + 2. Level 3: I have $6: ¿para qué me alcanza? circle all: paleta*, globo*, crayón*, pelota, trompo; two globos and one crayón [$7]: enough with $6? [no]. The mandado of a real tiendita is told, not asked: nobody says how much money there is at home. |
| K-884 | count to 30 | en | 1 | Digo la serie hasta 30 (esk-mat-hasta-20) | Said aloud with the group, touching one circle for each number: rows of ten. Level 1: to 20: touch and say; colour the 10 and the 20. Level 2: go on: 8, 9, _ [10], _ [11]; 14, 15, _ [16]; 18, 19, _ [20]: one of three digits. Level 3: to 30: count on from 17 to 23 aloud; which comes after veintinueve? [treinta]; what is missing: 21, 22, _, 24 [23]. Words that need care: once, doce, trece, catorce, quince; dieciséis; veintiuno. |
| K-768 | what is missing remember the baking pictures | fr, fi, de, nl, no, en | 1 | ¿Qué falta? El juego del pañuelo (esk-raz-observo-pienso) | First real things under a paliacate. Things with sure Mexican names. Level 1: four things (plátano, taza, cuchara, llave), then three: what is missing? [la cuchara]. Level 2: five (harina, huevo, leche, tazón, rodillo): missing [la leche]; six (the same and a plato): missing [el tazón]. Level 3: two missing of six (manzana, pera, uva, plátano, limón, fresa) [la uva y el limón]: the child draws or names them; the adult covers the first row before the second is seen. The answer never stands at the same place twice. |

### Primer grado (27 lines)

| Type | Page today | Published in | Package | Mexican lesson | What must be native |
|---|---|---|---|---|---|
| G1-988 | writing digits clearly in the box and in the table | fi, de | 1 | Escribo las cifras del 0 al 9 en los cuadritos (es1-mat-numeros-10) | Notebook squares of 1 cm: one digit fills one square, the sign has a square of its own. Level 1: which 3, 5, 2, 7 is well written? circle one of three (the others: mirrored, or running out of the square); then trace and write a row of 1, of 4, of 7. Level 2: complete 0 1 _ 3 _ 5 [2, 4] and 9 8 _ 6 _ 4 [7, 5]; count and write one digit per square: 6 crayones, 8 canicas, 3 trompos, 7 corcholatas. Level 3: Tadeo’s notebook: which square is wrong? 2 4 6 8 with a mirrored 6 [third]; 5 7 9 with 7 and 9 in one square [second]; 1 3 5 7 with a mirrored 3 [second]: circle it and copy the row well. No sums yet: the signs come in October. |
| K-168 | numbers in play nature and songs norwegian | fi, no | 1 | Números que veo y números que oigo (es1-mat-numeros-10) | Things and events to count, told aloud. Level 1: los tres cochinitos [3], a dado showing [5], fingers of one hand [5], legs of an araña [8], wheels of a carro [4]; circle one of three numbers. Level 2: clap and count: ga-to [2], pe-lo-ta [3], ma-ri-po-sa [4]; how many fingers on two hands [10]; the seven days of the week [7]. Level 3: the bell: 3 times, a pause, 3 times [6]; 4 and 4 [8]; 5 and 2 [7]; then find a number of your own in the classroom and draw it. Not the title of the language year «Los tres cochinitos»: here only the number is asked. |
| G1-987 | quick look this is how i saw the counters | de | 1 | ¡De un vistazo! ¿Cómo viste el 8? (es1-mat-numeros-10) | Marco de diez with fichas in two colours, shown three seconds under a sheet of paper. Level 1: 5, 6, 7, 10: write the number and circle how you saw it: «5 y 1», «5 y 2», «5 y 5». Level 2: 8 [5 y 3, or le faltan 2 para 10], 9 [5 y 4, or le falta 1 para 10], 6 as 3 y 3: two ways are both right, circle yours. Level 3: write with numbers how you saw it: 7 = _ y _ (print the word y, no plus sign yet; any pair that makes the number is right), 8, 9; then draw 9 so that a friend sees it at once. |
| K-820 | greater than less than equal to within 20 | nl, en | 1 | Es mayor que, es menor que, es igual a (es1-mat-numeros-10) | Words only, no signs. Level 1 (to 10): two towers of cubos and their numbers, circle the greater number: 7 / 4 [7], 3 / 8 [8], 9 / 6 [9], 5 / 2 [5]; then circle the smaller: 6 / 1 [1], 10 / 7 [7]. Level 2 (to 20): circle the words that fit, read aloud: 12 «es mayor que / es menor que» 9 [mayor], 15 … 18 [menor], 11 … 11 [es igual a], 20 … 13 [mayor]. Level 3: write a number that fits: «_ es mayor que 14» [15 or more], «_ es menor que 10» [0 to 9], «_ es mayor que 8 y menor que 10» [9]; Mateo says «9 es mayor que 12 porque el 9 es más grande que el 1»: sí / no* and say why (12 has one ten). |
| G1-673 | calculating with zero | fi, de | 1 | El cero en las sumas y las restas (es1-mat-sumas-restas-10) | Level 1: with a drawn plate: 0 + 6 = [6], 4 − 4 = [0], 5 − 0 = [5], 2 + 0 = [2]; then 0 + 3 [3], 8 − 1 [7], 9 − 7 [2], 8 − 0 [8], 8 − 8 [0]. Level 2: 8 + _ = 8 [0], 4 − _ = 0 [4], _ + 6 = 6 [0], _ − 6 = 0 [6]; choose the operation for the story, read aloud: «En el plato hay 6 tamales. La familia se los come todos.» 6 − 0 / 6 − 1 / 6 − 6*; «En la caja hay 7 canicas. Nadie toma ninguna.» 7 − 7 / 7 − 0* / 7 − 1. Level 3: sí / no: «0 es mayor que 1» [no], «6 − 6 y 9 − 9 dan lo mismo» [sí], «Si le quito 0 a un número, queda igual» [sí], «Si le sumo 0, siempre da 0» [no]; 2 − 2 + 1 [1], 4 + 0 + 5 [9]; write two operations of your own that give 0. |
| G1-960 | number pictures and number stories | de | 1 | ¿Qué pregunta puedo contestar contando? (es1-mat-problemas-10) | Picture, two questions read aloud, one of them cannot be answered by calculating. Scenes: 1 la laguna: 5 patos nadan, 3 están en el pasto: «¿Cuántos patos hay en total?»* [5 + 3 = 8] / «¿Cómo se llama el pato café?»; 2 el puesto de fruta: 7 naranjas en la canasta, venden 2: «¿Cuántas naranjas quedan?»* [7 − 2 = 5] / «¿Quién compró las naranjas?»; 3 el patio: 4 niñas y 6 niños saltan la cuerda: «¿Cuántos saltan en total?»* [4 + 6 = 10] / «¿Quién salta más alto?»; 4 la mesa: 9 vasos, 4 están llenos: «¿Cuántos vasos están vacíos?»* [9 − 4 = 5] / «¿Quién tiene sed?». Level 1: scenes 1 and 2, circle the question, the operation is half given (5 + _ = _). Level 2: scenes 3 and 4: circle, write the operation and the answer. Level 3: a picture with 6 gallinas in the corral and 2 outside: tell your own question, write operation and answer. |
| G1-913 | hours and moments of the day french | fr | 1 | ¿Qué hora es cuando…? Mi día en orden (es1-mat-tiempo) | Full hours only, clock with hands, pictures; read aloud. The day of the page: me despierto a las 6 de la mañana, entro a la escuela a las 8, recreo a las 11, como a las 2 de la tarde, juego a las 5, me duermo a las 9 de la noche. Level 1: join four pictures with four clocks: 6, 8, 2, 9. Level 2: which hour fits? recreo 11:00* / 4:00; comida 2:00* / 7:00; me duermo 9:00* / 12:00; «de la mañana», «de la tarde» or «de la noche»? 8 (escuela) [mañana], 5 (juego) [tarde], 9 (dormir) [noche]. Level 3: number the pictures from morning to night: me despierto 1, escuela 2, recreo 3, comida 4, juego 5, me duermo 6; «¿Qué hago antes de comer?» [recreo], «¿Qué hago después de jugar?» [me duermo]. The page says «en esta escuela»: other schools and the turno vespertino have other hours. |
| G1-905 | rank and how many before french | fr | 1 | En la fila: ¿cuántos hay antes que yo? (es1-mat-decena-20) | The line at the tortillería. Level 1: a row of nine animals, the first on the left: burro, gallina, conejo, perro, gato, puerco, borrego, pato, vaca: place of the conejo [3.º], how many before it [2]; of the puerco [6.º], before it [5]. Level 2: «Soy el 6.º de la fila: antes que yo hay _» [5]; «Soy la 10.ª» [9]; «Antes que yo hay 7: soy el _» [8.º]; «Antes que yo hay 11» [12.º]. Level 3: a string of papel picado repeats rosa, morado, rosa, morado …: colour of the 12.º [morado], the 17.º [rosa], the 20.º [morado]; in amarillo, verde, verde, amarillo, verde, verde …: the 7.º [amarillo], the 9.º [verde]. The page prints the ordinals with the point and the small º: 6.º. |
| G1-863 | shapes on dot paper | en | 1 | Figuras en la hoja de puntos (es1-mat-figuras-cuerpos) | Dot paper, dots 1 cm apart; count sides and vertices, never cm. Level 1: circle the figure that is named: con 3 lados [triángulo] of three; con 4 lados iguales [cuadrado] of a square, a long rectangle and a triangle; con 0 vértices [círculo]. Level 2: finish and name: a triangle with two sides drawn, a rectangle with two sides drawn, a square with one side drawn (3 dots by 3 steps); write lados and vértices: triángulo 3 and 3, cuadrado 4 and 4, rectángulo 4 and 4. Level 3: draw a figure with 4 sides that is not a square [any], a figure with 5 sides [any, closed], two triangles that are different; «Una figura de 6 lados se llama hexágono»: how many vertices? [6]. Every vertex stands on a dot; every figure is closed. |
| G1-914 | name solids and faces french | fr, fi | 1 | Cubo, prisma, esfera, cilindro, cono (es1-mat-figuras-cuerpos) | Names on the page: cubo, prisma rectangular (say «caja» first), esfera, cilindro, cono: the names of Trazos y números 1.º, pp. 97–100. Things: dado, caja de zapatos, pelota, lata de frijoles, cono de nieve. Level 1: circle the name of five drawn solids, one of two, read aloud. Level 2: join thing and solid (dado–cubo, pelota–esfera, caja de zapatos–prisma rectangular, lata–cilindro); «¿Cuántas caras planas tiene el cubo?» [6]; which roll? [esfera, cilindro, cono]. Level 3: riddles read aloud: «Tengo 6 caras planas y todas son cuadradas» [cubo]; «Tengo dos caras planas redondas y ruedo» [cilindro]; «Tengo una punta y una cara plana redonda» [cono]; «No tengo ninguna cara plana» [esfera]; then sort the five: only flat faces [cubo, prisma rectangular] / with a curved face [esfera, cilindro, cono]. |
| G1-915 | build a cube and a cuboid french | fr | 1 | Armo un cubo y una caja con sus caras (es1-mat-figuras-cuerpos) | Cardboard squares and rectangles with tape, or popotes and plastilina. Level 1: «¿Cuántas caras necesito para un cubo?» circle 4 / 6* / 8; which face shape? cuadrado* / triángulo; colour the face that lies opposite the shaded one. Level 2: which set of six pieces builds the box of zapatos? 6 squares / 2 small and 4 long rectangles* / 5 rectangles; count: edges as popotes 12, corners as bolitas de plastilina 8 (told in the drawing of a cube with all edges visible). Level 3: Emiliano has 5 squares: how many are missing? [1]; Citlali has 9 popotes and 8 bolitas for a cube: what is missing? [3 popotes]; draw the six faces of a caja de cerillos [three pairs, alike two by two]. |
| G1-916 | build like the model french | fr, fi | 1 | Construyo con cubos y copio el modelo (es1-mat-figuras-cuerpos) | Cubos that click together. Level 1: circle the building that is exactly like the model, one of three (one is mirrored, one has a cube more). Level 2: build and count: towers and stairs of 4, 5, 6, 7, 8 and 10 cubes; hidden cubes only where one stands on them, and the page says so. Level 3: a tower of three solids named from below to above: prisma rectangular, cubo, cono; cubo, cubo, esfera; cilindro, cubo, cono: write 1, 2, 3 under the names in the order from below; build your own and let a friend tell it. |
| G1-674 | compare ways to add 7 plus 8 | fi, de | 1 | ¿Cómo calculas 7 + 8? Comparo estrategias (es1-mat-sumas-20) | Three ways, all right: «llego a 10», «uso un doble», «cuento desde el mayor». Level 1: llego a 10: 8 + 6 = 8 + 2 + 4 [14], 7 + 5 = 7 + 3 + 2 [12]; uso un doble: 8 + 7 = 7 + 7 + 1 [15], 9 + 8 = 8 + 8 + 1 [17]; cuento desde el mayor: 9 + 3 [12], 8 + 2 [10]. Level 2: do 9 + 8 [17] and 7 + 6 [13] in two ways; choose your way for 9 + 5 [14], 6 + 7 [13], 9 + 2 [11] (every choice is right, the result is checked). Level 3: three children did 7 + 6: Leonardo «7 + 3 = 10, 10 + 3 = 13»; Valentina* «6 + 6 = 12, 12 − 1 = 11»; Santiago «desde el 7 cuento 6: 13»: who made a mistake? [Valentina: she had to add 1: 12 + 1 = 13]; then your own way for 9 + 6 [15]. |
| G1-677 | subtraction as difference count up | fi, sv | 1 | La diferencia: cuento del 8 al 12 (es1-mat-restas-20) | Level 1: count the hops: from 14 to 16 [2], 16 − 14 = 2; from 10 to 14 [4]; from 7 to 10 [3]; from 8 to 12 [4]. Level 2: first to 10, then on: 13 − 9: 1 + 3 = [4]; 16 − 8: 2 + 6 = [8]; 12 − 7: 3 + 2 = [5]; 15 − 6: 4 + 5 = [9]; 14 − 8: 2 + 4 = [6]. Level 3: which way is quicker, «quito» or «cuento lo que falta»? 14 − 2 [quito, 12], 15 − 12 [cuento lo que falta, 3], 17 − 16 [cuento lo que falta, 1], 17 − 2 [quito, 15]; «En la combi hay 13 lugares. 7 están ocupados. ¿Cuántos lugares están libres?» [6]. |
| G1-908 | two step problems to 30 french | fr | 1 | Primero esto, después aquello: dos operaciones (es1-mat-problemas-20) | Read aloud; the child draws, writes two operations and the answer number. Layout: «Primero:» _ , «Después:» _ , «Respuesta:» _. Numbers to 30, worked with objects or on the recta. Level 1: «En la cubeta hay 8 rosas y 9 margaritas. Regalan 5 flores. ¿Cuántas flores quedan?» 8 + 9 = [17], 17 − 5 = [12]; «Un tren de juguete tiene 12 vagones. Quito 3 y luego pongo 4. ¿Cuántos vagones tiene ahora?» [9, 13]. Level 2: «Ximena tiene 14 estampas. Su primo le regala 6. Ximena le da 4 a Diego. ¿Cuántas estampas tiene ahora?» [20, 16]; «En la canasta hay 10 panes. Ponen 6 y luego otros 3.» [16, 19]. Level 3: choose the first operation: «En el salón hay 10 niños y 13 niñas. Hoy faltaron 3. ¿Cuántos vinieron?» 10 + 13* / 13 − 10 [23, 20]; «La maestra tiene 20 plumones. Da 5 a un equipo y 6 a otro. ¿Cuántos le quedan?» 5 + 6* or 20 − 5* (both begin well) [9]. |
| K-164 | compare with a paper strip french | fr | 1 | El listón mensajero: comparo sin mover las cosas (es1-mat-medir) | A paper strip or a listón goes from one thing to the other: the intermediary of the programme. Level 1: three ribbons that wind in different ways, each beside its unrolled strip: which is the longest? circle [the middle one]; the drawing prints the strip of each. Level 2: «¿Cabe el mueble en el hueco?» the mark on the strip shows the width of the mueble, the same strip lies in the hueco: sí* (strip shorter than the hueco), a second with no*, a third igual*. Level 3: three things that cannot be put side by side: pizarrón, puerta (alto), ventana (ancho), each with its mark on one common strip (marks A nearest the start, B, C): order from the shortest to the longest [ventana A, puerta B, pizarrón C]; «La puerta mide más que la ventana y el pizarrón mide más que la puerta. ¿Quién mide más, la ventana o el pizarrón?» [el pizarrón]. No numbers and no cm. |
| G1-675 | measure with hand span foot and step | de | 1 | Cuartas, pies y pasos: primero estimo (es1-mat-medir) | Units: cuarta (from the tip of the thumb to the tip of the little finger, as in Trazos y números 2.º, p. 91), pie, paso. Table: «Creo que…», «Medí…». Level 1: mesa with cuartas, cuaderno with cuartas, salón with pasos. Level 2: also puerta (ancho) with pies, pasillo with pasos; compare your number for the mesa with a friend’s: is it the same? [not always: hands differ]. Level 3: «El tapete mide 6 pies de la maestra o 9 pies de Renata. ¿Quién tiene los pies más chicos?» [Renata]; «Si mido el patio con pasos, ¿me sale un número mayor o menor que con pies?» [menor]. Results are the child’s own; the key says «depende de tu mano». |
| G1-676 | different units give different numbers | sv | 1 | El mismo lápiz, dos números diferentes (es1-mat-medir) | Each thing is measured twice, once with clips (3 cm drawn length) and once with frijoles (1 cm drawn length); the child counts both rows. Level 1: lápiz 4 clips / 12 frijoles, cuchara 3 / 9: count and write, circle the unit it took more of [frijoles]. Level 2: popote 6 clips / 18 frijoles, pincel 5 / 15, crayón 2 / 6; «¿Por qué salen más frijoles?» circle: porque son más chicos* / porque son más bonitos. Level 3: only one row is given: 2 clips = 6 frijoles; how many frijoles for 4 clips? [12]; Ángel says «Mi lápiz mide 12 y el tuyo 4, el mío es más largo»: can we know? [no: he has to say 12 what]. Rows lie without gaps from end to end. |
| K-165 | heavier lighter same weight french | fr | 1 | Lo cargo y digo cuál pesa más (es1-mat-medir) | Hefting first with real things, one in each hand; the page shows a pair of hands with arms at different heights. Level 1: circle the heavier: libro / hoja [libro], piedra / pluma de ave [piedra], garrafón lleno / vaso [garrafón]; two equal naranjas: «pesan igual». Level 2: big but light, small but heavy: globo / martillo [martillo], pelota de playa / piedra [piedra], caja vacía / bote de frijoles lleno [bote]. Level 3: order three packages from two hands scenes: rojo heavier than azul, azul heavier than verde: lightest first [verde, azul, rojo]; «¿Lo más grande siempre pesa más?» sí / no*. Verb: pesar; the words pesado and ligero (not liviano). |
| G1-911 | heavy light balance words french | fr, fi | 1 | La balanza lo comprueba (es1-mat-medir) | Balanza with two plates; the lower plate is the heavier side; no grams. Level 1: finish by circling: «La calabaza pesa más que / menos que la naranja» [más que]; martillo / pluma, libro / hoja, two equal limones [pesan igual]. Level 2: two weighings: sandía heavier than melón, melón heavier than mango: number from the lightest: mango 1, melón 2, sandía 3; papaya heavier than jitomate, jitomate heavier than fresa: fresa 1, jitomate 2, papaya 3. Level 3: 1 pera = 2 ciruelas on the balanza, and 1 melón heavier than 1 pera: sí / no: «El melón pesa más que una ciruela» [sí], «Dos ciruelas pesan más que una pera» [no], «Una ciruela pesa menos que una pera» [sí]. These are the balances of the page, not facts about fruit. |
| G1-921 | compare and make amounts in euros french | fr | 1 | Vale lo mismo: cambio monedas (es1-mat-dinero) | Value, not number of coins. Sign $ before the number. Level 1: how many? 10 coins of $1 are worth one coin of [$10]; 5 coins of $2 [$10]; 2 coins of $5 [$10]; 2 coins of $10 [$20]. Level 2: write both sums and circle the greater: 5 + 2 + 2 [$9] and 10 [$10*]; 10 + 5 + 1 [$16*] and 5 + 5 + 5 [$15]; 2 + 2 + 2 + 2 [$8] and 5 + 5 [$10*]. Level 3: make $12 in two ways [10 + 2; 5 + 5 + 2; …] and $18 in two ways [10 + 5 + 2 + 1; 10 + 5 + 1 + 1 + 1; …]: every right sum counts; «¿Con cuál usas menos monedas?». |
| G1-912 | pay in euros french | fr, fi | 1 | Pago de varias formas y recibo cambio (es1-mat-dinero) | Whole pesos to $50, coins $1 $2 $5 $10 $20, note only $50. Level 1: moneda or billete? $2 [moneda], $5 [moneda], $10 [moneda], $50 [billete]; how much is it? 5 + 2 [$7], 10 + 5 + 1 [$16], 20 + 10 + 2 [$32]. Level 2: pay with as few coins as possible (20, 10, 5, 2, 1): $8 [5 + 2 + 1], $14 [10 + 2 + 2], $26 [20 + 5 + 1], $19 [10 + 5 + 2 + 2]. Level 3: el cambio, counting on from the price: cuesta $17, pago con $20 [$3]; $8, pago con $10 [$2]; $12, pago con $20 [$8]; $45, pago con $50 [$5]. Money is drawn simply, never like a copy; Mexican word: cambio (not vuelto or vuelta). |
| G1-671 | shopping to 20 euros pay and change | fi, de | 1 | La kermés de la escuela: compro y me dan cambio (es1-mat-dinero) | Prices invented for the sum, on a table of second-hand toys at the kermés: trompo $4, yoyo $7, pelota $8, balero $9, muñeca $12, carrito $14, cuaderno $2, dado $1. Level 1: one thing, one coin: trompo, pays $5 [$1]; pelota, pays $20 [$12]; yoyo, pays $10 [$3]; cuaderno, pays $5 [$3]. Level 2: two things, pays $20: cuaderno and balero [$11, $9]; dado and muñeca [$13, $7]; trompo and pelota [$12, $8]. Level 3: is the change right? sí / no: dado, pays $10, cambio 5 + 2 + 2 [sí]; carrito, pays $20, cambio 5 + 2 [no: $6]; yoyo, pays $10, cambio 2 + 1 [sí]; «Tienes $20. Escoge dos juguetes entre carrito, balero, muñeca y yoyo.» [muñeca y yoyo $19, or balero y yoyo $16; no other pair]. |
| G1-904 | prepare a collection of tens french | fr | 1 | Hago paquetes de diez (es1-mat-numeros-100) | Paquetes de 10 palitos and loose palitos. Level 1: which heap has 16? one of three (6, 16*, 26); the same for 13 and 25. Level 2: how many paquetes de 10 and how many sueltos? 44 [4 and 4], 65 [6 and 5], 68 [6 and 8], 56 [5 and 6], 42 [4 and 2], 73 [7 and 3], 80 [8 and 0]. Level 3: complete the heap: there are 48, I want 50 [2]; 26, I want 33 [7]; 44, I want 55 [11]; make 34 in another way than 3 and 4 [2 paquetes and 14 sueltos, or 1 and 24]. |
| G1-906 | add nine french | fr | 1 | Sumo 9: más 10, menos 1 (es1-mat-calculo-100) | Level 1: 24 + 9: 24 + 10 = [34], 34 − 1 = [33]; 35 + 9 [45, 44]; 52 + 9 [62, 61]; 18 + 9 [28, 27], with the piece of the tabla del 100 drawn (one down, one to the left). Level 2: 13 + 9 [22], 46 + 9 [55], 71 + 9 [80], 27 + 9 [36], 64 + 9 [73], 88 + 9 [97]. Level 3: _ + 9 = 56 [47]; 29 + _ = 38 [9]; _ + 9 = 65 [56]; «¿Cómo sumo 11?» más 10, [más 1]: 24 + 11 [35], 53 + 11 [64]. The box says: Para sumar 9, sumo 10 y quito 1. |
| G1-907 | subtract from tens french | fr | 1 | Resto de una decena completa: 50 − 6 (es1-mat-calculo-100) | Bundles of palitos drawn: one bundle is opened. Level 1: 10 − 2 [8], 10 − 5 [5], 10 − 6 [4], 10 − 8 [2]; then 20 − 3 [17], 30 − 5 [25]. Level 2: 60 − 4 [56], 80 − 7 [73], 50 − 6 [44], 40 − 9 [31], 90 − 2 [88], 70 − 8 [62]; the box: «60 − 7: abro una decena. 60 son 50 y 10. 10 − 7 = 3. Entonces 60 − 7 = 53.» Level 3: _ − 5 = 25 [30]; 70 − _ = 67 [3]; _ − 6 = 84 [90]; 40 − _ = 37 [3]; «En el frasco hay 50 canicas. Emiliano regala 8. ¿Cuántas quedan?» [42]. |
| G1-866 | count on and count back to 120 | en | 1 | Cuento hasta 120, de ida y de vuelta (es1-mat-hasta-120) | Said aloud first, written in the strip after. The programme goes 20, 40, 60, 120: the levels follow it. Level 1: from 34: 35, _, 37, _, 39 [36, 38]; from 58: _, 60, _ [59, 61]; back from 42: 41, _, 39, _ [40, 38]. Level 2: from 97: 98, _, 100, _, _ [99, 101, 102]; from 108: _, 110, _ [109, 111]; back from 72: _, 70, _ [71, 69]; back from 101: _, _, 98 [100, 99]. Level 3: from 115 to 120 all [116, 117, 118, 119, 120]; back from 112 to 107; what is wrong? «99, 100, 200» [101]; «110, 109, 107» [108 is missing]; «Estoy en el 113 y cuento 5 más: ¿a cuál llego?» [118]. Words: ciento uno, ciento diez, ciento veinte. |

Workshop pages: G1-512 (Escojo la operación e invento un problema; package 1) · G1-513 (Escojo la operación e invento un problema; package 1) · G1-526 (La fecha de hoy; package 1) · G1-527 (Nuestro horario de la semana; package 1) · G1-482 (Cuento y hago mi gráfica de dibujos; package 1) · G1-434 (El cuadro del 91 al 120; package 1) · G1-483 (Sucesiones: descubro la regla; package 1) · G1-471 (Sudoku de dibujos; package 1) · G1-540 (Código secreto: los números son letras; package 1) · G1-542 (Código secreto: los números son letras; package 1).

### Segundo grado (32 lines)

| Type | Page today | Published in | Package | Mexican lesson | What must be native |
|---|---|---|---|---|---|
| G1-086 | class events on the calendar | fr | 2 | Las fechas de nuestro grupo (es2-mat-calendario) | Calendar of marzo de 2027 (1 March is a lunes, 31 days; week from lunes to domingo). Events of an invented class with a picture: martes 2 biblioteca, viernes 5 cumpleaños de Itzel, miércoles 10 visita al museo, lunes 15 no hay clases (día de descanso por el natalicio de Benito Juárez, third Monday of March), jueves 18 feria de ciencias, lunes 22 empiezan las vacaciones de primavera. Level 1: on which day? «¿Qué día es el 5 de marzo?» [viernes]; «¿Qué hay el día 10?» [visita al museo]; colour the 15. Level 2: «¿Cuántos días faltan del 2 al 5 de marzo?» [3]; «¿Qué fecha es una semana después del 11 de marzo?» [18 de marzo]; «¿Cuántos jueves tiene este marzo?» [4: 4, 11, 18, 25]. Level 3: «La feria es el 18. Ensayamos dos días antes. ¿Qué día?» [martes 16]; «¿En qué día de la semana empieza abril?» [jueves]; write two events of your own class and one question. |
| G2-168 | addition tables both ways french | fr | 2 | La tabla de sumar, de ida y de vuelta (es2-mat-calculo-mental) | Level 1: from one sum to three: 8 + 6 = 14, so 14 − 8 = [6] and 14 − 6 = [8]; 9 + 4 [13]: 13 − 9 [4], 13 − 4 [9]; 7 + 5 [12]: 12 − 7 [5], 12 − 5 [7]. Level 2: 7 + _ = 13 [6], _ + 7 = 11 [4], 13 = 8 + _ [5], 8 + _ = 16 [8], _ + 8 = 17 [9], 3 + _ = 11 [8], 15 = 7 + _ [8]. Level 3: a piece of the table with gaps, rows 6, 7, 8 and columns 5, 7, 9: 11, 13, 15 / 12, 14, 16 / 13, 15, 17 with four of the nine missing; then 14 in six ways: 10 + [4], [9] + 5, 8 + [6], [7] + 7, 20 − [6], 19 − [5]. |
| G2-157 | add 9 19 29 french | fr | 2 | Sumo 9, 19 y 29; resto 9 (es2-mat-calculo-mental) | Two steps written each time. Level 1: 34 + 9: 34 + 10 = [44], 44 − 1 = [43]; 52 + 9 [62, 61]; 47 + 19: 47 + 20 = [67], [66]; 25 + 19 [45, 44]. Level 2: 36 + 29 [65], 18 + 29 [47], 63 + 19 [82], 45 + 29 [74]; subtract 9: 54 − 9: 54 − 10 = [44], 44 + 1 = [45]; 71 − 9 [62], 80 − 9 [71], 33 − 9 [24]. Level 3: _ + 19 = 60 [41], 72 − _ = 63 [9], _ − 9 = 48 [57]; Diego: «Para restar 9 resto 10 y resto 1 más»: V / F* and the right word [sumo 1]; 65 − 19 [46]: which two steps? [65 − 20 = 45, 45 + 1 = 46]. |
| G2-635 | compare ways step by step or helper task | de | 2 | Tu estrategia y la mía: 47 + 28 (es2-mat-calculo-mental) | Four children do 47 + 28. Sofía: 47 + 20 = 67, 67 + 8 = 75. Mateo: 40 + 20 = 60, 7 + 8 = 15, 60 + 15 = 75. Yaretzi: 47 + 30 = 77, 77 − 2 = 75. Leonardo: 40 + 20 = 60, 7 + 8 = 15, 60 + 5 = 65 (wrong: he lost a decena). Level 1: finish the three right ways (one number missing in each). Level 2: do 36 + 27 [63] in Sofía’s and in Mateo’s way: 36 + 20 [56], + 7 [63]; 30 + 20 [50], 6 + 7 [13], [63]. Level 3: which step of Leonardo is wrong? [the third: 60 + 15 = 75]; then 54 + 29 [83] in your own way and one sentence: «Empecé por …». No way is called the best one. |
| G2-843 | the missing number can be anywhere | en | 2 | ¿Qué falta: el inicio, el cambio o el final? (es2-mat-problemas-100) | A bar with two parts goes with each story; the child writes the numbers in the bar, chooses the equation with an empty square and solves mentally or with the recta. Level 1: «Renata tenía 24 estampas. Le regalaron unas y ahora tiene 40.» 24 + _ = 40* / 24 + 40 = _ [16]; «Había 35 sillas. Se llevaron 12.» 35 − 12 = _* / 35 + 12 = _ [23]. Level 2: «En el camión iban unas personas. Subieron 15 y ahora van 42.» _ + 15 = 42 [27]; «Ángel tenía 60 canicas. Perdió algunas y le quedan 38.» 60 − _ = 38 [22]; «De una caja sacaron 14 naranjas y quedan 26.» _ − 14 = 26 [40]. Level 3: the child writes the equation alone: «El lunes vendieron 45 paletas y el martes unas más. En total vendieron 81.» 45 + _ = 81 [36]; «Tenía unas hojas. Usé 19 y me quedan 33.» _ − 19 = 33 [52]; invent a story for _ + 20 = 75 [55]. |
| G2-961 | finding maths questions and making up word problems | fi, de, sv | 2 | ¿Qué puedo calcular? Invento la pregunta (es2-mat-problemas-100) | Level 1: can the question be answered? sí / no: «En el puesto hay 24 mangos y 20 papayas.» ¿Cuántas frutas hay en total? [sí, 44]; ¿Cuánto pesan? [no]; ¿Cuántos mangos más que papayas? [sí, 4]; ¿Quién los cortó? [no]; «Tadeo contó 7 camiones el sábado y 2 el domingo.» ¿Cuántos contó en total? [sí, 9]; ¿De qué color eran? [no]. Level 2: write a question, the operation and the answer: a book of 50 pages, Camila has read 29 [50 − 29 = 21, or your own]; a camión with 20 persons, 16 get on [36]; 27 and 21 estampas [48 or 6]. Level 3: which fact is missing? «Santiago tiene $20. Compra una libreta. ¿Cuánto le queda?» [el precio de la libreta]; «En el camión hay 25 personas. Bajan algunas. ¿Cuántas quedan?» [cuántas bajan]; then a story for 35 + 18 [53] and one for 40 − 12 [28]. |
| G2-756 | hundreds 100 to 900 | en | 2 | Las centenas: del 100 al 900 (es2-mat-centenas) | Placas of 100 squares, barras of 10, cubos. Level 1: count the placas and write C D U and the number: 2 placas [2 0 0: 200], 5 [500], 3 [300], 7 [700]; join with the words cien, doscientos, trescientos, cuatrocientos. Level 2: 10 barras make 1 placa: how many placas? 20 barras [2: 200], 40 barras [4: 400]; write the numbers: quinientos [500], setecientos [700], novecientos [900] (the three that do not follow the rule cinco-, siete-, nueve- cientos). Level 3: «Un cuaderno tiene 100 hojas. ¿Cuántas hojas tienen 6 cuadernos?» [600] (the example of the textbook, p. 51); 300 + _ = 800 [500]; «Junta 9 placas y 10 barras: ¿qué número es?» [1,000: mil]; count 1,000 back by hundreds. |
| G2-151 | hundreds tens ones collections french | fr | 2 | Una colección grande: cajas, bolsas y sueltas (es2-mat-centenas) | A toy maker packs canicas: 10 sueltas in a bolsa, 10 bolsas in a caja (100). Level 1: write the number: 2 cajas, 4 bolsas, 3 sueltas [243]; 1 caja, 0 bolsas, 7 sueltas [107]; 3 cajas, 6 bolsas [360]. Level 2: prepare the order: 352 [3, 5, 2], 208 [2, 0, 8], 470 [4, 7, 0]; how many bolsas in all if there are no cajas? 230 canicas [23 bolsas], 400 [40]. Level 3: open and tidy: 1 caja, 12 bolsas, 4 sueltas [224]; 2 cajas, 3 bolsas, 15 sueltas [245]; order of 300, you have only bolsas [30]; complete to a full caja: 86 canicas, how many are missing? [14]. |
| G2-840 | greater less and the open number line | en | 2 | Mayor o menor en la recta vacía (es2-mat-hasta-1000) | Numbers below 1,000 only (the first version goes to 1,200: not here). Level 1: write a number that is greater / smaller than 340: any; choose the sign: 340 [<] 430, 508 [<] 580, 600 [>] 599. Level 2: open recta from 200 to 300 with only the ends: which number stands at the dot in the middle? [250]; near the start 210* / 290; near the end 295* / 205; from 500 to 600: put 550, 510, 590. Level 3: a number between 380 and 400 with 5 ones [385 or 395]; between 699 and 701 [700]; «Regina piensa un número: es mayor que 450, menor que 460 y sus dos últimas cifras son iguales» [455]; order 707, 770, 77, 700 [77, 700, 707, 770]. |
| G1-923 | column addition with a carry french | fr | 2 | ¿Dónde escribo la decena que llevo? (es2-mat-suma-llevar) | Table D U, the + at the left, the small 1 ABOVE the column of the D. Level 1: the steps with words: 45 + 37: 5 U + 7 U = [12] U: escribo [2] y llevo [1]; 1 + 4 + 3 = [8] D: 82; the same for 28 + 34 [62] and 56 + 26 [82]. Level 2: first say if a decena is formed (sí / no), then add: 27 + 33 [sí, 60], 76 + 6 [sí, 82], 56 + 37 [sí, 93], 42 + 35 [no, 77], 46 + 25 [sí, 71], 63 + 24 [no, 87]. Level 3: V / F: 48 + 35 = 73 [F: 83], 39 + 26 = 65 [V], 57 + 8 = 65 [V]; what was forgotten in 48 + 35 = 73? [la decena que se lleva]; the place is wrong: 52 + 7 with the 7 under the 5 = 122: write it well [59]; three numbers: 14 + 8 + 32 [54], 13 + 16 + 25 [54]. |
| G2-842 | story problems within 1000 | en | 2 | Problemas que se resuelven con una suma (es2-mat-suma-llevar) | Addends of two digits; sums may reach the hundreds (centena in the C column: 74 + 43 = 117, as on p. 96 of the textbook). Level 1: one step, table D U given: «En la biblioteca del salón hay 38 cuentos y 25 libros de animales. ¿Cuántos libros hay?» [63]; «Un camión lleva 47 personas y otro 35.» [82]. Level 2: with the C column: «En la cooperativa vendieron 64 tortas y 53 aguas. ¿Cuántas cosas vendieron?» [117]; «La escuela tiene 85 alumnas y 78 alumnos.» [163]. Level 3: a number too many: «Ximena juntó 46 tapitas en enero, 39 en febrero y su hermana de 9 años juntó 28 en febrero. ¿Cuántas juntó Ximena?» [85; not needed: 9 and 28]; two sums: 58 + 27 + 36 [121]; write a story for 49 + 34 [83]. |
| G2-960 | discovery packets calculate continue discover | de | 2 | Cuentas que se parecen: ¿qué descubres? (es2-mat-recta-mil) | Four related operations under one another; calculate, continue with one more, mark with ✓ what you discover. Level 1: 30 + 5, 30 + 15, 30 + 25, 30 + 35 [35, 45, 55, 65; next 30 + 45 = 75]; «El segundo número crece 10, el resultado crece 10» ✓. Level 2: 60 − 8, 60 − 18, 60 − 28, 60 − 38 [52, 42, 32, 22; next 60 − 48 = 12]: ✓ «Si quito 10 más, me quedan 10 menos»* / «Si quito 10 más, me quedan 10 más»; 41 + 19, 42 + 18, 43 + 17, 44 + 16 [all 60; next 45 + 15]. Level 3: 75 − 25, 76 − 26, 77 − 27 [50, 50, 50]: explain; find the one that does not fit: 25 + 5, 35 + 5, 46 + 5*, 55 + 5 [45 + 5]; make a packet of your own whose results are all 90. |
| G1-922 | equal groups word problems french | fr | 2 | Problemas de grupos iguales (es2-mat-multiplicar) | With the sign × now. Level 1: 2 bolsas con 4 galletas: 4 + 4 = [8], 2 × 4 = [8]; 4 bolsas con 5 canicas [20]; 3 cajas con 6 colores [18]. Level 2: «Un triciclo tiene 3 ruedas. ¿Cuántas ruedas tienen 7 triciclos?» 7 × 3 [21]; «En cada mesa hay 4 vasos. Hay 5 mesas.» [20]; «Una mano tiene 5 dedos. ¿Cuántos dedos hay en 6 manos?» [30]. Level 3: which operation fits «La señora planta 4 filas de 5 lechugas»? 4 × 5* / 4 + 5 / 5 + 5 [20]; «Hay 12 ruedas de bicicleta. ¿Cuántas bicicletas son?» [6]; draw it; a story for 3 × 8 [24]. |
| G2-972 | times tables using key facts | de | 2 | De una multiplicación que sé saco otra (es2-mat-tablas) | Factors to 10; ask for the way. Level 1: with drawn arrays: 5 × 3 = 15, so 6 × 3 = 15 + 3 = [18]; 10 × 4 = 40, so 9 × 4 = 40 − 4 = [36]; 2 × 6 = 12, so 4 × 6 = 12 + 12 = [24]. Level 2: 5 × 7 [35] and 6 × 7 [42]; 10 × 6 [60] and 9 × 6 [54]; 2 × 8 [16] and 4 × 8 [32]; 5 × 4 [20] and 7 × 4 [28: 20 + 8]. Level 3: Tadeo: «10 × 7 = 70, entonces 9 × 7 = 69»: what went wrong? [he took away 1 instead of 7: 63]; two ways for 8 × 5 [40: 10 × 5 − 10, 4 × 5 + 4 × 5, 5 × 8]; which helper is best for 9 × 3? 10 × 3 [27]. |
| G2-145 | mixed times tables 1 to 5 and 10 finnish | fi | 2 | Tablas revueltas: 1, 2, 3, 4, 5 y 10 (es2-mat-tablas) | Factors 1 to 10 with one factor of 1, 2, 3, 4, 5, 10. Level 1: with the rows 2, 4 … 20 and 5, 10 … 50 printed: 8 × 5 [40], 9 × 2 [18], 7 × 2 [14], 5 × 2 [10], 8 × 10 [80], 6 × 5 [30], 1 × 7 [7], 3 × 5 [15]; pictures of dots 3 by 5 [15], 4 by 10 [40]. Level 2: 6 × 10 [60], 2 × 3 [6], 7 × 3 [21], 9 × 4 [36], 8 × 1 [8], 7 × 5 [35], 6 × 2 [12], 4 × 4 [16]; «Itzel compra 4 bolsas de limones. En cada bolsa hay 3 limones.» [12]. Level 3: 2 × _ = 20 [10], _ × 4 = 28 [7], 3 × _ = 6 [2], _ × 5 = 40 [8]; < > =: 5 × 3 [>] 7 × 2, 9 × 2 [<] 2 × 10, 4 × 5 [=] 5 × 4; «Mateo dice que 8 × 3 = 27. ¿Cómo le muestras que no?» [24: 27 is 9 × 3, one jump too many]. |
| G2-973 | maths words and terms | fi, de | 2 | Sumandos, suma, diferencia, factores, producto (es2-mat-tablas) | Mexican school names: suma: sumandos and suma or total; resta: diferencia (minuendo and sustraendo are only named in the box); multiplicación: factores and producto. Level 1: how is the result called? 3 × 10 = 30 [producto], 13 + 4 = 17 [suma], 18 − 7 = 11 [diferencia], 2 × 5 = 10 [producto], 10 + 6 = 16 [suma]; which operation? «La diferencia es 3»: 3 × 4 / 11 − 8* / 14 + 7; «El producto es 12»: 6 + 9 / 19 − 4 / 3 × 4*. Level 2: put the numbers under the right word: 4 × 5 = 20 factores [4 y 5], producto [20]; 11 + 8 = 19 sumandos [11 y 8], suma [19]; 18 − 7 = 11 diferencia [11]. Level 3: factores 4 y 6, producto [24]; two numbers with suma 10 and producto 24 [4 y 6]; suma 8, producto 15 [3 y 5]; suma 7, producto 10 [2 y 5]. |
| G2-146 | plus minus times or divide finnish | fi | 2 | ¿Sumo, resto, multiplico o reparto? (es2-mat-repartos) | Four pictures of choice: +, −, ×, «repartir» (an open hand with equal heaps; no sign ÷). Numbers small, the choice is the task. Level 1: read, circle, calculate: «En el librero hay 7 juegos y en la mesa 6. ¿Cuántos juegos hay?» + [13]; «En la charola hay 5 filas de 5 conchas.» × [25]; «Emiliano compra 4 bolsas con 4 dulces cada una.» × [16]; «Tengo 14 capulines y me como 5.» − [9]. Level 2: «Leonardo tiene 13 estampas. Renata le da 6.» + [19]; «Hay 30 boletos. Se venden 8. ¿Cuántos quedan?» − [22]; «12 fresas para 3 niños, por igual.» repartir [4]; «Cada mesa tiene 4 patas. ¿Cuántas patas tienen 5 mesas?» × [20]. Level 3: «Camila junta 17 piñas de pino, Ángel 13. ¿Cuántas menos juntó Ángel?» − [4]; «Un listón de 24 palmas se corta en pedazos de 6 palmas.» repartir (hacer grupos) [4 pedazos]; two operations: «Compro 3 gelatinas de $8 y pago con $50. ¿Cuánto me dan de cambio?» [$24, $26]. |
| G2-631 | pay with bills and get change | fi, sv | 2 | Pago con billetes en el mercado (es2-mat-dinero) | Notes $50, $100, $200 (and coins to give change); no note of $20 (it is being withdrawn: use the coin). Price list of the page: tortillas 1 kilo $24, leche 1 litro $28, 18 huevos $47, piñata chica $95: the first three are near the prices Profeco reported in April and May 2026 (tortillería about $24.27 a kilo; leche $19.58 to $30.91; 18 eggs about $47.40, seen in press articles), the piñata is invented; print «precios de ejemplo». Level 1: which note is enough? tortillas [$50], leche [$50], piñata [$100]; which is the smallest that is enough for huevos? [$50]. Level 2: cambio: 50 − 24 [$26], 50 − 28 [$22], 50 − 47 [$3], 100 − 95 [$5]; which coins make $26? [20 + 5 + 1]. Level 3: two things: tortillas and leche, pay $100 [$52, cambio $48]; huevos and leche, pay $100 [$75, cambio $25]; «Pagaste con $50 y te dieron $12 de cambio. ¿Cuánto gastaste?» [$38]. |
| G2-848 | saving deposits and withdrawals | en | 2 | Mi alcancía: guardo y saco dinero (es2-mat-dinero) | Table: Semana, Guardo, Saco, Tengo. Words guardar, sacar, ahorrar. Level 1: $5 each week: 5, 10, _, 20, _ [15, 25]; $10 each week from $20: [30, 40, 50]. Level 2: Valentina: week 1 guarda $15; week 2 guarda $20 [35]; week 3 saca $10 [25]; week 4 guarda $25 [50]; «¿En qué semana tiene $50?» [4]. Level 3: goal: a rompecabezas of $64 (invented price): ahorra $8 cada semana: how many weeks? [8]; Santiago has $40, saves $6 a week, wants the rompecabezas: after how many weeks is it enough? [4: 40 + 24 = 64]; he takes out $6 once: one week more [5]. Nothing about how much money the child’s family has. |
| G2-938 | cube and cuboid what is the same what is different | de | 2 | El cubo y el prisma: ¿qué tienen igual? (es2-mat-cuerpos) | Names: cubo, prisma rectangular; caras, vértices; aristas may be shown but are not asked. Level 1: which of six boxes are cubes? circle [dado, cubo de madera, caja de regalo with all edges alike], not cubes: caja de zapatos, libro, ladrillo. Level 2: table: caras 6 and 6, vértices 8 and 8, shape of the faces: cubo [6 cuadrados iguales], caja de zapatos [6 rectángulos, iguales de dos en dos]. Level 3: V / F: «El cubo tiene 6 caras iguales» [V]; «En una caja de zapatos las caras de enfrente son iguales» [V]; «Todo prisma rectangular es un cubo» [F]; sort by own criterion: 8 drawn solids (cubo, prisma rectangular, prisma triangular, pirámide cuadrada, cilindro, cono, esfera, caja larga): caras iguales todas / no; solo caras planas / con cara curva [curva: cilindro, cono, esfera]. |
| G2-967 | cube buildings and building plans | fr, fi, de | 2 | Construyo con cubos y leo el plano (es2-mat-cuerpos) | Plano: a grid seen from above, the number in a square says how many cubes stand on one another; the lowest row is in front. Level 1: how many cubes? back 3 2 0, front 1 1 1 [8]; 2 3 / 0 1 [6]; 2 2 / 1 0 [5]; 0 3 1 / 1 2 0 [7]. Level 2: write the plano of a drawn building with 7 cubes (1 3 0 / 0 2 1) and of one with 9 (3 3 0 / 0 2 1). Level 3: how many cubes are missing to a full block of 3 by 2 with height 2? plano 2 1 2 / 1 2 0 [12 − 8 = 4]; draw two different planos with 8 cubes (free, sum 8). Build it with real cubes or cajitas first. |
| G2-844 | shapes from clues | en | 2 | ¿Qué polígono soy? Pistas de lados y vértices (es2-mat-poligonos) | Names: triángulo, cuadrilátero, pentágono, hexágono, octágono; lados, vértices. Level 1: clue read aloud, circle one of three figures: «Tengo 3 lados» [triángulo]; «Tengo 4 vértices» [the cuadrilátero]; «Tengo 6 lados» [hexágono]; the figures are not all regular. Level 2: join name and figure (five each, two of them lying crooked) and fill: pentágono 5 and 5, octágono 8 and 8, hexágono 6 and 6. Level 3: draw on dot paper: a polygon with 5 vertices; a cuadrilátero with two long and two short sides; «Tengo más lados que un cuadrilátero y menos que un hexágono» [pentágono]; which figure does not belong? triángulo, hexágono, círculo*, octágono (it has no straight sides). A stop sign has 8 sides [octágono]: in Mexico it says ALTO. |
| G2-964 | drawing shapes and patterns on squared paper | fi, de | 2 | Polígonos en la hoja cuadriculada (es2-mat-poligonos) | Lengths in cuadritos, no cm. Level 1: copy a triangle (4 and 3 cuadritos along the lines), a rectangle 7 by 4, a square of 4; name them. Level 2: draw a rectangle of 8 by 3, a square of side 5, a hexagon through six given dots; write lados and vértices beside each. Level 3: two different rectangles with 18 cuadritos inside [9 by 2, 6 by 3 or 18 by 1]; three vertices of a rectangle are given (5 and 3 cuadritos): find the fourth; V / F: «Todo rectángulo es un cuadrado» [F], «Un cuadrado tiene 4 lados iguales» [V]. |
| G1-918 | draw shapes on squared paper french | fr | 2 | El geoplano de papel: copio y termino figuras (es2-mat-poligonos) | Dots like the nails of a geoplano 5 by 5, a liga is a line from nail to nail. Level 1: copy beside it a square of 2 steps, a rectangle of 3 by 1 steps, a triangle over three nails. Level 2: finish: a square with two sides, a rectangle with two sides, a hexagon with four sides drawn. Level 3: copy a composed picture: a house (square 2 by 2, triangle on it) and a boat (cuadrilátero with a triangle as sail); how many nails does the liga of the square 2 by 2 touch? [8]; make your own animal and name its figures. Print dots 2 cm apart. |
| G2-845 | put shapes together and cut them apart | en | 2 | Junto figuras y las corto (es2-mat-poligonos) | Level 1: which figure do they make? 2 triangles that are alike and have a square corner [cuadrado], 2 squares side by side [rectángulo], 3 small triangles in a row [cuadrilátero]. Level 2: 6 equal triangles round a point [hexágono]; the line cuts: rectangle cut from corner to corner [2 triángulos]; hexagon cut through two opposite vertices [2 cuadriláteros]; cuadrado cut in the middle [2 rectángulos]. Level 3: draw one straight line so that a pentagon becomes a triangle and a cuadrilátero; two lines so that a rectangle becomes 4 triangles [the two from corner to corner]; how many small triangles fill the big triangle of side 2? [4]. |
| G1-862 | measure with two units | en | 2 | ¿Por qué salen números diferentes? (es2-mat-medir) | Two rows under one thing; every unit of a row has the same length. Level 1: rebozo de juguete: 3 popotes and 9 palitos: count, which unit is longer? [popote], which number is greater? [9]. Level 2: estimate first: a line of 5 popotes: about how many palitos? [15]; banderín 2 popotes [6 palitos]; «Si uso una unidad más chica, necesito más / menos» [más]. Level 3: Renata measures the pizarrón with cuartas and gets 14, the maestra gets 11: who has the bigger hand? [la maestra]; what must they do to agree? [usar la misma unidad]; 4 popotes = 12 palitos, 7 popotes = [21]. |
| G2-939 | hand span foot ruler why do we measure in centimetres | de | 2 | Cuartas y pies: ventajas y problemas (es2-mat-medir) | Without centimetres (they come in 3.º): the page ends with «una vara para todo el grupo». Level 1: table: mesa: Mateo 7 cuartas, Sofía 8, maestra 6: who has the longest cuarta? [maestra]; who the shortest? [Sofía]. Level 2: advantage or problem? circle: «Siempre llevo mi mano conmigo» [ventaja]; «A cada quien le sale otro número» [problema]; «No cuesta nada» [ventaja]; «No puedo pedir una tabla de 8 cuartas por teléfono» [problema]. Level 3: the class takes one vara for everybody: puerta 4 varas, pizarrón 6, pasillo 15: order from longest [pasillo, pizarrón, puerta]; how many varas more is the pasillo than the puerta? [11]; write what you would measure with cuartas and what with pasos. |
| G2-940 | table and chart technical words and own questions | fr, fi, de | 2 | La tabla: fila, columna y mi pregunta (es2-mat-datos) | Tables and a pictogram, no column chart. Table «Fruta en el recreo»: columns 2.º A, 2.º B, 2.º C; rows naranjas 14, 5, 13; plátanos 3, 4, 10; guayabas 6, 8, 2. Level 1: colour the fila «naranjas» and the columna «2.º B»; how many guayabas in 2.º C? [2]; plátanos in 2.º C? [10]; naranjas in 2.º A? [14]; how many fruits in 2.º B? [17]. Level 2: pictogram «Libros prestados», each book = 1: lunes 5, martes 2, miércoles 7, jueves 8, viernes 4: which day most? [jueves]; how many more on lunes than on martes? [3]; in the whole week? [26]; write your own question. Level 3: table «Puesto del festival», columns viernes, sábado; rows gelatinas 13, 12; aguas 14, 6; tortas 18, 11: «Respuesta: 25 gelatinas. ¿Cuál es la pregunta?» [¿Cuántas gelatinas se vendieron en los dos días?]; how many more things on viernes than on sábado? 45 − 29 = [16]. |
| G2-847 | what the graph tells us | en | 2 | ¿Lo dice el pictograma? (es2-mat-datos) | Pictograms, not bars. Pictogram «Juego favorito del 2.º B», each figure = 1 child: atrapadas 8, escondidas 6, resorte 3, futbol 7. Level 1: which most? [atrapadas]; how many like resorte? [3]; how many children answered? [24]. Level 2: does the pictogram say it? sí / no: «Más niños prefieren futbol que escondidas» [sí]; «A los niños les gusta el futbol porque corren» [no]; «Las atrapadas tienen 2 votos más que el futbol» [no: 1]; «Contestaron 24 niños» [sí]. Level 3: draw the same data with one figure = 2 children: how many figures for atrapadas [4], escondidas [3], futbol [3 and a half], resorte [1 and a half]; tomorrow they play one game: which would you propose and why? [with the data: atrapadas]. |
| G2-971 | table and bar chart words questions survey | fi, de | 2 | Nuestra encuesta de principio a fin (es2-mat-datos) | Table with tallies and pictogram, no bars. Level 1: «¿Cómo llegas a la escuela?» tallies caminando 7, en bicicleta 4, en camión 5, en coche 3, en moto 2: write the numbers, which most? [caminando], how many children? [21]. Level 2: «¿Qué fruta prefieres?» mango 8, plátano 4, sandía 2, naranja 7: fill the table from the tallies, draw the pictogram with one circle per vote; how many votes in all? [21]; how many more mango than plátano? [4]. Level 3: ask at least ten friends a question of your own (juego favorito, animal favorito), tallies, table, pictogram, two sentences «La tabla dice que …», «La tabla no dice …». No question about home, money, body or religion. |
| G2-943 | trousers t shirts ice cream cups finding all combinations | fi, de, sv | 2 | Aguas y tortas: busco todas las maneras (es2-raz-pruebo) | Level 1: 3 aguas (jamaica, limón, horchata) and 2 tortas (de jamón, de frijol): colour or join all the different lunches [6]. Level 2: with letters: aguas J, L, H and frutas M (mango), P (papaya), S (sandía) in a table [9: JM JP JS LM LP LS HM HP HS]; two different colours out of 4 (rojo R, azul A, verde V, blanco B) for a papalote, the order does not matter [RA RV RB AV AB VB: 6]; which pair is missing in JM, JP, LM, HM, HP (frutas M and P only)? [LP]. Level 3: 2 gorras, 3 playeras, 2 shorts [2 × 3 × 2 = 12]; 4 aguas and 5 tortas [20]; one torta more: how many lunches more? [4]. |
| G2-002 | guess and check | fi, sv | 2 | Pruebo, reviso y corrijo (es2-raz-pruebo) | Table «Pruebo», «En total», «¿Sale?»; one row is given. Level 1: «Renata y Leonardo juntan 14 estampas. Renata tiene 2 más.» first try 5 and 7 = 12, faltan [6 y 8]; «Dos cajas tienen 18 canicas. La grande tiene 8 más.» first try 6 and 14 = 20, sobran [5 y 13]. Level 2: gallinas y vacas: 7 animales, 20 patas [4 gallinas y 3 vacas]; coins of $2 and $5: 6 monedas, $21 [3 y 3]. Level 3: two numbers: suma 11, producto 24 [3 y 8]; suma 9, producto 14 [2 y 7]; «Un papalote y un trompo cuestan juntos $60. El papalote cuesta $20 más.» [trompo $20, papalote $40]. |

Workshop pages: G1-453 (El signo =: los dos lados valen lo mismo; package 2) · G1-525 (¿En qué mes cumplimos años?; package 2) · G1-440 (Los amigos del 100; package 2) · G2-491 (Del 101 al 999 con letra; package 2) · G2-394 (Digo la serie de 1 en 1 hasta 1,000; package 2) · G2-399 (¿Qué posición decide?; package 2) · G2-398 (Ordeno números y formo el mayor; package 2) · G2-405 (¿Quién soy? Adivinanzas de números; package 2) · G2-478 (Recorto y armo un dado; package 2) · G1-489 (¿Qué figura puedo armar con estas piezas?; package 2).

### Tercer grado (45 lines)

| Type | Page today | Published in | Package | Mexican lesson | What must be native |
|---|---|---|---|---|---|
| G3-283 | numbers to 1000 reading writing and representing | fi, de | 3 | Leo y escribo números hasta 1,000 (es3-mat-numeros-1000) | Level 1: from blocks to digits: 243 [2 C 4 D 3 U], 508 [5, 0, 8], 370 [3, 7, 0]; word to digits, one of three: seiscientos cuarenta y nueve 694 / 649* / 469; novecientos quince 915* / 950 / 519; setecientos dos 720 / 702* / 772. Level 2: write in digits: quinientos treinta y seis [536], cuatrocientos nueve [409], setecientos doce [712], novecientos sesenta [960]; split 376 [300 + 70 + 6], 804 [800 + 4], 950 [900 + 50]; arrows on a line 0 to 1,000 in steps of 50: [250], [350], [700], [950]. Level 3: write with words 518 [quinientos dieciocho], 731 [setecientos treinta y uno]; cards 4, 8, 1: greatest [841], smallest [148]; cards 7, 0, 3: [730], [307]; riddle: «Tengo 9 centenas, 4 decenas menos que centenas y 2 unidades» [952]. |
| G3-282 | a thousand 10 hundreds 100 tens 1000 ones | fi, de | 3 | 1,000 = 10 centenas = 100 decenas (es3-mat-numeros-1000) | Level 1: placas of 100: 3 [300], 6 [600], 10 [1,000]; complete to 1,000: 700 + [300], 400 + [600], 850 + [150]; «En la bodega hay 1,000 hojas en paquetes de 100. Se usaron 4 paquetes. ¿Cuántas hojas quedan?» [600]. Level 2: how many decenas? 640 [64], 800 [80], 370 [37]; 60 decenas [600], 52 decenas [520]; which is more: 7 centenas / 73 decenas*; 4 centenas* / 39 decenas. Level 3: 993 + [7], 480 + [520], 275 + [725] = 1,000; «Para el convivio llegaron 1,000 vasos en paquetes de 10. Se abrieron 65 paquetes.» How many packets stay closed? [35]; how many vasos? [350]; V / F: «1,000 son 99 decenas y 10 unidades» [V]. |
| G2-152 | greater less between french | fr | 3 | Mayor que, menor que, entre (es3-mat-numeros-1000) | Level 1: < or >: 418 [<] 481, 709 [>] 699, 350 [>] 305; circle the numbers between 200 and 300: 199, 205*, 290*, 310. Level 2: write one number between: 540 and 550 [541 to 549], 698 and 701 [699 or 700]; order from least: 832, 283, 328, 823 [283, 328, 823, 832]. Level 3: all numbers between 495 and 505 with a 0 in the ones [500]; «Es mayor que 600 y menor que 650, tiene 3 decenas y 8 unidades» [638]; how many whole numbers lie between 398 and 403? [4]. |
| G3-633 | calculate with hundreds and tens | fi, de | 3 | Sumo y resto decenas y centenas de cabeza (es3-mat-numeros-1000) | Level 1: the small sum helps: 6 + 3 [9], 60 + 30 [90], 600 + 300 [900]; 8 − 5 [3], 80 − 50 [30], 800 − 500 [300]; 500 + 20 [520], 740 − 40 [700]. Level 2: does the C or the D change? 420 + 200 [620], 420 + 50 [470]; 560 − 30 [530], 560 − 300 [260]; over the hundred: 90 + 40 = 90 + [10] + [30] = [130]; 370 + 60 = 370 + [30] + [30] = [430]. Level 3: 310 + [280] = 590; [760] − 350 = 410; 640 − [210] = 430; Citlali’s way: 290 + 340 = 300 + 330 [630]; do 480 + 260 in her way [500 + 240 = 740]; your way for 710 − 290 [420]. |
| G3-291 | written addition explaining every step | fi, de | 3 | Explico cada paso y busco el error (es3-mat-suma) | Level 1: complete: 346 + 228: 6 U + 8 U = [14] U: escribo [4], llevo [1]; 1 + 4 + 2 = [7] D; 3 + 2 = [5] C: [574]; 573 + 264: 3 + 4 = [7]; 7 + 6 = [13] D: escribo [3], llevo [1]; 1 + 5 + 2 = [8]: [837]; then alone 419 + 353 [772], 285 + 162 [447]. Level 2: V / F and correct: 238 + 427 = 665 [V]; 486 + 251 = 637 [F, 737]; 159 + 316 = 465 [F, 475]; what went wrong in 325 + 43 = 755? «olvidó lo que llevaba» / «sumó mal las unidades» / «no acomodó bien las cifras»* [368]. Level 3: missing digits: 3_7 + 24_ = 585 [3 and 8: 337 + 248]; 29_ + _15 = 708 [3 and 4: 293 + 415]; explain in one sentence the error of Diego: 367 + 218 = 575 [he forgot the decena he carried: 585]. |
| G3-649 | written mental calculation with steps | sv | 3 | Sumo por partes: centenas, decenas, unidades (es3-mat-suma) | Level 1: 234 + 145: 200 + 100 = [300], 30 + 40 = [70], 4 + 5 = [9]: [379]; 412 + 326 [738]; 521 + 257 [778]. Level 2: with a full ten: 256 + 137: 300, 80, 13 [393]; 348 + 226 [574]; subtract by parts without desagrupar: 687 − 254 [433]; 958 − 326 [632]. Level 3: choose the quick way: 399 + 145: 400 + 144 [544]; 250 + 475 [725]; 600 − 299 = 600 − 300 + 1 [301]; Tadeo writes 465 + 218 = 600 + 70 + 3 = 673: what is wrong? [5 + 8 = 13: 683]. |
| G3-648 | is the answer reasonable | sv | 3 | ¿Es razonable el resultado? (es3-mat-suma) | Level 1: estimate with centenas, then circle razonable / no razonable: 398 + 204 = 602 [razonable, about 600]; 512 + 189 = 901 [no, about 700]; 97 + 305 = 402 [razonable, about 400]. Level 2: circle the reasonable answer: 287 + 412: 499 / 699* / 899; 605 − 198: 407* / 307 / 803; 149 + 152: 201 / 301* / 401. Level 3: «Al museo entraron 218 personas el sábado y 395 el domingo. Un letrero dice: 513 visitantes.» Can it be right? [no: about 600; exactly 613]; «Compré tres cosas de $98, $103 y $99. ¿Me alcanza con $300?» [exactly 300: sí, justo]; write what you do when your answer is not reasonable [repaso la cuenta]. |
| G3-634 | subtract in steps take away or count up | de | 3 | ¿Quito o completo? Dos caminos para restar (es3-mat-resta) | Before the calculation the child circles «quito» or «completo». Level 1: quito: 368 − 120: 268, [248]; 475 − 230: 275, [245]; completo: 302 − 298: from 298 to 302 [4]; 501 − 495 [6]. Level 2: choose: 634 − 210 [424, quito], 703 − 697 [6, completo], 820 − 795 [25, completo], 956 − 340 [616, quito]; draw the jumps on the open line. Level 3: both ways: 412 − 385: 412 − 300 − 80 − 5 [27]; from 385: 15 + 12 [27]; a third way for 48 − 29: 48 − 30 = [18], 18 + 1 = [19]; write a subtraction for which «completo» is quick [any with two near numbers]. |
| G3-292 | checking with the inverse calculation and an estimate | fi, de, no | 3 | Compruebo con la operación contraria (es3-mat-resta) | Words: comprobar, comprobación. Level 1: 640 − 320 = [320], comprobación 320 + 320 = [640]; 580 − 230 [350], 350 + 230 = [580]; 790 − 450 [340]; which sum checks 560 − 210 = 350? 350 + 210 = 560* / 560 + 210 = 770 / 350 − 210 = 140. Level 2: V / F by checking: 432 − 158 = 274 [V: 274 + 158 = 432]; 705 − 246 = 469 [F: 459]; 361 − 125 = 246 [F: 236]. Level 3: [612] − 238 = 374; 540 − [165] = 375; «A Ximena le dieron $135 de cambio. Pagó con $500 y compró algo de $375.» right? [no: $125]; explain in one sentence why the sum checks the subtraction [si junto lo que quité con lo que quedó, vuelvo a tener el total]. |
| G3-992 | which facts do you need word problems and estimation questions | de | 3 | ¿Qué datos necesito? (es3-mat-problemas) | Level 1: cross out nothing: underline the fact that is not needed: «La biblioteca tiene 245 cuentos y 128 libros de ciencias. Abre a las 9. ¿Cuántos libros son?» [abre a las 9; 373]; «Mateo mide 128 cm. Tiene 85 canicas y pierde 27. ¿Cuántas le quedan?» [128 cm; 58]. Level 2: mark with ✓ the missing fact and then use it: «Un cuaderno cuesta $38. ¿Cuánto cambio recibe Regina?» ✓ con cuánto paga* / de qué color es; she pays $50 [$12]; «En el tren van 316 personas. Bajan algunas.» ✓ cuántas bajan* / adónde va el tren; 149 get off [167]. Level 3: one text, three questions: «En la carrera corren 432 personas: 218 mujeres, los demás hombres. Llegan a la meta 397.» men? [214]; how many did not arrive? [35]; how many women arrived? [no se puede saber]; write a question that can be answered. |
| G3-175 | add subtract problems to 10000 french | fr | 3 | Un esquema de barras para pensar (es3-mat-problemas) | Numbers of up to three digits. Level 1: bars given: «En la cosecha juntaron 385 kg de naranjas y 240 kg de limones.» [625 kg]; «El cerro Chico mide 640 m, el cerro Grande 215 m más.» [855 m]. Level 2: draw the bars: «Una bicicleta cuesta $950: $280 más que un patín. ¿Cuánto cuesta el patín?» [$670]; «San Juan tiene 482 casas y El Mezquite 317. ¿Cuántas más tiene San Juan?» [165]. Level 3: + or −? «El sábado llegaron 356 visitantes, 128 menos que el domingo. ¿Cuántos llegaron el domingo?» + [484]; «Hoy se vendieron 270 boletos, 95 más que ayer. ¿Cuántos ayer?» − [175]; invent a problem for the bar 400 = 160 + ? [240]. All places invented. |
| G3-993 | solving word problems with a sketch | de | 3 | Dibujo postes, árboles y cortes (es3-mat-problemas) | Level 1: count in the drawing: a straight fence with 5 posts: how many gaps? [4]; 7 posts [6]. Level 2: «Se plantan 6 árboles en fila, uno cada 5 pasos. ¿Cuántos pasos hay del primero al último?» [25]; «Un listón se corta en 5 pedazos. ¿Cuántos cortes?» [4]. Level 3: «A lo largo de un camino de 40 m hay un poste cada 10 m, también al principio y al final. ¿Cuántos postes?» [5]; a ring of 8 chairs with one ribbon between two neighbours: how many ribbons? [8, because it closes]; make your own sketch problem. |
| G3-290 | inventing word problems for a calculation and a table | fi, de, sv | 3 | Invento problemas con una lista de precios (es3-mat-problemas) | List of an invented papelería: mochila $320, estuche $85, juego de colores $115, diccionario $210. Level 1: match story and calculation: «Compro la mochila y el estuche» 320 + 85* / 320 − 85 [$405]; «¿Cuánto más cuesta el diccionario que los colores?» 210 − 115* / 210 + 115 [$95]. Level 2: diccionario and colores [$325]; pay the mochila with $500 [$180 de cambio]; all four things [$730]. Level 3: write a question whose answer is $125 [¿Cuánto más cuesta el diccionario que el estuche?: 210 − 85]; a story for 500 − 325 [$175]; a story with two operations; a friend solves it. |
| G3-174 | multiply by 4 and 8 by doubling french | fr | 3 | Por 4 y por 8: doble y doble (es3-mat-tablas) | Level 1: 4 × 6: 6, doble [12], doble [24]; 4 × 9 [18, 36]; 4 × 7 [14, 28]. Level 2: 8 × 3: [6, 12, 24]; 8 × 6 [12, 24, 48]; 8 × 7 [14, 28, 56]; 8 × 9 [18, 36, 72]. Level 3: 4 × 15 [30, 60]; 8 × 11 [22, 44, 88]; «Un pulpo tiene 8 brazos. ¿Cuántos brazos tienen 4 pulpos?» [32]; Sofía knows 4 × 8 = 32: how does she find 8 × 8? [doble: 64]. |
| G3-987 | comparing ways to calculate clever strategies finding mistakes | de | 3 | Comparo caminos y encuentro el error (es3-mat-tablas) | Level 1: who is right? 6 × 8: Valentina 5 × 8 + 8 = [48] ✓; Mateo 6 × 8 = 6 + 8 = 14 [mixed up × and +]. Level 2: circle the wrong step: 9 × 7 = 10 × 7 − 9 = 61 [take away 7: 63]; 7 × 8 = 7 × 7 + 8 = 57 [plus 7: 56]; 4 × 12 = 2 × 12 + 2 = 26 [doble of 24: 48]. Level 3: two ways for 6 × 7 [42]; which start helps most for 9 × 6: 10 × 6* / 3 × 6 / 5 × 6 (all can be right; the key names the shortest) [54]; explain why 3 × 8 and 6 × 4 are equal [one factor double, the other half: 24]. |
| G3-297 | sum difference product quotient technical words | fr, fi, de | 3 | Dividendo, divisor, cociente (es3-mat-division) | Words of 2.º (sumandos, diferencia, factores, producto) come back; new: dividendo, divisor, cociente; no residuo. Level 1: name the result: 18 ÷ 3 = 6 [cociente], 52 − 17 = 35 [diferencia], 6 × 7 = 42 [producto], 34 + 29 = 63 [suma]. Level 2: numbers under the words: 45 ÷ 9 = 5 [dividendo 45, divisor 9, cociente 5]; 8 × 4 = 32 [factores 8 y 4, producto 32]; 61 − 28 = 33 [minuendo 61, sustraendo 28, diferencia 33]. Level 3: dividendo 56, divisor 7 [8]; cociente 9, divisor 4: dividendo [36]; two numbers with suma 13 and producto 40 [5 y 8]; dividendo 24, cociente 3: divisor [8]. |
| G3-170 | thousands big collections french | fr | 3 | Millares, centenas, decenas y unidades (es3-mat-numeros-9999) | Cubo grande 1,000, placa 100, barra 10, cubito 1; table UM C D U (letters of the textbook: unidades de millar, centenas, decenas, unidades). Level 1: read the blocks: 1, 3, 2, 4 [1,324]; 2, 0, 5, 1 [2,051]; 3, 1, 0, 0 [3,100]; match words: mil cinco [1,005], dos mil quince [2,015], cuatro mil trescientos [4,300]. Level 2: mixed order: 3 U, 5 C, 2 UM, 7 D [2,573]; 8 D, 4 UM, 6 U [4,086]; what is the 6 worth? 6,120 [6,000], 2,640 [600], 3,065 [60], 9,906 [6]. Level 3: packets of 100 hojas: 4,738 hojas [47 paquetes y 38 hojas]; 1,000 more than 5,290 [6,290]; 100 more than 3,960 [4,060]; 10 less than 7,003 [6,993]. |
| G3-172 | compare and order to 10000 french | fr | 3 | Ordeno números: anterior, posterior, entre (es3-mat-numeros-9999) | Level 1: 4,268 [>] 426; 3,517 [<] 3,571; 6,090 [<] 6,900; order 2,807, 2,087, 2,870, 2,078 [2,078, 2,087, 2,807, 2,870]. Level 2: anterior and posterior: 4,999 [4,998, 5,000]; 7,100 [7,099, 7,101]; circle between 5,300 and 5,400: 5,299, 5,303*, 5,390*, 5,430. Level 3: riddle: between 6,400 and 6,500, 2 D and 9 U [6,429]; four equal digits between 3,000 and 4,000 [3,333]; cards 5, 0, 8, 3: greatest [8,530], smallest [3,058]. |
| G3-635 | times tables with tens 3 times 40 | fr, de | 3 | Por 10, por 20, por 30 (es3-mat-productos) | Say «cada cifra pasa a la siguiente posición», not «agrego un cero». Level 1: 6 × 10 [60], 23 × 10 [230], 47 × 10 [470], 80 × 10 [800]; the 2 of 23 is worth 20: after × 10 it is worth [200]. Level 2: 12 × 20 = 12 × 2 × 10 = [24] × 10 = [240]; 14 × 20 [280]; 11 × 30 [330]; 21 × 30 [630]; 7 × 30 [210]; 240 ÷ 6: 24 decenas ÷ 6 [4 decenas: 40]. Level 3: [30] × 5 = 150; 20 × [9] = 180; [13] × 10 = 130; «Una caja tiene 24 jugos. ¿Cuántos jugos hay en 10 cajas? [240] ¿En 20? [480]»; is 6 × 40 the same as 8 × 30? [sí: 240]. |
| G3-636 | multiply in steps 4 times 37 | fr, fi, de | 3 | Parto el número: 4 × 26 = 4 × 20 + 4 × 6 (es3-mat-productos) | Level 1: with barras and cubitos: 2 × 34 [60 + 8 = 68], 3 × 23 [60 + 9 = 69], 5 × 14 [50 + 20 = 70], 4 × 26 [80 + 24 = 104]. Level 2: 6 × 35 [180 + 30 = 210], 7 × 28 [140 + 56 = 196], 3 × 58 [150 + 24 = 174], 8 × 43 [320 + 24 = 344]. Level 3: from the next decena: 5 × 39 = 5 × 40 − 5 [195], 3 × 98 = 300 − 6 [294]; Emiliano writes 6 × 47 = 240 + 7 = 247: what is missing? [6 × 7 = 42: 282]; «Un camión lleva 45 pasajeros. ¿Cuántos llevan 4 camiones llenos?» [180]. |
| G3-909 | multiply with partial products | en | 3 | El rectángulo de las multiplicaciones parciales (es3-mat-productos) | A rectangle of cuadritos cut into parts; say «cuadritos», never área. Products below 1,000. Level 1: one factor of one digit: 6 × 24: parts 6 × 20 [120] and 6 × 4 [24]: [144]; 7 × 36: [210], [42]: [252]. Level 2: two factors of two digits, one a small teen: 12 × 14: 10 × 10 [100], 10 × 4 [40], 2 × 10 [20], 2 × 4 [8]: [168]; 13 × 15: [100], [50], [30], [15]: [195]; 11 × 26: [200], [60], [20], [6]: [286]. Level 3: a part is missing: 14 × 23 = 200 + 30 + [80] + 12 = [322]; 21 × 32 = [600] + 40 + [30] + 2 = [672]; «Una sala tiene 15 filas de 22 butacas» [200 + 20 + 100 + 10 = 330]. This is the way of 3.º; the short written form comes in 4.º. |
| G3-910 | times as many | fr, en | 3 | El doble, el triple, cuatro veces más (es3-mat-productos) | Say «4 veces lo que tiene …», «el triple»; do not say «4 veces más que» in a task. Level 1: bars: el doble de 16 [32], el triple de 9 [27], 4 veces 12 [48]; 35 is [5] veces 7. Level 2: «4 más que 8» [12], «4 veces 8» [32], «Renata junta 14 latas. El grupo junta 6 veces esa cantidad.» [84]; «27 es el triple de …» [9]. Level 3: × or +? «Un burro pesa 180 kg, su cría 135 kg menos.» − [45 kg]; «Una planta mide 15 cm. En mayo mide 5 veces eso.» × [75 cm]; «El papalote grande cuesta $96, el doble que el chico.» ÷ [$48]. |
| G3-280 | quantity and price continuing and using price tables | de | 3 | Si 3 cuestan $24, ¿cuánto cuestan 5? (es3-mat-mercado) | Invented prices. Level 1: table aguacates a $8: 1 [8], 2 [16], 3 [24], 4 [32], 5 [40]; table elotes a $25: 2 [50], 4 [100], 10 [250]. Level 2: from many to one: 4 paletas $48: one [$12], 3 [$36], 7 [$84]; 6 naranjas $18: one [$3], 10 [$30]. Level 3: «3 jabones cuestan $24. ¿Cuánto cuestan 5?» [$40]; where is one gelatina cheaper: 4 por $36 [$9] or 5 por $40* [$8]; «Compro 2 elotes de $25 y 3 aguacates de $8.» [$74]. |
| G3-641 | estimate when shopping is there enough money | fi, de | 3 | ¿Me alcanza el dinero? Estimo (es3-mat-mercado) | To the next ten pesos. Level 1: 48 [50], 32 [30], 67 [70], 119 [120]; enough? $48 + $32: about [80], I have $100 [sí]; $67 + $58: about [130], I have $100 [no]. Level 2: three things: 29 + 42 + 18: about [30 + 40 + 20 = 90], I have $100 [sí, 89]; 63 + 78 + 41: about [180], I have $150 [no, 182]. Level 3: near: calculate: 46 + 34 + 21: about [100], exactly [$101], I have $100 [no]; 152 + 39 + 8: about [200], exactly [$199], I have $200 [sí]; when is an estimate not enough? [when it is very near what I have]. |
| G3-908 | savings plans and money decisions | en | 3 | Mi plan de ahorro (es3-mat-mercado) | Words: ahorro, gasto, ingreso (what comes in). No child is poor or rich. Level 1: match: «Guardo $10 cada semana» [ahorro], «Compro un agua de $15» [gasto], «En la rifa juntamos $300» [ingreso]; «Ángel ahorra $15 a la semana. ¿Cuánto tiene en 4 semanas?» [$60]; «Un libro cuesta $90. ¿En cuántas semanas?» [6]. Level 2: plan of a group: ingresos rifa $450, venta de aguas $280 [$730]; gastos premios $210, vasos y fruta $145 [$355]; queda [$375]; enough for balls of $390? [no, faltan $15]. Level 3: two plans for $240: $30 a la semana [8 semanas], $40 a la semana [6 semanas]; Camila saves $30 and takes out $20 once in week 3: how much is there after week 5? [$130]; what would you do first with $200 of the group? (own reason). |
| G2-841 | more parts smaller parts | fi, en | 3 | Doblo una tira: 1/2, 1/4, 1/8, 1/16 (es3-mat-fracciones) | Strips of paper, all as long as each other; words medio, cuarto, octavo, dieciseisavo; every fold doubles the number of parts. Level 1: how many parts after 1 fold [2], 2 [4], 3 [8], 4 [16]? join strip and name. Level 2: colour one part of each strip and write 1/2, 1/4, 1/8, 1/16; which part is largest? [1/2]; smallest? [1/16]; 1/4 [>] 1/8, 1/16 [<] 1/8. Level 3: V / F: «1/8 es mayor que 1/4 porque 8 es mayor que 4» [F]; how many dieciseisavos make 1/8? [2], 1/4? [4], 1/2? [8]; cut 1/8 in two equal parts [1/16]; two strips of DIFFERENT length: is half of the long one as much as half of the short one? [no: the whole is different]. |
| G3-912 | fractions as sums of unit fractions | fr, en | 3 | Sumo y resto medios, cuartos y octavos con tiras (es3-mat-fracciones-comparar) | Every task has its strip (16 squares = 1 entero), nothing is solved by rule. Level 1: 3/4 = 1/4 + 1/4 + [1/4]; 5/8 = 2/8 + [3/8]; 1 entero = 1/2 + [1/2] = 3/4 + [1/4]. Level 2: 1/2 + 1/4: colour both on the strip: [3/4]; 1/4 + 3/8 [5/8]; 1/2 − 1/8 [3/8]; 3/4 − 1/2 [1/4]; «Citlali usó 1/2 metro de listón rojo y 1/4 de metro de azul.» [3/4 de metro]. Level 3: «De una gelatina de 16 pedazos iguales comieron 1/2 y luego 1/8 de la gelatina. ¿Qué parte queda?» [3/8 = 6 pedazos = 6/16]; two different sums that give 3/4 [for example 1/2 + 1/4, 5/8 + 1/8]; Mateo writes 1/2 + 1/4 = 2/6: how does the strip show that it is wrong? [2/6 is less than 1/2]. The example 1/2 + 3/8 belongs to the textbook (Nuestros saberes 3.º, pp. 93–95): take other numbers. |
| G2-154 | fractions same denominator french | fr, fi | 3 | Problemas con jarras: octavos y dieciseisavos (es3-mat-fracciones-comparar) | Jars and strips divided into 8 or 16 marks. Level 1: 3/8 + 2/8 [5/8], 7/8 − 4/8 [3/8], 5/16 + 6/16 [11/16]: colour, then write. Level 2: «En la jarra hay 7/8 de litro de agua. Se sirven 3/8.» [4/8 = 1/2 litro]; «Una tabla pintada: 5/16 en la mañana, 7/16 en la tarde.» [12/16 = 3/4]; «Falta para el entero: 9/16 + …» [7/16]. Level 3: 1/8 + _ = 6/8 [5/8]; _ − 3/16 = 8/16 [11/16]; Leonardo ate 2/8 of a gelatina, Yaretzi 3/8, both the same gelatina: how much is left? [3/8]; write a problem for 6/8 − 2/8 [4/8]. |
| G2-637 | metres and centimetres | fi, sv | 3 | Estimo y mido: ¿metros o centímetros? (es3-mat-longitud) | Level 1: which unit? largo del salón [m], lápiz [cm], camión [m], goma [cm], cancha [m]; as long as 1 m: un paso grande de un adulto* / una mano. Level 2: circle the likely length: puerta 2 m* / 20 m / 20 cm; cuaderno 25 cm* / 25 m; silla de alto 80 cm* / 8 cm; then estimate and measure three real things: «Creo», «Mido». Level 3: Santiago says «Mi mesa mide 6 m»: what did he mean? [60 cm, or 6 dm]; order 1 m, 90 cm, 1 m 5 cm, 120 cm [90 cm, 1 m, 1 m 5 cm, 120 cm]; half a metre [50 cm], a quarter [25 cm], three quarters [75 cm]. |
| G3-176 | metre to millimetre french | fr, fi | 3 | Metro, decímetro, centímetro (es3-mat-longitud) | No millimetres. Level 1: 1 m = [10] dm = [100] cm; 1 dm = [10] cm; 5 dm = [50] cm; 3 m = [30] dm; 80 cm = [8] dm. Level 2: 47 cm = [4] dm [7] cm; 2 m 35 cm = [235] cm; 1/2 m = [5] dm; 6 dm [=] 60 cm; 9 dm [<] 1 m; 125 cm [>] 1 m 2 dm. Level 3: order 7 dm, 65 cm, 3/4 m, 1/2 m [1/2 m, 65 cm, 7 dm, 3/4 m]; «Un listón de 1 m se corta en 4 partes iguales.» [25 cm = 1/4 m]; «Una puerta mide 2 m. La niña mide 13 dm. ¿Cuánto le falta para llegar arriba?» [7 dm]; V / F: «5 dm es más que 1/2 m» [F: igual]. |
| G2-632 | kilograms weigh and compare | fi, sv | 3 | ¿Más o menos de un kilo? (es3-mat-peso-capacidad) | Level 1: more or less than 1 kg? pluma [menos], sandía [más], manzana [menos], mochila llena [más], bolsa de 1 kg de frijol [igual]. Level 2: read a kitchen scale marked in kg, halves and quarters: [2 kg], [1 kg y 1/2], [3 kg y 1/4]; how many packets of 1/2 kg make 2 kg? [4]. Level 3: order gato 4 kg, perro 12 kg, conejo 2 kg y 1/2, gallina 2 kg [gallina, conejo, gato, perro]; 1/4 kg + 1/4 kg [1/2 kg]; «Una caja vacía pesa 1/2 kg. Con mangos pesa 3 kg.» mangos [2 kg y 1/2]. |
| G3-999 | converting and ordering measures also halves and quarters | de | 3 | Medio kilo, cuarto de kilo, tres cuartos (es3-mat-peso-capacidad) | 1 kg = 1,000 g may be told; the work is with fractions. Level 1: circle what makes 1 kg: 1/2 + 1/2*, 1/4 + 1/4, 1/4 + 3/4*, 1/2 + 1/4. Level 2: < > =: 1/2 kg [>] 1/4 kg; 3/4 kg [<] 1 kg; two quarters [=] 1/2 kg; order 1 kg y 1/4, 3/4 kg, 1/2 kg, 1 kg [1/2, 3/4, 1, 1 y 1/4]; list for the tortillería: 1/2 kg, 1/2 kg, 1 kg: together [2 kg]. Level 3: jitomate 1/2 kg, cebolla 1/4 kg, frijol 1 kg: the bag weighs [1 kg y 3/4]; the bag holds 2 kg: what still fits? [1/4 kg]; «El queso cuesta $160 el kilo (precio inventado). ¿Cuánto cuesta 1/2 kg? [$80] ¿Y 1/4? [$40]». |
| G3-294 | how heavy roughly benchmarks estimating weighing | fr, fi, de | 3 | ¿Cuánto pesa? Estimo y peso (es3-mat-peso-capacidad) | Weights that children can check: 1 litro de agua weighs 1 kg; a packet of 1/2 kg or 1 kg. Level 1: which fits? costal de naranjas 10 kg* / 1/4 kg; bolsa de pan 1/2 kg* / 5 kg; un niño de 8 años 26 kg* / 2 kg; un trompo menos de 1/4 kg* / 3 kg. Level 2: balance: 1 kg = 1/2 + [1/2]; 2 kg = 1 + 1/2 + 1/4 + [1/4]; which weights (1 kg, 1/2 kg, 1/4 kg, one each) for 1 kg y 1/4? [1 and 1/4], for 3/4 kg? [1/2 and 1/4]. Level 3: estimate and weigh three things of the classroom: «menos de 1/4», «cerca de 1/2», «cerca de 1»; «Yaretzi se pesa con su mochila: 31 kg. Sin mochila: 28 kg y 1/2.» [2 kg y 1/2]; why must a backpack be light? (one sentence). |
| G3-949 | liquid volume or weight | en | 3 | ¿Litros o kilos? Elijo qué medir (es3-mat-peso-capacidad) | Level 1: litro or kilo? leche [litro], tortillas [kilo], agua del garrafón [litro], jitomates [kilo], jugo [litro], frijol [kilo]. Level 2: which question asks for capacity? «¿Cuánta agua cabe en la cubeta?» [capacidad], «¿Puedo cargar la cubeta?» [masa], «¿Cuántas botellas de 1/2 litro lleno con 3 litros?» [capacidad: 6]; 1 litro = [2] medios = [4] cuartos; a garrafón holds 20 litros [20]. Level 3: recipe agua de jamaica (invented): 2 litros de agua, 1/2 litro de concentrado: together [2 litros y 1/2]: how many vasos de 1/4? [10]; «De una jarra de 1 litro se sirven tres vasos de 1/4.» [queda 1/4]; which tool: jarra medidora / báscula / metro for each of three jobs. Check once that a garrafón picture says 20 L. |
| G3-295 | word problems with weights shopping parcel animals | fr, de | 3 | Problemas de kilos en el mercado (es3-mat-peso-capacidad) | Level 1: «Don Beto vende 145 kg de papa y 98 kg de cebolla.» [243 kg]; «Un costal tiene 50 kg de maíz. Se usan 18.» [32 kg]. Level 2: «6 cajas de mango pesan 12 kg cada una.» [72 kg]; «36 kg de limón en bolsas de 4 kg.» [9 bolsas]; «Compro 1/2 kg de uva, 1/4 de fresa y 1/4 de ciruela.» [1 kg]. Level 3: «Un elevador carga 300 kg. Suben 3 personas de 72 kg y una caja de 90 kg.» may they? [216 + 90 = 306: no]; «Un puesto recibe 200 kg de jitomate, vende 125 el sábado y 58 el domingo.» [17 kg]; write a problem with 1/2 kg. |
| G3-284 | sorting solids corners edges faces and edge models | de | 3 | ¿Qué figuras forman una casa, una caja, un mueble? (es3-mat-figuras-cuerpos) | Level 1: colour in a drawn casa: 1 triángulo, 4 cuadrados, 2 rectángulos, count and write [1, 4, 2]; which figures cover a caja de cereal? [rectángulos]; a dado? [cuadrados]. Level 2: match solid and faces: cubo [6 cuadrados], prisma triangular [2 triángulos y 3 rectángulos], prisma rectangular with square bases [2 cuadrados y 4 rectángulos], pirámide cuadrada [1 cuadrado y 4 triángulos]. Level 3: skeleton of a cubo with popotes and plastilina: how many popotes? [12], how many bolitas? [8]; of a prisma triangular [9 and 6]; which solid has 5 faces and is a prisma? [prisma triangular]. |
| G3-285 | cube net or cuboid net recognising and drawing nets | de | 3 | ¿Qué caja se arma con estas piezas? (es3-mat-figuras-cuerpos) | Pieces of cuadrados and rectángulos that are taped together; «plantilla» = the flat pattern. Level 1: which set builds a closed box? 6 cuadrados iguales [sí, un cubo], 5 cuadrados iguales [no, falta la tapa], 4 rectángulos iguales y 2 cuadrados that fit [sí]. Level 2: which plantilla folds to a box: a cross of six squares [sí], six squares in one row [no], four rectangles in a row with a square above and one below [sí]; which piece lies opposite the coloured one? [the third of the row]. Level 3: complete the list for a box 5 by 3 by 2 cuadritos: 2 rectángulos of 5 by 3, 2 of [5 by 2], 2 of [3 by 2]; cut from cuadriculada and build it. |
| G3-911 | faces edges and vertices | fr, en | 3 | Prismas rectos: caras, aristas, vértices (es3-mat-figuras-cuerpos) | Level 1: prisma or not? caja de zapatos [sí], lata [no, cilindro], tienda de campaña like a tent with two triangles [sí], pelota [no]. Level 2: count: cubo 6 caras, 12 aristas, 8 vértices; prisma triangular [5, 9, 6]; prisma hexagonal [8, 18, 12]. Level 3: what do you see? the base has n sides: vértices [2 veces], caras [2 más], for a pentagonal base [10 vértices, 7 caras]; «Tengo 12 vértices y soy un prisma» [hexagonal]; describe a prisma so that a friend guesses it. |
| G3-298 | views solids from the front from above from the side | de | 3 | De frente, de lado y desde arriba (es3-mat-figuras-cuerpos) | Which figures do I see? Level 1: a caja de zapatos from the front [rectángulo], a cubo from above [cuadrado], a lata from above [círculo], a lata from the side [rectángulo]. Level 2: a building of 5 cubes (back 2 1 1, front 1 0 0): from above [4 squares: three in a row, one before the left one]; from the front [2 1 1]; from the right one of three drawings [heights from front to back: 1, 2]. Level 3: from the front I see a triángulo, from above a cuadrado with its two diagonals: [pirámide cuadrada]; from every side a cuadrado [cubo]; draw your mochila or a building of your town from the front with cuadrados, rectángulos and triángulos. |
| G3-996 | drawing a mirror image also away from the line | de | 3 | La figura del otro lado del eje (es3-mat-triangulos-simetria) | Count the squares to the axis, the same number on the other side. Level 1: corners on the axis or one square away: complete a L and a flag. Level 2: triangle with corners 1, 3 and 3 squares from the vertical axis; a polygon with 5 corners at a horizontal axis. Level 3: a figure 2 squares away on one side, find the error in Mateo’s image (one corner is 3 instead of 2 squares away); draw half of a papel picado and its other half. Say eje de simetría. |
| G3-183 | two way table french | fr, fi | 3 | La tabla de doble entrada (es3-mat-datos) | Level 1: talleres de los terceros: danza 8, 6 (3.º A, 3.º B) [14]; futbol 9, 12 [21]; pintura 7, 5 [12]; columns [24], [23], all [47]; which taller most in 3.º A? [futbol]. Level 2: missing: agua de jamaica 15, [9], total 24; agua de limón [12], 14, total 26; totals 27, 23, [50]. Level 3: build the table: «En 3.º A hay 24 alumnos: 15 llegan caminando, los demás en transporte. En 3.º B 11 llegan caminando y 12 en transporte.» [A 15, 9, 24; B 11, 12, 23; total 26, 21, 47]; write a question that the table answers and one it does not. |
| G3-287 | questions about timetable bus timetable and chart | de | 3 | Preguntas a un horario y a una tabla (es3-mat-datos) | Horario of an invented 3.º: 8:00–9:00 Español, 9:00–10:00 Matemáticas, 10:00–10:30 recreo, 10:30–11:15 Ciencias, 11:15–12:00 Educación Física, 12:00–12:30 lectura. Level 1: what comes after recreo? [Ciencias]; when does lectura begin? [12:00]; which is shorter, recreo or Ciencias? [recreo]. Level 2: how long: Ciencias [45 minutos], recreo [media hora], from 8:00 to 12:30 [4 horas y media]; table of frequencies «Libros leídos en un mes»: 0 libros 3 niños, 1 libro 9, 2 libros 7, 3 libros 4: how many children? [23]; how many read two or more? [11]. Level 3: V / F with the table: «9 niños leyeron un libro» [V], «Todos leyeron» [F], «Leyeron 27 libros en total» [F: 9 + 14 + 12 = 35]; order the parts of the morning by length [recreo and lectura 30, Ciencias and Educación Física 45, Español and Matemáticas 60]; write a question for each table. |
| G3-632 | my own survey from question to graph | fi, sv | 3 | Mi encuesta: de la pregunta al pictograma (es3-mat-datos) | Table of frequencies and pictogram, no bars. Level 1: which question fits the data papalote 12, balero 8, trompo 14, canicas 10? «¿Qué juguete tradicional prefieres?»* / «¿Dónde se compra un trompo?» / «¿Cuánto cuesta el balero?»; from tallies to numbers; most? [trompo]; how many answers? [44]. Level 2: pictogram with one circle = 2 votes for the same data: circles [6, 4, 7, 5]; difference of most and least [6]. Level 3: own question, at least 15 answers, tallies, table of frequencies, pictogram with a key you choose, two sentences «Lo más frecuente es …», «Me sorprendió …». No question about home, money, body or religion. |
| G3-006 | choose a strategy | fi, sv | 3 | Dibujo, pruebo, hago una tabla, empiezo por el final (es3-raz-estrategias) | Four strategies with a letter: D dibujo, P pruebo y corrijo, T tabla, F empiezo por el final. Level 1, the strategy is given: D: «En la calle hay 8 faroles en fila, uno cada 5 pasos. ¿Cuántos pasos del primero al último?» [7 × 5 = 35]; T: «Hay 3 lirios en el estanque y cada semana hay el doble. ¿En cuántas semanas hay 24?» 3, 6, 12, 24 [3]; F: «Ximena compra una libreta de $18 y un lápiz de $7. Le quedan $15. ¿Cuánto tenía?» [$40]. Level 2, choose: «Una hoja se corta en 4 y cada pedazo otra vez en 4» [16, D]; «En la bolsa hay 7 monedas de $2 y de $5: $26.» [3 de $2 y 4 de $5, P]; «Pienso un número, le sumo 6 y saco el doble: 34.» [11, F]. Level 3: with two strategies: «Dos números seguidos suman 47» [23 y 24]; «En el corral hay gallinas y borregos: 10 cabezas, 28 patas.» [6 gallinas, 4 borregos]; «Santiago lee cada día 2 páginas más que el día anterior; el primer día 4. ¿Cuántas lee en 5 días?» [4 + 6 + 8 + 10 + 12 = 40]; write which strategy you used and why. |
| G3-007 | always sometimes never | fi, sv | 3 | ¿Siempre, a veces o nunca? (es3-raz-estrategias) | Level 1: try with examples: «Un número de tres cifras es menor que 100» [nunca]; «Si multiplico un número por 10, termina en 0» [siempre]; «La suma de dos números de dos cifras tiene tres cifras» [a veces]; «El doble de un número es par» [siempre]. Level 2: one example that fits and one that does not, a dash where there is none: «Un número de la tabla del 3 es impar» [a veces: 9, 12]; «Un número por 1 es igual a ese número» [siempre: 7 × 1 = 7, –]; «Un triángulo tiene cuatro lados» [nunca: –, 3 lados]. Level 3: which number shows that it is false? «Todos los números de la tabla del 6 son mayores que 10»: 6*, 18, 24, 30; «Los números pares terminan en 2, 4 o 6»: 14, 38*, 52; change it so that it is always true: «Una fracción es mayor si su denominador es mayor» [es menor, con el mismo numerador]. |

Workshop pages: G2-471 (Pago con pocas monedas y billetes; package 3) · G2-408 (Coloreo una fracción del grupo; package 3) · G3-475 (¿Cuánto tiempo pasó?; package 3) · G3-471 (El gran sudoku de dibujos; package 3) · G3-472 (Cuadrados mágicos y jaulas de números; package 3).

## Not sure

- The free textbooks were read in the edition 2025 (and older Desafíos matemáticos, ciclo 2022); the catalogue of ciclo 2026–27 links the same titles, its page images were not opened.
- The textbook of 1.º uses < and cm, that of 2.º shows the galera with residuo: the plan follows the Programme, not the textbook. A teacher who follows the book page by page meets these things earlier.
- Published pages on fractions (G3-315, G3-316, G3-318, G3-319, G3-320, G3-321, G3-322) also print tercios and sextos. The lessons say which cards to use. A Mexican set with only medios, cuartos, octavos would be cleaner: for the lead, a level of the existing types, no new number.
- Published words that are not Mexican, for the defect queue: K-059 «Halla y rodea», K-002 «Cuenta y rodea», K-038 «¿Pesado o liviano?», G1-212 and G1-233 to 237 «agujas» (manecillas), G1-235 «menos cuarto» (cuarto para las), G2-237 «gráficos», G2-293 «¿cuánto devuelven?» (¿cuánto me dan de cambio?), G3-357, G3-360, G3-362, G3-363 «restas con llevadas» (restas con transformación). G1-443 circles palomita or tache and G1-447 marks wrong answers with X: not used here.
- Prices of tortillas, leche and huevo in G2-631 are near figures that press articles reported from Profeco in April and May 2026 (search results, not opened at the source). The page prints «precios de ejemplo».
- The words «restas con transformación» and «desagrupar» are both used in Mexico; textbooks changed them over the years. The plan says desagrupar and names «pedir prestado» once for the family.
- An abaco is printed in the textbook of 1.º (p. 45); no page here has one. The Italian page (NEEDS 1:abacus-tens-ones) can be taken as a sibling later, without a number of Spanish.
- Weights of a corcholata, sizes of steps, how long a sand clock runs: general knowledge, not looked up.
- The song of the elephants (K-088) is quoted with one line as tradition; its wording differs from region to region.
- K has 57 lessons instead of about 50, because 37 of them stand on pages that are already published in Spanish. 1.º to 3.º have 301 instead of about 280 for the same reason (173 on published pages).
- Lengths of the units suppose four to five hours of maths a week; the school decides the hours, so the weeks are a proposal.

## draft-defs (report only, --repeat)

| List | Lessons | Refused: no Mexican page yet (sibling, workshop) | Refused: no teaching point yet (NEEDS) |
|---|---|---|---|
| es-math-k.json | 57 | 19 | 1 |
| es-math-1.json | 105 | 33 | 1 |
| es-math-2.json | 98 | 40 | 5 |
| es-math-3.json | 98 | 46 | 3 |
| es-thinking.json | 22 | 9 | 0 |

No other refusal: every type belongs to its point and stands once in the Mexican maths year and in no list of Lenguajes, every slug and title is unique, titles are at most 60 characters, descriptions 120 to 160 with {L} and {W} filled. es-math-p.json is checked by p.js (points, pages, lines, strands).
