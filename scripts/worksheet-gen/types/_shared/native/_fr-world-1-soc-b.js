/** _fr-world-1-soc-b.js: histoire, géographie, EMC au CP, unités 6 à 10 (ma vie et ma famille, les émotions, le quartier,
 *  mon corps est à moi, le monde) */
'use strict';
module.exports = (K) => {
  const D = require('./_fr-world-1-art5.js');
  const N = (slug, type, point, strand, skillEn, en) => ({ slug, type, point: point.includes(':') ? point : '1:' + point, reuse: point.includes(':'), strand, skillEn, en });
  const P = [], CIV = 'Social Studies', GEO = 'Social Studies', HIS = 'Social Studies', EMO = 'Social-Emotional Learning', HEA = 'Health';
  const poser = (c, h, rows, o = {}) => K.ask(h, rows.map(([q, a, w, f], i) => { const x = w.slice(0, 2), r = (c.no + i) % (x.length + 1); x.splice(r, 0, a); return { q, f: K.fig(f), o: x, r }; }), o);
  /** picture on the left, its words on the right; the key says the words */
  const im = (L) => L.map(([f, t]) => [f, '', '', t, t, t]);

  /* ================= 6. ma vie, ma famille */
  P.push({ id: 'G1-755', per: 3, title: 'La frise de ma journée', but: 'Ranger les moments de la journée et dire si c’est le matin ou le soir.',
    ins: ['Range la journée : écris 1, 2, 3, 4. Le matin ou le soir ? Coche.', 'Matin, midi, après-midi ou soir ? Coche. Lis et coche.', 'Dessine ta journée sur la frise. Lis et coche. Écris.'],
    how: 'Affichez quatre grandes étiquettes : matin, midi, après-midi, soir. Chaque élève place un moment de sa journée. On ne demande pas l’heure.',
    know: 'Le déjeuner est le repas de midi, le goûter celui de l’après-midi, le dîner celui du soir. Dans certaines familles et certaines régions, on dit « le dîner » pour midi et « le souper » pour le soir : acceptez-le.',
    lv: (lv, c) => {
      const J = [['!reveilnum', 'Je me lève.', 'je me lève'], ['c:handupp', 'Je travaille en classe.', 'la classe'], ['P:mellanmal', 'Je prends mon goûter.', 'le goûter'], ['k:sover', 'Je dors.', 'je dors']];
      const S1 = [['k:saga', 'J’écoute l’histoire du soir.'], ['k:sover', 'Je m’endors.'], ['c:dusch', 'Je me douche avant le dîner.']];
      const mo = [[['!reveilnum', 'Je me réveille.'], ['P:kladerpa', 'Je m’habille pour l’école.']], [['P:lunch', 'Je déjeune à la cantine.']], [['P:mellanmal', 'Je prends mon goûter.'], ['P:hamtning', 'On vient me chercher après l’école.']], [['k:saga', 'J’écoute l’histoire du soir.'], ['k:sover', 'Je m’endors.']]];
      const q = [['Quel repas prend-on à midi ?', 'le déjeuner', ['le goûter', 'le petit déjeuner']], ['Quel repas prend-on après l’école ?', 'le goûter', ['le dîner', 'le petit déjeuner']], ['Quel moment vient juste après le matin ?', 'le midi', ['le soir', 'la nuit']], ['Quand fait-il nuit dehors ?', 'quand je dors', ['à midi', 'à la récréation']], ['Quel moment vient juste avant le soir ?', 'l’après-midi', ['le matin', 'le midi']]];
      if (lv === 1) return [c.ordre('Range la journée : écris 1, 2, 3, 4.', J, { cols: 4, min: 215, max: 250, figMax: 130 }), c.vf('C’est le matin ou le soir ? Coche.', [['!reveilnum', 'Je me réveille.'], ['P:kladerpa', 'Je m’habille pour l’école.'], ['c:handupp', 'La classe commence.']], S1, 4, { labels: ['le matin', 'le soir'], min: 58, max: 72 })];
      if (lv === 2) return [c.tri('Quand est-ce ? Coche.', ['matin', 'midi', 'après-midi', 'soir'], mo, 5, { sizes: [1, 1, 1, 2], min: 58, max: 70 }), c.q('Lis et coche.', q, 2)];
      return [c.art('Ma journée : dessine un moment dans chaque case.', (px) => D.friseVide(px, ['le matin', 'le midi', 'l’après-midi', 'le soir']), { min: 190, max: 230 }), c.q('Lis et coche.', q, 2), c.ecris('Quel moment préfères-tu ? Pourquoi ?', 2, 'Je préfère')];
    } });

  P.push({ id: 'G1-802', per: 3, title: 'La frise de ma vie, de ma naissance au CP', but: 'Ranger des moments de sa vie dans l’ordre sur une frise.',
    ins: ['Range la vie de Noé : écris 1, 2, 3, 4. Avant ou après ? Coche.', 'Lis la frise de l’enfant. Avant ou après ? Coche.', 'Dessine la frise de ta vie. Vrai ou faux ? Coche. Écris un souvenir.'],
    how: 'Demandez à la maison une date ou une photo, sans obligation : chacun montre ce qu’il veut. Rangez d’abord la vie de l’enfant de la page, puis la sienne.',
    know: 'On marche, on parle, on perd sa première dent à des âges différents : aucun rythme n’est le bon. Certains enfants arrivent en France, sont adoptés ou changent de maison : leur frise le montre s’ils le veulent.',
    lv: (lv, c) => {
      const V = [['su/recht-name', 'Il naît.', 'naissance'], ['!premierspas', 'Il fait ses premiers pas.', 'premiers pas'], ['!premierjour#4', 'Il entre au CP.', 'CP'], ['!grand', 'Il est adulte.', 'adulte']];
      const nom = c.un(['Léa', 'Karim', 'Inès', 'Malo', 'Jeanne']), fem = ['Léa', 'Inès', 'Jeanne'].includes(nom), il = fem ? 'elle' : 'il', a = c.un([[1, 3, 5, 6], [1, 2, 4, 6], [1, 3, 4, 5], [1, 3, 5, 6], [1, 2, 3, 6]]);
      const E = ['Les premiers pas', c.un(['La petite section', 'Le premier vélo', 'La petite section', 'Le premier vélo', 'La petite section']), c.un(['La naissance de son frère', 'Le premier plongeon', 'Le premier plongeon', 'La naissance de sa sœur', 'Le premier plongeon']), 'Le CP'], L = a.map((x, i) => [`${x} an${x > 1 ? 's' : ''}`, E[i]]);
      const deb = (s) => s.replace(/^Les? /, (m) => m.toLowerCase()).replace(/^La /, 'la ');
      if (lv === 1) return [c.ordre('Range la vie de Noé : écris 1, 2, 3, 4.', V, { cols: 4, min: 220, max: 255, figMax: 130 }), c.vf('C’est avant ou après l’entrée au CP ? Coche.', ['Noé naît.', 'Noé fait ses premiers pas.', 'Noé dit son premier mot.', 'Noé entre à la maternelle.'], ['Noé entre au collège.', 'Noé passe le permis de conduire.', 'Noé a dix ans.'], 5, { labels: ['avant', 'après'], min: 44, max: 58 })];
      if (lv === 2) { const s = c.no % 2; return [c.art(`Lis la frise de ${nom}.`, () => D.friseLue([['0 an', 'La naissance']].concat(L)), { min: 128, words: L.flat() }),
        poser(c, 'Lis la frise et coche.', [[`Quel âge a ${nom} ${E[2].startsWith('La ') ? 'à ' + deb(E[2]) : 'à son premier plongeon'} ?`, L[2][0], [L[1][0], '10 ans']], [`Qu’est-ce qui arrive juste après ${deb(E[1])} ?`, deb(E[2]), [deb(E[0]), deb(E[3])]]], {}),
        K.tf('Vrai ou faux ? Coche.', [[`${E[0]}, c’est avant ${deb(E[1])}.`, true], [`${E[3]}, c’est avant ${deb(E[2])}.`, false], [`À ${a[3] - 0} ans, ${il} entre au CP.`, true]].slice(s ? 0 : 1).concat(s ? [] : [[`La naissance, c’est après ${deb(E[0])}.`, false]]), { labels: ['vrai', 'faux'], min: 44, max: 56 })]; }
      return [c.art('La frise de ma vie : dessine ou colle un moment dans chaque case.', (px) => D.friseVide(px, ['ma naissance', 'bébé', 'la maternelle', 'le CP']), { min: 180, max: 290 }), c.vf('Vrai ou faux ? Coche.', ['Sur la frise, on commence par la naissance.', 'Je suis né avant d’entrer au CP.', 'Chaque enfant a sa propre frise.', 'On ne marche pas tous au même âge.'], ['Le CP vient avant la maternelle.', 'Toutes les vies sont pareilles.', 'La frise commence par aujourd’hui.', 'Tous les bébés marchent le même jour.'], 3, { min: 42, max: 50 }), c.ecris('Raconte un moment de ta frise.', 2, 'Quand j’avais')];
    } });

  P.push({ id: 'G1-093', ...N('family-ties-many-families', 'family', 'K:many-kinds-of-families', CIV, 'Read short portraits of different families and tell what they have in common',
    ['Many Kinds of Families', 'Listen to the portrait. Which family is it? Draw lines. Is it true? Tick.', 'Read the portrait. Which family is it? Draw lines. Is it true of all? Tick.', 'Who is it in the family? Write the word. Finish the sentence: a family is…']),
    per: 3, title: 'Des familles différentes, des liens forts', but: 'Reconnaître des familles différentes et dire ce qu’elles ont en commun.',
    ins: ['Écoute le portrait. Quelle famille est-ce ? Relie. Vrai ou faux ? Coche.', 'Lis le portrait. Quelle famille est-ce ? Relie. Vrai ou faux ? Coche.', 'Qui est-ce dans la famille ? Écris le mot. Coche. Finis la phrase.'],
    how: 'Lisez les portraits d’un ton simple, les uns après les autres. Personne n’a à présenter sa propre famille ; celui qui le veut peut le faire.',
    know: 'Une famille peut avoir une maman et un papa, un seul parent, deux mamans, deux papas, des parents séparés, des grands-parents qui élèvent l’enfant, une famille d’accueil. Aucune n’est dite « normale » ou « incomplète ».',
    lv: (lv, c) => {
      const F = [['f:tvamammor', '', '', 'Awa et Léa ont deux mamans.'], ['f:tvapappor', '', '', 'Malo a deux papas.'], ['f:pappa', '', '', 'Jeanne et Noé vivent avec leur papa.'], ['!grandsparents', '', '', 'Tom vit chez ses grands-parents.'], ['!couple', '', '', 'Ils sont deux, sans enfant.'], ['!mamanpapa', '', '', 'Inès et Karim ont une maman et un papa.']].map((x) => [x[0], '', '', x[3], x[3], x[3]]);
      const F2 = [['f:tvamammor', 'Awa et Léa ont deux mamans. Le soir, elles lisent toutes les quatre.'], ['f:tvapappor', 'Malo a deux papas. Ils l’emmènent à la piscine.'], ['f:pappa', 'Jeanne et Noé vivent avec leur papa. Ils cuisinent ensemble.'], ['!grandsparents', 'Tom vit chez ses grands-parents. Ils jardinent avec lui.'], ['f:tvahem', 'Lou a deux maisons : une chez sa maman, une chez son papa.'], ['!couple', 'Ils s’aiment et ils vivent à deux. Ils n’ont pas d’enfant.']].map((x) => [x[0], '', '', x[1], '', x[1].split('.')[0]]);
      const vf = [['Dans une famille, on prend soin les uns des autres.', 'Il y a des familles de toutes les tailles.', 'Un enfant peut avoir deux maisons.', 'Un enfant adopté est l’enfant de ses parents.'], ['Une vraie famille a toujours deux enfants.', 'Toutes les familles sont pareilles.', 'On peut se moquer de la famille des autres.', 'Un enfant qui vit avec un seul parent n’a pas de famille.']];
      const li = [['', 'la sœur de mon père : ma', 'tante'], ['', 'le père de ma mère : mon', 'grand-père'], ['', 'le fils de mon oncle : mon', 'cousin'], ['', 'la mère de mon père : ma', 'grand-mère'], ['', 'le frère de ma mère : mon', 'oncle']];
      if (lv === 1) return [c.relie('Écoute le portrait. Quelle famille est-ce ? Relie.', F, 4, { min: 82, max: 104, lw: 170, rw: 420, figMax: 112 }), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 3, { min: 44 })];
      if (lv === 2) return [c.relie('Lis le portrait. Quelle famille est-ce ? Relie.', F2, 4, { min: 78, max: 100, lw: 170, rw: 440, figMax: 112 }), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 3, { min: 42 })];
      return [c.mots('Qui est-ce ? Écris le mot qui manque.', li, 4, { min: 46, max: 60 }), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 2, { min: 42, max: 50 }), c.ecris('Finis la phrase : qu’est-ce qu’une famille, pour toi ?', 1, 'Une famille, c’est'), c.ecris('Que peut-on faire pour prendre soin des autres dans la famille ?', 1, 'On peut')];
    } });

  P.push({ id: 'G1-657', replaces: true, per: 3, title: 'Autrefois : j’interroge une personne âgée', but: 'Préparer des questions sur autrefois et raconter les réponses.',
    ins: ['Est-ce une question sur autrefois ? Coche. Dessine ce que tu as appris.', 'Pose les questions. Écris les réponses. Autrefois ou aujourd’hui ? Coche.', 'Écris tes questions, puis les réponses. Coche. Compare avec aujourd’hui.'],
    how: 'Chaque élève interroge une personne âgée qu’il connaît, ou la classe invite quelqu’un à l’école. On apprend à saluer, à dire « vous » ou « tu », et à remercier.',
    know: 'Ce que raconte une personne sur sa vie est un témoignage. Une autre personne du même âge peut avoir vécu autrement.',
    lv: (lv, c) => {
      const OK = ['À quoi jouais-tu quand tu étais petite ?', 'Comment allais-tu à l’école ?', 'Que mangeais-tu à midi ?', 'Avais-tu la télévision ?', 'Comment était ta classe ?'], NO = ['Que fais-tu demain ?', 'Quel temps fait-il aujourd’hui ?', 'As-tu un parapluie dans ton sac ?', 'Veux-tu un verre d’eau ?', 'Où est mon cartable ?'];
      const S = c.un(['un jeu', 'une salle de classe', 'un repas', 'un vêtement', 'un moyen de transport']);
      const an = [['« Nous écrivions à la plume. »', '« Nous chauffions la classe avec un poêle. »', '« Il n’y avait pas d’ordinateur. »', '« Les garçons et les filles étaient souvent dans deux écoles. »'], ['« Nous regardons un film sur le tableau numérique. »', '« Nous parlons à mamie en vidéo. »', '« Nous cherchons un mot sur la tablette. »', '« Garçons et filles sont dans la même classe. »']];
      if (lv === 1) return [c.vf('Est-ce une question sur autrefois ? Coche.', OK, NO, 5, { labels: ['oui', 'non'], min: 46, max: 60 }), c.dessine(`Dessine ce que la personne t’a raconté : ${S} d’autrefois.`, '', { min: 230, max: 340 })];
      const f = c.mots('Pose ces questions et écris les réponses.', [['', 'À quoi jouais-tu ?', ''], ['', 'Que mangeais-tu à midi ?', ''], ['', 'Comment allais-tu à l’école ?', ''], ['', 'Qui était dans ta classe ?', '']], 3, { nobank: true, min: 52, max: 74 }); f.key = 'réponses de la personne interrogée';
      if (lv === 2) return [f, c.vf('Qui parle ? Autrefois ou aujourd’hui ? Coche.', an[0], an[1], 5, { labels: ['autrefois', 'aujourd’hui'], min: 44, max: 64 })];
      return [c.ecris('Écris deux questions à poser. Pense à : école, jeux, repas.', 2, ''), c.ecris('Écris ce que la personne t’a répondu.', 2, 'Autrefois,'), c.vf('Qui parle ? Autrefois ou aujourd’hui ? Coche.', an[0], an[1], 3, { labels: ['autrefois', 'aujourd’hui'], min: 42, max: 54 }), c.ecris('Qu’est-ce qui a changé ?', 2, 'Aujourd’hui,')];
    } });

  P.push({ id: 'G1-658', per: 3, title: 'L’école et les jeux d’autrefois', but: 'Comparer l’école de 1950 et l’école d’aujourd’hui.',
    ins: ['L’école d’autrefois ou l’école d’aujourd’hui ? Coche. Dessine.', 'Autrefois ou aujourd’hui ? Coche. À quoi cela servait-il ? Relie.', 'À quoi cela servait-il ? Relie. Lis et coche. Écris ce que tu préfères.'],
    how: 'Montrez, si vous le pouvez, un vrai porte-plume, une ardoise ou des osselets. Jouez une partie de billes ou de marelle : ces jeux d’autrefois se jouent encore.',
    know: 'Vers 1950, on écrit à la plume et à l’encre, on porte souvent une blouse, un poêle chauffe la classe. Beaucoup d’écoles sont séparées : une école de filles, une école de garçons.',
    lv: (lv, c) => {
      const AV = [['!porteplume', 'la plume et l’encrier'], ['!poele', 'le poêle à charbon'], ['!pupitre', 'le pupitre avec son encrier'], ['!blouse', 'la blouse']], AU = [['!tni', 'le tableau numérique'], ['classroom/tablet', 'la tablette'], ['!stylo', 'le stylo à bille'], ['classroom/computer', 'l’ordinateur']];
      const SE = [['!porteplume', 'la plume et l’encrier', '', 'à écrire'], ['!poele', 'le poêle', '', 'à chauffer la classe'], ['!blouse', 'la blouse', '', 'à protéger les habits'], ['!ardoise', 'l’ardoise', '', 'à écrire et à effacer'], ['!osselets', 'les osselets', '', 'à jouer dans la cour']];
      const q = [['En 1950, avec quoi écrivait-on en classe ?', 'une plume et de l’encre', ['une tablette', 'un clavier']], ['En 1950, qui était dans une école de filles ?', 'seulement des filles', ['seulement des garçons', 'des filles et des garçons']], ['À quel jeu d’autrefois joue-t-on encore ?', 'la marelle', ['un jeu sur tablette', 'aucun']], ['En 1950, comment chauffait-on la classe ?', 'avec un poêle', ['avec un feu de camp', 'avec une lampe']]];
      if (lv === 1) return [c.vf('Autrefois ou aujourd’hui ? Coche.', AV, AU, 6, { labels: ['autrefois', 'aujourd’hui'], min: 62, max: 76 }), c.dessine('Dessine un objet de ta classe d’aujourd’hui.', '', { min: 110, max: 200 })];
      if (lv === 2) return [c.vf('Autrefois ou aujourd’hui ? Coche.', AV, AU, 5, { labels: ['autrefois', 'aujourd’hui'], min: 56, max: 66 }), c.relie('À quoi cela servait-il ? Relie.', SE, 3, { min: 58, max: 74, lw: 330, rw: 270 })];
      return [c.relie('À quoi cela servait-il ? Relie.', SE, 4, { min: 56, max: 68, lw: 330, rw: 270 }), c.q('Lis et coche.', q, 1, { stack: true }), c.ecris('Quelle école préfères-tu ? Pourquoi ?', 3, 'Je préfère l’école')];
    } });

  /* ================= 7. les émotions, la confiance, les disputes */
  const EM = [['!joie', 'la joie'], ['!tristesse', 'la tristesse'], ['!peur', 'la peur'], ['!colere', 'la colère'], ['!degout', 'le dégoût'], ['!surprise', 'la surprise']];
  P.push({ id: 'G1-094', ...N('six-emotions', 'feelings', 'K:feelings', EMO, 'Name six emotions and find them in a face, in the body and in a situation',
    ['Six Emotions', 'Which emotion is it? Draw lines. Draw your face today.', 'Which emotion is it? Draw lines. What does the child feel? Tick.', 'Two children, two emotions: tick. Write when you feel an emotion.']),
    per: 4, title: 'Six émotions : joie, tristesse, peur, colère, dégoût, surprise', but: 'Nommer six émotions et les reconnaître sur un visage et dans le corps.',
    ins: ['Quelle émotion est-ce ? Relie. Dessine ton visage d’aujourd’hui.', 'Quelle émotion est-ce ? Relie. Que ressent l’enfant ? Coche.', 'Que ressent chaque enfant ? Coche. Écris ce que tu ressens.'],
    how: 'Mimez les émotions sans parler ; la classe devine, puis dit ce qui se passe dans le corps : le ventre, le cœur, les mains.',
    know: 'Toutes les émotions sont permises. Tous les gestes ne le sont pas : on peut être en colère, on ne frappe pas.',
    lv: (lv, c) => {
      const q = [['Un gros chien aboie d’un coup. Mon cœur bat fort, je recule.', 'la peur', ['la joie', 'le dégoût']], ['On a déchiré mon dessin. Mes poings se serrent, j’ai chaud.', 'la colère', ['la joie', 'la surprise']], ['Le lait sent mauvais. Mon nez se plisse, je l’éloigne.', 'le dégoût', ['la tristesse', 'la joie']], ['La classe chante pour mon anniversaire. Je souris, je me sens léger.', 'la joie', ['la peur', 'le dégoût']], ['Mon ami déménage. J’ai les larmes aux yeux.', 'la tristesse', ['le dégoût', 'la joie']], ['Une boîte s’ouvre toute seule ! Mes yeux s’ouvrent grand.', 'la surprise', ['la tristesse', 'la colère']]];
      const q3 = [['Il y a de l’orage. Awa sourit et compte les éclairs. Que ressent-elle ?', 'de la joie', ['de la tristesse', 'du dégoût']], ['Il y a de l’orage. Malo tremble et se cache. Que ressent-il ?', 'de la peur', ['de la joie', 'de la colère']], ['Il neige. Inès saute et rit. Que ressent-elle ?', 'de la joie', ['de la peur', 'du dégoût']], ['Il neige : le match est annulé. Noé pleure. Que ressent-il ?', 'de la tristesse', ['de la joie', 'du dégoût']]];
      if (lv === 1) return [c.relie('Quelle émotion est-ce ? Relie.', im(EM), 5, { min: 66, max: 84, lw: 150, rw: 260 }), c.dessine('Dessine ton visage d’aujourd’hui et dis ton émotion.', '', { min: 130, max: 230 })];
      if (lv === 2) return [c.relie('Quelle émotion est-ce ? Relie.', im(EM), 6, { min: 54, max: 66, lw: 150, rw: 260 }), c.q('Que ressent l’enfant ? Coche.', q, 2)];
      const pr = c.no % 2 ? q3.slice(0, 2) : q3.slice(2); return [poser(c, 'La même situation, deux enfants. Coche.', (c.no + 1) % 4 < 2 ? pr : pr.slice().reverse(), {}), c.q('Et ici ? Coche.', q, 1), c.mots('Écris l’émotion.', im(EM).map(([f, , , t]) => [f, '', t.replace(/^l[ae] /, '')]), 2, { cols: 2, min: 58, max: 72 }), c.ecris('Raconte une émotion que tu as eue.', 1, 'Je ressens')];
    } });

  P.push({ id: 'G1-835', per: 4, title: 'Quand l’émotion est trop forte', but: 'Choisir ce qui aide à se calmer quand une émotion est très forte.',
    ins: ['Est-ce que cela aide à se calmer ? Coche. Respire trois fois.', 'Est-ce que cela aide ? Coche. Range les étapes : écris 1, 2, 3.', 'Que peut faire l’enfant ? Coche. Écris ce qui t’aide, toi.'],
    how: 'Essayez avec la classe quand tout va bien : inspirer par le nez, la main sur le ventre, puis souffler lentement. Le jour où l’émotion est forte, le geste est déjà connu.',
    know: 'Une émotion forte monte, puis redescend. On n’oblige pas un enfant à se calmer tout de suite ; on reste près de lui. Une inquiétude qui dure se confie à un adulte.',
    lv: (lv, c) => {
      const OK = [['k:andas', 'Je respire lentement.'], ['k:berattar', 'J’en parle à un adulte.'], ['k:lashorna', 'Je vais dans un coin calme.'], ['k:vatten', 'Je bois un peu d’eau.'], ['k:rakna', 'Je compte jusqu’à cinq.']], NO = [['k:slar', 'Je frappe.'], ['k:kastar', 'Je jette un livre.'], ['k:river', 'Je casse la tour.'], ['k:knuffar', 'Je pousse.']];
      const ET = [['k:rakna', 'Je m’arrête et je compte.', 'je m’arrête'], ['k:andas', 'Je respire lentement.', 'je respire'], ['k:berattar', 'Je dis ce que je ressens.', 'je le dis']];
      const q = [['Karim a perdu le match. Il a envie de crier sur l’équipe. Que peut-il faire ?', 'S’éloigner un peu et respirer.', ['Pousser un joueur.', 'Casser le ballon.']], ['Léa a peur avant la piscine. Que peut-elle faire ?', 'Le dire à la maîtresse.', ['Se moquer des autres.', 'Le cacher et pleurer seule.']], ['Noé est très triste depuis plusieurs jours. Que peut-il faire ?', 'En parler à un adulte de confiance.', ['Ne le dire à personne.', 'Taper son frère.']]];
      if (lv === 1) return [c.vf('Est-ce que cela aide à se calmer ? Coche.', OK, NO, 5, { labels: ['oui', 'non'], min: 64, max: 92, figMax: 84 }), c.art('Respire trois fois : suis la vague du doigt.', () => D.vague(), { min: 104, words: [] })];
      if (lv === 2) return [c.vf('Est-ce que cela aide à se calmer ? Coche.', OK, NO, 5, { labels: ['oui', 'non'], min: 58, max: 68 }), c.ordre('Dans quel ordre ? Écris 1, 2, 3.', ET, { cols: 3, min: 190, max: 225, figMax: 120 })];
      return [c.q('Que peut faire l’enfant ? Coche.', q, 2, { stack: true }), c.choix('Qu’est-ce qui t’aide, toi ? Coche.', OK.slice(0, 4), { cols: 4, max: 160 }), c.ecris('Écris ce que tu fais.', 1, 'Quand je suis très en colère, je')];
    } });

  P.push({ id: 'K-705', replaces: true, per: 4, title: 'Mes réussites : je sais, j’apprends', but: 'Dire ce que l’on sait faire, ce que l’on apprend et qui peut aider.',
    ins: ['Coche ce que tu sais faire. Dessine une réussite.', 'Coche ce que tu sais faire. Quelle phrase aide ? Coche. Dessine une réussite.', 'Écris ce que tu sais, ce que tu apprends et qui t’aide. Coche.'],
    how: 'Chacun choisit une réussite, petite ou grande, et la montre à un camarade. On ne compare pas les enfants : on compare aujourd’hui avec le début de l’année.',
    know: 'Il n’y a pas de bonne ou de mauvaise réponse à la première question. Gardez la page : en juin, l’élève la relit et ajoute des croix d’une autre couleur.',
    lv: (lv, c) => {
      const SA = [['classroom/book', 'lire un mot'], ['!stylo', 'écrire mon prénom'], ['k:rakna', 'compter jusqu’à 20'], ['P:kladerpa', 'fermer mon manteau'], ['k:cyklar', 'faire du vélo'], ['k:delar', 'partager'], ['P:sjunger', 'chanter une chanson'], ['c:balansera', 'tenir en équilibre'], ['!arrose', 'arroser une plante']];
      const OUI = ['« J’ai appris à lire ce mot ! »', '« Avant, je ne savais pas. Maintenant, je sais. »', '« J’apprends encore. »', '« Je peux t’aider. »'], NON = ['« Je suis meilleur que toi. »', '« Tu ne sais rien faire. »', '« Je ne réussis jamais rien. »', '« Si tu ne sais pas, tu es bête. »'];
      const S = c.prends(SA, lv === 2 ? 3 : 6), li = c.liste('Coche ce que tu sais faire.', S, { cols: 3, min: lv === 2 ? 90 : 104, max: 130 }); li.words = S.map((x) => x[1]);
      if (lv === 1) return [li, c.dessine('Dessine une chose que tu as réussie cette année.', '', { min: 170, max: 300 })];
      if (lv === 2) return [li, c.vf('Une phrase qui aide à grandir ? Coche.', OUI, NON, 5, { labels: ['oui', 'non'], min: 44, max: 58 }), c.dessine('Dessine une réussite de cette semaine.', '', { min: 90, max: 200 })];
      return [c.ecris('Écris deux choses que tu sais faire.', 2, 'Je sais'), c.ecris('Écris deux choses que tu apprends.', 2, 'J’apprends à'), c.ecris('Qui peut t’aider ? Comment ?', 2, 'Pour m’aider, il y a'), c.vf('Une phrase qui aide à grandir ? Coche.', OUI, NON, 3, { labels: ['oui', 'non'], min: 44, max: 58 })];
    } });

  P.push({ id: 'G1-095', ...N('clear-message', 'feelings', '3:i-messages', EMO, 'Say a clear message: what happened, what I feel, what I would like',
    ['The Clear Message', 'What goes with each picture? Draw lines. Put it in order.', 'Put the message in order. Which sentence fits? Tick.', 'Which sentence is a clear message? Tick. Write your own clear message.']),
    per: 4, title: 'Le message clair : dire ce que je ressens', but: 'Dire à un camarade ce qui s’est passé, ce que je ressens, ce que je veux.',
    ins: ['Quel dessin va avec la phrase ? Relie. Clair ou blessant ? Coche.', 'Range le message : écris 1, 2, 3. Clair ou blessant ? Coche.', 'Quelle phrase manque ? Coche. Écris ton message clair.'],
    how: 'Jouez la scène à deux, puis échangez les rôles. Celui qui écoute répond : « J’ai compris que… » Les deux se demandent ensuite : « Est-ce que ça va mieux ? »',
    know: 'Le message clair règle les petites disputes. On dit ce qui s’est passé, sans insulter : « Quand tu…, je me sens…, je voudrais… »',
    safe: 'Pour des coups, des menaces ou des moqueries qui recommencent, l’enfant n’a pas à faire un message clair : il va voir un adulte.',
    lv: (lv, c) => {
      const S = c.un([['Quand tu prends ma trousse sans demander,', 'je suis en colère.', 'Je voudrais que tu me demandes.'], ['Quand tu passes devant moi dans le rang,', 'je suis fâchée.', 'Je voudrais que tu attendes ton tour.'], ['Quand tu ris de mon dessin,', 'je suis triste.', 'Je voudrais que tu arrêtes.'], ['Quand tu cries dans mon oreille,', 'j’ai peur.', 'Je voudrais que tu parles doucement.'], ['Quand tu prends mon ballon,', 'je suis triste.', 'Je voudrais que tu joues avec moi.']]), B = ['!bulleQuand', '!bulleSens', '!bulleVeux'];
      const nomb = ['ce qui s’est passé', 'ce que je ressens', 'ce que je veux'];
      const CL = ['« Je suis triste quand tu ris de moi. »', '« Je voudrais que tu me rendes ma balle. »', '« Quand tu me pousses, j’ai mal. »', '« J’ai compris que tu étais fâché. »'], BL = ['« Tu es nul ! »', '« Tu gâches toujours tout ! »', '« Je ne te parlerai plus jamais ! »', '« Tais-toi, bébé ! »'];
      const q = [[`« ${S[0]} … »`, `« ${S[1]} »`, ['« tu es méchant. »', '« je mange une pomme. »']], [`« ${S[0]} ${S[1]} … »`, `« ${S[2]} »`, ['« Je vais te taper. »', '« Tu es bête. »']]];
      if (lv === 1) return [c.relie('Quel dessin va avec la phrase ? Relie.', S.map((t, i) => [B[i], nomb[i], '', t, nomb[i], t]), 3, { min: 88, max: 112, lw: 260, rw: 360 }), c.vf('Message clair ou phrase qui blesse ? Coche.', CL, BL, 4, { labels: ['clair', 'blesse'], min: 46, max: 60 })];
      if (lv === 2) return [c.ordre('Range le message clair : écris 1, 2, 3.', S.map((t, i) => [B[i], t, nomb[i]]), { cols: 3, min: 210, max: 240, figMax: 96 }), c.vf('Message clair ou phrase qui blesse ? Coche.', CL, BL, 5, { labels: ['clair', 'blesse'], min: 44, max: 58 })];
      return [poser(c, 'Quelle phrase manque au message clair ? Coche.', q, { stack: true }), c.ecris('Écris ton message clair.', 1, 'Quand tu'), c.ecris('', 1, 'je me sens'), c.ecris('', 1, 'Je voudrais'), c.ecris('Écris la réponse de l’autre.', 2, 'J’ai compris que')];
    } });

  P.push({ id: 'G1-836', per: 4, title: 'Se disputer, se réconcilier', but: 'Ranger les étapes d’une dispute qui finit bien et choisir comment réparer.',
    ins: ['Range l’histoire : écris 1, 2, 3, 4. Est-ce que cela aide ? Coche.', 'Range l’histoire. Que peut faire l’enfant ? Coche.', 'Que peut faire l’enfant ? Coche. Écris comment vous vous êtes réconciliés.'],
    how: 'Racontez l’histoire des images avec les mots des enfants. Demandez : « Que pense la fille ? Que pense le garçon ? » avant de chercher une solution qui convient aux deux.',
    know: 'S’excuser, ce n’est pas seulement dire « pardon » : c’est aussi réparer. On n’oblige pas un enfant à faire la bise ou un câlin pour se réconcilier.',
    lv: (lv, c) => {
      const HI = [['k:b1', 'Nous voulons la même balançoire.', 'dispute'], ['k:b3', 'Nous nous parlons.', 'parler'], ['k:b4', 'Nous cherchons des idées.', 'idées'], ['k:b6', 'Chacun son tour !', 'chacun son tour']];
      const OK = [['k:trostar', 'Je console.'], ['k:hjalpupp', 'Je t’aide à te relever.'], ['k:delar', 'Je partage les feutres.'], ['k:bygger', 'Je reconstruis la tour avec toi.'], ['!parlent', 'Je te parle calmement.']], NO = [['k:slar', 'Je tape.'], ['k:skrattar', 'Je me moque.'], ['k:tarallt', 'Je garde tout.'], ['k:knuffar', 'Je pousse.']];
      const q = [['Inès a renversé le jeu de Noé sans le vouloir. Que peut-elle faire ?', 'S’excuser et ranger avec lui.', ['Dire que c’est Karim.', 'S’en aller en riant.']], ['Malo et Awa veulent le même livre. Que peuvent-ils faire ?', 'Le lire ensemble.', ['Le déchirer en deux.', 'Tirer chacun de son côté.']], ['Léa s’excuse, mais Jeanne est encore fâchée. Que peut faire Léa ?', 'Lui laisser un peu de temps.', ['L’obliger à faire un câlin.', 'Se fâcher plus fort.']], ['Tom frappe un élève tous les jours. Que peut faire cet élève ?', 'Le dire à un adulte.', ['Le garder pour lui.', 'Lui donner son goûter.']]];
      if (lv === 1) return [c.ordre('Range l’histoire : écris 1, 2, 3, 4.', HI, { cols: 4, min: 215, max: 250, figMax: 130 }), c.vf('Est-ce que cela aide à se réconcilier ? Coche.', OK, NO, 4, { labels: ['oui', 'non'], min: 58, max: 72 })];
      if (lv === 2) return [c.ordre('Range l’histoire : écris 1, 2, 3, 4.', HI, { cols: 4, min: 205, max: 235, figMax: 130 }), c.q('Que peut faire l’enfant ? Coche.', q, 2, { stack: true, max: 156 })];
      return [c.q('Que peut faire l’enfant ? Coche.', q, 2, { stack: true, max: 140 }), c.ecris('Raconte une dispute qui s’est bien finie.', 3, 'Un jour,'), c.ecris('Qu’avez-vous fait pour vous réconcilier ?', 2, 'Pour nous réconcilier,')];
    } });

  /* ================= 8. le quartier et le chemin de l'école */
  const BAT = { mairie: 'la mairie', boulangerie: 'la boulangerie', ecole: 'l’école', poste: 'la poste', mediatheque: 'la médiathèque' };
  P.push({ id: 'G1-778', per: 4, title: 'La promenade dans le quartier', but: 'Observer une rue, reconnaître ses lieux et compter ce que l’on voit.',
    ins: ['Observe la rue. Vois-tu cette chose ? Coche.', 'Observe la rue. Compte et écris les nombres. Lis et coche.', 'Fais le relevé de ta rue : compte, dessine et écris.'],
    how: 'Sortez avec la classe, à pied, autour de l’école. Chaque groupe a une chose à compter. Au retour, on compare les relevés et on prépare le plan du quartier.',
    know: 'Un relevé, c’est la liste de ce que l’on a vraiment vu. En France, les boîtes aux lettres de La Poste sont jaunes.',
    safe: 'En sortie, on marche en rang avec les adultes et on traverse ensemble sur le passage piéton.',
    lv: (lv, c) => {
      const pl = c.melange(['mairie', 'boulangerie', 'ecole', 'poste', 'mediatheque']).slice(0, 3), sl = c.un([[0, 2, 4], [0, 2, 3], [1, 3, 4], [0, 1, 3], [1, 2, 4]]), places = [null, null, null, null, null]; sl.forEach((s, i) => { places[s] = pl[i]; });
      const vide = [0, 1, 2, 3, 4].filter((i) => !places[i]).flatMap((i) => [D.SLOTS[i] - 34, D.SLOTS[i] + 4, D.SLOTS[i] + 40]).filter((x) => x > 14 && x < 620), free = [vide[0], vide[3], vide[2], vide[5], vide[1], vide[4]].concat([D.SLOTS[sl[0]] + 62, D.SLOTS[sl[1]] - 62, D.SLOTS[sl[2]] + 60].filter((x) => x > 12 && x < 612));
      const n = c.un([{ arbre: 4, lampe: 1, banc: 1, voiture: 3 }, { arbre: 3, lampe: 2, banc: 1, voiture: 5 }, { arbre: 2, lampe: 1, banc: 2, voiture: 4 }, { arbre: 3, lampe: 1, banc: 2, voiture: 5 }, { arbre: 2, lampe: 3, banc: 1, voiture: 4 }]);
      const o = { places, free, ...n }, vue = (h, mm) => ({ ...c.grand(h, 'rue', [640, 230], () => D.rue(o), { min: mm, max: mm + 14, words: [pl.join(), JSON.stringify(n)] }), plain: true }), tous = Object.keys(BAT), abs = tous.filter((k) => !pl.includes(k));
      const yes = pl.map((k) => ['!' + k, BAT[k]]), no = abs.map((k) => ['!' + k, BAT[k]]).concat([['!arretbus', 'un arrêt de bus'], ['!gare', 'la gare']]);
      if (lv === 1) return [vue('Voici une rue. Montre du doigt ce que tu vois.', 220), c.vf('Le vois-tu dans la rue ? Coche.', yes, no, 5, { labels: ['oui', 'non'], min: 58, max: 72 })];
      const NM = { arbre: 'les arbres :', lampe: 'les lampadaires :', banc: 'les bancs :', voiture: 'les voitures :' };
      if (lv === 2) { const g = sl.indexOf(Math.min(...sl)), d = sl.indexOf(Math.max(...sl)), m = 3 - g - d; return [vue('Voici une rue.', 216), c.mots('Compte et écris le nombre.', Object.keys(NM).map((k) => ['', NM[k], String(n[k])]), 4, { cols: 2, nobank: true, fixe: true, min: 48, max: 58 }), poser(c, 'Observe et coche.', [['Quel lieu est entre les deux autres ?', BAT[pl[m]], [BAT[pl[g]], BAT[pl[d]]]], ['Y a-t-il plus d’arbres ou plus de voitures ?', n.arbre > n.voiture ? 'plus d’arbres' : 'plus de voitures', [n.arbre > n.voiture ? 'plus de voitures' : 'plus d’arbres']]], {})]; }
      const r = c.mots('Compte dans ta rue. Écris les nombres.', c.prends([['', 'les arbres :', 'selon la rue'], ['', 'les boîtes aux lettres :', 'selon la rue'], ['', 'les bancs :', 'selon la rue'], ['', 'les magasins :', 'selon la rue'], ['', 'les lampadaires :', 'selon la rue'], ['', 'les arrêts de bus :', 'selon la rue']], 4), 4, { cols: 2, nobank: true, fixe: true, min: 48, max: 58 }); r.words = [c.no]; r.key = 'selon la rue observée';
      return [r, c.dessine('Dessine un lieu de ton quartier.', '', { min: 170, max: 260 }), c.ecris('Qu’y fait-on ?', 2, 'Dans ce lieu,'), c.ecris('Qu’est-ce que tu aimerais ajouter dans ta rue ?', 1, 'J’aimerais')];
    } });

  P.push({ id: 'G1-959', per: 4, title: 'Mairie, poste, stade : les lieux de la commune', but: 'Nommer les lieux de la commune et dire à quoi ils servent.',
    ins: ['Que fait-on dans ce lieu ? Relie. Vrai ou faux ? Coche.', 'Que fait-on dans ce lieu ? Relie. Où vas-tu ? Coche.', 'Où vas-tu ? Coche. Écris le nom du lieu. Dessine un lieu de ta commune.'],
    how: 'Regardez le plan ou les photos de votre commune et cherchez lesquels de ces lieux y existent. Un village n’a pas tout : on va parfois dans la commune voisine.',
    know: 'La commune est dirigée par le maire et le conseil municipal. À la mairie, on déclare une naissance, on se marie, on inscrit un enfant à l’école.',
    lv: (lv, c) => {
      const LI = [['!mairie', 'la mairie', '', 'On y déclare une naissance.'], ['!poste', 'la poste', '', 'On y envoie un colis.'], ['!stade', 'le stade', '', 'On y joue au football.'], ['!mediatheque', 'la médiathèque', '', 'On y emprunte des livres.'], ['!gare', 'la gare', '', 'On y prend le train.'], ['!caserne', 'la caserne', '', 'Les pompiers y attendent l’alerte.'], ['!boulangerie', 'la boulangerie', '', 'On y achète du pain.']];
      const q = [['Tu veux emprunter un livre. Où vas-tu ?', 'à la médiathèque', ['à la gare', 'à la caserne']], ['Papi arrive en train. Où vas-tu le chercher ?', 'à la gare', ['à la poste', 'au stade']], ['Tu envoies un colis à ta cousine. Où vas-tu ?', 'à la poste', ['à la boulangerie', 'au stade']], ['Ta tante se marie. Où signe-t-elle avec le maire ?', 'à la mairie', ['à la poste', 'à la gare']], ['Il n’y a plus de pain. Où vas-tu ?', 'à la boulangerie', ['à la mairie', 'à la médiathèque']]];
      const vf = [['La mairie est la maison de la commune.', 'La poste s’occupe des lettres et des colis.', 'La médiathèque prête des livres.', 'Les pompiers partent de la caserne.'], ['On déclare une naissance à la gare.', 'Le train s’arrête dans le stade.', 'On emprunte des livres à la caserne.', 'On nage à la poste.']];
      if (lv === 1) return [c.relie('Que fait-on dans ce lieu ? Relie.', LI, 4, { min: 78, max: 98, lw: 280, rw: 330 }), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 3, { min: 46, max: 60 })];
      if (lv === 2) return [c.relie('Que fait-on dans ce lieu ? Relie.', LI, 5, { min: 62, max: 78, lw: 280, rw: 330 }), c.q('Où vas-tu ? Coche.', q, 2)];
      return [c.q('Où vas-tu ? Coche.', q, 2), c.mots('Écris le nom du lieu.', [['', 'On y envoie les colis : la', 'poste'], ['', 'On y prend le train : la', 'gare'], ['', 'On y emprunte des livres : la', 'médiathèque'], ['', 'Le maire y travaille : la', 'mairie']], 3, { min: 48, max: 60 }), c.dessine('Dessine un lieu de ta commune.', '', { min: 90, max: 170 }), c.ecris('À quoi sert-il ?', 1, 'Il sert à')];
    } });

  P.push({ id: 'G1-777', per: 4, title: 'Mon trajet de la maison à l’école', but: 'Suivre un trajet sur un plan et citer les repères du chemin.',
    ins: ['Suis le chemin du point vert au point rouge. Devant quoi passes-tu ? Coche.', 'Suis le chemin. Devant quoi passes-tu ? Quelle rue prends-tu ? Coche.', 'Dessine ton trajet et ses repères. Coche les bons repères. Écris ton trajet.'],
    how: 'Au retour d’une promenade, refaites le chemin du doigt et dites les repères dans l’ordre. Le trajet que dessine l’enfant montre les repères, jamais l’adresse ni le nom de la rue.',
    know: 'Un repère est une chose que l’on voit facilement et qui ne bouge pas : une boulangerie, une mairie, un grand arbre. Une voiture garée n’est pas un bon repère.',
    lv: (lv, c) => {
      const NR = { mairie: 'la mairie', boulangerie: 'la boulangerie', poste: 'la poste', stade: 'le stade', mediatheque: 'la médiathèque', gymnase: 'le gymnase', gare: 'la gare' }, R4 = c.melange(Object.keys(NR)).slice(0, 4), rep = { N1: R4[0], N2: R4[1], S1: R4[2], S2: R4[3] }, k = [1, 0, 2, 1, 0][(c.no - 1) % 5], pas = D.PASSE[k].map((p) => rep[p]), non = R4.filter((r) => !pas.includes(r)), rue = ['la première', 'la deuxième', 'la troisième'];
      const plan = (h, ligne) => ({ ...c.grand(h, 'trajet', [640, 310], () => D.planTrajet({ rep, k, ligne }), { min: lv === 1 ? 310 : 280, max: 328, words: [R4.join(), k] }), plain: true });
      const devant = K.pick('Devant quoi passes-tu ? Coche deux repères.', c.melange(R4).map((r) => ({ f: K.fig('!' + r), text: NR[r], right: pas.includes(r) })), { cols: 4, min: 170, max: 230, figMax: 150 });
      if (lv === 1) return [plan('Repasse sur le chemin, du point vert au point rouge.', 'trace'), devant];
      if (lv === 2) return [plan('Voici le chemin de la maison à l’école.', 'plein'), poser(c, 'Suis le chemin et coche.', [['Dans quelle rue tournes-tu ?', rue[k], rue.filter((_, i) => i !== k)], ['Au premier virage, tu tournes…', 'à gauche', ['à droite']]], {}), poser(c, 'Quel repère vois-tu en premier ? Coche.', [['Je pars de la maison. Je passe d’abord devant…', NR[pas[0]], [NR[pas[1]], NR[non[0]]]]], {})];
      return [c.grand('Dessine ton trajet, avec trois repères.', 'libre', [640, 240], () => D.planLibre(), { min: 230, max: 252, key: 'selon le trajet de l’enfant' }), c.vf('Est-ce un bon repère ? Coche.', ['une mairie', 'une boulangerie', 'un pont', 'un grand monument'], ['une voiture garée', 'un chat', 'un nuage', 'un vélo qui passe'], 3, { labels: ['oui', 'non'], min: 42, max: 50 }), c.ecris('Écris ton trajet. Mots utiles : tout droit, à gauche, à droite, devant.', 3, 'Je sors de la maison,')];
    } });

  P.push({ id: 'G1-767', per: 4, title: 'Où traverser ? Endroits sûrs, endroits dangereux', but: 'Choisir un endroit sûr pour traverser et regarder dans le bon ordre.',
    ins: ['Sûr ou dangereux pour traverser ? Coche. Colorie le petit bonhomme.', 'Range les étapes : écris 1, 2, 3, 4. Lis et coche.', 'Lis et coche. Écris un conseil pour les plus petits.'],
    how: 'Entraînez-vous dans la cour avec deux lignes à la craie, puis sur un vrai passage piéton, avec des adultes. Dites tout haut : « Je m’arrête. Je regarde à gauche, à droite, puis encore à gauche. J’écoute. Je traverse sans courir. »',
    know: 'En France, les voitures roulent à droite : la première qui arrive vient de la gauche. S’il y a un passage piéton à moins de cinquante mètres, on doit l’utiliser.',
    safe: 'À six ans, un enfant traverse la rue avec un adulte et lui donne la main.',
    lv: (lv, c) => {
      const SU = [['su/passage-pieton', 'sur le passage piéton, avec un adulte'], ['k:gront', 'au feu, quand le bonhomme est vert'], ['k:handvuxen', 'en donnant la main, au passage piéton']], DA = [['su/zwischen-parkenden-autos', 'entre deux voitures garées'], ['su/kurve', 'dans un virage'], ['k:rott', 'quand le bonhomme est rouge'], ['k:springer', 'en courant']];
      const ET = [['k:st1', 'Je m’arrête au bord du trottoir.', 'je m’arrête'], ['k:st2', 'Je regarde à gauche, à droite, puis à gauche.', 'je regarde'], ['k:st3', 'J’attends que la voiture soit arrêtée.', 'j’attends'], ['k:st4', 'Je traverse sans courir.', 'je traverse']];
      const q = [['De quel côté regardes-tu en premier ?', 'à gauche', ['à droite', 'en l’air']], ['Le bonhomme est rouge, mais il n’y a pas de voiture. Que fais-tu ?', 'J’attends le vert.', ['Je cours.', 'Je traverse vite.']], ['Pourquoi ne traverse-t-on pas entre deux voitures garées ?', 'Les conducteurs ne me voient pas.', ['C’est trop loin.', 'Le sol est froid.']], ['Ton ballon roule sur la route. Que fais-tu ?', 'Je m’arrête et j’appelle un adulte.', ['Je cours le chercher.', 'Je lance mon sac.']], ['Pourquoi ne traverse-t-on pas dans un virage ?', 'On ne voit pas les voitures arriver.', ['Les virages sont fermés.', 'Le trottoir est trop haut.']]];
      if (lv === 1) return [c.vf('Sûr ou dangereux pour traverser ? Coche.', SU, DA, 5, { labels: ['sûr', 'dangereux'], min: 74, max: 92, figMax: 84 }), c.art('Colorie : le bonhomme qui attend en rouge, le bonhomme qui marche en vert.', () => D.bonshommes(), { min: 120, key: 'à gauche rouge, à droite vert' })];
      if (lv === 2) return [c.ordre('Dans quel ordre ? Écris 1, 2, 3, 4.', ET, { cols: 4, min: 240, max: 265, figMax: 130 }), c.q('Lis et coche.', q, 2, { stack: true, max: 150 })];
      return [c.q('Lis et coche.', q, 3, { stack: true, min: 116, max: 150 }), c.ecris('Écris un conseil pour les enfants de la maternelle.', 2, 'Pour traverser,')];
    } });

  P.push({ id: 'G1-758', per: 4, title: 'Être vu quand il fait sombre', but: 'Choisir ce qui aide à être vu par les conducteurs quand il fait sombre.',
    ins: ['Voit-on bien cet enfant ? Coche. Colorie le gilet et le cartable.', 'Que choisis-tu pour être vu ? Coche. Lis et coche.', 'Lis et coche. Prépare ta tenue pour un matin d’hiver : dessine et écris.'],
    how: 'Fermez les volets et éclairez avec une lampe de poche un vêtement foncé, un vêtement clair, puis une bande réfléchissante. Les élèves disent ce qu’ils voient en premier.',
    know: 'Une bande réfléchissante renvoie la lumière des phares vers le conducteur : on la voit de beaucoup plus loin qu’un manteau clair. Elle ne brille pas toute seule. Même bien visible, on regarde avant de traverser.',
    lv: (lv, c) => {
      const OK = [['su/barn-vast', 'le gilet jaune à bandes réfléchissantes'], ['!cartablerefl', 'le cartable à bandes réfléchissantes'], ['su/barn-ljust', 'des vêtements clairs']], NO = [['su/barn-morkt', 'des vêtements tout noirs']];
      const vf = [['Une bande réfléchissante brille dans les phares.', 'Le gilet jaune aide à être vu.', 'En hiver, il fait souvent sombre le matin.', 'Même avec un gilet, je regarde avant de traverser.'], ['Un manteau noir se voit très bien la nuit.', 'Avec un gilet, je peux traverser sans regarder.', 'La bande réfléchissante brille toute seule dans un placard.', 'La nuit, les conducteurs voient tout.']];
      const q = [['Qui voit-on le mieux dans les phares ?', 'l’enfant au gilet jaune', ['l’enfant en noir', 'l’enfant en bleu foncé']], ['Où est-il utile de coller des bandes réfléchissantes ?', 'sur le cartable', ['dans la trousse', 'sous le lit']], ['Quand le gilet est-il le plus utile ?', 'quand il fait sombre', ['à la piscine', 'dans la classe']], ['Quelle couleur se voit le moins la nuit ?', 'le noir', ['le jaune', 'le blanc']]];
      const tri = [['su/barn-vast', 'avec un gilet jaune'], ['su/barn-ljust', 'avec des vêtements clairs']], noir = [[NO[0][0], 'avec des vêtements tout noirs'], ['!bleunuit', 'avec un manteau bleu foncé']], n2 = c.un([2, 1]), S3 = c.melange(c.prends(tri, n2).map((x) => [...x, true]).concat(c.prends(noir, 3 - n2).map((x) => [...x, false])));
      if (lv === 1) return [K.tf('Voit-on bien cet enfant la nuit ? Coche.', S3.map(([f, t, ok]) => [t, ok, K.fig(f)]), { labels: ['oui', 'non'], min: 92, max: 116, figMax: 104 }), c.art('Colorie en jaune ce qui doit briller.', (px) => D.gilet(px), { min: 190, max: 250, key: 'les bandes du gilet et du cartable' })];
      if (lv === 2) return [c.coche('Que choisis-tu pour être vu ? Coche trois images.', OK, NO, 3, 1, { cols: 2, min: 116, max: 160, figMax: 120 }), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 4, { min: 44, max: 54 })];
      return [c.q('Lis et coche.', q, 1), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 3, { min: 42, max: 50 }), c.dessine('Dessine-toi un matin d’hiver, bien visible.', '', { min: 120, max: 230 }), c.ecris('Écris ce que tu portes.', 1, 'Pour être vu, je')];
    } });

  /* ================= 9. mon corps est à moi */
  const AIDE = 'Le livret d’accompagnement du programme d’éducation à la vie affective et relationnelle (CP) donne ces mots. Prévenez l’équipe et les familles comme le programme le demande.';
  const SECOURS = 'Si un enfant raconte une violence, écoutez sans poser d’autres questions, dites-lui que ce n’est pas sa faute, notez ses mots et suivez la procédure de l’école. Le 119, Allô enfance en danger, répond jour et nuit.';
  P.push({ id: 'G1-953', per: 5, title: 'Les mots justes pour mon corps', but: 'Nommer les parties du corps, y compris intimes, avec les mots justes.',
    ins: ['Écris la lettre de chaque partie du corps. Écoute et coche.', 'Écris la lettre. Partie intime ou non ? Coche.', 'Partie intime ou non ? Coche. Lis et coche. Écris.'],
    how: 'Lisez chaque mot d’une voix simple, comme « coude » ou « genou ». On peut rire une fois, puis on continue. Chaque mot est lu par l’adulte.',
    know: `Les parties intimes sont celles que couvre le maillot de bain, et la poitrine : la vulve, le pénis, les testicules, l’anus, les fesses, la poitrine. ${AIDE}`, safe: SECOURS,
    lv: (lv, c) => {
      const T = Object.keys(D.PARTIES), L = c.prends(T, lv === 1 ? 6 : 6), at = Object.fromEntries(c.melange(L).map((x, i) => [x, 'ABCDEF'[i]])), dess = (mn) => ({ ...c.grand('Voici deux enfants en maillot de bain.', 'corps', [440, 262], () => D.corpsMaillot(at, c.no), { min: mn, max: mn + 24, words: L }), plain: true });
      const INT = ['la vulve', 'le pénis', 'les testicules', 'l’anus', 'les fesses', 'la poitrine'], NI = ['le coude', 'le genou', 'l’oreille', 'la main', 'le nez', 'le pied'];
      const vf = [['Mon corps est à moi.', 'Chaque partie du corps a un nom.', 'Je peux dire les mots justes au médecin.', 'Les parties intimes sont cachées par le maillot.'], ['Les parties intimes n’ont pas de nom.', 'Tout le monde peut toucher mon corps.', 'Mon corps est à mon voisin.', 'Je n’ai pas le droit de poser une question sur mon corps.']];
      if (lv === 1) return [dess(296), c.lettres('Écris la lettre de chaque partie du corps.', L.map((t) => [t, at[t]]), { cols: 3, min: 46, max: 58 }), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 2, { min: 46, max: 58 })];
      if (lv === 2) return [dess(230), c.lettres('Écris la lettre de chaque partie du corps.', L.map((t) => [t, at[t]]), { cols: 3, min: 44, max: 50 }), c.vf('Est-ce une partie intime ? Coche.', INT, NI, 4, { labels: ['oui', 'non'], min: 42, max: 54 })];
      return [c.vf('Est-ce une partie intime ? Coche.', INT, NI, 5, { labels: ['oui', 'non'], min: 42, max: 52 }), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 3, { min: 42, max: 50 }), c.ecris('À qui peux-tu poser une question sur ton corps ?', 2, 'Je peux demander à')];
    } });

  P.push({ id: 'G1-096', ...N('bodies-of-girls-and-boys', 'human-body', 'bodies-of-girls-and-boys', HEA, 'Tell what all bodies have in common and what is different, and question clichés about girls and boys',
    ['Girls and Boys: The Same, Different', 'Does everybody have it? Tick. Is it for everybody? Tick.', 'All children, girls or boys? Tick. Is it true? Tick.', 'True or false? Tick. Correct the false sentence.']),
    per: 5, title: 'Filles et garçons : points communs et différences', but: 'Trouver ce que tous les corps ont en commun et ce qui est différent.',
    ins: ['Cherche ce qui est pareil. Montre sur ton corps et coche. Vrai ou faux ? Coche.', 'Tous les enfants, les filles ou les garçons ? Coche. Vrai ou faux ? Coche.', 'Qui a cette partie du corps ? Coche. Vrai ou faux ? Coche. Corrige la phrase fausse.'],
    how: 'Lisez tous les mots. Commencez par ce qui est commun : la liste est très longue ! Les différences du corps sont peu nombreuses.',
    know: `Presque tout est commun aux filles et aux garçons. La vulve est chez les filles, le pénis et les testicules chez les garçons ; tous ont des fesses et un anus. Les goûts, les sports, les couleurs et les métiers ne sont ni « de fille » ni « de garçon ». ${AIDE}`, safe: SECOURS,
    lv: (lv, c) => {
      const CO = ['des yeux', 'un ventre', 'des genoux', 'un cœur', 'des fesses', 'une bouche', 'des oreilles', 'des pieds'];
      const TO = ['le cœur', 'le ventre', 'les fesses', 'l’anus', 'les genoux', 'la bouche'], FI = ['la vulve'], GA = ['le pénis', 'les testicules'];
      const vf = [['Une fille peut être pompière.', 'Un garçon peut danser.', 'Les garçons ont le droit de pleurer.', 'Les filles et les garçons ont les mêmes droits.', 'Le rose est pour tous les enfants.'], ['Le football est interdit aux filles.', 'Un garçon n’a jamais peur.', 'La cuisine est seulement pour les filles.', 'Les garçons sont tous meilleurs en maths.', 'Une fille ne peut pas être maire.']];
      if (lv === 1) return [c.art('Voici une fille et un garçon. Cherche ce qui est pareil.', (px) => K.big('corps', [440, 262], () => D.corpsMaillot({}, c.no), px), { min: 200, max: 230, words: c.prends(CO, 4) }), c.liste('Tous les enfants ont cela : montre-le sur ton corps, puis coche.', c.prends(CO.slice(0, 7).filter((x) => x !== 'des fesses'), 6), { cols: 3, min: 44, max: 54 }), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 4, { min: 46, max: 58 })];
      if (lv === 2) return [c.tri('Qui a cette partie du corps ? Coche.', ['tous', 'les filles', 'les garçons'], [TO, FI, GA], 6, { sizes: [3, 1, 2], min: 46, max: 54 }), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 5, { min: 42, max: 52 })];
      const fx = c.un([['Le football est interdit aux filles.', 'Le football est pour'], ['Un garçon n’a jamais peur.', 'Un garçon peut'], ['La cuisine est seulement pour les filles.', 'La cuisine est pour'], ['Les garçons ne pleurent pas.', 'Les garçons peuvent'], ['Une fille ne peut pas être maire.', 'Une fille peut']]);
      return [c.tri('Qui a cette partie du corps ? Coche.', ['tous', 'les filles', 'les garçons'], [TO, FI, GA], 4, { sizes: [2, 1, 1], min: 44, max: 50 }), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1].filter((x) => x !== fx[0]), 3, { min: 42, max: 50 }), c.ecris(`Corrige cette phrase fausse : « ${fx[0]} »`, 1, fx[1]), c.ecris('Écris un point commun entre toi et un camarade.', 1, 'Nous avons tous les deux')];
    } });

  P.push({ id: 'G1-097', ...N('my-privacy', 'healthy-habits', 'my-privacy', HEA, 'Know what belongs to my privacy: my body, my thoughts, my writings',
    ['My Privacy', 'When do I want to be left alone? Tick. What do you do at the door? Tick.', 'Can I share it with everybody or keep it to myself? Tick. What do you do? Tick.', 'What do you say, what do you do? Tick. Write a sentence for the door.']),
    per: 5, title: 'Mon intimité : mon corps, mes pensées, mes écrits', but: 'Reconnaître ce qui est intime et savoir frapper, attendre, demander.',
    ins: ['Ai-je besoin d’être tranquille ? Coche. Que fait-on à la porte ? Coche.', 'Pour tout le monde ou pour moi ? Coche. Que fais-tu ? Coche.', 'Que fais-tu ? Coche. Vrai ou faux ? Coche. Écris une phrase pour la porte.'],
    how: 'Vérifiez avec les élèves que chaque porte de toilettes ferme et décidez ensemble d’une règle simple : on frappe, on attend la réponse.',
    know: `L’intimité, c’est ce qui est à soi : son corps, ses affaires, ses pensées. Chacun choisit à qui il en parle. Un secret ne doit jamais faire mal ni rendre triste : celui-là, on le dit à un adulte de confiance. ${AIDE}`, safe: SECOURS,
    lv: (lv, c) => {
      const TR = [['!porteWC', 'aux toilettes'], ['!cabine', 'dans la cabine de la piscine'], ['c:dusch', 'sous la douche']].slice(0, 2).concat([['!journal', 'quand j’écris dans mon journal']]), PU = [['c:handupp', 'quand je lève la main en classe'], ['k:leker', 'quand je joue au ballon dans la cour'], ['P:lunch', 'quand je mange à la cantine']];
      const TM = [['P:malar', 'le dessin que j’affiche en classe'], ['toys/ball', 'le ballon de la classe'], ['P:bokhylla', 'les livres de la classe'], ['P:lunch', 'le menu de la cantine']], MO = [['!journal', 'mon journal'], ['!enveloppe', 'une lettre écrite pour moi'], ['!porteWC', 'mon corps aux toilettes']];
      const q = [['Un camarade est aux toilettes. Que fais-tu ?', 'Je frappe et j’attends.', ['J’ouvre la porte.', 'Je regarde dessous.']], ['Tu trouves le journal de ta sœur. Que fais-tu ?', 'Je le lui rends sans le lire.', ['Je le lis à la classe.', 'Je le cache.']], ['Tu te changes à la piscine. Quelqu’un ouvre le rideau. Que dis-tu ?', '« Ferme, s’il te plaît ! »', ['« Entrez tous ! »', 'Je ne dis rien, je n’ai pas le droit.']], ['Le médecin doit t’examiner. Que se passe-t-il ?', 'Il explique et mon parent est là.', ['Il me demande de garder un secret.', 'Je n’ai pas le droit de parler.']], ['Quelqu’un te fait du mal et dit : « C’est un secret. » Que fais-tu ?', 'J’en parle à un adulte de confiance.', ['Je garde le secret.', 'Je fais un cadeau.']]];
      const vf = [['Je peux fermer la porte des toilettes.', 'Je choisis à qui je dis mes pensées.', 'Un secret qui fait mal, je le dis à un adulte.', 'Je frappe avant d’entrer.'], ['Tout le monde peut lire mon journal.', 'Je dois montrer mon corps si on me le demande.', 'Je dois garder tous les secrets.', 'Je peux ouvrir le rideau de la cabine d’un autre.']];
      const PO = [['Que fait-on avant d’entrer ?', 'On frappe à la porte.', ['On ouvre vite.', 'On crie.'], '!frappe'], ['Que fait-on si la porte est fermée ?', 'On attend son tour.', ['On regarde dessous.', 'On pousse fort.'], '!porteWC']];
      if (lv === 1) return [c.vf('Ai-je besoin d’être tranquille ? Coche.', TR, PU, 4, { labels: ['oui', 'non'], min: 64, max: 78 }), poser(c, 'Que fait-on à la porte ? Coche.', c.no % 2 ? PO : PO.slice().reverse(), { min: 80 })];
      if (lv === 2) return [c.vf('Pour tout le monde ou seulement pour moi ? Coche.', TM, MO, 4, { labels: ['pour tous', 'pour moi'], min: 66, max: 76 }), c.q('Que fais-tu ? Coche.', q.slice(0, 4), 2, { stack: true, min: 118 })];
      return [poser(c, 'Que fais-tu ? Coche.', [q[4]], { stack: true }), c.q('Et ici ? Coche.', q.slice(0, 4), 1, { stack: true }), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 3, { min: 42, max: 50 }), c.ecris('Écris une petite phrase à dire devant une porte fermée.', 1, '«')];
    } });

  P.push({ id: 'G1-651', replaces: true, per: 5, title: 'Dire non, partir, en parler', but: 'Savoir dire non, partir et en parler à un adulte de confiance.',
    ins: ['D’accord tous les deux ? Coche. Range : écris 1, 2, 3.', 'Range les trois gestes. Que peux-tu faire ? Coche.', 'Que peux-tu faire ? Coche. Vrai ou faux ? Coche. Écris le nom de tes adultes de confiance.'],
    how: 'Entraînez-vous à dire « Non ! » d’une voix ferme, la main en avant. Puis chaque élève pense à trois adultes à qui il peut parler : deux à la maison ou dans la famille, un à l’école.',
    know: 'Personne n’a le droit de toucher les parties intimes d’un enfant, ni de lui demander de toucher celles d’un autre. Un enfant n’est jamais coupable, même s’il n’a pas réussi à dire non. Il peut appeler le 119 : c’est gratuit et l’appel ne se voit pas sur la facture.', safe: SECOURS,
    lv: (lv, c) => {
      const OK = [['k:high', 'Ils se tapent dans la main.'], ['k:kramas', 'Les deux enfants se font un câlin.'], ['k:villja', 'Ils veulent danser ensemble.']], NO = [['k:kittlanej', 'L’un chatouille, l’autre dit non.'], ['k:villnej', 'L’un veut danser, l’autre non.'], ['k:haret', 'Un enfant touche les cheveux de l’autre sans demander.']];
      const ET = [['!ditnon', 'Je dis non.', 'non'], ['!jepars', 'Je pars.', 'partir'], ['!mauvaissecret', 'J’en parle à un adulte.', 'en parler']];
      const q = [['Une personne veut te faire une bise. Tu n’en as pas envie. Que dis-tu ?', '« Non, je préfère dire bonjour de la main. »', ['« Je suis obligé. »', 'Rien, je n’ai pas le droit de refuser.']], ['Un inconnu te propose de monter dans sa voiture. Que fais-tu ?', 'Je dis non et je vais vers un adulte que je connais.', ['Je monte vite.', 'Je lui donne mon adresse.']], ['Quelqu’un veut toucher tes parties intimes. Que fais-tu ?', 'Je dis non, je pars, j’en parle.', ['Je garde le secret.', 'Je pense que c’est ma faute.']], ['Le premier adulte ne t’écoute pas. Que fais-tu ?', 'J’en parle à un autre adulte.', ['Je n’en parle plus jamais.', 'Je me fâche contre moi.']]];
      const vf = [['Mon corps est à moi.', 'Ce n’est jamais la faute de l’enfant.', 'Je peux dire non, même à un adulte que j’aime.', 'Je peux appeler le 119.'], ['Un enfant doit toujours obéir pour les câlins.', 'Si je n’ai pas dit non, c’est ma faute.', 'Un secret qui fait mal doit être gardé.', 'Le 119 est réservé aux adultes.']];
      if (lv === 1) return [c.vf('Sont-ils d’accord tous les deux ? Coche.', OK, NO, 4, { labels: ['oui', 'non'], min: 68, max: 84, figMax: 80 }), c.ordre('Que faire si on me fait du mal ? Écris 1, 2, 3.', ET, { cols: 3, min: 190, max: 225, figMax: 120 })];
      if (lv === 2) return [c.ordre('Que faire si on me fait du mal ? Écris 1, 2, 3.', ET, { cols: 3, min: 195, max: 235, figMax: 140 }), c.q('Que peux-tu faire ? Coche.', q, 2, { stack: true, max: 160 })];
      const m = c.mots('Écris le nom de trois adultes de confiance.', [['', '1.', ''], ['', '2.', ''], ['', '3.', '']], 3, { nobank: true, fixe: true, min: 46, max: 54 }); m.key = 'selon l’enfant';
      return [c.q('Que peux-tu faire ? Coche.', q, 1, { stack: true }), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 4, { min: 42, max: 50 }), m];
    } });

  /* ================= 10. le monde */
  P.push({ id: 'G2-590', replaces: true, per: 5, title: 'Le ballon globe : plus de mer ou plus de terre ?', but: 'Lancer un ballon globe et compter mer ou terre pour comparer.',
    ins: ['Lance le ballon globe dix fois. Fais un bâtonnet. Compare et coche.', 'Lis le relevé de la classe. Compte et écris. Coche.', 'Prévois, lance vingt fois et écris. Coche et explique.'],
    how: 'Assis en rond, lancez un ballon globe. Celui qui l’attrape dit ce qu’il y a sous son pouce droit : « mer » ou « terre ». Un élève fait un bâtonnet ; au cinquième, il barre le paquet.',
    know: 'Environ 71 % de la surface de la Terre est couverte d’eau : à peu près sept fois sur dix, le pouce est sur la mer. Avec dix lancers, on peut avoir une surprise ; avec beaucoup de lancers, on s’en approche.',
    lv: (lv, c) => {
      const vf = [['Le bleu du globe montre la mer.', 'Sur la Terre, il y a plus de mer que de terre.', 'Le globe a la forme de la Terre.'], ['Le bleu du globe montre les forêts.', 'Sur la Terre, il y a plus de terre que de mer.', 'La Terre est plate comme une assiette.', 'Il n’y a pas d’eau sur la Terre.']];
      const [m, t] = c.un([[14, 6], [13, 7], [15, 5], [16, 4], [12, 8]]), [m2, t2] = c.un([[7, 3], [6, 4], [8, 2], [7, 3], [6, 4]]);
      const table = (h, mn) => c.dessine(h, ['mer', 'terre'], { min: mn, max: mn + 110 });
      if (lv === 1) return [table('Lance dix fois. Un lancer, un bâtonnet.', 170), c.mots('Compte et écris.', [['', 'mer :', ''], ['', 'terre :', '']], 2, { cols: 2, nobank: true, fixe: true, min: 50, max: 62 }), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 3, { min: 46, max: 60 })].map((p, i) => (i === 1 ? { ...p, key: 'selon les lancers ; en tout 10' } : p));
      if (lv === 2) return [c.mots('La classe A a lancé vingt fois. Compte les bâtonnets.', [['!bat' + m, 'mer :', String(m)], ['!bat' + t, 'terre :', String(t)]], 2, { cols: 2, nobank: true, fixe: true, min: 92, max: 110, figMax: 104 }), c.mots('La classe B a lancé dix fois. Compte les bâtonnets.', [['!bat' + m2, 'mer :', String(m2)], ['!bat' + t2, 'terre :', String(t2)]], 2, { cols: 2, nobank: true, fixe: true, min: 92, max: 110, figMax: 104 }), poser(c, 'Lis et coche.', [['Dans les deux classes, qu’a-t-on le plus ?', 'la mer', ['la terre', 'la même chose']], ['Que montre le bleu du globe ?', 'la mer', ['les forêts', 'les villes']]], {}), c.vf('Vrai ou faux ? Coche.', vf[0].slice(1), vf[1].slice(1), 1, { min: 44, max: 54 })];
      const w = c.mots('Vingt lancers : écris d’abord ce que tu prévois, puis lance.', [['', 'je prévois, mer :', ''], ['', 'je prévois, terre :', ''], ['', 'résultat, mer :', ''], ['', 'résultat, terre :', '']], 4, { cols: 2, nobank: true, fixe: true, min: 50, max: 58 }); w.key = 'selon les lancers ; en tout 20';
      return [w, table('Fais tes bâtonnets ici.', 120), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 2, { min: 42, max: 50 }), c.ecris('Pourquoi le pouce tombe-t-il plus souvent sur la mer ?', 2, 'Le pouce tombe plus souvent sur la mer parce que')];
    } });

  P.push({ id: 'G1-098', ...N('from-globe-to-planisphere', 'maps', 'from-globe-to-planisphere', GEO, 'Compare the globe and the flat map of the world and find the same land on both',
    ['From the Globe to the World Map', 'Colour the sea blue on the globe and on the map. Is it true? Tick.', 'Where is the red dot of the globe on the map? Tick the letter.', 'Globe or map? Tick. Find the same place. Explain.']),
    per: 5, title: 'Du globe au planisphère', but: 'Comparer le globe et le planisphère et retrouver la même terre sur les deux.',
    ins: ['Colorie la mer en bleu sur le globe et sur le planisphère. Coche.', 'Où est le point rouge du globe sur le planisphère ? Coche la lettre.', 'Globe ou planisphère ? Coche. Retrouve le même endroit. Écris.'],
    how: 'Posez le globe à côté du planisphère. Touchez une terre sur le globe, tournez, puis cherchez la même forme sur le planisphère. Épluchez une clémentine : la peau à plat se déchire, voilà pourquoi la carte déforme un peu les terres.',
    know: 'Le globe est rond comme la Terre, on n’en voit qu’un côté à la fois. Le planisphère est plat, il montre toute la Terre d’un coup et déforme un peu les terres. Le nord en haut est une habitude.',
    lv: (lv, c) => {
      const G6 = [['!gAfrique', 'afrique'], ['!gEurope', 'europe'], ['!gAmN', 'amNord'], ['!gAmS', 'amSud'], ['!gAsieP', 'asie'], ['!gAustr', 'australie']], L = c.melange(G6.map((x) => x[1])), le = Object.fromEntries(L.map((x, i) => [x, 'ABCDEF'[i]]));
      const carte = (h) => ({ ...c.art('Voici le planisphère. Chaque lettre est sur une terre.', () => D.monde(h, { marks: L.map((k) => [k, le[k]]) }), { min: h, max: h, words: L }), plain: true });
      const ou = (h, n) => poser(c, h, c.prends(G6, n).map(([f, k]) => { const w = L.filter((x) => x !== k), s = (c.no + le[k].charCodeAt(0)) % 5; return ['Le point rouge est à la lettre…', le[k], [le[w[s]], le[w[(s + 1) % 5]]], f]; }), { min: n === 2 ? 66 : 72, max: 88 });
      const GL = ['Il est rond comme la Terre.', 'On peut le faire tourner.', 'On ne voit qu’un côté à la fois.'], PL = ['Il est plat.', 'Il montre toute la Terre d’un coup.', 'On peut l’accrocher au mur ou le plier.'];
      const vf = [['Le globe est rond comme la Terre.', 'Le planisphère est plat.', 'On voit les mêmes terres sur les deux.', 'Le globe tourne.'], ['Le planisphère est une boule.', 'Le globe montre seulement la France.', 'La mer est seulement sur le globe.', 'Le planisphère montre la Lune.']];
      if (lv === 1) return [c.art('Colorie la mer en bleu, sur le globe et sur le planisphère.', () => D.globeEtCarte(190, [c.un(['europeAfrique', 'ameriques', 'asieOceanie'])]), { min: 212, max: 212, key: 'toute l’eau en bleu ; les terres restent blanches', words: [c.no % 3] }), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 5, { min: 46, max: 62 })];
      if (lv === 2) return [carte(292), ou('Regarde le globe. Où est-ce sur le planisphère ? Coche.', 3)];
      return [carte(216), ou('Regarde le globe. Où est-ce sur le planisphère ? Coche.', 2), c.vf('Le globe ou le planisphère ? Coche.', GL, PL, 2, { labels: ['globe', 'planisphère'], min: 38, max: 50 }), c.ecris('Lequel ressemble le plus à la Terre ? Pourquoi ?', 1, 'C’est')];
    } });

  P.push({ id: 'G1-099', ...N('find-france-on-the-map', 'maps', 'find-france-on-the-map', GEO, 'Find France on the map of Europe and of the world, with its overseas lands',
    ['Where Is France?', 'Colour France on the map. Is it true? Tick.', 'Colour France. Which neighbour is it? Write the letter. Tick.', 'Find the French lands overseas on the world map. Write the letter. Tick.']),
    per: 5, title: 'Où est la France ? En Europe et outre-mer', but: 'Situer la France en Europe et sur le planisphère, avec l’outre-mer.',
    ins: ['Colorie la France sur la carte. Vrai ou faux ? Coche.', 'Colorie la France. Écris la lettre de chaque voisin. Coche.', 'Écris la lettre de chaque terre française. Lis et coche.'],
    how: 'Cherchez la France sur le globe, puis sur le planisphère, puis sur la carte d’Europe : à chaque carte, elle paraît plus grande. Montrez aussi les terres françaises d’outre-mer.',
    know: 'La France est en Europe, au bord de l’océan Atlantique et de la mer Méditerranée. La Guadeloupe et la Martinique sont des îles des Antilles ; la Guyane est en Amérique du Sud ; La Réunion et Mayotte sont des îles de l’océan Indien. Ces cinq terres sont des départements d’outre-mer.',
    lv: (lv, c) => {
      const vf = [['La France est en Europe.', 'La France touche l’océan Atlantique.', 'La France touche l’Espagne.', 'Une île peut être française.'], ['La France est sur la Lune.', 'La France est une île ronde.', 'La France touche la Chine.', 'La France est au milieu de l’océan.']];
      const V = [['Belgium', 'la Belgique'], ['Germany', 'l’Allemagne'], ['Switzerland', 'la Suisse'], ['Italy', 'l’Italie'], ['Spain', 'l’Espagne']], W5 = lv === 2 ? c.prends(V, 4) : V, le = Object.fromEntries(c.melange(W5).map((x, i) => [x[0], 'ABCDE'[i]]));
      if (lv === 1) return [c.art('Colorie la France.', (px) => D.europe(px, { noms: { France: 'FRANCE' } }), { min: 330, max: 350, key: 'tout le pays entouré du trait épais, avec la Corse', words: [c.no] }), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 4, { min: 46, max: 60 })];
      const ind = { Belgium: 'au nord de la France', Germany: 'à l’est, le plus grand', Switzerland: 'à l’est, sans mer', Italy: 'au sud-est, en forme de botte', Spain: 'au sud-ouest' };
      if (lv === 2) return [c.art('Colorie la France. Les lettres sont sur ses voisins.', (px) => D.europe(px, { at: le, noms: { France: 'FRANCE' } }), { min: 300, max: 320, key: 'tout le pays entouré du trait épais, avec la Corse', words: Object.entries(le).flat() }), c.lettres('Écris la lettre de chaque voisin.', W5.map(([k, t]) => [`${t} : ${ind[k]}`, le[k], t]), { cols: 1, min: 40, max: 48 }), c.vf('Vrai ou faux ? Coche.', vf[0], vf[1], 1, { min: 42, max: 50 })];
      const O = [['guadeloupe', 'la Guadeloupe et la Martinique', 'des îles des Antilles', -36, -22], ['guyane', 'la Guyane', 'en Amérique du Sud', 34, -20], ['reunion', 'La Réunion', 'une île près de Madagascar, à droite', 34, 20], ['mayotte', 'Mayotte', 'une petite île entre l’Afrique et Madagascar', 38, -26], ['paris', 'la France en Europe', 'au bord de l’Atlantique, au nord', -36, -22]], lo = Object.fromEntries(c.melange(O).map((x, i) => [x[0], 'ABCDE'[i]]));
      return [{ ...c.art('Les terres françaises sont en rouge.', () => D.monde(250, { france: true, marks: O.map((x) => [x[0], lo[x[0]], x[3], x[4]]) }), { min: 251, max: 251, words: Object.entries(lo).flat() }), plain: true }, c.lettres('Écris la lettre de chaque terre.', O.map((x) => [`${x[1]} : ${x[2]}`, lo[x[0]], x[1]]), { cols: 1, min: 36, max: 42 }), poser(c, 'Lis et coche.', c.un([[['Dans quel océan est l’île de La Réunion ?', 'l’océan Indien', ['l’océan Arctique', 'l’océan Pacifique']]], [['Près de quel océan est la Guadeloupe ?', 'l’océan Atlantique', ['l’océan Indien', 'l’océan Arctique']]], [['Dans quel océan est Mayotte ?', 'l’océan Indien', ['l’océan Atlantique', 'l’océan Arctique']]], [['Quelle terre n’est pas une île ?', 'la Guyane', ['La Réunion', 'Mayotte']]], [['Quel océan touche la France en Europe ?', 'l’océan Atlantique', ['l’océan Indien', 'l’océan Pacifique']]]]), {})];
    } });

  P.push({ id: 'G1-100', ...N('the-world-is-peopled', 'maps', '3:where-people-live', GEO, 'Read a dot map of the world: where many people live, where almost nobody lives',
    ['Where Many People Live', 'Do many people live here or few? Tick. Look at the map: tick.', 'Each dot is many people. Many or few? Tick for each letter.', 'Why does almost nobody live here? Draw lines. Read the map and write.']),
    per: 5, title: 'Là où vivent beaucoup d’êtres humains', but: 'Lire une carte à points : espaces très peuplés, espaces presque vides.',
    ins: ['Beaucoup d’habitants ou presque personne ? Coche. Lis la carte et coche.', 'Chaque point montre beaucoup d’habitants. Beaucoup ou très peu ? Coche.', 'Pourquoi presque personne n’y vit ? Relie. Lis la carte. Écris.'],
    how: 'Posez des grains de riz sur le planisphère de la classe : beaucoup en Inde et en Chine, très peu au Sahara. Puis lisez la carte de la page.',
    know: 'Nous sommes un peu plus de huit milliards d’êtres humains. Sur la carte, un point représente environ cinquante millions d’habitants. L’est de la Chine, l’Inde et l’Europe sont très peuplés ; le Sahara, le Groenland, l’Antarctique et le nord du Canada sont presque vides. « Presque vide » ne veut pas dire sans personne : des peuples y vivent.',
    lv: (lv, c) => {
      const PL = [['!ville', 'une grande ville'], ['!villemer', 'une grande ville au bord de la mer']], n2 = c.un([1, 2]), VI = [['!desert', 'le désert de sable'], ['!banquise', 'la banquise'], ['!hautemontagne', 'la très haute montagne'], ['!foretdense', 'la forêt très dense']];
      const LX = { chine: 'l’est de la Chine', inde: 'l’Inde', europeP: 'l’Europe', sahara: 'le Sahara', groenland: 'le Groenland', canada: 'le nord du Canada', australieP: 'le centre de l’Australie' }, BE = [['chine', 1], ['inde', 1], ['europeP', 1]], PE = [['sahara', 0], ['groenland', 0], ['canada', 0], ['australieP', 0]];
      const PT = { chine: [1590, 300, 34, 0], inde: [1385, 330, -6, 46], europeP: [1040, 165, -58, 0], sahara: [1000, 335], groenland: [800, 60], canada: [500, 110], australieP: [1610, 640] };
      const sel = c.melange(c.prends(BE, lv === 2 ? 3 : 2).concat(c.prends(PE, lv === 2 ? 3 : 2))), le = Object.fromEntries(sel.map(([k], i) => [k, 'ABCDEF'[i]]));
      const carte = (h, o = {}) => ({ ...c.art('Un point rouge montre beaucoup d’habitants.', () => D.monde(h, { dots: true, marks: o.nu ? [] : sel.map(([k]) => { const [x, y, dx, dy] = PT[k]; return [[x, y], le[k], dx, dy]; }) }), { min: h, max: h, words: sel.map(String) }), plain: true });
      const ql = [['Quel continent a le plus de points ?', 'l’Asie', ['l’Océanie', 'l’Europe']], ['Que montre un point rouge ?', 'beaucoup d’habitants', ['une seule personne', 'un volcan']], ['Où y a-t-il très peu de points ?', 'au Sahara', ['en Inde', 'en Chine']], ['Combien sommes-nous sur la Terre ?', 'environ huit milliards', ['environ mille', 'environ cent']]];
      if (lv === 1) return [K.tf('Beaucoup d’habitants ou presque personne ? Coche.', c.melange(c.prends(PL, n2).map((x) => [x[1], true, K.fig(x[0])]).concat(c.prends(VI, 3 - n2).map((x) => [x[1], false, K.fig(x[0])]))), { labels: ['beaucoup', 'presque personne'], min: 66, max: 84, figMax: 76 }), carte(210, { nu: true }), c.q('Lis la carte et coche.', ql.slice(0, 3), 1)];
      if (lv === 2) return [carte(286), K.tf('Beaucoup d’habitants ou très peu ? Coche.', sel.map(([k, b]) => [`${le[k]} : ${LX[k]}`, !!b]), { labels: ['beaucoup', 'très peu'], min: 40, max: 46 })];
      const RA = [['!desert', 'le Sahara', '', 'Il fait très sec.'], ['!banquise', 'le Groenland', '', 'Il fait très froid.'], ['!hautemontagne', 'l’Himalaya', '', 'Les pentes sont très hautes.'], ['!foretdense', 'l’Amazonie', '', 'La forêt est très dense.']];
      return [c.relie('Pourquoi si peu d’habitants ? Relie.', RA, 4, { min: 54, max: 66, lw: 280, rw: 300 }), carte(210, { nu: true }), c.ecris('Où y a-t-il le plus de points sur la carte ?', 1, 'Il y a le plus de points en')];
    } });
  return P;
};
