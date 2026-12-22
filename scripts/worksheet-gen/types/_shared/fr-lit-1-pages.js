/**
 * fr-lit-1-pages.js — the other CP French types of Batch fr-lit-1 (Daily Teaching System, 2026-12-21), G1-053 … G1-064:
 * dictation, copying, reading with punctuation, letters that change their sound, agreement, silent final letters, accents,
 * tu or vous, the subject and the verb, être and avoir, negative and exclamative sentences, writing in the style of a
 * small poem. Words and texts: data/literacy/fr-lit-1-pages.js. Page kit: fr-lit-1-kit.js.
 */
'use strict';
const X = require('./fr-lit-1-kit.js');
const D = require('../../data/literacy/fr-lit-1-pages.js');
const { I, api } = require('../../data/literacy/fr-lit-1-sounds.js');
const { K, T, W, esc } = X;

const hash = (s) => { let h = 7; for (const c of String(s)) h = (h * 31 + c.codePointAt(0)) % 100003; return h; };
const key = (x) => hash(typeof x === 'string' ? x : JSON.stringify(x));
/** k entries of a pool for copy v: one fixed order, the copies walk through it */
const deal = (pool, k, v, salt = '', max = k) => X.window(pool.slice().sort((a, b) => key(a + salt) - key(b + salt) || key(a) - key(b)), k, v, 0, max);
const abc = 'abcdefghijkl';
const num = X.num;
const grid = (cards, cols, gap = 8) => `<div style="display:grid;grid-template-columns:repeat(${cols},max-content);justify-content:space-between;row-gap:${gap}px;width:${W}px">${cards.join('')}</div>`;
const draw = (label, minH = 90) => `<div data-lc-open="1" style="display:flex;flex:1 1 auto;min-height:${minH}px">${K.drawBox(W, minH, label, '', 'flex:1 1 auto')}</div>`;
const sayWith = (w) => `<span class="fr-t" data-fr-read="1">${X.muted(w)}</span>`;
/** a writing line of the exercise book with a letter in the margin */
const line = (n, i, o = {}) => X.seyes(n, { i, labels: o.labels || (o.abc ? Array.from({ length: n }, (_, k) => ({ line: k, html: X.mark(k + (o.from || 0)) })) : []), ...o });
const steps = (list) => X.cream(list.map((s, i) => `<span class="fr-t" data-dk-box style="font-size:16px;line-height:20px"><span style="color:${T.teal}">${i + 1}.</span> ${esc(s)}</span>`).join(''), W, 40, 'justify-content:space-between;padding:0 14px;');
const boxes = (list) => X.row(list.map((s) => `<span class="c3-opt" data-dk-box style="gap:8px">${K.L2A.tickBox(22)}<span class="fr-t" style="font-size:16px;line-height:20px">${esc(s)}</span></span>`).join(''), 26, 'flex-wrap:nowrap;');

/* ================================================================ G1-053 dictation */
/** the model at the foot, folded under the sheet before the dictation */
function fold(words, i = 12) {
  const list = lowLast(words);
  const rows = [], step = (W - 40) / (list.length > 4 ? 3 : list.length === 1 ? 1 : 2), per = list.length > 4 ? 3 : list.length === 1 ? 1 : 2;
  list.forEach((s, k) => { rows.push({ line: Math.floor(k / per), text: s, role: 'model', x: 38 + (k % per) * step }); });
  const labels = list.map((_, k) => ({ line: Math.floor(k / per), html: X.mark(k), x: 4 + (k % per) * step }));
  return `<div data-fr-fold="1" style="display:flex;flex-direction:column;gap:5px;border-top:2px dashed ${T.inkSoft};padding-top:6px;margin-top:4px;width:${W}px">${X.small('Plie ici avant la dictée. Déplie pour corriger : voici le modèle.')}${X.seyes(Math.ceil(list.length / per), { i, margin: 30, items: rows, labels, open: false })}</div>`;
}
/** words with a letter that goes below the line stand last: nothing is written under them */
const lowLast = (list, f = (x) => x) => { const d = (x) => /[fjpgyq]/.test(f(x)) ? 1 : 0; return list.slice().sort((a, b) => d(a) - d(b)); };
function dictee(o, rng) {
  const { level, unit, v } = o, B = D.DICTEE[unit]; let html = '';
  if (level === 1) {
    const list = lowLast(deal(B.a, 6, v), (x) => x[0]), say = list.map((x) => x.join(''));
    html += X.part(unit === 'mots' ? 'Écoute. Écris la fin du mot. Attention à la lettre muette !' : 'Écoute. Le début de la syllabe est là : écris la suite.');
    const items = list.map((x, k) => ({ line: Math.floor(k / 2), text: x[0], role: 'model', x: 60 + (k % 2) * 350 }));
    const labels = list.map((x, k) => ({ line: Math.floor(k / 2), html: X.mark(k), x: k % 2 ? 368 : 8 }));
    html += `<div data-fr-write="${esc(say.join(' '))}" style="display:flex">${X.seyes(3, { i: 16, items, labels })}</div>`;
    X.readAloud(unit === 'mots' ? 'Mots à dicter' : 'Syllabes à dicter', X.rows(say));
    html += X.part('Relis avec le doigt. Corrige en vert avec le modèle.') + boxes(['Je relis chaque son.', 'Je compare avec le modèle.', 'Je corrige en vert.']);
    html += X.part('Écris encore une fois ce qui était difficile.') + X.seyes(2, { i: 16 }) + fold(say);
  } else if (level === 2) {
    const say = lowLast(deal(B.b, 6, v));   // dictated in the order of the model
    html += X.part('Écoute, répète, puis écris le mot après son signe.');
    const labels = say.map((x, k) => ({ line: k % 3, html: X.mark(k), x: k < 3 ? 8 : 350 }));
    html += `<div data-fr-write="${esc(say.join(' '))}" style="display:flex">${X.seyes(3, { i: 16, labels })}</div>`;
    X.readAloud('Mots à dicter', X.rows(say));
    html += X.part('Relis avec le doigt. Corrige en vert avec le modèle.') + boxes(['Je relis chaque son.', unit === 'mots' ? 'Je vérifie la lettre muette.' : 'Je vérifie chaque lettre.', 'Je corrige en vert.']);
    html += X.part('Écris encore une fois les mots difficiles.') + X.seyes(2, { i: 16 }) + fold(say);
  } else {
    const say = deal(B.c, 2, v);
    X.readAloud('Phrases à dicter', X.rows(say, '\n'));
    html += X.part('Écoute la phrase, répète-la, compte ses mots.');
    html += X.row(say.map((s, i) => `${num(i)}<span class="fr-t" data-dk-box style="font-size:18px;line-height:22px">Il y a</span>${X.ans(String((s.match(/[\p{L}]+(’)?/gu) || []).filter((w) => !/’$/.test(w)).length), { calc: 'mots:' + s, keyText: `${(s.match(/[\p{L}]+/gu) || []).length} mots` })}<span class="fr-t" data-dk-box style="font-size:18px;line-height:22px">mots.</span>`).join('<span style="width:40px"></span>'), 10);
    html += X.part('Écris les deux phrases.') + `<div data-fr-write="${esc(say.join(' '))}" style="display:flex">${X.seyes(4, { i: 14, labels: say.map((_, i) => ({ line: i * 2, html: X.mark(i) })) })}</div>`;
    html += X.part('Relis, vérifie, corrige en vert.') + boxes(['la majuscule', 'les espaces', 'les lettres muettes', 'le point']) + X.seyes(1, { i: 14 }) + foldLines(say);
  }
  if (unit === 'mots' && level < 3) X.note('Dire le mot, puis sa famille : long, longue · froid, froide · gros, grosse · grand, grande · rond, ronde.');
  X.note('Dictée : dire le mot ou la phrase, faire répéter, faire compter les syllabes ou les mots, puis laisser écrire sans presser. Un son est juste s’il est écrit avec des lettres qui le font entendre ; l’orthographe se corrige avec le modèle, par l’enfant lui-même.');
  return html;
}
const foldLines = (list) => `<div data-fr-fold="1" style="display:flex;flex-direction:column;gap:5px;border-top:2px dashed ${T.inkSoft};padding-top:6px;margin-top:4px;width:${W}px">${X.small('Plie ici avant la dictée. Déplie pour corriger : voici le modèle.')}${X.seyes(list.length, { i: 12, margin: 30, items: list.map((s, k) => ({ line: k, text: s, role: 'model', x: 38 })), labels: list.map((_, k) => ({ line: k, html: X.mark(k), x: 4 })), open: false })}</div>`;

/* ================================================================ G1-054 copying */
/** a wrong copy of a word: a letter left out, two letters swapped, one letter changed */
function faulty(w, rng, kinds) {
  const c = [...w], mid = 1 + (hash(w) % Math.max(1, c.length - 2)), sw = { a: 'o', o: 'a', u: 'n', n: 'u', b: 'd', d: 'b', p: 'q', m: 'n', t: 'f', é: 'e', e: 'a', i: 'u', l: 't', r: 'n', s: 'z', v: 'u' };
  const out = [];
  out.push(c.filter((_, i) => i !== mid).join(''));
  const s = c.slice(); [s[mid], s[mid + 1 < c.length ? mid + 1 : mid - 1]] = [s[mid + 1 < c.length ? mid + 1 : mid - 1], s[mid]]; out.push(s.join(''));
  const k = c.findIndex((x, i) => i !== mid && sw[x]); if (k >= 0) { const z = c.slice(); z[k] = sw[z[k]]; out.push(z.join('')); }
  return rng.shuffle([...new Set(out)].filter((x) => x !== w)).slice(0, 2);
}
function copie(o, rng) {
  const { level, unit, v } = o, B = D.COPIE[unit].levels[level - 1]; let html = '';
  html += steps(level === 1 && unit === 'mots' ? ['Je lis.', 'Je retiens.', 'Je cache.', 'J’écris.', 'Je compare.'] : ['Je lis.', 'Je découpe.', 'Je cache.', 'J’écris.', 'Je compare.']);
  const model = (s, size = 25) => `<span data-fr-write="${esc(s)}" style="display:flex">${X.t(s, size)}</span>`;
  const check = `<span data-dk-box style="line-height:0">${K.L2A.tickBox(24)}</span>`;
  const compare = (list, title) => {
    const hd = X.part(title), at = X.positions(rng, list.length, 3);
    return hd + X.col(list.map((w, i) => { const q = X.place(rng, w, faulty(w, rng), at[i]); return X.row(num(i) + X.card(X.t(w, 21), 150, 40, 'justify-content:center;') + X.pick(q.opts, q.right, { fs: 20, h: 38, minW: 130, gap: 10, read: false, calc: 'copie:' + w }), 12); }).join(''), 7);
  };
  if (unit === 'mots' && level < 3) {
    const ws = deal(B.w, level === 1 ? 5 : 4, v);
    html += X.part(level === 1 ? 'Copie les mots en cursive. Coche quand c’est pareil.' : 'Montre la lettre muette. Copie le mot en cursive.');
    html += X.col(ws.map((w) => X.row(X.card(model(w), 150, 56, 'justify-content:center;') + X.seyes(1, { i: 13, w: 465, margin: 20 }) + check, 12)).join(''), 9);
    if (level === 2) { const s = deal(B.s, 1, v)[0]; html += X.part('Copie la phrase. N’oublie ni la majuscule ni le point.') + X.card(model(s, 24), W, 46, 'justify-content:center;') + X.seyes(1, { i: 13 }); }
    html += compare(deal(D.COPIE.mots.levels[level - 1].w.filter((w) => !ws.includes(w)).concat(ws), 3, v, 'c'), 'Quelle copie est juste ? Entoure-la.');
  } else {
    const k = unit === 'phrase' && level === 1 ? 2 : unit === 'phrase' && level === 2 ? 2 : 3, all = level === 3 && unit === 'phrase' ? X.window(B.s.map((_, i) => i).filter((i) => i % 3 === 0), 1, v).flatMap((q) => B.s.slice(q, q + 3)) : deal(B.s, k, v);
    if (unit === 'phrase' && level === 1) {
      html += X.part('Lis la phrase, groupe par groupe. Copie-la en cursive.');
      html += all.map((s) => X.row(s.split(' | ').map((g) => X.card(model(g, 24), 'auto', 46, 'padding:0 16px;')).join(`<span style="width:0;height:34px;border-left:3px solid ${T.teal}"></span>`), 10) + X.seyes(1, { i: 14 })).join('');
      const f = all.map((s) => s.replace(/ \| /g, ' ')), hd = X.part('Une seule phrase est bien copiée. Entoure-la.');
      html += hd + sentenceCopies(f[0], rng, v) + X.part('Écris une phrase que tu connais.') + X.seyes(1, { i: 14 });
      X.note('Phrase libre : une majuscule, un point, des espaces entre les mots.');
    } else if (level === 2) {
      html += X.part('Lis la phrase. Trace un trait entre les groupes de mots.') + all.map((s) => X.card(model(s, 25), W, 48, 'justify-content:center;') + X.seyes(2, { i: 14 })).join('');
      html += X.part('Une seule phrase est bien copiée. Entoure-la.') + sentenceCopies(all[0], rng, v);
      X.note('Découpage : tout groupe qui a un sens est juste (« Le lion | dort | sous un arbre »).');
    } else {
      html += X.part(unit === 'phrase' ? 'Lis l’histoire. Copie-la par groupes de mots.' : 'Lis les trois phrases. Copie-les par groupes de mots.') + X.card(X.col(all.map((s) => model(s, 22)).join(''), 4), W, 106, 'justify-content:center;') + X.seyes(6, { i: 13 }) + X.part('Colorie une étoile pour chaque phrase sans erreur.') + X.row([1, 2, 3].map(() => `<span data-dk-box style="line-height:0">${star(34)}</span>`).join(''), 22);
      html += X.part('Compare et coche.') + boxes(['les majuscules', 'les points', 'les espaces', 'chaque lettre']);
    }
  }
  X.note('Copie : la lecture d’abord, puis le mot ou le groupe écrit de mémoire, sans modèle sous les yeux ; hauteur des lettres et liaisons entre les lettres sur les lignes Seyès.');
  return html;
}
function sentenceCopies(s, rng, v) {
  const ws = s.slice(0, -1).split(' '), sp = ws.slice(); const j = 1 + (hash(s) % (ws.length - 2)); sp.splice(j, 2, ws[j] + ws[j + 1]);
  const A = sp.join(' ') + '.', B = s.charAt(0).toLowerCase() + s.slice(1), C = s.slice(0, -1);
  const q = X.place(rng, s, X.window([[A, B], [A, C], [B, C]], 1, v)[0], (v + hash(s)) % 3);
  return X.pick(q.opts, q.right, { fs: 20, h: 38, vertical: true, gap: 6, read: false, calc: 'copie:' + s, pad: 16 });
}

/* ================================================================ G1-055 punctuation */
const ARROW = {
  '.': (s) => `<svg width="${s * 1.5}" height="${s}" viewBox="0 0 48 32"><path d="M4 8 Q26 8 40 24" fill="none" stroke="${T.teal}" stroke-width="4" stroke-linecap="round"/><path d="M40 13 L41 25 L29 25" fill="none" stroke="${T.teal}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  '?': (s) => `<svg width="${s * 1.5}" height="${s}" viewBox="0 0 48 32"><path d="M4 25 Q26 25 40 9" fill="none" stroke="${T.teal}" stroke-width="4" stroke-linecap="round"/><path d="M29 8 L41 8 L40 20" fill="none" stroke="${T.teal}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  '!': (s) => `<svg width="${s * 1.5}" height="${s}" viewBox="0 0 48 32"><path d="M10 27 L4 8 M24 27 L24 4 M38 27 L44 8" fill="none" stroke="${T.teal}" stroke-width="4" stroke-linecap="round"/></svg>`,
};
const VOICE = { '.': 'la voix descend', '?': 'la voix monte', '!': 'la voix s’exclame' };
function ponct(o, rng) {
  const { level, v } = o, B = D.PONCT; let html = '';
  const marks = level === 1 ? ['.', '?'] : ['.', '?', '!'];
  html += X.cream(marks.map((m) => X.row(`<span class="fr-t" data-dk-box style="font-size:34px;line-height:36px;color:${T.teal}">${m}</span><span data-dk-box style="line-height:0">${ARROW[m](26)}</span><span class="fr-t" data-dk-box style="font-size:16px;line-height:20px">${VOICE[m]}</span>`, 10)).join(''), W, 54, 'justify-content:space-around;');
  const rows = (list) => X.col(list.map(([s, m], i) => X.card(`${num(i)}<span style="flex:1;display:flex">${X.t(s, 22)}</span>${X.pick(marks.map((q) => ({ text: VOICE[q], html: ARROW[q](20) })), marks.indexOf(m), { h: 36, minW: 46, pad: 6, gap: 6, read: false, calc: 'ponct:' + s, keyText: `${m} ${VOICE[m]}` })}`, W, 50, 'gap:8px;padding:0 12px;')).join(''), 6);
  if (level < 3) {
    const pool = B.base, k = level === 1 ? 5 : 4, q = 2 + (v % 2), mx = level === 1 ? 3 : 2, a = deal(pool.filter((x) => x[1] === '?'), level === 1 ? q : 2, v, '', mx), b = deal(pool.filter((x) => x[1] === '.'), k - a.length, v, '', mx), c = level === 2 ? deal(B.excl, 2, v) : [];
    let mix = rng.shuffle(a.concat(b, c)); for (let i = 0; i < 40 && mix.some((x, j) => j > 1 && x[1] === mix[j - 1][1] && x[1] === mix[j - 2][1]); i++) mix = rng.shuffle(mix);
    html += X.part('Colorie le signe de la fin. Entoure ce que fait la voix.') + rows(mix);
    const tr = deal(B.trio, level === 1 ? 1 : 2, v), TM = level === 1 ? ['.', '?'] : ['?', '.', '!'];
    html += X.part('Mêmes mots, autre voix ! Lis en suivant les points.') + X.col(tr.map((t) => X.row(TM.map((m) => X.card(X.t(`${t[0]}${m === '.' ? '.' : ' ' + m}`, 22) + `<span data-dk-box style="line-height:0">${ARROW[m](20)}</span>`, Math.floor((W - (TM.length - 1) * 9) / TM.length), 50, 'justify-content:center;gap:12px;')).join(''), 9)).join(''), 7);
    html += X.part('Lis trois fois. Colorie une étoile à chaque lecture.') + X.row(['pour bien lire', 'pour comprendre', 'pour mettre le ton'].map((s) => `<span data-dk-box style="line-height:0">${star(34)}</span><span class="fr-t" data-dk-box style="font-size:16px;line-height:20px">${s}</span>`).join(''), 14);
    if (level === 1) { const e = deal(B.end, 2, v), hd = X.part('Écoute la phrase. Écris le signe qui manque : « . » ou « ? ».'); html += hd + X.col(e.map(([s, m], i) => X.card(`${num(i)}${X.t(s, 22)}${X.ans(m, { calc: 'fin:' + s, w: 36, h: 36 })}`, W, 50, 'gap:8px;padding:0 12px;')).join(''), 6); }
  } else {
    const d = B.dial[(v - 1) % B.dial.length], other = B.end;
    html += X.part(`Lisez à deux : ${d.a} et ${d.b}. Mettez le ton.`) + K.card(d.l.map(([w, s]) => X.row(`<span class="fr-t" data-dk-box style="font-size:17px;line-height:24px;width:92px;color:${w === 'a' ? T.teal : '#B4532A'}">${esc(up(w === 'a' ? d.a : d.b))}</span><span data-dk-box data-fr-read="1" class="fr-t" style="font-size:21px;line-height:28px">– ${X.mutedText(s)}</span>`, 6)).join(''), W, 'auto', '', 'padding:10px 16px;display:flex;flex-direction:column;gap:5px;box-sizing:border-box;');
    const cnt = (m) => d.l.map((x) => x[1]).join('').split(m).length - 1;
    const hd = X.part('Combien y en a-t-il dans le dialogue ? Écris le nombre.');
    html += hd + X.row(['?', '!'].map((m) => `<span class="fr-t" data-dk-box style="font-size:30px;line-height:34px;color:${T.teal}">${m}</span>${X.ans(String(cnt(m)), { calc: `compte:${m}`, keyText: `${m} : ${cnt(m)}` })}`).join('<span style="width:50px"></span>'), 12);
    const e = rng.shuffle(deal(other.filter((x) => x[1] === '?'), 2, v).concat(deal(other.filter((x) => x[1] === '.'), 2, v)));
    const h2 = X.part('Écoute la phrase. Écris le signe qui manque : « . » ou « ? ».');
    html += h2 + X.col(e.map(([s, m], i) => X.card(`${num(i)}${X.t(s, 22)}${X.ans(m, { calc: 'fin:' + s, w: 36, h: 36 })}`, W, 46, 'gap:8px;padding:0 12px;')).join(''), 6);
    html += X.part('Colorie une étoile à chaque lecture à deux.') + X.row([1, 2, 3].map(() => `<span data-dk-box style="line-height:0">${star(38)}</span>`).join(''), 22);
  }
  if (level !== 2) X.note('Signe qui manque : lire la phrase avec le ton du corrigé ; la même phrase peut raconter ou demander.');
  X.note('Lecture à voix haute : la voix descend sur le point, monte sur le point d’interrogation, s’exclame sur le point d’exclamation. Dans une question avec où, qui ou pourquoi, elle monte peu ou descend : c’est normal. Lire d’abord soi-même une phrase de trois façons et faire deviner le signe.');
  return html;
}
const up = (s) => s.charAt(0).toLocaleUpperCase('fr') + s.slice(1);
const star = (s) => { const p = Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 0.42 : 0.95, a = -Math.PI / 2 + (i * Math.PI) / 5; return `${(s / 2 + (r * s * Math.cos(a)) / 2).toFixed(1)},${(s / 2 + (r * s * Math.sin(a)) / 2).toFixed(1)}`; }).join(' '); return `<svg width="${s}" height="${s}"><polygon points="${p}" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2" stroke-linejoin="round"/></svg>`; };

/* ================================================================ G1-056 letters that change their sound */
const hasPic = (w) => !!I[w];
/** the sign of the sound, for the teacher's page only */
const API = (s) => api(s);
function lettres(o, rng) {
  const { level, v } = o, B = D.LETTRES; let html = '';
  const ask = (title, a, b, n, labels, salt, big) => {
    const hd = X.part(title), k = Math.ceil(n / 2) + (v % 2 && n % 2 === 0 ? 0 : 0), la = deal(a.filter(hasPic), k, v, salt), lb = deal(b.filter(hasPic), n - k, v, salt);
    const mix = X.unpat(rng, la.map((w) => [w, 0]).concat(lb.map((w) => [w, 1])), (x) => x[1] === 0), cw = Math.floor((W - 24) / 4);
    return hd + grid(mix.map(([w, j]) => X.card(`${X.fig(I[w].p, big ? 64 : 60)}${X.t(w, 20, { html: hi(w, title) })}${X.pick(labels, j, { fs: 18, h: 32, minW: 50, pad: 8, gap: 6, read: false, calc: 'bruit:' + w, keyText: `${w} ${API(labels[j])}` })}`, cw, big ? 142 : 140, 'flex-direction:column;justify-content:space-between;padding:6px 4px;')), 4);
  };
  const rule = (L, before, a, b) => X.cream(`<span class="fr-t" data-dk-box style="font-size:17px;line-height:22px"><span style="color:${T.teal}">${L}</span> devant ${before.map((x) => `<span style="color:#B4532A">${x}</span>`).join(', ')} se lit « ${a} ». Devant ${['a', 'o', 'u', 'l', 'r'].map((x) => `<span style="color:#B4532A">${x}</span>`).join(', ')}, il se lit « ${b} ».</span>`, W, 42, 'justify-content:center;');
  if (level === 1) {
    html += rule('c', ['e', 'i', 'y'], 's', 'k') + ask('Lis le mot. Regarde la lettre après « c ». Entoure le son.', B.c.k, B.c.s, 8, ['k', 's'], 'c', true);
    const hd = X.part('Range les lettres : écris chaque lettre dans sa boîte.'), L = rng.shuffle(['a', 'e', 'i', 'o', 'u', 'y']);
    html += hd + X.row(L.map((x) => `<span class="fr-cell" data-dk-box style="width:44px;height:40px;font-size:24px">${x}</span>`).join(''), 14, 'justify-content:center;') + X.row([['c se lit « k » devant…', 'a, o, u'], ['c se lit « s » devant…', 'e, i, y']].map(([t, k]) => `<div style="display:flex;flex-direction:column;gap:5px">${`<span class="fr-t" data-dk-box style="font-size:17px;line-height:22px">${esc(t)}</span>`}${X.ans(k, { w: 328, h: 52, calc: 'boite:' + t, keyText: k })}</div>`).join(''), 19);
    html += X.part('Écris un mot où « c » se lit « k », puis un mot où il se lit « s ».') + X.seyes(2, { i: 14 }); X.note('Deux mots au choix : un avec [k] (canard, école, coq), un avec [s] (citron, cerise, glace).');
  } else if (level === 2) {
    html += rule('g', ['e', 'i', 'y'], 'j', 'g') + ask('Regarde la lettre après « g ». Entoure le son.', B.g.g, B.g.j, 8, ['g', 'j'], 'g');
    html += X.cream(`<span class="fr-t" data-dk-box style="font-size:17px;line-height:22px"><span style="color:${T.teal}">s</span> tout seul entre deux voyelles se lit « z ».<br>Au début, en double ou à côté d’une consonne, il se lit « s » :<br>salade, tasse, veste, danse.</span>`, W, 82, 'justify-content:center;') + ask('Regarde les lettres autour de « s ». Entoure le son.', B.s.s, B.s.z, 4, ['s', 'z'], 's');
  } else {
    html += X.cream(`<span class="fr-t" data-dk-box style="font-size:17px;line-height:22px">Devant <span style="color:#B4532A">m</span>, <span style="color:#B4532A">b</span>, <span style="color:#B4532A">p</span>, on écrit <span style="color:${T.teal}">am, em, om, im</span> et non an, en, on, in.</span>`, W, 42, 'justify-content:center;');
    const gr = [['an', 'am'], ['on', 'om'], ['in', 'im']], shown = new Set();
    gr.forEach(([n, m], q) => {
      const hd = X.part(`Complète avec « ${n} » ou « ${m} ».`), pool = B.m.filter((x) => x[1] === n || x[1] === m), a = deal(pool.filter((x) => x[1] === m), 2, v), b = deal(pool.filter((x) => x[1] === n), 2, v), mix = X.unpat(rng, a.concat(b), (x) => x[1] === m), cw = Math.floor((W - 24) / 4); mix.forEach((x) => shown.add(x[0] + x[1] + x[2]));
      html += hd + grid(mix.map((x) => X.card(`<div data-fr-write="${esc(x[0] + x[1] + x[2])}" style="display:flex;align-items:center;gap:2px">${x[0] ? X.t(x[0], 22) : ''}${X.ans(x[1], { w: 46, h: 40, calc: `mbp:${x[0]}_${x[2]}:${n}/${m}`, keyText: x[0] + x[1] + x[2] })}${x[2] ? X.t(x[2], 22) : ''}</div>`, cw, 68, 'justify-content:center;')), 4);
    });
    const words = deal(B.m.filter((x) => /^(am|om|im)$/.test(x[1]) && x[0]).map((x) => x[0] + x[1] + x[2]).concat(B.dit).filter((w) => !shown.has(w)), 3, v, 'd'); X.readAloud('Mots à dicter (exercice 4)', X.rows(words));   // never a word that stands on the sheet
    html += X.part('Écris les trois mots que tu entends.') + `<div data-fr-write="${esc(words.join(' '))}" data-fr-dicte="${esc(words.join(' '))}" style="display:flex">${line(3, 16, { abc: true })}</div>`;
  }
  X.note(`L’enfant dit pourquoi : il montre la lettre qui suit ou qui entoure, puis il lit le mot.${level === 3 ? ' Si un enfant propose « bonbon » : bravo, c’est une exception connue.' : ''}`);
  return html;
}
/** the letter in question in teal */
const hi = (w, title) => { const m = /« ([a-z]) »/.exec(title); if (!m) return X.muted(w); let done = false; return [...w].map((c, i) => { const mute = (X.parseOf(w) ? require('../../data/literacy/fr-lit-1-scope.js').muteOf(X.parseOf(w)) : []).includes(i); if (!done && c === m[1] && !mute) { done = true; return `<span style="color:${T.teal}">${c}</span>`; } return mute ? `<span class="fr-m">${c}</span>` : esc(c); }).join(''); };

/* ================================================================ G1-057 agreement */
const pl = (w) => (/[sxz]$/.test(w) ? w : w + 's');
function accord(o, rng) {
  const { level, v } = o, B = D.ACCORD; let html = '';
  const n = level === 1 ? 6 : level === 2 ? 5 : 3, m = deal(B.m, Math.ceil(n / 2) + (level === 3 ? 0 : 0), v), f = deal(B.f, n - m.length, v);
  let list = X.unpat(rng, m.map((w) => [w, 0]).concat(f.map((w) => [w, 1])), (x) => x[1] === 0).map(([w, g], i) => ({ w, g, a: B.adj[(i + v) % 3] }));
  if (level > 1) { const bits = level === 2 ? X.unpat(rng, [1, 1, 1, 0, 0].slice(0, n), (x) => x === 1) : rng.shuffle([1, 1, 0]); list = list.map((x, i) => ({ ...x, many: bits[i] === 1 })); }
  const pics = (x, s) => (x.many ? `<div style="display:flex;gap:2px;align-items:center">${[0, 1, 2].map(() => X.fig(I[x.w].p, s)).join('')}</div>` : X.fig(I[x.w].p, Math.round(s * 1.25)));
  if (level === 1) {
    html += X.cream(`<span class="fr-t" data-dk-box style="font-size:20px;line-height:26px"><span style="color:${T.teal}">un</span> petit chat &nbsp;·&nbsp; <span style="color:${T.teal}">une</span> petit<span style="color:${T.teal}">e</span> tortue</span>`, W, 44, 'justify-content:center;');
    html += X.part('Entoure les deux mots qui vont avec le nom.') + X.col(list.map((x, i) => X.card(`${num(i)}${pics(x, 46)}${X.pick(['un', 'une'], x.g, { fs: 21, h: 38, minW: 54, calc: 'genre:' + x.w })}${X.pick(x.a, x.g, { fs: 21, h: 38, minW: 90, calc: 'accord:' + x.w })}${X.t(x.w, 24)}`, W, 68, 'gap:16px;padding:0 14px;')).join(''), 6);
    const y = list[0], z = list.find((q) => q.g !== y.g);
    html += X.part('Écris un groupe de ton choix. Relie les mots qui s’accordent.') + X.seyes(1, { i: 15 }); X.note(`Exemple : « ${y.g ? 'une' : 'un'} ${y.a[y.g]} ${y.w} ». L’arc relie le petit mot, l’adjectif et le nom.`);
  } else if (level === 2) {
    html += X.cream(`<span class="fr-t" data-dk-box style="font-size:20px;line-height:26px"><span style="color:${T.teal}">un</span> petit chat &nbsp;·&nbsp; <span style="color:${T.teal}">les</span> petit<span style="color:${T.teal}">s</span> chat<span style="color:${T.teal}">s</span></span>`, W, 44, 'justify-content:center;');
    html += X.part('Regarde l’image : un ou plusieurs ? Entoure les bons mots.') + X.col(list.map((x, i) => { const sg = [x.g ? 'une' : 'un', x.a[x.g], x.w], pr = ['les', pl(x.a[x.g]), pl(x.w)], j = x.many ? 1 : 0; return X.card(`${num(i)}<div style="width:148px;display:flex;justify-content:center">${pics(x, 46)}</div>${[0, 1, 2].map((q) => X.pick([sg[q], pr[q]], j, { fs: 18, h: 36, minW: 44, pad: 9, gap: 5, vertical: false, calc: `nombre:${x.w}:${q}` })).join('')}`, W, 82, `gap:${x.w.length + x.a[x.g].length > 12 ? 6 : 12}px;padding:0 8px;`); }).join(''), 6).replace(/__/g, '');
    html += X.part('Copie un groupe au pluriel. Entoure les « s » du pluriel.') + X.seyes(1, { i: 15 }); X.note('Au pluriel, on n’entend pas le « s », mais on l’écrit : les petits chats, trois « s » à entourer.');
  } else {
    const bank = [...new Set(['un', 'une', 'les'])];
    html += X.cream(`<span class="fr-t" data-dk-box style="font-size:20px;line-height:26px">${bank.map((x) => `<span style="color:${T.teal}">${x}</span>`).join(' &nbsp;·&nbsp; ')} &nbsp; + &nbsp; ${B.adj.map((a) => a[0]).join(' &nbsp;·&nbsp; ')}</span>`, W, 44, 'justify-content:center;');
    html += X.part('Écris le groupe entier : un, une ou les, puis l’adjectif et le nom.');
    html += X.col(list.map((x) => { const lab = X.nextLab(), k = x.many ? `les ${pl(x.a[x.g])} ${pl(x.w)}` : `${x.g ? 'une' : 'un'} ${x.a[x.g]} ${x.w}`; X.pushKey(lab, k); return `<div data-c3-item="${lab}" data-c3-key="${esc(k)}" data-fr-calc="groupe:${x.w}:${x.many ? 1 : 0}" style="display:flex;flex-direction:column;gap:6px">${X.row(`<div style="width:176px;display:flex;justify-content:center">${pics(x, 54)}</div>${X.card(X.t(`${x.a[0]} + ${x.w}`, 21), 300, 44, 'justify-content:center;')}`, 14)}<div data-fr-write="${esc(k)}" style="display:flex">${X.seyes(1, { i: 15 })}</div></div>`; }).join(''), 10);
    html += X.part('Relie d’un arc les mots qui s’accordent. Écris un groupe à toi.') + X.seyes(1, { i: 15 }); X.note('L’arc va du petit mot à l’adjectif, puis au nom ; l’enfant montre du doigt la lettre qui marque l’accord.');
  }
  return html;
}

/* ================================================================ G1-058 silent final letters */
function muette(o, rng) {
  const { level, v } = o, B = D.MUETTE.w; let html = '';
  const letterCells = (w, l) => X.multi([...w].map((c, i) => ({ text: `${c}${i + 1}`, html: esc(c), right: i === w.length - 1 })), { h: 42, minW: 32, pad: 0, gap: 4, fs: 23, justify: 'flex-start', calc: 'muette:' + w, keyText: `${w} : ${l}` });
  if (level === 1) {
    const list = deal(B, 6, v), cw = Math.floor((W - 12) / 2);
    html += X.part('Lis le mot. Colorie en gris la lettre que tu n’entends pas.') + grid(list.map(([w, l]) => X.card(`<span data-fr-read="1" style="display:flex">${letterCells(w, l)}</span>`, cw, 62, 'justify-content:center;')), 2);
    const li = deal(B, 4, v, 'r'), o4 = X.S.mix(rng, 4), hd = X.part('Relie le mot à un mot de sa famille.');
    html += hd + X.col(li.map((x, i) => { const lab = X.nextLab(); X.pushKey(lab, `${x[0]} – ${x[2]}`); const r = li[o4[i]][2]; return `<div data-c3-item="${lab}" data-c3-key="${esc(x[2])}" data-fr-calc="famille:${x[0]}" style="display:flex;justify-content:space-between;width:${W}px">${X.card(`${X.t(x[0], 23)}<span class="s1-dot" data-dk-box></span>`, 230, 50, 'justify-content:space-between;padding:0 12px 0 18px;')}${X.card(`<span class="s1-dot" data-dk-box></span>${X.t(r, 23)}`, 260, 50, 'gap:20px;padding:0 12px;')}</div>`; }).join(''), 7);
    html += X.part('Choisis deux mots. Copie-les en cursive.') + X.seyes(1, { i: 14 });
  } else if (level === 2) {
    const list = deal(B, 6, v), hd = X.part('Le mot de la famille t’aide. Écris la lettre muette.');
    html += hd + X.col(list.map(([w, l, f], i) => X.card(`${num(i)}<span style="width:220px;display:flex">${X.t(f, 23, { html: famil(w, f) })}</span><span class="fr-t" data-dk-box style="font-size:22px;line-height:26px;color:${T.teal}">donc</span><div data-fr-write="${esc(w)}" style="display:flex;align-items:center;gap:2px;margin-left:30px">${X.t(w.slice(0, -1), 23)}${X.ans(l, { w: 38, h: 40, calc: `finale:${w}:${f}`, keyText: w })}</div>`, W, 62, 'gap:12px;padding:0 14px;')).join(''), 7);
    html += X.part('Choisis un mot. Écris-le, puis écris un mot de sa famille.') + X.seyes(2, { i: 15 }); X.note('On dit le mot de la famille à voix haute : la lettre muette s’y entend (petite → petit).');
  } else {
    const list = deal(B.filter((x) => !['court', 'bois', 'vert', 'tout', 'toit'].includes(x[0])), 5, v), hd = X.part('Dis un mot de la famille. Entoure la lettre, puis écris le mot.');   // cours, boit, vers, tous, toi: two letters would do
    html += hd + X.col(list.map(([w, l], i) => { const op = ['d', 'p', 's', 't']; return X.row(num(i) + X.card(X.t(w.slice(0, -1) + '…', 23), 132, 54, 'justify-content:center;') + X.pick(op, op.indexOf(l), { fs: 21, h: 38, minW: 40, pad: 0, gap: 5, read: false, calc: 'choix:' + w, keyText: w }) + `<div data-fr-write="${esc(w)}" style="display:flex">${X.seyes(1, { i: 13, w: 320, margin: 14 })}</div>`, 10); }).join(''), 8);
    const s = deal(B, 3, v, 'z').map((x) => x[0]); X.readAloud('Mots à dicter (exercice 2)', X.rows(s)); html += X.part('Écris les trois mots que tu entends.') + `<div data-fr-write="${esc(s.join(' '))}" style="display:flex">${line(3, 14, { abc: true })}</div>`;
  }
  X.readAloud('Mots de la famille', deal(B, level === 1 ? 6 : level === 2 ? 6 : 5, v).map((x) => `${x[0]} → ${x[2]}`).join(' · '));
  return html;
}
/** the letter that is heard in the word of the family, in teal */
const famil = (w, f) => { const k = w.length - 1, i = f[k] === w[k] ? k : f.indexOf(w[k], Math.max(0, k - 1)); return `${esc(f.slice(0, i))}<span style="color:${T.teal}">${esc(f[i] || '')}</span>${esc(f.slice(i + 1, -1))}${/e$/.test(f) ? '<span class="fr-m">e</span>' : esc(f.slice(-1))}`; };

/* ================================================================ G1-059 accents */
const ACC = { é: 'aigu', è: 'grave', ê: 'circonflexe' };
function accents(o, rng) {
  const { level, v } = o, B = D.ACCENT; let html = '';
  html += X.cream(Object.entries(ACC).map(([l, n]) => X.row(`<span class="fr-t" data-dk-box style="font-size:36px;line-height:40px;color:${T.teal}">${l}</span><span class="fr-t" data-dk-box style="font-size:17px;line-height:21px">accent ${n}</span>`, 10)).join(''), W, 54, 'justify-content:space-around;');
  const split = (w, l) => { const i = w.search(l === 'e' ? /e/ : new RegExp(l)); return [w.slice(0, i), w.slice(i + 1)]; };
  const fill = (list, opts, cols) => { const cw = Math.floor((W - (cols - 1) * 8) / cols); return grid(list.map(([w, l]) => { const [a, b] = split(w, l); return X.card(`${hasPic(w) && cols === 3 ? X.fig(I[w].p, 50) : ''}<div data-fr-write="${esc(w)}" style="display:flex;align-items:center;gap:1px">${a ? X.t(a, 22) : ''}${X.ans(l, { w: 34, h: 40, calc: `accent:${w}:${opts}`, keyText: w })}${b ? X.t(b, 22) : ''}</div>`, cw, cols === 3 && opts === 'é/è' ? 70 : 62, 'justify-content:center;gap:8px;'); }), cols); };
  if (level === 1) {
    const hd = X.part('Entoure dans chaque ligne la lettre de l’étiquette.');
    html += hd + X.col(['é', 'è', 'ê'].map((l, i) => { const oth = ['é', 'è', 'ê', 'e', 'a'].filter((x) => x !== l), n = 4 + ((v + i) % 2), cells = X.unpat(rng, Array.from({ length: n }, (_, q) => ({ text: q === 1 ? l.toUpperCase() : l, right: true })).concat(rng.shuffle(oth.concat(oth)).slice(0, 10 - n).map((x) => ({ text: x, right: false }))), (c) => c.right); return X.row(`<span class="fr-chip" data-dk-box style="height:40px;width:54px;font-size:22px;background:${T.tealSoft}">${l}</span>${X.multi(cells, { h: 40, minW: 40, pad: 4, fs: 23, style: `width:${W - 66}px;`, keyText: `${l} : ${n} fois`, calc: 'lettres:' + l })}`, 12); }).join(''), 6);
    const list = rng.shuffle(['é', 'è', 'ê'].flatMap((l) => deal(B[l].filter((w) => (w.match(/[éèê]/g) || []).length === 1), 2, v).map((w) => [w, l]))), h2 = X.part('Lis le mot. Entoure le nom de l’accent.');
    html += h2 + X.col(list.map(([w, l], i) => X.card(`${num(i)}<span style="width:170px;display:flex">${X.t(w, 24)}</span>${X.pick(Object.values(ACC), Object.keys(ACC).indexOf(l), { fs: 18, h: 36, minW: 104, gap: 10, read: false, calc: 'nom:' + w, keyText: `${w} : ${ACC[l]}` })}`, W, 54, 'gap:12px;padding:0 14px;')).join(''), 6);
  } else if (level === 2) {
    const one = (l) => B[l].filter((w) => (w.match(/[éèê]/g) || []).length === 1), k = 5, list = X.unpat(rng, deal(one('é'), k, v).map((w) => [w, 'é']).concat(deal(one('è'), 9 - k, v).map((w) => [w, 'è'])), (x) => x[1] === 'é');
    html += X.part('Dis le mot. Écris « é » ou « è ».') + fill(list, 'é/è', 3);
    const p = rng.shuffle(deal(one('é'), 2, v, 'x').concat(deal(one('è'), 2, v, 'x'))); X.readAloud('Mots à dicter (exercice 2)', X.rows(p));
    html += X.part('Écris les quatre mots que tu entends. N’oublie pas l’accent.') + `<div data-fr-write="${esc(p.join(' '))}" style="display:flex">${X.seyes(4, { i: 15, labels: p.map((_, i) => ({ line: i, html: X.mark(i) })) })}</div>`;
  } else {
    const one = (l) => B[l].filter((w) => (w.match(/[éèê]/g) || []).length <= 1), list = rng.shuffle([...deal(one('é'), 2, v).map((w) => [w, 'é']), ...deal(one('è'), 2, v).map((w) => [w, 'è']), ...deal(one('ê'), 3, v).map((w) => [w, 'ê']), ...deal(one('e').filter((w) => (w.match(/e/g) || []).length > 0), 2, v).map((w) => [w, 'e'])]);
    html += X.part('Écris « é », « è », « ê » ou « e » sans accent.') + fill(list, 'é/è/ê/e', 3);
    const s = deal(B.s, 4, v), hd = X.part('Entoure le bon petit mot : « à » ou « a », « où » ou « ou ».');
    html += hd + X.col(s.map((x, i) => { const right = (v + i + hash(x[1] + x[3])) % 2; const op = right ? [x[2], x[1]] : [x[1], x[2]]; return X.card(`${num(i)}${x[0] ? X.t(x[0], 21) : ''}${X.pick(op, right, { fs: 20, h: 36, minW: 46, pad: 10, gap: 6, calc: 'petit:' + x[0] + '|' + x[3] })}${X.t(x[3], 21)}`, W, 50, 'gap:9px;padding:0 14px;'); }).join(''), 6);
    X.note('« a » : on peut dire « avait » (Le roi avait une couronne). « ou » : on peut dire « ou bien ».');
    html += X.part('Choisis un mot avec « ê ». Écris une phrase.') + X.seyes(1, { i: 14 });
  }
  X.readAloud('Mots de la page', 'Dire chaque mot en appuyant sur le « e » : é bouche presque fermée, è et ê bouche ouverte. Devant une double consonne ou une consonne qui ferme la syllabe (belle, mer), le « e » ne prend pas d’accent.');
  return html;
}

/* ================================================================ G1-060 tu or vous */
function tuvous(o, rng) {
  const { level, v } = o, B = D.TUVOUS; let html = '';
  if (level === 1) {
    const list = rng.shuffle(deal(B.salut, 5, v)), at = X.positions(rng, 5, 3), hd = X.part('Écoute la situation. Entoure ce que tu dis.');
    html += hd + X.col(list.map((x, i) => { const q = X.place(rng, x.r, x.w, at[i]); return X.card(X.col(`${X.row(num(i) + X.p(x.q, W - 60, 18, { read: false, lh: 24 }), 8)}${X.pick(q.opts, q.right, { fs: 18, h: 36, gap: 10, calc: 'dire' })}`, 7), W, 'auto', 'padding:8px 14px;'); }).join(''), 8);
    html += X.part('Que dis-tu le matin en arrivant à l’école ? Écris.') + X.seyes(2, { i: 14 }); X.note('Réponse libre : une salutation juste pour la personne choisie (« Bonjour ! », « Salut, Tom ! »).');
  } else if (level === 2) {
    const at = X.positions(rng, 3, 2), a = deal(B.qui.filter((x) => x[1] === 'tu'), 3, v), b = deal(B.qui.filter((x) => x[1] === 'vous'), 4, v), mix = X.unpat(rng, a.concat(b), (x) => x[1] === 'tu'), hd = X.part('Tu parles à… Entoure « tu » ou « vous ».');
    html += hd + X.col(mix.map(([w, r], i) => X.card(`${num(i)}<span style="flex:1;display:flex">${X.t(w, 21, { read: false })}</span>${X.pick(['tu', 'vous'], r === 'tu' ? 0 : 1, { fs: 20, h: 36, minW: 70, gap: 10, read: false, calc: 'qui:' + w })}`, W, 48, 'gap:10px;padding:0 14px;')).join(''), 6);
    const q = deal(B.dit, 3, v), h2 = X.part('À qui parle-t-on ? Entoure.');
    html += h2 + X.col(q.map((x, i) => { const r = at[i]; return X.card(X.col(`${X.row(num(i) + X.t(`« ${x[0]} »`, 19, { read: false }), 8)}${X.pick(r ? [x[3], x[2]] : [x[2], x[3]], r, { fs: 17, h: 34, gap: 10, read: false, calc: 'dit:' + x[0] })}`, 6), W, 'auto', 'padding:7px 14px;'); }).join(''), 7);
    X.note('On dit « tu » aux enfants, à la famille et aux animaux ; on dit « vous » à un adulte qu’on connaît peu et à plusieurs personnes.');
  } else {
    const list = deal(B.dem, 3, v), at = X.positions(rng, 3, 3), hd = X.part('Ces demandes sont trop brusques. Entoure la demande polie.');
    html += hd + X.col(list.map((x, i) => { const q = X.place(rng, x.r, x.w, at[i]); return X.card(X.col(`${X.row(num(i) + X.t(`« ${x.o} » ${x.who}`, 19, { read: false }), 8)}${X.pick(q.opts, q.right, { fs: 17, h: 33, gap: 4, read: false, vertical: true, calc: 'poli:' + x.o })}`, 4), W, 'auto', 'padding:8px 14px;'); }).join(''), 8);
    html += X.part('Copie une demande polie.') + X.seyes(2, { i: 13 }) + X.part('Jouez la scène à deux : l’un demande, l’autre répond.'); X.note('Copie : « s’il te plaît » avec « tu », « s’il vous plaît » avec « vous ».');
  }
  X.note('L’enseignant lit les situations. Dans une école, on dit « tu » ou « vous » au maître ou à la maîtresse selon l’usage de la classe : on en parle, on ne le note pas.');
  return html;
}

/* ================================================================ G1-061 who does what */
function verbe(o, rng) {
  const { level, unit, v } = o, B = D.VERBE; let html = '';
  if (unit === 'sujet') {
    if (level === 1) {
      const list = X.unpat(rng, deal(B.sujet, 3 + (v % 2), v, '', 4).map((x) => [x, 0]).concat(deal(B.devant, 3 - (v % 2), v, '', 3).map((x) => [x, 1])), (x) => x[1] === 1), hd = X.part('Lis la phrase. Qui fait l’action ? Entoure le groupe de mots.');
      html += hd + X.col(list.map(([x, at], i) => X.card(`${num(i)}${x[3] ? X.fig(I[x[3]].p, 56) : `<span style="width:56px"></span>`}${X.pick([x[0], x[1], x[2]], at, { fs: 21, h: 40, gap: 8, calc: 'qui:' + x.slice(0, 3).join(' '), cls: 1 })}`, W, 75, 'gap:14px;padding:0 14px;')).join(''), 6);
      html += X.part('Choisis une phrase. Change celui qui fait l’action. Écris.') + X.seyes(1, { i: 14 }); X.note('Phrase libre : seul le groupe qui fait l’action change, le verbe reste (« Le bébé dort sur le tapis »). Le groupe qui fait l’action n’est pas toujours au début : on pose la question « Qui est-ce qui… ? ».');
    } else if (level === 2) {
      const list = deal(B.nombre, 5, v), bits = X.unpat(rng, [1, 1, 1, 0, 0].map((x) => (v % 2 ? x : 1 - x)), (x) => x === 1), hd = X.part('Un ou plusieurs ? Entoure la phrase qui va avec l’image.');
      html += hd + X.col(list.map(([w, s, p], i) => { const m = bits[i], r = (v + i * 2 + hash(w)) % 2, op = [m ? p : s, m ? s : p]; return X.card(`${num(i)}<div style="width:190px;display:flex;justify-content:center;gap:4px">${m ? [0, 1, 2].map(() => X.fig(I[w].p, 58)).join('') : X.fig(I[w].p, 70)}</div>${X.pick(r ? [op[1], op[0]] : op, r, { fs: 20, h: 36, vertical: true, gap: 6, calc: `nombre:${w}:${m}` })}`, W, 90, 'gap:14px;padding:0 14px;'); }).join(''), 7);
      html += X.part('Copie une phrase au pluriel. Entoure les lettres « nt ».') + X.seyes(1, { i: 14 }); X.note('On entend parfois la différence (dort / dorment), souvent non (chante / chantent) : c’est l’œil qui décide.');
    } else {
      const list = deal(B.forme, 6, v), at = X.positions(rng, 6, 2), hd = X.part('Regarde qui fait l’action. Entoure le bon verbe.');
      html += hd + X.col(list.map((x, i) => { const r = at[i]; return X.card(`${num(i)}${X.t(x[0], 21)}${X.pick(r ? [x[2], x[1]] : [x[1], x[2]], r, { fs: 20, h: 38, gap: 6, pad: 10, calc: 'forme:' + x[0] })}${X.t(x[3], 21)}`, W, 54, 'gap:10px;padding:0 14px;'); }).join(''), 7);
      const h2 = X.part('Écris la phrase au pluriel.');
      const pr = deal(B.nombre, 2, v, 'k'); html += h2 + X.col(pr.map(([w, s, p]) => { const lab = X.nextLab(); X.pushKey(lab, p); return `<div data-c3-item="${lab}" data-c3-key="${esc(p)}" data-fr-calc="pluriel:${w}" style="display:flex;flex-direction:column;gap:5px">${X.row(X.t(s, 21) + `<span class="fr-t" data-dk-box style="font-size:18px;line-height:22px;color:${T.teal}">→ ${/^L’/.test(s) || /^L[ea] /.test(s) ? 'Les…' : 'Des…'}</span>`, 14)}<div data-fr-write="${esc(p)}" style="display:flex">${X.seyes(1, { i: 14 })}</div></div>`; }).join(''), 8);
    }
  } else {
    const chips = B.repere.map((x) => x[0]);
    html += X.cream(B.repere.map(([a, b]) => `<span class="fr-t" data-dk-box style="font-size:17px;line-height:22px;text-align:center"><span style="color:${T.teal}">${a}</span><br>${esc(b)}</span>`).join(''), W, 58, 'justify-content:space-around;');
    const sets = deal(B.temps, level === 1 ? 2 : level === 2 ? 2 : 1, v);
    const cut = (s) => up(s.replace(/^(Hier|Aujourd’hui|Demain), /, ''));
    if (level === 1) {
      const list = sets.flatMap((t) => [0, 1, 2].map((k) => [t[k], k])), mix = rng.shuffle(list), hd = X.part('Lis la phrase. Quand est-ce ? Entoure.');
      html += hd + X.col(mix.map(([s, k], i) => X.card(X.col(`${X.row(num(i) + X.t(s, 21), 8)}${X.pick(['c’est fini', 'c’est en ce moment', 'ce n’est pas encore arrivé'], k, { fs: 16, h: 32, gap: 10, calc: 'temps:' + s })}`, 5), W, 82, 'padding:0 14px;')).join(''), 6);
    } else if (level === 2) {
      sets.forEach((t, q) => { const hd = X.part(q ? 'Encore une fois : relie chaque phrase à son moment.' : 'Relie chaque phrase à son moment.'), ord = X.S.mix(rng, 3); html += hd + X.col([0, 1, 2].map((i) => { const k = ord[i], lab = X.nextLab(); X.pushKey(lab, `${cut(t[k])} (${chips[k]})`); return `<div data-c3-item="${lab}" data-c3-key="${chips[k]}" data-fr-calc="relie:${esc(t[k])}" style="display:flex;justify-content:space-between;width:${W}px">${X.card(`${X.t(cut(t[k]), 20)}<span class="s1-dot" data-dk-box></span>`, 430, 50, 'justify-content:space-between;padding:0 12px 0 16px;')}${X.card(`<span class="s1-dot" data-dk-box></span>${X.t(chips[i], 20)}`, 180, 50, 'gap:14px;padding:0 12px;')}</div>`; }).join(''), 6); });
      const f = deal(B.temps, 1, v, 'q')[0]; html += X.part('Copie la phrase. Souligne le verbe.') + X.card(X.t(f[2], 21), W, 44, 'justify-content:center;') + X.seyes(1, { i: 14 }); X.note(`Verbe à souligner : « ${f[5]} ».`);
    } else {
      const three = deal(B.temps, 2, v), hd = X.part('Souligne le verbe dans chaque phrase. Qu’est-ce qui change ?');
      html += three.map((t, q) => (q ? '' : hd) + X.col([0, 1, 2].map((k) => { const lab = X.nextLab(); X.pushKey(lab, t[3 + k]); return `<div data-c3-item="${lab}" data-c3-key="${esc(t[3 + k])}" data-fr-calc="verbe:${esc(t[k])}">${X.card(X.t(t[k], 21), W, 44, 'padding:0 16px;')}</div>`; }).join(''), 5)).join('<div style="height:2px"></div>');
      const h2 = X.part('Écris le verbe qui manque.');
      const g = deal(B.temps.filter((x) => !three.includes(x)), 1, v, 'g')[0], ks = v % 2 ? [0, 2] : [2, 0];
      html += h2 + X.row(X.t(`Aide : ${g[3]} · ${g[4]} · ${g[5]}`, 18), 0) + X.col(ks.map((k) => { const lab = X.nextLab(), i = g[k].indexOf(g[3 + k]); X.pushKey(lab, g[3 + k]); return `<div data-c3-item="${lab}" data-c3-key="${esc(g[3 + k])}" data-fr-calc="complete:${esc(g[k])}" data-fr-write="${esc(g[3 + k])}">${X.card(`${X.t(g[k].slice(0, i).trim(), 21)}<span data-dk-box style="width:170px;height:30px;border-bottom:2px solid ${T.ink}"></span>${X.t(g[k].slice(i + g[3 + k].length).trim() || '.', 21)}`, W, 56, 'gap:8px;padding:0 14px;')}</div>`; }).join(''), 6);
      html += X.part('Raconte : qu’as-tu fait hier ? Écris une phrase.') + X.seyes(1, { i: 14 }); X.note('Phrase libre : elle commence par « Hier, » et le verbe est au passé (« Hier, j’ai joué au parc »).');
    }
  }
  return html;
}

/* ================================================================ G1-062 être, avoir */
function etre(o, rng) {
  const { level, unit, v } = o, B = D.ETRE, V = B[unit], P = B.pers; let html = '';
  const forms = level === 1 ? V.f.slice(0, 3) : V.f;
  const pron = (i) => (unit === 'avoir' && i === 0 ? 'j’' : P[i]);
  if (level < 3) html += X.cream(`<div style="display:grid;grid-template-columns:repeat(3,1fr);width:${W - 30}px;row-gap:2px">${forms.map((f, i) => `<span class="fr-t" data-dk-box data-fr-read="1" style="font-size:20px;line-height:26px;text-align:center">${esc(pron(i))}${unit === 'avoir' && i === 0 ? '' : ' '}<span style="color:${T.teal}">${f}</span></span>`).join('')}</div>`, W, level === 1 ? 46 : 72, 'justify-content:center;');
  const sent = (k, title) => {
    const pool = V.s.filter((x) => x[1] < forms.length && (level > 1 || /^(Je|J’|Tu|Il|Elle)$/.test(x[0]))), list = []; const byF = {}; deal(pool, pool.length, 1).forEach((x) => (byF[x[1]] = byF[x[1]] || []).push(x));
    const fk = Object.keys(byF).map(Number); for (let i = 0; list.length < k; i++) { const b = byF[fk[(i + v) % fk.length]], per = Math.ceil(k / fk.length), z = b[((v - 1) * per + Math.floor((v - 1) * per / b.length) + Math.floor(i / fk.length)) % b.length]; if (!list.includes(z)) list.push(z); else if (i > 60) break; else { const q = pool.find((y) => !list.includes(y)); if (i > 20 && q) list.push(q); } }
    const mix = rng.shuffle(list), hd = X.part(title), at = X.positions(rng, mix.length, 3);
    return hd + X.col(mix.map((x, i) => { const wrong = rng.shuffle(forms.filter((f) => f !== V.f[x[1]] && !(x[0] === 'Il' && 0))).slice(0, 2), q = X.place(rng, V.f[x[1]], wrong, at[i]); return X.card(`${num(i)}<span style="width:130px;display:flex">${X.t(x[0], 22)}</span>${X.pick(q.opts, q.right, { fs: 20, h: 36, minW: 64, gap: 6, pad: 8, calc: `${unit}:${x[0]}:${x[2]}` })}${X.t(x[2], 22)}`, W, 52, 'gap:10px;padding:0 14px;'); }).join(''), 6);
  };
  if (level === 1) {
    const four = [['je', 0], ['tu', 1], ['il', 2], ['elle', 2]].map((x) => (unit === 'avoir' && x[0] === 'je' ? ['j’', 0] : x)), hd = X.part(`Écris le verbe ${unit}. Regarde le modèle.`);
    html += hd + grid(rng.shuffle(four).map(([p, i]) => X.card(`${X.t(p, 24)}${X.ans(V.f[i], { w: 110, h: 42, calc: `forme:${p}`, keyText: p === 'j’' ? 'j’ai' : `${p} ${V.f[i]}` })}`, 330, 60, 'gap:12px;padding:0 18px;')), 2);
    html += sent(6, 'Entoure le verbe qui va avec le début de la phrase.') + X.part('Copie une phrase.') + X.seyes(1, { i: 14 });
  } else if (level === 2) {
    html += sent(6, 'Entoure le verbe qui va avec le début de la phrase.');
    const hd = X.part(`Cache le modèle. Écris le verbe ${unit}.`), idx = rng.shuffle([0, 1, 2, 3, 4, 5]);
    html += hd + grid(idx.map((i) => X.card(`${X.t(pron(i), 20)}${X.ans(V.f[i], { w: 96, h: 40, calc: `forme:${pron(i)}`, keyText: pron(i) === 'j’' ? 'j’ai' : `${pron(i)} ${V.f[i]}` })}`, 218, 58, 'gap:8px;padding:0 10px;justify-content:space-between;')), 3);
  } else {
    const t = B.texte[unit][(v - 1) % 3], hd = X.part('Être ou avoir ? Entoure le bon verbe.'), fl = X.positions(rng, 6, 2);
    html += X.cream(`<span class="fr-t" data-dk-box style="font-size:17px;line-height:22px"><span style="color:${T.teal}">être :</span> je suis content, je suis en classe &nbsp;·&nbsp; <span style="color:${T.teal}">avoir :</span> j’ai un chat, j’ai six ans</span>`, W, 44, 'justify-content:center;');
    html += hd + X.col(t.map((x, i) => X.card(`${num(i)}${X.t(x[0], 21)}${X.pick(fl[i] ? [x[2], x[1]] : [x[1], x[2]], fl[i], { fs: 20, h: 36, minW: 60, gap: 6, pad: 8, calc: `texte:${x[0]}:${x[3]}` })}${X.t(x[3], 21)}`, W, 50, 'gap:9px;padding:0 14px;')).join(''), 5);
    const s = deal(V.s.filter((x) => x[1] !== 1 && !/\?/.test(x[2])), 2, v), h2 = X.part(`Complète avec le verbe ${unit}.`);
    html += h2 + X.col(s.map((x, i) => X.card(`${num(i)}${X.t(x[0], 22)}${X.ans(V.f[x[1]], { w: 110, h: 38, calc: `${unit}:${x[0]}:${x[2]}`, keyText: `${x[0]}${/’$/.test(x[0]) ? '' : ' '}${V.f[x[1]]}` })}${X.t(x[2], 22)}`, W, 52, 'gap:9px;padding:0 14px;')).join(''), 5);
    html += X.part('Et toi ? Écris une phrase avec « je suis » ou « j’ai ».') + X.seyes(1, { i: 15 }); X.note('Phrase libre : une majuscule, un point, le verbe exact.');
  }
  return html;
}

/* ================================================================ G1-063 ne … pas, quel … ! */
const neg = ([s, vb, r], q) => `${s} ${q ? 'n’' : 'ne '}${vb} pas${r ? ' ' + r : ''}.`;
function negative(o, rng) {
  const { level, v } = o, B = D.NEG; let html = '';
  if (level === 1) {
    const list = deal(B.img, 5, v), yes = X.unpat(rng, [1, 1, 0, 0, v % 2], (x) => x === 1), hd = X.part('Regarde l’image. Entoure la phrase vraie.');
    // right: C’est un chien (picture dog) or Ce n’est pas un chat; the other sentence is false for the picture
    html += hd + X.col(list.map(([w, a, b], i) => { const g = yes[i] ? [`C’est ${a}.`, `C’est ${b}.`] : [`Ce n’est pas ${b}.`, `Ce n’est pas ${a}.`], r = (v + i + hash(w)) % 2; return X.card(`${num(i)}${X.fig(I[w].p, 70)}${X.pick(r ? [g[1], g[0]] : g, r, { fs: 21, h: 38, vertical: true, gap: 6, calc: `vrai:${w}` })}`, W, 90, 'gap:22px;padding:0 14px;'); }).join(''), 6);
    const s = deal(B.s, 4, v), bits = X.unpat(rng, [1, 1, 0, 0], (x) => x === 1), h2 = X.part('Entoure « ne » et « pas » quand tu les vois.');
    html += h2 + X.col(s.map((x, i) => { const t = bits[i] ? neg(x) : `${x[0]} ${x[1]}${x[2] ? ' ' + x[2] : ''}.`, lab = X.nextLab(); X.pushKey(lab, bits[i] ? 'ne… pas' : 'rien à entourer'); return `<div data-c3-item="${lab}" data-c3-key="${bits[i] ? 'ne pas' : 'rien'}" data-fr-calc="nepas:${esc(t)}">${X.card(X.t(t, 21), W, 38, 'padding:0 16px;')}</div>`; }).join(''), 5);
  } else if (level === 2) {
    const SS = B.s.filter((x) => x[1] !== 'dort'), s = deal(SS, 5, v), hd = X.part('Dis le contraire : écris « ne » et « pas » autour du verbe.');
    html += X.cream(`<span class="fr-t" data-dk-box style="font-size:20px;line-height:26px">Le chat dort. &nbsp;→&nbsp; Le chat <span style="color:${T.teal}">ne</span> dort <span style="color:${T.teal}">pas</span>.</span>`, W, 44, 'justify-content:center;');
    html += hd + X.col(s.map((x, i) => X.card(`${num(i)}${X.t(x[0], 22)}${X.ans('ne', { w: 50, h: 38, calc: 'ne:' + x[1] })}${X.t(x[1], 22)}${X.ans('pas', { w: 58, h: 38, calc: 'pas:' + x[1] })}${X.t((x[2] || '') + '.', 22)}`, W, 54, 'gap:9px;padding:0 14px;')).join(''), 6);
    const y = SS.filter((x) => x[2] && !s.includes(x)).slice(v - 1).concat(SS), h2 = X.part('Quelle phrase est bien écrite ? Entoure-la.'), z = y[0] || B.s[1];
    const q = X.place(rng, neg(z), [`${z[0]} ne pas ${z[1]} ${z[2]}.`, `${z[0]} ${z[1]} ne pas ${z[2]}.`], (v + 1) % 3);
    html += h2 + X.pick(q.opts, q.right, { fs: 20, h: 36, vertical: true, gap: 5, read: false, calc: 'ordre:' + z[1] });
    html += X.part('Écris une phrase vraie avec « ne… pas ».') + X.seyes(1, { i: 14 }); X.note('Phrase libre, par exemple : « Je ne mange pas mon crayon. » À l’oral, on oublie souvent « ne » ; à l’écrit, on le garde.');
  } else {
    const n = deal(B.n, 3, v), c = deal(B.s, 3, v), mix = X.unpat(rng, n.map((x) => [x, 1]).concat(c.map((x) => [x, 0])), (x) => x[1] === 1).slice(0, 5), hd = X.part('Entoure « ne » ou « n’ ». Devant une voyelle, on écrit « n’ ».');
    html += hd + X.col(mix.map(([x, q], i) => X.card(`${num(i)}${X.t(x[0], 21)}${X.pick(['ne', 'n’'], q, { fs: 20, h: 36, minW: 48, pad: 8, gap: 6, calc: 'elision:' + x[1] })}${X.t(`${x[1]} pas${x[2] ? ' ' + x[2] : ''}.`, 21)}`, W, 48, 'gap:9px;padding:0 14px;')).join(''), 5);
    const e = deal(B.exc, 3, v), at = X.positions(rng, 3, 3), h2 = X.part('Qui dit la même chose en s’exclamant ? Entoure.');
    html += h2 + X.col(e.map((x, i) => { const q = X.place(rng, x[1], x[2], at[i]); return X.card(X.col(`${X.row(num(i) + X.t(x[0], 20), 8)}${X.pick(q.opts, q.right, { fs: 16, h: 33, gap: 7, pad: 10, calc: 'exclame:' + x[0] })}`, 5), W, 80, 'padding:0 12px;'); }).join(''), 5);
    html += X.part('Exclame-toi ! Écris une phrase qui commence par « Quel » ou « Comme ».') + X.seyes(1, { i: 14 }); X.note('Phrase libre avec un point d’exclamation : « Quel beau dessin ! », « Comme tu es grand ! »');
  }
  return html;
}

/* ================================================================ G1-064 in the style of … */
function facon(o, rng) {
  const { level, v } = o, F = D.FACON[(v - 1) % D.FACON.length]; let html = '';
  html += X.part('Lis la ritournelle. Relis-la avec le ton.') + K.card(`<span class="fr-t" data-dk-box style="font-size:20px;line-height:26px;color:${T.teal}">${esc(F.t)}</span>` + F.l.map((s) => `<span class="fr-t" data-dk-box data-c3-verse="1" data-fr-read="1" style="font-size:21px;line-height:29px">${esc(s)}</span>`).join(''), W, 'auto', '', 'padding:10px 18px;display:flex;flex-direction:column;gap:2px;box-sizing:border-box;');
  const hd = X.part('Quels mots reviennent souvent ? Entoure.'), q = X.place(rng, F.rev[0], F.rev[1], (v + level) % 3); html += hd + X.pick(q.opts, q.right, { fs: 20, h: 38, minW: 150, gap: 14, calc: 'revient' });
  const bank = X.cream(`<div style="display:flex;flex-wrap:wrap;gap:4px 20px;justify-content:center;width:${W - 30}px">${deal(F.bank, 5, v).map((w) => `<span class="fr-t" data-dk-box data-fr-read="1" style="font-size:19px;line-height:25px">${esc(w)}</span>`).join('')}</div>`, W, 44, 'justify-content:center;');
  if (level === 1) {
    html += X.part('Change la fin de chaque ligne. Les mots de la boîte t’aident.') + bank + X.col(F.trou.map(([a, b]) => X.row(`<span style="flex-shrink:0">${X.t(a, 21)}</span>${X.seyes(1, { i: 13, w: W - Math.ceil(a.length * 10.9) - 14, margin: 12 })}`, 10)).join(''), 8);
  } else if (level === 2) {
    html += X.part('Écris une ligne de plus. Commence comme le modèle.') + bank + X.card(X.t(F.start + '…', 22), W, 46, 'padding:0 16px;') + X.seyes(2, { i: 14 });
  } else {
    html += X.part('Écris un couplet entier : trois lignes à toi.') + bank + X.seyes(5, { i: 13 }) + X.part('Relis et coche.') + boxes(['Les mots qui reviennent sont là.', 'Chaque ligne a un point.', 'On comprend.']);
  }
  if (level < 3) html += X.part('Dessine ta ligne préférée.') + draw('mon dessin', 80);
  X.note('Écriture libre : on garde les mots qui reviennent et on change le reste. Toute idée qui se lit et se comprend est juste, même drôle ou impossible. Les mots difficiles se demandent ou se cherchent au mur.');
  return html;
}

/* ================================================================ the types */
const MODES = {
  dictee: { fn: dictee, sign: true, units: { syllabes: 'syllabes et petits mots', mots: 'mots et phrases' }, mute: false, aim: 'L’enfant encode sous la dictée ce qu’il sait déjà lire, puis se relit et se corrige avec le modèle.', hint: { 1: 'Dire la syllabe ou le mot en entier, puis le faire dire son par son. L’enfant complète ce qui est commencé.', 2: 'Dire le mot, le faire répéter, le découper en syllabes ; écrire sans presser.', 3: 'Dire la phrase entière, faire compter les mots sur les doigts, puis dicter par groupes de mots.' } },
  copie: { fn: copie, units: { mots: 'mots et phrases', phrase: 'une phrase' }, mute: true, aim: 'L’enfant copie de mémoire : il lit le mot ou le groupe, le retient, le cache, l’écrit en cursive et compare.', hint: { 1: 'Cacher le modèle avec une bande de carton pendant que l’enfant écrit.', 2: 'Faire dire la lettre qu’on n’entend pas avant de copier.', 3: 'Un groupe de mots à la fois : jamais lettre après lettre.' } },
  ponct: { fn: ponct, mute: true, aim: 'L’enfant voit le point, le point d’interrogation ou d’exclamation et change sa voix en lisant.', hint: { 1: 'Dessiner la voix en l’air avec la main : elle descend, elle monte.', 2: 'Lire les mêmes mots de trois façons ; la classe montre le bon signe.', 3: 'Changer de rôle après chaque lecture.' } },
  lettres: { fn: lettres, mute: false, aim: 'L’enfant regarde la lettre voisine pour savoir comment lire c, g et s, et quand écrire am, om, im.', hint: { 1: 'Poser le doigt sur la lettre qui suit « c » avant de lire.', 2: 'Pour « s », montrer la lettre de gauche et celle de droite.', 3: 'Dire la règle ensemble, puis chercher la lettre m, b ou p qui suit.' } },
  accord: { fn: accord, mute: false, aim: 'L’enfant accorde le déterminant, l’adjectif et le nom : masculin ou féminin, singulier ou pluriel.', hint: { 1: 'Dire le groupe à voix haute : l’oreille aide pour petit / petite.', 2: 'Au pluriel, « les » s’entend ; le « s » du nom se voit, mais ne s’entend pas.', 3: 'Demander d’abord : un ou plusieurs ? un ou une ?' } },
  muette: { fn: muette, mute: false, aim: 'L’enfant découvre que la lettre muette de la fin s’entend dans un mot de la même famille.', hint: { 1: 'Lire le mot, puis épeler : quelle lettre ne chante pas ?', 2: 'Dire les deux mots l’un après l’autre : petite, petit.', 3: 'Si l’enfant ne trouve pas, lui donner le mot de la famille à l’oral.' } },
  accents: { fn: accents, mute: true, aim: 'L’enfant nomme les accents, entend é et è, et écrit le bon accent.', hint: { 1: 'Tracer l’accent en l’air : l’aigu monte, le grave descend, le circonflexe fait un chapeau.', 2: 'Faire regarder la bouche : presque fermée pour é, ouverte pour è.', 3: 'Le circonflexe s’apprend mot par mot : tenir une liste au mur.' } },
  tuvous: { fn: tuvous, sign: true, mute: false, aim: 'L’enfant choisit sa façon de parler selon la personne : saluer, dire tu ou vous, demander poliment.', hint: { 1: 'Lire la situation, la jouer, puis choisir.', 2: 'Faire dire pourquoi : un enfant, la famille, un adulte qu’on connaît peu, plusieurs personnes.', 3: 'Jouer la demande brusque, puis la demande polie : que ressent-on ?' } },
  verbe: { fn: verbe, units: { sujet: 'qui fait l’action ?', temps: 'hier, aujourd’hui, demain' }, mute: false, aim: 'L’enfant trouve qui fait l’action et voit que le verbe change avec la personne, le nombre et le temps.', hintOf: { temps: { 1: 'Poser la question : « Quand est-ce ? » Montrer sur le calendrier de la classe : hier, aujourd’hui, demain.', 2: 'Montrer sur le calendrier de la classe : hier, aujourd’hui, demain.', 3: 'Comparer les trois phrases : qu’est-ce qui a changé ? Où est le verbe ?' } }, hint: { 1: 'Poser la question : « Qui est-ce qui… ? » ou « Quand est-ce ? »', 2: 'Montrer sur l’image : un, plusieurs ; avant, maintenant, après.', 3: 'Comparer les phrases : qu’est-ce qui a changé ? Où est le verbe ?' } },
  etre: { fn: etre, units: { être: 'être', avoir: 'avoir' }, mute: false, aim: 'L’enfant apprend le présent du verbe et l’emploie dans des phrases courtes.', hint: { 1: 'Dire les formes en se montrant : je, tu, il, elle.', 2: 'Réciter dans l’ordre, puis dans le désordre avec un dé à six faces.', 3: 'Lire la phrase avec chaque verbe : laquelle a un sens ?' } },
  negative: { fn: negative, mute: false, aim: 'L’enfant reconnaît la phrase négative, encadre le verbe avec ne… pas et comprend une phrase qui s’exclame.', hint: { 1: 'Lire les deux phrases en regardant l’image.', 2: 'Entourer d’abord le verbe, puis mettre « ne » devant et « pas » derrière.', 3: 'Jouer les phrases : la voix change quand on s’exclame.' } },
  facon: { fn: facon, mute: false, aim: 'L’enfant repère la structure d’un petit texte et l’imite avec ses idées.', hint: { 1: 'Trouver des idées à l’oral, tous ensemble, avant d’écrire.', 2: 'Dire sa ligne à voix haute avant de l’écrire.', 3: 'Lire les couplets de la classe à la suite : la ritournelle devient longue.' } },
};
function makePageType(def) {
  const M = MODES[def.mode], units = M.units ? Object.keys(M.units) : null;
  const spec = {
    id: def.id, slug: def.slug, gradeBand: 'G1', assetClass: 'worksheet', exerciseType: def.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['fr'], difficulty: { 1: {}, 2: {}, 3: {} }, i18n: def.i18n, skillSentence: def.skillSentence,
    build({ difficulty, unit }, ctx) {
      const u = units ? unit || units[0] : null; if (units && !units.includes(u)) throw new Error(`${def.id}: no unit ${u}`);
      const v = Number(ctx.seedVariant || ctx.variant || 1); X.start(difficulty, ctx.rng, { variant: v, mute: M.mute, sign: M.sign });
      const inner = M.fn({ level: difficulty, unit: u, v }, ctx.rng), pg = X.page(), keys = pg.keys.map((k) => k.slice()), read = pg.read.map((r) => r.text), words = [...new Set(pg.printed)];
      const extraPages = X.teacher(def.teacherTitle || (units ? (def.mode === 'verbe' ? M.units[u] : `${def.short} (${M.units[u]})`) : def.short), M.aim, ((M.hintOf || {})[u] || M.hint)[difficulty]);
      return { bodyHtml: X.root(def.mode, inner, 9, def.mode === 'facon' && difficulty < 3 ? 722 : 0), extraPages, meta: { mode: def.mode, unit: u, level: difficulty, variant: v, keys, read, words } };
    },
    verify: X.verifyAll,
    levelSetWords: (meta) => meta.keys.map((k) => k[1]).concat(meta.read, meta.words),
  };
  if (units) spec.unitAxis = { applicable: true, units: () => units.map(unitId), exemplar: () => unitId(units[0]), tokens: (u) => ({ U: up(M.units[fromId(units, u)]), L: M.units[fromId(units, u)].replace(/ /g, '\u00a0'), UNIT: M.units[fromId(units, u)] }), word: (u) => M.units[fromId(units, u)] };
  if (units) { const b = spec.build; spec.build = (a, ctx) => b({ ...a, unit: a.unit ? fromId(units, a.unit) : null }, ctx); }
  return spec;
}
// unit ids are ASCII (they are folded into the deck id): être → etre
const unitId = (u) => u.normalize('NFD').replace(/[̀-ͯ]/g, '');
const fromId = (units, id) => units.find((u) => unitId(u) === id || u === id);
module.exports = { makePageType, MODES, neg, pl };
