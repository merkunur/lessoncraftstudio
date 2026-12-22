'use strict';
/**
 * The French maths years after the new pages of batch fr-math-gaps (2026-12-22): the lessons of every unit in their order.
 * A string is a lesson that was there before (its id, or its point) and stays as it is; an object is a new lesson.
 * `set` changes how long an old lesson takes (planDays: a goal the class has met before takes two sessions, not three).
 */
const L = (point, name, types, o = {}) => ({ point, ...(name ? { id: point + '#' + name } : {}), types: [].concat(types), tool: null, activity: null, ...o });
const only = (t, lv) => ({ core: { [t]: lv }, noEasy: [t], noHard: [t] });   // this level of the page and no other: the other levels are lessons of their own
module.exports.ORDER = {
  /* ---------------------------------------------------------------- grande section */
  'frk-longueurs-et-masses': ['K:compare-size-extremes', 'K:compare-size-extremes#longueurs-et-masses', 'K:compare-size-extremes#longueurs-et-masses-2', 'K:order-by-size', 'K:order-by-size#longueurs-et-masses',
    L('K:compare-with-a-strip', null, 'K-164'), 'K:heavy-light', L('K:heavy-light', 'plus-lourd-meme-masse', 'K-165')],
  'frk-composer-decomposer': ['K:number-bonds-k', 'K:number-bonds-k#composer-decomposer', 'K:number-bonds-k#composer-decomposer-2', L('K:number-bonds-k', 'on-retourne-la-barre', 'K-167', { tool: 'part-whole-frame' }), '*'],
  'frk-motifs': ['*', L('K:patterns-around-us', 'colliers-a-inventer', 'K-166')],
  'frk-suite-des-nombres': ['K:count-forward-missing', 'K:before-after-back', 'K:before-after-back#suite-des-nombres', 'K:before-after-back#suite-des-nombres-2', L('K:moves-on-a-track', null, 'K-160'), '*'],
  'frk-problemes': ['K:combine-groups', 'K:take-away', L('K:find-the-change', null, 'K-161'), '1:word-problems', '1:word-problems#problemes', L('K:two-more-two-fewer', null, 'K-162'), '2:share-and-group'],
  'frk-solides-assemblages': ['2:flat-or-solid', '2:solids-in-real-life', L('K:faces-of-solids', null, 'K-822'), '*', L('K:draw-with-a-ruler', null, 'K-163')],
  /* ---------------------------------------------------------------- CP */
  'fr1-espace-figures-planes': ['K:position-words', 'K:position-words#espace-figures-planes', '1:shape-attributes', '1:shape-attributes#espace-figures-planes',
    L('1:ruler-and-alignment', null, 'G1-917'), L('K:draw-shapes', 'reproduire-sur-des-points', 'K-372'), L('1:shapes-on-dot-paper', 'carre-rectangle-triangle', 'G1-918'), L('1:plan-of-the-classroom', null, 'G1-919'), L('1:code-a-path', null, 'G1-920')],
  'fr1-nombres-jusqu-a-20': ['*', L('1:ordinal-numbers', 'combien-devant-moi', 'G1-905', { tool: 'the-queue' })],
  'fr1-longueurs-et-heures': ['1:measure-length-units', '1:measure-length-units#longueurs-et-heures', '2:measure-with-ruler', L('1:measure-length-units', 'comparer-des-segments', 'G1-910', { tool: 'measurement-bench' }), L('1:metre-and-centimetre', null, 'G1-909'),
    L('1:compare-weights', null, 'G1-911'), '1:time-read', '1:time-set-hands', L('1:time-read', 'moments-de-la-journee', 'G1-913', { tool: 'learning-clock' })],
  'fr1-nombres-jusqu-a-100': ['1:tens-and-ones#nombres-jusqu-a-100', '1:tens-and-ones#nombres-jusqu-a-100-2', L('1:tens-and-ones', 'preparer-une-collection', 'G1-904', { tool: 'counting-cups' }), '*'],
  'fr1-monnaie': [L('1:change-money', null, 'G1-912', only('G1-912', 1)), L('1:coins', null, 'G1-921', { ...only('G1-921', 1), tool: 'money-mat' }), L('1:coins', 'monnaie', 'G1-921', { ...only('G1-921', 2), tool: 'money-mat' }),
    L('1:change-money', 'payer', 'G1-912', only('G1-912', 2)), L('1:coins', 'composer-une-somme', 'G1-921', { ...only('G1-921', 3), tool: 'money-mat' }), L('1:change-money', 'rendre-la-monnaie', 'G1-912', only('G1-912', 3))],
  'fr1-calculer-jusqu-a-100': ['1:mental-math-to-100', '1:mental-math-to-100#calculer-jusqu-a-100', '1:mental-math-to-100#calculer-jusqu-a-100-2', '1:mental-math-to-100#calculer-jusqu-a-100-3', L('1:mental-math-to-100', 'ajouter-9', 'G1-906', { tool: 'open-number-line' }), L('1:mental-math-to-100', 'enlever-a-des-dizaines', 'G1-907', { tool: 'place-value-lab' }),
    '1:open-number-line', '2:add-with-blocks', '2:add-with-blocks#calculer-jusqu-a-100', '2:column-method', L('1:column-addition-with-a-carry', null, 'G1-923')],
  'fr1-problemes': ['1:word-problems#problemes-2', '1:word-problems#problemes-3', '1:word-problems#problemes-4', '1:bar-model', '1:add-three-addends#problemes', L('1:two-step-word-problems', null, 'G1-908'), L('1:equal-group-stories', null, 'G1-922')],
  'fr1-solides-suites-donnees': [L('1:solids-and-their-faces', null, 'G1-914'), '2:3d-faces-edges-vertices', L('1:build-cube-and-cuboid', null, 'G1-915'), L('1:build-from-a-model', null, 'G1-916'), '*'],
  /* ---------------------------------------------------------------- CE1 */
  'fr2-tables-addition': ['*', L('2:addition-tables-both-ways', null, 'G2-168')],
  'fr2-nombres-jusqu-a-1000': ['2:bundle-ten-ones', '2:bundle-ten-ones#nombres-jusqu-a-1000', '2:read-build-3-digit', L('2:read-build-3-digit', 'grandes-collections', 'G2-151', { tool: 'place-value-lab' }), '2:expanded-form-digit-value', '2:expanded-form-digit-value#nombres-jusqu-a-1000', '2:skip-count-5-10-100', '2:compare-order-3-digit',
    L('2:compare-order-3-digit', 'compris-entre', 'G2-152'), '2:number-line-not-from-zero', '2:round-to-ten', L('2:ordinal-numbers-to-100', null, 'G2-153')],
  'fr2-additionner-soustraire-100': ['2:hundreds-chart-moves', '1:open-number-line#additionner-soustraire-100', '1:mental-math-to-100#additionner-soustraire-100', L('2:add-9-19-29', null, 'G2-157'), '*'],
  'fr2-multiplication': ['2:equal-groups-times#multiplication', '2:arrays', '2:arrays#multiplication', '3:mult-equal-groups', '3:commutative', '2:skip-count-3-4', '3:times-tables', L('2:multiply-by-10', null, 'G2-156'), L('2:times-table-strategies', 'doubles-et-multiples-de-25', 'G2-155'),
    L('2:split-to-multiply', null, 'G2-158'), L('2:two-step-word-problems', 'multiplier-puis-ajouter', 'G2-159', { tool: 'comparison-planks' }), '2:share-and-group#multiplication'],
  'fr2-pair-impair-fractions': ['K:odd-even-pairing', '1:odd-even-pairs', '2:odd-even', '2:fraction-of-a-set', '2:equal-shares-shapes', '2:equal-shares-shapes#pair-impair-fractions', '3:partition-equal-areas', '3:fraction-unit-build', L('2:fractions-same-denominator', null, 'G2-154'), '*'],
  'fr2-longueurs-masses': ['1:measure-length-units#longueurs-masses', L('2:estimate-lengths', 'reperes-et-estimations', 'G2-636', { tool: 'ruler' }), '2:compare-lengths', '2:compare-lengths#longueurs-masses', L('2:choose-units', null, 'G2-477'), L('2:choose-units', 'metre-centimetre-kilometre', 'G2-160'), '2:mass-grams', L('2:mass-grams', 'gramme-et-kilogramme', 'G2-161', { tool: 'measurement-bench' })],
  'fr2-heure-monnaie': ['1:time-read#heure-monnaie', '1:time-set-hands#heure-monnaie', '2:time-5-min-quarter', '3:time-12-24', L('3:elapsed-duration', 'combien-de-temps-dure', 'G2-633'), '1:coins#heure-monnaie', L('2:shopping-money', 'euros-et-centimes', ['G2-162', 'G2-472'], { tool: 'money-mat' }), L('2:price-with-a-comma', null, 'G2-163'), '*'],
  'fr2-figures-solides': ['2:2d-attributes', '3:right-angles', L('2:geometry-words', null, 'G2-165'), L('2:draw-with-instruments', null, 'G2-166'), '2:solids-in-real-life#figures-solides', '2:3d-faces-edges-vertices#figures-solides', L('2:3d-faces-edges-vertices', 'le-tableau-des-solides', 'G2-164'), '3:volume-cubes', L('2:cube-buildings-plans', 'modele-et-plan', 'G2-967'), '*'],
  'fr2-donnees-quadrillages': ['*', L('2:routes-on-a-plan', 'plan-de-l-ecole', 'G2-962'), L('2:program-a-path', null, 'G2-167')],
  /* ---------------------------------------------------------------- CE2 */
  'fr3-nombres-jusqu-a-10000': ['3:times-tables#nombres-jusqu-a-10000', L('3:thousand-bundled', 'grandes-collections', 'G3-170'), L('3:thousand-bundled', 'plusieurs-ecritures', 'G3-171'), '3:compare-4-digit', L('3:compare-order-to-10000', null, 'G3-172'), '*'],
  'fr3-calcul-pose': [L('3:mental-math-hundreds-tens', 'ajouter-19-soustraire-29', 'G3-173', { tool: 'place-value-lab' }), '3:column-regrouping#calcul-pose', '3:column-regrouping#calcul-pose-2', '3:column-regrouping#calcul-pose-3', L('3:operation-words', null, 'G3-297'), '3:balance-equations', L('3:magic-squares', null, 'G3-349'), '*'],
  'fr3-tables-multiplication': ['*', L('3:times-tables', 'produits-a-savoir-par-coeur', 'G3-184', { tool: 'baking-tray' })],
  'fr3-multiplier-de-grands-nombres': [L('3:multiply-multiples-of-10', 'dix-cent-et-dizaines', 'G3-635', { tool: 'place-value-lab' }), L('3:clever-calculating', 'multiplier-par-4-et-par-8', 'G3-174'), L('3:multiply-in-steps', 'dizaines-et-unites', 'G3-636', { tool: 'baking-tray' }),
    L('3:written-multiplication', 'par-un-chiffre', 'G3-989', only('G3-989', 1)), L('3:written-multiplication', 'par-deux-chiffres', 'G3-989', { noEasy: ['G3-989'] })],
  'fr3-problemes-donnees': [L('3:word-problems-with-sketch', 'grands-nombres-et-schemas', 'G3-175'), '3:muldiv-word-problems', '3:muldiv-word-problems#problemes-donnees', L('3:times-as-many', 'fois-plus-fois-moins', 'G3-910'), '3:two-step-word-problems', '3:two-step-word-problems#problemes-donnees', '3:muldiv-word-problems#problemes-donnees-2',
    L('3:count-all-possibilities', 'tableau-et-arbre', 'G3-646'), L('3:two-way-table', null, 'G3-183'), '*'],
  'fr3-grandeurs-monnaie': ['3:thermometer', L('3:weights-benchmarks-weighing', null, 'G3-294'), '2:mass-grams#grandeurs-monnaie', L('3:gram-kilogram-tonne', null, 'G3-178'), L('3:weight-word-problems', null, 'G3-295'), '2:read-jugs', L('3:litre-decilitre-centilitre', null, 'G3-180'),
    '2:shopping-money#grandeurs-monnaie', '2:shopping-money#grandeurs-monnaie-2', L('3:add-subtract-prices', null, 'G3-181')],
  'fr3-perimetre-figures': [L('3:convert-and-order-quantities', 'metre-au-millimetre', 'G3-176'), L('3:choose-length-unit', null, 'G3-177'), L('3:kilometres-and-metres', 'mille-metres', 'G3-639'), '3:perimeter', L('3:perimeter', 'mesurer-et-reporter', 'G3-179', { tool: 'unroll-tape' }), '3:same-perimeter',
    '3:right-angles#perimetre-figures', '3:classify-quadrilaterals', L('3:construction-program', null, 'G3-182')],
  'fr3-solides-patrons': [L('3:faces-edges-vertices', 'nommer-les-solides', 'G3-911', only('G3-911', 1)), L('3:faces-edges-vertices', 'compter-et-deviner', 'G3-911', { noEasy: ['G3-911'] }), L('3:cube-nets-and-tipping', 'patron-du-cube', 'G3-994', only('G3-994', 1)), L('3:cube-nets-and-tipping', 'faces-opposees-et-pave', 'G3-994', { noEasy: ['G3-994'] })],
  'fr3-fractions': ['*', L('3:fractions-sums-of-unit-fractions', 'additionner-et-soustraire', 'G3-912')],
};
/** lessons that leave their unit, because the 2024 programme has no centimes and no × sign in CP (lead's ruling); their pages are taught in CE1 */
module.exports.OUT = { 'fr1-monnaie': ['2:shopping-money', '2:shopping-money#monnaie'], 'fr1-problemes': ['2:equal-groups-times'] };
/** titles and descriptions ({L} lessons and {W} weeks are counted by assemble.js, never typed) */
const m = (title, metaTitle, metaDescription) => ({ ...(title ? { title } : {}), ...(metaTitle ? { metaTitle } : {}), metaDescription });
module.exports.META = {
  'frk-denombrer-jusqu-a-10': m(null, null, 'Maths grande section : {L} leçons sur {W} semaines pour dénombrer, constituer une collection, voir sans compter, écrire les chiffres de 0 à 4.'),
  'frk-formes-planes': m(null, null, 'Maths grande section : {L} leçons sur {W} semaines pour reconnaître, nommer et trier le carré, le rectangle, le triangle et le disque.'),
  'frk-comparer-des-quantites': m(null, null, 'Maths grande section : {L} leçons sur {W} semaines pour comparer des collections, trouver un de plus et un de moins, écrire les chiffres de 5 à 9.'),
  'frk-longueurs-et-masses': m(null, null, 'Maths grande section : {L} leçons sur {W} semaines pour ranger des objets selon leur longueur, comparer avec une bande de papier et peser sur la balance.'),
  'frk-composer-decomposer': m(null, null, 'Maths grande section : {L} leçons sur {W} semaines pour composer et décomposer les nombres jusqu\'à 10 : compléments, barres de cubes, maisons des nombres.'),
  'frk-motifs': m(null, null, 'Maths grande section : {L} leçons sur {W} semaines pour prolonger, compléter, décrire et inventer des motifs qui se répètent ou qui grandissent.'),
  'frk-suite-des-nombres': m(null, null, 'Maths grande section : {L} leçons sur {W} semaines pour la comptine jusqu\'à 30, la piste du jeu de l\'oie, surcompter, compter à rebours, le rang.'),
  'frk-problemes': m(null, null, 'Maths grande section : {L} leçons sur {W} semaines pour résoudre des problèmes en manipulant : réunir, ajouter, retirer, comparer avant et après, partager.'),
  'frk-trier-representer': m(null, null, 'Maths grande section : {L} leçons sur {W} semaines pour trier, dénombrer chaque sorte, représenter par des bâtons, estimer.'),
  'frk-solides-assemblages': m('Solides, assemblages et premiers traits à la règle', 'Maths GS : Solides, assemblages, règle | Séquence', 'Maths grande section : {L} leçons sur {W} semaines pour reconnaître et décrire les solides, assembler le tangram et tracer ses premiers traits à la règle.'),
  'fr1-nombres-jusqu-a-10': m(null, null, 'Maths CP : {L} leçons sur {W} semaines pour ajouter, retirer, employer les signes +, − et =, les compléments à 10 et la droite graduée.'),
  'fr1-espace-figures-planes': m('Se repérer dans la classe, reconnaître et tracer les figures planes', null, 'Maths CP : {L} leçons sur {W} semaines pour les positions, les figures planes, la règle, le quadrillage, le plan de la classe et le robot.'),
  'fr1-nombres-jusqu-a-20': m(null, null, 'Maths CP : {L} leçons sur {W} semaines pour la dizaine et les unités, le nombre du jour, lire et écrire les nombres jusqu\'à 20, le rang.'),
  'fr1-calculer-jusqu-a-20': m(null, null, 'Maths CP : {L} leçons sur {W} semaines pour les doubles et les moitiés, les presque-doubles, la droite graduée, les compléments à 20.'),
  'fr1-tables-addition': m(null, null, 'Maths CP : {L} leçons sur {W} semaines pour les tables d\'addition, les familles d\'opérations, le nombre manquant, le signe =.'),
  'fr1-longueurs-et-heures': m('Longueurs, masses et heures', 'Maths CP : Longueurs, masses et heures | Séquence', 'Maths CP : {L} leçons sur {W} semaines pour mesurer à la règle, choisir le mètre ou le centimètre, comparer des masses et lire les heures entières.'),
  'fr1-nombres-jusqu-a-100': m(null, null, 'Maths CP : {L} leçons sur {W} semaines pour les dizaines et les unités, préparer une collection, compter par 10, 5 et 2, comparer.'),
  'fr1-monnaie': m('La monnaie : compter, payer et rendre des euros', 'Maths CP : La monnaie en euros | Séquence', 'Maths CP : {L} leçons sur {W} semaines avec des euros entiers : compter pièces et billets, comparer deux porte-monnaie, payer et rendre la monnaie.'),
  'fr1-calculer-jusqu-a-100': m(null, null, 'Maths CP : {L} leçons sur {W} semaines pour calculer en ligne, ajouter 9, enlever un petit nombre à des dizaines et poser une addition avec retenue.'),
  'fr1-problemes': m(null, null, 'Maths CP : {L} leçons sur {W} semaines pour les problèmes à une et deux étapes, le schéma en barres et les groupes égaux jusqu\'à 30.'),
  'fr1-solides-suites-donnees': m(null, null, 'Maths CP : {L} leçons sur {W} semaines pour nommer et construire cube et pavé, reproduire un assemblage, le tangram, les suites et les diagrammes.'),
  'fr2-tables-addition': m(null, null, 'Maths CE1 : {L} leçons sur {W} semaines pour le rituel de calcul mental, les tables d\'addition dans les deux sens, les doubles et les familles d\'opérations.'),
  'fr2-nombres-jusqu-a-1000': m(null, null, 'Maths CE1 : {L} leçons sur {W} semaines pour les centaines, les grandes collections, comparer, encadrer, arrondir et les nombres ordinaux jusqu\'à cent.'),
  'fr2-additionner-soustraire-100': m(null, null, 'Maths CE1 : {L} leçons sur {W} semaines pour le calcul en ligne, ajouter 9, 19 ou 29, casser une dizaine et poser les opérations en colonnes.'),
  'fr2-problemes-100': m(null, null, 'Maths CE1 : {L} leçons sur {W} semaines pour les problèmes de parties et de comparaison avec un schéma en barres, puis en deux étapes.'),
  'fr2-calcul-pose-1000': m(null, null, 'Maths CE1 : {L} leçons sur {W} semaines pour 100 de plus, 100 de moins, les additions et les soustractions posées avec retenue.'),
  'fr2-figures-solides': m('Figures planes, tracés aux instruments et solides', 'Maths CE1 : Figures, tracés et solides | Séquence', 'Maths CE1 : {L} leçons sur {W} semaines pour l\'angle droit, les mots de la géométrie, la règle, l\'équerre, le compas, les solides et les assemblages.'),
  'fr2-multiplication': m(null, null, 'Maths CE1 : {L} leçons sur {W} semaines pour les groupes égaux, les quadrillages, les tables de 2, 5 et 10, multiplier par 10 et calculer 13 × 7.'),
  'fr2-pair-impair-fractions': m(null, null, 'Maths CE1 : {L} leçons sur {W} semaines pour la parité, la moitié d\'un nombre, les parts égales, numérateur et dénominateur, premières sommes de fractions.'),
  'fr2-longueurs-masses': m(null, null, 'Maths CE1 : {L} leçons sur {W} semaines pour estimer et mesurer, employer cm, m et km, comparer des longueurs, peser en grammes et en kilogrammes.'),
  'fr2-heure-monnaie': m(null, null, 'Maths CE1 : {L} leçons sur {W} semaines pour les demi-heures et les quarts d\'heure, les durées, les euros et les centimes, les prix à virgule.'),
  'fr2-donnees-quadrillages': m('Diagrammes, quadrillages, plans et déplacements', 'Maths CE1 : Diagrammes, plans, déplacements | Séquence', 'Maths CE1 : {L} leçons sur {W} semaines pour les diagrammes en barres, les pictogrammes, les quadrillages, le plan de l\'école et la programmation du robot.'),
  'fr3-nombres-jusqu-a-10000': m('Les nombres jusqu\'à 10 000', 'Maths CE2 : Les nombres jusqu\'à 10 000 | Séquence', 'Maths CE2 : {L} leçons sur {W} semaines pour les milliers, les écritures d\'un nombre, comparer et ranger jusqu\'à 10 000, les suites, les arrondis.'),
  'fr3-calcul-pose': m('Additionner et soustraire : calcul posé et calcul mental', 'Maths CE2 : Additionner et soustraire | Séquence', 'Maths CE2 : {L} leçons sur {W} semaines pour les opérations posées avec retenue, ajouter 19 ou soustraire 29 de tête, terme, somme et différence.'),
  'fr3-tables-multiplication': m(null, null, 'Maths CE2 : {L} leçons sur {W} semaines pour les tables de 3 à 9, la table de Pythagore et les produits à savoir par cœur.'),
  'fr3-division': m(null, null, 'Maths CE2 : {L} leçons sur {W} semaines pour le sens de la division (partage et groupement), le facteur manquant et la division avec reste.'),
  'fr3-problemes-donnees': m(null, null, 'Maths CE2 : {L} leçons sur {W} semaines pour les problèmes des quatre opérations, « fois plus », les dénombrements, les tableaux et les diagrammes.'),
  'fr3-heure-durees': m(null, null, 'Maths CE2 : {L} leçons sur {W} semaines pour lire l\'heure à la minute près, placer les aiguilles et calculer des durées.'),
  'fr3-grandeurs-monnaie': m(null, null, 'Maths CE2 : {L} leçons sur {W} semaines pour gramme, kilogramme et tonne, litre, décilitre et centilitre, la température et les prix à virgule.'),
  'fr3-perimetre-figures': m('Longueurs, périmètre et figures planes', 'Maths CE2 : Longueurs, périmètre, figures | Séquence', 'Maths CE2 : {L} leçons sur {W} semaines pour les unités du millimètre au kilomètre, le périmètre, l\'angle droit et le programme de construction.'),
  'fr3-symetrie': m(null, null, 'Maths CE2 : {L} leçons sur {W} semaines pour reconnaître un axe de symétrie par pliage et compléter une figure sur quadrillage.'),
  'fr3-fractions': m(null, null, 'Maths CE2 : {L} leçons sur {W} semaines pour les fractions sur la droite graduée, les fractions égales, additionner et soustraire des fractions.'),
};
/** units the year did not have; `after`: the unit they follow in the definitions */
module.exports.NEW = {
  'fr3-multiplier-de-grands-nombres': { slug: 'multiplier-de-grands-nombres-ce2', grade: '3', title: 'Multiplier de grands nombres : calcul mental et multiplication posée', metaTitle: 'Maths CE2 : Multiplier de grands nombres | Séquence', after: 'fr3-tables-multiplication',
    metaDescription: 'Maths CE2 : {L} leçons sur {W} semaines pour multiplier par 10, 100, 4 et 8, couper un nombre en deux et poser une multiplication à un, puis deux chiffres.' },
  'fr3-solides-patrons': { slug: 'solides-et-patrons-ce2', grade: '3', title: 'Les solides et leurs patrons', metaTitle: 'Maths CE2 : Les solides et leurs patrons | Séquence', after: 'fr3-symetrie',
    metaDescription: 'Maths CE2 : {L} leçons sur {W} semaines pour nommer et décrire les solides, compter faces, arêtes et sommets, reconnaître et tracer un patron.' },
};
/** sessions of lessons on a goal the class has met before: two instead of three (unit → lesson → days). With them every year runs its
 *  240 sessions, 36 weeks of 5 hours at 45 minutes; a lesson on a new goal keeps its time. */
module.exports.DAYS = {
  'fr1-nombres-jusqu-a-20': { 'K:teen-numbers#nombres-jusqu-a-20': 2, 'K:count-forward-missing#nombres-jusqu-a-20': 2, '1:number-line-placement#nombres-jusqu-a-20': 2 },
  'fr1-espace-figures-planes': { '1:shape-attributes#espace-figures-planes': 2 },
  'fr1-nombres-jusqu-a-100': { '1:hundreds-chart#nombres-jusqu-a-100': 2 },
  'fr1-longueurs-et-heures': { '1:time-set-hands': 2 },
  'fr2-tables-addition': { '1:fluency-within-20#tables-addition-2': 2, '1:fact-families#tables-addition-2': 2 },
  'fr2-pair-impair-fractions': { '1:odd-even-pairs': 2, '2:equal-shares-shapes': 2, '3:partition-equal-areas': 2 },
  'fr2-calcul-pose-1000': { '2:column-method#calcul-pose-1000-2': 2 },
  'fr2-heure-monnaie': { '1:time-read#heure-monnaie': 2, '1:time-set-hands#heure-monnaie': 2, '1:coins#heure-monnaie': 2 },
  'fr2-donnees-quadrillages': { '2:bar-graphs#donnees-quadrillages': 2 },
  'fr3-nombres-jusqu-a-10000': { '3:times-tables#nombres-jusqu-a-10000': 2, '3:rounding': 2 },
  'fr3-calcul-pose': { '3:column-regrouping#calcul-pose-3': 2 },
};
