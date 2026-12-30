/** pt-trial-medidas.js: the words of the four Brazilian pages on measuring, 1º ano (batch pt-trial, Daily Teaching System, 2026-12-30).
 *  Every noun stands with its article and the contraction it needs; no page puts a bare noun into a frame. */
'use strict';

/* ---- K-164: things measured with one long strip. [drawing of e2-math-art.js, name, side, about how long in cm] */
const TIRA = {
  carteira: ['table', 'a carteira', 'comprimento', 65],
  tapete: ['rug', 'o tapete', 'comprimento', 100],
  janela: ['sill', 'a janela', 'largura', 130],
  banco: ['bench', 'o banco', 'comprimento', 160],
  armario: ['cupboard', 'o armário', 'altura', 185],
  porta: ['doorHeight', 'a porta', 'altura', 210],
  lousa: ['board', 'a lousa', 'comprimento', 300],
};
/** level 2, task 1: what has to fit into a gap. [picture, name, 'da estante', about how wide in cm] */
const MOVEL = [
  ['furniture/bookcase', 'a estante', 'da estante', 90], ['around the house/fridge', 'a geladeira', 'da geladeira', 70], ['around the house/washing_machine', 'a máquina de lavar', 'da máquina de lavar', 60],
  ['around the house/stove', 'o fogão', 'do fogão', 60], ['around the house/sofa', 'o sofá', 'do sofá', 180], ['classroom/cabinet', 'o armário', 'do armário', 80], ['furniture/bench', 'o banco', 'do banco', 140],
];
/** level 3, task 3: three things in two sentences. [text, question, three options, key, how the gate works it out: pairs [longer, shorter], what is asked] */
const TRES = [
  ['A porta mede mais que a janela. A lousa mede mais que a porta.', 'O que mede menos?', ['a porta', 'a janela', 'a lousa'], 'a janela', { p: [['porta', 'janela'], ['lousa', 'porta']], q: 'min' }],
  ['A corda de Iara é mais curta que a de Bento. A de Bento é mais curta que a de Laura.', 'Quem tem a corda mais comprida?', ['Iara', 'Bento', 'Laura'], 'Laura', { p: [['Bento', 'Iara'], ['Laura', 'Bento']], q: 'max' }],
  ['O lápis de Davi é mais comprido que o de Alice. O de Alice é mais comprido que o de Kauã.', 'Quem tem o lápis mais curto?', ['Kauã', 'Alice', 'Davi'], 'Kauã', { p: [['Davi', 'Alice'], ['Alice', 'Kauã']], q: 'min' }],
  ['A mesa é mais alta que a cadeira. A estante é mais alta que a mesa.', 'O que é mais alto?', ['a mesa', 'a cadeira', 'a estante'], 'a estante', { p: [['mesa', 'cadeira'], ['estante', 'mesa']], q: 'max' }],
  ['A cobra de massinha de Heitor é mais curta que a de Ayana. A de Miguel é mais curta que a de Heitor.', 'Quem fez a cobra mais comprida?', ['Ayana', 'Heitor', 'Miguel'], 'Ayana', { p: [['Ayana', 'Heitor'], ['Heitor', 'Miguel']], q: 'max' }],
  ['O sofá mede mais que a cama. A cama mede mais que a mesa.', 'O que mede menos?', ['o sofá', 'a mesa', 'a cama'], 'a mesa', { p: [['sofá', 'cama'], ['cama', 'mesa']], q: 'min' }],
  ['O barbante de Helena é mais comprido que o de Gael. O de Valentina é mais comprido que o de Helena.', 'Quem tem o barbante mais comprido?', ['Gael', 'Valentina', 'Helena'], 'Valentina', { p: [['Helena', 'Gael'], ['Valentina', 'Helena']], q: 'max' }],
  ['O pé de feijão de Arthur é mais baixo que o de Clara. O de Clara é mais baixo que o de João.', 'Qual pé de feijão é mais baixo?', ['o de João', 'o de Clara', 'o de Arthur'], 'o de Arthur', { p: [['Clara', 'Arthur'], ['João', 'Clara']], q: 'min' }],
  ['A ponte azul é mais comprida que a verde. A ponte amarela é mais curta que a verde.', 'Qual ponte é mais curta?', ['a verde', 'a amarela', 'a azul'], 'a amarela', { p: [['azul', 'verde'], ['verde', 'amarela']], q: 'min' }],
  ['A torre de Enzo é mais alta que a de Maria. A de Maria é mais alta que a de Theo.', 'Quem fez a torre mais alta?', ['Theo', 'Enzo', 'Maria'], 'Enzo', { p: [['Enzo', 'Maria'], ['Maria', 'Theo']], q: 'max' }],
];

/* ---- G1-675: what a class can measure with the body. [drawing of e2-math-art.js, name, side, about how many a child of six counts] */
const SALA = {
  palmo: [['table', 'a carteira', 'comprimento', 5], ['tableHeight', 'a carteira', 'altura', 4], ['notebook', 'o caderno', 'altura', 2], ['sill', 'a janela', 'largura', 9], ['bench', 'o banco', 'comprimento', 12]],
  pe: [['doorWidth', 'a porta', 'largura', 4], ['rug', 'o tapete', 'comprimento', 6], ['corridor', 'o corredor', 'largura', 11]],
  passo: [['room', 'a sala', 'comprimento', 16], ['roomShort', 'a sala', 'largura', 13], ['board', 'a lousa', 'comprimento', 6]],
};
const UNIDADE = { palmo: ['palmo', 'palmos', 'do polegar ao dedo mindinho'], pe: ['pé', 'pés', 'do calcanhar ao dedão'], passo: ['passo', 'passos', 'de um pé até o outro'] };
/** level 1, task 1: the thing with the hands or feet laid along it. [name, colour, legs, unit, fewest, most, the question] */
const DEITADO = {
  carteira: ['a carteira', '#C98F55', 1, 'palmo', 4, 6, 'Quantos palmos mede a carteira?'],
  mesa: ['a mesa do professor', '#A9743F', 1, 'palmo', 8, 10, 'Quantos palmos mede a mesa do professor?'],
  prateleira: ['a prateleira', '#D8B98A', 0, 'palmo', 5, 8, 'Quantos palmos mede a prateleira?'],
  tapete: ['o tapete', '#D9737A', 0, 'pe', 6, 9, 'Quantos pés mede o tapete?'],
  tabua: ['a tábua', '#C98F4C', 0, 'pe', 4, 7, 'Quantos pés mede a tábua?'],
};
/** level 2, task 1: what fits better in real life. [picture or drawing, name, palmos | passos] */
const MELHOR = [
  ['classroom/notebook', 'um caderno', 'palmos'], ['classroom/backpack', 'uma mochila', 'palmos'], ['classroom/chair', 'uma cadeira', 'palmos'], ['toys/teddy_bear', 'um ursinho', 'palmos'], ['furniture/cushion', 'uma almofada', 'palmos'], ['classroom/book', 'um livro', 'palmos'],
  ['vehicles/bus', 'um ônibus', 'passos'], ['vehicles/train', 'um trem', 'passos'], ['vehicles/truck', 'um caminhão', 'passos'], ['miscellaneous/house', 'uma casa', 'passos'], ['e2:room', 'uma sala de aula', 'passos'], ['e2:corridor', 'um corredor', 'passos'],
];
/** level 2, task 3: two people, one thing. [the story, first name, count, second name, count, the question, who] */
const MAOS = [
  ['Davi mede a carteira e conta 6 palmos. Ayana mede a mesma carteira e conta 5 palmos.', 'Davi', 6, 'Ayana', 5, 'Quem tem a mão maior?', 'Ayana'],
  ['Laura mede o banco e conta 11 palmos. Gael mede o mesmo banco e conta 13 palmos.', 'Laura', 11, 'Gael', 13, 'Quem tem a mão menor?', 'Gael'],
  ['Kauã mede a prateleira e conta 7 palmos. Alice mede a mesma prateleira e conta 9 palmos.', 'Kauã', 7, 'Alice', 9, 'Quem tem a mão maior?', 'Kauã'],
  ['Clara mede o tapete e conta 9 pés. Bento mede o mesmo tapete e conta 8 pés.', 'Clara', 9, 'Bento', 8, 'Quem tem o pé menor?', 'Clara'],
  ['Miguel mede o corredor e conta 12 pés. Helena mede o mesmo corredor e conta 10 pés.', 'Miguel', 12, 'Helena', 10, 'Quem tem o pé maior?', 'Helena'],
];
/** level 3, task 2: thinking about units; on one page no place has two sizes (conta v+2, adulto v+1, numero v). [text, options | null, key, kind and values for the gate] */
const PENSO = {
  numero: [
    ['Você mede o pátio com passos e depois com pés. Qual número é maior?', ['o dos passos', 'o dos pés'], 'o dos pés', { u: ['passos', 'pés'], q: 'max' }],
    ['Você mede a quadra com palmos e depois com passos. Qual número é menor?', ['o dos palmos', 'o dos passos'], 'o dos passos', { u: ['palmos', 'passos'], q: 'min' }],
    ['Você mede a sala com passos e depois com palmos. Qual número é maior?', ['o dos passos', 'o dos palmos'], 'o dos palmos', { u: ['passos', 'palmos'], q: 'max' }],
    ['Você mede o refeitório com pés e depois com passos. Qual número é menor?', ['o dos pés', 'o dos passos'], 'o dos passos', { u: ['pés', 'passos'], q: 'min' }],
    ['Você mede a biblioteca com passos e depois com palmos. Qual número é menor?', ['o dos passos', 'o dos palmos'], 'o dos passos', { u: ['passos', 'palmos'], q: 'min' }],
  ],
  adulto: [
    ['A professora atravessa a sala e conta 8 passos. Depois Heitor atravessa. Ele conta mais passos ou menos passos do que ela?', ['mais passos', 'menos passos'], 'mais passos', { who: 'criança' }],
    ['Iara atravessa a sala e conta 13 passos. Depois o professor atravessa. Ele conta mais passos ou menos passos do que ela?', ['mais passos', 'menos passos'], 'menos passos', { who: 'adulto' }],
    ['O professor mede o tapete e conta 5 pés. Depois Laura mede. Ela conta mais pés ou menos pés do que ele?', ['mais pés', 'menos pés'], 'mais pés', { who: 'criança' }],
    ['Bento mede a lousa e conta 18 palmos. Depois a professora mede. Ela conta mais palmos ou menos palmos do que ele?', ['mais palmos', 'menos palmos'], 'menos palmos', { who: 'adulto' }],
    ['O professor atravessa a biblioteca e conta 9 passos. Depois Ayana atravessa. Ela conta mais passos ou menos passos do que ele?', ['mais passos', 'menos passos'], 'mais passos', { who: 'criança' }],
  ],
  conta: [
    ['Um tapete mede 7 pés. A turma coloca dois tapetes iguais em fila. Quantos pés mede a fila?', null, 14, { calc: '7 + 7', u: 'pés' }],
    ['O banco mede 12 palmos. Davi já contou 8. Quantos palmos faltam?', null, 4, { calc: '12 − 8', u: 'palmos' }],
    ['O corredor mede 20 passos. Alice já deu 15. Quantos passos faltam?', null, 5, { calc: '20 − 15', u: 'passos' }],
    ['Uma carteira mede 5 palmos. A turma junta três carteiras em fila. Quantos palmos mede a fila?', null, 15, { calc: '5 + 5 + 5', u: 'palmos' }],
    ['A mesa do professor mede 9 palmos. A carteira mede 5. Quantos palmos a mesa mede a mais?', null, 4, { calc: '9 − 5', u: 'palmos' }],
  ],
};

/* ---- G1-911 (no orange: beside the mexerica the two look the same in a black-and-white copy): [picture, noun, with article, 'que a maçã', m | f, grams, plural, 'uma maçã', share of the picture that is empty below the thing] */
const PESOS = {
  folha: ['spring/leaf', 'folha', 'a folha', 'f', 1, 'folhas', 'uma folha', 0.02],
  lapis: ['classroom/pencil', 'lápis', 'o lápis', 'm', 6, 'lápis', 'um lápis', 0.03],
  giz: ['classroom/crayon', 'giz de cera', 'o giz de cera', 'm', 6, 'gizes de cera', 'um giz de cera', 0.02],
  dado: ['toys/dice', 'dado', 'o dado', 'm', 6, 'dados', 'um dado', 0.01],
  morango: ['fruits/strawberry', 'morango', 'o morango', 'm', 20, 'morangos', 'um morango', 0.02],
  meia: ['accessories/sock', 'meia', 'a meia', 'f', 30, 'meias', 'uma meia', 0.03],
  cenoura: ['vegetables/carrot', 'cenoura', 'a cenoura', 'f', 85, 'cenouras', 'uma cenoura', 0.02],
  mexerica: ['fruits/clementine', 'mexerica', 'a mexerica', 'f', 85, 'mexericas', 'uma mexerica', 0.05],
  maca: ['fruits/apple', 'maçã', 'a maçã', 'f', 170, 'maçãs', 'uma maçã', 0.02],
  pera: ['fruits/pear', 'pera', 'a pera', 'f', 170, 'peras', 'uma pera', 0.01],
  batata: ['vegetables/potato', 'batata', 'a batata', 'f', 170, 'batatas', 'uma batata', 0.11],
  livro: ['classroom/book', 'livro', 'o livro', 'm', 500, 'livros', 'um livro', 0.23],
  martelo: ['tools/hammer', 'martelo', 'o martelo', 'm', 900, 'martelos', 'um martelo', 0.02],
  panela: ['kitchen tools/pot', 'panela', 'a panela', 'f', 1200, 'panelas', 'uma panela', 0.13],
  abacaxi: ['fruits/pineapple', 'abacaxi', 'o abacaxi', 'm', 1500, 'abacaxis', 'um abacaxi', 0.01],
  abobora: ['vegetables/pumpkin', 'abóbora', 'a abóbora', 'f', 4000, 'abóboras', 'uma abóbora', 0.06],
  mochila: ['classroom/backpack', 'mochila cheia', 'a mochila cheia', 'f', 4500, 'mochilas cheias', 'uma mochila cheia', 0.01],
};
/** two different things that weigh about the same: the balance has to be read, the pictures do not tell it */
const IGUAIS = [['maca', 'pera'], ['batata', 'maca'], ['lapis', 'giz'], ['dado', 'lapis'], ['cenoura', 'mexerica'], ['pera', 'batata'], ['giz', 'dado']];
/** level 3: two small ones weigh as much as one big one, and something is heavier than the big one: [small, big, heaviest] */
const DUPLAS = [['mexerica', 'maca', 'abacaxi'], ['cenoura', 'maca', 'livro'], ['mexerica', 'batata', 'abobora'], ['cenoura', 'pera', 'panela'], ['mexerica', 'pera', 'martelo']];

/* ---- K-885: things to fill. [the vessel as it is drawn (dm:… = _da-math-k1-art.js, else a library picture), 'na jarra', litres about, height in cm, 'a jarra'] */
const VASOS = {
  colher: ['dm:ske', 'na colher', 0.01, 15, 'a colher'], caneca: ['dm:kop', 'na caneca', 0.25, 10, 'a caneca'], tigela: ['dm:skaal', 'na tigela', 1, 18, 'a tigela'], jarra: ['dm:kande', 'na jarra', 1.9, 25, 'a jarra'],
  panela: ['dm:gryde', 'na panela', 5, 30, 'a panela'], balde: ['dm:spand', 'no balde', 12, 34, 'o balde'], bacia: ['dm:balje', 'na bacia', 30, 52, 'a bacia'],
};
/** level 1: the six pairs of a copy, the bigger one first; no pair stands in more than two of the five copies */
const PARES = [
  'bacia jarra, panela colher, tigela colher, jarra caneca, panela tigela, balde caneca',
  'bacia tigela, bacia caneca, balde jarra, panela colher, panela tigela, jarra caneca',
  'balde caneca, caneca colher, bacia tigela, balde jarra, tigela colher, bacia jarra',
  'bacia panela, jarra colher, bacia caneca, panela jarra, balde tigela, tigela caneca',
  'jarra colher, tigela caneca, balde tigela, bacia panela, panela jarra, caneca colher',
].map((l) => l.split(', ').map((x) => x.split(' ')));
/** level 2: how many cups fill it: [picture, 'a jarra', 'na jarra', fewest, most] */
const XICARAS = {
  tigela: ['dm:skaal', 'a tigela', 'na tigela', 2, 4], bule: ['kitchen tools/teapot', 'o bule', 'no bule', 4, 6], pote: ['kitchen tools/jar', 'o pote', 'no pote', 3, 5], jarra: ['dm:kande', 'a jarra', 'na jarra', 6, 8],
  chaleira: ['camping/kettle', 'a chaleira', 'na chaleira', 7, 9], panela: ['dm:gryde', 'a panela', 'na panela', 9, 12],
};
/** level 2: the four things of a copy with their cups, in the order of the page; the two questions: [more in the first than in the second], [together] */
const CONTAGEM = [
  { l: [['jarra', 7], ['tigela', 3], ['panela', 11], ['bule', 5]], mais: ['panela', 'jarra'], juntos: ['tigela', 'bule'] },
  { l: [['pote', 4], ['chaleira', 8], ['tigela', 2], ['jarra', 6]], mais: ['chaleira', 'tigela'], juntos: ['jarra', 'pote'] },
  { l: [['panela', 12], ['bule', 4], ['jarra', 8], ['pote', 5]], mais: ['jarra', 'pote'], juntos: ['bule', 'panela'] },
  { l: [['bule', 6], ['panela', 9], ['pote', 3], ['chaleira', 7]], mais: ['panela', 'pote'], juntos: ['chaleira', 'bule'] },
  { l: [['tigela', 4], ['jarra', 7], ['chaleira', 9], ['panela', 10]], mais: ['chaleira', 'tigela'], juntos: ['jarra', 'panela'] },
];
/** level 3: [text, how many, of how many, key] */
const ENCHER = [
  ['Um balde enche 3 jarras. Cada jarra enche 4 copos.', 3, 4, 'balde', 'jarra'], ['Uma bacia enche 2 baldes. Cada balde enche 6 jarras.', 2, 6, 'bacia', 'balde'], ['Uma panela enche 4 tigelas. Cada tigela enche 3 xícaras.', 4, 3, 'panela', 'tigela'],
  ['Um galão enche 2 jarras. Cada jarra enche 5 copos.', 2, 5, 'galão', 'jarra'], ['Um balde enche 5 potes. Cada pote enche 3 xícaras.', 5, 3, 'balde', 'pote'],
];

module.exports = { TIRA, MOVEL, TRES, SALA, UNIDADE, DEITADO, MELHOR, MAOS, PENSO, PESOS, IGUAIS, DUPLAS, VASOS, PARES, XICARAS, CONTAGEM, ENCHER };
