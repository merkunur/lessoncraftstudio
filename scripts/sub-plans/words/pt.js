'use strict';
/**
 * Brazilian Portuguese: the lists of the picture-word rule (scripts/sub-plans/picture-words.js, 2026-12-28). A script of a week lesson names
 * only things its page shows. A noun of the picture library found in a script is allowed without the page when it is one of these:
 *   direction  a library word that is also a word of the directions (what to draw, where to write, people, actions)
 *   generic    a thing of the classroom or the body
 *   homographs a form that is mostly not the picture ("vela", "manga", "como")
 *   examples   point id → word → reason: the example words of a point's rule, said or written on the board
 *   drawn      worksheet type → the things the type draws itself (not library pictures), read from its pages
 * The teams write `examples`, `drawn` and `homographs` in a file of their own, lists/sub-words.<loc>-<lane>.js
 * (module.exports = { examples: {}, drawn: {}, homographs: [] }), never here. Never widen `direction` to silence a finding.
 */
const generic = (list) => Object.fromEntries(list.map((w) => [w, 'the classroom or the body']));
const lanes = require('../lists/_lanes.js').words('pt');
module.exports = {
  letter: '[a-záâãàéêíóôõúüç]',
  letters: 'a-záâãàéêíóôõúüç',
  generic: generic([
    'lousa', 'quadro', 'papel', 'folha', 'folhas', 'lápis', 'giz', 'caneta', 'canetas', 'canetinha', 'canetinhas', 'borracha', 'livro', 'livros',
    'caderno', 'cadernos', 'cadeira', 'cadeiras', 'mesa', 'mesas', 'carteira', 'carteiras', 'porta', 'portas', 'janela', 'janelas', 'relógio',
    'relógios', 'calendário', 'régua', 'réguas', 'tesoura', 'cola', 'estojo', 'mochila', 'caixa', 'caixas', 'estante', 'mão', 'mãos', 'dedo', 'dedos',
    'polegar', 'boca', 'lábio', 'lábios', 'dente', 'dentes', 'língua', 'olho', 'olhos', 'orelha', 'orelhas', 'ouvido', 'queixo', 'braço', 'braços',
    'joelho', 'joelhos', 'cabeça', 'corpo', 'pé', 'pés', 'cubinho', 'cubinhos']),
  direction: new Set([
    'círculo', 'círculos', 'anel', 'quadrado', 'quadrados', 'retângulo', 'retângulos', 'triângulo', 'triângulos', 'losango', 'losangos', 'letra',
    'letras', 'quadradinho', 'quadradinhos', 'cartão', 'cartões', 'cartela', 'chave', 'cruz', 'família', 'famílias', 'linha', 'linhas', 'ponto',
    'pontos', 'pontinho', 'pontinhos', 'página', 'páginas', 'desenho', 'desenhos', 'imagem', 'imagens', 'figura', 'figuras', 'palavra', 'palavras',
    'número', 'números', 'balança', 'balanças', 'escada', 'árvore', 'árvores', 'bandeira', 'prateleira', 'bússola', 'cubo', 'cubos', 'dado', 'dados',
    'coração', 'corações', 'espelho', 'casa', 'casas', 'escorregador', 'laranja', 'água', 'planta', 'plantas', 'menino', 'menina', 'criança', 'crianças',
    'bebê', 'irmão', 'irmã', 'mamãe', 'papai', 'mãe', 'pai', 'avó', 'avô', 'tia', 'tio', 'primo', 'prima', 'professora', 'professor', 'turma', 'sala',
    'escola', 'rosto', 'presente', 'luz', 'comida', 'perna', 'cabelo', 'gelo', 'torre', 'estrela', 'estrelas', 'pedra', 'pedras', 'rua', 'ruas',
    'caminho', 'seta', 'setas', 'placa', 'trem', 'fileira', 'fileiras', 'fila', 'jogo', 'moeda', 'moedas', 'cédula', 'cédulas', 'bola', 'esfera',
    'esferas', 'cilindro', 'pirâmide', 'cone', 'corda', 'máquina', 'canto', 'cantos', 'metade', 'ponteiro', 'ponteiros', 'termômetro', 'coluna',
    'colunas', 'degrau', 'corrente', 'real', 'reais', 'conta', 'contas', 'borda', 'março', 'marca', 'ler', 'escrever', 'desenhar', 'pintar', 'andar',
    'pular', 'correr', 'sentar', 'comer', 'brincar', 'cantar', 'contar', 'dormir', 'beber', 'vermelho', 'azul', 'verde', 'amarelo', 'preto', 'branco',
    'rosa', 'roxo', 'marrom', 'cinza']),
  homographs: new Set(['como', 'vela', 'meia', 'pena', 'manga', 'sobe', 'pia', 'nada', 'uma', 'sal', 'sola', 'tarde', 'mata', ...lanes.homographs]),
  examples: lanes.examples,
  drawn: lanes.drawn,
};
