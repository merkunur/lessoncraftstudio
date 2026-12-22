/**
 * _fr-lit-2-lire.js — the French CE1 pages on reading of Batch fr-lit-2 (Daily Teaching System, 2026-12-22) whose task exists in
 * another language: predicting, inferring, proving, tales, poems, documentaries, fluency. Every page is a function (o, rng, B),
 * B = the bank of texts (data/literacy/fr-lit-2-textes.js + fr-lit-2-mots.js). at(list, v, level): the three levels of one copy
 * take three different texts.
 */
'use strict';
const X = require('../fr-lit-2-kit.js');
const { W, T, sec, rule, deal, dealKinds, nth, choose, gaps, written, lines, boxes, col, row, grid, card, t, num, text, note, readAloud, esc, NB } = X;

const at = (list, v, level) => nth(list, v + 2 * (level - 1));
/** the chip labels at the end of a row; a long sentence wraps beside them */
function lab(rng, rows, LAB, o = {}) {
  const cfs = o.cfs || 16, pad = o.cpad || 11, chips = LAB.reduce((s, x) => s + Math.max(o.cw || 44, x.length * cfs * 0.57 + 2 * pad + 4) + 7, 0), room = Math.floor(W - 26 - 23 - chips - 14), fs = o.fs || 18;
  return X.labels(rng, rows, LAB, { ...o, wrap: rows.some((r) => r[0].length * fs * 0.52 > room - (r[2] ? 52 : 0)) ? room : undefined });
}
/** an empty box for the child's own number, tick or letter */
const blank = (w = 60, h = 34) => `<div data-lc-open="1" style="display:inline-flex;flex-shrink:0"><div class="fr-ans" data-dk-box data-fr-box="1" style="width:${w}px;height:${h}px"></div></div>`;
/** two or three whole sentences to choose from, one under the other */
const whole = (rng, rows, o = {}) => col(rows.map(([r, w], i) => { const n = num(i), list = [].concat(w), p = X.place(rng, r, list, (X.page().v + X.page().sec + i * (1 + X.key(rows[0][0]) % 2)) % (list.length + 1)); return card(n + X.pick(p.opts, p.right, { vertical: true, fs: o.fs || 17, h: 32, gap: 5, pad: 12, calc: `${o.calc || 'phrase'}:${r}` })); }), 6);
const small = (s) => `<span class="fr-t" data-dk-box data-fr-read="1" style="font-size:16px;line-height:21px;color:${T.teal}">${esc(X.typo1(s))}</span>`;
const paras = (d, fs = 18, o = {}) => text(d.t, d.p || d.s, { fs, ...o });

/** G2-889: the copies about Cendrillon (the others: le Petit Chaperon rouge) */
const cendrillon = (level, v) => level === 2 || (level === 3 && v % 2 === 0);

const PAGES = {
  /* ================================================================ G2-711 */
  'G2-711': {
    mode: 'devine', title: 'je devine, je lis, je vérifie',
    aim: 'Avant de lire la suite, l’enfant fait une hypothèse avec les indices du texte. Puis il lit et vérifie. Une hypothèse qui s’appuie sur le texte est bonne, même si l’histoire continue autrement.',
    hint: { 1: 'Faire cacher la suite avec une feuille avant de lire. Demander : « Qu’est-ce qui te fait penser cela ? »', 2: 'L’enfant écrit son idée avant de découvrir la partie suivante. Ne pas corriger l’hypothèse : le texte s’en charge.', 3: 'L’important est le « parce que » : l’enfant cite un mot ou une phrase de l’histoire.' },
    fn({ level, v }, rng, B) {
      const D = at(B.DEVINE, v, level), fs = level === 3 ? 17 : 18, part = (i) => text(i ? '' : D.t, [D.p[i]], { fs });
      const e1 = level === 3 ? 2 : 1; note(`Exercice ${e1}${NB}: indice${NB}: ${D.ind[0]}. Exercice ${e1 + 1}${NB}: indice${NB}: ${D.ind[1]}.`);
      const end = () => boxes(['oui, tout', 'oui, un peu', 'non, quelle surprise !']);
      if (level === 1) return [rule('Prends une feuille et **cache la suite** du texte. Lis, devine, puis découvre.'), part(0), sec('Devine : que va-t-il se passer ? Coche ton idée.', () => boxes([...rng.shuffle(D.d[0].map((x) => X.up(x) + '.')), 'J’ai une autre idée.'])), part(1), sec('Devine encore. Coche ton idée.', () => boxes([...rng.shuffle(D.d[1].map((x) => X.up(x) + '.')), 'J’ai une autre idée.'])), part(2), sec('Vérifie avec le texte. Entoure.', () => choose(rng, [{ q: D.q[0], r: D.q[1], w: D.q[2] }], { calc: 'histoire' })), sec('Avais-tu deviné ?', end)].join('');
      if (level === 2) return [rule('**Cache la suite** avec une feuille. Écris ton idée, puis découvre la suite.'), part(0), sec('Que va-t-il se passer ? « Je pense que… »', () => lines(1, 12)), part(1), sec('Et maintenant ? « Je pense que… »', () => lines(1, 12)), part(2), sec('Avais-tu deviné ?', end)].join('');
      return [sec('Cache la suite avec une feuille. Lis le début.', () => part(0)), sec('« Je pense que… parce que… » Donne un indice du texte.', () => lines(2, 11)), part(1), sec('Et maintenant ? « Je pense que… parce que… »', () => lines(2, 11)), part(2), sec('Avais-tu deviné ?', end)].join('');
    },
  },
  /* ================================================================ G2-714 */
  'G2-714': {
    mode: 'deviner', title: 'c’est écrit ou c’est à deviner',
    aim: 'Pour certaines questions, la réponse est écrite dans le texte. Pour d’autres, il faut réunir des indices et réfléchir : c’est l’inférence. L’enfant apprend à faire la différence.',
    hint: { 1: 'Pour chaque question, chercher d’abord les mots dans le texte. Les trouve-t-on ? Alors c’est écrit.', 2: 'Quand la réponse est à deviner, demander les indices : il en faut souvent deux.', 3: 'Faire échanger les questions entre deux élèves : l’autre dit si la réponse est écrite ou à deviner.' },
    fn({ level, v }, rng, B) {
      const D = at(B.QUEST, v, level), W1 = D.q.filter((q) => !q[2]), G = D.q.filter((q) => q[2]), L = ['c’est écrit', 'à deviner'], T1 = text(D.t, [D.s.join(' ')], { fs: 18 });
      note('Indices : ' + G.map((q) => `${q[0]} ${q[4]}`).join(' · ') + '.');
      const q = (x) => ({ q: x[0], r: x[1], w: x[3] });
      if (level === 1) return [rule(['**C’est écrit** : je peux montrer la réponse dans le texte.', '**À deviner** : je réfléchis avec les indices du texte.']), T1, sec('La réponse est-elle écrite ou à deviner ? Entoure.', () => lab(rng, [[W1[0][0], 0], [W1[1][0], 0], [G[0][0], 1], [G[1][0], 1]], L, { calc: 'question', gap: 5, cfs: 15 })), sec('Réponds aux questions. Entoure.', () => choose(rng, [q(W1[2]), q(G[2])], { calc: 'réponse' }))].join('');
      if (level === 2) return [rule('Je lis la question. Est-ce que je peux **montrer** la réponse dans le texte ?'), T1, sec('La réponse est-elle écrite ou à deviner ? Entoure.', () => lab(rng, [[W1[0][0], 0], [G[0][0], 1], [W1[2][0], 0]], L, { calc: 'question', gap: 5, cfs: 15 })), sec('Devine avec les indices du texte. Entoure.', () => choose(rng, G.map(q), { calc: 'réponse' }))].join('');
      return [T1, sec('Réponds, puis écris l’indice du texte qui t’aide.', () => col(G.slice(0, 2).map((x, i) => col([row([num(i), t(x[0], 18)], 9), written(`${x[1]} (${x[4]})`, col([X.begin('Réponse :', 96, 1, 10), X.begin('Indice :', 96, 1, 10)], 3), 'réponse:' + x[0])], 4)), 8)), sec('Écris une question dont la réponse est écrite dans le texte.', () => lines(1, 12)), sec('Écris une question dont la réponse est à deviner.', () => lines(1, 12))].join('');
    },
  },
  /* ================================================================ G3-465 */
  'G3-465': {
    mode: 'prouve', title: 'vrai, faux, on ne sait pas',
    aim: 'L’enfant lit un petit documentaire et vérifie chaque phrase : le texte dit la même chose, il dit le contraire, ou il n’en parle pas. La preuve est une ligne du texte.',
    hint: { 1: 'Faire relire la ligne à voix haute avant de répondre : c’est le texte qui décide, pas ce que l’on sait déjà.', 2: '« On ne sait pas » veut dire : le texte n’en parle pas. La phrase peut être vraie, mais on ne peut pas la prouver ici.', 3: 'Pour la phrase « on ne sait pas », l’enfant peut proposer où chercher : un livre, le dictionnaire, un adulte.' },
    fn({ level, v }, rng, B) {
      const D = at(B.PROUVE, v, level), ok = X.window(D.x.filter((x) => x[1] === 1), 3, v), no = D.x.filter((x) => x[1] === 0), un = D.x.filter((x) => x[1] === 2);
      const T1 = text(D.t, D.s, { fs: 18, num: true, pic: D.pic || null, ps: 96 }), L = ['vrai', 'faux', '?'], K = [1, 0, 2], r = (x) => [x[0], K[x[1]]], key = (s, k) => ['vrai', 'faux', 'on ne sait pas'][k];
      if (level === 1) return [rule('Je lis la phrase, puis je cherche **la ligne** du texte qui en parle.'), T1, sec('Vrai ou faux ? Entoure.', () => lab(rng, [...ok.slice(0, 2 + v % 2), ...no.slice(0, 2 - v % 2 + (v % 2 ? 0 : 0))].slice(0, 4).map(r), L.slice(0, 2), { calc: 'preuve', gap: 5 })), sec('Entoure la bonne réponse.', () => choose(rng, [{ q: D.c[0], r: D.c[1], w: D.c[2] }], { cfs: 15, cpad: 9, calc: 'pourquoi' })), sec('Copie la ligne qui prouve ta réponse.', () => written(`ligne ${D.c[3]}`, lines(1, 11), 'ligne:' + D.c[0]))].join('');
      if (level === 2) return [rule('Entoure « **?** » quand le texte n’en parle pas : on ne sait pas.'), T1, sec('Vrai, faux ou « ? » : entoure.', () => lab(rng, [...ok.slice(0, 2), ...no.slice(0, 1 + v % 2), ...un.slice(0, 2 - v % 2)].map(r), L, { calc: 'preuve', gap: 5, keyText: key })), sec('Écris le numéro de la ligne qui prouve.', () => col([...ok.slice(1, 3), no[0]].map((x, i) => card(`${num(i)}<span style="flex:1;display:flex">${t(x[0], 18)}</span>${small('ligne')}${X.ans(String(x[2]), { w: 44, h: 32, calc: 'ligne:' + x[0] })}`, { pad: '5px 12px' })), 5))].join('');
      return [T1, sec('Vrai, faux ou « ? » (on ne sait pas) : entoure.', () => lab(rng, [ok[0], no[0], ...un.slice(0, 2)].map(r), L, { calc: 'preuve', gap: 5, keyText: key })), sec('Cette phrase est fausse. Écris la phrase juste.', () => { const x = no[1] || no[0]; return written(`${D.s[x[2] - 1]} (ligne ${x[2]})`, col([row([num(0), t(x[0], 18)], 9), lines(1, 12)], 4), 'corrige:' + x[0]); }), sec('Écris une phrase fausse et une phrase « on ne sait pas ».', () => col([X.begin('faux', 60, 1, 11), X.begin('?', 60, 1, 11)], 5))].join('');
    },
  },
  /* ================================================================ G2-712 */
  'G2-712': {
    mode: 'motdifficile', title: 'j’enquête sur un mot difficile',
    aim: 'Un mot inconnu n’arrête pas la lecture : l’enfant cherche un mot connu à l’intérieur (la famille) et relit la phrase entière (le contexte), puis il vérifie dans le dictionnaire.',
    hint: { 1: 'Faire entourer dans la phrase ce qui aide, avant de choisir le sens.', 2: 'Le mot de la famille donne une piste ; la phrase dit si la piste est bonne.', 3: 'Accepter toute définition qui convient à la phrase. Comparer ensuite avec le dictionnaire.' },
    fn({ level, v }, rng, B) {
      const fam = deal(B.MOTS.filter((x) => !x.h), 2, v, 'f' + level), ctx = deal(B.MOTS.filter((x) => x.h), 2, v, 'c' + level), html = (m) => (s) => esc(s).replace(esc(m), `<span style="text-decoration:underline;text-decoration-color:${T.teal};text-decoration-thickness:3px;text-underline-offset:4px">${esc(m)}</span>`);
      const phrase = (m) => X.p(m.s, W - 62, 18, { html: html(m.w.replace(/^une? /, ''))(m.s), lh: 25 });
      note('Ce qui aide : ' + (level === 1 ? [fam[0], ctx[0], fam[1]] : level === 2 ? [...fam, ...ctx] : [fam[0], ...ctx]).map((m) => `${m.w}${NB}: ${m.h ? '« ' + m.k + ' »' : 'le mot « ' + m.k + ' »'}`).join(' · ') + '.');
      const sens = (l) => col(l.map((m, i) => { const n = num(i), p = X.place(rng, m.r, m.x, (v + i * 2 + level) % 3); return card(n + col([phrase(m), X.pick(p.opts, p.right, { vertical: true, fs: 16, h: 30, gap: 4, pad: 12, calc: 'sens:' + m.w })], 5)); }), 6);
      if (level === 1) return [rule(['Je cherche **un mot que je connais** dans le mot difficile.', 'Je relis **toute la phrase** : elle aide à comprendre.']), sec('Que veut dire le mot souligné ? Entoure.', () => sens([fam[0], ctx[0], fam[1]])), sec('Vérifie dans le dictionnaire. Copie un mot nouveau.', () => lines(1, 12))].join('');
      if (level === 2) return [rule('Un mot de la même **famille** ou la **suite** de la phrase : qu’est-ce qui aide ?'), sec('Quel mot de la même famille t’aide ? Entoure.', () => choose(rng, fam.map((m) => ({ q: m.w, r: m.k, w: m.kx })), { beside: true, calc: 'famille' })), sec('Que veut dire le mot souligné ? Entoure.', () => sens(ctx)), sec('Explique ce mot à un camarade. Écris ton explication.', () => { const m = fam[v % 2]; return written(m.r, col([card(phrase(m)), lines(1, 12)], 6), 'explique:' + m.w); })].join('');
      return [rule('Je n’ai pas compris un mot ? Je cherche sa **famille**, je relis la phrase, puis je vérifie.'), sec('Explique les mots soulignés avec tes mots.', () => col([fam[0], ctx[0], ctx[1]].map((m, i) => { const n = num(i); return written(m.r, col([row([n, phrase(m)], 9), lines(1, 11, { margin: 24 })], 4), 'explique:' + m.w); }), 8)), sec('Écris une phrase avec un de ces mots.', () => lines(2, 11)), sec('Vérifie dans le dictionnaire. Coche.', () => boxes(['J’ai trouvé le mot.', 'Mon explication est juste.', 'J’ai changé mon explication.']))].join('');
    },
  },
  /* ================================================================ G2-734 */
  'G2-734': {
    mode: 'portrait', title: 'le portrait d’un personnage',
    aim: 'Un portrait dit deux choses : le physique (ce que l’on voit) et le caractère (comment est la personne). Le caractère se montre par ce que le personnage fait.',
    hint: { 1: '« Est-ce que je peux le dessiner ? » Oui : c’est le physique. Non : c’est le caractère.', 2: 'Demander la preuve : « Qu’est-ce qu’il fait pour que tu dises cela ? »', 3: 'Le portrait est écrit au présent. Un personnage inventé convient mieux qu’un camarade de la classe.' },
    fn({ level, v }, rng, B) {
      const D = at(B.PORTRAITS, v, level), T1 = text(D.t, D.s, { fs: 17, num: level < 3 });
      if (level === 1) return [rule(['**Le physique** : ce que je vois et que je peux dessiner.', '**Le caractère** : comment est la personne. Ses actions le montrent.']), T1, sec('Est-ce le physique ou le caractère ? Entoure.', () => lab(rng, [...D.ph.map((x) => [x, 0]), ...D.ca.map((x) => [x[0], 1])], ['physique', 'caractère'], { calc: 'portrait', gap: 5 })), sec('Relis la première partie du portrait et dessine le visage.', () => X.draw('', 118))].join('');
      if (level === 2) return [rule('Le texte ne dit pas toujours le caractère : je le trouve dans les **actions**.'), T1, sec('Entoure ce que le texte dit du physique.', () => X.circle(rng.shuffle([...D.ph, ...D.phx]), D.ph, { fs: 17, calc: 'physique' })), sec('Quel mot dit son caractère ? Lis la ligne et entoure.', () => choose(rng, D.ca.map((c, i) => ({ q: `Ligne ${c[1]} : ${D.t.split(',')[0]} est ___.`, r: c[0], w: [D.cax[0], D.cax[1]], c: D.t + c[0] })), { beside: false, calc: 'caractère' })), sec(`Quelle autre bonne action peut faire ${D.t.split(',')[0]} ? Écris-la.`, () => lines(2, 11))].join('');
      return [sec('Lis ce portrait. Souligne ce qui montre le caractère.', () => written(D.ca.map((c) => `${c[0]}${NB}: phrase ${c[1]}`).join(', '), T1, 'souligne')), sec('Prépare le portrait de ton personnage.', () => col([X.begin('Son prénom', 150, 1, 10), X.begin('Son physique', 150, 1, 10), X.begin('Son caractère', 150, 1, 10)], 4)), sec('Écris le portrait. Montre le caractère par une action.', () => lines(5, 11))].join('');
    },
  },
  /* ================================================================ G2-887 */
  'G2-887': {
    mode: 'histoiredocu', title: 'histoire ou documentaire',
    aim: 'Une histoire raconte une aventure inventée. Un documentaire donne des informations vraies que l’on peut vérifier. Les deux peuvent parler du même animal.',
    hint: { 1: 'Demander : « Est-ce qu’un vrai hérisson peut faire cela ? » Les indices sont dans les actions.', 2: 'Faire justifier avec un mot du texte, pas avec le goût (« c’est plus drôle »).', 3: 'La question pour le documentaire doit pouvoir être vérifiée dans un livre.' },
    fn({ level, v }, rng, B) {
      const D = at(B.DEUX, v, level), flip = (v + level) % 2, A = flip ? D.d : D.h, Z = flip ? D.h : D.d, kA = flip ? 1 : 0, L = ['une histoire', 'un documentaire'];
      const two = [text('Texte A', [A], { fs: 17 }), text('Texte B', [Z], { fs: 17 })].join('');
      if (level === 1) return [rule('Une **histoire** est inventée. Un **documentaire** donne des informations vraies.'), two, sec('Entoure la bonne réponse.', () => col([['Le texte A est', kA], ['Le texte B est', 1 - kA]].map(([s, k], i) => { const n = num(i); return card(`${n}<span style="flex:1;display:flex">${t(s, 18)}</span>${X.pick(L, k, { fs: 16, h: 32, pad: 11, calc: 'genre:' + s })}`); }), 5)), sec('Où trouve-t-on cela ? Entoure.', () => lab(rng, dealKinds([B.INDICES.slice(0, 4).map((x) => x[0]), B.INDICES.slice(4).map((x) => x[0])], [2, 2], v, 'i'), ['histoire', 'documentaire'], { calc: 'indice', gap: 5, cfs: 15, fs: 17 }))].join('');
      if (level === 2) return [two, sec('De quel texte parle-t-on ? Entoure.', () => lab(rng, [[B.INDICES[2][0], kA], [B.INDICES[3][0], kA], [B.INDICES[4][0], 1 - kA], [B.INDICES[5][0], 1 - kA]].filter((x, i) => i !== v % 4), ['texte A', 'texte B'], { calc: 'texte', gap: 5 })), sec('Copie une phrase du texte qui est inventé.', () => written(`une phrase du texte ${flip ? 'B' : 'A'}`, lines(2, 11), 'copie')), sec('Comment sais-tu que l’autre texte est un documentaire ?', () => { note('Exercice 3 : il explique comment vit l’animal, les informations se vérifient, l’animal n’a pas de prénom et ne parle pas.'); return lines(2, 11); })].join('');
      return [two, sec('Lequel est un documentaire ? Entoure.', () => X.pick(['texte A', 'texte B'], 1 - kA, { fs: 17, h: 34, calc: 'documentaire' })), sec(`Invente la suite de l’histoire. Il arrive une surprise.`, () => lines(3, 11)), sec('Écris une question pour chercher dans un documentaire.', () => lines(1, 12)), sec('Relis. Coche.', () => boxes(['Ma suite est inventée.', 'On peut vérifier la réponse à ma question.']))].join('');
    },
  },
  /* ================================================================ G2-660 */
  'G2-660': {
    mode: 'titres', title: 'les titres et les images m’aident',
    aim: 'Dans un documentaire, on ne lit pas toujours tout : le titre, les sous-titres, l’image et sa légende disent où se trouve l’information.',
    hint: { 1: 'Avant de lire, faire dire à partir des titres : « De quoi va parler cette partie ? »', 2: 'Cacher le texte et ne laisser que les titres : dans quelle partie faut-il chercher ?', 3: 'Un bon titre dit l’idée de toute la partie en quelques mots.' },
    fn({ level, v }, rng, B) {
      const D = at(B.DOCU, v, level), parts = D.p.concat(level === 3 ? [['?', D.x[1]]] : []);
      parts.forEach((p) => X.page().printed.push(p[0], p[1])); X.page().printed.push(D.t, D.leg);
      const lh = [0, 23, 24, 22][level], body = parts.map((p, i) => `<div style="display:flex;gap:10px"><span class="fr-t" data-dk-box style="width:18px;font-size:17px;line-height:${lh}px;color:${T.teal}">${i + 1}</span><div style="flex:1"><div class="fr-t" data-dk-box data-fr-read="1" style="font-size:17px;line-height:${lh}px;color:${T.teal}">${p[0] === '?' ? '………………………' : esc(p[0])}</div><div class="fr-p" data-dk-box data-fr-read="1" style="font-size:17px;line-height:${lh}px">${esc(p[1])}</div></div></div>`).join('');
      const T1 = X.K.card(`<div style="flex:1;display:flex;flex-direction:column;gap:3px"><div class="fr-t" data-dk-box data-fr-read="1" style="font-size:21px;line-height:27px">${esc(D.t)}</div>${body}</div>${D.pic ? `<div style="width:132px;display:flex;flex-direction:column;align-items:center;gap:6px">${X.fig(D.pic, 104)}<div class="fr-p" data-dk-box data-fr-read="1" style="width:130px;font-size:15px;line-height:19px;text-align:center">${level === 3 ? '………………' : esc(D.leg)}</div></div>` : ''}`, W, 'auto', '', 'padding:9px 15px;display:flex;align-items:center;gap:12px;box-sizing:border-box;');
      const q = (x) => ({ q: x[0], r: x[1], w: x[2] }), Q = X.window(D.q, 3, v);
      if (level === 1) return [rule('Le **titre** de chaque partie dit de quoi elle parle. Je sais où chercher.'), T1, sec('Dans quelle partie cherches-tu ? Entoure le numéro.', () => col([1, 0, 2].map((k, i) => { const x = D.p[(k + v) % 3], n = num(i); return card(`${n}<span style="flex:1;display:flex">${t(`Je cherche : « ${x[0].toLowerCase()} ».`, 18)}</span>${X.pick(['1', '2', '3'], D.p.indexOf(x), { fs: 17, h: 32, calc: 'partie:' + x[0] })}`, { pad: '5px 12px' }); }), 5)), sec('Lis et entoure la bonne réponse.', () => choose(rng, Q.slice(0, 2).map(q), { calc: 'info', gap: 5 }))].join('');
      if (level === 2) return [T1, sec('Écris le numéro de la partie où tu trouves la réponse.', () => col(rng.shuffle(D.q.slice()).slice(0, 3).map((x, i) => card(`${num(i)}<span style="flex:1;display:flex">${t(x[0], 18)}</span>${small('partie')}${X.ans(String(x[3]), { w: 44, h: 32, calc: 'partie:' + x[0] })}`, { pad: '5px 12px' })), 5)), sec('Réponds aux questions.', () => col(Q.slice(0, 2).map((x, i) => written(x[1], col([row([num(i), t(x[0], 18)], 9), lines(1, 11, { margin: 24 })], 3), 'réponds:' + x[0])), 6))].join('');
      return [T1, sec('Quel titre va à la partie 4 ? Entoure.', () => { const p = X.place(rng, D.x[0], D.x[2], v % 3); return X.pick(p.opts, p.right, { fs: 17, h: 34, calc: 'titre' }); }), D.pic ? sec('Écris la légende de l’image.', () => { note(`Légende, par exemple${NB}: « ${D.leg} ».`); return lines(1, 11); }) : sec('Quelle photo mettrais-tu à côté du texte ? Écris sa légende.', () => lines(1, 11)), sec('Écris une question. La réponse est dans le texte.', () => lines(1, 11)), sec('Copie la phrase qui répond.', () => lines(1, 11))].join('');
    },
  },
  /* ================================================================ G2-656 */
  'G2-656': {
    mode: 'exposeecoute', title: 'j’écoute un exposé',
    aim: 'L’enfant écoute un exposé d’environ une minute, une première fois pour comprendre, une deuxième fois pour vérifier et noter.',
    hint: { 1: 'Lire l’exposé deux fois, d’un ton vivant. Lire aussi les phrases vrai ou faux si besoin.', 2: 'Noter veut dire : quelques mots, pas une phrase. L’orthographe ne compte pas dans les notes.', 3: 'Après l’écoute, comparer les notes à deux : qu’est-ce que l’autre a retenu ?' },
    fn({ level, v }, rng, B) {
      const D = at(B.EXPOSE, v, level); readAloud(`L’exposé à lire deux fois${NB}: ${D.t}`, D.x);
      const vf = (n) => { const a = X.window(D.v.filter((x) => x[1]), Math.ceil(n / 2), v), b = X.window(D.v.filter((x) => !x[1]), Math.floor(n / 2), v); return lab(rng, [...a, ...b].map((x) => [x[0], x[1] ? 0 : 1]), ['vrai', 'faux'], { calc: 'écoute', gap: 5 }); };
      if (level === 1) return [rule(`Écoute l’exposé sur **${D.t}**. Écoute encore une fois, puis réponds.`), sec('De quoi l’exposé a-t-il parlé ? Entoure les images.', () => X.multi(X.unpat(rng, [...D.oui.map((w) => [w, 1]), ...D.non.map((w) => [w, 0])], (x) => x[1]).map(([w, r]) => ({ html: X.fig(w, 58), text: w, right: !!r })), { h: 72, minW: 110, justify: 'space-between', calc: 'images' })), sec('Vrai ou faux ? Entoure.', () => vf(6)), sec('Écris une question à poser après l’exposé.', () => lines(1, 12)), sec('Comment as-tu écouté ? Coche.', () => boxes(['J’ai regardé la personne.', 'Je n’ai pas parlé.', 'J’ai retenu une information.']))].join('');
      if (level === 2) return [rule(`Un exposé sur **${D.t}**. D’abord, je comprends. Ensuite, je note.`), sec('Vrai ou faux ? Entoure.', () => vf(4)), sec('Écoute encore et note quelques mots.', () => col(D.n.map((x, i) => written(x[1], col([row([num(i), t(x[0], 18)], 9), lines(1, 11, { margin: 24 })], 3), 'note:' + x[0])), 6)), sec('Écris une phrase : qu’as-tu appris ?', () => lines(2, 11))].join('');
      return [rule(`Un exposé sur **${D.t}**. Je note des mots, pas des phrases.`), sec('Mes notes', () => col(D.n.map((x, i) => written(`${x[0]} ${x[1]}`, X.begin(x[0].replace(/ \?$/, `${NB}?`), 386, 1, 11), 'notes:' + x[0])), 5)), sec('Raconte l’exposé en trois phrases à quelqu’un qui était absent.', () => lines(5, 11)), sec('Écris une question que l’exposé n’a pas expliquée.', () => lines(1, 12))].join('');
    },
  },
  /* ================================================================ G2-666 */
  'G2-666': {
    mode: 'conte', title: 'reconnaître un conte',
    aim: 'Les contes ont des marques : « Il était une fois », de la magie, un méchant, le nombre trois ou sept, une fin heureuse. L’enfant les cherche, puis il s’en sert pour inventer.',
    hint: { 1: 'Tous les contes n’ont pas toutes les marques. On répond avec le texte de la fiche, pas avec le film.', 2: 'Lire le conte une première fois en entier avant de chercher.', 3: 'L’enfant peut raconter son conte à voix haute avant de l’écrire.' },
    fn({ level, v }, rng, B) {
      const D = at(B.CONTES, v, level), T1 = text(D.t, [D.s], { fs: 17 });
      if (level === 1) return [T1, sec('Est-ce que tu le trouves dans ce conte ? Entoure.', () => lab(rng, B.MARQUES.map((m, i) => [m, D.f[i] ? 0 : 1]), ['oui', 'non'], { calc: 'marque:' + D.t, gap: 5, fs: 17 })), sec('Copie la première phrase du conte.', () => written(D.s.split(/(?<=\.) /)[0], lines(2, 11), 'première phrase'))].join('');
      if (level === 2) { const deb = [['Il était une fois un roi très curieux.', ['Le renard vit dans les bois et dans les champs.', 'Versez la farine dans un bol.']], ['Il était une fois une princesse et un ours.', ['Chère Mamie, merci pour ta lettre.', 'La vache est un animal de la ferme : elle donne du lait.']], ['Il était une fois un ogre et ses sept frères.', ['Demain, il fera beau sur la côte.', 'Lavez les fruits, puis coupez-les en petits morceaux.']]][v % 3]; return [T1, sec('Cherche dans le conte et écris.', () => col(D.rel.map((x, i) => written(x[1], X.begin(`${X.up(x[0])} :`, 158, 1, 11), 'relève:' + D.t + x[0])), 5)), sec('Quelle phrase peut commencer un conte ? Entoure.', () => whole(rng, [deb], { calc: 'début' })), sec('Écris une autre fin heureuse pour ce conte.', () => lines(2, 11))].join(''); }
      const I = B.INVENTE, pickN = (l) => X.window(l, 3, v, 0, 1); [I.h, I.m, I.v].forEach((l) => l.forEach((x) => X.page().printed.push(x)));
      return [rule('Un conte commence souvent par « **Il était une fois** » et finit souvent bien.'), sec('Choisis tes idées. Coche une case par ligne ou invente.', () => col([['Le héros', pickN(I.h)], ['L’objet magique', pickN(I.m)], ['Le méchant', pickN(I.v)]].map(([h, l]) => card(`<div style="width:100%;display:flex;flex-direction:column;gap:5px">${small(h)}<div data-lc-open="1" style="display:flex;flex-wrap:wrap;gap:6px 20px">${l.map((x) => `<span class="c3-opt" data-dk-box style="gap:7px">${X.K.L2A.tickBox(20)}<span class="fr-t" data-fr-read="1" style="font-size:16px;line-height:20px">${esc(x)}</span></span>`).join('')}</div></div>`)), 6)), sec('Écris ton conte.', () => lines(6, 11)), sec('Relis. Coche.', () => boxes(['« Il était une fois »', 'un objet magique', 'un méchant', 'une fin heureuse']))].join('');
    },
  },
  /* ================================================================ G2-889 */
  'G2-889': {
    mode: 'versions', title: 'deux versions d’un même conte',
    aim: 'Un même conte existe en plusieurs versions. L’enfant lit celle de Charles Perrault (1697) et celle des frères Grimm (1812), puis cherche ce qui est pareil et ce qui change.',
    hint: (unit, level, v) => ({ 1: 'Lire les deux textes à voix haute. La fin de Perrault est triste : en parler ensemble, c’est un avertissement.', 2: 'Faire surligner dans chaque texte l’endroit qui prouve la réponse.', 3: `Les deux avis sont possibles : ce qui compte, c’est la raison.${v % 2 ? ' La fin de Perrault est triste : en parler ensemble.' : ''}` })[level] + (cendrillon(level, v) ? ' Le texte parle de la tombe d’une mère : si un élève est en deuil, lui en parler avant.' : ''),
    fn({ level, v }, rng, B) {
      const D = B.VERSIONS[cendrillon(level, v) ? 'cendrillon' : 'chaperon'], two = [text('Charles Perrault', [D.P], { fs: 16, lh: 23 }), text('Les frères Grimm', [D.G], { fs: 16, lh: 23 })].join('');
      if (level < 3) { const by = [0, 1, 2].map((k) => D.x.filter((x) => x[1] === k).map((x) => x[0])); return [two, sec('Dans quelle version ? Entoure.', () => lab(rng, dealKinds(by, [[2, 1, 1], [1, 2, 1], [1, 1, 2]][v % 3], v, 'v'), ['Perrault', 'Grimm', 'les deux'], { calc: 'version', gap: 5, fs: 17, cfs: 15, cpad: 9 })), sec(level === 1 ? 'Copie une phrase qui dit la même chose dans les deux textes.' : 'Qui aide l’héroïne chez Perrault ? Et chez Grimm ?', () => (level === 1 ? written('par exemple : « Le loup arrive le premier. »', lines(1, 11), 'copie') : written('chez Perrault : la marraine, une fée ; chez Grimm : le petit oiseau et les pigeons', lines(2, 11), 'aide')))].join(''); }
      const tab = D.tab, pair = X.window(tab, 2, Math.ceil(v / 2), 0, 1);
      return [two, sec('Note les différences avec quelques mots.', () => col([`<div style="display:flex;gap:8px;padding-left:188px">${['chez Perrault', 'chez Grimm'].map((s) => `<span class="fr-t" data-dk-box style="width:235px;font-size:16px;line-height:20px;color:${T.teal};text-align:center">${s}</span>`).join('')}</div>`, ...pair.map((r, i) => row([`<div style="width:180px">${X.p(r[0], 180, 17, { lh: 22 })}</div>`, written(r[1], lines(1, 11, { w: 239, margin: 12 }), 'différence:P' + r[0]), written(r[2], lines(1, 11, { w: 239, margin: 12 }), 'différence:G' + r[0])], 8))], 5)), sec(X.say(nth(D.avis, Math.ceil(v / 2))), () => { note(D.note); return lines(2, 11); })].join('');
    },
  },
  /* ================================================================ G2-674 */
  'G2-674': {
    mode: 'poeme', title: 'vers, strophe, rime',
    aim: 'Un poème se lit et se regarde : chaque ligne est un vers, un groupe de vers est une strophe, et deux vers riment quand leur fin se prononce de la même façon.',
    hint: { 1: 'Lire le poème à voix haute et s’arrêter un peu à la fin de chaque vers. Les rimes s’entendent, elles ne s’écrivent pas toujours pareil.', 2: 'Faire lire tout le vers avec le mot choisi : le sens et la rime doivent aller.', 3: 'Les rimes approchées sont permises. L’enfant compte les syllabes s’il en a envie, ce n’est pas demandé.' },
    fn({ level, v }, rng, B) {
      const D = at(B.POEMES, v, level), all = D.r.flat(), sec0 = (w) => w.replace(/^s’/, '');
      const oi = (w) => /oi/.test(w), wrongs = (p) => X.deal(all.filter((w) => !p.includes(w) && !(oi(w) && oi(p[0]))), 2, v, p[0]);
      const poem = (f = (s) => esc(s)) => { X.page().printed.push(D.t); const st = (s, i) => `<div style="display:flex;flex-direction:column">${s.map((l, k) => `<div class="fr-t" data-dk-box data-c3-verse="1" data-fr-read="1" style="font-size:18px;line-height:27px">${f(l, i * 4 + k)}</div>`).join('')}</div>`; return X.K.card(`<div class="fr-t" data-dk-box data-fr-read="1" style="font-size:20px;line-height:28px;color:${T.teal}">${esc(D.t)}</div><div style="display:flex;flex-direction:column;gap:13px">${D.s.map(st).join('')}</div><div class="fr-t" data-dk-box style="font-size:15px;line-height:20px;text-align:right">Poésie écrite pour cette fiche.</div>`, W, 'auto', '', 'padding:8px 22px;display:flex;flex-direction:column;gap:5px;box-sizing:border-box;'); };
      if (level === 1) return [rule('Une ligne = un **vers**. Un groupe de vers = une **strophe**. Deux fins pareilles à l’oreille = une **rime**.'), poem(), sec('Compte et écris les nombres.', () => row([['strophes', '2'], ['vers dans une strophe', '4'], ['vers en tout', '8']].map(([s, k], i) => card(`${num(i)}${t(s, 17)}${X.ans(k, { w: 42, h: 32, calc: 'compte:' + s })}`, { w: [180, 273, 204][i], pad: '5px 9px', gap: 8 })), 9)), sec('Quel mot rime ? Entoure.', () => choose(rng, D.r.map((p) => ({ q: sec0(p[0]), r: sec0(p[1]), w: wrongs(p).map(sec0) })).slice(v % 2, v % 2 + 3), { beside: true, calc: 'rime', gap: 5 }))].join('');
      if (level === 2) { const hid = D.r.map((p) => p[1]), keyAt = {}; D.r.forEach((p, i) => { keyAt[i * 2 + 1] = p[1]; });
        X.page().printed.push(...D.s.flat()); const f = (l, k) => { const w = keyAt[k]; if (!w) return esc(l); const i = l.lastIndexOf(w), key = w.replace(/^s’/, ''); return `<span data-fr-glued="1">${esc(l.slice(0, i))}</span><span style="display:inline-block;vertical-align:middle;line-height:0;margin:0 2px">${X.ans(key, { w: 110, h: 30, calc: 'rime:' + l })}</span><span data-fr-glued="1">${esc(l.slice(i + w.length))}</span>`; };
        const st = D.s.map((s, i) => `<div style="display:flex;flex-direction:column">${s.map((l, k) => `<div class="fr-t" data-dk-box data-c3-verse="1" style="font-size:18px;line-height:34px">${f(l, i * 4 + k)}</div>`).join('')}</div>`).join('');
        return [X.cream(`<span class="fr-t" data-dk-box style="font-size:15px;line-height:20px;color:${T.teal}">Mots${NB}:</span><div class="fr-p" data-dk-box data-fr-read="1" style="width:560px;font-size:18px;line-height:26px">${rng.shuffle(hid.map(sec0)).map(esc).join(' · ')}</div>`, W, 'auto', 'gap:12px;padding:7px 14px;'), sec('Écris les mots qui manquent : ils riment avec le vers d’avant.', () => X.K.card(`<div class="fr-t" data-dk-box data-fr-read="1" style="font-size:20px;line-height:28px;color:${T.teal}">${esc(D.t)}</div><div style="display:flex;flex-direction:column;gap:13px">${st}</div><div class="fr-t" data-dk-box style="font-size:15px;line-height:20px;text-align:right">Poésie écrite pour cette fiche.</div>`, W, 'auto', '', 'padding:8px 22px;display:flex;flex-direction:column;gap:5px;box-sizing:border-box;')), sec('Combien de vers ? Combien de strophes ?', () => row([['vers', '8'], ['strophes', '2']].map(([s, k], i) => card(`${num(i)}${t(s, 18)}${X.ans(k, { w: 44, h: 32, calc: 'compte:' + s })}`, { w: 200, pad: '5px 12px' })), 10)), sec('Copie les deux vers que tu préfères.', () => lines(2, 11))].join(''); }
      const [a, b] = nth(B.RIMES, v); X.page().printed.push(a, b);
      return [poem(), sec('Apprends une strophe. Récite-la à un camarade, qui coche.', () => boxes(['sans regarder', 'assez fort', 'avec une petite pause à la fin des vers'])), sec(`Écris deux vers qui riment : « ${a} » et « ${b} », ou d’autres mots.`, () => lines(2, 12)), sec('Trouve encore deux mots qui riment. Écris-les.', () => lines(1, 12))].join('');
    },
  },
  /* ================================================================ G1-967 */
  'G1-967': {
    mode: 'eclair', title: 'mots éclair',
    aim: 'Les mots outils (dans, avec, quand, toujours…) reviennent dans tous les textes. L’enfant les reconnaît d’un coup d’œil, sans les confondre avec un mot qui leur ressemble.',
    hint: { 1: 'Regarder le mot modèle trois secondes, le cacher, puis le retrouver dans la ligne.', 2: 'Les mots qui se ressemblent (puis, plus, pluie) sont là exprès : on compte le mot exact.', 3: 'Chacun bat son propre record : on ne compare pas les temps entre élèves.' },
    fn({ level, v }, rng, B) {
      const E = B.ECLAIR;
      if (level === 1) return [rule('Regarde le premier mot. Il se cache **deux fois** dans la ligne.'), sec('Entoure les deux mots pareils au modèle.', () => col(deal(E.rangs, 7, v, 'r').map(([w, x], i) => { const n = num(i); let cells; for (let k = 0; k < 60; k++) { cells = rng.shuffle([w, w, ...x]); const p = cells.map((c, j) => (c === w ? j : -1)).filter((j) => j >= 0); if (p[0] % 5 === (v + i) % 4 || k > 40) break; } X.page().printed.push(w, ...x); return card(`${n}<span style="width:104px;display:flex">${t(w, 20)}</span>${X.multi(cells.map((c) => ({ text: c, right: c === w })), { h: 36, minW: 84, pad: 7, gap: 7, fs: 18, calc: 'éclair:' + w, keyText: w + ' (deux fois)' })}`, { pad: '6px 10px' }); }), 6)), sec('Lis les sept modèles de haut en bas, de plus en plus vite. Coche.', () => boxes(['1re lecture', '2e lecture', '3e lecture'])), sec('Choisis deux mots et écris-les de mémoire.', () => lines(1, 12))].join('');
      if (level === 2) { const [w, s] = nth(E.textes, v), c = s.toLowerCase().split(/[^\p{L}’-]+/u).filter((x) => x === w).length; return [rule('Je lis vite, mais je regarde **toutes** les lettres.'), sec(`Entoure le mot « ${w} » dans le texte. Combien de fois ? Écris le nombre.`, () => row([text('', [s], { fs: 18, w: W - 70 }), X.ans(String(c), { w: 56, h: 48, calc: 'compte:' + w })], 12)), sec('Quel mot va dans la phrase ? Entoure.', () => choose(rng, deal(E.trous, 5, v, 't').map((x) => ({ q: x[0], r: x[1], w: x[2] })), { calc: 'mot', beside: true, cfs: 16, cpad: 10 })), sec('Lis le texte trois fois. Coche.', () => boxes(['1re lecture', '2e lecture', '3e lecture'])), sec('Écris une phrase avec deux mots éclair de la fiche.', () => lines(2, 11))].join(''); }
      const L = nth(E.listes, v); L.forEach((w) => X.page().printed.push(w));
      return [rule('Un camarade regarde la montre. Lis les seize mots, **ligne par ligne**.'), sec('Lis les mots.', () => grid(L.map((w) => `<div style="width:160px;height:42px;border:1.5px solid #D9D2C4;border-radius:9px;display:flex;align-items:center;justify-content:center">${t(w, 20)}</div>`), 4, 7)), sec('Combien de secondes ? Écris ton temps.', () => row(['1re lecture', '2e lecture', '3e lecture'].map((s) => card(`${t(s, 17)}${blank(62)}${t('s', 17)}`, { w: 217, pad: '6px 10px', gap: 8 })), 12)), sec('Cache les mots. Un camarade t’en dicte quatre.', () => lines(1, 13)), sec('Écris deux phrases. Dans chaque phrase, il y a un mot de la liste.', () => lines(2, 12))].join('');
    },
  },
  /* ================================================================ G2-653 */
  'G2-653': {
    mode: 'souffle', title: 'lire par groupes de souffle',
    aim: 'On ne lit pas mot à mot, et on ne s’arrête pas au bout de chaque ligne : on lit par groupes de mots qui ont un sens, et on respire entre les groupes.',
    hint: { 1: 'Lire un groupe, les élèves le répètent. Puis lire deux groupes sans respirer.', 2: 'Le bout de la ligne n’est pas un point. Faire glisser le doigt jusqu’au début de la ligne suivante.', 3: 'Plusieurs découpages sont possibles. Couper « le petit / chat » gêne l’oreille.' },
    fn({ level, v }, rng, B) {
      const D = at(B.SOUFFLE, v, level), C = deal(B.COUPE, 3, v, 'c' + level).map((x) => [x[0], [x[1]]]), full = D.g.join(' '), read3 = () => boxes(['1re lecture : je découvre', '2e lecture : je respire aux barres', '3e lecture : je lis à quelqu’un']);
      if (level === 1) return [rule('La barre **/** montre où respirer. Je lis tout le groupe d’un seul souffle.'), text(D.t, [D.g.join(NB + '/ ')], { fs: 18, lh: 29 }), sec('Lis trois fois. Coche.', read3), sec('Quelle phrase est bien coupée ? Entoure.', () => whole(rng, C, { calc: 'coupe' }))].join('');
      if (level === 2) {
        const ends = new Set(); let c = 0; D.g.forEach((g) => { c += g.length + 1; ends.add(c); });
        // no line may end where one breathes or not (subject | verb): it ends inside a group or at a sign
        const at0 = (L) => { let p = 0; return L.slice(0, -1).map((l) => { p += l.length + 1; return !ends.has(p) ? 'on' : /[.,!?…]$/.test(l) ? 'stop' : 'both'; }); };
        const n = [58, 57, 59, 56, 60, 55, 54, 61, 53, 52, 51, 50].find((k) => { const a = at0(X.flow(D.g, k)); return !a.includes('both') && a.includes('on'); }); if (!n) throw new Error('G2-653: no clear line ends in ' + D.t);
        const L = X.flow(D.g, n), on = at0(L).map((k, i) => (k === 'on' ? i + 1 : 0)).filter(Boolean);
        note(`Exercice 1, un découpage possible${NB}: ${D.g.join(' / ')}`);
        return [rule('Au bout de la ligne, je ne m’arrête pas toujours : le groupe continue **à la ligne**.'), sec('Trace une barre après chaque groupe de souffle.', () => text(D.t, L, { fs: 18, lh: 30, num: true })), sec('Au bout de quelles lignes faut-il continuer sans s’arrêter ?', () => { const k = on.length ? on.join(', ') : 'aucune'; return card(`${t('Lignes', 18)}${X.ans(k, { w: 220, h: 36, calc: 'lignes:' + D.t })}`, { pad: '6px 12px' }); }), sec('Quelle phrase est bien coupée ? Entoure.', () => whole(rng, C.slice(0, 2), { calc: 'coupe' })), sec('Lis à un camarade. Il coche.', () => boxes(['On entend les groupes.', 'Pas d’arrêt au bout de la ligne.']))].join('');
      }
      note(`Exercice 1, un découpage possible${NB}: ${D.g.join(' / ')}`);
      return [sec('Prépare ta lecture : trace les barres où tu respires.', () => text(D.t, [full], { fs: 19, lh: 32 })), sec('Lis à voix haute. Un camarade écoute et coche.', () => boxes(['On entend les groupes de mots.', 'La voix descend au point.', 'Les mots sont clairs.', 'On a envie d’écouter.'])), sec('Quelle phrase est bien coupée ? Entoure.', () => whole(rng, C.slice(0, 1), { calc: 'coupe' })), sec('Écris une longue phrase. Trace les barres, puis lis-la.', () => lines(2, 12)), sec('Que vas-tu mieux faire la prochaine fois ?', () => lines(1, 12))].join('');
    },
  },
  /* ================================================================ G2-654 */
  'G2-654': {
    mode: 'duo', title: 'lire à deux',
    aim: 'Lire plusieurs fois le même texte rend la lecture plus sûre et plus rapide. À la fin du CE1, on vise environ 70 mots en une minute, avec la bonne intonation.',
    hint: { 1: 'Le nombre à droite dit combien de mots on a lus jusqu’au bout de la ligne. Arrêter après une minute, sans presser.', 2: 'Un lecteur, un auditeur : l’auditeur suit avec le doigt et aide sur un mot difficile après trois secondes.', 3: 'Un texte lu vite et sans pauses n’est pas mieux lu : le ton compte autant que le nombre.' },
    fn({ level, v }, rng, B) {
      const D = at(B.DUO, v, level), s = D.p.slice(0, level).join(' '), L = X.flow([s], level === 3 ? 64 : 57); let n = 0; const cnt = L.map((l) => (n += l.split(' ').filter((w) => /[\p{L}\d]/u.test(w)).length)); X.page().printed.push(D.t, ...L);
      const T1 = X.K.card(`<div class="fr-t" data-dk-box data-fr-read="1" style="font-size:20px;line-height:29px;color:${T.teal}">${esc(D.t)}</div>${L.map((l, i) => `<div style="display:flex;justify-content:space-between;align-items:center"><span class="fr-t" data-dk-box data-c3-verse="1" data-fr-read="1" style="font-size:19px;line-height:29px">${esc(l)}</span><span class="fr-t" data-dk-box style="font-size:15px;line-height:29px;color:${T.teal}">${cnt[i]}</span></div>`).join('')}`, W, 'auto', '', 'padding:8px 14px;box-sizing:border-box;');
      note(`Le texte compte ${n} mots. L’enfant qui recommence ajoute ${n} au nombre lu.`);
      const tab = () => row(['1re lecture', '2e lecture', '3e lecture'].map((x) => card(`${t(x, 17)}${blank(56)}${t('mots', 17)}`, { w: 217, pad: '6px 9px', gap: 7 })), 12), q = (k) => choose(rng, X.window(D.q, k, v).map((x) => ({ q: x[0], r: x[1], w: x[2] })), { calc: 'texte', gap: 5 });
      const eco = level === 1 ? ['J’ai suivi avec le doigt.', 'J’ai aidé sans me moquer.'] : ['On comprend tous les mots.', 'On entend les points.'];
      return [level > 1 ? '' : rule('Lis pendant une minute. Fini ? **Recommence !** Les nombres t’aident à compter.'), T1, sec(level === 2 ? 'Combien de mots en une minute ? Si tu as fini, recommence.' : 'Combien de mots en une minute ? Écris le nombre.', tab), sec('As-tu bien compris ? Entoure.', () => q(level === 1 ? 3 : level === 2 ? 2 : 1)), sec(level === 3 ? 'L’enfant qui écoute coche, puis donne un conseil.' : 'L’enfant qui écoute coche.', () => boxes(eco)), level === 2 ? sec('Quel mot était difficile ? Écris-le.', () => lines(1, 11)) : level === 3 ? sec('Le conseil, en une phrase :', () => lines(1, 11)) : ''].join('');
    },
  },
  /* ================================================================ G2-930 */
  'G2-930': {
    mode: 'theatre', title: 'je mets le ton',
    aim: 'Lire un petit dialogue à deux voix : on parle fort, on murmure ou on pose une question. La ponctuation et le sens disent quel ton choisir.',
    hint: { 1: 'Jouer d’abord chaque ton avec un seul mot : « Oui ! », « oui… », « oui ? ».', 2: 'Le signe aide, mais le sens décide : on ne crie pas un secret.', 3: 'Les bruits comme « plouf » ou « crac » se jouent aussi. Laisser deux minutes pour répéter avant de jouer.' },
    fn({ level, v }, rng, B) {
      const D = at(B.SCENES, v, level), K3 = ['fort', 'tout bas', 'question'], ki = { f: 0, b: 1, q: 2 };
      const scene = (mark) => { X.page().printed.push(D.t, ...D.l.map((x) => x[1])); return X.K.card(`<div class="fr-t" data-dk-box data-fr-read="1" style="font-size:20px;line-height:28px;color:${T.teal}">${esc(D.t)}</div>${D.l.map((x, i) => `<div style="display:flex;align-items:center;gap:10px;min-height:${mark ? 36 : 30}px"><span class="fr-t" data-dk-box style="width:134px;font-size:15px;line-height:20px;color:${T.teal}">${esc(D.who[x[0]])}</span><span class="fr-t" data-dk-box data-fr-read="1" style="flex:1;font-size:18px;line-height:24px">${esc(x[1])}</span>${mark ? mark(x, i) : ''}</div>`).join('')}`, W, 'auto', '', 'padding:8px 14px;box-sizing:border-box;'); };
      const son = (n) => choose(rng, deal(B.BRUITS, n, v, 'b' + level).map((x) => ({ q: `« ${X.up(x[0])} ! »`, r: x[1], w: x[2] })), { calc: 'bruit', gap: 5, cfs: 16 });
      if (level === 1) return [rule('« **!** » : souvent, on parle **fort**. « **…** » : on parle **tout bas**. « **?** » : la voix **monte**.'), scene((x) => small(`(${K3[ki[x[2]]]})`)), sec('Quel ton choisis-tu ? Entoure.', () => lab(rng, dealKinds(['f', 'b', 'q'].map((k) => B.TONS.filter((x) => x[1] === k).map((x) => x[0])), [1, 1, 1], v, 't'), K3, { calc: 'ton', gap: 5, cfs: 15, cpad: 9, fs: 17 })), sec('Quel bruit est-ce ? Entoure.', () => son(1)), sec('Jouez la scène à deux. Coche.', () => boxes(['On m’entend bien.', 'J’ai changé de ton.']))].join('');
      if (level === 2) return [rule('J’écris **F** pour fort, **B** pour tout bas et **Q** pour une question.'), sec('Prépare ta lecture : écris F, B ou Q après chaque réplique.', () => scene((x) => X.ans({ f: 'F', b: 'B', q: 'Q' }[x[2]], { w: 38, h: 31, calc: 'ton:' + x[1] }))), sec('Quel bruit est-ce ? Entoure.', () => son(3)), sec('Jouez la scène à deux. Coche.', () => boxes(['Les tons sont différents.', 'Je regarde l’autre quand il parle.']))].join('');
      return [sec('Lisez la scène à deux. Choisissez le ton de chaque réplique.', () => scene(null)), sec('Écris la suite : une réplique pour chacun, avec un bruit.', () => col(D.who.map((w) => col([small(w + ' :'), lines(2, 11)], 3)), 6)), sec('Jouez la scène devant la classe. La classe coche.', () => boxes(['On entend tous les mots.', 'On reconnaît chaque personnage.', 'Les bruits font rire ou peur.', 'Les acteurs regardent le public.']))].join('');
    },
  },
  /* ================================================================ G2-876 */
  'G2-876': {
    mode: 'liens', title: 'ce livre, un autre livre et moi',
    aim: 'Relier une lecture à sa vie, à un autre livre ou au monde aide à comprendre et donne envie d’en parler.',
    hint: { 1: '« Moi » : cela m’est arrivé. « Un livre » : cela vient d’une autre histoire. « Le monde » : cela existe pour beaucoup de gens.', 2: 'Personne n’est obligé de raconter sa vie : on peut parler d’un ami ou d’un personnage.', 3: 'Un bon lien dit « comme dans ce texte, … » : il parle des deux.' },
    fn({ level, v }, rng, B) {
      const D = at(B.LIENS, v, level), T1 = text(D.t, [D.x], { fs: 18 }), L = ['moi', 'un livre', 'le monde'];
      const k3 = (ns) => lab(rng, dealKinds([D.m, D.l, D.w], ns, v, 'l'), L, { calc: 'lien', gap: 6, cfs: 15, cpad: 9, fs: 17 });
      if (level === 1) return [rule('Une histoire me fait penser à **moi**, à **un autre livre** ou au **monde** autour de moi.'), T1, sec('À quoi l’enfant pense-t-il ? Entoure.', () => k3([2, 2, 1])), sec('Et toi ? À quoi te fait penser ce texte ? Dessine et écris un mot.', () => X.draw('', 118))].join('');
      if (level === 2) return [T1, sec('À quoi l’enfant pense-t-il ? Entoure.', () => k3([1, 1, 2])), sec('Continue les phrases.', () => col([X.begin('Moi aussi, un jour,', 176, 2, 11), X.begin('Cela me rappelle un livre où', 254, 2, 11)], 7))].join('');
      return [T1, sec('Écris un lien pour chaque ligne.', () => { note('Exercice 1, exemples : ' + [['moi', D.m[0]], ['un autre livre', D.l[0]], ['le monde', D.w[0]]].map((x) => `${x[0]}${NB}: « ${x[1]} »`).join(' · ')); return col([['moi', 78], ['un autre livre', 128], ['le monde', 100]].map(([s, w]) => col([small(s), lines(2, 11)], 3)), 7); }), sec('Parle de ton lien préféré avec un camarade. Coche.', () => boxes(['J’ai dit ce qui est pareil.', 'J’ai dit ce qui est différent.', 'J’ai écouté son lien.']))].join('');
    },
  },
};

module.exports = { PAGES, at, lab, blank, whole, small };
