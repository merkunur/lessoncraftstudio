'use strict';
/**
 * The French texts of the reader hubs (scripts/readers/build-hubs.js, TEXT[locale]): names of the étapes, key words, meta
 * titles (≤ 60) and descriptions (110 to 170, here ≤ 160). Teachers and parents type "lecture cp à imprimer", "petit livre à
 * imprimer", "textes déchiffrables", "livres déchiffrables cp" (docs/SEO/daily-system-demand/report.fr.md).
 */
const { LEVELS } = require('../gate.fr.js');
const GRADE = ['grande section', 'CP', 'CE1', 'CE2'];
const list = (xs) => (xs.length <= 2 ? xs.join(' et ') : `${xs.slice(0, -1).join(', ')} et ${xs[xs.length - 1]}`);
const grades = ([a, b] = [1, 1]) => (a === b ? GRADE[a] : `${GRADE[a]} et ${GRADE[b]}`);
const forGrades = ([a, b] = [1, 1]) => (a === b ? `le ${GRADE[a]}` : `le ${GRADE[a]} et le ${GRADE[b]}`);
/** an étape whose scope name is written for the page of the book, as a heading says it (key = the name in scope.fr.js) */
const SKILL = {
  'è ê, e = è': 'è, ê et e (mer)',
  'z, s = z, y = i': 'z, s (rose) et y',
  'c = s, ç, g = j': 'c (cinéma), ç et g (girafe)',
  'er ez et gn': 'er, ez, gn, et (bonnet)',
  'ill ail eil, -ent': 'ill, ail, eil et -ent muet',
  'y x w tion': 'y (voyage), x, w et tion',
};
const skill = (st) => SKILL[st.name] || list(st.name.split(/,\s*/).flatMap((p) => (p.split(/\s+/).every((x) => [...x].length <= 4) ? p.split(/\s+/) : [p])));
/** the key word of a spelling the scope teaches with two sounds, by "spelling:sound" */
const EXAMPLE = { 'e:e': 'le', 'e:_': 'rame', 'e:è': 'mer', 's:z': 'rose', 'x:z': 'deuxième', 'x:s': 'six', 'x:ks': 'taxi', 'x:gz': 'exemple', 'c:s': 'cinéma', 'g:j': 'girafe', 'm:_': 'automne', 'ch:k': 'chorale', 'ill:y': 'feuille', 'ill:iy': 'fille', 'en:in': 'chien', 'y:y': 'voyage', 's:_': 'souris', 'x:_': 'deux', 't:_': 'petit', 'd:_': 'grand', 'p:_': 'loup', 'z:_': 'riz', 'c:_': 'blanc', 'g:_': 'long', 'b:_': 'plomb', 'l:_': 'outil', 'h:_': 'hibou', 'w:ou': 'week-end', 'w:v': 'wagon' };
/** what a niveau asks of the child (LEVELS of gate.fr.js) */
const ABOUT = {
  A: 'une phrase courte par page, une structure qui se répète et une image claire',
  B: 'des phrases courtes et une structure qui change, souvent à la dernière page',
  C: 'de petites histoires et de petits documentaires, une ou deux phrases par page',
  D: 'des histoires et des documentaires, deux phrases par page et moins d\'appui sur l\'image',
  E: 'des histoires et des documentaires, jusqu\'à trois phrases et quinze mots par page',
  F: 'des histoires et des documentaires plus longs, jusqu\'à trois phrases par page',
  G: 'des livrets de sept pages, avec des dialogues et jusqu\'à trois phrases par page',
  H: 'des livrets de sept pages, avec des histoires plus longues et des documentaires',
  I: 'des livrets de sept pages, aux textes plus longs et au vocabulaire plus riche',
};
module.exports = {
  setSlug: (n) => `etape-${n}`,
  levelSlug: (l) => `niveau-${l.toLowerCase()}`,
  skillOf: (st) => ({ skill: skill(st), sounds: skill(st) }),
  checkSkill: false,
  soundExample: (spelling, sound) => EXAMPLE[spelling + ':' + sound],
  setTitle: (n, sk) => [`Petits livres déchiffrables CP à imprimer, étape ${n} : ${sk.skill}`, `Petits livres déchiffrables CP, étape ${n} : ${sk.skill}`, `Petits livres CP, étape ${n} : ${sk.skill}`].find((t) => t.length <= 60) || `Petits livres, étape ${n} : ${sk.skill}`,
  setDescription: (st, sk) => {
    const head = `Petits livres déchiffrables à imprimer pour ${forGrades(st.grades)}, étape ${st.n} : ${sk.skill}.`;
    const hearts = st.heart.length ? [`${st.heart.length === 1 ? 'Mot-outil' : 'Mots-outils'} : ${st.heart.join(', ')}.`, ''] : [''];
    const tails = ['Une feuille à plier par livre et une fiche pour parler du texte.', 'Une feuille à plier par livre, avec des questions.'];
    return hearts.flatMap((h) => tails.map((t) => [head, h, t].filter(Boolean).join(' '))).find((x) => x.length <= 160) || `${head} ${tails[1]}`;
  },
  noteLine: /^Étape \d+ : .*?\.(?=\s|$)/,
  levelTitle: (level) => `Petits livres illustrés ${grades(LEVELS[level].grades)} à imprimer, niveau ${level}`,
  levelDescription: (level) => `Petits livres illustrés à imprimer, niveau ${level} : ${ABOUT[level]}. Lecture pour ${forGrades(LEVELS[level].grades)}.`,
  notLetter: /[^a-zàâäçéèêëîïôöùûüÿœæ'’ -]+/g,
  index: {
    metaTitle: 'Petits livres à imprimer pour la lecture au CP',
    metaDescription: 'Petits livres pour apprendre à lire au CP : des livres déchiffrables, étape par étape, et des livres illustrés par niveau. À imprimer et à plier.',
  },
};
