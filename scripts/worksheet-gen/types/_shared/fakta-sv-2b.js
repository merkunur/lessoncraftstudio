/**
 * fakta-sv-2b.js — the fact and instruction pages of Batch SV-2b (Daily Teaching System Stage F-3, 2026-12-09), Swedish
 * årskurs 2 (the unit «Beskrivande och instruerande texter»):
 *   G2-738 hitta fakta i en faktabok  the contents of a small fact book (Djuren i skogen) and questions; the child
 *                                     finds the page and the answer (the book is printed on the next pages)
 *   G2-739 faktatext i stycken        a fact text about an animal: a title, one paragraph under each subheading, a
 *                                     drawing and its caption, a check list
 *   G2-740 läsa och följa             a folding instruction (a paper hat, a dog face) with a drawing per step
 *   G2-741 skriva en instruktion      the child's own instruction: what it teaches, what you need, the steps with a
 *                                     drawing each
 * Built on kit-sv-2b.js; every word a child reads is within the reading scope of stage 15 (data/literacy/sv-2b.js).
 */
'use strict';
const K = require('./kit-sv-2b.js');
const { B, SVA, W, T, C, esc, f1, label, readLine, writeRows, drawBox, starterRow, tickBox, pic, pill, head, soft, vpick, art, card, gapBox, num, svg, facit } = K;

const signHead = (signSvg, text, size = 16) => `<div style="display:flex;align-items:center;gap:8px;flex-shrink:0">${art(signSvg)}${head(text, size)}</div>`;
const copyNo = (c) => Math.max(1, Number(c && c.variant) || 1);

/* ================================================================ G2-738 the fact book */
function bookPage(p) {
  return `<div data-s2b-bookpage="${p.page}" style="display:flex;flex-direction:column;gap:6px;width:${W}px;box-sizing:border-box;border:2px solid ${T.grid};border-radius:10px;padding:14px 18px;position:relative">
<div style="display:flex;align-items:center;justify-content:space-between;width:100%">${readLine(p.animal, 28)}${label('Sidan ' + p.page, 18, { color: T.teal })}</div>
<div style="display:flex;align-items:center;gap:18px">${pic(p.pic, 120)}${readLine(p.text, 20, { maxW: W - 190, rowGap: 10 })}</div></div>`;
}
function faktabok(level, rng, c) {
  const BK = B.BOOK;
  const toc = soft(`${head('Innehåll', 17)}<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 40px">${BK.pages.map((p) => `<div data-s2b-toc="${p.page}" style="display:flex;align-items:flex-end;gap:8px;width:270px"><div style="width:200px">${readLine(p.animal, 19)}</div>${label(String(p.page), 18)}</div>`).join('')}</div>`, `flex-shrink:0`, `data-s2b-bookname="${esc(BK.title)}"`);
  const n = level === 1 ? 3 : level === 2 ? 5 : 4;
  // the questions: n questions on n different pages, in a fresh order on every copy
  const byPage = {}; BK.questions.forEach((q) => (byPage[q[1]] = byPage[q[1]] || []).push(q));
  const pages = rng.shuffle(Object.keys(byPage)).slice(0, n);
  const qs = pages.map((pg) => rng.sample(byPage[pg], 1)[0]);
  const ansW = W - 40;
  const qRow = (q, i) => `<div data-s2b-item="${esc(q[0])}" data-s2b-page="${q[1]}" style="display:flex;flex-direction:column;align-items:flex-start;gap:2px;width:${W}px;flex-shrink:0"><div style="display:flex;align-items:center;gap:10px;width:100%">${num(i + 1, 17)}${level === 1 ? pic(B.BOOK.pages.find((p) => p.page === q[1]).pic, 50) : ''}<div style="flex:1 1 auto">${readLine(q[0], 18)}</div>${label('Sidan', 15, { color: T.teal })}${gapBox(46, 46, String(q[1]))}</div><div style="padding-left:28px">${writeRows(level === 1 ? 2 : 1, ansW, 48)}</div></div>`;
  const own = level === 3 ? card(`${head('Skriv två egna frågor. Skriv på vilken sida svaret finns.', 15)}${[1, 2].map((i) => `<div data-s2b-own="${i}" style="display:flex;align-items:flex-end;gap:10px">${num(n + i, 17)}${writeRows(1, W - 180, 48)}${label('Sidan', 15, { color: T.teal })}${gapBox(46, 46, 'egen')}</div>`).join('')}`, W, 'auto', '', 'align-items:flex-start;padding:4px 10px;gap:2px', true) : '';
  const book = [BK.pages.slice(0, 3), BK.pages.slice(3)].map((ps, i) => ({ title: i ? BK.title + ', sidan 10 till 14' : BK.title + ', sidan 4 till 8', bodyHtml: `<div data-s2b-book="${i + 1}" style="display:flex;flex-direction:column;gap:20px;width:${W}px;padding-top:8px">${ps.map(bookPage).join('')}</div>` }));
  return {
    html: toc + `<div style="display:flex;flex-direction:column;justify-content:space-between;flex:1 1 auto;gap:4px">${qs.map(qRow).join('')}</div>` + own,
    pages: book,
    teach: [{ b: 'Så gör ni:', t: 'skriv ut faktaboken (de två sidorna efter den här).' },
      { b: 'Faktaboken:', t: 'klipp isär de sex sidorna och häfta ihop dem i sidordning till en liten bok. Då behöver barnen innehållet för att hitta rätt sida.', off: true },
      { b: 'Prata om:', t: 'i en faktabok behöver man inte läsa allt. Innehållet visar var man ska leta. Leta efter ett viktigt ord i frågan, till exempel ugglan, och läs bara den sidan.', off: true },
      facit(qs.map((q, i) => `${i + 1} sidan ${q[1]}, ${q[2]}`).join('; ') + '.')],
    meta: { words: [BK.title], text: BK.title, pages: qs.map((q) => q[1]) },
  };
}

/* ================================================================ G2-739 fact text in paragraphs */
function faktatext(level, rng, c) {
  const [picW, name, starters] = vpick(B.FACT_ANIMALS, c);
  const sideW = 214, mainW = W - sideW - 12;
  const para = (i) => {
    const sub = level === 3 ? `<div style="display:flex;align-items:flex-end;gap:8px">${label('Underrubrik:', 14, { color: T.teal })}${writeRows(1, mainW - 130, 46)}</div>` : head(B.FACT_HEADS[i], 16);
    const body = level === 1 ? starterRow(starters[i], mainW - 22, 48, 18) + writeRows(1, mainW - 22, 48) : writeRows(level === 2 ? 3 : 2, mainW - 22, level === 3 ? 46 : 48);
    return card(sub + body, mainW, 'auto', `data-s2b-item="stycke ${i + 1}"`, `align-items:flex-start;padding:${level === 3 ? 2 : 4}px 10px;gap:2px;flex:1 1 auto`, true);
  };
  const paras = [0, 1, 2].map(para).concat(level === 3 ? [card(`<div style="display:flex;align-items:flex-end;gap:8px">${label('Något spännande:', 14, { color: T.teal })}${writeRows(1, mainW - 160, 46)}</div>${writeRows(2, mainW - 22, 46)}`, mainW, 'auto', 'data-s2b-item="stycke 4"', 'align-items:flex-start;padding:4px 10px;gap:2px;flex:1 1 auto', true)] : []);
  const remember = card(`${head('Kom ihåg', 15)}${B.FACT_REMEMBER.map(([k, t]) => `<div data-s2b-remember="${k}" style="display:flex;align-items:center;gap:8px;width:100%">${tickBox(28)}${label(t, 15)}</div>`).join('')}`, sideW, 'auto', 'data-s2b-checklist="1"', 'align-items:flex-start;padding:5px 10px;gap:5px');
  const side = `<div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:${sideW}px;flex-shrink:0">${drawBox(sideW, level === 3 ? 130 : 160, 'data-svb-landscape="1"')}${label('Bildtext:', 14, { color: T.teal })}${writeRows(level === 3 ? 1 : 2, sideW, 48)}${remember}</div>`;
  const top = `<div style="display:flex;align-items:center;gap:12px;width:${W}px;flex-shrink:0">${pic(picW, level === 3 ? 50 : 64)}<div style="display:flex;align-items:flex-end;gap:8px;margin-left:auto">${label('Rubrik:', 15, { color: T.teal })}${writeRows(1, W - 170, 48)}</div></div>`;
  const inBook = B.BOOK.pages.some((p) => p.pic === picW);
  return {
    html: top + `<div style="display:flex;gap:12px;width:${W}px;flex:1 1 auto"><div style="display:flex;flex-direction:column;gap:${level === 3 ? 6 : 8}px;width:${mainW}px">${paras.join('')}</div>${side}</div>`,
    teach: [{ b: 'Så gör ni:', t: `låt barnen läsa om ${name.toLowerCase()} i en faktabok först.` },
      ...(inBook ? [{ b: 'Faktabok:', t: `till exempel i Djuren i skogen (bladet Hitta fakta i en faktabok).`, off: true }] : []),
      { b: 'Stycken:', t: 'varje stycke handlar om en sak och får en underrubrik. En faktatext berättar om hur det är, inte om något som hände en gång.', off: true },
      { b: 'Bildtexten:', t: 'säger vad bilden visar, till exempel: Räven har en lång, yvig svans.', off: true }],
    meta: { words: [name], text: name, animal: picW },
  };
}

/* ================================================================ G2-740 the folding drawings */
const INK = T.ink, PAPER = '#FFFFFF', BACK = T.tealSoft, ARROW = T.teal;
const poly = (pts, fill = PAPER) => `<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="${fill}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
const dashed = (x1, y1, x2, y2) => `<path d="M ${x1} ${y1} L ${x2} ${y2}" stroke="${ARROW}" stroke-width="2" stroke-dasharray="5 4"/>`;
function curveArrow(x1, y1, cx, cy, x2, y2) {
  const dx = x2 - cx, dy = y2 - cy, l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l;
  const a = [x2 - ux * 9 - uy * 5, y2 - uy * 9 + ux * 5], b = [x2 - ux * 9 + uy * 5, y2 - uy * 9 - ux * 5];
  return `<path d="M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}" fill="none" stroke="${ARROW}" stroke-width="2.6" stroke-linecap="round"/><path d="M ${f1(a[0])} ${f1(a[1])} L ${x2} ${y2} L ${f1(b[0])} ${f1(b[1])}" fill="none" stroke="${ARROW}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
}
const turnArrow = (x, y) => curveArrow(x - 12, y + 6, x, y - 22, x + 12, y + 6);
const hatTop = [[60, 15], [100, 55], [20, 55]];
const FOLD_ART = {
  h1: `<rect x="29" y="6" width="62" height="88" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>${dashed(29, 50, 91, 50)}${curveArrow(97, 10, 118, 50, 97, 88)}`,
  h2: `<rect x="20" y="15" width="80" height="70" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>${dashed(60, 15, 20, 55)}${dashed(60, 15, 100, 55)}${curveArrow(16, 22, 18, 44, 40, 42)}${curveArrow(104, 22, 102, 44, 80, 42)}`,
  h3: `${poly([[60, 15], [100, 55], [100, 85], [20, 85], [20, 55]])}<path d="M 60 15 L 60 55 M 20 55 L 100 55" stroke="${INK}" stroke-width="1.6"/>${dashed(20, 62, 100, 62)}${curveArrow(30, 82, 8, 62, 30, 44)}`,
  h4: `<rect x="20" y="55" width="80" height="30" fill="${BACK}" stroke="${INK}" stroke-width="2"/>${poly(hatTop)}<rect x="20" y="40" width="80" height="16" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>${turnArrow(104, 22)}`,
  h5: `${poly([[60, 12], [98, 58], [22, 58]])}<rect x="16" y="50" width="88" height="18" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>`,
  d1: `<rect x="25" y="12" width="70" height="70" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>${dashed(25, 12, 95, 82)}${curveArrow(22, 86, 30, 40, 88, 14)}`,
  d2: `${poly([[12, 20], [108, 20], [60, 88]])}${turnArrow(108, 52)}`,
  d3: `${poly([[36, 20], [108, 20], [60, 88], [18, 37]])}${poly([[36, 20], [18, 37], [12, 80]], BACK)}${dashed(36, 20, 18, 37)}`,
  d4: `${poly([[36, 20], [84, 20], [102, 37], [60, 88], [18, 37]])}${poly([[36, 20], [18, 37], [12, 80]], BACK)}${poly([[84, 20], [102, 37], [108, 80]], BACK)}`,
  d5: `${poly([[36, 20], [84, 20], [102, 37], [69, 76], [51, 76], [18, 37]])}${poly([[51, 76], [69, 76], [60, 65]], BACK)}${poly([[36, 20], [18, 37], [12, 80]], BACK)}${poly([[84, 20], [102, 37], [108, 80]], BACK)}<circle cx="47" cy="42" r="3.8" fill="${INK}"/><circle cx="73" cy="42" r="3.8" fill="${INK}"/><ellipse cx="60" cy="58" rx="5.4" ry="3.8" fill="${INK}"/>`,
};
const foldSvg = (key, w = 120, h = 100) => svg(w, h, FOLD_ART[key], `viewBox="0 0 120 100" data-s2b-fold="${key}"`).replace(`viewBox="0 0 ${f1(w)} ${f1(h)}" style`, 'style');

function folja(level, rng, c) {
  const F = vpick(B.FOLD, c);
  const steps = level === 1 ? F.four : F.steps;
  const textW = W - 230;
  const stuff = `<div style="display:flex;align-items:center;gap:10px;flex-shrink:0;width:${W}px">${label('Du behöver:', 15, { color: T.teal })}${readLine(F.stuff.join(' och '), 18)}</div>`;
  const title = `<div style="flex-shrink:0">${readLine(F.title, 26)}</div>`;
  let body, keyText;
  if (level === 2) {
    const order = require('./berattelse-sv-2b.js').notInOrder(rng, steps.length);
    const list = steps.map(([t, k], i) => `<div data-s2b-item="steg ${i + 1}" style="display:flex;align-items:center;gap:10px;width:${W}px">${num(i + 1, 18)}<div style="flex:1 1 auto">${readLine(t, 18, { maxW: W - 90 })}</div>${tickBox(28)}</div>`).join('');
    const pics = `<div data-s2b-pics="1" style="display:flex;justify-content:space-between;width:${W}px;flex-shrink:0">${order.map((i) => `<div data-s2b-picstep="${i + 1}" style="display:flex;flex-direction:column;align-items:center;gap:4px">${art(foldSvg(steps[i][1], 118, 98))}${gapBox(46, 46, String(i + 1))}</div>`).join('')}</div>`;
    body = soft(pics, 'flex-shrink:0;padding:6px 8px') + `<div style="display:flex;flex-direction:column;justify-content:space-around;flex:1 1 auto;gap:4px">${list}</div>`;
    keyText = `bilderna i ordning från vänster: ${order.map((i) => i + 1).join(', ')}.`;
  } else {
    const miss = level === 3 ? 1 + ((copyNo(c) + rng.int(0, 2)) % (steps.length - 1)) : -1;
    const rows = steps.map(([t, k], i) => {
      const text = i === miss ? `<div data-s2b-missing="1" style="display:flex;flex-direction:column;gap:2px">${writeRows(2, textW, 48)}</div>` : readLine(t, 18, { maxW: textW });
      return `<div data-s2b-item="steg ${i + 1}" style="display:flex;align-items:center;gap:12px;width:${W}px;flex-shrink:0">${num(i + 1, 18)}<div style="width:${textW}px">${text}</div>${art(foldSvg(k, 118, 98))}${tickBox(28)}</div>`;
    }).join('');
    body = `<div style="display:flex;flex-direction:column;justify-content:space-between;flex:1 1 auto;gap:4px">${rows}</div>` + (level === 1 ? card(`<div style="display:flex;align-items:center;gap:14px;width:100%">${head('Rita det du har vikt.', 16)}${drawBox(360, 120, '', 'c')}</div>`, W, 'auto', 'data-s2b-item="rita"', 'padding:5px 12px', true) : '');
    keyText = level === 3 ? `steg ${miss + 1}: ${steps[miss][0]}` : `${F.done} är klar efter fyra steg.`;
  }
  return {
    html: title + stuff + body,
    teach: [{ b: 'Så gör ni:', t: `dela ut papper. Barnen viker ${F.done} medan de läser.` },
      { b: 'Prata om:', t: 'en instruktion har en rubrik, en lista på vad man behöver och steg i rätt ordning. Verben står först: vik, vänd, rita. Bilderna visar samma sak som texten.', off: true },
      facit(keyText)],
    meta: { words: [F.title], text: F.title, fold: F.name, steps: steps.map((s) => s[1]) },
  };
}

/* ================================================================ G2-741 writing an instruction */
function instruktion(level, rng, c) {
  const ideas = vpick(B.HOWTO_IDEAS, c);
  const n = level === 1 ? 3 : 5;
  const rowW = level === 1 ? W - 250 : W - 200, boxW = level === 1 ? 190 : 150, boxH = level === 1 ? 130 : level === 2 ? 96 : 76;
  const step = (i) => `<div data-s2b-item="steg ${i + 1}" style="display:flex;align-items:center;gap:10px;width:${W}px;flex-shrink:0">${num(i + 1, 18)}<div style="display:flex;flex-direction:column;gap:2px">${writeRows(2, rowW, level === 3 ? 46 : 48)}</div>${drawBox(boxW, boxH)}</div>`;
  const ideasRow = `<div style="display:flex;align-items:center;gap:8px;flex-shrink:0">${label('Idéer:', 15, { color: T.teal })}${ideas.map((w) => pic(w, 48)).join('')}</div>`;
  const head1 = `<div style="display:flex;align-items:flex-end;gap:10px;flex-shrink:0;width:${W}px">${readLine('Så gör du', 20)}${writeRows(1, W - 390, 48)}<div style="margin-left:auto">${ideasRow}</div></div>`;
  const dot = svg(12, 12, `<circle cx="6" cy="6" r="4.5" fill="${T.teal}"/>`, 'data-s2b-bullet="1"');
  const needW = Math.floor((W - 140) / 3) - 22;
  const need = `<div data-s2b-need="1" style="display:flex;align-items:flex-end;gap:10px;flex-shrink:0;width:${W}px">${label('Du behöver:', 15, { color: T.teal })}${[0, 1, 2].map(() => `<div style="display:flex;align-items:flex-end;gap:6px"><div style="padding-bottom:10px">${art(dot)}</div>${writeRows(1, needW, 48)}</div>`).join('')}</div>`;
  const verbs = level === 1 ? soft(`<div data-s2b-bank="verb" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center">${label('Bra verb:', 15, { color: T.teal })}${B.VERBS.map((v) => pill(v, 17)).join('')}</div>`, 'flex-shrink:0;padding:5px 10px') : '';
  const top = need;
  const tip = level === 3 ? `<div style="display:flex;align-items:flex-end;gap:12px;width:${W}px;flex-shrink:0"><div data-s2b-item="tips" style="display:flex;align-items:flex-end;gap:10px;flex:1 1 auto">${readLine('Tips', 20)}${writeRows(1, W - 440, 48)}</div>${card(`<div style="display:flex;align-items:center;gap:8px"><div style="width:124px;display:flex;flex-direction:column;gap:2px">${head('Så ser det ut', 14)}${head('när det är klart', 14)}</div>${drawBox(190, 70, '', 'c')}</div>`, 346, 'auto', 'data-s2b-item="klart"', 'padding:4px 8px', true)}</div>` : '';
  return {
    html: head1 + top + verbs + `<div style="display:flex;flex-direction:column;justify-content:space-between;flex:1 1 auto;gap:4px">${Array.from({ length: n }, (_, i) => step(i)).join('')}</div>` + tip,
    teach: [{ b: 'Så gör ni:', t: 'barnen väljer något de kan göra, till exempel en smörgås eller en pappershatt.' },
      { b: 'Prata om:', t: 'ett steg börjar ofta med ett verb: ta, lägg, vik. Låt en kompis följa instruktionen. Blev det rätt? Saknades ett steg?', off: true }],
    meta: { words: ideas },
  };
}

const PAGES = { faktabok, faktatext, folja, instruktion };
const makeFaktaSv2bType = (o) => K.makeType(PAGES, o);
module.exports = { makeFaktaSv2bType, PAGES, FOLD_ART };
