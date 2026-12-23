'use strict';
/**
 * Les cartes des cinq évaluations de positionnement en français (lettres et sons, déchiffrer, mots-outils, orthographe, écrire
 * des phrases) et des deux bilans du geste d'écriture en grande section (lot fr-ladders, 2026-12-22). Elles sont ajoutées à
 * celles de fr.js. Les cartes à choix sont celles de fr-lit-1.js : l'étoile marque la bonne réponse.
 *
 * L'élève s'arrête à la première étape où il se trompe deux fois. Une étape à choix a donc trois exercices (celui qui répond au
 * hasard s'y arrête presque toujours), et celui qui entoure toujours la même réponse se trompe au moins deux fois.
 * Vérifier : node scripts/assessments/authored/fr-ladders.js
 */
const path = require('path');
const { MK } = require('./fr-lit-1.js');
const { drawn } = require('./kit.js');
const { KIT, choix, dictee, tx, esc, nb, CSS } = MK;
const { INK, TEAL } = KIT, KEY = '#C9552E', DOT = '#E8743B', GREY = '#A9A296';
const WG = path.join(__dirname, '..', '..', 'worksheet-gen');
const L1 = require(path.join(WG, 'types', '_shared', 'fr-lit-1-kit.js'));
const CW = require(path.join(WG, 'templates', 'components-b6', 'cursive-writing.js'));
const SR = require(path.join(WG, 'primitives', 'school-ruling.js'));

const P = {};
const w = (s) => s.split(' ');
const PCSS = CSS + `
[data-dec] .fp-fl{font-family:'Nunito',sans-serif;font-weight:800;font-size:20px;color:${INK};white-space:nowrap}
[data-dec] .fl-serre .dec-opts{gap:5px;flex-wrap:nowrap}
[data-dec] .fl-serre .dec-o{font-size:20px;line-height:26px;padding:5px 6px;min-width:40px;min-height:38px;box-sizing:border-box}
[data-dec] .fl-serre .dec-opts.col .dec-o{font-size:16.5px;line-height:23px;padding:5px 8px;white-space:nowrap}
[data-dec] .fl-serre .fl-row{gap:8px}
[data-dec] .fl-serre .fl-mot{font-size:23px;line-height:28px}
[data-dec] .fl-serre .fl-gap{width:32px;height:30px}
[data-dec] .fp-g{display:grid;grid-template-columns:auto auto;justify-content:start;gap:8px 12px}
[data-dec] .fp-g .dec-o{min-width:110px;justify-content:center}
[data-dec] .fp-tiles{display:flex;gap:10px;flex-wrap:nowrap}
[data-dec] .fp-line{height:52px;border-bottom:2px solid #8A8276;width:100%}`;
/** quatre mots longs : deux lignes de deux */
const enGrille = (f) => { const re = (h) => h.replace('class="dec-opts', 'class="dec-opts fp-g'), g = () => { const c = f(); return re(c); }; g.ok = f.ok; g.n = f.n; return g; };
/** le nom de toutes les images d'une carte, pour l'adulte (« Sur les images : … ») */
// data-lcs-names : le corrigé imprime ces noms sous la partie ; data-fp-names : les pages de l'enseignant les impriment par étape (ce que l'adulte dit)
const noms = (f, l, attr = 'data-lcs-names') => { const t = l.filter(Boolean).map((x) => x.replace('*', '').split('=')[0]).join(', '), g = () => f().replace('class="dec-card"', `class="dec-card" ${attr}="${esc(t)}"`); g.ok = f.ok; g.n = f.n; return g; };
const E = (chemin, unite, cle, type, instr, A, B, o = {}) => {
  const c = (x) => (typeof x === 'function' ? x : o.grille ? enGrille(choix({ ...o.t, ...x })) : x.p && !x.mot ? (x.im ? (f) => f : (f) => noms(f, x.p, 'data-fp-names'))(noms(choix({ ...o.t, ...x }), [x.im, ...x.p])) : x.p || (x.im && !x.fois && !x.dit) ? noms(choix({ ...o.t, ...x }), x.p || [x.im], 'data-fp-names') : choix({ ...o.t, ...x }));
  P['placement-' + chemin + '|' + unite + '|' + cle] = { type, cols: o.cols || 2, instr, css: PCSS, A: A.map(c), B: B.map(c) };
};

/* ================================================================================ 1. lettres et sons (GS, CP) */
let C = 'letters-sounds';
const nom = (l, o) => ({ o: w(o), dit: `La lettre « ${l} »`, big: 1 });
E(C, 'frk-lit-alphabet-trois-ecritures', 'K:letter-identification#retrouver-une-lettre', 'K-229', 'Écoute le nom de la lettre. Entoure cette lettre.',
  [nom('O', 'Q C *O D'), nom('R', '*R P B K'), nom('S', 'Z C X *S')], [nom('A', 'V *A H M'), nom('F', 'E T L *F'), nom('B', '*B P D R')]);
const cap = (l, o) => ({ mot: l, o: w(o), big: 1 });
E(C, 'frk-lit-alphabet-trois-ecritures', 'K:letter-case#capitales-et-minuscules', 'K-222', 'Regarde la lettre capitale. Entoure la même lettre en minuscule.',
  [cap('G', 'j q *g p'), cap('E', '*e a c o'), cap('D', 'b p q *d')], [cap('R', '*r n s v'), cap('A', 'o e d *a'), cap('B', 'd *b p q')]);
const pareil = (m, l) => { const p = w(l); return { im: m, p, px: 52, dit: `« ${m} ». Puis les trois images : ${p.map((x) => x.replace('*', '')).join(', ')}.` }; };
E(C, 'frk-lit-entendre-les-sons', 'K:beginning-sounds#le-meme-premier-son', 'K-535', 'Écoute le mot de la première image. Entoure l’image dont le nom commence par le même son.',
  [pareil('soleil', 'vélo *sapin chat'), pareil('lune', '*lion robe main'), pareil('fourmi', 'bateau voiture *fusée')], [pareil('chat', '*chemise sac robe'), pareil('mouton', 'lit *moto panda'), pareil('vache', 'fleur banc *voiture')]);
const graph = (s, m, ou, o) => ({ im: m, o: w(o), big: 1, dit: `${s}, comme ${ou} « ${m} »` });
const DEB = 'au début de', GR = 'Écoute le son. Entoure la lettre ou les lettres qui font ce son.';
E(C, 'fr1-lit-premiers-sons', '1:letter-sound-intro#son-v-j', 'G1-052', GR,
  [graph('« mmm »', 'moto', DEB, 'n r *m l'), graph('« jjj »', 'jupe', DEB, 'ch *j v s'), graph('« ou »', 'loup', 'dans', '*ou o u é')], [graph('« fff »', 'feu', DEB, 'v l s *f'), graph('« vvv »', 'vélo', DEB, 'f j *v r'), graph('« ch »', 'chat', DEB, 's *ch j f')]);
const T = (m, a, o, z) => ({ im: m, trou: [a, z], o: w(o), big: 1 });
const MANQUE = 'Dis le mot de l’image. Entoure ce qui manque.';
E(C, 'fr1-lit-sons-n-p-t-d-b-on-an', '1:letter-sound-intro#son-an', 'G1-052', MANQUE,
  [T('domino', '', 'b *d p t', 'omino'), T('melon', 'mel', 'an ou *on o', ''), T('panda', 'p', '*an a on ou', 'da')], [T('banane', '', '*b t d p', 'anane'), T('pantalon', 'p', 'on a ou *an', 'talon'), T('avion', 'avi', 'ou *on an o', '')], { cols: 3, t: { serre: 1, px: 46 } });
E(C, 'fr1-lit-sons-c-g-e-oi-eu-z', '1:letter-sound-intro#son-eu', 'G1-052', MANQUE,
  [T('carotte', '', 'g t *c ch', 'arotte'), T('poire', 'p', '*oi eu ou on', 're'), T('docteur', 'doct', 'oi ou on *eu', 'r')], [T('gomme', '', 'c *g d j', 'omme'), T('étoile', 'ét', 'eu on *oi ou', 'le'), T('tracteur', 'tract', '*eu ou oi on', 'r')], { cols: 3, t: { serre: 1, px: 46 } });
E(C, 'fr1-lit-sons-in-au-en-ai-c-g-doux', '1:letter-sound-intro#son-ai-ei', 'G1-052', MANQUE,
  [T('lapin', 'lap', '*in on an ou', ''), T('balai', 'bal', 'oi eu *ai au', ''), T('marteau', 'mart', 'ou *eau eu ain', '')], [T('sapin', 'sap', 'ou an *in on', ''), T('chaise', 'ch', '*ai oi au eu', 'se'), T('château', 'chât', 'eu ain ou *eau', '')], { cols: 3, t: { serre: 1, px: 46 } });
E(C, 'fr1-lit-sons-er-gn-ill-ail-ien', '1:letter-sound-intro#son-ail-eil-euil', 'G1-052', MANQUE,
  [T('araignée', 'arai', 'g *gn ch n', 'ée'), T('bouteille', 'bout', 'aille ouille euille *eille', ''), T('chenille', 'chen', '*ille aille eille ouille', '')], [T('montagne', 'monta', 'ch n *gn g', 'e'), T('grenouille', 'gren', 'eille *ouille aille euille', ''), T('béquilles', 'béqu', 'eille aille ouille *ille', 's')], { t: { serre: 1 } });

/* ================================================================================ 2. déchiffrer (GS, CP, CE2) */
C = 'blending-decoding';
const colle = (s, l) => ({ p: w(l), px: 60, dit: s });
E(C, 'frk-lit-entendre-les-sons', 'K:push-the-sounds#fusionner-avec-des-jetons', 'K-916', 'Écoute les sons, un par un. Colle-les dans ta tête et entoure l’image du mot.',
  [colle('« ch… a »', '*chat sapin chou'), colle('« l… u… n »', 'jupe lapin *lune'), colle('« k… o… k »', 'sac *coq cœur')], [colle('« l… i »', 'loup *lit nid'), colle('« r… o… b »', '*robe roue robot'), colle('« b… u… s »', 'bouche bol *bus')]);
const syll = (s, o) => ({ o: w(o), big: 1, serre: 1, dit: `« ${s} »` });
E(C, 'fr1-lit-premiers-sons', '1:letter-sound-intro#son-v-j', 'G1-052', 'Écoute la syllabe. Lis les quatre syllabes et entoure celle que tu as entendue.',
  [syll('ju', 'jo uj *ju vu'), syll('chi', '*chi si ich cha'), syll('fil', 'lif fal vil *fil')], [syll('vo', 'ov *vo jo va'), syll('chu', 'chi ju uch *chu'), syll('mal', '*mal lam mol nal')]);
const lire = (m, l) => ({ mot: m, p: w(l), px: 42, serre: 1 }), LIRE = 'Lis le mot. Entoure l’image qui va avec.';
E(C, 'fr1-lit-sons-n-p-t-d-b-on-an', '1:letter-sound-intro#son-an', 'G1-052', LIRE,
  [lire('bonbon', 'ballon *bonbon bol jambon'), lire('tomate', '*tomate tortue moto domino'), lire('mouton', 'melon montre maison *mouton')], [lire('melon', 'mouton lion *melon citron'), lire('banane', 'banc ananas cabane *banane'), lire('violon', '*violon voiture vélo avion')], { t: { gris: 1 } });
E(C, 'fr1-lit-sons-c-g-e-oi-eu-z', '1:letter-sound-intro#son-eu', 'G1-052', LIRE,
  [lire('cochon', 'coq couronne *cochon chocolat'), lire('poivron', 'poisson *poivron poire piano'), lire('docteur', '*docteur dragon tracteur dauphin')], [lire('castor', '*castor camion canard carotte'), lire('miroir', 'mouchoir armoire rivière *miroir'), lire('tracteur', 'docteur *tracteur train tortue')]);
E(C, 'fr1-lit-sons-in-au-en-ai-c-g-doux', '1:word-families-syllable-reading#syllabes-a-deux-consonnes', 'G1-331', LIRE,
  [lire('tigre', '*tigre tortue train guitare'), lire('plage', 'plume planète pluie *plage'), lire('peinture', 'peigne *peinture ceinture pieuvre')], [lire('arbre', 'armoire *arbre araignée abeille'), lire('glace', 'globe gland *glace gâteau'), lire('ceinture', '*ceinture cerise peinture citron')]);
E(C, 'fr1-lit-sons-er-gn-ill-ail-ien', '1:syllables-split#mots-longs', 'G1-326', LIRE,
  [lire('jardinier', 'jardin cuisinier *jardinier infirmière'), lire('citrouille', '*citrouille citron ceinture chenille'), lire('coquillage', 'écureuil portail coq *coquillage')], [lire('boulanger', '*boulanger bouclier rocher baignoire'), lire('grenouille', 'gorille guitare feuille *grenouille'), lire('épouvantail', 'éléphant *épouvantail fauteuil écureuil')]);
const vrai = (im, ...o) => ({ im, o, col: 1 });
E(C, 'fr1-lit-lire-des-phrases', '1:read-and-follow#vrai-ou-faux', 'G1-341', 'Regarde l’image. Lis les trois phrases. Entoure la phrase vraie.',
  [vrai('avion', 'Il roule sur des rails.', '*Il vole dans le ciel.', 'Il flotte sur la mer.'), vrai('grenouille', 'Elle a des plumes.', 'Elle a six pattes.', '*Elle nage dans la mare.'), vrai('fourchette', '*On mange avec.', 'On écrit avec.', 'On boit dedans.')], [
    vrai('baleine', '*Elle vit dans la mer.', 'Elle vit dans un nid.', 'Elle dort dans un lit.'), vrai('éléphant', 'Il a des plumes.', '*Il a une longue trompe.', 'Il a deux pattes.'), vrai('chaise', 'On boit avec.', 'On dort dedans.', '*On s’assoit dessus.')]);
const long = (txt, ...o) => ({ txt, o, col: 1 });
E(C, 'fr3-lit-lire-vite-et-avec-expression', '2:spell-by-syllables#mots-longs', 'G2-873', 'Lis la phrase, puis les trois mots, syllabe par syllabe. Entoure le mot qui existe et qui va avec la phrase.',
  [long('On y range beaucoup de livres.', 'une bilbiothèque', '*une bibliothèque', 'une bibliotèche'), long('Il garde le lait au froid.', '*un réfrigérateur', 'un réfigérateur', 'un réfrigétareur'), long('Cet animal du désert a une seule bosse.', 'un dromaraide', 'un dormadaire', '*un dromadaire')], [
    long('Cet animal énorme passe ses journées dans l’eau.', '*un hippopotame', 'un hippotopame', 'un hippopomate'), long('Il a un écran et un clavier.', 'un ordianteur', 'un ordiranteur', '*un ordinateur'), long('Il indique s’il fait chaud ou froid.', 'un thermotrème', '*un thermomètre', 'un thermètromre')]);

/* ================================================================================ 3. mots-outils (CP, CE1, CE2) */
C = 'sight-words';
const outil = (o, s) => { const l = w(o), r = l.find((x) => x[0] === '*').slice(1); return { o: l, big: 1, dit: `« ${r} ». ${s} « ${r} ».` }; };
const OUTIL = 'Écoute le petit mot et la phrase. Lis les quatre mots et entoure celui que tu as entendu.';
E(C, 'fr1-lit-premiers-sons', 'K:sight-words-reading#premiers-mots-outils', 'G1-052', OUTIL,
  [outil('un nu lune *une', 'Mamie a une moto.'), outil('*est se tes sel', 'La souris est petite.'), outil('la *le el les', 'Papa lave le vélo.')], [outil('nu *un une on', 'Je vois un loup.'), outil('te le *et la', 'Ali et Lola jouent.'), outil('*la al le ou', 'La lune brille.')], { t: { gris: 1, serre: 1 } });
E(C, 'fr1-lit-sons-n-p-t-d-b-on-an', 'K:sight-words-reading#des-mots-outils-dans-un-texte', 'G1-052', OUTIL,
  [outil('dos *dans mon sans', 'Le lapin est dans son terrier.'), outil('les me de *des', 'Papi achète des tomates.'), outil('*mes me les ma', 'Je range mes livres.')], [outil('sous rue *sur us', 'Le chat dort sur le tapis.'), outil('*les le des sel', 'Je mets les bottes de Papi.'), outil('non *mon ma on', 'Voici mon ballon.')], { t: { gris: 1, serre: 1 } });
const phrase = (a, z, o) => ({ phrase: [a, z], o: Array.isArray(o) ? o : w(o) });
E(C, 'fr1-lit-lire-des-phrases', '1:cloze#phrases-a-trous', 'G1-350', 'Lis la phrase et les trois petits mots. Entoure le petit mot qui manque.',
  [phrase('Lili joue', 'sa sœur.', 'très *avec aussi'), phrase('Papi va', 'le docteur.', '*chez très deux'), phrase('Il y a', 'chats dans le jardin.', 'chez avec *deux')], [phrase('Nina est', 'contente de son cadeau.', 'avec deux *très'), phrase('Le chat dort', 'la table.', 'très *sous deux'), phrase('Papi achète un gâteau', 'Lina.', '*pour très deux')]);
E(C, 'fr2-lit-contes-fables-poesie', '1:flash-words#mots-eclair', 'G1-967', OUTIL,
  [outil('grand *quand quatre quai', 'Quand il pleut, je prends mon parapluie.'), outil('trois trou *trop porte', 'Cette soupe est trop chaude.'), outil('*alors allons autres aller', 'Il fait froid, alors je mets un pull.')], [outil('homme comment *comme pomme', 'Il est grand comme son père.'), outil('*puis pluie pied depuis', 'Je me lave, puis je m’habille.'), outil('peur jour lune *leur', 'Les enfants rangent leur chambre.')], { grille: 1 });
const mots = (l, px = 180) => l.map(([m, s]) => dictee(m, `« ${m} ». ${s} « ${m} ».`, px));
const DICT = 'Écoute le mot et la phrase. Écris le mot dans la case.';
E(C, 'fr3-lit-copier-et-presenter', '3:frequent-words-by-heart#mots-invariables', 'G3-436', DICT,
  mots([['beaucoup', 'Il y a beaucoup de monde.'], ['pendant', 'On ne parle pas pendant le film.'], ['jamais', 'Mon chat ne mord jamais.']], 150), mots([['maintenant', 'Nous partons maintenant.'], ['souvent', 'Il pleut souvent ici.'], ['toujours', 'Léa arrive toujours à l’heure.']], 150), { cols: 3 });

/* ================================================================================ 4. orthographe (CP à CE2) */
C = 'spelling-patterns';
E(C, 'fr1-lit-premiers-sons', '1:dictation#dictee-de-syllabes', 'G1-053', 'Écoute la syllabe. Écris-la dans la case.', w('mi ru cha').map((s) => dictee(s, `« ${s} »`, 122)), w('fi la jou').map((s) => dictee(s, `« ${s} »`, 122)), { cols: 3 });
E(C, 'fr1-lit-sons-c-g-e-oi-eu-z', '1:silent-final-letters#lettres-finales-muettes', 'G1-058', 'Lis les trois mots. Un seul se termine par une lettre que tu n’entends pas : entoure ce mot.',
  [{ o: w('cheval tiroir *souris') }, { o: w('*chat four mur') }, { o: w('sud *nid sel') }], [{ o: w('canal *repas avril') }, { o: w('fleur bocal *petit') }, { o: w('*loup coq neuf') }]);
const accord = (im, ...o) => ({ im, fois: 3, o, col: 1 });
E(C, 'fr1-lit-nom-determinant-accords', '1:agreement-chain#la-chaine-d-accords', 'G1-057', 'Regarde les images. Entoure les mots bien écrits.',
  [accord('chaise', 'les petites chaise', '*les petites chaises', 'les petits chaises'), accord('camion', '*les grands camions', 'les grand camions', 'les grandes camions'), accord('ballon', 'les jolis ballon', 'les jolies ballons', '*les jolis ballons')], [
    accord('pomme', '*les petites pommes', 'les petits pommes', 'les petites pomme'), accord('mouton', 'les grandes moutons', 'les grands mouton', '*les grands moutons'), accord('sapin', 'les jolies sapins', '*les jolis sapins', 'les joli sapins')]);
E(C, 'fr1-lit-sons-er-gn-ill-ail-ien', '1:dictation#dictee-de-mots', 'G1-053', DICT,
  mots([['jupe', 'Léa porte une jupe rouge.'], ['main', 'Donne-moi la main.'], ['manteau', 'Mets ton manteau.']], 150), mots([['lune', 'La lune est ronde.'], ['pain', 'J’achète du pain.'], ['chapeau', 'Papi a un chapeau.']], 150), { cols: 3 });
const troue = (a, o) => noms(choix({ o: w(o), big: 1, motTrou: a.split('_'), serre: 1 }), [a.replace('_', w(o).find((x) => x[0] === '*').slice(1))], 'data-fp-names');
E(C, 'fr2-lit-reviser-les-sons', '2:spelling-rules#m-devant-m-b-p', 'G2-315', 'Lis le mot à trou. Entoure ce qui manque.',
  [troue('une l_pe', 'an *am en'), troue('la d_se', '*an am em'), troue('un p_pier', 'on ou *om')], [troue('un t_bour', '*am an en'), troue('un p_talon', 'am em *an'), troue('une tr_pette', 'on *om ou')], { cols: 3 });
E(C, 'fr2-lit-reviser-les-sons', '2:spelling-rules#c-cedille-g-ge-gu', 'G2-052', 'Lis le mot à trou. Entoure ce qui manque.',
  [troue('un gla_on', 'c *ç s'), troue('une _itare', '*gu g ge'), troue('un pi_on', 'g gu *ge')], [troue('une le_on', 's c *ç'), troue('une va_e', 'ge *gu g'), troue('un plon_on', '*ge g gu')], { cols: 3 });
/** un groupe à écrire au pluriel */
const pluriel = (a, det, r, px = 234) => () => KIT.card(`<div style="display:flex;flex-direction:column;gap:8px;padding-left:${px < 200 ? 20 : 26}px"><span class="fp-fl">${tx(a)}</span><div class="fl-row"><span class="fp-fl">${esc(det)}</span><div class="fl-write" data-lcs-answer="${esc(r)}" style="width:${px}px;height:${px < 200 ? 46 : 52}px"></div></div></div>`);
E(C, 'fr2-lit-accords-groupe-nominal', '2:noun-group-agreement#la-chaine-d-accords', 'G2-057', 'Écris le groupe au pluriel.',
  [pluriel('un petit train', 'des', 'petits trains'), pluriel('une voiture rouge', 'des', 'voitures rouges')], [pluriel('un grand sapin', 'des', 'grands sapins'), pluriel('une assiette jaune', 'des', 'assiettes jaunes')]);
E(C, 'fr3-lit-classes-de-mots-et-accords', '3:plural-nouns#des-journaux-des-bijoux', 'G3-057', 'Écris le nom au pluriel.',
  [pluriel('un journal', 'des', 'journaux', 128), pluriel('un bijou', 'des', 'bijoux', 128), pluriel('un bambou', 'des', 'bambous', 128)], [pluriel('un bocal', 'des', 'bocaux', 128), pluriel('un pou', 'des', 'poux', 128), pluriel('un verrou', 'des', 'verrous', 128)], { cols: 3 });
const SSOO = (r) => ['on', 'ont', 'son', 'sont'].map((x) => (x === r ? '*' : '') + x);
const mele = (r, k) => { const a = SSOO(r), i = a.findIndex((x) => x[0] === '*'), [x] = a.splice(i, 1); a.splice(k, 0, x); return a; };
E(C, 'fr3-lit-accord-sujet-verbe-homophones', '3:homophones#son-sont-on-ont', 'G3-062', 'Lis la phrase. Entoure le mot qui manque.',
  [phrase('Les clés', 'sur la table.', mele('sont', 0)), phrase('Lina range', 'vélo.', mele('son', 2)), phrase('Les voisins', 'un chien.', mele('ont', 3)), phrase('Ce soir,', 'dîne tôt.', mele('on', 1))], [
    phrase('Mes frères', 'une tente.', mele('ont', 1)), phrase('Demain,', 'part à la mer.', mele('on', 3)), phrase('Les rues', 'vides.', mele('sont', 2)), phrase('Hugo cherche', 'cartable.', mele('son', 0))]);

/* ================================================================================ 5. écrire des phrases (CP à CE2) */
C = 'sentence-writing';
const separe = (...o) => ({ o, col: 1, memes: 1 });
E(C, 'fr1-lit-cursive-et-copie', 'K:spaces-between-words#l-espace-entre-les-mots', 'G1-730', 'Entoure la phrase où les mots sont bien séparés.',
  [separe('Papa réparela moto.', '*Papa répare la moto.', 'Papa répa re la moto.'), separe('*Le chat est sur le lit.', 'Lechat est sur le lit.', 'Le chat est sur le l it.'), separe('Lili a unvélo.', 'Li li a un vélo.', '*Lili a un vélo.')], [
    separe('Maman lave la sa lade.', 'Maman lavela salade.', '*Maman lave la salade.'), separe('La pou le est sur le mur.', '*La poule est sur le mur.', 'La poule est surle mur.'), separe('*Rémi a un robot.', 'Ré mi a un robot.', 'Rémi aun robot.')], { t: { gris: 1 } });
const signe = (a, z, s, k) => { const o = ['.', '?', ','].filter((x) => x !== s); o.splice(k, 0, '*' + s); return { dire: [a, z], o, big: 1 }; };
E(C, 'fr1-lit-sons-c-g-e-oi-eu-z', '2:sentence-types#point-question-exclamation', 'G2-638', 'Lis la phrase. Entoure le signe qui manque à la fin.',
  [signe('Papa demande', 'Où est mon sac', '?', 1), signe('Lola raconte', 'Mon chat a dormi', '.', 2), signe('Mamie demande', 'Veux-tu une pomme', '?', 0), signe('Le docteur dit', 'Tu es guéri', '.', 1)], [
    signe('Nina raconte', 'Le bus est parti', '.', 0), signe('Tom demande', 'Qui a mon stylo', '?', 2), signe('Papi dit', 'La soupe est prête', '.', 1), signe('Sami demande', 'As-tu un frère', '?', 1)]);
// la phrase reste sur papier (écrite à la main, tout ordre juste accepté) : la réponse n'est que sur le corrigé
const etiq = (l, r) => (ctx) => KIT.card(`<div style="display:flex;flex-direction:column;gap:6px;width:630px;padding-left:26px;box-sizing:border-box"><div class="fp-tiles">${l.map((x) => `<span class="fl-tile fp-fl">${tx(x)}</span>`).join('')}</div>${drawn(ctx, r, `<span class="fp-line" style="display:flex;width:604px;align-items:center;justify-content:center;line-height:30px;font-family:'Baloo 2',cursive;font-weight:700;font-size:24px;color:${KEY}">${ctx.key ? esc(r) : ''}</span>`)}</div>`);
E(C, 'fr1-lit-lire-des-phrases', '1:unscramble-sentence#phrases-melangees', 'G1-282', 'Lis les étiquettes. Remets-les dans l’ordre et écris la phrase sur la ligne.',
  [etiq(['boit', 'du lait', 'le chat'], 'Le chat boit du lait.'), etiq(['dort', 'dans son lit', 'papi'], 'Papi dort dans son lit.')], [etiq(['une pomme', 'la fille', 'mange'], 'La fille mange une pomme.'), etiq(['joue', 'mamie', 'avec son chien'], 'Mamie joue avec son chien.')], { cols: 1 });
const bien = (s, ordre) => ({ o: [...ordre].map((x) => (x === '*' ? '*' + s : x === 'm' ? s[0].toLowerCase() + s.slice(1) : s.slice(0, -1))), col: 1 });
E(C, 'fr1-lit-ecrire-ses-textes', '1:revise-and-edit-checklist#je-relis-j-ameliore', 'G1-742', 'Entoure la phrase bien écrite, avec sa majuscule et son point.',
  [bien('Mon frère lit une histoire.', 'm*p'), bien('Les oiseaux chantent.', '*pm'), bien('Le vent souffle fort.', 'pm*')], [bien('Ma tante habite à Lyon.', '*mp'), bien('Les enfants dessinent.', 'mp*'), bien('La neige tombe encore.', 'p*m')]);
const deux = (...o) => ({ o, col: 1, serre: 1 });
E(C, 'fr2-lit-phrase-et-ponctuation', '2:sentence-boundaries#majuscule-et-point', 'G2-274', 'Où finit la première phrase ? Entoure la ligne où les deux phrases sont bien séparées.',
  [deux('Le chat dort le. Chien joue.', '*Le chat dort. Le chien joue.', 'Le chat. Dort le chien joue.'), deux('Il pleut nous. Rentrons vite.', 'Il. Pleut nous rentrons vite.', '*Il pleut. Nous rentrons vite.'), deux('*Ma sœur lit. Mon frère dessine.', 'Ma sœur. Lit mon frère dessine.', 'Ma sœur lit mon. Frère dessine.')], [
    deux('Le train. Part les enfants crient.', 'Le train part les. Enfants crient.', '*Le train part. Les enfants crient.'), deux('*Il neige. Nous sortons vite.', 'Il neige nous. Sortons vite.', 'Il. Neige nous sortons vite.'), deux('Mon père cuisine ma. Mère bricole.', '*Mon père cuisine. Ma mère bricole.', 'Mon père. Cuisine ma mère bricole.')]);
E(C, 'fr2-lit-ecrire-a-partir-d-images', '1:joining-words#et-mais-parce-que', 'G1-594', 'Lis la phrase. Entoure le mot qui relie les deux idées.',
  [phrase('Nina met son manteau', 'il fait froid.', ['ou', 'mais', '*parce que']), phrase('Nous avons bien joué,', 'nous avons perdu.', ['parce que', '*mais', 'ou']), phrase('Lina achète un cahier', 'une gomme.', ['*et', 'parce que', 'mais'])], [
    phrase('J’ai bien cherché,', 'je n’ai rien trouvé.', ['*mais', 'ou', 'parce que']), phrase('Papi plante des tomates', 'des salades.', ['mais', 'parce que', '*et']), phrase('Tom reste au lit', 'il est malade.', ['ou', '*parce que', 'mais'])]);
const temps = (a, z, ...o) => ({ phraseV: [a, z], o, col: 1 });
E(C, 'fr3-lit-ecrire-un-recit', '3:time-words-in-stories#soudain-puis-enfin', 'G3-977', 'Lis les phrases. Entoure les mots qui manquent.',
  [temps('Zoé épluche les légumes.', ', Adam met la table.', 'D’abord', 'La veille', '*Pendant ce temps'), temps('Nous lisons tranquillement.', ', la lumière s’éteint !', '*Soudain', 'La veille', 'D’abord'), temps('', ', on casse les œufs. Ensuite, on ajoute le sucre.', 'Enfin', '*D’abord', 'Pendant ce temps')], [
    temps('La forêt est silencieuse.', ', une branche craque derrière nous !', 'La veille', '*Soudain', 'D’abord'), temps('Je plie la feuille, puis je colle les bords.', ', je décore ma boîte.', '*Enfin', 'La veille', 'D’abord'), temps('Lucas monte la tente.', ', sa sœur ramasse du bois.', 'La veille', 'D’abord', '*Pendant ce temps')]);

/* ================================================================================ le geste d'écriture (GS) : on trace, l'adulte regarde
 * Le modèle est en vert ; l'enfant repasse les pointillés, puis il continue seul jusqu'au bout de la bande. Le point orange montre où
 * poser le crayon ; le sens n'est écrit que sur le corrigé (flèche), car c'est lui que l'adulte observe. */
const LW = 640, f1 = (n) => (Math.round(n * 10) / 10).toString();
const dot = (x, y, r = 5.5) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${DOT}"/>`;
const fleche = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; return `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${KEY}" stroke-width="3" stroke-linecap="round"/><path d="M8,0 L-4,-6 V6 Z" transform="translate(${f1(x2)} ${f1(y2)}) rotate(${f1(a)})" fill="${KEY}"/>`; };
const bande = (label, h, dessin) => (ctx) => KIT.card(drawn(ctx, label, `<svg width="${LW}" height="${h}" viewBox="0 0 ${LW} ${h}" style="display:block"><rect x="1" y="1" width="${LW - 2}" height="${h - 2}" rx="12" fill="#FFFFFF" stroke="#E4DCCB" stroke-width="1.5"/><g fill="none" stroke-linecap="round" stroke-linejoin="round">${dessin(ctx.key)}</g></svg>`));
/** des traits séparés : (dx, dy) = le trait ; x0, y0 = le départ ; n traits, le premier en modèle, quatre en pointillés */
const traits = (label, dx, dy, h, pas, y0) => bande(label, h, (key) => { let s = ''; const n = Math.floor((LW - 40 - Math.max(dx, 0)) / pas), x0 = dx < 0 ? 34 - dx : 34;
  for (let i = 0; i < n; i++) { const x = x0 + i * pas; if (x + dx > LW - 12 || x > LW - 12) break; if (i === 0) s += `<line x1="${x}" y1="${y0}" x2="${x + dx}" y2="${y0 + dy}" stroke="${TEAL}" stroke-width="5"/>`; else if (i < 4) s += `<line x1="${x}" y1="${y0}" x2="${x + dx}" y2="${y0 + dy}" stroke="${GREY}" stroke-width="3" stroke-dasharray="1 9"/>`; else if (key) s += `<line x1="${x}" y1="${y0}" x2="${x + dx}" y2="${y0 + dy}" stroke="${KEY}" stroke-width="3"/>`; s += dot(x, y0); }
  if (key) { const l = Math.hypot(dx, dy); s += fleche(x0 + dx * 0.25 + 12 * (dy ? 1 : 0), y0 + dy * 0.25 - 12 * (dy ? 0 : 1), x0 + dx * 0.75 + 12 * (dy ? 1 : 0), y0 + dy * 0.75 - 12 * (dy ? 0 : 1)); void l; } return s; });
/** une ligne continue faite d'un motif répété ; seg(x) = le tracé d'un motif qui commence à x ; m = sa largeur */
const ligne = (label, h, m, depart, seg, sens) => bande(label, h, (key) => { const n = Math.floor((LW - 60) / m), x0 = 30, d = (a, b) => `M${x0 + a * m},${depart}` + Array.from({ length: b - a }, (_, i) => seg(x0 + (a + i) * m)).join('');
  return `<path d="${d(0, 1)}" stroke="${TEAL}" stroke-width="5"/><path d="${d(1, 3)}" stroke="${GREY}" stroke-width="3" stroke-dasharray="1 9"/>` + (key ? `<path d="${d(3, n)}" stroke="${KEY}" stroke-width="3"/>` + fleche(...sens(x0)) : '') + dot(x0, depart) + `<path d="M${x0 + n * m + 8},${h / 2 - 9} l3,6 6.5,1 -4.7,4.6 1.1,6.5 -5.9,-3.1 -5.9,3.1 1.1,-6.5 -4.7,-4.6 6.5,-1 z" fill="${DOT}" stroke="none"/>`; });
const B2 = 'frk-lit-geste-graphisme', G = (cle, type, instr, A, B) => { P[B2 + '|' + cle] = { type, cols: 1, instr, css: PCSS, A, B }; };
G('K:pre-writing-strokes#lignes-droites-et-obliques', 'K-422', 'Pose ton crayon sur le point orange. Repasse les traits, puis trace les autres sans aide.',
  [traits('des traits debout, de haut en bas', 0, 56, 84, 52, 14), traits('des traits penchés, de haut en bas', -34, 56, 84, 56, 14)], [traits('des traits couchés, de gauche à droite', 50, 0, 84, 78, 42), traits('des traits penchés de l’autre côté, de haut en bas', 34, 56, 84, 56, 14)]);
const zig = (haut, bas, m) => (x) => ` L${x + m / 2},${haut} L${x + m},${bas}`;
G('K:pre-writing-strokes#lignes-brisees', 'K-244', 'Pose ton crayon sur le point orange. Repasse, puis continue jusqu’à l’étoile.',
  [ligne('de grandes montagnes : je monte, stop, je descends, stop', 96, 72, 82, zig(16, 82, 72), (x) => [x + 2, 62, x + 24, 22]), ligne('de petites montagnes, sans lever le crayon', 96, 48, 66, zig(30, 66, 48), (x) => [x, 52, x + 14, 28])], [
    ligne('des pointes qui descendent : je descends, stop, je monte, stop', 96, 72, 16, zig(82, 16, 72), (x) => [x + 2, 36, x + 24, 78]), ligne('de petites dents, sans lever le crayon', 96, 48, 30, zig(66, 30, 48), (x) => [x, 44, x + 14, 68])]);
const pont = (r, y) => (x) => ` A${r},${y} 0 0 1 ${x + 2 * r},BAS`;
const ponts = (r, hh, bas) => (x) => pont(r, hh)(x).replace('BAS', bas);
const vague = (m, a, y) => (x) => ` C${x + m * 0.18},${y - a} ${x + m * 0.32},${y - a} ${x + m / 2},${y} C${x + m * 0.68},${y + a} ${x + m * 0.82},${y + a} ${x + m},${y}`;
G('K:pre-writing-strokes#vagues-et-ponts', 'K-245', 'Pose ton crayon sur le point orange. Repasse, puis continue jusqu’à l’étoile sans lever le crayon.',
  [ligne('des ponts : je monte, je tourne, je redescends', 84, 58, 70, ponts(29, 52, 70), (x) => [x + 2, 34, x + 16, 12]), ligne('des vagues rondes', 84, 96, 42, vague(96, 40, 42), (x) => [x + 6, 20, x + 26, 6])], [
    ligne('des ponts plus larges : je monte, je tourne, je redescends', 84, 72, 70, ponts(36, 52, 70), (x) => [x + 2, 36, x + 18, 12]), ligne('des vagues : je descends, je remonte', 84, 96, 42, vague(96, -40, 42), (x) => [x + 6, 64, x + 26, 78])]);

/* la cursive : une lettre modèle, deux à repasser, puis le point de départ seul ; entre les deux lignes, la hauteur du « e » */
const ADV = require(path.join(WG, 'primitives', 'cursive-advances.json'))['fr-trad'], large = (s, fs) => [...s].reduce((a, c) => a + (ADV[c] || 0.5), 0) * fs;
// le départ et le premier geste de chaque lettre, mesurés sur la police de la page (les mêmes que dans _fr-lit-k-modes-d.js)
const DUCT = {
  e: { s: [-0.04, 0.03], a: [[0.03, 0.03], [0.14, 0.09], [0.25, 0.18], [0.32, 0.29]] }, l: { s: [-0.04, 0.03], a: [[0.03, 0.03], [0.13, 0.13], [0.24, 0.34], [0.32, 0.65]] },
  c: { s: [0.43, 0.4], a: [[0.36, 0.46], [0.27, 0.48], [0.16, 0.42], [0.1, 0.27]] }, a: { s: [0.42, 0.44], a: [[0.34, 0.47], [0.25, 0.47], [0.14, 0.39], [0.1, 0.24]] }, o: { s: [0.3, 0.48], a: [[0.21, 0.46], [0.13, 0.38], [0.1, 0.25], [0.13, 0.12]] },
  m: { s: [-0.02, 0.36], a: [[0.01, 0.44], [0.07, 0.48], [0.14, 0.42], [0.16, 0.28], [0.16, 0.12]] }, n: { s: [-0.02, 0.36], a: [[0.01, 0.44], [0.07, 0.48], [0.14, 0.42], [0.16, 0.28], [0.16, 0.12]] },
};
DUCT.d = DUCT.a;   // le d commence comme le a
const ecrire = (s, label, X = 22) => (ctx) => {
  const g = SR.rulingGeometry({ unit: L1.UNIT, kind: 'doble', X }), sw = large(s, g.fs), step = Math.max(sw + g.fs * 0.5, 62), d = DUCT[s[0]], items = []; let mk = '';
  for (let i = 0, x = 22; x + sw < LW - 10; i++, x += step) {
    if (i < 3 || ctx.key) items.push(CW.cwText({ unit: L1.UNIT, text: s, fs: g.fs, yB: g.yB, left: x, role: i === 0 || i > 2 ? 'model' : 'trace' }).replace(/color:#[0-9A-Fa-f]{6}/, (m) => (i > 2 ? 'color:' + KEY : i ? 'color:' + GREY : m)));
    mk += dot(x + d.s[0] * g.fs, g.yB - d.s[1] * g.fs, 3.6);
    if (i === 0 && ctx.key) { const pts = d.a.map((p) => [x + p[0] * g.fs, g.yB - p[1] * g.fs]), [ex, ey] = pts.at(-1), [bx, by] = pts.at(-2); mk += `<path d="M${pts.map((p) => p.map(f1).join(',')).join(' L')}" fill="none" stroke="${KEY}" stroke-width="2.6"/><path d="M7,0 L-4,-5 V5 Z" transform="translate(${f1(ex)} ${f1(ey)}) rotate(${f1(Math.atan2(ey - by, ex - bx) * 180 / Math.PI)})" fill="${KEY}"/>`; }
  }
  const row = CW.cwRow({ kind: 'doble', unit: L1.UNIT, geom: g, w: LW, marginX: 6, row: 'x', inner: items.join('') + `<svg width="${LW}" height="${g.rowH}" viewBox="0 0 ${LW} ${g.rowH}" style="position:absolute;left:0;top:0;overflow:visible">${mk}</svg>` }).replace(/#DDEBE8/g, '#E3EFEC');   // la bande reste pâle : les lettres grises se voient
  return KIT.card(drawn(ctx, label, `<span style="display:block;line-height:normal;height:${Math.round(g.yB + X * 0.95)}px;overflow:hidden;background:#FFFFFF;border:1.5px solid #E4DCCB;border-radius:12px">${row}</span>`));
};
const B3 = 'frk-lit-ecrire-en-cursive', H = (cle, type, instr, A, B) => { P[B3 + '|' + cle] = { type, cols: 1, instr, css: PCSS + `[data-dec] .cw-row{margin:0}`, A, B }; };
const SUIS = 'Pars du point orange. Repasse les lettres grises, puis écris les autres sans aide.';
H('K:cursive-letters#les-boucles-e-l', 'K-116', SUIS, [ecrire('e', 'e : une petite boucle, entre les deux lignes'), ecrire('ll', 'll : deux grandes boucles attachées')], [ecrire('l', 'l : une grande boucle, bien plus haute que la ligne du haut'), ecrire('ee', 'ee : deux petites boucles attachées')]);
H('K:cursive-letters#les-rondes-c-a-o-d', 'K-116', SUIS, [ecrire('c', 'c : je tourne vers la gauche et je m’arrête avant de fermer'), ecrire('a', 'a : je tourne vers la gauche, je ferme, je redescends')], [ecrire('o', 'o : je tourne vers la gauche et je ferme le rond'), ecrire('d', 'd : le rond vers la gauche, je monte haut, je redescends')]);
H('K:cursive-joins#attacher-deux-lettres', 'K-117', 'Pars du point orange. Repasse les lettres grises, puis écris les autres en les attachant bien.', [ecrire('ma', 'ma : m et a, attachés'), ecrire('le', 'le : une grande boucle, une petite, attachées')], [ecrire('la', 'la : l et a, attachés'), ecrire('me', 'me : trois ponts, une petite boucle, attachés')]);

module.exports = { P };

/* node scripts/assessments/authored/fr-ladders.js : la place des bonnes réponses, et l'élève qui entoure toujours la même place ou le même mot */
if (require.main === module) {
  const count = [0, 0, 0, 0]; let bad = 0, n = 0;
  for (const [k, p] of Object.entries(P)) {
    const seq = {};
    for (const f of ['A', 'B']) {
      const c = p[f].filter((x) => x.ok !== undefined); if (!c.length) continue; n++;
      const pos = c.map((x) => x.ok); pos.forEach((x) => count[x]++); seq[f] = pos.join('-');
      const max = Math.max(...[0, 1, 2, 3].map((i) => pos.filter((x) => x === i).length)); if (pos.length - max < 2) { bad++; console.log('une seule place suffit : ' + k + ' ' + f + ' ' + seq[f]); }
    }
    if (seq.A && seq.A === seq.B) { bad++; console.log('A et B : les mêmes places : ' + k + ' ' + seq.A); }
  }
  console.log(`${n} parties à choix (A et B), ${bad} à revoir ; places 1, 2, 3, 4 : ${count.join(', ')}`); process.exitCode = bad ? 1 : 0;
}
