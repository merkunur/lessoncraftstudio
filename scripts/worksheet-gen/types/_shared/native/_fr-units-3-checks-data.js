/**
 * _fr-units-3-checks-data.js — les cartes des évaluations de français du CE2 (Daily Teaching System, 2026-12-22, fr-units-3).
 * One task a card, one right answer, wrong answers that are the mistakes of a child of eight. Written for these checks: no
 * sentence, text or question of the worksheets is printed here. A card is one line of text:
 *     top | right | wrong | wrong [| @kind]        with q:  top | ? question | right | wrong | wrong [| @kind]
 *   « _ » in the top is the box of what is missing; « / » ends a line of the top; « ~ » before the top: cursive hand.
 * The kind says how hard a card is: form B asks, card for card, the kinds of form A.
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
/* ---------------- 1. Lire plus vite */
add('G2-873', 'long', { cols: 2 }, `
On l’ouvre quand il pleut.|un parapluie|un parapuie|un paralpuie
On y emprunte des livres.|la bibliothèque|la biblothèque|la bilbiothèque
On y lit la date.|un calendrier|un calendier|un calendirer
On y achète des médicaments.|une pharmacie|une pharmcie|une phramacie
Il vole et se pose sans piste.|un hélicoptère|un hélicotère|un hélipoctère
Il mesure la température.|un thermomètre|un thermètre|un themromètre
On le fête une fois par an.|un anniversaire|un anniversare|un annivresaire
Elle tire les wagons du train.|une locomotive|une locotive|une lomocotive
Il avale la poussière du tapis.|un aspirateur|un aspiteur|un asiprateur
On tape un texte sur son clavier.|un ordinateur|un orditeur|un odrinateur
Elle prend des photos.|une photographe|une photogaphe|une photogarphe
Il a une trompe et deux défenses.|un éléphant|un élépant|un éphélant`);
add('G2-872', 'muette', { cols: 3 }, `
un foulard|d|r|l|@f
le galop|p|l|g|@f
un tapis|s|t|p|@f
la croix|x|c|r|@f
un lézard|d|z|l|@f
du sirop|p|s|r|@f
un renard|d|r|a|@f
un abricot|t|b|c|@f
une histoire|h|s|t|@h
une horloge|h|l|g|@h
un hérisson|h|r|s|@h
la hauteur|h|t|r|@h
un hibou|h|b|i|@h
de l’herbe|h|r|b|@h`);
add('G3-051', 'liaison', { cols: 2, col: 1 }, `
|Mes‿amis mangent bien.|Mes amis‿mangent bien.|Mes amis mangent‿bien.|@d
|Un‿ours dort là-bas.|Un ours‿dort là-bas.|Un ours dort‿là-bas.|@d
|Deux‿éléphants boivent là-bas.|Deux éléphants‿boivent là-bas.|Deux éléphants boivent‿là-bas.|@d
|Ses‿oreilles sont rouges.|Ses oreilles‿sont rouges.|Ses oreilles sont‿rouges.|@d
|Trois‿oranges roulent vite.|Trois oranges‿roulent vite.|Trois oranges roulent‿vite.|@d
|Les‿enfants jouent dehors.|Les enfants‿jouent dehors.|Les enfants jouent‿dehors.|@d
|Ils‿ont deux chiens.|Ils ont‿deux chiens.|Ils ont deux‿chiens.|@p
|Nous‿allons nager demain.|Nous allons‿nager demain.|Nous allons nager‿demain.|@p
|Elles‿écoutent la musique.|Elles écoutent‿la musique.|Elles écoutent la‿musique.|@p
|Vous‿avez de belles bottes.|Vous avez‿de belles bottes.|Vous avez de belles‿bottes.|@p
|On‿entend le vent.|On entend‿le vent.|On entend le‿vent.|@p
|Ils‿arrivent demain soir.|Ils arrivent‿demain soir.|Ils arrivent demain‿soir.|@p`);
add('G3-686', 'voix', { cols: 2 }, `
« Chut, il dort », murmura Léa.|tout bas|en criant|avec colère|@b
« Au voleur ! » cria le boulanger.|très fort|tout bas|en riant|@f
« C’est encore tombé… » soupira Tom.|d’un ton fatigué|d’un ton joyeux|en criant|@f
« On a gagné ! » s’écria Zoé.|avec joie|avec tristesse|tout bas|@j
« Range ça tout de suite ! » gronda l’ogre.|avec colère|avec tendresse|tout bas|@f
« J’ai peur du noir », dit Malo en tremblant.|d’une voix inquiète|d’un ton moqueur|en chantant|@j
« Viens te cacher », souffla Inès.|tout bas|en criant|avec colère|@b
« Quelle bonne surprise ! » dit Mamie en souriant.|avec joie|avec colère|avec tristesse|@j
« Mon ballon est perdu », dit Noé en pleurant.|avec tristesse|avec joie|d’un ton moqueur|@j
« Tu ne m’attraperas pas ! » dit le renard en riant.|d’un ton moqueur|avec tristesse|avec colère|@j
« Ne fais pas de bruit », chuchota Karim.|tout bas|en criant|en chantant|@b
« Attention, une branche ! » hurla Papi.|très fort|tout bas|d’un ton joyeux|@f`);
/* ---------------- 2. La phrase simple */
add('G3-661', 'sujet3', { cols: 2 }, `
Chaque nuit, la petite souris grignote.|la petite souris|chaque nuit|la petite|@g
Au bord du lac, un vieux pêcheur attend.|un vieux pêcheur|au bord du lac|un vieux|@g
Après la pluie, les gros escargots sortent.|les gros escargots|après la pluie|les gros|@g
Derrière la haie, un jeune renard guette.|un jeune renard|derrière la haie|un jeune|@g
Dans la cour, Nina et Hugo courent.|Nina et Hugo|dans la cour|Hugo|@d
Le dimanche, Papa et Tom cuisinent.|Papa et Tom|le dimanche|Tom|@d
Sous la table, le chien et le chat dorment.|le chien et le chat|sous la table|le chat|@d
Pendant l’orage, Léa et son frère lisent.|Léa et son frère|pendant l’orage|son frère|@d
Vers midi, le boulanger ferme sa porte.|le boulanger|vers midi|sa porte|@o
Sur la branche, un écureuil ronge une noix.|un écureuil|sur la branche|une noix|@o
Le soir, ma tante arrose les fleurs.|ma tante|le soir|les fleurs|@o
Dans la grange, Karim trouve un œuf.|Karim|dans la grange|un œuf|@o`);
const OQQ = ['Où ?', 'Quand ?', 'Quoi ?'];
add('G2-892', 'compl', { cols: 3, order: OQQ }, `
Le chat dort <sous le lit>.|Où ?|Quand ?|Quoi ?|@a
Les enfants jouent <dans la cour>.|Où ?|Quand ?|Quoi ?|@a
Papi pêche <près du pont>.|Où ?|Quand ?|Quoi ?|@a
Le train s’arrête <à Dijon>.|Où ?|Quand ?|Quoi ?|@a
Le facteur passe <vers midi>.|Quand ?|Où ?|Quoi ?|@b
<Après le repas>, Nina lit.|Quand ?|Où ?|Quoi ?|@b
Il neige <depuis hier>.|Quand ?|Où ?|Quoi ?|@b
<Chaque soir>, le hibou chante.|Quand ?|Où ?|Quoi ?|@b
Awa dessine <un voilier>.|Quoi ?|Où ?|Quand ?|@c
Le chien ronge <un os>.|Quoi ?|Où ?|Quand ?|@c
Tom ouvre <la fenêtre>.|Quoi ?|Où ?|Quand ?|@c
Ma tante répare <un vélo>.|Quoi ?|Où ?|Quand ?|@c`);
add('G3-451', 'types3', { cols: 3, order: ['déclarative', 'interrogative', 'impérative'] }, `
La lune éclaire le jardin.|déclarative|interrogative|impérative|@d
Tu as fermé la fenêtre.|déclarative|interrogative|impérative|@d
Nous partons à la montagne.|déclarative|interrogative|impérative|@d
Le bus ne passe pas ici.|déclarative|interrogative|impérative|@d
Quand rentrez-vous ?|interrogative|déclarative|impérative|@i
Veux-tu une pomme ?|interrogative|déclarative|impérative|@i
Qui a caché mes gants ?|interrogative|déclarative|impérative|@i
Est-ce que le bus est passé ?|interrogative|déclarative|impérative|@i
Ne cours pas ici.|impérative|déclarative|interrogative|@o
Prends ton manteau.|impérative|déclarative|interrogative|@o
Écrivez la date.|impérative|déclarative|interrogative|@o
Apporte-moi le livre bleu.|impérative|déclarative|interrogative|@o`);
add('G3-052', 'neg3', { cols: 2, col: 1 }, `
Il pleut encore.|Il ne pleut plus.|Il pleut plus.|Il ne plus pleut.|@p
Tom dort encore.|Tom ne dort plus.|Tom dort plus.|Tom ne plus dort.|@p
Nous jouons encore.|Nous ne jouons plus.|Nous jouons plus.|Nous ne plus jouons.|@p
Elle tousse encore.|Elle ne tousse plus.|Elle tousse plus.|Elle ne plus tousse.|@p
Tu gagnes toujours.|Tu ne gagnes jamais.|Tu gagnes jamais.|Tu ne jamais gagnes.|@j
Ils rient toujours.|Ils ne rient jamais.|Ils rient jamais.|Ils ne jamais rient.|@j
Papa chante toujours.|Papa ne chante jamais.|Papa chante jamais.|Papa ne jamais chante.|@j
Vous perdez toujours.|Vous ne perdez jamais.|Vous perdez jamais.|Vous ne jamais perdez.|@j
Je vois quelque chose.|Je ne vois rien.|Je vois rien.|Je ne rien vois.|@r
Elle cherche quelque chose.|Elle ne cherche rien.|Elle cherche rien.|Elle ne rien cherche.|@r
Il cache quelque chose.|Il ne cache rien.|Il cache rien.|Il ne rien cache.|@r
Nous mangeons quelque chose.|Nous ne mangeons rien.|Nous mangeons rien.|Nous ne rien mangeons.|@r`);
/* ---------------- 3. Comprendre un récit */
add('G3-679', 'sent', { cols: 2 }, `
Un éclair illumine la chambre. Malo serre son doudou et se cache sous la couette.|? Que ressent Malo ?|de la peur|de la joie|de l’ennui
Son frère a encore pris ses feutres sans demander. Léa claque la porte, les joues rouges.|? Que ressent Léa ?|de la colère|de la joie|de la peur
Son meilleur ami a déménagé ce matin. Tom regarde la maison vide et n’a pas envie de jouer.|? Que ressent Tom ?|de la tristesse|de la joie|de la honte
Inès saute sur place. La lettre dit oui : elle partira en classe de mer !|? Que ressent Inès ?|de la joie|de la peur|de l’ennui
Hugo a cassé la tasse préférée de Mamie. Il baisse les yeux et voudrait disparaître.|? Que ressent Hugo ?|de la honte|de la joie|de la fierté
Zoé s’attend à des chaussures. Elle ouvre la boîte : un chaton en sort !|? Que ressent Zoé ?|de la surprise|de la honte|de l’ennui
Il pleut depuis trois heures. Noé dessine des ronds sur la buée et ne sait plus quoi faire.|? Que ressent Noé ?|de l’ennui|de la peur|de la surprise
Nina a nagé vingt-cinq mètres toute seule. Elle rentre la tête bien haute.|? Que ressent Nina ?|de la fierté|de la honte|de l’ennui
Le gros chien du voisin grogne derrière la grille. Samir tremble et recule.|? Que ressent Samir ?|de la peur|de l’ennui|de la joie
On accuse Jade, mais elle n’a rien fait. Elle tape du pied et crie : « C’est injuste ! »|? Que ressent Jade ?|de la colère|de la joie|de l’ennui`);
add('G3-053', 'reprise', { cols: 2 }, `
Un renard guette une poule. Le rusé avance sans bruit.|? Qui est « le rusé » ?|le renard|la poule|le fermier|@n
Mamie a un perroquet. Ce bavard répète tout.|? Qui est « ce bavard » ?|le perroquet|Mamie|le voisin|@n
Le chevalier poursuit un dragon. Le monstre crache du feu.|? Qui est « le monstre » ?|le dragon|le chevalier|le roi|@n
Une baleine suit le bateau. L’animal plonge d’un coup.|? Qui est « l’animal » ?|la baleine|le bateau|le marin|@n
Une tortue croise un lièvre. La lente voyageuse continue.|? Qui est « la lente voyageuse » ?|la tortue|le lièvre|la pluie|@n
Papa ouvre à un hérisson. Le visiteur renifle le tapis.|? Qui est « le visiteur » ?|le hérisson|Papa|le tapis|@n
Le facteur voit Nina. Il lui donne une lettre.|? Que remplace « lui » ?|Nina|le facteur|la lettre|@p
Léa cherche ses cousins. Elle les trouve au grenier.|? Que remplace « les » ?|ses cousins|Léa|le grenier|@p
Papa lave les vitres. Il les frotte avec un chiffon.|? Que remplace « les » ?|les vitres|Papa|un chiffon|@p
Hugo prête un livre à Inès. Elle le lit en une soirée.|? Que remplace « le » ?|un livre|Hugo|Inès|@p
Zoé écrit à son oncle. Il lui répond aussitôt.|? Que remplace « lui » ?|Zoé|son oncle|la lettre|@p
Le clown montre une fleur aux enfants. Ils la sentent.|? Que remplace « la » ?|une fleur|le clown|les enfants|@p`);
add('G3-738', 'lignes', { cols: 2 }, `
Papa allume les phares. À l’arrière, Nina bâille et regarde défiler les arbres.|? Où sont-ils ?|en voiture|au cinéma|au lit
Samir goûte la soupe et fait la grimace. Il repose vite la salière.|? Pourquoi ?|La soupe est trop salée.|La soupe est froide.|Il n’a plus faim.
Le gardien siffle. Les balançoires s’arrêtent et la grille grince.|? Que se passe-t-il ?|Le parc ferme.|Un match commence.|Un train arrive.
Léa monte sur la plus haute marche. On lui passe une médaille autour du cou.|? Qu’a fait Léa ?|Elle a gagné.|Elle est tombée.|Elle a perdu.
Tom frotte, rince, frotte encore. Le chien se secoue et tout le carrelage est trempé.|? Que fait Tom ?|Il lave le chien.|Il promène le chien.|Il fait la vaisselle.
Mamie cherche partout. Hugo rit : « Elles sont sur ton nez ! »|? Que cherche Mamie ?|ses lunettes|ses clés|ses chaussures
Le vent tombe. Karim enroule son fil et soupire : « Il ne montera plus aujourd’hui. »|? Que tient Karim ?|un cerf-volant|un parapluie|un ballon rond
« Ouf, dix minutes d’avance ! » dit Papa sur le quai. Il pose les valises.|? Que vont-ils faire ?|prendre le train|aller au lit|faire les courses
Zoé ferme les yeux contre l’arbre. Elle compte jusqu’à vingt.|? À quoi joue Zoé ?|à cache-cache|aux billes|au ballon
La pelle racle le trottoir. Malo souffle sur ses doigts gelés.|? Que fait Malo ?|Il enlève la neige.|Il plante un arbre.|Il peint un mur.`);
add('G3-973', 'mot3', { cols: 2, col: 1 }, `
Le sentier est escarpé : nous grimpons en nous aidant des mains.|? Escarpé veut dire :|très en pente|très large|plein de fleurs
Le vieux roi est avare. Il garde tout son or et ne donne jamais rien.|? Avare veut dire :|qui ne partage pas|qui est très pauvre|qui rit souvent
La foule acclame les coureurs : tout le monde crie et applaudit.|? Acclamer veut dire :|fêter à grands cris|regarder sans bruit|faire tomber
Le lait a débordé. Papa éponge la table avec un torchon.|? Éponger veut dire :|essuyer|peindre|casser
Ce chien est docile : il s’assoit dès qu’on le lui demande.|? Docile veut dire :|qui obéit bien|qui dort beaucoup|qui mord souvent
Le brouillard est dense. On ne voit même plus l’arbre du jardin.|? Dense veut dire :|très épais|très chaud|très bruyant
La tempête a déraciné le sapin : il est couché dans l’herbe.|? Déraciner veut dire :|arracher de terre|décorer|arroser
La chouette est nocturne. Elle dort le jour et chasse dans le noir.|? Nocturne veut dire :|qui vit la nuit|qui vole haut|qui chante faux
Ce tabouret est instable : il penche dès que je m’assois.|? Instable veut dire :|qui tient mal debout|qui est très haut|qui brille
Léa trébuche sur une racine et se rattrape à une branche.|? Trébucher veut dire :|perdre l’équilibre|courir très vite|ramasser un objet`);
/* ---------------- 4. Le présent */
add('G3-054', 'fd', { cols: 3 }, `
Vous _ un gâteau.|faites|faisez|fait|@v
Vous _ la vérité.|dites|disez|dit|@v
Vous _ merci.|dites|disez|dits|@v
Vous _ trop de bruit.|faites|faisez|fait|@v
Ils _ du vélo.|font|faisent|fait|@i
Elles _ bonjour.|disent|dit|disont|@i
Ils _ une cabane.|font|faisent|fait|@i
Mes amis _ oui.|disent|dit|disont|@i
Tu _ tes lacets.|fais|fait|faits|@t
Tu _ un secret.|dis|dit|dits|@t
Je _ une tour.|fais|fait|faits|@t
Je _ mon prénom.|dis|dit|dits|@t`);
add('G3-054', 'av', { cols: 3 }, `
Je _ à la piscine.|vais|va|vas|@s
Tu _ au marché.|vas|va|vais|@s
Tu _ avec nous.|viens|vient|vien|@s
Je _ au marché.|vais|va|vas|@s
Je _ du jardin.|viens|vient|vien|@s
Je _ chez Mamie.|vais|va|vas|@s
Tu _ de loin.|viens|vient|vien|@s
Elles _ à la gare.|vont|allent|va|@p
Ils _ de Lille.|viennent|vient|venent|@p
Mes cousins _ au parc.|vont|allent|va|@p
Les oiseaux _ boire.|viennent|vient|venent|@p
Les trains _ à Lyon.|vont|allent|va|@p
Nina et Léa _ ce soir.|viennent|vient|venent|@p`);
add('G3-054', 'pv', { cols: 3 }, `
Je _ sortir.|peux|peut|peus|@s
Tu _ un fruit.|veux|veut|veus|@s
Tu _ entrer.|peux|peut|peus|@s
Je _ un verre d’eau.|veux|veut|veus|@s
Il _ courir vite.|peut|peux|peu|@t
Elle _ un chat.|veut|veux|veu|@t
Papa _ porter la malle.|peut|peux|peu|@t
Hugo _ dormir.|veut|veux|veu|@t
Ils _ entrer.|peuvent|peut|pouvent|@p
Elles _ jouer.|veulent|veut|voulent|@p
Les chats _ grimper.|peuvent|peut|pouvent|@p
Mes sœurs _ lire.|veulent|veut|voulent|@p`);
add('G3-054', 'vp', { cols: 3 }, `
Je _ un phare.|vois|voit|voi|@s
Tu _ le bus.|prends|prend|prens|@s
Tu _ la lune.|vois|voit|voi|@s
Je _ mon goûter.|prends|prend|prens|@s
Il _ son sac.|prend|prends|prent|@t
Elle _ la mer.|voit|vois|voi|@t
Léa _ une photo.|prend|prends|prent|@t
Le pilote _ la piste.|voit|vois|voi|@t
Ils _ le train.|prennent|prend|prendent|@p
Elles _ un nid.|voient|voit|voyent|@p
Mes parents _ un café.|prennent|prend|prendent|@p
Les marins _ la côte.|voient|voit|voyent|@p`);
/* ---------------- 5. Copier et présenter */
add('G3-459', 'conseil', { cols: 2, col: 1, order: ['Mets la majuscule.', 'Sépare les mots.', 'Mets le point.'] }, `
~Monchat dort.|Sépare les mots.|Mets le point.|Mets la majuscule.|@e
~Lesoleil brille.|Sépare les mots.|Mets le point.|Mets la majuscule.|@e
~Lebébé pleure.|Sépare les mots.|Mets le point.|Mets la majuscule.|@e
~Le vent souffle|Mets le point.|Sépare les mots.|Mets la majuscule.|@p
~Il fait nuit|Mets le point.|Sépare les mots.|Mets la majuscule.|@p
~Le train arrive|Mets le point.|Sépare les mots.|Mets la majuscule.|@p
~ma sœur rit.|Mets la majuscule.|Mets le point.|Sépare les mots.|@m
~le chien dort.|Mets la majuscule.|Sépare les mots.|Mets le point.|@m
~la pluie tombe.|Mets la majuscule.|Mets le point.|Sépare les mots.|@m
~mon vélo roule.|Mets la majuscule.|Mets le point.|Sépare les mots.|@m`);
add('G3-436', 'inv', { cols: 3 }, `
Il fait _ chaud.|trop|tro|trops|@a
J’ai _ de livres.|beaucoup|beaucoups|baucoup|@b
Il est _ en retard.|toujours|toujour|toujourt|@b
J’attends depuis _.|longtemps|longtemp|lontemps|@b
_, il neige.|Aujourd’hui|Aujourdhui|Aujourd’ui|@b
Elle n’a _ peur.|jamais|jamai|jammais|@b
Viens _ moi.|avec|avecque|avéc|@a
Il lit _ la sieste.|pendant|pendent|pandant|@b
Je suis _ content.|très|trés|trè|@a
Il part _ manteau.|sans|sens|san|@a
On goûte _ l’école.|après|aprés|aprè|@a
Reste _ de moi.|près|prés|prè|@a`);
add('G3-059', 'accent', { cols: 3 }, `
une m_rveille|e|è|é|@e
une assi_tte|e|è|é|@e
une v_ste|e|è|é|@e
une fourch_tte|e|è|é|@e
du s_l|e|è|é|@e
une rivi_re|è|é|e|@g
une pi_ce|è|é|e|@g
un z_bre|è|é|e|@g
une sorci_re|è|é|e|@g
une _cole|é|è|e|@a
un m_decin|é|è|e|@a
la r_ponse|é|è|e|@a
une _toile|é|è|e|@a`);
/* ---------------- 6. Classes de mots et accords */
add('G3-743', 'nature7', { cols: 3 }, `
La <lune> est pleine.|nom commun|verbe|adjectif|@a
Une <plume> tombe du nid.|nom commun|verbe|adjectif|@a
Le <moteur> chauffe.|nom commun|verbe|adjectif|@a
C’est une rue <étroite>.|adjectif|nom commun|adverbe|@b
Il a une voix <grave>.|adjectif|nom commun|adverbe|@b
Elle porte un sac <léger>.|adjectif|nom commun|adverbe|@b
Les canards <plongent>.|verbe|nom commun|adjectif|@c
Papi <tond> la pelouse.|verbe|nom commun|adjectif|@c
Le clown <jongle>.|verbe|nom commun|adjectif|@c
<Mes> bottes sont sales.|déterminant|pronom|adjectif|@d
<Cette> route est longue.|déterminant|pronom|adjectif|@d
<Ce> livre est à moi.|déterminant|pronom|adjectif|@d
<Elle> court dans l’herbe.|pronom|déterminant|nom propre|@e
<Vous> parlez trop vite.|pronom|déterminant|nom propre|@e
<Ils> montent l’escalier.|pronom|déterminant|nom propre|@e
L’escargot avance <lentement>.|adverbe|adjectif|verbe|@f
Il pleut <souvent> ici.|adverbe|adjectif|verbe|@f
Nina rit <doucement>.|adverbe|adjectif|verbe|@f
Le <facteur> sonne.|nom commun|verbe|adjectif|@a
Ce <chemin> monte.|nom commun|verbe|adjectif|@a
Le ciel est <gris>.|adjectif|nom commun|adverbe|@b
Lina a une <longue> natte.|adjectif|nom commun|adverbe|@b
Les feuilles <tombent>.|verbe|nom commun|adjectif|@c
Mamie <range> ses outils.|verbe|nom commun|adjectif|@c
<Notre> chat dort.|déterminant|pronom|adjectif|@d
<Un> avion passe.|déterminant|pronom|adjectif|@d
<Nous> rentrons à pied.|pronom|déterminant|nom propre|@e
<Tu> chantes bien.|pronom|déterminant|nom propre|@e
Le bus arrive <bientôt>.|adverbe|adjectif|verbe|@f
Tom mange <trop>.|adverbe|adjectif|verbe|@f`);
add('G3-057', 'plur', { cols: 3 }, `
un cheval|des chevaux|des chevals|des cheveaux|@x
un hôpital|des hôpitaux|des hôpitals|des hôpiteaux|@x
un animal|des animaux|des animals|des animeaux|@x
un signal|des signaux|des signals|des signeaux|@x
un genou|des genoux|des genous|des genou|@o
un chou|des choux|des chous|des chou|@o
un caillou|des cailloux|des caillous|des caillou|@o
un hibou|des hiboux|des hibous|des hibou|@o
un clou|des clous|des cloux|des clou|@s
un trou|des trous|des troux|des trou|@s
un kangourou|des kangourous|des kangouroux|des kangourou|@s
un bisou|des bisous|des bisoux|des bisou|@s`);
add('G3-057', 'fem3', { cols: 2 }, `
un homme courageux|une femme courageuse|une femme courageux|une femme courageusse|@x
un chien peureux|une chienne peureuse|une chienne peureux|une chienne peureusse|@x
un temps pluvieux|une nuit pluvieuse|une nuit pluvieux|une nuit pluvieusse|@x
un roi généreux|une reine généreuse|une reine généreux|une reine généreusse|@x
un garçon sportif|une fille sportive|une fille sportif|une fille sportife|@f
un pull neuf|une veste neuve|une veste neuf|une veste neufe|@f
un regard vif|une couleur vive|une couleur vif|une couleur vife|@f
un lecteur attentif|une classe attentive|une classe attentif|une classe attentife|@f
un long couloir|une longue rue|une long rue|une longe rue|@i
un mur blanc|une porte blanche|une porte blanc|une porte blance|@i
un gros sac|une grosse boîte|une gros boîte|une grose boîte|@i
un air frais|une eau fraîche|une eau frais|une eau fraise|@i`);
add('G3-452', 'gn3', { cols: 2, col: 1 }, `
ma petite valise noire|mes petites valises noires|mes petites valises noire|mes petite valises noires|@f
la grande porte ouverte|les grandes portes ouvertes|les grande portes ouvertes|les grandes portes ouverte|@f
cette jolie robe verte|ces jolies robes vertes|ces jolies robes verte|ces jolie robes vertes|@f
la haute tour carrée|les hautes tours carrées|les haute tours carrées|les hautes tours carrée|@f
ta longue écharpe bleue|tes longues écharpes bleues|tes longues écharpes bleue|tes longue écharpes bleues|@f
ce long couloir sombre|ces longs couloirs sombres|ces long couloirs sombres|ces longs couloirs sombre|@m
leur grand chien noir|leurs grands chiens noirs|leur grands chiens noirs|leurs grand chiens noirs|@m
mon petit crayon rouge|mes petits crayons rouges|mes petits crayons rouge|mes petit crayons rouges|@m
ce jeune pirate bavard|ces jeunes pirates bavards|ces jeune pirates bavards|ces jeunes pirates bavard|@m
ton ancien cahier bleu|tes anciens cahiers bleus|tes anciens cahiers bleu|tes ancien cahiers bleus|@m`);
/* ---------------- 7. L'imparfait et le futur */
add('G2-059', 'imp3', { cols: 2 }, `
Avant, nous _ tard.|dansions|dansons|dansiont|@n
Avant, nous _ à pied.|voyagions|voyageons|voyagiont|@n
Avant, vous _ peu.|parliez|parlez|parlier|@n
Avant, vous _ loin.|habitiez|habitez|habitier|@n
Avant, ils _ aux dés.|jouaient|jouait|jouent|@i
Avant, elles _ le blé.|coupaient|coupait|coupent|@i
Avant, les coqs _ tôt.|chantaient|chantait|chantent|@i
Avant, mes tantes _ ici.|dînaient|dînait|dînent|@i
Avant, tu _ fort.|ronflais|ronflait|ronfles|@t
Avant, tu _ du lait.|donnais|donnait|donnes|@t
Avant, je _ la nuit.|pleurais|pleurait|pleure|@t
Avant, je _ mal.|dessinais|dessinait|dessine|@t`);
add('G2-059', 'eaimp', { cols: 2 }, `
Avant, tu _ les cheveux courts.|avais|avait|étais|@s
Avant, j’_ un vélo rouge.|avais|avait|étais|@s
Avant, tu _ timide.|étais|était|avais|@s
Avant, cette rue _ calme.|était|étais|avait|@s
Avant, nous _ un jardin.|avions|avons|étions|@p
Avant, ils _ un âne.|avaient|avait|étaient|@p
Avant, vous _ un bateau.|aviez|avez|étiez|@p
Avant, nous _ voisins.|étions|sommes|avions|@p
Avant, elles _ amies.|étaient|était|avaient|@p`);
add('G2-059', 'eafut', { cols: 2 }, `
Demain, tu _ neuf ans.|auras|aura|seras|@s
Demain, j’_ un rôle.|aurai|auras|serai|@s
Demain, je _ à la gare.|serai|sera|aurai|@s
Demain, la route _ fermée.|sera|seras|aura|@s
Demain, nous _ un chiot.|aurons|auront|serons|@p
Demain, ils _ une carte.|auront|aurons|seront|@p
Demain, vous _ au théâtre.|serez|seront|aurez|@p
Demain, mes amis _ là.|seront|serons|auront|@p`);
add('G2-059', 'eapc', { cols: 2 }, `
Hier, tu _ une visite.|as eu|a eu|as été|@s
Hier, j’_ très faim.|ai eu|a eu|ai été|@s
Hier, Nina _ courageuse.|a été|est été|a eu|@s
Hier, j’_ en forme.|ai été|suis été|ai eu|@s
Hier, vous _ un cadeau.|avez eu|êtes eu|avez été|@p
Hier, mes frères _ très chaud.|ont eu|on eu|ont été|@p
Hier, nous _ sages.|avons été|sommes été|avons eu|@p
Hier, elles _ premières.|ont été|sont été|ont eu|@p`);
add('G3-054', 'irimp', { cols: 3 }, `
Avant, il _ du judo.|faisait|faisais|fesait|@t
Avant, elle _ non.|disait|disais|disé|@t
Avant, il _ mal.|voyait|voyais|voyé|@t
Avant, elle _ le bus.|prenait|prenais|prendait|@t
Avant, nous _ le tram.|prenions|prenons|prendions|@n
Avant, nous _ du pain.|faisions|faisons|fesions|@n
Avant, nous _ oui.|disions|disons|disiont|@n
Avant, nous _ très tôt.|venions|venons|viendions|@n
Avant, ils _ le tram.|prenaient|prenait|prendaient|@i
Avant, elles _ du miel.|faisaient|faisait|fesaient|@i
Avant, ils _ la mer.|voyaient|voyait|voyent|@i
Avant, ils _ à pied.|venaient|venait|viendaient|@i`);
add('G3-054', 'irfut', { cols: 3 }, `
Demain, j’_ au zoo.|irai|allerai|iras|@s
Demain, tu _ ici.|viendras|viendra|veniras|@s
Demain, il _ nager.|pourra|pourras|pouvera|@s
Demain, elle _ tôt.|viendra|viendras|venira|@s
Demain, tu _ au bal.|iras|ira|alleras|@s
Demain, il _ le port.|verra|verras|voira|@s
Demain, nous _ Lyon.|verrons|verront|voirons|@n
Demain, nous _ sortir.|pourrons|pourront|pouverons|@n
Demain, nous _ à Nice.|irons|iront|allerons|@n
Demain, nous _ tôt.|viendrons|viendront|venirons|@n
Demain, ils _ à Nice.|iront|irons|alleront|@i
Demain, elles _ un film.|verront|verrons|voiront|@i
Demain, ils _ jouer.|pourront|pourrons|pouveront|@i
Demain, mes amis _.|viendront|viendrons|veniront|@i`);
add('G3-060', 'trans', { cols: 2, col: 1 }, `
Je prends mon vélo.|? Avec « nous » :|Nous prenons notre vélo.|Nous prenons mon vélo.|Nous prennent notre vélo.|@n
Je range mon sac.|? Avec « nous » :|Nous rangeons notre sac.|Nous rangeons mon sac.|Nous rangent notre sac.|@n
Je lave ma tasse.|? Avec « nous » :|Nous lavons notre tasse.|Nous lavons ma tasse.|Nous lavent notre tasse.|@n
Je mange ma pomme.|? Avec « nous » :|Nous mangeons notre pomme.|Nous mangeons ma pomme.|Nous mangent notre pomme.|@n
Il chante dehors.|? Avec « demain » :|Demain, il chantera dehors.|Demain, il chantait dehors.|Demain, il chanteras dehors.|@f
Ils jouent aux dés.|? Avec « demain » :|Demain, ils joueront aux dés.|Demain, ils jouaient aux dés.|Demain, ils jouerons aux dés.|@f
Elle danse sur la place.|? Avec « demain » :|Demain, elle dansera sur la place.|Demain, elle dansait sur la place.|Demain, elle danseras sur la place.|@f
Tu portes un chapeau.|? Avec « demain » :|Demain, tu porteras un chapeau.|Demain, tu portais un chapeau.|Demain, tu portera un chapeau.|@f
La cloche sonne.|? Avec « autrefois » :|Autrefois, la cloche sonnait.|Autrefois, la cloche sonnera.|Autrefois, la cloche sonnais.|@i
Le coq chante.|? Avec « autrefois » :|Autrefois, le coq chantait.|Autrefois, le coq chantera.|Autrefois, le coq chantais.|@i
Les bateaux passent.|? Avec « autrefois » :|Autrefois, les bateaux passaient.|Autrefois, les bateaux passeront.|Autrefois, les bateaux passait.|@i
Le train siffle.|? Avec « autrefois » :|Autrefois, le train sifflait.|Autrefois, le train sifflera.|Autrefois, le train sifflais.|@i`);
/* ---------------- 8. Construire des mots */
add('G3-450', 'demont', { cols: 3 }, `
relire|? Le préfixe ?|re|lire|ire|@p
décoller|? Le préfixe ?|dé|coll|er|@p
surnom|? Le préfixe ?|sur|nom|om|@p
impoli|? Le préfixe ?|im|poli|li|@p
fleuriste|? Le suffixe ?|iste|fleur|te|@s
tristesse|? Le suffixe ?|esse|trist|se|@s
chanteur|? Le suffixe ?|eur|chant|r|@s
pliage|? Le suffixe ?|age|pli|e|@s
remonter|? Le radical ?|mont|re|er|@r
déplacer|? Le radical ?|plac|dé|er|@r
jardinage|? Le radical ?|jardin|age|jar|@r
rouler|? Le radical ?|roul|er|rou|@r`);
add('G3-653', 'nomsuf', { cols: 3 }, `
propre|la propreté|la propresse|le proprage|@a
beau|la beauté|la beausse|le beautage|@a
triste|la tristesse|la tristeté|le tristage|@a
souple|la souplesse|la soupleté|le souplage|@a
riche|la richesse|la richeté|le richage|@a
clair|la clarté|la clairesse|le clairage|@a
bon|la bonté|la bonesse|le bonage|@a
laver|le lavage|la lavesse|la laveté|@v
coller|le collage|la collesse|la colleté|@v
bricoler|le bricolage|la bricolesse|la bricoleté|@v
jardiner|le jardinage|la jardinesse|la jardineté|@v
repasser|le repassage|la repassesse|la repasseté|@v`);
add('G3-516', 'sufsens', { cols: 2 }, `
que l’on peut réparer|réparable|réparateur|réparation|@a
que l’on peut recycler|recyclable|recycleur|recyclage|@a
que l’on peut transporter|transportable|transporteur|transport|@a
que l’on peut utiliser|utilisable|utilisateur|utilisation|@a
une petite cloche|une clochette|un clocher|un clochage|@e
une petite boule|une boulette|un boulier|un boulage|@e
une petite tarte|une tartelette|une tarterie|un tartier|@e
une petite chanson|une chansonnette|un chanteur|un chantier|@e
l’arbre qui donne des poires|un poirier|un poireau|une poirette|@i
l’arbre qui donne des citrons|un citronnier|une citronnade|un citronnage|@i
l’arbre qui donne des figues|un figuier|une figuette|un figuage|@i
l’arbre qui donne des abricots|un abricotier|une abricotade|un abricotage|@i`);
add('G3-446', 'temoin', { cols: 3 }, `
un ch_t (chanter)|an|en|am|@a
une pl_te (planter)|an|en|am|@a
une d_se (danser)|an|en|am|@a
une p_te (pencher)|en|an|em|@a
une v_te (vendeur)|en|an|em|@a
le p_ (le panier)|ain|in|ein|@b
un b_ (se baigner)|ain|in|ein|@b
un fr_ (freiner)|ein|ain|in|@b
un dess_ (dessiner)|in|ain|ein|@b
un jard_ (jardiner)|in|ain|ein|@b
un vois_ (la voisine)|in|ain|ein|@b`);
/* ---------------- 9. Écrire un récit */
const PLAN4 = ['le début', 'le problème', 'la solution', 'la fin'];
add('G3-698', 'partie', { cols: 2, order: PLAN4 }, `
Un matin, Léo part cueillir des champignons.|le début|le problème|la solution|la fin|@d
Un matin, un vieux marin part en mer.|le début|le problème|la solution|la fin|@d
Dans une grande tour vit une petite reine.|le début|le problème|la solution|la fin|@d
Samedi, Awa prépare son costume de pirate.|le début|le problème|la solution|la fin|@d
Mais le pont s’est écroulé : il ne peut plus passer.|le problème|le début|la solution|la fin|@p
Mais la lampe s’éteint : elle ne voit plus rien.|le problème|le début|la solution|la fin|@p
Soudain, la lampe s’éteint.|le problème|le début|la solution|la fin|@p
Mais la barque prend l’eau et commence à couler.|le problème|le début|la solution|la fin|@p
Alors, un castor l’aide à construire un radeau.|la solution|le début|le problème|la fin|@s
Alors, des lucioles l’éclairent.|la solution|le début|le problème|la fin|@s
Alors, le marin bouche le trou.|la solution|le début|le problème|la fin|@s
Depuis ce jour, ils dînent ensemble chaque dimanche.|la fin|le début|le problème|la solution|@f
Depuis ce soir-là, elle n’a plus jamais peur du noir.|la fin|le début|le problème|la solution|@f
Enfin, ils rentrent et tout le village les fête.|la fin|le début|le problème|la solution|@f`);
add('G3-664', 'incise', { cols: 2 }, `
« Qui veut jouer avec moi ? »|demanda Nina.|répondit Nina.|remercia Nina.|@q
« Où as-tu rangé la colle ? »|demanda Léo.|répondit Léo.|remercia Léo.|@q
« Quand partons-nous ? »|demanda Awa.|répondit Awa.|remercia Awa.|@q
« Approche, c’est un secret… »|murmura Tom.|hurla Tom.|demanda Tom.|@b
« Ne réveille pas le chien… »|chuchota Inès.|hurla Inès.|demanda Inès.|@b
« Chut, je les entends… »|souffla Karim.|hurla Karim.|demanda Karim.|@b
« Au feu ! »|cria Papi.|murmura Papi.|demanda Papi.|@c
« Attention, ça tombe ! »|hurla Zoé.|murmura Zoé.|demanda Zoé.|@c
« Rangez vos armures ! »|ordonna la reine.|soupira la reine.|demanda la reine.|@c
« Au secours, je glisse ! »|cria Malo.|chuchota Malo.|demanda Malo.|@c
« Je suis si fatigué… »|soupira l’ogre.|ordonna l’ogre.|demanda l’ogre.|@s
« Encore des épinards… »|soupira Hugo.|ordonna Hugo.|demanda Hugo.|@s
« Quelle longue journée… »|soupira la reine.|ordonna la reine.|demanda la reine.|@s`);
add('G3-977', 'lien3', { cols: 2 }, `
Tout était calme. _, un cri retentit !|Soudain|D’abord|La veille|@s
Nous marchons sans bruit. _, un cerf bondit devant nous !|Soudain|La veille|D’abord|@s
La barque glisse sur l’eau. _, une vague la renverse !|Soudain|D’abord|La veille|@s
Il cueille des mûres. _, un ours sort du bois !|Soudain|D’abord|La veille|@s
Papa lave la salade. _, Léo coupe le pain.|Pendant ce temps|La veille|D’abord|@m
Zoé gonfle les ballons. _, Hugo décore la salle.|Pendant ce temps|La veille|D’abord|@m
Le chat dort au soleil. _, les souris dansent.|Pendant ce temps|La veille|D’abord|@m
_, casse deux œufs. Ensuite, ajoute le sucre.|D’abord|Enfin|Soudain|@d
_, lave-toi les mains. Ensuite, viens à table.|D’abord|Enfin|Soudain|@d
_, trace un carré. Ensuite, découpe-le.|D’abord|Enfin|Soudain|@d
Elle marche depuis l’aube. _, elle voit le village !|Enfin|D’abord|La veille|@f
Il a essayé dix fois. _, la porte s’ouvre !|Enfin|D’abord|La veille|@f
Nous attendons depuis midi. _, le bateau arrive !|Enfin|D’abord|La veille|@f`);
/* ---------------- 10. Accord et homophones */
add('G3-061', 'cache3', { cols: 2 }, `
Les fenêtres du grenier _ mal.|ferment|ferme|fermes|@p
Les amis de Nina _ ce soir.|arrivent|arrive|arrives|@p
Les murs de la cave _ humides.|sont|est|es|@p
Les plumes du paon _ au soleil.|brillent|brille|brilles|@p
Les fleurs du balcon _ soif.|ont|a|as|@p
La voiture de mes oncles _ vite.|roule|roulent|roules|@s
Le sac des filles _ lourd.|est|sont|es|@s
Le chien des voisins _ fort.|aboie|aboient|aboies|@s
Le cri des mouettes _ Léa.|amuse|amusent|amuses|@s
Le frère de mes amies _ douze ans.|a|ont|as|@s`);
add('G3-062', 'aest3', { cols: 3 }, `
Ma sœur _ un vélo neuf.|a|à|as|@a
Le coq _ chanté très tôt.|a|à|as|@a
Il y _ du monde.|a|à|as|@a
Nous partons _ la mer.|à|a|as|@b
une brosse _ dents|à|a|as|@b
Ce livre est _ Karim.|à|a|as|@b
Il mange _ il boit.|et|est|es|@c
du sel _ du poivre|et|est|es|@c
Léa rit _ Tom aussi.|et|est|es|@c
La rue _ déserte.|est|et|es|@d
Le lait _ trop chaud.|est|et|es|@d
Ce café _ froid.|est|et|es|@d
Où _ mon stylo ?|est|et|es|@d
Le lion _ faim.|a|à|as|@a
Hugo _ perdu son bonnet.|a|à|as|@a
Je reste _ la maison.|à|a|as|@b
un moulin _ café|à|a|as|@b
du pain _ du beurre|et|est|es|@c
Il chante _ il danse.|et|est|es|@c
La soupe _ chaude.|est|et|es|@d
Mon frère _ en retard.|est|et|es|@d`);
add('G3-062', 'sonon3', { cols: 3 }, `
Elle range _ bureau.|son|sont|on|@a
Tom finit _ dessin.|son|sont|on|@a
Le chien ronge _ os.|son|sont|on|@a
Les volets _ fermés.|sont|son|ont|@b
Mes mains _ froides.|sont|son|ont|@b
Où _ les autres ?|sont|son|ont|@b
Ici, _ joue sans bruit.|on|ont|son|@c
Ici, _ mange à midi.|on|ont|son|@c
Demain, _ va au cirque.|on|ont|son|@c
Le soir, _ ferme les volets.|on|ont|son|@c
Elles _ un secret.|ont|on|sont|@d
Les poules _ pondu.|ont|on|sont|@d
Mes amis _ froid.|ont|on|sont|@d`);
add('G3-771', 'homo', { cols: 2 }, `
Il remplit son _ de sable.|seau|saut|sot
Il a une écharpe autour du _.|cou|coup|coût
Le _ a marié mes cousins.|maire|mère|mer
J’ai _ : quand mange-t-on ?|faim|fin|feint
La _ porte une couronne.|reine|renne|rêne
Le boulanger pétrit le _.|pain|pin|peint
Il marche _ faire de bruit.|sans|cent|sang
Le bateau quitte le port et part en _.|mer|mère|maire
Papi nous lit un _ le soir.|conte|compte|comte
L’herbe est bien _.|verte|verre|ver
Il donne un _ de pied dans le ballon.|coup|cou|coût
Il fait un grand _ dans l’eau.|saut|seau|sot`);
/* ---------------- 11. Lire pour apprendre */
const BUT = ['raconter', 'informer', 'dire de faire'];
add('G3-673', 'but', { cols: 2, order: BUT }, `
Ce soir-là, le petit fantôme éternua si fort que le château trembla.|raconter|informer|dire de faire|@r
« Suis-moi », dit la fée. Aussitôt, la forêt s’ouvrit devant eux.|raconter|informer|dire de faire|@r
Perdu dans la neige, le loup aperçut enfin une lumière.|raconter|informer|dire de faire|@r
La vieille horloge sonna treize coups. Rose retint son souffle.|raconter|informer|dire de faire|@r
La girafe est l’animal le plus haut du monde. Elle dort très peu.|informer|raconter|dire de faire|@i
La baleine bleue est le plus gros animal du monde. Elle mesure jusqu’à trente mètres.|informer|raconter|dire de faire|@i
Le Rhône traverse Lyon et se jette dans la mer Méditerranée.|informer|raconter|dire de faire|@i
Le miel est fabriqué par les abeilles avec le nectar des fleurs.|informer|raconter|dire de faire|@i
La Lune tourne autour de la Terre en un mois environ.|informer|raconter|dire de faire|@i
Casse trois œufs dans un bol. Ajoute le sucre et mélange.|dire de faire|raconter|informer|@d
Plie la feuille en deux, puis colle les bords.|dire de faire|raconter|informer|@d
Avant de sortir, éteins la lampe et ferme la porte.|dire de faire|raconter|informer|@d
Creuse un petit trou. Dépose la graine et arrose.|dire de faire|raconter|informer|@d`);
add('G3-672', 'essentiel', { cols: 2, col: 1 }, `
Les longs cils du chameau arrêtent le sable. Ses pieds larges ne s’enfoncent pas. Il peut rester plusieurs jours sans boire.|? Quel est le bon titre ?|Un animal fait pour le désert|Les longs cils|Des vacances au soleil
Dans la ruche, certaines abeilles nettoient, d’autres nourrissent les petits. Les plus âgées cherchent le nectar.|? Quel est le bon titre ?|À chaque abeille son travail|Le ménage|La recette du miel
Au Moyen Âge, il n’y avait ni robinet ni baignoire à la maison. On allait chercher l’eau au puits et on se lavait dans un baquet.|? Quel est le bon titre ?|Se laver au Moyen Âge|Le puits|Les châteaux forts
Le facteur se lève à cinq heures. Il trie le courrier, charge son vélo et distribue les lettres jusqu’à midi.|? Quel est le bon titre ?|La matinée du facteur|Le vélo|L’histoire du timbre
La pieuvre a huit bras. Elle change de couleur en une seconde et passe par un tout petit trou pour échapper au requin.|? Quel est le bon titre ?|Une championne de la fuite|Huit bras|La pêche au requin
Le pain peut être rond, long ou plat. On le fait avec du blé, du maïs ou du seigle. Chaque pays a le sien.|? Quel est le bon titre ?|Des pains de toutes sortes|Le pain rond|Le métier de meunier
Le phare guide les bateaux. Sa lampe tourne toute la nuit et se voit de très loin. Sans elle, les marins heurteraient les rochers.|? Quel est le bon titre ?|À quoi sert un phare ?|La lampe|La vie des poissons
En hiver, la marmotte dort dans son terrier. L’hirondelle part en Afrique. Le renard, lui, change de fourrure.|? Quel est le bon titre ?|Les animaux face à l’hiver|Le terrier|Un voyage en Afrique`);
add('G3-974', 'note', { cols: 2, col: 1 }, `
Le castor construit des barrages avec des branches et de la boue.|barrages : branches, boue|il fait des choses|Le castor construit des|@a
La chauve-souris dort toute la journée, la tête en bas.|dort le jour, tête en bas|elle est bizarre|La chauve-souris dort toute la|@a
Le panda mange surtout des tiges de bambou.|nourriture : bambou|il mange bien|Le panda mange surtout des|@a
L’autruche ne vole pas, mais elle court très vite.|ne vole pas, court vite|un oiseau|L’autruche ne vole pas, mais elle|@a
Le homard porte deux grosses pinces et une carapace dure.|corps : 2 pinces, carapace|il est joli|Le homard porte deux grosses|@a
La taupe creuse des galeries pour chercher des vers.|galeries, mange des vers|elle travaille|La taupe creuse des galeries pour|@a
Le koala passe presque toute sa vie dans les arbres.|vit dans les arbres|il est mignon|Le koala passe presque toute sa|@a
Le crapaud mange des limaces et des insectes.|nourriture : limaces, insectes|il a faim|Le crapaud mange des|@a`);
const DOC3 = ['le récit', 'la carte', 'le graphique'];
add('G3-975', 'document', { cols: 2, order: DOC3 }, `
Comment s’appelle le héros ?|le récit|la carte|le graphique|@t
Pourquoi Léo rentre-t-il en retard ?|le récit|la carte|le graphique|@t
Que dit la grand-mère à la fin ?|le récit|la carte|le graphique|@t
Qui a perdu son parapluie ?|le récit|la carte|le graphique|@t
Quelle ville est au bord de la mer ?|la carte|le récit|le graphique|@c
Quel fleuve passe à Lyon ?|la carte|le récit|le graphique|@c
Quel pays touche les Pyrénées ?|la carte|le récit|le graphique|@c
Quelle ville est au nord de Paris ?|la carte|le récit|le graphique|@c
Quel mois a-t-il le plus plu ?|le graphique|le récit|la carte|@g
En quel mois pleut-il le plus ?|le graphique|le récit|la carte|@g
Pleut-il plus en mai ou en juin ?|le graphique|le récit|la carte|@g
Quel est le mois le plus sec ?|le graphique|le récit|la carte|@g
Combien de pluie tombe en mars ?|le graphique|le récit|la carte|@g`);
/* ---------------- 12. Jouer avec les mots */
add('G3-576', 'fig', { cols: 2, col: 1 }, `
Il pleut des cordes : prends ton manteau.|? Cela veut dire :|Il pleut très fort.|Des cordes tombent.|La pluie s’arrête.
Tom est dans la lune : il n’a rien entendu.|? Cela veut dire :|Il rêve.|Il voyage en fusée.|Il a mal aux oreilles.
Léa donne sa langue au chat : elle ne trouve pas.|? Cela veut dire :|Elle demande la réponse.|Elle nourrit le chat.|Elle tire la langue.
Ce vélo coûte les yeux de la tête !|? Cela veut dire :|Il est très cher.|Il fait mal aux yeux.|Il est tout petit.
Mamie a des doigts de fée : quelle belle robe !|? Cela veut dire :|Elle est très adroite.|Elle a une baguette.|Elle a de petits doigts.
Nina a posé un lapin à Hugo : il l’attend encore.|? Cela veut dire :|Elle n’est pas venue.|Elle lui offre un lapin.|Elle est en avance.
Malo dort comme une souche : rien ne le réveille.|? Cela veut dire :|Il dort profondément.|Il dort dans la forêt.|Il dort très mal.
Rose a une faim de loup : quand mange-t-on ?|? Cela veut dire :|Elle a très faim.|Elle a peur du loup.|Elle n’a plus faim.
Papa s’est levé du pied gauche : il ne sourit pas.|? Cela veut dire :|Il est de mauvaise humeur.|Il marche mal.|Il est en retard.
Karim a un chat dans la gorge : il parle tout bas.|? Cela veut dire :|Il a la voix prise.|Il a avalé un poil.|Il a un chaton.`);
add('G2-724', 'sens3', { cols: 2 }, `
La <glace> du salon est fendue.|? Une glace, ici :|un miroir|un dessert|un glaçon
Tom lèche une <glace> à la vanille.|? Une glace, ici :|un dessert|un miroir|un glaçon
Clique deux fois avec la <souris>.|? Une souris, ici :|un objet|un animal|un sourire
La <souris> file dans son trou.|? Une souris, ici :|un animal|un objet|un sourire
Un <bouchon> bloque l’autoroute.|? Un bouchon, ici :|une file de voitures|un morceau de liège|une bouteille
Remets le <bouchon> sur la bouteille.|? Un bouchon, ici :|ce qui ferme|une file de voitures|une bouteille
L’<avocat> parle au tribunal.|? Un avocat, ici :|une personne|un fruit|un légume vert
J’épluche un <avocat> bien mûr.|? Un avocat, ici :|un fruit|une personne|un métier
La <grue> soulève des poutres.|? Une grue, ici :|une machine|un oiseau|un camion
La <grue> s’envole vers le sud.|? Une grue, ici :|un oiseau|une machine|un avion
Papi va à la <pêche> avec sa canne.|? La pêche, ici :|attraper des poissons|un fruit|un arbre
Je croque une <pêche> juteuse.|? Une pêche, ici :|un fruit|attraper des poissons|un arbre`);
add('G3-665', 'dico3', { cols: 3 }, `
adj.|? Cela veut dire :|adjectif|adverbe|nom|@a
adv.|? Cela veut dire :|adverbe|adjectif|verbe|@a
v.|? Cela veut dire :|verbe|adverbe|nom|@a
n. f.|? Cela veut dire :|nom féminin|nom masculin|nom familier|@a
lac – lampe|? Mot de cette page :|laine|loup|kiwi|@m
mare – marmite|? Mot de cette page :|marin|mur|jus|@m
four – fraise|? Mot de cette page :|fourmi|fumée|flamme|@m
bol – bosse|? Mot de cette page :|bonnet|brique|balle|@m
ils dansaient|? Je cherche à :|danser|dansaient|danse|@i
des chevaux|? Je cherche à :|cheval|chevaux|cheveu|@i
elles prennent|? Je cherche à :|prendre|prennent|prenner|@i
nous venons|? Je cherche à :|venir|venons|vener|@i`);
add('G3-063', 'reg3', { cols: 2, col: 1 }, `
T’as vu mon bouquin ?|As-tu vu mon livre ?|T’as vu mon livre ?|As-tu vu mon bouquin ?|@q
Où t’as mis mes fringues ?|Où as-tu mis mes vêtements ?|Où t’as mis mes vêtements ?|Où as-tu mis mes fringues ?|@q
T’as fini ton boulot ?|As-tu fini ton travail ?|T’as fini ton travail ?|As-tu fini ton boulot ?|@q
T’as vu mon frangin ?|As-tu vu mon frère ?|T’as vu mon frère ?|As-tu vu mon frangin ?|@q
Je veux pas bosser.|Je ne veux pas travailler.|Je veux pas travailler.|Je ne veux pas bosser.|@n
J’ai pas de fric.|Je n’ai pas d’argent.|J’ai pas d’argent.|Je n’ai pas de fric.|@n
Y a pas de flotte.|Il n’y a pas d’eau.|Y a pas d’eau.|Il n’y a pas de flotte.|@n
Il a pas la trouille.|Il n’a pas peur.|Il a pas peur.|Il n’a pas la trouille.|@n
Ton clebs aboie pas.|Ton chien n’aboie pas.|Ton chien aboie pas.|Ton clebs n’aboie pas.|@n
Elle a pas de veine.|Elle n’a pas de chance.|Elle a pas de chance.|Elle n’a pas de veine.|@n`);
/* ---------------- 13. Le passé composé */
add('G3-656', 'aux', { cols: 3 }, `
Tu _ mangé une poire.|as|es|a|@a
Nina _ vu un phoque.|a|est|as|@a
Nous _ chanté fort.|avons|sommes|ont|@a
Ils _ joué dehors.|ont|sont|on|@a
Vous _ pris le train.|avez|êtes|ont|@a
Papa _ fait une tarte.|a|est|as|@a
Nous _ allés au lac.|sommes|avons|sont|@e
Ils _ venus à pied.|sont|ont|sommes|@e
Papi _ venu hier.|est|a|es|@e
Tu _ allé trop vite.|es|as|est|@e
Elles _ allées au marché.|sont|ont|sommes|@e
Hugo _ allé à Brest.|est|a|es|@e`);
add('G3-054', 'pcav3', { cols: 3 }, `
Hier, tu _ mon stylo.|as pris|as prendu|a pris|@s
Hier, elle _ un film.|a vu|a voyu|as vu|@s
Hier, tu _ sortir.|as pu|as pouvu|a pu|@s
Hier, il _ du pain.|a fait|a faisu|as fait|@s
Hier, il _ non.|a dit|a disu|as dit|@s
Hier, tu _ jouer.|as voulu|as voulé|a voulu|@s
Hier, nous _ un quiz.|avons fait|avons faisu|avez fait|@p
Hier, ils _ le bus.|ont pris|ont prendu|a pris|@p
Hier, vous _ rester.|avez voulu|avez voulé|avons voulu|@p
Hier, elles _ la mer.|ont vu|ont voyu|a vu|@p
Hier, nous _ oui.|avons dit|avons disu|avez dit|@p
Hier, vous _ dormir.|avez pu|avez pouvu|avons pu|@p`);
add('G3-054', 'pcet3', { cols: 3 }, `
Hier, Paul _ ici.|est venu|est venue|sont venus|@m
Hier, Tom _ au lac.|est allé|est allée|sont allés|@m
Hier, le facteur _.|est venu|est venue|sont venus|@m
Hier, Léa _ à la gare.|est allée|est allé|sont allées|@f
Hier, ma tante _.|est venue|est venu|sont venues|@f
Hier, Zoé _ au bal.|est allée|est allé|sont allées|@f
Hier, mes frères _.|sont venus|sont venues|est venu|@n
Hier, les rois _ au bal.|sont allés|sont allées|est allé|@n
Hier, Hugo et Léo _.|sont venus|sont venues|est venu|@n
Hier, mes sœurs _.|sont venues|sont venus|est venue|@p
Hier, les filles _ au lac.|sont allées|sont allés|est allée|@p
Hier, Nina et Eva _.|sont venues|sont venus|est venue|@p`);
/* ---------------- 14. Poésie, théâtre, légendes */
const GENRE = ['un récit', 'un poème', 'une pièce de théâtre'];
add('G3-684', 'genre3', { cols: 2, order: GENRE }, `
Le loup frappa à la porte. Personne ne répondit. Alors il s’assit dans la neige et attendit le matin.|un récit|un poème|une pièce de théâtre|@r
Nina ouvrit la malle. Un parfum de vieux papier en sortit. Au fond dormait une lettre.|un récit|un poème|une pièce de théâtre|@r
Le roi perdit sa couronne dans le puits. Il envoya son valet, puis son cheval, puis sa tante.|un récit|un poème|une pièce de théâtre|@r
La lune a mis son chapeau rond, / Elle danse sur la maison ; / Un hibou lui dit bonsoir, / Elle s’endort dans le noir.|un poème|un récit|une pièce de théâtre|@p
Trois petits poissons d’argent / Se promènent en chantant ; / Le pêcheur, qui les écoute, / A perdu sa ligne en route.|un poème|un récit|une pièce de théâtre|@p
Le vent a volé ma casquette, / Il la pose sur une chouette ; / La chouette, très élégante, / Tourne la tête et se vante.|un poème|un récit|une pièce de théâtre|@p
LE LOUP, toussant. — Ouvrez-moi ! / LE COCHON, derrière la porte. — Jamais de la vie !|une pièce de théâtre|un récit|un poème|@t
LA REINE, bâillant. — Quelle heure est-il ? / LE VALET. — L’heure du bain, Majesté.|une pièce de théâtre|un récit|un poème|@t
LE CLOWN, cherchant partout. — Où est mon nez ? / L’ENFANT, riant. — Dans ta poche !|une pièce de théâtre|un récit|un poème|@t`);
add('G3-685', 'procede', { cols: 2, order: ['une comparaison', 'une répétition', 'une rime'] }, `
La neige est comme un drap tout blanc.|une comparaison|une répétition|une rime|@c
Ses yeux brillent comme deux lampes.|une comparaison|une répétition|une rime|@c
Le vent hurle comme un loup.|une comparaison|une répétition|une rime|@c
Il tombe, tombe, tombe encore.|une répétition|une comparaison|une rime|@r
Il pleut, il pleut, il pleut encore.|une répétition|une comparaison|une rime|@r
La mer, la mer, toujours la mer.|une répétition|une comparaison|une rime|@r
Tourne, tourne, petit moulin.|une répétition|une comparaison|une rime|@r
Le petit chat gris / A mangé le riz.|une rime|une comparaison|une répétition|@s
Dans le vieux grenier / Dort un chevalier.|une rime|une comparaison|une répétition|@s
Une étoile est tombée / Dans ma tasse de thé.|une rime|une comparaison|une répétition|@s`);
add('G3-979', 'conte3', { cols: 2, order: ['un conte', 'une fable', 'une légende'] }, `
Il était une fois une princesse. Grâce à une bague magique, elle parlait avec les pierres.|un conte|une fable|une légende|@c
Il était une fois un tailleur. La nuit, ses ciseaux magiques cousaient à sa place.|un conte|une fable|une légende|@c
Il était une fois trois frères. Le plus jeune trouva une flûte qui faisait danser les ogres.|un conte|une fable|une légende|@c
Un corbeau trop fier perd son fromage. Il ne faut pas croire tous les compliments.|une fable|un conte|une légende|@f
Un lion se moque d’une souris. Un jour, elle le sauve : on a souvent besoin d’un plus petit que soi.|une fable|un conte|une légende|@f
Une grenouille veut être aussi grosse qu’un bœuf. Elle gonfle et elle éclate ! Mieux vaut rester soi-même.|une fable|un conte|une légende|@f
Deux chèvres se croisent sur un pont étroit. Aucune ne recule : elles tombent. Trop d’orgueil fait tomber.|une fable|un conte|une légende|@f
On raconte qu’un monstre vit au fond du loch Ness, en Écosse.|une légende|un conte|une fable|@l
On raconte que l’enchanteur Merlin dort encore dans la forêt de Brocéliande, en Bretagne.|une légende|un conte|une fable|@l
Dans le Jura, on raconte qu’un serpent ailé porte un rubis sur le front : c’est la Vouivre.|une légende|un conte|une fable|@l`);
add('G3-269', 'cote', { cols: 3 }, `
R DUR|? Quel livre est-ce ?|un roman|un conte|un documentaire|@l
C AND|? Quel livre est-ce ?|un conte|un roman|un documentaire|@l
P HUG|? Quel livre est-ce ?|des poèmes|un roman|un documentaire|@l
BD TOU|? Quel livre est-ce ?|une bande dessinée|un roman|un documentaire|@l
A LIO|? Quel livre est-ce ?|un album|un roman|un documentaire|@l
551.2 VOL|? Quel livre est-ce ?|un documentaire|un roman|un album|@d
598 AIG|? Quel livre est-ce ?|un documentaire|un conte|un album|@d
796 JUD|? Quel livre est-ce ?|un documentaire|un roman|un conte|@d
523 PLA|? Quel livre est-ce ?|un documentaire|un album|un roman|@d`);
/* ---------------- 15. Écrire pour être lu, débattre */
add('G3-704', 'lecteur', { cols: 2 }, `
T’as vu le score ? On a gagné, viens vite !|? À qui est-ce écrit ?|à un copain|à la directrice|à la mairie|@c
Salut ! Je t’attends près du toboggan.|? À qui est-ce écrit ?|à un copain|à la mairie|à la directrice|@c
Tu viens jouer chez moi ? J’ai un nouveau jeu !|? À qui est-ce écrit ?|à un copain|à la directrice|à la mairie|@c
Coucou ! Tu me gardes une place dans le bus ?|? À qui est-ce écrit ?|à un copain|à la mairie|à la directrice|@c
Madame, notre ballon est dans la cour fermée. Pourriez-vous ouvrir la grille ?|? À qui est-ce écrit ?|à la directrice|à la mairie|à un copain|@m
Madame la Maire, pourriez-vous réparer le banc de la place ?|? À qui est-ce écrit ?|à la mairie|à un copain|à mon frère|@m
Monsieur le Maire, pourriez-vous nous prêter la salle des fêtes ?|? À qui est-ce écrit ?|à la mairie|à ma sœur|à un copain|@m
Chers parents, la photo de classe aura lieu jeudi.|? À qui est-ce écrit ?|aux familles|à un copain|à la mairie|@p
Chers parents, merci de prévoir des bottes pour la sortie.|? À qui est-ce écrit ?|aux familles|à la mairie|à un copain|@p`);
add('G3-706', 'infini3', { cols: 2, col: 1 }, `
Coupez le carton.|Couper le carton.|Coupe le carton.|Coupé le carton.|@e
Percez deux trous.|Percer deux trous.|Perce deux trous.|Percé deux trous.|@e
Attachez le fil.|Attacher le fil.|Attache le fil.|Attaché le fil.|@e
Tu mesures la planche.|Mesurer la planche.|Mesure la planche.|Mesuré la planche.|@e
Tu découpes le cercle.|Découper le cercle.|Découpe le cercle.|Découpé le cercle.|@e
Tu remplis le verre.|Remplir le verre.|Remplis le verre.|Remplire le verre.|@i
Prenez un pinceau.|Prendre un pinceau.|Prends un pinceau.|Prender un pinceau.|@i
Tu fais une boule.|Faire une boule.|Fais une boule.|Fair une boule.|@i
Finissez le bord.|Finir le bord.|Finis le bord.|Finire le bord.|@i`);
add('G3-694', 'arg3', { cols: 2, order: ['pour', 'contre', 'hors sujet'] }, `
Faut-il un potager à l’école ?|? « On apprend comment poussent les légumes. »|pour|contre|hors sujet|@p
Faut-il un potager à l’école ?|? « Nous mangerions nos propres tomates. »|pour|contre|hors sujet|@p
Faut-il un potager à l’école ?|? « Personne ne l’arrosera pendant les vacances. »|contre|pour|hors sujet|@c
Faut-il un potager à l’école ?|? « Ma tante a un tracteur rouge. »|hors sujet|pour|contre|@h
Faut-il venir à l’école à vélo ?|? « Le vélo est bon pour la santé. »|pour|contre|hors sujet|@p
Faut-il venir à l’école à vélo ?|? « La route est dangereuse pour les cyclistes. »|contre|pour|hors sujet|@c
Faut-il venir à l’école à vélo ?|? « Mon vélo a une sonnette bleue. »|hors sujet|pour|contre|@h
Faut-il éteindre les écrans le soir ?|? « On s’endort plus vite. »|pour|contre|hors sujet|@p
Faut-il éteindre les écrans le soir ?|? « Un film en famille fait plaisir à tous. »|contre|pour|hors sujet|@c
Faut-il éteindre les écrans le soir ?|? « La télévision est dans le salon. »|hors sujet|pour|contre|@h
Faut-il goûter à la récréation ?|? « Certains ont faim à dix heures. »|pour|contre|hors sujet|@p
Faut-il goûter à la récréation ?|? « On n’a plus faim à midi. »|contre|pour|hors sujet|@c
Faut-il goûter à la récréation ?|? « La cour a deux arbres. »|hors sujet|pour|contre|@h`);
add('G3-683', 'ouverte', { cols: 2, col: 1 }, `
Tu interroges la boulangère.|Comment faites-vous le pain ?|Aimez-vous le pain ?|Avez-vous un four ?
Tu interroges le facteur.|Que faites-vous quand il neige ?|Avez-vous un vélo ?|Aimez-vous la pluie ?
Tu interroges la pompière.|Pourquoi avez-vous choisi ce métier ?|Avez-vous un casque ?|Avez-vous déjà eu peur ?
Tu interroges le jardinier.|Comment protégez-vous les fleurs ?|Avez-vous des roses ?|Aimez-vous le jardin ?
Tu interroges la vétérinaire.|Comment calmez-vous un chat ?|Soignez-vous des vaches ?|Avez-vous un chien ?
Tu interroges le cuisinier.|Que préparez-vous le lundi ?|Aimez-vous les frites ?|Est-ce difficile ?
Tu interroges la conductrice du bus.|Pourquoi aimez-vous conduire ?|Le bus est-il grand ?|Êtes-vous fatiguée ?
Tu interroges le musicien.|Comment avez-vous appris le violon ?|Jouez-vous tous les jours ?|Avez-vous un piano ?`);
/* where the right answer stands (0 = first), for the cards whose drawn place repeated through a whole part */
const PLACE = {
  'Avant, nous _ voisins.|étions': 2,
  'Demain, mes amis _ là.|seront': 1,
  'Hier, vous _ un cadeau.|avez eu': 1,
  '551.2 VOL|un documentaire': 0,
  'Percez deux trous.|Percer deux trous.': 1,
  'Hier, elles _ la mer.|ont vu': 2,
  'ton ancien cahier bleu|tes anciens cahiers bleus': 0,
  'Léa trébuche sur une racine et se rattrape à une branche.|perdre l’équilibre': 0,
  'Tu découpes le cercle.|Découper le cercle.': 2,
  'Tu interroges la boulangère.|Comment faites-vous le pain ?': 0,
  'Hier, vous _ rester.|avez voulu': 1,
  'Derrière la haie, un jeune renard guette.|un jeune renard': 1,
};
for (const k of Object.keys(PLACE)) { const it = D.filter((x) => x.top + '|' + x.opts[0] === k); if (it.length !== 1 || it[0].order) throw new Error('PLACE: ' + k); it[0].place = PLACE[k]; }
/* les tâches d'écriture (grille de l'enseignant): rubrics/fr.json names them */
const WRITE = {
  // lecture à voix haute, une minute, écoutée par l'enseignant (« Titre. Texte. ») : même nombre de mots en A et en B
  'G3-267': [['lecture:grenier', 'Le bruit du grenier. Depuis trois nuits, Hugo entend un bruit étrange au-dessus de sa chambre. On dirait que quelqu’un marche à petits pas. Ce soir, il prend sa lampe et monte les vieux escaliers. Son cœur bat très fort. Il pousse la porte : elle grince. Dans un coin, deux yeux dorés brillent. « Qui est là ? » demande Hugo. Personne ne répond. Il avance encore et découvre une petite chouette, posée sur un tas d’anciens journaux. Elle a une aile blessée. Hugo appelle ses parents. Ils installent l’oiseau dans une boîte, avec un linge bien chaud. Demain, une vétérinaire viendra. Avant de dormir, Hugo murmure : « Courage, petite chouette, tu voleras bientôt ! »'],
    ['lecture:plage', 'La lumière de la plage. Depuis trois soirs, Lina aperçoit une lueur étrange au bout de la plage. On dirait que quelqu’un agite une petite lanterne. Ce soir, elle met ses bottes et suit les grands rochers. Son cœur bat très fort. Elle grimpe sur une pierre : elle glisse. Dans un trou, deux yeux ronds brillent. « Qui est là ? » demande Lina. Personne ne répond. Elle avance encore et découvre un jeune phoque, posé sur un tas d’algues vertes. Il a une nageoire blessée. Lina appelle ses oncles. Ils restent à distance et téléphonent au centre de soins. Demain, une soigneuse viendra. Avant de rentrer, Lina murmure : « Courage, petit phoque, tu nageras bientôt ! »']],
  // une lettre imprimée en scripte, à copier en cursive avec sa mise en page
  'G3-058': [['copie3:mamie', 'Lundi 7 décembre / Chère Mamie, / Ce matin, la neige est tombée sur le village. Nous avons fait un grand bonhomme devant l’école. Il porte ton vieux chapeau ! / Je t’embrasse, / Malo'],
    ['copie3:papi', 'Mardi 8 décembre / Cher Papi, / Ce soir, le vent a soufflé sur le jardin. Nous avons trouvé une petite chouette dans la grange. Elle dort dans ton vieux panier ! / Je t’embrasse, / Nina']],
  'G3-702': [['recit3:sorciere', 'Personnage : une petite sorcière. Lieu : sur un marché. Problème : son balai refuse de voler.'], ['recit3:marin', 'Personnage : un jeune marin. Lieu : sur une île. Problème : son bateau a disparu.']],
  // lecture préparée, avec l'expression, écoutée par l'enseignant
  'G3-689': [['lecture:pie', 'La pie et la bague. Un matin, une pie trouve une bague dans l’herbe. « Quelle merveille ! s’écrie-t-elle. Me voilà reine ! » Elle la pose sur sa tête et saute de branche en branche. « Saluez-moi ! » crie-t-elle aux moineaux. Les moineaux rient tout bas. Soudain, le vent se lève. La bague glisse, roule… et tombe dans la rivière. « Oh non ! » gémit la pie. Une grenouille sort la tête de l’eau. « Est-ce à toi, cette petite roue ? » demande-t-elle. La pie réfléchit. « Garde-la, soupire-t-elle. Sans couronne, je vole bien mieux ! »'],
    ['lecture:ane', 'L’âne et le chapeau. Un matin, un âne trouve un chapeau sur le chemin. « Quelle chance ! s’écrie-t-il. Me voilà savant ! » Il le pose sur ses oreilles et marche au milieu de la route. « Écoutez-moi ! » crie-t-il aux poules. Les poules rient tout bas. Soudain, la pluie commence. Le chapeau s’alourdit, penche… et lui couvre les yeux. « Oh non ! » gémit l’âne. Un escargot sort la tête de sa coquille. « Est-ce à toi, cette grande maison ? » demande-t-il. L’âne réfléchit. « Garde-la, soupire-t-il. Sans chapeau, je vois bien mieux ! »']],
  // des notes à transformer en compte rendu : aller et venir demandent être, les autres avoir ; mêmes verbes en A et en B
  'G3-703': [['compte3:verger', 'Mardi matin, la classe de CE2, au verger : aller en car, voir un écureuil, ramasser des pommes, faire du jus, goûter le jus.'],
    ['compte3:moulin', 'Jeudi matin, la classe de CE2, au moulin : aller en car, voir un héron, écraser du blé, faire du pain, goûter le pain.']],
  'G3-457': [['lettre3:banc', 'Ta classe voudrait un banc sous les arbres de la cour. Écris une lettre à la mairie.'], ['lettre3:boite', 'Ta classe voudrait une boîte à livres devant l’école. Écris une lettre à la mairie.']],
};
module.exports = { ITEMS: D, WRITE };
if (require.main === module) { const w = (s) => s.replace(/[«»—…!?:;.,]/g, ' ').trim().split(/\s+/).length; for (const [k, v] of Object.entries(WRITE)) console.log(k, v.map((x) => w(x[1])).join(' ')); const n = {}; for (const x of D) { const k = x.type + ' ' + x.fu; n[k] = n[k] || {}; n[k][x.kind || '-'] = (n[k][x.kind || '-'] || 0) + 1; } console.log(n); }
