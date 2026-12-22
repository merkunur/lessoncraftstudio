'use strict';
/**
 * Les cartes de l'évaluation de début de CE1 en français (year-2-literacy-beginning ; fr-units-2, 2026-12-22). Elle interroge ce que
 * l'enfant apporte du CP : les parties viennent des séquences fr1-lit-*, avec d'autres mots, phrases et textes que les évaluations
 * du CP. La bonne réponse porte une étoile et n'est jamais à la même place sur les deux cartes d'une partie (node fr-lit-2.js).
 */
const path = require('path');
const WG = path.join(__dirname, '..', '..', 'worksheet-gen');
const KIT = require(path.join(WG, 'types', '_shared', 'de-check-kit.js'));
const L1 = require(path.join(WG, 'types', '_shared', 'fr-lit-1-kit.js'));
const I = require(path.join(WG, 'data', 'literacy', 'fr-lit-1-imagier.js'));
const { CSS, hand } = require('./fr-lit-1.js');
const { esc } = KIT;
const nb = (s) => String(s).replace(/ ([?!;])/g, '\u202f$1').replace(/ :/g, '\u00a0:').replace(/ »/g, '\u202f»').replace(/« /g, '«\u202f');
const tx = (s) => esc(nb(s));
const GAP = (w) => `<span class="fl-gap" style="width:${w}px"></span>`;
const img = (w, px) => { if (!I[w]) throw new Error('fr-lit-2: pas d’image pour « ' + w + ' »'); const p = I[w].p; return p.startsWith('art:') ? L1.fig(p, px) : KIT.picImg(p, px); };
const box = (cls, h) => `<div class="fl-box ${cls}">${h}</div>`;
/** une carte à choix : haut (html), q (question), o (réponses écrites) ou p (réponses en images) */
const carte = (t) => {
  const all = t.p || t.o, ok = all.findIndex((x) => x[0] === '*'), list = all.map((x) => x.replace(/^\*/, ''));
  if (all.filter((x) => x[0] === '*').length !== 1 || new Set(list).size !== list.length) throw new Error('fr-lit-2: ' + all.join(' / '));
  const f = () => KIT.card(`<div style="display:flex;flex-direction:column;gap:7px">${t.haut()}${t.q ? `<div class="fl-q"><span>${tx(t.q)}</span></div>` : ''}<div class="dec-opts${t.col ? ' col' : ''}${t.p ? ' fl-pics' : ''}${t.big ? ' fl-big' : ''}">${list.map((w, i) => KIT.opt({ html: t.p ? img(w, 52) : tx(w), choice: w, ok: i === ok, style: '' })).join('')}</div></div>`);
  f.ok = ok; return f;
};
const w3 = (s) => s.split(' ');
const cursif = (m, o) => carte({ haut: () => box('" style="padding:0 14px', hand(m, 30)), o: w3(o) });
const lire = (m, p) => carte({ haut: () => box('fl-mot', esc(m)), p: w3(p) });
const accent = (im, a, o, z) => carte({ haut: () => `<div class="fl-row">${img(im, 58)}<span class="fl-mot">${esc(a)}${GAP(36)}${esc(z)}</span></div>`, o: w3(o), big: 1 });
const accord = (im, ...o) => carte({ haut: () => `<div class="fl-row" style="gap:4px">${[0, 1, 2].map(() => img(im, 46)).join('')}</div>`, o, col: 1 });
const dictee = (w, s) => () => KIT.card(`<div class="fl-write" data-lcs-answer="${esc(w)}" style="width:180px"></div>`, `data-lcs-teacher-reads="${esc(nb(`« ${w} ». ${s} « ${w} ».`))}"`);
const lignes = (l, q, ...o) => carte({ haut: () => box('fl-t', l.map((x) => `<div>${tx(x)}</div>`).join('')), q, o, col: 1 });
const vrai = (im, ...o) => carte({ haut: () => `<div class="fl-row">${img(im, 58)}</div>`, o, col: 1 });
const trou = (a, z, o) => carte({ haut: () => box('fl-t', `${tx(a)} ${GAP(90)} ${tx(z)}`), o: w3(o) });

const P = {};
const Y = (u, cle, type, instr, A, B, o = {}) => { P['year-2-literacy-beginning|fr1-lit-' + u + '|' + cle] = { type, sheet: o.sheet, cols: o.cols || 2, instr, css: CSS, A, B }; };
Y('cursive-et-copie', '2:cursive-writing#minuscules-cursives', 'G2-377', 'Lis le mot écrit en cursive. Entoure le même mot.', [cursif('maison', 'raison *maison saison'), cursif('poule', '*poule boule roule')], [cursif('lapin', 'sapin matin *lapin'), cursif('mouton', 'bouton *mouton menton')]);
Y('sons-c-g-e-oi-eu-z', '1:letter-sound-intro#son-eu', 'G1-052', 'Lis le mot. Entoure l’image qui va avec.', [lire('feu', '*feu four fée'), lire('poire', 'pomme poivron *poire')], [lire('cheveux', 'cheval cheminée *cheveux'), lire('voiture', 'violon *voiture voilier')], { sheet: 'Je lis avec eu et oi' });
Y('sons-in-au-en-ai-c-g-doux', '1:accents#les-accents', 'G1-059', 'Dis le mot de l’image. Entoure la lettre qui manque.', [accent('église', '', 'e *é è', 'glise'), accent('tête', 't', '*ê é e', 'te')], [accent('chèvre', 'ch', 'é e *è', 'vre'), accent('étoile', '', '*é è e', 'toile')]);
Y('nom-determinant-accords', '1:agreement-chain#la-chaine-d-accords', 'G1-057', 'Regarde les images. Entoure les mots bien écrits.', [accord('tomate', 'les petits tomates', 'les petite tomates', '*les petites tomates'), accord('cochon', '*les grands cochons', 'les grand cochons', 'les grands cochon')], [
  accord('fraise', 'les jolie fraises', '*les jolies fraises', 'les jolis fraises'), accord('citron', '*les petits citrons', 'les petits citron', 'les petit citrons')]);
Y('sons-er-gn-ill-ail-ien', '1:dictation#dictee-de-mots', 'G1-053', 'Écoute le mot et la phrase. Écris le mot dans la case.', [dictee('mouton', 'Le mouton mange de l’herbe.'), dictee('chemin', 'Je connais le chemin.'), dictee('petit', 'Mon frère est petit.')], [dictee('cochon', 'Le cochon est rose.'), dictee('sapin', 'Le sapin est vert.'), dictee('rond', 'Le ballon est rond.')], { cols: 3 });
Y('comprendre-des-histoires', '1:story-key-details#je-retourne-au-texte', 'G1-739', 'Lis le texte et la question. Entoure la réponse, puis relis pour vérifier.', [
  lignes(['Samedi, Malo va chez sa tante.', 'Elle habite près de la mer.', 'Ils ramassent des coquillages.', 'Malo en garde un pour Papi.', 'Papi le pose sur son bureau.'], 'Pour qui est le coquillage ?', 'pour sa tante', '*pour Papi', 'pour Malo'),
  lignes(['Le chat de Lina a disparu.', 'Lina cherche dans la cuisine.', 'Papa regarde dans le garage.', 'Un petit bruit vient du placard.', 'Le chat dort sur les pulls !'], 'Où est le chat ?', '*dans le placard', 'dans la cuisine', 'dans le garage')], [
  lignes(['La classe fait un gâteau.', 'Inès casse les œufs.', 'Noé verse la farine.', 'Le maître met le plat au four.', 'À quatre heures, tout est mangé !'], 'Qui verse la farine ?', 'Inès', 'le maître', '*Noé'),
  lignes(['Un hérisson vit près de l’école.', 'Le jour, il dort sous les feuilles.', 'La nuit, il cherche des limaces.', 'Zoé lui donne de l’eau.', 'Elle ne le réveille jamais.'], 'Que fait le hérisson la nuit ?', 'Il dort.', '*Il cherche des limaces.', 'Il va à l’école.')]);
Y('lire-des-phrases', '1:read-and-follow#vrai-ou-faux', 'G1-341', 'Regarde l’image. Lis les trois phrases. Entoure la phrase vraie.', [vrai('bateau', 'Il roule sur la route.', '*Il va sur l’eau.', 'Il vole dans le ciel.'), vrai('abeille', '*Elle fait du miel.', 'Elle donne du lait.', 'Elle vit dans l’eau.')], [
  vrai('escargot', '*Il a une coquille.', 'Il court très vite.', 'Il a quatre pattes.'), vrai('montre', 'Elle ouvre la porte.', 'Elle coupe le pain.', '*Elle donne l’heure.')]);
Y('verbe-et-phrase', '1:to-be-and-to-have#etre-au-present', 'G1-062', 'Lis la phrase. Il manque le verbe être. Entoure la bonne forme.', [trou('Nous', 'en vacances.', 'avons êtes *sommes'), trou('Mes mains', 'propres.', 'est *sont ont')], [trou('Je', 'dans le bus.', 'es *suis ai'), trou('La porte', 'ouverte.', '*est es sont')]);
module.exports = { P };

if (require.main === module) for (const [k, p] of Object.entries(P)) for (const f of ['A', 'B']) { const pos = p[f].map((c) => c.ok).filter((x) => x !== undefined); if (new Set(pos).size !== pos.length) { console.log('même place : ' + k + ' ' + f); process.exitCode = 1; } }
