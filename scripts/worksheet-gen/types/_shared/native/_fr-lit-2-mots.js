/**
 * _fr-lit-2-mots.js — the French CE1 pages on grammar, spelling, vocabulary and copying of Batch fr-lit-2 (Daily Teaching System,
 * 2026-12-22) whose task exists in another language. Every page is a function (o, rng, B), B = the bank of words and sentences
 * (data/literacy/fr-lit-2-mots.js).
 */
'use strict';
const X = require('../fr-lit-2-kit.js');
const { lab, whole, small, blank, at } = require('./_fr-lit-2-lire.js');
const { W, T, sec, rule, deal, dealKinds, nth, choose, gaps, written, lines, boxes, col, row, grid, card, t, num, text, note, readAloud, esc, NB } = X;

/** a given text, then the child's line; key on the teacher's page */
const task = (list, o = {}) => col(list.map((x, i) => { const n = num(i); return written(x.k, col([row([n, x.pic ? X.fig(x.pic, 40) : '', t(x.a, o.fs || 18), x.lab ? small('→ ' + x.lab) : ''], 9), lines(o.n || 1, o.i || 11, { margin: 24 })], 3), `${o.calc || 'écris'}:${x.a}`); }), o.gap || 7);
/** the group as it stands inside a sentence: no capital that gives it away; names keep theirs */
const low = (s) => (/^(Le|La|Les|Un|Une|Des|Mes|Ma|Mon|Deux|Trois) /.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const words = (s) => s.replace(/[.!?]$/, '').replace(/[\u00a0 ]?[?!]$/, '').split(' ');
/** the words of a sentence in cells; the right ones are circled by the child */
const cells = (s, right, calc) => { const left = right.slice(); return X.multi(words(s).map((w) => { const c = w.replace(/,$/, ''), i = left.indexOf(c); if (i >= 0) left.splice(i, 1); return { text: w, right: i >= 0 }; }), { h: 34, minW: 26, pad: 6, gap: 4, fs: 18, wrap: true, justify: 'flex-start', calc }); };
/** what stands under the verb: « traverse la route » */
const rest = (x) => x[0].replace(/\.$/, '').replace(x[2], '').replace(x[3], '|').split('|').map((s) => s.trim().replace(/,$/, '')).filter(Boolean);
/** a page of an exercise book in small: 0 well presented, 1 no title and no margin, 2 no space and no indent */
function mini(k) {
  const L = (x1, x2, y, c = T.inkSoft, w = 3) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const body = k === 0 ? L(118, 178, 16) + L(70, 138, 38, T.ink, 4) + `<line x1="70" y1="44" x2="138" y2="44" stroke="${T.coral}" stroke-width="2"/>` + L(58, 176, 66) + L(42, 172, 82) + L(42, 178, 98) + L(42, 120, 114)
    : k === 1 ? L(10, 80, 16) + L(12, 178, 32) + L(24, 182, 48) + L(8, 170, 64) + L(18, 184, 80) + L(10, 90, 96)
      : L(42, 184, 14) + L(42, 128, 26, T.ink, 4) + L(42, 184, 38) + L(42, 160, 50) + L(52, 184, 62) + L(30, 140, 74) + L(42, 184, 86);
  return `<svg data-dk-box width="176" height="122" viewBox="0 0 190 130" style="display:block"><rect x="1" y="1" width="188" height="128" rx="4" fill="#FFFFFF" stroke="${T.ink}" stroke-width="1.5"/><line x1="34" y1="2" x2="34" y2="128" stroke="${T.coral}" stroke-width="1.5"/>${body}</svg>`;
}

const PAGES = {
  /* ================================================================ G2-726 */
  'G2-726': {
    mode: 'nompropre', title: 'nom commun, nom propre',
    aim: 'Un nom propre désigne une seule personne, un seul animal ou un seul lieu : il commence par une majuscule. Les jours, les mois et les langues n’en prennent pas.',
    hint: { 1: 'Demander : « Est-ce que c’est le nom de n’importe quelle ville, ou d’une seule ? »', 2: 'Attention aux pièges : lundi, juillet, italien (la langue) s’écrivent avec une minuscule.', 3: 'La copie contient exprès des oublis. Faire justifier chaque majuscule ajoutée.' },
    fn({ level, v }, rng, B) {
      const N = B.NOMS;
      if (level === 1) { const c = deal(N.commun, 4, v, 'c'), p = deal(N.propre, 4, v, 'p'), l = rng.shuffle([...c, ...p]); return [rule(['**ville** : nom commun, toutes les villes. **Marseille** : nom propre, une seule ville.', 'Un nom propre commence par une **majuscule**.']), sec('Range les noms. Mets une majuscule aux noms propres.', () => col([X.cream(`<div class="fr-p" data-dk-box style="width:${W - 32}px;font-size:18px;line-height:27px;text-align:center">${l.map((w) => { const s = w.toLocaleUpperCase('fr'); X.page().printed.push(w); return `<span data-fr-read="1">${esc(s)}</span>`; }).join(' · ')}</div>`, { pad: '7px 14px' }), X.columns(['nom commun', 'nom propre'], [c, p], 4, { i: 11 })], 8)), sec('Écris un nom propre pour chaque nom commun.', () => col(['une ville', 'un prénom', 'un pays'].map((s) => X.begin(s + ' :', 104, 1, 11)), 5))].join(''); }
      if (level === 2) { const l = X.mix(rng, X.window(N.choix.map((x) => [...x, x[1] === x[1].toLowerCase() ? 0 : 1]), 7, v), (x) => x[3]); return [rule(['Majuscule : les prénoms, les villes, les pays, les fleuves, les régions.', 'Minuscule : les jours, les mois, les langues et tous les noms communs.']), sec('Entoure la bonne écriture.', () => choose(rng, l.map((x) => ({ q: x[0], r: x[1], w: [x[2]] })), { beside: true, calc: 'majuscule' })), sec('Écris une phrase avec un jour, un prénom et une ville.', () => lines(2, 12)), sec('Relis. Coche.', () => boxes(['une minuscule au jour', 'une majuscule au prénom et à la ville']))].join(''); }
      const l = deal(N.corrige, 4, v, 'r'), Q = X.window(N.cherche, 2, v, 0, 1);
      return [rule('Dans ces copies, les majuscules des noms propres ont été **oubliées**.'), sec('Trouve les noms propres et écris-les avec leur majuscule.', () => task(l.map((x) => ({ a: x[0], k: x[2].join(', ') })), { calc: 'corrige', fs: 17 })), sec('Trouve un nom propre et écris une phrase pour chaque idée.', () => col(Q.map((s) => col([small(s), lines(1, 12)], 3)), 5))].join('');
    },
  },
  /* ================================================================ G2-639 */
  'G2-639': {
    mode: 'determinants', title: 'les déterminants',
    aim: 'Le déterminant est le petit mot devant le nom : un, la, mes, ce, trois… Il dit si le nom est masculin ou féminin, singulier ou pluriel.',
    hint: { 1: 'Faire dire le nom avec « un » ou « une » d’abord : l’oreille trouve presque toujours.', 2: '« Son » et « ses » se choisissent avec le nom qui suit, pas avec la personne.', 3: 'Pour vérifier : si on peut changer le mot par « un », « le » ou « des », c’est un déterminant.' },
    fn({ level, v }, rng, B) {
      const D = B.DET;
      if (level === 1) {
        const kind = (k) => D.pics.filter((x) => x[2] === k), a = [...deal(kind('le'), 3, v, 'a'), ...deal(kind('la'), 3, v, 'a')], b = dealKinds([kind('le'), kind('la'), kind('l’')].map((l) => l.filter((x) => !a.includes(x))), [2, 2, 2], v, 'b').map((x) => x[0]);
        const cell = (LAB, j) => (x, i) => card(`${num(i)}${X.fig(x[0], 44)}<span style="flex:1;display:flex">${t(x[0], 18)}</span>${X.pick(LAB, LAB.indexOf(x[j]), { fs: 16, h: 32, pad: 9, minW: 40, gap: 5, calc: `déterminant${j}:${x[0]}` })}`, { w: 333, pad: '4px 9px', gap: 7 });
        return [rule('Le **déterminant** est le petit mot devant le nom : **un** canard, **la** mer, **l’**école.'), sec('Entoure « un » ou « une ».', () => grid(X.mix(rng, a, (x) => x[1]).map(cell(['un', 'une'], 1)), 2, 6)), sec('Entoure « le », « la » ou « l’ ».', () => grid(X.mix(rng, b, (x) => x[2]).map(cell(['le', 'la', 'l’'], 2)), 2, 6)), sec('Choisis deux noms. Écris-les avec « mon » ou « ma ».', () => { const all = [...a, ...b], mf = ['un', 'une'].map((g) => all.find((x) => x[1] === g && x[2] !== 'l’')), vow = all.find((x) => x[1] === 'une' && x[2] === 'l’'); note(`Exercice 3, par exemple : « ma ${mf[1][0]}, mon ${mf[0][0]} ».${vow ? ` Attention : « mon ${vow[0]} », un nom féminin qui commence par une voyelle.` : ''}`); return lines(2, 11); })].join('');
      }
      if (level === 2) return [rule('**un**, **le**, **des**, **mon**, **ce**, **trois**… Le déterminant va avec son nom.'), sec('Entoure le déterminant qui convient.', () => choose(rng, X.window(D.choix, 7, v).map((x) => ({ q: x[0], r: x[1], w: x.slice(2) })), { beside: true, calc: 'déterminant', cfs: 16 })), sec('Écris le nom avec deux autres déterminants.', () => col(deal(D.change, 2, v, 'g').map((s, i) => row([`<div style="width:150px;display:flex;gap:9px">${num(i)}${t(s, 18)}</div>`, lines(1, 11, { w: W - 160, margin: 14 })], 10)), 6))].join('');
      return [rule('Je peux changer le déterminant : **le** manteau, **mon** manteau, **ce** manteau.'), sec('Entoure tous les déterminants.', () => col(deal(D.trouve, 5, v, 't').map(([s, r], i) => card(num(i) + cells(s, r, 'déterminants:' + s), { pad: '5px 10px' })), 6)), sec('Réécris le groupe avec trois autres déterminants.', () => col(deal(D.change, 2, v + 1, 'g').map((s, i) => row([`<div style="width:150px;display:flex;gap:9px">${num(i)}${t(s, 18)}</div>`, lines(1, 11, { w: W - 160, margin: 14 })], 10)), 6)), sec('Écris une phrase avec trois déterminants. Souligne-les.', () => lines(2, 12))].join('');
    },
  },
  /* ================================================================ G2-983 */
  'G2-983': {
    mode: 'adjectif', title: 'l’adjectif précise le nom',
    aim: 'L’adjectif dit comment est la chose ou la personne. Il se place avant ou après le nom et il s’accorde avec lui : un petit chat noir, une petite souris noire.',
    hint: { 1: 'Faire fermer les yeux : « un chat », puis « un petit chat noir ». Qu’est-ce qui change dans l’image ?', 2: 'Petit, grand, gros, joli, vieux, beau se placent souvent avant le nom ; les couleurs et les formes, après.', 3: 'Tout adjectif qui convient est juste s’il est accordé. Faire lire les deux phrases à voix haute.' },
    fn({ level, v }, rng, B) {
      const A = B.ADJ, G = deal(A.groupes, 4, v, 'g' + level), whole3 = (x) => `${x[0]} ${x[2]} ${x[1]} ${x[3]}`, acc = (n) => sec('Entoure l’adjectif bien accordé.', () => choose(rng, X.window(A.accord, n, v + level - 1).map((x) => ({ q: x[0], r: x[1], w: x.slice(2) })), { beside: true, calc: 'accord', cfs: 16 }));
      if (level === 1) return [rule('un sac → un **beau** sac **neuf** : les **adjectifs** précisent le nom.'), sec('Entoure les deux adjectifs.', () => grid(G.map((x, i) => card(num(i) + cells(whole3(x), [x[2], x[3]], 'adjectifs:' + whole3(x)), { w: 333, pad: '6px 7px', gap: 6 })), 2, 7)), acc(4), sec('Choisis un groupe de mots de l’exercice 1 et dessine-le.', () => X.draw('', 150))].join('');
      if (level === 2) return [rule('Avant le nom : **beau**, **petit**, **grand**, **vieux**… Après : les **couleurs**, les **formes**.'), sec('Remets les mots dans l’ordre.', () => task(G.slice(0, 3).map((x) => ({ a: X.unpat(rng, [x[1], x[3], x[0], x[2]], (w) => w === x[1]).join(' · '), k: whole3(x) })), { calc: 'ordre', i: 12 })), acc(4), sec('Ajoute deux adjectifs au nom « chien ». Écris le groupe.', () => lines(1, 12))].join('');
      return [rule('Quel chat ? Un **gros** chat **gris**. Plus la phrase est précise, mieux on imagine.'), sec('Quelle phrase est la plus précise ? Entoure.', () => whole(rng, deal(A.precis, 2, v, 'p').map((x) => [x[0], [x[1]]]), { calc: 'précis' })), sec('Réécris la phrase avec un ou deux adjectifs.', () => { note('Exercice 2 : ce sont des exemples, d’autres adjectifs sont justes. Vérifier la place et l’accord.'); return task(deal(A.enrichis, 3, v, 'e').map(([s, k]) => ({ a: s, k })), { calc: 'enrichis', i: 12 }); }), sec('Décris ton animal préféré avec trois adjectifs.', () => lines(2, 12))].join('');
    },
  },
  /* ================================================================ G3-661 */
  'G3-661': {
    mode: 'sujet', title: 'le groupe sujet et le verbe',
    aim: 'Le groupe sujet répond à la question « Qui est-ce qui… ? » ou « Qu’est-ce qui… ? ». C’est lui qui commande le verbe, même quand il n’est pas au début de la phrase.',
    hint: { 1: 'Poser la question à voix haute et répondre avec « C’est… qui… ».', 2: 'Le premier groupe de la phrase n’est pas toujours le sujet : « Ce matin » répond à « quand ? ».', 3: 'Ils ou elles ? Un groupe avec une fille et un garçon devient « ils ».' },
    fn({ level, v }, rng, B) {
      const S = B.SUJET, one = S.filter((x) => x[5] === 1), far = S.filter((x) => x[5] > 1), PR = ['il', 'elle', 'ils', 'elles'];
      if (level === 1) { const l = deal(one, 4, v, '1'); return [rule(['Le bébé rit. **Qui est-ce qui** rit ? **Le bébé** : c’est le **groupe sujet**.', 'C’est le bébé **qui** rit.']), sec('Pose la question et entoure le groupe sujet.', () => col(l.map((x, i) => { const n = num(i), w = [x[3], ...rest(x)].slice(0, 2), p = X.place(rng, low(x[2]), w, (v + i * 2) % (w.length + 1)); return card(n + col([t(x[0], 18), row([small(x[1]), X.pick(p.opts, p.right, { fs: 16, h: 32, pad: 10, gap: 6, calc: 'sujet:' + x[0] })], 10, 'flex-wrap:wrap;')], 6)); }), 6)), sec('Souligne le verbe de chaque phrase en rouge.', () => { note('Exercice 2, les verbes : ' + l.map((x) => x[3]).join(', ') + '.'); return X.p('Le verbe dit ce que fait le sujet.', W, 17); }), sec('Écris une phrase. Encadre le groupe sujet.', () => lines(1, 12))].join(''); }
      if (level === 2) { const l = deal(far, 5, v, '2'); return [rule('Le groupe sujet n’est pas toujours au début : Ce matin, **le directeur** passe.'), sec('Écris le groupe sujet.', () => col(l.map((x, i) => { const n = num(i); return written(x[2], col([row([n, t(x[0], 18)], 9), X.begin(x[1], 208, 1, 11)], 3), 'sujet:' + x[0]); }), 7)), sec('Trace une flèche du verbe au groupe sujet.', () => { note('Exercice 2, les verbes : ' + l.map((x) => x[3]).join(', ') + '.'); return X.p('Fais-le dans les cinq phrases de l’exercice 1.', W, 17); })].join(''); }
      const l = dealKinds([S.filter((x) => x[5] === 2), S.filter((x) => x[5] === 3)], [3, 2], v, '3').map((x) => x[0]), two = l.filter((x) => x[5] < 3).slice(0, 2);
      return [rule('**le vent** → **il** · **la lune** → **elle** · **les vagues** → **elles**'), sec('Souligne le groupe sujet, puis entoure le pronom qui le remplace.', () => lab(rng, l.map((x) => [x[0], PR.indexOf(x[4].toLowerCase())]), PR, { calc: 'pronom', gap: 5, cfs: 16, cpad: 9, cw: 38, fs: 17, keyText: (s, k) => `${l.find((x) => x[0] === s)[2]} → ${PR[k]}` })), sec('Réécris la phrase avec le pronom.', () => task(two.map((x) => ({ a: x[0], k: x[0].replace(x[2], x[4]) })), { calc: 'pronom2', i: 12 })), sec('Écris une phrase qui commence par « Ce matin, ». Souligne le groupe sujet.', () => lines(1, 12))].join('');
    },
  },
  /* ================================================================ G2-642 */
  'G2-642': {
    mode: 'copier', title: 'copier par groupes de mots',
    aim: 'Copier, ce n’est pas regarder lettre après lettre : l’enfant lit un groupe de mots, le garde en mémoire, l’écrit, puis vérifie les accents et les lettres muettes.',
    hint: { 1: 'Lire le groupe à voix haute, fermer les yeux, le redire, puis écrire.', 2: 'Compter les regards vers le modèle : moins il y en a, mieux la mémoire travaille.', 3: 'Relire en partant de la fin, mot par mot : on voit mieux les lettres oubliées.' },
    fn({ level, v }, rng, B) {
      const D = at(B.COPIE, v, level), full = D.g.join(' ');
      if (level === 1) { const g = D.g.slice(0, 2); g.forEach((s) => X.page().printed.push(s)); return [rule('Je **lis** le groupe. Je le **cache**. Je l’**écris**. Je **vérifie**.'), text('', [D.g.join(NB + '/ ')], { fs: 18 }), sec('Une seule copie est sans erreur. Laquelle ?', () => whole(rng, [[D.bon, D.faux]], { calc: 'copie' })), sec('Copie les deux premiers groupes sous le modèle.', () => lines(4, 12, { items: g.map((s, i) => ({ line: i * 2, text: s, role: 'model' })) })), sec('Copie les autres groupes sans regarder chaque lettre.', () => lines(3, 11))].join(''); }
      if (level === 2) { const bad = D.faux[v % 2], A = words(D.bon), Z = words(bad), k = A.findIndex((w, i) => w !== Z[i]); return [rule('Je regarde un groupe, je le garde dans ma tête et je l’écris **d’un seul coup**.'), text('', [D.g.join(NB + '/ ')], { fs: 19 }), sec('Copie tout le texte, groupe par groupe.', () => written(full, lines(4, 13), 'copie')), sec('Combien de fois as-tu regardé le modèle ?', () => row([blank(70, 36), t('fois', 18)], 9)), sec('Un élève a fait une erreur. Trouve le mot et écris-le bien.', () => written(A[k].replace(/,$/, ''), col([card(t(bad, 18)), lines(1, 12)], 6), 'erreur')), sec('Relis ta copie. Coche.', () => boxes(['les accents', 'les lettres muettes', 'les points']))].join(''); }
      return [sec('Lis le texte et trace des barres : fais des groupes de mots.', () => { note(`Un découpage possible${NB}: ${D.g.join(' / ')}`); return text('', [full], { fs: 20, lh: 32 }); }), sec('Cache le texte. Garde un groupe dans ta tête, puis écris-le.', () => written(full, lines(5, 13), 'copie')), sec('Combien de fois as-tu regardé le texte ? Et combien d’erreurs ?', () => row([blank(64, 36), t('regards', 18), blank(64, 36), t('erreurs', 18)], 10)), sec('Réécris les mots corrigés, puis invente la phrase suivante.', () => lines(2, 12)), sec('Relis. Coche.', () => boxes(['les accents', 'les « s » et les « nt »', 'les majuscules et les points']))].join('');
    },
  },
  /* ================================================================ G2-919 */
  'G2-919': {
    mode: 'presenter', title: 'recopier un texte bien présenté',
    aim: 'L’enfant recopie un texte en cursive avec une présentation soignée : la date, le titre souligné à la règle, un espace, puis l’alinéa au début du texte.',
    hint: { 1: 'Observer d’abord une page du cahier de la classe : où sont la date, le titre et le début du texte ?', 2: 'Faire une pause après chaque phrase : poser le stylo, relire, continuer.', 3: 'Dix lignes, c’est long : prévoir deux moments. La présentation compte autant que la dernière ligne.' },
    fn({ level, v }, rng, B) {
      const D = at(B.PROPRE, v, level), n = { 1: 3, 2: 5, 3: 7 }[level], body = D.s.slice(0, n).join(' ');
      const T1 = text(D.t, [body], { fs: 17, lh: 25 });
      if (level === 1) { const at0 = v % 3, o = [1, 2]; o.splice(at0, 0, 0); return [rule(['J’écris la **date**, puis le **titre**, et je saute une ligne.', 'Au début du texte, je laisse un petit espace : c’est l’**alinéa**.']), sec('Quelle page est bien présentée ? Coche.', () => X.pick(o.map((k, i) => ({ text: 'page ' + 'ABC'[i], html: `<span style="display:flex;flex-direction:column;align-items:center;gap:3px">${mini(k)}</span>` })), at0, { kind: 'tick', gap: 12, calc: 'présentation' })), T1, sec(`Recopie ce texte. Commence par la date : ${D.d}.`, () => written('date, titre, alinéa, trois phrases', lines(6, 11), 'recopie'))].join(''); }
      if (level === 2) return [T1, sec(`Recopie avec la date (${D.d}), le titre et l’alinéa.`, () => written('date, titre, alinéa, cinq phrases', lines(9, 11), `recopie:${D.t}`)), sec('Relis avec le doigt. Coche.', () => boxes(['la date', 'le titre souligné', 'l’alinéa', 'les points et les majuscules']))].join('');
      return [T1, sec('Recopie tout le texte avec la date, le titre et l’alinéa.', () => written('date, titre, alinéa, sept phrases', lines(10, 11), `recopie:${D.t}`)), sec('Relis avec le doigt. Coche.', () => boxes(['la date', 'le titre souligné', 'l’alinéa', 'aucun mot oublié']))].join('');
    },
  },
  /* ================================================================ G2-643 */
  'G2-643': {
    mode: 'muette', title: 'trouver la lettre muette',
    aim: 'À la fin d’un mot, une lettre peut être muette. On la trouve en mettant l’adjectif au féminin (grand, grande) ou en cherchant un mot de la famille (dent, dentiste).',
    hint: { 1: 'Faire dire le féminin à voix haute : la lettre muette se met à parler.', 2: 'Un nom n’a pas toujours de féminin : on cherche alors un verbe ou un métier de la famille.', 3: 'Le truc ne marche pas toujours (« abri, abriter ») : le dictionnaire reste le juge.' },
    fn({ level, v }, rng, B) {
      const M = B.MUETTE, cut = (w, k) => (w.endsWith(k) ? w.slice(0, -k.length) : w), seul = (x) => level < 3 || !/^(vert|court|chaud|lait|toit)$/.test(x[0]), F = deal(M.fem.filter((x) => (level > 1 || x[0] !== 'grand') && seul(x)), 6, v, 'f' + level), A = deal(M.fam.filter((x) => (level !== 2 || !/^(dent|rang)$/.test(x[0])) && seul(x)), 8, v, 'a' + level);
      const g2 = (l, f, o = {}) => grid(l.map((x, i) => card(num(i) + f(x), { w: 333, pad: '5px 10px', gap: 8 })), 2, 7);
      if (level === 1) return [rule('gran… ? Je dis **grande** : j’entends **d**. J’écris **grand**.'), sec('Dis le féminin et entoure la lettre muette.', () => choose(rng, F.map(([w, k, f]) => ({ q: `${f} → ${cut(w, k)}___`, r: k, w: M.autres[k], c: w })), { beside: true, calc: 'muette' })), sec('Un mot de la famille aide. Écris la lettre muette.', () => g2(A.slice(0, 6), ([w, k, f]) => gaps(`${f} → ${cut(w, k)}[${k}]`, { w: 36, calc: 'muette', fs: 18 })))].join('');
      if (level === 2) return [rule('**dentiste** → den**t**, **ranger** → ran**g** : la famille montre la lettre muette.'), sec('Écris la lettre muette.', () => g2(A, ([w, k, f]) => gaps(`${f} → ${cut(w, k)}[${k}]`, { w: 36, calc: 'muette', fs: 18 }))), sec('Écris l’adjectif au féminin.', () => g2(F.slice(0, 4), ([w, , f]) => gaps(`${w} → [${f}]`, { w: 134, calc: 'féminin', fs: 18 }))), sec('Écris une phrase avec deux adjectifs de l’exercice 2.', () => lines(2, 12))].join('');
      const H = [F[0], A[0], F[1], A[1], F[2]];
      return [rule('Je cherche le **féminin** ou un mot de la **famille**, puis j’écris la lettre muette.'), sec('Écris la lettre muette et le mot qui t’a aidé.', () => col(H.map(([w, k, f], i) => row([`<div style="width:168px;display:flex;align-items:center;gap:9px">${num(i)}${gaps(`${cut(w, k)}[${k}]`, { w: 36, calc: 'muette', fs: 19 })}</div>`, written(f, lines(1, 11, { w: W - 178, margin: 14 }), 'aide:' + w)], 10)), 6)), sec('Complète les phrases.', () => X.gapRows(deal(M.phrases.filter((s) => !H.some((h) => s.replace(/[[\]]/g, '').includes(h[0]))), 3, v, 'p'), { w: 36, calc: 'muette', fs: 18 })), sec('Cherche dans le dictionnaire un nom qui finit par « t » muet.', () => lines(1, 12))].join('');
    },
  },
  /* ================================================================ G2-920 */
  'G2-920': {
    mode: 'semaine', title: 'mes mots de la semaine',
    aim: 'Huit mots par semaine, appris pour de bon : l’enfant repère le piège du mot (accent, consonne double, consonne muette), le copie, le cache, l’écrit et vérifie.',
    hint: { 1: 'Le lundi, lire les mots et chercher les pièges ensemble : chaque mot en a un.', 2: 'Copier une fois suffit si l’on cache le mot ensuite. Recopier dix fois sans réfléchir n’aide pas.', 3: 'Dicter les mots dans le désordre, puis la phrase. Le lendemain, dicter seulement les mots ratés.' },
    fn({ level, v }, rng, B) {
      const D = nth(B.SEMAINE, v), ws = D.w.map((x) => x[0]), K3 = ['un accent', 'une consonne double', 'une consonne muette'];
      if (level === 1) { const by = [0, 1, 2].map((k) => D.w.filter((x) => x[1] === k).map((x) => x[0])); return [rule('Chaque mot a un **piège** : un accent, une consonne double (**mm**) ou une consonne muette à la fin.'), sec('Lis les huit mots. Souligne le piège de chaque mot.', () => grid(rng.shuffle(ws.slice()).map((w) => `<div style="width:160px;height:46px;border:1.5px solid #D9D2C4;border-radius:9px;display:flex;align-items:center;justify-content:center">${t(w, 21)}</div>`), 4, 8)), sec('Range les mots selon leur piège.', () => X.columns(K3, by, 4, { i: 12, fs: 16 })), sec('Choisis deux mots et écris une phrase.', () => lines(2, 12))].join(''); }
      if (level === 2) return [rule('Je lis, je copie, je **cache**, j’écris de mémoire, je vérifie.'), sec('Apprends les huit mots.', () => col([`<div style="display:flex;gap:9px;padding-left:150px">${['je copie', 'je cache et j’écris'].map((s) => `<span class="fr-t" data-dk-box style="width:258px;font-size:16px;line-height:20px;color:${T.teal};text-align:center">${s}</span>`).join('')}</div>`, ...ws.map((w, i) => row([`<div style="width:142px;display:flex;gap:9px">${num(i)}${t(w, 19)}</div>`, lines(1, 11, { w: 258, margin: 12 }), lines(1, 11, { w: 258, margin: 12 })], 9))], 4)), sec('Vérifie lettre par lettre. Combien de mots justes ?', () => row([blank(60, 34), t('sur 8', 18)], 9))].join('');
      const said = rng.shuffle(ws.slice()); readAloud('À dicter dans le désordre', said.join(', ')); readAloud('La phrase', D.s);
      return [rule('Dictée des mots de la semaine : j’écoute le mot, je pense à son **piège**, puis j’écris.'), sec('Écris les huit mots que l’on te dicte.', () => grid(said.map((w, i) => { const n = num(i); return written(w, row([n, lines(1, 12, { w: 308, margin: 12 })], 6), 'dictée'); }), 2, 7)), sec('Écris la phrase que l’on te dicte.', () => written(D.s, lines(2, 12), 'phrase')), sec('Corrige. Écris deux fois les mots à revoir.', () => lines(2, 12))].join('');
    },
  },
  /* ================================================================ G1-594 */
  'G1-594': {
    mode: 'relier', title: 'et, mais, parce que',
    aim: 'Les petits mots relient les idées : « et » ajoute, « mais » oppose, « parce que » donne la raison. L’enfant choisit d’après le sens de toute la phrase.',
    hint: { 1: 'Lire la phrase avec chaque mot et demander : est-ce que j’ajoute ou est-ce que je corrige ?', 2: 'Poser la question « Pourquoi ? » : si la fin de la phrase répond, c’est « parce que ».', 3: 'Devant une voyelle, « parce que » devient « parce qu’ ». Le montrer dans la première phrase où cela arrive.' },
    fn({ level, v }, rng, B) {
      const R = B.RELIE, kinds = (l) => [0, 1].map((k) => l.filter((x) => x[1] === k)), pick2 = (l, L, n, s) => choose(rng, X.mix(rng, dealKinds(kinds(l).map((p) => p.map((x) => x[0])), n, v, s)).map(([q, k]) => ({ q, r: L[k], w: [L[1 - k]] })), { beside: true, calc: 'relie' });
      if (level === 1) return [rule(['**et** ajoute : du pain **et** du beurre.', '**mais** corrige : ce n’est pas un loup **mais** un chien.']), sec('Entoure « et » ou « mais ».', () => pick2(R.etmais, ['et', 'mais'], v % 2 ? [4, 3] : [3, 4], 'a')), sec('Finis les phrases.', () => col([X.begin('J’aime les pommes et', 180, 1, 12), X.begin('Ce n’est pas un lion mais', 206, 1, 12)], 6))].join('');
      if (level === 2) return [rule(['**mais** : on ne s’y attend pas. Il pleut, **mais** nous sortons.', '**parce que** : c’est la raison. Pourquoi ? **Parce que**…']), sec('Entoure « mais » ou « parce que ».', () => pick2(R.maispq, ['mais', 'parce que'], v % 2 ? [3, 3] : [2, 4], 'b')), sec('Pourquoi ? Finis les phrases.', () => col(X.window(R.debuts, 2, v).map((s) => col([t(s, 18), lines(1, 11)], 3)), 6))].join('');
      const J = [0, 1].map((k) => R.joins.filter((x) => (x[2] === 'mais' ? 1 : 0) === k)), l = dealKinds(J, v % 2 ? [2, 1] : [1, 2], v, 'j').map((x) => x[0]);
      return [rule('**mais** ou **parce que** ? Je choisis d’après le sens. Devant une voyelle : **parce qu’**il.'), sec('Relie les deux phrases en une seule.', () => task(X.mix(rng, l, (x) => x[2]).map((x) => ({ a: `${x[0]} ${x[1]}`, k: x[3] })), { calc: 'relie', i: 12 })), sec('Finis les phrases.', () => col([nth(R.debuts, v + 2), nth(R.debuts2, v)].map((s) => col([t(s, 18), lines(1, 12)], 3)), 6)), sec('Écris une phrase avec « et », « mais » ou « parce que ».', () => lines(1, 12))].join('');
    },
  },
  /* ================================================================ G3-261 */
  'G3-261': {
    mode: 'passepresent', title: 'passé, présent ou futur',
    aim: 'Le verbe et les mots comme « hier », « maintenant », « demain » disent quand cela se passe : avant, en ce moment ou plus tard.',
    hint: { 1: 'Entourer le mot qui dit quand, puis montrer sur la ligne du temps.', 2: 'Sans mot du temps, seul le verbe répond : « nous dansons », « nous danserons », « nous dansions ».', 3: 'Raconter d’abord à voix haute les trois moments, puis écrire.' },
    fn({ level, v }, rng, B) {
      const Q = B.TEMPS, L = ['passé', 'présent', 'futur'], by = (l) => [0, 1, 2].map((k) => l.filter((x) => x[1] === k).map((x) => x[0])), o = { calc: 'temps', gap: 5, cfs: 15, cpad: 9, fs: 17 };
      if (level === 1) return [rule(['**passé** : c’est fini. **présent** : c’est maintenant. **futur** : ce n’est pas encore arrivé.', 'Un petit mot aide : **hier**, **en ce moment**, **demain**.']), sec('Quand cela se passe-t-il ? Entoure.', () => lab(rng, dealKinds(by(Q.avec), [2, 2, 2], v, 'a'), L, o)), sec('Finis les phrases.', () => col([X.begin('Hier, j’ai', 90, 1, 11), X.begin('En ce moment, je', 146, 1, 11), X.begin('Demain, je vais', 134, 1, 11)], 5))].join('');
      if (level === 2) return [rule(['Pas de petit mot ? Le **verbe** répond.', 'nous dans**ions** (passé), nous dans**ons** (présent), nous danser**ons** (futur)']), sec('Regarde le verbe : passé, présent ou futur ? Entoure.', () => lab(rng, dealKinds(by(Q.sans), [[2, 1, 2], [1, 2, 2], [2, 2, 1]][v % 3], v, 's'), L, o)), sec('Quel mot du temps va avec le verbe ? Entoure.', () => choose(rng, deal(Q.mots, 4, v, 'm').map((x) => ({ q: x[0], r: x[1], w: x[2] })), { calc: 'mot du temps', cfs: 16, ch: 30, gap: 5 }))].join('');
      const [ti, s] = nth(Q.histoire, v), mel = nth([[1, 2, 0], [2, 0, 1], [1, 0, 2], [0, 2, 1], [2, 1, 0]], v + Math.floor(v / 5)).map((k) => [s[k], k]);
      return [sec(`« ${ti} » : numérote les phrases, du passé au futur.`, () => col(mel.map(([x, k], i) => card(`${num(i)}<span style="flex:1;display:flex">${t(x, 18)}</span>${X.ans(String(k + 1), { w: 40, h: 34, calc: 'ordre:' + x })}`)), 6)), sec('Passé, présent ou futur ? Entoure.', () => lab(rng, dealKinds(by(Q.sans), [1, 1, 1], v + 3, 's'), L, o)), sec('Une chose, trois moments. Écris ta petite histoire.', () => col([X.begin('Avant,', 104, 2, 10), X.begin('Maintenant,', 104, 2, 10), X.begin('Bientôt,', 104, 2, 10)], 6))].join('');
    },
  },
  /* ================================================================ G2-728 */
  'G2-728': {
    mode: 'raconter', title: 'je raconte hier, je raconte demain',
    aim: 'Raconter à l’oral ce qui est arrivé hier (passé composé) et ce qui va arriver demain (futur proche). Un petit plan aide à ne rien oublier : qui, où, quoi, comment j’étais.',
    hint: { 1: 'Faire redire la phrase entière à voix haute avec le bon verbe.', 2: 'Le plan contient des mots, pas des phrases. L’enfant raconte ensuite sans lire.', 3: 'Chacun raconte ce qu’il veut : on peut aussi inventer un « hier » ou parler d’un personnage.' },
    fn({ level, v }, rng, B) {
      const R = B.RACONTE, [m, k] = nth(R.modele, v + level - 1), hier = R.choix.filter((x) => /^Hier/.test(x[0])), dem = R.choix.filter((x) => /^Demain/.test(x[0]));
      const plan = (keyed, h = 1) => col(R.plan.map((s, i) => (keyed ? written(k[i], X.begin(s, 140, h, 11), 'plan:' + s + m) : X.begin(s, 140, h, 11))), 5);
      if (level === 1) return [rule(['**Hier** : c’est fini. **J’ai joué**, **j’ai mangé**.', '**Demain** : ce n’est pas encore arrivé. Je **vais jouer**, je **vais manger**.']), sec('Entoure ce que l’on dit.', () => choose(rng, X.mix(rng, [...deal(hier, 3, v, 'h').map((x) => [x, 0]), ...deal(dem, 3, v, 'd').map((x) => [x, 1])]).map(([x]) => ({ q: x[0], r: x[1], w: x[2] })), { calc: 'moment', beside: true, cfs: 15, cpad: 9 })), sec('Dessine ce que tu as fait hier et ce que tu vas faire demain.', () => row([`<div data-lc-open="1">${X.K.drawBox(330, 130, 'hier')}</div>`, `<div data-lc-open="1">${X.K.drawBox(330, 130, 'demain')}</div>`], 14)), sec('Raconte tes dessins à ton voisin. Coche.', () => boxes(['J’ai dit « hier, j’ai… ».', 'J’ai dit « demain, je vais… ».']))].join('');
      if (level === 2) return [sec('Lis le récit. Complète le plan avec quelques mots.', () => col([text(`${k[0].split(' ')[0]} raconte :`, [m], { fs: 18 }), plan(true)], 8)), sec('Et toi ? Prépare ton récit : hier.', () => plan(false)), sec('Raconte sans lire. Ton camarade coche.', () => boxes(['qui', 'où', 'quoi', 'comment il ou elle était']))].join('');
      return [rule(['**Hier, j’ai…** puis **demain, je vais…** : je prépare deux récits et je les raconte.', `Une idée, si tu veux : ${X.say(nth(['un jeu dehors', 'un bon repas', 'un trajet', 'un livre ou un film', 'une bêtise ou une surprise'], v))}.`]), sec('Mon plan : hier', () => plan(false)), sec('Mon plan : demain', () => col(['Qui ?', 'Où ?', 'Quoi ?'].map((s) => X.begin(s, 140, 1, 11)), 5)), sec('Raconte. Ton camarade écoute et coche.', () => boxes(['Je sais quand cela se passe.', 'Il y a « d’abord » et « puis ».', 'On parle assez fort.', 'Je peux poser une question.']))].join('');
    },
  },
  /* ================================================================ G3-442 */
  'G3-442': {
    mode: 'general', title: 'du général au précis',
    aim: 'Fruit, pomme, reinette : un mot général contient beaucoup de choses, un mot précis en montre une seule. Choisir le mot précis, c’est mieux se faire comprendre.',
    hint: { 1: 'Vérifier avec « est un » : « une pomme est un fruit », mais « un fruit est une pomme » ne va pas toujours.', 2: 'Le mot général sert à définir : « La sandale est une chaussure qui… »', 3: 'Relire la phrase : que voit-on dans sa tête avec « un animal » ? Et avec « un hamster » ?' },
    fn({ level, v }, rng, B) {
      const mm = (n, s) => col(deal(B.CHAINES, n, v, s).map((c, i) => { const sh = X.unpat(rng, c.slice(), (w) => w === c[0]), z = sh.join() === c.join() ? sh.slice().reverse() : sh; const nn = num(i); return written(c.join(' → '), col([row([nn, t(z.join(' · '), 18)], 9), lines(1, 11, { margin: 24 })], 3), 'chaîne:' + c.join()); }), 6);
      const g = deal(B.GROUPES, 4, v, 'g' + level);
      if (level === 1) return [rule('**un légume** → **un chou** → **un chou-fleur** : du mot général au mot précis.'), sec('Trouve l’intrus et entoure-le.', () => col(g.map(([n, l, o], i) => { const k = num(i), p = X.place(rng, o, l, (v + i * 3) % 4); return card(k + X.pick(p.opts, p.right, { fs: 17, h: 32, pad: 10, gap: 7, calc: 'intrus:' + n })); }), 6)), sec('Quel mot général les réunit tous ? Entoure.', () => choose(rng, deal(B.GROUPES, 7, v, 'g1').slice(4, 7).map(([n, l], i, all) => ({ q: l.join(', '), r: n, w: [all[(i + 1) % 3][0]] })), { calc: 'groupe', cfs: 16 })), sec('Écris trois mots précis pour « les animaux ».', () => lines(1, 12))].join('');
      if (level === 2) return [rule('Je range du plus **général** au plus **précis** : un lieu, une ville, Paris.'), sec('Écris les trois mots dans l’ordre, du général au précis.', () => mm(3, 'c')), sec('Écris le mot général.', () => col(g.slice(0, 3).map(([n, l], i) => { const k = num(i); return written(n, row([k, `<div style="width:300px">${t(l.join(', '), 17)}</div>`, lines(1, 10, { w: W - 333, margin: 12 })], 9), 'général:' + n); }), 6)), sec('Complète : « Un sapin est un arbre qui… »', () => { note('Exercice 3, par exemple : qui a des aiguilles, qui reste vert en hiver.'); return lines(1, 12); })].join('');
      const P = deal(B.PRECISE, 3, v, 'p');
      return [rule('Avec un mot précis, on imagine mieux : un animal dort → **un hamster** dort.'), sec('Quel mot précis remplace le mot souligné ? Entoure.', () => col(P.map((x, i) => { const s = x[0].replace(/\*\*/g, ''), n = num(i), p = X.place(rng, x[1], x[2], (v + i * 2) % 3), hw = /\*\*(.+?)\*\*/.exec(x[0])[1]; return card(n + col([t(s, 18, { html: esc(s).replace(esc(hw), `<span style="text-decoration:underline;text-decoration-color:${T.teal};text-decoration-thickness:3px;text-underline-offset:4px">${esc(hw)}</span>`) }), X.pick(p.opts, p.right, { fs: 16, h: 32, calc: 'précis:' + s })], 5)); }), 6)), sec('Écris les mots du général au précis.', () => mm(2, 'd')), sec('Écris une phrase avec un mot très précis.', () => lines(2, 12))].join('');
    },
  },
  /* ================================================================ G3-970 */
  'G3-970': {
    mode: 'figure', title: 'le sens figuré',
    aim: 'Certaines expressions ne disent pas ce que l’on voit : personne ne donne vraiment sa langue à un chat. L’enfant cherche le sens dans la situation.',
    hint: { 1: 'Mimer le sens propre (c’est drôle), puis demander : « Et dans l’histoire, que veut-on dire ? »', 2: 'Chaque famille a ses expressions, dans toutes les langues : les partager est une vraie richesse.', 3: 'Une bonne situation montre le sens sans le dire. La faire jouer devant la classe.' },
    fn({ level, v }, rng, B) {
      const F = deal(B.FIGURE, 5, v, 'f' + level), sens = (l) => col(l.map((x, i) => { const n = num(i), p = X.place(rng, x[2], x[3], (v + i * 2) % 3); return card(n + col([X.p(x[1], W - 62, 18, { lh: 25 }), X.pick(p.opts, p.right, { vertical: true, fs: 16, h: 30, gap: 4, calc: 'sens:' + x[0] })], 5)); }), 6);
      if (level === 1) return [rule('**Sens propre** : ce que les mots disent vraiment. **Sens figuré** : ce que l’on veut dire.'), sec('Que veut dire l’expression ? Entoure.', () => sens(F.slice(0, 2))), sec('Dessine l’expression au sens propre : c’est drôle !', () => col([t(`« ${F[2][0]} »`, 18), X.draw('', 185)], 5))].join('');
      if (level === 2) return [rule('Je cherche le sens dans la **situation** : que se passe-t-il ?'), sec('Que veut dire l’expression ? Entoure.', () => sens(F.slice(0, 2))), sec('Quelle expression a ce sens ? Entoure.', () => col(F.slice(2, 3).map((x, i) => { const n = num(i), w = [F[4][0], F[3][0]], p = X.place(rng, x[0], w, v % 3); return card(n + col([t(X.up(x[2]), 18), X.pick(p.opts, p.right, { vertical: true, fs: 16, h: 30, gap: 4, calc: 'expression:' + x[2] })], 5)); }), 6)), sec('Quelle expression connais-tu dans ta famille ? Écris-la.', () => lines(1, 11))].join('');
      return [rule('J’explique une expression avec **mes mots**, puis je l’emploie dans une situation.'), sec('Explique ces expressions.', () => task(F.slice(0, 3).map((x) => ({ a: `« ${x[0]} »`, k: x[2] })), { calc: 'explique', i: 12 })), sec(`Écris une petite situation avec « ${F[3][0]} ».`, () => { note(`Exercice 2${NB}: « ${F[3][0]} » veut dire « ${F[3][2]} ». Exemple${NB}: ${F[3][1]}`); return lines(3, 12); }), sec('Dessine une expression au sens propre.', () => X.draw('', 104))].join('');
    },
  },
  /* ================================================================ G3-772 */
  'G3-772': {
    mode: 'dictionnaire', title: 'chercher un mot dans le dictionnaire',
    aim: 'Trouver un mot vite, c’est connaître l’ordre alphabétique (première, deuxième, troisième lettre) et lire les mots repères en haut de la page. Un article donne la nature et les sens du mot.',
    hint: { 1: 'Laisser l’alphabet au tableau. Chercher d’abord si le mot est au début, au milieu ou à la fin.', 2: 'Quand la première lettre est la même, on regarde la deuxième. Faire cacher la première avec un doigt.', 3: 'Essayer chaque sens dans la phrase : un seul convient.' },
    fn({ level, v }, rng, B) {
      const D = B.DICO, ord = (l, s) => col(l.map((ws, i) => { let sh = rng.shuffle(ws.slice()); for (let k = 0; k < 20 && (sh.join() === ws.join() || sh.slice().reverse().join() === ws.join()); k++) sh = rng.shuffle(ws.slice()); const n = num(i); return card(`${n}<div style="flex:1;display:flex;justify-content:space-between">${sh.map((w) => `<div style="display:flex;align-items:center;gap:6px;width:146px">${X.ans(String(ws.indexOf(w) + 1), { w: 34, h: 32, calc: `${s}:${ws.join()}:${w}`, keyText: `${w} ${ws.indexOf(w) + 1}` })}${t(w, 18)}</div>`).join('')}</div>`, { pad: '5px 10px' }); }), 6);
      const abc = () => card(`<span class="fr-t" data-dk-box data-fr-read="1" style="font-size:19px;line-height:24px;letter-spacing:4.5px">abcdefghijklmnopqrstuvwxyz</span>`, { style: 'justify-content:center;' });
      if (level === 1) return [abc(), sec('Numérote les mots de 1 à 4 dans l’ordre alphabétique.', () => ord(deal(D.l1, 4, v, 'o'), 'ordre')), sec('Quelle lettre vient juste après ? Écris-la.', () => { const A = 'abcdefghijklmnopqrstuvwxyz'; return row([3, 8, 13, 19].map((k, i) => { const c = A[(k + v * 2) % 24], d = A[A.indexOf(c) + 1]; return card(num(i) + gaps(`${c} → [${d}]`, { w: 40, calc: 'après', fs: 20 }), { w: 158, pad: '5px 10px' }); }), 14); }), sec('Où est le mot dans le dictionnaire ? Entoure.', () => lab(rng, dealKinds([['arbre', 'balai', 'cadeau', 'botte'], ['lune', 'maison', 'neige', 'loup'], ['vélo', 'zèbre', 'tigre', 'souris']], [1, 1, 1], v, 'z'), ['au début', 'au milieu', 'à la fin'], { calc: 'place', gap: 5, cfs: 15 })), sec('Cherche un de ces mots dans ton dictionnaire. Écris la page.', () => row([t('page', 18), blank(74, 34)], 9))].join('');
      if (level === 2) { const [a, b, inn, out] = nth(D.reperes, v), l = X.unpat(rng, [...inn.map((w) => [w, 1]), ...out.map((w) => [w, 0])], (x) => x[1]); return [abc(), sec('La première lettre est la même. Regarde la deuxième et numérote.', () => ord(deal(D.l2, 4, v, 'o'), 'ordre')), sec(`En haut de la page : « ${a} » et « ${b} ». Entoure les mots de cette page.`, () => X.circle(l.map((x) => x[0]), inn, { fs: 18, calc: `repères:${a}|${b}`, minW: 84 })), sec('Où ranges-tu ton prénom ? Écris le mot d’avant et le mot d’après.', () => col([X.begin('avant :', 74, 1, 12), X.begin('après :', 74, 1, 12)], 6))].join(''); }
      const E = nth(D.articles, v); X.page().printed.push(...E.s, E.w);
      const art = X.cream(`<div class="fr-p" data-dk-box data-fr-read="1" style="width:${W - 32}px;font-size:18px;line-height:27px"><span style="font-weight:900;color:${T.teal}">${esc(E.w)}</span> (${esc(E.n)})${E.s.map((s, i) => `<br><span style="font-weight:900">${i + 1}.</span> ${esc(s)}`).join('')}</div>`, { pad: '8px 14px' });
      return [sec('Regarde la troisième lettre et numérote.', () => ord(deal(D.l3, 2, v, 'o'), 'ordre')), sec('Lis l’article du dictionnaire.', () => art), sec('Quel sens du mot ? Écris le numéro.', () => col(X.mix(rng, E.x.map((x) => [x[0], x[1]])).map(([s, k], i) => card(`${num(i)}<span style="flex:1;display:flex">${t(s, 18)}</span>${X.ans(String(k), { w: 42, h: 32, calc: 'sens:' + s })}`, { pad: '5px 12px' })), 5)), (([w, d]) => sec(`Cherche « ${X.say(w)} » dans ton dictionnaire. Écris la définition.`, () => { note(`Exercice 4, par exemple${NB}: ${w}${NB}: ${d}.`); return lines(3, 11); }))(nth(D.cherche, v))].join('');
    },
  },
};

module.exports = { PAGES };
