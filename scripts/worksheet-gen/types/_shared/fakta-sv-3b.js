/**
 * fakta-sv-3b.js — the fact-text pages of Batch SV-3b (Daily Teaching System Stage F-3, 2026-12-09), Swedish årskurs 3,
 * unit Faktatexter och informationssökning. One mode each:
 *   G3-760 faktatext   a fact text (rubrik, inledning, a picture with its bildtext, three parts under mellanrubriker, three
 *                      bold ämnesord) on a page of its own; questions answered from it, each with the mellanrubrik it stands
 *                      under. 1: six questions with three answers to ring, 2: six questions to answer in writing, 3: four
 *                      questions and the three bold words explained
 *   G3-761 register    an invented fact book's innehållsförteckning (and register): on which page? 1: the contents only, six
 *                      questions; 2: the contents and the register on a page of their own, eight questions and the tool used;
 *                      3: six questions and three own questions for a friend
 *   G3-762 sokord      three questions, each with search words and a hit list of five hits (on a page of their own): the best
 *                      hit and why. 1: ring the best search words of three, 2: write them, 3: write them and judge which of
 *                      two hits to trust
 *   G3-763 avsandare   four short texts on one thing: who wrote it? (1) and why? (2); 3: what the advert does not tell
 *   G3-764 stodord     a three-paragraph fact text (on a page of its own) and a mind map with a branch for each paragraph;
 *                      1: the stödord underlined in the text, 2: chosen by the child, 3: two texts and six branches
 *   G3-765 tabell      a short text with a table and a bar chart (on a page of their own); questions answered from them.
 *                      1: the table only, 2: two from each and where the answer stands, 3: the same and a sentence from the
 *                      chart
 *   G3-766 skrivfakta  a template for an own fact text (rubrik, inledning, three parts, a picture with its bildtext and a
 *                      kom-ihåg-lista). 1: the mellanrubriker given, 2: own ones, 3: own ones and the source
 * Swedish only; themeless; PDF only.
 */
'use strict';
const K = require('./kit-sv-3b.js');

const { B, hw, tickTable, SVA, W, T, C, esc, f1, label, readLine, writeRows, tickBox, tickLabel, art, head, soft, facit, vpick, gapBox, option, pic, picBox, textPages, textH, choiceRows, ringGroup, svg, drawBox, labelRow, lineH, linesOf } = K;

const plain = (w) => w.replace(/[.,!?]+$/, '').toLowerCase();
/** the word indexes of a paragraph to print bold or underlined (each word once on the whole text) */
function marks(text, words, seen) {
  const out = [];
  text.split(/\s+/).forEach((w, i) => { const p = plain(w); if (words.includes(p) && !seen.has(p)) { seen.add(p); out.push(i); } });
  return out;
}

/* ================================================================ G3-760 Läsa och förstå en faktatext */
function factBlocks(ft) {
  const capH = 17, maxW = W - 10, seen = new Set();
  const rg = 8;
  const intro = ft.intro.map((p) => ({ p, b: marks(p, ft.bold, seen) }));
  const parts = ft.parts.map((pt) => ({ ...pt, b: marks(pt.text, ft.bold, seen) }));
  const first = `<div data-s3b-fact="${esc(ft.title)}" style="display:flex;flex-direction:column;gap:10px;width:${maxW}px">${readLine(ft.title, 28, { attrs: 'data-s3b-rubrik="1"' })}
    ${intro.map((x) => readLine(x.p, capH, { maxW, rowGap: rg, bold: x.b })).join('')}
    <div style="display:flex;align-items:center;gap:16px">${picBox(ft.pic, 120)}<div data-s3b-bildtext="1" style="border-left:4px solid ${T.teal};padding-left:10px">${readLine(ft.caption, 16, { maxW: 480 })}</div></div></div>`;
  const firstH = lineH(28) + 10 + intro.reduce((a, x) => a + textH(x.p, capH, maxW, rg) + 10, 0) + 124;
  const blocks = [{ h: firstH, html: first }];
  for (const pt of parts) blocks.push({ h: lineH(21) + 8 + textH(pt.text, capH, maxW, rg), html: `<div data-s3b-part="${esc(pt.head)}" style="display:flex;flex-direction:column;gap:8px;width:${maxW}px">${readLine(pt.head, 21, { color: T.teal, attrs: `data-s3b-mellan="${esc(pt.head)}"` })}${readLine(pt.text, capH, { maxW, rowGap: rg, bold: pt.b })}</div>` });
  return blocks;
}
const sections = (ft) => ft.parts.map((p) => p.head);
/** a closed group of the three mellanrubriker (fixed order: the text's order) */
const secGroup = (ft, q) => `<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">${label('Mellanrubrik:', 14, { color: T.teal })}<div data-svb-one="rubrik ${esc(q.q)}" style="display:flex;gap:8px">${sections(ft).map((s) => `<div data-svb-answer="${s === q.sec ? 'right' : 'wrong'}" data-s3a-opt="${esc(s)}" style="display:flex;align-items:center;gap:5px">${tickBox(24)}${readLine(s, 16)}</div>`).join('')}</div></div>`;
function faktatext(level, rng, c) {
  const ft = vpick(B.FACT, c);
  const pages = textPages('Faktatexten', factBlocks(ft), { gap: 14 });
  const n = level === 3 ? 4 : 5;
  // level 3: the two bold words to explain first; a question whose answer is one of them never stands on the page
  const explainW = level === 3 ? rng.sample(ft.bold, 2) : [];
  const pool = ft.qs.filter((q) => !explainW.some((w) => q.right.toLowerCase().includes(w.toLowerCase())));
  // the questions: one or two from each part (a part that has two left), in the text's order
  const bySec = sections(ft).map((s) => rng.shuffle(pool.filter((q) => q.sec === s)));
  const want = level === 3 ? [1, 2, 1] : [2, 2, 1];
  const two = [0, 1, 2].filter((k) => bySec[k].length >= 2);
  if (level < 3) { const one = rng.pick([0, 1, 2].filter((k) => [0, 1, 2].filter((j) => j !== k).every((j) => bySec[j].length >= 2))); [0, 1, 2].forEach((k) => { want[k] = k === one ? 1 : 2; }); }
  if (level === 3) { const dbl = rng.pick(two); [0, 1, 2].forEach((k) => { want[k] = k === dbl ? 2 : 1; }); }
  const qs = [];
  bySec.forEach((arr, k) => arr.slice(0, Math.min(want[k], arr.length)).forEach((q) => qs.push(q)));
  while (qs.length > n) qs.pop();
  rng.shuffle(qs).forEach((q, i) => { qs[i] = q; });
  const colW = 108, leftW = W - 20 - 3 * colW - 4;
  const rows = qs.map((q, i) => {
    const qLine = `<div style="display:flex;align-items:flex-start;gap:6px">${label(String(i + 1), 15, { color: T.teal })}${readLine(q.q, 16, { maxW: leftW - 24 })}</div>`;
    let ans;
    if (level === 1) {
      const opts = rng.shuffle([[q.right, true], ...q.wrong.map((w) => [w, false])]);
      ans = `<div data-svb-one="${esc(q.q)}" style="display:flex;flex-wrap:wrap;align-items:center;gap:3px 18px;width:${W - 40}px;padding-left:22px">${opts.map(([x, ok]) => `<div data-svb-answer="${ok ? 'right' : 'wrong'}" data-s3a-opt="${esc(x)}" style="display:flex;align-items:center;gap:6px">${tickBox(24)}${readLine(x, 16, { maxW: W - 90, space: 10, rowGap: 2 })}</div>`).join('')}</div>`;
      return { left: qLine, below: ans, right: q.sec, item: q.q, attrs: `data-s3b-sec="${esc(q.sec)}"` };
    } else ans = writeRows(1, leftW - 4, 46);
    return { left: qLine + ans, right: q.sec, item: q.q, attrs: `data-s3b-sec="${esc(q.sec)}"` };
  });
  let extra = '';
  if (level === 3) extra = soft(`${head('Förklara två fetstilta ord med egna ord.', 16)}${explainW.map((w) => `<div data-s3a-item="förklara ${esc(w)}" style="display:flex;align-items:flex-end;gap:10px;width:100%"><div style="width:130px">${readLine(w, 17, { bold: [0] })}</div>${writeRows(1, W - 170, 46)}</div>`).join('')}`, 'flex-shrink:0;align-items:flex-start;gap:2px');
  return {
    html: hw(level === 1 ? 'Faktatexten står på nästa sida. Läs den först. Kryssa i rätt svar och mellanrubriken där du hittade svaret.' : 'Faktatexten står på nästa sida. Läs den först. Skriv svaret och kryssa i mellanrubriken där du hittade det.', 16) +
      tickTable('mellanrubrik', sections(ft), rows, { colW }) + extra,
    pages,
    teach: [{ b: 'Så gör ni:', t: 'läs faktatexten tillsammans först. Titta på rubriken, bilden och mellanrubrikerna: vad tror ni att texten handlar om? Fetstilta ord är viktiga ämnesord som förklaras i texten.' },
      facit(qs.map((q, i) => `${i + 1} ${q.right} (${q.sec})`).join('. ') + '.' + (level === 3 ? ' Orden: ' + explainW.map((w) => `${w}, ${ft.defs[w]}`).join('; ') + '.' : ''))],
    meta: { words: [ft.title, ...ft.bold], questions: qs.length },
  };
}

/* ================================================================ G3-761 Innehållsförteckning och register */
const dots = (w) => `<div style="flex:1 1 auto;min-width:20px;border-bottom:3px dotted ${T.grid};margin:0 6px 6px"></div>`;
const tocRow = (name, page, w) => `<div data-s3b-toc="${esc(name)}" data-s3b-page="${page}" style="display:flex;align-items:flex-end;width:${w}px">${readLine(name, 17)}${dots()}${label(String(page), 16)}</div>`;
function tocCard(bk, w) {
  return `<div class="s3a-soft" data-dk-box data-s3b-tocbox="1" style="width:${w}px;padding:8px 14px;display:flex;flex-direction:column;align-items:flex-start;gap:6px">${head('Innehållsförteckning', 17)}${bk.chapters.map(([n, p]) => tocRow(n, p, w - 30)).join('')}${tocRow('Register', bk.registerPage, w - 30)}</div>`;
}
function regCard(bk, w) {
  return `<div class="s3a-soft" data-dk-box data-s3b-regbox="1" style="width:${w}px;padding:8px 14px;display:flex;flex-direction:column;align-items:flex-start;gap:5px">${head('Register', 17)}${bk.register.map(([n, p]) => `<div data-s3b-reg="${esc(n)}" data-s3b-page="${p}" style="display:flex;align-items:flex-end;width:${w - 30}px">${readLine(n, 17)}${dots()}${label(String(p), 16)}</div>`).join('')}</div>`;
}
function register(level, rng, c) {
  const bk = vpick(B.BOOKS, c);
  const toolGroup = (q) => `<div data-svb-one="verktyg ${esc(q.q)}" style="display:flex;flex-direction:column;gap:2px;align-items:flex-start">${['innehållsförteckningen', 'registret'].map((t) => `<div data-svb-answer="${t === q.tool ? 'right' : 'wrong'}" data-s3a-opt="${t}" style="display:flex;align-items:center;gap:5px">${tickBox(24)}${readLine(t, 16)}</div>`).join('')}</div>`;
  // one wording for both kinds: the child decides between a broad topic (innehållsförteckningen) and a single word (registret)
  const chOf = (r) => bk.chapters.filter((ch) => ch[1] <= r[1]).pop();
  const chQ = (ch) => ({ q: `Var kan du läsa om ${ch[2]}?`, page: ch[1], tool: 'innehållsförteckningen', ch: ch[0] });
  const regQ = (r) => ({ q: `Var kan du läsa om ${r[2]}?`, page: r[1], tool: 'registret' });
  let qs;
  if (level === 1) qs = rng.shuffle(bk.chapters.map((ch) => { const r = rng.pick(bk.register.filter((x) => chOf(x) === ch)); return { q: `I vilket kapitel kan du läsa om ${r[2]}? På vilken sida börjar det?`, page: ch[1], tool: 'innehållsförteckningen', ch: ch[0] }; })).concat([{ q: 'Var börjar registret?', page: bk.registerPage, tool: 'innehållsförteckningen' }]);
  else { const k = level === 2 ? 4 : 3; qs = rng.shuffle(rng.sample(bk.chapters, k).map(chQ).concat(rng.sample(bk.register.filter((r) => !bk.noIndexQ.includes(r[0])), k).map(regQ))); }
  const qCard = (q, i) => `<div class="s3a-soft" data-dk-box data-s3a-item="${esc(q.q)}" data-s3b-tool="${q.tool}" style="width:${W}px;padding:3px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex:1 1 auto"><div style="display:flex;align-items:center;gap:8px">${label(String(i + 1), 15, { color: T.teal })}${readLine(q.q, 17, { maxW: level > 1 ? 230 : 560 })}</div><div style="display:flex;align-items:center;gap:10px"><div style="display:flex;align-items:center;gap:6px">${label('sidan', 14, { color: T.teal })}${gapBox(64, 46, String(q.page))}</div>${level > 1 ? toolGroup(q) : ''}</div></div>`;
  let html, pages;
  if (level === 1) {
    html = `<div style="display:flex;align-items:center;gap:14px;width:${W}px">${art(K.cardSign(40))}${readLine(`Faktaboken ${bk.title}`, 20)}</div>` + tocCard(bk, W) + head('Titta i innehållsförteckningen. Skriv sidnumret.', 16) + `<div style="display:flex;flex-direction:column;gap:2px;width:${W}px;flex:1 1 auto">${qs.map(qCard).join('')}</div>`;
  } else {
    pages = textPages(`Faktaboken ${bk.title}`, [{ h: 820, html: `<div style="display:flex;justify-content:space-between;align-items:flex-start;width:${W}px">${tocCard(bk, 320)}${regCard(bk, 330)}</div>` }]);
    const own = level === 3 ? soft(`${head('Skriv tre egna frågor till en kompis. Kompisen letar i boken.', 16)}${writeRows(3, W - 30, 46)}`, 'flex-shrink:0;align-items:flex-start;gap:2px') : '';
    html = head('Faktaboken står på nästa sida. Skriv sidnumret och kryssa i var du letade.', 16) + `<div style="display:flex;flex-direction:column;gap:5px;width:${W}px;flex:1 1 auto">${qs.map(qCard).join('')}</div>` + own;
  }
  return {
    html, ...(pages ? { pages } : {}),
    teach: [{ b: 'Så gör ni:', t: 'titta på en riktig faktabok tillsammans. Innehållsförteckningen står först och visar kapitlen. Registret står sist och visar orden i bokstavsordning med sidan där de står.' },
      facit(qs.map((q, i) => `${i + 1} ${level === 1 && q.ch ? q.ch + ', ' : ''}sidan ${q.page}${level > 1 ? ' (' + q.tool + ')' : ''}`).join(', ') + '.')],
    meta: { words: [bk.title], questions: qs.length },
  };
}

/* ================================================================ G3-762 Söka på nätet med bra sökord */
const LETTERS = ['A', 'B', 'C', 'D', 'E'];
/** a search hit: its title, its address, its first line; big on the pages of hits (one question a page) */
function hitCard(h, letter, w, attrs = '', big = false) {
  const z = big ? [30, 24, 19, 21, 14, 6] : [20, 17, 14, 15, 5, 1];
  return `<div class="s3a-soft" data-dk-box data-s3b-hit="${esc(h[1])}"${attrs ? ' ' + attrs : ''} style="width:${w}px;padding:${z[4]}px 12px;display:flex;align-items:flex-start;gap:12px;background:#FFFFFF">${letter ? `<div data-dk-box style="flex-shrink:0;line-height:0">${readLine(letter, z[0], { color: T.coral })}</div>` : ''}<div style="display:flex;flex-direction:column;align-items:flex-start;gap:${z[5]}px">${label(h[0], z[1], { color: T.teal, attrs: 'data-s3b-hittitle="1"' })}${label(h[1], z[2], { color: T.inkSoft })}${h[2] ? label(h[2], z[3], { wrap: true, width: w - 70, align: 'left' }) : ''}</div></div>`;
}
function sokord(level, rng, c) {
  const set = vpick(B.SEARCH, c);
  const plans = set.map((s) => { const order = rng.shuffle([0, 1, 2, 3, 4]); return { s, order, best: LETTERS[order.indexOf(0)] }; });
  const blocks = plans.map((p, k) => ({ h: 820, html: `<div data-s3b-hits="${k + 1}" style="display:flex;flex-direction:column;justify-content:space-between;height:820px;width:${W}px">${hw(`Fråga ${k + 1}: ${p.s.q}`, 21)}${p.order.map((j, i) => hitCard(p.s.hits[j], LETTERS[i], W, `data-s3b-letter="${LETTERS[i]}"${j === 0 ? ' data-s3b-best="1"' : ''}`, true)).join('')}</div>` }));
  const pages = textPages('Träfflistorna', blocks, { gap: 18, room: 860 });
  const card = (p, k) => {
    let words;
    if (level === 1) words = `<div style="display:flex;align-items:center;gap:8px;width:${W - 24}px">${label('Sökord:', 14, { color: T.teal })}<div style="width:${W - 100}px">${ringGroup('sökord ' + p.s.q, rng.shuffle(p.s.strings.map((x, i) => [x, i === 0])), 16, '', 8)}</div></div>`;
    else words = `<div data-s3b-key="${esc(p.s.key.join(' '))}" style="display:flex;align-items:flex-end;gap:8px">${label('Mina sökord:', 14, { color: T.teal })}${writeRows(1, W - 140, 46)}</div>`;
    const best = `<div style="display:flex;align-items:center;gap:8px">${label('Bästa träffen:', 14, { color: T.teal })}${ringGroup('träff ' + p.s.q, LETTERS.map((l) => [l, l === p.best]), 18, '', 8)}</div>`;
    return `<div class="s3a-soft" data-dk-box data-s3a-item="${esc(p.s.q)}" style="width:${W}px;padding:4px 12px;display:flex;flex-direction:column;align-items:flex-start;gap:3px;flex:1 1 auto;justify-content:space-around"><div style="display:flex;align-items:center;gap:8px">${label(String(k + 1), 15, { color: T.teal })}${readLine(p.s.q, 18)}</div>${words}${best}${level < 3 ? `<div style="display:flex;align-items:flex-end;gap:8px">${label('Varför?', 14, { color: T.teal })}${writeRows(1, W - 110, 46)}</div>` : ''}</div>`;
  };
  let trust = '';
  if (level === 3) {
    const p = plans[rng.int(0, 2)];
    const two = rng.shuffle([[p.s.trust[0], true], [p.s.trust[1], false]]);
    trust = soft(`${head(`Två träffar om frågan ”${p.s.q}” Vilken kan du lita mest på? Kryssa i.`, 15)}<div data-svb-one="lita" style="display:flex;flex-direction:column;gap:4px;width:100%">${two.map(([h, ok]) => `<div data-svb-answer="${ok ? 'right' : 'wrong'}" data-s3a-opt="${esc(h[1])}" style="display:flex;align-items:center;gap:8px">${tickBox(26)}${hitCard(h.length === 2 ? [h[0], h[1], p.s.hits[0][2]] : h, '', W - 70)}</div>`).join('')}</div><div style="display:flex;align-items:flex-end;gap:8px">${label('Varför?', 14, { color: T.teal })}${writeRows(1, W - 110, 46)}</div>`, 'flex-shrink:0;align-items:flex-start;gap:3px', 'data-s3b-trust="1"');
  }
  return {
    html: head(level === 1 ? 'Ringa in de bästa sökorden. Titta i träfflistan och ringa in den bästa träffen.' : 'Skriv bra sökord till frågan. Titta i träfflistan och ringa in den bästa träffen.', 16) + `<div style="display:flex;flex-direction:column;gap:6px;width:${W}px;flex:1 1 auto">${plans.map(card).join('')}</div>` + trust,
    pages,
    teach: [{ b: 'Så gör ni:', t: 'prata om vilka ord i frågan som är viktigast. Det är de orden man söker på. I träfflistan läser man rubriken, adressen och raden under: vilken sida kan ge svaret?' },
      facit(plans.map((p, k) => `${k + 1} ${level === 1 ? p.s.strings[0] : p.s.key.join(', ')}, träff ${p.best}`).join('. ') + '.' + (level === 3 ? ' Lita mest på faktasidan för barn.' : ''))],
    meta: { words: set.map((s) => s.q), best: plans.map((p) => p.best).join('') },
  };
}

/* ================================================================ G3-763 Vem har skrivit texten och varför? */
function avsandare(level, rng, c) {
  const set = vpick(B.SENDERS, c);
  // the advert always stands on the page; one other text (two on levels 2 and 3) stays out
  let order = rng.shuffle(set.texts.map((t, k) => k));
  const out = rng.sample(order.filter((k) => set.texts[k].kind !== 'reklam'), level === 1 ? 1 : 2); order = order.filter((k) => !out.includes(k));
  const froms = set.texts.map((t) => t.from);
  const isFact = (t) => (t.kind === 'faktabok' || t.kind === 'skylt' ? 'ja' : 'nej'); // can you trust everything in it
  // the trust question stands in its own column on the right, so the sender and purpose rows keep their full size
  const card = (t, i) => `<div class="s3a-soft" data-dk-box data-s3a-item="${esc(t.t)}" data-s3b-kind="${t.kind}" data-s3b-why="${t.why}" data-s3b-fact="${isFact(t)}" style="width:${W}px;padding:2px 12px;display:flex;flex-direction:column;align-items:flex-start;gap:2px;flex:1 1 auto;justify-content:space-around">
    ${level < 3 ? `<div style="display:flex;align-items:flex-start;gap:8px">${label(String(i + 1), 15, { color: T.teal })}<div style="background:#FFFFFF;border:2px solid ${T.grid};border-radius:8px;padding:2px 10px">${readLine(t.t, 16, { maxW: W - 80, rowGap: 2 })}</div></div>` : ''}
    <div style="display:flex;align-items:center;gap:6px">${level === 3 ? `<div style="width:58px;flex-shrink:0">${label(`Text ${i + 1}`, 16, { color: T.teal })}</div>` : ''}<div style="display:flex;align-items:center;justify-content:space-between;width:${level === 3 ? W - 88 : W - 24}px"><div style="display:flex;flex-direction:column;align-items:flex-start;gap:3px"><div style="display:flex;align-items:center;gap:8px">${label('Vem?', 14, { color: T.teal })}${ringGroup('vem ' + t.t, froms.map((f) => [f, f === t.from]), 16, '', 6, W - 235)}</div>
    ${level > 1 ? `<div style="display:flex;align-items:center;gap:8px">${label('Varför?', 14, { color: T.teal })}${ringGroup('varför ' + t.t, B.PURPOSES.map((p) => [p, p === t.why]), 16, '', 6, W - 235)}</div>` : ''}</div>
    <div style="display:flex;flex-direction:column;align-items:center;gap:4px;width:136px;flex-shrink:0;border-left:2px dashed ${T.grid};padding-left:6px">${label('Kan man lita på allt i texten?', 14, { color: T.teal, wrap: true, width: 126, align: 'center' })}${ringGroup('fakta ' + t.t, [['ja', isFact(t) === 'ja'], ['nej', isFact(t) === 'nej']], 16, '', 8, 130)}</div></div></div></div>`;
  let extra = '';
  if (level === 3) extra = soft(`${head(`Vad berättar inte reklamen om ${set.ad}? Skriv två saker.`, 15)}${writeRows(2, W - 30, 46)}`, 'flex-shrink:0;align-items:flex-start;gap:2px', 'data-s3b-admissing="1"');
  const texts = order.map((k) => set.texts[k]);
  // level 3: the three texts stand big on a page of their own; the page to ring on names them Text 1-3
  const pages = level === 3 ? textPages('Tre texter', [{ h: 820, html: `<div data-s3b-texts="1" style="display:flex;flex-direction:column;justify-content:space-around;height:820px;width:${W}px">${texts.map((t, i) => `<div class="s3a-soft" data-dk-box data-s3b-textcard="${esc(t.t)}" style="width:${W}px;padding:20px 18px;display:flex;flex-direction:column;align-items:flex-start;gap:8px;background:#FFFFFF">${label(`Text ${i + 1}`, 20, { color: T.teal })}${readLine(t.t, 30, { maxW: W - 40, rowGap: 12 })}</div>`).join('')}</div>` }]) : null;
  return {
    ...(pages ? { pages } : {}),
    html: head(level === 1 ? 'Fyra texter om samma sak. Vem har skrivit? Kan man lita på allt? Ringa in.' : level === 2 ? 'Tre texter om samma sak. Vem har skrivit och varför? Kan man lita på allt? Ringa in.' : 'De tre texterna står på nästa sida. Vem har skrivit och varför? Kan man lita på allt? Ringa in.', 16) + `<div style="display:flex;flex-direction:column;gap:3px;width:${W}px;flex:1 1 auto">${texts.map(card).join('')}</div>` + extra,
    teach: [{ b: 'Så gör ni:', t: 'läs texterna tillsammans. Prata om vem som har skrivit och varför: vill avsändaren sälja något, informera, underhålla eller säga vad hen tycker? Kan man lita på allt som står?' },
      facit(texts.map((t, i) => `${i + 1} ${t.from}${level > 1 ? ', ' + t.why : ''}, lita på allt: ${isFact(t)}`).join('. ') + '.' + (level === 3 ? ` Reklamen berättar inte ${set.adMissing}.` : ''))],
    meta: { words: [set.topic, ...B.PURPOSES], senders: froms.join(', ') },
  };
}

/* ================================================================ G3-764 Stödord */
function noteText(title, paras, under) {
  const maxW = W - 10, capH = 18, rg = 10;
  const blocks = [{ h: lineH(26) + 8, html: readLine(title, 26) }];
  paras.forEach(([t, kws], i) => {
    const idx = []; const want = kws.map((k) => k.toLowerCase());
    t.split(/\s+/).forEach((w, j) => { const p = plain(w); const at = want.indexOf(p); if (at >= 0) { idx.push(j); want[at] = null; } });
    blocks.push({ h: lineH(16) + 6 + textH(t, capH, maxW, rg) + 10, html: `<div data-s3b-stycke="${i + 1}" data-s3b-kw="${esc(kws.join(' '))}" style="display:flex;flex-direction:column;gap:6px;width:${maxW}px">${label(`Stycke ${i + 1}`, 15, { color: T.teal })}${readLine(t, capH, { maxW, rowGap: rg, ...(under ? { underline: idx } : {}) })}</div>` });
  });
  return blocks;
}
/** a mind map: the topic in the middle, n branches (cards with write rows), lines drawn behind */
function mindMap(topic, labels, height) {
  const n = labels.length, cw = n === 3 ? 300 : 232, ch = n === 3 ? 132 : 122;
  const cx = W / 2, cy = height / 2, ow = 190, oh = 70;
  let pos;
  if (n === 3) pos = [[0, 0], [W - cw, 0], [(W - cw) / 2, height - ch]];
  else { const ys = [0, (height - ch) / 2, height - ch]; pos = ys.map((y) => [0, y]).concat(ys.map((y) => [W - cw, y])); }
  const lines = pos.map(([x, y]) => { const tx = x + cw / 2, ty = y + ch / 2; return `<path d="M ${f1(cx)} ${f1(cy)} L ${f1(tx)} ${f1(ty)}" stroke="${T.teal}" stroke-width="4" stroke-linecap="round"/>`; }).join('');
  const cards = pos.map(([x, y], i) => `<div class="s3a-soft" data-dk-box data-s3b-branch="${esc(labels[i])}" style="position:absolute;left:${f1(x)}px;top:${f1(y)}px;width:${cw}px;height:${ch}px;padding:4px 10px;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;background:#FFFFFF">${label(labels[i], 14, { color: T.teal })}${writeRows(2, cw - 24, 46)}</div>`).join('');
  const centre = `<div data-dk-box data-s3b-topic="${esc(topic)}" style="position:absolute;left:${f1(cx - ow / 2)}px;top:${f1(cy - oh / 2)}px;width:${ow}px;height:${oh}px;border:3px solid ${T.coral};border-radius:50%;background:${T.coralSoft};display:flex;align-items:center;justify-content:center">${readLine(topic, 20)}</div>`;
  return `<div data-s3b-map-mind="${n}" style="position:relative;width:${W}px;height:${height}px;flex-shrink:0">${svg(W, height, lines, 'style="position:absolute;left:0;top:0"')}${centre}${cards}</div>`;
}
function stodord(level, rng, c) {
  const nt = vpick(B.NOTES, c);
  const blocks = noteText(nt.title, nt.paras, level === 1);
  if (level === 3) blocks.push({ h: 20, html: '<div style="height:12px"></div>' }, ...noteText(nt.title2, nt.paras2, false));
  const pages = textPages(level === 3 ? 'Två texter' : 'Texten', blocks, { gap: 10 });
  const labels = level === 3 ? ['Text ett, stycke 1', 'Text ett, stycke 2', 'Text ett, stycke 3', 'Text två, stycke 1', 'Text två, stycke 2', 'Text två, stycke 3'] : ['Stycke 1', 'Stycke 2', 'Stycke 3'];
  const map = mindMap(nt.topic, labels, level === 3 ? 440 : 400);
  const retell = soft(`<div style="display:flex;align-items:center;gap:10px;width:100%">${art(K.senseSign('hor', 38))}${head('Berätta för en kompis med hjälp av stödorden. Du som lyssnar kryssar i:', 15)}</div><div style="display:flex;flex-direction:column;align-items:flex-start;gap:4px;width:100%">${['Min kompis berättade om alla stycken.', 'Min kompis tittade bara på stödorden.', 'Jag förstod vad texten handlade om.'].map((t) => tickLabel(t, '', 15)).join('')}</div>`, 'flex-shrink:0;align-items:flex-start;gap:4px');
  return {
    html: head(level === 1 ? 'Läs texten. Skriv de understrukna stödorden i tankekartan.' : level === 2 ? 'Läs texten. Skriv två eller tre stödord för varje stycke i tankekartan.' : 'Läs båda texterna. Skriv stödord för varje stycke i tankekartan.', 16) + map + retell,
    pages,
    teach: [{ b: 'Så gör ni:', t: 'läs ett stycke i taget. Vilka ord är viktigast? Stödord är korta ord som hjälper dig att minnas, inte hela meningar, gärna i grundform: drottning, inte drottningen. Sedan berättar barnen för en kompis med bara stödorden.' },
      facit(nt.paras.map(([, k, b], i) => `Stycke ${i + 1}: ${(b || k).join(', ')}`).join('. ') + (level === 3 ? '. Text två: ' + nt.paras2.map(([, k, b]) => (b || k).join(', ')).join('; ') : '') + '. Andra viktiga ord går också bra.')],
    meta: { words: [nt.topic, ...[].concat(...nt.paras.map((p) => p[1]))] },
  };
}

/* ================================================================ G3-765 Tabeller och diagram */
function birdTable(bd) {
  const cell = (inner, w, headRow) => `<div class="s3b-cell" style="width:${w}px;height:${headRow ? 40 : 42}px;${headRow ? `background:${T.tealSoft};` : ''}">${inner}</div>`;
  const rows = bd.birds.map(([b, g, e]) => `<div data-s3b-row="${b}" data-s3b-vikt="${g}" data-s3b-agg="${e}" style="display:flex">${cell(readLine(b, 17), 200)}${cell(label(`${g} gram`, 16), 150)}${cell(label(String(e), 16), 150)}</div>`).join('');
  return `<div data-dk-box data-s3b-table="1" style="display:flex;flex-direction:column;border:2px solid ${T.ink}">${`<div style="display:flex">${cell(label('Fågel', 15, { head: true }), 200, 1)}${cell(label('Vikt', 15, { head: true }), 150, 1)}${cell(label('Antal ägg', 15, { head: true }), 150, 1)}</div>`}${rows}</div>`;
}
function birdChart(bd) {
  const w = 560, h = 260, left = 40, base = 210, unit = 20;
  const bw = 60, step = (w - left - 20) / bd.seen.length;
  let g = `<path d="M ${left} 10 L ${left} ${base} L ${w - 10} ${base}" fill="none" stroke="${T.ink}" stroke-width="2.5"/>`;
  for (let k = 0; k <= 10; k += 2) g += `<path d="M ${left - 5} ${base - k * unit} L ${w - 10} ${base - k * unit}" stroke="${T.grid}" stroke-width="1"/><text x="${left - 10}" y="${base - k * unit + 5}" text-anchor="end" font-family="Nunito" font-weight="700" font-size="14" fill="${T.ink}">${k}</text>`;
  const bars = bd.seen.map(([b, n], i) => { const x = left + 20 + i * step; return `<rect data-s3b-bar="${n}" data-s3b-bird="${b}" x="${f1(x)}" y="${base - n * unit}" width="${bw}" height="${n * unit}" fill="${[C.codeBlue, C.codeOrange, C.codeGreen, C.codePurple, C.codeYellow][i]}" stroke="${T.ink}" stroke-width="2"/><text x="${f1(x + bw / 2)}" y="${base + 22}" text-anchor="middle" font-family="Nunito" font-weight="700" font-size="15" fill="${T.ink}">${b}</text>`; }).join('');
  return `<div data-dk-box data-s3b-chart="1" style="line-height:0">${svg(w, h - 20, g + bars)}</div>`;
}
function tabell(level, rng, c) {
  const bd = vpick(B.BIRDS, c);
  const maxW = W - 10;
  const blocks = [
    { h: lineH(26) + 10 + bd.text.reduce((a, p) => a + textH(p, 17, maxW, 8) + 10, 0), html: `<div style="display:flex;flex-direction:column;gap:10px;width:${maxW}px">${readLine('Fåglar på vintern', 26)}${bd.text.map((p) => readLine(p, 17, { maxW, rowGap: 8 })).join('')}</div>` },
    { h: 30 + 6 * 42 + 10, html: `<div style="display:flex;flex-direction:column;gap:6px">${label('Tabell: fåglar i Sverige', 16, { head: true })}${birdTable(bd)}</div>` },
    { h: 30 + 240, html: `<div style="display:flex;flex-direction:column;gap:6px">${label(`Diagram: fåglar som klass ${bd.cls} såg vid fågelbordet en morgon`, 16, { head: true })}${birdChart(bd)}</div>` },
  ];
  const pages = textPages('Faktatext, tabell och diagram', blocks, { gap: 18 });
  let qs;
  if (level === 1) qs = rng.sample(bd.qs.tabellen, 6).map((q) => [...q, 'tabellen']);
  else { const odd = rng.int(0, 2); qs = rng.shuffle([].concat(...['texten', 'tabellen', 'diagrammet'].map((k, j) => rng.sample(bd.qs[k], level === 2 ? (j === odd ? 1 : 2) : (j === odd ? 2 : 1)).map((q) => [...q, k])))); }
  const where = (q) => `<div data-svb-one="var ${esc(q[0])}" style="display:flex;gap:10px;align-items:center">${['texten', 'tabellen', 'diagrammet'].map((k) => `<div data-svb-answer="${k === q[2] ? 'right' : 'wrong'}" data-s3a-opt="${k}" style="display:flex;align-items:center;gap:5px">${tickBox(24)}${readLine(k, 16)}</div>`).join('')}</div>`;
  const card = (q, i) => `<div class="s3a-soft" data-dk-box data-s3a-item="${esc(q[0])}" data-s3b-where="${q[2]}" style="width:${W}px;padding:3px 12px;display:flex;flex-direction:column;align-items:flex-start;gap:2px;flex:1 1 auto;justify-content:space-around"><div style="display:flex;align-items:center;gap:8px">${label(String(i + 1), 15, { color: T.teal })}${readLine(q[0], 17, { maxW: W - 60 })}</div>${writeRows(1, W - 40, 46)}${level > 1 ? `<div style="display:flex;align-items:center;gap:8px">${label('Svaret står i', 14, { color: T.teal })}${where(q)}</div>` : ''}</div>`;
  let extra = '';
  if (level === 3) extra = soft(`${head('Skriv en mening till texten med något som diagrammet visar.', 16)}${writeRows(1, W - 30, 46)}`, 'flex-shrink:0;align-items:flex-start;gap:2px');
  return {
    html: hw(level === 1 ? 'Läs tabellen på nästa sida. Skriv svaret.' : 'Läs texten, tabellen och diagrammet på nästa sida. Skriv svaret och kryssa i var det står.', 16) + (level === 1 ? `<div style="display:flex;flex-direction:column;gap:5px;width:${W}px;flex:1 1 auto">${qs.map(card).join('')}</div>` : tickTable('var', ['texten', 'tabellen', 'diagrammet'], qs.map((q, i) => ({ left: `<div style="display:flex;align-items:flex-start;gap:6px">${label(String(i + 1), 15, { color: T.teal })}${readLine(q[0], 16, { maxW: 266 })}</div>`, below: `<div style="padding-left:22px">${writeRows(1, W - 60, 46)}</div>`, right: q[2], item: q[0], attrs: `data-s3b-where="${q[2]}"` })), { colW: 122, gap: 3, rowPad: 1 })) + extra,
    pages,
    teach: [{ b: 'Så gör ni:', t: 'titta på tabellen och diagrammet tillsammans. Vad visar diagrammet som texten inte säger?' },
      facit(qs.map((q, i) => `${i + 1} ${q[1]}${level > 1 ? ' (' + q[2] + ')' : ''}`).join('. ') + '.')],
    meta: { words: bd.birds.map((b) => b[0]), questions: qs.length },
  };
}

/* ================================================================ G3-766 Skriva en faktatext */
function skrivfakta(level, rng, c) {
  const animals = vpick(B.WRITE_ANIMALS, c);
  const pick = soft(`${head('Välj ett djur och skriv en faktatext med egna ord.', 16)}<div style="display:flex;justify-content:space-between;gap:12px;width:100%">${animals.map((a) => `<div data-s3b-choice="${esc(a)}" style="display:flex;align-items:center;gap:6px">${tickBox(26)}${picBox(a, 50)}${readLine(a, 16)}</div>`).join('')}</div>`, 'flex-shrink:0;gap:4px;padding:6px 12px');
  const part = (h, i) => `<div data-s3b-tpart="${i + 1}" style="display:flex;flex-direction:column;align-items:flex-start;gap:0;width:430px">${level === 1 ? `<div style="display:flex;align-items:center;gap:8px;height:46px">${label('Mellanrubrik:', 14, { color: T.teal })}${readLine(h, 19, { color: T.teal })}</div>` : labelRow('Mellanrubrik:', 300, 14, 46)}${writeRows(2, 430, 46)}</div>`;
  const left = `<div style="display:flex;flex-direction:column;gap:6px">${B.WRITE_HEADS.map(part).join('')}</div>`;
  const remember = ['Jag skriver med egna ord.', 'Jag använder ämnesord.', 'Meningarna börjar med stor bokstav och slutar med punkt.'];
  const right = `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:6px;width:225px">${label('Bild', 14, { color: T.teal })}${drawBox(225, level === 3 ? 108 : 150, 'data-s3b-picbox="1"')}${label('Bildtext:', 14, { color: T.teal })}${writeRows(1, 225, 46)}${level === 3 ? labelRow('Källa:', 165, 14, 46) : ''}<div class="s3a-soft" data-dk-box style="width:225px;padding:6px 8px;display:flex;flex-direction:column;align-items:flex-start;gap:4px">${head('Kom ihåg', 15)}${remember.map((t) => `<div style="display:flex;align-items:flex-start;gap:6px">${tickBox(24)}${label(t, 14, { wrap: true, width: 180, align: 'left' })}</div>`).join('')}</div></div>`;
  const tpl = `<div class="s3a-soft" data-dk-box data-s3b-template="1" style="width:${W}px;padding:6px 12px;display:flex;flex-direction:column;align-items:flex-start;gap:4px;flex:1 1 auto;justify-content:space-around">${labelRow('Rubrik:', W - 110, 14, 46)}${labelRow('Inledning:', W - 125, 14, 46)}<div style="display:flex;justify-content:space-between;width:100%">${left}${right}</div></div>`;
  return {
    html: pick + tpl,
    teach: [{ b: 'Så gör ni:', t: `barnen skriver från sina stödord, inte från boken. Inledningen säger vad texten handlar om. ${level === 1 ? 'Mellanrubrikerna är givna.' : 'Barnen hittar på egna mellanrubriker.'}${level === 3 ? ' På raden Källa skriver de var de hittade sina fakta.' : ''}` }],
    meta: { words: animals.concat(level === 1 ? B.WRITE_HEADS : []) },
  };
}

const PAGES = { faktatext, register, sokord, avsandare, stodord, tabell, skrivfakta };
module.exports = { PAGES };
