/**
 * _fr-world-k-modes-a.js: the French grande section pages of batch fr-world-k, part a (sciences: l'automne, mon corps, des
 * objets pour faire, prendre soin de moi). One entry: p(type, mode, title, [level 1, 2, 3], skill, short skill, the page).
 * The words stand in data/sach/fr-world-k.js, the drawings in _fr-world-k-art.js, the blocks in _fr-world-k-kit.js.
 */
'use strict';
const K = require('./_fr-world-k-kit.js');
const { choix, tri, juge, dire, ecoute, ordre, tous, relie, dessin, libre, add, FW, pic, W, T, svgBox, cell, optCell, num, esc, ty } = K;
add(require('../../../data/sach/fr-world-k.js').D);
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, neu) => LIST.push({ id, mode, title, lv, full, short, spec: { titre: title, ...spec }, ...(neu ? { neu } : {}) });
const VIF = 'Les images qui ne sont pas sûres se discutent : on peut toujours aller vérifier dehors ou dans un livre.';

/* ================================================================ 1. l'automne : feuilles, fruits et petites bêtes */
const FEUILLES = ['fChene', 'fHetre', 'fTilleul', 'fMarron', 'fBouleau', 'fErable'], FRUITS = ['gland', 'marron', 'faine', 'noix', 'samare', 'tilleulFruit'], AUTRES = ['plume', 'caillou', 'coquille', 'champignon', 'mousse'];
/** a leaf and a fruit are read aloud with the same words, « Cela vient du chêne. »: the child looks to tell which it is */
const VIENT = { fChene: 'du chêne', fHetre: 'du hêtre', fTilleul: 'du tilleul', fMarron: 'du marronnier', fBouleau: 'du bouleau', fErable: "de l'érable", gland: 'du chêne', marron: 'du marronnier', faine: 'du hêtre', noix: 'du noyer', samare: "de l'érable", tilleulFruit: 'du tilleul' };
const DU = (l) => l.map((t) => ({ t, say: `Cela vient ${VIENT[t]}.` }));
p('K-745', 'automne', "Promenade d'automne : feuille, graine ou fruit ?",
  ["Feuille, ou bien graine ou fruit ? Colorie le rond.", "Feuille, graine ou fruit, ou bien autre chose ? Colorie le rond.", "Relie ce qui vient du même arbre. Puis dessine une trouvaille de la cour."],
  "L'enfant trie ce qu'il ramasse en automne : feuilles, graines et fruits des arbres, autres trouvailles. Puis il retrouve la feuille et le fruit du même arbre.", "Trier les feuilles, les graines et les fruits d'automne.",
  {
    but: "Trier ce que l'on ramasse en automne et retrouver ce qui vient d'un même arbre.",
    attention: "On ne met rien à la bouche : le marron et la faîne crue ne se mangent pas.",
    lv: [
      { faire: "Sortez avec un petit sac et ramassez. En classe, posez vos trouvailles à côté des images. Lisez la phrase de chaque ligne : elle dit l'arbre. L'enfant regarde, nomme ce qu'il voit et colorie le rond sous la bonne colonne.",
        blocs: [tri({ n: 6, h: 690, cols: [['feuille', 'feuille', 'o:feuilles'], ['fruit', 'graine ou fruit', 'o:graines-arbre']], pools: [DU(FEUILLES), DU(FRUITS)] })],
        parler: "Où sont les graines dans l'arbre avant de tomber ? Pourquoi l'écureuil les cherche-t-il ?" },
      { faire: "Lisez la phrase de la ligne. La troisième colonne est pour ce qui n'est ni une feuille, ni une graine, ni un fruit. L'enfant colorie un seul rond par ligne et dit pourquoi.",
        blocs: [tri({ n: 6, h: 690, cols: [['feuille', 'feuille', 'o:feuilles'], ['fruit', 'graine ou fruit', 'o:graines-arbre'], ['autre', 'autre chose', 'o:trouvailles']], pools: [DU(FEUILLES), DU(FRUITS), AUTRES] })],
        parler: "Une plume, d'où vient-elle ? Et la coquille ? Trouvez-leur un nom de boîte." },
      { faire: "Nommez l'arbre de chaque feuille : le chêne, le hêtre… L'enfant cherche ce qui tombe du même arbre et trace un trait d'un point à l'autre. Il dessine ensuite une trouvaille de la cour.",
        blocs: [relie({ n: 3, h: 440, picMax: 130, pairs: [{ l: 'fChene', r: 'gland', say: 'La feuille du chêne : que donne le chêne en automne ?' }, { l: 'fHetre', r: 'faine', say: 'La feuille du hêtre : que donne le hêtre ?' }, { l: 'fMarron', r: 'marron', say: 'La feuille du marronnier : que trouve-t-on dessous ?' }, { l: 'fTilleul', r: 'tilleulFruit', say: 'La feuille du tilleul : que donne le tilleul ?' }, { l: 'fErable', r: 'samare', say: "La feuille de l'érable : quelle graine tourne dans l'air en tombant ?" }, { l: 'rameauPin', r: 'pomDePin', say: 'La branche du pin, avec ses longues aiguilles : que trouve-t-on dessous ?' }] }), dessin({ labs: ['Ma trouvaille'], h: 220 })],
        parler: 'Connaissez-vous un autre arbre de la cour ? Que laisse-t-il tomber ?' },
    ],
  });

const SAIS = { automne: "C'est l'automne. Comment est", hiver: "C'est l'hiver. Comment est", printemps: "C'est le printemps. Comment est", ete: "C'est l'été. Comment est" }, ARB = { marronnier: 'le marronnier', pommier: 'le pommier' };
add(Object.fromEntries(Object.keys(ARB).flatMap((a) => Object.keys(SAIS).map((s) => [`${a}-${s}`, [`${ARB[a]} ${{ automne: 'en automne', hiver: 'en hiver', printemps: 'au printemps', ete: 'en été' }[s]}`, `t:${a}-${s}`]]))));
const arbre = (a, s, more = {}) => ({ say: `${SAIS[s]} ${ARB[a]} ?`, r: `${a}-${s}`, x: Object.keys(SAIS).filter((q) => q !== s).map((q) => `${a}-${q}`), ...more });
p('K-962', 'arbre', "L'arbre de la cour, une saison après l'autre",
  ["Regarde le temps qu'il fait. Comment est l'arbre ? Entoure-le.", "L'automne est le numéro 1. Écris la suite des saisons : 2, 3, 4.", "Écoute. De quel arbre parle-t-on, et en quelle saison ? Entoure-le."],
  "L'enfant observe un arbre toute l'année : feuilles dorées en automne, branches nues en hiver, fleurs au printemps, feuilles vertes en été. Il range les saisons.", "Suivre un arbre au fil des quatre saisons.",
  {
    sans: ['lov'],
    but: "Voir qu'un même arbre change avec les saisons, et que tout recommence chaque année.",
    lv: [
      { faire: "Choisissez l'arbre que la classe ira voir toute l'année. Dites la saison de chaque ligne ; l'enfant regarde l'image de gauche, puis entoure l'arbre qui va avec.",
        blocs: [choix({ n: 4, h: 690, picMax: 138, leadW: 176, free: true, noms: false, bank: Object.keys(SAIS).flatMap((s, i) => [arbre('marronnier', s, { lead: 's:' + s + '#' + i }), arbre('pommier', s, { lead: 's:' + s + '#' + (i + 3) })]) })],
        parler: "Comment est notre arbre aujourd'hui ? Qu'est-ce qui a changé depuis la dernière fois ?" },
      { faire: "L'automne, la saison de la rentrée, porte déjà le numéro 1 : montrez-le. L'enfant cherche ensuite l'hiver, le printemps et l'été, et il écrit 2, 3 et 4. Demandez ce qui vient après l'été.",
        blocs: [ordre({ cols: 2, h: 690, given: 1, seqs: Object.keys(ARB).map((a) => ['automne', 'hiver', 'printemps', 'ete'].map((s) => ({ w: s === 'ete' ? "l'été" : s === 'printemps' ? 'le printemps' : s === 'hiver' ? "l'hiver" : "l'automne", p: `t:${a}-${s}` }))) })],
        parler: "Et après l'été ? Pourquoi dit-on que les saisons tournent ?" },
      { faire: "Lisez la phrase entière avant que l'enfant cherche : il doit retenir l'arbre et la saison. À la fin, il dessine l'arbre de la cour tel qu'il est aujourd'hui.",
        blocs: [choix({ n: 3, k: 4, h: 440, picMax: 126, free: true, noms: false, bank: [
          { say: 'Il porte des pommes rouges.', r: 'pommier-automne', x: ['pommier-printemps', 'pommier-hiver', 'marronnier-automne', 'marronnier-ete'] },
          { say: "Ses feuilles sont devenues brunes et ses marrons tombent.", r: 'marronnier-automne', x: ['pommier-automne', 'marronnier-hiver', 'marronnier-ete', 'pommier-ete'] },
          { say: 'Il est couvert de petites fleurs roses et blanches.', r: 'pommier-printemps', x: ['marronnier-printemps', 'pommier-ete', 'pommier-hiver', 'marronnier-automne'] },
          { say: 'Ses fleurs sont dressées comme des bougies blanches.', r: 'marronnier-printemps', x: ['pommier-printemps', 'marronnier-ete', 'marronnier-hiver', 'pommier-automne'] },
          { say: "Son tronc est bien droit. Il n'a plus de feuilles, mais il est vivant : il attend le printemps.", r: 'marronnier-hiver', x: ['pommier-hiver', 'marronnier-automne', 'pommier-printemps'] },
          { say: "Son tronc est penché. Ses branches sont toutes nues.", r: 'pommier-hiver', x: ['marronnier-hiver', 'pommier-automne', 'marronnier-printemps'] },
        ] }), dessin({ labs: ["Notre arbre aujourd'hui"], h: 226 })],
        attention: "En hiver, l'arbre n'est pas mort : ses bourgeons sont déjà sur les branches. Allez les regarder de près.",
        parler: "Que verra-t-on sur notre arbre la prochaine fois ?" },
    ],
  });

const SOUS = ['carotte', 'patate', 'betterave', 'radis', 'panais'], SURPL = ['tomate', 'courge', 'haricots', 'aubergine', 'poivron', 'concombre', 'fraise', 'petitsPois'], SURARB = ['pomme', 'poire', 'prune', 'cerise', 'figue', 'peche', 'abricot', 'noix'];
p('K-964', 'oupousse', "Où ça pousse ? Sous la terre, sur la plante, sur l'arbre",
  ["Ça pousse sous la terre ou sur un arbre ? Colorie le rond.", "Sous la terre, sur une plante du potager ou sur un arbre ? Colorie le rond.", "Lequel ne pousse pas au même endroit que les autres ? Entoure-le."],
  "L'enfant cherche où pousse ce que l'on récolte : sous la terre, comme la carotte, sur une plante du potager, comme la tomate, ou sur un arbre, comme la pomme.", "Savoir où poussent les fruits et les légumes.",
  {
    but: "Savoir où poussent les légumes et les fruits que l'on récolte.",
    lv: [
      { faire: "Montrez si possible une carotte avec ses fanes. Nommez l'image de chaque ligne ; l'enfant colorie le rond sous la bonne colonne.",
        blocs: [tri({ n: 5, h: 690, headH: 130, colPx: 88, cols: [['terre', 'sous la terre', 'o:sousterre'], ['arbre', 'sur un arbre', 'o:surarbre']], pools: [SOUS.concat('oignon'), SURARB] })],
        parler: 'Comment récolte-t-on une carotte ? Et une pomme ?' },
      { faire: "La colonne du milieu est pour les petites plantes du potager : on cueille le légume ou le fruit sur la plante. Nommez l'image ; l'enfant colorie un rond.",
        blocs: [tri({ n: 6, h: 690, headH: 124, colPx: 80, cols: [['terre', 'sous la terre', 'o:sousterre'], ['plante', 'sur une petite plante', 'o:surplante'], ['arbre', 'sur un arbre', 'o:surarbre']], pools: [SOUS, SURPL, SURARB] })],
        parler: "Qu'avez-vous déjà vu pousser ? Où était-ce ?" },
      { faire: "Dites les quatre noms de la ligne. L'enfant réfléchit : où pousse chacun ? Il entoure celui qui ne pousse pas au même endroit que les trois autres, et il explique.",
        blocs: [choix({ n: 5, k: 4, h: 690, picMax: 112, bank: [
          { r: 'carotte', x: ['pomme', 'poire', 'cerise'], key: 'la carotte pousse sous la terre, les autres sur un arbre' }, { r: 'tomate', x: ['betterave', 'radis', 'panais'], key: 'la tomate pousse sur une petite plante, les autres sous la terre' },
          { r: 'prune', x: ['courge', 'haricots', 'concombre'], key: 'la prune pousse sur un arbre, les autres sur une petite plante' }, { r: 'patate', x: ['aubergine', 'poivron', 'petitsPois'], key: 'la pomme de terre pousse sous la terre, les autres sur une petite plante' },
          { r: 'fraise', x: ['abricot', 'peche', 'figue'], key: 'la fraise pousse sur une petite plante, les autres sur un arbre' }, { r: 'radis', x: ['noix', 'figue', 'prune'], key: 'le radis pousse sous la terre, les autres sur un arbre' },
          { r: 'cerise', x: ['tomate', 'fraise', 'poivron'], key: 'les cerises poussent sur un arbre, les autres sur une petite plante' }, { r: 'courge', x: ['patate', 'carotte', 'betterave'], key: 'la citrouille pousse sur une petite plante, les autres sous la terre' },
          { r: 'poire', x: ['aubergine', 'haricots', 'petitsPois'], key: 'la poire pousse sur un arbre, les autres sur une petite plante' }, { r: 'concombre', x: ['pomme', 'peche', 'abricot'], key: 'le concombre pousse sur une petite plante, les autres sur un arbre' },
        ].map((x) => ({ say: 'Lequel ne pousse pas au même endroit que les autres ?', ...x })) })],
        parler: "Et la salade ? On la coupe au ras du sol. Dans quelle boîte la mettriez-vous ?" },
    ],
  });
add({ oignon: ['un oignon', 'vegetables/onion'] });

const SIX = ['coccinelle', 'fourmi', 'abeille', 'papillon', 'bourdon', 'libellule', 'sauterelle', 'guepe'], ZERO = ['escargot', 'limace', 'ver', 'escargotBois'], HUIT = ['araignee', 'araignee2', 'cloporte', 'millePattes'];
p('K-973', 'pattes', 'Les petites bêtes : combien de pattes ?',
  ["Compte les pattes. Quelle petite bête en a six ? Entoure-la.", "Pas de pattes, six pattes ou huit et plus ? Colorie le rond.", 'Écoute la devinette. Qui suis-je ? Entoure la petite bête.'],
  "L'enfant observe les petites bêtes de la cour et compte leurs pattes : aucune pour l'escargot, six pour la fourmi, huit pour l'araignée, bien plus pour le cloporte.", 'Comparer les petites bêtes en comptant leurs pattes.',
  {
    but: "Regarder de près les petites bêtes et les ranger d'après le nombre de leurs pattes.",
    attention: "On regarde sans écraser. On soulève la pierre doucement, puis on la remet. On se lave les mains après.",
    lv: [
      { faire: "Regardez avec une loupe si vous le pouvez. Nommez les images de la ligne. L'enfant compte les pattes avec le doigt et entoure la petite bête qui en a six.",
        blocs: [choix({ n: 4, k: 3, h: 690, picMax: 138, free: false, bank: SIX.map((r, i) => ({ say: ['Qui a six pattes ?', 'Compte bien : laquelle a six pattes ?', 'Trois pattes de chaque côté : où est-elle ?', 'Cherche les six pattes.'][i % 4], r, x: ZERO.concat(HUIT) })) })],
        parler: "Celles qui ont six pattes s'appellent des insectes. En avez-vous déjà vu dans la cour ?" },
      { faire: "Nommez la petite bête. L'enfant compte : zéro, six, ou huit et plus. Il colorie le rond sous le bon nombre.",
        blocs: [tri({ n: 6, h: 690, headH: 112, cols: [['zero', 'pas de pattes', 'o:nb#0'], ['six', '6 pattes', 'o:nb#6'], ['huit', '8 ou plus', 'o:nb#8']], pools: [ZERO, SIX, HUIT] })],
        attention: "Le cloporte a quatorze pattes. Il n'est pas un insecte : c'est un cousin du crabe. Le mille-pattes n'en a pas mille !",
        parler: "Comment l'escargot avance-t-il sans pattes ?" },
      { faire: "Lisez la devinette deux fois. L'enfant peut lever un doigt par patte. Il entoure la petite bête, puis il invente une devinette pour un camarade.",
        blocs: [choix({ n: 4, k: 4, h: 520, picMax: 112, free: true, bank: [
          { say: "J'ai huit pattes et je tisse une toile.", r: 'araignee2', x: ['fourmi', 'escargot', 'libellule', 'ver'] }, { say: "J'ai six pattes et des points noirs sur le dos.", r: 'coccinelle', x: ['araignee', 'bourdon', 'limace', 'cloporte'] },
          { say: "Je n'ai pas de pattes et je porte ma maison sur mon dos.", r: 'escargotBois', x: ['ver', 'coccinelle', 'cloporte', 'araignee'] }, { say: "Je n'ai pas de pattes et je creuse des galeries dans la terre.", r: 'ver', x: ['millePattes', 'limace', 'fourmi', 'cloporte'] },
          { say: "J'ai six pattes et je bois le nectar des fleurs. Mes ailes sont jaunes et grandes.", r: 'papillon', x: ['guepe', 'libellule', 'araignee', 'chenille'] }, { say: "J'ai quatorze pattes et je me cache sous le bois humide.", r: 'cloporte', x: ['fourmi', 'araignee', 'coccinelle', 'limace'] },
          { say: "J'ai six pattes et je saute très loin dans l'herbe.", r: 'sauterelle', x: ['escargot', 'papillon', 'millePattes', 'ver'] }, { say: "J'ai six pattes, pas d'ailes, et je vis avec des milliers de sœurs.", r: 'fourmi', x: ['bourdon', 'araignee', 'libellule', 'escargot'] },
        ] }), dessin({ labs: ['Une petite bête et ses pattes'], h: 150 })],
        parler: 'Quelle petite bête avez-vous vue de tout près ? Que faisait-elle ?' },
    ],
  });

const DORT = ['herisson', 'chauveSouris', 'grenouille', 'escargot', 'lezard', 'tortue'], PART = ['hirondelle', 'grue', 'coucou'], RESTE = ['renard', 'lievre', 'mesange', 'merle', 'ecureuil', 'hibou'];
add({ tortue: ["une tortue d'Hermann", 'pets/tortoise'] });
p('K-963', 'hiver', "Les animaux se préparent pour l'hiver",
  ["Écoute. Quel animal fait cela en hiver ? Entoure-le.", "En hiver, dort-il, part-il ou reste-t-il actif ? Colorie le rond.", "Écoute la question et les trois réponses. Entoure le bon numéro."],
  "L'enfant découvre comment les animaux passent l'hiver : le hérisson dort, l'hirondelle part en Afrique, l'écureuil et la mésange restent et cherchent à manger.", "Découvrir comment les animaux passent l'hiver.",
  {
    sans: ['lov'],
    but: "Comprendre que chaque animal a sa façon de passer l'hiver : dormir, partir ou rester.",
    lv: [
      { faire: "Lisez la phrase, puis nommez les trois animaux. L'enfant entoure celui dont on parle.",
        blocs: [choix({ n: 4, k: 3, h: 690, picMax: 138, bank: [
          { say: "Cet animal dort tout l'hiver, en boule sous un tas de feuilles.", r: 'herisson', x: ['mesange', 'renard', 'vache', 'lapin'] }, { say: "Cet animal s'envole vers l'Afrique avant le froid.", r: 'hirondelle', x: ['poule', 'mesange', 'herisson', 'merle'] },
          { say: "Cet animal a caché des noisettes. Il les cherche quand il a faim.", r: 'ecureuil', x: ['hirondelle', 'grenouille', 'poule', 'chat'] }, { say: "Cet animal dort la tête en bas, dans une grotte ou une cave.", r: 'chauveSouris', x: ['merle', 'mouton', 'chien', 'mesange'] },
          { say: 'Cet animal ferme sa coquille et attend le printemps.', r: 'escargot', x: ['lievre', 'cheval', 'merle', 'chat'] }, { say: 'Cet animal chasse les souris, même dans la neige.', r: 'renard', x: ['grenouille', 'chevre', 'lezard', 'lapin'] },
          { say: "Cet animal reste au jardin et mange des graines à la mangeoire.", r: 'mesange', x: ['coucou', 'vache', 'herisson', 'loup'] }, { say: "Cet animal s'endort au fond de la mare ou sous des feuilles.", r: 'grenouille', x: ['hibou', 'mouton', 'chien', 'poule'] },
        ] })],
        parler: 'Et nous, que faisons-nous quand il fait très froid ?' },
      { faire: "Nommez l'animal et laissez l'enfant proposer. Aidez avec une phrase : « L'hirondelle ne trouve plus d'insectes ici. » Il colorie un rond par ligne.",
        blocs: [tri({ n: 6, h: 690, sizes: [[2, 2, 2], [2, 1, 3]], headH: 124, colPx: 78, cols: [['dort', 'il dort', 'o:h-dort'], ['part', 'il part', 'o:h-part'], ['reste', 'il reste actif', 'o:h-reste']], pools: [DORT, PART, RESTE] })],
        savoir: "L'écureuil dort beaucoup quand il fait froid, mais il sort chaque jour ou presque pour manger ses réserves : il reste actif. Le lézard des murailles sort parfois au soleil, même en hiver. Certaines grues passent l'hiver en France ; la plupart vont plus au sud.",
        parler: "Pourquoi l'hirondelle ne reste-t-elle pas ? Que mange-t-elle ?" },
      { faire: "Lisez la question et les trois réponses, une par doigt. L'enfant entoure le numéro et explique. Il dessine ensuite un animal en hiver, là où il se trouve.",
        blocs: [ecoute({ n: 4, k: 3, h: 500, leadW: 130, bank: [
          { q: "Pourquoi le hérisson mange-t-il beaucoup en automne ?", r: 'parce qu’il ne mangera pas en dormant', x: ['pour courir plus vite', "parce qu'il va partir en Afrique"], lead: 'forest creatures/hedgehog' }, { q: "Pourquoi l'hirondelle s'en va-t-elle ?", r: "parce qu'il n'y a presque plus d'insectes à manger", x: ["parce qu'elle a perdu son nid", "pour dormir tout l'hiver dans une grotte"], lead: 'birds 2/swallow' },
          { q: "Pourquoi l'écureuil enterre-t-il des glands et des noisettes ?", r: 'pour avoir à manger en hiver', x: ['pour jouer', 'pour faire pousser des arbres'], lead: 'su/ekorre' }, { q: "Comment la mésange a-t-elle moins froid ?", r: 'elle gonfle ses plumes', x: ["elle dort tout l'hiver", 'elle perd ses plumes'], lead: 'su/meise' },
          { q: "Que faut-il faire si l'on trouve un hérisson endormi sous les feuilles ?", r: 'le laisser dormir sans le toucher', x: ['le réveiller pour lui donner à manger', "l'emporter en classe, au chaud"], lead: 'o:h-dort' }, { q: "Comment le lièvre reste-t-il au chaud ?", r: 'son pelage devient plus épais', x: ["il dort tout l'hiver", 'il part dans un pays chaud'], lead: 'su/hare' },
          { q: 'Où dort la grenouille en hiver ?', r: 'au fond de la mare ou sous des feuilles', x: ["dans un nid, en haut d'un arbre", 'dans la neige'], lead: 'forest creatures/frog' }, { q: "Que font les grues quand elles partent ?", r: 'elles volent ensemble, en grand groupe', x: ['elles se cachent dans la mare', 'elles partent chacune de leur côté'], lead: 'su/kranich' },
        ] }), dessin({ labs: ['Un animal en hiver'], h: 166 })],
        parler: "Comment peut-on aider les animaux de la cour en hiver ? Un tas de feuilles, de l'eau, des graines…" },
    ],
  });

/* ================================================================ 2. mon corps bouge */
const ART7 = { cou: 'le cou', epaule: "l'épaule", coude: 'le coude', poignet: 'le poignet', hanche: 'la hanche', genou: 'le genou', cheville: 'la cheville' };
const CRAY = [['rouge', '#D9534F'], ['bleu', '#4A7BD0'], ['vert', '#5FAF5B'], ['jaune', '#F4C542'], ['orange', '#F08A3C'], ['violet', '#8E6CC5'], ['marron', '#8B5E3C']];
/** the child with rings on the joints; the adult says which crayon goes on which joint */
const articul = (joints, h) => libre((env) => {
  const v = K.SV.noOf(env.ctx), list = K.pairRng(env.ctx, 'artic').shuffle(joints.slice()), order = v % 2 ? list : list.slice().reverse(), n = order.length, cr = CRAY.slice(0, n).map((_, i, a) => a[(i + v) % n]), w = 300;
  const strip = order.map((j, i) => cell(FW.obj('crayon', 48, cr[i][1]) + `<span class="vk-dot" data-dk-box style="width:34px;height:34px;flex-shrink:0;background:${cr[i][1]}"></span>`, 'height:76px;gap:8px;padding:4px', `data-fwk-joint="${j}" data-fwk-crayon="${cr[i][0]}"`)).join('');
  return { rows: 0, html: `<div style="display:flex;gap:26px;align-items:center;justify-content:center;width:${W}px;height:${h}px"><div style="line-height:0">${FW.corps(joints, Math.floor(h * 0.62), h, v)}</div><div style="display:grid;grid-template-columns:${n > 4 ? '1fr 1fr' : '1fr'};gap:12px;width:${n > 4 ? 280 : 170}px">${strip}</div></div>`, say: order.map((j, i) => `Crayon ${cr[i][0]} : ${ART7[j]}.`), key: [order.map((j, i) => `${ART7[j]}, ${cr[i][0]}`).join(' · ')], words: order.map((j, i) => j + cr[i][0]) };
});
const PLIE = [['plié', (px) => FW.obj('ico-plie', px)], ['tendu', (px) => FW.obj('ico-tendu', px)]];
p('K-001', 'articulations', 'Où mon corps se plie',
  ['Montre la partie sur toi, puis sur le dessin. Colorie son rond.', 'Montre la partie sur toi, puis sur le dessin. Colorie son rond avec le bon crayon.', "Est-ce plié ou tendu ? Entoure le bon signe. Puis dessine-toi assis."],
  "L'enfant plie et tend son corps, puis montre et nomme les articulations : cou, épaule, coude, poignet, hanche, genou et cheville, sur lui et sur un dessin.", 'Trouver et nommer les endroits où le corps se plie.',
  {
    but: 'Sentir et nommer les endroits où le corps se plie : les articulations.',
    lv: [
      { faire: "Debout, pliez et tendez le bras : ça se plie au coude. Faites de même avec le genou et le cou. Dites ensuite la couleur et le mot ; l'enfant colorie le rond sur le dessin (un seul côté suffit).",
        blocs: [articul(['cou', 'coude', 'genou'], 690)], parler: "Essayez de marcher sans plier les genoux. Que se passe-t-il ?" },
      { faire: "Pliez et tendez chaque partie avant de la chercher sur le dessin. Dites la couleur et le mot ; l'enfant colorie le rond, d'un côté ou des deux.",
        blocs: [articul(['cou', 'epaule', 'coude', 'poignet', 'genou', 'cheville'], 690)], attention: "Les doigts, les orteils et le dos se plient aussi : si un enfant le dit, il a raison.", parler: 'Quelle partie pliez-vous pour boire ? Pour lacer votre chaussure ?' },
      { faire: "L'enfant prend d'abord la même pose que l'enfant de l'image, puis il répond : le premier signe veut dire plié, le second veut dire tendu. Ajoutez le mot « hanche » : on la plie pour s'asseoir.",
        blocs: [juge({ n: 4, cols: 2, h: 470, signs: PLIE, bank: [
          { p: 's:a-coudeplie', ok: true, say: 'Elle boit. Son coude est-il plié ou tendu ?' }, { p: 's:a-brastendus', ok: false, say: 'Il fait le T. Ses coudes sont-ils pliés ou tendus ?' }, { p: 's:a-genouleve', ok: true, say: 'Elle lève une jambe. Le genou levé est-il plié ou tendu ?' }, { p: 's:a-coupdepied', ok: false, say: 'Il lance le pied dans le ballon. Son genou est-il plié ou tendu ?' },
          { p: 's:a-accroupi', ok: true, say: "Elle s'accroupit. Ses genoux sont-ils pliés ou tendus ?" }, { p: 's:a-brasenlair', ok: false, say: 'Elle touche le ciel. Ses coudes sont-ils pliés ou tendus ?' }, { p: 's:a-mainshanches', ok: true, say: 'Elle a les mains sur les hanches. Ses coudes sont-ils pliés ou tendus ?' }, { p: 's:a-debout', ok: false, say: 'Il est debout, bien droit. Ses genoux sont-ils pliés ou tendus ?' },
        ] }), dessin({ labs: ['Moi, assis sur une chaise'], h: 200 })],
        parler: "Sur votre dessin, montrez tous les endroits pliés : les hanches, les genoux, les coudes…" },
    ],
  }, { slug: 'joints-where-i-bend', exerciseType: 'human-body', point: 'K:joints-where-i-bend', needs: 'fr-science-1', strand: 'Life Science', skillEn: 'Find and name the joints: where my body bends', en: ['Where My Body Bends', 'Show your elbow, then find it on the drawing. Color each ring with the right crayon.', 'Show the joint on your body, then on the drawing. Color its ring with the right crayon.', 'Bent or straight? Circle the right sign. Then draw yourself sitting down.'] });

const POSES = ['t', 'hautbras', 'salut', 'assis', 'court', 'saute', 'hanches', 'marche'], POSEW = { t: 'les bras tendus sur les côtés', hautbras: 'les deux bras en l’air', salut: 'un bras plié qui salue', assis: 'assis', court: 'il court', saute: 'il saute, bras et jambes écartés', hanches: 'les mains sur les hanches', marche: 'il marche' };
add(Object.fromEntries(POSES.map((q) => ['pant-' + q, [`le pantin : ${POSEW[q]}`, 'o:pantin#' + q]])));
/** the pieces of the jumping jack to cut out, and small cards with the poses it can take */
const pantinFiche = (big, poses, h) => libre((env) => { const v = K.SV.noOf(env.ctx), cards = Array.from({ length: poses }, (_, i) => POSES.filter((q) => (big ? true : ['t', 'hautbras', 'saute', 'marche'].includes(q)))[(v * 3 + i * (big ? 3 : 1)) % (big ? 8 : 4)]); const uniq = [...new Set(cards)];
  return { html: `<div style="display:flex;flex-direction:column;gap:12px;width:${W}px"><div data-fwk-pieces="${big ? 9 : 5}" style="line-height:0">${FW.pieces(big, W, h - 176, v)}</div><div style="display:flex;gap:12px;justify-content:center">${uniq.map((q) => cell(FW.obj('enfant', 146, q + '|' + v), 'width:164px;height:160px;padding:4px', `data-fwk-pose="${q}"`)).join('')}</div></div>`, say: uniq.map((q) => 'Fais prendre cette pose au pantin : ' + POSEW[q] + '.'), words: uniq.concat('v' + v) }; });
const pantinBank = POSES.map((q, i) => ({ say: ['Quel pantin fait comme cet enfant ?', 'Trouve le pantin qui a la même pose.', 'Regarde les bras, puis les jambes. Quel pantin est pareil ?'][i % 3], lead: `o:enfant#${q}|${i}`, r: 'pant-' + q, x: POSES.filter((z) => z !== q).map((z) => 'pant-' + z) }));
p('K-003', 'pantin', "Le pantin articulé : je saute, je m'assois",
  ["Découpe le corps et les quatre membres. Attache-les. Fais prendre la pose au pantin.", "Découpe le corps et les huit morceaux. Attache les ronds de la même couleur. Fais la pose.", "Quel pantin fait comme l'enfant ? Entoure-le. Dessine deux poses à toi."],
  "L'enfant assemble un pantin articulé, bras, avant-bras, cuisses et jambes, puis lui fait prendre les poses de son propre corps : courir, sauter, saluer, s'asseoir.", 'Représenter les mouvements du corps avec un pantin.',
  {
    but: "Comprendre comment le corps bouge en fabriquant un pantin qui se plie aux mêmes endroits.",
    lv: [
      { faire: "Collez la feuille sur du papier épais avant de découper. L'adulte perce les ronds ; l'enfant pose chaque bras et chaque jambe sur le rond du corps et fixe l'attache parisienne. Il prend la pose de l'image, puis la donne au pantin.",
        blocs: [pantinFiche(false, 2, 690)], attention: 'Les attaches parisiennes ont des pointes : on les pose avec un adulte.', parler: "Votre bras a deux morceaux, celui du pantin un seul. Qu'est-ce que le pantin ne peut pas faire ?" },
      { faire: "Collez la feuille sur du papier épais. L'enfant assemble les ronds de la même couleur : le bras à l'épaule, l'avant-bras au coude, la cuisse à la hanche, la jambe au genou. L'adulte perce et pose les attaches avec lui.",
        blocs: [pantinFiche(true, 3, 690)], attention: 'Les attaches parisiennes ont des pointes : on les pose avec un adulte.', parler: 'Où le pantin se plie-t-il ? Et vous, où vous pliez-vous encore ? Au poignet, au cou, à la cheville…' },
      { faire: "L'enfant prend d'abord la pose de l'enfant de l'image. Il cherche ensuite le pantin qui a la même. Dans les cases du bas, il invente deux poses en quelques traits ; un camarade les fait prendre à son pantin.",
        blocs: [choix({ n: 3, k: 3, h: 460, picMax: 138, leadW: 150, free: true, noms: false, bank: pantinBank }), dessin({ labs: ['Pose 1', 'Pose 2'], h: 206 })], parler: 'Quelle pose est la plus difficile à garder sans bouger ?' },
    ],
  }, { slug: 'jointed-puppet-body-in-motion', exerciseType: 'human-body', point: 'K:body-in-motion', needs: 'fr-science-2', strand: 'Life Science', skillEn: 'Show how the body moves with a jointed paper puppet', en: ['The Jointed Puppet: I Run, I Jump, I Sit', 'Cut out the arms and legs. Fasten them to the body. Give the puppet the pose.', 'Cut out the eight pieces. Fasten the circles of the same color. Give the puppet the pose.', 'Which puppet moves like the child? Circle it. Draw two poses of your own.'] });

const AGES = [{ w: "le bébé vient de naître et dort dans un berceau", p: 's:age-bebe' }, { w: 'le bébé avance à quatre pattes', p: 's:age-quatrepattes' }, { w: "l'enfant apprend à marcher", p: 's:age-marche' }, { w: "l'enfant entre en petite section", p: 's:age-ps' }, { w: "l'enfant est en grande section", p: 's:age-gs' }];
const ages = (v, idx) => idx.map((i) => ({ w: AGES[i].w, p: AGES[i].p + '#' + v }));
add({ biberon: ['un biberon', 'o:biberon'], hochet: ['un hochet', 'o:hochet'], berceau: ['un lit à barreaux', 'furniture/crib'], poussette: ['une poussette', 'o:poussette'], velo2: ['un vélo à pédales', 'toys/bicycle'], cordeSauter: ['une corde à sauter', 'o:rep'], crayons: ['des feutres et des crayons', 'classroom/crayon'] });
p('G1-756', 'grandir', "De bébé à six ans : comme j'ai grandi !",
  ["L'enfant grandit. Écris 1, 2, 3 dans l'ordre.", "Du plus petit au plus grand : écris 1, 2, 3, 4, 5.", "Pour un bébé ou pour un enfant de grande section ? Colorie. Puis dessine-toi."],
  "L'enfant range les étapes de la croissance : bébé, à quatre pattes, il marche, petite section, grande section. Il dit ce qu'il sait faire maintenant.", 'Ranger les étapes de la vie, de bébé à six ans.',
  {
    but: "Comprendre que l'on grandit et que l'on apprend, chacun à son rythme.",
    attention: "Chacun a son histoire : tous les enfants n'ont pas de photo de bébé et n'ont pas marché au même âge. On ne compare pas, et personne n'est obligé de raconter.",
    lv: [
      { faire: "Regardez les trois images : c'est le même enfant. Demandez ce qu'il fait sur chacune. L'enfant écrit 1 sous l'image où il est le plus petit, puis 2 et 3.",
        blocs: [ordre({ cols: 1, h: 690, seqs: [0, 1, 2, 3, 4].map((v) => ages(v, [[0, 2, 4], [1, 2, 4], [0, 1, 3], [0, 2, 3], [1, 3, 4]][v])) })], parler: "Que savez-vous faire maintenant que vous ne saviez pas faire en petite section ?" },
      { faire: "C'est le même enfant, de sa naissance à la grande section. L'enfant raconte d'abord chaque image, puis il écrit les nombres de 1 à 5.",
        blocs: [ordre({ cols: 2, h: 690, last: 'Et plus tard ?', seqs: [0, 1, 2, 3, 4].map((v) => ages(v, [0, 1, 2, 3, 4])) })], parler: "Que saurez-vous faire l'an prochain, au CP ? Dessinez-le dans la dernière case." },
      { faire: "Nommez l'objet : qui s'en sert, un bébé ou un enfant de grande section ? L'enfant colorie un rond. Il se dessine ensuite tout petit et aujourd'hui ; il peut aussi inventer.",
        blocs: [tri({ n: 4, h: 440, cols: [['bebe', 'un bébé', 'o:ico-bebe'], ['gs', 'en grande section', 'o:ico-gs']], pools: [['biberon', 'hochet', 'berceau', 'poussette'], ['sac', 'velo2', 'cordeSauter', 'crayons', 'ciseaux']] }), dessin({ labs: ['Tout petit', "Aujourd'hui"], h: 226 })], parler: "Qu'as-tu appris sans aide ? Et avec l'aide de quelqu'un ?" },
    ],
  });

/* ================================================================ 3. des objets pour faire */
p('K-748', 'objets', "À quoi sert cet objet ? Qu'est-ce qui bouge ?",
  ["Écoute. De quel objet a-t-on besoin ? Entoure-le.", "Cet objet a-t-il une partie qui bouge ? Colorie le rond.", "L'objet manque. Lequel peut faire le même travail ? Entoure-le."],
  "L'enfant dit à quoi servent des objets de tous les jours, cherche ceux qui ont une partie mobile et trouve un autre objet capable de faire le même travail.", 'Dire à quoi sert un objet et ce qui bouge.',
  {
    but: "Dire à quoi sert un objet et observer comment il est fait.",
    lv: [
      { faire: "Posez quelques vrais objets sur la table. Lisez la phrase : l'enfant cherche l'objet qui convient et mime le geste.",
        blocs: [choix({ n: 5, k: 3, h: 690, picMax: 116, bank: [
          { say: 'Karim veut découper du papier.', r: 'ciseaux', x: ['cuillere', 'balai', 'peigne', 'louche'] }, { say: 'La porte est fermée. Inès veut entrer.', r: 'cle', x: ['fouet', 'regle', 'arrosoir', 'coussin'] }, { say: 'Papa bat les œufs du gâteau.', r: 'fouet', x: ['marteau', 'cle', 'metre', 'gomme'] }, { say: 'Il pleut. Jeanne ne veut pas être mouillée.', r: 'parapluie', x: ['echelle', 'fourchette', 'livre', 'balai'] },
          { say: 'Il fait noir dans la cave. Malo veut voir.', r: 'torche', x: ['pelle', 'assiette', 'pinces', 'crayon'] }, { say: 'Maman plante un clou dans la planche.', r: 'marteau', x: ['peigne', 'tasse', 'agrafeuse', 'cuillere'] }, { say: 'Il y a des miettes par terre.', r: 'balai', x: ['tournevis', 'cle', 'rouleau', 'velo'] }, { say: 'Les plantes de la classe ont soif.', r: 'arrosoir', x: ['ciseaux', 'livre', 'metre', 'fourchette'] },
          { say: 'Awa veut savoir combien la table est longue.', r: 'metre', x: ['bol', 'gomme', 'coussin', 'pelle'] }, { say: 'Papa veut cueillir les cerises tout en haut de l’arbre.', r: 'echelle', x: ['assiette', 'peigne', 'torche', 'tasse'] },
        ] })], parler: "Comment faisait-on avant d'avoir des lampes de poche ?" },
      { faire: "Manipulez de vrais objets : est-ce qu'une partie tourne, s'ouvre ou se plie ? À gauche, une partie bouge ; à droite, l'objet est d'un seul bloc. L'enfant montre avec le doigt ce qui bouge.",
        blocs: [tri({ n: 6, h: 690, headH: 124, colPx: 84, cols: [['bouge', 'une partie bouge', 'o:ico-bouge'], ['bloc', 'rien ne bouge', 'o:ico-bloc']], pools: [[{ t: 'ciseaux', key: 'les deux lames tournent autour de la vis' }, { t: 'parapluie', key: "il s'ouvre et se ferme" }, { t: 'pinces', key: "elle s'ouvre et se ferme" }, { t: 'velo', key: 'les roues et les pédales tournent' }, { t: 'agrafeuse', key: 'le haut se lève et se baisse' }, { t: 'porte', key: 'elle tourne, la poignée aussi' }, { t: 'reveil', key: 'les aiguilles tournent' }], ['cuillere', 'assiette', 'cle', 'regle', 'bol', 'fourchette', 'clou']] })],
        parler: 'Dans les ciseaux, où est le petit rond qui tient les deux lames ? À quoi sert-il ?' },
      { faire: "Nommez l'objet de gauche : aujourd'hui, on ne l'a pas ! Demandez à quoi il sert, puis cherchez parmi les trois autres celui qui peut faire le même travail.",
        blocs: [choix({ n: 4, k: 3, h: 540, picMax: 118, leadW: 140, bank: [
          { say: "On n'a pas de rouleau pour étaler la pâte.", lead: 'kitchen tools/rolling_pin', r: 'bouteille', x: ['assiette', 'peigne', 'fourchette', 'coussin'] }, { say: "On n'a pas de parapluie.", lead: 'accessories/umbrella', r: 'impermeable', x: ['regle', 'casserole', 'cle', 'papier'] },
          { say: "On n'a pas de louche pour servir la soupe.", lead: 'kitchen tools/ladle', r: 'tasse', x: ['marteau', 'fourchette', 'livre', 'ciseaux'] }, { say: "On n'a pas de règle pour tracer un trait droit.", lead: 'classroom/ruler', r: 'livre', x: ['ballon', 'arrosoir', 'cle', 'tasse'] },
          { say: "On n'a pas de panier pour porter les pommes.", lead: 'bakery/basket', r: 'sac', x: ['fouet', 'regle', 'balai', 'echelle'] }, { say: "Il n'y a plus de courant : la lampe ne marche pas.", lead: 'around the house/lamp', r: 'torche', x: ['coussin', 'metre', 'bol', 'pelle'] },
          { say: "On n'a pas de balai pour les miettes.", lead: 'around the house/broom', r: 'aspirateur', x: ['parapluie', 'echelle', 'crayon', 'cuillere'] }, { say: "On n'a pas de saladier pour mélanger.", lead: 'o:saladier', r: 'casserole', x: ['cle', 'peigne', 'metre', 'velo'] },
        ] }), dessin({ labs: ['Mon objet inventé'], h: 126 })], parler: "Pourquoi le livre peut-il remplacer la règle ? Que doit avoir l'objet pour tracer droit ?" },
    ],
  });

const TIENT = [['o:mur#pyramide', 1, "Trois cubes en bas, deux au milieu, un en haut."], ['o:mur#large', 1, 'Une grande planche en bas, une tour au milieu.'], ['o:mur#pont', 1, 'Deux piliers et une planche posée dessus.'], ['o:mur#droite', 1, "Quatre cubes, l'un sur l'autre."], ['o:mur#pont2', 1, 'Trois piliers et deux planches.'], ['o:mur#maison', 1, 'Un gros bloc et un toit dessus.'], ['o:mur#decale', 0, "Quatre cubes, l'un sur l'autre, en décalé."], ['o:mur#unpilier', 0, "Un pilier et une longue planche."], ['o:mur#boule', 0, 'Une planche et un cube posés sur une balle.'], ['o:mur#pointe', 0, 'Un gros cube posé sur la pointe du triangle.'], ['o:mur#pontcourt', 0, 'Deux piliers et une planche. Je lâche la planche.'], ['o:mur#lourd', 0, "Un petit cube en bas, un gros bloc dessus."]].map(([q, ok, say]) => ({ p: q, ok: !!ok, say }));
add({ boiteA: ['la boîte avec trois cubes et une planche', 'o:boite#3.0.1.0'], boiteB: ['la boîte avec deux cubes et une planche', 'o:boite#2.0.1.0'], boiteC: ['la boîte avec deux cubes et deux planches', 'o:boite#2.0.2.0'], boiteD: ['la boîte avec deux cylindres et une planche', 'o:boite#0.2.1.0'], boiteE: ['la boîte avec six cubes', 'o:boite#6.0.0.0'], boiteF: ['la boîte avec cinq cubes', 'o:boite#5.0.0.0'], boiteG: ['la boîte avec quatre cubes et un triangle', 'o:boite#4.0.0.1'], boiteH: ['la boîte avec trois cubes et un triangle', 'o:boite#3.0.0.1'], boiteI: ['la boîte avec deux cylindres, une planche et un triangle', 'o:boite#0.2.1.1'], boiteJ: ['la boîte avec quatre cubes', 'o:boite#4.0.0.0'] });
p('K-749', 'tours', 'Tours et ponts : que ça tienne debout !',
  ['Est-ce que ça va tenir debout ? Entoure le pouce.', 'Quelle boîte contient exactement les blocs de la construction ? Entoure-la.', "Dessine ton plan. Construis. Dessine ce que tu as construit."],
  "L'enfant cherche ce qui fait tenir une tour ou un pont : une base large, des blocs bien au milieu, deux piliers. Il prévoit, construit, essaie et corrige.", 'Construire une tour et un pont qui tiennent debout.',
  {
    but: "Chercher ce qui fait tenir une construction : une base large, des blocs bien centrés, des piliers assez proches.",
    lv: [
      { faire: "Décrivez la construction. L'enfant dit ce qu'il pense, puis il la refait avec des blocs pour vérifier : pouce levé si elle tient, pouce baissé si elle tombe.",
        blocs: [juge({ n: 6, cols: 3, h: 690, bank: TIENT })], parler: "Celle qui tombe : que faudrait-il changer pour qu'elle tienne ?" },
      { faire: "L'enfant regarde la construction, compte les cubes, les cylindres, les planches et les triangles, puis cherche la boîte qui a exactement ces blocs : ni un de plus, ni un de moins.",
        blocs: [choix({ n: 4, k: 3, h: 690, picMax: 138, leadW: 160, free: true, noms: false, bank: [
          { lead: 'o:mur#pont', say: 'Un pont : combien de cubes, combien de planches ?', r: 'boiteB', x: ['boiteA', 'boiteC', 'boiteD'] }, { lead: 'o:mur#pyramide', say: 'La pyramide : compte tous les cubes.', r: 'boiteE', x: ['boiteF', 'boiteJ', 'boiteG'] }, { lead: 'o:mur#droite', say: 'La tour : combien de cubes ?', r: 'boiteJ', x: ['boiteF', 'boiteG', 'boiteH'] }, { lead: 'o:mur#pontrond', say: 'Le pont aux piliers ronds.', r: 'boiteD', x: ['boiteB', 'boiteI', 'boiteC'] },
          { lead: 'o:mur#pont2', say: 'Le long pont : combien de piliers ?', r: 'boiteK', x: ['boiteA', 'boiteC', 'boiteB'] }, { lead: 'o:mur#tourtoit', say: 'La tour avec un toit.', r: 'boiteH', x: ['boiteG', 'boiteJ', 'boiteI'] }, { lead: 'o:mur#temple', say: 'Le petit temple avec son toit.', r: 'boiteI', x: ['boiteD', 'boiteH', 'boiteB'] }, { lead: 'o:mur#escalier', say: "L'escalier : n'oublie pas les cubes du bas.", r: 'boiteE', x: ['boiteF', 'boiteJ', 'boiteH'] },
        ] })], parler: "Avec les mêmes blocs, peut-on construire autre chose ?" },
      { faire: "Donnez le défi : construire un pont assez haut pour qu'une petite voiture passe dessous, ou la tour la plus haute possible. L'enfant dessine son plan, construit, puis dessine le résultat. Il compare les deux dessins.",
        blocs: [libre((env) => { const pont = K.SV.noOf(env.ctx) % 2, v = K.SV.noOf(env.ctx); return { html: `<div style="display:flex;gap:16px;width:${W}px;justify-content:center">${[pont ? 'o:defi-pont' : 'o:defi-tour', 'o:boite#' + ['6.2.2.1', '7.2.1.2', '8.0.3.1', '6.4.2.2', '9.1.2.0'][(v - 1) % 5]].map((q) => cell(pic(q, 168), 'width:220px;height:180px;padding:4px')).join('')}</div>`, say: [pont ? 'Le défi : un pont. La petite voiture doit passer dessous.' : 'Le défi : une tour. Elle doit être plus haute que ta chaise.', 'Les blocs sont dans la boîte.'], words: [v] }; }), dessin({ labs: ['Mon plan', "Ce que j'ai construit"], h: 300 }), libre(() => ({ html: `<div style="display:flex;align-items:center;justify-content:center;gap:26px;width:${W}px;height:84px">${cell(FW.obj('ico-tient', 70), 'width:96px;height:82px;padding:4px')}${[true, false].map((u) => cell(K.pouce(u, 58), 'width:96px;height:78px;padding:4px', 'data-vk-open="1"')).join('')}</div>` }))],
        cle: "Pas de corrigé : c'est l'essai qui répond. En bas, l'enfant entoure le pouce qui dit si sa construction a tenu", parler: "Qu'as-tu changé pendant que tu construisais ? Pourquoi ?" },
    ],
  });
add({ boiteK: ['la boîte avec trois cubes et deux planches', 'o:boite#3.0.2.0'] });

const MOUL = [['le carré de papier est prêt, avec ses traits', 'm1'], ["on coupe sur les quatre traits, sans aller jusqu'au centre", 'm2'], ['on ramène une pointe sur deux vers le centre', 'm3'], ["l'adulte perce le centre et enfonce l'attache", 'm4'], ['on fixe le moulin sur la baguette, avec la perle entre les deux', 'm5'], ['on souffle : le moulin tourne', 'm6']];
/** the paper of the copy: the material row, the steps and the sheet to cut out have the same colour */
const COLM = (env) => ['rouge', 'bleu', 'vert', 'jaune', 'violet'][(K.SV.noOf(env.ctx) - 1) % 5];
const etapes = (idx, cols, h, { coche = true, swap = null } = {}) => libre((env) => { const r = Math.ceil(idx.length / cols), cw = Math.floor((W - (cols - 1) * 12) / cols), ch = Math.floor((h - (r - 1) * 12) / r), px = Math.min(cw - 16, ch - (coche ? 58 : 20)), sh = idx.slice(); let bad = []; if (swap) { bad = swap[(K.SV.noOf(env.ctx) - 1) % swap.length]; [sh[bad[0]], sh[bad[1]]] = [sh[bad[1]], sh[bad[0]]]; }
  const one = (ix, j) => { const inner = `<span class="vk-num" data-dk-box style="position:absolute;left:8px;top:8px;width:32px;height:32px;font-size:18px">${j + 1}</span>` + pic('o:' + MOUL[ix][1] + '#' + COLM(env), px) + (coche ? '<span class="vk-box" data-dk-box style="width:36px;height:36px"></span>' : ''); return swap ? optCell(inner, j, { w: MOUL[ix][0], right: bad.includes(j) }, `height:${ch}px;flex-direction:column;gap:6px;padding:6px`) : cell(inner, `height:${ch}px;flex-direction:column;gap:6px;padding:6px`, 'data-vk-open="1"'); };
  return { rows: swap ? 1 : 0, html: `<div ${swap ? `class="vk-row" data-vk-row="${env.first}" data-vk-need="2" ` : ''}style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:12px;width:${W}px;flex-shrink:0">${sh.map(one).join('')}</div>`, say: swap ? ['Deux images ont échangé leur place. Lesquelles ?'] : sh.map((ix, i) => `Étape ${i + 1} : ${MOUL[ix][0]}.`), key: swap ? [`les images ${bad[0] + 1} et ${bad[1] + 1} sont échangées ; le bon ordre : ${MOUL.map((m) => m[0]).join(' ; ')}`] : [], words: sh }; });
const materiel = (h, which) => libre((env) => { const COL = COLM(env); return { html: `<div style="display:flex;gap:12px;width:${W}px">${['o:carre#' + COL, 'o:attache', 'o:perle#' + COL, 'o:baguette'].slice(0, which).map((q) => cell(pic(q, h - 14), `flex:1 1 0;height:${h}px;padding:4px`)).join('')}</div>`, words: [COL], say: ['Le matériel : un carré de papier, une attache parisienne, une perle ou un bouchon percé, une baguette.'] }; });
p('K-026', 'moulin', 'Fiche technique : le moulin à vent',
  ['Regarde la fiche. Fabrique ton moulin. Coche chaque étape faite.', 'Découpe le carré. Suis les six étapes et coche-les.', 'Deux étapes sont échangées. Entoure-les. Puis fabrique ton moulin.'],
  "L'enfant lit une fiche technique en images : il prépare le matériel, suit les étapes dans l'ordre, fabrique un moulin à vent, l'essaie et trouve une erreur.", 'Suivre une fiche technique pour fabriquer un moulin.',
  {
    but: "Lire une fiche en images : le matériel d'abord, puis les étapes dans l'ordre, et enfin l'essai.",
    attention: "L'adulte perce le trou et enfonce l'attache. Les traits de coupe s'arrêtent avant le centre.",
    lv: [
      { faire: "Préparez le matériel de la première ligne ; le carré de papier est déjà découpé. Lisez chaque étape avec l'enfant : il la fait, puis il la coche.",
        blocs: [materiel(112, 4), etapes([1, 2, 4, 5], 2, 560)], parler: "Le moulin ne tourne pas ? Vérifiez : l'attache est-elle trop serrée ?" },
      { faire: "L'enfant découpe le carré en suivant le bord, puis les quatre traits. Il suit les six étapes et coche chaque case. Il teste : il souffle, puis il marche dehors avec son moulin.",
        blocs: [etapes([0, 1, 2, 3, 4, 5], 3, 440), libre((env) => ({ html: `<div style="display:flex;justify-content:center;width:${W}px;line-height:0" data-fwk-pieces="1">${FW.carreADecouper(238, K.SV.noOf(env.ctx))}</div>`, words: ['carre' + K.SV.noOf(env.ctx)] }))], parler: 'Qui fait tourner le moulin quand on marche ?' },
      { faire: "Racontez ensemble comment on fabrique le moulin. L'enfant regarde les images dans l'ordre des numéros : deux d'entre elles ont échangé leur place. Il les entoure, dit le bon ordre, puis fabrique son moulin et le dessine.",
        blocs: [etapes([0, 1, 2, 3, 4, 5], 3, 470, { coche: false, swap: [[1, 2], [3, 4], [2, 3], [4, 5], [1, 3]] }), dessin({ labs: ['Mon moulin'], h: 200 })], parler: "Que se passerait-il si l'on repliait les pointes avant de couper ?" },
    ],
  }, { slug: 'paper-windmill-build-sheet', exerciseType: 'read-and-do', point: 'K:follow-a-build-sheet', needs: 'fr-science-3', strand: 'Engineering Design', skillEn: 'Follow a picture build sheet to make a paper windmill', en: ['Build Sheet: The Paper Windmill', 'Look at the build sheet. Make your windmill. Check each step you have done.', 'Cut out the square. Follow the six steps and check them.', 'Two steps have changed places. Circle them. Then make your windmill.'] });

const SABLE = [['on mélange la farine, le beurre, le sucre et l’œuf', 's:sab-melange'], ['on étale la pâte', 's:p1'], ['on découpe les sablés', 's:p2'], ['on les pose sur la plaque', 's:p3'], ["l'adulte met la plaque au four", 's:p4'], ['on goûte ensemble', 's:sab-gouter']];
const sab = (v, idx) => idx.map((i) => ({ w: SABLE[i][0], p: SABLE[i][1] + '#' + v }));
add({ farine: ['de la farine', 'o:sacfarine'], sucreBol: ['du sucre', 'o:sucrier'], beurre: ['du beurre', 'At the Supermarket/butter'], plaque: ['une plaque de four', 'kitchen tools/baking_sheet'], emportePiece: ['un emporte-pièce', 'kitchen tools/cookie_cutter'], saladier: ['un saladier', 'o:saladier'], gants: ['un gant de cuisine', 'kitchen tools/oven_mitt'], balance: ['une balance', 'kitchen tools/kitchen_scale'] });
p('K-987', 'sables', "Les sablés : la recette dans l'ordre",
  ["Remets la recette dans l'ordre : écris 1, 2, 3.", "Remets la recette dans l'ordre : écris de 1 à 6.", "Dans la pâte, ou bien on s'en sert ? Colorie. Puis remets la recette dans l'ordre."],
  "L'enfant raconte et ordonne les étapes d'une recette de sablés : mélanger, étaler, découper, cuire avec un adulte, goûter. Il distingue ingrédients et ustensiles.", "Remettre dans l'ordre les étapes d'une recette.",
  {
    but: "Raconter une recette dans l'ordre, avec les mots d'abord, ensuite, enfin.",
    attention: "Le four est réservé à l'adulte. On ne goûte pas la pâte crue (œuf et farine crus) et on se lave les mains. Vérifiez les allergies avant de cuisiner et de goûter (blé, œuf, lait).",
    lv: [
      { faire: "Faites la recette avant la fiche, ou racontez-la. L'enfant dit ce qu'il voit sur chaque image, puis il écrit 1, 2, 3 dans les cases.",
        blocs: [ordre({ cols: 1, h: 690, seqs: [0, 1, 2, 3, 4].map((v) => sab(v, [[0, 1, 2], [1, 2, 4], [0, 2, 5], [2, 4, 5], [1, 3, 5]][v])) })], parler: "Que se passe-t-il si l'on oublie d'étaler la pâte ?" },
      { faire: "L'enfant raconte les six images, puis il écrit les nombres de 1 à 6. Il redit la recette avec « d'abord, ensuite, puis, enfin ».",
        blocs: [ordre({ cols: 2, h: 690, seqs: [0, 1, 2, 3, 4].map((v) => sab(v, [0, 1, 2, 3, 4, 5])) })], parler: "Pourquoi seul l'adulte ouvre-t-il le four ?" },
      { faire: "Nommez ce qui est sur la table. À gauche, les ingrédients : ils vont dans la pâte. À droite, les ustensiles : on s'en sert, puis on les lave. Ensuite, l'enfant remet les quatre images dans l'ordre.",
        blocs: [tri({ n: 4, h: 396, headH: 92, colPx: 58, cols: [['ing', "dans la pâte", 'o:ico-pate'], ['ust', "on s'en sert", 'o:ico-outils']], pools: [['farine', 'beurre', 'oeuf', 'sucreBol'], ['rouleau', 'plaque', 'emportePiece', 'saladier', 'balance']] }), ordre({ cols: 4, h: 196, seqs: [0, 1, 2, 3, 4].map((v) => sab(v, [[0, 1, 2, 4], [1, 2, 4, 5], [0, 2, 4, 5], [1, 2, 3, 4], [0, 1, 3, 5]][v])) }), dessin({ labs: ['La forme de mon sablé'], h: 108 })], parler: "Quel ingrédient vient d'un animal ? Lequel vient d'une plante ?" },
    ],
  });

add({ mSecouer: ['on secoue', 'o:g-secoue'], pinceauMou: ['un pinceau tout doux', 'o:pinceau'], clesTrousseau: ['un trousseau de clés', 'o:trousseau'], ficelle: ['de la ficelle', 'su/wollfaden'] });
p('K-784', 'instrument', 'Fabriquer un instrument de musique',
  ["Comment joue-t-on ? On frappe, on pince ou on souffle ? Colorie le rond.", "Que faut-il pour fabriquer l'instrument ? Entoure. Puis dessine ton instrument.", "Comment le fabrique-t-on ? Écris 1, 2, 3, 4. Puis dessine ton instrument."],
  "L'enfant découvre comment naît un son : frapper, pincer, souffler. Il choisit le bon matériau et suit les étapes pour fabriquer des maracas ou un tambour.", 'Fabriquer un instrument et choisir ses matériaux.',
  {
    but: "Découvrir qu'on fait un son en frappant, en pinçant ou en soufflant, et fabriquer un instrument.",
    attention: "Les grains et les petits cailloux restent dans la bouteille bien fermée et collée : ils ne vont jamais dans la bouche, le nez ou les oreilles. Le morceau de ballon aussi reste loin de la bouche ; attention aux enfants allergiques au latex.",
    lv: [
      { faire: "Mimez d'abord les trois gestes : frapper, pincer une corde, souffler. Nommez l'instrument ; l'enfant fait le geste et colorie le rond.",
        blocs: [tri({ n: 5, h: 690, sizes: [[2, 1, 2], [2, 2, 1]], headH: 130, colPx: 86, cols: [['frappe', 'on frappe', 'o:g-frappe'], ['pince', 'on pince', 'o:g-pince'], ['souffle', 'on souffle', 'o:g-souffle']], pools: [['tambour', 'xylophone', 'tambourMaison', 'claves'], ['guitare', 'harpe', 'guitareMaison'], ['flute', 'trompette', 'saxophone']] })], parler: "Et avec votre corps, quels sons pouvez-vous faire ? Taper des mains, claquer la langue…" },
      { faire: "Laissez l'enfant essayer : du coton dans une bouteille fermée, est-ce que ça fait du bruit ? Lisez la phrase, nommez les trois images ; il entoure ce qui convient.",
        blocs: [choix({ n: 3, k: 3, h: 470, picMax: 130, free: true, bank: [
          { say: 'Karim fabrique des maracas. Que met-il dans la bouteille pour entendre un bruit ?', r: 'grainsRiz', x: ['coton', 'eponge', 'laine'] }, { say: "Awa a une boîte et veut un tambour. Que tend-elle sur l'ouverture pour frapper dessus ?", r: 'peau', x: ['laine', 'coton', 'grainsRiz'] },
          { say: 'Inès veut pincer des cordes. Que tend-elle autour de sa boîte ?', r: 'elastiques', x: ['papier', 'plume', 'eponge'] }, { say: 'Malo a un tambour. Avec quoi frappe-t-il pour bien l’entendre ?', r: 'baguettes', x: ['plume', 'coton', 'laine'] },
          { say: 'Léa veut un bruit de pluie dans son tube. Que met-elle dedans ?', r: 'cailloux', x: ['plume', 'eponge', 'papier'] }, { say: "Noé veut un son qui tinte quand il secoue la ficelle. Qu'est-ce qu'il y accroche ?", r: 'clesTrousseau', x: ['coton', 'plume', 'papier'] },
        ] }), dessin({ labs: ['Mon instrument'], h: 196 })], parler: "Et avec moins de riz, le bruit change-t-il ? Essayez !" },
      { faire: "Regardez les quatre images : quel instrument est-ce ? L'enfant écrit les nombres dans l'ordre de la fabrication. Il dessine ensuite le sien et dit ce qu'il lui faut.",
        blocs: [ordre({ cols: 2, h: 470, seqs: [[['la bouteille est vide', 'mar1'], ['on verse le riz', 'mar2'], ['on ferme et on colle le bouchon', 'mar3'], ['on décore et on secoue', 'mar4']], [['la boîte est vide', 'tam1'], ["on pose le ballon de baudruche sur l'ouverture", 'tam2'], ["l'élastique le tient bien tendu", 'tam3'], ['on frappe avec les baguettes', 'tam4']]].map((s) => s.map(([w, q]) => ({ w, p: 'o:' + q }))) }), dessin({ labs: ['Mon instrument'], h: 196 })], parler: "Votre instrument : faut-il le frapper, le secouer, le pincer ou souffler dedans ?" },
    ],
  });

const PRISE = ['frigo', 'laveLinge', 'grillePain', 'tele', 'aspirateur', 'fer'], PILE = ['torche', 'telecommande', 'montre', 'robotJouet', 'radio', { t: 'reveil', say: 'Un petit réveil de voyage.' }], SANS = ['balai', 'velo', 'livre', 'fouet', 'brouette', 'bougie', 'ciseaux', 'arrosoir'];
p('K-975', 'electricite', "Les détectives de l'électricité",
  ["Cet objet a-t-il besoin d'électricité ? Colorie le rond.", "Une prise, une pile ou pas d'électricité ? Colorie le rond.", "Écoute. Est-ce une bonne idée ? Entoure le pouce. Dessine un objet électrique."],
  "L'enfant cherche les objets qui ont besoin d'électricité, distingue la prise et la pile, et apprend les gestes sûrs : ne pas toucher la prise, appeler un adulte.", "Reconnaître les objets électriques et rester prudent.",
  {
    but: "Savoir quels objets marchent à l'électricité, par une prise ou par une pile, et quels gestes sont sûrs.",
    attention: "On ne touche jamais à une prise ni à un fil abîmé, et jamais avec les mains mouillées. Les piles, surtout les piles boutons, sont dangereuses si on les avale : seul l'adulte les change.",
    lv: [
      { faire: "Cherchez d'abord dans la classe les objets électriques, avec les yeux seulement. Nommez l'image ; l'enfant colorie un rond.",
        blocs: [tri({ n: 6, h: 690, headH: 124, colPx: 84, cols: [['oui', 'avec électricité', 'o:ampoule#1'], ['non', 'sans électricité', 'o:ampoule#0']], pools: [PRISE.concat(['torche', 'telecommande']), SANS] })], parler: "S'il y a une panne de courant, qu'est-ce qui ne marche plus dans la classe ?" },
      { faire: "Montrez une pile et, de loin, une prise. Nommez l'image. L'enfant se demande : a-t-elle un fil à brancher, une petite pile cachée, ou rien du tout ?",
        blocs: [tri({ n: 6, h: 690, headH: 124, colPx: 80, cols: [['prise', 'prise', 'o:prise'], ['pile', 'pile', 'o:batteri'], ['rien', 'ni prise ni pile', 'o:ampoule#0']], pools: [PRISE, PILE, SANS] })], savoir: "Certains objets existent des deux façons : il y a des aspirateurs et des radios à batterie ou à prise. Si l'enfant le dit, il a raison ; ici, on cherche comment marche celui de l'image.", parler: "Pourquoi une lampe de poche a-t-elle une pile et pas de fil ?" },
      { faire: "Lisez la phrase, puis la question : « Est-ce une bonne idée ? » L'enfant entoure le pouce levé ou baissé et dit pourquoi. Il dessine ensuite un objet électrique de la maison.",
        blocs: [dire({ n: 4, h: 440, bank: [
          { t: "« La prise est cassée. Je n'y touche pas et j'appelle un adulte. » Est-ce une bonne idée ?", ok: true }, { t: "« J'éteins la lumière quand tout le monde est sorti. » Est-ce une bonne idée ?", ok: true }, { t: "« La télécommande ne marche plus. Je demande à un adulte de changer la pile. » Est-ce une bonne idée ?", ok: true }, { t: "« Je m'essuie les mains avant d'allumer la lampe. » Est-ce une bonne idée ?", ok: true },
          { t: "« J'ouvre le jouet pour jouer avec la petite pile. » Est-ce une bonne idée ?", ok: false }, { t: "« Je tire sur le fil pour débrancher la lampe. » Est-ce une bonne idée ?", ok: false }, { t: "« Je pose mon verre d'eau à côté de l'ordinateur. » Est-ce une bonne idée ?", ok: false }, { t: "« Le fil est abîmé. Je le répare avec du ruban adhésif, sans rien dire. » Est-ce une bonne idée ?", ok: false },
        ] }), dessin({ labs: ['Un objet électrique'], h: 226 })], parler: "Comment la classe peut-elle utiliser moins d'électricité ?" },
    ],
  });

/* ================================================================ 4. prendre soin de moi */
const MIC = [
  { p: 's:nysarm#4', ok: true, say: 'Léa éternue dans son coude.' }, { p: 's:nysduk#5', ok: true, say: 'Karim se mouche dans un mouchoir en papier.' }, { p: 's:tvatta#3', ok: true, say: 'Awa se lave les mains avec du savon.' }, { p: 's:poubelle#7', ok: true, say: 'Malo jette son mouchoir à la poubelle.' }, { p: 's:hemmasjuk#2', ok: true, say: 'Jeanne a de la fièvre. Elle reste à la maison pour se reposer.' },
  { p: 's:nysut#0', ok: false, say: 'Noé éternue devant lui, sans se couvrir.' }, { p: 's:delaglas#2', ok: false, say: 'Deux enfants boivent dans le même verre.' }, { p: 's:mouchoirterre#1', ok: false, say: 'Inès laisse son mouchoir sale par terre.' }, { p: 's:hostut#7', ok: false, say: 'Malo tousse au-dessus de la corbeille de fruits.' },
];
add({ lavMange: ['avant de manger', 's:avantmanger#0'], lavToilettes: ['après les toilettes', 's:toilettes#1'], lavMouche: ["après s'être mouché", 's:nysduk#2'], lavTerre: ['après avoir jardiné', 's:jardine#3'], lavAnimal: ["après avoir touché un animal", 's:caresse#4'], lavPate: ['avant de faire un gâteau', 's:sab-melange#5'], nonHistoire: ["avant d'écouter une histoire", 's:saga#0'], nonDormir: ['pendant que l’on dort', 's:sover#1'], nonDanse: ['après avoir dansé', 'o:ico-danse'], nonLire: ['après avoir regardé un livre', 's:lashorna#3'], nonBloc: ["avant de raconter quelque chose", 's:berattar#5'], nonLeve: ["avant de lever le doigt", 's:doigtleve#4'] });
p('K-711', 'microbes', 'Stop aux microbes : tousser dans son coude',
  ['Est-ce que les microbes sont arrêtés ? Entoure le pouce.', 'Quand faut-il vraiment se laver les mains ? Entoure les trois moments.', 'Écoute la question et les trois réponses. Entoure le bon numéro.'],
  "L'enfant apprend à arrêter les microbes : tousser et éternuer dans son coude, jeter le mouchoir, se laver les mains avant de manger et après les toilettes.", 'Connaître les gestes qui arrêtent les microbes.',
  {
    but: 'Connaître les gestes simples qui empêchent les microbes de passer de l’un à l’autre.',
    attention: "Tomber malade n'est pas une faute. On se savonne trente secondes, le temps de chanter deux fois une petite chanson, comme « Joyeux anniversaire ».",
    lv: [
      { faire: "Expliquez : les microbes sont si petits qu'on ne les voit pas ; certains rendent malade. Lisez ce que fait l'enfant de l'image. Pouce levé : les microbes sont arrêtés ; pouce baissé : ils peuvent passer chez un autre.",
        blocs: [juge({ n: 4, cols: 2, h: 690, bank: MIC })], parler: "Qu'aurait-on pu faire à la place, sur les images au pouce baissé ?" },
      { faire: "Dites ce qui se passe sur chaque image. L'enfant entoure les trois moments où il faut se laver les mains avec du savon, même si elles ont l'air propres.",
        blocs: [tous({ need: 3, n: 6, cols: 2, h: 690, say: 'Quand faut-il vraiment se laver les mains ?', yes: ['lavMange', 'lavToilettes', 'lavMouche', 'lavTerre', 'lavAnimal', 'lavPate'], no: ['nonHistoire', 'nonDormir', 'nonDanse', 'nonLire', 'nonBloc', 'nonLeve'] })], parler: "Et à la maison, quand vous lavez-vous les mains ?" },
      { faire: "Lisez la question et les trois réponses, une par doigt. L'enfant entoure le numéro. Il dessine ensuite une affiche pour le lavabo de la classe.",
        blocs: [ecoute({ n: 4, k: 3, h: 480, leadW: 140, bank: [
          { q: "Pourquoi éternue-t-on dans son coude et pas dans sa main ?", r: 'avec la main, on touche ensuite les jouets et les autres', x: ['pour ne pas salir son mouchoir', 'pour faire moins de bruit'], lead: 's:nysarm#5', g: 1 }, { q: "Pourquoi jette-t-on le mouchoir en papier après s'être mouché ?", r: 'parce que les microbes sont dedans', x: ['parce qu’il est trop petit', 'pour en prendre un plus joli'], lead: 's:poubelle#1' },
          { q: 'Combien de temps faut-il se savonner ?', r: 'le temps de chanter deux fois une petite chanson', x: ["le temps de compter jusqu'à trois", 'toute la récréation'], lead: 's:tvatta#3' }, { q: "Pourquoi reste-t-on à la maison quand on a de la fièvre ?", r: 'pour se reposer et ne pas donner les microbes', x: ['parce que l’école est fermée', "pour ne plus jamais avoir de rhume"], lead: 's:hemmasjuk#0' },
          { q: 'À quoi sert le savon ?', r: 'il décolle la saleté et les microbes', x: ['il sert seulement à sentir bon', "il réchauffe l'eau"], lead: 'o:tval' }, { q: "Pourquoi chacun a-t-il son verre ?", r: 'pour ne pas échanger les microbes de la bouche', x: ['pour boire plus vite', 'pour ne pas casser les verres'], lead: 's:delaglas#4' },
          { q: 'Que fait-on avant de passer à table ?', r: 'on se lave les mains', x: ['on se brosse les cheveux', 'on met ses chaussures'], lead: 's:avantmanger#2' }, { q: 'Et si je n’ai pas de mouchoir quand j’éternue ?', r: 'je mets mon nez dans mon coude', x: ['je me tourne vers mon voisin', "j'éternue dans ma main"], lead: 's:nysut#0', g: 1 },
        ] }), dessin({ labs: ['Mon affiche pour le lavabo'], h: 186 })], parler: "Quelle chanson chanterez-vous en vous lavant les mains ?" },
    ],
  });

const DENTS = [["mettre un peu de dentifrice", 's:smorjtandkram'], ['brosser toutes les dents', 's:borsta'], ['cracher', 's:spotta'], ['admirer son sourire', 's:leende']];
const dents = (v, idx) => idx.map((i) => ({ w: DENTS[i][0], p: DENTS[i][1] + '#' + v }));
p('K-968', 'dents', 'Je me brosse les dents, matin et soir',
  ["Remets les gestes dans l'ordre : écris 1, 2, 3.", "Remets les gestes dans l'ordre. Puis colorie un rond à chaque brossage de la semaine.", "Écoute. Entoure le numéro de la bonne réponse. Dessine ton coin lavabo."],
  "L'enfant raconte les gestes du brossage dans l'ordre, se brosse les dents deux minutes matin et soir et note chaque brossage dans son carnet de la semaine.", 'Se brosser les dents matin et soir, pas à pas.',
  {
    but: "Connaître les gestes du brossage et prendre une habitude : matin et soir, pendant deux minutes.",
    attention: "À cinq ou six ans, un adulte aide encore et repasse la brosse. Quand un enfant ne peut pas remplir son carnet à la maison, on brosse à l'école ou on compte autrement ; aucun carnet n'est comparé.",
    lv: [
      { faire: "Mimez les gestes avec l'enfant. Il raconte ensuite les trois images et écrit 1, 2, 3 dans les cases.",
        blocs: [ordre({ cols: 1, h: 690, seqs: [0, 1, 2, 3, 4].map((v) => dents(v, [[0, 1, 2], [0, 2, 3], [1, 2, 3], [0, 1, 3], [0, 1, 2]][v])) })], parler: "Et les dents du fond, comment les attrape-t-on avec la brosse ?" },
      { faire: "L'enfant écrit 1, 2, 3, 4 sous les images. Le tableau part à la maison : le soleil pour le matin, la lune pour le soir. Une colonne est un jour, de lundi à dimanche ; l'enfant colorie un rond après chaque brossage.",
        blocs: [ordre({ cols: 4, h: 210, seqs: [0, 1, 2, 3, 4].map((v) => dents(v, [0, 1, 2, 3])) }), libre(() => { const J = ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.'], c = 'height:132px;padding:4px'; return { html: `<div style="display:grid;grid-template-columns:104px repeat(7,1fr);gap:7px;width:${W}px" data-vk-open="1">${cell('', 'height:44px;border-color:transparent;background:transparent')}${J.map((j) => cell(K.label(j), `height:44px;background:${T.tealSoft};border-color:${T.tealSoft}`)).join('')}${['o:soleil', 'o:lune'].map((q) => cell(pic(q, 84), c) + J.map(() => cell('<span class="vk-dot" data-dk-box style="width:46px;height:46px"></span>', c)).join('')).join('')}</div>`, words: [] }; }), libre(() => ({ html: `<div style="display:flex;gap:14px;width:${W}px;justify-content:center">${['s:borsta#6', 'o:sablier#h'].map((q) => cell(pic(q, 150, 112), 'width:220px;height:118px;padding:3px')).join('')}</div>` }))], parler: 'Deux minutes, est-ce long ? Essayez avec un sablier.' },
      { faire: "Lisez la question et les trois réponses, une par doigt. L'enfant entoure le numéro de la bonne réponse et la redit avec ses mots.",
        blocs: [ecoute({ n: 4, k: 3, h: 480, leadW: 140, bank: [
          { q: "Pourquoi se brosse-t-on les dents avant de dormir ?", r: 'pour ne pas laisser de restes de repas toute la nuit', x: ["pour mieux s'endormir", 'parce que les dents poussent la nuit'], lead: 's:borsta#2' }, { q: 'Combien de temps dure le brossage ?', r: 'deux minutes', x: ['dix secondes', 'une heure'], lead: 'o:sablier#h' },
          { q: "Combien de fois par jour se brosse-t-on les dents ?", r: 'deux fois, matin et soir', x: ['une fois par semaine', 'seulement quand on a mangé des bonbons'], lead: 'o:brosseverre' }, { q: 'Quelles dents faut-il brosser ?', r: 'toutes, même celles du fond', x: ['seulement celles de devant', 'seulement les grandes'], lead: 's:leende#1' },
          { q: 'Une dent de lait bouge. Que se passe-t-il ?', r: 'elle va tomber et une nouvelle dent poussera', x: ['il faut la recoller', 'toutes les autres vont tomber le même jour'], lead: 'su/los-tand' }, { q: "Qui peut aider à bien brosser les dents du fond ?", r: 'un adulte', x: ['un enfant plus petit', 'personne : on ne doit pas aider'], lead: 's:smorjtandkram#4' },
          { q: 'Combien de dentifrice met-on ?', r: "gros comme un petit pois", x: ['une grosse cuillère', 'toute la longueur de la brosse'], lead: 'around the house/toothpaste' }, { q: 'À qui est cette brosse à dents ?', r: 'à une seule personne : chacun a la sienne', x: ['à toute la famille', 'au premier qui la prend'], lead: 'around the house/toothbrush' },
        ] }), dessin({ labs: ['Mon coin lavabo'], h: 186 })], parler: "Qui, dans la classe, a une dent qui bouge ? Racontez seulement si vous en avez envie." },
    ],
  });

add({ puree: ['de la purée', 'o:puree'], omelette: ['une omelette', 'o:omelette'], compote: ['de la compote de pommes', 'o:compote'], soupe: ['de la soupe de citrouille', 'o:soupe'], sauce: ['de la sauce tomate', 'At the Supermarket/sauce'], fruitOrange: ['une orange', 'fruits/orange'] });
const FAM_FL = ['pomme', 'carotte', 'tomate', 'raisin', 'petitsPois', 'poire'], FAM_CE = ['pain', 'pates', 'riz', 'brioche'], FAM_LA = ['lait', 'fromage', 'yaourt'];
p('K-853', 'gouter', 'Goûter de tout pour bien grandir',
  ["De quoi est-ce fait ? Relie l'aliment à ce qu'il devient.", 'À quelle famille appartient cet aliment ? Colorie le rond.', 'Goûte, puis colorie la tête qui dit ce que tu en penses. Dessine ton goûter.'],
  "L'enfant découvre d'où vient ce qu'il mange, range les aliments par familles et note ses goûts : j'aime, je ne sais pas encore, j'aimerai peut-être un jour.", 'Découvrir les aliments et parler de ses goûts.',
  {
    but: "Découvrir la variété des aliments. On mange un peu de tout, et chacun a ses goûts.",
    attention: "Aucun aliment n'est « bon » ou « mauvais ». On propose de goûter, on n'oblige jamais. Respectez les allergies et les habitudes des familles.",
    lv: [
      { faire: "Nommez les images de gauche, puis celles de droite. L'enfant trace un trait de l'aliment à ce que l'on prépare avec lui.",
        blocs: [relie({ n: 4, h: 690, picMax: 146, pairs: [{ l: 'pomme', r: 'compote', say: 'Une pomme : que prépare-t-on avec des pommes ?' }, { l: 'patate', r: 'puree', say: 'Une pomme de terre : que devient-elle ?' }, { l: 'fraise', r: 'confiture', say: 'Des fraises, cuites avec du sucre : que cela devient-il ?' }, { l: 'fruitOrange', r: 'jusOrange', say: 'Une orange que l’on presse.' }, { l: 'ble', r: 'pain', say: 'Le blé donne la farine. Et la farine ?' }, { l: 'lait', r: 'fromage', say: 'Le lait : que fabrique-t-on avec lui ?' }, { l: 'courge', r: 'soupe', say: 'Une citrouille : que prépare-t-on souvent avec elle ?' }, { l: 'oeuf', r: 'omelette', say: 'Des œufs que l’on bat et que l’on cuit.' }] })], parler: 'Quelle soupe ou quelle compote aimez-vous faire ?' },
      { faire: "Présentez les trois familles : les fruits et les légumes ; le pain, le riz et les pâtes ; le lait et ce que l'on fait avec lui. Nommez l'aliment ; l'enfant colorie un rond.",
        blocs: [tri({ n: 5, h: 690, sizes: [[2, 2, 1], [2, 1, 2]], headH: 130, colPx: 86, cols: [['fl', 'fruits, légumes', 'o:pan-fruits'], ['ce', 'pain, riz, pâtes', 'o:pan-pain'], ['la', 'avec du lait', 'o:pan-lait']], pools: [FAM_FL, FAM_CE, FAM_LA] })], savoir: "Il y a d'autres familles : la viande, le poisson et les œufs ; les matières grasses ; les produits sucrés. L'eau est la boisson de tous les jours.", parler: "Dans le menu de la cantine d'aujourd'hui, quelles familles trouvez-vous ?" },
      { faire: "Préparez quatre petits morceaux à goûter. L'enfant dessine l'aliment, le regarde, le sent, le goûte s'il le veut, puis colorie une tête : j'aime, je ne sais pas encore, pas aujourd'hui. Il compose ensuite son goûter.",
        blocs: [libre((env) => { const f = [['fruits/pear', 'vegetables/carrot', 'At the Supermarket/cheese'], ['fruits/plum', 'vegetables/radish', 'breakfast/yoghurt'], ['fruits/fig', 'vegetables/cucumber', 'bakery/baguette'], ['fruits/apricot', 'vegetables/tomato', 'su/walnuesse'], ['fruits/apple', 'vegetables/bell_pepper', 'breakfast/honey']][(K.SV.noOf(env.ctx) - 1) % 5], faces = ['o:tete#aime', 'o:tete#sais', 'o:tete#pas']; return { html: `<div style="display:flex;flex-direction:column;gap:10px;width:${W}px" data-vk-open="1">${f.concat([null]).map((q) => `<div style="display:flex;gap:12px">${q ? cell(pic(q, 92), 'width:170px;height:104px;padding:4px') : `<div class="vk-draw" data-dk-box data-vk-draw="1" style="width:170px;height:104px"></div>`}${faces.map((g) => cell(pic(g, 84), 'flex:1 1 0;height:104px;padding:4px')).join('')}</div>`).join('')}</div>`, words: f, say: ['Regarde, sens, goûte. Colorie la tête : j’aime, je ne sais pas encore, pas aujourd’hui.', 'Dans la case vide, dessine un aliment que tu choisis.'] }; }), dessin({ labs: ['Mon goûter'], h: 206 })],
        cle: "Pas de corrigé : chaque enfant a ses goûts, et ils changent en grandissant", parler: "Est-ce croquant, doux, acide, sucré ? Trouvez le mot qui convient." },
    ],
  });

add({ couvOk: ['fourchette à gauche, couteau à droite, verre en haut', 'o:couvert#ok'], couvInv: ['fourchette et couteau échangés', 'o:couvert#swap'], couvVerre: ['sans verre', 'o:couvert#none'], couvBas: ['le verre en bas', 'o:couvert#low'], couvGauche: ['le verre à gauche', 'o:couvert#left'], couvServ: ['avec une serviette', 'o:couvert#serv'], couvPetit: ['une petite assiette, un verre et une serviette', 'o:couvert#gouter'], couvCuil: ['une petite assiette, un verre et une cuillère', 'o:couvert#cuil'] });
const MODEL = { couvOk: 'La fourchette est à gauche, le couteau à droite, le verre en haut.', couvServ: 'Il y a tout, et une serviette pliée.', couvPetit: 'Pour le goûter : une petite assiette, un verre, une serviette.', couvCuil: "Pour le yaourt : une petite assiette, un verre, une cuillère." };
p('K-969', 'table', 'Je mets la table pour le goûter',
  ["Regarde le modèle. Quel couvert est mis de la même façon ? Entoure-le.", 'Y en a-t-il un pour chaque enfant ? Entoure le bon plateau.', "Remets les images dans l'ordre. Puis dessine ce qui manque sur la table."],
  "L'enfant met la table en suivant un modèle, prépare un verre et une assiette pour chacun, et raconte le goûter dans l'ordre, du lavage des mains au rangement.", 'Mettre la table et préparer un couvert pour chacun.',
  {
    but: "Suivre un modèle, prévoir un objet pour chacun et participer au goûter, du début à la fin.",
    lv: [
      { faire: "Mettez un vrai couvert devant l'enfant : fourchette à gauche, couteau à droite, verre en haut. Il compare chaque image au modèle de gauche et entoure celle qui est pareille.",
        blocs: [choix({ n: 4, k: 3, h: 690, picMax: 150, leadW: 170, free: true, noms: false, bank: ['couvOk', 'couvServ', 'couvPetit', 'couvCuil'].flatMap((m) => [{ lead: K.pOf(m), say: MODEL[m], r: m, x: ['couvInv', 'couvVerre', 'couvBas', 'couvGauche'].concat(m === 'couvOk' ? [] : ['couvOk']), n: 1 }, { lead: K.pOf(m) + '~2', say: MODEL[m], r: m, x: ['couvInv', 'couvGauche', 'couvBas'].concat(['couvPetit', 'couvCuil'].filter((q) => q !== m)), n: 2 }]) })], parler: "Et chez vous, comment met-on la table ? Il y a beaucoup de façons de manger : à la main, avec des baguettes, avec une cuillère…" },
      { faire: "L'enfant compte les enfants assis, puis cherche le plateau qui a exactement ce qu'il faut : un pour chacun, sans reste. Il peut relier du doigt chaque enfant à son verre.",
        blocs: [choix({ n: 4, k: 3, h: 690, picMax: 140, leadW: 190, free: true, noms: false, bank: [3, 4, 5, 6].flatMap((n) => ['verres', 'assiettes'].map((o) => ({ lead: `s:assis-${n}#${o === 'verres' ? 0 : 3}`, say: `Il faut ${o === 'verres' ? 'un verre' : 'une assiette'} pour chaque enfant.`, r: [`${n} ${o}`, `o:plateau#${o}.${n}`], x: [n - 1, n + 1, n - 2].filter((q) => q > 1).map((q) => [`${q} ${o}`, `o:plateau#${o}.${q}`]) }))) })], parler: "Un enfant arrive en retard. Que faut-il ajouter ?" },
      { faire: "L'enfant raconte le goûter et écrit 1, 2, 3, 4. En bas, la table est mise pour deux, mais il manque des choses au deuxième couvert : il les dessine à la bonne place, comme dans le modèle de gauche.",
        blocs: [ordre({ cols: 2, h: 430, seqs: [0, 1, 2, 3, 4].map((v) => [["on se lave les mains", 's:tvatta'], ['on met la table', 's:metlatable'], ['on goûte ensemble', 's:mellanmal'], ['on débarrasse la table', 's:debarrasse']].map(([w, q]) => ({ w, p: q + '#' + v }))) }), libre((env) => { const m = 'sans.' + ['VC', 'FS', 'VF', 'CS', 'FC'][(K.SV.noOf(env.ctx) - 1) % 5], out = FW.manque(m); return { html: `<div style="display:flex;gap:16px;width:${W}px;justify-content:center" data-vk-open="1">${['serv', m].map((q) => cell(FW.couvert(q, 300, 222), 'width:328px;height:236px;padding:4px')).join('')}</div>`, words: [m], key: [`il manque ${out.join(' et ')}`] }; })], parler: "Qui met la table à l'école ? Qui la débarrasse ?" },
    ],
  });

const COUCH = [['on met son pyjama', 's:pyjama'], ['on se brosse les dents', 's:cou-dents'], ["on écoute une histoire", 's:cou-histoire'], ['on dort', 's:cou-dort']];
add({ rLire: ['regarder un livre', 's:lashorna#1'], rSieste: ['faire la sieste', 's:sover#2'], rHistoire: ['écouter une histoire', 's:saga#3'], rCalme: ['souffler doucement, au calme', 's:andas#4'], rCouche: ['rester allongé tranquillement', 's:vilar#5'], bCourir: ['jouer au ballon', 's:leker#0'], bVelo: ['faire du vélo', 's:cyklar#1'], bSauter: ['sauter', 's:hopp#2'], bDanser: ['danser en ronde', 's:ringdans#3'], bBalancer: ['se balancer', 's:balancoire#4'], bGrimper: ['marcher sur la poutre', 's:balans#5'] });
p('K-706', 'dormir', 'Dormir, jouer, se reposer',
  ["Remets le coucher dans l'ordre : écris 1, 2, 3, 4.", 'Le corps bouge ou il se repose ? Colorie le rond.', 'Écoute la question et les trois réponses. Entoure le bon numéro.'],
  "L'enfant découvre ce dont son corps a besoin : bouger, se reposer et dormir. Il raconte le coucher dans l'ordre et cherche ce qui aide à s'endormir.", 'Comprendre pourquoi on bouge, on se repose, on dort.',
  {
    but: "Comprendre que le corps a besoin de bouger, de se reposer et de bien dormir pour grandir et apprendre.",
    attention: "À la maison, les soirs ne se ressemblent pas : on ne juge pas. Les écrans gênent l'endormissement ; on les éteint au moins une heure avant le coucher.",
    lv: [
      { faire: "L'enfant dit ce qui se passe sur chaque image. Il cherche ce qui vient en premier, puis il écrit les nombres de 1 à 4.",
        blocs: [ordre({ cols: 2, h: 690, seqs: [0, 1, 2, 3, 4].map((v) => COUCH.map(([w, q]) => ({ w, p: q + '#' + v }))) })], cle: "Sur l'image des dents, l'enfant est déjà en pyjama. Si l'enfant raconte l'histoire avant les dents, c'est juste aussi", parler: "Qu'aimez-vous faire avant de dormir ?" },
      { faire: "Dites ce que fait l'enfant de l'image et mimez-le ensemble. Où sent-on son cœur battre vite ? L'enfant colorie un rond par ligne.",
        blocs: [tri({ n: 5, h: 690, leadW: 178, headH: 118, colPx: 84, cols: [['bouge', 'le corps bouge', 'o:ico-coeurvite'], ['repos', 'il se repose', 'o:ico-coeurlent']], pools: [['bCourir', 'bVelo', 'bSauter', 'bDanser', 'bBalancer', 'bGrimper'], ['rLire', 'rSieste', 'rHistoire', 'rCalme', 'rCouche']] })], parler: "Après la récréation, comment votre corps se calme-t-il ?" },
      { faire: "Lisez la question et les trois réponses, une par doigt. L'enfant entoure le numéro. Il dessine ensuite ce qui l'aide à s'endormir : un doudou, une histoire, une petite lumière…",
        blocs: [ecoute({ n: 4, k: 3, h: 480, leadW: 140, bank: [
          { q: "Il est l'heure de dormir. Qu'est-ce qui aide à s'endormir ?", r: 'écouter une histoire calme', x: ['regarder un écran', 'courir dans le couloir'], lead: 's:litlune' }, { q: "Noé n'a pas dormi cette nuit. Comment est-il en classe ?", r: 'fatigué : il bâille et a du mal à écouter', x: ['plus grand que la veille', 'en pleine forme toute la journée'], lead: 'o:trott' },
          { q: "Pourquoi éteint-on les écrans avant le coucher ?", r: "leur lumière empêche de s'endormir", x: ['parce que les dessins animés sont finis', "pour ne pas abîmer l'écran"], lead: 'o:tablette' }, { q: 'Que fait le corps pendant la nuit ?', r: 'il se repose et il grandit', x: ['il ne fait plus rien du tout', "il oublie ce qu'il a appris"], lead: 's:sover#4' },
          { q: "Awa est restée assise toute la matinée. De quoi son corps a-t-il besoin ?", r: 'de bouger', x: ["d'un écran", 'de rester encore sans bouger'], lead: 's:assistable#3' }, { q: 'Malo a beaucoup couru. Son cœur bat vite. Que peut-il faire ?', r: "s'asseoir, souffler et boire de l'eau", x: ['courir encore plus vite', 'retenir sa respiration'], lead: 's:essouffle#7' },
          { q: 'Karim a peur du noir. Que peut-il faire ?', r: 'le dire et demander une petite lumière', x: ['ne rien dire à personne', 'rester debout toute la nuit'], lead: 's:noir#5' }, { q: "Qui a besoin de dormir ?", r: 'tout le monde, petits et grands', x: ['seulement les bébés', 'seulement les adultes'], lead: 's:sover#0' },
        ] }), dessin({ labs: ["Ce qui m'aide à m'endormir"], h: 186 })], parler: "Le doudou, la chanson, la petite lumière : qu'est-ce qui aide les enfants à s'endormir ?" },
    ],
  });

module.exports = LIST;
