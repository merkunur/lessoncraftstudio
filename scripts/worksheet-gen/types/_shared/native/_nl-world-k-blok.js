/**
 * _nl-world-k-blok.js: more blocks for the pages about people of batch nl-world-k: sheets that a child fills in with its own
 * group (no right answer), a day of cards, a street and a school seen from above. The form of a block is that of _nl-world-k-kit.js.
 */
'use strict';
const K = require('./_nl-world-k-kit.js');
const { SV, T, V, cell, num, pic, again, RING, wOf, pOf, vrij, deal } = K;
const nr = (env) => SV.noOf(env.ctx), row = (h, s, gap = 8, ex = '') => `<div style="display:flex;align-items:center;gap:${gap}px;width:${V}px;height:${h}px;flex-shrink:0${ex}">${s}</div>`;
const leeg = (w, h, inner = '') => `<div class="vk-draw" data-dk-box data-vk-draw="1" style="position:relative;width:${w}px;height:${h}px;flex-shrink:0">${inner}</div>`;
const soft = `background:${T.tealSoft};border-color:${T.tealSoft};flex-shrink:0`;
/** a line to write or stamp a name on, w wide */
const lijntje = (w, h) => `<div data-dk-box style="width:${w}px;height:${h}px;display:flex;align-items:flex-end;flex-shrink:0"><div style="width:${w}px;height:${Math.round(h * 0.3)}px;border-top:2.5px solid ${T.ink}"></div></div>`;
/**
 * groep: a table for asking children: a face to draw, a line for the name, a ring under each of k pictures.
 * acts: pool of keys; hart: a last column with a heart (likes the same as I do); ik: the first row is the child itself.
 */
const groep = ({ n, acts, k = 3, h, hart = false, naam = true, ik = false }) => (env) => {
  const got = deal(acts, k, env.ctx, env.tag), kk = k + (hart ? 1 : 0), hh = 92, gap = 9, rh = Math.floor((h - hh - n * gap) / n), fw = Math.min(rh, 124), nw = naam ? 150 : 0, left = 36 + 8 + fw + 8 + (naam ? nw + 8 : 0), cw = Math.floor((V - left - (kk - 1) * 8) / kk);
  const head = row(hh, `<div data-dk-box style="width:${left - 8}px;height:${hh}px;flex-shrink:0"></div>` + got.map((q) => cell(pic(pOf(q), cw - 12, hh - 12), `width:${cw}px;height:${hh}px;padding:4px;${soft}`, 'data-vk-look="1"')).join('') + (hart ? cell(pic('o:coeur', 54, 54, again), `width:${cw}px;height:${hh}px;padding:4px;${soft}`) : ''));
  const body = Array.from({ length: n }, (_, i) => row(rh, num(i + 1 + env.first) + leeg(fw, rh, ik && !i ? `<div style="position:absolute;left:4px;top:4px">${pic('o:sg-etoile', 40, 40, again)}</div>` : '') + (naam ? lijntje(nw, rh) : '') + Array.from({ length: kk }, () => `<div data-dk-box style="width:${cw}px;height:${rh}px;display:flex;align-items:center;justify-content:center;flex-shrink:0">${SV.dot}</div>`).join(''))).join('');
  return { rows: n, html: `<div data-nwk-groep="1" style="display:flex;flex-direction:column;gap:${gap}px;width:${V}px;flex-shrink:0">${head}${body}</div>`, say: [], key: [], words: got.map(wOf), namen: 'Boven de tabel: ' + got.map(wOf).join(', ') + '.', open: true };
};
/** naam: the child writes or stamps its own name; p: a picture in front of the line */
const naam = ({ h = 90, p = 'o:ico-moi' } = {}) => vrij(() => ({ html: row(h, cell(pic(p, h - 14, h - 14, again), `width:${h + 14}px;height:${h}px;padding:4px;${soft}`) + lijntje(V - h - 22, h), 8) }));
/** regels: lines behind a picture each (an address, a plan). rijen: picture keys */
const regels = ({ rijen, h }) => vrij(() => { const rh = Math.floor((h - (rijen.length - 1) * 10) / rijen.length); return { html: rijen.map((p) => row(rh, cell(pic(p, rh - 12, rh - 12, again), `width:${rh + 10}px;height:${rh}px;padding:4px;${soft}`) + lijntje(V - rh - 18, rh), 8)).join('<div style="height:10px;flex-shrink:0"></div>') }; });
/**
 * dagen: a strip of day cards, and the same strip with n cards changed; the child circles the changed cards.
 * kaarten: names of x:kaart; k cards in a strip; n rows.
 */
const dagen = ({ n, k = 4, h, wat, anders = 1 }) => (env) => {
  const v = nr(env), names = Object.keys(wat), rh = Math.floor((h - (n - 1) * 22) / n), ch = Math.floor((rh - 10) / 2), cw = Math.floor((V - 44 - (k - 1) * 8) / k), px = Math.min(ch - 10, cw - 10), key = [], words = [];
  const seen = new Set();   // two strips of a sheet never show the same cards today
  const rows = Array.from({ length: n }, (_, i) => {
    const rng = K.makeRng(`nwk|${env.tag}|${v}|${i}|dagen`); let a = rng.shuffle(names.slice()); while (seen.has(a.slice(0, k + anders).sort().join())) a = rng.shuffle(names.slice()); seen.add(a.slice(0, k + anders).sort().join());
    const dag = a.slice(0, k), rest = a.slice(k), spot = anders === 1 ? [([[1, 3, 0], [2, 0, 3], [0, 2, 1], [3, 1, 2], [1, 0, 2]][(v - 1) % 5][i % 3] + Math.floor((v - 1) / 5)) % k] : [[0, 2], [1, 3], [0, 3], [1, 2], [2, 4], [0, 4]].filter((q) => q.every((z) => z < k))[(v + i * 2) % 4], nu = dag.map((q, j) => (spot.includes(j) ? rest[spot.indexOf(j)] : q));
    key.push(spot.map((j) => `${wat[nu[j]]} in plaats van ${wat[dag[j]]}`).join(' en ')); words.push(dag.join() + '>' + nu.join());
    const top = dag.map((q) => cell(pic('x:kaart#' + q, px, px, again), `width:${cw}px;height:${ch}px;padding:3px;${soft}`)).join(''), low = nu.map((q, j) => SV.optCell(pic('x:kaart#' + q, px, px, again), j, { w: wat[q], right: spot.includes(j) }, `width:${cw}px;height:${ch}px;padding:3px`)).join('');
    return `<div style="display:flex;align-items:center;gap:8px;width:${V}px;height:${rh}px;flex-shrink:0">${num(i + 1 + env.first)}<div style="display:flex;flex-direction:column;gap:10px"><div style="display:flex;gap:8px">${top}</div><div class="vk-row" data-vk-row="${i + env.first}" data-vk-need="${anders}" style="display:flex;gap:8px;width:auto">${low}</div></div></div>`;
  }).join('<div style="height:22px;flex-shrink:0"></div>');
  return { rows: n, html: `<div style="display:flex;flex-direction:column;width:${V}px;flex-shrink:0">${rows}</div>`, say: [], key, words, namen: 'De kaarten: ' + names.map((q) => wat[q]).join(', ') + '.' };
};
/** hand: a big hand with a circle on every finger to draw somebody in */
const hand = ({ h, n = 3 }) => vrij(() => { const c = [[52, 176, 34], [118, 62, 34], [196, 40, 34], [274, 58, 34], [344, 116, 34]].slice(n === 3 ? 1 : 0, n === 3 ? 4 : n); return { html: `<div class="vk-draw" data-dk-box data-vk-draw="1" style="display:flex;justify-content:center;align-items:center;width:${V}px;height:${h}px;flex-shrink:0;border-style:solid">${K.svgBox(Math.floor(h * 1.02), h - 14, '0 0 400 392', `<path d="M118,372 Q100,320 82,288 L22,206 Q8,178 30,160 Q56,146 76,170 L108,206 L88,72 Q86,36 116,32 Q146,30 152,66 L166,168 L166,48 Q168,10 196,8 Q226,10 226,48 L230,166 L246,68 Q252,34 280,34 Q306,40 304,72 L292,184 L316,122 Q330,92 356,98 Q380,108 372,138 L332,270 Q318,330 304,372 Z" fill="#FFF8EE" stroke="${T.ink}" stroke-width="5" stroke-linejoin="round"/>` + c.map(([x, y, q]) => `<circle cx="${x}" cy="${y}" r="${q}" fill="#FFFFFF" stroke="${T.coral}" stroke-width="3.4" stroke-dasharray="7 6"/>`).join(''))}</div>` }; });
/** medaille: a big medal to draw in; p: small pictures beside it with rings (what the friend does well) */
const medaille = ({ h, o = [], k = 4 }) => (env) => {
  const got = o.length ? deal(o, k, env.ctx, env.tag) : [], w = o.length ? 330 : V, mh = Math.min(h - 12, Math.floor((w - 16) / 0.8)), m = K.svgBox(Math.floor(mh * 0.8), mh, '10 0 80 100', `<path d="M30,2 L46,2 L56,36 L42,40 Z" fill="#4A7BD0" stroke="${T.ink}" stroke-width="1.4"/><path d="M70,2 L54,2 L44,36 L58,40 Z" fill="#D9534F" stroke="${T.ink}" stroke-width="1.4"/><circle cx="50" cy="65" r="33" fill="#F4C542" stroke="${T.ink}" stroke-width="1.6"/><circle cx="50" cy="65" r="27" fill="#FFFFFF" stroke="${T.ink}" stroke-width="1.2"/>`), cw = Math.floor((V - w - 12 - 10) / 2), r = Math.ceil(got.length / 2), ch = Math.floor((h - (r - 1) * 10) / Math.max(1, r));
  return { rows: 0, say: [], key: [], words: got.map(wOf), namen: got.length ? 'Naast de medaille: ' + got.map(wOf).join(', ') + '.' : '', html: `<div style="display:flex;gap:12px;width:${V}px;height:${h}px;flex-shrink:0"><div data-dk-box data-vk-draw="1" class="vk-draw" style="width:${w}px;height:${h}px;display:flex;align-items:center;justify-content:center;border-style:solid;flex-shrink:0">${m}</div>${got.length ? `<div style="display:grid;grid-template-columns:repeat(2,${cw}px);gap:10px">${got.map((q) => cell(pic(pOf(q), cw - 12, ch - 46) + RING(T.ink), `width:${cw}px;height:${ch}px;padding:3px;flex-direction:column;gap:5px;justify-content:center`, 'data-vk-look="1"')).join('')}</div>` : ''}</div>` };
};
/** straat: a row of buildings, and questions about who stands where. geb: { key: [name with its article, picture] } */
const straat = ({ geb, k = 4, n = 3, h, hs = 190, vragen }) => (env) => {
  const v = nr(env), rng = K.makeRng(`nwk|${env.tag}|${v}|straat`), all = Object.keys(geb), rij = rng.shuffle(all.slice()).slice(0, k), over = K.makeRng(`nwk|${env.tag}|${v}|over`).shuffle(all.filter((q) => !rij.includes(q))), cw = Math.floor((V - (k - 1) * 4) / k), W1 = (q) => geb[q][0];
  const qs = vragen(rij, rng, W1).slice(0, n), pos = K.spots(n, 3, env.ctx, env.tag);
  const road = `<div data-dk-box style="width:${V}px;height:${hs}px;flex-shrink:0;background:#E4F1F8;border:2.5px solid ${T.ink};border-radius:10px;box-sizing:border-box;position:relative;overflow:hidden"><div style="position:absolute;left:0;right:0;bottom:0;height:34px;background:#8E979F"></div><div style="position:absolute;left:0;right:0;bottom:15px;border-top:3px dashed #FFFFFF"></div><div style="position:absolute;left:0;right:0;bottom:34px;height:9px;background:#D9CDB4"></div><div style="position:absolute;left:0;right:0;bottom:41px;display:flex;justify-content:space-around">${rij.map((q) => pic(geb[q][1], Math.min(cw - 14, hs - 62), Math.min(cw - 14, hs - 62), again)).join('')}</div></div>`;
  const L = qs.map((q, i) => { const wr = rng.shuffle((q.x || all.filter((z) => z !== q.r)).filter((z) => z !== q.r)).slice(0, 2), o = (z) => ({ w: W1(z), html: (a, b) => pic(geb[z][1], Math.min(a, b || a, 100), Math.min(a, b || a, 100), again) }); return { lead: K.NK.leadSign(env['sg' + i] = env.sign()), opts: SV.withRight(o(q.r), wr.map(o), pos[i]) }; });
  return { rows: n, html: road + `<div style="height:14px;flex-shrink:0"></div>` + SV.rows(L, { k: 3, leadW: 72, avail: h - hs - 14, picMax: 104, wide: true, first: env.first }), say: qs.map((q, i) => K.NK.signSay(env['sg' + i], q.say)), key: qs.map((q) => W1(q.r)), words: rij.concat(qs.map((q) => q.say + '=' + q.r)), namen: 'In de straat, van links naar rechts: ' + rij.map(W1).join(', ') + '.' };
};
/** taken: n children to draw on the left, the tasks on the right; the group draws the lines itself. taak: pool of keys */
const taken = ({ n, h, taak }) => (env) => {
  const got = deal(taak, n, env.ctx, env.tag), gap = 10, rh = Math.floor((h - (n - 1) * gap) / n), pt = '<span data-dk-box style="box-sizing:border-box;width:18px;height:18px;border-radius:50%;background:' + T.ink + ';flex-shrink:0"></span>', fw = Math.min(140, Math.max(rh, 96)), pw = 200;
  return { rows: 0, say: [], key: [], words: got.map(wOf), namen: 'De taken, van boven naar beneden: ' + got.map(wOf).join(', ') + '.', html: `<div style="display:flex;flex-direction:column;gap:${gap}px;width:${V}px;flex-shrink:0">${got.map((q) => `<div style="display:flex;align-items:center;justify-content:space-between;width:${V}px;height:${rh}px"><div style="display:flex;align-items:center;gap:8px">${leeg(fw, rh)}${lijntje(130, rh)}${pt}</div><div style="display:flex;align-items:center;gap:8px">${pt}${cell(pic(pOf(q), pw - 14, rh - 10), `width:${pw}px;height:${rh}px;padding:3px`, 'data-vk-look="1"')}</div></div>`).join('')}</div>` };
};
/** route: a wide box; the child draws the way from a (lower left) to b (upper right); wat: small pictures below, to draw on the way */
const route = ({ h, a, b, wat: pool = [], n = 5 }) => (env) => { const wat = pool.length ? deal(pool, n, env.ctx, env.tag) : []; return vrij(() => ({ html: `<div style="display:flex;flex-direction:column;gap:12px;width:${V}px;height:${h}px;flex-shrink:0"><div data-dk-box data-vk-draw="1" class="vk-draw" style="width:${V}px;flex:1 1 auto;display:flex;justify-content:space-between;border-style:solid;padding:10px;box-sizing:border-box"><div style="align-self:flex-end">${pic(a, 104, 104, again)}</div><div style="align-self:flex-start">${pic(b, 104, 104, again)}</div></div>${wat.length ? `<div style="display:flex;justify-content:space-between;width:${V}px;height:92px;flex-shrink:0">${wat.map((q) => cell(pic(pOf(q), 104, 82, again), `width:${Math.floor((V - (wat.length - 1) * 12) / wat.length)}px;height:92px;padding:3px;${soft}`)).join('')}</div>` : ''}</div>`, words: ['route'].concat(wat.map(wOf)), namen: wat.length ? 'Onderaan, van links naar rechts: ' + wat.map(wOf).join(', ') + '.' : '' }))(env); };
/** stemblad: n choices, each with ten rings; every child colours one ring */
const stemblad = ({ n, h, keus, k = 10 }) => (env) => {
  const got = deal(keus, n, env.ctx, env.tag), gap = 12, rh = Math.floor((h - (n - 1) * gap) / n);
  return { rows: 0, say: [], key: [], words: got.map(wOf), namen: 'De keuzes, van boven naar beneden: ' + got.map(wOf).join(', ') + '.', html: got.map((q) => row(rh, cell(pic(pOf(q), Math.min(rh, 130) - 10, Math.min(rh, 130) - 10), `width:${Math.min(rh, 130)}px;height:${rh}px;padding:4px`, 'data-vk-look="1"') + `<div data-dk-box style="flex:1 1 auto;height:${rh}px;display:grid;grid-template-columns:repeat(${k / 2},1fr);place-items:center">${Array.from({ length: k }, () => '<span data-dk-box style="box-sizing:border-box;width:34px;height:34px;border:2.5px solid ' + T.ink + ';border-radius:50%;background:#fff"></span>').join('')}</div>`, 12)).join(`<div style="height:${gap}px;flex-shrink:0"></div>`) };
};
/** verdeel: a tray with things above empty plates; the child shares them out by drawing. aantal: numbers for the copies; k children */
const verdeel = ({ h, aantal, k }) => (env) => {
  const v = nr(env), n = aantal[(v - 1) % aantal.length], ph = Math.min(240, Math.floor((h - 150)));
  return { rows: 0, say: [], key: [`${n} koekjes voor ${k} kinderen: ieder krijgt er ${n / k}`], words: [n + ':' + k], namen: '', html: `<div style="display:flex;flex-direction:column;align-items:center;gap:12px;width:${V}px;height:${h}px;flex-shrink:0"><div data-dk-box>${pic('x:koekblad#' + n, 150, 128, again)}</div><div style="display:flex;justify-content:space-between;gap:12px;width:${V}px;flex:1 1 auto">${Array.from({ length: k }, (_, i) => `<div data-dk-box data-vk-draw="1" style="flex:1 1 0;display:flex;flex-direction:column;align-items:center;gap:4px">${pic(['o:tete-noe', 'o:tete-awa', 'o:tete-lea', 'o:tete-karim'][(i + v) % 4], 64, 64, again)}<div data-dk-box style="box-sizing:border-box;width:${Math.min(ph - 70, Math.floor(V / k) - 20)}px;height:${Math.min(ph - 70, Math.floor(V / k) - 20)}px;border:3px solid ${T.ink};border-radius:50%;background:#fff"></div></div>`).join('')}</div></div>` };
};
module.exports = { route, stemblad, verdeel, taken, groep, naam, regels, dagen, hand, medaille, straat, lijntje, leeg, row, nr, soft };
