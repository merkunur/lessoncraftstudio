/** _fr-world-1-soc-a.js: histoire, géographie, EMC au CP, unités 1 à 5 (devenir élève, la classe et l'école, le calendrier,
 *  droits et République, les saisons et le temps qui passe) */
'use strict';
module.exports = (K) => {
  const D = require('./_fr-world-1-art4.js');
  const N = (slug, type, point, strand, skillEn, en) => ({ slug, type, point: point.includes(':') ? point : '1:' + point, reuse: point.includes(':'), strand, skillEn, en });
  const P = [], CIV = 'Social Studies', GEO = 'Social Studies', HIS = 'Social Studies';
  /** questions made from the drawing of this copy: [q, right, [wrong], figure] in this order */
  const poser = (c, h, rows, o = {}) => K.ask(h, rows.map(([q, a, w, f], i) => { const x = w.slice(0, o.k ? o.k - 1 : 2), r = (c.no + i) % (x.length + 1); x.splice(r, 0, a); return { q, f: K.fig(f), o: x, r }; }), o);

  /* ================= 1. devenir élève */
  P.push({ id: 'G1-653', replaces: true, per: 1, title: 'Une règle pour chaque lieu', but: 'Relier les règles de l’école aux lieux et dire à quoi elles servent.',
    ins: ['Écoute la règle. Relie-la à son lieu. Suit-on la règle ? Coche.', 'Relie chaque règle à son lieu. À quoi sert la règle ? Coche.', 'Relie chaque règle à son lieu. Coche. Écris une règle pour ta classe.'],
    how: ((h) => [h, h, h + ' Au début du CP, l’enfant dicte sa règle, vous l’écrivez, il la recopie.'])('Allez dans chaque lieu de l’école et jouez la règle : comment marche-t-on dans le couloir ? comment parle-t-on à la bibliothèque ? Puis revenez à la page.'),
    know: 'Une règle se dit au présent, avec ce que l’on fait : « Je marche dans le couloir. » Elle protège, elle aide à vivre et à apprendre ensemble.',
    lv: (lv, c) => {
      const RE = [['P:bibliotek', 'la bibliothèque', '', 'Je parle tout bas.'], ['P:lunch', 'la cantine', '', 'Je mange sans crier.'], ['c:handupp', 'la classe', '', 'Je lève la main pour parler.'], ['k:leker', 'la cour', '', 'Je joue sans pousser.'], ['k:handvuxen', 'la rue', '', 'Je donne la main à l’adulte.'], ['k:tvatta', 'les toilettes', '', 'Je me lave les mains.']];
      const OK = [['k:handupp', ''], ['c:handupp', 'On lève la main en classe.'], ['k:tvatta', 'On se lave les mains.'], ['c:viska', 'On parle tout bas à la bibliothèque.'], ['k:handvuxen', 'On donne la main dans la rue.']].slice(1), NO = [['k:knuffar', 'On pousse dans la cour.'], ['k:springer', 'On court sur la route.'], ['k:kastar', 'On jette un livre en classe.'], ['k:slar', 'On tape un camarade.']];
      const q = [['Pourquoi marche-t-on dans le couloir ?', 'pour ne pas se cogner', ['pour aller plus vite', 'pour se réchauffer']], ['Pourquoi parle-t-on bas à la bibliothèque ?', 'pour laisser lire les autres', ['pour lire plus vite', 'pour garder un secret']], ['Pourquoi lève-t-on la main ?', 'pour parler chacun son tour', ['pour dire bonjour', 'pour s’étirer']], ['Pourquoi se lave-t-on les mains avant de manger ?', 'pour enlever les microbes', ['pour se réchauffer les mains', 'pour avoir faim']]];
      if (lv === 1) return [c.relie('Écoute la règle. Où est-ce ? Relie.', RE, 3, { min: 70, max: 96 }), c.vf('Suit-on la règle ? Coche.', OK, NO, 4, { labels: ['oui', 'non'], min: 62, max: 76 })];
      if (lv === 2) return [c.relie('Où est-ce ? Relie.', RE, 4, { min: 58, max: 72 }), c.q('À quoi sert la règle ? Coche.', q, 2, { stack: true })];
      return [c.relie('Où est-ce ? Relie.', RE, 3, { min: 58, max: 72 }), c.q('À quoi sert la règle ? Coche.', q, 1, { stack: true }), c.ecris('Écris une règle pour ta classe. Commence par « Je ».', 2, 'Je'), c.ecris('À quoi sert cette règle ?', 1, 'Elle sert à')];
    } });

  P.push({ id: 'G1-081', ...N('rights-and-duties-at-school', 'sorting-categories', 'rights-and-duties-at-school', CIV, 'Match each right at school with the duty that goes with it',
    ['My Rights and My Duties at School', 'Listen to the right. Which duty goes with it? Draw lines. Draw one pair.', 'Which duty goes with each right? Draw lines. Is it true? Tick.', 'A right or a duty? Tick. Write a pair of your own.']),
    per: 1, title: 'Mes droits et mes devoirs à l’école', but: 'Relier chaque droit de l’élève au devoir qui va avec.',
    ins: ['Écoute le droit. Quel devoir va avec ? Relie. Dessine une paire.', 'Quel devoir va avec chaque droit ? Relie. Vrai ou faux ? Coche.', 'Droit ou devoir ? Coche. Écris une paire à toi.'],
    how: 'Dites un droit, puis demandez : « Et les autres, que doivent-ils faire pour que ce droit existe vraiment ? » Les dessins forment l’affiche de la classe.',
    know: 'Un droit, c’est ce que chacun peut avoir ou faire. Un devoir, c’est ce que je dois faire pour respecter les autres. Un droit ne se perd pas comme une récompense.',
    lv: (lv, c) => {
      const DR = [['c:handupp', 'J’ai le droit d’être écouté.', '', 'J’écoute les autres.'], ['su/recht-bildung', 'J’ai le droit d’apprendre.', '', 'Je laisse les autres travailler.'], ['P:malarbord', 'J’ai le droit d’utiliser le matériel.', '', 'Je range et je n’abîme rien.'], ['k:gront', 'J’ai le droit d’être en sécurité.', '', 'Je ne mets personne en danger.'], ['k:lasa', 'J’ai le droit de me tromper.', '', 'Je ne me moque pas des erreurs.']];
      const vf = [['Tous les élèves ont les mêmes droits.', 'Je peux me tromper en classe.', 'On écoute quand un camarade parle.', 'On range les feutres après le dessin.'], ['Seuls les grands ont des droits.', 'Je peux me moquer d’une erreur.', 'Je peux casser les crayons de la classe.', 'Celui qui parle le plus fort a raison.']];
      const d = [['donner mon avis', 'être écouté', 'me tromper', 'jouer à la récréation', 'demander de l’aide'], ['écouter les autres', 'prendre soin des livres', 'respecter les adultes et les élèves', 'attendre mon tour', 'ranger ma place']];
      if (lv === 1) return [c.relie('Écoute le droit. Quel devoir va avec ? Relie.', DR, 4, { min: 70, max: 88, lw: 350, rw: 270 }), c.dessine(c.un(['Choisis une paire. Dessine-la pour l’affiche de la classe.', 'Dessine un droit et son devoir pour les autres classes.', 'Quelle paire est importante pour toi ? Dessine-la.', 'Dessine une paire que tu vois dans ta classe.', 'Dessine une paire que tu vois dans la cour.']), ['mon droit', 'mon devoir'], { min: 170, max: 280 })];
      if (lv === 2) return [c.relie('Quel devoir va avec ? Relie.', DR, 5, { min: 66, max: 80, lw: 350, rw: 270 }), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 4, { min: 42 })];
      return [c.vf('Droit ou devoir ? Coche.', d[0], d[1], 7, { labels: ['droit', 'devoir'], min: 42, max: 50 }), c.ecris('Écris un droit et le devoir qui va avec.', 2, 'J’ai le droit'), c.ecris('', 2, 'Je dois')];
    } });

  P.push({ id: 'G1-082', ...N('adults-at-school', 'sorting-categories', 'K:school-helpers', CIV, 'Match the adults of the school with their jobs and know whom to ask for help',
    ['The Adults of Our School', 'Who does what? Draw lines. Whom do you go to? Tick.', 'Who does what? Draw lines. Whom do you go to? Tick.', 'Whom do you go to? Tick. Interview an adult of your school and fill in the card.']),
    per: 1, title: 'Les adultes de l’école : qui fait quoi ?', but: 'Relier chaque adulte de l’école à son rôle et savoir vers qui aller.',
    ins: ['Qui fait quoi ? Relie. Vers qui vas-tu ? Coche.', 'Relie chaque adulte à son rôle. Vers qui vas-tu ? Coche.', 'Vers qui vas-tu ? Coche. Interroge un adulte de ton école et remplis la fiche.'],
    how: 'Faites le tour de l’école et saluez chaque adulte. Affichez les prénoms ou les noms que les élèves doivent connaître. Adaptez les métiers à votre école.',
    know: 'L’AESH accompagne un ou plusieurs élèves en situation de handicap. L’infirmière ou l’infirmier scolaire vient souvent dans plusieurs écoles. Chaque métier est fait par des femmes et par des hommes.',
    lv: (lv, c) => {
      const AD = [['!prof', 'le professeur des écoles', '', 'apprendre à lire et à compter aux élèves'], ['!directrice', 'la directrice', '', 'recevoir les familles et organiser l’école'], ['!cantine', 'le cuisinier de la cantine', '', 'servir le repas'], ['!entretien', 'l’agent d’entretien', '', 'nettoyer les classes'], ['!aesh', 'l’AESH', '', 'aider un élève en situation de handicap'], ['!animatrice', 'l’animatrice', '', 'faire jouer les enfants après la classe'], ['!infirmier', 'l’infirmier scolaire', '', 's’occuper de la santé des élèves']];
      const q = [['Tu ne comprends pas l’exercice. Vers qui vas-tu ?', 'le professeur', ['le cuisinier', 'l’agent d’entretien']], ['Tu as perdu ton gilet au périscolaire. Vers qui vas-tu ?', 'l’animatrice', ['l’infirmier', 'la voisine']], ['À la cantine, tu n’as pas de fourchette. Vers qui vas-tu ?', 'la personne qui sert le repas', ['la directrice', 'le facteur']], ['Un camarade tombe dans la cour. Vers qui vas-tu ?', 'l’adulte qui surveille la cour', ['un élève de CM2', 'personne']]];
      if (lv === 1) return [c.relie('Qui fait quoi ? Relie.', AD.slice(0, 5), 4, { min: 72, max: 108, lw: 290, rw: 330 }), c.q('Vers qui vas-tu ? Coche.', q, 1, { stack: true })];
      if (lv === 2) return [c.relie('Qui fait quoi ? Relie.', AD, 5, { min: 62, max: 78, lw: 290, rw: 330 }), c.q('Vers qui vas-tu ? Coche.', q, 1, { stack: true })];
      const f = c.mots('Interroge un adulte de l’école. Remplis la fiche.', [['', 'Son nom :', 'le nom de l’adulte'], ['', 'Son métier :', 'son métier'], ['', 'Son lieu dans l’école :', 'son lieu']], 3, { nobank: true, min: 48, fixe: true }); f.key = 'réponses de l’adulte interrogé';
      return [c.q('Vers qui vas-tu ? Coche.', q, 2, { stack: true }), f, c.ecris('Que fait-il ou que fait-elle pendant la journée ?', 2, 'Pendant la journée,')];
    } });

  P.push({ id: 'G1-654', replaces: true, per: 1, title: 'Je rends service à la classe', but: 'Reconnaître un geste qui aide et choisir un service pour la classe.',
    ins: ['Est-ce que cela aide ? Coche. Choisis ton service de la semaine. Coche.', 'Est-ce que cela aide ? Coche. Que fais-tu ? Coche.', 'Que fais-tu ? Coche. Choisis un service, dessine-le et écris-le.'],
    how: 'Faites un tableau des services : distribuer les cahiers, arroser les plantes, ranger la bibliothèque. Chacun a son tour, chaque semaine.',
    know: 'Rendre service, partager et dire la vérité aident tout le groupe. On remercie celui qui aide, on ne le paie pas.',
    lv: (lv, c) => {
      const OK = [['!range', 'On range les livres.'], ['!distribue', 'On distribue les feuilles.'], ['!arrose', 'On arrose la plante.'], ['k:delar', 'On partage ses feutres.'], ['k:hjalpupp', 'On aide un camarade à se relever.']], NO = [['k:tarallt', 'On garde les feutres pour soi.'], ['k:river', 'On casse la tour des autres.'], ['k:skrattar', 'On se moque d’un camarade.'], ['k:kastar', 'On jette un livre.'], ['k:tarmossan', 'On prend le bonnet d’un camarade.']];
      const q = [['Tu as cassé la règle d’Awa sans le vouloir. Que fais-tu ?', 'Je le dis et je m’excuse.', ['Je la cache.', 'Je dis que c’est Noé.']], ['Malo n’a plus de colle. Que fais-tu ?', 'Je lui prête la mienne.', ['Je ris.', 'Je cache ma colle.']], ['La maîtresse porte beaucoup de cahiers. Que fais-tu ?', 'Je lui propose de l’aide.', ['Je passe devant elle.', 'Je lui en donne encore.']], ['Une nouvelle élève ne connaît pas l’école. Que fais-tu ?', 'Je lui montre les lieux.', ['Je l’envoie au mauvais endroit.', 'Je fais comme si je ne la voyais pas.']]];
      const SE = [['!distribue', 'distribuer'], ['!range', 'ranger les livres'], ['!arrose', 'arroser'], ['!eteint', 'éteindre la lumière']];
      if (lv === 1) return [c.vf('Est-ce que cela aide ? Coche.', OK, NO, 5, { labels: ['oui', 'non'], min: 62, max: 76 }), c.choix('Choisis ton service de la semaine. Coche.', SE, { cols: 4, max: 160 })];
      if (lv === 2) return [c.vf('Est-ce que cela aide ? Coche.', OK, NO, 4, { labels: ['oui', 'non'], min: 58, max: 70 }), c.q('Que fais-tu ? Coche.', q, 2, { stack: true })];
      return [c.q('Que fais-tu ? Coche.', q, 2, { stack: true }), c.dessine('Dessine le service que tu choisis.', '', { min: 130, max: 220 }), c.ecris('Écris ce que tu fais et pour qui.', 2, 'Cette semaine, je')];
    } });

  P.push({ id: 'K-870', per: 1, title: 'Je me trompe, j’essaie encore', but: 'Comprendre que se tromper aide à apprendre et trouver comment continuer.',
    ins: ['Range l’histoire : écris 1, 2, 3, 4. Que peut-on se dire ? Coche.', 'Range l’histoire. Que peut-on se dire ? Coche.', 'Que peut-on se dire ? Coche. Raconte une chose que tu as apprise en essayant encore.'],
    how: 'Racontez une erreur que vous avez faite et ce que vous avez essayé ensuite. Installez dans la classe la phrase « Je n’y arrive pas encore ».',
    know: 'Le petit mot « encore » change tout : « je n’y arrive pas » devient « je n’y arrive pas encore ». On félicite l’effort et la nouvelle idée, pas seulement la réussite.',
    lv: (lv, c) => {
      const HI = [['P:t1', 'Je construis une tour.', 'construire'], ['P:t2', 'Elle tombe !', 'la tour tombe'], ['P:t3', 'J’ai une autre idée.', 'une idée'], ['P:t4', 'Ma tour tient debout.', 'réussir']];
      const OUI = ['« Je n’y arrive pas encore. »', '« J’essaie d’une autre façon. »', '« Je demande de l’aide. »', '« Je regarde comment fait Inès. »', '« Je fais une pause et je recommence. »'], NON = ['« Je n’y arriverai jamais. »', '« C’est trop difficile pour moi. »', '« C’est trop dur, j’arrête. »', '« Je cache ma feuille. »', '« J’abandonne. »'];
      const q = [['Léa a écrit une lettre à l’envers. Que fait-elle ?', 'Elle regarde le modèle et recommence.', ['Elle déchire son cahier.', 'Elle n’écrit plus jamais.']], ['Noé n’arrive pas à fermer son manteau. Que dit-il ?', '« Tu me montres, s’il te plaît ? »', ['« Je ne mettrai plus de manteau. »', '« C’est ta faute ! »']], ['Karim se trompe en comptant. Que fait la classe ?', 'Elle l’écoute et l’aide.', ['Elle se moque.', 'Elle ne lui parle plus.']]];
      if (lv === 1) return [c.ordre('Range l’histoire : écris 1, 2, 3, 4.', HI, { cols: 4, min: 200, max: 240, figMax: 130 }), c.vf('Que peut-on se dire pour continuer ? Coche.', OUI, NON, 5, { labels: ['oui', 'non'], min: 44, max: 66 })];
      if (lv === 2) return [c.ordre('Range l’histoire : écris 1, 2, 3, 4.', HI, { cols: 4, min: 190, max: 220, figMax: 120 }), c.vf('Que peut-on se dire pour continuer ? Coche.', OUI, NON, 6, { labels: ['oui', 'non'], min: 44, max: 60 })];
      return [c.vf('Que peut-on se dire pour continuer ? Coche.', OUI, NON, 5, { labels: ['oui', 'non'], min: 42, max: 56 }), c.q('Que se passe-t-il ensuite ? Coche.', q, 1, { stack: true }), c.ecris('Qu’as-tu appris en essayant encore et encore ?', 3, 'Avant, je ne savais pas')];
    } });

  /* ================= 2. la classe, l'école, les plans */
  const COINS = [['devant', 'à gauche'], ['devant', 'à droite'], ['au fond', 'à gauche'], ['au fond', 'à droite']];
  /** who stands in which corner: 0 front left, 1 front right, 2 back left, 3 back right */
  const poseCoins = (c, more = {}) => { const v = [{ bureau: 0, porte: 1, armoire: 2, coin: 3 }, { bureau: 1, porte: 3, armoire: 0, coin: 2 }, { bureau: 0, porte: 2, armoire: 3, coin: 1 }, { bureau: 1, porte: 0, armoire: 2, coin: 3 }, { bureau: 0, porte: 3, armoire: 1, coin: 2 }][(c.no - 1) % 5]; return { ...v, fen: c.no % 2 ? 'gauche' : 'droite', mode: c.no % 3 ? 'rang' : 'ilots', ...more }; };
  const MEU = { bureau: ['le bureau de la maîtresse', 'Où est le bureau de la maîtresse ?'], porte: ['la porte', 'Où est la porte ?'], armoire: ['l’armoire', 'Où est l’armoire ?'], coin: ['le coin lecture', 'Où est le coin lecture ?'] };
  P.push({ id: 'G1-852', per: 1, title: 'Où est-ce dans la classe ? À gauche, à droite, au fond', but: 'Situer un meuble de la classe avec devant, au fond, à gauche, à droite.',
    ins: ['Regarde la classe vue de dessus. À gauche ou à droite ? Coche.', 'Regarde la classe vue de dessus. Où est-ce ? Coche.', 'Où est-ce ? Coche. Dessine les objets au bon endroit. Écris où est ta place.'],
    how: 'Jouez d’abord dans la classe : « Va au fond, à gauche. » Puis posez la page à plat, le tableau du dessin tourné vers le tableau de la classe : la gauche du dessin est alors la gauche de l’élève.',
    know: '« Devant » veut dire ici du côté du tableau, « au fond » du côté opposé.',
    lv: (lv, c) => {
      const l = poseCoins(c), k = c.melange(Object.keys(MEU)), plan = (o) => ({ ...c.grand('Voici une classe vue de dessus. Montre le tableau, puis la porte.', 'classe', [640, 300], () => D.planClasse(l, { noms: true }), o), plain: true });
      const ou = (x) => COINS[l[x]].join(', '), autres = (x) => COINS.map((y) => y.join(', ')).filter((y) => y !== ou(x));
      if (lv === 1) return [plan({ min: 280, max: 310 }), poser(c, 'À gauche ou à droite sur le dessin ? Coche.', k.map((x) => [MEU[x][1], COINS[l[x]][1], [COINS[l[x]][1] === 'à gauche' ? 'à droite' : 'à gauche']]), { min: 58, max: 72 })];
      if (lv === 2) return [plan({ min: 280, max: 300 }), poser(c, 'Où est-ce ? Coche.', k.slice(0, 3).map((x, i) => { const a = autres(x); return [MEU[x][1], ou(x), [a[i % 3], a[(i + 1) % 3]]]; }), { min: 64, max: 84 }), c.vf('Vrai ou faux ? Coche.', [`Les fenêtres sont à ${l.fen}.`, 'Le tableau est devant les tables.'], [`Les fenêtres sont à ${l.fen === 'gauche' ? 'droite' : 'gauche'}.`, 'Le tableau est au fond.'], 1, { min: 40 })].slice(0, 2);
      const de = c.un([['un ballon au fond, à gauche', 'une plante devant, à droite'], ['une plante au fond, à droite', 'un ballon devant, à gauche'], ['un livre au fond, à droite', 'un cartable devant, à gauche'], ['un cartable au fond, à gauche', 'une plante devant, à gauche'], ['un ballon devant, à droite', 'un livre au fond, à gauche']]);
      return [{ ...c.grand('Observe cette classe vue de dessus.', 'classe', [640, 300], () => D.planClasse(l, { noms: true, fs: 19 }), { min: 226, max: 250 }), plain: true }, poser(c, 'Où est-ce ? Coche.', k.slice(0, 1).map((x, i) => { const a = autres(x); return [MEU[x][1], ou(x), [a[i], a[2]]]; }), {}), { ...c.art(`Dessine ${de[0]} et ${de[1]}.`, (px) => K.big('vide', [640, 200], () => D.planVide(), px), { min: 134, max: 170, key: de[0] + ' · ' + de[1], words: de }) }, c.ecris('Où est ta place dans la classe ?', 1, 'Ma place est')];
    } });

  P.push({ id: 'K-783', per: 1, title: 'De face, de côté, de dessus', but: 'Reconnaître un objet vu de face, de côté ou de dessus.',
    ins: ['Quel objet est vu de dessus ? Relie. Dessine ta trousse vue de dessus.', 'De face, de côté ou de dessus ? Coche. Relie l’objet à sa vue de dessus.', 'De face, de côté ou de dessus ? Coche. Dessine un objet de trois façons.'],
    how: 'Posez une tasse au milieu de la table. Les enfants s’accroupissent pour la voir de côté, puis se relèvent pour la voir de dessus.',
    know: 'La vue de dessus est celle du plan : on voit la place que prend l’objet, pas sa hauteur. Le ballon est le même rond de partout.',
    lv: (lv, c) => {
      const OB = [['!tasseF', 'la tasse', '!tasseD', '', '', 'rond avec une anse'], ['!tableF', 'la table', '!tableD', '', '', 'grand rectangle, sans pieds'], ['!cartableF', 'le cartable', '!cartableD', '', '', 'rectangle étroit avec poignée'], ['!chaiseF', 'la chaise', '!chaiseD', '', '', 'carré avec un dossier'], ['!voitureF', 'la voiture', '!voitureD', '', '', 'forme longue avec les vitres']];
      const FA = [['!cartableF', 'le cartable'], ['!voitureF2', 'la voiture'], ['!maisonF', 'la maison']], CO = [['!cartableC', 'le cartable'], ['!voitureF', 'la voiture'], ['!chaiseF', 'la chaise']], DE = [['!cartableD', 'le cartable'], ['!voitureD', 'la voiture'], ['!tableD', 'la table'], ['!tasseD', 'la tasse'], ['!chaiseD', 'la chaise']];
      if (lv === 1) return [c.relie('Relie l’objet à sa vue de dessus.', OB, 4, { min: 72, max: 92, rw: 200, lw: 270 }), c.dessine('Pose ta trousse sur la table. Lève-toi et dessine-la vue de dessus.', '', { min: 170, max: 270 })];
      if (lv === 2) return [c.tri('Comment vois-tu l’objet ? Coche.', ['de face', 'de côté', 'de dessus'], [FA, CO, DE], 5, { min: 58, max: 70 }), c.relie('Relie l’objet à sa vue de dessus.', OB, 3, { min: 62, max: 78, rw: 200, lw: 270 })];
      return [c.tri('Comment vois-tu l’objet ? Coche.', ['de face', 'de côté', 'de dessus'], [FA, CO, DE], 5, { min: 56, max: 66 }), c.dessine('Choisis un objet de la classe. Dessine-le de trois façons.', ['de face', 'de côté', 'de dessus'], { min: 180, max: 280 })];
    } });

  P.push({ id: 'G2-678', per: 1, title: 'Le plan de la classe', but: 'Lire la légende du plan de la classe et retrouver les meubles.',
    ins: ['Écris la lettre de chaque chose sur le plan. Vrai ou faux ? Coche.', 'Observe le plan. Écris la bonne lettre. Compte les tables. Coche.', 'Dessine le plan de ta classe et sa légende. Coche. Écris où est ta place.'],
    how: 'Montez, si c’est possible, sur le banc ou regardez une photo prise d’en haut : c’est la vue du plan. Chaque élève pose ensuite un jeton sur sa place.',
    know: 'Un plan montre un lieu vu de dessus. La légende explique ses signes et ses couleurs.',
    safe: 'Seul l’adulte monte sur une chaise.',
    lv: (lv, c) => {
      const l = poseCoins(c), list = lv === 1 ? ['le tableau', 'la porte', 'l’armoire', 'le coin lecture'] : ['le tableau', 'la porte', 'l’armoire', 'le coin lecture', 'le bureau', 'une fenêtre'], L = c.melange(list), at = Object.fromEntries(L.map((x, i) => [x, 'ABCDEF'[i]])), nt = D.nbTables(l);
      const plan = (o) => ({ ...c.grand('Observe le plan de la classe.', 'classe', [640, 300], () => D.planClasse(l, { at }), o), plain: true });
      if (lv === 1) return [plan({ min: 300, max: 310 }), c.lettres('Écris la lettre de chaque chose.', list.map((t) => [t, at[t]]), { min: 50, max: 66 }), c.vf('Vrai ou faux ? Coche.', ['Un plan se regarde d’en haut.', 'On voit les tables sur le plan.', 'Le plan aide à se repérer.', 'La porte est au bord de la classe.'], ['Sur ce plan, on voit le plafond.', 'Sur ce plan, on voit des élèves.', 'Un plan montre la classe vue de la porte.', 'La porte est au milieu des tables.'], 2, { min: 42 })];
      if (lv === 2) return [plan({ min: 280, max: 305 }), c.lettres('Écris la lettre de chaque chose.', list.map((t) => [t, at[t]]), { cols: 3, min: 44, max: 54 }), poser(c, 'Observe et coche.', [['Combien de tables d’élèves vois-tu ?', String(nt), [String(nt - 2), String(nt + 2)]], ['De quel côté sont les fenêtres ?', `à ${l.fen}`, [`à ${l.fen === 'gauche' ? 'droite' : 'gauche'}`]]], {})];
      return [c.dessine('Dessine le plan de ta classe, vue de dessus.', '', { min: 250, max: 380 }), c.art('Complète la légende : un signe pour chaque chose.', () => D.legendeVide(c.un([['une table', 'le tableau', 'la porte', 'l’armoire'], ['une table', 'une fenêtre', 'la porte', 'le bureau'], ['une chaise', 'le tableau', 'la porte', 'un meuble'], ['une table', 'le bureau', 'l’armoire', 'une fenêtre'], ['une table', 'le tableau', 'une fenêtre', 'une étagère']])), { min: 70 }), c.vf('Vrai ou faux ? Coche.', ['La légende explique les signes.', 'Un plan se regarde d’en haut.', 'Je dessine la place de chaque meuble.'], ['Un plan montre le visage des élèves.', 'La légende raconte une histoire.', 'Je dessine les pieds des tables.'], 1, { min: 40, max: 46 }), c.ecris('Où est ta place ?', 2, 'Ma place est')];
    } });

  P.push({ id: 'G1-083', ...N('compare-two-classroom-plans', 'maps', 'compare-two-classroom-plans', GEO, 'Compare the plans of two classrooms: what is the same, what is different',
    ['Two Classrooms, Two Plans', 'Compare the two plans. What is different? Tick.', 'Compare the two plans. Count the tables and tick what is true for each class.', 'Read the sentences and draw the furniture in the right place on the empty plan.']),
    per: 1, title: 'Deux classes, deux plans : je compare', but: 'Comparer deux plans de classe : ce qui est pareil, ce qui est différent.',
    ins: ['Compare les deux plans. Pareil ou différent ? Coche.', 'Compare les deux plans. Compte les tables. Classe A ou classe B ? Coche.', 'Lis les phrases. Dessine chaque meuble au bon endroit sur le plan vide.'],
    how: 'Suivez une seule chose à la fois, du doigt, sur les deux plans : la porte, puis les fenêtres, puis les tables. Comparez ensuite avec la classe d’à côté.',
    know: 'Les tables en rangées regardent vers le tableau ; les tables en îlots sont réunies par quatre pour travailler ensemble.',
    lv: (lv, c) => {
      const V = [[{ bureau: 0, porte: 1, armoire: 2, coin: 3, fen: 'gauche', mode: 'rang' }, { bureau: 0, porte: 3, armoire: 2, coin: 1, fen: 'droite', mode: 'ilots' }], [{ bureau: 1, porte: 3, armoire: 0, coin: 2, fen: 'gauche', mode: 'ilots' }, { bureau: 1, porte: 2, armoire: 0, coin: 3, fen: 'gauche', mode: 'rang' }], [{ bureau: 0, porte: 2, armoire: 3, coin: 1, fen: 'droite', mode: 'rang' }, { bureau: 0, porte: 2, armoire: 1, coin: 3, fen: 'gauche', mode: 'ilots' }], [{ bureau: 1, porte: 0, armoire: 2, coin: 3, fen: 'droite', mode: 'ilots' }, { bureau: 0, porte: 1, armoire: 2, coin: 3, fen: 'droite', mode: 'rang' }], [{ bureau: 0, porte: 3, armoire: 1, coin: 2, fen: 'gauche', mode: 'rang' }, { bureau: 0, porte: 3, armoire: 2, coin: 1, fen: 'gauche', mode: 'ilots' }]];
      const [a, b] = V[(c.no - 1) % 5], NO = { bureau: 'la place du bureau', porte: 'la place de la porte', armoire: 'la place de l’armoire', coin: 'la place du coin lecture', fen: 'le côté des fenêtres', mode: 'la façon de ranger les tables' };
      const deux = (o) => ({ ...c.art('Compare le plan de la classe A et le plan de la classe B.', (px) => D.deuxPlans(a, b, px), { min: 219, max: 222, words: [JSON.stringify(a), JSON.stringify(b)], ...o }), plain: true });
      if (lv === 1) { const ks = c.melange(Object.keys(NO)).slice(0, 6); return [deux({}), K.tf('Est-ce pareil ou différent ? Coche.', ks.map((k) => [NO[k], a[k] === b[k]]), { labels: ['pareil', 'différent'], min: 44, max: 56 })]; }
      if (lv === 2) { const n = [D.nbTables(a), D.nbTables(b)], aOnly = Object.keys(NO).filter((k) => a[k] !== b[k]), PH = { bureau: (x) => `Le bureau est devant, ${COINS[x.bureau][1]}.`, porte: (x) => `La porte est ${COINS[x.porte].join(', ')}.`, armoire: (x) => `L’armoire est ${COINS[x.armoire].join(', ')}.`, coin: (x) => `Le coin lecture est ${COINS[x.coin].join(', ')}.`, fen: (x) => `Les fenêtres sont à ${x.fen}.`, mode: (x) => (x.mode === 'rang' ? 'Les tables sont en rangées.' : 'Les tables sont en îlots.') };
        const rows = c.melange(aOnly).slice(0, 4).map((k, i) => { const isA = (i + c.no) % 2 === 0; return [PH[k](isA ? a : b), isA]; }); if (rows.every((r) => r[1] === rows[0][1]) && rows.length > 1) rows[1] = [PH[c.melange(aOnly)[1]](a), true];
        return [deux({}), c.mots('Compte les tables des élèves. Un îlot, ce sont quatre tables.', [['', 'classe A :', String(n[0])], ['', 'classe B :', String(n[1])]], 2, { cols: 2, nobank: true, min: 48, fixe: true }), K.tf('De quelle classe parle la phrase ? Coche.', rows, { labels: ['classe A', 'classe B'], min: 44, max: 68 })]; }
      const x = V[c.no % 5][0], PH = [`Le bureau est devant, ${COINS[x.bureau][1]}.`, `L’armoire est ${COINS[x.armoire].join(', ')}.`, `Le coin lecture est ${COINS[x.coin].join(', ')}.`, 'Il y a quatre tables au milieu.', `Une plante est ${COINS[x.porte].join(', ')}.`];
      return [c.lis('Lis chaque phrase, puis dessine.', PH.map((s, i) => `${i + 1}. ${s}`)), c.art('Le plan vide : dessine les meubles.', (px) => K.big('vide', [640, 300], () => D.planVide(300), px), { min: 270, max: 310, key: PH.join(' '), words: PH }), c.ecris('Compare avec ta classe. Qu’est-ce qui est différent ?', 2, 'Dans ma classe,')];
    } });

  P.push({ id: 'G1-084', ...N('rooms-of-the-school', 'maps', 'K:places-on-the-school-map', GEO, 'Find the rooms of the school on a plan and follow a path',
    ['The Rooms of the School on a Plan', 'Follow the path. What do we do in each place? Draw lines.', 'Write the letter of each place. Draw the path. Tick.', 'Read the path. One sentence is wrong: which one? Draw arrows for your own path.']),
    per: 1, title: 'Les lieux de l’école sur le plan', but: 'Retrouver les lieux de l’école sur un plan et suivre un chemin.',
    ins: ['Suis le chemin sur le plan. Que fait-on dans chaque lieu ? Relie.', 'Écris la lettre de chaque lieu. Trace le chemin. Coche.', 'Lis le chemin. Une phrase est fausse : laquelle ? Coche. Écris ton chemin.'],
    how: 'Marchez d’abord le chemin du portail à la classe et dites les mots : je traverse, je longe, je tourne à gauche, je tourne à droite. Puis refaites-le du doigt sur le plan.',
    know: 'Le plan de la page est celui d’une école imaginaire. Accrochez à côté le plan de votre école.',
    lv: (lv, c) => {
      const RO = ['la classe', 'la bibliothèque', 'le bureau de la direction', 'les toilettes', 'la cantine', 'le gymnase'], pos = c.melange(RO), but = c.un(['la classe', 'la cantine', 'la bibliothèque', 'le gymnase', 'les toilettes']), au = (x) => x.replace(/^la /, 'à la ').replace(/^le /, 'au ').replace(/^les /, 'aux ');
      const FA = [['', 'la classe', '', 'J’apprends à lire.'], ['', 'la cantine', '', 'Je déjeune.'], ['', 'la bibliothèque', '', 'Je choisis un livre.'], ['', 'le gymnase', '', 'Je fais du sport.'], ['', 'les toilettes', '', 'Je me lave les mains.'], ['', 'le bureau de la direction', '', 'On y reçoit les familles.']];
      const plan = (h, o, q) => ({ ...c.grand(h, 'ecole', [640, 320], () => D.planEcole(pos, q), { words: pos.concat(q.but || ''), ...o }), plain: true });
      if (lv === 1) return [plan(`Repasse sur les pointillés, du portail jusqu’${au(but)}.`, { min: 300, max: 325 }, { noms: true, but, trace: true }), c.relie('Que fait-on dans ce lieu ? Relie.', FA, 4, { min: 46, max: 60, lw: 290 })];
      const L = c.melange(RO.concat('le préau')), at = Object.fromEntries(L.map((x, i) => [x, 'ABCDEFG'[i]]));
      if (lv === 2) return [plan('Observe le plan de l’école.', { min: 270, max: 305 }, { at }), c.lettres('Écris la lettre de chaque lieu.', RO.concat('le préau').map((t) => [t, at[t]]), { cols: 3, min: 44 }), { ...c.art(`Trace en rouge le chemin du portail jusqu’${au(but)}.`, () => '', { min: 1, key: `du portail, par la cour, jusqu’${au(but)}`, words: [but] }) }, c.vf('Vrai ou faux ? Coche.', ['Je traverse la cour pour aller aux salles.', 'Le préau protège de la pluie.', 'Le plan est vu de dessus.'], ['Le plan est vu de face.', 'Le préau est une salle fermée.', 'On déjeune dans le gymnase.'], 1, { min: 40 })];
      // the false sentence stands first, second or third
      const ko = (c.no + c.pair.half) % 3, faux = c.melange(['la cantine', 'le gymnase', 'la bibliothèque'].filter((x) => x !== but))[0], juste = ['J’entre par le portail.', 'Je traverse la cour.', `J’arrive ${au(but)}.`], ph = juste.map((s, i) => (i !== ko ? s : [`J’entre par ${faux}.`, `Je traverse ${faux}.`, `J’arrive ${au(faux)}.`][i]));
      return [plan('Regarde le chemin rouge sur le plan.', { min: 254, max: 290 }, { noms: true, but, trace: 'rouge' }), K.ask(`Awa raconte : « ${ph.join(' ')} »`, [{ q: 'Quelle phrase est fausse ? Coche.', o: ph.map((s) => `« ${s} »`), r: ko }], { stack: true }), { ...c.ecris('Écris la phrase juste.', 1, ''), key: juste[ko] }, c.ecris('Écris ton chemin du portail à ta classe.', 1, 'D’abord, je')];
    } });

  /* ================= 3. le calendrier */
  P.push({ id: 'G1-085', ...N('many-kinds-of-calendars', 'calendar', 'many-kinds-of-calendars', HIS, 'Know the calendars of the classroom and choose the right one for a question',
    ['Tear-Off Calendar, Day Wheel, Timetable', 'What is it called? Draw lines. Is it true? Tick.', 'What is it for? Draw lines. Which one tells you? Tick.', 'Read the timetable and answer. Fill in the week.']),
    per: 2, title: 'Éphéméride, roue des jours, emploi du temps', but: 'Reconnaître les outils du calendrier et choisir celui qui donne la réponse.',
    ins: ['Comment s’appelle l’outil ? Relie. Vrai ou faux ? Coche.', 'À quoi sert l’outil ? Relie. Quel outil te répond ? Coche.', 'Lis l’emploi du temps et coche. Puis complète ta semaine.'],
    how: 'Montrez les vrais outils de la classe et utilisez-les chaque matin : on arrache la feuille, on tourne la roue, on lit l’emploi du temps du jour.',
    know: 'L’éphéméride a une feuille par jour. La roue des jours recommence toujours : après dimanche vient lundi. Dans beaucoup de communes, il n’y a pas classe le mercredi.',
    lv: (lv, c) => {
      const OU = [['!ephemeride', 'l’éphéméride', '', 'une feuille par jour'], ['!roue', 'la roue des jours', '', 'un tour, de lundi à dimanche'], ['!mois', 'le calendrier du mois', '', 'une seule page, avec une case par jour'], ['!emploi', 'l’emploi du temps', '', 'ce qu’on fait et à quelle heure']];
      const q = [['Quel jour vient après jeudi ?', 'la roue des jours', ['l’horloge de la gare', 'le thermomètre']], ['À quelle heure va-t-on au sport ?', 'l’emploi du temps', ['l’éphéméride', 'la roue des jours']], ['Combien de jours y a-t-il en juin ?', 'le calendrier du mois', ['la roue des jours', 'l’emploi du temps']], ['Quelle est la date d’aujourd’hui ?', 'l’éphéméride', ['l’emploi du temps', 'la règle']]];
      const vf = [['Après dimanche, la semaine recommence.', 'Une semaine a sept jours.', 'On arrache une feuille de l’éphéméride chaque jour.', 'Le mois de juin a trente jours.'], ['Une semaine a cinq jours.', 'Après lundi vient dimanche.', 'L’éphéméride donne l’heure.', 'La roue des jours s’arrête le vendredi.']];
      if (lv === 1) return [c.relie('Comment s’appelle l’outil ? Relie.', OU.map(([f, t]) => [f, '', '', t, t]).map((x) => { x[4] = x[3]; return x; }), 4, { min: 84, max: 108, lw: 190, rw: 340 }), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 3, { min: 44 })];
      if (lv === 2) return [c.relie('Qu’y trouve-t-on ? Relie.', OU, 4, { min: 66, max: 84, lw: 300, rw: 320 }), c.q('Quel outil te donne la réponse ? Coche.', q, 2, { stack: true })];
      const E = D.emploiCP(c); return [E.part, poser(c, 'Lis l’emploi du temps et coche.', E.qs, {}), D.semaineVide(K, 'Complète l’emploi du temps de ta classe.')];
    } });

  P.push({ id: 'G1-086', ...N('class-events-on-the-calendar', 'calendar', '2:calendar', HIS, 'Read class events on a month page and count the days between them',
    ['Class Events on the Calendar', 'Look at the calendar. On which day is it? Tick.', 'Look at today. Yesterday, tomorrow, next week? Tick.', 'Find the last event and the next one. Count the days. Write.']),
    per: 2, title: 'Les évènements sur le calendrier', but: 'Lire les évènements de la classe sur un calendrier et compter les jours.',
    ins: ['Observe le calendrier. Quel jour est-ce ? Coche.', 'Trouve aujourd’hui. C’était hier ? Ce sera demain ? Coche.', 'Trouve le dernier évènement et le prochain. Compte les jours et coche. Écris.'],
    how: 'Écrivez les évènements de la classe sur le grand calendrier, avec un petit dessin. Chaque matin, on dit : « Hier, nous avons… Aujourd’hui… Demain, nous allons… »',
    know: 'Hier est le jour juste avant aujourd’hui, avant-hier le jour encore avant ; demain est le jour juste après, après-demain le suivant. Le mois de novembre de la page commence un lundi : la classe reprend le 8, après les vacances, et le 11 est un jour férié.',
    lv: (lv, c) => D.evenements(K, c, lv, poser) });

  /* ================= 4. droits et République */
  P.push({ id: 'K-751', per: 2, title: 'J’ai des droits, comme tous les enfants', but: 'Reconnaître des droits de l’enfant et les distinguer d’une envie.',
    ins: ['Quel droit vois-tu ? Relie. Un droit ou une envie ? Coche.', 'Relie chaque image à son droit. Un droit ou une envie ? Coche.', 'Un droit ou une envie ? Coche. Lis et coche. Choisis un droit et explique.'],
    how: 'Lisez les images une par une et demandez : « Que se passerait-il si un enfant n’avait pas cela ? » On distingue ce dont chaque enfant a besoin de ce dont on a envie.',
    know: 'Les droits des enfants sont écrits dans la Convention internationale des droits de l’enfant, adoptée le 20 novembre 1989. Ils sont les mêmes pour tous les enfants.',
    safe: 'Si un enfant raconte qu’il est en danger, écoutez-le, notez ses mots et suivez la procédure de l’école. Le 119, Allô enfance en danger, répond jour et nuit.',
    lv: (lv, c) => {
      const DR = [['su/recht-bildung', 'aller à l’école'], ['!soin', 'être soigné'], ['su/recht-name', 'avoir un nom'], ['su/recht-spiel', 'jouer'], ['su/recht-schutz', 'être protégé'], ['c:handupp', 'donner son avis']], R = DR.map(([f, t]) => [f, '', '', t, t]).map((x) => { x[4] = x[3]; return x; });
      const EN = [['classroom/tablet', 'avoir une tablette neuve'], ['easter/chocolate', 'manger du chocolat tous les jours'], ['toys/robot', 'avoir dix robots'], ['toys/scooter', 'avoir la même trottinette que mon voisin']].slice(0, 3).concat([['toys/bicycle', 'avoir le plus beau vélo']]);
      const vf = [['Tous les enfants ont les mêmes droits.', 'Un enfant a le droit d’être soigné.', 'Un enfant a le droit de jouer et de se reposer.', 'Personne n’a le droit de frapper un enfant.'], ['Seuls les garçons ont le droit d’aller à l’école.', 'Un enfant n’a pas le droit de donner son avis.', 'Les droits changent avec la couleur de la peau.', 'Un enfant sage a plus de droits qu’un autre.']];
      if (lv === 1) return [c.relie('Quel droit vois-tu ? Relie.', R, 3, { min: 82, max: 108, lw: 220, rw: 300 }), c.vf('Un droit ou une envie ? Coche.', DR.slice(0, 5), EN, 4, { labels: ['un droit', 'une envie'], min: 58, max: 74 })];
      if (lv === 2) return [c.relie('Quel droit vois-tu ? Relie.', R, 4, { min: 66, max: 80, lw: 220, rw: 300 }), c.vf('Un droit ou une envie ? Coche.', DR, EN, 4, { labels: ['un droit', 'une envie'], min: 56, max: 66 })];
      return [c.vf('Un droit ou une envie ? Coche.', DR, EN, 4, { labels: ['un droit', 'une envie'], min: 56, max: 62 }), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 3, { min: 42, max: 50 }), c.ecris('Choisis un droit. Pourquoi est-il important ?', 2, 'Tous les enfants ont le droit')];
    } });

  P.push({ id: 'G1-028', per: 2, title: 'Bleu, blanc, rouge : le drapeau français', but: 'Reconnaître le drapeau français, le colorier et dire où on le voit.',
    ins: ['Quel est le drapeau français ? Coche. Colorie-le.', 'Quel est le drapeau français ? Coche. Colorie-le. Où le voit-on ? Coche.', 'Où voit-on le drapeau ? Coche. Lis et coche. Colorie et écris.'],
    how: 'Cherchez le drapeau autour de l’école : sur la façade, à la mairie. On remarque l’ordre : le bleu est près de la hampe, puis le blanc, puis le rouge.',
    know: 'Le drapeau réunit le blanc, couleur du roi, et le bleu et le rouge, couleurs de la ville de Paris. Il date de la Révolution ; sa forme est fixée en 1794. La Constitution dit : « L’emblème national est le drapeau tricolore, bleu, blanc, rouge. »',
    lv: (lv, c) => {
      const V = ['dItalie', 'dBelgique', 'dIrlande', 'dRoumanie', 'dPays-Bas'], w = c.prends(V, lv === 1 ? 2 : 3), drap = (h, o) => c.art(h, (px) => D.drapeau(px), { min: 190, max: 260, key: 'bleu près de la hampe, blanc au milieu, rouge au bout', ...o });
      const quel = () => { const L = c.melange([['dFrance', true]].concat(w.map((x) => [x, false]))); const P1 = K.pick('Quel est le drapeau français ? Coche.', L.map(([f, r], i) => ({ f: K.fig('!' + f), text: 'drapeau ' + (i + 1), right: r })), { cols: L.length, min: 150, max: 190, figMax: 120 }); return { ...P1, words: L.map((x) => x[0]) }; };
      const OU = [['!mairie', 'sur la mairie'], ['!ecole', 'sur l’école'], ['!monument', 'au monument, le 11 novembre'], ['!feuartifice', 'le 14 juillet'], ['!hymnematch', 'avant un match de l’équipe de France']], NO = [['!boulangerie', 'sur le pain du boulanger'], ['k:sover', 'sur le lit d’un enfant'], ['camping/forest', 'sur un arbre de la forêt'], ['su/poisson-aquarium', 'au fond de l’aquarium']], SANS = OU.map(([f, t]) => [f + 'Gris', t]);   // the colours are asked on the same page
      const vf = [['Le drapeau français a trois couleurs.', 'Les trois bandes ont la même largeur.', 'Le bleu est près de la hampe.', 'Le drapeau représente la République française.'], ['Le drapeau français a une étoile au milieu.', 'Le vert est une couleur du drapeau français.', 'Les bandes sont couchées.', 'Le rouge est près de la hampe.']];
      if (lv === 1) return [quel(), drap('Colorie dans l’ordre : bleu près de la hampe, blanc, rouge.', { min: 230, max: 380 })];
      if (lv === 2) return [quel(), drap('Colorie le drapeau français avec ses trois couleurs, dans l’ordre.', { min: 140, max: 160 }), c.vf('Où voit-on le drapeau français ? Ici, on a caché ses couleurs. Coche.', SANS.slice(0, 4), NO, 3, { labels: ['oui', 'non'], min: 64, max: 72 })];
      return [c.coche('Où et quand voit-on le drapeau français ? Ici, on a caché ses couleurs. Coche trois images.', SANS, NO, 3, 1, { cols: 4, min: 160, max: 190 }), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 2, { min: 42, max: 50 }), drap('Colorie le drapeau français, dans l’ordre.', { min: 120, max: 140 }), c.ecris('Où as-tu vu ce drapeau ?', 1, 'J’ai vu le drapeau')];
    } });

  P.push({ id: 'G1-087', ...N('la-marseillaise', 'sorting-categories', 'la-marseillaise', CIV, 'Recognise the French national anthem: where it is heard and how we listen',
    ['Listening to La Marseillaise', 'Listen to the anthem. Where do we hear it? Tick. Tick how you feel.', 'Where and when do we hear it? How do we listen? Tick. Write its name.', 'Put its story in order: write 1, 2, 3. Read and tick. Write why it has this name.']),
    per: 2, title: 'J’écoute La Marseillaise, l’hymne de la France', but: 'Reconnaître La Marseillaise, dire où on l’entend et comment on l’écoute.',
    ins: ['Écoute l’hymne. Où l’entend-on ? Coche. Que ressens-tu ? Coche.', 'L’entend-on à ce moment ? Coche. Comment l’écoute-t-on ? Coche. Recopie son nom.', 'Range l’histoire de l’hymne : écris 1, 2, 3. Lis et coche. Écris.'],
    how: 'Faites écouter La Marseillaise jouée par un orchestre, une première fois les yeux fermés, une deuxième fois debout. Au CP, on la reconnaît ; on n’a pas à la réciter.',
    know: 'Claude Joseph Rouget de Lisle l’écrit à Strasbourg en avril 1792. Des volontaires de Marseille la chantent en arrivant à Paris, à l’été de la même année : voilà d’où vient son nom. Elle est l’hymne national depuis 1879. Les paroles parlent d’une guerre d’il y a plus de deux cents ans : dites-le simplement si un enfant pose la question.',
    lv: (lv, c) => {
      const OU = [['!hymnematch', 'avant un match de l’équipe de France'], ['!ceremonie', 'à la cérémonie du 11 novembre'], ['!chanterentree', 'à l’école, avec la classe']], NO = [['k:sover', 'quand on dort'], ['P:lunch', 'pendant le repas'], ['k:saga', 'pendant l’histoire du soir'], ['k:borsta', 'quand on se brosse les dents']];
      const EM = [['emotions/happy', 'de la joie'], ['emotions/content', 'du calme'], ['emotions/surprised', 'de la surprise'], ['k:dansar', 'l’envie de bouger']];
      const at = [['Je me tiens debout.', 'J’écoute sans parler.', 'Je reste calme jusqu’à la fin.', 'Je peux chanter avec les autres.'], ['Je joue avec mes mains.', 'Je parle à mon voisin.', 'Je mange mon goûter.', 'Je fais des grimaces.']];
      const HI = [['!rouget', 'Rouget de Lisle écrit le chant à Strasbourg.', 'Strasbourg'], ['!marche', 'Des volontaires de Marseille le chantent en marchant vers Paris.', 'Marseille et Paris'], ['!hymnematch', 'Il devient l’hymne de la France.', 'hymne de la France']];
      const nom = c.mots('Recopie le nom de l’hymne de la France.', [['', 'La', 'Marseillaise']], 1, { nobank: true, min: 48, max: 56 });
      if (lv === 1) return [c.coche('Où l’entend-on ? Coche trois images.', OU, NO, 3, 1, { cols: 4, min: 176, max: 220 }), c.vf('Comment l’écoute-t-on ? Coche.', at[0], at[1], 3, { labels: ['oui', 'non'], min: 44, max: 56 }), c.choix('Que ressens-tu quand tu l’écoutes ? Coche.', EM, { cols: 4, max: 150 })];
      if (lv === 2) return [c.vf('L’entend-on à ce moment ? Coche.', OU, NO, 4, { labels: ['oui', 'non'], min: 58, max: 72 }), c.vf('Comment l’écoute-t-on ? Coche.', at[0], at[1], 3, { labels: ['oui', 'non'], min: 44, max: 54 }), nom];
      return [c.ordre('L’histoire de l’hymne : écris 1, 2, 3.', HI, { cols: 3, min: 230, max: 260, figMax: 120 }), c.q('Lis et coche.', [['Comment écoute-t-on l’hymne ?', 'debout', ['couché', 'en courant']], ['L’hymne de la France, c’est…', 'un chant', ['un drapeau', 'une danse']], ['Quand l’entend-on ?', 'le 14 juillet', ['le jour de Noël', 'le jour des crêpes']]], 2), c.ecris('Pourquoi s’appelle-t-il « La Marseillaise » ?', 2, 'Des volontaires de')];
    } });

  P.push({ id: 'G1-088', ...N('remembrance-days', 'calendar', 'remembrance-days', HIS, 'Know 11 November, 8 May and 14 July: a day to remember, a day to celebrate',
    ['11 November, 8 May and 14 July', 'Remember or celebrate? Tick. Tick the date of each picture.', 'Three dates: put them in the year. Remember or celebrate? Tick.', 'Look at the monument. Read and tick. Write why people come together.']),
    per: 2, title: 'Le 11 novembre, le 8 mai et le 14 juillet', titleOf: { 1: 'Le 11 novembre et le 14 juillet' }, but: 'Situer des dates de la République et dire si l’on se souvient ou si l’on fête.',
    ins: ['Quelle est la date ? Coche. On se souvient ou on fait la fête ? Coche. Dessine.', 'Colorie les trois mois. Écris le mois qui manque. Souvenir ou fête ? Coche.', 'Observe le monument. Lis et coche. Écris pourquoi la commune se rassemble.'],
    how: 'Allez voir le monument aux morts de la commune : on lit quelques noms, on cherche les dates, on parle doucement. Pour le 14 juillet, chacun raconte ce qu’il a vu.',
    know: 'Le 11 novembre 1918, les combats de la Première Guerre mondiale s’arrêtent ; ce jour-là, la France rend hommage à tous les morts pour la France. Le 8 mai 1945 marque la fin de la Seconde Guerre mondiale en Europe. Le 14 juillet est la fête nationale. Le bleuet est en France la fleur du souvenir.',
    safe: 'Des enfants de la classe ont pu connaître une guerre ou un deuil : parlez avec des mots simples, sans image de combat, et laissez chacun se taire s’il le souhaite.',
    lv: (lv, c) => {
      const SO = [['!monument', 'le monument et ses fleurs'], ['!ceremonie', 'la cérémonie en silence']], FE = [['!feuartifice', 'le feu d’artifice'], ['!bal', 'le bal']];
      const q = [['Que voit-on sur le monument ?', 'des noms et des dates', ['le nom des rues', 'le nom des maires']], ['Qui rappelle-t-on ce jour-là ?', 'les soldats morts pour la France', ['les rois de France', 'les maires de la commune']], ['Quelle fleur est la fleur du souvenir ?', 'le bleuet', ['la tulipe', 'le tournesol']], ['Comment se tient-on pendant la cérémonie ?', 'en silence', ['en discutant', 'en jouant']]];
      const vf = [['Le 14 juillet est la fête nationale.', 'Le 11 novembre, on se souvient.', 'Le 8 mai, une guerre s’est terminée en Europe.', 'Le bleuet est la fleur du souvenir.'], ['Le 11 novembre est la fête nationale.', 'La rose est la fleur du souvenir.', 'Le 8 mai est en automne.', 'Le 14 juillet, une guerre s’est terminée.']];
      const lab = { labels: ['on se souvient', 'on fait la fête'], min: 62, max: 80 };
      if (lv === 1) return [c.vf('À quelle date correspond cette image ? Coche.', SO.concat([['!bleuet', 'le bleuet sur le manteau']]), FE, 4, { labels: ['11 novembre', '14 juillet'], min: 68, max: 84 }), c.vf('Que fait-on ce jour-là ? Coche.', ['le 11 novembre'], ['le 14 juillet'], 2, { ...lab, min: 50, max: 58 }), c.dessine('Dessine le feu d’artifice du 14 juillet.', '', { min: 140, max: 230 })];
      if (lv === 2) return [c.art('Colorie les cases des mois de mai, de juillet et de novembre.', (px) => D.bandeMois(px), { min: 90, max: 100, key: 'mai, juillet, novembre' }), c.mots('Écris le mois qui manque.', [['!ceremonie', 'le 8', 'mai'], ['!feuartifice', 'le 14', 'juillet'], ['!monument', 'le 11', 'novembre']], 3, { min: 62, max: 76 }), c.vf('On se souvient ou on fait la fête ? Coche.', SO.concat([['!bleuet', 'le bleuet']]), FE, 2, { ...lab, min: 58 })];
      return [c.art('Observe le monument aux morts de la commune.', (px) => D.monument(px), { min: 210, max: 240 }), c.q('Lis et coche.', q, 1), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 2, { min: 42 }), c.ecris('Pourquoi la commune se rassemble-t-elle ?', 1, 'Elle se rassemble pour')];
    } });

  /* ================= 5. les saisons, le temps qui passe */
  P.push({ id: 'G1-089', ...N('seasons-where-i-live', 'seasons', 'seasons-where-i-live', GEO, 'Compare the seasons in two places of France: Lille and La Réunion',
    ['The Seasons Where I Live', 'The four seasons in Lille. Write the right season. Draw your season.', 'Lille and La Réunion in January and in July: tick what is right.', 'Compare two places. One picture is impossible: which one? Write about where you live.']),
    per: 3, title: 'Les saisons là où je vis', but: 'Comparer les saisons à Lille et à La Réunion, puis là où l’on vit.',
    ins: ['Quelle saison est-ce à Lille ? Coche. Dessine la saison là où tu vis.', 'En janvier et en juillet : à Lille ou à La Réunion ? Coche.', 'Lis les deux lettres et coche. Écris les saisons là où tu vis.'],
    how: 'Cherchez Lille et l’île de La Réunion sur le planisphère de la classe. On compare la même date dans les deux lieux : les vêtements, les arbres, les jeux dehors.',
    know: 'En France métropolitaine, il y a quatre saisons. À La Réunion, il y a une saison chaude et humide, de novembre à avril, et une saison plus fraîche et plus sèche, de mai à octobre. En janvier, il y fait donc chaud.',
    lv: (lv, c) => {
      const v = c.no % 3, S = [['!hiver#' + v, 'l’hiver'], ['!printemps#' + v, 'le printemps'], ['!ete#' + v, 'l’été'], ['!automne#' + v, 'l’automne']];
      if (lv === 1) return [K.ask('Voici Lille, une ville du nord. Quelle saison est-ce ? Coche.', c.melange(S).map(([f, t], i) => { const w = S.map((x) => x[1]).filter((x) => x !== t), o = [w[i % 3], w[(i + 1) % 3]], r = (i + c.no) % 3; o.splice(r, 0, t); return { q: '', id: f, f: K.fig(f), o, r }; }), { min: 84, max: 108, figMax: 96 }), c.dessine('Dessine la saison d’aujourd’hui, là où tu vis.', '', { min: 160, max: 260 })];
      const li = [['!hiver#' + v, 'En janvier, il fait froid. L’arbre n’a plus de feuilles.'], ['!ete#' + v, 'En juillet, c’est l’été. Il fait chaud.'], 'Au printemps, les arbres fleurissent.', 'Il y a quatre saisons.'], re = [['!reunionJanvier#' + v, 'En janvier, il fait très chaud et il pleut souvent.'], ['!reunionJuillet#' + v, 'En juillet, il fait plus frais et plus sec.'], 'On peut se baigner dans la mer en janvier.', 'Il y a une saison chaude et une saison plus fraîche.'];
      if (lv === 2) return [c.vf('À Lille ou à La Réunion ? Coche.', li.slice(0, 2), re.slice(0, 2), 4, { labels: ['Lille', 'La Réunion'], min: 78, max: 98, figMax: 86 }), c.q('Lis et coche.', [['Nous sommes en janvier. Où est-ce l’hiver ?', 'à Lille', ['à La Réunion', 'nulle part']], ['Nous sommes en janvier. Où joue-t-on en tee-shirt dehors ?', 'à La Réunion', ['à Lille', 'nulle part']], ['Nous sommes en juillet. Où est-ce l’été ?', 'à Lille', ['à La Réunion', 'nulle part']], ['Que porte un enfant de Lille en janvier ?', 'un manteau', ['un maillot de bain', 'des sandales']]], 2)];
      return [c.lis('', 'Janvier, Lille. « Cher Noé, il gèle. Je mets mon bonnet et mes gants. La nuit tombe tôt. Jeanne »', '!hiver#1'), c.lis('', 'Janvier, Saint-Pierre de La Réunion. « Chère Jeanne, il fait chaud et il a beaucoup plu. Ce sont les grandes vacances. Je me baigne dans le lagon. Noé »', '!reunionJanvier#0'), c.q('Lis et coche.', [['Quel mois est-ce dans les deux lettres ?', 'janvier', ['juillet', 'avril']], ['Quelle image est impossible en janvier à Saint-Pierre ?', 'un bonhomme de neige sur la plage', ['un enfant en short', 'une grosse pluie']], ['Qui met un bonnet ?', 'Jeanne', ['Noé', 'personne']], ['Que fait Noé ?', 'Il se baigne.', ['Il fait du ski.', 'Il ramasse des feuilles mortes.']]], 2, { k: 2, min: 74 }), c.ecris('Et là où tu vis ? Écris le temps qu’il fait en janvier et en juillet.', 2, 'Là où je vis, en janvier,')];
    } });

  P.push({ id: 'G1-634', replaces: true, per: 3, title: 'Mon ombre au fil de la journée', but: 'Observer comment l’ombre change de côté et de longueur dans la journée.',
    ins: ['Où est le soleil ? Relie la phrase à l’image. Vrai ou faux ? Coche.', 'Range les images : écris 1, 2, 3. Mesure ton ombre. Vrai ou faux ? Coche.', 'Mesure ton ombre trois fois et écris. Coche. Dessine et explique.'],
    how: 'Un jour de soleil, tracez à la craie l’ombre d’un élève trois fois : le matin, vers 13 h ou 14 h, puis en fin d’après-midi. L’élève pose les pieds toujours au même endroit.',
    know: 'L’ombre est à l’opposé du soleil. Elle est la plus courte quand le soleil est au plus haut : en France métropolitaine, vers 13 h en hiver et vers 14 h en été, jamais exactement à midi à la montre. Sur les images, on regarde vers le sud : le soleil se lève à gauche, à l’est, et se couche à droite, à l’ouest.',
    safe: 'On ne regarde jamais le soleil en face, même avec des lunettes de soleil.',
    lv: (lv, c) => {
      const v = c.no % 4, OM = [['!ombreMatin#' + v, 'le matin'], ['!ombreMidi#' + v, 'vers 13 h ou 14 h'], ['!ombreSoir#' + v, 'en fin d’après-midi']];
      const vf = [['Quand le soleil est haut, mon ombre est courte.', 'Mon ombre est du côté opposé au soleil.', 'Mon ombre change de place pendant la journée.', 'Sans lumière, je n’ai pas d’ombre.'], ['Mon ombre est la plus longue quand le soleil est haut.', 'Mon ombre est du côté du soleil.', 'Mon ombre garde la même taille.', 'Mon ombre a la couleur de mes habits.']];
      const rel = [['', 'Le soleil vient de se lever, d’un côté.', OM[0][0], '', '', 'matin'], ['', 'Le soleil est très haut.', OM[1][0], '', '', 'soleil haut'], ['', 'Le soleil descend, de l’autre côté.', OM[2][0], '', '', 'fin d’après-midi']];
      const tab = (h) => D.tableTemp(K, h, ['le matin', 'vers 13 h ou 14 h', 'en fin d’après-midi'], null, ['heure', 'longueur']);
      if (lv === 1) return [c.relie('Ici, le soleil se lève à gauche. Relie la phrase à l’image.', rel, 3, { min: 92, max: 118, lw: 330, rw: 220, figMax: 112 }), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 4, { min: 44 })];
      if (lv === 2) return [c.ordre('Ici, le soleil se lève à gauche. Range la journée : écris 1, 2, 3.', OM.map(([f, t]) => [f, '', t]), { cols: 3, min: 180, max: 215, figMax: 130 }), tab('Mesure ton ombre avec tes pieds ou un mètre. Écris.'), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 3, { min: 42 })];
      return [tab('Mesure ton ombre trois fois le même jour. Écris.'), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 2, { min: 42 }), c.dessine(c.un(['Dessine le soleil, un arbre et son ombre.', 'Dessine le soleil, un enfant et son ombre.', 'Dessine le soleil, un panneau et son ombre.', 'Dessine le soleil, une maison et son ombre.', 'Dessine le soleil, un chat et son ombre.']), '', { min: 120, max: 210 }), c.ecris('Quand ton ombre est-elle la plus courte ? Pourquoi ?', 2, 'Mon ombre est la plus courte')];
    } });

  P.push({ id: 'G1-090', ...N('time-comes-back-time-goes-on', 'calendar', 'time-comes-back-time-goes-on', HIS, 'Tell what comes back again and again from what happens only once',
    ['The Wheel and the Timeline', 'Does it come back or happen only once? Tick.', 'On the wheel or on the timeline? Tick. Is it true? Tick.', 'Fill in the wheel of the year and your own timeline. Explain the difference.']),
    per: 3, title: 'La roue et la frise : ce qui revient, ce qui passe', but: 'Distinguer ce qui revient chaque année de ce qui n’arrive qu’une fois.',
    ins: ['Cela revient ou cela n’arrive qu’une fois ? Coche.', 'Sur la roue ou sur la frise ? Coche. Vrai ou faux ? Coche.', 'Colorie la roue. Remplis la frise de ta vie. Coche. Explique la différence.'],
    how: 'Montrez une vraie roue et une longue bande de papier. Faites un tour avec la roue : on revient au départ. Avancez sur la bande : on ne revient pas en arrière.',
    know: 'L’anniversaire revient chaque année ; la naissance, elle, n’a lieu qu’une fois. C’est la même date, mais pas le même évènement.',
    lv: (lv, c) => {
      const RE = [['!automne', 'l’automne'], ['!feuartifice', 'le 14 juillet'], ['4th of July/cake', 'mon anniversaire'], ['!ephemeride', 'le mardi'], ['k:sover', 'la nuit'], ['!hiver#1', 'l’hiver']], UN = [['su/recht-name', 'ma naissance'], ['su/los-tand', 'ma première dent tombée'], ['!premierjour', 'mon premier jour au CP'], ['!premierspas', 'mes premiers pas']];
      const vf = [['Après l’hiver vient encore le printemps.', 'On naît une seule fois.', 'Mon anniversaire revient chaque année.', 'Sur la frise, le temps avance.'], ['Je peux redevenir un bébé.', 'Lundi revient une fois par mois.', 'La roue des saisons s’arrête en automne.', 'Mon premier jour au CP revient tous les ans.']];
      if (lv === 1) return [c.vf('Cela revient ou cela n’arrive qu’une fois ? Coche.', RE.slice(0, 5), UN, 6, { labels: ['cela revient', 'une seule fois'], min: 66, max: 92, figMax: 84 })];
      if (lv === 2) return [c.tri('Où le ranges-tu ? Coche.', [['!roue', 'sur la roue', 'sur la roue'], ['!friseico', 'sur la frise', 'sur la frise']], [RE, UN], 5, { min: 58, max: 68, colW: 116 }), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 3, { min: 42 })];
      return [c.art('La roue de l’année : colorie le mois de ton anniversaire et le mois d’aujourd’hui.', (px) => D.roueAnnee(px), { min: 206, max: 240 }), c.art('La frise de ma vie : écris ou dessine ce qui n’est arrivé qu’une fois.', (px) => D.friseVide(px, ['ma naissance', 'la maternelle', 'le CP']), { min: 136, max: 150 }), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 1, { min: 40, max: 46 }), c.ecris('Quelle est la différence entre la roue et la frise ?', 1, 'Sur la roue,')];
    } });

  P.push({ id: 'G1-091', ...N('tools-that-measure-time', 'telling-time', 'tools-that-measure-time', HIS, 'Name the tools that tell the time or measure how long something takes',
    ['Tools That Measure Time', 'What is it called? Draw lines. What do you need? Tick.', 'Is it mostly for telling the time or for measuring how long? Tick. What do you need? Tick.', 'What do you need? Tick. Measure a song with two tools and write.']),
    per: 3, title: 'Sablier, pendule, montre, réveil : mesurer le temps', but: 'Nommer les outils qui donnent l’heure ou qui mesurent une durée.',
    ins: ['Comment s’appelle l’outil ? Relie. De quoi as-tu besoin ? Coche.', 'Donner l’heure ou mesurer une durée : à quoi sert-il surtout ? Coche. Lis et coche.', 'De quoi as-tu besoin ? Coche. Mesure une chanson avec deux outils. Écris.'],
    how: 'Mesurez la même action deux fois, par exemple ranger la classe : une fois avec le sablier, une fois avec la montre. On compare ce que dit chaque outil.',
    know: 'La montre, l’horloge, la pendule, le réveil et le cadran solaire donnent l’heure. Le sablier, le chronomètre et le minuteur mesurent une durée. Le cadran solaire ne marche que quand il y a du soleil.',
    lv: (lv, c) => {
      const HE = [['!montre', 'la montre'], ['!horloge', 'l’horloge'], ['!pendule', 'la pendule'], ['!reveilnum', 'le réveil'], ['!cadran', 'le cadran solaire']], DU = [['!sablier', 'le sablier'], ['!chrono', 'le chronomètre'], ['!minuteur', 'le minuteur']];
      const NO = [HE[0], HE[3], DU[0], DU[1], HE[4]].map(([f, t]) => { const x = [f, '', '', t]; x[4] = t; return x; });
      const q = [['Tu veux te lever à 7 h. De quoi as-tu besoin ?', 'd’un réveil', ['d’un sablier', 'd’un cadran solaire']], ['Tu veux savoir qui court le plus vite. De quoi as-tu besoin ?', 'd’un chronomètre', ['d’un réveil', 'd’un calendrier']], ['Le gâteau cuit trente minutes. De quoi as-tu besoin ?', 'd’un minuteur', ['d’un cadran solaire', 'd’une éphéméride']], ['Dans un jeu, on retourne l’outil pour recommencer. De quoi as-tu besoin ?', 'd’un sablier', ['d’une horloge', 'd’un réveil']], ['Tu marches dans la rue et tu veux savoir l’heure. De quoi as-tu besoin ?', 'd’une montre', ['d’un sablier', 'd’un minuteur']]];
      if (lv === 1) return [c.relie('Comment s’appelle l’outil ? Relie.', NO, 5, { min: 66, max: 92, lw: 180, rw: 300 }), c.q('De quoi as-tu besoin ? Coche.', q, 1, { stack: true })];
      if (lv === 2) return [c.vf('À quoi sert-il surtout : à donner l’heure ou à mesurer une durée ? Coche.', HE, DU, 6, { labels: ['l’heure', 'une durée'], min: 56, max: 66 }), c.q('De quoi as-tu besoin ? Coche.', q, 1, { stack: true })];
      const m = c.mots('Mesure une chanson de la classe avec deux outils.', [['!sablier', 'nombre de sabliers :', ''], ['!chrono', 'nombre de minutes :', '']], 2, { nobank: true, min: 58, max: 70, fixe: true }); m.key = 'selon la chanson';
      return [c.q('De quoi as-tu besoin ? Coche.', q, 2, { stack: true }), m, c.ecris('Quel outil est le plus précis pour ta chanson ? Pourquoi ?', 2, 'Le plus précis est')];
    } });

  P.push({ id: 'G1-092', ...N('before-after-same-time', 'story-sequencing', 'before-after-same-time', HIS, 'Read two parallel strips and say what happens before, after and at the same time',
    ['Before, After, at the Same Time', 'Look at the morning. Before or after? Tick.', 'Two children, one morning. Before, after or at the same time? Tick.', 'Read the sentences and fill in the second strip. Finish the sentence.']),
    per: 3, title: 'Avant, après, en même temps', but: 'Lire deux bandes du temps et dire ce qui arrive avant, après, en même temps.',
    ins: ['Regarde la matinée. Avant ou après ? Coche. Dessine la suite.', 'Regarde les deux matinées. Avant, après ou en même temps ? Coche.', 'Lis les phrases. Dessine la matinée de Noé. Écris avec « pendant que ».'],
    how: 'Jouez la scène à deux : pendant qu’un élève met son manteau, un autre range son cahier. La classe dit : « Pendant que… » Puis lisez les deux bandes de haut en bas, heure par heure.',
    know: 'Deux images l’une au-dessus de l’autre se passent à la même heure : c’est « en même temps ». Plus on va vers la droite, plus il est tard.',
    lv: (lv, c) => D.paralleles(K, c, lv, poser) });
  return P;
};
