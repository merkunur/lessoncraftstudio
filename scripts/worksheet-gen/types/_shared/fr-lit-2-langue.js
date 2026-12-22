/**
 * fr-lit-2-langue.js — the page code of the new French CE1 types G2-051 … G2-062 (Batch fr-lit-2, Daily Teaching System,
 * 2026-12-22): sounds and spellings, dictation, sentence forms and types, verbs and tenses, agreement, rewriting, language
 * levels. Every mode is a function (o, rng, B): B = the bank (data/literacy/fr-lit-2-langue.js), so the CE2 batch can pass its own.
 *
 * makePageType({ id, slug, mode, exerciseType, short, i18n, skillSentence }) returns a type module (onlyLocales ['fr'], G2).
 * conj(verb, tense, person) knows être, avoir and the regular verbs in -er: the tenses and persons of the CE1 programme.
 */
'use strict';
const X = require('./fr-lit-2-kit.js');
const BANK = X.typo(require('../../data/literacy/fr-lit-2-langue.js'));
const { W, T, sec, rule, deal, dealKinds, nth, labels, choose, gapRows, gaps, gapText, written, lines, boxes, col, row, grid, card, t, num, columns, circle, up, note, readAloud } = X;

/* ------------------------------------------------------------------ verbs */
const PRON = ['je', 'tu', 'il ou elle', 'nous', 'vous', 'ils ou elles'];
const ENDS = { présent: ['e', 'es', 'e', 'ons', 'ez', 'ent'], imparfait: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'], futur: ['ai', 'as', 'a', 'ons', 'ez', 'ont'] };
const IRR = {
  être: { présent: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], imparfait: ['étais', 'étais', 'était', 'étions', 'étiez', 'étaient'], futur: ['serai', 'seras', 'sera', 'serons', 'serez', 'seront'], pp: 'été' },
  avoir: { présent: ['ai', 'as', 'a', 'avons', 'avez', 'ont'], imparfait: ['avais', 'avais', 'avait', 'avions', 'aviez', 'avaient'], futur: ['aurai', 'auras', 'aura', 'aurons', 'aurez', 'auront'], pp: 'eu' },
};
const TENSES = ['présent', 'imparfait', 'futur', 'passé composé'];
function conj(v, tense, p) {
  if (tense === 'passé composé') return `${IRR.avoir.présent[p]} ${IRR[v] ? IRR[v].pp : v.slice(0, -2) + 'é'}`;
  if (IRR[v]) return IRR[v][tense][p];
  if (/[gc]er$/.test(v) && /^[ao]/.test(ENDS[tense][p]) && tense !== 'futur') throw new Error(`${v}: ${tense} changes its spelling (CE2)`);
  return (tense === 'futur' ? v : v.slice(0, -2)) + ENDS[tense][p];
}
/** 'je' + a verb that starts with a vowel → j’ (also in the middle of a sentence) */
const elide = (s) => s.replace(/\bje (?=[aâeéèêiîoôuûhy])/g, 'j’').replace(/\bJe (?=[aâeéèêiîoôuûhy])/g, 'J’');
/** {p:infinitive} in a sentence → the tense */
const inTense = (s, tense) => elide(s.replace(/\{(\d):([^}]+)\}/g, (m, p, v) => conj(v, tense, +p)));

/* ------------------------------------------------------------------ parts of these pages */
/** from → written on a line: rows { a (given), k (key), lab? } */
const change = (rows, o = {}) => col(rows.map((x, i) => { const n = num(i); return written(x.k, `<div style="display:flex;flex-direction:column;gap:3px">${row([n, x.pic ? X.fig(x.pic, 40) : '', t(x.a, o.fs || 18), x.lab ? `<span class="fr-t" data-dk-box style="font-size:16px;line-height:20px;color:${T.teal}">→ ${X.esc(x.lab)}</span>` : ''], 9)}${lines(o.n || 1, o.i || 11, { margin: 24 })}</div>`, `${o.calc || 'transforme'}:${x.a}${x.lab ? '|' + x.lab : ''}`); }), o.gap || 7);
/** cards in columns: the picture, then the word with its box */
const picGaps = (list, cols, o = {}) => { const w = Math.floor((W - (cols - 1) * 9) / cols); return grid(list.map(([s, pic], i) => card(`${num(i)}${pic ? X.fig(pic, o.ps || 46) : ''}${gaps(s, { fs: s.length > 12 ? 17 : 18, w: (o.w || 50) - (s.length > 12 ? 6 : 0), calc: 'son' })}`, { w, pad: '5px 9px', gap: 7 })), cols, 7); };
const bank = (list, label = 'Mots') => X.cream(`<span class="fr-t" data-dk-box style="font-size:15px;line-height:20px;color:${T.teal}">${label}${X.NB}:</span><div class="fr-p" data-dk-box data-fr-read="1" style="width:${W - 118}px;font-size:18px;line-height:26px">${list.map(X.esc).join(' · ')}</div>`, W, 'auto', 'gap:12px;padding:7px 14px;');
const table = (heads, rows, ws) => `<div style="width:${W}px;display:flex;flex-direction:column;gap:5px"><div style="display:flex;gap:6px">${heads.map((h, i) => `<div class="fr-t" data-dk-box style="width:${ws[i]}px;font-size:16px;line-height:20px;color:${T.teal};text-align:center">${X.esc(h)}</div>`).join('')}</div>${rows.map((r) => `<div style="display:flex;gap:6px;align-items:center">${r.map((c, i) => `<div style="width:${ws[i]}px;display:flex;justify-content:center;align-items:center;gap:6px">${c}</div>`).join('')}</div>`).join('')}</div>`;
const boxed = (key, w, calc, h = 34) => X.ans(key, { w, h, calc });
const CHECK = 'Je me relis.';

/* ================================================================== the modes */
const MODES = {
  /* ---------------------------------------------------------------- G2-051 */
  sons: {
    units: (B) => Object.fromEntries(Object.entries(B.SONS).map(([k, x]) => [k, x.name])),
    aim: 'Un même son peut s’écrire de plusieurs façons. L’enfant apprend à choisir : la place du son dans le mot, le masculin ou le féminin, un mot de la même famille, ou le mot retenu par cœur.',
    hint: { 1: 'Lire la règle ensemble, puis faire dire chaque mot à voix haute avant de l’écrire dans sa colonne.', 2: 'L’enfant dit le mot, le découpe en syllabes, puis choisit l’écriture. Vérifier avec le dictionnaire de la classe.', 3: 'Demander toujours : « Comment le sais-tu ? » Un mot de la famille, la place dans le mot, « un » ou « une », la mémoire : ces raisons sont bonnes.' },
    fn({ level, v, unit }, rng, B) {
      const U = B.SONS[unit]; note(U.note);
      if (level === 1) {
        const a = deal(U.sort.pools[0], 4, v, 'a'), b = deal(U.sort.pools[1], 4, v, 'b'), w = rng.shuffle([...a, ...b]);
        return [rule(U.rule1), sec('Range les mots dans la bonne colonne.', () => col([bank(w), columns(U.sort.words ? ['un … -il', 'une … -ille'] : U.sort.heads.map((h) => `« ${h} »`), [a, b], 4, { i: 11 })], 8)),
          sec(`Entoure « ${U.two.opts[0]} » ou « ${U.two.opts[1]} ».`, () => choose(rng, jumble(rng, two(U.two, 5, v, 2), (x) => x.r, v), { beside: true, calc: 'son' }))].join('');
      }
      if (level === 2) {
        const pk = (x) => /\[(.*)\]/.exec(x[0])[1], p = jumble(rng, byKind(U.pics, pk, 9, v), pk, v);
        return [rule(U.rule2), sec('Dis le mot de l’image, puis écris les lettres qui manquent.', () => picGaps(p, 3, { w: unit === 'ail-eil-euil' ? 62 : 48, ps: 42 })),
          sec('Entoure la bonne écriture.', () => choose(rng, jumble(rng, two(U.three, 4, v, 3), (x) => x.r, v), { beside: true, calc: 'son' })),
          sec('Cache l’exercice 1 et écris trois de ses mots. Puis vérifie.', () => lines(2, 12))].join('');
      }
      const tx = nth(U.texts, v), f = deal(U.fam, 6, v, 'f');
      return [sec('Lis le texte et complète les mots.', () => col([bank(U.box3.split(' '), 'Je choisis'), gapText(tx, { w: unit === 'ail-eil-euil' ? 62 : 46, calc: 'son', fs: 18, lh: 40 })], 8)),
        sec('Un mot de la même famille aide. Complète.', () => grid(f.map(([a, b], i) => card(`${num(i)}${t(a, 17)}<span class="fr-t" data-dk-box style="font-size:17px;line-height:21px;color:${T.teal}">→</span>${gaps(b, { fs: 18, w: 58, calc: 'famille' })}`, { w: 333, pad: '5px 9px', gap: 7 })), 2, 7)),
        sec('Choisis un mot du texte et écris-le. Comment sais-tu l’écrire ?', () => col([lines(1, 12), boxes(['grâce à un mot de la famille', unit === 'ail-eil-euil' ? 'grâce à « un » ou « une » (masculin ou féminin)' : 'grâce à sa place dans le mot', 'je le sais par cœur'], { gap: '7px 16px' })], 8))].join('');
    },
  },
  /* ---------------------------------------------------------------- G2-052 */
  regles: {
    aim: 'L’enfant apprend quand on écrit c ou ç, g ou ge, g ou gu : il regarde la voyelle qui suit.',
    hint: { 1: 'Faire entourer la voyelle qui suit : a, o, u demandent la cédille ; e, i, y non.', 2: 'Lire le mot sans le « e » (pigon, plongoir) : l’enfant entend pourquoi il faut l’ajouter.', 3: 'Faire dire le son d’abord : celui de « gomme » ou celui de « jouer » ? Puis regarder la voyelle.' },
    fn({ level, v }, rng, B) {
      const R = B.REGLES[['', 'c', 'ge', 'gu'][level]], opts = [['c', 'ç'], ['g', 'ge'], ['g', 'gu', 'ge']][level - 1], q = byKind(R.q, (x) => x[1], 8, v);
      const wd = (x, i, w) => card(`${num(i)}${t(`${x[0]}…${x[2]}`, 20, { html: `${X.esc(x[0])}<span style="display:inline-block;width:30px;border-bottom:2.5px solid ${T.ink};margin:0 2px">${X.NB}</span>${X.esc(x[2])}` })}<span style="flex:1"></span>${X.pick(opts, opts.indexOf(x[1]), { fs: 17, h: 32, pad: 6, minW: 36, gap: 6, calc: `lettre:${x[0]}_${x[2]}`, keyText: x[0] + x[1] + x[2] })}`, { w, pad: '5px 9px', gap: 6 });
      const ex1 = sec(`Entoure ${opts.map((o) => `« ${o} »`).join(level === 3 ? ', ' : ' ou ').replace(/, (« ge »)$/, ' ou $1')}, puis lis le mot.`, () => grid(X.mix(rng, q, (x) => x[1]).map((x, i) => wd(x, i, 333)), 2, 7));
      const pics = deal(R.pics, level === 3 ? 6 : 3, v, 'p');
      const ex3 = () => sec('Écris le mot de chaque image.', () => grid(pics.map((n, i) => written(X.nameOf(n), row([num(i), X.fig(n, 52), lines(1, 11, { w: 134, margin: 12 })], 6), `image:${X.nameOf(n)}`)), 3, 9));
      if (level === 3) return [rule(R.rule), ex1, ex3(), sec('Choisis un mot de la page et écris une phrase.', () => lines(2, 12))].join('');
      return [rule(R.rule), ex1, sec(`Écris « ${opts[0]} » ou « ${opts[1]} » pour compléter la phrase.`, () => gapRows(jumble(rng, byKind(R.s, (x) => x[1], 4, v), (x) => x[1], v).map(([s, k]) => s.replace('___', `[${k}]`)), { w: 42, calc: 'lettre' })), ex3()].join('');
    },
  },
  /* ---------------------------------------------------------------- G2-053 */
  dictee: {
    units: (B) => Object.fromEntries(Object.entries(B.DICTEE).map(([k, x]) => [k, x.name])),
    aim: 'Une dictée préparée : les mots et les accords sont étudiés avant, puis l’enfant écrit sous la dictée et se relit avec une liste.',
    hint: (unit, level) => ({ 1: unit === 'mots' ? 'Dire chaque mot dans une petite phrase, puis le redire lentement.' : 'Lire chaque phrase en entier, puis redire lentement le mot à compléter.', 2: 'Dicter chaque mot dans une petite phrase, puis la phrase par groupes. Relire une fois à la fin.', 3: 'Dicter phrase par phrase, avec la ponctuation. Laisser cinq minutes pour la relecture avant de corriger.' })[level],
    fn({ level, v, unit }, rng, B) {
      const D = B.DICTEE[unit], plain = (s) => s.replace(/[[\]]/g, '');
      if (level === 1) {
        if (unit === 'mots') {
          const l = nth(D.a, v), l2 = nth(D.a, v + 1).slice(0, 4); readAloud('À préparer la veille', [...l, ...l2].map(plain).join(', ')); readAloud('À dicter', `Exercice 1${X.NB}: ${l.map(plain).join(', ')}.\nExercice 2${X.NB}: ${l2.map(plain).join(', ')}.`);
          return [rule('Écoute le mot en entier. Pense à la lettre **difficile** : elle est parfois muette ou double.'), sec('Écoute et complète les mots.', () => grid(l.map((s, i) => card(`${num(i)}${gaps(s, { w: 54, fs: 20, calc: 'dictée' })}`, { w: 333 })), 2, 8)),
            sec('Écoute et écris les quatre mots.', () => written(l2.map(plain).join(', '), lines(4, 13, { labels: l2.map((x, i) => ({ line: i, html: X.mark(i) })) }), 'dictée:mots')), sec('Relis tes mots. Coche ce que tu as vérifié.', () => boxes(['J’ai écrit tous les sons.', 'J’ai pensé aux lettres muettes.', 'J’ai pensé aux accents.']))].join('');
        }
        const acc = unit === 'accords', a = X.window(D.a, acc ? 3 : 2, v), b = X.window(D.a2, 2, v);
        const s1 = acc ? a.map((x) => x.join(' ')) : a.flat(), s2 = b.map((x) => (acc ? x[0] : up(x) + '.'));
        readAloud('À dicter', [...s1, ...s2].map((s, i) => `${i + 1}. ${plain(s)}`).join('\n'));
        return [rule(acc ? ['Au pluriel : **-s** ou **-x** au nom et à l’adjectif, **-nt** au verbe.', 'Au féminin : souvent **-e** à l’adjectif.'] : ['**hier** : passé composé (j’**ai** jou**é**) ou imparfait (il ét**ait**).', '**demain** : futur (je jouer**ai**).']),
          sec('Écoute et complète la fin des mots.', () => gapRows(s1, { w: acc ? 44 : 60, calc: 'dictée', fs: 19 })), sec(acc ? 'Encore deux phrases : écris la marque du féminin.' : 'Et demain ? Complète les verbes au futur.', () => gapRows(s2, { w: acc ? 40 : 66, calc: 'dictée', fs: 19 })),
          sec('Choisis une phrase et recopie-la en entier.', () => lines(2, 12)), sec('Relis. Coche ce que tu as vérifié.', () => boxes(acc ? ['Le nom et l’adjectif vont ensemble.', 'Le verbe va avec son sujet.'] : ['J’ai regardé « hier » ou « demain ».', 'Le verbe va avec son sujet.']))].join('');
      }
      if (level === 2) {
        const [ws, s] = nth(D.b, v); readAloud('À préparer la veille', [...ws, ...(D.x2 ? nth(D.x2, v) : [])].join(', ')); readAloud('À dicter', `Exercice 1${X.NB}: ${ws.join(', ')}.\nExercice 2${X.NB}: ${s}`);
        const wide = Math.max(...ws.map((x) => x.length)) > 11, half = 333, cell = (x, i) => written(x, row([num(i), lines(1, 12, { w: half - 20, margin: 12 })], 6), 'dictée:mots');
        return [rule(`Avant d’écrire, pense ${D.trap}.`), sec({ mots: 'Écoute et écris les six mots.', accords: 'Écoute et écris les quatre groupes de mots.', bilan: 'Écoute et écris les six mots ou groupes de mots.' }[unit], () => (wide ? col(ws.map((x, i) => written(x, row([num(i), lines(1, 10, { w: W - 22, margin: 14 })], 7), 'dictée:mots')), 5) : grid(ws.map(cell), 2, 9))),
          sec('Écoute et écris la phrase.', () => written(s, lines(2, 13), 'dictée:phrase')), sec('Relis. Coche ce que tu as vérifié.', () => boxes(['la majuscule et le point', 'les accents', 'les lettres muettes', 'les accords', 'la fin des verbes'])), wide ? '' : sec('Écris encore deux fois un mot difficile.', () => lines(1, 12))].join('');
      }
      const c = nth(D.c, v), w = [...nth(D.b, v)[0], ...(D.x3 ? nth(D.x3, v) : [])]; readAloud('À préparer la veille', w.join(', ')); readAloud('À dicter', c.join('\n'));
      return [rule(`Écoute toute la phrase. Pense ${D.trap}.`), sec('Écoute et écris les trois phrases.', () => written(c.join(' '), lines(6, 13), 'dictée:texte')),
        sec('Relis en trois fois. Coche après chaque lecture.', () => boxes(['1. les majuscules et les points', unit === 'mots' ? '2. les mots appris' : '2. la flèche de l’adjectif au nom', '3. la flèche du verbe à son sujet'])), sec('Corrige avec la classe. Réécris sans erreur les mots à revoir.', () => lines(2, 12))].join('');
    },
  },
  /* ---------------------------------------------------------------- G2-054 */
  formes: {
    aim: 'Une phrase peut être affirmative ou négative, et elle peut être exclamative. L’enfant encadre le verbe avec ne … pas (n’ devant une voyelle) et s’exclame avec quel, que ou comme.',
    hint: { 1: 'Dire la phrase, puis son contraire. À l’oral, on oublie souvent « ne » : à l’écrit, il est obligatoire.', 2: 'Faire encadrer le verbe avec deux cartes : ne et pas.', 3: 'Plusieurs phrases sont justes : que, comme ou quel. L’important est le ton et le point d’exclamation.' },
    fn({ level, v }, rng, B) {
      if (level === 1) {
        const n = deal(B.NEG, 4, v, 'n1'), g = deal(B.NEG, 8, v, 'n2').filter((x) => !n.includes(x)).slice(0, 3), q = deal(B.QUEL.filter((x) => ['Quel', 'Quelle'].includes(x[1])), 3, v, 'q');
        return [rule(['Il neige. → Il **ne** neige **pas**.', 'Devant une voyelle, **ne** devient **n’** : Il **n’**entre **pas**.']),
          sec('Entoure les deux petits mots qui disent « non ».', () => col(n.map((x, i) => { const tk = tokens(x[1]); return card(num(i) + circle(tk, tk.filter((w) => /^(ne|n’|pas)$/.test(w)), { h: 34, minW: 34, gap: 6, fs: 18, calc: 'négation:' + x[1] }), { pad: '5px 12px' }); }), 6)),
          sec('Écris ce qui manque pour dire « non ».', () => gapRows(g.map((x) => x[1].replace(/ ne /, ' [ne] ').replace(/ n’/, ' [n’]').replace(/ pas/, ' [pas]')), { w: 52, calc: 'négation' })),
          sec('« Quel » ou « Quelle » ? Entoure.', () => choose(rng, q.map(([s, r]) => ({ q: s, r, w: [r === 'Quel' ? 'Quelle' : 'Quel'] })), { beside: true, calc: 'quel' }))].join('');
      }
      if (level === 2) {
        const a = deal(B.NEG, 4, v, 'l2'), four = ['Quel', 'Quelle', 'Quels', 'Quelles'], q = jumble(rng, four.map((k) => nth(B.QUEL.filter((x) => x[1] === k), v)), (x) => x[1], v);
        return [rule('**ne** (ou **n’**) se place avant le verbe, **pas** après le verbe.'), sec('Écris le contraire à la forme négative.', () => change(a.slice(0, 2).map((x) => ({ a: x[0], k: x[1] })), { calc: 'négative' })),
          sec('Écris le contraire à la forme affirmative.', () => change(a.slice(2).map((x) => ({ a: x[1], k: x[0] })), { calc: 'affirmative' })),
          sec('Entoure le mot qui va avec le nom.', () => choose(rng, q.map(([s, r]) => ({ q: s, r, w: four.filter((x) => x !== r) })), { beside: true, calc: 'quel', cpad: 9, cfs: 16 }))].join('');
      }
      const L = ['négative', 'exclamative', 'ni l’une ni l’autre'], n = deal(B.NEG, 4, v, 'l3'), e = deal(B.NEXCL, 2, v, 'x');
      const ex = deal(B.EXCL, 2, v, 'e'); note('Exercice 1 : « ni l’une ni l’autre » = une phrase affirmative qui n’est pas exclamative.');
      return [rule(['La phrase **exclamative** montre une émotion. Elle finit par « **!** ».', '**Que** la soupe est bonne ! **Comme** elle est bonne ! **Quelle** bonne soupe !']),
        sec('Quelle est la forme de la phrase ? Entoure.', () => labels(rng, [[n[0][0], 2], [n[1][0], 2], [n[2][1], 0], [n[3][1], 0], [e[0], 1], [e[1], 1]], L, { calc: 'forme', cpad: 9, cfs: 15, ch: 30, gap: 5, pad: '4px 12px' })),
        sec('Transforme en phrase exclamative avec « que » ou « comme ».', () => change(ex.map((x) => ({ a: x[0], k: `${x[1]} ou ${x[2]}` })), { calc: 'exclamative' })), sec('Écris une phrase exclamative sur ton école.', () => lines(1, 12))].join('');
    },
  },
  /* ---------------------------------------------------------------- G2-055 */
  radical: {
    aim: 'Un verbe a deux parties : le radical, qui porte le sens, et la terminaison, qui change avec le sujet. L’enfant les sépare, puis il construit les formes du présent.',
    hint: { 1: 'Écrire les six formes de chanter au tableau et cacher la fin : ce qui reste est le radical.', 2: 'Pour trouver l’infinitif : « il faut… chanter ». La terminaison de l’infinitif est -er.', 3: 'L’enfant enlève -er, garde le radical, puis ajoute la terminaison du sujet.' },
    fn({ level, v }, rng, B) {
      const V = deal(B.ER, level === 3 ? 6 : 8, v, 'r' + level), th = (s) => `<span class="fr-t" data-dk-box data-fr-read="1" style="font-size:19px;line-height:24px">${X.esc(s)}</span>`, P0 = ['je', 'tu', 'elle', 'nous', 'vous', 'ils'];
      const form = (p, k) => elide(`${P0[p]} ${conj(k, 'présent', p)}`);
      if (level === 1) {
        const ps = rng.shuffle([1, 3, 4, 5]);
        return [rule(['nous **gagn**ons = **gagn** (le radical) + ons (la terminaison)', 'Le radical ne change pas : je **gagn**e, tu **gagn**es, ils **gagn**ent.']),
          sec('Sépare le verbe : écris le radical, puis la terminaison.', () => table(['le verbe', 'le radical', 'la terminaison'], V.slice(0, 4).map((k, i) => [num(i) + th(form(ps[i], k)), boxed(k.slice(0, -2), 150, `radical:${k}`), boxed(ENDS.présent[ps[i]], 110, `terminaison:${P0[ps[i]]}`)]), [280, 200, 180])),
          sec('Entoure la bonne terminaison.', () => choose(rng, [1, 3, 4, 5].map((p, i) => ({ q: elide(`${P0[p]} ${V[4 + i].slice(0, -2)}___`), r: ENDS.présent[p], w: X.key(V[4 + i]) % 2 ? { 1: ['ez', 'ent'], 3: ['ent', 'ez'], 4: ['es', 'ons'], 5: ['ons', 'es'] }[p] : { 1: ['ons', 'ent'], 3: ['es', 'ez'], 4: ['ons', 'ent'], 5: ['ez', 'es'] }[p] })), { beside: true, calc: 'terminaison' })),
          sec('Entoure les verbes qui ont le même radical que « nous dansons ».', () => { const R = ['je danse', 'vous dansez', 'ils dansent'], Z = nth([['nous dessinons', 'vous donnez'], ['tu dessines', 'nous donnons'], ['ils dessinent', 'je donne'], ['nous donnons', 'elle dessine'], ['tu donnes', 'vous dessinez']], v); const l = X.unpat(rng, [...R, ...Z], (x) => R.includes(x)); return circle(l, R, { h: 38, justify: 'space-between', gap: 6, fs: 18, minW: 100, calc: 'même radical' }); }), sec('Écris une phrase avec « nous dansons ».', () => lines(1, 12))].join('');
      }
      if (level === 2) {
        const ps = rng.shuffle([0, 1, 2, 3, 4, 5]);
        return [rule(['tu gagn**es** → radical : **gagn**, terminaison : **es**, infinitif : gagn**er**', 'L’infinitif est le nom du verbe : on le trouve dans le dictionnaire.']),
          sec('Complète le tableau.', () => table(['le verbe', 'le radical', 'la terminaison', 'l’infinitif'], V.slice(0, 6).map((k, i) => [num(i) + th(form(ps[i], k)), boxed(k.slice(0, -2), 120, `radical:${k}`), boxed(ENDS.présent[ps[i]], 84, `terminaison:${P0[ps[i]]}`), boxed(k, 140, `infinitif:${k}`)]), [215, 140, 130, 160])),
          sec('Trouve l’intrus : un mot n’est pas un verbe. Entoure-le.', () => choose(rng, deal([['chanter', 'danger', 'parler'], ['laver', 'escalier', 'jouer'], ['sauter', 'cahier', 'donner'], ['fermer', 'panier', 'coller'], ['porter', 'collier', 'danser'], ['marcher', 'papier', 'aider']], 2, v, 'i').map((x) => ({ q: 'Lequel n’est pas un verbe ?', c: x.join('+'), r: x[1], w: [x[0], x[2]] })), { beside: true, calc: 'intrus' })),
          sec('Écris deux formes du verbe « jouer », avec leur sujet.', () => lines(2, 12))].join('');
      }
      const ps = rng.shuffle([0, 1, 2, 3, 4, 5]);
      return [rule('gagn**er** : j’enlève **-er**, je garde **gagn**, j’ajoute la terminaison : nous **gagn**ons.'),
        sec('Construis le verbe au présent.', () => col(V.map((k, i) => card(`${num(i)}<span class="fr-t" data-dk-box data-fr-read="1" style="width:110px;font-size:18px;line-height:23px">${X.esc(k)}</span><span class="fr-t" data-dk-box style="font-size:18px;line-height:23px;color:${T.teal}">→</span><span style="flex:1;display:flex">${gaps(`${elide(P0[ps[i]] + ' ' + k).startsWith('j’') ? 'j’' : P0[ps[i]] + ' '}[${conj(k, 'présent', ps[i])}]`, { w: 170, calc: 'construis:' + k })}</span>`, { pad: '5px 12px' })), 6)),
        sec('Écris l’infinitif de chaque verbe.', () => grid(deal(B.ER, 10, v, 'inf').filter((k) => !V.includes(k)).slice(0, 4).map((k, i) => card(`${num(i)}${th(form([5, 3, 1, 4][i], k))}<span class="fr-t" data-dk-box style="font-size:18px;line-height:23px;color:${T.teal}">→</span>${boxed(k, 112, `infinitif:${k}`)}`, { w: 333, pad: '5px 9px', gap: 6 })), 2, 7)),
        sec('Choisis un verbe. Écris une phrase avec « nous » et une phrase avec « ils ».', () => lines(2, 12))].join('');
    },
  },
  /* ---------------------------------------------------------------- G2-056 */
  sujetverbe: {
    aim: 'Au pluriel, le verbe en -er prend -ent. On ne l’entend pas : il faut regarder le sujet. L’enfant relie le verbe à son sujet avant d’écrire la fin.',
    hint: { 1: 'Lire « il joue » et « ils jouent » à voix haute : on n’entend pas de différence. C’est le sujet qui parle.', 2: 'Faire tracer une flèche du verbe à son sujet avant d’écrire.', 3: 'Tout change ensemble : le déterminant, l’adjectif, le nom et le verbe.' },
    fn({ level, v }, rng, B) {
      const S = deal(B.SUJETS, level === 3 ? 6 : 9, v, 's' + level), sent = (x, pl) => `${pl ? x[1] : x[0]} ${conj(x[2], 'présent', pl ? 5 : 2)} ${x[3]}.`;
      if (level === 1) return [rule(['Le bébé pleur**e**. Les bébés pleur**ent**.', 'À l’oral, on n’entend pas **-ent**. À l’écrit, on regarde le sujet.']),
        sec('Lis la phrase. Le sujet, c’est un seul ou plusieurs ?', () => labels(rng, S.slice(0, 5).map((x, i) => [sent(x, (i + v) % 2), (i + v) % 2]), ['un seul', 'plusieurs'], { calc: 'nombre' })),
        sec('Entoure le verbe qui va avec le sujet.', () => choose(rng, S.slice(5, 9).map((x, i) => { const pl = [[1, 0, 0, 1], [0, 1, 1, 0], [1, 1, 0, 1]][v % 3][i], a = conj(x[2], 'présent', 2), b = conj(x[2], 'présent', 5); return { q: `${x[pl]} ___ ${x[3]}.`, r: pl ? b : a, w: [pl ? a : b], c: `${x[pl]}|${x[2]}` }; }), { beside: true, calc: 'accord' })), sec('Copie une phrase où le sujet est au pluriel. Souligne « -ent ».', () => lines(1, 12))].join('');
      if (level === 2) return [rule('Je cherche le sujet : **Qui est-ce qui** pleure ? Un seul : pleur**e**. Plusieurs : pleur**ent**.'),
        sec('Écris la fin du verbe : « e » ou « ent ».', () => gapRows(X.mix(rng, S.slice(0, 6).map((x, i) => [x, i % 2])).map(([x, pl]) => { const st = x[2].slice(0, -2); return `${x[pl]} ${st}[${pl ? 'ent' : 'e'}] ${x[3]}.`; }), { w: 60, calc: 'accord' })),
        sec('Écris la phrase au pluriel.', () => change(S.slice(6, 8).map((x) => ({ a: sent(x, 0), k: sent(x, 1), pic: x[4] })), { calc: 'pluriel' })), sec('Trace une flèche du verbe à son sujet dans chaque phrase.', () => X.p('Je relis : « Les » au début, « -s » au nom, « -ent » au verbe.', W, 17))].join('');
      const sp = (x, pl) => `${pl ? x[6] : x[5]} ${conj(x[2], 'présent', pl ? 5 : 2)} ${x[3]}.`;
      return [rule(['Le petit bébé pleur**e**. → L**es** petit**s** bébé**s** pleur**ent**.', 'Un gros chat → des gros chats : « gros » a déjà un « s ».'].slice(0, 1).concat('« gros » a déjà un « s » : il ne change pas au pluriel.')),
        sec('Écris toute la phrase au pluriel.', () => change(S.slice(0, 3).map((x) => ({ a: sp(x, 0), k: sp(x, 1), pic: x[4] })), { calc: 'pluriel', i: 12 })), sec('Maintenant, écris la phrase au singulier.', () => change(S.slice(4, 6).map((x) => ({ a: sp(x, 1), k: sp(x, 0) })), { calc: 'singulier', i: 12 })),
        sec('Relis chaque phrase. Coche.', () => boxes(['Le déterminant, l’adjectif et le nom vont ensemble.', 'Le verbe va avec son sujet.']))].join('');
    },
  },
  /* ---------------------------------------------------------------- G2-057 */
  accord: {
    units: () => ({ feminin: 'le féminin', pluriel: 'le pluriel', chaine: 'la chaîne complète' }),
    aim: 'Dans le groupe nominal, le déterminant, le nom et l’adjectif vont ensemble : c’est la chaîne d’accords. L’enfant écrit les marques du féminin et du pluriel, même quand on ne les entend pas.',
    hint: (unit, level) => ({ 1: 'Commencer par le nom : c’est lui qui commande. Puis regarder le déterminant et l’adjectif.', 2: 'Faire tracer les flèches du nom au déterminant et à l’adjectif : elles montrent la chaîne d’accords.', 3: `Demander à l’enfant d’expliquer chaque marque : « J’écris ${unit === 'feminin' ? 'e' : 's'} parce que… »` })[level],
    fn({ level, v, unit }, rng, B) {
      const C = deal(B.CHAINE, 5, v, unit + level);
      if (unit === 'feminin') {
        if (level === 1) return [rule('un cousin blond → une cousin**e** blond**e**. Au féminin, on ajoute souvent **-e**.'), sec('Entoure l’adjectif qui va avec le nom.', () => choose(rng, X.mix(rng, byKind(B.FEM1.map((x) => [...x, x[0].startsWith('une') ? 1 : 0]), (x) => x[3], 6, v), (x) => x[3]).map(([s, r, w]) => ({ q: s, r, w: [w] })), { beside: true, calc: 'accord' })),
          sec('Écris le « e » du féminin.', () => grid(C.slice(0, 4).map((c, i) => card(num(i) + gaps(marked(c[0], c[1]), { w: 34, calc: 'féminin', fs: 18 }), { w: 333, pad: '5px 9px' })), 2, 7)), sec('Copie un groupe nominal au féminin et ajoute la fin de la phrase.', () => lines(2, 12))].join('');
        if (level === 2) return [rule('un cousin blond → **une** cousin**e** blond**e** : tout le groupe change.'), sec('Écris le groupe nominal au féminin.', () => change(C.map((c) => ({ a: c[0], k: c[1] })), { calc: 'féminin', i: 12 })), sec('Choisis un groupe et écris une phrase.', () => lines(2, 12))].join('');
        const F = deal(B.PERS, 4, v, 'p'), A8 = deal(B.ADJ, 8, v, 'q'), A = A8.slice(0, 4);
        return [rule('Mon ami est **absent**. → Mon ami**e** est absent**e**. (Devant une voyelle : **mon** amie.)'), sec('Réécris la phrase au féminin.', () => change(F.map((n, i) => ({ a: `Le ${n[0]} est ${A[i][0]}.`.replace(/^Le (?=[aeiouh])/, 'L’'), k: `La ${n[1]} est ${A[i][1]}.`.replace(/^La (?=[aeiouh])/, 'L’') })), { calc: 'féminin', i: 12 })),
          sec('Écris les adjectifs au masculin.', () => grid(A8.slice(4, 8).map((a, i) => card(`${num(i)}${gaps(`${a[1]} → [${a[0]}]`, { w: 130, calc: 'masculin', fs: 18 })}`, { w: 333, pad: '5px 9px' })), 2, 7)), sec('Décris une amie : deux adjectifs, une phrase.', () => lines(1, 12))].join('');
      }
      if (unit === 'pluriel') {
        const P10 = deal(B.PLUR, 10, v, 'pl' + level), P = P10.slice(0, level === 2 ? 5 : 6);
        if (level === 1) return [rule('un chat noir → **des** chat**s** noir**s** : le nom et l’adjectif prennent **-s**.'), sec('Écris les marques du pluriel.', () => grid(P.map((x, i) => card(`${num(i)}${gaps(marked(x[0], x[1], true), { w: 34, calc: 'pluriel', fs: 18 })}`, { w: 333, pad: '5px 8px', gap: 6 })), 2, 7)),
          sec('Est-ce au singulier ou au pluriel ? Entoure.', () => labels(rng, P10.slice(6, 10).map((x, i) => [x[i % 2], i % 2]), ['singulier', 'pluriel'], { calc: 'nombre' })), sec('Écris un groupe nominal au pluriel et dessine-le.', () => row([lines(1, 12, { w: 420 }), `<div data-lc-open="1">${X.K.drawBox(240, 90, 'mon dessin')}</div>`], 14))].join('');
        if (level === 2) return [rule('**la** petite poule → **les** petite**s** poule**s** : trois mots, trois marques.'), sec('Écris le groupe nominal au pluriel.', () => change(P.map((x) => ({ a: x[0], k: x[1], pic: x[2] })), { calc: 'pluriel' })), sec('Trace les flèches de la chaîne d’accords.', () => X.p('Du nom vers le déterminant, puis du nom vers l’adjectif.', W, 17))].join('');
        const h = deal(B.PHRG, 4, v, 'h');
        return [rule('Je cherche le **nom**, je regarde le **déterminant**, puis j’accorde l’**adjectif**.'), sec('Écris le groupe au pluriel dans la phrase.', () => col(h.map((x, i) => card(X.col(row([num(i), `<span class="fr-t" data-dk-box data-fr-read="1" style="font-size:17px;line-height:22px;color:${T.teal}">${X.esc(x[2])}</span>`], 8) + gaps(x[0].replace('[___]', `[${x[1]}]`), { w: 250, calc: 'pluriel:' + x[2] }), 5), { pad: '6px 12px' })), 7)),
          sec('Écris le groupe nominal au singulier.', () => change(P.slice(0, 3).map((x) => ({ a: x[1], k: x[0] })), { calc: 'singulier' }))].join('');
      }
      const L4 = ['masculin singulier', 'féminin singulier', 'masculin pluriel', 'féminin pluriel'];
      if (level === 1) return [rule(['un cousin blond · une cousin**e** blond**e**', 'des cousin**s** blond**s** · des cousin**es** blond**es**']), sec('Complète la chaîne : féminin, pluriel, féminin pluriel.', () => col(C.slice(0, 3).map((c, i) => { return card(X.col(row([num(i), t(c[0], 18)], 8) + `<div style="display:flex;gap:14px;flex-wrap:wrap;row-gap:4px">${[1, 2, 3].map((k) => gaps(marked(c[0], c[k], k > 1), { w: 40, calc: 'chaîne', fs: 18 })).join('')}</div>`, 5), { pad: '7px 12px' }); }), 7)),
        sec('Choisis un groupe nominal et écris une phrase.', () => lines(2, 12))].join('');
      if (level === 2) return [rule('un cousin blond → une cousin**e** blond**e** → des cousin**es** blond**es**'), sec('Écris le groupe au féminin, puis au féminin pluriel.', () => col(C.slice(0, 4).map((c, i) => X.col(row([num(i), t(c[0], 18)], 8) + row([written(c[1], lines(1, 11, { w: 331, margin: 14 }), 'chaîne:' + c[0]), written(c[3], lines(1, 11, { w: 331, margin: 14 }), 'chaîne:' + c[0])], 13), 4)), 8)),
        sec('Le nom commande. Écris le nom qui commande dans ton premier groupe.', () => written(C[0][1].split(' ').find((w) => /^(voisine|amie|marchande|cousine|cliente|ourse|invitée|lapine|renarde)$/.test(w)), lines(1, 12), 'nom:' + C[0][1]))].join('');
      return [rule(['une cousin**e** blond**e** : féminin singulier', 'des cousin**s** blond**s** : masculin pluriel']), sec('Entoure le genre et le nombre.', () => labels(rng, [0, 1, 2, 3].map((k, i) => [C[i][k], k]), L4.map((x) => x.replace('masculin', 'masc.').replace('féminin', 'fém.').replace('singulier', 'sing.').replace('pluriel', 'plur.')), { calc: 'genre et nombre', cpad: 8, cfs: 15, keyText: (s, k) => L4[k] })),
        sec('Remonte la chaîne : écris le groupe au masculin singulier.', () => change([C[4], C[0]].map((c) => ({ a: c[3], k: c[0] })), { calc: 'chaîne', i: 12 })), sec('Écris une phrase avec un groupe au féminin pluriel. Trace les flèches.', () => lines(2, 12))].join('');
    },
  },
  /* ---------------------------------------------------------------- G2-058 */
  contrainte: {
    aim: 'L’enfant change une seule chose dans un texte (Léo devient Léa, il devient ils, un personnage arrive) et suit tous les mots qui changent avec elle.',
    hint: { 1: 'Lire le texte transformé à voix haute avant d’écrire : l’oreille aide déjà pour « petite » et « bavarde ».', 2: 'Repérer d’abord les verbes, puis les pronoms. « ils » demande -ent, « ils ont », « ils sont ».', 3: 'Tout ajout qui tient dans l’histoire est juste. Vérifier que la suite du texte a encore du sens.' },
    fn({ level, v }, rng, B) {
      const x = nth(B.RECRIT[level], v);
      if (level === 1) {
        const A = x.a.split(' '), Z = x.b.split(' '), n = x.who[0].split(' ').length;
        const g = Z.map((w, i) => { if (i < n || w === A[i] || /^(ma|la)$/i.test(w)) return w; const m = /^([\p{L}’]+)(.*)$/u.exec(w); return `[${m[1]}]${m[2]}`; }).join(' ');
        return [sec(`Lis le texte sur ${/^(Le|Mon) /.test(x.who[0]) ? x.who[0].charAt(0).toLowerCase() + x.who[0].slice(1) : x.who[0]}.`, () => X.text('', [x.a], { fs: 20 })), sec(`Réécris : « ${x.who[1]} » remplace « ${x.who[0]} ». Complète.`, () => gapText(g, { w: 112, fs: 20, lh: 42, calc: 'réécris' })),
          sec('Copie la première phrase du nouveau texte.', () => lines(2, 12)), sec('Pourquoi as-tu ajouté des « e » ? Écris ta raison.', () => { note('Exercice 4 : parce que le personnage est une fille ou une femme ; l’adjectif se met au féminin.'); return lines(1, 12); })].join('');
      }
      if (level === 2) return [rule(`« **${x.who[0]}** » devient « **${x.who[1]}** ». Les verbes changent aussi.`), sec('Souligne tous les mots qui vont changer.', () => written(x.ch, X.text('', [x.a], { fs: 20 }), 'change')), sec('Réécris le texte.', () => written(x.b, lines(6, 12), 'réécris')), sec('Relis. Coche.', () => boxes(['Tous les verbes vont avec le nouveau sujet.', 'J’ai gardé tous les mots.']))].join('');
      return [sec('Lis le texte.', () => X.text('', [x.a], { fs: 20 })), sec(`Ajoute ${x.add}. Prépare ton idée.`, () => { note(`Exemple d’ajout, ${x.at} : « ${x.ex} »`); return col([X.begin('Qui ou quoi ?', 130), X.begin('Où dans le texte ?', 170)], 6); }), sec('Réécris le texte avec ton ajout.', () => lines(6, 11)), sec('Relis. Coche.', () => boxes(['Mon ajout va avec l’histoire.', 'La fin a encore du sens.']))].join('');
    },
  },
  /* ---------------------------------------------------------------- G2-059 */
  temps: {
    units: (B) => Object.fromEntries(Object.entries(B.TEMPS).map(([k, x]) => [k, x.name])),
    aim: 'L’enfant apprend un temps du verbe à la fois : il regarde le modèle, conjugue avec chaque pronom, puis écrit la forme juste dans une phrase.',
    hint: (unit, level) => ({ 1: 'Laisser le modèle visible. Faire dire la phrase entière avec le verbe trouvé.', 2: 'Faire réciter la conjugaison avant d’écrire, puis comparer avec le tableau de la classe.', 3: `Sans modèle. L’enfant justifie : « J’écris ${/^futur/.test(unit) ? '-ront' : /^passe/.test(unit) ? 'ont' : '-aient'} parce que le sujet est au pluriel. »` })[level],
    fn({ level, v, unit }, rng, B) {
      const U = B.TEMPS[unit], te = U.t, er = U.kind === 'er', pool = er ? B.PH : te === 'passé composé' ? B.PHEAPC : B.PHEA;
      const need = [0, 1, 2, 3, 4, 5], pick6 = need.map((p, i) => { const l = deal(pool.filter((x) => x[1] === p), 1, v + level - 1, 't'); return l[0]; });
      const when = (x, i) => (Array.isArray(U.when) ? U.when[(i + v) % U.when.length] : U.when[x[2]][(i + v) % 2]);
      const sent = (x, i, g) => { const f = conj(x[2], te, x[1]), s = x[0] === 'je' && /^[aeéiouh]/.test(f) ? 'j’' : x[0] + ' '; return `${when(x, i)} ${s}${g ? '[' + f + ']' : f} ${x[3]}.`; };
      const model = er ? 'chanter' : 'être', mv = er ? ['chanter'] : ['être', 'avoir'];
      const cut = (k, p) => { const f = conj(k, te, p); if (!er) return `**${f}**`; if (te === 'passé composé') { const [a, b] = f.split(' '); return `**${a}** ${b.slice(0, -1)}**é**`; } const st = te === 'futur' ? k : k.slice(0, -2); return `${st}**${f.slice(st.length)}**`; };
      const box = () => rule(mv.map((k) => ['je', 'tu', 'il', 'nous', 'vous', 'elles'].map((q, p) => (q === 'je' && /^[aeéiouh]/.test(conj(k, te, 0)) ? 'j’' : q + ' ') + cut(k, p))).flatMap((l) => (er ? [l.slice(0, 3).join(' · '), l.slice(3).join(' · ')] : [l.join(' · ')])), er ? 17 : 16);
      const tname = { imparfait: 'à l’imparfait', futur: 'au futur', 'passé composé': 'au passé composé' }[te];
      if (level === 1) {
        const rows = X.mix(rng, pick6.map((x, i) => [x, i]), () => 0).map(([x], i) => { const r = conj(x[2], te, x[1]), alt = need.filter((p) => p !== x[1]).map((p) => conj(x[2], te, p)).filter((f, k, l) => f !== r && l.indexOf(f) === k); const w = near(te, x[1]).map((p) => conj(x[2], te, p)).filter((f) => f !== r); const s = sent(x, i, true); return { q: s.replace(/\[.*\]/, '___'), c: `${x[0]}|${x[2]}|${te}`, r, w: [...new Set([...w, ...alt])].slice(0, 2) }; });
        return [box(), sec('Entoure la bonne forme du verbe.', () => choose(rng, rows, { calc: 'conjugue', gap: 5, ch: 32 })), sec(`Copie une phrase ${tname}. Souligne le verbe.`, () => lines(1, 12))].join('');
      }
      const V = er ? deal(B.ER.filter((x) => !/^[aeéiouh]/.test(x)), 2, v, 'tb' + level) : ['être', 'avoir'], tab = (k, w) => col(need.map((p) => { const f = conj(k, te, p), j = p === 0 && /^[aeéiouh]/.test(f); return row([`<span class="fr-t" data-dk-box data-fr-read="1" style="width:92px;font-size:17px;line-height:22px;text-align:right">${j ? 'j’' : PRON[p]}</span>`, boxed(f, w, `conjugue:${j ? 'je' : PRON[p]}|${k}|${te}`, 32)], 7); }), 5);
      const vfs = { w: te === 'passé composé' ? 132 : 112, calc: 'conjugue', fs: 17 }; const tables = () => row(V.map((k) => { const h = `<span class="fr-t" data-dk-box data-fr-read="1" style="font-size:18px;line-height:23px;color:${T.teal};text-align:center">${X.esc(k)}</span>`; return `<div style="width:333px;display:flex;flex-direction:column;gap:5px">${h}${tab(k, 200)}</div>`; }), 9, 'align-items:flex-start;');
      const ends = te === 'passé composé' ? '**avoir** au présent + le participe : j’**ai** chant**é**, j’**ai** **été**, j’**ai** **eu**' : te === 'futur' ? 'Au futur, les terminaisons sont : -**ai**, -**as**, -**a**, -**ons**, -**ez**, -**ont**.' : 'À l’imparfait, les terminaisons sont : -**ais**, -**ais**, -**ait**, -**ions**, -**iez**, -**aient**.';
      if (level === 2) return [rule(ends), sec(`Conjugue les deux verbes ${tname}.`, tables), sec('Écris le verbe dans la phrase.', () => gapRows([pick6[3], pick6[5], pick6[2], pick6[1]].map((x, i) => ({ s: sent(x, i, true), hint: x[2] })), vfs)), sec(`Écris une phrase ${tname} avec « nous ».`, () => lines(1, 12))].join('');
      const other = { imparfait: 'futur', futur: 'imparfait', 'passé composé': 'futur' }[te], four = deal(pool, 6, v, 'int').slice(0, 4), odd = four[v % 4], P0 = (x, q) => { const f = conj(x[2], q, x[1]); return up(x[0] === 'je' && /^[aeéiouh]/.test(f) ? 'j’' + f : x[0] + ' ' + f) + ' ' + x[3] + '.'; };
      return [sec(`Conjugue ${tname}, sans modèle.`, tables), sec('Écris le verbe dans la phrase.', () => gapRows([pick6[0], pick6[4]].map((x, i) => ({ s: sent(x, i, true), hint: x[2] })), vfs)),
        sec(`Une phrase n’est pas ${tname}. Entoure son verbe.`, () => { const L = four.map((x) => [P0(x, x === odd ? other : te), x === odd ? 1 : 0]), i = L.findIndex((x) => x[1]); L.splice((v + 1) % 4, 0, L.splice(i, 1)[0]); return X.card(col(L.map(([s, bad], k) => { const n = num(k); return row([n, bad ? written(s, t(s, 18), `intrus:${te}`) : t(s, 18)], 9); }), 3), W, 'auto', 'padding:7px 13px;'); }), sec(`Écris une phrase ${tname}.`, () => lines(1, 12))].join('');
    },
  },
  /* ---------------------------------------------------------------- G2-060 */
  changetemps: {
    units: (B) => Object.fromEntries(Object.entries(B.CHANGE).map(([k, x]) => [k, x.name])),
    aim: 'Hier, aujourd’hui, demain : l’enfant change le moment de la phrase, et le verbe change avec lui. Le sujet reste le même.',
    hint: { 1: 'Entourer d’abord le mot qui dit quand. Puis dire la phrase à voix haute.', 2: 'Trouver l’infinitif du verbe, puis le conjuguer au temps demandé.', 3: 'Souligner les quatre verbes avant de réécrire. Le reste du texte ne change pas.' },
    fn({ level, v, unit }, rng, B) {
      const C = B.CHANGE[unit], to = C.to, asc = (te) => `${C.w[te]} …`;
      if (level === 1) {
        const R = byKind(B.WHEN[unit], (x) => x[4], 5, v), tm = ['passé', 'présent', 'futur'], past = (te) => (te === 'imparfait' || te === 'passé composé' ? 0 : te === 'présent' ? 1 : 2), nT = unit === 'imparfait-futur' ? 3 : 2;
        return [rule(unit === 'imparfait-futur' ? ['**Autrefois**, je chant**ais**. **Maintenant**, je chant**e**. **Demain**, je chanter**ai**.', 'Le petit mot du temps aide à choisir le verbe.'] : ['**Hier**, j’**ai** chant**é**. **Maintenant**, je chant**e**.', 'Le petit mot du temps aide à choisir le verbe.']),
          sec('Entoure le verbe qui va avec le mot du temps.', () => choose(rng, X.mix(rng, R, (x) => x[4]).map(([w, s, p, k, r, z]) => ({ q: join(`${w} ${s}`, conj(k, r, p), conj(k, z, p)), r: conj(k, r, p), w: [conj(k, z, p)], c: `${w}|${s}|${k}` })), { calc: 'temps', gap: 5, beside: false })),
          sec(nT === 3 ? 'Passé, présent ou futur ? Entoure.' : 'Passé ou présent ? Entoure.', () => labels(rng, dealKinds([['hier soir', 'autrefois', 'il y a longtemps', 'la semaine dernière'], ['en ce moment', 'maintenant', 'à cet instant'], ['demain matin', 'bientôt', 'l’an prochain', 'la semaine prochaine']].slice(0, nT), nT === 3 ? [1, 1, 1] : [2, 1], v), tm.slice(0, nT), { calc: 'moment', gap: 5, pad: '4px 12px' }))].join('');
      }
      if (level === 2) {
        const S = deal(C.s, 4, v, unit), te = (i) => to[i % to.length];
        return [rule(to.length > 1 ? 'Je cherche l’infinitif. **Autrefois** → imparfait, **demain** → futur.' : '**Hier** → passé composé : **avoir** au présent + le participe.'),
          sec('Réécris la phrase avec le nouveau mot du temps.', () => change(S.map((s, i) => ({ a: up(inTense(s, 'présent')), lab: asc(te(i)), k: `${C.w[te(i)]} ${inTense(s, te(i))}` })), { calc: 'temps', i: 12, n: 1 })), sec('Écris ce que tu fais aujourd’hui, puis ce que tu ' + (to.length > 1 ? 'feras demain.' : 'as fait hier.'), () => lines(2, 12)), sec('Relis. Coche.', () => boxes(['Le verbe va avec le mot du temps.', 'Le sujet n’a pas changé.']))].join('');
      }
      const s = nth(C.txt, v), te = to[(v + 1) % to.length];
      return [rule(`Le texte est au **présent**. Réécris-le ${{ imparfait: 'à l’**imparfait**', futur: 'au **futur**', 'passé composé': 'au **passé composé**' }[te]}. Commence par « **${C.w[te]}** ».`), sec('Lis le texte et souligne les quatre verbes.', () => written([...s.matchAll(/\{(\d):([^}]+)\}/g)].map((m) => conj(m[2], 'présent', +m[1])).join(', '), X.text('', [inTense(s, 'présent')], { fs: 20 }), 'verbes')),
        sec('Réécris le texte.', () => written(`${C.w[te]} ${low(inTense(s, te))}`, lines(6, 12), 'temps:' + te)), sec('Relis. Coche.', () => boxes(['J’ai changé les quatre verbes.', 'J’ai gardé tous les autres mots.']))].join('');
    },
  },
  /* ---------------------------------------------------------------- G2-061 */
  niveaux: {
    aim: 'On ne parle pas de la même façon à un copain, à la maîtresse ou au maire. L’enfant reconnaît le mot familier, courant ou soutenu, et choisit ce qui convient à la personne.',
    hint: { 1: 'Aucun mot n’est « interdit » ici : la question est « à qui est-ce que je parle ? »', 2: 'Soutenu ne veut pas dire « mieux » : c’est la langue des livres, des poèmes et des discours.', 3: 'Plusieurs phrases polies sont justes. Vérifier : ne … pas est complet, « vous », pas de mot familier. Si l’école se tutoie, prendre le maire pour exemple.' },
    fn({ level, v }, rng, B) {
      const N = B.NIVEAUX, sit = (n) => choose(rng, deal(B.SITU, n, v + level - 1, 's').map((x) => ({ q: x.s, r: x.r, w: [x.w] })), { vertical: true, cfs: 16, cgap: 5, calc: 'situation' });
      if (level === 1) { const a = deal(N, 6, v, 'n1'); return [rule(['**Familier** : avec les copains, en famille. On rigole !', '**Courant** : avec tout le monde, à l’école. On rit !']), sec('Familier ou courant ? Entoure.', () => labels(rng, a.map((x, i) => [x[i % 2], i % 2]), ['familier', 'courant'], { calc: 'niveau', gap: 5, pad: '5px 12px' })), sec('Que dis-tu ? Entoure la phrase qui convient.', () => sit(2))].join(''); }
      if (level === 2) { const a = deal(N, 4, v, 'n2'), w = rng.shuffle(a.flat()).map((x) => x.replace(/ /g, X.NB)); return [rule('rigoler (**familier**), rire (**courant**), s’esclaffer (**soutenu**, comme dans les livres)'), sec('Range les mots : quatre par colonne.', () => col([bank(w), columns(['familier', 'courant', 'soutenu'], [0, 1, 2].map((k) => a.map((x) => x[k])), 4, { i: 11 })], 8)), sec('Que dis-tu ? Entoure la phrase qui convient.', () => sit(2))].join(''); }
      const a = deal(B.POLI, 3, v, 'p');
      return [rule('À la directrice, au maire, à une personne que je ne connais pas : je dis « **vous** », j’écris « **ne … pas** » en entier et je choisis des mots **courants**.'), sec('Réécris la phrase pour parler à la directrice.', () => change(a.map((x) => ({ a: x[0], k: x[1] })), { calc: 'poli', i: 12 })),
        sec('Quel mot veut dire la même chose ? Entoure le mot courant.', () => choose(rng, deal(N, 3, v, 'n3').map((x, i, l) => ({ q: x[2], r: x[1], w: [x[0], N[(N.indexOf(x) + 3) % N.length][1]] })), { beside: true, calc: 'courant', cfs: 16 })), sec('Tu écris au maire pour demander un banc dans la cour. Commence ta phrase.', () => lines(2, 12))].join('');
    },
  },
  /* ---------------------------------------------------------------- G2-062 */
  types: {
    aim: 'Trois types de phrases : déclarative (je raconte, je dis), interrogative (je demande), impérative (je donne un ordre ou un conseil). L’enfant regarde le sens, le verbe et le signe de la fin.',
    hint: { 1: 'Jouer la phrase : raconter, demander, donner un ordre. Le ton change, et le corps aussi.', 2: 'Un ordre n’a pas de sujet : « Range ta chambre. » Le verbe est le premier mot.', 3: 'Pour l’ordre, « tu ranges » perd le « s » : « Range ! ». Pour la question, accepter aussi « Ranges-tu ta chambre ? ».' },
    fn({ level, v }, rng, B) {
      const D = B.TYPES, L = ['déclarative', 'interrogative', 'impérative'];
      const r = rule(['**déclarative** : je raconte. La pluie tombe.', '**interrogative** : je demande. Est-ce qu’il pleut ?', '**impérative** : je donne un ordre ou un conseil. Prends ton manteau.']);
      if (level === 1) return [r, sec('Que fait la personne qui parle ? Entoure.', () => labels(rng, dealKinds([D.d, D.i, D.o], [2, 2, 2], v), ['elle raconte', 'elle demande', 'elle ordonne'], { calc: 'type', cpad: 8, cfs: 15, gap: 5, fs: 17 })), sec('Pose une question à ton voisin ou à ta voisine.', () => lines(1, 12)), sec('Donne-lui un conseil.', () => lines(1, 12))].join('');
      if (level === 2) { const q = deal(D.tr, 2, v, 'tr'); return [r, sec('Quel est le type de la phrase ? Entoure.', () => labels(rng, dealKinds([D.d, D.i, D.o], [2, 1, 3], v + 2, ''), L, { calc: 'type', cpad: 8, cfs: 15, gap: 5, fs: 17 })), sec('Transforme en question avec « est-ce que ».', () => change(q.map((x) => ({ a: x[0], k: x[1] })), { calc: 'question' }))].join(''); }
      const q = deal(D.tr, 5, v, 'tr3'), z = dealKinds(D.z, v % 2 ? [2, 1, 1] : [1, 1, 2], v, 'z');
      return [rule('Verbe en **-er** : l’ordre avec « tu » s’écrit sans « **s** » : tu marche**s** → March**e** !'), sec('Attention aux pièges ! Quel est le type de la phrase ?', () => labels(rng, z, L, { calc: 'type', cpad: 8, cfs: 15, ch: 30, gap: 5, fs: 17, pad: '4px 12px' })), sec('Écris la question, puis l’ordre.', () => col(q.slice(0, 2).map((x, i) => X.col(row([num(i), t(x[0], 18)], 8) + written(`${x[1]} ${x[2]}`, lines(2, 11, { margin: 24 }), 'question et ordre:' + x[0]), 4)), 8)),
        sec('Transforme cet ordre en phrase déclarative.', () => change(q.slice(2, 3).map((x) => ({ a: x[2], lab: x[0].split(' ')[0] + ' …', k: x[0] })), { calc: 'déclarative' }))].join('');
    },
  },
};

/* ------------------------------------------------------------------ helpers of the modes */
/** n gap sentences of a two- or three-way bank, every spelling at least once */
function two(U, n, v, ways) { return byKind(U.q, (x) => x[1], n, v).map(([q, r]) => ({ q, r, w: U.opts.filter((o) => o !== r) })); }
/** rows in an order without a pattern: no three alike in a row, no strict turn-taking; the copies walk through the possible orders */
function jumble(rng, rows, kindOf, v) {
  const kinds = [...new Set(rows.map(kindOf))].sort(), n = rows.length;
  const plain = (k) => k.some((q, i) => i > 1 && q === k[i - 1] && q === k[i - 2]) || (kinds.length < n && k.every((q, i) => i < kinds.length || q === k[i - kinds.length])) || (kinds.length === n && k.every((q, i) => q === kinds[i]));
  if (n > 6) { let l = rows; for (let i = 0; i < 80; i++) { l = rng.shuffle(rows.slice()); if (!plain(l.map(kindOf)) && !l.some((x, j) => j && kindOf(x) === kindOf(l[j - 1]))) break; } return l; }
  const all = [], left = kinds.map((k) => rows.filter((x) => kindOf(x) === k).length);
  (function go(k) { if (k.length === n) { if (!plain(k)) all.push(k); return; } kinds.forEach((q, i) => { if (left[i]) { left[i]--; go([...k, q]); left[i]++; } }); })([]);
  if (!all.length) return rows;
  const by = {}; rows.forEach((x) => (by[kindOf(x)] = by[kindOf(x)] || []).push(x));
  return all[(v * (all.length % 7 ? 7 : 5)) % all.length].map((q) => by[q].shift());
}
/** n entries, the kinds as even as possible, dealt per kind so that copies walk through the bank */
function byKind(pool, kindOf, n, v) {
  const kinds = [...new Set(pool.map(kindOf))], by = kinds.map((k) => pool.filter((x) => kindOf(x) === k)), cap = Math.ceil(n / kinds.length), order = kinds.map((k, i) => (i + v) % kinds.length), out = [];
  for (let c = 0; out.length < n && c < 30; c++) for (const k of order) if (out.length < n && c < by[k].length) out.push(by[k][((v - 1) * cap + c) % by[k].length]);
  return out;
}
/** the persons whose endings children confuse with p */
const near = (te, p) => (te === 'futur' ? [[2, 4], [2, 5], [0, 1], [5, 4], [0, 3], [3, 1]] : te === 'imparfait' ? [[2, 5], [2, 5], [0, 5], [4, 5], [3, 0], [2, 0]] : [[1, 3], [2, 5], [1, 5], [5, 4], [3, 1], [3, 2]])[p];
/** 'un voisin bavard' + its form → the form with its new letters in [ ]; plural: the endings in full */
function marked(a, b) {
  const A = a.split(' '), Z = b.split(' ');
  return Z.map((w, i) => { const k = A[i]; return i && k && w !== k && w.startsWith(k) ? `${k}[${w.slice(k.length)}]` : w; }).join(' ');
}
const tokens = (s) => s.replace(/n’/g, 'n’ ').replace(/[.]$/, '').split(' ').filter(Boolean);
/** « je » before a gap: j’ when both forms start with a vowel; a mixed pair would give the answer away and is refused */
function join(s, a, b) { if (!/\bje ___/.test(s)) return s; const f = (x) => /^[aeéiouh]/.test(x); if (f(a) !== f(b)) throw new Error('je/j’ gives the answer: ' + s); return f(a) ? s.replace('je ___', 'j’___') : s; }
const low = (s) => (/^(Je|Tu|Il|Elle|Nous|Vous|Ils|Elles|La|Le|Les|J’)/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);

/* ------------------------------------------------------------------ the type */
const unitsOf = (M, B = BANK) => (M.units ? M.units(B) : null);
function makePageType(def) {
  const M = MODES[def.mode], U = unitsOf(M), ids = U ? Object.keys(U) : null;
  const spec = {
    id: def.id, slug: def.slug, gradeBand: 'G2', assetClass: 'worksheet', exerciseType: def.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['fr'], difficulty: { 1: {}, 2: {}, 3: {} }, i18n: def.i18n, skillSentence: def.skillSentence,
    build({ difficulty, unit }, ctx) {
      const u = ids ? unit || ids[0] : null; if (ids && !ids.includes(u)) throw new Error(`${def.id}: no unit ${u}`);
      return X.page({ mode: def.mode, fn: M.fn, aim: M.aim, hint: M.hint, title: ids ? `${def.short} (${U[u]})` : def.short }, def.bank || BANK, { difficulty, unit: u }, ctx);
    },
    verify: X.verify, levelSetWords: X.levelSetWords,
  };
  if (ids) spec.unitAxis = { applicable: true, units: () => ids, exemplar: () => ids[0], tokens: (u) => ({ U: up(U[u]), L: U[u].length > 24 ? U[u].replace(/ /g, X.NB).replace(/\u00a0(?=(des|au)\u00a0)/, ' ').replace(/-er$/, '-\u2060er') : U[u].replace(/ /g, X.NB), UNIT: U[u] }), word: (u) => U[u] };
  return spec;
}
module.exports = { makePageType, MODES, BANK, conj, ENDS, IRR, TENSES, inTense, elide, tokens, marked, byKind };
