/**
 * fr-lit-k.js: the words, sentences and questions of the French grande section pages (batch fr-lit-k, 2026-12-22). Written in
 * French for children of five and six; nothing is translated. Picture words come from fr-lit-1-imagier.js (every picture was
 * looked at beside its word). Stories, poems and tales: fr-lit-k-textes.js.
 */
'use strict';
const I = require('./fr-lit-1-imagier.js');
/** pictures that the CP picture book does not have */
const MORE = {
  'riz': 'sachunterricht/schale-reis', 'petits pois': 'At the Supermarket/peas', 'chou-fleur': 'vegetables/cauliflower', 'paon': 'birds 2/peacock', 'chauve-souris': 'forest creatures/bat',
  'cerf-volant': 'toys/kite', 'doudou': 'toys/teddy_bear', 'cubes': 'toys/blocks', 'balle': 'toys/ball', 'réveil': 'around the house/alarm_clock', 'téléphone': 'around the house/telephone', 'aspirateur': 'sachunterricht/dammsugare',
  'camion de pompiers': 'vehicles/fire_truck', 'bébé': 'toys/baby', 'balayette': 'around the house/broom', 'baguette magique': 'accessories/wand', 'gâteau d’anniversaire': 'sachunterricht/geburtstagstorte', 'cartable': 'classroom/backpack',
  'tableau': 'classroom/whiteboard', 'pingouin': 'winter/penguin', 'bibliothèque': 'sachunterricht/buecherei', 'bonhomme de neige': 'winter/snowman', 'lavabo': 'around the house/sink', 'puzzle': 'activities/puzzle', 'arrosoir': 'around the house/watering_can',
  'pansement': 'hospital/bandage', 'château de sable': 'summer/sandcastle', 'baskets': 'sachunterricht/gympasko', 'yaourt': 'breakfast/yoghurt', 'réfrigérateur': 'around the house/fridge', 'bac à sable': 'toys/sandbox', 'thermomètre': 'hospital/thermometer', 'fourchette ': 'around the house/fork',
  'coccinelle': 'Things That Fly/ladybug', 'feutre': 'classroom/marker', 'chaton': 'sachunterricht/kattunge', 'brosse à dents': 'around the house/toothbrush', 'brosse': 'around the house/brush', 'orage': 'weather/thunderstorm', 'arc-en-ciel': 'weather/rainbow', 'neige': 'weather/snowflake', 'chaussons': 'clothing/slippers',
};
const P = (x) => { if (MORE[x]) return MORE[x]; const e = I[x]; if (!e) throw new Error('fr-lit-k bank: no picture for ' + x); return e.p.replace(/^art:/, 'sachunterricht/'); };
const w = (x) => [x, P(x)];
const ws = (s) => s.split(',').map((x) => w(x.trim()));

/* ================================================================ se présenter, écouter, parler */
const SETS = [['LÉA', 'LÉO', 'LINA'], ['MALO', 'MILA', 'MARIUS'], ['JEANNE', 'JULES', 'JADE'], ['NOÉ', 'NINA', 'NOAH'], ['INÈS', 'IRIS', 'ILAN'], ['KARIM', 'KENZA', 'KILIAN'], ['AWA', 'ADAM', 'ALICE'], ['ÉLISE', 'EMMA', 'ÉTHAN'], ['CHLOÉ', 'CAMILLE', 'CLÉMENT'], ['SOFIA', 'SACHA', 'SAMI'], ['TOM', 'THÉO', 'TESSA'], ['HUGO', 'HANNA', 'HÉLÈNE'], ['ROSE', 'RAYAN', 'ROMANE'], ['PAUL', 'PABLO', 'PALOMA']];
const SCENEW = { bonjour: 'l’arrivée à l’école', aurevoir: 'le départ de l’école', merci: 'le cadeau', pardon: 'la tour tombée', bonnenuit: 'le coucher', bonappetit: 'le repas', anniversaire: 'l’anniversaire', svp: 'la colle', atchoum: 'l’enfant qui éternue', jemappelle: 'la rencontre' };
const sc = (id) => [SCENEW[id], 's:' + id];
const all10 = Object.keys(SCENEW);
const near = { bonjour: ['aurevoir', 'jemappelle'], aurevoir: ['bonjour'], merci: ['svp', 'anniversaire'], pardon: [], bonnenuit: [], bonappetit: [], anniversaire: ['merci'], svp: ['merci'], atchoum: [], jemappelle: ['bonjour'] };
const POLI = [
  ['bonjour', '« Bonjour, maîtresse ! »'], ['aurevoir', '« Au revoir, à demain ! »'], ['merci', '« Oh, merci beaucoup ! »'], ['pardon', '« Pardon, je ne l’ai pas fait exprès. »'], ['bonnenuit', '« Bonne nuit, fais de beaux rêves ! »'],
  ['bonappetit', '« Bon appétit ! »'], ['anniversaire', '« Joyeux anniversaire ! »'], ['svp', '« Est-ce que je peux l’avoir, s’il te plaît ? »'], ['atchoum', '« À tes souhaits ! »'], ['jemappelle', '« Je m’appelle Inès. Et toi ? »'],
].map(([id, say]) => ({ say, r: sc(id), x: all10.filter((o) => o !== id && !near[id].includes(o)).map(sc), key: SCENEW[id] }));
const TU = [['ines', 'Inès'], ['malo', 'Malo'], ['lea', 'Léa'], ['karim', 'Karim'], ['jeanne', 'Jeanne'], ['noe', 'Noé'], ['awa', 'Awa']].map(([k, n]) => ({ w: n + ', de la classe', pic: 'd:head-' + k, say: `C’est ${n}, de la classe. Que dis-tu ?` }));
const VOUS = [['le boulanger', 'occupations/baker'], ['le docteur', 'occupations/doctor'], ['le facteur', 'occupations/mail_carrier'], ['le pompier', 'occupations/firefighter'], ['la bibliothécaire', 'occupations/librarian'], ['le jardinier du parc', 'occupations/gardener'], ['l’infirmière', 'hospital/nurse'], ['la policière', 'occupations/police_officer']].map(([n, p]) => ({ w: n, pic: p, say: `C’est ${n}. Que dis-tu ?` }));
const REPONDRE = [
  { say: 'Comment t’appelles-tu ?', right: 'Je m’appelle Léa.', wrong: ['J’ai cinq ans.', 'Oui, un peu.'] }, { say: 'Quel âge as-tu ?', right: 'J’ai cinq ans.', wrong: ['Je m’appelle Karim.', 'Ça va bien.'] },
  { say: 'Comment vas-tu ?', right: 'Je vais bien, merci.', wrong: ['J’habite ici.', 'C’est un vélo.'] }, { say: 'Où habites-tu ?', right: 'J’habite près de l’école.', wrong: ['J’aime le chocolat.', 'J’ai six ans.'] },
  { say: 'À quoi aimes-tu jouer ?', right: 'J’aime jouer aux cubes.', wrong: ['Je suis dans la cour.', 'Je m’appelle Awa.'] }, { say: 'Avec qui viens-tu à l’école ?', right: 'Je viens avec ma grande sœur.', wrong: ['Je viens le matin.', 'J’ai un cartable bleu.'] },
  { say: 'Qu’est-ce que tu aimes manger ?', right: 'J’aime les fraises.', wrong: ['Je mange à midi.', 'J’ai bien dormi.'] }, { say: 'Est-ce que tu veux jouer avec moi ?', right: 'Oui, d’accord !', wrong: ['J’ai cinq ans.', 'C’est mercredi.'] },
];

/* rules: what the picture shows, what would be right instead */
const REGLE = { doigt: 'elle lève le doigt pour demander la parole', ecoute: 'il écoute celle qui parle', attend: 'ils attendent leur tour', regarde: 'ils regardent la maîtresse qui parle', coupe: 'il coupe la parole', crie: 'il crie trop fort', dos: 'il tourne le dos à celle qui parle', jouet: 'il joue pendant que l’autre parle' };
const BONNE = ['doigt', 'ecoute', 'attend', 'regarde'], MAUVAISE = ['coupe', 'crie', 'dos', 'jouet'];
const AULIEU = [
  { lead: 's:coupe', say: 'Noé parle en même temps que Léa. Que doit-il faire ?', r: ['attendre son tour', 's:attend'], x: [['crier', 's:crie'], ['tourner le dos', 's:dos']] },
  { lead: 's:dos', say: 'Malo tourne le dos à Jeanne qui parle. Que doit-il faire ?', r: ['regarder la personne qui parle', 's:regarde'], x: [['crier', 's:crie'], ['jouer', 's:jouet']] },
  { lead: 's:jouet', say: 'Noé joue pendant qu’Inès parle. Que doit-il faire ?', r: ['écouter', 's:ecoute'], x: [['couper la parole', 's:coupe'], ['tourner le dos', 's:dos']] },
  { lead: 's:crie', say: 'Karim crie pour avoir la parole. Que doit-il faire ?', r: ['lever le doigt', 's:doigt'], x: [['jouer', 's:jouet'], ['couper la parole', 's:coupe']] },
];

/* noises: what the adult says or plays, a group g of noises that sound alike */
const S = (word, say, kind, g) => ({ w: word, pic: P(word), say, kind, g: g || word });
const BRUITS = [
  S('chat', 'Miaou, miaou !', 'b'), S('chien', 'Ouaf, ouaf !', 'b'), S('vache', 'Meuh !', 'b'), S('mouton', 'Bêêê, bêêê !', 'b', 'be'), S('coq', 'Cocorico !', 'b'), S('canard', 'Coin, coin !', 'b', 'coin'), S('cochon', 'Groin, groin !', 'b', 'coin'), S('abeille', 'Bzzz, bzzz…', 'b', 'bzz'),
  S('hibou', 'Hou, hou…', 'b'), S('grenouille', 'Côa, côa !', 'b', 'coin'), S('âne', 'Hi-han, hi-han !', 'b'), S('oiseau', 'Cui, cui, cui !', 'b'), S('serpent', 'Ssssss…', 'b'), S('bébé', 'Ouin, ouin !', 'b', 'coin'),
  S('camion de pompiers', 'Pin-pon, pin-pon !', 'c'), S('train', 'Tchou, tchou !', 'c'), S('réveil', 'Dring, dring !', 'c', 'dring'), S('cloche', 'Ding, dong !', 'c', 'ding'), S('tambour', 'Boum, boum, boum !', 'c'), S('pluie', 'Plic, ploc, plic, ploc…', 'c'),
  S('moto', 'Vroum, vroum !', 'c'), S('horloge', 'Tic, tac, tic, tac…', 'c'), S('marteau', 'Pan, pan, pan !', 'c'), S('ciseaux', 'Clic, clac, clic !', 'c', 'clic'), S('voiture', 'Tut, tut !', 'c', 'vroum'), S('téléphone', 'Drrring… Allô ?', 'c', 'dring'), S('aspirateur', 'Vououou…', 'c', 'vou'),
];
const VOIX = {
  chuchoter: [['bébé', 'Le bébé vient de s’endormir. J’appelle doucement mon frère.'], ['bibliothèque', 'À la bibliothèque, je demande où est l’album du loup.'], ['oreille', 'Je dis un secret à mon amie.'], ['chaton', 'Le chaton dort sur mes genoux. Je dis : « Regarde ! »'], ['écureuil', 'Un écureuil est tout près. Je le montre à Papi sans lui faire peur.'], ['hibou', 'C’est la nuit, tout le monde dort. Je demande un verre d’eau.']],
  parler: [['téléphone', 'Je raconte ma journée au téléphone.'], ['baguette', 'J’achète une baguette à la boulangerie.'], ['domino', 'J’explique la règle du jeu à un camarade.'], ['docteur', 'Le docteur me demande où j’ai mal. Je réponds.'], ['livre', 'Je raconte mon livre à toute la classe.'], ['pain', 'À table, je demande du pain à ma voisine.']],
  chanter: [['gâteau d’anniversaire', 'Tout le monde fête les six ans de Noé avec la musique.'], ['guitare', 'La maîtresse prend sa guitare et commence une comptine.'], ['poupée', 'Je berce ma poupée avec une petite musique.'], ['piano', 'Le piano joue l’air que nous connaissons par cœur.'], ['tambour', 'Le tambour donne le rythme. Toute la chorale commence.'], ['maîtresse', 'La maîtresse nous apprend un nouvel air.']],
  crier: [['ballon', 'Dehors, le vent emporte mon ballon. J’appelle mon ami, tout au bout de la cour.'], ['balle', 'La balle roule vers la route. Je préviens mon petit frère : « Stop ! »'], ['forêt', 'Je suis perdue dans la forêt. J’appelle pour qu’on me trouve.'], ['vague', 'Une grosse vague arrive. Je préviens ma cousine, loin sur la plage.'], ['rivière', 'Mon ami est de l’autre côté de la rivière. Je l’appelle.'], ['fusée', 'Dans la cour, nous jouons à la fusée : « Trois, deux, un, zéro, partez ! »']],
};

/* ================================================================ les mots, les syllabes */
/** sentences: every written word is a counter; ’ = a word without its last letter counts as a word */
const PHRASES = [
  [['Le', 'chat', 'dort.'], 'chat'], [['La', 'vache', 'broute.'], 'vache'], [['Le', 'train', 'arrive.'], 'train'], [['La', 'lune', 'brille.'], 'lune'], [['Mon', 'ballon', 'roule.'], 'ballon'], [['Le', 'lapin', 'saute.'], 'lapin'], [['La', 'cloche', 'sonne.'], 'cloche'], [['Le', 'bébé', 'pleure.'], 'bébé'],
  [['Le', 'chien', 'court', 'vite.'], 'chien'], [['La', 'poule', 'a', 'faim.'], 'poule'], [['Le', 'coq', 'chante', 'fort.'], 'coq'], [['Le', 'canard', 'nage', 'bien.'], 'canard'], [['Mon', 'pull', 'est', 'chaud.'], 'pull'], [['Le', 'renard', 'dort', 'encore.'], 'renard'], [['La', 'soupe', 'est', 'chaude.'], 'soupe'], [['Ma', 'moto', 'roule', 'vite.'], 'moto'],
  [['La', 'souris', 'mange', 'du', 'fromage.'], 'souris'], [['Le', 'loup', 'sort', 'du', 'bois.'], 'loup'], [['Le', 'boulanger', 'vend', 'du', 'pain.'], 'boulanger'], [['La', 'tortue', 'marche', 'très', 'lentement.'], 'tortue'], [['Le', 'pompier', 'grimpe', 'très', 'vite.'], 'pompier'], [['Le', 'singe', 'mange', 'une', 'banane.'], 'singe'],
  [['Le', 'canard', 'nage', 'sur', 'le', 'lac.'], 'canard'], [['Le', 'train', 'passe', 'sur', 'le', 'pont.'], 'train'], [['La', 'maîtresse', 'lit', 'un', 'gros', 'livre.'], 'maîtresse'], [['Le', 'chat', 'dort', 'sur', 'le', 'lit.'], 'chat'], [['Le', 'jardinier', 'arrose', 'toutes', 'les', 'fleurs.'], 'jardinier'], [['Le', 'papillon', 'se', 'pose', 'sur', 'ma', 'main.'], 'papillon'],
].map(([m, p]) => ({ m, w: p, pic: P(p) }));
const ELISION = [
  [['L’', 'abeille', 'vole', 'vers', 'la', 'fleur.'], 'abeille'], [['L’', 'ours', 'dort', 'dans', 'la', 'forêt.'], 'ours'], [['L’', 'avion', 'passe', 'dans', 'le', 'ciel.'], 'avion'], [['L’', 'escargot', 'avance', 'sous', 'la', 'pluie.'], 'escargot'],
  [['L’', 'âne', 'mange', 'une', 'carotte.'], 'âne'], [['L’', 'écureuil', 'grimpe', 'dans', 'l’', 'arbre.'], 'écureuil'], [['J’', 'ai', 'un', 'beau', 'vélo.'], 'vélo'], [['J’', 'aime', 'la', 'tarte.'], 'tarte'],
].map(([m, p]) => ({ m, w: p, pic: P(p) }));
/** oral syllables; the words of one syllable and of three or four; no word whose count changes from north to south, except the two at the end */
const COURTS = ws('train,ours,bus,lit,sac,pain,chat,nez,loup,coq,dent,pied,bol,main,pont,feu').map((x) => ({ w: x[0], pic: x[1], s: 1, syl: x[0] }));
const MOYENS = ws('lapin,mouton,bateau,ballon,cochon,gâteau,tapis,souris,chapeau,poisson,robot,citron,radis,balai,pompier').map((x) => ({ w: x[0], pic: x[1], s: 2, syl: I[x[0]].s }));
const LONGS = [['parapluie', 'pa-ra-pluie'], ['éléphant', 'é-lé-phant'], ['pantalon', 'pan-ta-lon'], ['toboggan', 'to-bo-ggan'], ['kangourou', 'kan-gou-rou'], ['hérisson', 'hé-ri-sson'], ['champignon', 'cham-pi-gnon'], ['escargot', 'es-car-got'], ['chocolat', 'cho-co-lat'], ['cheminée', 'che-mi-née'], ['perroquet', 'pe-rro-quet'], ['tabouret', 'ta-bou-ret'], ['domino', 'do-mi-no'], ['tournesol', 'tour-ne-sol'], ['rhinocéros', 'rhi-no-cé-ros'], ['télévision', 'té-lé-vi-sion'], ['épouvantail', 'é-pou-van-tail'], ['médicament', 'mé-di-ca-ment'], ['coccinelle', 'co-cci-nelle'], ['hippopotame', 'hi-ppo-po-tame']].map(([x, syl]) => ({ w: x, pic: P(x), s: syl.split('-').length, syl }));

/** first or last syllable: the model and the pictures that share it */
const ATTAQUE = { cha: 'chapeau,chameau', mou: 'mouton,moulin,mouchoir', pa: 'papillon,parapluie,panier', ba: 'bateau,ballon,balai', la: 'lapin,lama', ca: 'canard,canapé,camion', ro: 'robot,robinet', pou: 'poupée,poussin', cou: 'couteau,coussin', ra: 'radis,râteau', do: 'domino,dauphin', pan: 'panda,pantalon', si: 'citron,ciseaux,sifflet', ta: 'tapis,tabouret', é: 'éléphant,écureuil', chan: '' };
const FINALE = { to: 'bateau,gâteau,marteau,couteau,château,manteau', pin: 'lapin,sapin', lon: 'ballon,melon,pantalon', sin: 'poussin,coussin', sson: 'poisson,hérisson', gnon: 'champignon,oignon', no: 'piano,domino', bou: 'hibou', lo: 'vélo,stylo', pan: 'serpent', do: 'cadeau,rideaux', lier: 'collier,escalier', ri: 'souris', po: 'chapeau', mi: 'fourmi', fin: 'dauphin' };
delete ATTAQUE.chan; ATTAQUE.cha = 'chapeau,chat';
const SONSYL = { cha: 'cha', mou: 'mou', pa: 'pa', ba: 'ba', la: 'la', ca: 'ca', ro: 'ro', pou: 'pou', cou: 'cou', ra: 'ra', do: 'do', pan: 'pan', si: 'si', ta: 'ta', é: 'é', to: 'to', pin: 'pin', lon: 'lon', sin: 'sin', sson: 'son', gnon: 'gnon', no: 'no', lo: 'lo', lier: 'lié' };
/** every syllable a word has, by ear, so that no wrong picture shares one */
const OREILLE = { chapeau: 'cha po', chat: 'cha', mouton: 'mou ton', moulin: 'mou lin', mouchoir: 'mou choir', papillon: 'pa pi yon', parapluie: 'pa ra pluie', panier: 'pa nié', bateau: 'ba to', ballon: 'ba lon', balai: 'ba lè', lapin: 'la pin', lama: 'la ma', canard: 'ca nar', canapé: 'ca na pé', camion: 'ca mion', robot: 'ro bo', robinet: 'ro bi nè', poupée: 'pou pé', poussin: 'pou sin', couteau: 'cou to', coussin: 'cou sin', radis: 'ra di', râteau: 'ra to', domino: 'do mi no', dauphin: 'do fin', panda: 'pan da', pantalon: 'pan ta lon', citron: 'si tron', ciseaux: 'si zo', sifflet: 'si flè', tapis: 'ta pi', tabouret: 'ta bou rè', éléphant: 'é lé fan', écureuil: 'é cu reuil', gâteau: 'ga to', marteau: 'mar to', château: 'cha to', manteau: 'man to', sapin: 'sa pin', melon: 'me lon', poisson: 'poi son', hérisson: 'é ri son', champignon: 'cham pi gnon', oignon: 'o gnon', piano: 'pia no', vélo: 'vé lo', stylo: 'sti lo', cadeau: 'ca do', rideaux: 'ri do', collier: 'co lié', escalier: 'es ca lié', souris: 'sou ri', serpent: 'ser pan', fourmi: 'four mi', hibou: 'i bou', cochon: 'co chon', requin: 're quin', tortue: 'tor tu', kiwi: 'ki oui', croissant: 'croi san', dragon: 'dra gon', escargot: 'es car go', bonbon: 'bon bon', cahier: 'ca yé', crayon: 'cré yon', fusée: 'fu zé', biberon: 'bi bron', tracteur: 'trac teur', pinceau: 'pin so', perroquet: 'pè ro què', kangourou: 'can gou rou', chocolat: 'cho co la', toboggan: 'to bo gan', cheval: 'che val', docteur: 'doc teur', tambour: 'tan bour', igloo: 'i glou', oiseau: 'oi zo', cheminée: 'che mi né', chaton: 'cha ton', violon: 'vio lon', jambon: 'jan bon', robe: 'robe', pompier: 'pon pié', papier: 'pa pié' };

/** words inside words: { w, gone, left } by ear */
const SYL = [
  { w: 'chapeau', at: 'fin', gone: 'peau', left: 'chat' }, { w: 'ciseaux', at: 'fin', gone: 'seaux', left: 'scie' }, { w: 'citron', at: 'fin', gone: 'tron', left: 'scie' }, { w: 'fourmi', at: 'fin', gone: 'mi', left: 'four' }, { w: 'pinceau', at: 'fin', gone: 'seau', left: 'pain' }, { w: 'poireau', at: 'fin', gone: 'reau', left: 'petits pois', said: 'pois' }, { w: 'rideaux', at: 'fin', gone: 'deau', left: 'riz' }, { w: 'poisson', at: 'fin', gone: 'son', left: 'petits pois', said: 'pois' }, { w: 'chaton', at: 'fin', gone: 'ton', left: 'chat' },
  { w: 'lapin', at: 'début', gone: 'la', left: 'pain' }, { w: 'sapin', at: 'début', gone: 'sa', left: 'pain' }, { w: 'pinceau', at: 'début', gone: 'pin', left: 'seau' }, { w: 'kangourou', at: 'début', gone: 'kan-gou', left: 'roue' }, { w: 'cheminée', at: 'début', gone: 'che-mi', left: 'nez' }, { w: 'pompier', at: 'début', gone: 'pom', left: 'pied' }, { w: 'toboggan', at: 'début', gone: 'to-bo', left: 'gant' }, { w: 'parapluie', at: 'début', gone: 'pa-ra', left: 'pluie' }, { w: 'serpent', at: 'début', gone: 'ser', left: 'paon' }, { w: 'chauve-souris', at: 'début', gone: 'chauve', left: 'souris' }, { w: 'balai', at: 'début', gone: 'ba', left: 'lait' },
].map((x) => ({ ...x, pic: P(x.w), r: [x.said || x.left, P(x.left)] }));
const SYLX = ws('clé,lune,bol,vélo,moto,tasse,robe,cœur,fleur,bus,livre,cube,cloche,sac,lit,main,arbre,montre,vache,table');
/** two syllables said the wrong way round: the child turns them */
const INVERSE = [['pin … la', 'lapin'], ['ton … mou', 'mouton'], ['teau … ba', 'bateau'], ['lon … ba', 'ballon'], ['to … mo', 'moto'], ['lo … vé', 'vélo'], ['sson … poi', 'poisson'], ['pis … ta', 'tapis'], ['chon … co', 'cochon'], ['bot … ro', 'robot'], ['ma … la', 'lama'], ['teau … gâ', 'gâteau']].map(([say, x]) => ({ say: `Je dis à l’envers : ${say}. Quel est le mot ?`, r: w(x), key: x }));

/** verbs to mime and the animal that moves so */
const VERBES = [
  { v: 'ramper', say: 'Rampe sur le ventre ! Quel animal rampe toujours, parce qu’il n’a pas de pattes ?', r: w('serpent'), x: ws('cheval,oiseau,kangourou,canard') }, { v: 'bondir', say: 'Bondis très loin, les pieds joints ! Quel animal bondit et porte son petit dans une poche ?', r: w('kangourou'), x: ws('tortue,vache,serpent,éléphant') },
  { v: 'voler', say: 'Bats des ailes et vole ! Quel animal vole de fleur en fleur ?', r: w('papillon'), x: ws('cochon,cheval,tortue,lapin') }, { v: 'nager', say: 'Nage avec les bras ! Quel animal nage et respire sous l’eau ?', r: w('poisson'), x: ws('poule,chat,papillon,mouton') },
  { v: 'galoper', say: 'Galope comme au manège ! Quel animal galope, et on peut monter sur son dos ?', r: w('cheval'), x: ws('poule,serpent,escargot,poisson') }, { v: 'grimper', say: 'Grimpe avec les mains et les pieds ! Quel animal grimpe aux arbres avec ses noisettes ?', r: w('écureuil'), x: ws('vache,poisson,cochon,mouton') },
  { v: 'glisser', say: 'Glisse doucement, sans lever les pieds ! Quel animal glisse en laissant une trace brillante ?', r: w('escargot'), x: ws('coq,girafe,chien,lion') }, { v: 'se balancer', say: 'Balance-toi, les bras en l’air ! Quel animal se balance de branche en branche ?', r: w('singe'), x: ws('baleine,mouton,hérisson,canard') },
  { v: 'sauter', say: 'Accroupis-toi et saute ! Quel animal saute de feuille en feuille sur la mare ?', r: w('grenouille'), x: ws('éléphant,vache,girafe,lion') }, { v: 'se dandiner', say: 'Dandine-toi, les pieds écartés ! Quel animal se dandine sur la glace ?', r: w('pingouin'), x: ws('serpent,girafe,abeille,cheval') },
  { v: 'plonger', say: 'Plonge, les mains en avant ! Quel animal saute hors de la mer et replonge ?', r: w('dauphin'), x: ws('coq,lapin,hérisson,mouton') }, { v: 'marcher lourdement', say: 'Marche d’un pas lourd ! Quel animal marche lourdement et balance sa trompe ?', r: w('éléphant'), x: ws('souris,abeille,poule,chat') },
  { v: 'trottiner', say: 'Trottine à tout petits pas, sans bruit ! Quel petit animal trottine le long du mur ?', r: w('souris'), x: ws('baleine,girafe,éléphant,cheval') }, { v: 'avancer lentement', say: 'Avance très, très lentement ! Quel animal avance lentement avec sa maison en écailles ?', r: w('tortue'), x: ws('oiseau,cheval,lion,abeille') },
];
const DEUXVERBES = [['ramper', 'serpent'], ['voler', 'oiseau'], ['nager', 'poisson'], ['galoper', 'cheval'], ['grimper', 'écureuil'], ['bondir', 'kangourou'], ['trottiner', 'souris'], ['marcher lourdement', 'éléphant'], ['se balancer', 'singe'], ['avancer lentement', 'tortue']];

/* ================================================================ rimes, mots proches */
const V = (a, b, lead, ans, r) => ({ v: [a, b], lead: w(lead), ans: w(ans), r });
const RIMES = [
  V('Qui a mangé le chocolat ?', 'Pas moi, dit le petit …', 'chocolat', 'chat', 'a'), V('Sur la tête du mouton,', 'il y a un gros …', 'mouton', 'ballon', 'on'), V('Dans la poche du lapin,', 'j’ai trouvé un bout de …', 'lapin', 'pain', 'in'), V('Une petite souris', 'se cache sous le …', 'souris', 'tapis', 'i'),
  V('Tout en haut du château,', 'le vent emporte mon …', 'château', 'chapeau', 'o'), V('Le renard cherche sa clé', 'au fond de la …', 'clé', 'cheminée', 'é'), V('Où est donc ma chaussette ?', 'Cachée dans ma …', 'chaussette', 'casquette', 'ette'), V('Il y a dans la voiture', 'un grand pot de …', 'voiture', 'confiture', 'ure'),
  V('Le petit éléphant', 'a perdu son …', 'éléphant', 'gant', 'an'), V('Qui dort dans la baignoire ?', 'Une grosse …', 'baignoire', 'poire', 'oire'), V('Bonjour, dit le soleil,', 'à la petite …', 'soleil', 'abeille', 'eille'), V('Qui saute sur la citrouille ?', 'C’est madame la …', 'citrouille', 'grenouille', 'ouille'),
  V('La souris veut du fromage :', 'elle en cherche sur un …', 'fromage', 'nuage', 'age'), V('Aïe ! dit le loup,', 'j’ai marché sur un …', 'loup', 'clou', 'ou'), V('Sur la route, le renard', 'fait la course avec un …', 'renard', 'canard', 'ar'), V('J’ai posé une fleur', 'sur le toit du …', 'fleur', 'tracteur', 'eur'),
  V('Le singe et sa banane', 'habitent une …', 'banane', 'cabane', 'ane'), V('Regardez le robot :', 'il fait du …', 'robot', 'vélo', 'o'), V('Dans l’eau, le gros poisson', 'fait un bisou au …', 'poisson', 'cochon', 'on'), V('La petite fée', 'coiffe sa …', 'fée', 'poupée', 'é'),
  V('Sous l’arbre, un champignon', 'parle avec un …', 'champignon', 'papillon', 'on'), V('Le facteur a mis sa bague', 'tout en haut d’une …', 'bague', 'vague', 'ague'), V('Au milieu du jardin,', 'pousse un joli …', 'train', 'sapin', 'in'),
].filter((x) => x.lead[0] !== 'train');
const PAREIL = ['poule', 'bain', 'chat', 'douche', 'boule', 'sapin', 'dent', 'rose', 'mouton', 'balle', 'fée', 'jupe', 'lune', 'gâteau', 'vache', 'poisson'];
const LOIN = [['chat', 'ballon'], ['lune', 'papillon'], ['pain', 'robot'], ['souris', 'clé'], ['fleur', 'camion'], ['loup', 'tomate'], ['dent', 'girafe'], ['roue', 'chapeau']];
const PROCHES = [['poule', 'boule'], ['bain', 'pain'], ['chat', 'rat'], ['douche', 'touche'], ['main', 'pain'], ['sapin', 'lapin'], ['dent', 'gant'], ['fée', 'thé'], ['balle', 'salle'], ['rose', 'chose'], ['mouton', 'bouton'], ['bague', 'vague'], ['poisson', 'boisson'], ['coussin', 'poussin'], ['vache', 'tache'], ['pont', 'bond']];
/** the adult says one of two or three words that sound alike; every word has its picture */
const TROIS = [['bateau', 'gâteau', 'râteau'], ['sapin', 'lapin'], ['pain', 'main', 'train'], ['dent', 'gant', 'banc'], ['nez', 'clé', 'fée'], ['loup', 'clou', 'roue'], ['coussin', 'poussin'], ['bague', 'vague'], ['marteau', 'manteau'], ['bouche', 'douche'], ['tarte', 'carte'], ['mouton', 'chaton'], ['bol', 'dé']].filter((x) => x.length === 3 || x[0] !== 'bol');

/**
 * close sounds: [first sound, second sound], the anchor picture of each, the words of each (a word has only one of the two),
 * where the sound is made, and small pairs to say. The words of a sound that also hold the other one were left out.
 */
const SONS = {
  fv: { a: 'f', b: 'v', A: 'fusée', B: 'vélo', wa: 'fleur,four,fourmi,feu,phare,dauphin,girafe,carafe', wb: 'vache,avion,violon,voiture,cheval,vague,livre,rivière', how: 'Pour les deux sons, les dents du haut touchent la lèvre du bas. Posez la main sur la gorge : elle vibre pour vvv, elle ne vibre pas pour fff.', paires: 'fer, ver · foire, voir · fou, vous' },
  sz: { a: 's', b: 'z', A: 'soleil', B: 'zèbre', wa: 'sac,souris,citron,poisson,poussin,ours,tasse,sapin,cerf', wb: 'vase,fusée,maison,oiseau,église,fraise,rose,lézard,cuisine', how: 'La langue est derrière les dents. Posez la main sur la gorge : elle vibre pour zzz (l’abeille), elle ne vibre pas pour sss (le serpent).', paires: 'poisson, poison · dessert, désert · coussin, cousin' },
  pb: { a: 'p', b: 'b', A: 'pomme', B: 'ballon', wa: 'pain,poule,piano,poupée,tapis,poisson,panda,lapin,pull', wb: 'bol,banane,robe,bus,banc,bateau,tambour,balai,bonbon', how: 'Les lèvres se ferment, puis l’air sort. Mettez une feuille devant la bouche : elle bouge fort pour p, très peu pour b.', paires: 'poule, boule · pain, bain · poisson, boisson' },
  td: { a: 't', b: 'd', A: 'tortue', B: 'domino', wa: 'tapis,moto,tomate,tente,tasse,château,manteau,montre', wb: 'dé,dent,dragon,radis,doigt,panda,dauphin,dinosaure', how: 'La langue touche derrière les dents du haut. La gorge vibre pour d, elle ne vibre pas pour t.', paires: 'touche, douche · thé, dé · temps, dent' },
  kg: { a: 'k', b: 'g', A: 'camion', B: 'gâteau', wa: 'coq,clé,cube,canard,crabe,carotte,cochon,sac,couteau', wb: 'gant,guitare,grue,gomme,bague,vague,igloo,dragon,toboggan', how: 'La langue recule au fond de la bouche. La gorge vibre pour g, elle ne vibre pas pour k.', paires: 'car, gare · cadeau, gâteau · quai, gai' },
  chs: { a: 'ch', b: 's', A: 'chat', B: 'soleil', wa: 'chien,cheval,vache,chapeau,château,cochon,cheminée,cloche', wb: 'sac,souris,citron,poisson,poussin,ours,tasse,sapin,cerf', how: 'Pour ch, les lèvres avancent comme pour un bisou. Pour s, on sourit et l’air siffle.', paires: 'chou, sou · chat, ça · bouche, bousse' },
  chj: { a: 'ch', b: 'j', A: 'chien', B: 'jupe', wa: 'chat,cheval,vache,chapeau,château,cochon,cheminée,cloche', wb: 'girafe,jambon,jambe,nuage,pyjama,singe,luge,pigeon,plage', how: 'Les lèvres avancent pour les deux sons. La gorge vibre pour j, elle ne vibre pas pour ch.', paires: 'chou, joue · bouche, bouge · choix, joie' },
  chz: { a: 'ch', b: 'z', A: 'cheval', B: 'zèbre', wa: 'chat,chien,vache,chapeau,château,cochon,cheminée,cloche', wb: 'vase,fusée,maison,oiseau,église,fraise,rose,lézard,cuisine', how: 'Pour ch, les lèvres avancent et la gorge se tait. Pour z, on sourit et la gorge vibre comme une abeille.', paires: 'chou, zou · bouche, bouse · chaud, zoo' },
  brcr: { a: 'br', b: 'cr', A: 'bras', B: 'crabe', wa: 'brocoli,zèbre,arbre,bracelet,brosse', wb: 'crayon,croissant,crevette,cravate,couronne', how: 'Dites les deux sons collés, d’abord lentement, puis plus vite : b-r, br, bras ; c-r, cr, crabe. On n’ajoute pas de e : « bras », jamais « beras ».', paires: 'bras, cras · brique, crique · brin, crin' },
  blpl: { a: 'bl', b: 'pl', A: 'table', B: 'plume', wa: 'tableau,tablier,cartable,blaireau', wb: 'pluie,parapluie,planète,plage', how: 'Dites les deux sons collés, d’abord lentement, puis plus vite : b-l, bl, table ; p-l, pl, plume. On n’ajoute pas de e : « plume », jamais « pelume ».', paires: 'blanche, planche · bleu, pleut · blond, plomb' },
  aan: { a: 'a', b: 'an', A: 'chat', B: 'gant', wa: 'sac,lama,tapis,canard,cheval,radis,cravate,ananas,lac', wb: 'dent,banc,serpent,éléphant,lampe,jambe,tente,orange,tambour', how: 'Pour a, tout l’air sort par la bouche. Pour an, une partie de l’air passe par le nez : pincez-le doucement, la voix change.', paires: 'chat, chant · bas, banc · gars, gant' },
  oon: { a: 'o', b: 'on', A: 'vélo', B: 'ballon', wa: 'moto,robot,seau,gâteau,château,escargot,stylo,chapeau,domino', wb: 'mouton,bonbon,pont,melon,avion,camion,lion,poisson,papillon', how: 'La bouche est ronde pour les deux sons. Pour on, une partie de l’air passe par le nez : pincez-le doucement, la voix change.', paires: 'beau, bon · pot, pont · tôt, ton' },
  éin: { a: 'é', b: 'in', A: 'clé', B: 'lapin', wa: 'nez,dé,fée,poupée,fusée,cheminée,canapé,bébé', wb: 'sapin,pain,main,train,coussin,poussin,requin,moulin', how: 'On sourit pour é. Pour in, la bouche s’ouvre un peu plus et une partie de l’air passe par le nez.', paires: 'thé, teint · mes, main · fée, fin' },
};
for (const s of Object.values(SONS)) { s.wa = s.wa.split(',').filter((x) => x !== 'carafe' && x !== 'lac').map((x) => w(x === 'phare' ? 'phare' : x)); s.wb = s.wb.split(',').filter((x) => x !== 'couronne').map(w); }
SONS.chs.paires = 'chou, sou · chat, ça · cache, casse'; SONS.chz.paires = 'chou, zou · cachette, casette'; SONS.brcr.paires = 'brique, crique · brin, crin · broche, croche'; SONS.brcr.how += '';
const UNITES = { 'consonnes-proches': ['fv', 'sz', 'pb', 'td', 'kg'], 's-ch-j-et-br-cr-bl': ['chs', 'chj', 'chz', 'brcr', 'blpl'], 'a-ou-an-o-ou-on': ['aan', 'oon', 'éin'] };

/* ================================================================ sons, lettres, mots écrits */
/** the sounds of a word, as they are heard */
const PHON = [
  ['feu', 'f eu'], ['chat', 'ch a'], ['roue', 'r ou'], ['nez', 'n é'], ['loup', 'l ou'], ['seau', 's o'], ['pont', 'p on'], ['lit', 'l i'], ['pain', 'p in'], ['main', 'm in'], ['dent', 'd an'], ['gant', 'g an'], ['banc', 'b an'], ['fée', 'f é'],
  ['lune', 'l u n'], ['sac', 's a c'], ['bol', 'b o l'], ['bus', 'b u s'], ['coq', 'c o c'], ['ours', 'ou r s'], ['vache', 'v a ch'], ['poule', 'p ou l'], ['robe', 'r o b'], ['jupe', 'j u p'], ['clou', 'c l ou'], ['clé', 'c l é'], ['bras', 'b r a'], ['cube', 'c u b'],
  ['moto', 'm o t o'], ['vélo', 'v é l o'], ['mouton', 'm ou t on'], ['lapin', 'l a p in'], ['ballon', 'b a l on'], ['bateau', 'b a t o'], ['souris', 's ou r i'], ['tapis', 't a p i'], ['cochon', 'c o ch on'], ['lama', 'l a m a'], ['poupée', 'p ou p é'], ['radis', 'r a d i'],
].map(([x, s]) => ({ w: x, pic: P(x), sons: s.split(' '), n: s.split(' ').length }));
const LONGSON = { f: 'fff', s: 'sss', ch: 'chchch', m: 'mmm', n: 'nnn', l: 'lll', r: 'rrr', v: 'vvv', j: 'jjj' };
/** b, d, p, q: printed and cursive; words with the letter */
const BDPQ = { b: ['bol', 'bus', 'banc', 'balai'], d: ['dent', 'dé', 'domino', 'doigt'], p: ['pont', 'poule', 'pied', 'piano'], q: ['coq'] };
const ECRITURES = { lettres: ['a', 'b', 'e', 'f', 'g', 'r', 's'], mots: [['lune', ['lame', 'luge']], ['vélo', ['vase', 'valise']], ['ami', ['amer', 'âne']], ['robe', ['rose', 'robot']], ['lilas', ['lama', 'lapin']], ['moto', ['mots', 'main']], ['loup', ['lune', 'poule']], ['gare', ['girafe', 'glace']], ['bras', ['barbe', 'sable']], ['fée', ['feu', 'fête']]] };
/** words that say each of their letters; · cuts the syllables; the grey letter is not heard */
const MOTS2 = [['vélo', 'vé·lo'], ['moto', 'mo·to'], ['lama', 'la·ma'], ['bébé', 'bé·bé'], ['lune', 'lu·n', 'e'], ['jupe', 'ju·p', 'e'], ['robe', 'ro·b', 'e'], ['cube', 'cu·b', 'e'], ['radis', 'ra·di', 's']];
const MOTS3 = [['domino', 'do·mi·no'], ['lavabo', 'la·va·bo'], ['canapé', 'ca·na·pé'], ['tomate', 'to·ma·t', 'e'], ['banane', 'ba·na·n', 'e'], ['cabane', 'ca·ba·n', 'e'], ['salade', 'sa·la·d', 'e'], ['tulipe', 'tu·li·p', 'e'], ['ananas', 'a·na·na', 's']];
const APPRENDRE = { 1: ['moto', 'vélo', 'lune', 'robe', 'lama', 'jupe', 'loup', 'lit'], 2: ['papa', 'tomate', 'domino', 'cabane', 'lapin', 'banane', 'salade', 'tapis', 'canapé'], outils: ['le', 'la', 'un', 'une', 'et', 'avec', 'dans', 'je'] };

module.exports = { I, MORE, P, w, ws, SETS, SCENEW, POLI, TU, VOUS, REPONDRE, REGLE, BONNE, MAUVAISE, AULIEU, BRUITS, VOIX, PHRASES, ELISION, COURTS, MOYENS, LONGS, ATTAQUE, FINALE, SONSYL, OREILLE, SYL, SYLX, INVERSE, VERBES, DEUXVERBES, RIMES, PAREIL, LOIN, PROCHES, TROIS, SONS, UNITES, PHON, LONGSON, BDPQ, ECRITURES, MOTS2, MOTS3, APPRENDRE };
