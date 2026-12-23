'use strict';
/**
 * Séances de remplacement en français, CE1 (leçons des semaines et des trois moments de l’année ; lot fr-units-2, 2026-12-22).
 * Chaque texte est vrai pour TOUTES les pages de son type : aucune réponse, aucune image d’une page. Vouvoiement pour le
 * remplaçant, « … » pour ce qui est dit à la classe. Repris dans scripts/fr.json par apply-texts.js.
 */
const T = (say, first, stuck) => ({ say, first, stuck });
const byType = {
  '2:spelling-rules': {
    'G2-052': T('« La lettre c et la lettre g changent de son selon la voyelle qui vient après. Avant d’écrire, posez le doigt sur cette voyelle. Ensuite, choisissez. »',
      'Écrivez au tableau « facile » et « façade » si la fiche travaille la lettre c, « givre » et « gomme » si elle travaille la lettre g. Demandez : « Quelle voyelle suit ? » Lisez la règle de la fiche à voix haute, puis faites le premier mot avec la classe.',
      'L’élève entoure la voyelle qui suit le trou, puis relit la règle : cette voyelle est-elle dans la liste ? Il lit enfin le mot entier pour entendre s’il sonne juste.'),
  },
  '2:question-words': {
    'G2-356': T('« Vous avez la réponse, vous cherchez la question. Regardez les mots en couleur : c’est à cela que votre question doit mener. »',
      'Dites : « Léa mange à midi. » Demandez : « Quelle question pose-t-on pour entendre “à midi” ? » Écrivez « Quand Léa mange-t-elle ? » et montrez la majuscule et le point d’interrogation.',
      'L’élève cherche si les mots en couleur disent une personne, un lieu, un moment ou un nombre. Il choisit alors le mot : qui, où, quand, combien.'),
    'G2-357': T('« Regardez bien l’image. Qu’avez-vous envie de savoir ? Écrivez une question par ligne, avec le mot demandé au début et le point d’interrogation à la fin. »',
      'Laissez une minute pour regarder sans écrire. Deux élèves posent une question à voix haute ; la classe vérifie que c’est bien une question. Écrivez-en une au tableau.',
      'L’élève dit d’abord ce qu’il voit, avec une phrase. Aidez-le à la tourner : « Il court. Pourquoi court-il ? »'),
  },
  '2:negative-exclamative': {
    'G2-054': T('« Pour dire non, il faut deux petits mots, un de chaque côté du verbe : ne et pas. Trouvez d’abord le verbe, puis lisez la consigne de chaque exercice. »',
      'Dites « Il pleut » et faites dire le contraire. Écrivez « Il ne pleut pas » et entourez les deux petits mots. Rappelez « n’ » devant une voyelle : « Il n’est pas là. »',
      'L’élève souligne le verbe et pose un doigt de chaque côté : c’est la place de ne et de pas. Il relit la phrase à voix basse.'),
  },
  '2:questions-on-and-between-lines': {
    'G2-714': T('« Lisez l’histoire deux fois. Pour certaines questions, vous pourrez montrer la réponse du doigt. Pour d’autres, il faudra réfléchir avec les indices. »',
      'Lisez le texte à voix haute pendant que la classe suit. Dites : « J’arrive tout mouillé et je secoue mes cheveux. Quel temps fait-il ? Je ne l’ai pas dit, vous l’avez deviné. » Faites la première question ensemble.',
      'Demandez : « Peux-tu me montrer la ligne ? » Si oui, la réponse est écrite. Si non, l’élève souligne deux indices et dit ce qu’ils lui font penser.'),
  },
  '3:check-statements-against-text': {
    'G3-465': T('« Les lignes du texte sont numérotées. Lisez chaque phrase, puis cherchez la ligne qui en parle. C’est le texte qui décide, même si vous savez déjà beaucoup de choses sur l’animal. »',
      'Lisez le texte ensemble. Faites chercher une information : « Quelle ligne le dit ? » Si la page propose « ? », expliquez : on l’entoure quand le texte n’en dit rien.',
      'L’élève suit les lignes avec une règle, une par une. Il compare un seul mot à la fois : est-ce exactement ce que dit la phrase ?'),
  },
  '2:cloze-context': {
    'G2-350': T('« Lisez tout le texte une première fois sans écrire. Regardez ensuite les images : elles montrent les mots qui manquent. Recopiez chaque mot depuis la boîte. »',
      'Nommez les images avec la classe, sans dire où vont les mots. Complétez la première ligne ensemble et barrez le mot utilisé. Prévenez : il peut rester des mots dans la boîte.',
      'L’élève lit la phrase en disant « hum » à la place du trou. Il essaie deux mots et garde celui qui a du sens.'),
  },
  '2:articles-definite-indefinite': {
    'G2-639': T('« Le déterminant est le petit mot placé devant le nom. Regardez le nom : est-il masculin ou féminin ? Y en a-t-il un ou plusieurs ? Choisissez ensuite. »',
      'Montrez un cahier et dites : « un cahier, le cahier, mon cahier, ce cahier ». Puis montrez plusieurs cahiers. La classe dit ce qui change. Faites la première ligne ensemble.',
      'L’élève dit le nom avec chaque petit mot proposé et écoute celui qui va. Il vérifie avec la fin du nom : un s dit souvent qu’il y en a plusieurs.'),
  },
  '2:describe-precisely-with-adjectives': {
    'G2-983': T('« Un adjectif dit comment est la personne, l’animal ou la chose. Il s’accorde avec le nom. Lisez toute la phrase avant de choisir ou d’écrire. »',
      'Dites « Je pense à un endroit de l’école » et laissez chercher. Ajoutez : « un endroit calme », puis « un petit endroit calme ». Quels mots nous aident à trouver ? Ce sont les adjectifs.',
      'L’élève cherche le nom, puis demande : « Comment est-il ? » Pour l’accord, il dit le groupe à voix haute, une fois au masculin, une fois au féminin : un long moment, une longue journée.'),
  },
  '3:subject': {
    'G3-661': T('« Trouvez le verbe, puis posez la question : qui est-ce qui, ou qu’est-ce qui ? La réponse est le groupe sujet, avec tous ses mots. »',
      'Écrivez « Ma grande sœur chante. » Demandez : « Qui est-ce qui chante ? » La classe répond en entier : « ma grande sœur », pas seulement « sœur ». Entourez le groupe.',
      'L’élève essaie « C’est … qui … » avec un groupe de mots de la phrase. Si la phrase reste juste, il a trouvé le sujet.'),
  },
  '3:subject-verb-agreement': {
    'G2-056': T('« À l’oreille, on n’entend pas la différence. C’est le sujet qui vous le dit : s’il y en a plusieurs, le verbe se termine par e, n, t. Cherchez donc le sujet en premier. »',
      'Écrivez « Mon voisin chante » et « Mes voisins chantent ». Faites lire : à la fin, chante et chantent se disent de la même façon. La classe trouve ce qui a changé à l’écrit. Faites la première phrase ensemble.',
      'L’élève souligne le sujet et écrit 1 ou + au-dessus. Il regarde ce signe avant d’écrire la fin du verbe.'),
  },
  '2:lengthen-to-spell': {
    'G2-643': T('« Certains mots se terminent par une lettre que l’on n’entend pas. Dites le féminin ou un mot de la même famille : la lettre se met à chanter. »',
      'Écrivez « petit » et dites « petite » : on entend le t. Faites pareil avec « gros, grosse ». La classe explique le truc avec ses mots, puis on fait la première ligne.',
      'Donnez vous-même le mot de la famille et faites durer sa fin. L’élève dit le son qu’il entend, puis écrit la lettre.'),
  },
  '2:verb-forms': {
    'G2-337': T('« Le verbe est écrit de plusieurs façons sous chaque phrase. Cherchez qui fait l’action. C’est ce mot qui choisit la terminaison. »',
      'Écrivez au tableau « je chante, tu chantes, nous chantons, vous chantez, ils chantent » et lisez avec la classe. Cette aide peut rester affichée. Faites la première phrase ensemble.',
      'L’élève remplace le prénom ou le groupe par il, elle, ils ou elles. Il cherche ensuite la même terminaison au tableau.'),
    'G2-334': T('« Lisez le verbe de chaque tableau. Reliez chaque pronom à la forme qui va avec lui, puis complétez les phrases. »',
      'Faites réciter ensemble un verbe en -er : je danse, tu danses… Montrez au tableau comment relier deux mots d’un trait droit. On fait le premier pronom ensemble.',
      'L’élève commence par nous et vous : leurs terminaisons se reconnaissent tout de suite. Il relie les autres ensuite.'),
  },
  '2:root-words': {
    'G2-375': T('« Les trois mots de chaque groupe sont de la même famille. Ils ont un morceau en commun, le radical. Entourez-le dans les trois mots, puis écrivez-le. »',
      'Écrivez « long, longueur, allonger » l’un sous l’autre. Un élève vient entourer ce qui est pareil. Demandez ce que ces mots ont en commun dans leur sens.',
      'L’élève compare les mots lettre après lettre, depuis le début. S’il y a un petit morceau devant, comme re-, il le cache avec un doigt.'),
  },
  '1:story-or-information': {
    'G2-887': T('« Vous allez lire deux textes courts sur le même animal. L’un est inventé, l’autre dit des choses vraies. Prouvez votre réponse avec un mot du texte. »',
      'Montrez deux livres de la classe, un album et un documentaire. « Lequel lirait-on pour savoir ce que mange une chouette ? » Lisez ensuite les deux textes à voix haute.',
      'Demandez : « Est-ce que l’animal parle ou porte des vêtements ? » L’élève souligne ce détail, puis il choisit.'),
  },
  '3:past-tense-verbs': {
    'G3-261': T('« Est-ce déjà fini, est-ce maintenant, ou est-ce pour plus tard ? Cherchez un petit mot du temps. S’il n’y en a pas, regardez le verbe. »',
      'Dites trois phrases sur votre journée : « Ce matin, j’ai marché vite. Maintenant, je parle. Ce soir, je lirai. » La classe montre derrière, le sol ou devant. Faites la première phrase.',
      'L’élève dit la phrase en ajoutant hier, maintenant ou demain. Un seul de ces mots va bien avec le verbe.'),
  },
  '2:describe-a-character': {
    'G2-734': T('« Le physique, c’est ce que l’on peut dessiner. Le caractère, ce sont les actions du personnage qui le montrent. Lisez le portrait, puis cherchez les deux. »',
      'Pensez à un personnage d’album que la classe connaît. « Comment est-il à voir ? Et comment est-il avec les autres ? » Faites deux colonnes au tableau, puis lisez le portrait ensemble.',
      'Pour chaque détail, l’élève se demande : « Est-ce que je peux le dessiner ? » Si oui, c’est le physique. Sinon, il cherche ce que cette action dit du personnage.'),
  },
  '2:rewrite-with-a-constraint': {
    'G2-058': T('« Le texte est déjà écrit, mais on y change une chose. Lisez bien laquelle. Avant d’écrire, cherchez tous les mots qui vont changer avec elle. »',
      'Écrivez « Il est petit. Il joue. » Transformez la phrase avec la classe : « Elle est petite. Elle joue. » Comptez les mots qui ont changé. Lisez ensuite la consigne de la fiche deux fois.',
      'L’élève souligne d’abord les mots à changer, sans rien écrire. Il réécrit une phrase à la fois et la relit à voix basse.'),
  },
  '2:cursive-writing': {
    'G2-384': T('« Repassez d’abord les lettres grises, en commençant au bon endroit. Écrivez ensuite les prénoms en cursive sur la ligne vide. Prenez votre temps. »',
      'Tracez au tableau une majuscule de la fiche, lentement, en disant le geste. La classe la fait dans l’air, puis sur la table avec le doigt.',
      'L’élève écrit la majuscule trois fois, en grand, sur une ardoise. Il revient ensuite à la ligne et ne cherche pas à aller vite.'),
  },
  '1:read-and-follow': {
    'G1-410': T('« Tout se passe dans la grande case. Lisez une phrase, cherchez les images dont elle parle, coloriez, puis passez à la phrase suivante. »',
      'Lisez la première phrase ensemble. « Quoi ? Combien ? Quelle couleur ? » Un élève montre les images du doigt avant que la classe colorie.',
      'L’élève coche une phrase terminée avant de lire la suivante. Il entoure le nombre et la couleur pour ne rien oublier.'),
  },
  '2:prefixes': {
    'G2-376': T('« Un petit morceau placé devant un mot change son sens. Lisez ce que veut dire le mot nouveau, puis choisissez le préfixe dans la clé. »',
      'Dites « lire, relire » et demandez ce que re- a changé. Lisez la clé de la fiche ensemble : chaque préfixe y est expliqué. Faites la première case avec la classe.',
      'L’élève cherche dans la phrase un indice : encore une fois, avant, trop, au-dessus. Il retrouve cet indice dans la clé.'),
  },
  '2:change-the-tense': {
    'G2-060': T('« Le petit mot du temps a changé, alors le verbe change aussi. Dites la nouvelle phrase dans votre tête avant d’écrire ou d’entourer. »',
      'Lisez le modèle en haut de la fiche. Dites : « Maintenant, je joue. » La classe la redit avec un autre petit mot du temps qui se trouve sur la page.',
      'L’élève cherche l’infinitif du verbe, puis retrouve la bonne ligne dans son cahier ou sur l’affiche de conjugaison.'),
  },
  '2:describe-a-picture': {
    'G2-299': T('« Regardez l’image. Les phrases sont commencées, c’est à vous de les finir. Les mots de la fiche sont là pour vous aider. »',
      'Lisez les mots de la boîte ensemble. Deux élèves terminent la première phrase à voix haute, de deux façons différentes. Les deux sont bonnes : chacun écrit la sienne.',
      'L’élève montre du doigt une chose de l’image et la nomme. Il ajoute ensuite un mot : comment est-elle, où est-elle ?'),
    'G2-300': T('« Aujourd’hui, vous écrivez votre petite histoire. Regardez l’image, choisissez des mots dans la boîte et faites des phrases entières. »',
      'Lisez la boîte à mots. Donnez deux minutes pour raconter l’histoire à son voisin. On écrit après, et chacun peut changer d’idée en route.',
      'Posez trois questions : « Qui est là ? Que se passe-t-il ? Et à la fin ? » L’élève écrit une phrase pour chaque réponse.'),
  },
  '2:steps-in-order': {
    'G2-740': T('« Un mode d’emploi se lit du début à la fin avant de commencer. Regardez le matériel, puis les étapes. Chacune prépare la suivante. »',
      'Demandez à la classe comment on se lave les mains, dans l’ordre. Donnez l’étape du savon avant celle de l’eau : les élèves vous corrigent. Lisez ensuite le titre et le matériel.',
      'L’élève mime chaque étape. Quand il ne peut pas faire un geste, c’est qu’une autre étape doit venir avant.'),
  },
  '1:opposites': {
    'G1-337': T('« Un seul mot veut dire le contraire. Attention, un autre veut dire presque la même chose : c’est le piège. Lisez tous les mots avant d’entourer. »',
      'Dites « grand ». La classe propose le contraire, puis un mot qui veut dire presque la même chose. Écrivez les deux et entourez le contraire.',
      'L’élève dit « Il n’est pas …, il est … » avec chaque mot. La phrase qui a du sens donne le contraire.'),
  },
  '3:dictionary-glossary': {
    'G3-772': T('« Dans un dictionnaire, les mots suivent l’ordre de l’alphabet. Si la première lettre est la même, on regarde la deuxième. L’alphabet de la fiche vous aide. »',
      'Rangez trois prénoms de la classe avec les élèves, puis deux prénoms qui commencent par la même lettre. Lisez ensuite la consigne du premier exercice.',
      'L’élève souligne la lettre à comparer dans chaque mot. Il pose le doigt sur l’alphabet : quelle lettre vient en premier ?'),
  },
};
// a point needs a script of its own: the text of its first type; the points of the files of the CP and of the maths have theirs there
const OTHER = ['1:opposites', '1:read-and-follow', '2:cursive-writing'];
// two types whose script stands in the file of the CP: the CE1 says something of its own (the length of the story; an example whose
// words are on none of the pages these lessons hand out)
const packs = (t, ...ids) => ({ byPack: Object.fromEntries(ids.map((id) => [id, t])) });
const EXTRA = {
  '1:story-key-details': packs({ say: '« Lisez l’histoire. Les lignes ont un numéro. Quand vous répondez à une question, retournez dans le texte et écrivez le numéro de la ligne qui le dit. Votre histoire a huit ou dix lignes, regardez les numéros. »' }, 'fr2-early', 'fr2-semaine-1'),
  '1:words-by-category': packs({ first: 'Écrivez « lundi, jeudi, rouge, samedi » au tableau. Demandez l’intrus, puis le nom du groupe : les jours de la semaine. Faites la première ligne ensemble.' }, 'fr2-semaine-6', 'fr2-semaine-13', 'fr2-semaine-20', 'fr2-semaine-23', 'fr2-semaine-28'),
};
module.exports = { loc: 'fr', points: Object.assign(Object.fromEntries(Object.entries(byType).map(([id, t]) => [id, OTHER.includes(id) ? { byType: t } : { ...Object.values(t)[0], byType: t }])), EXTRA) };
