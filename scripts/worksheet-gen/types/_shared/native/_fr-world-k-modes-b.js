/**
 * _fr-world-k-modes-b.js: the French grande section pages of batch fr-world-k, part b (sciences: l'eau et la glace, l'air,
 * les ombres et les aimants, flotter et couler, le jardin, les dangers, les animaux, la nature près de l'école).
 */
'use strict';
const K = require('./_fr-world-k-kit.js');
const { choix, tri, juge, dire, ecoute, ordre, tous, relie, dessin, libre, add, FW, pic, W, T, cell, optCell, num } = K;
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, neu) => LIST.push({ id, mode, title, lv, full, short, spec: { titre: title, ...spec }, ...(neu ? { neu } : {}) });
const no = (ctx) => K.SV.noOf(ctx);
/**
 * A sheet of tests: one row a thing; first the guess, then the result: two rings each (the two answers head the columns).
 * right = the column of the true result, for the key; the page is open, because the child finds it out by trying.
 */
const essai = ({ n, bank, cols, h, leadW = 116, tete = ['o:ico-pense', 'o:ico-essai'], ouvert = false }) => libre((env) => {
  const L = K.deal(bank, n, env.ctx, env.tag), rh = Math.floor((h - 122 - n * 9) / n), cw = Math.floor((W - leadW - 24) / 4), px = Math.min(leadW - 10, rh - 8);
  const ring = '<span class="vk-dot" data-dk-box style="width:36px;height:36px"></span>', head = (q) => cell(pic(q, 50), `width:${2 * cw + 4}px;height:58px;padding:2px;background:${T.tealSoft};border-color:${T.tealSoft}`), sub = cols.map(([, q]) => cell(pic(q, 48), `width:${cw}px;height:54px;padding:2px`)).join('');
  const html = `<div data-vk-open="1" style="display:grid;grid-template-columns:${leadW}px ${cw}px ${cw}px 6px ${cw}px ${cw}px;column-gap:4px;row-gap:9px;width:${W}px;align-items:center"><span></span><div style="grid-column:span 2">${head(tete[0])}</div><span></span><div style="grid-column:span 2">${head(tete[1])}</div><span></span>${sub}<span></span>${sub}${L.map((x) => cell(pic(K.pOf(x.t), px), `height:${rh}px;padding:3px`) + [0, 1].map(() => cell(ring, `height:${rh}px`)).join('') + '<span></span>' + [0, 1].map(() => cell(ring, `height:${rh}px`)).join('')).join('')}</div>`;
  return { html, say: L.map((x) => K.cap(K.wOf(x.t)) + '.'), key: ouvert ? [] : [L.map((x) => `${K.wOf(x.t)} : ${cols[x.c][0]}`).join(' · ')], words: L.map((x) => K.wOf(x.t)) };
});

/* ================================================================ 5. l'eau, la neige et la glace */
const ICE = { soleil: 'le glaçon en plein soleil', ombre: "le glaçon à l'ombre", main: 'le glaçon dans la main', table: 'le glaçon sur la table de la classe', frigo: 'le glaçon au réfrigérateur', congel: 'le glaçon au congélateur', chaude: "le glaçon dans l'eau chaude", froide: "le glaçon dans l'eau froide", radiateur: 'le glaçon près du radiateur', neige: 'le glaçon dans la neige' };
const DEMI = 'après une demi-heure';
add(Object.fromEntries(Object.entries(ICE).map(([k, w]) => ['ice-' + k, [w, 's:g-' + k]])));
const FONTE = [[['le glaçon entier', 1], ['le glaçon plus petit, un peu d’eau', 2], ['un tout petit glaçon, plus d’eau', 3], ["il ne reste que de l'eau", 4]].map(([w, i]) => ({ w, p: 'o:fonte#' + i })), [['le bonhomme de neige', 1], ['il penche et rapetisse', 2], ['un petit tas de neige', 3], ["une flaque, une carotte et deux branches", 4]].map(([w, i]) => ({ w, p: 'o:fontebh#' + i })), [["le glaçon à l'eau et sa fleur dedans", 1], ['la fleur sort un peu', 2], ['la fleur est presque libre', 3], ["la fleur est dans l'eau", 4]].map(([w, i]) => ({ w, p: 'o:fontefl#' + i }))];
p('K-747', 'glacefond', 'Où la glace fond-elle le plus vite ?',
  ['Où le glaçon fond-il le plus vite ? Entoure cette image.', "La glace fond. Remets les images dans l'ordre. Puis essaie toi-même.", 'Où le glaçon fond-il en premier, puis après ? Écris 1, 2, 3, 4.'],
  "L'enfant observe la glace qui fond et devient de l'eau. Il compare plusieurs endroits, prévoit, essaie et découvre que la glace fond plus vite au chaud.", 'Observer où, quand et comment la glace fond.',
  {
    but: "Observer que la glace fond et devient de l'eau, et qu'elle fond plus vite là où il fait chaud.",
    lv: [
      { faire: "Dites les deux endroits de la ligne. L'enfant imagine où il fait le plus chaud et entoure l'image. Essayez ensuite avec deux glaçons pareils : un au soleil, un à l'ombre.",
        blocs: [choix({ n: 4, k: 2, h: 690, picMax: 158, noms: false, bank: [['soleil', 'ombre', 'En plein soleil, ou à l’ombre de l’arbre ?'], ['chaude', 'froide', "Dans l'eau chaude, ou dans l'eau froide ?"], ['main', 'neige', 'Dans la main, ou dans la neige ?'], ['radiateur', 'frigo', 'Près du radiateur, ou au réfrigérateur ?']].concat([['table', 'congel', 'Sur la table de la classe, ou au congélateur ?'], ['soleil', 'frigo', 'En plein soleil, ou au réfrigérateur ?'], ['radiateur', 'neige', 'Près du radiateur, ou dans la neige ?'], ['chaude', 'ombre', "Dans l'eau chaude, ou à l'ombre de l'arbre ?"]]).map(([a, b, say]) => ({ say, r: 'ice-' + a, x: ['ice-' + b] })) })], parler: "Pourquoi la glace fond-elle dans la main ?" },
      { faire: "L'enfant écrit 1, 2, 3, 4 sous les images. Posez ensuite un glaçon pareil dans quatre assiettes, à quatre endroits. À gauche, il colorie ce qu'il pense ; à droite, ce qu'il voit après une demi-heure : fondu, ou pas encore.",
        blocs: [ordre({ cols: 4, h: 200, seqs: FONTE }), essai({ n: 4, h: 476, cols: [['fondu', 'o:fonte#4'], ['pas encore fondu', 'o:fonte#1']], ouvert: true, leadW: 128, bank: ['soleil', 'ombre', 'table', 'frigo', 'radiateur', 'congel', 'neige', 'froide'].map((q) => ({ t: 'ice-' + q, c: 0 })) })], cle: "Pour le tableau, c'est l'essai qui répond : au congélateur, la glace ne fond pas", parler: "Pourquoi faut-il des glaçons de la même taille ?" },
      { faire: "Nommez les quatre endroits. L'enfant écrit 1 là où la glace fond en premier, et 4 là où elle fond en dernier ou pas du tout. Il explique, puis il dessine ce qu'il reste dans l'assiette à la fin.",
        blocs: [ordre({ cols: 2, h: 500, seqs: [['chaude', 'table', 'frigo', 'congel'], ['radiateur', 'table', 'frigo', 'congel'], ['chaude', 'froide', 'frigo', 'congel']].map((s) => s.map((q) => ({ w: ICE[q], p: 's:g-' + q }))) }), dessin({ labs: ["Dans l'assiette, à la fin"], h: 166 })], savoir: "Au congélateur, il fait si froid que la glace ne fond pas.", parler: "Comment refaire un glaçon avec l'eau de l'assiette ?" },
    ],
  });

// the tap and the ice cube stand over the columns, so neither of them is ever a line of the table
const LIQ = ['verreEau', 'flaque', 'riviere', 'pluie', 'mer', 'goutte', 'arrosage'], SOL = ['patinoire', 'stalactite', 'neige', 'givre', 'flocon', 'igloo', 'etangGele'];
add({ dFlaque: ["une flaque d'eau", 'spring/puddle'], dGlace: ['une plaque de glace dure', 'o:flaquegelee'], dGlacons: ['des glaçons durs', 'o:bacglacons#glace'], dBacEau: ["de l'eau dans le bac", 'o:bacglacons#eau'], dFonte: ["de l'eau dans l'assiette", 'o:fonte#4'], dGlacon: ['le glaçon, toujours pareil', 'o:fonte#1'], dBonhomme: ['un bonhomme de neige plus gros', 'winter/snowman'], dFlaqueCarotte: ['une flaque et une carotte', 'o:fontebh#4'], dGouttes: ['des gouttes qui tombent', 'o:gouttes'], dStal: ['une stalactite plus longue', 'winter/icicle'], dSeauEau: ["un seau d'eau", 'o:seaueau'], dSeauGlace: ['un seau de glace dure', 'o:seaugele'] });
p('K-041', 'eausolide', "L'eau autour de moi : liquide ou solide ?",
  ["L'eau coule ou elle est dure ? Colorie le rond.", "Est-ce de l'eau liquide ou de l'eau solide ? Colorie le rond.", "Que va devenir l'eau ? Entoure l'image. Choisis une ligne et dessine l'eau avant et après."],
  "L'enfant cherche l'eau autour de lui et la trie : liquide, elle coule ; solide, elle est dure et garde sa forme. Il prévoit ce qu'elle devient au chaud ou au froid.", "Reconnaître l'eau liquide et l'eau solide.",
  {
    but: "Reconnaître l'eau liquide, qui coule, et l'eau solide : la glace, la neige, le givre.",
    lv: [
      { faire: "Donnez à toucher un glaçon et de l'eau. L'eau liquide coule entre les doigts ; la glace est dure et garde sa forme. Nommez l'image, puis l'enfant colorie un rond.",
        blocs: [tri({ n: 4, h: 690, headH: 150, colPx: 104, leadW: 170, cols: [['liq', 'liquide : elle coule', 'o:robinet'], ['sol', 'solide : elle est dure', 'o:fonte#1']], pools: [['verreEau', 'flaque', 'pluie', 'arrosage'], ['igloo', 'patinoire', 'stalactite', 'etangGele']] })], parler: "Où avez-vous déjà vu de la glace dehors ?" },
      { faire: "Demandez pour chaque image : si je la touche, est-ce que ça coule, ou est-ce dur et froid ? La neige et le givre sont faits de tout petits morceaux de glace. L'enfant colorie un rond.",
        blocs: [tri({ n: 7, h: 690, sizes: [[4, 3], [3, 4]], headH: 104, colPx: 66, cols: [['liq', 'liquide', 'o:robinet'], ['sol', 'solide', 'o:fonte#1']], pools: [LIQ, SOL] })], parler: "La neige tombe comme la pluie. Qu'est-ce qui est différent ?" },
      { faire: "Lisez la phrase. L'enfant imagine ce qui se passe et entoure une image. Il choisit ensuite une ligne : dans le premier cadre, il dessine l'eau de l'image de gauche, avant ; dans le second, ce qu'elle est devenue, après.",
        blocs: [choix({ n: 3, k: 2, h: 470, picMax: 138, leadW: 178, bank: [
          { say: 'Le glaçon reste au soleil. Que devient-il ?', lead: 's:g-soleil', r: 'dFonte', x: ['dGlacon'] }, { say: 'La nuit, il gèle très fort. Que devient la flaque ?', lead: 's:nuitfroide', r: 'dGlace', x: ['dFlaque'] }, { say: "On met le bac d'eau au congélateur. Que devient l'eau ?", lead: 'o:congelo', r: 'dGlacons', x: ['dBacEau'] },
          { say: 'Le soleil brille et il fait doux. Que devient le bonhomme de neige ?', lead: 's:bhsoleil', r: 'dFlaqueCarotte', x: ['dBonhomme'] }, { say: 'Le soleil chauffe le toit. Que devient la stalactite de glace ?', lead: 's:toitsoleil', r: 'dGouttes', x: ['dStal'] }, { say: "Le seau d'eau reste dehors une nuit de grand froid. Que devient l'eau ?", lead: 's:seaunuit', r: 'dSeauGlace', x: ['dSeauEau'] },
        ] }), dessin({ labs: ['Avant', 'Après'], h: 196 })], attention: "On ne marche jamais sur un étang ou une rivière gelés : la glace peut casser.", parler: "Peut-on revenir en arrière ? L'eau devient glace, la glace redevient eau." },
    ],
  }, { slug: 'water-liquid-or-solid', exerciseType: 'science-sort', point: 'K:water-liquid-or-solid', needs: 'fr-science-5', strand: 'Physical Science', skillEn: 'Sort liquid water and solid water: ice, snow and frost', en: ['Water Around Me: Liquid or Solid?', 'Does the water flow or is it hard? Color the ring.', 'Is it liquid water or solid water? Color the ring.', 'What will the water turn into? Circle the picture. Choose a row and draw the water before and after.'] });

const DIS = ['sucre', 'sel', 'sucreMorceaux', 'sucreRoux'], PASDIS = ['sable', 'rizCru', 'semoule', 'lentilles'], COLORE = ['grenadine', 'menthe', 'betteraveJus', 'peinture'];
p('K-045', 'dissout', "Sucre, sel, sable, riz : qu'est-ce qui se dissout ?",
  ["Mélange avec de l'eau. Le vois-tu encore ? Colorie le rond. Dessine les verres.", "Mélange avec de l'eau. Le vois-tu encore ? Colorie le rond.", "Je ne le vois plus, il reste au fond, ou l'eau est colorée ? Colorie le rond."],
  "L'enfant mélange du sucre, du sel, du sable ou du riz avec de l'eau, observe ce qu'il ne voit plus et ce qui reste au fond, et range ses résultats.", "Tester ce qui se dissout dans l'eau et ce qui reste.",
  {
    but: "Découvrir par l'essai que certaines choses se dissolvent dans l'eau : on ne les voit plus, mais elles sont toujours là.",
    attention: "On ne goûte jamais une expérience. Mettez la même quantité d'eau dans chaque verre, une petite cuillère de produit, et remuez aussi longtemps.",
    lv: [
      { faire: "Demandez d'abord : que va-t-il se passer ? L'enfant verse une petite cuillère dans l'eau et remue en comptant jusqu'à vingt. Le premier signe : je ne le vois plus ; le second : je le vois encore. Il dessine les deux verres.",
        blocs: [tri({ n: 2, h: 440, headH: 160, colPx: 118, leadW: 180, cols: [['dis', 'je ne le vois plus', 'o:verreeau#dissous'], ['reste', 'je le vois encore', 'o:verreeau#fond']], pools: [DIS, PASDIS] }), dessin({ labs: ['Le premier verre', 'Le deuxième verre'], h: 226 })], savoir: "Avec du sucre roux, l'eau peut devenir un peu jaune : on ne voit plus les grains, ils sont dissous.", parler: "Où est le sucre maintenant ? Comment le savoir sans goûter ?" },
      { faire: "Quatre verres d'eau pareils, une petite cuillère de chaque produit. L'enfant annonce d'abord ce qu'il pense, puis il mélange, regarde et colorie le rond qui dit le résultat.",
        blocs: [tri({ n: 4, h: 690, headH: 150, colPx: 104, leadW: 150, cols: [['dis', 'je ne le vois plus', 'o:verreeau#dissous'], ['reste', 'je le vois encore', 'o:verreeau#fond']], pools: [DIS, PASDIS] })], savoir: "Avec du sucre roux, l'eau peut devenir un peu jaune : on ne voit plus les grains, ils sont dissous.", parler: "Le morceau de sucre et le sucre en poudre : lequel se dissout le plus vite ?" },
      { faire: "Trois résultats sont possibles : je ne le vois plus ; il reste au fond ; il se mélange et toute l'eau change de couleur. L'enfant prévoit, essaie, puis colorie.",
        blocs: [tri({ n: 5, h: 690, sizes: [[2, 2, 1], [1, 2, 2]], headH: 140, colPx: 92, cols: [['dis', 'je ne le vois plus', 'o:verreeau#dissous'], ['reste', 'il reste au fond', 'o:verreeau#fond'], ['couleur', "l'eau est colorée", 'o:verreeau#couleur']], pools: [DIS.filter((x) => x !== 'sucreRoux'), PASDIS, COLORE] })], attention: "On ne goûte jamais une expérience. Pour l'encre, prenez de l'encre lavable : l'adulte en verse trois gouttes. Le jus de betterave tache aussi.", savoir: "Le sirop, le jus et l'encre sont déjà liquides : ils se mélangent à l'eau.", parler: "Comment retirer le sable de l'eau ? Et le sel, peut-on l'attraper avec une passoire ?" },
    ],
  }, { slug: 'what-dissolves-in-water', exerciseType: 'science-sort', point: 'K:what-dissolves', needs: 'fr-science-6', strand: 'Physical Science', skillEn: 'Test what dissolves in water and what stays at the bottom', en: ['Sugar, Salt, Sand, Rice: What Dissolves?', 'Mix it with water. Can you still see it? Color the ring. Draw the glasses.', 'Mix it with water. Can you still see it? Color the ring.', 'I cannot see it anymore, it stays at the bottom, or the water is colored? Color the ring.'] });

// the line says only what stands beside the ice cube; where the shade falls is seen in the picture
const OMB = [['arbre', 1, "Le glaçon est près de l'arbre.", "à l'ombre de l'arbre"], ['parasol', 1, 'Le glaçon est près du parasol.', "à l'ombre du parasol"], ['carton', 1, 'Le glaçon est près de la boîte en carton.', "à l'ombre de la boîte"], ['maison', 1, 'Le glaçon est près de la petite maison.', "à l'ombre de la maison"], ['arbre-n', 0, "Le glaçon est près de l'arbre.", 'du côté du soleil'], ['parasol-n', 0, 'Le glaçon est près du parasol.', 'du côté du soleil'], ['verre-n', 0, 'Le glaçon est sous un verre retourné.', 'la lumière traverse le verre'], ['grillage-n', 0, 'Le glaçon est près de la grille.', 'la lumière passe par les trous']].map(([q, ok, say, key]) => ({ p: 's:om-' + q, ok: !!ok, say: say + " Regarde le soleil et l'ombre : est-il protégé ?", key }));
add({ abCarton: ['un carton', 'o:cartonboite'], abTissu: ['un tissu épais', 'o:tissu'], abParasol: ['un parasol', 'o:parasol'], abPlanche: ['une planchette en bois', 'o:planchette'], abAlu: ["une feuille d'aluminium", 'o:alu'], abFilm: ['du film alimentaire', 'o:film'], abFeuilles: ['un toit de feuilles', 'o:toitfeuilles'], abVerre: ['un verre retourné', 'o:verreretourne'] });
p('K-704', 'glacon', 'Protéger un glaçon du soleil',
  ["Le glaçon est-il à l'ombre ? Entoure le pouce.", "Essaie quatre abris. Colorie ce que tu penses, puis ce que tu vois.", "Écoute la question. Entoure le numéro de la réponse. Puis dessine ton abri."],
  "L'enfant cherche comment garder un glaçon à l'ombre : il compare des abris en carton, en tissu ou en feuilles, prévoit, essaie et construit le sien.", "Construire un abri qui fait de l'ombre au glaçon.",
  {
    but: "Chercher, essayer et comparer des abris qui font de l'ombre pour que la glace fonde moins vite.",
    lv: [
      { faire: "Montrez le soleil de l'image, puis l'ombre. Lisez la phrase ; l'enfant entoure le pouce levé si le glaçon est à l'ombre, le pouce baissé si le soleil le touche.",
        blocs: [juge({ n: 4, cols: 2, h: 690, bank: OMB })], parler: "Et une heure plus tard, l'ombre sera-t-elle au même endroit ?" },
      { faire: "Posez au soleil cinq glaçons pareils : quatre sous les quatre abris, et un glaçon de plus, sans abri, pour comparer. Avant, l'enfant colorie à gauche ce qu'il pense ; après une demi-heure, à droite, ce qu'il voit : bien gardé, ou presque fondu.",
        blocs: [essai({ n: 4, h: 480, leadW: 124, ouvert: true, cols: [['bien gardé', 'o:fonte#1'], ['presque fondu', 'o:fonte#3']], bank: ['abCarton', 'abTissu', 'abParasol', 'abAlu', 'abFilm', 'abFeuilles', 'abVerre', 'abPlanche'].map((t) => ({ t, c: 0 })) }), dessin({ labs: ["Le meilleur abri"], h: 188 })], cle: "C'est l'essai qui répond. Le film et le verre laissent passer la lumière : ils protègent mal", parler: "Pourquoi garde-t-on un glaçon sans abri ?" },
      { faire: "Lisez la question et les trois réponses, une par doigt. L'enfant entoure le numéro. Il dessine ensuite son abri, le construit et l'essaie.",
        blocs: [ecoute({ n: 3, k: 3, h: 400, leadW: 140, bank: [
          { q: 'Malo compare deux abris. Quels glaçons prend-il ?', r: 'deux glaçons de la même taille', x: ['un gros et un petit', 'un glaçon et un caillou'], lead: 'o:fonte#1' }, { q: "Pourquoi le toit en carton protège-t-il bien ?", r: "il ne laisse pas passer la lumière du soleil", x: ['il est joli', 'il est froid comme la neige'], lead: 's:om-carton' },
          { q: "Pourquoi le verre transparent protège-t-il mal ?", r: 'la lumière passe à travers', x: ['il est trop lourd', 'il est trop petit pour le soleil'], lead: 's:om-verre-n' }, { q: "L'ombre a bougé. Que fait-on ?", r: "on déplace l'abri ou le glaçon", x: ['on éteint le soleil', 'on attend sans rien faire'], lead: 's:om-parasol-n' },
          { q: 'Quand regarde-t-on les deux glaçons ?', r: 'au même moment', x: ["l'un le matin, l'autre le lendemain", 'jamais'], lead: 'o:sablier#h' }, { q: "Où peut-on trouver de l'ombre dans la cour ?", r: "derrière un mur ou sous un arbre", x: ['au milieu de la cour', "sur la ligne d'arrivée de la course"], lead: 's:coursoleil' },
        ] }), dessin({ labs: ['Mon plan', 'Mon abri construit'], h: 262 })], parler: "Et nous, comment nous protégeons-nous du soleil ? Un chapeau, l'ombre, de la crème…" },
    ],
  });

/* ================================================================ 6. l'air, les ombres et les aimants */
const VENTW = { drapeau: ['le drapeau pend', 'le drapeau bouge un peu', 'le drapeau claque, tout droit'], ruban: ['le ruban pend', 'le ruban se soulève', 'le ruban file à l’horizontale'], arbre: ['les branches ne bougent pas', 'les petites branches bougent', "l'arbre plie"], linge: ['le linge pend', 'le linge se balance', 'le linge vole'], fumee: ['la fumée monte tout droit', 'la fumée penche', 'la fumée part sur le côté'], manche: ['la manche à air pend', 'la manche à air se lève un peu', 'la manche à air est bien droite'] };
for (const [k, a] of Object.entries(VENTW)) add(Object.fromEntries(a.map((w, i) => [`v-${k}-${i}`, [w, `o:vent#${k}.${i}`]])));
// the adult names only the thing: « un peu » and « pend » are what the child has to see
const VENTN = { drapeau: 'Le drapeau.', ruban: 'Le ruban.', arbre: "L'arbre.", linge: 'Le linge.', fumee: 'La fumée.', manche: 'La manche à air.' };
const vent = (i, l = Object.keys(VENTW)) => l.map((k) => ({ t: `v-${k}-${i}`, say: VENTN[k] }));
p('K-688', 'vent', "Le vent, c'est de l'air qui bouge",
  ["Y a-t-il du vent ? Colorie le rond.", 'Pas de vent, un peu ou beaucoup de vent ? Colorie le rond.', 'Écoute. Entoure le pouce. Puis note le vent de chaque jour.'],
  "L'enfant observe ce que le vent fait bouger, un ruban, un drapeau, le linge, et reconnaît s'il n'y en a pas, un peu ou beaucoup. Il tient un carnet du vent.", 'Observer le vent grâce à ce qu’il fait bouger.',
  {
    but: "Comprendre que le vent est de l'air qui bouge : on ne le voit pas, mais on voit ce qu'il fait.",
    lv: [
      { faire: "Sortez avec un ruban attaché à un bâton. Nommez ensuite la chose de l'image, sans dire ce qu'elle fait : l'enfant le voit, il le dit et colorie un rond.",
        blocs: [tri({ n: 5, h: 690, headH: 140, colPx: 96, leadW: 130, cols: [['non', 'pas de vent', 'o:ico-vent#0'], ['oui', 'du vent', 'o:ico-vent#2']], pools: [vent(0), vent(2)] })], parler: "Comment sentez-vous le vent, les yeux fermés ?" },
      { faire: "Nommez seulement la chose. L'enfant regarde si elle pend, si elle bouge un peu ou si elle part tout droit sur le côté, puis il colorie un rond.",
        blocs: [tri({ n: 6, h: 690, headH: 124, colPx: 80, cols: [['zero', 'pas de vent', 'o:ico-vent#0'], ['peu', 'un peu', 'o:ico-vent#1'], ['fort', 'beaucoup', 'o:ico-vent#2']], pools: [vent(0), vent(1), vent(2)] })], parler: 'Quand il y a beaucoup de vent, que faut-il éviter ? Se mettre sous les grands arbres…' },
      { faire: "Lisez la phrase et demandez : « Est-ce vrai ? » L'enfant entoure le pouce. Le tableau dure une semaine d'école : chaque jour, au même moment, la classe regarde son ruban et l'enfant colorie un seul rond.",
        blocs: [dire({ n: 3, h: 290, bank: [{ t: "« Le vent, c'est de l'air qui bouge. » Est-ce vrai ?", ok: true }, { t: '« Le vent peut faire avancer un bateau à voile. » Est-ce vrai ?', ok: true }, { t: "« Quand je souffle, je fais bouger l'air. » Est-ce vrai ?", ok: true }, { t: "« Quand rien ne bouge, il n'y a plus d'air du tout. » Est-ce vrai ?", ok: false }, { t: "« Le vent a une couleur : on le voit passer. » Est-ce vrai ?", ok: false }, { t: '« Le vent souffle toujours aussi fort. » Est-ce vrai ?', ok: false }] }),
          libre(() => { const J = ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.'], c = 'height:78px;padding:3px'; return { html: `<div data-vk-open="1" style="display:grid;grid-template-columns:120px repeat(5,1fr);gap:8px;width:${W}px">${cell('', 'height:40px;border-color:transparent;background:transparent')}${J.map((j) => cell(K.label(j), `height:40px;background:${T.tealSoft};border-color:${T.tealSoft}`)).join('')}${[2, 1, 0].map((i) => cell(pic('o:ico-vent#' + i, 70), c) + J.map(() => cell('<span class="vk-dot" data-dk-box style="width:44px;height:44px"></span>', c)).join('')).join('')}</div>` }; })], parler: "Quel jour a eu le plus de vent ? Quel temps faisait-il ?" },
    ],
  });

const AIRW = { sac: ['le sac est plat', 'le sac est plein d’air'], baudruche: ['le ballon est mou', 'le ballon est gonflé'], bouee: ['la bouée est plate', 'la bouée est gonflée'], matelas: ['le matelas est plat', 'le matelas est gonflé'], pneu: ['le pneu est à plat', 'le pneu est gonflé'], football: ['le ballon est dégonflé', 'le ballon est bien rond'] };
for (const [k, a] of Object.entries(AIRW)) add(Object.fromEntries(a.map((w, i) => [`air-${k}-${i}`, [w, `o:air#${k}.${i}`]])));
add(Object.fromEntries([['sacsecoue', 'le sac se gonfle'], ['bulles', "des bulles montent dans l'eau"], ['file', 'le ballon file dans la pièce'], ['sec', 'le papier reste sec'], ['vole', "la plume s'envole"], ['moulin', 'le moulin tourne'], ['sacplat', 'le sac reste plat'], ['sansbulle', "l'eau ne bouge pas"], ['tombe', 'le ballon tombe tout droit, gonflé'], ['mouille', 'le papier est tout mouillé'], ['reste', 'la plume ne bouge pas'], ['arret', 'le moulin est arrêté']].map(([k, w]) => ['ex-' + k, [w, 'o:exp-' + k]])));
p('K-051', 'air', "L'air est là : le sac, la paille, le ballon",
  ["Où a-t-on enfermé de l'air ? Entoure l'image.", "Fais l'expérience. Que s'est-il passé ? Entoure l'image.", "Écoute. Entoure le pouce. Dessine l'air avec des petits points."],
  "L'enfant fait de petites expériences avec un sac, une paille et un ballon. Il ne voit pas l'air, mais il voit ce qu'il fait : il gonfle, il fait des bulles, il pousse.", "Découvrir que l'air existe même si on ne le voit pas.",
  {
    sans: ['boll'],
    but: "Découvrir que l'air est partout : on ne le voit pas, mais on le sent et on voit ce qu'il fait.",
    attention: "Un sac ne se met jamais sur la tête ni devant la bouche. L'adulte gonfle le ballon de baudruche et ramasse les morceaux : un petit enfant peut s'étouffer avec. Avec la paille, on souffle, on n'aspire pas.",
    lv: [
      { faire: "Ouvrez un sac, avancez dans la classe et fermez-le vite : il est gonflé ! Appuyez dessus : l'air résiste. L'enfant compare les deux images et entoure celle où l'air est enfermé.",
        blocs: [choix({ n: 3, k: 2, h: 690, picMax: 190, bank: Object.keys(AIRW).map((k) => ({ say: { sac: 'Deux sacs.', baudruche: 'Deux ballons de baudruche.', bouee: 'Deux bouées.', matelas: 'Deux matelas de plage.', pneu: 'Deux pneus de voiture.', football: 'Deux ballons de football.' }[k] + ` Dans ${/bouee/.test(k) ? 'laquelle' : 'lequel'} y a-t-il beaucoup d'air ?`, r: `air-${k}-1`, x: [`air-${k}-0`] })) })], parler: "Et maintenant, dans la classe, y a-t-il de l'air ? Agitez une feuille devant votre visage." },
      { faire: "Faites d'abord chaque expérience pour de vrai. Lisez la phrase, montrez l'image de gauche, puis l'enfant entoure ce qui s'est passé.",
        blocs: [choix({ n: 3, k: 2, h: 690, picMax: 176, leadW: 210, bank: [
          { say: "Karim ouvre le sac, court et le ferme vite.", lead: 's:x-sac#5', r: 'ex-sacsecoue', x: ['ex-sacplat'] }, { say: "Inès souffle dans la paille, dans l'eau.", lead: 's:x-paille#1', r: 'ex-bulles', x: ['ex-sansbulle'] }, { say: "La maîtresse lâche le ballon gonflé, sans le nouer.", lead: 's:x-ballon', r: 'ex-file', x: ['ex-tombe'] },
          { say: "On colle un papier au fond du verre. On retourne le verre et on l'enfonce tout droit dans l'eau.", lead: 'o:exp-verre', r: 'ex-sec', x: ['ex-mouille'] }, { say: 'Malo souffle sur la plume.', lead: 's:x-plume#7', r: 'ex-vole', x: ['ex-reste'] }, { say: 'Awa court avec son moulin.', lead: 's:x-moulin#3', r: 'ex-moulin', x: ['ex-arret'] },
        ] })], savoir: "Le papier reste sec parce que le verre est plein d'air : l'eau n'a pas la place d'entrer.", parler: "Qu'est-ce qui a poussé le ballon ?" },
      { faire: "Lisez la phrase et demandez : « Est-ce vrai ? » L'enfant entoure le pouce. Il dessine ensuite un sac gonflé et une paille dans l'eau, et montre par de petits points où est l'air.",
        blocs: [dire({ n: 4, h: 390, bank: [{ t: "« Il y a de l'air dans un verre vide. » Est-ce vrai ?", ok: true }, { t: "« Les bulles sont pleines d'air. » Est-ce vrai ?", ok: true }, { t: "« Il y a de l'air dans les pneus du vélo. » Est-ce vrai ?", ok: true }, { t: "« Je sens l'air quand j'agite un papier. » Est-ce vrai ?", ok: true }, { t: "« Il n'y a de l'air que dehors. » Est-ce vrai ?", ok: false }, { t: "« Le sac gonflé est vide : il n'y a rien dedans. » Est-ce vrai ?", ok: false }, { t: "« On peut attraper l'air avec une pince. » Est-ce vrai ?", ok: false }, { t: "« Si je ne vois pas l'air, c'est qu'il n'y en a pas. » Est-ce vrai ?", ok: false }] }), dessin({ labs: ['Le sac gonflé', "La paille dans l'eau"], h: 276 })], parler: "Où est l'air dans la classe ? Partout !" },
    ],
  }, { slug: 'air-is-there', exerciseType: 'science-match', point: 'K:air-is-there', needs: 'fr-science-7', strand: 'Physical Science', skillEn: 'Discover air with a bag, a straw and a balloon', en: ['Air Is There: the Bag, the Straw, the Balloon', 'Where has air been trapped? Circle the picture.', 'Do the experiment. What happened? Circle the picture.', 'Listen. Circle the thumb. Draw the air with little dots.'] });

const SIL = ['ciseaux', 'parapluie', 'arrosoir', 'cle', 'velo', 'lapin', 'canard', 'ours', 'tasse', 'main', 'chat', 'poule'];
add({ canard: ['un canard', 'farm animals/duck'], main: ['une main', 'body parts/hand'] });
const DEL = { ciseaux: 'des ciseaux', parapluie: 'du parapluie', arrosoir: "de l'arrosoir", cle: 'de la clé', velo: 'du vélo', lapin: 'du lapin', canard: 'du canard', ours: "de l'ours", tasse: 'de la tasse', main: 'de la main', chat: 'du chat', poule: 'de la poule' };
add(Object.fromEntries(SIL.map((k) => ['omb-' + k, [`l'ombre ${DEL[k]}`, 'o:silhouette#' + k]])));
p('K-967', 'ombres', "Jeux d'ombres avec une lampe de poche",
  ["Où est son ombre ? Entoure-la.", "La lampe éclaire. L'ombre est-elle du bon côté ? Entoure le pouce.", "La lampe est-elle près ou loin ? Entoure la bonne ombre. Dessine une ombre."],
  "L'enfant joue avec une lampe de poche : il retrouve l'ombre d'un objet, découvre qu'elle est du côté opposé à la lampe et qu'elle change de taille.", "Jouer avec la lumière et comprendre les ombres.",
  {
    but: "Découvrir qu'il faut une lumière et un objet pour faire une ombre, et que l'ombre est du côté opposé à la lumière.",
    attention: "On n'éclaire jamais les yeux, et on ne regarde jamais le soleil.",
    lv: [
      { faire: "Faites le noir et jouez d'abord avec une lampe de poche. Nommez l'objet de gauche : l'enfant cherche l'ombre qui a la même forme.",
        blocs: [choix({ n: 4, k: 3, h: 690, picMax: 134, leadW: 150, noms: false, bank: SIL.map((k, i) => ({ say: K.cap(K.wOf(k)) + (/^des /.test(K.wOf(k)) ? ' : où est leur ombre ?' : ' : où est son ombre ?'), lead: K.pOf(k), r: 'omb-' + k, x: SIL.filter((z) => z !== k).map((z) => 'omb-' + z) })) })], parler: "Une ombre a-t-elle des yeux ? Des couleurs ?" },
      { faire: "Montrez la lampe sur l'image, puis suivez la lumière avec le doigt. L'enfant entoure le pouce levé si l'ombre est du côté opposé à la lampe.",
        blocs: [juge({ n: 4, cols: 2, h: 690, bank: ['ours', 'canard', 'lapin'].flatMap((t) => ['g', 'd'].flatMap((s) => ['ok', 'non'].map((q) => ({ p: `s:lampe-${t}-${s}-${q}`, ok: q === 'ok', say: `La lampe est à ${s === 'g' ? 'gauche' : 'droite'}. L'ombre ${DEL[t]} est-elle bien placée ?` })))) })], parler: "Où faut-il mettre la lampe pour que l'ombre passe de l'autre côté ?" },
      { faire: "Essayez : on approche la lampe de l'objet, l'ombre grandit ; on l'éloigne, elle rapetisse. Montrez la lampe et l'objet à gauche ; l'enfant entoure l'ombre qui va avec.",
        blocs: [choix({ n: 3, k: 2, h: 470, picMax: 138, leadW: 206, noms: false, bank: ['ours', 'canard', 'lapin'].flatMap((t, i) => ['pres', 'loin'].map((d) => ({ g: d, say: d === 'pres' ? 'La lampe est tout près. Comment est l’ombre ?' : 'La lampe est loin. Comment est l’ombre ?', lead: `s:dist-${t}-${d}`, r: [d === 'pres' ? 'une grande ombre' : 'une petite ombre', `o:mur-ombre#${t}.${d === 'pres' ? 'grande' : 'petite'}.${d[0]}`], x: [[d === 'pres' ? 'une petite ombre' : 'une grande ombre', `o:mur-ombre#${t}.${d === 'pres' ? 'petite' : 'grande'}.${d[0]}`]] }))) }), dessin({ labs: ['Un objet, une lampe, une ombre'], h: 196 })], parler: "Avec vos mains, quel animal pouvez-vous faire en ombre ?" },
    ],
  });

const VOIT = ['fenetre', 'verreEau', 'bocal', 'film', 'bouteilleEau', 'lunettes', 'loupe', 'verreVide'], CACHE = ['livre', 'assiette', 'carton', 'cuillereBois', 'porte', 'casserole', 'planche', 'coussin'], MAL = ['calque', 'verreDepoli', 'sulfurise', 'sachetBlanc'];
// a full glass, a bottle of water and a magnifying glass turn or bend the picture behind them: never where « je vois mal » is a column
const VOITBIEN = ['fenetre', 'bocal', 'film', 'lunettes', 'verreVide'], CACHECHAT = ['livre', 'assiette', 'carton', 'casserole', 'planche'];
p('K-054', 'transparent', 'Je vois à travers ? Transparent ou opaque',
  ["Mets l'objet devant le chat. Le vois-tu encore ? Colorie le rond.", 'Vois-tu à travers ? Colorie le rond.', 'Je vois bien, je vois mal ou je ne vois rien ? Colorie. Puis choisis la matière pour la cabane.'],
  "L'enfant place des objets devant une image et regarde s'il la voit encore. Il range ce qui est transparent et ce qui est opaque, puis choisit la bonne matière.", 'Trier ce qui est transparent et ce qui est opaque.',
  {
    but: "Trier des matières selon que l'on voit à travers ou non : transparent, opaque.",
    attention: "Le verre peut casser : l'adulte tient les objets en verre. On ne joue pas avec les sachets ni avec le film : jamais sur le visage.",
    lv: [
      { faire: "Posez l'image d'un chat contre le mur et placez chaque objet devant. L'enfant dit s'il voit encore le chat, puis il colorie le rond.",
        blocs: [tri({ n: 4, h: 690, headH: 160, colPx: 114, leadW: 150, cols: [['oui', 'je vois le chat', 'o:chatderriere#oui'], ['non', 'je ne le vois plus', 'o:chatderriere#non']], pools: [VOIT.slice(0, 5), CACHECHAT] })], parler: "Pourquoi les vitres de la classe sont-elles transparentes ? Et la porte des toilettes ?" },
      { faire: "Prévoyez d'abord, essayez ensuite. Donnez les mots : transparent, je vois bien à travers ; opaque, je ne vois rien. L'enfant colorie un rond par ligne.",
        blocs: [tri({ n: 7, h: 690, sizes: [[4, 3], [3, 4]], headH: 118, colPx: 78, cols: [['oui', 'transparent', 'o:chatderriere#oui'], ['non', 'opaque', 'o:chatderriere#non']], pools: [VOIT, CACHE] })], parler: "Un objet opaque fait-il de l'ombre ? Essayez avec une lampe." },
      { faire: "La colonne du milieu est pour ce qui laisse passer la lumière, mais on voit flou. L'enfant colorie. Il choisit ensuite, en bas, la matière qu'il faut pour la fenêtre ou pour la porte de la cabane : lisez la question.",
        blocs: [tri({ n: 5, h: 510, sizes: [[2, 1, 2], [2, 2, 1]], headH: 108, colPx: 68, cols: [['oui', 'je vois bien', 'o:chatderriere#oui'], ['mal', 'je vois mal', 'o:chatderriere#mal'], ['non', 'je ne vois rien', 'o:chatderriere#non']], pools: [VOITBIEN, MAL, CACHE] }), choix({ n: 1, k: 3, h: 150, picMax: 122, leadW: 150, noms: false, bank: [{ say: 'Pour voir les oiseaux par la fenêtre de la cabane : quelle matière choisis-tu ?', lead: 'o:cabane#fenetre', r: ['une vitre en plastique transparent', 'o:mat#transp'], x: [['du carton', 'o:mat#carton'], ['du papier de cuisson', 'o:mat#cuisson'], ['du bois', 'o:mat#bois']] }, { say: 'Pour se cacher dans la cabane sans être vu : quelle matière choisis-tu pour la porte ?', lead: 'o:cabane#porte', r: ['du bois', 'o:mat#bois'], x: [['une vitre en plastique transparent', 'o:mat#transp'], ['du film alimentaire', 'o:mat#film']] }] })], savoir: 'Quand on voit mal à travers, on dit « translucide ». Ce mot est pour les adultes et les curieux.', parler: "Où voudriez-vous voir à travers ? Où ne le voudriez-vous pas ?" },
    ],
  }, { slug: 'see-through-or-not', exerciseType: 'science-sort', point: 'K:see-through-or-not', needs: 'fr-science-8', strand: 'Physical Science', skillEn: 'Sort materials you can see through and materials you cannot', en: ['Can I See Through It? Transparent or Opaque', 'Hold the thing in front of the cat. Can you still see it? Color the ring.', 'Can you see through it? Color the ring.', 'I see well, I see badly or I see nothing? Color. Then choose the material for the hut.'] });

const AIM = ['trombone', 'clouFer', 'cleFer', 'vis', 'ecrou', 'aiguille', 'billeAcier'], PASAIM = ['crayon', 'gomme', 'reglePlastique', 'papier', 'cubeBois', 'bouchon', 'plume', 'caillou'], METALNON = ['bouleAlu', 'alu'];
add({ canette: ["une canette en aluminium", 'o:canette'], pinceDessin: ['une pince à dessin en acier', 'o:pincedessin'] });
p('K-897', 'aimant', "Attiré par l'aimant ou non ?",
  ["L'aimant l'attire-t-il ? Colorie le rond.", "Qu'en penses-tu ? Colorie. Essaie avec l'aimant et colorie encore.", "L'aimant pêche une seule chose. Laquelle ? Entoure-la."],
  "L'enfant essaie un aimant sur des objets de la classe : il attire le clou, le trombone et la vis en fer, mais pas le bois, le plastique, ni l'aluminium.", "Tester ce que l'aimant attire et ce qu'il n'attire pas.",
  {
    but: "Découvrir qu'un aimant attire des objets en fer ou en acier, et pas tous les métaux.",
    attention: "Utilisez un gros aimant. Les tout petits aimants sont très dangereux si on les avale. On garde l'aimant loin des écrans et des cartes. Les clous, les vis et les aiguilles : avec l'adulte seulement.",
    lv: [
      { faire: "L'enfant approche l'aimant de chaque vrai objet : est-il attiré, colle-t-il à l'aimant ? Il colorie ensuite le rond.",
        blocs: [tri({ n: 6, h: 690, headH: 134, colPx: 92, cols: [['oui', "attiré par l'aimant", 'o:aimant#oui'], ['non', 'pas attiré', 'o:aimant#non']], pools: [AIM, PASAIM] })], parler: "Qu'ont en commun les objets attirés ?" },
      { faire: "D'abord, l'enfant colorie à gauche ce qu'il pense. Puis il essaie avec l'aimant et colorie à droite ce qu'il voit. S'il change d'avis, bravo : c'est ainsi que l'on apprend.",
        blocs: [essai({ n: 6, h: 690, cols: [['attiré', 'o:aimant#oui'], ['pas attiré', 'o:aimant#non']], bank: AIM.map((t) => ({ t, c: 0 })).concat(['bouleAlu', 'crayon', 'reglePlastique', 'cubeBois', 'bouchon', 'papier'].map((t) => ({ t, c: 1 }))) })], savoir: "Les clés brillantes sont souvent en laiton : l'aimant ne les attire pas. Certaines cuillères en inox non plus. C'est l'essai qui décide.", parler: "Tous les métaux sont-ils attirés ? Essayez avec l'aluminium, puis avec deux canettes : certaines sont en acier." },
      { faire: "Dites les quatre objets de la ligne. L'aimant de la canne à pêche n'attrape que ce qui est en fer ou en acier. L'enfant entoure le seul objet pêché, puis il vérifie.",
        blocs: [choix({ n: 4, k: 4, h: 540, picMax: 112, free: true, bank: [
          { say: 'Tout est tombé dans le sable. Que pêche l’aimant ?', r: 'cleFer', x: ['bouchon', 'plume', 'bouleAlu'] }, { say: "Tout est tombé dans l'eau. Que pêche l'aimant ?", r: 'trombone', x: ['caillou', 'gomme', 'plume'] }, { say: 'Trois choses brillent. Laquelle est attirée ?', r: 'billeAcier', x: ['alu', 'bouleAlu', 'papier'] }, { say: 'La trousse est renversée. Que pêche l’aimant ?', r: 'aiguille', x: ['crayon', 'gomme', 'reglePlastique'] },
          { say: "Dans la boîte à outils : que pêche l'aimant ?", r: 'clouFer', x: ['cubeBois', 'laine', 'alu'] }, { say: "Sous l'établi : que pêche l'aimant ?", r: 'vis', x: ['plancheBois', 'bouchon', 'papier'] }, { say: 'Dans le bac à trésors : que pêche l’aimant ?', r: 'ecrou', x: ['perleBois', 'plume', 'cubeBois'] }, { say: 'Sous le tapis : que pêche l’aimant ?', r: 'pinceDessin', x: ['boutons', 'coton', 'cubeBois'] },
        ] }), dessin({ labs: ['Mon trésor pêché'], h: 128 })], parler: "L'aimant attire-t-il encore le trombone à travers une feuille de papier ? Essayez." },
    ],
  });

const IMP = ['sacPlastique', 'alu', 'toileCiree', 'impermeable', 'bottes'], PASSE = ['essuieTout', 'buvard', 'mouchoir', 'serviette', 'tshirt', 'chaussette']; // no cardboard, no wool: three drops may stand on them for minutes
p('K-055', 'impermeable', "Imperméable ou non ? Un manteau pour l'ours",
  ["Verse trois gouttes. L'eau reste-t-elle dessus ? Colorie le rond.", "L'eau reste dessus ou elle passe ? Colorie. Puis habille l'ours.", "De quelle matière a-t-on besoin ? Entoure-la. Puis dessine l'ours sous la pluie, bien au sec."],
  "L'enfant verse trois gouttes d'eau sur plusieurs matières : l'eau reste dessus ou elle passe. Il choisit ensuite la bonne matière pour chaque besoin.", "Trouver les matières qui ne laissent pas passer l'eau.",
  {
    but: "Tester des matières et comprendre que la bonne matière dépend de ce que l'on veut faire.",
    lv: [
      { faire: "Avec une pipette ou une paille, l'enfant verse trois gouttes sur chaque matière, toujours trois : ainsi, on compare de la même façon. L'eau reste-t-elle en boule, ou la matière est-elle mouillée ?",
        blocs: [tri({ n: 4, h: 690, headH: 160, colPx: 114, leadW: 150, cols: [['oui', "l'eau reste dessus", 'o:gouttesur#oui'], ['non', "l'eau passe", 'o:gouttesur#non']], pools: [['sacPlastique', 'alu', 'toileCiree', 'impermeable'], ['essuieTout', 'buvard', 'mouchoir', 'serviette']] })], savoir: "Si une goutte reste un moment en boule sur un tissu, on appuie avec le doigt et on regarde l'envers.", parler: "Touchez l'envers : est-il mouillé ?" },
      { faire: "Même essai avec cinq matières. Dites le mot : imperméable, l'eau ne passe pas. En bas, il pleut : l'enfant choisit ce qui gardera l'ours au sec.",
        blocs: [tri({ n: 5, h: 520, headH: 112, colPx: 72, cols: [['oui', 'imperméable', 'o:gouttesur#oui'], ['non', "l'eau passe", 'o:gouttesur#non']], sizes: [[2, 3], [2, 3]], pools: [['sacPlastique', 'alu', 'toileCiree', 'bouteilleEau'], PASSE] }), choix({ n: 1, k: 3, h: 146, picMax: 122, leadW: 150, noms: false, bank: [{ say: "Il pleut. Quel vêtement garde l'ours au sec ?", lead: 'o:ourspluie#1', r: 'impermeable', x: ['gilet', 'robeCoton'] }, { say: "Il pleut. Que met l'ours à ses pieds pour les garder au sec ?", lead: 'o:ourspluie#1~2', r: 'bottes', x: ['pantoufles', 'sandales'] }] })], parler: "De quoi votre manteau de pluie est-il fait ? Et vos bottes ?" },
      { faire: "Lisez le besoin. L'enfant pense à l'essai des gouttes : faut-il une matière qui arrête l'eau, ou une matière qui la boit ? Il entoure l'image. En bas, il dessine l'ours sous la pluie, avec tout ce qui le garde au sec.",
        blocs: [choix({ n: 4, k: 3, h: 530, picMax: 122, bank: [
          { say: "L'eau est renversée sur la table. Que prend-on pour l'essuyer ?", r: 'essuieTout', x: ['alu', 'sacPlastique', 'reglePlastique'] }, { say: 'La cabane a besoin d’un toit pour la pluie.', r: 'toileCiree', x: ['mouchoir', 'coton', 'papier'] }, { say: 'Le goûter doit rester au sec dans le sac mouillé.', r: 'sacPlastique', x: ['cartonPlat', 'chaussette', 'laine'] }, { say: 'Karim s’est lavé les mains. Il veut les sécher.', r: 'serviette', x: ['toileCiree', 'bottes', 'canette'] },
          { say: 'Jeanne marche dans les flaques.', r: 'bottes', x: ['pantoufles', 'sandales', 'chaussette'] }, { say: 'Il faut couvrir le vélo qui dort dehors.', r: 'bache', x: ['pull', 'essuieTout', 'cartonPlat'] }, { say: 'Un enfant s’est mouillé la joue. On la sèche tout doucement.', r: 'mouchoir', x: ['alu', 'planche', 'film'] }, { say: 'Maman couvre le saladier pour que la salade ne sèche pas.', r: 'film', x: ['laine', 'plume', 'tshirt'] },
        ] }), dessin({ labs: ["L'ours sous la pluie, bien au sec"], h: 136 })], savoir: "Un torchon imperméable n'essuierait rien ; un manteau en essuie-tout nous laisserait trempés.", parler: "Un parapluie en papier : bonne idée ou drôle d'idée ?" },
    ],
  }, { slug: 'keeps-water-out', exerciseType: 'science-sort', point: 'K:keeps-water-out', needs: 'fr-science-9', strand: 'Physical Science', skillEn: 'Test which materials keep water out', en: ['Waterproof or Not? A Rain Coat for the Bear', 'Pour three drops. Does the water stay on top? Color the ring.', 'Does the water stay on top or go through? Color. Then dress the bear.', 'Which material do we need? Circle it. Then draw the bear in the rain, nice and dry.'] });
add({ gilet: ['un gilet en laine', 'clothing/cardigan'], robeCoton: ['un pyjama en coton', 'clothing/pajamas'], bache: ['une bâche en plastique', 'o:bache'] });

/* ================================================================ 7. flotte ou coule ? */
const FLOTTE = ['baton', 'cubeBois', 'plancheBois', 'perleBois', 'bouchon', 'rondLiege', 'cuillereBois'], COULE = ['cleFer', 'ecrou', 'clouFer', 'cuillereFer', 'billeAcier', 'vis'];
const BOIS = ['baton', 'cubeBois', 'plancheBois', 'perleBois', 'cuillereBois', 'branche'], META = ['cleFer', 'ecrou', 'clouFer', 'cuillereFer', 'billeAcier', 'vis'];
add({ branche: ["une branche de l'arbre", 'o:branche'], grpBois: ['tout en bois', 'o:trio#bois'], grpMetal: ['tout en métal', 'o:trio#metal'], grpLiege: ['tout en liège', 'o:trio#liege'], bouchonPlat: ['un petit bouchon rond en liège', 'o:bouchon'], planchette2: ['un dessous-de-plat en liège', 'o:dessousliege'] });
const COLF = [['flotte', 'il flotte', 'o:bac#flotte', 'flotte'], ['coule', 'il coule', 'o:bac#coule', 'coule']];
p('K-056', 'matiere', 'Bois ou métal : ça flotte ou ça coule ?',
  ["Mets l'objet dans l'eau. Il flotte ou il coule ? Colorie le rond.", "De quoi est-il fait ? Essaie dans l'eau et colorie le rond.", "Avec quel groupe va l'objet ? Relie. Puis écoute et entoure le pouce."],
  "L'enfant teste dans l'eau des objets pleins en bois, en métal et en liège, voit que la même matière donne le même résultat, puis prévoit pour un nouvel objet.", 'Prévoir ce qui flotte grâce à la matière.',
  {
    but: "Découvrir que des objets pleins faits de la même matière se comportent de la même façon dans l'eau.",
    attention: "Un adulte reste à côté du bac d'eau. N'utilisez que des objets pleins : une boîte ou un bateau creux en métal peut flotter, c'est la leçon du bateau.",
    lv: [
      { faire: "Donnez les vrais objets. L'enfant les touche, dit « c'est du bois » ou « c'est du métal », puis les pose doucement dans l'eau et colorie le rond.",
        blocs: [tri({ n: 4, h: 690, headH: 170, colPx: 122, leadW: 150, cols: COLF, pools: [['baton', 'cubeBois', 'plancheBois', 'perleBois'], ['cleFer', 'ecrou', 'clouFer', 'cuillereFer']] })], parler: "Regardez ce qui flotte : de quoi est-ce fait ?" },
      { faire: "Avant chaque essai, demandez : de quoi est-il fait, et que va-t-il faire ? L'enfant essaie, puis colorie. À la fin, il regarde tous les objets en bois, puis tous les objets en métal : que remarque-t-il ?",
        blocs: [tri({ n: 6, h: 690, headH: 130, colPx: 88, cols: COLF, pools: [BOIS.concat(['bouchon', 'rondLiege']), META] })], cle: "Tout ce qui est en bois ou en liège flotte ; tout ce qui est en métal plein coule", parler: "Et si le bâton était deux fois plus grand, flotterait-il encore ?" },
      { faire: "Nommez l'objet de gauche. L'enfant cherche le groupe fait de la même matière et trace un trait. Il sait alors ce que fera l'objet dans l'eau, et il vérifie. Lisez ensuite les phrases.",
        blocs: [relie({ n: 3, h: 370, picMax: 112, rw: 260, pairs: [{ l: 'cleFer', r: ['le groupe en métal : il coule', 'o:trio#metal.coule'] }, { l: 'perleBois', r: ['le groupe en bois : il flotte', 'o:trio#bois.flotte'] }, { l: 'bouchon', r: ['le groupe en liège : il flotte', 'o:trio#liege.flotte'] }, { l: 'vis', r: ['le groupe en métal : il coule', 'o:trio#metal.coule'] }, { l: 'plancheBois', r: ['le groupe en bois : il flotte', 'o:trio#bois.flotte'] }, { l: 'rondLiege', r: ['le groupe en liège : il flotte', 'o:trio#liege.flotte'] }].map((x) => ({ ...x, say: K.cap(K.wOf(x.l)) + ` : avec quel groupe va-t-${/^une /.test(K.wOf(x.l)) ? 'elle' : 'il'} ?` })) }),
          dire({ n: 3, h: 296, bank: [{ t: "« Un grand tronc d'arbre flotte, comme le petit bâton. » Est-ce vrai ?", ok: true }, { t: "« La toute petite vis en acier coule. » Est-ce vrai ?", ok: true }, { t: "« Deux bouchons en liège flottent aussi bien qu'un seul. » Est-ce vrai ?", ok: true }, { t: "« Tout ce qui est petit flotte. » Est-ce vrai ?", ok: false }, { t: "« Le cube en bois coule parce qu'il est carré. » Est-ce vrai ?", ok: false }, { t: '« Tout ce qui est lourd coule, même un tronc d’arbre. » Est-ce vrai ?', ok: false }] })], savoir: "Quelques bois exotiques très lourds coulent. Les bois de nos forêts, bien secs, flottent.", parler: "Que fait une pièce de monnaie dans l'eau ? De quoi est-elle faite ?" },
    ],
  }, { slug: 'one-material-sinks-or-floats', exerciseType: 'sink-or-float', point: 'K:one-material-sinks-or-floats', needs: 'fr-science-10', strand: 'Physical Science', skillEn: 'Predict whether an object floats from what it is made of', en: ['All Wood, All Metal: Same Material, Same Result', 'Put the thing in water. Does it float or sink? Color the ring.', 'What is it made of? Try it in water and color the ring.', 'Which group does it belong to? Draw a line. Then listen and circle the thumb.'] });

add({ barquette: ['une barquette en plastique', 'o:barquette'], coqueNoix: ['une demi-coquille de noix', 'o:coquenoix'], bouteilleFermee: ['une bouteille en plastique bien fermée', 'o:bouteillefermee'], batonnets: ['des bâtonnets en bois', 'o:batonnets'], clesT: ['un trousseau de clés', 'o:trousseau'], pieces: ['des pièces de monnaie', 'o:pieces'], briqueL: ['une brique', 'o:brique1'] });
p('K-699', 'planbateau', 'Je dessine mon bateau avant de le construire',
  ['Entoure les quatre choses qui flottent. Puis dessine ton bateau.', 'Dessine ton plan. Écoute la question et entoure. Puis construis.', 'Dessine ton plan. Construis et essaie. Dessine ce que tu changes.'],
  "L'enfant choisit des matériaux qui flottent, dessine le plan de son bateau, le construit, l'essaie dans l'eau et corrige son plan pour porter le petit ours.", 'Dessiner un plan, puis construire un bateau qui flotte.',
  {
    but: "Penser avant de faire : choisir ce qui flotte, dessiner un plan, construire, essayer et améliorer.",
    attention: "Un adulte reste près de l'eau. L'adulte coupe ce qui est dur.",
    lv: [
      { faire: "Nommez les images. L'enfant se souvient de ses essais dans l'eau et entoure ce qui flotte. Il choisit ensuite ce qu'il lui faut et dessine le bateau du petit ours.",
        blocs: [tous({ need: 4, n: 8, cols: 4, h: 320, picMax: 126, say: "Qu'est-ce qui flotte et peut servir à construire un bateau ?", yes: ['bouchon', 'plancheBois', 'barquette', 'coqueNoix', 'bouteilleFermee', 'batonnets', 'cubeBois', 'rondLiege'], no: ['caillou', 'clesT', 'pieces', 'briqueL', 'billeAcier', 'ecrou', 'clouFer', 'cuillereFer'] }), dessin({ labs: ['Mon bateau'], h: 346 })], parler: 'Où le petit ours va-t-il s’asseoir ?' },
      { faire: "Le petit ours doit traverser l'eau et rester au sec. L'enfant dessine le bateau vu de côté, avec tout ce qu'il lui faut. Lisez ensuite les deux questions, puis il construit en regardant son plan.",
        blocs: [libre(() => ({ html: `<div style="display:flex;gap:12px;width:${W}px">${cell(pic('o:oursattend', 140), 'width:160px;height:424px;padding:4px')}<div style="flex:1 1 0">${K.draw('Mon plan, avec le petit ours', 424, W - 172)}</div></div>` })), choix({ n: 2, k: 3, h: 224, picMax: 96, bank: [{ say: 'Que prends-tu pour le fond du bateau ?', r: 'barquette', x: ['essuieTout', 'briqueL', 'pieces'] }, { say: 'Que prends-tu pour attacher la voile ?', r: 'ficelleK', x: ['caillou', 'cuillereFer', 'gomme'] }, { say: 'Que prends-tu pour le mât, bien droit ?', r: 'baguetteK', x: ['coton', 'ballon', 'ecrou'] }, { say: 'Que prends-tu pour la voile que le vent va pousser ?', r: 'tissuK', x: ['clesT', 'cubeBois', 'billeAcier'] }] })], parler: "Comment sauras-tu que ton bateau est réussi ?" },
      { faire: "L'enfant dessine son plan et construit. Au premier essai, il regarde : le bateau penche-t-il, prend-il l'eau ? Il entoure le signe, puis il dessine ce qu'il change et refait un essai.",
        blocs: [dessin({ labs: ['Mon plan'], h: 250 }), libre((env) => { const k = no(env.ctx) % 5, a = ['o:bat-flotte', 'o:bat-penche', 'o:bat-coule'], q = [[0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [2, 1, 0]][k].map((i) => a[i]); return { html: `<div data-vk-open="1" style="display:flex;gap:12px;width:${W}px">${q.map((z) => cell(pic(z, 128), 'flex:1 1 0;height:140px;padding:4px')).join('')}</div>`, say: ["Mon premier essai : mon bateau flotte, il penche ou il coule ? Entoure ce que tu as vu."], words: [q.join()] }; }), dessin({ labs: ['Ce que je change'], h: 266 })], cle: "C'est l'essai qui répond. Un bateau qui penche a souvent besoin d'un fond plus large, ou d'une charge mieux placée au milieu", parler: "Qu'as-tu appris avec ton premier essai ?" },
    ],
  });
add({ ficelleK: ['de la ficelle', 'o:bobine'], baguetteK: ['une baguette de bois', 'o:baguette'], tissuK: ['un morceau de tissu léger', 'o:tissuleger'] });

const BAT = ['alu', 'bois', 'barq'];
const bat = (k, n) => [`le bateau ${{ alu: 'en aluminium', bois: 'en bois', barq: 'en barquette' }[k]} avec ${n} bille${n > 1 ? 's' : ''}`, `o:bateau#${k}.${n}`];
p('K-974', 'billes', 'Quel bateau porte le plus de billes ?',
  ['Compte les billes. Quel bateau en porte le plus ? Entoure-le.', 'Compte les billes. Écoute bien : le plus ou le moins ? Entoure le bateau.', 'Du bateau qui porte le moins au bateau qui porte le plus : écris 1, 2, 3. Fais ton essai.'],
  "L'enfant charge des bateaux avec des billes, une par une, compte jusqu'à dix, compare et découvre qu'un fond large porte plus de billes sans couler.", 'Comparer des bateaux en comptant les billes portées.',
  {
    but: "Comparer des bateaux de façon juste : les mêmes billes, posées une par une, jusqu'à ce que l'eau entre.",
    attention: "Les billes ne vont jamais dans la bouche. Un adulte reste près du bac.",
    lv: [
      { faire: "Chaque bateau flotte encore avec ses billes. L'enfant compte les billes des deux bateaux avec le doigt, puis il entoure celui qui en porte le plus.",
        blocs: [choix({ n: 4, k: 2, h: 690, picMax: 158, noms: false, free: true, bank: [[3, 5], [4, 6], [2, 4], [6, 3], [5, 2], [6, 5], [4, 3], [5, 4]].map(([a, b], i) => ({ say: 'Lequel de ces deux bateaux porte le plus de billes ?', r: bat(BAT[i % 3], Math.max(a, b)), x: [bat(BAT[(i + 1) % 3], Math.min(a, b))], u: i })) })], parler: "Que se passe-t-il si l'on ajoute encore une bille ?" },
      { faire: "Lisez la phrase jusqu'au bout : parfois on cherche le plus, parfois le moins. L'enfant compte les trois bateaux avant d'entourer.",
        blocs: [choix({ n: 4, k: 3, h: 690, picMax: 150, noms: false, free: true, bank: [[8, 6, 7, 'plus'], [9, 10, 7, 'moins'], [10, 9, 8, 'plus'], [6, 5, 7, 'moins'], [7, 5, 6, 'plus'], [8, 9, 6, 'moins'], [9, 7, 8, 'plus'], [5, 8, 4, 'moins']].map(([a, b, c, m], i) => { const s = [a, b, c].sort((x, y) => (m === 'plus' ? y - x : x - y)); return { say: `Lequel porte le ${m} de billes ?`, r: bat(BAT[i % 3], s[0]), x: [bat(BAT[(i + 1) % 3], s[1]), bat(BAT[(i + 2) % 3], s[2])], u: i }; }) })], parler: "Combien de billes de plus le premier bateau porte-t-il que le deuxième ?" },
      { faire: "L'enfant compte et écrit 1 sous le bateau qui porte le moins de billes, 3 sous celui qui en porte le plus. Puis il fait l'essai avec trois vrais bateaux, colorie une bille pour chaque bille posée et compare.",
        blocs: [ordre({ cols: 3, h: 260, seqs: [[4, 7, 10], [3, 6, 8], [5, 6, 9], [2, 7, 9], [6, 8, 10]].map((s, i) => s.map((n, j) => ({ w: bat(BAT[(i + j) % 3], n)[0], p: bat(BAT[(i + j) % 3], n)[1] }))) }), libre(() => ({ html: `<div data-vk-open="1" style="display:flex;flex-direction:column;gap:10px;width:${W}px">${BAT.map((k) => `<div style="display:flex;gap:10px">${cell(pic(`o:bateau#${k}.0`, 104), 'width:140px;height:128px;padding:4px')}${cell(`<div style="display:grid;grid-template-columns:repeat(5,44px);gap:10px 34px">${Array.from({ length: 10 }, () => '<span class="vk-dot" data-dk-box style="width:44px;height:44px"></span>').join('')}</div>`, 'flex:1 1 0;height:128px')}</div>`).join('')}</div>`, say: ['Essaie avec trois bateaux. Colorie un rond pour chaque bille posée avant que le bateau coule.'] }))], cle: "Pour l'essai, c'est la classe qui trouve la réponse", parler: "Pourquoi l'un porte-t-il plus que l'autre ? Regardez la forme du fond et la hauteur des bords." },
    ],
  });

const PENTE = (h, sol = 'lisse') => [`la pente ${['', 'basse', 'moyenne', 'haute'][h]}${sol === 'tapis' ? ' avec un tapis à l’arrivée' : ''}`, `o:pente#${h}.${sol}`];
p('K-697', 'pente', 'La balle et la pente : atteindre la cible',
  ['Où la balle ira-t-elle le plus loin ? Entoure la pente.', 'Essaie trois pentes. Colorie jusqu’où tu penses que la balle va, puis jusqu’où elle va.', "Écoute. Entoure le numéro de la bonne réponse. Dessine ta pente et ta cible."],
  "L'enfant fait rouler une balle sur des pentes basses et hautes, prévoit, mesure jusqu'où elle va, puis règle sa pente pour atteindre le gobelet.", "Régler une pente pour que la balle atteigne la cible.",
  {
    but: "Découvrir que plus la pente est haute, plus la balle va loin, et régler la pente pour viser juste.",
    lv: [
      { faire: "Posez une planche sur un, deux, puis trois gros livres. On lâche la balle, on ne la pousse pas. L'enfant regarde les deux pentes de la ligne et entoure celle où la balle ira le plus loin.",
        blocs: [choix({ n: 3, k: 2, h: 690, picMax: 208, free: true, noms: false, bank: [[3, 1], [2, 1], [3, 2]].flatMap(([a, b]) => ['lisse', 'tapis'].map((s, i) => ({ say: `${s === 'lisse' ? "Le sol est lisse" : 'Le sol est couvert d’un tapis'}. La même balle, ${a === 3 && b === 1 ? 'une pente haute et une pente basse' : a === 3 ? 'une pente haute et une pente moyenne' : 'une pente moyenne et une pente basse'}.`, r: PENTE(a, s), x: [PENTE(b, s)] }))) })], cle: "La pente la plus haute, à chaque fois", parler: "Pourquoi ne faut-il pas pousser la balle ?" },
      { faire: "Collez cinq bandes au sol, à égale distance. Pour chaque pente, l'enfant colorie en gris la bande où il pense que la balle s'arrêtera. Il lâche la balle, puis colorie en rouge la bande où elle s'arrête.",
        blocs: [libre((env) => { const v = no(env.ctx), ord = [[1, 2, 3], [3, 1, 2], [2, 3, 1], [1, 3, 2], [3, 2, 1]][(v - 1) % 5]; return { html: `<div data-vk-open="1" style="display:flex;flex-direction:column;gap:14px;width:${W}px">${ord.map((q) => `<div style="display:flex;gap:10px;align-items:stretch">${cell(pic(`o:pente#${q}.lisse`, 206), 'width:226px;height:218px;padding:4px')}<div style="flex:1 1 0;display:flex;flex-direction:column;gap:10px">${['o:ico-pense', 'o:ico-essai'].map((z) => `<div style="display:flex;flex:1 1 0;gap:0">${cell(pic(z, 62), 'width:78px;padding:2px;margin-right:10px')}${[1, 2, 3, 4, 5].map((n) => `<span data-dk-box style="flex:1 1 0;box-sizing:border-box;border:2.5px solid ${T.ink};${n > 1 ? 'border-left-width:0;' : ''}background:#fff;display:flex;align-items:flex-end;justify-content:center"><span class="vk-small" style="font-size:16px;line-height:22px">${n}</span></span>`).join('')}</div>`).join('')}</div></div>`).join('')}</div>`, words: [ord.join('')], say: ord.map((q) => `La pente ${['', 'basse', 'moyenne', 'haute'][q]} : jusqu'où ira la balle ?`) }; })], cle: "C'est l'essai qui répond. Avec la même balle et le même sol, plus la pente est haute, plus la balle va loin", parler: "La balle s'arrête-t-elle toujours au même endroit ? Essayez trois fois." },
      { faire: "Lisez la question et les trois réponses, une par doigt. L'enfant entoure le numéro. Il dessine ensuite sa pente et le gobelet, puis il essaie et corrige jusqu'à toucher la cible.",
        blocs: [ecoute({ n: 3, k: 3, h: 420, leadW: 178, bank: [
          { q: "La balle s'arrête avant le gobelet. Que fait-on ?", r: 'on monte la pente un peu plus haut', x: ['on baisse la pente', 'on change la couleur de la balle'], lead: 'o:pente#1.cible' }, { q: 'La balle dépasse le gobelet. Que fait-on ?', r: 'on baisse un peu la pente', x: ['on monte la pente encore plus haut', 'on crie plus fort'], lead: 'o:pente#3.depasse' },
          { q: 'Inès et Karim comparent deux pentes. Quelle balle prennent-ils ?', r: 'la même balle pour les deux pentes', x: ['une grosse et une petite', 'une balle et un cube'], lead: 'o:pente#2.lisse' }, { q: 'On met un tapis épais à l’arrivée. Que fait la balle ?', r: "elle s'arrête plus tôt", x: ['elle va plus loin', 'elle remonte la pente'], lead: 'o:pente#2.tapis' },
          { q: 'La planche est posée à plat sur le sol. Que fait la balle ?', r: 'elle ne roule pas toute seule', x: ['elle va très loin', "elle s'envole"], lead: 'o:pente#0.lisse' }, { q: 'Un cube est posé en haut de la pente, à la place de la balle. Que fait-il ?', r: "il glisse un peu ou il reste sur place, il ne roule pas", x: ['il roule mieux que la balle', 'il rebondit'], lead: 'o:pente#2.cube' },
        ] }), dessin({ labs: ['Ma pente et ma cible'], h: 246 })], parler: "Combien d'essais t'a-t-il fallu ? Qu'as-tu changé ?" },
    ],
  });

/* ================================================================ 8. le jardin de la classe */
const HAR = [['on pose le haricot sur le coton mouillé', 1], ['une petite racine sort', 2], ['la tige pousse, courbée', 3], ['la tige se redresse', 4], ['les deux premières feuilles s’ouvrent', 5], ['la plante est grande, avec beaucoup de feuilles', 6]];
const har = (idx) => idx.map((i) => ({ w: HAR[i][0], p: 'o:haricot#' + HAR[i][1] }));
p('K-702', 'carnet', 'Mon carnet de la graine de haricot',
  ["Remets l'histoire du haricot dans l'ordre : écris 1, 2, 3, 4.", 'Dessine ton haricot quatre fois. Est-il plus grand ou pareil ? Colorie le rond.', "Remets les six images dans l'ordre. Dessine ce qui vient après."],
  "L'enfant sème un haricot, l'observe jour après jour, dessine ce qui change et compare : plus grand ou pareil. Il remet les étapes de la germination dans l'ordre.", 'Tenir un carnet et observer une graine qui pousse.',
  {
    but: "Observer une plante qui pousse, dessiner ce que l'on voit et comparer avec la dernière fois.",
    attention: "Un haricot cru ne se mange pas. On ne met pas de graine dans le nez ni dans les oreilles.",
    lv: [
      { faire: "Semez de vrais haricots blancs dans un verre avec du coton mouillé. L'enfant regarde les images, cherche la graine sans racine, puis écrit de 1 à 4.",
        blocs: [ordre({ cols: 2, h: 690, seqs: [[0, 1, 3, 5], [0, 1, 2, 4], [0, 2, 4, 5], [1, 2, 3, 5], [0, 1, 4, 5]].map(har) })], parler: "La racine sort en premier. À quoi sert-elle ?" },
      { faire: "Écrivez le jour avec l'enfant : le jour où l'on sème, puis tous les trois ou quatre jours. Il dessine ce qu'il voit, pas ce qu'il imagine, et il colorie un rond : plus grand, ou pareil.",
        blocs: [libre((env) => { const v = no(env.ctx), lab = [["le jour où l'on sème", '3 jours après', '6 jours après', '10 jours après'], ['lundi', 'jeudi', 'le lundi suivant', 'le jeudi suivant'], ['mardi', 'vendredi', 'le mardi suivant', 'le vendredi suivant'], ["aujourd'hui", '4 jours après', '8 jours après', '12 jours après'], ['1re fois', '2e fois', '3e fois', '4e fois']][(v - 1) % 5]; return { html: `<div data-vk-open="1" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;width:${W}px">${lab.map((l, i) => `<div style="display:flex;flex-direction:column;gap:6px">${K.draw(l, i ? 250 : 250, 330)}${i ? `<div style="display:flex;gap:8px">${['o:ico-grandit', 'o:ico-pareil'].map((q) => cell(pic(q, 58) + '<span class="vk-dot" data-dk-box></span>', 'flex:1 1 0;height:66px;gap:14px;padding:3px')).join('')}</div>` : `<div style="display:flex;gap:8px">${cell(pic('o:haricot#1', 60), 'flex:1 1 0;height:66px;padding:3px')}</div>`}</div>`).join('')}</div>`, words: lab }; })], noms: false, parler: "Qu'est-ce qui a poussé en premier ? Et si l'on oublie l'eau ?" },
      { faire: "L'enfant raconte les six images et écrit de 1 à 6. Il dessine ensuite ce qui viendra après : la plante est mise en terre, elle fleurit et fait des gousses.",
        blocs: [ordre({ cols: 3, h: 480, seqs: [har([0, 1, 2, 3, 4, 5])] }), dessin({ labs: ['Et après ?'], h: 186 })], savoir: "Dans la gousse, on trouve de nouveaux haricots : ce sont les graines. L'histoire peut recommencer.", parler: "Combien de haricots une seule graine peut-elle donner ?" },
    ],
  });

const GAR = ['ines', 'karim', 'awa', 'malo', 'lea'];
const SEM5 = [['lundi', 'o:j-lun'], ['mardi', 'o:j-mar'], ['mercredi', 'o:j-mer'], ['jeudi', 'o:j-jeu'], ['vendredi', 'o:j-ven']];
add({ oArroser: ["l'arrosoir", 'around the house/watering_can'], oMain: ['une main', 'o:g-arrache'], oPanier: ['le panier', 'o:paniervide'], oGraines: ['le sachet de graines', 'o:sachetgraines'], oPlantoir: ['la petite pelle', 'su/pflanzkelle'], oRateau: ['le râteau', 'o:rateaufer'], oOmbre: ["un voile d'ombre", 'o:voile'], oBalai: ['le balai', 'around the house/broom'], oParapluie: ['le parapluie', 'accessories/umbrella'], oMarteau: ['le marteau', 'tools/hammer'], oOreiller: ['un coussin', 'furniture/cushion'], oFer: ['le fer à repasser', 'around the house/iron'], oTele: ['la télécommande', 'around the house/remote_control'], oEtiquette: ["l'étiquette avec le dessin du radis", 'o:etiquette'] });
p('K-972', 'jardin', 'Semer, arroser, récolter : à qui le tour ?',
  ["Du semis à la récolte : écris 1, 2, 3, 4.", "Regarde le tableau. Qui arrose ce jour-là ? Entoure l'enfant.", "Que faut-il pour le jardin ? Entoure l'image. Dessine ton potager."],
  "L'enfant fait pousser des radis avec la classe : il sème, arrose et récolte. Il lit le tableau des responsables et cherche ce dont le potager a besoin.", 'Jardiner ensemble et lire un tableau de responsables.',
  {
    sans: ['lov'],
    but: "Prendre soin d'un potager avec toute la classe, chacun à son tour, du semis à la récolte.",
    attention: "On se lave les mains après le jardin, et on lave les radis avant de les manger.",
    lv: [
      { faire: "Le radis pousse vite : trois à cinq semaines au printemps. L'enfant raconte les images : on sème, on arrose, les petites feuilles sortent, on récolte. Il écrit de 1 à 4.",
        blocs: [ordre({ cols: 2, h: 690, seqs: [[['on sème les graines', 'o1'], ['on arrose la terre', 'o2'], ['les petites feuilles sortent', 'o3'], ['on récolte les radis', 'o4']].map(([w, q]) => ({ w, p: 'o:' + q }))] })], parler: "Où est le radis pendant qu'il grandit ?" },
      { faire: "Dites les cinq jours en les montrant. Sous chaque jour, c'est l'enfant qui arrose. Lisez la question : l'enfant cherche le jour, descend avec le doigt, et entoure le même enfant sur la ligne.",
        blocs: [libre((env) => { const v = no(env.ctx), perm = [[0, 1, 2, 3, 4], [2, 4, 0, 1, 3], [4, 3, 1, 0, 2], [1, 0, 3, 4, 2], [3, 2, 4, 0, 1]][(v - 1) % 5], days = [[1, 3, 0], [4, 0, 2], [2, 1, 4], [3, 4, 1], [0, 2, 3]][(v - 1) % 5], NOM = { ines: 'Inès', karim: 'Karim', awa: 'Awa', malo: 'Malo', lea: 'Léa' };
          const top = `<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;width:${W}px">${SEM5.map(([, q]) => cell(pic(q, 84), `height:92px;padding:3px;background:${T.tealSoft};border-color:${T.tealSoft}`)).join('')}${perm.map((c) => cell(FW.obj('tete-' + GAR[c], 96), 'height:112px;padding:3px')).join('')}</div>`;
          const pos = K.spots(3, 3, env.ctx, env.tag), rows = days.map((d, i) => { const r = perm[d], o = env.rng.shuffle([0, 1, 2, 3, 4].filter((z) => z !== r)).slice(0, 2); o.splice(pos[i], 0, r); return { d, r, o }; });
          return { rows: 3, html: top + K.SV.rows(rows.map((x) => ({ lead: () => cell(pic(SEM5[x.d][1], 92), 'flex:1 1 0;padding:3px', 'data-vk-look="1"'), opts: x.o.map((c) => ({ w: NOM[GAR[c]], right: c === x.r, html: (px) => FW.obj('tete-' + GAR[c], px) })) })), { k: 3, leadW: 128, avail: 374, picMax: 100 }), say: rows.map((x) => `C'est ${SEM5[x.d][0]}. Qui arrose ?`), key: rows.map((x) => NOM[GAR[x.r]]), words: [perm.join('') + days.join('')], noms: 'Les enfants : Inès, Karim, Awa, Malo et Léa.' }; })], parler: "Qui arrose le samedi et le dimanche ? Comment faire pour les vacances ?" },
      { faire: "Lisez ce qui se passe au potager et nommez les trois images. L'enfant entoure ce qu'il faut. Il dessine ensuite le potager de ses rêves, avec quatre légumes ou fleurs.",
        blocs: [choix({ n: 4, k: 3, h: 480, picMax: 106, free: true, bank: [
          { say: 'La terre est toute sèche.', r: 'oArroser', x: ['oParapluie', 'oMarteau', 'oFer'] }, { say: 'Les radis sont ronds et rouges : on les récolte.', r: 'oPanier', x: ['oBalai', 'oTele', 'oGraines'] }, { say: 'On veut semer une nouvelle rangée.', r: 'oGraines', x: ['oOreiller', 'oBalai', 'oFer'] }, { say: "Des herbes poussent entre les radis et prennent toute la place.", r: 'oMain', key: 'la main : on arrache les herbes avec les doigts', x: ['oTele', 'oParapluie', 'oOreiller'] },
          { say: 'Il fait très chaud et le soleil brûle les petites feuilles.', r: 'oOmbre', x: ['oFer', 'oMarteau', 'oBalai'] }, { say: "La terre est pleine de mottes. Il faut la rendre bien plate.", r: 'oRateau', x: ['oOreiller', 'oTele', 'oGraines'] }, { say: "On ne sait plus ce qu'on a semé ici.", r: 'oEtiquette', x: ['oMarteau', 'oFer', 'oParapluie'] }, { say: 'On veut faire un trou pour repiquer une salade.', r: 'oPlantoir', x: ['oTele', 'oOreiller', 'oPanier'] },
        ] }), dessin({ labs: ['Notre potager'], h: 186 })], parler: "Que récolterons-nous avant les grandes vacances ?" },
    ],
  });

/* ================================================================ 9. attention, danger ! */
add({ couteau: ['un couteau pointu', 'kitchen tools/knife'], scie: ['une scie', 'tools/handsaw'], verreCasse: ['du verre cassé', 'o:verrecasse'], rape: ['une râpe', 'kitchen tools/grater'], ciseauxAdulte: ["les grands ciseaux de l'adulte", 'o:grandsciseaux'], epluche: ['un éplucheur', 'kitchen tools/peeler'], casseroleChaude: ['une casserole qui fume', 'o:casserolefume'], feu: ['un feu de bois', 'camping/campfire'], barbecue: ['un barbecue', 'camping/grill'], allumettes: ['des allumettes', 'su/streichhoelzer'], bouilloire: ['une bouilloire', 'kitchen tools/kettle'], cactus: ['un cactus', 'o:cactus'], rose: ['une rose et ses épines', 'o:roseepines'], ortie: ['une ortie', 'o:ortie'], punaise: ['une punaise', 'o:punaise'], seringue: ['une aiguille à coudre', 'o:aiguille'],
  ciseauxRonds: ['des ciseaux à bouts ronds', 'o:ciseauxronds'], brosseDents: ['une brosse à dents', 'around the house/toothbrush'], perceuse: ['une perceuse', 'tools/electric_drill'], colleBaton: ['un bâton de colle', 'classroom/glue'], cuillereS: ['une cuillère', 'kitchen tools/spoon'] });
const BRULE = ['four', 'fer', 'casseroleChaude', 'feu', 'bougie', 'barbecue', 'allumettes', 'bouilloire'], COUPE = ['couteau', 'scie', 'verreCasse', 'rape', 'ciseauxAdulte', 'epluche'], PIQUE = ['aiguille', 'cactus', 'rose', 'ortie', 'punaise', 'guepe'];
p('K-902', 'pique', "Ça pique, ça coupe, ça brûle : j'appelle un adulte",
  ['Ça coupe ou ça brûle ? Colorie le rond.', 'Ça pique, ça coupe ou ça brûle ? Colorie le rond.', "Sans adulte ou avec un adulte ? Colorie. Puis écoute et entoure le pouce."],
  "L'enfant reconnaît ce qui pique, ce qui coupe et ce qui brûle, à la maison et dehors. Il sait ce qu'il peut utiliser sans adulte et quand appeler quelqu'un.", 'Reconnaître les dangers et appeler un adulte.',
  {
    but: "Reconnaître ce qui peut blesser et savoir quoi faire : je n'y touche pas, j'appelle un adulte.",
    attention: "En cas de brûlure : tout de suite de l'eau tempérée pendant dix à quinze minutes, et un adulte ; brûlure grave : le 15. On ne gronde pas un enfant qui vient dire qu'il s'est fait mal.",
    lv: [
      { faire: "N'apportez pas les objets : parlez des images. Nommez la chose ; l'enfant se demande si elle est coupante ou très chaude, puis il colorie un rond.",
        blocs: [tri({ n: 6, h: 690, headH: 134, colPx: 92, cols: [['coupe', 'ça coupe', 'o:ico-coupe'], ['brule', 'ça brûle', 'o:ico-brule']], pools: [COUPE, BRULE] })], parler: "Comment savoir si une casserole est chaude sans la toucher ? Elle fume, elle est sur le feu : je demande." },
      { faire: "Nommez l'image et laissez l'enfant répondre : ça pique, ça coupe ou ça brûle ? Il colorie un seul rond, puis il dit la phrase : « Je n'y touche pas, j'appelle un adulte. »",
        blocs: [tri({ n: 6, h: 690, headH: 126, colPx: 82, cols: [['pique', 'ça pique', 'o:ico-pique'], ['coupe', 'ça coupe', 'o:ico-coupe'], ['brule', 'ça brûle', 'o:ico-brule']], pools: [PIQUE, COUPE, BRULE] })], savoir: "L'ortie pique et la peau brûle un peu ensuite. Si un enfant répond « ça brûle » pour l'ortie, demandez-lui d'expliquer : il n'a pas tort.", parler: "Lesquelles de ces choses trouve-t-on dehors ?" },
      { faire: "Premier signe : je peux m'en servir sans adulte ; second signe : seulement avec un adulte. L'enfant colorie un rond. Lisez ensuite les phrases et demandez si c'est une bonne idée.",
        blocs: [tri({ n: 4, h: 420, headH: 112, colPx: 74, cols: [['seul', 'sans adulte', 'o:ico-seul'], ['adulte', 'avec un adulte', 'o:ico-avec']], pools: [['ciseauxRonds', 'brosseDents', 'colleBaton', 'cuillereS', 'crayon'], ['couteau', 'four', 'perceuse', 'allumettes', 'fer', 'scie']] }),
          dire({ n: 3, h: 256, bank: [{ t: "« Un verre est cassé. Je m'arrête et j'appelle un adulte. » Est-ce une bonne idée ?", ok: true }, { t: '« Mon doigt est brûlé. Je le dis tout de suite. » Est-ce une bonne idée ?', ok: true }, { t: "« Je porte mes ciseaux la pointe dans la main, et je marche. » Est-ce une bonne idée ?", ok: true }, { t: "« J'ai trouvé des allumettes. Je les essaie en cachette. » Est-ce une bonne idée ?", ok: false }, { t: '« Je ramasse le verre cassé avec mes mains. » Est-ce une bonne idée ?', ok: false }, { t: '« Je cours avec un crayon dans la bouche. » Est-ce une bonne idée ?', ok: false }] })], parler: "Quand sera-t-on assez grand pour couper avec un couteau pointu ? On apprend peu à peu, avec un adulte." },
    ],
  });

add({ medicament: ['des médicaments', 'o:medicament'], sirop: ['un flacon de sirop', 'o:sirop'], lessive: ['un bidon de lessive', 'o:lessive'], capsules: ['des capsules de lessive', 'o:capsules'], spray: ['un produit pour les vitres', 'o:spray'], javel: ['de la javel', 'o:javel'], liquideVaisselle: ['du liquide vaisselle', 'o:vaisselle'], pilebouton: ['des piles boutons', 'o:pilesbouton'], colleForte: ['de la colle forte', 'o:colleforte'], antilimace: ['du produit contre les limaces', 'o:antilimace'], eauVerre: ["un verre d'eau", 'o:verreeau'], doudou: ['un doudou', 'toys/teddy_bear'], legoC: ['des cubes', 'toys/blocks'], livreI: ['un livre', 'classroom/book'], pommeI: ['une pomme', 'fruits/apple'], pateModeler: ['des crayons', 'classroom/crayon'], ballonI: ['un ballon', 'toys/ball'], puzzle: ['un chapeau', 'accessories/sun_hat'] });
const PROD = ['medicament', 'sirop', 'lessive', 'capsules', 'spray', 'javel', 'pilebouton', 'antilimace'], SUR = ['eauVerre', 'doudou', 'legoC', 'livreI', 'pommeI', 'pateModeler', 'ballonI', 'puzzle'];
p('K-806', 'produits', "Produits ménagers, médicaments : je n'y touche pas",
  ["Je peux le prendre ou je n'y touche pas ? Colorie le rond.", "Entoure tout ce que l'on ne touche pas.", "Écoute la question et les trois réponses. Entoure le bon numéro."],
  "L'enfant reconnaît les produits ménagers, les médicaments et les piles, sait qu'il n'y touche pas, même s'ils ressemblent à des bonbons, et le dit à un adulte.", "Reconnaître un produit dangereux et prévenir un adulte.",
  {
    but: "Reconnaître les produits dangereux et retenir la règle : je n'y touche pas, je le dis à un adulte.",
    attention: "Rangez ces produits en hauteur et sous clé. Si un enfant a avalé un produit : ne le faites ni boire ni vomir ; appelez tout de suite le 15 ou le 112. C'est toujours l'adulte qui appelle.",
    lv: [
      { faire: "Nommez l'image. Premier signe : je peux le prendre ; second signe : je n'y touche pas, je le dis. L'enfant colorie un rond et répète la règle.",
        blocs: [tri({ n: 6, h: 690, headH: 138, colPx: 92, cols: [['oui', 'je peux', 'o:ico-mainoui'], ['non', "je n'y touche pas", 'o:ico-mainnon']], pools: [SUR, PROD] })], parler: "Qui donne les médicaments quand on est malade ?" },
      { faire: "L'enfant regarde toute la page, comme s'il entrait dans une pièce. Il entoure les quatre choses qu'il ne touche pas. Attention : certaines ont de belles couleurs !",
        blocs: [tous({ need: 4, n: 9, cols: 3, h: 690, picMax: 190, say: "Que ne touche-t-on pas ?", yes: PROD, no: SUR.concat(['chaussette', 'regle']) })], parler: "Les capsules de lessive ressemblent à des bonbons. Comment être sûr ? On demande toujours." },
      { faire: "Lisez la question et les trois réponses, une par doigt. L'enfant entoure le numéro et redit la réponse avec ses mots. Il dessine ensuite un signe qui veut dire : ne pas toucher.",
        blocs: [ecoute({ n: 4, k: 3, h: 480, leadW: 130, bank: [
          { q: 'Tu trouves une boîte de médicaments par terre. Que fais-tu ?', r: "je n'y touche pas et j'appelle un adulte", x: ["je l'ouvre pour voir", 'je la cache sous le lit'], lead: 'o:medicament' }, { q: 'Ta petite sœur a une capsule de lessive dans la main. Que fais-tu ?', r: "j'appelle tout de suite un adulte", x: ['je lui en donne une autre', 'je continue à jouer'], lead: 'o:capsules' },
          { q: "La bouteille n'a pas d'étiquette et le liquide est bleu. Que fais-tu ?", r: "je ne goûte pas, je demande ce que c'est", x: ['je goûte un petit peu', 'je la donne à un camarade'], lead: 'o:bouteillebleue' }, { q: 'Où range-t-on les produits ménagers ?', r: "en haut, dans un placard fermé", x: ['à côté des biscuits', 'dans la caisse à jouets'], lead: 'o:spray' },
          { q: 'Tu as mal à la tête. Qui te donne un médicament ?', r: "un adulte qui s'occupe de moi", x: ['personne : je le prends dans le placard', 'mon camarade de classe'], lead: 'o:sirop' }, { q: "Une petite pile ronde est tombée du jouet. Que fais-tu ?", r: 'je la donne tout de suite à un adulte', x: ['je la mets dans ma bouche', 'je la garde dans ma poche'], lead: 'o:pilesbouton' },
          { q: "Tu as avalé quelque chose qui n'était pas à manger. Que fais-tu ?", r: 'je le dis tout de suite, même si j’ai peur', x: ['je ne dis rien', "j'attends demain"], lead: 's:boiteinquiet#2' }, { q: "Papa nettoie les vitres. Que fais-tu du produit posé par terre ?", r: "je n'y touche pas et je le dis à papa", x: ['je joue avec', 'je le verse dans un verre'], lead: 'o:spraysol' },
        ] }), dessin({ labs: ['Mon signe : ne pas toucher'], h: 186 })], parler: "À qui peux-tu le dire, à la maison ? Et à l'école ?" },
    ],
  });

const LIEU = [
  { p: 's:parcmaman#0', ok: true, say: 'Deux enfants jouent au ballon sur la pelouse du parc. Une maman les regarde.' }, { p: 's:sablenounou#1', ok: true, say: 'Deux enfants jouent dans le bac à sable. Leur nounou les regarde.' }, { p: 's:hage#2', ok: true, say: "Des enfants jouent à la marelle dans la cour. La maîtresse est là." }, { p: 's:skogvuxen#3', ok: true, say: 'Des enfants se promènent en forêt avec un adulte.' }, { p: 's:toboggan#4', ok: true, say: "Des enfants jouent au toboggan. Un papa les regarde." },
  { p: 's:uro-brygga#*', ok: false, say: "Un enfant est tout seul au bord de l'eau." }, { p: 's:uro-bygge#*', ok: false, say: "Un enfant s'approche d'un chantier." }, { p: 's:uro-vag#*', ok: false, say: 'Un enfant joue au bord de la route.' }, { p: 's:uro-parking#*', ok: false, say: 'Un enfant joue au ballon entre les voitures du parking.' }, { p: 's:isen#*', ok: false, say: "Un enfant est sur l'étang gelé. La glace craque." },
];
const LIEUX = LIEU.map((x) => ({ ...x, say: x.say + ' Est-ce un endroit sûr pour jouer ?' }));
const DIRELIEU = [{ t: '« Je reste là où l’adulte peut me voir. » Est-ce une bonne idée ?', ok: true }, { t: '« Mon ballon roule sur la route. Je m’arrête et j’appelle un adulte. » Est-ce une bonne idée ?', ok: true }, { t: "« Avant d'aller jouer plus loin, je le demande. » Est-ce une bonne idée ?", ok: true }, { t: "« Je passe sous la barrière du chantier, juste une minute. » Est-ce une bonne idée ?", ok: false }, { t: "« Je me cache derrière une voiture garée. » Est-ce une bonne idée ?", ok: false }, { t: "« Je vais au bord de l'eau sans adulte : je sais nager. » Est-ce une bonne idée ?", ok: false }];
// level 3: the place is not safe yet; what has to change?
const CHANGE = [
  { q: "Un enfant est au bord de l'eau, et aucun adulte n'est là. Que faut-il changer ?", r: 'un adulte vient tout près de lui', x: ['il enlève ses chaussures', "il s'avance un peu plus"], lead: 's:uro-brygga#6' }, { q: 'Un enfant joue au ballon au bord de la route. Que faut-il changer ?', r: 'il joue au parc, loin des voitures', x: ["il joue de l'autre côté de la route", 'il joue plus vite'], lead: 's:uro-vag#5' },
  { q: 'La grille du jardin est ouverte sur la rue. Que faut-il changer ?', r: 'un adulte ferme la grille', x: ['les enfants jouent tout près de la grille', 'on laisse la grille ouverte'], lead: 's:uro-grilleouverte#0' }, { q: "Un enfant fait du vélo dans l'allée, la tête nue. Que faut-il changer ?", r: 'il met son casque', x: ['il met un bonnet', 'il roule plus vite'], lead: 's:uro-velotete#4' },
  { q: "Un enfant est sur l'étang gelé. Que faut-il changer ?", r: 'il revient au bord et joue dans la neige', x: ['il marche plus doucement', 'il saute pour voir si la glace tient'], lead: 's:isen#0' }, { q: 'Un enfant regarde le chantier de tout près. Que faut-il changer ?', r: "il s'éloigne et il joue ailleurs", x: ['il passe sous la barrière', 'il met des bottes'], lead: 's:uro-bygge#7' },
];
p('K-804', 'lieusur', 'Un endroit sûr pour jouer',
  ['Est-ce un endroit sûr pour jouer ? Entoure le pouce.', 'Regarde, puis écoute. Entoure le pouce.', "Que faut-il changer pour que l'endroit soit sûr ? Entoure le numéro. Puis dessine-le."],
  "L'enfant compare des lieux, le parc, la cour, la route, le chantier, le bord de l'eau, et dit où l'on peut jouer en sécurité, avec un adulte qui le voit.", "Choisir un endroit sûr pour jouer dehors.",
  {
    sans: ['boll'],
    but: "Reconnaître un endroit sûr : loin des voitures, de l'eau et des travaux, avec un adulte tout près.",
    attention: "Un enfant ne reste jamais seul près de l'eau, même peu profonde et même s'il sait nager.",
    lv: [
      { faire: "Lisez ce qui se passe. L'enfant cherche sur l'image : où sont les voitures, l'eau, les adultes ? Il entoure le pouce et explique.",
        blocs: [juge({ n: 4, cols: 2, h: 690, bank: LIEUX })], parler: "Que pourrait faire l'enfant de l'image au pouce baissé ?" },
      { faire: "Commencez par les images, puis lisez les deux phrases. L'enfant entoure un pouce à chaque fois et dit pourquoi.",
        blocs: [juge({ n: 4, cols: 2, h: 490, bank: LIEUX }), dire({ n: 2, h: 186, bank: DIRELIEU })], parler: "Dans notre cour, jusqu'où a-t-on le droit d'aller ?" },
      { faire: "Aucun de ces endroits n'est sûr. L'enfant dit d'abord ce qui ne va pas, puis il choisit ce qu'il faut changer et entoure le numéro. En bas, il dessine un des endroits, devenu sûr : il ajoute l'adulte, la grille fermée ou le casque.",
        blocs: [ecoute({ n: 3, k: 3, h: 420, leadW: 178, bank: CHANGE }), dessin({ labs: ["Maintenant, l'endroit est sûr"], h: 250 })], parler: "Le ballon roule dans la rue. Que fait-on ? On s'arrête, on appelle." },
    ],
  });

const URG = [
  { p: 's:feuappart', c: 0, say: 'De la fumée et des flammes sortent de la fenêtre.' }, { p: 's:rok#1', c: 0, say: 'Il y a beaucoup de fumée dans la maison.' }, { p: 's:medvetslos#2', c: 0, say: 'Un adulte est tombé. Il ne répond plus.' }, { p: 's:krock#3', c: 0, say: 'Deux voitures se sont heurtées. Quelqu’un est blessé.' }, { p: 's:feuforet', c: 0, say: 'La forêt brûle.' },
  { p: 's:tappat#0', c: 1, say: 'Un enfant a perdu son doudou.' }, { p: 's:genou#1', c: 1, say: 'Un enfant s’est écorché le genou dans la cour.' }, { p: 's:river#2', c: 1, say: 'La tour de cubes est tombée.' }, { p: 's:lacet#3', c: 1, say: 'Le lacet est défait.' }, { p: 's:blousonbloque#4', c: 1, say: "La fermeture du manteau est coincée." },
];
const clavier = (h) => libre((env) => { const v = no(env.ctx); return { html: `<div data-vk-open="1" style="display:flex;gap:30px;justify-content:center;align-items:center;width:${W}px;height:${h}px">${cell(pic('o:tel112#' + v, Math.min(h - 16, 250)), `width:${Math.min(h, 266)}px;height:${h}px;padding:4px`)}<div style="line-height:0">${FW.clavier(Math.floor(h * 0.74), h - 4)}</div></div>`, say: ['Colorie les touches dans l’ordre : un, un, deux.'], key: ['1, 1, 2 : la touche 1 deux fois, la touche 2 une fois'], words: ['clavier' + v] }; });
p('K-970', 'secours', "J'appelle les secours : le 15, le 18, le 112",
  ["Faut-il appeler les secours, ou un adulte de la classe suffit-il ? Entoure.", "Colorie les touches du 112. Puis écoute et entoure le bon numéro.", "La personne au téléphone pose une question. Que répond-on ? Entoure le numéro."],
  "L'enfant distingue un vrai danger d'un petit souci, compose le 112 sur un clavier dessiné et sait dire son nom, le lieu et ce qui se passe.", "Savoir quand et comment appeler les secours.",
  {
    but: "Reconnaître un danger grave et savoir appeler : le 15 pour le Samu, le 18 pour les pompiers, le 112 partout en Europe.",
    attention: "On s'entraîne sur un téléphone éteint ou en jouet : on n'appelle jamais les secours pour jouer. Un enfant prévient d'abord l'adulte le plus proche ; s'il est seul, il appelle. Le 114 répond par message aux personnes sourdes ou malentendantes.",
    lv: [
      { faire: "Lisez l'image, puis demandez : « Quelqu'un est-il en danger, ou un adulte de la classe suffit-il ? » Le téléphone : on appelle les secours. La maîtresse : un adulte suffit.",
        blocs: [juge({ n: 4, cols: 2, h: 690, signs: [['les secours', (px) => FW.obj('ico-tel', px)], ['un adulte suffit', (px) => FW.obj('ico-adulte', px)]], signPx: 60, bank: URG.map((x) => ({ p: x.p, ok: x.c === 0, say: x.say })) })], parler: "Si tu vois de la fumée, que fais-tu en premier ? Je sors, puis je préviens." },
      { faire: "Montrez le 1, puis le 2. L'enfant colorie la touche 1, la retouche une deuxième fois du doigt, puis colorie la touche 2 et la touche verte pour appeler. Lisez ensuite les questions.",
        blocs: [clavier(330), ecoute({ n: 3, k: 3, h: 346, leadW: 120, bank: [
          { q: 'Une maison brûle. Qui vient éteindre le feu ?', r: 'les pompiers', x: ['la factrice', 'le médecin'], lead: 's:feuappart' }, { q: 'En vacances en Europe, on fait aussi le 112. Qui répond ?', r: 'une personne qui envoie les secours', x: ['la maîtresse', 'un message pour les enfants'], lead: 'o:europe' }, { q: 'Peut-on appeler les secours pour faire une blague ?', r: 'non : quelqu’un a peut-être vraiment besoin d’aide', x: ['oui, une seule fois', 'oui, si l’on raccroche vite'], lead: 'o:telnoir' },
          { q: "Quelqu'un est très malade et respire mal. Quel numéro fait-on pour le Samu ?", r: 'le 15', x: ['le 18', 'le 17'], lead: 's:medvetslos#4' }, { q: 'La forêt brûle. Quel numéro fait-on pour les pompiers ?', r: 'le 18', x: ['le 15', 'le 17'], lead: 's:feuforet' }, { q: "Le téléphone est éteint et tu es dehors. Que fais-tu ?", r: "je cherche un adulte et je lui dis ce qui se passe", x: ['je rentre me cacher', 'je ne fais rien'], lead: 'o:telnoir~2' },
        ] })], savoir: "Le 112 marche aussi pour le Samu et pour les pompiers.", parler: "Et le 17 ? C'est la police ou la gendarmerie." },
      { faire: "Jouez la scène : vous êtes la personne qui répond au 112. Lisez la question et les trois réponses. L'enfant entoure celle qui aide les secours à venir vite.",
        blocs: [ecoute({ n: 4, k: 3, h: 480, leadW: 78, bank: [
          { q: "« Bonjour, que se passe-t-il ? »", r: 'mon papi est tombé, il ne répond plus', x: ['bonjour, et je raccroche', 'devine !'] }, { q: "« Où es-tu ? »", r: "je suis à la maison, et je dis l'adresse que je connais", x: ['je dis seulement : ici', 'je dis : chez moi, venez vite'] }, { q: "« Comment t'appelles-tu ? »", r: 'je dis mon prénom et mon nom', x: ['je dis le nom de mon chat', 'je ne dis rien'] }, { q: "« Y a-t-il un adulte avec toi ? »", r: "non, il n'y a que papi et moi", x: ['je ne réponds rien', 'je parle de mon école'] },
          { q: "« Ne raccroche pas, d'accord ? »", r: "d'accord, je reste et j'écoute", x: ['je raccroche tout de suite', 'je pose le téléphone et je vais jouer'] }, { q: "« Est-ce que ton papi te répond ? »", r: 'non, il ne parle pas et ne bouge pas', x: ['il a un manteau bleu', 'il a eu soixante ans'] }, { q: "« Peux-tu ouvrir la porte aux pompiers ? »", r: 'oui, je vais ouvrir quand ils sonnent', x: ['non, je me cache', 'non, je vais dormir'] }, { q: "« Est-ce que tu vois des flammes ? »", r: 'oui, dans la cuisine', x: ['je ne regarde pas', 'je dis seulement : peut-être'] },
        ] }), dessin({ labs: ['Les secours arrivent'], h: 186 })], parler: "Connais-tu ton nom de famille et le nom de ta rue ? On peut l'apprendre en chantant." },
    ],
  });

/* ================================================================ 10. les animaux */
const PAP = [["des œufs sous une feuille de chou", 1], ['une petite chenille sort et mange la feuille', 2], ['la chenille est devenue grosse', 3], ['la chenille est devenue une chrysalide', 4], ['le papillon sort', 5], ['le papillon ouvre ses ailes et s’envole', 6]];
const pap = (idx) => idx.map((i) => ({ w: PAP[i][0], p: 'o:pap#' + PAP[i][1] }));
p('K-996', 'papillon', "De l'œuf au papillon",
  ["L'œuf, la chenille, la chrysalide, le papillon : écris 1, 2, 3, 4.", "Remets les images dans l'ordre. Puis écoute et entoure le bon numéro.", "Remets les six images dans l'ordre. Dessine ce qui vient après."],
  "L'enfant raconte la vie d'un papillon, la piéride du chou : l'œuf, la chenille qui mange et grossit, la chrysalide, puis le papillon qui sort et s'envole.", "Raconter la vie d'un papillon dans l'ordre.",
  {
    but: "Découvrir qu'un animal peut changer complètement en grandissant.",
    savoir: "Ce papillon blanc est la piéride du chou. La chenille mange trois à quatre semaines, puis devient chrysalide.",
    lv: [
      { faire: "Racontez l'histoire avec les quatre mots : l'œuf, la chenille, la chrysalide, le papillon. L'enfant les répète, puis écrit de 1 à 4 sous les images.",
        blocs: [ordre({ cols: 2, h: 690, seqs: [[0, 1, 3, 5], [0, 2, 3, 5], [0, 1, 3, 4], [0, 2, 3, 4], [0, 2, 3, 5]].map(pap) })], parler: "La chenille et le papillon mangent-ils la même chose ?" },
      { faire: "L'enfant écrit de 1 à 4. Lisez ensuite les questions et les trois réponses, une par doigt.",
        blocs: [ordre({ cols: 4, h: 224, seqs: [[0, 1, 3, 5], [0, 2, 3, 4], [1, 2, 3, 5], [0, 2, 3, 5], [0, 1, 3, 4]].map(pap) }), ecoute({ n: 4, k: 3, h: 452, leadW: 130, bank: [
          { q: 'Que mange la chenille ?', r: 'des feuilles de chou', x: ['des cailloux', 'du fromage'], lead: 'o:pap#3' }, { q: 'Que boit le papillon ?', r: 'le nectar des fleurs', x: ['du lait', "de l'eau de mer"], lead: 'o:pap#6' }, { q: 'Où le papillon pond-il ses œufs ?', r: 'sous une feuille', x: ['dans un nid', 'dans un terrier'], lead: 'o:pap#1' }, { q: 'Que fait la chrysalide ?', r: "elle ne mange pas ; à l'intérieur, tout change", x: ['elle court', 'elle chante'], lead: 'o:pap#4' },
          { q: 'Que fait le papillon quand il vient de sortir ?', r: 'il attend que ses ailes soient sèches', x: ['il redevient un œuf', 'il part à la nage'], lead: 'o:pap#5' }, { q: 'La petite chenille vient de naître. Que fait-elle ?', r: 'elle mange pour grossir', x: ['elle s’envole', 'elle pond des œufs'], lead: 'o:pap#2' }, { q: "On trouve une chenille sur un chou. Que fait-on ?", r: 'on la regarde sans lui faire mal', x: ['on la met dans sa poche', "on l'écrase"], lead: 'su/gruenkohl' }, { q: 'Combien de pattes le papillon a-t-il ?', r: 'six, comme tous les insectes', x: ['deux', 'cent'], lead: 'o:papillon6' },
        ] })], parler: "Quels autres petits ne ressemblent pas à leurs parents ? Le têtard…" },
      { faire: "L'enfant raconte les six images, puis il écrit de 1 à 6. Demandez ce qui se passe après : le papillon pond des œufs, et tout recommence. Il le dessine.",
        blocs: [ordre({ cols: 3, h: 480, seqs: [pap([0, 1, 2, 3, 4, 5])] }), dessin({ labs: ['Et après ?'], h: 186 })], parler: "Pourquoi dit-on que c'est un cercle ?" },
    ],
  });

add({ foin: ['du foin', 'thanksgivinng/haystack'], noisette: ['des noisettes', 'su/hassel'], poissonA: ['un poisson', 'animals/fish'], chou: ['un chou', 'vegetables/cabbage'], nectar: ['une fleur', 'flowers/sunflower'], moustique: ['un moustique', 'insects and bugs/mosquito'], heron: ['un héron', 'o:heroncendre'], aigle: ['un aigle', 'birds 2/eagle'], cochon: ['un cochon', 'farm animals/pig'], canardF: ['un canard', 'farm animals/duck'] });
const VEG = ['vache', 'lapin', 'cheval', 'mouton', 'chevre', 'chenille'], CAR = ['hibou', 'grenouille', 'heron', 'araignee', 'loup', 'coccinelle'], OMN = ['poule', 'cochon', 'ours', 'renard', 'merle'];
p('K-691', 'mangent', 'Plantes, animaux ou les deux : que mangent-ils ?',
  ["Que mange cet animal ? Entoure l'image.", 'Il mange des plantes, des animaux ou les deux ? Colorie le rond.', "Qui est mangé par qui ? Écris 1, 2, 3. Dessine un repas d'animal."],
  "L'enfant découvre ce que mangent les animaux de la ferme et de la nature : des plantes, d'autres animaux ou les deux. Il range une petite chaîne alimentaire.", 'Savoir ce que mangent différents animaux.',
  {
    but: "Découvrir que chaque animal a sa nourriture : des plantes, d'autres animaux, ou les deux.",
    lv: [
      { faire: "Nommez l'animal, puis les trois images. L'enfant entoure ce que l'animal mange et cherche comment il l'attrape ou le broute.",
        blocs: [choix({ n: 5, k: 3, h: 690, picMax: 116, leadW: 134, bank: [
          { say: 'La vache : que mange-t-elle ?', lead: 'farm animals/cow', r: 'herbe', x: ['souris', 'poissonA', 'ver'] }, { say: 'La poule : que picore-t-elle ?', lead: 'farm animals/hen', r: 'graines', x: ['fromage', 'chaussette', 'savon'] }, { say: 'Le hérisson : que cherche-t-il la nuit ?', lead: 'forest creatures/hedgehog', r: 'limace', x: ['poivron', 'foin', 'courge'] }, { say: "L'écureuil : que croque-t-il ?", lead: 'su/ekorre', r: 'noisette', x: ['poissonA', 'souris', 'fromage'] }, { say: 'Le hibou : que chasse-t-il la nuit ?', lead: 'forest creatures/owl', r: 'souris', x: ['carotte', 'foin', 'herbe'] },
          { say: 'Le cheval : que mange-t-il en hiver ?', lead: 'farm animals/horse', r: 'foin', x: ['mouche', 'ver', 'souris'] }, { say: "La grenouille : qu'attrape-t-elle avec sa langue ?", lead: 'forest creatures/frog', r: 'mouche', x: ['salade', 'graines', 'fromage'] }, { say: 'Le héron : que pêche-t-il ?', lead: 'o:heroncendre', r: 'poissonA', x: ['pomme', 'noisette', 'tomate'] }, { say: 'La mésange : que donne-t-elle à ses petits ?', lead: 'su/meise', r: 'chenille', x: ['carotte', 'foin', 'caillou'] }, { say: 'Le merle : que tire-t-il de la terre ?', lead: 'su/amsel', r: 'ver', x: ['fromage', 'patate', 'herbe'] },
        ] })], attention: "On ne donne pas de pain aux canards ni aux animaux du parc : cela les rend malades.", parler: "Comment les dents ou le bec aident-ils à manger ?" },
      { faire: "Nommez l'animal. Trois réponses : il mange des plantes ; il mange d'autres animaux, même tout petits ; il mange les deux. L'enfant colorie un rond.",
        blocs: [tri({ n: 6, h: 690, sizes: [[2, 2, 2], [2, 2, 2]], headH: 126, colPx: 82, cols: [['plantes', 'des plantes', 'o:pan-plantes'], ['animaux', 'des animaux', 'o:pan-animaux'], ['deux', 'les deux', 'o:pan-deux']], pools: [VEG, CAR, OMN] })], savoir: "La coccinelle mange des pucerons, la poule des graines et des vers, l'ours des fruits et des animaux, le renard des souris et des fruits.", parler: "Et nous, que mangeons-nous ?" },
      { faire: "Trouvez d'abord la plante : elle ne mange personne, c'est le 1. Puis, qui la mange ? C'est le 2. Et qui mange celui-là ? C'est le 3.",
        blocs: [ordre({ cols: 3, h: 330, seqs: [['graines', 'souris', 'hibou'], ['chou', 'chenille', 'mesange'], ['herbe', 'lapin', 'renard'], ['feuilleVerte', 'escargot', 'herisson'], ['nectar', 'mouche', 'grenouille']].map((s) => s.map((k) => ({ w: K.wOf(k), p: K.pOf(k) }))) }), dessin({ labs: ["Un repas d'animal"], h: 336 })], parler: "Que se passerait-il s'il n'y avait plus d'herbe ?" },
    ],
  });

const SOIN = [
  { p: 's:e-salade#1', ok: true, say: "Inès donne une feuille de salade aux escargots." }, { p: 's:e-pose#5', ok: true, say: "Karim repose l'escargot tout doucement dans sa boîte." }, { p: 's:tvatta#3', ok: true, say: 'Awa se lave les mains après avoir touché les escargots.' }, { p: 's:e-eau#7', ok: true, say: "Malo met un peu d'eau dans la boîte, pour que la terre reste humide." }, { p: 's:e-regarde#4', ok: true, say: 'Léa regarde les escargots avec une loupe, sans bouger.' },
  { p: 's:e-secoue#1', ok: false, say: "Un enfant secoue la boîte pour voir bouger les escargots." }, { p: 's:e-tape#2', ok: false, say: "Un enfant tape fort sur la vitre de l'aquarium." }, { p: 's:e-bonbon#3', ok: false, say: "Un enfant met un bonbon dans la boîte des escargots." }, { p: 's:e-soleil#0', ok: false, say: 'Un enfant laisse la boîte en plein soleil.' }, { p: 's:e-tire#4', ok: false, say: "Un enfant tire sur la coquille de l'escargot qui colle à la vitre." },
].map((x) => ({ ...x, say: x.say + ' Est-ce bien pour l’animal ?' }));
p('K-971', 'elevage', "Je prends soin de l'élevage de la classe",
  ["Est-ce bien pour l'animal ? Entoure le pouce.", "De quoi cet animal a-t-il besoin ? Entoure l'image.", "Écoute la question et les trois réponses. Entoure le bon numéro."],
  "L'enfant prend soin des escargots, des phasmes ou des poissons de la classe : il les nourrit, garde leur boîte propre, les touche doucement et les observe.", "Prendre soin des petits animaux de la classe.",
  {
    but: "Savoir ce dont un petit animal a besoin et comment s'en occuper sans lui faire de mal.",
    attention: "On se lave les mains après. Les escargots ramassés dehors retournent là où on les a trouvés ; les phasmes, qui viennent de pays lointains, ne sont jamais lâchés dans la nature.",
    lv: [
      { faire: "Lisez l'image. L'enfant se met à la place de l'animal : est-ce bien pour lui ? Il entoure le pouce et explique.",
        blocs: [juge({ n: 4, cols: 2, h: 690, bank: SOIN })], parler: "Pourquoi l'escargot rentre-t-il dans sa coquille ?" },
      { faire: "Nommez l'animal et lisez la question. L'enfant entoure ce qu'il faut lui donner.",
        blocs: [choix({ n: 4, k: 3, h: 690, picMax: 134, leadW: 150, bank: [
          { say: "L'escargot a faim.", lead: 'spring/snail', r: 'salade', x: ['fromage', 'croissant', 'poissonA'] }, { say: 'Le poisson rouge vit dans…', lead: 'pets/goldfish', r: ["un aquarium plein d'eau", 'o:aquariumvide'], x: ['nid', 'panier', 'botteFoin'] }, { say: 'Les phasmes ont faim.', lead: 'o:phasme', r: 'ronce', x: ['pain', 'souris', 'fromage'] }, { say: "La terre de la boîte à escargots est sèche.", lead: 'o:boiteescargots', r: 'vaporisateur', x: ['bougie', 'balai', 'jusOrange'] },
          { say: "L'escargot a besoin de calcaire pour sa coquille.", lead: 'forest creatures/snail', r: 'osseiche', x: ['tarte', 'bouchon', 'ballon'] }, { say: 'Le poisson a faim.', lead: 'animals/fish', r: 'flocons', x: ['frites', 'pomme', 'banane'] }, { say: 'Les phasmes aiment grimper.', lead: 'o:phasme2', r: ['des branches bien hautes', 'o:branches'], x: ['assiette', 'livre', 'oreillerE'] }, { say: "La boîte des escargots est sale.", lead: 'o:boitesale', r: 'eponge', x: ['marteau', 'crayon', 'parapluie'] },
        ] })], savoir: "Pour le calcaire, on peut aussi donner des coquilles d'œufs lavées et écrasées. La craie du tableau ne convient pas.", parler: "Qui s'occupe des animaux pendant les vacances ?" },
      { faire: "Lisez la question et les trois réponses, une par doigt. L'enfant entoure le numéro. Il dessine ensuite l'animal de la classe, tel qu'il le voit aujourd'hui.",
        blocs: [ecoute({ n: 4, k: 3, h: 480, leadW: 130, bank: [
          { q: "Que fait-on après avoir touché l'escargot ?", r: 'on se lave les mains', x: ['on se touche les yeux', 'on mange son goûter'], lead: 's:escargotmain#0' }, { q: "La classe a fini d'observer les escargots de la cour. Que fait-on ?", r: 'on les remet là où on les a trouvés', x: ['on les garde toute la vie', 'on les met près de la route'], lead: 'o:boiteescargots' }, { q: 'Peut-on lâcher les phasmes dans le jardin ?', r: 'non, ils viennent de pays lointains', x: ['oui, tous ensemble', "oui, s'il fait beau"], lead: 'o:phasme' }, { q: 'Pourquoi ne tape-t-on pas sur la vitre ?', r: 'le bruit fait peur aux poissons', x: ['les poissons vont grandir trop vite', "l'eau devient froide"], lead: 'o:aquarium' },
          { q: "Combien de nourriture donne-t-on au poisson ?", r: 'une petite pincée', x: ['toute la boîte', 'une grosse poignée'], lead: 'pets/goldfish' }, { q: "Comment tient-on un escargot ?", r: 'doucement, sur la main, tout près de la table', x: ['en serrant fort', 'en tirant sur sa coquille'], lead: 's:e-regarde#1' }, { q: "Pourquoi met-on de l'eau dans la boîte des escargots ?", r: 'ils ont besoin que ce soit humide', x: ['pour qu’ils nagent', 'pour les laver au savon'], lead: 's:e-eau#5' }, { q: "Un escargot ne bouge plus et il a fermé sa coquille. Que fait-on ?", r: 'on le laisse tranquille : il se repose', x: ['on tire dessus pour voir', 'on le met en plein soleil'], lead: 'su/lovhog' },
        ] }), dessin({ labs: ["L'animal de la classe"], h: 186 })], parler: "Qu'avez-vous remarqué cette semaine que vous n'aviez pas vu avant ?" },
    ],
  });
add({ nid: ['un nid', 'spring/nest'], botteFoin: ['un tas de foin', 'thanksgivinng/haystack'], ronce: ['des feuilles de ronce', 'o:ronce'], vaporisateur: ["un vaporisateur d'eau", 'o:vaporisateur'], osseiche: ['un os de seiche', 'o:osseiche'], flocons: ['une pincée de flocons pour poissons', 'o:flocons'], savon: ['un savon', 'o:savon'], oreillerE: ['un coussin', 'furniture/cushion'] });

/* ================================================================ 11. prendre soin de la nature, près de l'école */
const NATU = ['su/loewenzahn', 'o:plume', 'spring/worm', 'o:toile', 'su/mossa', 'miscellaneous/pinecone', 'birds 2/pigeon', 'su/nyckelpiga-ovan', 'o:nuage', 'o:caillou', 'o:brindille', 'su/gaensebluemchen', 'spring/snail', 'su/amsel', 'su/myra-ovan', 'spring/puddle', 'o:herbehaute', 'o:bourgeon', 'su/humla-ovan', 'su/kastanienblatt'];
const NATW = ['un pissenlit', 'une plume', 'un ver de terre', "une toile d'araignée", 'de la mousse', 'une pomme de pin', 'un pigeon', 'une coccinelle', 'un nuage', 'un caillou', 'une brindille', 'une pâquerette', 'un escargot', 'un merle', 'une fourmi', 'une flaque', "de l'herbe haute", 'un bourgeon', 'un bourdon', 'une feuille en forme de main'];
const INDICE = [['quelque chose de rond', 'o:in-rond'], ['quelque chose de doux', 'o:in-doux'], ['quelque chose de plus petit que ton ongle', 'o:in-petit'], ['quelque chose de jaune', 'o:in-jaune'], ['quelque chose qui vole', 'o:in-vole'], ['quelque chose de mouillé', 'o:in-mouille'], ['quelque chose de rugueux', 'o:in-rugueux'], ['quelque chose de plus grand que toi', 'o:in-grand'], ['quelque chose qui sent bon', 'o:in-sent'], ['quelque chose de long et fin', 'o:in-long']];
const bingo = (n, cols, h, bank) => libre((env) => { const v = no(env.ctx), k = bank.length, a = K.makeRng('bingo' + n + Math.floor((v - 1) / 2)).shuffle(bank.slice()), L = (v % 2 ? a : a.slice().reverse()).slice(0, n), r = Math.ceil(n / cols), ch = Math.floor((h - (r - 1) * 12) / r), cw = Math.floor((W - (cols - 1) * 12) / cols), px = Math.min(cw - 14, ch - 62);
  return { html: `<div data-vk-open="1" style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:12px;width:${W}px">${L.map(([, q]) => cell(pic(q, px) + '<span class="vk-dot" data-dk-box style="width:42px;height:42px"></span>', `height:${ch}px;flex-direction:column;gap:6px;padding:5px`)).join('')}</div>`, words: L.map((x) => x[0]), say: [K.cap(L.map((x) => x[0]).join(' ; ')) + '.'], k }; });
p('K-998', 'bingo', 'Le bingo de la nature',
  ["Cherche dehors. Colorie le rond quand tu l'as vu.", "Cherche dehors. Trois dans une ligne ? Dis « bingo ! »", "Écoute l'indice et cherche dehors. Dessine ta plus belle découverte."],
  "L'enfant se promène près de l'école, cherche des plantes, des petites bêtes et d'autres trésors de la nature, coche ce qu'il voit et le regarde de près.", "Observer la nature tout près de l'école.",
  {
    but: "Regarder, écouter et toucher la nature tout près de l'école.",
    attention: "On regarde les plantes et les petites bêtes sans les abîmer, on ne met rien à la bouche et on laisse les nids tranquilles. On reste là où l'adulte nous voit.",
    lv: [
      { faire: "Nommez les six images avant de sortir. Dehors, l'enfant colorie le rond dès qu'il a vu la chose et la montre à un camarade. On peut finir un autre jour.",
        blocs: [bingo(6, 2, 690, NATU.map((q, i) => [NATW[i], q]))], noms: false, cle: "Pas de corrigé : tout dépend de l'endroit et de la saison", parler: "Qu'est-ce qui a été le plus facile à trouver ? Le plus difficile ?" },
      { faire: "Par deux, les enfants cherchent les neuf choses. Trois ronds coloriés sur une même ligne, en largeur, en hauteur ou en travers : bingo ! Puis ils continuent.",
        blocs: [bingo(9, 3, 690, NATU.map((q, i) => [NATW[i], q]))], cle: "Pas de corrigé : tout dépend de l'endroit et de la saison", parler: "Que faudrait-il ajouter sur la carte pour le printemps ? Pour l'hiver ?" },
      { faire: "Lisez un indice à la fois : quelque chose de doux, quelque chose de rond… Il y a beaucoup de bonnes réponses. L'enfant montre ce qu'il a trouvé, dit pourquoi cela convient, puis colorie le rond.",
        blocs: [bingo(6, 3, 450, INDICE), dessin({ labs: ['Ma plus belle découverte'], h: 216 })], cle: "Pas de corrigé : l'enfant explique son choix", parler: "La même chose peut-elle être douce et jaune à la fois ?" },
    ],
  });

const GESTE = [
  { p: 's:ferme-robinet#3', ok: true, say: "Awa ferme bien le robinet." }, { p: 's:eteint#5', ok: true, say: 'Karim éteint la lumière en sortant de la salle.' }, { p: 's:sorterar#2', ok: true, say: 'Des enfants trient les déchets avant de les jeter.' }, { p: 's:deuxcotes#2', ok: true, say: 'Jeanne dessine aussi au dos de sa feuille.' }, { p: 's:cyklar#0', ok: true, say: "Noé va à l'école à vélo." },
  { p: 's:kranrinner#*', ok: false, say: "L'eau coule et tout le monde est parti." }, { p: 's:lumiereseule', ok: false, say: "La lumière est allumée dans une pièce vide, en plein jour." }, { p: 's:dechetparc#*', ok: false, say: 'Un enfant laisse son emballage dans l’herbe.' }, { p: 's:feuilleajetee#*', ok: false, say: "Un enfant jette une feuille presque blanche." }, { p: 's:fenetrechauffe', ok: false, say: 'La fenêtre reste grande ouverte et le chauffage marche.' },
].map((x) => ({ ...x, say: x.say + ' Est-ce un bon geste pour la planète ?' }));
add({ solRobinet: ['on ferme le robinet', 's:ferme-robinet#1'], solLumiere: ['on éteint', 's:eteint#2'], solPoubelle: ['on le met dans la poubelle', 's:jette#3'], solDos: ["on dessine de l'autre côté", 's:deuxcotes#4'], solFenetre: ['on ferme la fenêtre', 's:fermefenetre#5'], solSac: ['on prend son sac en tissu', 'o:sactissu'], pbRobinet: ["l'eau coule pour rien", 'o:robinet'], pbLumiere: ['la lampe éclaire une pièce vide', 's:lumiereseule'], pbDechet: ['un emballage traîne', 'o:emballage'], pbFeuille: ['une feuille à peine utilisée', 'o:feuillepeu'], pbFenetre: ['le chauffage marche, la fenêtre est ouverte', 's:fenetrechauffe'], pbSac: ['un sac en plastique qui se déchire', 'o:sacdechire'] });
p('K-778', 'gestes', "Les bons gestes : l'eau, la lumière, les déchets",
  ['Est-ce un bon geste pour la planète ? Entoure le pouce.', 'Que peut-on faire ? Relie le problème à la solution.', "Regarde et écoute. Entoure. Dessine un bon geste pour la classe."],
  "L'enfant découvre des gestes simples pour prendre soin de la planète : fermer le robinet, éteindre la lumière, trier les déchets, utiliser les deux côtés d'une feuille.", 'Choisir de bons gestes pour économiser et trier.',
  {
    but: "Apprendre des gestes simples pour ne pas gaspiller l'eau, la lumière et le papier.",
    attention: "La couleur des poubelles de tri change d'une ville à l'autre : montrez celles de votre commune.",
    lv: [
      { faire: "Lisez l'image. L'enfant entoure le pouce levé ou baissé et dit ce que l'on pourrait faire.",
        blocs: [juge({ n: 4, cols: 2, h: 690, bank: GESTE })], parler: "D'où vient l'eau du robinet ? Où part-elle ?" },
      { faire: "Dites le problème de gauche, puis les solutions de droite. L'enfant trace un trait du point de gauche au point de droite.",
        blocs: [relie({ n: 4, h: 690, picMax: 140, pairs: [{ l: 'pbRobinet', r: 'solRobinet', say: "L'eau coule pour rien." }, { l: 'pbLumiere', r: 'solLumiere', say: "La lampe éclaire et il n'y a personne." }, { l: 'pbDechet', r: 'solPoubelle', say: "Un emballage traîne dans l'herbe." }, { l: 'pbFeuille', r: 'solDos', say: 'La feuille est presque toute blanche.' }, { l: 'pbFenetre', r: 'solFenetre', say: 'Le chauffage marche et la fenêtre est ouverte.' }, { l: 'pbSac', r: 'solSac', say: 'Le sac en plastique se déchire à chaque fois.' }].concat([{ l: ['un dessin sur un seul côté', 'o:dessinrecto'], r: ['on retourne la feuille', 'o:recto-verso'], say: "Le dessin est fini. Il reste de la place au dos." }, { l: ['un fruit un peu abîmé', 'o:pommetache'], r: ['on en fait de la compote', 'o:compote'], say: "La pomme a une petite tache." }]) })], parler: "Quel geste faites-vous déjà ?" },
      { faire: "Lisez les images, puis les phrases. L'enfant choisit ensuite un geste que la classe fera cette semaine et le dessine pour l'afficher.",
        blocs: [juge({ n: 2, cols: 2, h: 244, bank: GESTE }), dire({ n: 3, h: 256, bank: [{ t: "« Pendant que je savonne mes mains, je ferme le robinet. » Est-ce un bon geste ?", ok: true }, { t: "« Je mets les épluchures au compost. » Est-ce un bon geste ?", ok: true }, { t: '« Je donne le jouet avec lequel je ne joue plus. » Est-ce un bon geste ?', ok: true }, { t: "« Je laisse couler l'eau pour l'entendre chanter. » Est-ce un bon geste ?", ok: false }, { t: '« Je prends dix serviettes en papier pour essuyer une goutte. » Est-ce un bon geste ?', ok: false }, { t: '« J’enterre ma bouteille en plastique dans le jardin. » Est-ce un bon geste ?', ok: false }] }), dessin({ labs: ['Notre geste de la semaine'], h: 166 })], parler: "Comment saurons-nous que nous l'avons fait ?" },
    ],
  });

add({ rAdhesif: ['du ruban adhésif', 'o:ruban'], rFil: ['une aiguille et du fil', 'o:aiguillefil'], rPompe: ['une pompe', 'o:pump'], rTournevis: ['un tournevis', 'tools/screwdriver'], rColle: ['de la colle', 'classroom/glue'], rPile: ['une pile neuve', 'o:batteri'], rTaille: ['un taille-crayon', 'o:taillecrayon'], rMarteau: ['un marteau et un clou', 'tools/hammer'], xBanane: ['une banane', 'fruits/banana'], xArrosoir: ['un arrosoir', 'around the house/watering_can'], xFouet: ['un fouet', 'kitchen tools/whisk'], xPeigne: ['un peigne', 'around the house/comb'], xChapeau: ['un chapeau', 'accessories/sun_hat'], xCuillere: ['une cuillère', 'kitchen tools/spoon'], xParapluie: ['un parapluie', 'accessories/umbrella'], xEponge: ['une éponge', 'kitchen tools/sponge'], xRouleau: ['un rouleau à pâtisserie', 'kitchen tools/rolling_pin'], xReveil: ['un réveil', 'around the house/alarm_clock'],
  aChaussettetrou: ['une chaussette trouée', 'o:chaussettetrou'], aLivreDechire: ['un livre à la page déchirée', 'o:livredechire'], aBoutonTombe: ['un manteau sans bouton', 'o:manteaubouton'], aPneuPlat: ['un pneu à plat', 'o:air#pneu.0'], aChaise: ['une chaise qui bouge', 'o:chaisevis'], aTrain: ['un train au wagon décroché', 'o:trainroue'], dManteau: ['un manteau devenu trop petit', 'o:manteaupetit'], dLivre: ['un livre de bébé en bon état', 'o:livrebebe'], dPuzzle: ['un jeu complet auquel on ne joue plus', 'o:jeucomplet'], dBottes: ['des bottes trop petites, en bon état', 'weather/rain_boots'], dVelo: ['un tricycle trop petit', 'o:tricycle'] });
p('K-976', 'reparer', 'Réparer au lieu de jeter',
  ["C'est abîmé ! Que faut-il pour le réparer ? Entoure l'image.", 'On répare ou on donne ? Colorie le rond.', 'Écoute. Entoure le numéro. Dessine ce que tu voudrais réparer.'],
  "L'enfant cherche comment donner une deuxième vie aux objets : recoudre, recoller, regonfler, ou donner ce qui est devenu trop petit, au lieu de tout jeter.", 'Chercher comment réparer ou donner un objet.',
  {
    but: "Comprendre que l'on peut réparer ou donner beaucoup de choses au lieu de les jeter.",
    attention: "Les outils pointus, les piles et la colle s'utilisent avec un adulte.",
    lv: [
      { faire: "Montrez ce qui est abîmé à gauche. Nommez les trois autres images ; l'enfant entoure ce qui permet de réparer.",
        blocs: [choix({ n: 4, k: 3, h: 690, picMax: 134, leadW: 150, bank: [
          { say: 'La page du livre est déchirée.', lead: 'o:livredechire', r: 'rAdhesif', x: ['xBanane', 'xArrosoir', 'xFouet'] }, { say: 'Le bouton du manteau est tombé.', lead: 'o:manteaubouton', r: 'rFil', x: ['xCuillere', 'xRouleau', 'xPeigne'] }, { say: 'Le pneu du vélo est à plat.', lead: 'o:air#pneu.0', r: 'rPompe', x: ['xChapeau', 'xReveil', 'xEponge'] }, { say: 'Une vis de la chaise est desserrée.', lead: 'o:chaisevis', r: 'rTournevis', x: ['xParapluie', 'xBanane', 'xPeigne'] },
          { say: "L'anse de la tasse en carton de la dînette s'est décollée.", lead: 'o:tassecarton', r: 'rColle', x: ['xArrosoir', 'xReveil', 'xFouet'] }, { say: "Le robot n'avance plus : sa pile est vide.", lead: 'o:robotpile', r: 'rPile', x: ['xEponge', 'xCuillere', 'xChapeau'] }, { say: 'La mine du crayon est cassée.', lead: 'o:crayoncasse', r: 'rTaille', x: ['xRouleau', 'xParapluie', 'xBanane'] }, { say: 'Une planche de la cabane à oiseaux est tombée.', lead: 'o:nichoircasse', r: 'rMarteau', x: ['xPeigne', 'xEponge', 'xCuillere'] },
        ] })], parler: "Qui sait réparer dans la famille, dans le quartier, à l'école ?" },
      { faire: "Est-ce abîmé ? Alors on répare. Est-ce en bon état, mais trop petit ou inutile pour nous ? Alors on le donne à quelqu'un. L'enfant colorie un rond.",
        blocs: [tri({ n: 5, h: 690, headH: 136, colPx: 92, leadW: 136, cols: [['repare', 'on répare', 'o:ico-outils2'], ['donne', 'on donne', 'o:ico-donne']], pools: [['aChaussettetrou', 'aLivreDechire', 'aBoutonTombe', 'aPneuPlat', 'aChaise'], ['dManteau', 'dLivre', 'dPuzzle', 'dBottes', 'dVelo']] })], parler: "À qui peut-on donner un manteau trop petit ? À un cousin, à une association, à la bourse aux vêtements…" },
      { faire: "Lisez la question et les trois réponses, une par doigt. L'enfant entoure le numéro. Il dessine ensuite un objet qu'il voudrait réparer et montre comment.",
        blocs: [ecoute({ n: 4, k: 3, h: 480, leadW: 130, bank: [
          { q: 'Le jouet est cassé en mille morceaux et on ne peut plus le réparer. Que fait-on ?', r: "on demande à un adulte où le jeter ou l'apporter", x: ['on le laisse dans la rue', "on le jette dans la rivière"], lead: 'o:jouetcasse' }, { q: 'Pourquoi réparer au lieu de jeter ?', r: 'pour faire moins de déchets', x: ['pour avoir plus de travail', 'pour aller plus vite'], lead: 'o:ico-outils2' }, { q: 'Karim a une chaussette toute seule. Que peut-il en faire ?', r: 'une marionnette', x: ['une chaussure', 'une écharpe'], lead: 'accessories/sock' }, { q: 'Le manteau de Léa est trop petit et tout propre. Que fait-elle ?', r: 'elle le donne', x: ['elle le jette', 'elle le coupe en morceaux'], lead: 'o:manteaupetit' },
          { q: "Le pot de confiture est vide. À quoi peut-il servir ?", r: 'à ranger des perles', x: ['à taper sur un clou', 'à rien du tout'], lead: 'kitchen tools/jar' }, { q: 'Le livre de la classe est déchiré. Que fait-on en premier ?', r: "on le montre à l'adulte pour le réparer", x: ['on arrache les autres pages', 'on le cache'], lead: 'o:livredechire' }, { q: 'Que peut devenir une boîte à œufs vide ?', r: 'un petit pot pour les semis', x: ['une assiette pour la soupe', 'un parapluie'], lead: 'o:boiteoeufs' }, { q: "La roue du petit camion s'est détachée. Que fait-on ?", r: 'on garde la roue et on la remet', x: ['on jette tout de suite le camion', 'on jette seulement la roue'], lead: 'o:camionroue' },
        ] }), dessin({ labs: ['Je voudrais réparer…'], h: 186 })], parler: "Quel objet de la classe pourrions-nous réparer ensemble ?" },
    ],
  });

add({ pailleM: ['de la paille', 'o:paille'], tigesCreuses: ['des tiges creuses', 'o:tiges'], pommesPin: ['des pommes de pin', 'winter/pinecone'], ecorces: ['des morceaux d’écorce', 'o:ecorces'], feuillesSeches: ['des feuilles sèches', 'miscellaneous/leaf'], brindilles: ['des brindilles', 'o:brindille'], sacPl: ['un sac en plastique', 'o:sachet'], billes: ['des billes de verre', 'o:billesverre'], couvert: ['une fourchette', 'around the house/fork'], canetteX: ['une canette vide', 'o:canette'], jouetPl: ['un robot', 'toys/robot'], bouchonPl: ['une bouteille en plastique', 'At the Supermarket/water'] });
const ABRIPOT = [['le pot de fleurs est vide', 'o:pot#1'], ['on le remplit de paille', 'o:pot#2'], ['on noue une ficelle en croix pour tenir la paille', 'o:pot#3'], ["on l'accroche à l'envers, tout près du tronc", 'o:pot#4']];
const ABRICAISSE = [['la caissette est vide', 'o:caisse#1'], ["on met les écorces à l'étage du bas", 'o:caisse#2'], ["on met les pommes de pin à l'étage du milieu", 'o:caisse#3'], ["on met les tiges creuses tout en haut", 'o:caisse#4']];
p('K-071', 'abri', 'Un abri pour les petites bêtes de la cour',
  ["Remets la fiche dans l'ordre : écris 1, 2, 3, 4. Puis fabrique l'abri.", "Choisis ce qui vient de la nature. Remets la caissette dans l'ordre. Dessine votre abri.", 'Qui habite où ? Relie. Puis tiens le carnet pendant quatre semaines.'],
  "L'enfant fabrique un abri pour les petites bêtes : il choisit des matériaux naturels, suit la fiche en images et observe, semaine après semaine, qui s'y installe.", 'Fabriquer un abri et observer les petites bêtes.',
  {
    but: "Aider les petites bêtes à trouver un abri, en choisissant ce qui convient à chacune.",
    attention: "On regarde sans toucher. Les abeilles solitaires sont paisibles, mais on ne met pas les doigts dans les tiges. L'adulte coupe les tiges et accroche l'abri.",
    lv: [
      { faire: "Racontez : le perce-oreille aime dormir le jour dans la paille, à l'abri de la lumière. L'enfant remet les quatre étapes dans l'ordre, puis vous fabriquez l'abri ensemble.",
        blocs: [ordre({ cols: 2, h: 690, seqs: [ABRIPOT.map(([w, q]) => ({ w, p: q }))] })], savoir: "Malgré son nom, le perce-oreille n'entre pas dans les oreilles. Il mange des pucerons.", parler: "Pourquoi accroche-t-on le pot à l'envers ?" },
      { faire: "Nommez les images : l'enfant entoure les quatre matériaux qui viennent de la nature. Il remet ensuite les étapes de la caissette dans l'ordre : on commence par le bas. À la fin, il dessine l'abri de la classe.",
        blocs: [tous({ need: 4, n: 8, cols: 4, h: 280, picMax: 112, say: "Qu'est-ce qui vient de la nature et peut remplir l'abri ?", yes: ['pailleM', 'tigesCreuses', 'pommesPin', 'ecorces', 'feuillesSeches', 'brindilles', 'mousse', 'fHetre'], no: ['sacPl', 'billes', 'couvert', 'canetteX', 'jouetPl', 'bouchonPl', 'reglePlastique', 'clouFer'] }), ordre({ cols: 4, h: 250, seqs: [ABRICAISSE.map(([w, q]) => ({ w, p: q }))] }), dessin({ labs: ['Notre abri'], h: 126 })], parler: "Où placer la caissette ? Au soleil, à l'abri de la pluie." },
      { faire: "Nommez la petite bête et dites ce qu'elle aime. L'enfant la relie à l'endroit qui lui convient. Le carnet dure quatre semaines : une fois par semaine, il va voir l'abri et dessine qui est là, ou une case vide.",
        blocs: [relie({ n: 4, h: 440, picMax: 100, fixe: true, pairs: [{ l: 'perceOreille', r: ['le pot rempli de paille', 'o:pot#4'], say: 'Le perce-oreille se cache dans la paille pendant le jour.' }, { l: 'abeilleSol', r: ['les tiges creuses, au soleil', 'o:tiges'], say: "L'abeille solitaire pond dans un petit tube creux." }, { l: 'coccinelle', r: ['les pommes de pin', 'o:etagepin'], say: "La coccinelle passe l'hiver entre les écailles, bien serrée." }, { l: 'cloporte', r: ['les écorces, au sol et à l’ombre', 'o:ecorces'], say: "Le cloporte aime l'ombre et le bois humide, par terre." }] }), dessin({ labs: ['Semaine 1', 'Semaine 2', 'Semaine 3', 'Semaine 4'], h: 226 })], parler: "Et si personne ne vient ? Il faut parfois attendre plusieurs mois." },
    ],
  }, { slug: 'home-for-minibeasts', exerciseType: 'habitats', point: 'K:home-for-minibeasts', needs: 'fr-science-11', strand: 'Life Science', skillEn: 'Build a shelter and watch which minibeasts move in', en: ['A Home for the Minibeasts of the Schoolyard', 'Put the build sheet in order: write 1, 2, 3, 4. Then make the shelter.', 'Choose what comes from nature. Put the steps of the box in order. Draw your shelter.', 'Who lives where? Draw a line. Then keep the log for four weeks.'] });

module.exports = LIST;
