'use strict';
/**
 * Brazilian substitute lessons, matemática, 1º ano: the texts by worksheet type (pt-units-trial, 2026-12-30). Every text is true of ALL pages of its type (easier, basic, harder):
 * no answer and no picture of one page. The substitute is spoken to as “você”; “ … ” is what is said to the class. A type stands in one text file of the language only.
 */
const T = {}, add = (point, type, say, first, stuck) => { ((T[point] = T[point] || { byType: {} }).byType)[type] = { say, first, stuck }; };

// --- início do ano
add('K:matrix-logic', 'K-068',
  '“Em cada fileira, a figura é sempre a mesma. Em uma delas ficou um quadro vazio. Qual das três figuras da direita cabe ali? Circulem.”',
  'Desenhe na lousa uma fileira com três sóis e, embaixo, uma fileira com uma lua, um quadro vazio e outra lua. O que falta? Um aluno desenha e diz como descobriu.',
  'Leiam a fileira juntos, em voz alta, com o dedo em cada figura. Parem no quadro vazio e digam o nome que falta.');
add('K:compare-groups', 'K-641',
  '“Liguem cada figura da fileira de cima a uma figura da fileira de baixo. Sobrou alguma sem par? Então circulem a fileira que tem mais. Se não sobrou nenhuma, pintem a estrela.”',
  'Chame quatro alunos e entregue três cadernos, um para cada um, até acabar. Quem ficou sem? “Há mais alunos do que cadernos.” Depois façam juntos a primeira linha da ficha.',
  'O aluno põe um dedo em uma figura de cima e outro na de baixo, e só então traça a linha. No fim pergunte: “Alguém ficou sozinho?”');
add('K:count-sides', 'K-075',
  '“Passem o dedo pela borda da figura. Quando a borda vira, começa outro lado. Quantos lados são? Escrevam o número.”',
  'Desenhe na lousa o contorno de uma letra T bem grossa. Faça um risquinho no lado em que você começa e conte com a turma, um lado para cada pedaço reto. São oito.',
  'Peça um risquinho em cada lado já contado. Quando todos os lados têm risquinho, é hora de parar.');
add('1:mazes', 'G1-423',
  '“Cada animal segura uma linha. Sigam a linha com o dedo, de baixo para cima, sem levantar. Depois escrevam o número do animal no quadradinho lá do alto.”',
  'Desenhe na lousa duas linhas que se cruzam, com 1 e 2 embaixo. Um aluno segue a primeira com o dedo. No cruzamento a gente segue em frente: ninguém troca de linha.',
  'O aluno passa o lápis de cor por cima de uma linha só, começando embaixo. Depois faz a próxima com outra cor.');
// --- meio do ano
add('1:picture-sudoku', 'G1-158',
  '“Em cada linha, em cada coluna e em cada bloco entram as quatro figuras, uma vez cada uma. Desenhem as que faltam. Pode ser um desenho bem simples.”',
  'Procurem juntos uma linha, uma coluna ou um bloco em que faltem poucas figuras. Quais já estão lá? Qual ainda não apareceu?',
  'Digam os nomes das quatro figuras que estão embaixo da grade. Cubra com o dedo as que a linha já tem. O que sobrou?');
add('K:count-on', 'K-444',
  '“O número na caixa diz quantas já estão lá dentro. Não precisamos contar essas de novo: comecem nesse número e continuem contando as que estão do lado de fora. Se houver um quadradinho embaixo da figura, escrevam nele o número que vocês disseram. Quantas são ao todo?”',
  'Ponha nove lápis no estojo, um por um, contando com a turma, e feche. Deixe mais três na mesa. “Nove… dez, onze, doze.” Quem começou no 1? É certo, mas demora mais.',
  'O aluno põe a mão sobre a caixa, diz o número dela em voz alta e só depois toca as figuras de fora, uma de cada vez.');
add('K:take-away', 'K-451',
  '“Contem todos os pontos do quadro. Os que têm um risco foram tirados. Quantos sobraram? Escrevam o que falta embaixo do quadro.”',
  'Desenhe na lousa um quadro de dez com seis pontos e risque quatro. Quantos eram? Quantos saíram? Quantos ficaram? Leiam juntos: “Seis menos quatro é igual a dois.”',
  'Cubra os pontos riscados com o dedo ou com uma borracha. Os que ainda se veem são os que sobraram.');
add('K:dot-to-dot-sequence', 'K-285',
  '“Achem o número 1: a linha começa ali. Sigam os números na ordem, sem pular nenhum. Que figura vai aparecer?”',
  'Contem juntos até 20, batendo de leve na carteira. Depois todos procuram o 1 e o 2 na ficha e traçam a primeira linha.',
  'Pare no último número já ligado e pergunte: “Quem vem depois?” O aluno conta baixinho desde o 1, se precisar, e procura esse número no desenho.');
// --- fim do ano
add('1:logic-picture-clues', 'G1-349',
  '“Cada criança tem uma figura, e nenhuma se repete. Olhem primeiro as pistas ao lado: a figura circulada a criança tem; a figura riscada ela não tem. Marquem na tabela o que já sabem e descubram o resto. No fim, circulem embaixo da tabela a figura de cada criança.”',
  'Faça uma na lousa: Ana, Caio e Lia têm uma bola, uma pipa ou um pião, uma coisa cada um. Lia não tem a bola nem a pipa. O que ela tem? Caio não tem a bola. E a Ana? Marque na tabela com a turma.',
  'Leia uma pista só e ajude a marcar. Quando uma criança já tem a sua figura, risquem essa figura nas outras linhas. Em que linha sobrou um quadradinho só?');
add('1:true-false-equations', 'G1-443',
  '“Façam a conta e comparem. Se os dois lados do sinal de igual têm o mesmo valor, a conta está certa: circulem o sinal de certo. Se não têm, circulem o X.”',
  'Escreva na lousa 6 + 7 = 13 e 11 = 5 + 8. Quem acha que está certo põe a mão na cabeça; quem acha que está errado cruza os braços. O resultado também pode vir antes do sinal de igual.',
  'O aluno escreve o resultado em número pequeno embaixo da conta. Depois compara os dois lados: são iguais?');
add('1:number-walls', 'G1-246',
  '“Cada tijolo vale a soma dos dois que estão logo embaixo dele. Completem os números que faltam.”',
  'Desenhe na lousa uma pirâmide com 3, 5 e 2 na base. Um aluno mostra com dois dedos em quais tijolos cada um do meio se apoia. São 8 e 7, e no topo fica 15.',
  'Procurem três tijolos que se tocam, dois embaixo e um em cima, com um só vazio. Ali já dá para descobrir o número.');
add('1:mazes', 'G1-421',
  '“Achem o caminho pelos túneis, primeiro com o dedo, depois com o lápis. Pela terra não se passa.”',
  'Todos põem o dedo na seta, onde o caminho começa, e depois na bandeirinha, onde ele termina. Quem encontrou um túnel sem saída?',
  'Se o túnel não tem saída, volte até o último lugar em que ele se dividia e tente o outro lado. Quem preferir pode começar pela bandeirinha.');
module.exports = { loc: 'pt', points: T };
