/** What the class does together without a sheet in the Brazilian substitute lessons, matemática, 1º ano (pt-units-trial, 2026-12-30): a game to begin with, a minute of movement after the
 *  first sheet, a game to end with. Nobody is out, nobody is compared, nothing asks about home. (grade, subject, week or time of year, kind) → text or null. UM2 adds its weeks. */
'use strict';
const morning = {
  early: 'Quantas palmas? De costas para a turma, bata palmas devagar, de uma a dez vezes. Os alunos contam em silêncio e mostram o número com os dedos. Na quarta vez, quem bate as palmas é um aluno.',
  middle: 'Adivinhe o número: escreva um número até 20 em um papel e dobre. A turma faz perguntas que só se respondem com sim ou não: “É maior que 10?” Anote na lousa o que já se sabe.',
  late: 'O número do dia: escreva 18 na lousa. Em duplas, os alunos procuram contas que dão 18, quantas conseguirem. Escreva oito delas e leiam juntos. Qual foi a mais surpreendente?',
};
const closing = {
  early: 'Quem trocou de lugar? Cinco alunos fazem uma fila. A turma olha bem, fecha os olhos, e dois deles trocam de lugar. Quem trocou? Quem está agora no meio?',
  middle: 'Quanto falta para dez? Em duplas, um aluno mostra alguns dedos e o outro mostra quantos faltam para 10. Depois de cinco rodadas, trocam de papel.',
  late: 'Mais comprido ou mais curto que a carteira? Diga o nome de uma coisa da sala que dá para carregar. Quem acha que é mais comprida abre os braços; quem acha que é mais curta junta as mãos. No fim, levem as duas mais difíceis até a carteira e confiram, começando na mesma borda.',
};
const pause = {
  early: 'Todos de pé! Diga um número até cinco: a turma dá esse número de pulinhos leves no lugar. Depois todos se sentam bem devagar, contando do cinco ao zero.',
  middle: 'Marcha no lugar: vinte passos, contados juntos em voz alta. No vinte, todos viram estátua e respiram fundo.',
  late: 'Vamos esticar o corpo: primeiro bem alto, depois bem largo. Agora, bem pequenininhos! Três respirações lentas, e todos se sentam.',
};
const mine = (g, s) => String(g) === '1' && s === 'math';
module.exports = (g, s, when, kind) => (mine(g, s) && { morning, closing }[kind] && { morning, closing }[kind][when]) || null;
module.exports.pause = (g, s, when, kind) => (mine(g, s) && kind === 'math' && pause[when]) || null;
