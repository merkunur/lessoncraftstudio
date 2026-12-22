/**
 * _fr-lit-k-modes-b.js: French grande section pages, part 2 (batch fr-lit-k, 2026-12-22): counting rhymes, words that sound
 * alike, b d p q, sounds in words, telling, riddles, longer sentences, guessing on, two tales, stories and memories, signs and
 * kinds of texts. mode(level, rng, ctx) -> { html, meta, extraPages }.
 */
'use strict';
const K = require('./_fr-lit-k-kit.js');
const D = require('../../../data/literacy/fr-lit-k.js');
const X = require('../../../data/literacy/fr-lit-k-textes.js');
const { FA, W, T, esc, cell, choose, tableOf, order, deal, spots, queue, pairOf, nth, rows, draw, drawRow, label, small, page, list, withRight, pic, BUT, NOMS, FAIRE, LIRE, CLE } = K;
const but = (text) => ({ label: BUT, text }), faire = (text) => ({ label: FAIRE, text }), cle = (a) => ({ label: CLE, text: Array.isArray(a) ? list(a) : a }), lire = (a, l = LIRE) => ({ label: l, text: Array.isArray(a) ? a.join('\n') : a, aloud: true }), noms = (text) => ({ label: NOMS, text, small: true }), suite = (text) => ({ label: 'Et ensuite', text }), savoir = (text) => ({ label: 'À savoir', text });
const num = (a) => a.map((s, i) => `Ligne ${i + 1} : ${s}`), txt = (l, t) => ({ label: l, text: t, aloud: true, small: true });
const again = (p, px) => K.img(p, px, 'data-svk-again="1"');
const M = {};

/* ---------------------------------------------------------------- K-910 comptines et rimes */
M.comptines = (lv, rng, ctx) => {
  const c = nth(X.COMPTINES, ctx, 1, lv), n = lv === 1 ? 4 : lv === 2 ? 5 : 3, bank = D.RIMES.map((x) => ({ lead: x.lead[1], r: x.ans, x: D.RIMES.filter((y) => y.r !== x.r && D.RIMEF.includes(y.ans[0]) === D.RIMEF.includes(x.ans[0])).map((y) => y.ans).concat(D.RIMEX[D.RIMEF.includes(x.ans[0]) ? 'f' : 'm']), say: `${x.v[0]} ${x.v[1]}`, key: `${x.ans[0]} rime avec ${x.lead[0]}` }));
  const C = choose({ tag: 'rimes' + lv, ctx, rng, bank, n, k: lv === 1 ? 2 : 3, avail: lv === 3 ? 390 : 590 });
  const voix = `<div class="vk-row" style="width:${W}px;height:86px;flex-shrink:0">${['chuchoter', 'parler', 'chanter'].map((v) => cell(pic('d:voix-' + v, 66) + K.dot, 'flex:1 1 0;gap:16px;padding:4px')).join('')}</div>`;
  return page('Comptines et rimes', voix + C.html + (lv === 3 ? draw('Ma rime', 180) : ''), { mots: C.key, comptine: c.t }, [but('L’enfant dit une comptine en suivant le rythme, écoute la fin des mots et trouve le mot qui rime.'),
    faire('Dites la comptine ensemble : en la chuchotant, en la parlant, puis en la chantant. À chaque fois, l’enfant colorie le rond de la bande du haut. Lisez ensuite les petits vers sans dire le dernier mot : l’enfant nomme les images, cherche celle qui rime avec l’image de gauche et l’entoure.' + (lv === 3 ? ' En bas, il invente deux choses qui riment et les dessine.' : '')),
    txt('La comptine', c.lines.join('\n')), noms('À gauche : ' + C.got.map((g) => D.RIMES.find((x) => x.lead[1] === g.lead).lead[0]).join(', ') + '. ' + C.names.text), lire(num(C.say)), cle(C.key), savoir('« ' + c.t + ' » est une comptine traditionnelle. Les petits vers ont été écrits pour cette fiche.')]);
};

/* ---------------------------------------------------------------- K-914 pareil ou pas pareil */
const twin = (same, px) => FA.svg(px, px, '0 0 100 100', FA.circ(30, 50, 22, '#F4C542', 2.4) + (same ? FA.circ(74, 50, 22, '#F4C542', 2.4) : `<rect x="52" y="28" width="42" height="42" rx="4" fill="#4A7BD0" stroke="${FA.OUT}" stroke-width="2.4"/>`));
M.pareil = (lv, rng, ctx) => {
  if (lv < 3) {
    const cols = [{ id: 'pareil', w: 'pareil', html: (px) => twin(true, px) }, { id: 'pas', w: 'pas pareil', html: (px) => twin(false, px) }], used = lv === 1 ? D.LOIN : D.PROCHES;
    const t = tableOf({ tag: 'pareil' + lv, ctx, cols, n: 6, pools: [D.PAREIL.map((x) => ({ say: `${x}, ${x}`, key: `pareil : ${x}` })), used.map(([a, b]) => ({ say: `${a}, ${b}`, key: `pas pareil : ${a}, ${b}` }))] });
    return page('Pareil ou pas pareil ?', t.html, { mots: t.key }, [but(lv === 1 ? 'L’enfant écoute deux mots et dit si c’est le même mot.' : 'L’enfant entend la petite différence entre deux mots qui se ressemblent : un seul son change.'), faire('L’enfant ne voit pas votre bouche : placez-vous derrière lui ou cachez vos lèvres. Dites les deux mots de la même voix. L’enfant colorie le rond sous « pareil » ou sous « pas pareil ». Redites les mots si on vous le demande.'), lire(t.say), cle(t.key), suite('Quand les mots ne sont pas pareils, expliquez-les : que veut dire l’un, que veut dire l’autre ?')]);
  }
  const bank = D.TROIS.map((s, i) => { const at = (pairOf(ctx).p + i) % 3; return { say: `Écoute : ${s[at]}.`, r: D.w(s[at]), x: s.filter((q) => q !== s[at]).map(D.w), key: s[at] }; });
  const C = choose({ tag: 'pareil3', ctx, rng, bank, n: 5, k: 3 });
  return page('J’entends quel mot ?', C.html, { mots: C.key }, [but('L’enfant distingue trois mots presque pareils : il écoute tous les sons du mot.'), noms(C.names.text), faire('Nommez les trois images avec l’enfant. Dites ensuite un seul mot, sans montrer vos lèvres et sans le répéter plus de deux fois. L’enfant entoure l’image de ce mot, puis il le dit lui-même.'), lire(C.say), cle(C.key), suite('Changez les rôles : l’enfant dit un mot de la ligne, et vous montrez l’image.')]);
};

/* ---------------------------------------------------------------- G1-726 b, d, p, q */
const script = (c, px) => `<span data-dk-box style="font-family:'Nunito',sans-serif;font-weight:700;font-size:${px}px;line-height:${Math.round(px * 1.25)}px;color:${T.ink}">${c}</span>`;
const LET = ['b', 'd', 'p', 'q'];
M.bdpq = (lv, rng, ctx) => {
  const ff = K.fontFace(), n = lv === 1 ? 6 : lv === 2 ? 6 : 4, k = lv === 1 ? 4 : 7, r = K.makeRng('flk|bdpq|' + lv + '|' + K.noOf(ctx)), need = lv === 1 ? 1 : 3;
  let models; do { models = r.shuffle([...LET, ...LET]).slice(0, n); } while (models.some((m, i) => i && m === models[i - 1]) || new Set(models).size < Math.min(4, n));
  const at = lv === 1 ? spots(n, 4, ctx, 'bdpq1') : null;
  const L = models.map((m, i) => { const others = LET.filter((c) => c !== m), arr = lv === 1 ? (() => { const a = r.shuffle(others); a.splice(at[i], 0, m); return a; })() : (() => { let a; do { a = r.shuffle([m, m, m, ...others, others[Math.floor(r.next() * 3)]]); } while (/(.)\1\1/.test(a.join(''))); return a; })();
    let cursive = []; if (lv === 3) do { cursive = r.shuffle([1, 1, 1, 0, 0, 0, 0]); } while (new Set(cursive.filter((_, j) => arr[j] === m)).size < 2);
    return { need, lead: () => cell(script(m, 50), `flex:1 1 0;background:${T.tealSoft};border-color:${T.tealSoft}`, `data-flk-model="${m}"`), opts: arr.map((c, j) => ({ w: c, right: c === m, html: () => (cursive[j] ? `<div style="transform:translateY(${/[pq]/.test(c) ? -4 : 3}px)">${K.cur(c, 28)}</div>` : script(c, lv === 1 ? 52 : 40)) })) }; });
  const lines = lv === 3 ? label('J’écris b, d, p') + ['b', 'd', 'p'].map((c, i) => K.ruled('w' + i, 23, W, [{ text: c, x: 34 }, { text: c, x: 104, role: 'trace' }, { text: c, x: 174, role: 'trace' }])).join('') : '';
  return page('b, d, p ou q ?', ff + rows(L, { k, leadW: 86, avail: lv === 3 ? 372 : 690, need }) + lines, { mots: models }, [but(lv === 1 ? 'L’enfant regarde de quel côté est le rond et retrouve la même lettre.' : lv === 2 ? 'L’enfant repère toutes les lettres pareilles au modèle, sans confondre celles qui se ressemblent.' : 'L’enfant reconnaît la même lettre en script et en cursive, puis il l’écrit.'),
    faire(`L’enfant suit le modèle bleu avec le doigt, dans le sens de l’écriture, et dit le nom de la lettre. Il entoure ${lv === 1 ? 'la lettre pareille' : 'les trois lettres pareilles'} sur la ligne${lv === 3 ? ', en script ou en cursive. En bas, il repasse les deux lettres grises et continue la ligne' : ''}.`),
    lire(['Sur chaque ligne : Regarde bien la lettre bleue. La barre est-elle en haut ou en bas ? Le rond est-il à gauche ou à droite ? ' + (lv === 1 ? 'Entoure la même lettre.' : 'Entoure les trois lettres pareilles.')]),
    cle(L.map((l, i) => `${models[i]} : ${lv === 1 ? 'case' : 'cases'} ${l.opts.map((o, j) => (o.right ? j + 1 : 0)).filter(Boolean).join(', ').replace(/, (\d+)$/, lv === 1 ? ', $1' : ' et $1')}`)), savoir('b : la barre monte, le rond est à droite. d : la barre monte, le rond est à gauche. p : la barre descend, le rond est à droite. q : la barre descend, le rond est à gauche. Confondre ces lettres est normal à cinq ans.')]);
};

/* ---------------------------------------------------------------- K-916 les sons dans les mots */
const long = (s) => D.LONGSON[s] || (s === 'c' ? 'k' : s);
M.sons = (lv, rng, ctx) => {
  const B = D.PHON;
  if (lv === 1) {
    const bank = B.filter((b) => b.n <= 3 && b.sons.every((s) => D.DURE.test(s))).map((b) => ({ say: `${b.sons.map(long).join(' … ')} … Quel est le mot ?`, r: [b.w, b.pic], x: B.filter((q) => q.sons[0] !== b.sons[0] || q.n !== b.n).filter((q) => q.w !== b.w && q.sons.filter((s) => b.sons.includes(s)).length <= 1).map((q) => [q.w, q.pic]), key: b.w }));
    const C = choose({ tag: 'sons1', ctx, rng, bank, n: 5, k: 3 });
    return page('Je colle les sons', C.html, { mots: C.key }, [but('L’enfant écoute les sons d’un mot, les colle dans sa tête et reconnaît le mot.'), noms(C.names.text), faire('Dites les sons, pas le nom des lettres : « fff », jamais « effe ». Faites durer chaque son, avec une petite pause entre deux sons. L’enfant redit les sons de plus en plus vite, trouve le mot et entoure l’image.'), lire(C.say), cle(C.key), savoir('Tous les sons de ces mots peuvent durer : c’est le plus facile pour commencer. Dans certaines régions, on entend un petit « e » à la fin de « lune » ou de « rose » : dites ces mots comme dans votre classe.')]);
  }
  if (lv === 2) {
    const ok = (s) => D.LONGSON[s] || /^(a|i|o|u|é|ou|on|an|in|eu)$/.test(s), one = (b, s) => b.sons.filter((q) => q === s).length === 1, mk = (b, s) => ({ pic: b.pic, w: b.w, say: `Dis ${b.w}. Où entends-tu ${long(s)} ?`, key: `${b.w} : ${long(s)} ${b.sons[0] === s ? 'au début' : 'à la fin'}` });
    const deb = B.filter((b) => D.LONGSON[b.sons[0]] && one(b, b.sons[0])).map((b) => mk(b, b.sons[0])), fin = B.filter((b) => b.n > 2 && ok(b.sons[b.n - 1]) && one(b, b.sons[b.n - 1])).map((b) => mk(b, b.sons[b.n - 1])), both = deb.filter((d) => fin.some((f) => f.w === d.w));
    const P1 = deb.filter((d) => !both.includes(d) || both.indexOf(d) % 2 === 0), P2 = fin.filter((f) => !P1.some((d) => d.w === f.w));
    const t = tableOf({ tag: 'sons2', ctx, n: 6, cols: [{ id: 'debut', w: 'au début', html: (px) => FA.place('debut', px * 1.2) }, { id: 'fin', w: 'à la fin', html: (px) => FA.place('fin', px * 1.2) }], pools: [P1, P2] });
    return page('Où est le son ?', t.html, { mots: t.picked.map((q) => q.x.w) }, [but('L’enfant entend un son dans un mot et dit s’il est au début ou à la fin.'), noms(num(t.picked.map((q) => q.x.w)).join('. ') + '.'), faire('Montrez les deux colonnes : la première vague est rouge pour « au début », la dernière pour « à la fin ». Dites le mot lentement en faisant durer le son. L’enfant colorie le rond de la bonne colonne.'), lire(num(t.say)), cle(t.key), savoir('Dites le son que l’on entend, pas le nom de la lettre.')]);
  }
  const n = 5, slots = 5, got = deal(B, n, ctx, 'sons3', () => true, (h) => { const c = h.map((x) => x.n); return new Set(c).size >= 3 && Math.max(...[2, 3, 4].map((q) => c.filter((y) => y === q).length)) <= 2; });
  const L = got.map((p) => ({ need: p.n, lead: K.leadOf(p.pic), opts: Array.from({ length: slots }, (_, j) => ({ w: 'jeton', right: j < p.n, html: () => K.dot })) }));
  return page('Un jeton pour chaque son', rows(L, { k: slots, leadW: 124 }), { mots: got.map((p) => p.w) }, [but('L’enfant découpe un mot en sons et avance un jeton pour chaque son qu’il entend.'), noms(num(got.map((p) => p.w)).join('. ') + '.'), faire('Donnez cinq jetons à l’enfant. Dites le mot lentement. À chaque son, l’enfant avance un jeton, de gauche à droite ; il colorie ensuite autant de ronds. Demandez : « Quel son as-tu entendu en premier ? en dernier ? »'), lire(num(got.map((p) => `Dis ${p.w}, très lentement. Combien de sons entends-tu ?`))), cle(got.map((p) => `${p.w} : ${p.n} sons (${p.sons.map(long).join(' | ')})`)), savoir('On compte les sons, pas les lettres : dans « chat », on entend deux sons, ch et a. Si l’on dit le « e » de « robe » ou de « lune » dans votre région, l’enfant avance un jeton de plus : c’est juste aussi.')]);
};

/* ---------------------------------------------------------------- K-927 raconter ce que j'ai vécu */
/** places that one story could name together: never offered as a wrong answer beside each other */
const AUTOUR = { tente: ['forêt'], rivière: ['forêt', 'tente'], forêt: ['tente', 'rivière'], maison: ['dans le jardin'], 'dans le jardin': ['maison'] };
const HANDW = ['Qui était là ?', 'Quand était-ce ?', 'Où étiez-vous ?', 'Que s’est-il passé ?', 'Qu’as-tu ressenti ?'];
function hand(w, h) {
  const H = FA.SVB.storyHand(w, h, [true, true, true, true, true]), S = [FA.SVB.personSign, FA.SVB.sunMoonSign, K.ICON.houseSign, K.ICON.bangSign, K.ICON.heartSign]; let g = '';
  H.fingers.forEach((f, i) => { const s = f.w * 0.92, cy0 = f.tipY + f.w * 0.62, a = (f.rot * Math.PI) / 180, dy = cy0 - f.baseY, cx = f.cx - dy * Math.sin(a), cy = f.baseY + dy * Math.cos(a); g += `<g transform="translate(${(cx - s / 2).toFixed(1)} ${(cy - s / 2).toFixed(1)})">${S[i](s)}</g>`; });
  return K.svgBox(H.svg.replace(/<\/svg>$/, g + '</svg>'), 'data-flk-hand="1"');
}
M.recit = (lv, rng, ctx) => {
  if (lv < 3) {
    let got = deal(X.VECU, lv, ctx, 'recit' + lv, (x, out) => !out.some((o) => o.f === x.f || o.t === x.t)); if (lv === 2) { const seen = new Set(got.map((v) => v.ou[1])), sp = [...new Map(X.VECU.flatMap((v) => [v.ou, ...v.xou]).map((p) => [p[1], p])).values()]; got = got.map((v) => ({ ...v, xou: v.xou.concat(sp).reduce((out, p) => (out.length < 2 && !seen.has(p[1]) && !(AUTOUR[v.ou[0]] || []).includes(p[0]) && seen.add(p[1]) ? out.concat([p]) : out), []) })); } const F = (v) => { const r = X.VISAGES.find((q) => q[1] === v.f); return { say: `Que ressent ${v.t} ?`, r, x: X.VISAGES.filter((q) => q !== r && !(v.f === 'emotions/surprised' && /happy|scared/.test(q[1])) && !(v.f === 'emotions/angry' && /sad/.test(q[1])) && !(v.f === 'emotions/sad' && /angry/.test(q[1]))), key: r[0] }; };
    const items = got.flatMap((v) => [{ say: `Où était ${v.t} ?`, r: v.ou, x: v.xou }, { say: `De quoi ${v.t} parle-t-${/Malo|Karim|Noé/.test(v.t) ? 'il' : 'elle'} ?`, r: v.quoi, x: v.xquoi }, F(v)]);
    const k = lv === 1 ? 2 : 3, C = choose({ tag: 'recit' + lv, ctx, rng, bank: items, asked: items, n: items.length, k, free: true, avail: lv === 1 ? 430 : 690 });
    return page('Je raconte ce que j’ai vécu', C.html + (lv === 1 ? draw('Moi, un jour…', 230) : ''), { mots: got.map((v) => v.t + ' ' + v.quoi[0]) }, [but('L’enfant écoute un récit de vie et retient où cela s’est passé, ce qui est arrivé et ce que la personne a ressenti. Il raconte ensuite comme elle.'), faire(`Lisez ${lv === 1 ? 'le récit' : 'un récit'}, puis posez ses trois questions : l’enfant entoure une image sur chaque ligne.${lv === 1 ? ' En bas, il dessine un moment qu’il a vécu et le raconte : où, quoi, comment il se sentait.' : ' Faites de même avec le deuxième récit. Pour finir, l’enfant raconte un moment à lui.'}`), ...got.map((v) => txt(`Le récit ${K.dAp(v.t)}`, v.text)), lire(C.say), noms(C.names.text), cle(C.key.map(X.art))]);
  }
  const ideas = queue(X.IDEES.flatMap((x) => x[1]), ctx, 'idees').slice(0, 5), strip = `<div class="vk-row" style="width:${W}px;height:104px;flex-shrink:0">${ideas.map((p) => cell(pic(p, 84), 'flex:1 1 0;padding:4px', 'data-vk-look="1"')).join('')}</div>`;
  const mid = `<div class="vk-row" style="width:${W}px;flex:1 1 auto;min-height:380px">${cell(hand(258, 330), 'width:312px;flex-shrink:0;padding:6px 6px 6px 34px', '', 'vk-cell')}${draw('Mon histoire vraie', 380, 100)}</div>`;
  return page('Je raconte avec ma main', strip + mid + label('Ce que l’enfant a dit, écrit par un adulte') + K.aline() + K.aline(), { mots: ideas }, [but('L’enfant raconte un moment vécu sans rien oublier d’important : qui, quand, où, quoi, et ce qu’il a ressenti.'), faire('Les images du haut donnent des idées ; l’enfant peut aussi raconter tout autre chose. Il dessine d’abord. Puis il raconte en touchant les doigts de la main, l’un après l’autre : chaque signe pose une question. Écrivez une ou deux de ses phrases en bas et relisez-les-lui.'), lire(HANDW.map((q, i) => `${['Le pouce', 'L’index', 'Le majeur', 'L’annulaire', 'L’auriculaire'][i]} : ${q}`), 'Les questions des doigts'), suite('Le groupe pose une question à celui qui a raconté. On ne force pas un enfant à raconter ce qu’il ne veut pas dire.')]);
};

/* ---------------------------------------------------------------- K-928 devinettes */
M.devinettes = (lv, rng, ctx) => {
  const n = lv === 1 ? 4 : lv === 2 ? 5 : 3, C = choose({ tag: 'devine' + lv, ctx, rng, bank: X.DEVINETTES.slice(...[[0, 8], [8, 18], [18, 24]][lv - 1]).map((d) => ({ ...d, key: d.r[0] })), n, k: lv + 1, avail: lv === 3 ? 440 : 690, free: lv === 3 });
  return page('Devinettes : qui suis-je ?', C.html + (lv === 3 ? draw('Ma devinette', 220) : ''), { mots: C.key }, [but('L’enfant garde tous les indices en tête, les vérifie sur chaque image et explique son choix.'), noms(C.names.text), faire('Lisez la devinette en entier : l’enfant attend la fin avant de répondre. Relisez ensuite un indice à la fois. Quelle image ne convient plus ? Il entoure celle qui va avec tous les indices.' + (lv === 3 ? ' En bas, il dessine un animal ou un objet en secret et donne trois indices aux autres.' : '')), lire(C.say), cle(C.key), lv < 3 ? suite('L’enfant invente un indice de plus pour la devinette qu’il a trouvée.') : null]);
};

/* ---------------------------------------------------------------- K-937 allonger une phrase */
const PETIT = { 1: ['parce que'], 2: ['pour', 'quand', 'parce que'], 3: ['qui'] };
M.allonger = (lv, rng, ctx) => {
  const n = lv === 1 ? 4 : lv === 2 ? 5 : 3, C = choose({ tag: 'allonger' + lv, ctx, rng, bank: X.ALLONGER.filter((a) => a.lv === lv), n, k: lv === 1 ? 2 : 3, avail: lv === 3 ? 430 : 690, leadW: 118, free: true });
  return page('Ma phrase devient plus longue', C.html + (lv === 3 ? draw('Voici un… qui…', 230) : ''), { mots: C.key }, [but(`L’enfant construit une phrase plus longue avec ${PETIT[lv].map((w) => `« ${w} »`).join(', ')} : la suite doit aller avec le début.`), faire('L’image de gauche montre le début de la phrase. Lisez ce début et arrêtez-vous. L’enfant décrit les autres images, entoure celle qui finit bien la phrase, puis il dit la phrase entière.' + (lv === 3 ? ' En bas, il invente sa propre phrase et la dessine : « Voici un chat qui… »' : '')), lire(num(C.say)), { label: 'Ce que montrent les images', text: C.names.text, small: true }, cle(C.key), suite('Dites la même phrase avec une autre fin, drôle ou impossible : l’enfant dit ce qui ne va pas.')]);
};

/* ---------------------------------------------------------------- K-940 que va-t-il se passer ? */
M.prevoir = (lv, rng, ctx) => {
  const n = lv === 2 ? 4 : 3, C = choose({ tag: 'prevoir' + lv, ctx, rng, bank: X.PREVOIR.filter((a) => a.lv === lv).map((a) => { const { lead, ...r } = a; return lead ? a : r; }), n, k: 3, avail: lv === 2 ? 690 : 440, leadW: lv === 3 ? 0 : 112, free: true });
  return page('Que va-t-il se passer ?', C.html + (lv === 2 ? '' : draw(lv === 1 ? 'Et après ?' : 'Le début de mon histoire', 220)), { mots: C.key }, [but('L’enfant s’appuie sur des indices pour imaginer la suite d’une histoire, et il dit quel indice l’a aidé.'), noms(C.names.text), faire('Lisez le début et arrêtez-vous. Demandez d’abord : « Qu’as-tu entendu d’important ? » L’enfant entoure ensuite l’image de la suite et dit son indice.' + (lv === 1 ? ' En bas, il dessine la suite d’une des histoires.' : lv === 3 ? ' En bas, il dessine un début d’histoire ; un camarade imagine la suite.' : '')), lire(lv === 3 ? C.say : num(C.say)), cle(C.key.map(X.art)), savoir('Une autre suite est possible si l’enfant la justifie avec un mot du texte : acceptez-la et comparez.')]);
};

/* ---------------------------------------------------------------- K-941 raconter les trois petits cochons */
const PRESENTE = txt('L’histoire à lire', X.COCHONS);
M.raconter = (lv, rng, ctx) => {
  const T0 = Object.fromEntries(FA.TALE.map((t) => [t.id, t])), v = K.noOf(ctx) - 1, sets = lv === 1 ? [['depart', 'souffle', 'fuite'], ['paille', 'briques', 'fuite'], ['depart', 'briques', 'fuite'], ['paille', 'souffle', 'fuite'], ['depart', 'bois', 'souffle']] : lv === 2 ? [['paille', 'bois', 'souffle', 'fuite'], ['depart', 'paille', 'briques', 'fuite'], ['depart', 'bois', 'souffle', 'briques'], ['paille', 'souffle', 'briques', 'fuite'], ['depart', 'souffle', 'briques', 'fuite']] : [FA.TALE.map((t) => t.id)];
  const ids = sets[v % sets.length], o = order({ ctx, seq: ids.map((id) => ({ id, w: T0[id].w, html: (w, h) => FA.talePanel(id, w, h) })), cols: 2, ph: lv === 1 ? 250 : lv === 2 ? 200 : 170, step: 3, last: lv === 1 ? draw('Le moment que je préfère', 200, 200) : '' });
  return page('Les Trois Petits Cochons', o.html + (lv === 2 ? draw('Ma maison à l’abri du loup', 120) : ''), { mots: ids }, [but('L’enfant écoute un conte, remet ses moments dans l’ordre et le raconte avec ses mots : d’abord, ensuite, à la fin.'), faire(`Lisez l’histoire. L’enfant dit ce que montre chaque image et écrit 1 sous ce qui arrive d’abord, puis 2, et ainsi de suite jusqu’à ${ids.length}. Il raconte ensuite toute l’histoire en suivant ses numéros.${lv === 1 ? ' Dans le quatrième cadre, il dessine le moment qu’il préfère.' : lv === 2 ? ' En bas, il dessine une maison solide.' : ''}`), PRESENTE, cle(o.key), savoir('Conte traditionnel, raconté ici avec nos mots.')]);
};

/* ---------------------------------------------------------------- K-944 qui parle ? */
const QUI = { loup: 'le loup', paille: 'le cochon à la maison de paille', bois: 'le cochon à la maison de bois', briques: 'le cochon à la maison de briques' };
M.marionnettes = (lv, rng, ctx) => {
  const ids = lv === 1 ? ['loup', 'briques'] : lv === 2 ? ['loup', 'paille', 'briques'] : ['loup', 'paille', 'bois', 'briques'], t = tableOf({ tag: 'mario' + lv, ctx, keep: true, n: lv === 1 ? 4 : lv === 2 ? 6 : 5, avail: lv === 2 ? 690 : lv === 1 ? 460 : 540, colPx: 82, headH: 100, cols: ids.map((id) => ({ id, w: '', html: (px) => pic('d:actor-' + id, px) })), pools: ids.map((id) => K.apart(lv === 1 ? X.REPLIQUES1[id] : X.REPLIQUES[id], ctx, 'mario' + lv + id).map((s) => ({ say: `« ${s} »`, key: QUI[id] }))) });
  return page('Qui parle ? Les marionnettes', t.html + (lv === 2 ? '' : draw('Ma marionnette', lv === 1 ? 210 : 130)), { mots: t.say }, [but('L’enfant reconnaît qui parle à ce que dit le personnage, puis il joue le conte avec une voix pour chacun.'), { label: NOMS, text: 'En haut : ' + ids.map((id) => QUI[id]).join(', ') + '.' }, faire('Racontez d’abord Les Trois Petits Cochons. Lisez ensuite chaque réplique d’une voix neutre, pour que le ton ne donne pas la réponse. L’enfant colorie le rond sous le personnage qui parle.' + (lv === 2 ? '' : ' En bas, il dessine une marionnette ; un adulte la découpe et la colle sur un bâtonnet au bout arrondi.')), lire(t.say, 'Les répliques à lire, ligne par ligne'), cle(t.key), lv === 3 ? null : PRESENTE, suite('Quatre enfants jouent : grosse voix ou petite voix ? Le reste du groupe souffle comme le loup.')]);
};

/* ---------------------------------------------------------------- K-943 deux contes */
const bothPic = (px) => `<div style="display:flex;gap:2px">${pic('d:rouge-1', px * 0.86)}${again('farm animals/goat', px * 0.86)}</div>`;
M.deuxcontes = (lv, rng, ctx) => {
  const C = ['C', 'V', 'D'], cols = [{ id: 'chaperon', w: 'Le Chaperon rouge', html: (px) => pic('d:rouge-1', px) }, { id: 'chevreaux', w: 'Les sept chevreaux', html: (px) => again('farm animals/goat', px) }, { id: 'deux', w: 'les deux contes', html: bothPic }].slice(0, lv === 1 ? 2 : 3);
  const pools = C.slice(0, cols.length).map((c) => X.COMPARER.filter((o) => o.in === c).map((o) => ({ pic: o.pic, w: o.w, say: `${o.w[0].toUpperCase()}${o.w.slice(1)} : dans quel conte ${/^les/.test(o.w) ? 'sont-elles' : 'est-' + (/^la |herbe|horloge/.test(o.w) ? 'elle' : 'il')} ?`, key: `${o.w} : ${{ C: 'Le Petit Chaperon rouge', V: 'Le Loup et les sept chevreaux', D: 'les deux contes' }[c]} (${o.why})` })));
  const t = tableOf({ tag: 'contes' + lv, ctx, n: lv === 3 ? 4 : 5, avail: lv === 3 ? 470 : 690, cols, pools });
  return page('Deux contes avec un loup', t.html + (lv === 3 ? drawRow(['La fin du Chaperon rouge', 'La fin des chevreaux'], 200) : ''), { mots: t.picked.map((q) => q.x.w) }, [but('L’enfant compare deux contes : ce qui est seulement dans l’un, seulement dans l’autre, ou dans les deux.'), faire('Racontez les deux contes, un par jour. Montrez les colonnes, puis nommez l’image de la ligne. L’enfant colorie le rond sous le bon conte et explique.' + (lv === 3 ? ' Demandez : « À quel moment du conte est-ce ? » Pour « les deux contes », il raconte les deux moments. En bas, il dessine les deux fins et dit ce qui est pareil et ce qui est différent.' : '')), txt('Le Petit Chaperon rouge', X.CHAPERON), txt('Le Loup et les sept chevreaux', X.CHEVREAUX), lire(num(t.say)), cle(t.key), savoir('Le Petit Chaperon rouge : Charles Perrault, puis les frères Grimm (la fin avec le chasseur). Le Loup et les sept chevreaux : les frères Grimm. Racontés ici avec nos mots.')]);
};

/* ---------------------------------------------------------------- K-832 cette histoire me rappelle */
M.rappelle = (lv, rng, ctx) => {
  const h = nth(X.RAPPEL.filter((r) => r.lv === lv), ctx, 1), liv = lv === 2, cols = liv ? [{ id: 'vie', w: 'ma vie', html: (px) => pic('d:head-' + nth(['lea', 'noe', 'awa', 'malo', 'ines'], ctx), px) }, { id: 'livre', w: 'un livre', html: (px) => again('classroom/book', px) }] : [{ id: 'oui', w: 'cela y ressemble', html: (px) => K.thumb(true, px) }, { id: 'non', w: 'cela n’a rien à voir', html: (px) => K.thumb(false, px) }];
  const t = tableOf({ tag: 'rappel' + lv, ctx, cols, n: lv === 3 ? 5 : 4, avail: 450, pools: (liv ? [h.vie, h.livre] : [h.oui, h.non]).map((a, c) => a.map((s) => ({ say: s, key: liv ? ['sa vie', 'un livre'][c] : ['cela ressemble à l’histoire', 'cela n’a rien à voir'][c] }))) });
  return page('Cette histoire me rappelle…', t.html + draw('Moi, cela me rappelle…', 220), { mots: [h.t].concat(t.say) }, [but(liv ? 'L’enfant fait la différence entre un souvenir de sa vie et un souvenir de livre.' : 'L’enfant relie une histoire à ce qu’il a vécu et trouve le vrai lien, pas seulement un mot pareil.'), faire(`Lisez l’histoire « ${h.t} ». Lisez ensuite ce que disent quatre ou cinq enfants : `.replace('quatre ou cinq', lv === 3 ? 'cinq' : 'quatre') + (liv ? 'est-ce que l’enfant parle de sa vie ou d’un livre ?' : 'est-ce que cela ressemble à l’histoire ?') + ' L’enfant colorie le rond. En bas, il dessine son souvenir et le raconte ; écoutez-le sans le corriger.'), txt(`L’histoire : ${h.t}`, h.text), lire(t.say, 'Ce que disent les enfants'), cle(t.key), lv === 3 ? savoir('Certains souvenirs contiennent un mot de l’histoire, mais pas la même idée : demandez toujours « Qu’est-ce qui est pareil ? »') : null]);
};

/* ---------------------------------------------------------------- K-905 les écrits autour de nous */
M.ecrits = (lv, rng, ctx) => {
  const PAS = { pieton: ['stop'], stop: ['pieton'], farine: ['lait'], lait: ['farine'], sortie: ['ascenseur', 'metro', 'velo'], metro: ['pieton', 'velo', 'stop'], velo: ['pieton'], ascenseur: ['sortie'] }, SIGNES = ['sortie', 'toilettes', 'tri', 'pieton', 'stop', 'ascenseur', 'velo', 'metro'], near = (e, o) => lv < 3 || ['lait', 'farine'].includes(e.id) || SIGNES.includes(e.id) === SIGNES.includes(o.id);
  const E = X.AUTOUR.map(([id, say]) => ({ id, say, r: [FA.wrName(id), 'd:wr-' + id], key: FA.wrName(id) })), C = choose({ tag: 'ecrits' + lv, ctx, rng, bank: E.map((e) => ({ ...e, x: E.filter((o) => o !== e && !(PAS[e.id] || []).includes(o.id) && near(e, o)).map((o) => o.r) })), n: lv === 1 ? 5 : lv === 2 ? 4 : 3, k: lv + 1, avail: lv === 3 ? 440 : 690, picMax: 128, free: lv === 3 });
  return page('Les écrits autour de nous', C.html + (lv === 3 ? draw('Un panneau pour ma classe', 220) : ''), { mots: C.key }, [but('L’enfant sait que les panneaux, les enseignes et les paquets disent quelque chose, et il s’en sert sans savoir lire.'), noms(C.names.text), faire('Lisez ce qui se passe. L’enfant cherche l’écrit qui aide, l’entoure et dit ce qui l’a guidé : un dessin, une couleur, une première lettre.' + (lv === 3 ? ' Demandez aussi à quoi servent les autres écrits de la ligne. En bas, il invente un panneau utile pour la classe.' : '')), lire(C.say), cle(C.key), suite('En allant à la cantine ou dans la rue, cherchez ensemble trois écrits : à quoi servent-ils ?')]);
};

/* ---------------------------------------------------------------- K-938 histoire, poésie ou documentaire */
const GENRES = { album: ['une histoire', 'conte'], poesie: ['une poésie', 'poesie'], documentaire: ['un documentaire', 'documentaire'] };
M.genres = (lv, rng, ctx) => {
  const ids = lv === 1 ? ['album', 'documentaire'] : ['album', 'poesie', 'documentaire'], t = tableOf({ tag: 'genres' + lv, ctx, n: lv === 1 ? 4 : lv === 2 ? 5 : 4, avail: lv === 2 ? 690 : 480, headH: 132, colPx: 88, cols: ids.map((id) => ({ id, w: GENRES[id][0], html: (px) => pic('d:txt-' + GENRES[id][1], px) })), pools: ids.map((id) => (lv === 1 ? X.EXTRAITS[id].slice(0, 4) : lv === 2 ? X.EXTRAITS[id].slice(4) : X.EXTRAITS[id]).map((s) => ({ say: s, key: GENRES[id][0] }))) });
  return page(lv === 1 ? 'Histoire ou documentaire ?' : 'Histoire, poésie ou documentaire ?', t.html + (lv === 2 ? '' : draw(lv === 1 ? 'Ce que j’ai appris ou imaginé' : 'Une image pour la poésie', 190)), { mots: t.say }, [but('L’enfant entend si un texte raconte une histoire, ' + (lv === 1 ? '' : 'joue avec les mots comme une poésie ') + 'ou explique le monde.'), faire('Montrez les colonnes. Lisez l’extrait, puis demandez : est-ce que l’on raconte quelque chose d’inventé, ' + (lv === 1 ? '' : 'est-ce que cela rime et chante, ') + 'ou est-ce que l’on apprend quelque chose de vrai ? L’enfant colorie le rond.' + (lv === 2 ? '' : lv === 1 ? ' En bas, il dessine à partir du texte qu’il a préféré.' : ' Demandez à chaque fois : « Quel mot te l’a fait entendre ? » En bas, il dessine une image pour la poésie qu’il a entendue.')), lire(t.say), cle(t.key), savoir('Les extraits ont été écrits pour cette fiche. Les faits des documentaires sont vérifiés.')]);
};
module.exports = M;
