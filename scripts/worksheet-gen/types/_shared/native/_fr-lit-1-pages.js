/**
 * _fr-lit-1-pages.js — the French CP pages of 23 types whose task exists already in another language (Batch fr-lit-1, Daily
 * Teaching System, 2026-12-21). Every page takes its content as a bank `B` (data/literacy/fr-lit-1-native.js), so another
 * language can use the page with its own words. Page kit: ../fr-lit-1-kit.js.
 */
'use strict';
const X = require('../fr-lit-1-kit.js');
const { I } = require('../../../data/literacy/fr-lit-1-sounds.js');
const { K, T, W, esc } = X;

const hash = (s) => { let h = 7; for (const c of String(s)) h = (h * 31 + c.codePointAt(0)) % 100003; return h; };
const key = (x) => hash(typeof x === 'string' ? x : JSON.stringify(x));
const deal = (pool, k, v, salt = '', max = k) => X.window(pool.slice().sort((a, b) => key(a + salt) - key(b + salt) || key(a) - key(b)), k, v, 0, max);
/** one entry of a list per copy */
const nth = (list, v) => list[(v - 1) % list.length];
const abc = 'abcdefghijkl';
const num = X.num;
/** a numbered exercise: the header first, so that its items take the right number */
const sec = (title, f) => { const h = X.part(title); return h + f(); };
const grid = (cards, cols, gap = 8) => `<div style="display:grid;grid-template-columns:repeat(${cols},max-content);justify-content:space-between;row-gap:${gap}px;width:${W}px">${cards.join('')}</div>`;
const draw = (label, minH = 90) => `<div data-lc-open="1" style="display:flex;flex:1 1 auto;min-height:${minH}px">${K.drawBox(W, minH, label, '', 'flex:1 1 auto')}</div>`;
const drawRow = (labels, h) => X.row(labels.map((s) => `<div data-lc-open="1" style="display:flex">${K.drawBox(Math.floor((W - (labels.length - 1) * 10) / labels.length), h, s)}</div>`).join(''), 10);
const boxes = (list, gap = 26) => X.row(list.map((s) => `<span class="c3-opt" data-dk-box style="gap:8px">${K.L2A.tickBox(22)}<span class="fr-t" style="font-size:16px;line-height:20px">${esc(s)}</span></span>`).join(''), gap, 'flex-wrap:nowrap;');
const star = (s) => { const p = Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 0.42 : 0.95, a = -Math.PI / 2 + (i * Math.PI) / 5; return `${(s / 2 + (r * s * Math.cos(a)) / 2).toFixed(1)},${(s / 2 + (r * s * Math.sin(a)) / 2).toFixed(1)}`; }).join(' '); return `<svg width="${s}" height="${s}"><polygon points="${p}" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2" stroke-linejoin="round"/></svg>`; };
const tick = (ok) => (ok ? `<svg width="24" height="20" viewBox="0 0 24 20"><path d="M3 11 L9 17 L21 3" fill="none" stroke="${T.teal}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>` : `<svg width="22" height="20" viewBox="0 0 22 20"><path d="M3 3 L19 17 M19 3 L3 17" fill="none" stroke="#F2784B" stroke-width="4" stroke-linecap="round"/></svg>`);
const YES = [{ text: 'oui', html: tick(1) }, { text: 'non', html: tick(0) }];
/** right and wrong rows of a yes/no exercise, mixed without a pattern */
const mixed = (rng, list, right) => X.unpat(rng, list, right);
const ink = (s) => (X.page().mute ? X.mutedText(s) : esc(s));
/** the word in question, underlined: it stays visible on a black and white copy */
const lined = (s, w) => { const i = s.indexOf(w); return i < 0 ? ink(s) : `${ink(s.slice(0, i))}<span style="border-bottom:3px solid ${T.ink}">${ink(w)}</span>${ink(s.slice(i + w.length))}`; };
const teal = (s, w) => { const i = s.indexOf(w); return i < 0 ? ink(s) : `${ink(s.slice(0, i))}<span style="color:${T.teal}">${ink(w)}</span>${ink(s.slice(i + w.length))}`; };
/** a picture of the bank: a word of the imagier, or word=theme/noun for another picture of the same word */
const nameOf = (n) => n.split('=')[0], pic = (n, s) => X.fig(n.includes('=') ? n.split('=')[1] : I[n].p, s);
const title = (s) => X.cream(`<span class="fr-t" data-dk-box data-fr-title="1" style="font-size:22px;line-height:28px;color:${T.teal}">${esc(s)}</span>`, W, 44, 'justify-content:center;');
/** an item answered with a pencil in the text (strokes, underlining): its key is on the teacher's page */
const open = (keyText, inner, calc) => { const lab = X.nextLab(); X.pushKey(lab, keyText); return `<div data-c3-item="${lab}" data-c3-key="${esc(keyText)}" data-fr-calc="${esc(calc)}">${inner}</div>`; };
/** questions [q, right, wrongs]: cards with the options under the question */
function quiz(rng, list, o = {}) {
  const at = list.length > 2 ? X.positions(rng, list.length, 3) : list.map((x, i) => (X.page().v + X.page().sec + i * (1 + (key(list[0][0]) % 2))) % 3), rd = o.read !== false;
  return X.col(list.map((x, i) => { const q = X.place(rng, x[1], x[2], Math.min(at[i], x[2].length)); return X.card(X.col(`${X.row(num(i) + X.t(x[0], o.qs || 20, { read: rd }) + (o.after ? o.after(x) : ''), 8)}${X.pick(q.opts, q.right, { fs: o.fs || 18, h: o.h || 34, gap: 9, read: rd, calc: 'q:' + x[0] })}`, 6), W, 'auto', 'padding:7px 14px;'); }).join(''), o.gap || 7);
}
/** statements [s, 1/0]: right or wrong */
const truth = (rng, list, o = {}, w = W) => X.col(mixed(rng, list, (x) => x[1] === 1).map((x, i) => X.card(`${num(i)}<span style="flex:1;display:flex">${X.t(x[0], o.fs || 19, { read: o.read !== false })}</span>${X.pick(YES, x[1] ? 0 : 1, { h: 34, minW: 56, gap: 8, read: false, calc: 'vf:' + x[0], keyText: x[1] ? 'oui' : 'non' })}`, w, o.h || 48, 'gap:8px;padding:0 12px;')).join(''), 6);
/** one of three pictures */
const picRow = (rng, list, s) => { const at = X.positions(rng, list.length, 3), named = [], sec0 = X.page().sec; const h = X.col(list.map(([q, r, w], i) => { const p = X.place(rng, r, w, at[i]); named.push(p.opts.map(nameOf).join(', ')); return X.card(`${num(i)}<div style="flex:1">${X.p(q, 300, 19, { read: false, lh: 25 })}</div>${X.pick(p.opts.map((n) => ({ text: nameOf(n), html: pic(n, s) })), p.right, { h: s + 14, minW: s + 34, pad: 8, gap: 10, read: false, calc: 'img:' + q })}`, W, s + 28, 'gap:10px;padding:0 14px;'); }).join(''), 7); X.readAloud(`Images à nommer d’abord (exercice ${sec0})`, X.rows(named)); return h; };
const textCard = (s, fs = 20) => X.card(X.p(s, W - 36, fs, { lh: Math.round(fs * 1.5) }), W, 'auto', 'padding:10px 17px;');
const lineCard = (s, fs = 21, h = 44) => X.card(X.t(s, fs), W, h, 'padding:0 16px;');
const start = (s, w, n, i, lines = 1) => X.row(`<span style="width:${w}px;display:flex">${X.t(s, 20)}</span>${X.seyes(lines, { i, w: W - w - 10, margin: 12 })}`, 10);

/* ================================================================ talking and listening */
function regles({ level, v }, rng, B) {
  let h = ''; const D = B.REGLES;
  if (level === 1) {
    const r = deal(D.r, 3, v), all = D.r.map((x) => x[0]);
    h += sec('Écoute la règle. Entoure la bonne image.', () => picRow(rng, r.map((x, i) => [x[1], x[0], X.window(all.filter((y) => y !== x[0] && !(x[0] === 'cœur' && y === 'bouche') && !(['main', 'horloge'].includes(x[0]) && ['main', 'horloge'].includes(y))), 2, v + i)]), 48));
    const s = r.map((x, i) => { const ok = (i + v + Math.floor(v / 5)) % 2; return [ok ? x[2] : x[3], ok]; });
    h += sec('L’enfant respecte-t-il la règle ? Entoure.', () => truth(rng, s, { read: false, fs: 18, h: 44 })) + sec('Dessine-toi quand tu parles à la classe.', () => draw('moi, dans la classe', 150));
    X.readAloud('À lire à voix haute', `Exercice 1 – ${X.rows(r.map((x) => x[1]))}`);
  } else if (level === 2) {
    const r = D.r, s = r.map((x, i) => ((i + v) % 2 ? [x[2], 1] : [x[3], 0]));
    h += sec('L’enfant respecte-t-il la règle ? Entoure.', () => truth(rng, s, { read: false, fs: 18, h: 45 })) + sec('Écoute la situation. Entoure ce qu’il faut dire.', () => quiz(rng, deal(D.sit, 3, v).map((x) => [x.s, x.r, x.w.slice(0, 1)]), { read: false, qs: 18, fs: 17 }));
  } else {
    const a = nth(D.avis, v);
    h += sec('Écoute la situation. Entoure ce qu’il faut dire.', () => X.col(deal(D.sit, 3, v).map((x, i, L) => { const q = X.place(rng, x.r, x.w, (v + i * 2) % 3); return X.card(X.col(`${X.row(num(i) + X.t(x.s, 18, { read: false }), 8)}${X.pick(q.opts, q.right, { fs: 16, h: 32, vertical: true, gap: 4, read: false, calc: 'sit:' + x.s })}`, 5), W, 'auto', 'padding:7px 14px;'); }).join(''), 7));
    h += sec('Donne ton avis. Colorie ta réponse, puis dis pourquoi.', () => X.card(X.col(`${X.t(a.q, 19, { read: false })}${X.row([`<span class="fr-chip" data-dk-box data-lc-open="1" style="height:36px;padding:0 16px;font-size:17px">Je suis d’accord.</span>`, `<span class="fr-chip" data-dk-box data-lc-open="1" style="height:36px;padding:0 16px;font-size:17px">Je ne suis pas d’accord.</span>`].join(''), 12)}`, 7), W, 'auto', 'padding:9px 14px;')) + X.row(X.t('Parce que…', 20, { read: false }) + X.seyes(1, { i: 13, w: 550, margin: 14 }), 12);
    X.note(`L’enfant dicte sa raison, l’adulte l’écrit. Deux raisons possibles : « ${a.oui} » « ${a.non} » Les deux avis sont acceptés ; on demande une raison.`);
  }
  X.note('Deux à quatre règles suffisent en septembre. On les affiche avec leur image et on les relit avant chaque échange.');
  return h;
}
function lmp({ level, v }, rng, B) {
  const D = B.LMP; let h = '', wc = (s) => s.split(/\s+/).length;
  const kinds = level === 1 ? ['lettre', 'mot'] : ['lettre', 'mot', 'phrase'];
  const row = (list, cols) => { const cw = cols === 2 ? 332 : W; return grid(list.map(([s, k], i) => X.card(`${num(i)}<span style="flex:1;display:flex">${X.t(s, 23, { read: false })}</span>${X.pick(kinds, k, { fs: 17, h: 34, minW: 58, pad: 10, gap: 6, read: false, calc: 'sorte:' + s })}`, cw, 52, 'gap:8px;padding:0 12px;')), cols, 7); };
  h += X.cream([['m', 'une lettre'], ['lune', 'un mot'], ['La lune est belle.', 'une phrase']].slice(0, kinds.length).map(([a, b]) => X.row(`<span class="fr-t" data-dk-box style="font-size:21px;line-height:26px">${a}</span><span class="fr-t" data-dk-box style="font-size:16px;line-height:20px;color:${T.teal}">${b}</span>`, 10)).join(''), W, 46, 'justify-content:space-around;');
  if (level === 1) {
    const L = deal(D.l, 5 - (v % 2), v, '', 5), MM = deal(D.m.filter((w) => w !== 'lune'), 14 - L.length, v, '', 10), M = MM.slice(0, 10 - L.length);
    h += sec('Une lettre ou un mot ? Entoure.', () => row(mixed(rng, L.map((x) => [x, 0]).concat(M.map((x) => [x, 1])), (x) => x[1] === 0), 2));
    h += sec('Combien de lettres dans ce mot ? Écris le nombre.', () => grid(MM.slice(-4).map((w) => X.card(`<span style="flex:1;display:flex">${X.t(w, 24, { read: false })}</span>${X.ans(String([...w].length), { w: 50, h: 42, calc: 'lettres:' + w, keyText: `${w} : ${[...w].length}` })}`, 332, 60, 'padding:0 16px;')), 2, 8));
    h += sec('Écris les lettres de ton prénom que tu connais.', () => X.seyes(1, { i: 16 }));
  } else if (level === 2) {
    const L = deal(D.l, 2, v), M = deal(D.m.filter((w) => w !== 'lune'), 2, v), P5 = deal(D.p.filter((x) => !/lune/.test(x)), 4, v), P = P5.slice(0, 2);
    h += sec('Une lettre, un mot ou une phrase ? Entoure.', () => row(mixed(rng, L.map((x) => [x, 0]).concat(M.map((x) => [x, 1]), P.map((x) => [x, 2])), (x) => x[1] === 2), 1));
    h += sec('Combien de mots dans la phrase ? Écris le nombre.', () => X.col(P5.slice(2).map((s, i) => X.card(`${num(i)}<span style="flex:1;display:flex">${X.t(s, 23, { read: false })}</span>${X.ans(String(wc(s)), { w: 50, h: 40, calc: 'mots:' + s, keyText: String(wc(s)) })}`, W, 54, 'gap:8px;padding:0 14px;')).join(''), 7));
    h += sec('Dis une phrase. Ton maître ou ta maîtresse l’écrit.', () => X.seyes(1, { i: 15 }));
  } else {
    const L = deal(D.l, 1, v), M = deal(D.m.filter((w) => w !== 'lune'), 2, v), Y = deal(D.y, 7, v), P = Y.slice(0, 2);
    h += sec('Une lettre, un mot ou une phrase ? Entoure.', () => row(mixed(rng, L.map((x) => [x, 0]).concat(M.map((x) => [x, 1]), P.map((x) => [x, 2])), (x) => x[1] === 2), 1));
    h += sec('Colorie les petits mots d’une seule lettre.', () => X.col(Y.slice(2, 4).map((s) => X.multi(s.replace(/\.$/, '').split(/\s+/).map((w) => ({ text: w, right: [...w].length === 1 })), { h: 42, minW: 52, pad: 12, gap: 10, fs: 22, justify: 'flex-start', calc: 'petits:' + s })).join(''), 8));
    h += sec('Combien de mots ? Attention aux tout petits mots !', () => X.col(Y.slice(4).map((s, i) => X.card(`${num(i)}<span style="flex:1;display:flex">${X.t(s, 23, { read: false })}</span>${X.ans(String(wc(s)), { w: 50, h: 38, calc: 'mots:' + s, keyText: String(wc(s)) })}`, W, 50, 'gap:8px;padding:0 14px;')).join(''), 6));
    X.note('« a », « à » et « y » sont des mots à une seule lettre : entre deux espaces, c’est un mot.');
  }
  X.note('L’enseignant lit tout à voix haute. On montre : une lettre toute seule, un mot entre deux espaces, une phrase de la majuscule au point.');
  return h;
}
function ecoute({ level, v }, rng, B) {
  const D = nth(B.ECOUTE, v); let h = title(D.t); X.readAloud(`Histoire à lire deux fois : « ${D.t} »`, D.x);
  if (level === 1) h += sec('Écoute l’histoire. Entoure la bonne image.', () => picRow(rng, D.im, 62)) + sec('Dessine le moment que tu préfères.', () => draw('mon dessin', 110));
  else if (level === 2) {
    h += sec('Vrai ou faux ? Entoure.', () => truth(rng, D.vf, { read: false }));
    h += sec('Dans quel ordre ? Écris 1, 2, 3 sous les images.', () => { const o = X.S.mix(rng, 3); return X.row(o.map((k) => X.card(X.col(pic(D.ord[k], 72) + X.ans(String(k + 1), { w: 46, h: 38, calc: 'ordre:' + D.ord[k], keyText: `${nameOf(D.ord[k])} ${k + 1}` }), 6, 'align-items:center;'), 218, 134, 'justify-content:center;')).join(''), 10); });
    h += sec('Dessine la fin de l’histoire.', () => draw('la fin', 110));
  } else {
    h += sec('Écoute la question. Entoure la meilleure réponse.', () => quiz(rng, D.pq, { read: false, qs: 19, fs: 16, gap: 8 })) + sec('Invente un autre titre. Ton maître ou ta maîtresse l’écrit.', () => X.seyes(1, { i: 15 })) + sec('Dessine : que se passe-t-il le lendemain ?', () => draw('le lendemain', 110)); X.note('Le titre et le dessin sont libres ; ils doivent aller avec l’histoire.');
  }
  X.note('Première lecture sans la feuille, seconde lecture avant les exercices. Les questions et les réponses sont lues à voix haute.');
  return h;
}

/* ================================================================ sentences */
const words = (s) => s.replace(/[.!?]$/, '').trim().split(/\s+/);
function espaces({ level, v }, rng, B) {
  const D = B.ESPACES[['a', 'b', 'c'][level - 1]], nO = level === 1 ? 1 : 2, all = deal(D, 4 + nO, v), list = all.slice(0, 4); let h = '';
  const stuck = (s) => X.card(`${`<span class="fr-t" data-dk-box data-fr-read="0" style="font-size:25px;line-height:32px;letter-spacing:1.5px">${esc(s.replace(/\s+/g, ''))}</span>`}`, level === 3 ? W : 530, 48, 'padding:0 16px;');
  h += sec(level === 3 ? 'Sépare les mots par un trait. Attention à l’apostrophe !' : 'Sépare les mots par un trait. Compte-les.', () => X.col(list.map((s) => { X.page().printed.push(s); return level === 3 ? open(s.replace(/ /g, ' | '), stuck(s), 'traits:' + s) : X.row(open(s.replace(/ /g, ' | '), stuck(s), 'traits:' + s) + X.ans(String(words(s).length), { w: 46, h: 40, calc: 'mots:' + s, keyText: `${words(s).length} mots` }) + `<span class="fr-t" data-dk-box style="font-size:16px;line-height:20px">mots</span>`, 10); }).join(''), 7));
  const wrong = (s) => { const w = s.slice(0, -1).split(' '), j = 1 + (hash(s) % (w.length - 1)), g = w.slice(); g.splice(j - 1, 2, w[j - 1] + w[j]); const c = w.slice(), b = c.map((x, i) => [x.length, i]).sort((x, y) => y[0] - x[0])[0][1], m = Math.floor(c[b].length / 2); c[b] = c[b].slice(0, m) + ' ' + c[b].slice(m); return [g.join(' ') + '.', c.join(' ') + '.']; };
  const other = all.slice(4);
  h += sec('Quelle phrase a les bons espaces ? Entoure-la.', () => X.col(other.map((s, i) => { const q = X.place(rng, s, wrong(s), (v + i * 2 + hash(s)) % 3); return X.pick(q.opts.map((x) => ({ text: x, html: esc(x) })), q.right, { fs: level === 1 ? 22 : 20, h: level === 1 ? 42 : 38, vertical: true, gap: 6, read: false, calc: 'espaces:' + s, pad: 16 }); }).join(''), 10));
  const n = 2;
  h += sec(n > 1 ? 'Écris deux des phrases avec les espaces.' : 'Écris une des phrases avec les espaces.', () => X.seyes(n, { i: level === 1 ? 17 : 14 }));
  X.note('Un doigt entre deux mots pour vérifier l’espace. « L’ours », ce sont deux mots sans espace : l’apostrophe les sépare déjà. On ne met pas de trait.');
  return h;
}
function types({ level, v }, rng, B) {
  const D = B.TYPES, NAME = ['je raconte', 'je demande', 'je m’exclame', 'je donne un ordre']; let h = '';
  h += X.cream([['.', 'je raconte'], ['?', 'je demande'], ['!', 'je m’exclame']].concat(level === 3 ? [['. ou !', 'je donne un ordre']] : []).map(([a, b]) => X.row(`<span class="fr-t" data-dk-box style="font-size:28px;line-height:32px;color:${T.teal}">${a}</span><span class="fr-t" data-dk-box style="font-size:16px;line-height:20px">${b}</span>`, 8)).join(''), W, 48, 'justify-content:space-around;');
  const noMark = (s) => s.replace(/\s*[.!?]$/, ''), mark = (s) => s.slice(-1), pools = [D.r, D.d, D.e, D.o];
  const missing = (list) => X.col(list.map((s, i) => X.card(`${num(i)}${X.t(noMark(s), 22)}${X.ans(mark(s), { w: 38, h: 38, calc: 'signe:' + s })}`, W, 50, 'gap:9px;padding:0 14px;')).join(''), 6);
  const cur = [0, 0, 0, 0], mx = level === 1 ? 3 : 2, take = (k, n) => { const o = pools[k].slice().sort((a, b) => key(a) - key(b)), q = (v - 1) * mx, l = Array.from({ length: n }, (_, i) => o[(q + Math.floor(q / o.length) + cur[k] + i) % o.length]); cur[k] += n; return l; };
  const mixK = (ns, salt) => { let l = ns.flatMap((n, k) => take(k, n).map((s) => [s, k])); for (let i = 0; i < 60; i++) { l = rng.shuffle(l); if (!l.some((x, j) => j > 0 && x[1] === l[j - 1][1] && (j < 2 || l[j - 2][1] === x[1]))) break; } return l; };
  const say = (l, short) => X.col(l.map(([s, k], i) => X.card(short ? `${num(i)}<span style="flex:1;display:flex">${X.t(s, 20)}</span>${X.pick(NAME.slice(0, 3), k, { fs: 15, h: 34, pad: 9, gap: 5, read: false, calc: 'type:' + s })}` : X.col(`${X.row(num(i) + X.t(s, 20), 8)}${X.pick(NAME, k, { fs: 16, h: 32, pad: 12, gap: 8, read: false, calc: 'type:' + s })}`, 5), W, short ? 50 : 78, 'gap:8px;padding:0 12px;')).join(''), 6);
  const turn = (n, salt) => X.col(deal(D.tr, n, v, salt).map(([a, q]) => { const lab = X.nextLab(); X.pushKey(lab, q); return `<div data-c3-item="${lab}" data-c3-key="${esc(q)}" data-fr-calc="question:${esc(a)}" style="display:flex;flex-direction:column;gap:5px">${X.row(X.t(a, 21) + `<span class="fr-t" data-dk-box style="font-size:18px;line-height:22px;color:${T.teal}">→ Est-ce…</span>`, 14)}${X.seyes(1, { i: 14 })}</div>`; }).join(''), 8);
  if (level === 1) h += sec('Lis avec le ton. Que fait la phrase ? Entoure.', () => say(mixK([2, 2 - (v % 2), 1 + (v % 2)], 's'), true)) + sec('Écoute le ton de ta maîtresse ou de ton maître. Écris « . », « ? » ou « ! ».', () => missing(mixK([1, 1, 1], 'm').map((x) => x[0]))) + sec('Copie une question. N’oublie pas le « ? ».', () => X.seyes(1, { i: 15 }));
  else if (level === 2) h += sec('Écoute le ton de ta maîtresse ou de ton maître. Écris « . », « ? » ou « ! ».', () => missing(mixK([2, 2, 2], 'm').map((x) => x[0]))) + sec('Transforme la phrase en question.', () => turn(2, 't'));
  else h += sec('Que fait la phrase ? Entoure.', () => say(mixK([[1, 1, 0, 2], [1, 0, 2, 1], [0, 2, 1, 1], [2, 1, 1, 0]][v % 4], 's'), false)) + sec('Transforme la phrase en question.', () => turn(1, 't')) + sec('Écris un ordre poli pour ton voisin.', () => X.seyes(1, { i: 14 }));
  if (level < 3) X.note('Lire chaque phrase à voix haute avec le ton du corrigé : la même phrase peut raconter, demander ou s’exclamer. « Est-ce que » se lit d’un seul coup.');
  X.note('Une question peut se dire de trois façons : « Tu as soif ? », « As-tu soif ? », « Est-ce que tu as soif ? ». Un ordre se termine par un point, ou par « ! » quand on parle fort. En français, on laisse un espace avant « ? » et « ! ».');
  return h;
}

/* ================================================================ stories and texts */
// « il » or « elle » would give the animal away: the question says « qui »
const quiFait = (s) => 'Qui ' + s.replace(/^(Il|Elle) /, '').replace(/, mais (il|elle) /, ' mais ').replace(/\.$/, ' ?');
function contes({ level, v }, rng, B) {
  const D = nth(B.CONTES, v), TR = B.TRAITS, tr = (c, t = c[2]) => TR[t][c[3]], TK = Object.keys(TR); let h = title(D.t); X.readAloud(`Conte à lire deux fois : « ${D.t} »`, D.x);
  const face = (c, s) => X.row(X.fig(I[c[0]].p, s) + X.t(c[1], 20, { read: false }), 12), cs = rng.shuffle(D.c);
  if (level === 1) {
    h += sec('Écoute le conte. Relie chaque personnage à son caractère.', () => { let o = X.S.mix(rng, 3); return X.col(cs.map((c, i) => open(`${c[1]} : ${tr(c)}`, `<div style="display:flex;justify-content:space-between;width:${W}px">${X.card(`${face(c, 54)}<span class="s1-dot" data-dk-box></span>`, 330, 72, 'justify-content:space-between;padding:0 12px;')}${X.card(`<span class="s1-dot" data-dk-box></span>${X.t(TR[cs[o[i]][2]].join(', '), 19)}`, 270, 72, 'gap:14px;padding:0 12px;')}</div>`, 'caractere:' + c[1])).join(''), 7); });
    const d = rng.shuffle(D.c), at = X.positions(rng, 3, 3);
    h += sec('Écoute la question. Entoure le personnage.', () => X.col(d.map((c, i) => { const oth = D.c.filter((x) => x !== c), q = X.place(rng, c, oth, at[i]); return X.card(`${num(i)}<div style="flex:1">${X.p(quiFait(c[4]), 290, 19, { read: false, lh: 25 })}</div>${X.pick(q.opts.map((y) => ({ text: y[1], html: X.fig(I[y[0]].p, 46) })), q.right, { h: 58, minW: 80, pad: 8, gap: 9, read: false, calc: 'qui:' + quiFait(c[4]) })}`, W, 72, 'gap:8px;padding:0 12px;'); }).join(''), 7));
    h += sec('Dessine le personnage que tu préfères.', () => draw('mon personnage', 90));
  } else if (level === 2) {
    h += sec('Quel est son caractère ? Qu’est-ce qui le montre ? Entoure.', () => X.col(cs.map((c, i) => { const at = X.positions(rng, 3, 3), a = X.place(rng, tr(c), TK.filter((t) => t !== c[2]).map((t) => tr(c, t)), (at[i] + v) % 3), b = X.place(rng, c[4], D.c.filter((x) => x !== c).map((x) => x[4]), at[(i + 1) % 3]); const pron = (s) => s.replace(/^(Il|Elle) /, ''); return X.card(X.row(X.fig(I[c[0]].p, 74) + X.col(`${X.row(X.t(c[1], 20, { read: false }) + X.pick(a.opts, a.right, { fs: 17, h: 32, pad: 10, gap: 6, calc: 'caractere:' + c[1], keyText: `${c[1]} : ${tr(c)}` }), 12)}${X.pick(b.opts.map(pron), b.right, { fs: 16, h: 31, vertical: true, gap: 4, read: false, calc: 'preuve:' + c[1], keyText: c[4].replace(/\.$/, '').replace(/^(Il|Elle) /, (m) => m.toLowerCase()) })}`, 6), 14), W, 'auto', 'padding:8px 14px;'); }).join(''), 7));
    h += sec('Quel personnage préfères-tu ? Écris son nom et son caractère.', () => X.seyes(1, { i: 14 }));
  } else {
    h += X.cream(TK.map((t) => `<span class="fr-t" data-dk-box data-fr-read="1" style="font-size:19px;line-height:24px">${TR[t].join(', ')}</span>`).join(''), W, 42, 'justify-content:space-around;');
    h += sec('Écris le caractère. Dis ce qui le montre dans le conte.', () => X.col(cs.map((c) => X.card(`${face(c, 56)}<span style="flex:1"></span><span class="fr-t" data-dk-box style="font-size:18px;line-height:22px;color:${T.teal}">est</span>${X.ans(tr(c), { w: 210, h: 44, calc: 'caractere:' + c[1], keyText: `${c[1]} : ${tr(c)}` })}`, W, 72, 'gap:14px;padding:0 14px;')).join(''), 7));
    const o = rng.shuffle(D.c), at = X.positions(rng, 3, 3); void at;
    h += sec('Choisis un personnage. Écris ce qu’il fait et ce qu’on pense de lui.', () => X.seyes(2, { i: 14 })) + sec('Et toi ? Continue : « Je suis comme… parce que… »', () => X.seyes(2, { i: 14 }));
    X.note(`Ce qui le montre : ${o.map((c) => `${c[1]} – ${c[4]}`).join(' ')} Phrases libres : le nom du personnage et une raison.`);
  }
  X.note('« Courageux » ne veut pas dire « sans peur » : on a peur et on y va quand même.');
  return h;
}
function indices({ level, v }, rng, B) {
  const D = B.INDICES; let h = '';
  if (level === 1) { const l = deal(D.a, 5, v), at = X.positions(rng, 5, 3); h += sec('Lis. Cherche les indices, puis entoure la réponse.', () => X.col(l.map((x, i) => { const q = X.place(rng, x[2], x[3], at[i]); return X.card(X.col(`${X.p(x[0], W - 30, 19, { lh: 25 })}${X.row(num(i) + X.t(x[1], 18, { attrs: 'data-fr-q="1"' }), 8)}${X.pick(q.opts, q.right, { fs: 17, h: 34, gap: 9, calc: 'indice:' + x[1] })}`, 6), W, 'auto', 'padding:9px 14px;'); }).join(''), 7)); X.note('Indices : ' + l.map((x, i) => `${abc[i]}) ${x[4]}`).join(' ; ') + '.'); }
  else if (level === 2) {
    const l = deal(D.b, 3, v), at = X.positions(rng, 3, 3); h += sec('Lis. Entoure la réponse. Souligne les mots qui t’aident.', () => X.col(l.map((x, i) => { const q = X.place(rng, x[2], x[3], at[i]); return X.card(X.col(`${X.p(x[0], W - 30, 20, { lh: 28 })}${X.row(num(i) + X.t(x[1], 19), 8)}${X.pick(q.opts, q.right, { fs: 18, h: 34, gap: 9, calc: 'indice:' + x[1] })}`, 6), W, 'auto', 'padding:8px 14px;'); }).join(''), 8));
    h += sec('Dessine deux indices. Ton voisin devine le lieu.', () => draw('mes indices', 80)); X.note('Mots à souligner : ' + l.map((x, i) => `${abc[i]}) ${x[4]}`).join(' ; ') + '.');
  } else {
    const x = nth(D.c, v); h += title(x.t) + sec('Lis le texte.', () => textCard(x.x, 20)) + sec('Le texte ne le dit pas. Entoure ce que tu devines.', () => quiz(rng, x.q, { qs: 19, fs: 17 })) + sec('Que se passe-t-il ensuite ? Écris une phrase.', () => X.seyes(2, { i: 13 }));
    X.note('Indices : ' + x.q.map((q, i) => `${abc[i]}) ${q[3]}`).join(' ; ') + '. La suite est libre ; elle va avec le texte.');
  }
  X.note('Toujours demander : « Quels mots te l’ont dit ? » Une autre réponse se discute : est-elle possible avec tous les indices ?');
  return h;
}
function dixlignes({ level, v }, rng, B) {
  const D = nth(B.DIXLIGNES, v), n = [6, 8, 10][level - 1], fs = [22, 21, 20][level - 1], lh = [33, 27, 25][level - 1]; let h = title(D.t);
  h += sec(level === 3 ? 'Lis l’histoire.' : 'Lis le début de l’histoire.', () => K.card(D.l.slice(0, n).map((s, i) => `<div style="display:flex;align-items:center;gap:12px"><span class="fr-t" data-dk-box style="font-size:15px;line-height:${lh}px;width:20px;text-align:right;color:${T.teal}">${i + 1}</span>${X.t(s, fs, { style: `line-height:${lh}px` })}</div>`).join(''), W, 'auto', '', 'padding:8px 14px;display:flex;flex-direction:column;box-sizing:border-box;'));
  const poss = D.q.filter((q) => q[3] <= n), late = level === 2 ? poss.filter((q) => q[3] > 6).slice(0, 1) : [];   // level 2: one answer stands in the two new lines
  const qs = X.window(poss.filter((q) => !late.includes(q)), 3 - late.length, Math.ceil(v / 5) + (level === 3 ? v : 0)).concat(late).sort((a, b) => a[3] - b[3]).concat(level === 3 ? [D.h] : []);
  h += sec('Entoure la réponse. Écris le numéro de la ligne qui le dit.', () => { const at = X.positions(rng, qs.length, 3); return X.col(qs.map((x, i) => { const q = X.place(rng, x[1], x[2], at[i]); return X.card(X.col(`${X.row(num(i) + X.t(x[0], 19), 8)}${X.row(X.pick(q.opts, q.right, { fs: 17, h: 32, gap: 8, calc: 'question:' + x[0] }) + `<span style="flex:1"></span><span class="fr-t" data-dk-box style="font-size:16px;line-height:20px;color:${T.teal}">ligne</span>` + X.ans(String(x[3]), { w: 42, h: 34, calc: 'ligne:' + x[0], keyText: x[4] || `ligne ${x[3]}` }), 8, `width:${W - 30}px;`)}`, 5), W, 'auto', 'padding:5px 14px;'); }).join(''), 6); });
  if (level === 1) h += sec('Dessine ce que tu as lu.', () => draw('mon dessin', 90)); if (level === 2) h += sec('Que va-t-il se passer ? Dessine ou écris.', () => draw('la suite', 62));
  if (level === 3) X.note('Dernière question : la réponse n’est écrite nulle part ; la ligne donne l’indice, l’enfant dit comment il a compris.');
  X.note('L’enfant relit la ligne à voix haute pour prouver sa réponse. Il ne répond pas de mémoire.');
  return h;
}
/** ra-cco-mmode is also cut rac-com-mode, as at the end of a line */
const written = (s) => { const p = s.split('-'), o = p.map((x, i) => (i && /^([bcdfglmnprst])\1/.test(x) ? x.slice(1) : x) + (p[i + 1] && /^([bcdfglmnprst])\1/.test(p[i + 1]) ? p[i + 1][0] : '')).join('-'); return o === s ? '' : ` ou ${o.replace(/-/g, ' | ')}`; };
function inconnu({ level, v }, rng, B) {
  const D = B.INCONNU; let h = X.cream(['Je découpe et je lis tout le mot.', 'Je cherche un mot connu.', 'Je relis la phrase.', 'Je demande.'].map((s, i) => `<span class="fr-t" data-dk-box style="font-size:17px;line-height:22px;width:${i % 2 ? 250 : 320}px"><span style="color:${T.teal}">${i + 1}.</span> ${s}</span>`).join(''), W, 64, 'justify-content:center;flex-wrap:wrap;align-content:center;column-gap:40px;row-gap:4px;');
  const l = deal(D.w, [4, 5, 3][level - 1], v), at = X.positions(rng, l.length, level === 1 ? 2 : 3);
  const item = (x, i) => { const w = level === 1 ? x[4].slice(v % 2, (v % 2) + 1) : x[4], q = X.place(rng, x[3], w, at[i]); return X.card(X.col(`${X.row(num(i) + X.t(x[0], 19, { html: lined(x[0], x[1]) }), 8)}${X.row((level === 1 ? open(x[2].replace(/-/g, ' | ') + written(x[2]), `<span class="fr-cell" data-dk-box data-fr-read="1" style="height:40px;padding:0 16px;font-size:23px;letter-spacing:2px;color:${T.teal}">${esc(x[1])}</span>`, 'syllabes:' + x[1]) + '<span style="width:10px"></span>' : '') + X.pick(q.opts, q.right, { fs: 17, h: 34, gap: 9, calc: 'sens:' + x[1] }), 8)}`, level === 3 ? 6 : 7), W, 'auto', `padding:${level === 3 ? 6 : 9}px 14px;`); };
  if (level === 1) h += sec('Lis la phrase. Découpe le mot souligné en syllabes. Entoure son sens.', () => X.col(l.map(item).join(''), 8)) + sec('Copie le mot nouveau que tu préfères. Dessine-le.', () => X.row(X.seyes(1, { i: 15, w: 330, margin: 20 }) + `<div data-lc-open="1">${K.drawBox(334, 118, 'mon dessin')}</div>`, 11));
  else if (level === 2) h += sec('Lis toute la phrase. Que veut dire le mot souligné ? Entoure.', () => X.col(l.map(item).join(''), 8)) + sec('Copie deux mots nouveaux dans ton répertoire.', () => X.seyes(1, { i: 15 }));
  else h += sec('Que veut dire le mot souligné ? Entoure.', () => X.col(l.map(item).join(''), 7)) + sec('Que fait un bon lecteur devant un mot inconnu ? Entoure.', () => truth(rng, deal(D.s.filter((x) => x[1]), 2 + (v % 2), v, '', 3).concat(deal(D.s.filter((x) => !x[1]), 3 - (v % 2), v, '', 3)), { read: false, fs: 18, h: 37 })) + sec('Écris une phrase avec un des mots soulignés.', () => X.seyes(1, { i: 14 }));
  X.note('On déchiffre toujours le mot en entier avant de chercher son sens ; deviner avec la première lettre ou avec l’image ne suffit pas. Le sens se trouve dans le reste de la phrase.');
  return h;
}
function liens({ level, v }, rng, B) {
  const D = nth(B.LIENS, v), KD = ['ma vie', 'un livre', 'un film']; let h = title(D.t) + sec('Lis l’histoire.', () => textCard(D.x, 21));
  const three = () => rng.shuffle([[D.v, 0], [D.l, 1], [D.f, 2]]), kind = () => X.col(three().map(([s, k], i) => X.card(X.col(`${X.row(num(i) + X.t(`« ${s} »`, 19), 8)}${X.pick(KD, k, { fs: 17, h: 33, minW: 92, gap: 9, read: false, calc: 'lien:' + s })}`, 5), W, 'auto', 'padding:7px 14px;')).join(''), 7);
  if (level === 1) h += sec('À quoi pensent ces enfants ? Entoure.', kind) + sec('À quoi te fait penser l’histoire ? Dessine.', () => draw('Cela me fait penser à…', 110));
  else if (level === 2) h += sec('Quelle phrase va avec l’histoire ? Entoure.', () => truth(rng, [[D.v, 1], [D.l, 1], [D.f, 1], [D.o[0], 0], [D.o[1], 0]].map(([s, k]) => [`« ${s} »`, k]), { fs: 18, h: 44 })) + sec('Et toi ? Écris : « Cela me fait penser à… »', () => X.seyes(2, { i: 15 }));
  else h += sec('À quoi pensent ces enfants ? Entoure.', kind) + sec('Écris deux idées : une de ta vie, une d’un livre ou d’un film.', () => X.seyes(3, { i: 13 }));
  if (level === 3) X.note('Chacun lit ses deux idées à son voisin, qui pose une question.');
  X.note('Un lien est bon quand l’enfant peut dire ce qui est pareil : « Moi aussi, je… », « Dans ce livre aussi… ».');
  return h;
}
function fluence({ level, v }, rng, B) {
  const D = nth(B.FLUENCE, v), text = D.p.slice(0, level).join(' '), fs = [24, 21, 19][level - 1], lh = [40, 31, 29][level - 1], max = Math.floor((W - 90) / (fs * 0.505)); let h = title(D.t);
  const lines = []; let cur = ''; for (const w of text.replace(/ ([?!:»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').split(' ')) { if ((cur + ' ' + w).length > max && cur) { lines.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; } lines.push(cur);
  const wc = (s) => (s.match(/[\p{L}]+(?:-[\p{L}]+)*/gu) || []).length; let sum = 0;
  h += sec('Lis le texte trois fois.', () => K.card(lines.map((s) => { sum += wc(s); return `<div style="display:flex;align-items:center;width:${W - 30}px"><span style="flex:1;display:flex">${X.t(s, fs, { style: `line-height:${lh}px` })}</span><span class="fr-t" data-dk-box data-fr-mots="${sum}" style="font-size:15px;line-height:${lh}px;color:${T.inkSoft}">${sum}</span></div>`; }).join(''), W, 'auto', '', 'padding:8px 14px;display:flex;flex-direction:column;box-sizing:border-box;'));
  h += sec('À chaque lecture, écris le nombre de mots lus en une minute.', () => X.row([1, 2, 3].map((k) => X.card(X.col(`<span class="fr-t" data-dk-box style="font-size:17px;line-height:21px;color:${T.teal}">lecture ${k}</span>${X.row(`<div class="fr-ans" data-dk-box data-fr-box="1" data-lc-open="1" style="width:62px;height:40px"></div><span class="fr-t" data-dk-box style="font-size:16px;line-height:20px">mots</span>`, 8)}`, 6), 218, 84, 'justify-content:center;')).join(''), 10));
  const qs = level === 1 ? D.q.filter((q) => q[3] === 1) : level === 2 ? D.q.filter((q) => q[3] <= 2) : D.q.slice(-2);
  h += sec('As-tu compris ? Entoure.', () => quiz(rng, qs, { qs: 19, fs: 17, v, gap: 6 }));
  if (level === 1) h += sec('Colorie une étoile quand c’est vrai.', () => X.row(['Je lis tous les mots.', 'Je m’arrête aux points.', 'Je mets le ton.'].map((s) => `<span data-dk-box style="line-height:0">${star(32)}</span><span class="fr-t" data-dk-box style="font-size:16px;line-height:20px">${s}</span>`).join(''), 10));
  X.note('Lecture 1 seul, à son rythme ; lecture 2 après l’écoute d’un modèle ; lecture 3 à un camarade. Le nombre à droite compte les mots depuis le début. Si l’enfant finit avant une minute, il reprend au début. Repère de fin de CP : 50 mots par minute. On note les progrès de l’enfant, on ne compare pas les enfants.');
  return h;
}

/* ================================================================ words */
function categories({ level, v }, rng, B) {
  const C = B.cats(), names = Object.keys(C), never = (a, b) => B.CATEGORIES.never.some((x) => x.includes(a) && x.includes(b)); let h = '';
  const rows = (n, salt) => X.window(names.slice().sort((a, b) => key(a + salt) - key(b + salt)), n, v).map((c, i) => { const o = names.filter((d) => d !== c && !never(c, d)), d = o[(key(c) + v + i) % o.length]; return { c, w: deal(C[c], 3, v, c + salt), x: deal(C[d], 1, v + i, d)[0], d }; });
  if (level === 1) {
    const l = rows(5, 'a'), at = X.positions(rng, 5, 4);
    h += sec('Trois mots vont ensemble. Entoure l’intrus.', () => X.col(l.map((r, i) => { const q = X.place(rng, r.x, r.w, at[i]); return X.card(`${num(i)}${X.pick(q.opts.map((w) => ({ text: w, html: X.col(X.fig(I[w].p, 52) + `<span data-fr-read="1" style="line-height:20px">${ink(w)}</span>`, 2, 'align-items:center;') })), q.right, { h: 86, minW: 142, pad: 6, gap: 10, fs: 17, read: false, calc: 'intrus:' + r.c })}`, W, 98, 'gap:8px;padding:0 10px;').replace(/border-radius:999px/g, ''); }).join(''), 7));
    h += sec('Dis à ton voisin pourquoi c’est l’intrus.', () => boxes(['J’ai dit ce qui va ensemble.', 'J’ai dit pourquoi.'])); X.note('Groupes : ' + l.map((r, i) => `${abc[i]}) ${r.c}`).join(' ; ') + '.');
  } else if (level === 2) {
    const l = rows(5, 'b'), at = X.positions(rng, 5, 4), a2 = X.positions(rng, 5, 3);
    h += sec('Entoure l’intrus. Puis entoure le nom du groupe.', () => X.col(l.map((r, i) => { const q = X.place(rng, r.x, r.w, at[i]), n = names.filter((d) => d !== r.c && d !== r.d && !never(d, r.c)), g = X.place(rng, r.c, [r.d, n[(key(r.c) + v) % n.length]], a2[i]); return X.card(X.col(`${X.pick(q.opts, q.right, { fs: 19, h: 36, minW: 100, gap: 10, calc: 'intrus:' + r.c })}${X.row(`<span class="fr-t" data-dk-box style="font-size:16px;line-height:20px;color:${T.teal}">Les autres sont :</span>` + X.pick(g.opts, g.right, { fs: 15, h: 31, gap: 6, pad: 9, read: false, calc: 'groupe:' + r.w.join('+') }), 8)}`, 6), W, 'auto', 'padding:8px 14px;'); }).join(''), 7));
    h += sec('Choisis un groupe. Écris deux autres mots de ce groupe.', () => X.seyes(1, { i: 14 })); X.note('Mots libres : ils doivent aller dans le groupe choisi.');
  } else {
    let g = X.window(names.slice().sort((a, b) => key(a + 'c') - key(b + 'c')), 3, v); if (never(g[0], g[1]) || never(g[1], g[2]) || never(g[0], g[2])) g = [g[0], ...names.filter((n) => !never(g[0], n) && n !== g[0]).filter((n, i, L) => !L.some((m) => never(m, n))).slice(0, 2)];
    const ws = g.map((c) => deal(C[c], 3, v, c + 'c')), all = rng.shuffle(ws.flat());
    h += sec('Lis les mots. Écris-les dans la bonne colonne.', () => X.cream(`<div style="display:grid;grid-template-columns:repeat(3,1fr);width:${W - 30}px;row-gap:6px">${all.map((w) => X.t(w, 21, { style: 'line-height:27px;text-align:center' })).join('')}</div>`, W, 116, 'justify-content:center;') + `<div style="display:flex;gap:10px;margin-top:9px">${g.map((c, i) => { const lab = X.nextLab(); X.pushKey(lab, `${c} : ${ws[i].join(', ')}`); return `<div data-c3-item="${lab}" data-c3-key="${esc(ws[i].join(', '))}" data-fr-calc="colonne:${c}" style="display:flex;flex-direction:column;gap:6px;align-items:center"><span class="fr-t" data-dk-box style="font-size:${c.length > 20 ? 15 : 18}px;line-height:22px;color:${T.teal}">${esc(c)}</span>${X.seyes(4, { i: 13, w: 218, margin: 12 })}</div>`; }).join('')}</div>`);
    h += sec('Ajoute un mot à toi dans chaque colonne.', () => X.small('Il reste une ligne en bas de chaque colonne.')) + sec('Explique un de tes choix : « … va avec … parce que … »', () => X.seyes(2, { i: 14 })); X.note('Mot ajouté et phrase : libres. La raison compte : « parce que ce sont des vêtements », « parce qu’on les mange ».');
  }
  X.note('Un autre tri se discute si l’enfant sait l’expliquer ; le corrigé donne le groupe commun aux trois mots.');
  return h;
}
function deuxsens({ level, v }, rng, B) {
  const D = B.DEUXSENS; let h = '';
  const art = (w) => w;
  if (level === 1) {
    const l = deal(D.p, 4, v), at = X.positions(rng, 4, 2);
    h += sec('Lis la phrase. Entoure la bonne image.', () => X.col(l.map(([w, a, b], i) => { const s = (v + i) % 2, y = [a, b][s], q = X.place(rng, y, [[a, b][1 - s]], at[i]); return X.card(`${num(i)}<div style="flex:1">${X.p(y[1], 390, 21, { lh: 28, html: teal(y[1], w) })}</div>${X.pick(q.opts.map((z) => ({ text: z === a ? w + ' 1' : w + ' 2', html: X.fig(z[0], 60) })), q.right, { h: 76, minW: 100, pad: 8, gap: 10, read: false, calc: 'sens:' + y[1], keyText: `${w} : ${q.right ? 'à droite' : 'à gauche'}` })}`, W, 90, 'gap:8px;padding:0 12px;'); }).join(''), 7));
    h += sec('Dessine les deux sens du mot « souris ».', () => drawRow(['un animal', 'un objet de l’ordinateur'], 192));
  } else if (level === 2) {
    const l = deal(D.p, 3, v, 'b');
    h += sec('Un mot, deux sens. Relie chaque phrase à son image.', () => X.col(l.map(([w, a, b], i) => { const two = [a, b], o = (v + i + hash(w)) % 2 ? [0, 1] : [1, 0], p = (hash(w + 'p') + i + v) % 3 === 0 ? [0, 1] : [1, 0]; return X.card(X.col(`<span class="fr-t" data-dk-box data-fr-read="1" style="font-size:20px;line-height:24px;color:${T.teal}">${esc(art(w))}</span>` + [0, 1].map((k) => open(two[o[k]] === a ? `${a[1]} → image ${p[0] === 0 ? 'du haut' : 'du bas'}` : `${b[1]} → image ${p[0] === 1 ? 'du haut' : 'du bas'}`, `<div style="display:flex;justify-content:space-between;align-items:center;width:${W - 32}px">${X.row(X.t(two[o[k]][1], 19) + `<span class="s1-dot" data-dk-box></span>`, 12)}${X.row(`<span class="s1-dot" data-dk-box></span>${X.fig(two[p[k]][0], 50)}`, 12)}</div>`, 'relie:' + two[o[k]][1])).join(''), 4), W, 'auto', 'padding:7px 15px;'); }).join(''), 7));
    h += sec('Choisis un mot. Écris une phrase pour chaque sens.', () => X.seyes(2, { i: 13 })); X.note('Phrases libres, une pour chaque sens.');
  } else {
    const l = deal(D.d, 4, v), bank = rng.shuffle(l.map((x) => x[0]).concat(D.d.map((x) => x[0]).filter((w) => !l.some((x) => x[0] === w)).slice(v % 3, (v % 3) + 1)));
    h += X.cream(bank.map((w) => `<span class="fr-t" data-dk-box data-fr-read="1" style="font-size:21px;line-height:26px">${esc(w)}</span>`).join(''), W, 46, 'justify-content:space-around;');
    h += sec('Un seul mot pour les deux devinettes. Écris-le.', () => X.col(l.map((x, i) => X.card(`${num(i)}<div style="flex:1;display:flex;flex-direction:column;gap:4px">${X.t(x[1], 19)}${X.t(x[2], 19)}</div>${X.ans(x[0], { w: 170, h: 46, calc: 'devinette:' + x[1] })}`, W, 76, 'gap:8px;padding:0 14px;')).join(''), 7));
    h += sec('Écris deux phrases avec le même mot et deux sens.', () => X.seyes(3, { i: 14 })) ; X.note('Phrases libres, une pour chaque sens.');
  }
  X.note('Beaucoup de mots ont plusieurs sens : c’est la phrase qui dit lequel. Dans le dictionnaire, les sens sont numérotés.');
  return h;
}

/* ================================================================ writing */
function image({ level, v }, rng, B) {
  const l = deal(B.IMAGE, 3, v), bare = (s) => s.replace(/^(le|la|les) |^l’/i, ''); let h = '';
  const say = (w) => { X.page().printed.push(w); return w; }; const pics = (x, s) => X.row(X.fig(I[x[0]].p, s) + X.fig(I[x[1]].p, s), 10), wd = (list) => X.row(list.map((w) => `<span class="fr-cell" data-dk-box data-fr-read="1" style="height:38px;padding:0 14px;font-size:20px">${esc(say(w))}</span>`).join(''), 8);
  if (level === 1) h += sec('Regarde l’image. Termine la phrase avec les mots.', () => X.col(l.map((x) => X.col(X.row(pics(x, 92) + wd(rng.shuffle([x[3], x[4]])), 18) + start(x[2], 130, 1, 15), 5)).join(''), 10)) + sec('Relis ta phrase et coche.', () => boxes(['une majuscule', 'des espaces', 'un point']));
  else if (level === 2) h += sec('Écris une phrase pour chaque image. Les mots t’aident.', () => X.col(l.map((x) => X.col(X.row(pics(x, 92) + wd(rng.shuffle([x[2].toLowerCase(), x[4]])), 18) + X.seyes(1, { i: 15 }), 5)).join(''), 10)) + sec('Relis tes phrases et coche.', () => boxes(['une majuscule', 'des espaces', 'un point']));
  else h += sec('Écris deux phrases pour chaque image.', () => X.col(l.slice(0, 2).map((x) => X.col(say(x[5]) && X.row(pics(x, 96) + X.card(X.t('et · mais · parce que', 18), 220, 40, 'justify-content:center;'), 24) + X.seyes(2, { i: 15 }), 6)).join(''), 10)) + sec('Relis tes phrases et coche.', () => boxes(['des majuscules', 'des espaces', 'des points', 'On comprend.'])) + sec('Lis une phrase à ton voisin. Il montre l’image.', () => boxes(['Il a trouvé.']));
  X.note('Exemples : ' + l.slice(0, level === 3 ? 2 : 3).map((x) => x[5]).join(' ') + ' Toute phrase juste qui va avec l’image est acceptée ; l’orthographe des mots déjà appris est corrigée, les autres sont donnés.');
  void bare; return h;
}
function moi({ level, v }, rng, B) {
  const D = B.MOI, d = deal(D.deb, level === 1 ? 2 : 3, v); let h = '';
  const w = (s) => Math.ceil(s.length * 10.4) + 8, one = (s, i = 13) => start(s, w(s), 1, i);
  if (level < 3) h += sec('Dessine-toi.', () => draw('moi', level === 1 ? 170 : 100));
  if (level === 1) h += sec('Termine les phrases.', () => X.col([one('Je m’appelle'), X.row(X.t('J’ai', 20) + `<div class="fr-ans" data-dk-box data-lc-open="1" data-fr-box="1" style="width:60px;height:44px"></div>` + X.t('ans.', 20), 10), ...d.map((s) => one(s))].join(''), 8));
  else if (level === 2) h += sec('Termine les phrases. Mets un point à la fin.', () => X.col(['Je m’appelle', 'J’ai', ...d].map((s) => one(s)).join(''), 8)) + sec('Relis tes phrases et coche.', () => boxes(['mon prénom avec une majuscule', 'des espaces', 'des points']));
  else {
    const e = nth(D.ex, v); h += sec(`Lis le texte ${/^[AEIOUÉ]/.test(e.n) ? 'd’' : 'de '}${e.n}. Entoure la réponse.`, () => X.card(X.p(e.l.join(' '), W - 36, 20, { lh: 29 }), W, 'auto', 'padding:9px 17px;') + `<div style="height:8px"></div>` + quiz(rng, e.q, { qs: 18, fs: 17, v }));
    h += X.cream(d.map((s) => `<span class="fr-t" data-dk-box data-fr-read="1" style="font-size:16px;line-height:20px">${esc(s)}…</span>`).join(''), W, 38, 'justify-content:space-around;') + sec('Écris ton texte : quatre ou cinq phrases sur toi.', () => X.seyes(5, { i: 13 }));
  }
  X.note('Texte libre. On attend des phrases qui commencent par une majuscule et finissent par un point. L’enfant choisit ce qu’il veut dire de lui et de sa famille ; on n’insiste pas.');
  return h;
}
function liste({ level, v }, rng, B) {
  const D = B.LISTE, s = nth(D.l, v), m = nth(D.m, v); let h = '';
  const note = (l) => X.cream(X.col(l.map((x, i) => `<div style="${i === l.length - 1 ? 'align-self:flex-end;' : ''}display:flex">${X.t(x, 21)}</div>`).join(''), 3, `width:${W - 60}px;`), W, 'auto', 'padding:10px 30px;');
  if (level === 1) h += sec(`Écris la liste pour ${s.t} : un mot par ligne.`, () => X.row(X.col(s.w.map((w) => { const lab = X.nextLab(); X.pushKey(lab, w); return `<div data-c3-item="${lab}" data-c3-key="${esc(w)}" data-fr-calc="liste:${w}" style="display:flex;align-items:center;gap:12px">${X.fig(I[w].p, 56)}${X.seyes(1, { i: 13, w: 400, margin: 14 })}</div>`; }).join(''), 6) + `<div data-lc-open="1" style="align-self:stretch;display:flex">${K.drawBox(195, 334, s.t)}</div>`, 12)) + sec('Lis le petit mot. Entoure.', () => note(m.l) + '<div style="height:7px"></div>' + quiz(rng, m.q.slice(0, 1), { qs: 18, fs: 17, v }));
  else if (level === 2) h += sec('Lis le petit mot. Entoure la réponse.', () => note(m.l) + '<div style="height:7px"></div>' + quiz(rng, m.q, { qs: 18, fs: 17, gap: 6 })) + sec(`Écris une liste de trois choses pour ${s.t}.`, () => X.seyes(3, { i: 14, labels: [0, 1, 2].map((k) => ({ line: k, html: '–' })) }));
  else h += sec('Écris un petit mot.', () => X.card(X.p(nth(D.s, v), W - 36, 21, { lh: 29 }), W, 'auto', 'padding:10px 17px;')) + X.cream(D.p.map((x) => `<span class="fr-t" data-dk-box data-fr-read="1" style="font-size:17px;line-height:22px">${esc(x)}</span>`).join(''), W, 40, 'justify-content:space-around;') + X.seyes(6, { i: 13 }) + sec('Relis ton mot et coche.', () => boxes(['à qui j’écris', 'mon message', 'mon prénom à la fin'])) + sec(`Ajoute une liste de deux choses pour ${s.t}.`, () => X.seyes(2, { i: 12, labels: [0, 1].map((k) => ({ line: k, html: '–' })) }));
  X.note('Une liste : un mot par ligne, sans phrase. Un petit mot : à qui, le message, la formule, le prénom de celui qui écrit.');
  return h;
}
function trois({ level, v }, rng, B) {
  const D = B.TROIS, s = nth(D.h, v), m = nth(D.i, v + 1), CO = ['D’abord', 'Puis', 'À la fin']; let h = '';
  const order = () => { const o = X.S.mix(rng, 3); return X.col(o.map((k) => X.card(`${X.ans(String(k + 1), { w: 42, h: 38, calc: 'ordre:' + s[k], keyText: String(k + 1) })}${X.t(s[k], 20)}`, W, 52, 'gap:14px;padding:0 14px;')).join(''), 6); };
  const idea = X.cream(m.map((w) => X.row(X.fig(I[w].p, 58) + X.t(w, 20), 10)).join(''), W, 76, 'justify-content:space-around;');
  if (level === 1) h += sec('Lis les phrases. Écris 1, 2, 3 dans l’ordre de l’histoire.', order) + sec('Dessine une autre histoire en trois images.', () => idea + '<div style="height:8px"></div>' + drawRow(CO, 200)) + sec('Raconte ton histoire à ton voisin.', () => boxes(['D’abord…', 'Puis…', 'À la fin…']));
  else if (level === 2) h += sec('Dessine ton histoire en trois images. Voici des idées.', () => idea + '<div style="height:8px"></div>' + drawRow(CO, 150)) + sec('Écris une phrase pour chaque image.', () => X.col(CO.map((c) => start(c + ',', 84, 1, 14)).join(''), 7)) + sec('Lis ton histoire à ton voisin.', () => boxes(['Il y a un début et une fin.', 'Mes phrases ont un point.']));
  else h += sec('Prépare ton histoire. Écris un mot dans chaque case.', () => idea + '<div style="height:8px"></div>' + X.row(['Qui ?', 'Où ?', 'Quel problème ?'].map((x) => X.col(`<span class="fr-t" data-dk-box style="font-size:17px;line-height:21px;color:${T.teal}">${x}</span><div class="fr-ans" data-dk-box data-lc-open="1" data-fr-box="1" style="width:218px;height:48px"></div>`, 4)).join(''), 10)) + sec('Écris ton histoire : au moins cinq phrases.', () => X.cream(['D’abord', 'Puis', 'Tout à coup', 'Alors', 'À la fin'].map((c) => `<span class="fr-t" data-dk-box data-fr-read="1" style="font-size:18px;line-height:22px">${c}</span>`).join(''), W, 38, 'justify-content:space-around;') + '<div style="height:8px"></div>' + X.seyes(6, { i: 13 })) + sec('Relis et coche.', () => boxes(['un début', 'un problème', 'une fin', 'des points']));
  X.note('Histoire libre. Elle se tient quand on sait qui, où, ce qui arrive et comment cela finit. Les images servent d’idées, personne n’est obligé de les prendre.');
  return h;
}
function relire({ level, v }, rng, B) {
  const D = B.RELIRE, low = (s) => s.charAt(0).toLowerCase() + s.slice(1), cap = (s) => s.charAt(0).toUpperCase() + s.slice(1); let h = '';
  const adj = (n) => X.col(deal(D.a, n, v).map(([d, w, a, after], i) => { const r = `${d} ${after ? w + ' ' + a : a + ' ' + w}`, x = `${d} ${after ? a + ' ' + w : w + ' ' + a}`, k = (v + i + hash(w)) % 2; return X.card(`${num(i)}<span style="width:214px;display:flex">${X.t(`${d} ${w} + ${a}`, 20)}</span>${X.pick(k ? [x, r] : [r, x], k, { fs: 19, h: 36, gap: 10, read: false, calc: 'adjectif:' + w + '+' + a })}`, W, 50, 'gap:10px;padding:0 14px;'); }).join(''), 6);
  if (level === 1) {
    const l = deal(D.s, 6, v), bits = mixed(rng, [1, 1, 1, 0, 0, 0], (x) => x === 1);
    h += sec('Que manque-t-il ? Entoure, puis corrige dans la phrase.', () => X.col(l.map((s, i) => X.card(`${num(i)}<span style="flex:1;display:flex">${X.t(bits[i] ? low(s) : s.slice(0, -1), 20)}</span>${X.pick(['la majuscule', 'le point'], bits[i] ? 0 : 1, { fs: 16, h: 36, gap: 7, pad: 10, read: false, calc: `manque:${s}:${bits[i]}` })}`, W, 53, 'gap:8px;padding:0 12px;')).join(''), 6));
    h += sec('Choisis deux phrases. Écris-les sans erreur.', () => X.seyes(2, { i: 16 })) + sec('Relis et coche.', () => boxes(['une majuscule au début', 'un point à la fin']));
  } else if (level === 2) {
    const t = nth(D.t, v), ok = t.map((s) => cap(s) + '.').join(' ');
    h += sec('Il y a trois phrases. Ajoute les points et les majuscules.', () => open(ok, X.card(X.p(low(t.join(' ')).replace(/^./, (c) => c), W - 36, 22, { lh: 34 }), W, 'auto', 'padding:10px 17px;'), 'texte:' + t[0]));
    h += sec('Écris le texte sans erreur.', () => X.seyes(3, { i: 14 })) + sec('Entoure le groupe qu’on dit d’habitude.', () => adj(5)); X.note('Les couleurs vont après le nom ; petit, grand, gros, joli, beau vont avant.');
  } else {
    const r = nth(D.r, v), a = [1, 2].map((k) => r.l[k].replace(r.n, r.p));
    h += sec(`« ${r.n} » revient trois fois. Barre ces mots deux fois et écris « ${r.p} ».`, () => X.col(r.l.map((s, k) => (k ? open(a[k - 1], lineCard(s, 21, 44), 'pronom:' + s) : lineCard(s, 21, 44))).join(''), 6));
    h += sec('Entoure le groupe qu’on dit d’habitude.', () => adj(3)) + X.cream(D.adj.map((x) => `<span class="fr-t" data-dk-box data-fr-read="1" style="font-size:16px;line-height:20px">${x}</span>`).join(''), W, 38, 'justify-content:space-around;') + sec('Récris l’histoire : un adjectif de plus, une phrase de plus.', () => X.seyes(4, { i: 13 })); X.note('Barrer dans la deuxième et la troisième phrase : le lecteur doit d’abord savoir de qui on parle.');
  }
  X.note('Une chose à la fois : d’abord les majuscules et les points, ensuite les mots. Relire à voix haute aide à entendre où finit la phrase.');
  return h;
}

/* ================================================================ poems, objects, books */
const lastWord = (s) => /([\p{L}]+(?:’[\p{L}]+)?)[^\p{L}]*$/u.exec(s)[1].replace(/^[lL]’/, '');
function poeme({ level, v }, rng, B) {
  const D = nth(B.POEMES, v), pairs = [0, 2, 4].map((k) => [lastWord(D.l[k]), lastWord(D.l[k + 1])]), gaps = level === 1 ? [] : [1, 3, 5]; let h = '';
  const verse = (s, i) => { if (!gaps.includes(i)) return X.t(s, 22, { attrs: 'data-c3-verse="1"', style: 'line-height:34px' }); const w = lastWord(s), at = s.lastIndexOf(w); return X.row(X.t(s.slice(0, at).trim(), 22, { style: 'line-height:34px' }) + X.ans(w, { w: 150, h: 34, calc: 'vers:' + s }) + `<span class="fr-t" data-dk-box style="font-size:22px;line-height:34px">${esc(s.slice(at + w.length).trim())}</span>`, 5); };
  const poem = () => K.card(`<span class="fr-t" data-dk-box style="font-size:22px;line-height:30px;color:${T.teal}">${esc(D.t)}</span>` + D.l.map((s, i) => `<div style="display:flex${i % 2 && i < 5 ? ';margin-bottom:7px' : ''}">${verse(s, i)}</div>`).join(''), W, 'auto', '', 'padding:10px 20px;display:flex;flex-direction:column;box-sizing:border-box;');
  if (level === 1) {
    h += sec('Lis la poésie. Écoute les mots qui riment.', poem) + sec('Relie les mots qui riment.', () => { const o = X.S.mix(rng, 3); return X.col(pairs.map((p, i) => open(`${p[0]} – ${p[1]}`, `<div style="display:flex;justify-content:space-between;width:${W}px">${X.card(`${X.t(p[0], 21)}<span class="s1-dot" data-dk-box></span>`, 230, 48, 'justify-content:space-between;padding:0 12px 0 18px;')}${X.card(`<span class="s1-dot" data-dk-box></span>${X.t(pairs[o[i]][1], 21)}`, 230, 48, 'gap:18px;padding:0 12px;')}</div>`, 'rime:' + p[0])).join(''), 7); }) + sec('Dessine la poésie pour la retenir.', () => draw('mon dessin', 110));
  } else {
    const bank = rng.shuffle(pairs.map((p) => p[1])); X.readAloud('Poésie entière', D.l.join('\n'));
    if (level === 2) h += X.cream(bank.map((w) => `<span class="fr-t" data-dk-box data-fr-read="1" style="font-size:21px;line-height:26px">${esc(w)}</span>`).join(''), W, 44, 'justify-content:space-around;');
    h += sec(level === 2 ? 'Lis. Écris le mot qui manque : il rime.' : 'Récite de mémoire et écris les mots qui manquent.', poem);
    h += sec('Je dis ma poésie. Colorie une étoile quand c’est réussi.', () => X.col([['Je connais les vers.', 'J’articule.'], ['Je parle assez fort.', 'Je regarde la classe.']].map((r) => X.row(r.map((s) => X.row(`<span data-dk-box style="line-height:0">${star(36)}</span><span class="fr-t" data-dk-box style="font-size:18px;line-height:22px">${s}</span>`, 10, 'width:320px;')).join(''), 10)).join(''), 8));
    if (level === 2) h += sec('Dessine un vers.', () => draw('mon vers', 100)); else h += sec('Écris deux vers de plus, avec ou sans rime.', () => X.seyes(2, { i: 17 }));
  }
  X.note(`Poésie écrite pour cette fiche. Pour la dire : ${D.v.join(', ')}. Apprendre deux vers par jour ; un enfant dit un vers, le voisin dit le suivant.`);
  return h;
}
function neuf({ level, v }, rng, B) {
  const D = nth(B.NEUF, v), Q = B.NEUFQ; let h = '';
  const match = () => { const o = rng.shuffle([0, 1, 2]), at = X.positions(rng, 3, 3); return X.row(X.card(X.fig(I[D.w].p, 104), 130, 200, 'justify-content:center;') + X.col(o.map((k, i) => { const op = X.place(rng, Q[k], Q.filter((_, j) => j !== k), at[i]); return X.card(X.col(`${X.row(num(i) + X.t(D.s[k], 18), 6)}${X.pick(op.opts, op.right, { fs: 15, h: 30, pad: 8, gap: 5, calc: 'question:' + D.s[k] })}`, 4), 535, 'auto', 'padding:6px 9px;'); }).join(''), 6), 10); };
  if (level === 1) h += sec('Lis. À quelle question répond la phrase ? Entoure.', match) + sec('Et toi ? Dessine l’objet que tu veux présenter.', () => draw('mon objet', 150)) + sec('Prépare-toi. Coche quand tu sais le dire.', () => boxes(Q));
  else if (level === 2) h += sec('Quelles phrases parlent de l’objet ? Entoure.', () => X.row(X.card(X.fig(I[D.w].p, 104), 130, 194, 'justify-content:center;') + truth(rng, D.s.map((s) => [s, 1]).concat([[D.o, 0]]), { fs: 17, h: 44 }, 535), 10)) + sec('Ma fiche : j’écris des mots, pas des phrases.', () => X.col(Q.map((q) => X.row(`<span style="width:190px;display:flex">${X.t(q, 18)}</span>${X.seyes(1, { i: 13, w: 474, margin: 14 })}`, 10)).join(''), 7)) + sec('Dessine ton objet.', () => draw('mon objet', 90));
  else h += sec('Ma fiche : j’écris des mots, pas des phrases.', () => X.col(Q.concat(['Pourquoi je l’ai choisi ?']).map((q) => X.row(`<span style="width:230px;display:flex">${X.t(q, 18)}</span>${X.seyes(1, { i: 13, w: 434, margin: 14 })}`, 10)).join(''), 7)) + sec('Je présente. Mon voisin colorie une étoile quand c’est vrai.', () => X.col([['Il parle assez fort.', 'Il regarde la classe.'], ['Il montre son objet.', 'Il ne lit pas sa fiche.']].map((r) => X.row(r.map((s) => X.row(`<span data-dk-box style="line-height:0">${star(34)}</span><span class="fr-t" data-dk-box style="font-size:17px;line-height:21px">${s}</span>`, 10, 'width:320px;')).join(''), 10)).join(''), 7)) + sec('J’écoute les autres. J’écris une question à poser.', () => X.card(X.row(X.fig(I[D.w].p, 62) + X.t(D.s[0] + ' ' + D.s[1], 17), 12), W, 78, 'padding:0 14px;') + '<div style="height:7px"></div>' + X.seyes(1, { i: 14 }));
  X.note('Deux minutes suffisent. La fiche sert à se souvenir ; on ne la lit pas. Questions possibles : « Où l’as-tu trouvé ? », « À quoi ça sert ? », « Depuis quand l’as-tu ? »');
  return h;
}
function avis({ level, v }, rng, B) {
  const D = nth(B.AVIS, v), KD = ['ce que j’ai aimé', 'un conseil', 'une question']; let h = title(`${D.n} présente ${D.m}.`); X.readAloud(`${D.n} présente ${D.m} : à lire comme un exposé`, D.x);
  const ask = (n) => sec('Écoute l’exposé. Entoure la réponse.', () => quiz(rng, D.q.slice(0, n), { read: false, qs: 19, fs: 17, v }));
  if (level === 1) h += ask(2) + sec('Quelle remarque aide ton camarade ? Entoure.', () => truth(rng, [[D.a, 1], [D.c, 1], [D.w[0], 0], [D.w[1], 0]].map(([s, k]) => [`« ${s} »`, k]), { fs: 18, h: 46 })) + sec('Dessine ce que tu as aimé.', () => draw('ce que j’ai aimé', 110));
  else if (level === 2) h += ask(2) + sec('Quelle sorte de remarque est-ce ? Entoure.', () => X.col(rng.shuffle([[D.a, 0], [D.c, 1], [D.d, 2]]).map(([s, k], i) => X.card(X.col(`${X.row(num(i) + X.t(`« ${s} »`, 18), 8)}${X.pick(KD, k, { fs: 16, h: 32, gap: 8, read: false, calc: 'remarque:' + s })}`, 5), W, 'auto', 'padding:7px 14px;')).join(''), 7)) + sec('Continue : « J’ai bien aimé… »', () => X.seyes(1, { i: 15 }));
  else h += ask(1) + sec('Écris une remarque de chaque sorte à ton camarade.', () => X.col([['J’ai bien aimé', 'J’ai bien aimé…'], ['Je te conseille', 'Je te conseille…'], ['Ma question', 'Ma question :']].map(([, s]) => X.col(X.t(s, 20) + X.seyes(1, { i: 17 }), 4)).join(''), 8)) + sec('Dis tes remarques à voix haute et coche.', () => boxes(['Je regarde mon camarade.', 'Je parle gentiment.', 'Je suis précis.']));
  X.note(`Exemples : « ${D.a} » « ${D.c} » « ${D.d} » On parle de l’exposé, jamais de la personne ; on commence par ce qu’on a aimé.`);
  return h;
}
function bibli({ level, v }, rng, B) {
  const D = B.BIBLI; let h = '';
  const shelves = level === 1 ? 3 : 4, col = [T.teal, T.coral, T.ink, T.grid];
  h += X.cream(D.r.slice(0, shelves).map((s, i) => X.row(`<svg width="30" height="30" viewBox="0 0 30 30">${[0, 1, 2].map((k) => `<rect x="${2 + k * 9}" y="${3 + ((k + i) % 2) * 3}" width="7" height="${24 - ((k + i) % 2) * 3}" rx="1.5" fill="${col[i]}"/>`).join('')}</svg><span class="fr-t" data-dk-box data-fr-read="1" style="font-size:${shelves === 4 ? 16 : 18}px;line-height:22px">${s}</span>`, 8)).join(''), W, 50, 'justify-content:space-around;');
  const opts = D.r.slice(0, shelves), pool = (l) => l.filter((x) => x[1] < shelves);
  const bal = (list, n, salt) => { const by = opts.map((_, k) => list.filter((x) => x[1] === k).sort((a, b) => key(a + salt) - key(b + salt))), out = []; for (let i = 0; out.length < n && i < 40; i++) { const b = by[(i + v) % by.length], q = (v - 1) * 2, x = b[(q + Math.floor(q / b.length) + Math.floor(i / by.length)) % b.length]; if (!out.includes(x)) out.push(x); } return rng.shuffle(out); };
  const find = (list, n, salt, quote) => X.col(bal(pool(list), n, salt).map(([s, k], i) => X.card(X.col(`${X.row(num(i) + X.t(quote ? `« ${s} »` : s, 19), 8)}${X.pick(opts, k, { fs: 16, h: 32, gap: 8, read: false, calc: 'rayon:' + s })}`, 5), W, 'auto', 'padding:7px 14px;')).join(''), 7);
  if (level === 1) h += sec('Où est le livre ? Entoure le bon rayon.', () => find(D.e, 5, 'e')) + sec('Que fait un bon lecteur ? Entoure.', () => truth(rng, deal(D.g.filter((x) => x[1]), 1 + (v % 2), v, '', 2).concat(deal(D.g.filter((x) => !x[1]), 2 - (v % 2), v, '', 2)), { fs: 18, h: 44 }));
  else if (level === 2) h += sec('Lis le titre. Entoure le bon rayon.', () => find(D.t, 5, 't', true)) + sec('Mon livre d’aujourd’hui', () => X.col([['Titre :', 80], ['Rayon :', 80]].map(([s, w]) => start(s, w, 1, 14)).join(''), 7));
  else {
    h += sec('Où est le livre ? Entoure le bon rayon.', () => find(D.e, 2, 'e')) + sec('Range les auteurs de chaque ligne par ordre alphabétique : écris 1, 2, 3, 4.', () => X.col([0, 1].map((r) => { const q = deal(D.a, 4, v * 2 + r), o = q.slice().sort((a, b) => a.localeCompare(b, 'fr')); let m = rng.shuffle(q); for (let i = 0; i < 20 && m.every((x, j) => x === o[j]); i++) m = rng.shuffle(q); return X.row(m.map((n) => X.card(X.t(n, 19, { read: false }) + X.ans(String(o.indexOf(n) + 1), { w: 38, h: 38, calc: 'alphabet:' + q.join(','), keyText: `${n} ${o.indexOf(n) + 1}` }), 162, 56, 'justify-content:space-between;padding:0 10px;')).join(''), 9); }).join(''), 7));
    h += sec('Mon livre d’aujourd’hui', () => X.col([['Titre :', 80], ['Auteur :', 80], ['Je le choisis parce que', 235]].map(([s, w]) => start(s, w, 1, 14)).join(''), 7)); X.note('Dans beaucoup de bibliothèques, les albums et les romans sont rangés par nom d’auteur : on regarde la première lettre.');
  }
  X.note('Pour choisir : regarder la couverture, lire le titre et le dos du livre, lire une page. Trop de mots difficiles ? On le demande en lecture à deux.');
  return h;
}
function carnet({ level, v }, rng, B) {
  const D = nth(B.CARNET.f, v), F = (s) => `<span class="fr-t" data-dk-box style="font-size:17px;line-height:24px;color:${T.teal};width:96px">${s}</span>`; let h = '';
  const stars = (n, s = 26) => X.row(Array.from({ length: 5 }, (_, i) => `<span data-dk-box style="line-height:0">${star(s).replace('fill="#FFFFFF"', `fill="${i < n ? T.coral : '#FFFFFF'}"`)}</span>`).join(''), 5);
  const card = () => K.card([['Date', X.t(`le ${D.d}`, 20)], ['Titre', X.t(D.t, 20)], ['Qui ?', X.t(D.p, 20)], ['Mon avis', stars(D.e) + X.t(D.a, 18)]].map(([a, b]) => X.row(F(a) + b, 10)).join(''), W, 'auto', '', 'padding:10px 16px;display:flex;flex-direction:column;gap:5px;box-sizing:border-box;', 'l2-card l2-cream');
  const mine = (i) => X.col([['Date :', 100], ['Titre :', 100], ['Auteur :', 100]].map(([s, w]) => start(s, w, 1, i)).join(''), 6);
  if (level === 3) h += sec(`Lis la fiche de ${D.n}. Puis fais la tienne.`, card);
  else h += sec(`Lis la fiche de ${D.n}. Entoure la réponse.`, () => card() + '<div style="height:7px"></div>' + quiz(rng, level === 1 ? D.q.slice(0, 1) : D.q.slice(1, 2), { qs: 18, fs: 17, v, gap: 6 }));
  const words = () => X.cream(deal(B.CARNET.m, 4, v).map((s) => `<span class="fr-t" data-dk-box data-fr-read="1" style="font-size:16px;line-height:20px">${esc(s)}</span>`).join(''), W, 38, 'justify-content:space-around;');
  if (level === 1) h += sec('Ma fiche', () => mine(13)) + sec('Colorie tes étoiles, puis dessine un passage.', () => stars(0, 34) + '<div style="height:6px"></div>' + draw('mon passage préféré', 88));
  else if (level === 2) h += sec('Ma fiche', () => mine(12)) + sec('Colorie tes étoiles. Termine : « J’ai aimé parce que… »', () => X.col(stars(0, 32) + words() + X.seyes(1, { i: 13 }), 7));
  else h += sec('Ma fiche', () => mine(12)) + sec('Que se passe-t-il ? Écris une phrase, sans raconter la fin.', () => X.seyes(1, { i: 13 })) + sec('Donne ton avis : « J’ai aimé (ou pas) parce que… »', () => X.seyes(2, { i: 12 }));
  X.note('La date s’écrit : « le 12 mai ». Devant une voyelle : « parce qu’il y a… ». Tous les avis sont permis, avec une raison. Garder les fiches ensemble : c’est le carnet de lecteur de l’année.');
  return h;
}

const PAGES = {
  'G1-679': { fn: regles, sign: true, short: 'nos règles pour parler et écouter', aim: 'L’enfant connaît les règles de l’échange : lever la main, écouter, attendre son tour, donner son avis avec une raison.', hint: { 1: 'Jouer chaque règle avec un geste avant de prendre la feuille.', 2: 'Demander à chaque fois : que pourrait faire cet enfant ?', 3: 'Faire répéter la bonne phrase avec le ton.' }, min: 1 },
  'G1-685': { fn: lmp, sign: true, short: 'une lettre, un mot, une phrase', aim: 'L’enfant distingue une lettre, un mot et une phrase, et compte les mots écrits.', hint: { 1: 'Écrire le prénom d’un enfant : un mot, plusieurs lettres.', 2: 'Montrer les espaces avec le doigt : un mot entre deux espaces.', 3: 'Faire sauter un enfant à chaque mot de la phrase.' } },
  'G1-687': { fn: ecoute, sign: true, short: 'j’écoute une histoire', aim: 'L’enfant écoute une histoire entière, retient l’essentiel et explique pourquoi les choses arrivent.', hint: { 1: 'Faire raconter l’histoire avec les images entourées.', 2: 'Relire le passage quand les réponses diffèrent.', 3: 'Demander : comment le sais-tu ?' }, min: 1 },
  'G1-730': { fn: espaces, sign: true, short: 'un espace entre les mots', mute: true, aim: 'L’enfant sépare les mots d’une phrase et l’écrit avec ses espaces.', hint: { 1: 'Dire la phrase en posant un jeton par mot.', 2: 'Lire à voix haute : entend-on un mot entier ?', 3: 'Montrer l’apostrophe : elle sépare déjà les deux mots, sans espace.' } },
  'G2-638': { fn: types, short: 'point, point d’interrogation, point d’exclamation', mute: true, aim: 'L’enfant reconnaît une phrase qui raconte, qui demande ou qui s’exclame, et choisit le signe de la fin.', hint: { 1: 'Dire chaque phrase avec le ton, puis choisir.', 2: 'Lire la phrase jusqu’au bout avant d’écrire le signe.', 3: 'Dire l’ordre, puis la même demande avec « s’il te plaît ».' } },
  'G1-734': { fn: contes, sign: true, short: 'les personnages : le rusé, le peureux, le courageux', aim: 'L’enfant décrit un personnage de conte par son caractère et trouve ce qui le montre.', hint: { 1: 'Mimer chaque caractère avant de relier.', 2: 'Demander : que fait-il ? que dit-il ?', 3: 'Chercher d’autres personnages rusés dans les livres de la classe.' }, min: 1 },
  'G1-887': { fn: indices, short: 'lire entre les lignes', mute: true, aim: 'L’enfant devine ce que le texte ne dit pas, à l’aide de mots qui servent d’indices.', hint: { 1: 'Dire : je suis détective, je cherche des indices.', 2: 'Faire souligner avant d’entourer.', 3: 'Relire le texte entier avec la réponse trouvée : tout va-t-il ensemble ?' }, min: 2 },
  'G1-739': { fn: dixlignes, short: 'je lis dix lignes et je prouve ma réponse', mute: true, aim: 'L’enfant lit seul une courte histoire et retourne au texte pour prouver sa réponse.', hint: { 1: 'Lire une ligne chacun, puis tout relire seul.', 2: 'Poser la règle sous la ligne qui répond.', 3: 'Lire d’abord les questions, puis l’histoire.' }, min: 1 },
  'G1-747': { fn: inconnu, short: 'un mot que je ne connais pas', mute: true, aim: 'L’enfant déchiffre un mot nouveau et trouve son sens grâce à la phrase.', hint: { 1: 'Découper au crayon, lire chaque syllabe, puis tout le mot.', 2: 'Lire la phrase en remplaçant le mot par chaque sens.', 3: 'Employer un des mots dans la journée.' } },
  'G1-886': { fn: liens, short: 'cette histoire me fait penser à…', mute: true, aim: 'L’enfant relie une histoire à sa vie, à un livre ou à un film, et le dit avec une phrase.', hint: { 1: 'Donner d’abord un lien à soi : « Moi aussi… »', 2: 'Demander ce qui est pareil dans les deux.', 3: 'Garder les titres cités : ils feront une liste de lectures.' }, min: 1 },
  'G2-651': { fn: categories, short: 'je range les mots', mute: true, aim: 'L’enfant range des mots par groupes, nomme le groupe et explique son choix.', hint: { 1: 'Faire dire les trois mots qui vont ensemble avant l’intrus.', 2: 'Le nom du groupe est plus large que chaque mot.', 3: 'Accepter un autre tri s’il est bien expliqué.' } },
  'G2-652': { fn: deuxsens, short: 'un mot, deux sens', mute: true, aim: 'L’enfant découvre qu’un même mot peut avoir deux sens et que la phrase dit lequel.', hint: { 1: 'Lire toute la phrase avant de choisir l’image.', 2: 'Chercher ensemble d’autres mots : règle, pièce, avocat.', 3: 'Fabriquer un petit livre des mots à deux sens.' } },
  'G1-786': { fn: fluence, short: 'trois lectures du même texte', aim: 'L’enfant relit le même texte pour lire plus juste, plus vite et avec le ton.', hint: { 1: 'Lire d’abord le texte à la classe, le doigt sous les mots.', 2: 'Arrêter le chronomètre sans rien dire ; féliciter pour la justesse d’abord.', 3: 'Lire la troisième fois à quelqu’un : un camarade, la famille.' } },
  'G1-708': { fn: image, short: 'j’écris une phrase pour l’image', aim: 'L’enfant dit, puis écrit une phrase complète pour une image.', hint: { 1: 'Dire la phrase entière avant d’écrire.', 2: 'Compter les mots de la phrase sur les doigts.', 3: 'Relier deux idées avec « et », « mais » ou « parce que ».' } },
  'G1-740': { fn: moi, short: 'j’écris sur moi', aim: 'L’enfant écrit quelques phrases sur lui-même avec des débuts de phrases connus.', hint: { 1: 'Faire dire les phrases à deux avant d’écrire.', 2: 'Tenir au tableau une liste des mots demandés.', 3: 'Relire le texte modèle : qu’apprend-on ? dans quel ordre ?' }, min: 2 },
  'G1-741': { fn: liste, short: 'une liste, un petit mot', aim: 'L’enfant écrit une liste et un petit mot pour quelqu’un, avec un vrai but.', hint: { 1: 'Montrer une vraie liste de courses.', 2: 'Chercher : qui écrit ? à qui ? pour dire quoi ?', 3: 'Donner le mot à la personne : c’est le meilleur des buts.' } },
  'G1-750': { fn: trois, short: 'mon histoire en trois images', aim: 'L’enfant invente une histoire avec un début, un milieu et une fin.', hint: { 1: 'Raconter avec les doigts : un, deux, trois.', 2: 'Dessiner vite, puis dire la phrase avant de l’écrire.', 3: 'Demander : quel est le problème ? comment finit-il ?' } },
  'G1-742': { fn: relire, short: 'je relis, je corrige, j’améliore', aim: 'L’enfant relit un texte pour ajouter les majuscules et les points, puis pour l’améliorer.', hint: { 1: 'Suivre avec le crayon du premier mot au dernier.', 2: 'Lire à voix haute : où la voix descend-elle ?', 3: 'Une seule amélioration par relecture suffit.' } },
  'G1-692': { fn: poeme, short: 'je récite une poésie', aim: 'L’enfant apprend une poésie par cœur et la dit avec le ton.', hint: { 1: 'Dire la poésie en marchant, un vers par pas.', 2: 'Cacher un mot de plus à chaque lecture.', 3: 'Faire réciter à deux, vers après vers.' }, min: 2 },
  'G1-737': { fn: neuf, short: '« Quoi de neuf ? » : je présente un objet', aim: 'L’enfant prépare et fait une courte présentation, puis répond aux questions.', hint: { 1: 'Présenter soi-même un objet en trois phrases.', 2: 'Écrire deux ou trois mots par question, pas plus.', 3: 'Un gardien du temps et un donneur de parole dans la classe.' }, min: 2 },
  'G2-731': { fn: avis, sign: true, short: 'j’écoute et je donne mon avis', aim: 'L’enfant écoute un exposé et fait une remarque utile et gentille.', hint: { 1: 'Faire dire la remarque blessante autrement.', 2: 'Commencer toujours par ce qu’on a aimé.', 3: 'Donner les remarques après un vrai exposé de la classe.' }, min: 1 },
  'G2-663': { fn: bibli, short: 'à la bibliothèque, je choisis mon livre', aim: 'L’enfant connaît les rayons de la bibliothèque et choisit un livre selon ce qu’il cherche.', hint: { 1: 'Faire la page dans la bibliothèque, devant les rayons.', 2: 'Comparer la page avec les vrais rayons : ils ont parfois d’autres noms.', 3: 'Chercher un livre à deux avec le nom de l’auteur.' } },
  'G2-665': { fn: carnet, short: 'mon carnet de lecteur', aim: 'L’enfant garde une trace de ses lectures et donne un avis avec une raison.', hint: { 1: 'Remplir une première fiche ensemble au tableau.', 2: 'Lire deux avis différents sur le même livre.', 3: 'Relire son carnet à la fin de la période.' }, min: 1 },
};
/** the page of type `id` with the bank B: what a native entry's build returns */
function buildPage(id, B, { difficulty }, ctx) {
  const M = PAGES[id], v = Number(ctx.seedVariant || ctx.variant || 1); X.start(difficulty, ctx.rng, { variant: v, mute: M.mute, sign: M.sign });
  const inner = M.fn({ level: difficulty, v }, ctx.rng, B), pg = X.page(), keys = pg.keys.map((k) => k.slice()), words = [...new Set(pg.printed)], read = pg.read.map((r) => r.text);
  const extraPages = X.teacher(M.short, M.aim, M.hint[difficulty]);
  return { bodyHtml: X.root('n' + id.toLowerCase().replace('-', ''), inner, 9, /data-dk-draw|flex:1 1 auto/.test(inner) ? 722 : 0), extraPages, meta: { mode: 'fr-' + id, level: difficulty, variant: v, keys, read, words } };
}
module.exports = { PAGES, buildPage, verify: X.verifyAll, levelSetWords: (m) => m.keys.map((k) => k[1]).concat(m.read, m.words) };
