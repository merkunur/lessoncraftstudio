'use strict';
/**
 * Les cartes choisies une à une dans les évaluations de français du CE2 (fr-units-3, 2026-12-22, après la relecture). La forme B n'a
 * jamais les réponses de la forme A dans le même ordre : l'élève qui refait l'évaluation, ou le voisin qui a l'autre feuille, ne sait
 * pas la suite ; et chaque réponse que la consigne propose est juste au moins une fois quelque part. Une carte est nommée par le
 * début de son texte et sa réponse ; les cartes sont dans types/_shared/native/_fr-units-3-checks-data.js (CE1 : _fr-units-2-…).
 * The rule of this is in build-checks.js: list otherOrder of lists/fr.lit-3.json (the build stops).
 */
const P = {};
const NL = '[^A-Za-zÀ-ÖØ-öø-ÿŒœ0-9]*';
const re = (s) => { const [t, a] = s.split(' = '); const w = (x) => x.split(/[^\p{L}\p{N}]+/u).filter(Boolean).join(NL); return '(?:^|[^A-Za-zÀ-ÖØ-öø-ÿŒœ0-9])' + w(t) + '.*→' + NL + w(a) + NL + '$'; };
// the direction of the lesson, where the direction of the worksheet type says less (an authored part takes it from here)
const INSTR = {
  '3:third-group-verbs#present-aller-venir': 'Lis la phrase. Entoure aller ou venir au présent, bien écrit.',
  '2:verb-tenses#etre-avoir-imparfait': 'Être ou avoir ? Entoure le verbe à l’imparfait, bien écrit.',
  '2:verb-tenses#etre-avoir-futur': 'Être ou avoir ? Entoure le verbe au futur, bien écrit.',
  '2:verb-tenses#etre-avoir-passe-compose': 'Être ou avoir ? Entoure le verbe au passé composé, bien écrit.',
  '3:homophones#a-a-et-est': 'a ou à, et ou est ? Essaie le mot témoin, puis entoure.',
  '3:homophones#son-sont-on-ont': 'son ou sont, on ou ont ? Essaie le mot témoin, puis entoure.',
};
const X = (key, type, A, B) => { const i = INSTR[key.split('|').pop()]; P[key] = { type, ...(i ? { instr: i } : {}), pickA: A.map(re), pickB: B.map(re) }; };
const U = (u, lesson, type, A, B) => X('fr3-lit-' + u + '|' + lesson, type, A, B);
const Y = (t, u, lesson, type, A, B) => X('year-3-literacy-' + t + '|' + u + '|' + lesson, type, A, B);

U('phrase-sujet-verbe-complements', '2:expansion-test#les-complements', 'G2-892', ['Awa dessine un voilier = Quoi', 'Papi pêche près du pont = Où', 'Il neige depuis hier = Quand'], ['Le facteur passe vers midi = Quand', 'Le chien ronge un os = Quoi', 'Le train s’arrête à Dijon = Où']);
U('phrase-sujet-verbe-complements', '2:sentence-types#types-de-phrases', 'G3-451', ['Nous partons à la montagne = déclarative', 'Prends ton manteau = impérative', 'Quand rentrez-vous = interrogative'], ['Qui a caché mes gants = interrogative', 'Tu as fermé la fenêtre = déclarative', 'Apporte-moi le livre bleu = impérative']);
U('present-verbes-irreguliers', '3:third-group-verbs#present-aller-venir', 'G3-054', ['Nina et Léa = viennent', 'Je au marché = vais'], ['Les trains = vont', 'Tu avec nous = viens']);
U('copier-et-presenter', '3:check-my-handwriting#mon-ecriture-est-elle-lisible', 'G3-459', ['Le train arrive = Mets le point', 'Lesoleil = Sépare les mots'], ['Monchat = Sépare les mots', 'le chien dort = Mets la majuscule']);
U('copier-et-presenter', '3:accents-in-closed-syllables#les-accents', 'G3-059', ['une m rveille = e', 'une toile = é', 'une pi ce = è'], ['une rivi re = è', 'une cole = é', 'une assi tte = e']);
U('classes-de-mots-et-accords', '3:parts-of-speech#la-chasse-aux-mots', 'G3-743', ['Ils montent = pronom', 'Mes bottes = déterminant', 'Les feuilles tombent = verbe'], ['Le clown jongle = verbe', 'Vous parlez = pronom', 'Ce livre = déterminant']);
U('imparfait-et-futur', '2:verb-tenses#etre-avoir-imparfait', 'G2-059', ['Avant tu les cheveux = avais', 'Avant nous voisins = étions'], ['Avant cette rue = était', 'Avant ils un âne = avaient']);
U('imparfait-et-futur', '2:verb-tenses#etre-avoir-futur', 'G2-059', ['Demain je à la gare = serai', 'Demain nous un chiot = aurons'], ['Demain tu neuf ans = auras', 'Demain mes amis = seront']);
U('passe-compose', '2:verb-tenses#etre-avoir-passe-compose', 'G2-059', ['Hier Nina courageuse = a été', 'Hier vous un cadeau = avez eu'], ['Hier j très faim = ai eu', 'Hier nous sages = avons été']);
U('ecrire-un-recit', '3:plan-a-story#je-planifie', 'G3-698', ['Un matin un vieux marin = le début', 'Alors le marin bouche = la solution'], ['Alors des lucioles = la solution', 'Soudain la lampe = le problème']);
U('ecrire-un-recit', '3:dialogue-and-description#faire-parler-les-personnages', 'G3-664', ['Qui veut jouer = demanda Nina', 'Je suis si fatigué = soupira l’ogre'], ['Rangez vos armures = ordonna la reine', 'Quand partons = demanda Awa']);
U('ecrire-un-recit', '3:time-words-in-stories#soudain-puis-enfin', 'G3-977', ['Nous attendons depuis = Enfin', 'Papa lave = Pendant ce temps'], ['Le chat dort = Pendant ce temps', 'Nous marchons sans = Soudain']);
U('accord-sujet-verbe-homophones', '3:homophones#a-a-et-est', 'G3-062', ['un moulin = à', 'Ma sœur = a', 'Il mange = et'], ['Le lait = est', 'une brosse = à', 'Il y = a']);
U('accord-sujet-verbe-homophones', '3:homophones#son-sont-on-ont', 'G3-062', ['Mes amis = ont', 'Où = sont', 'Tom finit = son'], ['Ici = on', 'Le chien ronge = son', 'Mes mains = sont']);
U('lire-et-exposer', '3:text-purposes#raconter-informer-dire-de-faire', 'G3-673', ['Avant de sortir = dire de faire', 'La vieille horloge = raconter'], ['La baleine bleue = informer', 'Creuse un petit = dire de faire']);
U('lire-et-exposer', '3:maps-diagrams-photos#texte-carte-schema', 'G3-975', ['Que dit la grand = le récit', 'Quelle ville est au bord = la carte'], ['Quelle ville est au nord = la carte', 'En quel mois = le graphique']);
U('poesie-theatre-legendes', '3:poem-rhyme-simile-repetition#rimes-et-images', 'G3-685', ['Une étoile est = une rime', 'Ses yeux brillent = une comparaison'], ['La neige est = une comparaison', 'Il pleut il pleut = une répétition']);
U('poesie-theatre-legendes', '3:kinds-of-traditional-tales#conte-fable-legende', 'G3-979', ['Il était une fois une princesse = un conte', 'On raconte que l’enchanteur = une légende'], ['Dans le Jura = une légende', 'Un lion se moque = une fable']);
U('ecrire-pour-etre-lu-debattre', '3:write-for-a-reader#a-qui-j-ecris', 'G3-704', ['T’as vu = à un copain', 'Monsieur le Maire = à la mairie'], ['Madame notre ballon = à la directrice', 'Salut Je t’attends = à un copain']);
U('ecrire-pour-etre-lu-debattre', '3:opinion-and-reasons#un-avis-des-arguments', 'G3-694', ['La route est dangereuse = contre', 'Mon vélo a une sonnette = hors sujet'], ['La télévision est dans = hors sujet', 'Nous mangerions = pour']);
Y('middle', 'fr3-lit-phrase-sujet-verbe-complements', '2:expansion-test#les-complements', 'G2-892', ['Après le repas = Quand', 'Tom ouvre = Quoi', 'Le chat dort = Où'], ['Les enfants jouent = Où', 'Chaque soir = Quand', 'Ma tante répare = Quoi']);
Y('middle', 'fr3-lit-copier-et-presenter', '3:accents-in-closed-syllables#les-accents', 'G3-059', ['une sorci re = è', 'la r ponse = é'], ['un m decin = é', 'un z bre = è']);
Y('end', 'fr3-lit-phrase-sujet-verbe-complements', '2:sentence-types#types-de-phrases', 'G3-451', ['Est-ce que le bus = interrogative', 'La lune éclaire = déclarative', 'Écrivez la date = impérative'], ['Ne cours pas = impérative', 'Veux-tu une pomme = interrogative', 'Le bus ne passe = déclarative']);
Y('end', 'fr3-lit-classes-de-mots-et-accords', '3:parts-of-speech#la-chasse-aux-mots', 'G3-743', ['Cette route = déterminant', 'Elle court = pronom', 'Le moteur chauffe = nom commun'], ['Le facteur sonne = nom commun', 'Notre chat = déterminant', 'Nous rentrons = pronom']);
Y('end', 'fr3-lit-accord-sujet-verbe-homophones', '3:homophones#a-a-et-est', 'G3-062', ['Ce café = est', 'du sel = et', 'Ce livre = à'], ['Nous partons = à', 'La soupe = est', 'Léa rit = et']);
/* ---------------- Le début du CE2 : ce que l'enfant apporte du CE1. Cartes écrites pour cette évaluation (les évaluations du CE1 ont pris
   celles de leur réserve) ; l'étoile marque la bonne réponse, jamais à la même place sur toutes les cartes d'une partie. */
const path = require('path');
const { CSS } = require('./fr-lit-1.js');
const KIT = require(path.join(__dirname, '..', '..', 'worksheet-gen', 'types', '_shared', 'de-check-kit.js'));
const nb = (t) => KIT.esc(String(t).replace(/ ([?!;])/g, '\u202f$1').replace(/ :/g, '\u00a0:').replace(/ »/g, '\u202f»').replace(/« /g, '«\u202f')).replace(/(\p{L})-(?=\p{L})/gu, '$1-\u2060');
const D3 = CSS + '[data-dec] .f3-u{text-decoration:underline;text-decoration-thickness:2.5px;text-underline-offset:4px;text-decoration-color:#146B5E}[data-dec] .f3-m{font-size:21px;line-height:27px;white-space:nowrap}';
const carte = (haut, o, q) => {
  const ok = o.findIndex((x) => x[0] === '*'), list = o.map((x) => x.replace(/^\*/, ''));
  if (o.filter((x) => x[0] === '*').length !== 1 || new Set(list).size !== list.length) throw new Error('fr-lit-3: ' + o.join(' / '));
  const long = o.some((x) => x.length > 12) || o.join('').length > 24, h = nb(haut).replace(/_/g, () => `<span class="fl-gap" style="width:${/ _ /.test(haut) ? 84 : 36}px"></span>`).replace(/&lt;(.+?)&gt;/g, '<span class="f3-u">$1</span>');
  const f = () => KIT.card(`<div style="display:flex;flex-direction:column;gap:7px"><div class="fl-box fl-t${o.every((x) => x.length < 5) ? ' f3-m' : ''}"><div>${h}</div></div>${q ? `<div class="fl-q"><span>${nb(q)}</span></div>` : ''}<div class="dec-opts${long ? ' col' : ''}">${list.map((w, i) => KIT.opt({ html: nb(w), choice: w, ok: i === ok, style: '' })).join('')}</div></div>`);
  f.ok = ok; return f;
};
const c = (t) => { const f = t.split(' | '); return /^\?/.test(f[1]) ? carte(f[0], f.slice(2), f[1].slice(1).trim()) : carte(f[0], f.slice(1)); };
const Z = (u, lesson, type, cols, instr, A, B, fixed) => { P['year-3-literacy-beginning|fr2-lit-' + u + '|' + lesson] = { type, cols, instr, css: D3, A: A.map(c), B: B.map(c) }; if (!fixed) for (const x of [A, B]) if (x.length > 1 && new Set(x.map(c).map((y) => y.ok)).size === 1) throw new Error('fr-lit-3, same place: ' + x.join(' ; ')); };
const TY = ' | déclarative | interrogative | impérative', NV = ' | nom | verbe | adjectif';
const st = (l, a) => l.replace(' | ' + a, ' | *' + a);
Z('reviser-les-sons', '2:one-sound-several-spellings#e-ferme-e-ouvert', 'G2-051', 3, 'Lis le mot ou la phrase. Entoure ce qui manque.', ['le jardini_ | é | *er | ez', 'une bal_ne | *ei | ai | ê', 'une fus_e | er | ez | *é'], ['un poul_ | ai | ê | *et', 'un citronni_ | *er | é | ez', 'le march_ | ez | *é | er']);
Z('phrase-et-ponctuation', '2:sentence-types#les-trois-types-de-phrases', 'G2-062', 3, 'Lis la phrase. Est-elle déclarative, interrogative ou impérative ? Entoure.', [st('Le train entre en gare.' + TY, 'déclarative'), st('Range ta chambre.' + TY, 'impérative'), st('Combien de frères as-tu ?' + TY, 'interrogative')],
  [st('Quand part le bateau ?' + TY, 'interrogative'), st('Ma sœur apprend le piano.' + TY, 'déclarative'), st('Attends-moi ici.' + TY, 'impérative')]);
Z('lire-et-comprendre-des-recits', '2:read-and-answer#lecture-et-questions', 'G2-254', 2, 'Lis le texte et la question. Entoure la réponse.', [
  'Ce matin, Emma arrose les plantes de la classe. Elle donne trop d’eau au cactus. L’eau coule sur le bureau de la maîtresse. Vite, Samir prend une éponge ! | ? Qui prend une éponge ? | la maîtresse | *Samir | Emma',
  'Le boulanger se lève à trois heures. Il prépare la pâte, puis il allume le four. À six heures, les premiers pains sont dorés. Le magasin ouvre une heure plus tard. | ? Que se passe-t-il à six heures ? | *Les pains sont dorés. | Le four s’allume. | Le magasin ouvre.'], [
  'Nora perd une dent à la cantine. Elle la range dans sa poche, mais sa poche est trouée ! Toute la classe cherche. C’est le chien du gardien qui trouve la dent, sous un banc. | ? Où trouve-t-on la dent ? | dans la poche | à la cantine | *sous un banc',
  'En automne, l’écureuil cache des noisettes partout. En hiver, il les cherche sous les feuilles. Il en oublie toujours. Au printemps, de petits noisetiers poussent. | ? Quand cherche-t-il ses noisettes ? | en automne | *en hiver | au printemps']);
Z('classes-de-mots', '2:word-classes#nom-verbe-adjectif', 'G2-275', 3, 'Regarde le mot souligné. Est-ce un nom, un verbe ou un adjectif ? Entoure.', [st('une <fenêtre>' + NV, 'nom'), st('Tu dois <entrer>.' + NV, 'verbe'), st('un chat <gourmand>' + NV, 'adjectif')], [st('une <jolie> robe' + NV, 'adjectif'), st('le <train>' + NV, 'nom'), st('Elle va <dormir>.' + NV, 'verbe')]);
Z('verbe-au-present', '2:verb-forms#la-bonne-terminaison', 'G2-337', 2, 'Lis la phrase. Entoure le verbe avec la bonne terminaison.', ['Vous _ trop fort. | parles | *parlez | parlent', 'Les filles _ à la corde. | *sautent | saute | sautes'], ['Je _ mes clés. | cherches | cherchent | *cherche', 'Nous _ un gâteau. | *préparons | préparez | prépare']);
Z('accords-groupe-nominal', '2:noun-group-agreement#la-chaine-d-accords', 'G2-057', 2, 'Mets au pluriel. Entoure les mots bien écrits.', ['mon petit frère | mes petit frères | mes petits frère | *mes petits frères', 'une tasse cassée | des tasse cassées | *des tasses cassées | des tasses cassée'], ['cette histoire drôle | *ces histoires drôles | ces histoires drôle | ces histoire drôles', 'un melon sucré | des melon sucrés | *des melons sucrés | des melons sucré']);
Z('futur-et-imparfait', '2:change-the-tense#changer-le-temps', 'G2-060', 2, 'Lis la phrase. Entoure la phrase au bon temps : imparfait avec « Avant », futur avec « Demain ».', [
  'Tu chantes bien. | ? Avec « Demain », on écrit : | Demain, tu chantais bien. | *Demain, tu chanteras bien. | Demain, tu chantera bien.', 'Vous êtes en retard. | ? Avec « Avant », on écrit : | *Avant, vous étiez en retard. | Avant, vous serez en retard. | Avant, vous étier en retard.'], [
  'Je marche vite. | ? Avec « Avant », on écrit : | Avant, je marcherai vite. | Avant, je marchait vite. | *Avant, je marchais vite.', 'Nous avons un jardin. | ? Avec « Demain », on écrit : | Demain, nous avions un jardin. | *Demain, nous aurons un jardin. | Demain, nous auront un jardin.']);
Z('le-sens-des-mots', '3:superordinate-words#mots-etiquettes', 'G3-442', 2, 'Lis les trois mots. Entoure le nom qui les réunit.', ['le requin, le thon, la sardine | des oiseaux | des insectes | *des poissons', 'le lundi, le mardi, le jeudi | *des jours | des mois | des saisons'], ['le sapin, le chêne, le pommier | des fleurs | *des arbres | des légumes', 'l’été, l’hiver, l’automne | des jours | des mois | *des saisons']);
module.exports = { P };
