/**
 * vk-de-lit2.js — Batch DE-LIT-A2 (Daily Teaching System G5b, 2026-12-16): the 31 German Vorschule Deutsch lessons
 * (frontend/content/units/lists/de-literacy-vorschule.json) that had only an English page get a German page each,
 * K-921 … K-951. German only (onlyLocales ['de']): each page teaches a lesson of a German Vorschule the way a Kita team
 * does it (Morgenkreis, Erzählhand, Gesprächsregeln, Mal-Diktat, Grimm tales, Puppenspiel, Bücherecke, Projekt). The
 * children do not read: the adult reads what stands on "Für die Erwachsenen" (the extra page after the child's page),
 * the child circles, colours, numbers, draws, tells.
 *
 * The kit (cells, rows, places, halves, take, the adults' page) is the kit of vk-de-lit.js (LIT-A), copied here so LIT-A
 * stays byte-identical; the picture-table (a row of pictures heading columns, one dot a row to colour) is new: it lets a
 * small closed set (body parts, voices, feelings, kinds of text) head the columns ONCE instead of standing in every row.
 * Every closed row carries data-vk-row / data-vk-need and its right choices data-vk-right (data-vk-order for numbering),
 * so the gate (qa/verify-de-lit-a2.js) reads the answers off the page.
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');
const DK = require('./dk-kinder.js');
const B = require('../../data/literacy/vk-de-lit2.js');
const ART = require('./vk-de-lit2-art.js');
const SV = require('./sv-b-art.js');
const A = require('./lit-de-2b-art.js');

const T = TOK.color;
const W = 675;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** the library picture, resolved when a page is built (never while the module loads) */
const src = (p) => { const i = p.indexOf('/'); return require('../../image-cache/resolve.js').fileUri(p.slice(0, i), p.slice(i + 1)); };
const MODES = {};

/* ================================================================ the kit (as vk-de-lit.js) */
const CSS = `
.vk-cell{box-sizing:border-box;display:flex;align-items:center;justify-content:center;background:${T.cream};border:2px solid #F0E4CB;border-radius:12px;position:relative;min-width:0;min-height:0}
.vk-white{background:#FFFFFF}
.vk-row{display:flex;align-items:stretch;gap:10px;min-height:0}
.vk-num{box-sizing:border-box;display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;border:2.5px solid ${T.teal};font-family:'Baloo 2',cursive;font-weight:700;font-size:20px;line-height:20px;color:${T.teal};flex-shrink:0;align-self:center;background:#FFFFFF}
.vk-label{display:block;font-family:'Baloo 2',cursive;font-weight:700;font-size:16px;line-height:19px;color:${T.teal};white-space:nowrap}
.vk-small{display:block;font-family:'Nunito',sans-serif;font-weight:700;font-size:13px;line-height:15px;color:${T.inkSoft};white-space:nowrap}
.vk-draw{box-sizing:border-box;display:block;background:#FFFFFF;border:2.5px dashed ${T.coral};border-radius:12px;position:relative;min-height:0}
.vk-box{box-sizing:border-box;display:block;width:40px;height:40px;border:2.5px solid ${T.ink};border-radius:6px;background:#FFFFFF;flex-shrink:0}
.vk2-dot{box-sizing:border-box;display:block;width:34px;height:34px;border:3px solid ${T.ink};border-radius:50%;background:#FFFFFF;flex-shrink:0}
.vk2-abc{display:block;font-family:'Baloo 2',cursive;font-weight:700;font-size:25px;line-height:28px;color:${T.ink};white-space:nowrap}
.vk2-wrap{display:block;font-family:'Nunito',sans-serif;font-weight:800;font-size:14px;line-height:17px;color:${T.ink};text-align:center;white-space:normal}
`;
const img = (p, px, attrs = '') => `<img class="ws-icon" src="${src(p)}" alt="" data-vk-pic="${esc(p)}" style="width:${px}px;height:${px}px;display:block;object-fit:contain;flex-shrink:0"${attrs ? ' ' + attrs : ''}>`;
const cell = (inner, style = '', attrs = '', cls = 'vk-cell vk-white') => `<div class="${cls}" data-dk-box${attrs ? ' ' + attrs : ''} style="${style}">${inner}</div>`;
const num = (k) => `<span class="vk-num" data-dk-box>${k}</span>`;
const label = (s, attrs = '') => `<span class="vk-label" data-dk-box${attrs ? ' ' + attrs : ''}>${esc(s)}</span>`;
const small = (s, style = '') => `<span class="vk-small" data-dk-box${style ? ` style="${style}"` : ''}>${esc(s)}</span>`;
const svgBox = (svg, attrs = '') => `<div data-dk-box${attrs ? ' ' + attrs : ''} style="line-height:0;flex-shrink:0">${svg}</div>`;
const line = (w, h = 34, attrs = '') => svgBox(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block"><line x1="2" y1="${h - 4}" x2="${w - 2}" y2="${h - 4}" stroke="${T.inkSoft}" stroke-width="1.6"/></svg>`, 'data-vk-line="1"' + (attrs ? ' ' + attrs : ''));
const rowsZone = (inner, n, minRow, gap = 10, attrs = '', w = W) => `<div data-vk-zone="rows"${attrs ? ' ' + attrs : ''} style="display:grid;grid-template-columns:${w}px;grid-template-rows:repeat(${n},minmax(${minRow}px,1fr));gap:${gap}px;width:${w}px;flex:1 1 auto;min-height:${n * minRow + (n - 1) * gap}px">${inner}</div>`;
const dot = '<span class="vk2-dot" data-dk-box></span>';
const box = '<span class="vk-box" data-dk-box data-vk-numbox="1"></span>';

function places(n, k, rng) {
  const off = Math.floor(rng.next() * k);
  const base = Array.from({ length: n }, (_, i) => (i + off) % k);
  const good = (a) => { for (let i = 2; i < a.length; i++) { if (a[i] === a[i - 1] && a[i] === a[i - 2]) return false; const d1 = a[i - 1] - a[i - 2], d2 = a[i] - a[i - 1]; if (k > 2 && d1 === d2 && Math.abs(d1) === 1) return false; } return true; };
  for (let t = 0; t < 500; t++) { const a = rng.shuffle(base.slice()); if (good(a)) return a; }
  throw new Error('vk-de-lit2: no balanced places for ' + n + ' x ' + k);
}
function mixed(n, nT, rng) {
  const base = Array.from({ length: n }, (_, i) => i < nT);
  for (let t = 0; t < 500; t++) { const a = rng.shuffle(base.slice()); let ok = true; for (let i = 2; i < n; i++) if (a[i] === a[i - 1] && a[i] === a[i - 2]) ok = false; if (ok) return a; }
  throw new Error('vk-de-lit2: no mixed answers');
}
function halves(n, rng) { return mixed(n, Math.floor(n / 2) + (n % 2 ? (rng.next() < 0.5 ? 1 : 0) : 0) + rng.pick([-1, 0, 0, 1]), rng); }
const keyOf = (x) => x.pic || x.id || x.w || x;
function take(pool, k, rng, used, test = () => true) {
  const out = [];
  for (const x of rng.shuffle(pool.slice())) { if (out.length === k) break; const key = keyOf(x); if (used.has(key) || !test(x, out)) continue; out.push(x); used.add(key); }
  if (out.length < k) throw new Error('vk-de-lit2: the bank is too small (' + out.length + ' of ' + k + ')');
  return out;
}
/** run a page plan again (same rng, it moves on) until it finds a page without a clash of pictures */
function tries(fn) {
  for (let t = 0; t < 300; t++) { try { return fn(); } catch (e) { if (!/bank is too small|no balanced|clash/.test(e.message)) throw e; } }
  throw new Error('vk-de-lit2: no page after 300 tries');
}
/** a permutation of 0..n-1 that is not the identity (the order to number is never the printed order) */
function notInOrder(n, rng) { for (;;) { const a = rng.shuffle(Array.from({ length: n }, (_, i) => i)); if (a.some((x, i) => x !== i)) return a; } }
const pw = (pair) => ({ w: pair[0], pic: pair[1] });

/** a choice cell */
const optCell = (inner, j, o, style) => cell(inner, style || 'flex:1 1 0;flex-direction:column;gap:6px;padding:4px', `data-vk-opt="${j}" data-vk-w="${esc(o.w || '')}"${o.right ? ' data-vk-right="1"' : ''}${o.order ? ` data-vk-order="${o.order}"` : ''}`);
/**
 * Rows to circle in. list: [{ opts: [{ pic | html(px), w, right?, order? }], lead?(lpx, rowH, leadW), need? }].
 * avail = the height the rows may take; the rows grow to fill the page.
 */
function rows(list, { k, avail = 690, under = null, leadW = 0, need = 1, picMax = 110, numPx = null }) {
  const n = list.length;
  const rowH = Math.floor((avail - (n - 1) * 10) / n);
  const optW = Math.floor((W - 46 - leadW - (leadW ? 10 : 0) - (k - 1) * 10) / k);
  const px = Math.max(56, Math.min(picMax, rowH - (under ? 58 : 14), optW - 16));
  const lpx = Math.max(56, Math.min(leadW - 12, rowH - 12, 112));
  const html = list.map((r, i) => {
    const opts = r.opts.map((o, j) => optCell((o.html ? o.html(numPx ? Math.min(numPx, px) : px) : img(o.pic, px)) + (under ? under(o, j) : ''), j, o)).join('');
    const lead = r.lead ? `<div style="width:${leadW}px;flex-shrink:0;display:flex">${r.lead(lpx, rowH, leadW)}</div>` : '';
    return `<div class="vk-row" data-vk-row="${i}" data-vk-need="${r.need || need}">${num(i + 1)}${lead}${opts}</div>`;
  }).join('');
  return rowsZone(html, n, Math.min(rowH, px + (under ? 58 : 14)));
}
/** a lead picture (data-vk-look: counted by the twice-on-a-page check) */
const leadPic = (p) => (lpx) => cell(img(p, lpx), 'flex:1 1 0;padding:4px', 'data-vk-look="1"');
/** a picture of the bank: a library picture, or "art:<name>" = a drawing of vk-de-lit2-art.js (data-vk2-drawn names it) */
const isArt = (p) => /^art:/.test(p);
const DRAWN_W = { winken: 'ein Kind winkt an der Tür', fluestern: 'Flüstern (Finger vor dem Mund)', briefpapier: 'ein Blatt mit Bild und ein Stift', briefkasten: 'der gelbe Briefkasten', standuhr: 'Standuhr', stuhlkreis: 'Kinder im Stuhlkreis, eins erzählt', 'jaeger-kopf': 'Jäger' };
const picHtml = (p, px) => (isArt(p) ? `<div data-vk2-drawn="${esc(p.slice(4))}" data-vk2-drawnw="${esc(DRAWN_W[p.slice(4)] || p.slice(4))}" style="line-height:0;flex-shrink:0">${ART.drawn(p.slice(4), px)}</div>` : img(p, px));
const leadAny = (p) => (lpx) => cell(picHtml(p, lpx), 'flex:1 1 0;padding:4px', isArt(p) ? '' : 'data-vk-look="1"');
/** a library picture with a drawing laid over it (the picture keeps its own box; the drawing never leaves it) */
const overlay = (inner, px, over, pos) => `<div data-vk2-overlay="1" style="position:relative;width:${px}px;height:${px}px;flex-shrink:0;line-height:0">${inner}<div style="position:absolute;${pos};line-height:0">${over}</div></div>`;
/** müde: the tired face with the sleep letters; Fabel: the owl with a speech bubble; the ice cream dropped on the ground */
const feelPic = (f, px) => { if (!f.zzz) return img(f.pic, px); const q = Math.max(px, 64); return overlay(img(f.pic, Math.round(q * 0.8), 'data-vk2-zzz="1"').replace('display:block', 'display:block;position:absolute;left:0;bottom:0'), q, ART.zzzMark(q), 'right:0;top:0'); };
const genrePic = (g, px) => (g.bubble ? overlay(img(g.pic, Math.round(px * 0.8)).replace('display:block', 'display:block;position:absolute;left:0;bottom:0'), px, ART.talkBubble(Math.round(px * 0.46)), 'right:0;top:0') : img(g.pic, px));
const droppedPic = (p, px) => { const q = Math.max(50, Math.round(px * 0.62)); return overlay(ART.dropGround(px), px, img(p, q, 'data-vk2-dropped="1"').replace('display:block', 'display:block;transform:rotate(168deg)'), `left:${Math.round((px - q) / 2)}px;top:${Math.max(0, Math.round(px * 0.84 - q))}px`); };
/**
 * The picture-table: cols head the columns once ({ id, w, html(px) }); each row has one dot under every column; right =
 * the column index (or indexes) of the dot to colour. lead(lpx, rowH, leadW) in front of a row (a picture, a scene).
 */
function table(cols, list, { leadW = 0, avail = 690, headH = 104, colPx = 62, attrs = '', w = W }) {
  const n = list.length;
  const head = `<div class="vk-row" data-vk2-head="1" style="height:${headH}px;flex-shrink:0"><span style="width:36px;flex-shrink:0"></span>${leadW ? `<span style="width:${leadW}px;flex-shrink:0"></span>` : ''}${cols.map((c) => cell(c.html(colPx) + (c.w ? label(c.w) : ''), `flex:1 1 0;flex-direction:column;gap:3px;padding:4px;background:${T.tealSoft};border-color:${T.tealSoft}`, `data-vk2-col="${esc(c.id)}"`, 'vk-cell')).join('')}</div>`;
  const rowH = Math.floor((avail - headH - 10 - (n - 1) * 10) / n);
  const lpx = Math.max(56, Math.min(leadW - 12, rowH - 10, 104));
  const body = list.map((r, i) => {
    const right = [].concat(r.right);
    const lead = leadW ? `<div style="width:${leadW}px;flex-shrink:0;display:flex">${r.lead(lpx, rowH, leadW)}</div>` : '';
    return `<div class="vk-row" data-vk-row="${i}" data-vk-need="${right.length}"${r.w ? ` data-vk-w="${esc(r.w)}"` : ''}>${num(i + 1)}${lead}${cols.map((c, j) => optCell(dot, j, { w: c.id, right: right.includes(j) }, 'flex:1 1 0;padding:4px')).join('')}</div>`;
  }).join('');
  return `<div data-vk2-table="1"${attrs ? ' ' + attrs : ''} style="display:flex;flex-direction:column;gap:10px;width:${w}px;flex:1 1 auto;min-height:0">${head}${rowsZone(body, n, Math.min(rowH, Math.max(lpx + 10, 52)), 10, '', w)}</div>`;
}
/** a dashed box to draw in; flex grows it; label = a small word for the adult in its corner */
const draw = (lab, minH, w = W, extra = '') => `<div class="vk-draw" data-dk-box data-vk2-draw="1" style="width:${w}px;${w === W ? 'flex:1 1 auto;' : 'flex:1 1 0;'}min-height:${minH}px;${extra}">${lab ? small(lab, 'position:absolute;left:10px;top:6px') : ''}</div>`;
const drawRow = (labs, minH) => `<div class="vk-row" style="width:${W}px;flex:1 1 auto;min-height:${minH}px">${labs.map((l) => draw(l, minH, 100)).join('')}</div>`;
/** thumbs up / down as the two choices of a row */
const thumbs = (yes) => [{ w: 'hoch', right: yes, html: (px) => A.thumb('hoch', Math.min(px, 84)) }, { w: 'runter', right: !yes, html: (px) => A.thumb('runter', Math.min(px, 84)) }];
const numOpts = (k, right) => Array.from({ length: k }, (_, j) => ({ w: String(j + 1), right: j === right, html: (px) => ART.numSign(j + 1, Math.min(px, 64)) }));

/** the adult's page */
function adultPage(title, parts) {
  const body = parts.map((x) => (x.label ? `<div style="font-family:'Baloo 2',cursive;font-weight:700;font-size:17px;line-height:22px;color:${T.teal}" data-vk-adultlabel="1">${esc(x.label)}</div>` : '') +
    `<div data-vk-adult="1"${x.readAloud ? ' data-vk-readaloud="1"' : ''} style="font-family:'Nunito',sans-serif;font-weight:${x.readAloud ? 600 : 700};font-size:${x.small ? 15 : 16}px;line-height:${x.small ? 21 : 24}px;color:${x.readAloud ? T.ink : '#5E574D'};white-space:pre-line">${esc(x.text)}</div>`).join('');
  return { title: 'Für die Erwachsenen: ' + title, bodyHtml: `<div data-vk-adultpage="1" style="display:flex;flex-direction:column;gap:9px;width:${W}px;padding-top:6px">${body}</div>` };
}
const rowsText = (lines) => lines.map((s, i) => `${i + 1}. ${s}`).join('\n');
const page = (title, html, meta, parts) => ({ html, meta, extraPages: [adultPage(title, parts)] });

/* ================================================================ K-921 Mein Name */
MODES.name = (lv) => {
  const strip = `<div data-vk2-abc="1" style="display:grid;grid-template-columns:repeat(10,61px);gap:6px;width:${W}px;flex-shrink:0">${B.ABC.map((L) => `<div class="vk-cell vk-white" data-dk-box data-vk2-letter="${L}" style="height:50px"><span class="vk2-abc" data-dk-box>${L}${L.toLowerCase()}</span></div>`).join('')}</div>`;
  const card = cell(label('Mein Name') + line(W - 60, 66), `width:${W}px;height:124px;flex-direction:column;align-items:flex-start;gap:4px;padding:10px 20px;flex-shrink:0;background:#FFF6DA`, 'data-vk2-namecard="1"', 'vk-cell');
  const boxes = `<div style="display:flex;flex-direction:column;gap:6px;flex-shrink:0" data-vk2-nameboxes="1">${small('Mein Name: ein Buchstabe in jedes Kästchen')}<div style="display:flex;gap:6px">${Array.from({ length: 12 }, () => '<span class="vk-box" data-dk-box style="width:46px;height:50px"></span>').join('')}</div></div>`;
  const bottom = drawRow(['Das fängt so an wie mein Name', 'Kinder mit meinem ersten Buchstaben'], 160);
  const html = card + strip + (lv >= 2 ? boxes : '') + (lv === 3 ? bottom : draw('Das bin ich', 200));
  const how = ['Schreiben Sie den Vornamen des Kindes groß und deutlich auf das Namensschild: den ersten Buchstaben groß, die anderen klein (Mila).' + (lv < 3 ? ' Unten malt sich das Kind selbst.' : ''),
    'Dann sucht das Kind den ersten Buchstaben seines Namens in der Buchstabenreihe und malt ihn an. Sprechen Sie mit: „Mila fängt mit M an: Mmm wie Mila.“ In der Reihe stehen der große und der kleine Buchstabe nebeneinander.']
    .concat(lv >= 2 ? ['Danach sucht das Kind auch die anderen Buchstaben seines Namens und malt sie an (ein Buchstabe, der zweimal vorkommt, wird einmal angemalt). Zum Schluss schreibt es seinen Namen ab: ein Buchstabe in jedes Kästchen, von links nach rechts. Leere Kästchen bleiben leer.'] : [])
    .concat(lv === 3 ? ['Unten links malt das Kind etwas, das so anfängt wie sein Name (Mila: Maus, Mond). Unten rechts schreiben Sie die Namen von Kindern aus der Gruppe auf, die mit demselben Buchstaben anfangen; das Kind sucht sie mit Ihnen auf den Namensschildern im Gruppenraum.'] : []);
  return page('Mein Name', html, { open: 1 }, [{ label: 'So geht es', text: how.join('\n\n') }, { label: 'Gut zu wissen', text: 'Bei manchen Namen klingt der erste Buchstabe anders, als er heißt (Charlotte, Philipp, Yusuf). Sagen Sie dann beides: „Charlotte fängt mit C an, man hört Sch.“ Ä, Ö und Ü stehen am Ende der Reihe; ß kommt am Wortanfang nicht vor.', small: true }]);
};

/* ================================================================ K-922 Hallo, ich heiße … */
MODES.gruss = (lv, rng) => {
  const used = new Set();
  const say = [], key = [];
  let html;
  if (lv === 3) {
    const n = 4, pos = places(n, 3, rng), list = take(B.GREET, n, rng, used);
    const L = list.map((g, i) => {
      const s3 = rng.shuffle(g.wrong.slice()); s3.splice(pos[i], 0, g.right);
      say.push(`${g.sit} Was sagst du dann? Eins: „${s3[0]}“ Zwei: „${s3[1]}“ Drei: „${s3[2]}“`);
      key.push(`${pos[i] + 1}: „${g.right}“`);
      return { lead: g.art ? leadAny('art:' + g.art) : leadPic(g.pic), opts: numOpts(3, pos[i]) };
    });
    html = rows(L, { k: 3, leadW: 120, avail: 430, picMax: 100, numPx: 64 }) + `<div class="vk-row" style="width:${W}px;flex:1 1 auto;min-height:220px">${draw('Das bin ich', 220, 100)}${draw('Das Kind, das ich gefragt habe', 220, 100)}</div>`;
  } else {
    const n = lv === 1 ? 4 : 6, truth = halves(n, rng), list = take(B.GREET, n, rng, used);
    const L = list.map((g, i) => {
      const s = truth[i] ? g.right : rng.pick(g.wrong);
      say.push(`${g.sit} Du sagst: „${s}“ Passt das?`);
      key.push(truth[i] ? 'Daumen hoch' : `Daumen runter (das passt: „${g.right}“)`);
      return { lead: g.art ? leadAny('art:' + g.art) : leadPic(g.pic), opts: thumbs(truth[i]) };
    });
    html = rows(L, { k: 2, leadW: 120, avail: lv === 1 ? 450 : 690, picMax: 96 });
    if (lv === 1) html += `<div class="vk-row" style="width:${W}px;flex:1 1 auto;min-height:200px">${draw('Das bin ich', 200, 100)}${cell(label('Ich heiße …') + line(260, 60), 'width:300px;flex-direction:column;gap:8px;padding:10px;flex-shrink:0;background:#FFF6DA', 'data-vk2-namecard="1"', 'vk-cell')}</div>`;
  }
  const how = lv === 3
    ? 'Lesen Sie in jeder Reihe vor, was passiert, und dann die drei Sätze mit ihrer Nummer. Das Kind kreist die Nummer des Satzes ein, der passt. Danach spielen zwei Kinder die Szene mit diesem Satz vor. Unten malt sich das Kind selbst und daneben ein Kind, das es gefragt hat: „Hallo, ich heiße … Wie heißt du?“ Schreiben Sie die Namen dazu.'
    : 'Lesen Sie in jeder Reihe vor, was passiert, und den Satz, den das Kind sagt. Passt der Satz, malt das Kind den Daumen hoch an. Passt er nicht, malt es den Daumen runter an und sagt, was besser passt.' + (lv === 1 ? ' Unten malt sich das Kind selbst; Sie schreiben seinen Namen auf die Linie. Das Kind sagt dazu: „Hallo, ich heiße …“' : '');
  return page('Begrüßen, fragen, erzählen', html, { key }, [{ label: 'So geht es', text: how }, { label: 'Zum Vorlesen, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }]);
};

/* ================================================================ K-923 Gesprächsregeln im Morgenkreis */
const ruleLead = (kind, v) => (lpx, rowH, leadW) => cell(ART.ruleScene(kind, leadW - 12, rowH - 10, v), 'flex:1 1 0;padding:3px', `data-vk2-sceneLead="${kind}"`);
MODES.regeln = (lv, rng) => {
  const key = [], say = [];
  const rulesText = B.RULES.map((r) => `${r.id === 'ohr' ? 'Ohr' : r.id === 'hand' ? 'Hand' : 'Auge'}: ${r.rule}`).join('\n');
  // level 1: four rows; level 2: six cards (every scene once: three where the rules are kept, three where not); level 3:
  // four cards and a drawing. Cards stand two by two, so their scenes keep the size of the level-1 rows.
  const n = lv === 1 ? 4 : lv === 2 ? 6 : 4, truth = lv === 1 ? halves(n, rng) : mixed(n, n / 2, rng);
  const keep = rng.shuffle(B.SCENES.filter((x) => x.keep).map((x) => x.id)), brk = rng.shuffle(B.SCENES.filter((x) => !x.keep).map((x) => x.id));
  const ruleW = { ohr: 'Ohr (zuhören)', hand: 'Hand (melden und warten)', auge: 'Auge (anschauen)' };
  let ki = 0, bi = 0;
  const picked = truth.map((t, i) => {
    const kind = t ? keep[ki++] : brk[bi++];
    if (!kind) throw new Error('vk-de-lit2: a talk scene would come twice');
    const s = B.SCENES.find((x) => x.id === kind);
    key.push(`${t ? 'Daumen hoch' : 'Daumen runter'}: ${s.say}` + (lv === 3 && !t ? ` Vergessen: ${ruleW[s.rule]}${s.also ? `; auch richtig: ${ruleW[s.also]}` : ''}.` : ''));
    return { t, kind, v: Math.floor(rng.next() * 9) + i * 2 };
  });
  let html;
  if (lv === 1) html = rows(picked.map((p) => ({ lead: ruleLead(p.kind, p.v), opts: thumbs(p.t) })), { k: 2, leadW: 330, avail: 690, picMax: 92 });
  else {
    const R = n / 2, gap = 12, avail = lv === 3 ? 488 : 690, cardH = Math.floor((avail - (R - 1) * gap) / R), th = 58, sh = cardH - th - 6 - 8, sw = Math.floor((W - gap) / 2) - 10;
    const cards = picked.map((p, i) => `<div class="vk-row" data-vk-row="${i}" data-vk-need="1" style="flex-direction:column;gap:6px;min-height:0">${cell(ART.ruleScene(p.kind, sw, sh, p.v), `height:${sh + 8}px;flex-shrink:0;padding:3px`, `data-vk2-sceneLead="${p.kind}"`)}<div style="display:flex;gap:8px;height:${th}px;flex-shrink:0;align-items:stretch">${num(i + 1)}${thumbs(p.t).map((o, j) => optCell(o.html(th - 10), j, o, 'flex:1 1 0;padding:3px')).join('')}</div></div>`).join('');
    html = `<div data-vk-zone="rows" data-vk2-cards="1" style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:${cardH}px;gap:${gap}px;width:${W}px;flex-shrink:0">${cards}</div>` + (lv === 3 ? draw('So halte ich mich an unsere Regeln', 190) : '');
  }
  const how = 'Besprechen Sie zuerst unsere Gesprächsregeln (unten). Dann schauen die Kinder jedes Bild an: Meist erzählt das Kind links. Was macht das Kind rechts? Hält es sich an unsere Regeln, malt das Kind den Daumen hoch an; sonst den Daumen runter.' +
    (lv === 3 ? ' Bei jedem Daumen runter fragen Sie: „Welche Regel hat das Kind vergessen? Was müsste es anders machen?“ Unten malt sich das Kind selbst im Morgenkreis, wie es sich an eine Regel hält, und erzählt dazu.' : ' Fragen Sie nach: „Was müsste das Kind anders machen?“');
  return page('Unsere Gesprächsregeln', html, { key }, [{ label: 'So geht es', text: how }, { label: 'Unsere Regeln', text: rulesText, readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }]);
};

/* ================================================================ K-924 Zuhören mit Augen, Ohren und Körper */
MODES.koerper = (lv, rng) => {
  const ids = lv === 1 ? ['auge', 'ohr', 'mund'] : lv === 2 ? ['auge', 'ohr', 'mund', 'hand'] : ['auge', 'ohr', 'mund', 'hand', 'fuss'];
  const cols = ids.map((id) => { const b = B.BODY.find((x) => x.id === id); return { id, w: b.w, html: (px) => img(b.pic, px) }; });
  const n = lv === 1 ? 4 : lv === 2 ? 5 : 6, cats = places(n, cols.length, rng);
  const left = {}; ids.forEach((id) => { const b = B.BODY.find((x) => x.id === id); left[id] = rng.shuffle((lv === 3 ? b.hard : b.easy).slice()); });
  const say = [], key = [];
  const L = cats.map((c) => { const id = ids[c]; say.push(left[id].shift()); key.push(cols[c].w); return { right: c, w: id }; });
  const html = table(cols, L, { avail: 690, headH: 112, colPx: lv === 3 ? 60 : 68 });
  return page('Zuhören mit dem ganzen Körper', html, { key }, [{ label: 'So geht es', text: 'Lesen Sie jeden Satz vor. Das Kind überlegt: Welcher Teil meines Körpers hilft mir beim Zuhören? Es malt in der Reihe den Punkt unter diesem Bild an. Machen Sie es zusammen vor: Die Augen schauen, die Ohren hören, der Mund ist still, die Hände und die Füße sind ruhig.' }, { label: 'Zum Vorlesen, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }]);
};

/* ================================================================ K-925 Ein Buch von vorn bis hinten */
const bookOpt = (id, right) => ({ w: id, right, html: (px) => ART.bookView(id, Math.round(px * 1.15), px) });
MODES.buchteile = (lv, rng) => {
  const say = [], key = [];
  const views = B.BOOKPARTS.map((b) => b.id);
  const qRows = (n, k, hard) => {
    const asked = rng.shuffle(B.BOOKPARTS.slice()).slice(0, n), pos = places(n, k, rng);
    return asked.map((b, i) => {
      const others = rng.shuffle(views.filter((v) => v !== b.id)).slice(0, k - 1);
      others.splice(pos[i], 0, b.id);
      say.push(hard ? b.ask2 : b.ask); key.push(b.w);
      return { opts: others.map((v) => bookOpt(v, v === b.id)) };
    });
  };
  if (lv === 3) {
    const top = rows(qRows(2, 4, true), { k: 4, avail: 230, picMax: 96 });
    const seq = ['vorn', 'seiten', 'hinten'], shown = notInOrder(3, rng);
    const orderRow = `<div data-vk-zone="order" style="display:flex;width:${W}px;flex-shrink:0"><div class="vk-row" data-vk-row="2" data-vk-need="3" style="width:${W}px;height:178px">${num(3)}${shown.map((ix, j) => optCell(ART.bookView(seq[ix], 130, 112) + box, j, { w: seq[ix], right: true, order: ix + 1 })).join('')}</div></div>`;
    key.push('1 Titelbild (vorn), 2 Seiten (aufgeschlagen), 3 Rückseite');
    const cover = `<div class="vk-row" style="width:${W}px;flex:1 1 auto;min-height:240px"><div class="vk-cell" data-dk-box data-vk2-mycover="1" style="width:300px;flex-shrink:0;flex-direction:column;align-items:stretch;gap:6px;padding:10px 12px 10px 22px;background:#E6F3F1;border:3px solid ${T.teal};border-radius:6px 12px 12px 6px">${small('Titel')}${line(250, 34)}<div class="vk-draw" data-dk-box style="flex:1 1 auto;min-height:60px"></div><div style="display:flex;align-items:center;gap:6px">${img('classroom/pencil', 56)}${line(196, 34)}</div><div style="display:flex;align-items:center;gap:6px">${img('around the house/brush', 56)}${line(196, 34)}</div></div>${draw('Mein Lieblingsbild aus dem Buch', 240, 100)}</div>`;
    const html = top + orderRow + cover;
    return page('Ein Buch von vorn bis hinten', html, { key }, [{ label: 'So geht es', text: 'Halten Sie dabei ein echtes Bilderbuch in der Hand und zeigen Sie mit. Oben: Lesen Sie die Frage vor; das Kind kreist das passende Bild ein. In der dritten Reihe nummeriert das Kind: Was schaust du zuerst an, was dann, was zum Schluss? Unten gestaltet das Kind sein eigenes Titelbild. Sie schreiben den Titel auf die obere Linie. Neben den Stift (er schreibt die Wörter) schreiben Sie, wer die Geschichte erzählt; neben den Pinsel (er malt die Bilder), wer sie gemalt hat. Das Kind darf beides selbst sein.' }, { label: 'Die Fragen', text: rowsText(say.concat(['In welcher Reihenfolge schaust du ein Buch an? Male 1, 2 und 3 in die Kästchen.'])), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }]);
  }
  const L = qRows(4, lv === 1 ? 2 : 4, lv === 2);
  const html = rows(L, { k: lv === 1 ? 2 : 4, avail: 690, picMax: lv === 1 ? 130 : 110 });
  return page('Ein Buch von vorn bis hinten', html, { key }, [{ label: 'So geht es', text: 'Halten Sie dabei ein echtes Bilderbuch in der Hand und zeigen Sie die Teile vorher: das Titelbild vorn, die Rückseite, den Buchrücken, die aufgeschlagenen Seiten. Lesen Sie dann in jeder Reihe die Frage vor. Das Kind kreist das passende Bild ein und zeigt es am echten Buch.' }, { label: 'Die Fragen, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }]);
};

/* ================================================================ K-926 Ein neues Wort aus dem Bilderbuch */
MODES.neuwort = (lv, rng) => tries(() => {
  const n = lv === 1 ? 4 : lv === 2 ? 5 : 4, k = lv === 1 ? 2 : 3, pos = places(n, k, rng), used = new Set();
  const asked = take(B.NEWWORD, n, rng, used);
  const say = [], key = [];
  const L = asked.map((x, i) => {
    const groups = new Set([x.g]);
    const others = take(B.NEWWORD, k - 1, rng, used, (o, out) => !groups.has(o.g) && !out.some((q) => q.g === o.g));
    const opts = others.map((o) => ({ pic: o.pic, w: o.w }));
    opts.splice(pos[i], 0, { pic: x.pic, w: x.w, right: true });
    say.push(x.s); key.push(x.w);
    return { opts };
  });
  const html = rows(L, { k, avail: lv === 3 ? 470 : 690, picMax: lv === 1 ? 120 : 110 }) + (lv === 3 ? draw('Mein neues Wort', 200) : '');
  return page('Ein neues Wort', html, { key }, [{ label: 'So geht es', text: 'Lesen Sie in jeder Reihe den Satz aus dem Bilderbuch vor und betonen Sie das neue Wort. Fragen Sie: „Was kann das sein? Was hilft uns im Satz?“ Das Kind kreist das passende Bild ein. Sprechen Sie das Wort dann zusammen, klatschen Sie die Silben und lassen Sie das Kind einen eigenen Satz damit sagen.' + (lv === 3 ? ' Unten malt das Kind ein Wort, das es neu gelernt hat (auch aus einem anderen Buch), und erzählt in einem Satz, was es bedeutet.' : '') }, { label: 'Zum Vorlesen, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }]);
});

/* ================================================================ K-927 Die Erzählhand */
const HAND_SIGN = { person: SV.personSign, haus: A.houseSign, sonnemond: SV.sunMoonSign, ausruf: A.bangSign, herz: A.heartSign };
function erzaehlHand(w, h, open) {
  const H = SV.storyHand(w, h, open);
  let signs = '';
  H.fingers.forEach((f, i) => {
    if (!open[i]) return;
    const s = f.w * 0.92, cy0 = f.tipY + f.w * 0.62, a = (f.rot * Math.PI) / 180;
    const dx = 0, dy = cy0 - f.baseY;
    const cx = f.cx + dx * Math.cos(a) - dy * Math.sin(a), cy = f.baseY + dx * Math.sin(a) + dy * Math.cos(a);
    signs += `<g transform="translate(${(cx - s / 2).toFixed(1)} ${(cy - s / 2).toFixed(1)})" data-vk2-handsign="${B.HAND[i].id}">${HAND_SIGN[B.HAND[i].sym](s)}</g>`;
  });
  return H.svg.replace(/<\/svg>$/, signs + '</svg>');
}
MODES.erzaehlhand = (lv, rng) => {
  const open = lv === 1 ? [true, true, false, true, false] : [true, true, true, true, true];
  const ideas = take(B.TELL, 4, rng, new Set());
  const strip = `<div class="vk-row" data-vk2-ideas="1" style="width:${W}px;height:104px;flex-shrink:0">${ideas.map((x) => cell(img(x.pic, 86), 'flex:1 1 0;padding:4px', `data-vk-look="1" data-vk-w="${esc(x.w)}"`)).join('')}</div>`;
  const hand = svgBox(erzaehlHand(300, 300, open), 'data-vk2-hand="1"');
  const mid = `<div class="vk-row" style="width:${W}px;flex:1 1 auto;min-height:300px">${cell(hand, 'width:320px;flex-shrink:0;padding:6px', '', 'vk-cell')}${draw('Das habe ich erlebt', 300, 100)}</div>`;
  const lines = lv === 3 ? `<div data-vk2-lines="1" style="display:flex;flex-direction:column;gap:4px;flex-shrink:0">${small('Das hat das Kind erzählt (ein Erwachsener schreibt):')}${line(W, 36)}${line(W, 36)}</div>` : '';
  const html = strip + mid + lines;
  const qs = B.HAND.filter((_, i) => open[i]).map((x) => x.q);
  return page('Die Erzählhand', html, { open: 1 }, [{ label: 'So geht es', text: 'Oben sind Ideen, wovon das Kind erzählen kann; es darf auch etwas ganz anderes sein. Das Kind malt rechts, was es erlebt hat. Dann erzählt es mit der Erzählhand: Für jede Frage tippt es auf einen Finger. ' + (lv === 1 ? 'Heute sind drei Finger dran (die grauen Finger bleiben noch weg): Wer? Wo? Was ist passiert?' : 'Alle fünf Finger sind dran: Wer? Wo? Wann? Was ist passiert? Wie hat es dir gefallen?') + (lv === 3 ? ' Schreiben Sie zwei Sätze des Kindes auf die Linien und lesen Sie sie ihm vor.' : '') }, { label: 'Die Fragen der Erzählhand', text: qs.join('\n'), readAloud: true }, { label: 'Die Zeichen', text: 'Daumen: Person (Wer?) · Zeigefinger: Haus (Wo?) · Mittelfinger: Sonne und Mond (Wann?) · Ringfinger: Ausrufezeichen (Was ist passiert?) · kleiner Finger: Herz (Wie hat es dir gefallen?)', small: true }]);
};

/* ================================================================ K-928 Ich zeige und erzähle: Rätsel */
MODES.raetsel = (lv, rng) => tries(() => {
  const n = lv === 3 ? 3 : 4, k = lv === 1 ? 2 : lv === 2 ? 3 : 4, pos = places(n, k, rng), used = new Set();
  const asked = take(B.RIDDLE, n, rng, used);
  const say = [], key = [];
  const L = asked.map((r, i) => {
    const near = take(r.near.map(pw), k - 1, rng, used);
    const opts = near.map((o) => ({ pic: o.pic, w: o.w }));
    opts.splice(pos[i], 0, { pic: r.pic, w: r.w, right: true });
    say.push(r.clues.join(' ') + ' Was ist das?'); key.push(r.w);
    return { opts };
  });
  const html = rows(L, { k, avail: lv === 3 ? 450 : 690, picMax: 110 }) + (lv === 3 ? draw('Mein Ding zum Zeigen und Erzählen', 220) : '');
  return page('Ich zeige und erzähle: Rätsel', html, { key }, [{ label: 'So geht es', text: 'Lesen Sie die Hinweise einer Reihe langsam nacheinander vor und machen Sie nach jedem Hinweis eine kleine Pause. Die Kinder schauen nach jedem Hinweis: Welche Bilder passen noch? Erst nach dem letzten Hinweis passt nur noch ein Bild; das kreisen sie ein.' + (lv === 3 ? ' Unten malt das Kind ein Ding, das es mitbringen und zeigen möchte. Dann erzählt es wie im Rätsel: Wie sieht es aus? Was kann man damit machen? Die anderen raten.' : '') }, { label: 'Die Rätsel, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }]);
});

/* ================================================================ K-929 Fragen, antworten, nachfragen */
MODES.nachfragen = (lv, rng) => {
  const n = lv === 1 ? 4 : lv === 2 ? 5 : 4, k = lv === 1 ? 2 : 3, pos = places(n, k, rng);
  const asked = take(B.TALK, n, rng, new Set());
  const say = [], key = [];
  const L = asked.map((t, i) => {
    const qs = rng.shuffle(t.off.slice()).slice(0, k - 1); qs.splice(pos[i], 0, t.fit);
    say.push(`Das Kind sagt: „${t.says}“ Welche Frage passt? ` + qs.map((q, j) => `${['Eins', 'Zwei', 'Drei'][j]}: „${q}“`).join(' '));
    key.push(`${pos[i] + 1}: „${t.fit}“`);
    return { lead: leadPic(t.pic), opts: numOpts(k, pos[i]) };
  });
  const html = rows(L, { k, leadW: 120, avail: lv === 3 ? 460 : 690, picMax: 100, numPx: 64 }) + (lv === 3 ? draw('Davon erzähle ich. Mein Partnerkind fragt nach.', 210) : '');
  return page('Fragen, antworten, nachfragen', html, { key }, [{ label: 'So geht es', text: 'Lesen Sie in jeder Reihe vor, was das Kind erzählt, und dann die Fragen mit ihrer Nummer. Das Kind kreist die Nummer der Frage ein, die zum Erzählten passt: Sie bleibt beim Thema und will mehr darüber wissen. Die anderen Fragen wechseln das Thema. Spielen Sie das Gespräch danach zu zweit weiter: Das erste Kind antwortet, das zweite fragt noch einmal nach.' + (lv === 3 ? ' Unten malt das Kind, wovon es erzählen will. Ein Partnerkind stellt zwei passende Fragen dazu.' : '') }, { label: 'Zum Vorlesen, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }]);
};

/* ================================================================ K-930 Leise Stimme, laute Stimme */
const VOICE_W = { 1: 'Flüsterstimme', 2: 'Zimmerstimme', 3: 'Draußenstimme' };
MODES.stimme = (lv, rng) => {
  const vs = lv === 1 ? [1, 3] : [1, 2, 3];
  const cols = vs.map((v) => ({ id: String(v), w: VOICE_W[v], html: (px) => ART.voiceSign(v, px) }));
  const n = lv === 2 ? 6 : 4, cats = places(n, vs.length, rng), used = new Set();
  const say = [], key = [];
  const L = cats.map((c) => { const [x] = take(B.VOICE, 1, rng, used, (o) => o.v === vs[c]); say.push(x.sit); key.push(VOICE_W[x.v]); return { lead: leadPic(x.pic), right: c, w: x.pic }; });
  const html = table(cols, L, { leadW: 120, avail: lv === 3 ? 470 : 690, headH: 108, colPx: 62 }) + (lv === 3 ? draw('Hier flüstere ich', 190) : '');
  return page('Leise Stimme, laute Stimme', html, { key }, [{ label: 'So geht es', text: 'Probieren Sie die Stimmen zuerst gemeinsam aus: die Flüsterstimme (ganz leise, „pst“), die Zimmerstimme (so, wie wir im Gruppenraum sprechen) und die Draußenstimme (laut, zum Rufen auf dem Spielplatz). Lesen Sie dann in jeder Reihe vor, was passiert. Das Kind malt den Punkt unter der Stimme an, die passt, und sagt einen Satz in dieser Stimme.' + (lv === 3 ? ' Unten malt das Kind einen Ort, an dem es flüstert.' : '') }, { label: 'Zum Vorlesen, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }]);
};

/* ================================================================ K-931 Ich fühle mich …, weil … */
MODES.gefuehl = (lv, rng) => {
  const ids = lv === 1 ? ['froehlich', 'traurig'] : lv === 2 ? ['froehlich', 'wuetend', 'aengstlich'] : ['froehlich', 'traurig', 'aengstlich', 'muede'];
  const cols = ids.map((id) => ({ id, w: B.FEEL[id].w, html: (px) => feelPic(B.FEEL[id], px) }));
  const n = lv === 1 ? 4 : 5, cats = places(n, ids.length, rng), used = new Set();
  const say = [], key = [];
  const L = cats.map((c) => {
    const [x] = take(B.WEIL, 1, rng, used, (o) => o.f === ids[c] && ids.every((id) => id === o.f || o.non.includes(id)));
    say.push(`„Ich fühle mich …, ${x.weil}.“`); key.push(`Ich fühle mich ${B.FEEL[x.f].w}, ${x.weil}.`);
    return { lead: x.dropped ? (lpx) => cell(droppedPic(x.pic, lpx), 'flex:1 1 0;padding:4px', 'data-vk-look="1"') : leadPic(x.pic), right: c, w: x.id };
  });
  const html = table(cols, L, { leadW: 120, avail: lv === 3 ? 470 : 690, headH: 110, colPx: 64 }) + (lv === 3 ? `<div class="vk-row" style="width:${W}px;flex:1 1 auto;min-height:190px">${draw('So fühle ich mich heute', 190, 100)}<div style="width:330px;flex-shrink:0;display:flex;flex-direction:column;justify-content:center;gap:4px">${small('Ich fühle mich …, weil …')}${line(330, 40)}${line(330, 40)}</div></div>` : '');
  return page('Ich fühle mich …, weil …', html, { key }, [{ label: 'So geht es', text: 'Schauen Sie zuerst die Gesichter oben an und sprechen Sie die Gefühle. Lesen Sie dann in jeder Reihe den Satz vor; an der Lücke machen Sie eine Pause. Das Kind malt den Punkt unter dem Gefühl an, das passt, und sagt den ganzen Satz: „Ich fühle mich fröhlich, weil ich heute Geburtstag habe.“' + (lv === 3 ? ' Unten malt das Kind, wie es sich heute fühlt, und sagt den Satz dazu; Sie schreiben ihn auf.' : '') }, { label: 'Zum Vorlesen, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }]);
};

/* ================================================================ K-932 Wer kann mir helfen? */
MODES.hilfe = (lv, rng) => tries(() => {
  const say = [], key = [], tips = new Set();
  /** the safety lines for the rows on this page (fire: walk away and tell an adult; lost: stay, ask, the till) */
  const tipPart = () => (tips.size ? [{ label: 'Gut zu wissen', text: ['feuer', 'verloren'].filter((k) => tips.has(k)).map((k) => B.HELP_TIPS[k]).join('\n'), small: true }] : []);
  const H = B.HELPER;
  if (lv === 1) {
    const n = 4, pos = places(n, 2, rng), usedH = new Set(), used = new Set();
    const asked = take(B.HELP, n, rng, usedH, (x, out) => !out.some((o) => o.h === x.h));
    asked.forEach((x) => used.add(x.h));
    const L = asked.map((x, i) => {
      const other = rng.shuffle(Object.keys(H)).find((h) => !used.has(h) && h !== x.h && !x.not.includes(h));
      if (!other) throw new Error('vk-de-lit2: clash of helpers');
      used.add(other);
      const opts = [{ pic: H[other].pic, w: other }]; opts.splice(pos[i], 0, { pic: H[x.h].pic, w: x.h, right: true });
      say.push(`${x.sit} ${x.q || 'Wer hilft dir?'}`); key.push(H[x.h].w); if (x.tip) tips.add(x.tip);
      return { opts };
    });
    return page('Wer kann mir helfen?', rows(L, { k: 2, avail: 690, picMax: 130 }), { key }, [{ label: 'So geht es', text: 'Lesen Sie in jeder Reihe vor, was passiert. Das Kind kreist ein, wer helfen kann, und sagt, wie es fragt: „Können Sie mir bitte helfen?“ Sprechen Sie darüber, woran man die Helferin oder den Helfer erkennt.' }, { label: 'Zum Vorlesen, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }].concat(tipPart()));
  }
  const ids = rng.shuffle(Object.keys(H)).slice(0, 4);
  const cols = ids.map((id) => ({ id, w: '', html: (px) => img(H[id].pic, px) }));
  const cats = places(4, 4, rng), used = new Set();
  const L = cats.map((c) => {
    const [x] = take(B.HELP, 1, rng, used, (o) => o.h === ids[c] && !o.not.some((h) => ids.includes(h)));
    say.push(`${x.sit} ${x.q || 'Wer hilft dir?'}`); key.push(H[x.h].w); if (x.tip) tips.add(x.tip);
    return { right: c, w: x.h };
  });
  let html = table(cols, L, { avail: lv === 2 ? 690 : 450, headH: 112, colPx: 84 });
  const pol = [];
  if (lv === 3) {
    const truth = mixed(3, rng.pick([1, 2]), rng), P = rng.shuffle(B.ASK.polite.slice()), R = rng.shuffle(B.ASK.rude.slice());
    const L2 = truth.map((t, i) => { const s = t ? P[i] : R[i]; pol.push(`„${s}“`); return { opts: thumbs(t) }; });
    html += `<div style="display:flex;flex-direction:column;gap:4px;width:${W}px;flex-shrink:0">${small('So frage ich nach Hilfe:')}${rows(L2, { k: 2, avail: 210, picMax: 60 }).replace(/data-vk-row="(\d)"/g, (m, d) => `data-vk-row="${Number(d) + 4}"`).replace(/<span class="vk-num" data-dk-box>(\d)<\/span>/g, (m, d) => `<span class="vk-num" data-dk-box>${Number(d) + 4}</span>`)}</div>`;
    pol.forEach((p, i) => key.push(truth[i] ? 'Daumen hoch' : 'Daumen runter'));
  }
  return page('Wer kann mir helfen?', html, { key }, [{ label: 'So geht es', text: 'Benennen Sie zuerst die vier Menschen oben: ' + ids.map((id) => H[id].w).join(', ') + '. Lesen Sie dann in jeder Reihe vor, was passiert. Das Kind malt den Punkt unter dem Menschen an, der helfen kann, und sagt, wie es fragt.' + (lv === 3 ? ' In den letzten drei Reihen lesen Sie vor, wie ein Kind um Hilfe bittet: Ist das freundlich? Daumen hoch oder Daumen runter. Wie könnte man es besser sagen?' : '') }, { label: 'Zum Vorlesen, Reihe für Reihe', text: rowsText(say.concat(pol)), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }].concat(tipPart()));
});

/* ================================================================ K-933 Mal-Diktat (black-and-white only) */
MODES.maldiktat = (lv, rng) => {
  if (lv === 3) {
    const picked = rng.shuffle(B.SCENE_TASKS.slice()).slice(0, 6), tasks = picked.map((x) => x.t);
    // the adults' page names the Lagewörter this page's tasks use (never one without a task)
    const lws = B.LAGEWORT_ORDER.filter((w) => picked.some((x) => x.lw === w));
    const html = cell(ART.malScene(W - 16, 640), `width:${W}px;flex:1 1 auto;padding:6px`, 'data-vk2-malscene="1"', 'vk-cell');
    return page('Mal-Diktat: Hör zu und male', html, { open: 1, key: tasks }, [{ label: 'So geht es', text: 'Lesen Sie jeden Auftrag einmal langsam vor und wiederholen Sie ihn höchstens einmal. Das Kind hört genau zu und malt erst los, wenn Sie fertig gesprochen haben. Achten Sie auf die Lagewörter: ' + lws.join(', ') + '.' }, { label: 'Das Diktat', text: rowsText(tasks), readAloud: true }]);
  }
  const used = new Set();
  const head = take(B.CLOTHES, 1, rng, used, (x) => x.head);
  const rest = take(B.CLOTHES, 5, rng, used, (x) => !x.head);
  const items = rng.shuffle(head.concat(rest));
  const cols = rng.shuffle(B.COLOURS.slice());
  const tasks = [];
  if (lv === 1) items.forEach((x, i) => tasks.push(`Male ${x.art} ${cols[i]} an.`));
  else {
    const o = rng.shuffle(items.slice());
    const colourOf = new Map();
    for (let i = 0; i < 3; i++) { tasks.push(`Male ${o[2 * i].art} ${cols[2 * i]} an und ${o[2 * i + 1].art} ${cols[2 * i + 1]}.`); colourOf.set(o[2 * i], cols[2 * i]); colourOf.set(o[2 * i + 1], cols[2 * i + 1]); }
    // the fourth task has two things too: dots on one piece, a stripe on another
    const c = rng.pick(['zwei', 'drei', 'vier']), [x, y] = rng.shuffle(items.slice()), st = rng.pick(B.STRIPE.filter((k) => k !== colourOf.get(y)));   // a stripe never in the colour of its piece
    tasks.push(`Male ${c} schwarze Punkte auf ${x.art} und einen ${st}en Streifen auf ${y.art}.`);
  }
  const grid = `<div data-vk2-grid="1" style="display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,1fr);gap:12px;width:${W}px;flex:1 1 auto;min-height:600px">${items.map((x) => cell(img(x.pic, 190), 'padding:8px', `data-vk-look="1" data-vk-w="${esc(x.w)}"`)).join('')}</div>`;
  return page('Mal-Diktat: Hör zu und male', grid, { open: 1, key: tasks }, [{ label: 'So geht es', text: 'Lesen Sie jeden Auftrag einmal langsam vor und wiederholen Sie ihn höchstens einmal. Das Kind hört genau zu, sucht das Kleidungsstück und malt es in der Farbe an, die Sie sagen.' + (lv === 2 ? ' In jedem Auftrag stecken zwei Dinge: Das Kind muss sich beide merken.' : '') + ' Vergleichen Sie zum Schluss gemeinsam mit dem Diktat.' }, { label: 'Das Diktat', text: rowsText(tasks), readAloud: true }]);
};

/* ================================================================ K-934 Hör zu und tu es: Schritt für Schritt */
MODES.schritte = (lv, rng) => {
  const n = lv === 3 ? 4 : 5, s = lv === 1 ? 2 : 3, used = new Set();
  const say = [], key = [];
  const L = [];
  const out = s === 3 ? places(n, 4, rng) : null;   // with three steps of four pictures, the one left out moves evenly
  for (let i = 0; i < n; i++) {
    const four = take(B.STEPPICS, 4, rng, used);
    const targets = out ? rng.shuffle([0, 1, 2, 3].filter((x) => x !== out[i])) : rng.shuffle([0, 1, 2, 3]).slice(0, s), marks = rng.shuffle(B.MARKS.slice()).slice(0, s);
    const words = ['Zuerst', 'Dann', 'Zum Schluss'];
    const parts = targets.map((t, j) => `${s === 2 && j === 1 ? 'Dann' : words[j]} ${marks[j].say(four[t].art)}.`);
    say.push(parts.join(' '));
    key.push(targets.map((t, j) => `${marks[j].id === 'kreis' ? 'Kreis um' : marks[j].id === 'kreuz' ? 'Kreuz auf' : marks[j].id === 'strich' ? 'Strich unter' : 'Punkt ins Kästchen unter'} ${four[t].w}`).join(', '));
    L.push({ need: s, opts: four.map((x, j) => ({ pic: x.pic, w: x.w, right: targets.includes(j), order: targets.includes(j) ? targets.indexOf(j) + 1 : 0 })) });
  }
  let html = rows(L, { k: 4, avail: lv === 3 ? 520 : 690, picMax: 96, under: () => box });
  if (lv === 3) {
    const four = take(B.STEPPICS, 4, rng, used);
    html += `<div style="display:flex;flex-direction:column;gap:4px;width:${W}px;flex:1 1 auto" data-vk2-partner="1">${small('Jetzt du: Sag einem anderen Kind zwei Schritte. Es macht sie hier.')}<div class="vk-row" style="flex:1 1 auto;min-height:120px">${four.map((x) => cell(img(x.pic, 80) + box, 'flex:1 1 0;flex-direction:column;gap:6px;padding:4px', `data-vk-look="1" data-vk-w="${esc(x.w)}"`)).join('')}</div></div>`;
  }
  return page('Hör zu und tu es: Schritt für Schritt', html, { key }, [{ label: 'So geht es', text: 'Benennen Sie in jeder Reihe zuerst die vier Bilder. Dann lesen Sie den Auftrag einmal ganz vor. Das Kind wartet, bis Sie fertig sind, und macht die Schritte dann in der richtigen Reihenfolge. Die Zeichen: einkreisen, ein Kreuz darauf, einen Strich darunter, einen Punkt in das Kästchen darunter.' + (lv === 3 ? ' In der letzten Reihe gibt das Kind selbst einem anderen Kind zwei Schritte vor: „Zuerst …, dann …“' : '') }, { label: 'Die Aufträge, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }]);
};

/* ================================================================ K-935 Gehen, schleichen, hüpfen */
MODES.bewegung = (lv, rng) => tries(() => {
  const k = lv === 1 ? 2 : 3, verbs = rng.shuffle(B.VERBS.filter((v) => v.lv === lv)), pos = places(verbs.length, k, rng), used = new Set();
  verbs.forEach((v) => used.add(v.who));
  const say = [], key = [];
  const L = verbs.map((v, i) => {
    const others = rng.shuffle(Object.keys(B.MOVERS)).filter((a) => !used.has(a) && !v.also.includes(a)).slice(0, k - 1);
    if (others.length < k - 1) throw new Error('vk-de-lit2: clash of animals');
    others.forEach((a) => used.add(a));
    const opts = others.map((a) => ({ pic: B.MOVERS[a], w: a })); opts.splice(pos[i], 0, { pic: B.MOVERS[v.who], w: v.who, right: true });
    say.push(`${v.v}: ${v.say}`); key.push(`${v.v}: ${B.MOVER_W[v.who]}`);   // the German noun, never the bank's id
    return { opts };
  });
  const html = rows(L, { k, avail: 690, picMax: lv === 1 ? 130 : 120 });
  return page('Bewegungen vorspielen', html, { key }, [{ label: 'So geht es', text: 'Sagen Sie in jeder Reihe zuerst nur das Bewegungswort und spielen Sie es nicht vor. Alle Kinder stehen auf und machen die Bewegung, so wie sie sie verstehen. Dann stellen Sie die Frage. Das Kind kreist das Tier ein, das sich so bewegt. Zum Schluss machen alle die Bewegung noch einmal wie das Tier.' }, { label: 'Zum Vorlesen, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }]);
});

/* ================================================================ K-936 Leise und laute Dinge */
const SORT_COLS = {
  laut: { id: 'laut', w: 'laut', html: (px) => A.speaker('laut', px) }, leise: { id: 'leise', w: 'leise', html: (px) => A.speaker('leise', px) },
  weich: { id: 'weich', w: 'weich', html: (px) => ART.softSign(px) }, hart: { id: 'hart', w: 'hart', html: (px) => ART.hardSign(px) },
};
MODES.lautleise = (lv, rng) => {
  const used = new Set(), key = [];
  const part = (a, b, n, avail, start, w = W) => {
    const cats = mixed(n, Math.floor(n / 2) + (n % 2 && rng.next() < 0.5 ? 1 : 0), rng);
    const L = cats.map((isA) => { const side = isA ? a : b; const [x] = take(B.SORT[side].map(pw), 1, rng, used); key.push(`${x.w}: ${side}`); return { lead: leadAny(x.pic), right: isA ? 0 : 1, w: x.w }; });
    let t = table([SORT_COLS[a], SORT_COLS[b]], L, { leadW: w === W ? 130 : 100, avail, headH: 92, colPx: 56, w });
    if (start) t = t.replace(/data-vk-row="(\d)"/g, (m, d) => `data-vk-row="${Number(d) + start}"`).replace(/<span class="vk-num" data-dk-box>(\d)<\/span>/g, (m, d) => `<span class="vk-num" data-dk-box>${Number(d) + start}</span>`);
    return t;
  };
  let html;
  if (lv === 1) html = part('laut', 'leise', 6, 690, 0);
  else if (lv === 2) html = part('laut', 'leise', 3, 340, 0) + part('weich', 'hart', 3, 340, 3);
  else html = `<div class="vk-row" style="width:${W}px;flex:1 1 auto;gap:15px">${part('laut', 'leise', 5, 690, 0, 330)}${part('weich', 'hart', 5, 690, 5, 330)}</div>`;
  return page('Leise und laute Dinge', html, { key }, [{ label: 'So geht es', text: 'Benennen Sie jedes Bild zuerst. ' + (lv === 1 ? 'Das Kind überlegt: Macht das Ding ein lautes oder ein leises Geräusch? Es malt den Punkt darunter an und macht das Geräusch nach.' : lv === 2 ? 'Oben: laut oder leise? Unten: Fühlt es sich weich an oder hart? Holen Sie, wenn möglich, echte Dinge zum Anfassen dazu.' : 'Links: laut oder leise? Rechts: Fühlt es sich weich an oder hart? Holen Sie, wenn möglich, echte Dinge zum Anfassen dazu. Suchen Sie danach in der Kita: Was ist hier laut, was ist leise?') + ' Leise heißt hier: Man hört es nur ganz wenig (die Katze schleicht, die Uhr tickt, die Feder schwebt zu Boden).' }, { label: 'Lösungen', text: rowsText(key), small: true }]);
};

/* ================================================================ K-937 Sag mehr: die Satzbaustelle */
MODES.satzbau = (lv, rng) => {
  const slots = ['wer', 'womit', 'wo', 'wann'].slice(0, lv + 1);
  const head = { wer: 'Wer?', womit: 'Womit?', wo: 'Wo?', wann: 'Wann?' };
  const used = new Set(), picks = {};
  const colsHtml = slots.map((sl) => { picks[sl] = take(B.BUILD[sl].map(pw), 3, rng, used); return `<div style="display:flex;flex-direction:column;gap:10px;flex:1 1 0;min-width:0" data-vk2-slot="${sl}">${cell(label(head[sl]), `height:40px;flex-shrink:0;background:${T.tealSoft};border-color:${T.tealSoft}`, '', 'vk-cell')}${picks[sl].map((x) => cell(img(x.pic, lv === 3 ? 104 : 120), 'flex:1 1 0;padding:4px', `data-vk-look="1" data-vk-w="${esc(x.w)}"`)).join('')}</div>`; }).join('');
  const html = `<div class="vk-row" data-vk2-build="1" style="width:${W}px;flex:1 1 auto;min-height:${lv === 3 ? 500 : 600}px">${colsHtml}</div>` + (lv === 3 ? `<div style="display:flex;flex-direction:column;gap:4px;flex-shrink:0">${small('Mein langer Satz (ein Erwachsener schreibt):')}${line(W, 36)}${line(W, 36)}</div>` : '');
  const a = picks.wer[0].w, b = picks.womit ? picks.womit[0].w : '', c = picks.wo ? picks.wo[0].w : '', d = picks.wann ? picks.wann[0].w : '';
  const A1 = a.charAt(0).toUpperCase() + a.slice(1);
  const ex = [`${A1} spielt.`, `${A1} spielt ${b}.`].concat(c ? [`${A1} spielt ${b} ${c}.`] : []).concat(d ? [`${A1} spielt ${d} ${b} ${c}.`] : []);
  return page('Sag mehr: Sätze länger machen', html, { open: 1 }, [{ label: 'So geht es', text: 'Das Kind wählt in jeder Spalte ein Bild und kreist es ein. Dann baut es daraus einen Satz und macht ihn Stück für Stück länger: Zuerst nur wer spielt, dann womit' + (lv >= 2 ? ', dann wo' : '') + (lv === 3 ? ' und wann' : '') + '. Klatschen Sie für jedes neue Stück einmal. Danach wählt das Kind andere Bilder und baut einen neuen Satz.' + (lv === 3 ? ' Schreiben Sie den längsten Satz des Kindes auf die Linien und lesen Sie ihn vor.' : '') }, { label: 'Ein Beispiel mit den Bildern dieser Seite', text: ex.join('\n'), readAloud: true }]);
};

/* ================================================================ K-938 Geschichte, Sachbuch oder Gedicht? */
const KIND_COL = {
  geschichte: { id: 'geschichte', w: 'Geschichte', html: (px) => ART.storySign(px) }, sachbuch: { id: 'sachbuch', w: 'Sachbuch', html: (px) => ART.magnifier(px) },
  gedicht: { id: 'gedicht', w: 'Gedicht', html: (px) => ART.poemSign(px) }, rezept: { id: 'rezept', w: 'Rezept', html: (px) => img('kitchen tools/whisk', px) },
};
MODES.textsorten = (lv, rng) => {
  const ids = ['geschichte', 'sachbuch', 'gedicht', 'rezept'].slice(0, lv + 1);
  const n = lv === 1 ? 4 : 6, cats = places(n, ids.length, rng), left = {};
  ids.forEach((id) => { left[id] = rng.shuffle(B.PIECES[id].slice()); });
  const say = [], key = [];
  const L = cats.map((c) => { say.push(left[ids[c]].shift()); key.push(KIND_COL[ids[c]].w); return { right: c, w: ids[c] }; });
  const html = table(ids.map((id) => KIND_COL[id]), L, { avail: 690, headH: 116, colPx: 70 });
  return page('Geschichte, Sachbuch oder Gedicht?', html, { key }, [{ label: 'So geht es', text: 'Zeigen Sie zuerst die Zeichen oben: Eine Geschichte erzählt etwas, das sich jemand ausgedacht hat. Ein Sachbuch erklärt, wie etwas wirklich ist (wie mit der Lupe angeschaut). Ein Gedicht klingt wie ein Lied und reimt sich oft.' + (lv === 3 ? ' Ein Rezept sagt, wie man etwas kocht oder zubereitet.' : '') + ' Lesen Sie dann jedes Stück vor. Das Kind malt den Punkt unter dem passenden Zeichen an und sagt, woran es das erkannt hat.' }, { label: 'Zum Vorlesen, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }]);
};

/* ================================================================ K-939 Märchen, Fabel oder Kinderreim? */
MODES.maerchen = (lv, rng) => tries(() => {
  const say = [], key = [];
  if (lv === 1) {
    const n = 4, pos = places(n, 2, rng), used = new Set();
    const asked = take(B.TALES, n, rng, used);
    const L = asked.map((t, i) => {
      const [o] = take(B.TALES, 1, rng, used, (x) => !(t.with || []).includes(x.id) && !(x.with || []).includes(t.id));
      const opts = [{ pic: o.pic, w: o.w }]; opts.splice(pos[i], 0, { pic: t.pic, w: t.w, right: true });
      say.push(t.read); key.push(`${t.t}: ${t.w}`);
      return { opts };
    });
    return page('Märchen, Fabel oder Kinderreim?', rows(L, { k: 2, avail: 690, picMax: 130 }), { key }, [{ label: 'So geht es', text: 'Lesen Sie in jeder Reihe vor, was in dem Märchen passiert. Die Kinder raten, welches Märchen das ist, und kreisen das Ding ein, das in diesem Märchen vorkommt. Erzählen Sie danach gemeinsam, wie das Märchen weitergeht.' }, { label: 'Zum Vorlesen, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }]);
  }
  const cols = B.GENRES.map((g) => ({ id: g.id, w: g.w, html: (px) => genrePic(g, px) }));
  const n = lv === 2 ? 6 : 5, cats = places(n, 3, rng), left = {};
  B.GENRES.forEach((g) => { left[g.id] = rng.shuffle(B.GENRE_PIECES[g.id].slice()); });
  const L = cats.map((c) => { const [txt, from] = left[B.GENRES[c].id].shift(); say.push(txt); key.push(`${B.GENRES[c].w} (${from})`); return { right: c, w: B.GENRES[c].id }; });
  const html = table(cols, L, { avail: lv === 3 ? 460 : 690, headH: 116, colPx: 70 }) + (lv === 3 ? draw('Mein Lieblingsmärchen', 210) : '');
  return page('Märchen, Fabel oder Kinderreim?', html, { key }, [{ label: 'So geht es', text: 'Zeigen Sie zuerst die Zeichen: Die Krone steht für das Märchen (es beginnt oft mit „Es war einmal“, es gibt Könige, Hexen und Zauber). Die Eule mit der Sprechblase steht für die Fabel (Tiere sprechen wie Menschen, und am Ende lernt man etwas). Die Note steht für den Kinderreim (kurz, er reimt sich, man spricht ihn im Takt). Lesen Sie dann jedes Stück vor. Das Kind malt den Punkt unter dem passenden Zeichen an.' + (lv === 3 ? ' Unten malt das Kind sein Lieblingsmärchen und erzählt, wer darin vorkommt.' : '') }, { label: 'Zum Vorlesen, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen (mit Quelle)', text: rowsText(key), small: true }]);
});

/* ================================================================ K-940 Was passiert wohl? */
MODES.vermuten = (lv, rng) => tries(() => {
  const n = lv === 1 ? 4 : lv === 2 ? 5 : 4, k = lv === 1 ? 2 : 3, pos = places(n, k, rng), used = new Set();
  const asked = take(B.PREDICT, n, rng, new Set());
  asked.forEach((p) => { if (used.has(p.clue)) throw new Error('vk-de-lit2: clash of clues'); used.add(p.clue); });
  asked.forEach((p) => { if (used.has(p.right[1])) throw new Error('vk-de-lit2: clash of answers'); used.add(p.right[1]); });
  const say = [], key = [];
  const L = asked.map((p, i) => {
    const wr = take(p.wrong.map(pw), k - 1, rng, used);
    const opts = wr.map((o) => ({ pic: o.pic, w: o.w })); opts.splice(pos[i], 0, { pic: p.right[1], w: p.right[0], right: true });
    say.push(p.read); key.push(`${p.right[0]} (Hinweis: ${p.hint})`);
    return { lead: leadPic(p.clue), opts };
  });
  const html = rows(L, { k, leadW: 120, avail: lv === 3 ? 460 : 690, picMax: 100 }) + (lv === 3 ? drawRow(['Vorher', 'Was passiert wohl danach?'], 210) : '');
  return page('Was passiert wohl?', html, { key }, [{ label: 'So geht es', text: 'Das Bild vorne in jeder Reihe ist der Hinweis. Lesen Sie den Anfang der Geschichte vor und halten Sie vor der Frage inne. Fragen Sie: „Was weißt du schon? Was passiert wohl?“ Das Kind kreist das Bild ein, das am besten passt, und sagt, welcher Hinweis ihm geholfen hat.' + (lv === 3 ? ' Unten malt das Kind links einen Anfang (zum Beispiel: Ein Kind steht mit Gummistiefeln an einer Pfütze) und rechts, was wohl danach passiert.' : '') }, { label: 'Zum Vorlesen, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }]);
});

/* ================================================================ K-941 Nacherzählen: Anfang, Mitte, Schluss */
MODES.nacherzaehlen = (lv, rng) => {
  const ROT2B = require('./lit-de-2b.js').rotScene;
  const ROTS = (id, w, h) => (id === 'bett' || id === 'jaeger' ? ART.bedScene(id, w, h) : ROT2B(id, w, h));
  const all = B.ROT;
  let seq;
  if (lv === 1) seq = [all[0], rng.pick(all.slice(1, 5)), all[5]];
  else if (lv === 2) { const mids = rng.shuffle([1, 2, 3, 4]).slice(0, 2).sort((a, b) => a - b); seq = [all[0], all[mids[0]], all[mids[1]], all[5]]; }
  else seq = all.slice();
  const shown = notInOrder(seq.length, rng);
  const cols = seq.length === 6 ? 3 : 2, rowsN = Math.ceil(seq.length / cols);
  const pwid = Math.floor((W - (cols - 1) * 12) / cols) - 12, ph = Math.floor((650 - (rowsN - 1) * 12) / rowsN) - 64;
  const cells = shown.map((ix, j) => optCell(`<div data-vk2-panel="1" style="width:${pwid}px;height:${ph}px;position:relative">${ROTS(seq[ix].id, pwid, ph)}</div>` + box, j, { w: seq[ix].id, right: true, order: ix + 1 }, 'flex-direction:column;gap:6px;padding:5px' + (seq.length === 3 && j === 2 ? ';grid-column:1 / span 2' : '')));
  const html = `<div class="vk-row" data-vk-row="0" data-vk-need="${seq.length}" style="display:grid;grid-template-columns:repeat(${cols},1fr);grid-auto-rows:1fr;gap:12px;width:${W}px;flex:1 1 auto;min-height:600px">${cells.join('')}</div>`;
  const key = seq.map((x, i) => `${i + 1}. ${x.say} (${x.part})`);
  return page('Nacherzählen: Anfang, Mitte, Schluss', html, { key, order: shown.map((ix) => ix + 1).join('') }, [{ label: 'So geht es', text: 'Erzählen oder lesen Sie zuerst das Märchen vom Rotkäppchen. Dann schauen die Kinder die Bilder an: Was passiert am Anfang? Was in der Mitte? Was zum Schluss? Sie malen 1 in das Kästchen unter dem ersten Bild, 2 unter dem nächsten und so weiter. Zum Schluss erzählt das Kind das Märchen mit Hilfe der Bilder nach: „Am Anfang …, dann …, zum Schluss …“' }, { label: 'Lösungen', text: key.join('\n'), small: true }]);
};

/* ================================================================ K-942 Was ist das Problem? */
MODES.problem = (lv, rng) => tries(() => {
  const n = lv === 3 ? 3 : 4, k = lv === 1 ? 2 : 3, pos = places(n, k, rng), used = new Set();
  const asked = take(B.PROBLEM, n, rng, new Set());
  asked.forEach((p) => { if (used.has(p.solve[1])) throw new Error('vk-de-lit2: clash'); used.add(p.solve[1]); });
  const say = [], key = [];
  const L = asked.map((p, i) => {
    const o = take(p.other.map(pw), k - 1, rng, used);
    const opts = o.map((x) => ({ pic: x.pic, w: x.w })); opts.splice(pos[i], 0, { pic: p.solve[1], w: p.solve[0], right: true });
    say.push(p.read); key.push(`Problem: ${p.problem} Lösung: ${p.solution} → ${p.solve[0]}`);
    return { opts };
  });
  const html = rows(L, { k, avail: lv === 3 ? 440 : 690, picMax: 120 }) + (lv === 3 ? drawRow(['Das Problem', 'So wird es gelöst'], 230) : '');
  return page('Was ist das Problem? Wie wird es gelöst?', html, { key }, [{ label: 'So geht es', text: 'Lesen Sie die kleine Geschichte einer Reihe vor. Fragen Sie: „Was ist das Problem?“ und dann: „Wie wird es gelöst?“ Das Kind kreist das Ding ein, mit dem das Problem gelöst wird. Achtung: Auch die anderen Dinge kommen manchmal in der Geschichte vor, aber sie lösen das Problem nicht.' + (lv === 3 ? ' Unten malt das Kind ein eigenes Problem (links) und wie es gelöst wird (rechts) und erzählt dazu.' : '') }, { label: 'Zum Vorlesen, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }]);
});

/* ================================================================ K-943 Zwei Märchen vergleichen */
MODES.vergleich = (lv, rng) => {
  const goat = (px) => img('farm animals/goat', px);
  const both = (px) => `<div style="display:flex;align-items:flex-end;gap:2px">${ART.rotGirlArt(Math.round(px * 0.8))}${img('farm animals/goat', Math.max(50, Math.round(px * 0.8)))}</div>`;
  const C3 = [{ id: 'R', w: 'Rotkäppchen', html: (px) => ART.rotGirlArt(px) }, { id: 'G', w: 'Die sieben Geißlein', html: goat }, { id: 'B', w: 'in beiden', html: both }];
  const cols = lv === 1 ? C3.slice(0, 2) : C3;
  const n = lv === 1 ? 4 : lv === 2 ? 6 : 5, cats = places(n, cols.length, rng), used = new Set();
  const key = [];
  const L = cats.map((c) => {
    const [x] = take(B.COMPARE.map((e) => ({ ...e, id: e.w })), 1, rng, used, (o) => o.in === cols[c].id);
    key.push(`${x.w}: ${cols[c].w} (${x.why})`);
    const lead = x.pic ? leadPic(x.pic) : (lpx) => cell(x.art === 'grandma' ? ART.grandmaArt(lpx) : x.art === 'hunter' ? ART.hunterHead(lpx) : ART.drawn(x.art, lpx), 'flex:1 1 0;padding:4px', 'data-vk2-drawnlead="1"');
    return { lead, right: c, w: x.w };
  });
  const html = table(cols, L, { leadW: 120, avail: lv === 3 ? 470 : 690, headH: 118, colPx: 66 }) + (lv === 3 ? drawRow(['So endet Rotkäppchen', 'So enden die sieben Geißlein'], 190) : '');
  return page('Zwei Märchen vergleichen', html, { key }, [{ label: 'So geht es', text: 'Erzählen Sie vorher beide Märchen: Rotkäppchen und Der Wolf und die sieben Geißlein (Brüder Grimm). Benennen Sie dann jedes Bild vorne in der Reihe. Das Kind überlegt: Kommt das in Rotkäppchen vor' + (lv === 1 ? ' oder bei den sieben Geißlein' : ', bei den sieben Geißlein oder in beiden Märchen') + '? Es malt den Punkt in der passenden Spalte an.' + (lv === 3 ? ' Unten malt das Kind, wie die beiden Märchen enden. Was ist gleich? (Der Wolf bekommt Steine in den Bauch.)' : '') }, { label: 'Lösungen', text: rowsText(key), small: true }]);
};

/* ================================================================ K-944 Puppenspiel: Die Bremer Stadtmusikanten */
MODES.puppenspiel = (lv, rng) => {
  const P = B.PLAYERS;
  const script = B.PLAY.map(([who, s]) => `${who}: ${s}`).join('\n');
  if (lv === 1) {
    const non = take(B.NOT_PLAYERS.map(pw), 2, rng, new Set(P.map((p) => p.pic)));
    const six = rng.shuffle(P.map((p) => ({ pic: p.pic, w: p.w, right: true })).concat(non.map((x) => ({ pic: x.pic, w: x.w }))));
    const html = `<div class="vk-row" data-vk-row="0" data-vk-need="4" style="display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:1fr;gap:12px;width:${W}px;flex:1 1 auto;min-height:600px">${six.map((o, j) => optCell(img(o.pic, 170), j, o, 'padding:6px')).join('')}</div>`;
    return page('Puppenspiel: Wer spielt mit?', html, { key: ['Esel, Hund, Katze, Hahn'] }, [{ label: 'So geht es', text: 'Spielen Sie das Puppenspiel vor (mit Handpuppen, Stofftieren oder Papierfiguren). Danach kreist das Kind die vier Tiere ein, die mitgespielt haben, und sagt, in welcher Reihenfolge sie aufeinander stehen: unten der Esel, dann der Hund, dann die Katze, ganz oben der Hahn.' }, { label: 'Das Puppenspiel (nach den Brüdern Grimm)', text: script, readAloud: true }, { label: 'Lösungen', text: 'Esel, Hund, Katze und Hahn spielen mit. ' + non.map((x) => x.w).join(' und ') + ' spielen nicht mit.', small: true }]);
  }
  const who = lv === 2 ? rng.shuffle(P.slice()).slice(0, 3) : P.slice();
  const cols = who.map((p) => ({ id: p.id, w: p.w, html: (px) => img(p.pic, px) }));
  const n = lv === 2 ? 6 : 4, cats = places(n, cols.length, rng), left = {};
  who.forEach((p) => { left[p.id] = rng.shuffle(p.lines.slice()); });
  const say = [], key = [];
  const L = cats.map((c) => { say.push(`„${left[who[c].id].shift()}“`); key.push(who[c].w); return { right: c, w: who[c].id }; });
  const html = table(cols, L, { avail: lv === 3 ? 470 : 690, headH: 116, colPx: 76 }) + (lv === 3 ? draw('Meine Puppe für das Spiel', 190) : '');
  return page('Puppenspiel: Wer spielt mit?', html, { key }, [{ label: 'So geht es', text: 'Spielen Sie zuerst das Puppenspiel vor. Danach lesen Sie in jeder Reihe einen Satz aus dem Spiel. Das Kind überlegt: Wer sagt das? Es malt den Punkt unter dem Tier an und spricht den Satz mit der Stimme dieses Tiers nach.' + (lv === 3 ? ' Unten malt das Kind die Puppe, die es selbst spielen möchte. Dann spielen vier Kinder das Stück; Sie lesen den Erzähler.' : '') }, { label: 'Zum Vorlesen, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }, { label: 'Das Puppenspiel (nach den Brüdern Grimm)', text: script, small: true }]);
};

/* ================================================================ K-945 Was erfahren wir aus dem Sachbilderbuch? */
MODES.sachtext = (lv, rng) => tries(() => {
  const nA = lv === 3 ? 2 : 1, nQ = lv === 3 ? 2 : 3, k = lv === 1 ? 2 : 3, used = new Set();
  const animals = take(B.FACTS, nA, rng, new Set());
  animals.forEach((a) => { if (used.has(a.pic)) throw new Error('vk-de-lit2: clash'); used.add(a.pic); });
  const say = [], key = [], texts = [];
  let html = '', rowNo = 0;
  const pos = places(nA * nQ, k, rng);
  animals.forEach((a) => {
    const qs = rng.shuffle(a.qs.slice()).filter((q) => !used.has(q.right[1])).slice(0, nQ);
    if (qs.length < nQ) throw new Error('vk-de-lit2: clash');
    qs.forEach((q) => used.add(q.right[1]));
    const L = qs.map((q) => {
      const wr = take(q.wrong.map(pw), k - 1, rng, used);
      const opts = wr.map((o) => ({ pic: o.pic, w: o.w })); opts.splice(pos[rowNo++], 0, { pic: q.right[1], w: q.right[0], right: true });
      say.push(q.q); key.push(q.right[0]);
      return { opts };
    });
    texts.push(`${a.w}: ${a.text}`);
    const headH = nA === 2 ? 70 : 112;
    const head = `<div class="vk-row" style="width:${W}px;height:${headH}px;flex-shrink:0" data-vk2-animal="${a.id}">${cell(img(a.pic, headH - 10), 'width:' + (headH + 10) + 'px;flex-shrink:0;padding:4px', 'data-vk-look="1"')}${cell(label(a.w), `flex:1 1 0;background:${T.tealSoft};border-color:${T.tealSoft};justify-content:flex-start;padding-left:16px`, '', 'vk-cell')}</div>`;
    let r = rows(L, { k, avail: nA === 2 ? 230 : 540, picMax: nA === 2 ? 92 : 120 });
    const start = rowNo - nQ;
    if (start) r = r.replace(/data-vk-row="(\d)"/g, (m, d) => `data-vk-row="${Number(d) + start}"`).replace(/<span class="vk-num" data-dk-box>(\d)<\/span>/g, (m, d) => `<span class="vk-num" data-dk-box>${Number(d) + start}</span>`);
    html += `<div style="display:flex;flex-direction:column;gap:10px;width:${W}px;flex:1 1 auto">${head}${r}</div>`;
  });
  return page('Was erfahren wir aus dem Sachbilderbuch?', html, { key }, [{ label: 'So geht es', text: 'Lesen Sie den Sachtext vor (wenn möglich zeigen Sie dazu ein Sachbilderbuch über das Tier). Dann lesen Sie die Fragen. Das Kind kreist die Antwort ein, die im Text steht, und sagt sie in einem Satz. Fragen Sie nach: „Woher wissen wir das?“ (Es stand im Text.)' }, { label: 'Der Sachtext', text: texts.join('\n\n'), readAloud: true }, { label: 'Die Fragen, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }]);
});

/* ================================================================ K-946 Bilder, die etwas erklären */
/** three answers in a row that step by one the same way (4, 3, 2 or 1, 2, 3): a child would count instead of look */
const countRun = (a) => a.some((x, i) => i >= 2 && x - a[i - 1] === a[i - 1] - a[i - 2] && Math.abs(x - a[i - 1]) === 1);
MODES.erklaerbild = (lv, rng) => {
  const kind = lv === 3 ? 'baum' : 'blume', D = B.DIAGRAMS[kind];
  const nums = rng.shuffle(D.parts.map((_, i) => i + 1)), map = {};
  D.parts.forEach((p, i) => { map[p.id] = nums[i]; });
  const dh = lv === 1 ? 600 : 330;
  const diag = cell(ART.diagram(kind, lv === 1 ? 600 : 420, dh - 14, map), `width:${W}px;height:${dh}px;flex-shrink:0;padding:6px`, `data-vk2-diagram="${kind}"`, 'vk-cell');
  const key = [], say = [];
  if (lv === 1) {
    const acc = (w) => w.replace(/^der /, 'den ');   // auf den Stängel, male den Stamm
    const tasks = D.parts.map((p) => `Nummer ${map[p.id]} zeigt auf ${acc(p.w)}. Male ${acc(p.w)} ${p.c} an.`);
    return page('Bilder, die etwas erklären', diag.replace(`height:${dh}px;flex-shrink:0`, 'flex:1 1 auto;min-height:600px'), { open: 1, key: tasks }, [{ label: 'So geht es', text: 'Ein Erklärbild zeigt, woraus etwas besteht: Die Pfeile mit den Nummern zeigen auf die Teile. Lesen Sie die Aufträge vor. Das Kind sucht die Nummer, fährt mit dem Finger den Pfeil entlang und malt den Teil in der Farbe an. Zum Schluss zeigt es auf jeden Teil und sagt, wie er heißt.' }, { label: 'Die Aufträge', text: rowsText(tasks), readAloud: true }]);
  }
  const k = lv === 2 ? 3 : 4, nAsk = lv === 2 ? 4 : 5;
  let asked;
  for (let t = 0; ; t++) { asked = rng.shuffle(D.parts.slice()).slice(0, nAsk); if (!countRun(asked.map((p) => map[p.id]))) break; if (t > 500) throw new Error('vk-de-lit2: no question order without a counting run'); }
  const L = asked.map((p) => {
    const right = map[p.id];
    const others = rng.shuffle(nums.filter((x) => x !== right)).slice(0, k - 1);
    const opts = others.concat([right]).sort((a, b) => a - b);
    say.push(`Welche Nummer zeigt auf ${p.w.replace(/^der /, 'den ')}?`); key.push(`${p.w}: ${right}`);
    return { opts: opts.map((x) => ({ w: String(x), right: x === right, html: (px) => ART.numSign(x, Math.min(px, 56)) })) };
  });
  const html = diag + rows(L, { k, avail: 690 - dh - 12, picMax: 56, numPx: 56 });
  return page('Bilder, die etwas erklären', html, { key }, [{ label: 'So geht es', text: 'Ein Erklärbild zeigt, woraus etwas besteht: Die Pfeile mit den Nummern zeigen auf die Teile. Schauen Sie das Bild zuerst zusammen an und benennen Sie die Teile. Dann lesen Sie die Fragen vor. Das Kind fährt mit dem Finger den Pfeil entlang und kreist die richtige Nummer ein.' + (lv === 3 ? ' Danach darf das Kind die Teile anmalen: die Krone grün, die Äpfel rot, Stamm und Ast braun.' : '') }, { label: 'Die Fragen, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }]);
};

/* ================================================================ K-947 Schritt für Schritt: eine Bildanleitung */
MODES.anleitung = (lv, rng) => {
  let list;
  if (lv === 1) list = rng.shuffle(B.HOWTO.filter((h) => ['kaesebrot', 'brief', 'blume', 'zaehne'].includes(h.id))).slice(0, 2);
  else if (lv === 2) list = rng.shuffle(B.HOWTO.filter((h) => ['obstsalat', 'kaesebrot4', 'pfannkuchen4'].includes(h.id))).slice(0, 2);
  else list = [B.HOWTO.find((h) => h.id === 'pfannkuchen'), rng.pick(B.HOWTO.filter((h) => ['obstsalat', 'kaesebrot4'].includes(h.id)))];
  const say = [], key = [];
  const L = list.map((h) => {
    const shown = notInOrder(h.steps.length, rng);
    say.push(`${h.w}:\n` + h.steps.map((s, i) => `${i + 1}. ${s[0]}`).join('\n'));
    key.push(`${h.w}: ` + h.steps.map((s, i) => `${i + 1} ${s[1].replace(/^.*[/:]/, '')}`).join(', '));
    return { need: h.steps.length, opts: shown.map((ix) => { const p = h.steps[ix][1]; return isArt(p) ? { html: (px) => picHtml(p, px), w: p, right: true, order: ix + 1 } : { pic: p, w: p, right: true, order: ix + 1 }; }) };
  });
  const k = Math.max(...list.map((h) => h.steps.length));
  let html = rows(L, { k, avail: lv === 3 ? 440 : 690, picMax: lv === 1 ? 140 : 110, under: () => box });
  if (lv === 3) html += `<div style="display:flex;flex-direction:column;gap:4px;width:${W}px;flex:1 1 auto">${small('Meine Anleitung: Male drei Schritte.')}${`<div class="vk-row" style="flex:1 1 auto;min-height:190px">${[1, 2, 3].map((x) => `<div class="vk-draw" data-dk-box data-vk2-draw="1" style="flex:1 1 0;min-height:190px">${small(String(x), 'position:absolute;left:10px;top:6px;font-size:18px;line-height:20px;color:' + T.teal)}</div>`).join('')}</div>`}</div>`;
  return page('Schritt für Schritt: eine Bildanleitung', html, { key: key.map((x) => x.replace(/ [a-z_]+(?=,|$)/g, (m) => m)) }, [{ label: 'So geht es', text: 'Lesen Sie die Anleitung einer Reihe vor, Schritt für Schritt mit den Zahlen. Die Bilder stehen durcheinander. Das Kind sucht das Bild zu jedem Schritt und malt die Zahl in das Kästchen darunter: 1 für den ersten Schritt, 2 für den nächsten und so weiter. Machen Sie die Anleitung, wenn möglich, danach wirklich zusammen.' + (lv === 3 ? ' Unten malt das Kind eine eigene Anleitung in drei Schritten (zum Beispiel: Hände waschen, Schuhe anziehen) und erklärt sie einem anderen Kind.' : '') }, { label: 'Die Anleitungen', text: say.join('\n\n'), readAloud: true }, { label: 'Lösungen', text: list.map((h) => `${h.w}: ` + h.steps.map((s, i) => `${i + 1} ${s[0].replace(/\.$/, '')}`).join(' · ')).join('\n'), small: true }]);
};

/* ================================================================ K-948 Bilderbuch, Bildschirm, Hörbuch */
const twoThenTwo = (a) => a.length === 4 && a[0] === a[1] && a[2] === a[3] && a[1] !== a[2];
const MEDIA_COL = (m) => ({ id: m.id, w: m.w, html: (px) => (m.pic ? img(m.pic, px) : ART.headphones(px)) });
MODES.medien = (lv, rng) => {
  const ms = lv === 1 ? ['buch', 'hoer'] : ['buch', 'film', 'hoer'];
  const cols = ms.map((id) => MEDIA_COL(B.MEDIA.find((m) => m.id === id)));
  const n = lv === 1 ? 4 : lv === 2 ? 6 : 3, left = {};
  let cats = places(n, ms.length, rng);
  // four rows of two: never two of one kind and then two of the other (a pattern a child spots)
  while (lv === 1 && twoThenTwo(cats)) cats = places(n, ms.length, rng);
  ms.forEach((id) => { left[id] = rng.shuffle(B.MEDIA_SAYS.filter((x) => x.m === id).map((x) => x.s)); });
  const say = [], key = [];
  const L = cats.map((c) => { say.push(left[ms[c]].shift()); key.push(cols[c].w); return { right: c, w: ms[c] }; });
  let html = table(cols, L, { avail: lv === 3 ? 330 : 690, headH: lv === 3 ? 100 : 116, colPx: lv === 3 ? 58 : 72 });
  if (lv === 3) {
    const has = [{ id: 'bilder', w: 'Bilder zum Anschauen', html: (px) => A.eyeSign(px) }, { id: 'ton', w: 'Ton', html: (px) => A.speaker('laut', px) }, { id: 'bewegt', w: 'bewegte Bilder', html: (px) => ART.motionSign(px) }];
    const order = rng.shuffle(['buch', 'film', 'hoer']);
    const L2 = order.map((id) => { const hv = B.MEDIA_HAS[id]; key.push(`${B.MEDIA.find((m) => m.id === id).w}: ` + has.filter((h) => hv[h.id]).map((h) => h.w).join(', ')); return { lead: (lpx) => cell(B.MEDIA.find((m) => m.id === id).pic ? img(B.MEDIA.find((m) => m.id === id).pic, lpx) : ART.headphones(lpx), 'flex:1 1 0;padding:4px', 'data-vk2-medialead="' + id + '"'), right: has.map((h, j) => (hv[h.id] ? j : -1)).filter((j) => j >= 0), w: id }; });
    html += table(has, L2, { leadW: 110, avail: 340, headH: 96, colPx: 54 }).replace(/data-vk-row="(\d)"/g, (m, d) => `data-vk-row="${Number(d) + 3}"`).replace(/<span class="vk-num" data-dk-box>(\d)<\/span>/g, (m, d) => `<span class="vk-num" data-dk-box>${Number(d) + 3}</span>`);
  }
  return page('Bilderbuch, Bildschirm, Hörbuch', html, { key }, [{ label: 'So geht es', text: 'Zeigen Sie zuerst die Zeichen oben: das Bilderbuch' + (lv === 1 ? '' : ', den Fernseher (Film auf dem Bildschirm)') + ' und die Kopfhörer (Hörbuch). Lesen Sie dann jeden Satz vor. Das Kind malt den Punkt unter dem an, was gemeint ist.' + (lv === 3 ? ' In der Tabelle unten malt das Kind in jeder Reihe alle Punkte an, die stimmen: Hat es Bilder? Hat es Ton? Bewegen sich die Bilder? Ton heißt: Das Ding selbst macht Geräusche. Beim Film sind alle drei richtig; kreuzt ein Kind nur Ton und bewegte Bilder an, ist das auch richtig. Sprechen Sie darüber, was das Kind lieber mag und warum.' : '') }, { label: 'Zum Vorlesen, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }]);
};

/* ================================================================ K-949 Was will das Plakat von mir? */
const posterHtml = (p, lpx, rowH, leadW) => `<div class="vk-cell" data-dk-box data-vk2-poster="1" style="flex:1 1 0;flex-direction:column;gap:4px;padding:6px 8px;background:#FFF3C4;border:2.5px solid ${T.ink};border-radius:4px"><span class="vk2-wrap" data-dk-box style="max-width:${leadW - 24}px">${esc(p.title)}</span>${cell(img(p.pic, Math.max(50, Math.min(rowH - 62, 88))), 'padding:2px;background:#FFF3C4;border:none', 'data-vk-look="1"', 'vk-cell')}</div>`;
MODES.plakat = (lv, rng) => tries(() => {
  const say = [], key = [];
  if (lv === 1) {
    const cols = [{ id: 'geschichte', w: 'erzählt etwas', html: (px) => ART.storySign(px) }, { id: 'plakat', w: 'will etwas von mir', html: (px) => ART.posterSign(px) }];
    const n = 6, cats = halves(n, rng), left = { plakat: rng.shuffle(B.WANTS.filter((x) => x.k === 'plakat')), geschichte: rng.shuffle(B.WANTS.filter((x) => x.k === 'geschichte')) };
    const L = cats.map((isP) => { const x = left[isP ? 'plakat' : 'geschichte'].shift(); say.push(x.s); key.push(isP ? 'Plakat: will, dass ich etwas tue' : 'erzählt etwas'); return { right: isP ? 1 : 0, w: x.k }; });
    return page('Was will das Plakat von mir?', table(cols, L, { avail: 690, headH: 116, colPx: 70 }), { key }, [{ label: 'So geht es', text: 'Ein Plakat will, dass wir etwas tun: kommen, kaufen, mitmachen, leise sein. Eine Geschichte erzählt uns etwas. Lesen Sie jeden Satz vor. Das Kind malt den Punkt unter dem Buch an, wenn der Satz etwas erzählt, und unter dem Plakat, wenn er will, dass wir etwas tun. Fragen Sie: „Was sollen wir tun?“' }, { label: 'Zum Vorlesen, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }]);
  }
  const n = lv === 2 ? 4 : 2, k = lv === 2 ? 2 : 3, pos = places(n, k, rng), used = new Set();
  const ps = take(B.POSTERS, n, rng, new Set());
  ps.forEach((p) => { if (used.has(p.pic) || used.has(p.do[1])) throw new Error('vk-de-lit2: clash'); used.add(p.pic); used.add(p.do[1]); });
  const L = ps.map((p, i) => {
    const o = take(B.POSTERS.map((q) => ({ w: q.do[0], pic: q.do[1] })), k - 1, rng, used);
    const opts = o.map((x) => ({ pic: x.pic, w: x.w })); opts.splice(pos[i], 0, { pic: p.do[1], w: p.do[0], right: true });
    say.push(`Auf dem Plakat steht: „${p.title}“ Was will das Plakat? Was sollen wir tun?`); key.push(p.do[0]);
    return { lead: (lpx, rowH, leadW) => posterHtml(p, lpx, rowH, leadW), opts };
  });
  const html = rows(L, { k, leadW: 200, avail: lv === 3 ? 360 : 690, picMax: 110 }) + (lv === 3 ? draw('Mein Plakat: Was sollen die anderen tun?', 300, W, 'background:#FFFBEA') : '');
  return page('Was will das Plakat von mir?', html, { key }, [{ label: 'So geht es', text: 'Lesen Sie vor, was auf dem Plakat steht, und schauen Sie das Bild darauf an. Fragen Sie: „Was will das Plakat von uns? Was sollen wir tun?“ Das Kind kreist das passende Bild ein.' + (lv === 3 ? ' Unten gestaltet das Kind ein eigenes Plakat für die Kita (zum Beispiel für ein Fest oder: „Bitte Hände waschen!“). Sie schreiben die Überschrift dazu, die das Kind Ihnen sagt.' : '') }, { label: 'Zum Vorlesen, Reihe für Reihe', text: rowsText(say), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }]);
});

/* ================================================================ K-950 Unser Projekt */
MODES.projekt = (lv, rng) => {
  const step = (k, lab, inner, grow, minH) => `<div class="vk-row" data-vk2-step="${k}" style="width:${W}px;${grow ? 'flex:1 1 auto;' : 'flex-shrink:0;'}min-height:${minH}px">${num(k)}<div style="flex:1 1 0;display:flex;flex-direction:column;gap:4px;min-width:0">${label(lab)}${inner}</div></div>`;
  const picRow = (list, px) => `<div style="display:flex;gap:8px">${list.map(([w, p]) => cell(p === 'poster' ? ART.posterSign(px) : picHtml(p, px), 'flex:1 1 0;padding:4px', `data-vk-look="1" data-vk-w="${esc(w)}"`)).join('')}</div>`;
  const topics = take(B.TOPICS.map(pw), 4, rng, new Set()).map((x) => [x.w, x.pic]);
  const parts = [step(1, 'Unsere Frage', picRow(topics, 86) + line(560, 34), false, 170)];
  if (lv >= 2) parts.push(step(2, 'Wo suchen wir?', picRow(B.SEARCH, 86), false, 130));
  parts.push(step(lv >= 2 ? 3 : 2, 'Das haben wir herausgefunden', `<div class="vk-draw" data-dk-box data-vk2-draw="1" style="flex:1 1 auto;min-height:150px"></div>`, true, 180));
  if (lv === 3) parts.push(step(4, 'So zeigen wir es den anderen', picRow(B.SHOW, 80), false, 120));
  const html = parts.join('');
  return page('Unser Projekt: fragen, suchen, finden, zeigen', html, { open: 1 }, [{ label: 'So geht es', text: 'So forschen wir in der Kita: Zuerst kommt eine Frage. Das Kind kreist das Thema ein, über das es etwas wissen möchte, und sagt seine Frage („Was fressen Igel?“); Sie schreiben sie auf die Linie.' + (lv >= 2 ? ' Dann überlegen Sie zusammen, wo Sie die Antwort finden: in einem Sachbuch, bei jemandem, der es weiß, draußen beim Beobachten oder mit einem Erwachsenen im Internet. Das Kind kreist ein, was Sie tun wollen.' : '') + ' Wenn Sie die Antwort gefunden haben, malt das Kind sie in das große Feld.' + (lv === 3 ? ' Zum Schluss entscheidet das Kind, wie es die Antwort den anderen zeigt: mit einem Plakat, im Stuhlkreis erzählen oder mit einem Bild.' : '') }, { label: 'Fragen, die Kinder oft haben', text: 'Was fressen Igel? Wo wohnen Bienen? Woher kommt der Regen? Warum hat die Schnecke ein Haus? Warum sieht der Mond manchmal anders aus? Wie groß war ein Dinosaurier? Wie wird aus der Raupe ein Schmetterling? Was braucht die Feuerwehr zum Löschen?', small: true }]);
};

/* ================================================================ K-951 Ich suche mir ein Buch aus */
const COVER_COLS = ['#BFE3DD', '#FBE3D8', '#E3DAF3', '#FFF0B8', '#D7ECF8', '#DFF0D5'];
MODES.buchwahl = (lv, rng) => {
  const n = lv === 1 ? 4 : lv === 2 ? 3 : 2, k = lv === 1 ? 2 : 3, pos = places(n, k, rng), used = new Set();
  const asked = take(B.BOOKS, n, rng, used);
  const colours = rng.shuffle(COVER_COLS.slice());
  let ci = 0;
  const cov = (b) => { const c = colours[ci++ % colours.length]; return (px) => ART.coverHtml(b.title, img(b.pic, Math.max(56, px - 46)), Math.round(px * 0.9) + 20, px + 18, c); };
  const say = [], key = [];
  const L = asked.map((b, i) => {
    const o = take(B.BOOKS, k - 1, rng, used);
    const opts = o.map((x) => ({ w: x.id, html: cov(x) })); opts.splice(pos[i], 0, { w: b.id, right: true, html: cov(b) });
    say.push(b.wish + ' Welches Buch passt?'); key.push(`„${b.title}“`);
    return { opts };
  });
  let html = rows(L, { k, avail: lv === 3 ? 430 : 690, picMax: lv === 1 ? 150 : 140 });
  if (lv === 3) html += `<div class="vk-row" style="width:${W}px;flex:1 1 auto;min-height:240px"><div class="vk-cell" data-dk-box data-vk2-mycover="1" style="width:250px;flex-shrink:0;flex-direction:column;align-items:stretch;gap:6px;padding:10px 12px 10px 22px;background:#E6F3F1;border:3px solid ${T.teal};border-radius:6px 12px 12px 6px">${small('Mein Lieblingsbuch')}${line(200, 30)}<div class="vk-draw" data-dk-box style="flex:1 1 auto;min-height:100px"></div></div><div class="vk-cell vk-white" data-dk-box style="flex:1 1 0;flex-direction:column;gap:8px;padding:8px">${small('So hat es mir gefallen:')}<div style="display:flex;gap:18px">${['hoch', 'mittel', 'runter'].map((d) => A.thumb(d, 70)).join('')}</div></div></div>`;
  return page('Ich suche mir ein Buch aus', html, { key }, [{ label: 'So geht es', text: 'Lesen Sie in jeder Reihe vor, was sich ein Kind wünscht, und dann die Titel der Bücher. Das Kind schaut sich die Titelbilder an und kreist das Buch ein, das zum Wunsch passt. Fragen Sie: „Woran hast du das erkannt?“ (am Bild vorn, am Titel).' + (lv === 3 ? ' Unten malt das Kind das Titelbild seines Lieblingsbuchs aus der Bücherecke; Sie schreiben den Titel dazu. Dann malt es den Daumen an, der zeigt, wie ihm das Buch gefallen hat, und erzählt warum.' : '') }, { label: 'Zum Vorlesen, Reihe für Reihe', text: rowsText(say.map((s, i) => s + ' Die Bücher: ' + [...L[i].opts].map((o) => `„${B.BOOKS.find((x) => x.id === o.w).title}“`).join(', '))), readAloud: true }, { label: 'Lösungen', text: rowsText(key), small: true }]);
};

/* ================================================================ the page check and the type */
function vk2VerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="vk2-"]');
  if (!R) return ['no vk-de-lit2 root'];
  const rect = (e) => e.getBoundingClientRect();
  // pictures at least 50 px (the props inside the Rotkäppchen scenes and the little pictures on a book cover excepted)
  R.querySelectorAll('img').forEach((im) => { if (im.closest('[data-vk2-panel]')) return; if (rect(im).width < 50) f.push(`a picture ${Math.round(rect(im).width)} px wide`); });
  R.querySelectorAll('[data-vk-row][data-vk-need]').forEach((r) => { const n = r.querySelectorAll('[data-vk-right]').length; if (n !== Number(r.dataset.vkNeed)) f.push(`row ${r.dataset.vkRow}: ${n} right answers for ${r.dataset.vkNeed}`); });
  const pics = [...R.querySelectorAll('[data-vk-opt] img, [data-vk-look] img')].filter((e) => !e.closest('[data-vk2-panel]')).map((e) => e.getAttribute('data-vk-pic'));
  const dup = pics.find((p, i) => pics.indexOf(p) !== i); if (dup) f.push('a picture twice: ' + dup);
  // a row number is never printed twice
  const nums = [...R.querySelectorAll('[data-vk-row]')].map((r) => r.dataset.vkRow);
  if (new Set(nums).size !== nums.length) f.push('a row number twice');
  // the table: every dot sits under its column
  R.querySelectorAll('[data-vk2-table]').forEach((t) => { const heads = [...t.querySelectorAll('[data-vk2-col]')]; t.querySelectorAll('[data-vk-row]').forEach((r) => { const opts = [...r.querySelectorAll('[data-vk-opt]')]; if (opts.length !== heads.length) f.push('a table row with ' + opts.length + ' dots under ' + heads.length + ' columns'); opts.forEach((o, j) => { const a = rect(o), h = rect(heads[j]); if (Math.abs((a.left + a.right) / 2 - (h.left + h.right) / 2) > 3) f.push('a dot not under its column'); }); }); });
  const AP = document.querySelector('[data-lcs-extra-page] [data-vk-adultpage]');
  if (!AP) f.push('no page for the adults');
  else { AP.querySelectorAll('[data-vk-adult]').forEach((e) => { const px = parseFloat(getComputedStyle(e).fontSize); if (px < 14.6) f.push(`an adult text set in ${px} px (11 pt is 14.7 px)`); }); const pg = AP.closest('[data-lcs-extra-page]'), foot = pg.querySelector('.ws-foot'); if (foot && rect(AP).bottom > rect(foot).top - 2) f.push('the adult page runs into its footer'); }
  if (R.querySelector('[data-vk-adult]')) f.push('an adult text on the child\'s page');
  // a text on the child's page stays inside its box
  R.querySelectorAll('.vk-label, .vk-small, .vk2-wrap, .vk2-abc').forEach((t) => { const p = t.parentElement, a = rect(t), b = rect(p); if (a.right > b.right + 1 || a.left < b.left - 1) f.push('a word leaves its box: ' + t.textContent.slice(0, 30)); });
  return f;
}

/** makeVkDeLit2Type({ id, slug, mode, exerciseType, i18n }) */
function makeVkDeLit2Type({ id, slug, mode, exerciseType, i18n }) {
  if (!MODES[mode]) throw new Error('vk-de-lit2: unknown mode ' + mode);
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
        bodyHtml: `<style>${DK.CSS}${CSS}</style><div class="dk-root" data-ws-content data-dk="vk2-${mode}" data-vk-level="${level}" style="gap:12px">${out.html}</div>`,
        meta: { mode, level, ...out.meta },
        ...(out.extraPages ? { extraPages: out.extraPages } : {}),
      };
    },
    levelSetWords(meta) { return Object.entries(meta).filter(([k]) => !['mode', 'level'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x)); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(vk2VerifyInPage));
    },
  };
}

module.exports = { makeVkDeLit2Type, MODES, vk2VerifyInPage, places, halves };
