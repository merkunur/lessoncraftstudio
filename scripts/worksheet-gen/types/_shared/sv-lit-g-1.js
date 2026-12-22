/** sv-lit-g-1.js — the pages of årskurs 1 of Batch sv-lit-g (texts: data/literacy/sv-lit-g-1.js; page parts: sv-lit-g-kit.js). */
'use strict';
const P = require('./sv-lit-g-kit.js');
const B = require('../../data/literacy/sv-lit-g-1.js');
const { W, IW, esc, one, vNo, orders, txt, zone, grow, block, head, row, col, num, lines, ticks, chips, story, table, tiles, drawGrow, write, ans, facit, sagor, K, X } = P;

const wordsOf = (l) => l.join(' ').replace(/[–.,!?:]/g, ' ').split(/\s+/).filter(Boolean).length;
const FIRST = 'Orden överst läser ni tillsammans först. Resten av texten är skriven med bokstäver och ljud som klassen har arbetat med.';
/** a small round to fill in after each reading */
const ring = (t, w) => `<span class="c3-opt" data-dk-box data-t2-record="1" style="width:${w}px;gap:8px"><span class="t2-cbox" style="width:30px;height:30px;border-radius:50%"></span><span class="c3-optw" style="font-size:15px;line-height:18px;white-space:normal">${esc(t)}</span></span>`;

/* ================================================================ G1-786 Läs tre gånger */
function flyt(lv, rng, ctx) {
  const x = one(B.FLYT[lv], ctx);
  const n = wordsOf(x.l);
  const key = [];
  const parts = [zone('tre', block(row([['Läs långsamt', 0], ['Läs med flyt', 1], [lv === 1 ? 'Läs högt för en kamrat' : 'Läs med inlevelse', 2]].map(([t, i]) => ring(`${i + 1}. ${t}`, 200)).join(''), 10), { cream: true })),
    zone('text', story({ title: x.t, paras: x.l, pic: x.nopic ? null : x.pic, picSize: 110, size: lv === 3 ? 18.5 : lv === 2 ? 20 : 22, lh: lv === 3 ? 26 : lv === 2 ? 30 : 36, read: true, first: x.first || [] }))];
  if (lv === 1) {
    const [q, right, ...wrong] = x.ask, o = orders(rng, [{ right, wrong }])[0];
    parts.push(zone('fraga', block(`${head(q + ' Ringa in.')}${chips('a', o)}`)));
    parts.push(grow('rita', block(`${head('Rita det du läste om.')}${drawGrow(110)}`, { grow: true })));
    key.push(`${q} → ${right}`);
  } else {
    if (x.who) {
      const os = orders(rng, x.who.map(([, r, ...w]) => ({ right: r, wrong: w })));
      parts.push(zone('vem', block(`${head('Vem säger det? Ringa in.')}${x.who.map(([l, r], i) => { key.push(`”${l}” → ${r}`); return row(txt('– ' + l, 270, 18) + chips('v' + i, os[i]), 8); }).join('')}`)));
    }
    if (x.how) { const o = orders(rng, [{ right: x.how[1], wrong: x.how.slice(2) }])[0]; key.push(`${x.how[0]} → ${x.how[1]}`); parts.push(zone('hur', block(`${head('Hur låter det? Ringa in.')}${txt(x.how[0], IW, 18)}${chips('h', o)}`))); }
    parts.push(lv === 2 ? grow('mer', write('Skriv en replik till. Vad säger någon sedan?', 2, { grow: true, h: 46 })) : grow('hittapa', write('Hitta på en replik till. Läs den med inlevelse.', 2, { grow: true, h: 44 })));
  }
  return { title: 'Läs tre gånger', html: parts.join(''), meta: { text: x.t }, teacher: [
    sagor(`Läs texten tre gånger. Första gången läser eleverna långsamt och får hjälp med svåra ord. Andra gången läser de mening för mening, i ett svep. Tredje gången ${lv === 1 ? 'läser de högt för en kamrat' : 'läser de med inlevelse: talstrecket visar att någon pratar, och rösten får låta som den som talar'}. Efter varje läsning fyller eleven i en ring. ${x.first ? FIRST : ''}`.trim()),
    { label: 'Vad ni tränar', text: `Flyt betyder att läsa rätt, i lagom takt och med rösten som i vanligt tal. Texten har ${n} ord. Ta inte tid på klockan: jämför i stället hur den första och den tredje läsningen låter.` },
    facit(key.concat(lv === 1 ? ['Bilden är elevens egen.'] : ['Den egna repliken är fri. Den ska passa ihop med texten.']))] };
}

/* ================================================================ G1-581 Återberätta en fabel */
const PERM3 = [[1, 0, 2], [2, 0, 1], [1, 2, 0], [0, 2, 1], [2, 1, 0]];
const orderOf = (ctx) => PERM3[(vNo(ctx) - 1) % PERM3.length];
function fabel(lv, rng, ctx) {
  const x = one(B.FABEL, ctx);
  const o = orders(rng, [{ right: x.lesson, wrong: x.other }])[0];
  const text = zone('text', story({ title: x.t, paras: x.s, pic: x.pics[0], picSize: 92, size: 18, lh: 25, read: true, first: x.first }));
  const lesson = () => zone('lar', block(`${head('Vad lär fabeln oss? Kryssa i en ruta.')}${ticks('lar', o, IW - 40, 17)}`));
  let html, key;
  if (lv === 1) {
    const ord = orderOf(ctx);
    html = text + zone('ord', block(`${head('Vad händer först, sedan och till sist? Skriv 1, 2 och 3.')}${ord.map((k, i) => row(P.keyBox('o' + i, String(k + 1), 38) + txt(x.ord[k], IW - 60, 18), 12)).join('')}`)) + lesson() + grow('rita', block(`${head('Rita det som händer till sist.')}${drawGrow(70)}`, { grow: true }));
    key = [`Ordningen uppifrån och ner: ${ord.map((k) => k + 1).join(', ')}.`];
  } else if (lv === 2) {
    html = text + grow('ber', block(`${head('Återberätta med egna ord. Orden i rutan hjälper dig.')}${tiles(x.bank)}${['Först', 'Sedan', 'Till sist'].map((s) => `<div data-t2-record="1">${K.fieldRow(s, IW, 44, 76)}</div>`).join('')}`, { grow: true })) + lesson();
    key = ['Så kan det bli:', `Först: ${x.model[0]}`, `Sedan: ${x.model[1]}`, `Till sist: ${x.model[2]}`];
  } else {
    html = text + grow('ber', write('Återberätta fabeln med egna ord. Ta med början, mitten och slutet.', 4, { grow: true, h: 40 })) + zone('lar', block(`${head('Vad lär fabeln oss? Skriv.')}<div data-t2-record="1">${lines(1, IW, 42)}</div>`));
    key = ['Så kan det bli:', x.model.join(' '), `Fabeln lär oss: ${x.lesson} Andra ord går lika bra om tanken är den här.`];
  }
  if (lv < 3) key.push(`Fabeln lär oss: ${x.lesson}`);
  return { title: x.t, html, meta: { fabel: x.id }, teacher: [
    sagor(`Läs fabeln högt en gång. Sedan läser eleverna själva, gärna två och två. ${FIRST} ${lv === 1 ? 'Berätta tillsammans med tre fingrar: ett för början, ett för mitten och ett för slutet.' : 'Låt eleven först berätta muntligt för en kamrat och sedan skriva.'}`),
    { label: 'Vad är en fabel?', text: 'En fabel är en kort berättelse som vill lära oss något. Ofta är det djur som pratar och gör som människor. Den här fabeln är gammal och finns i många länder.' },
    facit(key)] };
}

/* ================================================================ G1-582 Känsloord */
const PASSAR = { cykeln: [['glad'], ['ledsen'], ['stolt', 'glad']], simskolan: [['nervös', 'pirrig'], ['stolt', 'glad'], ['besviken', 'ledsen']], kaninen: [['nervös', 'pirrig'], ['glad'], ['ledsen', 'besviken']], teatern: [['nervös', 'pirrig'], ['stolt', 'glad'], ['besviken', 'ledsen']], festen: [['pirrig', 'glad', 'nervös'], ['ledsen', 'besviken'], ['glad']] };
function kansla(lv, rng, ctx) {
  const x = one(B.KANSLA, ctx);
  const text = zone('text', story({ title: x.t, paras: x.parts.map((p) => p[lv === 1 ? 0 : 1]), pic: x.nopic ? null : x.pic, picSize: 96, size: lv === 1 ? 20 : 19, lh: lv === 1 ? 28 : 26, read: true, first: lv === 1 ? x.first : (x.firstB || x.first).filter((w) => w !== 'pirrig') }));
  const who = x.t.split(' ')[0].replace(/s$/, '');
  let html, key;
  if (lv < 3) {
    const os = orders(rng, x.q.map(([, r, ...w]) => ({ right: r, wrong: w })));
    html = text + zone('kanslor', block(`${head(lv === 1 ? `Hur känner sig ${who}? Leta i texten. Ringa in rätt ord.` : `Hur känner sig ${who}? Texten säger det inte rakt ut. Ringa in.`)}${x.q.map(([q], i) => row(num(i + 1) + txt(q, 300, 18) + chips('k' + i, os[i]), 10)).join('')}`, { gap: 8 }));
    key = x.q.map(([q, r], i) => ans(i, q, r));
    if (lv === 1) html += grow('rita', block(`${head(`Välj ett känsloord. Rita hur ${who} ser ut då.`)}${drawGrow(130)}`, { grow: true }));
    else { html += grow('hurvet', write(`Välj 1, 2 eller 3. Hur vet du vad ${who} känner?`, 3, { grow: true, h: 46 })); key.push('Hur eleven vet det:', ...x.ev.map((e, i) => `${i + 1}. ${e}`)); }
  } else {
    html = text + zone('ord', block(`${head('Känsloord')}${tiles(B.KANSLOORD)}`, { cream: true })) + grow('skriv', block(`${head('Skriv ett känsloord som passar. Skriv också hur du vet det.')}${x.q.map(([q], i) => col(row(num(i + 1) + txt(q, IW - 200, 18) + `<div data-t2-record="1">${K.writeRow(140, 40)}</div>`, 8) + `<div data-t2-record="1" style="margin-left:36px">${K.fieldRow('Jag vet det för att', IW - 36, 42, 142)}</div>`, 2)).join('')}`, { grow: true }));
    key = x.q.map(([q], i) => `${ans(i, q, PASSAR[x.id][i].join(' eller '))}. ${x.ev[i]}`).concat(['Andra känsloord går bra om eleven kan visa i texten varför.']);
  }
  return { title: 'Känsloord i berättelsen', html, meta: { text: x.id }, teacher: [
    sagor(`${lv === 1 ? 'Läs känsloorden högt innan ni börjar: glad, sur, ledsen, stolt, nervös, besviken och pirrig. Låt klassen visa varje känsla med ansiktet och kroppen.' : 'Läs texten tillsammans. Texten säger inte vad barnet känner, men den visar det: någon gråter, ler eller ser ner på sina tår.'} ${lv === 3 ? 'Läs känsloorden i rutan högt. Flera ord kan passa på samma plats; därför skriver eleven också hur hen vet det.' : ''}`.trim()),
    { label: 'Orden', text: 'Besviken är man när något inte blev som man hade hoppats. Pirrig är man när det kittlar i magen inför något roligt eller nytt. Stolt är man när man har klarat något.' },
    facit(key)] };
}

/* ================================================================ G1-886 Det påminner mig om … */
/** five rows of three kinds, neighbours of different kinds */
function mix3(rng, rows) { for (let t = 0; t < 300; t++) { const s = rng.shuffle(rows.slice()); if (s.every((r, i) => !i || r.key !== s[i - 1].key) && s.map((r) => r.key).join('') !== '01012') return s; } return rows; }
function koppla(lv, rng, ctx) {
  const x = one(B.KOPPLA, ctx);
  const shown = [x.t, ...x.s, x.own, ...[[x.book, ...x.off], [x.own2, ...x.re, x.off[0]], [x.re[1], x.off[0]]][lv - 1]].join(' ').toLowerCase().split(/[^\p{L}]+/u); // a word is read first only where it stands on the page
  const text = zone('text', story({ title: x.t, paras: x.s, pic: x.nopic ? null : x.pic, picSize: 100, size: 19, lh: 26, read: true, first: (x.firstB || x.first).filter((w) => shown.includes(w)) }));
  let html, key;
  if (lv === 1) {
    const rows = X.copyOrder(rng, ctx, [{ text: x.own, key: 0 }, { text: x.book, key: 0 }, { text: x.off[0], key: 1 }, { text: x.off[1], key: 1 }], (r) => r.key === 0);
    html = text + grow('passar', table(['liknar texten', 'liknar inte texten'], rows, { rowH: 42, size: 17 })) + zone('rita', block(`${head('Rita något du har varit med om som liknar texten.')}<div data-dk-box style="line-height:0">${K.drawBox(IW, 150)}</div>`));
    key = rows.map((r, i) => ans(i, r.text, r.key ? 'liknar inte texten' : 'liknar texten'));
  } else if (lv === 2) {
    const rows = mix3(rng, [{ text: x.own, key: 0 }, { text: x.own2, key: 0 }, { text: x.re[0], key: 1 }, { text: x.re[1], key: 1 }, { text: x.off[0], key: 2 }]);
    html = text + grow('sort', table(['påminner om texten', 'står i texten', 'om något annat'], rows, { rowH: 40, size: 16, colW: 96 })) + zone('skriv', block(`${head('Vad påminner texten dig om? Skriv eller berätta.')}<div data-t2-record="1">${K.fieldRow('Det påminner mig om', IW, 44, 158)}</div>`));
    key = rows.map((r, i) => ans(i, r.text, ['påminner om texten', 'står i texten', 'om något annat'][r.key]));
  } else {
    const o = orders(rng, [{ right: x.own, wrong: [x.re[1], x.off[0]] }])[0];
    html = text + zone('basta', block(`${head('Vilken mening berättar om något eget som liknar texten? Kryssa i en ruta.')}${ticks('b', o, IW - 40, 17)}`)) + grow('skriv', block(`${head('Skriv själv om något du har varit med om.')}<div data-t2-record="1">${K.fieldRow('Det påminner mig om när jag', IW, 44, 212)}${lines(2, IW, 44)}</div>${head('Vad tycker du?')}<div data-t2-record="1">${K.fieldRow(x.think.split(' … ')[0], IW, 44)}${K.fieldRow('för', IW, 44, 34)}</div>`, { grow: true }));
    key = [`Kryss: ${x.own}`, 'De två andra meningarna berättar om texten en gång till eller handlar om något annat.', 'Det eleven skriver själv är fritt. Det ska ha något gemensamt med texten.'];
  }
  return { title: 'Det påminner mig om …', html, meta: { text: x.id }, teacher: [
    sagor(`Läs texten tillsammans. ${(x.firstB || x.first).length ? FIRST + ' ' : ''}Berätta sedan själv om något texten påminner dig om, så att eleverna hör hur det låter: ”Det påminner mig om när jag var liten och …” Låt eleverna berätta för varandra innan de arbetar på sidan.`),
    { label: 'Skillnaden', text: 'Att säga vad som hände i texten är att återberätta. En koppling är något nytt: något jag själv har varit med om eller läst i en annan bok och som liknar texten. Kopplingen hjälper oss att förstå hur personerna i texten känner sig.' },
    facit(key)] };
}

/* ================================================================ G1-888 En liten pjäs */
/** an answer of a play in the Facit, with what else is right */
const svar = ([t, r, ...w], i) => { const more = w.find((y) => y && y.ok); return ans(i, t, more ? `${r} (${more.ok})` : r); };
function pjas(lv, rng, ctx) {
  const x = one(B.PJAS, ctx), v = vNo(ctx);
  const rw = 96;
  const script = zone('pjas', K.card(`<div style="display:flex;flex-direction:column;gap:1px"><div style="display:flex;align-items:center;justify-content:space-between;width:${IW}px"><span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:23px;line-height:28px">${esc(x.t)}</span>${row(Object.values(x.pics).map((p) => P.picture(p, 58)).join(''), 12)}</div><span class="t2-read sg-regi" data-dk-box data-t2-line="1" style="font-size:18px;line-height:24px;width:${IW}px">${esc(x.at)}</span>` +
    x.l.map(([r, l]) => `<div style="display:flex;align-items:baseline;gap:8px" data-sg-line="${esc(r)}"><span class="t2-word sg-role" data-dk-box style="width:${rw}px;font-size:18px;line-height:25px">${esc(r)}</span><div class="t2-read" data-dk-box data-t2-line="1" data-sg-para="1" style="width:${IW - rw - 8}px;font-size:18px;line-height:25px">${esc(l)}</div></div>`).join('') + '</div>', W, 'auto', `data-t2-text="1" data-sg-read="1" data-sg-first="${esc((x.firstB || []).concat(x.first).join(' '))}"`, 'padding:8px 14px;'));
  let html, key;
  if (lv === 1) {
    const q = v > 3 ? [x.q[4], x.q[2], x.q[1]] : [x.q[0], x.q[1 + (v - 1) % 2], x.q[3]];
    const os = orders(rng, q.map(([, r, ...w]) => ({ right: r, wrong: w.filter((y) => typeof y === 'string') })));
    html = script + grow('fragor', block(`${head('Ringa in rätt svar.')}${q.map(([t], i) => row(num(i + 1) + txt(t, 220, 18) + chips('q' + i, os[i]), 8)).join('')}`, { grow: true, even: true }));
    key = q.map(svar);
  } else if (lv === 2) {
    const q = v % 2 ? [x.q[1], x.q[2], x.q[3], x.q[4]] : [x.q[2], x.q[4], x.q[0], x.q[1]];
    html = script + grow('fragor', block(`${head('Leta i pjäsen och skriv svaret.')}${q.map(([t, r], i) => row(num(i + 1) + txt(t, 230, 18) + `<div data-c3-item="q${i}" data-c3-key="${esc(r)}">${K.writeRow(IW - 285, 44)}</div>`, 8)).join('')}`, { grow: true, even: true }));
    key = q.map(svar);
  } else {
    const djur = [x.djur || Object.keys(x.pics)[0]];
    html = script + zone('hur', block(`${head(`Hur ska ${djur[0]} låta och röra sig? Skriv tips till den som spelar.`)}<div data-t2-record="1">${lines(2, IW, 42)}</div>`)) + grow('mer', block(`${head('Hur slutar det? Skriv två repliker till.')}${[x.last, x.r.find((r) => r !== x.last)].map((r) => `<div data-t2-record="1">${K.fieldRow(r, IW, 44, 86)}</div>`).join('')}`, { grow: true }));
    key = ['Alla svar är fria. Bra tips säger något om rösten (hes, pipig, barsk) eller kroppen (tassar, flaxar, fryser).', 'Replikerna ska passa rollen och det som redan har hänt i pjäsen.'];
  }
  return { title: 'Läsa en liten pjäs', html, meta: { pjas: x.id }, teacher: [
    sagor(`Pjäsen har fyra roller: ${x.r.join(', ')}. Läs först pjäsen för klassen. Dela sedan klassen i grupper om fyra; varje grupp läser pjäsen två gånger och byter roller emellan. Namnet till vänster visar vem som talar och läses inte högt. ${(x.firstB || []).length ? `Läs först tillsammans: ${[...new Set((x.firstB || []).concat(x.first))].filter((w) => !/^f+$|^mm$/.test(w)).join(', ')}.` : ''}`.trim()),
    { label: 'Orden om teater', text: 'En roll är den person eller det djur man spelar. Det en roll säger kallas för en replik. Raden med lutande bokstäver berättar var och när pjäsen utspelar sig.' },
    facit(key)] };
}

module.exports = { flyt, fabel, kansla, koppla, pjas };
