/**
 * ord-sv-2a.js — the word pages of Batch SV-2a (Daily Teaching System Stage F-3, 2026-12-08), Swedish årskurs 2. One
 * mode each:
 *   G2-717 bestamd   Substantiv i obestämd och bestämd form: en katt → katten (1: twelve en-words, 2: en- and ett-words,
 *                    3: the four forms en katt, katten, flera katter, alla katterna), sentences that use the form
 *   G2-718 jamfor    Adjektiv: kort, kortare, kortast — rows of three drawings that grow in the property; the child writes
 *                    the two forms (1: -are / -ast, 2: and större, högre, lägre, 3: and mindre, bättre)
 *   G2-724 tvabet    Ord med två betydelser: våg, mask, kran, klocka, krona, ben — a sentence and the two pictures of
 *                    its word; the child ticks the meaning (1: the words and four sentences, 2: eight sentences, 3: four
 *                    and the child's own two sentences)
 * Swedish only; themeless; PDF only.
 */
'use strict';
const K = require('./kit-sv-2a.js');
const { split } = require('./ljud-sv-2a.js');

const { B, W, T, C, esc, f1, label, read, readLine, card, writeRows, tickBox, art, svg, scaled, pic } = K;
const head = (t, size = 17) => label(t, size, { head: true });
const soft = (inner, extra = '', attrs = '') => `<div class="s2a-soft" data-dk-box${attrs ? ' ' + attrs : ''} style="width:${W}px;padding:8px 12px;display:flex;flex-direction:column;align-items:center;gap:6px;${extra}">${inner}</div>`;
const facit = (t) => ({ b: 'Facit:', t, off: true });
const cap = (s) => s[0].toUpperCase() + s.slice(1);

/* ================================================================ G2-717 bestämd form */
function defSentence(s, i) {
  const [first, def, rest] = s;
  return `<div style="display:flex;align-items:flex-end;flex-wrap:wrap;gap:6px 10px" data-s2a-item="mening ${i + 1}">${K.num(i + 1 + '.', 17)}${readLine(first, 20)}${K.gapBox(140, 46, def)}${readLine(rest, 20)}</div>`;
}
function bestamd(level, rng) {
  if (level < 3) {
    // katt is the title's example ("en katt och katten"): never a picture of the page, or the title answers it
    const en = B.NOUNS.filter((n) => n[4] === 'en' && n[0] !== 'katt'), ett = B.NOUNS.filter((n) => n[4] === 'ett');
    const items = level === 1 ? rng.sample(en, 12) : split(rng, ett, en, 12, 4, 6);
    const cells = items.map(([w, d, , , g]) => card(`${K.picBox(w, 48)}${read(`${g} ${w}`, 21).html}${writeRows(1, 140, 46)}`, '100%', '100%', `data-s2a-item="${esc(w)}" data-s2a-answer="${esc(d)}"`, 'gap:4px;padding:5px 4px', true));
    // a sentence never asks for the form of a picture word above it (the child would solve one word twice)
    const free = B.DEF_SENT.filter((s) => !items.some((n) => n[1] === s[1].toLowerCase()));
    const sents = level === 1 ? rng.sample(free.filter((s) => s[3] === 'en'), 2) : [rng.pick(free.filter((s) => s[3] === 'en')), rng.pick(free.filter((s) => s[3] === 'ett'))];
    const sentOrder = rng.shuffle(sents);   // the key lists the sentences in the order the page prints them
    return {
      html: `<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:minmax(138px,1fr);gap:8px;width:${W}px;flex:1 1 auto">${cells.join('')}</div>` +
        soft(`${head('Skriv ordet i bestämd form.', 16)}${sentOrder.map(defSentence).join('')}`, 'flex-shrink:0;align-items:flex-start'),
      teach: [{ b: 'Så gör ni:', t: level === 1 ? 'en hund, hunden. Ett en-ord i bestämd form får -en eller -n på slutet. Skriv ordet i bestämd form under bilden.' : 'en hund, hunden. Ett barn, barnet. En-ord får -en eller -n, ett-ord får -et eller -t.' },
        facit(items.map((n) => `${n[4]} ${n[0]} – ${n[1]}`).join(', ') + '. Meningarna: ' + sentOrder.map((s) => s[1]).join(', ') + '.')],
      meta: { words: items.map((n) => n[0]) },
    };
  }
  const pool = B.NOUNS.filter((n) => n[2]);
  // the example: a noun whose four forms fit their columns at 18 px or more (tomat, banan: alla tomaterna is too wide)
  const colW = Math.floor((W - 166 - 24) / 3) - 12;
  const formsOf = (n) => [`${n[4]} ${n[0]}`, n[1], `flera ${n[2]}`, `alla ${n[3]}`];
  const capOf = (n) => Math.min(...formsOf(n).map((t, i) => K.fitCap(t, i === 0 ? 150 : colW, 20, 14)));
  const ex = rng.pick(pool.filter((n) => n[0] !== n[2] && capOf(n) >= 18));
  const items = split(rng, pool.filter((n) => n !== ex && n[4] === 'ett'), pool.filter((n) => n !== ex && n[4] === 'en'), 6, 2, 3);
  const headRow = `<div style="display:grid;grid-template-columns:166px repeat(3,minmax(0,1fr));gap:8px;width:${W}px;flex-shrink:0">${['En eller ett', 'Bestämd form', 'Flera', 'Alla'].map((t) => `<div style="display:flex;justify-content:center">${label(t, 15, { color: T.teal })}</div>`).join('')}</div>`;
  // the example's four forms at one cap height that fits the narrowest column (alla tomaterna is wide)
  const exT = formsOf(ex), exCap = capOf(ex);
  const exRow = `<div class="s2a-soft" data-dk-box data-s2a-example="1" style="display:grid;grid-template-columns:166px repeat(3,minmax(0,1fr));gap:8px;width:${W}px;padding:4px 0;flex-shrink:0;align-items:center;justify-items:center">${exT.map((t) => read(t, exCap).html).join('')}</div>`;
  const rows = items.map(([w, d, p, dp, g]) => `<div class="svb-card" data-dk-box data-s2a-item="${esc(w)}" data-s2a-answer="${esc([d, p, dp].join(','))}" style="display:grid;grid-template-columns:166px repeat(3,minmax(0,1fr));gap:8px;width:${W}px;flex:1 1 auto;align-items:end;justify-items:center;padding:6px 12px 10px"><div style="display:flex;align-items:center;gap:6px">${pic(w, 46)}${read(`${g} ${w}`, 19).html}</div>${writeRows(1, 140, 46)}<div style="display:flex;align-items:flex-end;gap:4px">${read('flera', 17).html}${writeRows(1, 90, 46)}</div><div style="display:flex;align-items:flex-end;gap:4px">${read('alla', 17).html}${writeRows(1, 100, 46)}</div></div>`);
  const sent = rng.pick(B.DEF_SENT_PL);
  return {
    html: headRow + exRow + rows.join('') + soft(`${head('Skriv ordet i bestämd form.', 16)}${defSentence(sent, 0)}`, 'flex-shrink:0;align-items:flex-start'),
    teach: [{ b: 'Så gör ni:', t: 'ett substantiv har fyra former: en hund, hunden, flera hundar, alla hundarna. Den första raden är ett exempel.' },
      facit(items.map((n) => `${n[4]} ${n[0]}, ${n[1]}, flera ${n[2]}, alla ${n[3]}`).join('; ') + `. Meningen: ${sent[1]}.`)],
    meta: { words: items.map((n) => n[0]).concat(ex[0]) },
  };
}

/* ================================================================ G2-718 stor, större, störst */
/** drawing k (0, 1, 2) of an adjective's row, px square */
function adjDrawing(a, k, px, rng, picWord) {
  const P = px, ink = T.ink;
  switch (a[4]) {
    case 'pencil': { const L = [0.92, 0.66, 0.42][k] * P; return svg(P, P, `<g transform="translate(${f1((P - L) / 2)} ${f1(P / 2 - 7)})"><rect x="0" y="0" width="${f1(L - 12)}" height="14" fill="${C.codeYellow}" stroke="${ink}" stroke-width="2"/><path d="M ${f1(L - 12)} 0 L ${f1(L)} 7 L ${f1(L - 12)} 14 Z" fill="${T.cream}" stroke="${ink}" stroke-width="2"/><path d="M ${f1(L - 4)} 5 L ${f1(L)} 7 L ${f1(L - 4)} 9 Z" fill="${ink}"/></g>`); }
    case 'ribbon-thin': case 'ribbon-wide': { const h = (a[4] === 'ribbon-thin' ? [0.34, 0.2, 0.08] : [0.12, 0.26, 0.42])[k] * P; return svg(P, P, `<rect x="${f1(P * 0.06)}" y="${f1((P - h) / 2)}" width="${f1(P * 0.88)}" height="${f1(h)}" rx="2" fill="${C.codePink}" stroke="${ink}" stroke-width="2"/>`); }
    case 'book': { const h = [0.3, 0.18, 0.08][k] * P; return svg(P, P, `<rect x="${f1(P * 0.12)}" y="${f1(P * 0.72 - h)}" width="${f1(P * 0.76)}" height="${f1(h)}" rx="2" fill="${C.codeBlue}" stroke="${ink}" stroke-width="2"/><rect x="${f1(P * 0.12)}" y="${f1(P * 0.72 - h + 2)}" width="${f1(P * 0.7)}" height="${f1(Math.max(1, h - 4))}" fill="#FFFFFF"/>`); }
    case 'thermo-up': case 'thermo-down': {
      const lv = (a[4] === 'thermo-up' ? [0.22, 0.55, 0.92] : [0.7, 0.4, 0.1])[k], col = a[4] === 'thermo-up' ? C.codeRed : C.codeBlue;
      const top = P * 0.08, bot = P * 0.74, fillTop = bot - (bot - top) * lv;
      return svg(P, P, `<rect x="${f1(P * 0.39)}" y="${f1(top)}" width="${f1(P * 0.22)}" height="${f1(bot - top + 4)}" rx="${f1(P * 0.11)}" fill="#FFFFFF" stroke="${ink}" stroke-width="2"/>${[0.25, 0.5, 0.75].map((q) => `<path d="M ${f1(P * 0.61)} ${f1(bot - (bot - top) * q)} L ${f1(P * 0.7)} ${f1(bot - (bot - top) * q)}" stroke="${ink}" stroke-width="1.6"/>`).join('')}<rect x="${f1(P * 0.43)}" y="${f1(fillTop)}" width="${f1(P * 0.14)}" height="${f1(bot - fillTop + 4)}" fill="${col}"/><circle cx="${f1(P / 2)}" cy="${f1(P * 0.82)}" r="${f1(P * 0.13)}" fill="${col}" stroke="${ink}" stroke-width="2"/>`);
    }
    case 'shade': { const op = [0.4, 0.68, 1][k]; return svg(P, P, `<rect x="${f1(P * 0.14)}" y="${f1(P * 0.14)}" width="${f1(P * 0.72)}" height="${f1(P * 0.72)}" rx="6" fill="${ink}" fill-opacity="${op}" stroke="${ink}" stroke-width="2"/>`); }
    case 'face': {
      const c = P / 2, r = P * 0.42, mouth = [`M ${f1(c - r * 0.4)} ${f1(c + r * 0.3)} Q ${f1(c)} ${f1(c + r * 0.4)} ${f1(c + r * 0.4)} ${f1(c + r * 0.3)}`, `M ${f1(c - r * 0.5)} ${f1(c + r * 0.2)} Q ${f1(c)} ${f1(c + r * 0.65)} ${f1(c + r * 0.5)} ${f1(c + r * 0.2)}`, `M ${f1(c - r * 0.55)} ${f1(c + r * 0.12)} Q ${f1(c)} ${f1(c + r * 0.95)} ${f1(c + r * 0.55)} ${f1(c + r * 0.12)} Z`][k];
      return svg(P, P, `<circle cx="${f1(c)}" cy="${f1(c)}" r="${f1(r)}" fill="${C.codeYellow}" stroke="${ink}" stroke-width="2"/><circle cx="${f1(c - r * 0.35)}" cy="${f1(c - r * 0.2)}" r="${f1(r * 0.09)}" fill="${ink}"/><circle cx="${f1(c + r * 0.35)}" cy="${f1(c - r * 0.2)}" r="${f1(r * 0.09)}" fill="${ink}"/><path d="${mouth}" fill="${k === 2 ? T.white : 'none'}" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>`);
    }
    case 'tower-up': case 'tower-down': {
      const n = (a[4] === 'tower-up' ? [3, 4, 5] : [3, 2, 1])[k], bh = P / 5.6, bw = P * 0.42;
      return svg(P, P, Array.from({ length: n }, (_, i) => `<rect x="${f1((P - bw) / 2)}" y="${f1(P - 2 - (i + 1) * bh)}" width="${f1(bw)}" height="${f1(bh - 1)}" fill="${[C.codeRed, C.codeBlue, C.codeYellow, C.codeGreen, C.codeOrange][i]}" stroke="${ink}" stroke-width="1.6"/>`).join(''));
    }
    case 'medals': { const col = [C.codeBrown, T.grid, C.codeYellow][k]; return svg(P, P, `<path d="M ${f1(P * 0.36)} ${f1(P * 0.04)} L ${f1(P * 0.5)} ${f1(P * 0.4)} L ${f1(P * 0.64)} ${f1(P * 0.04)}" fill="none" stroke="${C.codeBlue}" stroke-width="${f1(P * 0.08)}"/><circle cx="${f1(P / 2)}" cy="${f1(P * 0.62)}" r="${f1(P * 0.27)}" fill="${col}" stroke="${ink}" stroke-width="2"/><path d="M ${f1(P * 0.4)} ${f1(P * 0.62)} L ${f1(P * 0.48)} ${f1(P * 0.7)} L ${f1(P * 0.62)} ${f1(P * 0.54)}" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>`); }
    default: return '';
  }
}
function adjRow(a, i, rng, picWord) {
  const P = 60;
  const draw = (k) => {
    if (a[4] === 'pic-up' || a[4] === 'pic-down') { const s = (a[4] === 'pic-up' ? [28, 42, 58] : [58, 42, 28])[k]; return `<div data-dk-box style="width:${P}px;height:${P}px;display:flex;align-items:flex-end;justify-content:center;flex-shrink:0">${scaled(picWord, s)}</div>`; }
    return art(adjDrawing(a, k, P, rng), `data-s2a-adjdraw="${esc(a[0])}"`);
  };
  const cellOf = (k) => `<div style="display:flex;align-items:flex-end;gap:6px;flex:1 1 0">${draw(k)}${k === 0 ? `<div style="width:132px;height:48px;display:flex;align-items:flex-end;justify-content:center">${read(a[0], 22).html}</div>` : writeRows(1, 132, 48)}</div>`;
  return `<div class="svb-card svb-soft" data-dk-box data-s2a-item="${esc(a[0])}" data-s2a-answer="${esc(a[1] + ',' + a[2])}" style="width:${W}px;flex:1 1 auto;flex-direction:row;justify-content:space-between;align-items:center;gap:6px;padding:4px 8px">${K.num(i + 1 + '.', 17)}${cellOf(0)}${cellOf(1)}${cellOf(2)}</div>`;
}
function jamfor(level, rng) {
  const are = B.ADJ.filter((a) => a[3] === 'are');
  const pickAre = (n, banned = []) => {
    // one adjective of each clash pair
    const choices = []; const used = new Set(banned);
    for (const a of rng.shuffle(are)) { if (choices.length >= n) break; if (used.has(a[0])) continue; choices.push(a); B.ADJ_CLASH.forEach((c) => { if (c.includes(a[0])) c.forEach((x) => used.add(x)); }); used.add(a[0]); }
    return choices;
  };
  let items;
  const get = (w) => B.ADJ.find((a) => a[0] === w);
  if (level === 1) items = pickAre(6);
  else if (level === 2) items = [get('stor'), get('hög'), get('låg')].concat(pickAre(3));
  else items = [get('liten'), get('bra')].concat(rng.shuffle([get('hög'), get('låg')]).slice(0, 1), pickAre(3));
  items = rng.shuffle(items);
  const picWord = rng.pick(B.ADJ_PICS);
  return {
    html: `<div style="display:flex;justify-content:space-around;width:${W}px;flex-shrink:0;padding-left:26px;box-sizing:border-box">${['Ordet', 'Ännu mer', 'Allra mest'].map((t) => `<div style="flex:1 1 0;display:flex;justify-content:center">${label(t, 15, { color: T.teal })}</div>`).join('')}</div>` + items.map((a, i) => adjRow(a, i, rng, picWord)).join(''),
    teach: [{ b: 'Så gör ni:', t: 'adjektivet står under den första bilden. Skriv hur ordet blir när du jämför: kort, kortare, kortast.' + (level === 2 ? ' Några ord får -re och -st: stor, större, störst.' : level === 3 ? ' Några ord ändrar sig helt: liten, mindre, minst; bra, bättre, bäst.' : '') },
      facit(items.map((a) => `${a[0]}, ${a[1]}, ${a[2]}`).join('; ') + '.')],
    meta: { words: items.map((a) => a[0]) },
  };
}

/* ================================================================ G2-724 ord med två betydelser */
function drawnMeaning(key, px) {
  if (key === '#mynt') return svg(px, px, `<circle cx="${f1(px / 2)}" cy="${f1(px / 2)}" r="${f1(px * 0.42)}" fill="${C.codeYellow}" stroke="${T.ink}" stroke-width="2.4"/><circle cx="${f1(px / 2)}" cy="${f1(px / 2)}" r="${f1(px * 0.32)}" fill="none" stroke="${C.codeBrown}" stroke-width="2"/><text x="${f1(px / 2)}" y="${f1(px * 0.6)}" text-anchor="middle" font-family="Baloo 2" font-weight="700" font-size="${f1(px * 0.3)}" fill="${C.codeBrown}">1 kr</text>`, 'data-s2a-drawn="mynt"');
  if (key === '#ben') { const s = px / 100; return svg(px, px, `<g transform="scale(${f1(s)}) rotate(-30 50 50)"><path d="M 26 42 A 11 11 0 1 1 30 28 L 70 28 A 11 11 0 1 1 74 42 L 74 58 A 11 11 0 1 1 70 72 L 30 72 A 11 11 0 1 1 26 58 Z" fill="${T.cream}" stroke="${T.ink}" stroke-width="3"/></g>`, 'data-s2a-drawn="ben"'); }
  return '';
}
const meaningPic = (key, px) => (key[0] === '#' ? art(drawnMeaning(key, px)) : K.picBox(key, px));
function sentRow(m, which, i, rng) {
  const s = rng.pick(which === 1 ? m.s1 : m.s2);
  const order = rng.next() < 0.5 ? [1, 2] : [2, 1];
  const opts = order.map((k) => `<div data-svb-answer="${k === which ? 'right' : 'wrong'}" style="display:flex;align-items:center;gap:4px">${meaningPic(m.p[k - 1], 48)}${tickBox(26)}</div>`);
  return { s, which, m, html: `<div class="s2a-soft" data-dk-box data-s2a-item="${esc(s)}" style="width:${W}px;flex:1 1 auto;display:flex;align-items:center;gap:10px;padding:4px 10px">${K.num(i + 1 + '.', 17)}${readLine(s, 19, { maxW: W - 210 })}<div style="flex:1 1 auto"></div><div data-svb-one="${esc(s)}" style="display:flex;gap:16px">${opts.join('')}</div></div>` };
}
function tvabet(level, rng) {
  const n = level === 1 ? 4 : level === 2 ? 8 : 4;
  const words = level === 1 ? rng.sample(B.TWO_MEAN, 4) : rng.shuffle(B.TWO_MEAN.slice());
  const plan = [];
  if (level === 2) { words.forEach((m) => plan.push(m)); rng.sample(words, n - words.length).forEach((m) => plan.push(m)); }
  else words.slice(0, n).forEach((m) => plan.push(m));
  // meanings: each word's sentence takes meaning 1 or 2; balanced over the page
  const ones = rng.int(Math.floor(n / 2) - (n > 4 ? 1 : 0), Math.ceil(n / 2) + (n > 4 ? 1 : 0));
  const which = rng.shuffle(Array.from({ length: n }, (_, i) => (i < ones ? 1 : 2)));
  // a word used twice (level 2) takes both meanings
  const seen = new Map();
  plan.forEach((m, i) => { if (seen.has(m.w)) which[i] = 3 - which[seen.get(m.w)]; else seen.set(m.w, i); });
  const rows = rng.shuffle(plan.map((m, i) => [m, which[i]])).map(([m, w], i) => sentRow(m, w, i, rng));
  let top = '';
  if (level === 1) top = `<div style="display:flex;justify-content:space-around;gap:8px;width:${W}px;flex-shrink:0">${words.map((m) => card(`${read(m.w, 22).html}<div style="display:flex;gap:8px">${meaningPic(m.p[0], 56)}${meaningPic(m.p[1], 56)}</div>`, 158, 'auto', `data-s2a-word="${esc(m.w)}"`, 'gap:4px;padding:6px', true)).join('')}</div>`;
  const tail = level === 3 ? soft(`${head('Välj ett av orden. Skriv två meningar där ordet betyder två olika saker.', 16)}<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">${B.TWO_MEAN.map((m) => read(m.w, 20).html).join('')}</div>${writeRows(2, W - 30, 48)}`, 'flex-shrink:0;align-items:flex-start') : '';
  return {
    html: top + head('Läs meningen. Kryssa i bilden som passar.') + `<div style="display:flex;flex-direction:column;gap:8px;width:${W}px;flex:1 1 auto">${rows.map((r) => r.html).join('')}</div>` + tail,
    teach: [{ b: 'Så gör ni:', t: 'samma ord kan betyda två olika saker. Läs meningen och tänk: vilken betydelse passar här?' }, facit(rows.map((r, i) => `${i + 1}. ${r.m.n[r.which - 1]}`).join(', ') + '.')],
    meta: { words: rows.map((r) => r.s) },
  };
}

const PAGES = { bestamd, jamfor, tvabet };
const makeOrdSv2aType = (o) => K.makeType(PAGES, o);
module.exports = { makeOrdSv2aType, PAGES, adjDrawing };
