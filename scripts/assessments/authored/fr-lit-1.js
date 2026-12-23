'use strict';
/**
 * Les cartes des évaluations de français du CP (séquences fr1-lit-*, milieu et fin d'année), après la relecture du 2026-12-22.
 * Chaque partie nomme ses cartes, version A et version B, dans l'ordre où elles sont imprimées : la bonne réponse porte une
 * étoile et n'est jamais à la même place sur les deux cartes d'une partie (verify : node fr-lit-1.js). Les réponses fausses sont
 * les erreurs d'un enfant de six ans. Moteur : kit.js ; ces parties sont ajoutées à celles de fr.js.
 *
 *   une carte   { mot } mot imprimé · { cur } mot en cursive · { txt } texte encadré (**gras**) · { lignes } texte en lignes
 *               { son } un son · { trou: ['v', 'lo'], im } mot à trou · { im, fois } image · { modele: ['g', 'girafe'] }
 *               { phrase: ['Le bébé boit du', '.'] } phrase à trou · { fiche } fiche du carnet · q : question lue par l'adulte
 *               o : les réponses · p : les réponses en images (« mot » ou « mot=thème/fichier ») · dit : ce que l'adulte lit
 */
const path = require('path');
const WG = path.join(__dirname, '..', '..', 'worksheet-gen');
const KIT = require(path.join(WG, 'types', '_shared', 'de-check-kit.js'));
const L1 = require(path.join(WG, 'types', '_shared', 'fr-lit-1-kit.js'));
const FAM = require(path.join(WG, 'templates', 'components-b6', 'cursive-writing.js')).cwFamily(L1.UNIT);
const I = require(path.join(WG, 'data', 'literacy', 'fr-lit-1-imagier.js'));
const { esc, INK, TEAL } = KIT;

/* ------------------------------------------------------------------------------------------------ le dessin des cartes */
const CSS = `[data-dec] .dec-card{padding:6px}
[data-dec] .fl-t{font-family:'Nunito',sans-serif;font-weight:700;font-size:18px;line-height:1.4;color:${INK}}
[data-dec] .fl-t b{font-weight:900;color:${TEAL}}
[data-dec] .fl-box{padding:5px 12px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;align-self:flex-start;box-sizing:border-box}
[data-dec] .fl-mot{font-family:'Nunito',sans-serif;font-weight:800;font-size:26px;line-height:32px;color:${INK};white-space:nowrap}
[data-dec] .fl-son{font-family:'Baloo 2',cursive;font-weight:700;font-size:28px;line-height:32px;color:${TEAL};min-width:44px;text-align:center}
[data-dec] .fl-q{font-family:'Nunito',sans-serif;font-weight:800;font-size:16.5px;line-height:1.3;color:${TEAL};display:flex;gap:6px;align-items:flex-start}
[data-dec] .fl-q svg{flex:0 0 auto;margin-top:2px}
[data-dec] .fl-gap{display:inline-block;box-sizing:border-box;width:36px;height:32px;border:2px dashed #B5A88F;border-radius:7px;background:#FFFFFF;vertical-align:middle;margin:0 2px}
[data-dec] .fl-big .dec-o{font-size:25px;line-height:30px;min-width:54px;min-height:42px}
[data-dec] .fl-pics .dec-o{padding:4px 9px;border-radius:14px}
[data-dec] .fl-write{box-sizing:border-box;height:60px;border:2px solid #8A8276;border-radius:10px;background:#FFFFFF;flex:0 0 auto}
[data-dec] .fl-row{display:flex;align-items:center;gap:14px}
[data-dec] .fl-fiche{display:grid;grid-template-columns:auto 1fr;gap:2px 10px}
[data-dec] .dec-opts.col .dec-o{font-size:18px}
[data-dec] .fl-lmp .dec-o{display:flex;align-items:center;gap:10px;min-width:150px;justify-content:flex-start}
[data-dec] .fl-serre .dec-opts{gap:6px}
[data-dec] .fl-serre .dec-o{font-size:15.5px;padding:4px 8px}
[data-dec] .fl-tile{box-sizing:border-box;padding:5px 12px;border:2px solid #C8BFAE;border-radius:10px;background:#FFFFFF}
[data-dec] .fl-bac{box-sizing:border-box;width:230px;border:2px solid ${TEAL};border-top-style:dashed;border-radius:4px 4px 12px 12px;background:#FFFFFF;padding:4px 8px 8px}
[data-dec] .fl-lig{height:44px;border-bottom:1.5px solid #B5A88F}
.fr-cur{font-family:'${FAM}';font-weight:400;letter-spacing:0}` + String(L1.fontFace()).replace(/<\/?style[^>]*>/g, '');
const EAR = `<svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 7.5 a4.5 4.5 0 1 1 9 0 c0 2.6 -2.6 3.4 -2.6 5.6 a2.4 2.4 0 0 1 -4.4 1.3" fill="none" stroke="${TEAL}" stroke-width="2" stroke-linecap="round"/><path d="M8 7.6 a1.6 1.6 0 1 1 3 .6" fill="none" stroke="${TEAL}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const nb = (s) => String(s).replace(/ ([?!;])/g, '\u202f$1').replace(/ :/g, '\u00a0:').replace(/ »/g, '\u202f»').replace(/« /g, '«\u202f');
const tx = (s) => esc(nb(s)).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
const GAP = (w) => `<span class="fl-gap"${w ? ` style="width:${w}px"` : ''}></span>`;
const picOf = (w) => { const [n, p] = w.split('='); if (!p && !I[n]) throw new Error('fr-lit-1: pas d’image pour « ' + n + ' »'); return [n, p || I[n].p]; };
const img = (w, px) => { const p = picOf(w)[1]; return p.startsWith('art:') ? L1.fig(p, px) : KIT.picImg(p, px); };
/** la cursive, de l'air au-dessus et au-dessous ; la majuscule reste en capitale d'imprimerie (la cursive des majuscules vient au CE1) */
const capital = (s, px) => (/^\p{Lu}/u.test(s) ? `<span style="font-family:'Nunito',sans-serif;font-weight:600;font-size:${Math.round(px * 1.42)}px;line-height:1;margin-right:1px">${esc(s[0])}</span>${esc(s.slice(1))}` : esc(s));
const hand = (s, px) => `<span class="fr-cur" style="display:inline-block;font-size:${px}px;line-height:2;white-space:nowrap;word-spacing:.32em;padding:.15em 0 .75em">${capital(s, px)}</span>`;
/** les lettres muettes en gris, comme sur les fiches ; une copie fausse prend le gris de la phrase juste, lettre par lettre */
const gris = (s, juste) => {
  const flags = [], src = juste || s; let html = L1.mutedText(src).replace(/<span style="white-space:pre">([^<]*)<\/span>/g, '$1');
  html.split(/(<span class="fr-m">[^<]*<\/span>)/).forEach((x) => { const m = /^<span class="fr-m">([^<]*)</.exec(x); for (const c of (m ? m[1] : x).replace(/\s/g, '')) flags.push([c, !!m]); });
  let i = 0, out = '';
  for (const c of s) { if (/\s/.test(c)) { out += c; continue; } const f = flags[i++]; if (!f || f[0] !== c) throw new Error('fr-lit-1 gris : ' + s); out += f[1] ? `<span class="fr-m">${esc(c)}</span>` : esc(c); }
  return '<span>' + nb(out) + '</span>';   // (une seule boîte : sans elle, l'espace entre deux morceaux se perd)
};
const LMP = [['une lettre', '<rect x="8" y="2" width="24" height="24" rx="4" fill="#fff" stroke="#146B5E" stroke-width="2"/><text x="20" y="20.5" font-family="Nunito" font-weight="800" font-size="17" text-anchor="middle" fill="#3A3530">A</text>'],
  ['un mot', '<path d="M11 14 H29" stroke="#146B5E" stroke-width="5" stroke-linecap="round"/>'], ['une phrase', '<path d="M3 14 H8 M13 14 H21 M26 14 H31" stroke="#146B5E" stroke-width="5" stroke-linecap="round"/><circle cx="37" cy="16" r="2.6" fill="#E8743B"/>']]
  .map(([n, g]) => ({ n, svg: `<svg width="40" height="28" viewBox="0 0 40 28" aria-hidden="true">${g}</svg>` }));

function haut(t) {
  const m = t.gris ? (s) => gris(s) : tx, box = (cls, h) => `<div class="fl-box ${cls}">${h}</div>`;
  if (t.mot) return box('fl-mot', t.gris ? gris(t.mot) : esc(t.mot));
  if (t.cur) return box('" style="padding:0 14px', hand(t.cur, t.cur.length < 3 ? 38 : 30));
  if (t.motTrou) return box('fl-mot', t.motTrou.map((x) => esc(x)).join(GAP()));   // (fr-ladders) un mot à trou sans image
  if (t.phraseV) return box('fl-t', `${tx(t.phraseV[0])} ${GAP(90)}${tx(t.phraseV[1])}`);   // (fr-ladders) une virgule colle au mot qui manque
  if (t.txt) return box('fl-t', m(t.txt));
  if (t.dire) return box('fl-t', `${tx(t.dire[0])}\u00a0: «\u202f${tx(t.dire[1]).replace(/(\S+)$/, '<span style="white-space:nowrap">$1')} ${GAP()}</span>\u202f»`);
  if (t.phrase) return box('fl-t', `${tx(t.phrase[0])} ${GAP(90)} ${tx(t.phrase[1])}`);
  if (t.quest) return box('fl-t', `<div>${GAP(66)} ${tx(t.quest[0])}</div><div>— ${tx(t.quest[1])}</div>`);
  if (t.lignes) return box('fl-t', t.lignes.map((l) => `<div>${m(l)}</div>`).join(''));
  if (t.fiche) return box('fl-t fl-fiche', ['Titre', 'Personnages', 'Mon avis'].map((a, i) => `<b>${a}</b><span>${tx(t.fiche[i])}</span>`).join(''));
  if (t.son) return box('fl-son', esc(t.son));
  if (t.modele) { const [l, w] = t.modele, k = w.indexOf(l); return `<div class="fl-row"><div class="fl-box fl-son">${esc(l)}</div><span class="fl-t">comme dans</span><span class="fl-mot" style="font-size:23px">${esc(w.slice(0, k))}<span style="color:#C9552E">${esc(l)}</span>${esc(w.slice(k + l.length))}</span></div>`; }
  if (t.trou) return `<div class="fl-row">${img(t.im, t.px || 58)}<span class="fl-mot">${esc(t.trou[0])}${GAP()}${esc(t.trou[1])}</span></div>`;
  if (t.im) return `<div class="fl-row" style="gap:4px">${Array.from({ length: t.fois || 1 }, () => img(t.im, t.fois ? 46 : 58)).join('')}</div>`;
  return '';
}
const dit = (t) => (t.dit ? `data-lcs-teacher-reads="${esc(nb(t.dit))}"` : '');
/** une carte à choix */
const choix = (t) => {
  const all = t.p || t.o, ok = all.findIndex((x) => x[0] === '*'), list = all.map((x) => x.replace(/^\*/, ''));
  if (all.filter((x) => x[0] === '*').length !== 1 || new Set(list).size !== list.length) throw new Error('fr-lit-1: une seule bonne réponse, pas deux réponses pareilles : ' + all.join(' / '));
  const juste = list[ok];
  const opts = list.map((w, i) => (t.p ? { html: img(w, t.px || 58), choice: picOf(w)[0], ok: i === ok } : { html: t.lmp ? LMP[i].svg + `<span>${tx(w)}</span>` : t.cursif ? hand(w, 20) : t.gris ? gris(w, t.memes ? juste : null) : tx(w), choice: w, ok: i === ok, style: t.cursif ? 'padding:0 10px' : '' }));
  const col = t.lmp || t.col || (t.o && Math.max(...list.map((o) => o.length)) > 15);
  const f = () => KIT.card(`<div class="${t.lmp ? 'fl-lmp' : ''}${t.serre ? ' fl-serre' : ''}" style="display:flex;flex-direction:column;gap:7px">${haut(t)}${t.q ? `<div class="fl-q">${EAR}<span>${tx(t.q)}</span></div>` : ''}<div class="dec-opts${col ? ' col' : ''}${t.p ? ' fl-pics' : ''}${t.big ? ' fl-big' : ''}">${opts.map(KIT.opt).join('')}</div></div>`, dit(t));
  f.ok = ok; f.n = list.length; return f;
};
/** une case où l'enfant écrit ce que l'adulte dicte */
const dictee = (w, dire, px) => () => KIT.card(`<div class="fl-write" data-lcs-answer="${esc(w)}" style="width:${px}px"></div>`, `data-lcs-teacher-reads="${esc(nb(dire))}"`);
const syl = (l) => l.split(' ').map((s) => dictee(s, `« ${s} »`, 122));
const mots = (l) => l.map(([w, s]) => dictee(w, `« ${w} ». ${s} « ${w} ».`, 180));
/** combien de sons */
const sons = (im, n) => () => KIT.card(`<div class="fl-row" style="gap:22px;justify-content:center">${img(im, 92)}<div class="fl-write" data-lcs-answer="${n}" style="width:62px"></div></div>`);
/** la syllabe qui manque : elle s'écrit dans la case */
const syllabe = (im, a, s, z) => () => KIT.card(`<div style="display:flex;flex-direction:column;align-items:center;gap:8px">${img(im, 78)}<div class="fl-mot" style="display:flex;align-items:center;gap:4px">${esc(a)}<span class="fl-write" data-lcs-answer="${esc(s)}" style="width:92px;height:46px"></span>${esc(z)}</div></div>`);
/** deux syllabes, un mot à écrire sur les lignes du cahier */
const colle = (im, a, b) => () => { const n = 1, i = 13, w = 292; return KIT.card(`<div style="display:flex;flex-direction:column;align-items:center;gap:8px">${img(im, 72)}<div class="fl-row fl-mot" style="gap:8px"><span class="fl-tile">${esc(a)}</span><span style="color:${TEAL}">+</span><span class="fl-tile">${esc(b)}</span></div><div style="position:relative;width:${w}px">${L1.seyes(n, { i, w, margin: 30 })}<div data-lcs-answer="${esc(a + b)}" style="position:absolute;left:34px;right:4px;top:${i}px;height:${i * 3}px"></div></div></div>`); };
/** des mots à ranger : les réponses de chaque colonne, dans l'ordre de l'étiquette */
const ranger = (words, cols, big) => () => KIT.card(`<div style="display:flex;flex-direction:column;align-items:center;gap:10px"><div class="fl-row fl-mot" style="gap:12px;font-size:21px">${words.map((w) => `<span class="fl-tile">${esc(w)}</span>`).join('')}</div><div class="fl-row" style="gap:${big ? 40 : 16}px;align-items:flex-start">${cols.map(([t, l]) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px"><span class="fl-son" style="font-size:${big ? 18 : 21}px;line-height:26px">${esc(t)}</span><div${big ? ' class="fl-bac"' : ' style="width:134px"'}>${l.map((w) => `<div class="fl-lig" data-lcs-answer="${esc(w)}"></div>`).join('')}</div></div>`).join('')}</div></div>`);

/* ------------------------------------------------------------------------------------------------ les parties */
const P = {};
const Q = (id, cle, type, instr, A, B, o = {}) => { P[id + '|' + cle] = { type, sheet: o.sheet, cols: o.cols || 2, instr, css: CSS, A: A.map((x) => (typeof x === 'function' ? x : choix({ ...o.t, ...x }))), B: B.map((x) => (typeof x === 'function' ? x : choix({ ...o.t, ...x }))) }; };
const w3 = (s) => s.split(' ');

const SON = 'Écoute le mot de chaque image. Entoure l’image où tu entends le son écrit dans la case.';
const LIRE = 'Lis le mot. Entoure l’image qui va avec.';
const son = (s, l) => ({ son: s, p: w3(l) }), lire = (m, l) => ({ mot: m, p: w3(l) });
const PETIT = 'Lis le petit texte. L’adulte lit la question. Entoure la réponse.';
const texte = (txt, q, ...o) => ({ txt, q, o, col: 1 });

/* ---- 1. Bienvenue au CP */
let U = 'fr1-lit-bienvenue-au-cp';
const lmp = (s, i) => ({ txt: s, o: LMP.map((x, k) => (k === i ? '*' : '') + x.n), lmp: 1, dit: s.length < 2 ? `« ${s} » : on dit le nom de la lettre.` : `« ${s} »` });
Q(U, 'K:spoken-written-words#lettre-mot-phrase', 'G1-685', 'Écoute ce que l’adulte lit. L’adulte montre et lit les trois étiquettes. Est-ce une lettre, un mot ou une phrase ? Entoure la réponse.',
  [lmp('tomate', 1), lmp('Le loup dort.', 2)], [lmp('Papa lit.', 2), lmp('f', 0)]);
Q(U, 'K:vowels-consonants#voyelles-et-consonnes', 'K-230', 'Regarde les trois lettres. Entoure la voyelle.', [{ o: w3('q *o b') }, { o: w3('*e r z') }], [{ o: w3('q g *a') }, { o: w3('*é f t') }], { t: { big: 1 } });
const points = (im, n) => ({ im, o: [1, 2, 3].map((k) => (k === n ? '*' : '') + '●'.repeat(k)), big: 1 });
Q(U, '1:syllables-split#les-syllabes-du-mot', 'G1-305', 'Dis le mot de l’image. Combien de syllabes entends-tu ? Entoure la case qui a autant de points.', [points('main', 1), points('éléphant', 3)], [points('chapeau', 2), points('dent', 1)]);
Q(U, 'K:story-questions#j-ecoute-une-histoire', 'G1-687', 'Écoute la petite histoire et la question. Entoure l’image qui répond.', [
  { dit: 'Au marché, Maman achète des tomates et un melon. Le marchand offre une fraise à Lou. Qu’est-ce que le marchand offre à Lou ?', p: w3('tomate *fraise melon') },
  { dit: 'Pour son anniversaire, Sami voudrait un vélo. Mamie arrive avec un gros paquet. Dedans, il y a un tambour ! Quel est le cadeau de Mamie ?', p: w3('ballon vélo *tambour') }], [
  { dit: 'Le loup a faim. Il voit une tarte près de la fenêtre. Mais le chat arrive le premier et il mange toute la tarte. Qui a mangé la tarte ?', p: w3('souris loup *chat') },
  { dit: 'Ce matin, il pleut. Nina met ses bottes et prend son parapluie. Sur le chemin, elle trouve un escargot. Qu’est-ce que Nina trouve sur le chemin ?', p: w3('bottes *escargot parapluie') }]);

/* ---- 2. Les premiers sons */
U = 'fr1-lit-premiers-sons';
Q(U, '1:letter-sound-intro#son-ch-ou', 'G1-051', SON, [son('ou', '*coussin cube lune'), son('ch', 'sac *chat jupe')], [son('ou', 'bol plume *bouche'), son('ch', '*château bateau jambe')]);
const deb = (im, l) => ({ im, o: w3(l) });
Q(U, '1:letter-sound-intro#son-v-j', 'G1-052', 'Dis le mot de l’image. Entoure la syllabe que tu entends au début.', [deb('lama', 'al *la ma'), deb('chemise', 'cho se *che')], [deb('moto', '*mo ol ma'), deb('vélo', 'fé *vé ju')], { t: { big: 1 } });
Q(U, 'K:segment-phonemes#une-case-par-son', 'K-329', 'Dis le nom de l’image lentement. Compte les sons sur tes doigts, puis écris le nombre dans la case.', [sons('cochon', 4), sons('chien', 3)], [sons('hibou', 3), sons('panda', 4)]);
Q(U, '1:dictation#dictee-de-syllabes', 'G1-053', 'Écoute la syllabe. Écris-la dans la case.', syl('vé rou fé'), syl('lu ché va'), { cols: 3 });

/* ---- 3. n, p, t, d, b, on, an (avant la leçon sur la lettre muette : elle est grise, comme sur les fiches) */
U = 'fr1-lit-sons-n-p-t-d-b-on-an';
Q(U, '1:letter-sound-intro#son-on', 'G1-051', SON, [son('on', '*camion canapé cadeau'), son('on', 'banc lit *lion')], [son('on', 'banane bateau *ballon'), son('on', 'gâteau *dragon dent')]);
Q(U, '1:letter-sound-intro#son-an', 'G1-052', LIRE, [{ mot: 'jambe', p: ['joue=body parts/cheeks', '*jambe', 'jupe'] }, lire('pantalon', '*pantalon papillon tapis')], [lire('lampe', '*lampe lama jambe'), lire('tambour', 'jambon *tambour tapis')], { t: { gris: 1 } });
const outil = (l, s) => { const o = w3(l), r = o.find((x) => x[0] === '*').slice(1); return { o, dit: `« ${r} ». ${s} « ${r} ».` }; };
Q(U, 'K:sight-words-reading#des-mots-outils-dans-un-texte', 'G1-052', 'Écoute le petit mot et la phrase. Entoure ce petit mot.', [outil('*les le des', 'Papa lave les tomates.'), outil('une *un on', 'Papi a un ballon.')], [outil('loup *sous sur', 'La souris est sous la table.'), outil('non un *on', 'Dimanche, on danse.')], { t: { gris: 1 } });
Q(U, 'K:read-decodable-text#je-lis-une-petite-histoire', 'G1-052', PETIT, [
  texte('Samedi, Nina chante. Dimanche, Nina danse. Mardi, Nina dort !', 'Quand Nina danse-t-elle ?', '*dimanche', 'samedi', 'mardi'),
  texte('Tante Lili a un panda. Il porte des patates. Le panda adore les pommes !', 'Que porte le panda ?', 'des tomates', 'des pommes', '*des patates')], [
  texte('Maman prépare une tarte. Papa lave la salade. Rémi sort les bols.', 'Qui lave la salade ?', 'Maman', '*Papa', 'Rémi'),
  texte('Le loup tape à la porte. « Ouvre, petit mouton ! » Vite, le mouton file sous la table.', 'Où se cache le mouton ?', 'sur la table', 'sous le lit', '*sous la table')], { t: { gris: 1 } });

/* ---- 4. la cursive et la copie */
U = 'fr1-lit-cursive-et-copie';
const LETTRE = 'Regarde la lettre en cursive. Entoure la même lettre.', ESPACES = 'Entoure la phrase où les mots sont bien séparés.';
const cur = (l, o) => ({ cur: l, o: w3(o), big: 1 });
Q(U, '2:cursive-writing#minuscules-cursives', 'G2-377', LETTRE, [cur('l', 'b *l t'), cur('j', 'g i *j')], [cur('b', '*b h l'), cur('r', 's n *r')]);
const copie = (txt, ...o) => ({ txt, o, col: 1, cursif: 1, gris: 1 });
Q(U, '1:copy-words-and-sentences#copier-une-phrase', 'G1-054', 'Lis la phrase. Entoure la copie sans erreur.', [
  copie('La tortue est sur le tapis.', 'La tortue est sur le tapi.', 'La tortue est le tapis.', '*La tortue est sur le tapis.'), copie('Un robot arrive.', '*Un robot arrive.', 'Un robo arrive.', 'un robot arrive.')], [
  copie('Papi répare le vélo.', 'Papi répare le vélo', 'Papi répar le vélo.', '*Papi répare le vélo.'), copie('Un ballon roule.', 'un ballon roule.', '*Un ballon roule.', 'Un balon roule.')]);
const separe = (...o) => ({ o, col: 1, memes: 1 });
Q(U, 'K:spaces-between-words#l-espace-entre-les-mots', 'G1-730', ESPACES, [separe('*Mamie a un ballon.', 'Mamie aun ballon.', 'Mamie a un bal lon.'), separe('La souris est sousle lit.', 'La sou ris est sous le lit.', '*La souris est sous le lit.')], [
  separe('La tor tue est dans le pré.', '*La tortue est dans le pré.', 'La tortue est dansle pré.'), separe('*Maman répare la lampe.', 'Mamanrépare la lampe.', 'Maman ré pare la lampe.')], { t: { gris: 1 } });

/* ---- 5. c, g, e, oi, eu, z ; b ou d ; lettres muettes ; ponctuation */
U = 'fr1-lit-sons-c-g-e-oi-eu-z';
Q(U, '1:letter-sound-intro#son-eu', 'G1-052', LIRE, [lire('cœur', 'crabe couronne *cœur'), lire('poisson', '*poisson poire pomme')], [lire('étoile', '*étoile écharpe école'), lire('fleur', 'flûte fourmi *fleur')], { t: { px: 48 } });   // (px : les quatre parties tiennent sur une page)
const bdp = (im, a, l, z) => ({ im, trou: [a, z], o: w3('b d p').map((x) => (x === l ? '*' : '') + x), big: 1 });
Q(U, '1:letter-sound-intro#son-b-ou-d', 'G1-051', 'Dis le mot de l’image. Quelle lettre manque : b, d ou p ? Entoure-la.', [bdp('ballon', '', 'b', 'allon'), bdp('panda', 'pan', 'd', 'a')], [bdp('sandales', 'san', 'd', 'ales'), bdp('tapis', 'ta', 'p', 'is')], { t: { px: 48 } });
const MUET = 'Lis le mot. Entoure la lettre que tu n’entends pas.', muet = (mot, l) => ({ mot, o: w3(l), big: 1 });
Q(U, '1:silent-final-letters#lettres-finales-muettes', 'G1-058', MUET, [muet('tapis', 't *s p'), muet('lit', 'i l *t')], [muet('bras', '*s r b'), muet('bavard', 'v b *d')]);
// (la virgule, pas le point d'exclamation : il serait aussi juste que le point)
const signe = (a, z, s) => ({ dire: [a, z], o: ['.', '?', ','].map((x) => (x === s ? '*' : '') + x), big: 1 });
Q(U, '2:sentence-types#point-question-exclamation', 'G2-638', 'Lis la phrase. Entoure le signe qui manque à la fin.', [signe('Mamie demande', 'As-tu froid', '?'), signe('Papi raconte', 'Le loup a mordu la chèvre', '.')], [signe('Rémi raconte', 'Le car arrive à midi', '.'), signe('Lola demande', 'Que lis-tu', '?')]);

/* ---- 6. in, au, en, ai ; c et g doux ; deux consonnes ; accents */
U = 'fr1-lit-sons-in-au-en-ai-c-g-doux';
const DOUX = 'Regarde la lettre rouge et lis son mot. Entoure le mot où cette lettre a le même son.', doux = (l, m, o) => ({ modele: [l, m], o: w3(o) });
Q(U, '1:letter-sound-intro#son-ai-ei', 'G1-052', LIRE, [lire('raisin', '*raisin radis râteau'), lire('balai', 'bateau ballon *balai')], [lire('hélicoptère', 'hippopotame hérisson *hélicoptère'), lire('lait', 'lampe *lait lit')]);
Q(U, '1:letters-that-change-sound#s-c-g-selon-la-lettre', 'G1-056', DOUX, [doux('s', 'rose', '*valise tasse souris'), doux('g', 'girafe', 'guitare *plage tigre')], [doux('s', 'souris', 'valise maison *poisson'), doux('g', 'girafe', '*nuage gomme légume')]);
Q(U, '1:word-families-syllable-reading#syllabes-a-deux-consonnes', 'G1-331', 'Lis les deux syllabes dans l’ordre. Dis-les ensemble, puis écris le mot entier sur les lignes.', [colle('crabe', 'cra', 'be'), colle('chèvre', 'chè', 'vre')], [colle('zèbre', 'zè', 'bre'), colle('livre', 'li', 'vre')]);
const acc = (im, a, o, z) => ({ im, trou: [a, z], o: w3(o), big: 1 });
Q(U, '1:accents#les-accents', 'G1-059', 'Dis le mot de l’image. Entoure la lettre qui manque.', [acc('lézard', 'l', '*é è e', 'zard'), acc('fenêtre', 'fen', 'e *ê é', 'tre')], [acc('école', '', 'e *é è', 'cole'), acc('rivière', 'rivi', '*è e é', 're')]);

/* ---- 7. le nom et ses accords */
U = 'fr1-lit-nom-determinant-accords';
const nv = (words, n, v) => ranger(w3(words), [['Noms', w3(n)], ['Verbes', w3(v)]], 1), unune = (words, m, f) => ranger(w3(words), [['un', [m]], ['une', [f]]]);
Q(U, '1:word-classes#nom-ou-verbe', 'G1-293', 'Écris chaque mot dans la boîte Noms ou dans la boîte Verbes.', [nv('girafe dormir boire léopard', 'girafe léopard', 'dormir boire')], [nv('courir banane lire poire', 'banane poire', 'courir lire')], { cols: 1 });
Q(U, '1:articles#un-ou-une', 'G1-292', 'Lis chaque mot. Écris-le sous un ou une.', [unune('manchot baleine', 'manchot', 'baleine'), unune('girafe lapin', 'lapin', 'girafe')], [unune('cochon tortue', 'cochon', 'tortue'), unune('mouette mouton', 'mouton', 'mouette')]);
const ACC = 'Regarde les images. Entoure les mots bien écrits.', accord = (im, ...o) => ({ im, fois: 3, o, col: 1 });
Q(U, '1:agreement-chain#la-chaine-d-accords', 'G1-057', ACC, [accord('carotte', 'les grands carottes', 'les grande carottes', '*les grandes carottes'), accord('robot', '*les petits robots', 'les petit robots', 'les petits robot')], [
  accord('poupée', 'les jolie poupées', 'les jolis poupées', '*les jolies poupées'), accord('tortue', 'les petits tortues', '*les petites tortues', 'les petite tortues')]);
P[U + '|1:pronouns#je-tu-il-elle'] = { type: 'G1-352', instr: 'Regarde l’image et écoute le ou les prénoms. Entoure le mot que l’on peut dire à la place : il, elle, ils ou elles.', pickA: ['Clara et Maëva.*Adam.*Alice et Nino'], pickB: ['Lucas et Jules.*Nina et Léa.*Aaron'] };

/* ---- 8. er, gn, ill, ail, eil, euil ; ou, on, oi ; syllabes ; dictée */
U = 'fr1-lit-sons-er-gn-ill-ail-ien';
Q(U, '1:letter-sound-intro#son-ail-eil-euil', 'G1-052', LIRE, [lire('abeille', 'araignée oreille *abeille'), lire('champignon', '*champignon chapeau chaussette')], [lire('fauteuil', 'feuille fusée *fauteuil'), lire('papillon', 'parapluie *papillon pantalon')], { sheet: 'Je lis avec gn, ill, ail, eil, euil' });
const ooo = (im, a, l, z) => ({ im, trou: [a, z], o: w3('ou on oi').map((x) => (x === l ? '*' : '') + x), big: 1 });
Q(U, '1:digraphs#ou-on-oi', 'G1-380', 'Dis le mot de l’image. Qu’est-ce qui manque : ou, on, oi ? Entoure-le.', [ooo('ours', '', 'ou', 'rs'), ooo('montre', 'm', 'on', 'tre')], [ooo('loup', 'l', 'ou', 'p'), ooo('voiture', 'v', 'oi', 'ture')]);
Q(U, '1:syllables-split#mots-longs', 'G1-326', 'Dis le nom de l’image. Il manque une syllabe : écris-la dans la case.', [syllabe('cheval', '', 'che', 'val'), syllabe('tortue', 'tor', 'tue', '')], [syllabe('renard', '', 're', 'nard'), syllabe('panda', 'pan', 'da', '')]);
const DICT = 'Écoute le mot et la phrase. Écris le mot dans la case.';
Q(U, '1:dictation#dictee-de-mots', 'G1-053', DICT, mots([['trois', 'Zoé a trois billes.'], ['matin', 'Le matin, je me lève.'], ['lait', 'Je bois du lait.']]), mots([['neige', 'La neige est blanche.'], ['lapin', 'Le lapin saute.'], ['vert', 'Le sapin est vert.']]), { cols: 3 });

/* ---- 9. comprendre */
U = 'fr1-lit-comprendre-des-histoires';
const IL = ['Il', 'Elle', 'Ils', 'Elles'], pron = (txt, i) => ({ txt, o: IL.map((x, k) => (k === i ? '*' : '') + x) });
Q(U, '1:pronouns#qui-est-il', 'G1-371', 'Regarde les mots en gras. Entoure le pronom qui peut les remplacer.', [pron('**Le bébé** rit.', 0), pron('**Zoé** saute à la corde.', 1)], [pron('**La poule** pond un œuf.', 1), pron('**Le loup** souffle très fort.', 0)]);
Q(U, '1:clues-and-smart-guesses#lire-entre-les-lignes', 'G1-887', 'Lis le texte. L’adulte lit la question. Cherche les indices et entoure la réponse.', [
  texte('Sami met son maillot et ses lunettes. Il saute dans l’eau. Plouf !', 'Où est Sami ?', 'à la gare', 'au lit', '*à la piscine'), texte('Le facteur sonne. Il porte un gros paquet avec un ruban. « Pour moi ? » crie Malo.', 'Que va faire Malo ?', 'fermer les yeux', '*ouvrir le paquet', 'prendre le train')], [
  texte('Nina a les joues rouges. Elle a couru très vite. Elle boit un grand verre d’eau.', 'Pourquoi Nina boit-elle ?', '*Elle a soif.', 'Elle a sommeil.', 'Elle a froid.'), texte('Le chien gratte à la porte. Il a sa laisse dans la gueule.', 'Que veut le chien ?', 'se laver', '*sortir', 'dormir')]);
const RELIRE = 'Lis le texte. L’adulte lit la question. Entoure la réponse, puis relis pour vérifier.', lignes = (l, q, ...o) => ({ lignes: l, q, o });
Q(U, '1:story-key-details#je-retourne-au-texte', 'G1-739', RELIRE, [
  lignes(['Le loup est malade.', 'La chèvre lui apporte de la soupe.', 'Le mouton lui donne une écharpe.', 'La poule lui lit une histoire.', '« Merci, les amis ! » dit le loup.'], 'Qui apporte de la soupe ?', 'la poule', 'le mouton', '*la chèvre'),
  lignes(['Le petit train part à midi.', 'Il passe sous un tunnel.', 'Il passe sur un pont.', 'Il arrive à la plage.', 'Jade a déjà mis son maillot !'], 'Où arrive le train ?', 'à la ferme', '*à la plage', 'à la montagne')], [
  lignes(['Papi et Noé vont à la mer.', 'Noé trouve un coquillage rose.', 'Il le met dans son seau.', 'Papi dort sous le parasol.', 'Une vague emporte ses sandales !'], 'Que trouve Noé ?', '*un coquillage', 'des sandales', 'un seau'),
  lignes(['Mamie prépare des crêpes.', 'Lucie casse les œufs.', 'Karim verse le lait.', 'Papa fait sauter la crêpe.', 'Oh non ! Elle est tombée sur le chat.'], 'Qui verse le lait ?', 'Lucie', 'Papa', '*Karim')]);
const sens = (txt, m, ...o) => ({ txt, q: `« ${m} » : que veut dire ce mot ?`, o, col: 1 });
Q(U, '1:fix-up-strategies#un-mot-inconnu', 'G1-747', 'Lis le texte. Entoure ce que veut dire le mot.', [
  sens('Il fait nuit. Une chouette hulule dans le bois : hou, hou !', 'hulule', '*Elle crie.', 'Elle mange.', 'Elle marche.'), sens('Zoé est ravie : elle saute de joie.', 'ravie', 'en colère', 'très fatiguée', '*très contente')], [
  sens('Le chaton est trempé : il est tombé dans la mare.', 'trempé', 'très petit', '*tout mouillé', 'tout propre'), sens('Le chien aboie. Vite, le chat déguerpit et il file sur le toit.', 'déguerpit', 'Il s’endort.', 'Il s’approche.', '*Il se sauve.')]);

/* ---- 10. le vocabulaire */
U = 'fr1-lit-vocabulaire';
const CONTR = 'Lis le mot. Entoure le mot de sens contraire.', contr = (mot, ...o) => ({ mot, o });
Q(U, '1:words-by-category#ranger-et-justifier', 'G2-651', 'Lis les quatre mots. Un mot ne va pas avec les autres : entoure-le.', [{ o: w3('jupe robe pull *banane') }, { o: w3('raisin melon *genou fraise') }], [{ o: w3('*tulipe piano violon guitare') }, { o: w3('bol assiette *girafe tasse') }]);
Q(U, '1:opposites#les-contraires', 'G1-307', CONTR, [contr('propre', 'neuf', '*sale', 'beau'), contr('le jour', 'le matin', 'la semaine', '*la nuit')], [contr('long', 'grand', '*court', 'haut'), contr('vieux', '*jeune', 'grand', 'sage')]);
P[U + '|1:alphabetical-order#ordre-alphabetique'] = { type: 'G1-262', instr: 'Numérote les quatre étiquettes pour ranger les mots dans l’ordre alphabétique.', pickA: ['vautour.*renard.*chien.*hippopotame'], pickB: ['pomme.*banane.*grenade.*kiwi'] };
Q(U, 'K:two-meanings#mots-a-deux-sens', 'G2-652', 'Lis la phrase. Entoure l’image qui va avec.', [{ txt: 'Cette étoile vit dans la mer.', p: ['*étoile de mer=ocean life/starfish', 'étoile=shapes/star'] }, { txt: 'Je mange un éclair au chocolat.', p: ['éclair=weather/lightning', '*éclair au chocolat=bakery/eclair'] }], [
  { txt: 'Tom tape du pied dans le ballon.', p: ['ballon de baudruche=toys/balloon', '*ballon=toys/ball'] }, { txt: 'Je croque dans la baguette.', p: ['*baguette de pain=bakery/baguette', 'baguette magique=accessories/wand'] }]);

/* ---- 11. lire des phrases */
U = 'fr1-lit-lire-des-phrases';
const VRAIE = 'Regarde l’image. Lis les trois phrases. Entoure la phrase vraie.', vrai = (im, ...o) => ({ im, o, col: 1 });
Q(U, '1:read-and-follow#vrai-ou-faux', 'G1-341', VRAIE, [vrai('chapeau', 'On le met à ses pieds.', 'On dort dessus.', '*On le met sur sa tête.'), vrai('clé', '*Elle ouvre la porte.', 'Elle coupe le pain.', 'Elle éclaire la chambre.')], [
  vrai('lapin', 'Il a une trompe.', '*Il a de longues oreilles.', 'Il a des ailes.'), vrai('parapluie', '*On l’ouvre quand il pleut.', 'On dort dessus.', 'On le mange.')]);
const trou = (a, z, o) => ({ phrase: [a, z], o: w3(o) });
Q(U, '1:cloze#phrases-a-trous', 'G1-350', 'Lis la phrase. Entoure le mot qui manque.', [trou('Le bébé boit du', '.', '*lait loup lit'), trou('Je ferme la', 'à clé.', 'poule pomme *porte')], [trou('La nuit, on voit briller la', '.', 'soupe *lune pluie'), trou('Le boulanger prépare le', '.', 'vent lit *pain')]);
const qqo = (q, r, i) => ({ quest: [q, r], o: ['Qui', 'Que', 'Où'].map((x, k) => (k === i ? '*' : '') + x) });
Q(U, '1:question-words#qui-que-ou', 'G1-353', 'Lis la question et la réponse. Entoure le mot qui manque.', [qqo('mange le lapin ?', 'Une carotte.', 1), qqo('joue avec toi ?', 'Ma cousine.', 0)], [qqo('dort le chat ?', 'Dans le panier.', 2), qqo('a peur du loup ?', 'Le mouton.', 0)]);
const lcur = (m, ...p) => ({ cur: m, p });
Q(U, '2:read-cursive#lire-la-cursive', 'G2-387', 'Lis le mot en cursive. Entoure l’image qui va avec.', [lcur('poisson', 'poire', '*poisson', 'pomme'), lcur('nuage', '*nuage=spring/cloud', 'niche', 'nid')], [lcur('fraise', 'fromage', '*fraise', 'fourmi'), lcur('renard', 'robot', 'raisin', '*renard')]);

/* ---- 12. le verbe et la phrase */
U = 'fr1-lit-verbe-et-phrase';
const ETRE = 'Lis la phrase. Il manque le verbe être. Entoure la bonne forme.';
const verbe = (a, z, ...o) => ({ phrase: [a, z], o });
Q(U, '1:who-does-the-action#le-verbe-change', 'G1-061', 'Lis la phrase. Entoure le verbe qui manque.', [verbe('Demain, Noé', 'à la fête.', 'a chanté', 'chanter', '*chantera'), verbe('En ce moment, Papa', 'une soupe.', '*prépare', 'a préparé', 'préparera')], [
  verbe('Demain, Lina', 'dans la piscine.', 'a sauté', '*sautera', 'sauter'), verbe('En ce moment, Lina', 'à la corde.', 'a sauté', 'sautera', '*saute')]);
Q(U, '1:to-be-and-to-have#etre-au-present', 'G1-062', ETRE, [trou('Tu', 'malade ?', '*es as est'), trou('Je', 'dans la cour.', 'es ai *suis')], [trou('Nous', 'au CP.', 'avons *sommes êtes'), trou('Les fleurs', 'rouges.', 'est ont *sont')]);
Q(U, '1:to-be-and-to-have#avoir-au-present', 'G1-062', 'Lis la phrase. Il manque le verbe avoir. Entoure la bonne forme.', [trou('Ils', 'peur du loup.', '*ont sont a'), trou('Tu', 'un beau vélo.', 'es *as a')], [trou('Le lapin', 'de longues oreilles.', 'as *a est'), trou('Nous', 'faim.', '*avons avez sommes')]);
const nie = (txt, ...o) => ({ txt, o, col: 1 });
Q(U, '1:negative-sentences#ne-pas-et-exclamation', 'G1-063', 'Lis la phrase. Entoure la phrase qui dit le contraire, avec ne … pas.', [nie('Noé a peur.', 'Noé n’a peur.', '*Noé n’a pas peur.', 'Noé a pas peur.'), nie('Ma sœur range sa chambre.', 'Ma sœur range pas sa chambre.', 'Ma sœur ne range sa chambre.', '*Ma sœur ne range pas sa chambre.')], [
  nie('Elle écoute la musique.', '*Elle n’écoute pas la musique.', 'Elle n’écoute la musique.', 'Elle écoute pas la musique.'), nie('Le chat dort.', 'Le chat dort pas.', 'Le chat ne dort.', '*Le chat ne dort pas.')]);

/* ---- 13. écrire ses textes */
U = 'fr1-lit-ecrire-ses-textes';
const billet = (de, a, l, q, ...o) => ({ lignes: [a + ',', ...l, de], q, o });
Q(U, '1:list-and-note#une-liste-un-mot', 'G1-741', 'Lis le petit mot. L’adulte lit la question. Entoure la réponse.', [
  billet('Léo', 'Noé', ['Je te rends ta gomme.', 'Merci !'], 'Qui a écrit ce mot ?', 'Noé', 'la maîtresse', '*Léo'), billet('Zoé', 'Nina', ['Viens jouer samedi.', 'Apporte ton ballon !'], 'Pour qui est ce mot ?', 'pour Tom', '*pour Nina', 'pour Zoé')], [
  billet('Adam', 'Mamie', ['Le chat a mangé.', 'Il dort sur ton lit.'], 'Qui a écrit ce mot ?', 'Mamie', '*Adam', 'le chat'), billet('Malo', 'Lucie', ['Guéris vite !', 'On joue bientôt ensemble.'], 'Pour qui est ce mot ?', '*pour Lucie', 'pour Malo', 'pour le docteur')]);
Q(U, '1:story-writing#mon-histoire-en-trois-images', 'G1-750', 'Lis le début de l’histoire. Entoure la phrase qui la termine.', [
  nie('L’ours perd son bonnet. Il le cherche partout.', 'L’ours n’a pas de bonnet.', '*Le bonnet était sur sa tête !', 'L’ours ne cherche rien.'), nie('Le chat voit un gâteau. Il saute sur la table.', '*Il a de la crème sur le nez.', 'Le gâteau est encore dans le four.', 'Il n’a pas vu le gâteau.')], [
  nie('Le loup souffle sur la maison. Il souffle, il souffle !', 'Les cochons cherchent une maison.', 'Le loup arrive devant la maison.', '*La maison tient bon, le loup s’en va.'), nie('Le dragon a froid. Une fille lui tricote une écharpe.', '*Le dragon a chaud, il dit merci.', 'Un dragon a très froid.', 'La fille cherche de la laine.')]);
const BIEN = 'Entoure la phrase bien écrite, avec sa majuscule et son point.';
/** la phrase juste, sans majuscule (m), sans point (p), dans l'ordre donné */
const bien = (s, ordre) => ({ o: [...ordre].map((x) => (x === '*' ? '*' + s : x === 'm' ? s[0].toLowerCase() + s.slice(1) : s.slice(0, -1))), col: 1 });
Q(U, '1:revise-and-edit-checklist#je-relis-j-ameliore', 'G1-742', BIEN, [bien('Ma sœur joue du piano.', 'pm*'), bien('Le bébé dort dans son lit.', 'p*m')], [bien('Le train part à midi.', '*pm'), bien('Nous mangeons à la cantine.', 'm*p')]);

/* ---- 14. livres et parole */
U = 'fr1-lit-livres-poesie-parole';
Q(U, '2:listen-and-comment#je-m-ecoute-je-progresse', 'G2-731', 'Un enfant parle devant la classe. Entoure ce que tu peux lui dire pour l’aider.', [
  nie('Lina présente ses cailloux. Elle montre un caillou noir.', 'Les cailloux, c’est pour les bébés.', 'On s’ennuie.', '*J’ai bien aimé ton caillou noir. D’où vient-il ?'), nie('Enzo présente son chien. Il parle très bas.', 'Mon chien est mieux que le tien.', '*Parle un peu plus fort, on t’entendra mieux.', 'C’était nul.')], [
  nie('Rose présente un livre. Elle ne dit pas le titre.', 'Ton livre est moche.', 'Je n’aime pas les livres.', '*Quel est le titre de ton livre ?'), nie('Jade présente sa flûte. Elle joue un petit air.', '*J’ai bien aimé ta musique.', 'Ma sœur joue mieux que toi.', 'Ça fait mal aux oreilles.')]);
const rayon = (txt, i) => ({ txt, o: ['Contes', 'Documentaires', 'Poésies'].map((x, k) => (k === i ? '*' : '') + x), col: 1 });
Q(U, '2:library-visit#a-la-bibliotheque', 'G2-663', 'Lis la phrase. Dans quel rayon est ce livre ? Entoure la réponse.', [rayon('Adam veut une histoire de roi et de dragon.', 0), rayon('Zoé veut tout savoir sur les volcans.', 1)], [rayon('Nina veut savoir comment vivent les baleines.', 1), rayon('Karim veut apprendre un texte avec des rimes.', 2)]);
const fiche = (t, p, a, q, ...o) => ({ fiche: [t, p, a], q, o });
Q(U, '2:reading-journal#mon-carnet-de-lecteur', 'G2-665', 'Lis la fiche du carnet de lecteur. L’adulte lit la question. Entoure la réponse.', [
  fiche('Le géant qui pleure', 'un géant et une petite fille', 'J’ai aimé, la fin est gentille.', 'Pourquoi l’élève a-t-il aimé ce livre ?', 'Il y a des dinosaures.', '*La fin est gentille.', 'Le livre est petit.'), fiche('Trois souris au cirque', 'trois souris et un magicien', 'J’ai aimé, le magicien tombe tout le temps.', 'Qui est dans cette histoire ?', 'un pompier', 'un tigre', '*un magicien')], [
  fiche('Le bateau de papier', 'un marin et son chat', 'J’ai aimé, il y a une tempête.', 'Pourquoi l’élève a-t-il aimé ce livre ?', '*Il y a une tempête.', 'Le chat parle.', 'Il y a un trésor.'), fiche('La nuit de la chouette', 'une chouette et un hérisson', 'J’ai aimé, les images sont belles.', 'Qui est dans cette histoire ?', 'une sorcière', '*un hérisson', 'une souris')]);

/* ================================================================================================ milieu d'année */
const Y = (id, u, cle, ...r) => Q('year-1-literacy-' + id + '|fr1-lit-' + u, cle, ...r);
Y('middle', 'premiers-sons', '1:letter-sound-intro#son-ch-ou', 'G1-051', SON, [son('ou', 'robe *roue radis'), son('ch', '*chapeau gâteau seau')], [son('ou', 'lune lit *loup'), son('ch', '*cheval tasse singe')]);
Y('middle', 'premiers-sons', '1:dictation#dictee-de-syllabes', 'G1-053', 'Écoute le mot. Écris-le dans la case.', mots([['mur', 'Le chat est sur le mur.'], ['joli', 'Ton dessin est joli.'], ['midi', 'On mange à midi.']]), mots([['sol', 'La balle roule sur le sol.'], ['vélo', 'Papi répare le vélo.'], ['ami', 'Tom est mon ami.']]), { cols: 3 });
Y('middle', 'sons-n-p-t-d-b-on-an', '1:letter-sound-intro#son-on', 'G1-051', SON, [son('on', 'vélo *violon verre'), son('on', 'cerise tente *citron')], [son('on', 'plage *pigeon pinceau'), son('on', '*bonbon banc bonnet')]);
Y('middle', 'sons-n-p-t-d-b-on-an', 'K:read-decodable-text#je-lis-une-petite-histoire', 'G1-052', PETIT, [
  texte('Mamie a une poule. La poule vole une tomate. Mamie rit !', 'Que vole la poule ?', 'une banane', 'une patate', '*une tomate'), texte('Un ballon tombe dans la mare. La poule rit. La tortue ramasse le ballon.', 'Qui ramasse le ballon ?', '*la tortue', 'le mouton', 'la poule')], [
  texte('Lola a un ballon. Le ballon tombe dans la mare. Le mouton rapporte le ballon.', 'Qui rapporte le ballon ?', 'Lola', '*le mouton', 'la poule'), texte('Léa a une moto. Papi répare la moto. Il a une tache sur la joue !', 'Que répare Papi ?', '*la moto', 'le vélo', 'la montre')], { t: { gris: 1 } });
Y('middle', 'cursive-et-copie', '2:cursive-writing#minuscules-cursives', 'G2-377', LETTRE, [cur('m', 'n *m u'), cur('f', '*f l b')], [cur('k', 'h b *k'), cur('p', '*p q j')]);
Y('middle', 'sons-c-g-e-oi-eu-z', '1:silent-final-letters#lettres-finales-muettes', 'G1-058', MUET, [muet('gros', 'g r *s'), muet('froid', 'r *d f')], [muet('grand', '*d g r'), muet('plat', 'l *t p')]);

/* ================================================================================================ fin d'année */
Y('end', 'sons-n-p-t-d-b-on-an', 'K:read-decodable-text#je-lis-une-petite-histoire', 'G1-052', PETIT, [
  texte('Le dimanche, Papi va au marché avec Lina. Il achète des poires et du pain. Lina porte le panier : il est lourd !', 'Qui porte le panier ?', '*Lina', 'Papi', 'Mamie'), texte('Le chien de Noé a peur du bruit. Il se cache sous le lit. Noé lui donne son doudou et le chien s’endort.', 'Où se cache le chien ?', 'sur le tapis', 'dans le jardin', '*sous le lit')], [
  texte('Il fait froid ce matin. Zoé met son manteau et ses gants. Sa sœur oublie son écharpe !', 'Qu’oublie la sœur de Zoé ?', 'ses gants', '*son écharpe', 'son manteau'), texte('Le renard entre dans le jardin. Il voit une belle poule. La poule crie très fort et le renard se sauve.', 'Que fait le renard à la fin ?', 'Il mange.', 'Il dort.', '*Il se sauve.')]);
Y('end', 'cursive-et-copie', 'K:spaces-between-words#l-espace-entre-les-mots', 'G1-730', ESPACES, [separe('Papa lavela moto.', 'Pa pa lave la moto.', '*Papa lave la moto.'), separe('*Un robot tombe.', 'Un ro bot tombe.', 'Unrobot tombe.')], [
  separe('*Papi porte une malle.', 'Pa pi porte une malle.', 'Papi porteune malle.'), separe('Le pe tit chat dort.', 'Lepetit chat dort.', '*Le petit chat dort.')]);
Y('end', 'sons-c-g-e-oi-eu-z', '1:silent-final-letters#lettres-finales-muettes', 'G1-058', MUET, [muet('lourd', 'l r *d'), muet('radis', 'r *s d')], [muet('blond', '*d l b'), muet('vert', 'v *t r')]);
Y('end', 'sons-in-au-en-ai-c-g-doux', '1:letters-that-change-sound#s-c-g-selon-la-lettre', 'G1-056', DOUX, [doux('g', 'gant', 'singe *tigre plage'), doux('c', 'canard', 'cinéma cerise *carotte')], [doux('g', 'girafe', '*singe gâteau bague'), doux('c', 'canard', 'pouce sucette *école')]);
Y('end', 'nom-determinant-accords', '1:agreement-chain#la-chaine-d-accords', 'G1-057', ACC, [accord('lampe', 'les grands lampes', 'les grande lampes', '*les grandes lampes'), accord('canard', 'les joli canards', '*les jolis canards', 'les jolis canard')], [
  accord('ballon', 'les grand ballons', '*les grands ballons', 'les grands ballon'), accord('poule', '*les petites poules', 'les petits poules', 'les petite poules')]);
Y('end', 'sons-er-gn-ill-ail-ien', '1:dictation#dictee-de-mots', 'G1-053', DICT, mots([['bateau', 'Le bateau part.'], ['souris', 'La souris se cache.'], ['maison', 'Voici ma maison.']]), mots([['oiseau', 'Un oiseau chante.'], ['jardin', 'Papi est dans le jardin.'], ['grand', 'Le lion est grand.']]), { cols: 3 });
Y('end', 'comprendre-des-histoires', '1:story-key-details#je-retourne-au-texte', 'G1-739', RELIRE, [
  lignes(['Un canard entre dans la classe.', 'Il monte sur le bureau du maître.', 'Il boit l’eau du vase.', 'Puis il s’endort sur les cahiers.', '« Chut ! » dit le maître.'], 'Que boit le canard ?', 'du lait', '*l’eau du vase', 'de la soupe'),
  lignes(['Karim fait une cabane.', 'Son frère porte les branches.', 'Sa sœur trouve une vieille couverture.', 'Papa apporte le goûter.', 'Il pleut : tout le monde dans la cabane !'], 'Qui trouve la couverture ?', '*sa sœur', 'son frère', 'Papa')], [
  lignes(['Rose a perdu une dent.', 'Elle la montre à sa maîtresse.', 'Elle la met dans une petite boîte.', 'Le soir, elle pose la boîte sous son oreiller.', 'Le matin, il y a une pièce !'], 'Où est la boîte, le soir ?', 'à l’école', 'dans la cuisine', '*sous l’oreiller'),
  lignes(['Ce matin, il neige.', 'Zoé fait une grosse boule.', 'Tom pose une petite boule dessus.', 'Une carotte pour le nez, deux cailloux pour les yeux !', 'Mais où est le chapeau ? Sur la tête du chien !'], 'Où est le chapeau ?', '*sur la tête du chien', 'sur la tête de Tom', 'sur la grosse boule')]);
Y('end', 'vocabulaire', '1:opposites#les-contraires', 'G1-307', CONTR, [contr('plein', 'rond', '*vide', 'lourd'), contr('lourd', 'plein', 'gros', '*léger')], [contr('entrer', 'passer', '*sortir', 'arriver'), contr('content', 'joyeux', 'gentil', '*triste')]);
Y('end', 'lire-des-phrases', '1:read-and-follow#vrai-ou-faux', 'G1-341', VRAIE, [vrai('vélo', 'Il vole.', '*Il a deux roues.', 'Il a quatre roues.'), vrai('couteau', 'Il ouvre la porte.', 'Il donne l’heure.', '*Il coupe le pain.')], [
  vrai('lit', '*On dort dessus.', 'On le mange.', 'On le met sur sa tête.'), vrai('poisson', 'Il vit dans un arbre.', 'Il a des plumes.', '*Il vit dans l’eau.')]);
Y('end', 'verbe-et-phrase', '1:to-be-and-to-have#etre-au-present', 'G1-062', ETRE, [trou('Ils', 'à la piscine.', 'est *sont ont'), trou('Ma sœur', 'contente.', 'a es *est')], [trou('Vous', 'en retard.', 'sommes *êtes avez'), trou('Tu', 'mon ami.', '*es est as')]);
Y('end', 'ecrire-ses-textes', '1:revise-and-edit-checklist#je-relis-j-ameliore', 'G1-742', BIEN, [bien('Le chien court dans la neige.', 'm*p'), bien('Mon vélo est tout neuf.', '*mp')], [bien('La pluie tombe sur le jardin.', 'p*m'), bien('Papa prépare le repas.', '*pm')]);

module.exports = { P, CSS, hand, MK: { KIT, CSS, choix, dictee, tx, esc, nb } };   // (fr-ladders) MK : les mêmes cartes pour les positionnements

/* node scripts/assessments/authored/fr-lit-1.js : deux cartes d'une partie n'ont jamais la bonne réponse à la même place */
if (require.main === module) {
  const count = [0, 0, 0, 0]; let bad = 0, n = 0;
  for (const [k, p] of Object.entries(P)) for (const f of ['A', 'B']) {
    const pos = (p[f] || []).filter((c) => c.ok !== undefined).map((c) => c.ok); if (!pos.length) continue; n++;
    pos.forEach((x) => count[x]++); if (new Set(pos).size !== pos.length) { bad++; console.log('même place : ' + k + ' ' + f + ' ' + pos.map((x) => x + 1).join('-')); }
  }
  console.log(`${n} parties à choix (A et B), ${bad} avec deux réponses à la même place ; places 1, 2, 3, 4 : ${count.join(', ')}`); process.exitCode = bad ? 1 : 0;
}
