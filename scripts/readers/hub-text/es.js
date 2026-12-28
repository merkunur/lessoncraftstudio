'use strict';
/**
 * The Mexican Spanish texts of the reader hubs (scripts/readers/build-hubs.js, TEXT[locale]; 2026-12-28): names of the etapas, chips, meta
 * titles (≤ 60) and descriptions (110 to 160). Teachers type "lecturas cortas", "lecturas primer grado", "lecturas con sílabas", "mini libros
 * para imprimir" (docs/SEO/daily-system-demand/report.es.md). The books are "minilibros": "paso a paso" (scope.es.js) and "con ilustraciones"
 * (LEVELS of gate.es.js), the words of content/readers/ui.es.json. Seseo: every key word is read as in Mexico (b and v, ll and y, s, z and ce
 * sound alike; the etapa is one of spelling).
 */
const LEVELS = new Proxy({}, { get: (_, k) => require('../gate.es.js').LEVELS[k] });
const list = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} y ${xs[xs.length - 1]}`);
const NAMES = { 1: 'primer', 2: 'segundo', 3: 'tercer' };
const grado = ([a, b] = [1, 1]) => (a === b ? `${NAMES[a]} grado` : `${NAMES[a]} y ${NAMES[b]} grado`);
/** per etapa: `skill` stands after "etapa 3: " in titles and headings; `chips` are the new things, one chip each, with a word that shows it */
const V = {
  1: { skill: 'las vocales', chips: ['a', 'e', 'i', 'o', 'u'] },
  2: { skill: 'sílabas con M y L', chips: [['m', 'mole'], ['l', 'lima']] },
  3: { skill: 'sílabas con P y S', chips: [['p', 'papa'], ['s', 'sopa']] },
  4: { skill: 'sílabas con T y N', chips: [['t', 'tina'], ['n', 'nota']] },
  5: { skill: 'sílabas como el, un, sol', chips: [['sílaba que cierra', 'sol']] },
  6: { skill: 'sílabas con R y RR', chips: [['r', 'rana'], ['rr', 'perro']] },
  7: { skill: 'D, ie y ue', chips: [['d', 'dado'], ['ie', 'pie'], ['ue', 'rueda']] },
  8: { skill: 'sílabas con B y V', chips: [['b', 'bota'], ['v', 'vaso']] },
  9: { skill: 'ca, co, cu y que, qui', chips: [['ca', 'casa'], ['co', 'coco'], ['cu', 'cuna'], ['que', 'queso'], ['qui', 'equipo']] },
  10: { skill: 'ga, go, gu y gue, gui', chips: [['ga', 'gato'], ['go', 'gorra'], ['gu', 'gusano'], ['gue', 'manguera'], ['gui', 'guitarra']] },
  11: { skill: 'sílabas con F, CH y Ñ', chips: [['f', 'foca'], ['ch', 'chile'], ['ñ', 'niña']] },
  12: { skill: 'J y ge, gi', chips: [['j', 'jugo'], ['ge', 'gente'], ['gi', 'girasol']] },
  13: { skill: 'sílabas con LL y con Y', chips: [['ll', 'llave'], ['y', 'yoyo']] },
  14: { skill: 'H, Z y ce, ci', chips: [['h', 'hilo'], ['z', 'zapato'], ['ce', 'cena'], ['ci', 'cinco']] },
  15: { skill: 'sílabas trabadas', chips: [['tr', 'tren'], ['pl', 'plato'], ['br', 'libro'], ['fl', 'flor']] },
  16: { skill: 'güe, güi, X, K y W', chips: [['güe', 'cigüeña'], ['güi', 'pingüino'], ['x', 'taxi'], ['k', 'kilo'], ['w', 'sándwich']] },
  17: { skill: 'palabras largas', chips: [['palabra larga', 'refrigerador']] },
};
const of = (st) => { if (!V[st.n]) throw new Error('hub-text/es.js: no text for etapa ' + st.n); return V[st.n]; };
/** what a nivel asks of the child (LEVELS of gate.es.js) */
const ABOUT = {
  A: 'una oración corta por página, una estructura que se repite y una ilustración clara',
  B: 'oraciones cortas y una estructura que cambia, muchas veces en la última página',
  C: 'cuentos cortos y textos informativos, muchas páginas con dos oraciones',
  D: 'cuentos y textos informativos con dos oraciones por página y menos ayuda de la ilustración',
  E: 'cuentos y textos informativos con dos oraciones y hasta trece palabras por página',
  F: 'cuentos y textos informativos más largos, hasta tres oraciones por página',
  G: 'siete páginas con diálogos, hasta tres oraciones por página',
  H: 'siete páginas, cuentos y textos informativos más largos',
  I: 'siete páginas con textos más largos y más palabras nuevas',
};
const fit = (texts, max, min = 0) => texts.find((t) => t.length <= max && t.length >= min) || texts.find((t) => t.length <= max) || texts[texts.length - 1];
const TAILS = ['Cada minilibro se dobla de una hoja y trae preguntas para platicar.', 'Minilibros de una hoja, con preguntas para platicar.', 'De una hoja, con preguntas.'];
module.exports = {
  setSlug: (n) => `etapa-${n}`,
  levelSlug: (l) => `nivel-${l.toLowerCase()}`,
  skillOf: (st) => ({ skill: of(st).skill, sounds: of(st).skill }),
  checkSkill: false,
  // the Mexican scope names letters and kinds of syllable, not "spelling:sound" pairs
  soundsOf: (st) => of(st).chips.map((c) => (Array.isArray(c) ? { spelling: c[0], example: c[1] } : { spelling: c })),
  setTitle: (n, sk) => fit([`Minilibros para imprimir, etapa ${n}: ${sk.skill} | Primer grado`, `Minilibros para imprimir, etapa ${n}: ${sk.skill}`, `Minilibros, etapa ${n}: ${sk.skill}`], 60),
  setDescription: (st, sk) => {
    const head = `Lecturas cortas de ${grado(st.grades)} para imprimir, etapa ${st.n}: ${sk.skill}.`;
    const hearts = st.heart.length ? [`${st.heart.length === 1 ? 'Palabra' : 'Palabras'} de un vistazo: ${list(st.heart.map((w) => `“${w}”`))}.`, ''] : [''];
    return fit(hearts.flatMap((h) => TAILS.map((t) => [head, h, t].filter(Boolean).join(' '))), 160, 110);
  },
  noteLine: /^Nuevo en la etapa \d+: .*?\.(?=\s|$)/,
  levelTitle: (level) => fit([`Lecturas cortas con ilustraciones, nivel ${level} | ${grado(LEVELS[level].grades).replace(/^./, (c) => c.toUpperCase())}`, `Lecturas cortas con ilustraciones, nivel ${level}`], 60),
  levelDescription: (level) => fit([`Minilibros con ilustraciones para imprimir, nivel ${level}: ${ABOUT[level]}. Lecturas cortas para ${grado(LEVELS[level].grades)}.`, `Minilibros con ilustraciones, nivel ${level}: ${ABOUT[level]}. Lecturas cortas para ${grado(LEVELS[level].grades)}.`, `Minilibros para imprimir, nivel ${level}: ${ABOUT[level]}. Para ${grado(LEVELS[level].grades)}.`], 160, 110),
  notLetter: /[^a-záéíóúüñ' -]+/g,
  index: {
    metaTitle: 'Minilibros para imprimir: lecturas cortas de primer grado',
    metaDescription: 'Minilibros para imprimir y armar con una hoja: lecturas cortas con sílabas para niños que aprenden a leer, paso a paso, y minilibros con ilustraciones por nivel.',
  },
};
