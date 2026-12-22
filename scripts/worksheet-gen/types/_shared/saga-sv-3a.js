/**
 * saga-sv-3a.js — the pages of tales, myths, poems, authors and comics of Batch SV-3a (Daily Teaching System Stage F-3,
 * 2026-12-09), Swedish årskurs 3. One mode each:
 *   G3-751 folksaga    Folksagans kännetecken: a folk tale on a page of its own; the traits (Det var en gång, tre av något,
 *                      gott och ont, trolldom, lyckligt slut), each a sign and a colour to underline in (1: three traits,
 *                      2: all five, 3: two tales and what is different)
 *   G3-752 varlden     Sagor från olika delar av världen: Askungen and Rodopis (Egypt) on pages of their own; a Venn
 *                      diagram (bara Askungen, båda, bara Rodopis); 1: six sentences to cut out and glue (how many go to
 *                      each part varies), 2: own words, 3: own words and the favourite
 *   G3-753 egensaga    Skriva en egen saga: the planner (hjälte, motståndare, plats, magiskt föremål, tre försök; 1: pictures
 *                      to ring, 2: written, 3: and a replik and the place described); the tale is written on a page of its
 *                      own with the openings and endings of a tale
 *   G3-754 myter       Nordiska myter, Tor, Oden och Loke: a myth on a page of its own; the cards of the three gods (1: nine
 *                      facts to mark T, O or L, 2: the cards filled in, 3: and an own myth); what the myth explains
 *   G3-755 dikter      Dikter, rim, rytm och bilder: a rhyming poem (1) or a rhyming and a free poem (2-3); the rhyme words to
 *                      ring, the claps of line 1, the image to draw; 2: which poem rhymes and what is alike, 3: the favourite
 *   G3-756 egendikt    Skriva en egen dikt: 1: an acrostic of the child's own name (an example that varies by copy), 2: a
 *                      five-line poem about winter with a word bank, 3: a four-line poem that rhymes, with rhyme words
 *   G3-757 forfattare  Astrid Lindgren och Elsa Beskow: the author portrait (1: from a fact box, 2: from a fact text, 3: both
 *                      authors compared), a timeline 1870-2030 with an author of today (Martin Widmark)
 *   G3-758 serier      Serier och bilderböcker: a comic to read; speech bubbles, thought bubbles and sound words to ring in
 *                      three colours (how many of each varies); 1: two empty bubbles to write in, 2-3: an own comic on a
 *                      page of its own (3: with a thought bubble and a sound word)
 * Texts: data/literacy/sv-3a-texts.js. Swedish only; themeless; PDF only.
 */
'use strict';
const K = require('./kit-sv-3a.js');
const ART = require('./sv-b-art.js');
const { swatch } = require('./ord-sv-3a.js');
const { choiceRows } = require('./lasa-sv-3a.js');

const { B, SVA, W, T, C, KEY, esc, f1, label, readLine, writeRows, drawBox, tickBox, glueBox, cutPiece, starterRow, art, head, soft, facit, vpick, option, pill, gapBox, svg, dashRow, pic, picBox, storyPages, lineW } = K;

/* ================================================================ G3-751 Folksagans kännetecken */
/** a trait's sentence for the key; three sentences (three sons) are named by their first words */
const traitText = (s) => (Array.isArray(s) ? s.map((x) => x.split(' ').slice(0, 3).join(' ') + ' …').join(' ') : s);
const TRAITS = [['gang', 'Börjar med Det var en gång', 'blå'], ['tre', 'Något finns det tre av', 'röd'], ['gottont', 'Gott och ont', 'lila'], ['trolldom', 'Trolldom', 'gul'], ['slut', 'Lyckligt slut', 'grön']];
function folksaga(level, rng, c) {
  const v = Math.max(1, Number(c && c.variant) || 1);
  const tales = level === 3 ? [B.TALES[(v - 1) % 2], B.TALES[v % 2]] : [vpick(B.TALES, c)];
  // level 1: Det var en gång and two of the other four, drawn once for the page
  const keep = level === 1 ? rng.sample(['tre', 'gottont', 'trolldom', 'slut'], 2).concat('gang') : null;
  const traits = level === 1 ? TRAITS.filter((t) => keep.includes(t[0])) : TRAITS;
  const rows = traits.map(([k, n, col]) => `<div data-s3a-item="${k}" style="display:flex;align-items:center;gap:8px;width:100%">${swatch(KEY[col], 26)}${art(K.traitSign(k, 32))}<div style="width:190px">${label(n, 15, { wrap: true, width: 190 })}</div>${writeRows(1, W - 300, 46)}</div>`).join('');
  const list = soft(`${head(level === 3 ? `Kännetecknen i sagan ${tales[0].title}` : 'Stryk under med färgen och skriv vad du hittade.', 16)}${rows}`, `${level === 3 ? 'flex-shrink:0' : 'flex:1 1 auto'};align-items:flex-start;justify-content:space-around;gap:3px`);
  let cmp = '';
  if (level === 3) {
    cmp = soft(`${head(`Jämför med sagan ${tales[1].title}. Vad är olika?`, 16)}${[['Tre av något', 'tre'], ['Trolldom', 'trolldom'], ['Den eller de onda', 'gottont']].map(([n, k]) => `<div style="display:flex;align-items:center;gap:8px;width:100%">${art(K.traitSign(k, 28))}<div style="width:150px">${label(n, 15)}</div>${writeRows(1, W - 230, 46)}</div>`).join('')}${K.labelRow('Det här är mest olika', W - 230)}`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around;gap:3px');
  }
  const intro = soft(`<div style="display:flex;align-items:center;gap:12px">${art(K.traitSign('gang', 40))}${label('En folksaga berättades muntligt i hundratals år innan någon skrev ner den.', 15, { wrap: true, width: 520 })}</div>`, 'flex-shrink:0;padding:6px 12px');
  return {
    html: intro + list + cmp,
    pages: [].concat(...tales.map((t) => storyPages(t.title, t.text, { capH: 18, title: 'Sagan' + (level === 3 ? ' ' + t.title : '') }))),
    teach: [{ b: 'Så gör ni:', t: 'läs sagan tillsammans. Barnen letar efter kännetecknen och stryker under med färgen vid tecknet. Prata om varför tre är ett vanligt tal i sagor.' },
      facit(tales.map((t) => `${level === 3 ? t.title + ': ' : ''}${traits.map(([k, n]) => `${n[0].toLowerCase() + n.slice(1)}: ${traitText(t.traits[k])}`).join(' ')}${level === 3 ? ` (tre: ${t.three}; trolldom: ${t.magic}; ond: ${t.evil})` : ''}`).join(' '))],
    meta: { words: tales.map((t) => t.title), text: tales.map((t) => t.title).join(' '), traits: traits.map((t) => t[0]).join(',') },
  };
}

/* ================================================================ G3-752 Sagor från olika delar av världen */
const REGIONS = [['askungen', 'Bara Askungen'], ['bada', 'Båda'], ['rodopis', 'Bara Rodopis']];
const STRIP_H = 120; // a strip to cut out: 5.3 × 3.2 cm, up to four lines of text with room to the cut line
const VCOUNTS = [[2, 2, 2], [3, 1, 2], [2, 1, 3], [1, 3, 2], [2, 3, 1], [3, 2, 1], [1, 2, 3]];
function venn(inner, h, mid) {
  const w = W;
  const sv = svg(w, h, `<ellipse cx="${f1(w * 0.34)}" cy="${f1(h / 2 + 12)}" rx="${f1(w * 0.33)}" ry="${f1(h / 2 - 16)}" fill="${T.tealSoft}" fill-opacity="0.5" stroke="${T.teal}" stroke-width="3"/><ellipse cx="${f1(w * 0.66)}" cy="${f1(h / 2 + 12)}" rx="${f1(w * 0.33)}" ry="${f1(h / 2 - 16)}" fill="${T.coralSoft}" fill-opacity="0.5" stroke="${T.coral}" stroke-width="3"/>`, 'style="position:absolute;left:0;top:0;display:block"');
  // the glue boxes let the two circles show through, so the child sees which circle a box lies in
  return `<div data-dk-box data-s3a-venn="1" style="position:relative;width:${w}px;height:${h}px;flex-shrink:0"><style>[data-s3a-venn] [data-s3a-glue]{background:transparent}</style>${sv}<div style="position:absolute;left:0;top:0;width:${w}px;height:${h}px;display:flex;justify-content:space-between;align-items:${mid ? 'center' : 'flex-start'};padding:${mid ? '0 44px' : '4px 30px 0'};box-sizing:border-box">${inner}</div></div>`;
}
function varlden(level, rng, c) {
  const v = Math.max(1, Number(c && c.variant) || 1);
  const counts = rng.pick(VCOUNTS);
  const chosen = [].concat(...REGIONS.map(([k], i) => rng.sample(B.VENN.filter((s) => s[1] === k), counts[i])));
  // the pieces to cut out never come in the diagram's order (Askungen, both, Rodopis)
  const RO = REGIONS.map((r) => r[0]);
  let pieces;
  do pieces = rng.shuffle(chosen); while (pieces.every((p, i) => i === 0 || RO.indexOf(pieces[i - 1][1]) <= RO.indexOf(p[1])));
  const colW = 205;
  let inner;
  if (level === 1) inner = REGIONS.map(([k, n]) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;width:${colW}px">${label(n, 16, { head: true })}${glueBox(colW, 3 * STRIP_H + 24, `data-s3a-glue="3" data-s3a-region="${k}"`)}</div>`).join('');
  else inner = REGIONS.map(([k, n]) => `<div style="display:flex;flex-direction:column;align-items:center;gap:2px;width:${colW}px">${label(n, 16, { head: true })}${writeRows(level === 3 ? 3 : 4, colW - 8, 46)}</div>`).join('');
  const vh = level === 3 ? 330 : level === 2 ? 470 : 440;
  const names = soft(`<div style="display:flex;justify-content:space-around;width:100%;align-items:center">${['Askungen', 'Rodopis'].map((nm, i) => `<div style="display:flex;align-items:center;gap:8px">${art(svg(26, 26, `<circle cx="13" cy="13" r="11" fill="${i ? T.coralSoft : T.tealSoft}" stroke="${i ? T.coral : T.teal}" stroke-width="3"/>`))}${readLine(nm, 22)}${label(i ? 'från Egypten' : 'från Europa', 15)}</div>`).join('')}</div>`, 'flex-shrink:0;padding:6px 12px');
  const ex = level > 1 ? rng.pick(B.VENN) : null;
  const exRow = ex ? soft(`<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">${label('Till exempel:', 15, { color: T.teal })}${readLine(ex[0], 16)}${label('Det hör till', 15)}${label(REGIONS.find((r) => r[0] === ex[1])[1], 15, { head: true })}</div>`, 'flex-shrink:0;padding:4px 10px') : '';
  const fav = level === 3 ? soft(`${head('Vilken saga tycker du bäst om? Varför?', 16)}${writeRows(2, W - 30, 48)}`, 'flex-shrink:0;align-items:flex-start;gap:2px') : '';
  const pages = [...storyPages('Askungen', B.ASKUNGEN, { capH: 18, title: 'Sagan om Askungen' }), ...storyPages('Rodopis', B.RODOPIS, { capH: 18, title: 'Sagan om Rodopis' })];
  if (level === 1) pages.push({ title: 'Klipp ut meningarna', bodyHtml: `<style>${SVA.CSS}${K.CSS}</style><div data-s3a-cutpage="1" style="display:flex;flex-wrap:wrap;gap:14px;justify-content:center;width:${W}px;padding-top:10px">${pieces.map((p) => cutPiece(readLine(p[0], 16, { maxW: colW - 34, rowGap: 3, justify: 'center' }), colW - 6, STRIP_H, `data-s3a-piece="${esc(p[0])}" data-s3a-region="${p[1]}"`)).join('')}</div>` });
  return {
    html: names + head(level === 1 ? 'Klistra meningarna på rätt plats.' : 'Skriv med egna ord på rätt plats.', 16) + exRow + venn(inner, vh, level > 1) + fav,
    pages,
    teach: [{ b: 'Så gör ni:', t: `läs båda sagorna. Sagor om en flicka som hittas tack vare en sko finns över hela världen. Sagan om Rodopis skrevs ner av greken Strabon för över tvåtusen år sedan. Här berättas den som i en nyare återberättelse.${level === 1 ? ' Barnen klipper ut meningarna och klistrar dem i diagrammet.' : ''}` },
      facit(level === 1 ? REGIONS.map(([k, n]) => `${n}: ${chosen.filter((s) => s[1] === k).map((s) => s[0]).join(' ')}`).join(' ') : 'Bara Askungen: till exempel styvmor, god fe, balen, klockan tolv. Bara Rodopis: till exempel slav i Egypten, falken, skor av rött guld, farao. Båda: andra är elaka mot henne, skon passar bara henne, de letar i hela landet, hon gifter sig.')],
    meta: { words: ['Askungen', 'Rodopis'], text: 'Askungen och Rodopis', counts: REGIONS.map(([k]) => chosen.filter((s) => s[1] === k).length) },
  };
}

/* ================================================================ G3-753 Skriva en egen saga */
function sagaWritePage() {
  const bank = `<div style="display:flex;flex-direction:column;gap:6px;width:${W}px"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">${label('Börja så', 15, { head: true })}${B.SAGA_OPEN.map((w) => pill(w, 16)).join('')}</div><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">${label('Sluta så', 15, { head: true })}${B.SAGA_END.map((w) => pill(w, 16)).join('')}</div></div>`;
  return { title: 'Min saga', bodyHtml: `<style>${SVA.CSS}${K.CSS}</style><div data-s3a-writepage="1" style="display:flex;flex-direction:column;gap:6px;width:${W}px;padding-top:4px">${bank}<div style="display:flex;align-items:flex-end;gap:10px">${label('Titel', 16, { head: true })}${writeRows(1, 480, 48)}</div>${writeRows(10, W, 48)}</div>` };
}
function egensaga(level, rng, c) {
  const pick = (arr) => vpick(arr, c);
  const ROWS = [['Hjälte', pick(B.HEROES)], ['Motståndare', pick(B.ENEMIES)], ['Plats', pick(B.PLACES)], ['Magiskt föremål', pick(B.OBJECTS)]];
  let planner;
  if (level === 1) planner = soft(`${head('Ringa in en bild på varje rad.', 16)}${ROWS.map(([n, ws]) => `<div data-s3a-item="${esc(n)}" style="display:flex;align-items:center;gap:14px;width:100%"><div style="width:150px">${label(n, 16, { head: true })}</div>${ws.map((w) => `<div style="display:flex;flex-direction:column;align-items:center;gap:2px">${picBox(w, 78)}${readLine(w, 16)}</div>`).join('')}</div>`).join('')}`, 'flex-shrink:0;align-items:flex-start;gap:4px');
  else planner = soft(`${head('Planera sagan.', 16)}${ROWS.map(([n]) => `<div data-s3a-item="${esc(n)}" style="display:flex;align-items:flex-end;gap:10px;width:100%"><div style="width:150px">${label(n, 16, { head: true })}</div>${writeRows(1, W - 190, 46)}</div>`).join('')}`, 'flex-shrink:0;align-items:flex-start;gap:3px');
  const ideas = level > 1 ? soft(`<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center">${label('Idéer', 15, { head: true })}${ROWS.map((r) => pill(r[1][0], 16)).join('')}</div>`, 'flex-shrink:0;padding:4px 10px') : '';
  const tries = soft(`<div style="display:flex;align-items:center;gap:8px">${art(K.traitSign('tre', 30))}${head('Tre försök. Hjälten försöker tre gånger.', 16)}</div>${[1, 2, 3].map((n) => `<div style="display:flex;align-items:flex-end;gap:8px;width:100%">${label(`Försök ${n}`, 15, { color: T.teal })}${writeRows(1, W - 110, 46)}</div>`).join('')}`, `${level === 1 ? 'flex:1 1 auto' : 'flex-shrink:0'};align-items:flex-start;justify-content:space-around;gap:2px`);
  let more = '';
  if (level === 2) more = soft(`${head('Rita hjälten med det magiska föremålet.', 16)}${drawBox(W - 30, 130, '', 'c')}`, 'flex:1 1 auto;align-items:flex-start;gap:4px');
  if (level === 3) more = `<div style="display:flex;justify-content:space-between;width:${W}px;flex:1 1 auto">${soft(`${head('En replik i sagan', 16)}${dashRow(306, 46, 20)}${writeRows(2, 306, 46)}`, 'width:330px;align-items:flex-start;justify-content:space-around;gap:2px;padding:6px 12px')}${soft(`${head('Beskriv platsen', 16)}${writeRows(3, 306, 46)}`, 'width:330px;align-items:flex-start;justify-content:space-around;gap:2px;padding:6px 12px')}</div>`;
  return {
    html: planner + ideas + tries + more,
    pages: [sagaWritePage()],
    teach: [{ b: 'Så gör ni:', t: 'barnen planerar sagan här och skriver den på nästa sida, där början och slutet finns att välja bland. Påminn om tre försök, gott och ont, trolldom och ett lyckligt slut.' }],
    meta: { words: [].concat(...ROWS.map((r) => (level === 1 ? r[1] : []))), text: 'egen saga' },
  };
}

/* ================================================================ G3-754 Nordiska myter */
const GODS = ['Tor', 'Oden', 'Loke'];
const FIELDS = [['kan', 'Kan'], ['sak', 'Föremål'], ['ar', 'Är']];
const EXPLAIN_WRONG = ['varför det snöar på vintern', 'varför solen går ner på kvällen', 'varför havet är salt'];
function myter(level, rng, c) {
  const m = vpick(B.MYTHS, c);
  const cardW = 214;
  const godHead = (g) => `<div style="display:flex;align-items:center;gap:8px"><div class="s3a-pill" data-dk-box style="width:44px;height:44px;padding:0">${label(g[0], 20, { head: true })}</div>${readLine(g, 24)}</div>`;
  let gods, factsFacit = '';
  if (level === 1) {
    const facts = rng.shuffle([].concat(...GODS.map((g) => FIELDS.map(([k]) => [B.GODS[g][k], g]))));
    gods = soft(`<div style="display:flex;justify-content:space-around;width:100%">${GODS.map(godHead).join('')}</div>${head('Vem passar det till? Skriv T, O eller L i rutan.', 16)}<div style="display:grid;grid-template-columns:repeat(3,${cardW}px);gap:8px 9px">${facts.map(([t, g]) => `<div class="s3a-soft" data-dk-box data-s3a-item="${esc(t)}" data-s3a-god="${g}" style="width:${cardW}px;padding:6px 8px;display:flex;align-items:center;justify-content:space-between;gap:6px;background:#FFFFFF">${readLine(t, 16, { maxW: cardW - 70, rowGap: 3 })}${gapBox(46, 46, g[0])}</div>`).join('')}</div>`, 'flex:1 1 auto;justify-content:space-around;gap:6px');
    factsFacit = facts.map(([t, g]) => `${t} ${g[0]}`).join(', ') + '.';
  } else {
    gods = `<div style="display:flex;justify-content:space-between;width:${W}px;${level === 2 ? 'flex:1 1 auto' : 'flex-shrink:0'}">${GODS.map((g) => `<div class="s3a-soft" data-dk-box data-s3a-item="${g}" style="width:${cardW}px;padding:6px 8px;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-around;gap:3px">${godHead(g)}${FIELDS.map(([k, n]) => `${label(n, 15, { color: T.teal })}${writeRows(1, cardW - 16, 46)}`).join('')}</div>`).join('')}</div>`;
    factsFacit = GODS.map((g) => `${g}: ${B.GODS[g].kan}, ${B.GODS[g].sak}, ${B.GODS[g].ar}.`).join(' ');
  }
  const right = m.explains.replace(/^Myten förklarar /, '').replace(/\.$/, '');
  const explain = level === 1
    ? soft(`${head('Vad förklarar myten? Kryssa i.', 16)}<div data-s3a-item="förklarar">${choiceRows('förklarar', rng.shuffle([[right, true], ...rng.sample(EXPLAIN_WRONG, 2).map((x) => [x, false])]), 17, W - 40)}</div>`, 'flex-shrink:0;align-items:flex-start;gap:3px')
    : soft(`${head('Vad förklarar myten?', 16)}${starterRow('Myten förklarar', W - 30, 48, 18)}`, 'flex-shrink:0;align-items:flex-start;gap:3px');
  const own = level === 3 ? soft(`${head('Skriv en egen myt som förklarar något i naturen.', 16)}${starterRow('Min myt förklarar varför', W - 30, 48, 18)}${writeRows(3, W - 30, 48)}`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around;gap:2px') : '';
  return {
    html: gods + explain + own,
    pages: storyPages(m.title, m.text, { capH: 18, title: 'Myten' }),
    teach: [{ b: 'Så gör ni:', t: 'läs myten tillsammans. Människorna i Norden berättade myter om gudarna för att förklara naturen och varför saker är som de är, till exempel åskan. Fakta om gudarna står i myten.' },
      facit(`${factsFacit} Myten förklarar ${right}.`)],
    meta: { words: [m.title, ...GODS], text: m.title },
  };
}

/* ================================================================ G3-755 Dikter */
/** the rhyme words of the key: mus, hus och ljus, bröd och röd */
const rhymeList = (pairs) => pairs.map((p) => (p.length > 2 ? `${p.slice(0, -1).join(', ')} och ${p[p.length - 1]}` : p.join(' och '))).join(', ');
function poemBlock(p, rim, capH, w, cols = 1) {
  const pairsOf = new Map(); if (rim) p.pairs.forEach((pr, i) => pr.forEach((x) => pairsOf.set(x, i)));
  const lw = cols === 2 ? Math.floor((w - 24) / 2) : w;
  const line = (l, li) => readLine(l, capH, { maxW: lw, attrs: `data-s3a-line="${li + 1}"`, wordAttrs: (i, word) => { if (!rim) return ''; const ws = l.split(' '), end = ws[ws.length - 1].replace(/[.,!?]+$/, ''), w = word.replace(/[.,!?]+$/, ''); return pairsOf.has(w) && pairsOf.get(w) === pairsOf.get(end) ? `data-s3a-rhyme="${pairsOf.get(w)}"` : ''; } });
  const half = Math.ceil(p.lines.length / 2);
  const body = cols === 2
    ? `<div style="display:flex;gap:24px;width:${w}px">${[p.lines.slice(0, half), p.lines.slice(half)].map((ls, k) => `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:3px;width:${lw}px">${ls.map((l, j) => line(l, j + k * half)).join('')}</div>`).join('')}</div>`
    : p.lines.map(line).join('');
  return `<div data-s3a-poem="${esc(p.title)}" data-s3a-rhymes="${rim ? 1 : 0}" style="display:flex;flex-direction:column;align-items:flex-start;gap:3px;width:${w}px">${readLine(p.title, capH + 4)}${body}</div>`;
}
function dikter(level, rng, c) {
  const set = vpick(B.POEMS, c);
  const clap = (title, narrow) => (narrow
    ? soft(`<div style="display:flex;align-items:center;gap:8px">${art(K.voiceSign('flyt', 28))}${label(`Klappa rad 1 i ${title}. Ett streck för varje klapp.`, 15, { wrap: true, width: 260 })}</div>${drawBox(300, 70)}`, 'width:330px;align-items:flex-start;gap:3px;padding:6px 10px')
    : soft(`<div style="display:flex;align-items:center;gap:10px;width:100%">${art(K.voiceSign('flyt', 30))}${label(`Klappa rad 1 i ${title}. Sätt ett streck för varje klapp.`, 15, { wrap: true, width: 250 })}${drawBox(300, 70)}</div>`, 'flex-shrink:0;padding:6px 10px'));
  let html, fac;
  if (level === 1) {
    html = soft(`${head('Läs dikten. Ringa in orden som rimmar.', 16)}${poemBlock(set.rim, true, 22, W - 40)}`, 'flex-shrink:0;align-items:flex-start;gap:4px') + clap(set.rim.title) + soft(`${head('Rita bilden du ser när du läser dikten.', 16)}${drawBox(W - 30, 150, '', 'c')}`, 'flex:1 1 auto;align-items:flex-start;gap:4px');
    fac = `rimorden ${rhymeList(set.rim.pairs)}. Rad 1 har ${set.rim.claps} klappar.`;
  } else {
    const longest = (p, c) => Math.max(...p.lines.map((l) => K.lineW(l, c)), K.lineW(p.title, c + 4));
    const capP = [18, 17, 16].find((c) => longest(set.rim, c) + longest(set.fri, c) + 40 <= W) || 16;
    const both = `<div style="display:flex;justify-content:space-between;gap:8px;width:${W}px;flex-shrink:0">${rng.shuffle([[set.rim, true], [set.fri, false]]).map(([p, r]) => soft(poemBlock(p, r, capP, longest(p, capP) + 4, 1), 'flex-grow:1;align-items:flex-start;padding:6px 8px')).join('')}</div>`;
    const which = level === 2 ? soft(`${head('Vilken dikt rimmar? Kryssa i.', 16)}<div data-svb-one="rimmar" style="display:flex;flex-direction:column;gap:6px">${rng.shuffle([[set.rim.title, true], [set.fri.title, false]]).map(([t, ok]) => `<div data-svb-answer="${ok ? 'right' : 'wrong'}" style="display:flex;align-items:center;gap:6px">${tickBox(28)}${readLine(t, 18)}</div>`).join('')}</div>`, 'width:330px;align-items:flex-start;gap:3px') : '';
    const alike = level === 2 ? soft(`${head('Vad är likt och vad är olikt?', 16)}${K.labelRow('Likt', W - 100)}${K.labelRow('Olikt', W - 110)}`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around;gap:2px')
      : soft(`${head('Vilken dikt tycker du bäst om? Varför?', 16)}${writeRows(2, W - 30, 48)}${label('Rita bilden den ger dig.', 15, { color: T.teal })}${drawBox(W - 30, 80, '', 'c')}`, 'flex:1 1 auto;align-items:flex-start;gap:3px');
    html = `${head('Läs båda dikterna. Ringa in orden som rimmar.', 16)}${both}${level === 2 ? `<div style="display:flex;justify-content:space-between;width:${W}px;flex-shrink:0">${which}${clap(set.rim.title, true)}</div>` : ''}${alike}`;
    fac = `${set.rim.title} rimmar: ${rhymeList(set.rim.pairs)}. ${set.fri.title} rimmar inte. Rad 1 i ${set.rim.title} har ${set.rim.claps} klappar.`;
  }
  return {
    html,
    teach: [{ b: 'Så gör ni:', t: 'läs dikten högt flera gånger. Rim är ord som slutar likadant. Rytmen hörs när man klappar stavelserna. En dikt behöver inte rimma, den kan måla en bild med ord.' }, facit(fac)],
    meta: { words: [set.rim.title, set.fri.title], text: set.rim.title },
  };
}

/* ================================================================ G3-756 Skriva en egen dikt */
const FIVE = [['Rad 1', 'ett ord, vad dikten handlar om'], ['Rad 2', 'två ord som beskriver'], ['Rad 3', 'tre ord om vad som händer'], ['Rad 4', 'en mening om en känsla'], ['Rad 5', 'ett ord som avslutar']];
const FIVE_MODEL = ['Sol', 'varm, gul', 'lyser, värmer, glittrar', 'jag blir så glad', 'sommar'];
function egendikt(level, rng, c) {
  let html, fac;
  if (level === 1) {
    const [word, lines] = vpick(B.ACROSTICS, c);
    const ex = soft(`${head('Så här kan det se ut', 16)}${lines.map((l) => SVA.readWord(l, { capH: 18, kind: 'sentence', colorAt: (i) => (i === 0 ? T.coral : null) }).html).join('')}`, 'flex-shrink:0;align-items:flex-start;gap:4px');
    const rows = soft(`${head('Mitt namn', 16)}${Array.from({ length: 8 }, (_, i) => `<div data-s3a-item="rad ${i + 1}" style="display:flex;align-items:flex-end;gap:10px;width:100%">${gapBox(46, 46, 'bokstav')}${writeRows(1, W - 90, 46)}</div>`).join('')}`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around;gap:2px');
    html = ex + rows;
    fac = `En akrostikon: exemplet är ${word}. Har namnet färre än åtta bokstäver blir några rader tomma.`;
  } else if (level === 2) {
    const bank = vpick(B.WINTER_BANKS, c);
    const ex = soft(`${head('Så här kan det se ut', 16)}<div style="display:flex;flex-direction:column;gap:3px">${FIVE_MODEL.map((l) => readLine(l, 18)).join('')}</div>`, 'flex-shrink:0;align-items:flex-start;gap:4px');
    const bk = soft(`<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center">${label('Vinterord', 16, { head: true })}${bank.map((w) => pill(w, 17)).join('')}</div>`, 'flex-shrink:0;padding:6px 10px');
    const rows = soft(`${head('Min vinterdikt', 16)}${FIVE.map(([n, d]) => `<div data-s3a-item="${n}" style="display:flex;align-items:flex-end;gap:10px;width:100%"><div style="display:flex;flex-direction:column;width:150px">${label(n, 15, { head: true })}${label(d, 14, { wrap: true, width: 150 })}</div>${writeRows(1, W - 190, 48)}</div>`).join('')}`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around;gap:2px');
    html = ex + bk + rows;
    fac = 'En femradig dikt: ett ord, två ord, tre ord, en mening, ett ord.';
  } else {
    const bank = vpick(B.RHYME_BANKS, c);
    const bk = soft(`${head('Rimord', 16)}<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">${bank.map((p) => pill(p.join(' och '), 17)).join('')}</div>`, 'flex-shrink:0;padding:6px 10px');
    const rows = soft(`${head('Min dikt', 16)}<div style="display:flex;align-items:flex-end;gap:10px">${label('Titel', 15, { head: true })}${writeRows(1, 400, 48)}</div>${[['Rad 1', 'A'], ['Rad 2', 'A'], ['Rad 3', 'B'], ['Rad 4', 'B']].map(([n, r]) => `<div data-s3a-item="${n}" style="display:flex;align-items:flex-end;gap:10px;width:100%">${label(n, 15, { head: true })}${writeRows(1, W - 150, 48)}<div class="s3a-pill" data-dk-box style="width:44px;height:44px;padding:0;background:${r === 'A' ? T.tealSoft : T.coralSoft}">${label(r, 17, { head: true })}</div></div>`).join('')}${label('Raderna med samma bokstav rimmar.', 15, { color: T.teal })}`, 'flex-shrink:0;align-items:flex-start;gap:3px');
    const draw = soft(`${head('Rita till dikten.', 16)}${drawBox(W - 30, 150, '', 'c')}`, 'flex:1 1 auto;align-items:flex-start;gap:4px');
    html = bk + rows + draw;
    fac = 'Rad 1 och 2 slutar med två ord som rimmar, rad 3 och 4 med två andra.';
  }
  return {
    html,
    teach: [{ b: 'Så gör ni:', t: level === 1 ? 'i en akrostikon bildar första bokstaven på varje rad ett ord, här barnets namn. Raderna kan handla om barnet själv.' : level === 2 ? 'läs exemplet tillsammans. Barnen följer mallen rad för rad och lånar ord ur rutan.' : 'barnen väljer två par rimord. Rad 1 och 2 rimmar med varandra, rad 3 och 4 med varandra.' }, facit(fac)],
    meta: { words: [], text: 'egen dikt' },
  };
}

/* ================================================================ G3-757 Astrid Lindgren och Elsa Beskow */
function timeline(rows) {
  const w = W - 30, h = 40 + rows.length * 34, x0 = 30, x1 = w - 20, y0 = h - 26;
  const X = (y) => x0 + (y - 1870) / 160 * (x1 - x0);
  let s = `<path d="M ${x0} ${y0} L ${x1} ${y0}" stroke="${T.ink}" stroke-width="3"/>`;
  for (let y = 1870; y <= 2030; y += 10) s += `<path d="M ${f1(X(y))} ${y0 - (y % 50 === 0 ? 9 : 5)} L ${f1(X(y))} ${y0 + (y % 50 === 0 ? 9 : 5)}" stroke="${T.ink}" stroke-width="2"/>` + (y % 20 === 10 || y === 2030 ? '' : `<text x="${f1(X(y))}" y="${y0 + 22}" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="700" font-size="14" fill="${T.ink}">${y}</text>`);
  s += `<text x="${f1(X(2026))}" y="${y0 - 14}" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="13" fill="${T.coral}">i dag</text><path d="M ${f1(X(2026))} ${y0 - 10} L ${f1(X(2026))} ${y0}" stroke="${T.coral}" stroke-width="2.5"/>`;
  rows.forEach((r, i) => { s += `<text x="4" y="${18 + i * 34}" font-family="Nunito, sans-serif" font-weight="800" font-size="15" fill="${T.teal}" data-s3a-tl="${esc(r.name)}" data-s3a-born="${r.born}" data-s3a-died="${r.died || ''}">${esc(r.name)}${r.died ? '' : ', lever i dag'}</text>`; });
  return art(svg(w, h, s), 'data-s3a-timeline="1"');
}
function portrait(a, level) {
  const fw = W - 30;
  const f = (n, wdt) => `<div style="display:flex;align-items:flex-end;gap:8px">${label(n, 15, { color: T.teal })}${writeRows(1, wdt, 46)}</div>`;
  return soft(`${head(level === 1 ? 'Författarporträtt. Rita en figur ur en bok i rutan.' : 'Författarporträtt', 17)}<div style="display:flex;gap:12px;width:100%"><div style="display:flex;flex-direction:column;gap:2px;flex:1 1 auto"><div style="display:flex;gap:10px">${f('Namn', level === 1 ? 180 : 330)}${f('Född år', 100)}</div>${f('Kända böcker', level === 1 ? 300 : 520)}${f('Känd figur', level === 1 ? 320 : 540)}${f('Det speciella', level === 1 ? 300 : 520)}</div>${level === 1 ? drawBox(150, 120) : ''}</div>`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around;gap:3px');
}
function forfattare(level, rng, c) {
  const a = vpick(B.AUTHORS, c);
  const L = B.LIVING;
  const tlHead = (t) => label(t, 16, { head: true, wrap: true, width: W - 40 });
  let html, pages = [], fac;
  if (level === 1) {
    const box = soft(`<div style="display:flex;gap:14px;align-items:flex-end">${head('Faktaruta', 17)}${readLine(a.name, 22)}${label(`Född ${a.born} ${a.near ? 'nära' : 'i'} ${a.place}. Död ${a.died}.`, 16)}</div>${label('Kända böcker', 15, { color: T.teal })}<div style="display:flex;flex-wrap:wrap;gap:6px">${a.books.map((b) => pill(b, 16)).join('')}</div>${label('Känd figur', 15, { color: T.teal })}${readLine(a.figureSays, 16, { maxW: W - 40 })}${label('Det speciella', 15, { color: T.teal })}${readLine(a.special, 16, { maxW: W - 40 })}`, 'flex-shrink:0;align-items:flex-start;gap:3px');
    html = box + portrait(a, 1) + soft(`${tlHead('Rita ett streck på tidslinjen från året då hon föddes till året då hon dog.')}${timeline([a])}`, 'flex-shrink:0;align-items:flex-start;gap:2px');
    fac = `${a.name}, född ${a.born}, död ${a.died}. Böcker: ${a.books.join(', ')}. Figur: ${a.figure}. ${a.special}`;
  } else if (level === 2) {
    const text = soft(`<div style="display:flex;align-items:flex-end;gap:12px">${readLine(a.name, 22)}${label(`${a.born} till ${a.died}`, 15, { color: T.teal })}</div><div style="display:flex;flex-wrap:wrap;align-items:flex-end;column-gap:13px;row-gap:9px;width:${W - 30}px">${a.text.map((s) => readLine(s, 16, { contents: true })).join('')}</div>`, 'flex-shrink:0;align-items:flex-start;gap:4px');
    html = text + portrait(a, 2) + soft(`${tlHead('Rita ett streck på tidslinjen från året då hon föddes till året då hon dog.')}${timeline([a])}`, 'flex-shrink:0;align-items:flex-start;gap:2px');
    fac = `${a.name}, född ${a.born}, död ${a.died}. Böcker: ${a.books.join(', ')}. Figur: ${a.figure}. ${a.special}`;
  } else {
    const [A, E] = B.AUTHORS;
    const odd = (Math.max(1, Number(c && c.variant) || 1)) % 2 === 1;
    const two = odd ? [A, E] : [E, A];
    const rowsDef = [['Född (år och plats)', null], ['Kända böcker', null], ['Känd figur', null], ['Det speciella', null]];
    const table = soft(`${head('Jämför författarna', 17)}<div style="display:flex;gap:8px;width:100%;align-items:center"><div style="width:130px"></div>${two.map((x) => `<div style="width:258px">${readLine(x.name, 18)}</div>`).join('')}</div>${rowsDef.map(([n]) => `<div data-s3a-item="${esc(n)}" style="display:flex;gap:8px;width:100%;align-items:flex-end"><div style="width:130px">${label(n, 15, { color: T.teal })}</div>${writeRows(1, 250, 46)}<div style="width:8px"></div>${writeRows(1, 250, 46)}</div>`).join('')}${K.labelRow('Det här är likt', W - 170)}`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around;gap:3px');
    html = table + soft(`${tlHead('Rita ett streck för varje författare: från året då hon föddes till året då hon dog. Martin Widmark skriver böcker i dag.')}${timeline([A, E, { name: L.name, born: L.born }])}`, 'flex-shrink:0;align-items:flex-start;gap:2px');
    pages = [{ title: 'Två författare', bodyHtml: `<style>${SVA.CSS}${K.CSS}</style><div data-s3a-story="författare" style="display:flex;flex-direction:column;gap:12px;width:${W}px;padding-top:4px">${[A, E].map((x) => `<div style="display:flex;flex-direction:column;gap:6px">${readLine(x.name, 26)}<span class="svb-lab" style="font-size:16px;color:${T.teal}">${x.born} till ${x.died}</span><div style="display:flex;flex-wrap:wrap;align-items:flex-end;column-gap:14px;row-gap:10px;width:${W}px">${x.text.map((s) => readLine(s, 18, { contents: true })).join('')}</div></div>`).join('')}<div style="display:flex;flex-direction:column;gap:6px">${readLine(L.name, 26)}<span class="svb-lab" style="font-size:16px;color:${T.teal}">född ${L.born}</span>${readLine('Han skriver böckerna om LasseMajas detektivbyrå.', 18, { maxW: W })}</div></div>` }];
    fac = `${A.name} ${A.born} till ${A.died}, född ${A.near ? 'nära' : 'i'} ${A.place}, ${A.books.join(', ')}. ${E.name} ${E.born} till ${E.died}, född ${E.near ? 'nära' : 'i'} ${E.place}, ${E.books.join(', ')}. Martin Widmark är född ${L.born}.`;
  }
  return {
    html,
    ...(pages.length ? { pages } : {}),
    teach: [{ b: 'Så gör ni:', t: level === 3 ? 'läs om författarna tillsammans och visa gärna några av böckerna. Barnen letar reda på fakta och jämför dem i tabellen. På tidslinjen ser man hur länge sedan de levde.' : 'läs om författaren tillsammans och visa gärna några av böckerna. Barnen letar reda på fakta och skriver dem i porträttet. På tidslinjen ser man hur länge sedan hon levde.' }, facit(fac)],
    meta: { words: level === 3 ? B.AUTHORS.map((x) => x.name) : [a.name], text: level === 3 ? 'två författare' : a.name },
  };
}

/* ================================================================ G3-758 Serier och bilderböcker */
const SCENE_W = 80;
const WATER = T.tealSoft;
const BLOCKS = [C.codeOrange, C.codeYellow, C.codePurple, C.codePink, C.codeBrown];
const block = (x, y, col, rot = 0) => `<rect x="${f1(x)}" y="${f1(y)}" width="18" height="18" rx="2" fill="${col}" stroke="${T.ink}" stroke-width="2.5"${rot ? ` transform="rotate(${rot} ${f1(x + 9)} ${f1(y + 9)})"` : ''}/>`;
const drop = (x, y, r = 3.5) => `<path d="M ${f1(x)} ${f1(y - r * 2.2)} Q ${f1(x + r)} ${f1(y - r * 0.6)} ${f1(x + r)} ${f1(y)} A ${f1(r)} ${f1(r)} 0 0 1 ${f1(x - r)} ${f1(y)} Q ${f1(x - r)} ${f1(y - r * 0.6)} ${f1(x)} ${f1(y - r * 2.2)} Z" fill="#FFFFFF" stroke="${C.codeBlue}" stroke-width="1.8"/>`;
const WATER_SCENES = ['lake', 'splash', 'wet'];
/** the drawn thing of a comic panel (scene): the dog on the shore of the lake (lake), the splash where it jumped in (splash),
 * the wet dog dripping (wet); the block tower standing (tower), falling (fall), built again (rebuilt). The lake itself is
 * the band along the panel's foot (lakeBand), under the bubbles. */
function stripScene(p, h) {
  const g = h - 4; const water = WATER_SCENES.includes(p.scene);
  let s = `<path d="M 0 ${g} L ${water ? 46 : SCENE_W} ${g}" stroke="${T.ink}" stroke-width="2.5" stroke-linecap="round"/>`;
  if (p.scene === 'splash') s += `<path d="M 44 ${g - 16} L 49 ${g - 36} L 55 ${g - 20} L 61 ${g - 46} L 67 ${g - 20} L 73 ${g - 36} L 78 ${g - 16}" fill="#FFFFFF" stroke="${C.codeBlue}" stroke-width="2.5" stroke-linejoin="round"/>` + drop(46, g - 50) + drop(61, g - 62) + drop(76, g - 52) + drop(53, g - 72, 3) + drop(69, g - 74, 3);
  if (p.scene === 'wet') s += `<ellipse cx="22" cy="${g - 1}" rx="19" ry="3.5" fill="${WATER}" stroke="${C.codeBlue}" stroke-width="1.8"/>` + drop(5, g - 46) + drop(38, g - 44) + drop(3, g - 26, 3) + drop(41, g - 24, 3) + drop(22, g - 56, 3);
  const tower = (x0, order) => order.map((ci, i) => block(x0, g - 20 - i * 19, BLOCKS[ci])).join('');
  if (p.scene === 'tower') s += tower(58, [0, 1, 2, 3, 4]);
  if (p.scene === 'rebuilt') s += tower(58, [2, 4, 0, 3, 1]);
  if (p.scene === 'fall') s += block(58, g - 20, BLOCKS[0]) + block(60, g - 46, BLOCKS[1], 25) + block(46, g - 70, BLOCKS[2], -35) + block(59, g - 84, BLOCKS[3], 50) + block(42, g - 20, BLOCKS[4], 15) + `<path d="M 50 ${g - 98} q 10 -8 20 -2 M 40 ${g - 86} q 6 -10 16 -8" fill="none" stroke="${T.ink}" stroke-width="2" stroke-linecap="round"/>`;
  const animal = p.scene === 'splash' ? '' : `<div style="position:absolute;left:0;bottom:4px;line-height:0">${pic(p.prop, 44)}</div>`;
  return `<div data-dk-box data-s3a-scene="${p.scene}" style="position:relative;width:${SCENE_W}px;height:${h}px;flex-shrink:0;align-self:flex-end"><div style="position:absolute;left:0;top:0;line-height:0">${svg(SCENE_W, h, s)}</div>${animal}</div>`;
}
/** the lake: a band of water with waves along the foot of the panel, from the shore to the panel's right side */
function lakeBand(left, w) {
  const hh = 26;
  let s = `<path d="M 1.5 ${hh} L 1.5 12 Q 1.5 3 12 3 L ${f1(w - 12)} 3 Q ${f1(w - 1.5)} 3 ${f1(w - 1.5)} 12 L ${f1(w - 1.5)} ${hh}" fill="${WATER}" stroke="${C.codeBlue}" stroke-width="2.5"/>`;
  for (let x = 14; x + 18 < w - 8; x += 34) s += `<path d="M ${x} ${x % 68 === 14 ? 12 : 18} q 4 -3 8 0 t 8 0" fill="none" stroke="${C.codeBlue}" stroke-width="2" stroke-linecap="round"/>`;
  return `<div data-s3a-lake="1" style="position:absolute;left:${f1(left)}px;bottom:3px;line-height:0">${svg(w, hh, s)}</div>`;
}
const SKIND = [['speech', 'Pratbubbla', 'blå'], ['thought', 'Tankebubbla', 'grön'], ['sound', 'Ljudord', 'röd']];
function stripPanel(p, i, w, h) {
  const s = 130 / 72; // the child's size; the panel's extra height is the lake's band
  const ch = ART.child(20 * s + 4, 130, s, p.look, { mood: 'open', look: 1, turn: 1 });
  const kid = svg(42 * s, 134, ch.svg, 'data-lcs-prim="sk-art"');
  const bw = w - 42 * s - SCENE_W - 24;
  const water = WATER_SCENES.includes(p.scene);
  const colH = h - 17 - (water ? 28 : 0);
  const bubbles = p.items.map(([k, t]) => {
    const isSound = k === 'sound';
    const bh = p.items.length > 1 ? (isSound ? 56 : 66) : (isSound ? 72 : 100);
    return K.bubble(k, isSound ? Math.min(bw, 150) : bw, bh, readLine(t, 16, { maxW: Math.floor((isSound ? Math.min(bw, 150) : bw) * (k === 'thought' ? 0.88 : 0.74)), rowGap: 2, justify: 'center' }), `data-s3a-kindof="${k}" data-s3a-said="${esc(t)}"`);
  }).join('');
  const lakeLeft = 6 + 42 * s + 4 + 47;
  return `<div class="s3a-panel" data-dk-box data-s3a-panel="${i + 1}" style="width:${w}px;height:${h}px;flex-direction:row;align-items:flex-end;justify-content:flex-start;gap:4px">${label(String(i + 1), 15, { head: true, attrs: 'style="position:absolute;left:6px;top:2px"' })}${water ? lakeBand(lakeLeft, w - 5 - lakeLeft - 4) : ''}${art(kid)}${stripScene(p, 136)}<div style="display:flex;flex-direction:column;align-items:center;justify-content:space-around;gap:4px;height:${colH}px;align-self:flex-start">${bubbles}</div></div>`;
}
function emptyPanel(kind, w, h, look) {
  const s = (h - 28) / 72;
  const ch = ART.child(20 * s + 4, h - 22, s, look, { mood: kind === 'thought' ? 'calm' : 'open', look: 1, turn: 1 });
  const bw = w - 42 * s - 20;
  return `<div class="s3a-panel" data-dk-box data-s3a-empty="${kind}" style="width:${w}px;height:${h}px;flex-direction:row;align-items:flex-end;justify-content:flex-start;gap:6px">${art(svg(42 * s, h - 18, ch.svg, 'data-lcs-prim="sk-art"'))}${K.bubble(kind, bw, h - 18, writeRows(kind === 'thought' ? 1 : 2, Math.floor(bw * 0.72), 46))}</div>`;
}
function ownComicPage(level) {
  const pw = 330, ph = 300;
  const panel = (i) => `<div class="s3a-panel" data-dk-box style="width:${pw}px;height:${ph}px;justify-content:flex-start;align-items:flex-start">${label(String(i + 1), 15, { head: true })}</div>`;
  return { title: 'Min serie', bodyHtml: `<style>${SVA.CSS}${K.CSS}</style><div data-s3a-writepage="1" style="display:flex;flex-direction:column;gap:8px;width:${W}px;padding-top:4px"><div style="display:flex;align-items:flex-end;gap:10px">${label('Titel', 16, { head: true })}${writeRows(1, 480, 48)}</div><div style="display:grid;grid-template-columns:repeat(2,${pw}px);gap:12px 15px">${[0, 1, 2, 3].map(panel).join('')}</div>${level === 3 ? `<div style="display:flex;gap:24px">${[['thought', 'En tankebubbla'], ['sound', 'Ett ljudord']].map(([k, n]) => `<div style="display:flex;align-items:center;gap:6px">${tickBox(26)}${label(n, 15)}</div>`).join('')}</div>` : ''}</div>` };
}
function serier(level, rng, c) {
  const st = vpick(B.STRIPS, c);
  const pw = 330, ph = 182;
  const key = soft(`<div style="display:flex;justify-content:space-around;width:100%;align-items:center">${SKIND.map(([k, n, col]) => `<div data-s3a-skind="${k}" style="display:flex;align-items:center;gap:8px">${swatch(KEY[col], 26)}${label(n, 16, { head: true })}</div>`).join('')}</div>`, 'flex-shrink:0;padding:6px 12px');
  const comic = `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;width:${W}px">${readLine(st.title, 24)}<div style="display:grid;grid-template-columns:repeat(2,${pw}px);gap:8px 15px">${st.panels.map((p, i) => stripPanel(p, i, pw, ph)).join('')}</div></div>`;
  let more;
  if (level === 1) more = soft(`${head('Vad säger och tänker barnen? Skriv i bubblorna.', 16)}<div style="display:flex;justify-content:space-between;width:100%">${emptyPanel('speech', 318, 150, 2)}${emptyPanel('thought', 318, 150, 3)}</div>`, 'flex:1 1 auto;justify-content:space-around;gap:4px');
  else more = soft(`${head(level === 2 ? 'Planera en egen serie. Rita den på nästa sida.' : 'Planera en egen serie med en tankebubbla och ett ljudord. Rita den på nästa sida.', 16)}${K.labelRow('Vem är med', W - 150)}${K.labelRow('Vad händer', W - 150)}${K.labelRow('Ett ljudord', W - 150)}`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around;gap:3px');
  const all = [].concat(...st.panels.map((p) => p.items));
  return {
    html: key + comic + more,
    ...(level > 1 ? { pages: [ownComicPage(level)] } : {}),
    teach: [{ b: 'Så gör ni:', t: 'i en serie berättar bilderna och texten tillsammans. Pratbubblan har en spets mot den som pratar, tankebubblan små ringar. Ett ljudord står i en egen stjärna.' },
      facit(SKIND.map(([k, n]) => `${n}: ${all.filter((x) => x[0] === k).map((x) => `”${x[1]}”`).join(' ')}`).join(' '))],   // (each quotation ends with its own mark: no full stop after it)
    meta: { words: [st.title], text: st.title, counts: SKIND.map(([k]) => all.filter((x) => x[0] === k).length) },
  };
}

module.exports = { PAGES: { folksaga, varlden, egensaga, myter, dikter, egendikt, forfattare, serier } };
