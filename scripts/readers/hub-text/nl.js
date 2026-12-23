'use strict';
/**
 * The Dutch texts of the reader hubs (scripts/readers/build-hubs.js, TEXT[locale]): names of the stappen, key words, meta titles
 * (≤ 60) and descriptions (110 to 170, here ≤ 160). Teachers and parents type "leesboekjes groep 3", "eerste leesboekjes",
 * "leesboekjes printen" (docs/SEO/daily-system-demand/report.nl.md).
 */
const { LEVELS } = require('../gate.nl.js');
const GROEP = ['groep 2', 'groep 3', 'groep 4', 'groep 5'];
const list = (xs) => (xs.length <= 2 ? xs.join(' en ') : `${xs.slice(0, -1).join(', ')} en ${xs[xs.length - 1]}`);
const groepen = ([a, b] = [1, 1]) => (a === b ? GROEP[a] : `groep ${a + 2} en ${b + 2}`);
/** "ee, b, oe en a"; a stap named by example words says so: "woorden als stop en kast" */
const skill = (st) => (st.phrase ? `woorden als ${st.name}` : list(st.name.split(/\s+/)));
/** the key word of a spelling the scope teaches with two sounds, by "spelling:sound" */
const EXAMPLE = { 'a:aa': 'water', 'e:ee': 'zebra', 'o:oo': 'bomen', 'u:uu': 'muren', 'e:q': 'moeder', 'd:t': 'hond', 'b:p': 'heb', 'c:k': 'cola', 'c:s': 'citroen', 'y:ie': 'baby', 'y:i': 'gymles', 'y:j': 'yoghurt', 'ch:sj': 'chef', 'i:ie': 'liter', 'g:zj': 'giraffe' };
/** what a niveau asks of the child (LEVELS of gate.nl.js) */
const ABOUT = {
  A: 'één korte zin per bladzijde, een vast zinspatroon en een duidelijk plaatje',
  B: 'korte zinnen en een patroon dat verandert, vaak op de laatste bladzijde',
  C: 'kleine verhalen en weetjesboekjes, meestal twee zinnen op een bladzijde',
  D: 'verhalen en weetjesboekjes met twee zinnen per bladzijde en minder houvast aan het plaatje',
  E: 'verhalen en weetjesboekjes met twee zinnen en tot twaalf woorden per bladzijde',
  F: 'langere verhalen en weetjesboekjes, tot drie zinnen per bladzijde',
  G: 'boekjes van zeven bladzijden met gesprekjes en tot drie zinnen per bladzijde',
  H: 'boekjes van zeven bladzijden met langere verhalen en weetjesboekjes',
  I: 'boekjes van zeven bladzijden met langere teksten en meer nieuwe woorden',
};
module.exports = {
  setSlug: (n) => `stap-${n}`,
  levelSlug: (l) => `niveau-${l.toLowerCase()}`,
  skillOf: (st) => ({ skill: skill(st), sounds: skill(st) }),
  checkSkill: false,
  soundExample: (spelling, sound) => EXAMPLE[spelling + ':' + sound],
  setTitle: (n, sk) => [`Leesboekjes groep 3 om te printen, stap ${n}: ${sk.skill}`, `Leesboekjes groep 3, stap ${n}: ${sk.skill}`].slice(n > 16 ? 2 : 0).find((t) => t.length <= 60) || `Leesboekjes, stap ${n}: ${sk.skill}`,
  setDescription: (st, sk) => {
    const head = `Leesboekjes om te printen voor ${groepen(st.grades)}, stap ${st.n}: ${sk.skill}.`;
    const hearts = st.heart.length ? [`${st.heart.length === 1 ? 'Globaalwoord' : 'Globaalwoorden'}: ${list(st.heart)}.`, ''] : [''];
    const tails = ['Elk boekje vouw je van één blad. Voor na het lezen is er een praatblad.', 'Elk boekje vouw je van één blad papier, met een praatblad erbij.', 'Elk boekje vouw je van één blad papier.'];
    return hearts.flatMap((h) => tails.map((t) => [head, h, t].filter(Boolean).join(' '))).find((x) => x.length <= 160) || `${head} ${tails[2]}`;
  },
  noteLine: /^Nieuw in stap \d+: .*?\.(?=\s|$)/,
  levelTitle: (level) => [`Leesboekjes met plaatjes ${groepen(LEVELS[level].grades)} om te printen, niveau ${level}`, `Leesboekjes met plaatjes ${groepen(LEVELS[level].grades)}, niveau ${level}`].find((t) => t.length <= 60),
  levelDescription: (level) => `Leesboekjes met plaatjes om te printen, niveau ${level}: ${ABOUT[level]}. Voor ${groepen(LEVELS[level].grades)}.`,
  notLetter: /[^a-zéèëïöü'’ -]+/g,
  index: {
    metaTitle: 'Leesboekjes groep 3 om te printen: eerste leesboekjes',
    metaDescription: 'Leesboekjes voor groep 3, 4 en 5 om te printen en te vouwen: per stap met de letters die het kind al kent, en per niveau met plaatjes. Met een praatblad erbij.',
  },
};
