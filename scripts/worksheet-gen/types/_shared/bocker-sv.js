/**
 * bocker-sv.js — the Swedish book, story, poem and fact-text pages of Batch SV-B (Daily Teaching System Stage F-3,
 * 2026-11-29). One mode per page; the bank is data/literacy/sv-b.js, the kit sv-b-kit.js, the drawings sv-b-art.js.
 *
 *   ordrad      K-738  Ord i meningen: six pictures; the teacher reads a sentence to each (never printed for the child);
 *                      the child colours one box per word heard (six boxes, always more than the words). 1 sentences of
 *                      two and three words; 2 four and five words with i and på; 3 two to five words, and the child rings
 *                      the picture with the longest sentence (one longest).
 *   framsida    K-741  Bokens framsida: an invented picture book's cover (title, author by a pencil, illustrator by a
 *                      brush). 1 arrows to the three parts end at boxes to colour (red, blue, green); 2 ring the parts;
 *                      3 ring them and draw a cover of one's own. 1 and 2: draw what the book will be about.
 *   vemvar      K-742  Vem, var och vad hände? the teacher reads a story (on the teacher's part); three rows (vem, var,
 *                      vad hände) of four pictures. 1 one right picture a row; 2 two; 3 boxes to draw in.
 *   sagotre     K-743  Sagor med tre: 1 three billy goats to cut and glue from smallest to biggest, and the ending to
 *                      draw; 2 Guldlock: which bear owns each bowl, chair and bed (by size: the bear's sign under it);
 *                      3 four pictures of Guldlock to number in the story's order, and the ending to draw.
 *   faktasaga   K-744  Faktabok eller sagobok? two covers (the bear in the forest; the bear with a crown). 1 four
 *                      pictures; 2 eight: the teacher says what the bear does, a line to the book; 3 sentences only:
 *                      ring the book on each numbered row.
 *   personer    G1-734 Personerna i berättelsen: the teacher reads the story of Sam (teacher's part); draw Sam; ring the
 *                      words that fit him (the teacher reads them); lines from three faces to början, mitten, slutet.
 *                      1 four words; 2 six; 3 eight and a sentence about how Sam changed.
 *   aterberatta G1-735 Lyssna och återberätta: the teacher reads a saga; pictures to cut and glue on a strip Början,
 *                      Mitten, Slutet; a friend ticks the parts. 1 three pictures; 2 four, one not from the saga;
 *                      3 two pictures and the end to draw.
 *   dikt        G1-736 Sånger, ramsor och dikter: a four-line ramsa written within stage 4, pictures in the margin.
 *                      1 the rhyme words bold; 2 plain; 3 the last rhyme word missing (a box to write one). Dots over the
 *                      syllables of line 1, a drawing.
 *   berattelse  G1-739 Läsa en kort berättelse: a story within stage 6 (1: six sentences; 2, 3: ten), four questions
 *                      (vem, var, vad hände, hur slutade det) with three pictures (1, 2) or a line (3); a face and a word.
 *   sortera     G1-744 Berättelse eller faktatext? two cards (Saga: haren Hugo; Fakta: harar) and sentence strips to cut
 *                      and glue. 1 six with pictures; 2 ten; 3 six and a fact and a story sentence of one's own.
 *   faktatext   G1-745 Läsa en faktatext om ett djur: Räven; three questions with signs and a colour word. 1 four
 *                      sentences; 2 six; underline the answer in the colour and draw it. 3 six and write the answers.
 *   bildtext    G1-746 Rubrik, bild och bildtext: a fact page (På gården) to ring heading and captions; pictures and
 *                      captions to join. 1 three pairs; 2 two pairs and a caption to write; 3 draw and write a heading
 *                      and a caption of one's own.
 *   bildinstr   G1-749 Läsa en bildinstruktion: Så borstar du tänderna. 1 three steps; 2 four, pictures mixed; 3 one
 *                      step missing: draw and write it. Number the pictures; a line from each picture to its step.
 * A text the child reads passes the reading scope of the lesson's stage (data/literacy/sv-b.js STAGE); a read-aloud text
 * prints on the teacher's part. Förskoleklass pages print no text for the child to read.
 */
'use strict';
const K = require('./sv-b-kit.js');
const A = require('./sv-b-art.js');
const B = K.B;
const { W, T, esc, pic, label, read, readLine, row, col, card, tickBox, drawBox, glueBox, cutPiece, writeRows, art, GROW, growRow } = K;

const PAGES = {};
const dot = (attrs = '') => `<span class="svb-dot" data-dk-box data-svb-dot="1"${attrs ? ' ' + attrs : ''} style="width:14px;height:14px"></span>`;
const numBox = (px = 44, attrs = '') => `<span class="svb-box" data-dk-box data-svb-numbox="1"${attrs ? ' ' + attrs : ''} style="width:${px}px;height:${px}px"></span>`;
const wordsIn = (s) => String(s).split(/\s+/).filter(Boolean).length;
/** a shuffle that is never the given order (a line straight across, a cut strip already in order) */
const shuffleNot = (rng, arr, same) => { for (let k = 0; k < 80; k++) { const s = rng.shuffle(arr); if (!same(s)) return s; } return rng.shuffle(arr); };
const sameOrder = (orig) => (s) => s.every((x, i) => x === orig[i]);

/* ================================================================ K-738 Ord i meningen */
PAGES.ordrad = (lv, rng) => {
  const all = B.WORD_SENTENCES;
  const pool = lv === 1 ? all.filter((x) => wordsIn(x.s) <= 3) : lv === 2 ? all.filter((x) => wordsIn(x.s) >= 4) : all;
  let pick;
  for (let k = 0; k < 200; k++) {
    pick = [];
    const usedPic = new Set();
    for (const x of rng.shuffle(pool)) { if (pick.length >= 6 || usedPic.has(x.pic)) continue; pick.push(x); usedPic.add(x.pic); }
    if (lv !== 3) break;
    // level 3: lengths from two to five, ONE longest sentence
    const n = pick.map((x) => wordsIn(x.s)), mx = Math.max(...n);
    if (n.filter((v) => v === mx).length === 1 && new Set(n).size >= 3) break;
  }
  const mx = Math.max(...pick.map((x) => wordsIn(x.s)));
  const cw = Math.floor((W - 14) / 2), px = 118, box = 40;
  const cells = pick.map((x, k) => {
    const longest = wordsIn(x.s) === mx;
    const boxes = row(Array.from({ length: 6 }, () => `<span class="svb-box" data-dk-box data-svb-wordbox="1" style="width:${box}px;height:${box}px"></span>`).join(''), 6);
    return card(row(label(String(k + 1), 24, { head: true }) + pic(x.pic, px), 12, 'width:100%;justify-content:flex-start;padding-left:6px') + boxes, cw, 'auto',
      `data-svb-sent="${esc(x.s)}" data-svb-words="${wordsIn(x.s)}"${lv === 3 ? ` data-svb-answer="${longest ? 'right' : 'no'}"` : ''}`, 'padding:8px');
  });
  const html = `<div data-svb-zone="sentences"${lv === 3 ? ' data-svb-one="longest"' : ''} style="display:grid;grid-template-columns:${cw}px ${cw}px;gap:12px 14px;width:${W}px">${cells.join('')}</div>`;
  const teach = [
    { b: 'Läs meningarna, en i taget, och peka på bilden:', t: pick.map((x, k) => `${k + 1}. ${x.s}`).join(' ') },
    { b: 'Så gör barnen:', t: 'lägger en kloss för varje ord de hör och färglägger sedan en ruta för varje ord. Det finns alltid fler rutor än ord.' + (lv === 3 ? ' Barnen ringar in bilden med den längsta meningen och säger en egen mening om en bild, med ett ord till.' : '') },
  ];
  return { html, teach, meta: { items: pick.map((x) => x.s) } };
};

/* ================================================================ K-741 Bokens framsida */
const COLORS = { titel: { name: 'rött', hex: '#D9534F' }, forfattare: { name: 'blått', hex: '#4A7BD0' }, illustrator: { name: 'grönt', hex: '#3E9B5A' } };
function cover(bk, w, h, o = {}) {
  // the title at the top; the picture; the names at the bottom (the author by a pencil, the illustrator by a brush),
  // in either order. o.arrows: [{ part, side }] boxes outside the cover with an arrow to the part.
  const namesFirst = o.authorFirst ? ['forfattare', 'illustrator'] : ['illustrator', 'forfattare'];
  const L = !!o.left;   // level 1: every part starts at the cover's left inset (the arrows end there)
  const nameRow = (part) => `<div data-svb-part="${part}" data-dk-box style="display:flex;align-items:center;gap:8px;justify-content:${L ? 'flex-start' : 'center'};height:34px${L ? ';align-self:flex-start;margin-left:8px' : ''}">${part === 'forfattare' ? art(penSign(30), 'data-svb-sign="penna"') : art(brushSign(30), 'data-svb-sign="pensel"')}${label(part === 'forfattare' ? bk.author : bk.illustrator, 19, { attrs: `data-svb-name="${part}"` })}</div>`;
  const title = `<div data-svb-part="titel" data-dk-box style="padding:2px 8px${L ? ';align-self:flex-start' : ''}">${label(bk.title, Math.round(w * 0.075), { head: true, wrap: true, width: L ? undefined : w - 40, align: L ? 'left' : 'center' })}</div>`;
  return `<div data-svb-cover="${esc(bk.title)}" data-dk-box style="box-sizing:border-box;width:${w}px;height:${h}px;border:4px solid ${T.teal};border-radius:10px;background:#FFF8EC;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:12px 8px;flex-shrink:0">${title}${pic(bk.pic, Math.round(h * 0.42))}<div style="display:flex;flex-direction:column;gap:16px${L ? ';align-self:stretch' : ''}">${namesFirst.map(nameRow).join('')}</div></div>`;
}
const penSign = (px) => A.svg(px, px, `<g transform="rotate(-40 ${px / 2} ${px / 2})"><rect x="${px * 0.38}" y="${px * 0.06}" width="${px * 0.24}" height="${px * 0.66}" fill="#F4C542" stroke="${A.OUT}" stroke-width="1.6"/><path d="M${px * 0.38} ${px * 0.72} L${px / 2} ${px * 0.96} L${px * 0.62} ${px * 0.72} Z" fill="#F7D9C4" stroke="${A.OUT}" stroke-width="1.6"/><path d="M${px * 0.46} ${px * 0.88} L${px / 2} ${px * 0.96} L${px * 0.54} ${px * 0.88} Z" fill="${A.OUT}"/></g>`);
const brushSign = (px) => A.svg(px, px, `<g transform="rotate(-40 ${px / 2} ${px / 2})"><rect x="${px * 0.43}" y="${px * 0.04}" width="${px * 0.14}" height="${px * 0.54}" rx="3" fill="#B07A4E" stroke="${A.OUT}" stroke-width="1.4"/><rect x="${px * 0.4}" y="${px * 0.56}" width="${px * 0.2}" height="${px * 0.12}" fill="#9AA4AE" stroke="${A.OUT}" stroke-width="1.2"/><path d="M${px * 0.4} ${px * 0.68} Q${px * 0.38} ${px * 0.9} ${px / 2} ${px * 0.98} Q${px * 0.62} ${px * 0.9} ${px * 0.6} ${px * 0.68} Z" fill="#D9534F" stroke="${A.OUT}" stroke-width="1.2"/></g>`);
PAGES.framsida = (lv, rng, ctx) => {
  const bk = B.BOOKS[((Number(ctx.variant) || rng.int(1, 6)) - 1 + rng.int(0, 5)) % B.BOOKS.length];
  const authorFirst = rng.int(0, 1) === 1;
  const key = row(Object.entries(COLORS).map(([part, c]) => row(`<span data-dk-box data-svb-swatch="${part}" style="display:block;width:30px;height:30px;border-radius:6px;background:${c.hex};border:2px solid ${T.ink}"></span>` +
    (part === 'titel' ? label('Titel', 17) : part === 'forfattare' ? art(penSign(28)) + label('Författare', 17) : art(brushSign(28)) + label('Illustratör', 17)), 6)).join(''), 22, 'justify-content:center');
  let html = card(key, W, 'auto', 'data-svb-key="1"', 'padding:6px', true);
  if (lv === 1) {
    // three boxes left of the cover, each with an arrow to its part (the boxes stand in the parts' order, so the order
    // of author and illustrator changes with the cover)
    const cw = 350, chh = 440;
    const parts = ['titel'].concat(authorFirst ? ['forfattare', 'illustrator'] : ['illustrator', 'forfattare']);
    const ys = [12 + 4 + Math.round(cw * 0.075 * 1.15 / 2) + 2, chh - 12 - 34 - 16 - 17, chh - 12 - 17];
    const coverX = W - cw - 30, al = coverX + 4 + 8 + 8 - 4 - 42;
    const boxes = parts.map((p, k) => `<div data-svb-arrowbox="${p}" style="position:absolute;left:0;top:${ys[k] - 21}px;display:flex;align-items:center;gap:0;z-index:2">${`<span class="svb-box" data-dk-box data-svb-colorbox="${p}" data-svb-answer-color="${COLORS[p].name}" style="width:42px;height:42px"></span>`}<div data-svb-arrow="1" data-svb-arrowto="${p}" style="line-height:0;flex-shrink:0">${A.svg(al, 20, `<path d="M2 10 L${al - 14} 10" stroke="${T.ink}" stroke-width="3" stroke-linecap="round"/><path d="M${al - 12} 3 L${al - 2} 10 L${al - 12} 17" fill="none" stroke="${T.ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`)}</div></div>`).join('');
    html += `<div data-svb-zone="cover" style="position:relative;width:${W}px;height:${chh}px;flex-shrink:0">${boxes}<div style="position:absolute;left:${W - cw - 30}px;top:0">${cover(bk, cw, chh, { authorFirst, left: true })}</div></div>`;
    html += card(growRow(label('Vad tror du att boken handlar om?', 17, { wrap: true, width: 170, align: 'left' }) + drawBox(W - 210, 90, '', 'v')), W, 'auto', 'data-svb-guess="1"', 'padding:6px;' + GROW, true);
  } else if (lv === 2) {
    html += `<div data-svb-zone="cover" style="display:flex;justify-content:center;width:${W}px">${cover(bk, 370, 440, { authorFirst })}</div>`;
    html += card(growRow(label('Vad tror du att boken handlar om?', 17, { wrap: true, width: 170, align: 'left' }) + drawBox(W - 210, 110, '', 'v')), W, 'auto', 'data-svb-guess="1"', 'padding:6px;' + GROW, true);
  } else {
    const own = `<div data-svb-owncover="1" data-dk-box style="box-sizing:border-box;width:310px;height:530px;border:4px solid ${T.teal};border-radius:10px;background:#FFFFFF;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:10px">${label('Titel', 15)}${writeRows(1, 260, 50)}${drawBox(270, 300)}${row(art(penSign(28)) + writeRows(1, 210, 48), 6)}</div>`;
    html += `<div data-svb-zone="covers" style="display:flex;justify-content:space-between;align-items:center;width:${W}px">${cover(bk, 340, 480, { authorFirst })}${own}</div>`;
  }
  const teach = [
    { b: 'Boken:', t: `”${bk.title}”, text av ${bk.author}, bilder av ${bk.illustrator}. Läs titeln högt och visa var den står. Pennan visar vem som skrev texten, penseln vem som ritade bilderna.` },
    { b: 'Färgerna:', t: 'rött för titeln, blått för författaren och grönt för illustratören. Skriv ut i färg.' },
    lv === 3 ? { b: 'Nivå 3:', t: 'barnen ritar en egen framsida till en bok som klassen har läst och lekskriver titeln.' } : { b: 'Före läsningen:', t: 'barnen gissar utifrån titeln och bilden vad boken handlar om och ritar det.' },
  ];
  return { html, teach, meta: { items: [bk.title], authorFirst } };
};

/* ================================================================ K-742 Vem, var och vad hände? */
const kindSign = (kind, px) => (kind === 'vem' ? art(A.personSign(px), 'data-svb-sign="person"') : kind === 'var' ? art(A.pinSign(px), 'data-svb-sign="plats"') : pic('stjärna', px, 'data-svb-signpic="1"'));
const KIND_Q = { vem: 'Vem var med?', var: 'Var var de?', vad: 'Vad hände?' };
PAGES.vemvar = (lv, rng, ctx) => {
  const st = B.STORIES_F[((Number(ctx.variant) || rng.int(1, 2)) - 1) % B.STORIES_F.length];
  const rows = ['vem', 'var', 'vad'].map((kind) => {
    const g = st[kind === 'vem' ? 'who' : kind === 'var' ? 'where' : 'what'];
    const nRight = lv === 1 ? 1 : 2;
    const rights = lv === 1 && g.event ? [g.event] : rng.shuffle(g.right).slice(0, nRight);
    const opts = rng.shuffle(rights.map((p) => ({ p, ok: 1 })).concat(rng.shuffle(g.foils).slice(0, 4 - nRight).map((p) => ({ p, ok: 0 }))));
    return { kind, opts };
  });
  const px = 104;
  const html = rows.map((r) => card(growRow(col(kindSign(r.kind, 54) + label(KIND_Q[r.kind], 16, { wrap: true, width: 110 }), 4, 'width:120px') +
    (lv === 3 ? drawBox(W - 170, 120, '', 'v') : row(r.opts.map((o) => `<div data-dk-box data-svb-answer="${o.ok ? 'right' : 'no'}" data-svb-option="${esc(o.p)}" style="padding:4px;border-radius:12px">${pic(o.p, px)}</div>`).join(''), 14)),
  14, 'justify-content:flex-start'), W, 'auto', `data-svb-row="${r.kind}"${lv === 1 ? ` data-svb-one="${r.kind}"` : lv === 2 ? ` data-svb-two="${r.kind}"` : ''}`, 'padding:6px 10px;' + GROW)).join('');
  const teach = [
    { b: `Läs berättelsen ”${st.title}”:`, t: st.text },
    lv === 1 ? { b: 'Nivå 1:', t: 'en bild i varje rad stämmer med berättelsen.' } : lv === 2 ? { b: 'Nivå 2:', t: 'två bilder i varje rad stämmer med berättelsen.' } : { b: 'Nivå 3:', t: 'barnen ritar själva vem som var med, var de var och vad som hände.' },
  ];
  return { html, teach, meta: { items: [st.id].concat(lv === 3 ? [] : rows.flatMap((r) => r.opts.map((o) => o.p))), story: st.id } };
};

/* ================================================================ K-743 Sagor med tre */
const SIZE = { liten: 66, mellan: 92, stor: 124 };
const shapeSign = (k, px) => A.svg(px, px, k === 0 ? `<circle cx="${px / 2}" cy="${px / 2}" r="${px * 0.38}" fill="none" stroke="${T.ink}" stroke-width="3"/>` : k === 1 ? `<path d="M${px / 2} ${px * 0.12} L${px * 0.88} ${px * 0.86} L${px * 0.12} ${px * 0.86} Z" fill="none" stroke="${T.ink}" stroke-width="3" stroke-linejoin="round"/>` : `<rect x="${px * 0.14}" y="${px * 0.14}" width="${px * 0.72}" height="${px * 0.72}" fill="none" stroke="${T.ink}" stroke-width="3"/>`);
PAGES.sagotre = (lv, rng) => {
  let html = '';
  const teach = [];
  const sizes = ['liten', 'mellan', 'stor'];
  if (lv === 1) {
    // never in size order; the biggest goat (and each goat) lands in each place 25-38 % of the time: three in four pages
    // use one of the three swaps (each goat uniform over the places), the rest one of the two rotations (all five orders occur)
    const perm = rng.int(1, 4) <= 3 ? rng.pick([[1, 0, 2], [2, 1, 0], [0, 2, 1]]) : rng.pick([[1, 2, 0], [2, 0, 1]]);
    const order = perm.map((i) => sizes[i]);
    html += card(label('Klipp ut bockarna.', 17) + row(order.map((s) => cutPiece(pic('get', SIZE[s]), SIZE[s] + 16, SIZE[s] + 16, `data-svb-cutsize="${s}"`)).join(''), 30, 'align-items:flex-end'), W, 'auto', 'data-svb-cutstrip="1"', 'padding:8px', true);
    html += `<div data-svb-zone="glue" style="display:flex;align-items:flex-end;justify-content:center;gap:18px;width:${W}px">${sizes.map((s, k) => col(glueBox(SIZE.stor + 30, SIZE.stor + 30, `data-svb-gluesize="${s}"`) + label(['minst', 'mellanstor', 'störst'][k], 16), 4)).join('')}</div>`;
    html += card(growRow(label('Så slutade sagan:', 17, { wrap: true, width: 130, align: 'left' }) + drawBox(W - 170, 120, '', 'v')), W, 'auto', 'data-svb-end="1"', 'padding:6px;' + GROW, true);
    teach.push({ b: 'Bockarna Bruse:', t: 'berätta sagan, eller läs den ur en bok. Lilla bocken, mellanbocken och stora bocken går över bron, en i taget. Barnen klipper ut bockarna och klistrar in dem från minst till störst, och ritar hur sagan slutade.' });
  } else if (lv === 2) {
    // the bears with their signs; three rows of things in three sizes: the bear's sign in the box under each thing
    const bears = rng.shuffle(sizes);
    const signOf = new Map(bears.map((s, k) => [s, k]));
    html += card(row(bears.map((s) => col(pic('björn', Math.round(SIZE[s] * 0.78)) + art(shapeSign(signOf.get(s), 36), `data-svb-bearsign="${s}"`), 4, 'justify-content:flex-end')).join(''), 46, 'align-items:flex-end;justify-content:center'), W, 'auto', 'data-svb-bears="1"', 'padding:8px', true);
    for (const thing of ['skål', 'stol', 'säng']) {
      const ord = shuffleNot(rng, sizes, sameOrder(bears));
      html += card(row(ord.map((s) => col(pic(thing, Math.round(SIZE[s] * 0.84)) + numBox(38, `data-svb-owner="${s}"`), 4, 'justify-content:flex-end;width:150px')).join(''), 18, 'align-items:flex-end;justify-content:center'), W, 'auto', `data-svb-things="${thing}"`, 'padding:6px');
    }
    teach.push({ b: 'Guldlock och de tre björnarna:', t: 'läs sagan. Den största björnen har den största skålen, stolen och sängen, och den minsta björnen de minsta. Barnen ritar björnens tecken (ring, triangel eller fyrkant) i rutan under varje sak.' });
  } else {
    const ord = shuffleNot(rng, B.GULDLOCK_ORDER, sameOrder(B.GULDLOCK_ORDER));
    html += card(row(ord.map((p) => col(pic(p, 128) + numBox(48, `data-svb-order="${B.GULDLOCK_ORDER.indexOf(p) + 1}"`), 6)).join(''), 22, 'justify-content:center'), W, 'auto', 'data-svb-number="1"', 'padding:10px');
    html += card(growRow(label('Så slutade sagan:', 17, { wrap: true, width: 130, align: 'left' }) + drawBox(W - 170, 160, '', 'v')), W, 'auto', 'data-svb-end="1"', 'padding:6px;' + GROW, true);
    teach.push({ b: 'Guldlock och de tre björnarna:', t: 'läs sagan. Guldlock hittar ett hus i skogen, smakar på gröten, sätter sig på stolarna och lägger sig i sängarna. Barnen numrerar bilderna 1–4 i sagans ordning och ritar hur sagan slutade.', off: true });   // the order IS the answer
  }
  return { html, teach, meta: { items: lv === 3 ? B.GULDLOCK_ORDER.slice() : lv === 1 ? ['get'] : ['björn', 'skål', 'stol', 'säng'] } };
};

/* ================================================================ K-744 Faktabok eller sagobok? */
/** a magnifying glass: the sign of the fact book (it looks at how things really are) */
const lensSign = (px) => A.svg(px, px, `<path d="M${px * 0.6} ${px * 0.6} L${px * 0.92} ${px * 0.92}" stroke="#6B4A2E" stroke-width="${px * 0.14}" stroke-linecap="round"/><circle cx="${px * 0.4}" cy="${px * 0.4}" r="${px * 0.3}" fill="#DCEFF5" stroke="${A.OUT}" stroke-width="${px * 0.08}"/><path d="M${px * 0.27} ${px * 0.32} Q${px * 0.32} ${px * 0.22} ${px * 0.42} ${px * 0.2}" fill="none" stroke="#FFFFFF" stroke-width="${px * 0.05}" stroke-linecap="round"/>`);
function bookCard(kind, w, h) {
  const bear = kind === 'fakta' ? 'brunbjörn' : 'björn';
  const inner = kind === 'fakta'
    ? `<div style="position:relative;width:${Math.round(Math.min(w - 16, h * 0.95))}px;height:${Math.round(Math.min(h * 0.7, (w - 16) * 0.7))}px">${pic('skog', Math.round(Math.min(h * 0.7, (w - 16) * 0.66)), '', 0, 'position:absolute;left:0;top:0')}<div style="position:absolute;right:0;bottom:0">${pic(bear, Math.round(Math.min(h * 0.5, (w - 16) * 0.48)))}</div><div style="position:absolute;left:2px;bottom:2px">${art(lensSign(Math.round(Math.min(h * 0.26, 70))), 'data-svb-sign="lupp"')}</div></div>`
    : `<div style="position:relative;width:${Math.round(h * 0.6)}px;height:${Math.round(h * 0.7)}px">${pic(bear, Math.round(h * 0.56), '', 0, 'position:absolute;left:0;bottom:0')}<div style="position:absolute;left:${Math.round(h * 0.15)}px;top:-4px">${pic('krona', Math.round(h * 0.3), 'data-svb-signpic="1"')}</div></div>`;
  return `<div data-svb-book="${kind}" data-dk-box style="box-sizing:border-box;width:${w}px;height:${h}px;border:4px solid ${kind === 'fakta' ? T.teal : T.coral};border-radius:10px;background:#FFFFFF;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:6px">${label(kind === 'fakta' ? 'Faktabok' : 'Sagobok', 19, { head: true })}${inner}</div>`;
}
PAGES.faktasaga = (lv, rng) => {
  let html = '';
  const teach = [];
  if (lv < 3) {
    const nEach = lv === 1 ? 2 : 4;
    const items = rng.shuffle(rng.shuffle(B.BEAR.filter((x) => x.book === 'fakta')).slice(0, nEach).concat(rng.shuffle(B.BEAR.filter((x) => x.book === 'saga')).slice(0, nEach)));
    html += `<div data-svb-zone="books" style="display:flex;justify-content:space-around;width:${W}px">${['fakta', 'saga'].map((k) => col(bookCard(k, 300, lv === 1 ? 350 : 230) + dot(`data-svb-bookdot="${k}"`), 6)).join('')}</div>`;
    const px = lv === 1 ? 146 : 100;
    const perRow = lv === 1 ? 4 : 4;
    const rowsN = Math.ceil(items.length / perRow);
    for (let r = 0; r < rowsN; r++) html += `<div data-svb-zone="pics" style="display:flex;justify-content:space-around;width:${W}px">${items.slice(r * perRow, r * perRow + perRow).map((x, k) => col(dot() + card(pic(x.pic, px), px + 16, px + 16, `data-svb-bear="${esc(x.pic)}" data-svb-book-answer="${x.book}"`, 'padding:2px') + label(String(r * perRow + k + 1), 18, { head: true }), 4)).join('')}</div>`;
    teach.push({ b: 'Säg för varje bild:', t: items.map((x, k) => `${k + 1}. ${x.s}`).join(' ') });
    teach.push({ b: 'Samtal:', t: 'en faktabok berättar hur björnen är på riktigt, en sagobok kan hitta på. Barnen drar ett streck från varje bild till den bok den hör hemma i.' });
    return { html, teach, meta: { items: items.map((x) => x.pic) } };
  }
  const sent = rng.shuffle(rng.shuffle(B.BEAR_SENT.filter((x) => x.book === 'fakta')).slice(0, 3).concat(rng.shuffle(B.BEAR_SENT.filter((x) => x.book === 'saga')).slice(0, 3)));
  html += `<div data-svb-zone="books" style="display:flex;justify-content:space-around;width:${W}px">${['fakta', 'saga'].map((k) => bookCard(k, 230, 196)).join('')}</div>`;
  const mini = (k) => `<div data-dk-box data-svb-minibook="${k}" style="box-sizing:border-box;width:120px;height:64px;border:3px solid ${k === 'fakta' ? T.teal : T.coral};border-radius:8px;display:flex;align-items:center;justify-content:center">${label(k === 'fakta' ? 'Faktabok' : 'Sagobok', 16)}</div>`;
  html += `<div data-svb-zone="rows" style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:10px 18px;width:${W}px;${GROW}">${sent.map((x, k) => card(row(label(String(k + 1), 22, { head: true }) + `<div data-svb-one="mening ${k + 1}" style="display:flex;gap:10px">${['fakta', 'saga'].map((b) => `<div data-svb-answer="${b === x.book ? 'right' : 'no'}">${mini(b)}</div>`).join('')}</div>`, 12), 'auto', 'auto', `data-svb-sentrow="${k + 1}"`, 'padding:6px 8px')).join('')}</div>`;
  teach.push({ b: 'Läs meningarna:', t: sent.map((x, k) => `${k + 1}. ${x.s}`).join(' ') });
  teach.push({ b: 'Så gör barnen:', t: 'ringar in den bok som meningen hör till: faktaboken om det är på riktigt, sagoboken om det är påhittat.' });
  return { html, teach, meta: { items: sent.map((x) => x.s) } };
};

/* ================================================================ G1-734 Personerna i berättelsen */
const FACE_PIC = { 'rädd': 'emotions/scared', ledsen: 'emotions/sad', glad: 'emotions/happy' };
PAGES.personer = (lv, rng) => {
  const S = B.SAM;
  const nR = lv === 1 ? 2 : lv === 2 ? 3 : 4;
  const words = rng.shuffle(rng.shuffle(S.bank.right).slice(0, nR).map((w) => ({ w, ok: 1 })).concat(rng.shuffle(S.bank.wrong).slice(0, nR).map((w) => ({ w, ok: 0 }))));
  const faces = shuffleNot(rng, S.moments.map((m) => m.face), sameOrder(S.moments.map((m) => m.face)));
  const fpx = lv === 3 ? 48 : 54;
  const faceImg = (f) => `<img class="ws-icon" data-svb-pic="${f}" data-svb-src="${FACE_PIC[f]}" src="${K.src(FACE_PIC[f])}" alt="" style="width:${fpx}px;height:${fpx}px;display:block;object-fit:contain">`;
  let html = `<div style="display:flex;gap:12px;width:${W}px;${GROW}">` +
    card(label('Sam', 20, { head: true }) + drawBox(240, 110, '', 'c'), 270, 'auto', 'data-svb-sam="1"', 'padding:6px', true) +
    card(label('Orden', 18, { head: true }) + `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px 14px">${words.map((x) => `<div data-dk-box data-svb-bankword="${esc(x.w)}" data-svb-fits="${x.ok}" style="box-sizing:border-box;padding:${lv === 3 ? 3 : 6}px 14px;border:2px solid ${T.grid};border-radius:999px;background:#FFFFFF;display:flex;justify-content:center">${label(x.w, 19)}</div>`).join('')}</div>`, W - 282, 'auto', 'data-svb-bank="1"', 'padding:8px', true) + '</div>';
  html += card(`<div style="display:flex;justify-content:space-between;align-items:center;width:100%"><div style="display:flex;flex-direction:column;gap:${lv === 3 ? 4 : 10}px">${faces.map((f) => row(faceImg(f) + dot(), 10)).join('')}</div><div style="width:140px"></div><div style="display:flex;flex-direction:column;gap:${lv === 3 ? 6 : 22}px">${S.moments.map((m, k) => row(dot() + `<div data-dk-box data-svb-moment="${m.id}" data-svb-moment-face="${m.face}" style="box-sizing:border-box;width:190px;padding:6px 10px;border:2.5px solid ${T.teal};border-radius:12px;display:flex;gap:8px;align-items:center">${label(String(k + 1), 20, { head: true })}${label(m.name, 20)}</div>`, 10)).join('')}</div></div>`, W, 'auto', 'data-svb-faces="1"', 'padding:8px 12px');
  if (lv === 3) html += card(label('Först var Sam … men till sist …', 17, { align: 'left' }) + writeRows(2, W - 40, 46), W, 'auto', 'data-svb-changed="1"', 'padding:4px 12px;gap:2px;align-items:flex-start', true);
  const teach = [
    { b: `Läs berättelsen ”${S.title}”:`, t: S.text, off: true },
    { b: 'Orden:', t: words.map((x) => x.w).join(', ') + '. Läs orden högt; barnen ringar in de ord som passar Sam och berättar var i berättelsen de fick veta det.' },
    { b: 'Ansiktena:', t: 'Början: rädd. Mitten: ledsen (rädd går också att försvara). Slutet: glad.', off: true },
    // the words of THIS page that fit Sam (BRIEF-4 item 8): snäll is defensible, never required
    { b: 'Orden som passar Sam:', t: (() => { const fit = words.filter((x) => x.ok && x.w !== 'snäll').map((x) => x.w), sn = words.some((x) => x.ok && x.w === 'snäll'); return (fit.length ? fit.join(', ') + (sn ? ' (snäll går att försvara)' : '') : 'snäll (det går att försvara)') + '.'; })(), off: true },
  ];
  return { html, teach, meta: { items: words.map((x) => x.w).concat(faces) } };
};

/* ================================================================ G1-735 Lyssna och återberätta */
PAGES.aterberatta = (lv, rng, ctx) => {
  const sg = B.SAGAS[((Number(ctx.variant) || rng.int(1, 3)) - 1) % B.SAGAS.length];
  const parts = ['Början', 'Mitten', 'Slutet'];
  const cut = lv === 1 ? sg.seq.slice() : lv === 2 ? sg.seq.concat([sg.foil]) : sg.seq.slice(0, 2);
  // never in the saga's order (the picture that is not in the saga left out)
  const order = shuffleNot(rng, cut, (s) => s.filter((p) => sg.seq.includes(p)).join() === sg.seq.filter((p) => cut.includes(p)).join());
  const px = lv === 2 ? 108 : 124;
  let html = card(label('Klipp ut bilderna.', 17) + row(order.map((p) => cutPiece(pic(p, px), px + 26, px + 26, `data-svb-cutpic="${esc(p)}" data-svb-place="${sg.seq.indexOf(p)}"`)).join(''), 18), W, 'auto', 'data-svb-cutstrip="1"', 'padding:8px', true);
  const gw = Math.floor((W - 40) / 3);
  // (2026-11-30: the story went to the teacher's page — the glue boxes take the room it left, 190 → 260 px)
  html += `<div data-svb-zone="strip" style="display:flex;gap:10px;width:${W}px">${parts.map((p, k) => col(label(`${k + 1}. ${p}`, 19, { head: true }) + (lv === 3 && k === 2 ? drawBox(gw, 260) : glueBox(gw, 260, `data-svb-glueplace="${k}"`)), 6)).join('')}</div>`;
  html += card(row(label('Min kompis kryssar för de delar jag berättade:', 17, { wrap: true, width: 220, align: 'left' }) + parts.map((p) => row(tickBox(34) + label(p, 17), 6)).join(''), 18, 'width:100%;justify-content:flex-start'), W, 'auto', 'data-svb-partner="1"', 'padding:8px 12px');
  const teach = [
    { b: `Läs berättelsen ”${sg.title}”:`, t: sg.text, off: true },
    // the cards as they are drawn (BRIEF-4 item 10): what each card shows, the part of the story it stands for, and the
    // card that does not belong
    { b: 'Korten:', t: sg.seq.map((p, k) => `${parts[k].toLowerCase()} – ${lv === 3 && k === 2 ? 'inget kort, barnet ritar själv' : sg.drawn[p]} (${sg.partText[p].replace(/\.$/, '')})`).join(' · ') + '. Korten visar inte ' + (sg.id === 'grodan' ? 'grodan' : 'Ali och morfar') + '.' + (lv === 2 ? ` ${sg.drawn[sg.foil].charAt(0).toUpperCase() + sg.drawn[sg.foil].slice(1)} hör inte till berättelsen: barnet lägger den åt sidan.` : ''), off: true },
    { b: 'Återberätta:', t: 'barnen klistrar bilderna på remsan och återberättar berättelsen för en kompis med remsan som stöd. Kompisen kryssar när början, mitten och slutet har kommit med.' + (lv === 3 ? ' På nivå 3 ritar barnet själv slutet.' : '') },
  ];
  return { html, teach, meta: { items: cut.slice(), saga: sg.id } };
};

/* ================================================================ G1-736 Sånger, ramsor och dikter */
PAGES.dikt = (lv, rng, ctx) => {
  const p = B.POEMS[((Number(ctx.variant) || rng.int(1, 3)) - 1 + rng.int(0, 2)) % B.POEMS.length];
  const rhymeWords = new Set(p.pairs.flat());
  const boldWords = new Set((p.rhymes || p.pairs).flat());
  // one printed line per rhyme line: the largest cap height (≤ 42, L3 ≤ 38) at which the longest line fits beside the pictures
  const picW = p.pics.length > 2 ? 100 : 116;
  const avail = W - 36 - 12 - picW - 8;
  const lineW = (l, li, c) => l.split(/\s+/).reduce((a, w, i, ws) => a + (lv === 3 && li === 3 && i === ws.length - 1 ? Math.max(c * 4.2, 110) + 14 : K.SVA.textSvg(w, { capH: c }).w), 0) + (l.split(/\s+/).length - 1) * Math.round(c * 0.75);
  let capH = lv === 3 ? 38 : 42;
  while (capH > 26 && p.lines.some((l, li) => lineW(l, li, capH) > avail)) capH--;
  const lines = p.lines.map((l, li) => {
    const ws = l.split(/\s+/);
    // (live fix round 6, REVIEW-6: every word that rhymes is bold — «ror» with «stor» and «mor», as the teacher's page lists them)
    const bold = lv === 1 ? ws.map((w, i) => (boldWords.has(w.replace(/[.,!?]+$/, '')) ? i : -1)).filter((i) => i >= 0) : [];
    const gap = lv === 3 && li === 3 ? [ws.length - 1] : [];
    // (round 6: on level 1, where the rhymes are bold, every rhyming word carries its rhyme group — «ror» with «stor» and
    // «mor»; levels 2 and 3 keep their marks as they were)
    const marks = lv === 1 ? boldWords : rhymeWords, groups = lv === 1 ? (p.rhymes || p.pairs) : p.pairs;
    const line = readLine(l, capH, { bold, gap, attrs: `data-svb-poemline="${li}"`, wordAttrs: (i, w) => (marks.has(w) ? `data-svb-rhyme="${groups.findIndex((pr) => pr.includes(w))}"` : '') });
    return li === 0 ? `<div data-svb-dots="1" style="display:flex;flex-direction:column;gap:2px"><div data-dk-box data-svb-dotspace="1" style="height:34px;border-bottom:2px dotted ${T.grid};width:100%"></div>${line}</div>` : line;
  }).join('');
  const pics = p.pics.map((q) => pic(q, picW)).join('');
  let html = card(`<div style="display:flex;justify-content:space-between;align-items:center;width:100%;gap:12px"><div style="display:flex;flex-direction:column;gap:${capH < 36 ? 20 : 14}px">${lines}</div><div style="display:flex;flex-direction:column;gap:14px">${pics}</div></div>`, W, 'auto', 'data-svb-poem="1"', 'padding:14px 18px;align-items:flex-start', true);
  html += card(growRow(label('Min bild till ramsan:', 17, { wrap: true, width: 130, align: 'left' }) + drawBox(W - 170, 110, '', 'v')), W, 'auto', 'data-svb-picture="1"', 'padding:6px;' + GROW);
  const teach = [
    { b: 'Ramsan:', t: p.lines.join(' / ') + (lv === 3 ? ` (det sista ordet är ”${p.lines[3].split(/\s+/).pop().replace(/[.,!?]+$/, '')}”; alla ord som rimmar på ”${p.pairs[1][0]}” är rätt)` : ''), off: true },
    { b: 'Rimorden:', t: p.rhymes.map((r) => r.join(' – ')).join(' · ') + '.', off: true },   // BRIEF-4 item 9
    { b: 'Så gör ni:', t: 'läs ramsan i kör, lär er den utantill och klappa rytmen. Barnen sätter en prick över varje stavelse på första raden när klassen klappar (' + p.syll.map((s) => s.join('-')).join(' ') + ': ' + p.syll.flat().length + ' prickar).', off: true },
  ];
  return { html, teach, meta: { read: p.lines.slice(), items: [p.id] } };
};

/* ================================================================ G1-739 Läsa en kort berättelse */
const QSIGN = { vem: (px) => art(A.personSign(px), 'data-svb-sign="person"'), var: (px) => art(A.pinSign(px), 'data-svb-sign="plats"'), vad: (px) => pic('stjärna', px, 'data-svb-signpic="1"'), slut: (px) => art(A.smiley('glad', px), 'data-svb-sign="slut"') };
PAGES.berattelse = (lv, rng, ctx) => {
  const st = B.STORIES6[((Number(ctx.variant) || rng.int(1, 2)) - 1) % B.STORIES6.length];
  const idx = lv === 1 ? st.l1 : st.lines.map((_, i) => i);
  const text = idx.map((i) => st.lines[i]).join(' ');
  let html = card(read(st.title, 30, { kind: 'read' }).html + readLine(text, 22, { maxW: W - 40, attrs: 'data-svb-story="1"', rowGap: lv === 1 ? 16 : 10, space: 15 }), W, 'auto', 'data-svb-text="1"', 'padding:10px 16px;align-items:flex-start;gap:8px', true);
  const cw = Math.floor((W - 12) / 2);
  html += `<div data-svb-zone="questions" style="display:grid;grid-template-columns:${cw}px ${cw}px;gap:10px 12px;width:${W}px">${st.q.map((q) => {
    const opts = lv === 3 ? null : rng.shuffle(q.pics.map((p, k) => ({ p, ok: k === 0 ? 1 : 0 })));
    return card(row(QSIGN[q.kind](34) + readLine(q.q, 20, { attrs: `data-svb-question="${esc(q.q)}"` }), 8, 'width:100%;justify-content:flex-start') +
      (lv === 3 ? writeRows(1, cw - 24, 50, `data-svb-answerline="${esc(q.q)}"`) : `<div data-svb-one="${esc(q.q)}" style="display:flex;gap:10px">${opts.map((o) => `<div data-dk-box data-svb-answer="${o.ok ? 'right' : 'no'}" data-svb-option="${esc(o.p)}" style="padding:2px">${pic(o.p, lv === 1 ? 78 : 66)}</div>`).join('')}</div>`),
    cw, 'auto', `data-svb-q="${q.kind}"`, 'padding:6px 8px;align-items:flex-start');
  }).join('')}</div>`;
  html += card(row(label('Slutet:', 17) + ['glad', 'mellan', 'ledsen'].map((f) => art(A.smiley(f, 46), `data-svb-face="${f}"`)).join('') + writeRows(1, 250, 50, 'data-svb-endword="1"'), 14, 'width:100%;justify-content:flex-start'), W, 'auto', 'data-svb-ending="1"', 'padding:6px 12px');
  const teach = [
    { b: 'Texten:', t: `${idx.length} meningar med bokstäverna till och med h, j och d och hjärteorden till och med hon, mig och dig. Barnet läser först tyst, sedan högt för en kompis.` },
    { b: 'Svaren:', t: st.q.map((q) => `${q.q} ${q.ans}`).join(' · '), off: true },
  ];
  return { html, teach, meta: { read: [st.title, text].concat(st.q.map((q) => q.q)), items: st.q.map((q) => q.q), story: st.id } };
};

/* ================================================================ G1-744 Berättelse eller faktatext? */
PAGES.sortera = (lv, rng) => {
  const n = lv === 2 ? 7 : 5;
  const withPic = lv === 1;
  const sagaPool = withPic ? B.HARE_SAGA.filter((x) => x.pic) : B.HARE_SAGA;
  const factPool = withPic ? B.HARE_FACT.filter((x) => x.pic) : B.HARE_FACT;
  const nSaga = lv === 2 ? rng.int(3, 4) : rng.int(2, 3);
  // the first word never sorts the page: at least one story strip without Hugo first and one fact strip without Harar first
  // one sentence a content group (never two sentences that say the same thing)
  const distinct = (pool, k) => { const out = [], seen = new Set(); for (const x of rng.shuffle(pool)) { if (out.length >= k || seen.has(x.g)) continue; out.push(x); seen.add(x.g); } return out; };
  const pickKind = (pool, k, first) => { for (let t = 0; t < 80; t++) { const p = distinct(pool, k); if (p.some((x) => x.s.split(' ')[0] !== first)) return p; } return distinct(pool, k); };
  const items = rng.shuffle(pickKind(sagaPool, nSaga, 'Hugo').map((x) => ({ ...x, kind: 'saga' })).concat(pickKind(factPool, n - nSaga, 'Harar').map((x) => ({ ...x, kind: 'fakta' }))));
  const cw = Math.floor((W - 14) / 2);
  // a strip's printed height: one or two lines of text (measured with the school print), the picture at level 1
  const stripH = (x) => { const sw0 = Math.floor((W - 14) / 2) - (withPic && x.pic ? 74 : 20); const ws = x.s.split(' '); let lines = 1, w0 = 0; for (const w of ws) { const ww = K.SVA.textSvg(w, { capH: withPic ? 19 : 17 }).w; if (w0 && w0 + 12 + ww > sw0) { lines++; w0 = ww; } else w0 += (w0 ? 12 : 0) + ww; } return withPic ? Math.max(58, 12 + lines * 27 + (lines - 1) * 4) : Math.max(44, 12 + lines * 24 + (lines - 1) * 4); };
  // the story card: ONE hare (Hugo); the fact card: three hares (all hares)
  const head = (kind) => card(row((kind === 'saga'
    ? `<div data-svb-hares="1" style="width:70px;display:flex;justify-content:center">${pic('hare', 62)}</div>`
    : `<div data-svb-hares="3" style="position:relative;width:96px;height:66px">${[0, 1, 2].map((i) => `<div style="position:absolute;left:${i * 24}px;bottom:${i === 1 ? 10 : 0}px">${pic('hare', 46, i ? 'data-svb-signpic="1"' : '')}</div>`).join('')}</div>`) + col(label(kind === 'saga' ? 'Berättelse' : 'Fakta', 22, { head: true }) + read(kind === 'saga' ? 'Haren Hugo' : 'Harar', 22).html, 4, 'align-items:flex-start'), 12, 'justify-content:flex-start;width:100%'),
  cw, 'auto', `data-svb-sortcard="${kind}"`, `padding:6px 10px;border-color:${kind === 'saga' ? T.coral : T.teal}`);
  let html = `<div data-svb-zone="cards" style="display:flex;gap:14px;width:${W}px;${GROW}">${['saga', 'fakta'].map((k) => `<div style="display:flex;flex-direction:column;gap:6px;align-items:center">${head(k)}<div class="svb-glue" data-dk-box data-svb-glue="1" data-svb-sortglue="${k}" style="width:${cw}px;min-height:${Math.max(lv === 1 ? 160 : lv === 2 ? 150 : 140, items.filter((x) => x.kind === k).reduce((a, x) => a + stripH(x), 0) + 10)}px;flex:1 1 auto"></div></div>`).join('')}</div>`;
  const sw = Math.floor((W - 14) / 2);
  html += `<div data-svb-zone="strips" style="display:grid;grid-template-columns:${sw}px ${sw}px;gap:4px 14px;width:${W}px">${items.map((x) => `<div class="svb-cut" data-dk-box data-svb-cut="1" data-svb-stripkind="${x.kind}" style="width:${sw}px;min-height:${withPic ? 58 : 40}px;padding:3px 8px;justify-content:flex-start;gap:8px">${(withPic && x.pic ? (x.pic === 'harar' ? `<div data-svb-hares="3" style="position:relative;width:74px;height:50px;flex-shrink:0">${[0, 1, 2].map((i) => `<div style="position:absolute;left:${i * 14}px;bottom:${i === 1 ? 4 : 0}px">${pic('hare', 46, i ? 'data-svb-signpic="1"' : '')}</div>`).join('')}</div>` : pic(x.pic, 46)) : '') + readLine(x.s, withPic ? 19 : 17, { maxW: sw - (withPic && x.pic ? 74 : 20), space: 12, rowGap: 4, attrs: `data-svb-strip="${esc(x.s)}" data-svb-kind="${x.kind}"` })}</div>`).join('')}</div>`;
  if (lv === 3) html += `<div data-svb-zone="own" style="display:flex;gap:14px;width:${W}px">${['Min faktamening:', 'Min berättelsemening:'].map((t) => card(label(t, 16, { align: 'left' }) + writeRows(2, cw - 20, 48), cw, 'auto', 'data-svb-ownsentence="1"', 'padding:6px;align-items:flex-start', true)).join('')}</div>`;
  const teach = [
    { b: 'Sortera:', t: 'en berättelse berättar vad som hände haren Hugo, en enda hare med namn. En faktamening gäller för alla harar. Barnen klipper ut remsorna och klistrar in dem under rätt kort. Läs korten Berättelse och Fakta för barnen.' },
    { b: 'Facit:', t: 'berättelse: ' + items.filter((x) => x.kind === 'saga').map((x) => x.s).join(' ') + ' Fakta: ' + items.filter((x) => x.kind === 'fakta').map((x) => x.s).join(' '), off: true },
  ];
  return { html, teach, meta: { read: items.map((x) => x.s).concat(['Haren Hugo', 'Harar']), items: items.map((x) => x.s) } };
};

/* ================================================================ G1-745 Läsa en faktatext om ett djur */
const QCOL = { blå: '#4A7BD0', röd: '#D9534F', grön: '#3E9B5A' };
PAGES.faktatext = (lv, rng) => {
  const Fx = B.FOX;
  const answers = Fx.facts.filter((f) => f.q);
  const others = rng.shuffle(Fx.facts.filter((f) => !f.q));
  const chosen = lv === 1 ? answers.concat(others.slice(0, 1)) : answers.concat(others);
  const sentences = rng.shuffle(chosen);
  let html = card(`<div style="display:flex;gap:12px;align-items:center;width:100%"><div style="display:flex;flex-direction:column;gap:${lv === 1 ? 12 : 4}px;flex:1 1 auto">${read(Fx.title, 30).html}${sentences.map((f) => readLine(f.s, 20, { space: 13, attrs: `data-svb-fact="${esc(f.s)}"${f.q ? ` data-svb-answers="${f.q}"` : ''}` })).join('')}</div>${pic('räv', 104)}</div>`, W, 'auto', 'data-svb-text="1"', 'padding:6px 12px', true);
  html += Fx.questions.map((q) => {
    const sgn = q.sym === 'mat' ? art(A.plateSign(44), 'data-svb-sign="mat"') : pic(q.sym, 44, 'data-svb-signpic="1"');
    return card(growRow(`<div data-dk-box data-svb-qframe="${q.color}" style="box-sizing:border-box;padding:3px;border:4px solid ${QCOL[q.color]};border-radius:10px;line-height:0">${sgn}</div>` + col(readLine(q.text, 20, { space: 12, attrs: `data-svb-question="${esc(q.text)}"` }) + `<div data-dk-box data-svb-colortag="${q.color}" style="display:flex;align-items:center;gap:6px;padding:2px 10px 2px 4px;border:3px solid ${QCOL[q.color]};border-radius:999px;margin-top:4px"><span style="display:block;width:18px;height:18px;border-radius:50%;background:${QCOL[q.color]}"></span>${read(q.color, 18, { attrs: `data-svb-colorword="${q.color}"` }).html}</div>`, 2, 'align-items:flex-start;width:236px') +
      (lv === 3 ? writeRows(2, W - 350, 46, `data-svb-answerline="${q.q}"`) : drawBox(W - 350, 70, '', 'v')), 10, 'justify-content:flex-start'), W, 'auto', `data-svb-q="${q.q}"`, 'padding:4px 10px;' + GROW);
  }).join('');
  const teach = [
    { b: 'Svaren:', t: Fx.questions.map((q) => `${q.text} ${Fx.facts.find((f) => f.q === q.q).ans} (${q.color})`).join(' · '), off: true },
    { b: 'Så gör barnet:', t: 'läser texten, letar upp svaret och stryker under det med den färg som står vid frågan.' + (lv === 3 ? ' Sedan skriver barnet svaren med egna ord.' : ' Sedan ritar barnet svaret i rutan.') },
  ];
  return { html, teach, meta: { read: [Fx.title].concat(sentences.map((f) => f.s), Fx.questions.map((q) => q.text), Fx.questions.map((q) => q.color)), items: sentences.map((f) => f.s) } };
};

/* ================================================================ G1-746 Rubrik, bild och bildtext */
PAGES.bildtext = (lv, rng) => {
  const caps = rng.shuffle(B.FARM.captions);
  // level 2: the animal without a caption is one a child names for sure (B.FARM.writeOk), never the sheep
  if (lv === 2 && !B.FARM.writeOk.includes(caps[4].pic)) { const k = rng.pick([0, 1, 2, 3].filter((i) => B.FARM.writeOk.includes(caps[i].pic))); [caps[4], caps[k]] = [caps[k], caps[4]]; }
  const page2 = caps.slice(0, 2), pairs = caps.slice(2, 5);
  let html = card(read(B.FARM.heading, 34, { attrs: 'data-svb-heading="1"' }).html + row(page2.map((c) => col(pic(c.pic, lv === 3 ? 120 : 132) + readLine(c.s, 20, { attrs: `data-svb-caption="${esc(c.s)}"` }), 6)).join(''), 40, 'justify-content:center'), W, 'auto', 'data-svb-factpage="1"', 'padding:10px', true);
  if (lv < 3) {
    const nPairs = lv === 1 ? 3 : 2;
    const shown = pairs.slice(0, nPairs);
    const capOrder = shuffleNot(rng, shown, sameOrder(shown));
    const rows = shown.map((c, k) => `<div style="display:flex;align-items:center;justify-content:space-between;width:${W - 30}px">${row(pic(c.pic, 96, `data-svb-pairpic="${esc(c.pic)}"`) + dot(), 10)}${row(dot() + `<div data-dk-box data-svb-paircap="${esc(capOrder[k].pic)}" style="box-sizing:border-box;width:320px;padding:8px 12px;border:2px solid ${T.grid};border-radius:10px">${readLine(capOrder[k].s, 21)}</div>`, 10)}</div>`).join('');
    html += card(rows, W, 'auto', 'data-svb-pairs="1"', 'padding:8px 14px;gap:12px;justify-content:space-around;' + GROW);
    if (lv === 2) { const c = pairs[2]; html += card(row(pic(c.pic, 96, `data-svb-missing="${esc(c.pic)}"`) + col(label('Bildtext:', 16, { align: 'left' }) + writeRows(1, W - 180, 54), 4, 'align-items:flex-start'), 14, 'width:100%;justify-content:flex-start'), W, 'auto', 'data-svb-writecap="1"', 'padding:6px 12px', true); }
  } else {
    html += card(growRow(drawBox(300, 200, '', 'v') + col(label('Rubrik:', 16, { align: 'left' }) + writeRows(1, W - 360, 54) + label('Bildtext:', 16, { align: 'left' }) + writeRows(2, W - 360, 50), 4, 'align-items:flex-start'), 14), W, 'auto', 'data-svb-own="1"', 'padding:8px 12px;' + GROW, true);
  }
  const teach = [
    { b: 'Faktasidan:', t: `rubriken ”${B.FARM.heading}” berättar vad sidan handlar om. Bildtexten står under bilden och berättar vad bilden visar.` },
    { b: 'Så gör barnet:', t: 'ringar in rubriken med rött och bildtexterna på faktasidan med blått.' + (lv === 1 ? ' Sedan drar barnet ett streck från varje bild till rätt bildtext.' : lv === 2 ? ` Sedan drar barnet ett streck från varje bild till rätt bildtext och skriver bildtexten till ${({ gris: 'grisen', ko: 'kon', 'häst': 'hästen', 'höna': 'hönan', 'får': 'fåret' })[pairs[2].pic]} (till exempel ”${pairs[2].s}”).` : ' Sedan ritar barnet ett djur och skriver en rubrik och en bildtext.'), off: lv === 2 },
  ];
  return { html, teach, meta: { read: [B.FARM.heading].concat(page2.map((c) => c.s), lv < 3 ? pairs.slice(0, lv === 1 ? 3 : 2).map((c) => c.s) : []), items: caps.map((c) => c.pic) } };
};

/* ================================================================ G1-749 Läsa en bildinstruktion */
PAGES.bildinstr = (lv, rng) => {
  const Br = B.BRUSH;
  const steps = lv === 1 ? Br.steps.slice(0, 3) : Br.steps.slice();
  const missing = lv === 3 ? rng.int(1, 3) : -1;   // never the first step (the instruction must start)
  const picSteps = steps.map((s, k) => ({ ...s, n: k + 1 })).filter((s) => s.n - 1 !== missing);
  const order = shuffleNot(rng, picSteps, sameOrder(picSteps));
  const sw = 410;
  // the steps (left, a dot at the end of each to start a line); the pictures (right, a dot before each, a box for the
  // step's number under each)
  const stepRows = steps.map((s, k) => k === missing
    ? card(row(label(`${k + 1}.`, 22, { head: true }) + col(writeRows(1, sw - 60, 50, 'data-svb-missingstep="1"') + drawBox(sw - 60, 76, '', 'c'), 4, 'flex:1 1 auto;align-self:stretch'), 10, 'width:100%;justify-content:flex-start;flex:1 1 auto;align-items:stretch'), sw, 'auto', `data-svb-step="${k + 1}"`, 'padding:4px 8px;' + GROW, true)
    : card(row(label(`${k + 1}.`, 22, { head: true }) + readLine(s.s, 22, { maxW: sw - 80, attrs: `data-svb-steptext="${k + 1}"` }) + `<div style="flex:1 1 auto"></div>` + (lv === 3 ? '' : dot()), 10, 'width:100%;justify-content:flex-start'), sw, 'auto', `data-svb-step="${k + 1}"`, 'padding:8px 10px;' + GROW));
  const px = lv === 1 ? 128 : lv === 2 ? 84 : 104;
  const pics = order.map((s) => row((lv === 3 ? '' : dot()) + col(pic(s.pic, px) + numBox(44, `data-svb-stepno="${s.n}"`), 4), 6)).join('');
  let html = card(read(Br.title, 30).html, W, 'auto', 'data-svb-title="1"', 'padding:6px', true);
  html += `<div data-svb-zone="steps" style="display:flex;justify-content:space-between;align-items:stretch;width:${W}px;${GROW}"><div style="display:flex;flex-direction:column;gap:12px;width:${sw}px">${stepRows.join('')}</div>` +
    `<div style="display:flex;flex-direction:column;justify-content:space-around;gap:8px">${pics}</div></div>`;
  const teach = [
    { b: 'Instruktionen:', t: Br.steps.map((s, k) => `${k + 1}. ${s.s}`).join(' ') + (lv === 1 ? ' (nivå 1: de tre första stegen)' : ''), off: lv === 3 },   // level 3: the missing step
    { b: 'Samtal:', t: 'följ stegen i ordning och prata om varför ordningen är viktig: man kan inte borsta tänderna innan det är tandkräm på borsten.' + (lv === 3 ? (missing === Br.steps.length - 1
      // the last step (BRIEF-4 item 7): every sensible last step is right
      ? ` På nivå 3 saknas steg ${missing + 1}: alla rimliga sista steg är rätt (till exempel ”${Br.steps[missing].s}” eller ”Skölj munnen.”).`
      : ` På nivå 3 saknas steg ${missing + 1} (”${Br.steps[missing].s}”): barnet ritar och skriver det.`) : ''), off: lv === 3 },
  ];
  return { html, teach, meta: { read: [Br.title].concat(steps.filter((_, k) => k !== missing).map((s) => s.s)), items: steps.map((s) => s.pic) } };
};

function makeBockerType(spec) { return K.makeSvbType(PAGES, spec); }
module.exports = { makeBockerType, PAGES };
