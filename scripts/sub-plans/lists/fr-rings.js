/**
 * The two moments without a sheet of the French substitute lessons of the grande section, français (2026-12-22, after the native
 * review: no class of five-year-olds does four sheets in 45 minutes). The lesson opens in the circle (a language game said aloud)
 * and ends with the way back to calm (a rhyme, an album, a breathing game); the two moments between are the ateliers, with one
 * sheet each. The sheets of these two moments stay in the pack as spare ones (`spare`), for the afternoon or the next day.
 * Rhymes are traditional ones only; an album is one of the class. [from which week, text]: a game comes when the units have it.
 * oral(grade, subject, week or position, key) → the text of `together`, or null where the lesson keeps its four sheets.
 */
'use strict';
const morning = [
  [1, "Le prénom qui voyage : chacun dit son prénom, la classe le répète avec la même voix, grave, aiguë ou toute petite. Au deuxième tour, on frappe les syllabes en même temps. Celui qui préfère se taire fait un signe, et la classe dit son prénom pour lui."],
  [1, "Qu'est-ce qui fait ce bruit ? Derrière un grand livre ouvert, agitez des clés, froissez une feuille, frappez deux crayons. Les yeux fermés, les élèves écoutent, puis nomment l'objet. Un élève vient ensuite faire un bruit à votre place."],
  [2, "Les règles du regroupement : demandez à la classe de vous les apprendre, puisque vous venez d'arriver. Trompez-vous exprès : parlez en même temps qu'un élève, tournez le dos. Les élèves disent ce qu'il faut faire, puis on le fait."],
  [4, "Les syllabes sautées : dites « lapin » et frappez deux fois avec la classe. Continuez avec « chat », « moto », « pantalon », « éléphant ». Les élèves sautent ensuite sur place, un saut par syllabe. Un élève propose le mot suivant."],
  [4, "Devine à quoi je pense : « C'est un animal. Il est petit et gris. Il aime le fromage. » La classe attend le dernier indice, puis chuchote la réponse tous ensemble. Continuez avec un fruit, un objet de la classe, un métier."],
  [6, "Long ou court ? Dites deux noms : « bus », « parapluie ». Bras écartés pour le mot le plus long à dire, mains serrées pour le plus court. Gardez un piège pour la fin : « train » et « coccinelle ». Le train est grand, son nom est tout petit."],
  [8, "Les familles de mots : lancez « les animaux de la ferme ». Un élève en donne un, un autre continue, et la classe compte sur ses doigts jusqu'à dix. Changez de famille : ce qui roule, ce qui se boit, ce que l'on met quand il pleut."],
  [9, "« Une souris verte » : dites la comptine une fois ensemble, puis en chuchotant, puis en marchant sur place. Arrêtez-vous juste avant la fin d'un vers : la classe dit le mot qui manque. Quels mots sonnent pareil ? Queue et messieurs."],
  [10, "Le monde à l'envers : vous dites « grand », les élèves se font tout petits ; « lent », ils marchent vite sur place ; « bruyant », plus un son. Demandez ensuite le mot : « Le contraire de grand, c'est… » Un élève devient le meneur."],
  [11, "Ça rime ? Dites « bateau, gâteau » : la fin sonne pareil, les bras se lèvent. Dites « lapin, vélo » : les bras se croisent. Continuez avec « souris, radis », « chat, loup », « ballon, melon », puis cherchez ensemble un mot qui rime avec « chapeau »."],
  [13, "La couverture : montrez un album de la classe sans l'ouvrir. Qui voit-on ? Que pourrait-il arriver ? Écoutez trois idées, puis lisez jusqu'au premier problème. Qui avait trouvé ? Gardez la suite pour un autre moment de la journée."],
  [14, "Les visages : sans parler, montrez la joie, la colère, la peur, la surprise. La classe nomme ce qu'elle voit, puis le montre à son tour. Cherchez un personnage d'album qui a ressenti cela : que lui était-il arrivé ?"],
  [18, "Avant, pendant, après : dites « Je vais fermer la porte », fermez-la en disant « Je ferme la porte », revenez : « J'ai fermé la porte. » Un élève choisit une action, la fait et dit les trois phrases ; la classe l'aide."],
  [20, "Le même début : dites « moto » en allongeant le premier son, mmm. Quels autres mots commencent ainsi ? Main, mouton, maman, et peut-être un prénom de la classe. Recommencez avec fff : feu, fée, fourmi. On écoute, on n'écrit rien."],
  [22, "Qui est-ce ? Décrivez les vêtements d'un élève, et seulement les vêtements : « Cet enfant porte un pull rouge avec une poche. » La classe trouve. Un élève décrit à son tour, avec des phrases entières : la couleur, les boutons, la capuche."],
  [24, "Les objets des contes : « J'ai une galette et un petit pot de beurre. » « J'ai construit ma maison en paille. » « J'ai un balai et un chapeau pointu. » Les élèves nomment le personnage, puis le jouent : sa façon de marcher, sa voix, un geste."],
  [26, "Le robot : parlez son après son, « ch… a », « r… ou », « v… é… l… o ». La classe colle les sons et dit le mot. Allez de plus en plus lentement. Un élève devient le robot ; soufflez-lui un mot court à l'oreille."],
  [28, "Les écrits de la classe : « Comment savoir quel jour on est, qui distribue les gobelets, ce que l'on mange à midi ? » Un élève va montrer l'affichage qui répond, un autre explique. Cachez ensuite le calendrier : que ne sait-on plus ?"],
  [30, "La phrase en marche : « Le chat dort sur le lit. » Six élèves viennent, chacun est un mot et le dit quand vous touchez son épaule. Le mot « gros » veut entrer : où se place-t-il ? Recommencez avec une phrase inventée par la classe."],
  [32, "Au début ou à la fin ? On écoute le son sss. « Souris » : les mains sur la tête, il est au début. « Bus » : les mains sur les pieds, il est à la fin. Continuez avec « sapin », « ours », « sac », « tasse », puis avec lll : « lune », « bol », « poule »."],
  [33, "Dictez-moi : la classe invente une phrase sur sa matinée. Écrivez-la au tableau, lentement, en disant chaque mot, puis relisez en suivant du doigt. « C'est bien ce que vous m'avez dit ? » On change un mot, on relit. Laissez la phrase pour l'enseignant de la classe."],
];
const closing = [
  [1, "Chantez « Frère Jacques » une fois à voix normale, une fois tout bas, une dernière fois rien qu'avec les lèvres. Un élève la connaît dans une autre langue ? On l'écoute. Restez ensuite dix secondes sans un bruit."],
  [1, "« Ainsi font, font, font les petites marionnettes » : les mains tournent, saluent et partent derrière le dos. Recommencez trois fois, de plus en plus lentement, jusqu'à ce que toutes les mains se posent sur les genoux."],
  [1, "La fleur et la bougie : on respire une fleur par le nez, puis on souffle sur une flamme pour la faire danser sans l'éteindre. Cinq fois. Les yeux fermés ou baissés, on écoute ensuite dehors. Trois élèves disent ce qu'ils ont entendu."],
  [2, "« Un, deux, trois, nous irons au bois » : les doigts se lèvent un par un, jusqu'à neuf, « dans mon panier neuf ». Dites-la debout, puis assis, puis en chuchotant. À la fin, les neuf doigts se couchent l'un après l'autre."],
  [3, "Un album en entier : choisissez-en un que la classe aime et lisez-le sans vous arrêter, en montrant les images. À la fin, une seule question : « Quelle image gardes-tu dans ta tête ? » Chacun répond à son voisin, tout bas."],
  [4, "La pluie : un doigt tape dans la paume, puis deux, puis toute la main, il pleut de plus en plus fort. L'averse s'éloigne, il ne reste qu'un doigt, puis plus rien. Un élève conduit la deuxième averse."],
  [6, "« Savez-vous planter les choux » : on plante avec le doigt, la main, le coude, le pied. Deux élèves proposent la suite. Le dernier chou se plante avec le nez, sans bruit, et tout le monde s'assoit."],
  [8, "Le bonhomme de neige : debout, bien droits, les élèves sont des bonshommes de neige. Le soleil arrive : la tête penche, les bras tombent, le dos s'arrondit, et chacun fond jusqu'au sol. On écoute le silence, puis on se relève un par un."],
  [9, "« Meunier, tu dors » : les bras tournent comme les ailes du moulin, lentement, puis vite, puis très lentement. Quand le moulin s'arrête, le meunier pose la tête sur ses mains, et la classe aussi."],
  [11, "« Au clair de la lune » : chantez le premier couplet assis, à mi-voix, en mimant la plume, la chandelle et la porte. Demandez ce que cherche celui qui chante. Une dernière fois, bouche fermée."],
  [12, "Le message : une phrase de cinq mots fait le tour du banc, de bouche à oreille. Le dernier la dit tout haut. A-t-elle changé en route ? On en rit, puis on recommence dans l'autre sens."],
  [14, "« Aujourd'hui, j'ai aimé… » Commencez vous-même, puis trois ou quatre élèves finissent la phrase. Les autres lèvent la main s'ils ont aimé cela aussi. Celui qui ne parle pas montre l'objet, la fiche ou le coin."],
  [16, "Le dessin dans le dos : par deux, l'un trace du doigt un rond, une croix ou une vague dans le dos de l'autre, qui devine. On change après trois dessins. Celui qui n'en a pas envie trace dans sa propre main."],
  [18, "« Promenons-nous dans les bois » : vous êtes le loup et vous vous habillez très lentement, les chaussettes, la chemise, les bottes. À la fin, le loup a sommeil : il bâille, s'assoit, et toute la classe s'endort avec lui."],
  [20, "Le film de la matinée : les yeux fermés, chacun revoit ce qu'il a fait depuis son arrivée, le manteau, le regroupement, l'atelier. Deux élèves racontent ensuite, dans l'ordre. La classe ajoute ce qui a été oublié."],
  [22, "« À la claire fontaine » : chantez-la à la classe, sans rien demander. Au deuxième couplet, les élèves reprennent avec vous « Il y a longtemps que je t'aime, jamais je ne t'oublierai ». Finissez bouche fermée."],
  [24, "La fin du conte : lisez ou racontez un conte de la classe jusqu'à l'avant-dernière page. Chacun dit à son voisin comment il le finirait. Lisez la fin. Une autre fin était-elle aussi belle ?"],
  [26, "« Sur le pont d'Avignon » : les musiciens font comme ça, les jardiniers font comme ça ; les élèves inventent les gestes sans quitter leur place. Le dernier métier est celui de veilleur de nuit : on marche sur la pointe des pieds et l'on s'assoit."],
  [29, "Un mot de plus : montrez un objet de la classe. « Il est en bois. Il est lourd. Il est vieux. » Chaque élève qui trouve un mot nouveau et vrai se lève et va ranger une chose. On finit quand tout est en place."],
  [31, "Merci : chacun pense à quelqu'un qui l'a aidé aujourd'hui et le lui dit : « Merci de m'avoir prêté la colle. » Commencez par la classe : « Merci de m'avoir montré où sont les crayons. »"],
  [33, "Le livre choisi : chacun prend un livre au coin lecture et le regarde seul pendant cinq minutes. Deux élèves montrent ensuite leur image préférée et disent pourquoi. Les livres retournent à leur place."],
];
const BANK = { morning, closing }, AT = { early: 5, middle: 18, late: 34 };
/** the game of a week: among those the units have reached, the one used least, and of these the newest */
const planOf = (bank) => Object.fromEntries(Object.entries(bank).map(([key, list]) => {
  const uses = list.map(() => 0), at = {};
  const take = (w, not) => { let best = -1; list.forEach(([from], i) => { if (from <= w && i !== not && (best < 0 || uses[i] < uses[best] || (uses[i] === uses[best] && from > list[best][0]))) best = i; }); return best; };
  let last = -1;
  for (let w = 1; w <= 36; w++) { last = take(w, last); uses[last]++; at[w] = list[last][1]; }
  for (const [p, w] of Object.entries(AT)) { const i = take(w, -1); uses[i]++; at[p] = list[i][1]; }
  return [key, at];
}));
// (fr-units-1, 2026-12-22) the CP has its own games: fr-rings-cp.js
const PLANS = { K: planOf(BANK), 1: planOf(require('./fr-rings-cp.js')) };
module.exports = (grade, subject, at, key) => (subject === 'literacy' && PLANS[grade] && PLANS[grade][key] ? PLANS[grade][key][at] || null : null);
module.exports.BANK = BANK;
