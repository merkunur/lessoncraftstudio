/**
 * ljud-sv-2a.js — the spelling and sound pages of Batch SV-2a (Daily Teaching System Stage F-3, 2026-12-08), Swedish
 * årskurs 2. One mode each:
 *   G2-703 langkort   Lång eller kort vokal: words to say, mark (a stroke over a long vowel, a dot over a short one) and
 *                     write in the right box (1: eight one-syllable picture words, 2: ten one- and two-syllable, 3: twelve
 *                     words without pictures)
 *   G2-704 dubbel     Dubbelteckning: picture words with the consonant left out, one letter or two (1: t and s, 2: l m n
 *                     p t s, 3: twelve words by dictation) and pairs to ring the word with the short vowel
 *   G2-705 tvaolika   Dubbel konsonant eller två olika: picture words sorted by what follows the short vowel (1: six,
 *                     2: twelve), 3: the right spelling in six sentences
 *   G2-706 ordpar     Ordpar: glas eller glass (1: pictures and their word, pairs to mark; 2: six sentences; 3: four and
 *                     own sentences)
 *   G2-707 kck        K eller ck: picture words with k or ck left out and sorted (1: six, 2: ten), 3: eight and pairs
 *                     (tak / tack) in own sentences
 *   G2-708 mm         M eller mm: word and form (rum, rummet), sentences with an m-gap, a text with three wrong words
 *   G2-709 diktamen   Diktamen: the answer sheet (mark the vowel, then write; 1: one-syllable words, 2: two-syllable,
 *                     3: words and longer sentences), the dictation on the teacher's page
 *   G2-719 mjukhard   Hårda och mjuka vokaler: the two rings and words on k (1), k and g (2), k, g and sk (3)
 *   G2-720 sj         Sj-ljudet: sj, sk, skj, stj left out of picture words and sorted (1: sj and sk, 2: all four, 3:
 *                     dictation into the four boxes)
 *   G2-721 tj         Tj-ljudet: tj, k and kj left out (1: tj and k, 2: and kj) and pairs to ring the tj-word, 3: twelve
 *                     words sorted into the sj-ljud and the tj-ljud
 *   G2-722 jljud      J-ljudet: j, g, hj (1), all six spellings (2), dictation (3); jul / hjul, jord / gjord
 *   G2-723 sjtj       Sj eller tj? Picture words written in the box of their sound (1: eight, 2: fourteen, 3: dictation)
 * Every closed item has ONE right answer stamped on the page (data-s2a-gap, data-s2a-len, data-svb-answer, data-s2a-bin
 * keys in meta), never printed; where answers sit is drawn by the seeded rng and gated over 400 seeds a level
 * (qa/verify-f-sv-2a.js). Pictures: colour library pictures only (data/literacy/sv-2a.js PICS). Swedish only; themeless;
 * PDF only.
 */
'use strict';
const K = require('./kit-sv-2a.js');

const { B, W, T, esc, label, read, readLine, card, writeRows, frame, markWord, option, choice, bin, lengthSign, mouth, numeral, pic, tickBox, art } = K;

/* ================================================================ helpers */
/** k items from A and n-k from B (k drawn in [lo, hi]), in a seeded order */
function split(rng, A, Bp, n, lo, hi) {
  const k = rng.int(Math.max(lo, n - Bp.length), Math.min(hi, A.length));
  return rng.shuffle(rng.sample(A, k).concat(rng.sample(Bp, n - k)));
}
/** a grid that fills the rest of the page: rows stretch, every cell a card */
const grid = (cells, cols, minRow, gap = 10, extra = '') => `<div style="display:grid;grid-template-columns:repeat(${cols},minmax(0,1fr));grid-auto-rows:minmax(${minRow}px,1fr);gap:${gap}px;width:${W}px;flex:1 1 auto;${extra}">${cells.join('')}</div>`;
/** a picture of a bank word, or a drawn numeral ('#7', '#20') */
const picOr = (key, px) => (key && key[0] === '#' ? art(numeral(key.slice(1), px), `data-s2a-drawn="${esc(key)}"`) : `<div data-dk-box style="line-height:0;flex-shrink:0">${pic(key, px)}</div>`);
/** a cream card holding an item, stretched to its grid cell */
const cell = (inner, attrs = '', gap = 6) => card(inner, '100%', '100%', attrs, `gap:${gap}px;padding:6px 4px`, true);
/** a card with the picture beside its word (two columns of items) */
const rcell = (inner, attrs = '') => card(inner, '100%', '100%', attrs, 'flex-direction:row;justify-content:flex-start;gap:14px;padding:4px 12px', true);
/** a heading of the child's part (the teacher reads it) */
const head = (t, size = 17) => label(t, size, { head: true });
/** a row of bins */
const binRow = (bins, gap = 14) => `<div style="display:flex;justify-content:center;gap:${gap}px;width:${W}px;flex-shrink:0">${bins.join('')}</div>`;
const facit = (t) => ({ b: 'Facit:', t, off: true });

/* ================================================================ G2-703 lång eller kort vokal */
function langkort(level, rng) {
  let items, cols, px, capH, rows;
  if (level === 1) { items = split(rng, B.LEN1.filter((x) => x[1] === 'lang'), B.LEN1.filter((x) => x[1] === 'kort'), 8, 3, 5); cols = 4; px = 80; capH = 26; rows = 5; }
  else if (level === 2) {
    const one = rng.int(3, 5);
    const pool1 = rng.sample(B.LEN1, one), pool2 = rng.sample(B.LEN2, 10 - one);
    items = rng.shuffle(pool1.concat(pool2));
    const nl = items.filter((x) => x[1] === 'lang').length;
    if (nl < 4 || nl > 6) items = split(rng, B.LEN1.filter((x) => x[1] === 'lang').slice(0, 0).concat(rng.sample(B.LEN1.filter((x) => x[1] === 'lang'), 2), rng.sample(B.LEN2.filter((x) => x[1] === 'lang'), 3)), rng.sample(B.LEN1.filter((x) => x[1] === 'kort'), 2).concat(rng.sample(B.LEN2.filter((x) => x[1] === 'kort'), 3)), 10, 4, 6);
    cols = 5; px = 62; capH = 22; rows = 6;
  } else { items = split(rng, B.LEN3.filter((x) => x[1] === 'lang'), B.LEN3.filter((x) => x[1] === 'kort'), 10, 4, 6); cols = 4; px = 0; capH = 28; rows = 6; }
  const cells = items.map(([w, len]) => cell((px ? picOr(w, px) : '') + markWord(w, capH, len), `data-s2a-item="${esc(w)}"`));
  const binHead = (kind, t) => `<div style="display:flex;align-items:center;gap:8px">${lengthSign(kind, 30)}${label(t, 17, { head: true })}</div>`;
  const html = grid(cells, cols, px ? px + capH * 2.4 + 20 : capH * 3.2, 10) +
    binRow([bin('lang', binHead('lang', 'Lång vokal'), rows, 330, 48), bin('kort', binHead('kort', 'Kort vokal'), rows, 330, 48)]);
  const long = items.filter((x) => x[1] === 'lang').map((x) => x[0]), short = items.filter((x) => x[1] === 'kort').map((x) => x[0]);
  return {
    html,
    teach: [{ b: 'Så gör ni:', t: 'säg ordet högt och lyssna på vokalen. Streck under lång vokal, prick under kort vokal. Skriv sedan ordet i rätt ruta.' },
      facit(`lång vokal: ${long.join(', ')}. Kort vokal: ${short.join(', ')}.`)],
    meta: { words: items.map((x) => x[0]), answers: items.map((x) => x[1]) },
  };
}

/* ================================================================ G2-704 dubbelteckning */
/**
 * The word pairs: the sign before each pair (a line: a long vowel, a dot: a short vowel) says which word to ring, so the
 * right word is the longer one only when the sign is a dot. The signs are as many of each as the pairs allow, in a
 * shuffled order. Returns the pairs with the word to ring.
 */
function pairRow(rng, n, avoid = []) {
  const pairs = rng.sample(B.PAIRS.filter((p) => !p.some((w) => avoid.includes(w))), n);
  const half = Array.from({ length: Math.floor(n / 2) }, () => ['lang', 'kort']).flat();
  const wants = rng.shuffle(n % 2 ? half.concat(rng.pick(['lang', 'kort'])) : half);
  const groups = pairs.map(([l, s], i) => { const opts = rng.shuffle([[l, wants[i] === 'lang'], [s, wants[i] === 'kort']]); return `<div style="display:flex;align-items:center;gap:8px" data-s2a-want="${wants[i]}">${lengthSign(wants[i], 26)}${choice(`par ${l}/${s}`, opts.map(([w, r]) => option(w, 22, r)), 8, `data-s2a-pair="${i}" data-s2a-item="${esc(l + '/' + s)}"`)}</div>`; });
  const legend = `<div style="display:flex;align-items:center;justify-content:center;gap:10px">${head('Ringa in ordet som tecknet visar:')}${lengthSign('lang', 24)}${label('lång vokal', 15)}${lengthSign('kort', 24)}${label('kort vokal', 15)}</div>`;
  return { html: `<div class="s2a-soft" data-dk-box style="width:${W}px;padding:6px 8px;display:flex;flex-direction:column;align-items:center;gap:6px;flex-shrink:0">${legend}<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px 26px">${groups.join('')}</div></div>`, pairs, ring: pairs.map(([l, s], i) => (wants[i] === 'lang' ? l : s)) };
}
function dubbel(level, rng) {
  let html = '', teach = [], words = [];
  if (level < 3) {
    const pool = level === 1 ? B.DUB.filter((d) => 'ts'.includes(d[4])) : B.DUB;
    const n = level === 1 ? 8 : 12;
    const items = split(rng, pool.filter((d) => d[2].length === 1), pool.filter((d) => d[2].length === 2), n, level === 1 ? 3 : 5, level === 1 ? 5 : 7);
    const px = level === 1 ? 82 : 54, capH = level === 1 ? 26 : 22;
    const cells = items.map(([w, a, g, b]) => cell(picOr(w, px) + frame(a, g, b, { capH, gapW: level === 1 ? 64 : 58 }), `data-s2a-item="${esc(w)}"`, level === 1 ? 6 : 3));
    html = grid(cells, level === 1 ? 4 : 3, level === 1 ? px + 70 : px + 56, level === 1 ? 10 : 8);
    words = items.map((d) => d[0]);
    teach.push({ b: 'Så gör ni:', t: 'säg ordet, lyssna på vokalen före luckan och skriv en eller två bokstäver. Kort vokal före en enda konsonant: dubbel konsonant.' });
    teach.push(facit(items.map(([w]) => w).join(', ') + '.'));
  } else {
    const dict = rng.sample(B.DUB_DICT, 12);
    const rows = dict.map((w, i) => `<div style="display:flex;align-items:flex-end;gap:8px;flex:1 1 auto" data-s2a-item="dikt ${i + 1}">${K.num(i + 1 + '.', 20)}${writeRows(1, 280, 50)}</div>`);
    html = `<div style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:62px;align-content:space-between;column-gap:24px;row-gap:6px;width:${W}px;flex:1 1 auto">${rows.slice(0, 6).map((r, i) => r + rows[i + 6]).join('')}</div>`;
    words = dict;
    teach.push({ b: 'Så gör ni:', t: 'läs orden på nästa sida ett i taget, två gånger. Barnen lyssnar efter vokalen innan de skriver.' });
    teach.push({ b: 'Diktamen:', t: dict.map((w, i) => `${i + 1}. ${w}`).join('   '), off: true });
  }
  const pr = pairRow(rng, level === 1 ? 3 : 4, words);
  html += pr.html;
  teach.push(facit('ordparen: ' + pr.ring.join(', ') + '.'));
  return { html, teach, meta: { words: words.concat(pr.pairs.flat()) } };
}

/* ================================================================ G2-705 dubbel konsonant eller två olika */
function tvaolika(level, rng) {
  const binHead = (t, ex) => `<div style="display:flex;align-items:center;gap:8px" data-s2a-example="${esc(ex)}">${label(t, 16, { head: true })}${label(ex, 16, { color: T.coral })}</div>`;
  if (level < 3) {
    const n = level === 1 ? 6 : 10;
    const items = split(rng, B.TWO.filter((x) => x[1] === 'dubbel'), B.TWO.filter((x) => x[1] === 'tva'), n, level === 1 ? 2 : 4, level === 1 ? 4 : 6);
    const px = level === 1 ? 86 : 52, capH = level === 1 ? 28 : 24;
    // level 1: an example word in each box, never one of the page's items (it would answer one)
    const exOf = (k) => rng.pick(B.TWO.filter((x) => x[1] === k && !items.some((it) => it[0] === x[0])))[0];
    const exD = level === 1 ? exOf('dubbel') : null, exT = level === 1 ? exOf('tva') : null;
    const cells = items.map(([w, k, ring]) => cell(picOr(w, px) + read(w, capH, { attrs: `data-s2a-ring="${esc(ring)}" data-s2a-kind="${k}"` }).html, `data-s2a-item="${esc(w)}"`));
    const rows = level === 1 ? 4 : 6;
    return {
      // the example words in the boxes only on the first level
      html: grid(cells, level === 1 ? 3 : 5, px + 64, 10) + binRow([bin('dubbel', level === 1 ? binHead('Dubbel konsonant', exD) : head('Dubbel konsonant', 16), rows, 330), bin('tva', level === 1 ? binHead('Två olika konsonanter', exT) : head('Två olika konsonanter', 16), rows, 330)]),
      teach: [{ b: 'Så gör ni:', t: 'ringa in vokalen och konsonanterna efter den. Är det samma bokstav två gånger eller två olika? Skriv ordet i rätt ruta.' },
        facit(`dubbel konsonant: ${items.filter((x) => x[1] === 'dubbel').map((x) => x[0]).join(', ')}. Två olika: ${items.filter((x) => x[1] === 'tva').map((x) => x[0]).join(', ')}.`)],
      meta: { words: items.map((x) => x[0]) },
    };
  }
  const sents = rng.sample(B.TWO_SENT, 6);
  const rows = sents.map(([a, r, w, b], i) => {
    const opts = rng.shuffle([[r, true], [w, false]]);
    return `<div class="s2a-soft" data-dk-box data-s2a-item="${esc(r)}" style="width:${W}px;flex:1 1 auto;display:flex;align-items:center;flex-wrap:wrap;gap:8px 14px;padding:6px 10px">${K.num(i + 1 + '.', 18)}${readLine(a, 20, { contents: true })}${choice('mening ' + (i + 1), opts.map(([x, ok]) => option(x, 20, ok)), 6)}${readLine(b, 20, { contents: true })}</div>`;
  });
  const own = `<div class="s2a-soft" data-dk-box style="width:${W}px;padding:6px 10px;display:flex;flex-direction:column;gap:4px;flex-shrink:0">${head('Skriv två egna ord med två olika konsonanter efter vokalen.', 16)}${writeRows(1, W - 30, 50)}</div>`;
  return {
    html: `<div style="display:flex;flex-direction:column;gap:8px;width:${W}px;flex:1 1 auto">${rows.join('')}</div>` + own,
    teach: [{ b: 'Så gör ni:', t: 'läs meningen med båda orden. Vilket ord är rätt stavat? Ringa in det.' }, facit(sents.map((s) => s[1]).join(', ') + '.')],
    meta: { words: sents.map((s) => s[1]) },
  };
}

/* ================================================================ G2-706 ordpar */
function gapSentence(rng, s, i, capH) {
  const [a, b, pair, right] = s;
  const opts = rng.shuffle(pair.map((w) => [w, w === right]));
  const tail = b === '.' || b === '?' ? '' : b;
  const stop = b === '.' || b === '?' ? b : '';
  // a full stop right after the pair stays on the pair's line: it never wraps to a line of its own
  return `<div class="s2a-soft" data-dk-box data-s2a-item="${esc(right)}" style="width:${W}px;flex:1 1 auto;display:flex;align-items:center;flex-wrap:wrap;gap:8px 10px;padding:6px 10px">${K.num(i + 1 + '.', 18)}${readLine(a, capH, { contents: true })}${stop ? `<div style="display:flex;align-items:center;gap:6px;flex-shrink:0">` : ''}${choice('mening ' + (i + 1), opts.map(([x, ok]) => option(x, capH, ok)), 6)}${stop ? read(stop, capH).html + '</div>' : ''}${tail ? readLine(tail, capH, { contents: true }) : ''}</div>`;
}
function ordpar(level, rng) {
  if (level === 1) {
    const items = rng.shuffle([...rng.sample(B.PAIR_PICS.filter((x) => x[0] === x[1]), 2), ...rng.sample(B.PAIR_PICS.filter((x) => x[0] === x[2]), 2)]);
    const cells = items.map(([p, l, s]) => { const opts = rng.shuffle([[l, p === l], [s, p === s]]); return rcell(picOr(p, 84) + choice('bild ' + p, opts.map(([w, ok]) => option(w, 22, ok)), 8), `data-s2a-item="${esc(p)}"`); });
    const marks = rng.sample(B.PAIR_MARK, 4).map(([l, s]) => { const o = rng.shuffle([[l, 'lang'], [s, 'kort']]); return cell(`<div style="display:flex;gap:26px;align-items:flex-end">${o.map(([w, len]) => markWord(w, 26, len)).join('')}</div>`, `data-s2a-item="${esc(l + '/' + s)}"`); });
    return {
      html: head('Ringa in ordet som hör till bilden.') + grid(cells, 2, 110, 10) + head('Läs orden. Streck under lång vokal, prick under kort vokal.') + grid(marks, 2, 96, 10, 'flex:0.7 1 auto'),
      teach: [{ b: 'Så gör ni:', t: 'säg båda orden högt. Hör ni skillnaden? Ordet med kort vokal har dubbel konsonant.' }, facit(items.map((x) => x[0]).join(', ') + '.')],
      meta: { words: items.map((x) => x[0]) },
    };
  }
  const n = level === 2 ? 6 : 4;
  const sents = rng.sample(B.PAIR_SENT, n);
  let html = head('Ringa in ordet som passar i meningen.') + `<div style="display:flex;flex-direction:column;gap:8px;width:${W}px;flex:1 1 auto">${sents.map((s, i) => gapSentence(rng, s, i, 22)).join('')}</div>`;
  if (level === 3) {
    // two pairs that none of the page's sentences offers (the child never copies an answer from above)
    const onPage = sents.flatMap((s) => s[2]);
    const pairs = rng.sample(B.PAIR_OWN.filter((p) => !p.some((w) => onPage.includes(w))), 2);
    html += `<div class="s2a-soft" data-dk-box style="width:${W}px;padding:6px 10px;display:flex;flex-direction:column;gap:4px;flex-shrink:0">${head('Skriv en egen mening med varje ord.', 16)}${pairs.flat().map((w) => `<div style="display:flex;align-items:flex-end;gap:10px" data-s2a-own="${esc(w)}">${read(w, 20).html}${writeRows(1, W - 140, 48)}</div>`).join('')}</div>`;
  }
  return { html, teach: [{ b: 'Så gör ni:', t: 'läs meningen med båda orden. Vilket ord passar? Tänk på om vokalen är lång eller kort.' }, facit(sents.map((s) => s[3]).join(', ') + '.')], meta: { words: sents.map((s) => s[3]) } };
}

/* ================================================================ G2-707 k eller ck */
function kck(level, rng) {
  const n = level === 1 ? 6 : 8;
  const items = split(rng, B.KCK.filter((x) => x[2] === 'k'), B.KCK.filter((x) => x[2] === 'ck'), n, level === 1 ? 2 : 3, level === 1 ? 4 : 5);
  const px = level === 1 ? 86 : level === 2 ? 78 : 58, capH = level === 1 ? 26 : 22;
  const cells = items.map(([w, a, g, b]) => cell(picOr(w, px) + frame(a, g, b, { capH, gapW: 58 }), `data-s2a-item="${esc(w)}"`));
  let html = grid(cells, level === 1 ? 3 : 4, px + 70, 10);
  const teach = [{ b: 'Så gör ni:', t: 'säg ordet. Är vokalen före k-ljudet kort, skriver vi ck. Är den lång, skriver vi k.' }, facit(items.map((x) => x[0]).join(', ') + '.')];
  if (level < 3) {
    // level 2: one row more in each box, for a word of the child's own
    const rows = level === 1 ? 4 : 6;
    html += binRow([bin('k', label('Ord med k', 17, { head: true }), rows, 330), bin('ck', label('Ord med ck', 17, { head: true }), rows, 330)]);
  } else {
    const pairs = rng.sample(B.KCK_PAIRS.filter((p) => !p.some((w) => items.some((x) => x[0] === w))), 2);
    html += `<div class="s2a-soft" data-dk-box style="width:${W}px;padding:6px 10px;display:flex;flex-direction:column;gap:4px;flex-shrink:0">${head('Skriv en mening med varje ord.', 16)}${pairs.flat().map((w) => `<div style="display:flex;align-items:flex-end;gap:10px" data-s2a-own="${esc(w)}">${read(w, 20).html}${writeRows(1, W - 140, 48)}</div>`).join('')}</div>`;
  }
  return { html, teach, meta: { words: items.map((x) => x[0]) } };
}

/* ================================================================ G2-708 m eller mm */
function mm(level, rng) {
  const RULE = 'Ett m i slutet av ordet: rum, hem, kam. Två m när en vokal kommer efter: rummet, hemma, kammen.';
  const rule = `<div class="s2a-soft" data-dk-box data-s2a-rule="${esc(RULE)}" style="width:${W}px;padding:6px 10px;display:flex;flex-direction:column;align-items:center;gap:2px;flex-shrink:0">${label(RULE, 15, { wrap: true, width: W - 30 })}${label('Kom ihåg: lamm och damm skrivs med mm.', 15, { color: T.coral })}</div>`;
  if (level === 1) {
    const pairs = rng.sample(B.MM_PAIRS, 6);
    const sign = (t) => art(K.svg(26, 26, t === '+' ? `<path d="M 13 5 L 13 21 M 5 13 L 21 13" stroke="${T.teal}" stroke-width="3.2" stroke-linecap="round"/>` : `<path d="M 4 13 L 20 13 M 14 7 L 21 13 L 14 19" fill="none" stroke="${T.teal}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`), `data-s2a-sign="${t === '+' ? 'plus' : 'pil'}"`);
    const rows = pairs.map(([a, b], i) => {
      const givenFirst = rng.next() < 0.5;
      const cellOf = (w, given) => (given ? `<div style="width:200px;display:flex;justify-content:center">${read(w, 24).html}</div>` : `<div style="width:200px" data-s2a-write="${esc(w)}">${writeRows(1, 200, 50)}</div>`);
      return `<div class="s2a-soft" data-dk-box data-s2a-item="${esc(a + '/' + b)}" data-s2a-given="${givenFirst ? 'base' : 'form'}" style="width:${W}px;flex:1 1 auto;display:flex;align-items:center;justify-content:center;gap:12px;padding:4px 8px">${cellOf(a, givenFirst)}${sign('+')}<div style="width:80px;display:flex;justify-content:center">${read(b.slice(a.length + 1), 24, { attrs: 'data-s2a-ending="1"' }).html}</div>${sign('pil')}${cellOf(b, !givenFirst)}</div>`;
    });
    return {
      html: rule + `<div style="display:flex;justify-content:center;gap:12px;width:${W}px;flex-shrink:0"><div style="width:200px;display:flex;justify-content:center">${label('Ordet', 16, { head: true })}</div><div style="width:180px;display:flex;justify-content:center">${label('Ändelse', 16, { head: true })}</div><div style="width:200px;display:flex;justify-content:center">${label('Ordet med ändelse', 16, { head: true })}</div></div><div style="display:flex;flex-direction:column;gap:8px;width:${W}px;flex:1 1 auto">${rows.join('')}</div>`,
      teach: [{ b: 'Så gör ni:', t: 'läs ordet som står där och ändelsen. Skriv den form som saknas: rum och et blir rummet, med två m.' }, facit(pairs.map(([a, b]) => `${a} – ${b}`).join(', ') + '.')],
      meta: { words: pairs.flat() },
    };
  }
  const sentRow = ([a, pre, g, post, b], i) => `<div class="s2a-soft" data-dk-box data-s2a-item="${esc(pre + g + post)}" style="width:${W}px;flex:1 1 auto;display:flex;align-items:flex-end;align-content:center;flex-wrap:wrap;gap:6px 10px;padding:6px 10px">${K.num(i + 1 + '.', 18)}${a ? readLine(a, 22, { contents: true }) : ''}${frame(pre, g, post, { capH: 22, gapW: 58 })}${b && !/^[.?!]$/.test(b) ? readLine(b, 22, { contents: true }) : b ? read(b, 22).html : ''}</div>`;
  if (level === 2) {
    const sents = split(rng, B.MM_SENT.filter((s) => s[2] === 'm'), B.MM_SENT.filter((s) => s[2] === 'mm'), 6, 2, 4);
    return {
      html: rule + `<div style="display:flex;flex-direction:column;gap:8px;width:${W}px;flex:1 1 auto">${sents.map(sentRow).join('')}</div>`,
      teach: [{ b: 'Så gör ni:', t: 'läs meningen. Skriv m eller mm i luckan.' }, facit(sents.map((s) => s[1] + s[2] + s[3]).join(', ') + '.')],
      meta: { words: sents.map((s) => s[1] + s[2] + s[3]) },
    };
  }
  const fix = rng.pick(B.MM_FIX);
  const sents = split(rng, B.MM_SENT.filter((s) => s[2] === 'm'), B.MM_SENT.filter((s) => s[2] === 'mm'), 3, 1, 2);
  const text = `<div class="s2a-soft" data-dk-box data-s2a-fixtext="${esc(fix.wrong.join(','))}" style="width:${W}px;padding:8px 12px;flex-shrink:0">${readLine(fix.text, 21, { maxW: W - 24, rowGap: 12 })}</div>`;
  const rows = `<div style="display:flex;flex-direction:column;gap:4px;width:${W}px;flex-shrink:0">${head('Ringa in de tre orden som är fel stavade. Skriv dem rätt.', 16)}${[1, 2, 3].map((i) => `<div style="display:flex;align-items:flex-end;gap:10px">${K.num(i + '.', 18)}${writeRows(1, W - 40, 50)}</div>`).join('')}</div>`;
  return {
    html: text + rows + `<div style="display:flex;flex-direction:column;gap:8px;width:${W}px;flex:1 1 auto">${sents.map(sentRow).join('')}</div>`,
    teach: [{ b: 'Så gör ni:', t: 'läs texten två gånger. Tre ord har fel antal m. Skriv dem rätt. Fyll sedan i meningarna.' }, facit(`${fix.wrong.map((w, i) => `${w} → ${fix.right[i]}`).join(', ')}. Meningarna: ${sents.map((s) => s[1] + s[2] + s[3]).join(', ')}.`)],
    meta: { words: fix.right.concat(sents.map((s) => s[1] + s[2] + s[3])) },
  };
}

/* ================================================================ G2-709 diktamen */
function diktamen(level, rng) {
  const nW = level === 3 ? 6 : 10, nS = level === 3 ? 4 : 3;
  const words = level === 3 ? rng.sample(B.DICT[3], nW) : rng.sample(B.DICT[level], nW);
  const sents = rng.sample(B.DICT_SENT[level], nS);
  const markBox = `<span class="svb-box" data-dk-box data-s2a-markbox="1" style="width:36px;height:36px"></span>`;
  const ring = art(K.svg(26, 26, `<circle cx="13" cy="13" r="11.6" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2.2"/>`), 'data-s2a-check="1"');
  const wrow = (i) => `<div style="display:flex;align-items:flex-end;gap:8px;flex:1 1 auto" data-s2a-item="ord ${i + 1}">${K.num(i + 1 + '.', 18)}${markBox}${writeRows(1, 230, 50)}${ring}</div>`;
  const half = Math.ceil(nW / 2);
  const wordsHtml = `<div style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:minmax(56px,1fr);column-gap:20px;row-gap:4px;width:${W}px;flex:1 1 auto">${Array.from({ length: half }, (_, r) => wrow(r) + (r + half < nW ? wrow(r + half) : '<div></div>')).join('')}</div>`;
  const sentHtml = `<div style="display:flex;flex-direction:column;gap:4px;width:${W}px;flex:${level === 3 ? '1.2' : '0.8'} 1 auto">${head('Meningar', 17)}${sents.map((_, i) => `<div style="display:flex;align-items:flex-end;gap:8px;flex:1 1 auto" data-s2a-item="mening ${i + 1}">${K.num(String.fromCharCode(65 + i) + '.', 18)}${writeRows(level === 3 ? 2 : 1, W - 72, level === 3 ? 48 : 52)}${ring}</div>`).join('')}</div>`;
  const key = `<div style="display:flex;align-items:center;justify-content:center;gap:16px;width:${W}px;flex-shrink:0">${lengthSign('lang', 28)}${label('lång vokal', 16)}${lengthSign('kort', 28)}${label('kort vokal', 16)}${label('Rätta med färgpenna. Bocka i ringen längst till höger när ordet är rätt.', 15, { color: T.teal })}</div>`;
  return {
    html: key + wordsHtml + sentHtml,
    teach: [{ b: 'Så gör ni:', t: 'säg ordet två gånger. Barnen sätter ett streck eller en prick i den lilla rutan och skriver sedan ordet.' },
      { b: 'Ord:', t: words.map((w, i) => `${i + 1}. ${w}`).join('   '), off: true }, { b: 'Meningar:', t: sents.map((s, i) => `${String.fromCharCode(65 + i)}. ${s}`).join('   '), off: true }],
    meta: { words },
  };
}

/* ================================================================ G2-719 hårda och mjuka vokaler */
function mjukhard(level, rng) {
  const ringOf = (key, t, vowels, color) => {
    const inner = level === 1 ? `<div style="display:flex;gap:10px">${vowels.map((v) => read(v, 26).html).join('')}</div>` : `<div style="display:flex;gap:6px">${vowels.map(() => K.gapBox(40, 46, '')).join('')}</div>`;
    return `<div data-dk-box data-s2a-ring="${key}" style="box-sizing:border-box;width:320px;height:112px;border:3px solid ${color};border-radius:56px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;flex-shrink:0">${label(t, 17, { head: true })}${inner}</div>`;
  };
  const rings = `<div style="display:flex;justify-content:center;gap:20px;width:${W}px;flex-shrink:0" data-s2a-rings="1">${ringOf('hard', 'Hårda vokaler', ['a', 'o', 'u', 'å'], T.teal)}${ringOf('soft', 'Mjuka vokaler', ['e', 'i', 'y', 'ä', 'ö'], T.coral)}</div>`;
  const pool = B.HS.filter((h) => (level === 1 ? h[1] === 'k' && h[3] : level === 2 ? h[1] !== 'sk' : true));
  const n = level === 1 ? 8 : 12;
  let items;
  if (level === 1) items = split(rng, pool.filter((h) => h[2] === 'hard'), pool.filter((h) => h[2] === 'soft'), n, 3, 5);
  else {
    // every first letter the level teaches stands on the page, each with a hard and a soft word
    const firsts = level === 2 ? ['k', 'g'] : ['k', 'g', 'sk'];
    const need = firsts.flatMap((f) => ['hard', 'soft'].map((k) => rng.pick(pool.filter((h) => h[1] === f && h[2] === k))));
    const rest = rng.sample(pool.filter((h) => !need.includes(h)), n - need.length);
    items = rng.shuffle(need.concat(rest));
    const nh = items.filter((h) => h[2] === 'hard').length;
    if (nh < Math.floor(n * 0.35) || nh > Math.ceil(n * 0.65)) items = rng.shuffle(need.concat(split(rng, pool.filter((h) => !need.includes(h) && h[2] === 'hard'), pool.filter((h) => !need.includes(h) && h[2] === 'soft'), n - need.length, Math.floor((n - need.length) / 2) - 1, Math.ceil((n - need.length) / 2) + 1)));
  }
  const px = level === 1 ? 72 : 54, capH = level === 1 ? 24 : 21;
  const cells = items.map(([w, f, k, p]) => cell((p ? picOr(w, px) : `<div style="height:${px}px;display:flex;align-items:center">${label('Läs:', 15, { color: T.inkSoft })}</div>`) +
    read(w, capH, { attrs: `data-s2a-first="${f}" data-s2a-kind="${k}"` }).html +
    choice('ord ' + w, [['hårt', k === 'hard'], ['mjukt', k === 'soft']].map(([t, ok]) => `<div data-svb-answer="${ok ? 'right' : 'wrong'}" style="display:flex;align-items:center;gap:3px">${label(t, 15)}${tickBox(26)}</div>`), 10), `data-s2a-item="${esc(w)}"`, 4));
  return {
    html: rings + grid(cells, 4, px + 92, 8),
    teach: [{ b: 'Så gör ni:', t: 'ringa in vokalen efter k, g eller sk. Hård vokal: hårt ljud (katt, gurka, skål). Mjuk vokal: mjukt ljud (kyrka, get, sked).' },
      facit(`hårt: ${items.filter((h) => h[2] === 'hard').map((h) => h[0]).join(', ')}. Mjukt: ${items.filter((h) => h[2] === 'soft').map((h) => h[0]).join(', ')}.`)],
    meta: { words: items.map((h) => h[0]) },
  };
}

/* ================================================================ G2-720 sj-ljudet */
function sj(level, rng) {
  const keys = level === 1 ? ['sj', 'sk'] : ['sj', 'sk', 'skj', 'stj'];
  const names = { sj: 'sj', sk: 'sk', skj: 'skj', stj: 'stj' };
  const bins = (rows, w) => keys.map((k) => bin(k, label(`Ord med ${names[k]}`, 17, { head: true }), rows, w));
  if (level === 3) {
    const pick = ['sj', 'sk', 'skj', 'stj'].map((k) => rng.pick(B.SJ_DICT.filter((w) => w.startsWith(k) && !(k === 'sk' && /^sk[jt]/.test(w)) && !(k === 'sj' && false))));
    const dict = rng.shuffle(pick.concat(rng.sample(B.SJ_DICT.filter((w) => !pick.includes(w)), 4)));
    return {
      html: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;width:${W}px;flex:1 1 auto">${bins(5, 330).join('')}</div>`,
      teach: [{ b: 'Så gör ni:', t: 'läs orden på nästa sida. Barnen skriver varje ord i den ruta som visar hur sj-ljudet stavas.' }, { b: 'Diktamen:', t: dict.map((w, i) => `${i + 1}. ${w}`).join('   '), off: true }],
      meta: { words: dict },
    };
  }
  // sjöstjärna (sj and stj in one word) fits two of the four boxes: only on the two-box level
  const pool = B.SJ.filter((s) => keys.includes(s[1]) && !(level > 1 && s[0] === 'sjöstjärna'));
  const n = level === 1 ? 6 : 8;
  // level 2: skj and stj always, and four sj and sk words (one to three of each: the split differs from page to page)
  const items = level === 1 ? split(rng, pool.filter((s) => s[1] === 'sj'), pool.filter((s) => s[1] === 'sk'), n, 2, 4)
    : rng.shuffle(pool.filter((s) => s[1] === 'skj' || s[1] === 'stj').concat(split(rng, pool.filter((s) => s[1] === 'sj'), pool.filter((s) => s[1] === 'sk'), 4, 1, 3)));
  const px = level === 1 ? 84 : 64;
  const cells = items.map(([w, g, rest, p]) => (level === 1 ? cell : rcell)(picOr(p, px) + frame('', g, rest, { capH: level === 1 ? 24 : 21, gapW: 66 }), `data-s2a-item="${esc(w)}"`));
  // a row for every word a box can take, the same rows in every box: up to three sj or sk words, one skj and one stj
  const html = grid(cells, level === 1 ? 3 : 2, level === 1 ? px + 66 : px + 8, level === 1 ? 10 : 8) + (level === 1 ? binRow(bins(4, 330)) : `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;width:${W}px;flex-shrink:0">${keys.map((k) => bin(k, label(`Ord med ${names[k]}`, 17, { head: true }), 3, 330, 46)).join('')}</div>`);
  return { html, teach: [{ b: 'Så gör ni:', t: 'säg ordet. Skriv hur sj-ljudet stavas i luckan. Skriv sedan hela ordet i rätt ruta.' }, facit(items.map((s) => s[0]).join(', ') + '.')], meta: { words: items.map((s) => s[0]) } };
}

/* ================================================================ G2-721 tj-ljudet */
function tjPairs(rng, n, avoid = []) {
  const pairs = rng.sample(B.TJ_SJ_PAIRS.filter((p) => !p.some((w) => avoid.includes(w))), n);
  return { pairs, html: `<div class="s2a-soft" data-dk-box style="width:${W}px;padding:6px 8px;display:flex;flex-direction:column;align-items:center;gap:6px;flex-shrink:0">${label('Ringa in ordet med tj-ljud.', 17, { head: true })}<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px 30px">${pairs.map(([t, s]) => choice(`par ${t}/${s}`, rng.shuffle([[t, true], [s, false]]).map(([w, ok]) => option(w, 22, ok)), 8, `data-s2a-item="${esc(t + '/' + s)}"`)).join('')}</div></div>` };
}
function tj(level, rng) {
  if (level === 3) {
    const pr = tjPairs(rng, 3);
    const free = B.SJTJ_WORDS.filter((x) => !pr.pairs.flat().includes(x[0]));
    const words = split(rng, free.filter((x) => x[1] === 'sj'), free.filter((x) => x[1] === 'tj'), 10, 4, 6);
    const chips = words.map(([w, k]) => `<div class="s2a-opt" data-dk-box data-s2a-item="${esc(w)}" data-s2a-kind="${k}">${read(w, 22).html}</div>`);
    const binHead = (k) => `<div style="display:flex;align-items:center;gap:8px">${art(mouth(k, 34))}${label(k === 'sj' ? 'sj-ljud' : 'tj-ljud', 17, { head: true })}</div>`;
    return {
      html: `<div class="s2a-soft" data-dk-box style="width:${W}px;padding:10px;display:flex;flex-wrap:wrap;justify-content:center;gap:12px 14px;flex-shrink:0">${chips.join('')}</div>` + binRow([bin('sj', binHead('sj'), 6, 330), bin('tj', binHead('tj'), 6, 330)]) + pr.html,
      teach: [{ b: 'Så gör ni:', t: 'läs orden högt. Hör ni sj-ljudet eller tj-ljudet? Skriv ordet i rätt ruta.' }, facit(`sj-ljud: ${words.filter((x) => x[1] === 'sj').map((x) => x[0]).join(', ')}. Tj-ljud: ${words.filter((x) => x[1] === 'tj').map((x) => x[0]).join(', ')}.`)],
      meta: { words: words.map((x) => x[0]) },
    };
  }
  const items = level === 1 ? rng.shuffle(B.TJ.filter((t) => t[1] !== 'kj')) : rng.shuffle(B.TJ.filter((t) => t[1] === 'kj').concat(rng.sample(B.TJ.filter((t) => t[1] !== 'kj'), 7)));
  const px = 60;
  const cells = items.map(([w, g, rest, p]) => rcell(picOr(p, px) + frame('', g, rest, { capH: 22, gapW: 62 }), `data-s2a-item="${esc(w)}"`));
  const pr = tjPairs(rng, 3, items.map((t) => t[0]));
  return {
    html: grid(cells, 2, px + 10, 8) + pr.html,
    teach: [{ b: 'Så gör ni:', t: 'säg ordet. Tj-ljudet stavas tj, k eller kj. Skriv rätt bokstäver i luckan.' }, facit(items.map((t) => t[0]).join(', ') + '. Paren: ' + pr.pairs.map((p) => p[0]).join(', ') + '.')],
    meta: { words: items.map((t) => t[0]).concat(pr.pairs.flat()) },
  };
}

/* ================================================================ G2-722 j-ljudet */
/** a wheel (hjul), drawn */
const wheelSvg = (px) => K.svg(px, px, `<circle cx="${px / 2}" cy="${px / 2}" r="${px * 0.44}" fill="none" stroke="${T.ink}" stroke-width="${px * 0.1}"/><circle cx="${px / 2}" cy="${px / 2}" r="${px * 0.33}" fill="none" stroke="${T.grid}" stroke-width="2"/>${[0, 45, 90, 135].map((a) => { const r = (a * Math.PI) / 180, c = Math.cos(r) * px * 0.33, s = Math.sin(r) * px * 0.33; return `<path d="M ${K.f1(px / 2 - c)} ${K.f1(px / 2 - s)} L ${K.f1(px / 2 + c)} ${K.f1(px / 2 + s)}" stroke="${T.inkSoft}" stroke-width="2"/>`; }).join('')}<circle cx="${px / 2}" cy="${px / 2}" r="${px * 0.07}" fill="${T.teal}"/>`, 'data-s2a-drawn="hjul"');
function jPairs(rng, level) {
  // jul / hjul: each word to its picture; jord / gjord (level 2): each word to its sentence
  const julPic = `<div style="display:flex;flex-direction:column;align-items:center;gap:4px" data-s2a-mean="jul">${K.picBox('julkula', 64)}</div>`;
  const hjulPic = `<div style="display:flex;flex-direction:column;align-items:center;gap:4px" data-s2a-mean="hjul">${art(wheelSvg(64))}</div>`;
  const pics = rng.next() < 0.5 ? [julPic, hjulPic] : [hjulPic, julPic];
  const words = rng.shuffle(['jul', 'hjul']).map((w) => `<div class="s2a-opt" data-dk-box data-s2a-link="${w}">${read(w, 24).html}</div>`);
  let html = `<div class="s2a-soft" data-dk-box style="width:${W}px;padding:6px 10px;display:flex;flex-direction:column;align-items:center;gap:6px;flex-shrink:0">${label('Dra ett streck från ordet till rätt bild.', 16, { head: true })}<div style="display:flex;align-items:center;justify-content:center;gap:60px"><div style="display:flex;flex-direction:column;gap:10px">${words.join('')}</div><div style="display:flex;gap:30px">${pics.join('')}</div></div>`;
  if (level === 2) {
    const sents = rng.shuffle([['Blomman växer i', 'jord', 'jorden.'], ['Kakan är', 'gjord', 'gjord av mjöl och ägg.']]);
    const w2 = rng.shuffle(['jord', 'gjord']).map((w) => `<div class="s2a-opt" data-dk-box data-s2a-link="${w}">${read(w, 22).html}</div>`);
    html += `<div style="display:flex;align-items:center;justify-content:center;gap:40px"><div style="display:flex;flex-direction:column;gap:10px">${w2.join('')}</div><div style="display:flex;flex-direction:column;gap:10px">${sents.map(([a, w, b]) => `<div data-s2a-mean="${w}" style="display:flex;gap:8px;align-items:flex-end">${readLine(a, 20)}<span class="svb-box" data-dk-box data-svb-gapword="${w}" data-svb-write="1" style="width:110px;height:46px;border-radius:6px"></span>${readLine(b.replace(/^\S+\s*/, '') || '.', 20)}</div>`).join('')}</div></div>`;
  }
  return html + '</div>';
}
function jljud(level, rng) {
  if (level === 3) {
    const words = rng.sample(B.JL_DICT, 10), sents = rng.sample(B.JL_DICT_SENT, 2);
    const wrow = (i) => `<div style="display:flex;align-items:flex-end;gap:8px;flex:1 1 auto" data-s2a-item="ord ${i + 1}">${K.num(i + 1 + '.', 18)}${writeRows(1, 280, 50)}</div>`;
    return {
      html: `<div style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:62px;align-content:space-between;column-gap:20px;row-gap:4px;width:${W}px;flex:1 1 auto">${[0, 1, 2, 3, 4].map((r) => wrow(r) + wrow(r + 5)).join('')}</div>` +
        `<div style="display:flex;flex-direction:column;gap:4px;width:${W}px;flex-shrink:0">${head('Meningar', 17)}${sents.map((_, i) => `<div style="display:flex;align-items:flex-end;gap:8px">${K.num(String.fromCharCode(65 + i) + '.', 18)}${writeRows(2, W - 40, 48)}</div>`).join('')}</div>`,
      teach: [{ b: 'Så gör ni:', t: 'säg ordet två gånger. Barnen tänker på hur j-ljudet stavas: j, g, gj, hj, dj eller lj.' }, { b: 'Ord:', t: words.map((w, i) => `${i + 1}. ${w}`).join('   '), off: true }, { b: 'Meningar:', t: sents.map((s, i) => `${String.fromCharCode(65 + i)}. ${s}`).join('   '), off: true }],
      meta: { words },
    };
  }
  // the words and the picture of the matching task (jul, hjul, jord, gjord; the bauble) never come again above it
  const linked = (j) => ['jul', 'hjul', 'jord', 'gjord', 'julkula'].includes(j[0]) || j[4] === 'julkula';
  const picsPool = B.JL.filter((j) => j[4] && !linked(j) && (level === 2 || ['j', 'g', 'hj'].includes(j[1])));
  const sentPool = B.JL.filter((j) => j[5] && !linked(j) && (level === 2 || ['j', 'g', 'hj'].includes(j[1])));
  const picItems = level === 1 ? rng.sample(picsPool, 4) : rng.shuffle(['hjärta', 'ljus', 'get'].map((w) => picsPool.find((j) => j[0] === w)).concat(rng.sample(picsPool.filter((j) => j[1] === 'j'), 1)));
  const sentItems = level === 1 ? rng.sample(sentPool, 2) : (() => { const must = ['dj', 'gj'].map((s) => rng.pick(sentPool.filter((j) => j[1] === s))); return rng.shuffle(must.concat(rng.sample(sentPool.filter((j) => !must.includes(j)), 2))); })();
  const px = level === 1 ? 100 : 60;
  const cells = picItems.map(([w, g, , rest, p]) => rcell(picOr(p, px) + frame('', g, rest, { capH: level === 1 ? 23 : 21, gapW: 58 }), `data-s2a-item="${esc(w)}"`));
  const sentRows = sentItems.map(([w, g, before, after], i) => `<div class="s2a-soft" data-dk-box data-s2a-item="${esc(w)}" style="width:${level === 1 ? W : 330}px;box-sizing:border-box;display:flex;align-items:flex-end;flex-wrap:wrap;gap:4px 8px;padding:5px 8px">${readLine(before, 20, { contents: true })}${frame('', g, after.split(' ')[0], { capH: 20, gapW: 58 })}${after.includes(' ') ? readLine(after.split(' ').slice(1).join(' '), 20, { contents: true }) : ''}</div>`);
  return {
    html: grid(cells, 2, level === 1 ? px + 24 : px + 10, 8) + `<div style="display:flex;flex-wrap:wrap;gap:8px 15px;width:${W}px;flex-shrink:0">${sentRows.join('')}</div>` + jPairs(rng, level),
    teach: [{ b: 'Så gör ni:', t: 'säg ordet. J-ljudet kan stavas j, g, gj, hj, dj eller lj. Skriv rätt bokstäver i luckan.' }, facit(picItems.concat(sentItems).map((j) => j[0]).join(', ') + '. Streck: jul – julgranskula, hjul – hjul.' + (level === 2 ? ' Meningar: jord, gjord.' : ''))],
    meta: { words: picItems.concat(sentItems).map((j) => j[0]) },
  };
}

/* ================================================================ G2-723 sj eller tj */
function sjtj(level, rng) {
  const binHead = (k) => `<div style="display:flex;align-items:center;gap:8px">${art(mouth(k, 38))}${label(k === 'sj' ? 'sj-ljud' : 'tj-ljud', 18, { head: true })}</div>`;
  if (level === 3) {
    const words = split(rng, B.SJTJ_DICT_WORDS.filter((w) => /^(s|ski|ske|skj|stj)/.test(w) && !/^tj/.test(w)), B.SJTJ_DICT_WORDS.filter((w) => /^(tj|k)/.test(w)), 8, 3, 5);
    const sents = rng.sample(B.SJTJ_DICT_SENT, 2);
    return {
      html: binRow([bin('sj', binHead('sj'), 6, 330), bin('tj', binHead('tj'), 6, 330)]) + `<div style="display:flex;flex-direction:column;gap:4px;width:${W}px;flex-shrink:0">${head('Meningar', 17)}${sents.map((_, i) => `<div style="display:flex;align-items:flex-end;gap:8px">${K.num(String.fromCharCode(65 + i) + '.', 18)}${writeRows(2, W - 40, 50)}</div>`).join('')}</div>`,
      teach: [{ b: 'Så gör ni:', t: 'säg ordet två gånger. Barnen skriver det i rutan för sj-ljud eller tj-ljud och ringar in bokstäverna som gör ljudet.' }, { b: 'Ord:', t: words.map((w, i) => `${i + 1}. ${w}`).join('   '), off: true }, { b: 'Meningar:', t: sents.map((s, i) => `${String.fromCharCode(65 + i)}. ${s}`).join('   '), off: true }],
      meta: { words },
    };
  }
  const n = level === 1 ? 8 : 14;
  const items = split(rng, B.SJTJ_PICS.filter((x) => x[1] === 'sj'), B.SJTJ_PICS.filter((x) => x[1] === 'tj'), n, level === 1 ? 3 : 6, level === 1 ? 5 : 8);
  const px = level === 1 ? 84 : 60;
  const cells = items.map(([w, k, p]) => cell(picOr(p, px), `data-s2a-item="${esc(w)}" data-s2a-kind="${k}"`));
  const rows = level === 1 ? 5 : 8;
  // level 2: the child underlines the words where the sound is spelled with three letters (skj, stj: anywhere in the word, sjöstjärna too)
  const three = level === 2 ? items.filter((x) => /skj|stj/.test(x[0])).map((x) => x[0]) : [];
  return {
    html: grid(cells, level === 1 ? 4 : 7, px + 16, 10) + binRow([bin('sj', binHead('sj'), rows, 330), bin('tj', binHead('tj'), rows, 330)]),
    teach: [{ b: 'Så gör ni:', t: 'säg vad bilden visar. Hör ni sj-ljudet eller tj-ljudet? Skriv ordet i rätt ruta och ringa in bokstäverna som gör ljudet.' }, facit(`${three.length ? 'Tre bokstäver: ' + three.join(', ') + '. ' : ''}sj-ljud: ${items.filter((x) => x[1] === 'sj').map((x) => x[0]).join(', ')}. Tj-ljud: ${items.filter((x) => x[1] === 'tj').map((x) => x[0]).join(', ')}.`)],
    meta: { words: items.map((x) => x[0]) },
  };
}

const PAGES = { langkort, dubbel, tvaolika, ordpar, kck, mm, diktamen, mjukhard, sj, tj, jljud, sjtj };
const makeLjudSv2aType = (o) => K.makeType(PAGES, o);
module.exports = { makeLjudSv2aType, PAGES, split };
