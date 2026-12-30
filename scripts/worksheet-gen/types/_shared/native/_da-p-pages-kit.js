/**
 * _da-p-pages-kit.js: the kit of the Danish pages of batch da-p-pages (børnehaven, 3 to 5 years; Daily Teaching System, 2026-12-30).
 * The rows, tables and lines are those of _da-world-k-kit.js; here stand the layouts for the youngest: count and colour as many rings,
 * cut out and put in order, follow a way, go on with a pattern, choose what one likes, vote, draw. One act a page, few and big
 * pictures, nothing to read and nothing to write. The page for the adult begins with the play that comes before the paper.
 * What the gate reads (qa/verify-da-p-pages.js): data-vk-row / -need / -right (rings), data-dpp-count / -of (as many rings),
 * data-dpp-slot / -card / -n (order), data-dpp-want (the colour of an empty place), data-dpp-vej (a way to follow), data-dpp-open (own choice).
 */
'use strict';
const K = require('./_da-world-k-kit.js'), ART = require('./_da-p-pages-art.js');
const { SV, NK, T, W, V, NB, ty, brk, esc, cell, num, optCell, pic, isScene, wOf, pOf, cap, liste, spots, chain, vrij, svgBox, makeRng } = K;

const again = K.again, noOf = (env) => SV.noOf(env.ctx), H = 690;

const ring = (px = 44, fill = '#fff', at = '') => `<span class="dpp-ring" data-dk-box${at ? ' ' + at : ''} style="display:inline-block;box-sizing:border-box;width:${px}px;height:${px}px;border-radius:50%;border:3px solid ${T.ink};background:${fill};flex-shrink:0"></span>`;
const rings = (n, px, gap = 14) => `<div style="display:flex;gap:${gap}px;justify-content:center;align-items:center;flex-wrap:wrap">${Array.from({ length: n }, () => ring(px)).join('')}</div>`;
const arrow = (w = 40, col = T.coral) => svgBox(w, w * 0.7, '0 0 48 34', `<path d="M3,17 L43,17 M31,5 L44,17 L31,29" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`);
const scissors = (px) => svgBox(px, px, '0 0 100 100', '<g fill="none" stroke="#3A3530" stroke-width="5" stroke-linecap="round"><path d="M34,66 L84,10 M66,66 L16,10"/><ellipse cx="24" cy="80" rx="14" ry="13" stroke="#F2784B"/><ellipse cx="76" cy="80" rx="14" ry="13" stroke="#F2784B"/></g>');
const pips = (n, px = 12) => `<span style="display:flex;gap:4px">${Array.from({ length: n }, () => `<span style="display:block;width:${px}px;height:${px}px;border-radius:50%;background:${T.teal}"></span>`).join('')}</span>`;
const col = (s, gap = 12, ex = '') => `<div style="display:flex;flex-direction:column;gap:${gap}px;width:${V}px;flex-shrink:0${ex}">${s}</div>`;
const line = (h, s, gap = 10, ex = '') => `<div style="display:flex;align-items:center;justify-content:center;gap:${gap}px;width:${V}px;height:${h}px;flex-shrink:0${ex}">${s}</div>`;
const drawBox = (w, h, inner = '', ex = '') => `<div class="vk-draw" data-dk-box data-vk-draw="1" style="position:relative;width:${w}px;height:${h}px;flex-shrink:0;overflow:hidden${ex}">${inner}</div>`;

/** to: one right picture in each row; bank [{ say, r, x: [wrong], lead?, key? }], the rows of this page in another order on every copy */
/** an either-or question stands in two forms, say (the right thing first) and vend (the right thing last): copies 1, 3 and 5 turn rows 1 and 3, copies 2 and 4 turn row 2 */
const vendt = (bank, f) => (env) => { const r = f(env), v = noOf(env); return bank.some((b) => b.vend) ? { ...r, say: r.say.map((s, i) => { const q = bank.find((b) => b.vend && s.includes(b.say)); return q && (v % 2 ? i % 2 === 0 : i % 2 === 1) ? s.replace(q.say, q.vend) : s; }) } : r; };
const to = (bank, { k = 2, h = H, picMax, leadW, free = false, namen = true, dubbel = 1 } = {}) => vendt(bank, K.kies({ n: bank.length, k, bank, h, picMax: picMax || Math.min(210, Math.floor(h / bank.length) - 24), leadW: leadW || (bank[0].lead ? (k === 2 ? 210 : 170) : 78), free, namen, dubbel }));
/** lines between pairs; every copy in another order */
const par = (paren, { h = H, picMax = 150, noem = true } = {}) => (env) => { const r = K.lijn({ n: paren.length, paren, h, picMax, vast: true, noem })(env), shown = String(r.words[r.words.length - 1]).split('').map(Number);
  return { ...r, key: r.key.map((s, i) => { const [a, b] = [r.words[i], s.slice(String(r.words[i]).length + 2)]; return a === b ? `${a} hører til nummer ${shown.indexOf(i) + 1} til højre` : s; }) }; };   // both sides carry the same word: the key says where the other one lies
/** taet: a row of things with rings under it; the child colours as many rings as there are things. rows [{ w, n, p } | { w, n, html(w, h) }] */
const taet = (rows, { of = 5, h = H, max = 150, say = true, ringPx = 44, side = false } = {}) => vrij((env) => {
  const seen = new Set(), n = rows.length, gap = 14, rh = Math.floor((h - (n - 1) * gap) / n), rw = side ? of * ringPx + (of - 1) * 14 + 20 : 0, ih = side ? rh - 20 : rh - ringPx - 38, w = V - 60 - rw;
  const one = (r) => (r.html ? r.html(w, ih) : (() => { const px = Math.min(max, ih, Math.floor((w - (r.n - 1) * 10) / r.n)); return Array.from({ length: r.n }, (_, i) => pic(pOf(r.p), isScene(pOf(r.p)) ? px * 1.3 : px, px, i || seen.has(r.p) || !seen.add(r.p) ? again : '')).join(''); })());
  return { rows: n, html: col(rows.map((r, i) => `<div style="display:flex;align-items:center;gap:8px;width:${V}px;height:${rh}px">${n > 1 || env.first ? num(i + 1 + env.first) : ''}${cell(`<div style="display:flex;align-items:center;justify-content:center;gap:10px;width:${side ? w + 'px' : '100%'};height:${ih}px">${one(r)}</div>${side ? `<div style="width:${rw - 12}px;flex-shrink:0">${rings(r.of || of, ringPx)}</div>` : rings(r.of || of, ringPx)}`, `flex:1 1 0;height:${rh}px;flex-direction:${side ? 'row' : 'column'};gap:8px;justify-content:center;padding:8px`, `data-dpp-count="${r.n}" data-dpp-of="${r.of || of}" data-vk-look="1"`)}</div>`).join(''), gap),
    say: say ? rows.map((r) => r.say || cap(r.w) + '.') : [], key: rows.map((r) => r.key || `${r.n} (${r.n === 1 && r.w1 ? r.w1 : r.w})`), words: rows.map((r) => r.w + r.n) };
});
/** kort: cut out and put in order. seq [{ w, p }] in the right order; the cards lie in another order on every copy; `ekstra`: cards that do not belong */
const kort = (seq, { h = H, ekstra = [], open = false, given = 0, say = '' } = {}) => vrij((env) => {
  const n = seq.length, all = seq.map((x, i) => ({ ...x, n: i + 1 })), cards0 = all.slice(given).concat(ekstra.map((x) => ({ ...x, n: 0 }))), m = cards0.length, v = noOf(env);
  const orders = SV.deranged(m).filter((a) => m < 3 || (a.some((x, i) => i && x > a[i - 1]) && a.join() !== a.slice().sort((p, q) => q - p).join())), shown = open ? makeRng(env.tag + v).shuffle(cards0) : chain(env.tag + '|kort' + m, orders.length ? orders : SV.deranged(m), v).map((i) => cards0[i]);
  const rows = Math.max(n, m), gap = 10, cw = 296, mid = V - 2 * cw, ch = Math.floor((h - (rows - 1) * gap) / rows), C = (s) => `<div style="display:flex;flex-direction:column;gap:${gap}px;width:${cw}px;height:${h}px;flex-shrink:0">${s}</div>`;
  const slot = (i) => (i < given ? cell(pic(seq[i].p, cw - 60, ch - 14), `position:relative;width:${cw}px;height:${ch}px;padding:4px`, 'data-vk-look="1"').replace(/<\/div>$/, `<div style="position:absolute;left:8px;top:8px">${pips(i + 1, 12)}</div></div>`) : drawBox(cw, ch, `<div style="position:absolute;left:10px;top:10px">${pips(i + 1, 14)}</div>`).replace('data-vk-draw="1"', `data-dpp-slot="${i + 1}"`));
  const card = (c) => `<div class="vk-cell vk-white" data-dk-box data-dpp-card="${esc(c.w)}" data-dpp-n="${open ? 0 : c.n}" style="width:${cw}px;height:${ch}px;flex-shrink:0;border:2.5px dashed ${T.inkSoft};border-radius:4px;padding:4px">${pic(c.p, cw - 16, ch - 14)}</div>`;
  return { rows: 1, html: `<div data-dpp-kort="${n - given}"${open ? ' data-dpp-open="1"' : ''} style="display:flex;width:${V}px;height:${h}px;flex-shrink:0">${C(Array.from({ length: n }, (_, i) => slot(i)).join(''))}<div style="width:${mid}px;height:${h}px;display:flex;flex-direction:column;align-items:center;flex-shrink:0">${scissors(34)}<div style="flex:1 1 auto;border-left:3px dashed ${T.inkSoft}"></div></div>${C(shown.map(card).join(''))}</div>`,
    say: say ? [say] : [], key: open ? [] : [all.map((x) => `${x.n}: ${x.w}`).join(' · ') + (ekstra.length ? `. Hører ikke med: ${liste(ekstra.map((x) => x.w))}` : '')], words: shown.map((c) => c.w), namen: `Kortene oppefra og ned: ${liste(shown.map((c) => c.w))}.`, open };
});
/** kaede: what comes after? the first pictures stand there with arrows; the child rings in one of k pictures below. list [{ s: [{w,p}..], r, x: [..], say }] */
const kaede = (list, { h = H } = {}) => vrij((env) => {
  const n = list.length, gap = 14, bh = Math.floor((h - (n - 1) * gap) / n), pos = spots(n, 1 + list[0].x.length, env.ctx, env.tag), up = Math.floor(bh * 0.46), dn = bh - up - 26;
  const html = list.map((q, i) => { const m = q.s.length, cw = Math.floor((V - 60 - m * 58 - 40) / (m + 1)), opts = q.x.slice(); opts.splice(pos[i], 0, q.r); const ow = Math.min(270, Math.floor((V - 80) / opts.length));
    return `<div data-vk-row="${i + env.first}" data-vk-need="1" style="display:flex;flex-direction:column;align-items:center;justify-content:space-between;width:${V}px;height:${bh}px;border:3px solid ${T.tealSoft};border-radius:16px;background:#F4FAF9;padding:8px;box-sizing:border-box;flex-shrink:0"><div style="display:flex;align-items:center;justify-content:center;gap:9px;height:${up}px">${n > 1 ? num(i + 1 + env.first) : ''}${q.s.map((x) => cell(pic(x.p, cw - 10, up - 14), `width:${cw}px;height:${up - 4}px;padding:4px`, 'data-vk-look="1"') + arrow(40)).join('')}${drawBox(cw, up - 4, `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:'Baloo 2',cursive;font-size:56px;line-height:56px;color:${T.coral}" aria-hidden="true">?</div>`).replace(' data-vk-draw="1"', '')}</div><div style="display:flex;gap:14px;height:${dn}px">${opts.map((o, j) => optCell(pic(o.p, ow - 16, dn - 14), j, { w: o.w, right: j === pos[i] }, `width:${ow}px;height:${dn}px;padding:5px;flex-shrink:0`)).join('')}</div></div>`; }).join('');
  return { rows: n, html: col(html, gap), say: list.map((q) => q.say), key: list.map((q) => q.r.w), words: list.map((q, i) => q.r.w + pos[i]), namen: list.map((q, i) => `${n > 1 ? `Række ${i + 1 + env.first}: ` : ''}${liste(q.s.map((x) => x.w))}. Herunder: ${liste((() => { const o = q.x.slice(); o.splice(pos[i], 0, q.r); return o; })().map((x) => x.w))}.`).join(' ') };
});
/**
 * moenster: rows of a pattern. rows [{ s: [keys], tom: how many at the end are empty, blank: picture of the empty place (white to colour) or '' (a box), opts?: [keys] }];
 * D[key] = [name, picture, blank picture?]. With opts the child rings in what comes next.
 */
const moenster = (rows, D, { h = H, big = 120, space = 10 } = {}) => vrij((env) => {
  const n = rows.length, gap = 14, rh = Math.floor((h - (n - 1) * gap) / n), pos = rows[0].opts ? spots(n, rows[0].opts.length, env.ctx, env.tag) : [];
  const html = rows.map((r, i) => { const all = r.s, m = all.length, bw = V - 34, px = Math.min(big, Math.floor((bw - (m - 1) * space) / m), r.opts ? Math.floor(rh * 0.44) : rh - 30), first = m - (r.tom || 0);
    const strip = all.map((c, j) => (j < first ? `<div data-dpp-given="${c}">${pic(D[c][1], px, px, again)}</div>` : `<div data-dpp-want="${c}">${D[c][2] ? pic(D[c][2], px, px, again) : drawBox(px, px).replace(' data-vk-draw="1"', '').replace(r.opts ? 'class="vk-draw"' : '~', 'class="dpp-tom"').replace(r.opts ? 'style="' : '~', `style="box-sizing:border-box;background:#FFFFFF;border:2.5px dashed ${T.coral};border-radius:12px;`)}</div>`)).join('');
    let low = ''; if (r.opts) { const right = all[m - 1], o = r.opts.filter((x) => x !== right); o.splice(pos[i], 0, right); const oh = rh - px - 40; low = `<div style="display:flex;gap:26px;justify-content:center">${o.map((c, j) => optCell(pic(D[c][1], Math.min(oh - 12, 180), oh - 12, again), j, { w: D[c][0], right: c === right }, `width:${Math.min(230, oh + 40)}px;height:${oh}px;padding:5px;flex-shrink:0`)).join('')}</div>`; }
    return `<div${r.opts ? ` data-vk-row="${i + env.first}" data-vk-need="1"` : ` data-dpp-moenster="${r.tom || 0}"`} data-dk-box style="display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;width:${V}px;height:${rh}px;border:3px solid ${T.tealSoft};border-radius:16px;background:#F4FAF9;padding:8px;box-sizing:border-box;flex-shrink:0"><div style="display:flex;gap:${space}px;align-items:center;justify-content:center">${strip}</div>${low}</div>`; }).join('');
  const nm = (r) => liste(r.s.slice(0, r.s.length - (r.tom || 0)).map((c) => D[c][0]));
  return { rows: n, html: col(html, gap), say: rows.map((r) => cap(nm(r)) + ' …'), key: rows.map((r) => (r.tom ? liste(r.s.slice(r.s.length - r.tom).map((c) => D[c][0])) : 'mønsteret er helt')), words: rows.map((r, i) => r.s.join('') + (r.tom || 0) + (pos[i] === undefined ? '' : pos[i])), namen: '' };
});
/** sti: a way to follow with the finger and a crayon. list [{ fra, til, say }] (keys); form: waves of its own for every copy; via: small pictures on the way */
const WAVE = [[0.9, 1], [0.7, -1], [1, 1], [0.8, -1], [0.6, 1]];
const sti = (list, { h = H, stops = false } = {}) => vrij((env) => {
  const n = list.length, v = noOf(env), gap = 14, rh = Math.floor((h - (n - 1) * gap) / n), ends = Math.min(150, rh - 20);
  const html = list.map((q, i) => { const [a, s0] = WAVE[(v + i) % 5], s = s0 * (i % 2 ? -1 : 1), y = rh / 2, x0 = ends + 14, x1 = V - ends - 14, w = x1 - x0, hv = (q.via || []).length, big = hv && rh > 500, amp = Math.min(rh * (hv ? 0.2 : 0.36), big ? 135 : hv ? 90 : 190) * a, sgn = (k) => (k % 2 ? -s : s), m = n === 1 ? 4 : 3, st = w / m;
    let d = `M${x0},${y} `; for (let k = 0; k < m; k++) d += `C${(x0 + st * (k + 0.35)).toFixed(0)},${(y + sgn(k) * amp).toFixed(0)} ${(x0 + st * (k + 0.65)).toFixed(0)},${(y + sgn(k) * amp).toFixed(0)} ${(x0 + st * (k + 1)).toFixed(0)},${y} `;
    const via = (q.via || []).map((p, k) => { const cx = x0 + st * (k + 0.5), off = amp * 0.75 + 26, up = sgn(k) < 0, px = Math.floor(Math.min(big ? 180 : 150, y - off - 10, off - 6 < ends / 2 && hv > m - 1 ? (st + 24) / (isScene(pOf(p)) ? 1.3 : 1) : st * 1.75)), pw = isScene(pOf(p)) ? Math.floor(px * 1.3) : px; return `<div style="position:absolute;left:${(off - 6 < ends / 2 ? Math.min(V - ends - 16 - pw, Math.max(ends + 14, cx - pw / 2)) : cx - pw / 2).toFixed(0)}px;top:${(up ? y - off - px : y + off - 4).toFixed(0)}px">${pic(pOf(p), pw, px, i ? again : '')}</div>`; }).join('');
    return `<div data-dpp-vej="1" style="position:relative;width:${V}px;height:${rh}px;flex-shrink:0;border:3px solid ${T.tealSoft};border-radius:16px;box-sizing:border-box;background:#F6FBF6">${`<div style="position:absolute;left:0;top:0">${svgBox(V - 6, rh - 6, `0 0 ${V - 6} ${rh - 6}`, `<path d="${d}" fill="none" stroke="#3A3530" stroke-width="42" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="37" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#C9BFA9" stroke-width="3.4" stroke-dasharray="3 13" stroke-linecap="round"/>`).replace(' data-dk-box', '')}</div>`}${via}<div data-vk-look="1" style="position:absolute;left:8px;top:${Math.round(y - ends / 2 - 3)}px">${pic(pOf(q.fra), ends, ends)}</div><div data-vk-look="1" style="position:absolute;right:8px;top:${Math.round(y - ends / 2 - 3)}px">${pic(pOf(q.til), ends, ends)}</div></div>`; }).join('');
  void stops;
  return { rows: n, html: col(html, gap), say: list.map((q) => q.say).filter(Boolean), key: [], words: list.map((q) => wOf(q.fra) + wOf(q.til)).concat(v), namen: '', open: true };
});
/** vaelg: pictures with a ring under each; the child colours what it chooses. No right answer. */
const vaelg = (keys, { cols = 2, h = H, ringPx = 46, max = 260 } = {}) => vrij((env) => {
  const L = keys, gap = 14, r = Math.ceil(L.length / cols), cw = Math.floor((V - (cols - 1) * gap) / cols), ch = Math.floor((h - (r - 1) * gap) / r), row1 = cols === 1, ph = row1 ? ch - 18 : ch - ringPx - 34;
  const shown = makeRng(env.tag + noOf(env)).shuffle(L);
  return { rows: 0, html: `<div data-dpp-open="1" style="display:flex;flex-wrap:wrap;justify-content:center;gap:${gap}px;width:${V}px;flex-shrink:0">${shown.map((q) => cell(pic(pOf(q), isScene(pOf(q)) ? cw - 20 : Math.min(max, cw - 20, ph), isScene(pOf(q)) ? ph : Math.min(max, ph)) + ring(ringPx), `width:${cw}px;height:${ch}px;flex-direction:${row1 ? 'row' : 'column'};gap:${row1 ? 60 : 9}px;padding:8px;justify-content:center;flex-shrink:0`, 'data-vk-look="1"')).join('')}</div>`, say: [], key: [], words: shown.map(wOf), namen: cap(liste(shown.map(wOf))) + '.', open: true };
});
/** stem: a table for votes: a picture at the foot of every column, places for stones or dots above it. given: how many already lie there */
const stem = (keys, { felter = 6, h = H, given = null } = {}) => vrij(() => {
  const n = keys.length, gap = 14, cw = Math.floor((V - (n - 1) * gap) / n), ph = Math.min(170, cw - 20), fh = Math.floor((h - ph - 40) / felter), d = Math.min(64, fh - 10);
  return { rows: 0, html: `<div data-dpp-open="1" style="display:flex;gap:${gap}px;width:${V}px;height:${h}px;flex-shrink:0">${keys.map((q, i) => `<div style="display:flex;flex-direction:column;justify-content:space-between;width:${cw}px;height:${h}px">${cell(`<div style="display:flex;flex-direction:column;justify-content:space-evenly;align-items:center;width:100%;height:100%">${Array.from({ length: felter }, (_, j) => ring(d, given && felter - j <= given[i] ? '#7BC2B8' : '#fff', given && felter - j <= given[i] ? 'data-dpp-lagt="1"' : '')).join('')}</div>`, `width:${cw}px;height:${h - ph - 22}px;padding:4px`)}${cell(pic(pOf(q), ph - 6, ph - 10), `width:${cw}px;height:${ph + 6}px;padding:4px;background:${T.tealSoft};border-color:${T.tealSoft}`, 'data-vk-look="1"')}</div>`).join('')}</div>`, say: [], key: [], words: keys.map(wOf).concat(given || []), namen: `Nederst: ${liste(keys.map(wOf))}.`, open: true };
});
/** tegn: a big box to draw in; p: a picture in its corner; inner: a drawing to go on with */
const tegn = (h, { p = null, inner = '', w = V, px = 96 } = {}) => vrij(() => ({ html: `<div style="display:flex;justify-content:center;width:${V}px;flex-shrink:0">${drawBox(w, h, (p ? `<div style="position:absolute;left:8px;top:8px">${pic(pOf(p), px, px, again)}</div>` : '') + inner)}</div>` }));
/** felter: boxes to draw in side by side or under each other, each with a small picture that says what belongs in it */
const felter = (ps, { h = H, cols = ps.length, px = 78 } = {}) => vrij(() => { const gap = 14, r = Math.ceil(ps.length / cols), w = Math.floor((V - (cols - 1) * gap) / cols), hh = Math.floor((h - (r - 1) * gap) / r); return { html: `<div style="display:flex;flex-wrap:wrap;gap:${gap}px;width:${V}px;flex-shrink:0">${ps.map((p) => drawBox(w, hh, p ? `<div style="position:absolute;left:8px;top:8px">${pic(pOf(p), px, px, again)}</div>` : '')).join('')}</div>` }; });
/** se: big pictures to look at and tell about; no task of their own */
const se = (keys, { h = 330, cols = keys.length, pile = false } = {}) => vrij(() => { const n = cols, gap = pile ? 50 : 12, w = Math.floor((V - (n - 1) * gap) / n), r = Math.ceil(keys.length / n), hh = Math.floor((h - (r - 1) * 12) / r); return { html: `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px 0;justify-content:space-between;width:${V}px;flex-shrink:0">${keys.map((q, i) => cell(pic(pOf(q), w - 12, hh - 12), `width:${w}px;height:${hh}px;padding:5px;flex-shrink:0`, 'data-vk-look="1"') + (pile && i < keys.length - 1 ? arrow(38) : '')).join('')}</div>`, words: keys.map(wOf), namen: cap(liste(keys.map(wOf))) + '.' }; });

/** nok: is there one for everybody? rows [{ a: [keys of the people], b: [keys of the things], say, w: name of the thing }]: thumb up when there are enough */
const nok = (rows, { h = H } = {}) => vrij((env) => {
  const n = rows.length, order = spots(n, 2, env.ctx, env.tag + 'rk'), gap = 14, rh = Math.floor((h - (n - 1) * gap) / n), bw = V - 44 - 2 * 104, m = Math.max(...rows.flatMap((r) => [r.a.length, r.b.length])), px = Math.min(Math.floor((bw - 30) / m) - 8, Math.floor((rh - 34) / 2)); void order;
  const strip = (L) => `<div style="display:flex;gap:8px;height:${px}px">${L.map((q) => `<div style="width:${px}px;height:${px}px;display:flex;align-items:center;justify-content:center">${pic(pOf(q), px, px, again)}</div>`).join('')}</div>`;
  const html = rows.map((r, i) => { const ok = r.b.length >= r.a.length; return `<div class="vk-row" data-vk-row="${i + env.first}" data-vk-need="1" data-dpp-nok="${r.a.length}:${r.b.length}" style="display:flex;align-items:center;gap:8px;width:${V}px;height:${rh}px">${num(i + 1 + env.first)}${cell(strip(r.a) + strip(r.b), `width:${bw}px;height:${rh}px;flex-direction:column;align-items:flex-start;gap:10px;justify-content:center;padding:8px 14px`)}${K.DUIMEN.map(([w, fn], j) => optCell(fn(72), j, { w, right: (ok ? 0 : 1) === j }, `width:96px;height:${Math.min(rh, 150)}px;padding:4px;flex-shrink:0`)).join('')}</div>`; }).join('');
  return { rows: n, html: col(html, gap), say: rows.map((r) => r.say), key: rows.map((r) => `${r.b.length >= r.a.length ? 'tommel op' : 'tommel ned'} (${r.a.length} børn, ${r.b.length} ${r.b.length === 1 && r.w1 ? r.w1 : r.w})`), words: rows.map((r) => r.a.length + ':' + r.b.length + r.w), namen: '' };
});

/** lige: two pictures and two thumbs: the same number, the same length … rows [{ a: key, b: key, ok | na, nb, say, k? }] */
const lige = (rows, { h = H } = {}) => vrij((env) => {
  const n = rows.length, gap = 14, rh = Math.floor((h - (n - 1) * gap) / n), bw = V - 44 - 2 * 104, px = Math.min(rh - 20, Math.floor(bw / 2) - 20);
  const ok = (r) => (r.ok === undefined ? r.na === r.nb : r.ok);
  return { rows: n, html: col(rows.map((r, i) => `<div class="vk-row" data-vk-row="${i + env.first}" data-vk-need="1"${r.na ? ` data-dpp-lige="${r.na}:${r.nb}"` : ''} style="display:flex;align-items:center;gap:8px;width:${V}px;height:${rh}px">${num(i + 1 + env.first)}${cell(pic(pOf(r.a), px, px, again) + pic(pOf(r.b), px, px, again), `width:${bw}px;height:${rh}px;gap:14px;justify-content:space-evenly;padding:6px`)}${K.DUIMEN.map(([w, fn], j) => optCell(fn(72), j, { w, right: (ok(r) ? 0 : 1) === j }, `width:96px;height:${Math.min(rh, 150)}px;padding:4px;flex-shrink:0`)).join('')}</div>`).join(''), gap), say: rows.map((r) => r.say), key: rows.map((r) => `${ok(r) ? 'tommel op' : 'tommel ned'}${r.na ? ` (${r.na} og ${r.nb})` : r.k ? ` (${r.k})` : ''}`), words: rows.map((r) => (r.na || wOf(r.a)) + ':' + (r.nb || wOf(r.b))), namen: '' };
});

/* ---------------------------------------------------------------- the page for the adult */
const LBL = { maal: 'Det øver barnet', leg: 'Leg først', zo: 'Sådan gør I med arket', namen: 'Sæt først ord på billederne', lees: 'Læs højt', key: 'Facit', let: 'Vigtigt', tal: 'Tal om det', alder: 'De yngste og de ældste', vide: 'Godt at vide' };
function voksen(title, parts) {
  const len = parts.filter((x) => x && x.text).reduce((a, x) => a + x.text.length, 0), fs = len < 1150 ? 18 : len < 1600 ? 17 : 16, lh = Math.round(fs * 1.42);
  const body = parts.filter((x) => x && x.text).map((x) => `<div data-svk-part="1"><div style="font-family:'Baloo 2',cursive;font-weight:700;font-size:${fs + 1}px;line-height:${lh}px;color:${T.teal}" data-vk-adultlabel="1">${esc(ty(x.label))}</div><div data-vk-adult="1"${x.aloud ? ' data-vk-readaloud="1"' : ''} style="font-family:'Nunito',sans-serif;font-weight:${x.aloud ? 600 : 700};font-size:${fs}px;line-height:${lh}px;color:${x.aloud ? T.ink : '#5E574D'};white-space:pre-line">${esc(ty(x.text))}</div></div>`).join('');
  return { title: 'Til den voksne: ' + (title.length <= 26 ? ty(title).replace(/ /g, NB) : brk(title)), bodyHtml: `<div data-vk-adultpage="1" style="display:flex;flex-direction:column;gap:10px;width:${W}px;padding-top:6px">${body}</div>` };
}
const ALLSIGNS = Object.keys(NK.SIGNW), punt = (s) => (/[.!?…]$/.test(s) ? s : s + '.');
/** a value that may be a text, five texts (one a copy), or a function (theme, copy, level) */
const val = (x, t, v, lv) => (typeof x === 'function' ? val(x(t, v, lv), t, v, lv) : Array.isArray(x) ? val(x[(v - 1) % x.length], t, v, lv) : x || '');
/** spec: { th: [5 themes], m: [goal of level 1, 2, 3], leg, zo: [3], b: [3 functions (theme, copy) -> blocks], tal, vigtigt?, alder, vide? } */
const pagina = (mode, titel, spec) => (level, rng, ctx) => {
  const v = ((SV.noOf(ctx) - 1) % 5) + 1, t = spec.th[v - 1], g = (x) => val(x, t, v, level), lvl = (a) => (Array.isArray(a) && a.length === 3 ? a[level - 1] : a), blocks = spec.b[level - 1](t, v);
  const make = (ban, nr1) => { const sg = NK.signs(ALLSIGNS.length - ban.length, ctx, mode + level, ban.map((id) => NK.SIGNW[id])).filter((q) => !ban.includes(q)); let first = 0, at = 0; const out = blocks.map((b, i) => { const env = { ctx, rng, level, nr1, tag: `dpp-${mode}-${level}-${i}`, first, sign: () => sg[at++] }; const r = b(env); first += r.rows; return r; }); return { out, first, used: sg.slice(0, at) }; };
  let ban = [], got = make(ban); for (let z = 0; z < 4; z++) { const txt = got.out.flatMap((r) => r.words.map(String).concat(r.key, String(r.namen).replace(/[A-ZÆØÅ][a-zæøå]+rækken:/g, ''))).join(' ').toLowerCase(), bad = got.used.filter((id) => NK.SIGNRE[id].test(txt)); if (!bad.length) break; ban = [...new Set(ban.concat(bad))]; got = make(ban); }
  if (got.first > 1) got = make(ban, true);
  const { out, first } = got, keyed = [], lines = []; let q = 0;
  out.forEach((r) => { const many = first > 1 && r.rows && r.key.length === r.rows; if (r.key.length) keyed.push(many ? r.key.map((s, i) => `${q + i + 1}: ${s}`).join(' · ') : r.key.join('\n')); const says = r.say || []; (out.length > 1 && r.rows === 1 && says.length === 1 && first > 1 && out.every((x) => (x.say || []).length === x.rows && (x.rows < 2 || new Set(x.say).size > 1)) ? [`${q + 1}. ${says[0]}`] : says.length > 1 && new Set(says).size === 1 ? says.slice(0, 1) : says).forEach((s, i) => lines.push(first > 1 && r.rows > 1 && r.say.length === r.rows && new Set(r.say).size > 1 ? `${q + i + 1}. ${s}` : s)); q += r.rows; });
  const namen = spec.namen === false ? '' : out.map((r) => r.namen).filter(Boolean).join(' '), aloud = [g(lvl(spec.lees)), lines.join('\n')].filter(Boolean).join('\n');
  return { html: out.map((r) => r.html).join('<div style="height:12px;flex-shrink:0"></div>'), meta: { mots: out.flatMap((r) => r.words).concat(['kopi' + v]) }, extraPages: [voksen(titel, [
    { label: LBL.leg, text: g(lvl(spec.leg)) }, { label: LBL.zo, text: g(lvl(spec.zo)) }, namen && { label: LBL.namen, text: cap(namen) }, aloud && { label: LBL.lees, text: aloud, aloud: true },
    (keyed.length || spec.facit) && { label: LBL.key, text: [keyed.join('\n').split('\n').filter(Boolean).map((s) => punt(cap(s))).join('\n'), g(lvl(spec.facit))].filter(Boolean).join('\n') },
    spec.vigtigt && { label: LBL.let, text: g(lvl(spec.vigtigt)) }, { label: LBL.tal, text: g(lvl(spec.tal)) }, { label: LBL.alder, text: g(lvl(spec.alder)) }, spec.vide && { label: LBL.vide, text: g(lvl(spec.vide)) }, { label: LBL.maal, text: g(lvl(spec.m)) },
  ])] };
};

/* ---------------------------------------------------------------- render check */
function dppVerifyInPage() {
  const f = [], R = document.querySelector('[data-dk^="svk-da-w-p-"]'); if (!R) return ['no da-p-pages root'];
  const rect = (e) => e.getBoundingClientRect();
  R.querySelectorAll('[data-dpp-card]').forEach((c) => { const b = rect(c); R.querySelectorAll('[data-dpp-slot]').forEach((s) => { const q = rect(s); if (q.width < b.width - 1 || q.height < b.height - 1) f.push('a place is smaller than its card'); }); });
  R.querySelectorAll('[data-dpp-count]').forEach((c) => { const n = c.querySelectorAll('.dpp-ring').length; if (n < Number(c.dataset.dppCount) || n !== Number(c.dataset.dppOf)) f.push(`${n} rings for ${c.dataset.dppCount} things`); });
  R.querySelectorAll('.dpp-ring').forEach((d) => { const b = rect(d); if (b.width < 30 || Math.abs(b.width - b.height) > 1) f.push(`a ring ${Math.round(b.width)} x ${Math.round(b.height)}`); });
  R.querySelectorAll('[data-vk-opt]').forEach((o) => { const b = rect(o); if (b.width < 78 || b.height < 60) f.push(`a choice ${Math.round(b.width)} x ${Math.round(b.height)}: too small for a crayon`); });
  const kids = [...R.children].filter((e) => e.tagName !== 'STYLE').map(rect), hh = Math.max(...kids.map((r) => r.bottom)) - Math.min(...kids.map((r) => r.top)); if (hh < 600 || hh > 745) f.push('height ' + Math.round(hh));
  const ad = document.querySelector('[data-vk-adultpage]'); if (ad && rect(ad).height > 860) f.push('the page for the adult is too long: ' + Math.round(rect(ad).height));
  return [...new Set(f)];
}
const verify = async (p) => [].concat(await K.verify(p), await p.evaluate(dppVerifyInPage));
const modeOf = (id) => 'p-' + id.toLowerCase().replace('-', '');
const entry = (q) => ({ build: ({ difficulty }, ctx) => K.root(modeOf(q.id), pagina(modeOf(q.id), q.title, q.spec), difficulty, ctx), verify, levelSetWords: K.levelSetWords, chain: (s) => ({ ageRangeByLocale: { ...(s.ageRangeByLocale || {}), da: '3-5' }, skillSentence: { ...(s.skillSentence || {}), da: { full: ty(q.full), short: ty(q.short) } } }) });
/** a part file: const { P, LIST } = part(); P(id, title, [instruction of level 1, 2, 3], full, short, spec, nieuw?) */
const part = () => { const LIST = []; return { LIST, P: (id, title, lv, full, short, spec, nieuw) => LIST.push({ id, mode: modeOf(id), title, lv, full, short, spec, nieuw }) }; };
module.exports = { K, ART, H, V, T, ty, brk, cell, num, pic, wOf, pOf, cap, liste, vrij, svgBox, optCell, again, noOf, ring, rings, arrow, scissors, pips, col, line, drawBox, spots, chain, to, par, taet, kort, kaede, moenster, sti, vaelg, stem, tegn, felter, se, nok, lige, pagina, voksen, verify, dppVerifyInPage, modeOf, entry, part, val, LBL };
