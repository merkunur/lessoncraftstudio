/**
 * _it-mat-3-kit.js: the page kit of batch it-mat-3 (Daily Teaching System, 2026-12-30): Italian matematica, classe terza. Made by mk-kit.js of the batch
 * from the kit of it-mat-2 (same calls, same attributes data-im-*); own here: numbers with the point (1.000), numbers in words to 9.999, hg dm mm cl,
 * a box that takes its number from the task (data-im-dato), and build() draws again until no number the child must find is printed on the page.
 * What the gate reads (qa/verify-it-mat-3.js): data-im-item / -opt / -right / -need (closed questions), data-im-key (what belongs in a box),
 * data-im-free (the child's own answer), data-im-line (a printed calculation), data-im-fact (what the drawing or the sentence says, as JSON).
 */
'use strict';
const T = require('../../../primitives/_tokens.js').color;
const { makeRng } = require('../../../lib/rng.js');
const W = 675, NB = '\u00a0';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** drawings of the sibling batches, only imported */
const A = new Proxy({}, { get: (_, k) => require('./_nl-math-gaps-art.js')[k] });
const D = new Proxy({}, { get: (_, k) => require('../fr-math-gaps-art.js')[k] });
const D4 = new Proxy({}, { get: (_, k) => require('../math-de-c4-art.js')[k] });
const SK = new Proxy({}, { get: (_, k) => require('./_sv-lit-k-art2.js')[k] });
const SP = new Proxy({}, { get: (_, k) => require('./_sv-p-themes-art.js')[k] });
const SW = new Proxy({}, { get: (_, k) => require('./_sv-world-k-kit.js')[k] });

/** a calculation, a number and its unit stay on one line */
const lis = (s) => String(s).replace(/(^|[^\p{L}])(il|nel|del|al|dal|sul) (?=(?:1|8|11|8\d|8\d\d|8\.\d{3}|11\.\d{3})(?![\d,:]|\.\d))/giu, (m, a, w) => a + { il: 'l’', nel: 'nell’', del: 'dell’', al: 'all’', dal: 'dall’', sul: 'sull’' }[w.toLowerCase()].replace(/^./, (c) => (w[0] === w[0].toUpperCase() ? c.toUpperCase() : c)));
const tie = (s) => lis(s).replace(/(\d|…|\?) ([+−×·:=<>]) (?=[\d…?])/g, `$1${NB}$2${NB}`)
  .replace(/(\d|…) (?=(?:€|°C|kg|hg|km|dm|cm|mm|dl|cl|min|ett[oi]|grad[oi]|chilometr[oi]|h|g|m|l|centesim[oi]|minut[oi]|grammi|chil[oi]|litr[oi]|quadrat[oi]|quadrett[oi]|person[ae]|figurin[ae]|ruot[ae]|zamp[ae]|cent|centimetr[oi]|metr[oi]|spann[ae]|pied[ei]|man[oi]|pass[oi]|cubett[oi]|quadrett[oi]|mattoncin[oi]|pezz[oi]|righell[oi]|part[ei]|decin[ae]|unità|euro|monet[ae]|banconot[ae]|casell[ae]|volt[ae]|or[ae]|giorni|fil[ae]|righe|pagin[ae]|bambini|lati|punt[oi]|linee)(?!\p{L}))/gu, `$1${NB}`).replace(/ ([VF])(?=[.,;)]|$)/g, `${NB}$1`);
const up = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/* ------------------------------------------------------------------ the page that is being built */
let P = null;
const page = () => P;
const SIGNS = { stjarna: 'Riga della stella', moln: 'Riga della nuvola', hjarta: 'Riga del cuore', boll: 'Riga della palla', vlag: 'Riga della bandierina', mane: 'Riga della luna' };
const start = (def, level, ctx) => {
  const v = Math.max(1, Number(ctx.seedVariant || ctx.variant || 1)) + (ctx.dopo || 0);
  P = { def, level, v, mode: def.mode, rng: makeRng(`im|${def.mode}|${level}|${v}${ctx.salt ? '|' + ctx.salt : ''}`), part: 0, lab: '', keys: [], says: [], printed: [], signs: null, sg: 0 };
  P.plus = (require('./_it-mat-3-alte.js')[def.mode] || [])[level - 1] || 0; P.signs = makeRng(`im|sg|${def.mode}|${level}|${v}`).shuffle(Object.keys(SIGNS)); return P;
};
const note = (text) => { if (text) P.keys.push([P.part, P.lab, tie(text)]); };
const say = (text) => { if (text) P.says.push([P.part, P.lab, tie(text)]); };

const CSS = `.im{font-family:'Nunito',sans-serif;color:${T.ink};width:${W}px;flex:1 1 auto;display:flex;flex-direction:column;justify-content:space-between;gap:13px;box-sizing:border-box;padding-bottom:6px}
.im-t{font-weight:700;font-size:18px;line-height:24px}
.im-h{display:flex;align-items:center;gap:9px;font-weight:800;font-size:18px;line-height:23px}
.im-n{width:28px;height:28px;border-radius:50%;background:${T.teal};color:#FFFFFF;font-family:'Baloo 2',cursive;font-weight:700;font-size:18px;line-height:28px;text-align:center;flex-shrink:0}
.im-l{font-family:'Baloo 2',cursive;font-weight:700;font-size:19px;line-height:24px;color:${T.teal};min-width:24px;flex-shrink:0}
.im-c{box-sizing:border-box;background:#FFFFFF;border:2px solid ${T.grid};border-radius:12px;padding:8px 12px;display:flex;align-items:center;gap:10px}
.im-b{box-sizing:border-box;display:inline-block;border:2.2px solid ${T.ink};border-radius:8px;background:#FFFFFF;vertical-align:middle;flex-shrink:0}
.im-s{display:flex;flex-direction:column;gap:9px}
.im-w{border-bottom:2px solid ${T.inkSoft};height:36px;font-weight:700;font-size:18px;line-height:34px}
.im-r{box-sizing:border-box;background:${T.cream};border:2px solid ${T.creamDeep};border-radius:12px;padding:9px 14px;font-weight:700;font-size:18px;line-height:25px}
.im-o{box-sizing:border-box;border:2px solid ${T.grid};border-radius:14px;background:#FFFFFF;display:flex;align-items:center;justify-content:center;line-height:0}
.im-p{box-sizing:border-box;border:2px solid ${T.grid};border-radius:18px;background:#FFFFFF;padding:5px 14px;font-weight:700;display:inline-flex;align-items:center;justify-content:center}
.im-row{box-sizing:border-box;border:2.5px solid ${T.tealSoft};border-radius:16px;background:#F4FAF9;padding:8px;display:flex;gap:10px;align-items:stretch}
.im-draw{box-sizing:border-box;border:2.4px dashed ${T.coral};border-radius:14px;background:#FFFFFF;display:flex;align-items:center;justify-content:center;flex-shrink:0;overflow:hidden}`;

/* ------------------------------------------------------------------ parts of a grade page */
const part = (title, f, o = {}) => { P.part++; P.lab = ''; if (title) { title = lis(title); P.printed.push(title); } const n = P.part, inner = [].concat(f()).filter(Boolean).join(''); P.lab = ''; return `<div class="im-s" data-im-part="${n}"${o.gap ? ` style="gap:${o.gap}px"` : ''}>${title ? `<div class="im-h"><span class="im-n">${n}</span><span data-im-box style="max-width:${W - 40}px">${esc(tie(title))}</span></div>` : ''}${inner}</div>`; };
const abc = (i) => 'abcdefghilmn'[i] + ')';
const lab = (i) => { P.lab = abc(i); return `<span class="im-l">${abc(i)}</span>`; };
const card = (html, o = {}) => `<div class="im-c" data-im-box${o.attr ? ' ' + o.attr : ''} style="${o.w ? `width:${o.w}px;` : ''}${o.h || P.plus ? `min-height:${(o.h || 0) + P.plus}px;` : ''}${o.st || ''}">${html}</div>`;
const cols = (list, n, gap = 9) => `<div style="display:grid;grid-template-columns:repeat(${n},minmax(0,1fr));gap:${gap}px;width:${W}px">${list.join('')}</div>`;
const col = (list, gap = 6, st = '') => `<div style="display:flex;flex-direction:column;gap:${gap}px;${st}">${[].concat(list).filter(Boolean).join('')}</div>`;
const row = (list, gap = 10, st = '') => `<div style="display:flex;align-items:center;gap:${gap}px;${st}">${[].concat(list).filter(Boolean).join('')}</div>`;
const text = (s, o = {}) => { s = lis(s); P.printed.push(s); return `<div class="im-t" data-im-box style="${o.w ? `width:${o.w}px;` : ''}${o.fs ? `font-size:${o.fs}px;line-height:${Math.round(o.fs * 1.33)}px;` : ''}${o.st || ''}">${esc(tie(s)).replace(/\n/g, '<br>')}</div>`; };
const read = (s, o = {}) => { s = lis(s); P.printed.push(s); return `<div class="im-r" data-im-box style="width:${o.w || W}px;${o.st || ''}">${esc(tie(s)).replace(/\n/g, '<br>')}</div>`; };
const fact = (o) => (o === undefined ? '' : ` data-im-fact="${esc(JSON.stringify(o))}"`);
/** an answer box; key null = the child's own answer */
const box = (key, o = {}) => `<span class="im-b" data-im-box ${key === null ? 'data-im-free="1"' : `data-im-key="${esc(key)}"`}${o.dato ? ' data-im-dato="1"' : ''}${fact(o.fact)} style="width:${o.w || Math.max(46, 24 + String(key === null ? '' : key).length * 13)}px;height:${o.h || 36}px${o.round ? ';border-radius:50%' : ''}"></span>`;
/** '7 + 3 = [10]': the boxes in square brackets; with the keys in it is true; [?] = the child's own number */
function eq(s, o = {}) {
  P.printed.push(s.replace(/\[[^\]]*\]/g, '…')); if (!o.nokey) note(s.replace(/[[\]]/g, ''));
  const fs = o.fs || 21;
  return `<span ${o.plain ? 'data-im-plain' : 'data-im-line'}="${esc(s.replace(/[[\]]/g, ''))}" data-im-box${fact(o.fact)} style="display:inline-flex;align-items:center;gap:5px;white-space:pre;font-weight:700;font-size:${fs}px;line-height:${fs + 6}px">${s.split(/(\[[^\]]*\])/).filter((b) => b.trim()).map((b) => { const m = /^\[(.*)\]$/.exec(b); return m ? box(m[1] === '?' ? null : m[1], /^[+−×:]$/.test(m[1]) ? { w: 34, h: 34, round: 1 } : { w: o.w, h: o.h, dato: o.dato }) : `<span>${esc(b.trim()).replace(/ /g, NB)}</span>`; }).join('')}</span>`;
}
/** options to circle in a grade page (text); right = the text of the right one or a list of them */
function choice(opts, right, o = {}) {
  const R = [].concat(right); if (new Set(opts).size !== opts.length || R.some((r) => !opts.includes(r))) throw new Error('it-mat-3: options ' + JSON.stringify(opts) + ' / ' + right);
  P.printed.push(...opts); if (!o.nokey) note(o.key || R.join(', '));
  return `<div data-im-item="${esc(o.id || 'q')}" data-im-need="${R.length}"${fact(o.fact)} style="display:flex;${o.stack ? 'flex-direction:column;align-items:flex-start;gap:6px' : `flex-wrap:${o.nw ? 'nowrap;flex-shrink:0' : 'wrap'};gap:6px ${o.gap || 12}px`}">${opts.map((x) => `<span class="im-p" data-im-opt="${esc(x)}" data-im-right="${R.includes(x) ? 1 : 0}" data-im-box style="font-size:${o.fs || 18}px;line-height:${Math.round((o.fs || 18) * 1.3)}px${o.minW ? `;min-width:${o.minW}px` : ''}">${esc(tie(x))}</span>`).join('')}</div>`;
}
/** options that are pictures: [{ w, right, html }] */
function pics(opts, o = {}) {
  if (!o.nokey) note(o.key || opts.filter((x) => x.right).map((x) => x.w).join(', '));
  return `<div data-im-item="${esc(o.id || 'q')}" data-im-need="${opts.filter((x) => x.right).length}"${fact(o.fact)} style="display:flex;gap:${o.gap || 9}px;${o.st || ''}">${opts.map((x) => `<div class="im-o" data-im-opt="${esc(x.w)}" data-im-right="${x.right ? 1 : 0}" data-im-box style="${o.w ? `width:${o.w}px` : 'flex:1 1 0'};height:${o.h || 90}px;padding:3px;gap:3px">${x.html}</div>`).join('')}</div>`;
}
const lines = (n, starter, what, w = W, h = 36) => { if (starter) P.printed.push(starter); if (what) note(what); return `<div data-im-write="${n}" style="width:${w}px;display:flex;flex-direction:column;gap:2px">${Array.from({ length: n }, (_, i) => `<div class="im-w" style="height:${h}px;line-height:${h - 2}px">${i === 0 && starter ? esc(starter) : ''}</div>`).join('')}</div>`; };
/** an empty place to draw in */
const draw = (w, h, inner = '', o = {}) => `<div class="im-draw" data-im-box data-im-draw="1" style="width:${w}px;height:${h}px;${o.st || ''}">${inner}</div>`;
const svg = (w, h, inner, o = {}) => `<svg xmlns="http://www.w3.org/2000/svg" width="${o.px || w}" height="${o.px ? Math.round(o.px * h / w) : h}" viewBox="0 0 ${w} ${h}" data-lcs-prim="sk-art" data-im-box style="display:block;flex-shrink:0"${o.attr || ''}${fact(o.fact)}>${inner}</svg>`;
const tx = (x, y, s, fs, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-family="${o.f || 'Nunito'}" font-weight="${o.b || 800}" font-size="${fs}" fill="${o.c || T.ink}">${esc(s)}</text>`;
const flex = (inner, gap = 8, st = '') => `<div style="display:flex;align-items:center;justify-content:center;gap:${gap}px;line-height:0;${st}">${[].concat(inner).join('')}</div>`;
const colm = (inner, gap = 6, st = '') => `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${gap}px;line-height:0;${st}">${[].concat(inner).join('')}</div>`;

/* ------------------------------------------------------------------ rows of a page of the infanzia */
const signHtml = (id, px) => (id === 'vlag' ? A.vlag(px) : SK.rowSign(id, px));
/**
 * list: [{ say, key?, lead?: (w, h) => html, opts?: [{ w, right, html: (w, h) => html }], tail?: (w, h) => html, fact? }]
 * o: { avail, leadW, optW, gap, max }. The sign, what is read aloud and the key belong together.
 */
function rows(list, o = {}) {
  const n = list.length, gap = o.gap === undefined ? 11 : o.gap, h = Math.min(o.max || 999, Math.floor(((o.avail || 690) - (n - 1) * gap) / n)), leadW = o.leadW || 0, keep = P.lab;
  const html = `<div data-im-rows="1" style="display:flex;flex-direction:column;gap:${gap}px;width:${W}px">${list.map((r) => {
    const sg = P.signs[P.sg++]; if (!sg) throw new Error('it-mat-3: more than six rows'); P.lab = SIGNS[sg];
    const opts = r.opts || [], k = opts.length, lw = r.leadW === undefined ? leadW : r.leadW, room = W - 21 - 54 - 10 - (lw ? lw + 10 : 0), ow = o.optW || Math.floor((room - (k - 1) * 10) / Math.max(1, k)), ih = h - 21, oh = Math.min(ih, o.optH || ih);
    if (r.say) say(r.say); note(r.key || opts.filter((x) => x.right).map((x) => x.w).join(', '));
    return `<div class="im-row" ${k ? `data-im-item="row" data-im-need="${opts.filter((x) => x.right).length}"` : 'data-im-task="1"'} data-im-say="${esc(r.say || '')}"${fact(r.fact)} style="height:${h}px"><div style="width:54px;flex-shrink:0;display:flex;align-items:center;justify-content:center"><div data-im-sign="${sg}" style="line-height:0">${signHtml(sg, 48)}</div></div>` +
      (lw ? `<div data-im-lead="1" style="width:${lw}px;flex-shrink:0;display:flex;align-items:center;justify-content:center;line-height:0">${r.lead ? r.lead(lw, ih) : ''}</div>` : '') +
      opts.map((x) => `<div class="im-o" data-im-opt="${esc(x.w)}" data-im-right="${x.right ? 1 : 0}" style="${o.optW ? `width:${ow}px;flex-shrink:0` : 'flex:1 1 0'};${oh < ih ? `height:${oh}px;align-self:center;` : ''}flex-direction:column;gap:4px;padding:3px">${x.html(ow - 12, oh - 10)}</div>`).join('') +
      (r.tail ? `<div style="flex:1 1 0;display:flex;align-items:center;justify-content:center;line-height:0;gap:10px">${r.tail(room, ih)}</div>` : '') + '</div>';
  }).join('')}</div>`;
  P.lab = keep; return html;
}
/** the picture the whole page looks at */
const look = (html, h, o = {}) => `<div data-im-box${fact(o.fact)} style="box-sizing:border-box;width:${o.w || W}px;height:${h}px;background:${T.cream};border:2px solid ${T.creamDeep};border-radius:14px;display:flex;align-items:center;justify-content:center;gap:${o.gap || 14}px;padding:6px 10px;line-height:0;flex-shrink:0">${html}</div>`;
const num = (n, px, o = {}) => A.num(n, px, o).replace('data-nlg-num', 'data-im-num');
const nOpt = (v, right, k = 0.68) => ({ w: String(v), right, html: (w, h) => num(v, Math.min(w, h, 90), { k }) });
const src = (p) => A.src(p);
const IM = new Proxy({}, { get: (_, k) => require('./_it-mat-1-disegni.js').OWN[k] });
/** dk: drawings of the sister batches for the youngest: 'dk:g:p-lygte#r' */
const QK = new Proxy({}, { get: (_, k) => require('./_da-p-pages-kit.js')[k] });
const scena = (p, w, h) => QK.pic(p, Math.floor(w), Math.floor(h), `data-svk-again="1"`);
const pic = (p, px, st = '') => (/^dk:/.test(p) ? scena(p.slice(3), px, px) : /^im:/.test(p) ? IM[p.slice(3)](Math.floor(px)) : /^nlg:/.test(p) ? A.ding(p.slice(4), px) : `<img class="ws-icon" src="${src(p)}" alt="" data-im-pic="${p}" style="width:${Math.floor(px)}px;height:${Math.floor(px)}px;object-fit:contain;display:block;flex-shrink:0;${st}">`);
const pOpt = (p, w0, right, max = 130) => ({ w: w0, right, html: (w, h) => pic(p, Math.min(w, h, max)) });
const dOpt = (w0, right, f) => ({ w: w0, right, html: f });
const thumb = (up1, px) => SW.THUMBS[up1 ? 0 : 1][1](px);
const thumbs = (yes, words = ['pollice in su', 'pollice in giù']) => [0, 1].map((j) => ({ w: words[j], right: (yes ? 0 : 1) === j, html: (w, h) => thumb(j === 0, Math.min(w, h, 72)) }));
/** the children of the class: one drawn child has one name on every page (the eight portraits of _sv-lit-k-art.js) */
const KIDS = ['Tommaso', 'Amir', 'Giulia', 'Aurora', 'Sofia', 'Leonardo', 'Aisha', 'Mattia'];
const kid = (i, px) => SW.portrait(i, px).replace('<svg', `<svg data-im-kid="${i}"`);


/* ------------------------------------------------------------------ words: [picture, one, more than one, m | f, gender of the plural if other] */
const THING = {
  mela: ['fruits/apple', 'mela', 'mele', 'f'], pera: ['fruits/pear', 'pera', 'pere', 'f'], banana: ['fruits/banana', 'banana', 'banane', 'f'], fragola: ['fruits/strawberry', 'fragola', 'fragole', 'f'], arancia: ['fruits/orange', 'arancia', 'arance', 'f'], limone: ['fruits/lemon', 'limone', 'limoni', 'm'], ciliegia: ['im:ciliegia', 'ciliegia', 'ciliegie', 'f'],
  carota: ['vegetables/carrot', 'carota', 'carote', 'f'], pomodoro: ['vegetables/tomato', 'pomodoro', 'pomodori', 'm'], biscotto: ['At the Supermarket/cookie', 'biscotto', 'biscotti', 'm'], uovo: ['im:uovo', 'uovo', 'uova', 'm', 'f'],
  macchinina: ['toys/car', 'macchinina', 'macchinine', 'f'], macchina: ['toys/car', 'macchina', 'macchine', 'f'], palla: ['toys/ball', 'palla', 'palle', 'f'], orsetto: ['toys/teddy_bear', 'orsetto', 'orsetti', 'm'], dado: ['toys/dice', 'dado', 'dadi', 'm'], trenino: ['toys/train', 'trenino', 'trenini', 'm'], aquilone: ['toys/kite', 'aquilone', 'aquiloni', 'm'], palloncino: ['toys/balloon', 'palloncino', 'palloncini', 'm'], robot: ['toys/robot', 'robot', 'robot', 'm'],
  fiore: ['spring/flower', 'fiore', 'fiori', 'm'], farfalla: ['spring/butterfly', 'farfalla', 'farfalle', 'f'], pesce: ['pets/fish', 'pesce', 'pesci', 'm'], ghianda: ['miscellaneous/acorn', 'ghianda', 'ghiande', 'f'], castagna: ['im:castagna', 'castagna', 'castagne', 'f'], conchiglia: ['beach/seashell', 'conchiglia', 'conchiglie', 'f'], pigna: ['miscellaneous/pinecone', 'pigna', 'pigne', 'f'], foglia: ['spring/leaf', 'foglia', 'foglie', 'f'], sasso: ['im:sasso', 'sasso', 'sassi', 'm'],
  libro: ['classroom/book', 'libro', 'libri', 'm'], matita: ['classroom/pencil', 'matita', 'matite', 'f'], pastello: ['classroom/crayon', 'pastello', 'pastelli', 'm'], quaderno: ['classroom/notebook', 'quaderno', 'quaderni', 'm'], gomma: ['classroom/eraser', 'gomma', 'gomme', 'f'], zaino: ['classroom/backpack', 'zaino', 'zaini', 'm'],
  tazza: ['kitchen tools/mug', 'tazza', 'tazze', 'f'], bicchiere: ['kitchen tools/glass', 'bicchiere', 'bicchieri', 'm'], piatto: ['kitchen tools/plate', 'piatto', 'piatti', 'm'], cucchiaio: ['kitchen tools/spoon', 'cucchiaio', 'cucchiai', 'm'], berretto: ['winter/hat', 'berretto', 'berretti', 'm'], uccellino: ['birds 2/robin', 'uccellino', 'uccellini', 'm'],
};
const VOC = /^[aeiouhAEIOUH]/, LO = /^(z|s[^aeiou]|gn|ps|pn|x|y|i[aeou])/i;
/** the articles: il libro, lo zaino, l’uovo, la mela; i libri, gli zaini, le mele */
const artS = (w, g) => (VOC.test(w) ? 'l’' : g === 'f' ? 'la ' : LO.test(w) ? 'lo ' : 'il ') + w;
const artP = (w, g) => (g === 'f' ? 'le ' : VOC.test(w) || LO.test(w) ? 'gli ' : 'i ') + w;
const artU = (w, g) => (g === 'f' ? (VOC.test(w) ? 'un’' : 'una ') : LO.test(w) ? 'uno ' : 'un ') + w;
const TH = (k) => { if (!THING[k]) throw new Error('it-mat-3: no word ' + k); return THING[k]; }, gp = (k) => TH(k)[4] || TH(k)[3];
const uno = (k) => TH(k)[1], piu = (k) => TH(k)[2], il = (k) => artS(TH(k)[1], TH(k)[3]), i = (k) => artP(TH(k)[2], gp(k)), un = (k) => artU(TH(k)[1], TH(k)[3]);
const quanti = (k) => (gp(k) === 'f' ? 'quante ' : 'quanti ') + TH(k)[2];
/** the ending o / a of a word that belongs to the thing: o(k) one, e(k) more than one */
const fin = (k, n = 2) => (n === 1 ? (TH(k)[3] === 'f' ? 'a' : 'o') : gp(k) === 'f' ? 'e' : 'i');
/** di, a, da, in, su with the article: di + «lo zaino» = «dello zaino» */
const pre = (p, s) => { const m = /^(il |lo |la |l’|i |gli |le )(.*)$/.exec(s); if (!m) return p + ' ' + s; const root = { di: 'de', a: 'a', da: 'da', in: 'ne', su: 'su' }[p], e = { 'il ': 'l ', 'lo ': 'llo ', 'la ': 'lla ', 'l’': 'll’', 'i ': 'i ', 'gli ': 'gli ', 'le ': 'lle ' }[m[1]]; return root + e + m[2]; };
const NUMS = ['zero', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove', 'dieci', 'undici', 'dodici', 'tredici', 'quattordici', 'quindici', 'sedici', 'diciassette', 'diciotto', 'diciannove', 'venti'];
const DEC = ['', '', 'venti', 'trenta', 'quaranta', 'cinquanta', 'sessanta', 'settanta', 'ottanta', 'novanta'];
const word = (n) => (n <= 20 ? NUMS[n] : n === 100 ? 'cento' : (() => { const d = DEC[Math.floor(n / 10)], u = n % 10; if (n > 99) return grande(n); return u === 0 ? d : (u === 1 || u === 8 ? d.slice(0, -1) : d) + (u === 3 ? 'tré' : NUMS[u]); })());
/** 101 to 9.999 in one word; centootto, centoottanta have two accepted spellings and never stand on a page */
function grande(n) { const k = Math.floor(n / 1000), h = Math.floor(n / 100) % 10, r = n % 100; return (k ? (k === 1 ? 'mille' : NUMS[k] + 'mila') : '') + (h ? (h === 1 ? '' : NUMS[h]) + 'cento' : '') + (r ? (r === 3 ? 'tré' : word(r)) : ''); }
const dubbio = (n) => n > 100 && Math.floor(n / 100) % 10 > 0 && [8, 11, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89].includes(n % 100);
/** a number with its thing: una mela, 3 mele; in words: tre mele */
const n1 = (k, n) => (n === 1 ? un(k) : `${n} ${piu(k)}`), w1 = (k, n) => (n === 1 ? un(k) : `${NUMS[n]} ${piu(k)}`), ord = (k, n) => (n === 1 ? (TH(k)[3] === 'f' ? 'una' : 'uno') : NUMS[n]);
const list = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1]);

/* ------------------------------------------------------------------ money: coins show their value side, notes are drawn simply, never like a copy */
const EURO = (v) => (v < 100 ? `${v}${NB}cent` : `${v / 100}${NB}€`);
/** a price in cents as it is written in Italy: 2 €, 1,50 €, 80 centesimi */
const eur = (c) => (c % 100 === 0 ? `${c / 100}${NB}€` : c < 100 ? `${c}${NB}cent` : `${(c / 100).toFixed(2).replace('.', ',')}${NB}€`);
const soldo = (c, s = 1) => require('./_it-mat-1-soldi.js').soldo(c, s);
const tag = (c, w = 92) => { const t = typeof c === 'number' ? eur(c) : c; return svg(108, 52, `<path d="M20 2 H105 V49 H20 L3 26 Z" fill="#FFF3C4" stroke="#B4752A" stroke-width="2.2" stroke-linejoin="round"/><circle cx="17" cy="26" r="3.8" fill="#FFFFFF" stroke="#B4752A" stroke-width="1.8"/>` + tx(64, t.length > 5 ? 34 : 36, t, t.length > 6 ? 19 : t.length > 4 ? 21 : 27), { px: w, attr: ` data-im-price="${c}"` }); };

/* ------------------------------------------------------------------ for the youngest: rings to colour, cards to cut out and put in order */
const ring = (px = 44, at = '') => `<span class="im-b" data-im-ring="1"${at} style="width:${px}px;height:${px}px;border-radius:50%;border-width:3px"></span>`;
const rings = (n, of, px = 44, gap = 12) => `<div ${n === null ? 'data-im-free="1"' : `data-im-count="${n}" data-im-of="${of}"`} style="display:flex;gap:${gap}px;justify-content:center;align-items:center;flex-wrap:wrap">${Array.from({ length: of }, () => ring(px)).join('')}</div>`;
const scissors = (px) => svg(100, 100, '<g fill="none" stroke="#3A3530" stroke-width="5" stroke-linecap="round"><path d="M34,66 L84,10 M66,66 L16,10"/><ellipse cx="24" cy="80" rx="14" ry="13" stroke="#F2784B"/><ellipse cx="76" cy="80" rx="14" ry="13" stroke="#F2784B"/></g>', { px });
const pips = (n, px = 14) => `<span style="position:absolute;left:9px;top:9px;display:flex;gap:4px">${Array.from({ length: n }, () => `<span style="display:block;width:${px}px;height:${px}px;border-radius:50%;background:${T.teal}"></span>`).join('')}</span>`;
/** seq [[word, (w, h) => html]] in the right order: places with 1, 2, 3 dots on the left, the cards to cut out on the right, in another order on every copy */
function cards(seq, o = {}) {
  const n = seq.length, h = o.h || 690, extra = o.extra || [], all = [...seq.map((x, j) => [...x, j + 1]), ...extra.map((x) => [...x, 0])], m = all.length, gap = 10, cw = 300, ch = Math.floor((h - (n - 1) * gap) / n), kh = Math.floor((h - (m - 1) * gap) / m);
  const orders = []; const go = (a) => { if (a.length === m) { if (a.every((x, j) => x !== j) || (m === 2 && a[0] === 1)) orders.push(a); return; } for (let x = 0; x < m; x++) if (!a.includes(x)) go([...a, x]); }; go([]);
  const ok = m > 3 ? orders.filter((a) => a.join() !== a.slice().sort((p, q) => q - p).join()) : orders, sh = makeRng(`im|cards|${P.mode}|${P.level}|${m}`).shuffle(ok)[(P.v - 1) % ok.length].map((x) => all[x]);
  if (!o.open) note(seq.map((x, j) => `${j + 1} ${x[0]}`).join(' · ') + (extra.length ? `; non serve: ${extra.map((x) => x[0]).join(', ')}` : ''));
  const stack = (L) => `<div style="display:flex;flex-direction:column;gap:${gap}px;width:${cw}px;height:${h}px">${L.join('')}</div>`;
  return `<div data-im-cards="${n}"${o.open ? ' data-im-free="1"' : ''} style="display:flex;justify-content:space-between;width:${W}px;height:${h}px">${stack(seq.map((x, j) => `<div class="im-draw" data-im-draw="1" data-im-slot="${j + 1}" style="position:relative;width:${cw}px;height:${ch}px">${pips(j + 1)}</div>`))}<div style="width:50px;display:flex;flex-direction:column;align-items:center">${scissors(34)}<div style="flex:1 1 auto;border-left:3px dashed ${T.inkSoft}"></div></div>${stack(sh.map((x) => `<div class="im-o" data-im-card="${esc(x[0])}" data-im-n="${o.open ? 0 : x[2]}" style="width:${cw}px;height:${kh}px;border:2.5px dashed ${T.inkSoft};border-radius:4px">${x[1](cw - 16, kh - 14)}</div>`))}</div>`;
}

/* ------------------------------------------------------------------ choosing */
const ri = (a, b) => P.rng.int(a, b);
const pick = (l) => P.rng.pick(l);
const mix = (l) => P.rng.shuffle(l.slice());
const seat = (right, wrong, at) => { const a = wrong.slice(); a.splice(at, 0, right); return a; };
function until(f, what = '') { for (let i = 0; i < 20000; i++) { const x = f(i); if (x !== null && x !== undefined && x !== false) return x; } throw new Error(`it-mat-3 ${P.mode}: no draw ${what}`); }
/** n different things of f(); key(x) says what must differ (a list: none of them twice) */
function many(n, f, key = JSON.stringify) { const out = [], seen = new Set(); until(() => { const x = f(out.length); if (x === null || x === undefined || x === false) return null; const k = [].concat(key(x)); if (k.some((q) => seen.has(q))) return null; k.forEach((q) => seen.add(q)); out.push(x); return out.length === n || null; }, 'of ' + n); return out; }
/** where copy i begins in a list of n when every copy takes k: one further on after each full round, so the groups do not come back */
const startAt = (i, k, n) => { let a = n, b = k; while (b) [a, b] = [b, a % b]; return (i * k + (a > 1 ? Math.floor(i / (n / a)) : 0)) % n; };
/** k of a list for this copy: the copies of a level share as little as the length of the list allows; lv false = the same walk on every level */
function deal(list, k, salt, lv = true) { const L = makeRng(`im|${P.mode}|${salt}`).shuffle(list.slice()), n = L.length, at = startAt((lv ? P.level * 5 : 0) + P.v - 1, k, n); if (n < k) throw new Error(`it-mat-3 ${P.mode}: list too short: ${salt}`); return Array.from({ length: k }, (_, i) => L[(at + i) % n]); }
/** n of ALL possible tasks for this copy, one per key: the copies of a level walk on through the same shuffled list, so they meet the same task as late as possible */
/** no thing more than `max` times on the sheet, so that no picture is known as the answer from the row before */
const mixed = (L, max = 2) => { const n = {}; L.flat().forEach((k) => { n[k] = (n[k] || 0) + 1; }); return Object.values(n).every((x) => x <= max); };
function walk(list, n, salt, key = JSON.stringify, seen = new Set()) { const L = makeRng(`im|${P.mode}|${P.level}|${salt}`).shuffle(list.slice()), at = startAt(P.v - 1, n, L.length), out = []; for (let i = 0; i < L.length && out.length < n; i++) { const x = L[(at + i) % L.length], k = [].concat(key(x)); if (k.some((q) => seen.has(q))) continue; k.forEach((q) => seen.add(q)); out.push(x); } if (out.length < n) throw new Error(`it-mat-3 ${P.mode}: list too short: ${salt}`); return out; }
/** all pairs a..b x c..d that fit */
const grid2 = (a, b, c, d, f = () => true) => { const L = []; for (let x = a; x <= b; x++) for (let y = c; y <= d; y++) if (f(x, y)) L.push([x, y]); return L; };
const _tup = new Map();
/** where the right answer sits in n rows of k: never a pattern, never the same on neighbouring copies, evenly over all copies */
function spots(n, k, salt = '') {
  const id = [P.mode, P.level, n, k, salt].join('|');
  if (!_tup.has(id)) { const L = []; for (let m = 0; m < k ** n; m++) { const a = Array.from({ length: n }, (_, i) => Math.floor(m / k ** i) % k), c = Array.from({ length: k }, (_, x) => a.filter((q) => q === x).length); if (n > 1 && Math.max(...c) > Math.max(1, Math.ceil(n / k) + (n > 5 ? 1 : 0), k === 2 ? n - 1 : 0)) continue; if (n > 3 && a.every((x, i) => i < 2 || x === a[i - 2])) continue; L.push(a); } _tup.set(id, makeRng('im|sp|' + id).shuffle(L)); }
  const L = _tup.get(id); return L[(P.v - 1) % L.length];
}
/** two of each kind among four rows, another order on every copy */
const half = (salt = '') => deal([[1, 1, 0, 0], [0, 1, 1, 0], [1, 0, 0, 1], [0, 0, 1, 1], [1, 0, 1, 0], [0, 1, 0, 1]], 1, 'half' + salt)[0].map((x) => x === 1);
const yesNo = (n, salt = '') => spots(n, 2, 'yn' + salt).map((x) => x === 0);
/** k wrong numbers near v inside lo … hi: the right one is as often the smallest, a middle one or the largest */
function near(v, k, lo, hi, not = []) {
  const ok = (x) => x >= lo && x <= hi && x !== v && !not.includes(x), low = [1, 2, 3, 4].map((d) => v - d).filter(ok), high = [1, 2, 3, 4].map((d) => v + d).filter(ok), ways = [];
  for (let a = 0; a <= k; a++) if (low.length >= a && high.length >= k - a) ways.push(a);
  if (!ways.length) throw new Error(`it-mat-3 ${P.mode}: no wrong numbers for ${v}`);
  const a = pick(ways), take = (L, m) => mix(L.slice(0, m + 1)).slice(0, m); return mix([...take(low, a), ...take(high, k - a)]);
}
const numOpts = (v, k, at, lo, hi, not) => seat(nOpt(v, true), near(v, k - 1, lo, hi, not).map((x) => nOpt(x, false)), at);

/* ------------------------------------------------------------------ the page and the page of the teacher */
const HEAD = { how: 'Come si lavora', need: 'Che cosa serve', say: 'Da leggere ad alta voce', key: 'Soluzioni', talk: 'Parliamone', know: 'Da sapere' };
const glue = (a, b) => a + (/[?!]»?$/.test(a) ? ' ' : ', ') + b;
const lst = (L) => { let last = null, multi = P.part > 1 || new Set(L.map((x) => x[0])).size > 1; const out = []; for (const [p, l, t] of L) { const id = p + '|' + l; if (id === last && l) { out[out.length - 1] = glue(out[out.length - 1], t); continue; } if (id === last && !l && t.length < 26 && out[out.length - 1].length < 90) { out[out.length - 1] = glue(out[out.length - 1], t); continue; } last = id; out.push(`${multi && p ? `${p}${l && l.length < 3 ? '' : '.'} ` : ''}${l ? (l.length < 3 ? l + ' ' : l + ': ') : ''}${t}`); } return out; };
/** a), b) … of one part on one line where they are short */
const flow = (L) => { const out = []; for (const s of L) { const p = out[out.length - 1], m = /^(\d )?([b-n]\) .*)$/.exec(s); if (m && p && s.length < 40 && p.length + s.length < 84 && /^(\d )?[a-n]\)/.test(p) && (!m[1] || p.startsWith(m[1]))) out[out.length - 1] += '   ' + m[2]; else out.push(s); } return out; };
const nf = (n) => String(n).replace('.', ',').replace(/^\d{4,}/, (x) => x.replace(/\B(?=(\d{3})+$)/g, '.'));
const NUMRE = /\d{1,2}:\d\d|\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+,\d+|\d+/g;
/** the numbers of two digits and more that the child must find and that are printed on the page (or in its title) all the same: rule 35, the same way as the gate reads it */
function visti(html, head = '') {
  const keys = new Set(), num = new Set(), h = html.replace(/<style>[\s\S]*?<\/style>/g, ''), J = (x) => JSON.parse(x.replace(/&quot;/g, '"').replace(/&amp;/g, '&')), dec = (c) => `${nf(Math.floor(c / 100))},${String(c % 100).padStart(2, '0')}`;
  for (const m of h.matchAll(/<[^>]*data-im-key="([^"]*)"[^>]*>/g)) if (!/data-im-dato|data-im-op=/.test(m[0]) && /^(?:−\d+|\d{2,}|\d{1,3}(?:\.\d{3})+|\d+,\d+|\d+:\d\d)$/.test(m[1])) keys.add(m[1]);
  for (const m of h.matchAll(/data-im-col="([^"]*)"/g)) { const f = J(m[1]), t = f.op === '+' ? f.A.reduce((a, b) => a + b, 0) : f.op === '−' ? f.A[0] - f.A[1] : f.A[0] * f.A[1]; if (f.sum === undefined && !f.vuoti && t > 9) keys.add(f.dec ? dec(t) : nf(t)); if (!f.vuoti) f.A.forEach((x) => num.add(f.dec ? dec(x) : nf(x))); if (f.sum) num.add(f.dec ? dec(f.sum) : nf(f.sum)); }
  for (const m of h.matchAll(/data-im-div="(\d+):(\d+)"/g)) { num.add(nf(+m[1])); num.add(m[2]); const q = Math.floor(m[1] / m[2]); if (q > 9) keys.add(nf(q)); }
  const t = head + ' ' + h.replace(/<[^>]*>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\u00a0/g, ' '); for (const x of t.match(NUMRE) || []) num.add(/^\d{4,}$/.test(x) ? nf(+x) : x); for (const x of t.match(/−\d+(?= °C)/g) || []) num.add(x);
  return [...keys].filter((k) => num.has(k));
}
/** draws until no answer is printed; from the 300th draw on also with the contents of a later copy; the last way out is the page with the fewest */
function draw1(def, level, ctx, head) {
  let best = null, bs = 99; const go = (salt) => { const p = start(def, level, { ...ctx, salt, dopo: salt < 300 ? 0 : 15 * (salt - 299) }); try { p.out = def.fn(level, p.v, p); } catch (e) { if (salt > 40) throw e; return [p, 98]; } return [p, visti([].concat(p.out.html).join(''), head).length]; };
  for (let salt = 0; salt < 600; salt++) { const [p, n] = go(salt); if (!n) return p; if (n < bs) { bs = n; best = salt; } } return go(best)[0];
}
function build(def, args, ctx) {
  const level = Number(args.difficulty) || 2, p = draw1(def, level, ctx, args.strings ? args.strings.title + ' ' + (args.strings.instruction || '') : ''), out = p.out, by = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x[level] : x), j = (x) => [].concat(x || []).join('\n');
  const key = flow(lst(p.keys)), says = [].concat(out.say ? j(out.say) : [], lst(p.says)), title = def.title;
  const blocks = [['how', j(by(out.how || def.how))], ['need', j(by(out.need || def.need))], ['say', says.join('\n')], ['key', key.concat(out.key ? j(out.key) : []).join('\n')], ['talk', j(by(out.talk || def.talk))], ['know', j(by(out.know || def.know))]].filter((x) => x[1]);
  const body = blocks.map(([h, t]) => `<div data-im-teacher="${h}" style="display:flex;flex-direction:column;gap:2px"><div data-im-box style="font-family:'Baloo 2',cursive;font-weight:700;font-size:18px;line-height:23px;color:${T.teal}">${HEAD[h]}</div><div data-im-box style="font-family:'Nunito',sans-serif;font-weight:600;font-size:16px;line-height:23px;white-space:pre-line">${esc(tie(t))}</div></div>`).join('');
  return {
    bodyHtml: `<style>${CSS}</style><div class="im" data-ws-content data-im="${def.mode}" data-im-level="${level}" lang="it">${[].concat(out.html).join('')}</div>`,
    extraPages: [{ title: 'Per l’insegnante: ' + title.replace(/ /g, NB).replace(title.length > 48 ? /([:?,])\u00a0/g : /([:?])\u00a0/g, '$1 ').replace(/^([^:?,]{20,}?)\u00a0(?=(?:sul|con|e)\u00a0)/, '$1 '), bodyHtml: `<div data-im-teacherpage="1" style="width:${W}px;padding-top:8px;display:flex;flex-direction:column;gap:11px">${body}</div>` }],
    meta: { mode: 'im-' + def.mode, level, key, say: says, words: [...new Set(key.concat(p.printed.filter(Boolean)))] },
  };
}

/* ------------------------------------------------------------------ the check of a rendered page */
function inPage() {
  const f = [], R = document.querySelector('[data-im]'); if (!R) return ['no it-mat-3 root'];
  const rect = (e) => e.getBoundingClientRect(), root = rect(R), kids = [...R.children].filter((e) => e.tagName !== 'STYLE');
  const used = kids.reduce((a, e) => a + rect(e).height, 0) + (kids.length - 1) * 13, last = Math.max(...kids.map((e) => rect(e).bottom), ...[...R.querySelectorAll('.' + ['im-c', 'im-o', 'im-b', 'im-row', 'im-draw'].join(', .'))].map((e) => rect(e).bottom)), foot = document.querySelector('.ws-foot');
  if (foot && last > rect(foot).top - 2) f.push(`the page runs into its footer (${Math.round(used)} px)`);
  if (used < 590) f.push(`the page fills only ${Math.round(used)} px`);
  R.querySelectorAll('[data-im-box]').forEach((e) => { const b = rect(e); if (b.right > root.right + 1.5 || b.left < root.left - 1.5) f.push('runs out of the page: ' + (e.textContent || e.tagName).slice(0, 40)); if (e.scrollWidth > e.clientWidth + 2 && e.clientWidth && e.tagName !== 'svg') f.push('text wider than its box: ' + e.textContent.slice(0, 40)); });
  R.querySelectorAll('.im-c, .im-row, .im-o, .im-draw').forEach((c) => { const b = rect(c); c.querySelectorAll('*').forEach((e) => { if (e.closest('svg') && e.tagName !== 'svg') return; const q = rect(e); if (q.width && (q.right > b.right + 1.5 || q.left < b.left - 1.5 || q.bottom > b.bottom + 1.5 || q.top < b.top - 1.5)) f.push('leaves its card: ' + (e.textContent.slice(0, 30) || e.tagName + ' ' + (e.dataset.imPic || '')) + ` ${Math.round(q.width)}x${Math.round(q.height)} in ${Math.round(b.width)}x${Math.round(b.height)}`); }); });
  // a unit drawing (hand, foot, step) stays wholly inside its card, its picture too (an svg may paint outside its own box)
  R.querySelectorAll('[data-e2-art="unit"]').forEach((s) => { const c = s.closest('.im-c, .im-row, .im-o, .im-draw'); if (!c) return; const b = rect(c); [s, ...s.querySelectorAll('image, path')].forEach((e) => { const q = rect(e); if (q.height && (q.top < b.top - 0.5 || q.bottom > b.bottom + 0.5 || q.left < b.left - 0.5 || q.right > b.right + 0.5)) f.push(`a unit drawing leaves its card by ${Math.round(Math.max(b.top - q.top, q.bottom - b.bottom, b.left - q.left, q.right - b.right))} px`); }); });
  R.querySelectorAll('.im-row').forEach((r) => [...r.children].forEach((c, i, a) => { if (i && rect(c).left < rect(a[i - 1]).right - 1) f.push('two parts of a row overlap'); [...c.children].forEach((x) => { if (rect(x).width > rect(c).width + 2) f.push(`too wide for its place in the row: ${Math.round(rect(x).width)} in ${Math.round(rect(c).width)}`); }); }));
  R.querySelectorAll('img').forEach((i) => { if (rect(i).width < 24) f.push('a picture ' + Math.round(rect(i).width) + ' px wide'); });
  const sg = [...R.querySelectorAll('[data-im-sign]')].map((e) => e.dataset.imSign); if (new Set(sg).size !== sg.length) f.push('a sign twice');
  R.querySelectorAll('svg').forEach((s) => { const b = rect(s); s.querySelectorAll('text').forEach((t) => { const q = rect(t); if (q.left < b.left - 1.5 || q.right > b.right + 1.5 || q.top < b.top - 4 || q.bottom > b.bottom + 4) f.push('a label cut at the edge of its drawing: ' + t.textContent); }); });
  document.querySelectorAll('[data-im-teacherpage]').forEach((t) => { const pg = t.closest('.ws-page') || t.closest('[data-lcs-extra-page]'), ft = pg && pg.querySelector('.ws-foot'); if (ft && rect(t).bottom > rect(ft).top - 2) f.push(`the teacher page is too long by ${Math.round(rect(t).bottom - rect(ft).top)} px`); });
  if (/undefined|NaN|\[object/.test(document.body.innerText + R.innerHTML)) f.push('a hole in the text');
  return [...new Set(f)];
}
const verify = (p) => p.evaluate(inPage);
const levelSetWords = (meta) => (meta && meta.words) || [];
/** an entry of the native file: age = the class of the Italian page, goal = what the child learns to do */
const entry = (def, age, goal) => ({
  build: (args, ctx) => build(def, args, ctx), verify, levelSetWords,
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), it: age }, skillSentence: { ...(spec.skillSentence || {}), it: { full: goal, short: goal } } }),
});
module.exports = { nf, visti, dubbio, mixed, walk, grid2, T, W, NB, esc, tie, up, A, D, D4, SK, SP, SW, makeRng, page, note, say, part, abc, lab, card, cols, col, row, text, read, fact, box, eq, choice, pics, lines, draw, svg, tx, flex, colm, rows, look, num, nOpt, src, pic, pOpt, dOpt, thumb, thumbs, KIDS, kid, ri, pick, mix, seat, until, many, deal, half, spots, yesNo, near, numOpts, THING, artS, artP, artU, uno, piu, il, i, un, quanti, fin, pre, NUMS, word, n1, w1, ord, list, EURO, eur, soldo, tag, ring, rings, scissors, cards, scena, build, verify, levelSetWords, entry, SIGNS };
