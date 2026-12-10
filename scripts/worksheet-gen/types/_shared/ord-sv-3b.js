/**
 * ord-sv-3b.js — the word and sentence pages of Batch SV-3b (Daily Teaching System Stage F-3, 2026-12-09), Swedish
 * årskurs 3. One mode each:
 *   G3-759 ochatt        Och eller att? Sentences with a gap and the two words to ring (both sound "å"); the test box
 *                        (say ska before the word after the gap: ska baka sounds right, so att). 1: eight sentences with a
 *                        picture each, 2: twelve and the verb after att ringed, 3: a text with five wrong och and att to
 *                        correct and two own sentences
 *   G3-767 skiljetecken  Punkt, frågetecken och utropstecken: a story printed without its capitals and end marks. 1: six
 *                        sentences on lines of their own (ring the letter to make big, the mark in a box), 2: the story as
 *                        one text to mark in colour, 3: the same with a list that needs commas; three own sentences
 *   G3-768 komma         Kommatecken i uppräkningar: list sentences printed without their commas (no comma before och).
 *                        1: five lists of three with a picture of each thing, 2: five lists of four or five, 3: a text with
 *                        missing and wrong commas; the backpack: four things in a sentence
 *   G3-769 versal        Stor eller liten bokstav? Words printed in capitals to sort and write right (namn, platser och
 *                        gator: stor; dagar, månader och högtider: liten). 1: eight words and three sentences to correct,
 *                        2: sixteen words and two sentences, 3: six words and an invitation to correct
 *   G3-770 stava         Stava vanliga ord: titta, säg, täck över, skriv, kontrollera. 1: ten words, 2: twenty, 3: ten and a
 *                        text with six misspelled words; five sentences the teacher reads (the word in a box)
 *   G3-771 lika          Ord som låter lika: jul och hjul, kål och kol, jord och gjord, jag och ja. 1: a picture for kål and
 *                        hjul and six sentences, 2: ten sentences, 3: five sentences with a wrong word to correct; an own
 *                        sentence
 *   G3-772 ordlista      Slå upp ord i en ordlista: a page of a word list (uppslagsord, kolumnord) on a page of its own; words
 *                        to number in alphabetical order, words that would stand on the page or not, spellings to look up.
 *                        1: order by the first and second letter, 2: also the third, 3: the third letter and a text with
 *                        five misspelled words to correct
 * Swedish only; themeless; PDF only.
 */
'use strict';
const K = require('./kit-sv-3b.js');

const { B, hw, SVA, W, T, C, KEY, esc, f1, label, readLine, writeRows, tickBox, colorBox, art, head, soft, facit, vpick, gapBox, option, pill, pic, picBox, textPages, textH, choiceRows, ringGroup, svg } = K;

/** a sentence with its gap drawn as a short line to ring the word for (not a box to write in) */
const blank = (capH) => `<span data-dk-box data-s3b-blank="1" style="display:inline-block;width:${Math.round(capH * 3.4)}px;height:${Math.round(capH * 1.3)}px;border-bottom:3px solid ${T.ink};flex-shrink:0"></span>`;
function gapSentence(s, capH, maxW, o = {}) {
  const [a, b] = s.split('_').map((x) => x.trim());
  const parts = [];
  if (a) parts.push(readLine(a, capH, { space: Math.round(capH * 0.7) }));
  parts.push(o.box ? o.box : blank(capH));
  if (b) parts.push(readLine(b, capH, { space: Math.round(capH * 0.7) }));
  return `<div data-s3b-sent="${esc(s)}" style="display:flex;flex-wrap:wrap;align-items:flex-end;column-gap:${Math.round(capH * 0.7)}px;row-gap:4px;max-width:${maxW}px">${parts.join('')}</div>`;
}
/** the word after the gap and whether it starts the sentence */
const afterGap = (s) => (s.split('_')[1] || '').trim().split(/\s+/)[0].replace(/[.,!?]+$/, '');
const startsSentence = (s) => /^\s*_|[.!?]\s*_/.test(s);
const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);

/* ================================================================ G3-759 Och eller att? */
const testBox = (lv) => soft(`<div style="display:flex;align-items:center;gap:10px;width:100%">${art(K.wandSign(30, 'testa'))}${head('Testa!', 17)}${label(lv === 3 ? 'Säg ska framför ordet efter och eller att. Låter det rätt, som ska baka? Då ska det stå att. Annars ska det stå och.' : 'Säg ska framför ordet efter luckan. Låter det rätt, som ska baka? Då är det att. Annars är det och. Båda orden kan låta som å.', 15, { wrap: true, width: W - 140, align: 'left' })}</div>${lv === 3 ? label('Både och och att kan låta som å när vi pratar.', 14, { color: T.teal }) : ''}`, 'flex-shrink:0;align-items:flex-start;gap:0;padding:4px 12px');
function ochatt(level, rng, c) {
  const pool = vpick(B.OCHATT, c);
  if (level < 3) {
    const total = level === 1 ? 8 : 12, nAtt = total / 2 + rng.int(-1, 1);
    let items = rng.shuffle(rng.sample(pool.filter((p) => p[1] === 'och'), total - nAtt).concat(rng.sample(pool.filter((p) => p[1] === 'att'), nAtt)));
    // never four of the same answer in a row (a run is a tell)
    for (let k = 0; k < 40 && items.some((x, i) => i >= 3 && items.slice(i - 3, i + 1).every((y) => y[1] === x[1])); k++) items = rng.shuffle(items);
    const capH = 17;
    const rows = items.map(([s, a, p], i) => `<div class="s3a-soft" data-dk-box data-s3a-item="${esc(s)}" data-s3b-answer="${a}" data-s3b-next="${esc(afterGap(s))}" style="width:${W}px;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:${level === 1 ? 3 : 1}px 12px;flex:1 1 auto">
      <div style="display:flex;align-items:center;gap:10px">${label(String(i + 1), 15, { color: T.teal })}${level === 1 ? picBox(p, 50) : ''}${level === 1 ? gapSentence(s, capH, 430) : gapSentence(s, capH, W - 70, { box: gapBox(92, 40, a) })}</div>${level === 1 ? `<div style="flex-shrink:0">${ringGroup(s, [['och', a === 'och'], ['att', a === 'att']], 18, '', 10)}</div>` : ''}</div>`).join('');
    const verb = '';
    return {
      html: testBox(level) + `<div style="display:flex;flex-direction:column;align-items:center;gap:${level === 1 ? 4 : 3}px;width:${W}px;flex:1 1 auto">${head(level === 1 ? 'Ringa in och eller att.' : 'Skriv och eller att i rutan. Ringa in verbet efter att.', 16)}${verb}${rows}</div>`,
      teach: [{ b: 'Så gör ni:', t: 'läs meningen högt med båda orden och säg ska framför ordet efter luckan. Står ett verb där, som baka, är det att.' },
        facit(items.map(([s, a], i) => `${i + 1} ${a}${a === 'att' && level === 2 ? ` (${afterGap(s)})` : ''}`).join(', ') + '.')],
      meta: { words: ['och', 'att'], counts: [total - nAtt, nAtt] },
    };
  }
  // level 3: a text with five wrong och and att
  const tx = vpick(B.OCHATT_TEXT, c);
  const occ = [];
  tx.sents.forEach((s, si) => s.split(/\s+/).forEach((w, wi) => { if (w === 'och' || w === 'att') occ.push([si, wi]); }));
  const swap = new Set(rng.sample(occ.map((x) => x.join(':')), 5));
  const printed = tx.sents.map((s, si) => s.split(/\s+/).map((w, wi) => (swap.has(`${si}:${wi}`) ? (w === 'och' ? 'att' : 'och') : w)).join(' '));
  const text = soft(`${head(tx.title, 20)}<div data-s3b-ochtext="${esc(tx.title)}" data-s3b-swaps="${[...swap].join(' ')}" style="display:flex;flex-direction:column;gap:12px;width:100%">${printed.map((p, i) => `<div data-s3b-line="${i}" data-s3b-right="${esc(tx.sents[i])}" style="padding-bottom:6px">${readLine(p, 19, { maxW: W - 30, rowGap: 14 })}</div>`).join('')}</div>`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around');
  const own = soft(`${head('Skriv en egen mening med och och en med att.', 16)}${K.labelRow('och', W - 90)}${K.labelRow('att', W - 90)}`, 'flex-shrink:0;align-items:flex-start;gap:2px');
  return {
    html: testBox(3) + head('Fem ord är fel. Stryk över dem och skriv rätt ord ovanför.', 17) + text + own,
    teach: [{ b: 'Så gör ni:', t: 'barnen läser texten tyst och testar varje och och att med ska. Fem av dem är fel.' },
      facit(printed.map((p, i) => [p, tx.sents[i]]).filter(([p, r]) => p !== r).map(([p, r]) => r).join(' '))],
    meta: { words: ['och', 'att', tx.title], swaps: 5 },
  };
}

/* ================================================================ G3-767 Punkt, frågetecken och utropstecken */
const MARKS = [['.', 'punkt', 'blå'], ['?', 'frågetecken', 'röd'], ['!', 'utropstecken', 'grön']];
const markKey = () => soft(`<div style="display:flex;justify-content:space-around;width:100%;align-items:center">${MARKS.map(([m, n, col]) => `<div style="display:flex;align-items:center;gap:8px">${colorBox(28, KEY[col])}${SVA.readWord(m, { capH: 26, kind: 'punct' }).html}${label(n, 16)}</div>`).join('')}</div>`, 'flex-shrink:0;padding:6px 12px');
const ownSentences = () => soft(`${head('Skriv tre egna meningar. Avsluta med tecknet.', 16)}${MARKS.map(([m, n]) => `<div data-s3b-own="${n}" style="display:flex;align-items:flex-end;gap:8px;width:100%">${label(n, 15, { color: T.teal, width: 104, align: 'left' })}${writeRows(1, W - 200, 46)}<div data-dk-box style="line-height:0;flex-shrink:0">${SVA.readWord(m, { capH: 24, kind: 'punct' }).html}</div></div>`).join('')}`, 'flex-shrink:0;align-items:flex-start;gap:2px');
/** in each story: sentence → the sentence it needs before it (a pronoun or a "den" that points back) */
const STORY_NEEDS = { Snödagen: { 3: 2, 6: 5, 7: 6 }, Stranden: { 6: 5 } };
function skiljetecken(level, rng, c) {
  const st = vpick(B.PUNCT, c);
  if (level === 1) {
    // six of the eight sentences, in the story's order: two are left out, never a sentence another one needs
    // ("dem" needs the mittens), so the count of each mark varies from page to page and the story still reads
    const needs = STORY_NEEDS[st.title] || {};
    const drops = [];
    for (let i = 0; i < st.sents.length; i++) for (let j = i + 1; j < st.sents.length; j++) {
      const out = new Set([i, j]);
      if (Object.entries(needs).some(([d, a]) => out.has(Number(a)) && !out.has(Number(d)))) continue;
      if (new Set(st.sents.filter((x, k) => !out.has(k)).map((x) => x[1])).size < 3) continue;
      drops.push(out);
    }
    const out = rng.pick(drops);
    const sel = st.sents.filter((x, k) => !out.has(k));
    const rows = sel.map(([t, m], i) => `<div data-dk-box class="s3a-soft" data-s3a-item="${esc(t)}" data-s3b-mark="${esc(m)}" style="width:${W}px;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:2px 12px;flex:1 1 auto"><div style="display:flex;align-items:center;gap:10px">${label(String(i + 1), 15, { color: T.teal })}${readLine(t, 19, { maxW: 520, rowGap: 4 })}</div>${gapBox(46, 46, m)}</div>`).join('');
    return {
      html: markKey() + `<div style="display:flex;flex-direction:column;align-items:center;gap:6px;width:${W}px;flex:1 1 auto">${head(`${st.title}. Ringa in bokstaven som ska bli stor. Skriv rätt tecken i rutan.`, 16)}${rows}</div>` + ownSentences(),
      teach: [{ b: 'Så gör ni:', t: 'läs varje mening högt. Hör ni att det är en fråga? Säger någon något med stor känsla? Annars är det en vanlig mening med punkt. Ny mening börjar med stor bokstav.' },
        facit(sel.map(([t, m], i) => `${i + 1} ${cap(t)}${m}`).join(' '))],
      meta: { words: [st.title], marks: sel.map((s) => s[1]).join('') },
    };
  }
  const sents = st.sents.slice();
  if (level === 3) sents.splice(st.listAfter + 1, 0, st.list);
  const printed = sents.map((s) => (s === st.list ? s[0].replace(/,/g, '') : s[0])).join(' ');
  const right = sents.map(([t, m]) => cap(t) + m).join(' ');
  const text = soft(`${head(st.title, 20)}<div data-s3b-punct="${esc(st.title)}" data-s3b-right="${esc(right)}" data-s3b-n="${sents.length}" style="width:100%">${readLine(printed, level === 3 ? 18 : 19, { maxW: W - 30, rowGap: level === 3 ? 16 : 22 })}</div>`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around');
  return {
    html: markKey() + hw(level === 3 ? 'Sätt ut stor bokstav, punkt, frågetecken, utropstecken och kommatecken med färg.' : 'Sätt ut stor bokstav, punkt, frågetecken och utropstecken med färg.', 16) + text + ownSentences(),
    teach: [{ b: 'Så gör ni:', t: `läs texten högt tillsammans och lyssna efter var en mening tar slut. Barnen skriver punkt med blått, frågetecken med rött och utropstecken med grönt och gör om första bokstaven till stor bokstav.${level === 3 ? ' En mening har en uppräkning som behöver kommatecken.' : ''}` },
      facit(right)],
    meta: { words: [st.title], marks: sents.map((s) => s[1]).join('') },
  };
}

/* ================================================================ G3-768 Kommatecken i uppräkningar */
const noCommas = (s) => s.replace(/,/g, '');
const ruleBox = () => soft(`<div style="display:flex;align-items:center;gap:10px;width:100%">${art(K.wandSign(30, 'regel'))}${label('I en uppräkning sätter man kommatecken mellan sakerna. Före och sätter man inget kommatecken.', 15, { wrap: true, width: W - 90, align: 'left' })}</div><div style="display:flex;align-items:center;gap:8px">${label('Så här:', 15, { color: T.teal })}${readLine('Vi har en hund, en katt och en kanin.', 17)}</div>`, 'flex-shrink:0;align-items:flex-start;gap:2px;padding:4px 12px');
const PACK_ALL = ['bok', 'kikare', 'kamera', 'sudd', 'banan', 'äpple', 'penna', 'robot', 'drake', 'mössa', 'sked', 'kopp'];
function backpack(rng, used, rows) {
  const things = rng.sample(PACK_ALL.filter((w) => !used.has(w)), 6);
  return soft(`<div style="display:flex;align-items:center;gap:10px;width:100%">${picBox('ryggsäck', 48)}${label('Vad packar du i ryggsäcken? Välj fyra saker och skriv en mening med kommatecken.', 15, { wrap: true, width: W - 100, align: 'left' })}</div><div style="display:flex;justify-content:space-around;width:100%">${things.map((w) => `<div style="display:flex;flex-direction:column;align-items:center;gap:1px">${picBox(w, 44)}${readLine(w, 16)}</div>`).join('')}</div>${K.starterRow('I ryggsäcken har jag', W - 30, 46, 18)}${rows > 1 ? writeRows(rows - 1, W - 30, 46) : ''}`, 'flex-shrink:0;align-items:flex-start;gap:2px;padding:4px 12px');
}
function komma(level, rng, c) {
  const ci = (Math.max(1, Number(c && c.variant) || 1) - 1) % 2;
  const used = new Set();
  let body, key;
  if (level === 1) {
    const sel = rng.sample(B.LISTS3[ci], 5);
    sel.forEach(([, ps]) => ps.forEach((p) => used.add(p)));
    body = sel.map(([s, ps], i) => `<div class="s3a-soft" data-dk-box data-s3a-item="${esc(noCommas(s))}" data-s3b-list="${esc(s)}" style="width:${W}px;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:2px 10px;flex:1 1 auto"><div style="display:flex;align-items:center;gap:8px">${label(String(i + 1), 15, { color: T.teal })}${readLine(noCommas(s), 18, { maxW: 470, rowGap: 6 })}</div><div style="display:flex;gap:4px">${ps.map((p) => picBox(p, 44)).join('')}</div></div>`).join('');
    key = sel.map((s) => s[0]);
  } else if (level === 2) {
    const sel = rng.sample(B.LISTS5[ci], 5);
    body = sel.map((s, i) => `<div class="s3a-soft" data-dk-box data-s3a-item="${esc(noCommas(s))}" data-s3b-list="${esc(s)}" style="width:${W}px;display:flex;align-items:center;gap:8px;padding:2px 12px;flex:1 1 auto">${label(String(i + 1), 15, { color: T.teal })}${readLine(noCommas(s), 18, { maxW: W - 60, rowGap: 12 })}</div>`).join('');
    key = sel;
  } else {
    const tx = B.LIST_TEXT[ci];
    const lists = tx.sents.map((s, i) => [s, i]).filter(([s]) => s.includes(','));
    // two commas left out, one comma put before och: three faults, in different sentences
    const pick = rng.sample(lists, 3);
    const printed = tx.sents.map((s, i) => {
      const k = pick.findIndex((p) => p[1] === i);
      if (k < 0) return s;
      if (k < 2) { const at = [...s.matchAll(/,/g)].map((m) => m.index); const j = at[rng.int ? rng.int(0, at.length - 1) : Math.floor(rng.next() * at.length)]; return s.slice(0, j) + s.slice(j + 1); }
      return s.replace(/ och /, ', och ');
    });
    body = soft(`${head(tx.title, 20)}${printed.map((p, i) => `<div data-s3b-line="${i}" data-s3b-right="${esc(tx.sents[i])}" style="padding-bottom:4px">${readLine(p, 19, { maxW: W - 30, rowGap: 14 })}</div>`).join('')}`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around', `data-s3b-commatext="${esc(tx.title)}"`);
    key = tx.sents;
  }
  return {
    html: ruleBox() + hw(level === 3 ? 'Tre kommatecken är fel. Två fattas och ett står före och. Rätta texten.' : 'Skriv kommatecken där de ska vara.', 16) + `<div style="display:flex;flex-direction:column;align-items:center;gap:6px;width:${W}px;flex:1 1 auto">${body}</div>` + backpack(rng, used, 2),
    teach: [{ b: 'Så gör ni:', t: 'läs meningarna högt och räkna sakerna i varje uppräkning. Mellan sakerna sätter man kommatecken, men aldrig före och.' }, facit(key.join(' '))],
    meta: { words: ['kommatecken', 'uppräkning'], lists: key.length },
  };
}

/* ================================================================ G3-769 Stor eller liten bokstav */
const capsRule = () => soft(`<div style="display:flex;justify-content:space-between;width:100%;gap:12px">${[['Stor bokstav', 'namn, platser och gator', 'Lisa, Ystad, Ågatan'], ['Liten bokstav', 'dagar, månader och högtider', 'augusti, nyår']].map(([h, t, ex]) => `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:2px;width:320px">${head(h, 17)}${label(t, 15, { align: 'left' })}<div style="display:flex;align-items:center;gap:6px">${label('Till exempel:', 14, { color: T.teal })}${readLine(ex, 17)}</div></div>`).join('')}</div>`, 'flex-shrink:0;align-items:flex-start;padding:6px 12px');
function versal(level, rng, c) {
  const total = level === 1 ? 8 : level === 2 ? 16 : 6, nBig = total / 2 + rng.int(-1, 1);
  const ws = rng.shuffle(rng.sample(B.CAPS.stor, nBig).map((w) => [w, 'stor']).concat(rng.sample(B.CAPS.liten, total - nBig).map((w) => [w, 'liten'])));
  const pills = `<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:${level === 2 ? 5 : 8}px 12px;width:${W}px">${ws.map(([w, k]) => `<div class="s3a-pill" data-dk-box data-s3a-item="${esc(w.toUpperCase())}" data-s3b-word="${esc(w)}" data-s3b-bin="${k}">${readLine(w.toUpperCase(), 18)}</div>`).join('')}</div>`;
  const rowsPer = level === 2 ? 3 : 2;
  const bins = `<div style="display:flex;justify-content:space-between;width:${W}px">${['Stor bokstav', 'Liten bokstav'].map((h) => `<div class="s3a-soft" data-dk-box data-s3b-binbox="${h}" style="width:330px;padding:${level === 2 ? 2 : 4}px 10px;display:flex;flex-direction:column;align-items:flex-start;gap:2px">${head(h, 17)}${writeRows(rowsPer, 306, 46)}</div>`).join('')}</div>`;
  let extra = '', key2 = [];
  if (level < 3) {
    const ss = rng.sample(vpick(B.CAP_SENTS, c), level === 1 ? 3 : 2);
    extra = soft(`${head('Skriv meningen rätt.', 16)}${ss.map(([p, r]) => `<div data-s3a-item="${esc(p)}" data-s3b-right="${esc(r)}" style="display:flex;flex-direction:column;align-items:flex-start;gap:0;width:100%">${readLine(p, 18)}${writeRows(1, W - 30, 46)}</div>`).join('')}`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around;gap:2px');
    key2 = ss.map((s) => s[1]);
  } else {
    const inv = vpick(B.INVITE, c);
    extra = `<div style="display:flex;justify-content:space-between;width:${W}px;gap:10px;flex:1 1 auto"><div class="s3a-soft" data-dk-box data-s3b-invite="1" style="width:300px;padding:8px 12px;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-around;gap:6px">${head('Inbjudan', 20)}${inv.map(([p, r], i) => `<div data-s3b-line="${i}" data-s3b-right="${esc(r)}">${readLine(p, 16, { maxW: 270, rowGap: 4 })}</div>`).join('')}</div><div class="s3a-soft" data-dk-box style="width:365px;padding:8px 12px;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-around;gap:2px">${head('Skriv inbjudan rätt.', 17)}${writeRows(inv.length, 340, 46)}</div></div>`;
    key2 = inv.map((x) => x[1]);
  }
  return {
    html: capsRule() + hw('Orden står med stora bokstäver. Skriv dem rätt i rätt ruta.', 16) + pills + bins + extra,
    teach: [{ b: 'Så gör ni:', t: 'orden står med bara stora bokstäver, så barnen måste tänka själva: är det ett namn, en plats eller en gata? Då stor bokstav. Är det en dag, en månad eller en högtid? Då liten.' },
      facit(`Stor: ${ws.filter((x) => x[1] === 'stor').map((x) => x[0]).join(', ')}. Liten: ${ws.filter((x) => x[1] === 'liten').map((x) => x[0]).join(', ')}. ${key2.join(' ')}`)],
    meta: { words: ws.map((x) => x[0]), counts: [nBig, total - nBig] },
  };
}

/* ================================================================ G3-770 Stava vanliga ord */
const STEPS = [['Titta', 'ser'], ['Säg', 'hor'], ['Täck över', 'kanner'], ['Skriv', null], ['Kontrollera', null]];
const stepStrip = () => soft(`<div style="display:flex;justify-content:space-between;width:100%;align-items:center">${STEPS.map(([s], i) => `<div style="display:flex;align-items:center;gap:6px">${label(`${i + 1}`, 16, { color: T.coral })}${label(s, 16, { head: true })}</div>`).join('')}</div>`, 'flex-shrink:0;padding:6px 12px');
function stava(level, rng, c) {
  const ci = (Math.max(1, Number(c && c.variant) || 1) - 1) % 2;
  const words = level === 2 ? rng.shuffle(B.SPELL[0].concat(B.SPELL[1])) : rng.shuffle(B.SPELL[ci].slice());
  let table;
  if (level === 2) {
    const col = (ws) => `<div style="display:flex;flex-direction:column;gap:3px;width:330px">${ws.map((w) => `<div data-s3a-item="${esc(w)}" style="display:flex;align-items:center;gap:8px">${`<div style="width:104px">${readLine(w, 17)}</div>`}${writeRows(1, 160, 46)}${tickBox(26)}</div>`).join('')}</div>`;
    table = soft(`<div style="display:flex;justify-content:space-between;width:100%">${label('Ord', 15, { color: T.teal })}${label('Skriv', 15, { color: T.teal })}${label('Kontrollera', 15, { color: T.teal })}${label('Ord', 15, { color: T.teal })}${label('Skriv', 15, { color: T.teal })}${label('Kontrollera', 15, { color: T.teal })}</div><div style="display:flex;justify-content:space-between;width:100%">${col(words.slice(0, 10))}${col(words.slice(10))}</div>`, 'flex:1 1 auto;justify-content:space-around;gap:4px;padding:6px 10px');
  } else {
    const head5 = `<div style="display:flex;align-items:center;gap:10px;width:100%">${[['Ord', 130], ['Säg', 50], ['Täck över', 82], ['Skriv', 280], ['Kontrollera', 90]].map(([h, w]) => `<div style="width:${w}px">${label(h, 15, { color: T.teal, align: 'left' })}</div>`).join('')}</div>`;
    table = soft(`${head5}${words.map((w) => `<div data-s3a-item="${esc(w)}" style="display:flex;align-items:center;gap:10px;width:100%"><div style="width:130px">${readLine(w, 18)}</div><div style="width:50px">${tickBox(26)}</div><div style="width:82px">${tickBox(26)}</div>${writeRows(1, 280, 46)}<div style="width:90px;display:flex;justify-content:center">${tickBox(26)}</div></div>`).join('')}`, 'flex:1 1 auto;justify-content:space-around;gap:2px;padding:6px 12px;align-items:flex-start');
  }
  const pages = [];
  const dict = rng.sample(words, 5);
  const sentBlock = { h: 80 + 5 * 66, html: `<div data-s3b-dict="1" style="display:flex;flex-direction:column;gap:14px;width:${W}px">${hw('Vänd på första sidan. Läraren läser en mening. Skriv ordet som fattas i rutan.', 18, W)}${dict.map((w, i) => `<div data-s3a-item="mening ${i + 1}" data-s3b-word="${esc(w)}" style="display:flex;align-items:center;gap:10px">${label(String(i + 1), 16, { color: T.teal })}${gapSentence(B.SPELL_SENTS[w], 19, W - 50, { box: gapBox(150, 48, w) })}</div>`).join('')}</div>` };
  let blocks = [sentBlock];
  if (level === 3) {
    const tx = B.SPELL_TEXT[ci];
    blocks.push({ h: 60 + tx.sents.length * 40, html: `<div data-s3b-spelltext="1" style="display:flex;flex-direction:column;gap:8px;width:${W}px">${head('Sex ord är felstavade. Ringa in dem och skriv dem rätt nedanför.', 18)}${readLine(tx.sents.join(' '), 19, { maxW: W - 10, rowGap: 16 })}</div>` });
    blocks.push({ h: 3 * 50 + 10, html: `<div style="display:flex;flex-wrap:wrap;gap:4px 20px;width:${W}px">${[0, 1, 2, 3, 4, 5].map(() => writeRows(1, 320, 46)).join('')}</div>` });
  }
  pages.push(...textPages(level === 3 ? 'Meningar och text' : 'Fem meningar', blocks, { gap: 18 }));
  return {
    html: stepStrip() + head(level === 2 ? 'Titta, säg och täck över ordet. Skriv det. Kontrollera och kryssa i.' : 'Gör stegen för varje ord och kryssa i.', 16) + table,
    pages,
    teach: [{ b: 'Så gör ni:', t: 'barnen tittar på ordet, säger det, täcker över det och skriver det ur minnet. Sedan kontrollerar de och rättar. På nästa sida läser du fem meningar högt.' },
      facit(dict.map((w, i) => `${i + 1} ${B.SPELL_SENTS[w].replace('_', startsSentence(B.SPELL_SENTS[w]) ? cap(w) : w)}`).join(' ') + (level === 3 ? ' Felstavade: ' + B.SPELL_TEXT[ci].errors.map(([a, b]) => `${a} (${b})`).join(', ') + '.' : ''))],
    meta: { words, dict },
  };
}

/* ================================================================ G3-771 Ord som låter lika */
function lika(level, rng, c) {
  const pairs = `<div style="display:flex;justify-content:space-between;width:100%">${B.HOMO.map(([a, b]) => `<div style="display:flex;align-items:center;gap:6px">${readLine(a, 19)}${label('och', 14, { color: T.teal })}${readLine(b, 19)}</div>`).join('')}</div>`;
  const top = soft(`${head('Orden låter lika men stavas olika.', 17)}${pairs}`, 'flex-shrink:0;gap:4px;padding:6px 12px');
  const ringRow = (s, right, i) => {
    const pr = B.HOMO.find((p) => p.includes(right.toLowerCase()));
    const opts = rng.shuffle(pr.map((w) => [startsSentence(s) ? cap(w) : w, w === right.toLowerCase()]));
    return `<div class="s3a-soft" data-dk-box data-s3a-item="${esc(s)}" data-s3b-answer="${esc(right)}" style="width:${W}px;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:2px 12px;flex:1 1 auto"><div style="display:flex;align-items:center;gap:10px">${label(String(i + 1), 15, { color: T.teal })}${gapSentence(s, 19, 470)}</div>${ringGroup(s, opts, 18, '', 10)}</div>`;
  };
  const own = soft(`${head('Skriv en egen mening med gjord eller hjul.', 16)}${writeRows(1, W - 30, 46)}`, 'flex-shrink:0;align-items:flex-start;gap:2px');
  let html, key;
  if (level < 3) {
    const n = level === 1 ? 6 : 10;
    const ss = rng.sample(B.HOMO_SENTS, n);
    let picRow = '';
    if (level === 1) {
      const items = rng.shuffle([['kål', ['kål', 'kol']], ['hjul', ['hjul', 'jul']]]);
      picRow = soft(`${head('Ringa in ordet som passar bilden.', 16)}<div style="display:flex;justify-content:space-around;width:100%">${items.map(([w, pr]) => `<div data-s3a-item="bild ${w}" data-s3b-answer="${w}" style="display:flex;align-items:center;gap:14px">${w === 'hjul' ? art(K.wheelSign(72), 'data-s3b-drawn="hjul"') : picBox('kål', 72)}${ringGroup('bild ' + w, rng.shuffle(pr.map((x) => [x, x === w])), 19)}</div>`).join('')}</div>`, 'flex-shrink:0;gap:4px;padding:6px 12px');
    }
    html = top + picRow + `<div style="display:flex;flex-direction:column;align-items:center;gap:${level === 1 ? 6 : 4}px;width:${W}px;flex:1 1 auto">${head('Ringa in ordet som passar i meningen.', 16)}${ss.map(([s, a], i) => ringRow(s, a, i)).join('')}</div>` + own;
    key = ss.map(([s, a], i) => `${i + 1} ${startsSentence(s) ? cap(a) : a}`).join(', ') + '.' + (level === 1 ? ' Bilderna: kål, hjul.' : '');
  } else {
    const ss = rng.sample(B.HOMO_WRONG, 5);
    html = top + `<div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:${W}px;flex:1 1 auto">${head('Ett ord i varje mening är fel. Stryk över det och skriv rätt ord i rutan.', 16)}${ss.map(([s, wr, r], i) => `<div class="s3a-soft" data-dk-box data-s3a-item="${esc(s)}" data-s3b-wrong="${esc(wr)}" style="width:${W}px;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:4px 12px;flex:1 1 auto"><div style="display:flex;align-items:center;gap:10px">${label(String(i + 1), 15, { color: T.teal })}${readLine(s, 19, { maxW: 440, rowGap: 6 })}</div>${gapBox(150, 52, r)}</div>`).join('')}</div>` + own;
    key = ss.map(([s, wr, r], i) => `${i + 1} ${r}`).join(', ') + '.';
  }
  return {
    html,
    teach: [{ b: 'Så gör ni:', t: 'säg orden högt: de låter likadant. Prata om vad varje ord betyder. Meningen visar vilket ord det är.' }, facit(key)],
    meta: { words: [].concat(...B.HOMO) },
  };
}

/* ================================================================ G3-772 Slå upp ord i en ordlista */
const SV_ORDER = 'abcdefghijklmnopqrstuvwxyzåäö';
const svCmp = (a, b) => { const x = a.toLowerCase(), y = b.toLowerCase(); for (let i = 0; i < Math.min(x.length, y.length); i++) { const d = SV_ORDER.indexOf(x[i]) - SV_ORDER.indexOf(y[i]); if (d) return d; } return x.length - y.length; };
function dictPage(d) {
  const first = d.words[0][0], last = d.words[d.words.length - 1][0];
  const top = `<div data-s3b-kolumn="${esc(first)} ${esc(last)}" style="display:flex;justify-content:space-between;width:${W}px;border-bottom:3px solid ${T.teal};padding-bottom:4px">${readLine(first, 20, { color: T.teal })}${readLine(last, 20, { color: T.teal })}</div>`;
  const entries = d.words.map(([w, e]) => `<div data-s3b-entry="${esc(w)}" style="display:flex;align-items:flex-start;gap:12px;width:${W}px"><div style="width:120px;flex-shrink:0">${readLine(w, 21, { bold: [0] })}</div>${readLine(e + '.', 17, { maxW: W - 140, rowGap: 6 })}</div>`).join('');
  return textPages('Ordlistan', [{ h: 900 - 60, html: `${top}${head('Uppslagsord', 15)}${entries}` }], { gap: 12, room: 900 });
}
function ordlista(level, rng, c) {
  const d = vpick(B.DICT, c);
  const first = d.words[0][0], last = d.words[d.words.length - 1][0];
  // the order tasks: the words never printed in their right order
  const orderSets = level === 1 ? d.order1 : level === 2 ? [d.order1[0], d.order3[0]] : d.order3;
  const orderCard = (set, k) => {
    let ws; do ws = rng.shuffle(set.slice()); while (ws.every((w, i) => i === 0 || svCmp(ws[i - 1], w) < 0));
    const sorted = set.slice().sort(svCmp);
    return `<div data-s3a-item="ordning ${k + 1}" data-s3b-order="${esc(set.join(' '))}" style="display:flex;justify-content:space-around;width:100%">${ws.map((w) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${readLine(w, 19)}${gapBox(48, 48, String(sorted.indexOf(w) + 1))}</div>`).join('')}</div>`;
  };
  const order = soft(`${head('Skriv 1, 2, 3 och 4 under orden i bokstavsordning.', 16)}${orderSets.map(orderCard).join('')}`, 'flex-shrink:0;gap:4px;padding:6px 12px');
  let belongs = '';
  if (level < 3) {
    const bw = rng.shuffle(d.belongs.slice()).slice(0, 4);
    belongs = soft(`<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">${head('Skulle ordet stå på sidan i ordlistan? Kolumnorden är', 16)}${readLine(first, 18)}${label('och', 15)}${readLine(last, 18)}</div><div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px 10px;width:100%">${bw.map((w) => { const yes = svCmp(w, first) > 0 && svCmp(w, last) < 0; return `<div data-s3a-item="sidan ${esc(w)}" style="display:flex;align-items:center;gap:8px;width:300px">${`<div style="width:110px">${readLine(w, 18)}</div>`}${ringGroup('sidan ' + w, [['ja', yes], ['nej', !yes]], 17)}</div>`; }).join('')}</div>`, 'flex-shrink:0;align-items:flex-start;gap:4px;padding:6px 12px');
  }
  const nLook = level === 3 ? 2 : 4;
  const looks = rng.sample(level === 3 ? d.lookup.filter((l) => !d.errors.some((e) => e[1] === l[0])) : d.lookup, nLook);
  const lookup = soft(`${head('Hur stavas ordet? Slå upp i ordlistan och ringa in.', 16)}<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px 10px;width:100%">${looks.map((l) => `<div data-s3a-item="stava ${esc(l[0])}" style="width:320px">${ringGroup('stava ' + l[0], rng.shuffle(l.map((x, i) => [x, i === 0])), 17, '', 8)}</div>`).join('')}</div>`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around;gap:4px;padding:6px 12px');
  let text = '';
  if (level === 3) text = soft(`${head('Fem ord är felstavade. Slå upp och skriv dem rätt i rutorna.', 16)}${readLine(d.text.join(' '), 18, { maxW: W - 30, rowGap: 12 })}<div style="display:flex;justify-content:space-between;width:100%">${d.errors.map(([w, r]) => `<div data-s3b-fix="${esc(r)}">${writeRows(1, 120, 46)}</div>`).join('')}</div>`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around;gap:4px', 'data-s3b-dicttext="1"');
  return {
    html: order + belongs + lookup + text,
    pages: dictPage(d),
    teach: [{ b: 'Så gör ni:', t: 'ordlistan står på nästa sida. Kolumnorden högst upp är det första och det sista ordet på sidan. Är första bokstaven lika, titta på nästa bokstav.' },
      facit(`Ordning: ${orderSets.map((s) => s.slice().sort(svCmp).join(', ')).join('; ')}. Stavning: ${looks.map((l) => l[0]).join(', ')}.${level === 3 ? ' Texten: ' + d.errors.map(([a, b]) => `${a} (${b})`).join(', ') + '.' : ''}`)],
    meta: { words: d.words.map((x) => x[0]) },
  };
}

const PAGES = { ochatt, skiljetecken, komma, versal, stava, lika, ordlista };
module.exports = { PAGES, svCmp, SV_ORDER };
