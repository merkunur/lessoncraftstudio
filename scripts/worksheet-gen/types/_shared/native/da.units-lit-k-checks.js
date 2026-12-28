/**
 * da.units-lit-k-checks.js: the cards of the observations in the units for dansk of the børnehaveklasse (Daily Teaching System, batch
 * da-units-lit-k, 2026-12-28; form of the Finnish sister file). The items: _da-units-lit-k-checks-data.js. Every card leaves room
 * for the picture mark the adult names (scripts/assessments/lib/listen-marks.js). No page is touched: the cards come in by
 * `chain` (lib/native-pages.js). Loads without the picture cache: a picture is read when its card is drawn.
 */
'use strict';
const KIT = require('../de-check-kit.js');
const { T, WRITE, draw, PX, INK, TEAL, esc } = require('./_da-units-lit-k-checks-data.js');
const PLACE = require('./_da-units-lit-k-checks-places.js');

const CSS = `[data-dec] .nkc-row{display:flex;align-items:center;gap:10px;width:632px}
[data-dec] .ns-q{flex:1 1 0;min-width:0;font-family:'Nunito',sans-serif;font-weight:800;font-size:16px;line-height:1.3;color:${TEAL}}
[data-dec] .ns-mark{flex:0 0 auto;width:30px;height:30px;line-height:0;display:inline-flex;align-items:center;justify-content:center}
[data-dec] .nkc-lead{flex:0 0 auto;padding:3px 9px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;line-height:0}
[data-dec] .nkc-tag{font-family:'Nunito',sans-serif;font-weight:800;font-size:25px;line-height:28px;color:${INK};white-space:nowrap}
[data-dec] .nkc-w{display:block;font-family:'Nunito',sans-serif;font-weight:800;font-size:14px;line-height:18px;text-align:center;color:${INK}}
[data-dec] .nkc-opts{flex:0 0 auto;flex-wrap:nowrap}
[data-dec] .nkc-opts .dec-o{padding:4px 9px;border-radius:14px;display:inline-flex;flex-direction:column;align-items:center;justify-content:center}
[data-dec] .dec-card{padding:0 4px}`;
const EAR = `<svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 7.5 a4.5 4.5 0 1 1 9 0 c0 2.6 -2.6 3.4 -2.6 5.6 a2.4 2.4 0 0 1 -4.4 1.3" fill="none" stroke="${TEAL}" stroke-width="2" stroke-linecap="round"/><path d="M8 7.6 a1.6 1.6 0 1 1 3.1 0.6" fill="none" stroke="${TEAL}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
const optOf = (o) => (Array.isArray(o) ? { choice: o[0], html: draw(o[1], PX), key: o[0] } : { choice: o.w, html: o.html + (o.under ? `<span class="nkc-w">${esc(o.under)}</span>` : ''), key: o.w });
const nameOf = (r) => (Array.isArray(r) ? r[0] : r.w || r);
const faceless = (h) => h.replace(/\.(webp|png|svg)"/g, '.$1#maerke"');   // a picture that comes back on every card is not counted as used up
/** the place of the right answer is fixed per question: by hand in PLACE, else from the words of the card (so the places can be counted) */
const placeOf = (it) => { const k = it.q + '|' + nameOf(it.r), n = 3; return Math.min(PLACE[k] ?? parseInt(hash(k).slice(-3), 16) % n, n - 1); };
/** tall: the height of the row; part 1 is then taller than the last part, and the last part shares its sheet with cards (flat: a long observation) */
function card(rng, it, tall) {
  const opts = it.signs
    ? it.signs.map((o) => { const s = optOf(o); return { ...s, html: faceless(s.html), ok: o.w === it.r }; })
    : rng.shuffle([{ ...optOf(it.r), ok: true }].concat(it.x.map((o) => ({ ...optOf(o), ok: false }))));
  if (!it.signs) { const at = placeOf(it), i = opts.findIndex((o) => o.ok), [o] = opts.splice(i, 1); opts.splice(at, 0, o); }
  if (it.lead && it.lead.order && opts.map((o) => o.choice).join('') === it.lead.order) { const [i, j] = opts.map((o, n) => (o.ok ? -1 : n)).filter((n) => n >= 0); [opts[i], opts[j]] = [opts[j], opts[i]]; }   // the letters do not stand in the order of the key
  if (it.again) for (const o of opts) if (it.again === true || !o.ok) o.html = faceless(o.html);
  if (opts.filter((o) => o.ok).length !== 1 || new Set(opts.map((o) => o.choice)).size !== opts.length) throw new Error('da.units-lit-k-checks: »' + it.q + '« needs one right answer among different ones');
  const names = opts.map((o) => o.choice), ask = it.q.replace('{N}', names.slice(0, -1).join(', ') + (/^Sig og klap/.test(it.q) ? ' og ' : ' eller ') + names[names.length - 1]);
  // one card a row: the question on the left, the pictures on the right, so that two parts of three cards stand on ONE sheet
  const lead = it.lead ? `<div class="nkc-lead">${typeof it.lead === 'string' ? draw(it.lead, 56) : it.lead.html}</div>` : '';
  return KIT.card(`<div class="nkc-row"${tall ? ` style="min-height:${tall}px"` : ''}><span class="ns-mark">${EAR}</span><div class="ns-q">${esc(it.show || ask)}</div>${lead}<div class="dec-opts nkc-opts">${opts.map(KIT.opt).join('')}</div></div>`,
    `${it.show ? `data-lcs-teacher-reads="${esc(ask)}" ` : ''}data-fc-item="${hash([it.q, typeof it.lead === 'string' ? it.lead : (it.lead || {}).key || '', nameOf(it.r)].join('|'))}"${it.part ? ` data-lcs-part="${it.part}"` : ''}`);
}

const entry = (id) => ({ chain(spec) {
  const def = T[id], own = typeof spec.checkPage === 'function' ? spec.checkPage : null, ownW = typeof spec.checkWrite === 'function' ? spec.checkWrite : null, o = {};
  const mine = (self, a) => String(a.locale || 'en').slice(0, 2) === 'da' && (!self || !self.id || self.id === id);
  if (def) o.checkPage = function (args, ctx) {
    const a = args || {}, x = ctx || {}, when = (a.difficulty || 2) === (def.at || 2) ? 'blok' : 'jaar';   // at: the level at which the unit hands out the page (K-914 in rim: level 1)
    if (mine(this, a)) return KIT.page(x.rng.shuffle(def.items.filter((it) => !it.in || it.in === when)).slice(0, 16).map((it) => card(x.rng, it, def.flat ? 0 : 72)), { cols: 1, css: CSS });
    if (own) return own.call(this, a, x);
    return this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
  };
  if (WRITE[id]) o.checkWrite = function (args, ctx) {
    if (mine(this, args || {})) return { tasks: WRITE[id] };
    return ownW ? ownW.call(this, args, ctx) : { tasks: [] };
  };
  return o;
} });
for (const id of ['K-739', 'G1-672', 'K-086', 'K-875']) for (const it of T[id].items) it.again = true;
for (const id of ['K-908', 'K-232', 'K-228', 'K-317', 'K-225']) for (const it of T[id].items) it.again = 'wrong';   // short words are few: a wrong picture may have stood in the part before
for (const [id, def] of Object.entries(T)) { const seen = new Set(); for (const it of def.items) { const k = it.q + '|' + (typeof it.lead === 'string' ? it.lead : (it.lead || {}).key || '') + nameOf(it.r); if (seen.has(k)) throw new Error('da.units-lit-k-checks: ' + id + ' has the same card twice: ' + k); seen.add(k); if (!it.signs && it.x.length !== 2) throw new Error('da.units-lit-k-checks: ' + id + ' needs two wrong answers: ' + it.q); } }
module.exports = Object.fromEntries([...new Set(Object.keys(T).concat(Object.keys(WRITE)))].map((id) => [id, entry(id)]));
Object.defineProperty(module.exports, 'ITEMS', { value: T, enumerable: false });
Object.defineProperty(module.exports, 'WRITE', { value: WRITE, enumerable: false });
