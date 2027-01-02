/**
 * _es-temas-1-base.js: the blocks of the kit of batch temas-1 of Spanish for Mexico (1.º and 2.º de preescolar, Daily Teaching System,
 * 2027-01-02). Made from _it-world-k-kit.js by mk-kit.js of the batch folder: same layout, every word Spanish. e: = the drawings of this
 * batch (_es-temas-1-dibujos.js); all other letters as in the Italian kit.
 */
'use strict';
/* the signs of the rows with their Spanish names; layout functions of _it-lit-k-kit.js are used as they are */
const IT = require('./_it-lit-k-kit.js');
const SIGNW = { stjarna: 'Fila de la estrella', moln: 'Fila de la nube', hjarta: 'Fila del corazón', boll: 'Fila de la pelota', lov: 'Fila de la hoja', mane: 'Fila de la luna', draape: 'Fila de la gota', trekant: 'Fila del triángulo' };
const SIGNRE = { stjarna: /estrella/i, moln: /nube/i, hjarta: /coraz/i, boll: /pelota/i, lov: /\bhoja|flor|planta/i, mane: /\bluna/i, draape: /gota|lluvia|agua/i, trekant: /triángulo/i };
const NK = { ...IT, root: (mode, fn, lv, ctx) => IT.SV.buildMode('es-' + mode, fn, lv, ctx), verify: IT.SV.verify, SIGNW, SIGNRE, signSay: (id, s) => `${SIGNW[id]}: ${s}`, ty: (s) => String(s).replace(/'/g, '’').replace(/(\d) (niños|niñas|años|minutos|días|fichas|dedos|veces|cosas)/g, '$1\u00a0$2'),
  signs: (n, ctx, key, ban = []) => { const l = [...IT.SV.signsFor(6, ctx, key), 'draape', 'trekant'].filter((id) => !ban.some((w) => SIGNRE[id].test(w))); if (l.length < n) throw new Error('es-temas-1: no signs left for ' + key); return l.slice(0, n); } };
const V5 = require('./_fi-lit-k-viisi.js');
const A = require('./_sv-p-themes-art.js');          // scenes and things of sv-world-k and of the preschool themes
const FW = require('./_fr-world-k-art.js');          // drawings of fr-world-k
const MY = require('./_no-world-k-art.js'), NLK = require('./_nl-world-k-art.js');   // x: what this batch drew, and what the Dutch sister batch drew
const OMA = require('./_fi-world-ky-art.js'), KSA = require('./_fi-world-ks-art.js'), EGN = require('./_da-world-k-art.js'), MIE = require('./_it-world-k-disegni.js'), ESA = require('./_es-temas-1-dibujos.js');   // k:, j:, g:, i:
const LAZY = { n: () => [require('./_nl-world-1-art.js'), require('./_nl-world-2-art.js'), require('./_nl-world-3-art.js')], m: () => [require('./_no-world-1-art.js'), require('./_no-world-2-art.js')], q: () => [require('./_no-world-3-art.js')], w: () => [require('./_sv-world-1-art.js'), require('./_sv-world-2-art.js'), require('./_sv-world-3-art.js')] };
const { SV, T, W, NB, esc } = NK, { cell, box, dot, optCell, withRight, makeRng, pairOf, num } = SV;
const ty = (s) => NK.ty(s);
/** a title in two parts: a part stays on one line when it is short enough (26 letters fit), else it may break at every space */
const brk = (t) => NK.brk(t);
const V = 675;
/** a drawing of its own: the svg of a view box, w x h */
const svgBox = (w, h, vb, inner) => SV.svgBox(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}" style="display:block" data-lcs-prim="ns-art">${inner}</svg>`);

/* ---------------------------------------------------------------- dealing (the way of _fr-world-k-kit.js) */
/** n things of the bank for this copy; over five copies a thing comes back as seldom as the bank allows (at most twice when it is big enough) */
const SHARED = new Map(), MEMO = new Map();
function deal(pool, n, ctx, key, fits = () => true, whole = () => true) {
  if (pool.length === n) return vasteBeurt(pool, n, SV.noOf(ctx), key);
  SHARED.set(key, Math.max(SHARED.get(key) || 0, Math.ceil(5 * n / pool.length)));
  return V5.deal(pool, n, ctx, 'itw|' + key, fits, whole || (() => true));
}
/* where the answers stand: every copy of a level has a pattern of its own (also copies 1 and 3), never all in one place */
const CHAINS = new Map();
function chain(id, list, v) {   // the v-th of a row of patterns: the last four are never repeated, the next one differs in at least half of its rows
  if (!CHAINS.has(id)) { const all = makeRng('itw|' + id + '|at').shuffle(list.slice()), out = [], far = (a, b) => a.filter((x, i) => x !== b[i]).length; const n = all[0].length;
    for (let i = 0; out.length < Math.max(60, 2 * all.length); i++) { const m = Math.min(4, all.length - 1), back = m ? out.slice(-m) : [], left = all.filter((x) => !back.includes(x)), use = new Map(all.map((x) => [x, out.filter((y) => y === x).length])); left.sort((a, b) => use.get(a) - use.get(b)); const good = left.filter((x) => !out.length || far(x, out[out.length - 1]) >= Math.ceil(n / 2)); const lo = use.get(left[0]); out.push((good.filter((x) => use.get(x) <= lo + 1)[0]) || left[0]); }
    CHAINS.set(id, out); }
  const c = CHAINS.get(id); return c[(v - 1) % c.length];
}
const ORDER3 = [[0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
const allVec = (n, k) => { let L = [[]]; for (let i = 0; i < n; i++) L = L.flatMap((x) => Array.from({ length: k }, (_, j) => x.concat(j))); return L; };
function spots(n, k, ctx, key) {
  if (n >= 3) return V5.spots(n, k, ctx, 'itw|' + key);
  const run = (x) => x.some((q, i) => i > 1 && q === x[i - 1] && q === x[i - 2]);
  if (n === 1) { const v = SV.noOf(ctx), b = Math.floor((v - 1) / k); return [makeRng(`itw|${key}|${b}|one`).shuffle(Array.from({ length: k }, (_, j) => j))[(v - 1) % k]]; }
  const L = allVec(n, k).filter((x) => { const c = Array.from({ length: k }, (_, j) => x.filter((q) => q === j).length); return Math.max(...c) - Math.min(...c) <= 1 + (n < k ? 0 : 0) && Math.max(...c) <= Math.ceil(n / k) && !run(x); });
  return chain(`${key}|${n}|${k}`, L, SV.noOf(ctx));
}
/** rows for a table: pools[c] = what belongs to column c -> [{ c, x }] */
const sorted = (pools, n, ctx, key) => { SHARED.set(key, Math.max(SHARED.get(key) || 0, Math.ceil(5 * n / pools.reduce((a, q) => a + q.length, 0)))); return V5.sorted(pools, n, ctx, 'itw|' + key); };

/* ---------------------------------------------------------------- pictures: one key for everything */
const WORDS = [
  [/^SAPONE$/, 'JABÓN'], [/^FARINA$/, 'HARINA'], [/^LATTE$/, 'LECHE'], [/^COLLA$/, 'PEGA'], [/^ZUCCHERO$/, 'AZÚCAR'], [/^BURRO$/, 'MANTEQUILLA'], [/^MIELE$/, 'MIEL'],
  [/^STOPP?!?$|^STOP\s?!$|^SEIS$/, 'STOP'], [/^Hej!$|^Hoi!$|^Hei!$|^Bonjour\s?!$|^Salut\s?!$|^Goddag!$/, '¡Hola!'], [/^SCHOOL$|^ÉCOLE$|^SKOLA$|^SKOLE$|^KOULU$/i, 'ESCUELA'],
  [/^MJÖLK$|^LAIT$|^MELK$|^MAITO$|^MÆLK$/, 'LECHE'], [/^MAT$|^WINKEL$|^BUTIKK?$|^KAUPPA$/, 'TIENDA'], [/^LIJM$|^LIM$|^LIIMA$|^COLLE$/, 'PEGAMENTO'], [/^BIEB$|^BIBLIOTEKE?T?$|^KIRJASTO$|^BIBLIOTHÈQUE$/, 'LIBROS'],
  [/^HAVER$|^HAVRE$|^KAURA$/, 'AVENA'], [/^TVÅL$|^ZEEP$|^SÅPE$|^SAIPPUA$|^SÆBE$|^SAVON$/, 'JABÓN'], [/^MEEL$|^FARINE$|^MEL$|^JAUHO$/, 'HARINA'], [/^KRANT$|^AVIS$|^LEHTI$|^JOURNAL$/, 'NOTICIAS'],
  [/^BANANE[NR]$|^BANAANIT$/, 'PLÁTANOS'], [/^FÄRG$|^VERF$|^MALING$|^MAALI$|^PEINTURE$/, 'PINTURA'], [/^HJÄLP!$|^HELP!$|^HJELP!$|^APUA!$|^HJÆLP!$/, '¡AYUDA!'], [/^KLICK$|^KLIKK?$/, 'CLIC'], [/^OLJA$|^OLIE$|^OLJE$|^ÖLJY$|^HUILE$/, 'ACEITE'],
  [/^papier$|^papir$|^paperi$/i, 'papel'], [/^suiker$|^sukker$|^sokeri$|^sucre$/i, 'azúcar'], [/^LÄÄKE$|^MEDISIN$|^MEDICIN$|^MEDICAMENTS?$/, 'MEDICINA'], [/^EI!?$|^NEI!?$|^NEJ!?$|^NEE!?$|^NON\s?!?$/, 'NO'], [/^JA!?$|^OUI\s?!?$|^KYLLÄ!?$|^JOO!?$/, 'SÍ']];
const enEspanol = (s) => String(s)
  // a Spanish word that is longer than the word it replaces is set smaller, so that it stays on its bag or bottle
  .replace(/<text([^>]*)>([^<>]+)<\/text>/g, (m, at, t) => { for (const [a, b] of WORDS) if (a.test(t.trim())) { const q = Math.max(0.55, Math.min(1, (t.trim().length + 0.3) / b.length)); return `<text${q < 0.9 ? at.replace(/(font-size[=:]\s*"?)([\d.]+)/, (x, p, n) => p + Math.max(9, n * q).toFixed(1) + (n * q < 9 ? `" textLength="${(b.length * 0.66 * n * q).toFixed(1)}" lengthAdjust="spacingAndGlyphs` : '')) : at}>${b}</text>`; } return m; })
  .replace(/>([^<>]+)</g, (m, t) => { for (const [a, b] of WORDS) if (a.test(t.trim())) return '>' + b + '<'; return m; });
/** a child with long hair seen from behind: one shape of hair (the way of _fr-world-k-kit.js) */
const NEK = /<g transform="translate\(0 (-[\d.]+)\)"><path d="M-([\d.]+),-[\d.]+ Q-([\d.]+),([\d.]+) -([\d.]+),([\d.]+) L[\d.]+,\6 Q[^"]*Z" fill="([^"]+)"[^>]*\/><\/g>(?:<circle[^>]*\/>){3}<path [^>]*\/>/g;
const nek = (s) => s.replace(NEK, (m, hy, a, b, c, d, e, col) => { const r = a / 1.08, q = (x) => (x * r).toFixed(1), P = (z, w, fill) => `<path d="${z}" fill="${fill}" stroke="${w > 1 ? '#3A3530' : 'rgba(58,53,48,.45)'}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; return `<g transform="translate(0 ${hy})">` + P(`M${q(-1.04)},${q(-0.1)} Q${q(-1.12)},${q(-1.1)} 0,${q(-1.1)} Q${q(1.12)},${q(-1.1)} ${q(1.04)},${q(-0.1)} Q${q(1.2)},${q(1.5)} ${q(0.9)},${q(1.75)} L${q(-0.9)},${q(1.75)} Q${q(-1.2)},${q(1.5)} ${q(-1.04)},${q(-0.1)} Z`, 1.2, col) + P(`M${q(-0.4)},${q(0.3)} L${q(-0.46)},${q(1.4)} M0,${q(0.2)} V${q(1.45)} M${q(0.4)},${q(0.3)} L${q(0.46)},${q(1.4)}`, 0.8, 'none') + '</g>'; });
const has = (o, k) => o && Object.prototype.hasOwnProperty.call(o, k);
/** the drawing behind a key: { sc: a scene 160 x 120 or a thing 100 x 100, svg() } */
const FIND = {};
function find(p) {
  if (FIND[p]) return FIND[p]; const m = /^([a-z]):([\w-]+)(?:#(.+))?$/.exec(p); if (!m) return null;
  const [, L, k, arg] = m, v = Number(arg || 0), out = (sc, svg) => (FIND[p] = { sc, svg });
  if (L === 'x') { if (has(MY.SC, k)) return out(true, () => MY.SC[k](arg)); if (has(MY.OBJ, k)) return out(false, () => MY.OBJ[k](arg)); if (has(NLK.SC, k)) return out(true, () => NLK.SC[k](arg)); if (has(NLK.OBJ, k)) return out(false, () => NLK.OBJ[k](arg)); }
  for (const [q, M] of [['e', ESA], ['i', MIE], ['k', OMA], ['j', KSA], ['g', EGN]]) if (L === q) { if (has(M.SC, k)) return out(true, () => M.SC[k](arg)); if (has(M.OBJ, k)) return out(false, () => M.OBJ[k](arg)); }
  if (L === 's') { if (has(FW.SC, k)) return out(true, () => FW.SC[k](v)); if (has(A.SC, k)) return out(true, () => A.SC[k](v)); if (has(A.A0.SC, k)) return out(true, () => A.A0.SC[k](v)); }
  if (L === 'a') { if (has(A.SC, k)) return out(true, () => A.SC[k](v)); if (has(A.A0.SC, k)) return out(true, () => A.A0.SC[k](v)); if (has(A.OBJ, k)) return out(false, () => A.OBJ[k](arg)); if (has(A.A0.OBJ, k)) return out(false, () => A.A0.OBJ[k](arg && v)); }
  if (L === 'o') { if (has(FW.OBJ, k)) return out(false, () => FW.OBJ[k](arg)); if (has(A.OBJ, k)) return out(false, () => A.OBJ[k](arg)); if (has(A.A0.OBJ, k)) return out(false, () => A.A0.OBJ[k](arg && v)); }
  if (L === 'b') return out(true, null);
  if (LAZY[L]) for (const M of LAZY[L]()) { const sc = M.SC || M.OSC, ow = M.OWN || {}; if (has(sc, k)) return out(true, () => sc[k](v)); if (has(M.OSC, k)) return out(true, () => M.OSC[k](v)); if (has(ow, k)) return out(false, () => ow[k](arg && v)); }
  if (L === 'f' || L === 't' || L === 'd') return out(false, null);
  throw new Error('es-temas-1: no picture ' + p);
}
const kaal = (p) => p.replace(/~\d+$/, '');            // ~2: the same picture as the lead of another row of the bank
const isScene = (p) => { const f = find(kaal(p)); return !!(f && f.sc); };
const fullKey = (p) => p.replace(/^su\//, 'sachunterricht/');
const uri = (p) => { const i = p.indexOf('/'), th = p.slice(0, i), n = p.slice(i + 1); return th === 'sachunterricht' ? require('../../../lib/colour-art.js').pageArtUri(th, n) : SV.ART.src(p); };
const eiKehysta = (s) => s.replace(/<rect x="4"[^>]*\/>/, '');   // a row of signs without its own frame: the card is the frame
function pic(p0, w, h = w, attrs = '') {
  const p = kaal(p0), sq = Math.floor(Math.min(w, h)), at = attrs ? ' ' + attrs : p !== p0 ? ' data-svk-again="1"' : '', f = find(p), wrap = (s) => `<div data-iwk-pic="${esc(p)}"${at} style="line-height:0;flex-shrink:0">${s}</div>`;
  if (!f) return `<img class="ws-icon" src="${uri(fullKey(p))}" alt="" data-vk-pic="${esc(fullKey(p))}" style="width:${sq}px;height:${sq}px;display:block;object-fit:contain;flex-shrink:0"${at}>`;
  if (/^x:rijl#/.test(p)) { const q = Math.floor(Math.min(w, h / 0.27)); return wrap(svgBox(q, Math.floor(q * 0.27), '0 38 160 43', eiKehysta(f.svg()))); }
  if (/^x:rij#/.test(p)) { const q = Math.floor(Math.min(w, h / 0.425)); return wrap(svgBox(q, Math.floor(q * 0.425), '0 26 160 68', eiKehysta(f.svg()))); }   // a row of signs: wide and low, so that each sign stays big
  if (p[0] === 'b') { const q = Math.min(w, h / 0.75); return wrap(NK.NA.scene(p.slice(2), Math.floor(q), Math.floor(q * 0.75))); }
  if (f.sc) { const q = Math.min(w, h / 0.75), a = Math.floor(q), b = Math.floor(q * 0.75); return wrap(`<div data-swk-scene="${esc(p)}" style="line-height:0;border-radius:8px;overflow:hidden"><svg xmlns="http://www.w3.org/2000/svg" width="${a}" height="${b}" viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" style="display:block" data-lcs-prim="ns-art">${nek(enEspanol(f.svg()))}</svg></div>`); }
  if (p[0] === 'f') { const q = Math.min(w, h / 0.74); return wrap(A.A0.family(p.slice(2), Math.floor(q), Math.floor(q * 0.74))); }
  if (p[0] === 't') { const [k, s] = p.slice(2).split('-'); return wrap(FW.tree(k, s, sq)); }
  if (p[0] === 'd') return NK.pic(p, sq, attrs);
  return wrap(svgBox(sq, sq, '0 0 100 100', enEspanol(f.svg())));
}
const again = 'data-svk-again="1"';
/** the bank of words: key -> [name with its article, picture]; a page names a thing by its key */
const D = {};
const add = (o) => { for (const [k, v] of Object.entries(o)) { if (D[k] && String(D[k]) !== String(v)) throw new Error('es-temas-1: two meanings for ' + k); D[k] = v; } };
const th = (k) => { if (Array.isArray(k)) return k; if (!D[k]) throw new Error('es-temas-1: no word for ' + k); return D[k]; };
/** {il bambino|la bambina} in a word or a sentence: the child in the picture decides (figures 2, 3, 4 and 6 of the cast are girls) */
const sx = (t, p) => (typeof t === 'string' && t.includes('{') ? t.replace(/\{([^|{}]*)\|([^|{}]*)\}/g, (_, a, b) => (/[2346]$/.test(String(p || '')) ? b : a)) : t);
const wOf = (k) => sx(th(k)[0], th(k)[1]), pOf = (k) => th(k)[1];
const cap = (s) => (/^[“¿¡]/.test(s) ? s.charAt(0) + s.charAt(1).toUpperCase() + s.slice(2) : s.charAt(0).toUpperCase() + s.slice(1));
/** a spoken list: commas, and semicolons as soon as one of the names has a comma of its own */
const liste = (a) => a.join(a.some((s) => /,/.test(s)) ? '; ' : ', ');

/* ---------------------------------------------------------------- the parts of a page */
const lookLead = (p, free) => (lpx, rowH, leadW) => cell(pic(p, leadW - 10, rowH - 10, free ? again : ''), 'flex:1 1 0;padding:3px', 'data-vk-look="1"');
const duim = (up, px) => SV.thumb(up, px);
const DUIMEN = [['pulgar arriba', (px) => duim(true, px)], ['pulgar abajo', (px) => duim(false, px)]];
function wrongs(items, k, rng, free, i = 0, used = new Set(items.flatMap((q) => [q.lead, pOf(q.r)].filter(Boolean))), seen = new Set()) {
  if (i === items.length) return [];
  const pool = rng.shuffle(items[i].x.filter((q) => pOf(q) !== pOf(items[i].r) && (free || !used.has(pOf(q))))).sort((a, b) => (seen.has(pOf(a)) ? 1 : 0) - (seen.has(pOf(b)) ? 1 : 0)), sets = [];   // a wrong picture that already stood in a row above comes last
  const go = (at, got) => { if (sets.length > 40) return; if (got.length === k) { sets.push(got); return; } for (let j = at; j < pool.length; j++) go(j + 1, got.concat([pool[j]])); };
  go(0, []);
  for (const set of sets) { const rest = wrongs(items, k, rng, free, i + 1, new Set([...used, ...set.map(pOf)]), new Set([...seen, ...set.map(pOf)])); if (rest) return [set].concat(rest); }
  return null;
}
const FIXED = { shuffle: (a) => a };
const heads = (L, env) => { const own = L.every((x) => x.lead); return { own, sg: own ? [] : L.map(() => env.sign()) }; };
const sayer = (own, sg) => (i, s) => (own ? s : NK.signSay(sg[i], s));

/** kies: one right picture in each row. bank { say, r, x: [wrong keys], lead?, key? }. free: a picture may come back in another row; dubbel: how often the same right picture may stand on a page */
const kies = ({ n, k = 3, bank, h, picMax = 118, leadW, free = false, namen = true, dubbel = 1 }) => (env) => {
  const tag = env.tag, mine = (it) => [it.lead, pOf(it.r)].filter(Boolean);
  const got = deal(bank, n, env.ctx, tag, (x, out) => out.filter((o) => pOf(o.r) === pOf(x.r)).length < dubbel && !out.some((o) => (o.lead && o.lead === x.lead) || (o.g && o.g === x.g) || (!free && mine(o).some((p) => mine(x).includes(p)))), (half) => !!wrongs(half, k - 1, FIXED, free));
  let wr = wrongs(got, k - 1, env.rng, free);
  /* no two rows with the same set of pictures (k > 2): the wrong ones are drawn again */
  const sets = () => got.map((it, i) => [it.r, ...wr[i]].map(pOf).sort().join('|')); for (let z = 0; k > 2 && z < 40 && new Set(sets()).size < n; z++) wr = wrongs(got, k - 1, env.rng, free);
  const pos = spots(n, k, env.ctx, tag), { own, sg } = heads(got, env), S = sayer(own, sg);
  const o = (q) => ({ w: wOf(q), html: (a, b) => pic(pOf(q), b ? Math.min(a, isScene(pOf(q)) ? 260 : picMax) : a, b ? Math.min(b, picMax) : a, free ? again : '') });
  const L = got.map((it, i) => ({ lead: own ? lookLead(it.lead) : NK.leadSign(sg[i]), opts: withRight(o(it.r), env.rng.shuffle(wr[i].map(o)), pos[i]) }));
  return { rows: n, html: SV.rows(L, { k, leadW: leadW || (own ? 128 : 72), avail: h, picMax, wide: true, first: env.first }), say: got.map((it, i) => S(i, sx(it.say, it.lead || pOf(it.r)))), key: got.map((it) => it.key || wOf(it.r)), words: got.map((it, i) => `${it.say}${it.lead || ''}=${wOf(it.r)}${pOf(it.r)}@${pos[i]}`),
    namen: namen ? L.map((r, i) => `${own ? 'Fila ' + (i + 1 + env.first) : NK.SIGNW[sg[i]]}: ${liste(r.opts.map((q) => q.w))}.`).join(' ') : '' };
};
/** tabel: one ring to colour in each row. kop [id, word, picture key or drawing]; bak[c]: keys or { t: key, say?, key? } */
const tabel = ({ n, kop, bak, h, colPx = 72, headH = 118, leadW = 122, sizes = null }) => (env) => {
  const it = (q) => (typeof q === 'string' || Array.isArray(q) ? { t: q } : q);
  const picked = sorted(bak.map((p) => p.map(it)), n, env.ctx, env.tag, sizes ? { sizes } : undefined), C = kop.map(([id, w, p]) => ({ id, w: ty(w), html: (px) => (typeof p === 'function' ? p(px) : pic(p, px * 1.3, px, again)) }));
  return { rows: n, html: SV.table(C, picked.map(({ c, x }) => ({ right: c, w: wOf(x.t), lead: lookLead(pOf(x.t)) })), { leadW, avail: h, headH, colPx, first: env.first }), say: picked.map(({ x }) => x.say || cap(wOf(x.t)) + '.'), key: picked.map(({ c, x }) => { const w = wOf(x.t), k = x.key || kop[c][1]; return w === k || w.endsWith(' ' + k) ? w : `${w}${/\?$/.test(w) ? '' : ':'} ${k}`; }), words: picked.map(({ c, x }) => wOf(x.t) + '=' + c), namen: 'Arriba de los círculos, de izquierda a derecha: ' + liste(kop.map((q) => q[1])) + '.' };
};
// a picture 's:knuffar#*' shows another child of the cast in every copy: no child of the class is always the one who does wrong
const omDeBeurt = (L, env) => { const kidOf = (p) => Number((/#[a-z]*(\d)$/.exec(p) || [])[1]), busy = new Set(L.filter((x) => x.ok).map((x) => kidOf(x.p)).filter((q) => q >= 0)); let q = (SV.noOf(env.ctx) * 3 + [...env.tag].reduce((a, c) => a + c.charCodeAt(0), 0)) % 8; return L.map((x) => { if (!/\*$/.test(x.p)) return x; while (busy.has(q)) q = (q + 1) % 8; busy.add(q); return { ...x, p: x.p.replace('*', q), w: x.p }; }).map((x) => ({ ...x, say: sx(x.say, x.p), key: sx(x.key, x.p) })); };
/** oordeel: scenes with two answers under each. bank { p, ok, say, w?, key? }; tekens = the two answers (thumbs unless others are given) */
const oordeel = ({ n, cols = 2, bank, h, tekens = DUIMEN, signPx = 46, wide = false }) => (env) => {
  const pools = [bank.filter((x) => x.ok), bank.filter((x) => !x.ok)], L = omDeBeurt(n === 1 ? [deal(bank, 1, env.ctx, env.tag)[0]] : sorted(pools, n, env.ctx, env.tag).map((z) => z.x), env);
  const gap = 12, r = Math.ceil(n / cols), cw = Math.floor((V - (cols - 1) * gap) / cols), ch = Math.floor((h - (r - 1) * gap) / r), foot = signPx + 12, sq = !isScene(L[0].p);
  const cw2 = wide ? Math.floor((cw - 70) / tekens.length) : 70, ih = Math.min(ch - foot - 20, Math.floor((cw - 16) * (sq ? 1 : 0.75))), low = !sq && (ih / 0.75) < cw * 0.62;
  const ans = (x, j, [w, fn], st) => cell(fn(signPx - 6), st, `data-vk-opt="${j}" data-vk-w="${esc(w)}"${(x.ok ? 0 : 1) === j ? ' data-vk-right="1"' : ''}`);
  const cards = L.map((x, i) => { const at = `data-dk-box data-vk-row="${i + env.first}" data-vk-need="1" data-vk-w="${esc(x.w || x.p)}"`, mh = h > 600 ? Math.min(ch, Math.ceil((626 - (r - 1) * gap) / r)) : 0, no = `<span class="vk-num" data-dk-box style="width:30px;height:30px;font-size:17px;line-height:17px">${i + 1 + env.first}</span>`;
    if (low) { const aw = wide ? 112 : 66, H = Math.min(ch - 16, Math.floor((cw - aw - 24) * 0.75)); return `<div class="vk-cell vk-white" ${at} style="gap:8px;padding:6px;justify-content:space-between;height:${Math.max(H + 14, mh)}px">${pic(x.p, H / 0.75, H)}<div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:${aw}px;flex-shrink:0">${no}${tekens.map((s, j) => ans(x, j, s, `width:${aw}px;height:${signPx + 4}px;padding:2px;flex-shrink:0`)).join('')}</div></div>`; }
    return `<div class="vk-cell vk-white" ${at} style="flex-direction:column;gap:6px;padding:7px;justify-content:space-between;min-height:${mh}px">${pic(x.p, cw - 16, ih)}<div style="display:flex;align-items:center;gap:${wide ? 8 : 14}px;width:100%;justify-content:center">${no}${tekens.map((s, j) => ans(x, j, s, `flex:0 0 ${cw2}px;height:${signPx + 4}px;padding:2px`)).join('')}</div></div>`; }).join('');
  return { rows: n, html: `<div data-vk-zone="cards" style="display:grid;grid-template-columns:repeat(${cols},minmax(0,1fr));gap:${gap}px;width:${V}px">${cards}</div>`, say: L.map((x) => x.say), key: L.map((x) => tekens[x.ok ? 0 : 1][0] + (x.key ? ' (' + x.key + ')' : '')), words: L.map((x) => x.say + '=' + (x.ok ? 0 : 1)), namen: '' };
};
/** klopt: a spoken sentence per row, thumb up or thumb down. bank { t, ok, lead?, key? } */
const klopt = ({ n, bank, h, tekens = DUIMEN, leadW, picMax = 60 }) => (env) => {
  const pools = [bank.filter((x) => x.ok), bank.filter((x) => !x.ok)], L = sorted(pools, n, env.ctx, env.tag).map((z) => z.x), { own, sg } = heads(L, env), S = sayer(own, sg);
  return { rows: n, html: SV.rows(L.map((x, i) => ({ lead: own ? lookLead(x.lead) : NK.leadSign(sg[i]), opts: tekens.map(([w, fn], j) => ({ w, right: (x.ok ? 0 : 1) === j, html: (px) => fn(Math.min(px, picMax)) })) })), { k: tekens.length, avail: h, leadW: leadW || (own ? 150 : 90), first: env.first, picMax: picMax + 10 }), say: L.map((x, i) => S(i, x.t)), key: L.map((x) => tekens[x.ok ? 0 : 1][0] + (x.key ? ' (' + x.key + ')' : '')), words: L.map((x) => x.t + '=' + (x.ok ? 0 : 1)), namen: '' };
};
const zelfde = (p) => String(p || '').replace(/~\d+$/, '');
/** hoor: a question and k spoken answers; the child circles the number. bank { v, r, x: [..], lead? } */
const hoor = ({ n, k = 3, bank, h, leadW }) => (env) => {
  const got = deal(bank, n, env.ctx, env.tag, (x, out) => !out.some((o) => (o.lead && zelfde(o.lead) === zelfde(x.lead)) || o.r === x.r || (o.g && o.g === x.g))), pos = spots(n, k, env.ctx, env.tag), { own, sg } = heads(got, env), S = sayer(own, sg);
  const three = got.map((q, i) => { const a = env.rng.shuffle(q.x.slice()).slice(0, k - 1); a.splice(pos[i], 0, q.r); return a; });
  return { rows: n, html: SV.rows(got.map((q, i) => ({ lead: own ? lookLead(q.lead) : NK.leadSign(sg[i]), opts: SV.numOpts(k, pos[i]) })), { k, leadW: leadW || (own ? 150 : 78), avail: h, first: env.first }), say: got.map((q, i) => S(i, `${sx(q.v, q.lead)}\n    ${three[i].map((s, j) => `${j + 1}: ${s}`).join(' · ')}`)), key: got.map((q, i) => `número ${pos[i] + 1}: ${q.r}`), words: got.map((q) => q.v + '=' + q.r), three: got.map((q, i) => ({ r: q.r, all: three[i] })), namen: '' };
};
/** orde: number the pictures. rijen: stories [{ w, p }] or { say, s }; one of them for this copy; nothing stands at its own place */
/** one number is given and three are free: five copies have five orders of the free three, and the given one stands in another place */
/** an order key never runs exactly backwards */
const KEY3 = ORDER3.filter((a) => a.join() !== '2,1,0');
const friTre = (tag, v) => { const f = chain(tag + '|fri', ORDER3, v).map((x) => x + 1), p = chain(tag + '|plass', [[0], [1], [2], [3]], v)[0], at = p === 3 && f.join() === '3,2,1' ? 1 : p; return f.slice(0, at).concat(0, f.slice(at)); };
const orde = ({ rijen, cols, h, last = '', given = 0, nr, vol = false, namen = true }) => (env) => {
  const v = SV.noOf(env.ctx), q = rijen[(v - 1) % rijen.length], seq = (q.s || q).map((x) => ({ ...x, w: sx(x.w, x.p) })), n = seq.length, der = SV.deranged(n).filter((a) => { const l = a.filter((x) => x >= given); return (l.length < 3 || l.some((x, i) => i && x > l[i - 1])) && l.some((x, i) => i && x < l[i - 1]); }), shown = n === 3 && !given ? chain(env.tag + '|3', KEY3, v) : n - given === 3 && given === 1 ? friTre(env.tag, v) : chain(env.tag + '|' + n + '|' + given, der, v);
  const total = n + (last ? 1 : 0), c = cols || Math.min(total, 3), bande = c >= 4 && h <= 250, nb = nr === undefined ? env.first > 0 || bande || env.nr1 : nr || env.nr1, B = V - (nb ? 42 : 0), r = Math.ceil(total / c), gap = nb ? 8 : 12, cw = Math.floor((B - (c - 1) * gap) / c), ch = Math.floor((h - (r - 1) * gap) / r), ph = Math.min(ch - 66, Math.floor((cw - 14) * (isScene(seq[0].p) ? 0.75 : 1)));
  const cells = shown.map((ix, j) => { const im = `<div style="display:flex;align-items:center;justify-content:center;width:${cw - 14}px;height:${ph}px">${pic(seq[ix].p, cw - 14, ph, again)}</div>`, st = 'flex-direction:column;gap:6px;padding:5px'; return ix < given ? cell(im + `<span class="vk-box" data-dk-box data-iwk-given="${ix + 1}" style="display:flex;align-items:center;justify-content:center;font-weight:700;font-size:26px;line-height:26px">${ix + 1}</span>`, st) : optCell(im + box, j, { w: seq[ix].w, right: true, order: ix + 1 }, st); });
  const grid = `<div class="vk-row" data-vk-row="${env.first}" data-vk-need="${n - given}" style="display:grid;grid-template-columns:repeat(${c},1fr);grid-auto-rows:${h > 600 ? Math.max(ph + 64, Math.min(ch, Math.ceil((626 - (r - 1) * gap) / r))) : vol ? ch : ph + 64}px;gap:${gap}px;width:${B}px;flex-shrink:0">${cells.join('')}${last ? cell('', 'border:2.5px dashed ' + T.coral, 'data-vk-draw="1"', 'vk-draw') : ''}</div>`;
  return { rows: 1, html: nb ? `<div data-iwk-nr="${env.first + 1}" style="display:flex;align-items:center;gap:6px;width:${V}px;flex-shrink:0">${num(env.first + 1)}${grid}</div>` : grid, say: q.say ? [q.say] : [], key: [seq.map((x, i) => `${i + 1}${nb ? ' =' : ':'} ${x.w}`).join(' · ')], words: [shown.map((ix) => seq[ix].w + seq[ix].p).join('>')], namen: namen ? `${nb ? `Fila ${env.first + 1}` : 'Los dibujos'}, de izquierda a derecha: ${liste(shown.map((ix) => seq[ix].w))}.` : '', order: true };
};
/** alle: circle every picture that fits. ja / nee: keys; need of the first, the rest of the others */
const alle = ({ need, n, cols, ja, nee, h, say, picMax = 112, namen = true, vol = false, altijd = [], nee1 = null }) => (env) => { /* nee1: the place of the one wrong picture on each of the five copies */
  const Y = altijd.concat(deal(ja, need - altijd.length, env.ctx, env.tag + 'o')), N = deal(nee, n - need, env.ctx, env.tag + 'n'); const y = env.rng.shuffle(Y.slice()), z = env.rng.shuffle(N.slice()), at = nee1 ? Array.from({ length: n }, (_, j) => (j === nee1[(SV.noOf(env.ctx) - 1) % nee1.length] ? 0 : 1)) : chain(`${env.tag}|alle${n}/${need}`, allVec(n, 2).filter((x) => x.reduce((a, b) => a + b, 0) === need && (n < 5 || need === 1 || !/^1+0+$|^0+1+$/.test(x.join('')))), SV.noOf(env.ctx)), ord = at.map((q) => (q ? [y.shift(), true] : [z.shift(), false]));
  const gap = 10, r = Math.ceil(n / cols), cw = Math.floor((V - (env.first || env.nr1 ? 42 : 0) - (cols - 1) * gap) / cols), ch = Math.floor((h - (r - 1) * gap) / r), px = Math.min(picMax, cw - 12, ch - 10), sc = ord.some(([x]) => isScene(pOf(x))), hc = h > 600 || vol ? ch : (sc ? Math.min(ch - 12, Math.floor((cw - 12) * 0.75)) : px) + 12;
  const cells = ord.map(([x, ok], j) => optCell(pic(pOf(x), isScene(pOf(x)) ? cw - 12 : Math.min(px, hc - 10), isScene(pOf(x)) ? hc - 12 : Math.min(px, hc - 10)), j, { w: wOf(x), right: ok }, `height:${hc}px;padding:4px`)).join(''), B = V - (env.first || env.nr1 ? 42 : 0);
  const grid = `<div class="vk-row" data-vk-row="${env.first}" data-vk-need="${need}" style="display:grid;grid-template-columns:repeat(${cols},minmax(0,1fr));gap:${gap}px;width:${B}px;flex-shrink:0">${cells}</div>`;
  return { rows: 1, html: env.first || env.nr1 ? `<div style="display:flex;align-items:center;gap:6px;width:${V}px;flex-shrink:0">${num(env.first + 1)}${grid}</div>` : grid, say: say ? [say] : [], key: [liste(Y.map(wOf))], words: Y.map(wOf).concat(N.map((x) => '-' + wOf(x))), namen: namen ? (env.first || env.nr1 ? `Fila ${env.first + 1}: ` : '') + (env.first || env.nr1 ? liste(ord.map(([x]) => wOf(x))) : cap(liste(ord.map(([x]) => wOf(x))))) + '.' : '' };
};
/** the same pairs on every copy, in another order: 3 pairs have 6 orders, and neighbours never share the first row */
function vasteBeurt(paren, n, v, tag) { let all = 1; for (let i = 0; i < n; i++) all *= paren.length - i; const seen = [], q = (a) => a.map((x) => paren.indexOf(x)).join(''); for (let k = 0; seen.length < v && k < 400; k++) { const a = makeRng(`itw|${tag}|${k}|vast`).shuffle(paren.slice()).slice(0, n), l = seen[seen.length - 1]; if (seen.length < Math.min(6, all) && seen.some((b) => q(b) === q(a))) continue; if (l && l[0] === a[0] && all > 2 && k < 300) continue; seen.push(a); } return seen[v - 1] || seen[(v - 1) % seen.length]; }
/** lijn: draw a line from each picture on the left to its partner on the right. paren { l, r, say? }; niet(x, o): never together */
const lijn = ({ n, paren, h, picMax = 104, rw = 0, vast = false, niet = null, noem = false, altijd = null }) => (env) => {
  const got = vast ? vasteBeurt(paren, n, SV.noOf(env.ctx), env.tag) : deal(paren, n - (altijd ? 1 : 0), env.ctx, env.tag, (x, out) => !out.some((o) => pOf(o.r) === pOf(x.r) || pOf(o.l) === pOf(x.l) || (niet && niet(x, o)))), v = SV.noOf(env.ctx), shown = chain(env.tag + '|lijn' + n, n === 3 ? ORDER3 : SV.deranged(n).filter((a) => a.length < 4 || a.join() !== a.slice().sort((x, y) => y - x).join()), v);
  if (altijd) got.splice((v * 2) % n, 0, altijd);   // this pair stands on every copy, each time in another row
  const gap = 10, rh = Math.floor((h - (n - 1) * gap) / n), px = Math.min(picMax, rh - 10), pt = '<span data-dk-box data-iwk-dot="1" style="box-sizing:border-box;width:18px;height:18px;border-radius:50%;background:' + T.ink + ';flex-shrink:0"></span>', L = 214, RW = rw || 214;
  const one = (q, w) => pic(pOf(q), isScene(pOf(q)) ? w - 14 : px, isScene(pOf(q)) ? rh - 10 : px);
  const html = got.map((g, i) => { const q = got[shown[i]]; return `<div style="display:flex;align-items:center;justify-content:space-between;width:${V}px;height:${rh}px"><div style="display:flex;align-items:center;gap:10px">${num(i + 1 + env.first)}${cell(one(g.l, L), `width:${L}px;height:${rh}px;padding:3px`, 'data-vk-look="1"')}${pt}</div><div style="display:flex;align-items:center;gap:10px">${pt}${optCell(one(q.r, RW), i, { w: wOf(q.r), right: true, order: shown[i] + 1 }, `width:${RW}px;height:${rh}px;padding:3px`)}</div></div>`; }).join('');
  return { rows: n, html: `<div data-vk-row="${env.first}" data-vk-need="${n}" data-iwk-link="1" style="display:flex;flex-direction:column;gap:${gap}px;width:${V}px;flex-shrink:0">${html}</div>`, say: got.map((g) => (g.say ? sx(g.say, pOf(g.l)) : cap(wOf(g.l)) + '.')), key: got.map((g) => `${wOf(g.l)}: ${wOf(g.r)}`), words: got.map((g) => wOf(g.l)).concat(shown.join('')), namen: noem ? `A la derecha, de arriba abajo: ${liste(shown.map((ix) => wOf(got[ix].r)))}.` : '' };
};
/**
 * eigen: open rows. The child marks what it saw, does or likes: no right answer. rijen [{ lead, say, o: [keys] }]: k of them for this
 * copy; leeg: an empty box at the end of the row to draw in; twee: two rings under each picture (me and a friend).
 */
const RING = (c) => `<span data-dk-box style="box-sizing:border-box;width:26px;height:26px;border-radius:50%;border:2.6px solid ${c};background:#fff;flex-shrink:0"></span>`;
const eigen = ({ rijen, n = rijen.length, k = 3, h, leadW = 112, leeg = false, twee = false, picMax = 104 }) => (env) => {
  const got = n === rijen.length ? rijen : deal(rijen, n, env.ctx, env.tag), v = SV.noOf(env.ctx), gap = 10, rh = Math.floor((h - (n - 1) * gap) / n), kk = k + (leeg ? 1 : 0), cw = Math.floor((V - 42 - leadW - kk * 8) / kk);
  const pickK = (l, i) => { const a = NK.pairRng(env.ctx, env.tag + 'e' + i).shuffle(l.slice()), { half } = pairOf(env.ctx), s = l.length >= 2 * k && half ? a.slice(k, 2 * k) : half ? a.slice(-k).reverse() : a.slice(0, k); return s; };
  const metM = (r, q, i) => { if (!r.m || q.some((x) => wOf(x) === wOf(r.m))) return q; const z = q.slice(); z[(v + i) % z.length] = r.m; return z; };   // m: a choice that is always there
  const rows = got.map((r, i) => ({ ...r, q: metM(r, pickK(r.o, i), i) })), seen = new Set();
  const html = rows.map((r, i) => `<div style="display:flex;align-items:center;gap:8px;width:${V}px;height:${rh}px">${num(i + 1 + env.first)}${cell(pic(r.lead, leadW - 12, rh - 12, again), `width:${leadW}px;height:${rh}px;padding:3px;background:${T.tealSoft};border-color:${T.tealSoft};flex-shrink:0`)}${r.q.map((q) => { const p = pOf(q), dbl = seen.has(p); seen.add(p); const ph = rh - (twee ? 44 : 42); return cell(pic(p, isScene(p) ? cw - 12 : Math.min(cw - 14, ph, picMax), isScene(p) ? ph : Math.min(ph, picMax), dbl ? again : '') + `<div style="display:flex;gap:16px">${RING(T.ink)}${twee ? RING(T.coral) : ''}</div>`, `width:${cw}px;height:${rh}px;padding:3px;flex-direction:column;gap:4px;justify-content:center`, 'data-vk-look="1"'); }).join('')}${leeg ? `<div class="vk-draw" data-dk-box style="position:relative;width:${cw}px;height:${rh}px;flex-shrink:0"></div>` : ''}</div>`).join('');
  return { rows: n, html: `<div style="display:flex;flex-direction:column;gap:${gap}px;width:${V}px;flex-shrink:0">${html}</div>`, say: rows.map((r) => r.say), key: [], words: rows.map((r) => r.q.map(wOf).join('+')).concat([v]), namen: rows.map((r, i) => `Fila ${i + 1 + env.first}: ${liste(r.q.map(wOf))}.`).join(' '), open: true };
};
/** proef: a thing per row, what I think and what I see: a ring to colour before the test and one after it. kop [[word, picture], ..] */
const KOP = (p, w, h) => cell(pic(p, w - 12, h - 10, again), `width:${w}px;height:${h}px;padding:4px;background:${T.tealSoft};border-color:${T.tealSoft};flex-shrink:0`);
const proef = ({ n, bank, kop, h, leadW = 122, keer = ['x:denk', 'x:kijk'], headH = 96, altijd = [] }) => (env) => {
  const got = altijd.concat(deal(bank, n - altijd.length, env.ctx, env.tag)), gap = 8, c = kop.length, gw = Math.floor((V - 42 - leadW - keer.length * 14) / keer.length), cw = Math.floor((gw - (c - 1) * 6) / c), rh = Math.floor((h - headH - n * gap - (keer[1] ? 54 : 0)) / n);
  const top = keer[1] ? `<div style="display:flex;gap:14px;width:${V}px;height:46px;padding-left:${42 + leadW + 14 - 8}px;box-sizing:border-box">${keer.map((p) => `<div data-dk-box style="width:${gw}px;height:46px;display:flex;align-items:center;justify-content:center">${pic(p, 46, 46, again)}</div>`).join('')}</div>` : '';
  const hd = `<div style="display:flex;gap:14px;width:${V}px;height:${headH}px;padding-left:${42 + leadW + 14 - 8}px;box-sizing:border-box">${keer.map(() => `<div style="display:flex;gap:6px;width:${gw}px">${kop.map(([, p]) => KOP(p, cw, headH)).join('')}</div>`).join('')}</div>`;
  const body = got.map((q, i) => `<div style="display:flex;align-items:center;gap:14px;width:${V}px;height:${rh}px"><div style="display:flex;align-items:center;gap:6px;width:${36 + leadW}px;flex-shrink:0">${num(i + 1 + env.first)}${cell(pic(pOf(q), leadW - 12, rh - 8), `width:${leadW}px;height:${rh}px;padding:3px`, 'data-vk-look="1"')}</div>${keer.map(() => `<div style="display:flex;gap:6px;width:${gw}px">${kop.map(() => `<div data-dk-box style="width:${cw}px;height:${rh}px;display:flex;align-items:center;justify-content:center">${dot}</div>`).join('')}</div>`).join('')}</div>`).join('');
  return { rows: n, html: `<div data-iwk-proef="1" style="display:flex;flex-direction:column;gap:${gap}px;width:${V}px;flex-shrink:0">${top}${hd}${body}</div>`, say: got.map((q) => cap(wOf(q)) + (/[?!.]$/.test(wOf(q)) ? '' : '.')), key: [], words: got.map(wOf), namen: '', open: true };
};
/** teken: dashed boxes to draw in; what belongs in them stands on the teacher's page (the child does not read) */
const teken = ({ n = 1, h, bij = null }) => (env) => {
  if (!bij) return { rows: 0, html: n === 1 ? NK.draw('', h) : NK.drawRow(Array(n).fill(''), h), say: [], key: [], words: [], namen: '' };
  const l = (typeof bij === 'function' ? bij(SV.noOf(env.ctx)) : bij).slice(0, n), w = Math.floor((V - (n - 1) * 12) / n);
  return { rows: 0, html: `<div style="display:flex;gap:12px;width:${V}px;height:${h}px;flex-shrink:0">${l.map((p) => `<div class="vk-draw" data-dk-box data-vk-draw="1" style="position:relative;width:${w}px;height:${h}px;flex-shrink:0"><div style="position:absolute;left:6px;top:6px">${pic(p, 84, 72, again)}</div></div>`).join('')}</div>`, say: [], key: [], words: [], namen: '' };
};
/** vrij: html of its own. fn(env) -> { html, rows?, say?, key?, words?, namen? } */
const vrij = (fn) => (env) => ({ rows: 0, say: [], key: [], words: [], namen: '', ...fn(env) });
/** wissel: another block on every copy */
const wissel = (...l) => (env) => l[(SV.noOf(env.ctx) - 1) % l.length](env);
/** a big picture over the whole width, height h; what: key of the picture */
const plaat = ({ p, h, w = V }) => vrij((env) => { const q = typeof p === 'function' ? p(SV.noOf(env.ctx)) : p; return { html: `<div style="display:flex;justify-content:center;width:${V}px;height:${h}px;flex-shrink:0">${cell(pic(q, w - 12, h - 12), `width:${Math.min(w, isScene(q) ? Math.floor((h - 12) / 0.75) + 14 : h + 40)}px;height:${h}px;padding:4px`, 'data-vk-look="1"')}</div>`, words: [q] }; });

/* ---------------------------------------------------------------- the page for the teacher */
const DOEL = 'Qué aprende', NAMEN = 'Primero decimos qué hay en los dibujos', ZO = 'Cómo se hace', LEES = 'Para leer en voz alta', KEY = 'Respuestas', PRAAT = 'Para platicar', WETEN = 'Conviene saber', LET = 'Importante';
function teacher(title, parts) {
  const body = parts.filter((x) => x && x.text).map((x) => `<div data-svk-part="1"><div style="font-family:'Baloo 2',cursive;font-weight:700;font-size:17px;line-height:22px;color:${T.teal}" data-vk-adultlabel="1">${esc(ty(x.label))}</div>` +
    `<div data-vk-adult="1"${x.aloud ? ' data-vk-readaloud="1"' : ''} style="font-family:'Nunito',sans-serif;font-weight:${x.aloud ? 600 : 700};font-size:${x.small ? 15 : 16}px;line-height:${x.small ? 20 : 23}px;color:${x.aloud ? T.ink : '#5E574D'};white-space:pre-line">${esc(ty(x.text))}</div></div>`).join('');
  return { title: 'Para la educadora o el educador: ' + (title.length <= 26 ? ty(title).replace(/ /g, NB) : brk(title)), bodyHtml: `<div data-vk-adultpage="1" style="display:flex;flex-direction:column;gap:9px;width:${W}px;padding-top:6px">${body}</div>` };
}
/**
 * spec: { doel, weten?, letop?, zonder?: signs that name a thing of this page, lv: [level 1, 2, 3] };
 * a level: { zo, b: [blocks], praat?, letop?, weten?, key? }.
 */
const ALLSIGNS = Object.keys(NK.SIGNW);
const pagina = (mode, titel, spec) => (level, rng, ctx) => {
  const L = spec.lv[level - 1], make = (ban, nr1 = false) => {
    const sg = NK.signs(ALLSIGNS.length - ban.length, ctx, mode + level, ban.map((id) => NK.SIGNW[id])).filter((q) => !ban.includes(q)); let first = 0, at = 0;
    const out = L.b.map((b, i) => { const env = { ctx, rng, level, nr1, tag: `dwk-${mode}-${level}-${i}`, first, sign: () => { if (at >= sg.length) throw new Error('es-temas-1: too many signs on ' + mode); return sg[at++]; } }; const r = b(env); first += r.rows; return r; });
    return { out, first, used: sg.slice(0, at) };
  };
  let ban = (spec.zonder || []).map((q) => ({ stella: 'stjarna', nuvola: 'moln', cuore: 'hjarta', palla: 'boll', foglia: 'lov', luna: 'mane', goccia: 'draape', triangolo: 'trekant' })[q]).filter(Boolean), got = make(ban);
  // no row has a ball for its sign when a ball stands on the page
  for (let t = 0; t < 4; t++) { const txt = got.out.flatMap((r) => r.words.map(String).concat(r.key, String(r.namen).replace(/Fila del? ?(la )?[a-záéíóú]+:/g, ''))).join(' ').toLowerCase(), bad = got.used.filter((id) => NK.SIGNRE[id].test(txt)); if (!bad.length) break; ban = [...new Set(ban.concat(bad))]; got = make(ban); }
  if (got.first > 1) got = make(ban, true);   // a page with more rows numbers its first block too
  const { out, first } = got;
  const key = [].concat(...out.map((r) => r.key)), keyed = []; { let q = 0; out.forEach((r) => { if (r.key.length) { const n = first > 1 && r.rows && r.key.length === r.rows; keyed.push(n ? r.key.map((s, i) => `${q + i + 1}: ${s}`).join(' · ') : r.key.join('\n')); } q += r.rows; }); }
  let from = 0; const lines = []; out.forEach((r) => { (r.say || []).forEach((s, i) => lines.push(first > 1 && r.say.length === r.rows ? `${from + i + 1}. ${s}` : s)); from += r.rows; });
  const namen = L.namen === false ? '' : typeof L.namen === 'string' ? L.namen : out.map((r) => r.namen).filter(Boolean).join(' '), v = SV.noOf(ctx), t = (x) => (typeof x === 'function' ? x(v) : Array.isArray(x) ? x[(v - 1) % x.length] : x), punt = (s) => (/[.!?…]»?$/.test(s) ? s : s + '.');
  return { html: out.map((r) => r.html).join(''), meta: { mots: out.flatMap((r) => r.words) }, extraPages: [teacher(titel, [
    { label: DOEL, text: spec.doel },
    { label: ZO, text: t(L.zo) },
    namen && { label: NAMEN, text: cap(namen), small: true },
    lines.length && { label: LEES, text: lines.join('\n'), aloud: true, small: lines.join('\n').length > 520 },
    (key.length || L.key) && { label: KEY, text: [key.length ? keyed.join('\n').split('\n').map((s) => punt(cap(s))).join('\n') : '', t(L.key)].filter(Boolean).join('\n'), small: true },
    (L.letop || spec.letop) && { label: LET, text: t(L.letop || spec.letop), small: true },
    L.praat && { label: PRAAT, text: t(L.praat), small: true },
    (L.weten || spec.weten) && { label: WETEN, text: t(L.weten || spec.weten), small: true },
  ].map((x) => (x && x.text ? { ...x, text: x.text.replace(/([!?.]»)\./g, '$1') } : x)))] };
};

/* ---------------------------------------------------------------- render check */
function iwkVerifyInPage() {
  const f = [], R = document.querySelector('[data-dk^="svk-es-w-"]'); if (!R) return ['no es-temas-1 root'];
  const rect = (e) => e.getBoundingClientRect(), rb = rect(R);
  R.querySelectorAll('[data-iwk-pic]').forEach((e) => { const s = e.querySelector('svg'); if (!s) { f.push('an empty picture ' + e.dataset.iwkPic); return; } const b = rect(s); if (b.width < 40 || b.height < 40) f.push(`a drawing ${Math.round(b.width)} x ${Math.round(b.height)}: ${e.dataset.iwkPic}`); const c = e.closest('.vk-cell'); if (c) { const p = rect(c); if (b.right > p.right + 1.5 || b.left < p.left - 1.5 || b.bottom > p.bottom + 1.5 || b.top < p.top - 1.5) f.push('a drawing leaves its cell: ' + e.dataset.iwkPic); } });
  const seen = {}; R.querySelectorAll('[data-vk-opt] [data-iwk-pic], [data-vk-look] [data-iwk-pic]').forEach((e) => { if (e.hasAttribute('data-svk-again')) return; const k = e.dataset.iwkPic; if (seen[k] && !/^x:dytt/.test(k)) f.push('a drawing twice: ' + k); seen[k] = 1; });
  R.querySelectorAll('[data-vk-opt], .vk-cell, .vk-draw').forEach((e) => { const b = rect(e); if (b.right > rb.right + 1 || b.left < rb.left - 1) f.push('a box leaves the page side'); });
  const kids = [...R.children].filter((e) => e.tagName !== 'STYLE').map(rect); for (let i = 1; i < kids.length; i++) if (kids[i].top < kids[i - 1].bottom - 1) f.push('two parts of the page overlap');
  if (kids.length && Math.max(...kids.map((r) => r.bottom)) - Math.min(...kids.map((r) => r.top)) > 742) f.push('the page is too high');
  const words = [...R.querySelectorAll('*')].filter((e) => e.children.length === 0 && /[a-zà-ÿ]{2,}/i.test(e.textContent) && e.tagName !== 'STYLE' && !e.closest('[data-svk-col]')).map((e) => e.textContent.trim()).filter((s) => !/^(STOP|LATTE|ESCUELA|TIENDA|JABÓN|HARINA|NO|SÍ|¡Hola!)$/.test(s)); if (words.length) f.push('words on the page of a child who does not read: ' + words.join(' | ').slice(0, 80));
  return f;
}
const verify = async (p) => [].concat(await NK.verify(p), await p.evaluate(iwkVerifyInPage));
const root = (mode, fn, lv, ctx) => NK.root('w-' + mode, fn, lv, ctx);
/** what a type needs: { build, verify, levelSetWords, chain } */
const entry = (q) => ({ build: ({ difficulty }, ctx) => root(q.mode, pagina(q.mode, q.title, q.spec), difficulty, ctx), verify, levelSetWords: NK.levelSetWords, chain: (s) => ({ ageRangeByLocale: { ...(s.ageRangeByLocale || {}), es: '3-5' }, skillSentence: { ...(s.skillSentence || {}), es: { full: ty(q.full), short: ty(q.short) } } }) });

module.exports = { chain, vasteBeurt, spots, NK, SV, T, W, V, NB, ty, brk, esc, cell, num, box, dot, svgBox, optCell, deal, sorted, SHARED, A, FW, MY, find, pic, isScene, D, add, liste, th, sx, wOf, pOf, cap, again, duim, DUIMEN, RING, KOP, kies, tabel, oordeel, klopt, hoor, orde, alle, lijn, eigen, proef, teken, vrij, wissel, plaat, pagina, WORDS, teacher, verify, iwkVerifyInPage, root, entry, makeRng, pairOf, levelSetWords: NK.levelSetWords };
