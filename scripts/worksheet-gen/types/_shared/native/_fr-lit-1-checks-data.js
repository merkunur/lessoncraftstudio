/**
 * _fr-lit-1-checks-data.js — les cartes des évaluations de français du CP (Daily Teaching System, 2026-12-22).
 * The CP pages of batch fr-lit-1 are whole-page tasks (a bank, Seyès lines, a text beside its questions), so each type
 * gives the unit checks of the 14 CP units cards of their own: one task a card, one right answer, wrong answers that are
 * the mistakes of a six-year-old. Written for these checks; nothing here is printed on the worksheets.
 *
 *   DEFS[type][] = { fl, n, ... }   fl: the lesson of the card (lists/fr.json onlyHtmlLesson)
 *                                    n: the sound lesson (fr-lit-1-scope.js) by which a child must be able to read it alone
 *     top    what the card shows: { mot } printed word, { cur } cursive, { txt } framed text, { pic } picture, { tag } a sound,
 *            { trou: ['v', 'lo'], pic } a word with a gap, { fiche: [[label, value]] } the card of a reader's notebook
 *     q      a question the adult reads (a small ear stands before it)
 *     pics   picture words [right, wrong, wrong]            opts   [right, wrong, wrong]; order: a fixed order of the options
 *     write  the answer the child writes                     says   what the adult reads aloud (on the key only)
 *     kind   the kind of task (form B asks the same kind)
 */
'use strict';
const D = [];
const add = (type, fl, n, list) => { for (const it of list) D.push({ type, fl, n, ...it }); };

/* ================================================= Bienvenue au CP (rien à lire seul) */
const LMP = ['une lettre', 'un mot', 'une phrase'];
add('G1-685', 'lmp', 99, [['m', 0], ['f', 0], ['b', 0], ['r', 0], ['t', 0], ['papa', 1], ['moto', 1], ['lune', 1], ['tomate', 1], ['école', 1], ['Papa a un vélo.', 2], ['La lune est belle.', 2], ['Le chat dort.', 2], ['Zoé saute.', 2], ['Mamie arrive.', 2]]
  .map(([s, i]) => ({ top: { txt: s }, opts: [LMP[i], ...LMP.filter((_, k) => k !== i)], order: LMP, kind: 'l' + i })));
add('K-230', 'voy', 99, [['a', 'c', 'd'], ['e', 'c', 's'], ['i', 'l', 't'], ['o', 'q', 'b'], ['u', 'n', 'v'], ['é', 't', 'f'], ['a', 'q', 'g'], ['i', 'j', 'r'], ['u', 'm', 'n'], ['o', 'd', 'p'], ['e', 'z', 'r'], ['é', 's', 'c']]
  .map((o) => ({ opts: o, big: 1 })));
add('G1-687', 'hist', 99, [
  ['Tom cherche son ballon. Il regarde sous le lit, puis derrière la porte. Le ballon est dans la baignoire !', 'Où est le ballon ?', 'baignoire', 'lit', 'porte'],
  ['Ce matin, il pleut. Nina met ses bottes et prend son parapluie. Sur le chemin, elle trouve un escargot.', 'Qu’est-ce que Nina trouve sur le chemin ?', 'escargot', 'parapluie', 'bottes'],
  ['Le loup a faim. Il voit une tarte près de la fenêtre. Mais le chat arrive le premier et il mange toute la tarte.', 'Qui a mangé la tarte ?', 'chat', 'loup', 'souris'],
  ['Léa va à la ferme avec sa classe. Elle donne de l’herbe au mouton. Ensuite, elle caresse un petit lapin.', 'Quel animal Léa caresse-t-elle ?', 'lapin', 'mouton', 'vache'],
  ['Papa prépare une soupe. Il coupe une carotte et un poireau. Il cherche l’oignon : il n’y en a plus !', 'Que manque-t-il à Papa ?', 'oignon', 'carotte', 'poireau'],
  ['Pour son anniversaire, Sami voudrait un vélo. Mamie arrive avec un gros paquet. Dedans, il y a un tambour !', 'Quel est le cadeau de Mamie ?', 'tambour', 'vélo', 'ballon'],
  ['La nuit, un hibou se réveille. Il voudrait jouer. Le lapin dort. L’écureuil dort. Seul le hérisson veut bien jouer.', 'Qui joue avec le hibou ?', 'hérisson', 'lapin', 'écureuil'],
  ['Zoé range sa chambre. Elle pose les livres sur la table et la poupée sur le lit. Sous le tapis, elle trouve une sucette !', 'Que trouve Zoé sous le tapis ?', 'sucette', 'livre', 'poupée'],
  ['Le train va partir. Karim monte avec sa valise. Zut ! Il a oublié son chapeau sur un banc de la gare.', 'Qu’est-ce que Karim a oublié ?', 'chapeau', 'banc', 'train'],
  ['Au marché, Maman achète des tomates et un melon. Le marchand offre une cerise à Lou.', 'Qu’est-ce que le marchand offre à Lou ?', 'cerise', 'melon', 'tomate'],
].map(([s, q, ...p]) => ({ pics: p, says: s + ' ' + q })));

/* ================================================= les sons que l'on entend (l'adulte dit les mots des images) */
const hear = (fl, son, list) => add('G1-051', fl, 99, list.map((l) => ({ top: { tag: son }, pics: l.split(' '), kind: son })));
hear('ch-ou', 'ch', ['chat jupe sac', 'cheval singe tasse', 'chapeau gâteau seau', 'vache girafe poule', 'château bateau jambe', 'niche nid piscine', 'chaise fraise cerise', 'cochon citron jambon']);
hear('ch-ou', 'ou', ['loup lune lit', 'poule pull pomme', 'mouton moto melon', 'souris sapin tulipe', 'fourmi fusée fée', 'roue robe radis', 'bouche bol plume', 'coussin cube canard']);
hear('on', 'on', ['ballon banane bateau', 'lion lit lapin', 'jambon jambe jupe', 'montre manteau moto', 'avion âne avocat', 'melon main marteau', 'violon vélo verre', 'citron tente cerise', 'poisson poussin poire', 'bonbon banc bonnet', 'dragon dent gâteau', 'cochon canard couronne', 'pigeon pinceau plage', 'camion canapé cadeau']);

/* ================================================= lire une syllabe, un mot (la fiche « Je lis avec … ») */
// la première syllabe d'un mot que l'on entend
add('G1-052', 'v-j', 7, [['vélo', 'vé', 'fé', 'ju'], ['cheval', 'che', 'je', 'ché'], ['souris', 'sou', 'su', 'fou'], ['mouton', 'mou', 'mu', 'lou'], ['fusée', 'fu', 'fou', 'vu'], ['chapeau', 'cha', 'ja', 'sa'], ['rivière', 'ri', 'ré', 'li'], ['chemise', 'che', 'se', 'cho'], ['lapin', 'la', 'al', 'ra'], ['lézard', 'lé', 'le', 'ré'], ['fourmi', 'four', 'fur', 'jour'], ['salade', 'sa', 'cha', 'al'], ['moto', 'mo', 'ma', 'ol'], ['jumelles', 'ju', 'chu', 'jou'], ['lama', 'la', 'ma', 'al']]
  .map(([w, ...o]) => ({ top: { pic: w }, opts: o })));
const lire = (fl, n, list) => add('G1-052', fl, n, list.map((l) => { const p = l.split(' '); return { top: { mot: p[0] }, pics: p }; }));
lire('an', 13, ['lampe lama jambe', 'jambon jambe ballon', 'pantalon panda ballon', 'mouton montre moto', 'montre mouton pont', 'tambour tapis jambon', 'panda pantalon banane', 'pont porte pomme', 'banane ballon panda', 'lion lit avion', 'avion lion ananas', 'melon mouton moto', 'bonbon bouche ballon']);
lire('eu', 19, ['fleur flûte fourmi', 'beurre bol verre', 'tracteur trompette tortue', 'cœur couronne crabe', 'œuf ours fleur', 'feu fée fleur', 'croissant crabe couronne', 'poisson poire poivron', 'voiture violon verre', 'étoile écharpe école', 'doigt domino dragon', 'miroir mouchoir montre']);
lire('ai', 26, ['balai ballon bateau', 'chaise chemise chaussette', 'fraise framboise fromage', 'maison mouton manteau', 'baleine balai balançoire', 'lait lit lampe', 'hibou hérisson robot', 'hérisson hibou maison', 'raisin radis râteau', 'fontaine fantôme fourmi', 'hélicoptère hippopotame hérisson']);
lire('ail', 32, ['abeille oreille araignée', 'bouteille bouche citrouille', 'écureuil écharpe étoile', 'fauteuil feuille fusée', 'soleil oreille sorcière', 'grenouille citrouille gorille', 'feuille fille fleur', 'œil œuf oreille', 'portail porte poireau', 'citrouille grenouille citron', 'oreille abeille orange', 'épouvantail écureuil éponge']);
// les mots-outils : l'adulte dit le mot, la phrase, puis encore le mot
add('G1-052', 'outils-an', 13, [['les', 'le', 'des', 'Papa lave les tomates.'], ['des', 'dans', 'les', 'Maman prépare des tartes.'], ['est', 'et', 'les', 'La lune est ronde.'], ['et', 'est', 'un', 'Lola et Simon dansent.'], ['une', 'un', 'nu', 'Mamie a une robe.'], ['mes', 'ses', 'les', 'Je lave mes moufles.'], ['ses', 'mes', 'des', 'Lili range ses livres.'], ['dans', 'des', 'sans', 'Le chat dort dans le lit.'], ['un', 'une', 'on', 'Papi a un ballon.'], ['sur', 'sous', 'ses', 'La poule est sur le mur.'], ['on', 'un', 'non', 'Dimanche, on danse.'], ['sous', 'sur', 'loup', 'La souris est sous la table.']]
  .map(([r, a, b, s]) => ({ opts: [r, a, b], says: `« ${r} ». ${s} « ${r} ».` })));
add('G1-052', 'texte-b', 13, [
  ['Lola a un ballon. Le ballon tombe dans la mare. Le mouton rapporte le ballon.', 'Qui rapporte le ballon ?', 'le mouton', 'Lola', 'la poule'],
  ['Papi est sur un banc. Il lit un livre. Son chat dort sur le mur.', 'Où dort le chat ?', 'sur le mur', 'sur un banc', 'sur le livre'],
  ['Samedi, Nina chante. Dimanche, Nina danse. Mardi, Nina dort !', 'Quand Nina danse-t-elle ?', 'dimanche', 'samedi', 'mardi'],
  ['Maman prépare une tarte. Papa lave la salade. Rémi sort les bols.', 'Qui lave la salade ?', 'Papa', 'Maman', 'Rémi'],
  ['Le loup tape à la porte. « Ouvre, petit mouton ! » Vite, le mouton file sous la table.', 'Où se cache le mouton ?', 'sous la table', 'sous le lit', 'sur la table'],
  ['Un robot danse dans la rue. Il a une robe et des bottes. Papa rit !', 'Où danse le robot ?', 'dans la rue', 'dans la salle', 'sur le tapis'],
  ['Simon a mis sa montre dans une botte. Il a mis sa balle dans une moufle.', 'Où est la montre ?', 'dans une botte', 'dans une moufle', 'sur la table'],
  ['Le panda avale un melon. Puis il avale une banane. Le panda dort sur le dos.', 'Que mange le panda en premier ?', 'un melon', 'une banane', 'un bonbon'],
  ['Tante Lili a un panda. Il porte des patates. Le panda adore les pommes !', 'Que porte le panda ?', 'des patates', 'des pommes', 'des tomates'],
  ['Mamie a une poule. La poule vole une tomate. Mamie rit !', 'Que vole la poule ?', 'une tomate', 'une patate', 'une banane'],
  ['Papa a une malle. Le pantalon est dans la malle. La lampe est sur la table.', 'Où est la lampe ?', 'sur la table', 'dans la malle', 'sur le lit'],
  ['Léa a une moto. Papi répare la moto. Il a une tache sur la joue !', 'Que répare Papi ?', 'la moto', 'le vélo', 'la montre'],
  ['La tortue monte sur le mur. Le mouton dort. La tortue rit !', 'Qui dort ?', 'le mouton', 'la tortue', 'le panda'],
  ['Adam danse dans la rue. Son petit chat danse sur le tapis.', 'Où danse le chat ?', 'sur le tapis', 'dans la rue', 'sur la table'],
  ['Un pirate a une malle. Dans la malle, il y a une banane. Miam !', 'Qu’y a-t-il dans la malle ?', 'une banane', 'une robe', 'une montre'],
  ['Un ballon tombe dans la mare. La poule rit. La tortue ramasse le ballon.', 'Qui ramasse le ballon ?', 'la tortue', 'la poule', 'le mouton'],
  ['Rémi a mal à la jambe. Simon porte Rémi. Nina porte la balle.', 'Qui porte la balle ?', 'Nina', 'Simon', 'Rémi'],
].map(([s, q, ...o]) => ({ top: { txt: s }, q, opts: o, col: 1 })));

/* ================================================= dictées (l'adulte dit, l'enfant écrit) */
add('G1-053', 'syllabes', 7, 'li ra fou ché mo su vé jou lé ri chou sa mi fé va rou lu cha vi jo'.split(' ').map((s) => ({ write: s, says: `« ${s} »`, w: 118 })));
add('G1-053', 'mots', 32, [['petit', 'Mon frère est petit.'], ['grand', 'Le lion est grand.'], ['souris', 'La souris se cache.'], ['vert', 'Le sapin est vert.'], ['tapis', 'Le bébé joue sur le tapis.'], ['froid', 'Il fait froid.'], ['lait', 'Je bois du lait.'], ['trois', 'Zoé a trois billes.'], ['chat', 'Le chat miaule.'], ['jardin', 'Papi est dans le jardin.'], ['maison', 'Voici ma maison.'], ['lapin', 'Le lapin saute.'], ['oiseau', 'Un oiseau chante.'], ['matin', 'Le matin, je me lève.'], ['neige', 'La neige est blanche.'], ['bateau', 'Le bateau part.']]
  .map(([w, s]) => ({ write: w, says: `« ${w} ». ${s} « ${w} ».`, w: 176 })));

/* ================================================= la cursive et la copie */
add('G2-377', 'cursives', 99, ['b l h', 'f l b', 'a o d', 'q g a', 'r s n', 's r c', 'p q j', 'n m u', 'm n u', 'k h b', 't l i', 'j g i', 'u v n', 'h k l', 'd a q', 'l t b'].map((x) => { const o = x.split(' '); return { top: { cur: o[0] }, opts: o, big: 1 }; }));
add('G1-054', 'phrase', 13, [
  ['Papi répare le vélo.', 'Papi répare le vélo', 'Papi répar le vélo.'], ['La poule est sur le pont.', 'La poule sur le pont.', 'La poule est sur le pon.'], ['Mamie porte une robe.', 'Mamie porte un robe.', 'mamie porte une robe.'],
  ['Le mouton a vu le loup.', 'Le mouton a vu le lou.', 'Le mouton a vu loup.'], ['Un robot arrive.', 'Un robo arrive.', 'un robot arrive.'], ['Le chaton dort sur son lit.', 'Le chaton dort sur lit.', 'Le chaton dor sur son lit.'],
  ['Un ballon roule.', 'Un balon roule.', 'un ballon roule.'], ['Lola a réparé son vélo.', 'Lola a réparé son vélo', 'lola a réparé son vélo.'], ['La tortue est sur le tapis.', 'La tortue est le tapis.', 'La tortue est sur le tapi.'],
  ['Le petit chat joue.', 'Le petit chat jou.', 'Le chat joue.'],
].map((o) => ({ top: { txt: o[0] }, opts: o, cur: 1, col: 1 })));
add('G1-730', 'espaces', 13, [
  ['Papa lave la moto.', 'Papa lavela moto.', 'Pa pa lave la moto.'], ['Le petit chat dort.', 'Lepetit chat dort.', 'Le pe tit chat dort.'], ['Mamie a un ballon.', 'Mamie aun ballon.', 'Mamie a un bal lon.'], ['Un robot tombe.', 'Unrobot tombe.', 'Un ro bot tombe.'],
  ['La souris est sous le lit.', 'La souris est sousle lit.', 'La sou ris est sous le lit.'], ['Simon danse sur la table.', 'Simon danse surla table.', 'Si mon danse sur la table.'], ['Maman répare la lampe.', 'Mamanrépare la lampe.', 'Maman ré pare la lampe.'],
  ['La tortue est dans le pré.', 'La tortue est dansle pré.', 'La tor tue est dans le pré.'], ['Le loup a vu le mouton.', 'Leloup a vu le mouton.', 'Le loup a vu le mou ton.'], ['Papi porte une malle.', 'Papi porteune malle.', 'Pa pi porte une malle.'],
].map((o) => ({ opts: o, col: 1 })));

// (no word with a silent e at the end, no « li-on »: their number of syllables depends on the accent)
add('G1-305', 'nbsyl', 2, [['chat', '1'], ['lapin', '2'], ['éléphant', '3'], ['mouton', '2'], ['kangourou', '3'], ['loup', '1'], ['escargot', '3'], ['canard', '2'], ['pantalon', '3'], ['ours', '1'], ['chapeau', '2'], ['perroquet', '3'], ['lit', '1'], ['papillon', '3'], ['ballon', '2'], ['pain', '1'], ['bateau', '2'], ['chien', '1'], ['dent', '1'], ['main', '1'], ['sac', '1'], ['bol', '1'], ['cochon', '2'], ['hibou', '2'], ['gâteau', '2'], ['citron', '2'], ['panda', '2'], ['poisson', '2'], ['marteau', '2'], ['vélo', '2'], ['robot', '2'], ['champignon', '3'], ['hérisson', '3'], ['pélican', '3'], ['toboggan', '3'], ['écureuil', '3'], ['koala', '3'], ['ananas', '3'], ['domino', '3']].map(([pic, n]) => ({ top: { pic }, opts: ['●'.repeat(n), ...['●', '●●', '●●●'].filter((x) => x.length !== +n)], order: ['●', '●●', '●●●'], kind: 'syl', big: 1 })));
/* ================================================= b ou d, lettres muettes, ponctuation */
add('G1-051', 'b-ou-d', 19, [['', 'anane', 'b', 'banane'], ['', 'omino', 'd', 'domino'], ['', 'ol', 'b', 'bol'], ['ro', 'e', 'b', 'robe'], ['', 'ouche', 'b', 'bouche'], ['ra', 'is', 'd', 'radis'], ['ta', 'le', 'b', 'table'], ['pan', 'a', 'd', 'panda'], ['', 'allon', 'b', 'ballon'], ['', 'ragon', 'd', 'dragon'], ['ar', 're', 'b', 'arbre'], ['', 'é', 'd', 'dé'], ['', 'oigt', 'd', 'doigt'], ['san', 'ales', 'd', 'sandales'], ['', 'eurre', 'b', 'beurre']]
  .map(([a, z, r, pic]) => ({ top: { trou: [a, z], pic }, opts: [r, ...['b', 'd', 'p'].filter((x) => x !== r)], order: ['b', 'd', 'p'], kind: 'bd', big: 1 })));
add('G1-058', 'muettes', 19, ['grand d g r', 'gros s g r', 'vert t v r', 'gris s g r', 'froid d f r', 'lourd d l r', 'court t c r', 'droit t d r', 'bavard d b v', 'blond d b l', 'plat t p l', 'gourmand d g m', 'tapis s t p', 'lit t l i', 'radis s r d', 'bras s b r'].map((x) => { const [w, ...o] = x.split(' '); return { top: { mot: w }, opts: o, big: 1 }; }));
const SIG = ['.', '?', '!'];
add('G2-638', 'signes', 19, [['Léo demande : Où est mon livre', 1], ['Zoé demande : Quel est ton nom', 1], ['Papa demande : Qui a fermé la porte', 1], ['Mamie demande : As-tu froid', 1], ['Lola demande : Que lis-tu', 1],
  ['Tom raconte : Ma sœur lit un livre', 0], ['Papi raconte : Le loup a mordu la chèvre', 0], ['Lili raconte : Le chat joue avec la corde', 0], ['Rémi raconte : Le car arrive à midi', 0], ['Nina raconte : Papa coupe du bois', 0],
  ['Ravi, Tom crie : Quelle belle étoile', 2], ['Ravie, Zoé crie : Comme tu es fort', 2], ['Ravi, Léo crie : Que la lune est belle', 2], ['Ravie, Lili crie : Quelle surprise', 2], ['Ravi, Papi crie : Quel gros poisson', 2]]
  .map(([s, i]) => ({ top: { txt: s, fin: 1 }, opts: [SIG[i], ...SIG.filter((_, k) => k !== i)], order: SIG, kind: 's' + i, big: 1 })));

/* ================================================= s, c, g ; les accents */
const doux = (l, m, list) => add('G1-056', 'scg', 26, list.map((x) => ({ top: { modele: [l, m] }, opts: x.split(' '), kind: l })));
doux('c', 'citron', ['cerise carotte école', 'pouce cube crabe', 'glace camion colle']); doux('c', 'canard', ['carotte cerise cinéma', 'école pouce sucette', 'camion glace ciseaux']);
doux('g', 'girafe', ['nuage gomme légume', 'plage guitare tigre', 'singe gâteau bague']); doux('g', 'gant', ['gomme genou bougie', 'légume luge pigeon', 'tigre singe plage']);
doux('s', 'rose', ['valise tasse souris', 'chemise salade poisson', 'maison veste sapin']); doux('s', 'souris', ['salade rose fusée', 'tasse vase cuisine', 'poisson maison valise']);
add('G1-059', 'accents', 26, [['v', 'lo', 'é', 'vélo'], ['', 'cole', 'é', 'école'], ['', 'toile', 'é', 'étoile'], ['fus', 'e', 'é', 'fusée'], ['l', 'zard', 'é', 'lézard'], ['', 'charpe', 'é', 'écharpe'], ['cl', '', 'é', 'clé'],
  ['ch', 'vre', 'è', 'chèvre'], ['r', 'gle', 'è', 'règle'], ['rivi', 're', 'è', 'rivière'], ['z', 'bre', 'è', 'zèbre'], ['plan', 'te', 'è', 'planète'], ['fen', 'tre', 'ê', 'fenêtre'], ['t', 'te', 'ê', 'tête'], ['for', 't', 'ê', 'forêt']]
  .map(([a, z, r, pic]) => ({ top: { trou: [a, z], pic }, opts: [r, ...(r === 'é' ? ['è', 'e'] : ['é', 'e'])], kind: r === 'é' ? 'aigu' : 'grave', big: 1 })));

/* ================================================= le nom et ses accords */
add('G1-057', 'chaine', 19, [['chat', 'm', 'petit'], ['ballon', 'm', 'grand'], ['robot', 'm', 'petit'], ['canard', 'm', 'joli'], ['livre', 'm', 'grand'], ['violon', 'm', 'joli'], ['camion', 'm', 'grand'], ['tortue', 'f', 'petit'], ['tulipe', 'f', 'joli'], ['poupée', 'f', 'joli'], ['lampe', 'f', 'grand'], ['poule', 'f', 'petit'], ['tasse', 'f', 'joli'], ['carotte', 'f', 'grand']].map(([w, g, a], i) => {
  const s = `les ${a}${g === 'f' ? 'e' : ''}s ${w}s`;
  const x1 = `les ${a}${g === 'f' ? 'e' : ''} ${w}s`, x2 = g === 'f' ? `les ${a}s ${w}s` : `les ${a}s ${w}`;
  return { top: { pic: w, fois: 3 }, opts: [s, x1, x2], col: 1, kind: 'acc' };
}));

/* ================================================= comprendre */
add('G1-887', 'indices', 32, [
  ['Sami met son maillot et ses lunettes. Il saute dans l’eau. Plouf !', 'Où est Sami ?', 'à la piscine', 'à la gare', 'au lit'],
  ['Papa cherche ses clés. Il a mis son manteau. « À ce soir ! » dit-il.', 'Que fait Papa ?', 'Il part.', 'Il dort.', 'Il mange.'],
  ['Lili ouvre la bouche. « Je vois une dent qui bouge », dit la dame en blanc.', 'Qui est la dame ?', 'la dentiste', 'la boulangère', 'la maîtresse'],
  ['Le ciel est noir. Boum ! Le chat court sous le lit.', 'De quoi le chat a-t-il peur ?', 'de l’orage', 'de la souris', 'du chien'],
  ['Nina a les joues rouges. Elle a couru très vite. Elle boit un grand verre d’eau.', 'Pourquoi Nina boit-elle ?', 'Elle a soif.', 'Elle a froid.', 'Elle a sommeil.'],
  ['Tom marche sans bruit. Le bébé a fermé les yeux.', 'Pourquoi Tom ne fait-il pas de bruit ?', 'Le bébé dort.', 'Le bébé joue.', 'Le bébé mange.'],
  ['Les feuilles tombent. Zoé ramasse des marrons sous un arbre.', 'Quelle est la saison ?', 'l’automne', 'l’été', 'le printemps'],
  ['Léa plante des tomates. Ses mains sont pleines de terre.', 'Où est Léa ?', 'au jardin', 'à la plage', 'à la cantine'],
  ['Le facteur sonne. Il porte un gros paquet avec un ruban. « Pour moi ? » crie Malo.', 'Que va faire Malo ?', 'ouvrir le paquet', 'prendre le train', 'fermer les yeux'],
  ['Le chien gratte à la porte. Il a sa laisse dans la gueule.', 'Que veut le chien ?', 'sortir', 'dormir', 'se laver'],
].map(([s, q, ...o]) => ({ top: { txt: s }, q, opts: o })));
add('G1-739', 'texte', 32, [
  [['Lou a un petit pot.', 'Elle met de la terre dans le pot.', 'Elle pose une graine dans la terre.', 'Chaque matin, elle verse un peu d’eau.', 'Mardi, une fleur rouge est là !'], 'De quelle couleur est la fleur ?', 'rouge', 'jaune', 'bleue'],
  [['Papi et Noé vont à la mer.', 'Noé trouve un coquillage rose.', 'Il le met dans son seau.', 'Papi dort sous le parasol.', 'Une vague emporte ses sandales !'], 'Que trouve Noé ?', 'un coquillage', 'un seau', 'des sandales'],
  [['Le loup est malade.', 'La chèvre lui apporte de la soupe.', 'Le mouton lui donne une écharpe.', 'La poule lui lit une histoire.', '« Merci, les amis ! » dit le loup.'], 'Qui apporte de la soupe ?', 'la chèvre', 'le mouton', 'la poule'],
  [['Ce matin, il neige.', 'Zoé fait une grosse boule.', 'Tom pose une petite boule dessus.', 'Une carotte pour le nez, deux cailloux pour les yeux !', 'Mais où est le chapeau ? Sur la tête du chien !'], 'Où est le chapeau ?', 'sur la tête du chien', 'sur la grosse boule', 'sur la tête de Tom'],
  [['Mamie prépare des crêpes.', 'Lucie casse les œufs.', 'Karim verse le lait.', 'Papa fait sauter la crêpe.', 'Oh non ! Elle est tombée sur le chat.'], 'Qui verse le lait ?', 'Karim', 'Lucie', 'Papa'],
  [['Samedi, Enzo monte dans un bus.', 'Il va voir sa tante.', 'Le bus tombe en panne près d’un champ.', 'Des vaches regardent le bus.', 'Enzo dessine les vaches sur son carnet.'], 'Que dessine Enzo ?', 'les vaches', 'le bus', 'sa tante'],
  [['Le robot Zip range la chambre.', 'Il met les livres dans le lit.', 'Il met les chaussettes dans l’armoire.', 'Il met la lampe sous la table.', '« Merci, Zip… » dit Anna.'], 'Où sont les livres ?', 'dans le lit', 'dans l’armoire', 'sous la table'],
  [['C’est la récréation.', 'Malo joue au ballon.', 'Inès saute à la corde.', 'Sami cherche son bonnet.', 'La cloche sonne : tout le monde en rang !'], 'Qui saute à la corde ?', 'Inès', 'Malo', 'Sami'],
  [['Le hérisson prépare son hiver.', 'Lundi, il ramasse des feuilles.', 'Mardi, il fait son nid sous une haie.', 'Mercredi, il mange beaucoup.', 'Jeudi, il ferme les yeux. Bonne nuit !'], 'Quand fait-il son nid ?', 'mardi', 'lundi', 'mercredi'],
  [['Rose a perdu une dent.', 'Elle la montre à sa maîtresse.', 'Elle la met dans une petite boîte.', 'Le soir, elle pose la boîte sous son oreiller.', 'Le matin, il y a une pièce !'], 'Où est la boîte, le soir ?', 'sous l’oreiller', 'à l’école', 'dans la cuisine'],
  [['Un canard entre dans la classe.', 'Il monte sur le bureau du maître.', 'Il boit l’eau du vase.', 'Puis il s’endort sur les cahiers.', '« Chut ! » dit le maître.'], 'Que boit le canard ?', 'l’eau du vase', 'du lait', 'de la soupe'],
  [['Karim fait une cabane.', 'Son frère porte les branches.', 'Sa sœur trouve une vieille couverture.', 'Papa apporte le goûter.', 'Il pleut : tout le monde dans la cabane !'], 'Qui trouve la couverture ?', 'sa sœur', 'son frère', 'Papa'],
  [['Le petit train part à midi.', 'Il passe sous un tunnel.', 'Il passe sur un pont.', 'Il arrive à la plage.', 'Jade a déjà mis son maillot !'], 'Où arrive le train ?', 'à la plage', 'à la montagne', 'à la ferme'],
  [['Nina a trois poissons.', 'Le rouge s’appelle Rubis.', 'Le jaune s’appelle Citron.', 'Le bleu dort dans le château.', 'Il s’appelle Pirate.'], 'Comment s’appelle le poisson bleu ?', 'Pirate', 'Citron', 'Rubis'],
].map(([l, q, ...o]) => ({ top: { lignes: l }, q, opts: o })));
add('G1-747', 'inconnu', 32, [
  ['Il fait nuit. Une chouette hulule dans le bois : hou, hou !', 'hulule', 'Elle crie.', 'Elle mange.', 'Elle marche.'],
  ['Le chaton est trempé : il est tombé dans la mare.', 'trempé', 'tout mouillé', 'tout propre', 'très petit'],
  ['Papi dégringole de l’échelle. « Aïe, mon dos ! »', 'dégringole', 'Il tombe.', 'Il monte.', 'Il chante.'],
  ['Le chocolat a fondu dans ma poche. C’est tout poisseux !', 'poisseux', 'qui colle', 'qui est froid', 'qui est dur'],
  ['Lina a une énorme valise. Il faut deux personnes pour la porter.', 'énorme', 'très grosse', 'très jolie', 'toute petite'],
  ['Le chien aboie. Vite, le chat déguerpit et il file sur le toit.', 'déguerpit', 'Il se sauve.', 'Il s’endort.', 'Il s’approche.'],
  ['J’ai égaré mon bonnet. Je le cherche partout.', 'égaré', 'perdu', 'lavé', 'plié'],
  ['Papa chuchote : le bébé dort.', 'chuchote', 'Il parle tout bas.', 'Il parle très fort.', 'Il rit.'],
  ['Zoé est ravie : elle saute de joie.', 'ravie', 'très contente', 'très fatiguée', 'en colère'],
].map(([s, m, ...o]) => ({ top: { txt: s }, q: `« ${m} » : que veut dire ce mot ?`, opts: o, col: 1 })));

/* ================================================= le vocabulaire */
add('G2-651', 'intrus', 32, [['marteau', 'pomme', 'poire', 'cerise'], ['camion', 'lapin', 'tigre', 'poule'], ['banane', 'pull', 'jupe', 'robe'], ['chaise', 'train', 'avion', 'vélo'], ['tulipe', 'guitare', 'piano', 'violon'], ['girafe', 'assiette', 'tasse', 'bol'], ['chemise', 'main', 'pied', 'nez'], ['tambour', 'table', 'lit', 'armoire'], ['citron', 'renard', 'singe', 'tortue'], ['mouton', 'bus', 'moto', 'fusée'], ['genou', 'fraise', 'melon', 'raisin'], ['bateau', 'veste', 'manteau', 'écharpe']]
  .map((o) => ({ opts: o })));
add('G2-652', 'deux-sens', 32, [['Je croque dans la baguette.', 'bakery/baguette', 'accessories/wand'], ['La fée lève sa baguette.', 'accessories/wand', 'bakery/baguette'], ['Je lèche une glace à la fraise.', 'desserts and sweets/popsicle', 'around the house/mirror'], ['Je me regarde dans la glace.', 'around the house/mirror', 'desserts and sweets/popsicle'],
  ['Un éclair traverse le ciel noir.', 'weather/lightning', 'bakery/eclair'], ['Je mange un éclair au chocolat.', 'bakery/eclair', 'weather/lightning'], ['Le ballon s’envole au bout de sa ficelle.', 'toys/balloon', 'toys/ball'], ['Tom tape du pied dans le ballon.', 'toys/ball', 'toys/balloon'],
  ['Cette pêche est sucrée.', 'fruits/peach', 'activities/fishing'], ['Papi va à la pêche.', 'activities/fishing', 'fruits/peach'], ['Une étoile s’allume dans la nuit.', 'shapes/star', 'ocean life/starfish'], ['Cette étoile vit dans la mer.', 'ocean life/starfish', 'shapes/star'],
  ['Cherche notre route sur la carte.', 'camping/map', 'toys/cards'], ['Pose ta carte rouge sur la table.', 'toys/cards', 'camping/map']]
  .map(([s, r, x]) => ({ top: { txt: s }, pics: ['=' + r, '=' + x] })));

/* ================================================= lire la cursive ; le verbe */
add('G2-387', 'cursive', 26, ['lune lampe luge', 'mouton montre moto', 'tortue tomate tasse', 'cheval chemise chapeau', 'fraise fromage fourmi', 'ballon bateau banane', 'poisson pomme poire', 'renard robot raisin', 'sapin souris salade', 'chèvre chaise chat', 'girafe gâteau guitare', 'nuage niche nid', 'vache vélo voiture', 'camion canard carotte'].map((l) => { const p = l.split(' '); return { top: { cur: p[0] }, pics: p }; }));
add('G1-061', 'temps', 32, [
  ['Hier, Papa', 'une tarte.', 'a préparé', 'prépare', 'préparera'], ['Hier, Lina', 'dans la flaque.', 'a sauté', 'saute', 'sautera'], ['Hier, le chat', 'sur le lit.', 'a dormi', 'dort', 'dormira'], ['Hier, Noé', 'une chanson.', 'a chanté', 'chante', 'chantera'],
  ['En ce moment, Papa', 'une soupe.', 'prépare', 'a préparé', 'préparera'], ['En ce moment, Lina', 'à la corde.', 'saute', 'a sauté', 'sautera'], ['En ce moment, le chat', 'sur le tapis.', 'dort', 'a dormi', 'dormira'],
  ['Demain, Papa', 'un gâteau.', 'préparera', 'a préparé', 'préparer'], ['Demain, Lina', 'dans la piscine.', 'sautera', 'a sauté', 'sauter'], ['Demain, le chat', 'au soleil.', 'dormira', 'a dormi', 'dormir'], ['Demain, Noé', 'à la fête.', 'chantera', 'a chanté', 'chanter'],
].map(([a, z, ...o]) => ({ top: { trouTxt: [a, z] }, opts: o, kind: a.split(/[ ,]/)[0] })));
const conj = (fl, list) => add('G1-062', fl, 32, list.map(([a, z, ...o]) => ({ top: { trouTxt: [a, z] }, opts: o })));
conj('etre', [['Tu', 'malade ?', 'es', 'est', 'as'], ['Je', 'dans la cour.', 'suis', 'es', 'ai'], ['Nous', 'au CP.', 'sommes', 'êtes', 'avons'], ['Vous', 'en retard.', 'êtes', 'sommes', 'avez'], ['Les fleurs', 'rouges.', 'sont', 'est', 'ont'], ['Ma sœur', 'contente.', 'est', 'es', 'a'], ['Ils', 'à la piscine.', 'sont', 'est', 'ont'], ['Je', 'le premier.', 'suis', 'est', 'ai'], ['Tu', 'mon ami.', 'es', 'est', 'as'], ['Nous', 'prêts.', 'sommes', 'sont', 'avons']]);
conj('avoir', [['Tu', 'un beau vélo.', 'as', 'a', 'es'], ['J’', 'six ans.', 'ai', 'a', 'suis'], ['Nous', 'faim.', 'avons', 'avez', 'sommes'], ['Vous', 'raison.', 'avez', 'avons', 'êtes'], ['Les enfants', 'soif.', 'ont', 'a', 'sont'], ['Elle', 'trois sœurs.', 'a', 'as', 'est'], ['Ils', 'peur du loup.', 'ont', 'a', 'sont'], ['J’', 'un secret.', 'ai', 'as', 'suis'], ['Tu', 'mon crayon.', 'as', 'a', 'es'], ['Le lapin', 'de longues oreilles.', 'a', 'as', 'est']]);
add('G1-063', 'negation', 32, [['Le chat dort.', 'Le chat ne dort pas.', 'Le chat dort pas.', 'Le chat ne dort.'], ['Lola joue dans la cour.', 'Lola ne joue pas dans la cour.', 'Lola joue pas dans la cour.', 'Lola ne joue dans la cour.'], ['Papa chante le matin.', 'Papa ne chante pas le matin.', 'Papa chante pas le matin.', 'Papa ne chante le matin.'], ['Le train roule vite.', 'Le train ne roule pas vite.', 'Le train roule pas vite.', 'Le train ne roule vite.'], ['Ma sœur range sa chambre.', 'Ma sœur ne range pas sa chambre.', 'Ma sœur range pas sa chambre.', 'Ma sœur ne range sa chambre.'], ['Il aime la soupe.', 'Il n’aime pas la soupe.', 'Il aime pas la soupe.', 'Il n’aime la soupe.'], ['Noé a peur.', 'Noé n’a pas peur.', 'Noé a pas peur.', 'Noé n’a peur.'], ['Le bébé mange sa soupe.', 'Le bébé ne mange pas sa soupe.', 'Le bébé mange pas sa soupe.', 'Le bébé ne mange sa soupe.'], ['Elle écoute la musique.', 'Elle n’écoute pas la musique.', 'Elle écoute pas la musique.', 'Elle n’écoute la musique.']]
  .map(([s, ...o]) => ({ top: { txt: s }, opts: o, col: 1 })));

/* ================================================= écrire ses textes */
const mot = (de, a, l, q, ...o) => ({ top: { lignes: [a + ',', ...l, de] }, q, opts: o });
add('G1-741', 'petit-mot', 32, [
  mot('Lina', 'Maman', ['je suis chez la voisine.', 'Je rentre à cinq heures.'], 'Qui a écrit ce mot ?', 'Lina', 'Maman', 'la voisine'), mot('Tom', 'Papi', ['ta casquette est dans la voiture.', 'À demain !'], 'Pour qui est ce mot ?', 'pour Papi', 'pour Tom', 'pour Papa'),
  mot('Sami', 'Papa', ['il n’y a plus de pain.', 'Peux-tu en acheter ?'], 'Qui a écrit ce mot ?', 'Sami', 'Papa', 'le boulanger'), mot('Rose', 'Tante Julie', ['merci pour le beau livre.', 'Je t’embrasse.'], 'Pour qui est ce mot ?', 'pour Tante Julie', 'pour Rose', 'pour Mamie'),
  mot('Adam', 'Mamie', ['le chat a mangé.', 'Il dort sur ton lit.'], 'Qui a écrit ce mot ?', 'Adam', 'Mamie', 'le chat'), mot('Zoé', 'Nina', ['viens jouer samedi.', 'Apporte ton ballon !'], 'Pour qui est ce mot ?', 'pour Nina', 'pour Zoé', 'pour Tom'),
  mot('Léo', 'Noé', ['je te rends ta gomme.', 'Merci !'], 'Qui a écrit ce mot ?', 'Léo', 'Noé', 'la maîtresse'), mot('Malo', 'Lucie', ['guéris vite !', 'On joue bientôt ensemble.'], 'Pour qui est ce mot ?', 'pour Lucie', 'pour Malo', 'pour le docteur')].map((x, i) => ({ ...x, kind: i % 2 ? 'pour' : 'qui' })));
add('G1-750', 'fin', 32, [
  ['Le lapin trouve une clé. Il ouvre une petite porte.', 'Derrière la porte, ses amis l’attendent.', 'Le lapin cherche une clé.', 'La porte est toujours fermée.'], ['Un robot plante une graine. Il l’arrose chaque matin.', 'Une belle fleur sort de terre.', 'Le robot achète une graine.', 'Le robot va planter une graine.'],
  ['Le dragon a froid. Une fille lui tricote une écharpe.', 'Le dragon a chaud, il dit merci.', 'La fille cherche de la laine.', 'Un dragon a très froid.'], ['Le chat voit un gâteau. Il saute sur la table.', 'Il a de la crème sur le nez.', 'Il n’a pas vu le gâteau.', 'Le gâteau est encore dans le four.'],
  ['Une étoile tombe dans le jardin. Zoé la ramasse.', 'Zoé la lance, et l’étoile repart.', 'Zoé n’a pas vu l’étoile.', 'L’étoile brille là-haut avant de tomber.'], ['L’ours perd son bonnet. Il le cherche partout.', 'Le bonnet était sur sa tête !', 'L’ours n’a pas de bonnet.', 'L’ours ne cherche rien.'],
  ['Lou casse sa tirelire. Elle court au marché.', 'Elle revient avec un petit poisson.', 'Elle met une pièce dans sa tirelire.', 'Elle reste dans son lit.'], ['Le loup souffle sur la maison. Il souffle, il souffle !', 'La maison tient bon, le loup s’en va.', 'Le loup arrive devant la maison.', 'Les cochons cherchent une maison.'],
].map(([s, ...o]) => ({ top: { txt: s }, opts: o, col: 1 })));
add('G1-742', 'relire', 32, ['Le chien court dans la neige.', 'Papa prépare le repas.', 'Ma sœur joue du piano.', 'Le train part à midi.', 'Mon vélo est tout neuf.', 'La pluie tombe sur le jardin.', 'Un oiseau vole au-dessus du toit.', 'Nous mangeons à la cantine.', 'Le bébé dort dans son lit.', 'Les enfants chantent très fort.']
  .map((s) => ({ opts: [s, s[0].toLowerCase() + s.slice(1), s.slice(0, -1)], col: 1 })));

/* ================================================= lire des phrases ; pronoms ; contraires ; ou, on, oi */
const IL = ['Il', 'Elle', 'Ils', 'Elles'];
add('G1-371', 'pronoms', 32, [['Tom dort sous un arbre.', 0], ['Zoé saute à la corde.', 1], ['Léa et Zoé jouent aux billes.', 3], ['Papa et Tom chantent.', 2], ['La poule pond un œuf.', 1], ['Le loup souffle très fort.', 0], ['Les chats dorment sur le lit.', 2], ['Mes sœurs dansent dans la cour.', 3], ['Lina et Papi lisent un livre.', 2], ['La voiture roule vite.', 1], ['Le bébé rit.', 0], ['Les filles courent.', 3]]
  .map(([p, i]) => ({ top: { txt: p }, opts: [IL[i], ...IL.filter((_, k) => k !== i)], order: IL, kind: 'p' + i })));
add('G1-307', 'contraires', 32, [['grand', 'petit', 'gros', 'haut'], ['chaud', 'froid', 'doux', 'bon'], ['ouvert', 'fermé', 'cassé', 'porté'], ['monter', 'descendre', 'grimper', 'sauter'], ['rire', 'pleurer', 'chanter', 'sourire'], ['le jour', 'la nuit', 'le matin', 'la semaine'], ['propre', 'sale', 'beau', 'neuf'], ['rapide', 'lent', 'fort', 'pressé'], ['content', 'triste', 'joyeux', 'gentil'], ['plein', 'vide', 'lourd', 'rond'], ['long', 'court', 'haut', 'grand'], ['vieux', 'jeune', 'grand', 'sage'], ['entrer', 'sortir', 'arriver', 'passer'], ['lourd', 'léger', 'gros', 'plein'], ['devant', 'derrière', 'dedans', 'dessous']]
  .map(([m, ...o]) => ({ top: { mot: m }, opts: o })));
const OOO = ['ou', 'on', 'oi'];
add('G1-380', 'ou-on-oi', 32, [['p', 're', 'oi', 'poire'], ['', 'rs', 'ou', 'ours'], ['p', 't', 'on', 'pont'], ['v', 'ture', 'oi', 'voiture'], ['m', 'tre', 'on', 'montre'], ['p', 'le', 'ou', 'poule'], ['r', 'e', 'ou', 'roue'], ['ball', '', 'on', 'ballon'], ['ét', 'le', 'oi', 'étoile'], ['l', 'p', 'ou', 'loup'], ['avi', '', 'on', 'avion'], ['s', 'ris', 'ou', 'souris'], ['mir', 'r', 'oi', 'miroir'], ['d', 'gt', 'oi', 'doigt'], ['citr', '', 'on', 'citron'], ['b', 'che', 'ou', 'bouche']]
  .map(([a, z, r, pic]) => ({ top: { trou: [a, z], pic }, opts: [r, ...OOO.filter((x) => x !== r)], order: OOO, kind: 'ooo', big: 1 })));
add('G1-341', 'phrase-vraie', 32, [['vélo', 'Il a deux roues.', 'Il a quatre roues.', 'Il vole.'], ['poisson', 'Il vit dans l’eau.', 'Il vit dans un arbre.', 'Il a des plumes.'], ['lapin', 'Il a de longues oreilles.', 'Il a une trompe.', 'Il a des ailes.'], ['éléphant', 'Il a une trompe.', 'Il a des plumes.', 'Il est tout petit.'], ['vache', 'Elle donne du lait.', 'Elle pond des œufs.', 'Elle vit dans la mer.'], ['poule', 'Elle pond des œufs.', 'Elle donne du lait.', 'Elle a quatre pattes.'], ['escargot', 'Il porte sa coquille.', 'Il court très vite.', 'Il a quatre pattes.'], ['parapluie', 'On l’ouvre quand il pleut.', 'On le mange.', 'On dort dessus.'], ['lit', 'On dort dessus.', 'On le mange.', 'On le met sur sa tête.'], ['chapeau', 'On le met sur sa tête.', 'On le met à ses pieds.', 'On dort dessus.'], ['clé', 'Elle ouvre la porte.', 'Elle coupe le pain.', 'Elle éclaire la chambre.'], ['couteau', 'Il coupe le pain.', 'Il ouvre la porte.', 'Il donne l’heure.'], ['lampe', 'Elle éclaire la chambre.', 'Elle roule sur la route.', 'Elle coupe le pain.'], ['montre', 'Elle donne l’heure.', 'Elle éclaire la chambre.', 'Elle ouvre la porte.']]
  .map(([p, ...o]) => ({ top: { pic: p }, opts: o, col: 1 })));
add('G1-350', 'trou', 32, [['Le boulanger prépare le', '.', 'pain', 'lit', 'vent'], ['Je mets mes bottes quand il', '.', 'pleut', 'dort', 'mange'], ['Le bateau flotte sur l’', '.', 'eau', 'herbe', 'arbre'], ['Papa coupe le pain avec un', '.', 'couteau', 'chapeau', 'bateau'], ['Le chat boit du', '.', 'lait', 'lit', 'loup'], ['La poule a pondu un', '.', 'œuf', 'os', 'ours'], ['Je me lave les', 'avant de manger.', 'mains', 'pains', 'bains'], ['Quand il fait froid, je mets mon', '.', 'bonnet', 'ballon', 'bol'], ['Le lapin croque une', '.', 'carotte', 'culotte', 'cabane'], ['Mamie nous lit un', '.', 'livre', 'lièvre', 'lit'], ['Je ferme la', 'à clé.', 'porte', 'pomme', 'poule'], ['La nuit, on voit briller la', '.', 'lune', 'soupe', 'pluie']]
  .map(([a, z, ...o]) => ({ top: { trouTxt: [a, z] }, opts: o })));
const QUI = ['Qui', 'Que', 'Où'];
add('G1-353', 'questions', 32, [['est mon livre ?', 'Sur la table.', 2], ['mange le lapin ?', 'Une carotte.', 1], ['chante ?', 'La maîtresse.', 0], ['habites-tu ?', 'À Lyon.', 2], ['fais-tu ?', 'Un dessin.', 1], ['a peur du loup ?', 'Le mouton.', 0], ['dort le chat ?', 'Dans le panier.', 2], ['veux-tu ?', 'Un verre d’eau.', 1], ['a cassé le vase ?', 'C’est Tom.', 0], ['va ce train ?', 'À Paris.', 2], ['lis-tu ?', 'Un conte.', 1], ['joue avec toi ?', 'Ma cousine.', 0]]
  .map(([q, r, i]) => ({ top: { quest: [q, r] }, opts: [QUI[i], ...QUI.filter((_, k) => k !== i)], order: QUI, kind: 'q' + i })));

/* ================================================= livres et parole */
const suite = (n, m, x, a, w1, w2) => ({ top: { txt: `${n} présente ${m}. ${x}` }, opts: [a, w1, w2], col: 1 });
add('G2-731', 'remarque', 32, [
  suite('Enzo', 'son chien', 'Il parle très bas.', 'Parle un peu plus fort, on t’entendra mieux.', 'C’était nul.', 'Mon chien est mieux que le tien.'), suite('Lina', 'ses cailloux', 'Elle montre un caillou noir.', 'J’ai bien aimé ton caillou noir. D’où vient-il ?', 'Les cailloux, c’est pour les bébés.', 'On s’ennuie.'),
  suite('Yanis', 'sa visite chez les pompiers', 'Il va très vite.', 'Parle un peu moins vite, s’il te plaît.', 'On ne comprend rien, arrête !', 'Moi, j’ai mieux à raconter.'), suite('Rose', 'un livre', 'Elle ne dit pas le titre.', 'Quel est le titre de ton livre ?', 'Je n’aime pas les livres.', 'Ton livre est moche.'),
  suite('Tom', 'son dessin', 'Il cache le dessin avec sa main.', 'Lève ton dessin, on le verra mieux.', 'Tu dessines mal.', 'Pousse-toi !'), suite('Jade', 'sa flûte', 'Elle joue un petit air.', 'J’ai bien aimé ta musique.', 'Ça fait mal aux oreilles.', 'Ma sœur joue mieux que toi.'),
  suite('Malo', 'son vélo', 'Il regarde ses pieds.', 'Regarde-nous quand tu parles.', 'Tu as peur, bébé !', 'Le vélo, c’est ennuyeux.')]);
const RAY = ['Contes', 'Documentaires', 'Poésies'];
add('G2-663', 'rayon', 32, [['Nina veut savoir comment vivent les baleines.', 1], ['Adam veut une histoire de roi et de dragon.', 0], ['Rose cherche un texte qui rime sur la lune.', 2], ['Inès veut apprendre comment vole un avion.', 1], ['Karim veut une histoire de loup et de sorcière.', 0], ['Lou veut dire des vers à sa classe.', 2], ['Zoé veut tout savoir sur les volcans.', 1], ['Malo veut une histoire de fée et de château.', 0], ['Paul cherche des rimes sur la pluie.', 2], ['Sami veut savoir ce que mangent les abeilles.', 1]]
  .map(([s, i]) => ({ top: { txt: s }, opts: [RAY[i], ...RAY.filter((_, k) => k !== i)], order: RAY, col: 1, kind: 'r' + i })));
const fiche = (t, p, a, q, ...o) => ({ top: { fiche: [['Titre', t], ['Personnages', p], ['Mon avis', a]] }, q, opts: o, kind: /^Pourquoi/.test(q) ? 'avis' : 'qui' });
add('G2-665', 'carnet', 32, [
  fiche('Le loup qui aimait la soupe', 'un loup et une fermière', 'J’ai aimé, le loup est drôle.', 'Qui est dans cette histoire ?', 'un loup', 'un ours', 'un roi'), fiche('Le bateau de papier', 'un marin et son chat', 'J’ai aimé, il y a une tempête.', 'Pourquoi l’élève a-t-il aimé ce livre ?', 'Il y a une tempête.', 'Il y a un trésor.', 'Le chat parle.'),
  fiche('La nuit de la chouette', 'une chouette et un hérisson', 'J’ai aimé, les images sont belles.', 'Qui est dans cette histoire ?', 'un hérisson', 'une souris', 'une sorcière'), fiche('Un robot à l’école', 'un robot et deux enfants', 'Je n’ai pas aimé, c’est trop long.', 'Pourquoi l’élève n’a-t-il pas aimé ce livre ?', 'C’est trop long.', 'Ça fait peur.', 'Il n’y a pas d’images.'),
  fiche('Mamie et le crocodile', 'une mamie et un crocodile', 'J’ai aimé, Mamie n’a peur de rien.', 'Qui est dans cette histoire ?', 'un crocodile', 'un éléphant', 'un canard'), fiche('Le géant qui pleure', 'un géant et une petite fille', 'J’ai aimé, la fin est gentille.', 'Pourquoi l’élève a-t-il aimé ce livre ?', 'La fin est gentille.', 'Le livre est petit.', 'Il y a des dinosaures.'),
  fiche('Trois souris au cirque', 'trois souris et un magicien', 'J’ai aimé, le magicien tombe tout le temps.', 'Qui est dans cette histoire ?', 'un magicien', 'un tigre', 'un pompier'), fiche('La clé perdue', 'une reine et un renard', 'J’ai aimé, je cherchais la clé, moi aussi.', 'Pourquoi l’élève a-t-il aimé ce livre ?', 'Il cherchait la clé, lui aussi.', 'Le renard chante.', 'La reine est méchante.')]);

/* ================================================= les tâches d'écriture et de parole (grille de l'enseignant) */
const WRITE = {
  'G1-679': [],   // (la causerie d’accueil : pas de tâche d’écriture dans l’évaluation)
  'G1-054': [['copie:mouton', 'Le mouton dort dans le pré.'], ['copie:souris', 'La souris est sous le lit.']],
  'G1-708': [['phrase:cheval', 'Regarde l’image. Écris une phrase.', 'animals/horse'], ['phrase:chien', 'Regarde l’image. Écris une phrase.', 'animals/dog']],
  'G1-692': [['poesie:libre', 'Récite la poésie que tu as choisie.'], ['poesie:classe', 'Récite une poésie apprise avec la classe.']],
};
module.exports = { ITEMS: D, WRITE };
