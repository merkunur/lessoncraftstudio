/**
 * Les deux moments sans fiche des séances de remplacement de français du CP (fr-units-1, relecture du 2026-12-22 : deux fiches au
 * plus en 45 minutes). La séance s'ouvre par un jeu de langue, à l'oral, au tableau ou sur l'ardoise, et se termine au calme : une
 * histoire, une comptine, un jeu de mots. Même forme que fr-rings.js : [à partir de quelle semaine, texte pour le remplaçant].
 * Rien n'est nouveau : un jeu ne vient qu'une fois la notion vue dans les séquences ; les comptines sont traditionnelles, le livre
 * est un livre de la classe.
 */
'use strict';
const morning = [
  [1, 'Les syllabes frappées : « Je dis un mot, vous le découpez en syllabes avec les mains, puis vous dites un autre mot qui commence pareil. » Commencez par « moto », « lapin », « salade ». Un élève donne ensuite le mot, et vous frappez avec la classe.'],
  [1, 'La devinette : « C’est dans la classe. On s’en sert pour écrire. Il faut le tailler. » La classe écoute les trois indices avant de répondre. Trois élèves choisissent ensuite un objet et préparent leurs indices dans leur tête.'],
  [1, 'Le même début : dites « moto » en faisant durer le premier son, mmm. Quels mots commencent ainsi ? Main, mouton, maman… Continuez avec fff, puis avec rrr. Qui a un prénom qui commence par l’un de ces sons ?'],
  [3, 'Ça rime ? Dites « bateau, gâteau » : la fin est la même, les élèves se lèvent. Dites « lapin, vélo » : ils restent assis. Après cinq ou six paires, c’est un élève qui propose deux mots.'],
  [5, 'La lettre qui se montre peu à peu : tracez au tableau une lettre que la classe connaît, un trait après l’autre, sans rien dire. Qui la reconnaît dit son nom, le bruit qu’elle fait et un mot où on l’entend. Faites cinq lettres.'],
  [7, 'Des syllabes au tableau : écrivez « mo, to, vé, lo, ra, mi ». La classe les lit ensemble, dans l’ordre puis dans le désordre, en suivant votre doigt. Qui trouve deux syllabes qui font un vrai mot ? Moto, vélo, ami… Tout le monde relit le mot.'],
  [9, 'La chasse au son : « Levez la main quand vous entendez ou. » Dites lentement « loup, lune, poule, vélo, mouton, bouche ». Recommencez avec ch : « chat, sac, vache, moto, cheval ». Un élève cherche ensuite un mot pour la classe.'],
  [11, 'Le petit mot caché : écrivez au tableau cinq mots que la classe sait lire, par exemple « le, la, un, une, est ». On les lit ensemble. Les élèves ferment les yeux, vous en effacez un : lequel manque ? Celui qui trouve le dit dans une phrase.'],
  [13, 'La phrase qui grandit : écrivez « Le chat dort. » La classe lit. Ajoutez un mot à la fois : « Le petit chat dort. », « Le petit chat dort sur le lit. » On relit à chaque fois, sans se presser. Qui veut ajouter un mot ?'],
  [18, 'Deux mots sur l’ardoise : dites « moto », puis « tapis ». Chacun écrit, on lève les ardoises ensemble. Demandez : « Comment avez-vous fait ? Qu’est-ce que l’on n’entend pas ? » Écrivez le mot au tableau ; chacun corrige le sien.'],
  [15, 'La phrase en désordre : écrivez au tableau « dort · bébé · Le · . ». La classe la remet dans l’ordre à voix haute. Où est la majuscule ? Où va le point ? Recommencez avec une phrase que donne un élève.'],
  [20, 'La voix change : écrivez « Il pleut. », « Il pleut ? », « Il pleut ! ». La classe lit les trois phrases et fait entendre le signe. Un élève en lit une, dos tourné : les autres disent quel signe il a lu.'],
  [23, 'Un ou une ? Dites un nom : pour « un », les élèves lèvent un doigt ; pour « une », ils ouvrent la main. Continuez avec « lapin, table, livre, école ». Ajoutez ensuite un mot : un petit lapin, une petite table. Qu’est-ce qui change ?'],
  [25, 'Un seul ou plusieurs ? Dites « le chat » : la classe répond « les chats ». Continuez avec « la fleur », « un ballon », « mon livre ». Écrivez deux de ces réponses au tableau : quelle lettre a-t-on ajoutée ? L’entend-on ?'],
  [28, 'La lecture éclair : écrivez six mots au tableau, cachez-les avec une feuille. Découvrez-en un pendant que vous comptez jusqu’à trois dans votre tête, puis cachez-le. La classe chuchote le mot. Terminez en lisant toute la liste, un élève par mot.'],
  [30, 'Le contraire : vous dites « grand », la classe répond « petit ». Continuez avec « chaud », « ouvert », « monter », « le jour ». Un élève devient le meneur. À la fin, choisissez deux contraires et mettez-les dans la même phrase.'],
  [33, 'Hier, aujourd’hui, demain : faites un geste et dites « Je marche ». Demandez : « Et hier ? Et demain ? » La classe répond « Hier, j’ai marché. Demain, je marcherai. » Continuez avec « chanter » et « sauter ».'],
];
const closing = [
  [1, 'L’histoire : « Je vous lis une histoire. À la fin, chacun dit ce qu’il a préféré. » Prenez un livre de la classe et lisez-le en entier, en montrant les images. Pour finir, trois ou quatre élèves parlent ; les autres lèvent la main s’ils sont d’accord.'],
  [1, 'Le mot de la séance : chacun choisit dans sa tête un mot qu’il a lu ou entendu et dit pourquoi il lui plaît. Écrivez-en cinq au tableau. La classe les relit ensemble, tout bas, avant de ranger.'],
  [2, '« Une poule sur un mur » : dites la comptine une fois, la classe la reprend avec vous. Redites-la en chuchotant, puis seulement avec les lèvres. Au dernier vers, « et puis s’en va », chacun va ranger ses affaires.'],
  [4, 'Le mot chuchoté : dites une petite phrase à l’oreille d’un élève, il la passe à son voisin, et ainsi de suite. Le dernier la dit tout haut. A-t-elle changé en route ? Recommencez avec la phrase d’un élève.'],
  [6, 'La fin de l’histoire : lisez un livre de la classe et arrêtez-vous deux pages avant la fin. Chacun dit à son voisin ce qui va se passer. Écoutez deux idées, puis lisez la fin. Laquelle préférez-vous ?'],
  [8, '« Dans sa maison, un grand cerf » : chantez-la avec les gestes, assis. Au deuxième tour, enlevez la voix sur un vers et gardez le geste, puis sur deux vers. À la fin, il ne reste que les gestes et le silence.'],
  [10, 'Je me souviens : les yeux fermés, chacun repense à la séance. « Qu’avez-vous réussi ? Qu’est-ce qui était difficile ? » Quatre élèves répondent. Notez leurs réponses pour l’enseignant de la classe.'],
  [12, 'Le personnage : ouvrez un livre que la classe connaît, sans montrer la page. Décrivez un personnage en trois phrases. La classe trouve qui c’est. Un élève choisit ensuite une page et décrit à son tour.'],
  [15, 'Trois mots, une histoire : la classe donne trois mots, par exemple « lune, chat, gâteau ». Commencez : « Un soir… » Chacun ajoute une phrase, il faut placer les trois mots. Vous dites la dernière phrase.'],
  [18, 'Une ligne pour toi : chacun choisit sur sa fiche un mot ou une ligne et la lit tout bas à son voisin. Le voisin dit ce qu’il a compris. On échange, puis on range les fiches.'],
  [21, '« À la claire fontaine » : chantez-la à la classe. Au deuxième couplet, les élèves reprennent « Il y a longtemps que je t’aime, jamais je ne t’oublierai ». Au dernier, on chante bouche fermée.'],
  [24, 'La même phrase, une autre voix : écrivez « Le loup est là. » Un élève la lit comme s’il avait peur, un autre comme s’il était content, un autre en secret. La classe devine le sentiment.'],
  [27, 'Le poème : les élèves qui le veulent disent une poésie apprise avec la classe, seuls ou à deux. Les autres ferment les yeux et écoutent. Pour finir, dites-en une vous-même ou lisez-en une dans un livre de la classe.'],
  [30, 'Le livre à prêter : chacun prend un livre au coin lecture et le regarde pendant cinq minutes. Trois élèves montrent la couverture, lisent le titre et disent à qui ils le prêteraient, et pourquoi.'],
  [33, 'L’histoire lue à plusieurs : prenez un livre court. Vous lisez, et à chaque page un élève volontaire lit une phrase. À la fin, la classe raconte l’histoire en trois phrases : le début, le problème, la fin.'],
];
module.exports = { morning, closing };
