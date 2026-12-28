# YEAR-ADAPT pt: Matemática, raciocínio e Computação desplugada (educação infantil, 1º, 2º e 3º ano), Brazil

Authored 2026-12-28. Texts: BNCC (EI02ET, EI03ET, EF01MA to EF03MA) and BNCC Computação (EI03CO, EF01CO to EF03CO, EF15CO). pt = Brazilian Portuguese; nothing from Portugal. The year runs from February to December. Models: the Finnish year for educação infantil and 1º ano, the French year for 2º and 3º ano, the Mexican and Italian years for the form. Lists: `frontend/content/units/lists/pt-math-p.json`, `pt-math-k.json`, `-1`, `-2`, `-3`, `pt-thinking.json` (with Computação). Source lines for the page writers: `C:/Users/rkgen/lcs-stage-d/stage-p/pt/adapt-math/src-p.txt`, `src-k.txt`, `src-1.txt`, `src-2.txt`, `src-3.txt`, `src-t.txt` (raciocínio, Computação); the head of each file holds the rules of that grade. Facts, prices and teacher material opened: `SOURCES.md` in the same folder.

Kinds: **existing** = published in Portuguese; **workshop** = the Portuguese strings exist, the page only has to be checked and printed; **sibling** = the page exists in another language and needs its native Brazilian version; **NEEDS** = a new page, described below.

## How to read a source line

- `-point|types|title|codes|note`; `@` a unit, `!` a NEEDS page (`point|title|codes|what the child does|three levels`).
- Codes: `=` the goals the crosswalk gives the point; `2MA06` = EF02MA06, `15CO02` = EF15CO02, `e3ET07` = EI03ET07, `e2ET07` = EI02ET07. The lists hold the full ids.
- In a note the answer stands in brackets `[…]` behind the task, or a `*` behind the right one of several choices `a / b* / c`: it belongs on the key, never on the page of the child. Level 1 is the easy page, level 2 the core page, level 3 the hard one. The words of the page stand in Portuguese, the directions to the writer in English; « » mark words to print, on the page the quotation marks are “ ”.
- `T<etapa>[…]` (1º ano): words the child reads alone, checked against the livrinhos; everything else in the 1º ano is read aloud by the adult.
- `%` before a note: the strings exist, the page has to be printed; the note says what to check. `$`: published, nothing to write; the text only says how the lesson uses it.
- `+` in src-p.txt: the type is built by the page writer of the language year (package 1); this package takes only its easy copy.
- Numbers: 1.000 with a point, R$ 12,50 with a comma, digital clock 14:30, in a text 14h30, × and ÷, V / F or sim / não.

## Counts

| Band | Units | Lessons | Weeks | Existing | Workshop | Sibling | NEEDS |
|---|---|---|---|---|---|---|---|
| P (3 and 4 years), theme weeks | 5 | 33 | 5 | 10 | 0 | 23 | 0 |
| K | 10 | 52 | 32 | 36 | 0 | 15 | 1 |
| 1 | 17 | 107 | 39 | 72 | 4 | 30 | 1 |
| 2 | 17 | 101 | 39 | 54 | 9 | 31 | 7 |
| 3 | 16 | 87 | 39 | 44 | 1 | 38 | 4 |
| 1 to 3 | 50 | 295 | 117 | 170 | 14 | 99 | 12 |
| raciocínio e Computação K, 1, 2, 3 | 10 | 47 | 19 | 13 | 1 | 31 | 2 |

Asked: P five weeks, K about 50 (planned 52), 1º to 3º ano together about 280 (planned 295), thinking and Computação about 40 (planned 47). There are more because 219 lessons stand on pages that are already published in Portuguese. Every objective named above has a lesson, except EF03CO09, which the language year teaches (see Rulings).

## Units in order

### Educação infantil, 3 e 4 anos (P)

#### Quantos somos hoje? — `ptp-mat-quantos-somos` (7 atividades, 1 semana, March)

metaTitle: Contar brincando na educação infantil: 3 e 4 anos · metaDescription: Contar brincando com crianças de 3 e 4 anos: 7 atividades para contar a turma na roda, cantar números, dar um copo a cada um e brincar esperando a vez.

Why: As crianças chegam com uma ideia dos números: duas mãos, três velas. Damos muitas ocasiões todos os dias, sem corrigir e sem examinar.

| Strand | Activity | Point · sheet | Kind | What the adult does | Lines |
|---|---|---|---|---|---|
| literacy | Como termina a rima? | K:finish-the-rhyme · K-187 | sibling, built in the language year | Dizemos a rima devagar e paramos antes da última palavra para que as crianças a digam. | EI02EF02 EI03EF02 |
| math | Quantos vieram hoje? | P:how-many-are-we · K-157 | sibling | Contamos em voz alta com as crianças na roda e deixamos que apontem os amigos. | EI02ET08 EI02ET07 EI03ET07 |
| math | Números que a gente canta | K:move-and-count · K-088 | sibling | Cantamos com as crianças e mostramos o número com o corpo: um dedo, um passo, uma palma. | EI02ET07 EI02CG03 |
| math | Um para cada um | K:one-to-one · K-012 | existing | Deixamos que as crianças ponham a mesa e descubram sozinhas se dá, sem contar por elas. | EI02ET07 EI03ET07 |
| math | A festa dos ursos: vai dar? | K:plan-count-measure · K-781 | sibling | Preparamos a festa em voz alta e deixamos que as crianças tragam o que falta. | EI03ET07 EI02ET07 |
| science | Agora é a sua vez, agora é a minha | K:take-turns-share · K-713 | sibling | Brincamos de jogos em que se espera e dizemos em voz alta de quem é a vez. | EI02EO03 EI03EO03 |
| motor | Corre cutia | K:teach-a-game · K-086 | sibling, built in the language year | Sentamos na roda, cantamos e ajudamos quem quiser ensinar outra brincadeira. | EI02CG01 EI03EO03 |

#### Formas e construções — `ptp-mat-formas` (7 atividades, 1 semana, May)

metaTitle: Formas e construções para crianças de 3 e 4 anos · metaDescription: Formas e construções para 3 e 4 anos: 7 atividades para procurar coisas redondas e quadradas, montar torres e pontes, carimbar com caixas e fazer um circuito.

Why: O espaço se aprende com as mãos e com o corpo todo. Oferecemos blocos, caixas e tubos e construímos juntos, sem dizer como deve ficar.

| Strand | Activity | Point · sheet | Kind | What the adult does | Lines |
|---|---|---|---|---|---|
| literacy | O que é, o que é? | K:describe-and-say-more · K-928 | sibling, built in the language year | Damos uma pista de cada vez e deixamos tempo para pensar e para inventar outras. | EI02EF01 EI03EF01 |
| math | Redondo ou quadrado? | K:scene-search · K-371 | existing | Andamos pela sala com as crianças e nos encantamos com as formas que elas acham. | EI02ET05 EI03ET01 |
| math | Monto igual ao desenho | P:build-like-the-picture · K-153 | sibling | Construímos ao lado da criança e contamos em voz alta onde pomos cada bloco. | EI02ET04 EI03CO03 |
| math | Carimbos com caixas: que forma sai? | K:faces-of-solids · K-822 | sibling | Preparamos tinta e caixas e deixamos adivinhar antes de carimbar. | EI02ET01 EI03ET05 |
| math | Brincamos com o tangram | K:compose-shapes · K-353 | existing | Deixamos as peças na mesa e admiramos o que as crianças inventam antes de mostrar um modelo. | EI02ET05 EI03ET05 |
| science | Uma torre e uma ponte | K:build-towers-bridges · K-749 | sibling | Festejamos quando elas tentam e, se a torre cai, perguntamos: o que vamos tentar agora? | EI03ET02 EI02TS02 |
| motor | O circuito: por cima, por baixo, por dentro | P:movement-course · K-152 | sibling | Montamos o circuito com as crianças para que cada uma ache o seu jeito de passar. | EI02CG02 EI02CG03 EI03CG02 |

#### Outra vez e outra vez: padrões — `ptp-mat-padroes` (6 atividades, 1 semana, June)

metaTitle: Padrões na educação infantil: atividades 3 e 4 anos · metaDescription: Padrões para crianças de 3 e 4 anos: 6 atividades com folhas e pedrinhas, bandeirinhas coloridas, listras na roupa, palmas e linhas, para tocar e dançar.

Why: Um padrão é uma coisa que volta. As crianças o encontram na música, na roupa e na natureza muito antes de ter palavras para ele.

| Strand | Activity | Point · sheet | Kind | What the adult does | Lines |
|---|---|---|---|---|---|
| literacy | Palmas e rimas: Rei, capitão | K:rhyme-and-beat-in-poems · K-910 | sibling, built in the language year | Batemos palmas, andamos no ritmo e deixamos que as crianças inventem os gestos. | EI02EF02 EI02TS03 |
| math | Folha, pedra, folha, pedra | P:nature-pattern-mat · K-154 | sibling | Começamos uma fila e esperamos as crianças porem o que vem depois. | EI03CO01 EI02ET05 |
| math | O varal de bandeirinhas e lanternas | P:lantern-patterns · K-986 | sibling | Penduramos o varal com as crianças e perguntamos: que cor vem agora? | EI03CO01 EI03TS02 |
| math | Listras e bolinhas em volta de mim | K:patterns-around-us · K-182 | sibling | Procuramos padrões junto com as crianças e desenhamos os que elas nos mostram. | EI03CO01 EI02ET01 |
| science | Da natureza ou feito por pessoas? | K:natural-made · K-214 | existing | Juntamos tesouros no pátio e deixamos que as crianças escolham como arrumá-los. | EI03ET05 EI02ET05 |
| motor | Linhas no ar e no papel | K:pre-writing-strokes · K-423 | existing | Traçamos linhas grandes no ar e na areia antes de oferecer um giz de cera. | EI02CG05 EI02EF09 EI03CG05 |

#### Grande, comprido, pesado — `ptp-mat-comprido-pesado` (6 atividades, 1 semana, August)

metaTitle: Comprido e curto, pesado e leve: 3 e 4 anos · metaDescription: Medir brincando com crianças de 3 e 4 anos: 6 atividades para comparar tamanhos, carregar sacolas, encher baldes com água e testar o que boia e o que afunda.

Why: Estas palavras se aprendem com os braços e com os pés: primeiro a gente carrega, depois conversa. Damos tempo para tentar de novo.

| Strand | Activity | Point · sheet | Kind | What the adult does | Lines |
|---|---|---|---|---|---|
| literacy | Grande e pequeno, frio e quente | K:opposites · K-351 | existing | Usamos os pares de palavras em tudo o que fazemos e dizemos sempre as duas. | EI02EF01 EI02ET01 |
| math | O maior e o menor | K:compare-size-extremes · K-032 | existing | Perguntamos como a criança sabe qual é o maior e escutamos a resposta. | EI02ET01 EI03ET01 |
| math | Qual é mais pesado? Eu carrego | K:heavy-light · K-038 | existing | Deixamos sentir o peso nos braços antes de dizer qual pesa mais. | EI02ET01 EI03ET01 |
| math | Onde cabe mais água? | K:compare-capacity · K-727 | sibling | Damos jarras, copos e tempo para brincar com água e depois secamos juntos. | EI03ET01 EI02ET01 |
| science | Boia ou afunda? | K:sink-float · K-384 | existing | Perguntamos o que ela acha que vai acontecer e deixamos testar muitas vezes. | EI02ET02 EI03ET02 |
| motor | Rastejo como a cobra, ando na ponta dos pés | K:act-out-verbs · K-935 | sibling | Também nos mexemos e mostramos que o corpo pode ser pesado e leve. | EI02CG03 EI03CG03 |

#### O mercadinho e os jogos — `ptp-mat-mercadinho` (7 atividades, 1 semana, October)

metaTitle: Mercadinho na educação infantil: números no jogo · metaDescription: Os números no jogo para 3 e 4 anos: 7 atividades para abrir um mercadinho, contar de muitos jeitos, jogar o dado, seguir uma receita e inventar um jogo.

Why: No mercadinho e no tabuleiro os números servem de verdade. Brincamos com eles e deixamos que as crianças ponham os preços e as regras.

| Strand | Activity | Point · sheet | Kind | What the adult does | Lines |
|---|---|---|---|---|---|
| literacy | O que diz a placa? | K:print-around-us · K-905 | sibling, built in the language year | Fazemos as placas com as crianças e lemos em voz alta quando chega um freguês. | EI02EF07 EI03EF07 |
| math | Onde tem mais? De dois em dois | K:compare-groups · K-641 | existing | Pomos as coisas uma em frente da outra com a criança e assim a resposta aparece. | EI02ET07 EI03ET07 |
| math | Contamos de muitos jeitos | K:count-and-mark · K-772 | sibling | Contamos com dedos, com pedrinhas e com tracinhos e deixamos cada criança mostrar o seu jeito. | EI02ET07 EI02ET08 EI03ET07 |
| math | Compro e vendo no mercadinho | K:pay-with-whole-euros · K-139 | sibling | Brincamos de freguês, pagamos com tampinhas e agradecemos. | EI03ET07 EI02ET07 |
| math | Jogo o dado e ando | K:moves-on-a-track · K-160 | sibling | Também jogamos, esperamos a vez e perdemos sem fazer drama. | EI03ET07 EI02EO06 |
| science | A receita com desenhos | P:kitchen-lab · K-796 | sibling | Deixamos medir, misturar e provar e seguimos os desenhos no ritmo das crianças. | EI03ET07 EI03CO03 EI02CG05 |
| motor | Inventamos um jogo | K:invent-a-game · K-100 | sibling | Escrevemos as regras das crianças e jogamos exatamente como elas dizem. | EI02EO06 EI03CG03 EI03EO03 |

### Educação infantil, último ano

#### Onde está? De que tamanho é? — `ptk-mat-onde-tamanhos` (5 aulas, 3 semanas, fev–mar)

metaTitle: Noções espaciais e tamanhos na educação infantil · metaDescription: Noções espaciais e tamanhos na educação infantil: 5 aulas em 3 semanas para dizer em cima, embaixo, dentro e fora, comparar e ordenar do menor ao maior.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Em cima, embaixo, ao lado, no meio | K:position-words · K-064 K-066 | existing | French fr1-espace-figures-planes#1 | EI03ET04 |
| 2 | Dentro e fora, esquerda e direita | K:position-words #dentro-e-fora-esquerda-e-direita · K-067 K-065 | existing | French fr1-espace-figures-planes#1 | EI03ET04 |
| 3 | Grande e pequeno, alto e baixo | K:compare-size-extremes · K-032 K-035 | existing | French frk-longueurs-et-masses#1 | EI03ET01 |
| 4 | Comprido e curto | K:compare-size-extremes #comprido-e-curto · K-037 K-040 | existing | French frk-longueurs-et-masses#2 | EI03ET01 |
| 5 | Do menor ao maior | K:order-by-size · K-033 K-034 | existing | French frk-longueurs-et-masses#4 | EI03ET01 |

#### Conto, junto e comparo até 10 — `ptk-mat-conto-10` (8 aulas, 4 semanas, mar–abr)

metaTitle: Contar até 10 na educação infantil: atividades · metaDescription: Contar até 10 na educação infantil: 8 aulas com atividades em 4 semanas para dar um a cada um, ver de relance, separar a quantidade certa e comparar grupos.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Um para cada um: vai dar? | K:one-to-one · K-012 | existing | Finnish fik-ma-lukumaarat-0-10#2 | EI03ET07 |
| 2 | Quantos são? Conto e ligo | K:count-how-many · K-007 K-002 | existing | Finnish fik-ma-lukumaarat-0-10#3 | EI03ET07 |
| 3 | Vejo de relance, como no dado | K:subitize · K-018 K-017 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EI03ET07 |
| 4 | Separo a quantidade certa | K:count-out-n · K-005 K-011 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EI03ET07 |
| 5 | O zero: não sobrou nada | K:zero · K-129 | sibling | Finnish fik-ma-lukumaarat-0-10#5 | EI03ET07 |
| 6 | Formo pares: tem a mesma quantidade? | K:compare-groups · K-641 K-010 | existing | Finnish fik-ma-enemman-vahemman#1 | EI03ET07 |
| 7 | Onde tem mais? Onde tem menos? | K:compare-groups #onde-tem-mais-onde-tem-menos · K-008 K-009 | existing | Finnish fik-ma-enemman-vahemman#2 | EI03ET07 |
| 8 | Espalhei: ainda é a mesma quantidade? | K:conservation · K-445 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EI03ET07 |

#### Os números de 0 a 10 — `ptk-mat-numeros-10` (6 aulas, 4 semanas, abr–mai)

metaTitle: Números de 0 a 10 na educação infantil: atividades · metaDescription: Números de 0 a 10 na educação infantil: 6 aulas com atividades em 4 semanas para traçar, contar para a frente e para trás e dizer antes, depois e entre.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Traço os números de 0 a 4 | K:numeral-formation · K-249 K-467 | existing | Finnish fik-ma-numerot-ja-lukujono#2 | EI03ET07 |
| 2 | Traço os números de 5 a 9 | K:numeral-formation #tra-o-os-n-meros-de · K-250 K-237 | existing | Finnish fik-ma-numerot-ja-lukujono#3 | EI03ET07 |
| 3 | Que número falta? | K:count-forward-missing #que-n-mero-falta · K-019 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EI03ET07 |
| 4 | Antes, depois e entre | K:before-after-back · K-021 K-022 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EI03ET07 |
| 5 | Conto para trás: dez, nove, oito | K:before-after-back #conto-para-tras-dez-nove-oito · K-023 K-308 | existing | Finnish fik-ma-numerot-ja-lukujono#5 | EI03ET07 |
| 6 | Primeiro, segundo, terceiro da fila | K:ordinal-position · K-030 K-320 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EI03ET07 |

#### Figuras, lados e tangram — `ptk-mat-figuras` (5 aulas, 3 semanas, mai–jun)

metaTitle: Figuras geométricas na educação infantil: tangram · metaDescription: Figuras geométricas na educação infantil: 5 aulas com atividades em 3 semanas para achar figuras nos objetos, contar lados, classificar e montar o tangram.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Círculo, quadrado, triângulo, retângulo | K:shape-naming · K-368 K-265 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EI03ET05 |
| 2 | Procuro figuras nos objetos | K:scene-search · K-371 K-070 | existing | French frk-formes-planes#2 | EI03ET01 |
| 3 | Quantos lados tem? Separo pelos lados | K:count-sides · K-075 K-076 | existing | French frk-formes-planes#3 | EI03ET05 |
| 4 | Desenho figuras nos pontinhos | K:draw-shapes · K-372 | existing, one sheet | French fr1-espace-figures-planes#4 | EI03ET04 |
| 5 | Monto com o tangram | K:compose-shapes · K-358 K-353 | existing | French frk-solides-assemblages#4 | EI03ET05 |

#### Separo, conto e registro — `ptk-mat-classifico` (4 aulas, 3 semanas, jun–ago)

metaTitle: Classificar e registrar na educação infantil · metaDescription: Classificar e registrar na educação infantil: 4 aulas com atividades em 3 semanas para separar por semelhança, contar com tracinhos e montar um gráfico.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Conto cada tipo | K:classify-count-kinds · K-013 K-060 | existing | French frk-trier-representer#1 | EI03ET05 EI03ET07 |
| 2 | Conto com tracinhos | K:tally-marks · K-014 K-015 | existing | French frk-trier-representer#3 | EI03ET04 EI03ET07 |
| 3 | Jogo o dado e marco | K:dice-tally-which-more-often · K-181 | sibling | Finnish fik-ma-pelit-ja-kauppa#2 | EI03ET04 EI03ET07 |
| 4 | O gráfico do nosso tamanho | K:measure-and-graph · pt-math-13 | NEEDS | own Brazilian page | EI03ET08 EI03ET04 |

#### Padrões que se repetem — `ptk-mat-padroes` (4 aulas, 2 semanas, ago)

metaTitle: Sequências e padrões na educação infantil · metaDescription: Sequências e padrões na educação infantil: 4 aulas com atividades em 2 semanas para continuar, completar e inventar padrões de cores, formas e sons.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | O que vem depois? | K:patterns · K-046 K-047 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EI03CO01 |
| 2 | Completo o padrão | K:patterns #completo-o-padr-o · K-048 K-049 | existing | Finnish fik-ma-saannot-ja-reitit#1 | EI03CO01 |
| 3 | Padrões nas bandeirinhas e na calçada | K:patterns-around-us · K-182 | sibling | added (page in de) | EI03CO01 EI03ET04 |
| 4 | Padrões que crescem | K:patterns #padr-es-que-crescem · K-053 K-050 | existing | Finnish fik-ma-saannot-ja-reitit#2 | EI03CO01 |

#### Junto, acrescento e tiro — `ptk-mat-junto-tiro` (7 aulas, 4 semanas, ago–set)

metaTitle: Juntar e tirar na educação infantil: probleminhas · metaDescription: Juntar e tirar na educação infantil: 7 aulas com atividades em 4 semanas com histórias brincadas, objetos escondidos na mão e o jeito de cada criança.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Junto dois grupos | K:combine-groups · K-028 | existing | French frk-problemes#1 | EI03ET07 |
| 2 | Um a mais, um a menos | K:one-more-one-less · K-443 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EI03ET07 |
| 3 | O que mudou? Chegaram ou foram embora? | K:find-the-change · K-161 | sibling | French frk-problemes#2 | EI03ET07 |
| 4 | Tiro: quantos sobram? | K:take-away · K-451 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EI03ET07 |
| 5 | Separo um número de muitos jeitos | K:number-bonds-k #separo-um-n-mero-de-muitos · K-454 K-636 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EI03ET07 |
| 6 | Quantos escondi na mão? | K:number-bonds-k #quantos-escondi-na-m-o · K-635 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EI03ET07 |
| 7 | Conto como eu fiz | K:explain-how-i-solved · K-821 | sibling | Finnish fik-ma-lisaa-ota-pois-jaa#5 | EI03ET04 EI03ET07 |

#### Meço, peso e encho — `ptk-mat-meco` (5 aulas, 4 semanas, set–out)

metaTitle: Medir na educação infantil: mãos, balança e água · metaDescription: Medir e comparar na educação infantil: 5 aulas com atividades em 4 semanas com mãos, passos, tiras, balança, areia e água, sempre com palpite primeiro.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Quantas mãos mede? Quantos passos? | K:estimate-with-hands-and-feet · K-180 | sibling | Finnish fik-ma-mittaaminen#1 | EI03ET04 EI03ET01 |
| 2 | Quantas tiras de papel para o varal? | K:measure-material-for-crafts · K-792 | sibling | added (page in de) | EI03ET04 EI03ET01 |
| 3 | Qual tapete cobre mais? | K:compare-area · K-133 | sibling | added (page in nl) | EI03ET01 |
| 4 | A balança: pesado ou leve? | K:weigh-with-a-balance · K-135 | sibling | Finnish fik-ma-mittaaminen#4 | EI03ET01 EI03ET04 |
| 5 | Copo alto, copo largo: é a mesma água? | K:pour-and-compare · K-134 | sibling | added (page in nl) | EI03ET01 |

#### O dia, a semana, o calendário — `ptk-mat-tempo` (4 aulas, 2 semanas, out)

metaTitle: Dias da semana e calendário na educação infantil · metaDescription: Dias da semana e calendário na educação infantil: 4 aulas com atividades em 2 semanas para falar de manhã, tarde e noite, usar o calendário e contar os dias.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Manhã, tarde e noite | K:my-day · K-886 | sibling | Finnish fik-ma-paiva-viikko-tieto#1 | EI03ET01 |
| 2 | Os sete dias da semana | K:days-of-week · K-321 K-337 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EI03ET07 |
| 3 | Quantas noites faltam para a festa? | K:simple-calendar · K-137 | sibling | Finnish fik-ma-paiva-viikko-tieto#2 | EI03ET07 EI03ET04 |
| 4 | A rotina do nosso dia | K:read-a-day-plan · K-110 | sibling | added (page in nl) | EI03ET04 |

#### O mercadinho e os números até 20 — `ptk-mat-mercadinho-20` (4 aulas, 3 semanas, nov)

metaTitle: Números até 20 na educação infantil: atividades · metaDescription: Números até 20 na educação infantil: 4 aulas com atividades em 3 semanas para brincar de mercadinho, contar coleções grandes e ver dez e mais alguns.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Digo os números até 30 | K:count-to-30 · K-884 | sibling | added (page in en) | EI03ET07 |
| 2 | Conto coleções grandes | K:count-how-many #conto-cole-es-grandes · K-640 K-027 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EI03ET07 |
| 3 | Dez e mais alguns | K:teen-numbers #dez-e-mais-alguns · K-634 K-627 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EI03ET07 |
| 4 | O mercadinho: que moedas pagam? | K:pay-with-whole-euros · K-139 | sibling | Finnish fik-ma-pelit-ja-kauppa#3 | EI03ET07 EI03ET04 |

#### Observo, comparo e penso — `ptk-rac-observo` (4 aulas, 2 semanas, jul)

metaTitle: Jogos de lógica e atenção na educação infantil · metaDescription: Lógica na educação infantil: 4 aulas com atividades em 2 semanas com iguais e diferentes, jogo dos erros, sombras e labirintos para observar e pensar.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Igual ou diferente? | K:same-different-visual · K-039 K-058 | existing | French frk-observer-et-reflechir#1 | EI03ET01 |
| 2 | Acho as diferenças | K:spot-the-difference · K-397 K-399 | existing | French frk-observer-et-reflechir#2 | EI03ET01 |
| 3 | De quem é a sombra? | K:shadow-closure · K-057 K-069 | existing | French frk-observer-et-reflechir#3 | EI03ET01 |
| 4 | Labirintos: acho o caminho | K:mazes · K-405 K-406 | existing | French frk-observer-et-reflechir#4 | EI03CO03 |

#### Passo a passo: brinco de robô — `ptk-com-passos` (4 aulas, 2 semanas, ago)

metaTitle: Computação desplugada na educação infantil · metaDescription: Computação desplugada na educação infantil: 4 aulas com atividades em 2 semanas para seguir passos, guiar a joaninha com setas e comparar soluções.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Escuto e faço: um passo depois do outro | K:follow-steps-in-order · K-934 | sibling | added (page in fi, de, da, no, sv) | EI03CO02 |
| 2 | A joaninha anda com setas | K:arrow-code-paths · K-958 | sibling | Finnish fik-ma-saannot-ja-reitit#4 | EI03CO03 |
| 3 | O mapa do tesouro para um amigo | K:treasure-map-for-a-friend · K-183 | sibling | added (page in fr, de) | EI03CO04 |
| 4 | Dois barcos: qual leva mais? | K:boat-compare · K-974 | sibling | added (page in fr, fi, de, nl, no, sv) | EI03CO05 |

#### Máquinas, botões e telas — `ptk-com-maquinas` (6 aulas, 3 semanas, set)

metaTitle: Máquinas e telas na educação infantil: atividades · metaDescription: Máquinas e telas na educação infantil: 6 aulas com atividades em 3 semanas sobre ligado e desligado, botões e voz, verdade ou mentira e cuidado com telas.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Ligado ou desligado? Precisa de energia? | K:electricity-detectives · K-975 | sibling | added (page in fr, fi, de, nl, no, sv) | EI03CO07 |
| 2 | Como eu falo com a máquina? | K:how-i-talk-to-a-machine · pt-math-14 | NEEDS | own Brazilian page | EI03CO08 |
| 3 | Para que serve? Uso com um adulto | K:digital-tools-safely · K-889 | sibling | added (page in fi, de, en) | EI03CO09 EI03CO10 |
| 4 | Verdade ou mentira? O gato está na caixa | K:real-or-made-up · K-192 | sibling | added (page in nl) | EI03CO06 |
| 5 | O que eu posso mostrar? Peço antes | K:what-to-share-online · K-740 | sibling | added (page in fi, da, no, sv) | EI03CO10 |
| 6 | Livro, música, tela, brincadeira | K:my-favourite-media · K-789 | sibling | added (page in de) | EI03CO11 |

### 1º ano

#### Números de 0 a 10: conto, escrevo, comparo — `pt1-mat-numeros-10` (8 aulas, 3 semanas, fev–mar)

metaTitle: Números de 0 a 10 no 1º ano: plano de aula e atividades · metaDescription: Números de 0 a 10 no 1º ano: 8 aulas com atividades em 3 semanas para contar, escrever os algarismos, comparar quantidades e usar a reta numérica.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Para que serve este número? | K:numbers-around-us · K-955 | sibling | Finnish fik-ma-numerot-ja-lukujono#1 | EF01MA01 |
| 2 | Escrevo os algarismos no quadradinho | 1:write-digits-clearly · G1-988 | sibling | Finnish fi1-ma-luvut-0-10-hajotelmat#1 | EF01MA04 EF01MA02 |
| 3 | Números na brincadeira e na natureza | 1:numbers-in-play-nature-music · K-168 | sibling | Finnish fi1-ma-luvut-0-10-hajotelmat#2 | EF01MA02 |
| 4 | Num piscar de olhos: como você viu o 8? | 1:quick-look-say-how · G1-987 | sibling | added (page in de) | EF01MA07 |
| 5 | A reta numérica de 0 a 10 | 1:number-line-placement · G1-274 G1-138 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA05 |
| 6 | É maior, é menor ou é igual? | K:compare-numbers-to-20 · K-820 | sibling | English k-teen-numbers-and-counting-to-100#1 | EF01MA05 EF01MA03 |
| 7 | Conto para a frente e para trás | 1:count-on-back-hops · G1-116 G1-117 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA06 EF01MA10 |
| 8 | Primeiro, segundo, terceiro: quem chegou antes? | 1:ordinal-numbers · G1-315 G1-318 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA01 |

#### Direita, esquerda, em frente, atrás — `pt1-mat-onde-esta` (4 aulas, 1 semana, mar)

metaTitle: Localização no espaço 1º ano: direita e esquerda, atividades · metaDescription: Localização no 1º ano: 4 aulas em uma semana para dizer onde está uma pessoa ou um objeto, usar direita e esquerda e ler a planta da sala de aula.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | A minha direita e a minha esquerda | K:my-left-my-right · K-089 | sibling | added (page in fr) | EF01MA11 |
| 2 | Onde está? À direita de quem? | 1:position-words-in-pictures · G1-989 | sibling | Finnish fi1-ma-kuviot-ja-kappaleet#1 | EF01MA11 EF01MA12 |
| 3 | A planta da sala: quem senta onde? | 1:plan-of-the-classroom · G1-919 | sibling | French fr1-espace-figures-planes#6 | EF01MA12 EF01MA11 |
| 4 | Caça ao tesouro: siga os passos | 1:map-key · G1-528 G1-529 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA11 EF01MA12 |

#### Junto e separo: os amigos do 10 — `pt1-mat-amigos-do-10` (6 aulas, 2 semanas, mar–abr)

metaTitle: Amigos do 10 no 1º ano: atividades para imprimir · metaDescription: Amigos do 10 no 1º ano: 6 aulas com atividades em 2 semanas para separar os números de 5 a 9, descobrir o que falta para 10 e montar pirâmides.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Separo o 5 e o 6 | K:number-bonds-k · K-273 K-414 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA06 EF01MA07 |
| 2 | Separo o 7 e o 8 | K:number-bonds-k #separo-o-7-e-o-8 · K-415 K-416 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA06 EF01MA07 |
| 3 | O 9: acho todos os jeitos | K:number-bonds-k #o-9-acho-todos-os-jeitos · K-417 K-638 | existing | Finnish fi1-ma-luvut-0-10-hajotelmat#4 | EF01MA06 EF01MA07 |
| 4 | Os amigos do 10 | 1:make-10 · G1-106 G1-427 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA06 EF01MA07 |
| 5 | Quantas estão escondidas? | 1:make-10 #quantas-est-o-escondidas · K-457 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA06 |
| 6 | Pirâmides de números até 10 | 1:number-walls · G1-266 | existing | French fr1-tables-addition#2 | EF01MA06 |

#### Adição e subtração até 10 — `pt1-mat-mais-menos-10` (8 aulas, 3 semanas, abr–mai)

metaTitle: Adição e subtração até 10 no 1º ano: atividades · metaDescription: Adição e subtração até 10 no 1º ano: 8 aulas com atividades em 3 semanas, com objetos, desenhos, dominó e reta numérica, e os sinais +, − e =.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Junto e acrescento: o sinal + | 1:add-within-10-models · G1-101 G1-105 | existing | French fr1-nombres-jusqu-a-10#1 | EF01MA06 EF01MA08 |
| 2 | Tiro e vejo quantos ficam: o sinal − | 1:subtract-cross-out · G1-103 G1-104 | existing | French fr1-nombres-jusqu-a-10#2 | EF01MA08 |
| 3 | Do desenho para a continha | 1:write-the-equation · G1-444 | existing | Finnish fi1-ma-yhteen-vahennys-0-10#3 | EF01MA08 |
| 4 | Adições com dominó e com desenhos | 1:add-within-10-models #adi-es-com-domin-e-com · G1-110 G1-102 | existing | French fr1-nombres-jusqu-a-10#1 | EF01MA06 EF01MA08 |
| 5 | Salto para a frente, salto para trás | 1:count-on-back-hops #salto-para-a-frente-salto-para · G1-118 G1-119 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA06 |
| 6 | O zero na adição e na subtração | 1:add-within-10-models #o-zero-na-adi-o-e · G1-673 | sibling | Finnish fi1-ma-yhteen-vahennys-0-10#4 | EF01MA06 EF01MA08 |
| 7 | Três números, quatro contas | 1:fact-families · G1-219 G1-113 | existing | English g1-add-subtract-within-10#4 | EF01MA06 |
| 8 | Que número está faltando? | 1:missing-number-equations · G1-218 G1-115 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA06 |

#### Meus primeiros probleminhas — `pt1-mat-problemas-10` (5 aulas, 2 semanas, mai)

metaTitle: Probleminhas de adição e subtração 1º ano: atividades · metaDescription: Primeiros probleminhas no 1º ano: 5 aulas em 2 semanas para ouvir uma história, desenhar, decidir se junta ou tira, registrar do seu jeito e responder.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Que pergunta eu respondo contando? | 1:stories-for-number-sentences · G1-960 | sibling | added (page in de) | EF01MA08 |
| 2 | Olho, conto e resolvo | 1:word-problems · G1-213 G1-240 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA08 |
| 3 | Junta ou tira? | 1:word-problems #junta-ou-tira · G1-238 G1-239 | existing | English k-adding-and-taking-away-within-10#2 | EF01MA08 |
| 4 | Desenho o problema e resolvo do meu jeito | 1:word-problems #desenho-o-problema-e-resolvo-do · K-642 K-643 | existing | Finnish fik-ma-lisaa-ota-pois-jaa#2 | EF01MA08 |
| 5 | Escolho a conta e invento um problema | 1:word-problems #escolho-a-conta-e-invento-um · G1-512 G1-513 | workshop | added | EF01MA08 |

#### O dia, a semana, o mês, a data — `pt1-mat-calendario` (6 aulas, 2 semanas, mai–jun)

metaTitle: Calendário e dias da semana 1º ano: plano de aula · metaDescription: Calendário no 1º ano: 6 aulas com atividades em 2 semanas para contar o dia em ordem, ler a semana e os meses e escrever a data de hoje com dia, mês e ano.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | O meu dia em ordem | 1:my-day · G1-755 | sibling | added (page in fr, de, nl) | EF01MA16 |
| 2 | Ontem, hoje, amanhã e os sete dias | 1:days-months-seasons · G1-319 G1-322 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA17 |
| 3 | Os doze meses do ano | 1:days-months-seasons #os-doze-meses-do-ano · G1-320 G1-321 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA17 |
| 4 | Leio o calendário do mês | 2:calendar · G2-298 G2-312 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA17 EF01MA18 |
| 5 | Escrevo a data de hoje | 2:calendar #escrevo-a-data-de-hoje · G1-526 | workshop | added | EF01MA18 |
| 6 | Folhinha, agenda, calendário: para que serve? | 1:many-kinds-of-calendars · G1-085 | sibling | added (page in fr) | EF01MA17 EF01MA18 |

#### A dezena e os números até 20 — `pt1-mat-dezena-20` (8 aulas, 3 semanas, jun)

metaTitle: Números até 20 e a dezena no 1º ano: atividades · metaDescription: A dezena no 1º ano: 8 aulas com atividades em 3 semanas para juntar de dez em dez, ler e escrever os números até 20 e formar pares.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Dez unidades formam uma dezena | 2:bundle-ten-ones · G2-206 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA02 EF01MA07 |
| 2 | De 11 a 19: uma dezena e unidades | 1:tens-and-ones · G1-564 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA07 |
| 3 | Encho dois quadros de dez | K:teen-numbers · K-448 K-637 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA07 |
| 4 | Os números por extenso até 20 | 1:number-words · G1-223 G1-227 | existing | Finnish fi1-ma-luvut-0-20#1 | EF01MA04 |
| 5 | A reta numérica de 0 a 20 | 1:number-line-placement #a-reta-numerica-de-0-a · G1-275 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA05 |
| 6 | Conto a partir de qualquer número | K:count-forward-missing · K-632 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA10 |
| 7 | De dois em dois: sobra um? | 1:odd-even-pairs · G1-370 G1-369 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA02 |
| 8 | Na fila da quadrilha: quantos vêm antes? | 1:ordinal-numbers #na-fila-da-quadrilha-quantos-v · G1-905 | sibling | added (page in fr) | EF01MA01 |

#### Figuras planas e sólidos geométricos — `pt1-mat-figuras-solidos` (7 aulas, 3 semanas, jun–ago)

metaTitle: Figuras planas e sólidos geométricos 1º ano: atividades · metaDescription: Figuras planas e sólidos no 1º ano: 7 aulas com atividades em 3 semanas para reconhecer círculo, quadrado, retângulo, triângulo, cone, cilindro e esfera.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Reconheço as figuras planas | 1:shape-attributes · G1-381 G1-383 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA14 |
| 2 | Escrevo o nome das figuras | 1:shape-attributes #escrevo-o-nome-das-figuras · G1-382 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA14 |
| 3 | Tangram: monto bichos e objetos | 1:tangram-compose · G1-354 G1-355 | existing | French fr1-solides-suites-donnees#5 | EF01MA14 |
| 4 | Separo em três grupos | 1:sort-three-groups · G1-160 | existing | French fr1-solides-suites-donnees#6 | EF01MA09 |
| 5 | Bloco retangular, esfera, cilindro, cone | 1:solids-and-their-faces · G1-914 | sibling | French fr1-solides-suites-donnees#1 | EF01MA13 |
| 6 | Que figura aparece no carimbo? | K:faces-of-solids · K-822 | sibling | French frk-solides-assemblages#3 | EF01MA14 EF01MA13 |
| 7 | Construo com blocos e copio o modelo | 1:build-from-a-model · G1-916 | sibling | French fr1-solides-suites-donnees#4 | EF01MA13 |

#### Adição até 20: penso e explico — `pt1-mat-adicao-20` (7 aulas, 2 semanas, ago)

metaTitle: Adição até 20 no 1º ano: cálculo mental e atividades · metaDescription: Adição até 20 no 1º ano: 7 aulas com atividades em 2 semanas, com dobros, quase dobros, a passagem pela dezena e três jeitos de calcular para comparar.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Os dobros: 6 + 6, 7 + 7, 8 + 8 | 1:doubles-halves · G1-287 G1-296 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA06 |
| 2 | Quase dobros: 6 + 7 vem de 6 + 6 | 1:near-doubles · G1-449 | existing | Finnish fi1-ma-kymmenylitys#1 | EF01MA06 |
| 3 | Primeiro chego ao 10, depois continuo | 1:fluency-within-20 · G1-439 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA06 |
| 4 | Como você faz 7 + 8? Comparo jeitos | 1:fluency-within-20 #como-voc-faz-7-8-comparo · G1-674 | sibling | added (page in fi, de) | EF01MA06 |
| 5 | Troco a ordem: 3 + 9 e 9 + 3 | 1:fact-families #troco-a-ordem-3-9-e · G1-562 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA06 |
| 6 | Três números: primeiro os amigos do 10 | 1:add-three-addends · G1-445 G1-112 | existing | French fr1-calculer-jusqu-a-20#2 | EF01MA06 |
| 7 | Pratico a adição até 20 | 1:fluency-within-20 #pratico-a-adi-o-ate-20 · G1-216 G1-561 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA06 |

#### Subtração até 20: penso e explico — `pt1-mat-subtracao-20` (7 aulas, 2 semanas, ago–set)

metaTitle: Subtração até 20 no 1º ano: estratégias e atividades · metaDescription: Subtração até 20 no 1º ano: 7 aulas em 2 semanas para tirar passando pelo 10, contar a diferença, achar a metade e conferir o resultado com a adição.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Tiro passando pela dezena | 1:fluency-within-20 #tiro-passando-pela-dezena · G1-556 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA06 |
| 2 | Penso na adição para subtrair | 1:fact-families #penso-na-adi-o-para-subtrair · G1-566 | existing | Finnish fi1-ma-kymmenalitus#1 | EF01MA06 |
| 3 | A diferença: conto do 8 até o 12 | 1:count-on-back-hops #a-diferen-a-conto-do-8 · G1-677 | sibling | added (page in fi, sv) | EF01MA06 EF01MA08 |
| 4 | A metade: divido 12 para dois | 1:doubles-halves #a-metade-divido-12-para-dois · G1-288 G1-297 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA06 |
| 5 | Famílias de contas até 20 | 1:fact-families #fam-lias-de-contas-ate-20 · G1-220 G1-222 | existing | Finnish fi1-ma-kymmenalitus#2 | EF01MA06 |
| 6 | Descubro o número que falta até 20 | 1:missing-number-equations #descubro-o-n-mero-que-falta · G1-215 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA06 |
| 7 | Pratico a subtração até 20 | 1:fluency-within-20 #pratico-a-subtra-o-ate-20 · G1-217 G1-428 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA06 |

#### Nossa pesquisa: tabelas e gráficos — `pt1-mat-pesquisa-graficos` (6 aulas, 2 semanas, set)

metaTitle: Tabelas e gráficos no 1º ano: atividades e pesquisa · metaDescription: Tabelas e gráficos no 1º ano: 6 aulas com atividades em 2 semanas para perguntar à turma, contar as respostas, montar e ler gráficos de colunas.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Da tabela ao gráfico de figuras | 1:picture-graphs-sort-count · G1-146 G1-141 | existing | Finnish fi1-ma-laskutarinat-ja-diagrammit#2 | EF01MA21 |
| 2 | O que tem mais? Quantos a mais? | 1:picture-graphs-sort-count #o-que-tem-mais-quantos-a · G1-142 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA21 EF01MA03 |
| 3 | Leio um gráfico de colunas | 1:bar-graphs · G1-143 G1-144 | existing | Finnish fi1-ma-laskutarinat-ja-diagrammit#3 | EF01MA21 |
| 4 | Conto e pinto as colunas | 1:bar-graphs #conto-e-pinto-as-colunas · G1-147 | existing | Finnish fi1-ma-laskutarinat-ja-diagrammit#3 | EF01MA21 EF01MA22 |
| 5 | Pergunto à turma: brincadeira preferida | K:make-a-picture-graph · K-823 | sibling | Finnish fik-ma-paiva-viikko-tieto#5 | EF01MA22 |
| 6 | O gráfico dos nossos aniversários | 2:calendar #o-grafico-dos-nossos-aniversarios · G1-525 | workshop | added | EF01MA22 EF01MA17 |

#### Probleminhas até 20: acrescentar, tirar, juntar — `pt1-mat-problemas-20` (7 aulas, 3 semanas, set–out)

metaTitle: Probleminhas de matemática 1º ano: adição e subtração · metaDescription: Probleminhas até 20 no 1º ano: 7 aulas em 3 semanas para juntar, acrescentar, separar, retirar e comparar com desenhos, barras e contas próprias.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Que parte está faltando? | 1:word-problems #que-parte-esta-faltando · G1-567 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA08 |
| 2 | O que aconteceu? Quantos havia antes? | 1:word-problems #o-que-aconteceu-quantos-havia-antes · G1-568 G1-569 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA08 |
| 3 | Quantos a mais? Probleminhas de comparar | 1:word-problems #quantos-a-mais-probleminhas-de-comparar · G1-511 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA08 EF01MA03 |
| 4 | O probleminha vira uma barra | 1:bar-model · G1-448 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA08 EF01MA07 |
| 5 | Escrevo a pergunta, desenho e respondo | 1:word-problems #escrevo-a-pergunta-desenho-e-respondo · G1-571 G1-572 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA08 |
| 6 | Probleminhas com três números | 1:add-three-addends #probleminhas-com-tr-s-n-meros · G1-570 | existing | French fr1-problemes#1 | EF01MA06 EF01MA08 |
| 7 | Primeiro isto, depois aquilo: duas contas | 1:two-step-word-problems · G1-908 | sibling | French fr1-problemes#2 | EF01MA08 |

#### Mais comprido, mais pesado, cabe mais — `pt1-mat-medidas` (6 aulas, 2 semanas, out)

metaTitle: Medidas no 1º ano: comprimento, massa e capacidade · metaDescription: Medidas no 1º ano: 6 aulas com atividades em 2 semanas para comparar comprimentos, massas e capacidades com o corpo, uma tira de papel, a balança e copos.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Do mais curto ao mais comprido | 1:measure-length-units · G1-140 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA15 |
| 2 | A tira de papel conta quem é maior | K:compare-with-a-strip · K-164 | sibling | French frk-longueurs-et-masses#6 | EF01MA15 |
| 3 | Palmos, pés e passos: primeiro estimo | 1:measure-length-units #palmos-pes-e-passos-primeiro-estimo · G1-675 | sibling | added (page in de) | EF01MA15 |
| 4 | Meço sem deixar espaço | 1:measure-length-units #me-o-sem-deixar-espa-o · G1-139 G1-574 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA15 |
| 5 | A balança mostra qual é mais pesado | 1:compare-weights · G1-911 | sibling | French fr1-longueurs-et-heures#2 | EF01MA15 |
| 6 | Onde cabe mais? | K:which-holds-more · K-885 | sibling | added (page in fr, fi, de, nl, no, sv, en) | EF01MA15 |

#### O nosso dinheiro: moedas e cédulas — `pt1-mat-dinheiro` (5 aulas, 2 semanas, out)

metaTitle: Sistema monetário 1º ano: moedas e cédulas, atividades · metaDescription: Moedas e cédulas do real no 1º ano: 5 aulas com atividades em 2 semanas para reconhecer valores, trocar moedas, formar um preço e receber o troco.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Conto as moedas de centavos | 1:coins · G1-228 G1-231 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA19 |
| 2 | Qual carteira tem mais dinheiro? | 1:coins #qual-carteira-tem-mais-dinheiro · G1-232 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA19 |
| 3 | Vale 1 real? Troco moedas e cédulas | 1:coins #vale-1-real-troco-moedas-e · G1-921 | sibling | added (page in fr) | EF01MA19 |
| 4 | Pago certo e confiro o troco | 1:change-money · G1-912 | sibling | French fr1-monnaie#1 | EF01MA19 |
| 5 | A barraca de brinquedos: compro e recebo troco | 2:shopping-money · G1-671 | sibling | added (page in fi, de) | EF01MA19 EF01MA08 |

#### Os números até 100 — `pt1-mat-numeros-100` (8 aulas, 3 semanas, out–nov)

metaTitle: Números até 100 no 1º ano: dezenas e unidades, atividades · metaDescription: Números até 100 no 1º ano: 8 aulas com atividades em 3 semanas, com dezenas e unidades, quadro numérico e contagem de 2 em 2, 5 em 5 e 10 em 10.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | O quadro numérico: descubro regularidades | 1:hundreds-chart · K-633 G1-129 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA10 |
| 2 | Conto as dezenas: 10, 20, 30 | 1:tens-and-ones #conto-as-dezenas-10-20-30 · G1-563 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA07 EF01MA04 |
| 3 | Contamos até 100: faço grupos de dez | 1:tens-and-ones #contamos-ate-100-fa-o-grupos · G1-904 | sibling | added (page in fr) | EF01MA04 EF01MA07 |
| 4 | Dezenas e unidades | 1:tens-and-ones #dezenas-e-unidades · G1-120 G1-121 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA07 |
| 5 | Trinta, quarenta, cinquenta: por extenso | 1:number-words #trinta-quarenta-cinquenta-por-extenso · G1-224 G1-226 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA04 |
| 6 | 1 a mais, 1 a menos, 10 a mais, 10 a menos | 1:one-ten-more-less · G1-131 G1-132 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA07 EF01MA10 |
| 7 | Conto de 2 em 2, de 5 em 5 e de 10 em 10 | 1:skip-counting · G1-125 G1-124 G1-123 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA02 |
| 8 | Do menor ao maior | 1:compare-order-two-digit · G1-135 G1-136 | existing | French fr1-nombres-jusqu-a-100#1 | EF01MA05 |

#### Somo e subtraio dezenas e unidades — `pt1-mat-dezenas-calculo` (5 aulas, 2 semanas, nov)

metaTitle: Adição e subtração de dezenas no 1º ano: atividades · metaDescription: Cálculo com dezenas no 1º ano: 5 aulas com atividades em 2 semanas para somar e subtrair com material dourado, quadro numérico e reta numérica vazia.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Somo e subtraio dezenas inteiras | 1:mental-math-to-100 · G1-558 G1-565 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA08 EF01MA06 |
| 2 | Somo e subtraio unidades | 1:mental-math-to-100 #somo-e-subtraio-unidades · G1-559 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA08 |
| 3 | Saltos na reta numérica vazia | 1:open-number-line · G1-438 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA08 |
| 4 | Somar 9: mais 10, menos 1 | 1:mental-math-to-100 #somar-9-mais-10-menos-1 · G1-906 | sibling | added (page in fr) | EF01MA06 EF01MA10 |
| 5 | Tiro de uma dezena inteira: 50 − 6 | 1:mental-math-to-100 #tiro-de-uma-dezena-inteira-50 · G1-907 | sibling | added (page in fr) | EF01MA08 |

#### Com certeza, talvez, impossível; e o que vem depois? — `pt1-mat-acaso-sequencias` (4 aulas, 2 semanas, nov–dez)

metaTitle: Acaso e sequências numéricas no 1º ano: atividades · metaDescription: Acaso e sequências no 1º ano: 4 aulas com atividades em 2 semanas para dizer o que acontece com certeza, talvez ou nunca e achar o que falta numa sequência.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Com certeza, talvez, impossível | 2:chance-certain-possible · G2-507 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA20 |
| 2 | Acontece com certeza? Talvez? Nunca? | 1:chance-in-my-day · pt-math-1 | NEEDS | own Brazilian page | EF01MA20 |
| 3 | O que falta na sequência? | 1:patterns-missing · G1-155 G1-483 | workshop | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF01MA10 |
| 4 | Os amigos do 20: revisão | K:number-bonds-20 · K-275 | existing | French fr1-calculer-jusqu-a-20#1 | EF01MA06 EF01MA07 |

#### Pistas, labirintos e sudoku — `pt1-rac-pistas` (4 aulas, 1 semana, jul)

metaTitle: Jogos de lógica no 1º ano: sudoku e labirintos · metaDescription: Jogos de lógica no 1º ano: 4 aulas com atividades em uma semana com jogo dos erros, labirintos, sudoku de figuras e pistas para riscar e descobrir quem é.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Quantas diferenças eu encontro? | 1:find-the-differences · G1-413 G1-415 | existing | French fr1-enquetes-logiques#1 | EF01MA02 |
| 2 | O caminho mais curto | 1:mazes · G1-422 G1-423 | existing | French fr2-indices-et-raisons#2 | EF01CO02 |
| 3 | Sudoku de figuras | 1:picture-sudoku · G1-158 G1-471 | workshop | English g1-detective-thinking#5 | EF01MA10 |
| 4 | Leio as pistas: quem é? | 1:logic-picture-clues · G1-349 | existing | French fr1-enquetes-logiques#5 | EF01MA09 |

#### Algoritmos, mensagens e códigos — `pt1-com-passos` (6 aulas, 3 semanas, out)

metaTitle: Computação desplugada no 1º ano: algoritmos e códigos · metaDescription: Computação desplugada no 1º ano: 6 aulas com atividades em 3 semanas para seguir e criar passos, organizar objetos, mandar mensagens e usar códigos.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Organizo pela forma, pela cor | 1:sort-by-property · G1-898 | sibling | added (page in fi, de, nl, no, sv, en) | EF01CO01 EF01MA09 |
| 2 | O robô: avance, vire, avance | 1:code-a-path · G1-920 | sibling | French fr1-espace-figures-planes#7 | EF01CO02 EF01CO03 EF15CO02 |
| 3 | Como a mensagem chega? | K:ways-to-send-a-message · K-739 | sibling | added (page in fr, fi, da, no, sv) | EF01CO04 |
| 4 | Mensagens com luz: o nosso código | 1:light-messages · G1-633 | sibling | added (page in de, nl, en) | EF01CO05 EF15CO05 |
| 5 | Tecnologias que ajudam pessoas | 1:media-in-my-day · G1-958 | sibling | added (page in fr, fi, de, nl, no, sv) | EF01CO06 |
| 6 | Algo estranho na tela: peço ajuda | 1:online-feels-wrong-get-help · G1-896 | sibling | added (page in fi, de, nl, no, sv, en) | EF01CO07 |

### 2º ano

#### Os números até 100: revisão — `pt2-mat-numeros-100` (7 aulas, 2 semanas, fev)

metaTitle: Números até 100 no 2º ano: revisão e atividades · metaDescription: Revisão dos números até 100 no 2º ano: 7 aulas com atividades em 2 semanas, com dezenas e unidades, quadro numérico, par e ímpar, reta e sinais < e >.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Agrupo de dez em dez | 2:bundle-ten-ones #agrupo-de-dez-em-dez · G1-560 G2-404 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA04 |
| 2 | Saltos no quadro numérico | 2:hundreds-chart-moves · G2-321 G2-322 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA09 EF02MA10 |
| 3 | Quantos saltos há de 34 a 57? | 2:hundreds-chart-moves #quantos-saltos-ha-de-34-a · G2-323 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA09 |
| 4 | Os sinais < e >: qual é maior? | 1:compare-order-two-digit #os-sinais-e-qual-e-maior · G1-137 G1-114 | existing | French fr1-nombres-jusqu-a-100#1 | EF02MA01 |
| 5 | O sinal =: os dois lados valem o mesmo | 1:true-false-equations · G1-453 | workshop | added | EF02MA05 |
| 6 | Par ou ímpar? Olho as unidades | 2:odd-even · G2-351 G2-352 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA10 |
| 7 | Uma reta que não começa no 0 | 2:number-line-not-from-zero · G2-305 G2-310 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA01 |

#### Calendário: quantos dias faltam? — `pt2-mat-calendario` (4 aulas, 1 semana, fev)

metaTitle: Calendário no 2º ano: atividades com datas e duração · metaDescription: Calendário no 2º ano: 4 aulas com atividades em uma semana para ler o mês, contar os dias entre duas datas e planejar a agenda da turma durante o ano.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Leio o calendário do mês | 2:calendar #leio-o-calendario-do-m-s · G2-277 G2-296 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA18 |
| 2 | A agenda da nossa turma | 2:calendar #a-agenda-da-nossa-turma · G1-086 | sibling | added (page in fr) | EF02MA18 |
| 3 | Um mês cheio de compromissos | 2:calendar #um-m-s-cheio-de-compromissos · G2-297 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA18 |
| 4 | De uma data até a outra | 2:from-this-date-to-that · pt-math-2 | NEEDS | own Brazilian page | EF02MA18 |

#### Cálculo mental até 100 — `pt2-mat-calculo-mental` (7 aulas, 3 semanas, mar)

metaTitle: Cálculo mental no 2º ano: estratégias e atividades · metaDescription: Cálculo mental no 2º ano: 7 aulas com atividades em 3 semanas para somar e subtrair de cabeça até 100, explicar o seu jeito e conferir o resultado.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | A tábua de adição, de ida e de volta | 2:addition-tables-both-ways · G2-168 | sibling | French fr2-tables-addition#1 | EF02MA05 |
| 2 | Somo passando pela dezena: 28 + 5 | 1:mental-math-to-100 #somo-passando-pela-dezena-28-5 · G1-557 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA05 |
| 3 | Somo dezenas e unidades: 34 + 25 | 1:mental-math-to-100 #somo-dezenas-e-unidades-34-25 · G2-504 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA05 |
| 4 | Somo e subtraio na reta vazia | 1:open-number-line #somo-e-subtraio-na-reta-vazia · G2-500 G2-501 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA05 EF02MA06 |
| 5 | Somo 9, 19 e 29; subtraio 9 | 2:add-9-19-29 · G2-157 | sibling | French fr2-additionner-soustraire-100#1 | EF02MA05 |
| 6 | O seu jeito e o meu jeito: 47 + 28 | 2:explain-strategies · G2-635 | sibling | added (page in de) | EF02MA05 EF02MA06 |
| 7 | Os amigos do 100 | 1:bonds-to-100 · G1-440 | workshop | Finnish fi2-ma-paassalasku-0-100#1 | EF02MA04 EF02MA05 |

#### Problemas até 100: pergunta, conta, resposta — `pt2-mat-problemas-100` (7 aulas, 2 semanas, abr)

metaTitle: Problemas de adição e subtração no 2º ano: atividades · metaDescription: Problemas até 100 no 2º ano: 7 aulas em 2 semanas para juntar, acrescentar, separar e retirar, achar o dado que falta, fazer duas etapas e inventar perguntas.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Pergunta, conta e resposta | 2:two-step-word-problems · G2-506 | existing | Finnish fi2-ma-sanalliset-tehtavat#2 | EF02MA06 |
| 2 | Quantos havia no começo? | 2:two-step-word-problems #quantos-havia-no-come-o · G2-510 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA06 |
| 3 | O que falta: o começo, a mudança ou o fim? | 2:missing-number-anywhere · G2-843 | sibling | English g2-story-problems-within-100#1 | EF02MA06 |
| 4 | Quem tem mais? Quantos a mais? | 2:two-step-word-problems #quem-tem-mais-quantos-a-mais · G2-512 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA03 EF02MA06 |
| 5 | Desenho uma barra para entender | 2:two-step-word-problems #desenho-uma-barra-para-entender · G2-509 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA06 |
| 6 | O que dá para calcular? Invento a pergunta | 2:ask-and-write-story-problems · G2-961 | sibling | added (page in fi, de, sv) | EF02MA06 |
| 7 | Problemas de duas etapas | 2:two-step-word-problems #problemas-de-duas-etapas · G2-489 G2-511 | existing | Finnish fi2-ma-sanalliset-tehtavat#1 | EF02MA06 |

#### Caminhos e plantas: por onde eu vou? — `pt2-mat-caminhos-plantas` (4 aulas, 2 semanas, abr–mai)

metaTitle: Localização e deslocamento no 2º ano: atividades · metaDescription: Localização no 2º ano: 4 aulas com atividades em 2 semanas para descrever caminhos, virar à direita e à esquerda, ler uma planta e esboçar o próprio roteiro.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Sigo o caminho e digo onde cheguei | 2:routes-on-a-plan · G2-962 | sibling | French fr2-donnees-quadrillages#3 | EF02MA12 EF02MA13 |
| 2 | O robô no quadriculado: siga, escolha, escreva | 2:program-a-path · G2-167 | sibling | French fr2-donnees-quadrillages#4 | EF02MA12 |
| 3 | A planta de um cômodo e o meu roteiro | 3:plans-and-perspectives · G3-998 | sibling | added (page in de) | EF02MA13 EF02MA12 |
| 4 | Visto de cima, de frente, do lado | 2:views-of-objects · G2-965 | sibling | added (page in de) | EF02MA12 |

#### Centenas, dezenas e unidades — `pt2-mat-centenas` (7 aulas, 3 semanas, mai–jun)

metaTitle: Centena, dezena e unidade no 2º ano: atividades · metaDescription: Centenas, dezenas e unidades no 2º ano: 7 aulas com atividades em 3 semanas para formar, ler, escrever e decompor números de três algarismos.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | As centenas: de 100 a 900 | 2:read-build-3-digit · G2-756 | sibling | added (page in en) | EF02MA04 EF02MA01 |
| 2 | Leio os blocos e escrevo o número | 2:read-build-3-digit #leio-os-blocos-e-escrevo-o · G2-222 G2-227 G2-224 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA04 |
| 3 | Quantas centenas, dezenas e unidades? | 2:expanded-form-digit-value · G2-223 | existing | Finnish fi2-ma-luvut-0-1000#1 | EF02MA04 EF02MA01 |
| 4 | Quanto vale o 4 neste número? | 2:expanded-form-digit-value #quanto-vale-o-4-neste-n · G2-225 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA01 |
| 5 | Componho e decomponho: 134 = 100 + 30 + 4 | 2:expanded-form-digit-value #componho-e-decomponho-134-100-30 · G2-401 | existing | Finnish fi2-ma-luvut-0-1000#1 | EF02MA04 |
| 6 | De 101 a 999 por extenso | 2:expanded-form-digit-value #de-101-a-999-por-extenso · G2-491 | workshop | added | EF02MA04 |
| 7 | Quantos você acha que tem? | 2:guess-then-count-to-1000 · pt-math-3 | NEEDS | own Brazilian page | EF02MA02 EF02MA03 |

#### Comparo, ordeno e sigo a regra até 1.000 — `pt2-mat-ate-1000` (8 aulas, 3 semanas, jun)

metaTitle: Números até 1000 no 2º ano: comparar, ordenar, sequências · metaDescription: Números até 1.000 no 2º ano: 8 aulas com atividades em 3 semanas para comparar pela ordem que decide, ordenar e completar sequências numéricas.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Digo a sequência de 1 em 1 até 1.000 | 2:chart-within-1000 · G2-394 | workshop | added | EF02MA09 |
| 2 | 100 a mais, 100 a menos | 2:hundred-more-less · G2-226 | existing | French fr2-calcul-pose-1000#1 | EF02MA09 EF02MA01 |
| 3 | Conto de 5 em 5 e de 10 em 10 | 2:skip-count-5-10-100 · G2-304 G2-314 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA09 |
| 4 | Duelo de números de três algarismos | 2:compare-order-3-digit · G2-219 | existing | French fr2-nombres-jusqu-a-1000#1 | EF02MA01 |
| 5 | Qual ordem decide? | 2:compare-order-3-digit #qual-ordem-decide · G2-399 | workshop | added | EF02MA01 |
| 6 | Ordeno números e formo o maior | 2:compare-order-3-digit #ordeno-n-meros-e-formo-o · G2-220 G2-398 | workshop | French fr2-nombres-jusqu-a-1000#1 | EF02MA01 |
| 7 | Quem sou eu? Charadas com números | 2:expanded-form-digit-value #quem-sou-eu-charadas-com-n · G2-405 | workshop | added | EF02MA01 EF02MA04 |
| 8 | Contas que se parecem: o que você descobre? | 2:operative-packets · G2-960 | sibling | added (page in de) | EF02MA10 EF02MA11 |

#### Figuras planas e sólidos: comparo e classifico — `pt2-mat-figuras-solidos` (7 aulas, 3 semanas, jul–ago)

metaTitle: Figuras planas e sólidos no 2º ano: atividades · metaDescription: Figuras planas e sólidos no 2º ano: 7 aulas com atividades em 3 semanas para reconhecer, comparar e nomear cubo, pirâmide, cone, cilindro, esfera e figuras.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Sólidos geométricos ao meu redor | 2:solids-in-real-life · G2-243 K-644 | existing | French fr2-figures-solides#4 | EF02MA14 |
| 2 | É figura plana ou sólido? | 2:flat-or-solid · G2-244 | existing | French frk-solides-assemblages#1 | EF02MA14 EF02MA15 |
| 3 | Cubo, bloco retangular e pirâmide: conto as faces | 2:3d-faces-edges-vertices · G2-164 | sibling | French fr2-figures-solides#6 | EF02MA14 |
| 4 | Separo as figuras pelos lados | 2:2d-attributes · G2-241 | existing | French fr2-figures-solides#1 | EF02MA15 |
| 5 | Desenho figuras no papel quadriculado | 2:draw-shapes-on-grid · G2-964 | sibling | Finnish fi2-ma-kappaleet-ja-kuviot#4 | EF02MA15 |
| 6 | Que figura dá para montar com estas peças? | 1:tangram-compose #que-figura-da-para-montar-com · G1-489 | workshop | added | EF02MA15 |
| 7 | Quem sou eu? Pistas de lados e vértices | 2:shapes-from-clues · G2-844 | sibling | English g2-shapes-solids-symmetry#2 | EF02MA15 |

#### A conta armada: vai um — `pt2-mat-adicao-armada` (6 aulas, 3 semanas, ago–set)

metaTitle: Adição com reagrupamento 2º ano: vai um, atividades · metaDescription: Adição com reagrupamento no 2º ano: 6 aulas em 3 semanas para trocar dez unidades por uma dezena, armar a conta, escrever o vai um e resolver problemas.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Dez unidades viram uma dezena | 2:add-with-blocks · G1-573 | existing | Finnish fi2-ma-paassalasku-0-100#2 | EF02MA06 |
| 2 | Armo a conta: unidade embaixo de unidade | 2:column-method · G2-255 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA05 |
| 3 | Onde escrevo o «vai um»? | 1:column-addition-with-a-carry · G1-923 | sibling | French fr1-calculer-jusqu-a-100#1 | EF02MA05 EF02MA06 |
| 4 | Pratico a adição com vai um | 3:column-regrouping · G3-359 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA05 |
| 5 | Três números numa conta armada | 2:column-method #tr-s-n-meros-numa-conta · G2-514 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA05 |
| 6 | Problemas de juntar e acrescentar | 2:story-problems-within-1000 · G2-842 | sibling | English g2-add-subtract-within-1000#2 | EF02MA06 |

#### A subtração: troco uma dezena por dez — `pt2-mat-subtracao-armada` (4 aulas, 2 semanas, set)

metaTitle: Subtração com reagrupamento 2º ano: atividades · metaDescription: Subtração com reagrupamento no 2º ano: 4 aulas com atividades em 2 semanas para trocar uma barra por dez cubinhos, armar a conta e conferir com a adição.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Tiro os blocos | 2:subtract-with-blocks · G2-205 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA06 |
| 2 | Armo a subtração | 2:column-method #armo-a-subtra-o · G2-256 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA05 |
| 3 | Dá para tirar? Troco uma dezena por 10 unidades | 2:subtract-with-blocks #da-para-tirar-troco-uma-dezena · G2-513 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA06 |
| 4 | Subtração com troca | 3:column-regrouping #subtra-o-com-troca · G3-360 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA05 |

#### Multiplicação: a mesma quantidade muitas vezes — `pt2-mat-multiplicacao` (8 aulas, 3 semanas, set–out)

metaTitle: Multiplicação no 2º ano: grupos iguais e tabuada, atividades · metaDescription: Multiplicação no 2º ano: 8 aulas com atividades em 3 semanas, com parcelas iguais, linhas e colunas, o sinal × e as tabuadas do 2, do 3, do 4 e do 5.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Conto de 3 em 3 e de 4 em 4 | 2:skip-count-3-4 · G2-207 G2-208 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA09 EF02MA11 EF02MA07 |
| 2 | Somo parcelas iguais | 2:equal-groups-times · G2-209 | existing | French fr2-multiplication#1 | EF02MA07 |
| 3 | Da adição de parcelas iguais ao sinal × | 2:equal-groups-times #da-adi-o-de-parcelas-iguais · G2-210 G2-213 | existing | French fr2-multiplication#1 | EF02MA07 |
| 4 | Linhas e colunas | 2:arrays · G2-211 G2-212 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA07 |
| 5 | Problemas de grupos iguais | 1:equal-group-stories · G1-922 | sibling | French fr1-problemes#3 | EF02MA07 |
| 6 | A tabuada do 2 e a tabuada do 5 | 3:times-tables · G3-364 G3-365 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA07 |
| 7 | A tabuada do 3 e a tabuada do 4 | 3:times-tables #a-tabuada-do-3-e-a · G3-367 G3-368 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA07 |
| 8 | Somo, subtraio, multiplico ou reparto? | 2:choose-the-operation · G2-146 | sibling | Finnish fi2-ma-jakolasku#4 | EF02MA06 EF02MA07 |

#### Dobro, metade, triplo e terça parte — `pt2-mat-dobro-metade` (6 aulas, 2 semanas, out)

metaTitle: Dobro, metade, triplo e terça parte 2º ano: atividades · metaDescription: Dobro, metade, triplo e terça parte no 2º ano: 6 aulas com atividades em 2 semanas para desenhar, repartir em partes iguais e resolver problemas.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | O dobro e a metade | 1:doubles-halves #o-dobro-e-a-metade · G1-270 G1-247 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA08 |
| 2 | Dobro e metade só com números | 1:doubles-halves #dobro-e-metade-s-com-n · G1-298 G1-299 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA08 |
| 3 | Reparto em partes iguais | 2:share-and-group · G2-216 K-639 | existing | Finnish fi2-ma-jakolasku#1 | EF02MA08 |
| 4 | Quantos grupos dá para fazer? | 2:share-and-group #quantos-grupos-da-para-fazer · G2-217 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA08 |
| 5 | O triplo e a terça parte | 2:triple-and-a-third · pt-math-4 | NEEDS | own Brazilian page | EF02MA08 |
| 6 | Dobro e metade de números maiores | 3:double-halve-two-digit · G3-185 | sibling | added (page in no) | EF02MA08 |

#### Metro, centímetro, milímetro — `pt2-mat-comprimento` (6 aulas, 2 semanas, out)

metaTitle: Medidas de comprimento no 2º ano: metro e centímetro · metaDescription: Medidas de comprimento no 2º ano: 6 aulas com atividades em 2 semanas para estimar, medir com a régua e a fita métrica e comparar os lados da sala.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Por que medimos em centímetros? | 2:body-measures-and-centimetres · G2-939 | sibling | added (page in de) | EF02MA16 |
| 2 | Meço com a régua | 2:measure-with-ruler · G2-235 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA16 |
| 3 | O milímetro: os risquinhos da régua | 2:measure-with-ruler #o-mil-metro-os-risquinhos-da · G3-638 | sibling | added (page in fi, de) | EF02MA16 |
| 4 | Metro ou centímetro? Primeiro estimo | 2:estimate-lengths · G2-637 | sibling | added (page in fi, sv) | EF02MA16 |
| 5 | Quanto mais comprido? | 2:compare-lengths · G2-236 G2-518 | existing | Finnish fi2-ma-pituus-massa-tilavuus#1 | EF02MA16 |
| 6 | O contorno da sala: meço os lados | 2:walk-round-the-room · pt-math-5 | NEEDS | own Brazilian page | EF02MA16 |

#### Quilo, grama, litro, mililitro — `pt2-mat-massa-capacidade` (6 aulas, 2 semanas, out–nov)

metaTitle: Medidas de massa e capacidade no 2º ano: atividades · metaDescription: Massa e capacidade no 2º ano: 6 aulas com atividades em 2 semanas para estimar, medir e comparar com balança, jarra e copos, em kg, g, L e mL.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | O quilo: mais ou menos que 1 kg? | 2:mass-grams · G2-632 | sibling | added (page in fi, sv) | EF02MA17 |
| 2 | O grama: coisas leves na balança | 2:mass-grams #o-grama-coisas-leves-na-balan · G2-161 | sibling | added (page in fr) | EF02MA17 |
| 3 | Leio a balança em gramas | 2:mass-grams #leio-a-balan-a-em-gramas · G2-261 | existing | Finnish fi2-ma-pituus-massa-tilavuus#2 | EF02MA17 |
| 4 | Leio a jarra em mililitros | 2:read-jugs · G2-260 G2-263 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA17 |
| 5 | Jarra e balança: qual é a unidade? | 2:mass-grams #jarra-e-balan-a-qual-e · G2-252 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA17 |
| 6 | Um litro dá quantos copos? | 2:litre-and-glasses · pt-math-6 | NEEDS | own Brazilian page | EF02MA17 |

#### Preço, pagamento e troco — `pt2-mat-dinheiro` (6 aulas, 2 semanas, nov)

metaTitle: Sistema monetário no 2º ano: cédulas, moedas e troco · metaDescription: Dinheiro no 2º ano: 6 aulas com atividades em 2 semanas para trocar cédulas e moedas de mesmo valor, pagar o preço exato, conferir o troco e poupar.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Pago o valor exato | 2:shopping-money #pago-o-valor-exato · G2-472 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA20 |
| 2 | O menor número de moedas | 2:shopping-money #o-menor-n-mero-de-moedas · G2-471 | workshop | added | EF02MA20 |
| 3 | Somo os preços e confiro o troco | 2:shopping-money #somo-os-pre-os-e-confiro · G2-291 G2-293 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA20 EF02MA06 |
| 4 | O dinheiro dá? Quanto mais caro? | 2:shopping-money #o-dinheiro-da-quanto-mais-caro · G2-294 G2-295 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA20 |
| 5 | Qual cédula basta? Cédulas de 2 a 200 reais | 2:shopping-money #qual-cedula-basta-cedulas-de-2 · G2-631 | sibling | added (page in fi, sv) | EF02MA20 |
| 6 | Meu cofrinho: guardo e tiro | 2:saving-deposits-withdrawals · G2-848 | sibling | added (page in en) | EF02MA20 EF02MA06 |

#### Nossa pesquisa: tabela de dupla entrada e gráfico — `pt2-mat-graficos-pesquisa` (4 aulas, 2 semanas, nov)

metaTitle: Tabelas e gráficos no 2º ano: pesquisa e atividades · metaDescription: Tabelas e gráficos no 2º ano: 4 aulas com atividades em 2 semanas para pesquisar, organizar em listas e tabelas, montar gráficos de colunas e tirar conclusões.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Dos tracinhos ao gráfico de colunas | 2:bar-graphs · G2-237 G2-239 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA22 EF02MA23 |
| 2 | A tabela: linha, coluna e a minha pergunta | 2:chart-words-and-own-questions · G2-940 | sibling | Finnish fi2-ma-taulukot-ja-diagrammit#1 | EF02MA22 |
| 3 | O gráfico diz isso? | 2:what-the-graph-tells · G2-847 | sibling | English g2-graphs-and-grids#4 | EF02MA22 |
| 4 | Pesquiso, organizo, conto o que descobri | 2:what-the-graph-tells #pesquiso-organizo-conto-o-que-descobri · G2-971 | sibling | Finnish fi2-ma-taulukot-ja-diagrammit#2 | EF02MA23 EF02MA22 |

#### Quanto durou? É provável? — `pt2-mat-tempo-acaso` (4 aulas, 2 semanas, nov–dez)

metaTitle: Relógio digital, duração e acaso no 2º ano: atividades · metaDescription: Duração e acaso no 2º ano: 4 aulas com atividades em 2 semanas para ler o relógio digital, anotar começo e fim e dizer se algo é provável ou impossível.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Rápido ou demorado? Segundos, minutos, horas | K:how-long-does-it-take · K-138 | sibling | Finnish fik-ma-paiva-viikko-tieto#3 | EF02MA19 |
| 2 | Começou, terminou, durou | 2:start-end-lasted · pt-math-7 | NEEDS | own Brazilian page | EF02MA19 |
| 3 | Experimento da sacola: sorteio e anoto | 2:chance-certain-possible #experimento-da-sacola-sorteio-e-anoto · G2-508 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF02MA21 |
| 4 | Pouco provável, muito provável, impossível | 2:likely-unlikely · pt-math-8 | NEEDS | own Brazilian page | EF02MA21 |

#### Tento, confiro e explico — `pt2-rac-tentativas` (4 aulas, 1 semana, jul)

metaTitle: Desafios de raciocínio lógico no 2º ano: atividades · metaDescription: Desafios de lógica no 2º ano: 4 aulas com atividades em uma semana para achar dez diferenças, usar pistas, buscar todos os jeitos e tentar até dar certo.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Dez diferenças no jardim | 2:find-differences · G2-388 G2-389 | existing | French fr2-indices-et-raisons#1 | EF02CO01 |
| 2 | Três pistas, uma resposta | 2:logic-grid · G2-319 G2-344 | existing | French fr2-indices-et-raisons#4 | EF02MA22 |
| 3 | Suco e lanche: acho todos os jeitos | 2:find-all-combinations · G2-943 | sibling | added (page in fi, de, sv) | EF02MA21 |
| 4 | Tento, confiro, corrijo | 2:guess-and-check · G2-002 | sibling | added (page in fi, sv) | EF02MA06 |

#### Modelos, repetições e máquinas — `pt2-com-programas` (5 aulas, 2 semanas, ago–set)

metaTitle: Computação desplugada no 2º ano: repetição e máquinas · metaDescription: Computação desplugada no 2º ano: 5 aulas com atividades em 2 semanas sobre modelos, repetir passos, máquinas programadas, hardware e software e segurança.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | O modelo mostra o quê? | 2:models-of-land-water · G2-853 | sibling | added (page in en) | EF02CO01 |
| 2 | Repita 3 vezes: programas mais curtos | 3:block-program-repeat · G3-197 | sibling | Finnish fi3-ma-ohjelmointi#2 | EF02CO02 EF15CO02 |
| 3 | O que a máquina recebe e o que ela devolve | 3:input-processing-output · G3-209 | sibling | added (page in fi, de, no, sv) | EF02CO03 |
| 4 | Hardware e software: a parte que toco e o programa | 3:controlled-by-a-program · G3-222 | sibling | added (page in fr, fi, nl, no, sv) | EF02CO04 EF02CO05 |
| 5 | Este pedido é seguro? | 2:online-safety-requests · G2-816 | sibling | added (page in fi, de, nl, no, sv, en) | EF02CO06 |

### 3º ano

#### Os números até 1.000: revisão — `pt3-mat-numeros-1000` (5 aulas, 2 semanas, fev)

metaTitle: Números até 1000 no 3º ano: revisão e atividades · metaDescription: Revisão dos números até 1.000 no 3º ano: 5 aulas com atividades em 2 semanas, com ordens, cálculo mental, sequências e contas que dão o mesmo resultado.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Leio e escrevo números até 1.000 | 3:represent-numbers-to-1000 · G3-283 | sibling | Finnish fi3-ma-luvut-0-1000-pyoristaminen#2 | EF03MA01 |
| 2 | 1.000 são 10 centenas, ou 100 dezenas | 3:thousand-bundled · G3-282 | sibling | Finnish fi3-ma-luvut-0-1000-pyoristaminen#1 | EF03MA02 |
| 3 | Somo e subtraio centenas e dezenas de cabeça | 3:mental-math-hundreds-tens · G3-633 | sibling | added (page in fi, de) | EF03MA03 EF03MA05 |
| 4 | Descubro a regra da sequência | 3:arithmetic-patterns · G3-326 G3-327 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA10 |
| 5 | Contas diferentes, o mesmo resultado | 3:balance-equations · G3-350 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA11 |

#### A adição com três algarismos — `pt3-mat-adicao` (5 aulas, 2 semanas, fev–mar)

metaTitle: Adição com 3 algarismos no 3º ano: conta armada · metaDescription: Adição com três algarismos no 3º ano: 5 aulas com atividades em 2 semanas para estimar, armar a conta com vai um, explicar cada passo e achar o erro.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | A conta armada com três algarismos | 2:column-method #a-conta-armada-com-tr-s · G2-258 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA05 |
| 2 | Vai um com três algarismos | 3:column-regrouping #vai-um-com-tr-s-algarismos · G3-361 | existing | Finnish fi3-ma-yhteenlasku-allekkain#1 | EF03MA05 |
| 3 | Explico cada passo e acho o erro | 3:explain-written-addition · G3-291 | sibling | Finnish fi3-ma-yhteenlasku-allekkain#2 | EF03MA05 |
| 4 | Primeiro estimo a soma | 3:estimate-by-rounding · G3-389 | existing | Finnish fi3-ma-yhteenlasku-allekkain#3 | EF03MA06 |
| 5 | Este resultado é possível? | 3:estimate-by-rounding #este-resultado-e-poss-vel · G3-648 | sibling | added (page in sv) | EF03MA06 EF03MA05 |

#### A subtração: troco e confiro — `pt3-mat-subtracao` (5 aulas, 3 semanas, mar)

metaTitle: Subtração com reagrupamento 3º ano: conta armada · metaDescription: Subtração com reagrupamento no 3º ano: 5 aulas com atividades em 3 semanas para trocar com material dourado, armar a conta, vencer os zeros e conferir.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Troco uma dezena por dez unidades | 2:column-method #troco-uma-dezena-por-dez-unidades · G2-502 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA05 |
| 2 | Quando há zeros: 500 − 236 | 3:column-regrouping #quando-ha-zeros-500-236 · G3-362 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA05 |
| 3 | Tiro ou completo? Dois caminhos na reta | 1:open-number-line #tiro-ou-completo-dois-caminhos-na · G3-634 | sibling | added (page in de) | EF03MA04 EF03MA05 |
| 4 | Confiro com a operação contrária | 3:check-results · G3-292 | sibling | Finnish fi3-ma-vahennyslasku-allekkain#1 | EF03MA05 |
| 5 | Adição e subtração misturadas | 3:column-regrouping #adi-o-e-subtra-o-misturadas · G3-357 G3-363 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA05 |

#### Problemas: dados, desenho, conta, resposta — `pt3-mat-problemas` (4 aulas, 2 semanas, abr)

metaTitle: Problemas de adição e subtração no 3º ano: atividades · metaDescription: Problemas de adição e subtração no 3º ano: 4 aulas em 2 semanas para achar os dados que servem, fazer um esquema, dar dois passos e inventar.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | De quais dados eu preciso? | 3:information-in-word-problems · G3-992 | sibling | added (page in de) | EF03MA06 |
| 2 | Desenho um esquema de barras | 3:word-problems-with-sketch · G3-175 | sibling | French fr3-problemes-donnees#1 | EF03MA06 |
| 3 | Problemas de duas etapas até 1.000 | 3:two-step-word-problems · G3-485 | existing | Finnish fi3-ma-vahennyslasku-allekkain#2 | EF03MA06 |
| 4 | Invento problemas com uma tabela | 3:invent-word-problems · G3-290 | sibling | added (page in fi, de, sv) | EF03MA06 |

#### Milhares: os números até 9.999 — `pt3-mat-numeros-9999` (5 aulas, 2 semanas, mai)

metaTitle: Unidade de milhar no 3º ano: números de 4 algarismos · metaDescription: Números de quatro algarismos no 3º ano: 5 aulas com atividades em 2 semanas para formar milhares, ler, escrever, decompor, comparar e ordenar.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Milhar, centena, dezena, unidade | 3:thousand-bundled #milhar-centena-dezena-unidade · G3-170 | sibling | French fr3-nombres-jusqu-a-10000#2 | EF03MA02 |
| 2 | Um número, muitas formas | 3:thousand-bundled #um-n-mero-muitas-formas · G3-171 | sibling | French fr3-nombres-jusqu-a-10000#3 | EF03MA01 EF03MA02 |
| 3 | Duelo dos milhares | 3:compare-4-digit · G3-325 | existing | French fr3-nombres-jusqu-a-10000#4 | EF03MA01 |
| 4 | Os picos mais altos do Brasil | 3:compare-order-to-10000 · G3-172 | sibling | French fr3-nombres-jusqu-a-10000#5 | EF03MA01 EF03MA04 |
| 5 | Conto em grandes saltos | 3:arithmetic-patterns #conto-em-grandes-saltos · G3-329 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA10 |

#### As tabuadas até o 10 — `pt3-mat-tabuadas` (8 aulas, 3 semanas, jun)

metaTitle: Tabuada no 3º ano: do 6 ao 10, truques e atividades · metaDescription: A tabuada no 3º ano: 8 aulas com atividades em 3 semanas para construir as tabuadas até o 10 com saltos, linhas e colunas, dobros e decomposição.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Saltos iguais na reta | 3:mult-number-line · G3-308 | existing | French fr3-tables-multiplication#1 | EF03MA07 EF03MA10 |
| 2 | Linhas e colunas grandes | 3:mult-equal-groups · G3-301 G3-302 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA07 |
| 3 | A tabuada do 10 e a revisão do 2 ao 5 | 3:times-tables #a-tabuada-do-10-e-a · G3-366 G3-358 | existing | English g3-division#3 | EF03MA03 EF03MA07 |
| 4 | Inverto a ordem e uso o que já sei | 3:commutative · G3-314 G3-410 | existing | Finnish fi2-ma-kertolasku-alkaa#2 | EF03MA03 EF03MA07 |
| 5 | As tabuadas do 6 e do 7 | 3:times-tables #as-tabuadas-do-6-e-do · G3-402 G3-403 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA03 |
| 6 | As tabuadas do 8 e do 9 | 3:times-tables #as-tabuadas-do-8-e-do · G3-404 G3-405 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA03 |
| 7 | Decomponho uma multiplicação difícil | 3:times-tables #decomponho-uma-multiplica-o-dif-cil · G3-482 G3-483 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA03 |
| 8 | A tábua de multiplicação | 3:times-tables #a-tabua-de-multiplica-o · G3-407 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA03 |

#### Multiplico dezenas, partes e problemas — `pt3-mat-multiplicacao` (5 aulas, 2 semanas, jul–ago)

metaTitle: Problemas de multiplicação no 3º ano: atividades · metaDescription: Multiplicação no 3º ano: 5 aulas com atividades em 2 semanas para multiplicar por dezenas inteiras, decompor o número maior e resolver e elaborar problemas.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Multiplico por dezenas inteiras | 3:times-tables #multiplico-por-dezenas-inteiras · G3-491 | existing | English g3-division#3 | EF03MA03 |
| 2 | Decomponho: 4 × 26 = 4 × 20 + 4 × 6 | 3:multiply-in-steps · G3-636 | sibling | added (page in fr, fi, de) | EF03MA07 |
| 3 | Quatro vezes a quantidade | 3:times-as-many · G3-910 | sibling | French fr3-problemes-donnees#4 | EF03MA07 |
| 4 | Problemas de multiplicação | 3:muldiv-word-problems · G3-371 G3-375 | existing | French fr3-problemes-donnees#2 | EF03MA07 |
| 5 | Duas etapas: conta, estimativa, resposta | 3:two-step-word-problems #duas-etapas-conta-estimativa-resposta · G3-487 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA07 EF03MA06 |

#### Divisão: reparto e formo grupos — `pt3-mat-divisao` (6 aulas, 3 semanas, ago)

metaTitle: Divisão no 3º ano: repartir, formar grupos, atividades · metaDescription: Divisão no 3º ano: 6 aulas com atividades em 3 semanas para repartir igualmente, formar grupos, usar a tabuada para dividir e resolver problemas.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Reparto igualmente e escrevo 12 ÷ 3 = 4 | 3:division-sharing · G3-309 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA08 |
| 2 | Quantos grupos cabem? Salto até o zero | 3:division-repeated-subtraction · G3-310 | existing | French fr3-division#1 | EF03MA08 |
| 3 | O fator que falta | 3:mult-div-relationship · G3-311 G3-312 | existing | French fr3-division#2 | EF03MA08 EF03MA03 |
| 4 | Famílias de multiplicar e dividir | 3:mult-div-relationship #fam-lias-de-multiplicar-e-dividir · G3-369 | existing | French fr3-division#2 | EF03MA08 |
| 5 | Problemas de repartir e de formar grupos | 3:muldiv-word-problems #problemas-de-repartir-e-de-formar · G3-372 G3-373 | existing | French fr3-problemes-donnees#2 | EF03MA08 |
| 6 | Multiplico ou divido? | 3:muldiv-word-problems #multiplico-ou-divido · G3-374 G3-376 | existing | French fr3-problemes-donnees#3 | EF03MA07 EF03MA08 |

#### O resto, a chave e as partes iguais — `pt3-mat-resto-partes` (6 aulas, 3 semanas, set)

metaTitle: Divisão com resto no 3º ano: atividades e a chave · metaDescription: Divisão com resto no 3º ano: 6 aulas com atividades em 3 semanas para dizer quanto sobra, escrever na chave, decidir o que fazer com o resto e achar partes.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Quanto sobra? | 3:division-remainder · G3-380 G3-377 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA08 |
| 2 | Divisão exata ou não exata? | 3:division-remainder #divis-o-exata-ou-n-o · G3-384 G3-382 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA08 |
| 3 | O resto é sempre menor que o divisor | 3:division-remainder #o-resto-e-sempre-menor-que · G3-383 G3-381 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA08 |
| 4 | Escrevo a divisão na chave | 3:division-in-the-key · pt-math-9 | NEEDS | own Brazilian page | EF03MA08 |
| 5 | O que eu faço com o resto? | 3:division-remainder #o-que-eu-fa-o-com · G3-854 | sibling | added (page in de) | EF03MA08 |
| 6 | Metade, terça, quarta, quinta e décima parte | 3:named-parts-of-a-quantity · pt-math-10 | NEEDS | own Brazilian page | EF03MA09 |

#### Medir comprimentos: qual unidade? — `pt3-mat-comprimento` (4 aulas, 2 semanas, set)

metaTitle: Medidas de comprimento no 3º ano: m, cm e mm · metaDescription: Medidas de comprimento no 3º ano: 4 aulas com atividades em 2 semanas para escolher a unidade e o instrumento, estimar e medir em m, cm e mm.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | O número depende da unidade | 1:units-give-different-numbers · G1-676 | sibling | added (page in sv) | EF03MA17 |
| 2 | Qual unidade, qual instrumento? | 2:choose-units · G2-477 | existing, one sheet | French fr2-longueurs-masses#1 | EF03MA18 |
| 3 | Metro, centímetro, milímetro | 3:convert-and-order-quantities · G3-176 | sibling | French fr3-perimetre-figures#1 | EF03MA19 EF03MA18 |
| 4 | Meço com meio centímetro | 3:line-plot-halves · G3-493 | existing | added (page in es, it, fi, de, nl, da, no, sv, en) | EF03MA19 |

#### Rótulos e embalagens: L, mL, kg, g, mg — `pt3-mat-massa-capacidade` (4 aulas, 2 semanas, out)

metaTitle: Medidas de massa e capacidade no 3º ano: atividades · metaDescription: Massa e capacidade no 3º ano: 4 aulas com atividades em 2 semanas para estimar, medir e ler rótulos e embalagens em litro, mililitro, quilo e grama.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Quanto pesa? Estimo e confiro | 3:weights-benchmarks-weighing · G3-294 | sibling | French fr3-grandeurs-monnaie#3 | EF03MA20 |
| 2 | Leio o rótulo: g, mg, mL | 3:read-the-label · pt-math-11 | NEEDS | own Brazilian page | EF03MA20 |
| 3 | Litro ou quilo? Escolho o que medir | 3:liquid-volume-or-weight · G3-949 | sibling | English g3-time-temperature-mass-volume#4 | EF03MA18 EF03MA20 |
| 4 | Problemas de quilos no armazém | 3:weight-word-problems · G3-295 | sibling | French fr3-grandeurs-monnaie#5 | EF03MA06 EF03MA08 |

#### Figuras planas: lados, sobreposição, área — `pt3-mat-figuras` (5 aulas, 2 semanas, out)

metaTitle: Figuras planas no 3º ano: trapézio, paralelogramo, área · metaDescription: Figuras planas no 3º ano: 5 aulas com atividades em 2 semanas para classificar pelos lados, reconhecer figuras congruentes e comparar qual cobre mais.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Quadrado e retângulo: qual é a diferença? | 3:classify-quadrilaterals · G3-340 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA15 |
| 2 | Trapézio e paralelogramo | 3:trapezium-parallelogram · pt-math-12 | NEEDS | own Brazilian page | EF03MA15 |
| 3 | Figuras congruentes: mesma forma, mesmo tamanho | 3:enlarge-reduce-grid · G3-995 | sibling | added (page in de) | EF03MA16 |
| 4 | Qual cobre mais? Comparo áreas | 3:unit-squares · G3-785 | sibling | English g2-measurement-time-money#2 | EF03MA21 |
| 5 | O mesmo espaço, outra forma | 3:same-area · G3-338 | existing | English g3-area-perimeter-volume#3 | EF03MA21 EF03MA16 |

#### Sólidos, planificações e trajetos — `pt3-mat-solidos-caminhos` (6 aulas, 3 semanas, out–nov)

metaTitle: Planificação de sólidos geométricos no 3º ano · metaDescription: Sólidos e trajetos no 3º ano: 6 aulas com atividades em 3 semanas para nomear sólidos, reconhecer planificações e descrever caminhos em croquis.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Os sólidos e os objetos do mundo | 3:sort-solids-and-models · G3-284 | sibling | added (page in de) | EF03MA13 |
| 2 | Prismas e pirâmides: faces, arestas, vértices | 3:faces-edges-vertices · G3-911 | sibling | French fr3-solides-patrons#1 | EF03MA14 |
| 3 | A planificação: que sólido se forma? | 3:cube-and-cuboid-nets · G3-285 | sibling | added (page in de) | EF03MA14 |
| 4 | A planificação do cubo e o dado | 3:cube-nets-and-tipping · G3-994 | sibling | French fr3-solides-patrons#3 | EF03MA14 |
| 5 | Dou e sigo um trajeto | 3:give-and-follow-directions · G3-775 | sibling | added (page in fi, da, no, sv) | EF03MA12 |
| 6 | O croqui e a maquete da nossa escola | 3:give-and-follow-directions #o-croqui-e-a-maquete-da · G3-930 | sibling | added (page in en) | EF03MA12 |

#### Horas, minutos e segundos — `pt3-mat-horas` (8 aulas, 3 semanas, nov)

metaTitle: Horas no relógio analógico e digital: 3º ano · metaDescription: Horas no 3º ano: 8 aulas com atividades em 3 semanas para ler relógios de ponteiros e digitais, anotar início e término e calcular a duração.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | O relógio de ponteiros: hora em ponto | 1:time-read · G1-148 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA23 |
| 2 | E meia: ponteiros e relógio digital | 1:time-read #e-meia-ponteiros-e-rel-gio · G1-149 G1-150 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA23 |
| 3 | De cinco em cinco minutos | 2:time-5-min-quarter · G2-250 G2-249 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA23 |
| 4 | Desenho os ponteiros | 1:time-set-hands · G1-235 G1-236 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA23 |
| 5 | A hora certa, minuto a minuto | 3:time-to-minute · G3-354 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA23 |
| 6 | 14 horas são 2 horas da tarde | 3:time-12-24 · G3-355 | existing | French fr2-heure-monnaie#1 | EF03MA23 |
| 7 | Quanto tempo passou? | 3:elapsed-duration · G3-344 G3-475 | workshop | French fr3-heure-durees#1 | EF03MA22 |
| 8 | A que horas começa? A que horas termina? | 3:add-subtract-time · G3-356 | existing | French fr3-heure-durees#2 | EF03MA22 EF03MA23 |

#### Comprar, vender, trocar, poupar — `pt3-mat-dinheiro` (4 aulas, 2 semanas, nov)

metaTitle: Sistema monetário no 3º ano: compra, venda e troco · metaDescription: Dinheiro no 3º ano: 4 aulas com atividades em 2 semanas para comparar valores, somar reais e centavos, conferir o troco e planejar uma compra.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Somo reais com reais, centavos com centavos | 3:add-subtract-prices · G3-181 | sibling | French fr3-grandeurs-monnaie#1 | EF03MA24 |
| 2 | Se 3 custam 24 reais, quanto custam 5? | 3:quantity-and-price · G3-280 | sibling | added (page in de) | EF03MA24 EF03MA08 |
| 3 | O dinheiro dá? Faço uma estimativa | 3:estimate-by-rounding #o-dinheiro-da-fa-o-uma · G3-641 | sibling | Finnish fi3-ma-desimaaliluvut-ja-raha#3 | EF03MA24 EF03MA06 |
| 4 | O plano de compra da turma | 3:savings-plans-decisions · G3-908 | sibling | added (page in en) | EF03MA24 |

#### Dados e chance — `pt3-mat-dados-acaso` (7 aulas, 3 semanas, nov–dez)

metaTitle: Gráficos, tabelas e chance no 3º ano: atividades · metaDescription: Dados e chance no 3º ano: 7 aulas com atividades em 3 semanas para ler gráficos de barras e tabelas, fazer uma pesquisa e listar resultados possíveis.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Gráficos com escala: leio e monto | 3:scaled-graphs · G3-332 G3-334 | existing | French fr3-problemes-donnees#8 | EF03MA26 EF03MA27 |
| 2 | A tabela de dupla entrada | 3:two-way-table · G3-183 | sibling | French fr3-problemes-donnees#7 | EF03MA26 EF03MA27 |
| 3 | Leio o gráfico com atenção: o que ele mostra mesmo? | 3:scaled-graphs #leio-o-grafico-com-aten-o · G3-645 | sibling | added (page in de) | EF03MA27 |
| 4 | A nossa pesquisa com até 50 pessoas | 3:scaled-graphs #a-nossa-pesquisa-com-ate-50 · G3-632 | sibling | Finnish fi3-ma-tilastot-ja-todennakoisyys#2 | EF03MA28 |
| 5 | De qual sacola é mais provável? | 3:chance-more-likely · G3-484 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA25 |
| 6 | Faço uma previsão, sorteio e comparo | 3:chance-experiments · G3-288 | sibling | added (page in de) | EF03MA25 |
| 7 | Quais são todos os resultados possíveis? | 3:count-all-possibilities · G3-646 | sibling | French fr3-problemes-donnees#6 | EF03MA25 |

#### Escolho uma estratégia — `pt3-rac-estrategias` (5 aulas, 1 semana, jul)

metaTitle: Desafios de lógica e matemática no 3º ano: atividades · metaDescription: Desafios de lógica no 3º ano: 5 aulas com atividades em uma semana com dois círculos, muitas pistas, sudoku, quadrados mágicos e quatro estratégias.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Classifico em dois círculos | 3:two-attribute-sort · G3-353 | existing | added (page in es, it, fr, fi, de, nl, da, no, sv, en) | EF03MA15 |
| 2 | Muitas pistas, uma solução | 3:logic-grids · G3-378 G3-379 | existing | French fr3-atelier-logique#2 | EF03MA26 |
| 3 | Quadrados mágicos | 3:magic-squares · G3-349 | existing, one sheet | French fr3-calcul-pose#2 | EF03MA03 EF03MA11 |
| 4 | O grande sudoku de figuras | 3:latin-square-sudoku · G3-348 | existing, one sheet | English g3-logic-lab#2 | EF03MA10 |
| 5 | Desenho, tento, faço uma tabela, começo pelo fim | 3:choose-a-strategy · G3-006 | sibling | added (page in fi, sv) | EF03MA06 EF03MA08 |

#### Verdadeiro ou falso? Programo e testo — `pt3-com-programo` (5 aulas, 2 semanas, ago)

metaTitle: Computação desplugada no 3º ano: programar sem computador · metaDescription: Computação desplugada no 3º ano: 5 aulas com atividades em 2 semanas para usar verdadeiro e falso, repetir até chegar, dividir problemas e codificar.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Verdadeiro ou falso? E com «não»? | 3:check-statements-against-text · G3-465 | sibling | added (page in fr, de, nl) | EF03CO01 |
| 2 | Repita até chegar: o robô e a parede | 3:program-a-sequence · G3-210 | sibling | Finnish fi3-ma-ohjelmointi#1 | EF03CO02 |
| 3 | Divido o problema: o semáforo da nossa rua | 3:program-a-traffic-light · G3-223 | sibling | added (page in nl, sv) | EF03CO03 EF15CO02 |
| 4 | Partes do computador: entrada, saída, memória | 3:computer-in-out-store · G3-221 | sibling | added (page in fr, sv) | EF03CO06 EF15CO06 |
| 5 | Código aberto ou código secreto? | 3:code-or-encryption · G3-206 | sibling | added (page in de) | EF15CO05 |

#### Dados, arquivos e busca — `pt3-com-dados` (4 aulas, 2 semanas, set)

metaTitle: Dados e informação no 3º ano: computação desplugada · metaDescription: Dados e informação no 3º ano: 4 aulas com atividades em 2 semanas para transformar dados em informação, escolher o formato, buscar e pedir permissão.

| # | Lesson | Point · sheets | Kind | Origin | Lines |
|---|---|---|---|---|---|
| 1 | Dos dados à informação | 3:questions-about-data · G3-287 | sibling | added (page in de) | EF03CO04 EF15CO01 |
| 2 | Texto, foto, som, vídeo | 3:text-photo-sound-video · pt-math-15 | NEEDS | own Brazilian page | EF03CO05 EF03CO08 |
| 3 | Busco na internet com boas palavras | 3:search-words · G3-762 | sibling | added (page in fi, da, no, sv) | EF03CO07 EF15CO08 |
| 4 | Posso usar esta foto? A quem eu pergunto? | 3:may-i-use-the-picture · G3-012 | sibling | added (page in sv) | EF15CO09 |

### Theme weeks for the plan of 3 and 4 years

pt-adapt-p places these five weeks in the year of the 3 and 4 year olds and does not plan their matters a second time. Weeks count from the first week of February: `ptp-mat-quantos-somos` (Quantos somos hoje?; second week of March, after adaptação and carnaval) · `ptp-mat-formas` (Formas e construções; third week of May, after Dia das Mães) · `ptp-mat-padroes` (Outra vez e outra vez: padrões; first week of June, before the theme festa junina: the bandeirinhas are used there again) · `ptp-mat-comprido-pesado` (Grande, comprido, pesado; second week of August, before folclore) · `ptp-mat-mercadinho` (O mercadinho e os jogos; second week of October, the week of Dia das Crianças). They may move by some weeks; the order stays, because each one uses words of the one before.

Objectives EI02ET and EI03ET (maths) served here: 9 of 13. Left to the theme weeks of pt-adapt-p (weather and plants, the day and its order, measures as graphs, which K has in ptk-mat-classifico): `EI03ET04` Registrar observações, manipulações e medidas, usando múltiplas linguagens (desenho, regis · `EI03ET08` Expressar medidas (peso, altura etc.), construindo gráficos básicos. · `EI02ET03` Compartilhar, com outras crianças, situações de cuidado de plantas e animais nos espaços d · `EI02ET06` Utilizar conceitos básicos de tempo (agora, antes, durante, depois, ontem, hoje, amanhã, l.

### Handed over to pt-adapt-world

Not planned here, types free for the world plan: 1:map-key (G1-379), 2:grid-coordinates (G2-279, 302, 303, 308), 3:thermometer (G3-345, G3-196), 3:historical-numerals (G3-647), 2:spend-save-borrow (G2-849), 3:kilometres-and-metres (G3-639), 1:models-of-the-sky (G1-868), 1:cup-telephone (G1-628), 1:light-inventions (G1-870), 2:take-apart-build (G2-586), K:ramp-to-target and K:compare-ramps (K-697, K-698), K:boat-plan and K:boat-test (K-699, K-700), 3:weather-forecast-online (G3-904), 3:how-a-device-works (G3-428), 3:media-safety (G3-711), 3:kind-words-online (G3-816), 3:sleep-screens-play (G3-604). Taken here although they lie near the world plan: K-974, K-975, K-749, K-384, K-796, K-214, G2-853, G3-222, G3-210, G3-223, G1-633, K-739.

## Packages for Sunday

### Page writers: three packages

No type file, topic, text, price table or number stands in two packages, nor in a package of the language year. The cut follows the grades: a point that two grades use has other types on each side. Counted in page types. Package 3 is smaller than 60 because it holds the longest pages (word problems, tables, maps, clocks); a writer who is done early asks the lead.

| Package | What | Units | Page types | Sibling lines | Workshop | NEEDS | Own numbers (proposal) | Topics, texts and prices that belong to it |
|---|---|---|---|---|---|---|---|---|
| 1 | Educação infantil (3, 4 and 5 years) and maths of the 1º ano | the 5 theme weeks ptp-mat, the 10 units ptk-mat, ptk-rac-observo, ptk-com-passos, ptk-com-maquinas, the 17 units pt1-mat, pt1-rac-pistas | 78 | 72 | 6 | 3 | K-863 (pt-math-13), K-864 (14), G1-842 (pt-math-1); batch ywe | numbers to 100; street, pátio, sala, brinquedos (pião, bola de gude, peteca, ioiô), mercadinho with whole reais, barraca de brinquedos usados, varal de bandeirinhas and calçada, plant and block measures, junho de 2027 as calendar, joaninha with arrows, festa dos ursos, no price from a source |
| 2 | 2º ano, and Computação of the 1º ano | the 17 units pt2-mat, pt2-rac-tentativas, pt2-com-programas, pt1-com-passos | 60 | 44 | 9 | 7 | G2-861 (pt-math-2), G2-862 (3), G2-863 (4), G2-864 (5), G2-896 (6), G2-897 (7), G2-898 (8); batch letter from the lead | numbers to 1.000; abril, maio and junho de 2027 as calendars with invented events; bolinhas de gude in jars, tampinhas of 2º A, B, C; neighbourhood plan with letters A to F; frutas no recreio, livros emprestados, brincadeira preferida, suco preferido; conta armada with two digits; dobro to terça parte; palmo, régua, balança, jarra, copo de 200 and 250 mL; prices arroz R$ 22, feijão R$ 8, café R$ 24, ovos R$ 10 (rounded from a source), jogo R$ 95, quebra-cabeça R$ 64; digital clock; bags of fichas; code of light |
| 3 | 3º ano | the 16 units pt3-mat, pt3-rac-estrategias, pt3-com-programo, pt3-com-dados | 53 | 47 | 1 | 5 | G3-331 (pt-math-9), G3-336 (10), G3-347 (11), G3-352 (12), G3-847 (15); batch letter from the lead | numbers to 9.999; the six peaks of Brazil; museu, corrida, coleta de recicláveis in kg; conta armada with three digits; tables to 10, divisão, resto, chave, partes; m, cm, mm; invented labels in g, mg, mL; prices leite R$ 5,70, óleo R$ 7,90, macarrão R$ 3,50, farinha R$ 4,30, biscoito R$ 3,70 (rounded from a source), polpa R$ 8, bola R$ 25; map with six named streets; clocks; oficinas of 3º A and B, cuidado com a água, pipa and peteca survey; dado, moedas; semáforo, computer parts, letter code |

Package 1:

- 3 and 4 years (18): K-157 · K-088 · K-781 · K-713 · K-153 · K-822 · K-749 · K-152 · K-154 · K-986 · K-182 · K-727 · K-935 · K-772 · K-139 · K-160 · K-796 · K-100
- 5 years (26): K-129 · K-181 · pt-math-13 (NEEDS) · K-182 · K-161 · K-821 · K-180 · K-792 · K-133 · K-135 · K-134 · K-886 · K-137 · K-110 · K-884 · K-139 · K-934 [T] · K-958 [T] · K-183 [T] · K-974 [T] · K-975 [T] · pt-math-14 (NEEDS) [T] · K-889 [T] · K-192 [T] · K-740 [T] · K-789 [T]
- 1º ano (37): K-955 · G1-988 · K-168 · G1-987 · K-820 · K-089 · G1-989 · G1-919 · G1-673 · G1-960 · G1-512 (workshop) · G1-513 (workshop) · G1-755 · G1-526 (workshop) · G1-085 · G1-905 · G1-914 · K-822 · G1-916 · G1-674 · G1-677 · K-823 · G1-525 (workshop) · G1-908 · K-164 · G1-675 · G1-911 · K-885 · G1-921 · G1-912 · G1-671 · G1-904 · G1-906 · G1-907 · pt-math-1 (NEEDS) · G1-483 (workshop) · G1-471 (workshop) [T]

Package 2:

- 1º ano (6): G1-898 [T] · G1-920 [T] · K-739 [T] · G1-633 [T] · G1-958 [T] · G1-896 [T]
- 2º ano (54): G1-453 (workshop) · G1-086 · pt-math-2 (NEEDS) · G2-168 · G2-157 · G2-635 · G1-440 (workshop) · G2-843 · G2-961 · G2-962 · G2-167 · G3-998 · G2-965 · G2-756 · G2-491 (workshop) · pt-math-3 (NEEDS) · G2-394 (workshop) · G2-399 (workshop) · G2-398 (workshop) · G2-405 (workshop) · G2-960 · G2-164 · G2-964 · G1-489 (workshop) · G2-844 · G1-923 · G2-842 · G1-922 · G2-146 · pt-math-4 (NEEDS) · G3-185 · G2-939 · G3-638 · G2-637 · pt-math-5 (NEEDS) · G2-632 · G2-161 · pt-math-6 (NEEDS) · G2-471 (workshop) · G2-631 · G2-848 · G2-940 · G2-847 · G2-971 · K-138 · pt-math-7 (NEEDS) · pt-math-8 (NEEDS) · G2-943 [T] · G2-002 [T] · G2-853 [T] · G3-197 [T] · G3-209 [T] · G3-222 [T] · G2-816 [T]

Package 3:

- 3º ano (53): G3-283 · G3-282 · G3-633 · G3-291 · G3-648 · G3-634 · G3-292 · G3-992 · G3-175 · G3-290 · G3-170 · G3-171 · G3-172 · G3-636 · G3-910 · pt-math-9 (NEEDS) · G3-854 · pt-math-10 (NEEDS) · G1-676 · G3-176 · G3-294 · pt-math-11 (NEEDS) · G3-949 · G3-295 · pt-math-12 (NEEDS) · G3-995 · G3-785 · G3-284 · G3-911 · G3-285 · G3-994 · G3-775 · G3-930 · G3-475 (workshop) · G3-181 · G3-280 · G3-641 · G3-908 · G3-183 · G3-645 · G3-632 · G3-288 · G3-646 · G3-006 [T] · G3-465 [T] · G3-210 [T] · G3-223 [T] · G3-221 [T] · G3-206 [T] · G3-287 [T] · pt-math-15 (NEEDS) [T] · G3-762 [T] · G3-012 [T]

Types that 3, 4 and 5 years share (K-182, K-139) , and K-822, which 3 and 4 years share with the 1º ano, are built ONCE by the writer of package 1: the Brazilian entry serves the older class, the copies for 3 and 4 years come from the same bank, and both source lines are read before the bank is written. 5 sheets of P (K-187, K-086, K-928, K-910, K-905) are built by the page writer of the language year, package 1; P takes only their easy copy.

Marks in the lists: [T] = raciocínio or Computação. Rules between the packages: names of children come from PT-COMMON.md and may repeat; every price table, invented place and survey stays in its package. Texts of the language year (A feira de sábado, Feira de Troca de Livros, caldo de abóbora, pão de queijo, tamanduá-bandeira, joão-de-barro, mico-leão-dourado, capivara, onça-pintada, formigas) are not used as topics of a calculation. All writers draw money as plain circles with the value (5, 10, 25, 50 centavos, 1 real) and plain cards (2, 5, 10, 20, 50, 100, 200 reais), never like the real one. In packages 2 and 3 alike the 1 of «vai um» stands ABOVE the next column and a change is shown by a crossed out digit with the new one above it. Material dourado: cubinho, barra, placa, cubo grande. Numbers are taken with `reserve.js` from the row pt in RESERVED.md; the ones above are a proposal and leave K-865 to 869, all of the 1º ano but one, 36 of the 2º ano and 6 of the 3º ano to ciências/história/geografia and temas.

### Unit writers: four packages

P is a theme list: the theme-year program places its five weeks; whoever writes the themes writes them.

| Package | Units | Number of units | Lessons | Waits for page package |
|---|---|---|---|---|
| U1 | educação infantil: ptk-mat (10), ptk-rac, ptk-com (2); and the 5 theme weeks ptp-mat | 13 + 5 | 66 + 33 | 1 (and the easy copies of the language year, package 1) |
| U2 | 1º ano: pt1-mat (17), pt1-rac, pt1-com | 19 | 117 | 1, for pt1-com 2 |
| U3 | 2º ano: pt2-mat (17), pt2-rac, pt2-com | 19 | 110 | 2 |
| U4 | 3º ano: pt3-mat (16), pt3-rac, pt3-com (2) | 19 | 101 | 3 |

U1 to U4 have 18 to 19 units each. A unit writer can write everything but the `prefer` slugs before the pages exist. 219 of the 394 lessons from K to 3º ano stand on published pages only and can be finished at once.

## Lessons of the Finnish, French and English year: kept, dropped, added

| Year | Lessons | Taken with their page | Same point, another page | Not taken |
|---|---|---|---|---|
| French | 154 | 95 | 10 | 49 |
| Finnish | 156 | 109 | 7 | 40 |
| English | 113 | 69 | 4 | 40 |

Not taken, by reason:

| Reason | Lessons (unit#number title) |
|---|---|
| Colouring by a code, joining dots, number pyramids and copying on a grid repeat what other lessons teach; they stay in the catalogue as extra practice. | k-counting-to-10#2 Color by number; k-counting-in-order-to-20#2 Connect the dots in order; k-putting-together-number-bonds#1 Add and subtract to color; k-look-closely-and-think#5 Copy the Picture Square by Square; g1-detective-thinking#3 Draw It with the Grid; frk-suite-des-nombres#2 Points à relier de 1 à 10; frk-suite-des-nombres#3 Au-delà de 10 : points à relier jusqu’à 30; frk-trier-representer#4 Coloriage magique; fr1-tables-addition#1 Coloriage magique : additions et soustractions; fr2-additionner-soustraire-100#2 S’entraîner : pyramides et labyrinthes; frk-observer-et-reflechir#6 Copier un dessin case par case; fik-ma-numerot-ja-lukujono#4 Yhdistä pisteet lukujonon mukaan; fik-ma-luvut-11-20#1 Yhdistä pisteet 20:een asti |
| Taken in the theme weeks for 3 and 4 years (pt-math-p.json), not a second time in the last year of educação infantil. | k-counting-in-order-to-20#1 Count and Mark: One Number for Each; k-sorting-tallies-days#4 Which is heavier?; frk-suite-des-nombres#1 Le jeu de l’oie : avancer, reculer; frk-longueurs-et-masses#7 Lourd ou léger ?; fik-ma-lukumaarat-0-10#1 Montako meitä on tänään?; fik-ma-lukumaarat-0-10#4 Liiku ja laske; fik-ma-muodot-ja-rakentelu#6 Talo palikoista: rakenna kuvan mukaan; fik-ma-saannot-ja-reitit#3 Käpy, lehti, käpy, lehti: oma jono; fik-ma-mittaaminen#3 Painava vai kevyt?; fik-ma-pelit-ja-kauppa#1 Pelilauta: eteen ja taakse |
| American coins, inches and feet; euro cents: not used in Brazil. | k-counting-to-100-and-coins#1 Name the Coins: Penny, Nickel, Dime, Quarter; g2-measurement-time-money#1 Inches, Feet, and Centimeters; fr2-heure-monnaie#3 2,05 € : que dit la virgule ?; fi2-ma-raha#1 Eurot ja sentit, tunnit ja minuutit |
| The same work is done by a Brazilian lesson of this plan, or no objective of the grade asks for it. | g1-add-subtract-within-10#2 Quick Looks; g1-doubles-three-addends-number-walls#1 Strategies for Facts to 20; g1-tens-and-ones#2 Number of the day; g1-hundreds-chart-skip-counting#1 Count On and Count Back to 120; g1-shapes-measuring-graphs#1 Shapes on Dot Paper; g2-place-value-to-1000#2 Greater, Less, and the Open Number Line; g2-adding-and-subtracting-within-100#1 Add and subtract within 100; g2-graphs-and-grids#3 Each picture counts as two; g2-shapes-solids-symmetry#3 Put Shapes Together and Cut Them Apart; g2-shapes-solids-symmetry#6 Which one matches the shadow?; g3-rounding-adding-subtracting#3 Is the sum odd or even?; g3-starting-multiplication#3 Number machines; k-look-closely-and-think#6 What Fits the Gap?; g1-detective-thinking#4 Picture Analogies: Big and Little; g3-logic-lab#1 What Completes the Puzzle?; frk-problemes#3 Une de plus, deux de moins, et combien en tout ?; frk-longueurs-et-masses#8 Trois paquets sur la balance; frk-solides-assemblages#6 Ma première règle : je trace des traits droits; fr1-espace-figures-planes#3 Trois points sur une même ligne : la règle vérifie; fr1-espace-figures-planes#5 Carré, rectangle, triangle : compter les carreaux et tracer; fr1-nombres-jusqu-a-20#1 Le nombre du jour de 11 à 19 (lancement du rituel); fr1-longueurs-et-heures#1 Le mètre et le centimètre : m ou cm ?; fr1-solides-suites-donnees#3 Fabriquer un cube et un pavé avec leurs faces; fr2-nombres-jusqu-a-1000#3 Le quarante-huitième : les rangs jusqu’à cent; fr2-multiplication#2 Multiplier par 10 : les unités deviennent des dizaines; fr2-multiplication#3 25, 50, 75, 100 : des résultats à savoir par cœur; fr2-figures-solides#7 Compter les cubes d’un assemblage; fr2-figures-solides#8 Le plan dit combien de cubes sont empilés; fr2-figures-solides#9 Tangram : la solution posée comme l’ombre; fr2-donnees-quadrillages#1 Chaque image compte double; fr3-calcul-pose#1 Terme, somme, différence; fr3-calcul-pose#3 Somme paire ou impaire ? Décider sans calculer; fr3-multiplier-de-grands-nombres#1 Multiplier par 4 et par 8 en doublant; frk-observer-et-reflechir#5 Quelle image manque dans le tableau ?; fik-ma-lisaa-ota-pois-jaa#4 Kokonainen ja puolikas; fik-ma-mittaaminen#2 Mittaa reilusti palikoilla; fik-ma-luvut-11-20#2 Jatka laskemista; fi1-ma-sanalliset-tehtavat#1 Etsi virheet: onko vastaus järkevä?; fi1-ma-mittaaminen-ja-raha#2 Metri ja senttimetri; fi1-ma-ohjelmointi#1 Anna tarkka ohje, testaa ja korjaa; fi2-ma-kappaleet-ja-kuviot#3 Rakennussuunnitelma kuutioista; fi2-ma-taulukot-ja-diagrammit#3 Kuvadiagrammi: yksi kuva on kaksi; fi2-ma-kertotaulut-3-ja-4#1 Kertoja, kerrottava ja tulo: laskujen sanat; fi2-ma-kertotaulut-3-ja-4#2 Kertotaulut 1–5 ja 10 sekaisin; fi3-ma-jakolasku#3 Summa, erotus, tulo ja osamäärä; fi3-ma-aika-ja-lampotila#3 Bussin aikataulu; fi3-ma-luvut-0-10000-ja-saannot#3 Lukukoneet; fi3-ma-ohjelmointi#3 Piirrä ohjeen mukaan ja kirjoita oma ohje; fi3-ma-ohjelmointi#4 Näytä sama lasku neljällä tavalla |
| Work of the 4º ano or later in the BNCC: written fractions and fractions on a line, perimeter named as such, area in units, volume, numbers beyond 9.999, decimals in columns, written multiplication, order of operations, tonne and kilometre, right angles, segments and parallels with instruments, temperature, letters and numbers on a grid. | g2-graphs-and-grids#1 Find a square on a grid; g2-graphs-and-grids#2 Read a line plot; g2-equal-groups-equal-shares#2 More Parts, Smaller Parts; g2-equal-groups-equal-shares#3 A fraction of a group; g3-rounding-adding-subtracting#1 Place Value to 100,000; g3-time-temperature-mass-volume#3 Read a thermometer; g3-area-perimeter-volume#2 Split a Rectangle to Find Its Area; g3-area-perimeter-volume#4 Same perimeter, different area; g3-area-perimeter-volume#5 Count the cubes; g3-fractions#1 Fractions as Sums of Unit Fractions; g3-fractions#2 Find the whole; g3-fractions#3 Unit fractions on the number line; g3-fractions#4 Fractions on a number line; g3-comparing-equivalent-fractions#1 Which fraction is greater?; g3-comparing-equivalent-fractions#2 Equivalent fractions: different names, same amount; g3-comparing-equivalent-fractions#3 A fraction of a group; fr2-pair-impair-fractions#1 La moitié, le tiers, le quart d’une collection; fr2-pair-impair-fractions#2 Un cinquième plus deux cinquièmes; fr2-pair-impair-fractions#3 Comparer des fractions; fr2-pair-impair-fractions#4 Trouver l’unité à partir d’une part; fr2-multiplication#4 Calculer 13 × 7 en coupant 13 en 10 et 3; fr2-figures-solides#2 Point, segment, milieu, angle droit : les mots exacts; fr2-figures-solides#3 Tracer avec la règle, l’équerre et le compas; fr2-donnees-quadrillages#2 Se repérer sur un quadrillage; fr3-grandeurs-monnaie#2 Lire un thermomètre; fr3-grandeurs-monnaie#4 Gramme, kilogramme, tonne; fr3-grandeurs-monnaie#6 Litre, décilitre, centilitre; fr3-fractions#1 Les fractions sur la droite graduée; fr3-fractions#2 Écrire et placer une fraction sur la droite; fr3-fractions#3 La fraction d’une collection; fr3-fractions#4 Additionner des fractions : des parts de même taille; fr3-multiplier-de-grands-nombres#2 Poser une multiplication par un nombre à un chiffre; fr3-multiplier-de-grands-nombres#3 Multiplier par un nombre à deux chiffres; fr3-perimetre-figures#2 « Mon crayon mesure 18 mm » : chercher l’erreur; fr3-perimetre-figures#3 1 km = 1 000 m : trajets et promenades; fr3-perimetre-figures#4 Même tour, autre forme; fr3-perimetre-figures#5 Suivre et écrire un programme de construction; fi2-ma-ohjelmointi#3 Ruudukon kieli: kirjain ja numero; fi2-ma-murto-osat#1 Enemmän osia, pienemmät osat; fi2-ma-murto-osat#2 Osa joukosta; fi2-ma-pituus-massa-tilavuus#3 Litra ja desilitra keittiössä; fi3-ma-aika-ja-lampotila#4 Lue lämpömittari; fi3-ma-aika-ja-lampotila#5 Pakkasta vai lämmintä? Nollan alapuolella; fi3-ma-kertolasku-allekkain#1 Kertolasku allekkain; fi3-ma-kertolasku-allekkain#2 Laskujärjestys: ensin kerto- ja jakolasku; fi3-ma-murtoluvut#1 Kumpi murtoluku on suurempi?; fi3-ma-murtoluvut#2 Murtoluvut lukusuoralla; fi3-ma-murtoluvut#3 Samannimisten murtolukujen yhteen- ja vähennyslasku; fi3-ma-murtoluvut#4 Murto-osa joukosta; fi3-ma-desimaaliluvut-ja-raha#1 Kymmenesosat: 3/10 on 0,3; fi3-ma-yksikonmuunnokset#2 Kuinka pitkä on kilometri?; fi3-ma-yksikonmuunnokset#4 Litra ja desilitra; fi3-ma-geometria#1 Piste, jana ja suora |

Added (in none of the three years, or new for Brazil; 235 lessons): Num piscar de olhos: como você viu o 8? (1) · A reta numérica de 0 a 10 (1) · Conto para a frente e para trás (1) · Primeiro, segundo, terceiro: quem chegou antes? (1) · A minha direita e a minha esquerda (1) · Caça ao tesouro: siga os passos (1) · Separo o 5 e o 6 (1) · Separo o 7 e o 8 (1) · Os amigos do 10 (1) · Quantas estão escondidas? (1) · Salto para a frente, salto para trás (1) · Que número está faltando? (1) · Que pergunta eu respondo contando? (1) · Olho, conto e resolvo (1) · Escolho a conta e invento um problema (1) · O meu dia em ordem (1) · Ontem, hoje, amanhã e os sete dias (1) · Os doze meses do ano (1) · Leio o calendário do mês (1) · Escrevo a data de hoje (1) · Folhinha, agenda, calendário: para que serve? (1) · Dez unidades formam uma dezena (1) · De 11 a 19: uma dezena e unidades (1) · Encho dois quadros de dez (1) · A reta numérica de 0 a 20 (1) · Conto a partir de qualquer número (1) · De dois em dois: sobra um? (1) · Na fila da quadrilha: quantos vêm antes? (1) · Reconheço as figuras planas (1) · Escrevo o nome das figuras (1) · Os dobros: 6 + 6, 7 + 7, 8 + 8 (1) · Primeiro chego ao 10, depois continuo (1) · Como você faz 7 + 8? Comparo jeitos (1) · Troco a ordem: 3 + 9 e 9 + 3 (1) · Pratico a adição até 20 (1) · Tiro passando pela dezena (1) · A diferença: conto do 8 até o 12 (1) · A metade: divido 12 para dois (1) · Descubro o número que falta até 20 (1) · Pratico a subtração até 20 (1) · O que tem mais? Quantos a mais? (1) · O gráfico dos nossos aniversários (1) · Que parte está faltando? (1) · O que aconteceu? Quantos havia antes? (1) · Quantos a mais? Probleminhas de comparar (1) · O probleminha vira uma barra (1) · Escrevo a pergunta, desenho e respondo (1) · Do mais curto ao mais comprido (1) · Palmos, pés e passos: primeiro estimo (1) · Meço sem deixar espaço (1) · Onde cabe mais? (1) · Conto as moedas de centavos (1) · Qual carteira tem mais dinheiro? (1) · Vale 1 real? Troco moedas e cédulas (1) · A barraca de brinquedos: compro e recebo troco (1) · O quadro numérico: descubro regularidades (1) · Conto as dezenas: 10, 20, 30 (1) · Contamos até 100: faço grupos de dez (1) · Dezenas e unidades (1) · Trinta, quarenta, cinquenta: por extenso (1) · 1 a mais, 1 a menos, 10 a mais, 10 a menos (1) · Conto de 2 em 2, de 5 em 5 e de 10 em 10 (1) · Somo e subtraio dezenas inteiras (1) · Somo e subtraio unidades (1) · Saltos na reta numérica vazia (1) · Somar 9: mais 10, menos 1 (1) · Tiro de uma dezena inteira: 50 − 6 (1) · Com certeza, talvez, impossível (1) · Acontece com certeza? Talvez? Nunca? (1) · O que falta na sequência? (1) · Agrupo de dez em dez (2) · Saltos no quadro numérico (2) · Quantos saltos há de 34 a 57? (2) · O sinal =: os dois lados valem o mesmo (2) · Par ou ímpar? Olho as unidades (2) · Uma reta que não começa no 0 (2) · Leio o calendário do mês (2) · A agenda da nossa turma (2) · Um mês cheio de compromissos (2) · De uma data até a outra (2) · Somo passando pela dezena: 28 + 5 (2) · Somo dezenas e unidades: 34 + 25 (2) · Somo e subtraio na reta vazia (2) · O seu jeito e o meu jeito: 47 + 28 (2) · Quantos havia no começo? (2) · Quem tem mais? Quantos a mais? (2) · Desenho uma barra para entender (2) · O que dá para calcular? Invento a pergunta (2) · A planta de um cômodo e o meu roteiro (2) · Visto de cima, de frente, do lado (2) · As centenas: de 100 a 900 (2) · Leio os blocos e escrevo o número (2) · Quanto vale o 4 neste número? (2) · De 101 a 999 por extenso (2) · Quantos você acha que tem? (2) · Digo a sequência de 1 em 1 até 1.000 (2) · Conto de 5 em 5 e de 10 em 10 (2) · Qual ordem decide? (2) · Quem sou eu? Charadas com números (2) · Contas que se parecem: o que você descobre? (2) · Que figura dá para montar com estas peças? (2) · Armo a conta: unidade embaixo de unidade (2) · Pratico a adição com vai um (2) · Três números numa conta armada (2) · Tiro os blocos (2) · Armo a subtração (2) · Dá para tirar? Troco uma dezena por 10 unidades (2) · Subtração com troca (2) · Conto de 3 em 3 e de 4 em 4 (2) · Linhas e colunas (2) · A tabuada do 2 e a tabuada do 5 (2) · A tabuada do 3 e a tabuada do 4 (2) · O dobro e a metade (2) · Dobro e metade só com números (2) · Quantos grupos dá para fazer? (2) · O triplo e a terça parte (2) · Dobro e metade de números maiores (2) · Por que medimos em centímetros? (2) · Meço com a régua (2) · O milímetro: os risquinhos da régua (2) · Metro ou centímetro? Primeiro estimo (2) · O contorno da sala: meço os lados (2) · O quilo: mais ou menos que 1 kg? (2) · O grama: coisas leves na balança (2) · Leio a jarra em mililitros (2) · Jarra e balança: qual é a unidade? (2) · Um litro dá quantos copos? (2) · Pago o valor exato (2) · O menor número de moedas (2) · Somo os preços e confiro o troco (2) · O dinheiro dá? Quanto mais caro? (2) · Qual cédula basta? Cédulas de 2 a 200 reais (2) · Meu cofrinho: guardo e tiro (2) · Dos tracinhos ao gráfico de colunas (2) · Começou, terminou, durou (2) · Experimento da sacola: sorteio e anoto (2) · Pouco provável, muito provável, impossível (2) · Somo e subtraio centenas e dezenas de cabeça (3) · Descubro a regra da sequência (3) · Contas diferentes, o mesmo resultado (3) · A conta armada com três algarismos (3) · Este resultado é possível? (3) · Troco uma dezena por dez unidades (3) · Quando há zeros: 500 − 236 (3) · Tiro ou completo? Dois caminhos na reta (3) · Adição e subtração misturadas (3) · De quais dados eu preciso? (3) · Invento problemas com uma tabela (3) · Conto em grandes saltos (3) · Linhas e colunas grandes (3) · As tabuadas do 6 e do 7 (3) · As tabuadas do 8 e do 9 (3) · Decomponho uma multiplicação difícil (3) · A tábua de multiplicação (3) · Decomponho: 4 × 26 = 4 × 20 + 4 × 6 (3) · Duas etapas: conta, estimativa, resposta (3) · Reparto igualmente e escrevo 12 ÷ 3 = 4 (3) · Quanto sobra? (3) · Divisão exata ou não exata? (3) · O resto é sempre menor que o divisor (3) · Escrevo a divisão na chave (3) · O que eu faço com o resto? (3) · Metade, terça, quarta, quinta e décima parte (3) · O número depende da unidade (3) · Meço com meio centímetro (3) · Leio o rótulo: g, mg, mL (3) · Quadrado e retângulo: qual é a diferença? (3) · Trapézio e paralelogramo (3) · Figuras congruentes: mesma forma, mesmo tamanho (3) · Os sólidos e os objetos do mundo (3) · A planificação: que sólido se forma? (3) · Dou e sigo um trajeto (3) · O croqui e a maquete da nossa escola (3) · O relógio de ponteiros: hora em ponto (3) · E meia: ponteiros e relógio digital (3) · De cinco em cinco minutos (3) · Desenho os ponteiros (3) · A hora certa, minuto a minuto (3) · Se 3 custam 24 reais, quanto custam 5? (3) · O plano de compra da turma (3) · Leio o gráfico com atenção: o que ele mostra mesmo? (3) · De qual sacola é mais provável? (3) · Faço uma previsão, sorteio e comparo (3) · Vejo de relance, como no dado (K) · Separo a quantidade certa (K) · Espalhei: ainda é a mesma quantidade? (K) · Que número falta? (K) · Antes, depois e entre (K) · Primeiro, segundo, terceiro da fila (K) · Círculo, quadrado, triângulo, retângulo (K) · O gráfico do nosso tamanho (K) · O que vem depois? (K) · Padrões nas bandeirinhas e na calçada (K) · Um a mais, um a menos (K) · Tiro: quantos sobram? (K) · Separo um número de muitos jeitos (K) · Quantos escondi na mão? (K) · Quantas tiras de papel para o varal? (K) · Qual tapete cobre mais? (K) · Copo alto, copo largo: é a mesma água? (K) · Os sete dias da semana (K) · A rotina do nosso dia (K) · Digo os números até 30 (K) · Conto coleções grandes (K) · Dez e mais alguns (K) · Escuto e faço: um passo depois do outro (K) · O mapa do tesouro para um amigo (K) · Dois barcos: qual leva mais? (K) · Ligado ou desligado? Precisa de energia? (K) · Como eu falo com a máquina? (K) · Para que serve? Uso com um adulto (K) · Verdade ou mentira? O gato está na caixa (K) · O que eu posso mostrar? Peço antes (K) · Livro, música, tela, brincadeira (K) · Organizo pela forma, pela cor (1) · Como a mensagem chega? (1) · Mensagens com luz: o nosso código (1) · Tecnologias que ajudam pessoas (1) · Algo estranho na tela: peço ajuda (1) · Suco e lanche: acho todos os jeitos (2) · Tento, confiro, corrijo (2) · O modelo mostra o quê? (2) · O que a máquina recebe e o que ela devolve (2) · Hardware e software: a parte que toco e o programa (2) · Este pedido é seguro? (2) · Classifico em dois círculos (3) · Desenho, tento, faço uma tabela, começo pelo fim (3) · Verdadeiro ou falso? E com «não»? (3) · Divido o problema: o semáforo da nossa rua (3) · Partes do computador: entrada, saída, memória (3) · Código aberto ou código secreto? (3) · Dos dados à informação (3) · Texto, foto, som, vídeo (3) · Busco na internet com boas palavras (3) · Posso usar esta foto? A quem eu pergunto? (3).

## Rulings

| Line or matter | Ruling | Reason |
|---|---|---|
| Which text | BNCC: EI02ET and EI03ET for 3 to 5 years, EF01MA, EF02MA, EF03MA; BNCC Computação: EI03CO, EF01CO, EF02CO, EF03CO, EF15CO | pt/c1/OPEN-LINES.md. Every objective of these lists has a lesson here, or stands in a language list, or is ruled out in curriculum-rulings/pt.json. |
| EF03CO09, EF03CO08 | EF03CO09 (what sharing does) is taught in the language year by G3-882 «O que eu não conto na internet»; EF03CO08 there by G3-781 (writing on a computer) and here by «Texto, foto, som, vídeo» | No second lesson on the same page type. gen.js prints EF03CO09 as open because it reads only these lists. |
| EF15CO03, EF15CO04, EF15CO07 | Not planned | Ruled out in docs/daily-teaching-system/curriculum-rulings/pt.json by pt-c1. |
| Numbers per year | Educação infantil to 10, in November to 20, said to 30; 1º ano to 100; 2º ano to 1.000; 3º ano to 9.999 | EF01MA04, EF02MA01, EF03MA01. A point for thousands; a year has no point. |
| Signs < > | In words in the 1º ano, written from February of the 2º ano | EF01MA05 compares with and without the number line and names no signs. |
| Conta armada | None in the 1º ano; 2º ano from August, two digits, with vai um and with the change of a dezena; 3º ano three digits | EF01MA08 «estratégias e formas de registro pessoais»; EF02MA06 «estratégias pessoais»; EF03MA05 «inclusive os convencionais». Nova Escola has a plan for the algorithm in the 2º ano (opened); Currículo Paulista (EMAI) begins it in the 3º ano (opened). A school that waits leaves the two units of August and September for the 3º ano; the unit writer says so in the teacher text of pt2-mat-adicao-armada. |
| Words for the change | Print «vai um», «troco uma dezena por dez unidades»; «emprestar» only once, in the teacher text | Both are used in Brazil; the published pages say empréstimo. Trocar says what happens with the material dourado. |
| Place of the carried 1 | Above the digit of the next column, in 2º and 3º ano alike | Nova Escola asks «O que significa o número 1 em cima da ordem das dezenas?» (opened). |
| Tables | 2, 3, 4, 5 built in the 2º ano; to 10 in the 3º ano | EF02MA07, EF03MA03, EF03MA07. Knowing by heart belongs to the 3º ano. |
| Written multiplication | Not planned | EF03MA07 asks for different strategies; the algorithm is work of the 4º ano (EF04MA06). Partes: 4 × 26 = 4 × 20 + 4 × 6. |
| Division | Told and drawn in the 2º ano without the sign ÷; 3º ano ÷, resto; the chave in ONE lesson for quotients to 10 | EF02MA08, EF03MA08 («estratégias e registros pessoais»). A child meets the chave in many 3º ano classrooms (portal of Goiás, 3º ano, opened): the lesson shows how to write a division already solved. «Abaixar o algarismo» waits for the 4º ano (EF04MA07). |
| Fractions | Metade and terça parte in the 2º ano, quarta, quinta and décima parte in the 3º ano, in words, as a division; no a/b | EF02MA08, EF03MA09; written fractions are EF04MA09. The published pages with 1/2, 1/3, 1/4 are not used. |
| Clock | No clock to read in the 1º ano; digital clock in the 2º ano; clock faces only in the 3º ano | EF01MA16 to 18, EF02MA19, EF03MA23. 2:45 is said «quinze para as três». |
| Lengths, mass, capacity | 1º ano without units; 2º ano m, cm, mm, L, mL, kg, g; 3º ano also mg on labels; no decímetro, no quilômetro | EF01MA15, EF02MA16, EF02MA17, EF03MA19, EF03MA20. |
| Contorno and area | 2º ano: the way round a room is measured, the word perímetro is not used; 3º ano: which covers more, by laying on and by counting squares, no square units | EF02MA16 «contorno», EF03MA21; perímetro and area in units are EF04MA20 and EF04MA21. |
| Quadriláteros | Trapézio and paralelogramo named in the 3º ano; that a square is also a rectangle is on the published page G3-340, that a rectangle is a paralelogramo is not asked | EF03MA15. |
| Symmetry, right angle, parallels, temperature, coordinates | Not planned | 4º ano or later (EF04MA16 to 19, 23, EF05MA14). |
| Money | Whole reais in 1º and 2º ano; reais and centavos in the 3º ano, added apart; coins 5, 10, 25, 50 centavos and 1 real; cédulas 2, 5, 10, 20, 50, 100, 200 | EF01MA19, EF02MA20, EF03MA24. The coin of 1 centavo is no longer made. Drawn money is a plain circle or card with the value. |
| Marks | Circule, Pinte, Ligue, Marque um X no quadradinho (X = this one); sim / não; V / F from August of the 2º ano with its line of meaning | Same rule as YEAR-ADAPT.pt.literacy.md. |
| Reading in the 1º ano | Every task is read aloud all year; printed words in LETRA BASTÃO until July, small print from August | scripts/readers/scope.pt.js; the head of src-1.txt says it for the writer. |
| Computação | Without a computer, no brand, no game named, no child’s phone, account, face or home data | BNCC Computação allows plugged and unplugged; Lei 15.100/2025 (opened) and the federal guide on screens (opened) speak for the unplugged way with small children. |
| Peoples and religions | Festa junina as school feast (bandeirinhas, quadrilha), no saint; no page about one living people, quilombo or religion | HELD-MINORITIES.md: nothing in this plan is HELD. |
| Three- and four-year-olds | Five theme weeks; the goal says what the adult does; nothing tests | LDB art. 31 and the five campos de experiências. EI02 for 3 years, EI03 for 4 years. |

## Crosswalk rows wanted

Goals a lesson here teaches and `frontend/content/curricula/pt/crosswalk.json` does not yet name as «teaches» for its point. As data with a reason for each row: `C:/Users/rkgen/lcs-stage-d/stage-p/pt/adapt-math/crosswalk-wanted.json` (the lead applies them; an id in brackets stands there as «prepares» today).

`1:write-digits-clearly` (EF01MA04) EF01MA02 · `1:number-line-placement` (EF01MA05) · `K:compare-numbers-to-20` (EF01MA05) (EF01MA03) · `1:count-on-back-hops` EF01MA10 EF01MA08 · `K:my-left-my-right` (EF01MA11) · `1:plan-of-the-classroom` EF01MA11 · `1:map-key` EF01MA11 EF01MA12 · `K:number-bonds-k` (EF01MA07) EI03ET07 · `1:fact-families` EF01MA06 · `1:missing-number-equations` EF01MA06 · `2:calendar` EF01MA17 EF01MA22 · `1:many-kinds-of-calendars` (EF01MA18) · `K:teen-numbers` (EF01MA07) · `1:number-words` (EF01MA04) · `K:count-forward-missing` (EF01MA10) · `1:odd-even-pairs` (EF01MA02) · `1:tangram-compose` EF01MA14 EF02MA15 · `K:faces-of-solids` (EF01MA13) EI02ET01 EI03ET05 · `1:build-from-a-model` EF01MA13 · `1:picture-graphs-sort-count` EF01MA03 · `1:bar-graphs` EF01MA22 · `1:word-problems` EF01MA03 · `1:bar-model` EF01MA08 · `1:add-three-addends` EF01MA08 · `K:compare-with-a-strip` (EF01MA15) · `K:which-holds-more` (EF01MA15) · `1:change-money` (EF01MA19) · `2:shopping-money` EF01MA19 EF01MA08 (EF02MA20) EF02MA06 · `1:tens-and-ones` EF01MA04 · `1:one-ten-more-less` (EF01MA07) EF01MA10 · `1:mental-math-to-100` EF01MA08 EF01MA06 EF01MA10 · `1:open-number-line` EF01MA08 EF02MA05 EF02MA06 (EF03MA05) · `1:chance-in-my-day` EF01MA20 · `1:patterns-missing` (EF01MA10) · `2:bundle-ten-ones` EF02MA04 · `2:hundreds-chart-moves` (EF02MA10) · `1:compare-order-two-digit` (EF02MA01) · `1:true-false-equations` EF02MA05 · `2:odd-even` EF02MA10 · `2:number-line-not-from-zero` EF02MA01 · `2:from-this-date-to-that` EF02MA18 · `2:explain-strategies` (EF02MA05) (EF02MA06) · `1:bonds-to-100` EF02MA05 · `2:two-step-word-problems` EF02MA03 · `2:routes-on-a-plan` (EF02MA13) · `3:plans-and-perspectives` EF02MA12 · `2:views-of-objects` (EF02MA12) · `2:read-build-3-digit` EF02MA01 · `2:expanded-form-digit-value` (EF02MA01) · `2:guess-then-count-to-1000` EF02MA02 EF02MA03 · `2:hundred-more-less` (EF02MA09) EF02MA01 · `2:operative-packets` EF02MA11 · `2:3d-faces-edges-vertices` (EF02MA14) · `2:shapes-from-clues` (EF02MA15) · `1:column-addition-with-a-carry` EF02MA05 EF02MA06 · `3:column-regrouping` EF02MA05 · `2:skip-count-3-4` (EF02MA07) · `1:equal-group-stories` (EF02MA07) · `3:times-tables` EF02MA07 EF03MA07 · `2:share-and-group` (EF02MA08) · `2:triple-and-a-third` EF02MA08 · `2:walk-round-the-room` EF02MA16 · `2:litre-and-glasses` EF02MA17 · `2:saving-deposits-withdrawals` EF02MA20 (EF02MA06) · `2:bar-graphs` (EF02MA23) · `2:what-the-graph-tells` EF02MA23 · `K:how-long-does-it-take` (EF02MA19) · `2:start-end-lasted` EF02MA19 · `2:chance-certain-possible` (EF02MA21) · `2:likely-unlikely` EF02MA21 · `3:estimate-by-rounding` EF03MA05 EF03MA24 · `3:check-results` (EF03MA05) · `3:information-in-word-problems` (EF03MA06) · `3:thousand-bundled` (EF03MA01) · `3:compare-order-to-10000` EF03MA04 · `3:commutative` EF03MA03 · `3:multiply-in-steps` (EF03MA07) · `3:times-as-many` (EF03MA07) · `3:mult-div-relationship` EF03MA08 · `3:division-in-the-key` EF03MA08 · `3:named-parts-of-a-quantity` EF03MA09 · `3:convert-and-order-quantities` (EF03MA19) (EF03MA18) · `3:read-the-label` EF03MA20 · `3:liquid-volume-or-weight` (EF03MA18) (EF03MA20) · `3:weight-word-problems` EF03MA06 EF03MA08 · `3:trapezium-parallelogram` EF03MA15 · `3:enlarge-reduce-grid` (EF03MA16) · `3:unit-squares` (EF03MA21) · `3:same-area` (EF03MA21) EF03MA16 · `1:time-read` (EF03MA23) · `3:quantity-and-price` EF03MA08 · `3:savings-plans-decisions` EF03MA24 · `3:scaled-graphs` EF03MA26 (EF03MA28) · `3:count-all-possibilities` (EF03MA25) · `K:position-words` EI03ET04 · `K:one-to-one` EI03ET07 EI02ET07 · `K:compare-groups` EI03ET07 EI02ET07 · `K:numeral-formation` EI03ET07 · `K:ordinal-position` EI03ET07 · `K:draw-shapes` EI03ET04 · `K:compose-shapes` EI03ET05 EI02ET05 · `K:dice-tally-which-more-often` EI03ET07 · `K:measure-and-graph` EI03ET08 EI03ET04 · `K:patterns-around-us` EI03ET04 EI02ET01 · `K:explain-how-i-solved` EI03ET04 EI03ET07 · `K:estimate-with-hands-and-feet` EI03ET01 · `K:weigh-with-a-balance` EI03ET04 · `K:my-day` EI03ET01 · `K:days-of-week` EI03ET07 · `K:simple-calendar` EI03ET07 EI03ET04 · `K:read-a-day-plan` EI03ET04 · `K:count-to-30` (EI03ET07) · `K:pay-with-whole-euros` EI03ET07 EI03ET04 EI02ET07 · `K:treasure-map-for-a-friend` (EI03CO04) · `K:how-i-talk-to-a-machine` EI03CO08 · `K:real-or-made-up` (EI03CO06) · `K:my-favourite-media` (EI03CO11) · `1:find-the-differences` EF01MA02 · `1:mazes` (EF01CO02) · `1:picture-sudoku` EF01MA10 · `1:logic-picture-clues` EF01MA09 · `1:media-in-my-day` (EF01CO06) · `2:find-differences` EF02CO01 · `2:logic-grid` EF02MA22 · `2:find-all-combinations` EF02MA21 · `3:block-program-repeat` EF15CO02 · `3:two-attribute-sort` EF03MA15 · `3:logic-grids` EF03MA26 · `3:magic-squares` (EF03MA11) · `3:latin-square-sudoku` EF03MA10 · `3:choose-a-strategy` EF03MA08 · `3:check-statements-against-text` (EF03CO01) · `3:questions-about-data` (EF03CO04) · `3:text-photo-sound-video` EF03CO05 EF03CO08 · `K:finish-the-rhyme` EI02EF02 · `P:how-many-are-we` EI02ET07 · `K:move-and-count` (EI02CG03) · `K:plan-count-measure` EI02ET07 · `K:take-turns-share` (EI03EO03) · `K:teach-a-game` EI02CG01 · `K:describe-and-say-more` EI02EF01 (EI03EF01) · `K:scene-search` EI02ET05 · `P:build-like-the-picture` (EI02ET04) (EI03CO03) · `K:build-towers-bridges` EI02TS02 · `P:movement-course` EI02CG02 (EI02CG03) (EI03CG02) · `K:rhyme-and-beat-in-poems` EI02TS03 · `P:nature-pattern-mat` EI02ET05 · `P:lantern-patterns` EI03TS02 · `K:natural-made` EI02ET05 · `K:pre-writing-strokes` EI02CG05 EI02EF09 · `K:opposites` EI02EF01 EI02ET01 · `K:compare-size-extremes` (EI02ET01) · `K:compare-capacity` EI02ET01 · `K:sink-float` EI02ET02 EI03ET02 · `K:act-out-verbs` EI02CG03 · `K:count-and-mark` EI02ET07 EI02ET08 · `K:moves-on-a-track` EI02EO06 · `P:kitchen-lab` EI02CG05 · `K:invent-a-game` EI02EO06

## NEEDS table

Fifteen new pages; each has three levels. New teaching points are needed for all of them. Numbers: see Packages.

### Educação infantil, último ano (2)

| id | Grade | Point (unit) | Title | What the child does | easy / core / hard | Lines | Page package |
|---|---|---|---|---|---|---|---|
| pt-math-13 | K | K:measure-and-graph (ptk-mat-classifico) | O gráfico do nosso tamanho | The children measure with a cord or paper strips how tall a plant, a chair or a doll is, put the strips side by side on a base line and read the graph: tallest, shortest, equal. A graph made of real measures. | Not the children’s bodies: things and plants, so that nobody is compared; the group may add one strip for «a nossa planta» each week. Strips stand on one line like columns; one square = one block of the same size. Level 1: three strips stand on the line: boneca 4 blocks, cadeira 7, planta 3: colour the tallest red [cadeira], the shortest yellow [planta]. Level 2: colour one square for each block: caixa 5, garrafa 6, livro 2, copo 3: which is tallest? [garrafa]; how many blocks is the caixa high? [5]. Level 3: «A plantinha: semana 1: 1 bloco, semana 2: 2, semana 3: 4, semana 4: 5»: colour the graph; in which week did it grow most? [from week 2 to week 3: 2 blocks]; the same for peso: pedra 5 cubos, maçã 3, folha 0 on a balança: which column is empty? [folha]. | EI03ET08 EI03ET04 | 1 |
| pt-math-14 | K | K:how-i-talk-to-a-machine (ptk-com-maquinas) | Como eu falo com a máquina? | The child matches a thing with the way one tells it what to do: button, key, screen touch, voice, remote control; also a doorbell, a tap and a light switch. Then it says what the thing answers: light, sound, movement, picture. | No brand, no app. First walk through the school: what do we press, turn, touch? Level 1: join thing and what the hand does: campainha [apertar], torneira [girar], tablet [tocar na tela], interruptor [apertar]. Level 2: remote control of a television with four big signs: ligar, volume +, volume −, mudar de canal: «Está muito alto» [volume −], «Está desligada» [ligar]; what does the thing answer? campainha [som], interruptor [luz], ventilador [vento, movimento]. Level 3: which can be told with the voice? «Um brinquedo que anda quando eu bato palmas» [som]; the child draws its own machine with two buttons and says what each does; which button would you give to somebody who cannot see well? [um botão grande, em relevo]. Every machine here was made by people. | EI03CO08 | 1 |

### 1º ano (1)

| id | Grade | Point (unit) | Title | What the child does | easy / core / hard | Lines | Page package |
|---|---|---|---|---|---|---|---|
| pt-math-1 | 1 | 1:chance-in-my-day (pt1-mat-acaso-sequencias) | Acontece com certeza? Talvez? Nunca? | The child hears a sentence about everyday life, looks at the picture and decides: acontece com certeza, talvez aconteça, é impossível acontecer. No bag and no counting: only events of the day. The three answers have a colour (verde, amarelo, vermelho) and a small face each, so that the child can answer before it reads. | Level 1: six pictures with a sentence read aloud, colour one of the three faces: «O gato vai ler um livro.» [impossível]; «Amanhã alguém da turma vai faltar.» [talvez]; «Depois do domingo vem a segunda-feira.» [com certeza]; «A pedra que eu solto cai no chão.» [com certeza]; «No recreio vou brincar de pega-pega.» [talvez]; «A vaca vai voar até a escola.» [impossível]. Level 2: write the letter C (com certeza), T (talvez) or I (impossível): «Eu jogo um dado comum e sai 7.» [I]; «Eu jogo um dado e sai 4.» [T]; «Eu jogo um dado e sai um número menor que 7.» [C]; «No fim de semana vai chover.» [T]; «Um bebê de um mês vai dirigir o ônibus.» [I]; «Este mês vai acabar.» [C]. Level 3: change one word so that the answer changes: «O sorvete no sol derrete.» [com certeza] → «O sorvete no congelador derrete.» [impossível, while it is cold]; finish three sentences: «Com certeza eu…», «Talvez eu…», «É impossível eu…»: draw or dictate; the teacher checks that the third cannot happen. No sentence about death, illness or money of the family. | EF01MA20 | 1 |

### 2º ano (7)

| id | Grade | Point (unit) | Title | What the child does | easy / core / hard | Lines | Page package |
|---|---|---|---|---|---|---|---|
| pt-math-2 | 2 | 2:from-this-date-to-that (pt2-mat-calendario) | De uma data até a outra | The child finds how many days, weeks or months lie between two dates: it hops on the calendar, on the row of the twelve months, and writes the answer with its unit. It plans backwards from a feast. Two calendar leaves stand on the page (maio and junho de 2027: 1 May sábado, 31 days; 1 June terça-feira, 30 days). | How one counts is printed on the page: «Do dia 3 ao dia 7 passam 4 dias: conto os saltos.» Level 1, one leaf (junho): from 3 to 7 June [4 dias]; from 7 to 21 June [14 dias, 2 semanas]; from 1 to 30 June [29 dias]; colour the hops. Level 2, two leaves: from 27 May to 3 June [7 dias]; from 28 May to 11 June [2 semanas]; the seeds were sown on 10 May and came up on 18 May [8 dias]; from which to which day? «As inscrições vão de 14 a 18 de junho»: how many days can one sign up, the first and the last counted too? [5]: here one counts the DAYS, not the hops: say so. Level 3, months: from fevereiro to junho [4 meses]; Ayana was born in agosto, Bento three months later [novembro]; the festa junina is on 26 June; the class needs 2 weeks for the bandeirinhas: when must it begin at the latest? [12 de junho]; and rehearses the quadrilha 3 weeks: begin on [5 de junho]. | EF02MA18 | 2 |
| pt-math-3 | 2 | 2:guess-then-count-to-1000 (pt2-mat-centenas) | Quantos você acha que tem? | The child sees a collection, guesses, says how it guessed, then counts in tens and hundreds and compares guess and number; it says which of two collections has more and how many more. | How to guess is shown in a box: «Conto um grupo de 10. Vejo quantos grupos iguais cabem.» A guess is never marked right or wrong. Level 1: a jar with 48 tampinhas drawn in five loose groups, one group of 10 with a ring round it: «Eu acho que há _»; then count [48]; two trays with ovos: 24 and 30, ring in tens: which has more? [30], how many more? [6]. Level 2: drawing of a wall of tiles, 10 in a row, 12 rows and one of 5: guess: menos de 100 / mais de 100*; count [125]; two boxes: 132 botões azuis and 145 botões verdes in placas, barras, soltos: write «tem mais» at one [145], how many more? [13]; two others the same: 120 and 12 barras: «a mesma quantidade». Level 3: lids collected by three classes, in packs of 100, 10 and loose: 2º A 2, 4, 6 [246]; 2º B 3, 0, 2 [302]; 2º C 2, 9, 8 [298]: order from least to most [A, C, B]; how many must A still collect to have 300? [54]; before calculating circle the guess: all together about 500 / 800* / 1.000 (246 + 302 + 298 = 846). The last total is only estimated, never written out. | EF02MA02 EF02MA03 | 2 |
| pt-math-4 | 2 | 2:triple-and-a-third (pt2-mat-dobro-metade) | O triplo e a terça parte | The child draws three times a quantity (triplo) and shares a quantity into three equal parts (terça parte), writes the numbers and solves short problems in which dobro, metade, triplo, terça parte stand side by side. | No fraction sign; the box says: «Dobro: 2 vezes. Triplo: 3 vezes. Metade: reparto em 2 partes iguais. Terça parte: reparto em 3 partes iguais.» Level 1, with drawings to finish: triplo de 2 [6], de 4 [12], de 5 [15]; terça parte de 6 [2], de 9 [3], de 12 [4] (ring three equal groups, colour one). Level 2: table with the columns número, dobro, triplo: 3 [6, 9], 6 [12, 18], 7 [14, 21], 10 [20, 30]; problems: «Miguel tem 5 figurinhas. Laura tem o triplo. Quantas figurinhas Laura tem?» [15]; «A professora tem 18 folhas e usa a terça parte. Quantas folhas ela usa?» [6]; «De 24 crianças, metade vai de ônibus.» [12]. Level 3: the word decides: 12: dobro [24], metade [6], triplo [36], terça parte [4]; «O triplo do meu número é 21. Qual é o meu número?» [7]; «A terça parte dos meus lápis são 5 lápis. Quantos lápis eu tenho?» [15]; Kauã says «A terça parte é maior que a metade, porque 3 é maior que 2»: V / F* and show it with 12 [4 and 6]; write a problem with the word triplo. | EF02MA08 | 2 |
| pt-math-5 | 2 | 2:walk-round-the-room (pt2-mat-comprimento) | O contorno da sala: meço os lados | The child measures the sides of a room and of drawn figures (polígonos) and adds them all the way round: the contorno. The word perímetro is not used (4º ano). | Drawings carry the lengths; at level 2 the child measures with the régua. Level 1: a table 60 cm, 40 cm, 60 cm, 40 cm: walk round with the finger, add [200 cm]; a triangular bandeirinha 20, 15, 15 cm [50 cm]; the sala in passos: 9, 6, 9, 6 [30 passos]. Level 2: measure and add: rectangle 6 cm by 3 cm [18 cm]; triangle 3, 4, 5 cm [12 cm]; square of 4 cm [16 cm] (printed 1:1). Level 3: the sala has sides of 8 m, 6 m, 8 m, 6 m; the class wants a line of bandeirinhas all round: how many metres? [28 m]; the door of 1 m stays free [27 m]; which figure has the longest contorno: square of 5 cm [20 cm] or rectangle 7 cm by 2 cm [18 cm]? [square]; measure two sides of your own room with a fita métrica or with steps and write the unit. | EF02MA16 | 2 |
| pt-math-6 | 2 | 2:litre-and-glasses (pt2-mat-massa-capacidade) | Um litro dá quantos copos? | The child fills a one-litre bottle with glasses and cups, counts, estimates, writes L and mL and compares what vessels hold. Water and a measuring jug come first; the page records. | 1 L = 1.000 mL; a copo of 200 mL and a copo of 250 mL (a requeijão glass) are drawn with their number. Level 1: 1 garrafa of 1 L fills 5 copos of 200 mL: colour them [5]; a jarra fills 8 copos, a garrafa 5: which holds more? [jarra], how many copos more? [3]; L or mL? balde [L], colher [mL], caixa-d’água [L], vidro de perfume [mL]. Level 2: how many copos of 250 mL make 1 L? [4]; of 500 mL? [2]; of 100 mL? [10]; order: 300 mL, 1 L, 750 mL, 2 L. Level 3: «Na festa são 10 crianças. Cada uma bebe um copo de 200 mL. Quantos litros de suco?» [2 L]; «Bebi metade de uma garrafa de 1 L. Quantos mL sobraram?» [500 mL]; a tall narrow and a low wide jar are both filled with 3 copos of 200 mL: which has more? [a mesma quantidade: 600 mL]. | EF02MA17 | 2 |
| pt-math-7 | 2 | 2:start-end-lasted (pt2-mat-tempo-acaso) | Começou, terminou, durou | The child reads the start and the end on a digital clock, writes both in a table «começou / terminou / durou» and finds how long it lasted by counting on. | Clocks are drawn as digital displays with four figures, 24 hours: 08:00, 14:30. The page tells how it is read: 14:30: «quatorze e trinta, duas e meia da tarde». Level 1, full hours: aula de Educação Física 08:00–09:00 [1 hora]; passeio 13:00–16:00 [3 horas]; filme 14:00–16:00 [2 horas]; write the display for «nove horas» [09:00], «três da tarde» [15:00]. Level 2, minutes inside one hour: recreio 09:30–09:50 [20 minutos]; lanche 15:10–15:25 [15 minutos]; ensaio 10:05–10:45 [40 minutos]; which lasted longest? [ensaio]. Level 3, over the hour: jogo 09:45–10:15: até 10:00 [15], mais [15]: [30 minutos]; bolo no forno 14:40–15:20 [40 minutos]; «A oficina começa às 13:30 e dura 1 hora e 30 minutos. Quando termina?» [15:00]; time something real in the class with a digital clock and write the three boxes. | EF02MA19 | 2 |
| pt-math-8 | 2 | 2:likely-unlikely (pt2-mat-tempo-acaso) | Pouco provável, muito provável, impossível | The child puts events in order from impossible to very likely with the words of the BNCC: impossível, improvável, pouco provável, muito provável; it looks at a bag or a spinner and at everyday events and says why. | A strip with four boxes from left to right: impossível, improvável, pouco provável, muito provável. The page says what the words mean here: improvável: quase nunca acontece; pouco provável: acontece poucas vezes; muito provável: acontece quase sempre. One right answer for each item comes from counted things only; everyday items are talked about, not marked. Level 1: bags with 10 fichas; «Vou tirar uma ficha azul»: 0 azuis [impossível], 9 azuis e 1 vermelha [muito provável], 2 azuis e 8 vermelhas [pouco provável]: join bag and box. Level 2: spinner with 10 equal parts: 8 green, 2 yellow, 0 red: verde [muito provável], amarelo [pouco provável], vermelho [impossível]; a jar with 99 white beans and 1 black: preto [improvável], branco [muito provável]; colour a bag of 10 fichas so that vermelho is muito provável [8 or 9 red; the key accepts from 7]. Level 3: write or draw one event for each box and compare with a friend («Chover ouro», «Ver um arco-íris hoje», «A professora falar hoje»); Bento says «Pouco provável quer dizer que nunca acontece»: V / F* [impossível quer dizer nunca]; draw 10 times from a bag of 8 azuis and 2 vermelhas and tick: did it go as you thought? any result is right. | EF02MA21 | 2 |

### 3º ano (5)

| id | Grade | Point (unit) | Title | What the child does | easy / core / hard | Lines | Page package |
|---|---|---|---|---|---|---|---|
| pt-math-9 | 3 | 3:division-in-the-key (pt3-mat-resto-partes) | Escrevo a divisão na chave | The child writes a division, solved by thinking of the tabuada, in the Brazilian layout with the chave, names dividendo, divisor, quociente and resto and checks with quociente × divisor + resto. Quotients to 10, divisors to 10; no «abaixar o algarismo» (4º ano). | Layout of every item (portal of Goiás, SOURCES.md): dividendo on the left; to its right the chave: a vertical line with a horizontal line under the divisor; divisor above that line, quociente under it; the product is written under the dividendo and subtracted, the resto stands under it. Example in the box, 17 ÷ 5: «Penso: 5 × 3 = 15, 5 × 4 = 20 passa. O quociente é 3. 17 − 15 = 2. O resto é 2.» Level 1: colour the names in an example; fill the chave with one number missing: 12 ÷ 4 [3, resto 0], 15 ÷ 5 [3, 0], 13 ÷ 4 [3, resto 1], 11 ÷ 2 [5, resto 1]. Level 2: write in the chave: 19 ÷ 3 [6, 1], 27 ÷ 5 [5, 2], 32 ÷ 4 [8, 0], 38 ÷ 10 [3, 8], 29 ÷ 4 [7, 1]; check two: 6 × 3 + 1 = [19], 5 × 5 + 2 = [27]. Level 3: 45 ÷ 6 [7, 3], 58 ÷ 8 [7, 2], 66 ÷ 9 [7, 3]; Miguel writes 23 ÷ 5: quociente 3, resto 8: what is wrong? [8 é maior que 5: cabe mais um grupo: 4, resto 3]; quociente 6, divisor 7, resto 2: dividendo [44]; write one problem for 26 ÷ 4 [6, resto 2]. | EF03MA08 | 3 |
| pt-math-10 | 3 | 3:named-parts-of-a-quantity (pt3-mat-resto-partes) | Metade, terça, quarta, quinta e décima parte | The child joins a division without rest by 2, 3, 4, 5 or 10 with the words metade, terça parte, quarta parte, quinta parte, décima parte: it shares the picture in equal parts, colours one part, writes the ÷ and the number. | Words only, no fraction sign. Box: «metade: ÷ 2; terça parte: ÷ 3; quarta parte: ÷ 4; quinta parte: ÷ 5; décima parte: ÷ 10». Level 1: 12 estrelas: metade [6], terça parte [4], quarta parte [3]: ring and colour; join word and conta: quinta parte / 20 ÷ 5 [4]; décima parte / 30 ÷ 10 [3]. Level 2: table: 20: metade [10], quarta [5], quinta [4], décima [2]; 60: metade [30], terça [20], quarta [15], quinta [12], décima [6]; «De 24 alunos, a terça parte joga peteca.» [8]; «Uma fita de 40 cm: a quinta parte é azul.» [8 cm]. Level 3: which is more: a terça parte de 30* [10] / a quinta parte de 40 [8]; «A quarta parte dos meus lápis são 6 lápis.» [24]; Valentina says «A décima parte é maior que a metade, porque 10 é maior que 2»: V / F* and show it with 20 [2 and 10]; «Li a décima parte de um livro de 90 páginas. Quantas páginas faltam?» [81]. | EF03MA09 | 3 |
| pt-math-11 | 3 | 3:read-the-label (pt3-mat-massa-capacidade) | Leio o rótulo: g, mg, mL | The child reads packages and labels: finds the massa or the volume, tells g from mg and mL from L, compares two packages and answers questions from a nutrition label. | Labels are invented and carry invented names; the page says «rótulos inventados». 1 g = 1.000 mg, 1 kg = 1.000 g, 1 L = 1.000 mL in a box. Level 1: circle the massa on three packages: macarrão 500 g, chocolate em pó 200 g, sal 1 kg; circle the volume: suco 1 L, vinagre 750 mL, água 500 mL; which package holds least? [chocolate em pó, 200 g]. Level 2: nutrition label of a biscoito, porção de 30 g: açúcares 6 g, gorduras 4 g, sódio 90 mg: which is measured in mg? [sódio]; how much açúcar is in one porção? [6 g]; and in 2 porções? [12 g]; the packet has 150 g: how many porções? [5]; mg or g? um grão de arroz [mg], uma maçã [g]. Level 3: two juices, copo de 200 mL: suco A açúcares 20 g, suco B 8 g: which has less? [B], how much less? [12 g]; 2 garrafas of 500 mL = [1] L; 1 L e 500 mL = [1.500] mL; 90 mg is less than 1 g: V* / F; bring an empty package and write three things you read on it. No food is called bad and no child’s lunch is judged. | EF03MA20 | 3 |
| pt-math-12 | 3 | 3:trapezium-parallelogram (pt3-mat-figuras) | Trapézio e paralelogramo | The child compares triângulo, quadrado, retângulo, trapézio and paralelogramo by the number, the length and the position of the sides and by the vértices, names them, sorts them and draws them on dots. | Definitions of the box: quadrado: 4 lados iguais e 4 cantos retos; retângulo: 4 cantos retos; paralelogramo: os lados opostos nunca se encontram, dois pares; trapézio: só um par de lados que nunca se encontram. In the pictures of this page squares and rectangles are not asked as paralelogramos (true, but 4º ano): the key accepts it if a child says it. Level 1: join figure and name, five figures, one of each; count lados and vértices: triângulo 3, 3; the others 4, 4. Level 2: eight figures, some turned: colour trapézios blue [3], paralelogramos green [2]; the rest are triângulo, retângulo, quadrado; with a palito see which sides would meet; sides of a paralelogramo: 5 cm, 3 cm, [5] cm, [3] cm. Level 3: on dot paper: draw a trapézio with the long base of 6 steps and the short of 3; change one vértice so that a retângulo becomes a trapézio; «Tenho 4 lados e só um par de lados que nunca se encontram» [trapézio]; where do you see a trapézio? (a cesto, a saia da quadrilha: own answers); Bento says «Se eu giro o paralelogramo, ele vira outra figura»: V / F*. | EF03MA15 | 3 |
| pt-math-15 | 3 | 3:text-photo-sound-video (pt3-com-dados) | Texto, foto, som, vídeo | The child sorts cards of things that can be kept in a computer by their format (texto, imagem, som, vídeo, tabela), says which format fits a message, and makes the same message in two formats on paper. | No computer is needed, no file extension is taught by heart, no brand. Level 1: join: receita [texto], retrato da turma [imagem], canto do bem-te-vi [som], filme de um gol [vídeo], notas de chuva da semana [tabela]. Level 2: which format fits best? «Como canta o sapo?» [som]; «Como se dança a quadrilha?» [vídeo]; «Quantos livros cada turma leu?» [tabela]; «O nome dos ingredientes» [texto]; «Como é a flor do ipê?» [imagem]; what is lost when a video is printed? [o som e o movimento]. Level 3: the same news «A nossa horta deu alface» as text of two sentences, as drawing and as a script for a sound message (who speaks, what is heard); which takes more room in the memory: a page of text or a video*?; order folders: Fotos, Textos, Sons: where do I keep six files with names like «passeio ao parque», «entrevista com a merendeira»? With a school computer: the class makes one of the three. | EF03CO05 EF03CO08 | 3 |

## Sibling list

Type → what must be native. Every page is written new in Brazilian Portuguese: names, instructions, teacher text, key. The last column is the source line.

### Educação infantil, 3 e 4 anos (18 lines)

| Type | Page today | Published in | Package | Brazilian lesson | What must be native |
|---|---|---|---|---|---|
| K-157 | how many are we | fr, fi, nl, no, sv | 1 | Quantos vieram hoje? (ptp-mat-quantos-somos) | 3 years: 3 children, 2 stones: put one more. 4 years: 5 children in the roda, 1 at home: who is missing? Names Helena, Miguel, Ayana, Kauã, Laura. Say «chamada»: the sheet is an offer after the count. |
| K-088 | move and count | fr, fi, nl, no, sv | 1 | Números que a gente canta (ptp-mat-quantos-somos) | The traditional song goes up one elephant each verse: um elefante, dois elefantes, três elefantes; only the first line is quoted. Sheet: elephants in a row 1, 2, 3 (3 years), to 5 (4 years): one palma for each. Say «dois elefantes incomodam muito mais» only by voice. |
| K-781 | let us plan cups apples and paper chains | de | 1 | A festa dos ursos: vai dar? (ptp-mat-quantos-somos) | 3 years: 3 ursos, 2 copos [1]; 4 years: 6 ursos, 4 copos [2], 5 pratos [1]. Things: copo, prato, guardanapo. A party of the ursos, no birthday that leaves somebody out. |
| K-713 | taking turns and sharing | fr, fi, de, nl, no, sv, en | 1 | Agora é a sua vez, agora é a minha (ptp-mat-quantos-somos) | balanço, escorregador, triciclo as things one takes turns with; «É a minha vez», «É a sua vez», «Espera por mim». A picture that is not kind is not crossed out: the friends who wait are circled. |
| K-153 | build like the picture | fr, fi, nl, no, sv | 1 | Monto igual ao desenho (ptp-mat-formas) | 3 years: three blocks: azul embaixo, vermelho em cima, amarelo ao lado. 4 years: five blocks with a roof: em cima, embaixo, na frente, atrás, ao lado. |
| K-822 | flat shapes on solid shapes | fr, fi, nl, en | 1 | Carimbos com caixas: que forma sai? (ptp-mat-formas) | tubo de papelão [círculo], cubo de madeira [quadrado], caixa comprida [retângulo]; two choices for 3 years. |
| K-749 | we build towers and bridges | fr, fi, de, nl, no, sv | 1 | Uma torre e uma ponte (ptp-mat-formas) | torre, ponte, blocos, caixas, tampas; no named monument. Three towers: which is the tallest? [the one with four blocks]. |
| K-152 | movement course | fr, fi, nl, no, sv | 1 | O circuito: por cima, por baixo, por dentro (ptp-mat-formas) | em cima do banco, embaixo da mesa, dentro do bambolê, em volta do cone; also a way for a child who does not climb. |
| K-154 | nature pattern mat | fr, fi, nl, no, sv | 1 | Folha, pedra, folha, pedra (ptp-mat-padroes) | 3 years: folha, pedra, folha, pedra, [folha]. 4 years: semente, semente, folha, semente, semente, [folha]. Things: folha, pedra, graveto, semente, concha. |
| K-986 | lantern patterns what comes next | fr, fi, de, nl, no, sv | 1 | O varal de bandeirinhas e lanternas (ptp-mat-padroes) | The type draws a row of lanterns: «lanternas de papel» for the arraial of the school. 3 years: amarela, azul, amarela, azul, [amarela]. 4 years: vermelha, vermelha, verde, vermelha, vermelha, [verde]. The feast is called festa junina; no saint and no prayer on the sheet. |
| K-182 | patterns around us find copy continue | de | 1 | Listras e bolinhas em volta de mim (ptp-mat-padroes) | calçada, camiseta listrada, cerca, guarda-sol; two of them show the same row: join. |
| K-727 | which holds the most | fi, nl, sv | 1 | Onde cabe mais água? (ptp-mat-comprido-pesado) | 3 years: xícara or balde [balde]. 4 years: copo, jarra, balde: from the one that holds least [copo, jarra, balde]. The water goes to the plants afterwards. |
| K-935 | walk creep hop act out movements | fr, fi, de, nl, da, no, sv | 1 | Rastejo como a cobra, ando na ponta dos pés (ptp-mat-comprido-pesado) | Actions: rastejar, pular, andar na ponta dos pés, girar, pisar forte; three pictures for 3 years, five for 4: the adult says the word, the child does it and then points to the picture. |
| K-772 | count and mark one number for each | en | 1 | Contamos de muitos jeitos (ptp-mat-mercadinho) | 3 years: 3 pãezinhos, one dot under each; 4 years: 5 bananas, one mark for each, and the picture of three children who count the same 5 in three ways: with fingers, by moving them, with tracinhos: all three are right: colour the way that is yours. No number has to be written. |
| K-139 | play shop whole euros dutch | fi, nl | 1 | Compro e vendo no mercadinho (ptp-mat-mercadinho) | Money of the game = tampinhas or plain circles with 1 or 2; prices maçã 1, pão 2, bola 3 (invented): 3 years: give as many tampinhas as the price shows (1, 2); 4 years: 3 with one circle of 2 and one of 1. A real note or coin is looked at once with the adult. |
| K-160 | goose game moves french | fr, fi | 1 | Jogo o dado e ando (ptp-mat-mercadinho) | Trilha of 8 squares, dado with 1, 2, 3; «ando duas casas», «volto uma casa», «é a sua vez»; SAÍDA and CHEGADA. The bird of the page is a pato. |
| K-796 | the kitchen as a lab our picture recipe | fr, fi, de, nl, no, sv | 1 | A receita com desenhos (ptp-mat-mercadinho) | Bolinhas de banana e aveia in pictures (own simple recipe, no oven): 1 banana amassada, 2 colheres de aveia, misturar, fazer bolinhas. Allergies: ask the families. 3 years: put two pictures in order; 4 years: four pictures and count the colheres [2]. |
| K-100 | invent a game | fi, sv | 1 | Inventamos um jogo (ptp-mat-mercadinho) | Words of play: «vale», «não vale», pique, já, acabou; the rules are dictated to the adult. |

### Educação infantil, último ano (24 lines)

| Type | Page today | Published in | Package | Brazilian lesson | What must be native |
|---|---|---|---|---|---|
| K-129 | zero not one left dutch | fi, nl | 1 | O zero: não sobrou nada (ptk-mat-conto-10) | Zero = nada, nenhum, the empty plate. Level 1: circle the empty plate of three; trace four zeros. Level 2: how many morangos on the plate? 2, 0, 3, 0, 1: one of three digits each. Level 3: told: 4 bolhas de sabão, all burst: how many are left? [0]; 5 bananas, I eat 1 [4]; 3 velas, all are blown out: how many still burn? [0]; the countdown 5, 4, 3, 2, 1, 0: write the 3 and the 0. |
| K-181 | dice and tally marks which number comes up more often | fi, de | 1 | Jogo o dado e marco (ptk-mat-classifico) | A dado with 1, 2 and 3 points on two faces each. Level 1: count drawn tracinhos: 1: 4, 2: 6, 3: 2: which came most? [2]. Level 2: throw 12 times, one tracinho each time; which came most, which least? own result, every result is right. Level 3: two groups: count the tracinhos in groups of five: 7 and 9: which has more? [9]; «Vai sair o 6?» with this dado [não, não tem 6]; make a guess for tomorrow. |
| K-182 | patterns around us find copy continue | de | 1 | Padrões nas bandeirinhas e na calçada (ptk-mat-padroes) | Things of Brazil without naming one people: varal de bandeirinhas (azul, amarela, azul, amarela), calçada (pedra branca, pedra preta), cerca (tábua alta, tábua baixa), colar de contas, toalha xadrez. Level 1: circle the 3 of 5 that have a pattern (varal, calçada, cerca; not: monte de pedras, nuvem). Level 2: go on with 3: colar vermelha, vermelha, verde, vermelha, vermelha, verde: [vermelha, vermelha, verde]; círculo, triângulo, estrela, círculo, triângulo: [estrela, círculo, triângulo]. Level 3: the error in the row rosa, azul, rosa, rosa, rosa, azul [the fourth should be azul]; colour your own varal with a pattern that begins again at least three times. |
| K-161 | before and after french | fr, fi | 1 | O que mudou? Chegaram ou foram embora? (ptk-mat-junto-tiro) | Before and after, up to 7. Things: bola, carrinho, giz de cera, boneca de pano, balde, livro. Level 1: how many came? 2 then 4 [2]; 1 then 4 [3]; 4 then 5 [1]; 3 then 5 [2]. Level 2: came or went? 5 then 3 [foram embora 2]; 2 then 6 [chegaram 4]; 6 then 5 [foi embora 1]; 4 then 7 [chegaram 3]. Level 3: told: «Tinha 5 gizes. Agora tem 2. Quantos sumiram?» [3]; «Temos 3 cadeiras e somos 6. Quantas cadeiras vamos buscar?» [3]; make a change for a friend under a cloth. |
| K-821 | show how you solved it within 10 | fi, sv, en | 1 | Conto como eu fiz (ptk-mat-junto-tiro) | Stories read aloud; the child draws, uses fingers or things and writes only the number of the answer. Level 1: «No pátio tem 4 meninas. Chegam 2 meninos. Quantas crianças brincam?» [6]; «Alice tem 5 goiabas. Dá 1.» [4]. Level 2: «Gael tem 3 bolas de gude e Iara tem 5. Quantas têm juntos?» [8]; «No galho tem 7 passarinhos. Voam 3.» [4]; colour how you did it: with fingers, with a drawing, counting on. Level 3: «Helena tem 6 figurinhas, Kauã tem 4. Quantas faltam para Kauã ter a mesma quantidade?» [2]; two ways of two children are drawn (one counts all, one starts from the greater number): which is like yours? both are right; invent a problem for the roda. |
| K-180 | how many hands long estimate first then measure | fi, de, nl | 1 | Quantas mãos mede? Quantos passos? (ptk-mat-meco) | Units: mão, pé, passo; rules said aloud: começo na ponta, sem buraco, um depois do outro. Level 1: count what is drawn along the thing: mesa 5 mãos, banco 6 pés, tapete 4 pés, one of three numbers. Level 2: first guess, then count: tapete 2, 7*, 15 mãos; corda 3*, 9, 12 passos; then two real things: «Eu acho», «Eu medi». Level 3: with mão, pé or passo? the pátio [passos], a book [mãos], the sala [passos or pés]: say why; the professora measures the same mesa with 4 mãos and you with 6: why? [a mão dela é maior]. |
| K-792 | craft workshop how many strips for the chain | de | 1 | Quantas tiras de papel para o varal? (ptk-mat-meco) | Level 1: the varal and the strip: is the varal longer, shorter or the same as the strip? [comprido], [curto], [igual], three pictures. Level 2: how many strips long is each varal? 3, 5, 2 [count]; which is longest? [5]; which shortest? [2]. Level 3: janela 4 strips, lousa 7: does a varal of 5 fit over the janela with some left over? [sim, sobra 1]; how many strips more does the lousa need than the janela? [3]; draw what you compared. |
| K-133 | which rug is biggest area dutch | nl | 1 | Qual tapete cobre mais? (ptk-mat-meco) | Tapetes of equal square pieces. Level 1: 4 and 6 pieces: which covers more? [6]; 9 and 8 [9]. Level 2: three tapetes of different shape: 5, 8, 6: write 1, 2, 3 from the smallest [5, 6, 8]; which two cover the same: a row of 6, a block 2 by 3*, a block 2 by 4? Level 3: how many pieces are missing to cover the tapete of 3 by 4, 9 lie there? [3]; draw another tapete of 7 pieces; why are leaves not good for measuring? [são de tamanhos diferentes e deixam buracos]. Say «cobre mais», not área. |
| K-135 | heavy or light balance dutch | fi, nl | 1 | A balança: pesado ou leve? (ptk-mat-meco) | A clothes hanger with two bags is a balança. Level 1: which side goes down? melancia* and morango; pedra* and pena; livro* and folha de papel. Level 2: how will it stand? abacaxi and limão [desce o abacaxi], two equal oranges [igual], bexiga and sapato [desce o sapato]; big and light: a big bexiga and a small stone [desce a pedra]. Level 3: weigh with blocks: maçã 5 blocos, banana 4, giz de cera 1: which is heaviest? [maçã]; which two together weigh as much as the maçã? [banana e giz]; try three things. |
| K-134 | tall glass wide glass dutch | nl | 1 | Copo alto, copo largo: é a mesma água? (ptk-mat-meco) | The same water is poured from a wide into a tall glass. Level 1: two equal glasses filled alike: the same? [sim]; one is poured into a tall thin glass: more, less or the same? [a mesma]. Level 2: SIM or NÃO: «A água subiu mais, então tem mais» [não]; «Não caiu nada, então tem a mesma» [sim]; two tall equal glasses, one fuller: where is more? [the fuller]. Level 3: with a cup: copo alto 2 xícaras, tigela 3 xícaras although the water looks lower: where is more? [tigela]; try it and draw both. |
| K-886 | my day morning afternoon night | fr, fi, de, nl, sv, en | 1 | Manhã, tarde e noite (ptk-mat-tempo) | A day of a child of five: acordar, café da manhã, escola (manhã or tarde: both exist), almoço, brincar, jantar, dormir. Level 1: read aloud: «Laura toma o café da manhã» [manhã], «Laura brinca depois do almoço» [tarde], «Laura dorme e a lua aparece» [noite]. Level 2: three pictures in order: acordar, almoçar, dormir [1, 2, 3]; what shows that it is night? [lua, estrelas]. Level 3: four pictures: semente, broto, planta, planta com flor in order [1 to 4]; which changes slowly: a plant that grows* / a bexiga that bursts. Not every family eats at the same hour. |
| K-137 | calendar how many sleeps dutch | fi, nl | 1 | Quantas noites faltam para a festa? (ptk-mat-tempo) | Strip DOM SEG TER QUA QUI SEX SÁB. Level 1: today SEGUNDA: tomorrow? [TERÇA]; today QUINTA [SEXTA]; after SÁBADO? [DOMINGO]. Level 2: how many nights until: segunda → passeio na quinta [3]; quarta → teatro no sábado [3]; terça → aniversário na quarta [1]. Level 3: a month without a name, 30 days, begins on domingo: teatro on 12 [quinta], passeio on 19 [quinta], how many days between them? [7]; mark today and one day you look forward to. |
| K-110 | day planner dutch | nl | 1 | A rotina do nosso dia (ptk-mat-tempo) | Rotina with pictures: RODA, LANCHE, PARQUE, HISTÓRIA, SAÍDA. Level 1: what comes first? [RODA]; what comes last? [SAÍDA]. Level 2: what comes after LANCHE? [PARQUE]; before SAÍDA? [HISTÓRIA]; it rains: PARQUE is changed for DANÇA: cross out and put the new card. Level 3: put five loose cards in order after a story read aloud: «Primeiro a roda. Depois a história. Então o lanche. Depois o parque. No fim, a saída.» [1 to 5]; plan your own afternoon with three pictures. |
| K-884 | count to 30 | en | 1 | Digo os números até 30 (ptk-mat-mercadinho-20) | Said aloud in the roda, touching one circle for each number: rows of ten. Level 1: to 20: touch and say; colour the 10 and the 20. Level 2: go on: 8, 9, _ [10], _ [11]; 14, 15, _ [16]; 18, 19, _ [20]: one of three digits. Level 3: to 30: count on from 17 to 23 aloud; which comes after vinte e nove? [trinta]; what is missing: 21, 22, _, 24 [23]. Said: quatorze or catorze, dezesseis, dezessete, dezenove. |
| K-139 | play shop whole euros dutch | fi, nl | 1 | O mercadinho: que moedas pagam? (ptk-mat-mercadinho-20) | Play money: plain circles with 1 and plain cards with 2, 5, 10 reais, never a copy of the real money. Preços inventados: pirulito R$ 1, apito R$ 2, giz de cera R$ 3, livrinho R$ 5, bola R$ 10, peteca R$ 8. Level 1: which money pays exactly? apito: 1 + 1* / 1 / 2 + 1; livrinho: 5* / 2 + 2 / 2 + 1; giz: 2 + 1* / 1 + 1 / 5. Level 2: peteca: 5 + 2 + 1* / 5 + 2 / 5 + 5; bola: circle all that pay: 10*, 5 + 5*, 5 + 2. Level 3: I have R$ 6: circle all I can buy, one thing: apito*, livrinho*, giz*, bola, peteca; two apitos and one giz [7]: enough with 6? [não]. Nobody says how much money there is at home. |
| K-934 | listen and do it step by step | fi, de, da, no, sv | 1 | Escuto e faço: um passo depois do outro (ptk-com-passos) | The adult reads, the child does; then the child orders the pictures and tells the steps. Level 1, two steps: «Primeiro pinte a bola de azul. Depois circule o gato.» Level 2, three steps with primeiro, depois, por último: lavar as mãos: abrir a torneira, ensaboar, enxaguar in order [1, 2, 3] and close the torneira while soaping. Level 3, four steps mixed: plantar um feijão: algodão no copo, feijão no algodão, molhar, pôr na luz [1 to 4]; what happens if one step is left out (no water)? [não nasce]; the child tells a friend how to put on a casaco. |
| K-958 | arrow paths for the bee | fr, fi, de, nl | 1 | A joaninha anda com setas (ptk-com-passos) | The animal of the page is a joaninha that goes to a flor. Squares 4 by 4; arrows →, ←, ↑, ↓ mean one square in that direction (no turning). First on a floor of squares with a child as joaninha. Level 1: → → ↑: finger along, circle the flor it reaches. Level 2: which of two arrow rows leads to the flor? Level 3: draw the arrows (at most 5) round one puddle; every way that arrives is right, the key draws the shortest. |
| K-183 | my treasure map for you | fr, de | 1 | O mapa do tesouro para um amigo (ptk-com-passos) | The child hides a thing in the sala and makes the plan. Level 1: which map helps to find it: one with mesa, estante, X* / a drawing of a sun / an empty sheet. Level 2: the map shows porta, mesa, tapete, estante; the tesouro is behind the estante: put the X; tell three steps: «Entre. Passe pelo tapete. Olhe atrás da estante.» Level 3: draw your own map with an X and number the steps 1, 2, 3; the friend tries it: did the friend find it? If not, which step has to be changed? |
| K-974 | which boat carries more marbles | fr, fi, de, nl, no, sv | 1 | Dois barcos: qual leva mais? (ptk-com-passos) | Two ways to solve one problem: a boat of foil that carries tampinhas. Level 1: boat A carries 4, boat B 7 tampinhas: which carries more? [B]. Level 2: three boats: flat 3, with high walls 8, narrow 5: colour one square for each tampinha; which way of building worked best? [de bordas altas]. Level 3: «Os dois barcos foram feitos de jeitos diferentes. Os dois boiam?» [sim]: both are solutions; one carries more; what would you change in the narrow boat? own idea; draw the steps of your boat: 1 folha, 2 dobrar, 3 pôr na água. |
| K-975 | electricity detectives | fr, fi, de, nl, no, sv | 1 | Ligado ou desligado? Precisa de energia? (ptk-com-maquinas) | Things of a Brazilian home: ventilador, geladeira, lanterna, lâmpada, rádio, liquidificador; without energy: vassoura, livro, panela, peteca. Level 1: circle what needs tomada or pilha: ventilador*, lanterna*, vassoura, livro. Level 2: ligado or desligado? lâmpada acesa [ligado], ventilador parado [desligado], rádio com notas musicais [ligado]; porta: aberta / fechada. Level 3: tomada or pilha? geladeira [tomada], lanterna [pilha], relógio de parede [pilha]; what works without energy and does the same: vassoura / aspirador; leque / [ventilador]. Safety: only adults touch tomadas. |
| K-889 | our tablet time | fi, de, en | 1 | Para que serve? Uso com um adulto (ptk-com-maquinas) | Computador, tablet, câmera, impressora, caixa de som; ways: teclado, mouse, dedo, voz. Level 1: join tool and what it does: câmera [tira foto], caixa de som [toca música], impressora [põe no papel]. Level 2: which part do I use? computador [teclado, mouse], tablet [dedo na tela]; our rules, colour a star for each: peço antes, uso com um adulto, mãos limpas, paro quando o tempo acaba. Level 3: three rules in order: pedir, usar, guardar [1, 2, 3]; what do I do if a strange picture comes? [chamo um adulto]*, fecho os olhos e continuo; draw one thing you like to do without a screen. |
| K-192 | real or made up | nl | 1 | Verdade ou mentira? O gato está na caixa (ptk-com-maquinas) | Two answers only: VERDADE or MENTIRA (said also: verdadeiro, falso). First played with a box and a toy cat: «O gato está na caixa.» Level 1: picture and sentence read aloud: cat in the box: «O gato está na caixa» [verdade]; «O gato está em cima da mesa» [mentira]; lâmpada acesa: «A lâmpada está apagada» [mentira]. Level 2: with não: cat beside the box: «O gato não está na caixa» [verdade]; «A bola não é redonda» [mentira]; door closed: «A porta está fechada» [verdade]. Level 3: colour the picture so that it is verdade: «A maçã é verde. O copo não está cheio.»; sort six cards into two baskets; make one sentence that is mentira for your friend. Told as a game: here mentira means «não combina com o desenho», nobody is called a liar. |
| K-740 | what may we share | fi, da, no, sv | 1 | O que eu posso mostrar? Peço antes (ptk-com-maquinas) | The adult reads each picture aloud. Level 1: green: showing my drawing to the turma; red (stop and ask): a photo of a friend who does not want it. Level 2: own name on my drawing [verde]; my address told to a stranger in a game [vermelho]; filming a friend without asking [vermelho]; a photo of our horta [verde]. Level 3: what do I say? «Posso tirar uma foto sua?», the friend says não: then [não tiro]; a message from somebody I do not know: [mostro para um adulto]; draw the grown-up you would call. No real photo, no real address. |
| K-789 | what i like to read hear and watch | de | 1 | Livro, música, tela, brincadeira (ptk-com-maquinas) | Healthy habits, without blame for any family. Level 1: colour what you like: livro, música, desenho animado, brincar no pátio. Level 2: a day of Bento in pictures: café da manhã, escola, desenho animado, pular corda, jantar, história, dormir: circle the screen [desenho animado], underline what moves the body [pular corda]; «Na hora de comer: tela?» [não], «Antes de dormir: história*». Level 3: put four cards into your afternoon: one screen at most, one with friends, one outside, one quiet; eyes rest: look far away and count to ten. For the adult: the Sociedade Brasileira de Pediatria advises at most about one hour a day, with an adult, from 2 to 5 years, and no screen at meals or just before sleep (SOURCES.md: seen in search results; the guia of the federal government, opened, names no hours). |

### 1º ano (36 lines)

| Type | Page today | Published in | Package | Brazilian lesson | What must be native |
|---|---|---|---|---|---|
| K-955 | number detectives where are the numbers | fi, de, nl | 1 | Para que serve este número? (pt1-mat-numeros-10) | What does the number tell: how many (quantos), which place (que lugar), or only a name (código)? Eight drawings: placa da casa 27 [código], camisa de futebol 9 [código], 6 ovos na caixa [quantos], ônibus 14 [código], 3 velas no bolo [quantos], corredora no 2º lugar do pódio [lugar], número de telefone on a card, printed 2 5 0 1 …, no real number [código], 4 cadeiras [quantos]. Level 1: circle every number in the picture of the street. Level 2: colour quantos blue, lugar green, código yellow. Level 3: «A casa 27 tem 27 janelas?» sim / não* and why; draw one number of your own street or room and say what it is for. |
| G1-988 | writing digits clearly in the box and in the table | fi, de | 1 | Escrevo os algarismos no quadradinho (pt1-mat-numeros-10) | Notebook squares of 1 cm, one digit fills one square. Level 1: which one is well written? circle one of three for 2, 3, 5, 7 (the others: mirrored, or half outside the square); trace and write a row of 1, 4, 7. Level 2: complete 0 1 _ 3 _ 5 [2, 4] and 9 8 _ 6 _ 4 [7, 5]; count and write: 6 lápis, 8 bolinhas de gude, 3 petecas, 7 tampinhas. Level 3: Kauã’s notebook: circle what has to be written again and copy the row well: 2 4 6 8 with the 6 mirrored [6]; 5 7 9 with 7 and 9 in one square [7 and 9]; 1 3 5 7 with the 3 mirrored [3]. A 7 with or without the little bar and a 4 open or closed are both right. No sum on this page. |
| K-168 | numbers in play nature and songs norwegian | fi, no | 1 | Números na brincadeira e na natureza (pt1-mat-numeros-10) | Numbers one hears, sees and claps. Level 1: pernas da aranha [8], dedos de uma mão [5], rodas da bicicleta [2], pontas da estrela-do-mar [5], pés da vaca [4]: circle one of three numbers. Level 2: clap and count the parts: SA-PO [2], PE-TE-CA [3], BRI-GA-DEI-RO [4]; the seven days of the week [7]; fingers of two hands [10]. Level 3: the bell rings 3 times, a pause, 3 times [6]; 4 and 4 [8]; 5 and 2 [7]; then find a number in the playground and draw it. |
| G1-987 | quick look this is how i saw the counters | de | 1 | Num piscar de olhos: como você viu o 8? (pt1-mat-numeros-10) | Quadro de dez with counters in two colours, shown three seconds under a sheet. Level 1: 5, 6, 7, 10: write the number and circle how you saw it: «5 e 1», «5 e 2», «5 e 5». Level 2: 8 [5 e 3, or faltam 2 para 10], 9 [5 e 4, or falta 1 para 10], 6 as 3 e 3: two ways are both right, circle yours. Level 3: write how you saw it with the word «e», no plus sign yet: 7 = _ e _ (every pair that makes the number is right), 8, 9; then draw 9 so that a friend sees it at once. |
| K-820 | greater than less than equal to within 20 | nl, en | 1 | É maior, é menor ou é igual? (pt1-mat-numeros-10) | Words only, no signs. Level 1 (to 10): two towers of blocks with their numbers, circle the greater: 7 / 4 [7], 3 / 8 [8], 9 / 6 [9], 5 / 2 [5]; then circle the smaller: 6 / 1 [1], 10 / 7 [7]. Level 2 (to 20): circle the words that fit: 12 «é maior que / é menor que» 9 [maior], 15 … 18 [menor], 11 … 11 [é igual a], 20 … 13 [maior]. Level 3: write a number that fits: «_ é maior que 14» [15 or more], «_ é menor que 10» [0 to 9], «_ é maior que 8 e menor que 10» [9]; Miguel says «9 é maior que 12 porque 9 é maior que 1»: sim / não* and say why (o 12 tem uma dezena). |
| K-089 | my left my right | fr | 1 | A minha direita e a minha esquerda (pt1-mat-onde-esta) | The child looks at its own two hands on the table. Level 1: trace the hand you write with (both are right); a dot of red on the drawn right hand, of blue on the left (both hands drawn from behind, as one sees one’s own). Level 2: a child drawn from behind on a path: what is on its right? árvore* / banco; on its left? banco* / árvore; in front? portão; behind? bola. Level 3: Helena stands facing you: which hand is her right one? she has a bracelet on it: circle [the hand on the LEFT side of the page]; try it with a friend face to face. |
| G1-989 | where is what position words in pictures | fi, de | 1 | Onde está? À direita de quem? (pt1-mat-onde-esta) | A shelf and a room seen from the front. Words: em cima, embaixo, ao lado, entre, em frente, atrás, à direita, à esquerda; right and left are those of the child who looks at the page, the page says so: «do lado da sua mão direita». Level 1: estante with three boards: bola em cima, livros no meio, caixa embaixo; circle where the bola is: em cima* / embaixo; the pipa hangs à direita* / à esquerda of the bola. Level 2: draw as told: «um sol em cima da casa», «uma flor à esquerda da árvore», «um gato entre a casa e a árvore», «uma nuvem à direita do sol»: key with one drawing. Level 3: Davi and Alice sit face to face at a table, a cup lies on Alice’s right: is it on Davi’s right too? sim / não*; so we say it with the name: «à direita da Alice». |
| G1-919 | plan of the classroom french | fr | 1 | A planta da sala: quem senta onde? (pt1-mat-onde-esta) | The room from above: lousa on top, porta at the right below, janelas at the left, mesa da professora beside the lousa, 12 desks in 3 rows of 4 (row 1 next to the lousa). Row 1: Bento, Laura, Enzo, Iara; row 2: Gael, Alice, João, Ayana; row 3: Davi, Helena, Miguel, one empty desk. Children look at the lousa, so right and left on the plan are their own. Level 1: who sits next to the empty desk? [Miguel]; colour the desk of Laura. Level 2: who sits in front of João? [Enzo]; behind Alice? [Helena]; to the right of Gael? [Alice]; «Kauã é novo na turma: escreva K na carteira vazia.» Level 3: «Sento na fila do meio, à esquerda da Ayana.» [João]; «Estou longe da lousa e perto da janela.» [Davi]; draw the way from the door to the desk of Iara. |
| G1-673 | calculating with zero | fi, de | 1 | O zero na adição e na subtração (pt1-mat-mais-menos-10) | Level 1: with a drawn plate: 0 + 6 = [6], 4 − 4 = [0], 5 − 0 = [5], 2 + 0 = [2]; then 0 + 3 [3], 8 − 1 [7], 9 − 7 [2], 8 − 0 [8], 8 − 8 [0]. Level 2: 8 + _ = 8 [0], 4 − _ = 0 [4], _ + 6 = 6 [0], _ − 6 = 0 [6]; circle the conta of the story: «No prato há 6 brigadeiros. As crianças comem todos.» 6 − 0 / 6 − 1 / 6 − 6*; «Na caixa há 7 bolinhas de gude. Ninguém pega nenhuma.» 7 − 7 / 7 − 0* / 7 − 1. Level 3: sim / não: «0 é maior que 1» [não], «6 − 6 e 9 − 9 dão o mesmo resultado» [sim], «Se eu tiro 0, o número fica igual» [sim], «Se eu somo 0, sempre dá 0» [não]; 2 − 2 + 1 [1], 4 + 0 + 5 [9]; write two contas of your own that give 0. |
| G1-960 | number pictures and number stories | de | 1 | Que pergunta eu respondo contando? (pt1-mat-problemas-10) | Picture, two questions read aloud, one of them cannot be answered by counting or calculating. Scenes: 1 a lagoa: 5 patos nadam, 3 estão na grama: «Quantos patos há ao todo?»* [5 + 3 = 8] / «Como se chama o pato marrom?»; 2 a árvore: 7 mangas, caem 2: «Quantas mangas ficam na árvore?»* [7 − 2 = 5] / «Quem vai comer as mangas?»; 3 o pátio: 4 meninas e 6 meninos pulam corda: «Quantas crianças pulam corda?»* [4 + 6 = 10] / «Quem pula mais alto?»; 4 a mesa: 9 copos, 4 estão cheios: «Quantos copos estão vazios?»* [9 − 4 = 5] / «Quem está com sede?». Level 1: scenes 1 and 2, circle the question, the conta is half given (5 + _ = _). Level 2: scenes 3 and 4: circle, write conta and answer. Level 3: picture of 6 galinhas inside the fence and 2 outside: tell your own question, write conta and answer. |
| G1-755 | my day morning to evening | fr, de, nl | 1 | O meu dia em ordem (pt1-mat-calendario) | Times are told in words the child knows and printed as «7 horas»; no clock face. The day of the page, «nesta família»: acordo às 6 horas, entro na escola às 7 horas, merenda às 9 horas e meia (said aloud, printed only «merenda»), almoço ao meio-dia, brinco às 4 horas da tarde, durmo às 8 horas da noite. Level 1: colour the frame: manhã yellow, tarde orange, noite blue: acordo [manhã], brinco [tarde], durmo [noite], almoço [tarde: from meio-dia on]. Level 2: number the six pictures 1 to 6 in the order above. Level 3: «O que faço antes do almoço?» [merenda, or escola: both right, the child says why]; «O que faço depois de brincar?» [durmo]; a child who goes to school in the turno da tarde: circle what changes: a hora da escola* / a hora de dormir; draw two moments of your own day with their hour. |
| G1-085 | many kinds of calendars | fr | 1 | Folhinha, agenda, calendário: para que serve? (pt1-mat-calendario) | Four things with days: folhinha (one leaf for each day, one tears it off), calendário de parede (one leaf a month), agenda (a page for each day to write in), horário da turma (what happens on each day of the week). Level 1: join thing and use: «Que dia é hoje?» folhinha; «O mês inteiro de uma vez» calendário de parede; «Anoto o que não posso esquecer» agenda; «Quando temos Educação Física?» horário da turma. Level 2: which one tells you? a festa junina é daqui a duas semanas [calendário de parede]; amanhã tem Arte? [horário]; devolver o livro na sexta-feira [agenda]; two sentences are right with two answers only if the child says why. Level 3: on a folhinha stands SEXTA-FEIRA, 18 DE JUNHO DE 2027: what does tomorrow’s leaf say? [sábado, 19 de junho de 2027]; and yesterday’s? [quinta-feira, 17 de junho de 2027]. |
| G1-905 | rank and how many before french | fr | 1 | Na fila da quadrilha: quantos vêm antes? (pt1-mat-dezena-20) | The line of the festa junina: nine children with hats, the first on the left, each hat another colour: vermelho, azul, verde, amarelo, roxo, laranja, rosa, marrom, branco. Level 1: place of the green hat [3º], how many before it [2]; of the orange hat [6º], before it [5]. Level 2: «Sou o 6º da fila: antes de mim há _» [5]; «Sou a 10ª» [9]; «Antes de mim há 7: sou o _» [8º]; «Antes de mim há 11» [12º]. Level 3: a string of bandeirinhas repeats azul, amarelo, azul, amarelo …: colour of the 12ª [amarelo], the 17ª [azul], the 20ª [amarelo]; in vermelho, verde, verde, vermelho, verde, verde …: the 7ª [vermelho], the 9ª [verde]. |
| G1-914 | name solids and faces french | fr, fi | 1 | Bloco retangular, esfera, cilindro, cone (pt1-mat-figuras-solidos) | Names of the BNCC: bloco retangular (a caixa), esfera, cilindro, cone; cubo is told as a box with all faces equal. Things: caixa de sapato, bola, lata de milho, casquinha de sorvete, dado. Level 1: circle the name of five drawn solids, one of two, read aloud. Level 2: join thing and solid (dado, cubo; bola, esfera; caixa de sapato, bloco retangular; lata, cilindro; casquinha, cone); which can roll? [esfera, cilindro, cone]. Level 3: riddles read aloud: «Tenho 6 faces iguais, todas quadradas» [cubo]; «Tenho dois círculos e rolo» [cilindro]; «Tenho uma ponta e um círculo» [cone]; «Sou redonda de todos os lados» [esfera]; sort: rola [esfera, cilindro, cone] / não rola [cubo, bloco retangular]. |
| K-822 | flat shapes on solid shapes | fr, fi, nl, en | 1 | Que figura aparece no carimbo? (pt1-mat-figuras-solidos) | One dips a face of a solid in paint and stamps it. Level 1: join solid and stamp: lata [círculo], dado [quadrado], caixa de sapato, big face [retângulo]. Level 2: which stamps can this solid make? caixa de creme dental [retângulo and small quadrado], lata [círculo], casquinha [círculo], telhado de brinquedo (prisma, not named) [triângulo and retângulo]. Level 3: a picture made of stamps, a truck: carroceria retângulo, rodas círculos, cabine quadrado, farol círculo: which solids does one need? [caixa, lata, dado]; which solid leaves no flat stamp? [bola]. |
| G1-916 | build like the model french | fr, fi | 1 | Construo com blocos e copio o modelo (pt1-mat-figuras-solidos) | Wooden blocks and cubes. Level 1: circle the building that is exactly like the model, one of three (one is mirrored, one has a cube more). Level 2: build and count the cubes: tower 4, stair 6, wall 8, gate 5, stair 10; hidden cubes only where one stands on them, and the page says so. Level 3: a tower of three solids told from below to above: bloco retangular, cubo, cone; cubo, cubo, esfera; cilindro, cubo, cone: write 1, 2, 3 in that order; build your own and let a friend tell it. |
| G1-674 | compare ways to add 7 plus 8 | fi, de | 1 | Como você faz 7 + 8? Comparo jeitos (pt1-mat-adicao-20) | Three ways, all right: «chego ao 10», «uso um dobro», «conto a partir do maior». Level 1: chego ao 10: 8 + 6 = 8 + 2 + 4 [14], 7 + 5 = 7 + 3 + 2 [12]; uso um dobro: 8 + 7 = 7 + 7 + 1 [15], 9 + 8 = 8 + 8 + 1 [17]; conto a partir do maior: 9 + 3 [12], 8 + 2 [10]. Level 2: do 9 + 8 [17] and 7 + 6 [13] in two ways; choose your way for 9 + 5 [14], 6 + 7 [13], 9 + 2 [11] (every choice is right, the result is checked). Level 3: three children did 7 + 6: Heitor «7 + 3 = 10, 10 + 3 = 13»; Valentina* «6 + 6 = 12, 12 − 1 = 11»; Bento «a partir do 7 conto mais 6: 13»: who has to look again? [Valentina: 12 + 1 = 13]; then your own way for 9 + 6 [15]. |
| G1-677 | subtraction as difference count up | fi, sv | 1 | A diferença: conto do 8 até o 12 (pt1-mat-subtracao-20) | Level 1: count the hops: from 14 to 16 [2], 16 − 14 = 2; from 10 to 14 [4]; from 7 to 10 [3]; from 8 to 12 [4]. Level 2: first to 10, then on: 13 − 9: 1 + 3 = [4]; 16 − 8: 2 + 6 = [8]; 12 − 7: 3 + 2 = [5]; 15 − 6: 4 + 5 = [9]; 14 − 8: 2 + 4 = [6]. Level 3: which way is quicker, «tiro» or «conto o que falta»? 14 − 2 [tiro, 12], 15 − 12 [conto o que falta, 3], 17 − 16 [conto o que falta, 1], 17 − 2 [tiro, 15]; «A van tem 13 lugares. 7 estão ocupados. Quantos lugares estão livres?» [6]. |
| K-823 | make a picture graph | fi, de, nl, sv, en | 1 | Pergunto à turma: brincadeira preferida (pt1-mat-pesquisa-graficos) | A survey of the class with one question and, at level 3, two. Level 1: read a finished one: 12 crianças; pega-pega 5, amarelinha 3, pular corda 4: how many voted for amarelinha? [3]; which has most? [pega-pega]. Level 2: glue or draw one little face for each answer into three columns (names of the class: free answers); counts of the model to practise: pipa 4, peteca 2, bola 6: draw them; «Quantas crianças responderam?» [12]. Level 3: two things asked at once: o que prefere, and turno or age 6 / 7: table with two rows: 6 anos: bola 3, corda 4; 7 anos: bola 5, corda 2: how many like bola? [8]; how many are 7? [7]; how many children in all? [14]; then ask your own class, at most 30 children, and record it your way. |
| G1-908 | two step problems to 30 french | fr | 1 | Primeiro isto, depois aquilo: duas contas (pt1-mat-problemas-20) | Read aloud; the child draws, writes two contas and the answer. Lay-out: «Primeiro:» _ , «Depois:» _ , «Resposta:» _. Numbers to 30 with counters or on the reta. Level 1: «No balde há 8 flores amarelas e 9 flores brancas. A turma dá 5 flores à merendeira. Quantas flores ficam?» 8 + 9 = [17], 17 − 5 = [12]; «Um trem de brinquedo tem 12 vagões. Tiro 3 e depois coloco 4. Quantos vagões tem agora?» [9, 13]. Level 2: «Laura tem 14 figurinhas. O primo dá 6 para ela. Laura dá 4 para o Enzo. Com quantas figurinhas ela fica?» [20, 16]; «Na cesta há 10 pães. O padeiro coloca 6 e depois mais 3. Quantos pães há agora?» [16, 19]. Level 3: circle the first conta: «Na turma há 10 meninos e 13 meninas. Hoje faltaram 3 crianças. Quantas vieram?» 10 + 13* / 13 − 10 [23, 20]; «A professora tem 20 canetinhas. Dá 5 a um grupo e 6 a outro. Quantas sobram?» 5 + 6* or 20 − 5* (both begin well) [9]. |
| K-164 | compare with a paper strip french | fr | 1 | A tira de papel conta quem é maior (pt1-mat-medidas) | A paper strip goes from one thing to the other when they cannot lie side by side. Level 1: three ribbons that wind in different ways, each beside its unrolled strip: which is the longest? [the middle one]. Level 2: «A estante cabe no canto?» the mark on the strip shows how wide the estante is, the same strip lies in the corner: sim* (strip shorter than the corner), a second one não*, a third «cabe certinho»*. Level 3: porta (altura), janela (largura), lousa (comprimento), each with its mark on one common strip (A nearest the start, B, C): order from the shortest [janela A, porta B, lousa C]; «A porta mede mais que a janela e a lousa mede mais que a porta. O que mede mais, a janela ou a lousa?» [a lousa]. No numbers and no cm. |
| G1-675 | measure with hand span foot and step | de | 1 | Palmos, pés e passos: primeiro estimo (pt1-mat-medidas) | Units: palmo (from the tip of the thumb to the tip of the little finger), pé, passo. Table: «Eu acho que…», «Eu medi…». Level 1: mesa in palmos, caderno in palmos, sala in passos. Level 2: also the door (largura) in pés and the corredor in passos; compare your number for the mesa with a friend’s: is it the same? [not always: hands differ]. Level 3: «O tapete mede 6 pés da professora ou 9 pés da Alice. Quem tem o pé menor?» [Alice]; «Meço o pátio com passos: o número é maior ou menor do que com pés?» [menor]. The results are the child’s own; the key says «depende da sua mão». |
| G1-911 | heavy light balance words french | fr, fi | 1 | A balança mostra qual é mais pesado (pt1-mat-medidas) | Balança de dois pratos: the lower plate holds the heavier thing; no grams. Level 1: circle: «A melancia é mais pesada / mais leve que a laranja» [mais pesada]; martelo / pena [mais pesado], folha de papel / livro [mais leve], two equal limões [têm a mesma massa: say «pesam igual»]. Level 2: two weighings: abacaxi heavier than mamão, mamão heavier than manga: number from the lightest: manga 1, mamão 2, abacaxi 3; then coco heavier than maçã, maçã heavier than morango: morango 1, maçã 2, coco 3. Level 3: 1 pera = 2 limões on the balança, and 1 mamão heavier than 1 pera: sim / não: «O mamão é mais pesado que um limão» [sim], «Dois limões são mais pesados que uma pera» [não], «Um limão é mais leve que uma pera» [sim]. These are the balanças of the page, not facts about fruit. |
| K-885 | which holds more | fr, fi, de, nl, no, sv, en | 1 | Onde cabe mais? (pt1-mat-medidas) | Capacity with copo, xícara, jarra, garrafa, balde; pouring with water or sand first. Level 1: circle where more fits: balde / copo [balde], colher / xícara [xícara], jarra / copinho [jarra], garrafa grande / garrafa pequena [grande]. Level 2: a jarra fills 6 copos, a garrafa 4 copos, a panela 9 copos: order from «cabe menos» to «cabe mais» [garrafa, jarra, panela]; how many copos more in the panela than in the jarra? [3]. Level 3: a tall narrow and a low wide pot are each emptied into equal glasses: 5 and 5: «cabe a mesma quantidade»* / «cabe mais no alto»; «Um balde enche 3 jarras. Cada jarra enche 4 copos.»: how many copos? draw it [12]. |
| G1-921 | compare and make amounts in euros french | fr | 1 | Vale 1 real? Troco moedas e cédulas (pt1-mat-dinheiro) | Value, not number of coins. Level 1: how many make 1 real? coins of 50 centavos [2], of 25 centavos [4], of 10 centavos [10]. Level 2: write the total of each pair, circle the one that is worth more: cédula de 5 reais / 4 moedas de 1 real [5*; 4]; duas cédulas de 2 reais / uma cédula de 5 reais [4; 5*]; uma cédula de 10 reais / três cédulas de 5 reais [10; 15*]; uma cédula de 20 reais / duas de 10 reais [20; 20: vale o mesmo]. Level 3: make 12 reais in two ways [10 + 2; 5 + 5 + 2; 5 + 5 + 1 + 1 …] and 17 reais in two ways [10 + 5 + 2; 10 + 5 + 1 + 1 …]: every right sum counts; which way takes fewer cédulas and moedas? |
| G1-912 | pay in euros french | fr, fi | 1 | Pago certo e confiro o troco (pt1-mat-dinheiro) | Whole reais to R$ 50, cédulas 2, 5, 10, 20, 50, moeda 1 real. Level 1: moeda or cédula? 1 real [moeda], 2 reais [cédula], 50 centavos [moeda], 10 reais [cédula]; how much is it? 5 + 2 [R$ 7], 10 + 5 + 1 [R$ 16], 20 + 10 + 2 [R$ 32]. Level 2: pay with as few as possible (20, 10, 5, 2, 1): R$ 8 [5 + 2 + 1], R$ 14 [10 + 2 + 2], R$ 26 [20 + 5 + 1], R$ 19 [10 + 5 + 2 + 2]. Level 3: o troco, counting on from the price: custa R$ 17, pago com R$ 20 [R$ 3]; R$ 8, com R$ 10 [R$ 2]; R$ 12, com R$ 20 [R$ 8]; R$ 45, com R$ 50 [R$ 5]. |
| G1-671 | shopping to 20 euros pay and change | fi, de | 1 | A barraca de brinquedos: compro e recebo troco (pt1-mat-dinheiro) | Prices invented for the sum, on a table of used toys: pião R$ 4, ioiô R$ 7, bola R$ 8, peteca R$ 9, boneca R$ 12, carrinho R$ 14, gibi R$ 2, dado R$ 1. Level 1: one thing, one cédula: pião, paga com R$ 5 [R$ 1]; bola, com R$ 20 [R$ 12]; ioiô, com R$ 10 [R$ 3]; gibi, com R$ 5 [R$ 3]. Level 2: two things, paga com R$ 20: gibi and peteca [R$ 11, troco R$ 9]; dado and boneca [R$ 13, R$ 7]; pião and bola [R$ 12, R$ 8]. Level 3: is the troco right? sim / não: dado, com R$ 10, troco 5 + 2 + 2 [sim]; carrinho, com R$ 20, troco 5 + 2 [não: R$ 6]; ioiô, com R$ 10, troco 2 + 1 [sim]; «Você tem R$ 20 e escolhe dois brinquedos entre carrinho, peteca, boneca e ioiô.» [boneca e ioiô R$ 19, or peteca e ioiô R$ 16; no other pair]. The word pião is explained: it spins. |
| G1-904 | prepare a collection of tens french | fr | 1 | Contamos até 100: faço grupos de dez (pt1-mat-numeros-100) | A collection of tampinhas, sementes or palitos, put in heaps of ten; the lesson of EF01MA04. Level 1: which heap has 16? one of three (6, 16*, 26); the same for 13 and 25. Level 2: how many groups of 10 and how many soltas? 44 [4 and 4], 65 [6 and 5], 68 [6 and 8], 56 [5 and 6], 42 [4 and 2], 73 [7 and 3], 80 [8 and 0], 100 [10 and 0]. Level 3: complete the collection: há 48, quero 50 [2]; 26, quero 33 [7]; 90, quero 100 [10]; make 34 in another way than 30 + 4 [20 + 14, 10 + 24]; the class counts its own collection, each group of ten in one line: write the number and say it. |
| G1-906 | add nine french | fr | 1 | Somar 9: mais 10, menos 1 (pt1-mat-dezenas-calculo) | Level 1: 24 + 9: 24 + 10 = [34], 34 − 1 = [33]; 35 + 9 [45, 44]; 52 + 9 [62, 61]; 18 + 9 [28, 27], with the piece of the quadro numérico drawn (one down, one to the left). Level 2: 13 + 9 [22], 46 + 9 [55], 71 + 9 [80], 27 + 9 [36], 64 + 9 [73], 88 + 9 [97]. Level 3: _ + 9 = 56 [47]; 29 + _ = 38 [9]; _ + 9 = 65 [56]; «Como eu somo 11?» mais 10, [mais 1]: 24 + 11 [35], 53 + 11 [64]. The box says: Para somar 9, somo 10 e tiro 1. |
| G1-907 | subtract from tens french | fr | 1 | Tiro de uma dezena inteira: 50 − 6 (pt1-mat-dezenas-calculo) | Material dourado drawn: one barra is changed for ten cubinhos. Level 1: 10 − 2 [8], 10 − 5 [5], 10 − 6 [4], 10 − 8 [2]; then 20 − 3 [17], 30 − 5 [25]. Level 2: 60 − 4 [56], 80 − 7 [73], 50 − 6 [44], 40 − 9 [31], 90 − 2 [88], 70 − 8 [62]; the box: «60 − 7: troco uma barra por 10 cubinhos. 60 são 50 e 10. 10 − 7 = 3. Então 60 − 7 = 53.» Level 3: _ − 5 = 25 [30]; 70 − _ = 67 [3]; _ − 6 = 84 [90]; 40 − _ = 37 [3]; «No pote há 50 bolinhas de gude. Kauã dá 8. Quantas ficam?» [42]. |
| G1-898 | sort by property | fi, de, nl, no, sv, en | 2 | Organizo pela forma, pela cor (pt1-com-passos) | Botões and tampinhas: round, square; red, blue, yellow. Level 1: sort eight things by shape: redondos [5], quadrados [3]. Level 2: the same eight by colour: vermelhos [3], azuis [3], amarelos [2]; what is the same in all red ones? [a cor]; what is different? [a forma]. Level 3: two criteria: redondo e azul [2]; the child invents a criterion (furos: 2 or 4) and a friend finds it out; which thing is in the wrong tray? The writer draws the eight things first and counts from them. Read aloud by the adult. |
| G1-920 | robot forward and turn french | fr, fi | 2 | O robô: avance, vire, avance (pt1-com-passos) | Words of the cards in letra de imprensa and with the arrow: AVANCE, VIRE À DIREITA, VIRE À ESQUERDA. An algoritmo is a sequence of steps. First played with a child as robô. Level 1: follow ↑ ↑ ↷ ↑ on squares and mark the end. Level 2: put four mixed cards in order so that the robô reaches the bola; one card too many: cross it out. Level 3: write the program to the bola round one obstacle, at most 7 cards; find the mistake in a friend’s program: ↶ stands where ↷ is needed; every program that arrives is right. |
| K-739 | how do we send a message | fr, fi, da, no, sv | 2 | Como a mensagem chega? (pt1-com-passos) | The same message by many ways: bilhete, carta, telefone, áudio, sinal com a mão, Libras, placa. Level 1: join picture and name read aloud: carta, telefone, placa. Level 2: is it seen or heard? bilhete [vejo], telefone [ouço], placa [vejo], sino do recreio [ouço]; which message can be kept and read again tomorrow? [bilhete, carta]. Level 3: «Festa na escola sábado»: how do you tell it to all families? [bilhete or cartaz]; to a deaf friend? [Libras, bilhete, desenho]; to the class outside in the pátio? [sinal, voz]; the same information as word, as drawing, as a sign: draw the banheiro sign. |
| G1-633 | send a message with light | de, nl, en | 2 | Mensagens com luz: o nosso código (pt1-com-passos) | A lanterna: curto (•) and longo (—). The code is invented by the class and stands on the page: • = SIM, • • = NÃO, — = VENHA, — — = PARE. Level 1: read: • • [NÃO], — [VENHA]. Level 2: write the code for PARE [— —], for SIM, then VENHA [• then —, with a pause]; what happens without the pause? [the friend cannot tell which message]. Level 3: a code for letters: A = •, E = • •, O = • • •; M = —, L = — —: read M A L A [— • — — •: with pauses]; make a code with claps for the same words; why must both know the code? [senão a mensagem não é entendida]. Never shine into eyes. |
| G1-958 | media in my day | fr, fi, de, nl, no, sv | 2 | Tecnologias que ajudam pessoas (pt1-com-passos) | Artefatos computacionais that answer a need: catraca com cartão do ônibus, caixa eletrônico, relógio digital, aparelho auditivo, leitor de código de barras, painel de senha do posto de saúde. Level 1: join thing and place: catraca [ônibus], painel de senha [posto de saúde], leitor [mercado]. Level 2: for one person or for many? aparelho auditivo [uma pessoa], painel de senha [muitas], relógio de pulso digital [uma], semáforo [muitas]. Level 3: how was it done before? senha painel / [chamar pelo nome]; what would help: «A avó não ouve bem» [aparelho auditivo]; draw a machine that would help somebody of your school. Read aloud by the adult. |
| G1-896 | something online feels wrong how to get help | fi, de, nl, no, sv, en | 2 | Algo estranho na tela: peço ajuda (pt1-com-passos) | Level 1: steps in order: paro, não respondo, chamo um adulto [1, 2, 3]. Level 2: X at the best answer: «Um desconhecido no jogo pergunta onde você mora»: não respondo e chamo um adulto* / conto só a rua / mando uma foto; «Aparece uma imagem que assusta»: viro a tela e chamo um adulto* / continuo olhando. Level 3: what do I never write in a game? circle: endereço*, telefone*, nome da escola*, minha cor preferida; a senha is like the key of the house: whom do I tell it? [só o adulto que cuida de mim]; write or draw the name of a grown-up you trust. It is never the child’s fault. For the adult: Disque 100 (its source stands in rdr1/SOURCES.md). |

Workshop pages: G1-512 (Escolho a conta e invento um problema; package 1) · G1-513 (Escolho a conta e invento um problema; package 1) · G1-526 (Escrevo a data de hoje; package 1) · G1-525 (O gráfico dos nossos aniversários; package 1) · G1-483 (O que falta na sequência?; package 1) · G1-471 (Sudoku de figuras; package 1).

### 2º ano (38 lines)

| Type | Page today | Published in | Package | Brazilian lesson | What must be native |
|---|---|---|---|---|---|
| G1-086 | class events on the calendar | fr | 2 | A agenda da nossa turma (pt2-mat-calendario) | Calendar of abril de 2027 (1 April is a quinta-feira, 30 days; the week from domingo to sábado). Events of an invented class with a picture: terça 6 biblioteca, sexta 9 aniversário da Iara, quarta 14 visita ao museu, segunda 12 roda de conversa, quarta 21 não há aula (Tiradentes, feriado nacional), terça 27 feira de ciências. Level 1: «Que dia da semana é 9 de abril?» [sexta-feira]; «O que há no dia 14?» [visita ao museu]; colour the 21. Level 2: «Quantos dias vão de 6 a 9 de abril?» [3]; «Que data é uma semana depois de 14 de abril?» [21 de abril]; «Quantas quintas-feiras tem este abril?» [5: 1, 8, 15, 22, 29]. Level 3: «A feira de ciências é no dia 27. A turma começa a preparar uma semana antes. Em que dia?» [terça-feira, 20 de abril]; «Em que dia da semana começa maio?» [sábado]; write two events of your own class and one question. |
| G2-168 | addition tables both ways french | fr | 2 | A tábua de adição, de ida e de volta (pt2-mat-calculo-mental) | Level 1: from one sum to three: 8 + 6 = 14, so 14 − 8 = [6] and 14 − 6 = [8]; 9 + 4 [13]: 13 − 9 [4], 13 − 4 [9]; 7 + 5 [12]: 12 − 7 [5], 12 − 5 [7]. Level 2: 7 + _ = 13 [6], _ + 7 = 11 [4], 13 = 8 + _ [5], 8 + _ = 16 [8], _ + 8 = 17 [9], 3 + _ = 11 [8], 15 = 7 + _ [8]. Level 3: a piece of the table, rows 6, 7, 8 and columns 5, 7, 9: 11, 13, 15 / 12, 14, 16 / 13, 15, 17 with four of the nine missing; then 14 in six ways: 10 + [4], [9] + 5, 8 + [6], [7] + 7, 20 − [6], 19 − [5]. |
| G2-157 | add 9 19 29 french | fr | 2 | Somo 9, 19 e 29; subtraio 9 (pt2-mat-calculo-mental) | Two steps written each time. Level 1: 34 + 9: 34 + 10 = [44], 44 − 1 = [43]; 52 + 9 [62, 61]; 47 + 19: 47 + 20 = [67], [66]; 25 + 19 [45, 44]. Level 2: 36 + 29 [65], 18 + 29 [47], 63 + 19 [82], 45 + 29 [74]; 54 − 9: 54 − 10 = [44], 44 + 1 = [45]; 71 − 9 [62], 80 − 9 [71], 33 − 9 [24]. Level 3: _ + 19 = 60 [41], 72 − _ = 63 [9], _ − 9 = 48 [57]; Gael: «Para subtrair 9, tiro 10 e tiro mais 1»: sim / não* and the right word [ponho 1 de volta]; 65 − 19 [46]: which two steps? [65 − 20 = 45, 45 + 1 = 46]. |
| G2-635 | compare ways step by step or helper task | de | 2 | O seu jeito e o meu jeito: 47 + 28 (pt2-mat-calculo-mental) | Four children do 47 + 28. Helena: 47 + 20 = 67, 67 + 8 = 75. Miguel: 40 + 20 = 60, 7 + 8 = 15, 60 + 15 = 75. Ayana: 47 + 30 = 77, 77 − 2 = 75. Enzo: 40 + 20 = 60, 7 + 8 = 15, 60 + 5 = 65 (he lost a dezena). Level 1: finish the three right ways (one number missing in each). Level 2: do 36 + 27 [63] in Helena’s and in Miguel’s way: 36 + 20 [56], + 7 [63]; 30 + 20 [50], 6 + 7 [13], [63]. Level 3: which step of Enzo has to be done again? [the third: 60 + 15 = 75]; then 54 + 29 [83] in your own way and one sentence: «Comecei por …». No way is called the best one. |
| G2-843 | the missing number can be anywhere | en | 2 | O que falta: o começo, a mudança ou o fim? (pt2-mat-problemas-100) | A bar with two parts goes with each story; the child writes the numbers in the bar, chooses the conta with the empty box and solves it in its own way. Level 1: «Laura tinha 24 figurinhas. Ganhou algumas e agora tem 40.» 24 + _ = 40* / 24 + 40 = _ [16]; «Havia 35 cadeiras no pátio. Levaram 12.» 35 − 12 = _* / 35 + 12 = _ [23]. Level 2: «No ônibus havia algumas pessoas. Subiram 15 e agora são 42.» _ + 15 = 42 [27]; «Kauã tinha 60 bolinhas de gude. Perdeu algumas e ficou com 38.» 60 − _ = 38 [22]; «De uma caixa tiraram 14 laranjas e ficaram 26.» _ − 14 = 26 [40]. Level 3: the child writes the conta alone: «Na segunda-feira venderam 45 picolés e na terça-feira mais alguns. Ao todo venderam 81.» 45 + _ = 81 [36]; «Eu tinha algumas folhas. Usei 19 e ainda tenho 33.» _ − 19 = 33 [52]; invent a story for _ + 20 = 75 [55]. |
| G2-961 | finding maths questions and making up word problems | fi, de, sv | 2 | O que dá para calcular? Invento a pergunta (pt2-mat-problemas-100) | Level 1: can the question be answered? sim / não: «Na banca há 24 mangas e 20 mamões.» Quantas frutas há ao todo? [sim, 44]; Quanto pesam? [não]; Quantas mangas a mais que mamões? [sim, 4]; Quem colheu? [não]; «Davi contou 7 caminhões no sábado e 2 no domingo.» Quantos contou ao todo? [sim, 9]; De que cor eram? [não]. Level 2: write a question, the conta and the answer: a book of 50 pages, Maria Clara has read 29 [50 − 29 = 21, or your own]; a bus with 20 people, 16 get on [36]; 27 and 21 figurinhas [48 or 6]. Level 3: which fact is missing? «Heitor tem 20 reais. Compra um caderno. Quanto sobra?» [o preço do caderno]; «No ônibus há 25 pessoas. Algumas descem. Quantas ficam?» [quantas descem]; then a story for 35 + 18 [53] and one for 40 − 12 [28]. |
| G2-962 | ways on a plan walking and describing | fr, fi, de | 2 | Sigo o caminho e digo onde cheguei (pt2-mat-caminhos-plantas) | Plan of an invented neighbourhood on squares, letters A to F along the bottom, no numbers: escola, padaria, posto de saúde, praça, biblioteca, ponto de ônibus. Four streets go up, three go across. Words: siga em frente, vire à direita, vire à esquerda, quarteirão, passe em frente a. A small figure with an arrow shows where one looks: right and left are those of the walker. Level 1: finger on the red way: circle where it ends: from the escola two quarteirões ahead, vire à direita, one quarteirão [padaria]. Level 2: which sentence tells the blue way? «Siga em frente um quarteirão, vire à esquerda e siga até a praça.»* / the same with direita; write D or E at three corners of a way [E, D, D]. Level 3: tell the way back from the biblioteca to the escola: the turns change over: there it was D, E, back it is [D, E: in reverse order each turn changes: E becomes D, D becomes E]; write your own way in three sentences. The writer draws the plan first and checks every way on it with the finger. |
| G2-167 | program the robot french | fr, fi, nl | 2 | O robô no quadriculado: siga, escolha, escreva (pt2-mat-caminhos-plantas) | Squares 6 by 6, robot with an eye that shows where it looks. Commands as cards: ↑ avance 1 casa, ↷ vire à direita, ↶ vire à esquerda (a turn stays on the same square). Level 1: follow: ↑ ↑ ↷ ↑ : circle the square where it stands and draw its eye. Level 2: which of two programs brings it to the flor? two cases, one of the programs has a turn the wrong way. Level 3: write the program to the estrela round one wall with at most 8 cards; every program that arrives is right. The key draws one way for each task. |
| G3-998 | layout plans and route plans where is what | de | 2 | A planta de um cômodo e o meu roteiro (pt2-mat-caminhos-plantas) | Level 1: a room from the side and from above: join bed, table, wardrobe, door with their signs on the planta (rectangle, square, long rectangle, quarter circle). Level 2: planta of a school floor: entrada, saída, secretaria, sala do 2º ano, banheiro, pátio: colour entrada green and saída red; «Entro e viro à direita: que lugar vejo primeiro?» [as drawn: secretaria]; which two rooms lie side by side? Level 3: sketch the planta of your classroom: write entrada, saída, and three points of reference (lousa, janela, armário); then draw your roteiro from the door to your place. No address and no real plan of the child’s home is asked for. |
| G2-965 | views who sees what | de | 2 | Visto de cima, de frente, do lado (pt2-mat-caminhos-plantas) | Things seen from three sides: xícara, tesoura, ônibus, chapéu, mesa. Level 1: join thing and its view from above: xícara [circle with a handle], mesa [rectangle], chapéu [two circles]. Level 2: a table with bola, caixa and garrafa in a row; Alice sits in front, Bento at the back: who sees the bola on the right? the picture of each view is given: write the name. Level 3: three blocks (one, two and three cubes high) from in front, from the right, from above: tick which drawing belongs to which side [front 1 2 3 high; right one column 3 high; above three squares in a row]. |
| G2-756 | hundreds 100 to 900 | en | 2 | As centenas: de 100 a 900 (pt2-mat-centenas) | Placas of 100, barras of 10, cubinhos. Level 1: count the placas, write C D U and the number: 2 placas [2 0 0: 200], 5 [500], 3 [300], 7 [700]; join with the words cem, duzentos, trezentos, quatrocentos. Level 2: 10 barras make 1 placa: how many placas? 20 barras [2: 200], 40 barras [4: 400]; write the numbers: quinhentos [500], seiscentos [600], novecentos [900]. Level 3: «Um pacote tem 100 folhas. Quantas folhas há em 6 pacotes?» [600]; 300 + _ = 800 [500]; «Junte 9 placas e 10 barras: que número é?» [1.000: mil]; count from 1.000 back by hundreds. |
| G2-960 | discovery packets calculate continue discover | de | 2 | Contas que se parecem: o que você descobre? (pt2-mat-ate-1000) | Four related contas under one another; calculate, write the next one, X in the box of what you discover. Level 1: 30 + 5, 30 + 15, 30 + 25, 30 + 35 [35, 45, 55, 65; next 30 + 45 = 75]; «O segundo número aumenta 10, o resultado aumenta 10». Level 2: 60 − 8, 60 − 18, 60 − 28, 60 − 38 [52, 42, 32, 22; next 60 − 48 = 12]: «Se tiro 10 a mais, sobram 10 a menos»* / «Se tiro 10 a mais, sobram 10 a mais»; 41 + 19, 42 + 18, 43 + 17, 44 + 16 [all 60; next 45 + 15]. Level 3: 75 − 25, 76 − 26, 77 − 27 [50, 50, 50]: explain; find the one that does not fit: 25 + 5, 35 + 5, 46 + 5*, 55 + 5 [45 + 5]; make a packet of your own whose results are all 90. |
| G2-164 | solids faces vertices edges french | fr | 2 | Cubo, bloco retangular e pirâmide: conto as faces (pt2-mat-figuras-solidos) | Names as in EF02MA14: cubo, bloco retangular, pirâmide, cone, cilindro, esfera. Words face, vértice; aresta may be shown but is asked only at level 3. Level 1: write the number of faces: cubo [6], bloco retangular [6], pirâmide with a square base [5]; which face shape? cubo [quadrado], pirâmide [triângulos e um quadrado]. Level 2: table with three rows, vértices: cubo [8], bloco retangular [8], pirâmide de base quadrada [5]; who am I? «Tenho 5 faces» [pirâmide]; «Tenho uma face plana e uma ponta» [cone]; «Tenho dois círculos» [cilindro]; «Não tenho face plana» [esfera]. Level 3: arestas counted on a model of palitos: cubo [12], pirâmide [8]; Bento has 10 palitos and 8 bolinhas de massinha for a cubo: what is missing? [2 palitos]. |
| G2-964 | drawing shapes and patterns on squared paper | fi, de | 2 | Desenho figuras no papel quadriculado (pt2-mat-figuras-solidos) | Lengths in quadradinhos. Level 1: copy a triangle (4 and 3 quadradinhos along the lines), a rectangle 7 by 4, a square of 4; name them. Level 2: draw a rectangle of 8 by 3, a square of side 5, the same square standing on a corner; write lados and vértices beside each. Level 3: two different rectangles with 18 quadradinhos inside [9 by 2, 6 by 3 or 18 by 1]; three vertices of a rectangle are given (5 and 3 quadradinhos): find the fourth; sim / não: «Todo retângulo é um quadrado» [não], «Um quadrado tem 4 lados iguais» [sim]. |
| G2-844 | shapes from clues | en | 2 | Quem sou eu? Pistas de lados e vértices (pt2-mat-figuras-solidos) | Only círculo, quadrado, retângulo, triângulo and, as «figura de 5 lados», «de 6 lados», without the names pentágono, hexágono. Level 1: clue read aloud, circle one of three: «Tenho 3 lados» [triângulo]; «Tenho 4 lados iguais» [quadrado]; «Não tenho lados» [círculo]; the figures lie turned. Level 2: join name and figure (two each, one of them turned) and fill: triângulo 3 lados and 3 vértices, quadrado 4 and 4, retângulo 4 and 4, círculo 0 and 0. Level 3: draw on dot paper a figure with 5 vértices; one with two long and two short sides; «Tenho mais lados que um retângulo e menos que uma figura de 6 lados» [figura de 5 lados]; what have quadrado and retângulo in common? write one thing [4 lados; 4 vértices; 4 cantos retos]. |
| G1-923 | column addition with a carry french | fr | 2 | Onde escrevo o «vai um»? (pt2-mat-adicao-armada) | Table D U, + at the left, the small 1 ABOVE the column of the D. Level 1: the steps in words: 45 + 37: 5 U + 7 U = [12] U: escrevo [2] e vai [1]; 1 + 4 + 3 = [8] D: 82; the same for 28 + 34 [62] and 56 + 26 [82]. Level 2: first say if a dezena is formed (sim / não), then add: 27 + 33 [sim, 60], 76 + 6 [sim, 82], 56 + 37 [sim, 93], 42 + 35 [não, 77], 46 + 25 [sim, 71], 63 + 24 [não, 87]. Level 3: V / F: 48 + 35 = 73 [F: 83], 39 + 26 = 65 [V], 57 + 8 = 65 [V]; what was forgotten in 48 + 35 = 73? [o vai um]; the place is wrong: 52 + 7 with the 7 under the 5 = 122: write it well [59]; three numbers: 14 + 8 + 32 [54], 13 + 16 + 25 [54]. |
| G2-842 | story problems within 1000 | en | 2 | Problemas de juntar e acrescentar (pt2-mat-adicao-armada) | Addends of two digits; sums may reach the hundreds (74 + 43 = 117). Any way of calculating is right, the conta armada is one of them. Level 1: one step, table D U given: «Na biblioteca da sala há 38 livros de contos e 25 livros de animais. Quantos livros há?» [63]; «Um ônibus leva 47 pessoas e o outro 35.» [82]. Level 2: with the C: «Na festa venderam 64 espetinhos de fruta e 53 copos de suco. Quantos itens venderam?» [117]; «A escola tem 85 alunas e 78 alunos.» [163]. Level 3: a number too many: «Valentina juntou 46 tampinhas em maio e 39 em junho. A irmã de 9 anos juntou 28. Quantas tampinhas Valentina juntou?» [85; not needed: 9 and 28]; two sums: 58 + 27 + 36 [121]; write a story for 49 + 34 [83]. |
| G1-922 | equal groups word problems french | fr | 2 | Problemas de grupos iguais (pt2-mat-multiplicacao) | Factors 2, 3, 4, 5. Level 1: 2 pratos com 4 biscoitos: 4 + 4 = [8], 2 × 4 = [8]; 4 saquinhos com 5 bolinhas de gude [20]; 3 caixas com 5 lápis [15]. Level 2: «Um triciclo tem 3 rodas. Quantas rodas têm 7 triciclos?» 7 × 3 [21]; «Em cada mesa há 4 copos. São 5 mesas.» [20]; «Uma mão tem 5 dedos. Quantos dedos há em 6 mãos?» [30]. Level 3: which conta fits «A turma planta 4 fileiras com 5 pés de alface»? 4 × 5* / 4 + 5 / 5 + 5 [20]; «Há 12 rodas de bicicleta. Quantas bicicletas são?» [6]: draw it; write a problem for 3 × 8 [24]. |
| G2-146 | plus minus times or divide finnish | fi | 2 | Somo, subtraio, multiplico ou reparto? (pt2-mat-multiplicacao) | Four pictures of choice: +, −, ×, «repartir» (heaps of the same size; no sign ÷). Level 1: read, circle, calculate: «Na estante há 7 jogos e na mesa há 6. Quantos jogos há?» + [13]; «Na forma há 5 fileiras com 5 brigadeiros.» × [25]; «Bento compra 4 pacotes com 4 figurinhas cada um.» × [16]; «Tenho 14 morangos e como 5.» − [9]. Level 2: «João tem 13 figurinhas. Alice dá 6 para ele.» + [19]; «Há 30 ingressos. Vendem 8. Quantos restam?» − [22]; «12 morangos para 3 crianças, a mesma quantidade para cada uma.» repartir [4]; «Cada mesa tem 4 pernas. Quantas pernas têm 5 mesas?» × [20]. Level 3: «Iara junta 17 conchas, Davi junta 13. Quantas conchas Davi tem a menos?» − [4]; «Uma fita de 24 palmos é cortada em pedaços de 4 palmos.» repartir (fazer grupos) [6 pedaços]; two contas: «Compro 3 sucos de 8 reais e pago com 50 reais. Qual é o troco?» [R$ 24, R$ 26]. |
| G3-185 | double and halve two digit numbers norwegian | no | 2 | Dobro e metade de números maiores (pt2-mat-dobro-metade) | Doubles to 100 by parts. Level 1: with barras and cubinhos: dobro de 23: 20 + 20 = [40], 3 + 3 = [6], [46]; dobro de 34 [68]; metade de 48: half of 40 [20], half of 8 [4], [24]; metade de 66 [33]. Level 2: with a change: dobro de 27 [54], de 35 [70], de 48 [96]; metade de 30 [15], de 52 [26], de 70 [35]. Level 3: «O dobro de um número é 90.» [45]; «A metade de um número é 18.» [36]; «Um pacote de feijão tem 1 quilo. Comprei o dobro e usei a metade. Quanto sobrou?» [1 quilo]; double again and again from 3: 3, 6, 12, 24, _ , _ [48, 96]. |
| G2-939 | hand span foot ruler why do we measure in centimetres | de | 2 | Por que medimos em centímetros? (pt2-mat-comprimento) | Level 1: table: mesa: Miguel 7 palmos, Helena 8, professora 6: who has the longest palmo? [professora]; who the shortest? [Helena]; why three numbers for one table? [as mãos são diferentes]. Level 2: good or bad? circle: «Levo a minha mão sempre comigo» [ajuda]; «Cada um acha um número diferente» [atrapalha]; «Com a régua todos acham o mesmo número» [ajuda]; read on the drawn régua: a clip [3 cm], a borracha [4 cm], a caneta [14 cm]. Level 3: a line that begins at 2 on the régua and ends at 9: how long? [7 cm]; Enzo began at 1 and read 6 cm for a line of 5 cm: what went wrong? [começou no 1 em vez de no 0]; what do you measure with palmos in a game, and what with a régua? |
| G3-638 | millimetres measure and draw exactly | fi, de | 2 | O milímetro: os risquinhos da régua (pt2-mat-comprimento) | 1 cm = 10 mm, shown large. Level 1: how many small spaces lie between 0 and 1? [10]; read: end at the 3rd small stroke after 2 cm [2 cm e 3 mm]; at the middle stroke after 4 [4 cm e 5 mm]. Level 2: measure four lines to the mm: 3 cm e 5 mm, 6 cm, 4 cm e 2 mm, 5 cm e 8 mm (drawn with these true lengths, printed 1:1); order from the shortest. Level 3: draw lines of 7 cm, 2 cm e 5 mm, 5 cm e 6 mm from the dot; which is longer, 48 mm or 5 cm? [5 cm: 50 mm]; what is about 1 mm thick? [a unha, a cartolina: general size, no measured value]. The page has the line «Imprima em tamanho real». |
| G2-637 | metres and centimetres | fi, sv | 2 | Metro ou centímetro? Primeiro estimo (pt2-mat-comprimento) | Reference things in a box: palmo of a child about 15 cm, a big step of an adult about 1 m, a door about 2 m high (rounded sizes, SOURCES.md). Level 1: m or cm? altura da porta [m], lápis [cm], comprimento da sala [m], borracha [cm]. Level 2: which is right, about? caderno 28 cm* / 28 m; quadra da escola 20 m* / 20 cm; colher 18 cm* / 2 m; porta 2 m* / 20 m; then estimate and measure three things of your own table. Level 3: 1 m = [100] cm; 2 m = [200] cm; 1 m e 20 cm = [120] cm; Kauã mede 1 m e 24 cm, Bento 119 cm: who is taller? [Kauã], by how much? [5 cm]. |
| G2-632 | kilograms weigh and compare | fi, sv | 2 | O quilo: mais ou menos que 1 kg? (pt2-mat-massa-capacidade) | Say «pesa», write massa in the title for the teacher. Level 1: circle the things that weigh more than 1 kg: melancia*, tijolo*, folha, maçã, saco de 5 kg de arroz*, lápis. Level 2: read a balança with the marks 0 to 10 kg: melancia [8 kg], saco de arroz [5 kg], abacaxi [2 kg], mochila [3 kg]; how much more has the melancia than the abacaxi? [6 kg]. Level 3: two pratos: left a saco of 5 kg, right 2 kg and 2 kg: what is missing? [1 kg]; «O elevador da obra leva 60 kg. Dá para levar 7 sacos de 10 kg?» [não: 70 kg]; put in order 3 kg, 900 g, 1 kg [900 g, 1 kg, 3 kg]. |
| G2-161 | gram and kilogram weigh french | fr | 2 | O grama: coisas leves na balança (pt2-mat-massa-capacidade) | 1 kg = 1.000 g. Packages of real sizes: café 500 g, macarrão 500 g, biscoito 200 g, sal 1 kg, margarina 250 g (sizes of the Procon-SP list, SOURCES.md; sal is the usual size). Level 1: read the package and join: café [500 g], biscoito [200 g], sal [1 kg]; which is lightest? [biscoito]. Level 2: how many packages of 500 g make 1 kg? [2]; of 200 g make 1 kg? [5]; of 250 g? [4]; g or kg? uma borracha [g], um cachorro grande [kg], uma carta [g]. Level 3: the balança is level: left 1 kg, right macarrão 500 g and biscoito 200 g and … [300 g]; Iara carries café, macarrão and sal: how much? [2 kg, or 2.000 g]; order: 750 g, 1 kg, 200 g, 1 kg e 500 g. |
| G2-631 | pay with bills and get change | fi, sv | 2 | Qual cédula basta? Cédulas de 2 a 200 reais (pt2-mat-dinheiro) | Cédulas in use: 2, 5, 10, 20, 50, 100, 200 reais. Price list «preços arredondados», near the averages of the Procon-SP list of October 2026 (SOURCES.md): arroz 5 kg R$ 22, feijão 1 kg R$ 8, café 500 g R$ 24, 12 ovos R$ 10; and a toy, preço inventado: jogo de tabuleiro R$ 95. Level 1: which single cédula is enough and is the smallest? feijão [10], arroz [50], ovos [10], jogo [100]. Level 2: troco: 50 − 22 [R$ 28], 50 − 24 [R$ 26], 10 − 8 [R$ 2], 100 − 95 [R$ 5]; which cédulas and moedas make R$ 26 with few pieces? [20 + 5 + 1]. Level 3: two things: arroz e feijão, paga com R$ 50 [R$ 30, troco R$ 20]; café e ovos, com R$ 50 [R$ 34, R$ 16]; «Você pagou com R$ 50 e recebeu R$ 12 de troco. Quanto gastou?» [R$ 38]; how many cédulas of 50 reais are worth one of 200? [4]. |
| G2-848 | saving deposits and withdrawals | en | 2 | Meu cofrinho: guardo e tiro (pt2-mat-dinheiro) | Table: Semana, Guardo, Tiro, Tenho. Level 1: R$ 5 each week: 5, 10, _, 20, _ [15, 25]; R$ 10 each week from R$ 20: [30, 40, 50]. Level 2: Valentina: week 1 guarda R$ 15; week 2 R$ 20 [35]; week 3 tira R$ 10 [25]; week 4 guarda R$ 25 [50]; «Em que semana ela tem R$ 50?» [4]. Level 3: goal: a quebra-cabeça of R$ 64 (preço inventado): guarda R$ 8 por semana: how many weeks? [8]; Arthur has R$ 40, saves R$ 6 a week: after how many weeks is it enough? [4: 40 + 24 = 64]; he takes out R$ 6 once: one week more [5]. Nothing about the money of the child’s family. |
| G2-940 | table and chart technical words and own questions | fr, fi, de | 2 | A tabela: linha, coluna e a minha pergunta (pt2-mat-graficos-pesquisa) | Table of double entry and a column chart. Table «Frutas no recreio»: columns 2º A, 2º B, 2º C; rows laranja 14, 5, 13; banana 3, 4, 10; maçã 6, 8, 2. Level 1: colour the linha «laranja» and the coluna «2º B»; how many maçãs in 2º C? [2]; bananas in 2º C? [10]; laranjas in 2º A? [14]; how many fruits in 2º B? [17]. Level 2: column chart «Livros emprestados», one square = 1: segunda 5, terça 2, quarta 7, quinta 8, sexta 4: which day most? [quinta-feira]; how many more on segunda than on terça? [3]; in the whole week? [26]; write your own question. Level 3: table «Barraca da festa», columns sexta, sábado; rows bolo 13, 12; suco 14, 6; milho 18, 11: «Resposta: 25 pedaços de bolo. Qual é a pergunta?» [Quantos pedaços de bolo foram vendidos nos dois dias?]; how many more things on sexta than on sábado? 45 − 29 = [16]. |
| G2-847 | what the graph tells us | en | 2 | O gráfico diz isso? (pt2-mat-graficos-pesquisa) | Column chart «Brincadeira preferida do 2º B», one square = 1 child: pega-pega 8, esconde-esconde 6, amarelinha 3, futebol 7. Level 1: which most? [pega-pega]; how many like amarelinha? [3]; how many children answered? [24]. Level 2: does the graph say it? sim / não: «Mais crianças preferem futebol que esconde-esconde» [sim]; «As crianças gostam de futebol porque correm» [não]; «Pega-pega tem 2 votos a mais que futebol» [não: 1]; «24 crianças responderam» [sim]. Level 3: draw the same data as a bar that lies (gráfico de barras); tomorrow they play one game: which would you propose and why? [with the data: pega-pega]; write one sentence that the graph says and one that it does not say. |
| G2-971 | table and bar chart words questions survey | fi, de | 2 | Pesquiso, organizo, conto o que descobri (pt2-mat-graficos-pesquisa) | EF02MA23: up to 30 children, up to three things asked; list, table, column chart. Level 1: «Como você vem para a escola?» tallies a pé 7, bicicleta 4, ônibus 5, carro 3, moto 2: write the numbers, which most? [a pé], how many children? [21]. Level 2: «Que suco você prefere?» laranja 8, uva 4, abacaxi 2, manga 7: fill the table from the list, draw the columns; how many votes? [21]; how many more laranja than uva? [4]. Level 3: three questions at once: suco, dia da semana, brincadeira preferidos: a list with one line for each child, a table for each question, one column chart; ask at least ten friends; two sentences «O gráfico mostra que …», «O gráfico não mostra …». No question about home, money, body or religion. |
| K-138 | how long does it take dutch | fr, fi, nl | 2 | Rápido ou demorado? Segundos, minutos, horas (pt2-mat-tempo-acaso) | Level 1: which takes longer? circle: calçar o sapato / tomar banho [banho]; bater uma palma / escovar os dentes [escovar]; o recreio / a noite de sono [sono]. Level 2: segundos, minutos or horas? espirrar [segundos], almoçar [minutos], dormir à noite [horas], pular corda dez vezes [segundos], uma viagem de ônibus até outra cidade [horas]. Level 3: count with a slow «mil e um, mil e dois»: how many claps, how many letters of your name in 10 seconds? write your numbers; order: piscar o olho, cantar Parabéns, um filme, um dia [so]; 1 hora = [60] minutos, 1 minuto = [60] segundos. |
| G2-943 | trousers t shirts ice cream cups finding all combinations | fi, de, sv | 2 | Suco e lanche: acho todos os jeitos (pt2-rac-tentativas) | Level 1: 3 sucos (caju, manga, uva) and 2 lanches (tapioca, sanduíche): colour or join all the different lanches [6]. Level 2: with letters: sucos C, M, U and frutas B (banana), G (goiaba), L (laranja) in a table [9: CB CG CL MB MG ML UB UG UL]; two different colours out of 4 (vermelho V, azul A, preto P, branco B) for a pipa, the order does not matter [VA VP VB AP AB PB: 6]; which pair is missing in CB, CG, MB, UB, UG (frutas B and G only)? [MG]. Level 3: 2 bonés, 3 camisetas, 2 bermudas [2 × 3 × 2 = 12]; 4 sucos and 5 lanches [20]; one lanche more: how many more? [4]. |
| G2-002 | guess and check | fi, sv | 2 | Tento, confiro, corrijo (pt2-rac-tentativas) | Table «Tentativa», «Total», «Deu certo?»; one row is given, rows may stay empty. Level 1: «Valentina e Bento têm juntos 14 figurinhas. Valentina tem 2 a mais.» first try 5 and 7 = 12, faltam [6 e 8]; «Duas caixas têm 18 bolas de gude. A caixa grande tem 8 a mais.» first try 6 and 14 = 20, passou [5 e 13]. Level 2: galinhas e vacas: 7 animais, 20 patas [4 galinhas e 3 vacas]; cédulas de R$ 2 e de R$ 5: 6 cédulas, R$ 21 [3 e 3]. Level 3: two numbers: together 11, one 5 greater than the other [3 e 8]; «Uma pipa e um pião custam juntos 30 reais (preço inventado). A pipa custa 10 reais a mais.» [pião R$ 10, pipa R$ 20]; three numbers in a row add up to 24 [7, 8, 9]. |
| G2-853 | models of land and water | en | 2 | O modelo mostra o quê? (pt2-com-programas) | A model shows some things and leaves others out: globo terrestre, maquete of a river with a hill, carrinho de brinquedo, planta da sala. Level 1: join thing and model: ônibus / carrinho, Terra / globo, sala / planta. Level 2: what does it show? carrinho: rodas e portas [sim], anda com motor [não], tamanho real [não]; globo: forma redonda da Terra [sim], onde há água e terra [sim], ruas [não]. Level 3: two models of a tree: a drawing with raiz, caule, folhas and one of massinha: what do both show? [caule and folhas, and only the drawing the raiz: as drawn]; which attribute may not be missing in a model of a bicicleta: duas rodas* / cor vermelha / um nome; make a model from boxes and say what it does not show. |
| G3-197 | block program with repeat finnish | fi | 2 | Repita 3 vezes: programas mais curtos (pt2-com-programas) | Card «REPITA _ VEZES [ … ]». A dance: palma, palma, pulo. Level 1: do it: REPITA 3 VEZES [palma, pulo]: how many palmas? [3], pulos? [3]; write it long. Level 2: make it short: avance, avance, avance, avance = REPITA [4] VEZES [avance]; palma, palma, pulo, palma, palma, pulo = REPITA [2] VEZES [palma, palma, pulo]; robô on squares: REPITA 3 VEZES [avance 1, vire à direita]: how many squares does it walk? [3]. Level 3: a square way: REPITA [4] VEZES [avance 2, vire à direita] comes back to the start; an imprecise instruction: «Ande um pouco e vire»: why does the robô stop? [não diz quantos passos nem para que lado]: write it well; find the card that is not needed in REPITA 2 VEZES [avance, vire à direita, vire à esquerda, avance] [vire à direita and vire à esquerda together change nothing]. |
| G3-209 | input processing output how a machine works | fi, de, no, sv | 2 | O que a máquina recebe e o que ela devolve (pt2-com-programas) | Entrada → máquina → saída; each machine has its own instructions. Level 1: liquidificador: banana e leite [entrada], vitamina [saída]; máquina de lavar: roupa suja, água e sabão [entrada], roupa limpa [saída]; calculadora: 2 + 3 [entrada], 5 [saída]. Level 2: a máquina de suco with buttons: 1 caju, 2 uva; copo pequeno P, grande G: 2 G [uva, copo grande]; 1 P [caju, copo pequeno]; what must one press for caju grande? [1 G]. Level 3: can the máquina de lavar make suco? [não: executa outras instruções]; machine «+ 5»: 7 [12], 20 [25], [9] → 14; machine «dobro»: 6 [12], [8] → 16; invent a machine with a rule for a friend. |
| G3-222 | things run by a program | fr, fi, nl, no, sv | 2 | Hardware e software: a parte que toco e o programa (pt2-com-programas) | hardware: a parte que eu posso tocar; software: o programa, as instruções. Level 1: sort: teclado, tela, mouse, fone [hardware]; jogo de desenhar, calculadora do tablet, programa de escrever [software]. Level 2: is it run by a program? semáforo [sim], máquina de lavar [sim], catraca do ônibus [sim], tesoura [não], bicicleta [não], painel do posto de saúde [sim]; at home, at school, in the street: one of each. Level 3: number the steps of the máquina de lavar: encher de água, lavar, tirar a água, centrifugar [1 to 4]; the tablet has a tela but no program: does it do something? [não]; the program is new, the tablet is the same: what changed? [o software]. |
| G2-816 | online safety unsafe requests and asking an adult | fi, de, nl, no, sv, en | 2 | Este pedido é seguro? (pt2-com-programas) | Level 1: seguro / não seguro: «Me diga a sua senha» [não seguro]; «Qual é a sua cor preferida?» in the class chat with the professora [seguro]; «Mande uma foto sua» from a stranger [não seguro]. Level 2: care for the device and for me: água perto do computador [não], pedir ajuda antes de baixar um jogo [sim], clicar em «Você ganhou um prêmio!» [não]; what do I do? paro, não clico, chamo um adulto [1, 2, 3]. Level 3: a good senha: 1234 / meu nome / three words that only I and my adult know*; the friend asks for my senha: what do I say? [«A senha é só minha.»]; a game asks for my address: whom do I ask? [um adulto de confiança]; write one rule for the class poster. No real senha is written on the page. |

Workshop pages: G1-453 (O sinal =: os dois lados valem o mesmo; package 2) · G1-440 (Os amigos do 100; package 2) · G2-491 (De 101 a 999 por extenso; package 2) · G2-394 (Digo a sequência de 1 em 1 até 1.000; package 2) · G2-399 (Qual ordem decide?; package 2) · G2-398 (Ordeno números e formo o maior; package 2) · G2-405 (Quem sou eu? Charadas com números; package 2) · G1-489 (Que figura dá para montar com estas peças?; package 2) · G2-471 (O menor número de moedas; package 2).

### 3º ano (47 lines)

| Type | Page today | Published in | Package | Brazilian lesson | What must be native |
|---|---|---|---|---|---|
| G3-283 | numbers to 1000 reading writing and representing | fi, de | 3 | Leio e escrevo números até 1.000 (pt3-mat-numeros-1000) | Level 1: blocks to digits: 253 [2 C 5 D 3 U], 609 [6, 0, 9], 480 [4, 8, 0]; words to digits, one of three: seiscentos e quarenta e nove 694 / 649* / 469; novecentos e quinze 915* / 950 / 519; setecentos e dois 720 / 702* / 772. Level 2: write in digits: quinhentos e trinta e seis [536], quatrocentos e nove [409], setecentos e doze [712], novecentos e sessenta [960]; 387 = [300 + 80 + 7], 805 = [800 + 5]; arrows on a line 0 to 1.000 in steps of 50: [250], [450], [700], [950]. Level 3: in words 516 [quinhentos e dezesseis], 731 [setecentos e trinta e um]; cards 4, 8, 1: greatest [841], smallest [148]; cards 7, 0, 3: greatest [730], smallest [307]; charada: «Tenho 9 centenas, 5 dezenas e 2 unidades» [952]. |
| G3-282 | a thousand 10 hundreds 100 tens 1000 ones | fi, de | 3 | 1.000 são 10 centenas, ou 100 dezenas (pt3-mat-numeros-1000) | Level 1: placas of 100: 3 [300], 6 [600], 10 [1.000]; complete to 1.000: 700 + [300], 400 + [600], 850 + [150]. Level 2: how many dezenas? 640 [64], 800 [80], 370 [37]; 60 dezenas [600], 52 dezenas [520]; which is more: 7 centenas / 73 dezenas*; 4 centenas* / 39 dezenas. Level 3: 993 + [7], 480 + [520], 275 + [725] = 1.000; «A festa recebeu 1.000 copos em pacotes de 10. Abriram 65 pacotes. Quantos pacotes estão fechados?» [35], how many copos? [350]; V / F: «1.000 são 99 dezenas e 10 unidades» [V]. |
| G3-633 | calculate with hundreds and tens | fi, de | 3 | Somo e subtraio centenas e dezenas de cabeça (pt3-mat-numeros-1000) | Level 1: 6 + 3 [9], 60 + 30 [90], 600 + 300 [900]; 8 − 5 [3], 80 − 50 [30], 800 − 500 [300]; 500 + 20 [520], 740 − 40 [700]. Level 2: does the C or the D change? 420 + 200 [620], 420 + 50 [470]; 560 − 30 [530], 560 − 300 [260]; through the hundred: 90 + 40 = 90 + [10] + [30] = [130]; 370 + 60 = 370 + [30] + [30] = [430]. Level 3: 310 + [280] = 590; [760] − 350 = 410; 640 − [210] = 430; Alice’s way: 290 + 340 = 300 + 330 [630]; do 480 + 260 in her way [500 + 240 = 740]; your way for 710 − 290 [420]. |
| G3-291 | written addition explaining every step | fi, de | 3 | Explico cada passo e acho o erro (pt3-mat-adicao) | Level 1: complete: 347 + 226: 7 U + 6 U = [13] U: escrevo [3], vai [1]; 1 + 4 + 2 = [7] D; 3 + 2 = [5] C: [573]; 582 + 264: 2 + 4 = [6]; 8 + 6 = [14] D: escrevo [4], vai [1]; 1 + 5 + 2 = [8]: [846]; then alone 429 + 353 [782], 285 + 172 [457]. Level 2: V / F, correct the wrong ones: 248 + 427 = 675 [V]; 486 + 261 = 647 [F: 747]; 159 + 326 = 475 [F: 485]; what went wrong in 326 + 42 = 746? «esqueceu o vai um» / «somou errado as unidades» / «armou a conta com os algarismos fora do lugar»* [368]. Level 3: missing digits: 3_8 + 24_ = 585 [3 and 7: 338 + 247]; 29_ + _15 = 709 [4 and 4: 294 + 415]; explain in one sentence Arthur’s mistake: 368 + 217 = 575 [esqueceu a dezena do vai um: 585]. |
| G3-648 | is the answer reasonable | sv | 3 | Este resultado é possível? (pt3-mat-adicao) | Level 1: estimate with centenas, circle possível / impossível: 398 + 204 = 602 [possível, about 600]; 512 + 189 = 901 [impossível, about 700]; 97 + 305 = 402 [possível, about 400]. Level 2: circle the likely result: 287 + 412: 499 / 699* / 899; 605 − 198: 407* / 307 / 803; 149 + 152: 201 / 301* / 401. Level 3: «No museu entraram 218 pessoas no sábado e 395 no domingo. O cartaz diz: 513 visitantes.» Can it be right? [não: about 600; exactly 613]; «Na escola há 291 alunos de manhã e 304 à tarde. São mais de 700?» [não: about 600]; write what you do when a result is not possible [refaço a conta]. |
| G3-634 | subtract in steps take away or count up | de | 3 | Tiro ou completo? Dois caminhos na reta (pt3-mat-subtracao) | EF03MA04: to the right one adds, to the left one subtracts. Level 1: tiro: 368 − 120: 268, [248]; 475 − 230: 275, [245]; completo: 302 − 298: from 298 to 302 [4]; 501 − 495 [6]. Level 2: choose: 634 − 210 [424, tiro], 703 − 697 [6, completo], 820 − 795 [25, completo], 956 − 340 [616, tiro]; draw the jumps on the empty line. Level 3: both ways: 412 − 385: 412 − 300 − 80 − 5 [27]; from 385: 15 + 12 [27]; put in order on a line: 412, 385, 398, 401 [385, 398, 401, 412]; write a subtraction for which «completo» is quick [two near numbers]. |
| G3-292 | checking with the inverse calculation and an estimate | fi, de, no | 3 | Confiro com a operação contrária (pt3-mat-subtracao) | Level 1: 640 − 320 = [320], conferência 320 + 320 = [640]; 580 − 230 [350], 350 + 230 = [580]; which sum checks 560 − 210 = 350? 350 + 210 = 560* / 560 + 210 = 770 / 350 − 210 = 140. Level 2: V / F by checking: 432 − 158 = 274 [V]; 705 − 246 = 469 [F: 459]; 361 − 125 = 246 [F: 236]. Level 3: [612] − 238 = 374; 540 − [165] = 375; «Um livro tem 320 páginas. Gael leu 145 e diz que faltam 185.» right? [não: 175]; why does the sum check the subtraction? [juntando o que tirei com o que sobrou, volto ao total]. |
| G3-992 | which facts do you need word problems and estimation questions | de | 3 | De quais dados eu preciso? (pt3-mat-problemas) | Level 1: underline the fact that is not needed: «A biblioteca tem 245 livros de contos e 128 de ciências. Ela abre às 8 horas. Quantos livros são?» [abre às 8 horas; 373]; «Davi mede 128 cm. Ele tem 85 bolas de gude e perde 27. Com quantas fica?» [128 cm; 58]. Level 2: X at the missing fact, then use it: «Um caderno custa 18 reais. Quanto Laura recebe de troco?» X com quanto ela paga* / a cor do caderno; she pays with 50 reais [R$ 32]; «No trem há 316 pessoas. Algumas descem.» X quantas descem* / para onde vai o trem; 149 descem [167]. Level 3: one text, three questions: «Na corrida da escola correm 432 pessoas: 218 mulheres; os outros são homens. 397 chegam ao fim.» men? [214]; how many did not finish? [35]; how many women finished? [não dá para saber]; write a question that can be answered. |
| G3-175 | add subtract problems to 10000 french | fr | 3 | Desenho um esquema de barras (pt3-mat-problemas) | Level 1: bars given: «Na colheita juntaram 385 kg de laranja e 240 kg de limão.» [625 kg]; «A trilha azul tem 640 m. A trilha verde tem 215 m a mais.» [855 m]. Level 2: draw the bars: «O livro grande tem 350 páginas, 180 a mais que o pequeno. Quantas páginas tem o pequeno?» [170]; «Na escola da manhã há 482 alunos e na da tarde 317. Quantos a mais há de manhã?» [165]. Level 3: + or −? «No sábado vieram 356 visitantes, 128 a menos que no domingo. Quantos vieram no domingo?» + [484]; «Hoje venderam 270 ingressos, 95 a mais que ontem. Quantos ontem?» − [175]; invent a problem for the bar 400 = 160 + ? [240]. |
| G3-290 | inventing word problems for a calculation and a table | fi, de, sv | 3 | Invento problemas com uma tabela (pt3-mat-problemas) | Table «Coleta de material reciclável da escola» (invented): papel 320 kg, plástico 115 kg, vidro 210 kg, metal 85 kg. Level 1: match story and conta: «papel e metal juntos» 320 + 85* / 320 − 85 [405 kg]; «quanto vidro a mais que plástico?» 210 − 115* / 210 + 115 [95 kg]. Level 2: vidro and plástico [325 kg]; how much is missing to 500 kg of papel? [180 kg]; all four [730 kg]. Level 3: write a question whose answer is 125 kg [Quanto vidro a mais que metal?: 210 − 85]; a story for 500 − 325 [175]; a story with two steps; a friend solves it. |
| G3-170 | thousands big collections french | fr | 3 | Milhar, centena, dezena, unidade (pt3-mat-numeros-9999) | Cubo grande 1.000, placa 100, barra 10, cubinho 1; quadro UM C D U (UM = unidade de milhar). Level 1: read the blocks: 1, 3, 2, 4 [1.324]; 2, 0, 5, 1 [2.051]; 3, 1, 0, 0 [3.100]; match words: mil e cinco [1.005], dois mil e quinze [2.015], quatro mil e trezentos [4.300]. Level 2: mixed order: 3 U, 5 C, 2 UM, 7 D [2.573]; 8 D, 4 UM, 6 U [4.086]; what is the 6 worth? 6.120 [6.000], 2.640 [600], 3.065 [60], 9.906 [6]. Level 3: packets of 100 folhas: 4.738 folhas [47 pacotes e 38 folhas]; 1.000 more than 5.290 [6.290]; 100 more than 3.960 [4.060]; 10 less than 7.003 [6.993]. |
| G3-171 | one number many forms french | fr, fi | 3 | Um número, muitas formas (pt3-mat-numeros-9999) | Level 1: join the same number: 3.482, três mil quatrocentos e oitenta e dois, 3.000 + 400 + 80 + 2; also 1.206 (mil duzentos e seis), 5.050 (cinco mil e cinquenta). Level 2: write in words: 2.316 [dois mil trezentos e dezesseis], 4.017 [quatro mil e dezessete], 6.900 [seis mil e novecentos]; decompose 7.064 [7.000 + 60 + 4]. Level 3: 25 centenas [2.500], 340 dezenas [3.400], 1.800 = [18] centenas; charada: «Tenho 4 algarismos iguais e estou entre 3.000 e 4.000» [3.333]; how is a year read and written? 1960: mil novecentos e sessenta, sem ponto. The «e»: after milhar it stands only when the rest is up to 100 or a full centena (dois mil e quinze, seis mil e novecentos; but dois mil trezentos e dezesseis): box on the page. |
| G3-172 | compare and order to 10000 french | fr | 3 | Os picos mais altos do Brasil (pt3-mat-numeros-9999) | Real heights, IBGE, Anuário Estatístico 2024, table 1.3.2.1, rounded to the metre (SOURCES.md): Pico da Neblina 2.995 m (Amazonas), Pico 31 de Março 2.974 m (Amazonas), Pico da Bandeira 2.891 m (Espírito Santo e Minas Gerais), Pedra da Mina 2.798 m (Minas Gerais e São Paulo), Pico das Agulhas Negras 2.791 m (Minas Gerais e Rio de Janeiro), Monte Roraima 2.735 m (Roraima). The page says «alturas arredondadas para o metro». Level 1: < or >: 2.995 [>] 2.974; 2.798 [>] 2.791; 2.735 [<] 2.891; which is the highest? [Pico da Neblina]. Level 2: write the six from the highest to the lowest; anterior and posterior of 2.798 [2.797, 2.799], of 3.999 [3.998, 4.000]; mark 2.750 and 2.900 on a line from 2.700 to 3.000 in steps of 50. Level 3: between which two peaks lies a hill of 2.850 m? [Bandeira, Pedra da Mina]; how many metres is the Neblina higher than the 31 de Março? [21 m]; how many are missing from 2.995 to 3.000? [5 m]; cards 5, 0, 8, 3: greatest [8.530], smallest with four digits [3.058]. |
| G3-636 | multiply in steps 4 times 37 | fr, fi, de | 3 | Decomponho: 4 × 26 = 4 × 20 + 4 × 6 (pt3-mat-multiplicacao) | Factors 2, 3, 4, 5 and 10 (EF03MA07). Level 1: with barras and cubinhos: 2 × 34 [60 + 8 = 68], 3 × 23 [60 + 9 = 69], 5 × 14 [50 + 20 = 70], 4 × 26 [80 + 24 = 104]. Level 2: 5 × 35 [150 + 25 = 175], 4 × 28 [80 + 32 = 112], 3 × 58 [150 + 24 = 174], 10 × 43 [430]. Level 3: from the next dezena: 5 × 39 = 5 × 40 − 5 [195], 3 × 98 = 300 − 6 [294]; Enzo writes 4 × 47 = 160 + 7 = 167: what is missing? [4 × 7 = 28: 188]; «Um ônibus leva 45 passageiros. Quantos levam 4 ônibus cheios?» [180]. |
| G3-910 | times as many | fr, en | 3 | Quatro vezes a quantidade (pt3-mat-multiplicacao) | Say «4 vezes a quantidade de …», never «4 vezes mais que». Level 1: bars: o dobro de 16 [32], o triplo de 9 [27], 4 vezes 12 [48]; 35 é [5] vezes 7. Level 2: «8 mais 4» [12], «4 vezes 8» [32]; «Maria Clara juntou 14 tampinhas. A turma juntou 5 vezes essa quantidade.» [70]; «27 é o triplo de …» [9]. Level 3: × or + or −? «Uma vaca pesa 450 kg, o bezerro 380 kg a menos.» − [70 kg] (invented weights); «Uma muda de feijão mede 15 cm. No fim do mês mede 5 vezes isso.» × [75 cm]; «A pipa grande tem 90 cm de rabiola, 3 vezes a da pequena.» ÷ [30 cm]: draw the bars. |
| G3-854 | does the answer fit remainders and rounding up | de | 3 | O que eu faço com o resto? (pt3-mat-resto-partes) | The answer depends on the story: one more, only the full groups, or cut the rest. Level 1: «14 crianças vão de carro. Em cada carro vão 4. De quantos carros precisam?» 14 ÷ 4 = 3 resto 2 [4 carros]; «Com 14 rodas, quantos carrinhos de 4 rodas dá para montar?» [3; sobram 2]. Level 2: X at the right sentence: 25 ovos, caixas de 6, all must be packed: 4 caixas / 5 caixas* ; «Um laço usa 5 palmos de fita. Há 23 palmos.» [4 laços, sobram 3 palmos]; «34 alunos, mesas de 4 lugares» [9 mesas]. Level 3: «9 tapiocas para 4 crianças, em partes iguais, nada sobra» [2 e um pedaço: a quarta parte]; make two stories for 17 ÷ 5: one with the answer 3, one with the answer 4; why have they different answers? [num caso o resto precisa de mais um grupo]. |
| G1-676 | different units give different numbers | sv | 3 | O número depende da unidade (pt3-mat-comprimento) | Level 1: a table is measured with palmos, clipes and lápis: 6 palmos, 30 clipes, 7 lápis: which unit gives the greatest number? [clipe], why? [é a menor unidade]. Level 2: corredor: Ayana 20 passos, professora 14 passos: whose step is longer? [professora]; the same strip: 3 folhas or 9 palitos: 6 folhas = [18] palitos; write maior / menor: «Se a unidade é menor, o número é [maior]». Level 3: 2 m = [200] cm: the number grew, did the length? [não]; «O tapete mede 4 pés do João ou 5 pés da Iara. Quem tem o pé maior?» [João]; measure your desk with two units of your own, guess first which number will be greater. |
| G3-176 | metre to millimetre french | fr, fi | 3 | Metro, centímetro, milímetro (pt3-mat-comprimento) | No decímetro. Level 1: 1 m = [100] cm; 1 cm = [10] mm; 3 m = [300] cm; 5 cm = [50] mm; 40 mm = [4] cm. Level 2: 2 m 35 cm = [235] cm; 47 mm = [4] cm [7] mm; 60 mm [=] 6 cm; 90 cm [<] 1 m; 125 cm [>] 1 m 20 cm. Level 3: order 70 cm, 7 mm, 1 m, 65 cm [7 mm, 65 cm, 70 cm, 1 m]; «Uma fita de 1 m é cortada em 4 pedaços iguais.» [25 cm]; «A porta mede 2 m. Heitor mede 1 m e 32 cm. Quanto falta para ele alcançar o alto da porta?» [68 cm]; V / F: «50 cm é mais que meio metro» [F: igual]. |
| G3-294 | how heavy roughly benchmarks estimating weighing | fr, fi, de | 3 | Quanto pesa? Estimo e confiro (pt3-mat-massa-capacidade) | Benchmarks that a class can check: 1 L de água weighs 1 kg; a package of 500 g or 1 kg. Level 1: which fits? saco de laranjas 5 kg* / 50 g; pacote de pão de forma 500 g* / 5 kg; um aluno de 8 anos 26 kg* / 2 kg; um pião 50 g* / 3 kg. Level 2: balance: 1 kg = 500 g + [500 g]; 2 kg = 1 kg + 500 g + 200 g + [300 g]; which weights (1 kg, 500 g, 200 g, 100 g, one each) for 1 kg e 300 g? [1 kg, 200 g, 100 g]; for 700 g? [500 g, 200 g]. Level 3: estimate and weigh three things: «menos de 200 g», «perto de 500 g», «perto de 1 kg»; «Laura se pesa com a mochila: 31 kg. Sem a mochila: 28 kg.» [3 kg]; why should a mochila be light? (one sentence). Children are never weighed in front of the class. |
| G3-949 | liquid volume or weight | en | 3 | Litro ou quilo? Escolho o que medir (pt3-mat-massa-capacidade) | Level 1: litro or quilo? leite [litro], batata [quilo], água do galão [litro], tomate [quilo], suco [litro], feijão [quilo]. Level 2: which question asks for capacidade? «Quanta água cabe no balde?» [capacidade]; «Consigo carregar o balde?» [massa]; «Quantas garrafas de 500 mL encho com 3 litros?» [capacidade: 6]; a galão holds 20 litros: how many jarras of 2 litros? [10]. Level 3: refresco (invented): 2 litros de água and 500 mL de polpa: together [2 L e 500 mL]; how many copos of 250 mL? [10]; which tool: jarra medidora / balança / trena / cronômetro for each of four jobs: água da planta [jarra], abóbora [balança], quadra [trena], corrida [cronômetro]. |
| G3-295 | word problems with weights shopping parcel animals | fr, de | 3 | Problemas de quilos no armazém (pt3-mat-massa-capacidade) | Level 1: «Um armazém tem 145 kg de batata e 98 kg de cebola.» [243 kg]; «Um saco tem 50 kg de milho. Usaram 18 kg.» [32 kg]. Level 2: «5 caixas de manga pesam 12 kg cada uma.» [60 kg]; «36 kg de limão em sacos de 4 kg.» [9 sacos]; «Compro 500 g de uva, 250 g de morango e 250 g de ameixa.» [1.000 g = 1 kg]. Level 3: «Um elevador leva até 300 kg. Entram 3 pessoas de 72 kg e uma caixa de 90 kg.» may they? [216 + 90 = 306: não]; «A cozinha recebe 200 kg de tomate, usa 125 kg na primeira semana e 58 kg na segunda.» [17 kg]; write a problem with 500 g. |
| G3-995 | enlarging and reducing on a grid | de | 3 | Figuras congruentes: mesma forma, mesmo tamanho (pt3-mat-figuras) | Figures are congruentes when one covers the other exactly, also turned. Counted in quadradinhos on malha. Level 1: L-figure of 4 quadradinhos and three candidates: the same turned*, a longer one, one of 3: circle the congruent one; check with tracing paper. Level 2: copy a flag with corners at grid points so that it is congruent; pairs sim / não: rectangles 5 by 2 and 2 by 5 [sim], 4 by 3 and 6 by 2 [não], two triangles 3 and 4 along the lines, one turned [sim]. Level 3: a boat is drawn on small quadradinhos; draw it on large ones: congruent? [não: mesma forma, tamanho maior]; cut a malha triangular (triangles of side 1) figure of 4 triangles and find the congruent one of three; V / F: «Figuras com o mesmo número de quadradinhos são sempre congruentes» [F: 4 by 3 and 6 by 2]. |
| G3-785 | measure area with unit squares | en | 3 | Qual cobre mais? Comparo áreas (pt3-mat-figuras) | Area = o quanto a figura cobre. By eye, then laid one on the other, then with equal squares; no cm². Level 1: caderno or folha de jornal? [folha]; two leaves of trees drawn one over the other: which sticks out all round? [the large one]; cartão and selo [cartão]; the face of a caixa de sapato: tampa or side? [tampa]. Level 2: when neither covers the other: a long narrow strip and a square: cut and lay: strip 8 by 1, square 3 by 3 quadradinhos: count [8, 9]: square covers more; order three figures: 6, 10, 8 quadradinhos. Level 3: figures with half squares: triangle half of a rectangle 4 by 2 [4]; draw two different figures that cover 12 quadradinhos; Kauã says «A mais comprida cobre sempre mais»: V / F*; which hand covers more on malha, open or closed fingers? try it. |
| G3-284 | sorting solids corners edges faces and edge models | de | 3 | Os sólidos e os objetos do mundo (pt3-mat-solidos-caminhos) | Level 1: join object and name: dado [cubo], caixa de sapato [bloco retangular], casquinha de sorvete [cone], lata [cilindro], bola [esfera], tenda with a square floor [pirâmide]. Level 2: match solid and faces: cubo [6 quadrados], bloco retangular [6 retângulos], pirâmide de base quadrada [1 quadrado e 4 triângulos], cilindro [2 círculos e uma parte arredondada]. Level 3: skeleton of a cubo with palitos and massinha: palitos [12], bolinhas [8]; of a pirâmide de base quadrada [8 and 5]; sort by your own criterion and write it: rolam / não rolam [rolam: esfera, cilindro, cone]. |
| G3-911 | faces edges and vertices | fr, en | 3 | Prismas e pirâmides: faces, arestas, vértices (pt3-mat-solidos-caminhos) | Level 1: prisma or pirâmide? caixa de sapato [prisma], tenda with two triangles at the ends [prisma], pirâmide do Egito [pirâmide], dado [prisma]; how do you see it? [a pirâmide termina numa ponta]. Level 2: count: cubo 6 faces, 12 arestas, 8 vértices; prisma triangular [5, 9, 6]; pirâmide triangular [4, 6, 4]; pirâmide de base quadrada [5, 8, 5]. Level 3: «Tenho 6 vértices e 5 faces» [prisma triangular]; the base has 5 sides: prisma: faces [7], vértices [10]; pirâmide: faces [6], vértices [6]; describe a solid so that a friend guesses it. |
| G3-285 | cube net or cuboid net recognising and drawing nets | de | 3 | A planificação: que sólido se forma? (pt3-mat-solidos-caminhos) | «Planificação» = the solid opened flat. Level 1: join: cross of six squares [cubo]; four rectangles in a row with a square above and one below [bloco retangular]; a square with four triangles [pirâmide]; a rectangle with two circles [cilindro]; a circle sector with a circle [cone]. Level 2: does it close? six squares in one row [não], five squares [não, falta uma face], cross [sim]; which face lies opposite the coloured one? [the third of the row]. Level 3: complete the planificação of a box 5 by 3 by 2: 2 retângulos of 5 by 3, 2 of [5 by 2], 2 of [3 by 2]; prisma triangular: 3 retângulos and [2] triângulos: draw it, cut it and close it. |
| G3-994 | cube nets and tipping a die | fr, de | 3 | A planificação do cubo e o dado (pt3-mat-solidos-caminhos) | Level 1: which drawing folds into a cubo? cross [sim], two by three squares [não], a staircase of three pairs [sim]. Level 2: opposite faces of a dado make 7: opposite 6 is [1], 5 [2], 4 [3]; fill the points in a cross: the column of four from the top 1, 2, _, 5, beside the 2 on the left 3, on the right _: [6 in the column, 4 on the right]. Level 3: a net where one square is missing: draw it (more than one place is right); draw your own net on malha, cut it and fold it. The writer folds the staircase net once in paper before printing it. |
| G3-775 | directions on a map | fi, da, no, sv | 3 | Dou e sigo um trajeto (pt3-mat-solidos-caminhos) | Map of an invented bairro with six streets (Rua das Mangueiras, Rua do Sol, Rua da Escola, Avenida Central, Rua do Campo, Rua das Flores), praça, escola, padaria, posto de saúde, quadra, ponto de ônibus. Words: siga em frente, vire à direita, vire à esquerda, atravesse, na segunda rua, depois da praça. Level 1: follow two short trajetos and write where you arrive. Level 2: follow two longer ones, one with a point of reference «depois da padaria»; correct one trajeto in which direita and esquerda were changed. Level 3: write the trajeto from the escola to the quadra in at most five steps, give it to a friend; draw the croqui of a way inside your school. The writer draws the map first; answers are read from it. |
| G3-930 | follow the walk on the town map | en | 3 | O croqui e a maquete da nossa escola (pt3-mat-solidos-caminhos) | Three walks are read aloud by the adult and followed on a croqui of an invented school: portão, secretaria, pátio, cantina, biblioteca, quadra, salas. Level 1: walks of two steps. Level 2: three or four steps, one change of direction seen from another point: «Agora entre pelo portão de trás». Level 3: five steps; where does the walker look at the end? then build the maquete from boxes: caixa grande for the building, tampa for the quadra, and move a boneco while a friend speaks. |
| G3-181 | add and subtract prices french | fr, fi | 3 | Somo reais com reais, centavos com centavos (pt3-mat-dinheiro) | Preços arredondados: leite 1 L R$ 5,70; óleo R$ 7,90; macarrão R$ 3,50; farinha de trigo 1 kg R$ 4,30; biscoito R$ 3,70 (SOURCES.md). Table with the columns reais and centavos. Level 1: same value? 2 moedas de 50 centavos [=] 1 real; 4 moedas de 25 centavos [=] 1 real; R$ 1,50 = [3] moedas de 50 centavos; leite e macarrão: 8 reais e [120] centavos = [R$ 9,20]. Level 2: macarrão e farinha [R$ 7,80]; óleo e biscoito [R$ 11,60]; troco: farinha, paga com R$ 5 [R$ 0,70]; macarrão, paga com R$ 10 [R$ 6,50]. Level 3: leite, macarrão e biscoito [R$ 12,90], paga com R$ 20 [R$ 7,10]; how much more does the óleo cost than the leite? [R$ 2,20]; Heitor writes 5,70 + 3,50 = 8,120: what is wrong? [120 centavos são 1 real e 20 centavos: R$ 9,20]. |
| G3-280 | quantity and price continuing and using price tables | de | 3 | Se 3 custam 24 reais, quanto custam 5? (pt3-mat-dinheiro) | Preços inventados. Level 1: table polpa de fruta a R$ 8: 1 [8], 2 [16], 3 [24], 4 [32], 5 [40]; bola a R$ 25: 2 [50], 4 [100], 10 [250]. Level 2: from many to one: 4 potes R$ 36: one [R$ 9], 3 [R$ 27], 7 [R$ 63]; 5 cadernos R$ 60: one [R$ 12], 2 [R$ 24]. Level 3: «3 livros usados custam R$ 24. Quanto custam 5?» [R$ 40]; where is one gelatina cheaper: 4 por R$ 12 [3] or 5 por R$ 10* [2]; «Compro 2 bolas de 25 reais e 3 polpas de 8 reais.» [R$ 74]. |
| G3-641 | estimate when shopping is there enough money | fi, de | 3 | O dinheiro dá? Faço uma estimativa (pt3-mat-dinheiro) | To the next ten reais; preços inventados. Level 1: 48 [50], 32 [30], 67 [70], 119 [120]; enough? R$ 48 + R$ 32: about [80], I have R$ 100 [sim]; R$ 67 + R$ 58: about [130], I have R$ 100 [não]. Level 2: 29 + 42 + 18: about [30 + 40 + 20 = 90], I have R$ 100 [sim: 89]; 63 + 78 + 41: about [180], I have R$ 150 [não: 182]. Level 3: near: calculate: 46 + 34 + 21: about [100], exactly [101], I have R$ 100 [não]; 152 + 39 + 8: about [200], exactly [199], I have R$ 200 [sim]; when is an estimate not enough? [quando a soma fica muito perto do que eu tenho]. |
| G3-908 | savings plans and money decisions | en | 3 | O plano de compra da turma (pt3-mat-dinheiro) | Words: ganhar, gastar, poupar. No child is called poor or rich. Level 1: «A turma guarda R$ 15 por semana. Quanto tem em 4 semanas?» [R$ 60]; «Um jogo custa R$ 90. Em quantas semanas?» [6]; needs or wishes? água [necessidade], figurinhas [desejo]: talked about. Level 2: plan: rifa R$ 450, venda de suco R$ 280 [R$ 730]; gastos: prêmios R$ 210, copos e frutas R$ 145 [R$ 355]; sobra [R$ 375]; enough for bolas of R$ 390? [não, faltam R$ 15]. Level 3: two plans for R$ 240: R$ 30 por semana [8 semanas], R$ 40 por semana [6 semanas]; Maria Clara saves R$ 30 a week and takes out R$ 20 once in week 3: how much after week 5? [R$ 130]; troca: 6 figurinhas valem 1 carrinho; 24 figurinhas valem [4] carrinhos. |
| G3-183 | two way table french | fr, fi | 3 | A tabela de dupla entrada (pt3-mat-dados-acaso) | Level 1: oficinas of the 3º anos: dança 8, 6 (3º A, 3º B) [14]; futebol 9, 12 [21]; pintura 7, 5 [12]; columns [24], [23], all [47]; which oficina has the maior frequência in 3º A? [futebol]. Level 2: missing: suco de caju 15, [9], total 24; suco de limão [12], 14, total 26; totals 27, 23, [50]. Level 3: build the table: «No 3º A há 24 alunos: 15 vêm a pé, os outros de ônibus. No 3º B 11 vêm a pé e 12 de ônibus.» [A 15, 9, 24; B 11, 12, 23; totals 26, 21, 47]; write a question that the table answers and one that it does not. |
| G3-645 | read charts carefully true or not | de | 3 | Leio o gráfico com atenção: o que ele mostra mesmo? (pt3-mat-dados-acaso) | Two column charts of the same survey «Que cuidado com a água a turma já tem em casa?» (invented): fechar a torneira 34, banho curto 28, reaproveitar a água 22; chart 1 begins at 0, chart 2 at 20. Level 1: read the values in both [the same]; maior frequência? [fechar a torneira]. Level 2: V / F: «A torneira tem 6 respostas a mais que o banho curto» [V]; «No gráfico 2 o reaproveitar quase não existe» [F: 22]; «Todas as famílias fecham a torneira» [F]; how many answers? [84]. Level 3: why do the columns of chart 2 look so different? [a escala não começa no 0]; which chart is fairer? [1] ; draw chart 1 for 18, 12, 9. The survey is about ideas, not about any child’s home. |
| G3-632 | my own survey from question to graph | fi, sv | 3 | A nossa pesquisa com até 50 pessoas (pt3-mat-dados-acaso) | Level 1: which question fits the data pipa 12, peteca 8, bola 14, corda 10? «Qual brincadeira você prefere?»* / «Quanto custa uma pipa?» / «Onde se brinca de peteca?»; most? [bola]; how many answers? [44]. Level 2: table and column chart, one square = 2 answers: columns [6, 4, 7, 5]; difference of most and least [6]. Level 3: own question to two classes, up to 50 people: list, table of double entry (turma, resposta), column chart; two sentences «A maior frequência foi …», «O que me surpreendeu foi …». No question about home, money, body or religion. |
| G3-288 | drawing from the bag guess draw compare | de | 3 | Faço uma previsão, sorteio e comparo (pt3-mat-dados-acaso) | Level 1: sacola with 3 vermelhas and 1 azul: which colour will come more often in 12 draws? [vermelha: maior chance, não certeza]; read a tally: vermelha 8, azul 4: 12 draws? [sim]. Level 2: 20 draws with putting back, tally, compare with a friend; sacola A 2 vermelhas 2 azuis, B 3 vermelhas 1 azul: from which has vermelha the maior chance? [B]. Level 3: a dado: list all results [1, 2, 3, 4, 5, 6]; are they equally likely? [sim]; number greater than 4 [5, 6: menor chance] or up to 4 [1, 2, 3, 4: maior chance]; colour a sacola of 6 so that both colours have the same chance [3 e 3]; «Davi tirou vermelha três vezes. Na próxima sai azul com certeza?» [não]. |
| G3-646 | find all possibilities table and tree diagram | fr, fi, de | 3 | Quais são todos os resultados possíveis? (pt3-mat-dados-acaso) | Level 1: two coins (cara, coroa): complete the table [cara cara, cara coroa, coroa cara, coroa coroa: 4]; 2 calças and 3 camisetas [6]. Level 2: tree: 3 calças and 3 camisetas [9]; casquinha or copinho, 4 sabores (cupuaçu, manga, coco, chocolate), one each [8]. Level 3: two dados, the sum: which sums can come? [2 to 12]; in how many ways comes 7? [6: 1+6, 2+5, 3+4, 4+3, 5+2, 6+1], 2? [1]: which has the maior chance? [7]; all two-digit numbers with the cards 1, 2, 3, each once [12, 13, 21, 23, 31, 32]. |
| G3-006 | choose a strategy | fi, sv | 3 | Desenho, tento, faço uma tabela, começo pelo fim (pt3-rac-estrategias) | Four strategies with a letter: D desenho, T tento e corrijo, B tabela, F começo pelo fim. Level 1, the strategy is given: D: «Numa rua há 8 postes em fila, um a cada 5 passos. Quantos passos do primeiro ao último?» [7 × 5 = 35]; B: «No lago há 3 vitórias-régias e cada semana há o dobro. Em quantas semanas há 24?» 3, 6, 12, 24 [3]; F: «Alice compra um caderno de R$ 18 e um lápis de R$ 3. Sobram R$ 15. Quanto ela tinha?» [R$ 36]. Level 2, choose: «Uma folha é cortada em 4 e cada pedaço outra vez em 4» [16, D]; «7 cédulas de R$ 2 e de R$ 5: R$ 26.» [3 de R$ 2 e 4 de R$ 5, T]; «Penso num número, somo 6 e dobro: 34.» [11, F]. Level 3: «Dois números seguidos somam 47» [23 e 24]; «No sítio há galinhas e ovelhas: 10 cabeças, 28 patas.» [6 galinhas, 4 ovelhas]; «Davi lê cada dia 2 páginas a mais que no dia anterior; no primeiro dia 4. Quantas lê em 5 dias?» [4 + 6 + 8 + 10 + 12 = 40]; write which strategy you used and why. |
| G3-465 | reading detective is it true | fr, de, nl | 3 | Verdadeiro ou falso? E com «não»? (pt3-com-programo) | Sentences of everyday life about one picture (a sala with the clock at 10:00, janela fechada, 4 mesas, no dog). V para verdadeiro, F para falso. Level 1: «A janela está fechada» [V]; «Há 5 mesas» [F]; «O relógio marca dez horas» [V]. Level 2: with não, nunca, nenhum: «A janela não está aberta» [V]; «Não há mesas na sala» [F]; «Nenhum cachorro está na sala» [V]; put não in and the value changes: «Hoje é feriado» is F: «Hoje não é feriado» is [V]. Level 3: «Se chove, o jogo é na quadra coberta.» Está chovendo: where is the game? [na quadra coberta]; write the negation: «Todas as cadeiras são azuis» [Nem todas as cadeiras são azuis], not «Nenhuma»; one sentence V and one F about your sala. The type is a reading page in the other languages: this Portuguese page has a picture and no story. |
| G3-210 | we program commands for the robot | fr, fi, de | 3 | Repita até chegar: o robô e a parede (pt3-com-programo) | Card «REPITA ATÉ [ … ]»: one does not know how many times. Level 1: follow: REPITA ATÉ chegar à parede [avance]: 5 squares to the wall: how many steps? [5]; another robô, 3 squares [3]: the same program works for both. Level 2: which program leads to the estrela? two cases; SE há parede, vire à direita: at which square does it turn? as drawn. Level 3: write a program with REPITA ATÉ: encher a garrafa: «REPITA ATÉ a garrafa ficar cheia [ponha um copo de água]»; escovar os dentes: até [passarem 2 minutos]; what goes wrong if the condition never comes? [o robô não para]. Works in pairs: one writes, one is robô. |
| G3-223 | program a traffic light | nl, sv | 3 | Divido o problema: o semáforo da nossa rua (pt3-com-programo) | A big problem is cut into small ones and put together. Semáforo de carros: verde, amarelo, vermelho, verde; semáforo de pedestres: vermelho parado, verde andando. Level 1: number the lights for cars [verde 1, amarelo 2, vermelho 3], then again from the start: REPITA. Level 2: cars and pedestrians together: carros vermelho → pedestres [verde]; carros verde → pedestres [vermelho]; carros amarelo → pedestres [vermelho]. Level 3: cut the problem «organizar a festa da turma» into parts: convite, comida, música, arrumação; three steps for one part; who does what? put the parts together in order; what can be done at the same time? [música and convite, for example: own reasons]. |
| G3-221 | computer parts in out store | fr, sv | 3 | Partes do computador: entrada, saída, memória (pt3-com-programo) | Level 1: write the names: teclado, mouse, tela, caixa de som, microfone, impressora, câmera, pen drive. Level 2: entrada: teclado, mouse, microfone, câmera; saída: tela, caixa de som, impressora; guarda: pen drive, memória do computador; both: tela de toque [entrada e saída]. Level 3: what happens first? digito uma letra, o processador trabalha, a letra aparece na tela [1, 2, 3]; I want to hear a story: which part is needed? [caixa de som]; to send my voice? [microfone]; it does not print: what do I check? [papel, tinta, se está ligada]. No brand. |
| G3-206 | code or secret writing protecting data | de | 3 | Código aberto ou código secreto? (pt3-com-programo) | Computers keep letters, pictures and sounds as numbers. Level 1: code everybody may know or secret one? placa de trânsito [todos conhecem], código de barras [todos podem ler com o leitor], bilhete com chave secreta [secreto], braile [todos podem aprender]. Level 2: key A = 1 … Z = 26 (26 letters): 2 15 12 1 [BOLA]; 16 9 16 1 [PIPA]; write GATO [7 1 20 15]. Level 3: a picture as numbers on squares of 5 by 5: 0 = branco, 1 = preto: rows 0 1 0 1 0 / 1 1 1 1 1 / 1 1 1 1 1 / 0 1 1 1 0 / 0 0 1 0 0 [coração]; secret key: each letter goes one further (A → B): CPMB [BOLA]; why does a bank or a doctor use a secret code? [para que só a pessoa certa leia]. |
| G3-287 | questions about timetable bus timetable and chart | de | 3 | Dos dados à informação (pt3-com-dados) | Dado = o que foi anotado; informação = o que eu entendo dos dados. Data «Chuva na semana, em mm» (invented): seg 0, ter 12, qua 30, qui 8, sex 0. Level 1: dado or informação? «30» [dado]; «Quarta foi o dia mais chuvoso» [informação]; «0» [dado]. Level 2: make the information: in how many days did it rain? [3]; how much in the whole week? [50 mm]; the same data as list and as table: which is easier to read? own reason; horário of a turma: Educação Física ter 9h, qui 10h: on which days do they need tênis? [terça e quinta]. Level 3: the number 8 alone: what can it mean? [idade, mm de chuva, horas: without a name a dado says little]; order the days by rain [qua, ter, qui, then seg and sex equal]; V / F: «Nesta semana choveu todos os dias» [F]; write one information from the data of your own class. |
| G3-762 | search the web with good search words | fi, da, no, sv | 3 | Busco na internet com boas palavras (pt3-com-dados) | A navegador opens pages; a ferramenta de busca finds them. Paper only: a drawn page of results. Level 1: question → words: «O que come o tatu-bola?» [tatu-bola alimentação*] / [o que é que ele come] / [animais]; circle the two words that matter in «Quando floresce o ipê-amarelo?» [ipê-amarelo, floresce]. Level 2: three results with title and address: a zoo, a shop that sells toys, a page for children: which first? [the zoo or the page for children], which is an anúncio? [a loja]; too many hits: add a word: «bicicleta» → «bicicleta história» for the question who invented it. Level 3: write search words for: distância da Terra à Lua; brincadeiras com corda; how do I know that a page is good? who wrote it, when, does a second page say the same? «tatu bola» finds a toy shop: which word do I add? [animal]. An adult sits beside when it is done on a real computer. All addresses on the page are invented and end in .exemplo. |
| G3-012 | may i use the picture | sv | 3 | Posso usar esta foto? A quem eu pergunto? (pt3-com-dados) | Words: autor, autora, permissão, fonte, direito de imagem. Level 1: whose is it? a drawing by Ayana [autora: Ayana]; a photo that Enzo took of Laura: autor [Enzo], in the picture [Laura]. Level 2: whom do I ask? photo of a friend for the class wall [o amigo e a família dele], a drawing from a book for my cartaz [write autor and livro: fonte], my own drawing [ninguém]; right word: «Foto de …», «Desenho de …», «Fonte: …». Level 3: «Copiei um texto da internet e assinei com o meu nome»: right? [não: the text has an author]; the friend first said sim and now says não: what do I do? [tiro a foto do cartaz]; write a polite request: «Posso …?» and a line of source for a photo of the horta taken by your own class. |

Workshop pages: G3-475 (Quanto tempo passou?; package 3).

## Not sure

- EMAI vol. 2 and the material Aprender Sempre could not be opened; the layout of the conta armada and of the chave rests on Nova Escola, EMAI 3º ano vol. 1 and the portal of Goiás.
- The SBP limits for screens (about one hour a day from 2 to 5 years) were seen in search results only; the federal guide, opened, names no hours. The number stands only in a note for the adult (K-789).
- Published words for the defect queue: G3-301 «Matrizes grandes» and wherever arrays are called matriz (Brazil: disposição retangular, linhas e colunas); G3-360, G3-362 «empréstimo» (right, but not the word of this plan); G2-513 «desagrupamento» (Brazil: reagrupamento, troca). G1-443 marks a wrong conta with X: not used here. G2-233, G2-408, G3-320 print fractions as numbers in the 2º and 3º ano: not used here.
- G3-465 is a reading page in the other languages; here it becomes «Verdadeiro ou falso?» about a picture. If the type cannot carry a picture without a text, the writer prints four lines that describe the sala.
- The mountains of G3-172 are rounded from the IBGE table of 2024 (heights by the model hgeoHNOR2020). Older books print other numbers (Pico da Neblina 3.014 m).
- 1º to 3º ano have 295 lessons instead of about 280, because 169 of them stand on pages that are already published in Portuguese; thinking and Computação have 47 instead of about 40, because the BNCC Computação alone owes 42 objectives.
- G2-853 (models of land and water), K-974 (two boats), K-975 (ligado, desligado) and G3-222 (things run by a program) lie near science and geography: the world plan must not take them a second time.
- Lengths of the units suppose about five hours of maths a week; the network decides the hours, so the weeks are a proposal. The July break differs between networks (CALENDAR.md).
- Weights and sizes of everyday things (a child of 8 about 26 kg, a door about 2 m, 1 L of water weighs 1 kg) are general knowledge, not looked up.
- The song of the elephants (K-088) is quoted with one line as tradition; its wording differs from region to region.

## draft-defs (report only, --repeat)

| List | Lessons | Refused: no Brazilian page yet (sibling, workshop) | Refused: no teaching point yet (NEEDS) |
|---|---|---|---|
| pt-math-k.json | 52 | 15 | 1 |
| pt-math-1.json | 107 | 34 | 1 |
| pt-math-2.json | 101 | 40 | 7 |
| pt-math-3.json | 87 | 39 | 3 |
| pt-thinking.json | 47 | 32 | 2 |

No other refusal: every type belongs to its point and stands once in the Brazilian maths year and in no list of the language year, every slug and title is unique, titles are at most 60 characters, descriptions 120 to 160 with {L} and {W} filled. pt-math-p.json is checked by p.js (points, pages, lines, strands).
