/**
 * fi.units-lit-k-checks.js: the cards of the observations in the language units of esiopetus (Daily Teaching System, batch
 * fi-units-lit-k, 2026-12-27; form of no.units-k-checks.js). The items: _fi-units-lit-k-checks-data.js. Every card leaves room
 * for the picture mark the adult names (scripts/assessments/lib/listen-marks.js). No page is touched: the cards come in by
 * `chain` (lib/native-pages.js). Loads without the picture cache: a picture is read when its card is drawn.
 */
'use strict';
const KIT = require('../de-check-kit.js');
const { T, WRITE, draw, PX, INK, TEAL, esc } = require('./_fi-units-lit-k-checks-data.js');
const PLACE = require('./_fi-units-lit-k-checks-places.js');

const CSS = `[data-dec] .ns-q{font-family:'Nunito',sans-serif;font-weight:800;font-size:16px;line-height:1.32;color:${TEAL};display:flex;gap:6px;align-items:flex-start}
[data-dec] .ns-q>span:last-child{flex:0 0 auto;width:var(--qw)}
[data-dec] .ns-mark{flex:0 0 auto;width:30px;height:30px;line-height:0;display:inline-flex;align-items:center;justify-content:center}
[data-dec] .nkc-lead{align-self:flex-start;padding:4px 10px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;line-height:0}
[data-dec] .nkc-tag{font-family:'Nunito',sans-serif;font-weight:800;font-size:25px;line-height:32px;color:${INK};white-space:nowrap}
[data-dec] .nkc-w{display:block;font-family:'Nunito',sans-serif;font-weight:800;font-size:14px;line-height:18px;text-align:center;color:${INK}}
[data-dec] .nkc-opts .dec-o{padding:4px 9px;border-radius:14px;display:inline-flex;flex-direction:column;align-items:center;justify-content:center}
[data-dec] .dec-card{padding:4px}`;
const EAR = `<svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 7.5 a4.5 4.5 0 1 1 9 0 c0 2.6 -2.6 3.4 -2.6 5.6 a2.4 2.4 0 0 1 -4.4 1.3" fill="none" stroke="${TEAL}" stroke-width="2" stroke-linecap="round"/><path d="M8 7.6 a1.6 1.6 0 1 1 3.1 0.6" fill="none" stroke="${TEAL}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
const optOf = (o) => (Array.isArray(o) ? { choice: o[0], html: draw(o[1], PX), key: o[0] } : { choice: o.w, html: o.html + (o.under ? `<span class="nkc-w">${esc(o.under)}</span>` : ''), key: o.w });
const nameOf = (r) => (Array.isArray(r) ? r[0] : r.w || r);
const faceless = (h) => h.replace(/\.(webp|png|svg)"/g, '.$1#merkki"');   // a picture that comes back on every card is not counted as used up
/** the place of the right answer is fixed per question: by hand in PLACE, else from the words of the card (so the places can be counted) */
const placeOf = (it) => { const k = it.q + '|' + nameOf(it.r), n = 3; return Math.min(PLACE[k] ?? parseInt(hash(k).slice(-3), 16) % n, n - 1); };
function card(rng, it, wide) {
  const opts = it.signs
    ? it.signs.map((o) => { const s = optOf(o); return { ...s, html: faceless(s.html), ok: o.w === it.r }; })
    : rng.shuffle([{ ...optOf(it.r), ok: true }].concat(it.x.map((o) => ({ ...optOf(o), ok: false }))));
  if (!it.signs) { const at = placeOf(it), i = opts.findIndex((o) => o.ok), [o] = opts.splice(i, 1); opts.splice(at, 0, o); }
  if (it.again) for (const o of opts) if (it.again === true || !o.ok) o.html = faceless(o.html);
  if (opts.filter((o) => o.ok).length !== 1 || new Set(opts.map((o) => o.choice)).size !== opts.length) throw new Error('fi.units-lit-k-checks: ”' + it.q + '” needs one right answer among different ones');
  const names = opts.map((o) => o.choice), ask = it.q.replace('{N}', names.slice(0, -1).join(', ') + ' vai ' + names[names.length - 1]).replace('Sano sanat ja taputa: ' + names.slice(0, -1).join(', ') + ' vai ', 'Sano sanat ja taputa: ' + names.slice(0, -1).join(', ') + ' ja ');
  const lead = it.lead ? `<div class="nkc-lead"${wide ? ' style="align-self:center"' : ''}>${typeof it.lead === 'string' ? draw(it.lead, 56) : it.lead.html}</div>` : '';
  return KIT.card(`<div style="display:flex;flex-direction:column;gap:8px"><div class="ns-q" style="--qw:${wide ? 587 : 249}px"><span class="ns-mark">${EAR}</span><span>${esc(ask)}</span></div><div style="display:flex;flex-direction:${wide ? 'row' : 'column'};gap:${wide ? 22 : 8}px;align-items:${wide ? 'center' : 'flex-start'}">${lead}<div class="dec-opts nkc-opts"${wide ? '' : ' style="width:288px"'}>${opts.map(KIT.opt).join('')}</div></div></div>`,
    `data-fc-item="${hash([it.q, typeof it.lead === 'string' ? it.lead : (it.lead || {}).key || '', nameOf(it.r)].join('|'))}"${it.part ? ` data-lcs-part="${it.part}"` : ''}`);
}

const entry = (id) => ({ chain(spec) {
  const def = T[id], own = typeof spec.checkPage === 'function' ? spec.checkPage : null, ownW = typeof spec.checkWrite === 'function' ? spec.checkWrite : null, o = {};
  const mine = (self, a) => String(a.locale || 'en').slice(0, 2) === 'fi' && (!self || !self.id || self.id === id);
  if (def) o.checkPage = function (args, ctx) {
    const a = args || {}, x = ctx || {}, when = (a.difficulty || 2) === 2 ? 'blok' : 'jaar';
    if (mine(this, a)) return KIT.page(x.rng.shuffle(def.items.filter((it) => !it.in || it.in === when)).slice(0, 16).map((it) => card(x.rng, it, def.cols === 1)), { cols: def.cols || 2, css: CSS });
    if (own) return own.call(this, a, x);
    return this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
  };
  if (WRITE[id]) o.checkWrite = function (args, ctx) {
    if (mine(this, args || {})) return { tasks: WRITE[id] };
    return ownW ? ownW.call(this, args, ctx) : { tasks: [] };
  };
  return o;
} });
for (const id of ['K-739', 'K-199', 'K-086', 'K-875', 'K-306']) for (const it of T[id].items) it.again = true;
for (const id of ['K-908', 'K-232', 'K-535']) for (const it of T[id].items) it.again = 'wrong';   // short words are few: a wrong picture may have stood in the part before
for (const [id, def] of Object.entries(T)) { const seen = new Set(); for (const it of def.items) { const k = it.q + '|' + (typeof it.lead === 'string' ? it.lead : (it.lead || {}).key || '') + nameOf(it.r); if (seen.has(k)) throw new Error('fi.units-lit-k-checks: ' + id + ' has the same card twice: ' + k); seen.add(k); if (!it.signs && it.x.length !== 2) throw new Error('fi.units-lit-k-checks: ' + id + ' needs two wrong answers: ' + it.q); } }
module.exports = Object.fromEntries([...new Set(Object.keys(T).concat(Object.keys(WRITE)))].map((id) => [id, entry(id)]));
Object.defineProperty(module.exports, 'ITEMS', { value: T, enumerable: false });
Object.defineProperty(module.exports, 'WRITE', { value: WRITE, enumerable: false });
