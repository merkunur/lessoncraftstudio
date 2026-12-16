/**
 * vk-de-lit.js — the German Vorschule Deutsch pages of Batch DE-LIT-A (Daily Teaching System G5b, 2026-12-16): the five
 * pages the adapted Vorschule year needed and no language had (de-lit-1 … de-lit-5), and the German twins of English
 * Kindergarten pages whose content lives in English words (a rhyme, a first sound, a syllable, a compound, a homonym,
 * a word count only work in the child's own language). One mode each:
 *   K-903 geraeusche   Was hörst du? Geräusche erkennen            the adult makes a noise; circle its source (L3: two
 *                                                                  noises, number them 1 and 2)
 *   K-904 wortlaenge   Lange Wörter, kurze Wörter                  clap two picture words, circle the longer WORD (the
 *                                                                  thing may be small); L3 order three
 *   K-905 schrift      Schrift um uns herum                        circle the writing; join a sign to what it says; make a
 *                                                                  shopping list from pictures and scribble writing
 *   K-906 sprachen     Ein Ding, viele Sprachen                    picture cards: the German word, a line for the family
 *                                                                  language (the adult writes), a flag or sign to draw
 *   K-907 diktat       Ich erzähle, du schreibst auf               draw, tell, the adult writes; L3 Anfang, Mitte, Schluss
 *   K-908 roboter      Robotersprache (twin of K-681)              M … aus: circle the picture of the whole word
 *   K-909 teekessel    Teekesselchen (twin of K-684)               one word, two pictures: join them; L3 draw the other
 *   K-910 reime        Kinderreime klatschen (twin of K-834)       an original rhyme to say and clap; join its rhyme
 *                                                                  pictures; circle what rhymes
 *   K-911 woerter      Wie viele Wörter hat der Satz? (K-835)       colour one box for each word of a sentence
 *   K-912 silben       Silbenspiele (twin of K-836)                L1 put syllables together, L2 leave one out, L3 swap
 *   K-913 abc          Im Bildwörterbuch suchen (twin of K-838)    on which letter page is the picture? (each page shows its
 *                                                                  Anlautbild, so a child who hears the first sound finds it)
 *   K-914 gleich       Gleich oder anders? (twin of K-876)         two words heard: the same or different?
 *   K-915 komposita    Zwei Wörter, ein neues Wort (twin of K-877)  Sonne und Blume: the Sonnenblume; L3 the reverse
 *   K-916 laute        Laute legen mit Klötzchen (twin of K-878)   put sounds together; colour one box a sound
 *   K-917 links        Von links nach rechts (twin of K-667)       point along a sentence; arrows, start and end dots
 *   K-918 wortpunkte   Ein gesagtes Wort, ein geschriebenes Wort    letter or word; a dot under each written word
 *   K-919 buch         Mein Lieblingsbuch, weil … (twin of K-674)  draw the cover, circle why; the adult writes
 *   K-920 erlebt       Das habe ich erlebt (twin of K-678)          draw an experience in one to three pictures, circle a
 *                                                                  feeling
 * Vorschulkinder do not read: every instruction is read aloud by the adult; a word printed on the child's page is for the
 * adult (a label) or a model; what the adult says and the key stand on the adult's page after the child's page. No
 * Rechenzeichen. Colour library pictures only (data/literacy/vk-de-lit.js lists the pictures refused after looking).
 * A closed item has ONE right answer, stamped in the markup (data-vk-right / data-vk-key), never printed; where it sits is
 * drawn from the seeded rng with balanced places (no run of three, no staircase) and gated over 400 seeds a level
 * (qa/verify-de-lit-a.js). German only; themeless; PDF only (no screen). Built on the Batch K CSS and page check
 * (dk-kinder.js: the stack 620-740, collisions, boxes in their cards); no existing file is edited.
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');
const DK = require('./dk-kinder.js');
const B = require('../../data/literacy/vk-de-lit.js');

const T = TOK.color;
const W = 675;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// resolved at build time, so loading the type never needs the picture cache
const src = (p) => { const i = p.indexOf('/'); return require('../../image-cache/resolve.js').fileUri(p.slice(0, i), p.slice(i + 1)); };
const MODES = {};

/* ================================================================ the kit */
const CSS = `
.vk-cell{box-sizing:border-box;display:flex;align-items:center;justify-content:center;background:${T.cream};border:2px solid #F0E4CB;border-radius:12px;position:relative;min-width:0;min-height:0}
.vk-white{background:#FFFFFF}
.vk-row{display:flex;align-items:stretch;gap:10px;min-height:0}
.vk-num{box-sizing:border-box;display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;border:2.5px solid ${T.teal};font-family:'Baloo 2',cursive;font-weight:700;font-size:20px;line-height:20px;color:${T.teal};flex-shrink:0;align-self:center;background:#FFFFFF}
.vk-label{display:block;font-family:'Baloo 2',cursive;font-weight:700;font-size:16px;line-height:19px;color:${T.teal};white-space:nowrap}
.vk-word{display:block;font-family:'Nunito',sans-serif;font-weight:800;font-size:19px;line-height:22px;color:${T.ink};white-space:nowrap}
.vk-small{display:block;font-family:'Nunito',sans-serif;font-weight:700;font-size:13px;line-height:15px;color:${T.inkSoft};white-space:nowrap}
.vk-draw{box-sizing:border-box;display:block;background:#FFFFFF;border:2.5px dashed ${T.coral};border-radius:12px;position:relative;min-height:0}
.vk-box{box-sizing:border-box;display:block;width:40px;height:40px;border:2.5px solid ${T.ink};border-radius:6px;background:#FFFFFF;flex-shrink:0}
.vk-dot{box-sizing:border-box;display:block;width:26px;height:26px;border:2.5px solid ${T.ink};border-radius:50%;background:#FFFFFF;flex-shrink:0}
.vk-sent{display:block;font-family:'Nunito',sans-serif;font-weight:800;font-size:25px;line-height:30px;color:${T.ink};white-space:nowrap}
`;
const img = (p, px, attrs = '') => `<img class="ws-icon" src="${src(p)}" alt="" data-vk-pic="${esc(p)}" style="width:${px}px;height:${px}px;display:block;object-fit:contain;flex-shrink:0"${attrs ? ' ' + attrs : ''}>`;
const cell = (inner, style = '', attrs = '', cls = 'vk-cell vk-white') => `<div class="${cls}" data-dk-box${attrs ? ' ' + attrs : ''} style="${style}">${inner}</div>`;
const num = (k) => `<span class="vk-num" data-dk-box>${k}</span>`;
const label = (s, attrs = '') => `<span class="vk-label" data-dk-box${attrs ? ' ' + attrs : ''}>${esc(s)}</span>`;
const small = (s) => `<span class="vk-small" data-dk-box>${esc(s)}</span>`;
const svgBox = (svg, attrs = '') => `<div data-dk-box${attrs ? ' ' + attrs : ''} style="line-height:0;flex-shrink:0">${svg}</div>`;
/** a ruled line for the adult's handwriting (one plain line), w x h */
const line = (w, h = 34, attrs = '') => svgBox(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block"><line x1="2" y1="${h - 4}" x2="${w - 2}" y2="${h - 4}" stroke="${T.inkSoft}" stroke-width="1.6"/></svg>`, 'data-vk-line="1"' + (attrs ? ' ' + attrs : ''));
/** a grid of n rows that takes the height the page leaves (never below minRow a row) */
const rowsZone = (inner, n, minRow, gap = 10, attrs = '') => `<div data-vk-zone="rows"${attrs ? ' ' + attrs : ''} style="display:grid;grid-template-columns:${W}px;grid-template-rows:repeat(${n},minmax(${minRow}px,1fr));gap:${gap}px;width:${W}px;flex:1 1 auto;min-height:${n * minRow + (n - 1) * gap}px">${inner}</div>`;

/**
 * Balanced places: n answers over k places, each place as often as n allows (the extra ones fall on random places), no
 * place three times running, no staircase (0,1,2 or 2,1,0).
 */
function places(n, k, rng) {
  const off = Math.floor(rng.next() * k);
  const base = Array.from({ length: n }, (_, i) => (i + off) % k);
  const good = (a) => { for (let i = 2; i < a.length; i++) { if (a[i] === a[i - 1] && a[i] === a[i - 2]) return false; const d1 = a[i - 1] - a[i - 2], d2 = a[i] - a[i - 1]; if (k > 2 && d1 === d2 && Math.abs(d1) === 1) return false; } return true; };
  for (let t = 0; t < 500; t++) { const a = rng.shuffle(base.slice()); if (good(a)) return a; }
  throw new Error('vk-de-lit: no balanced places for ' + n + ' x ' + k);
}
/** true / false answers (same / different): about half each, no three alike running */
function halves(n, rng) {
  return mixed(n, Math.floor(n / 2) + (n % 2 ? (rng.next() < 0.5 ? 1 : 0) : 0) + rng.pick([-1, 0, 0, 1]), rng);
}
/** nT trues among n, no three alike running */
function mixed(n, nT, rng) {
  const base = Array.from({ length: n }, (_, i) => i < nT);
  for (let t = 0; t < 500; t++) { const a = rng.shuffle(base.slice()); let ok = true; for (let i = 2; i < n; i++) if (a[i] === a[i - 1] && a[i] === a[i - 2]) ok = false; if (ok) return a; }
  throw new Error('vk-de-lit: no mixed answers');
}
/** k distinct items of pool that pass test and are not in used (adds them to used) */
function take(pool, k, rng, used, test = () => true) {
  const out = [];
  for (const x of rng.shuffle(pool.slice())) { if (out.length === k) break; const key = x.pic || x.w || x; if (used.has(key) || !test(x, out)) continue; out.push(x); used.add(key); }
  if (out.length < k) throw new Error('vk-de-lit: the bank is too small (' + out.length + ' of ' + k + ')');
  return out;
}

/**
 * Rows of pictures to circle. rows: [{ opts: [{ pic, right?, order?, under? }], lead?: html, leadW?: number }].
 * Every option is a cell; a right one carries data-vk-right="1" (an ordered one data-vk-order="1|2").
 */
function choiceRows(rows, { k, minRow, picMax, under = null, leadW = 0, need = 1 }) {
  const n = rows.length;
  const rowH = Math.floor((690 - (n - 1) * 10) / n);
  const optW = Math.floor((W - 46 - leadW - (leadW ? 10 : 0) - (k - 1) * 10) / k);
  const px = Math.max(56, Math.min(picMax, rowH - (under ? 58 : 14), optW - 16));
  const html = rows.map((r, i) => {
    const opts = r.opts.map((o, j) => cell(img(o.pic, px) + (under ? under(o, j) : ''), `flex:1 1 0;flex-direction:column;gap:6px;padding:4px`, `data-vk-opt="${j}" data-vk-w="${esc(o.w || '')}"${o.right ? ' data-vk-right="1"' : ''}${o.order ? ` data-vk-order="${o.order}"` : ''}`)).join('');
    const lead = r.lead ? `<div style="width:${leadW}px;flex-shrink:0;display:flex">${r.lead}</div>` : '';
    return `<div class="vk-row" data-vk-row="${i}" data-vk-need="${need}">${num(i + 1)}${lead}${opts}</div>`;
  }).join('');
  return rowsZone(html, n, minRow);
}

/** the adult's page after the child's page: what to say, the key. parts: [{ label?, text, readAloud?, small? }] */
function adultPage(title, parts) {
  const body = parts.map((x) => (x.label ? `<div style="font-family:'Baloo 2',cursive;font-weight:700;font-size:17px;line-height:22px;color:${T.teal}" data-vk-adultlabel="1">${esc(x.label)}</div>` : '') +
    `<div data-vk-adult="1"${x.readAloud ? ' data-vk-readaloud="1"' : ''} style="font-family:'Nunito',sans-serif;font-weight:${x.readAloud ? 600 : 700};font-size:${x.small ? 15 : 16}px;line-height:${x.small ? 21 : 24}px;color:${x.readAloud ? T.ink : '#5E574D'};white-space:pre-line">${esc(x.text)}</div>`).join('');
  return { title: 'Für die Erwachsenen: ' + title, bodyHtml: `<div data-vk-adultpage="1" style="display:flex;flex-direction:column;gap:9px;width:${W}px;padding-top:6px">${body}</div>` };
}
const rowsText = (lines) => lines.map((s, i) => `${i + 1}. ${s}`).join('\n');

/* ================================================================ K-903 Was hörst du? Geräusche erkennen */
MODES.geraeusche = (lv, rng) => {
  const n = lv === 3 ? 5 : 6, k = lv === 1 ? 2 : 3;
  const groups = new Set();
  const used = new Set();
  const src1 = (x) => !groups.has(x.g);
  const pickNoise = () => { const [x] = take(B.NOISE, 1, rng, used, src1); groups.add(x.g); return x; };
  const pos = lv === 3 ? places(n, 3, rng) : places(n, k, rng);
  const rows = [], say = [], key = [];
  for (let i = 0; i < n; i++) {
    if (lv < 3) {
      const heard = pickNoise();
      // every picture of a row makes a noise: the child must listen (a quiet thing beside one noisy one would give it away)
      const others = lv === 1 ? [pickNoise()] : [pickNoise(), pickNoise()];
      const opts = rng.shuffle(others.map((o) => ({ pic: o.pic, w: o.w })));
      opts.splice(pos[i], 0, { pic: heard.pic, w: heard.w, right: true });
      rows.push({ opts });
      say.push(heard.laut);
      key.push(heard.w);
    } else {
      const a = pickNoise(), b = pickNoise(), q = pickNoise();
      // the picture that is not heard sits at pos[i]; the two heard ones in the other places, the first at random
      const heardFirst = rng.next() < 0.5;
      const two = heardFirst ? [{ ...a, order: 1 }, { ...b, order: 2 }] : [{ ...b, order: 2 }, { ...a, order: 1 }];
      const opts = two.map((x) => ({ pic: x.pic, w: x.w, right: true, order: x.order }));
      opts.splice(pos[i], 0, { pic: q.pic, w: q.w });
      rows.push({ opts });
      say.push(`erst ${a.laut}, dann ${b.laut}`);
      key.push(`1 ${a.w}, 2 ${b.w}`);
    }
  }
  const html = choiceRows(rows, { k, minRow: lv === 3 ? 112 : 96, picMax: lv === 1 ? 104 : 96, need: lv === 3 ? 2 : 1, under: lv === 3 ? () => '<span class="vk-box" data-dk-box data-vk-numbox="1"></span>' : null });
  const how = lv === 3
    ? 'Die Kinder hören zwei Geräusche nacheinander. Sie malen eine 1 in das Kästchen unter dem Bild vom ersten Geräusch und eine 2 in das Kästchen unter dem Bild vom zweiten. Ein Kästchen in jeder Reihe bleibt leer.'
    : 'Machen Sie in jeder Reihe ein Geräusch vor (oder spielen Sie es ab). Nennen Sie das Ding nicht. Die Kinder schließen die Augen, hören zu und kreisen dann das Bild ein, das so klingt.';
  return { html, meta: { key }, extraPages: [adultPage('Was hörst du?', [{ label: 'So geht es', text: how }, { label: 'Die Geräusche, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }])] };
};

/* ================================================================ K-904 Lange Wörter, kurze Wörter */
MODES.wortlaenge = (lv, rng) => {
  const used = new Set();
  const L = B.LEN;
  if (lv === 3) {
    const n = 4, rows = [], key = [];
    for (let i = 0; i < n; i++) {
      const a = take(L, 1, rng, used, (x) => x.syl === 1)[0], b = take(L, 1, rng, used, (x) => x.syl === 2)[0], c = take(L, 1, rng, used, (x) => x.syl >= 3)[0];
      const opts = rng.shuffle([a, b, c]).map((x) => ({ pic: x.pic, w: x.w, right: true, order: x.syl === 1 ? 1 : x.syl === 2 ? 2 : 3, syl: x.syl }));
      rows.push({ opts });
      key.push(`1 ${a.w} (${a.syl}) · 2 ${b.w} (${b.syl}) · 3 ${c.w} (${c.syl})`);
    }
    const html = choiceRows(rows, { k: 3, minRow: 150, picMax: 120, need: 3, under: () => '<span class="vk-box" data-dk-box data-vk-numbox="1"></span>' });
    return { html, meta: { key }, extraPages: [adultPage('Lange Wörter, kurze Wörter', [{ label: 'So geht es', text: 'Sprechen Sie zuerst jedes Bildwort; die Kinder sprechen genau dieses Wort nach und klatschen die Silben. Unter das kürzeste Wort malen die Kinder eine 1, unter das mittlere eine 2, unter das längste eine 3. Das längste Wort ist nicht immer das größte Ding!' }, { label: 'Lösungen (Silben in Klammern)', text: rowsText(key), small: true }])] };
  }
  // levels 1 and 2: two pictures, circle the LONGER word; in at least half of the rows the longer word names the smaller thing
  const n = 6, pos = places(n, 2, rng), contra = mixed(n, rng.pick([3, 4, 4]), rng);
  const longTest = lv === 1 ? (x) => x.syl >= 3 : (x) => x.syl === 2;
  const rows = [], key = [];
  for (let i = 0; i < n; i++) {
    const big = contra[i];
    const short = take(L, 1, rng, used, (x) => x.syl === 1 && (big ? x.size === 3 : x.size === 1))[0];
    const long = take(L, 1, rng, used, (x) => longTest(x) && (big ? x.size === 1 : x.size === 3))[0];
    const opts = [{ pic: short.pic, w: short.w }];
    opts.splice(pos[i], 0, { pic: long.pic, w: long.w, right: true });
    rows.push({ opts });
    key.push(`${long.w} (${long.syl} Silben) ist länger als ${short.w} (1 Silbe)`);
  }
  const html = choiceRows(rows, { k: 2, minRow: 96, picMax: 100 });
  return { html, meta: { key, contra: contra.filter(Boolean).length }, extraPages: [adultPage('Lange Wörter, kurze Wörter', [{ label: 'So geht es', text: 'Sprechen Sie zuerst in jeder Reihe beide Bildwörter; die Kinder sprechen genau dieses Wort nach und klatschen die Silben. Sie kreisen das Bild mit dem längeren Wort ein (mehr Klatscher), auch wenn das Ding klein ist: Ein Bus ist groß, aber das Wort „Bus“ ist kurz.' }, { label: 'Lösungen', text: rowsText(key), small: true }])] };
};

/* ================================================================ K-905 Schrift um uns herum */
const SVGNS = 'xmlns="http://www.w3.org/2000/svg"';
const FONT = `font-family="Nunito, sans-serif" font-weight="800"`;
/** a drawn thing with writing on it, w x h; the writing carries data-vk-writing */
function printedArt(id, w, h) {
  const P = B.PRINTED.find((x) => x.id === id);
  const t = esc(P.text);
  const fit = (txt, maxW, maxPx) => Math.max(10, Math.min(maxPx, Math.floor(maxW / (txt.length * 0.62))));
  let body = '';
  if (id === 'milch') {
    const bw = w * 0.48, x = (w - bw) / 2, top = h * 0.2, bh = h * 0.72;
    body = `<polygon points="${x},${top} ${x + bw / 2},${h * 0.06} ${x + bw},${top}" fill="#E8EEF4" stroke="${T.ink}" stroke-width="2"/><rect x="${x}" y="${top}" width="${bw}" height="${bh}" rx="4" fill="#F4F8FB" stroke="${T.ink}" stroke-width="2"/><rect x="${x}" y="${top + bh * 0.62}" width="${bw}" height="${bh * 0.38}" fill="#3C83C4"/>` +
      `<text data-vk-writing="1" x="${w / 2}" y="${top + bh * 0.42}" text-anchor="middle" ${FONT} font-size="${fit(t, bw - 8, 24)}" fill="#1F4E86">${t}</text>`;
  } else if (id === 'post') {
    const ew = w * 0.86, eh = h * 0.62, x = (w - ew) / 2, y = (h - eh) / 2;
    body = `<rect x="${x}" y="${y}" width="${ew}" height="${eh}" rx="4" fill="#FFFDF7" stroke="${T.ink}" stroke-width="2"/><rect x="${x + ew - 40}" y="${y + 8}" width="30" height="36" fill="#F2784B" stroke="${T.ink}" stroke-width="1.5"/>` +
      `<text data-vk-writing="1" x="${x + 14}" y="${y + eh * 0.62}" ${FONT} font-size="${fit(t, ew - 70, 22)}" fill="${T.ink}" font-style="italic">${t}</text><line x1="${x + 14}" y1="${y + eh * 0.8}" x2="${x + ew * 0.7}" y2="${y + eh * 0.8}" stroke="${T.inkSoft}" stroke-width="1.5"/>`;
  } else if (id === 'buch') {
    const bw = w * 0.56, bh = h * 0.86, x = (w - bw) / 2, y = (h - bh) / 2;
    body = `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="5" fill="#2F7D6D" stroke="${T.ink}" stroke-width="2"/><rect x="${x}" y="${y}" width="10" height="${bh}" fill="#1F5C50"/>` +
      `<circle cx="${x + bw * 0.55}" cy="${y + bh * 0.62}" r="${Math.min(bw, bh) * 0.17}" fill="#F6D36B"/><rect x="${x + 18}" y="${y + bh * 0.88}" width="${bw - 30}" height="4" fill="#FFFFFF"/>` +
      `<text data-vk-writing="1" x="${x + bw / 2 + 5}" y="${y + bh * 0.24}" text-anchor="middle" ${FONT} font-size="${fit(t, bw - 18, 18)}" fill="#FFFFFF">${t}</text>`;
  } else if (id === 'stop') {
    const r = Math.min(w, h) * 0.34, cx = w / 2, cy = h * 0.4;
    const pts = Array.from({ length: 8 }, (_, i) => { const a = Math.PI / 8 + (i * Math.PI) / 4; return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
    body = `<rect x="${cx - 4}" y="${cy}" width="8" height="${h * 0.58}" fill="#9AA0A6"/><polygon points="${pts}" fill="#D7263D" stroke="#FFFFFF" stroke-width="3"/>` +
      `<text data-vk-writing="1" x="${cx}" y="${cy + r * 0.22}" text-anchor="middle" ${FONT} font-size="${fit(t, r * 1.5, 26)}" fill="#FFFFFF">${t}</text>`;
  } else if (id === 'baeckerei') {
    const fw = w * 0.86, x = (w - fw) / 2, y = h * 0.3, fh = h * 0.66;
    body = `<rect x="${x}" y="${y}" width="${fw}" height="${fh}" fill="#F3D9B1" stroke="${T.ink}" stroke-width="2"/><rect x="${x + fw * 0.12}" y="${y + fh * 0.36}" width="${fw * 0.34}" height="${fh * 0.5}" fill="#BFE3F2" stroke="${T.ink}" stroke-width="1.5"/><rect x="${x + fw * 0.6}" y="${y + fh * 0.36}" width="${fw * 0.26}" height="${fh * 0.64}" fill="#8B5A2B" stroke="${T.ink}" stroke-width="1.5"/>` +
      `<rect x="${x + 4}" y="${h * 0.02}" width="${fw - 8}" height="${h * 0.27}" rx="4" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/><text data-vk-writing="1" x="${w / 2}" y="${h * 0.02 + h * 0.205}" text-anchor="middle" ${FONT} font-size="${Math.min(fit(t, fw - 20, 20), Math.floor(h * 0.17))}" fill="#8B5A2B">${t}</text>`;
  } else {
    // a sign on a post (Eis, Zoo, Obst, Spielplatz)
    const col = { eis: '#F7B2C4', zoo: '#8CC084', obst: '#F6D36B', spielplatz: '#7FC8E8' }[id];
    const sw = w * 0.86, sh = h * 0.42, x = (w - sw) / 2, y = h * 0.08;
    body = `<rect x="${w / 2 - 5}" y="${y + sh}" width="10" height="${h * 0.5}" fill="#9AA0A6"/><rect x="${x}" y="${y}" width="${sw}" height="${sh}" rx="10" fill="${col}" stroke="${T.ink}" stroke-width="2.5"/>` +
      `<text data-vk-writing="1" x="${w / 2}" y="${y + sh * 0.66}" text-anchor="middle" ${FONT} font-size="${fit(t, sw - 16, 30)}" fill="${T.ink}">${t}</text>`;
  }
  return `<svg ${SVGNS} width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block" data-lcs-story-panel="1" data-vk-printed="${id}">${body}</svg>`;
}
MODES.schrift = (lv, rng) => {
  if (lv === 1) {
    // eight things: four to six carry writing (drawn), the others are library pictures with none
    const nP = rng.pick([4, 5, 5, 6]);
    const pr = rng.shuffle(B.PRINTED.slice()).slice(0, nP), un = rng.shuffle(B.UNPRINTED.slice()).slice(0, 8 - nP);
    const items = rng.shuffle(pr.map((p) => ({ p })).concat(un.map((u) => ({ u }))));
    const tiles = items.map((x, i) => cell(x.p ? svgBox(printedArt(x.p.id, 140, 140)) : img(x.u.pic, 120), 'padding:6px', `data-vk-tile="${i}"${x.p ? ' data-vk-right="1" data-vk-hasprint="1"' : ''}`)).join('');
    const html = `<div data-vk-zone="tiles" data-vk-row="0" data-vk-need="${nP}" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(2,minmax(300px,1fr));gap:12px;width:${W}px;flex:1 1 auto">${tiles}</div>`;
    const key = items.map((x, i) => `${i + 1}. ${x.p ? x.p.what + ': „' + x.p.text + '“' : x.u.w + ': keine Schrift'}`);
    return { html, meta: { printed: nP }, extraPages: [adultPage('Schrift um uns herum', [{ label: 'So geht es', text: 'Schauen Sie mit den Kindern jedes Bild an: Wo steht hier etwas geschrieben? Die Kinder kreisen jede Schrift ein, die sie finden. Lesen Sie danach vor, was dort steht, und sprechen Sie darüber, wozu die Schrift da ist (Sie zeigt den Weg, sagt, was in der Packung ist, oder erzählt eine Geschichte).' }, { label: 'Lösungen (Bilder von links oben nach rechts unten)', text: key.join('\n'), small: true }])] };
  }
  if (lv === 2) {
    const n = 5;
    const pr = rng.shuffle(B.PRINTED.slice()).slice(0, n);
    const right = rng.shuffle(pr.map((p) => p.match));
    const rowH = 124;
    const left = pr.map((p, i) => cell(svgBox(printedArt(p.id, 190, 110)), `height:${rowH}px;padding:4px`, `data-vk-sign="${i}" data-vk-says="${esc(p.match.w)}"`)).join('');
    const rgt = right.map((m, i) => cell(img(m.pic, 104), `height:${rowH}px;padding:4px`, `data-vk-target="${i}" data-vk-is="${esc(m.w)}"`)).join('');
    const html = `<div data-vk-zone="match" style="display:flex;justify-content:space-between;width:${W}px;flex:1 1 auto;align-items:stretch"><div style="display:flex;flex-direction:column;justify-content:space-between;width:210px">${left}</div><div style="display:flex;flex-direction:column;justify-content:space-between;width:150px">${rgt}</div></div>`;
    const key = pr.map((p, i) => `${i + 1}. „${p.text}“ – ${p.match.w}`);
    return { html, meta: { pairs: pr.map((p) => p.id) }, extraPages: [adultPage('Schrift um uns herum', [{ label: 'So geht es', text: 'Lesen Sie vor, was auf jedem Schild, jeder Packung und jedem Brief steht, und zeigen Sie dabei mit dem Finger auf die Schrift. Die Kinder verbinden die Schrift mit dem Bild, um das es geht. Fragen Sie: Wozu ist die Schrift da? Wer braucht sie?' }, { label: 'Lösungen (Schrift links von oben nach unten)', text: key.join('\n'), small: true }])] };
  }
  // level 3: our own shopping list
  const ideas = rng.shuffle(B.SHOP.slice());
  const strip = `<div data-vk-zone="ideas" style="display:flex;justify-content:space-between;width:${W}px">${ideas.map((p) => cell(img(p.pic, 62), 'width:76px;height:76px;padding:2px', `data-vk-idea="${esc(p.w)}"`)).join('')}</div>`;
  const rowsN = 5;
  const lines = Array.from({ length: rowsN }, (_, i) => `<div class="vk-row" style="align-items:center;gap:14px;flex:1 1 0">${cell('', 'width:96px;height:88px;flex-shrink:0', `data-vk-listdraw="${i}"`, 'vk-draw')}${line(W - 150, 50, `data-vk-listline="${i}"`)}</div>`).join('');
  const html = strip + `<div data-vk-zone="list" class="vk-cell" data-dk-box style="flex-direction:column;align-items:stretch;justify-content:space-between;gap:8px;width:${W}px;flex:1 1 auto;padding:10px 14px;background:#FFFDF7">${label('Mein Einkaufszettel', 'style="align-self:center;font-size:22px;line-height:26px"')}${lines}</div>`;
  return { html, meta: { open: 1 }, extraPages: [adultPage('Schrift um uns herum', [{ label: 'So geht es', text: 'Spielen Sie Einkaufen. Die Kinder überlegen: Was brauchen wir? Oben sind Ideen. In jedes Kästchen malen sie ein Ding und daneben „schreiben“ sie es auf, so wie sie es können: mit Kritzelschrift, mit Fantasiebuchstaben oder mit ersten Buchstaben. Jede Schrift ist richtig. Lassen Sie die Kinder danach ihren Zettel „vorlesen“.' }])] };
};

/* ================================================================ K-906 Ein Ding, viele Sprachen */
MODES.sprachen = (lv, rng) => {
  // review 2026-12-16: languages are not countries — no flag; the child SAYS its word for the thing, the adult writes it down
  const n = lv === 1 ? 4 : 6;
  const items = rng.shuffle(B.CARDS.slice()).slice(0, n);
  const cw = Math.floor((W - 12) / 2);
  const card = (p, i) => lv === 1
    ? cell(img(p.pic, 120) + `<div style="display:flex;align-items:baseline;gap:8px">${label('Deutsch:')}<span class="vk-word" data-dk-box data-vk-german="${esc(p.w)}">${esc(p.w)}</span></div>` + label('Meine Sprache:') + line(cw - 30, 34, `data-vk-famline="${i}"`),
      'flex-direction:column;align-items:flex-start;justify-content:space-between;gap:4px;padding:8px 12px', `data-vk-card="${i}"`)
    : cell(img(p.pic, 78) + `<div style="display:flex;flex-direction:column;justify-content:space-between;gap:6px;flex:1 1 auto"><div style="display:flex;align-items:baseline;gap:8px">${label('Deutsch:')}<span class="vk-word" data-dk-box data-vk-german="${esc(p.w)}">${esc(p.w)}</span></div>${label('Meine Sprache:')}${line(cw - 140, 34, `data-vk-famline="${i}"`)}</div>`,
      'align-items:center;gap:12px;padding:8px 12px', `data-vk-card="${i}"`);
  let cards = items.map(card).join('');
  if (lv === 3) cards += cell(`<div style="display:flex;flex-direction:column;gap:6px;flex:1 1 auto">${label('Mein Lieblingswort:')}${line(W - 330, 30, 'data-vk-famline="fav"')}${line(W - 330, 30, 'data-vk-famline="fav2"')}</div>` + cell('', 'width:200px;height:100%;min-height:96px', 'data-vk-favdraw="1"', 'vk-draw'), 'grid-column:1 / span 2;gap:14px;padding:8px 12px;justify-content:flex-start', 'data-vk-card="fav"');
  const rowsCss = lv === 1 ? 'repeat(2,minmax(300px,1fr))' : lv === 2 ? 'repeat(3,minmax(200px,1fr))' : 'repeat(3,minmax(150px,1fr)) minmax(124px,auto)';
  const html = `<div data-vk-zone="cards" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:${rowsCss};gap:12px;width:${W}px;flex:1 1 auto">${cards}</div>`;
  return { html, meta: { items: items.map((p) => p.w) }, extraPages: [adultPage('Ein Ding, viele Sprachen', [{ label: 'So geht es', text: 'Das Kind zeigt auf ein Bild und sagt das Wort auf Deutsch und dann in seiner Familiensprache (oder in einer anderen Sprache, die es kennt). Fragen Sie: „Wie heißt das bei dir zu Hause?“ Schreiben Sie das Wort so auf die Linie, wie das Kind es sagt, gern auch in der Schrift dieser Sprache, und lesen Sie es zusammen noch einmal. Die Sprache zeigt sich am Wort, nicht an einer Fahne: Sprachen sind keine Länder. Kinder, die nur Deutsch sprechen, fragen ein anderes Kind oder die Familie: Wie heißt das bei dir?' + (lv === 3 ? ' Unten malt das Kind sein Lieblingswort aus seiner Sprache, Sie schreiben es dazu.' : '') }])] };
};

/* ================================================================ K-907 Ich erzähle, du schreibst auf */
function topicStrip(rng) {
  const t = rng.shuffle(B.TOPICS.slice()).slice(0, 5);
  return `<div data-vk-zone="topics" style="display:flex;justify-content:space-between;align-items:center;width:${W}px">${label('Wovon erzählst du?')}${t.map((p) => cell(img(p.pic, 54) + '<span class="vk-box" data-dk-box style="width:26px;height:26px"></span>', 'width:96px;height:66px;gap:6px;padding:4px', `data-vk-topic="${esc(p.w)}"`)).join('')}</div>`;
}
MODES.diktat = (lv, rng) => {
  const parts = lv === 1 ? [null] : lv === 2 ? [null, null] : ['Anfang', 'Mitte', 'Schluss'];
  const nLines = lv === 1 ? 4 : lv === 2 ? 3 : 4, lw = lv === 3 ? Math.floor((W - 20) / 3) - 28 : W - 40;
  const blocks = parts.map((name, i) => cell(`<div style="display:flex;flex-direction:column;gap:6px;width:100%;height:100%">${name ? label(name) : ''}<div class="vk-draw" data-dk-box data-vk-draw="${i}" style="flex:1 1 auto;width:100%"></div>${Array.from({ length: nLines }, (_, k) => line(lw, 32, `data-vk-dictline="${i}-${k}"`)).join('')}</div>`, 'flex:1 1 0;padding:8px 10px', `data-vk-part="${i}"`)).join('');
  const html = topicStrip(rng) + `<div data-vk-zone="story" style="display:flex;flex-direction:${lv === 3 ? 'row' : 'column'};gap:10px;width:${W}px;flex:1 1 auto">${blocks}</div>`;
  const how = 'Das Kind malt zuerst. Dann erzählt es, was auf seinem Bild passiert. Schreiben Sie genau auf, was das Kind sagt, Wort für Wort (ohne es zu verbessern). Lesen Sie den Text danach langsam vor: Das Kind zeigt mit dem Finger auf jedes Wort, das Sie lesen. So erlebt es: Was ich sage, kann man aufschreiben und wieder vorlesen.';
  return { html, meta: { parts: parts.length }, extraPages: [adultPage('Ich erzähle, du schreibst auf', [{ label: 'So geht es', text: how + ' Oben sind Ideen: Das Kind kreuzt an, wovon es erzählt (es darf auch etwas anderes sein).' + (lv === 3 ? ' Auf dieser Stufe erzählt das Kind eine Geschichte in drei Bildern: Was war am Anfang? Was ist dann passiert? Wie ging es aus?' : lv === 2 ? ' Auf dieser Stufe malt das Kind zwei Bilder: Was war zuerst, was danach?' : '') }])] };
};

/* ================================================================ K-908 Robotersprache (twin of K-681) */
MODES.roboter = (lv, rng) => {
  const R = B.ROBOT, used = new Set();
  const n = lv === 2 ? 7 : 6, pos = places(n, 3, rng);
  const rows = [], say = [], key = [];
  const byOn = {}; for (const x of R) (byOn[x.on] = byOn[x.on] || []).push(x);
  // level 3: [answer, rhyme partner (another first sound, the same rest), onset partner (the same first sound, another
  // rest, and a word that rhymes with no other: Mond, Hut, Tasse)]; six rows found together (a rhyme family serves one row)
  const lone = (x) => !R.some((y) => y !== x && y.rest === x.rest);
  let L3rows = null;
  if (lv === 3) {
    const L3 = [];
    for (const a of R) { const rh = R.filter((x) => x.rest === a.rest && x.on !== a.on); const on = R.filter((x) => x.on === a.on && lone(x)); if (rh.length && on.length) L3.push({ a, rh, on }); }
    for (let t = 0; t < 200 && !L3rows; t++) {
      const u = new Set(), rs = [];
      for (const c of rng.shuffle(L3)) { if (rs.length === n) break; if (u.has(c.a.pic)) continue; const rh = c.rh.filter((x) => !u.has(x.pic)), on = c.on.filter((x) => !u.has(x.pic)); if (!rh.length || !on.length) continue; const trip = [c.a, rng.pick(rh), rng.pick(on)]; trip.forEach((x) => u.add(x.pic)); rs.push(trip); }
      if (rs.length === n) L3rows = rs;
    }
    if (!L3rows) throw new Error('vk-de-lit roboter: no six level-3 rows');
  }
  const onsets = rng.shuffle(Object.keys(byOn).filter((o) => byOn[o].length >= 3));
  for (let i = 0; i < n; i++) {
    let ans, others;
    if (lv === 1) {
      [ans] = take(R, 1, rng, used);
      others = take(R, 2, rng, used, (x, out) => x.on !== ans.on && x.rest !== ans.rest && out.every((o) => o.on !== x.on && o.rest !== x.rest));
    } else if (lv === 2) {
      let ok = false;
      for (const on of onsets.concat(onsets)) { const free = byOn[on].filter((x) => !used.has(x.pic)); const restsOk = new Set(free.map((x) => x.rest)).size; if (free.length >= 3 && restsOk >= 3) { const three = take(free, 3, rng, used, (x, out) => out.every((o) => o.rest !== x.rest)); ans = three[0]; others = three.slice(1); onsets.splice(onsets.indexOf(on), 1); ok = true; break; } }
      if (!ok) throw new Error('vk-de-lit roboter: no onset group left');
    } else {
      const got = L3rows[i];
      ans = got[0]; others = rng.shuffle(got.slice(1));
    }
    const opts = others.map((o) => ({ pic: o.pic, w: o.w }));
    opts.splice(pos[i], 0, { pic: ans.pic, w: ans.w, right: true });
    rows.push({ opts });
    say.push(`„${ans.on} … ${ans.rest}“`);
    key.push(ans.w);
  }
  const html = choiceRows(rows, { k: 3, minRow: 88, picMax: 96 });
  return { html, meta: { key }, extraPages: [adultPage('Robotersprache', [{ label: 'So geht es', text: 'Sprechen Sie wie ein Roboter: erst den ersten Laut, dann eine kurze Pause, dann den Rest des Wortes. Sagen Sie den Laut, nicht den Buchstabennamen („mmm“, nicht „em“). Die Kinder setzen das Wort im Kopf zusammen und kreisen das Bild ein. Danach dürfen die Kinder selbst Roboter sein.' }, { label: 'Das sagt der Roboter, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }])] };
};

/* ================================================================ K-909 Teekesselchen (twin of K-684) */
MODES.teekessel = (lv, rng) => {
  const nPairs = lv === 3 ? 3 : 4;
  const pairs = rng.shuffle(B.TEEKESSEL.slice()).slice(0, nPairs).map((p) => (rng.next() < 0.5 ? { w: p.w, l: p.a, lw: p.aw, r: p.b, rw: p.bw } : { w: p.w, l: p.b, lw: p.bw, r: p.a, rw: p.aw }));
  const rightCol = pairs.map((p) => ({ pic: p.r, w: p.w }));
  if (lv >= 2) rightCol.push({ pic: rng.pick(B.TK_ODD).pic, w: null });
  let order = rng.shuffle(rightCol.map((_, i) => i));
  // never every picture straight across from its partner
  for (let t = 0; t < 20 && order.every((v, i) => v === i); t++) order = rng.shuffle(order);
  const R = order.map((i) => rightCol[i]);
  const cellH = lv === 3 ? 92 : lv === 2 ? 108 : 130, px = cellH - 14;
  const left = pairs.map((p, i) => cell(img(p.l, px), `height:${cellH}px;width:${cellH + 20}px`, `data-vk-left="${i}" data-vk-word="${esc(p.w)}"`)).join('');
  const right = R.map((x, i) => cell(img(x.pic, px), `height:${cellH}px;width:${cellH + 20}px`, `data-vk-right-col="${i}"${x.w ? ` data-vk-word="${esc(x.w)}"` : ' data-vk-odd="1"'}`)).join('');
  let html = `<div data-vk-zone="match" style="display:flex;justify-content:space-between;width:${W}px;flex:1 1 auto;padding:0 40px;box-sizing:border-box"><div style="display:flex;flex-direction:column;justify-content:space-around">${left}</div><div style="display:flex;flex-direction:column;justify-content:space-around">${right}</div></div>`;
  let drawKey = '';
  if (lv === 3) {
    const d = rng.shuffle(B.TK_DRAW.slice()).slice(0, 2);
    html += `<div data-vk-zone="draw" style="display:flex;gap:12px;width:${W}px">${d.map((x, i) => cell(img(x.pic, 96) + `<div class="vk-draw" data-dk-box data-vk-drawother="${i}" style="flex:1 1 auto;height:150px"></div>`, 'flex:1 1 0;gap:10px;padding:8px', `data-vk-tkdraw="${esc(x.w)}"`)).join('')}</div>`;
    drawKey = d.map((x) => `${x.w}: ${x.key}`).join('\n');
  }
  const say = pairs.map((p) => `„${p.w}“ (links: ${p.lw}; rechts: ${p.rw})`);
  const parts = [{ label: 'So geht es', text: 'Teekesselchen sind Wörter mit zwei Bedeutungen. Zeigen Sie auf ein Bild links und sagen Sie das Wort. Die Kinder suchen rechts das andere Bild, das genauso heißt, und verbinden beide mit einer Linie.' + (lv >= 2 ? ' Ein Bild rechts hat keinen Partner.' : '') }, { label: 'Die Wörter (Bilder links von oben nach unten)', text: rowsText(say), readAloud: true }];
  if (drawKey) parts.push({ label: 'Unten: das andere Teekesselchen malen', text: drawKey + '\nSagen Sie das Wort; das Kind malt die andere Bedeutung und erzählt dazu.', small: true });
  return { html, meta: { pairs: pairs.map((p) => p.w) }, extraPages: [adultPage('Teekesselchen', parts)] };
};

/* ================================================================ K-910 Kinderreime klatschen (twin of K-834) */
const fam = (w) => B.RHYME.findIndex((f) => f.includes(w));
MODES.reime = (lv, rng) => {
  const poem = rng.pick(B.POEMS);
  const used = new Set(poem.pairs.flat());
  // part A: the four rhyme words of the rhyme, in a row; the two pairs never side by side as pairs
  let four = rng.shuffle(poem.pairs.flat());
  for (let t = 0; t < 30 && (fam(four[0]) === fam(four[1]) || fam(four[2]) === fam(four[3])); t++) four = rng.shuffle(four);
  const aPx = 104;
  const partA = `<div data-vk-zone="poem" data-dk-box class="vk-cell" style="flex-direction:column;gap:6px;width:${W}px;padding:8px 10px">${label('Unser Reim: ' + poem.title)}<div style="display:flex;justify-content:space-around;width:100%">${four.map((w, i) => cell(img(B.RP[w], aPx), `width:${aPx + 16}px;height:${aPx + 12}px`, `data-vk-poempic="${esc(w)}" data-vk-fam="${fam(w)}"`)).join('')}</div></div>`;
  // part B: what rhymes with the first picture?
  const n = lv === 1 ? 4 : lv === 2 ? 5 : 4, k = lv === 1 ? 2 : 3;
  const pos = places(n, k, rng), rows = [], key = [];
  const families = rng.shuffle(B.RHYME.map((f, i) => i).filter((i) => B.RHYME[i].filter((w) => !used.has(w)).length >= 2)).slice(0, n);
  // the distractors come from the words of no row's family (a family keeps its two words for its row)
  const free = (w) => !families.includes(fam(w));
  for (let i = 0; i < n; i++) {
    const fi = families[i];
    if (fi === undefined) throw new Error('vk-de-lit reime: too few rhyme families');
    const two = rng.shuffle(B.RHYME[fi].filter((w) => !used.has(w)));
    const [target, partner] = two;
    used.add(target); used.add(partner);
    // distractors rhyme with neither; on level 3 one starts like the target where the bank allows
    const pool = B.NORHYME.concat(B.RHYME.flat()).filter((w) => B.RP[w] && !used.has(w) && free(w));
    const ds = [];
    if (lv === 3) { const on1 = (w) => (/^(Sch|Sp|St)/.exec(w) || [w[0]])[0]; const same = pool.filter((w) => on1(w) === on1(target)); if (same.length) ds.push(rng.pick(same)); }
    for (const w of rng.shuffle(pool)) { if (ds.length >= k - 1) break; if (!ds.includes(w) && (fam(w) < 0 || ds.every((d) => fam(d) !== fam(w)))) ds.push(w); }
    ds.forEach((w) => used.add(w));
    const opts = rng.shuffle(ds).map((w) => ({ pic: B.RP[w], w }));
    opts.splice(pos[i], 0, { pic: B.RP[partner], w: partner, right: true });
    rows.push({ lead: cell(img(B.RP[target], 84), 'width:100%;height:100%;border-color:' + T.teal, `data-vk-target="${esc(target)}"`), opts });
    key.push(`${target} – ${partner}`);
  }
  const html = partA + choiceRows(rows, { k, minRow: 92, picMax: 84, leadW: 104 });
  const ab = rng.pick(B.ABZAEHL);
  return { html, meta: { poem: poem.title, key }, extraPages: [adultPage('Kinderreime klatschen', [
    { label: 'Der Reim zum Sprechen und Klatschen', text: poem.lines.join('\n'), readAloud: true },
    { label: 'So geht es', text: 'Sprechen Sie den Reim zweimal vor und klatschen Sie dabei die Silben. Die Kinder sprechen und klatschen mit. Oben verbinden die Kinder die zwei Bilder, die sich reimen (zweimal). Unten: Sprechen Sie das Wort des Bildes am Anfang der Reihe und die Wörter der anderen Bilder. Die Kinder kreisen das Bild ein, das sich darauf reimt.' },
    { label: 'Zum Abzählen im Kreis', text: ab, readAloud: true },
    { label: 'Lösungen', text: 'Oben: ' + poem.pairs.map((p) => p.join(' – ')).join(', ') + '\n' + rowsText(key), small: true }])] };
};

/* ================================================================ K-911 Wie viele Wörter hat der Satz? (twin of K-835) */
const longWords = (s) => s.replace(/[.,!?]/g, '').split(/\s+/).filter((w) => w.length >= 8).length;
const wordCount = (s) => s.replace(/[.,!?]/g, '').trim().split(/\s+/).length;
MODES.woerter = (lv, rng) => {
  const n = 5;
  let pick;
  for (let t = 0; t < 200; t++) { pick = rng.shuffle(B.SENT[lv].slice()).slice(0, n); const c = pick.map((x) => wordCount(x[0])); let ok = new Set(c).size >= 2; for (let i = 2; i < n; i++) if (c[i] === c[i - 1] && c[i] === c[i - 2]) ok = false; if (ok) break; }
  const boxes = 6;
  const rowsHtml = pick.map(([s, pic], i) => `<div class="vk-row" data-vk-row="${i}" data-vk-count="${wordCount(s)}" data-vk-longw="${longWords(s)}" style="align-items:center">${num(i + 1)}${cell(img(pic, 92), 'width:112px;height:100%;flex-shrink:0')}<div style="display:flex;gap:12px;align-items:center;flex:1 1 auto;justify-content:center">${Array.from({ length: boxes }, (_, k) => `<span class="vk-box" data-dk-box data-vk-wordbox="${k}" style="width:62px;height:62px;border-radius:10px"></span>`).join('')}</div></div>`).join('');
  const html = rowsZone(rowsHtml, n, 110);
  const key = pick.map(([s]) => `„${s}“ – ${wordCount(s)} Wörter`);
  return { html, meta: { counts: pick.map(([s]) => wordCount(s)) }, extraPages: [adultPage('Wie viele Wörter hat der Satz?', [{ label: 'So geht es', text: 'Sprechen Sie den Satz einer Reihe langsam und deutlich. Die Kinder sprechen ihn nach und klatschen bei jedem Wort einmal (nicht bei jeder Silbe!). Dann malen sie für jedes Wort ein Kästchen an, von links nach rechts.' + (lv === 3 ? ' Achtung: Ein langes Wort wie „Schmetterling“ ist trotzdem nur ein Wort.' : '') }, { label: 'Die Sätze, Reihe für Reihe', text: rowsText(pick.map(([s]) => s)), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }])] };
};

/* ================================================================ K-912 Silbenspiele (twin of K-836) */
MODES.silben = (lv, rng) => {
  const used = new Set();
  const n = lv === 3 ? 5 : 6, pos = places(n, 3, rng);
  const rows = [], say = [], key = [];
  const others = B.SYL.map((x) => ({ pic: x.pic, w: x.w }));
  if (lv === 1) {
    for (let i = 0; i < n; i++) {
      const a = take(B.SYL, 1, rng, used)[0];
      const ds = take(B.SYL, 2, rng, used, (x) => x.s.split('-')[0] !== a.s.split('-')[0]);
      const opts = ds.map((x) => ({ pic: x.pic, w: x.w }));
      opts.splice(pos[i], 0, { pic: a.pic, w: a.w, right: true });
      rows.push({ opts }); say.push(`„${a.s.split('-').join(' … ')}“`); key.push(a.w);
    }
  } else if (lv === 2) {
    const usedAns = new Set();
    for (let i = 0; i < n; i++) {
      const d = take(B.DROP, 1, rng, usedAns, (x) => !used.has(x.pic) && (!x.firstPic || !used.has(x.firstPic)))[0];
      used.add(d.pic);
      const ds = [];
      if (d.firstPic) { ds.push({ pic: d.firstPic, w: d.first }); used.add(d.firstPic); }
      while (ds.length < 2) { const o = take(others, 1, rng, used)[0]; ds.push(o); }
      const opts = rng.shuffle(ds);
      opts.splice(pos[i], 0, { pic: d.pic, w: d.w, right: true });
      rows.push({ opts }); say.push(`„Sag ${d.whole}. Jetzt sag es ohne ${d.first}.“`); key.push(d.w);
    }
  } else {
    const sets = rng.shuffle(B.SWAP.slice()).slice(0, n);
    for (let i = 0; i < n; i++) {
      const set = rng.shuffle(sets[i].slice());
      const start = set[0], ans = set[1];
      const third = set[2] || take(others, 1, rng, new Set([...used, ...sets.flat().map((x) => x.pic)]))[0];
      [start, ans, third].forEach((x) => used.add(x.pic));
      const opts = rng.shuffle([{ pic: start.pic, w: start.w }, { pic: third.pic, w: third.w }]);
      opts.splice(pos[i], 0, { pic: ans.pic, w: ans.w, right: true });
      rows.push({ opts }); say.push(`„Sag ${start.w}. Tausche ${start.s1} gegen ${ans.s1}.“`); key.push(ans.w);
    }
  }
  const how = lv === 1 ? 'Sprechen Sie die Silben eines Wortes mit kleinen Pausen, wie beim Klatschen. Die Kinder setzen die Silben zusammen und kreisen das Bild ein.'
    : lv === 2 ? 'Sagen Sie das lange Wort und klatschen Sie es mit den Kindern. Dann lassen die Kinder den ersten Teil weg: Was bleibt übrig? Sie kreisen das Bild dazu ein.'
      : 'Sagen Sie das Wort und klatschen Sie es mit den Kindern. Dann tauschen die Kinder die erste Silbe aus: Welches neue Wort entsteht? Sie kreisen das Bild dazu ein.';
  const html = choiceRows(rows, { k: 3, minRow: 92, picMax: 96 });
  return { html, meta: { key }, extraPages: [adultPage('Silbenspiele', [{ label: 'So geht es', text: how }, { label: 'Das sagen Sie, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }])] };
};

/* ================================================================ K-913 Im Bildwörterbuch suchen (twin of K-838) */
function letterPage(L, h, attrs = '', maxW = 9999) {
  const p = B.ABC[L];
  return cell(`<span style="font-family:'Nunito',sans-serif;font-weight:800;font-size:${Math.round(h * 0.36)}px;line-height:1;color:${T.teal}">${L}${L.toLowerCase()}</span>` + img(p.pic, Math.round(h * 0.62)), `height:${h}px;width:${Math.min(maxW, Math.round(h * 1.75))}px;gap:6px;padding:2px 8px;justify-content:space-between`, attrs);
}
MODES.abc = (lv, rng, ctx) => {
  // review 2026-12-16: a letter's look-up words take turns by copy and level (Ameise was on four of six copies)
  const turn = (lv - 1) + (Number((ctx && (ctx.variant || ctx.seedVariant)) || 1) - 1);
  const n = lv === 1 ? 5 : lv === 3 ? 5 : 6, k = lv === 1 ? 2 : 3;
  const used = new Set(), pos = places(n, k, rng);
  const letters = Object.keys(B.ABC);
  const rows = [], key = [], shown = new Set();
  // a picture looked up is never the picture of a dictionary page (it would be found by its picture, not by its sound)
  const abcPics = new Set(Object.values(B.ABC).map((p) => p.pic));
  const usedLetters = new Set();
  for (let i = 0; i < n; i++) {
    const pickL = take(B.LOOKUP, 1, rng, used, (x) => !usedLetters.has(x.l) && !abcPics.has(x.pic))[0];
    const words = B.LOOKUP.filter((x) => x.l === pickL.l && !abcPics.has(x.pic));
    const it = words[turn % words.length];
    usedLetters.add(it.l);
    const ds = rng.shuffle(letters.filter((l) => l !== it.l)).slice(0, k - 1);
    const opts = ds.map((l) => ({ l }));
    opts.splice(pos[i], 0, { l: it.l, right: true });
    opts.forEach((o) => shown.add(o.l));
    rows.push({ it, opts });
    key.push(`${it.w} – ${it.l}`);
  }
  const rowH = Math.min(120, Math.floor((690 - (n - 1) * 10 - (lv === 3 ? 108 : 0)) / n));
  const rowsHtml = rows.map((r, i) => `<div class="vk-row" data-vk-row="${i}" data-vk-need="1" style="align-items:center">${num(i + 1)}${cell(img(r.it.pic, rowH - 12), `width:${rowH + 16}px;height:100%;flex-shrink:0;border-color:${T.teal}`, `data-vk-look="${esc(r.it.w)}"`)}<div style="display:flex;gap:14px;flex:1 1 auto;justify-content:space-around;align-items:center">${r.opts.map((o, j) => letterPage(o.l, rowH - 8, `data-vk-opt="${j}"${o.right ? ' data-vk-right="1"' : ''} data-vk-letter="${o.l}"`, Math.floor((W - 46 - rowH - 16 - 14 * k) / k))).join('')}</div></div>`).join('');
  let html = rowsZone(rowsHtml, n, rowH - 8);
  if (lv === 3) {
    const L = rng.pick(letters.filter((l) => !usedLetters.has(l)));
    html += `<div data-vk-zone="own" style="display:flex;gap:12px;align-items:center;width:${W}px">${letterPage(L, 80, 'data-vk-ownpage="1"')}<div class="vk-draw" data-dk-box data-vk-owndraw="1" style="flex:1 1 auto;height:96px"></div></div>`;
    key.push(`Unten: Das Kind malt ein neues Bild für die Seite ${L} (ein Wort, das mit ${L} anfängt).`);
  }
  return { html, meta: { key }, extraPages: [adultPage('Im Bildwörterbuch suchen', [{ label: 'So geht es', text: 'Rechts in jeder Reihe sind Seiten aus einem Bildwörterbuch. Jede Seite hat einen Buchstaben und ein Bild, das mit ihm anfängt (A wie Affe). Sprechen Sie das Bildwort am Anfang jeder Reihe. Die Kinder hören auf den ersten Laut und kreisen die Seite ein, auf der das Bild steht. Wenn möglich, schauen Sie danach in einem echten Bildwörterbuch nach.' }, { label: 'Lösungen', text: rowsText(key), small: true }])] };
};

/* ================================================================ K-914 Gleich oder anders? (twin of K-876) */
function markSvg(id, s) {
  const c = T.teal, f = '#FBE3D8';
  const shapes = {
    stern: `<polygon points="${Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? s * 0.2 : s * 0.46, a = -Math.PI / 2 + (i * Math.PI) / 5; return `${(s / 2 + r * Math.cos(a)).toFixed(1)},${(s / 2 + r * Math.sin(a)).toFixed(1)}`; }).join(' ')}" fill="#F6D36B" stroke="${c}" stroke-width="2"/>`,
    herz: `<path d="M${s / 2} ${s * 0.84} C ${s * 0.05} ${s * 0.5}, ${s * 0.12} ${s * 0.12}, ${s / 2} ${s * 0.32} C ${s * 0.88} ${s * 0.12}, ${s * 0.95} ${s * 0.5}, ${s / 2} ${s * 0.84} Z" fill="#F28B9A" stroke="${c}" stroke-width="2"/>`,
    mond: `<circle cx="${s * 0.45}" cy="${s * 0.5}" r="${s * 0.38}" fill="#F6D36B" stroke="${c}" stroke-width="2"/><circle cx="${s * 0.66}" cy="${s * 0.4}" r="${s * 0.32}" fill="#FFFFFF"/>`,
    sonne: `<circle cx="${s / 2}" cy="${s / 2}" r="${s * 0.22}" fill="#F7B733" stroke="${c}" stroke-width="2"/>${Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return `<line x1="${(s / 2 + s * 0.3 * Math.cos(a)).toFixed(1)}" y1="${(s / 2 + s * 0.3 * Math.sin(a)).toFixed(1)}" x2="${(s / 2 + s * 0.45 * Math.cos(a)).toFixed(1)}" y2="${(s / 2 + s * 0.45 * Math.sin(a)).toFixed(1)}" stroke="${c}" stroke-width="2.5"/>`; }).join('')}`,
    blatt: `<path d="M${s * 0.15} ${s * 0.85} C ${s * 0.15} ${s * 0.3}, ${s * 0.5} ${s * 0.1}, ${s * 0.88} ${s * 0.12} C ${s * 0.88} ${s * 0.55}, ${s * 0.6} ${s * 0.85}, ${s * 0.15} ${s * 0.85} Z" fill="#8CC084" stroke="${c}" stroke-width="2"/>`,
    tropfen: `<path d="M${s / 2} ${s * 0.08} C ${s * 0.75} ${s * 0.45}, ${s * 0.82} ${s * 0.6}, ${s * 0.8} ${s * 0.66} A ${s * 0.3} ${s * 0.3} 0 0 1 ${s * 0.2} ${s * 0.66} C ${s * 0.18} ${s * 0.6}, ${s * 0.25} ${s * 0.45}, ${s / 2} ${s * 0.08} Z" fill="#7FC8E8" stroke="${c}" stroke-width="2"/>`,
    wolke: `<path d="M${s * 0.22} ${s * 0.72} A ${s * 0.16} ${s * 0.16} 0 0 1 ${s * 0.24} ${s * 0.42} A ${s * 0.2} ${s * 0.2} 0 0 1 ${s * 0.6} ${s * 0.32} A ${s * 0.18} ${s * 0.18} 0 0 1 ${s * 0.82} ${s * 0.72} Z" fill="#E8EEF4" stroke="${c}" stroke-width="2"/>`,
    blitz: `<polygon points="${s * 0.55},${s * 0.06} ${s * 0.22},${s * 0.55} ${s * 0.46},${s * 0.55} ${s * 0.36},${s * 0.94} ${s * 0.78},${s * 0.4} ${s * 0.54},${s * 0.4}" fill="#F7B733" stroke="${c}" stroke-width="2"/>`,
  };
  return `<svg ${SVGNS} width="${s}" height="${s}" viewBox="0 0 ${s} ${s}" style="display:block" data-lcs-story-panel="1" data-vk-mark="${id}">${shapes[id]}</svg>`;
}
const sameSym = (same, s) => `<svg ${SVGNS} width="${s * 2.2}" height="${s}" viewBox="0 0 ${s * 2.2} ${s}" style="display:block" data-lcs-story-panel="1">${same
  ? `<circle cx="${s * 0.5}" cy="${s / 2}" r="${s * 0.36}" fill="#7FC8E8" stroke="${T.ink}" stroke-width="2.5"/><circle cx="${s * 1.7}" cy="${s / 2}" r="${s * 0.36}" fill="#7FC8E8" stroke="${T.ink}" stroke-width="2.5"/>`
  : `<circle cx="${s * 0.5}" cy="${s / 2}" r="${s * 0.36}" fill="#7FC8E8" stroke="${T.ink}" stroke-width="2.5"/><polygon points="${s * 1.7},${s * 0.12} ${s * 2.08},${s * 0.86} ${s * 1.32},${s * 0.86}" fill="#F28B9A" stroke="${T.ink}" stroke-width="2.5"/>`}</svg>`;
MODES.gleich = (lv, rng) => {
  const n = lv === 1 ? 6 : 8;
  const same = halves(n, rng);
  const diffs = rng.shuffle(B.DIFF[lv].slice()), sames = rng.shuffle(B.SAME[lv].slice());
  if (same.filter(Boolean).length > sames.length || same.filter((x) => !x).length > diffs.length) throw new Error('vk-de-lit: the bank is too small (gleich L' + lv + ')');
  const rows = [], say = [], key = [];
  let ks = 0, kd = 0;   // review 2026-12-16: one counter per list (indexing by the row ran the same-list out: "undefined – undefined")
  for (let i = 0; i < n; i++) {
    const pair = same[i] ? [sames[ks], sames[ks++]] : rng.shuffle(diffs[kd++].slice());
    const sym = [true, false].map((s) => cell(sameSym(s, 46) + small(s ? 'gleich' : 'anders'), 'flex:1 1 0;flex-direction:column;gap:4px;padding:4px', `data-vk-opt="${s ? 0 : 1}"${s === same[i] ? ' data-vk-right="1"' : ''}`)).join('');
    rows.push(`<div class="vk-row" data-vk-row="${i}" data-vk-need="1" data-vk-same="${same[i] ? 1 : 0}" data-vk-pair="${esc(pair.join('|'))}" style="align-items:stretch">${cell(num(i + 1), 'width:64px;flex-shrink:0', `data-vk-markcell="${i + 1}"`)}${sym}</div>`);
    say.push(`${i + 1}. „${pair[0]} – ${pair[1]}“`);
    key.push(`${i + 1}. ${same[i] ? 'gleich' : 'anders'}`);
  }
  const html = rowsZone(rows.join(''), n, lv === 1 ? 100 : 76);
  return { html, meta: { same: same.filter(Boolean).length }, extraPages: [adultPage('Gleich oder anders?', [{ label: 'So geht es', text: 'Sagen Sie für jede Reihe die zwei Wörter deutlich nacheinander. Die Kinder schauen Ihnen dabei nicht auf den Mund (sie schauen auf ihr Blatt). Klingen beide Wörter genau gleich, kreisen sie die zwei gleichen Formen ein; klingen sie anders, die zwei verschiedenen Formen.' }, { label: 'Die Wörter', text: say.join('\n'), readAloud: true }, { label: 'Lösungen', text: key.join('\n'), small: true }])] };
};

/* ================================================================ K-915 Zwei Wörter, ein neues Wort (twin of K-877) */
const plus = (a, b, px) => `<div style="display:flex;align-items:center;gap:4px;width:100%;height:100%;justify-content:center" data-vk-parts="1">${cell(img(a, px), 'padding:2px')}<span style="font-family:'Baloo 2',cursive;font-weight:700;font-size:16px;color:${T.teal}">und</span>${cell(img(b, px), 'padding:2px')}</div>`;
MODES.komposita = (lv, rng) => {
  const n = 4;
  // compounds whose part pictures are all distinct on the page
  let set;
  for (let t = 0; t < 200; t++) { set = rng.shuffle(B.COMPOUND.slice()).slice(0, n); const parts = set.flatMap((c) => [c.ap, c.bp]); if (new Set(parts).size === parts.length) break; set = null; }
  if (!set) throw new Error('vk-de-lit komposita: no set of distinct parts');
  const rest = B.COMPOUND.filter((c) => !set.includes(c));
  const fillers = rng.shuffle([{ pic: 'fruits/apple', w: 'Apfel' }, { pic: 'vehicles/car', w: 'Auto' }, { pic: 'pets/cat', w: 'Katze' }, { pic: 'kitchen tools/cup', w: 'Tasse' }, { pic: 'space/moon', w: 'Mond' }, { pic: 'toys/doll', w: 'Puppe' }]);
  const k = lv === 1 ? 2 : lv === 2 ? 3 : 4;
  const pos = places(n, lv === 3 ? 4 : k, rng);
  const rows = [], key = [], say = [];
  const partsOnPage = new Set(set.flatMap((c) => [c.ap, c.bp]));
  let fIdx = 0, pool3 = null; const usedNear = new Set();
  for (let i = 0; i < n; i++) {
    const c = set[i];
    if (lv < 3) {
      const ds = [];
      // review 2026-12-16: level 1 one plain picture beside the answer; level 2 a second compound (one sharing a part where the
      // bank has one) and a plain picture
      if (lv === 2) {
        const free = rest.filter((o) => !usedNear.has(o.w) && !partsOnPage.has(o.pic));
        const near = free.find((o) => [o.a, o.b].some((x) => x === c.a || x === c.b)) || free[0];
        if (near) { usedNear.add(near.w); ds.push({ pic: near.pic, w: near.w }); }   // the bank holds three others for four rows: one row gets two plain pictures
      }
      while (ds.length < k - 1) ds.push(fillers[fIdx++ % fillers.length]);
      const opts = rng.shuffle(ds);
      opts.splice(pos[i], 0, { pic: c.pic, w: c.w, right: true });
      rows.push({ lead: plus(c.ap, c.bp, 70), opts });
      say.push(`„${c.a} und ${c.b}“`); key.push(c.w === 'Hausschuh' ? 'Hausschuh (ein Paar Hausschuhe)' : c.w);
    } else {
      // the reverse: the whole picture; circle its two parts among four (the two others: parts of compounds that are not
      // on the page, or plain pictures; never a picture twice on the page)
      if (!pool3) { const restParts = rest.flatMap((o) => [{ pic: o.ap, w: o.a }, { pic: o.bp, w: o.b }]).filter((p) => !partsOnPage.has(p.pic)); pool3 = rng.shuffle(restParts.filter((p, j) => restParts.findIndex((q) => q.pic === p.pic) === j).concat(fillers)); }
      const ds = pool3.splice(0, 2);
      if (ds.length < 2) throw new Error('vk-de-lit komposita: too few other parts');
      const two = [{ pic: c.ap, w: c.a, right: true }, { pic: c.bp, w: c.b, right: true }];
      // the two parts never side by side in the order of the word
      let opts;
      for (let t = 0; t < 50; t++) { opts = rng.shuffle(two.concat(ds)); const ia = opts.findIndex((o) => o.w === c.a), ib = opts.findIndex((o) => o.w === c.b); if (!(ib === ia + 1) || t > 40) break; }
      rows.push({ lead: cell(img(c.pic, 92), `width:100%;height:100%;border-color:${T.teal}`, `data-vk-whole="${esc(c.w)}"`), opts });
      say.push(`„${c.w}“`); key.push(`${c.a} und ${c.b}`);
    }
  }
  const html = choiceRows(rows, { k, minRow: 140, picMax: lv === 3 ? 92 : 110, leadW: lv === 3 ? 120 : 210, need: lv === 3 ? 2 : 1 });
  return { html, meta: { key }, extraPages: [adultPage('Zwei Wörter, ein neues Wort', [{ label: 'So geht es', text: lv < 3 ? 'Links stehen zwei Bilder. Sprechen Sie beide Wörter, dann sprechen die Kinder sie schnell hintereinander: Aus zwei Wörtern wird ein neues Wort. Sie kreisen das Bild des neuen Wortes ein.' : 'Links steht ein langes Wort, das aus zwei Wörtern gebaut ist. Sprechen Sie es. Die Kinder suchen die zwei Wörter, aus denen es gebaut ist, und kreisen beide Bilder ein.' }, { label: 'Das sagen Sie, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }])] };
};

/* ================================================================ K-916 Laute legen mit Klötzchen (twin of K-878) */
MODES.laute = (lv, rng) => {
  const used = new Set();
  // review 2026-12-16: level 1 two sounds, or three sounds of one letter each; level 2 three sounds with Sch / au / ei / pf;
  // level 3 four sounds
  const multi = (x) => x.s.some((t) => t.length > 1);
  const fits = lv === 1 ? (x) => x.s.length === 2 || (x.s.length === 3 && !multi(x)) : lv === 2 ? (x) => x.s.length === 3 && multi(x) : (x) => x.s.length === 4;
  const nA = 3, nB = 3, pos = places(nA, 3, rng);
  const rowsA = [], say = [], key = [];
  for (let i = 0; i < nA; i++) {
    const a = take(B.SOUNDS, 1, rng, used, fits)[0];
    const ds = take(B.SOUNDS, 2, rng, used, lv >= 2 ? (x) => !fits(x) : () => true);
    const opts = ds.map((x) => ({ pic: x.pic, w: x.w }));
    opts.splice(pos[i], 0, { pic: a.pic, w: a.w, right: true });
    rowsA.push({ opts }); say.push(`„${a.s.join(' – ')}“`); key.push(a.w);
  }
  let segs;
  for (let t = 0; t < 100; t++) { const u2 = new Set(used); segs = take(B.SOUNDS, nB, rng, u2, fits); const c = segs.map((x) => x.s.length); if (lv !== 3 || c.includes(4)) { segs.forEach((x) => used.add(x.pic)); break; } }
  const n = nA + nB;
  const rowH = Math.floor((690 - 40 - (n - 1) * 10) / n);
  const optRows = rowsA.map((r, i) => `<div class="vk-row" data-vk-row="${i}" data-vk-need="1">${num(i + 1)}${r.opts.map((o, j) => cell(img(o.pic, rowH - 12), 'flex:1 1 0;padding:4px', `data-vk-opt="${j}" data-vk-w="${esc(o.w)}"${o.right ? ' data-vk-right="1"' : ''}`)).join('')}</div>`).join('');
  const segRows = segs.map((x, i) => `<div class="vk-row" data-vk-seg="${i}" data-vk-count="${x.s.length}" data-vk-multi="${x.s.filter((t) => t.length > 1).length}" style="align-items:center">${num(nA + i + 1)}${cell(img(x.pic, rowH - 12), `width:${rowH + 20}px;height:100%;flex-shrink:0`)}<div style="display:flex;gap:12px;flex:1 1 auto;justify-content:center">${Array.from({ length: lv === 1 ? 4 : lv === 2 ? 5 : 6 }, (_, k) => `<span class="vk-box" data-dk-box data-vk-soundbox="${k}" style="width:60px;height:60px;border-radius:10px"></span>`).join('')}</div></div>`).join('');
  const html = `<div data-vk-zone="rows" style="display:grid;grid-template-columns:${W}px;grid-template-rows:repeat(${n},minmax(${rowH - 10}px,1fr));gap:10px;width:${W}px;flex:1 1 auto">${optRows}${segRows}</div>`;
  key.push(...segs.map((x) => `${x.w}: ${x.s.length} Laute (${x.s.join(' – ')})`));
  return { html, meta: { key }, extraPages: [adultPage('Laute legen mit Klötzchen', [{ label: 'So geht es', text: `Reihe 1 bis ${nA}: Sprechen Sie die Laute eines Wortes langsam nacheinander (die Laute, nicht die Buchstabennamen). Die Kinder schieben die Laute zusammen und kreisen das Bild ein. Reihe ${nA + 1} bis ${n}: Die Kinder sprechen das Bildwort ganz langsam und legen für jeden Laut ein Klötzchen auf ein Kästchen; dann malen sie die Kästchen an. „Sch“, „au“, „ei“ und „pf“ sind je ein Laut. Am Wortende klingt g wie k und d wie t: Sprechen Sie den Laut so, wie man ihn hört (Zu-k, Mon-t).` }, { label: `Das sagen Sie (Reihe 1 bis ${nA})`, text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }])] };
};

/* ================================================================ K-917 Von links nach rechts (twin of K-667) */
function arrowSvg(w, h, dir = 'right', dashed = true) {
  const y = h / 2;
  return `<svg ${SVGNS} width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block" data-vk-arrow="${dir}"><line x1="6" y1="${y}" x2="${w - 18}" y2="${y}" stroke="${T.inkSoft}" stroke-width="3" ${dashed ? 'stroke-dasharray="8 6"' : ''} stroke-linecap="round"/><polyline points="${w - 22},${y - 9} ${w - 6},${y} ${w - 22},${y + 9}" fill="none" stroke="${T.inkSoft}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
const dotC = (col, attrs) => `<span data-dk-box ${attrs} style="display:block;width:22px;height:22px;border-radius:50%;border:2.5px solid ${col};background:#FFFFFF;flex-shrink:0"></span>`;
MODES.links = (lv, rng) => {
  const n = lv === 1 ? 4 : 3;
  const sents = rng.shuffle(B.LINES2.slice()).slice(0, n);
  const blocks = sents.map(([a, b, pic], i) => {
    const lines = lv === 1 ? [a + ' ' + b] : [a, b];
    const lineHtml = lines.map((t, k) => {
      const words = t.split(' ');
      const wordsHtml = words.map((w, j) => `<span style="display:flex;flex-direction:column;align-items:center;gap:6px"><span class="vk-sent" data-dk-box data-vk-w="${esc(w)}"${lv === 1 ? ' style="font-size:22px;line-height:27px"' : ''}>${esc(w)}</span>${lv === 3 ? '<span class="vk-dot" data-dk-box data-vk-worddot="1"></span>' : ''}</span>`).join('');
      return `<div style="display:flex;flex-direction:column;gap:4px" data-vk-line="${k}"><div style="display:flex;align-items:flex-start;gap:${lv === 1 ? 8 : 11}px">${lv >= 2 && k === 0 ? dotC('#3FA34D', 'data-vk-start="1"') : '<span style="width:22px;flex-shrink:0"></span>'}${wordsHtml}${lv >= 2 && k === lines.length - 1 ? dotC('#D7263D', 'data-vk-end="1"') : ''}</div>${lv < 3 ? svgBox(arrowSvg(Math.min(470, 40 + t.length * 13), 22), 'data-vk-arrowtrace="1" style="margin-left:34px;line-height:0"') : ''}</div>`;
    }).join(lv === 2 ? svgBox(`<svg ${SVGNS} width="440" height="20" viewBox="0 0 440 20" style="display:block" data-vk-sweep="1"><path d="M430 2 L20 18" stroke="${T.inkSoft}" stroke-width="2.5" stroke-dasharray="6 6" fill="none"/><polyline points="32,10 18,18 30,20" fill="none" stroke="${T.inkSoft}" stroke-width="2.5"/></svg>`, 'style="margin-left:34px;line-height:0"') : '');
    return cell(img(pic, lv === 1 ? 84 : 96) + `<div style="display:flex;flex-direction:column;gap:6px;flex:1 1 auto;min-width:0">${lineHtml}</div>`, 'gap:14px;padding:8px 12px;justify-content:flex-start', `data-vk-sentence="${i}" data-vk-words="${lines.join(' ').split(' ').length}"`);
  }).join('');
  const html = rowsZone(blocks, n, lv === 1 ? 140 : 196);
  const how = lv === 1 ? 'Lesen Sie jeden Satz langsam vor. Das Kind zeigt mit dem Finger auf jedes Wort, das Sie lesen, von links nach rechts. Danach fährt es den Pfeil unter dem Satz nach.'
    : lv === 2 ? 'Lesen Sie jeden Satz langsam vor. Das Kind zeigt mit, malt den Punkt am Anfang grün und den Punkt am Ende rot, fährt die Pfeile nach und den gestrichelten Weg zurück an den Anfang der nächsten Zeile.'
      : 'Lesen Sie jeden Satz langsam vor. Das Kind zeigt mit und malt unter jedes Wort einen Punkt, von links nach rechts, Zeile für Zeile. Grün ist der Anfang, Rot das Ende.';
  return { html, meta: { sents: sents.map((s) => s[0]) }, extraPages: [adultPage('Von links nach rechts', [{ label: 'So geht es', text: how }, { label: 'Lösungen', text: rowsText(sents.map(([a, b]) => `${a} ${b} (${(a + ' ' + b).split(' ').length} Wörter)`)), small: true }])] };
};

/* ================================================================ K-918 Ein gesagtes Wort, ein geschriebenes Wort (twin of K-669) */
MODES.wortpunkte = (lv, rng) => {
  const nA = 4, k = lv === 1 ? 2 : 3, pos = places(nA, k, rng);
  const words = rng.shuffle(B.WORDS_SHORT.slice()), lets = rng.shuffle(B.LETTERS.slice());
  const rowsA = [];
  for (let i = 0; i < nA; i++) {
    const opts = lets.splice(0, k - 1).map((l) => ({ t: l }));
    opts.splice(pos[i], 0, { t: words[i], right: true });
    rowsA.push(`<div class="vk-row" data-vk-row="${i}" data-vk-need="1" style="align-items:stretch">${num(i + 1)}${opts.map((o, j) => cell(`<span class="vk-sent" style="font-size:34px;line-height:38px" data-dk-box>${esc(o.t)}</span>`, 'flex:1 1 0;padding:4px', `data-vk-opt="${j}" data-vk-w="${esc(o.t)}"${o.right ? ' data-vk-right="1"' : ''}`)).join('')}</div>`);
  }
  const sents = rng.shuffle(B.DOTS[lv].slice()).slice(0, 3);
  const rowsB = sents.map(([s, pic], i) => cell(img(pic, 80) + `<div style="display:flex;gap:16px;flex-wrap:nowrap;align-items:flex-start">${s.split(' ').map((w) => `<span style="display:flex;flex-direction:column;align-items:center;gap:8px"><span class="vk-sent" data-dk-box>${esc(w)}</span><span class="vk-dot" data-dk-box data-vk-worddot="1"></span></span>`).join('')}</div>`, 'gap:14px;padding:6px 12px;justify-content:flex-start', `data-vk-sentence="${i}" data-vk-count="${s.split(' ').length}" data-vk-longw="${longWords(s)}"`)).join('');
  const html = `<div data-vk-zone="ab" style="display:grid;grid-template-columns:${W}px;grid-template-rows:repeat(${nA},minmax(62px,1fr));gap:8px;width:${W}px;flex:1 1 auto">${rowsA.join('')}</div>` + rowsZone(rowsB, 3, 96);
  const key = words.slice(0, nA).map((w, i) => `${i + 1}. ${w}`).concat(sents.map(([s]) => `„${s}“: ${s.split(' ').length} Punkte`));
  return { html, meta: { key }, extraPages: [adultPage('Ein gesagtes Wort, ein geschriebenes Wort', [{ label: 'So geht es', text: 'Oben: In jeder Reihe steht ein Wort und ' + (k === 2 ? 'ein Buchstabe' : 'zwei Buchstaben') + '. Ein Wort hat mehrere Buchstaben. Die Kinder kreisen das Wort ein. Unten: Lesen Sie jeden Satz langsam vor. Die Kinder tippen bei jedem Wort, das Sie sagen, auf ein geschriebenes Wort und malen den Punkt darunter aus. Zwischen den Wörtern ist eine Lücke.' + (lv >= 2 ? ' Ein langes Wort ist trotzdem nur ein Wort und bekommt nur einen Punkt.' : '') }, { label: 'Lösungen', text: key.join('\n'), small: true }])] };
};

/* ================================================================ K-919 Mein Lieblingsbuch, weil … (twin of K-674) */
MODES.buch = (lv, rng) => {
  const reasons = B.REASONS.map((p, i) => cell((p.pics ? `<div style="display:flex;gap:2px">${p.pics.map((q) => img(q, 58)).join('')}</div>` : img(p.pic, 70)) + small(p.w), 'flex:1 1 0;flex-direction:column;gap:4px;padding:6px', `data-vk-reason="${i}"`)).join('');
  const cover = `<div style="display:flex;flex-direction:column;gap:6px;flex:1 1 0">${label('Das Titelbild von meinem Lieblingsbuch')}<div class="vk-draw" data-dk-box data-vk-cover="1" style="flex:1 1 auto;width:100%"></div></div>`;
  const inside = lv >= 2 ? `<div style="display:flex;flex-direction:column;gap:6px;flex:1 1 0">${label('Das passiert im Buch')}<div class="vk-draw" data-dk-box data-vk-inside="1" style="flex:1 1 auto;width:100%"></div></div>` : '';
  const why = `<div data-vk-zone="why" style="display:flex;flex-direction:column;gap:6px;width:${W}px">${label('Ich mag es, weil es … ist / hat:')}<div style="display:flex;gap:10px;width:${W}px">${reasons}</div></div>`;
  const write = lv === 3 ? `<div data-vk-zone="write" style="display:flex;flex-direction:column;gap:2px;width:${W}px">${label('Das sagt das Kind (Erwachsene schreiben auf):')}${line(W, 34, 'data-vk-dictline="0"')}${line(W, 34, 'data-vk-dictline="1"')}</div>` : '';
  const html = `<div data-vk-zone="draw" style="display:flex;gap:14px;width:${W}px;flex:1 1 auto;min-height:${lv === 3 ? 280 : 380}px">${cover}${inside}</div>` + why + write;
  return { html, meta: { open: 1 }, extraPages: [adultPage('Mein Lieblingsbuch', [{ label: 'So geht es', text: 'Das Kind holt sein Lieblingsbuch (aus der Leseecke oder von zu Hause) und malt das Titelbild ab.' + (lv >= 2 ? ' Daneben malt es, was im Buch passiert.' : '') + ' Unten kreist es ein, warum es das Buch mag (es darf auch mehrere Bilder einkreisen). Dann erzählt es im Kreis: „Mein Lieblingsbuch ist …, weil …“.' + (lv === 3 ? ' Schreiben Sie den Satz des Kindes auf die Linien.' : '') }])] };
};

/* ================================================================ K-920 Das habe ich erlebt */
MODES.erlebt = (lv, rng) => {
  const names = lv === 1 ? [null] : lv === 2 ? ['Zuerst', 'Dann'] : ['Zuerst', 'Dann', 'Zum Schluss'];
  // review 2026-12-16: every copy offers a happy feeling (fröhlich) beside three others
  const feel = rng.shuffle([B.FEEL[0], ...rng.shuffle(B.FEEL.slice(1)).slice(0, 3)]);
  const boxes = names.map((nm, i) => `<div style="display:flex;flex-direction:column;gap:6px;flex:1 1 0;min-width:0">${nm ? label(nm) : ''}<div class="vk-draw" data-dk-box data-vk-draw="${i}" style="flex:1 1 auto;width:100%"></div></div>`).join('');
  const feelRow = `<div data-vk-zone="feel" style="display:flex;flex-direction:column;gap:6px;width:${W}px">${label('So habe ich mich gefühlt:')}<div style="display:flex;gap:10px;width:${W}px">${feel.map((p, i) => cell(img(p.pic, 70) + small(p.w), 'flex:1 1 0;flex-direction:column;gap:4px;padding:6px', `data-vk-feel="${i}"`)).join('')}</div></div>`;
  const write = lv === 3 ? `<div data-vk-zone="write" style="display:flex;flex-direction:column;gap:2px;width:${W}px">${label('Das erzählt das Kind (Erwachsene schreiben auf):')}${line(W, 34, 'data-vk-dictline="0"')}</div>` : '';
  const html = topicStrip(rng) + `<div data-vk-zone="draw" style="display:flex;gap:12px;width:${W}px;flex:1 1 auto;min-height:${lv === 3 ? 250 : 330}px">${boxes}</div>` + feelRow + write;
  return { html, meta: { open: 1 }, extraPages: [adultPage('Das habe ich erlebt', [{ label: 'So geht es', text: 'Das Kind denkt an etwas, das es selbst erlebt hat (oben sind Ideen; es darf auch etwas anderes sein). ' + (lv === 1 ? 'Es malt den wichtigsten Moment.' : lv === 2 ? 'Es malt, was zuerst passiert ist und was dann passiert ist.' : 'Es malt in drei Bildern, was zuerst, dann und zum Schluss passiert ist.') + ' Unten kreist es ein, wie es sich gefühlt hat. Dann erzählt es einem anderen Kind oder im Kreis davon: Wer war dabei? Wo war das? Was ist passiert?' + (lv === 3 ? ' Schreiben Sie einen Satz des Kindes auf die Linie.' : '') }])] };
};

/* ================================================================ the page check and the type */
function vkVerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="vk-"]');
  if (!R) return ['no vk-de-lit root'];
  const rect = (e) => e.getBoundingClientRect();
  R.querySelectorAll('img').forEach((im) => { if (rect(im).width < 50) f.push(`a picture ${Math.round(rect(im).width)} px wide`); });
  // every closed row has as many right answers as it needs, and each right one is a choice of that row
  R.querySelectorAll('[data-vk-row][data-vk-need]').forEach((r) => { const n = r.querySelectorAll('[data-vk-right]').length; if (n !== Number(r.dataset.vkNeed)) f.push(`row ${r.dataset.vkRow}: ${n} right answers for ${r.dataset.vkNeed}`); });
  // a picture never twice on a child's page (the row pictures, the dictionary pages excepted)
  const pics = [...R.querySelectorAll('[data-vk-opt] img, [data-vk-target] img, [data-vk-left] img, [data-vk-right-col] img, [data-vk-poempic] img, [data-vk-look] img')].filter((e) => !e.closest('[data-vk-letter]')).map((e) => e.getAttribute('data-vk-pic'));
  const dup = pics.find((p, i) => pics.indexOf(p) !== i); if (dup) f.push('a picture twice: ' + dup);
  // the adult's page: there, inside its page, in 11 pt or more
  const AP = document.querySelector('[data-lcs-extra-page] [data-vk-adultpage]');
  if (!AP) f.push('no page for the adults');
  else { AP.querySelectorAll('[data-vk-adult]').forEach((e) => { const px = parseFloat(getComputedStyle(e).fontSize); if (px < 14.6) f.push(`an adult text set in ${px} px (11 pt is 14.7 px)`); }); const pg = AP.closest('[data-lcs-extra-page]'), foot = pg.querySelector('.ws-foot'); if (foot && rect(AP).bottom > rect(foot).top - 2) f.push('the adult page runs into its footer'); }
  if (R.querySelector('[data-vk-adult]')) f.push('an adult text on the child\'s page');
  // the drawn writing stays inside its drawing
  R.querySelectorAll('[data-vk-writing]').forEach((t) => { const s = t.ownerSVGElement, a = rect(t), b = rect(s); if (a.left < b.left - 1 || a.right > b.right + 1) f.push('a writing leaves its drawing: ' + t.textContent); });
  return f;
}

/** makeVkDeLitType({ id, slug, mode, exerciseType, i18n }) */
function makeVkDeLitType({ id, slug, mode, exerciseType, i18n }) {
  if (!MODES[mode]) throw new Error('vk-de-lit: unknown mode ' + mode);
  return {
    id, slug, gradeBand: 'K', assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['de'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    vkMode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'de') throw new Error(`${id}: printed in German only (no ${locale} page; the type teaches a German Vorschule lesson)`);
      const level = Number(lv) || 2;
      const out = MODES[mode](level, ctx.rng, ctx);
      return {
        bodyHtml: `<style>${DK.CSS}${CSS}</style><div class="dk-root" data-ws-content data-dk="vk-${mode}" data-vk-level="${level}" style="gap:12px">${out.html}</div>`,
        meta: { mode, level, ...out.meta },
        ...(out.extraPages ? { extraPages: out.extraPages } : {}),
      };
    },
    levelSetWords(meta) { return Object.entries(meta).filter(([k]) => !['mode', 'level'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x)); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(vkVerifyInPage));
    },
  };
}

module.exports = { makeVkDeLitType, MODES, vkVerifyInPage, places, halves, wordCount, printedArt };
