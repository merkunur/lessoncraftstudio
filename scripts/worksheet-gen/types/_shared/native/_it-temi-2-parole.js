/**
 * _it-temi-2-parole.js: names of the children and the layouts that only batch it-temi-2 needs: a picture with two thumbs (pollici), a thing
 * with signs beside it (segni), cards to cut out for a place with a shadow or a word (incolla), a sheet of choices that takes scenes and
 * words (scelte), cards for a game (memoria), rows with two right choices (righe). They print the same attributes as the layouts of the kit,
 * so that the gate reads them in the same way.
 */
'use strict';
const Q = require('./_it-temi-2-kit.js');
const { K, ART, V, T, vrij, cell, num, optCell, pic, fig, wOf, pOf, cap, liste, again, noOf, ring, scissors, spots, drawBox, svgBox } = Q;
/** the cast: figures 2, 3, 4 and 6 are girls */
const NOME = ['Luca', 'Andrea', 'Sofia', 'Amina', 'Giulia', 'Omar', 'Ioana', 'Samuel'];
const lei = (n) => [2, 3, 4, 6].includes(Number(n)), un = (n) => (lei(n) ? 'una bambina' : 'un bambino'), il = (n) => (lei(n) ? 'la bambina' : 'il bambino'), o = (n) => (lei(n) ? 'a' : 'o');
const per = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const CIFRE = ['zero', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei'];
const col = (s, gap) => `<div style="display:flex;flex-direction:column;gap:${gap}px;width:${V}px;flex-shrink:0">${s}</div>`;
const nome = (p) => (/^!?i:([\w-]+)/.exec(p) || [])[1], scena = (p) => !!ART.SC[nome(p)] || K.isScene(p);
/** a word in capitals under a picture: the insegnante reads it, the child sees that it is a word */
const parola = (w, fs = 24, m = 4) => `<div data-svk-col="1" data-itt-parola="${w}" style="font-family:'Nunito',sans-serif;font-weight:800;font-size:${fs}px;line-height:${Math.round(fs * 1.2)}px;letter-spacing:.5px;color:${T.ink};text-align:center;white-space:nowrap;margin-top:${m}px">${w}</div>`;
/** rows [{ p: [name, picture], ok, say, k? }]: a picture and two thumbs */
const pollici = (rows, { h = 690, fisso = false, pw = 310 } = {}) => vrij((env) => {
  const L = fisso ? rows : K.makeRng(env.tag + 'po' + noOf(env)).shuffle(rows), n = L.length, gap = 12, rh = Math.floor((h - (n - 1) * gap) / n), dw = Math.floor((V - 74 - pw) / 2);
  return { rows: n, html: col(L.map((r, i) => `<div class="vk-row" data-vk-row="${i + env.first}" data-vk-need="1" style="display:flex;align-items:center;gap:10px;width:${V}px;height:${rh}px">${num(i + 1 + env.first)}${cell(fig(pOf(r.p), scena(pOf(r.p)) ? pw - 12 : Math.min(pw, rh) - 12, rh - 12), `width:${pw}px;height:${rh}px;padding:4px`, 'data-vk-look="1"')}${K.DUIMEN.map(([w, fn], j) => optCell(fn(Math.min(108, rh - 24)), j, { w, right: (r.ok ? 0 : 1) === j }, `width:${dw}px;height:${Math.min(rh, 190)}px;padding:4px;flex-shrink:0`)).join('')}</div>`).join(''), gap),
    say: L.map((r) => r.say), key: L.map((r) => `${r.ok ? 'pollice in su' : 'pollice in giù'}${r.k ? ` (${r.k})` : ''}`), words: L.map((r) => wOf(r.p) + (r.ok ? 1 : 0)), namen: cap(liste(L.map((r) => wOf(r.p)))) + '.' };
});
/** rows [{ p, r: number of the right sign, say, key? }], signs [[name, picture], …]; the child colours the ring under a sign */
const segni = (rows, signs, { h = 690, pw = signs.length > 2 ? 220 : 260, fisso = false } = {}) => vrij((env) => {
  const L = fisso ? rows : K.makeRng(env.tag + 'sg' + noOf(env)).shuffle(rows), n = L.length, gap = 10, rh = Math.floor((h - (n - 1) * gap) / n), lato = rh < 130, ps = Math.min(lato ? 62 : 86, rh - (lato ? 22 : 70));
  return { rows: n, html: col(L.map((r, i) => `<div class="vk-row" data-vk-row="${i + env.first}" data-vk-need="1" style="display:flex;align-items:center;gap:10px;width:${V}px;height:${rh}px">${num(i + 1 + env.first)}${cell(r.html ? r.html(pw - 12, rh - 12) : fig(pOf(r.p), scena(pOf(r.p)) ? pw - 12 : Math.min(pw, rh) - 12, rh - 12), `width:${pw}px;height:${rh}px;padding:4px;flex-shrink:0`, 'data-vk-look="1"')}${signs.map((s, j) => optCell(`<div style="display:flex;flex-direction:${lato ? 'row' : 'column'};align-items:center;gap:${lato ? 12 : 8}px">${pic(pOf(s), ps, ps, again)}${ring(lato ? 36 : 42)}</div>`, j, { w: wOf(s), right: r.r === j }, `flex:1 1 0;height:${rh}px;padding:4px`)).join('')}</div>`).join(''), gap),
    say: L.map((r) => r.say), key: L.map((r) => r.key || wOf(signs[r.r])), words: L.map((r) => wOf(r.p) + r.r), namen: rows[0].html ? '' : cap(liste(L.map((r) => wOf(r.p)))) + '.' };
});
/** a sheet of choices, several of them right: items [[name, picture, WORD?], right]; scenes fill their box; k = the rows of the page */
const scelte = (items, { cols = 2, h = 690, say = '', px = 300, parole = false, aperto = false } = {}) => vrij((env) => {
  const L = K.makeRng(env.tag + 'sc' + noOf(env)).shuffle(items), r = Math.ceil(L.length / cols), gap = 14, nr = env.nr1 || env.first, V2 = nr ? V - 42 : V, w = Math.floor((V2 - (cols - 1) * gap) / cols), hh = Math.floor((h - (r - 1) * gap) / r), ph = hh - 14 - (parole ? 34 : 0), sc = (q) => scena(pOf(q)), need = L.filter((q) => q[1]).length; void aperto;
  return { rows: 1, html: `${nr ? `<div style="display:flex;align-items:center;gap:8px;width:${V}px;height:${h}px;flex-shrink:0">${num(1 + env.first)}` : ''}<div data-vk-row="${env.first}" data-vk-need="${need}" data-itt-scegli="${need}" style="display:flex;flex-wrap:wrap;justify-content:center;gap:${gap}px;width:${V2}px;flex-shrink:0">${L.map(([q, ok], j) => optCell(`<div style="display:flex;flex-direction:column;align-items:center">${fig(pOf(q), sc(q) ? w - 14 : Math.min(px, w - 14, ph), sc(q) ? ph : Math.min(px, w - 14, ph))}${parole ? parola(q[2], 23) : ''}</div>`, j, { w: wOf(q), right: !!ok }, `width:${w}px;height:${hh}px;padding:5px;flex-shrink:0`)).join('')}</div>${nr ? '</div>' : ''}`, say: say ? [say] : [], key: [liste(L.filter((q) => q[1]).map((q) => wOf(q[0])))], words: L.map((q) => wOf(q[0])), namen: cap(liste(L.map((q) => wOf(q[0])))) + '.' };
});
/** rows with a picture in front and k choices, need of them right: [{ lead, opts: [[item, right], …], say }] */
const righe = (rows, { h = 690, lw = rows[0].lead ? 190 : -10, px = 150 } = {}) => vrij((env) => {
  const n = rows.length, gap = 12, rh = Math.floor((h - (n - 1) * gap) / n), k = rows[0].opts.length, w = Math.floor((V - 44 - lw - 10 * (k + 1)) / k), rng = K.makeRng(env.tag + 'ri' + noOf(env)), L = rows.map((r) => ({ ...r, opts: rng.shuffle(r.opts) }));
  return { rows: n, html: col(L.map((r, i) => `<div class="vk-row" data-vk-row="${i + env.first}" data-vk-need="${r.opts.filter((q) => q[1]).length}" style="display:flex;align-items:center;gap:10px;width:${V}px;height:${rh}px">${num(i + 1 + env.first)}${r.lead ? cell(fig(pOf(r.lead), scena(pOf(r.lead)) ? lw - 12 : Math.min(lw, rh) - 14, scena(pOf(r.lead)) ? rh - 12 : Math.min(lw, rh) - 14), `width:${lw}px;height:${rh}px;padding:4px;flex-shrink:0;background:${Q.DOMANDA};border-color:${Q.DOMANDA}`, 'data-vk-look="1" data-itt-domanda="1"') : ''}${r.opts.map(([q, ok], j) => optCell(fig(pOf(q), Math.min(px, w - 12), Math.min(px, rh - 12), again), j, { w: wOf(q), right: !!ok }, `width:${w}px;height:${rh}px;padding:4px;flex-shrink:0`)).join('')}</div>`).join(''), gap),
    say: L.map((r) => r.say), key: L.map((r) => liste(r.opts.filter((q) => q[1]).map((q) => wOf(q[0])))), words: L.map((r) => (r.lead ? wOf(r.lead) : '') + r.opts.map((q) => wOf(q[0])).join('')), namen: '' };
});
/**
 * incolla: at the left places with a shadow (or a word, or an empty place), at the right the cards to cut out. seq [{ w, p, ombra?: true, parola?: 'APE' }];
 * vuoti: so many empty places at the end for drawings of the child's own
 */
const incolla = (seq, { h = 690, vuoti = 0, cols = 1, scritte = false } = {}) => vrij((env) => {
  const n = seq.length, v = noOf(env), gap = 10, tot = n + vuoti, rows = Math.ceil(tot / cols), left = cols === 1 ? 330 : 452, lw = Math.floor((left - (cols - 1) * gap) / cols), lh = Math.floor((h - (rows - 1) * gap) / rows), ph = lh - (scritte ? 40 : 0), rw = V - left - 44, ch = Math.floor((h - (n - 1) * gap) / n), side = Math.min(lw - 8, ph - 8, rw, ch), shown = K.chain(env.tag + '|inc' + n, n === 3 ? [[1, 2, 0], [2, 0, 1], [0, 2, 1], [1, 0, 2], [2, 1, 0]] : K.SV.deranged(n), v).map((i) => ({ ...seq[i], n: i + 1 }));
  const posto = (x, i) => `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;width:${lw}px;height:${lh}px;border:3px solid ${T.tealSoft};border-radius:14px;box-sizing:border-box;background:#fff">${x ? `<div data-dk-box data-itt-slot="${i + 1}" style="width:${side}px;height:${side}px;display:flex;align-items:center;justify-content:center;${x.ombra ? '' : `border:2px dotted ${T.inkSoft};border-radius:6px;box-sizing:border-box;`}">${x.ombra ? fig('!' + x.p, side - 14, side - 14) : ''}</div>${scritte ? parola(x.parola, 22, 2) : ''}` : `<div class="vk-draw" data-dk-box data-vk-draw="1" style="width:${lw - 16}px;height:${ph - 10}px;border:none"></div>${scritte ? `<div data-dk-box style="width:${lw - 40}px;height:24px;border-bottom:2.5px solid ${T.inkSoft}"></div>` : ''}`}</div>`;
  const card = (c) => `<div class="vk-cell vk-white" data-dk-box data-itt-card="${c.w}" data-itt-n="${c.n}" style="width:${side}px;height:${side}px;flex-shrink:0;border:2.5px dashed ${T.inkSoft};border-radius:4px;padding:3px;box-sizing:border-box">${fig(c.p, side - 16, side - 16)}</div>`;
  return { rows: 1, html: `<div data-itt-incolla="${n}" style="display:flex;width:${V}px;height:${h}px;flex-shrink:0"><div style="display:flex;flex-wrap:wrap;gap:${gap}px;width:${left}px;align-content:flex-start">${per(tot, (i) => posto(i < n ? seq[i] : null, i)).join('')}</div><div style="width:44px;display:flex;flex-direction:column;align-items:center;flex-shrink:0">${scissors(32)}<div style="flex:1 1 auto;border-left:3px dashed ${T.inkSoft}"></div></div><div style="display:flex;flex-direction:column;justify-content:space-between;align-items:center;width:${rw}px;height:${h}px">${shown.map(card).join('')}</div></div>`,
    say: [], key: [seq.map((x) => (x.parola ? `${x.w} sopra ${x.parola}` : `${x.w} sulla sua ombra`)).join(' · ')], words: shown.map((c) => c.w), namen: `Le figure da ritagliare: ${liste(shown.map((c) => c.w))}.` };
});
/** cards for a game: every picture twice, all to cut out */
const memoria = (keys, { h = 690, cols = 2 } = {}) => vrij((env) => {
  const L = K.makeRng(env.tag + 'me' + noOf(env)).shuffle(keys.concat(keys)), gap = 10, r = Math.ceil(L.length / cols), w = Math.floor((V - (cols - 1) * gap) / cols), hh = Math.floor((h - (r - 1) * gap) / r);
  return { rows: 1, html: `<div data-itt-memoria="${keys.length}" style="display:flex;flex-wrap:wrap;gap:${gap}px;width:${V}px;flex-shrink:0">${L.map((q) => `<div class="vk-cell vk-white" data-dk-box data-itt-card="${wOf(q)}" data-itt-n="0" style="width:${w}px;height:${hh}px;flex-shrink:0;border:2.5px dashed ${T.inkSoft};border-radius:4px;padding:4px;box-sizing:border-box">${fig(pOf(q), Math.min(w, hh) - 18, Math.min(w, hh) - 18, again)}</div>`).join('')}</div>`, say: [], key: [`due carte per ogni figura: ${liste(keys.map(wOf))}`], words: L.map(wOf), namen: cap(liste(keys.map(wOf))) + '.' };
});
/** one drawing of its own that fills the page: svg text, key, words */
const disegno = (inner, vb, { h = 690, at = '', key = [], say = [], words = [], namen = '', rows = 0, open = false } = {}) => vrij((env) => { const k = typeof inner === 'function' ? inner(env) : inner; return { rows, html: `<div ${at} data-dk-box style="display:flex;align-items:center;justify-content:center;width:${V}px;height:${h}px;box-sizing:border-box;border:3px solid ${T.tealSoft};border-radius:16px;background:#fff;overflow:hidden;flex-shrink:0">${svgBox(V - 10, h - 10, vb, k)}</div>`, say, key, words, namen, open }; });
void drawBox; void spots;
module.exports = { NOME, lei, un, il, o, per, CIFRE, parola, pollici, segni, scelte, righe, incolla, memoria, disegno };
