/**
 * skriva-sv-3b.js — the writing pages of Batch SV-3b (Daily Teaching System Stage F-3, 2026-12-09), Swedish årskurs 3,
 * unit Texter för olika mottagare. One mode each:
 *   G3-779 brev       a letter or an invitation with its marked places (datum, hälsning, innehåll, avslutning, namn) and
 *                     three receivers (kompisen, mormor and a neighbour; for the class party the headteacher). 1: an invitation with given rows (Vad? När? Var?), 2: a
 *                     letter with sentence starters, 3: one invitation to two different receivers
 *   G3-780 recension  a book review (titel, författare, framsidan, Boken handlar om, Jag tyckte, Jag tipsar, stars).
 *                     1: sentence starters, 2: the headings only, 3: compared with another book by the same author
 *   G3-781 dator      writing on a computer: the keys (skift, mellanslag, retur, backsteg, spara) and a checklist. 1: three
 *                     sentences to copy, 2: a text with errors to copy and correct, 3: an own text and a sentence moved
 *   G3-782 handstil   a short poem to copy as a fair copy and a self-assessment. 1: lines with guide lines, 2: plain lines,
 *                     3: the child's own revised story on plain lines
 *   G3-783 affisch    a poster template (rubrik, two pictures with bildtext, three faktarutor, a question to the reader)
 *                     and a checklist. 1: the boxes drawn, 2: an own layout planned, 3: the poster made on a computer
 *   G3-784 natet      messages from a class blog sorted into three boxes (vänligt och tydligt, kan missförstås, sårande)
 *                     and two rewritten. 1: four messages, 2: six, 3: six and an own comment
 * Swedish only; themeless; PDF only.
 */
'use strict';
const K = require('./kit-sv-3b.js');

const { B, hw, tickTable, SVA, W, T, C, esc, f1, label, readLine, writeRows, tickBox, tickLabel, art, head, soft, facit, vpick, gapBox, pic, picBox, ringGroup, svg, drawBox, labelRow, starterRow, plainRows } = K;

/* ================================================================ G3-779 Brev eller inbjudan */
const receiverCards = (to) => soft(`<div style="display:flex;align-items:center;justify-content:space-around;width:100%">${label('Mottagare:', 15, { color: T.teal })}${to.map((r) => `<div style="display:flex;align-items:center;gap:6px">${tickBox(26)}${readLine(r, 18)}</div>`).join('')}</div>`, 'flex-shrink:0;padding:6px 12px');
const hints = () => `<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">${label('Börja med:', 14, { color: T.teal })}${['Hej', 'Kära'].map((h) => K.pill(h, 16)).join('')}${label('Sluta med:', 14, { color: T.teal })}${['Hälsningar', 'Många kramar'].map((h) => K.pill(h, 16)).join('')}</div>`;
function invitation(w, rowsTo, given) {
  const r = (t, ww) => labelRow(t, ww, 14, 46);
  return `<div class="s3a-soft" data-dk-box data-s3b-letter="inbjudan" style="width:${w}px;padding:6px 10px;display:flex;flex-direction:column;align-items:flex-start;gap:1px;background:#FFFFFF;flex:1 1 auto;justify-content:space-around">
    ${head('Inbjudan', 18)}${r('Datum:', w - 90)}${r('Börja med:', w - 120)}${given ? ['Vad?', 'När?', 'Var?'].map((t) => r(t, w - 80)).join('') : writeRows(3, w - 22, 46)}${r('Sluta med:', w - 120)}${r('Namn:', w - 90)}</div>`;
}
function brev(level, rng, c) {
  const L = vpick(B.LETTER, c);
  let body;
  if (level === 1) {
    body = `<div style="display:flex;flex-direction:column;gap:6px;width:${W}px;flex:1 1 auto">${label(`Skriv en inbjudan till ${L.what === 'kalas' ? 'ditt kalas' : L.what}. Välj en mottagare.`, 15, { color: T.teal })}${invitation(W, 0, true)}</div>`;
  } else if (level === 2) {
    const starters = vpick([false, true], c) ? ['Hur har du det?', 'I skolan har vi', 'Snart ska jag'] : ['Hur mår du?', 'Jag vill berätta att', 'Det roligaste just nu är'];
    body = `<div class="s3a-soft" data-dk-box data-s3b-letter="brev" style="width:${W}px;padding:6px 12px;display:flex;flex-direction:column;align-items:flex-start;gap:1px;background:#FFFFFF;flex:1 1 auto;justify-content:space-around">${head(vpick([false, true], c) ? 'Brev till en kompis som har flyttat' : 'Brev till mormor', 18)}${labelRow('Datum:', 300, 14, 46)}${labelRow('Börja med:', 380, 14, 46)}${starters.map((s, i) => starterRow(s, W - 30, 46, 18) + (i > 0 ? writeRows(1, W - 30, 46) : '')).join('')}${labelRow('Sluta med:', 380, 14, 46)}${labelRow('Namn:', 300, 14, 46)}</div>`;
  } else {
    const two = vpick([false, true], c) ? ['mormor', 'rektorn'] : ['kompisen', 'rektorn'];
    body = `${label('Bjud in till klassens vårfest.', 16, { color: T.teal })}<div style="display:flex;justify-content:space-between;width:${W}px;flex:1 1 auto">${two.map((rc) => `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:4px;width:332px"><div style="display:flex;align-items:center;gap:6px">${label('Till', 15, { color: T.teal })}${readLine(rc, 18)}</div>${invitation(332, 0, false)}</div>`).join('')}</div>${label('Samma inbjudan till två mottagare: välj olika hälsning, avslutning och ord.', 14, { color: T.teal })}`;
  }
  return {
    html: (level === 1 ? receiverCards(L.to) : '') + soft(hints(), 'flex-shrink:0;padding:5px 12px') + body,
    teach: [{ b: 'Så gör ni:', t: level === 2 ? 'prata om hur ett brev börjar och slutar. Barnen väljer hälsning och avslutning i rutan och skriver dem på linjerna. Till mormor passar Kära mormor och Många kramar.' : level === 1 && L.to.includes('grannen') ? 'prata om hur man skriver till en kompis, till mormor och till en granne. Till mormor kan man skriva Kära mormor och Många kramar, till grannen Hej och Hälsningar. En inbjudan berättar vad, när och var.' : 'prata om hur man skriver till en kompis, till mormor och till rektorn. Till en kompis kan man skriva Hej och Många kramar, till rektorn Hej och Hälsningar. En inbjudan berättar vad, när och var.' }],
    meta: { words: L.to.concat(L.what) },
  };
}

/* ================================================================ G3-780 Tipsa om en bok */
const starOutline = (px) => K.starSign(px, '#FFFFFF');
function recension(level, rng, c) {
  const fakta = vpick([false, true], c);
  const rows = level === 1
    ? (fakta ? [['Boken handlar om', 1], ['Jag lärde mig att', 1], ['Jag tyckte att boken var', 1], ['eftersom', 1], ['Jag tipsar', 1], ['om boken eftersom', 1]] : [['Boken handlar om', 2], ['Jag tyckte att boken var', 1], ['eftersom', 1], ['Jag tipsar', 1], ['om boken eftersom', 1]])
    : (fakta ? [['Boken handlar om', 1], ['Vad lärde du dig?', 1], ['Vad tyckte du och varför?', 1], ['Vem tipsar du om boken?', 1]] : [['Boken handlar om', 2], ['Vad tyckte du och varför?', 2], ['Vem tipsar du om boken?', 1]]);
  const top = `<div style="display:flex;justify-content:space-between;width:${W - 30}px;gap:10px"><div style="display:flex;flex-direction:column;align-items:flex-start;gap:2px">${labelRow('Titel:', 360, 14, 46)}${labelRow('Författare:', 320, 14, 46)}<div style="display:flex;align-items:center;gap:8px;margin-top:6px">${label('Betyg: färglägg stjärnorna', 14, { color: T.teal })}${[1, 2, 3, 4, 5].map(() => art(starOutline(36))).join('')}</div></div><div style="display:flex;flex-direction:column;align-items:center;gap:2px">${label('Framsidan', 14, { color: T.teal })}${drawBox(180, 150, 'data-s3b-cover="1"')}</div></div>`;
  const lines = rows.map(([t, n]) => (level === 1 ? `${starterRow(t, W - 30, 46, 18)}${n > 1 ? writeRows(n - 1, W - 30, 46) : ''}` : `${label(t, 15, { color: T.teal })}${writeRows(n, W - 30, 46)}`)).join('');
  const body = `<div class="s3a-soft" data-dk-box data-s3b-review="1" style="width:${W}px;padding:6px 12px;display:flex;flex-direction:column;align-items:flex-start;gap:1px;background:#FFFFFF;flex:1 1 auto;justify-content:space-around">${head(fakta ? 'Tipsa om en faktabok' : 'Tipsa om en berättelse', 18)}${top}${lines}</div>`;
  const extra = level === 3 ? soft(`${hw(fakta ? 'Jämför med en annan faktabok om samma ämne. Vad står i båda? Vad står bara i en?' : 'Jämför med en annan bok av samma författare. Skriv dess titel. Vad är lika? Vad är olika?', 15, W - 30)}${writeRows(2, W - 30, 46)}`, 'flex-shrink:0;align-items:flex-start;gap:2px') : '';
  return {
    html: label(fakta ? 'Berätta vad boken handlar om och vad man kan lära sig av den.' : 'Berätta vad boken handlar om, men avslöja inte slutet.', 15, { color: T.coral }) + body + extra,
    teach: [{ b: 'Så gör ni:', t: fakta ? 'visa några faktaböcker. Vad handlar de om? Vad kan man lära sig? Barnen skriver om en faktabok de har läst och berättar vad de lärde sig och vad de tyckte.' : 'läs en kort bokrecension högt först. Vad får man veta? Avslöjar den slutet? Barnen skriver om en bok de har läst och berättar vad de tyckte och varför.' }],
    meta: { words: ['titel', 'författare'] },
  };
}

/* ================================================================ G3-781 Skriva och redigera på dator */
const KEYS = [['skift', 'gör en stor bokstav'], ['mellanslag', 'gör mellanrum mellan orden'], ['retur', 'gör en ny rad'], ['backsteg', 'tar bort en bokstav'], ['spara', 'sparar texten']];
function dator(level, rng, c) {
  const d = vpick(B.DATOR, c);
  const keys = soft(`${head('Tangenter och knappar', 16)}<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px 10px;width:100%">${KEYS.map(([k, t]) => `<div data-s3b-keyrow="${k}" style="display:flex;align-items:center;gap:8px;width:${k === 'mellanslag' ? 640 : 310}px">${K.keySign(k, 46)}<div style="display:flex;flex-direction:column;align-items:flex-start;gap:0">${readLine(k, 17)}${label(t, 14)}</div></div>`).join('')}</div>`, 'flex-shrink:0;align-items:flex-start;gap:4px;padding:6px 12px');
  let task;
  if (level === 1) task = soft(`${head('Skriv av meningarna på datorn.', 16)}${d.copy.map((s, i) => `<div data-s3a-item="${esc(s)}" style="display:flex;align-items:center;gap:8px">${label(String(i + 1), 15, { color: T.teal })}${readLine(s, 18)}</div>`).join('')}`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around;gap:4px');
  else if (level === 2) task = soft(`${head(`Skriv av texten på datorn och rätta de ${['', '', '', '', '', 'fem'][d.fix.n]} felen.`, 16)}<div data-s3b-fixtext="1" data-s3b-right="${esc(d.fix.right)}" style="background:#FFFFFF;border:2px solid ${T.grid};border-radius:8px;padding:8px 12px">${readLine(d.fix.printed, 19, { maxW: W - 60, rowGap: 14 })}</div>`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around;gap:4px');
  else task = soft(`${hw(vpick([false, true], c) ? 'Skriv en egen text på datorn om ett djur du tycker om. Flytta sedan en mening så att texten blir bättre.' : 'Skriv en egen text på datorn om något du har gjort. Flytta sedan en mening så att texten blir bättre.', 16)}${label('Planera här:', 14, { color: T.teal })}${writeRows(3, W - 30, 46)}`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around;gap:2px');
  const steps = ['Jag började varje mening med stor bokstav.', 'Jag satte mellanslag mellan orden.', 'Jag gjorde ny rad med retur.', 'Jag kontrollerade stavningen.', ...(level === 3 ? ['Jag flyttade en mening.'] : []), 'Jag sparade texten.'];
  const check = soft(`${head('Bocka av', 16)}<div style="display:flex;flex-wrap:wrap;gap:4px 20px;width:100%">${steps.map((t) => tickLabel(t, '', 15)).join('')}</div>`, 'flex-shrink:0;align-items:flex-start;gap:3px');
  return {
    html: keys + task + check,
    teach: [{ b: 'Så gör ni:', t: 'visa tangenterna på en riktig dator eller surfplatta. Barnen skriver och bockar av varje steg. Visa hur man markerar en mening och flyttar den.' },
      ...(level === 2 ? [facit(d.fix.right)] : [])],
    meta: { words: KEYS.map((k) => k[0]) },
  };
}

/* ================================================================ G3-782 Handstil */
const SELF = ['Bokstäverna står på linjen.', 'Bokstäverna är lika stora.', 'Det är mellanrum mellan orden.'];
function handstil(level, rng, c) {
  const p = vpick(B.POEMS, c);
  const poem = level < 3 ? soft(`${readLine(p.title, 21)}${p.lines.map((l) => readLine(l, 18)).join('')}`, 'flex-shrink:0;align-items:flex-start;gap:5px;padding:8px 16px', `data-s3b-poem="${esc(p.title)}"`) : '';
  let rows;
  if (level === 1) rows = soft(`${head('Skriv av dikten. Börja med rubriken.', 16)}${writeRows(5, W - 30, 62)}`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around;gap:4px');
  else if (level === 2) rows = soft(`${head('Skriv av dikten på linjerna. Börja med rubriken.', 16)}${plainRows(5, W - 30, 58)}`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around;gap:4px');
  else rows = soft(`${hw(vpick([false, true], c) ? 'Skriv av din egen faktatext som renskrift. Den ska vara färdig och rättad.' : 'Skriv av din egen berättelse som renskrift. Den ska vara färdig och rättad.', 16)}${labelRow('Rubrik:', W - 110, 14, 50)}${plainRows(8, W - 30, 54)}`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around;gap:2px');
  const self = soft(`${head('Hur blev det? Kryssa i.', 16)}<div style="display:flex;flex-wrap:wrap;gap:4px 20px;width:100%">${SELF.map((t) => tickLabel(t, '', 15)).join('')}</div>`, 'flex-shrink:0;align-items:flex-start;gap:3px');
  return {
    html: poem + rows + self,
    teach: [{ b: 'Så gör ni:', t: 'en renskrift är en text som andra ska läsa. Skriv långsamt, lika stora bokstäver och ett fingers mellanrum mellan orden.' }],
    meta: { words: level < 3 ? [p.title] : ['renskrift'] },
  };
}

/* ================================================================ G3-783 Affisch med ord och bild */
/** each suggested topic beside its own picture (a picture never sits beside another animal's name) */
const POSTER_DEF = { igelkott: 'Igelkotten', skata: 'Skatan', ekorre: 'Ekorren', groda: 'Grodan' };
function affisch(level, rng, c) {
  const ps = vpick(B.POSTER, c);
  const checklist = ['Syns rubriken på avstånd?', 'Hör bild och text ihop?', 'Är faktarutorna korta?', 'Finns det en fråga till läsaren?', ...(level === 3 ? ['Har jag sparat affischen på datorn?'] : [])];
  const check = soft(`${head('Kontrollera', 16)}<div style="display:flex;flex-wrap:wrap;gap:4px 18px;width:100%">${checklist.map((t) => tickLabel(t, '', 15)).join('')}</div>`, 'flex-shrink:0;align-items:flex-start;gap:3px');
  const topic = soft(`<div style="display:flex;align-items:center;gap:12px;width:100%">${label('Förslag:', 14, { color: T.teal })}${ps.pics.map((w) => `<div data-s3b-topic="${esc(POSTER_DEF[w])}" style="display:flex;align-items:center;gap:6px">${picBox(w, 48)}${readLine(POSTER_DEF[w], 18)}</div>`).join(label('eller', 14, { color: T.teal }))}${label('eller ett eget ämne', 14, { color: T.teal })}</div>`, 'flex-shrink:0;padding:5px 12px');
  let poster;
  if (level === 1) {
    const fact = (i) => `<div class="s3a-soft" data-dk-box data-s3b-fact-box="${i}" style="width:206px;padding:4px 8px;display:flex;flex-direction:column;align-items:flex-start;gap:0;background:#FFFFFF">${label('Fakta', 13.5, { color: T.teal })}${writeRows(2, 188, 46)}</div>`;
    const picCol = (i) => `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:2px">${label(`Bild ${i}`, 14, { color: T.teal })}${drawBox(300, 118)}${labelRow('Bildtext:', 222, 14, 46)}</div>`;
    poster = `<div data-dk-box data-s3b-poster="1" style="width:${W}px;border:3px solid ${T.ink};border-radius:10px;padding:8px 10px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:6px;flex:1 1 auto;justify-content:space-around">${labelRow('Rubrik:', W - 130, 15, 52)}<div style="display:flex;justify-content:space-between;width:100%">${picCol(1)}${picCol(2)}</div><div style="display:flex;justify-content:space-between;width:100%">${[1, 2, 3].map(fact).join('')}</div>${labelRow('Fråga till läsaren:', W - 210, 14, 46)}</div>`;
  } else {
    const parts = ['rubrik', 'två bilder med bildtext', 'tre faktarutor', 'en fråga till läsaren'];
    poster = soft(`${head(level === 2 ? 'Planera var allt ska stå. Rita rutorna själv.' : 'Skissa affischen här. Gör den sedan på datorn.', 16)}<div style="display:flex;gap:6px 14px;flex-wrap:wrap">${label(`Det här ska finnas med: ${parts.slice(0, -1).join(', ')} och ${parts[parts.length - 1]}.`, 14, { color: T.teal, wrap: true, width: W - 40, align: 'left' })}</div>${drawBox(W - 30, 330, '', 'c')}`, 'flex:1 1 auto;align-items:flex-start;gap:4px');
  }
  return {
    html: topic + poster + check,
    teach: [{ b: 'Så gör ni:', t: 'titta på några affischer tillsammans. Vad ser man först? En bra affisch har en stor rubrik, bilder som hör ihop med texten och korta faktarutor.' }],
    meta: { words: ps.pics.map((w) => POSTER_DEF[w]) },
  };
}

/* ================================================================ G3-784 Tänk på mottagaren på nätet */
const BINS = ['vänligt och tydligt', 'kan missförstås', 'sårande'];
const BIN_OF = { vänlig: 'vänligt och tydligt', oklar: 'kan missförstås', elak: 'sårande' };
function natet(level, rng, c) {
  const pool = vpick(B.BLOG, c);
  const byKind = (k) => rng.shuffle(pool.filter((m) => m[1] === k));
  let msgs;
  if (level === 1) { const extra = rng.pick(['vänlig', 'oklar', 'elak']); msgs = ['vänlig', 'oklar', 'elak'].map((k) => byKind(k).slice(0, k === extra ? 2 : 1)).flat(); }
  else if (level === 2) msgs = ['vänlig', 'oklar', 'elak'].map((k) => byKind(k).slice(0, 2)).flat();
  else { const few = rng.pick(['vänlig', 'oklar', 'elak']); msgs = ['vänlig', 'oklar', 'elak'].map((k) => byKind(k).slice(0, k === few ? 1 : 2)).flat(); }
  msgs = rng.shuffle(msgs);
  const card = ([t, k], i) => `<div class="s3a-soft" data-dk-box data-s3a-item="${esc(t)}" data-s3b-bin="${BIN_OF[k]}" style="width:${W}px;padding:4px 12px;display:flex;flex-direction:column;align-items:flex-start;gap:3px;flex:1 1 auto;justify-content:space-around"><div style="display:flex;align-items:center;gap:8px">${label(String(i + 1), 15, { color: T.teal })}<div style="background:#FFFFFF;border:2px solid ${T.grid};border-radius:14px 14px 14px 2px;padding:3px 12px">${readLine(t, 18, { maxW: W - 90 })}</div></div>${ringGroup('låda ' + t, BINS.map((b) => [b, b === BIN_OF[k]]), 16, '', 8)}</div>`;
  const rewrite = soft(`${head(level === 3 ? 'Välj ett meddelande som inte var vänligt och tydligt. Skriv om det.' : 'Välj två meddelanden som inte var vänliga och tydliga. Skriv om dem.', 15)}${(level === 3 ? [1] : [1, 2]).map(() => `<div style="display:flex;align-items:flex-end;gap:8px">${label('Nummer', 14, { color: T.teal })}${writeRows(1, 70, 46)}${writeRows(1, W - 200, 46)}</div>`).join('')}`, 'flex-shrink:0;align-items:flex-start;gap:2px');
  const own = level === 3 ? soft(`${head('Skriv en kommentar till en kompis text på klassbloggen.', 15)}${writeRows(1, W - 30, 46)}`, 'flex-shrink:0;align-items:flex-start;gap:2px') : '';
  return {
    html: hw('Meddelanden på klassbloggen och i klassens chatt. Är det vänligt och tydligt, kan det missförstås eller är det sårande? Kryssa i.', 15) + tickTable('låda', BINS, msgs.map(([t, k], i) => ({ left: `<div style="display:flex;align-items:center;gap:6px">${label(String(i + 1), 15, { color: T.teal })}<div style="background:#FFFFFF;border:2px solid ${T.grid};border-radius:14px 14px 14px 2px;padding:2px 10px">${readLine(t, 16, { maxW: 226, rowGap: 3 })}</div></div>`, right: BIN_OF[k], item: t, attrs: `data-s3b-bin="${BIN_OF[k]}"` })), { colW: 130 }) + rewrite + own,
    teach: [{ b: 'Så gör ni:', t: 'läs meddelandena högt med olika röst. På nätet hör man ingen röst och ser inget ansikte.' },
      facit(msgs.map(([t, k], i) => `${i + 1} ${BIN_OF[k]}`).join(', ') + '.')],
    meta: { words: BINS, counts: ['vänlig', 'oklar', 'elak'].map((k) => msgs.filter((m) => m[1] === k).length) },
  };
}

const PAGES = { brev, recension, dator, handstil, affisch, natet };
module.exports = { PAGES };
