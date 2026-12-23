/**
 * _fr-world-k-modes-c.js: the French grande section pages of batch fr-world-k, part c (vivre ensemble à l'école, le jour et la
 * semaine, les émotions, se repérer dans l'école, l'année; and the building page « Je donne les consignes » of the sciences).
 */
'use strict';
const K = require('./_fr-world-k-kit.js');
const { choix, tri, juge, dire, ecoute, ordre, tous, relie, dessin, libre, add, FW, pic, W, T, cell, optCell, num, again } = K;
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, neu) => LIST.push({ id, mode, title, lv, full, short, spec: { titre: title, ...spec }, ...(neu ? { neu } : {}) });
const no = (ctx) => K.SV.noOf(ctx);
const Rg = (env, s = '') => K.makeRng(env.tag + s + no(env.ctx));
/** rows of my own with a sign or a picture in front: L = [{ lead?, opts: [{ w, right, html }] }] */
const lignes = (env, L, o) => K.SV.rows(L.map((x) => ({ lead: x.lead || K.signLead(x.sg), opts: x.opts.map((q) => ({ ...q, html: (a, b) => q.html(Math.min(a, b, o.picMax || 110), b) })) })), { first: env.first, wide: true, ...o });
const put = (a, i, x) => { const b = a.slice(); b.splice(i, 0, x); return b; };
const OK = (s, q) => `« ${s} » Est-ce ${q} ?`;

/* ================================================================ construire à deux */
const FORM = { carre: ['le carré rouge', 'r'], rond: ['le rond jaune', 'j'], tri: ['le triangle vert', 'v'], rect: ['le rectangle bleu', 'b'], demi: ['le demi-rond violet', 'm'] };
const MOD1 = [['carre', 'tri', 'rond'], ['rect', 'carre', 'demi'], ['carre', 'rect', 'tri'], ['rect', 'demi', 'rond'], ['carre', 'demi', 'tri']];
const consignes = (n) => libre((env) => {
  const v = no(env.ctx), key = [];
  let place;                                     // [shape, column 0..2, floor 0..2]
  if (n === 3) { const m = MOD1[(v - 1) % 5]; place = m.map((s, i) => [s, 1, i]); key.push(`En bas : ${FORM[m[0]][0]}`, `au milieu : ${FORM[m[1]][0]}`, `en haut : ${FORM[m[2]][0]}`); }
  else { const Q = [['carre', 'rect', 'tri', 'rond', 'demi'], ['rect', 'carre', 'demi', 'rond', 'tri'], ['carre', 'rect', 'demi', 'tri', 'rond'], ['rect', 'carre', 'tri', 'demi', 'rond'], ['carre', 'rect', 'rond', 'demi', 'tri']][(v - 1) % 5]; place = [[Q[0], 1, 0], [Q[1], 1, 1], [Q[2], 1, 2], [Q[3], 0, 0], [Q[4], 2, 0]]; key.push(`Au milieu, de bas en haut : ${FORM[Q[0]][0]}, ${FORM[Q[1]][0]}, ${FORM[Q[2]][0]}`, `à gauche, sur la table : ${FORM[Q[3]][0]}`, `à droite, sur la table : ${FORM[Q[4]][0]}`); }
  const role = (q, h) => cell(pic(q, 90), `width:110px;height:${h}px;padding:4px;background:${T.tealSoft};border-color:${T.tealSoft}`);
  const pieces = Rg(env).shuffle(place.map((x) => x[0]));
  const html = `<div data-vk-open="1" style="display:flex;flex-direction:column;gap:12px;width:${W}px"><div style="display:flex;gap:12px">${role('o:ico-parle', 306)}${cell(FW.assemblage(place, 300), 'flex:1 1 0;height:306px')}</div><div style="display:flex;align-items:center;gap:8px;height:50px">${pic('classroom/scissors', 50)}<span style="flex:1 1 0;border-top:3px dashed ${T.coral}"></span></div><div style="display:flex;gap:12px">${role('o:ico-batit', 306)}${cell(`<div style="display:flex;flex-wrap:wrap;gap:18px 26px;justify-content:center;align-items:center">${pieces.map((s) => FW.forme(s, n === 3 ? 122 : 104)).join('')}</div>`, 'flex:1 1 0;height:306px')}</div></div>`;
  return { html, key: [key.join(' ; ')], words: [place.map((x) => x.join()).join('|')], say: [] };
});
p('K-297', 'consignes', 'Je donne les consignes : tu construis sans voir',
  ['Dis où vont les trois formes. Ton camarade construit sans voir.', 'Dis où vont les cinq formes. Ton camarade construit sans voir.', 'Invente ton modèle avec les formes. Explique-le sans le montrer.'],
  "L'enfant décrit une construction à un camarade qui ne la voit pas : au-dessus, en dessous, à côté. Les deux constructions sont comparées, puis on change de rôle.", 'Donner des consignes de construction claires.',
  {
    but: "Décrire une construction avec des mots précis : en bas, au-dessus, en dessous, à côté, à gauche, à droite.",
    attention: "Coupez la feuille sur la ligne. Celui qui parle garde le modèle et le cache derrière un livre ouvert. L'autre reçoit les formes découpées.",
    lv: [
      { faire: "L'enfant qui parle dit une seule chose à la fois : « Prends le carré rouge. Pose-le en bas. » L'autre construit et peut poser des questions. À la fin, on enlève le livre et on compare.",
        blocs: [consignes(3)], parler: "Quel mot vous a le plus aidés ?" },
      { faire: "Cinq formes : trois l'une sur l'autre, une de chaque côté. On commence toujours par le bas. Si c'est différent à la fin, cherchez ensemble quel mot a manqué, sans se fâcher.",
        blocs: [consignes(5)], parler: "« À côté », est-ce assez clair ? De quel côté ?" },
      { faire: "L'enfant colorie et découpe les formes, puis il invente une construction, cachée, et la dessine. Il la dicte ensuite à son camarade. On compare, on corrige les mots et on change de rôle.",
        blocs: [libre((env) => { const k0 = Object.keys(FORM), v = no(env.ctx), s = Rg(env).shuffle(k0.filter((_, i) => i !== v % 5).concat([k0[(v + 2) % 5]])); return { html: `<div data-vk-open="1" style="display:flex;gap:10px;width:${W}px">${s.map((q) => cell(FW.forme(q, 104, true), 'flex:1 1 0;height:122px;padding:4px')).join('')}</div>`, words: s, say: [], noms: 'Les cinq formes : ' + s.map((q) => FORM[q][0].split(' ').slice(0, -1).join(' ')).join(', ') + '.' }; }), dessin({ labs: ['Mon modèle, bien caché'], h: 270 }), dessin({ labs: ['Ce que mon camarade a construit'], h: 270 })], cle: "La réponse est le modèle de l'enfant : les deux dessins doivent se ressembler", parler: "Comment faire quand on n'a pas compris ? On le dit, on demande." },
    ],
  }, { slug: 'give-the-steps-to-a-builder', exerciseType: 'position-words', point: 'K:give-the-steps', needs: 'fr-science-3', strand: 'Engineering Design', skillEn: 'Give a partner clear building instructions with place words', en: ['I Give the Steps: You Build Without Seeing', 'Say where the three shapes go. Your partner builds without seeing.', 'Say where the five shapes go. Your partner builds without seeing.', 'Invent your own model with the shapes. Explain it without showing it.'] });

/* ================================================================ 1. la rentrée */
const REGLE = [
  { p: 's:doigtleve#3', ok: true, say: 'Awa lève le doigt pour parler.' }, { p: 's:metlatable#5', ok: true, say: "Karim aide à mettre la table." }, { p: 's:range-caisse#2', ok: true, say: 'Jeanne range les cubes dans la caisse.' }, { p: 's:couloir#3', ok: true, say: 'Les enfants marchent dans le couloir.' }, { p: 's:delar#4', ok: true, say: "Deux enfants partagent les feutres." },
  { p: 's:couloircourt#*', ok: false, say: 'Un enfant court dans le couloir.' }, { p: 's:tarallt#*', ok: false, say: 'Un enfant garde tous les feutres pour lui.' }, { p: 's:knuffar#*', ok: false, say: 'Un enfant pousse un camarade.' }, { p: 's:river#*', ok: false, say: "Un enfant casse la tour d'un autre." }, { p: 's:feutresparterre#*', ok: false, say: 'Un enfant laisse les feutres ouverts par terre.' },
].map((x) => ({ ...x, say: `${x.say} ${/enfants (marchent|partagent)/.test(x.say) ? 'Respectent-ils' : /^(Awa|Jeanne)/.test(x.say) ? 'Respecte-t-elle' : 'Respecte-t-il'} nos règles ?` }));
add({ rgDoigt: ['je lève le doigt', 'o:rg-doigt'], rgMarche: ['je marche', 'o:rg-marche'], rgRange: ['je range', 'o:rg-range'], rgDoux: ['mes mains sont douces', 'o:rg-doux'], rgEcoute: ["j'écoute", 'o:rg-ecoute'], rgMains: ['je me lave les mains', 'o:rg-mains'], sParle: ['tout le monde parle en même temps', 's:parlenttous'], sCourt: ['un enfant court dans le couloir', 's:couloircourt#4'], sSol: ['les feutres sont par terre', 's:feutresparterre#5'], sPousse: ['un enfant pousse', 's:knuffar#0'], sHist: ["la maîtresse lit une histoire", 's:histoirelue'], sTerre: ["des mains pleines de peinture", 's:mainspeinture#2'] });
p('K-712', 'regles', 'Nos règles de vie',
  ["Respecte-t-il nos règles ? Entoure le pouce.", "Quelle règle aide dans cette situation ? Relie.", 'À quoi sert la règle ? Entoure le bon numéro. Dessine une règle.'],
  "L'enfant découvre les règles de la classe : lever le doigt, marcher dans le couloir, ranger, garder des mains douces. Il comprend à quoi elles servent.", 'Connaître les règles de la classe et leur utilité.',
  {
    but: "Comprendre que les règles de la classe servent à être en sécurité, à bien travailler et à bien s'entendre.",
    lv: [
      { faire: "Lisez l'image. L'enfant entoure le pouce levé ou baissé. Pour chaque pouce baissé, demandez ce que l'enfant pourrait faire à la place.",
        blocs: [juge({ n: 4, cols: 2, h: 690, bank: REGLE })], parler: "Quelle règle est la plus facile pour toi ? Laquelle est difficile ?" },
      { faire: "Dites ce qui se passe à gauche, puis lisez les dessins de droite. L'enfant trace un trait jusqu'à la règle qui aide.",
        blocs: [relie({ n: 4, h: 690, picMax: 140, pas: (x, o) => [x.l, o.l].sort().join() === 'sHist,sParle', pairs: [['sParle', 'rgDoigt', "Tout le monde parle en même temps."], ['sCourt', 'rgMarche', 'Un enfant court dans le couloir.'], ['sSol', 'rgRange', "L'atelier est fini. Les feutres sont par terre."], ['sPousse', 'rgDoux', "Un enfant pousse un camarade."], ['sHist', 'rgEcoute', "La maîtresse lit une histoire."], ['sTerre', 'rgMains', "Après la peinture, les mains sont toutes colorées."]].map(([l, r, say]) => ({ l, r, say })) })], parler: "Avons-nous ces dessins dans notre classe ? Où les accrocher ?" },
      { faire: "Lisez la question et les trois réponses, une par doigt. L'enfant entoure le numéro. Il dessine ensuite une règle qu'il propose, et la classe en discute.",
        blocs: [ecoute({ n: 4, k: 3, h: 470, leadW: 130, bank: [
          { q: 'Pourquoi marche-t-on dans le couloir ?', r: 'pour ne pas tomber et ne bousculer personne', x: ['pour arriver en dernier', 'pour faire plus de bruit'], lead: 'o:rg-marche' }, { q: 'Pourquoi lève-t-on le doigt ?', r: "pour que l'on entende chacun à son tour", x: ['pour montrer que l’on est grand', 'pour parler plus fort'], lead: 'o:rg-doigt' }, { q: 'Pourquoi range-t-on le matériel ?', r: "pour que les autres le retrouvent", x: ['pour que la récréation soit plus courte', 'pour cacher les jouets'], lead: 'o:rg-range' },
          { q: "Pourquoi écoute-t-on les consignes ?", r: 'pour savoir ce que l’on doit faire', x: ['pour finir avant les autres', 'pour que ce soit plus long'], lead: 'o:rg-ecoute' }, { q: 'Pourquoi garde-t-on des mains douces ?', r: 'pour ne faire mal à personne', x: ['pour ne pas salir la cour', 'pour courir plus vite'], lead: 'o:rg-doux' }, { q: 'Pourquoi se lave-t-on les mains avant de manger ?', r: 'pour enlever les microbes', x: ['pour avoir faim', 'pour avoir les mains froides'], lead: 'o:rg-mains' },
          { q: "Pourquoi referme-t-on les feutres ?", r: "pour qu'ils ne sèchent pas", x: ["pour qu'ils écrivent plus gros", "pour qu'ils changent de couleur"], lead: "o:feutre#ferme" }, { q: "Pourquoi sort-on de la classe avec un adulte ?", r: "pour que quelqu'un sache toujours où nous sommes", x: ["pour marcher plus lentement", "pour que la classe soit vide"], lead: "o:ico-avec" },
        ] }), dessin({ labs: ['Une règle pour notre classe'], h: 196 })], parler: "Qui doit respecter les règles ? Les adultes aussi." },
    ],
  });

const GENS = { maitresse: ['la maîtresse', "apprend aux enfants à lire, à compter, à chanter"], atsem: ["l'ATSEM", "prépare la peinture et aide à mettre les manteaux"], directeur: ['le directeur', "accueille les familles et s'occupe de toute l'école"], cantine: ['la dame de la cantine', 'sert les repas'], entretien: ["l'agent d'entretien", 'nettoie les salles'], gardien: ['le gardien', "ouvre et ferme le portail"], bus: ['le conducteur du car', 'emmène la classe en sortie'], infirmiere: ["l'infirmière scolaire", 'vérifie la vue et les oreilles'] };
add(Object.fromEntries(Object.entries(GENS).flatMap(([k, [w]]) => [['g-' + k, [w, 's:qui-' + k]], ['gs-' + k, [w, 's:seul-' + k]]]))); // seul-…: the person alone, without the thing that has to be found
add({ oTableau: ['le tableau', 'classroom/whiteboard'], oPlats: ['le chariot des repas', 'o:chariot'], oBalaiE: ['le balai et le seau', 'o:balaiseau'], oClefs: ['les clés du portail', 'o:trousseau'], oPots: ['les pots de peinture', 'o:potspeinture'], oTel: ['le téléphone du bureau', 'o:telbureau'], oCar: ['le car', 'vehicles/bus'], oLettres: ['le tableau pour tester les yeux', 'o:testvue'] });
const QUI = [['Qui lit des histoires et nous apprend beaucoup de choses en classe ?', 'maitresse', 'oTableau'], ['Qui prépare la peinture et aide à fermer le manteau ?', 'atsem', 'oPots'], ["Qui accueille les familles et s'occupe de toute l'école ?", 'directeur', 'oTel'], ['Qui sert les repas ?', 'cantine', 'oPlats'], ['Qui nettoie les salles ?', 'entretien', 'oBalaiE'], ['Qui ouvre et ferme le portail ?', 'gardien', 'oClefs'], ['Qui conduit la classe en sortie ?', 'bus', 'oCar'], ['Qui vérifie que nous voyons et entendons bien ?', 'infirmiere', 'oLettres']];
p('K-961', 'personnes', "Qui travaille à l'école ?",
  ["Écoute la question. Entoure la personne.", 'De quoi cette personne a-t-elle besoin ? Relie.', "À qui demander ? Entoure le bon numéro. Dessine pour dire merci."],
  "L'enfant découvre les personnes qui travaillent à l'école, la maîtresse ou le maître, l'ATSEM, la directrice, le gardien, et sait à qui s'adresser.", "Connaître les métiers de l'école et leur rôle.",
  {
    but: "Connaître les adultes de l'école, leur métier et savoir à qui demander de l'aide.",
    savoir: "Chaque métier peut être fait par une femme ou par un homme. Dites les mots de votre école : la directrice ou le directeur, l'ATSEM, l'AESH…",
    lv: [
      { faire: "Présentez les personnes de votre école par leur nom. Lisez la question, puis nommez les deux personnes de la ligne ; l'enfant entoure la bonne.",
        blocs: [choix({ n: 4, k: 2, h: 690, picMax: 158, bank: QUI.map(([say, r]) => ({ say, r: 'g-' + r, x: Object.keys(GENS).filter((z) => z !== r).map((z) => 'g-' + z) })) })], parler: "Qui as-tu vu en premier ce matin ?" },
      { faire: "Nommez les personnes de gauche et dites ce qu'elles font. L'enfant cherche ce dont chacune se sert et trace un trait.",
        blocs: [relie({ n: 4, h: 690, picMax: 140, pairs: QUI.map(([, l, r]) => ({ l: 'gs-' + l, r, say: `${K.cap(GENS[l][0])} ${GENS[l][1]}.` })) })], parler: "Que se passerait-il si personne ne préparait le repas ?" },
      { faire: "Lisez la question et les trois réponses, une par doigt. L'enfant entoure le numéro. Il choisit ensuite une personne de l'école et lui fait un dessin pour la remercier.",
        blocs: [ecoute({ n: 4, k: 3, h: 470, leadW: 78, bank: [
          { q: 'La fermeture de ton manteau est coincée. À qui demandes-tu ?', r: "à l'ATSEM ou à la maîtresse", x: ['au conducteur du car', 'à personne'] }, { q: "Tu as fait tomber ton verre à la cantine. À qui le dis-tu ?", r: "à l'adulte qui s'occupe de ta table", x: ['au gardien du portail', 'je cache le verre'] }, { q: "Tu t'es fait mal au genou dans la cour. À qui le dis-tu ?", r: "à l'adulte qui surveille la cour", x: ['à une personne qui passe dans la rue', 'à personne'] },
          { q: 'Une maman veut visiter l’école avec son enfant. Qui va-t-elle voir ?', r: "la directrice ou le directeur", x: ['la dame de la cantine', 'les enfants de la classe'] }, { q: "Le portail est fermé et Karim arrive en retard avec son papa. Qui leur ouvre ?", r: "le gardien ou un autre adulte de l'école", x: ['un enfant de la classe', 'une personne qui passe dans la rue'] }, { q: "Tu ne trouves plus ta classe. Que fais-tu ?", r: "je demande à un adulte de l'école", x: ['je sors dans la rue', 'je me cache aux toilettes'] },
          { q: "Tu as mal au ventre pendant l'atelier. À qui le dis-tu ?", r: "à la maîtresse ou à l'ATSEM", x: ["au conducteur du car", "à personne, j'attends"] }, { q: "La classe part en sortie. Qui est au volant ?", r: "le conducteur du car", x: ["la dame de la cantine", "le plus grand de la classe"] },
        ] }), dessin({ labs: ['Merci !'], h: 196 })], parler: "Comment dire merci à quelqu'un que l'on voit tous les jours ?" },
    ],
  });

const SALLE = { classe: ['la classe', 'on dessine, on lit et on compte'], motricite: ['la salle de motricité', 'on grimpe et on saute'], dortoir: ['le dortoir', 'on se repose'], cour: ['la cour', 'on joue dehors'], toilettes: ['les toilettes', 'on tire la chasse et on se lave les mains'], cantine: ['la cantine', 'on déjeune'], biblio: ['la bibliothèque', 'on emprunte un livre pour la maison'], bureau: ['le bureau de la directrice', 'on reçoit les familles'] };
add(Object.fromEntries(Object.entries(SALLE).map(([k, [w]]) => ['l-' + k, [w, 's:salle-' + k]]))); add(Object.fromEntries(Object.entries(SALLE).map(([k, [w]]) => ['i-' + k, [w, 'o:ps-' + k]])));
add({ aCoupe: ['Léa découpe et colle', 's:act-coupe#4'], aSaute: ['Malo saute dans les cerceaux', 's:hopp#7'], aDort: ['Awa se repose', 's:act-dort#3'], aMange: ['Karim déjeune', 's:act-mange#5'], aLave: ['Jeanne se lave les mains', 's:tvatta#2'], aVelo: ['Noé fait du tricycle', 's:act-tricycle#0'], aLit: ['Inès regarde un livre', 's:lashorna#1'] });
/** the plan of a little school: three rooms above the corridor, three below */
const PLANS = [['classe', 'biblio', 'dortoir', 'toilettes', 'motricite', 'cantine'], ['cantine', 'toilettes', 'classe', 'bureau', 'dortoir', 'motricite'], ['motricite', 'classe', 'biblio', 'cantine', 'bureau', 'toilettes'], ['biblio', 'dortoir', 'motricite', 'classe', 'cantine', 'bureau'], ['toilettes', 'cantine', 'bureau', 'motricite', 'biblio', 'classe']];
const DE = (w) => w.replace(/^la /, 'de la ').replace(/^le /, 'du ').replace(/^les /, 'des ').replace(/^l'/, "de l'").replace(/^l’/, 'de l’');
const planEcole = libre((env) => {
  const v = no(env.ctx), Q = PLANS[(v - 1) % 5], w = (i) => SALLE[Q[i]][0], opp = (i) => (i + 3) % 6;
  const asks = [[0, 'g'], [3, 'g'], [1, 'm'], [4, 'm'], [2, 'd'], [5, 'd']], rot = Math.floor((v * 7) % 6), ask = [asks[rot], asks[(rot + 1) % 6], asks[(rot + 3) % 6]];
  const say = ask.map(([i], j) => (j === 0 ? `Quelle salle est en face ${DE(w(opp(i)))}, de l'autre côté du couloir ?` : j === 1 ? `Sur le plan, quelle salle est entre ${w(i < 3 ? 0 : 3)} et ${w(i < 3 ? 2 : 5)} ?` : `Ici, ${SALLE[Q[i]][1]}. Quelle salle est-ce ?`));
  const right = ask.map(([i], j) => (j === 1 ? (i < 3 ? 1 : 4) : i)), pos = K.spots(3, 3, env.ctx, env.tag), sg = ask.map(() => env.sign());
  const L = right.map((r, i) => { const near = [0, 1, 2, 3, 4, 5].filter((q) => q !== r && !(i === 0 && q === opp(r)) && !(i === 1 && (Math.abs(q - r) === 1))), pool = (near.length >= 2 ? near : [0, 1, 2, 3, 4, 5].filter((q) => q !== r)); return { sg: sg[i], opts: put(Rg(env, i).shuffle(pool).slice(0, 2).map((q) => ({ w: w(q), html: (px) => pic('o:ps-' + Q[q], px, px, again) })), pos[i], { w: w(r), right: true, html: (px) => pic('o:ps-' + Q[r], px, px, again) }) }; });
  return { rows: 3, html: `<div style="width:${W}px;height:330px;flex-shrink:0">${FW.planEcole(Q, W, 330)}</div>` + lignes(env, L, { k: 3, avail: 346, picMax: 92, leadW: 78 }), say: say.map((s, i) => K.signSay(sg[i], s)), key: right.map(w), words: [v + ':' + say.join()], noms: 'Le plan, en haut de gauche à droite : ' + [0, 1, 2].map(w).join(', ') + ' ; en bas : ' + [3, 4, 5].map(w).join(', ') + '.' };
});
p('K-981', 'lieux', "Les lieux de l'école : qu'y fait-on ?",
  ["Où va-t-on dans l'école ? Écoute et entoure l'image.", "Où fait-on cela dans l'école ? Relie.", "Regarde le plan de l'école. Écoute et entoure la bonne salle."],
  "L'enfant nomme les lieux de l'école, la classe, la salle de motricité, la cantine, le dortoir, dit ce qu'on y fait et les retrouve sur un plan simple.", "Se repérer dans les différents lieux de l'école.",
  {
    but: "Nommer les lieux de l'école, dire à quoi ils servent et les retrouver sur un plan.",
    lv: [
      { faire: "Faites d'abord le tour de l'école avec les enfants. Lisez la phrase, nommez les deux lieux ; l'enfant entoure celui où l'on va.",
        blocs: [choix({ n: 4, k: 2, h: 690, picMax: 158, bank: [['Il est midi. Nous allons déjeuner.', 'cantine'], ['Nous mettons nos chaussons pour grimper et sauter.', 'motricite'], ['Nous allons jouer dehors.', 'cour'], ['Les petits vont faire la sieste.', 'dortoir'], ["Nous allons choisir un livre.", 'biblio'], ['Nous allons nous laver les mains.', 'toilettes'], ["C'est l'heure de l'atelier de peinture.", 'classe'], ["Un papa a rendez-vous pour parler de l'école.", 'bureau']].map(([say, r]) => ({ say: say + ' Où ?', r: 'l-' + r, x: Object.keys(SALLE).filter((z) => z !== r && !(r === 'classe' && z === 'biblio') && !(r === 'biblio' && z === 'classe')).map((z) => 'l-' + z) })) })], parler: "Quel est ton endroit préféré dans l'école ?" },
      { faire: "Décrivez ce que fait l'enfant de gauche. L'élève cherche la salle à droite et trace un trait.",
        blocs: [relie({ n: 4, h: 690, picMax: 140, pairs: [['aCoupe', 'l-classe'], ['aSaute', 'l-motricite'], ['aDort', 'l-dortoir'], ['aMange', 'l-cantine'], ['aLave', 'l-toilettes'], ['aVelo', 'l-cour'], ['aLit', 'l-biblio']].map(([l, r]) => ({ l, r, say: K.cap(K.wOf(l)) + '. Où est-ce ?' })) })], parler: "Dans quelle salle faut-il parler tout bas ?" },
      { faire: "Expliquez le plan : on voit l'école du dessus, sans le toit. Le couloir est au milieu ; il y a trois salles d'un côté et trois de l'autre. Nommez les six salles, puis lisez les questions.",
        blocs: [planEcole], parler: "Où est notre classe dans la vraie école ? Quelle salle est en face ?" },
    ],
  });

const TOUR = [
  { p: 's:balancoire2#0', ok: true, say: "Une seule balançoire : l'un se balance, l'autre attend son tour." }, { p: 's:toboggan#1', ok: true, say: "Au toboggan, chacun attend que l'autre soit descendu." }, { p: 's:delar#2', ok: true, say: 'Deux enfants mettent les feutres au milieu de la table.' }, { p: 's:velotour#7', ok: true, say: 'Malo rend le tricycle à Awa, qui attendait.' }, { p: 's:bjuder#4', ok: true, say: "Les enfants laissent une place à celui qui arrive." },
  { p: 's:tarallt#*', ok: false, say: 'Un enfant prend tous les feutres.' }, { p: 's:doublefile#*', ok: false, say: 'Un enfant passe devant tous les autres.' }, { p: 's:arrache#*', ok: false, say: 'Un enfant arrache le jouet des mains.' }, { p: 's:velogarde#*', ok: false, say: 'Un enfant garde le tricycle toute la récréation, un autre attend et pleure.' }, { p: 's:coupeparole#*', ok: false, say: "Un enfant parle en même temps que son camarade." },
].map((x) => ({ ...x, say: x.say + ' Est-ce juste pour tous ?' }));
const HEADS = ['ines', 'karim', 'awa', 'malo', 'lea', 'noe'], NOMS = { ines: 'Inès', karim: 'Karim', awa: 'Awa', malo: 'Malo', lea: 'Léa', noe: 'Noé' };
const file = libre((env) => {
  const v = no(env.ctx), rg = K.makeRng('file' + Math.floor((v - 1) / 2) + env.tag), kinds = ['toboggan', 'velo', 'eau'], used = new Set();
  const F = kinds.map((k, i) => { let q; do q = rg.shuffle(HEADS).slice(0, 4); while (used.has(q[1]) || used.has(q[0] + 'x')); used.add(q[1]); return { k, q: v % 2 ? q : [q[3], q[2], q[1], q[0]] }; });
  const ask = [1, 3, 2], T0 = { toboggan: 'au toboggan', velo: 'sur le tricycle', eau: 'à la table à eau' }, order = v % 2 ? [0, 1, 2] : [2, 0, 1], L = order.map((i) => ({ ...F[i], a: ask[i] })), pos = K.spots(3, 3, env.ctx, env.tag);
  const rows = L.map((x, i) => { const r = x.q[x.a], o = put(Rg(env, i).shuffle(x.q.filter((z) => z !== r)).slice(0, 2), pos[i], r); return `<div class="vk-row" data-vk-row="${i + env.first}" data-vk-need="1" style="display:grid;grid-template-columns:34px 356px repeat(3,1fr);gap:8px;align-items:center;width:${W}px;height:222px">${num(i + 1 + env.first)}${cell(FW.file(x.k, x.q, 340, 204), 'height:216px;padding:4px', 'data-vk-look="1"')}${o.map((c, j) => optCell(FW.obj('tete-' + c, 76), j, { w: NOMS[c], right: c === r }, 'height:104px;padding:3px')).join('')}</div>`; });
  return { rows: 3, html: rows.join(''), say: L.map((x) => (x.a === 1 ? `${NOMS[x.q[0]]} est ${T0[x.k]}. Les autres attendent en file. Qui passera juste après ?` : x.a === 3 ? `${NOMS[x.q[0]]} est ${T0[x.k]}. Qui passera en dernier ?` : `${NOMS[x.q[0]]} est ${T0[x.k]}. Qui passera juste avant le dernier ?`)), key: L.map((x) => NOMS[x.q[x.a]]), words: [v + '/' + L.map((x) => x.k + x.q.join()).join()], noms: 'Les files, en partant de celui qui joue : ' + L.map((x) => x.q.map((c) => NOMS[c]).join(', ')).join(' ; ') + '.' };
});
p('K-713', 'tour', 'Chacun son tour, on partage',
  ['Est-ce juste pour tous ? Entoure le pouce.', 'Regarde la file. Qui passera à son tour ? Entoure.', "Que peut-on faire ? Entoure le bon numéro. Dessine-toi en train de partager."],
  "L'enfant regarde des moments de jeu, dit si c'est juste pour tous, lit une file d'attente et cherche comment partager : un tour, un sablier, un milieu de table.", 'Partager le matériel et attendre son tour.',
  {
    but: "Apprendre à partager et à attendre son tour : à toi, à moi.",
    lv: [
      { faire: "Lisez l'image. L'enfant dit si c'est juste pour chacun, entoure le pouce et propose une solution quand le pouce est baissé.",
        blocs: [juge({ n: 4, cols: 2, h: 690, bank: TOUR })], parler: "Qu'est-ce qui est difficile quand on attend ? Que peut-on faire en attendant ?" },
      { faire: "Montrez l'enfant qui joue, puis la file derrière lui. Lisez la question ; l'élève suit la file avec le doigt et entoure la bonne tête.",
        blocs: [file], parler: "Comment être sûr que personne n'est oublié ?" },
      { faire: "Lisez la question et les trois réponses, une par doigt. Discutez : comment se sentent les deux enfants ? L'élève entoure le numéro, puis il se dessine en train de partager.",
        blocs: [ecoute({ n: 4, k: 3, h: 470, leadW: 78, bank: [
          { q: 'Il y a un seul tricycle et deux enfants. Que fait-on ?', r: 'un tour chacun, on change quand le sablier est vide', x: ['le plus fort le garde', 'personne ne monte dessus'] }, { q: "Awa veut le feutre bleu que Noé utilise. Que dit-elle ?", r: '« Tu me le prêtes quand tu as fini ? »', x: ['« Donne ! C’est à moi ! »', 'rien, elle le prend'] }, { q: "Il reste une seule place à l'atelier peinture. Trois enfants attendent. Que fait-on ?", r: "on écrit les prénoms sur une liste, chacun son tour", x: ['personne ne peint', 'le plus rapide prend la place'] },
          { q: 'Karim attend depuis longtemps et il s’impatiente. Que peut-il faire ?', r: 'choisir un autre jeu en attendant son tour', x: ['crier très fort', 'renverser le bac'] }, { q: "Il y a quatre biscuits pour quatre enfants. Que fait-on ?", r: 'un biscuit chacun', x: ['quatre biscuits pour un seul', 'le premier arrivé en prend deux'] }, { q: "Deux enfants veulent parler en même temps. Que fait-on ?", r: "l'un parle, l'autre écoute, puis on change", x: ['ils parlent plus fort', 'personne ne parle plus jamais'] },
          { q: "Ce matin, Léa a lancé la balle la première. Et cet après-midi ?", r: "quelqu'un d'autre commence", x: ["Léa commence toujours", "personne ne joue à la balle"] }, { q: "C'est le tour de Jeanne, mais Malo ne l'a pas vu. Que dit-elle ?", r: "« C'est mon tour, maintenant. »", x: ["« Va-t'en ! »", "rien, elle s'en va"] },
        ] }), dessin({ labs: ['Je partage'], h: 196 })], parler: "Doit-on tout partager ? Et son doudou ? Non : on a le droit de garder ce qui est très précieux." },
    ],
  });

add({ mFeutre1: ['le feutre avec son bouchon', 'o:feutre#ferme'], mFeutre0: ['le feutre sans bouchon', 'o:feutre#ouvert'], mPinc1: ['le pinceau propre, les poils en haut', 'o:pinceaupot#propre'], mPinc0: ['le pinceau plein de peinture, écrasé', 'o:pinceaupot#sale'], mLiv1: ['les livres debout', 'o:livres#droits'], mLiv0: ['les livres en tas, pages pliées', 'o:livres#tas'], mCaisse1: ['les cubes dans la caisse', 'o:caissecubes#range'], mCaisse0: ['les cubes par terre', 'o:caissecubes#vrac'], mColle1: ['la colle refermée', 'o:colle#ferme'], mColle0: ['la colle ouverte', 'o:colle#ouverte'], mCis1: ['les ciseaux dans leur pot', 'o:ciseauxpot#range'], mCis0: ['les ciseaux ouverts sur la chaise', 'o:ciseauxpot#chaise'], mMant1: ['le manteau accroché', 'o:manteaupat#haut'], mMant0: ['le manteau par terre', 'o:manteaupat#bas'], mCrayon1: ['les crayons triés', 'o:crayons#tries'], mCrayon0: ['les crayons mélangés à la pâte à modeler', 'o:crayons#sales'],
  plPot: ['le pot à crayons', 'o:pl-pot'], plLivres: ['le meuble à livres', 'around the house/bookshelf'], plCaisse: ['la caisse des constructions', 'o:pl-caisse'], plPortem: ['le portemanteau', 'o:pl-patere'], plPate: ['la boîte à couvercle', 'o:pl-boite'], plTiroir: ['le bac des feuilles', 'o:pl-bac'], chCrayon: ['les crayons', 'o:crayonsvrac'], chLivre: ['le livre', 'classroom/book'], chCubes: ['les cubes', 'toys/blocks'], chManteau: ['le manteau', 'weather/coat'], chPate: ['la pâte à modeler', 'o:patemodeler'], chFeuille: ['la feuille blanche', 'classroom/paper'], chCiseaux: ['les ciseaux', 'o:ciseauxronds'], plCiseaux: ['le pot des ciseaux', 'o:ciseauxpot#range'] });
p('K-871', 'range', 'Je range et je prends soin du matériel',
  ["Où est-ce bien rangé ? Entoure l'image.", 'Où range-t-on ? Relie chaque chose à sa place.', "Est-ce une bonne idée ? Entoure le pouce. Dessine l'étiquette d'un bac."],
  "L'enfant apprend à prendre soin du matériel : refermer les feutres, rincer les pinceaux, poser les livres debout. Il retrouve la place de chaque chose.", 'Ranger et prendre soin du matériel de la classe.',
  {
    but: "Prendre soin du matériel de la classe pour que tout le monde puisse s'en servir.",
    lv: [
      { faire: "Nommez l'objet et montrez les deux images. L'enfant entoure celui qui est bien rangé et dit ce qui arrivera à l'autre : un feutre ouvert sèche…",
        blocs: [choix({ n: 4, k: 2, h: 690, picMax: 158, noms: false, bank: [['Le feutre.', 'mFeutre'], ['Le pinceau, après la peinture.', 'mPinc'], ['Les livres.', 'mLiv'], ['Les cubes.', 'mCaisse'], ['Le bâton de colle.', 'mColle'], ['Les ciseaux.', 'mCis'], ['Le manteau.', 'mMant'], ['Les crayons.', 'mCrayon']].map(([say, k]) => ({ say: say + ' Où est-ce bien rangé ?', r: k + '1', x: [k + '0'] })) })], parler: "Que faut-il faire pour remettre l'autre en ordre ?" },
      { faire: "Nommez les choses à gauche et les places à droite. L'enfant trace un trait. Faites-le ensuite pour de vrai, dans la classe.",
        blocs: [relie({ n: 4, h: 690, picMax: 130, pairs: [['chCrayon', 'plPot'], ['chCiseaux', 'plCiseaux'], ['chLivre', 'plLivres'], ['chCubes', 'plCaisse'], ['chManteau', 'plPortem'], ['chPate', 'plPate'], ['chFeuille', 'plTiroir']].map(([l, r]) => ({ l, r, say: K.cap(K.wOf(l)) + ' : où ?' })) })], savoir: "La pâte à modeler sèche à l'air : on la met dans une boîte bien fermée.", parler: "Comment les images collées sur les bacs aident-elles à ranger ?" },
      { faire: "Lisez les phrases. L'enfant entoure le pouce. Il choisit ensuite un bac de la classe et dessine son étiquette, pour que même un petit sache ce qu'il y a dedans.",
        blocs: [dire({ n: 5, h: 440, bank: [["J'appuie sur le bouchon du feutre jusqu'au “clic”.", 1], ["Je rince le pinceau, puis je le mets les poils en haut.", 1], ['Le livre est déchiré : je le dis à la maîtresse.', 1], ["Je compte les pièces du puzzle avant de fermer la boîte.", 1], ["J'aide un camarade à ranger, même si je n'ai pas joué avec lui.", 1], ["Je mets la pâte à modeler dans le bac à sable.", 0], ["Je pose le livre par terre, là où l'on marche.", 0], ["Je laisse le tube de colle ouvert : on le refermera demain.", 0], ["Je cache le jouet cassé sous le tapis.", 0], ['Je tape fort avec le pinceau sur la table.', 0]].map(([t, ok]) => ({ t: OK(t, 'une bonne idée'), ok: !!ok })) }), dessin({ labs: ["L'étiquette de mon bac"], h: 226 })], parler: "Combien de temps faut-il pour tout ranger ? Essayons avec une chanson." },
    ],
  });

/* the vote: columns of dots over the choices */
const VOTE = [['compoteV', 'une compote', 'o:h-compote4'], ['tarteV', 'une tarte aux pommes', 'desserts and sweets/apple_pie'], ['bibliV', 'aller à la bibliothèque', 'o:ps-biblio'], ['parcV', 'aller au parc', 'o:parc'], ['chantV', 'chanter', 'o:ico-chante'], ['danseV', 'danser', 'o:ico-danse'], ['oursV', "l'histoire de l'ours", 'forest creatures/bear'], ['loupV', "l'histoire du loup", 'forest creatures/wolf'], ['lapinV', "l'histoire du lapin", 'farm animals/rabbit'], ['cubesV', 'jouer aux cubes', 'toys/blocks'], ['ballonV', 'jouer au ballon', 'toys/ball'], ['peindreV', 'peindre', 'o:pinceau']];
add(Object.fromEntries(VOTE.map(([k, w, q]) => [k, [w, q]])));
const SUJ = [['Quel goûter préparons-nous ?', ['compote', 'tarteV']], ['Où allons-nous vendredi ?', ['bibliV', 'parcV']], ['Que faisons-nous à la fête ?', ['chantV', 'danseV', 'peindreV']], ['Quelle histoire lisons-nous ?', ['oursV', 'loupV', 'lapinV']], ['Que faisons-nous ensemble cet après-midi ?', ['cubesV', 'ballonV', 'peindreV']]];
const DOTC = ['#F2784B', '#2A9D8F', '#F4C542', '#4A7BD0', '#8E6CC5'];
const vote = (n, k, max, mode) => libre((env) => {
  const v = no(env.ctx), rg = Rg(env), S = SUJ.filter((s) => s[1].length >= k), at = S.map((_, i) => S[(i + 2 * (v - 1)) % S.length]), L = []; let guard = 0;
  while (L.length < n && guard++ < 50) { const s = at[L.length % at.length], items = rg.shuffle(s[1].slice()).slice(0, k), c = []; while (c.length < k) { const q = 1 + Math.floor(rg.next ? rg.next() * max : rg.int(0, max - 1)); if (!c.includes(q)) c.push(q); } if (Math.max(...c) < 3 || L.some((o) => o.items.some((z) => items.includes(z)))) continue; L.push({ q: s[0], items, c }); }
  // the taller column: left then right, or right then left, and the other copy of the pair the other way round
  if (k === 2) L.forEach((x, i) => { if ((x.c[0] > x.c[1]) !== ((v + i) % 2 === 0)) { x.c.reverse(); x.items.reverse(); } });
  const h = Math.floor((690 - (n - 1) * 14) / n), ds = Math.min(42, Math.floor((h - 146) / 5) - 4), dot = (i, col) => `<span style="flex:none;width:${ds}px;height:${ds}px;border-radius:50%;background:${col};border:2px solid ${T.ink};box-sizing:border-box"></span>`;
  const html = L.map((x, i) => `<div class="vk-row" data-vk-row="${i + env.first}" data-vk-need="1" style="display:grid;grid-template-columns:34px repeat(${k},1fr);gap:10px;width:${W}px;height:${h}px;align-items:stretch">${num(i + 1 + env.first)}${x.items.map((it, j) => optCell(`<div style="display:flex;flex-direction:column;justify-content:flex-end;height:${h - 14}px;align-items:center;gap:10px"><div style="display:flex;flex-direction:column-reverse;align-items:center;gap:4px;height:${h - 150}px;justify-content:flex-start">${Array.from({ length: x.c[j] }, (_, q) => dot(q, DOTC[(q + j + i) % 5])).join('')}</div>${pic(K.pOf(it), 118)}</div>`, j, { w: K.wOf(it), right: x.c[j] === Math.max(...x.c) }, 'padding:4px')).join('')}</div>`).join('');
  return { rows: n, html, say: L.map((x) => `${x.q} ${K.cap(x.items.map(K.wOf).join(', '))} : quel choix a le plus de points ?`), key: L.map((x) => { const m = Math.max(...x.c); return `${K.wOf(x.items[x.c.indexOf(m)])}, ${m} points`; }), words: L.map((x) => x.items.join() + x.c.join()) };
});
const depouille = libre((env) => {
  const v = no(env.ctx), rg = Rg(env), s = SUJ[2 + (v % 3)], items = rg.shuffle(s[1].slice()), C = rg.shuffle([[5, 3, 2], [4, 5, 1], [6, 3, 2], [2, 4, 5], [3, 6, 1]][(v - 1) % 5].slice()), votes = rg.shuffle(items.flatMap((it, i) => Array(C[i]).fill(it))), best = C.indexOf(Math.max(...C)), px = 58;
  const top = `<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:8px;width:${W}px">${votes.map((it) => cell(pic(K.pOf(it), 84), 'height:96px;padding:4px')).join('')}</div>`;
  const bar = `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;width:${W}px">${items.map((it, j) => `<div style="display:flex;flex-direction:column;align-items:center;gap:6px"><div style="display:grid;grid-template-columns:repeat(2,54px);gap:8px 14px;direction:ltr">${Array.from({ length: 6 }, () => '<span class="vk-dot" data-dk-box style="width:54px;height:54px"></span>').join('')}</div></div>`).join('')}</div>`;
  const row = `<div class="vk-row" data-vk-row="${env.first}" data-vk-need="1" style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;width:${W}px">${items.map((it, j) => optCell(pic(K.pOf(it), 198, 198, again), j, { w: K.wOf(it), right: j === best }, 'height:238px;padding:5px')).join('')}</div>`;
  return { rows: 1, html: top + bar + row, say: [`${s[0]} ${K.cap(items.map(K.wOf).join(', '))}. Colorie un rond pour chaque voix. Quel choix gagne ?`], key: [items.map((it, i) => `${K.wOf(it)} : ${C[i]}`).join(', ') + '. Le choix de la classe : ' + K.wOf(items[best])], words: [votes.join()] };
});
p('K-966', 'vote', 'On choisit ensemble : le vote de la classe',
  ['Chaque point est une voix. Quel choix a le plus de points ? Entoure-le.', 'Colorie un rond pour chaque voix. Quel choix gagne ? Entoure-le.', "Écoute. Entoure le numéro. Dessine ce que tu voudrais proposer à la classe."],
  "L'enfant découvre le vote : chacun donne une voix, on compte les points et l'on respecte le choix qui en a le plus, même si ce n'était pas le sien.", "Voter, compter les voix et respecter le résultat.",
  {
    but: "Découvrir comment une classe décide ensemble : une voix par enfant, on compte, on respecte le résultat.",
    lv: [
      { faire: "Expliquez : chaque enfant a collé une gommette, une seule, sur ce qu'il préfère. L'élève compte les points de chaque colonne et entoure le choix de la classe.",
        blocs: [vote(2, 2, 5, 'gros')], parler: "Et si votre choix n'a pas gagné ? On peut être déçu, et on essaie quand même." },
      { faire: "En haut, voici les bulletins des enfants : un dessin, une voix. L'élève barre un bulletin et colorie un rond au-dessus du bon choix, et ainsi de suite. Il entoure le gagnant.",
        blocs: [depouille], parler: "Pourquoi barrer chaque bulletin déjà compté ?" },
      { faire: "Lisez la question et les trois réponses, une par doigt. L'enfant entoure le numéro. Il dessine ensuite une idée pour la classe ; vous pourrez voter pour de vrai.",
        blocs: [ecoute({ n: 4, k: 3, h: 470, leadW: 78, bank: [
          { q: 'Combien de voix chaque enfant a-t-il ?', r: 'une seule', x: ['autant qu’il veut', 'aucune'] }, { q: "Deux choix ont exactement le même nombre de points. Que peut-on faire ?", r: 'voter une deuxième fois entre les deux', x: ['ne plus jamais voter', 'cacher les points'] }, { q: "La classe a choisi le parc. Léa préférait la bibliothèque. Que fait-elle ?", r: 'elle vient au parc, et on ira à la bibliothèque une autre fois', x: ['elle déchire l’affiche', 'elle vote encore dix fois'] }, { q: 'Malo dit à Noé pour qui voter. Est-ce juste ?', r: 'non, chacun choisit pour soi', x: ['oui, Malo est plus grand', "oui, c'est plus rapide"] },
          { q: "Peut-on voter pour choisir si un enfant a mal au ventre ?", r: 'non, on ne vote pas pour ces choses-là', x: ['oui, toujours', "oui, si tout le monde est d'accord"] }, { q: 'Avant de voter, que fait-on ?', r: 'on écoute les idées de chacun', x: ['on dit qui doit gagner', 'on compte les points'] },
          { q: "Le parc a sept voix. La bibliothèque a douze voix. Où va la classe ?", r: "à la bibliothèque", x: ["au parc", "nulle part"] }, { q: "Karim n'a pas choisi comme les autres. Se moque-t-on de lui ?", r: "non, chacun a le droit d'avoir son avis", x: ["oui, il est tout seul", "oui, il a perdu"] },
        ] }), dessin({ labs: ['Mon idée pour la classe'], h: 196 })], parler: "Les adultes votent aussi : où et pourquoi ?" },
    ],
  });

/* ================================================================ 2. ma journée, ma semaine, la date */
const JOURN = { reveil: ['je me réveille', 's:j-reveil'], ptitdej: ['je prends mon petit-déjeuner', 's:j-ptitdej'], ecole: ["j'arrive à l'école", 's:j-ecole'], cantineJ: ['je déjeune', 's:j-midi'], repos: ["je me repose après le repas", 's:j-repos'], gouterJ: ['je goûte', 's:j-gouter'], bain: ['je prends mon bain', 's:j-bain'], histoire: ["j'écoute une histoire dans mon lit", 's:j-histoire'], nuitJ: ['je dors', 's:j-nuit'] };
const jr = (l) => l.map((k) => ({ w: JOURN[k][0], p: JOURN[k][1] })), add2 = (o) => add(Object.fromEntries(Object.entries(o).map(([k, v]) => ['jo-' + k, v]))); add2(JOURN);
p('K-886', 'journee', 'Ma journée, du matin au soir',
  ["Remets la journée dans l'ordre : écris 1, 2, 3, 4.", "Remets la journée dans l'ordre : écris de 1 à 6.", "Le matin, l'après-midi ou la nuit ? Colorie le rond. Dessine ton moment préféré."],
  "L'enfant raconte une journée d'école avec Karim : le réveil, l'arrivée en classe, le déjeuner, le goûter et la nuit. Il remet les moments dans l'ordre.", "Remettre les moments de la journée dans l'ordre.",
  {
    but: "Se repérer dans la journée : ce qui se passe le matin, l'après-midi, le soir et la nuit.",
    savoir: "Chaque famille a ses habitudes : certains enfants goûtent à l'école, d'autres à la maison. Ici, on raconte la journée de Karim.",
    lv: [
      { faire: "Racontez la journée de Karim en montrant les images dans le désordre. L'enfant cherche ce qui se passe en premier, écrit 1, puis continue.",
        blocs: [ordre({ cols: 2, h: 690, seqs: [['reveil', 'ecole', 'cantineJ', 'nuitJ'], ['ptitdej', 'ecole', 'gouterJ', 'nuitJ'], ['reveil', 'ptitdej', 'cantineJ', 'histoire'], ['ecole', 'cantineJ', 'gouterJ', 'histoire'], ['reveil', 'ecole', 'gouterJ', 'nuitJ']].map(jr) })], parler: "Que fait Karim juste avant de dormir ?" },
      { faire: "Six moments de la journée de Karim. L'enfant nomme chaque image, puis écrit de 1 à 6. Demandez : que fait-il avant ? après ?",
        blocs: [ordre({ cols: 2, h: 690, seqs: [['reveil', 'ptitdej', 'ecole', 'cantineJ', 'gouterJ', 'nuitJ'], ['ptitdej', 'ecole', 'cantineJ', 'repos', 'gouterJ', 'histoire'], ['reveil', 'ecole', 'cantineJ', 'gouterJ', 'histoire', 'nuitJ'], ['reveil', 'ptitdej', 'ecole', 'repos', 'gouterJ', 'nuitJ'], ['ptitdej', 'ecole', 'cantineJ', 'gouterJ', 'histoire', 'nuitJ']].map(jr) })], parler: "Qui vient chercher Karim, et à quel moment ?" },
      { faire: "Montrez les trois signes : le soleil qui se lève, c'est le matin ; le soleil haut, c'est l'après-midi ; la lune, c'est la nuit. L'enfant colorie un rond par ligne, puis il dessine son moment préféré.",
        blocs: [tri({ n: 4, h: 500, headH: 112, colPx: 74, leadW: 134, cols: [['matin', 'le matin', 'o:ico-matin'], ['apres', "l'après-midi", 'o:ico-apresmidi'], ['nuit', 'la nuit', 'o:ico-nuit']], sizes: [[2, 1, 1], [1, 2, 1], [1, 1, 2]], pools: [['jo-reveil', 'jo-ptitdej', 'jo-ecole'], ['jo-repos', 'jo-gouterJ'], ['jo-nuitJ', ['les étoiles brillent', 's:nuitetoiles']]] }), dessin({ labs: ['Mon moment préféré'], h: 166 })], parler: "Que fait le soleil pendant que nous dormons ?" },
    ],
  });

/* the week of the class: five days, each with a picture of what the class does */
const ACTI = { peinture: ['on peint', 'nous avons peint', 'nous peindrons', 'o:ac-peinture'], sport: ['on fait de la motricité', 'nous avons fait de la motricité', 'nous ferons de la motricité', 'o:ps-motricite'], biblio: ['on va à la bibliothèque', 'nous sommes allés à la bibliothèque', 'nous irons à la bibliothèque', 'o:ps-biblio'], gateau: ['on fait un gâteau', 'nous avons fait un gâteau', 'nous ferons un gâteau', 'o:ac-gateau'], jardin: ['on jardine', 'nous avons jardiné', 'nous jardinerons', 'around the house/watering_can'], chorale: ['on chante avec les autres classes', 'nous avons chanté avec les autres classes', 'nous chanterons avec les autres classes', 'o:ico-chante'], piscine: ['on fait des jeux dans l’eau', 'nous avons joué avec l’eau', 'nous jouerons avec l’eau', 'o:ac-eau'] };
const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'], JP = ['o:j-lun', 'o:j-mar', 'o:j-mer', 'o:j-jeu', 'o:j-ven'];
/** which = the questions of the rows, as steps from today: 0 today, 1 tomorrow, -1 yesterday; move: today changes from row to row */
const semaine = ({ which, move = false, h, k = 3 }) => libre((env) => {
  const v = no(env.ctx), rg = Rg(env), A5 = rg.shuffle(Object.keys(ACTI)).slice(0, 5), t0 = 1 + (v % 3), n = which.length;
  const today = which.map((s, i) => (move ? [[1, 3, 2], [2, 1, 3], [3, 2, 1], [1, 2, 3], [3, 1, 2]][(v - 1) % 5][i % 3] : t0)), pos = K.spots(n, k, env.ctx, env.tag), sg = which.map(() => env.sign());
  const strip = `<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;width:${W}px">${JOURS.map((j, i) => cell(pic(JP[i], 84), `height:88px;padding:3px;background:${!move && i === t0 ? '#FFE7B8' : T.tealSoft};border-color:${!move && i === t0 ? T.coral : T.tealSoft};border-width:${!move && i === t0 ? 4 : 2}px`)).join('')}${A5.map((a, i) => cell(pic(ACTI[a][3], 96), `height:112px;padding:4px;${!move && i === t0 ? `border-color:${T.coral};border-width:4px` : ''}`)).join('')}</div>`;
  const L = which.map((s, i) => { const r = today[i] + s, near = rg.shuffle([0, 1, 2, 3, 4].filter((q) => q !== r && Math.abs(q - today[i]) <= 2)).slice(0, k - 1); return { sg: sg[i], r, opts: put(near.map((q) => ({ w: ACTI[A5[q]][0], html: (px) => pic(ACTI[A5[q]][3], px, px, again) })), pos[i], { w: ACTI[A5[r]][0], right: true, html: (px) => pic(ACTI[A5[r]][3], px, px, again) }) }; });
  const Q = (s, i) => (s === 0 ? `Aujourd'hui, c'est ${JOURS[today[i]]}. Que fait-on aujourd'hui ?` : s === 1 ? `Aujourd'hui, c'est ${JOURS[today[i]]}. Que fera-t-on demain ?` : `Aujourd'hui, c'est ${JOURS[today[i]]}. Qu'avons-nous fait hier ?`);
  return { rows: n, html: strip + lignes(env, L, { k, avail: h - 226, picMax: 104, leadW: 78 }), say: which.map((s, i) => K.signSay(sg[i], Q(s, i))), key: which.map((s, i) => `${s === 0 ? "aujourd'hui" : s === 1 ? 'demain' : 'hier'}, ${JOURS[L[i].r]} : ${ACTI[A5[L[i].r]][s < 0 ? 1 : s > 0 ? 2 : 0]}`), words: [A5.join() + today.join() + which.join()], noms: 'La semaine : ' + JOURS.map((j, i) => `${j}, ${ACTI[A5[i]][0]}`).join(' ; ') + '.' };
});
p('K-072', 'hier', "La semaine : hier, aujourd'hui et demain",
  ["Regarde la semaine. Que fait-on aujourd'hui ? Et demain ? Entoure.", "Hier, aujourd'hui, demain : regarde la semaine et entoure l'image.", "Le jour change ! Écoute bien le jour et entoure l'image."],
  "L'enfant lit la semaine de la classe en images et dit ce qu'on a fait hier, ce qu'on fait aujourd'hui et ce qu'on fera demain. Puis le jour change et tout se décale.", "Employer les mots hier, aujourd'hui et demain.",
  {
    but: "Comprendre que « hier », « aujourd'hui » et « demain » changent chaque jour, et parler au passé, au présent et au futur.",
    savoir: "Si votre école n'a pas classe le mercredi, dites que c'est la semaine d'une autre école.",
    lv: [
      { faire: "Lisez la semaine : le jour en haut, ce que fait la classe en dessous. La case entourée d'orange, c'est aujourd'hui. L'enfant répond avec le doigt sur la semaine, puis il entoure.",
        blocs: [semaine({ which: [0, 1], h: 640, k: 3 })], parler: "Et dans notre classe, que fait-on demain ?" },
      { faire: "La case entourée d'orange, c'est aujourd'hui. Pour hier, on recule d'une case ; pour demain, on avance d'une case. Faites dire la phrase entière : « Hier, nous avons… »",
        blocs: [semaine({ which: [-1, 0, 1], h: 690 })], parler: "Le lundi, hier, c'était quel jour ? Dimanche : on n'était pas à l'école." },
      { faire: "Attention, ici aucun jour n'est marqué : le jour change à chaque ligne. Dites le jour, l'enfant le cherche, y pose un jeton, puis il recule ou avance d'une case.",
        blocs: [semaine({ which: [1, -1, 1], move: true, h: 690 })], parler: "« Demain » devient « aujourd'hui » pendant la nuit : que s'est-il passé avec la case d'hier ?" },
    ],
  }, { slug: 'yesterday-today-tomorrow', exerciseType: 'calendar', point: 'K:yesterday-today-tomorrow', needs: 'fr-social-1', strand: 'Time and Chronology', skillEn: 'Use yesterday, today and tomorrow with a picture week', en: ["Yesterday, Today, Tomorrow", 'Look at the week. What do we do today? And tomorrow? Circle.', 'Yesterday, today, tomorrow: look at the week and circle the picture.', 'The day changes! Listen for the day and circle the picture.'] });

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'], M30 = [3, 5, 8, 10];
const jourNb = (n) => (n === 1 ? 'premier' : n === 2 ? 'deux' : n === 3 ? 'trois' : n === 4 ? 'quatre' : n === 5 ? 'cinq' : n === 6 ? 'six' : n === 7 ? 'sept' : n === 8 ? 'huit' : n === 9 ? 'neuf' : n === 10 ? 'dix' : n === 11 ? 'onze' : n === 12 ? 'douze' : n === 13 ? 'treize' : n === 14 ? 'quatorze' : n === 15 ? 'quinze' : n === 16 ? 'seize' : n === 17 ? 'dix-sept' : n === 18 ? 'dix-huit' : n === 19 ? 'dix-neuf' : n === 20 ? 'vingt' : n === 21 ? 'vingt et un' : n < 30 ? 'vingt-' + ['', '', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf'][n - 20] : n === 30 ? 'trente' : 'trente et un');
const J7 = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const bigN = (n, px) => `<span class="vk-num" style="background:transparent;border:none;color:${T.ink};width:auto;height:auto;font-size:${px}px;line-height:${px}px">${n === 1 ? '1er' : n}</span>`;
/** the numbers 1 to 31 to ring, one line per week of seven squares, without the names of the days */
const bande = (last, h) => { const c = Math.floor((W - 6 * 7) / 8); return `<div style="display:grid;grid-template-columns:repeat(8,1fr);gap:6px;width:${W}px">${Array.from({ length: last }, (_, i) => cell(`<span style="font-family:'Baloo 2',cursive;font-weight:700;font-size:${Math.min(26, Math.floor(h / 4 * 0.42))}px;color:${T.ink}">${i + 1}</span>`, `height:${Math.floor((h - 18) / 4)}px;padding:0`)).join('')}</div>`; };
/** number rows: the adult says a date, the child circles the day's number among k numbers */
const nombreJour = ({ n, k, ask, h, max = 31 }) => libre((env) => {
  const v = no(env.ctx), rg = Rg(env), pos = K.spots(n, k, env.ctx, env.tag), sg = Array.from({ length: n }, () => env.sign()), seen = new Set(), L = [];
  while (L.length < n) { const m = Math.floor(rg.next ? rg.next() * 12 : rg.int(0, 11)), len = m === 1 ? 28 : M30.includes(m) ? 30 : 31, d = 2 + Math.floor((rg.next ? rg.next() : rg.int(0, 9999) / 10000) * (Math.min(max, len) - 3)), a = ask[L.length % ask.length], r = d + a; if (seen.has(r) || r < 1) continue; seen.add(r); const j = J7[(d + m) % 7], o = new Set(); [r - 1, r + 1, r + 10, r - 10, r + 2, d].forEach((q) => { if (q !== r && q > 0 && q <= len) o.add(q); }); const near = [...o]; L.push({ m, d, a, r, j, x: rg.shuffle(near).slice(0, k - 1) }); }
  const f = (q) => (px) => bigN(q, Math.min(54, Math.floor(px * 0.62)));
  return { rows: n, html: lignes(env, L.map((x, i) => ({ sg: sg[i], opts: put(x.x.map((q) => ({ w: String(q), html: f(q) })), pos[i], { w: String(x.r), right: true, html: f(x.r) }) })), { k, avail: h, leadW: 78, picMax: 96 }), say: L.map((x, i) => K.signSay(sg[i], x.a === 0 ? `Nous sommes le ${x.j} ${jourNb(x.d)} ${MOIS[x.m]}. Où est le nombre du jour ?` : x.a === 1 ? `Aujourd'hui, c'est le ${jourNb(x.d)} ${MOIS[x.m]}. Et demain ?` : `Aujourd'hui, c'est le ${jourNb(x.d)} ${MOIS[x.m]}. Et hier ?`)), key: L.map((x) => `${x.r === 1 ? 'le premier' : 'le ' + x.r} ${MOIS[x.m]}`), words: L.map((x) => [x.m, x.d, x.a].join()) };
});
const troisPart = (n, h) => libre((env) => {
  const v = no(env.ctx), rg = Rg(env), seen = new Set(), L = []; while (L.length < n) { const m = Math.floor((rg.next ? rg.next() : rg.int(0, 9999) / 10000) * 12), d = 2 + Math.floor((rg.next ? rg.next() : rg.int(0, 9999) / 10000) * 26), j = Math.floor((rg.next ? rg.next() : rg.int(0, 9999) / 10000) * 5); if (seen.has(m) || seen.has('d' + d) || seen.has('j' + j)) continue; seen.add(m); seen.add('d' + d); seen.add('j' + j); L.push([j, d, m]); }
  const P = [[1, 2, 0], [2, 0, 1], [2, 1, 0], [1, 0, 2], [0, 2, 1]], rh = Math.floor((h - (n - 1) * 12) / n), w3 = (t) => `<span style="font-family:'Baloo 2',cursive;font-weight:700;font-size:23px;line-height:28px;color:${T.ink}">${t}</span>`;
  const rows = L.map(([j, d, m], i) => { const parts = [[JOURS[j], pic(JP[j], rh - 100) + w3(JOURS[j])], [String(d), bigN(d, 64)], [MOIS[m], pic('o:mois#' + m, rh - 100) + w3(MOIS[m])]], o = P[(v + i * 2) % 5]; return `<div class="vk-row" data-vk-row="${i + env.first}" data-vk-need="3" style="display:grid;grid-template-columns:34px repeat(3,1fr);gap:10px;width:${W}px;height:${rh}px;align-items:stretch">${num(i + 1 + env.first)}${o.map((q, c) => optCell(`<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;height:${rh - 64}px">${parts[q][1]}</div>${K.box}`, c, { w: parts[q][0], right: true, order: q + 1 }, `flex-direction:column;gap:4px;padding:4px;${q === 0 ? 'background:' + T.tealSoft : ''}`)).join('')}</div>`; });
  return { rows: n, html: rows.join(''), say: L.map(([j, d, m]) => `${K.cap(JOURS[j])} ${jourNb(d)} ${MOIS[m]}.`), key: L.map(([j, d, m]) => `${JOURS[j]} : 1 · ${d} : 2 · ${MOIS[m]} : 3`), words: L.map((x) => x.join()), order: true };
});
const finDeMois = libre((env) => {
  const v = no(env.ctx), M = [[10, 30], [0, 31], [5, 30], [8, 30], [2, 31]][(v - 1) % 5], next = (M[0] + 1) % 12, back = v % 2 === 0, sg = env.sign(), opts = back ? [[M[1], M[0]], [2, next], [M[1] === 30 ? 31 : 30, M[0]]] : [[1, next], [M[1] + 1, M[0]], [1, M[0]]], pos = v % 3, o = put(opts.slice(1), pos, opts[0]);
  const t = ([d, m]) => `<div style="display:flex;align-items:center;gap:8px">${bigN(d, 44)}${pic('o:mois#' + m, 74, 74, again)}</div>`;
  return { rows: 1, html: lignes(env, [{ sg, opts: o.map((q, i) => ({ w: `${q[0]} ${MOIS[q[1]]}`, right: i === pos, html: () => t(q) })) }], { k: 3, avail: 116, leadW: 78 }), say: [K.signSay(sg, back ? `Aujourd'hui, c'est le premier ${MOIS[next]}. Quel jour étions-nous hier ? ${K.cap(MOIS[M[0]])} a ${M[1]} jours.` : `Aujourd'hui, c'est le ${jourNb(M[1])} ${MOIS[M[0]]}, le dernier jour du mois. Et demain ?`)], key: [back ? `le ${M[1]} ${MOIS[M[0]]}` : `le premier ${MOIS[next]}`], words: ['fin' + v] };
});
p('K-073', 'date', 'La date du jour : le jour, le nombre, le mois',
  ["Écoute la date. Entoure le nombre du jour. En bas, colorie le nombre d'aujourd'hui.", "Écoute la date. Le jour, le nombre, le mois : écris 1, 2, 3.", "Et demain ? Et hier ? Entoure le nombre. Attention à la fin du mois !"],
  "L'enfant écoute la date et repère ses trois parties : le nom du jour, le nombre et le mois. Il trouve la date de demain, celle d'hier et ce qui suit le dernier jour.", 'Dire la date : le jour, le nombre et le mois.',
  {
    but: "Comprendre comment la date est faite : le jour, puis le nombre, puis le mois.",
    lv: [
      { faire: "Dites la date lentement. L'enfant répète le nombre et l'entoure. En bas, il cherche le nombre d'aujourd'hui, le vrai, et le colorie : comptez ensemble depuis 1.",
        blocs: [nombreJour({ n: 4, k: 3, ask: [0], h: 420, max: 15 }), libre(() => ({ html: `<div data-vk-open="1">${bande(31, 256)}</div>` }))], cle: "En bas, la réponse est la date du jour", parler: "Combien de jours ce mois-ci a-t-il ?" },
      { faire: "Dites la date : l'enfant montre les étiquettes dans l'ordre où il les entend. Il écrit 1 sous le jour, 2 sous le nombre, 3 sous le mois. L'étiquette sur fond vert pâle est toujours le nom du jour.",
        blocs: [troisPart(3, 690)], savoir: "En français, les jours et les mois s'écrivent sans majuscule. On dit « le premier », puis « le deux », « le trois »…", parler: "Où écrit-on la date dans la classe ? Et chez le médecin, sur une lettre ?" },
      { faire: "Dites la date d'aujourd'hui. Pour demain, on avance d'un jour ; pour hier, on recule d'un jour. La dernière ligne est une surprise : après le dernier jour du mois, un nouveau mois commence.",
        blocs: [nombreJour({ n: 4, k: 4, ask: [1, -1], h: 450, max: 28 }), finDeMois], noms: 'Dernière ligne : chaque réponse montre un nombre et un mois.', parler: "Combien de jours avant la fin du mois ?" },
    ],
  }, { slug: 'say-the-date', exerciseType: 'calendar', point: 'K:say-the-date', needs: 'fr-social-2', strand: 'Time and Chronology', skillEn: 'Say the date: the day, the number and the month', en: ["Today's Date: the Day, the Number, the Month", "Listen to the date. Circle the number. Below, color today's number.", 'Listen to the date. The day, the number, the month: write 1, 2, 3.', 'And tomorrow? And yesterday? Circle the number. Mind the end of the month!'] });

/* ================================================================ 3. mes émotions, mes amis */
const EMO = { joie: ['la joie', 'o:vis#joie'], triste: ['la tristesse', 'o:vis#triste'], colere: ['la colère', 'o:vis#colere'], peur: ['la peur', 'o:vis#peur'], surprise: ['la surprise', 'o:vis#surprise'], timide: ['la timidité', 'o:vis#timide'], fatigue: ['la fatigue', 'o:vis#fatigue'], ennui: ["l'ennui", 'o:vis#ennui'] };
add(Object.fromEntries(Object.entries(EMO).map(([k, v]) => ['e-' + k, v])));
const DEUX = [['Un gros chien arrive.', ['Inès rit et tend la main.', 'joie'], ['Noé recule et se cache derrière sa maman.', 'peur']], ["C'est l'heure du spectacle.", ['Léa saute sur place : elle veut chanter.', 'joie'], ['Karim regarde ses chaussures et parle tout bas.', 'timide']], ["Il pleut, on ne sort pas.", ['Malo tape du pied : il voulait faire du vélo.', 'colere'], ['Awa sourit : elle va finir son puzzle.', 'joie']], ['La tour de cubes est tombée.', ['Jeanne crie et serre les poings.', 'colere'], ['Noé pleure sans bruit.', 'triste']], ["Une grenouille saute sur le chemin.", ['Awa recule et tremble.', 'peur'], ['Malo rit : il voudrait la suivre.', 'joie']], ["Un paquet est posé sur la table. Il est pour Jeanne.", ['Jeanne ne savait rien. Elle ouvre grand la bouche : « Oh ! »', 'surprise'], ["Karim baisse la tête. Il voulait un paquet, lui aussi.", 'triste']], ["Le papa de Léa part en voyage.", ['Léa a des larmes dans les yeux.', 'triste'], ['Son petit frère tape des mains et rit : il va dormir chez mamie.', 'joie']]];
const deuxEnfants = (n, h, k = 3) => libre((env) => {
  const S = K.deal(DEUX, n, env.ctx, env.tag, (x, out) => !out.some((o) => o[1][1] === x[1][1] && o[2][1] === x[2][1])), pos = K.spots(n * 2, k, env.ctx, env.tag), sg = S.flatMap(() => [env.sign(), env.sign()]);
  const Q = S.flatMap((s) => [[s[0], ...s[1], s[2][1]], [s[0], ...s[2], s[1][1]]]);
  const L = Q.map(([s, t, r, o], i) => { const other = Rg(env, i).shuffle(Object.keys(EMO).slice(0, 5).filter((e) => e !== r && e !== o && !(r === 'peur' && e === 'surprise') && !(r === 'surprise' && (e === 'peur' || e === 'joie')) && !(r === 'timide' && e === 'peur')))[0]; const two = i % 2 ? [o, other] : [other, o]; return { sg: sg[i], opts: put(two.slice(0, k - 1).map((e) => ({ w: EMO[e][0], html: (px) => pic(EMO[e][1], px, px, K.again) })), pos[i], { w: EMO[r][0], right: true, html: (px) => pic(EMO[r][1], px, px, K.again) }) }; });
  return { rows: L.length, html: lignes(env, L, { k, avail: h, picMax: 112, leadW: 78 }), say: Q.map(([s, t], i) => K.signSay(sg[i], (i % 2 ? '' : s + ' ') + t + ' Que ressent-' + (/^(Inès|Léa|Awa|Jeanne)/.test(t) ? 'elle' : 'il') + ' ?')), key: Q.map(([, , r]) => EMO[r][0]), words: Q.map((q) => q[1]), noms: 'Les visages : ' + [...new Set(L.flatMap((x) => x.opts.map((o) => o.w)))].join(', ') + '.' };
});
p('K-872', 'ressentir', 'Nous ne ressentons pas tous la même chose',
  ['Que ressent cet enfant ? Entoure le visage.', "La même chose arrive à deux enfants. Que ressent chacun ? Entoure.", "Qu'est-ce qui peut l'aider ? Entoure le bon numéro. Dessine ce qui t'aide."],
  "L'enfant découvre que deux enfants peuvent vivre la même chose et ressentir des émotions différentes. Il cherche ce qui peut aider chacun.", 'Comprendre que chacun ressent à sa façon.',
  {
    but: "Comprendre que les autres ne ressentent pas toujours la même chose que nous, et que toutes les émotions sont permises.",
    attention: "Aucun enfant n'est obligé de raconter ce qu'il vit : parlez des enfants de la page.",
    lv: [
      { faire: "Lisez ce qui arrive et ce que l'enfant fait de son corps. L'élève imite, puis il entoure le visage qui va avec.",
        blocs: [choix({ n: 4, k: 3, h: 690, picMax: 134, free: true, noms: true, bank: [["Malo saute partout : sa mamie arrive !", 'joie', ['colere', 'peur', 'triste']], ['Awa tremble. Il y a un gros bruit dans le noir.', 'peur', ['joie', 'colere', 'ennui']], ['Noé tape du pied et devient tout rouge. On a pris son vélo.', 'colere', ['joie', 'fatigue', 'timide']], ["Léa pleure. Son poisson est mort.", 'triste', ['joie', 'surprise', 'timide']], ['Karim bâille et ferme les yeux.', 'fatigue', ['colere', 'peur', 'joie']], ["Jeanne ouvre une boîte : hop, un petit clown en sort ! « Oh ! »", 'surprise', ['ennui', 'fatigue', 'triste']]].map(([t, r, x]) => ({ say: t + ' Que ressent-' + (/^(Awa|Léa|Jeanne)/.test(t) ? 'elle' : 'il') + ' ?', r: 'e-' + r, x: x.map((q) => 'e-' + q) })) })], parler: "Où sent-on la colère dans son corps ? Et la peur ?" },
      { faire: "Deux lignes vont ensemble : la même chose arrive à deux enfants. Lisez les deux phrases. L'élève entoure un visage pour chacun et constate qu'ils sont différents.",
        blocs: [deuxEnfants(2, 690)], parler: "Qui a raison ? Tous les deux : une émotion n'est jamais fausse." },
      { faire: "Lisez la question et les trois réponses, une par doigt. L'enfant entoure ce qui aide vraiment. Il dessine ensuite ce qui l'aide, lui ; il peut garder son dessin pour lui.",
        blocs: [ecoute({ n: 4, k: 3, h: 470, leadW: 130, bank: [
          { q: "Noé a peur du chien. Que peut-on faire ?", r: 'rester près de lui et tenir le chien plus loin', x: ['se moquer de lui', 'le pousser vers le chien'], lead: 'o:vis#peur' }, { q: "Jeanne est en colère : sa tour est tombée. Que peut-elle faire ?", r: 'souffler, puis reconstruire avec un camarade', x: ['casser les tours des autres', 'jeter les cubes'], lead: 'o:vis#colere' }, { q: 'Léa est triste. Que peut-on lui dire ?', r: '« Tu veux que je reste avec toi ? »', x: ['« Arrête, ce n’est rien. »', '« Tu es un bébé. »'], lead: 'o:vis#triste' },
          { q: "Karim n'ose pas chanter devant tout le monde. Que peut-on lui proposer ?", r: 'de chanter à côté de son ami', x: ['de rentrer chez lui', 'de crier'], lead: 'o:vis#timide' }, { q: 'Awa est fatiguée et tout l’énerve. Que lui faut-il ?', r: 'un moment calme', x: ['plus de bruit', 'une course'], lead: 'o:vis#fatigue' }, { q: "Malo s'ennuie. Que peut-il faire ?", r: 'chercher une idée ou demander à jouer avec quelqu’un', x: ['embêter les autres', 'attendre jusqu’à demain'], lead: 'o:vis#ennui' },
          { q: "Inès est contente de son dessin. Que peut-on lui dire ?", r: "« Tu me racontes ton dessin ? »", x: ["« Le mien est mieux. »", "« Range-le vite. »"], lead: "o:vis#joie" }, { q: "Noé est tout excité : demain, la classe va au zoo. Que peut-il faire ?", r: "dessiner ce qu'il a envie de voir", x: ["réveiller les petits à la sieste", "courir entre les tables"], lead: "o:vis#excite" },
        ] }), dessin({ labs: ["Ce qui m'aide"], h: 196 })], parler: "La même aide marche-t-elle pour tout le monde ? Un câlin, par exemple : certains aiment, d'autres non." },
    ],
  });

const CALME = [
  { p: 's:andas#5', ok: true, say: 'Karim respire lentement, une main sur le ventre.' }, { p: 's:lashorna#3', ok: true, say: "Awa s'installe dans le coin calme avec un livre." }, { p: 's:kram#0', ok: true, say: "Noé va voir un adulte et demande un câlin." }, { p: 's:vatten#4', ok: true, say: "Léa boit un peu d'eau." }, { p: 's:gaut#7', ok: true, say: 'Malo fait quelques pas dehors.' }, { p: 's:rakna#2', ok: true, say: "Jeanne compte jusqu'à cinq." },
  { p: 's:slar#*', ok: false, say: 'Un enfant tape un camarade.' }, { p: 's:kastar#*', ok: false, say: 'Un enfant lance un cube.' }, { p: 's:river#*', ok: false, say: "Un enfant détruit la tour d'un autre." }, { p: 's:knuffar#*', ok: false, say: 'Un enfant pousse celui qui est devant lui.' },
].map((x) => ({ ...x, say: x.say + ' Est-ce que cela aide à se calmer ?' }));
p('K-708', 'calme', "Retrouver mon calme et demander de l'aide",
  ['Est-ce que cela aide à se calmer ? Entoure le pouce.', "Pour se calmer : remets les images dans l'ordre. Respire avec la main.", "Écoute. Entoure le bon numéro. Dessine ton coin calme."],
  "L'enfant cherche ce qui aide quand une émotion est trop forte : s'arrêter, respirer, aller dans un coin calme, dire « J'ai besoin d'aide » à un adulte.", "Se calmer et demander de l'aide à un adulte.",
  {
    sans: ['hjarta'],
    but: "Connaître des moyens de retrouver son calme et savoir demander de l'aide.",
    attention: "On n'apprend pas à se calmer en pleine colère : entraînez-vous quand tout va bien. Toutes les émotions sont permises, mais pas tous les gestes.",
    lv: [
      { faire: "Lisez ce que fait l'enfant. L'élève entoure le pouce : cela aide-t-il à se calmer, sans faire mal à personne ? Essayez ensemble ce qui aide.",
        blocs: [juge({ n: 4, cols: 2, h: 690, bank: CALME })], parler: "Qu'est-ce qui marche pour toi ?" },
      { faire: "Lisez les images : je sens la colère qui monte ; je m'arrête ; je respire ; je dis ce qui ne va pas. L'enfant écrit de 1 à 4. Il suit ensuite les doigts de la main : on inspire en montant, on souffle en descendant.",
        blocs: [ordre({ cols: 4, h: 210, seqs: [[['la colère monte', 's:colere1'], ["je m'arrête", 's:colere2'], ['je respire', 's:colere3'], ['je dis ce qui ne va pas', 's:colere4']].map(([w, q]) => ({ w, p: q }))] }), libre(() => ({ html: `<div data-vk-open="1" style="display:flex;justify-content:center;width:${W}px">${cell(K.A.A0.hand(452, true, ''), 'width:560px;height:464px')}</div>` }))], parler: "Quand pourrais-tu te servir de cette main, sans que personne ne le voie ?" },
      { faire: "Lisez la question et les trois réponses, une par doigt. L'enfant entoure le numéro. Il imagine ensuite un coin calme et y dessine ce qui l'apaise.",
        blocs: [ecoute({ n: 4, k: 3, h: 450, leadW: 78, bank: [
          { q: 'Tu es très en colère. Que fais-tu en premier ?', r: "je m'arrête et je respire", x: ['je tape', 'je crie dans l’oreille de Noé'] }, { q: "Tu n'arrives pas à retrouver ton calme. Que dis-tu ?", r: "« J'ai besoin d'aide »", x: ['« Va-t’en ! »', 'rien, je me cache'] }, { q: "Ton camarade pleure et ne veut pas parler. Que fais-tu ?", r: 'je reste à côté, sans insister, et je préviens un adulte', x: ['je le chatouille', 'je lui demande cent fois pourquoi'] },
          { q: 'La classe est très bruyante et tu as mal à la tête. Que peux-tu demander ?', r: 'aller un moment au coin calme', x: ['que tout le monde crie plus fort', 'rien, je dois le garder pour moi'] }, { q: 'Tu as retrouvé ton calme. Que peux-tu faire ensuite ?', r: 'raconter ce qui s’est passé', x: ['recommencer à taper', 'inventer une histoire'] }, { q: "Ton cœur bat très vite et tu as peur. À qui le dis-tu ?", r: 'à un adulte en qui tu as confiance', x: ['à un enfant plus petit que moi', 'à personne'] },
          { q: "Tu as envie de courir partout et tu ne tiens plus en place. Qu'est-ce qui peut t'aider ?", r: "faire quelques pas dehors avec un adulte", x: ["crier dans la classe", "sauter sur les tables"] }, { q: "Ton dessin est raté et tu veux le déchirer. Que peux-tu faire ?", r: "le poser, souffler et recommencer plus tard", x: ["déchirer celui de Malo", "jeter tous les feutres"] },
        ] }), dessin({ labs: ['Mon coin calme'], h: 216 })], parler: "Que pourrait-on ajouter dans le coin calme de la classe ?" },
    ],
  });

const VERSL = [
  { p: 's:hej#3', ok: true, say: "Awa dit bonjour et fait un signe de la main." }, { p: 's:fraga#7', ok: true, say: 'Malo demande : « Je peux jouer avec vous ? »' }, { p: 's:bjuder#2', ok: true, say: "Trois enfants font une place à Jeanne." }, { p: 's:montrejouet#5', ok: true, say: "Karim propose : « J'ai un ballon. Tu veux jouer ? »" }, { p: 's:leker#4', ok: true, say: 'Les enfants jouent tous ensemble.' },
  { p: 's:arrache#*', ok: false, say: "Un enfant prend la petite voiture d'un autre sans demander." }, { p: 's:stangerute#*', ok: false, say: "Trois enfants tournent le dos à celui qui arrive." }, { p: 's:knuffar#*', ok: false, say: 'Un enfant pousse pour entrer dans le jeu.' }, { p: 's:skrattar#*', ok: false, say: "Deux enfants rient de celui qui est tout seul." },
].map((x) => ({ ...x, say: x.say + ' Est-ce une bonne façon de jouer avec les autres ?' }));
const ARRIVE = [[0, 'Noé'], [2, 'Jeanne'], [3, 'Awa'], [5, 'Karim'], [7, 'Malo']]; // the child of the pictures is the child of the story, copy by copy
p('K-807', 'verslautre', "Aller vers l'autre : « Tu veux jouer ? »",
  ["Comment entrer dans le jeu ? Remets les images dans l'ordre.", 'Est-ce une bonne façon de jouer avec les autres ? Entoure le pouce.', "Que peux-tu dire ? Entoure le bon numéro. Dessine un jeu à plusieurs."],
  "L'enfant apprend à aller vers les autres : regarder le jeu, dire bonjour, demander à jouer. Il sait aussi qu'on a le droit de répondre non, gentiment.", "Demander à jouer et accueillir un camarade.",
  {
    but: "Oser aller vers un autre enfant, avec des mots simples, et accueillir celui qui arrive.",
    lv: [
      { faire: (n) => { const [v, nom] = ARRIVE[(n - 1) % 5], il = v === 0 || v === 5 || v === 7 ? 'il' : 'elle'; return `Racontez : ${nom} arrive dans la cour et voudrait jouer. L'élève remet les images dans l'ordre : ${il} regarde le jeu, ${il} dit bonjour, ${il} demande, ils jouent. Jouez ensuite la scène.`; },
        blocs: [ordre({ cols: 2, h: 690, seqs: ARRIVE.map(([v]) => { const g = v === 0 || v === 5 || v === 7; return [[g ? 'il regarde le jeu' : 'elle regarde le jeu', 'ser'], [g ? 'il dit bonjour' : 'elle dit bonjour', 'hej'], [g ? "il demande s'il peut jouer" : 'elle demande si elle peut jouer', 'fraga'], ['ils jouent ensemble', 'leker']].map(([w, q]) => ({ w, p: `s:${q}#${v}` })); }) })], parler: "Quels mots donnent envie de dire oui ?" },
      { faire: "Lisez l'image. L'enfant entoure le pouce. Pour chaque pouce baissé, cherchez ensemble une autre façon de faire.",
        blocs: [juge({ n: 4, cols: 2, h: 690, bank: VERSL })], parler: "Comment se sent l'enfant qui reste tout seul ?" },
      { faire: "Lisez la question et les trois réponses, une par doigt. L'enfant entoure le numéro et joue la scène. Rappelez qu'un « non » dit gentiment se respecte : on cherche alors un autre jeu.",
        blocs: [ecoute({ n: 4, k: 3, h: 470, leadW: 78, bank: [
          { q: "Un nouvel enfant arrive dans la classe. Que lui dis-tu ?", r: '« Bonjour ! Tu veux venir avec moi ? »', x: ['« Je ne te connais pas. »', 'rien, je me tourne'] }, { q: 'Tu demandes à jouer. On te répond : « Non, pas maintenant. » Que fais-tu ?', r: "je dis d'accord et je cherche un autre jeu", x: ['je casse leur jeu', 'je leur prends le ballon'] }, { q: "Un nouveau camarade ne parle pas encore français. Comment l'inviter ?", r: "je lui montre le jeu et je lui fais signe de venir", x: ['je parle plus fort et je m’en vais', 'je l’ignore'] },
          { q: "Tu as envie d'être au calme un moment. Que dis-tu ?", r: "« Pas maintenant, on jouera après. »", x: ['« Je te déteste ! »', 'je le pousse'] }, { q: "Noé est assis sur le banc depuis longtemps. Que peux-tu faire ?", r: "lui demander s'il a envie de jouer", x: ['rire avec les autres', 'lui lancer du sable'] }, { q: 'Vous êtes cinq et le jeu se joue à quatre. Que faites-vous ?', r: "on change à chaque tour", x: ['le cinquième part pour toujours', 'on cache le jeu'] },
          { q: "Awa voudrait jouer avec vous, mais elle n'ose pas. Que fais-tu ?", r: "je vais vers elle et je lui explique le jeu", x: ["je fais comme si je ne la voyais pas", "je change de place en riant"] }, { q: "Malo construit des rails. Tu voudrais jouer aussi. Que dis-tu ?", r: "« Je peux construire avec toi ? »", x: ["« Donne-moi tout ! »", "« Ton train est moche. »"] },
        ] }), dessin({ labs: ['Nous jouons ensemble'], h: 196 })], parler: "Peut-on être ami avec quelqu'un qui n'aime pas les mêmes jeux ?" },
    ],
  });

add({ lAmis: ['des amis qui jouent', 's:leker#1'], lMaman: ['une maman et son bébé', 's:lien-maman'], lAmour: ['deux adultes amoureux', 's:lien-amour'], lChat: ['un enfant et son chat', 's:lien-chat#2'], lMamie: ['une mamie et son petit-fils', 's:lien-mamie'], lFrere: ['un grand frère et sa petite sœur', 's:lien-frere'], lMusique: ['deux amis qui font de la musique', 's:lien-musique#4'], lPapa: ['un papa et sa fille', 's:lien-papa'] });
const LIEN = [['Ils lancent le ballon et ils rient. Demain, ils recommenceront.', 'lAmis'], ["Elle le berce et lui chante une chanson. Il vient de naître.", 'lMaman'], ["Ils sont adultes. Ils ont choisi de vivre ensemble et ils se tiennent la main.", 'lAmour'], ["Il ronronne dans ses bras. L'enfant prend soin de lui chaque jour.", 'lChat'], ["Elle a les cheveux blancs et elle lui donne la main. Il aime dormir chez elle.", 'lMamie'], ["Il est encore un enfant, mais il est plus grand qu'elle. Il lui donne la main pour qu'elle ne tombe pas.", 'lFrere'], ["Ils jouent de la musique ensemble : l'un tape, l'autre secoue. Ils s'écoutent.", 'lMusique'], ["Ce soir, il la porte sur ses épaules pour rentrer à la maison. Elle est contente d'être si haut.", 'lPapa']];
p('K-074', 'amitie', "C'est quoi, un ami ? L'amitié, l'amour et d'autres sentiments",
  ["Écoute l'histoire. Qui est-ce ? Entoure l'image.", "Écoute les quatre histoires. Entoure l'image qui va avec.", "Que fait un ami ? Entoure le pouce. Dessine un ami avec toi."],
  "L'enfant écoute de petits moments de tendresse et trouve l'image : des amis, un bébé et sa maman, deux adultes amoureux, un enfant et son chat.", "Reconnaître l'amitié, l'amour et la tendresse.",
  {
    sans: ['boll'],
    but: "Découvrir qu'il y a plusieurs façons d'aimer : on aime ses amis, sa famille, un animal, un amoureux ou une amoureuse quand on est adulte.",
    attention: "Ne dites pas que deux enfants sont « amoureux » : leur amitié se respecte et on ne s'en moque pas. Aucun enfant n'est obligé de nommer son ami devant les autres.",
    lv: [
      { faire: "Lisez la petite histoire, lentement, sans montrer l'image. Nommez ensuite les deux images de la ligne ; l'enfant entoure celle de l'histoire.",
        blocs: [choix({ n: 3, k: 2, h: 690, picMax: 200, bank: LIEN.map(([t, r]) => ({ say: t, r, x: LIEN.map((q) => q[1]).filter((q) => q !== r && !(['lAmis', 'lMusique'].includes(r) && ['lAmis', 'lMusique'].includes(q))) })) })], parler: "Comment voit-on que ces personnes s'aiment bien ?", savoir: "Nommez le sentiment seulement après la réponse : l'amitié entre deux amis, l'amour d'un papa, d'une maman ou d'une mamie, la tendresse d'un frère ou pour un animal. Deux adultes peuvent être amoureux." },
      { faire: "Lisez chaque histoire deux fois. L'enfant regarde les trois images de la ligne et entoure la bonne. Demandez à quels mots il l'a reconnue.",
        blocs: [choix({ n: 4, k: 3, h: 690, picMax: 140, free: true, bank: LIEN.map(([t, r]) => ({ say: t, r, x: LIEN.map((q) => q[1]).filter((q) => q !== r && !(['lAmis', 'lMusique'].includes(r) && ['lAmis', 'lMusique'].includes(q))) })) })], parler: "Peut-on aimer beaucoup de personnes à la fois ? Oui, de façons différentes.", savoir: "Nommez le sentiment seulement après la réponse : l'amitié entre deux amis, l'amour d'un papa, d'une maman ou d'une mamie, la tendresse d'un frère ou pour un animal. Deux adultes peuvent être amoureux." },
      { faire: "Lisez les phrases et demandez : « Un ami fait-il cela ? » L'enfant entoure le pouce. Il complète à voix haute : « Un ami, c'est quelqu'un qui… », puis il dessine.",
        blocs: [dire({ n: 5, h: 440, bank: [["Il t'attend quand tu mets tes chaussures.", 1], ["Il joue avec toi, et parfois avec d'autres.", 1], ["Il s'excuse quand il t'a fait de la peine.", 1], ["Il t'écoute quand tu es triste.", 1], ["Il peut être une fille ou un garçon.", 1], ["Il te force à lui donner ton goûter.", 0], ['Il se moque de toi devant les autres.', 0], ["Il te défend de jouer avec quelqu'un d'autre.", 0], ["Il te demande de garder un secret qui te fait peur.", 0], ['Il rit quand tu te fais mal.', 0]].map(([t, ok]) => ({ t: `« ${t} » Est-ce ainsi que fait un ami ?`, ok: !!ok })) }), dessin({ labs: ['Un ami et moi'], h: 226 })], parler: "Deux amis peuvent-ils se disputer et rester amis ?" },
    ],
  }, { slug: 'friendship-and-other-feelings', exerciseType: 'feelings', point: 'K:friendship-and-other-feelings', needs: 'fr-social-3', strand: 'Social and Emotional Learning', skillEn: 'Recognize friendship, love and tenderness in small stories', en: ["What Is a Friend? Friendship, Love and Other Feelings", 'Listen to the story. Who is it? Circle the picture.', 'Listen to the four stories. Circle the picture that goes with each one.', 'What does a friend do? Circle the thumb. Draw a friend with you.'], sensitive: true });

const COEUR = [['ça fait du bien', (px) => FW.obj('coeurjoie', px)], ['ça blesse', (px) => FW.obj('coeurtriste', px)]];
const MOTS = [["Bravo, tu as réussi !", 1], ['Tu veux jouer avec moi ?', 1], ["Merci pour ton aide.", 1], ['Tu peux recommencer, je t’attends.', 1], ["J'aime bien ton dessin.", 1], ['Tu es triste ? Viens t’asseoir près de moi.', 1], ['Tu es nul !', 0], ['Tu ne joues pas avec nous !', 0], ['Ton dessin est moche.', 0], ["Bébé ! Tu pleures !", 0], ['Va-t’en, on ne t’aime pas.', 0], ["Tu cours comme une limace !", 0]];
p('K-709', 'mots', 'Les mots qui font du bien, les mots qui blessent',
  ['Ces mots font-ils du bien ou blessent-ils ? Entoure le cœur.', 'Que peux-tu dire ? Entoure le numéro des mots qui font du bien.', "Que dis-tu ? Que fais-tu ? Écoute et entoure le numéro. Dessine un mot doux."],
  "L'enfant écoute des phrases et dit si elles font du bien ou si elles blessent. Il cherche des mots doux et une façon de réparer quand il a blessé.", 'Choisir des mots et des gestes qui font du bien.',
  {
    sans: ['hjarta'],
    but: "Comprendre que les mots peuvent faire du bien ou faire mal, et choisir ceux que l'on dit.",
    lv: [
      { faire: "Lisez chaque phrase avec le ton qu'il faut. L'enfant entoure le cœur qui sourit si ces mots font du bien, le cœur triste s'ils blessent.",
        blocs: [dire({ n: 5, h: 690, signs: COEUR, picMax: 90, bank: MOTS.map(([t, ok]) => ({ t: `« ${t} »`, ok: !!ok })) })], parler: "Quel mot doux as-tu entendu aujourd'hui ?" },
      { faire: "Lisez la situation et les trois phrases, une par doigt. L'enfant entoure les mots qui font du bien et les redit.",
        blocs: [ecoute({ n: 5, k: 3, h: 690, leadW: 78, bank: [
          { q: 'Léa a renversé la peinture. Elle est gênée.', r: "« Ce n'est pas grave, je t'aide. »", x: ['« Tu es maladroite ! »', '« Regardez ce que Léa a fait ! »'] }, { q: 'Karim court moins vite que les autres.', r: '« On court ensemble ? »', x: ['« Escargot ! »', '« Tu nous fais perdre ! »'] }, { q: "Awa a de nouvelles lunettes.", r: '« Tu vois bien, maintenant ? »', x: ['« Quatre yeux ! »', '« C’est moche. »'] }, { q: "Noé n'arrive pas à fermer son manteau.", r: '« Tu veux de l’aide ? »', x: ['« Même les bébés savent le faire. »', '« Dépêche-toi ! »'] },
          { q: 'Jeanne a fini son grand puzzle.', r: '« Bravo, il est très beau ! »', x: ['« Moi, j’en ai fait cent. »', '« C’était trop facile. »'] }, { q: "Malo est absent depuis trois jours. Il revient.", r: '« Ça me fait plaisir de te revoir ! »', x: ['« On était mieux sans toi. »', '« Tu as des microbes. »'] }, { q: 'Noé porte un pull tricoté par sa mamie.', r: '« Il a de belles couleurs ! »', x: ['« On dirait un clown. »', '« Il est ridicule. »'] }, { q: "Inès parle doucement et on l'entend mal.", r: "« Tu peux répéter, s'il te plaît ? »", x: ['« Tu ne sais pas parler. »', '« Laisse tomber ! »'] }, { q: "Karim a perdu au jeu de l'oie.", r: '« On refait une partie ? »', x: ['« Perdant ! »', '« Tu perds toujours ! »'] },
          { q: "Inès a peur de monter sur la poutre.", r: '« Je te donne la main ? »', x: ['« Poule mouillée ! »', '« Même les petits y arrivent ! »'] },
        ] })], parler: "Une phrase gentille dite avec une voix méchante fait-elle du bien ?" },
      { faire: "Lisez la question et les trois réponses, une par doigt. L'enfant entoure le numéro. Il dessine ensuite un mot doux pour quelqu'un, et le lui donne s'il en a envie.",
        blocs: [ecoute({ n: 4, k: 3, h: 450, leadW: 78, bank: [
          { q: 'Tu as dit « Tu es nul » à Karim. Il pleure. Que fais-tu ?', r: "je m'excuse et je lui demande ce qui peut l'aider", x: ['je ris', 'je le redis plus fort'] }, { q: "Karim chante fort et tu as besoin de calme. Que lui dis-tu ?", r: "« Tu peux chanter plus doucement, s'il te plaît ? »", x: ['« Tu chantes mal ! »', '« Tais-toi, bébé ! »'] }, { q: "Malo dit : « Ce surnom me fait de la peine. » Que fais-tu ?", r: "je l'appelle Malo", x: ['je répète le surnom', "je l'apprends aux autres"] },
          { q: "On t'a dit un mot qui blesse. Que peux-tu répondre ?", r: "« Je n'aime pas quand tu dis ça. »", x: ['un mot encore plus méchant', 'rien, je dois tout garder pour moi'] }, { q: "Un enfant dit chaque jour des mots méchants à Léa. Que fais-tu ?", r: 'je le dis à la maîtresse ou au maître', x: ['je fais pareil', 'je fais semblant de dormir'] },
          { q: 'Tu es en colère contre Noé. Comment le dire sans blesser ?', r: '« Je suis en colère parce que tu as pris mon crayon. »', x: ['« Tu es méchant ! »', '« Je ne te parlerai plus jamais. »'] }, { q: "Tu n'aimes pas le goûter préparé par la classe. Que dis-tu ?", r: '« Non merci, je n’en veux pas. »', x: ['« Beurk, c’est dégoûtant ! »', '« Qui a fait cette horreur ? »'] }, { q: 'Tu ne sais pas si ta blague a fait rire Inès. Que fais-tu ?', r: "je regarde son visage et je lui demande", x: ['je la répète dix fois', 'je ris encore plus fort'] },
        ] }), dessin({ labs: ['Mon mot doux'], h: 216 })], parler: "Dire « pardon » efface-t-il tout ? Que peut-on faire en plus ?" },
    ],
  });

/* ================================================================ 4. se repérer dans la classe et dans l'école */
const GD = [['main gauche', (px) => FW.obj('ico-gauche', px)], ['main droite', (px) => FW.obj('ico-droite', px)]];
const LE = { ballon: 'le ballon', chat: 'le chat', velo: 'le vélo', arrosoir: "l'arrosoir", tambour: 'le tambour', parapluie: 'le parapluie', chien: 'le chien', livre: 'le livre', poule: 'la poule', seau: 'le seau' };
const COTE = ['ballon', 'chat', 'velo', 'arrosoir', 'tambour', 'parapluie', 'chien', 'livre', 'poule', 'seau'];
const pages = (k) => [['en haut à gauche', 'hg'], ['en haut à droite', 'hd'], ['en bas à gauche', 'bg'], ['en bas à droite', 'bd'], ['au milieu', 'mi']].slice(0, k);
p('K-089', 'gauchedroite', 'Ma gauche, ma droite',
  ['Fais le tour de tes deux mains. Quelle main est levée ? Entoure.', "Est-ce à gauche ou à droite de l'enfant ? Colorie le rond.", "Où est l'étoile sur la page ? Entoure. Montre où l'on commence à écrire."],
  "L'enfant fait le tour de ses deux mains, reconnaît sa main gauche et sa main droite, place des objets à gauche ou à droite, puis se repère sur une page.", 'Reconnaître sa gauche et sa droite, sur soi et sur la page.',
  {
    sans: ['stjarna'],
    but: "Reconnaître sa main gauche et sa main droite, puis dire ce qui est à gauche ou à droite d'un enfant vu de dos.",
    attention: "L'enfant dessiné est toujours vu de dos : sa gauche est du même côté que celle de l'élève. Gaucher ou droitier, les deux sont très bien.",
    lv: [
      { faire: "Collez une gommette rouge sur la main gauche de l'enfant et une bleue sur sa main droite : ce sont les couleurs des flèches. Il pose chaque main à plat et vous en faites le tour ensemble. En bas, il lève la même main que l'enfant vu de dos, puis il entoure.",
        blocs: [libre(() => ({ html: `<div data-vk-open="1" style="display:flex;gap:12px;width:${W}px">${['g', 'd'].map((s) => `<div class="vk-cell vk-white vk-draw" data-dk-box data-vk-draw="1" style="flex:1 1 0;height:372px;position:relative;border:2.5px dashed ${T.teal}"><span style="position:absolute;top:10px;${s === 'g' ? 'left' : 'right'}:12px;display:flex;line-height:0">${FW.obj(s === 'g' ? 'ico-gauche' : 'ico-droite', 62)}</span></div>`).join('')}</div>`, say: [] })), juge({ n: 2, cols: 2, h: 300, signs: GD, signPx: 62, bank: [0, 1, 2, 3, 4].flatMap((v) => [{ p: 's:dos-g#' + v, ok: true, say: "Quelle main l'enfant lève-t-il ? Lève la même main." }, { p: 's:dos-d#' + v, ok: false, say: "Quelle main l'enfant lève-t-il ? Lève la même main." }]) })], parler: "Avec quelle main dessines-tu ? Avec quel pied tires-tu dans le ballon ?" },
      { faire: "L'enfant de l'image est de dos, comme si l'élève était debout derrière lui. Nommez l'objet ; l'élève montre avec son bras de quel côté il est, puis il colorie un rond.",
        blocs: [(env) => tri({ n: 6, h: 690, headH: 96, colPx: 72, leadW: 176, cols: [['g', 'à gauche', 'o:ico-gauche'], ['d', 'à droite', 'o:ico-droite']], pools: ['g', 'd'].map((s) => COTE.map((k, i) => ((i % 2 === 0) !== (s === 'g')) === ((no(env.ctx) + Math.floor((no(env.ctx) - 1) / 2)) % 2 === 1) && ({ t: [`${K.wOf(k)} et l'enfant`, `s:cote-${k}-${s}#${i}`], say: `${K.cap(LE[k])} : de quel côté de l'enfant ?`, key: s === 'g' ? 'à gauche' : 'à droite' })).filter(Boolean)) })(env)], cle: "Les colonnes : à gauche, à droite", parler: "Si l'enfant se retournait, que se passerait-il ?" },
      { faire: "Chaque carré est une petite page. Dites où est l'étoile ; l'enfant entoure la bonne page. Sur la feuille du bas, il fait un point vert là où l'on commence à écrire, en haut à gauche, et une flèche vers la droite.",
        blocs: [libre((env) => { const v = no(env.ctx), S = K.makeRng('page' + Math.floor((v - 1) / 2)).shuffle(pages(5)), ask = (v % 2 ? S : S.slice().reverse()).slice(0, 3), pos = K.spots(3, 4, env.ctx, env.tag), sg = ask.map(() => env.sign()); const h = ([w, q]) => ({ w, html: (px) => FW.obj('page', px, q) }); const L = ask.map((a, i) => ({ sg: sg[i], opts: put(Rg(env, i).shuffle(pages(5).filter((q) => q[1] !== a[1])).slice(0, 3).map(h), pos[i], { ...h(a), right: true }) })); return { rows: 3, html: lignes(env, L, { k: 4, avail: 380, picMax: 108, leadW: 78 }), say: ask.map((a, i) => K.signSay(sg[i], `L'étoile est ${a[0]}. Quelle page est-ce ?`)), key: ask.map((a) => a[0]), words: [v + ask.map((a) => a[1]).join()] }; }), libre(() => ({ html: `<div data-vk-open="1" data-dk-box class="vk-cell vk-white" style="width:${W}px;height:296px;box-sizing:border-box;flex-direction:column;justify-content:space-evenly;align-items:stretch;padding:14px 26px">${[0, 1, 2, 3].map(() => `<span style="display:block;border-bottom:2.5px solid ${T.teal}"></span>`).join('')}</div>` }))], cle: "Le point vert est en haut à gauche ; la flèche va vers la droite", parler: "Où commence-t-on à regarder un livre ? Et dans d'autres pays ? L'arabe se lit de droite à gauche." },
    ],
  }, { slug: 'my-left-my-right', exerciseType: 'position-words', point: 'K:my-left-my-right', needs: 'fr-social-4', strand: 'Geography and Space', skillEn: 'Know left and right on oneself and on a page', en: ['My Left, My Right', 'Trace around both of your hands. Which hand is raised? Circle.', 'Is it to the left or to the right of the child? Color the ring.', 'Where is the star on the page? Circle. Show where we start to write.'] });

const MEUB = { lit: 'le lit', table: 'la table', armoire: "l'armoire", tapis: 'le tapis', chaise: 'la chaise', lampe: 'la lampe', coffre: 'le coffre à jouets', plante: 'la plante' };
add(Object.fromEntries(Object.entries(MEUB).map(([k, w]) => ['vd-' + k, [w + (/^(la |l'armoire)/.test(w) ? ' vue de dessus' : ' vu de dessus'), 'o:dessus#' + k]])));
/** rooms seen from above: furniture and its place on a floor of 12 x 9 squares */
const ROOMS = [{ lit: [0.4, 0.4], table: [7.4, 5.8], armoire: [7.6, 0.3], tapis: [3.6, 4.2], chaise: [5.8, 6.2], plante: [10.4, 3.4] }, { lit: [8.2, 3.6], table: [0.6, 0.5], armoire: [4.6, 0.3], tapis: [3.4, 4.6], chaise: [1.4, 3], plante: [0.6, 7.2] }, { lit: [0.4, 3.6], table: [4.4, 0.5], armoire: [7.6, 7.2], tapis: [5.2, 3.8], chaise: [5.4, 2.9], plante: [10.4, 0.5] }, { lit: [8.2, 0.4], table: [0.6, 5.8], armoire: [0.4, 0.3], tapis: [4.2, 3.8], chaise: [4.4, 6.6], plante: [10.4, 7.2] }, { lit: [4.6, 0.4], table: [8.2, 6], armoire: [0.4, 7.2], tapis: [1.2, 2.2], chaise: [6.6, 6.4], plante: [10.4, 0.6] }];
const tresorPlan = (n, h) => libre((env) => {
  const v = no(env.ctx), room = ROOMS[(v - 1) % 5], where = { lit: 'sous le lit', table: 'sur la table', armoire: "dans l'armoire", tapis: 'sous le tapis', chaise: 'sur la chaise', plante: 'à côté de la plante' }, keys = Rg(env).shuffle(Object.keys(where)), ask = keys.slice(0, n), pos = K.spots(n, 3, env.ctx, env.tag), sg = ask.map(() => env.sign());
  const pl = (q) => ({ w: 'le plan, croix : ' + where[q], html: (px, b) => FW.chambre(room, Math.min(162, Math.floor((b - 14) / 0.75)), q) });
  const L = ask.map((a, i) => ({ sg: sg[i], opts: put(Rg(env, i).shuffle(keys.filter((q) => q !== a)).slice(0, 2).map(pl), pos[i], { ...pl(a), right: true }) }));
  return { rows: n, html: K.SV.rows(L.map((x) => ({ lead: K.signLead(x.sg), opts: x.opts.map((o) => ({ ...o, html: (a, b) => o.html(a, b) })) })), { first: env.first, wide: true, k: 3, avail: h, leadW: 72, picMax: 190 }), say: ask.map((a, i) => K.signSay(sg[i], `Le doudou est ${where[a]}. Quel plan le montre ?`)), key: ask.map((a) => where[a]), words: [v + ask.join()] };
});
p('K-794', 'plandechambre', 'De la maquette au plan : la chambre vue de dessus',
  ["Regarde le meuble. Comment est-il vu de dessus ? Entoure.", "Où est le doudou ? Entoure le plan où la croix est au bon endroit.", "Cherche le doudou sur le plan. Dessine le plan de ta maquette."],
  "L'enfant regarde une chambre de poupée du dessus, comme un oiseau, reconnaît chaque meuble sur le plan et y retrouve la cachette du doudou.", 'Lire et dessiner le plan simple d’une chambre.',
  {
    but: "Comprendre qu'un plan montre une chose vue de dessus, sans le toit, et s'en servir pour chercher.",
    lv: [
      { faire: "Fabriquez une chambre dans une boîte à chaussures, avec des meubles de poupée. L'enfant se met debout et regarde droit dessus. Nommez ensuite le meuble de la ligne : il cherche sa forme vue de dessus.",
        blocs: [choix({ n: 4, k: 3, h: 690, picMax: 124, leadW: 144, noms: false, free: true, bank: Object.keys(MEUB).map((k) => ({ say: K.cap(MEUB[k]) + ' : comment le voit-on de dessus ?'.replace(' le ', /^(la|l'a)/.test(MEUB[k]) ? ' la ' : ' le '), lead: 'o:cote#' + k, r: 'vd-' + k, x: Object.keys(MEUB).filter((q) => q !== k && !(k === 'lit' && q === 'tapis') && !(k === 'tapis' && q === 'lit') && !(['lampe', 'plante'].includes(k) && ['lampe', 'plante'].includes(q)) && !(['armoire', 'coffre'].includes(k) && ['armoire', 'coffre', 'table'].includes(q)) && !(k === 'table' && ['armoire', 'coffre'].includes(q))).map((q) => 'vd-' + q) })) })], parler: "Voit-on les pieds de la table quand on regarde du dessus ?" },
      { faire: "Les trois plans d'une ligne montrent la même chambre. Seule la croix rouge change. Dites où est le doudou ; l'enfant retrouve le meuble sur le plan et entoure.",
        blocs: [tresorPlan(4, 690)], noms: 'Sur les plans : le lit avec son oreiller, la table, l’armoire contre le mur, le tapis violet, la chaise, la plante dans son pot.', parler: "Comment a-t-on dessiné la porte sur le plan ?" },
      { faire: "Lisez les deux phrases. L'enfant entoure le bon plan. Il dessine ensuite le plan de sa maquette, y met une croix, et un camarade cherche le petit objet caché.",
        blocs: [tresorPlan(2, 330), dessin({ labs: ['Le plan de ma maquette'], h: 346 })], noms: 'Sur les plans : le lit avec son oreiller, la table, l’armoire contre le mur, le tapis violet, la chaise, la plante dans son pot.', parler: "Votre camarade a-t-il trouvé ? Que manquait-il au plan ?" },
    ],
  });

const REP = { arbre: ["l'arbre", "près de l'arbre"], banc: ['le banc', 'près du banc'], sable: ['le bac à sable', 'près du bac à sable'], toboggan: ['le toboggan', 'près du toboggan'], fontaine: ['la fontaine', 'près de la fontaine'], buisson: ['le buisson', 'près du buisson'] };
/** maps of a garden: four landmarks in the corners; the path starts at the gate below */
const CARTES = [['arbre', 'banc', 'sable', 'toboggan'], ['fontaine', 'sable', 'arbre', 'buisson'], ['toboggan', 'buisson', 'banc', 'fontaine'], ['sable', 'arbre', 'toboggan', 'banc'], ['buisson', 'fontaine', 'arbre', 'sable']];
const rp = (q) => ({ w: REP[q][0], html: (px) => FW.obj('rep-' + q, px) });
const carte = (n, h, chemin) => libre((env) => {
  const v = no(env.ctx), Q = Array.from({ length: n }, (_, i) => CARTES[(v - 1 + i * 2 + (v > 5 ? 1 : 0)) % 5]), at = [[0, 3, 1], [2, 1, 3], [1, 2, 0], [3, 0, 2], [0, 2, 1]][(v - 1) % 5], pos = K.spots(n, 3, env.ctx, env.tag);
  const PATH = [[2, 0, 1], [3, 1, 0], [2, 3, 1], [3, 2, 0], [2, 0, 3]];
  const L = Q.map((c, i) => { const way = PATH[(v + i) % 5], end = chemin ? way[2] : at[i]; const others = Rg(env, i).shuffle(c.filter((_, j) => j !== end)).slice(0, 2); return { c, way, end, map: (a, b) => FW.carte(c, a, b, chemin ? { way } : { croix: end }), opts: put(others.map(rp), pos[i], { ...rp(c[end]), right: true }) }; });
  const LW = 304;
  return { rows: n, html: K.SV.rows(L.map((x) => ({ lead: (l, rh) => cell(x.map(LW - 14, rh - 12), 'flex:1 1 0;padding:4px', 'data-vk-look="1"'), opts: x.opts.map((o) => ({ ...o, html: (a, b) => o.html(Math.min(a, b, 96)) })) })), { first: env.first, wide: true, k: 3, avail: h, leadW: LW }), say: L.map((x) => (chemin ? `Pars du portail. Va jusqu'${/^l'|^la|^le/.test(REP[x.c[x.way[0]]][0]) ? A_(REP[x.c[x.way[0]]][0]) : ''}, puis ${A_(REP[x.c[x.way[1]]][0])}, et suis encore les pas. Où est le trésor ?` : 'Cherche la croix rouge. Près de quoi est le trésor ?')), key: L.map((x) => REP[x.c[x.end]][1]), words: [v + (chemin ? 'c' : 'x') + L.map((x) => x.c.join() + x.end).join()], noms: 'Sur les cartes : ' + [...new Set(L.flatMap((x) => x.c))].map((q) => REP[q][0]).join(', ') + '.' };
});
const A_ = (w) => w.replace(/^le /, 'au ').replace(/^la /, 'à la ').replace(/^l'/, "à l'");
p('K-183', 'tresor', 'Une carte au trésor pour un camarade',
  ['Où est la croix rouge ? Entoure ce qui est tout près.', 'Suis les pas sur la carte. Où arrives-tu ? Entoure.', "Dessine ta carte au trésor. Mets une croix. Un camarade cherche."],
  "L'enfant lit une carte au trésor : il trouve les repères, l'arbre, le banc, le bac à sable, suit les pas et dessine sa propre carte pour un camarade.", "Lire, suivre et dessiner une carte au trésor.",
  {
    but: "Lire une carte avec des repères : à quoi correspond chaque dessin, et près de quoi est la croix ?",
    lv: [
      { faire: "Expliquez : la carte montre où se trouvent les choses du jardin. Nommez les quatre repères de la carte. L'enfant cherche la croix rouge, puis il entoure ce qui est tout près.",
        blocs: [carte(3, 690, false)], parler: "Et dans notre cour, quels seraient les bons repères ?" },
      { faire: "Le doigt part du portail, en bas, et suit les pas jusqu'au bout. L'enfant dit à voix haute devant quoi il passe, puis il entoure l'endroit où les pas s'arrêtent.",
        blocs: [carte(3, 690, true)], parler: "Peut-on aller plus vite par un autre chemin ?" },
      { faire: "Choisissez d'abord ensemble quatre repères de la cour. L'enfant les dessine dans la légende, puis sur la carte. Il cache un objet, met une croix et donne sa carte à un camarade.",
        blocs: [libre(() => ({ html: `<div data-vk-open="1" style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;width:${W}px">${[0, 1, 2, 3].map(() => '<div class="vk-draw" data-dk-box data-vk-draw="1" style="height:130px"></div>').join('')}</div>` })), libre((env) => ({ html: `<div style="display:flex;gap:12px;width:${W}px;align-items:stretch">${cell(pic('o:croix', 60) , 'width:84px;height:544px;flex-direction:column;gap:20px')}<div class="vk-draw" data-dk-box data-vk-draw="1" style="flex:1 1 0;height:544px;box-sizing:border-box;display:flex;${['align-items:flex-end;justify-content:center', 'align-items:flex-end;justify-content:flex-start', 'align-items:flex-start;justify-content:flex-end', 'align-items:flex-end;justify-content:flex-end', 'align-items:flex-start;justify-content:flex-start'][(no(env.ctx) - 1) % 5]};padding:6px">${pic('o:portail', 84)}</div></div>` }))], cle: "La carte est réussie si le camarade trouve le trésor", savoir: "Les quatre cases du haut sont la légende : elles disent ce que veut dire chaque dessin.", parler: "Qu'est-ce qui a aidé ton camarade ? Qu'est-ce qui l'a trompé ?" },
    ],
  });

/* the arrow code: a bee on a grid of squares; F moves u d l r (always seen on the page, never turning) */
const MV = { u: [0, -1], d: [0, 1], l: [-1, 0], r: [1, 0] }, MW = { u: 'en haut', d: 'en bas', l: 'à gauche', r: 'à droite' };
const walk = (s, code) => code.split('').reduce(([x, y], c) => [x + MV[c][0], y + MV[c][1]], s);
const inside = (s, code, n) => { let q = s; for (const c of code) { q = [q[0] + MV[c][0], q[1] + MV[c][1]]; if (q[0] < 0 || q[1] < 0 || q[0] >= n || q[1] >= n) return false; } return true; };
const lireCode = (c) => c.replace(/(.)\1*/g, (m) => `${m.length === 1 ? 'une case' : ['', '', 'deux', 'trois', 'quatre'][m.length] + ' cases'} ${MW[m[0]]}, `).replace(/, $/, '');
const codes = (n, k, N, len, h, mode) => libre((env) => {
  const v = no(env.ctx), rg = Rg(env), L = [], pos = K.spots(n, k, env.ctx, env.tag); let g = 0;
  const rnd = (m) => Math.floor(rg.next() * m), mk = () => { const a = ['u', 'd'][rnd(2)], b = ['l', 'r'][rnd(2)], i = 1 + rnd(len - 1), f = rnd(2); return f ? a.repeat(i) + b.repeat(len - i) : b.repeat(i) + a.repeat(len - i); };
  while (L.length < n && g++ < 4000) { const s = [rnd(N), rnd(N)], c = mk(); if (!inside(s, c, N) || L.some((x) => x.c === c) || ('udlr'.indexOf(c[0]) + 'udlr'.indexOf(c[len - 1]) + (c[0] === c[1] ? 1 : 0) + ('ud'.includes(c[0]) ? 1 : 0)) % 2 !== v % 2) continue; const e = walk(s, c), W2 = []; let t = 0; while (W2.length < k - 1 && t++ < 300) { const w = mk(), q = walk(s, w); if (w === c || W2.includes(w) || !inside(s, w, N) || (q[0] === e[0] && q[1] === e[1])) continue; W2.push(w); } if (W2.length < k - 1) continue; L.push({ s, e, c, w: W2 }); }
  const LW = Math.min(230, Math.floor((h - (n - 1) * 10) / n) + 4);
  const F_ = (c) => ({ w: lireCode(c), html: (a, b) => FW.fleches(c, Math.min(a, 168), Math.min(b - 8, 120)) });
  return { rows: n, html: K.SV.rows(L.map((x, i) => ({ lead: (l, rh) => cell(FW.grille(N, x.s, x.e, Math.min(LW - 12, rh - 10)), 'flex:1 1 0;padding:3px', 'data-vk-look="1"'), opts: put(x.w.map(F_), pos[i], { ...F_(x.c), right: true }) })), { first: env.first, wide: true, k, avail: h, leadW: LW }), say: L.map(() => "Quelles flèches mènent l'abeille à la fleur ?"), key: L.map((x) => lireCode(x.c)), words: L.map((x) => x.s.join() + x.c + x.w.join()) };
});
const coder = (n, N, h) => libre((env) => {
  const v = no(env.ctx), rg = Rg(env), L = []; let g = 0; const rnd = (m) => Math.floor(rg.next() * m);
  while (L.length < n && g++ < 4000) { const s = [rnd(N), rnd(N)], e = [rnd(N), rnd(N)], d = Math.abs(s[0] - e[0]) + Math.abs(s[1] - e[1]); if (d < 3 || d > 5 || s[0] === e[0] || s[1] === e[1] || L.some((x) => x.d === d && x.s.join() === s.join())) continue; L.push({ s, e, d }); }
  const rh = Math.floor((h - (n - 1) * 12) / n), px = Math.min(rh - 8, 260);
  return { html: `<div data-vk-open="1" style="display:flex;flex-direction:column;gap:12px;width:${W}px">${L.map((x) => `<div style="display:flex;gap:14px;align-items:center;height:${rh}px">${cell(FW.grille(N, x.s, x.e, px - 10), `width:${px}px;height:${px}px;padding:3px`)}<div style="display:grid;grid-template-columns:repeat(${x.d > 4 ? 5 : x.d},66px);gap:10px">${Array.from({ length: x.d }, () => `<span class="vk-cell vk-white" data-dk-box style="width:66px;height:74px"></span>`).join('')}</div></div>`).join('')}</div>`, say: L.map((x, i) => `${K.cap(['premier', 'deuxième', 'troisième'][i])} quadrillage : ${x.d} pas. Dessine une flèche par case.`), key: L.map((x) => `par exemple ${lireCode((x.e[0] > x.s[0] ? 'r' : 'l').repeat(Math.abs(x.e[0] - x.s[0])) + (x.e[1] > x.s[1] ? 'd' : 'u').repeat(Math.abs(x.e[1] - x.s[1])))}`), words: L.map((x) => x.s.join() + x.e.join()) };
});
const arrive = (n, h) => libre((env) => {
  const rg = Rg(env), L = []; let g = 0; const rnd = (m) => Math.floor(rg.next() * m), FL = [['la fleur rouge', 'r'], ['la fleur jaune', 'j'], ['la fleur bleue', 'b']], pos = K.spots(n, 3, env.ctx, env.tag);
  while (L.length < n && g++ < 6000) { const s = [rnd(4), rnd(4)], a = ['u', 'd', 'l', 'r'], c = [0, 1, 2, 3].map(() => a[rnd(4)]).join(''); if (/ud|du|lr|rl/.test(c) || new Set(c).size < 2 || !inside(s, c, 4)) continue; const e = walk(s, c); if (e.join() === s.join() || L.some((x) => x.c === c)) continue; const seen = new Set([s.join(), e.join()]); let q = s; for (const m of c) { q = [q[0] + MV[m][0], q[1] + MV[m][1]]; seen.add(q.join()); } const o = []; let t = 0; while (o.length < 2 && t++ < 400) { const z = [rnd(4), rnd(4)]; if (!seen.has(z.join()) && Math.abs(z[0] - e[0]) + Math.abs(z[1] - e[1]) <= 3 && !o.some((y) => y.join() === z.join())) o.push(z); } if (o.length === 2) L.push({ s, c, e, o, k: rg.shuffle(FL.slice()) }); }
  return { rows: n, html: K.SV.rows(L.map((x, i) => ({ lead: (l, rh) => cell(`<div style="display:flex;gap:10px;align-items:center">${FW.grille(4, x.s, null, rh - 12, [[x.e, x.k[0][1]], [x.o[0], x.k[1][1]], [x.o[1], x.k[2][1]]])}${FW.fleches(x.c, 150, 110)}</div>`, 'flex:1 1 0;padding:3px', 'data-vk-look="1"'), opts: put([x.k[1], x.k[2]].map(([w, c]) => ({ w, html: (a) => FW.obj('fleurc', Math.min(a, 62), c) })), pos[i], { w: x.k[0][0], right: true, html: (a) => FW.obj('fleurc', Math.min(a, 62), x.k[0][1]) }) })), { first: env.first, wide: true, k: 3, avail: h, leadW: 390 }), say: L.map(() => "Suis les flèches, une case à la fois. Sur quelle fleur l'abeille se pose-t-elle ?"), key: L.map((x) => x.k[0][0]), words: L.map((x) => x.s.join() + x.c) };
});
p('K-958', 'fleches', "Le parcours fléché : l'abeille et la fleur",
  ["Quelles flèches mènent l'abeille à la fleur ? Entoure.", "Dessine les flèches pour aller de l'abeille à la fleur.", "Suis les flèches. Sur quelle fleur l'abeille se pose-t-elle ? Entoure."],
  "L'enfant guide une abeille sur un quadrillage : il lit des flèches, en haut, en bas, à gauche, à droite, écrit le chemin vers la fleur et vérifie.", 'Coder et suivre un chemin avec des flèches.',
  {
    but: "Lire et écrire un chemin avec des flèches : une flèche, une case.",
    lv: [
      { faire: "Jouez d'abord au sol, sur des dalles ou des cerceaux. Sur la feuille, l'enfant avance un jeton d'une case à chaque flèche. Il essaie les deux séries et entoure celle qui arrive à la fleur.",
        blocs: [codes(3, 2, 3, 3, 690)], parler: "Où l'abeille arrive-t-elle avec l'autre série de flèches ?" },
      { faire: "Pour chaque quadrillage, comptez les pas. L'enfant dessine une flèche dans chaque case, puis il vérifie avec un jeton. Plusieurs chemins sont justes : l'important est d'arriver à la fleur.",
        blocs: [coder(3, 4, 690)], parler: "Ton voisin a-t-il pris le même chemin ?" },
      { faire: "Il y a trois fleurs. L'enfant pose le jeton sur l'abeille et suit les quatre flèches, une case à la fois. Il entoure la fleur où il arrive.",
        blocs: [arrive(4, 690)], parler: "Que se passe-t-il si l'on se trompe d'une seule flèche ?" },
    ],
  });

const MAT = { banc: ['je marche sur le banc', 'sur'], tunnel: ['je passe dans le tunnel', 'dans'], cerceaux: ['je saute dans les cerceaux', 'dans'], plots: ['je tourne autour du plot', 'autour'], barre: ['je passe sous la barre', 'sous'], tapis: ['je roule sur le tapis', 'sur'], briques: ['je passe entre les deux briques', 'entre'], haie: ['je saute par-dessus la petite haie', 'par-dessus'] };
add(Object.fromEntries(Object.entries(MAT).map(([k, [w]]) => ['pm-' + k, [w, 's:pm-' + k]])));
const parcours = (n) => libre((env) => {
  const v = no(env.ctx), Q = Rg(env).shuffle(Object.keys(MAT)).slice(0, n), der = K.SV.deranged(n), sh = der[(v * 3) % der.length], c = n === 3 ? 3 : 3, h = 690, planH = n === 3 ? 300 : 250, rows = Math.ceil(n / c), ch = Math.floor((h - planH - 12 - (rows - 1) * 10) / rows), cw = Math.floor((W - (c - 1) * 10) / c);
  const html = `<div style="width:${W}px;height:${planH}px;flex-shrink:0">${FW.salle(Q, W, planH)}</div><div class="vk-row" data-vk-row="${env.first}" data-vk-need="${n}" style="display:grid;grid-template-columns:repeat(${c},1fr);gap:10px;width:${W}px;flex-shrink:0">${sh.map((ix, j) => optCell(`${pic('s:pm-' + Q[ix] + '#' + (v % 6), Math.min(cw - 14, Math.floor((ch - 68) / 0.75)), ch - 68, again)}${K.box}`, j, { w: MAT[Q[ix]][0], right: true, order: ix + 1 }, `flex-direction:column;gap:5px;padding:4px;height:${ch}px`)).join('')}</div>`;
  return { rows: 1, html, say: [K.cap(MAT[Q[0]][0].replace(/^/, "d'abord, ")) + ' ; ' + Q.slice(1).map((q, i) => (i === n - 2 ? 'enfin, ' : i % 2 ? 'après, ' : 'ensuite, ') + MAT[q][0]).join(' ; ') + '.'], key: [Q.map((q, i) => `${i + 1} ${MAT[q][0]}`).join(' ; ')], words: [Q.join()] };
});
const changer = libre((env) => {
  const v = no(env.ctx), Q = Rg(env).shuffle(Object.keys(MAT)), A4 = Q.slice(0, 4), i = v % 4, B4 = A4.slice(); B4[i] = Q[4]; const pos = v % 3, o = put([A4[(i + 1) % 4], Q[5]], pos, Q[4]);
  return { rows: 1, html: `<div style="display:flex;flex-direction:column;gap:10px;width:${W}px;flex-shrink:0">${FW.salle(A4, W, 168)}${FW.salle(B4, W, 168)}</div>` + `<div class="vk-row" data-vk-row="${env.first}" data-vk-need="1" style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:${W}px;flex-shrink:0">${o.map((q, j) => optCell(pic('s:pm-' + q + '#' + (v % 6), 170, 124, again), j, { w: MAT[q][0], right: q === Q[4] }, 'height:134px;padding:4px')).join('')}</div>`, say: ["Voici le parcours d'hier, en haut, et celui d'aujourd'hui, en bas. Une chose a changé. Que fait-on de nouveau ?"], key: [MAT[Q[4]][0]], words: [v + A4.join() + Q[4]], noms: "En haut : " + A4.map((q) => MAT[q][0]).join(', ') + '. En bas : ' + B4.map((q) => MAT[q][0]).join(', ') + '.' };
});
p('K-090', 'parcours', "Notre parcours de motricité : je le fais, je le raconte",
  ["Écoute le parcours. Remets les images dans l'ordre : 1, 2, 3.", "Écoute le parcours. Remets les cinq images dans l'ordre.", "Qu'est-ce qui a changé dans le parcours ? Entoure. Dessine le tien."],
  "L'enfant fait un parcours dans la salle, lit son plan de gauche à droite et le raconte avec les bons mots : sur, sous, dans, entre, autour, par-dessus.", 'Lire et raconter un parcours de motricité.',
  {
    but: "Passer du vrai parcours au plan, et raconter avec les mots de l'espace : sur, sous, dans, entre, autour, par-dessus.",
    lv: [
      { faire: "Installez et faites d'abord un vrai parcours. Sur le plan, on part du drapeau vert et on va jusqu'au drapeau rouge. Lisez le parcours ; l'enfant le suit du doigt, puis écrit 1, 2, 3 sous les images.",
        blocs: [parcours(3)], parler: "Quelle partie du parcours est la plus difficile ? La plus amusante ?" },
      { faire: "Lisez le parcours sans vous presser. L'enfant suit le plan du doigt, du drapeau vert au drapeau rouge, et écrit de 1 à 5 sous les images. Il le raconte ensuite à un camarade qui n'a pas fait le parcours.",
        blocs: [parcours(5)], parler: "Quels mots disent où passe le corps ? Sur, sous, dans, entre, autour…" },
      { faire: "Comparez les deux plans, de gauche à droite. L'enfant entoure ce que l'on fait de nouveau. Il dessine ensuite le plan de son propre parcours, avec un drapeau de départ et un d'arrivée ; la classe l'essaie.",
        blocs: [changer, dessin({ labs: ['Le plan de mon parcours'], h: 192 })], parler: "Le parcours est-il plus facile ou plus difficile qu'avant ?" },
    ],
  }, { slug: 'gym-course-on-paper', exerciseType: 'position-words', point: 'K:gym-course-on-paper', needs: 'fr-social-5', strand: 'Geography and Space', skillEn: 'Read a gym course on paper and tell it with place words', en: ['Our Gym Course: I Do It, I Tell It', 'Listen to the course. Put the pictures in order: 1, 2, 3.', 'Listen to the course. Put the five pictures in order.', 'What has changed in the course? Circle. Draw your own.'] });

/* ================================================================ 5. les saisons, les mois, la frise de l'année */
const moisOpt = (m) => ({ w: MOIS[m], html: (px) => FW.obj('mois', px, String(m)) });
const autourDuMois = (n, h) => libre((env) => {
  const v = no(env.ctx), rg = K.makeRng('mois' + Math.floor((v - 1) / 2)), at = rg.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]), pick = (v % 2 ? at.slice(0, n) : at.slice(12 - n)), pos = K.spots(n, 3, env.ctx, env.tag), sg = pick.map(() => env.sign());
  const L = pick.map((m, i) => { const s = i % 2 ? -1 : 1, r = (m + s + 12) % 12, o = [(m - s + 12) % 12, (m + 2 * s + 12) % 12]; return { m, s, r, sg: sg[i], opts: put(o.map(moisOpt), pos[i], { ...moisOpt(r), right: true }) }; });
  return { rows: n, html: lignes(env, L, { k: 3, avail: h, picMax: 128, leadW: 78 }), say: L.map((x, i) => K.signSay(sg[i], `Nous sommes en ${MOIS[x.m]}. Quel mois vient juste ${x.s > 0 ? 'après' : 'avant'} ?`)), key: L.map((x) => MOIS[x.r]), words: [v + L.map((x) => x.m + '' + x.s).join()], noms: L.map((x, i) => `Ligne ${K.SIGNW[sg[i]]} : ${x.opts.map((o) => o.w).join(', ')}.`).join(' ') };
});
const train = (h) => libre((env) => {
  const v = no(env.ctx), hide = [[1, 3, 4, 7, 9, 11], [0, 2, 5, 6, 8, 10], [1, 2, 5, 7, 8, 11], [0, 3, 4, 6, 9, 10], [2, 3, 6, 8, 10, 11]][(v - 1) % 5], sh = K.SV.deranged(6), o = sh[(v * 7) % sh.length].map((i) => hide[i]);
  const wag = (m, i) => { const k = hide.indexOf(m); return cell(k < 0 ? FW.obj('mois', 92, String(m)) : `<span class="vk-cell vk-white" data-dk-box style="width:74px;height:74px"></span>`, `height:120px;padding:3px;border-radius:14px 14px 6px 6px;border-color:${m === 8 ? T.coral : T.teal};border-width:${m === 8 ? 4 : 2}px`); };
  const line = (a) => `<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:7px;width:${W}px">${a.map(wag).join('')}</div>`;
  return { html: `<div data-vk-open="1" style="display:flex;flex-direction:column;gap:16px;width:${W}px"><div style="display:flex;justify-content:flex-start;height:56px;line-height:0">${FW.obj('loco', 104, 'v')}</div>${line([0, 1, 2, 3, 4, 5])}${line([6, 7, 8, 9, 10, 11])}<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;width:${W}px">${o.map((m, i) => cell(num(i + 1) + FW.obj('mois', 118, String(m)), 'height:150px;gap:14px;padding:4px')).join('')}</div></div>`, key: [hide.map((m) => `${MOIS[m]} : étiquette ${o.indexOf(m) + 1}`).join(' ; ')], words: [hide.join() + o.join()], say: [K.cap(MOIS.join(', ')) + '.'], noms: 'Les étiquettes : ' + o.map((m, i) => `${i + 1} ${MOIS[m]}`).join(', ') + '.' };
});
/** the cakes of the six months and the three questions of each copy; every number that is asked for stands there once */
const ANNIV = [[[5, 3, 2, 1, 2, 0], ['plus', 0, 3]], [[4, 5, 1, 3, 3, 0], [4, 1, 'plus']], [[2, 5, 0, 3, 1, 3], [1, 2, 0]], [[1, 4, 5, 2, 0, 2], [0, 'plus', 1]], [[3, 5, 1, 4, 1, 0], [4, 3, 'plus']]];
const anniv = libre((env) => {
  const v = no(env.ctx), rg = Rg(env), start = [0, 6, 3, 8, 1][(v - 1) % 5], M = [0, 1, 2, 3, 4, 5].map((i) => (start + i) % 12), [nums, asks] = ANNIV[(v - 1) % 5], c = rg.shuffle(nums.slice()), pos = K.spots(3, 3, env.ctx, env.tag), sg = [0, 1, 2].map(() => env.sign());
  const R3 = asks.map((a) => (a === 'plus' ? c.indexOf(Math.max(...c)) : c.indexOf(a))), tot = c;
  const L = R3.map((r, i) => ({ sg: sg[i], opts: put(Rg(env, 'z' + i).shuffle([0, 1, 2, 3, 4, 5].filter((q) => q !== r)).slice(0, 2).map((q) => ({ ...moisOpt(M[q]) })), pos[i], { ...moisOpt(M[r]), right: true }) }));
  const top = `<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:7px;width:${W}px">${M.map((m, i) => cell(`<div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:2px;height:226px">${Array.from({ length: c[i] }, () => FW.obj('gateau', 26)).join('')}${FW.obj('mois', 78, String(m))}</div>`, 'height:238px;padding:4px')).join('')}</div>`;
  return { rows: 3, html: top + lignes(env, L, { k: 3, avail: 430, picMax: 116, leadW: 78 }), say: asks.map((a, i) => K.signSay(sg[i], a === 'plus' ? 'Quel mois a le plus d’anniversaires ?' : a === 0 ? 'Quel mois n’a pas d’anniversaire ?' : a === 1 ? 'Quel mois a un seul anniversaire ?' : `Quel mois a ${['deux', 'trois', 'quatre'][a - 2]} anniversaires ?`)), key: R3.map((r) => `${MOIS[M[r]]} (${tot[r]})`), words: [M[0] + c.join()], noms: 'Les wagons : ' + M.map((m) => MOIS[m]).join(', ') + '.' };
});
p('K-091', 'mois', 'Les mois et les anniversaires de la classe',
  ['Quel mois vient juste après ? Et juste avant ? Entoure.', "Le train de l'année : quel mois va dans chaque wagon vide ? Écris son numéro.", "Un gâteau, c'est un anniversaire. Compte les gâteaux et entoure le mois."],
  "L'enfant chante les douze mois dans l'ordre, complète le train de l'année et lit combien d'enfants de la classe fêtent leur anniversaire chaque mois.", "Ranger les mois et lire le train des anniversaires.",
  {
    but: "Dire les douze mois dans l'ordre et lire un tableau des anniversaires.",
    savoir: "Les images des mois sont des aides : la galette pour janvier, le cartable pour septembre, le sapin pour décembre… Remplacez-les par les vôtres.",
    lv: [
      { faire: "Récitez la comptine des mois en marchant autour d'un train dessiné au sol. Lisez la phrase et nommez les trois mois de la ligne ; l'enfant entoure.",
        blocs: [autourDuMois(4, 690)], parler: "En quel mois sommes-nous ? Quel mois vient de finir ?" },
      { faire: "Le train commence en janvier. Le wagon orange, c'est septembre, le mois de la rentrée. L'enfant dit la comptine en montrant les wagons et écrit dans le wagon vide le numéro de la bonne étiquette.",
        blocs: [train(690)], parler: "Après décembre, le train s'arrête-t-il ? Il repart en janvier." },
      { faire: "Voici les anniversaires d'une classe : un gâteau par enfant. L'élève compte et répond. Faites ensuite le train de votre classe : chaque enfant y met son prénom, qu'il fête son anniversaire ou non.",
        blocs: [anniv], parler: "Et chez nous, quel mois a le plus de prénoms ?" },
    ],
  }, { slug: 'months-and-birthdays', exerciseType: 'days-and-months', point: 'K:months-and-birthdays', needs: 'fr-social-6', strand: 'Time and Chronology', skillEn: 'Put the months in order and read a birthday chart', en: ['The Months and Our Class Birthdays', 'Which month comes right after? And right before? Circle.', 'The train of the year: which month goes in the empty car? Write its number.', 'One cake is one birthday. Count the cakes and circle the month.'] });

const FRISE = { rentree: ["la rentrée : le cartable", 'accessories/backpack'], photo: ['la photo de classe', 'o:fr-photo'], feuilles: ["l'automne : les feuilles tombent", 't:marronnier-automne'], galette: ['la galette', 'su/galette-des-rois'], crepes: ['les crêpes', 'o:fr-crepes'], carnaval: ['le carnaval', 's:fr-carnaval'], semis: ['on sème au potager', 'o:sachetgraines'], fraises: ['on cueille les premières fraises', 'fruits/strawberry'], kermesse: ['la fête de fin d’année', 's:fr-kermesse'] };
const fq = (l) => l.map((k) => ({ w: FRISE[k][0], p: FRISE[k][1] }));
const intrus = libre((env) => {
  const v = no(env.ctx), good = ['rentree', 'feuilles', 'galette', 'semis', 'kermesse'], mv = [[4, 1], [0, 3], [3, 0], [4, 2], [2, 4]][(v - 1) % 5], a = good.slice(), [x] = a.splice(mv[0], 1); a.splice(mv[1], 0, x);
  return { rows: 1, html: `<div class="vk-row" data-vk-row="${env.first}" data-vk-need="1" style="display:grid;grid-template-columns:repeat(5,1fr);gap:7px;width:${W}px;flex-shrink:0">${a.map((k, j) => optCell(pic(FRISE[k][1], 114, 114), j, { w: FRISE[k][0], right: k === x }, 'height:150px;padding:4px')).join('')}</div>`, say: ['Voici la frise de Noé, de septembre à juillet : ' + a.map((k) => FRISE[k][0]).join(' ; ') + '. Une image n’est pas à sa place. Laquelle ?'], key: [FRISE[x][0]], words: [v + a.join()] };
});
p('K-092', 'frise', "La frise de notre année : rentrée, galette, carnaval…",
  ["Racontez l'année ensemble. Écris 1, 2, 3, 4 dans l'ordre.", "L'année de la classe : remets les images dans l'ordre, de 1 à 6.", "Une image n'est pas à sa place. Entoure-la. Dessine la frise de ta classe."],
  "L'enfant raconte l'année de la classe, de la rentrée à la fête de fin d'année, remet les grands moments dans l'ordre et prépare la frise de sa propre classe.", "Raconter l'année de la classe dans l'ordre.",
  {
    but: "Se rappeler les moments de l'année et les raconter dans l'ordre, de la rentrée à l'été.",
    savoir: "Chaque classe a ses moments : remplacez ces images par vos photos. La date du carnaval change chaque année ; ici, il vient après la galette et les crêpes.",
    lv: [
      { faire: "Commencez par la rentrée, en septembre, quand il faisait encore chaud. L'enfant cherche ce qui est venu ensuite et écrit de 1 à 4.",
        blocs: [ordre({ cols: 2, h: 690, seqs: [['rentree', 'feuilles', 'galette', 'kermesse'], ['rentree', 'galette', 'semis', 'kermesse'], ['rentree', 'feuilles', 'crepes', 'fraises'], ['rentree', 'feuilles', 'semis', 'kermesse'], ['feuilles', 'galette', 'semis', 'kermesse']].map(fq) })], parler: "Quel moment as-tu préféré ? Lequel attends-tu ?" },
      { faire: "Lisez les six images sans dire l'ordre. L'enfant écrit 1 sous la rentrée, puis il avance dans l'année. Regardez ensuite la vraie frise de la classe pour vérifier.",
        blocs: [ordre({ cols: 2, h: 690, seqs: [['rentree', 'feuilles', 'galette', 'carnaval', 'semis', 'kermesse'], ['rentree', 'feuilles', 'crepes', 'carnaval', 'fraises', 'kermesse'], ['rentree', 'feuilles', 'galette', 'crepes', 'semis', 'kermesse'], ['rentree', 'galette', 'crepes', 'carnaval', 'semis', 'kermesse'], ['rentree', 'feuilles', 'galette', 'carnaval', 'fraises', 'kermesse']].map(fq) })], parler: "Combien de moments y a-t-il avant la galette ?" },
      { faire: "Lisez la frise de Noé de gauche à droite. L'enfant trouve l'image mal placée et dit où il la mettrait. En bas, il dessine quatre moments vécus par sa classe, dans l'ordre.",
        blocs: [intrus, dessin({ labs: ["D'abord", 'Ensuite'], h: 254 }), dessin({ labs: ['Après', 'Enfin'], h: 254 })], parler: "Que mettrons-nous dans la prochaine case de notre frise ?" },
    ],
  }, { slug: 'school-year-frieze', exerciseType: 'calendar', point: 'K:school-year-frieze', needs: 'fr-social-7', strand: 'Time and Chronology', skillEn: 'Tell the school year in order with a picture frieze', en: ['The Frieze of Our School Year', 'Tell the year together. Write 1, 2, 3, 4 in order.', 'The year of the class: put the pictures in order, from 1 to 6.', 'One picture is in the wrong place. Circle it. Draw the frieze of your class.'] });

module.exports = LIST;
