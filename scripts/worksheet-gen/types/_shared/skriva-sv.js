/**
 * skriva-sv.js — the Swedish name, handwriting and writing-frame pages of Batch SV-B (Daily Teaching System Stage F-3,
 * 2026-11-29). One mode per page; the bank is data/literacy/sv-b.js, the kit sv-b-kit.js.
 *
 *   namn      K-736  Mitt namn: a row where the teacher writes the child's name, a row for the child, the alphabet a-ö
 *                    (capital and small letter) to ring the letters of the name, a box for a dot per letter and the
 *                    count. 1 trace the teacher's dashed name; 2 copy it; 3 write it alone, and a friend's name with the
 *                    same first letter.
 *   handstil  G1-731 Handstil (stage 2): the letters taught so far in their families, written the same way: runda (o, a),
 *                    raka (l, i), med båge (r, m); start dot and arrow (the tracing lanes of primitives/trace-path.js).
 *                    1 trace the row; 2 trace one, write three; 3 a letter of each family and short words to copy with
 *                    even spaces (sol, ris, mor ...). The family's later letters are named for the teacher only.
 *   ommig     G1-740 Skriva om mig själv (stage 9): a self-portrait frame, a word bank with pictures, starters within the
 *                    scope (Jag heter …, Jag är bra på …, Det bästa jag vet är …). 1 a word after each; 2 the whole
 *                    sentence; 3 three sentences of one's own and a question to the reader.
 *   lista     G1-741 Skriva en lista och en lapp (stage 9): a list of eight rows and a shop bank with pictures; a note
 *                    with Till and Från. 1 the first letter of six rows given and one sentence; 2 no help and one
 *                    sentence; 3 two sentences and a question.
 *   lagga     G1-742 Läsa upp och lägga till (stage 9): a pupil's text with one full stop missing (1) and an insertion
 *                    arrow where a describing word fits (2, 3); a checklist with signs to tick for one's own text (1:
 *                    three points; 2, 3: four); 3 the friend's question and the new sentence.
 *   fakta     G1-748 Skriva fakta om ett djur (stage 9): a heading row, three rows with the signs hus, äpple, öga (1 with
 *                    the starters De bor …, De äter …, De har …), a picture box with a caption row, a word bank; 3 and
 *                    Jag undrar ….
 * Every word printed for the child to read or copy passes the reading scope of the lesson's stage. Writing rows leave
 * room for a six-year-old's hand (46 px at least from top line to base).
 */
'use strict';
const K = require('./sv-b-kit.js');
const A = require('./sv-b-art.js');
const { strokeLetterLane } = require('../../primitives/trace-path.js');
const B = K.B;
const { W, T, esc, pic, label, read, readLine, row, col, card, tickBox, drawBox, writeRows, starterRow, art, SVA, GROW, growRow } = K;

const PAGES = {};

/* ================================================================ K-736 Mitt namn */
PAGES.namn = (lv) => {
  const rowW = W - 30;
  let html = '';
  if (lv < 3) {
    html += card(label(lv === 1 ? 'Spåra ditt namn.' : 'Ditt namn:', 18, { align: 'left' }) + writeRows(1, rowW, 96, 'data-svb-teacherrow="1"'), W, 'auto', 'data-svb-namerow="teacher"', 'padding:6px 12px;align-items:flex-start', true);
    if (lv === 2) html += card(label('Skriv av ditt namn.', 18, { align: 'left' }) + writeRows(1, rowW, 96, 'data-svb-childrow="1"'), W, 'auto', 'data-svb-namerow="child"', 'padding:6px 12px;align-items:flex-start');
  } else {
    html += card(label('Mitt namn:', 18, { align: 'left' }) + writeRows(1, rowW, 92, 'data-svb-childrow="1"'), W, 'auto', 'data-svb-namerow="child"', 'padding:6px 12px;align-items:flex-start');
    html += card(label('Ett namn som börjar på samma bokstav:', 18, { align: 'left' }) + writeRows(1, rowW, 92, 'data-svb-friendrow="1"'), W, 'auto', 'data-svb-namerow="friend"', 'padding:6px 12px;align-items:flex-start', true);
  }
  // the alphabet: capital and small letter in school print, in two rows
  const cell = (L) => `<div data-dk-box data-svb-letter="${L}" style="box-sizing:border-box;width:42px;height:${lv === 1 ? 60 : 54}px;border:2px solid ${T.grid};border-radius:8px;background:#FFFFFF;display:flex;align-items:center;justify-content:center;gap:4px;line-height:0">${SVA.textSvg(L.toUpperCase(), { capH: 14, strokeW: 2.3 }).svg}${SVA.textSvg(L, { capH: 14, strokeW: 2.3 }).svg}</div>`;
  const ab = B.ALPHABET;
  html += card(`<div style="display:flex;flex-direction:column;gap:6px;align-items:center">${[ab.slice(0, 15), ab.slice(15)].map((r) => row(r.map(cell).join(''), 3)).join('')}</div>`, W, 'auto', 'data-svb-alphabet="1"', 'padding:8px');
  html += card(growRow(col(label('En prick för varje bokstav', 17, { wrap: true, width: 150 }), 4) + drawBox(W - 330, 110, '', 'v') + col(label('Så många:', 17) + `<span class="svb-box" data-dk-box data-svb-numbox="1" style="width:66px;height:66px"></span>`, 6), 14), W, 'auto', 'data-svb-dots="1"', 'padding:8px;' + GROW, true);
  const teach = [
    lv === 1 ? { b: 'Före lektionen:', t: 'skriv barnets namn på den översta raden med streckade bokstäver (stor första bokstav). Barnet spårar namnet.' }
      : lv === 2 ? { b: 'Före lektionen:', t: 'skriv barnets namn på den översta raden (stor första bokstav). Barnet skriver av det på raden under.' }
        : { b: 'Nivå 3:', t: 'barnet skriver sitt namn själv och letar upp ett namn som börjar på samma bokstav, gärna en kompis namn (med namnkorten eller magnetbokstäverna). Finns ingen i klassen skriver barnet ett annat namn eller ord som börjar på samma bokstav.' },
    { b: 'Alfabetet och prickarna:', t: 'barnet ringar in bokstäverna i sitt namn, ritar en prick för varje bokstav och räknar. Jämför namnen i klassen: vilka är långa, vilka är korta, vilka börjar på samma bokstav?' },
  ];
  return { html, teach, meta: { items: ['namn'] } };
};

/* ================================================================ G1-731 Handstil */
PAGES.handstil = (lv, rng) => {
  const lane = (L, reps, empty, h = 82) => `<div data-dk-box data-svb-lane="${L}" data-svb-empty="${empty}" style="line-height:0;flex-shrink:0">${strokeLetterLane({ text: L, w: W - 140, h, glyphH: Math.round(h * 0.72), reps, emptyCount: empty, lowercase: true }).svg}</div>`;
  let html = '';
  if (lv < 3) {
    for (const fam of B.FAMILIES) {
      html += card(label(fam.name, 18, { head: true, align: 'left' }) + fam.letters.map((L) => lane(L, 5, lv === 1 ? 0 : 3, 78)).join(''), W, 'auto', `data-svb-family="${fam.id}"`, 'padding:4px 10px;align-items:flex-start;gap:2px', true);
    }
  } else {
    html += card(label('En bokstav ur varje familj', 18, { head: true, align: 'left' }) + B.FAMILIES.map((fam) => row(label(fam.short, 15, { width: 70, align: 'left' }) + lane(fam.letters[rng.int(0, fam.letters.length - 1)], 5, 3, 70), 6)).join(''), W, 'auto', 'data-svb-family="all"', 'padding:4px 10px;align-items:flex-start;gap:2px', true);
    const words = rng.shuffle(B.COPY_PAIRS).slice(0, 3);
    html += card(label('Skriv av med jämna mellanrum', 18, { head: true, align: 'left' }) + words.map((w) => col(readLine(w, 26, { attrs: `data-svb-copy="${esc(w)}"` }) + writeRows(1, W - 40, 56), 2, 'align-items:flex-start')).join(''), W, 'auto', 'data-svb-copywords="1"', 'padding:6px 10px;align-items:flex-start', false);
  }
  const later = B.FAMILIES.map((f) => `${f.name.toLowerCase()}: ${f.letters.join(', ')} (senare ${f.later.join(', ')})`).join(' · ');
  const teach = [
    { b: 'Bokstavsfamiljerna:', t: later + '. Bokstäverna i en familj börjar på samma sätt; de senare bokstäverna kommer in i familjen när de är införda.' },
    { b: 'Så skriver barnet:', t: 'börjar vid pricken, följer pilen och låter bokstaven stå på linjen. De små bokstäverna o, a, i, r och m blir lika höga och når upp till den streckade linjen; l går ända upp till den översta linjen. Till sist ringar barnet in sin finaste bokstav på varje rad.' },
  ];
  return { html, teach, meta: { read: lv === 3 ? html.match(/data-svb-copy="([^"]*)"/g).map((m) => m.slice(15, -1)) : [], items: B.FAMILIES.flatMap((f) => f.letters) } };
};

/* ================================================================ G1-740 Skriva om mig själv */
/** a starter the child reads, its last words read by the teacher (stamped data-svb-teacherreads), and a writing line */
function starterTeacherRow(starter, w, rowH, capH) {
  const tw = (B.ME_TEACHER_READS[starter] || []);
  const ws = starter.split(' '); const child = ws.slice(0, ws.length - tw.length).join(' ');
  const parts = [read(child, capH, { kind: 'read' })].concat(tw.map((x) => read(x, capH, { kind: 'read', attrs: `data-svb-teacherreads="${esc(x)}"` })));
  const used = parts.reduce((a, p) => a + p.w, 0) + 12 * parts.length;
  return `<div data-svb-starter="${esc(starter)}" style="display:flex;align-items:flex-end;gap:12px;width:${w}px;flex-shrink:0">${parts.map((p) => p.html).join('')}${writeRows(1, Math.max(80, Math.floor(w - used)), rowH)}</div>`;
}
PAGES.ommig = (lv, rng) => {
  // the bank in two groups: the verbs for «Jag är bra på att …», the nouns for «Det bästa jag vet är …»
  const verbs = rng.shuffle(B.ME_BANK.filter((x) => x.pos === 'verb')).slice(0, 4), nouns = rng.shuffle(B.ME_BANK.filter((x) => x.pos === 'noun')).slice(0, 2);
  const bank = verbs.concat(nouns);
  const group = (starter, xs) => `<div data-svb-bankfor="${esc(starter)}" style="display:flex;flex-direction:column;gap:4px;align-items:flex-start">${label(starter + ' …', 16, { align: 'left' })}<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 14px">${xs.map((x) => row(pic(x.pic, 52) + read(x.w, 22, { attrs: `data-svb-bankword="${esc(x.w)}"` }).html, 8, 'justify-content:flex-start')).join('')}</div></div>`;
  const bankHtml = `<div style="display:flex;flex-direction:column;gap:10px">${group('Jag är bra på att', verbs)}${group('Det bästa jag vet är', nouns)}</div>`;
  let html = `<div style="display:flex;gap:12px;width:${W}px;${GROW}">${card(label('Jag', 20, { head: true }) + drawBox(220, 200, '', 'c'), 250, 'auto', 'data-svb-portrait="1"', 'padding:6px', true)}${card(label('Ordbank', 18, { head: true }) + bankHtml, W - 262, 'auto', 'data-svb-bank="1"', 'padding:8px')}</div>`;
  const rw = W - 24;
  if (lv === 1) html += card(B.ME_STARTERS.map((s) => starterTeacherRow(s, rw, 58, 24)).join(''), W, 'auto', 'data-svb-starters="1"', 'padding:8px 12px;gap:12px;align-items:flex-start', true);
  else if (lv === 2) html += card(B.ME_STARTERS.map((s) => col(starterTeacherRow(s, rw, 54, 24) + writeRows(1, rw, 54), 2, 'align-items:flex-start')).join(''), W, 'auto', 'data-svb-starters="1"', 'padding:6px 12px;gap:6px;align-items:flex-start', true);
  else html += card(writeRows(3, rw, 54, 'data-svb-own="1"') + label('En fråga till dig som läser:', 17, { align: 'left' }) + writeRows(1, rw, 54, 'data-svb-question-row="1"'), W, 'auto', 'data-svb-free="1"', 'padding:6px 12px;gap:4px;align-items:flex-start', true);
  const teach = [
    lv === 3 ? { b: 'Nivå 3:', t: 'barnet skriver tre egna meningar om sig själv (till exempel Jag heter …, Jag är bra på att …, Det bästa jag vet är …) och en fråga till läsaren, till exempel om vad läsaren är bra på. Ljudenlig stavning är bra.' }
      : { b: 'Meningsstarterna:', t: B.ME_STARTERS.join(' … · ') + ' … Läs ordet ”att” tillsammans med barnet. Barnet ljudar sig fram när hen stavar; ljudenlig stavning är bra.' },
    { b: 'Ordbanken:', t: 'efter Jag är bra på att: ' + verbs.map((x) => x.w).join(', ') + '; efter Det bästa jag vet är: ' + nouns.map((x) => x.w).join(', ') + '. Barnet får också skriva egna ord.' },
  ];
  return { html, teach, meta: { read: (lv < 3 ? B.ME_STARTERS : []).concat(bank.map((x) => x.w)), items: bank.map((x) => x.w), groups: { verb: verbs.map((x) => x.w), noun: nouns.map((x) => x.w) } } };
};

/* ================================================================ G1-741 Skriva en lista och en lapp */
PAGES.lista = (lv, rng) => {
  const bank = rng.shuffle(B.SHOP);
  const given = lv === 1 ? rng.shuffle(bank).slice(0, 6) : [];
  const rowsOrder = lv === 1 ? rng.shuffle(given.map((w) => w[0]).concat(['', ''])) : Array(8).fill('');
  const listW = 318;
  const listRows = rowsOrder.map((L) => `<div style="display:flex;align-items:flex-end;gap:4px">${L ? `<div data-svb-firstletter="${L}" style="width:30px">${read(L, 22, { kind: 'firstletter' }).html}</div>` : '<div style="width:30px"></div>'}${writeRows(1, listW - 56, 50)}</div>`).join('');
  const listCard = card(read('Lista', 28).html + listRows, listW, 'auto', 'data-svb-list="1"', 'padding:6px 10px;gap:4px;justify-content:space-between', true);
  const rightW = W - listW - 12;
  const bankCard = card(`<div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 8px">${bank.map((w) => row(pic(B.SHOP_PIC[w] || w, 46) + read(w, 19).html, 6, 'justify-content:flex-start')).join('')}</div>`, rightW, 'auto', 'data-svb-shop="1"', 'padding:6px');
  const lines = lv === 1 ? 1 : lv === 2 ? 2 : 3;
  const note = card(row(read('Till', 22).html + writeRows(1, rightW - 90, 48), 8, 'justify-content:flex-start;width:100%') + writeRows(lines, rightW - 26, 48, 'data-svb-notelines="1"') + row(read('Från', 22).html + writeRows(1, rightW - 96, 48), 8, 'justify-content:flex-start;width:100%'),
    rightW, 'auto', 'data-svb-note="1"', 'padding:6px 10px;gap:2px;align-items:flex-start;justify-content:space-around;border-style:dashed;' + GROW);
  let html = `<div style="display:flex;gap:12px;width:${W}px;align-items:stretch;${GROW}">${listCard}<div style="display:flex;flex-direction:column;gap:10px;width:${rightW}px">${bankCard}${note}</div></div>`;
  const teach = [
    { b: 'Listan och lappen:', t: 'en lista har ett ord på varje rad, en lapp har hela meningar. Läs affärsbanken tillsammans: ' + bank.join(', ') + '.' + (lv === 1 ? ' På nivå 1 står den första bokstaven på sex rader.' : '') },
    { b: 'Lappen:', t: lv === 3 ? 'barnet skriver två meningar och en fråga till någon hemma.' : 'barnet skriver en mening till någon hemma, till exempel om vad som ska köpas.' },
  ];
  return { html, teach, meta: { read: bank.concat(['Lista', 'Till', 'Från']).concat(given.map((w) => w[0])), items: bank } };
};

/* ================================================================ G1-742 Läsa upp och lägga till */
PAGES.lagga = (lv, rng, ctx) => {
  const tx = B.PUPIL_TEXTS[((Number(ctx.variant) || rng.int(1, 3)) - 1) % B.PUPIL_TEXTS.length];
  // the missing full stop: never after the last sentence (the next capital letter shows where it goes), never in the
  // sentence of the arrow
  const cand0 = tx.s.map((_, i) => i).filter((i) => i < tx.s.length - 1);
  // the printed width of each sentence (school print at 24, 18 px between words, the arrow's box 110 px) and the lines
  // they fall on in the practice box (sentences wrap whole, 20 px apart): a sentence that ends a line is no candidate
  const lineEnds = (stop) => {
    // the flow: [sentence index, width] of every word, and the arrow's box (110 px) before the word it stands before
    const items = [];
    tx.s.forEach((x, i) => { let t = i === stop ? x.replace(/\.$/, '') : x; if (lv === 1 && i === tx.add[0]) t = t.split(' ').map((w) => (w.replace(/[.,!?]+$/, '') === tx.add[1] ? tx.add[2] + ' ' + w : w)).join(' ');
      for (const w of t.split(/\s+/).filter(Boolean)) { if (lv >= 2 && i === tx.add[0] && w.replace(/[.,!?]+$/, '') === tx.add[1]) items.push([i, 110]); items.push([i, SVA.textSvg(w, { capH: 24 }).w]); } });
    const avail = W - 28 - 6, ends = new Set(); let x = 0;
    items.forEach(([i, w], k) => { if (x > 0 && x + 18 + w > avail) { ends.add(items[k - 1][0] + ':' + (k - 1)); x = w; } else x += (x ? 18 : 0) + w; });
    // a sentence ends a line when its LAST item is the last of a line (or of the text)
    const lastOf = new Map(); items.forEach(([i], k) => lastOf.set(i, k));
    const out = new Set(); for (const [i, k] of lastOf) if (ends.has(i + ':' + k) || k === items.length - 1) out.add(i);
    return out;
  };
  const cand = cand0.filter((i) => !lineEnds(i).has(i));
  const stopAt = rng.pick(cand.length ? cand : cand0);
  // the sentences as printed (level 1 carries the describing word in its sentence)
  const shown = tx.s.map((x, i) => (lv === 1 && i === tx.add[0] ? x.split(' ').map((w) => (w.replace(/[.,!?]+$/, '') === tx.add[1] ? tx.add[2] + ' ' + w : w)).join(' ') : x));
  const parts = tx.s.map((s, i) => {
    let t = i === stopAt ? s.replace(/\.$/, '') : s;
    // level 1 has no arrow: the sentence reads whole, with its describing word (Bus har stora öron.)
    if (lv === 1 && i === tx.add[0]) t = t.split(' ').map((w) => (w.replace(/[.,!?]+$/, '') === tx.add[1] ? tx.add[2] + ' ' + w : w)).join(' ');
    const ws = t.split(/\s+/);
    if (lv >= 2 && i === tx.add[0]) {
      const at = ws.findIndex((w) => w.replace(/[.,!?]+$/, '') === tx.add[1]);
      const before = ws.slice(0, at).join(' '), after = ws.slice(at).join(' ');
      const caret = `<div data-svb-insert="1" style="display:flex;flex-direction:column;align-items:center;gap:2px;flex-shrink:0"><span class="svb-box" data-dk-box data-svb-write="insert" style="width:110px;height:48px;border-style:dashed"></span>${art(A.svg(30, 22, `<path d="M3 20 L15 4 L27 20" fill="none" stroke="${T.coral}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`), 'data-svb-caret="1"')}</div>`;
      return `<div style="display:contents" data-svb-sentence-at="${i}"${i === stopAt ? ' data-svb-nostop="1"' : ''}>${readLine(before, 24, { contents: true })}${caret}${readLine(after, 24, { contents: true })}</div>`;
    }
    return `<div style="display:contents" data-svb-sentence-at="${i}"${i === stopAt ? ' data-svb-nostop="1"' : ''}>${readLine(t, 24, { contents: true })}</div>`;
  }).join('');
  let html = card(label('Övningstext', 18, { head: true, align: 'left' }) + `<div data-svb-practice="${tx.id}" data-svb-stop="${stopAt}" style="display:flex;flex-wrap:wrap;column-gap:18px;row-gap:14px;align-items:flex-end;width:100%">${parts}</div>`, W, 'auto', 'data-svb-text="1"', 'padding:10px 14px;align-items:flex-start;gap:8px', true);
  const items = lv === 1 ? B.CHECKLIST.slice(0, 3) : B.CHECKLIST;
  html += card(label('Min text', 18, { head: true }) + items.map((c) => row(art(c.icon === 'kompis' ? A.shareScene('talk', lv === 3 ? 60 : 72, lv === 3 ? 48 : 60, 1) : A.checkSign(c.icon, lv === 3 ? 48 : 60), `data-svb-checksign="${c.id}"`) + label(c.name, 20, { align: 'left', width: 380 }) + tickBox(40, `data-svb-check="${c.id}"`), 18, 'width:100%;justify-content:flex-start')).join(''), W, 'auto', 'data-svb-checklist="1"', `padding:8px 16px;gap:${lv === 3 ? 4 : 10}px;justify-content:space-around;${lv < 3 ? GROW : ''}`);
  if (lv === 3) html += card(row(label('Kompisens fråga:', 17, { align: 'left', width: 150 }) + writeRows(1, W - 200, 48), 8) + row(label('Min nya mening:', 17, { align: 'left', width: 150 }) + writeRows(1, W - 200, 48), 8), W, 'auto', 'data-svb-revise="1"', 'padding:4px 14px;gap:4px;align-items:flex-start', true);
  const teach = [
    { b: 'Övningstexten:', t: `en punkt saknas efter meningen ”${shown[stopAt].replace(/\.$/, '')}”` + (lv >= 2 ? `; vid pilen passar ett beskrivande ord före ”${tx.add[1]}” (till exempel stora, små eller fina).` : '.'), off: true },
    { b: 'Läsa upp:', t: 'barnet läser upp sin egen text för en kompis. Kompisen ställer en fråga, och barnet lägger till ett ord eller en mening som gör texten tydligare. Sist kontrollerar barnet stor bokstav, punkt och mellanrum och kryssar i listan.' },
  ];
  return { html, teach, meta: { read: shown.slice(), items: [tx.id, String(stopAt)], adj: lv === 1 ? tx.add[2] : null } };
};

/* ================================================================ G1-748 Skriva fakta om ett djur */
PAGES.fakta = (lv) => {
  const rw = W - 140;
  let html = card(row(label('Rubrik:', 18) + writeRows(1, W - 150, 56, 'data-svb-heading-row="1"'), 10, 'width:100%'), W, 'auto', 'data-svb-heading="1"', 'padding:6px 12px', true);
  html += card(B.FACT_STARTERS.map((st) => row(`<div style="width:62px;display:flex;justify-content:center">${st.sym === 'mat' ? art(A.plateSign(50), 'data-svb-sign="mat"') : pic(st.sym, 50, 'data-svb-signpic="1"')}</div>` + (lv === 1 ? starterRow(st.s, rw + 50, 56, 24) : writeRows(1, rw + 50, 56)), 10, 'width:100%;justify-content:flex-start')).join('') +
    (lv === 3 ? row(`<div style="width:62px;display:flex;justify-content:center">${art(A.askSign(50), 'data-svb-sign="fraga"')}</div>` + starterRow(B.WONDER, rw + 50, 56, 24), 10, 'width:100%;justify-content:flex-start') : ''),
  W, 'auto', 'data-svb-rows="1"', 'padding:6px 12px;gap:6px;justify-content:space-around;' + GROW);
  html += `<div style="display:flex;gap:12px;width:${W}px">${card(drawBox(300, lv === 3 ? 150 : 196) + col(label('Bildtext:', 16, { align: 'left' }) + writeRows(1, 290, 50), 2, 'align-items:flex-start'), 330, 'auto', 'data-svb-picture="1"', 'padding:6px', true)}${card(label('Ordbank', 18, { head: true }) + `<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px 20px">${B.FACT_BANK.map((w) => read(w, 24).html).join('')}</div>`, W - 342, 'auto', 'data-svb-bank="1"', 'padding:8px')}</div>`;
  const teach = [
    { b: 'Faktatexten:', t: 'barnet väljer ett djur, skriver djurens namn som rubrik (till exempel Rävar eller Harar) och skriver tre meningar: var de bor (huset), vad de äter (tallriken med kniv och gaffel) och hur de ser ut (ögat). En faktatext gäller för alla djur av det slaget.' },
    lv === 1 ? { b: 'Nivå 1:', t: 'meningsstarterna De bor …, De äter …, De har … hjälper barnet att börja.' } : lv === 2 ? { b: 'Nivå 2:', t: 'bara tecknen visar vad meningen ska handla om.' } : { b: 'Nivå 3:', t: 'barnet skriver också något hen undrar över djuret: Jag undrar …' },
  ];
  return { html, teach, meta: { read: (lv === 1 ? B.FACT_STARTERS.map((s) => s.s) : []).concat(lv === 3 ? [B.WONDER] : [], B.FACT_BANK), items: B.FACT_BANK.slice() } };
};

/* ================================================================ G1-750 Min berättelse i tre bilder */
PAGES.tre = (lv) => {
  // the lines beside each picture: level 3 gets longer lines (two sentences) than level 2 (one sentence)
  const P = B.THREE_PARTS, gap = 10, lw = lv === 3 ? 390 : lv === 2 ? 300 : 260, pw = W - 16 - 12 - lw;
  const num = (k) => `<span data-dk-box style="display:flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;background:${T.teal};flex-shrink:0">${label(String(k + 1), 18, { head: true, color: '#FFFFFF' })}</span>`;
  const rows = (p) => lv === 1 ? writeRows(1, lw, 54, `data-svb-partword="${p.id}"`)
    : starterRow(p.starter, lw, 46, 22, `data-svb-partstarter="${p.id}"`) + writeRows(2, lw, 46, `data-svb-partrows="${p.id}"`);
  const html = `<div data-svb-zone="three" style="display:flex;flex-direction:column;gap:${gap}px;width:${W}px;${GROW}">${P.map((p, k) => card(`<div style="display:flex;gap:12px;width:100%;flex:1 1 auto;align-items:stretch"><div style="display:flex;flex-direction:column;gap:4px;width:${pw}px">${row(num(k) + label(p.name, 22, { head: true }), 8, 'justify-content:flex-start')}${drawBox(pw, 120, `data-svb-part3="${p.id}" data-svb-landscape="1"`, 'c')}</div><div style="display:flex;flex-direction:column;justify-content:flex-end;gap:2px;width:${lw}px">${rows(p)}</div></div>`, W, 'auto', `data-svb-three="${p.id}"`, 'padding:6px 8px;' + GROW, true)).join('')}</div>`;
  const teach = [
    { b: 'Så gör ni:', t: 'berätta en kort berättelse och rita den i tre bilder på tavlan: början, mitten och slutet. Barnen tänker ut en egen berättelse, berättar den för en kompis och ritar den sedan i de tre rutorna.' },
    { b: 'En berättelse i tre bilder:', t: P.map((p) => `${p.name}: ${B.THREE_MODEL[p.name]}`).join(' '), off: true },
    lv === 1 ? { b: 'Nivå 1:', t: 'barnet skriver ett ord vid varje bild. Barnet kan också berätta sin mening, så skriver du ner den.' }
      : lv === 2 ? { b: 'Nivå 2:', t: 'barnet skriver en mening vid varje bild och börjar med Först, Sedan och Sist. Ljudenlig stavning är bra.' }
        : { b: 'Nivå 3:', t: 'barnet skriver två meningar vid varje bild. Den första börjar med Först, Sedan och Sist. Ljudenlig stavning är bra.' },
  ];
  return { html, teach, meta: { read: lv === 1 ? [] : P.map((p) => p.starter), items: P.map((p) => p.id) } };
};

function makeSkrivaType(spec) { return K.makeSvbType(PAGES, spec); }
module.exports = { makeSkrivaType, PAGES };
