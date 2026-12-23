/**
 * _fr-world-k-kit.js: the kit of the French grande section pages of « Explorer le monde » (batch fr-world-k, Daily Teaching
 * System, 2026-12-22). The layout, the dealing of copies and the render check come from _fr-lit-k-kit.js (and the Swedish kit
 * under it); every word is French. A page is a list of blocks (choix, tri, juge, dire, ecoute, ordre, tous, relie, dessin …),
 * each with its own bank; pageOf() puts them under each other, numbers the rows on and writes the page « Pour l'enseignant ».
 * The child does not read: every row carries a picture or a small sign, so a child finds « la ligne de l'étoile ».
 */
'use strict';
const K = require('./_fr-lit-k-kit.js');
const A = require('./_sv-p-themes-art.js');          // the scenes and things of sv-world-k and of the preschool themes
const FW = require('./_fr-world-k-art.js');          // what this batch drew
const { SV, FA, T, W, NB, ty, esc, cell, num, svgBox, box, dot, optCell, withRight, spots, makeRng, pairOf } = K;
/**
 * n things of the pool for this copy. The two copies of a pair share nothing when the pool is large enough (deal of the kit
 * below); when it is not, they share as little as the pool allows, never the whole page, and no two of the copies get the same set.
 */
const PLANS = new Map(), SHARED = new Map();
function deal(pool, n, ctx, key, fits = () => true, whole = () => true) {
  const id = `${key}|${n}|${pool.map((x) => JSON.stringify(x)).join()}`;
  if (!PLANS.has(id)) { if (pool.length >= 2 * n) try { return K.deal(pool, n, ctx, key, fits, whole || undefined); } catch (e) { /* too many of one kind: the way below */ } PLANS.set(id, []); }
  const ok = whole || (() => true), plans = PLANS.get(id), { p, half } = pairOf(ctx), sig = (a) => a.map((x) => pool.indexOf(x)).sort((x, y) => x - y).join();
  for (let i = plans.length; i <= p; i++) {
    const rng = makeRng(`fwk|${key}|${i}|deal`), old = new Set(plans.slice(-2).flat().map(sig)), sets = [];
    for (let tr = 0; tr < (sets.length < 2 ? 8000 : 400) && sets.length < 60; tr++) { const a = []; for (const x of rng.shuffle(pool.slice())) if (a.length < n && fits(x, a)) a.push(x); if (a.length === n && ok(a) && !sets.some((q) => sig(q) === sig(a))) sets.push(a); }
    let best = null;
    for (let a = 0; a < sets.length; a++) for (let b = a + 1; b < sets.length; b++) { const c = sets[b].filter((x) => sets[a].includes(x)).length + ((old.has(sig(sets[a])) ? 1 : 0) + (old.has(sig(sets[b])) ? 1 : 0)) * 0.6; if (!best || c < best[0]) best = [c, sets[a], sets[b]]; }
    if (!best) throw new Error(`fr-world-k: no two copies of ${n} from ${pool.length} (${key})`);
    const [, a, b] = best, both = b.filter((x) => a.includes(x)).length; SHARED.set(key + '|' + n + '/' + pool.length, both);
    // what both copies have never stands in the same row
    let q = b; for (let tr = 0; tr < 60 && q.some((x, j) => a[j] === x); tr++) q = rng.shuffle(b.slice());
    plans.push([a, q]);
  }
  return plans[p][half].slice();
}
/** rows for a table or for two answers: like SV.sorted, and a small pool gives the other copy some of the same things */
function sorted(pools, n, ctx, key, opt) {
  const [mine, a, b] = SV.seats(n, pools.length, ctx, key, opt), cnt = (s, c) => s.filter((x) => x === c).length;
  if (pools.every((q, c) => q.length >= cnt(a, c) + cnt(b, c))) return SV.sorted(pools, n, ctx, key, opt);
  const { p, half } = pairOf(ctx), rng = makeRng(`fwk|${key}|${p}|sorted`), left = pools.map((q, c) => { const s = rng.shuffle(q.slice()), k = cnt(a, c), m = cnt(b, c); if (q.length < Math.max(k, m)) throw new Error('fr-world-k: the pool is too small: ' + key); SHARED.set(key + '|' + n + '/' + pools.map((z) => z.length).join('+'), Math.max(SHARED.get(key + '|' + n + '/' + pools.map((z) => z.length).join('+')) || 0, k + m - q.length)); return half ? s.slice(q.length - m).reverse() : s.slice(0, k); });
  return mine.map((c) => ({ c, x: left[c].shift() }));
}
const V = 675;                                        // the width of the page body

/* ---------------------------------------------------------------- pictures: one key for everything */
/** the Swedish greeting is shorter than « Salut ! »; the gingerbread of the Swedish kitchen is butter biscuit here */
const fr = (s) => String(s).replace(/font-size="15"([^>]*)>Hej!</g, 'font-size="11.5"$1>Hej!<').replace(/>STOPP!?</g, '>STOP' + NB + '!<').replace(/>Hej!</g, '>Salut' + NB + '!<');
/** a child with long hair seen from behind: the cap of hair and the hair on the back were two shapes with skin between them; one shape here */
const NUQUE = /<g transform="translate\(0 (-[\d.]+)\)"><path d="M-([\d.]+),-[\d.]+ Q-([\d.]+),([\d.]+) -([\d.]+),([\d.]+) L[\d.]+,\6 Q[^"]*Z" fill="([^"]+)"[^>]*\/><\/g>(?:<circle[^>]*\/>){3}<path [^>]*\/>/g;
const nuque = (s) => s.replace(NUQUE, (m, hy, a, b, c, d, e, col) => { const r = a / 1.08, q = (x) => (x * r).toFixed(1), P = (z, w, fill) => `<path d="${z}" fill="${fill}" stroke="${w > 1 ? '#3A3530' : 'rgba(58,53,48,.45)'}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; return `<g transform="translate(0 ${hy})" data-fwk-nuque="1">` + P(`M${q(-1.04)},${q(-0.1)} Q${q(-1.12)},${q(-1.1)} 0,${q(-1.1)} Q${q(1.12)},${q(-1.1)} ${q(1.04)},${q(-0.1)} Q${q(1.2)},${q(1.5)} ${q(0.9)},${q(1.75)} L${q(-0.9)},${q(1.75)} Q${q(-1.2)},${q(1.5)} ${q(-1.04)},${q(-0.1)} Z`, 1.2, col) + P(`M${q(-0.4)},${q(0.3)} L${q(-0.46)},${q(1.4)} M0,${q(0.2)} V${q(1.45)} M${q(0.4)},${q(0.3)} L${q(0.46)},${q(1.4)}`, 0.8, 'none') + '</g>'; });
const fullKey = (p) => p.replace(/^su\//, 'sachunterricht/');
const uri = (p) => { const i = p.indexOf('/'), th = p.slice(0, i), n = p.slice(i + 1); return th === 'sachunterricht' ? require('../../../lib/colour-art.js').pageArtUri(th, n) : SV.ART.src(p); };
// (sv-fr-defects-3, 2026-12-23) the drawings of no-world-k that this kit shares: a child in danger does not laugh (s:uro-<scene>), a millipede that is no caterpillar (o:tusenbein)
{ const N5 = require('./_no-world-k-art-5.js'); for (const k of Object.keys(N5.SC)) if (/^uro-/.test(k) && !FW.SC[k]) FW.SC[k] = N5.SC[k]; if (!FW.OBJ.tusenbein) FW.OBJ.tusenbein = N5.OBJ.tusenbein; }
const isScene = (p) => /^s:/.test(p);
/** s:<scene>[#which child] · o:<thing> · f:<family> · t:<tree>-<season> · d:<kind>-<id> (drawings of fr-lit-k) · su/<noun>, theme/<noun> (the library) */
function pic(p0, w, h = w, attrs = '') {
  const p = p0.replace(/~\d+$/, '');            // ~2: the same picture as the lead of another row of the bank
  const sq = Math.floor(Math.min(w, h)), at = attrs ? ' ' + attrs : '';
  if (isScene(p)) {
    const m = /^s:([\w-]+)(?:#(\d+))?$/.exec(p), v = Number(m[2] || 0), q = Math.min(w, h / 0.75), a = Math.floor(q), b = Math.floor(q * 0.75);
    const sable = (s) => (/^p[1-4]$/.test(m[1]) ? s.replace(/#A8653A/g, '#EBCB8B').replace(/#C98A5A/g, '#F6E3B8') : s);
    return `<div data-fwk-pic="${esc(p)}"${at} style="line-height:0;flex-shrink:0">${nuque(/^uro-/.test(m[1]) ? fr(FW.scene(m[1], a, b, v)) : FW.SC[m[1]] ? FW.scene(m[1], a, b, v) : fr(sable(A.SC[m[1]] || A.A0.SC[m[1]] ? A.scene(m[1], a, b, v) : FA.scene(m[1], a, b))))}</div>`;
  }
  if (/^o:/.test(p)) { const [id, arg] = p.slice(2).split('#'); return `<div data-fwk-pic="${esc(p)}"${at} style="line-height:0;flex-shrink:0">${FW.OBJ[id] ? FW.obj(id, sq, arg) : A.OBJ[id] ? A.obj(id, sq) : A.A0.obj(id, sq, arg && Number(arg))}</div>`; }
  if (/^f:/.test(p)) return `<div data-fwk-pic="${esc(p)}"${at} style="line-height:0;flex-shrink:0">${A.A0.family(p.slice(2), Math.floor(Math.min(w, h / 0.74)), Math.floor(Math.min(w, h / 0.74) * 0.74))}</div>`;
  if (/^t:/.test(p)) { const [k, s] = p.slice(2).split('-'); return `<div data-fwk-pic="${esc(p)}"${at} style="line-height:0;flex-shrink:0">${FW.tree(k, s, sq)}</div>`; }
  if (/^d:/.test(p)) return K.pic(p, sq, attrs);
  return `<img class="ws-icon" src="${uri(fullKey(p))}" alt="" data-vk-pic="${esc(fullKey(p))}" style="width:${sq}px;height:${sq}px;display:block;object-fit:contain;flex-shrink:0"${at}>`;
}
const again = 'data-svk-again="1"';
/** the bank of words: key -> [name with its article, picture]; a page names a thing by its key */
const D = {};
const add = (o) => { for (const [k, v] of Object.entries(o)) { if (D[k] && String(D[k]) !== String(v)) throw new Error('fr-world-k: two meanings for ' + k); D[k] = v; } };
const th = (k) => { if (Array.isArray(k)) return k; if (!D[k]) throw new Error('fr-world-k: no word for ' + k); return D[k]; };
const wOf = (k) => th(k)[0], pOf = (k) => th(k)[1];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/* ---------------------------------------------------------------- the parts of a page */
const lookLead = (p, free) => (lpx, rowH, leadW) => cell(pic(p, leadW - 10, rowH - 10, free ? again : ''), 'flex:1 1 0;padding:3px', 'data-vk-look="1"');
const signLead = (id) => SV.leadSign(id);
const pouce = (up, px) => SV.thumb(up, px);
const POUCES = [['pouce levé', (px) => pouce(true, px)], ['pouce baissé', (px) => pouce(false, px)]];

/** wrong pictures for every row, no picture twice on the page (free: a picture may come back in another row) */
function wrongs(items, k, rng, free, i = 0, used = new Set(items.flatMap((q) => [q.lead, pOf(q.r)].filter(Boolean)))) {
  if (i === items.length) return [];
  const pool = rng.shuffle(items[i].x.filter((q) => pOf(q) !== pOf(items[i].r) && (free || !used.has(pOf(q))))), sets = [];
  const go = (at, got) => { if (sets.length > 40) return; if (got.length === k) { sets.push(got); return; } for (let j = at; j < pool.length; j++) go(j + 1, got.concat([pool[j]])); };
  go(0, []);
  for (const set of sets) { const rest = wrongs(items, k, rng, free, i + 1, new Set([...used, ...set.map(pOf)])); if (rest) return [set].concat(rest); }
  return null;
}
const FIXED = { shuffle: (a) => a };
/** which lead the rows have: a picture of the row, or a sign the adult can name */
const heads = (L, env) => { const own = L.every((x) => x.lead); return { own, sg: own ? [] : L.map(() => env.sign()) }; };
const sayer = (own, sg) => (i, s) => (own ? s : K.signSay(sg[i], s));

/** choix: one right picture in each row. bank { say, r, x: [wrong keys], lead?, key? } */
const choix = ({ n, k = 3, bank, h, picMax = 118, leadW, free = false, noms = true }) => (env) => {
  const tag = env.tag, mine = (it) => [it.lead, pOf(it.r)].filter(Boolean);
  const got = deal(bank, n, env.ctx, tag, (x, out) => !out.some((o) => pOf(o.r) === pOf(x.r) || (o.lead && o.lead === x.lead) || (!free && mine(o).some((p) => mine(x).includes(p)))), (half) => !!wrongs(half, k - 1, FIXED, free));
  const wr = wrongs(got, k - 1, env.rng, free), pos = spots(n, k, env.ctx, tag), { own, sg } = heads(got, env), S = sayer(own, sg);
  const o = (q) => ({ w: wOf(q), html: (a, b) => pic(pOf(q), b ? Math.min(a, isScene(pOf(q)) ? 260 : picMax) : a, b ? Math.min(b, picMax) : a, free ? again : '') });
  const L = got.map((it, i) => ({ lead: own ? lookLead(it.lead) : signLead(sg[i]), opts: withRight(o(it.r), env.rng.shuffle(wr[i].map(o)), pos[i]) }));
  return { rows: n, html: SV.rows(L, { k, leadW: leadW || (own ? 128 : 72), avail: h, picMax, wide: true, first: env.first }), say: got.map((it, i) => S(i, it.say)), key: got.map((it) => it.key || wOf(it.r)), words: got.map((it) => it.say + '=' + wOf(it.r)),
    noms: noms ? L.map((r, i) => `${own ? 'Ligne ' + (i + 1 + env.first) : 'Ligne ' + K.SIGNW[sg[i]]} : ${r.opts.map((q) => q.w).join(', ')}.`).join(' ') : '' };
};
/** tri: one ring to colour in each row. cols [id, word, picture key or drawing]; pools[c]: keys or { t: key, say?, key? } */
const tri = ({ n, cols, pools, h, colPx = 72, headH = 118, leadW = 122, sizes = null }) => (env) => {
  const it = (q) => (typeof q === 'string' || Array.isArray(q) ? { t: q } : q);
  const picked = sorted(pools.map((p) => p.map(it)), n, env.ctx, env.tag, sizes ? { sizes } : undefined), C = cols.map(([id, w, p]) => ({ id, w: ty(w), html: (px) => (typeof p === 'function' ? p(px) : pic(p, px * 1.3, px, again)) }));
  return { rows: n, html: SV.table(C, picked.map(({ c, x }) => ({ right: c, w: wOf(x.t), lead: lookLead(pOf(x.t)) })), { leadW, avail: h, headH, colPx, first: env.first }), say: picked.map(({ x }) => x.say || cap(wOf(x.t)) + '.'), key: picked.map(({ c, x }) => (cols[c][3] ? `${wOf(x.t)} ${cols[c][3]}` : `${wOf(x.t)} : ${x.key || cols[c][1].toLowerCase()}`)), words: picked.map(({ c, x }) => wOf(x.t) + '=' + c), noms: '' };
};
/** juge: scenes with two answers under each. bank { p, ok, say, w? }; signs = the two answers (thumbs unless others are given) */
// a picture 's:knuffar#*' shows another child of the cast in every copy: no child of the class is always the one who does wrong
const tourDeRole = (L, env) => { const kidOf = (p) => Number((/#(\d)$/.exec(p) || [])[1]), busy = new Set(L.filter((x) => x.ok).map((x) => kidOf(x.p)).filter((q) => q >= 0)); let q = (SV.noOf(env.ctx) * 3 + [...env.tag].reduce((a, c) => a + c.charCodeAt(0), 0)) % 8; return L.map((x) => { if (!/#\*$/.test(x.p)) return x; while (busy.has(q)) q = (q + 1) % 8; busy.add(q); return { ...x, p: x.p.replace('*', q), w: x.p }; }); };
const juge = ({ n, cols = 2, bank, h, signs = POUCES, signPx = 46, wide = false }) => (env) => {
  const pools = [bank.filter((x) => x.ok), bank.filter((x) => !x.ok)], L = tourDeRole(n === 1 ? [deal(bank, 1, env.ctx, env.tag)[0]] : sorted(pools, n, env.ctx, env.tag).map((z) => z.x), env);
  const gap = 12, r = Math.ceil(n / cols), cw = Math.floor((V - (cols - 1) * gap) / cols), ch = Math.floor((h - (r - 1) * gap) / r), foot = signPx + 12, sq = !isScene(L[0].p);
  const cw2 = wide ? Math.floor((cw - 70) / signs.length) : 70, ih = Math.min(ch - foot - 20, Math.floor((cw - 16) * (sq ? 1 : 0.75))), low = !sq && (ih / 0.75) < cw * 0.62;
  const ans = (x, j, [w, fn], st) => cell(fn(signPx - 6), st, `data-vk-opt="${j}" data-vk-w="${esc(w)}"${(x.ok ? 0 : 1) === j ? ' data-vk-right="1"' : ''}`);
  const cards = L.map((x, i) => { const at = `data-dk-box data-vk-row="${i + env.first}" data-vk-need="1" data-vk-w="${esc(x.w || x.p)}"`, mh = h > 600 ? Math.min(ch, Math.ceil((626 - (r - 1) * gap) / r)) : 0, no = `<span class="vk-num" data-dk-box style="width:30px;height:30px;font-size:17px;line-height:17px">${i + 1 + env.first}</span>`;
    if (low) { const aw = wide ? 112 : 66, H = Math.min(ch - 16, Math.floor((cw - aw - 24) * 0.75)); return `<div class="vk-cell vk-white" ${at} style="gap:8px;padding:6px;justify-content:space-between;height:${Math.max(H + 14, mh)}px">${pic(x.p, H / 0.75, H)}<div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:${aw}px;flex-shrink:0">${no}${signs.map((s, j) => ans(x, j, s, `width:${aw}px;height:${signPx + 4}px;padding:2px;flex-shrink:0`)).join('')}</div></div>`; }
    return `<div class="vk-cell vk-white" ${at} style="flex-direction:column;gap:6px;padding:7px;justify-content:space-between;min-height:${mh}px">${pic(x.p, cw - 16, ih, sq ? '' : '')}<div style="display:flex;align-items:center;gap:${wide ? 8 : 14}px;width:100%;justify-content:center">${no}${signs.map((s, j) => ans(x, j, s, `flex:0 0 ${cw2}px;height:${signPx + 4}px;padding:2px`)).join('')}</div></div>`; }).join('');
  return { rows: n, html: `<div data-vk-zone="cards" style="display:grid;grid-template-columns:repeat(${cols},minmax(0,1fr));gap:${gap}px;width:${V}px">${cards}</div>`, say: L.map((x) => x.say), key: L.map((x) => signs[x.ok ? 0 : 1][0] + (x.key ? ' (' + x.key + ')' : '')), words: L.map((x) => x.say), noms: '' };
};
/** dire: a spoken sentence per row, thumb up or thumb down. bank { t, ok, lead?, key? } */
const dire = ({ n, bank, h, signs = POUCES, leadW, picMax = 60 }) => (env) => {
  const pools = [bank.filter((x) => x.ok), bank.filter((x) => !x.ok)], L = sorted(pools, n, env.ctx, env.tag).map((z) => z.x), { own, sg } = heads(L, env), S = sayer(own, sg);
  return { rows: n, html: SV.rows(L.map((x, i) => ({ lead: own ? lookLead(x.lead) : signLead(sg[i]), opts: signs.map(([w, fn], j) => ({ w, right: (x.ok ? 0 : 1) === j, html: (px) => fn(Math.min(px, picMax)) })) })), { k: signs.length, avail: h, leadW: leadW || (own ? 150 : 90), first: env.first, picMax: picMax + 10 }), say: L.map((x, i) => S(i, x.t)), key: L.map((x) => signs[x.ok ? 0 : 1][0] + (x.key ? ' (' + x.key + ')' : '')), words: L.map((x) => x.t), noms: '' };
};
/** the same picture for the eye: globe~2 is the globe again, spraysol the same bottle on the floor */
const meme = (p) => String(p || '').replace(/~\d+$/, '').replace(/^o:spraysol$/, 'o:spray');
/** ecoute: a question and k spoken answers; the child circles the number. bank { q, r, x: [..], lead? } */
const ecoute = ({ n, k = 3, bank, h, leadW }) => (env) => {
  const got = deal(bank, n, env.ctx, env.tag, (x, out) => !out.some((o) => (o.lead && meme(o.lead) === meme(x.lead)) || o.r === x.r || (o.g && o.g === x.g))), pos = spots(n, k, env.ctx, env.tag), { own, sg } = heads(got, env), S = sayer(own, sg);
  const three = got.map((q, i) => { const a = env.rng.shuffle(q.x.slice()).slice(0, k - 1); a.splice(pos[i], 0, q.r); return a; });
  return { rows: n, html: SV.rows(got.map((q, i) => ({ lead: own ? lookLead(q.lead) : signLead(sg[i]), opts: SV.numOpts(k, pos[i]) })), { k, leadW: leadW || (own ? 150 : 78), avail: h, first: env.first }), say: got.map((q, i) => S(i, `${q.q}\n    ${three[i].map((s, j) => `${j + 1} : ${s}`).join(' · ')}`)), key: got.map((q, i) => `numéro ${pos[i] + 1}, ${q.r}`), words: got.map((q) => q.q), noms: '' };
};
/** ordre: number the pictures. seqs: stories [{ w, p }]; one of them for this copy; shown so that nothing stands at its own place */
const ordre = ({ seqs, cols, h, last = '', given = 0, nr }) => (env) => {
  // four, three, two, one is no puzzle: the child would only count backwards
  const v = SV.noOf(env.ctx), q = seqs[(v - 1) % seqs.length], seq = q.s || q, n = seq.length, der = SV.deranged(n).filter((a) => { const l = a.filter((x) => x >= given); return l.length < 3 || l.some((x, i) => i && x > l[i - 1]); }), shown = der[(n > 3 ? (v - 1) * 5 + env.tag.length : v + env.tag.length) % der.length];
  // a strip of pictures above numbered rows has its own circled number, and the teacher's page names the pictures from left to right
  const total = n + (last ? 1 : 0), c = cols || Math.min(total, 3), bande = c >= 4 && h <= 250, nb = nr === undefined ? env.first > 0 || bande : nr, B = V - (nb ? 42 : 0), r = Math.ceil(total / c), gap = nb ? 8 : 12, cw = Math.floor((B - (c - 1) * gap) / c), ch = Math.floor((h - (r - 1) * gap) / r), ph = Math.min(ch - 66, Math.floor((cw - 14) * (isScene(seq[0].p) ? 0.75 : 1)));
  // given: the first numbers are printed already (the seasons go round, so the page says where to begin)
  const cells = shown.map((ix, j) => { const im = `<div style="display:flex;align-items:center;justify-content:center;width:${cw - 14}px;height:${ph}px">${pic(seq[ix].p, cw - 14, ph, again)}</div>`, st = 'flex-direction:column;gap:6px;padding:5px'; return ix < given ? cell(im + `<span class="vk-box" data-dk-box data-fwk-given="${ix + 1}" style="display:flex;align-items:center;justify-content:center;font-weight:700;font-size:26px;line-height:26px">${ix + 1}</span>`, st) : optCell(im + box, j, { w: seq[ix].w, right: true, order: ix + 1 }, st); });
  const grid = `<div class="vk-row" data-vk-row="${env.first}" data-vk-need="${n - given}" style="display:grid;grid-template-columns:repeat(${c},1fr);grid-auto-rows:${h > 600 ? Math.max(ph + 64, Math.min(ch, Math.ceil((626 - (r - 1) * gap) / r))) : ph + 64}px;gap:${gap}px;width:${B}px;flex-shrink:0">${cells.join('')}${last ? cell(`<span class="vk-small" style="position:absolute;left:10px;top:6px">${esc(ty(last))}</span>`, 'border:2.5px dashed ' + T.coral, 'data-vk-draw="1"', 'vk-draw') : ''}</div>`;
  return { rows: 1, html: nb ? `<div data-fwk-nr="${env.first + 1}" style="display:flex;align-items:center;gap:6px;width:${V}px;flex-shrink:0">${num(env.first + 1)}${grid}</div>` : grid, say: q.say ? [q.say] : [], key: [seq.map((x, i) => `${i + 1}, ${x.w}`).join(' · ')], words: [shown.map((ix) => seq[ix].w).join('>')], noms: nb ? `Images de la ligne ${env.first + 1}, de gauche à droite : ${shown.map((ix) => seq[ix].w).join(', ')}.` : '', order: true };
};
/** tous: circle every picture that fits. yes / no: keys; need of the first, the rest of the others */
const tous = ({ need, n, cols, yes, no, h, say, picMax = 112, words = false }) => (env) => {
  const Y = deal(yes, need, env.ctx, env.tag + 'o'), N = deal(no, n - need, env.ctx, env.tag + 'n'), ord = env.rng.shuffle(Y.map((x) => [x, true]).concat(N.map((x) => [x, false])));
  const gap = 10, r = Math.ceil(n / cols), cw = Math.floor((V - (cols - 1) * gap) / cols), ch = Math.floor((h - (r - 1) * gap) / r), px = Math.min(picMax, cw - 12, ch - 10), sc = isScene(pOf(ord[0][0]));
  const cells = ord.map(([x, ok], j) => optCell(pic(pOf(x), sc ? cw - 12 : px, sc ? ch - 12 : px), j, { w: wOf(x), right: ok }, `height:${(sc ? Math.min(ch - 12, Math.floor((cw - 12) * 0.75)) : px) + 12}px;padding:4px`)).join('');
  return { rows: 1, html: `<div class="vk-row" data-vk-row="${env.first}" data-vk-need="${need}" style="display:grid;grid-template-columns:repeat(${cols},minmax(0,1fr));gap:${gap}px;width:${V}px;flex-shrink:0">${cells}</div>`, say: say ? [say] : [], key: [Y.map(wOf).join(', ')], words: Y.map(wOf), noms: ord.map(([x]) => wOf(x)).join(', ') + '.' };
};
/** relie: draw a line from each picture on the left to its partner on the right. pairs { l, r, say? } */
/** pas(x, out): true = this pair never stands on one page with those (two rules would be right for one picture) */
const relie = ({ n, pairs, h, picMax = 104, rw = 0, fixe = false, pas = null, nomme = false }) => (env) => {
  const got = fixe ? K.pairRng(env.ctx, env.tag + SV.noOf(env.ctx)).shuffle(pairs.slice()).slice(0, n) : deal(pairs, n, env.ctx, env.tag, (x, out) => !out.some((o) => pOf(o.r) === pOf(x.r) || pOf(o.l) === pOf(x.l) || (pas && pas(x, o)))), der = SV.deranged(n), v = SV.noOf(env.ctx), shown = der[(v * 5 + 1) % der.length];
  const gap = 10, rh = Math.floor((h - (n - 1) * gap) / n), px = Math.min(picMax, rh - 10), pt = '<span data-dk-box data-fwk-dot="1" style="box-sizing:border-box;width:18px;height:18px;border-radius:50%;background:' + T.ink + ';flex-shrink:0"></span>', L = 214, RW = rw || 214;
  const one = (q, w) => pic(pOf(q), isScene(pOf(q)) ? w - 14 : px, isScene(pOf(q)) ? rh - 10 : px);
  const html = got.map((g, i) => { const q = got[shown[i]]; return `<div style="display:flex;align-items:center;justify-content:space-between;width:${V}px;height:${rh}px"><div style="display:flex;align-items:center;gap:10px">${num(i + 1 + env.first)}${cell(one(g.l, L), `width:${L}px;height:${rh}px;padding:3px`, `data-vk-look="1"`)}${pt}</div><div style="display:flex;align-items:center;gap:10px">${pt}${optCell(one(q.r, RW), i, { w: wOf(q.r), right: true, order: shown[i] + 1 }, `width:${RW}px;height:${rh}px;padding:3px`)}</div></div>`; }).join('');
  return { rows: n, html: `<div data-vk-row="${env.first}" data-vk-need="${n}" data-fwk-link="1" style="display:flex;flex-direction:column;gap:${gap}px;width:${V}px;flex-shrink:0">${html}</div>`, say: got.map((g) => g.say || cap(wOf(g.l)) + '.'), key: got.map((g) => `${wOf(g.l)} : ${wOf(g.r)}`), words: got.map((g) => wOf(g.l)).concat(shown.join('')), noms: nomme ? `À droite, de haut en bas : ${shown.map((ix) => wOf(got[ix].r)).join(', ')}.` : '' };
};
/** dessin: dashed boxes to draw in; the words in them are for the adult, the child hears them */
const dessin = ({ labs = [''], h }) => () => ({ rows: 0, html: labs.length === 1 ? K.draw(labs[0], h) : K.drawRow(labs, h), say: [], key: [], words: [], noms: '' });
/** libre: html of its own. fn(env) -> { html, rows?, say?, key?, words?, noms? } */
const libre = (fn) => (env) => ({ rows: 0, say: [], key: [], words: [], noms: '', ...fn(env) });

/* ---------------------------------------------------------------- the page */
const L_ATT = 'Attention', L_PARLER = 'Pour parler ensemble', L_SAVOIR = 'Bon à savoir';
/**
 * spec: { titre, but, savoir?, attention?, lv: [level 1, 2, 3] }; a level: { faire, blocs: [..], parler?, attention?, noms?: false, cle? }.
 * titre: the title of the teacher's page (one, or one per level).
 */
// spec.sans: signs that name a thing of this page (no ball sign beside a page of balloons)
const pageOf = (mode, spec) => (level, rng, ctx) => {
  const L = spec.lv[level - 1], sg = K.signs(6, ctx, mode + level).filter((q) => !(spec.sans || []).includes(q)); let first = 0, at = 0;
  const out = L.blocs.map((b, i) => { const env = { ctx, rng, level, tag: `fwk-${mode}-${level}-${i}`, first, sign: () => { if (at >= sg.length) throw new Error('fr-world-k: too many signs on ' + mode); return sg[at++]; } }; const r = b(env); first += r.rows; return r; });
  const say = out.flatMap((r) => (r.rows ? r.say : [])), key = [].concat(...out.map((r) => r.key)), keyed = []; { let q = 0; out.forEach((r) => { if (!r.key.length) return; const n = first > 1 && r.rows && r.key.length === r.rows && !r.order; keyed.push(n ? r.key.map((s, i) => `${q + i + 1} : ${s}`).join(' · ') : r.key.join('\n')); q += r.rows; }); }
  let from = 0; const lines = [];
  out.forEach((r) => { (r.say || []).forEach((s, i) => lines.push(first > 1 && r.say.length === r.rows ? `${from + i + 1}. ${s}` : s)); from += r.rows; });
  const titre = [].concat(spec.titre)[Math.min(level, [].concat(spec.titre).length) - 1], noms = L.noms === false ? '' : typeof L.noms === 'string' ? L.noms : out.map((r) => r.noms).filter(Boolean).join(' ');
  return K.page(titre, out.map((r) => r.html).join(''), { mots: out.flatMap((r) => r.words) }, [
    { label: K.BUT, text: [].concat(spec.but)[Math.min(level, [].concat(spec.but).length) - 1] },
    { label: K.FAIRE, text: typeof L.faire === 'function' ? L.faire(SV.noOf(ctx)) : L.faire },
    noms && { label: K.NOMS, text: noms, small: true },
    lines.length && { label: K.LIRE, text: lines.join('\n'), aloud: true },
    (key.length || L.cle) && { label: K.CLE, text: [key.length ? keyed.join('\n') + '.' : '', L.cle].filter(Boolean).join('\n'), small: true },
    (L.attention || spec.attention) && { label: L_ATT, text: L.attention || spec.attention, small: true },
    L.parler && { label: L_PARLER, text: L.parler, small: true },
    (L.savoir || spec.savoir) && { label: L_SAVOIR, text: L.savoir || spec.savoir, small: true },
  ]);
};

/* ---------------------------------------------------------------- render check */
function fwkVerifyInPage() {
  const f = [], R = document.querySelector('[data-dk^="svk-fr-"]'); if (!R) return ['no root'];
  const rect = (e) => e.getBoundingClientRect(), rb = rect(R);
  R.querySelectorAll('[data-fwk-pic]').forEach((e) => { const s = e.querySelector('svg'); if (!s) { f.push('an empty picture ' + e.dataset.fwkPic); return; } const b = rect(s); if (b.width < 46 || b.height < 46) f.push(`a drawing ${Math.round(b.width)} x ${Math.round(b.height)}: ${e.dataset.fwkPic}`); const c = e.closest('.vk-cell'); if (c) { const p = rect(c); if (b.right > p.right + 1.5 || b.left < p.left - 1.5 || b.bottom > p.bottom + 1.5 || b.top < p.top - 1.5) f.push('a drawing leaves its cell: ' + e.dataset.fwkPic); } });
  const seen = {}; R.querySelectorAll('[data-vk-opt] [data-fwk-pic], [data-vk-look] [data-fwk-pic]').forEach((e) => { if (e.hasAttribute('data-svk-again')) return; const k = e.dataset.fwkPic; if (seen[k]) f.push('a drawing twice: ' + k); seen[k] = 1; });
  R.querySelectorAll('[data-vk-opt], .vk-cell, .vk-draw').forEach((e) => { const b = rect(e); if (b.right > rb.right + 1 || b.left < rb.left - 1) f.push('a box leaves the page side'); });
  const kids = [...R.children].filter((e) => e.tagName !== 'STYLE').map(rect); for (let i = 1; i < kids.length; i++) if (kids[i].top < kids[i - 1].bottom - 1) f.push('two parts of the page overlap');
  if (kids.length && Math.max(...kids.map((r) => r.bottom)) - Math.min(...kids.map((r) => r.top)) > 742) f.push('the page is too high');
  return f;
}
const verify = async (p) => [].concat(await K.verify(p), await p.evaluate(fwkVerifyInPage));
const root = (mode, fn, lv, ctx) => SV.buildMode('fr-w-' + mode, fn, lv, ctx);

module.exports = { ...K, deal, sorted, SHARED, V, A, FW, pic, isScene, D, add, th, wOf, pOf, cap, again, lookLead, signLead, pouce, POUCES, choix, tri, juge, dire, ecoute, ordre, tous, relie, dessin, libre, pageOf, verify, fwkVerifyInPage, root, fr };
