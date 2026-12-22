/**
 * _fr-units-2-checks-data.js — les cartes des évaluations de français du CE1 (Daily Teaching System, 2026-12-22, fr-units-2).
 * One task a card, one right answer, wrong answers that are the mistakes of a child of seven. Written for these checks: no
 * sentence, text or question of the worksheets is printed here. A card is one line of text:
 *     top | right | wrong | wrong [| @kind]        with q:  top | ? question | right | wrong | wrong [| @kind]
 *   « _ » in the top is the box of what is missing; « / » ends a line of the top; « ~ » before the top: cursive hand.
 * add(type, lesson key (data-fu), { cols, order: fixed order of the options, col: options one below the other }, lines)
 */
'use strict';
const D = [];
function add(type, fu, o, text) {
  for (const line of text.trim().split('\n')) {
    const f = line.split('|').map((s) => s.trim()), it = { type, fu, ...o };
    if (/^@/.test(f[f.length - 1])) it.kind = f.pop().slice(1);
    it.top = f.shift(); if (it.top[0] === '~') { it.cur = 1; it.top = it.top.slice(1); }
    if (f[0][0] === '?') it.q = f.shift().slice(1).trim();
    it.opts = f; D.push(it);
  }
}
/* ---------------- 1. Un son, plusieurs écritures */
add('G2-051', 'e', { cols: 3 }, `
un cahi_|er|é|ez|@e
le boulang_|er|ez|é|@e
un pani_|er|é|ez|@e
un roch_|er|é|ez|@e
un escali_|er|é|ez|@e
un berg_|er|é|ez|@e
une poup_e|é|er|ez|@z
un v_lo|é|er|ez|@z
ch_ moi|ez|er|é|@z
une cl_|é|er|ez|@z
le caf_|é|er|ez|@z
le n_ rouge|ez|é|er|@z
une r_gle|è|ai|ei|@o
la n_ge blanche|ei|ai|ê|@o
un verre de l_t|ai|ei|è|@o
une fen_tre|ê|ei|ai|@o
un bal_|ai|et|ei|@o
un jou_|et|ai|ei|@o
une ch_vre|è|ei|et|@o`);
add('G2-315', 'mbp', { cols: 2 }, `
un ta_bour|m|n|@m
une o_bre|m|n|@m
un cha_pignon|m|n|@m
une tro_pette|m|n|@m
la ja_be|m|n|@m
un ti_bre|m|n|@m
une fra_boise|m|n|@m
la mo_tagne|n|m|@n
de la co_fiture|n|m|@n
un pa_talon|n|m|@n
une la_gue|n|m|@n
un élépha_t|n|m|@n
une de_t|n|m|@n
une ma_gue|n|m|@n`);
add('G2-326', 's', { cols: 2 }, `
une ta_e de thé|ss|s|@ss
un poi_on dans la mer|ss|s|@ss
un de_ert au chocolat|ss|s|@ss
une bro_e à dents|ss|s|@ss
un cou_in sous la tête|ss|s|@ss
une chau_ure|ss|s|@ss
un héri_on|ss|s|@ss
un va_e de fleurs|s|ss|@s
une ro_e rouge|s|ss|@s
la mai_on|s|ss|@s
une fu_ée|s|ss|@s
la cui_ine|s|ss|@s
un oi_eau|s|ss|@s
une vali_e|s|ss|@s`);
add('G2-052', 'cg', { cols: 3 }, `
un gar_on|ç|c|s|@c
une fa_ade|ç|c|s|@c
une le_on|ç|c|s|@c
un ma_on|ç|c|s|@c
une _erise|c|ç|s|@d
un _itron|c|ç|s|@d
une balan_oire|ç|c|s|@c
un pi_on gris|ge|g|gu|@g
une na_oire|ge|g|gu|@g
une _itare|gu|g|ge|@g
une _irafe|g|gu|ge|@g
un _ant de laine|g|gu|ge|@g
une _êpe|gu|ge|g|@g
un plon_oir|ge|gu|g|@g
le _iel bleu|c|ç|s|@d
une _einture|c|ç|s|@d`);
/* ---------------- 2. La phrase */
add('G2-274', 'maj', { cols: 2, col: 1 }, `
|Hugo range sa trousse.|hugo range sa trousse.|Hugo range sa trousse
|Demain, Léa ira au parc.|Demain, léa ira au parc.|demain, Léa ira au parc.
|Le chat de Nina dort.|Le chat de nina dort.|Le chat de Nina dort
|Ma sœur chante bien.|ma sœur chante bien.|Ma sœur chante bien
|Ce soir, Tom lit un livre.|Ce soir, tom lit un livre.|ce soir, Tom lit un livre.
|Il pleut sur le toit.|il pleut sur le toit.|Il pleut sur le toit
|Karim et Zoé jouent.|Karim et zoé jouent.|Karim et Zoé jouent
|Le bus est en retard.|le bus est en retard.|Le bus est en retard
|Chez Jade, on a ri.|Chez jade, on a ri.|chez Jade, on a ri.
|Papi coupe du bois.|papi coupe du bois.|Papi coupe du bois`);
add('G2-062', 'types', { cols: 3, order: ['déclarative', 'interrogative', 'impérative'] }, `
Le facteur passe à midi.|déclarative|interrogative|impérative|@d
Les canards nagent sur l’étang.|déclarative|interrogative|impérative|@d
Mon cousin a perdu une dent.|déclarative|interrogative|impérative|@d
Il neige depuis ce matin.|déclarative|interrogative|impérative|@d
Est-ce que tu as faim ?|interrogative|déclarative|impérative|@i
Où vont ces oiseaux ?|interrogative|déclarative|impérative|@i
As-tu vu mon écharpe ?|interrogative|déclarative|impérative|@i
Pourquoi le bébé pleure-t-il ?|interrogative|déclarative|impérative|@i
Ferme la porte.|impérative|déclarative|interrogative|@o
Rangez vos cahiers.|impérative|déclarative|interrogative|@o
Pose ton sac ici.|impérative|déclarative|interrogative|@o
Écoutez bien la consigne.|impérative|déclarative|interrogative|@o`);
add('G2-356', 'mot', { cols: 2, col: 1 }, `
— Dans le jardin.|Où est le chat ?|Quand dort le chat ?|Qui a un chat ?
— À huit heures.|Quand part le train ?|Où va le train ?|Qui prend le train ?
— C’est Mamie.|Qui a fait ce gâteau ?|Où est le gâteau ?|Comment est le gâteau ?
— Parce qu’il est malade.|Pourquoi Tom reste-t-il au lit ?|Quand Tom va-t-il au lit ?|Où est le lit de Tom ?
— Sous la table.|Où est tombée la gomme ?|Qui a pris la gomme ?|Pourquoi veux-tu la gomme ?
— Demain matin.|Quand viendra Léa ?|Où habite Léa ?|Comment va Léa ?
— À vélo.|Comment vas-tu à l’école ?|Quand vas-tu à l’école ?|Pourquoi vas-tu à l’école ?
— C’est le voisin.|Qui sonne à la porte ?|Quand ouvre la porte ?|Où est la porte ?
— Parce qu’elle a soif.|Pourquoi Zoé boit-elle ?|Où Zoé boit-elle ?|Quand Zoé boit-elle ?
— Sur la colline.|Où se trouve le moulin ?|Comment tourne le moulin ?|Qui garde le moulin ?`);
add('G2-054', 'neg', { cols: 2, col: 1 }, `
Le train arrive.|Le train n’arrive pas.|Le train arrive pas.|Le train ne pas arrive.
Papa cuisine ce soir.|Papa ne cuisine pas ce soir.|Papa cuisine pas ce soir.|Papa ne cuisine ce soir.
Nous jouons au ballon.|Nous ne jouons pas au ballon.|Nous jouons pas au ballon.|Nous ne pas jouons au ballon.
La porte est fermée.|La porte n’est pas fermée.|La porte est pas fermée.|La porte n’est fermée.
Tu marches trop vite.|Tu ne marches pas trop vite.|Tu marches pas trop vite.|Tu ne marches trop vite.
Il neige aujourd’hui.|Il ne neige pas aujourd’hui.|Il neige pas aujourd’hui.|Il ne neige aujourd’hui.
Ma sœur aime les épinards.|Ma sœur n’aime pas les épinards.|Ma sœur aime pas les épinards.|Ma sœur n’aime les épinards.
Je trouve mes clés.|Je ne trouve pas mes clés.|Je trouve pas mes clés.|Je ne pas trouve mes clés.
Les poules volent haut.|Les poules ne volent pas haut.|Les poules volent pas haut.|Les poules ne volent haut.
Ce livre est à moi.|Ce livre n’est pas à moi.|Ce livre est pas à moi.|Ce livre n’est à moi.`);
/* ---------------- 3. Lire et comprendre un récit */
add('G2-254', 'lire', { cols: 2 }, `
Samedi, Yanis va à la pêche avec son oncle. Ils attendent longtemps au bord de la rivière. Tout à coup, la ligne bouge. Yanis tire : c’est une vieille botte !|? Qu’a attrapé Yanis ?|une botte|un poisson|une ligne
Rose a un cochon d’Inde. Chaque soir, elle lui donne du foin et une rondelle de concombre. Il mange le concombre en premier, puis il se cache dans le foin.|? Que mange-t-il en premier ?|le concombre|le foin|une carotte
Le magasin de Monsieur Ali est au coin de la rue. Le matin, il sort les fruits sur le trottoir. Quand il pleut, il les laisse à l’intérieur.|? Que fait-il quand il pleut ?|Il laisse les fruits dedans.|Il ferme le magasin.|Il sort les fruits.
Ce matin, Lina ne trouve qu’une chaussette. Elle cherche sous le lit, puis dans le panier. Son petit frère passe dans le couloir : il porte la chaussette sur la main !|? Où est la chaussette ?|sur la main de son frère|sous le lit|dans le panier
Le hérisson se réveille quand la nuit tombe. Il traverse le jardin sans bruit. Près du compost, il trouve trois limaces. Quel bon repas !|? Quand le hérisson se réveille-t-il ?|à la tombée de la nuit|à midi|au petit matin
Adam prépare une surprise pour sa grand-mère. Il cueille des coquelicots dans le champ. En chemin, le vent emporte les pétales. Il lui offre un bouquet de tiges !|? Qui emporte les pétales ?|le vent|la grand-mère|Adam
À la bibliothèque, Inès choisit un livre sur les requins. Elle s’assoit sur le tapis et lit jusqu’à la fermeture. Elle a oublié son goûter !|? De quoi parle le livre ?|des requins|des tapis|d’un goûter
La classe fait un potager. Malo sème des radis, Awa plante des fraisiers. Un mois plus tard, on mange les radis. Il faut encore attendre les fraises.|? Que mange-t-on en premier ?|les radis|les fraises|les haricots
Le facteur a un nouveau vélo jaune. Il monte la côte sans se fatiguer, car le vélo a un petit moteur. Les chiens du village ne peuvent plus le rattraper.|? Pourquoi ne se fatigue-t-il pas ?|Le vélo a un moteur.|La côte est petite.|Les chiens le poussent.
Jules et sa mère prennent le bateau. Le vent est fort et les vagues sont hautes. Jules rit, sa mère ferme les yeux. Elle préfère le train !|? Que préfère sa mère ?|le train|le bateau|le vent`);
add('G2-353', 'qui', { cols: 2 }, `
Nina et Tom arrivent. Il porte un gros sac.|? Qui porte le sac ?|Tom|Nina|Nina et Tom|@un
Léa et Hugo lisent. Elle tourne la page.|? Qui tourne la page ?|Léa|Hugo|Léa et Hugo|@un
Karim et Rose jouent aux dames. Elle gagne la partie.|? Qui gagne ?|Rose|Karim|Karim et Rose|@un
Zoé et Malo courent. Il tombe dans l’herbe.|? Qui tombe ?|Malo|Zoé|Zoé et Malo|@un
Mamie appelle Lucas. Il descend l’escalier.|? Qui descend l’escalier ?|Lucas|Mamie|Mamie et Lucas|@un
Tom regarde Jade et Lina. Elles font la roue.|? Qui fait la roue ?|Jade et Lina|Tom|Jade|@des
Hugo et Adam attendent Inès. Ils sont en avance.|? Qui est en avance ?|Hugo et Adam|Inès|Adam|@des
Awa écoute Noé et Paul. Ils chantent très bien.|? Qui chante ?|Noé et Paul|Awa|Paul|@des
Rose et Lou suivent Jules. Elles ont des bottes.|? Qui a des bottes ?|Rose et Lou|Jules|Lou|@des
Papa parle à Eva et Zoé. Elles rient aux éclats.|? Qui rit ?|Eva et Zoé|Papa|Eva|@des`);
add('G2-714', 'indice', { cols: 2 }, `
Paul ouvre son parapluie et saute par-dessus une flaque.|? Quel temps fait-il ?|Il pleut.|Il neige.|Il fait très chaud.
Lina souffle sept bougies. Tout le monde applaudit.|? Que se passe-t-il ?|C’est son anniversaire.|Il n’y a plus de lumière.|Elle est malade.
Le docteur sourit : « Ouvre grand la bouche ! »|? Où est l’enfant ?|chez le médecin|à la piscine|à la boulangerie
Papa parle tout bas. Il marche sur la pointe des pieds devant la chambre.|? Pourquoi ?|Le bébé dort.|Il a mal aux pieds.|Il a perdu ses clés.
Hugo ferme sa valise. Il vérifie son billet et regarde l’heure.|? Que va faire Hugo ?|partir en voyage|aller se coucher|faire un gâteau
Le chien a de la terre sur le museau. Il y a un grand trou dans la pelouse.|? Qui a creusé le trou ?|le chien|le jardinier|une taupe
Zoé met ses gants et enfonce une carotte au milieu de la boule blanche.|? Que fait Zoé ?|un bonhomme de neige|une soupe|un bouquet
Tout le monde se tait. Le rideau rouge s’ouvre.|? Où sommes-nous ?|au théâtre|à la gare|à la plage
Noé a les cheveux mouillés. Son maillot sèche sur la chaise.|? D’où vient Noé ?|de la piscine|du cinéma|du marché
L’assiette du chat est vide. Il se lèche les moustaches.|? Qu’a fait le chat ?|Il a mangé.|Il a dormi.|Il a perdu sa balle.`);
add('G2-712', 'mot', { cols: 2, col: 1 }, `
Ce vieux pont est infranchissable : le camion fait demi-tour.|? Infranchissable veut dire :|que l’on ne peut pas passer|que l’on trouve très joli|que l’on vient de peindre|@f
Le vent d’hiver est glacial. Léa remonte son écharpe.|? Glacial veut dire :|très froid|très doux|très sucré|@f
La jument a un poulain. Le petit tient à peine debout.|? Un poulain est :|un bébé cheval|une jeune poule|un vieux cheval|@c
Papi raccommode ma chaussette : il coud le trou avec du fil.|? Raccommoder veut dire :|réparer|laver|jeter|@c
Le chemin est boueux. Nos bottes collent à la terre.|? Boueux veut dire :|plein de boue|plein de bruit|plein de cailloux|@f
Le bébé somnole : ses yeux se ferment tout doucement.|? Somnoler veut dire :|dormir à moitié|crier très fort|manger un peu|@c
Le chat est craintif. Il se cache dès qu’on approche.|? Craintif veut dire :|qui a vite peur|qui a très faim|qui court vite|@c
Le navire regagne le port avant la nuit.|? Un navire est :|un grand bateau|un gros nuage|un marin|@c
La maîtresse agrandit la photo. On voit enfin les visages !|? Agrandir veut dire :|rendre plus grand|rendre plus sombre|rendre à quelqu’un|@f
Ce sirop est imbuvable. Tom repose son verre.|? Imbuvable veut dire :|très mauvais à boire|très bon à boire|tout chaud|@f`);
/* ---------------- 4. Les classes de mots */
const NVA = ['nom', 'verbe', 'adjectif'];
add('G2-275', 'nva', { cols: 3, order: NVA }, `
une <chaise>|nom|verbe|adjectif|@n
le <jardin>|nom|verbe|adjectif|@n
ma <trousse>|nom|verbe|adjectif|@n
un <nuage>|nom|verbe|adjectif|@n
Je vais <dessiner>.|verbe|nom|adjectif|@v
Il faut <ranger>.|verbe|nom|adjectif|@v
Tu peux <parler>.|verbe|nom|adjectif|@v
Elle veut <courir>.|verbe|nom|adjectif|@v
une <grande> tour|adjectif|nom|verbe|@a
un pull <jaune>|adjectif|nom|verbe|@a
une fille <curieuse>|adjectif|nom|verbe|@a
un <petit> bruit|adjectif|nom|verbe|@a`);
add('G2-726', 'np', { cols: 2, col: 1 }, `
|Nous visitons Lille.|Nous visitons lille.|Nous Visitons Lille.
|La Loire est un fleuve.|La loire est un fleuve.|La Loire est un Fleuve.
|Mon chien s’appelle Filou.|Mon chien s’appelle filou.|Mon Chien s’appelle Filou.
|Ce soir, Zoé part à Nice.|Ce Soir, Zoé part à Nice.|Ce soir, zoé part à Nice.
|Lundi, Karim a judo.|Lundi, karim a judo.|Lundi, Karim a Judo.
|Mamie habite en Bretagne.|Mamie habite en bretagne.|Mamie Habite en Bretagne.
|Le frère de Lina vit à Rome.|Le frère de lina vit à Rome.|Le Frère de Lina vit à Rome.
|Les Alpes sont enneigées.|Les alpes sont enneigées.|Les Alpes sont Enneigées.
|Tom aime le lait.|tom aime le lait.|Tom aime le Lait.
|La Seine traverse Paris.|La seine traverse Paris.|La Seine traverse paris.`);
add('G2-639', 'det', { cols: 2 }, `
Noé met _ chaussures.|ses|son|sa|@m
Tu as perdu _ gomme.|ta|ton|tes|@m
_ arbre est très haut.|Cet|Cette|Ces|@s
_ fleur sent bon.|Cette|Cet|Ces|@s
J’ai _ billes.|trois|une|la|@p
Je range _ cahier.|mon|ma|mes|@m
_ enfants jouent.|Ces|Cet|Cette|@p
Elle porte _ lunettes.|des|une|un|@p
Voici _ école.|mon|ma|mes|@m
_ oiseaux chantent.|Les|L’|Un|@p
Il ouvre _ porte.|la|le|les|@s
Papa coupe _ tomates.|deux|une|la|@p`);
add('G2-354', 'poss', { cols: 2 }, `
Léa a un vélo.|? C’est … vélo.|son|sa|leur|@1
Tom a une montre.|? C’est … montre.|sa|son|leur|@1
Nina et Hugo ont un chat.|? C’est … chat.|leur|son|sa|@2
Jules et Léo ont une cabane.|? C’est … cabane.|leur|sa|son|@2
Awa a un tambour.|? C’est … tambour.|son|sa|leur|@1
Malo a une trousse.|? C’est … trousse.|sa|son|leur|@1
Zoé et Rose ont un secret.|? C’est … secret.|leur|son|sa|@2
Jade a un ballon.|? C’est … ballon.|son|sa|leur|@1
Paul et Lou ont une tortue.|? C’est … tortue.|leur|sa|son|@2
Hugo a une guitare.|? C’est … guitare.|sa|son|leur|@1`);
/* ---------------- 5. Le verbe au présent */
add('G2-336', 'ea', { cols: 2 }, `
Il _ en retard.|est|es|ai|@e
Tu _ en avance.|es|est|ai|@e
Nous _ à la mer.|sommes|sont|avons|@e
Vous _ gentils.|êtes|avez|sommes|@e
Les murs _ blancs.|sont|ont|est|@e
Papi _ content.|est|es|et|@e
Il _ sept ans.|a|as|est|@a
Tu _ de la chance.|as|a|es|@a
Nous _ faim.|avons|sommes|avez|@a
Vous _ un chien.|avez|êtes|avons|@a
Mes amis _ froid.|ont|sont|a|@a
Lina _ une idée.|a|as|à|@a`);
add('G2-337', 'term', { cols: 3 }, `
Tu _ bien.|chantes|chante|chantent|@tu
Tu _ la porte.|fermes|ferme|fermez|@tu
Tu _ ta sœur.|aides|aide|aident|@tu
Tu _ ton sac.|portes|porte|portent|@tu
Tu _ souvent.|dessines|dessine|dessinent|@tu
Nous _ ici.|jouons|jouent|joue|@nv
Nous _ un pont.|dessinons|dessinent|dessine|@nv
Vous _ trop fort.|parlez|parles|parlent|@nv
Vous _ la soupe.|goûtez|goûtes|goûtent|@nv
Je _ des timbres.|colle|colles|collent|@je
Je _ la lune.|regarde|regardes|regardent|@je
Léo _ un seau.|porte|portes|portent|@je
Rose _ le sol.|lave|laves|lavent|@je
Elles _ au loup.|jouent|joue|joues|@ils
Ils _ la rue.|traversent|traverse|traverses|@ils
Elles _ du pain.|coupent|coupe|coupes|@ils
Ils _ trop tard.|arrivent|arrive|arrives|@ils
Elles _ fort.|soufflent|souffle|souffles|@ils`);
add('G3-661', 'sujet', { cols: 2, col: 1 }, `
Ce soir, un chat dort dehors.|un chat|Ce soir|dort dehors|@d
Au printemps, les cigognes reviennent.|les cigognes|Au printemps|reviennent|@d
Dans la cour, deux filles sautent.|deux filles|Dans la cour|sautent|@d
Tous les matins, ma tante court.|ma tante|Tous les matins|court|@d
Sur la mare, un canard nage.|un canard|Sur la mare|nage|@d
Mon grand frère répare son vélo.|Mon grand frère|répare|son vélo|@p
Les élèves de CE1 plantent un arbre.|Les élèves de CE1|plantent|un arbre|@p
La vieille horloge sonne midi.|La vieille horloge|sonne|midi|@p
Le petit train monte la colline.|Le petit train|monte|la colline|@p
Une énorme vague renverse le château.|Une énorme vague|renverse|le château|@p`);
add('G2-056', 'nt', { cols: 2 }, `
Les vagues _ sur le sable.|roulent|roule|roules|@p
Mes voisins _ des tomates.|plantent|plante|plantes|@p
Les feuilles _ sur l’herbe.|tombent|tombe|tombes|@p
Deux ânes _ dans le pré.|marchent|marche|marches|@p
Les cloches _ très tôt.|sonnent|sonne|sonnes|@p
Le bateau _ le port.|quitte|quittent|quittes|@s
La maîtresse _ une histoire.|raconte|racontent|racontes|@s
Mon oncle _ du piano.|joue|jouent|joues|@s
La neige _ les toits.|décore|décorent|décores|@s
Le clown _ la salle.|amuse|amusent|amuses|@s`);
/* ---------------- 6. Majuscules cursives et copie */
add('G2-384', 'cursif', { cols: 3 }, `
~Léa|Léa|Zéa|Séa
~Hugo|Hugo|Mugo|Kugo
~Inès|Inès|Jnès|Tnès
~Fanny|Fanny|Tanny|Janny
~Sami|Sami|Lami|Gami
~Gaël|Gaël|Saël|Caël
~Malo|Malo|Nalo|Halo
~Paul|Paul|Raul|Baul
~Tom|Tom|Fom|Jom
~Rose|Rose|Pose|Bose
~Nina|Nina|Mina|Hina
~Jules|Jules|Iules|Fules`);
add('G2-642', 'copie', { cols: 2, col: 1 }, `
Les petits lapins sautent dans l’herbe.|Les petits lapins sautent dans l’herbe.|Les petit lapins sautent dans l’herbe.|Les petits lapins saute dans l’herbe.
Mon frère a rangé toutes ses billes.|Mon frère a rangé toutes ses billes.|Mon frère a rangé toute ses billes.|Mon frére a rangé toutes ses billes.
La nuit, les étoiles brillent.|La nuit, les étoiles brillent.|La nuit les étoiles brillent.|La nuit, les étoiles brille.
Il fait froid, je mets mon bonnet.|Il fait froid, je mets mon bonnet.|Il fait froit, je mets mon bonnet.|Il fait froid, je mets mon bonet.
Le renard traverse le grand champ.|Le renard traverse le grand champ.|Le renard traverse le gran champ.|Le renard travèrse le grand champ.
Nous mangeons des crêpes au sucre.|Nous mangeons des crêpes au sucre.|Nous mangons des crêpes au sucre.|Nous mangeons des crèpes au sucre.
Ma tante habite près de la forêt.|Ma tante habite près de la forêt.|Ma tante abite près de la forêt.|Ma tante habite prés de la forêt.
Les oiseaux chantent très tôt.|Les oiseaux chantent très tôt.|Les oiseaus chantent très tôt.|Les oiseaux chantent très tot.
Le vieux chat dort toujours là.|Le vieux chat dort toujours là.|Le vieu chat dort toujours là.|Le vieux chat dort toujour là.
Les vagues sont hautes et bleues.|Les vagues sont hautes et bleues.|Les vagues sont haute et bleues.|Les vagues son hautes et bleues.`);
add('G2-919', 'page', { cols: 2, col: 1 }, `
Mardi 3 mars / Le vent emporte mon chapeau.|? Que manque-t-il à cette copie ?|le titre|la date|le point|@m
La fusée / Elle monte très haut dans le ciel.|? Que manque-t-il à cette copie ?|la date|le titre|la majuscule|@m
Lundi 12 mai / Mon jardin / les fleurs sont jaunes.|? Que manque-t-il à cette copie ?|une majuscule|le titre|la date|@m
Jeudi 7 juin / Le lac / Un cygne nage sur l’eau|? Que manque-t-il à cette copie ?|le point|la date|le titre|@m
Vendredi 2 avril / Il pleut sur la ville.|? Que manque-t-il à cette copie ?|le titre|le point|la date|@m
Je recopie un texte sur une page neuve.|? Qu’est-ce que j’écris en premier ?|la date|le titre|la dernière phrase|@o
La date est écrite sur ma page.|? Qu’est-ce que j’écris ensuite ?|le titre|la signature|le numéro de la page|@o
Je commence la première ligne du texte.|? Que faut-il laisser au début ?|un petit espace|une page blanche|un dessin|@o
J’ai fini de recopier mon texte.|? Que dois-je faire maintenant ?|relire avec le modèle|effacer la date|écrire plus gros|@o
Je copie une phrase un peu longue.|? Comment faut-il faire ?|copier par groupes de mots|copier lettre par lettre|copier sans regarder le modèle|@o`);
/* ---------------- 7. Le groupe nominal */
add('G2-057', 'fem', { cols: 2, col: 1 }, `
un voisin poli|une voisine polie|une voisine poli|une voisin polie
un petit cousin|une petite cousine|une petit cousine|une petite cousin
un client pressé|une cliente pressée|une cliente pressé|une client pressée
un grand ami|une grande amie|une grand amie|une grande ami
un ours blanc|une ourse blanche|une ourse blanc|une ours blanche
un marchand bavard|une marchande bavarde|une marchande bavard|une marchand bavarde
un lapin gris|une lapine grise|une lapine gris|une lapin grise
un élève absent|une élève absente|une élève absent|un élève absente
un renard rusé|une renarde rusée|une renarde rusé|une renard rusée
un géant content|une géante contente|une géante content|une géant contente`);
add('G2-057', 'chaine', { cols: 2, col: 1 }, `
la petite poule|les petites poules|les petite poules|les petites poule
un crayon pointu|des crayons pointus|des crayons pointu|des crayon pointus
ma robe verte|mes robes vertes|mes robe vertes|mes robes verte
le grand arbre|les grands arbres|les grand arbres|les grands arbre
ce chat noir|ces chats noirs|ces chats noir|ces chat noirs
une fleur bleue|des fleurs bleues|des fleur bleues|des fleurs bleue
son livre rouge|ses livres rouges|ses livres rouge|ses livre rouges
une amie patiente|des amies patientes|des amies patiente|des amie patientes
ton gant troué|tes gants troués|tes gant troués|tes gants troué
la jolie maison|les jolies maisons|les jolie maisons|les jolies maison`);
add('G2-328', 'x', { cols: 3 }, `
un gâteau / des …|gâteaux|gâteaus|gâteau|@eau
un oiseau / des …|oiseaux|oiseaus|oiseau|@eau
un manteau / des …|manteaux|manteaus|manteau|@eau
un drapeau / des …|drapeaux|drapeaus|drapeau|@eau
un chapeau / des …|chapeaux|chapeaus|chapeau|@eau
un cheval / des …|chevaux|chevals|cheval|@al
un journal / des …|journaux|journals|journal|@al
un animal / des …|animaux|animals|animal|@al
un hôpital / des …|hôpitaux|hôpitals|hôpital|@al
un métal / des …|métaux|métals|métal|@al
un bijou / des …|bijoux|bijous|bijou|@ou
un genou / des …|genoux|genous|genou|@ou
un caillou / des …|cailloux|caillous|caillou|@ou
un clou / des …|clous|cloux|clou|@ou
un trou / des …|trous|troux|trou|@ou`);
add('G2-643', 'muet', { cols: 3 }, `
un cha_|t|d|s
un renar_|d|t|s
un géan_|t|d|s
un gran_ mur|d|t|s
un peti_ pois|t|d|s
le bor_|d|t|p
un tapi_|s|t|x
un galo_|p|t|d
un regar_|d|t|s
un trico_|t|d|p
un gro_ ballon|s|t|d
un chan_ gai|t|d|p`);
/* ---------------- 8. Familles de mots */
add('G2-375', 'famille', { cols: 3 }, `
dent|dentiste|dedans|danser
terre|terrier|terrible|terminer
fleur|fleuriste|flotter|fleuve
jour|journée|jouer|joue
lait|laitier|laisser|laine
grand|grandir|grain|gronder
chant|chanteur|chantier|chance
saut|sauter|sauce|saucisson
vent|venteux|vente|ventre
gourmand|gourmandise|gourde|gomme
jardin|jardinier|jaune|jambe
rond|arrondir|ronfler|rongeur`);
add('G2-316', 'suff', { cols: 2 }, `
une petite maison|une maisonnette|un maisonnier|une maisonnerie|@p
une petite fille|une fillette|un fillier|une fillerie|@p
une petite tarte|une tartelette|un tartier|une tarterie|@p
une petite cloche|une clochette|un clochier|une clocherie|@p
une petite boucle|une bouclette|un bouclier|une bouclerie|@p
la personne qui soigne les dents|un dentiste|un dentier|une dentelle|@m
la personne qui cultive le jardin|un jardinier|un jardinage|un jardinet|@m
la personne qui vend des fleurs|un fleuriste|un fleuron|une fleurette|@m
l’arbre qui donne des pommes|un pommier|une pommette|une pommade|@m
l’arbre qui donne des cerises|un cerisier|une cerisette|une ceriseraie|@m`);
add('G2-320', 'contr', { cols: 3 }, `
attendu|inattendu|malattendu|déattendu|@q
visible|invisible|malvisible|dévisible|@q
utile|inutile|malutile|déutile|@q
connu|inconnu|déconnu|reconnu|@q
possible|impossible|inpossible|dépossible|@i
prudent|imprudent|inprudent|déprudent|@i
poli|impoli|inpoli|dépoli|@i
heureux|malheureux|inheureux|déheureux|@i
honnête|malhonnête|inhonnête|déhonnête|@i
coller|décoller|malcoller|incoller|@v
plier|déplier|malplier|inplier|@v
boutonner|déboutonner|malboutonner|inboutonner|@v
coiffer|décoiffer|malcoiffer|incoiffer|@v`);
add('G2-376', 're', { cols: 2 }, `
lire encore une fois|relire|prélire|surlire|@re
coller encore une fois|recoller|précoller|surcoller|@re
planter encore une fois|replanter|préplanter|surplanter|@re
compter encore une fois|recompter|précompter|surcompter|@re
chauffer le four avant de cuire|préchauffer|surchauffer|réchauffer|@pre
laver le linge avant le vrai lavage|prélaver|relaver|surlaver|@pre
mettre trop de choses dans un sac|surcharger|recharger|précharger|@sur
donner un nom de plus à un ami|surnommer|renommer|prénommer|@sur
coudre encore une fois|recoudre|précoudre|surcoudre|@re
former une ligne encore une fois|reformer|préformer|surformer|@re`);
/* ---------------- 9. Écrire à partir d'images */
add('G2-378', 'suite', { cols: 2, col: 1 }, `
D’abord, je prends du pain. Ensuite, j’étale la confiture.|? Quelle phrase vient à la fin ?|Enfin, je mange ma tartine.|Enfin, j’ouvre la confiture.|Enfin, je coupe le pain.
D’abord, on creuse un trou. Ensuite, on pose la graine.|? Quelle phrase vient à la fin ?|Enfin, on rebouche le trou.|Enfin, on choisit la graine.|Enfin, on prend la pelle.
D’abord, Tom mouille ses mains. Ensuite, il prend du savon.|? Quelle phrase vient à la fin ?|Enfin, il rince ses mains.|Enfin, il ouvre le robinet.|Enfin, il salit ses mains.
D’abord, Léa cherche un livre. Ensuite, elle s’assoit.|? Quelle phrase vient à la fin ?|Enfin, elle commence à lire.|Enfin, elle entre dans la bibliothèque.|Enfin, elle va au rayon.
D’abord, Papi ouvre le pot. Ensuite, il peint la porte.|? Quelle phrase vient à la fin ?|Enfin, il lave son pinceau.|Enfin, il achète la peinture.|Enfin, il choisit la couleur.
D’abord, on lit la règle. Ensuite, on lance le dé.|? Quelle phrase vient à la fin ?|Enfin, on avance le pion.|Enfin, on ouvre la boîte.|Enfin, on cherche le dé.
D’abord, Awa plie la feuille. Ensuite, elle dessine les ailes.|? Quelle phrase vient à la fin ?|Enfin, elle lance son avion.|Enfin, elle prend la feuille.|Enfin, elle cherche son crayon.
D’abord, il fait nuit. Ensuite, le ciel devient rose.|? Quelle phrase vient à la fin ?|Enfin, le soleil se lève.|Enfin, la nuit tombe.|Enfin, les étoiles arrivent.`);
add('G1-594', 'lien', { cols: 2 }, `
Il pleut, _ nous sortons quand même.|mais|parce que|ou|@m
Ce gâteau est laid, _ tout le monde l’aime.|mais|parce que|ou|@m
Hugo est petit, _ ses pieds sont grands.|mais|parce que|ou|@m
Le chemin est long, _ nous arrivons à l’heure.|mais|parce que|ou|@m
Léa pleure _ son genou saigne.|parce que|mais|ou|@p
On se tait _ le bébé dort.|parce que|mais|ou|@p
Je mets un pull _ la nuit est froide.|parce que|mais|ou|@p
Papa rit _ le clown est tombé.|parce que|mais|ou|@p`);
add('G2-734', 'car', { cols: 2 }, `
Lina partage toujours son goûter avec les autres.|? Comment est Lina ?|généreuse|peureuse|bavarde
Hugo sursaute au moindre bruit et se cache.|? Comment est Hugo ?|peureux|généreux|drôle
Mamie raconte des blagues et tout le monde rit.|? Comment est Mamie ?|drôle|timide|sévère
Awa plonge pour sauver le petit chien.|? Comment est Awa ?|courageuse|paresseuse|bavarde
Le roi compte ses pièces et n’en donne jamais.|? Comment est le roi ?|avare|généreux|timide
Paul rougit quand on lui parle et regarde ses pieds.|? Comment est Paul ?|timide|bavard|méchant
Rose parle du matin au soir, même en dormant !|? Comment est Rose ?|bavarde|timide|triste
Le chat reste couché toute la journée.|? Comment est le chat ?|paresseux|courageux|curieux
Zoé ouvre tous les tiroirs et pose cent questions.|? Comment est Zoé ?|curieuse|paresseuse|avare
Le géant attend son tour pendant une heure sans se plaindre.|? Comment est le géant ?|patient|bavard|peureux`);
/* ---------------- 10. Hier, demain */
add('G3-261', 'temps', { cols: 3, order: ['passé', 'présent', 'futur'] }, `
Nous danserons.|futur|passé|présent|@f
Tu chanteras.|futur|passé|présent|@f
Ils joueront.|futur|passé|présent|@f
Elle sera là.|futur|passé|présent|@f
Je marchais.|passé|présent|futur|@p
Il avait froid.|passé|présent|futur|@p
Vous parliez.|passé|présent|futur|@p
Elles étaient là.|passé|présent|futur|@p
Nous dessinons.|présent|passé|futur|@n
Tu as faim.|présent|passé|futur|@n
Il porte un sac.|présent|passé|futur|@n
Vous êtes prêts.|présent|passé|futur|@n`);
add('G2-059', 'imp', { cols: 2 }, `
Autrefois, nous _ au cerceau.|jouions|jouons|jouaient|@n
Autrefois, vous _ à pied.|marchiez|marchez|marchaient|@n
Autrefois, on _ avec une plume.|copiait|copiaient|copie|@s
Autrefois, les gens _ peu.|voyageaient|voyageait|voyagent|@s
Autrefois, je _ sur le banc.|dessinais|dessinait|dessine|@s
Autrefois, tu _ tôt.|dînais|dînait|dînes|@s
Autrefois, nous _ du blé.|portions|portons|portaient|@n
Autrefois, vous _ dans la cour.|chantiez|chantez|chantaient|@n
Autrefois, Papi _ dans une ferme.|travaillait|travaillaient|travaille|@s
Autrefois, les enfants _ l’eau.|cherchaient|cherchait|cherchent|@s`);
add('G2-059', 'fut', { cols: 2 }, `
Demain, je _ mon sac.|préparerai|préparais|prépare|@s
Demain, tu _ avec nous.|mangeras|mangeais|manges|@s
Demain, nous _ le musée.|visiterons|visitons|visitions|@p
Demain, vous _ la salle.|décorerez|décorez|décoriez|@p
Demain, les filles _ un but.|marqueront|marquent|marquaient|@p
Demain, Tom _ sa tante.|aidera|aidait|aide|@s
Demain, nous _ au ballon.|jouerons|jouons|jouions|@p
Demain, je _ mon vélo.|laverai|lavais|lave|@s
Demain, elles _ leur tante.|aideront|aidaient|aident|@p
Demain, tu _ le gâteau.|couperas|coupes|coupais|@s`);
add('G2-060', 'impfut', { cols: 2, col: 1 }, `
Je colle une image.|? Avec « Demain », on écrit :|Demain, je collerai une image.|Demain, je collais une image.|Demain, je collera une image.|@f
Tu portes un seau.|? Avec « Avant », on écrit :|Avant, tu portais un seau.|Avant, tu porteras un seau.|Avant, tu portait un seau.|@i
Il a un chien.|? Avec « Avant », on écrit :|Avant, il avait un chien.|Avant, il aura un chien.|Avant, il avais un chien.|@i
Nous sommes au parc.|? Avec « Demain », on écrit :|Demain, nous serons au parc.|Demain, nous étions au parc.|Demain, nous seront au parc.|@f
Vous jouez aux billes.|? Avec « Avant », on écrit :|Avant, vous jouiez aux billes.|Avant, vous jouerez aux billes.|Avant, vous jouier aux billes.|@i
Elles chantent à la fête.|? Avec « Demain », on écrit :|Demain, elles chanteront à la fête.|Demain, elles chantaient à la fête.|Demain, elles chanterons à la fête.|@f
Tu as un vélo.|? Avec « Demain », on écrit :|Demain, tu auras un vélo.|Demain, tu avais un vélo.|Demain, tu aura un vélo.|@f
Je suis dans la cour.|? Avec « Avant », on écrit :|Avant, j’étais dans la cour.|Avant, je serai dans la cour.|Avant, j’était dans la cour.|@i`);
/* ---------------- 11. Lire un documentaire */
add('G2-887', 'doc', { cols: 2, order: ['une histoire', 'un documentaire'] }, `
La baleine bleue est le plus grand animal du monde. Elle mange de petites crevettes.|un documentaire|une histoire|@d
Baleinette a perdu sa bouée. « Tant pis, dit-elle, je vais flotter sur le dos ! »|une histoire|un documentaire|@h
Le loup vit en groupe : la meute. Il marche longtemps pour trouver à manger.|un documentaire|une histoire|@d
Un matin, le loup ouvre un restaurant. Son premier client est un cochon.|une histoire|un documentaire|@h
Les abeilles fabriquent le miel avec le nectar des fleurs.|un documentaire|une histoire|@d
« J’en ai assez du miel ! » dit la petite abeille. Elle part goûter les frites.|une histoire|un documentaire|@h
La tortue pond ses œufs dans la terre. Les petits naissent sans aide.|un documentaire|une histoire|@d
La tortue Lola achète des patins à roulettes. Tout le quartier l’applaudit.|une histoire|un documentaire|@h
L’hiver, la marmotte dort dans son terrier pendant des mois.|un documentaire|une histoire|@d
Marmotte a mis son réveil. Zut, il sonne en janvier ! « Déjà ? » dit-elle.|une histoire|un documentaire|@h`);
add('G2-660', 'titre', { cols: 2, col: 1 }, `
Il a des ailes larges et un bec crochu. Ses plumes sont brunes.|? Quel est le titre de cette partie ?|À quoi il ressemble|Ce qu’il mange|Où il vit|@r
Il attrape des poissons, des grenouilles et parfois des souris.|? Quel est le titre de cette partie ?|Ce qu’il mange|À quoi il ressemble|Où il vit|@m
Il fait son nid en haut des falaises, loin des promeneurs.|? Quel est le titre de cette partie ?|Où il vit|Ce qu’il mange|À quoi il ressemble|@v
Son pelage est roux et sa queue finit par du blanc.|? Quel est le titre de cette partie ?|À quoi il ressemble|Où il vit|Ce qu’il mange|@r
Il creuse un terrier au bord du bois ou au fond d’un jardin.|? Quel est le titre de cette partie ?|Où il vit|À quoi il ressemble|Ce qu’il mange|@v
Il avale des feuilles, de l’herbe et des fruits tombés.|? Quel est le titre de cette partie ?|Ce qu’il mange|Où il vit|À quoi il ressemble|@m
Tu cherches combien d’œufs pond la tortue.|? Quelle partie vas-tu lire ?|La naissance des petits|Son repas|Sa carapace|@c
Tu cherches si la chouette mange des souris.|? Quelle partie vas-tu lire ?|Son repas|Ses plumes|Son nid|@c
Tu cherches où le hérisson dort l’hiver.|? Quelle partie vas-tu lire ?|Son abri|Son repas|Ses petits|@c
Tu cherches si le renard a de longues oreilles.|? Quelle partie vas-tu lire ?|Sa tête|Son terrier|Ses petits|@c`);
add('G2-343', 'animal', { cols: 2 }, `
Je suis un oiseau. Je ne sais pas voler. Je nage très bien dans l’eau froide.|? Qui suis-je ?|le manchot|la mouette|le phoque
Je suis un insecte. J’ai des ailes rouges à points noirs. Je mange des pucerons.|? Qui suis-je ?|la coccinelle|le papillon|la fourmi
Je suis un mammifère. Je porte mon petit dans une poche. Je saute très loin.|? Qui suis-je ?|le kangourou|le lapin|la grenouille
Je n’ai pas de pattes. Mon corps est mou. Je porte ma maison sur le dos.|? Qui suis-je ?|l’escargot|la tortue|le serpent
Je vole la nuit. Je suis un mammifère. Je dors la tête en bas.|? Qui suis-je ?|la chauve-souris|le hibou|le renard
Je vis dans la mer. J’ai huit bras. Je n’ai pas d’os.|? Qui suis-je ?|la pieuvre|le dauphin|le crabe
Je suis un oiseau. Je vis à la ferme. Je chante au lever du jour.|? Qui suis-je ?|le coq|le canard|le mouton
J’ai quatre pattes. Je donne de la laine. Mon petit est l’agneau.|? Qui suis-je ?|le mouton|la chèvre|la vache
Je vis dans la savane. Mon cou est très long. Je mange les feuilles des arbres.|? Qui suis-je ?|la girafe|le zèbre|le lion
Je construis des barrages. Ma queue est plate. Je ronge le bois.|? Qui suis-je ?|le castor|la loutre|la souris`);
add('G2-740', 'etape', { cols: 2, col: 1 }, `
Plier la feuille en deux. / _ / Ouvrir la feuille : voici un cœur !|? Quelle étape manque au milieu ?|Découper la moitié d’un cœur.|Accrocher le cœur au mur.|Prendre une feuille.
Remplir le pot de terre. / _ / Reboucher le trou.|? Quelle étape manque au milieu ?|Poser la graine dans un trou.|Cueillir la fleur.|Acheter un pot.
Laver la pomme. / _ / Mettre les morceaux dans le bol.|? Quelle étape manque au milieu ?|Couper la pomme en morceaux.|Manger la salade.|Choisir une pomme.
Souffler dans le ballon. / _ / Attacher une ficelle au nœud.|? Quelle étape manque au milieu ?|Faire un nœud.|Lâcher le ballon.|Sortir le ballon du sachet.
Dessiner un masque. / _ / Passer l’élastique dans les trous.|? Quelle étape manque au milieu ?|Le découper et le trouer.|Mettre le masque.|Chercher une feuille.
Distribuer les cartes. / _ / Ramasser les deux cartes pareilles.|? Quelle étape manque au milieu ?|Retourner deux cartes.|Ranger le jeu.|Ouvrir la boîte.
Mouiller la feuille. / _ / Laisser sécher la peinture.|? Quelle étape manque au milieu ?|Peindre sur la feuille.|Encadrer le tableau.|Remplir le verre d’eau.
Verser l’eau dans la carafe. / _ / Remuer et servir.|? Quelle étape manque au milieu ?|Ajouter le sirop.|Boire le sirop.|Laver les verres sales.`);
/* ---------------- 12. Le sens des mots */
add('G2-358', 'syn', { cols: 3 }, `
content|joyeux|triste|calme
commencer|débuter|finir|attendre
un bruit|un son|un silence|un mot
peureux|craintif|courageux|curieux
casser|briser|réparer|coller
aider|secourir|gêner|partir
drôle|amusant|ennuyeux|sérieux
regarder|observer|écouter|cacher
un chemin|un sentier|un champ|une maison
parler|discuter|se taire|écrire
fatigué|épuisé|reposé|réveillé
gentil|aimable|méchant|grand`);
add('G3-442', 'gen', { cols: 2 }, `
la rose, la tulipe, le muguet|des fleurs|des arbres|des légumes|@g
le marteau, la scie, la pince|des outils|des bijoux|des meubles|@g
la table, l’armoire, le lit|des meubles|des outils|des vêtements|@g
le pull, la jupe, le manteau|des vêtements|des meubles|des bijoux|@g
le train, le vélo, le camion|des véhicules|des meubles|des animaux|@g
la fourmi, la mouche, l’abeille|des insectes|des oiseaux|des poissons|@g
la carotte, le navet, le poireau|des légumes|des fruits|des fleurs|@g
le merle, le pigeon, la mouette|des oiseaux|des insectes|des poissons|@g
la poire, le raisin, la cerise|des fruits|des légumes|des fleurs|@g
la flûte, le tambour, le piano|des instruments de musique|des outils|des jeux|@g`);
add('G3-772', 'dico', { cols: 2 }, `
lapin – … – livre|? Quel mot va entre les deux ?|lettre|lune|lac|@b
bateau – … – bonnet|? Quel mot va entre les deux ?|billet|bague|bulle|@b
canard – … – cube|? Quel mot va entre les deux ?|citron|café|cygne|@b
fée – … – fusée|? Quel mot va entre les deux ?|forêt|farine|dragon|@b
maison – … – mouton|? Quel mot va entre les deux ?|merle|machine|mur|@b
pain – … – poule|? Quel mot va entre les deux ?|pirate|page|puzzle|@b
savon – … – soupe|? Quel mot va entre les deux ?|singe|sac|sucre|@b
tapis – … – tortue|? Quel mot va entre les deux ?|tigre|table|tulipe|@b
« des chevaux » dans le dictionnaire|? Je cherche à :|cheval|chevaux|cheveu|@c
« nous dansons » dans le dictionnaire|? Je cherche à :|danser|dansons|danse|@c
« joyeuse » dans le dictionnaire|? Je cherche à :|joyeux|joie|jouer|@c
« des yeux » dans le dictionnaire|? Je cherche à :|œil|yeux|vieux|@c`);
add('G2-061', 'reg', { cols: 2, col: 1 }, `
Tu parles au maire.|Avez-vous un livre à me prêter ?|T’as pas un bouquin ?|File-moi ton livre !|@a
Tu parles à la directrice.|Bonjour Madame, j’ai mal à la tête.|Salut, j’ai mal au crâne !|Aïe, mon crâne, quoi !|@a
Tu écris à la bibliothécaire.|J’ai beaucoup aimé ce livre.|Ce bouquin est super chouette !|Trop bien, ton bouquin !|@a
Tu parles à la dame de l’accueil, à la mairie.|Pouvez-vous m’aider, s’il vous plaît ?|Hé, aide-moi !|Tu me files un coup de main ?|@a
une bagnole|une voiture|une maison|un vélo|@m
la flotte|l’eau|la plage|le lait|@m
un bouquin|un livre|un bouquet|un cahier|@m
un boulot|un travail|une balle|un gâteau|@m
la trouille|la peur|la joie|la grenouille|@m
rigoler|rire|courir|pleurer|@m`);
/* ---------------- 13. Le passé composé */
add('G2-059', 'pc', { cols: 2 }, `
Hier, j’_ un cerf-volant.|ai fabriqué|ai fabriquer|fabriqué|@s
Hier, tu _ la course.|as gagné|a gagné|as gagner|@s
Hier, Léa _ une chanson.|a inventé|as inventé|a inventer|@s
Hier, nous _ la plage.|avons nettoyé|avons nettoyer|ont nettoyé|@p
Hier, vous _ très tard.|avez dansé|avez danser|avons dansé|@p
Hier, ils _ leur chat.|ont cherché|on cherché|ont chercher|@p
Hier, mon oncle _ du pain.|a acheté|à acheté|a acheter|@s
Hier, les filles _ un but.|ont marqué|ont marquer|a marqué|@p
Hier, nous _ un film.|avons regardé|avez regardé|avons regarder|@p
Hier, tu _ ta trousse.|as oublié|as oublier|a oublié|@s`);
add('G2-059', 'ete', { cols: 2 }, `
Hier, j’_ très patient.|ai été|ai était|ai eu|@e
Hier, tu _ malade.|as été|a été|as eu|@e
Hier, nous _ surpris.|avons été|avons eu|ont été|@e
Hier, la nuit _ longue.|a été|a était|a eu|@e
Hier, elles _ sages.|ont été|ont était|ont eu|@e
Hier, j’_ une bonne idée.|ai eu|ai été|ai u|@a
Hier, tu _ de la chance.|as eu|as été|a eu|@a
Hier, nous _ de la neige.|avons eu|avons été|avez eu|@a
Hier, Tom _ un cadeau.|a eu|a été|a u|@a
Hier, vous _ peur.|avez eu|avez été|avons eu|@a`);
add('G2-060', 'pres', { cols: 2, col: 1 }, `
Tom ferme la fenêtre.|? Avec « Hier », on écrit :|Hier, Tom a fermé la fenêtre.|Hier, Tom a fermer la fenêtre.|Hier, Tom ferme la fenêtre.|@h
Nous plantons un arbre.|? Avec « Hier », on écrit :|Hier, nous avons planté un arbre.|Hier, nous avons planter un arbre.|Hier, nous planté un arbre.|@h
Je dessine un robot.|? Avec « Hier », on écrit :|Hier, j’ai dessiné un robot.|Hier, j’ai dessiner un robot.|Hier, je dessine un robot.|@h
Vous avez un secret.|? Avec « Hier », on écrit :|Hier, vous avez eu un secret.|Hier, vous avez été un secret.|Hier, vous avez un secret.|@h
Elles lavent le chien.|? Avec « Hier », on écrit :|Hier, elles ont lavé le chien.|Hier, elles on lavé le chien.|Hier, elles ont laver le chien.|@h
Tu portes la valise.|? Avec « Hier », on écrit :|Hier, tu as porté la valise.|Hier, tu as porter la valise.|Hier, tu a porté la valise.|@h
Hier, Lina a trouvé une clé.|? Avec « Maintenant », on écrit :|Maintenant, Lina trouve une clé.|Maintenant, Lina a trouve une clé.|Maintenant, Lina trouver une clé.|@m
Hier, tu as chanté fort.|? Avec « Maintenant », on écrit :|Maintenant, tu chantes fort.|Maintenant, tu chante fort.|Maintenant, tu as chantes fort.|@m
Hier, nous avons joué dehors.|? Avec « Maintenant », on écrit :|Maintenant, nous jouons dehors.|Maintenant, nous avons jouons dehors.|Maintenant, nous joué dehors.|@m
Hier, ils ont mangé du riz.|? Avec « Maintenant », on écrit :|Maintenant, ils mangent du riz.|Maintenant, ils mange du riz.|Maintenant, ils ont mangent du riz.|@m`);
/* ---------------- 14. Contes, fables, poésies */
add('G2-666', 'conte', { cols: 2, col: 1 }, `
Quelle phrase peut commencer un conte ?|Il était une fois un roi sans royaume.|Le château est ouvert le dimanche.|Pour faire un roi, prends du carton.|@d
Quelle phrase peut commencer un conte ?|Il y a bien longtemps vivait un ogre.|Le facteur passe à dix heures.|Mélanger la farine et les œufs.|@d
Quelle phrase peut finir un conte ?|Et ils vécurent heureux très longtemps.|Je t’embrasse. À bientôt !|Servir la soupe bien chaude.|@f
Quelle phrase peut finir un conte ?|Depuis ce jour, le dragon garde le village.|Laisser sécher deux heures.|Le dragon de Komodo est un lézard.|@f
Un crapaud devient un prince.|? Qu’est-ce que c’est, dans un conte ?|la magie|le début|le méchant|@p
Un ogre veut manger les enfants.|? Qui est l’ogre, dans ce conte ?|le méchant|le héros|le magicien|@p
Une fillette vide la mer avec un coquillage enchanté.|? Quel est l’objet magique ?|le coquillage|la fillette|la mer|@p
Une sorcière enferme un garçon. Il trouve une ruse et s’échappe.|? Qui est le héros ?|le garçon|la sorcière|la ruse|@p`);
add('G2-674', 'rime', { cols: 2 }, `
Le petit chat blanc / S’endort sur le …|banc|tapis|lit
Un gros nuage gris / Passe sur …|Paris|la mer|le toit
Dans mon grand jardin / Chante un …|lapin|oiseau|merle
Le vent dans la nuit / Joue sans faire de …|bruit|vent|mal
Au bout du chemin / Tourne un vieux …|moulin|château|bateau
La lune se lève / Et je fais un …|rêve|dessin|gâteau
Le bateau s’en va / Il ne reviendra …|pas|plus|jamais
Mon cheval de bois / Galope sur les …|toits|murs|routes
Un escargot coquin / Se promène le …|matin|soir|jeudi
Une étoile est tombée / Dans ma tasse de …|thé|lait|chocolat`);
add('G2-653', 'barre', { cols: 2, col: 1 }, `
|Au bout du chemin, / une vieille porte / grince.|Au bout / du chemin, une vieille / porte grince.|Au / bout du chemin, une / vieille porte grince.
|Le gros chien / de mon voisin / aboie.|Le gros / chien de mon / voisin aboie.|Le / gros chien de / mon voisin aboie.
|Tous les soirs, / Mamie ferme / les volets.|Tous les / soirs, Mamie / ferme les volets.|Tous / les soirs, Mamie ferme les / volets.
|Dans la forêt, / deux écureuils / jouent.|Dans la / forêt, deux / écureuils jouent.|Dans / la forêt, deux écureuils / jouent.
|Ma petite sœur / a perdu / sa première dent.|Ma petite / sœur a / perdu sa première dent.|Ma / petite sœur a perdu sa / première dent.
|Quand il pleut, / les escargots / sortent.|Quand il / pleut, les / escargots sortent.|Quand / il pleut, les escargots / sortent.
|Le train rouge / entre / dans le tunnel.|Le train / rouge entre dans / le tunnel.|Le / train rouge entre dans le / tunnel.
|Sur la plage, / les enfants / ramassent des coquillages.|Sur la / plage, les / enfants ramassent des coquillages.|Sur / la plage, les enfants ramassent / des coquillages.`);
add('G2-930', 'ton', { cols: 2, col: 1 }, `
« Attention, la branche casse ! »|d’une voix forte|tout bas|comme une question|@f
« Au secours, le lait déborde ! »|d’une voix forte|tout bas|comme une question|@f
« Chut… Le bébé vient de s’endormir… »|tout bas|d’une voix forte|comme une question|@b
« Approche… J’ai un secret… »|tout bas|d’une voix forte|comme une question|@b
« Est-ce que tu as vu mes lunettes ? »|comme une question|d’une voix forte|tout bas|@q
« Qui a mangé la dernière crêpe ? »|comme une question|d’une voix forte|tout bas|@q
« Hourra, nous avons gagné ! »|d’une voix forte|tout bas|comme une question|@f
« Ne bouge plus… Regarde ce papillon… »|tout bas|d’une voix forte|comme une question|@b
« Pourquoi le dragon pleure-t-il ? »|comme une question|d’une voix forte|tout bas|@q`);
/* ---------------- 15. Écrire et parler pour quelqu'un */
add('G2-673', 'lettre', { cols: 2, col: 1 }, `
Cher Papi,|? Quelle partie de la lettre est-ce ?|la formule du début|la signature|la formule de la fin|@p
Lyon, le 4 juin|? Quelle partie de la lettre est-ce ?|le lieu et la date|la signature|l’adresse|@p
Je t’embrasse très fort.|? Quelle partie de la lettre est-ce ?|la formule de la fin|la formule du début|le lieu et la date|@p
Hier, j’ai planté des tomates avec Tom.|? Quelle partie de la lettre est-ce ?|le message|la signature|la formule de la fin|@p
Chère Inès, / Viens samedi à ma fête ! / À bientôt, / Malo|? Qui a écrit cette lettre ?|Malo|Inès|Samedi|@q
Cher Hugo, / Ton chat est chez moi. / À demain, / Rose|? Qui va lire cette lettre ?|Hugo|Rose|le chat|@q
Chère Madame Petit, / Merci pour les livres ! / À bientôt, / la classe de CE1|? Qui va lire cette lettre ?|Madame Petit|la classe|le livre|@q
Chère Mamie, / Il a neigé ! / Gros bisous, / Lina|? Qui a écrit cette lettre ?|Lina|Mamie|la neige|@q`);
add('G2-735', 'plan', { cols: 2, col: 1 }, `
Le magicien a perdu sa voix. Il ne peut plus dire ses formules.|? Quelle solution répond au problème ?|Il les écrit sur une ardoise.|Il achète un chapeau vert.|Il aime beaucoup les lapins.|@s
La reine ne trouve plus la clé de sa tour.|? Quelle solution répond au problème ?|Le serrurier en fabrique une autre.|La tour a cent marches.|La reine porte une couronne.|@s
Le petit fantôme a peur du noir.|? Quelle solution répond au problème ?|Une luciole l’accompagne.|Il est tout blanc.|Il habite un vieux château.|@s
Le bateau du capitaine a un trou.|? Quelle solution répond au problème ?|Il le bouche avec du bois.|La mer est très bleue.|Il chante une chanson.|@s
une ourse qui adore la musique|? Quelle partie du plan est-ce ?|le personnage|le lieu|le problème|@p
au fond d’une grotte glacée|? Quelle partie du plan est-ce ?|le lieu|le personnage|la solution|@p
Sa guitare est cassée juste avant la fête.|? Quelle partie du plan est-ce ?|le problème|le lieu|la solution|@p
un cosmonaute très distrait|? Quelle partie du plan est-ce ?|le personnage|le problème|le lieu|@p
dans une ville sous la mer|? Quelle partie du plan est-ce ?|le lieu|la solution|le personnage|@p`);
add('G2-670', 'erreur', { cols: 2, col: 1, order: ['un mot oublié', 'un mot répété', 'une majuscule oubliée', 'un pluriel oublié'] }, `
Tom a mis ses bottes et son.|un mot oublié|un mot répété|une majuscule oubliée|un pluriel oublié|@m
La fée habite dans une petite.|un mot oublié|un mot répété|une majuscule oubliée|un pluriel oublié|@m
Le loup est est parti.|un mot répété|un mot oublié|une majuscule oubliée|un pluriel oublié|@d
Nous avons vu un un renard.|un mot répété|un mot oublié|une majuscule oubliée|un pluriel oublié|@d
le vent souffle très fort.|une majuscule oubliée|un mot oublié|un mot répété|un pluriel oublié|@j
Ce matin, léa a trouvé une plume.|une majuscule oubliée|un mot oublié|un mot répété|un pluriel oublié|@j
J’ai deux chat gris.|un pluriel oublié|un mot oublié|un mot répété|une majuscule oubliée|@s
Papi ramasse les pomme rouges.|un pluriel oublié|un mot oublié|un mot répété|une majuscule oubliée|@s
Nina a trois petit frères.|un pluriel oublié|un mot oublié|un mot répété|une majuscule oubliée|@s
Les nuage cachent la lune.|un pluriel oublié|un mot oublié|un mot répété|une majuscule oubliée|@s
Le dragon garde un.|un mot oublié|un mot répété|une majuscule oubliée|un pluriel oublié|@m
Ma tante a fait une une tarte.|un mot répété|un mot oublié|une majuscule oubliée|un pluriel oublié|@d
Le chien de hugo aboie.|une majuscule oubliée|un mot oublié|un mot répété|un pluriel oublié|@j
`);
/* where the right answer stands (0 = first), for the cards whose drawn place repeated through a whole part */
const PLACE = {
  'un _itron|c': 0,
  'Léa et Hugo lisent. Elle tourne la page.|Léa': 0,
  'Mamie appelle Lucas. Il descend l’escalier.|Lucas': 0,
  'J’ai _ billes.|trois': 0,
  'Les murs _ blancs.|sont': 0,
  'Vous jouez aux billes.|Avant, vous jouiez aux billes.': 0,
  'un marchand bavard|une marchande bavarde': 1,
  'ma robe verte|mes robes vertes': 2,
  'Tu as perdu _ gomme.|ta': 1,
  'Le vent dans la nuit / Joue sans faire de …|bruit': 2,
  'Chère Inès, / Viens samedi à ma fête ! / À bientôt, / Malo|Malo': 0,
  '« Est-ce que tu as vu mes lunettes ? »|comme une question': 1,
  'Mardi 3 mars / Le vent emporte mon chapeau.|le titre': 2,
  'Vendredi 2 avril / Il pleut sur la ville.|le titre': 2,
  'lire encore une fois|relire': 2,
  'Il a un chien.|Avant, il avait un chien.': 0,
  'la trouille|la peur': 1,
  'Hier, Lina a trouvé une clé.|Maintenant, Lina trouve une clé.': 0,
  'Hier, nous avons joué dehors.|Maintenant, nous jouons dehors.': 1,
  '|Le chat de Nina dort.': 1,
  'Le train arrive.|Le train n’arrive pas.': 1,
  'un oi_eau|s': 0,
  'une bro_e à dents|ss': 0,
  'Ce soir, un chat dort dehors.|un chat': 1,
  'Le clown _ la salle.|amuse': 0,
};
for (const k of Object.keys(PLACE)) { const it = D.filter((x) => x.top + '|' + x.opts[0] === k); if (it.length !== 1 || it[0].order) throw new Error('PLACE: ' + k); it[0].place = PLACE[k]; }
/* les tâches d'écriture (grille de l'enseignant): rubrics/fr.json names them */
const WRITE = {
  // lecture à voix haute, écoutée par l’enseignant : deux textes de même longueur (« Titre. Texte. »)
  'G2-654': [['lecture:lune', 'Le hérisson et la lune. Un soir, un petit hérisson voit la lune dans la mare. « Quelle belle galette ! dit-il. Je vais la manger ! » Il pose une patte dans l’eau. Plouf ! La galette se casse en mille morceaux. Le hérisson attend, tout triste. Alors l’eau se calme et la lune revient, bien ronde. « Tu es trop maligne pour moi », dit le hérisson. Il rit, puis il rentre dormir sous les feuilles.'], ['lecture:vent', 'La tortue et le vent. Un matin, une petite tortue rencontre le vent sur le chemin. « Fais la course avec moi ! dit-il. Je gagne toujours ! » La tortue avance une patte. Pfff ! Le vent passe et emporte un chapeau. La tortue continue, tout doucement. Alors le vent se fatigue et s’endort dans un arbre. « Tu cours trop vite pour moi », dit la tortue. Elle sourit, puis elle arrive la première au ruisseau.']],
  'G2-642': [['copie:mer', 'Ce matin, la mer est calme. Un bateau blanc quitte le port.'], ['copie:bois', 'Ce soir, le bois est sombre. Un renard roux longe le chemin.']],
  'G2-278': [['image:chien', 'Regarde l’image. Écris trois phrases.', 'animals/dog'], ['image:lapin', 'Regarde l’image. Écris trois phrases.', 'animals/rabbit']],
  'G2-736': [['recit:cle', 'Personnage : un petit robot. Lieu : dans la forêt. Problème : il a perdu sa clé.'], ['recit:ballon', 'Personnage : une souris. Lieu : à la fête foraine. Problème : son ballon s’envole.']],
};
module.exports = { ITEMS: D, WRITE };
