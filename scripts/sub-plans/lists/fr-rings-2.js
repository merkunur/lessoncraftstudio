/**
 * The two moments without a sheet of the French substitute lessons of the CE1 (fr-units-2, 2026-12-22), as lists/fr-rings.js for the
 * grande section: 45 minutes hold two sheets, not four. The lesson opens with the slate or aloud (ten minutes) and ends with a
 * quiet moment; the sheets of these two moments stay in the pack as spare ones. [from which week, text]: a game comes only when
 * the units of the CE1 (calendar of fr-units-2) have reached what it needs. No answer here is on a sheet of the pack.
 * (grade, subject, week or time of year, key) → the text of `together`, or null.
 */
'use strict';
const morning = [
  [1, 'Bonjour à tous : écrivez votre nom au tableau et présentez-vous en deux phrases. Chacun se présente à son tour : son prénom, puis un mot qu’il aime dire. La classe écoute sans rire des mots choisis, même si l’un d’eux est « chaussette ».'],
  [1, 'Le mot caché, sur l’ardoise : choisissez un mot simple, « chocolat ». Dites : « Il a trois syllabes. On le mange. Il commence comme chaussure. » Les élèves écrivent leur idée à chaque indice et peuvent la changer. On montre les ardoises à la fin.'],
  [1, 'Les syllabes à la suite : un élève dit un mot de deux syllabes, « lapin ». Le suivant dit un mot qui commence par le dernier son ou la dernière syllabe entendue. Si la classe cale, elle a droit à deux aides, puis on repart d’un mot nouveau.'],
  [2, 'La dictée sans crayon : dites une phrase courte, « Le chat dort sur le lit. » La classe compte les mots sur ses doigts, puis épelle ensemble les petits mots : le, sur. Continuez avec deux phrases inventées par des élèves.'],
  [3, 'Cherchez l’intrus : dites « cerise, pomme, carotte, poire ». Les élèves écrivent l’intrus sur l’ardoise et disent pourquoi. Parfois, deux réponses se défendent : celui qui explique bien a raison. Un élève prépare la liste suivante.'],
  [5, 'Le son [s] a plusieurs habits : dictez sur l’ardoise « poisson », puis « garçon », « cerise », « salade ». Après chaque mot, comparez les ardoises et cherchez les lettres qui font ce son. Gardez une liste au tableau pour la classe.'],
  [5, 'm ou n ? Dites « jambe ». Levez un doigt pour n, deux pour m. Un élève rappelle la règle : devant m, b, p, on écrit m. Continuez avec « lampe », « danse », « chambre », « montre », « timbre ». Terminez par le mot rebelle : « bonbon ».'],
  [7, 'Point, question ou exclamation ? Lisez une phrase avec votre voix. Les élèves dessinent le signe dans l’air : « Tu viens ? », « Tu viens. », « Tu viens ! » Un élève dit à son tour « Il pleut » de trois façons, et la classe trouve le signe.'],
  [7, 'Ni oui ni non : un volontaire s’assoit face à la classe. On lui pose des questions pendant une minute ; il répond par des phrases entières, sans dire oui ni non. La classe vérifie que chaque question en est bien une.'],
  [7, 'Le contraire en deux mots : dites « Je suis assis », la classe répond « Je ne suis pas assis ». Continuez avec « Il fait chaud », « Nous dormons ». Demandez que l’on entende bien le petit mot « ne » : à l’oral, on l’oublie souvent.'],
  [9, 'De qui parle-t-on ? Dites : « Awa appelle Hugo. Il arrive. » Qui arrive ? Écrivez les réponses sur l’ardoise. Recommencez avec : « Les chiens suivent la fermière. Elle court. » Un élève invente la suivante avec deux prénoms de la classe.'],
  [9, 'Les indices : « Elle porte un casque. Elle entend une sirène. Elle glisse le long d’une barre. » Qui est-ce ? Demandez à chaque fois : « Quel mot te l’a dit ? » Les élèves préparent ensuite trois indices avec leur voisin.'],
  [12, 'Nom, verbe, adjectif : dites un mot. Si c’est un nom, on touche la table ; un verbe, on se lève ; un adjectif, on ouvre les bras. « Chaise, courir, petit, nuage, chanter, bleu. » Quand la classe hésite, on fait une phrase avec le mot.'],
  [12, 'Un groupe qui grandit : écrivez « un chat ». Un élève ajoute un adjectif, un autre change le déterminant : « un gros chat », « ce gros chat noir ». On relit à chaque fois. Combien de mots avant que le groupe devienne trop long ?'],
  [16, 'Le chef d’orchestre des verbes : dites « danser », puis montrez un ou plusieurs élèves. La classe dit « il danse », « elles dansent », « nous dansons ». Changez de verbe : parler, sauter, chanter. Un élève prend votre place.'],
  [16, 'Être ou avoir ? Dites la phrase avec un trou : « Tu … faim », « Nous … en classe ». Les élèves écrivent le verbe sur l’ardoise. Comparez : « Quel verbe est-ce ? » Finissez par trois phrases que des élèves proposent.'],
  [20, 'Un, deux, plusieurs : dites « un petit garçon », les élèves écrivent sur l’ardoise « les petits garçons ». Combien de lettres a-t-on ajoutées que l’on n’entend pas ? Continuez avec « une feuille verte », puis « un gâteau rond ».'],
  [21, 'L’histoire à la chaîne : « D’abord, un hérisson trouve un parapluie. » Chaque élève ajoute une phrase courte qui commence par un petit mot : ensuite, puis, mais, alors. Le dernier dit « Enfin ». Choisissez ensemble un titre.'],
  [24, 'La grande famille : écrivez « dent » au milieu du tableau. Les élèves cherchent des mots de sa famille : dentiste, dentifrice, édenté. « Dedans » est-il de la famille ? On cherche le sens avant de décider. Recommencez avec « jardin ».'],
  [26, 'Hier, demain : dites « Je saute » et sautez. La classe redit la phrase avec « hier », puis avec « demain ». Un élève mime une autre action de son choix. Écrivez au tableau une série complète et entourez ce qui change.'],
  [29, 'Vrai ou inventé ? Dites une phrase : « La chouette voit bien la nuit. » « La chouette prépare une tarte. » Vrai : on lève la main ; inventé : on touche son nez. Les élèves inventent deux phrases sur l’escargot avec leur voisin.'],
  [31, 'À la fin du vers : dites « Dans la forêt, un petit loup… » La classe cherche un mot qui rime : hibou, genou, caillou. Écrivez deux vers avec les meilleures idées et lisez-les ensemble, une fois tout bas, une fois avec une grosse voix.'],
  [34, 'Hier, j’ai… : chacun complète la phrase avec une chose faite à l’école, « J’ai dessiné un bateau ». On n’est pas obligé de parler de la maison. Écrivez deux phrases au tableau et soulignez les deux mots du verbe.'],
];
const closing = [
  [1, 'Lecture offerte : prenez un album ou un livre de poésies de la classe et lisez pendant cinq minutes, sans poser de question. Les élèves peuvent poser la tête sur leurs bras. Montrez une image à la fin, puis on range les cahiers.'],
  [1, 'Le mot du jour : chacun choisit un mot rencontré pendant la séance et l’écrit dans l’air, en cursive, avec le doigt. Trois élèves disent le leur et pourquoi ils l’ont choisi.'],
  [1, 'Le bouquet de silences : écoutez les bruits pendant trente secondes, les yeux fermés. Chacun nomme un bruit entendu, dans la classe ou dehors. Recommencez : entend-on quelque chose de nouveau ?'],
  [2, 'Respirez avec la main : on suit le contour de ses doigts avec l’index de l’autre main. On monte en inspirant, on descend en soufflant. Faites-le deux fois, puis rangez les trousses sans bruit.'],
  [3, 'Ce que j’ai appris : chacun dit à son voisin une chose qu’il sait faire et une chose à revoir. Écoutez en passant dans les rangs. Notez deux phrases pour l’enseignant de la classe.'],
  [4, 'Le téléphone des mots : chuchotez une courte phrase à un élève, qui la passe à son voisin. Le dernier la dit à voix haute. On compare avec la phrase du départ, puis un élève en choisit une autre.'],
  [6, 'La question de la fin : chaque élève prépare une question sur l’histoire ou les phrases de la séance. Trois élèves la posent, la classe répond. On écoute bien : entend-on que c’est une question ?'],
  [8, 'Dessin sans un mot : décrivez une image en trois phrases, « Il y a une colline. Sur la colline, un arbre. Sous l’arbre, un chat. » Les élèves dessinent sur l’ardoise. On montre les dessins : ils sont tous différents, et tous justes.'],
  [10, 'Lecture au calme : chacun prend un livre du coin lecture et lit seul cinq minutes. À la fin, deux élèves lisent à voix haute la phrase qu’ils ont préférée.'],
  [12, 'L’adjectif du jour : « Aujourd’hui, le ciel est… » Chacun cherche un adjectif et le garde dans sa tête. On les dit à tour de rôle, sans commentaire. Écrivez les trois plus rares au tableau.'],
  [15, 'La ligne tranquille : montrez au tableau une phrase courte écrite en cursive. Les élèves la recopient une seule fois, le mieux possible, puis montrent du doigt le mot dont ils sont fiers.'],
  [18, 'Merci : chacun pense à une aide reçue pendant la séance et le dit en une phrase entière, « Merci, Lou, de m’avoir prêté ta gomme ». Commencez en remerciant la classe.'],
  [21, 'Le titre : relisez une histoire courte de la séance. Chacun écrit un nouveau titre sur l’ardoise. On lit les titres, et la classe dit lesquels donnent envie de lire l’histoire.'],
  [24, 'Les mots en réserve : la classe a deux minutes pour retrouver, sans regarder, les mots nouveaux de la séance. Écrivez-les au tableau, puis laissez la liste à l’enseignant de la classe.'],
  [27, 'La prochaine fois, je… : chacun dit une chose qu’il fera au prochain jour de classe, avec un verbe au futur : « La prochaine fois, je lirai la suite. » Deux élèves écrivent leur phrase au tableau.'],
  [31, 'La lecture à deux voix : écrivez un court dialogue, « Tu viens ? — Attends-moi ! — Dépêche-toi, il pleut ! » Une moitié de la classe lit la première voix, l’autre répond. On échange les rôles, puis on relit tout bas.'],
  [34, 'Le petit mot pour l’enseignant : la classe dicte trois phrases, « Chère… » ou « Cher… », puis « Aujourd’hui, nous avons… » Écrivez-les au tableau ou sur une feuille, avec le bonjour, la fin et la signature. Un élève pose la lettre sur le bureau.'],
];
const BANK = { morning, closing }, AT = { early: 5, middle: 18, late: 34 };
/** the game of a week: among those the units have reached, the one used least, and of these the newest */
const PLAN = Object.fromEntries(Object.entries(BANK).map(([key, list]) => {
  const uses = list.map(() => 0), at = {};
  const take = (w, not) => { let best = -1; list.forEach(([from], i) => { if (from <= w && i !== not && (best < 0 || uses[i] < uses[best] || (uses[i] === uses[best] && from > list[best][0]))) best = i; }); return best; };
  let last = -1;
  for (let w = 1; w <= 36; w++) { last = take(w, last); uses[last]++; at[w] = list[last][1]; }
  for (const [p, w] of Object.entries(AT)) { const i = take(w, -1); uses[i]++; at[p] = list[i][1]; }
  return [key, at];
}));
module.exports = (grade, subject, at, key) => (String(grade) === '2' && subject === 'literacy' && PLAN[key] ? PLAN[key][at] || null : null);
module.exports.BANK = BANK;
