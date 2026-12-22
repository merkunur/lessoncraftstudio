/**
 * fr.lit-2.js — the French CE1 pages of 39 worksheet types that exist in another language (Batch fr-lit-2, Daily Teaching
 * System, 2026-12-22). Page code: _fr-lit-2-lire.js, _fr-lit-2-mots.js, _fr-lit-2-ecrits.js (every page takes its bank as a
 * parameter); banks: data/literacy/fr-lit-2-*.js. SKILL: the description of the French page and its short clause.
 */
'use strict';
const X = require('../fr-lit-2-kit.js');
const PAGES = { ...require('./_fr-lit-2-lire.js').PAGES, ...require('./_fr-lit-2-mots.js').PAGES, ...require('./_fr-lit-2-ecrits.js').PAGES };
const BANK = X.typo({ ...require('../../../data/literacy/fr-lit-2-textes.js'), ...require('../../../data/literacy/fr-lit-2-mots.js'), ...require('../../../data/literacy/fr-lit-2-ecrits.js') });
const SKILL = {
  'G2-711': ["L’enfant lit le début d’une histoire, devine la suite avec les indices, puis découvre la vraie suite. Cinq histoires courtes : un placard, un chapeau, une boîte bleue.", "Prédire la suite d’une histoire."],
  'G2-714': ["De quelle couleur est le casque ? C’est écrit. Noé est-il déçu ? C’est à deviner. L’enfant distingue les deux sortes de questions et trouve l’indice du texte.", "Répondre à une question sur le texte ou entre les lignes."],
  'G3-465': ["Un court documentaire sur le castor, l’abeille ou la chouette, avec des lignes numérotées : l’enfant répond vrai, faux ou on ne sait pas et montre la ligne qui prouve.", "Prouver sa réponse avec une ligne du texte."],
  'G2-712': ["Infatigable, édenté, grelotter : l’enfant ne saute pas le mot inconnu. Il cherche un mot de la famille, relit la phrase, choisit le sens, puis ouvre le dictionnaire.", "Comprendre un mot inconnu avec des indices."],
  'G2-734': ["Nino le facteur est aimable, Olaf le géant est timide : l’enfant trie le physique et le caractère, trouve la preuve dans les actions, puis écrit son propre portrait.", "Décrire un personnage et prouver son caractère."],
  'G2-887': ["Piquou le hérisson a perdu son écharpe, le vrai hérisson mange des insectes : l’enfant compare deux textes sur le même animal et dit lequel est inventé et pourquoi.", "Distinguer une histoire et un documentaire."],
  'G2-660': ["Un documentaire illustré sur un animal de France, en trois parties : l’enfant se sert des titres, de l’image et de la légende pour trouver vite une information.", "Se repérer dans un texte documentaire."],
  'G2-656': ["L’adulte lit un exposé d’une minute et demie sur un animal ; l’enfant entoure des images, répond vrai ou faux, prend des notes en quelques mots, puis raconte.", "Écouter un exposé et noter l’essentiel."],
  'G2-666': ["Cendrillon, Le Chat botté, Les Trois Petits Cochons : l’enfant cherche la magie, le méchant et la fin heureuse, puis il écrit son propre conte.", "Reconnaître les marques d’un conte."],
  'G2-889': ["Le Petit Chaperon rouge et Cendrillon chez Charles Perrault et chez les frères Grimm : l’enfant lit deux courts récits et cherche ce qui est pareil et ce qui change.", "Comparer deux versions d’un conte."],
  'G2-674': ["Un petit poème de deux strophes : l’enfant compte les vers, entend les rimes, retrouve les mots cachés, récite une strophe, puis écrit deux vers à lui.", "Lire un poème et entendre les rimes."],
  'G1-967': ["Dans, avec, toujours, quand : l’enfant retrouve les mots outils parmi des mots qui leur ressemblent, les compte dans un texte et lit une liste de plus en plus vite.", "Reconnaître les mots fréquents sans hésiter."],
  'G2-653': ["Le petit chat noir / dort sur le lit : l’enfant lit par groupes de mots, place les barres de respiration et apprend à continuer quand la phrase passe à la ligne.", "Lire par groupes de mots avec la bonne respiration."],
  'G2-654': ["Un texte court avec le nombre de mots au bout de chaque ligne : l’un lit, l’autre écoute et coche. Trois lectures d’une minute montrent les progrès de l’enfant.", "Relire un texte à deux pour lire plus sûrement."],
  'G2-930': ["Plouf, crac, chut ! La grenouille crie, le canard murmure : l’enfant choisit le ton de chaque réplique avec la ponctuation, puis joue une scène à deux.", "Lire un dialogue avec le ton."],
  'G2-876': ["Cette histoire me rappelle… L’enfant lit un court texte, reconnaît un lien avec soi, avec un autre livre ou avec le monde, puis il écrit les siens.", "Relier un texte à soi, aux livres et au monde."],
  'G2-726': ["La ville, Marseille ; le chien, Filou : l’enfant range les noms, met la majuscule aux noms propres et évite les pièges de lundi, juillet et italien.", "Distinguer nom commun et nom propre."],
  'G2-639': ["Un chat, mes chats, cet arbre, trois pommes : l’enfant choisit le déterminant qui va avec le nom, repère les déterminants d’une phrase et les remplace.", "Reconnaître et choisir le déterminant."],
  'G2-983': ["Un chat, un petit chat noir : l’enfant repère l’adjectif, le place avant ou après le nom, l’accorde, puis rend une phrase plus précise.", "Employer et accorder l’adjectif."],
  'G3-661': ["Qui est-ce qui dort ? Le chat. L’enfant pose la question, trouve le groupe sujet même après le verbe et le remplace par il, elle, ils ou elles.", "Trouver le groupe sujet et le verbe."],
  'G2-642': ["L’enfant lit un groupe de mots, le cache, l’écrit en cursive et vérifie les accents et les lettres muettes. Lignes Seyès, modèle et relecture guidée.", "Copier un texte par groupes de mots."],
  'G2-919': ["La date, le titre souligné, l’alinéa : l’enfant recopie un petit texte en écriture cursive sur des lignes Seyès et vérifie sa présentation.", "Recopier un texte avec une présentation soignée."],
  'G2-643': ["Pourquoi un d à grand et un t à dent ? L’enfant met l’adjectif au féminin ou cherche un mot de la famille : la lettre muette se fait entendre.", "Trouver la lettre muette à la fin d’un mot."],
  'G2-920': ["Huit mots par semaine : l’enfant repère l’accent, la consonne double ou la lettre muette, copie, cache, écrit de mémoire, puis fait une petite dictée.", "Apprendre et mémoriser des mots."],
  'G1-594': ["Il pleut, mais nous sortons ; je ris parce que le clown tombe : l’enfant choisit le petit mot juste et relie deux phrases en une seule.", "Relier deux idées avec et, mais, parce que."],
  'G3-261': ["Nous jouions, nous jouons, nous jouerons : l’enfant se sert des mots du temps, puis du verbe seul, pour dire si l’action est passée, présente ou future.", "Situer une phrase dans le temps."],
  'G2-728': ["Hier, j’ai joué ; demain, je vais jouer : l’enfant prépare un plan avec qui, où et quoi, puis il raconte à un camarade qui écoute et coche.", "Raconter au passé et au futur."],
  'G3-442': ["Un animal, un chien, un caniche : l’enfant trouve l’intrus, nomme le groupe, range les mots du général au précis et rend une phrase plus claire.", "Ranger des mots du général au précis."],
  'G3-970': ["Poser un lapin, avoir une faim de loup : l’enfant cherche dans la situation ce que l’expression veut dire, l’explique et dessine le drôle de sens propre.", "Comprendre des expressions au sens figuré."],
  'G3-772': ["L’ordre alphabétique jusqu’à la troisième lettre, les mots repères en haut de la page et les sens numérotés : l’enfant apprend à trouver un mot et son sens.", "Chercher un mot et lire un article."],
  'G2-740': ["Semer un haricot, fabriquer un marque-page : l’enfant prépare le matériel, remet les étapes dans l’ordre, trouve celle qui manque et suit des consignes de dessin.", "Lire un mode d’emploi et le suivre."],
  'G2-741': ["Les crêpes de la Chandeleur, une salade de fruits : l’enfant lit une recette, choisit les verbes, range les étapes, puis écrit la sienne avec ses ingrédients.", "Lire et écrire une recette."],
  'G2-673': ["Le lieu et la date, Chère Mamie, le message, je t’embrasse, la signature : l’enfant repère les parties d’une lettre, remplit l’enveloppe et écrit la sienne.", "Écrire une lettre et une adresse."],
  'G2-735': ["Un petit dragon qui ne crache pas de feu : l’enfant reconnaît le personnage, le lieu, le problème et la solution, puis remplit son propre plan de récit.", "Préparer le plan d’un récit."],
  'G2-736': ["Un jour, soudain, alors, enfin : l’enfant range les phrases d’une histoire, place les mots du temps, change la fin, puis écrit son récit en six phrases.", "Écrire un récit court et complet."],
  'G2-670': ["Un mot oublié, un mot répété, une majuscule, un s : l’enfant relit le texte d’un élève à voix haute, trouve les quatre erreurs et le réécrit.", "Relire et corriger un texte."],
  'G2-657': ["Donneur de parole, gardien du temps, reformulateur, secrétaire : l’enfant apprend ce que chacun fait et dit, prépare son avis et débat en petit groupe.", "Tenir un rôle dans un débat."],
  'G2-662': ["Des mots-clés plutôt que des phrases : l’enfant prépare une fiche sur un animal, répète deux fois et le présente à la classe sans lire sa feuille.", "Préparer et présenter un petit exposé."],
  'G2-978': ["Tu as parlé assez fort, tu peux regarder la classe : l’enfant distingue un point fort, un conseil et une phrase qui blesse, puis il aide un camarade.", "Donner un point fort et un conseil utile."],
};
module.exports = Object.fromEntries(Object.keys(PAGES).map((id) => [id, {
  build: (args, ctx) => X.page(PAGES[id], PAGES[id].bank || BANK, args, ctx), verify: X.verify, levelSetWords: X.levelSetWords,
  ...(id === 'G1-594' ? { replaces: true } : {}), // the type prints English in every language; no French page was ever built or published
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), fr: '7-9' }, skillSentence: { ...(spec.skillSentence || {}), fr: { full: SKILL[id][0], short: SKILL[id][1] } } }),
}]));
