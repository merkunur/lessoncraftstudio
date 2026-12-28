# YEAR-ADAPT.pt.themes: the Brazilian theme year for 3 and 4 years (educação infantil, crianças pequenas)

Written by `node stage-p/pt/adapt-p/build.js` (28 December 2026, planner pt-adapt-p) from the sources; do not edit by hand. List: `frontend/content/units/lists/pt-educacao-infantil-temas.json`. Sources (`stage-p/pt/adapt-p/`): `src-1.txt` February to April, `src-2.txt` May to July, `src-3.txt` August and September, `src-4.txt` October to December → `node gen.js --write` → `node build.js`. Facts: `SOURCES.md` there. Rules for every page: `stage-p/briefs/PT-COMMON.md`.

## How to read a source line

`strand|point|page|title|goals|goal of the adult|activity|note`. Strands: l = language, m = number, form, order, s = world, body, living together, sounds, o = the hand. Goals: `e2EF06` = EI02EF06 (3 years), `e3EO03` = EI03EO03 (4 years).

- **Y770** = a new Brazilian page of type K-770, built by THIS plan: three levels, five copies each; the unit uses copy 6 (easy, 3 anos) and copy 1 (core, 4 anos).
- **W922/8** = one easy copy of a type that a page writer of another Brazilian package builds. The writer of this package does nothing for it.
- **E, C** = a published page; **B** = a published livrinho (K-629 with K-631); **X1, X2** = the two NEEDS below; **N2** = the held page K-865 of the world plan.
- In a note: L1 = easy (3 anos), L2 = core (4 anos), L3 = hard (older); right answers in [ ]. “Versions” names what changes: version 1 = copies 1, 6, 11; version 2 = copies 2, 7, 12, and so on. Where a note names a set for one level, that set is version 1.
- A page of this year: pictures large, at most four things on level 1, one instruction in one short sentence that the adult reads (você), no line to write on, no time, no points, no X on a wrong picture. The answer page carries what stands in [ ] and one sentence for the adult.
- `activity` in the list is the play without paper; it comes first. The words of the adult in “…” may be printed.
- Title **HELD** = in the list the lesson stands in `held` of its unit, not in `points`: the week is whole and goes out without it.

## Counts

| | |
|---|---|
| Theme weeks | 42 (37 own + 5 maths weeks of pt-math-p) |
| Lessons (activities) | 251 (218 own + 33); bar 164 |
| on a Brazilian page that is online today | 78, of them 14 on a livrinho |
| on a new page of this plan (sibling type) | 56 on 56 types |
| on an easy copy built by another Brazilian package | 83 |
| NEEDS (new page types of this plan) | 2: one in a lesson, one held |
| Held lessons, not counted above | 2 |
| Goals owed for band P | 58, all taught |
| Strands of the own weeks | language 55, number and order 38, world and living together 87, hand 38 |

## How the year is made

- **The adult is the one with a goal.** Every lesson’s `goal` says what we do (“Lemos…”, “Mostramos…”). `semana.observo` says what the professora notices; nothing is ticked, scored or compared.
- **Brincadeira first, few sheets.** `activity` comes first and needs no paper; the sheet is an offer afterwards, never two on one day. At 3 years the child points, lays, colours; it does not write.
- **The frame of the week** (`semana`): roda, rima, patio, brincar, maos, livro, observo, cuido. The page of the week shows it before the lessons.
- **The five campos de experiências** meet over the year; a week works in three to five of them (the lessons are counted, the frame of the week adds song, rhythm and living together): O eu, o outro e o nós (EO); Corpo, gestos e movimentos (CG); Traços, sons, cores e formas (TS); Escuta, fala, pensamento e imaginação (EF); Espaços, tempos, quantidades, relações e transformações (ET).
- **Copies.** `[[6,"3 anos"],[1,"4 anos"]]`; `[[8]]` = one easy copy for the whole group. No copy and no page stands twice in the year, the maths weeks included (checked by `gen.js`).
- **Rhymes** are newly written for each week (“Nossa”). No line of a traditional or of an author’s song is printed by this plan.
- **The seasons are those of Brazil**: hot and wet until March, June and July cool in the South and dry in the middle, still hot in the North; spring in September; the year ends in summer.
- **Moving weeks:** Carnaval and local feasts. Pages carry no year and no date.

## Weeks in order

| # | Month | Theme | Unit | Lessons | Source |
|---|---|---|---|---|---|
| 1 | fevereiro | Que bom que você chegou! | `ptp-boas-vindas` | 5 | src-1.txt:3 |
| 2 | fevereiro | É Carnaval! Quem quer pular? | `ptp-carnaval` | 5 | src-1.txt:17 |
| 3 | fevereiro | Nossa sala é de todos | `ptp-minha-sala` | 6 | src-1.txt:31 |
| 4 | fevereiro | Este sou eu, esta sou eu | `ptp-sou-eu` | 6 | src-1.txt:46 |
| 5 | março | Sol, água e sombra | `ptp-verao` | 6 | src-1.txt:61 |
| 6 | março | Quantos somos hoje? | `ptp-mat-quantos-somos` | 7 | pt-math-p.json, placed in src-1.txt:76 |
| 7 | março | Meu corpo se mexe | `ptp-meu-corpo` | 6 | src-1.txt:77 |
| 8 | março | Pinga, pinga, chuva! | `ptp-chuva` | 6 | src-1.txt:92 |
| 9 | março | Eu mesmo faço! | `ptp-cuidar-de-mim` | 6 | src-1.txt:107 |
| 10 | abril | O que eu sinto e com quem eu brinco | `ptp-emocoes` | 6 | src-1.txt:122 |
| 11 | abril | Um livro, uma volta pelo mundo | `ptp-livros` | 6 | src-1.txt:137 |
| 12 | abril | Povos indígenas: gente de hoje | `ptp-povos-indigenas` | 5 + 1 held | src-1.txt:152 |
| 13 | abril | Bichos de casa, bichos amigos | `ptp-bichos-de-casa` | 5 | src-1.txt:167 |
| 14 | maio | Quem faz o quê? | `ptp-profissoes` | 6 | src-2.txt:2 |
| 15 | maio | Quem cuida de mim | `ptp-quem-cuida` | 7 | src-2.txt:17 |
| 16 | maio | Formas e construções | `ptp-mat-formas` | 7 | pt-math-p.json, placed in src-2.txt:33 |
| 17 | maio | Casas de todo jeito | `ptp-casa` | 7 | src-2.txt:34 |
| 18 | maio | Hoje tem feira! | `ptp-feira` | 7 | src-2.txt:50 |
| 19 | junho | Outra vez e outra vez: padrões | `ptp-mat-padroes` | 6 | pt-math-p.json, placed in src-2.txt:66 |
| 20 | junho | Bandeirinha, música e roda | `ptp-festa-junina` | 5 | src-2.txt:67 |
| 21 | junho | Milho, bolo e mesa posta | `ptp-milho` | 6 | src-2.txt:81 |
| 22 | junho | Faz frio aí? Aqui faz calor! | `ptp-frio` | 7 | src-2.txt:96 |
| 23 | julho | A noite, a Lua e a lanterna | `ptp-noite` | 7 | src-2.txt:112 |
| 24 | julho | Era uma vez… e depois? | `ptp-historias` | 6 | src-2.txt:128 |
| 25 | agosto | Brincar é coisa séria | `ptp-brincadeiras` | 7 | src-3.txt:2 |
| 26 | agosto | Grande, comprido, pesado | `ptp-mat-comprido-pesado` | 6 | pt-math-p.json, placed in src-3.txt:18 |
| 27 | agosto | Quem me contou foi a minha avó | `ptp-folclore` | 5 | src-3.txt:19 |
| 28 | agosto | Bom dia, sítio! | `ptp-sitio` | 6 | src-3.txt:33 |
| 29 | setembro | Mistura, pinta e olha | `ptp-cores` | 6 | src-3.txt:48 |
| 30 | setembro | O lugar onde eu moro | `ptp-lugar` | 5 | src-3.txt:63 |
| 31 | setembro | Vou de quê? Trânsito e transportes | `ptp-transito` | 6 | src-3.txt:77 |
| 32 | setembro | A flor abriu, o ipê também | `ptp-primavera` | 6 | src-3.txt:92 |
| 33 | setembro | Pequenininhos do jardim | `ptp-bichinhos` | 6 | src-3.txt:107 |
| 34 | outubro | Dia de ser criança | `ptp-crianca` | 6 | src-4.txt:2 |
| 35 | outubro | O mercadinho e os jogos | `ptp-mat-mercadinho` | 7 | pt-math-p.json, placed in src-4.txt:17 |
| 36 | outubro | A nossa banda | `ptp-musica` | 6 | src-4.txt:18 |
| 37 | outubro | Quem mora na mata? | `ptp-mata` | 6 | src-4.txt:33 |
| 38 | novembro | Onda vai, onda vem | `ptp-mar` | 6 | src-4.txt:48 |
| 39 | novembro | Nossa casa grande | `ptp-planeta` | 5 | src-4.txt:63 |
| 40 | novembro | Tambor, conta e abraço | `ptp-consciencia-negra` | 5 + 1 held | src-4.txt:77 |
| 41 | dezembro | Quem comemora, conta | `ptp-quem-comemora` | 6 | src-4.txt:92 |
| 42 | dezembro | Olha como eu cresci! | `ptp-tchau` | 5 | src-4.txt:107 |

### 1. Que bom que você chegou! (`ptp-boas-vindas`, fevereiro)

Nos primeiros dias a criança aprende três coisas: quem está aqui, onde as coisas ficam e o que vem depois. A gente vai devagar, na mesma ordem todo dia, e dá tempo para a despedida. O choro também é bem-vindo.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:12 | Oi! Eu sou a Helena. E você? | K:greet-ask-and-tell | K-922 copy 8 (other package) | 2EF01 2EO04+ |
| src-1.txt:13 | Meu gancho tem um desenho | P:my-coat-hook | K-149 copy 6 = 3 anos, 1 = 4 anos (new) | 3EF07+ |
| src-1.txt:14 | A prateleira dos brinquedos: o que está fora do lugar? | K:what-is-in-the-wrong-place | K-140 copy 6 = 3 anos, 1 = 4 anos (new) | 2ET05+ |
| src-1.txt:15 | Onde eu como? Onde lavo as mãos? | K:places-on-the-school-map | K-981 copy 8 (other package) | 2ET04+ |
| src-1.txt:16 | Caminhos para chegar à minha sala | K:pre-writing-strokes | grafismo-facil-sala-de-aula-k236-30 | 2CG05 2EF09 |

### 2. É Carnaval! Quem quer pular? (`ptp-carnaval`, fevereiro)

Em muitas ruas tem bloco, em outras tem silêncio. A gente ouve, se mexe e faz uma máscara bem leve. Quem não comemora brinca do seu jeito, com fitas e tambor. No calendário a semana muda de lugar todo ano: ela vem antes da Terça de Carnaval.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:26 | É Carnaval! A vovó, o Davi e o bigode do gato | K:read-picture-book | livrinhos-k629-ecarnaval, livrinhos-k631-ecarnaval | 2EF03+ 2EF04+ |
| src-1.txt:27 | As palavras do Carnaval | P:carnival-word-cards | K-993 copy 6 = 3 anos, 1 = 4 anos (new) | 3EF01+ |
| src-1.txt:28 | Uma máscara igual dos dois lados | P:carnival-mask-mirror | K-992 copy 6 = 3 anos, 1 = 4 anos (new) | 3TS02+ |
| src-1.txt:29 | Frevo rápido, cantiga de ninar devagar | K:songs-from-around-the-world | K-791 copy 8 (other package) | 3EO06+ 2ET06+ |
| src-1.txt:30 | As fitas dançam no ar | K:pre-writing-strokes | desenhos-pontilhados-facil-k424-5 | 2CG05 2EF09 |

### 3. Nossa sala é de todos (`ptp-minha-sala`, fevereiro)

Poucas regras, ditas com desenhos e sempre do mesmo jeito, dão segurança. A gente faz os combinados com as crianças e diz o que pode, não só o que não pode.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:40 | Agora eu falo, agora você fala | K:talk-rules | K-923 copy 8 (other package) | 3EF01 2EO06+ |
| src-1.txt:41 | Um desenho para cada caixa | K:picture-signs-for-order | K-782 copy 8 (other package) | 3ET05 |
| src-1.txt:42 | Nossos combinados em desenhos | K:class-rules | K-712 copy 8 (other package) | 2EO06 |
| src-1.txt:43 | Palavras de sol e palavras de nuvem | K:kind-words | K-709 copy 8 (other package) | 2EO01 |
| src-1.txt:44 | Hoje é minha vez de ajudar | K:put-materials-back | K-871 copy 6 = 3 anos, 1 = 4 anos (new) | 2EO03 |
| src-1.txt:45 | Corro até o balanço | K:mazes | atividades-de-labirinto-facil-k406-4 | 2CG05+ |

### 4. Este sou eu, esta sou eu (`ptp-sou-eu`, fevereiro)

Aos três anos, “eu” é uma palavra nova e enorme. A gente dá espaço para ela: um espelho, um nome, uma coisa de que gosto. Ninguém é comparado com ninguém.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:55 | Gosto muito, gosto mais ainda | K:all-about-me-personal | quem-sou-eu-k323 | 3EF01 |
| src-1.txt:56 | As letras que são minhas | K:write-my-name | K-921 copy 8 (other package) | 3EF09 |
| src-1.txt:57 | O trem dos aniversários | K:months-and-birthdays | K-091 copy 6 = 3 anos, 1 = 4 anos (new) | 2ET07+ 3ET07+ |
| src-1.txt:58 | Já sei fazer isto e isto estou aprendendo | K:i-can | K-705 copy 8 (other package) | 3EO02 2EO02+ |
| src-1.txt:59 | No que a gente é igual? No que é diferente? | K:me-and-a-friend | K-887 copy 8 (other package) | 2EO05 3EO05 |
| src-1.txt:60 | Meu boneco corre, pula e senta | K:body-in-motion | K-003 copy 8 (other package) | 3CG03 |

### 5. Sol, água e sombra (`ptp-verao`, março)

Março ainda é quente em quase todo o Brasil. A gente brinca com água de manhã cedo, na sombra, e descobre o que o sol esquenta.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:70 | Quem entra na água? O gato, a arara e a capivara | K:read-picture-book | livrinhos-k629-quementranaagua, livrinhos-k631-quementranaagua | 2EF03+ 2EF04+ |
| src-1.txt:71 | Copo alto, copo largo: é a mesma água? | K:pour-and-compare | K-134 copy 8 (other package) | 2ET01+ |
| src-1.txt:72 | No sol ou na sombra: onde está quente? | K:sun-warms | K-703 copy 8 (other package) | 2ET02 3ET02+ |
| src-1.txt:73 | Na água, sempre com um adulto | P:safe-at-the-water | K-159 copy 8 (other package) | 3CG04+ |
| src-1.txt:74 | Água quando tenho sede | K:water-and-just-right-portions | K-801 copy 8 (other package) | 3CG04 2CG04+ |
| src-1.txt:75 | A onda que se enrola | K:pre-writing-strokes | desenhos-pontilhados-facil-k424-4 | 2CG05 2EF09 |

### 6. Quantos somos hoje? (`ptp-mat-quantos-somos`)

Placed, not planned here: YEAR-ADAPT.pt.math.md. 7 activities.

### 7. Meu corpo se mexe (`ptp-meu-corpo`, março)

O corpo é a primeira coisa que a criança conhece. A gente dá nome às partes brincando, com as palavras de verdade, e aprende a escutar o que ele diz.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:86 | Dedo mindinho, seu vizinho | K:finger-rhymes | K-170 copy 8 (other package) | 3EF02 2EF02+ |
| src-1.txt:87 | Quantas mãos? Quantos narizes? | K:human-body | o-corpo-humano-e-suas-partes-k360 | 2ET07+ |
| src-1.txt:88 | Onde o meu corpo dobra? | K:joints-where-i-bend | K-001 copy 8 (other package) | 3EO05+ |
| src-1.txt:89 | Depois de correr: o que eu sinto? | K:what-my-body-does | K-096 copy 8 (other package) | 2EF01+ 3CG04 |
| src-1.txt:90 | Com que parte do corpo eu sinto? | K:five-senses | os-cinco-sentidos-facil-k355-7 | 2ET01+ |
| src-1.txt:91 | Estátua! Paro e respiro | K:stop-think-do | K-219 copy 6 = 3 anos, 1 = 4 anos (new) | 3CG02+ |

### 8. Pinga, pinga, chuva! (`ptp-chuva`, março)

Em muitos lugares do Brasil março fecha o verão com chuva. A gente escuta, mede e se molha um pouco. Dia 22 é o Dia Mundial da Água: um bom dia para fechar a torneira.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:101 | Pim, pom! A goteira virou banda | K:read-picture-book | livrinhos-k629-pimpom, livrinhos-k631-pimpom | 2EF03+ 2EF02+ |
| src-1.txt:102 | Que som é esse? Escuto e imito | K:listening-to-noises | K-903 copy 6 = 3 anos, 1 = 4 anos (new) | 3TS03 2EF02+ |
| src-1.txt:103 | Quanta água caiu hoje? | K:rain-gauge | K-689 copy 6 = 3 anos, 1 = 4 anos (new) | 3ET08+ 2ET02 |
| src-1.txt:104 | A gente faz chuva com as mãos | K:sound-story | K-084 copy 8 (other package) | 3TS03 3TS01 |
| src-1.txt:105 | Como está o tempo hoje? | K:weather-temperature | como-esta-o-tempo-hoje-facil-k356-2 | 3ET04 |
| src-1.txt:106 | O guarda-chuva e a poça | K:pre-writing-strokes | desenhos-pontilhados-facil-k418-5 | 2CG05 2EF09 |

### 9. Eu mesmo faço! (`ptp-cuidar-de-mim`, março)

“Deixa que eu faço!” é a frase mais bonita dos três anos. A gente dá tempo, coisas do tamanho certo e só ajuda quando pedem.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:116 | Cadê a meia? O gato não viu | K:read-picture-book | livrinhos-k629-cadeameia, livrinhos-k631-cadeameia | 2EF03+ 2EF04+ |
| src-1.txt:117 | Meias de duas em duas | P:boot-pairs | K-989 copy 6 = 3 anos, 1 = 4 anos (new) | 2ET05+ 3ET05 |
| src-1.txt:118 | Primeiro a meia, depois o tênis | P:dressing-order | K-991 copy 6 = 3 anos, 1 = 4 anos (new) | 2CG04 2ET06+ |
| src-1.txt:119 | Escovo os dentes | K:tooth-brushing | K-968 copy 8 (other package) | 3CG04 2CG04+ |
| src-1.txt:120 | De manhã e à noite: o que eu faço? | K:hygiene-habits | habitos-de-higiene-facil-k380-5 | 3CG04 2ET06+ |
| src-1.txt:121 | Um caminho para cada roupa | K:pre-writing-strokes | grafismo-facil-roupas-k236-33 | 2CG05 2EF09 |

### 10. O que eu sinto e com quem eu brinco (`ptp-emocoes`, abril)

A birra não é contra ninguém: é um sentimento que ainda não tem nome. A gente empresta as palavras, respira junto e mostra que raiva pode, bater não.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:131 | O que me deixou assim? | K:character-feelings | K-113 copy 6 = 3 anos, 1 = 4 anos (new) | 3EO01+ 2EF01+ |
| src-1.txt:132 | Passo grande, passo pequeno: o que vem agora? | K:patterns | padroes-animais-k050 | 3CO01 |
| src-1.txt:133 | Como estou hoje? Meu rosto no quadro | K:feelings | emocoes-e-sentimentos-k335 | 3EF01 |
| src-1.txt:134 | Cheiro a flor, sopro a vela | K:calm-down | K-708 copy 8 (other package) | 3EO02+ 2EO02+ |
| src-1.txt:135 | Duas crianças e um carrinho | K:solve-a-toy-problem | K-873 copy 6 = 3 anos, 1 = 4 anos (new) | 2EO07 3EO07 |
| src-1.txt:136 | Linhas contentes, linhas bravas | K:pre-writing-strokes | grafismo-facil-emocoes-k246 | 2CG05 2EF09 |

### 11. Um livro, uma volta pelo mundo (`ptp-livros`, abril)

Dia 18 de abril é o Dia Nacional do Livro Infantil. A gente não ensina a ler: a gente lê muito, em voz alta, e deixa o livro ao alcance da mão.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:146 | Escolho um livro: qual combina comigo? | K:choose-a-book-and-read | K-951 copy 8 (other package) | 3EF03 3EF08 |
| src-1.txt:147 | O ônibus da leitura anda para a direita | K:left-to-right | K-917 copy 8 (other package) | 2EF03 |
| src-1.txt:148 | História, poema ou livro de fatos? | K:types-of-texts | K-938 copy 8 (other package) | 2EF08 |
| src-1.txt:149 | Do menor ao maior | K:order-by-size | comparar-tamanhos-animais-k034 | 3ET01 |
| src-1.txt:150 | Rasgou? A gente conserta! | K:repair-not-throw-away | K-976 copy 8 (other package) | 3ET02+ |
| src-1.txt:151 | Passo por cima do ursinho e desenho o meu | K:how-to-draw | como-desenhar-facil-k402-2 | 3CG05 2CG05 |

### 12. Povos indígenas: gente de hoje (`ptp-povos-indigenas`, abril)

Dia 19 de abril é o Dia dos Povos Indígenas. São muitos povos, com muitas línguas, e vivem hoje, na aldeia e na cidade. A gente não se fantasia: a gente escuta, come, brinca e aprende de onde vêm as palavras.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:161 | Palavras que vieram do tupi | K:picture-dictionary | K-913 copy 6 = 3 anos, 1 = 4 anos (new) | 3EO06+ |
| src-1.txt:162 | Um nome aqui, outro nome lá | K:ways-of-speaking | K-856 copy 8 (other package) | 3EO06 |
| src-1.txt:163 | Quantas frutas tem na cuia? | K:count-how-many | contar-figuras-frutas-k002 | 2ET07 |
| src-1.txt:165 | A comida da nossa terra | K:food-from-around-the-world | K-779 copy 8 (other package) | 3EO06 |
| src-1.txt:166 | Monto minha peteca | K:build-by-steps | K-106 copy 6 = 3 anos, 1 = 4 anos (new) | 2CG05+ 3CO03 |
| src-1.txt:164 | **HELD** Crianças indígenas de hoje brincam assim | K:indigenous-children-today | pt-social-n2 K-865 copy 8 (other package) | 3EO06 |

### 13. Bichos de casa, bichos amigos (`ptp-bichos-de-casa`, abril)

Quase toda criança tem uma história com um cachorro, um gato, um peixe ou uma formiga. Quem não tem bicho em casa cuida do bicho de brinquedo.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-1.txt:176 | O que é, o que é? Adivinhe o bicho | K:describe-and-say-more | K-928 copy 8 (other package) | 2EF01 3EF01+ |
| src-1.txt:177 | Em cima, embaixo, ao lado: cadê o gato? | K:position-words | palavras-de-posicao-animais-k064 | 2ET04 |
| src-1.txt:178 | Eu cuido e respeito | K:caring-for-animals | K-971 copy 8 (other package) | 2ET03 |
| src-1.txt:179 | Bicho de casa, bicho do sítio, bicho solto | K:animal-groups-homes | classificar-ciencias-facil-k204-2 | 3ET05 |
| src-1.txt:180 | O cachorro quer a bola | K:mazes | atividades-de-labirinto-k406 | 2CG05+ |

### 14. Quem faz o quê? (`ptp-profissoes`, maio)

O primeiro dia de maio é o Dia do Trabalho. A gente começa por quem está perto: a merendeira, o porteiro, a pessoa da limpeza. Todo trabalho serve para homem e para mulher, e ninguém precisa contar o que a família faz.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:11 | Um cartão para dizer obrigado | K:class-thank-you-note | K-880 copy 8 (other package) | 3EF05 |
| src-2.txt:12 | Três pãezinhos, por favor! | K:pretend-bakery | K-888 copy 6 = 3 anos, 1 = 4 anos (new) | 2ET07+ 3ET07 |
| src-2.txt:13 | Quem cuida da nossa escola? | K:school-helpers | K-961 copy 8 (other package) | 3ET06 |
| src-2.txt:14 | O que os bombeiros levam? | P:fire-brigade-kit | K-994 copy 6 = 3 anos, 1 = 4 anos (new) | 2ET05+ 3ET05+ |
| src-2.txt:15 | De quem é esta ferramenta? | K:community-helpers | associacao-ciencias-facil-k213-2 | 3ET05+ |
| src-2.txt:16 | O bombeiro chega ao caminhão | K:mazes | atividades-de-labirinto-facil-k405-8 | 2CG05+ |

### 15. Quem cuida de mim (`ptp-quem-cuida`, maio)

O segundo domingo de maio é o Dia das Mães, e nem toda criança mora com a mãe. Por isso a escola faz o Dia da Família: cada criança escolhe para quem vai o recado, e pode ser mais de uma pessoa. Em agosto vale o mesmo.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:26 | Um recado para quem eu quiser | K:my-own-message | K-190 copy 6 = 3 anos, 1 = 4 anos (new) | 3EF06 3EF09 |
| src-2.txt:27 | A mão que conta: uma coisa que eu gostei de fazer | K:tell-an-experience | K-927 copy 8 (other package) | 2EF05 3EF01 |
| src-2.txt:28 | Desenho e conto quem é da minha família | K:count-how-many | quem-sou-eu-k343 | 2ET07 |
| src-2.txt:29 | Famílias de muitos jeitos | K:many-kinds-of-families | K-714 copy 8 (other package) | 3ET06 3EO06 |
| src-2.txt:30 | De bebê a avó: como a gente cresce | K:human-life-cycle | K-471 copy 8 (other package) | 3ET06 |
| src-2.txt:31 | Quem me ajuda quando eu preciso? | K:trusted-adults | K-707 copy 8 (other package) | 2EF01 |
| src-2.txt:32 | Cada filhote acha o seu grande | K:mazes | atividades-de-labirinto-facil-k408-2 | 2CG05+ |

### 16. Formas e construções (`ptp-mat-formas`)

Placed, not planned here: YEAR-ADAPT.pt.math.md. 7 activities.

### 17. Casas de todo jeito (`ptp-casa`, maio)

Tem casa de tijolo, casa de madeira, prédio alto e casa em cima da água. A gente olha, constrói e brinca de casa, sem perguntar o tamanho da casa de ninguém.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:43 | Cadê o mosquito? A lagartixa sabe | K:read-picture-book | livrinhos-k629-cadeomosquito, livrinhos-k631-cadeomosquito | 2EF03+ 2EF04+ |
| src-2.txt:44 | Dentro do armário, atrás da porta | K:place-words | K-199 copy 6 = 3 anos, 1 = 4 anos (new) | 2ET04 |
| src-2.txt:45 | Telhado, parede, porta: que peça falta? | K:compose-shapes | K-109 copy 6 = 3 anos, 1 = 4 anos (new) | 2ET05 3ET05 |
| src-2.txt:46 | Casa, prédio, palafita: onde se mora? | K:homes-near-school | K-292 copy 6 = 3 anos, 1 = 4 anos (new) | 3EO06+ |
| src-2.txt:47 | Para que serve? Achei na cozinha | K:what-things-are-for | K-748 copy 6 = 3 anos, 1 = 4 anos (new) | 2ET05+ |
| src-2.txt:48 | Corta, queima, não é de comer | K:sharp-and-dangerous-things | K-902 copy 8 (other package) | 3CG04 2CG04+ |
| src-2.txt:49 | Passeio pela casa das formas | K:pre-writing-strokes | desenhos-pontilhados-facil-k430-3 | 2CG05 2EF09 |

### 18. Hoje tem feira! (`ptp-feira`, maio)

A feira tem cor, cheiro, voz alta e gente conhecida. A gente traz um pedaço dela para a sala: pega na mão, cheira, corta, prova se quiser.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:59 | Na feira: milho, banana e pão de queijo | K:read-picture-book | livrinhos-k629-nafeira, livrinhos-k631-nafeira | 2EF03+ |
| src-2.txt:60 | Olho a feira com calma | K:picture-talk | K-083 copy 8 (other package) | 3EF01 |
| src-2.txt:61 | Salada de frutas em quatro passos | K:numbered-steps-how-to | K-947 copy 8 (other package) | 2EF08+ 3EF07+ |
| src-2.txt:62 | Quantas bananas tem na banca? | P:harvest-table-count | K-984 copy 6 = 3 anos, 1 = 4 anos (new) | 2ET07+ 3ET07 |
| src-2.txt:63 | Sacola pesada, sacola leve | K:heavy-light | K-165 copy 6 = 3 anos, 1 = 4 anos (new) | 2ET01 3ET01 |
| src-2.txt:64 | Um prato de muitas cores | K:foods-that-help-me-grow | K-853 copy 6 = 3 anos, 1 = 4 anos (new) | 3CG04 2CG04+ |
| src-2.txt:65 | Caminho até a horta | K:pre-writing-strokes | grafismo-facil-vegetais-k385-3 | 2CG05 2EF09 |

### 19. Outra vez e outra vez: padrões (`ptp-mat-padroes`)

Placed, not planned here: YEAR-ADAPT.pt.math.md. 6 activities.

### 20. Bandeirinha, música e roda (`ptp-festa-junina`, junho)

As festas de junho são de muitas cidades, sobretudo no Nordeste. A gente enfeita, dança e come milho. Ninguém pinta dente de preto nem fala “errado”: gente da roça trabalha, canta e sabe muito. Quem não comemora brinca de roda e de bandeirinha.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:76 | Hoje tem festa! A vovó quer mais música | K:read-picture-book | livrinhos-k629-hojetemfesta, livrinhos-k631-hojetemfesta | 2EF03+ 2EF02+ |
| src-2.txt:77 | Bandeirinhas de todas as formas | K:shape-naming | pinte-conforme-o-resultado-k265 | 3ET05 |
| src-2.txt:78 | Dança de roda, dança de par | K:songs-from-around-the-world | K-791 copy 9 (other package) | 3EO06+ 3TS01+ |
| src-2.txt:79 | Fogueira a gente olha de longe | P:bonfire-distance | K-146 copy 6 = 3 anos, 1 = 4 anos (new) | 3CG04+ 2CG04+ |
| src-2.txt:80 | Dobro, corto e abro: minha bandeirinha | K:fold-and-cut-shapes | K-107 copy 6 = 3 anos, 1 = 4 anos (new) | 2CG05+ 3TS02+ |

### 21. Milho, bolo e mesa posta (`ptp-milho`, junho)

Um grão de milho dá uma planta mais alta que a gente e vira bolo, pamonha, cuscuz e fubá. Esta semana é de mão na massa: debulhar, plantar, misturar, pôr a mesa e comer junto.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:90 | Quem comeu o milho? Teatro de fantoches | K:characters-in-a-play | K-944 copy 8 (other package) | 2EF04 3EF04+ |
| src-2.txt:91 | Bolo de milho: o que vem primeiro? | P:baking-steps | K-987 copy 6 = 3 anos, 1 = 4 anos (new) | 3ET07+ 2ET06+ |
| src-2.txt:92 | O diário do pé de milho | K:seed-journal | K-702 copy 8 (other package) | 3ET04 |
| src-2.txt:93 | A mesa está posta: comemos juntos | K:shared-meal | K-969 copy 6 = 3 anos, 1 = 4 anos (new) | 3CG04 2EO01+ |
| src-2.txt:94 | Este bolo eu posso? A gente pergunta | K:food-allergies-keep-friends-safe | K-802 copy 6 = 3 anos, 1 = 4 anos (new) | 2EO01 |
| src-2.txt:95 | O pão sai do forno | K:pre-writing-strokes | desenhos-pontilhados-k425-7 | 2CG05 2EF09 |

### 22. Faz frio aí? Aqui faz calor! (`ptp-frio`, junho)

Em junho começa o inverno. No Sul pode fazer muito frio de manhã, no Norte continua quente e em muitos lugares é o tempo seco. A gente olha a nossa janela, não a do livro.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:105 | Quente e frio, aberto e fechado | K:opposites | antonimos-facil-k351-3 | 2EF01 2ET01 |
| src-2.txt:106 | Mais comprido ou mais curto? | K:compare-with-a-strip | K-164 copy 8 (other package) | 3ET01 |
| src-2.txt:107 | Isto é quente, isto é frio | K:weather-temperature | classificar-ciencias-facil-k211-2 | 2ET01+ 3ET01 |
| src-2.txt:108 | Que roupa eu visto hoje? | K:weather-ready | K-690 copy 6 = 3 anos, 1 = 4 anos (new) | 2CG04+ |
| src-2.txt:109 | O gelo virou água! | K:snow-ice-melt | K-747 copy 8 (other package) | 2ET02+ 3ET02 |
| src-2.txt:110 | Tosse no braço, mão com sabão | K:germ-busters | K-711 copy 8 (other package) | 3CG04 |
| src-2.txt:111 | Na loja de roupas: sigo o traço | K:pre-writing-strokes | desenhos-pontilhados-k428-8 | 2CG05 2EF09 |

### 23. A noite, a Lua e a lanterna (`ptp-noite`, julho)

Em julho anoitece cedo em grande parte do Brasil. Muita criança tem medo do escuro. A gente acende uma lanterna, faz sombra na parede e descobre que a noite também é bonita.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:121 | Faltou luz! Um coelho na parede | K:read-picture-book | livrinhos-k629-faltouluz, livrinhos-k631-faltouluz | 2EF03+ 2EF06+ |
| src-2.txt:122 | Uma cantiga de ninar em desenhos | P:song-in-pictures | K-155 copy 6 = 3 anos, 1 = 4 anos (new) | 2EF02+ |
| src-2.txt:123 | Manhã, tarde e noite: o meu dia | K:my-day | K-886 copy 8 (other package) | 2ET06 |
| src-2.txt:124 | Como a Lua está hoje? | K:moon-watch | K-098 copy 6 = 3 anos, 1 = 4 anos (new) | 3ET04 |
| src-2.txt:125 | Sombra grande, sombra pequena | K:flashlight-shadows | K-967 copy 6 = 3 anos, 1 = 4 anos (new) | 2ET02+ 3ET01+ |
| src-2.txt:126 | Dormir faz bem | K:sleep-play | K-706 copy 8 (other package) | 3CG04 2CG04+ |
| src-2.txt:127 | O foguete vai até as estrelas | K:pre-writing-strokes | desenhos-pontilhados-facil-k419-3 | 2CG05 2EF09 |

### 24. Era uma vez… e depois? (`ptp-historias`, julho)

Na volta das férias a turma quer contar. A gente lê, faz teatro, muda o fim e escreve o que as crianças inventam, com as palavras delas.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-2.txt:137 | Os três porquinhos: começo, meio e fim | K:retell-beginning-middle-end | K-941 copy 8 (other package) | 3EF04 |
| src-2.txt:138 | Eu conto, você escreve | K:dictate-a-story | K-907 copy 8 (other package) | 2EF06+ 3EF05 3EF06 |
| src-2.txt:139 | O tatu procura uma cama | K:problem-and-solution | K-942 copy 8 (other package) | 2EF04 |
| src-2.txt:140 | Pequeno, médio, grande | K:order-by-size | comparar-tamanhos-brinquedos-k036 | 3ET01 |
| src-2.txt:141 | Como ele se sente nesta hora? | K:feel-with-a-character | K-193 copy 8 (other package) | 3EO01 |
| src-2.txt:142 | Desenho um sapo e invento a história dele | K:how-to-draw | como-desenhar-facil-k403-7 | 3CG05 2CG05 |

### 25. Brincar é coisa séria (`ptp-brincadeiras`, agosto)

Brincar é um direito e é como a criança aprende. Nesta semana a gente troca brincadeiras: a de hoje, a da avó, a da rua. Nenhum brinquedo é só de menino ou só de menina.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:11 | Eu explico, vocês brincam | K:teach-a-game | K-086 copy 8 (other package) | 3EO04 3EF01 |
| src-3.txt:12 | Boneca, bola, boneca, bola: e agora? | K:patterns | padroes-brinquedos-k048 | 3CO01 |
| src-3.txt:13 | Empurro ou puxo? | K:push-pull | K-694 copy 6 = 3 anos, 1 = 4 anos (new) | 3ET02+ |
| src-3.txt:14 | A bola desce a rampa e acerta o balde | K:ramp-to-target | K-697 copy 6 = 3 anos, 1 = 4 anos (new) | 3ET02+ |
| src-3.txt:15 | Brinquedo é de todo mundo | K:things-for-everyone | K-103 copy 6 = 3 anos, 1 = 4 anos (new) | 3EO06+ 3EO01+ |
| src-3.txt:16 | Espero a minha vez no balanço | K:take-turns-share | K-713 copy 8 (other package) | 2EO03 |
| src-3.txt:17 | A rabiola da pipa dá voltas | K:pre-writing-strokes | desenhos-pontilhados-facil-k424-6 | 2CG05 2EF09 |

### 26. Grande, comprido, pesado (`ptp-mat-comprido-pesado`)

Placed, not planned here: YEAR-ADAPT.pt.math.md. 6 activities.

### 27. Quem me contou foi a minha avó (`ptp-folclore`, agosto)

O dia 22 de agosto é o Dia do Folclore: o que o povo conta, canta e brinca, de boca em boca. A gente diz sempre “contam que…”. São lendas, não são bichos de verdade, e nenhuma delas vem buscar criança.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:28 | As pegadas do Curupira | K:tale-characters | NEEDS pt-theme-1 | 3EO06 2EF04 |
| src-3.txt:29 | Batatinha quando nasce: dois jeitos de dizer | K:one-rhyme-two-ways | K-855 copy 8 (other package) | 3EF02 3EO06 |
| src-3.txt:30 | As setas mostram o caminho | K:arrow-code-paths | K-958 copy 8 (other package) | 3CO03 |
| src-3.txt:31 | Pegadas na areia: quem passou? | P:snow-tracks | K-990 copy 6 = 3 anos, 1 = 4 anos (new) | 3ET01+ |
| src-3.txt:32 | Um círculo que vira gente, que vira bicho | K:turn-a-shape-into-a-picture | K-770 copy 8 (other package) | 3TS02 |

### 28. Bom dia, sítio! (`ptp-sitio`, agosto)

Galo, vaca, cabra, pato: muita criança conhece pelo livro, muita conhece de perto. Quem mora no campo é o professor desta semana. Gente do campo planta, cuida e sabe ler o tempo.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:42 | Bom dia, sol! Bom dia, galo! | K:read-picture-book | livrinhos-k629-bomdia, livrinhos-k631-bomdia | 2EF03+ 2EF02+ |
| src-3.txt:43 | Quantos de cada bicho? | K:classify-count-kinds | contar-figuras-animais-k013 | 3ET07 2ET07+ |
| src-3.txt:44 | Quem é filhote de quem? | K:animal-babies | associacao-ciencias-facil-k205-2 | 3ET05 |
| src-3.txt:45 | O que cada bicho come? | K:animal-food | K-691 copy 8 (other package) | 2ET03+ |
| src-3.txt:46 | De onde vem a farinha? E o queijo? | K:from-the-farm-not-the-factory | K-094 copy 8 (other package) | 3ET02+ |
| src-3.txt:47 | O cordeiro chega ao capim | K:mazes | atividades-de-labirinto-facil-k405-2 | 2CG05+ |

### 29. Mistura, pinta e olha (`ptp-cores`, setembro)

A gente não faz enfeite igual para todo mundo. A gente mistura, espalha, erra, gosta e conta o que fez. Cada trabalho é de quem fez, com nome atrás e sem “consertar”.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:57 | Nossa mostra: olho, comparo e conto | K:share-and-celebrate | K-881 copy 8 (other package) | 3EF01 3EO04 |
| src-3.txt:58 | Igual ou diferente? As cores | K:same-different-visual | discriminacao-visual-facil-cores-k039-3 | 2ET01+ 3ET01 |
| src-3.txt:59 | Do que a gente precisa para pintar? | K:art-materials-and-tools | K-082 copy 6 = 3 anos, 1 = 4 anos (new) | 3TS02 |
| src-3.txt:60 | Dá para ver do outro lado? | K:see-through-or-not | K-054 copy 6 = 3 anos, 1 = 4 anos (new) | 3ET01 2ET01+ |
| src-3.txt:61 | Caminhos de todas as cores | K:pre-writing-strokes | grafismo-facil-cores-k236-34 | 2CG05 2EF09 |
| src-3.txt:62 | Um camaleão de todas as cores | K:how-to-draw | como-desenhar-facil-k401-3 | 3CG05 |

### 30. O lugar onde eu moro (`ptp-lugar`, setembro)

No dia 7 de setembro muita cidade tem desfile e muita criança pergunta por quê. A gente começa pelo que ela conhece: a rua, a praça, a feira, o rio. Aqui é o Brasil, e o Brasil tem muitos lugares.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:72 | As placas da minha rua | K:print-around-us | K-905 copy 8 (other package) | 2EF07 3EF07 |
| src-3.txt:73 | A sala vista de cima | K:birds-eye-view | K-563 copy 6 = 3 anos, 1 = 4 anos (new) | 2ET04+ 3ET04+ |
| src-3.txt:74 | O que tem na cidade? E no campo? | K:town-and-country | K-777 copy 8 (other package) | 3EO06+ |
| src-3.txt:75 | Um passeio aqui pertinho | K:visit-nearby | K-173 copy 6 = 3 anos, 1 = 4 anos (new) | 2EF05+ 3ET06+ |
| src-3.txt:76 | De bicicleta até o parquinho | K:mazes | atividades-de-labirinto-k405-14 | 2CG05+ |

### 31. Vou de quê? Trânsito e transportes (`ptp-transito`, setembro)

De 18 a 25 de setembro é a Semana Nacional de Trânsito. Criança desta idade não atravessa sozinha, nem com semáforo. A gente treina uma coisa só, muitas vezes: parar, olhar e dar a mão.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:86 | Minha bicicleta: a buzina é o pato! | K:read-picture-book | livrinhos-k629-minhabicicleta, livrinhos-k631-minhabicicleta | 2EF03+ 2EF04+ |
| src-3.txt:87 | O maior e o menor: quem ganha? | K:compare-size-extremes | comparar-tamanhos-veiculos-k040 | 3ET01 2ET01+ |
| src-3.txt:88 | Na terra, na água ou no ar? | K:transport-flying | classificar-ciencias-facil-k210-2 | 3ET05 2ET05+ |
| src-3.txt:89 | Pare, olhe e dê a mão | K:road-safety | educacao-no-transito-facil-k369-7 | 2EO06+ |
| src-3.txt:90 | Capacete, cinto e assento | K:safety-gear | K-803 copy 8 (other package) | 2CG04 3CG04 |
| src-3.txt:91 | Cada carro na sua estrada | K:pre-writing-strokes | grafismo-facil-veiculos-k244 | 2CG05 2EF09 |

### 32. A flor abriu, o ipê também (`ptp-primavera`, setembro)

No dia 21 de setembro é o Dia da Árvore e logo depois começa a primavera. Em alguns lugares o ipê já floriu na seca, em outros a chuva ainda não chegou. A gente olha a nossa árvore.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:101 | Palavra comprida, palavra curta | K:long-and-short-words | K-904 copy 8 (other package) | 3EF02 |
| src-3.txt:102 | Coroa de flores: amarela, branca, amarela | P:flower-wreath-pattern | K-147 copy 6 = 3 anos, 1 = 4 anos (new) | 3CO01 |
| src-3.txt:103 | O ipê fica amarelo na seca | K:our-tree-through-the-year | K-962 copy 8 (other package) | 2ET02+ 3ET04+ |
| src-3.txt:104 | Do que a planta precisa? | K:plant-needs | partes-da-planta-k376 | 2ET03+ |
| src-3.txt:105 | Nossa horta no caixote | K:kita-garden | K-972 copy 8 (other package) | 2ET03 |
| src-3.txt:106 | O vaso de flor | K:pre-writing-strokes | desenhos-pontilhados-facil-k425-4 | 2CG05 2EF09 |

### 33. Pequenininhos do jardim (`ptp-bichinhos`, setembro)

Criança desta idade enxerga a formiga antes da árvore. A gente deita no chão, usa a lupa e aprende a olhar sem pegar. Cada bichinho tem um trabalho no jardim.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-3.txt:116 | Vem, formiga! O bolo sumiu | K:read-picture-book | livrinhos-k629-vemformiga, livrinhos-k631-vemformiga | 2EF03+ 2EF06+ |
| src-3.txt:117 | Formiga de verdade ou de história? | K:fact-book-or-story-book | K-744 copy 6 = 3 anos, 1 = 4 anos (new) | 3EF07 2EF08+ 3ET03+ |
| src-3.txt:118 | Onde tem mais bichinhos? | K:compare-groups | comparar-grupos-animais-k008 | 2ET07 3ET07 |
| src-3.txt:119 | Quem mora embaixo da folha? | K:garden-minibeasts | K-973 copy 8 (other package) | 2ET03 3ET04 |
| src-3.txt:120 | Da lagarta à borboleta | P:caterpillar-to-butterfly | K-996 copy 6 = 3 anos, 1 = 4 anos (new) | 2ET06+ |
| src-3.txt:121 | O caracol chega ao morango | K:mazes | atividades-de-labirinto-facil-k405-3 | 2CG05+ |

### 34. Dia de ser criança (`ptp-crianca`, outubro)

O dia 12 de outubro é o Dia das Crianças. O melhor presente da escola é tempo: para brincar, escolher e ser ouvido. E dia 15 a gente diz obrigado a quem ensina.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:11 | Eu gosto, você não: tudo bem | K:opinions-i-hear | K-197 copy 8 (other package) | 3EO04 3EO01 |
| src-4.txt:12 | Pergunto à turma: do que vamos brincar? | K:make-a-picture-graph | K-823 copy 8 (other package) | 3ET08 3ET07 |
| src-4.txt:13 | Toda criança tem direitos | K:rights-of-every-child | K-751 copy 8 (other package) | 3EO01 |
| src-4.txt:14 | O meu espaço e o seu espaço | K:space-bubble | K-710 copy 8 (other package) | 2EO06 |
| src-4.txt:15 | É justo para todo mundo? | K:fair-for-everyone | K-721 copy 8 (other package) | 3EO07+ 2EO07+ |
| src-4.txt:16 | Bolo e balões para todas as crianças | K:pre-writing-strokes | desenhos-pontilhados-facil-k425-3 | 2CG05 2EF09 |

### 35. O mercadinho e os jogos (`ptp-mat-mercadinho`)

Placed, not planned here: YEAR-ADAPT.pt.math.md. 7 activities.

### 36. A nossa banda (`ptp-musica`, outubro)

Toda panela é tambor, toda criança tem ritmo. A gente toca, para, escuta e toca de novo. Não é ensaio para festa nenhuma: a música já é a festa.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:27 | Minha banda: tambor, violão e panela | K:read-picture-book | livrinhos-k629-minhabanda, livrinhos-k631-minhabanda | 2EF03+ 2EF02+ |
| src-4.txt:28 | Faço o som com a boca | K:make-the-sounds | K-186 copy 8 (other package) | 3TS03 2EF02+ |
| src-4.txt:29 | Voz baixinha, voz normal, voz forte | K:voice-that-fits | K-930 copy 8 (other package) | 3TS03+ |
| src-4.txt:30 | Bate, bate, para: o ritmo tem ordem | K:patterns | padroes-formas-k049 | 3CO01 |
| src-4.txt:31 | Meu chocalho tem som | K:build-instruments | K-784 copy 8 (other package) | 2TS01 3TS01 |
| src-4.txt:32 | As notas passeiam pelo ar | K:pre-writing-strokes | grafismo-facil-musica-k386-3 | 2CG05 2EF09 |

### 37. Quem mora na mata? (`ptp-mata`, outubro)

O Brasil tem muita mata e muita gente que nunca entrou numa. A gente começa pela árvore do pátio: ela também é casa. Depois vêm a onça, o tatu, a arara e a rã.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:42 | E agora, onça? O tatu virou bola | K:read-picture-book | livrinhos-k629-eagoraonca, livrinhos-k631-eagoraonca | 2EF03+ 2EF04+ |
| src-4.txt:43 | Quantos bichos eu achei? | K:count-how-many | contar-figuras-animais-k007 | 2ET07 3ET07 |
| src-4.txt:44 | Ninho, toca, colmeia: quem mora onde? | K:animal-groups-homes | habitat-dos-animais-k383 | 3ET05 |
| src-4.txt:45 | Uma casa para a rã | K:animal-home | K-692 copy 6 = 3 anos, 1 = 4 anos (new) | 2ET03 |
| src-4.txt:46 | Bingo da mata: o que eu acho? | K:nature-with-all-senses | K-998 copy 6 = 3 anos, 1 = 4 anos (new) | 3ET04 |
| src-4.txt:47 | A coruja volta para a árvore | K:mazes | atividades-de-labirinto-facil-k405-7 | 2CG05+ |

### 38. Onda vai, onda vem (`ptp-mar`, novembro)

Tem criança que mora na praia e tem criança que nunca viu o mar. As duas podem ouvir uma concha, soprar um barquinho e sentir a água salgada na ponta do dedo.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:57 | O balde, a onda e o caranguejo | K:read-picture-book | livrinhos-k629-obalde, livrinhos-k631-obalde | 2EF03+ 2EF05+ |
| src-4.txt:58 | De quem é esta sombra no fundo do mar? | K:shadow-closure | associacao-visual-facil-vida-marinha-k057 | 3ET01 |
| src-4.txt:59 | Some na água? Sal e areia | K:what-dissolves | K-045 copy 8 (other package) | 3ET02 2ET02+ |
| src-4.txt:60 | Nosso barquinho boia? | K:boat-test | K-700 copy 6 = 3 anos, 1 = 4 anos (new) | 2ET02+ 3ET02 |
| src-4.txt:61 | O vento está fraco ou forte? | K:wind-watch | K-688 copy 6 = 3 anos, 1 = 4 anos (new) | 2ET02 3ET04 |
| src-4.txt:62 | O passeio da estrela-do-mar | K:pre-writing-strokes | desenhos-pontilhados-facil-k427-5 | 2CG05 2EF09 |

### 39. Nossa casa grande (`ptp-planeta`, novembro)

A criança pequena não conserta o planeta, e a gente não põe esse peso nela. Ela aprende um gesto que dá certo hoje: fechar, apagar, juntar, usar de novo.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:72 | O que este cartaz pede? | K:posters-persuade | K-949 copy 8 (other package) | 2EF07+ 3EF07 |
| src-4.txt:73 | Cada coisa na sua lixeira | K:recycling | coleta-seletiva-facil-k357-7 | 3ET05 2ET05+ |
| src-4.txt:74 | Fecho a torneira, apago a luz | K:good-for-tomorrow | K-778 copy 8 (other package) | 3ET03+ |
| src-4.txt:75 | A casca vira terra | P:peel-to-soil | K-151 copy 8 (other package) | 2ET03+ 3ET02 |
| src-4.txt:76 | A lagoa ficou limpa | K:pre-writing-strokes | desenhos-pontilhados-facil-k425-5 | 2CG05 2EF09 |

### 40. Tambor, conta e abraço (`ptp-consciencia-negra`, novembro)

O dia 20 de novembro é o Dia Nacional de Zumbi e da Consciência Negra, feriado no Brasil inteiro. Para os pequenos ele fala de beleza, de música, de palavras e de respeito. Bonecas, livros e heróis negros ficam na sala o ano inteiro, não só hoje.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:86 | Palavras que vieram da África | K:my-new-words | K-895 copy 6 = 3 anos, 1 = 4 anos (new) | 3EO06+ |
| src-4.txt:87 | Contas coloridas: repete e continua | K:patterns-around-us | K-166 copy 6 = 3 anos, 1 = 4 anos (new) | 3CO01 2ET01 |
| src-4.txt:88 | Cada pessoa tem o seu jeito | K:everyone-learns-their-way | K-852 copy 8 (other package) | 3EO05 3EO01 |
| src-4.txt:90 | Um tambor para a nossa roda | K:build-instruments | K-784 copy 9 (other package) | 2TS01 3TS01 |
| src-4.txt:91 | Uma coroa para cada cabeça | K:pre-writing-strokes | desenhos-pontilhados-facil-k423-3 | 2CG05 2EF09 |
| src-4.txt:89 | **HELD** Qual lápis é o meu? Muitos tons de pele | K:me-and-a-friend | NEEDS pt-theme-2 | 2EO05 3EO05 |

### 41. Quem comemora, conta (`ptp-quem-comemora`, dezembro)

Dezembro tem Natal em muitas casas, outra festa em algumas e nenhuma em outras. A escola não reza e não proíbe: quem comemora conta, quem não comemora também conta do que gosta. O que é de todos: luz, comida, música e ajuda.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:101 | Um convite para vir à nossa sala | K:write-for-a-reason | K-879 copy 8 (other package) | 3EF06 |
| src-4.txt:102 | Quantas noites faltam? | K:simple-calendar | K-137 copy 8 (other package) | 2ET06+ 3ET07 |
| src-4.txt:103 | Na minha casa, a gente gosta de… | K:family-traditions | K-978 copy 6 = 3 anos, 1 = 4 anos (new) | 3ET06+ 3EO06 |
| src-4.txt:104 | Festas daqui e de lá: quem comemora conta | K:festivals-of-the-world | K-965 copy 8 (other package) | 3EO06+ |
| src-4.txt:105 | Quem precisa de uma ajuda? | K:helping-others | K-786 copy 6 = 3 anos, 1 = 4 anos (new) | 2EO01 3EO03+ |
| src-4.txt:106 | O carteiro entrega o convite | K:mazes | atividades-de-labirinto-k405-18 | 2CG05+ |

### 42. Olha como eu cresci! (`ptp-tchau`, dezembro)

A gente não faz formatura nem prova. A gente olha a primeira pintura e a última, mede a parede de novo, ri das fotos e se despede com calma, porque despedida também se aprende.

| Line | Lesson | Point | Page | Goals |
|---|---|---|---|---|
| src-4.txt:116 | Minha página de lembranças | K:goodbye-kindergarten | K-590 copy 6 = 3 anos, 1 = 4 anos (new) | 2EF05+ 3EF01 |
| src-4.txt:117 | O tênis não serve mais! | K:grows-along | K-131 copy 6 = 3 anos, 1 = 4 anos (new) | 3ET01 2ET01+ |
| src-4.txt:118 | Amigo é quem… | K:staying-friends | K-074 copy 6 = 3 anos, 1 = 4 anos (new) | 3EO03 |
| src-4.txt:119 | Ainda não consigo, mas estou tentando | K:keep-trying | K-870 copy 8 (other package) | 2EO02 3EO02 |
| src-4.txt:120 | O barquinho chega à ilha: boas férias! | K:mazes | atividades-de-labirinto-facil-k407-3 | 2CG05+ |

+ = row wanted, see below.

## Goals of the BNCC, EI02 and EI03

| Goal | Taught in (week: lesson) |
|---|---|
| EI02CG04 | cuidar-de-mim: Primeiro a meia, depois o tênis; transito: Capacete, cinto e assento; verao: Água quando tenho sede; and 6 more |
| EI02CG05 | boas-vindas: Caminhos para chegar à minha sala; carnaval: As fitas dançam no ar; verao: A onda que se enrola; and 33 more |
| EI02EF01 | boas-vindas: Oi! Eu sou a Helena. E você?; bichos-de-casa: O que é, o que é? Adivinhe o bicho; quem-cuida: Quem me ajuda quando eu preciso?; and 5 more |
| EI02EF02 | mat-quantos-somos: Como termina a rima?; mat-padroes: Palmas e rimas: Rei, capitão; meu-corpo: Dedo mindinho, seu vizinho; and 7 more |
| EI02EF03 | livros: O ônibus da leitura anda para a direita; carnaval: É Carnaval! A vovó, o Davi e o bigode do gato; verao: Quem entra na água? O gato, a arara e a capivara; and 12 more |
| EI02EF04 | milho: Quem comeu o milho? Teatro de fantoches; historias: O tatu procura uma cama; folclore: As pegadas do Curupira; and 6 more |
| EI02EF05 | quem-cuida: A mão que conta: uma coisa que eu gostei de fazer; lugar: Um passeio aqui pertinho; mar: O balde, a onda e o caranguejo; and 1 more |
| EI02EF06 | noite: Faltou luz! Um coelho na parede; historias: Eu conto, você escreve; bichinhos: Vem, formiga! O bolo sumiu |
| EI02EF07 | lugar: As placas da minha rua; mat-mercadinho: O que diz a placa?; planeta: O que este cartaz pede? |
| EI02EF08 | livros: História, poema ou livro de fatos?; feira: Salada de frutas em quatro passos; bichinhos: Formiga de verdade ou de história? |
| EI02EF09 | boas-vindas: Caminhos para chegar à minha sala; carnaval: As fitas dançam no ar; verao: A onda que se enrola; and 18 more |
| EI02EO01 | minha-sala: Palavras de sol e palavras de nuvem; milho: Este bolo eu posso? A gente pergunta; quem-comemora: Quem precisa de uma ajuda?; and 1 more |
| EI02EO02 | tchau: Ainda não consigo, mas estou tentando; sou-eu: Já sei fazer isto e isto estou aprendendo; emocoes: Cheiro a flor, sopro a vela |
| EI02EO03 | minha-sala: Hoje é minha vez de ajudar; brincadeiras: Espero a minha vez no balanço; mat-quantos-somos: Agora é a sua vez, agora é a minha |
| EI02EO04 | boas-vindas: Oi! Eu sou a Helena. E você? |
| EI02EO05 | sou-eu: No que a gente é igual? No que é diferente? |
| EI02EO06 | minha-sala: Nossos combinados em desenhos; crianca: O meu espaço e o seu espaço; mat-mercadinho: Jogo o dado e ando; and 3 more |
| EI02EO07 | emocoes: Duas crianças e um carrinho; crianca: É justo para todo mundo? |
| EI02ET01 | feira: Sacola pesada, sacola leve; frio: Quente e frio, aberto e fechado; consciencia-negra: Contas coloridas: repete e continua; and 12 more |
| EI02ET02 | verao: No sol ou na sombra: onde está quente?; chuva: Quanta água caiu hoje?; mar: O vento está fraco ou forte?; and 6 more |
| EI02ET03 | bichos-de-casa: Eu cuido e respeito; primavera: Nossa horta no caixote; bichinhos: Quem mora embaixo da folha?; and 4 more |
| EI02ET04 | bichos-de-casa: Em cima, embaixo, ao lado: cadê o gato?; casa: Dentro do armário, atrás da porta; boas-vindas: Onde eu como? Onde lavo as mãos?; and 1 more |
| EI02ET05 | casa: Telhado, parede, porta: que peça falta?; mat-formas: Redondo ou quadrado?; mat-formas: Brincamos com o tangram; and 8 more |
| EI02ET06 | noite: Manhã, tarde e noite: o meu dia; carnaval: Frevo rápido, cantiga de ninar devagar; cuidar-de-mim: Primeiro a meia, depois o tênis; and 4 more |
| EI02ET07 | povos-indigenas: Quantas frutas tem na cuia?; quem-cuida: Desenho e conto quem é da minha família; bichinhos: Onde tem mais bichinhos?; and 13 more |
| EI02ET08 | mat-quantos-somos: Quantos vieram hoje?; mat-mercadinho: Contamos de muitos jeitos |
| EI02TS01 | musica: Meu chocalho tem som; consciencia-negra: Um tambor para a nossa roda |
| EI03CG02 | mat-formas: O circuito: por cima, por baixo, por dentro; meu-corpo: Estátua! Paro e respiro |
| EI03CG03 | sou-eu: Meu boneco corre, pula e senta; mat-comprido-pesado: Rastejo como a cobra, ando na ponta dos pés; mat-mercadinho: Inventamos um jogo |
| EI03CG04 | verao: Água quando tenho sede; meu-corpo: Depois de correr: o que eu sinto?; cuidar-de-mim: Escovo os dentes; and 9 more |
| EI03CG05 | livros: Passo por cima do ursinho e desenho o meu; historias: Desenho um sapo e invento a história dele; cores: Um camaleão de todas as cores; and 1 more |
| EI03EF01 | minha-sala: Agora eu falo, agora você fala; sou-eu: Gosto muito, gosto mais ainda; emocoes: Como estou hoje? Meu rosto no quadro; and 7 more |
| EI03EF02 | meu-corpo: Dedo mindinho, seu vizinho; folclore: Batatinha quando nasce: dois jeitos de dizer; primavera: Palavra comprida, palavra curta; and 1 more |
| EI03EF03 | livros: Escolho um livro: qual combina comigo? |
| EI03EF04 | historias: Os três porquinhos: começo, meio e fim; milho: Quem comeu o milho? Teatro de fantoches |
| EI03EF05 | profissoes: Um cartão para dizer obrigado; historias: Eu conto, você escreve |
| EI03EF06 | quem-cuida: Um recado para quem eu quiser; historias: Eu conto, você escreve; quem-comemora: Um convite para vir à nossa sala |
| EI03EF07 | lugar: As placas da minha rua; bichinhos: Formiga de verdade ou de história?; planeta: O que este cartaz pede?; and 3 more |
| EI03EF08 | livros: Escolho um livro: qual combina comigo? |
| EI03EF09 | sou-eu: As letras que são minhas; quem-cuida: Um recado para quem eu quiser |
| EI03EO01 | historias: Como ele se sente nesta hora?; crianca: Eu gosto, você não: tudo bem; crianca: Toda criança tem direitos; and 3 more |
| EI03EO02 | sou-eu: Já sei fazer isto e isto estou aprendendo; tchau: Ainda não consigo, mas estou tentando; emocoes: Cheiro a flor, sopro a vela |
| EI03EO03 | tchau: Amigo é quem…; mat-quantos-somos: Corre cutia; mat-mercadinho: Inventamos um jogo; and 1 more |
| EI03EO04 | brincadeiras: Eu explico, vocês brincam; cores: Nossa mostra: olho, comparo e conto; crianca: Eu gosto, você não: tudo bem |
| EI03EO05 | sou-eu: No que a gente é igual? No que é diferente?; consciencia-negra: Cada pessoa tem o seu jeito; meu-corpo: Onde o meu corpo dobra? |
| EI03EO06 | povos-indigenas: Um nome aqui, outro nome lá; povos-indigenas: A comida da nossa terra; quem-cuida: Famílias de muitos jeitos; and 11 more |
| EI03EO07 | emocoes: Duas crianças e um carrinho; crianca: É justo para todo mundo? |
| EI03ET01 | livros: Do menor ao maior; feira: Sacola pesada, sacola leve; frio: Mais comprido ou mais curto?; and 13 more |
| EI03ET02 | frio: O gelo virou água!; mar: Some na água? Sal e areia; mar: Nosso barquinho boia?; and 8 more |
| EI03ET03 | bichinhos: Formiga de verdade ou de história?; planeta: Fecho a torneira, apago a luz |
| EI03ET04 | chuva: Como está o tempo hoje?; milho: O diário do pé de milho; noite: Como a Lua está hoje?; and 5 more |
| EI03ET05 | minha-sala: Um desenho para cada caixa; cuidar-de-mim: Meias de duas em duas; bichos-de-casa: Bicho de casa, bicho do sítio, bicho solto; and 11 more |
| EI03ET06 | profissoes: Quem cuida da nossa escola?; quem-cuida: Famílias de muitos jeitos; quem-cuida: De bebê a avó: como a gente cresce; and 2 more |
| EI03ET07 | profissoes: Três pãezinhos, por favor!; feira: Quantas bananas tem na banca?; sitio: Quantos de cada bicho?; and 14 more |
| EI03ET08 | crianca: Pergunto à turma: do que vamos brincar?; chuva: Quanta água caiu hoje? |
| EI03TS01 | chuva: A gente faz chuva com as mãos; musica: Meu chocalho tem som; consciencia-negra: Um tambor para a nossa roda; and 1 more |
| EI03TS02 | folclore: Um círculo que vira gente, que vira bicho; cores: Do que a gente precisa para pintar?; mat-padroes: O varal de bandeirinhas e lanternas; and 2 more |
| EI03TS03 | chuva: Que som é esse? Escuto e imito; chuva: A gente faz chuva com as mãos; musica: Faço o som com a boca; and 1 more |

The ten goals that are ruled out for these ages stand in `curriculum-rulings/pt.json`: EI02CG01, CG02, CG03, TS02, TS03 and EI03CG01 among them; most are worked at all the same in the yard and with the hands.

## Packages for Sunday

The table of ALL Brazilian packages with prefixes, numbers and the order of the writers: `stage-p/pt/PACKAGES-SUNDAY.md`. It goes before this chapter where they differ.

### Page writers: two halves

The 58 page types are cut after the week of the milho; no type stands on both sides.

| Package | What | Own weeks | Page types | Sibling | NEEDS | Own numbers | Prefix | Texts and facts that belong to it |
|---|---|---|---|---|---|---|---|---|
| PT1 | 3 and 4 years, February to June | 18, boas-vindas to milho | 30 | 30 | 0 | none | ywf | hook and shelf, words of Carnaval and the mask, birthday train, statue, sounds of the house, rain pot, socks and dressing order, faces and one toy for two, words from Tupi, peteca, bakery, fire engine, message of one’s own, four kinds of homes, market stall and heavy bag, paper fire, bandeirinha, bolo de milho, table and allergies |
| PT2 | 3 and 4 years, end of June to December | 19, frio to tchau | 28 | 26 | 2 (pt-theme-1, pt-theme-2) | K-868, K-869 | ywm | clothes after the window, lullaby, Moon and torch, push and pull, ramp, toys for everyone, Curupira, prints in the sand, painting tools, looking through, room from above, small walk, flower wreath, two ant books, butterfly, frog’s home, bingo, boats and wind, words from Africa, beads, skin colours (built, not published), day at home, helping, memory page, growing, friends |

PT1, in the order of the weeks: K-149 · K-140 · K-993 · K-992 · K-871 · K-091 · K-219 · K-903 · K-689 · K-989 · K-991 · K-113 · K-873 · K-913 · K-106 · K-888 · K-994 · K-190 · K-199 · K-109 · K-292 · K-748 · K-984 · K-165 · K-853 · K-146 · K-107 · K-987 · K-969 · K-802.

PT2, in the order of the weeks: K-690 · K-155 · K-098 · K-967 · K-694 · K-697 · K-103 · K-990 · K-082 · K-054 · K-563 · K-173 · K-147 · K-744 · K-996 · K-692 · K-998 · K-700 · K-688 · K-895 · K-166 · K-978 · K-786 · K-590 · K-131 · K-074 · pt-theme-1 · pt-theme-2.

**Built elsewhere, only used here** (nothing to do for PT1 and PT2; the unit writer waits for them): Língua Portuguesa, package 1: K-922 · K-923 · K-782 · K-921 · K-170 · K-951 · K-917 · K-938 · K-856 · K-928 · K-880 · K-927 · K-083 · K-947 · K-944 · K-941 · K-907 · K-942 · K-193 · K-086 · K-855 · K-881 · K-905 · K-904 · K-197 · K-186 · K-930 · K-949 · K-879. World, package 1: K-981 · K-791 · K-712 · K-709 · K-705 · K-887 · K-003 · K-703 · K-159 · K-801 · K-001 · K-096 · K-084 · K-968 · K-708 · K-976 · K-779 · K-971 · K-961 · K-714 · K-471 · K-707 · K-902 · K-702 · K-747 · K-711 · K-706 · K-770 · K-691 · K-094 · K-777 · K-803 · K-962 · K-972 · K-973 · K-751 · K-710 · K-721 · K-784 · K-045 · K-778 · K-151 · K-852 · K-965 · K-870. Maths, package 1: K-134 · K-164 · K-886 · K-713 · K-958 · K-823 · K-137.

### Seam rules

- The names of children come from the common list and may repeat. Capivara, onça-pintada, tamanduá, joão-de-barro, mico: language; tartaruga, tatu-bola, jubarte, peixe-boi: readers; this plan names them in play and prints no fact on them.
- Língua Portuguesa prints Corre cutia, Dedo mindinho, Batatinha, Os três porquinhos, Quem comeu o milho? and the tatu Tatá: this plan plays them and never prints their text. K-121 (Saci, Iara, Boitatá, Curupira and their thing) belongs to Língua Portuguesa: K-868 tells only the footprints.
- World prints garden animals, the ipê, the horta, kinds of families, rights, helmet and road, hair (K-866), dances (K-791), feasts (K-965). Skin colour stands only on K-869.
- K-913 (words from Tupi) and K-895 (words from Africa) belong to this plan; a page of the 2.º or 3.º ano on the same subject takes other words or says the same origin.
- Rain pot (K-689), Moon diary (K-098), wind (K-688) and shadows (K-967) are built here for the youngest; the world plan has other types for 5 years and up.

### Unit writers: two packages

| Package | Units | Own weeks | Lessons | Waits for page package |
|---|---|---|---|---|
| UT1 | ptp-boas-vindas to ptp-milho | 18 | 106 | PT1; easy copies of PL1, PW1, PM1 |
| UT2 | ptp-frio to ptp-tchau | 19 | 112 | PT2; easy copies of PL1, PW1, PM1 |

The five maths weeks go to the unit writer UM1 (YEAR-ADAPT.pt.math.md). The words of the lessons are written into `scripts/units/notes/pt-*.js` as for the other languages; `node scripts/units/year/place-ready-themes.js --loc=pt` places every week whose words are there, with `place-ready-pt-themes.options.js` (exists). **Before that the crosswalk rows below go in**, else the program calls the goals “no row”. `node stage-p/pt/adapt-p/proof.js` shows with a copy of the crosswalk that nothing but unbuilt pages is missing. A held lesson: when its page has been read and is online, the lead moves it from `held` to `points` in the list and runs the program with `--replace`.

## HELD

| Lesson | Page | Unit | Who reads it first | What goes out in its place now |
|---|---|---|---|---|
| Crianças indígenas de hoje brincam assim | K-865 (world plan, easy copy 8) | ptp-povos-indigenas | members of Indigenous peoples | K-913 Palavras que vieram do tupi, K-106 Monto minha peteca, K-856, K-779: goal EI03EO06 is taught there |
| Qual lápis é o meu? Muitos tons de pele | K-869 (this plan) | ptp-consciencia-negra | a Black teacher, the same as for K-866 | K-852 Cada pessoa tem o seu jeito, K-887 (sou-eu), dolls, mirror and brown paints in the frame: goals EI02EO05 and EI03EO05 are taught there |

## Rulings

- **Every goal owed is taught**: 58 of 58 (EI02 without CG01, CG02, CG03, TS02, TS03 and EI03 without CG01: the ten rulings of pt-c1 in `docs/daily-teaching-system/curriculum-rulings/pt.json` stand and are not repeated). No new ruling was needed.
- **Three years first.** Of every sheet copy 6 (easy) is made for 3 years, copy 1 for 4 years. A mixed group sits at one table. The BNCC counts EI02 to 3 years and 11 months and EI03 from 4 years: a lesson names goals of both where both work on it.
- **Adaptação**: four weeks in February without a new demand each day; crying is allowed, the goodbye is short and never secret, a child may come for shorter hours. No reading, no writing is asked in the whole year.
- **Families**: no page presumes a mother, a father, a house, a car, a job. The message goes to whom the child wants. A child in an abrigo or in mourning chooses whether it takes part.
- **Feasts**: Carnaval, festa junina, Christmas and others are told as “quem comemora conta”. The school neither prays nor forbids. Every feast week has lessons a child can do whose family keeps no feast.
- **Povos indígenas** (Lei 11.645/2008, Lei 14.402/2022): the week goes out now with words that came from Tupi, manioc and its three names, food of the land and the peteca; none of these pages describes a people. The lesson on children of today (K-865) is HELD and stands in `held` of the unit. No headdress, no face paint, no “índio” as costume. The word “tupi” is said as the name of a language.
- **Consciência Negra** (Lei 10.639/2003, Lei 14.759/2023): the week goes out now with words from languages of Africa, beads as a pattern, the drum, everyone’s way of learning, a game from Moçambique without anyone leaving it. The page on skin colours (K-869) and the one on hair (K-866, world plan) wait for a Black teacher; the play with mirror, dolls and paint is in the frame of the week. For this age no chains, no punishment; black dolls, books and heroes stay in the room all year.
- **Capoeira, samba de roda, terreiro, Zumbi**: named to the adult only. No page of this year is about a religion of African origin.
- **Legends**: told in own words, said to be legends, never as a threat. The Saci of the books appears without a pipe; the Curupira without hunters and weapons. No Cuca, no homem do saco, no Boi da cara preta.
- **Food**: tasting is free. Allergies are asked first. No popcorn, peanuts, hard sweets and no whole grape, cherry tomato or jabuticaba under four years (SBP); round fruit is cut lengthwise in four. No honey is an extra line for groups with babies.
- **Small parts**: grains, beads, bottle tops are used at the table with an adult and counted before and after; balloons of rubber are not used at all.
- **Water**: an adult within an arm’s length; basins are emptied and turned over (dengue). **Animals**: no hand under stones and wood (scorpions), caterpillars are looked at only. **Fire**: a paper fire; releasing a balloon is a crime (Lei 9.605/1998, art. 42).
- **Emergency**: SAMU 192, bombeiros 193, polícia 190: only 193 stands on a page of this year, at level 3; the child tells an adult first.
- **Bodies**: no kiss, hug or lap without the yes of the child. What a child tells is believed and taken to the direção the same day (Conselho Tutelar, Disque 100).
- **The calendar** of 2027: weeks 1 to 4 in February, Carnaval on 8 and 9 February, two weeks of holiday in July, last week about 10 December. Pages carry no year. A school whose year begins later leaves out “Sol, água e sombra” or “O mar”, the two weeks that nothing else needs.

## Weeks of the northern years and of Mexico: dropped

| Dropped | Reason |
|---|---|
| Winter with snow, sledges, birds at the feeder (northern years) | No snow in Brazil but on single days in the South; “Faz frio aí? Aqui faz calor!” in June: ice in a tray, clothes after the window. |
| Autumn leaves and mushrooms, Halloween | No season of the kind; the seed, the ipê in the dry months and the forest stand in September and October. No page with witches is used. |
| Lucia, San Martino, Befana, Día de Muertos, posadas | Customs of other countries. In December: “Quem comemora, conta”. |
| Easter as a week | Moves from year to year and belongs to the families; books stand around it. Published pages with eggs and rabbits are not used. |
| Dia das Mães and Dia dos Pais as weeks | One week “Quem cuida de mim” (Dia da Família) in May: the child chooses who gets the message. In August the same page is offered again; nothing is printed for “papai”. |
| 7 de setembro with flag and parade | Told from the 1.º ano on; for 3 and 4 years the week is the place where I live. |
| Festa junina with straw hat, painted teeth and “fala errada” | A caricature of country people. Music, bandeirinhas, milho and the dance in pairs that change stay. |
| Dia do Índio with paper headdress | Replaced by Lei 14.402/2022 and by respect: see Rulings and HELD. |
| Screens and robots, letters and numbers to write | Not for 3 and 4 years. The name is recognized, not copied. |

## NEEDS table

Two new page types, numbers kept for them in the row of Portuguese in RESERVED.md (K-868, K-869; taken with `reserve.js` by the page writer). The teaching points exist already.

| id | Number | Grade | Point (unit) | Title | What the child does | easy / core / hard, answers | Goals |
|---|---|---|---|---|---|---|---|
| pt-theme-1 | K-868 | P | K:tale-characters (ptp-folclore) | As pegadas do Curupira | Hears the legend of the Curupira as a legend and finds out where he really went: his feet point backwards. | The legend in our own words, read by the adult: “Contam que na mata mora o Curupira. O cabelo dele é vermelho como fogo e os pés são virados para trás. Ele cuida das árvores e dos bichos. Se alguém vem fazer mal à mata, o Curupira corre. Olha as pegadas! Elas apontam para cá… mas ele foi para lá! Quem segue as pegadas anda, anda e chega no mesmo lugar. A mata fica em paz. E o Curupira ri.” After it always: “É uma lenda, uma história que o povo conta.” Level 1 (3 anos): two figures: child with the toes in front, Curupira with the heels in front: who is the Curupira? circle [the one with the feet turned backwards]; then one trail from a stone: the toes point to the tree: where did he go? [to the river, away from the toes]. Level 2 (4 anos): two trails side by side, one of a child in shoes, one of the Curupira: join the child with the thing at which the toes point [árvore], the Curupira with the thing at the other end [rio]; colour the hair as in the story [vermelho]. Level 3 (mais velhos): put three pictures in order: alguém quer cortar a árvore – o Curupira faz pegadas – a pessoa volta para casa [1, 2, 3]; legend or real? Curupira [lenda], tatu [de verdade], árvore [de verdade]; draw something that you would protect [free]. Five versions by the two ends of the trail: 1 árvore/rio · 2 pedra/ninho · 3 cachoeira/toca · 4 ponte/cipó · 5 lagoa/flor; the trail runs once to the left, once to the right. He is a laughing boy of the forest, small and friendly: no weapon, no blood, no hunter with a gun, no tooth, no feather headdress (a being of a legend, not a person of a people). The adult never says that he comes for children. Do not repeat K-121 (character and its thing: Saci, Iara, Boitatá: Língua Portuguesa). | EI03EO06, EI02EF04 |
| pt-theme-2 | K-869 | P | K:me-and-a-friend (ptp-consciencia-negra, held) | Qual lápis é o meu? Muitos tons de pele | Finds the pencil that is like its own hand and sees that there are many skin colours and no single “cor de pele”. | **Written and built, not published before a Black teacher has read text and pictures** (same reader as K-866). The child names its own colour with its own word; no name of a colour and no food is printed. Level 1 (3 anos): two hands and two pencils: join each hand with the pencil of the same tone [same to same; each pair also carries the same small sign, so that the page works in grey]. Level 2 (4 anos): five hands in a ring and five pencils in another order [five pairs]; colour the sixth, empty hand like your own [own]. Level 3 (mais velhos): which box do we want in our room? one box with a single pale pencil / one with many tones: circle [many tones]; mix: draw your face with at least two pencils one over the other [own]; what does the friend say? “Que bonita a sua cor!” / a turned back [the sentence]. Five versions change the children and their order: 1 Dandara, Théo, Akemi, Caio, Malu · 2 Zuri, Lívia, Davi, Yasmin, Bento · 3 Ayana, Miguel, Laura, Samir, Gael · 4 Heitor, Dandara, Alice, Kauã, Zuri · 5 Caio, Valentina, Ayana, João, Akemi. From very dark to very light, albinism (Bento in version 2) and vitiligo (Yasmin) among them, all drawn with the same care. Never ranked from light to dark, never “moreninho”, never “cor de pele” for one pencil. For the adult: hair stands on K-866; no child is used as an example in front of the group. | EI02EO05, EI03EO05 |

## Sibling list

Every page is written new in Brazilian Portuguese; the type gives only the form. “Line” = the place in the source.

### Package PT1 (30 types)

| Type | Published in | Lesson (unit) | Line | Copies used | What stands on it, the five versions included |
|---|---|---|---|---|---|
| K-149 | no, sv, fi, nl, fr | Meu gancho tem um desenho (ptp-boas-vindas) | src-1.txt:13 | 6+1 | A row of hooks for mochilas, each with a picture; below the name cards of the children with the same pictures; the child joins card and hook. Pictures with one clear Brazilian name: SOL, LUA, GATO, FLOR, PEIXE, CASA, BOLA, ESTRELA, ÁRVORE, BARCO; the word in capitals under each. L1: 3 hooks, 3 cards in another order [same to same]; L2: 4 and 4 [same to same]; L3: 5 hooks, one without a picture: join four, then draw the picture you would choose [4 joined, one own]. Versions, first three pictures: 1 sol, gato, bola · 2 flor, peixe, casa · 3 lua, árvore, barco · 4 estrela, gato, flor · 5 peixe, sol, casa; level 2 adds barco, lua, bola, árvore, flor in this order. The adult says: “Cadê o sol? Achei: este é o gancho do sol!” |
| K-140 | nl | A prateleira dos brinquedos: o que está fora do lugar? (ptp-boas-vindas) | src-1.txt:14 | 6+1 | A shelf with boards; on each board things of one kind and one that does not belong; the child circles it and says where it goes. L1: two boards: 3 bolas + 1 livro [livro]; 3 livros + 1 colher [colher]; L2: three boards: carrinhos + boneca [boneca]; ursinhos + panela [panela]; blocos + tênis [tênis]; L3: the same shelf twice; in the second picture two things have changed places (urso, bola): circle both [urso, bola]; words em cima, embaixo, no meio. Versions of L1: 1 as said · 2 blocos + meia, gizes de cera + maçã · 3 carrinhos + escova, copos + bola · 4 chapéus + bloco, livros + tênis · 5 colheres + giz de cera, bolas + chapéu; L2 takes the pairs of the next version and one own pair pratos + ursinho. Never an odd thing that could belong. The adult says: “Aqui moram as bolas. O que este livro está fazendo aqui?” |
| K-993 | nl, de | As palavras do Carnaval (ptp-carnaval) | src-1.txt:27 | 6+1 | Picture cards of the feast, each with one sure name: MÁSCARA, TAMBOR, PANDEIRO, CONFETE, SERPENTINA, SOMBRINHA, COROA, APITO. L1: three cards to put on their shadow: máscara, tambor, coroa [same outline]; L2: four pictures; the adult reads a riddle, the child points and colours: “Bato nele e ele faz tum” [tambor], “Cubro o rosto com ela” [máscara], “É de papel, comprida, e cai enrolada” [serpentina], “Abre e fecha e dança no frevo” [sombrinha]; L3: six pictures: which make a sound? circle [tambor, pandeiro, apito]; then draw what you would wear. Versions, the three of L1: 1 máscara, tambor, coroa · 2 sombrinha, pandeiro, máscara · 3 coroa, apito, sombrinha · 4 tambor, máscara, pandeiro · 5 apito, coroa, sombrinha; the four riddles stand in another order and one is changed for “Balanço e bato, ele tem pratinhas” [pandeiro], “Sopro e ele grita” [apito], “É pequenininho, colorido e cai do alto” [confete], “Fica na cabeça da rainha” [coroa]. No blackened or painted face, no costume of an Indigenous people, no wig as a joke. |
| K-992 | no, fi, nl, de, fr | Uma máscara igual dos dois lados (ptp-carnaval) | src-1.txt:28 | 6+1 | A mask with a fold line in the middle; the left half is finished, the child gives the right half the same. L1: the left half has 2 large dots, the right half two empty rings: colour them alike [2 red dots]; L2: left half with 1 star, 2 dots, 1 stripe; right half has the outlines: the same colours in the same places [mirror]; L3: the right half is empty: draw the same shapes at the same distance from the fold [mirror]; then choose: which of two masks is equal on both sides? [the one with alike sides]. Versions change shapes and colours of the left half: 1 bolas vermelhas · 2 estrelas azuis · 3 triângulos amarelos · 4 corações verdes · 5 gotas roxas; in L3 the wrong mask differs in one shape. The outline of the mask is that of a cat or a butterfly, eyes cut out by the adult, held with a stick. |
| K-871 | sv, fi, de, fr, en | Hoje é minha vez de ajudar (ptp-minha-sala) | src-1.txt:44 | 6+1 | A chart of small jobs with pictures: regar a planta, distribuir guardanapos, guardar os blocos, dar comida ao peixe with an adult. L1: join two jobs to what they need: regar – regador, distribuir – guardanapos; L2: three jobs, three children (Gael, Alice, Davi) by the colour of their dot: who waters today? [the child with the green dot]; what happens if nobody waters? planta murcha / planta verde [murcha]; L3: a strip of three days: draw my job of today, tomorrow and the day after; the adult writes the name. Versions change the jobs of L1: 1 as said · 2 guardar blocos – caixa, limpar a mesa – pano · 3 pendurar mochilas – gancho, regar – regador · 4 distribuir copos – bandeja, guardar livros – estante · 5 varrer folhas – vassoura, distribuir guardanapos – guardanapos; girls and boys change jobs in each. Nobody loses a job as a punishment. |
| K-091 | fr | O trem dos aniversários (ptp-sou-eu) | src-1.txt:57 | 6+1 | A train of the year; each wagon is a month with its sign. L1: a cake: how many candles for a child who turns 3, who turns 4? join the cake to the child who shows as many fingers [3 – 3, 4 – 4]; L2: four wagons with candles drawn (1, 2, 3, 4 children): colour the wagon with most children [the one with 4]; L3: the whole train JANEIRO to DEZEMBRO, the adult reads: colour your wagon, draw yourself at the window and count how many wagons are coloured in the train of the class [own]. Versions: L1 pairs 3–4, 2–3, 4–5, 3–5, 2–4; L2 wagons in another order: 1-2-3-4, 2-4-1-3, 1-3-4-2, 3-1-2-4, 4-2-3-1 children, always the 4 is right. A child whose family does not keep birthdays fills its wagon with something it likes: say so on the adult page. |
| K-219 | nl | Estátua! Paro e respiro (ptp-meu-corpo) | src-1.txt:91 | 6+1 | The game of the statue: moving, stopping, breathing. L1: two pictures: who is a statue? a child frozen on one foot / a child who runs [frozen]; L2: signs: verde – danço, vermelho – paro: three small rows of signs: do it, then colour the last sign yourself [red after “A música parou”]; L3: three pictures in order: danço – paro – respiro [1, 2, 3]; then draw your own statue. Versions change the pose of L1 and the child: 1 Helena, um pé só · 2 Arthur, braços para cima · 3 Ayana, agachada · 4 Kauã, mãos na cintura · 5 Bento in a wheelchair, braços abertos; the running child changes too. Nobody is out, nobody wins. The adult says: “Parou! Respira… e vai!” |
| K-903 | no, sv, fi, nl, de, fr, da | Que som é esse? Escuto e imito (ptp-chuva) | src-1.txt:102 | 6+1 | Everyday sounds, each with one sure source. L1: two pictures after the adult has made the sound: “au, au”: cachorro / gato [cachorro]; “ping, ping”: torneira / cama [torneira]; L2: four sounds made by the adult one by one, circle the picture: cachorro, sino, chuva, palmas among six (telefone, galo stay over) [the four]; L3: strong or weak? big sign and small sign: trovão [forte], passarinho [fraco], tambor [forte], relógio [fraco]; then draw a sound you like. Versions, first pair of L1: 1 as said · 2 “miau”: gato / vaca; “fom, fom”: carro / árvore · 3 “cocoricó”: galo / peixe; “tic, tac”: relógio / bola · 4 “muu”: vaca / cavalo; “toc, toc”: porta / flor · 5 “piu, piu”: pintinho / tartaruga; “trim, trim”: telefone / sapato; L2 and L3 take the sounds of the other versions. The words of the sounds are printed for the adult only. A deaf child feels drum and table with the hand. |
| K-689 | nl, de, en | Quanta água caiu hoje? (ptp-chuva) | src-1.txt:103 | 6+1 | A straight clear pot with coloured marks. L1: two pots: which has more water? [the fuller]; colour the water blue; L2: three days: seg chuva forte, ter chuva fraca, qua sol: join each day to its pot: cheio, pouco, vazio; L3: a strip of five days with columns to colour up to the mark, 0 to 5: 3, 1, 0, 4, 2: which day had most rain? [the fourth]; which day none? [the third]; then the own week. Versions of the five columns: 1 as said [4th, 3rd] · 2 2, 5, 0, 1, 3 [2nd, 3rd] · 3 0, 1, 4, 2, 3 [3rd, 1st] · 4 1, 0, 2, 3, 5 [5th, 2nd] · 5 5, 2, 3, 1, 0 [1st, 5th]; L1 changes pot shape, L2 the order of the days. No millimetres. The pot is emptied every day (dengue): this sentence stands on the adult page and as a small picture at the bottom. In places where it does not rain now, the class fills it with the regador. |
| K-989 | no, sv, fi, nl, de, fr | Meias de duas em duas (ptp-cuidar-de-mim) | src-1.txt:117 | 6+1 | Pairs: the child joins what belongs together. Each pair differs in one clear mark that is also seen in black and white (listras, bolinhas, estrelas, xadrez, lisa). L1: 3 left socks above, 3 right below in another order [listras – listras, bolinhas – bolinhas, lisa – lisa]; L2: 4 pairs of tênis e chinelos lying mixed, colour both of a pair alike [4 pairs]; L3: 9 things: four pairs and one alone: circle the one without a pair [the single one] and draw its partner. Versions change the thing: 1 meias · 2 chinelos · 3 botas de chuva · 4 luvas de brinquedo do forno · 5 tênis; the single one of L3 changes: listras, bolinhas, estrela, xadrez, lisa. Left and right are drawn mirrored. The adult says: “Esta meia está sozinha. Quem é o par dela?” |
| K-991 | no, sv, fi, nl, de, fr | Primeiro a meia, depois o tênis (ptp-cuidar-de-mim) | src-1.txt:118 | 6+1 | What comes first? L1: two pictures: meia, tênis: which goes on first? [meia]; cueca ou calcinha, short: which first? [the one under]; L2: three pictures in order: meia – tênis – laço ou velcro [1, 2, 3]; L3: four pictures of going out in the rain: calça – meia – bota – capa de chuva [1–4; the capa may also stand third: say on the answer page that only meia before bota and calça before bota are fixed]; what is wrong? the child with the meia over the tênis: circle it [that child]. Versions, L2: 1 meia, tênis, velcro · 2 camiseta, blusa de frio, zíper · 3 fralda or calcinha, short, chinelo · 4 maiô, saída de banho, chapéu · 5 pijama off, camiseta, short; L1 takes the first two things of each. Clothes of girls and boys are mixed. The adult says: “O que o seu pé quer primeiro?” |
| K-113 | nl, fr | O que me deixou assim? (ptp-emocoes) | src-1.txt:131 | 6+1 | A face and what happened just before. L1: a child with a sad face: which picture fits? a torre caiu / ganhou um abraço [a torre caiu]; L2: three faces (contente, triste, com medo) to three small scenes: ganhou um balão de papel, o sorvete caiu, um trovão bem forte [in this order]; L3: the scene is there, the face is empty: draw it: 1 the friend shares the swing, 2 somebody took the balde: any fitting face is right (brava or triste for 2); say why. Versions change scene and child of L1: 1 Laura, torre caiu · 2 Miguel, picolé caiu [triste] / brinca na chuva · 3 Zuri, cachorro latiu perto [com medo] / come manga · 4 Davi, amigo rasgou o desenho [bravo] / dorme · 5 Alice, avó chegou [contente] / joelho ralado. No face is a bad face. The adult says: “E você, quando fica assim?” |
| K-873 | sv, fi, nl, de, fr, en | Duas crianças e um carrinho (ptp-emocoes) | src-1.txt:135 | 6+1 | Two children, one toy, several good ways. L1: two pictures: which one makes both glad? brincam juntos / puxam o carrinho até quebrar [juntos]; L2: three ideas, thumb up or down: um brinca e depois o outro [up], empurrar [down], chamar um adulto para ajudar [up]; L3: story in three pictures: os dois querem – conversam – brincam [1, 2, 3]; draw one more idea of your own (every peaceful one is right). Versions change the toy and the children: 1 carrinho, Gael e Alice · 2 balde, Kauã e Laura · 3 boneca, Heitor e Ayana · 4 triciclo, Miguel e Akemi · 5 livro, Davi e Valentina; in L2 the wrong idea changes: empurrar, gritar, esconder, morder, tirar da mão. Boys and girls want doll and car alike. No child is called the bad one. The adult says: “Os dois querem. Tem mais de um jeito.” |
| K-913 | nl, de, da | Palavras que vieram do tupi (ptp-povos-indigenas) | src-1.txt:161 | 6+1 | A little book with pictures and names. Words of Brazilian Portuguese that come from Tupi, each with one clear picture, ONLY those confirmed in SOURCES.md: TATU, JACARÉ, CAPIVARA, PIPOCA, PETECA, MANDIOCA, ABACAXI, JABUTI. The adult reads: “O tupi é uma língua indígena. Muitas palavras que a gente fala vieram dela.” L1: three pictures to put on their shadow: tatu, jacaré, pipoca; L2: four fields with the word in capitals: the adult reads, the child glues the picture above it: capivara, abacaxi, peteca, tatu; L3: animal or food? jacaré, capivara, tatu [bicho]; mandioca, abacaxi, pipoca [comida]: put into two groups of three; then draw one of the six and say its name. Versions, the three of L1: 1 tatu, jacaré, pipoca · 2 capivara, abacaxi, peteca · 3 jabuti, mandioca, tatu · 4 jacaré, peteca, abacaxi · 5 pipoca, capivara, jabuti; L3 always three animals and three foods. The page shows things and animals only: no picture of a person or a people, no feather, no bow, no hut. Never “língua dos índios”. |
| K-106 | nl | Monto minha peteca (ptp-povos-indigenas) | src-1.txt:166 | 6+1 | Making a toy in steps, with paper (the name peteca comes from a Tupi verb “bater com a palma”: SOURCES.md). L1: two pictures: which comes first? amasso o papel / a peteca voa [amasso]; L2: three pictures in order: amasso a bola de papel – embrulho com o tecido e amarro – jogo com a palma da mão [1, 2, 3]; L3: four pictures: amasso – embrulho – o adulto amarra – jogo [1–4]; what is missing? the row 1, 2, empty, 4: colour the right one of two [o adulto amarra]. Versions change the cloth and the child: 1 pano amarelo, Heitor · 2 jornal, Iara · 3 saco de papel, João · 4 retalho listrado, Laura · 5 papel de seda, Enzo; the wrong picture of L3 changes: rego a planta, visto a meia, como a fruta, leio o livro, durmo. The strips on top are of paper or crepe, no feathers of a bird, no costume. The adult says: “Palma para cima: um, dois e… já!” |
| K-888 | no, sv, fi, nl, de, en | Três pãezinhos, por favor! (ptp-profissoes) | src-2.txt:12 | 6+1 | A bakery counter with a basket of rolls and paper bags with dots. The adult reads the order. L1: Valentina wants 2 pães, Miguel wants 1: join each child to the bag with as many rolls [2, 1]; L2: three orders with dots: 3, 1, 4: colour as many rolls [3, 1, 4]; L3: the bag has 2 rolls, the order says 4: draw what is missing [2]; then: 5 on the tray, 1 is sold: how many stay? circle [4] of 3, 4, 5. Versions of L1 and L2: 1 as said · 2 L1 1 and 3, L2 2, 4, 1 · 3 L1 3 and 2, L2 1, 3, 5 · 4 L1 2 and 4, L2 4, 2, 3 · 5 L1 1 and 2, L2 3, 5, 2; L3 pairs 2/4, 1/3, 3/5, 2/5, 1/4 [2, 2, 2, 3, 3]. Goods: pão francês, pão de queijo, rosquinha, broa, sonho. No price, no coin. The adult says: “Um, dois… falta mais um?” |
| K-994 | no, sv, fi, nl, de, fr | O que os bombeiros levam? (ptp-profissoes) | src-2.txt:14 | 6+1 | What belongs into the fire engine? L1: four pictures, circle two: capacete, mangueira / bola, sorvete [capacete, mangueira]; L2: six pictures: capacete, bota, luva, mangueira, escada / travesseiro: which one stays at home? [travesseiro]; L3: join person and thing: bombeira – mangueira, médica – estetoscópio, padeiro – rolo de massa, pedreira – colher de pedreiro [in this order, mixed on the page]; then call: circle the telephone and colour the number that the adult reads aloud: 193 [193 of 193, 192, 190 only at L3, always with the drawing of the engine beside it]. Versions change the two wrong things of L1 and the one of L2: 1 bola, sorvete, travesseiro · 2 boneca, bolo, guarda-chuva de praia · 3 pipa, banana, urso · 4 livro, chinelo, violão · 5 balde de areia, flor, pijama. No fire near a person, no burnt house. The adult says: “Isto ajuda a apagar o fogo? Então vai!” |
| K-190 | nl, da | Um recado para quem eu quiser (ptp-quem-cuida) | src-2.txt:26 | 6+1 | A message of one’s own: drawing and own signs, no copying. L1: choose the picture for the message: coração, flor, sol: colour one [free]; a face at the end, how I feel; L2: three fields: para quem? (draw) – o que eu quero dizer? (draw) – quem mandou? (own sign or first letter) [free]; the adult writes the dictated words on the line that is marked with a pencil for the adult; L3: the same as a folded card, and: which one is a message? circle: a card with a heart / a shoe [card]. Versions change the frame and the occasion: 1 obrigado · 2 estou com saudade · 3 parabéns · 4 vem brincar comigo · 5 desculpa. No “mamãe”, no “papai” printed anywhere. The adult says: “Para quem vai este recado? O que eu escrevo?” |
| K-199 | no, fi, nl | Dentro do armário, atrás da porta (ptp-casa) | src-2.txt:44 | 6+1 | One room, one ursinho, spoken place words: em cima, embaixo, dentro, fora, atrás, na frente, ao lado, entre. L1: two pictures of a bed: “O ursinho está embaixo da cama”: which? [the one under the bed]; “O ursinho está em cima da cama” [on the bed]; L2: a kitchen with four hidden things: the adult asks, the child points and colours: atrás da porta: vassoura; dentro do armário: copo; em cima da mesa: fruteira; ao lado do fogão: balde [vassoura, copo, fruteira, balde]; L3: listen and draw: uma bola embaixo da cadeira, um chapéu em cima do armário, um gato entre a cama e a janela [three places]. Versions change the room and the pair of L1: 1 quarto, embaixo/em cima · 2 cozinha, dentro/fora do armário · 3 sala, na frente/atrás do sofá · 4 banheiro, dentro/fora do cesto · 5 quintal, em cima/ao lado do muro baixo; L2 takes four things of that room. No left and right. The adult says: “Quente, quente… está atrás de alguma coisa!” |
| K-109 | nl | Telhado, parede, porta: que peça falta? (ptp-casa) | src-2.txt:45 | 6+1 | Cut-out house puzzles of large shapes. L1: a house without roof, two pieces: triangle / circle: which one fits? [triangle]; a door missing: rectangle / star [rectangle]; L2: a house with three empty places (telhado, porta, janela) and three pieces: join each to its place [triangle, rectangle, square]; L3: five pieces to cut out, glue the house after the small picture [the model]; which piece is left over? one circle too many [circle]. Versions change the building: 1 casa com telhado de duas águas · 2 prédio (squares, one long rectangle) · 3 casa de palafita (rectangle on four thin rectangles) · 4 galinheiro (triangle, small square) · 5 castelo de areia (rectangles, triangles); the wrong pieces are round or star-shaped, never nearly right. The scissors are the adult’s for the three-year-olds. The adult says: “Gira um pouquinho… coube!” |
| K-292 | fr | Casa, prédio, palafita: onde se mora? (ptp-casa) | src-2.txt:46 | 6+1 | Four homes of Brazil without a place name on the child’s page: casa térrea de tijolo, prédio de apartamentos, casa de madeira, palafita (house on stilts by a river). L1: two pictures to two sentences read aloud: “Moro bem alto e subo de elevador” [prédio]; “A minha casa fica em cima da água” [palafita]; L2: four homes and one thing to each: elevador – prédio, canoa – palafita, quintal com mangueira – casa térrea, tábuas – casa de madeira [in this order]; L3: what does every home have? circle: porta, janela, lugar para dormir; not elevador, not canoa [three]; then draw a home of which you dream. Versions change the two of L1 and the child who speaks: 1 Davi, Iara · 2 casa térrea, prédio · 3 casa de madeira, palafita · 4 prédio, casa de madeira · 5 palafita, casa térrea. No child is asked how it lives, nothing is poor or pretty. Homes of an Indigenous people are not drawn here. The adult says: “Quem mora aqui sobe ou desce para sair?” |
| K-748 | no, sv, fi, nl, de, fr | Para que serve? Achei na cozinha (ptp-casa) | src-2.txt:47 | 6+1 | Things of the house and what they do. L1: vassoura – varrer: which picture? menino varre / menino dorme [varre]; L2: join four: copo – beber, cama – dormir, chuveiro – tomar banho, panela – cozinhar [in this order, mixed]; L3: two of four do the same work: vassoura, pá / colher [vassoura, pá: cleaning]; guarda-chuva, capa / garfo [guarda-chuva, capa: rain]; and an invented use: draw what a peneira could also be [free]. Versions change the thing of L1 and the four of L2: 1 as said · 2 L1 regador – regar; L2 pente, toalha, livro, sofá · 3 L1 peneira – peneirar; L2 escova de dentes, travesseiro, prato, torneira · 4 L1 cobertor – aquecer; L2 chave, copo, balde, rede · 5 L1 lanterna – iluminar; L2 sabonete, colher, vassoura, cama. Women, men, girls and boys do the work of the house alike. The adult says: “O que a gente faz com isto?” |
| K-984 | no, sv, fi, nl, de, fr | Quantas bananas tem na banca? (ptp-feira) | src-2.txt:62 | 6+1 | A stall with baskets of fruit and vegetables, at most 5 of one kind. L1: two baskets: where are 3 mangas? [the basket with 3, the other has 1]; L2: four kinds on one table: bananas 4, abacaxi 1, tomates 3, cenouras 2: colour as many dots beside each [4, 1, 3, 2]; L3: the same with 5 laranjas, 3 limões, 5 cenouras, 2 abóboras: which two are as many? join them [laranjas, cenouras]; one laranja is bought: how many stay? [4]. Versions of L2 in the same order: 1 4-1-3-2 · 2 2-3-1-4 · 3 3-2-4-1 · 4 1-4-2-3 · 5 4-2-1-3 with the fruits banana, mamão, goiaba, limão, beterraba, chuchu changing; L3 pairs of 5-3-5-2, 4-2-3-4, 3-5-3-1, 2-4-5-2, 5-1-4-5 [1st and 3rd, 1st and 4th, 1st and 3rd, 1st and 4th, 1st and 4th]; the fruit that is bought is the first one [4, 3, 2, 1, 4]. No price. The adult says: “Conta comigo com o dedo!” |
| K-165 | fr | Sacola pesada, sacola leve (ptp-feira) | src-2.txt:63 | 6+1 | Weight felt with the arms, then seen on a scale made of a hanger. L1: abóbora / folha de alface: which bag is heavy? [abóbora]; melancia / morango [melancia]; L2: three hangers: the lower side is the heavy one: colour it [the lower bag in each]: abacaxi/limão, coco/uva, mandioca/pimentão; L3: big and light, small and heavy: a paper bag full of air / a stone: which is heavier? [stone]; a big balloon of paper / a coconut [coconut]; then two that weigh the same: the hanger is straight: circle it [the straight one]. Versions change the pairs of L1: 1 as said · 2 mamão / limão, coco / folha · 3 abacaxi / uva, repolho / folha de couve · 4 saco de batatas / uma batata, melão / morango · 5 jaca / goiaba, abóbora / tomate. The difference is always large. The adult says: “Qual cansou o seu braço?” |
| K-853 | de, fr, en | Um prato de muitas cores (ptp-feira) | src-2.txt:64 | 6+1 | What gives me strength: colours on the plate, nothing is forbidden, nobody’s lunch is judged. L1: circle what comes from a plant or tree and is good to bite: banana, cenoura / meia [banana, cenoura]; L2: build a plate: one of each colour: verde (alface), laranja (cenoura), branco (arroz), marrom (feijão), glue or colour [four]; L3: arroz, feijão, couve, laranja, ovo: what do I drink with it? água / refrigerante for every day [água]; draw the plate you would like today [free]. Versions change the foods: 1 banana, cenoura, meia · 2 manga, tomate, lápis · 3 beterraba, laranja, bola · 4 couve, goiaba, chinelo · 5 milho, mamão, chave; L2 changes one food: abóbora, quiabo, mandioca, frango desfiado, batata-doce. The words gordo, magro, engordar never appear; a child who eats no meat finds its plate too. The adult says: “Que cor falta no seu prato?” |
| K-146 | no, sv, fi | Fogueira a gente olha de longe (ptp-festa-junina) | src-2.txt:79 | 6+1 | A bonfire of a June party and a line around it. L1: two children: who sits well? behind the line with an adult / right at the fire [behind the line]; L2: circle what stays far from the fire: papel, cabelo solto, bandeirinha; may stay: areia, balde de água with the adult [three]; L3: order: ouço “longe do fogo” – paro na linha – dou a mão ao adulto – olho a luz [1–4]; what do we never do? soltar balão: colour the forest that stays green [the picture without a balloon in the sky]. Versions change the children of L1 and one thing of L2: 1 Bento, papel · 2 Laura, chapéu de palha · 3 Caio, lenço · 4 Dandara, palha · 5 Théo, roupa comprida. Fire is small, nobody burns, no clown dress. The adult says: “Aqui é quentinho e daqui dá para ver bem.” |
| K-107 | nl | Dobro, corto e abro: minha bandeirinha (ptp-festa-junina) | src-2.txt:80 | 6+1 | Folding a rectangle into a bandeirinha. L1: fold on the thick dotted line and open: which picture shows the open one? [the flag with two points] of flag / circle; colour it; L2: three pictures in order: papel inteiro – dobro ao meio – corto o bico – abro: number the first three [1, 2, 3], then colour both halves alike; L3: what comes out when I open it? two folded papers with a cut, four opened flags: join [the matching]. Versions change the cut: 1 bico no meio · 2 ponta para baixo · 3 meia-lua · 4 dois bicos · 5 ondinha; and the colours. Scissors with round ends only for those who already use them, else tear along the line. The adult says: “Abre devagar. O que apareceu?” |
| K-987 | no, sv, fi, nl, de, fr | Bolo de milho: o que vem primeiro? (ptp-milho) | src-2.txt:91 | 6+1 | Baking in pictures. L1: which comes first? misturar na tigela / bolo pronto [misturar]; L2: three pictures in order: ponho o fubá e o ovo – mexo – o adulto põe no forno [1, 2, 3]; L3: four pictures: fubá e ovo – mexo – forno – como com os amigos [1–4]; and count the recipe: 2 xícaras de fubá, 3 ovos, 1 xícara de leite: colour as many [2, 3, 1]. Versions change the food: 1 bolo de milho · 2 pão de queijo (bolinhas) · 3 biscoito de polvilho · 4 bolo de cenoura · 5 panqueca; numbers of L3: 2-3-1, 1-2-3, 3-1-2, 2-1-3, 3-2-1. The child at the bowl has an apron; the oven is always opened by an adult. The adult says: “E agora, o que falta?” |
| K-969 | no, sv, fi, nl, de, fr | A mesa está posta: comemos juntos (ptp-milho) | src-2.txt:93 | 6+1 | Setting the table and eating together. L1: which place is ready? prato, copo, colher / só o copo [the complete one]; L2: four places: draw what is missing: one has no copo, one no colher, one no prato, one is complete [copo, colher, prato, nada]; L3: kind table manners as pictures, thumb up or down: passo a jarra para o amigo [up], tiro a comida do prato dele [down], espero todo mundo se sentar [up], digo “não quero, obrigada” [up]. Versions change child and missing order: 1 Caio · 2 Yasmin · 3 João · 4 Zuri · 5 Lívia; the wrong manner of L3: tirar comida, jogar arroz, gritar, empurrar o prato no amigo, comer da colher dele. Spoon, bowl or fingers: food may be eaten in more ways; a mat on the floor is one of the five tables (version 4). The adult says: “Quem precisa de mais uma colher?” |
| K-802 | no, sv, fi, de, en | Este bolo eu posso? A gente pergunta (ptp-milho) | src-2.txt:94 | 6+1 | A friend who may not eat something. L1: Lívia não pode leite: which picnic is good for her? fruta e bolo sem leite / copo de leite [fruta e bolo sem leite]; L2: what do we do? circle: perguntar antes, lavar as mãos, trocar comida escondido: two are right [perguntar, lavar as mãos]; L3: story: Théo não pode amendoim. A friend offers him a paçoca. Order: ele diz “não posso” – chama o adulto – os dois comem banana [1, 2, 3]; a friend with an itching mouth: whom do I call? [adulto]. Versions change child and food: 1 Lívia, leite · 2 Arthur, ovo · 3 Maria Clara, amendoim · 4 Samir, trigo · 5 Akemi, peixe; the good picnic changes with it: check that nothing in it holds the food named (bolo de versions 2 and 4 is replaced by frutas). Nobody is pitied, nobody eats alone. The adult says: “Você pode comer isto? Vamos perguntar?” |

### Package PT2 (26 types)

| Type | Published in | Lesson (unit) | Line | Copies used | What stands on it, the five versions included |
|---|---|---|---|---|---|
| K-690 | no, sv, fi, nl, de, en | Que roupa eu visto hoje? (ptp-frio) | src-2.txt:108 | 6+1 | Clothes for the weather of today; the child decides after the window. L1: a cold morning: blusa de frio e calça / maiô [blusa de frio]; a hot day: camiseta e short / gorro e casaco [camiseta e short]; L2: three weathers – three bags: sol forte – chapéu; chuva – guarda-chuva e bota; frio – casaco e meia [in this order]; L3: dress the paper child for the day the adult reads: “De manhã faz frio, de tarde faz calor”: casaco por cima da camiseta: circle both [camiseta, casaco]; what comes off at noon? [casaco]. Versions change the child and the pair of L1: 1 Heitor, frio · 2 Ayana, chuva · 3 Gael, calor · 4 Alice, vento · 5 Kauã in a wheelchair, frio com sol. No snow, no snowman; a child in the North does not need a coat: say so on the adult page. The adult says: “Olha pela janela. O que o seu corpo vai pedir?” |
| K-155 | no, sv, fi, nl, fr | Uma cantiga de ninar em desenhos (ptp-noite) | src-2.txt:122 | 6+1 | A lullaby in four pictures, words of our own, public to sing on two or three notes: “A lua já chegou, / o gato já deitou, / o vento se calou, / e o meu bebê… sonhou.” L1: two pictures while the adult sings: who comes first? lua / bebê que dorme [lua]; L2: four pictures lua, gato que dorme, árvore parada, bebê que dorme: point while we sing, then number 1 to 4 [in this order]; L3: a picture is missing: lua, gato, ?, bebê: circle [árvore parada] of árvore ao vento, árvore parada; draw who sleeps in your own verse: “O … já deitou”. Versions change the animals of the second line: 1 gato · 2 pato · 3 sapo · 4 tatu · 5 galo (each “O … já deitou”: pato, sapo, tatu, galo fit the beat) and the picture that is missing in L3. No “boi da cara preta”, no “cuca”: nothing threatens the child. The adult says: “Psiu… agora só com a boca fechada.” |
| K-098 | sv, fi | Como a Lua está hoje? (ptp-noite) | src-2.txt:124 | 6+1 | Watching the Moon, no names of phases to learn. L1: three moons in the sky: which one is round? [cheia]; which one is thin? [the thin sickle]; L2: a strip of four evenings: draw what you see, a cloud is a result too [own]; before it: join two equal moons: cheia – cheia, fina – fina, metade – metade [three pairs]; L3: seven boxes of a week, the Moon grows: fina, metade, quase cheia, cheia: put four in order from thin to full [1–4]; does the Moon also show by day? two pictures: sky by day with a pale moon / without: both exist [both]. In Brazil the growing sickle opens another way than in books of the North: draw the thin moon like a bowl or a smile lying a little to the side, lit on the left while it grows (SOURCES.md). Versions change the scene under the Moon: 1 telhado · 2 praia · 3 prédio · 4 roça · 5 rio, and the order of L1. The adult says: “Olha para cima! Ela está inteira ou só um pedacinho?” |
| K-967 | no, sv, fi, nl, de, fr | Sombra grande, sombra pequena (ptp-noite) | src-2.txt:125 | 6+1 | Shadow play with a torch. L1: a toy cat and two shadows: which one is its own? gato / árvore [gato]; L2: three toys to three shadows: copo, urso, carrinho [same outline]; where is the lamp? the shadow falls on the other side: lamp left – shadow right: circle the right one of two [right side]; L3: the hand near the lamp: big or small shadow? [big]; far from the lamp? [small]; then hold a transparent bottle and a book: which one makes the darker shadow? [book]. Versions change the toys: 1 gato · 2 dinossauro · 3 tesoura sem ponta · 4 elefante · 5 pipa; the wrong shadow is always of another outline. Nobody shines into eyes. The adult says: “Chega mais perto da luz… e a sombra?” |
| K-694 | no, sv, fi, nl, de, en | Empurro ou puxo? (ptp-brincadeiras) | src-3.txt:13 | 6+1 | Force away from me or towards me. L1: child behind a carrinho with both hands [empurra]; child with a string on a carrinho [puxa]: two arrows, colour the right one in each picture; L2: four pictures: balanço com amigo sentado – empurro; corda do cabo de guerra – puxo; gaveta que abre – puxo; carrinho de mão – empurro [in this order]; L3: hard or soft push: two rolling balls with a short and a long trail: who pushed harder? [long trail]; then draw something you pushed today. Versions change the thing of L1: 1 carrinho · 2 caixa · 3 triciclo · 4 carrinho de boneca · 5 banco leve; L2 takes the same four in another order and swaps one: porta que fecha para fora – empurro, mala de rodinha – puxo, botão da campainha – empurro, rede de pesca – puxo. Nobody pushes a child off anything. The adult says: “O seu braço esticou ou dobrou?” |
| K-697 | no, sv, fi, de, fr, en | A bola desce a rampa e acerta o balde (ptp-brincadeiras) | src-3.txt:14 | 6+1 | Trying out a ramp. L1: two ramps, one low, one high: on which does the ball run faster? [high]; L2: what rolls down? bola, lata deitada, laranja roll; livro, bloco stay or slide: circle the three that roll [bola, lata, laranja]; L3: the ball rolled past the bucket on the left: what do I change? turn the ramp a little / take a bigger bucket / paint the ball: two help [virar a rampa, balde maior]; then try three times and colour one circle for each hit [own]. Versions change the toy: 1 bola · 2 carrinho · 3 rolo de papel · 4 tampa grande · 5 novelo; and one thing of L2 that stays: livro, bloco, sapato, caixa, almofada. Nobody’s trial is counted against another’s. The adult says: “O que você quer mudar agora?” |
| K-103 | sv, fi, nl, fr | Brinquedo é de todo mundo (ptp-brincadeiras) | src-3.txt:15 | 6+1 | Toys, colours and clothes are for everyone. L1: Arthur wants to play with the doll: which friend is kind? “Vem brincar!” / “Boneca não é para você!” [vem brincar]; L2: four toys: bola, boneca, carrinho, panelinha: circle those that boys and girls play with [all four]; colour them in any colour you like; L3: three children speak: Laura “Eu gosto de futebol”, Davi “Eu gosto de dançar”, Valentina “Eu gosto de azul”: thumb up for each [three up]; finish the sentence with a drawing: “Eu gosto de…” Versions change child and toy of L1: 1 Arthur, boneca · 2 Alice, caminhão · 3 Miguel, fantasia de borboleta · 4 Maria Clara, bola · 5 Heitor, panelinha. The unkind sentence is small and grey, the friend who says it is not drawn as bad. The adult says: “E você, do que gosta de brincar?” |
| K-990 | no, sv, fi, nl, de, fr | Pegadas na areia: quem passou? (ptp-folclore) | src-3.txt:31 | 6+1 | Footprints, each of clearly another form. L1: two prints: pato (three toes with skin) and cavalo (round hoof): join print and animal [pato, cavalo]; L2: four prints: pé de criança, cachorro (pads and claws), passarinho (three thin toes), sapato: join [four]; L3: follow the row: a child went from the chair to the ball: the toes point the way: circle where it went [to the ball]; and who walked together? count: how many kinds of prints lie on the sand? [3]. Versions: L1 1 pato, cavalo · 2 cachorro, passarinho · 3 criança, galinha · 4 vaca (two halves), pato · 5 tartaruga (a trail with a stripe in the middle), cachorro; L3 the goal changes: bola, árvore, água, casa, rede. Beach, damp earth and clay, no snow. The Curupira does not stand on this page: his feet belong to K-868. The adult says: “Olha os dedos: para onde eles apontam?” |
| K-082 | sv, nl | Do que a gente precisa para pintar? (ptp-cores) | src-3.txt:59 | 6+1 | Materials and tools of the hand. L1: we paint: what do we need? pincel, tinta / colher de sopa, sapato [pincel, tinta]; L2: join work and tool: pintar – pincel; cortar – tesoura sem ponta; colar – cola; modelar – massinha [in this order, mixed]; L3: what comes first? three pictures: visto o avental – pinto – lavo o pincel [1, 2, 3]; then what leaves which mark? esponja, dedo, garfo: join to their prints [three]. Versions change work and wrong things of L1: 1 pintar · 2 colar: cola, papel / martelo, copo · 3 modelar: massinha, rolinho / livro, meia · 4 carimbar: batata cortada, tinta / chave, escova de dentes · 5 desenhar: giz, papel / prato, bola. Right- and left-handed children work side by side. The adult says: “O que a sua mão vai usar?” |
| K-054 | fi, fr | Dá para ver do outro lado? (ptp-cores) | src-3.txt:60 | 6+1 | Looking through things. L1: a cat behind two windows: vidro / papelão: where do I see it? [vidro]; L2: four things: copo de vidro, celofane amarelo / livro, prato de barro: circle what I can see through [copo, celofane]; L3: three windows: clear, foggy (papel vegetal), dark (papelão): join to three pictures of the same flower: seen well, seen blurred, not seen [three]; then draw what stands behind the cardboard: nobody can know: every idea is right [free]. Versions change the thing behind the window: 1 gato · 2 flor · 3 bola · 4 galo · 5 barco, and one thing of L2: garrafa transparente / tijolo, óculos / caixa, saco plástico / almofada, aquário / livro, lupa / panela. A plastic bag is only for the hand of the adult. The adult says: “Quem está aí atrás? Dá para saber?” |
| K-563 | nl, de, en | A sala vista de cima (ptp-lugar) | src-3.txt:73 | 6+1 | Things from the side and from above. L1: a pot from the side: which picture is the same pot from above? circle with two handles / square [circle with handles]; L2: three things from the side, three from above: mesa redonda, cama, bola em cima do tapete: join [three]; L3: the room from above with porta, mesa, tapete, estante: the ursinho sleeps on the rug: colour the rug [the rug]; the way from the door to the shelf: draw it around the table [any way that does not cross the table]. Versions change the thing of L1: 1 panela · 2 copo · 3 chapéu de palha · 4 cadeira (square with a bar) · 5 guarda-chuva aberto; L3 the ursinho lies on tapete, mesa, estante, cadeira, cama. No compass, no word mapa needed; the adult may say it. The adult says: “Se você fosse um passarinho, o que ia ver?” |
| K-173 | fi | Um passeio aqui pertinho (ptp-lugar) | src-3.txt:75 | 6+1 | Before, during and after a small walk. L1: what do we take along? água, chapéu / televisão, travesseiro [água, chapéu]; L2: on the way: four pictures: árvore, cachorro, placa PARE, ônibus: colour what you really saw [own]; L3: afterwards: first – then: saímos em fila de mãos dadas – olhamos a praça – voltamos e contamos quem está [1, 2, 3]; draw the best thing and dictate one sentence [free]. Versions change the place: 1 praça · 2 feira · 3 biblioteca · 4 rio ou açude, behind the railing · 5 posto de bombeiros; the wrong things of L1 change: televisão, travesseiro; panela, cobertor; cadeira, urso enorme; martelo, prato; fogão, almofada. The adult says: “Do que você quer lembrar?” |
| K-147 | no, sv, fi, nl, fr | Coroa de flores: amarela, branca, amarela (ptp-primavera) | src-3.txt:102 | 6+1 | A wreath of two or three colours. L1: amarela, branca, amarela, branca, … : glue or colour the next one [amarela]; L2: a wreath with 8 flowers, three are empty: amarela, branca, amarela, _, amarela, _, _, branca [branca, branca, amarela]; L3: vermelha, branca, branca, vermelha, branca, branca, … : colour the next three [vermelha, branca, branca]; one is wrong in a second wreath azul, amarela, azul, azul, azul, amarela: circle it [the fourth]. Versions change the colours: 1 amarela/branca · 2 rosa/verde · 3 roxa/amarela · 4 azul/branca · 5 laranja/rosa; in L3 the first colour is always the single one. Colours are also marked by the form of the petals (round, pointed), so that the page works in grey. The adult says: “Amarela, branca, amarela… canta comigo!” |
| K-744 | no, sv, fi, da | Formiga de verdade ou de história? (ptp-bichinhos) | src-3.txt:117 | 6+1 | Two kinds of books about the same animal. L1: two covers: a photo-like formiga with six legs / a formiga with hat and boots: which one is made up? [the one with the hat]; L2: four sentences read aloud, crown (história) or magnifier (de verdade): “A formiga tem seis pernas” [lupa], “A formiga foi à festa de sapato” [coroa], “A formiga carrega folhas” [lupa], “A formiga comprou um chapéu” [coroa]; L3: I want to know what a joaninha eats: which book? [lupa]; I want to laugh: which? [coroa]; draw an own cover for one of them. Versions change the animal: 1 formiga · 2 joaninha · 3 minhoca · 4 aranha · 5 abelha with a true sentence each: tem seis pernas; tem bolinhas nas asas (many have); vive na terra; tem oito pernas; visita flores. The adult says: “Isto pode acontecer no nosso pátio?” |
| K-996 | no, sv, fi, nl, de, fr | Da lagarta à borboleta (ptp-bichinhos) | src-3.txt:120 | 6+1 | The life of a butterfly in pictures. L1: which comes first? lagarta / borboleta [lagarta]; L2: four pictures in order: ovo na folha – lagarta – crisálida – borboleta [1, 2, 3, 4]; the word crisálida is said with the picture: “a capa dura onde ela muda”; L3: what does each one do? lagarta – come folhas; crisálida – fica parada; borboleta – visita flores [three]; and what do we do when we see a lagarta? olho sem pegar / pego na mão [olho sem pegar]. Versions change the colours of the butterfly and the leaf: 1 amarela · 2 azul · 3 laranja e preta · 4 branca · 5 marrom com manchas; the order is mixed differently in each. The caterpillar is smooth and green on the page, the hairy ones burn: sentence for the adult with the source. The adult says: “Quieta, quieta… o que será que acontece lá dentro?” |
| K-692 | no, sv, nl, de, fr, en | Uma casa para a rã (ptp-mata) | src-4.txt:45 | 6+1 | What a frog needs. L1: two places: poça com plantas / areia seca: where does the frog live well? [poça com plantas]; L2: circle four of six: água, planta, sombra, insetos; not televisão, not sapato [four]; L3: build it: colour a pond in the picture, draw a leaf over it and something to eat; what would be bad for the frog? lixo na água / chuva [lixo]. Versions change the animal: 1 rã – poça · 2 passarinho – árvore com ninho · 3 tatu – terra fofa · 4 peixe – rio limpo · 5 coruja – oco da árvore; the bad place of L1 is asfalto, gaveta, piso de pedra, balde, pia; L2 changes with it: food of the passarinho sementes, of the tatu insetos, of the peixe plantas e bichinhos da água, of the coruja ratinhos (drawn as a small shadow only). The adult says: “O que está faltando para ela morar aqui?” |
| K-998 | no, sv, fi, nl, de, fr | Bingo da mata: o que eu acho? (ptp-mata) | src-4.txt:46 | 6+1 | A bingo card for a walk in the yard, square or wood. L1: 4 pictures: folha verde, graveto, formiga, pedra lisa: mark what you find; L2: 6 pictures: + folha seca, passarinho; L3: 9 fields with senses: algo macio, algo áspero, um cheiro bom, um som de passarinho, uma sombra grande, algo redondo, algo que o vento mexe, uma folha furada, um lugar que eu gosto [own finds, no answer key but “what you really found”]. Versions change the place: 1 pátio · 2 praça · 3 mata · 4 beira da praia · 5 rua com árvores, with four fitting things each: 2 semente, casca de árvore, pombo, banco de madeira; 3 cipó, folha enorme, musgo, casca; 4 concha, alga, coqueiro, pegada; 5 flor na calçada, raiz, galho, nuvem. Everything stays where it was, only fallen leaves go into the basket; no mushroom, no seed into the mouth. The adult says: “Achou? Passa a mão. Como é?” |
| K-700 | no, nl, de, en | Nosso barquinho boia? (ptp-mar) | src-4.txt:60 | 6+1 | Trying out boats in a tub. L1: which boat floats? a boat of a plastic lid that lies on the water / a stone boat on the bottom [tampa]; L2: three boats: how many ursinhos of plastic can each carry before it sinks? drawn: 1, 3, 2: which one carries most? [the one with 3]; colour it; L3: order: monto – ponho na água – ponho a carga – olho – mudo uma coisa [1–5, three cards given as fixed]; what helps the boat? borda alta / um furo [borda alta]; then draw your own boat and its trial: boiou or afundou [own]. Versions change the material: 1 tampa de pote · 2 casca de coco · 3 bandeja de papelão encerado · 4 metade de garrafa (cut by the adult, edge taped) · 5 folha grande de bananeira; the numbers of L2: 1-3-2, 2-1-4, 3-5-1, 4-2-3, 1-2-5 [3, 4, 5, 4, 5]. “Afundou” is a result, nobody loses. The adult stays at the tub and empties it afterwards. The adult says: “E se a gente dobrar a borda para cima?” |
| K-688 | no, nl, de, fr, en | O vento está fraco ou forte? (ptp-mar) | src-4.txt:61 | 6+1 | Wind seen on things. L1: fita que cai / fita esticada: where is more wind? [esticada]; L2: three pictures: no wind, a little, strong: bandeira parada, mexendo, esticada: number from weak to strong [1, 2, 3]; L3: a strip of four days: draw the ribbon as it was [own]; and which one does the wind move? circle: folha seca, pipa, papel; not pedra, not banco [three]. Versions change the thing of L1 and L2: 1 fita · 2 bandeira · 3 cata-vento · 4 roupa no varal · 5 coqueiro. Nobody goes out in a storm. The adult says: “Para que lado ele quer levar a fita?” |
| K-895 | nl, en | Palavras que vieram da África (ptp-consciencia-negra) | src-4.txt:86 | 6+1 | A little book of words that came to Brazil from languages of Africa, only those confirmed in SOURCES.md: FUBÁ and CAÇULA (from Quimbundo, a language spoken in Angola), QUITANDA, MIÇANGA, MARIMBA. The adult reads: “Muitas pessoas da África ensinaram palavras que a gente fala até hoje.” L1: three pictures to put on their shadow: saco de fubá, colar de miçanga, marimba; L2: the adult asks, the child points and colours: “Com o que se faz o bolo?” [fubá]; “Quem é o irmão mais novo?” [caçula: the smallest of three brothers and sisters]; “Onde a gente compra verdura?” [quitanda]; “O que enfeita o colar?” [miçanga]; L3: does it make a sound, is it to eat, is it to wear? marimba – som, fubá – comer, miçanga – usar [three]; draw your family of dolls and colour the caçula [the smallest]. Versions, the three of L1: 1 fubá, miçanga, marimba · 2 quitanda, fubá, miçanga · 3 marimba, quitanda, fubá · 4 miçanga, marimba, quitanda · 5 fubá, quitanda, marimba; the four questions of L2 in another order, in 2 and 4 “Que instrumento tem tecla de madeira?” [marimba] for the first. For the adult: many of these people were brought by force and enslaved; for three-year-olds we say who taught the words and keep the rest for later years. The page never says “dialeto” and never “a língua africana”: there are many languages. |
| K-166 | fr | Contas coloridas: repete e continua (ptp-consciencia-negra) | src-4.txt:87 | 6+1 | Strings of big beads. L1: azul, amarela, azul, amarela, … : colour the next bead [azul]; L2: two strings: azul, azul, vermelha, azul, azul, … [vermelha]; verde, branca, verde, branca, … [verde]; L3: a string that grows: 1 vermelha, 1 amarela, 2 vermelhas, 1 amarela, 3 vermelhas, 1 amarela: how many red ones come now? [4]; then invent your own and let a friend read it [own]. Versions change the colours: 1 azul/amarela · 2 verde/vermelha · 3 roxa/branca · 4 laranja/azul · 5 rosa/verde; beads are also told apart by form (round, long) so that the page works in grey. The page says nothing about what bead strings mean in a faith; it shows a hand and a string. Beads are larger than 4 cm; the adult counts them. The adult says: “Azul, amarela, azul… canta para mim o que vem.” |
| K-978 | no, sv, fi, nl, de | Na minha casa, a gente gosta de… (ptp-quem-comemora) | src-4.txt:103 | 6+1 | What we like to do at home on a special day; no feast is presupposed. L1: circle what you do with your people: comer junto, cantar, dormir na rede [free, all three may be circled]; L2: six pictures: cozinhar, dançar, visitar, passear, contar histórias, descansar: colour two that you like most [free]; L3: draw your special day: who? where? what is there to eat? [free]; and find the picture that everybody can do without money: circle: cantar / carro novo [cantar]. Versions change the six things in part: 1 as said · 2 jogar bola, plantar, telefonar para longe · 3 fazer bolo, pintar, tomar banho de rio · 4 ver a lua, arrumar a mesa, ouvir música · 5 soltar pipa, ler, abraçar. No tree, no church, no gifts printed: who wants them draws them. The answer page says: every answer is right. The adult says: “E na sua casa, como é?” |
| K-786 | no, sv, fi, nl, de, fr | Quem precisa de uma ajuda? (ptp-quem-comemora) | src-4.txt:105 | 6+1 | Seeing what somebody needs. L1: Zuri has her hands full in front of the door: who helps? child who opens the door / child who looks away [abre a porta]; L2: three children – three helps: caiu o giz – juntar; está triste – sentar do lado; não alcança o copo – chamar um adulto [in this order]; L3: ask first: Bento in his wheelchair wants to pass: what do I say? “Posso ajudar?” [this one] / pushing without a word; then draw whom you helped or would like to help [free]. Versions change child and moment of L1: 1 Zuri, porta · 2 Gael, água derramada – pano · 3 Alice, casaco preso – segurar a manga · 4 Samir, torre caída – juntar os blocos · 5 Lívia, mochila pesada – carregar junto. The helper is once a boy, once a girl; the child in the wheelchair helps in version 2. The adult says: “Ela pediu ajuda? Pergunta para ela!” |
| K-590 | no, fi | Minha página de lembranças (ptp-tchau) | src-4.txt:116 | 6+1 | A page to remember the year. L1: three pictures of the year: which did you like most? colour it: tinta, água, história [free]; a face for how I feel today; L2: four fields: meu amigo ou amiga, minha brincadeira, minha comida, meu lugar no pátio: draw; the adult writes one word under each [free]; L3: my hand of today: draw around it, and what can it do now that it could not do in February? draw [free]; and to whom do I say goodbye? own drawing. Versions change the frame and the three pictures of L1: 1 tinta, água, história · 2 massinha, dança, horta · 3 bola, livro, lanterna · 4 tambor, bolo, minhoca · 5 pipa, areia, fantoche. No mortarboard, no certificate, no grade. The answer page says: every answer is right. The adult says: “O que você quer guardar deste ano?” |
| K-131 | nl | O tênis não serve mais! (ptp-tchau) | src-4.txt:117 | 6+1 | What grows with me and what does not. L1: a foot and two shoes: which one fits now? [the one as long as the foot], the other is too small; L2: I grew: what had to grow too? camiseta, tênis, calça [these]; not bola, not cadeira do adulto [three]; colour them; L3: three pictures of one plant and three of one child: put each row in order from small to big [1, 2, 3; 1, 2, 3]; and what stays the same size? circle: pedra, colher [two] of pedra, colher, gatinho. Versions change the thing of L1: 1 tênis · 2 camiseta · 3 chinelo · 4 boné · 5 bota; in L3 the plant is feijão, milho, girassol, tomate, abóbora, and the thing that grows is gatinho, cachorrinho, pintinho, bezerro, broto. No child is measured against another. The adult says: “Quem cresceu: você ou o tênis encolheu?” |
| K-074 | nl, fr | Amigo é quem… (ptp-tchau) | src-4.txt:118 | 6+1 | What a friend is. L1: two pictures: which two are friends in this moment? dividem o guarda-chuva / um esconde o tênis do outro [dividem]; L2: four pictures, colour the ones that feel like a friend: espera por mim, me chama para brincar, ri comigo; not ri de mim [three]; L3: friends quarrel too: order: os dois querem o balanço – ficam bravos – combinam a vez – brincam [1–4]; draw something you like to do with a friend, an animal or alone: all are right [free]. Versions change the children: 1 Alice e Kauã, guarda-chuva · 2 Heitor e Dandara, lanche · 3 Laura e Miguel, cobertor · 4 Yasmin e João, livro · 5 Théo e Iara, banco; the unkind picture of L1: esconde o tênis, come tudo sozinho rindo, puxa o cobertor, rasga a página, empurra do banco. Nobody has to have a best friend. The adult says: “Como a gente sabe que é amigo?” |

## Crosswalk rows wanted

In `stage-p/pt/adapt-p/crosswalk-wanted.json` with a sentence for each (and as `.frag.json`; the lead applies them, BEFORE the units are placed): 123 rows on 97 points: `K:greet-ask-and-tell` 2EO04 · `P:my-coat-hook` 3EF07 · `K:what-is-in-the-wrong-place` 2ET05 · `K:places-on-the-school-map` 2ET04 · `K:read-picture-book` 2EF03 · `K:read-picture-book` 2EF04 · `P:carnival-word-cards` 3EF01 · `P:carnival-mask-mirror` 3TS02 · `K:songs-from-around-the-world` 3EO06 · `K:songs-from-around-the-world` 2ET06 · `K:talk-rules` 2EO06 · `K:mazes` 2CG05 · `K:months-and-birthdays` 2ET07 · `K:months-and-birthdays` 3ET07 · `K:i-can` 2EO02 · `K:pour-and-compare` 2ET01 · `K:sun-warms` 3ET02 · `P:safe-at-the-water` 3CG04 · `K:water-and-just-right-portions` 2CG04 · `K:finger-rhymes` 2EF02 · `K:human-body` 2ET07 · `K:joints-where-i-bend` 3EO05 · `K:what-my-body-does` 2EF01 · `K:what-my-body-does` 3CG04 · `K:five-senses` 2ET01 · `K:stop-think-do` 3CG02 · `K:read-picture-book` 2EF02 · `K:listening-to-noises` 2EF02 · `K:rain-gauge` 3ET08 · `P:boot-pairs` 2ET05 · `P:dressing-order` 2ET06 · `K:tooth-brushing` 2CG04 · `K:hygiene-habits` 3CG04 · `K:hygiene-habits` 2ET06 · `K:character-feelings` 3EO01 · `K:character-feelings` 2EF01 · `K:calm-down` 3EO02 · `K:calm-down` 2EO02 · `K:repair-not-throw-away` 3ET02 · `K:picture-dictionary` 3EO06 · `K:build-by-steps` 2CG05 · `K:describe-and-say-more` 3EF01 · `K:pretend-bakery` 2ET07 · `K:school-helpers` 3ET06 · `P:fire-brigade-kit` 2ET05 · `P:fire-brigade-kit` 3ET05 · `K:community-helpers` 3ET05 · `K:many-kinds-of-families` 3EO06 · `K:human-life-cycle` 3ET06 · `K:homes-near-school` 3EO06 · `K:what-things-are-for` 2ET05 · `K:sharp-and-dangerous-things` 3CG04 · `K:sharp-and-dangerous-things` 2CG04 · `K:numbered-steps-how-to` 2EF08 · `K:numbered-steps-how-to` 3EF07 · `P:harvest-table-count` 2ET07 · `K:foods-that-help-me-grow` 2CG04 · `K:songs-from-around-the-world` 3TS01 · `P:bonfire-distance` 3CG04 · `P:bonfire-distance` 2CG04 · `K:fold-and-cut-shapes` 2CG05 · `K:fold-and-cut-shapes` 3TS02 · `K:characters-in-a-play` 3EF04 · `P:baking-steps` 3ET07 · `P:baking-steps` 2ET06 · `K:shared-meal` 2EO01 · `K:weather-temperature` 2ET01 · `K:weather-ready` 2CG04 · `K:snow-ice-melt` 2ET02 · `K:read-picture-book` 2EF06 · `P:song-in-pictures` 2EF02 · `K:flashlight-shadows` 2ET02 · `K:flashlight-shadows` 3ET01 · `K:sleep-play` 2CG04 · `K:dictate-a-story` 2EF06 · `K:push-pull` 3ET02 · `K:ramp-to-target` 3ET02 · `K:things-for-everyone` 3EO06 · `K:things-for-everyone` 3EO01 · `K:tale-characters` 3EO06 · `K:tale-characters` 2EF04 · `P:snow-tracks` 3ET01 · `K:classify-count-kinds` 2ET07 · `K:animal-babies` 3ET05 · `K:animal-food` 2ET03 · `K:from-the-farm-not-the-factory` 3ET02 · `K:same-different-visual` 2ET01 · `K:see-through-or-not` 2ET01 · `K:birds-eye-view` 2ET04 · `K:birds-eye-view` 3ET04 · `K:town-and-country` 3EO06 · `K:visit-nearby` 2EF05 · `K:visit-nearby` 3ET06 · `K:compare-size-extremes` 2ET01 · `K:transport-flying` 2ET05 · `K:road-safety` 2EO06 · `K:safety-gear` 3CG04 · `K:our-tree-through-the-year` 2ET02 · `K:our-tree-through-the-year` 3ET04 · `K:plant-needs` 2ET03 · `K:fact-book-or-story-book` 2EF08 · `K:fact-book-or-story-book` 3ET03 · `P:caterpillar-to-butterfly` 2ET06 · `K:rights-of-every-child` 3EO01 · `K:fair-for-everyone` 3EO07 · `K:fair-for-everyone` 2EO07 · `K:make-the-sounds` 2EF02 · `K:voice-that-fits` 3TS03 · `K:read-picture-book` 2EF05 · `K:what-dissolves` 2ET02 · `K:boat-test` 2ET02 · `K:posters-persuade` 2EF07 · `K:recycling` 2ET05 · `K:good-for-tomorrow` 3ET03 · `P:peel-to-soil` 2ET03 · `P:peel-to-soil` 3ET02 · `K:my-new-words` 3EO06 · `K:simple-calendar` 2ET06 · `K:family-traditions` 3ET06 · `K:festivals-of-the-world` 3EO06 · `K:helping-others` 3EO03 · `K:goodbye-kindergarten` 2EF05 · `K:grows-along` 2ET01. The points were taught for 5-year-olds in the crosswalk; these rows add the goals of the two younger ages.

## Not sure

- K-869: whether the page on skin colours helps is a question for a Black teacher; if nobody has read it by Monday the week goes out with its five other lessons.
- The points `P:snow-tracks` (used here for prints in the sand) and `K:goodbye-kindergarten` carry names of other countries; only the internal name is odd, the Brazilian words of the lesson are right. The unit writer gives the point its own Brazilian title.
- K-098: in Brazil the growing Moon is lit on the left, the waning one on the right (opened, SOURCES.md); drawings taken from a northern edition are turned round.
- The published pages were chosen by title, type and theme; the pictures of our own deck pages were not opened (the site asks automated readers to stop). A unit writer opens each once; the first to look at: k428 (clothes shop), k425-7 (bread), k236-33 and k236-34, k406-4 (swing).
- Whether every picture exists in the library was not checked: peteca, palafita, marimba, saco de fubá, colar de miçanga, bandeirinha, sombrinha de frevo, casca de coco, tatu-bola, crachá are the likely gaps. The writer collects what is missing in one list.
- `cafuné` is used in the rhyme of the week and not as a word from Africa: Wikcionário calls its origin uncertain. `moleque` comes from Quimbundo and is not used: it is also an insult.
- The rhyme and game texts (Corre cutia, Batatinha, Dedo mindinho) are printed by the package of Língua Portuguesa after its own sources; this plan prints none of them.
- The colours of the bins differ from town to town: the published page k357 is used with its own colours, the adult says “as nossas”.

## draft-defs (report only, --repeat)

279 lines refused, all of them expected: the 139 lessons on a type without a Brazilian page yet are reported twice (no published page; not a published type of the point) and the lesson on the NEEDS page once. No other error in any of the 37 weeks. The program counts K points in a P unit as a note (218): that is how a theme year is built. `place-ready-themes.js --loc=pt --list --all` with the wanted rows in a copy of the crosswalk: no problem but titles and pages of types that are not built yet (`node proof.js`).
