/**
 * _fr-lit-k-modes-a.js: French grande section pages, part 1 (batch fr-lit-k, 2026-12-22): the first name, polite words, the
 * talking rules, noises, voices, sitting to write, words and syllables, verbs to mime, the book, the way of writing, a story.
 * mode(level, rng, ctx) -> { html, meta, extraPages }. Words: data/literacy/fr-lit-k.js, stories: fr-lit-k-textes.js.
 */
'use strict';
const K = require('./_fr-lit-k-kit.js');
const D = require('../../../data/literacy/fr-lit-k.js');
const X = require('../../../data/literacy/fr-lit-k-textes.js');
const { FA, W, T, esc, cell, choose, tableOf, order, heard, deal, spots, queue, pairOf, nth, rows, draw, drawRow, label, small, word, page, list, optCell, withRight, pic, box, BUT, NOMS, FAIRE, LIRE, CLE } = K;
const but = (text) => ({ label: BUT, text }), faire = (text) => ({ label: FAIRE, text }), cle = (a) => ({ label: CLE, text: Array.isArray(a) ? list(a) : a }), lire = (a, l = LIRE) => ({ label: l, text: Array.isArray(a) ? a.join('\n') : a, aloud: true }), noms = (text) => ({ label: NOMS, text, small: true });
const M = {};

/* ---------------------------------------------------------------- K-921 mon prénom */
const tag = (s, px = 30) => `<span class="vk-word" data-dk-box style="font-size:${px}px;line-height:${px + 6}px;letter-spacing:.04em">${esc(s)}</span>`;
const nameOpt = (s) => ({ w: s, html: () => tag(s, 27) });
const own = (txt, h) => `<div style="display:flex;align-items:center;gap:12px;width:${W}px;flex-shrink:0">${label(txt)}<div class="vk-draw" data-dk-box style="flex:1 1 0;height:${h}px;border-style:solid;border-color:${T.teal}"></div></div>`;
M.prenom = (lv, rng, ctx) => {
  if (lv < 3) {
    const n = lv === 1 ? 3 : 4, k = 3, sets = deal(D.SETS, n, ctx, 'prenom' + lv), pos = spots(n, k, ctx, 'prenom' + lv), r = K.makeRng('flk|prenom|' + lv + '|' + pairOf(ctx).p);
    const others = queue(D.SETS.filter((s) => !sets.includes(s)), ctx, 'prenom-x' + lv);
    const L = sets.map((s, i) => { const a = lv === 1 ? s[pairOf(ctx).half] : r.shuffle(s.slice())[0], x = lv === 1 ? [others[(2 * i) % others.length][0], others[(2 * i + 1) % others.length][1]] : s.filter((q) => q !== a); return { a, lead: () => cell(tag(a, 27), `flex:1 1 0;background:${T.tealSoft};border-color:${T.tealSoft}`), opts: withRight(nameOpt(a), rng.shuffle(x).map(nameOpt), pos[i]) }; });
    const alpha = `<div style="display:grid;grid-template-columns:repeat(13,1fr);gap:5px;width:${W}px;flex-shrink:0">${[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((c) => `<div class="vk-cell vk-white" data-dk-box style="height:46px;border-width:1.6px">${tag(c, 26)}</div>`).join('')}</div>`;
    const html = own('Mon prénom', 92) + rows(L, { k, leadW: 158, avail: lv === 1 ? 292 : 316 }) + (lv === 2 ? label('Les lettres de mon prénom') + alpha + draw('', 100) : draw('C’est moi !', 220));
    return page('Mon prénom', html, { mots: sets.map((s, i) => L[i].a) }, [
      but(lv === 1 ? 'L’enfant reconnaît son prénom et retrouve deux étiquettes pareilles, écrites en capitales.' : 'L’enfant reconnaît un prénom parmi d’autres qui commencent par la même lettre : il regarde toutes les lettres, pas seulement la première.'),
      faire('Écrivez le prénom de l’enfant en capitales d’imprimerie dans le cadre du haut : c’est son modèle. ' + (lv === 1 ? 'Dans chaque ligne, l’enfant pose le doigt sur l’étiquette bleue, cherche la même à droite et l’entoure. En bas, il se dessine.' : 'Dans chaque ligne, il cherche l’étiquette pareille à la bleue et l’entoure. Puis il cherche, dans l’alphabet, chaque lettre de son prénom et l’entoure ; l’accent ne change pas la lettre. En bas, il écrit son prénom comme il sait, puis il se dessine.')),
      lire([...L.map((l, i) => `Ligne ${i + 1} : Sur l’étiquette bleue, il est écrit « ${cap(l.a)} ». Où est la même étiquette ?`), 'Combien de lettres a ton prénom ? Par quelle lettre commence-t-il ?']),
      cle(L.map((l) => l.a)), faire2('Chaque enfant dit : « Je m’appelle… » Il montre une lettre qu’il partage avec un camarade.')]);
  }
  const names = deal(D.SETS.flat().filter((s) => s.length >= 4 && s.length <= 5 && new Set(s).size === s.length), 2, ctx, 'prenom3', (x, out) => !out.some((o) => o.length === x.length));
  const B = names.map((s, i) => { const o = order({ ctx, seq: [...s].map((c) => ({ id: c, w: c, html: () => tag(c, 40) })), cols: s.length, ph: 48, step: 5, first: i, w: W }); return { s, o, html: `<div style="display:flex;align-items:center;gap:12px;flex-shrink:0">${label('Le modèle')}<div class="vk-cell" data-dk-box style="padding:4px 18px;background:${T.tealSoft};border-color:${T.tealSoft}">${tag(s, 32)}</div></div>` + o.html }; });
  const html = B.map((b) => b.html).join('') + own('Mon prénom', 92) + label('J’écris mon prénom') + draw('', 100) + draw('', 90);
  return page('Mon prénom', html, { mots: names }, [
    but('L’enfant remet les lettres d’un prénom dans l’ordre, de gauche à droite, puis il écrit son propre prénom d’après un modèle.'),
    faire('L’enfant regarde le modèle et écrit 1 sous la première lettre, 2 sous la deuxième, et ainsi de suite. Écrivez ensuite son prénom en capitales dans le cadre : il l’écrit dans le grand cadre du dessous, puis une deuxième fois sans regarder. Montrez où commence chaque lettre.'),
    lire(B.map((b, i) => `Ligne ${i + 1} : Voici le prénom « ${cap(b.s)} ». Ses lettres sont mélangées. Quelle lettre est la première ?`)), cle(B.map((b) => `${b.s} : ${b.o.shown.map((ix) => `${[...b.s][ix]} = ${ix + 1}`).join(', ')}`)),
    faire2('Découpez les lettres du prénom de l’enfant : il les mélange, les remet dans l’ordre et compare avec son étiquette.')]);
};
const cap = (s) => s[0] + s.slice(1).toLowerCase();
const faire2 = (text) => ({ label: 'Et ensuite', text });

/* ---------------------------------------------------------------- K-922 saluer, remercier, tu et vous */
M.salutations = (lv, rng, ctx) => {
  if (lv === 1) {
    const C = choose({ tag: 'salut1', ctx, rng, bank: D.POLI, n: 4, k: 2, wide: true });
    return page('Bonjour, merci, pardon', C.html, { mots: C.key }, [but('L’enfant choisit la formule de politesse qui va avec la situation, et il la dit en regardant la personne.'), noms(C.names.text), faire('Regardez les images ensemble : que se passe-t-il ? Lisez ensuite les paroles de la ligne. L’enfant entoure l’image où l’on dit cela, puis deux enfants jouent la scène.'), lire(C.say), cle(C.key), faire2('Gardez une formule du jour : chacun essaie de la placer au bon moment.')]);
  }
  if (lv === 2) {
    const cols = [{ id: 'tu', w: 'tu', html: (px) => pic('d:head-malo', px) }, { id: 'vous', w: 'vous', html: (px) => pic('d:gens-1', px) }];
    const t = tableOf({ tag: 'salut2', ctx, cols, pools: [D.TU, D.VOUS], n: 6 });
    return page('Tu ou vous ?', t.html, { mots: t.picked.map((q) => q.x.w) }, [but('L’enfant dit « tu » à un camarade et « vous » à un adulte qu’il ne connaît pas bien.'), faire('Montrez les deux colonnes : à gauche un enfant de la classe, à droite une grande personne que l’on ne connaît pas. L’enfant colorie le rond sous la bonne colonne, puis il joue la rencontre : « Bonjour, tu joues avec moi ? » ou « Bonjour, madame, avez-vous du pain ? »'), lire(t.say.map((s, i) => `Ligne ${i + 1} : ${s}`)), cle(t.key), { label: 'À savoir', text: 'À l’école maternelle, beaucoup d’enfants disent « tu » à leur maîtresse ou à leur maître : c’est l’habitude de la classe qui compte. Dans la famille aussi, chacun a ses habitudes. C’est pourquoi la page ne pose pas ces questions-là.' }]);
  }
  const H = heard({ tag: 'salut3', ctx, rng, bank: D.REPONDRE, n: 4, avail: 430 });
  return page('Je réponds', H.html + draw('Je rencontre quelqu’un', 230), { mots: H.got.map((q) => q.right) }, [but('L’enfant écoute une question et choisit la réponse qui va avec, puis il répond pour lui-même.'), faire('Lisez la question, puis les trois réponses avec leur numéro. L’enfant entoure le numéro de la bonne réponse. Posez ensuite la même question à l’enfant : il répond par une phrase. En bas, il dessine une personne qu’il a rencontrée et dit ce qu’ils se sont dit.'), lire(H.say), cle(H.key)]);
};

/* ---------------------------------------------------------------- K-923 les règles de la parole */
const RULE = { doigt: 'Je lève le doigt pour demander la parole.', ecoute: 'J’écoute la personne qui parle.', attend: 'J’attends mon tour.', regarde: 'Je regarde la personne qui parle.' };
M.parole = (lv, rng, ctx) => {
  const sc = (id) => [D.REGLE[id], 's:' + id];
  if (lv === 1) {
    const v = pairOf(ctx).p * 2 + pairOf(ctx).half, bank = D.BONNE.map((g, i) => ({ say: RULE[g], r: sc(g), x: [sc(D.MAUVAISE[(i + v) % 4])], key: D.REGLE[g] }));
    const asked = nth(K.orders(4), ctx, 7).map((i) => bank[i]), C = choose({ tag: 'parole1', ctx, rng, bank, n: 4, k: 2, wide: true, free: true, asked });
    return page('Quand quelqu’un parle', C.html, { mots: asked.map((a) => a.r[1]) }, [but('L’enfant connaît les règles qui permettent à chacun de parler et d’être écouté.'), faire('Regardez les deux images de la ligne : que font les enfants ? Lisez la règle. L’enfant entoure l’image où la règle est respectée et explique ce qui ne va pas dans l’autre.'), lire(C.say), cle(C.key), faire2('Choisissez une règle pour la semaine et accrochez son image près du coin regroupement.')]);
  }
  if (lv === 2) {
    const cols = [{ id: 'oui', w: 'oui', html: (px) => K.thumb(true, px) }, { id: 'non', w: 'non', html: (px) => K.thumb(false, px) }];
    const t = tableOf({ tag: 'parole2', ctx, cols, pools: [D.BONNE, D.MAUVAISE].map((a) => a.map((id) => ({ pic: 's:' + id, id, say: 'Que se passe-t-il sur l’image ? Est-ce que les enfants respectent la règle ?', w: undefined, key: D.REGLE[id] }))), n: 4, leadW: 230, avail: 690 });
    return page('Les enfants respectent-ils la règle ?', t.html, { mots: t.picked.map((q) => q.x.id) }, [but('L’enfant décrit ce que font les enfants, juge si la règle est respectée et dit pourquoi.'), faire('Cachez les autres lignes avec une feuille. L’enfant raconte l’image, puis il colorie le rond sous le pouce levé ou sous le pouce baissé. Demandez toujours : « Pourquoi ? » Pour un pouce baissé : « Que pourrait-il faire à la place ? »'), lire(['Pour chaque ligne : Que font les enfants ? Est-ce que les enfants respectent la règle ? Colorie le rond.']), cle(t.picked.map(({ c, x }) => `${c ? 'Pouce baissé' : 'Pouce levé'} : ${x.key}`))]);
  }
  const C = choose({ tag: 'parole3', ctx, rng, bank: D.AULIEU.map((a) => ({ ...a, key: a.r[0] })), n: 2, k: 2, wide: true, leadW: 220, avail: 350, free: true });
  return page('Que faire à la place ?', C.html + draw('Notre règle', 320), { mots: C.got.map((g) => g.lead) }, [but('L’enfant trouve ce que l’on peut faire à la place, puis il invente une règle utile pour sa classe.'), noms(C.names.text), faire('La première image de la ligne montre un problème. L’enfant cherche l’image qui le résout et l’entoure. En bas, il dessine une règle de la classe : écrivez sa phrase sous sa dictée.'), lire(C.say.map((s, i) => `Ligne ${i + 1} : ${s}`)), cle(C.key), faire2('Affichez les dessins : on les relit avant chaque regroupement.')]);
};

/* ---------------------------------------------------------------- K-903 bruits */
M.bruits = (lv, rng, ctx) => {
  const B = D.BRUITS, o = (x) => ({ w: x.w, pic: x.pic });
  if (lv < 3) {
    const n = lv === 1 ? 5 : 6, k = lv === 1 ? 2 : 3, bank = B.map((b) => ({ say: b.say, r: [b.w, b.pic], x: B.filter((q) => q.g !== b.g && (lv === 1 ? q.kind !== b.kind : q.kind === b.kind)).map((q) => [q.w, q.pic]) }));
    const C = choose({ tag: 'bruits' + lv, ctx, rng, bank, n, k });
    return page('Quel est ce bruit ?', C.html, { mots: C.key }, [but(lv === 1 ? 'L’enfant écoute un bruit sans voir ce qui le fait et le reconnaît.' : 'L’enfant écoute finement : il choisit entre des bruits du même genre.'), noms(C.names.text), faire('Les enfants ferment les yeux. Faites le bruit, ou faites-le écouter ; ne dites pas le nom. Ils ouvrent les yeux et entourent ce qui fait ce bruit.' + (lv === 2 ? ' Demandez ce qui les a aidés : fort ou doux, long ou court, une fois ou plusieurs fois.' : '')), lire(C.say), cle(C.key), faire2('Un enfant se cache et fait un bruit avec un objet de la classe : les autres devinent.')]);
  }
  const n = 5, T2 = queue(B, ctx, 'bruits3'), used = new Set(), pick = (ok) => { const i = T2.findIndex((b) => !used.has(b.w) && ok(b)); used.add(T2[i].w); return T2[i]; }, half = pairOf(ctx).half;
  const pairs = Array.from({ length: n }, () => { const a = pick(() => true), b = pick((x) => x.g !== a.g); return [a, b]; }), at = spots(n, 4, ctx, 'bruits3a'), first = spots(n, 2, ctx, 'bruits3b'), step = spots(n, 3, ctx, 'bruits3c');
  const L = pairs.map(([a, b], i) => { const xs = []; for (const q of T2) { if (xs.length === 2) break; if (!used.has(q.w) && q.g !== a.g && q.g !== b.g) { xs.push(q); used.add(q.w); } } const cells = [null, null, null, null], pa = at[i], pb = (pa + 1 + step[i]) % 4; cells[pa] = { ...o(a), right: true, order: 1 }; cells[pb] = { ...o(b), right: true, order: 2 }; return { need: 2, opts: cells.map((c) => c || { ...o(xs.shift()), right: false }) }; });
  void first; void half;
  return page('D’abord… puis…', rows(L.map((l) => l), { k: 4, need: 2, avail: 690, under: () => box, picMax: 74 }), { mots: pairs.flat().map((b) => b.w) }, [but('L’enfant écoute deux bruits l’un après l’autre, les reconnaît et se souvient de l’ordre.'), noms(L.map((l, i) => `Ligne ${i + 1} : ${l.opts.map((q) => q.w).join(', ')}.`).join(' ')), faire('Les yeux fermés, l’enfant écoute les deux bruits. Il écrit 1 sous l’image du premier et 2 sous l’image du deuxième. Les deux autres cases restent vides.'), lire(pairs.map(([a, b], i) => `Ligne ${i + 1} : D’abord : ${a.say} Puis : ${b.say}`)), cle(pairs.map(([a, b]) => `1 : ${a.w}, 2 : ${b.w}`))]);
};

/* ---------------------------------------------------------------- K-930 les voix */
const VW = { chuchoter: 'chuchoter', parler: 'parler', chanter: 'chanter', crier: 'crier' };
M.voix = (lv, rng, ctx) => {
  const ids = lv === 1 ? ['chuchoter', 'crier'] : lv === 2 ? ['chuchoter', 'parler', 'crier'] : ['chuchoter', 'parler', 'chanter', 'crier'];
  const t = tableOf({ tag: 'voix' + lv, ctx, cols: ids.map((id) => ({ id, w: VW[id], html: (px) => pic('d:voix-' + id, px) })), pools: ids.map((id) => (lv === 1 ? D.VOIX[id].slice(0, 5) : lv === 2 ? D.VOIX[id].slice(5) : D.VOIX[id]).map(([p, say]) => ({ pic: D.P(p), say, key: VW[id] }))), n: lv === 1 ? 5 : 6 });
  return page('Quelle voix faut-il ?', t.html, { mots: t.picked.map((q) => q.x.pic) }, [but('L’enfant adapte sa voix au lieu, au moment et à la personne : ' + ids.map((i) => VW[i]).join(', ') + '.'), faire('Essayez d’abord les voix du haut : tout le monde dit « bonjour » de chaque façon. Lisez ensuite la situation. L’enfant colorie le rond sous la bonne voix, puis il dit la phrase avec cette voix.'), lire(t.say.map((s, i) => `Ligne ${i + 1} : ${s}`)), cle(t.key), { label: 'À savoir', text: 'Crier sert à prévenir d’un danger ou à appeler de loin. Pour les autres moments, on épargne sa voix et les oreilles des autres.' }]);
};

/* ---------------------------------------------------------------- G1-964 bien assis pour écrire */
const POSE = [
  { g: ['le dos droit, le ventre près de la table', 'sachunterricht/sitzen-gut'], b: ['le dos tout rond, la tête sur la table', 'sachunterricht/sitzen-schief'], say: 'Le dos est droit. Les yeux ne sont pas trop près de la feuille.' }, { g: ['les pieds posés', 'sachunterricht/fuesse-gut'], b: ['les pieds dans le vide', 'sachunterricht/fuesse-baumeln'], say: 'Les deux pieds sont posés.' },
  { g: ['le crayon entre le pouce et l’index, posé sur le majeur', 'sachunterricht/stift-gut'], b: ['le crayon dans le poing', 'sachunterricht/stift-faust'], say: 'Le crayon tient entre le pouce et l’index. Il se repose sur le majeur.' }, { g: ['l’autre main tient la feuille', 's:feuille-tient'], b: ['la feuille glisse', 's:feuille-glisse'], say: 'L’autre main tient la feuille.' },
];
const mix = (p, w, h) => (p.startsWith('s:') ? FA.scene(p.slice(2), w, h) : K.img(p, Math.min(w, h), 'data-svk-again="1"'));
M.assis = (lv, rng, ctx) => {
  const ord = nth(K.orders(4), ctx, 7, lv), v = pairOf(ctx).p * 2 + pairOf(ctx).half, wO = ([w, p]) => ({ w, html: (a, h) => mix(p, a, h) });
  const gaucher = { label: 'Droitiers et gauchers', text: 'La feuille est un peu penchée : vers la gauche pour l’enfant qui écrit de la main droite, vers la droite pour l’enfant qui écrit de la main gauche. La main reste sous la ligne : elle ne cache pas ce qui est déjà écrit. On ne change jamais la main d’un enfant.' };
  if (lv === 1) {
    const at = spots(4, 2, ctx, 'assis1'), L = ord.map((i, r) => ({ opts: withRight(wO(POSE[i].g), [wO(POSE[i].b)], at[r]) }));
    return page('Bien assis pour écrire', rows(L, { k: 2, wide: true, avail: 690 }), { mots: ord.map(String) }, [but('L’enfant sait comment s’asseoir, tenir son crayon et tenir sa feuille avant d’écrire.'), faire('Lisez la phrase. L’enfant entoure l’image qui montre la même chose, puis il prend lui-même cette position. Vérifiez chaque point avec lui, sans le presser.'), lire(ord.map((i, r) => `Ligne ${r + 1} : ${POSE[i].say} Sur quelle image ?`)), cle(ord.map((i) => POSE[i].g[0])), gaucher]);
  }
  if (lv === 2) {
    const goods = POSE.map((p) => ({ pic: p.g[1], key: `oui, ${p.g[0]}` })), bads = POSE.map((p) => ({ pic: p.b[1], key: `non, ${p.b[0]}` }));
    const t = tableOf({ tag: 'assis2', ctx, cols: [{ id: 'oui', w: 'oui', html: (px) => K.thumb(true, px) }, { id: 'non', w: 'non', html: (px) => K.thumb(false, px) }], pools: [goods, bads], n: 4, leadW: 230 });
    return page('Prêt pour écrire ?', t.html, { mots: t.picked.map((q) => q.x.pic) }, [but('L’enfant regarde une position, dit si elle convient pour écrire et explique ce qu’il faut changer.'), faire('L’enfant décrit l’image, colorie le rond sous le pouce levé ou baissé, puis il montre la bonne position avec son corps.'), lire(['Pour chaque ligne : Peut-on bien écrire comme cela ? Colorie le rond. Que faut-il changer ?']), cle(t.key), gaucher]);
  }
  const at = spots(4, 3, ctx, 'assis3'), L = ord.map((i, r) => ({ lead: (a, h, lw) => cell(mix(POSE[i].b[1], lw - 10, h - 10), 'flex:1 1 0;padding:3px'), opts: withRight(wO(POSE[i].g), POSE.filter((_, j) => j !== i).filter((_, j) => j !== v % 3).map((p) => wO(p.g)), at[r]) }));
  return page('Que faut-il changer ?', rows(L, { k: 3, wide: true, leadW: 160, avail: 540 }) + draw('J’essaie : une ligne de boucles', 120), { mots: ord.map(String) }, [but('L’enfant repère ce qui gêne pour écrire et trouve l’image qui aide.'), faire('À gauche, un enfant est mal installé. L’enfant dit ce qui ne va pas et entoure, à droite, l’image qui montre comment faire. En bas, il s’installe bien et trace une ligne de boucles, de gauche à droite.'), lire(ord.map((i, r) => `Ligne ${r + 1} : ${cap1(POSE[i].b[0])}. Que faut-il faire ?`)), cle(ord.map((i) => POSE[i].g[0])), gaucher]);
};
const cap1 = (s) => s[0].toUpperCase() + s.slice(1);

/* ---------------------------------------------------------------- K-911 un jeton pour chaque mot */
M.jetons = (lv, rng, ctx) => {
  const pool = D.PHRASES.filter((p) => (lv === 1 ? p.m.length <= 4 : lv === 2 ? p.m.length >= 5 : p.m.length >= 4 && !D.ELISION.some((e) => e.w === p.w))), slots = lv === 1 ? 5 : 7, n = lv === 1 ? 5 : lv === 2 ? 6 : 3;
  const level = (p) => p.m.length, ok = (x, out) => !out.some((o) => o.w === x.w), whole = (h) => { const c = h.map(level); return Math.max(...[3, 4, 5, 6, 7].map((q) => c.filter((y) => y === q).length)) <= Math.ceil(h.length / 2); };
  let got = deal(pool, n, ctx, 'jetons' + lv, ok, whole); if (lv === 3) got = got.concat(deal(D.ELISION, 1, ctx, 'jetons3e', (x) => !got.some((g) => g.w === x.w)));
  const L = got.map((p) => ({ need: p.m.length, lead: K.leadOf(p.pic), opts: Array.from({ length: slots }, (_, j) => ({ w: 'jeton', right: j < p.m.length, html: () => K.dot })) }));
  const join = (m) => m.join(' ').replace(/’ /g, '’');
  return page('Un jeton pour chaque mot', rows(L, { k: slots, leadW: 118, avail: lv === 3 ? 470 : 690 }) + (lv === 3 ? draw('Ma phrase', 190) : ''), { mots: got.map((p) => join(p.m)) }, [
    but('L’enfant découpe une phrase en mots, à l’oral, et compte même les tout petits mots : le, la, du, sur.'),
    faire('Donnez sept jetons à l’enfant. Dites la phrase normalement, puis lentement, mot par mot. À chaque mot, l’enfant avance un jeton ; il colorie ensuite autant de ronds, en partant de la gauche. Vérifiez en montrant un rond pour chaque mot.' + (lv === 3 ? ' En bas, il dessine sa propre phrase et compte ses mots.' : '')),
    lire(got.map((p, i) => `Ligne ${i + 1} : ${join(p.m)}`)), cle(got.map((p) => `${p.m.length} mots : ${p.m.map((q) => q.replace(/\.$/, '')).join(' | ')}`)),
    lv === 3 ? { label: 'À savoir', text: 'La dernière phrase commence par un petit mot collé au suivant (l’ ou j’). À l’oral, on ne l’entend presque pas ; à l’écrit, c’est bien un mot. Acceptez la réponse de l’enfant s’il le colle, puis montrez la phrase écrite.' } : faire2('Dites la même phrase avec un mot de plus : « Le chat dort. » « Le gros chat dort. » Combien de jetons maintenant ?')]);
};

/* ---------------------------------------------------------------- K-904 mots longs, mots courts */
M.longueur = (lv, rng, ctx) => {
  const LG = D.LONGS.filter((x) => !['coccinelle', 'hippopotame'].includes(x.w)), n = lv === 1 ? 6 : 5, name = (x) => `${x.w} (${x.syl})`;
  const long = deal(LG, n, ctx, 'long' + lv), c = queue(D.COURTS, ctx, 'court' + lv).slice(0, n), m = queue(D.MOYENS, ctx, 'moyen' + lv).slice(0, n), pos = spots(n, lv === 1 ? 2 : 3, ctx, 'long' + lv), O = (x, extra) => ({ w: x.w, pic: x.pic, ...extra });
  let L;
  if (lv === 3) { const os = K.orders(3); L = long.map((x, i) => { const three = [c[i], m[i], x], o = nth(os, ctx, 1, i * 2); return { need: 3, opts: o.map((ix) => O(three[ix], { right: true, order: ix + 1 })) }; }); } else L = long.map((x, i) => ({ opts: withRight(O(x), lv === 1 ? [O(c[i])] : rng.shuffle([O(c[i]), O(m[i])]), pos[i]) }));
  const html = rows(L, { k: lv === 1 ? 2 : 3, avail: 690, under: lv === 3 ? () => box : null });
  return page('Mots longs, mots courts', html, { mots: long.map((x) => x.w) }, [but('L’enfant écoute la longueur du mot et oublie la taille de la chose : le train est grand, mais le mot « train » est court.'), noms(L.map((l, i) => `Ligne ${i + 1} : ${l.opts.map((q) => q.w).join(', ')}.`).join(' ')),
    faire(lv === 3 ? 'L’enfant dit les trois mots, frappe leurs syllabes et écrit 1 sous le mot le plus court, 2 sous le suivant et 3 sous le mot le plus long.' : 'L’enfant dit chaque mot de la ligne et frappe ses syllabes dans les mains. Il entoure l’image du mot le plus long. Demandez : « Combien de fois as-tu frappé ? »'),
    lire(lv === 3 ? ['Dis les trois mots de la ligne. Frappe les syllabes. Quel mot est le plus court ? Quel mot est le plus long ?'] : ['Dis les mots de la ligne. Frappe les syllabes. Quel mot est le plus long ?']), cle(long.map((x, i) => (lv === 3 ? `${c[i].w} (1), ${name(m[i])}, ${name(x)}` : name(x)))), { label: 'À savoir', text: 'On compte les syllabes que l’on entend. Les mots de la page ne changent pas d’une région à l’autre : aucun ne finit par un e que certains prononcent.' }]);
};

/* ---------------------------------------------------------------- K-912 jouer avec les syllabes */
M.syllabes = (lv, rng, ctx) => {
  const q = (s) => `« ${s} »`, bank = D.SYL.map((x) => ({ at: x.at, lead: x.pic, r: x.r, x: D.SYLX, say: `Dis ${q(x.w)}. Enlève ${q(x.gone.replace(/-/g, ''))} ${x.at === 'fin' ? 'à la fin' : 'au début'}. Que reste-t-il ?`, key: `${x.w} sans ${x.gone.replace(/-/g, '')} : ${x.said || x.left}` })), nm = (C, lead) => C.names.text + (lead ? ' À gauche : ' + C.got.map((g) => D.SYL.find((s) => s.pic === g.lead).w).join(', ') + '.' : '');
  if (lv < 3) {
    const C = choose({ tag: 'syl' + lv, ctx, rng, bank: lv === 1 ? bank.filter((b) => b.at === 'fin') : bank, n: lv === 1 ? 4 : 5, k: lv === 1 ? 2 : 3, together: lv === 1 ? undefined : (x, out) => out.filter((o) => o.at === x.at).length < 3 });
    return page('Que reste-t-il ?', C.html, { mots: C.key }, [but(lv === 1 ? 'L’enfant enlève la dernière syllabe d’un mot et entend le mot qui reste.' : 'L’enfant enlève la première ou la dernière syllabe et entend le mot qui reste.'), noms(nm(C, true)), faire('Dites le mot en montrant une main pour chaque syllabe. Refermez la main de la syllabe enlevée : que reste-t-il ? L’enfant dit le mot, le cherche dans la ligne et l’entoure. On travaille seulement à l’oreille : l’écriture des deux mots peut être différente.'), lire(C.say.map((s, i) => `Ligne ${i + 1} : ${s}`)), cle(C.key)]);
  }
  const add = D.SYL.filter((x) => x.at === 'début' && !['cheminée', 'pompier'].includes(x.w)).map((x) => ({ lead: P0(x.r), r: [x.w, x.pic], x: D.LONGS.some((l) => l.w === x.w) ? D.TROISS.filter((s) => s[0] !== x.w) : D.DEUXS.concat(D.ws('lapin,sapin')).filter((s) => s[0] !== x.w), say: `Dis ${q(x.said || x.left)}. Ajoute ${q(x.gone.replace(/-/g, ''))} devant. Quel mot entends-tu ?`, key: `${x.gone.replace(/-/g, '')} + ${x.said || x.left} : ${x.w}` }));
  const A = choose({ tag: 'syl3a', ctx, rng, bank: add, n: 3, k: 3, avail: 335 }), inv = D.INVERSE.filter((b) => !A.got.some((g) => g.r[0] === b.key)).map((b) => ({ ...b, x: D.DEUXS.filter((s) => s[0] !== b.key) }));
  const gauche = A.got.map((g) => g.lead), libre = (s) => !used.has(s[0]) && !gauche.includes(s[1]), used = new Set(A.L.flatMap((l) => l.opts.map((o) => o.w))), B = choose({ tag: 'syl3b', ctx, rng, bank: inv.filter((b) => libre([b.key, b.r[1]])).map((b) => ({ ...b, x: b.x.filter(libre) })), n: 3, k: 3, avail: 335, first: 3 });
  return page('Un nouveau mot', A.html + B.html, { mots: A.key.concat(B.key) }, [but('L’enfant ajoute une syllabe devant un mot, ou remet deux syllabes dans le bon ordre, et reconnaît le mot.'), noms(A.names.text + ' ' + B.names.text), faire('Les trois premières lignes commencent par une image : l’enfant dit ce mot, ajoute la syllabe devant et entoure le nouveau mot. Les trois autres commencent par un signe : vous parlez « à l’envers », et l’enfant remet les syllabes dans l’ordre. Les mots d’une ligne ont autant de syllabes : il faut bien écouter, pas compter. Tout se passe à l’oreille.'), lire(A.say.map((s, i) => `Ligne ${i + 1} : ${s}`).concat(B.say)), cle(A.key.concat(B.key))]);
};
const P0 = (r) => r[1];

/* ---------------------------------------------------------------- K-935 les verbes avec le corps */
const AUSSI = { ramper: [], voler: [], nager: ['éléphant', 'tortue', 'cheval'], galoper: [], grimper: ['singe', 'souris', 'serpent', 'tortue'], bondir: ['écureuil', 'cheval', 'singe', 'poisson', 'souris'], trottiner: ['cheval', 'écureuil', 'singe'], 'marcher lourdement': ['tortue'], 'se balancer': ['écureuil', 'serpent', 'oiseau'], 'avancer lentement': ['éléphant', 'serpent'] };
const IMP = { ramper: 'Rampe !', voler: 'Vole !', nager: 'Nage !', galoper: 'Galope !', grimper: 'Grimpe !', bondir: 'Bondis !', trottiner: 'Trottine !', 'marcher lourdement': 'Marche d’un pas lourd !', 'se balancer': 'Balance-toi !', 'avancer lentement': 'Avance très lentement !' };
M.verbes = (lv, rng, ctx) => {
  const secu = { label: 'Pour bouger en sécurité', text: 'Poussez les tables ou allez dans la salle de motricité : chaque enfant a de la place autour de lui.' };
  if (lv < 3) {
    const C = choose({ tag: 'verbes' + lv, ctx, rng, bank: D.VERBES.map((x) => ({ ...x, key: `${x.v} : ${x.r[0]}` })), n: lv === 1 ? 4 : 6, k: lv === 1 ? 2 : 3 });
    return page('Je bouge, je dis le verbe', C.html, { mots: C.key }, [but('L’enfant comprend un verbe précis avec tout son corps et l’utilise pour parler d’un animal.'), noms(C.names.text), faire('Lisez la première phrase : tout le monde fait le mouvement. Lisez ensuite la question ; l’enfant entoure l’animal et dit une phrase entière : « Le serpent rampe. »'), lire(C.say), cle(C.key), secu]);
  }
  const V = D.DEUXVERBES, duo = []; for (const a of V) for (const b of V) if (a !== b && !AUSSI[a[0]].includes(b[1]) && !AUSSI[b[0]].includes(a[1]) && V.filter((z) => z !== a && z !== b && !AUSSI[a[0]].includes(z[1]) && !AUSSI[b[0]].includes(z[1])).length > 1) duo.push([a, b]);
  const n = 4, got = deal(duo, n, ctx, 'verbes3', (x, out) => !out.some((o) => o.some((z) => x.includes(z)))), at = spots(n, 4, ctx, 'verbes3a'), st = spots(n, 3, ctx, 'verbes3s');
  const L = got.map(([a, b], i) => { const xs = rng.shuffle(V.filter((z) => z !== a && z !== b && !AUSSI[a[0]].includes(z[1]) && !AUSSI[b[0]].includes(z[1]))).slice(0, 2), c = [null, null, null, null]; const f = (z, right, order) => ({ w: z[1], right, order, html: (px) => K.img(D.P(z[1]), px, 'data-svk-again="1"') }); c[at[i]] = f(a, true, 1); c[(at[i] + 1 + st[i]) % 4] = f(b, true, 2); return { need: 2, opts: c.map((z) => z || f(xs.shift(), false)) }; });
  return page('Deux mouvements à la suite', rows(L, { k: 4, need: 2, avail: 690, under: () => box, picMax: 104 }), { mots: got.map(([a, b]) => a[0] + ' ' + b[0]) }, [but('L’enfant écoute deux verbes, fait les deux mouvements dans l’ordre et retrouve les deux animaux.'), noms(L.map((l, i) => `Ligne ${i + 1} : ${l.opts.map((o) => o.w).join(', ')}.`).join(' ')), faire('L’enfant écoute les deux ordres sans bouger, puis il fait les deux mouvements. Il écrit 1 sous l’animal qui bouge comme le premier et 2 sous l’animal du deuxième.'), lire(got.map(([a, b], i) => `Ligne ${i + 1} : ${IMP[a[0]]} Puis : ${IMP[b[0]]}`)), cle(got.map(([a, b]) => `1 : ${a[1]} (${a[0]}), 2 : ${b[1]} (${b[0]})`)), secu]);
};

/* ---------------------------------------------------------------- K-925 le livre */
const VUES = { couverture: ['la couverture', 'Où est la couverture, avec le titre ?'], quatrieme: ['la quatrième de couverture', 'Où est la quatrième de couverture, à l’arrière du livre ?'], dos: ['le dos', 'Où est le dos du livre, celui que l’on voit sur l’étagère ?'], pages: ['les pages', 'Où est le livre ouvert, avec ses pages ?'] };
const spot = (part, c, w, h) => { const y = { titre: 0.02, image: 0.31, auteur: 0.84 }[part], hh = { titre: 0.28, image: 0.51, auteur: 0.14 }[part]; const cw = Math.round(h * 0.74); return `<div style="position:relative;width:${cw}px;height:${h}px">${FA.cover(c, cw, h)}<div data-flk-spot="${part}" style="position:absolute;box-sizing:border-box;left:1px;right:-3px;top:${Math.round(y * h)}px;height:${Math.round(hh * h)}px;border:4px solid ${T.coral};border-radius:12px;box-shadow:0 0 0 2px #FFFFFF"></div></div>`; };
const PARTIES = { titre: ['le titre', 'Où est entouré le titre, le nom du livre ?'], auteur: ['le nom de l’auteur', 'Où est entouré le nom de la personne qui a écrit le livre ?'], image: ['l’illustration', 'Où est entourée l’illustration, l’image de la couverture ?'] };
M.livre = (lv, rng, ctx) => {
  const c = nth(X.ALBUMS, ctx, 3, lv), c2 = nth(X.ALBUMS, ctx, 3, lv + 1);
  if (lv === 1) {
    const ids = nth(K.orders(4), ctx, 5).map((i) => Object.keys(VUES)[i]), at = spots(4, 3, ctx, 'livre1'), f = (v) => ({ w: VUES[v][0], html: (w, h) => FA.livre(v, c, Math.round(h * 0.83), h) });
    const L = ids.map((v, i) => ({ opts: withRight(f(v), rng.shuffle(ids.filter((z) => z !== v)).slice(0, 2).map(f), at[i]) }));
    return page('Le livre et ses parties', rows(L, { k: 3, wide: true, avail: 690 }), { mots: [c.title].concat(ids) }, [but('L’enfant connaît les parties d’un livre : la couverture, le dos, la quatrième de couverture, les pages.'), faire(`Prenez un vrai album et montrez chaque partie. L’enfant la cherche ensuite sur la ligne et l’entoure. Le livre de la page s’appelle « ${c.title} ».`), lire(ids.map((v, i) => `Ligne ${i + 1} : ${VUES[v][1]}`)), cle(ids.map((v) => VUES[v][0])), faire2('Tournez les pages ensemble, une par une, avec le coin du haut : par où commence l’histoire ?')]);
  }
  if (lv === 2) {
    const ids = nth(K.orders(3).concat([[0, 1, 2]]), ctx, 1).map((i) => Object.keys(PARTIES)[i]), at = spots(3, 3, ctx, 'livre2'), f = (v) => ({ w: PARTIES[v][0], html: (w, h) => spot(v, c, w, h) });
    const L = ids.map((v, i) => ({ opts: withRight(f(v), rng.shuffle(ids.filter((z) => z !== v)).map(f), at[i]) }));
    return page('La couverture du livre', rows(L, { k: 3, wide: true, avail: 690 }), { mots: [c.title].concat(ids) }, [but('L’enfant repère sur une couverture le titre, le nom de l’auteur et l’illustration, et sait à quoi ils servent.'), faire(`Lisez la couverture en suivant avec le doigt : « ${c.title} », ${K.dAp(c.by)}. Sur chaque ligne, le même livre est montré trois fois ; un trait orange entoure à chaque fois une autre partie. L’enfant entoure l’image qui répond.`), lire(ids.map((v, i) => `Ligne ${i + 1} : ${PARTIES[v][1]}`)), cle(ids.map((v) => PARTIES[v][0])), faire2('Que raconte ce livre, d’après son titre et son image ? Chaque enfant dit une idée.')]);
  }
  const seq = ['couverture', 'pages', 'quatrieme'].map((v) => ({ id: v, w: VUES[v][0], html: (w, h) => FA.livre(v, c2, Math.round(h * 0.83), h) })), o = order({ ctx, seq, cols: 3, ph: 170 });
  const mine = `<div class="vk-row" style="width:${W}px;flex:1 1 auto;min-height:400px"><div class="vk-draw" data-dk-box data-vk-draw="1" style="flex:0 0 320px;border-style:solid;border-color:${T.ink};border-left-width:9px;display:flex;flex-direction:column;justify-content:space-between;padding:10px 12px">${label('Le titre')}<span></span>${label('Mon nom')}</div>${draw('De quoi parle mon livre ?', 400, 100)}</div>`;
  return page('Je fabrique mon livre', o.html + mine, { mots: [c2.title] }, [but('L’enfant sait dans quel ordre on découvre un livre et invente la couverture de son propre livre.'), faire('En haut, l’enfant écrit 1 sous ce que l’on voit d’abord, 2 sous ce que l’on voit quand on ouvre le livre et 3 sous ce que l’on voit quand le livre est fini et refermé. En bas, il dessine sa couverture ; il écrit le titre et son nom à sa façon, ou vous écrivez sous sa dictée. À droite, il dessine ce qui se passe dans l’histoire.'), lire(['Que voit-on d’abord ? Que voit-on quand on ouvre le livre ? Et quand l’histoire est finie et que l’on referme le livre ?', 'Quel est le titre de ton livre ? Qui l’a écrit ? Que montre ton illustration ?']), cle(o.key)]);
};

/* ---------------------------------------------------------------- K-917 le sens de l'écriture */
const ph2 = (m) => [1, 2, 3, 4].filter((h) => h < m.length).map((h) => [m.slice(0, h).join(' '), m.slice(h).join(' ')]).sort((a, b) => Math.max(a[0].length, a[1].length) - Math.max(b[0].length, b[1].length))[0];
/** one blank between two cursive words is as wide as an « m »; the width of a sentence comes from the measured letters */
const ADV = require('../../../primitives/cursive-advances.json')['fr-trad'], GAP = 0.7, wideOf = (s) => [...s].reduce((n, c) => n + (ADV[c] || 0.62) + (c === ' ' ? GAP : 0), 0);
const curL = (s, z) => `<div style="word-spacing:${GAP}em;font-family:'LCS Cursive fr-trad';font-size:${z}px;line-height:${Math.round(z * 2.2)}px;color:${T.ink};white-space:nowrap" data-dk-box>${esc(s)}</div>`;
const arrow = (kind, w, h) => { const c = T.coral, dot = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="${c}"/>`, head = (x, y, d) => `<path d="M${x},${y} l${-d * 10},-6 v12 Z" fill="${c}"/>`, ln = (d) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`, y1 = h * 0.37, y2 = h - 8, y3 = h * 0.55; const s = {
  droite: () => dot(12, h - 10) + ln(`M12,${h - 10} H${w - 22}`) + head(w - 10, h - 10, 1), gauche: () => dot(w - 12, h - 10) + ln(`M${w - 12},${h - 10} H22`) + head(10, h - 10, -1),
  ligne: () => dot(12, y1) + ln(`M12,${y1} H${w - 14} L10,${y3} V${y2} H${w - 22}`) + head(w - 10, y2, 1), serpent: () => dot(12, y1) + ln(`M12,${y1} H${w - 14} Q${w + 4},${(y1 + y2) / 2} ${w - 14},${y2} H24`) + head(12, y2, -1), envers: () => dot(w - 12, y1) + ln(`M${w - 12},${y1} H14 L${w - 10},${y3} V${y2} H24`) + head(12, y2, -1) }; return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;left:0;top:0" data-flk-way="${kind}">${s[kind]()}</svg>`; };
M.sens = (lv, rng, ctx) => {
  const ff = K.fontFace(), pool = D.PHRASES.filter((p) => (lv === 1 ? p.m.length === 3 : lv === 2 ? p.m.length <= 6 && p.m.length > 3 && Math.max(...ph2(p.m).map((s) => s.length)) <= 12 : p.m.length >= 5));
  if (lv < 3) {
    const n = 4, k = lv === 1 ? 2 : 3, got = deal(pool, n, ctx, 'sens' + lv, (x, out) => !out.some((o) => o.w === x.w)), at = spots(n, k, ctx, 'sens' + lv), good = lv === 1 ? 'droite' : 'ligne', bad = lv === 1 ? ['gauche'] : ['serpent', 'envers'];
    const wide = (t) => Math.max(...t.map(wideOf)) + 0.15;
    const f = (p, way) => ({ w: way, html: (w, h) => { const two = lv === 1 ? [p.m.join(' ')] : ph2(p.m), z = Math.floor(lv === 1 ? Math.min(27, (w - 26) / wide(two)) : Math.min(21, (w - 48) / wide(two))), hh = lv === 1 ? Math.min(108, h - 8) : Math.min(184, h - 8), at = (t, y) => `<div style="position:absolute;left:${lv === 1 ? 0 : 20}px;${lv === 1 ? 'right:0;text-align:center;' : ''}top:${Math.round(y - z * 1.1)}px">${curL(t, z)}</div>`; return `<div style="position:relative;width:${w - 6}px;height:${hh}px">${arrow(way, w - 6, hh)}${lv === 1 ? at(two[0], 40) : at(two[0], hh * 0.15) + at(two[1], hh * 0.725)}</div>`; } });
    const L = got.map((p, i) => ({ lead: K.leadOf(p.pic), opts: withRight(f(p, good), rng.shuffle(bad).map((b) => f(p, b)), at[i]) }));
    return page('Le chemin de l’écriture', ff + rows(L, { k, leadW: lv === 1 ? 104 : 78, wide: true, avail: 690 }), { mots: got.map((p) => p.m.join(' ')) }, [but(lv === 1 ? 'L’enfant sait que l’on écrit et que l’on lit de gauche à droite.' : 'L’enfant sait qu’à la fin de la ligne on revient à gauche, une ligne plus bas.'), faire('Lisez la phrase en la montrant du doigt. L’enfant cherche l’image où la flèche fait le même chemin que votre doigt : le point est le départ. Il l’entoure, puis il suit la bonne flèche avec son doigt.'), lire(got.map((p, i) => `Ligne ${i + 1} : ${p.m.join(' ')} Où est la flèche qui va dans le bon sens ?`)), cle(lv === 1 ? 'Sur chaque ligne : la flèche qui part de la gauche et va vers la droite.' : 'Sur chaque ligne : la flèche qui va jusqu’au bout de la première ligne, revient à gauche et repart sur la deuxième ligne.'), faire2('Pendant la lecture d’un album, un enfant montre où vous devez commencer à lire, puis où vous devez continuer.')]);
  }
  const n = 4, got = deal(pool, n, ctx, 'sens3', (x, out) => !out.some((o) => o.w === x.w)), kinds = nth(K.orders(4), ctx, 9), ASK = [['Où est le premier mot de la phrase ?', () => 0, 'le premier mot'], ['Où est le dernier mot de la phrase ?', (m) => m.length - 1, 'le dernier mot'], ['Où est le premier mot de la deuxième ligne ?', (m) => Math.ceil(m.length / 2), 'le premier mot de la deuxième ligne'], ['Où est le dernier mot de la première ligne ?', (m) => Math.ceil(m.length / 2) - 1, 'le dernier mot de la première ligne']];
  const rowsH = got.map((p, i) => { const a = ASK[kinds[i]], r = a[1](p.m), hf = Math.ceil(p.m.length / 2), c = (s, j) => `<div data-vk-opt="${j}" data-vk-w="${esc(s)}"${j === r ? ' data-vk-right="1"' : ''} data-dk-box style="padding:0 10px;border-radius:10px">${curL(s, 26)}</div>`, ln = (m, o) => `<div style="display:flex;gap:8px;border-bottom:2px solid #BFD9E6;padding-left:6px">${m.map((s, j) => c(s, j + o)).join('')}</div>`; return `<div class="vk-row" data-vk-row="${i}" data-vk-need="1">${K.num(i + 1)}<div style="width:104px;flex-shrink:0;display:flex">${K.leadOf(p.pic)(88)}</div><div class="vk-cell vk-white" data-dk-box style="flex:1 1 0;flex-direction:column;align-items:stretch;justify-content:center;gap:8px;padding:6px 14px">${ln(p.m.slice(0, hf), 0)}${ln(p.m.slice(hf), hf)}</div></div>`; });
  return page('Le chemin de l’écriture', ff + K.rowsZone(rowsH.join(''), n, 160), { mots: got.map((p) => p.m.join(' ')) }, [but('L’enfant se repère dans une phrase écrite sur deux lignes : premier mot, dernier mot, retour à la ligne.'), faire('Lisez la phrase deux fois en montrant chaque mot. L’enfant pose le doigt, entoure le mot demandé, puis il suit toute la phrase pendant que vous relisez. Il ne lit pas : il se sert de l’ordre des mots.'), lire(got.map((p, i) => `Ligne ${i + 1} : ${p.m.join(' ')} ${ASK[kinds[i]][0]}`)), cle(got.map((p, i) => `${ASK[kinds[i]][2]} : ${p.m[ASK[kinds[i]][1](p.m)].replace(/\.$/, '')}`))]);
};

/* ---------------------------------------------------------------- K-742 qui, où, quoi : une histoire à écouter */
const HF = 'table cheminée corde bibliothèque montre tortue neige banane bougie télévision écharpe abeille échelle poupée poule'.split(' '), HM = 'vélo singe cerf-volant livre soleil arc-en-ciel pain château bateau loup feu chapeau train cochon cheval'.split(' ');
const artH = (w) => (HF.includes(w) || HM.includes(w) ? (/^[aeiouéè]/.test(w) ? 'l’' : HF.includes(w) ? 'la ' : 'le ') + w : w === 'bottes' ? 'les bottes' : X.art(w));
M.histoire = (lv, rng, ctx) => {
  const by = (l) => X.HISTOIRES.filter((h) => h.lv === l), pool = by(lv).concat(by(0).slice(lv - 1), by(0).slice(0, lv - 1)), h = nth(pool, ctx, 1, -1), k = lv === 1 ? 2 : 3;
  const qs = lv === 1 ? ['qui', 'ou', 'quoi'].map((z) => h.q.find((q) => q.kind === z)) : lv === 2 ? h.q.slice(0, 4) : [h.q.find((q) => q.kind === 'qui')].concat(h.q.filter((q) => q.kind !== 'qui').slice(-2));
  const C = choose({ tag: 'hist' + lv, ctx, rng, bank: qs, asked: qs, n: qs.length, k, avail: lv === 2 ? 690 : 440, free: true });
  return page(h.t, C.html + (lv === 2 ? '' : draw(lv === 1 ? 'Mon moment préféré' : 'Et après ? J’invente la suite', 220)), { mots: [h.t] }, [but(lv === 3 ? 'L’enfant retient qui, où et quoi, puis il invente une suite qui va avec l’histoire.' : 'L’enfant écoute une histoire courte sans image et retient qui est là, où cela se passe et ce qui arrive.'), faire('Lisez l’histoire une fois en entier. Posez les questions, puis relisez l’histoire : l’enfant entoure une image sur chaque ligne et vérifie.' + (lv === 1 ? ' En bas, il dessine le moment qu’il préfère et le raconte.' : lv === 3 ? ' Demandez à chaque réponse : « Comment le sais-tu ? » L’enfant redit les mots de l’histoire. En bas, il dessine ce qui pourrait arriver ensuite et le raconte.' : '')), { label: 'L’histoire à lire', text: h.text, aloud: true, small: true }, lire(C.say), noms(C.names.text.split('. ').map((l) => { const [p, q] = l.replace(/\.$/, '').split(/\s?: /); return q ? `${p} : ${q.split(', ').map(artH).join(', ')}.` : l; }).join(' ')), cle(C.key.map(X.art))]);
};
module.exports = M;
