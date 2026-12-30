/**
 * da.units-world-k-checks.js: the cards and the watched tasks of the observations of 0. klasse (børnehaveklassen), nature and society
 * (Daily Teaching System, batch da-units-world-k, 2026-12-29; the machine is that of fi.units-world-k-checks.js). The adult reads one
 * question aloud, the child circles a picture or a sign; in one part the child plays, builds, does or tells something while the adult
 * watches (checkWrite; what to look for stands in scripts/assessments/rubrics/da.json). No card asks a child to read. Every card leaves
 * room for the picture mark the adult names (scripts/assessments/lib/listen-marks.js). The questions: _da-units-world-k-checks-data.js.
 * Level 2 gives the cards of the observation of the unit, level 1 those of the observations of the year. No page is touched: the cards
 * come in by `chain` (lib/native-pages.js). Loads without the picture cache: a picture is read when its card is drawn. */
'use strict';
const KIT = require('../de-check-kit.js');
const { SIGNS, T, WRITE: TASKS } = require('./_da-units-world-k-checks-data.js');
const { esc, INK, TEAL } = KIT;
const kit = () => require('./_da-world-k-kit.js'), W1 = () => require('./_da-units-world-1-checks-figs.js');   // rf: a jacket with its reflector, drawn for the checks of 1. klasse

const CSS = `[data-dec] .ns-q{font-family:'Nunito',sans-serif;font-weight:800;font-size:16px;line-height:1.32;color:${TEAL};display:flex;gap:6px;align-items:flex-start}
[data-dec] .ns-q>span:last-child{flex:0 0 auto;width:var(--qw)}
[data-dec] .ns-mark{flex:0 0 auto;width:30px;height:30px;line-height:0;display:inline-flex;align-items:center;justify-content:center}
[data-dec] .dawk-lead{align-self:flex-start;padding:4px 8px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;line-height:0}
[data-dec] .dawk-w{display:block;font-family:'Nunito',sans-serif;font-weight:800;font-size:13.5px;line-height:17px;margin-top:2px;text-align:center;color:${INK};max-width:104px}
[data-dec] .dawk-opts .dec-o{padding:4px 7px;border-radius:14px;display:inline-flex;flex-direction:column;align-items:center;justify-content:center}
[data-dec] .dec-card{padding:4px}`;
const EAR = `<svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 7.5 a4.5 4.5 0 1 1 9 0 c0 2.6 -2.6 3.4 -2.6 5.6 a2.4 2.4 0 0 1 -4.4 1.3" fill="none" stroke="${TEAL}" stroke-width="2" stroke-linecap="round"/><path d="M8 7.6 a1.6 1.6 0 1 1 3.1 0.6" fill="none" stroke="${TEAL}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
/** every picture key of the kit of the pages, and thumb:1 / thumb:0 */
const draw = (p, w, h = w) => (p.startsWith('thumb:') ? kit().duim(p === 'thumb:1', Math.min(w, 44)) : p.startsWith('rf:') ? W1().pic(p, Math.min(h, 80)) : kit().pic(p, w, h));
/* letters and figures inside an answer picture (112, the number of a house) are drawn as strokes: the
 * builder names an answer by the text it finds in it, and the answer page would say "zz" or "STOP" instead of the word of the picture */
const STROKE = { 0: 'M.3 0C0 0 0-.7.3-.7S.6 0 .3 0', 1: 'M.12-.52L.34-.7V0', 2: 'M.06-.5C.06-.78.56-.78.52-.46C.5-.3.2-.16.06 0H.56', 3: 'M.08-.62C.24-.78.54-.7.5-.52C.48-.38.3-.37.24-.37C.62-.37.6 0 .3 0C.18 0 .1-.04.06-.12', 4: 'M.42 0V-.7L.04-.2H.58', 5: 'M.52-.7H.14L.1-.38C.3-.48.56-.42.54-.2C.52.02.2.04.07-.1', 6: 'M.46-.68C.1-.56.02 0 .3 0C.6 0 .6-.42.32-.42C.16-.42.08-.3.08-.2', 7: 'M.06-.7H.56L.22 0', 8: 'M.3-.38C.06-.4.06-.7.3-.7S.54-.4.3-.38C.02-.36.02 0 .3 0S.58-.36.3-.38', 9: 'M.14-.02C.5-.14.58-.7.3-.7C0-.7 0-.28.28-.28C.44-.28.52-.4.52-.5',
  ' ': 'M0 0', Æ: 'M.04 0L.28-.7H.58M.14-.24H.32M.32-.7V0H.58M.32-.36H.52', A: 'M.04 0L.3-.7L.56 0M.14-.24H.46', a: 'M.46-.44V0M.46-.22C.46-.5.08-.5.08-.22S.46.06.46-.22', K: 'M.1-.7V0M.52-.7L.1-.3M.24-.42L.54 0', L: 'M.12-.7V0H.5', B: 'M.1 0V-.7H.3C.56-.7.56-.38.3-.38H.1H.32C.6-.38.6 0 .32 0Z', C: 'M.54-.58C.36-.8.06-.7.06-.35S.36.1.54-.12', D: 'M.1 0V-.7H.28C.64-.7.64 0 .28 0Z', E: 'M.52-.7H.12V0H.52M.12-.36H.44', F: 'M.52-.7H.12V0M.12-.36H.44', I: 'M.3-.7V0', M: 'M.06 0V-.7L.3-.3L.54-.7V0', N: 'M.1 0V-.7L.5 0V-.7', R: 'M.1 0V-.7H.32C.58-.7.58-.36.32-.36H.1M.3-.36L.54 0', U: 'M.1-.7V-.24C.1.08.5.08.5-.24V-.7', V: 'M.06-.7L.3 0L.54-.7',
  z: 'M.1-.42H.5L.1 0H.5', S: 'M.52-.6C.4-.74.08-.74.08-.54C.08-.34.54-.4.54-.17C.54.04.18.04.06-.1', T: 'M.04-.7H.56M.3-.7V0', O: 'M.3 0C-.04 0-.04-.7.3-.7S.64 0 .3 0', P: 'M.1 0V-.7H.32C.6-.7.6-.32.32-.32H.1', H: 'M.08 0V-.7M.52 0V-.7M.08-.36H.52', '?': 'M.1-.54C.12-.78.54-.76.5-.5C.48-.38.3-.36.3-.2M.3-.02V0', '+': 'M.06-.34H.54M.3-.58V-.1', '−': 'M.08-.34H.52', '€': 'M.54-.6C.4-.76.14-.7.12-.35S.4.06.54-.1M.02-.42H.4M.02-.28H.36' };
const strokes = (html) => html.replace(/<text\b([^>]*)>([^<]*)<\/text>/g, (m, at, word) => {
  const a = (n) => (new RegExp('(?:^|[\\s;"])' + n + '\\s*[=:]\\s*"?([^";]+)').exec(at) || [])[1], z = parseFloat(a('font-size') || '16'), cs = [...word.trim()], w = cs.length * 0.64;
  for (const c of cs) if (!STROKE[c]) throw new Error('da.units-world-k-checks: no strokes for ' + c);
  const x = Number(a('x') || 0) - (a('text-anchor') === 'middle' ? w * z / 2 : a('text-anchor') === 'end' ? w * z : 0), y = Number(a('y') || 0) + (/central|middle/.test(a('dominant-baseline') || '') ? z * 0.35 : 0);
  return `<g${a('transform') ? ` transform="${a('transform')}"` : ''} fill="none" stroke="${a('fill') || INK}" stroke-linecap="round" stroke-linejoin="round">${cs.map((c, i) => `<path transform="translate(${(x + i * 0.64 * z).toFixed(2)} ${y.toFixed(2)}) scale(${z})" stroke-width=".13" d="${STROKE[c]}"/>`).join('')}</g>`; });
const scene = (p) => !/^(thumb|rf):/.test(p) && kit().isScene(p);
/** the row of signs under every card of a part: always the same, in the order of the page */
const signs = (id, wide) => SIGNS[id].map(([w, p]) => ({ choice: w, html: strokes(scene(p) ? draw(p, !wide && SIGNS[id].length > 2 ? 64 : 84, !wide && SIGNS[id].length > 2 ? 48 : 63) : draw(p, SIGNS[id].length > 4 && !wide ? 42 : SIGNS[id].length > 3 ? 52 : wide ? 60 : 50)).replace(/\.(webp|png|svg)"/g, '.$1#maerke"') + (id === 'tommel' ? '' : `<span class="dawk-w"${!wide && SIGNS[id].length > 2 ? ' style="font-size:' + (SIGNS[id].length > 4 ? '11px;letter-spacing:-.2px' : '12px') + ';line-height:14px"' : ''}>${esc(w)}</span>`) }));
function card(id, it, wide, px) {
  // beside a scene a single thing stands in a frame of the same size: the size never gives the answer away
  const any = !it.s && [it.r, ...it.x].some((o) => scene(o[1])), [sw, sh] = it.l ? [112, 84] : it.x && it.x.length > 1 ? [114, 86] : [148, 111];
  const opt = ([w, p]) => ({ choice: w, html: strokes(scene(p) ? draw(p, sw, sh) : any ? `<span style="display:flex;align-items:center;justify-content:center;width:${sw}px;height:${sh}px">${draw(p, sh - 6)}</span>` : draw(p, wide ? px || 76 : 62)) });
  let opts;
  if (it.s) opts = signs(it.s, wide).map((o, i, L) => ({ ...o, choice: o.choice + (it.n ? ` (${it.n})` : ''),   // n: which picture, for the answer page only
    ok: i === it.r, ...(!wide && L.length > 2 ? { style: 'width:80px;box-sizing:border-box;padding:4px 1px' } : {}) }));
  else { opts = it.x.map((o) => ({ ...opt(o), ok: false })); opts.splice(it.at, 0, { ...opt(it.r), ok: true }); }
  if (opts.filter((o) => o.ok).length !== 1 || new Set(opts.map((o) => o.choice)).size !== opts.length) throw new Error('da.units-world-k-checks ' + id + ': »' + it.q + '« needs one right answer among different ones');
  const lead = it.l ? `<div class="dawk-lead"${wide ? ' style="align-self:center"' : ''}>${scene(it.l) ? draw(it.l, wide ? 124 : 150, wide ? 93 : 112) : draw(it.l, 70, 70)}</div>` : '';
  return KIT.card(`<div style="display:flex;flex-direction:column;gap:8px"><div class="ns-q" style="--qw:${wide ? 587 : 249}px"><span class="ns-mark">${EAR}</span><span>${esc(it.q)}</span></div><div style="display:flex;flex-direction:${wide ? 'row' : 'column'};gap:${wide ? 18 : 8}px;align-items:${wide ? 'center' : 'flex-start'}">${lead}<div class="dec-opts dawk-opts"${wide ? '' : ` style="width:288px${it.s && opts.length > 2 ? ';gap:12px;flex-wrap:nowrap' : ''}"`}>${opts.map(KIT.opt).join('')}</div></div></div>`,
    `data-fc-item="${id}-${hash([it.q, it.l || '', it.s ? it.r : it.r[1], it.f].join('|'))}" data-lcs-item="${hash([it.q, it.l || '', it.s ? it.r : it.r[1]].join('|'))}"`);   // data-lcs-item: which question this is (lists keyAttr): the builder cannot tell drawn pictures apart
}

/* ---------------------------------------------------------------- the tasks: the adult reads them, the child plays, builds, does or tells */
const task = (type) => ([id, pic, prompt]) => ({ id, prompt, get promptHtml() { return `<span style="display:flex;align-items:center;gap:14px"><span style="flex:0 0 auto;line-height:0">${draw(pic, 64)}</span><span>${esc(prompt)}</span></span>`; } });
const WRITE = Object.fromEntries(Object.entries(TASKS).map(([type, L]) => [type, L.map(task(type))]));

const entry = (id) => ({ chain(spec) {
  const def = T[id], own = typeof spec.checkPage === 'function' ? spec.checkPage : null, ownW = typeof spec.checkWrite === 'function' ? spec.checkWrite : null, o = {};
  const mine = (self, a) => String(a.locale || 'en').slice(0, 2) === 'da' && (!self || !self.id || self.id === id);
  if (def) o.checkPage = function (args, ctx) {
    const a = args || {}, x = ctx || {}, lv = a.difficulty || 2, wide = (lv === 1 && def.ycols || def.cols) === 1;
    const items = lv === 1 ? [...(def.yA || []), ...(def.yB || [])] : lv === 2 ? [...(def.A || []), ...(def.B || [])] : [];
    if (mine(this, a) && items.length) return KIT.page(x.rng.shuffle(items.slice()).map((it) => card(id, it, wide, def.px)), { cols: wide ? 1 : 2, css: CSS });
    if (own) return own.call(this, a, x);
    return this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
  };
  if (WRITE[id]) o.checkWrite = function (args, ctx) {
    if (mine(this, args || {})) return { tasks: WRITE[id] };
    return ownW ? ownW.call(this, args, ctx) : { tasks: [] };
  };
  return o;
} });
module.exports = Object.fromEntries([...new Set([...Object.keys(T), ...Object.keys(WRITE)])].map((id) => [id, entry(id)]));
Object.defineProperty(module.exports, 'ITEMS', { value: T, enumerable: false });
Object.defineProperty(module.exports, 'WRITE', { value: WRITE, enumerable: false });
Object.defineProperty(module.exports, 'cardOf', { value: (id, it) => card(id, it, false, 0), enumerable: false });
Object.defineProperty(module.exports, 'strokes', { value: strokes, enumerable: false });
