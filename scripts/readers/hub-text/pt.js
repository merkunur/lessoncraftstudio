'use strict';
/**
 * DRAFT, native pass owed (2026-12-28). The Brazilian Portuguese texts of the reader hubs (scripts/readers/build-hubs.js, TEXT[locale]): meta titles
 * (≤ 60) and descriptions (110 to 160), read when scope.pt.js and gate.pt.js exist. The reader team sets the wording to its scope: which
 * stages are told by letters and which by syllables, EXAMPLE (the key word of each "spelling:sound" of the scope), and `grades`
 * (0 = the last year before school). The address words are etapa-<n> and nivel-<letter> (also in scripts/readers/gate-hubs.js).
 */
const LEVELS = new Proxy({}, { get: (_, k) => require('../gate.pt.js').LEVELS[k] });
const list = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}`);
const NAMES = {"0":"educação infantil","1":"1º ano","2":"2º ano","3":"3º ano"};
const klass = ([a, b] = [1, 1]) => (a === b ? NAMES[a] : `${NAMES[a]} e ${NAMES[b]}`);
/** single letters or syllables become a list; a stage named in words keeps its name */
const skill = (st) => { const xs = st.name.split(/\s+/); return xs.every((x) => [...x].length <= 2) ? list(xs) : st.name; };
const EXAMPLE = {};
const ABOUT = {
  "A": "uma frase curta por página, um modelo que se repete e uma figura clara",
  "B": "frases curtas e um modelo que muda, muitas vezes na última página",
  "C": "histórias curtas e livros informativos, muitas páginas com duas frases",
  "D": "histórias e livros informativos com duas frases por página e menos ajuda da figura",
  "E": "histórias e livros informativos com duas frases e até doze palavras por página",
  "F": "histórias mais longas, com até três frases por página",
  "G": "livros de sete páginas com falas, até três frases por página",
  "H": "livros de sete páginas com histórias mais longas",
  "I": "livros de sete páginas com textos mais longos e mais palavras novas"
};
const first = (texts, max) => texts.find((t) => t.length <= max) || texts[texts.length - 1];
module.exports = {
  setSlug: (n) => `etapa-${n}`,
  levelSlug: (l) => `nivel-${l.toLowerCase()}`,
  skillOf: (st) => ({ skill: skill(st), sounds: skill(st) }),
  checkSkill: false,
  soundExample: (spelling, sound) => EXAMPLE[spelling + ':' + sound],
  setTitle: (n, sk) => first([`Livrinhos para imprimir, etapa ${n}: ${sk.skill}`, `Livrinhos, etapa ${n}: ${sk.skill}`], 60),
  setDescription: (st, sk) => {
    const head = `Livrinhos para imprimir para ${klass(st.grades)}, etapa ${st.n}: ${sk.skill}.`;
    const hearts = st.heart && st.heart.length ? [`Palavras para ler inteiras: ${list(st.heart)}.`, ''] : [''];
    const tails = ["Cada livrinho se dobra de uma folha e traz perguntas para conversar depois da leitura.","Cada livrinho se dobra de uma folha, com perguntas sobre o texto."];
    const all = hearts.flatMap((h) => tails.map((t) => [head, h, t].filter(Boolean).join(' ')));
    return first(all, 160);
  },
  noteLine: /^Novo na etapa \d+: .*?\.(?=\s|$)/,
  levelTitle: (level) => first([`Livrinhos ilustrados para imprimir, nível ${level} | ${klass(LEVELS[level].grades)}`, `Livrinhos ilustrados, nível ${level} | ${klass(LEVELS[level].grades)}`], 60),
  levelDescription: (level) => `Livrinhos ilustrados para imprimir, nível ${level}: ${ABOUT[level]}. Para treinar a leitura no ${klass(LEVELS[level].grades)}.`,
  notLetter: /[^a-záâãàçéêíóôõú' -]+/g,
  index: {
    metaTitle: "Livrinhos para imprimir: aprender a ler passo a passo",
    metaDescription: "Livrinhos para imprimir para crianças que estão aprendendo a ler: etapa por etapa, das vogais às sílabas, e livrinhos ilustrados em vários níveis. É só dobrar.",
  },
};
