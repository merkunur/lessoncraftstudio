/**
 * fr.world-k-checks.js: the check cards of the French grande section pages of « Explorer le monde » and « Vivre ensemble »
 * (batch fr-units-world-k, Daily Teaching System, 2026-12-22). One question that the adult reads aloud (the child of five does not
 * read), and pictures or signs to circle. The questions are in _fr-world-k-checks-data.js, most of them word for word those of the
 * pages. Each card leaves room for the picture mark the adult names (lib/listen-marks.js). No page is touched: the cards come in by
 * `chain` (lib/native-pages.js), as in fr.lit-k-checks.js. The pictures are drawn when a check is built, never when this file loads.
 * Without cards, because the result can differ, the child draws, or every honest answer is right: K-026, K-074, K-071, K-138, K-297,
 * K-697, K-699, K-702, K-707, K-785, K-968, K-998.
 */
'use strict';
const KIT = require('../de-check-kit.js');
const { SIGNS, T } = require('./_fr-world-k-checks-data.js');
const kit = () => require('./_fr-world-k-kit.js'), fw = () => require('./_fr-world-k-art.js');

const CSS = `[data-dec] .ns-q{font-family:'Nunito',sans-serif;font-weight:800;font-size:16px;line-height:1.32;color:${KIT.TEAL};display:flex;gap:6px;align-items:flex-start}
[data-dec] .ns-q>span:last-child{flex:0 0 auto;width:var(--qw)}
[data-dec] .ns-mark{flex:0 0 auto;width:30px;height:30px;line-height:0;display:inline-flex;align-items:center;justify-content:center}
[data-dec] .fwk-lead{align-self:flex-start;padding:4px 8px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;line-height:0}
[data-dec] .flk-w{display:block;font-family:'Nunito',sans-serif;font-weight:800;font-size:13.5px;line-height:17px;margin-top:2px;text-align:center;color:${KIT.INK};max-width:104px}
[data-dec] .flk-opts .dec-o{padding:4px 7px;border-radius:14px;display:inline-flex;flex-direction:column;align-items:center;justify-content:center}
[data-dec] .dec-card{padding:4px}`;
const EAR = `<svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 7.5 a4.5 4.5 0 1 1 9 0 c0 2.6 -2.6 3.4 -2.6 5.6 a2.4 2.4 0 0 1 -4.4 1.3" fill="none" stroke="${KIT.TEAL}" stroke-width="2" stroke-linecap="round"/><path d="M8 7.6 a1.6 1.6 0 1 1 3 .6" fill="none" stroke="${KIT.TEAL}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
const O = 'stroke="#3A3530" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
/** a flowering plant in the ground: only the part asked about has its colours, the rest is grey */
function plant(part, px) {
  const c = (k, col) => (k === part ? col : '#E4E0D8'), w = part === 'racine' ? 3.4 : 1.8;
  return `<svg width="${px}" height="${Math.round(px * 1.3)}" viewBox="0 0 60 78" aria-hidden="true"><path d="M2,52 H58" stroke="#A98F6B" stroke-width="2" stroke-dasharray="4 3"/>`
    + `<path d="M30,52 V72 M30,55 Q20,58 15,68 M30,58 Q41,61 45,70 M30,63 Q24,66 23,74" fill="none" stroke="${part === 'racine' ? '#8A5A2B' : '#A9A399'}" stroke-width="${w}" stroke-linecap="round"/>`
    + `<rect x="27.4" y="22" width="5.2" height="31" rx="2.4" fill="${c('tige', '#7DB75A')}" ${O}/>`
    + `<path d="M28,42 Q14,44 9,33 Q22,28 28,42 Z M32,37 Q46,39 51,28 Q38,23 32,37 Z" fill="${c('feuille', '#5FA33F')}" ${O}/>`
    + [0, 72, 144, 216, 288].map((a) => `<ellipse cx="30" cy="8" rx="5.6" ry="7" transform="rotate(${a} 30 17)" fill="${c('fleur', '#F0708A')}" ${O}/>`).join('') + `<circle cx="30" cy="17" r="5" fill="${c('fleur', '#F9C846')}" ${O}/></svg>`;
}
/** the bins of the pages of the lesson: a lid of the usual colour and a drawing of what goes in */
function bin(id, px) {
  const [lid, box] = { jaune: ['#F5C518', '#FFF4C2'], verre: ['#3E9B4F', '#DDF0DF'], bio: ['#8A5A2B', '#F0E2D2'] }[id];
  const what = { jaune: '<path d="M22,58 V44 q0,-3 3,-4 V35 h5 v5 q3,1 3,4 V58 Z" fill="#CFE8F5" ' + O + '/><rect x="37" y="42" width="12" height="16" rx="2" fill="#D9DDE0" ' + O + '/>', verre: '<path d="M26,58 V44 q0,-3 4,-6 V31 h9 v7 q4,3 4,6 V58 Z" fill="#A8D8B0" ' + O + '/>', bio: '<path d="M27,37 q4,4 8,1 q4,3 8,-1 q-5,8 0,17 q-4,4 -8,1 q-4,3 -8,-1 q5,-8 0,-17 Z" fill="#FBEBD0" ' + O + '/><path d="M35,36 V30" fill="none" ' + O + '/>' }[id];
  return `<svg width="${px}" height="${px}" viewBox="0 0 70 70" aria-hidden="true"><path d="M13,20 H57 L53,66 H17 Z" fill="${box}" ${O}/><rect x="9" y="11" width="52" height="9" rx="3.5" fill="${lid}" ${O}/>${what}</svg>`;
}
/** every picture key of the kit, and thumb:1/0, p:<part of a plant>, b:<bin>, y:<thing of CP>, g:<grid x.y.x.y>, w:<arrows> */
function draw(p, w, h) {
  const [k, v] = [p.slice(0, p.indexOf(':')), p.slice(p.indexOf(':') + 1)];
  if (k === 'thumb') return kit().pouce(v === '1', Math.min(w, 44));
  if (k === 'p') return plant(v, Math.min(w, 50));
  if (k === 'y') { require('./_fr-world-1-art3.js'); return require('./_fr-world-1-art.js').own(v, Math.min(w, h || w)); }   // y:<a thing of the pages of CP>
  if (k === 'e') return `<svg width="${Math.min(w, h || w)}" height="${Math.min(w, h || w)}" viewBox="0 0 70 70" aria-hidden="true"><path d="M23,64 V34 q0,-6 5,-10 q2,-2 2,-6 V8 h10 v10 q0,4 2,6 q5,4 5,10 V64 q0,3 -3,3 H26 q-3,0 -3,-3 Z" fill="#9FD3AC" fill-opacity=".85" ${O}/><path d="M29,6 H41 V11 H29 Z" fill="#7DBF90" ${O}/><path d="M28,36 V58" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`;   // e: an empty glass bottle
  if (k === 'b') return bin(v, Math.min(w, 56));
  if (k === 'g') { const [a, b, c, d] = v.split('.').map(Number); return fw().grille(4, [a, b], [c, d], 124); }
  if (k === 'w') return fw().fleches(v.toLowerCase(), Math.min(w, 66), 30);
  return kit().pic(p, w, h);
}
const sceneKey = (p) => /^[sf]:/.test(p);
const signs = (id) => SIGNS[id].map(([w, p]) => ({ choice: w, key: p, html: draw(p, sceneKey(p) ? 84 : 48, 58) + (id === 'pouce' ? '' : `<span class="flk-w">${KIT.esc(w)}</span>`) }));
/** what the text and the choices take is measured: the check sets a card a pixel or two narrower than it was cut (fr.lit-k-checks.js) */
function card(rng, id, it, wide, set) {
  const opt = ([w, p]) => ({ choice: w, key: p, html: sceneKey(p) ? draw(p, 108, 81) : draw(p, wide ? 66 : 62, wide ? 66 : 62) });
  const opts = it.s ? signs(it.s).map((o, i) => ({ ...o, html: o.html.replace(/\.(webp|png|svg)"/g, '.$1#signe"'), ok: i === it.r }))   // #signe: the same signs stand on every card of the part
    : rng.shuffle([{ ...opt(it.r), ok: true }].concat(rng.shuffle(it.x.slice()).slice(0, 2).map((o) => ({ ...opt(o), ok: false }))));
  if (set) for (const o of opts) o.html = o.html.replace(/\.(webp|png|svg)"/g, '.$1#signe"');   // set: the same few pictures answer every question of the type (the weather, the seasons)
  if (opts.filter((o) => o.ok).length !== 1 || new Set(opts.map((o) => o.choice)).size !== opts.length) throw new Error('fr.world-k-checks ' + id + ': « ' + it.q + ' » needs one right answer among different ones');
  const lead = it.l ? `<div class="fwk-lead"${wide ? ' style="align-self:center"' : ''}>${sceneKey(it.l) ? draw(it.l, wide ? 120 : 148, wide ? 90 : 111) : draw(it.l, 70, 70)}</div>` : '';
  const answer = it.s ? opts[it.r].choice : it.r[0];
  return KIT.card(`<div style="display:flex;flex-direction:column;gap:8px"><div class="ns-q" style="--qw:${wide ? 587 : 249}px"><span class="ns-mark">${EAR}</span><span>${KIT.esc(it.q)}</span></div><div style="display:flex;flex-direction:${wide ? 'row' : 'column'};gap:${wide ? 18 : 8}px;align-items:${wide ? 'center' : 'flex-start'}">${lead}<div class="dec-opts flk-opts"${wide ? '' : ' style="width:288px"'}>${opts.map(KIT.opt).join('')}</div></div></div>`,
    `data-lcs-tache="${id}-${hash([it.q, it.l || '', it.x ? it.r[1] + it.x.map((p) => p[1]) : answer].join('|'))}"${it.s || it.k ? ` data-lcs-part="${it.s ? it.s + '-' + it.r : it.k}"` : ''}`);   // part: the two cards of a check have different answers (lists: kindAttr + mixKinds)
}
const isWide = (def) => def.cols === 1 || !def.cols && def.items.some((it) => it.x && [it.r, ...it.x].some((p) => sceneKey(p[1])));
const entry = (id, def) => ({ chain(spec) {
  const own = typeof spec.checkPage === 'function' ? spec.checkPage : null;
  return { checkPage(args, ctx) {
    const a = args || {}, x = ctx || {}, wide = isWide(def);
    if (String(a.locale || 'en').slice(0, 2) === 'fr' && (!this || !this.id || this.id === id)) return KIT.page(x.rng.shuffle(def.items.slice()).slice(0, 14).map((it) => card(x.rng, id, it, wide, def.set)), { cols: wide ? 1 : 2, css: CSS });
    if (own) return own.call(this, a, x);
    return this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
  } };
} });
module.exports = Object.fromEntries(Object.entries(T).map(([id, def]) => [id, entry(id, def)]));
Object.defineProperty(module.exports, 'ITEMS', { value: T, enumerable: false });
