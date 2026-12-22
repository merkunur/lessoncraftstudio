/**
 * The two moments without a sheet of the French substitute lessons of the CE2 (fr-units-3, 2026-12-22), as lists/fr-rings.js for the
 * grande section: 45 minutes hold two sheets, not four. The lesson opens with the slate or aloud (ten minutes) and ends with a
 * quiet moment; the sheets of these two moments stay in the pack as spare ones. [from which week, text]: a game comes only when
 * the units of the CE2 (calendar of fr-units-3) have reached what it needs. No answer here is on a sheet of the pack.
 * (grade, subject, week or time of year, key) → the text of `together`, or null.
 */
'use strict';
const morning = [
  [1, 'Le portrait en trois mots : écrivez votre nom au tableau et trois adjectifs qui vous vont, dont un faux. La classe cherche l’intrus. Chaque élève choisit ensuite un seul adjectif pour lui-même et le dit avec son prénom. On peut passer son tour.'],
  [1, 'Le mot mystère : choisissez un mot de huit lettres, « escalier », et tracez huit traits au tableau. Donnez un indice sur le sens, puis une lettre à la fois. Les élèves écrivent leur idée sur l’ardoise et la gardent secrète jusqu’au signal.'],
  [1, 'Le dictionnaire vivant : distribuez à dix élèves un mot écrit sur une feuille, puis demandez-leur de se ranger dans l’ordre alphabétique. La classe vérifie. Prenez au moins deux mots qui commencent par les mêmes lettres, « tour » et « toupie ».'],
  [2, 'Trois mots, une phrase : écrivez « girafe, parapluie, mardi ». Chacun invente une phrase avec les trois mots et l’écrit sur l’ardoise. Trois élèves lisent la leur. La classe propose les trois mots suivants.'],
  [3, 'Qui est-ce qui ? Écrivez « La nuit, le vieux gardien ronfle. » Les élèves notent sur l’ardoise le groupe sujet en entier, puis le verbe. Changez une seule chose à la fois : le sujet, le moment, le verbe.'],
  [4, 'Une phrase, trois costumes : dites « Tu fermes la porte. » Un élève en fait une question, un autre un ordre. La classe écrit le signe de la fin sur l’ardoise. Continuez avec « Vous chantez » et « Tu viens ici ».'],
  [5, 'Jamais, plus, rien : posez une question, « Bois-tu encore du lait ? » L’élève répond par une phrase négative entière : « Non, je ne bois plus de lait. » On guette le petit « ne », que l’on oublie souvent en parlant.'],
  [7, 'La lecture en relais : écrivez au tableau une phrase longue avec deux liaisons, « Mes amis dessinent un éléphant bleu. » La classe cherche où les mots s’accrochent. On la lit ensemble, tout bas, puis en prenant une grosse voix.'],
  [8, 'Devinez l’émotion : un élève tire au sort peur, colère, joie, honte ou surprise et la joue sans un mot. La classe dit l’émotion et l’indice qui la montre : les épaules, les yeux, les mains. L’indice compte autant que la réponse.'],
  [10, 'Un personnage, cinq noms : dites « Un pirate monte à bord. » La classe cherche d’autres façons de le nommer : il, le marin, ce brigand, le capitaine. Racontez ensuite trois phrases sans dire deux fois « le pirate ».'],
  [12, 'Le dé des verbes : écrivez faire, dire, aller, venir, voir, prendre. Montrez un verbe, puis un ou plusieurs élèves. La classe écrit la forme sur l’ardoise : « ils font », « tu prends ». Un élève prend votre place.'],
  [12, 'Vous dites ou vous disez ? Écrivez les deux et demandez laquelle existe. Continuez avec « vous faites », « ils prennent », « ils voient ». Pour chaque verbe, un élève invente une phrase que l’on pourrait entendre en classe.'],
  [14, 'La valise : « Dans ma valise, je mets un pull rouge. » Chacun répète et ajoute un nom avec un adjectif. Au bout de six objets, on met toute la valise au pluriel : « des pulls rouges ». On écrit au tableau les deux plus difficiles.'],
  [15, 'Mots qui ne changent pas : dictez trois mots invariables, « jamais », « toujours », « beaucoup ». Les élèves comparent avec leur voisin avant que vous écriviez le modèle. Terminez par une phrase drôle qui contient les trois.'],
  [15, 'La grande chasse : écrivez « Le petit chien blanc dort profondément. » Montrez un mot. Les élèves écrivent sa classe sur l’ardoise. Ensuite, on remplace chaque mot par un autre de la même classe : la phrase devient folle, mais elle tient debout.'],
  [19, 'La machine à voyager : dites « Je joue aux billes. » Un élève tire le levier vers « autrefois », un autre vers « plus tard », et la classe transforme la phrase. Écrivez les trois phrases les unes sous les autres.'],
  [19, 'Dans cent ans : chacun complète « Dans cent ans, les écoles… » avec un verbe au futur. On écoute dix idées, sans juger. Écrivez deux phrases au tableau et entourez la fin du verbe.'],
  [21, 'Le mot en morceaux : écrivez « incassable » (in-, cass-, -able). La classe trouve le radical, le préfixe et le suffixe. Cherchez ensuite, à deux, le plus de mots possible avec le préfixe « im- » ou « in- ». On vérifie dans le dictionnaire les mots douteux.'],
  [23, 'L’histoire en quatre voix : le premier groupe invente le début, le deuxième le problème, le troisième la solution, le dernier la fin. Chaque groupe a une minute pour se mettre d’accord. On raconte l’histoire entière, puis on lui donne un titre.'],
  [24, 'Dit-il ! Écrivez au tableau, avec ses guillemets, la phrase où Omar dit : « Tu viens ? » Un élève relit la phrase en chuchotant, un autre en criant, un autre en bâillant. La classe trouve à chaque fois le verbe qui convient : murmurer, hurler, soupirer.'],
  [26, 'Son ou sont ? Dites une phrase : « Les chats sont gris. » Les élèves lèvent une main s’ils peuvent dire « étaient », deux mains s’ils peuvent dire « mon ». Continuez avec « Son manteau est neuf », puis mélangez.'],
  [28, 'Un sujet en une minute : à deux, on choisit un animal. Le premier parle pendant une minute, l’autre compte sur ses doigts les informations entendues. On échange les rôles. Deux élèves redisent ce que leur voisin leur a appris.'],
  [31, 'Prendre la mouche, donner sa langue au chat : dessinez une expression au tableau, mot à mot. La classe la reconnaît et explique ce qu’elle veut vraiment dire. Un élève en dessine une autre. On cherche dans quelle situation on l’emploie.'],
  [31, 'Hier, j’ai, je suis : dites « prendre, aller, voir, venir ». La classe se lève si le verbe se conjugue avec être au passé composé. Chacun écrit ensuite une phrase vraie ou inventée sur la récréation d’hier.'],
  [33, 'Livre ouvert : prenez un livre de poésies de la classe et lisez-en une deux fois. Les élèves notent sur l’ardoise un vers ou un mot qu’ils veulent garder. On les lit l’un après l’autre : cela fait un nouveau poème.'],
  [34, 'Pour ou contre : posez une question simple, « Faut-il un arbre dans chaque cour ? » Ceux qui sont pour donnent une raison, ceux qui sont contre aussi. Chacun commence par redire l’idée de celui qui a parlé juste avant.'],
];
const closing = [
  [1, 'Lecture offerte : prenez le roman ou l’album en cours dans la classe et lisez cinq minutes. Arrêtez-vous à un moment qui donne envie. Aucune question : on écoute, c’est tout. Marquez la page pour l’enseignant de la classe.'],
  [1, 'Une chose apprise, une question : chacun écrit sur l’ardoise un mot de la séance, puis une question qu’il se pose encore. Lisez-en cinq à voix haute. Notez les questions pour l’enseignant de la classe.'],
  [1, 'Le tour des sons : fermez les yeux et écoutez pendant une minute. Chacun choisit un bruit et le décrit sans le nommer : « un bruit sec, qui recommence ». La classe devine.'],
  [3, 'La phrase cadeau : chacun écrit dans l’air, en cursive, le plus joli mot de la séance. Deux élèves viennent l’écrire au tableau et disent pourquoi ils l’ont choisi. On range ensuite les trousses sans parler.'],
  [5, 'Merci à… : chacun pense à quelqu’un qui l’a aidé pendant la séance et le dit en une phrase entière. Commencez vous-même, avec quelque chose de précis : « Merci à la table du fond d’avoir ramassé les feuilles. »'],
  [7, 'Cinq minutes de lecture à soi : chacun prend un livre et s’installe comme il veut, en silence. À la fin, trois volontaires lisent la première phrase de leur page. Donne-t-elle envie de lire la suite ?'],
  [9, 'Le film dans la tête : lisez un court passage d’un livre de la classe. Les élèves ferment les yeux, puis dessinent en deux minutes ce qu’ils ont vu. On compare : qu’est-ce que le texte disait, qu’a-t-on ajouté ?'],
  [11, 'Respiration carrée : tracez un carré dans l’air avec le doigt. On inspire sur le premier côté, on attend sur le deuxième, on souffle sur le troisième, on attend sur le quatrième. Quatre carrés, puis on range.'],
  [14, 'Le détective de la copie : chacun relit une ligne écrite pendant la séance et pose un petit point sous le mot dont il est le plus fier. Son voisin en choisit un aussi. On ferme les cahiers sur cette bonne nouvelle.'],
  [17, 'La carte postale : la classe dicte trois phrases au futur pour raconter ce qu’elle fera à la prochaine récréation. Écrivez-les au tableau, relisez-les ensemble, puis effacez un mot sur trois. Qui peut encore tout dire ?'],
  [21, 'Il était une phrase : dites « Dans la cour vide, une balançoire bougeait encore. » Chacun imagine la suite dans sa tête, sans parler. Trois élèves racontent la leur. Les autres gardent leur histoire pour plus tard.'],
  [24, 'Les trois mots de la fin : à deux, on résume la séance en trois mots, pas un de plus. On les écrit sur l’ardoise. Lisez-les à voix haute et gardez les plus justes pour l’enseignant de la classe.'],
  [28, 'Vrai, faux, je ne sais pas : dites trois phrases sur un sujet de la séance. Pouce levé, pouce baissé ou main à plat. Demandez à un élève de montrer dans quelle fiche on peut vérifier.'],
  [32, 'Le vers qui revient : choisissez ensemble une phrase courte, « Et le vent tourne encore. » Cinq élèves disent chacun une phrase ; entre deux phrases, la classe répond avec le vers choisi, de plus en plus doucement.'],
  [35, 'La lettre à la classe : la classe dicte deux phrases pour l’enseignant absent, l’une qui raconte, l’autre qui remercie. Écrivez la formule du début et celle de la fin. Un élève la signe au nom de tous.'],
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
module.exports = (grade, subject, at, key) => (String(grade) === '3' && subject === 'literacy' && PLAN[key] ? PLAN[key][at] || null : null);
module.exports.BANK = BANK;
