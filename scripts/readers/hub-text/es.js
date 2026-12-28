'use strict';
/**
 * DRAFT, native pass owed (2026-12-28). The Mexican Spanish texts of the reader hubs (scripts/readers/build-hubs.js, TEXT[locale]): meta titles
 * (≤ 60) and descriptions (110 to 160), read when scope.es.js and gate.es.js exist. The reader team sets the wording to its scope: which
 * stages are told by letters and which by syllables, EXAMPLE (the key word of each "spelling:sound" of the scope), and `grades`
 * (0 = the last year before school). The address words are etapa-<n> and nivel-<letter> (also in scripts/readers/gate-hubs.js).
 */
const LEVELS = new Proxy({}, { get: (_, k) => require('../gate.es.js').LEVELS[k] });
const list = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} y ${xs[xs.length - 1]}`);
const NAMES = {"0":"preescolar","1":"primer grado","2":"segundo grado","3":"tercer grado"};
const klass = ([a, b] = [1, 1]) => (a === b ? NAMES[a] : `${NAMES[a]} y ${NAMES[b]}`);
/** single letters or syllables become a list; a stage named in words keeps its name */
const skill = (st) => { const xs = st.name.split(/\s+/); return xs.every((x) => [...x].length <= 2) ? list(xs) : st.name; };
const EXAMPLE = {};
const ABOUT = {
  "A": "una oración corta por página, un patrón que se repite y un dibujo claro",
  "B": "oraciones cortas y un patrón que cambia, muchas veces en la última página",
  "C": "cuentos breves y libros informativos, muchas páginas con dos oraciones",
  "D": "cuentos y libros informativos con dos oraciones por página y menos ayuda del dibujo",
  "E": "cuentos y libros informativos con dos oraciones y hasta doce palabras por página",
  "F": "cuentos más largos, hasta tres oraciones por página",
  "G": "libros de siete páginas con diálogos, hasta tres oraciones por página",
  "H": "libros de siete páginas con cuentos más largos",
  "I": "libros de siete páginas con textos más largos y más palabras nuevas"
};
const first = (texts, max) => texts.find((t) => t.length <= max) || texts[texts.length - 1];
module.exports = {
  setSlug: (n) => `etapa-${n}`,
  levelSlug: (l) => `nivel-${l.toLowerCase()}`,
  skillOf: (st) => ({ skill: skill(st), sounds: skill(st) }),
  checkSkill: false,
  soundExample: (spelling, sound) => EXAMPLE[spelling + ':' + sound],
  setTitle: (n, sk) => first([`Minilibros para imprimir, etapa ${n}: ${sk.skill}`, `Minilibros, etapa ${n}: ${sk.skill}`], 60),
  setDescription: (st, sk) => {
    const head = `Minilibros para imprimir para ${klass(st.grades)}, etapa ${st.n}: ${sk.skill}.`;
    const hearts = st.heart && st.heart.length ? [`Palabras que se leen completas: ${list(st.heart)}.`, ''] : [''];
    const tails = ["Cada minilibro se dobla de una hoja y trae preguntas para platicar después de leer.","Cada minilibro se dobla de una hoja, con preguntas sobre el texto."];
    const all = hearts.flatMap((h) => tails.map((t) => [head, h, t].filter(Boolean).join(' ')));
    return first(all, 160);
  },
  noteLine: /^Nuevo en la etapa \d+: .*?\.(?=\s|$)/,
  levelTitle: (level) => first([`Minilibros con dibujos para imprimir, nivel ${level} | ${klass(LEVELS[level].grades)}`, `Minilibros con dibujos, nivel ${level} | ${klass(LEVELS[level].grades)}`], 60),
  levelDescription: (level) => `Minilibros con dibujos para imprimir, nivel ${level}: ${ABOUT[level]}. Para practicar la lectura en ${klass(LEVELS[level].grades)}.`,
  notLetter: /[^a-záéíóúüñ' -]+/g,
  index: {
    metaTitle: "Minilibros para imprimir: aprender a leer paso a paso",
    metaDescription: "Minilibros para imprimir para niños que están aprendiendo a leer: etapa por etapa, de las vocales a las sílabas, y minilibros con dibujos en varios niveles.",
  },
};
