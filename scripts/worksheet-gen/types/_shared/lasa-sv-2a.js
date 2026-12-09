/**
 * lasa-sv-2a.js — the reading pages of Batch SV-2a (Daily Teaching System Stage F-3, 2026-12-08), Swedish årskurs 2:
 * reading fluency and the reading strategies of läsfixarna. One mode each:
 *   G2-710 flyt         Läsa med flyt: a text in phrase groups with läsbågar (1: under the whole text, 2: under the first
 *                       half, 3: none), three reading ticks, then the child draws arcs under two sentences
 *   G2-711 spa          Spågumman: three crystal balls — before reading (the title and its picture), after part 1, after
 *                       part 2; the story prints on three pages of its own, handed out one at a time (1: draw, 2: write,
 *                       3: write and say what in the text made you guess)
 *   G2-712 detektiv     Detektiven: a text with marked words; for each, three explanations, one right (1: three words with
 *                       a picture clue, 2: five words, 3: four words and one explained in the child's own words)
 *   G2-713 konstnar     Konstnären: a description to read, colour, size and place words to underline, a frame to draw
 *                       it in (1: four sentences, 2: six, 3: six and two of the child's own)
 *   G2-714 reporter     Reportern: questions on a story (printed on the next page) — is the answer in the text or does
 *                       the child think for itself? (1: four with a picture, 2: six, 3: four and two own questions)
 *   G2-715 cowboy       Cowboyen: the summary of a story in four lassos Vem? Var? Vad hände? Hur slutade det? (1: choose
 *                       among three, 2: key words and three sentences, 3: key words and at most thirty words)
 *   G2-716 forfattare   Författarkort: a card on an author or illustrator (1: the name printed, 2: the child's own choice,
 *                       3: two cards and what is alike and different)
 * Texts: data/literacy/sv-2a-texts.js (stage 11 of the reading scope). Swedish only; themeless; PDF only.
 */
'use strict';
const K = require('./kit-sv-2a.js');
const { split } = require('./ljud-sv-2a.js');

const { B, SVA, W, T, C, esc, f1, label, read, readLine, card, writeRows, drawBox, option, choice, tickBox, tickWith, art, pic, magnifier, thought, crystalBall, svg } = K;
const head = (t, size = 17) => label(t, size, { head: true });
const soft = (inner, extra = '', attrs = '') => `<div class="s2a-soft" data-dk-box${attrs ? ' ' + attrs : ''} style="width:${W}px;padding:8px 12px;display:flex;flex-direction:column;align-items:center;gap:6px;${extra}">${inner}</div>`;
const facit = (t) => ({ b: 'Facit:', t, off: true });
/** copies 1 and 2 of a level never print one text: the text follows the copy (the variant), the rest of the page the seed */
const vpick = (arr, c) => arr[(Math.max(1, Number(c && c.variant) || 1) - 1) % arr.length];
const tickLabel = (t, attrs = '') => `<div${attrs ? ' ' + attrs : ''} style="display:flex;align-items:center;gap:6px;flex-shrink:0">${tickBox(28)}${label(t, 15)}</div>`;

/* ================================================================ a text laid out in lines */
/** groups ("a | b | c") packed into lines no wider than maxW; returns the lines as "|"-joined group strings */
function packGroups(sentences, capH, maxW) {
  const groups = sentences.flatMap((s) => s.split('|').map((g) => g.trim()).filter(Boolean));
  const lines = []; let cur = [];
  for (const g of groups) {
    const t = cur.concat(g).join(' | ');
    if (cur.length && SVA.textSvg(t, { capH }).w > maxW) { lines.push(cur.join(' | ')); cur = [g]; } else cur.push(g);
  }
  if (cur.length) lines.push(cur.join(' | '));
  return lines;
}
/** a story text for its own page: the title and the text, word by word, at the largest cap height that fits */
function storyPage(title, sentences, picWord, attrs = '') {
  const text = sentences.join(' ');
  let capH = 21;
  const words = text.split(/\s+/).length;
  if (words > 110) capH = 19;
  if (words > 140) capH = 18;
  return `<style>${K.CSS}</style><div data-s2a-story="1"${attrs ? ' ' + attrs : ''} style="display:flex;flex-direction:column;align-items:center;gap:14px;width:${W}px;padding-top:4px">` +
    `<div style="display:flex;align-items:center;gap:14px">${picWord ? K.picBox(picWord, 64) : ''}${readLine(title, 26)}</div>` +
    readLine(text, capH, { maxW: W - 10, rowGap: Math.round(capH * 0.75) }) + '</div>';
}

/* ================================================================ G2-710 läsa med flyt */
function flyt(level, rng, c) {
  const t = vpick(B.FLOW.filter((x) => x.text.length >= 8), c);
  // the longest texts (more than ten lines at 21 px) step down to 19 px so the text and the reading arcs stay in their box
  let capH = 21, lines = packGroups(t.text, capH, W - 34);
  if (lines.length > 10) { capH = 19; lines = packGroups(t.text, capH, W - 34); }
  const half = Math.ceil(lines.length / 2);
  const rows = lines.map((l, i) => SVA.readWord(l, { capH, kind: 'sentence', arcs: level === 1 || (level === 2 && i < half) }).html);
  const text = soft(`${readLine(t.title, 26)}<div style="display:flex;flex-direction:column;justify-content:space-around;align-items:flex-start;flex:1 1 auto;width:100%;gap:4px">${rows.join('')}</div>`, 'flex:1 1 auto;align-items:stretch', `data-s2a-flow="${esc(t.title)}"`);
  const ticks = `<div style="display:flex;justify-content:center;gap:28px;width:${W}px;flex-shrink:0">${tickLabel('Läst själv')}${tickLabel('Läst för en kompis')}${tickLabel('Läst med inlevelse')}</div>`;
  const plain = t.text.filter((s) => s.split('|').length >= 3);
  const two = rng.sample(plain, 2).map((s) => `<div style="padding-bottom:22px">${SVA.readWord(s, { capH: SVA.fitText(s, W - 50, 22, 16) || 16, kind: 'sentence' }).html}</div>`);
  const own = soft(`${head('Rita egna läsbågar under meningarna.', 16)}${two.join('')}`, 'flex-shrink:0');
  return {
    html: text + ticks + own,
    teach: [{ b: 'Så gör ni:', t: level === 3 ? 'barnen ritar egna läsbågar under texten innan de läser. Läs gärna högt först, i fraser som hör ihop.' : 'läsbågarna visar vilka ord som läses ihop. Läs texten högt flera gånger, först själv, sedan för en kompis.' },
      { b: 'Läsbågar:', t: 'ett bra sätt är att dela där man tar en liten paus, till exempel före och efter en plats eller en tid.' }],
    meta: { words: [t.title], text: t.title },
  };
}

/* ================================================================ G2-711 Spågumman */
function spa(level, rng, c) {
  const s = vpick(B.PREDICT, c);
  const ball = crystalBall(70, 86);
  const cardOf = (title, i) => {
    let inner;
    if (level === 1) inner = drawBox(470, 90, '', 'c');
    else if (level === 2) inner = writeRows(2, 470, 48);
    else inner = writeRows(1, 470, 48) + label('Det här fick mig att gissa så:', 15, { color: T.teal }) + writeRows(1, 470, 48);
    const check = i < 2 ? `<div style="display:flex;gap:18px">${tickLabel('Det stämde')}${tickLabel('Det stämde inte')}</div>` : '';
    return `<div class="s2a-soft" data-dk-box data-s2a-item="${esc(title)}" style="width:${W}px;flex:1 1 auto;display:flex;align-items:center;gap:12px;padding:6px 10px">${art(ball)}<div style="display:flex;flex-direction:column;align-items:flex-start;gap:4px;flex:1 1 auto;align-self:stretch;justify-content:center">${head(title, 16)}${inner}${check}</div></div>`;
  };
  const top = `<div style="display:flex;align-items:center;gap:14px;flex-shrink:0">${K.picBox(s.pic, 70)}${readLine(s.title, 26)}</div>`;
  const parts = s.parts.map((p, i) => ({ title: `Del ${i + 1}`, bodyHtml: storyPage(s.title, [p], i === 0 ? s.pic : null, `data-s2a-part="${i + 1}"`) }));
  return {
    html: top + cardOf('Före läsningen: vad tror du att texten handlar om?', 0) + cardOf('Efter del 1: vad tror du händer sedan?', 1) + cardOf('Efter del 2: hur tror du att det slutar?', 2),
    pages: parts,
    teach: [{ b: 'Så gör ni:', t: 'skriv ut berättelsen (de tre sidorna efter den här) och dela ut en del i taget. Barnen gissar först, läser sedan och kryssar i om gissningen stämde.' },
      { b: 'Prata om:', t: s.teacher.join(' ') }],
    meta: { words: [s.title], text: s.title },
  };
}

/** the width a text takes when its words are drawn one by one with a gap (as readLine draws them) */
const lineW = (text, capH, space) => { const ws = String(text).split(/\s+/).filter(Boolean); return ws.reduce((a, x) => a + SVA.textSvg(x, { capH }).w, 0) + space * (ws.length - 1); };

/* ================================================================ G2-712 Detektiven */
function detektiv(level, rng, c) {
  const t = vpick(B.DETECT, c);
  const n = level === 2 ? 5 : 3;
  const withPic = t.words.filter((w) => w.pic);
  const pool = level === 1 && withPic.length >= n ? withPic : t.words;
  // level 2: five cards in two rows; a row is as tall as its card with the most lines, and two rows of six lines run into the teacher strip, so draw again until they fit
  const cardLines = (w) => [w.right, ...w.wrong].reduce((a, x) => a + Math.ceil(lineW(x, 16, 9) / (215 - 50)), 0);
  const rowsFit = (ch) => Math.max(...ch.slice(0, 3).map(cardLines)) + Math.max(...ch.slice(3).map(cardLines)) <= 11;
  let chosen = level === 1 && withPic.length < n ? rng.shuffle(withPic.concat(rng.sample(t.words.filter((w) => !w.pic), n - withPic.length))) : rng.sample(pool, n);
  for (let k = 0; level === 2 && !rowsFit(chosen) && k < 60; k++) chosen = rng.sample(pool, n);
  const marked = new Set(chosen.map((w) => w.w));
  const capH = 16;
  const textHtml = `<div data-sv-sentence="${esc(t.text.join(' '))}" style="display:flex;flex-wrap:wrap;align-items:flex-end;column-gap:${Math.round(capH * 0.75)}px;row-gap:${Math.round(capH * 0.55)}px">${t.text.join(' ').split(/\s+/).map((w) => {
    const plain = w.replace(/[.,!?]+$/, '');
    const m = marked.has(plain);
    const punct = w.slice(plain.length);
    if (m) return `<div data-dk-box data-sv-read="${esc(plain)}" data-s2a-marked="1" style="line-height:0;flex-shrink:0;display:flex;align-items:flex-end"><div style="border-bottom:4px solid ${T.coral};padding-bottom:2px">${SVA.textSvg(plain, { capH }).svg}</div>${punct ? `<div style="padding-bottom:6px">${SVA.textSvg(punct, { capH }).svg}</div>` : ''}</div>`;
    return `<div data-dk-box data-sv-read="${esc(plain)}" style="line-height:0;flex-shrink:0">${SVA.textSvg(w, { capH }).svg}</div>`;
  }).join('')}</div>`;
  const textBox = soft(`${readLine(t.title, 22)}${textHtml}`, 'flex-shrink:0;align-items:flex-start;gap:4px;padding:6px 12px');
  const cardW = 215;
  const cards = chosen.map((w) => {
    const opts = rng.shuffle([[w.right, true], ...w.wrong.map((x) => [x, false])]);
    const optHtml = opts.map(([x, ok]) => `<div data-svb-answer="${ok ? 'right' : 'wrong'}" style="display:flex;align-items:center;gap:5px;width:100%">${tickBox(24)}${readLine(x, 16, { maxW: cardW - 50, space: 9, rowGap: 3 })}</div>`).join('');
    const top = `<div style="display:flex;align-items:center;gap:10px">${level === 1 && w.pic ? K.picBox(w.pic, 46) : ''}${read(w.w, 20).html}</div>`;
    return card(top + `<div data-svb-one="ord ${esc(w.w)}" style="display:flex;flex-direction:column;align-items:flex-start;gap:3px;width:100%">${optHtml}</div>`, cardW, 'auto', `data-s2a-item="${esc(w.w)}"`, 'align-items:flex-start;padding:6px 8px;flex:1 1 auto;justify-content:space-around', true);
  });
  const list = (w) => card(`${head('Min ordlista', 16)}${label('Skriv nya ord du lärde dig.', 15)}${writeRows(2, w - 30, 46)}`, w, 'auto', 'data-s2a-wordlist="1"', 'padding:8px 10px;flex:1 1 auto;justify-content:space-around', true);
  let html = textBox + `<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;width:${W}px;flex:1 1 auto">${cards.join('')}${level === 2 ? list(215) : ''}</div>`;
  if (level === 3) html += soft(`${head('Välj ett av orden. Förklara det med egna ord.', 16)}${writeRows(1, W - 30, 46)}${head('Skriv en egen mening med ordet.', 16)}${writeRows(1, W - 30, 46)}`, 'flex-shrink:0;align-items:flex-start;gap:3px;padding:5px 12px');
  if (level === 1) html += list(W);
  return {
    html,
    teach: [{ b: 'Så gör ni:', t: 'barnen ringar in ledtrådar runt ordet och kryssar i förklaringen.' },
      facit(chosen.map((w) => `${w.w}: ${w.right}`).join('; ') + '.')],
    meta: { words: chosen.map((w) => w.w), text: t.title },
  };
}

/* ================================================================ G2-713 Konstnären */
const COLOR_W = new Set(['blå', 'röd', 'röda', 'rött', 'svart', 'svarta', 'gul', 'gula', 'grön', 'gröna', 'vit', 'vita', 'vitt', 'grå', 'brun']);
const SIZE_W = new Set(['stor', 'stora', 'stort', 'liten', 'litet', 'små', 'mindre', 'hög', 'högt', 'höga', 'låg', 'lång', 'långa']);
const PLACE_W = new Set(['i', 'på', 'under', 'bakom', 'framför', 'bredvid', 'ovanför', 'uppe', 'ute']);
function konstnar(level, rng, c) {
  const d = vpick(B.DESCRIBE, c);
  const n = level === 1 ? 4 : 6;
  const sents = d.text.slice(0, n);
  const rows = sents.map((s, i) => `<div style="display:flex;align-items:flex-start;gap:8px"><div style="padding-top:9px;flex-shrink:0">${K.num(i + 1 + '.', 17)}</div>${readLine(s, 19, { maxW: W - 50 })}</div>`);
  const key = `<div style="display:flex;justify-content:center;gap:22px;flex-shrink:0">${[['Färg', C.codeRed], ['Storlek', C.codeBlue], ['Plats', C.codeGreen]].map(([t, c]) => `<div style="display:flex;align-items:center;gap:6px">${K.SVB.colorBox(26, c)}${label(t, 15)}</div>`).join('')}</div>`;
  const textBox = soft(head('Stryk under orden med rätt färg.', 16) + key + `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:6px;width:100%">${rows.join('')}</div>`, 'flex-shrink:0;align-items:center');
  const draw = `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;width:${W}px;flex:1 1 auto">${head('Rita det du har läst.', 16)}${drawBox(W, level === 3 ? 110 : 150, 'data-s2a-draw="1"', 'c')}</div>`;
  const own = level === 3 ? soft(`${head('Skriv två egna meningar om något mer som finns på bilden.', 16)}${writeRows(2, W - 30, 48)}`, 'flex-shrink:0;align-items:flex-start') : '';
  const marks = sents.map((s, i) => {
    const ws = s.replace(/[.,!?]/g, '').split(/\s+/);
    const pick = (set) => ws.filter((w) => set.has(w.toLowerCase()));
    // the place is the whole phrase (framför soffan), as the bank gives it
    const places = d.place.filter((p) => s.toLowerCase().includes(p.toLowerCase()));
    return `${i + 1}. färg: ${pick(COLOR_W).join(', ') || '–'}; storlek: ${pick(SIZE_W).join(', ') || '–'}; plats: ${places.join(', ') || '–'}`;
  });
  return {
    html: textBox + draw + own,
    teach: [{ b: 'Så gör ni:', t: 'Konstnären gör bilder i huvudet. Läs en mening i taget, stryk under färg, storlek och plats, och rita sedan det du ser.' },
      ...(sents.some((s) => /(?<!\p{L})rund(?!\p{L})/iu.test(s)) ? [{ b: 'Obs:', t: 'Rund är en form, inte en storlek – den stryks inte under.' }] : []), { b: 'Facit:', t: marks.join(' / '), off: true }],
    meta: { words: [d.title], text: d.title },
  };
}

/* ================================================================ G2-714 Reportern */
function reporter(level, rng, c) {
  const s = vpick(B.STORIES, c);
  const textQ = s.q.filter((q) => q.kind === 'text'), thinkQ = s.q.filter((q) => q.kind === 'think');
  const n = level === 1 ? 4 : level === 2 ? 6 : 4;
  const qs = level === 1
    ? (() => { const pq = s.q.filter((q) => q.pic); const a = split(rng, pq.filter((q) => q.kind === 'text'), pq.filter((q) => q.kind === 'think'), 2, 1, 1); return rng.shuffle(a.concat(split(rng, textQ.filter((q) => !a.includes(q)), thinkQ.filter((q) => !a.includes(q)), 2, 1, 1))); })()
    // six questions (level 2) fit the page when at most three of them take two lines: draw again until they do
    : (() => { const wraps = (qq) => qq.filter((q) => lineW(q.q, 19, 14) > 440).length; let s = split(rng, textQ, thinkQ, n, 2, level === 2 ? 4 : 2); for (let k = 0; level === 2 && wraps(s) > 3 && k < 40; k++) s = split(rng, textQ, thinkQ, n, 2, 4); return s; })();
  const key = `<div style="display:flex;justify-content:center;gap:30px;flex-shrink:0">${`<div style="display:flex;align-items:center;gap:6px">${art(magnifier(30))}${label('Svaret står i texten.', 15)}</div>`}${`<div style="display:flex;align-items:center;gap:6px">${art(thought(30))}${label('Jag tänker själv.', 15)}</div>`}</div>`;
  const shownPic = new Set();
  const blocks = qs.map((q, i) => {
    const icons = choice('fråga ' + (i + 1), [tickWith(magnifier(26), q.kind === 'text'), tickWith(thought(26), q.kind === 'think')], 10);
    // a question's picture once on the page (two questions about the fish show the fish once)
    const picHtml = level === 1 && q.pic && !shownPic.has(q.pic) ? (shownPic.add(q.pic), K.picBox(q.pic, 48)) : '';
    return `<div class="s2a-soft" data-dk-box data-s2a-item="${esc(q.q)}" data-s2a-kind="${q.kind}" style="width:${W}px;flex:1 1 auto;display:flex;flex-direction:column;justify-content:center;gap:2px;padding:3px 10px"><div style="display:flex;align-items:center;gap:10px">${K.num(i + 1 + '.', 17)}${picHtml}${readLine(q.q, K.fitCap(q.q, W - (picHtml ? 250 : 200), 19, 16))}<div style="flex:1 1 auto"></div>${icons}</div>${writeRows(1, W - 30, 46)}</div>`;
  });
  const own = level === 3 ? soft(`${head('Skriv en egen fråga där svaret står i texten.', 16)}${writeRows(1, W - 30, 48)}${head('Skriv en egen fråga där man måste tänka själv.', 16)}${writeRows(1, W - 30, 48)}`, 'flex-shrink:0;align-items:flex-start') : '';
  return {
    html: key + blocks.join('') + own,
    pages: [{ title: s.title, bodyHtml: storyPage(s.title, s.text, s.pic, 'data-s2a-storypage="1"') }],
    teach: [{ b: 'Så gör ni:', t: 'berättelsen står på nästa sida. Står svaret i texten (förstoringsglaset) eller måste man tänka själv (tankebubblan)?' },
      facit(qs.map((q, i) => `${i + 1}. ${q.kind === 'text' ? 'står i texten' : 'tänka själv'} (${q.a})`).join('; ') + '.')],
    meta: { words: [s.title], text: s.title },
  };
}

/* ================================================================ G2-715 Cowboyen */
const lassoSvg = (px = 40) => svg(px, px, `<ellipse cx="${f1(px * 0.5)}" cy="${f1(px * 0.36)}" rx="${f1(px * 0.4)}" ry="${f1(px * 0.24)}" fill="none" stroke="${C.codeBrown}" stroke-width="${f1(px * 0.08)}"/><path d="M ${f1(px * 0.5)} ${f1(px * 0.6)} Q ${f1(px * 0.3)} ${f1(px * 0.8)} ${f1(px * 0.55)} ${f1(px * 0.95)}" fill="none" stroke="${C.codeBrown}" stroke-width="${f1(px * 0.08)}" stroke-linecap="round"/>`, 'data-s2a-icon="lasso"');
const FIELDS = [['vem', 'Vem?'], ['var', 'Var?'], ['vad', 'Vad hände?'], ['slut', 'Hur slutade det?']];
function cowboy(level, rng, c) {
  const s = vpick(B.STORIES, c);
  const rows = FIELDS.map(([k, t]) => {
    let inner;
    if (level === 1) { const opts = rng.shuffle(s.lasso[k].map((x, i) => [x, i === 0])); inner = `<div data-svb-one="${esc(t)}" style="display:flex;flex-wrap:wrap;gap:6px 8px;justify-content:flex-start">${opts.map(([x, ok]) => option(x, 17, ok)).join('')}</div>`; }
    else inner = writeRows(1, W - 210, 48);
    return `<div class="s2a-soft" data-dk-box data-s2a-item="${k}" style="width:${W}px;flex:1 1 auto;display:flex;align-items:center;gap:10px;padding:5px 10px">${art(lassoSvg(40))}<div style="width:120px;flex-shrink:0">${head(t, 17)}</div>${inner}</div>`;
  });
  let tail = '';
  if (level === 2) tail = soft(`${head('Skriv en sammanfattning med tre meningar.', 16)}${writeRows(3, W - 30, 48)}`, 'flex-shrink:0;align-items:flex-start');
  if (level === 3) {
    const circles = svg(W - 40, 28, Array.from({ length: 30 }, (_, i) => `<circle cx="${f1(10 + i * ((W - 60) / 29))}" cy="14" r="8" fill="#FFFFFF" stroke="${T.grid}" stroke-width="2"/>`).join(''), 'data-s2a-count="30"');
    tail = soft(`${head('Skriv en sammanfattning med högst trettio ord.', 16)}${label('Fyll i en ring för varje ord du skriver.', 15)}${art(circles)}${writeRows(3, W - 30, 48)}`, 'flex-shrink:0;align-items:flex-start');
  }
  return {
    html: `<div style="display:flex;align-items:center;gap:10px;flex-shrink:0">${label('Läs berättelsen på nästa sida:', 16)}${readLine(s.title, 22)}</div>` + rows.join('') + tail,
    pages: [{ title: s.title, bodyHtml: storyPage(s.title, s.text, s.pic, 'data-s2a-storypage="1"') }],
    teach: [{ b: 'Så gör ni:', t: 'Cowboyen fångar det viktigaste med sin lasso. Barnen läser berättelsen på nästa sida och fyller i vem, var, vad som hände och hur det slutade.' },
      facit(FIELDS.map(([k, t]) => `${t} ${s.lasso[k][0]}`).join('; ') + '.')],
    meta: { words: [s.title], text: s.title },
  };
}

/* ================================================================ G2-716 författarkort */
function authorCard(w, cr, rng) {
  const nameRow = cr ? `<div style="display:flex;align-items:center;gap:8px">${label('Namn:', 16, { color: T.teal })}${label(cr.name, 18)}</div>` : `<div style="display:flex;align-items:flex-end;gap:8px">${label('Namn:', 16, { color: T.teal })}${writeRows(1, w - 90, 48)}</div>`;
  const roles = [['Författare', 'författare'], ['Illustratör', 'illustratör'], ['Både och', 'både']];
  const roleHtml = cr ? `<div data-svb-one="roll ${esc(cr.name)}" style="display:flex;flex-wrap:wrap;gap:6px 14px">${roles.map(([t, k]) => `<div data-svb-answer="${k === cr.role ? 'right' : 'wrong'}" style="display:flex;align-items:center;gap:5px">${tickBox(26)}${label(t, 15)}</div>`).join('')}</div>`
    : `<div style="display:flex;flex-wrap:wrap;gap:6px 14px">${roles.map(([t]) => tickLabel(t)).join('')}</div>`;
  return card(`${nameRow}${label('Skriver, ritar eller gör både och?', 15, { color: T.teal })}${roleHtml}${label('Böcker jag har läst:', 15, { color: T.teal })}${writeRows(w > 400 ? 1 : 2, w - 30, 48)}${label('Rita en figur ur böckerna:', 15, { color: T.teal, wrap: true, width: w - 30 })}${drawBox(w - 30, 90, '', 'c')}`, w, 'auto', `data-s2a-item="${esc(cr ? cr.name : 'eget')}"`, 'align-items:flex-start;padding:8px 12px;flex:1 1 auto', true);
}
function forfattare(level, rng, c) {
  const cr = level === 1 ? vpick(B.CREATORS, c) : null;
  const statements = B.CREATOR_STATEMENTS.map((s) => `<div style="display:flex;align-items:center;gap:10px;width:100%">${readLine(s, 18, { maxW: W - 200 })}<div style="flex:1 1 auto"></div>${tickLabel('Ja')}${tickLabel('Nej')}</div>`);
  let html;
  if (level < 3) html = authorCard(W, cr, rng) + soft(`${head('Vad stämmer om böckerna?', 16)}${statements.join('')}`, 'flex-shrink:0;align-items:flex-start');
  else html = `<div style="display:flex;gap:12px;width:${W}px;flex:1 1 auto">${authorCard(331, null, rng)}${authorCard(331, null, rng)}</div>` +
    soft(`${head('Jämför de två.', 16)}<div style="display:flex;align-items:flex-end;gap:8px">${label('Lika:', 15, { color: T.teal })}${writeRows(1, W - 90, 48)}</div><div style="display:flex;align-items:flex-end;gap:8px">${label('Olika:', 15, { color: T.teal })}${writeRows(1, W - 90, 48)}</div>`, 'flex-shrink:0;align-items:flex-start');
  return {
    html,
    teach: [{ b: 'Så gör ni:', t: cr ? `läs högt ur en bok av ${cr.name}, till exempel ${cr.books.slice(0, -1).map((b) => `”${b}”`).join(', ')} och ”${cr.books[cr.books.length - 1]}”. Barnen fyller i kortet.` : 'barnen väljer en författare eller illustratör som klassen har läst och fyller i kortet. Förslag: Gunilla Bergström, Sven Nordqvist, Astrid Lindgren, Ilon Wikland.' },
      ...(cr ? [{ b: 'Rätt roll:', t: `${cr.name}: ${cr.role === 'både' ? 'både skriver och ritar' : cr.role === 'författare' ? 'skriver (författare)' : 'ritar (illustratör)'}.`, off: true }] : []),
      ...(level < 3 ? [{ b: 'Påståendena:', t: 'Tre påståenden kan ni kontrollera i böckerna. Om böckerna är roliga är barnets egen åsikt.' }] : [])],
    meta: { words: cr ? [cr.name] : ['eget kort'] },
  };
}

const PAGES = { flyt, spa, detektiv, konstnar, reporter, cowboy, forfattare };
const makeLasaSv2aType = (o) => K.makeType(PAGES, o);
module.exports = { makeLasaSv2aType, PAGES, packGroups, storyPage, COLOR_W, SIZE_W, PLACE_W };
